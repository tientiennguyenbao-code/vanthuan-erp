import { BadRequestException, ForbiddenException, Inject, Injectable, NotFoundException } from '@nestjs/common';
import { and, desc, eq, inArray, isNull, ne, sql } from 'drizzle-orm';
import { AuditService } from '../audit/audit.service';
import type { AuthContext } from '../auth/auth.types';
import { DB, Db, DbExecutor } from '../db/db';
import {
  exportLots,
  facilities,
  lotAllocations,
  partners,
  processingInputs,
  processingOrders,
  purchaseLots,
  settlements,
  stockLotOrigins,
  stockLots,
  users,
  warehouseCosts,
  warehouseCostShares,
} from '../db/schema';
import { vnDay } from './cold.service';
import { COST_KIND_LABELS, costPeriodRefusal, daysBetween, kgDays, splitByWeight, storageSuggestion } from './kho.rules';
import { nextKhoCode, r2 } from './kho.shared';

type Kind = 'luu_kho' | 'so_che';
export interface CostInput {
  kind: Kind;
  facilityId: string | null;
  periodFrom: string | null;
  periodTo: string | null;
  processingOrderId: string | null;
  amount: number;
  currency: string;
  fxPerUsd: number | null;
  invoiceRef: string | null;
  note: string | null;
}

interface Weight {
  purchaseLotId: string;
  dealType: string;
  weight: number;
}

/**
 * Phí lưu kho, phí sơ chế (KS-7). Kế toán ghi phiếu phí theo hoá đơn; phần mềm chia ngay cho các lô mua:
 * phí lưu kho theo kg × ngày hàng nằm ở kho đó trong kỳ, phí sơ chế theo kg đầu vào của lệnh sơ chế.
 * Mua đứt: Vạn Thuận chịu, phần phí đi vào quyết toán lô xuất. Môi giới: nhà cung cấp chịu, chỉ theo dõi.
 */
@Injectable()
export class CostService {
  constructor(
    @Inject(DB) private readonly db: Db,
    private readonly audit: AuditService,
  ) {}

  private assertCan(ctx: AuthContext) {
    if (!ctx.permissions.includes('KHO_CHI_PHI')) throw new ForbiddenException('Chỉ kế toán ghi phí kho, phí sơ chế');
  }

  /**
   * Kg × ngày theo lô mua của mọi lô tồn ở một kho trong kỳ. Ngày của mỗi lần thay đổi lấy theo ngày ghi trên phiếu
   * (ngày nhận, ngày xuất, ngày sơ chế, ngày chuyển, ngày đếm); lô tồn đã huỷ không tính.
   */
  async storageWeights(facilityId: string, from: string, to: string, exec: DbExecutor = this.db): Promise<{ weights: Weight[]; kgDays: number }> {
    const res = await exec.execute<{ stock_lot_id: string; kg: number; day: string }>(sql`
      select m.stock_lot_id, m.quantity_kg::float8 as kg,
        coalesce(
          case
            when m.kind = 'nhan_hang' then (select received_on from goods_receipts where id = m.ref_id)
            when m.kind in ('xuat_kho', 'huy_xuat_kho') then (select issued_on from goods_issues where id = m.ref_id)
            when m.kind in ('so_che_vao', 'so_che_ra', 'tra_lai_so_che', 'huy_so_che') then (select processed_on from processing_orders where id = m.ref_id)
            when m.kind in ('chuyen_kho_di', 'huy_chuyen_kho') then (select sent_on from stock_transfers where id = m.ref_id)
            when m.kind = 'chuyen_kho_den' then (select received_on from stock_transfers where id = m.ref_id)
            when m.kind = 'kiem_ke' then (select counted_on from stock_counts where id = m.ref_id)
          end,
          to_char(m.at at time zone 'Asia/Ho_Chi_Minh', 'YYYY-MM-DD')
        ) as day
      from stock_moves m
      join stock_lots s on s.id = m.stock_lot_id
      where s.facility_id = ${facilityId} and s.status <> 'huy' and m.quantity_kg <> 0`);
    const byLot = new Map<string, { day: string; kg: number }[]>();
    for (const r of res.rows) {
      if (r.day > to) continue;
      const list = byLot.get(r.stock_lot_id) ?? [];
      list.push({ day: r.day, kg: Number(r.kg) });
      byLot.set(r.stock_lot_id, list);
    }
    const lotIds = [...byLot.keys()];
    if (!lotIds.length) return { weights: [], kgDays: 0 };
    const origins = await exec
      .select({ stockLotId: stockLotOrigins.stockLotId, purchaseLotId: stockLotOrigins.purchaseLotId, share: stockLotOrigins.share, dealType: stockLots.dealType })
      .from(stockLotOrigins)
      .innerJoin(stockLots, eq(stockLots.id, stockLotOrigins.stockLotId))
      .where(inArray(stockLotOrigins.stockLotId, lotIds));
    const acc = new Map<string, Weight>();
    let total = 0;
    for (const [lotId, moves] of byLot) {
      const kd = kgDays(moves, from, to);
      if (kd <= 0) continue;
      total += kd;
      for (const o of origins.filter((x) => x.stockLotId === lotId)) {
        const w = acc.get(o.purchaseLotId) ?? { purchaseLotId: o.purchaseLotId, dealType: o.dealType, weight: 0 };
        w.weight += kd * o.share;
        acc.set(o.purchaseLotId, w);
      }
    }
    return { weights: [...acc.values()].map((w) => ({ ...w, weight: r2(w.weight) })), kgDays: r2(total) };
  }

