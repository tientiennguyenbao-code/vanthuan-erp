/**
 * Vai trò và quyền, theo bảng phân quyền đã chốt trong "Thiết kế kỹ thuật giai đoạn 1".
 * Đổi quyền của một vai trò chỉ cần sửa bảng ROLE_PERMISSIONS bên dưới.
 */

export const ROLES = [
  'GIAM_DOC',
  'PHO_GIAM_DOC',
  'KE_TOAN_TRUONG',
  'TRUONG_PHONG_KD',
  'NHAN_VIEN_KD',
  'NHAN_VIEN_THU_MUA',
  'THU_KHO',
  'KE_TOAN_VIEN',
  'QUAN_TRI_HE_THONG',
  // Vai trò của đối tác trên cổng (dùng từ phân hệ cổng đối tác)
  'NHA_CUNG_CAP',
  'NGUOI_MUA',
  'DOI_TAC_KHAC',
  // Người của kho thuê, kho nhà cung cấp ghi phiếu kho qua cổng (KS-4)
  'KHO_DOI_TAC',
] as const;
export type Role = (typeof ROLES)[number];

export const ROLE_LABELS: Record<Role, string> = {
  GIAM_DOC: 'Giám đốc',
  PHO_GIAM_DOC: 'Phó Giám đốc',
  KE_TOAN_TRUONG: 'Kế toán trưởng',
  TRUONG_PHONG_KD: 'Trưởng phòng kinh doanh',
  NHAN_VIEN_KD: 'Nhân viên kinh doanh',
  NHAN_VIEN_THU_MUA: 'Nhân viên thu mua',
  THU_KHO: 'Thủ kho',
  KE_TOAN_VIEN: 'Kế toán viên',
  QUAN_TRI_HE_THONG: 'Quản trị hệ thống',
  NHA_CUNG_CAP: 'Nhà cung cấp',
  NGUOI_MUA: 'Người mua',
  DOI_TAC_KHAC: 'Ngân hàng / đối tác khác',
  KHO_DOI_TAC: 'Kho đối tác',
};

export const STAFF_ROLES: readonly Role[] = [
  'GIAM_DOC',
  'PHO_GIAM_DOC',
  'KE_TOAN_TRUONG',
  'TRUONG_PHONG_KD',
  'NHAN_VIEN_KD',
  'NHAN_VIEN_THU_MUA',
  'THU_KHO',
  'KE_TOAN_VIEN',
  'QUAN_TRI_HE_THONG',
];
export const PARTNER_ROLES: readonly Role[] = ['NHA_CUNG_CAP', 'NGUOI_MUA', 'DOI_TAC_KHAC', 'KHO_DOI_TAC'];

