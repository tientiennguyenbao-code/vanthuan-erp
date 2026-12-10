import { INestApplication } from '@nestjs/common';
import { codeFor, createUser, fullFirstLogin, startApp, uniqueEmail } from './helpers';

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

interface Phieu { id: string; code: string; status: string; tomTat: string; resultCode: string | null; quyen?: { xacNhan: boolean } }

describe('Cổng kho đối tác: kho thuê, kho nhà cung cấp ghi phiếu, Vạn Thuận xác nhận (KS-4)', () => {
  let app: INestApplication;
  let nv: Agent;
  let tp: Agent;
  let tm: Agent;
  let tk: Agent;
  let tkKhac: Agent;
  let khoThue: Agent;
  let ncc: Agent;
  let n = 0;
  const ids: Record<string, string> = {};
  const sfx = Date.now() % 100000;
  const today = vnToday();

  async function partner(name: string, roles: string[]) {
    const res = await nv.post('/api/doi-tac').send({ code: `KD${sfx}${++n}`, name, country: 'VN', category: 'doanh_nghiep_thuong_mai', roles }).expect(201);
    const id = res.body.id as string;
    await nv.post(`/api/doi-tac/${id}/tai-lieu`).send({ docType: 'Giấy đăng ký kinh doanh', number: `DKD${n}` }).expect(201);
    await nv.post(`/api/doi-tac/${id}/trinh-tham-dinh`).send({ riskRating: 'thap', screeningNote: 'Không có trong danh sách trừng phạt' }).expect(200);
    await tp.post(`/api/doi-tac/${id}/quyet-dinh-tham-dinh`).send({ dongY: true }).expect(200);
    return id;
  }
  async function account(partnerId: string, vai: string) {
    const email = uniqueEmail('cong');
    const r = await nv.post(`/api/doi-tac/${partnerId}/tai-khoan-cong`).send({ email, hoTen: 'Người kho đối tác', vai }).expect(201);
    return (await fullFirstLogin(app, { email, password: r.body.matKhauTam })).agent;
  }
  async function signed(body: Record<string, unknown>) {
    const c = await nv.post('/api/hop-dong').send({ matHangId: ids.tieu, ...body }).expect(201);
    await nv.post(`/api/hop-dong/${c.body.id}/trinh-ky`).expect(200);
    const g = await fullFirstLogin(app, await createUser(app, ['GIAM_DOC'], 'gdkd'));
    await g.agent.post(`/api/hop-dong/${c.body.id}/ky`).send({ ma2Lop: codeFor(g.secret, 1) }).expect(200);
    return c.body.id as string;
  }
  async function lot(supplier: string) {
    const id = (await nv.post('/api/lo-mua').send({ hopDongId: await signed({ loai: 'mua', benBanId: supplier, dieuKhoan: terms(10, { tyLePhiPhanTram: 1.5 }) }) }).expect(201)).body.id as string;
    await nv.post(`/api/lo-mua/${id}/su-kien`).send({ loai: 'thu_gom', khoiLuongKg: 5000 }).expect(200);
    return id;
  }
  const list = async (a: Agent = tm) => (await a.get('/api/kho/doi-tac').expect(200)).body.phieu as Phieu[];
  const one = async (id: string, a: Agent = tm) => (await list(a)).find((x) => x.id === id)!;
  const nhan = (over: Record<string, unknown> = {}) => ({ loMuaId: ids.lmA, khoId: ids.kho, khuId: ids.khu, ngayNhan: today, khoiLuongKg: 3000, bienSoXe: '61C-204.18', ...over });

  beforeAll(async () => {
    app = await startApp();
    nv = (await fullFirstLogin(app, await createUser(app, ['NHAN_VIEN_KD'], 'kdnv'))).agent;
    tp = (await fullFirstLogin(app, await createUser(app, ['TRUONG_PHONG_KD'], 'kdtp'))).agent;
    tm = (await fullFirstLogin(app, await createUser(app, ['NHAN_VIEN_THU_MUA'], 'kdtm'))).agent;
    const gd = (await fullFirstLogin(app, await createUser(app, ['GIAM_DOC'], 'kdgd'))).agent;
    const u = await createUser(app, ['THU_KHO'], 'kdtk');
    tk = (await fullFirstLogin(app, u)).agent;
    tkKhac = (await fullFirstLogin(app, await createUser(app, ['THU_KHO'], 'kdtk2'))).agent;
    ids.tieu = (await tp.post('/api/danh-muc/mat-hang').send({ code: `KDT${sfx}`, name: 'Tiêu đen', sector: 'gia_vi' }).expect(201)).body.id;
    const chuKho = await partner('Kho vận Sóng Thần', ['kho']);
    ids.ncc = await partner('HTX Tiêu Lộc Ninh', ['nha_cung_cap']);
    ids.ncc2 = await partner('Đại lý tiêu Chư Sê', ['nha_cung_cap']);
    const buyer = await partner('Spice LLC', ['nguoi_mua']);
    ids.kho = (await tp.post('/api/danh-muc/co-so').send({ name: `Kho thuê Sóng Thần ${sfx}`, kind: 'kho', ownership: 'thue', partnerId: chuKho }).expect(201)).body.id;
    ids.khoNcc = (await tp.post('/api/danh-muc/co-so').send({ name: `Kho HTX Lộc Ninh ${sfx}`, kind: 'kho', ownership: 'cua_nha_cung_cap', partnerId: ids.ncc }).expect(201)).body.id;
    ids.khu = (await tp.post(`/api/kho/${ids.kho}/khu`).send({ ma: 'B1', ten: 'Khu thường', loai: 'thuong' }).expect(201)).body.id;
    ids.khuEudr = (await tp.post(`/api/kho/${ids.kho}/khu`).send({ ma: 'A1', ten: 'Khu đủ EUDR', loai: 'du_eudr' }).expect(201)).body.id;
    ids.khuNcc = (await tp.post(`/api/kho/${ids.khoNcc}/khu`).send({ ma: 'K', ten: 'Kho chính', loai: 'thuong' }).expect(201)).body.id;
    await tp.post(`/api/kho/${ids.kho}/thu-kho`).send({ nguoiDungId: u.id }).expect(200);
    await gd.post('/api/kho/dinh-muc').send({ nganh: 'gia_vi', congDoan: 'lam_sach', phanTram: 2 }).expect(200);
    ids.lmA = await lot(ids.ncc);
    ids.lmB = await lot(ids.ncc2);
    const ban = await signed({ loai: 'ban', benMuaId: buyer, dieuKhoan: terms(3) });
    ids.lx = (await nv.post('/api/lo-xuat').send({ hopDongDoiUngId: ban, thiTruong: 'US' }).expect(201)).body.id;
    khoThue = await account(chuKho, 'kho');
    ncc = await account(ids.ncc, 'nha_cung_cap');
  });
  afterAll(async () => {
    await app.close();
  });

  it('người kho đối tác chỉ thấy kho của mình và không ghi thẳng vào sổ kho', async () => {
    const c = (await khoThue.get('/api/cong/kho').expect(200)).body;
    expect(c.kho.map((k: { id: string }) => k.id)).toEqual([ids.kho]);
    expect(c.kho[0].loMua.map((l: { id: string }) => l.id)).toEqual(expect.arrayContaining([ids.lmA, ids.lmB]));
    expect(c.loXuat.find((x: { id: string }) => x.id === ids.lx)).toMatchObject({ market: 'US' });
    expect(c.loXuat[0]).not.toHaveProperty('buyerName');
    await khoThue.post('/api/kho/nhan-hang').send(nhan()).expect(403);
    await khoThue.post('/api/cong/kho/nhan-hang').send(nhan({ khoId: ids.khoNcc, khuId: ids.khuNcc })).expect(403);
    // Kho của nhà cung cấp chỉ nhận hàng của chính nhà cung cấp đó
    const k = (await ncc.get('/api/cong/kho').expect(200)).body.kho;
    expect(k.map((x: { id: string }) => x.id)).toEqual([ids.khoNcc]);
    expect(k[0].loMua.map((l: { id: string }) => l.id)).toEqual([ids.lmA]);
    const sai = await ncc.post('/api/cong/kho/nhan-hang').send(nhan({ loMuaId: ids.lmB, khoId: ids.khoNcc, khuId: ids.khuNcc })).expect(400);
    expect(sai.body.message).toMatch(/chỉ nhận hàng của chính nhà cung cấp/);
  });

  it('gửi phiếu được kiểm ngay theo quy tắc kho; phiếu đúng chờ xác nhận, chưa vào tồn', async () => {
    const eudr = await khoThue.post('/api/cong/kho/nhan-hang').send(nhan({ khuId: ids.khuEudr })).expect(400);
    expect(eudr.body.message).toMatch(/chỉ nhận cà phê đủ EUDR/);
    const r = await khoThue.post('/api/cong/kho/nhan-hang').send(nhan()).expect(201);
    expect(r.body.code).toMatch(/^PDT-\d{4}-\d{4}$/);
    ids.p1 = r.body.id;
    const p = await one(ids.p1);
    expect(p).toMatchObject({ status: 'cho_xac_nhan', resultCode: null });
    expect(p.tomTat).toMatch(/3\.000 kg vào khu B1/);
    expect((await khoThue.get('/api/cong/kho').expect(200)).body.kho[0].tonKg).toBe(0);
  });

  it('thủ kho không được giao kho đó không xác nhận được; nhân viên thu mua xác nhận thì phiếu nhận hàng vào sổ', async () => {
    expect((await one(ids.p1, tkKhac)).quyen).toEqual({ xacNhan: false });
    await tkKhac.post(`/api/kho/doi-tac/${ids.p1}/xac-nhan`).expect(403);
    await nv.post(`/api/kho/doi-tac/${ids.p1}/xac-nhan`).expect(403);
    const r = await tm.post(`/api/kho/doi-tac/${ids.p1}/xac-nhan`).expect(200);
    expect(r.body.code).toMatch(/^PNH-/);
    expect(await one(ids.p1)).toMatchObject({ status: 'da_xac_nhan', resultCode: r.body.code });
    await tm.post(`/api/kho/doi-tac/${ids.p1}/xac-nhan`).expect(400);
    const c = (await khoThue.get('/api/cong/kho').expect(200)).body;
    expect(c.kho[0].tonKg).toBe(3000);
    ids.lt = c.kho[0].loTon[0].id;
    expect(c.phieu.find((x: Phieu) => x.id === ids.p1).trangThai).toBe('Đã xác nhận');
  });

  it('lệnh sơ chế: thủ kho được giao kho trả lại có lý do, đối tác gửi lại và được xác nhận', async () => {
    const body = { khoId: ids.kho, congDoan: 'lam_sach', ngay: today, dauVao: [{ loTonId: ids.lt, khoiLuongKg: 3000 }], dauRa: [{ loai: 'thanh_pham', hang: '550 g/l', khoiLuongKg: 2950, khuId: ids.khu }] };
    const sai = await khoThue.post('/api/cong/kho/so-che').send({ ...body, dauRa: [{ ...body.dauRa[0], khoiLuongKg: 3100 }] }).expect(400);
    expect(sai.body.message).toBeTruthy();
    const a = await khoThue.post('/api/cong/kho/so-che').send({ ...body, dauRa: [{ ...body.dauRa[0], hang: '500 g/l' }] }).expect(201);
    expect((await one(a.body.id, tk)).quyen).toEqual({ xacNhan: true });
    await tk.post(`/api/kho/doi-tac/${a.body.id}/tra-lai`).send({ lyDo: 'Sai hạng, tiêu này 550 g/l' }).expect(200);
    expect(await one(a.body.id)).toMatchObject({ status: 'tra_lai' });
    await tk.post(`/api/kho/doi-tac/${a.body.id}/xac-nhan`).expect(400);
    const b = await khoThue.post('/api/cong/kho/so-che').send(body).expect(201);
    const r = await tk.post(`/api/kho/doi-tac/${b.body.id}/xac-nhan`).expect(200);
    expect(r.body.code).toMatch(/^LSC-/);
    const c = (await khoThue.get('/api/cong/kho').expect(200)).body.kho[0];
    expect(c.loTon.map((l: { grade: string; remainingKg: number }) => [l.grade, l.remainingKg])).toEqual([['550 g/l', 2950]]);
    ids.tp = c.loTon[0].id;
  });

  it('phiếu xuất kho cho lô xuất: xác nhận thì phân bổ về lô mua như thủ kho xuất', async () => {
    const r = await khoThue.post('/api/cong/kho/xuat-kho').send({ loXuatId: ids.lx, khoId: ids.kho, ngayXuat: today, soContainer: 'TGHU7654321', dong: [{ loTonId: ids.tp, khoiLuongKg: 2950 }] }).expect(201);
    expect((await one(r.body.id)).tomTat).toMatch(/2\.950 kg từ LT-.*cont TGHU7654321/);
    const x = await tm.post(`/api/kho/doi-tac/${r.body.id}/xac-nhan`).expect(200);
    expect(x.body.code).toMatch(/^PXK-/);
    const lo = (await tp.get(`/api/lo-xuat/${ids.lx}`).expect(200)).body;
    expect(lo.phanBo.map((p: { purchaseLotId: string; quantityKg: number }) => [p.purchaseLotId, p.quantityKg])).toEqual([[ids.lmA, 2950]]);
  });

  it('đối tác rút lại phiếu chưa xác nhận; phiếu đã rút không xác nhận được', async () => {
    const r = await khoThue.post('/api/cong/kho/nhan-hang').send(nhan({ loMuaId: ids.lmB, khoiLuongKg: 1000 })).expect(201);
    await ncc.post(`/api/cong/kho/phieu/${r.body.id}/rut-lai`).expect(404);
    await khoThue.post(`/api/cong/kho/phieu/${r.body.id}/rut-lai`).expect(200);
    await khoThue.post(`/api/cong/kho/phieu/${r.body.id}/rut-lai`).expect(400);
    await tm.post(`/api/kho/doi-tac/${r.body.id}/xac-nhan`).expect(400);
    expect((await list()).filter((x) => x.status === 'cho_xac_nhan')).toEqual([]);
  });
});
