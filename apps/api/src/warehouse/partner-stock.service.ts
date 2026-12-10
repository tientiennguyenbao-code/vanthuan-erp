import { BadRequestException, ForbiddenException, Inject, Injectable, NotFoundException } from '@nestjs/common';
import { and, asc, desc, eq, gt, inArray, ne } from 'drizzle-orm';
import { AuditService } from '../audit/audit.service';
import type { AuthContext } from '../auth/auth.types';
import { DB, Db, DbExecutor } from '../db/db';
import {
  commodities,
  exportLots,
  facilities,
  facilityKeepers,
  facilityZones,
  partners,
  partnerStockEntries,
  partnerUsers,
  PartnerStockEntry,
  purchaseLots,
  stockLots,
  users,
} from '../db/schema';
import { IssueService } from './issue.service';
import { PROCESSING_STEPS, stepLabel } from './kho.rules';
import { IssueBody, OrderBody, ReceiptBody, toIssueInput, toOrderInput, toReceiptInput } from './kho.schemas';
import { nextKhoCode } from './kho.shared';
import { ProcessingService } from './processing.service';
import { WarehouseService } from './warehouse.service';

export type EntryKind = 'nhan_hang' | 'so_che' | 'xuat_kho';
type Body = ReceiptBody | OrderBody | IssueBody;

const KIND_LABEL: Record<EntryKind, string> = { nhan_hang: 'Nhận hàng', so_che: 'Sơ chế', xuat_kho: 'Xuất kho' };
const STATUS_LABEL: Record<string, string> = { cho_xac_nhan: 'Chờ Vạn Thuận xác nhận', da_xac_nhan: 'Đã xác nhận', tra_lai: 'Bị trả lại', rut_lai: 'Đã rút lại' };
const PARTNER_OWNERSHIP = ['thue', 'cua_nha_cung_cap'];

/** Dùng để chạy thử phiếu rồi bỏ: kiểm quy tắc kho ngay khi đối tác gửi. */
class DryRun extends Error {}

const fmt = (n: number) => n.toLocaleString('vi-VN', { maximumFractionDigits: 2 });

/**
 * Cổng kho đối tác (KS-4). Kho thuê và kho của nhà cung cấp không có thủ kho Vạn Thuận tại chỗ: người của kho đó ghi
 * phiếu qua cổng; thủ kho được giao kho đó hoặc nhân viên thu mua xác nhận thì phiếu mới vào sổ kho.
 * Khi gửi, phần mềm chạy thử phiếu theo đúng quy tắc của thủ kho (khu EUDR, sức chứa, cân bằng khối lượng...) rồi bỏ,
 * để đối tác biết lỗi ngay; khi xác nhận thì chạy lại thật.
 */
@Injectable()
export class PartnerStockService {
  constructor(
    @Inject(DB) private readonly db: Db,
    private readonly kho: WarehouseService,
    private readonly soChe: ProcessingService,
    private readonly xuat: IssueService,
    private readonly audit: AuditService,
  ) {}

  // ---------- Đối tác dùng cổng ----------

  private async me(ctx: AuthContext, exec: DbExecutor = this.db): Promise<string> {
    if (!ctx.roles.includes('NHA_CUNG_CAP') && !ctx.roles.includes('KHO_DOI_TAC')) throw new ForbiddenException('Trang này dành cho kho đối tác');
    const [r] = await exec.select({ p: partnerUsers.partnerId }).from(partnerUsers).where(eq(partnerUsers.userId, ctx.user.id));
    if (!r) throw new ForbiddenException('Tài khoản chưa gắn với đối tác nào');
    return r.p;
  }

  private async myFacilities(partnerId: string, exec: DbExecutor = this.db) {
    return exec
      .select()
      .from(facilities)
      .where(and(eq(facilities.partnerId, partnerId), inArray(facilities.ownership, PARTNER_OWNERSHIP), eq(facilities.active, true)))
      .orderBy(asc(facilities.name));
  }

