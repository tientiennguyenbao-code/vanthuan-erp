'use client';

import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';
import { api } from '@/lib/api';
import { ngayGio } from '@/lib/nhan';
import { useToi } from '@/lib/use-toi';
import { KhungTrang } from '../../khung-trang';

interface Phieu {
  id: string;
  code: string;
  loai: string;
  facilityName: string;
  partnerName: string;
  status: string;
  trangThai: string;
  tomTat: string;
  ghiChu: string | null;
  submittedByName: string;
  submittedAt: string;
  decidedByName: string | null;
  decidedAt: string | null;
  decisionNote: string | null;
  resultCode: string | null;
  quyen: { xacNhan: boolean };
}
const LOC: Record<string, string> = { cho_xac_nhan: 'Chờ xác nhận', da_xac_nhan: 'Đã xác nhận', tra_lai: 'Bị trả lại', '': 'Tất cả' };
const LOP_TT: Record<string, string> = { cho_xac_nhan: 'nhan nhan-canh-bao', da_xac_nhan: 'nhan', tra_lai: 'nhan nhan-het-han', rut_lai: 'phu' };

export default function PhieuKhoDoiTac() {
  const toi = useToi();
  const [loc, setLoc] = useState('cho_xac_nhan');
  const [ds, setDs] = useState<Phieu[] | null>(null);
  const [lyDo, setLyDo] = useState<Record<string, string>>({});
  const [loi, setLoi] = useState('');
  const [bao, setBao] = useState('');
  const tai = useCallback(async (t: string) => setDs((await api<{ phieu: Phieu[] }>(`/kho/doi-tac${t ? `?trangThai=${t}` : ''}`)).phieu), []);
  useEffect(() => {
    if (toi) tai(loc).catch((e: Error) => setLoi(e.message));
  }, [toi, loc, tai]);

  async function lam(fn: () => Promise<string>) {
    setLoi('');
    setBao('');
    try {
      setBao(await fn());
      await tai(loc);
    } catch (e) {
      setLoi((e as Error).message);
    }
  }

  if (!toi) return null;
  return (
    <KhungTrang toi={toi}>
      <p><Link href="/kho">← Kho và tồn kho</Link></p>
      <h1>Phiếu kho đối tác</h1>
      <p className="phu">Kho thuê và kho của nhà cung cấp ghi phiếu nhận hàng, sơ chế, xuất kho qua cổng. Thủ kho được giao kho đó hoặc nhân viên thu mua đối chiếu (phiếu cân, ảnh, gọi điện) rồi xác nhận; lúc đó phần mềm lập phiếu thật và hàng mới vào tồn kho. Sai thì trả lại kèm lý do để kho đối tác gửi lại.</p>
      <div className="hang">
        <div><label htmlFor="loc">Trạng thái</label><select id="loc" value={loc} onChange={(e) => setLoc(e.target.value)}>{Object.entries(LOC).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></div>
      </div>
      {loi && <div className="loi" role="alert">{loi}</div>}
      {bao && <div className="dat" role="status">{bao}</div>}
      <div className="bang-cuon" style={{ marginTop: 12 }}>
        <table>
          <thead><tr><th>Phiếu</th><th>Kho, đối tác</th><th>Loại</th><th>Nội dung</th><th>Trạng thái</th><th style={{ minWidth: 260 }}></th></tr></thead>
          <tbody>
            {ds?.length === 0 && <tr><td colSpan={6} className="phu">Không có phiếu nào.</td></tr>}
            {ds?.map((p) => (
              <tr key={p.id}>
                <td><b>{p.code}</b><div className="phu">{p.submittedByName}, {ngayGio(p.submittedAt)}</div></td>
                <td>{p.facilityName}<div className="phu">{p.partnerName}</div></td>
                <td>{p.loai}</td>
                <td>{p.tomTat}{p.ghiChu && <div className="phu">Ghi chú: {p.ghiChu}</div>}</td>
                <td>
                  <span className={LOP_TT[p.status]} style={{ whiteSpace: 'nowrap' }}>{p.trangThai}</span>
                  {p.resultCode && <div className="phu">{p.resultCode}</div>}
                  {p.decidedByName && <div className="phu">{p.decidedByName}, {ngayGio(p.decidedAt)}</div>}
                  {p.decisionNote && <div className="phu">Lý do: {p.decisionNote}</div>}
                </td>
                <td>
                  {p.quyen.xacNhan && (
                    <div>
                      <button className="nho" onClick={() => lam(async () => `Đã xác nhận ${p.code}, lập ${(await api<{ code: string }>(`/kho/doi-tac/${p.id}/xac-nhan`, { method: 'POST' })).code}.`)}>Xác nhận</button>
                      <div className="hang" style={{ gap: 6, marginTop: 6 }}>
                        <input aria-label={`Lý do trả lại ${p.code}`} placeholder="Lý do trả lại" value={lyDo[p.id] ?? ''} onChange={(e) => setLyDo({ ...lyDo, [p.id]: e.target.value })} />
                        <button className="nho phu-btn" disabled={(lyDo[p.id] ?? '').trim().length < 3} onClick={() => lam(async () => { await api(`/kho/doi-tac/${p.id}/tra-lai`, { body: { lyDo: lyDo[p.id] } }); return `Đã trả lại ${p.code}.`; })}>Trả lại</button>
                      </div>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </KhungTrang>
  );
}
