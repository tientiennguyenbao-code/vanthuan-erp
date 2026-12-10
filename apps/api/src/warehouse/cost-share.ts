import { and, eq, inArray, isNull, ne, sql } from 'drizzle-orm';
import type { DbExecutor } from '../db/db';
import { lotAllocations, purchaseLots, stockLotOrigins, stockLots, warehouseCosts, warehouseCostShares } from '../db/schema';
import { r2 } from './kho.shared';

export interface LotWarehouseCost {
  purchaseLotId: string;
  code: string;
  dealType: string;
  /** Phần của lô xuất trong khối lượng gánh phí của lô mua (0..1) */
  ratio: number;
  storageUsd: number;
  processingUsd: number;
}

/**
 * Phí kho, phí sơ chế của các lô mua đi vào một lô xuất (KS-7).
 * Phí đã chia cho lô mua lúc ghi phiếu; lô mua chia tiếp cho các lô xuất theo kg đã phân bổ, trên tổng
 * "khối lượng gánh phí" = kg đã phân bổ cho mọi lô xuất + kg còn trong kho ở lô tồn không phải phụ phẩm.
 * Phụ phẩm và hao hụt không gánh phí: phần phí đó dồn vào hàng chính.
 */
export async function exportLotWarehouseCosts(exportLotId: string, exec: DbExecutor): Promise<LotWarehouseCost[]> {
  const mine = await exec
    .select({ purchaseLotId: lotAllocations.purchaseLotId, kg: sql<number>`sum(${lotAllocations.quantityKg})::float8` })
    .from(lotAllocations)
    .where(and(eq(lotAllocations.exportLotId, exportLotId), isNull(lotAllocations.cancelledAt)))
    .groupBy(lotAllocations.purchaseLotId);
  const ids = mine.map((m) => m.purchaseLotId);
  if (!ids.length) return [];
  const costs = await exec
    .select({
      purchaseLotId: warehouseCostShares.purchaseLotId,
      dealType: warehouseCostShares.dealType,
      kind: warehouseCosts.kind,
      usd: sql<number>`sum(${warehouseCostShares.amountUsd})::float8`,
    })
    .from(warehouseCostShares)
    .innerJoin(warehouseCosts, eq(warehouseCosts.id, warehouseCostShares.costId))
    .where(and(inArray(warehouseCostShares.purchaseLotId, ids), isNull(warehouseCosts.voidedAt)))
    .groupBy(warehouseCostShares.purchaseLotId, warehouseCostShares.dealType, warehouseCosts.kind);
  if (!costs.length) return [];
  const allocated = await exec
    .select({ purchaseLotId: lotAllocations.purchaseLotId, kg: sql<number>`sum(${lotAllocations.quantityKg})::float8` })
    .from(lotAllocations)
    .where(and(inArray(lotAllocations.purchaseLotId, ids), isNull(lotAllocations.cancelledAt)))
    .groupBy(lotAllocations.purchaseLotId);
  const inStock = await exec
    .select({ purchaseLotId: stockLotOrigins.purchaseLotId, kg: sql<number>`sum(${stockLots.remainingKg} * ${stockLotOrigins.share})::float8` })
    .from(stockLotOrigins)
    .innerJoin(stockLots, eq(stockLots.id, stockLotOrigins.stockLotId))
    .where(and(inArray(stockLotOrigins.purchaseLotId, ids), ne(stockLots.kind, 'phu_pham'), ne(stockLots.status, 'huy')))
    .groupBy(stockLotOrigins.purchaseLotId);
  const codes = new Map((await exec.select({ id: purchaseLots.id, code: purchaseLots.code }).from(purchaseLots).where(inArray(purchaseLots.id, ids))).map((p) => [p.id, p.code]));
  const out: LotWarehouseCost[] = [];
  for (const m of mine) {
    const own = costs.filter((c) => c.purchaseLotId === m.purchaseLotId);
    if (!own.length) continue;
    const base = (allocated.find((a) => a.purchaseLotId === m.purchaseLotId)?.kg ?? 0) + (inStock.find((a) => a.purchaseLotId === m.purchaseLotId)?.kg ?? 0);
    const ratio = base > 0 ? Math.min(m.kg / base, 1) : 0;
    const sum = (kind: string) => own.filter((c) => c.kind === kind).reduce((s, c) => s + c.usd, 0);
    out.push({
      purchaseLotId: m.purchaseLotId,
      code: codes.get(m.purchaseLotId) ?? '',
      dealType: own[0].dealType,
      ratio: Math.round(ratio * 1e6) / 1e6,
      storageUsd: r2(sum('luu_kho') * ratio),
      processingUsd: r2(sum('so_che') * ratio),
    });
  }
  return out;
}