  /** Lô mua kho này được nhận: kho của nhà cung cấp chỉ nhận lô của chính nhà cung cấp đó. */
  private async receivableLots(f: { ownership: string; partnerId: string | null }, exec: DbExecutor) {
    const conds = [ne(purchaseLots.status, 'da_huy')];
    if (f.ownership === 'cua_nha_cung_cap') conds.push(eq(purchaseLots.supplierPartnerId, f.partnerId!));
    return exec
      .select({ id: purchaseLots.id, code: purchaseLots.code, commodityName: commodities.name, sector: commodities.sector, supplierName: partners.name, eudrClass: purchaseLots.eudrClass })
      .from(purchaseLots)
      .innerJoin(commodities, eq(commodities.id, purchaseLots.commodityId))
      .innerJoin(partners, eq(partners.id, purchaseLots.supplierPartnerId))
      .where(and(...conds))
      .orderBy(desc(purchaseLots.createdAt))
      .limit(200);
  }

  async portal(ctx: AuthContext) {
    const partnerId = await this.me(ctx);
    const fac = await this.myFacilities(partnerId);
    const ids = fac.map((f) => f.id);
    if (!ids.length) return { kho: [], loXuat: [], phieu: [] };
    const zones = await this.db.select().from(facilityZones).where(and(inArray(facilityZones.facilityId, ids), eq(facilityZones.active, true))).orderBy(asc(facilityZones.code));
    const lots = await this.db
      .select({ s: stockLots, commodityName: commodities.name, sector: commodities.sector })
      .from(stockLots)
      .innerJoin(commodities, eq(commodities.id, stockLots.commodityId))
      .where(and(inArray(stockLots.facilityId, ids), gt(stockLots.remainingKg, 0), ne(stockLots.status, 'huy')))
      .orderBy(asc(stockLots.code));
    const kho = [];
    for (const f of fac) {
      const own = lots.filter((l) => l.s.facilityId === f.id);
      const sectors = [...new Set(own.map((l) => l.sector))];
      kho.push({
        id: f.id,
        name: f.name,
        ownership: f.ownership,
        khu: zones.filter((z) => z.facilityId === f.id).map((z) => ({ id: z.id, code: z.code, name: z.name, kind: z.kind })),
        loTon: own.map((l) => ({ id: l.s.id, code: l.s.code, commodityName: l.commodityName, sector: l.sector, kind: l.s.kind, grade: l.s.grade, zoneId: l.s.zoneId, remainingKg: l.s.remainingKg, status: l.s.status, expiresOn: l.s.expiresOn })),
        tonKg: Math.round(own.reduce((s, l) => s + l.s.remainingKg, 0) * 100) / 100,
        loMua: await this.receivableLots(f, this.db),
        congDoan: Object.fromEntries(Object.entries(PROCESSING_STEPS).filter(([k]) => sectors.length === 0 || sectors.includes(k))),
      });
    }
    // Lô xuất đang đóng gói: chỉ mã, mặt hàng, thị trường (không lộ người mua, giá)
    const loXuat = await this.db
      .select({ id: exportLots.id, code: exportLots.code, market: exportLots.market, dealType: exportLots.dealType, commodityName: commodities.name })
      .from(exportLots)
      .innerJoin(commodities, eq(commodities.id, exportLots.commodityId))
      .where(eq(exportLots.status, 'dong_goi'))
      .orderBy(asc(exportLots.code));
    return { kho, loXuat, phieu: await this.describe(await this.entries({ partnerId }), ctx) };
  }

