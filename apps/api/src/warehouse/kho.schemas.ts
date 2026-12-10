/** Khuôn dữ liệu phiếu nhận hàng, lệnh sơ chế, phiếu xuất kho: dùng chung cho thủ kho và cổng kho đối tác (KS-4). */
import { z } from 'zod';
import type { IssueInput } from './issue.service';
import type { OrderInput } from './processing.service';
import type { ReceiptInput } from './warehouse.service';

const optText = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .nullish()
    .transform((v) => (v ? v : null));
const date = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Ngày dạng YYYY-MM-DD');

export const receiptSchema = z.object({
  loMuaId: z.uuid(),
  khoId: z.uuid(),
  khuId: z.uuid(),
  ngayNhan: date,
  bienSoXe: optText(30),
  soPhieuCan: optText(60),
  khoiLuongKg: z.number().positive('Khối lượng phải lớn hơn 0').max(1e8),
  soBao: z.number().int().positive().max(1e6).nullish(),
  doAmPhanTram: z.number().min(0).max(100).nullish(),
  hanDung: date.nullish(),
  ghiChu: optText(1000),
});

export const orderSchema = z.object({
  khoId: z.uuid(),
  congDoan: z.string().min(1, 'Chọn công đoạn'),
  ngay: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Ngày dạng YYYY-MM-DD'),
  dauVao: z.array(z.object({ loTonId: z.uuid(), khoiLuongKg: z.number().positive('Khối lượng lấy vào phải lớn hơn 0').max(1e8) })).min(1, 'Chọn ít nhất một lô tồn đầu vào').max(50),
  dauRa: z
    .array(
      z.object({
        loai: z.enum(['thanh_pham', 'phu_pham']),
        hang: optText(40),
        khoiLuongKg: z.number().positive('Khối lượng đầu ra phải lớn hơn 0').max(1e8),
        soBao: z.number().int().positive().max(1e6).nullish(),
        khuId: z.uuid(),
        hanDung: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Ngày dạng YYYY-MM-DD').nullish(),
      }),
    )
    .min(1, 'Ghi ít nhất một dòng đầu ra')
    .max(30),
  lyDoVuot: optText(1000),
  ghiChu: optText(1000),
});

export const issueSchema = z.object({
  loXuatId: z.uuid(),
  khoId: z.uuid(),
  ngayXuat: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Ngày dạng YYYY-MM-DD'),
  bienSoXe: optText(30),
  soContainer: optText(30),
  dong: z.array(z.object({ loTonId: z.uuid(), khoiLuongKg: z.number().positive('Khối lượng xuất phải lớn hơn 0').max(1e8) })).min(1, 'Chọn ít nhất một lô tồn').max(50),
  ghiChu: optText(1000),
});

export type ReceiptBody = z.infer<typeof receiptSchema>;
export type OrderBody = z.infer<typeof orderSchema>;
export type IssueBody = z.infer<typeof issueSchema>;

export const toReceiptInput = (b: ReceiptBody): ReceiptInput => ({
  purchaseLotId: b.loMuaId,
  facilityId: b.khoId,
  zoneId: b.khuId,
  receivedOn: b.ngayNhan,
  vehicleNo: b.bienSoXe,
  weighTicketNo: b.soPhieuCan,
  quantityKg: b.khoiLuongKg,
  bags: b.soBao ?? null,
  moisturePct: b.doAmPhanTram ?? null,
  expiresOn: b.hanDung ?? null,
  note: b.ghiChu,
});

export const toOrderInput = (b: OrderBody): OrderInput => ({
  facilityId: b.khoId,
  step: b.congDoan,
  processedOn: b.ngay,
  inputs: b.dauVao.map((i) => ({ stockLotId: i.loTonId, quantityKg: i.khoiLuongKg })),
  outputs: b.dauRa.map((o) => ({ kind: o.loai, grade: o.hang, quantityKg: o.khoiLuongKg, bags: o.soBao ?? null, zoneId: o.khuId, expiresOn: o.hanDung ?? null })),
  overReason: b.lyDoVuot,
  note: b.ghiChu,
});

export const toIssueInput = (b: IssueBody): IssueInput => ({
  exportLotId: b.loXuatId,
  facilityId: b.khoId,
  issuedOn: b.ngayXuat,
  vehicleNo: b.bienSoXe,
  containerNo: b.soContainer,
  lines: b.dong.map((d) => ({ stockLotId: d.loTonId, quantityKg: d.khoiLuongKg })),
  note: b.ghiChu,
});
