# Hướng dẫn cho Nhân viên thu mua

[← Phân hệ Nguồn cung và Thu mua](README.md)

Nhân viên thu mua lập hồ sơ nguồn hàng (vùng, hộ, thửa) của mọi nhà cung cấp, ghi phiếu thu gom, ghi kết quả kiểm tra rừng và gửi mã số vùng để người khác duyệt. Nhiều việc nhà cung cấp cũng tự làm trên cổng; khi đó bạn kiểm lại và bổ sung.

**Mục lục**

1. [Mở hồ sơ nguồn cung](#1-mở-hồ-sơ-nguồn-cung)
2. [Thêm vùng](#2-thêm-vùng)
3. [Thêm nông hộ](#3-thêm-nông-hộ)
4. [Thêm thửa, ao](#4-thêm-thửa-ao)
5. [Ghi kết quả kiểm tra rừng (cà phê)](#5-ghi-kết-quả-kiểm-tra-rừng-cà-phê)
6. [Gửi mã số vùng, mã cơ sở nuôi](#6-gửi-mã-số-vùng-mã-cơ-sở-nuôi)
7. [Ghi phiếu thu gom](#7-ghi-phiếu-thu-gom)
8. [Sản lượng ước tính](#8-sản-lượng-ước-tính)
9. [Nhật ký thuốc BVTV (gia vị)](#9-nhật-ký-thuốc-bvtv-gia-vị)
10. [Tàu cá, chuyến khai thác (thủy sản khai thác)](#10-tàu-cá-chuyến-khai-thác-thủy-sản-khai-thác)
11. [Tải GeoJSON](#11-tải-geojson)

---

## 1. Mở hồ sơ nguồn cung

1. Vào menu **Nguồn cung**. Bảng liệt kê nhà cung cấp, trạng thái thẩm định, số vùng, hộ, thửa, diện tích.
2. Bấm tên nhà cung cấp để mở hồ sơ.

![Danh sách nguồn cung](anh/01-danh-sach-nguon-cung.jpg)

Hồ sơ có các phần: **Vị trí các thửa** (hình vẽ, bấm vào thửa để xem chi tiết; màu cam là thửa có cảnh báo), **Vùng trồng và vùng nuôi**, **Nông hộ**, **Thửa và ao**, kiểm tra rừng, tàu cá, nhật ký thuốc, sản lượng ước tính.

![Hồ sơ nguồn cung](anh/02-ho-so-nguon-cung.jpg)

Nhà cung cấp phải đạt thẩm định thì mới thêm được vùng, hộ, thửa.

## 2. Thêm vùng

1. Ở phần **Vùng trồng và vùng nuôi**, mở **Thêm vùng**.
2. Ghi **Tên vùng**, chọn **Loại** (vùng trồng hay vùng nuôi), **Ngành**, ghi **Xã**, **Huyện**, **Tỉnh**.
3. Nếu vùng đã có mã do nhà nước cấp, ghi **Mã số vùng trồng / cơ sở nuôi** và **Nơi cấp mã**. Mã này chưa có hiệu lực ngay: nó thành một lần gửi chờ đối chiếu (xem [mục 6](#6-gửi-mã-số-vùng-mã-cơ-sở-nuôi)).
4. Bấm **Tạo vùng**.

## 3. Thêm nông hộ

1. Ở phần **Nông hộ**, mở **Thêm nông hộ**.
2. Ghi **Họ tên chủ hộ**, **Số CCCD**, **Điện thoại**, **Ngày hộ ký đồng ý cho xử lý dữ liệu** (bắt buộc; giữ bản giấy ở hồ sơ).
3. Bấm **Thêm hộ**.

Bảng hộ chỉ hiện 4 số cuối CCCD. Cần xem đủ thì bấm **Xem đủ (ghi nhật ký)**; mỗi lần xem được ghi vào nhật ký. Cùng một nhà cung cấp mà trùng số CCCD thì phần mềm chặn và báo mã hộ đã có.

Hộ ghi sai: bấm **Huỷ**, ghi lý do. Không xoá được.

## 4. Thêm thửa, ao

Cách dễ nhất là nhờ nhà cung cấp đứng tại thửa và đánh dấu bằng điện thoại trên cổng (xem [Hướng dẫn cho nhà cung cấp](nha-cung-cap.md#đánh-dấu-thửa-bằng-điện-thoại)). Bạn cũng có thể tự thêm:

**Từng thửa:**

1. Ở phần **Thửa và ao**, mở **Thêm thửa bằng tọa độ**.
2. Chọn **Hộ**, **Vùng**, ghi **Cây trồng / loài nuôi**, **Năm trồng**.
3. Thửa từ 4 ha trở xuống: ghi **Vĩ độ** (ví dụ 12.71), **Kinh độ** (ví dụ 108.31), **Diện tích khai (ha)**.
4. Thửa trên 4 ha: dán ranh giới vào ô **Hoặc dán ranh giới (GeoJSON Polygon)**. Phần mềm tự tính diện tích.
5. Bấm **Thêm thửa**.

**Nhiều thửa từ tệp:**

1. Mở **Nhập nhiều thửa từ tệp GeoJSON**.
2. Chọn **Vùng**, **Cây trồng / loài nuôi**, chọn tệp (xuất từ ứng dụng đo đạc). Mỗi thửa trong tệp cần thuộc tính `maHo` là mã hộ trong phần mềm (ví dụ `HTX01-H001`), có thể thêm `dienTichHa`.
3. Có một thửa sai thì không thửa nào được nhập; phần mềm hiện đủ lý do để sửa tệp.

**Phần mềm kiểm gì:**

| Phần mềm | Khi |
|---|---|
| Từ chối | Thửa trên 4 ha không có ranh giới; ranh giới tự cắt nhau; điểm nằm ngoài Việt Nam (thường do đảo kinh độ, vĩ độ) |
| Cảnh báo, vẫn lưu | Thửa chồng lên thửa khác (của bất kỳ nhà cung cấp nào); diện tích đo lệch quá 20% so với diện tích khai |

Thửa có cảnh báo không cho hàng đủ EUDR. Kiểm lại ngoài thực địa, rồi huỷ thửa sai (nút **Huỷ**, ghi lý do) và thêm lại.

## 5. Ghi kết quả kiểm tra rừng (cà phê)

Mỗi thửa cà phê phải được đối chiếu với bản đồ rừng năm 2020: thửa không được là rừng bị chặt hoặc suy thoái sau 31/12/2020.

1. Trong hồ sơ nguồn cung, mở **Ghi kết quả kiểm tra rừng (… thửa chưa kiểm)**.
2. Đánh dấu một hoặc nhiều thửa đã kiểm.
3. Chọn **Cách kiểm**: bản đồ rừng 2020 của EU (JRC), Global Forest Watch, khảo sát thực địa, hoặc cách khác.
4. Chọn **Kết quả** và ghi **Căn cứ** (ví dụ "Lớp JRC GFC2020 tra ngày 26/11/2026, ảnh chụp lưu ở hồ sơ vùng").
5. Bấm **Ghi kết quả (… thửa)**.

![Ghi kết quả kiểm tra rừng](anh/11-ghi-kiem-tra-rung.jpg)

Kết quả ở trạng thái **Chờ duyệt** cho tới khi Trưởng phòng KD hoặc Ban Giám đốc duyệt. Bạn không tự duyệt kết quả mình ghi. Bị trả lại thì xem ghi chú và kiểm lại. Thửa đo lại tọa độ thì kết quả cũ hết hiệu lực, phải kiểm lại.

## 6. Gửi mã số vùng, mã cơ sở nuôi

Hàng đi Trung Quốc cần mã số vùng trồng; thủy sản nuôi cần mã cơ sở nuôi. Mã chỉ có hiệu lực sau khi người thứ hai đối chiếu với giấy chứng nhận.

1. Trong hồ sơ nguồn cung, phần **Mã số vùng trồng / mã cơ sở nuôi**.
2. Chọn **Vùng**, ghi **Mã số trên giấy**, **Nơi cấp**, **Ngày cấp**, **Hiệu lực đến** (để trống nếu giấy không ghi), **Phạm vi trên giấy**.
3. Chọn **Bản scan giấy chứng nhận** (PDF, JPG, PNG).
4. Bấm **Gửi mã**.

Trưởng phòng KD, Giám đốc hoặc Phó Giám đốc mở bản scan, so rồi duyệt. Gửi mã mới cho cùng vùng thì lần gửi cũ chuyển "Đã thay". Truy xuất lô xuất chỉ tính mã còn hạn vào ngày xem.

## 7. Ghi phiếu thu gom

**Khi nào:** mỗi lần cân hàng của một hộ, từ một thửa, giao vào một lô mua. Lô mua do nhân viên KD tạo từ hợp đồng mua đã ký.

1. Vào menu **Lô mua**, mở lô đang thu gom.
2. Phần **Phiếu thu gom theo hộ và thửa**, khung **Ghi phiếu mới**:
   - **Hộ**, **Thửa** (ô thửa hiện diện tích và số kg còn được thu trong trần 12 tháng).
   - **Ngày thu hoạch**, **Khối lượng cân (kg)**, **Độ ẩm (%)**, **Số phiếu cân**.
3. Bấm **Ghi phiếu**.

![Phiếu thu gom bị chặn vì vượt trần sản lượng của thửa](anh/06-phieu-thu-gom-vuot-tran.jpg)

Phần mềm từ chối phiếu khi:

- Vượt trần 12 tháng của thửa. Kiểm lại số cân, diện tích, hoặc nhờ Ban Giám đốc xem lại năng suất của vùng.
- Lô cà phê đủ EUDR mà thửa chưa đủ EUDR, hoặc ngược lại. Phiếu đầu tiên định nhãn cho cả lô.

Phiếu gia vị ghi ngày thu hoạch còn trong thời gian cách ly của một lần phun thuốc thì phần mềm ghi lưu ý (không chặn); lưu ý hiện ở truy xuất lô xuất.

Phiếu sai: bấm **Huỷ**, ghi lý do, khi lô còn đang thu gom. Khối lượng được trừ lại. Phiếu đã có hàng nhận vào kho hoặc đã phân bổ thì không huỷ được.

![Lô mua cà phê không đủ EUDR](anh/07-lo-mua-khong-du-eudr.jpg)

## 8. Sản lượng ước tính

Số kg dự kiến thu hoạch của từng thửa theo tháng, dùng cho kế hoạch thu mua. Nhà cung cấp khai trên cổng; bạn chỉnh ở hồ sơ nguồn cung.

1. Trong hồ sơ nguồn cung, phần **Sản lượng ước tính 12 tháng tới**.
2. Chọn **Thửa**, **Tháng thu hoạch**, ghi **Khối lượng dự kiến (kg)**. Bấm **Lưu ước tính**.

Chỉ khai từ tháng này đến 24 tháng tới. Tổng 12 tháng liên tiếp không vượt trần của thửa. Ghi 0 kg là xoá. Mỗi lần đổi đều ghi nhật ký kèm số cũ.

![Ước tính theo thửa](anh/15-uoc-tinh-theo-thua.jpg)

## 9. Nhật ký thuốc BVTV (gia vị)

1. Trong hồ sơ nguồn cung, phần **Nhật ký dùng thuốc BVTV (gia vị)**.
2. Chọn **Thửa**, ghi **Ngày phun**, **Tên thuốc**, **Hoạt chất**, **Thời gian cách ly (ngày)**, **Liều lượng**.
3. Bấm **Ghi nhật ký**. Dòng sai thì **Huỷ**.

Không ghi được ngày tương lai.

## 10. Tàu cá, chuyến khai thác (thủy sản khai thác)

Chỉ dùng cho thủy sản đánh bắt tự nhiên. Hàng nuôi ghi theo ao.

1. Trong hồ sơ nguồn cung, phần **Tàu**: ghi **Số đăng ký tàu**, **Tên tàu**, **Chủ tàu**, **Chiều dài (m)**, **Nghề khai thác**, **Số giấy phép khai thác**, **Giấy phép đến**, có thiết bị giám sát hành trình hay không. Bấm **Ghi tàu**. Giấy phép đã hết hạn thì không ghi được.
2. Phần **Chuyến khai thác**: chọn **Tàu**, ghi **Ngày đi**, **Ngày cập cảng**, **Cảng cá**, **Vùng khai thác**, **Loài**, **Sản lượng (kg)**, **Số giấy chứng nhận khai thác**, **Nơi cấp giấy**, **Ngày cấp giấy**. Bấm **Ghi chuyến**.
3. Khi ghi phiếu thu gom cho lô mua thủy sản, chọn **Chuyến khai thác** thay cho hộ và thửa. Tổng các phiếu không vượt sản lượng chuyến.

![Tàu và chuyến khai thác](anh/23-tau-va-chuyen-khai-thac.jpg)

Phần mềm ghi lưu ý khi chuyến còn thiếu điều kiện chống khai thác bất hợp pháp (IUU): chưa có giấy khai thác, giấy phép tàu hết hạn vào ngày cập cảng, hoặc tàu từ 15 m trở lên không có giám sát hành trình.

![Phiếu thu gom theo chuyến](anh/24-phieu-thu-gom-theo-chuyen.jpg)

## 11. Tải GeoJSON

Ở phần **Vị trí các thửa**, bấm **Tải GeoJSON (hồ sơ EUDR)** để tải tọa độ mọi thửa của nhà cung cấp. Tệp có quốc gia, nơi sản xuất, diện tích từng thửa, không có tên hay CCCD của hộ.