  async submit(kind: EntryKind, body: Body, ctx: AuthContext) {
    const partnerId = await this.me(ctx);
    const fac = await this.myFacilities(partnerId);
    const f = fac.find((x) => x.id === body.khoId);
    if (!f) throw new ForbiddenException('Kho này không thuộc đối tác của bạn');
    if (kind === 'nhan_hang') {
      const ok = (await this.receivableLots(f, this.db)).some((l) => l.id === (body as ReceiptBody).loMuaId);
      if (!ok) throw new BadRequestException(f.ownership === 'cua_nha_cung_cap' ? 'Kho của nhà cung cấp chỉ nhận hàng của chính nhà cung cấp đó' : 'Không tìm thấy lô mua');
    }
    // Chạy thử theo đúng quy tắc của thủ kho rồi bỏ
    try {
      await this.db.transaction(async (tx) => {
        await this.execute(kind, body, ctx, tx);
        throw new DryRun();
      });
    } catch (e) {
      if (!(e instanceof DryRun)) throw e;
    }
    return this.db.transaction(async (tx) => {
      const code = await nextKhoCode(tx, partnerStockEntries, partnerStockEntries.code, `PDT-${new Date().getFullYear()}-`, 4);
      const [e] = await tx.insert(partnerStockEntries).values({ code, facilityId: f.id, partnerId, kind, payload: body, submittedBy: ctx.user.id }).returning({ id: partnerStockEntries.id });
      await this.audit.record({ actorUserId: ctx.user.id, action: 'kho_doi_tac.gui', entityType: 'partner_stock_entry', entityId: e.id, detail: { ma: code, loai: kind, kho: f.name } }, tx);
      return { id: e.id, code };
    });
  }

  async withdraw(id: string, ctx: AuthContext) {
    const partnerId = await this.me(ctx);
    await this.db.transaction(async (tx) => {
      const e = await this.lock(id, tx);
      if (e.partnerId !== partnerId) throw new NotFoundException('Không tìm thấy phiếu');
      if (e.status !== 'cho_xac_nhan') throw new BadRequestException(`Phiếu ${STATUS_LABEL[e.status].toLowerCase()}, không rút lại được`);
      await tx.update(partnerStockEntries).set({ status: 'rut_lai', decidedAt: new Date() }).where(eq(partnerStockEntries.id, id));
      await this.audit.record({ actorUserId: ctx.user.id, action: 'kho_doi_tac.rut_lai', entityType: 'partner_stock_entry', entityId: id, detail: { ma: e.code } }, tx);
    });
  }

  // ---------- Vạn Thuận xác nhận ----------

  /** Thủ kho được giao kho đó, hoặc nhân viên thu mua (quản lý nguồn cung), xác nhận được. */
  private async canConfirm(facilityId: string, ctx: AuthContext, exec: DbExecutor) {
    if (!ctx.permissions.includes('KHO_XAC_NHAN_DOI_TAC')) return false;
    if (ctx.permissions.includes('NGUON_CUNG_QUAN_LY')) return true;
    const [k] = await exec.select().from(facilityKeepers).where(and(eq(facilityKeepers.facilityId, facilityId), eq(facilityKeepers.userId, ctx.user.id)));
    return !!k;
  }

  async list(ctx: AuthContext, filter: { status?: string }) {
    if (!ctx.permissions.includes('KHO_XEM')) throw new ForbiddenException('Bạn không có quyền xem kho');
    const rows = await this.entries({ status: filter.status });
    const out = await this.describe(rows, ctx);
    const mine = new Set((await this.db.select({ f: facilityKeepers.facilityId }).from(facilityKeepers).where(eq(facilityKeepers.userId, ctx.user.id))).map((x) => x.f));
    const all = ctx.permissions.includes('KHO_XAC_NHAN_DOI_TAC') && ctx.permissions.includes('NGUON_CUNG_QUAN_LY');
    const can = ctx.permissions.includes('KHO_XAC_NHAN_DOI_TAC');
    return out.map((x) => ({ ...x, quyen: { xacNhan: x.status === 'cho_xac_nhan' && can && (all || mine.has(x.facilityId)) } }));
  }

  async confirm(id: string, ctx: AuthContext) {
    return this.db.transaction(async (tx) => {
      const e = await this.lock(id, tx);
      if (!(await this.canConfirm(e.facilityId, ctx, tx))) throw new ForbiddenException('Chỉ thủ kho được giao kho này hoặc nhân viên thu mua xác nhận phiếu kho đối tác');
      if (e.status !== 'cho_xac_nhan') throw new BadRequestException(`Phiếu ${e.code} ${STATUS_LABEL[e.status].toLowerCase()}`);
      const r = await this.execute(e.kind as EntryKind, e.payload as Body, ctx, tx);
      await tx.update(partnerStockEntries).set({ status: 'da_xac_nhan', decidedBy: ctx.user.id, decidedAt: new Date(), resultId: r.id, resultCode: r.code }).where(eq(partnerStockEntries.id, id));
      await this.audit.record({ actorUserId: ctx.user.id, action: 'kho_doi_tac.xac_nhan', entityType: 'partner_stock_entry', entityId: id, detail: { ma: e.code, phieu: r.code } }, tx);
      return { code: r.code };
    });
  }

