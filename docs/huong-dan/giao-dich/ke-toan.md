# Hướng dẫn cho Kế toán

[← Phân hệ Giao dịch](README.md)

Kế toán viên và Kế toán trưởng ghi thu chi, tài trợ ngân hàng theo từng lô, chuyển phí sang MISA AMIS và lập quyết toán. Kế toán trưởng duyệt đề nghị thu phí và quyết toán. Phí lưu kho, phí sơ chế xem [Kho, Kế toán](../kho/ke-toan.md); công nợ người mua xem [Bán hàng, Kế toán](../ban-hang/ke-toan.md).

**Mục lục**

1. [Thu chi theo lô](#1-thu-chi-theo-lô)
2. [Tài trợ ngân hàng](#2-tài-trợ-ngân-hàng)
3. [Đề nghị thu phí (Kế toán trưởng duyệt)](#3-đề-nghị-thu-phí)
4. [Chuyển phí sang MISA AMIS](#4-chuyển-phí-sang-misa-amis)
5. [Lập và duyệt quyết toán lô](#5-lập-và-duyệt-quyết-toán-lô)

---

## 1. Thu chi theo lô

Mở lô xuất, phần **Thu chi và tài trợ**. Mỗi khoản có mốc đến hạn theo sự kiện của lô: đặt cọc (khi hợp đồng ký), giám định đạt, có vận đơn, bộ chứng từ hoàn tất, ngân hàng giải ngân, hoặc một ngày cụ thể.

**Thêm khoản:**

1. Chọn **Khoản**: tiền hàng người mua trả, tiền hàng trả nhà cung cấp, tiền hàng người mua trả thẳng nhà cung cấp (môi giới, chỉ theo dõi), phí trọn gói, chi phí của lô.
2. Chọn **Lô mua (nhà cung cấp)** nếu khoản gắn với một nhà cung cấp, **Hạng mục**, **Đến hạn** (mốc) hoặc **Ngày đến hạn**, ghi **Số tiền**, **Tiền tệ**, **Ghi chú**.
3. Bấm **Thêm khoản**.

**Ghi nhận tiền đã thu, đã chi:** bấm **Ghi nhận** ở dòng khoản, ghi **Số tiền**, **Ngày**, **Tỷ giá thực tế** (bỏ trống nếu USD), **Số chứng từ ngân hàng**. Thu, chi ít hơn dự kiến thì phần còn lại tự thành một khoản mới cùng mốc.

![Thu chi và tài trợ của lô](anh/28-thu-chi-tai-tro.jpg)

Quy tắc cần nhớ:

- **Mua đứt**: không trả nhà cung cấp vượt số tiền đã thu của người mua. Cần trả vượt thì Giám đốc bấm **Cho trả vượt**.
- **Môi giới**: Vạn Thuận không giữ tiền hàng. Khoản người mua trả thẳng nhà cung cấp do nhà cung cấp xác nhận đã nhận trên cổng; dòng hiện "Chờ nhà cung cấp xác nhận trên cổng".
- Phí lưu kho, phí sơ chế lấy từ phiếu phí kho; không ghi lại ở lịch thu chi để khỏi tính hai lần.

## 2. Tài trợ ngân hàng

1. Mở **Ghi khoản tài trợ mới**. Chọn **Ngân hàng**, **Bên vay (trả phí thu xếp vốn)**, **Hình thức**, ghi **Số tiền tài trợ**, **Tỷ giá quy USD**, **Phí thu xếp vốn (%)**, **Ngày đáo hạn**, **Tài sản bảo đảm**. Bấm **Ghi khoản tài trợ**.
2. Ngân hàng giải ngân: bấm **Ghi giải ngân**. Phần mềm lập khoản thu phí thu xếp vốn (tính trên số tiền tài trợ) và khoản trả nợ ngân hàng.
3. Khi trả nợ ngân hàng, bấm **Ghi nhận** ở khoản "Trả nợ ngân hàng", ghi số thực trả (gồm cả lãi, phí ngân hàng). Trả đủ thì khoản tài trợ được tất toán.

## 3. Đề nghị thu phí

Khi lô xếp tàu, phần mềm tự lập một đề nghị thu phí trọn gói cho mỗi lô mua:

> Phí = khối lượng thực giao × đơn giá bán của hợp đồng đối ứng × tỷ lệ phí của hợp đồng với nhà cung cấp

Vào **Lô hàng** → **Đề nghị thu phí**. Lọc **Tình trạng**. Hợp đồng chưa có tỷ lệ phí thì đề nghị ở "thiếu tỷ lệ".

Kế toán trưởng kiểm từng đề nghị rồi bấm **Duyệt**.

![Kế toán trưởng duyệt đề nghị thu phí](anh/25-de-nghi-thu-phi.jpg)

## 4. Chuyển phí sang MISA AMIS

1. Ở trang **Đề nghị thu phí**, phần **Chuyển sang MISA AMIS**, bấm **Xuất tệp Excel**.
2. Phần mềm lập một đợt, mã `MISA-YYYYMMDD-NN`, gồm mọi đề nghị đã duyệt chưa chuyển. Đề nghị đã nằm trong một đợt thì hiện "Đã chuyển kế toán" và không xuất lại.
3. Mở tệp. Trang "Ban dich vu": mỗi đề nghị một dòng (ngày vận đơn, số chứng từ `PTG-…`, khách hàng là nhà cung cấp, Nợ 131 / Có 5113, số tiền, loại tiền). Trang "Khach hang": danh mục khách hàng cần có trong AMIS. Với ngoại tệ, điền tỷ giá ngày hạch toán khi nhập.
4. Nhập vào AMIS.

![Sau khi xuất tệp MISA](anh/27-xuat-misa.jpg)

Cần tệp cũ thì bấm **Tải lại** ở dòng đợt: phần mềm trả đúng tệp đã xuất. Mỗi lần xuất và tải lại đều ghi nhật ký. Tài khoản 131, 5113 và mẫu cột cần khớp với AMIS thật của công ty; báo kỹ sư khi có tệp mẫu của AMIS.

## 5. Lập và duyệt quyết toán lô

**Điều kiện** (phần mềm hiện từng điều kiện đạt hay chưa, kèm chi tiết):

1. Bộ chứng từ hoàn tất (lô đã hoàn tất).
2. Người mua trả đủ (sau giảm trừ khiếu nại); lô môi giới: nhà cung cấp xác nhận đã nhận đủ.
3. Đã trả đủ nhà cung cấp (mua đứt), hoặc nhà cung cấp xác nhận đã nhận tiền (môi giới).
4. Đã thu phí.
5. Đã tất toán tài trợ.
6. Không còn khiếu nại mở.

**Lập (kế toán viên hoặc Kế toán trưởng):** mở lô xuất, phần **Quyết toán lô**, ghi **Biên dự toán (%)**, bấm **Lập quyết toán**. Quyết toán gồm doanh thu, giá vốn, phí trọn gói, phí thu xếp vốn, chi phí, phí lưu kho và sơ chế phân bổ (mua đứt), biên thực tế.

**Duyệt (Kế toán trưởng):** bấm **Duyệt** hoặc **Trả lại** (ghi lý do). Khi lô lỗ hoặc biên thực tế thấp hơn dự toán quá 10%, quyết toán chờ Giám đốc duyệt thêm.

Quyết toán đã duyệt ghi mã băm vào sổ cái hợp đồng đối ứng và không sửa được.

Menu **Quyết toán** liệt kê mọi quyết toán theo trạng thái.

![Danh sách quyết toán](anh/31-danh-sach-quyet-toan.jpg)
