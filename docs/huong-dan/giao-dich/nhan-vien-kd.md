# Hướng dẫn cho Nhân viên kinh doanh

[← Phân hệ Giao dịch](README.md)

Nhân viên KD lo đối tác mình phụ trách, báo giá, hợp đồng, và lô xuất của mình từ lúc tạo đến lúc hoàn tất bộ chứng từ. Phần hỏi hàng, báo giá bán, mẫu, chốt giá xem ở [Bán hàng](../ban-hang/nhan-vien-kd.md); lô mua và thu gom xem ở [Nguồn cung](../nguon-cung/nhan-vien-kd.md).

**Mục lục**

1. [Tạo đối tác, trình thẩm định](#1-tạo-đối-tác-trình-thẩm-định)
2. [Báo giá mua, so sánh báo giá](#2-báo-giá-mua-so-sánh-báo-giá)
3. [Soạn và trình ký hợp đồng](#3-soạn-và-trình-ký-hợp-đồng)
4. [Lập phụ lục, huỷ hợp đồng](#4-lập-phụ-lục-huỷ-hợp-đồng)
5. [Tạo lô xuất](#5-tạo-lô-xuất)
6. [Phân bổ hàng cho lô xuất](#6-phân-bổ-hàng-cho-lô-xuất)
7. [Giám định, booking, xếp tàu](#7-giám-định-booking-xếp-tàu)
8. [Chứng từ](#8-chứng-từ)
9. [Khiếu nại](#9-khiếu-nại)
10. [Mời nhà cung cấp vào cổng](#10-mời-nhà-cung-cấp-vào-cổng)

---

## 1. Tạo đối tác, trình thẩm định

1. Vào menu **Đối tác**. Ghi **Mã đối tác**, **Tên đầy đủ**, **Quốc gia (2 chữ)** (ví dụ VN, DE, US), **Mã số thuế / số đăng ký**, **Phân nhóm**, **Địa chỉ**, chọn **Vai** (nhà cung cấp, người mua, ngân hàng, hãng tàu, giám định, kho; chọn được nhiều).
2. Bấm **Tạo đối tác**. Bạn thành người phụ trách đối tác này.
3. Mở đối tác, phần **Tài liệu pháp lý và chứng nhận**: ghi **Loại tài liệu**, **Số**, **Nơi cấp**, **Ngày cấp**, **Ngày hết hạn**, **Phạm vi**, bấm **Thêm tài liệu**. Thêm **Người liên hệ**.
4. Phần **Thẩm định**: chọn **Xếp hạng rủi ro**, ghi **Kết quả sàng lọc** (danh sách trừng phạt, người có ảnh hưởng chính trị, quốc gia rủi ro). Bấm **Trình thẩm định**.

![Nhân viên trình thẩm định](anh/06-trinh-tham-dinh.jpg)

Cần ít nhất một tài liệu còn hiệu lực mới trình được. Trưởng phòng KD duyệt (rủi ro cao thì Giám đốc, Phó Giám đốc). Sửa tên, quốc gia hoặc mã số thuế sau khi đạt thì phải thẩm định lại.

## 2. Báo giá mua, so sánh báo giá

1. Vào menu **Báo giá**, bấm **Báo giá mua mới**. Chọn nhà cung cấp, **Mặt hàng**, ghi **Số lượng**, **Đơn vị**, **Đơn giá**, **Tiền tệ**, **Incoterms**, cảng, **Hiệu lực đến hết ngày**, **Phí trọn gói (%)**, thanh toán, chứng nhận, quy cách. Bấm **Tạo báo giá**.
2. Xem **So sánh báo giá mua**: mọi báo giá mua còn hiệu lực của một mặt hàng, quy về USD mỗi kg, rẻ nhất lên đầu.

![So sánh báo giá mua](anh/10-so-sanh-bao-gia-mua.jpg)

Báo giá đã gửi không sửa thẳng: bấm **Lập sửa đổi**. Báo giá quá ngày hiệu lực không gửi, không chấp nhận được. Chấp nhận báo giá sinh hợp đồng nháp (xem [Bán hàng, mục 4](../ban-hang/nhan-vien-kd.md#4-người-mua-chấp-nhận-sinh-hợp-đồng)):

| Báo giá được chấp nhận | Hợp đồng sinh ra |
|---|---|
| Báo giá mua | Hợp đồng mua |
| Báo giá bán, mua đứt | Hợp đồng mua (từ báo giá mua nguồn, có tỷ lệ phí) và hợp đồng bán |
| Báo giá bán, môi giới | Hợp đồng mua bán trực tiếp và hợp đồng dịch vụ môi giới (có tỷ lệ phí) |

## 3. Soạn và trình ký hợp đồng

1. Mở hợp đồng nháp (menu **Hợp đồng**), hoặc tạo mới: chọn **Loại hợp đồng**, **Bên bán**, **Bên mua**, **Mặt hàng**, bấm **Tạo bản soạn**. Chỉ đối tác thẩm định đạt còn hạn mới hiện trong danh sách.
2. Bấm **Sửa điều khoản**: số lượng, đơn giá, dung sai, Incoterms, thanh toán, giao hàng, tỷ lệ phí trọn gói (hợp đồng mua và môi giới bắt buộc có).
3. Ô tỷ lệ phí hiện gợi ý (mức phổ biến, trung bình, thấp nhất, cao nhất từ các hợp đồng đã ký) và cảnh báo khi thấp hơn mức sàn.
4. Bấm **Trình ký**. Nội dung bị khoá.

![Soạn hợp đồng](anh/11-soan-hop-dong.jpg)

![Gợi ý tỷ lệ phí và cảnh báo dưới sàn](anh/17-goi-y-ty-le-phi.jpg)

Tỷ lệ dưới mức sàn vẫn trình ký được, nhưng hợp đồng chỉ ký được sau khi Ban Giám đốc bấm **Duyệt phí**. Bị trả lại thì xem lý do, sửa, trình lại.

Sau khi ký, hợp đồng có **mã xác minh**. Gửi mã này cho đối tác để họ tự kiểm ở trang **Xác minh**.

## 4. Lập phụ lục, huỷ hợp đồng

- Đổi điều khoản sau khi ký: bấm **Lập phụ lục**, ghi **Lý do lập phụ lục**. Phần mềm tạo phiên bản mới ở trạng thái soạn; bản đã ký cũ vẫn hiệu lực tới khi phụ lục được ký. Nếu tỷ lệ phí dưới sàn thì phải duyệt phí lại.
- Huỷ: hợp đồng chưa từng ký thì người soạn bấm **Huỷ hợp đồng**. Hợp đồng đã ký chỉ Ban Giám đốc huỷ được.

Mọi phiên bản và mọi việc đều hiện ở **Các phiên bản** và **Sổ cái của hợp đồng**.

## 5. Tạo lô xuất

1. Vào menu **Lô hàng**. Chọn **Hợp đồng đối ứng đã ký** (hợp đồng bán, hoặc hợp đồng mua bán trực tiếp), **Đợt giao** nếu hợp đồng chia nhiều đợt, **Thị trường đích**, **Ngày tàu chạy dự kiến (ETD)**, **Ngày đến dự kiến (ETA)**.
2. Bấm **Tạo lô xuất**. Lô ở bước **Đóng gói, phân bổ**; checklist chứng từ được sinh ngay.

**Bảng điều phối** cho thấy mọi lô theo bước và thị trường. Đèn đỏ: còn 3 ngày trở xuống đến cut-off mà chưa xếp tàu, hoặc giám định gần nhất không đạt. Đèn vàng: còn 7 ngày trở xuống.

![Bảng điều phối](anh/19-bang-dieu-phoi.jpg)

## 6. Phân bổ hàng cho lô xuất

Lô xuất lấy hàng từ các lô mua cùng mặt hàng, cùng loại giao dịch. Có hai đường:

- **Hàng đã nhận vào kho**: thủ kho lấy hàng bằng phiếu xuất kho (phân hệ Kho). Dòng phân bổ tự hiện, ghi "từ phiếu xuất kho PXK-…".
- **Hàng giao thẳng ra cảng**: ở phần **Hàng lấy từ các lô mua**, chọn **Lô mua còn hàng**, ghi **Khối lượng (kg)**, bấm **Thêm phân bổ**.

![Lô xuất đang đóng gói, phân bổ](anh/21-lo-xuat-dang-dong-goi.jpg)

Mỗi dòng chờ Trưởng phòng KD duyệt. Tổng phân bổ phải nằm trong dung sai hợp đồng. Lô môi giới gom nhiều nhà cung cấp: phần mềm đề xuất nhà cung cấp góp nhiều nhất làm nhà cung cấp chính.

Một lô mua chia cho từ hai lô xuất trở lên thì cần nhà cung cấp đồng ý: ghi số văn bản đồng ý ở trang lô mua.

## 7. Giám định, booking, xếp tàu

Đủ điều kiện thì trang lô hiện **Sang bước kế** và nút **Chuyển sang …**. Điều kiện từng bước:

| Sang bước | Cần có |
|---|---|
| Nhập kho | Có phân bổ, tổng trong dung sai, mọi dòng đã duyệt |
| Giám định | Lô mua bị chia đã có xác nhận đồng ý của nhà cung cấp |
| Đặt chỗ, đóng cont | Kết quả giám định gần nhất đạt |
| Đã xếp tàu | Có booking, mọi container có số chì, chứng từ bắt buộc trước xếp tàu đã duyệt, đã chốt đủ giá (giá trừ lùi), có mẫu trước xuất đạt (nếu hợp đồng yêu cầu) |
| Hoàn tất | Mọi chứng từ bắt buộc đã gửi người mua hoặc ngân hàng |

- **Giám định**: chọn **Kết quả**, ghi **Đơn vị giám định**, **Số chứng thư**, **Ghi chú** (chỉ tiêu không đạt, hướng xử lý), bấm **Ghi kết quả**.
- **Booking**: ghi **Hãng tàu hoặc forwarder**, **Số booking**, **Tàu, chuyến**, **Cut-off SI**, **Cut-off VGM**, **Cut-off hàng**, danh sách container (mỗi dòng: số container rồi số chì). Bấm **Lưu booking**.
- **Xếp tàu**: ghi **Số vận đơn**, **Ngày tàu chạy**, bấm **Ghi xếp tàu**. Phần mềm tự lập đề nghị thu phí cho từng lô mua.

![Lô xuất chờ xếp tàu](anh/20-lo-xuat-cho-xep-tau.jpg)

Huỷ lô xuất: mở **Huỷ lô xuất**, ghi **Lý do huỷ**, **Xác nhận huỷ**.

## 8. Chứng từ

Phần **Chứng từ** của lô xuất liệt kê chứng từ cần có, chia **Trước xếp tàu** và **Sau xếp tàu**, kèm bên làm, căn cứ, bắt buộc hay người mua yêu cầu. Lô môi giới tách chứng từ người xuất khẩu theo từng nhà cung cấp.

1. Bấm **Cập nhật** ở dòng chứng từ. Chọn **Tình trạng** (chưa có, đang xin, có bản nháp chờ duyệt, không áp dụng), ghi **Số chứng từ**, **Nơi cấp**, **Ngày cấp**, **Ngày hết hạn**, **Ghi chú**. Bấm **Lưu**.
2. Tải tệp scan (PDF, JPG, PNG, tối đa 25 MB). Nộp lại tạo phiên bản mới; bản cũ giữ nguyên.
3. Trưởng phòng KD duyệt. Bạn không tự duyệt chứng từ mình cập nhật. Bị trả lại thì xem lý do.
4. Gửi bộ chứng từ cho người mua hoặc ngân hàng xong, bấm **Đã gửi** ở từng dòng.

![Checklist chứng từ lô môi giới](anh/22-checklist-chung-tu.jpg)

![Tệp chứng từ và các phiên bản](anh/26-tep-va-phien-ban.jpg)

Chứng từ hết hạn trước ngày tàu chạy cũng chặn xếp tàu. Người mua xem được bản nháp trên cổng và góp ý; ý kiến hiện ngay ở dòng chứng từ.

## 9. Khiếu nại

Người mua tự mở khiếu nại trên cổng. Bạn cũng mở thay họ: ở phần **Khiếu nại sau giao hàng**, mở **Mở khiếu nại (thay mặt người mua)**, chọn **Loại**, ghi số tiền người mua yêu cầu, **Nội dung**, **Bằng chứng** (số biên bản, chứng thư giám định cảng đến…), bấm **Mở khiếu nại**. Khiếu nại mở được sau khi xếp tàu và trước khi quyết toán.

Trưởng phòng KD hoặc Ban Giám đốc kết luận và đóng khiếu nại.

## 10. Mời nhà cung cấp vào cổng

Mở đối tác (đã thẩm định đạt), phần **Tài khoản cổng đối tác**: ghi **Họ tên**, **Email**, chọn **Vai** là **Nhà cung cấp**, bấm **Mời vào cổng**. Phần mềm hiện mật khẩu tạm một lần; gửi riêng qua Zalo hoặc điện thoại. Người của nhà cung cấp phải đổi mật khẩu và cài đăng nhập 2 lớp ở lần đầu.

![Mời nhà cung cấp vào cổng](anh/35-moi-ncc-vao-cong.jpg)
