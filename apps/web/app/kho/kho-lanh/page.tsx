'use client';

import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';
import { api } from '@/lib/api';
import { Kho, kg, LOAI_LO_TON, nhanHan } from '@/lib/kho';
import { ngay } from '@/lib/nhan';
import { useToi } from '@/lib/use-toi';
import { KhungTrang } from '../../khung-trang';

interface Ngay { day: string; count: number; maxC: number | null; minC: number | null; missing: boolean; warm: boolean }
interface LanGhi { id: string; readAt: string; tempC: number; note: string | null; by: string; warm: boolean }
interface KhuLanh {
  id: string;
  code: string;
  name: string;
  facilityId: string;
  facilityName: string;
  moiNhat: { readAt: string; tempC: number; by: string } | null;
  ngay: Ngay[];
  ngayThieu: number;
  ngayNong: number;
  lanGhi: LanGhi[];
  quyen: { ghi: boolean };
}
interface LoHan { id: string; code: string; facilityName: string; zoneCode: string; commodityName: string; kind: string; grade: string | null; remainingKg: number; expiresOn: string; status: string; daysLeft: number; level: string }
interface TongQuan { homNay: string; nguongC: number; soLanMoiNgay: number; ganHetNgay: number; khu: KhuLanh[]; loTon: LoHan[] }

const doC = (v: number | null) => (v === null ? '—' : `${v.toLocaleString('vi-VN', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} °C`);
// Giờ Việt Nam dạng 16:30 28/11
const gio = (s: string) => {
  const t = new Date(Date.parse(s) + 7 * 3600000).toISOString();
  return `${t.slice(11, 16)} ${t.slice(8, 10)}/${t.slice(5, 7)}`;
};

