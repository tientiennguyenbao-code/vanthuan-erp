# Hướng dẫn cho Trưởng phòng kinh doanh

[← Phân hệ Giao dịch](README.md)

Trưởng phòng KD làm được mọi việc của nhân viên KD trên mọi đối tác, hợp đồng và lô (xem [Nhân viên kinh doanh](nhan-vien-kd.md)), và là người thứ hai duyệt thẩm định, phân bổ, chứng từ. Bạn cũng giữ danh mục, quy tắc chứng từ và kết luận khiếu nại.

## 1. Duyệt thẩm định đối tác

1. Vào **Đối tác**, mở đối tác đang chờ thẩm định.
2. Xem tài liệu pháp lý, xếp hạng rủi ro, kết quả sàng lọc.
3. Đạt: bấm **Duyệt đạt**. Không đạt: ghi lý do ở **Hoặc từ chối, ghi lý do**, bấm **Từ chối**.

![Trưởng phòng duyệt thẩm định](anh/07-duyet-tham-dinh.jpg)

Bạn duyệt được rủi ro thấp và trung bình. Rủi ro cao chỉ Giám đốc, Phó Giám đốc duyệt. Hồ sơ do chính bạn trình thì phải nhờ người khác duyệt. Danh sách đối tác nhắc tài liệu sắp hết hạn và thẩm định sắp hết hạn.

![Danh sách đối tác](anh/08-danh-sach-doi-tac.jpg)

## 2. Danh mục

Vào **Danh mục**:

- **Mặt hàng**: **Mã**, **Tên**, **Ngành**, **Mã HS**, **Chỉ tiêu quy cách** (cách nhau bằng dấu phẩy). Bấm **Thêm mặt hàng**.
- **Kho và xưởng sơ chế**: xem [Kho, Trưởng phòng KD, mục 1](../kho/truong-phong-kd.md#1-khai-kho-xưởng).
- **Mã đăng ký cơ sở** (FDA, GACC, danh sách EU): xem [Nguồn cung, Trưởng phòng KD, mục 3](../nguon-cung/truong-phong-kd.md#3-mã-đăng-ký-của-kho-xưởng).

![Danh mục](anh/09-danh-muc.jpg)

## 3. Giao lô, duyệt phân bổ

- Trên trang lô xuất, bạn giao lô cho nhân viên khác phụ trách.
- Phần **Hàng lấy từ các lô mua**: kiểm từng dòng (lô mua, nhà cung cấp, vùng trồng, khối lượng), bấm **Duyệt**. Người tạo dòng không tự duyệt. Dòng sai (phân bổ thẳng) thì **Huỷ**, ghi lý do. Dòng từ phiếu xuất kho thì báo thủ kho huỷ cả phiếu.

## 4. Duyệt chứng từ

1. Mở lô xuất, phần **Chứng từ**. Dòng "có bản nháp, chờ duyệt" có tệp đính kèm.
2. Mở tệp, đối chiếu số, ngày, tên hàng, khối lượng với hợp đồng và booking.
3. Đúng: bấm **Duyệt**. Sai: bấm **Trả lại**, ghi lý do (nhân viên hoặc nhà cung cấp thấy lý do).

Chỉ duyệt được chứng từ đã có tệp. Chứng từ đã duyệt mà có tệp mới hoặc bị sửa thì phải duyệt lại.

## 5. Quy tắc chứng từ

Vào **Lô hàng** → **Quy tắc chứng từ**. Mỗi quy tắc ghi: ngành, thị trường, Incoterms (nếu chỉ áp dụng cho một số điều kiện), loại giao dịch, bắt buộc hay người mua yêu cầu, trước hay sau xếp tàu, phạm vi, bên làm, **Căn cứ pháp lý**, cờ "chưa chắc chắn".

- **Thêm quy tắc**: ghi **Mã**, **Tên chứng từ**, các điều kiện, bấm **Lưu**.
- **Sửa** quy tắc khi quy định thay đổi.
- Rà lại định kỳ rồi bấm **Đã rà soát**. Quy tắc quá 12 tháng chưa rà soát bị đánh dấu.

![Quy tắc chứng từ cà phê đi EU](anh/23-quy-tac-chung-tu.jpg)

Ban Giám đốc và Kế toán trưởng cũng sửa và rà soát được quy tắc.

## 6. Kết luận khiếu nại

1. Mở lô xuất, phần **Khiếu nại sau giao hàng**.
2. Ghi **Lỗi do** (ai chịu), **Giảm trừ cho người mua**, **Số phụ lục hợp đồng đối ứng** (nếu có giảm trừ), **Chuyển trách nhiệm cho lô mua** và **Số tiền nhà cung cấp chịu** khi lỗi do hàng của nhà cung cấp, **Kết luận**.
3. Bấm **Đóng khiếu nại**.

![Khiếu nại](anh/29-khieu-nai.jpg)

Giảm trừ được tính vào số người mua phải trả khi quyết toán. Khiếu nại còn mở thì lô chưa quyết toán được.
