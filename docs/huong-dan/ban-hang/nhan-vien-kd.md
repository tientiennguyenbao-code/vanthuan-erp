# Hướng dẫn cho Nhân viên kinh doanh

[← Phân hệ Bán hàng và Người mua](README.md)

Nhân viên kinh doanh lo một đơn bán từ đầu đến cuối: ghi phiếu hỏi hàng, gửi mẫu, lập báo giá, soạn hợp đồng, tạo lô xuất theo đợt, chốt giá, và mời người mua vào cổng. Bạn thấy và sửa phiếu, báo giá, mẫu của mình.

**Mục lục**

1. [Ghi phiếu hỏi hàng](#1-ghi-phiếu-hỏi-hàng)
2. [Gửi mẫu chào hàng](#2-gửi-mẫu-chào-hàng)
3. [Lập báo giá bán](#3-lập-báo-giá-bán)
4. [Người mua chấp nhận: sinh hợp đồng](#4-người-mua-chấp-nhận-sinh-hợp-đồng)
5. [Đánh dấu thua, huỷ phiếu](#5-đánh-dấu-thua-huỷ-phiếu)
6. [Soạn hợp đồng bán: nhiều đợt, trả chậm, mẫu trước xuất, giá trừ lùi](#6-soạn-hợp-đồng-bán)
7. [Tạo lô xuất cho từng đợt](#7-tạo-lô-xuất-cho-từng-đợt)
8. [Mẫu trước xuất](#8-mẫu-trước-xuất)
9. [Chốt giá trừ lùi (cà phê)](#9-chốt-giá-trừ-lùi-cà-phê)
10. [Mời người mua vào cổng, xem ý kiến của họ](#10-mời-người-mua-vào-cổng-xem-ý-kiến-của-họ)

---

## 1. Ghi phiếu hỏi hàng

**Khi nào:** người mua gửi yêu cầu qua email, hội chợ, giới thiệu, trang web.

1. Vào menu **Hỏi hàng**, bấm **Phiếu hỏi hàng mới**.
2. Chọn **Người mua** (đối tác có vai người mua), **Mặt hàng**, **Nguồn**, **Ngày nhận**.
3. Ghi **Số lượng**, **Đơn vị**, **Tháng giao mong muốn**, **Incoterms**, **Cảng đến**, **Giá mục tiêu của người mua** và **Tiền tệ**, **Chứng nhận yêu cầu**, **Quy cách**, **Ghi chú**.
4. Bấm **Tạo phiếu**.

![Danh sách phiếu hỏi hàng](anh/01-danh-sach-hoi-hang.jpg)

Phiếu phải có báo giá trong 2 ngày làm việc (không tính thứ Bảy, Chủ nhật). Quá hạn thì phiếu bị đánh dấu đỏ. Đầu trang có số phiếu đang mở, số quá hạn, tỷ lệ thắng và các lý do thua.

## 2. Gửi mẫu chào hàng

1. Mở phiếu hỏi hàng, bấm **Gửi mẫu chào hàng**.
2. Ghi **Khối lượng mẫu (g)**, **Mô tả mẫu**, bấm **Tạo mẫu**.
3. Khi gửi đi: ở dòng mẫu, bấm **Ghi đã gửi**, ghi **Hãng chuyển phát**, **Số vận đơn**, **Ngày gửi**.
4. Khi người mua trả lời: bấm **Ghi kết quả**, chọn **Kết quả** (đạt hay không đạt), **Ngày có kết quả**, **Điểm thử nếm (thang 100)** nếu là cà phê, **Nhận xét của người mua** (bắt buộc khi không đạt).

![Phiếu hỏi hàng và mẫu](anh/02-phieu-hoi-hang-va-mau.jpg)

![Ghi kết quả mẫu](anh/04-mau-ghi-ket-qua.jpg)

## 3. Lập báo giá bán

1. Mở phiếu hỏi hàng, bấm **Lập báo giá bán từ phiếu**. Form báo giá điền sẵn người mua, mặt hàng, số lượng, cảng, tháng giao từ phiếu. (Không có phiếu thì vào menu **Báo giá**, bấm **Báo giá bán mới**.)
2. Chọn **Báo giá mua làm nguồn** để phần mềm tính giá vốn và biên.
3. Ghi **Đơn giá**, **Tiền tệ** (và tỷ giá nếu không phải USD), **Incoterms**, **Cảng đi**, **Cảng đến**, **Hiệu lực đến hết ngày**, **Phí trọn gói (%)**, **Tháng giao dự kiến**, **Thời gian giao**, **Thanh toán**, **Chứng nhận**, **Quy cách**.
4. Bấm **Tạo báo giá**.

![Báo giá bán lập từ phiếu hỏi hàng](anh/03-bao-gia-tu-phieu.jpg)

5. Mở báo giá, phần **Chi phí ngoài giá hàng**: phần mềm gợi ý các khoản theo Incoterms; bấm **Thêm dòng** để thêm. Xem ô **Biên dự kiến (USD)**.
6. Gửi cho người mua xong, bấm **Đánh dấu đã gửi**.

![Báo giá bán và biên dự kiến](anh/08-bao-gia-ban-bien-du-kien.jpg)

Phiếu hỏi hàng tự chuyển sang **Đang báo giá**. Báo giá cà phê sang EU hiện số hàng đủ EUDR còn trống và cảnh báo nếu chào vượt.

Người mua mặc cả: bấm **Lập sửa đổi** để ra bản báo giá mới; bản cũ vẫn giữ để đối chiếu.

## 4. Người mua chấp nhận: sinh hợp đồng

1. Mở báo giá đã gửi, bấm **Đối tác chấp nhận**.
2. Chọn **Loại giao dịch** (mua đứt bán lại hay môi giới).
3. Bấm **Xác nhận và sinh hợp đồng**. Phần mềm tạo hợp đồng nháp, hiện ở phần **Hợp đồng sinh ra**.

![Chấp nhận báo giá, sinh hợp đồng](anh/09-chap-nhan-sinh-hop-dong.jpg)

Nhà cung cấp và người mua phải đã thẩm định đạt thì mới sinh được hợp đồng. Phiếu hỏi hàng gốc tự chuyển sang **Thắng**.

![Phiếu hỏi hàng đã thắng](anh/05-phieu-thang.jpg)

Người mua từ chối thì bấm **Đối tác từ chối**.

## 5. Đánh dấu thua, huỷ phiếu

- Người mua không mua: mở phiếu, bấm **Đánh dấu thua**, chọn **Lý do thua** (giá, chất lượng, thời gian giao, thiếu chứng nhận, người mua không phản hồi, khác), ghi chú, bấm **Lưu**. Lý do thua được cộng vào báo cáo để Ban Giám đốc biết vì sao mất đơn.
- Phiếu ghi nhầm, chưa có báo giá: bấm **Huỷ phiếu**, ghi **Lý do huỷ**.

## 6. Soạn hợp đồng bán

Mở hợp đồng nháp (menu **Hợp đồng**). Ngoài các điều khoản thường, hợp đồng bán có bốn lựa chọn:

**Giao nhiều đợt (mỗi đợt một lô xuất).** Đánh dấu ô này, rồi ghi **Đợt 1: tháng giao**, **Số lượng** cho từng đợt. Bấm **Thêm đợt** (tối đa 24) hoặc **Bỏ đợt**. Tổng các đợt phải bằng số lượng hợp đồng và tháng tăng dần, nếu không thì không trình ký được.

![Soạn hợp đồng giao nhiều đợt](anh/10-soan-hop-dong-nhieu-dot.jpg)

**Bán trả chậm.** Chỉ hợp đồng bán mua đứt. Ghi **Người mua trả sau ngày tàu chạy (ngày)**. Cần hạn mức nợ Giám đốc đã duyệt; nếu không, phần mềm chặn trình ký và nói rõ lý do.

![Hợp đồng trả chậm bị chặn](anh/17-chan-hop-dong-tra-cham.jpg)

**Người mua phải duyệt mẫu trước xuất.** Lô xuất phải có một mẫu trước xuất "đạt" mới được xếp tàu.

**Giá trừ lùi theo sàn kỳ hạn** (chỉ cà phê, tính bằng USD/tấn). Chọn sàn (ICE London hoặc ICE New York), **Kỳ hạn tham chiếu**, **Chênh lệch (USD/tấn, âm là trừ)**. Đơn giá trong hợp đồng là giá tạm.

Soạn xong thì trình ký như mọi hợp đồng. Trang hợp đồng đã ký có phần **Thực hiện hợp đồng**: đã giao bao nhiêu trên tổng, còn bao nhiêu, được giao trong khoảng nào (theo dung sai), và tiến độ từng đợt.

![Tiến độ giao từng đợt](anh/11-hop-dong-tien-do-giao.jpg)

## 7. Tạo lô xuất cho từng đợt

1. Vào menu **Lô hàng**, phần tạo lô xuất.
2. Chọn **Hợp đồng đối ứng đã ký**. Nếu hợp đồng chia nhiều đợt, chọn **Đợt giao**.
3. Chọn **Thị trường đích**, ghi **Ngày tàu chạy dự kiến (ETD)**, **Ngày đến dự kiến (ETA)**.
4. Bấm **Tạo lô xuất**.

![Tạo lô xuất, chọn đợt](anh/12-tao-lo-xuat-chon-dot.jpg)

Mỗi đợt một lô xuất. Dung sai của hợp đồng áp cho từng lô theo khối lượng đợt.

## 8. Mẫu trước xuất

1. Vào menu **Mẫu hàng**, bấm **Mẫu trước xuất hoặc đối chứng**.
2. Chọn **Loại** (trước xuất), **Người mua**, **Mặt hàng**, **Lô xuất** (đúng người mua và mặt hàng), ghi **Khối lượng (g)**, **Mô tả**. Bấm **Tạo mẫu**.
3. Ghi đã gửi, ghi kết quả như mẫu chào hàng.

Mẫu **Đối chứng**: Vạn Thuận giữ lại, gắn lô xuất hoặc lô mua, ghi **Lưu đến ngày**.

## 9. Chốt giá trừ lùi (cà phê)

Mở lô xuất, phần **Bán hàng: đợt giao, mẫu, chốt giá**.

1. Khi người mua yêu cầu chốt, ghi **Ngày chốt**, **Khối lượng (kg)**, **Giá sàn** (London: USD/tấn; New York: US cent/lb, phần mềm tự quy ra USD/tấn), **Ai yêu cầu chốt**, **Ghi chú**.
2. Bấm **Ghi lần chốt**. Giá chốt = giá sàn + chênh lệch trong hợp đồng.
3. Có thể chốt nhiều lần cho tới đủ khối lượng. Giá trị lô dùng giá bình quân gia quyền các lần chốt.

![Lô xuất: chốt giá và mẫu trước xuất](anh/13-lo-xuat-chot-gia-mau.jpg)

Không chốt vượt khối lượng lô cộng dung sai. Chốt nhầm: bấm huỷ ở dòng đó, ghi **Lý do huỷ lần chốt**, **Xác nhận huỷ**. Mỗi lần chốt và huỷ được ghi lên sổ cái hợp đồng.

Chưa chốt đủ thì lô không xếp tàu được. Còn dưới 10 ngày tới ETD mà chưa chốt hết thì phần mềm cảnh báo.

## 10. Mời người mua vào cổng, xem ý kiến của họ

1. Vào menu **Đối tác**, mở người mua (phải đã thẩm định đạt).
2. Phần **Tài khoản cổng đối tác**: ghi **Họ tên**, **Email**, chọn **Vai** là **Người mua**, bấm **Mời vào cổng**.
3. Phần mềm hiện mật khẩu tạm một lần. Gửi riêng cho người đó (email riêng, WhatsApp). Họ đổi mật khẩu ở lần đăng nhập đầu.

![Mời người mua vào cổng](anh/23-moi-nguoi-mua-vao-cong.jpg)

Người mua xem được bản nháp chứng từ và bấm đồng ý hoặc yêu cầu sửa. Ý kiến mới nhất hiện ngay trong danh mục chứng từ của lô và trong nhật ký lô. Ý kiến không tự đổi trạng thái chứng từ: bạn sửa rồi cập nhật bản mới.

![Nhân viên thấy ý kiến của người mua](anh/22-nhan-vien-thay-y-kien-nguoi-mua.jpg)

Người mua cũng tự mở khiếu nại cho lô đã xếp tàu. Khiếu nại hiện ở trang lô xuất.