export const PERMISSIONS = [
  // Hợp đồng
  'HOP_DONG_XEM_TAT_CA',
  'HOP_DONG_SOAN_TAT_CA',
  'HOP_DONG_SOAN_CUA_MINH',
  /** Ký hợp đồng, trả lại hợp đồng chưa ký, huỷ hợp đồng đã ký. Phó Giám đốc cần thêm văn bản ủy quyền. */
  'HOP_DONG_DUYET_KY',
  /** Cấp, thu hồi ủy quyền ký hợp đồng cho Phó Giám đốc */
  'HOP_DONG_UY_QUYEN',
  // Lô hàng
  'LO_HANG_XEM_TAT_CA',
  'LO_HANG_PHAN_CONG',
  'LO_HANG_QUAN_LY_CUA_MINH',
  /** Mở cổng chặn xếp tàu khi thiếu chứng từ (bắt buộc ghi lý do). Chỉ Giám đốc. */
  'LO_HANG_MO_CHAN',
  // Chứng từ
  'CHUNG_TU_XEM_TAT_CA',
  'CHUNG_TU_KIEM_TRA',
  'CHUNG_TU_DUYET_CHECKLIST',
  'CHUNG_TU_DUYET_TAI_CHINH',
  'MA_TRAN_DUYET',
  // Phí và kế toán
  'PHI_XEM_TAT_CA',
  'PHI_XEM_CUA_MINH',
  'PHI_DUYET_TY_LE',
  'PHI_LAP_DE_NGHI_THU',
  'PHI_DUYET_DE_NGHI_THU',
  'KE_TOAN_XUAT_MISA',
  // Thanh toán, tài trợ, khiếu nại, quyết toán
  /** Lập lịch thu chi theo lô, ghi nhận tiền thực thu thực chi, ghi khoản tài trợ ngân hàng */
  'THANH_TOAN_GHI_NHAN',
  /** Cho trả nhà cung cấp vượt số đã thu của người mua (mua đứt). Chỉ Giám đốc. */
  'THANH_TOAN_DUYET_VUOT',
  /** Mở khiếu nại sau giao hàng (thay mặt người mua) */
  'KHIEU_NAI_MO',
  /** Kết luận lỗi, số tiền giảm trừ, chuyển trách nhiệm cho nhà cung cấp và đóng khiếu nại */
  'KHIEU_NAI_GIAI_QUYET',
  'QUYET_TOAN_LAP',
  /** Kế toán trưởng duyệt quyết toán lô */
  'QUYET_TOAN_DUYET',
  /** Giám đốc duyệt thêm khi lô lỗ hoặc biên thấp hơn dự toán quá 10% */
  'QUYET_TOAN_DUYET_GD',
  // Công nợ người mua (BH-3)
  /** Xem công nợ, tuổi nợ và hạn mức của người mua */
  'CONG_NO_XEM',
  /** Đề xuất hạn mức nợ cho người mua. Kế toán trưởng. */
  'HAN_MUC_DE_XUAT',
  /** Duyệt hạn mức nợ. Chỉ Giám đốc. */
  'HAN_MUC_DUYET',
  // Đối tác
  'DOI_TAC_XEM',
  /** Tạo, sửa đối tác do mình phụ trách */
  'DOI_TAC_QUAN_LY',
  /** Sửa mọi đối tác, đổi người phụ trách */
  'DOI_TAC_QUAN_LY_TAT_CA',
  /** Duyệt thẩm định đối tác rủi ro thấp và trung bình */
  'DOI_TAC_DUYET',
  /** Duyệt thẩm định đối tác rủi ro cao */
  'DOI_TAC_DUYET_RUI_RO_CAO',
  'DOI_TAC_MOI_CONG',
  // Nguồn cung: nông hộ, vùng trồng, thửa
  'NGUON_CUNG_XEM',
  /** Thêm, sửa, huỷ hộ, vùng trồng, thửa của mọi nhà cung cấp */
  'NGUON_CUNG_QUAN_LY',
  /** Xem đầy đủ số CCCD của nông hộ (mỗi lần xem được ghi nhật ký) */
  'NGUON_CUNG_XEM_CCCD',
  /** Duyệt kết quả kiểm tra rừng của thửa (người kiểm không tự duyệt) */
  'NGUON_CUNG_DUYET_RUNG',
  /** Duyệt mã số vùng trồng / mã cơ sở nuôi sau khi đối chiếu với giấy chứng nhận (người gửi không tự duyệt) */
  'NGUON_CUNG_DUYET_MA',
  /** Đặt năng suất tối đa (kg/ha/năm) theo ngành và theo vùng: trần sản lượng của thửa */
  'NANG_SUAT_DAT',
  // Kho và sơ chế
  /** Xem kho, khu, lô tồn, sổ kho */
  'KHO_XEM',
  /** Khai khu trong kho, giao thủ kho cho kho */
  'KHO_CAU_HINH',
  /** Ghi phiếu nhận hàng, chuyển khu ở kho mình được giao */
  'KHO_GHI_PHIEU',
  /** Đặt định mức hao hụt theo ngành và công đoạn sơ chế */
  'SO_CHE_DINH_MUC',
  /** Duyệt lệnh sơ chế có hao hụt vượt định mức (KS-3) */
  'SO_CHE_DUYET',
  /** Duyệt kết quả kiểm kê có lô lệch quá 0,5% (KS-6) */
  'KIEM_KE_DUYET',
  /** Ghi phí lưu kho, phí sơ chế theo hoá đơn; phần mềm chia cho các lô mua (KS-7) */
  'KHO_CHI_PHI',
  /** Xác nhận phiếu do kho thuê, kho nhà cung cấp ghi qua cổng (KS-4): thủ kho được giao kho đó, nhân viên thu mua */
  'KHO_XAC_NHAN_DOI_TAC',
  // Danh mục
  'DANH_MUC_QUAN_LY',
  // Quản trị
  'NHAT_KY_XEM',
  'TAI_KHOAN_QUAN_LY',
] as const;
export type Permission = (typeof PERMISSIONS)[number];