export default function KhoLanh() {
  const toi = useToi();
  const [kho, setKho] = useState<Kho[]>([]);
  const [khoId, setKhoId] = useState('');
  const [d, setD] = useState<TongQuan | null>(null);
  const [nhap, setNhap] = useState<Record<string, { nhietDo: string; ghiChu: string }>>({});
  const [loi, setLoi] = useState('');
  const [bao, setBao] = useState('');

  const tai = useCallback(async (id: string) => setD(await api<TongQuan>(`/kho/kho-lanh${id ? `?khoId=${id}` : ''}`)), []);
  useEffect(() => {
    if (!toi) return;
    api<{ kho: Kho[] }>('/kho')
      .then((a) => {
        const lanh = a.kho.filter((x) => x.khu.some((z) => z.kind === 'kho_lanh' && z.active));
        setKho(lanh);
        setKhoId((lanh.find((x) => x.quyen.ghiPhieu) ?? lanh[0])?.id ?? '');
      })
      .catch((e: Error) => setLoi(e.message));
  }, [toi]);
  useEffect(() => {
    if (toi) tai(khoId).catch((e: Error) => setLoi(e.message));
  }, [toi, khoId, tai]);

  async function ghi(z: KhuLanh) {
    const v = nhap[z.id] ?? { nhietDo: '', ghiChu: '' };
    setLoi('');
    setBao('');
    try {
      const r = await api<{ warm: boolean }>('/kho/kho-lanh/nhiet-do', { body: { khuId: z.id, nhietDo: Number(v.nhietDo.replace(',', '.')), ghiChu: v.ghiChu } });
      setNhap({ ...nhap, [z.id]: { nhietDo: '', ghiChu: '' } });
      setBao(r.warm ? `Đã ghi ${z.code}. Nhiệt độ cao hơn ${d?.nguongC} °C, đã lưu vào nhật ký để kiểm tra.` : `Đã ghi nhiệt độ khu ${z.code}.`);
      await tai(khoId);
    } catch (e) {
      setLoi((e as Error).message);
    }
  }

  if (!toi) return null;
  const quaHan = d?.loTon.filter((x) => x.level === 'het_han') ?? [];
  const ganHet = d?.loTon.filter((x) => x.level === 'gan_het') ?? [];

  return (
    <KhungTrang toi={toi}>
      <p><Link href="/kho">← Kho và tồn kho</Link></p>
      <h1>Kho lạnh và hạn dùng</h1>
      <p className="phu">
        Thủ kho ghi nhiệt độ mỗi khu kho lạnh ít nhất {d?.soLanMoiNgay ?? 2} lần mỗi ngày. Nóng hơn {d?.nguongC ?? -18} °C thì phải ghi việc đã làm. Lô có hạn dùng được xếp hạn sớm lên trước; còn {d?.ganHetNgay ?? 30} ngày trở xuống là gần hết hạn, nên xuất trước. Lô quá hạn không xuất kho được.
      </p>
      <div className="hang">
        <div>
          <label htmlFor="kho">Kho</label>
          <select id="kho" value={khoId} onChange={(e) => setKhoId(e.target.value)}>
            <option value="">Mọi kho</option>
            {kho.map((x) => <option key={x.id} value={x.id}>{x.name}{x.quyen.ghiPhieu ? ' (kho của tôi)' : ''}</option>)}
          </select>
        </div>
      </div>
      {loi && <div className="loi" role="alert">{loi}</div>}
      {bao && <div className="dat" role="status">{bao}</div>}

      {d && (
        <div className="luoi" style={{ marginTop: 12 }}>
          <div className="o"><div className="phu">Khu kho lạnh</div><div className="so-lon">{d.khu.length}</div><div className="phu">{d.khu.filter((z) => z.ngay[0]?.count >= d.soLanMoiNgay).length} khu đã ghi đủ hôm nay</div></div>
          <div className="o"><div className="phu">Lô quá hạn</div><div className={`so-lon ${quaHan.length ? 'canh-bao-nhe' : ''}`}>{quaHan.length}</div><div className="phu">{kg(quaHan.reduce((s, x) => s + x.remainingKg, 0))}</div></div>
          <div className="o"><div className="phu">Gần hết hạn ({d.ganHetNgay} ngày)</div><div className={`so-lon ${ganHet.length ? 'canh-bao-nhe' : ''}`}>{ganHet.length}</div><div className="phu">{kg(ganHet.reduce((s, x) => s + x.remainingKg, 0))}</div></div>
        </div>
      )}

      {d?.khu.length === 0 && <p className="phu">Chưa có khu kho lạnh nào.</p>}
      {d?.khu.map((z) => {
        const v = nhap[z.id] ?? { nhietDo: '', ghiChu: '' };
        const nong = v.nhietDo !== '' && Number(v.nhietDo.replace(',', '.')) > d.nguongC;
        return (
          <div key={z.id} className="o" style={{ marginTop: 12 }}>
            <h2 style={{ marginTop: 0 }}>Khu {z.code} · {z.name} <span className="phu">{z.facilityName}</span></h2>
            <p>
              Lần đo mới nhất: {z.moiNhat ? <><b className={z.moiNhat.tempC > d.nguongC ? 'canh-bao-nhe' : ''}>{doC(z.moiNhat.tempC)}</b> lúc {gio(z.moiNhat.readAt)}, {z.moiNhat.by}</> : 'chưa có'}
              {' · '}14 ngày qua: <span className={z.ngayThieu ? 'canh-bao-nhe' : ''}>{z.ngayThieu} ngày ghi thiếu</span>, <span className={z.ngayNong ? 'canh-bao-nhe' : ''}>{z.ngayNong} ngày có lần nóng</span>
            </p>
            {z.quyen.ghi && (
              <div className="hang">
                <div><label htmlFor={`t-${z.id}`}>Nhiệt độ (°C)</label><input id={`t-${z.id}`} inputMode="decimal" placeholder="-20" style={{ width: 110 }} value={v.nhietDo} onChange={(e) => setNhap({ ...nhap, [z.id]: { ...v, nhietDo: e.target.value } })} /></div>
                <div style={{ flexBasis: 360 }}>
                  <label htmlFor={`g-${z.id}`}>{nong ? 'Việc đã làm (bắt buộc khi nóng)' : 'Ghi chú'}</label>
                  <input id={`g-${z.id}`} value={v.ghiChu} onChange={(e) => setNhap({ ...nhap, [z.id]: { ...v, ghiChu: e.target.value } })} placeholder={nong ? 'Báo thợ, đóng cửa, chuyển hàng sang khu khác...' : ''} />
                </div>
                <button disabled={v.nhietDo === ''} onClick={() => ghi(z)}>Ghi nhiệt độ</button>
              </div>
            )}
            <div className="bang-cuon">
              <table>
                <thead><tr><th>Ngày</th>{z.ngay.map((n) => <th key={n.day} className="so">{n.day.slice(8)}/{n.day.slice(5, 7)}</th>)}</tr></thead>
                <tbody>
                  <tr><td>Số lần ghi</td>{z.ngay.map((n) => <td key={n.day} className={`so ${n.missing && n.day !== d.homNay ? 'canh-bao-nhe' : ''}`}>{n.count}</td>)}</tr>
                  <tr><td>Cao nhất</td>{z.ngay.map((n) => <td key={n.day} className={`so ${n.warm ? 'canh-bao-nhe' : ''}`}>{n.maxC === null ? '—' : n.maxC.toLocaleString('vi-VN')}</td>)}</tr>
                </tbody>
              </table>
            </div>
            {z.lanGhi.some((x) => x.warm) && (
              <>
                <h3>Các lần nóng hơn {d.nguongC} °C</h3>
                <ul>
                  {z.lanGhi.filter((x) => x.warm).map((x) => <li key={x.id}><b>{doC(x.tempC)}</b> lúc {gio(x.readAt)}, {x.by}: {x.note}</li>)}
                </ul>
              </>
            )}
          </div>
        );
      })}

      <h2>Lô có hạn dùng, hạn sớm trước</h2>
      <div className="bang-cuon">
        <table>
          <thead><tr><th>Lô tồn</th><th>Kho, khu</th><th>Mặt hàng</th><th className="so">Còn lại</th><th>Hạn dùng</th><th></th></tr></thead>
          <tbody>
            {d?.loTon.length === 0 && <tr><td colSpan={6} className="phu">Không có lô nào ghi hạn dùng.</td></tr>}
            {d?.loTon.map((x) => (
              <tr key={x.id}>
                <td><Link href={`/kho/lo-ton/${x.id}`}>{x.code}</Link></td>
                <td>{x.facilityName} · {x.zoneCode}</td>
                <td>{x.commodityName} <span className="phu">{x.grade ?? LOAI_LO_TON[x.kind]}</span></td>
                <td className="so">{kg(x.remainingKg)}</td>
                <td>{ngay(x.expiresOn)}</td>
                <td><span className={nhanHan(x.expiresOn)!.lop}>{nhanHan(x.expiresOn)!.chu}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </KhungTrang>
  );
}
