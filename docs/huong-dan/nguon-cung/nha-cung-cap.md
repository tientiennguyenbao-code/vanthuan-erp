# Hướng dẫn cho nhà cung cấp, hợp tác xã

[← Phân hệ Nguồn cung và Thu mua](README.md)

Trang này dành cho người của nhà cung cấp, hợp tác xã bán hàng cho Vạn Thuận. Quý công ty tự ghi trên cổng: vị trí thửa, phiếu thu gom, sản lượng dự kiến, nhật ký thuốc, mã số vùng, tàu cá. Cổng chỉ hiện dữ liệu của quý công ty.

Người mua ở EU cần tọa độ thửa để nhận cà phê từ 30/12/2026. Ghi đủ, đúng giúp hàng của quý công ty bán được sang EU.

## Đăng nhập

1. Nhân viên Vạn Thuận tạo tài khoản theo email và gửi riêng (Zalo hoặc điện thoại) một mật khẩu tạm.
2. Mở địa chỉ phần mềm, đăng nhập bằng email và mật khẩu tạm, đặt mật khẩu mới.
3. Các mục của quý công ty nằm trên đầu trang: **Vùng trồng**, **Thu gom**, **Sản lượng dự kiến**, **Nhật ký thuốc**, **Mã số vùng**, **Tàu cá**, cùng **Lô hàng của tôi** (chứng từ) và **Kho của tôi** (nếu có kho).

Tài khoản không dùng 90 ngày thì tự khoá.

## Đánh dấu thửa bằng điện thoại

Mở mục **Vùng trồng** trên điện thoại, mang ra thửa.

1. Ở **Đánh dấu một thửa**, chọn **Hộ**. Hộ mới thì ghi **Họ tên chủ hộ**, **Số CCCD**, **Điện thoại**, **Xã**, **Huyện**, **Tỉnh**, **Ngày hộ ký giấy đồng ý cho xử lý dữ liệu**, bấm **Lưu hộ**.
2. Chọn **Vùng**, ghi **Cây trồng / loài nuôi**.
3. Chọn **Cách đánh dấu**:
   - **Thửa từ 4 ha trở xuống**: đứng ở khoảng giữa thửa, ngoài trời, bấm **Lấy vị trí giữa thửa**; ghi **Diện tích thửa (ha)**.
   - **Thửa trên 4 ha**: đi quanh ranh giới thửa theo một chiều. Đến mỗi góc, bấm **Ghi góc này**. Ghi nhầm thì bấm **Bỏ góc vừa ghi**.
4. Bấm **Lưu thửa**.

<img src="anh/03-dien-thoai-lay-diem.jpg" alt="Lấy điểm giữa thửa" width="280"> <img src="anh/04-dien-thoai-di-quanh-ranh-gioi.jpg" alt="Đi quanh ranh giới" width="280">

Mất sóng thì thửa được giữ trong điện thoại và tự gửi khi có mạng lại. Điện thoại cần cho phép trình duyệt lấy vị trí.

Phần **Các thửa đã đánh dấu** liệt kê thửa đã lưu; bấm **Tải tệp GeoJSON các thửa** để lấy tệp tọa độ.

<img src="anh/05-dien-thoai-da-luu.jpg" alt="Các thửa đã đánh dấu" width="280">

## Ghi phiếu thu gom

Mỗi lần cân hàng của một hộ, ghi một phiếu: hộ nào, thửa nào, bao nhiêu kg.

1. Mở mục **Thu gom**. Danh sách các lô mua Vạn Thuận đã lập theo hợp đồng với quý công ty.
2. Bấm vào lô. Chọn **Hộ**, **Thửa**, ghi **Ngày thu hoạch**, **Khối lượng cân (kg)**, **Độ ẩm (%)**, **Số phiếu cân**.
3. Bấm **Ghi phiếu**.

<img src="anh/09-cong-thu-gom-danh-sach.jpg" alt="Danh sách lô thu gom" width="280"> <img src="anh/10-cong-ghi-phieu.jpg" alt="Ghi phiếu thu gom" width="280">

Phần mềm từ chối phiếu khi thửa vượt sản lượng tối đa trong 12 tháng. Với cà phê, chỉ hàng từ thửa đủ điều kiện EUDR mới vào được lô đủ EUDR.

Thủy sản khai thác: chọn **Chuyến khai thác** thay cho hộ, thửa.

## Khai sản lượng dự kiến

Mở mục **Sản lượng dự kiến**. Chọn **Thửa**, **Tháng thu hoạch**, ghi **Khối lượng dự kiến (kg)**, bấm **Lưu ước tính**. Ghi 0 là xoá. Khai được tới 24 tháng tới; tổng 12 tháng liên tiếp không vượt sản lượng tối đa của thửa.

Vạn Thuận dùng số này để lên kế hoạch mua và chào bán.

![Khai sản lượng dự kiến](anh/16-cong-san-luong-du-kien.jpg)

## Nhật ký thuốc BVTV (gia vị)

Mở mục **Nhật ký thuốc**. Chọn **Thửa**, ghi **Ngày phun**, **Tên thuốc**, **Hoạt chất**, **Thời gian cách ly (ngày)**, **Liều lượng**, bấm **Ghi nhật ký**. Dòng sai bấm **Huỷ** (chỉ huỷ được dòng quý công ty ghi).

Không thu hoạch thửa đang trong thời gian cách ly: phiếu thu gom sẽ bị ghi lưu ý và người mua có thể từ chối hàng.

![Nhật ký thuốc trên cổng](anh/22-cong-nhat-ky-thuoc.jpg)

## Gửi mã số vùng trồng, mã cơ sở nuôi

Mở mục **Mã số vùng**. Chọn **Vùng**, ghi **Mã số trên giấy**, **Nơi cấp**, **Ngày cấp**, **Hiệu lực đến**, **Phạm vi trên giấy**, chọn **Bản scan giấy chứng nhận** (PDF, JPG, PNG), bấm **Gửi mã**.

Vạn Thuận đối chiếu mã với giấy rồi duyệt. Hàng đi Trung Quốc và thủy sản nuôi cần mã đã duyệt.

![Gửi mã số vùng trên cổng](anh/19-cong-gui-ma-vung.jpg)

## Tàu cá và chuyến khai thác

Chỉ dùng khi bán thủy sản khai thác tự nhiên. Mở mục **Tàu cá**:

1. Ghi tàu: **Số đăng ký tàu**, **Tên tàu**, **Chủ tàu**, **Chiều dài (m)**, **Nghề khai thác**, **Số giấy phép khai thác**, **Giấy phép đến**, có thiết bị giám sát hành trình hay không. Bấm **Ghi tàu**.
2. Ghi chuyến: **Tàu**, **Ngày đi**, **Ngày cập cảng**, **Cảng cá**, **Vùng khai thác**, **Loài**, **Sản lượng (kg)**, **Số giấy chứng nhận khai thác**, **Nơi cấp giấy**, **Ngày cấp giấy**. Bấm **Ghi chuyến**.

Hàng xuất đi EU cần chuyến có giấy chứng nhận khai thác, tàu có giấy phép còn hạn, và tàu từ 15 m trở lên có giám sát hành trình.
