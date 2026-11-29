import { BadRequestException, ForbiddenException, Inject, Injectable, NotFoundException } from '@nestjs/common';
import { and, asc, desc, eq, gt, gte, inArray, isNotNull, ne } from 'drizzle-orm';
import { AuditService } from '../audit/audit.service';
import type { AuthContext } from '../auth/auth.types';
import { DB, Db } from '../db/db';
import { coldReadings, commodities, facilities, facilityZones, stockLots, users } from '../db/schema';
import { COLD_MAX_C, COLD_READINGS_PER_DAY, coldReadingRefusal, dailyReadings, expiryStatus, NEAR_EXPIRY_DAYS } from './kho.rules';
import { assertKeeperOf, keeperFacilityIds } from './kho.shared';

const VN_MS = 7 * 3600000;
/** Ngày theo giờ Việt Nam, YYYY-MM-DD. */
export const vnDay = (d: Date) => new Date(d.getTime() + VN_MS).toISOString().slice(0, 10);
const DAYS_SHOWN = 14;

/** Kho lạnh (KS-9): nhiệt độ ghi tay ít nhất 2 lần mỗi ngày, cảnh báo nóng hơn −18 °C; lô có hạn dùng xếp hạn sớm trước. */
@Injectable()
export class ColdService {
  constructor(
    @Inject(DB) private readonly db: Db,
    private readonly audit: AuditService,
  ) {}

  async record(input: { zoneId: string; tempC: number; readAt: Date | null; note: string | null }, ctx: AuthContext) {
    const now = Date.now();
    const at = input.readAt ?? new Date(now);
    if (at.getTime() > now + 5 * 60000) throw new BadRequestException('Giờ đo không được ở tương lai');
    if (at.getTime() < now - 48 * 3600000) throw new BadRequestException('Chỉ ghi bù nhiệt độ trong 48 giờ gần nhất');
    return this.db.transaction(async (tx) => {
      const [zone] = await tx.select().from(facilityZones).where(eq(facilityZones.id, input.zoneId));
      if (!zone) throw new NotFoundException('Không tìm thấy khu');
      await assertKeeperOf(zone.facilityId, ctx, tx, 'ghi nhiệt độ kho lạnh');
      const bad = coldReadingRefusal(zone, input.tempC, input.note);
      if (bad) throw new BadRequestException(bad);
      const [r] = await tx.insert(coldReadings).values({ zoneId: zone.id, readAt: at, tempC: input.tempC, note: input.note, recordedBy: ctx.user.id }).returning({ id: coldReadings.id });
      const warm = input.tempC > COLD_MAX_C;
      if (warm) {
        await this.audit.record({ actorUserId: ctx.user.id, action: 'kho.nhiet_do_vuot', entityType: 'facility_zone', entityId: zone.id, detail: { khu: zone.code, nhietDo: input.tempC, viecDaLam: input.note } }, tx);
      }
      return { id: r.id, warm };
    });
  }

  async overview(ctx: AuthContext, filter: { facilityId?: string }) {
    if (!ctx.permissions.includes('KHO_XEM')) throw new ForbiddenException('Bạn không có quyền xem kho');
    const today = vnDay(new Date());
    const days = Array.from({ length: DAYS_SHOWN }, (_, i) => vnDay(new Date(Date.parse(today) - i * 86400000 + 12 * 3600000)));
    const zoneConds = [eq(facilityZones.kind, 'kho_lanh'), eq(facilityZones.active, true)];
    if (filter.facilityId) zoneConds.push(eq(facilityZones.facilityId, filter.facilityId));
    const zones = await this.db
      .select({ z: facilityZones, facilityName: facilities.name })
      .from(facilityZones)
      .innerJoin(facilities, eq(facilities.id, facilityZones.facilityId))
      .where(and(...zoneConds))
      .orderBy(asc(facilities.name), asc(facilityZones.code));
    const since = new Date(Date.parse(days[days.length - 1]) - VN_MS);
    const readings = zones.length
      ? await this.db
          .select({ r: coldReadings, by: users.fullName })
          .from(coldReadings)
          .innerJoin(users, eq(users.id, coldReadings.recordedBy))
          .where(and(inArray(coldReadings.zoneId, zones.map((z) => z.z.id)), gte(coldReadings.readAt, since)))
          .orderBy(desc(coldReadings.readAt))
      : [];
    const mine = await keeperFacilityIds(ctx.user.id, this.db);
    const keeper = ctx.permissions.includes('KHO_GHI_PHIEU');

    const lotConds = [isNotNull(stockLots.expiresOn), gt(stockLots.remainingKg, 0), ne(stockLots.status, 'huy')];
    if (filter.facilityId) lotConds.push(eq(stockLots.facilityId, filter.facilityId));
    const lots = await this.db
      .select({ s: stockLots, facilityName: facilities.name, zoneCode: facilityZones.code, commodityName: commodities.name })
      .from(stockLots)
      .innerJoin(facilities, eq(facilities.id, stockLots.facilityId))
      .innerJoin(facilityZones, eq(facilityZones.id, stockLots.zoneId))
      .innerJoin(commodities, eq(commodities.id, stockLots.commodityId))
      .where(and(...lotConds))
      .orderBy(asc(stockLots.expiresOn), asc(stockLots.code))
      .limit(500);

    return {
      homNay: today,
      nguongC: COLD_MAX_C,
      soLanMoiNgay: COLD_READINGS_PER_DAY,
      ganHetNgay: NEAR_EXPIRY_DAYS,
      khu: zones.map(({ z, facilityName }) => {
        const rs = readings.filter((x) => x.r.zoneId === z.id);
        const ngay = dailyReadings(rs.map((x) => ({ readAt: x.r.readAt, tempC: x.r.tempC })), days);
        return {
          id: z.id,
          code: z.code,
          name: z.name,
          facilityId: z.facilityId,
          facilityName,
          moiNhat: rs[0] ? { readAt: rs[0].r.readAt, tempC: rs[0].r.tempC, by: rs[0].by } : null,
          ngay,
          // Hôm nay còn đang ghi nên không tính là thiếu
          ngayThieu: ngay.filter((d) => d.missing && d.day !== today).length,
          ngayNong: ngay.filter((d) => d.warm).length,
          lanGhi: rs.slice(0, 30).map((x) => ({ id: x.r.id, readAt: x.r.readAt, tempC: x.r.tempC, note: x.r.note, by: x.by, warm: x.r.tempC > COLD_MAX_C })),
          quyen: { ghi: keeper && mine.has(z.facilityId) },
        };
      }),
      loTon: lots.map((x) => ({
        id: x.s.id,
        code: x.s.code,
        facilityName: x.facilityName,
        zoneCode: x.zoneCode,
        commodityName: x.commodityName,
        kind: x.s.kind,
        grade: x.s.grade,
        remainingKg: x.s.remainingKg,
        receivedOn: x.s.receivedOn,
        expiresOn: x.s.expiresOn,
        status: x.s.status,
        ...expiryStatus(x.s.expiresOn, today),
      })),
    };
  }
}
