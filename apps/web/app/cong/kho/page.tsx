'use client';

import { useCallback, useEffect, useState } from 'react';
import { api } from '@/lib/api';
import { kg, LOAI_LO_TON } from '@/lib/kho';
import { ngayGio } from '@/lib/nhan';
import { useToi } from '@/lib/use-toi';
import { KhungTrang } from '../../khung-trang';

interface Khu { id: string; code: string; name: string; kind: string }
interface LoTon { id: string; code: string; commodityName: string; sector: string; kind: string; grade: string | null; zoneId: string; remainingKg: number; status: string; expiresOn: string | null }
interface LoMua { id: string; code: string; commodityName: string; sector: string; supplierName: string }
interface KhoCua { id: string; name: string; ownership: string; khu: Khu[]; loTon: LoTon[]; tonKg: number; loMua: LoMua[]; congDoan: Record<string, Record<string, string>> }
interface LoXuat { id: string; code: string; market: string; dealType: string; commodityName: string }
interface Phieu { id: string; code: string; loai: string; facilityName: string; status: string; trangThai: string; tomTat: string; submittedByName: string; submittedAt: string; decidedByName: string | null; decisionNote: string | null; resultCode: string | null }
interface Cong { kho: KhoCua[]; loXuat: LoXuat[]; phieu: Phieu[] }

const homNay = () => new Date(Date.now() + 7 * 3600000).toISOString().slice(0, 10);
const so = (v: string) => Number(v.replace(/\./g, '').replace(',', '.'));
const LOP_TT: Record<string, string> = { cho_xac_nhan: 'nhan nhan-canh-bao', da_xac_nhan: 'nhan', tra_lai: 'nhan nhan-het-han', rut_lai: 'phu' };

