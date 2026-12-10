import { costPeriodRefusal, kgDays, splitByWeight, storageSuggestion } from './kho.rules';

describe('Phí kho (KS-7)', () => {
  it('kg × ngày cộng số tồn cuối mỗi ngày trong kỳ, tính cả hai đầu', () => {
    // Nhận 1.000 kg ngày 5, xuất 400 kg ngày 8, kỳ 1 → 10
    const moves = [
      { day: '2026-11-05', kg: 1000 },
      { day: '2026-11-08', kg: -400 },
    ];
    // ngày 5, 6, 7: 1.000; ngày 8, 9, 10: 600
    expect(kgDays(moves, '2026-11-01', '2026-11-10')).toBe(4800);
    // Hàng vào trước kỳ vẫn tính tồn đầu kỳ
    expect(kgDays(moves, '2026-11-09', '2026-11-10')).toBe(1200);
    // Nhận và xuất hết trong ngày: không nằm kho đêm nào
    expect(kgDays([{ day: '2026-11-03', kg: 500 }, { day: '2026-11-03', kg: -500 }], '2026-11-01', '2026-11-30')).toBe(0);
    expect(kgDays([{ day: '2026-12-01', kg: 500 }], '2026-11-01', '2026-11-30')).toBe(0);
  });

  it('chia theo trọng số, làm tròn cent, tổng khớp số tiền', () => {
    const s = splitByWeight(100, [
      { key: 'a', weight: 1 },
      { key: 'b', weight: 1 },
      { key: 'c', weight: 1 },
      { key: 'd', weight: 0 },
    ]);
    expect(s.map((x) => x.key)).toEqual(['a', 'b', 'c']);
    expect(s.reduce((t, x) => t + x.amountUsd, 0)).toBeCloseTo(100, 6);
    expect(s.map((x) => x.amountUsd).sort()).toEqual([33.33, 33.33, 33.34]);
    expect(splitByWeight(50, [{ key: 'a', weight: 0 }])).toEqual([]);
  });

  it('gợi ý tiền thuê theo đơn giá mỗi tấn mỗi tháng', () => {
    // 2 USD/tấn/tháng, 300 tấn trong 30 ngày = 9.000.000 kg-ngày
    expect(storageSuggestion(2, 9_000_000)).toBe(600);
  });

  it('kỳ phí phải đã qua, đúng thứ tự, không quá một năm', () => {
    expect(costPeriodRefusal('2026-11-01', '2026-11-30', '2026-12-10')).toBeNull();
    expect(costPeriodRefusal('2026-11-30', '2026-11-01', '2026-12-10')).toMatch(/sau ngày đầu kỳ/);
    expect(costPeriodRefusal('2026-12-01', '2026-12-31', '2026-12-10')).toMatch(/chưa kết thúc/);
    expect(costPeriodRefusal('2025-01-01', '2026-11-30', '2026-12-10')).toMatch(/366 ngày/);
  });
});
