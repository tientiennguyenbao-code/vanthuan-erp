import { Body, Controller, Get, HttpCode, Param, ParseUUIDPipe, Post, Query } from '@nestjs/common';
import { z } from 'zod';
import type { AuthContext } from '../auth/auth.types';
import { CurrentAuth } from '../auth/decorators';
import { parseBody } from '../common/validation';
import { CostService } from './cost.service';

const optText = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .nullish()
    .transform((v) => (v ? v : null));
const date = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Ngày dạng YYYY-MM-DD');
const currency = z.string().trim().toUpperCase().regex(/^[A-Z]{3}$/, 'Mã tiền tệ 3 chữ cái');

const costSchema = z.object({
  loai: z.enum(['luu_kho', 'so_che']),
  khoId: z.uuid().nullish(),
  tuNgay: date.nullish(),
  denNgay: date.nullish(),
  lenhSoCheId: z.uuid().nullish(),
  soTien: z.number().positive('Số tiền phải lớn hơn 0').max(1e13),
  tienTe: currency,
  tyGiaUsd: z.number().positive('Tỷ giá phải lớn hơn 0').max(1e7).nullish(),
  soHoaDon: optText(100),
  ghiChu: optText(1000),
});
const suggestQuery = z.object({ khoId: z.uuid(), tu: date, den: date });
const listQuery = z.object({ khoId: z.uuid().optional() });
const reasonSchema = z.object({ lyDo: z.string().trim().min(3, 'Ghi lý do').max(500) });
const rateSchema = z.object({ donGia: z.number().positive('Đơn giá phải lớn hơn 0').max(1e12).nullable(), tienTe: currency.nullish() });

/** Phí lưu kho, phí sơ chế (KS-7). */
@Controller('kho')
export class CostController {
  constructor(private readonly costs: CostService) {}

  @Get('chi-phi')
  list(@Query() query: unknown, @CurrentAuth() ctx: AuthContext) {
    return this.costs.list(ctx, { facilityId: parseBody(listQuery, query).khoId });
  }

  @Get('chi-phi/goi-y')
  suggest(@Query() query: unknown, @CurrentAuth() ctx: AuthContext) {
    const q = parseBody(suggestQuery, query);
    return this.costs.suggest(q.khoId, q.tu, q.den, ctx);
  }

  @Get('chi-phi/lenh-so-che')
  async orders(@CurrentAuth() ctx: AuthContext) {
    return { lenh: await this.costs.orders(ctx) };
  }

  @Post('chi-phi')
  create(@Body() body: unknown, @CurrentAuth() ctx: AuthContext) {
    const b = parseBody(costSchema, body);
    return this.costs.create(
      {
        kind: b.loai,
        facilityId: b.khoId ?? null,
        periodFrom: b.tuNgay ?? null,
        periodTo: b.denNgay ?? null,
        processingOrderId: b.lenhSoCheId ?? null,
        amount: b.soTien,
        currency: b.tienTe,
        fxPerUsd: b.tyGiaUsd ?? null,
        invoiceRef: b.soHoaDon,
        note: b.ghiChu,
      },
      ctx,
    );
  }

  @Post('chi-phi/:id/huy')
  @HttpCode(200)
  async void(@Param('id', ParseUUIDPipe) id: string, @Body() body: unknown, @CurrentAuth() ctx: AuthContext) {
    await this.costs.void(id, parseBody(reasonSchema, body).lyDo, ctx);
    return { ok: true };
  }

  @Post(':id/don-gia')
  @HttpCode(200)
  async rate(@Param('id', ParseUUIDPipe) id: string, @Body() body: unknown, @CurrentAuth() ctx: AuthContext) {
    const b = parseBody(rateSchema, body);
    await this.costs.setRate(id, b.donGia, b.donGia === null ? null : (b.tienTe ?? 'VND'), ctx);
    return { ok: true };
  }
}