const BAN_GIAM_DOC: Permission[] = [
  'HOP_DONG_XEM_TAT_CA',
  'HOP_DONG_DUYET_KY',
  'LO_HANG_XEM_TAT_CA',
  'CHUNG_TU_XEM_TAT_CA',
  'MA_TRAN_DUYET',
  'PHI_XEM_TAT_CA',
  'PHI_DUYET_TY_LE',
  'DOI_TAC_XEM',
  'DOI_TAC_DUYET',
  'DOI_TAC_DUYET_RUI_RO_CAO',
  'DANH_MUC_QUAN_LY',
  'NHAT_KY_XEM',
  'KHIEU_NAI_GIAI_QUYET',
  'NGUON_CUNG_XEM',
  'NANG_SUAT_DAT',
  'NGUON_CUNG_DUYET_RUNG',
  'NGUON_CUNG_DUYET_MA',
  'CONG_NO_XEM',
  'KHO_XEM',
  'KHO_CAU_HINH',
  'SO_CHE_DINH_MUC',
  'SO_CHE_DUYET',
];

export const ROLE_PERMISSIONS: Record<Role, readonly Permission[]> = {
  GIAM_DOC: [...BAN_GIAM_DOC, 'NGUON_CUNG_XEM_CCCD', 'HOP_DONG_UY_QUYEN', 'LO_HANG_MO_CHAN', 'THANH_TOAN_DUYET_VUOT', 'QUYET_TOAN_DUYET_GD', 'HAN_MUC_DUYET'],
  // Phó Giám đốc ký hợp đồng theo ủy quyền của Giám đốc: phân hệ hợp đồng kiểm tra văn bản
  // ủy quyền còn hiệu lực và hạn mức trước mỗi lần ký.
  PHO_GIAM_DOC: BAN_GIAM_DOC,
  KE_TOAN_TRUONG: [
    'HOP_DONG_XEM_TAT_CA',
    'LO_HANG_XEM_TAT_CA',
    'CHUNG_TU_XEM_TAT_CA',
    'CHUNG_TU_DUYET_TAI_CHINH',
    'MA_TRAN_DUYET',
    'PHI_XEM_TAT_CA',
    'PHI_DUYET_DE_NGHI_THU',
    'KE_TOAN_XUAT_MISA',
    'THANH_TOAN_GHI_NHAN',
    'QUYET_TOAN_LAP',
    'QUYET_TOAN_DUYET',
    'DOI_TAC_XEM',
    'NGUON_CUNG_XEM',
    'CONG_NO_XEM',
    'HAN_MUC_DE_XUAT',
    'KHO_XEM',
    'KIEM_KE_DUYET',
    'KHO_CHI_PHI',
  ],
  TRUONG_PHONG_KD: [
    'HOP_DONG_XEM_TAT_CA',
    'HOP_DONG_SOAN_TAT_CA',
    'LO_HANG_XEM_TAT_CA',
    'LO_HANG_PHAN_CONG',
    'CHUNG_TU_XEM_TAT_CA',
    'CHUNG_TU_DUYET_CHECKLIST',
    'MA_TRAN_DUYET',
    'PHI_XEM_TAT_CA',
    'DOI_TAC_XEM',
    'DOI_TAC_QUAN_LY',
    'DOI_TAC_QUAN_LY_TAT_CA',
    'DOI_TAC_DUYET',
    'DANH_MUC_QUAN_LY',
    'KHIEU_NAI_MO',
    'KHIEU_NAI_GIAI_QUYET',
    'CONG_NO_XEM',
    'NGUON_CUNG_XEM',
    'NGUON_CUNG_QUAN_LY',
    'NGUON_CUNG_DUYET_RUNG',
    'NGUON_CUNG_DUYET_MA',
    'KHO_XEM',
    'KHO_CAU_HINH',
  ],
  NHAN_VIEN_KD: [
    'HOP_DONG_SOAN_CUA_MINH',
    'LO_HANG_QUAN_LY_CUA_MINH',
    'CHUNG_TU_KIEM_TRA',
    'PHI_XEM_CUA_MINH',
    'DOI_TAC_XEM',
    'DOI_TAC_QUAN_LY',
    'DOI_TAC_MOI_CONG',
    'KHIEU_NAI_MO',
    'NGUON_CUNG_XEM',
    'KHO_XEM',
  ],
  // Thu mua: lập hồ sơ nông hộ, vùng trồng, thửa của mọi nhà cung cấp; xem đối tác để biết nhà cung cấp nào đã thẩm định.
  NHAN_VIEN_THU_MUA: ['DOI_TAC_XEM', 'NGUON_CUNG_XEM', 'NGUON_CUNG_QUAN_LY', 'NGUON_CUNG_XEM_CCCD', 'KHO_XEM', 'KHO_XAC_NHAN_DOI_TAC'],
  // Thủ kho: ghi phiếu ở kho được giao (phân hệ kho kiểm việc giao kho), xem tồn kho và lô mua để nhận hàng.
  THU_KHO: ['KHO_XEM', 'KHO_GHI_PHIEU', 'KHO_XAC_NHAN_DOI_TAC'],
  KE_TOAN_VIEN: [
    'HOP_DONG_XEM_TAT_CA',
    'LO_HANG_XEM_TAT_CA',
    'CHUNG_TU_XEM_TAT_CA',
    'PHI_XEM_TAT_CA',
    'PHI_LAP_DE_NGHI_THU',
    'KE_TOAN_XUAT_MISA',
    'THANH_TOAN_GHI_NHAN',
    'QUYET_TOAN_LAP',
    'DOI_TAC_XEM',
    'CONG_NO_XEM',
    'KHO_XEM',
    'KHO_CHI_PHI',
  ],
  // Quản trị hệ thống chỉ quản lý tài khoản, không xem nội dung nghiệp vụ.
  QUAN_TRI_HE_THONG: ['TAI_KHOAN_QUAN_LY'],
  // Đối tác chỉ thấy dữ liệu của mình qua cổng; không có quyền nội bộ nào.
  NHA_CUNG_CAP: [],
  NGUOI_MUA: [],
  DOI_TAC_KHAC: [],
  KHO_DOI_TAC: [],
};

