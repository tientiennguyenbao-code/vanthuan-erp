'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { api, Toi } from '@/lib/api';

/** Thanh trên cùng: tên người dùng, các mục được phép xem, nút đăng xuất. */
export function KhungTrang({ toi, children }: { toi: Toi; children: React.ReactNode }) {
  const router = useRouter();
  const coQuyen = (q: string) => toi.quyen.includes(q);
  const laNguoiMua = toi.vaiTro.some((v) => v.ma === 'NGUOI_MUA');
  async function dangXuat() {
    await api('/auth/dang-xuat', { method: 'POST' }).catch(() => undefined);
    router.replace('/dang-nhap');
  }
  return (
    <>
      <header className="thanh-tren">
        <nav>
          <Link href={laNguoiMua ? '/nguoi-mua' : '/'}><strong>{laNguoiMua ? 'Van Thuan Global' : 'Vạn Thuận ERP'}</strong></Link>
          {laNguoiMua && <Link href="/nguoi-mua">My contracts and shipments</Link>}
          {(coQuyen('HOP_DONG_XEM_TAT_CA') || coQuyen('HOP_DONG_SOAN_CUA_MINH')) && <Link href="/ban-hang/hoi-hang">Hỏi hàng</Link>}
          {(coQuyen('HOP_DONG_XEM_TAT_CA') || coQuyen('HOP_DONG_SOAN_CUA_MINH')) && <Link href="/bao-gia">Báo giá</Link>}
          {(coQuyen('HOP_DONG_XEM_TAT_CA') || coQuyen('HOP_DONG_SOAN_CUA_MINH')) && <Link href="/ban-hang/mau">Mẫu hàng</Link>}
          {(coQuyen('HOP_DONG_XEM_TAT_CA') || coQuyen('HOP_DONG_SOAN_CUA_MINH')) && <Link href="/hop-dong">Hợp đồng</Link>}
          {coQuyen('CONG_NO_XEM') && <Link href="/ban-hang/cong-no">Công nợ</Link>}
          {coQuyen('HOP_DONG_XEM_TAT_CA') && <Link href="/ban-hang/bao-cao">Báo cáo kinh doanh</Link>}
          {(coQuyen('LO_HANG_XEM_TAT_CA') || coQuyen('LO_HANG_QUAN_LY_CUA_MINH')) && <Link href="/lo-hang">Lô hàng</Link>}
          {(coQuyen('QUYET_TOAN_LAP') || coQuyen('QUYET_TOAN_DUYET') || coQuyen('QUYET_TOAN_DUYET_GD')) && <Link href="/quyet-toan">Quyết toán</Link>}
          {coQuyen('NGUON_CUNG_QUAN_LY') && !coQuyen('LO_HANG_XEM_TAT_CA') && !coQuyen('LO_HANG_QUAN_LY_CUA_MINH') && <Link href="/lo-hang/lo-mua">Lô mua</Link>}
          {coQuyen('KHO_XEM') && <Link href="/kho">Kho</Link>}
          {coQuyen('KHO_XAC_NHAN_DOI_TAC') && <Link href="/kho/doi-tac">Phiếu kho đối tác</Link>}
          {coQuyen('NGUON_CUNG_XEM') && <Link href="/nguon-cung">Nguồn cung</Link>}
          {coQuyen('NGUON_CUNG_XEM') && <Link href="/nguon-cung/ke-hoach">Kế hoạch thu mua</Link>}
          {coQuyen('NGUON_CUNG_DUYET_MA') && <Link href="/nguon-cung/ma-vung">Duyệt mã vùng</Link>}
          {coQuyen('DOI_TAC_XEM') && <Link href="/doi-tac">Đối tác</Link>}
          {coQuyen('DOI_TAC_XEM') && <Link href="/danh-muc">Danh mục</Link>}
          {coQuyen('TAI_KHOAN_QUAN_LY') && <Link href="/quan-tri/nguoi-dung">Tài khoản</Link>}
          {coQuyen('NHAT_KY_XEM') && <Link href="/nhat-ky">Nhật ký</Link>}
          {toi.vaiTro.some((v) => v.ma === 'NHA_CUNG_CAP') && <Link href="/cong">Lô hàng của tôi</Link>}
          {toi.vaiTro.some((v) => v.ma === 'NHA_CUNG_CAP' || v.ma === 'KHO_DOI_TAC') && <Link href="/cong/kho">Kho của tôi</Link>}
          {toi.vaiTro.some((v) => v.ma === 'NHA_CUNG_CAP') && <Link href="/cong/vung-trong">Vùng trồng</Link>}
          {toi.vaiTro.some((v) => v.ma === 'NHA_CUNG_CAP') && <Link href="/cong/thu-gom">Thu gom</Link>}
          {toi.vaiTro.some((v) => v.ma === 'NHA_CUNG_CAP') && <Link href="/cong/uoc-tinh">Sản lượng dự kiến</Link>}
          {toi.vaiTro.some((v) => v.ma === 'NHA_CUNG_CAP') && <Link href="/cong/nhat-ky-thuoc">Nhật ký thuốc</Link>}
          {toi.vaiTro.some((v) => v.ma === 'NHA_CUNG_CAP') && <Link href="/cong/ma-vung">Mã số vùng</Link>}
          {toi.vaiTro.some((v) => v.ma === 'NHA_CUNG_CAP') && <Link href="/cong/tau-ca">Tàu cá</Link>}
        </nav>
        <div>
          <span className="phu">{toi.hoTen}</span>{' '}
          <button className="phu-btn nho" onClick={dangXuat}>{laNguoiMua ? 'Sign out' : 'Đăng xuất'}</button>
        </div>
      </header>
      <main className="trang">{children}</main>
    </>
  );
}
