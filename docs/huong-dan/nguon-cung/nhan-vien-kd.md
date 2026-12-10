# Hướng dẫn cho Nhân viên kinh doanh

[← Phân hệ Nguồn cung và Thu mua](README.md)

Nhân viên kinh doanh tạo lô mua từ hợp đồng mua đã ký, theo dõi hàng thu gom, xem kế hoạch thu mua để chào hàng, và lo truy xuất, gói EUDR cho lô xuất của mình.

**Mục lục**

1. [Tạo lô mua](#1-tạo-lô-mua)
2. [Theo dõi thu gom](#2-theo-dõi-thu-gom)
3. [Xác nhận nhà cung cấp đồng ý chia lô](#3-xác-nhận-nhà-cung-cấp-đồng-ý-chia-lô)
4. [Huỷ lô mua](#4-huỷ-lô-mua)
5. [Kế hoạch thu mua](#5-kế-hoạch-thu-mua)
6. [Chào cà phê đi EU](#6-chào-cà-phê-đi-eu)
7. [Truy xuất nguồn gốc lô xuất](#7-truy-xuất-nguồn-gốc-lô-xuất)
8. [Chốt gói dữ liệu EUDR](#8-chốt-gói-dữ-liệu-eudr)

---

## 1. Tạo lô mua

**Khi nào:** hợp đồng mua (hoặc hợp đồng môi giới) với nhà cung cấp đã ký xong.

1. Vào menu **Lô mua**.
2. Chọn **Hợp đồng đã ký với nhà cung cấp**. Bạn chỉ thấy hợp đồng do mình phụ trách; Trưởng phòng KD thấy tất cả.
3. Ghi thêm nếu có: **Mã số vùng trồng**, **Mã cơ sở đóng gói**, **Ngày thu hoạch**, **Chứng nhận đi kèm**.
4. Bấm **Tạo lô mua**. Lô có mã dạng `LM-2026-0001`, trạng thái **Đang thu gom**.

## 2. Theo dõi thu gom

Mở lô mua để xem:

- **Nguồn hàng**: nhà cung cấp, mặt hàng, vùng trồng, ngày thu hoạch.
- **Khối lượng**: đã thu gom, đã nhận vào kho (bấm số để sang trang kho), đã phân bổ cho lô xuất.
- **Phiếu thu gom theo hộ và thửa** và nhãn EUDR của lô (cà phê).
- **Phân bổ sang lô xuất**, **Nhật ký lô**.

![Trang lô mua](anh/25-trang-lo-mua.jpg)

Phiếu thu gom do nhân viên thu mua, nhà cung cấp (trên cổng) hoặc bạn (người phụ trách lô) ghi. Cách ghi xem [Nhân viên thu mua, mục 7](nhan-vien-thu-mua.md#7-ghi-phiếu-thu-gom).

**Ghi tay** (phần **Ghi thu gom**: **Khối lượng (kg)**, **Nơi nhận hàng**, **Ghi chú**, nút **Ghi thu gom**) chỉ dùng khi không có số theo hộ, thửa. Với cà phê, hàng ghi tay là hàng không đủ EUDR và cả lô không đi EU được.

Hàng vào kho, sơ chế, xuất kho do thủ kho ghi ở phân hệ Kho, không ghi trên lô mua.

## 3. Xác nhận nhà cung cấp đồng ý chia lô

Khi một lô mua bị chia cho từ hai lô xuất (hai người mua) trở lên, cần nhà cung cấp đồng ý.

1. Lấy văn bản đồng ý của nhà cung cấp.
2. Trên trang lô mua, ghi **Số hoặc tên văn bản đồng ý**, bấm **Ghi xác nhận**.

Xác nhận áp cho cách chia đang có. Nếu sau này chia lại, phải xin xác nhận mới.

## 4. Huỷ lô mua

Cuối trang lô mua, mở **Huỷ lô mua**, ghi **Lý do huỷ**, bấm **Xác nhận huỷ**.

## 5. Kế hoạch thu mua

Vào menu **Kế hoạch thu mua**, chọn **Ngành**. Bảng 12 tháng cho thấy:

- **Cung**: hàng đang có (lô mua chưa huỷ, đã thu gom trừ hao hụt và phần đã phân bổ) tính vào tháng đầu, cộng sản lượng ước tính của các thửa theo tháng thu hoạch.
- **Cầu**: báo giá bán đã gửi còn hiệu lực và hợp đồng bán chưa giao, theo tháng giao.
- **Còn lại**: cung trừ cầu. Với cà phê có thêm cột hàng đủ EUDR còn trống cho EU.

Phần **Cầu chi tiết** và **Nguồn ước tính theo nhà cung cấp** cho biết số liệu đến từ đâu.

![Kế hoạch thu mua](anh/14-ke-hoach-thu-mua.jpg)

Tháng nào cầu vượt cung là tháng cần đi mua thêm, hoặc nên chào giao muộn hơn.

## 6. Chào cà phê đi EU

Khi soạn báo giá bán cà phê cho người mua ở EU, ghi **tháng giao dự kiến**. Phần mềm hiện số hàng đủ EUDR còn trống và cảnh báo nếu chào vượt. Chỉ cảnh báo, không chặn; nhưng nên hỏi bộ phận thu mua trước khi gửi.

![Báo giá đi EU cảnh báo thiếu hàng đủ EUDR](anh/17-bao-gia-eu-canh-bao-eudr.jpg)

## 7. Truy xuất nguồn gốc lô xuất

Mở lô xuất (menu **Lô hàng**), phần **Truy xuất nguồn gốc**. Phần mềm lần từ lô xuất → lô mua → phiếu thu gom → thửa, ao hoặc chuyến tàu, và kiểm theo ngành, thị trường:

| Ngành | EU | Mỹ | Trung Quốc |
|---|---|---|---|
| Cà phê | Truy tới thửa, đủ EUDR | Mã FDA của cơ sở | Mã GACC |
| Gia vị | Truy tới thửa, nhật ký thuốc và thời gian cách ly | Mã FDA | Mã GACC, mã số vùng trồng |
| Thủy sản | Truy tới ao, mã cơ sở nuôi, danh sách EU, chống IUU (hàng khai thác) | Mã FDA, SIMP | Mã GACC, mã cơ sở nuôi |

Mục nào thiếu thì màn hình ghi rõ thiếu gì. Các điểm về quy định nước nhập (trừ truy nguồn và EUDR) còn ghi "quy định cần xác minh".

![Truy xuất tiêu đi EU](anh/20-truy-xuat-tieu-di-eu.jpg)

Mã FDA, GACC, danh sách EU của kho, xưởng do Trưởng phòng KD ghi ở **Danh mục** → **Kho và xưởng sơ chế**.

## 8. Chốt gói dữ liệu EUDR

Chỉ có ở lô xuất đi EU. Mở lô xuất, phần **Gói dữ liệu EUDR**:

1. Xem trước: khối lượng lô, các lô mua, từng thửa (mã hộ, mã vùng, diện tích, khối lượng, ngày thu hoạch, kết quả kiểm tra rừng).
2. Mọi thứ đủ thì bấm **Chốt gói EUDR**. Phần mềm lưu một bản không sửa được và ghi dấu lên sổ cái hợp đồng.
3. Ở **Các bản đã chốt**, bấm **Tải GeoJSON** để gửi người nhập khẩu nộp tờ khai thẩm định (DDS).

![Gói EUDR của lô xuất](anh/13-goi-eudr-lo-xuat.jpg)

Nếu dữ liệu đổi sau khi chốt (thêm phân bổ, đổi thửa), màn hình báo "Dữ liệu đã đổi so với bản chốt gần nhất". Chốt bản mới trước khi gửi.