  /** Kg đầu vào của lệnh sơ chế theo lô mua. */
  private async processingWeights(orderId: string, exec: DbExecutor): Promise<Weight[]> {
    const rows = await exec
      .select({ purchaseLotId: stockLotOrigins.purchaseLotId, dealType: stockLots.dealType, kg: sql<number>`sum(${processingInputs.quantityKg} * ${stockLotOrigins.share})::float8` })
      .from(processingInputs)
      .innerJoin(stockLots, eq(stockLots.id, processingInputs.stockLotId))
      .innerJoin(stockLotOrigins, eq(stockLotOrigins.stockLotId, processingInputs.stockLotId))
      .where(eq(processingInputs.orderId, orderId))
      .groupBy(stockLotOrigins.purchaseLotId, stockLots.dealType);
    return rows.map((r) => ({ purchaseLotId: r.purchaseLotId, dealType: r.dealType, weight: r2(r.kg) }));
  }

  async suggest(facilityId: string, from: string, to: string, ctx: AuthContext) {
    this.assertCan(ctx);
    const bad = costPeriodRefusal(from, to, vnDay(new Date()));
    if (bad) throw new BadRequestException(bad);
    const [f] = await this.db.select().from(facilities).where(eq(facilities.id, facilityId));
    if (!f) throw new NotFoundException('Không tìm thấy kho');
    const w = await this.storageWeights(facilityId, from, to);
    return {
      soNgay: daysBetween(from, to),
      tanNgay: r2(w.kgDays / 1000),
      tanBinhQuan: r2(w.kgDays / 1000 / daysBetween(from, to)),
      soLoMua: w.weights.length,
      donGia: f.storageRate,
      tienTe: f.storageRateCurrency,
      goiY: f.storageRate ? storageSuggestion(f.storageRate, w.kgDays) : null,
    };
  }

