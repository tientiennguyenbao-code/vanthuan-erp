import { INestApplication } from '@nestjs/common';
import { codeFor, createUser, fullFirstLogin, startApp } from './helpers';

type Agent = Awaited<ReturnType<typeof fullFirstLogin>>['agent'];

const terms = (soLuong: number, tyLePhiPhanTram: number | null = null) => ({
  soLuong,
  donVi: 'tan',
  dungSaiPhanTram: 5,
  donGia: 7200,
  tienTe: 'USD',
  tyGiaUsd: null,
  incoterms: 'CFR',
  cangDi: 'Cát Lái',
  cangDen: null,
  lichGiao: 'Tháng 1/2027',
  dieuKhoanThanhToan: 'L/C trả ngay',
  tyLePhiPhanTram,
  ghiChu: null,
});
const vnToday = () => new Date(Date.now() + 7 * 3600000).toISOString().slice(0, 10);
const plusDays = (d: string, n: number) => new Date(Date.parse(d) + n * 86400000).toISOString().slice(0, 10);

describe('Kho lạnh: nhiệt độ và hạn dùng (KS-9)', () => {
  let app: INestApplication;
  let nv: Agent;
  let tp: Agent;
  let tk: Agent;
  let tk2: Agent;
  let n = 0;
  const ids: Record<string, string> = {};
  const sfx = Date.now() % 100000;
  const today = vnToday();

  async function partner(roles: string[]) {
    const res = await nv.post('/api/doi-tac').send({ code: `KL${sfx}${++n}`, name: `Đối tác kho lạnh ${n}`, country: 'VN', category: 'doanh_nghiep_thuong_mai', roles }).expect(201);
    const id = res.body.id as string;
    await nv.post(`/api/doi-tac/${id}/tai-lieu`).send({ docType: 'Giấy đăng ký kinh doanh', number: `DKL${n}` }).expect(201);
    await nv.post(`/api/doi-tac/${id}/trinh-tham-dinh`).send({ riskRating: 'thap', screeningNote: 'Không có trong danh sách trừng phạt' }).expect(200);
    await tp.post(`/api/doi-tac/${id}/quyet-dinh-tham-dinh`).send({ dongY: true }).expect(200);
    return id;
  }
  async function signed(body: Record<string, unknown>) {
    const c = await nv.post('/api/hop-dong').send({ matHangId: ids.tom, ...body }).expect(201);
    await nv.post(`/api/hop-dong/${c.body.id}/trinh-ky`).expect(200);
    const g = await fullFirstLogin(app, await createUser(app, ['GIAM_DOC'], 'gdkl'));
    await g.agent.post(`/api/hop-dong/${c.body.id}/ky`).send({ ma2Lop: codeFor(g.secret, 1) }).expect(200);
    return c.body.id as string;
  }
  const lot = async () => (await nv.post('/api/lo-mua').send({ hopDongId: await signed({ loai: 'mua', benBanId: ids.ncc, dieuKhoan: terms(10, 1.5) }) }).expect(201)).body.id as string;
  const phieu = (loMuaId: string, over: Record<string, unknown> = {}) => ({ loMuaId, khoId: ids.kho, khuId: ids.l1, ngayNhan: plusDays(today, -3), khoiLuongKg: 2000, ...over });
  const lo = async (id: string) => (await tk.get(`/api/kho/lo-ton/${id}`).expect(200)).body;
  const tong = async () => (await tk.get(`/api/kho/kho-lanh?khoId=${ids.kho}`).expect(200)).body;

  beforeAll(async () => {
    app = await startApp();
    nv = (await fullFirstLogin(app, await createUser(app, ['NHAN_VIEN_KD'], 'klnv'))).agent;
    tp = (await fullFirstLogin(app, await createUser(app, ['TRUONG_PHONG_KD'], 'kltp'))).agent;
    const gd = (await fullFirstLogin(app, await createUser(app, ['GIAM_DOC'], 'klgd'))).agent;
    const u1 = await createUser(app, ['THU_KHO'], 'kltk');
    tk = (await fullFirstLogin(app, u1)).agent;
    tk2 = (await fullFirstLogin(app, await createUser(app, ['THU_KHO'], 'kltk2'))).agent;
    ids.tom = (await tp.post('/api/danh-muc/mat-hang').send({ code: `KLT${sfx}`, name: 'Tôm thẻ đông lạnh', sector: 'thuy_san' }).expect(201)).body.id;
    ids.kho = (await tp.post('/api/danh-muc/co-so').send({ name: `Kho lạnh Cà Mau ${sfx}`, kind: 'kho', ownership: 'tu_van_hanh' }).expect(201)).body.id;
    ids.l1 = (await tp.post(`/api/kho/${ids.kho}/khu`).send({ ma: 'L1', ten: 'Phòng lạnh 1', loai: 'kho_lanh' }).expect(201)).body.id;
    ids.l2 = (await tp.post(`/api/kho/${ids.kho}/khu`).send({ ma: 'L2', ten: 'Phòng lạnh 2', loai: 'kho_lanh' }).expect(201)).body.id;
    ids.b = (await tp.post(`/api/kho/${ids.kho}/khu`).send({ ma: 'B', ten: 'Khu thường', loai: 'thuong' }).expect(201)).body.id;
    await tp.post(`/api/kho/${ids.kho}/thu-kho`).send({ nguoiDungId: u1.id }).expect(200);
    await gd.post('/api/kho/dinh-muc').send({ nganh: 'thuy_san', congDoan: 'phan_co', phanTram: 2 }).expect(200);
    ids.ncc = await partner(['nha_cung_cap']);
    ids.lmA = await lot();
    ids.lmB = await lot();
    ids.lmC = await lot();
    for (const id of [ids.lmA, ids.lmB, ids.lmC]) await nv.post(`/api/lo-mua/${id}/su-kien`).send({ loai: 'thu_gom', khoiLuongKg: 2000 }).expect(200);
  });
  afterAll(async () => {
    await app.close();
  });

  describe('hạn dùng', () => {
    it('nhận thủy sản phải ghi hạn dùng, hạn sau ngày nhận', async () => {
      const thieu = await tk.post('/api/kho/nhan-hang').send(phieu(ids.lmA)).expect(400);
      expect(thieu.body.message).toMatch(/phải ghi hạn dùng/);
      const sai = await tk.post('/api/kho/nhan-hang').send(phieu(ids.lmA, { hanDung: plusDays(today, -3) })).expect(400);
      expect(sai.body.message).toMatch(/sau ngày nhận/);
      ids.xa = (await tk.post('/api/kho/nhan-hang').send(phieu(ids.lmA, { hanDung: plusDays(today, 200) })).expect(201)).body.stockLotId;
      ids.gan = (await tk.post('/api/kho/nhan-hang').send(phieu(ids.lmB, { hanDung: plusDays(today, 12) })).expect(201)).body.stockLotId;
      ids.qua = (await tk.post('/api/kho/nhan-hang').send(phieu(ids.lmC, { ngayNhan: plusDays(today, -40), hanDung: plusDays(today, -2) })).expect(201)).body.stockLotId;
      expect((await lo(ids.xa)).expiresOn).toBe(plusDays(today, 200));
    });

    it('lô tách mang theo hạn; đầu ra sơ chế lấy hạn sớm nhất hoặc hạn thủ kho ghi', async () => {
      const t = await tk.post(`/api/kho/lo-ton/${ids.xa}/chuyen-khu`).send({ khuId: ids.l2, khoiLuongKg: 500 }).expect(201);
      expect((await lo(t.body.id)).expiresOn).toBe(plusDays(today, 200));
      const sai = await tk
        .post('/api/kho/so-che')
        .send({ khoId: ids.kho, congDoan: 'phan_co', ngay: today, dauVao: [{ loTonId: ids.xa, khoiLuongKg: 1000 }, { loTonId: ids.gan, khoiLuongKg: 1000 }], dauRa: [{ loai: 'thanh_pham', hang: '31/40', khoiLuongKg: 1980, khuId: ids.l1, hanDung: today }] })
        .expect(400);
      expect(sai.body.message).toMatch(/sau ngày sơ chế/);
      const so = await tk
        .post('/api/kho/so-che')
        .send({
          khoId: ids.kho,
          congDoan: 'phan_co',
          ngay: today,
          dauVao: [{ loTonId: ids.xa, khoiLuongKg: 1000 }, { loTonId: ids.gan, khoiLuongKg: 1000 }],
          dauRa: [
            { loai: 'thanh_pham', hang: '31/40', khoiLuongKg: 1200, khuId: ids.l1 },
            { loai: 'thanh_pham', hang: '41/50', khoiLuongKg: 780, khuId: ids.l1, hanDung: plusDays(today, 90) },
          ],
        })
        .expect(201);
      const l = (await tk.get('/api/kho/so-che').expect(200)).body.lenh.find((x: { id: string }) => x.id === so.body.id);
      const ra = Object.fromEntries(await Promise.all(l.dauRa.map(async (d: { id: string; grade: string }) => [d.grade, (await lo(d.id)).expiresOn])));
      expect(ra).toEqual({ '31/40': plusDays(today, 12), '41/50': plusDays(today, 90) });
    });

    it('trang kho lạnh xếp lô theo hạn sớm trước: quá hạn, gần hết hạn, còn hạn', async () => {
      const ds = (await tong()).loTon;
      expect(ds.map((x: { expiresOn: string }) => x.expiresOn)).toEqual([...ds.map((x: { expiresOn: string }) => x.expiresOn)].sort());
      expect(ds.find((x: { id: string }) => x.id === ids.qua)).toMatchObject({ level: 'het_han', daysLeft: -2 });
      expect(ds.find((x: { id: string }) => x.id === ids.gan)).toMatchObject({ level: 'gan_het', daysLeft: 12, remainingKg: 1000 });
      expect(ds.find((x: { id: string }) => x.id === ids.xa)).toMatchObject({ level: 'con', daysLeft: 200 });
    });

    it('lô quá hạn không xuất kho được', async () => {
      const buyer = await partner(['nguoi_mua']);
      const ban = await signed({ loai: 'ban', benMuaId: buyer, dieuKhoan: terms(2) });
      const lx = (await nv.post('/api/lo-xuat').send({ hopDongDoiUngId: ban, thiTruong: 'CN' }).expect(201)).body.id;
      const r = await tk.post('/api/kho/xuat-kho').send({ khoId: ids.kho, loXuatId: lx, ngayXuat: today, dong: [{ loTonId: ids.qua, khoiLuongKg: 1000 }] }).expect(400);
      expect(r.body.message).toMatch(/đã quá hạn dùng/);
    });
  });

  describe('nhiệt độ', () => {
    it('chỉ thủ kho của kho ghi, chỉ ở khu kho lạnh; nóng hơn −18 °C phải ghi việc đã làm', async () => {
      await tk2.post('/api/kho/kho-lanh/nhiet-do').send({ khuId: ids.l1, nhietDo: -20 }).expect(403);
      const thuong = await tk.post('/api/kho/kho-lanh/nhiet-do').send({ khuId: ids.b, nhietDo: -20 }).expect(400);
      expect(thuong.body.message).toMatch(/không phải kho lạnh/);
      expect((await tk.post('/api/kho/kho-lanh/nhiet-do').send({ khuId: ids.l1, nhietDo: -20.4 }).expect(201)).body.warm).toBe(false);
      const nong = await tk.post('/api/kho/kho-lanh/nhiet-do').send({ khuId: ids.l1, nhietDo: -15 }).expect(400);
      expect(nong.body.message).toMatch(/ghi việc đã làm/);
      expect((await tk.post('/api/kho/kho-lanh/nhiet-do').send({ khuId: ids.l1, nhietDo: -15, ghiChu: 'Mở cửa nhập hàng lâu, đã đóng và báo thợ' }).expect(201)).body.warm).toBe(true);
      const xua = new Date(Date.now() - 3 * 86400000).toISOString();
      await tk.post('/api/kho/kho-lanh/nhiet-do').send({ khuId: ids.l1, nhietDo: -20, luc: xua }).expect(400);
      const sau = new Date(Date.now() + 3600000).toISOString();
      await tk.post('/api/kho/kho-lanh/nhiet-do').send({ khuId: ids.l1, nhietDo: -20, luc: sau }).expect(400);
      // Ghi bù một lần cho hôm qua
      await tk.post('/api/kho/kho-lanh/nhiet-do').send({ khuId: ids.l1, nhietDo: -19, luc: new Date(Date.now() - 86400000).toISOString() }).expect(201);
    });

    it('tổng hợp theo ngày: số lần ghi, ngày thiếu, ngày có lần nóng', async () => {
      const k = (await tong()).khu;
      expect(k.map((x: { code: string }) => x.code)).toEqual(['L1', 'L2']);
      const l1 = k[0];
      expect(l1.moiNhat).toMatchObject({ tempC: -15 });
      expect(l1.ngay).toHaveLength(14);
      expect(l1.ngay[0]).toMatchObject({ day: today, count: 2, maxC: -15, minC: -20.4, missing: false, warm: true });
      expect(l1.ngay[1]).toMatchObject({ day: plusDays(today, -1), count: 1, missing: true, warm: false });
      expect(l1.ngayThieu).toBe(13);
      expect(l1.ngayNong).toBe(1);
      expect(l1.lanGhi[0]).toMatchObject({ tempC: -15, warm: true, note: expect.stringMatching(/báo thợ/) });
      expect(l1.quyen.ghi).toBe(true);
      expect(k[1]).toMatchObject({ moiNhat: null, ngayThieu: 13 });
      expect((await tk2.get(`/api/kho/kho-lanh?khoId=${ids.kho}`).expect(200)).body.khu[0].quyen.ghi).toBe(false);
    });
  });
});