  async returnBack(id: string, reason: string, ctx: AuthContext) {
    await this.db.transaction(async (tx) => {
      const e = await this.lock(id, tx);
      if (!(await this.canConfirm(e.facilityId, ctx, tx))) throw new ForbiddenException('Chỉ thủ kho được giao kho này hoặc nhân viên thu mua trả lại phiếu kho đối tác');
      if (e.status !== 'cho_xac_nhan') throw new BadRequestException(`Phiếu ${e.code} ${STATUS_LABEL[e.status].toLowerCase()}`);
      await tx.update(partnerStockEntries).set({ status: 'tra_lai', decidedBy: ctx.user.id, decidedAt: new Date(), decisionNote: reason }).where(eq(partnerStockEntries.id, id));
      await this.audit.record({ actorUserId: ctx.user.id, action: 'kho_doi_tac.tra_lai', entityType: 'partner_stock_entry', entityId: id, detail: { ma: e.code, lyDo: reason } }, tx);
    });
  }

  // ---------- Dùng chung ----------

  private execute(kind: EntryKind, body: Body, ctx: AuthContext, tx: DbExecutor): Promise<{ id: string; code: string }> {
    const opts = { tx, partnerConfirmed: true };
    if (kind === 'nhan_hang') return this.kho.createReceipt(toReceiptInput(body as ReceiptBody), ctx, opts);
    if (kind === 'so_che') return this.soChe.createOrder(toOrderInput(body as OrderBody), ctx, opts);
    return this.xuat.create(toIssueInput(body as IssueBody), ctx, opts);
  }

  private async lock(id: string, tx: DbExecutor): Promise<PartnerStockEntry> {
    const [e] = await tx.select().from(partnerStockEntries).where(eq(partnerStockEntries.id, id)).for('update');
    if (!e) throw new NotFoundException('Không tìm thấy phiếu');
    return e;
  }

  private entries(filter: { partnerId?: string; status?: string }) {
    const conds = [];
    if (filter.partnerId) conds.push(eq(partnerStockEntries.partnerId, filter.partnerId));
    if (filter.status) conds.push(eq(partnerStockEntries.status, filter.status));
    return this.db
      .select({ e: partnerStockEntries, facilityName: facilities.name, partnerName: partners.name, submittedByName: users.fullName })
      .from(partnerStockEntries)
      .innerJoin(facilities, eq(facilities.id, partnerStockEntries.facilityId))
      .innerJoin(partners, eq(partners.id, partnerStockEntries.partnerId))
      .innerJoin(users, eq(users.id, partnerStockEntries.submittedBy))
      .where(conds.length ? and(...conds) : undefined)
      .orderBy(desc(partnerStockEntries.submittedAt))
      .limit(200);
  }

