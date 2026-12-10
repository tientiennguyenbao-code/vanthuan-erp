# Hướng dẫn cho Trưởng phòng kinh doanh

[← Phân hệ Kho và sơ chế](README.md)

Trưởng phòng KD dựng khung cho kho: khai kho, khu, giao thủ kho, khai đơn giá thuê kho; và duyệt hàng thủ kho xuất cho lô xuất. Ban Giám đốc làm được mọi việc ở trang này.

**Mục lục**

1. [Khai kho, xưởng](#1-khai-kho-xưởng)
2. [Khai khu](#2-khai-khu)
3. [Giao thủ kho](#3-giao-thủ-kho)
4. [Đơn giá thuê kho](#4-đơn-giá-thuê-kho)
5. [Duyệt phân bổ từ phiếu xuất kho](#5-duyệt-phân-bổ-từ-phiếu-xuất-kho)
6. [Kho thuê, kho nhà cung cấp dùng cổng](#6-kho-thuê-kho-nhà-cung-cấp-dùng-cổng)
7. [Theo dõi hằng ngày](#7-theo-dõi-hằng-ngày)

---

## 1. Khai kho, xưởng

1. Vào menu **Danh mục**, phần **Kho và xưởng sơ chế**.
2. Ghi **Tên**, **Loại** (kho hay xưởng), **Hình thức** (tự vận hành, thuê, hay của nhà cung cấp), **Địa chỉ**, **Công suất (tấn)**.
3. Kho thuê hoặc kho của nhà cung cấp: chọn **Đối tác sở hữu**.

Ở cùng trang, phần mã đăng ký cơ sở (FDA, GACC, danh sách xuất vào EU) dùng cho truy xuất lô xuất.

## 2. Khai khu

1. Vào menu **Kho**. Ở ô **Kho, xưởng**, chọn kho.
2. Kéo xuống phần **Khai khu và giao thủ kho**.
3. Ghi **Mã khu** (chữ ngắn, ví dụ A, B, L1), **Tên khu**, chọn **Loại khu** (khu thường, khu đủ EUDR, kho lạnh), **Sức chứa (tấn)** nếu muốn phần mềm chặn khi đầy.
4. Bấm **Thêm khu**.

Khu đã trống hàng thì có nút **Ngừng dùng khu**. Khu còn hàng không ngừng được.

![Trang Kho và tồn kho: các khu, tồn theo khu, khai khu, giao thủ kho](anh/01-tong-quan-kho.jpg)

Nên tách khu đủ EUDR riêng hẳn (dãy riêng, có biển), vì cà phê đủ EUDR không được lẫn với hàng thường.

## 3. Giao thủ kho

Tài khoản thủ kho do quản trị hệ thống tạo (vai **Thủ kho**). Sau đó:

1. Ở phần **Khai khu và giao thủ kho**, ô **Giao thủ kho**, chọn tài khoản.
2. Bấm **Giao kho**.

Một kho có thể giao cho nhiều thủ kho; một thủ kho có thể giữ nhiều kho. Bấm **Bỏ giao** khi người đó thôi giữ kho. Thủ kho chỉ ghi phiếu được ở kho đã giao.

## 4. Đơn giá thuê kho

Đơn giá dùng để gợi ý số tiền khi kế toán ghi phí lưu kho.

1. Vào **Kho** → **Phí kho, phí sơ chế →**.
2. Phần **Đơn giá thuê kho**: ghi giá mỗi tấn mỗi tháng theo hợp đồng thuê, chọn tiền tệ (VND hoặc USD), bấm **Lưu**.

## 5. Duyệt phân bổ từ phiếu xuất kho

Khi thủ kho ghi phiếu xuất kho cho một lô xuất, phần mềm quy số kg về từng lô mua và ghi các dòng phân bổ trên lô xuất. Các dòng này chờ bạn duyệt, như phân bổ do nhân viên KD ghi.

1. Vào menu **Lô hàng**, mở lô xuất.
2. Phần **Hàng lấy từ các lô mua**: dòng có chữ "từ phiếu xuất kho PXK-…" là dòng thủ kho tạo. Cột **Duyệt** hiện "Chờ Trưởng phòng".
3. Kiểm số kg, nhà cung cấp, vùng trồng, rồi bấm **Duyệt**.

![Lô xuất: dòng phân bổ từ phiếu xuất kho](anh/10-lo-xuat-phan-bo.jpg)

Dòng từ phiếu xuất kho không huỷ lẻ được. Sai thì báo thủ kho huỷ cả phiếu xuất (khi lô xuất còn đóng gói); hàng trở về lô tồn.

## 6. Kho thuê, kho nhà cung cấp dùng cổng

Người của kho thuê hoặc kho nhà cung cấp có thể tự ghi phiếu qua trang "Kho của tôi". Để bật:

1. Đối tác đã thẩm định đạt và có vai **Kho** trong hồ sơ đối tác.
2. Kho đó được khai ở **Danh mục** với **Đối tác sở hữu** là đối tác này.
3. Nhân viên KD mở trang đối tác, phần **Tài khoản cổng đối tác**, mời người của kho với vai **Kho đối tác**. Phần mềm hiện mật khẩu tạm một lần; gửi riêng cho người đó qua Zalo hoặc điện thoại. Họ bắt buộc đăng nhập 2 lớp.
4. Giao kho đó cho một thủ kho để có người xác nhận phiếu (nhân viên thu mua cũng xác nhận được).

Nhà cung cấp có kho riêng thì dùng luôn tài khoản cổng nhà cung cấp, không cần mời thêm.

## 7. Theo dõi hằng ngày

Trang **Kho và tồn kho** cho thấy:

- **Tổng tồn mọi kho**, **Cà phê đủ EUDR**, số kho và khu đang dùng.
- Mỗi khu: tồn bao nhiêu, mấy lô, đã dùng bao nhiêu phần trăm sức chứa.
- **Tồn theo khu và hạng**: theo mặt hàng, loại (nguyên liệu, thành phẩm, phụ phẩm), hạng, EUDR, ngày nhận sớm nhất. Lô chờ Giám đốc duyệt hao hụt hiện chữ vàng.

Bấm vào một lô tồn để xem nguồn gốc theo lô mua và nhà cung cấp.
