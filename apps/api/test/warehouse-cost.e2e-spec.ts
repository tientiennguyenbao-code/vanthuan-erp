import { INestApplication } from '@nestjs/common';
import { codeFor, createUser, fullFirstLogin, startApp } from './helpers';

type Agent = Awaited<ReturnType<typeof fullFirstLogin>>['agent'];

const terms = (soLuong: number, over: Record<string, unknown> = {}) => ({
  soLuong,
  donVi: 'tan',
  dungSaiPhanTram: 5,
  donGia: 6500,
  tienTe: 'USD',
  tyGiaUsd: null,
  incoterms: 'FOB',
  cangDi: 'Cát Lái',
  cangDen: null,
  lichGiao: 'Tháng 2/2027',
  dieuKhoanThanhToan: 'L/C trả ngay',
  tyLePhiPhanTram: null,
  ghiChu: null,
  ...over,
});
const vnToday = () => new Date(Date.now() + 7 * 3600000).toISOString().slice(0, 10);
const plusDays = (d: string, n: number) => new Date(Date.parse(d) + n * 86400000).toISOString().slice(0, 10);
const r2 = (n: number) => Math.round(n * 100) / 100;

interface Phan { purchaseLotId: string; dealType: string; weight: number; amountUsd: number }

describe('Kho: phí lưu kho, phí sơ chế vào quyết toán (KS-7)', () => {
  let app: INestApplication;
  let nv: Agent;
  let tp: Agent;
  let tk: Agent;
  let kt: Agent;
  let n = 0;
  const ids: Record<string, string> = {};
  const sfx = Date.now() % 100000;
  const today = vnToday();
  const d5 = plusDays(today, -5);

  async function partner(roles: string[]) {
    const res = await nv.post('/api/doi-tac').send({ code: `PK${sfx}${++n}`, name: `Đối tác phí kho ${n}`, country: 'VN', category: 'doanh_nghiep_thuong_mai', roles }).expect(201);
    const id = res.body.id as string;
    await nv.post(`/api/doi-tac/${id}/tai-lieu`).send({ docType: 'Giấy đăng ký kinh doanh', number: `DPK${n}` }).expect(201);
    await nv.post(`/api/doi-tac/${id}/trinh-tham-dinh`).send({ riskRating: 'thap', screeningNote: 'Không có trong danh sách trừng phạt' }).expect(200);
    await tp.post(`/api/doi-tac/${id}/quyet-dinh-tham-dinh`).send({ dongY: true }).expect(200);
    return id;
  }
  async function signed(body: Record<string, unknown>) {
    const c = await nv.post('/api/hop-dong').send({ matHangId: ids.tieu, ...body }).expect(201);
    await nv.post(`/api/hop-dong/${c.body.id}/trinh-ky`).expect(200);
    const g = await fullFirstLogin(app, await createUser(app, ['GIAM_DOC'], 'gdpk'));
    await g.agent.post(`/api/hop-dong/${c.body.id}/ky`).send({ ma2Lop: codeFor(g.secret, 1) }).expect(200);
    return c.body.id as string;
  }
  const lot = async (loai: 'mua' | 'moi_gioi') =>
    (await nv.post('/api/lo-mua').send({ hopDongId: await signed({ loai, benBanId: ids.ncc, dieuKhoan: terms(10, { tyLePhiPhanTram: 1.5 }) }) }).expect(201)).body.id as string;
  async function nhan(loMuaId: string, kg: number) {
    await nv.post(`/api/lo-mua/${loMuaId}/su-kien`).send({ loai: 'thu_gom', khoiLuongKg: kg }).expect(200);
    return (await tk.post('/api/kho/nhan-hang').send({ loMuaId, khoId: ids.kho, khuId: ids.khu, ngayNhan: d5, khoiLuongKg: kg }).expect(201)).body.stockLotId as string;
  }
  const phieu = async (id: string) => (await kt.get(`/api/kho/chi-phi?khoId=${ids.kho}`).expect(200)).body.phieu.find((x: { id: string }) => x.id === id);
  const phan = (p: { phan: Phan[] }, lotId: string) => p.phan.find((x) => x.purchaseLotId === lotId)!;

  beforeAll(async () => {
    app = await startApp();
    nv = (await fullFirstLogin(app, await createUser(app, ['NHAN_VIEN_KD'], 'pknv'))).agent;
    tp = (await fullFirstLogin(app, await createUser(app, ['TRUONG_PHONG_KD'], 'pktp'))).agent;
    kt = (await fullFirstLogin(app, await createUser(app, ['KE_TOAN_VIEN'], 'pkkt'))).agent;
    const gd = (await fullFirstLogin(app, await createUser(app, ['GIAM_DOC'], 'pkgd'))).agent;
    const u1 = await createUser(app, ['THU_KHO'], 'pktk');
    tk = (await fullFirstLogin(app, u1)).agent;
    ids.tieu = (await tp.post('/api/danh-muc/mat-hang').send({ code: `PKT${sfx}`, name: 'Tiêu đen 550 g/l', sector: 'gia_vi' }).expect(201)).body.id;
    ids.ncc = await partner(['nha_cung_cap']);
    const buyer = await partner(['nguoi_mua']);
    const chuKho = await partner(['kho']);
    ids.kho = (await tp.post('/api/danh-muc/co-so').send({ name: `Kho thuê Bình Dương ${sfx}`, kind: 'kho', ownership: 'thue', partnerId: chuKho }).expect(201)).body.id;
    ids.khoRong = (await tp.post('/api/danh-muc/co-so').send({ name: `Kho trống ${sfx}`, kind: 'kho', ownership: 'thue', partnerId: chuKho }).expect(201)).body.id;
    ids.khu = (await tp.post(`/api/kho/${ids.kho}/khu`).send({ ma: 'B', ten: 'Khu thường', loai: 'thuong' }).expect(201)).body.id;
    await tp.post(`/api/kho/${ids.kho}/thu-kho`).send({ nguoiDungId: u1.id }).expect(200);
    await gd.post('/api/kho/dinh-muc').send({ nganh: 'gia_vi', congDoan: 'lam_sach', phanTram: 2 }).expect(200);
    ids.lmA = await lot('mua');
    ids.lmB = await lot('mua');
    ids.lmG = await lot('moi_gioi');
    ids.ltA = await nhan(ids.lmA, 3000);
    ids.ltB = await nhan(ids.lmB, 1000);
    ids.ltG = await nhan(ids.lmG, 2000);
    // Hôm nay: làm sạch 1.000 kg A + 1.000 kg B → 1.960 kg thành phẩm (50% A, 50% B), hao hụt 40 kg
    const so = await tk
      .post('/api/kho/so-che')
      .send({ khoId: ids.kho, congDoan: 'lam_sach', ngay: today, dauVao: [{ loTonId: ids.ltA, khoiLuongKg: 1000 }, { loTonId: ids.ltB, khoiLuongKg: 1000 }], dauRa: [{ loai: 'thanh_pham', hang: '550 g/l', khoiLuongKg: 1960, khuId: ids.khu }] })
      .expect(201);
    ids.lsc = so.body.id;
    const l = (await tk.get('/api/kho/so-che').expect(200)).body.lenh.find((x: { id: string }) => x.id === so.body.id);
    ids.tp = l.dauRa[0].id;
    // Xuất 980 kg thành phẩm cho lô xuất: quy về 490 kg A, 490 kg B
    const ban = await signed({ loai: 'ban', benMuaId: buyer, dieuKhoan: terms(1) });
    ids.lx = (await nv.post('/api/lo-xuat').send({ hopDongDoiUngId: ban, thiTruong: 'US' }).expect(201)).body.id;
    await tk.post('/api/kho/xuat-kho').send({ khoId: ids.kho, loXuatId: ids.lx, ngayXuat: today, dong: [{ loTonId: ids.tp, khoiLuongKg: 980 }] }).expect(201);
  });
  afterAll(async () => {
    await app.close();
  });

  it('chỉ kế toán ghi phí; Trưởng phòng KD khai đơn giá thuê để gợi ý số tiền', async () => {
    const body = { loai: 'luu_kho', khoId: ids.kho, tuNgay: d5, denNgay: today, soTien: 50, tienTe: 'USD' };
    await tk.post('/api/kho/chi-phi').send(body).expect(403);
    await tp.post('/api/kho/chi-phi').send(body).expect(403);
    await kt.post(`/api/kho/${ids.kho}/don-gia`).send({ donGia: 60000, tienTe: 'VND' }).expect(403);
    await tp.post(`/api/kho/${ids.kho}/don-gia`).send({ donGia: 60000, tienTe: 'VND' }).expect(200);
    const g = (await kt.get(`/api/kho/chi-phi/goi-y?khoId=${ids.kho}&tu=${d5}&den=${today}`).expect(200)).body;
    // A: 5 ngày × 3.000 + hôm nay 2.000 + 490 thành phẩm; B: 5 × 1.000 + 490; G: 6 × 2.000
    expect(g).toMatchObject({ soNgay: 6, tanNgay: 17.49 + 5.49 + 12, soLoMua: 3, donGia: 60000, tienTe: 'VND' });
    expect(g.goiY).toBe(r2((60000 * 34980) / 1000 / 30));
  });

  it('kỳ chưa kết thúc, kho không có hàng, thiếu tỷ giá: không ghi được', async () => {
    const base = { loai: 'luu_kho', khoId: ids.kho, tuNgay: d5, denNgay: today, soTien: 1_200_000, tienTe: 'VND' };
    expect((await kt.post('/api/kho/chi-phi').send(base).expect(400)).body.message).toMatch(/tỷ giá/);
    expect((await kt.post('/api/kho/chi-phi').send({ ...base, tyGiaUsd: 24000, denNgay: plusDays(today, 1) }).expect(400)).body.message).toMatch(/chưa kết thúc/);
    expect((await kt.post('/api/kho/chi-phi').send({ ...base, tyGiaUsd: 24000, khoId: ids.khoRong }).expect(400)).body.message).toMatch(/không có hàng nằm kho/);
  });

  it('phí lưu kho chia cho lô mua theo kg × ngày, theo ngày ghi trên phiếu; môi giới ghi để theo dõi', async () => {
    const r = await kt.post('/api/kho/chi-phi').send({ loai: 'luu_kho', khoId: ids.kho, tuNgay: d5, denNgay: today, soTien: 2_099_000, tienTe: 'VND', tyGiaUsd: 25000, soHoaDon: 'HĐ 0001234' }).expect(201);
    expect(r.body).toMatchObject({ soTienUsd: 83.96, soLoMua: 3, loDaQuyetToan: [] });
    ids.pkLuu = r.body.id;
    const p = await phieu(r.body.id);
    expect(p).toMatchObject({ code: r.body.code, loai: 'Phí lưu kho', amountUsd: 83.96, invoiceRef: 'HĐ 0001234' });
    expect(phan(p, ids.lmA)).toMatchObject({ dealType: 'mua_dut', weight: 17490, amountUsd: r2((83.96 * 17490) / 34980) });
    expect(phan(p, ids.lmB)).toMatchObject({ dealType: 'mua_dut', weight: 5490 });
    expect(phan(p, ids.lmG)).toMatchObject({ dealType: 'moi_gioi', weight: 12000, amountUsd: 28.8 });
    expect(r2(p.phan.reduce((s: number, x: Phan) => s + x.amountUsd, 0))).toBe(83.96);
  });

  it('phí sơ chế chia theo kg đầu vào của lệnh', async () => {
    const r = await kt.post('/api/kho/chi-phi').send({ loai: 'so_che', lenhSoCheId: ids.lsc, soTien: 100, tienTe: 'USD' }).expect(201);
    ids.pkSoChe = r.body.id;
    const p = await phieu(r.body.id);
    expect(p).toMatchObject({ loai: 'Phí sơ chế', facilityId: ids.kho });
    expect(p.phan.map((x: Phan) => [x.purchaseLotId, x.weight, x.amountUsd]).sort()).toEqual([[ids.lmA, 1000, 50], [ids.lmB, 1000, 50]].sort());
    expect((await kt.get('/api/kho/chi-phi/lenh-so-che').expect(200)).body.lenh.some((x: { id: string }) => x.id === ids.lsc)).toBe(true);
  });

  it('quyết toán lô xuất mua đứt trừ phần phí của hàng đã xuất; phần hàng còn trong kho gánh phần còn lại', async () => {
    const luu = await phieu(ids.pkLuu);
    const qt = (await kt.get(`/api/lo-xuat/${ids.lx}/quyet-toan`).expect(200)).body;
    // A: 490 kg đã xuất trên 490 + 2.000 nguyên liệu + 490 thành phẩm còn lại; B: 490 trên 490 + 490
    const ra = 490 / 2980;
    const kho = r2(r2(phan(luu, ids.lmA).amountUsd * ra) + r2(phan(luu, ids.lmB).amountUsd * 0.5));
    const soChe = r2(r2(50 * ra) + 25);
    const line = (ma: string) => qt.duThao.dong.find((d: { ma: string }) => d.ma === ma);
    expect(line('phi_kho_phan_bo').soTienUsd).toBeCloseTo(-kho, 2);
    expect(line('phi_so_che_phan_bo').soTienUsd).toBeCloseTo(-soChe, 2);
    expect(qt.duThao.tongHop).toMatchObject({ phiKhoPhanBoUsd: kho, phiSoChePhanBoUsd: soChe });
  });

  it('huỷ phiếu phí có lý do; phí huỷ không còn trong quyết toán', async () => {
    await tk.post(`/api/kho/chi-phi/${ids.pkSoChe}/huy`).send({ lyDo: 'Ghi nhầm hoá đơn' }).expect(403);
    await kt.post(`/api/kho/chi-phi/${ids.pkSoChe}/huy`).send({ lyDo: 'Ghi nhầm hoá đơn' }).expect(200);
    await kt.post(`/api/kho/chi-phi/${ids.pkSoChe}/huy`).send({ lyDo: 'Ghi nhầm hoá đơn' }).expect(400);
    expect((await phieu(ids.pkSoChe)).voidReason).toBe('Ghi nhầm hoá đơn');
    const qt = (await kt.get(`/api/lo-xuat/${ids.lx}/quyet-toan`).expect(200)).body;
    expect(qt.duThao.dong.some((d: { ma: string }) => d.ma === 'phi_so_che_phan_bo')).toBe(false);
  });
});
