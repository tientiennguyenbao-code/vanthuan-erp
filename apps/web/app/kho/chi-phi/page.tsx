'use client';

import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';
import { api } from '@/lib/api';
import { HINH_THUC_CO_SO, ngay, ngayGio, tien } from '@/lib/nhan';
import { useToi } from '@/lib/use-toi';
import { KhungTrang } from '../../khung-trang';

interface KhoGia { id: string; name: string; ownership: string; storageRate: number | null; storageRateCurrency: string | null }
interface Phan { purchaseLotId: string; code: string; supplierName: string; dealType: string; weight: number; amountUsd: number }
interface Phieu {
  id: string;
  code: string;
  kind: string;
  loai: string;
  facilityName: string;
  periodFrom: string | null;
  periodTo: string | null;
  orderCode: string | null;
  amount: number;
  currency: string;
  fxPerUsd: number | null;
  amountUsd: number;
  invoiceRef: string | null;
  note: string | null;
  createdByName: string;
  createdAt: string;
  voidedAt: string | null;
  voidReason: string | null;
  phan: Phan[];
}
interface DanhSach { kho: KhoGia[]; phieu: Phieu[]; quyen: { ghi: boolean; donGia: boolean } }
interface Lenh { id: string; code: string; step: string; processedOn: string; inputKg: number; facilityName: string }
interface GoiY { soNgay: number; tanNgay: number; tanBinhQuan: number; soLoMua: number; donGia: number | null; tienTe: string | null; goiY: number | null }

const so = (v: string) => Number(v.replace(/\./g, '').replace(',', '.'));
const usd = (v: number) => `${v.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} USD`;
const homNay = () => new Date(Date.now() + 7 * 3600000).toISOString().slice(0, 10);
const thangTruoc = () => {
  const t = new Date(Date.now() + 7 * 3600000);
  const dau = new Date(Date.UTC(t.getUTCFullYear(), t.getUTCMonth() - 1, 1));
  const cuoi = new Date(Date.UTC(t.getUTCFullYear(), t.getUTCMonth(), 0));
  return { tu: dau.toISOString().slice(0, 10), den: cuoi.toISOString().slice(0, 10) };
};
const MOI = () => ({ loai: 'luu_kho', khoId: '', ...thangTruoc(), lenhSoCheId: '', soTien: '', tienTe: 'VND', tyGia: '', soHoaDon: '', ghiChu: '' });