export default function KhoCuaToi() {
  const toi = useToi();
  const [d, setD] = useState<Cong | null>(null);
  const [khoId, setKhoId] = useState('');
  const [loai, setLoai] = useState<'nhan_hang' | 'so_che' | 'xuat_kho'>('nhan_hang');
  const [nh, setNh] = useState({ loMuaId: '', khuId: '', ngayNhan: homNay(), khoiLuongKg: '', soBao: '', doAm: '', bienSoXe: '', soPhieuCan: '', hanDung: '', ghiChu: '' });
  const [sc, setSc] = useState({ congDoan: '', ngay: homNay(), vao: [{ loTonId: '', kg: '' }], ra: [{ loai: 'thanh_pham', hang: '', kg: '', khuId: '' }], lyDoVuot: '', ghiChu: '' });
  const [xk, setXk] = useState({ loXuatId: '', ngayXuat: homNay(), bienSoXe: '', soContainer: '', dong: [{ loTonId: '', kg: '' }], ghiChu: '' });
  const [loi, setLoi] = useState('');
  const [bao, setBao] = useState('');

  const tai = useCallback(async () => {
    const c = await api<Cong>('/cong/kho');
    setD(c);
    setKhoId((k) => k || c.kho[0]?.id || '');
  }, []);
  useEffect(() => {
    if (toi) tai().catch((e: Error) => setLoi(e.message));
  }, [toi, tai]);

  async function gui(path: string, body: unknown, xong: () => void) {
    setLoi('');
    setBao('');
    try {
      const r = await api<{ code: string }>(`/cong/kho/${path}`, { body });
      xong();
      setBao(`Đã gửi phiếu ${r.code}. Phiếu vào sổ kho khi Vạn Thuận xác nhận.`);
      await tai();
    } catch (e) {
      setLoi((e as Error).message);
    }
  }

  if (!toi) return null;
  const kho = d?.kho.find((k) => k.id === khoId);
  const tenKhu = (id: string) => kho?.khu.find((z) => z.id === id)?.code ?? '';
  const loTonChon = kho?.loTon.filter((l) => l.status === 'san_sang') ?? [];
  const congDoan = Object.entries(kho?.congDoan ?? {}).flatMap(([, steps]) => Object.entries(steps));
  const loMua = kho?.loMua.find((l) => l.id === nh.loMuaId);

  return (
    <KhungTrang toi={toi}>
      <h1>Kho của tôi</h1>
      <p className="phu">Ghi hàng nhận vào, sơ chế và xuất ra ở kho của bạn. Phần mềm kiểm phiếu ngay khi gửi. Phiếu chỉ vào sổ kho của Vạn Thuận khi thủ kho hoặc nhân viên thu mua xác nhận; bị trả lại thì sửa và gửi phiếu mới.</p>
      {loi && <div className="loi" role="alert">{loi}</div>}
      {bao && <div className="dat" role="status">{bao}</div>}
      {d && d.kho.length === 0 && <p>Tài khoản của bạn chưa gắn với kho nào. Liên hệ Vạn Thuận để khai kho.</p>}
      {d && d.kho.length > 1 && (
        <div className="hang">
          <div><label htmlFor="kho">Kho</label><select id="kho" value={khoId} onChange={(e) => setKhoId(e.target.value)}>{d.kho.map((k) => <option key={k.id} value={k.id}>{k.name}</option>)}</select></div>
        </div>
      )}

      {kho && (
        <>
          <div className="luoi" style={{ marginTop: 12 }}>
            <div className="o"><div className="phu">{kho.name}</div><div className="so-lon">{kg(kho.tonKg)}</div><div className="phu">{kho.loTon.length} lô đang nằm kho (đã xác nhận)</div></div>
            <div className="o"><div className="phu">Phiếu chờ Vạn Thuận xác nhận</div><div className="so-lon">{d!.phieu.filter((p) => p.status === 'cho_xac_nhan').length}</div></div>
          </div>

          <div className="o" style={{ marginTop: 12 }}>
            <h2 style={{ marginTop: 0 }}>Ghi phiếu</h2>
            <div className="hang">
              {(['nhan_hang', 'so_che', 'xuat_kho'] as const).map((k) => (
                <button key={k} type="button" className={loai === k ? '' : 'phu-btn'} onClick={() => setLoai(k)}>{{ nhan_hang: 'Nhận hàng', so_che: 'Sơ chế', xuat_kho: 'Xuất kho' }[k]}</button>
              ))}
            </div>

            {loai === 'nhan_hang' && (
              <form onSubmit={(e) => { e.preventDefault(); gui('nhan-hang', { loMuaId: nh.loMuaId, khoId, khuId: nh.khuId, ngayNhan: nh.ngayNhan, khoiLuongKg: so(nh.khoiLuongKg), soBao: nh.soBao ? so(nh.soBao) : null, doAmPhanTram: nh.doAm ? so(nh.doAm) : null, bienSoXe: nh.bienSoXe, soPhieuCan: nh.soPhieuCan, hanDung: nh.hanDung || null, ghiChu: nh.ghiChu }, () => setNh({ ...nh, khoiLuongKg: '', soBao: '', doAm: '', bienSoXe: '', soPhieuCan: '', ghiChu: '' })); }}>
                <div className="hang">
                  <div style={{ flexBasis: 300 }}><label htmlFor="lm">Lô mua</label><select id="lm" required value={nh.loMuaId} onChange={(e) => setNh({ ...nh, loMuaId: e.target.value })}><option value="">Chọn lô</option>{kho.loMua.map((l) => <option key={l.id} value={l.id}>{l.code} · {l.commodityName} · {l.supplierName}</option>)}</select></div>
                  <div><label htmlFor="khu">Khu</label><select id="khu" required value={nh.khuId} onChange={(e) => setNh({ ...nh, khuId: e.target.value })}><option value="">Chọn khu</option>{kho.khu.map((z) => <option key={z.id} value={z.id}>{z.code} · {z.name}</option>)}</select></div>
                  <div><label htmlFor="ngn">Ngày nhận</label><input id="ngn" type="date" required max={homNay()} value={nh.ngayNhan} onChange={(e) => setNh({ ...nh, ngayNhan: e.target.value })} /></div>
                  <div><label htmlFor="kgn">Khối lượng cân (kg)</label><input id="kgn" inputMode="decimal" required value={nh.khoiLuongKg} onChange={(e) => setNh({ ...nh, khoiLuongKg: e.target.value })} /></div>
                </div>
                <div className="hang">
                  <div><label htmlFor="sb">Số bao</label><input id="sb" inputMode="numeric" value={nh.soBao} onChange={(e) => setNh({ ...nh, soBao: e.target.value })} /></div>
                  <div><label htmlFor="da">Độ ẩm (%)</label><input id="da" inputMode="decimal" value={nh.doAm} onChange={(e) => setNh({ ...nh, doAm: e.target.value })} /></div>
                  <div><label htmlFor="xe">Biển số xe</label><input id="xe" value={nh.bienSoXe} onChange={(e) => setNh({ ...nh, bienSoXe: e.target.value })} /></div>
                  <div><label htmlFor="pc">Số phiếu cân</label><input id="pc" value={nh.soPhieuCan} onChange={(e) => setNh({ ...nh, soPhieuCan: e.target.value })} /></div>
                  {loMua?.sector === 'thuy_san' && <div><label htmlFor="hd">Hạn dùng</label><input id="hd" type="date" required value={nh.hanDung} onChange={(e) => setNh({ ...nh, hanDung: e.target.value })} /></div>}
                </div>
                <button>Gửi phiếu nhận hàng</button>
              </form>
            )}

            {loai === 'so_che' && (
              <form onSubmit={(e) => { e.preventDefault(); gui('so-che', { khoId, congDoan: sc.congDoan, ngay: sc.ngay, dauVao: sc.vao.map((v) => ({ loTonId: v.loTonId, khoiLuongKg: so(v.kg) })), dauRa: sc.ra.map((r) => ({ loai: r.loai, hang: r.hang, khoiLuongKg: so(r.kg), khuId: r.khuId })), lyDoVuot: sc.lyDoVuot, ghiChu: sc.ghiChu }, () => setSc({ ...sc, vao: [{ loTonId: '', kg: '' }], ra: [{ loai: 'thanh_pham', hang: '', kg: '', khuId: '' }], lyDoVuot: '' })); }}>
                <div className="hang">
                  <div><label htmlFor="cd">Công đoạn</label><select id="cd" required value={sc.congDoan} onChange={(e) => setSc({ ...sc, congDoan: e.target.value })}><option value="">Chọn</option>{congDoan.map(([k, t]) => <option key={k} value={k}>{t}</option>)}</select></div>
                  <div><label htmlFor="ngs">Ngày</label><input id="ngs" type="date" required max={homNay()} value={sc.ngay} onChange={(e) => setSc({ ...sc, ngay: e.target.value })} /></div>
                </div>
                <strong>Hàng đưa vào</strong>
                {sc.vao.map((v, i) => (
                  <div className="hang" key={i}>
                    <div style={{ flexBasis: 340 }}><label htmlFor={`v${i}`}>Lô tồn</label><select id={`v${i}`} required value={v.loTonId} onChange={(e) => setSc({ ...sc, vao: sc.vao.map((x, j) => (j === i ? { ...x, loTonId: e.target.value } : x)) })}><option value="">Chọn lô</option>{loTonChon.map((l) => <option key={l.id} value={l.id}>{l.code} · {l.commodityName} {l.grade ?? LOAI_LO_TON[l.kind]} · còn {kg(l.remainingKg)}</option>)}</select></div>
                    <div><label htmlFor={`vk${i}`}>Kg</label><input id={`vk${i}`} inputMode="decimal" required value={v.kg} onChange={(e) => setSc({ ...sc, vao: sc.vao.map((x, j) => (j === i ? { ...x, kg: e.target.value } : x)) })} /></div>
                  </div>
                ))}
                <button type="button" className="nho" onClick={() => setSc({ ...sc, vao: [...sc.vao, { loTonId: '', kg: '' }] })}>Thêm lô vào</button>
                <div style={{ marginTop: 8 }}><strong>Hàng ra</strong></div>
                {sc.ra.map((r, i) => (
                  <div className="hang" key={i}>
                    <div><label htmlFor={`rl${i}`}>Loại</label><select id={`rl${i}`} value={r.loai} onChange={(e) => setSc({ ...sc, ra: sc.ra.map((x, j) => (j === i ? { ...x, loai: e.target.value } : x)) })}><option value="thanh_pham">Thành phẩm</option><option value="phu_pham">Phụ phẩm</option></select></div>
                    <div><label htmlFor={`rh${i}`}>Hạng</label><input id={`rh${i}`} value={r.hang} onChange={(e) => setSc({ ...sc, ra: sc.ra.map((x, j) => (j === i ? { ...x, hang: e.target.value } : x)) })} /></div>
                    <div><label htmlFor={`rk${i}`}>Kg</label><input id={`rk${i}`} inputMode="decimal" required value={r.kg} onChange={(e) => setSc({ ...sc, ra: sc.ra.map((x, j) => (j === i ? { ...x, kg: e.target.value } : x)) })} /></div>
                    <div><label htmlFor={`rz${i}`}>Khu</label><select id={`rz${i}`} required value={r.khuId} onChange={(e) => setSc({ ...sc, ra: sc.ra.map((x, j) => (j === i ? { ...x, khuId: e.target.value } : x)) })}><option value="">Chọn khu</option>{kho.khu.map((z) => <option key={z.id} value={z.id}>{z.code}</option>)}</select></div>
                  </div>
                ))}
                <button type="button" className="nho" onClick={() => setSc({ ...sc, ra: [...sc.ra, { loai: 'phu_pham', hang: '', kg: '', khuId: '' }] })}>Thêm dòng ra</button>
                <div className="hang" style={{ marginTop: 8 }}>
                  <div style={{ flexBasis: 400 }}><label htmlFor="lv">Lý do nếu hao hụt vượt định mức</label><input id="lv" value={sc.lyDoVuot} onChange={(e) => setSc({ ...sc, lyDoVuot: e.target.value })} /></div>
                </div>
                <button>Gửi lệnh sơ chế</button>
              </form>
            )}

            {loai === 'xuat_kho' && (
              <form onSubmit={(e) => { e.preventDefault(); gui('xuat-kho', { loXuatId: xk.loXuatId, khoId, ngayXuat: xk.ngayXuat, bienSoXe: xk.bienSoXe, soContainer: xk.soContainer, dong: xk.dong.map((x) => ({ loTonId: x.loTonId, khoiLuongKg: so(x.kg) })), ghiChu: xk.ghiChu }, () => setXk({ ...xk, dong: [{ loTonId: '', kg: '' }], soContainer: '', bienSoXe: '' })); }}>
                <div className="hang">
                  <div><label htmlFor="lx">Lô xuất</label><select id="lx" required value={xk.loXuatId} onChange={(e) => setXk({ ...xk, loXuatId: e.target.value })}><option value="">Chọn lô</option>{d!.loXuat.map((l) => <option key={l.id} value={l.id}>{l.code} · {l.commodityName} · {l.market}</option>)}</select></div>
                  <div><label htmlFor="ngx">Ngày xuất</label><input id="ngx" type="date" required max={homNay()} value={xk.ngayXuat} onChange={(e) => setXk({ ...xk, ngayXuat: e.target.value })} /></div>
                  <div><label htmlFor="xex">Biển số xe</label><input id="xex" value={xk.bienSoXe} onChange={(e) => setXk({ ...xk, bienSoXe: e.target.value })} /></div>
                  <div><label htmlFor="cont">Số container</label><input id="cont" value={xk.soContainer} onChange={(e) => setXk({ ...xk, soContainer: e.target.value })} /></div>
                </div>
                {xk.dong.map((x, i) => (
                  <div className="hang" key={i}>
                    <div style={{ flexBasis: 340 }}><label htmlFor={`x${i}`}>Lô tồn</label><select id={`x${i}`} required value={x.loTonId} onChange={(e) => setXk({ ...xk, dong: xk.dong.map((y, j) => (j === i ? { ...y, loTonId: e.target.value } : y)) })}><option value="">Chọn lô</option>{loTonChon.filter((l) => l.kind !== 'phu_pham').map((l) => <option key={l.id} value={l.id}>{l.code} · {l.commodityName} {l.grade ?? ''} · còn {kg(l.remainingKg)}</option>)}</select></div>
                    <div><label htmlFor={`xk${i}`}>Kg</label><input id={`xk${i}`} inputMode="decimal" required value={x.kg} onChange={(e) => setXk({ ...xk, dong: xk.dong.map((y, j) => (j === i ? { ...y, kg: e.target.value } : y)) })} /></div>
                  </div>
                ))}
                <button type="button" className="nho" onClick={() => setXk({ ...xk, dong: [...xk.dong, { loTonId: '', kg: '' }] })}>Thêm lô</button>{' '}
                <button>Gửi phiếu xuất kho</button>
              </form>
            )}
          </div>

          <h2>Hàng đang nằm kho</h2>
          <div className="bang-cuon">
            <table>
              <thead><tr><th>Lô tồn</th><th>Mặt hàng</th><th>Khu</th><th className="so">Còn lại</th></tr></thead>
              <tbody>
                {kho.loTon.length === 0 && <tr><td colSpan={4} className="phu">Chưa có hàng đã xác nhận.</td></tr>}
                {kho.loTon.map((l) => <tr key={l.id}><td>{l.code}</td><td>{l.commodityName} <span className="phu">{l.grade ?? LOAI_LO_TON[l.kind]}</span></td><td>{tenKhu(l.zoneId)}</td><td className="so">{kg(l.remainingKg)}</td></tr>)}
              </tbody>
            </table>
          </div>
        </>
      )}

      <h2>Phiếu đã gửi</h2>
      <div className="bang-cuon">
        <table>
          <thead><tr><th>Phiếu</th><th>Loại</th><th>Nội dung</th><th>Trạng thái</th><th></th></tr></thead>
          <tbody>
            {d?.phieu.length === 0 && <tr><td colSpan={5} className="phu">Chưa gửi phiếu nào.</td></tr>}
            {d?.phieu.map((p) => (
              <tr key={p.id}>
                <td><b>{p.code}</b><div className="phu">{p.submittedByName}, {ngayGio(p.submittedAt)}</div></td>
                <td>{p.loai}</td>
                <td>{p.tomTat}</td>
                <td>
                  <span className={LOP_TT[p.status]} style={{ whiteSpace: 'nowrap' }}>{p.trangThai}</span>
                  {p.resultCode && <div className="phu">Vào sổ: {p.resultCode}</div>}
                  {p.decisionNote && <div className="phu">Lý do: {p.decisionNote}</div>}
                </td>
                <td>{p.status === 'cho_xac_nhan' && <button className="nho" onClick={async () => { setLoi(''); try { await api(`/cong/kho/phieu/${p.id}/rut-lai`, { method: 'POST' }); setBao(`Đã rút lại ${p.code}.`); await tai(); } catch (e) { setLoi((e as Error).message); } }}>Rút lại</button>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </KhungTrang>
  );
}