  /** Tóm tắt từng phiếu bằng mã lô, tên khu, số kg để người xác nhận đọc được ngay. */
  private async describe(rows: Awaited<ReturnType<PartnerStockService['entries']>>, _ctx: AuthContext) {
    const bodies = rows.map((r) => r.e.payload as Record<string, unknown>);
    const pick = (key: string) => bodies.map((b) => b[key]).filter((v): v is string => typeof v === 'string');
    const lineIds = (key: string) => bodies.flatMap((b) => ((b[key] as { loTonId?: string; khuId?: string }[] | undefined) ?? []).flatMap((x) => [x.loTonId, x.khuId].filter((v): v is string => !!v)));
    const lotIds = [...new Set([...lineIds('dauVao'), ...lineIds('dong')])];
    const zoneIds = [...new Set([...pick('khuId'), ...lineIds('dauRa')])];
    const pl = pick('loMuaId');
    const ex = pick('loXuatId');
    const decider = rows.map((r) => r.e.decidedBy).filter((v): v is string => !!v);
    const [stock, zones, buys, exps, people] = await Promise.all([
      lotIds.length ? this.db.select({ id: stockLots.id, code: stockLots.code }).from(stockLots).where(inArray(stockLots.id, lotIds)) : [],
      zoneIds.length ? this.db.select({ id: facilityZones.id, code: facilityZones.code }).from(facilityZones).where(inArray(facilityZones.id, zoneIds)) : [],
      pl.length ? this.db.select({ id: purchaseLots.id, code: purchaseLots.code }).from(purchaseLots).where(inArray(purchaseLots.id, pl)) : [],
      ex.length ? this.db.select({ id: exportLots.id, code: exportLots.code }).from(exportLots).where(inArray(exportLots.id, ex)) : [],
      decider.length ? this.db.select({ id: users.id, name: users.fullName }).from(users).where(inArray(users.id, decider)) : [],
    ]);
    const name = new Map<string, string>([...stock, ...zones, ...buys, ...exps].map((x) => [x.id, x.code]));
    const who = new Map(people.map((p) => [p.id, p.name]));
    const n = (id: unknown) => name.get(id as string) ?? '?';
    return rows.map((r) => {
      const b = r.e.payload as Record<string, unknown>;
      let tomTat = '';
      if (r.e.kind === 'nhan_hang') {
        tomTat = `Lô mua ${n(b.loMuaId)}: ${fmt(b.khoiLuongKg as number)} kg vào khu ${n(b.khuId)}, ngày ${(b.ngayNhan as string).split('-').reverse().join('/')}${b.bienSoXe ? `, xe ${b.bienSoXe}` : ''}`;
      } else if (r.e.kind === 'so_che') {
        const vao = b.dauVao as { loTonId: string; khoiLuongKg: number }[];
        const ra = b.dauRa as { loai: string; hang: string | null; khoiLuongKg: number }[];
        const sumIn = vao.reduce((s, x) => s + x.khoiLuongKg, 0);
        const sumOut = ra.reduce((s, x) => s + x.khoiLuongKg, 0);
        tomTat = `${stepLabel(Object.keys(PROCESSING_STEPS).find((k) => PROCESSING_STEPS[k][b.congDoan as string]) ?? '', b.congDoan as string)}: vào ${fmt(sumIn)} kg (${vao.map((x) => n(x.loTonId)).join(', ')}), ra ${ra.map((x) => `${x.hang ?? (x.loai === 'phu_pham' ? 'phụ phẩm' : 'thành phẩm')} ${fmt(x.khoiLuongKg)} kg`).join(', ')}; hao hụt ${fmt(sumIn - sumOut)} kg`;
      } else {
        const dong = b.dong as { loTonId: string; khoiLuongKg: number }[];
        tomTat = `Lô xuất ${n(b.loXuatId)}: ${fmt(dong.reduce((s, x) => s + x.khoiLuongKg, 0))} kg từ ${dong.map((x) => n(x.loTonId)).join(', ')}${b.soContainer ? `, cont ${b.soContainer}` : ''}`;
      }
      return {
        id: r.e.id,
        code: r.e.code,
        kind: r.e.kind,
        loai: KIND_LABEL[r.e.kind as EntryKind],
        facilityId: r.e.facilityId,
        facilityName: r.facilityName,
        partnerName: r.partnerName,
        status: r.e.status,
        trangThai: STATUS_LABEL[r.e.status],
        tomTat,
        ghiChu: (b.ghiChu as string | null) ?? null,
        submittedByName: r.submittedByName,
        submittedAt: r.e.submittedAt,
        decidedByName: r.e.decidedBy ? (who.get(r.e.decidedBy) ?? null) : null,
        decidedAt: r.e.decidedAt,
        decisionNote: r.e.decisionNote,
        resultCode: r.e.resultCode,
      };
    });
  }
}