  async create(input: CostInput, ctx: AuthContext) {
    this.assertCan(ctx);
    if (input.currency !== 'USD' && !input.fxPerUsd) throw new BadRequestException('Ghi tỷ giá (số đơn vị tiền đổi được 1 USD) khi phí không tính bằng USD');
    const amountUsd = r2(input.currency === 'USD' ? input.amount : input.amount / input.fxPerUsd!);
    return this.db.transaction(async (tx) => {
      let facilityId: string;
      let weights: Weight[];
      let label: string;
      if (input.kind === 'luu_kho') {
        if (!input.facilityId || !input.periodFrom || !input.periodTo) throw new BadRequestException('Phí lưu kho cần kho và kỳ tính phí');
        const bad = costPeriodRefusal(input.periodFrom, input.periodTo, vnDay(new Date()));
        if (bad) throw new BadRequestException(bad);
        const [f] = await tx.select().from(facilities).where(eq(facilities.id, input.facilityId));
        if (!f) throw new NotFoundException('Không tìm thấy kho');
        facilityId = f.id;
        weights = (await this.storageWeights(f.id, input.periodFrom, input.periodTo, tx)).weights;
        if (!weights.length) throw new BadRequestException(`${f.name} không có hàng nằm kho từ ${input.periodFrom} đến ${input.periodTo}: không có lô nào để chia phí`);
        label = `${f.name}, ${input.periodFrom} → ${input.periodTo}`;
      } else {
        if (!input.processingOrderId) throw new BadRequestException('Phí sơ chế cần lệnh sơ chế');
        const [o] = await tx.select().from(processingOrders).where(eq(processingOrders.id, input.processingOrderId));
        if (!o) throw new NotFoundException('Không tìm thấy lệnh sơ chế');
        if (o.status === 'tu_choi') throw new BadRequestException(`Lệnh ${o.code} đã bị từ chối, không ghi phí được`);
        facilityId = o.facilityId;
        weights = await this.processingWeights(o.id, tx);
        label = o.code;
      }
      const shares = splitByWeight(
        amountUsd,
        weights.map((w) => ({ key: w, weight: w.weight })),
      );
      const code = await nextKhoCode(tx, warehouseCosts, warehouseCosts.code, 'PK-', 4);
      const [c] = await tx
        .insert(warehouseCosts)
        .values({
          code,
          kind: input.kind,
          facilityId,
          periodFrom: input.kind === 'luu_kho' ? input.periodFrom : null,
          periodTo: input.kind === 'luu_kho' ? input.periodTo : null,
          processingOrderId: input.kind === 'so_che' ? input.processingOrderId : null,
          amount: input.amount,
          currency: input.currency,
          fxPerUsd: input.currency === 'USD' ? null : input.fxPerUsd,
          amountUsd,
          invoiceRef: input.invoiceRef,
          note: input.note,
          createdBy: ctx.user.id,
        })
        .returning();
      await tx.insert(warehouseCostShares).values(shares.map((s) => ({ costId: c.id, purchaseLotId: s.key.purchaseLotId, dealType: s.key.dealType, weight: s.weight, amountUsd: s.amountUsd })));
      const settled = await this.settledLots(
        shares.map((s) => s.key.purchaseLotId),
        tx,
      );
      await this.audit.record(
        { actorUserId: ctx.user.id, action: 'kho.ghi_phi', entityType: 'warehouse_cost', entityId: c.id, detail: { ma: code, loai: input.kind, noiDung: label, soTienUsd: amountUsd, soLoMua: shares.length } },
        tx,
      );
      return { id: c.id, code, soTienUsd: amountUsd, soLoMua: shares.length, loDaQuyetToan: settled };
    });
  }

  /** Lô xuất đã lập quyết toán có nhận hàng từ các lô mua này: phần phí mới không vào bản quyết toán đã lập. */
  private async settledLots(purchaseLotIds: string[], exec: DbExecutor): Promise<string[]> {
    if (!purchaseLotIds.length) return [];
    const rows = await exec
      .selectDistinct({ code: exportLots.code })
      .from(lotAllocations)
      .innerJoin(exportLots, eq(exportLots.id, lotAllocations.exportLotId))
      .innerJoin(settlements, eq(settlements.exportLotId, lotAllocations.exportLotId))
      .where(and(inArray(lotAllocations.purchaseLotId, purchaseLotIds), isNull(lotAllocations.cancelledAt), ne(settlements.status, 'tra_lai')));
    return rows.map((r) => r.code).sort();
  }

  async void(id: string, reason: string, ctx: AuthContext) {
    this.assertCan(ctx);
    await this.db.transaction(async (tx) => {
      const [c] = await tx.select().from(warehouseCosts).where(eq(warehouseCosts.id, id)).for('update');
      if (!c) throw new NotFoundException('Không tìm thấy phiếu phí');
      if (c.voidedAt) throw new BadRequestException(`Phiếu ${c.code} đã huỷ`);
      const lots = (await tx.select({ id: warehouseCostShares.purchaseLotId }).from(warehouseCostShares).where(eq(warehouseCostShares.costId, id))).map((x) => x.id);
      const settled = await this.settledLots(lots, tx);
      if (settled.length) throw new BadRequestException(`Không huỷ được: phí đã vào quyết toán của lô ${settled.join(', ')}`);
      await tx.update(warehouseCosts).set({ voidedAt: new Date(), voidedBy: ctx.user.id, voidReason: reason }).where(eq(warehouseCosts.id, id));
      await this.audit.record({ actorUserId: ctx.user.id, action: 'kho.huy_phi', entityType: 'warehouse_cost', entityId: id, detail: { ma: c.code, lyDo: reason } }, tx);
    });
  }

