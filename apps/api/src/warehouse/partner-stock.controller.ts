import { Body, Controller, Get, HttpCode, Param, ParseUUIDPipe, Post, Query } from '@nestjs/common';
import { z } from 'zod';
import type { AuthContext } from '../auth/auth.types';
import { CurrentAuth } from '../auth/decorators';
import { parseBody } from '../common/validation';
import { issueSchema, orderSchema, receiptSchema } from './kho.schemas';
import { PartnerStockService } from './partner-stock.service';

const reasonSchema = z.object({ lyDo: z.string().trim().min(3, 'Ghi lý do').max(500) });
const listQuery = z.object({ trangThai: z.enum(['cho_xac_nhan', 'da_xac_nhan', 'tra_lai', 'rut_lai']).optional() });

/** Cổng kho đối tác (KS-4): người của kho thuê, kho nhà cung cấp ghi phiếu, chờ Vạn Thuận xác nhận. */
@Controller('cong/kho')
export class PartnerStockPortalController {
  constructor(private readonly svc: PartnerStockService) {}

  @Get()
  overview(@CurrentAuth() ctx: AuthContext) {
    return this.svc.portal(ctx);
  }

  @Post('nhan-hang')
  receipt(@Body() body: unknown, @CurrentAuth() ctx: AuthContext) {
    return this.svc.submit('nhan_hang', parseBody(receiptSchema, body), ctx);
  }

  @Post('so-che')
  processing(@Body() body: unknown, @CurrentAuth() ctx: AuthContext) {
    return this.svc.submit('so_che', parseBody(orderSchema, body), ctx);
  }

  @Post('xuat-kho')
  issue(@Body() body: unknown, @CurrentAuth() ctx: AuthContext) {
    return this.svc.submit('xuat_kho', parseBody(issueSchema, body), ctx);
  }

  @Post('phieu/:id/rut-lai')
  @HttpCode(200)
  async withdraw(@Param('id', ParseUUIDPipe) id: string, @CurrentAuth() ctx: AuthContext) {
    await this.svc.withdraw(id, ctx);
    return { ok: true };
  }
}

/** Vạn Thuận xem và xác nhận phiếu kho đối tác. */
@Controller('kho/doi-tac')
export class PartnerStockController {
  constructor(private readonly svc: PartnerStockService) {}

  @Get()
  async list(@Query() query: unknown, @CurrentAuth() ctx: AuthContext) {
    return { phieu: await this.svc.list(ctx, { status: parseBody(listQuery, query).trangThai }) };
  }

  @Post(':id/xac-nhan')
  @HttpCode(200)
  confirm(@Param('id', ParseUUIDPipe) id: string, @CurrentAuth() ctx: AuthContext) {
    return this.svc.confirm(id, ctx);
  }

  @Post(':id/tra-lai')
  @HttpCode(200)
  async returnBack(@Param('id', ParseUUIDPipe) id: string, @Body() body: unknown, @CurrentAuth() ctx: AuthContext) {
    await this.svc.returnBack(id, parseBody(reasonSchema, body).lyDo, ctx);
    return { ok: true };
  }
}