export default function PhiKho() {
  const toi = useToi();
  const [d, setD] = useState<DanhSach | null>(null);
  const [khoId, setKhoId] = useState('');
  const [lenh, setLenh] = useState<Lenh[]>([]);
  const [f, setF] = useState(MOI());
  const [goiY, setGoiY] = useState<GoiY | null>(null);
  const [gia, setGia] = useState<Record<string, { donGia: string; tienTe: string }>>({});
  const [mo, setMo] = useState<string | null>(null);
  const [loi, setLoi] = useState('');
  const [bao, setBao] = useState('');

  const tai = useCallback(async (id: string) => setD(await api<DanhSach>(`/kho/chi-phi${id ? `?khoId=${id}` : ''}`)), []);
  useEffect(() => {
    if (toi) tai(khoId).catch((e: Error) => setLoi(e.message));
  }, [toi, khoId, tai]);
  useEffect(() => {
    if (d?.quyen.ghi && !lenh.length) api<{ lenh: Lenh[] }>('/kho/chi-phi/lenh-so-che').then((x) => setLenh(x.lenh)).catch(() => undefined);
  }, [d?.quyen.ghi, lenh.length]);

  async function lam(fn: () => Promise<unknown>, thongBao: string) {
    setLoi('');
    setBao('');
    try {
      await fn();
      setBao(thongBao);
      await tai(khoId);
    } catch (e) {
      setLoi((e as Error).message);
    }
  }

  async function xemGoiY() {
    setLoi('');
    try {
      const g = await api<GoiY>(`/kho/chi-phi/goi-y?khoId=${f.khoId}&tu=${f.tu}&den=${f.den}`);
      setGoiY(g);
      if (g.goiY !== null && !f.soTien) setF({ ...f, soTien: String(Math.round(g.goiY)), tienTe: g.tienTe ?? f.tienTe });
    } catch (e) {
      setLoi((e as Error).message);
    }
  }

  async function ghi(e: React.FormEvent) {
    e.preventDefault();
    await lam(async () => {
      const r = await api<{ code: string; soTienUsd: number; soLoMua: number; loDaQuyetToan: string[] }>('/kho/chi-phi', {
        body: {
          loai: f.loai,
          khoId: f.loai === 'luu_kho' ? f.khoId : null,
          tuNgay: f.loai === 'luu_kho' ? f.tu : null,
          denNgay: f.loai === 'luu_kho' ? f.den : null,
          lenhSoCheId: f.loai === 'so_che' ? f.lenhSoCheId : null,
          soTien: so(f.soTien),
          tienTe: f.tienTe,
          tyGiaUsd: f.tienTe === 'USD' || !f.tyGia ? null : so(f.tyGia),
          soHoaDon: f.soHoaDon,
          ghiChu: f.ghiChu,
        },
      });
      setF(MOI());
      setGoiY(null);
      if (r.loDaQuyetToan.length) setTimeout(() => setLoi(`Lưu ý: lô ${r.loDaQuyetToan.join(', ')} đã lập quyết toán, phần phí mới của lô đó không vào bản quyết toán đã lập.`), 0);
    }, `Đã ghi phiếu phí và chia cho các lô mua.`);
  }

  if (!toi) return null;
  const quyen = d?.quyen;
  const khoThue = d?.kho.filter((k) => k.ownership !== 'tu_van_hanh') ?? [];

  return (
    <KhungTrang toi={toi}>
      <p><Link href="/kho">← Kho và tồn kho</Link></p>
      <h1>Phí lưu kho, phí sơ chế</h1>
      <p className="phu">
        Kế toán ghi phí theo hoá đơn của kho thuê, kho nhà cung cấp hoặc xưởng sơ chế. Phần mềm chia ngay cho từng lô mua: phí lưu kho theo kg × số ngày hàng nằm ở kho đó trong kỳ, phí sơ chế theo kg đưa vào lệnh sơ chế. Hàng mua đứt thì Vạn Thuận chịu, phần phí đi vào quyết toán của lô xuất theo số kg đã xuất. Hàng môi giới thì nhà cung cấp chịu, phần mềm chỉ ghi để theo dõi.
      </p>
      <div className="hang">
        <div>
          <label htmlFor="loc">Kho</label>
          <select id="loc" value={khoId} onChange={(e) => setKhoId(e.target.value)}>
            <option value="">Mọi kho</option>
            {d?.kho.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}
          </select>
        </div>
      </div>
      {loi && <div className="loi" role="alert">{loi}</div>}
      {bao && <div className="dat" role="status">{bao}</div>}

      {quyen?.donGia && khoThue.length > 0 && (
        <div className="o" style={{ marginTop: 12 }}>
          <h2 style={{ marginTop: 0 }}>Đơn giá thuê kho</h2>
          <p className="phu">Giá mỗi tấn mỗi tháng theo hợp đồng thuê. Dùng để gợi ý số tiền khi kế toán ghi phí lưu kho.</p>
          <div className="bang-cuon">
            <table>
              <thead><tr><th>Kho</th><th>Hình thức</th><th className="so">Đơn giá hiện tại</th><th>Đổi đơn giá</th></tr></thead>
              <tbody>
                {khoThue.map((k) => {
                  const v = gia[k.id] ?? { donGia: '', tienTe: k.storageRateCurrency ?? 'VND' };
                  return (
                    <tr key={k.id}>
                      <td>{k.name}</td>
                      <td>{HINH_THUC_CO_SO[k.ownership]}</td>
                      <td className="so">{k.storageRate ? `${tien(k.storageRate, k.storageRateCurrency ?? '')}/tấn/tháng` : '—'}</td>
                      <td>
                        <span className="hang" style={{ gap: 6 }}>
                          <input aria-label={`Đơn giá ${k.name}`} inputMode="decimal" style={{ width: 110 }} value={v.donGia} onChange={(e) => setGia({ ...gia, [k.id]: { ...v, donGia: e.target.value } })} />
                          <select aria-label="Tiền tệ" value={v.tienTe} onChange={(e) => setGia({ ...gia, [k.id]: { ...v, tienTe: e.target.value } })}><option>VND</option><option>USD</option></select>
                          <button className="nho" disabled={!v.donGia} onClick={() => lam(() => api(`/kho/${k.id}/don-gia`, { body: { donGia: so(v.donGia), tienTe: v.tienTe } }), `Đã lưu đơn giá ${k.name}.`).then(() => setGia({ ...gia, [k.id]: { donGia: '', tienTe: v.tienTe } }))}>Lưu</button>
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {quyen?.ghi && (
        <form className="o" style={{ marginTop: 12 }} onSubmit={ghi}>
          <h2 style={{ marginTop: 0 }}>Ghi phiếu phí</h2>
          <div className="hang">
            <div>
              <label htmlFor="loai">Loại phí</label>
              <select id="loai" value={f.loai} onChange={(e) => { setF({ ...f, loai: e.target.value }); setGoiY(null); }}>
                <option value="luu_kho">Phí lưu kho (theo kỳ)</option>
                <option value="so_che">Phí sơ chế (theo lệnh)</option>
              </select>
            </div>
            {f.loai === 'luu_kho' ? (
              <>
                <div>
                  <label htmlFor="kho">Kho</label>
                  <select id="kho" required value={f.khoId} onChange={(e) => { setF({ ...f, khoId: e.target.value }); setGoiY(null); }}>
                    <option value="">Chọn kho</option>
                    {d?.kho.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}
                  </select>
                </div>
                <div><label htmlFor="tu">Từ ngày</label><input id="tu" type="date" required value={f.tu} max={homNay()} onChange={(e) => { setF({ ...f, tu: e.target.value }); setGoiY(null); }} /></div>
                <div><label htmlFor="den">Đến ngày</label><input id="den" type="date" required value={f.den} max={homNay()} onChange={(e) => { setF({ ...f, den: e.target.value }); setGoiY(null); }} /></div>
                <button type="button" className="phu-btn" disabled={!f.khoId} onClick={xemGoiY}>Xem hàng nằm kho trong kỳ</button>
              </>
            ) : (
              <div style={{ flexBasis: 360 }}>
                <label htmlFor="lenh">Lệnh sơ chế</label>
                <select id="lenh" required value={f.lenhSoCheId} onChange={(e) => setF({ ...f, lenhSoCheId: e.target.value })}>
                  <option value="">Chọn lệnh</option>
                  {lenh.map((l) => <option key={l.id} value={l.id}>{l.code} · {l.facilityName} · {ngay(l.processedOn)} · {l.inputKg.toLocaleString('vi-VN')} kg vào</option>)}
                </select>
              </div>
            )}
          </div>
          {goiY && f.loai === 'luu_kho' && (
            <p className="phu">
              Trong {goiY.soNgay} ngày, kho chứa bình quân <b>{goiY.tanBinhQuan.toLocaleString('vi-VN')} tấn</b> ({goiY.tanNgay.toLocaleString('vi-VN')} tấn × ngày) của {goiY.soLoMua} lô mua.
              {goiY.goiY !== null ? <> Theo đơn giá {tien(goiY.donGia, goiY.tienTe ?? '')}/tấn/tháng, số tiền gợi ý là <b>{tien(goiY.goiY, goiY.tienTe ?? '')}</b>.</> : ' Kho chưa khai đơn giá thuê nên chưa có số gợi ý.'}
            </p>
          )}
          <div className="hang">
            <div><label htmlFor="tien">Số tiền theo hoá đơn</label><input id="tien" inputMode="decimal" required value={f.soTien} onChange={(e) => setF({ ...f, soTien: e.target.value })} /></div>
            <div><label htmlFor="tt">Tiền tệ</label><select id="tt" value={f.tienTe} onChange={(e) => setF({ ...f, tienTe: e.target.value })}><option>VND</option><option>USD</option></select></div>
            {f.tienTe !== 'USD' && <div><label htmlFor="tg">Tỷ giá (VND/USD)</label><input id="tg" inputMode="decimal" required value={f.tyGia} onChange={(e) => setF({ ...f, tyGia: e.target.value })} placeholder="25.000" /></div>}
            <div><label htmlFor="hd">Số hoá đơn</label><input id="hd" value={f.soHoaDon} onChange={(e) => setF({ ...f, soHoaDon: e.target.value })} /></div>
            <div style={{ flexBasis: 280 }}><label htmlFor="gc">Ghi chú</label><input id="gc" value={f.ghiChu} onChange={(e) => setF({ ...f, ghiChu: e.target.value })} /></div>
          </div>
          <button>Ghi phiếu và chia phí</button>
        </form>
      )}

      <h2>Phiếu phí đã ghi</h2>
      <div className="bang-cuon">
        <table>
          <thead><tr><th>Phiếu</th><th>Loại</th><th>Kho</th><th>Kỳ hoặc lệnh</th><th className="so">Số tiền</th><th className="so">Quy USD</th><th>Chia cho</th><th></th></tr></thead>
          <tbody>
            {d?.phieu.length === 0 && <tr><td colSpan={8} className="phu">Chưa có phiếu phí nào.</td></tr>}
            {d?.phieu.map((p) => (
              <FragmentPhieu key={p.id} p={p} mo={mo === p.id} batTat={() => setMo(mo === p.id ? null : p.id)} ghi={!!quyen?.ghi} huy={(lyDo) => lam(() => api(`/kho/chi-phi/${p.id}/huy`, { body: { lyDo } }), `Đã huỷ phiếu ${p.code}.`)} />
            ))}
          </tbody>
        </table>
      </div>
    </KhungTrang>
  );
}

function FragmentPhieu({ p, mo, batTat, ghi, huy }: { p: Phieu; mo: boolean; batTat: () => void; ghi: boolean; huy: (lyDo: string) => void }) {
  const [lyDo, setLyDo] = useState('');
  const muaDut = p.phan.filter((x) => x.dealType === 'mua_dut').reduce((s, x) => s + x.amountUsd, 0);
  const moiGioi = p.phan.filter((x) => x.dealType === 'moi_gioi').reduce((s, x) => s + x.amountUsd, 0);
  return (
    <>
      <tr style={p.voidedAt ? { opacity: 0.55 } : undefined}>
        <td><b>{p.code}</b>{p.voidedAt && <> <span className="nhan">Đã huỷ</span></>}<div className="phu">{p.createdByName}, {ngayGio(p.createdAt)}</div></td>
        <td>{p.loai}</td>
        <td>{p.facilityName}</td>
        <td>{p.kind === 'luu_kho' ? `${ngay(p.periodFrom)} → ${ngay(p.periodTo)}` : p.orderCode}{p.invoiceRef && <div className="phu">HĐ {p.invoiceRef}</div>}</td>
        <td className="so">{tien(p.amount, p.currency)}{p.fxPerUsd && <div className="phu">tỷ giá {p.fxPerUsd.toLocaleString('vi-VN')}</div>}</td>
        <td className="so">{usd(p.amountUsd)}</td>
        <td>
          {p.phan.length} lô mua
          <div className="phu">Vạn Thuận chịu {usd(muaDut)}{moiGioi > 0 && <> · NCC chịu {usd(moiGioi)}</>}</div>
        </td>
        <td><button className="lien-ket" onClick={batTat}>{mo ? 'Thu gọn' : 'Chi tiết'}</button></td>
      </tr>
      {mo && (
        <tr>
          <td colSpan={8}>
            <table>
              <thead><tr><th>Lô mua</th><th>Nhà cung cấp</th><th>Ai chịu</th><th className="so">{p.kind === 'luu_kho' ? 'kg × ngày' : 'kg vào sơ chế'}</th><th className="so">Phần phí</th></tr></thead>
              <tbody>
                {p.phan.map((x) => (
                  <tr key={x.purchaseLotId}>
                    <td>{x.code}</td>
                    <td>{x.supplierName}</td>
                    <td>{x.dealType === 'mua_dut' ? 'Vạn Thuận (mua đứt)' : <span className="phu">Nhà cung cấp (môi giới, theo dõi)</span>}</td>
                    <td className="so">{x.weight.toLocaleString('vi-VN')}</td>
                    <td className="so">{usd(x.amountUsd)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {p.note && <p className="phu">Ghi chú: {p.note}</p>}
            {p.voidedAt && <p className="phu">Huỷ {ngayGio(p.voidedAt)}: {p.voidReason}</p>}
            {ghi && !p.voidedAt && (
              <div className="hang">
                <div style={{ flexBasis: 320 }}><label htmlFor={`ly-${p.id}`}>Lý do huỷ</label><input id={`ly-${p.id}`} value={lyDo} onChange={(e) => setLyDo(e.target.value)} /></div>
                <button className="nho" disabled={lyDo.trim().length < 3} onClick={() => huy(lyDo)}>Huỷ phiếu</button>
              </div>
            )}
          </td>
        </tr>
      )}
    </>
  );
}