  async setRate(facilityId: string, rate: number | null, currency: string | null, ctx: AuthContext) {
    if (!ctx.permissions.includes('KHO_CAU_HINH')) throw new ForbiddenException('Chỉ Trưởng phòng KD hoặc Ban Giám đốc khai đơn giá kho');
    await this.db.transaction(async (tx) => {
      const [f] = await tx.select().from(facilities).where(eq(facilities.id, facilityId));
      if (!f) throw new NotFoundException('Không tìm thấy kho');
      await tx
        .update(facilities)
        .set({ storageRate: rate, storageRateCurrency: rate === null ? null : currency })
        .where(eq(facilities.id, facilityId));
      await this.audit.record({ actorUserId: ctx.user.id, action: 'kho.don_gia', entityType: 'facility', entityId: facilityId, detail: { kho: f.name, cu: f.storageRate, moi: rate, tienTe: currency } }, tx);
    });
  }

  async list(ctx: AuthContext, filter: { facilityId?: string }) {
    if (!ctx.permissions.includes('KHO_CHI_PHI') && !ctx.permissions.includes('KHO_CAU_HINH') && !ctx.permissions.includes('QUYET_TOAN_DUYET')) {
      throw new ForbiddenException('Bạn không xem được phí kho');
    }
    const rows = await this.db
      .select({ c: warehouseCosts, facilityName: facilities.name, orderCode: processingOrders.code, by: users.fullName })
      .from(warehouseCosts)
      .innerJoin(facilities, eq(facilities.id, warehouseCosts.facilityId))
      .innerJoin(users, eq(users.id, warehouseCosts.createdBy))
      .leftJoin(processingOrders, eq(processingOrders.id, warehouseCosts.processingOrderId))
      .where(filter.facilityId ? eq(warehouseCosts.facilityId, filter.facilityId) : undefined)
      .orderBy(desc(warehouseCosts.createdAt))
      .limit(200);
    const ids = rows.map((r) => r.c.id);
    const shares = ids.length
      ? await this.db
          .select({ s: warehouseCostShares, code: purchaseLots.code, supplierName: partners.name })
          .from(warehouseCostShares)
          .innerJoin(purchaseLots, eq(purchaseLots.id, warehouseCostShares.purchaseLotId))
          .innerJoin(partners, eq(partners.id, purchaseLots.supplierPartnerId))
          .where(inArray(warehouseCostShares.costId, ids))
      : [];
    const fac = await this.db
      .select({ id: facilities.id, name: facilities.name, ownership: facilities.ownership, storageRate: facilities.storageRate, storageRateCurrency: facilities.storageRateCurrency })
      .from(facilities)
      .where(eq(facilities.active, true))
      .orderBy(facilities.name);
    return {
      kho: fac,
      phieu: rows.map((r) => ({
        id: r.c.id,
        code: r.c.code,
        kind: r.c.kind,
        loai: COST_KIND_LABELS[r.c.kind as Kind],
        facilityId: r.c.facilityId,
        facilityName: r.facilityName,
        periodFrom: r.c.periodFrom,
        periodTo: r.c.periodTo,
        orderCode: r.orderCode,
        amount: r.c.amount,
        currency: r.c.currency,
        fxPerUsd: r.c.fxPerUsd,
        amountUsd: r.c.amountUsd,
        invoiceRef: r.c.invoiceRef,
        note: r.c.note,
        createdByName: r.by,
        createdAt: r.c.createdAt,
        voidedAt: r.c.voidedAt,
        voidReason: r.c.voidReason,
        phan: shares
          .filter((s) => s.s.costId === r.c.id)
          .sort((a, b) => b.s.amountUsd - a.s.amountUsd)
          .map((s) => ({ purchaseLotId: s.s.purchaseLotId, code: s.code, supplierName: s.supplierName, dealType: s.s.dealType, weight: s.s.weight, amountUsd: s.s.amountUsd })),
      })),
      quyen: { ghi: ctx.permissions.includes('KHO_CHI_PHI'), donGia: ctx.permissions.includes('KHO_CAU_HINH') },
    };
  }

  /** Lệnh sơ chế để chọn khi ghi phí sơ chế (mới nhất trước). */
  async orders(ctx: AuthContext) {
    this.assertCan(ctx);
    return this.db
      .select({ id: processingOrders.id, code: processingOrders.code, step: processingOrders.step, processedOn: processingOrders.processedOn, inputKg: processingOrders.inputKg, facilityName: facilities.name })
      .from(processingOrders)
      .innerJoin(facilities, eq(facilities.id, processingOrders.facilityId))
      .where(ne(processingOrders.status, 'tu_choi'))
      .orderBy(desc(processingOrders.createdAt))
      .limit(100);
  }
}
