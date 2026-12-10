# Hướng dẫn cho kho đối tác (kho thuê, kho nhà cung cấp)

[← Phân hệ Kho và sơ chế](README.md)

Trang này dành cho người của kho thuê hoặc kho của nhà cung cấp đang giữ hàng cho Vạn Thuận. Bạn ghi phiếu nhận hàng, sơ chế, xuất kho trên trang **Kho của tôi**. Phần mềm kiểm phiếu ngay khi bạn gửi. Phiếu chỉ vào sổ kho của Vạn Thuận khi thủ kho hoặc nhân viên thu mua của Vạn Thuận xác nhận.

## Đăng nhập

1. Nhân viên Vạn Thuận tạo tài khoản theo email của bạn và gửi riêng (Zalo hoặc điện thoại) một mật khẩu tạm.
2. Mở địa chỉ phần mềm, đăng nhập bằng email và mật khẩu tạm, rồi đặt mật khẩu mới.
3. Cài ứng dụng xác thực trên điện thoại (Google Authenticator hoặc Microsoft Authenticator) và quét mã. Tài khoản kho đối tác bắt buộc đăng nhập 2 lớp.
4. Vào mục **Kho của tôi** trên đầu trang.

Nếu trang báo "Tài khoản của bạn chưa gắn với kho nào", liên hệ Vạn Thuận để khai kho. Tài khoản không dùng 90 ngày thì tự khoá.

Nhà cung cấp có kho riêng dùng luôn tài khoản cổng nhà cung cấp.

## Xem hàng đang nằm kho

Đầu trang cho biết kho đang giữ bao nhiêu kg, mấy lô (đã được xác nhận), và số phiếu đang chờ Vạn Thuận xác nhận. Bảng **Hàng đang nằm kho** liệt kê từng lô: mã, mặt hàng, hạng, khu, còn lại.

![Trang Kho của tôi](anh/21-cong-kho-cua-toi.jpg)

## Ghi phiếu

Ở phần **Ghi phiếu**, bấm một trong ba nút **Nhận hàng**, **Sơ chế**, **Xuất kho**.

**Nhận hàng** (mỗi chuyến xe một phiếu):

1. Chọn **Lô mua**, **Khu**, **Ngày nhận**.
2. Ghi **Khối lượng cân (kg)**, **Số bao**, **Độ ẩm (%)**, **Biển số xe**, **Số phiếu cân**. Thủy sản ghi thêm **Hạn dùng**.
3. Bấm **Gửi phiếu nhận hàng**.

**Sơ chế:**

1. Chọn **Công đoạn**, **Ngày**.
2. Hàng vào: chọn **Lô tồn** và **Kg**. Bấm **Thêm lô vào** nếu nhiều lô.
3. Hàng ra: mỗi dòng một **Loại** (thành phẩm hay phụ phẩm), **Hạng**, **Kg**, **Khu**. Bấm **Thêm dòng ra** nếu nhiều dòng.
4. Hao hụt vượt định mức thì ghi **Lý do nếu hao hụt vượt định mức**.
5. Bấm **Gửi lệnh sơ chế**.

**Xuất kho** (đóng hàng cho một lô xuất):

1. Chọn **Lô xuất**, **Ngày xuất**, ghi **Biển số xe**, **Số container**.
2. Chọn **Lô tồn** và **Kg**. Bấm **Thêm lô** nếu lấy từ nhiều lô.
3. Bấm **Gửi phiếu xuất kho**.

Phần mềm kiểm phiếu theo đúng quy tắc của Vạn Thuận (khu, EUDR, sức chứa, cân bằng khối lượng, tồn còn đủ). Phiếu sai thì báo lỗi ngay, sửa rồi gửi lại.

## Theo dõi phiếu đã gửi

Bảng **Phiếu đã gửi** cho biết trạng thái từng phiếu:

| Trạng thái | Nghĩa là |
|---|---|
| Chờ xác nhận | Vạn Thuận chưa xem. Bạn còn bấm **Rút lại** được nếu gửi nhầm. |
| Đã xác nhận | Phiếu đã vào sổ kho Vạn Thuận, kèm mã phiếu thật (ví dụ PNH-2026-0012) |
| Bị trả lại | Xem lý do, sửa và gửi phiếu mới |