export function permissionsFor(roles: readonly Role[]): Permission[] {
  const set = new Set<Permission>();
  for (const r of roles) for (const p of ROLE_PERMISSIONS[r] ?? []) set.add(p);
  return PERMISSIONS.filter((p) => set.has(p));
}

export function isRole(value: string): value is Role {
  return (ROLES as readonly string[]).includes(value);
}

/**
 * Kiểm tra một tổ hợp vai trò có hợp lệ không. Trả về lý do nếu không hợp lệ.
 * - Quản trị hệ thống không được kiêm vai trò nghiệp vụ (tách quyền quản trị và nghiệp vụ).
 * - Tài khoản nội bộ không được mang vai trò đối tác và ngược lại.
 */
export function validateRoleSet(roles: readonly Role[]): string | null {
  if (roles.length === 0) return 'Phải chọn ít nhất một vai trò';
  const unique = new Set(roles);
  if (unique.size !== roles.length) return 'Vai trò bị lặp';
  const hasAdmin = unique.has('QUAN_TRI_HE_THONG');
  if (hasAdmin && unique.size > 1) return 'Quản trị hệ thống không được kiêm vai trò khác';
  const staff = roles.some((r) => STAFF_ROLES.includes(r));
  const partner = roles.some((r) => PARTNER_ROLES.includes(r));
  if (staff && partner) return 'Không được trộn vai trò nội bộ với vai trò đối tác';
  return null;
}

/** Nhân viên, nhà cung cấp và kho đối tác bắt buộc đăng nhập 2 lớp vì thao tác chứng từ, sổ kho. */
export function requiresTwoFactor(roles: readonly Role[]): boolean {
  return roles.some((r) => STAFF_ROLES.includes(r) || r === 'NHA_CUNG_CAP' || r === 'KHO_DOI_TAC');
}
