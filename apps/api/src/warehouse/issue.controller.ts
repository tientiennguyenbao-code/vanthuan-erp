import { Body, Controller, Get, HttpCode, Param, ParseUUIDPipe, Post, Query } from '@nestjs/common';
import { z } from 'zod';
import type { AuthContext } from '../auth/auth.types';
import { CurrentAuth } from '../auth/decorators';
import { parseBody } from '../common/validation';
import { issueSchema, toIssueInput } from './kho.schemas';
import { IssueService } from './issue.service';


const listSchema = z.object({ khoId: z.uuid().optional(), loXuatId: z.uuid().optional() });
const reasonSchema = z.object({ lyDo: z.string().trim().min(3, 'Ghi lý do').max(500) });

@Controller('kho/xuat-kho')
export class IssueController {
  constructor(private readonly xuat: IssueService) {}

  @Get('lo-xuat')
  async targets(@CurrentAuth() ctx: AuthContext) {
    return { loXuat: await this.xuat.targets(ctx) };
  }

  @Get()
  async list(@Query() query: unknown, @CurrentAuth() ctx: AuthContext) {
    const q = parseBody(listSchema, query);
    return { phieu: await this.xuat.list(ctx, { facilityId: q.khoId, exportLotId: q.loXuatId }) };
  }

  @Post()
  create(@Body() body: unknown, @CurrentAuth() ctx: AuthContext) {
    return this.xuat.create(toIssueInput(parseBody(issueSchema, body)), ctx);
  }

  @Post(':id/huy')
  @HttpCode(200)
  async void(@Param('id', ParseUUIDPipe) id: string, @Body() body: unknown, @CurrentAuth() ctx: AuthContext) {
    await this.xuat.void(id, parseBody(reasonSchema, body).lyDo, ctx);
    return { ok: true };
  }
}
