# Phân hệ Nguồn cung và Thu mua

Phân hệ này ghi hàng đến từ đâu: nhà cung cấp nào, nông hộ nào, thửa đất hay ao nuôi nào, chuyến tàu nào. Từ đó phần mềm lần ngược được mỗi kg hàng xuất về tận nơi sản xuất, lập hồ sơ EUDR cho cà phê đi EU, và kiểm các yêu cầu truy xuất của Mỹ, Trung Quốc.

> Ảnh chụp trong hướng dẫn lấy từ bản thử với dữ liệu mẫu. Màn hình thật có thể khác đôi chút, nhưng tên nút và các bước giữ nguyên.

## Chọn trang theo vai trò của bạn

| Bạn là | Đọc trang | Việc chính |
|---|---|---|
| Nhân viên thu mua | [Nhân viên thu mua](nhan-vien-thu-mua.md) | Lập hồ sơ vùng, hộ, thửa; ghi phiếu thu gom; kiểm tra rừng; gửi mã số vùng; tàu cá, nhật ký thuốc, sản lượng ước tính |
| Nhân viên kinh doanh | [Nhân viên kinh doanh](nhan-vien-kd.md) | Tạo lô mua từ hợp đồng, xem kế hoạch thu mua, chào hàng đi EU, chốt gói EUDR, xem truy xuất lô xuất |
| Trưởng phòng kinh doanh | [Trưởng phòng kinh doanh](truong-phong-kd.md) | Duyệt kết quả kiểm tra rừng, duyệt mã số vùng, theo dõi kế hoạch |
| Giám đốc, Phó Giám đốc | [Ban Giám đốc](giam-doc.md) | Đặt năng suất tối đa, duyệt kiểm tra rừng và mã số vùng |
| Nhà cung cấp, hợp tác xã | [Nhà cung cấp](nha-cung-cap.md) | Đánh dấu thửa bằng điện thoại, ghi thu gom, khai sản lượng dự kiến, nhật ký thuốc, mã số vùng, tàu cá |

## Mấy khái niệm cần biết

**Vùng trồng, vùng nuôi.** Một khu sản xuất của nhà cung cấp (ví dụ vùng cà phê xã Ea Kênh). Mã tự sinh, dạng `NCC1-V01`. Vùng có thể có mã số do cơ quan nhà nước cấp (mã số vùng trồng, mã cơ sở nuôi).

**Nông hộ.** Người trồng hoặc nuôi. Mã dạng `NCC1-H001`. Số CCCD được mã hoá; màn hình chỉ hiện 4 số cuối. Hộ phải ký giấy đồng ý cho xử lý dữ liệu trước khi ghi vào phần mềm.

**Thửa, ao.** Một mảnh đất hoặc một ao nuôi, có tọa độ. Mã dạng `NCC1-V01-001`.
- Thửa từ 4 ha trở xuống: một điểm ở giữa thửa và diện tích.
- Thửa trên 4 ha: bắt buộc có ranh giới (đa giác), theo quy định EUDR.

Phần mềm cảnh báo (không chặn) khi thửa chồng lên thửa khác, hoặc diện tích đo lệch quá 20% so với diện tích khai.

**Lô mua.** Hàng của một nhà cung cấp theo một hợp đồng đã ký. Mã dạng `LM-2026-0001`.

**Phiếu thu gom.** Mỗi lần cân hàng của một hộ, từ một thửa (hoặc từ một chuyến tàu), vào một lô mua. Khối lượng phiếu tự cộng vào lô mua. Đây là gốc của truy xuất.

**Trần sản lượng.** Mỗi thửa chỉ được thu tối đa *diện tích × năng suất tối đa* trong 12 tháng. Phiếu làm vượt trần bị từ chối. Ban Giám đốc đặt năng suất tối đa.

**Nhãn EUDR (chỉ cà phê).** Hàng của phiếu thu gom là **đủ EUDR** khi: vùng đã có mức năng suất, thửa không còn cảnh báo, và thửa có kết quả kiểm tra rừng "không rừng" đã được duyệt. Phiếu đầu tiên định nhãn cho cả lô mua. Một lô không trộn hàng đủ và chưa đủ EUDR. Lô xuất đi EU chỉ nhận cà phê đủ EUDR.

**Kiểm tra rừng.** Đối chiếu tọa độ thửa với bản đồ rừng năm 2020: thửa không được là rừng bị chặt sau 31/12/2020. Người thứ hai phải duyệt kết quả.

**Gói dữ liệu EUDR.** Bộ dữ liệu thửa, hộ (chỉ mã), diện tích, khối lượng, ngày thu hoạch, kết quả kiểm tra rừng của một lô xuất đi EU. Chốt gói thì lưu một bản không sửa được, ghi dấu lên sổ cái hợp đồng, và tải được tệp GeoJSON gửi người nhập khẩu nộp tờ khai (DDS).

## Đường đi của dữ liệu

```
Nhà cung cấp (đã thẩm định đạt)
  └─ Vùng trồng / vùng nuôi ── mã số vùng (gửi, người thứ hai duyệt)
       └─ Nông hộ ── Thửa / ao (tọa độ) ── kiểm tra rừng (cà phê, người thứ hai duyệt)
                                         └─ sản lượng ước tính theo tháng ─► Kế hoạch thu mua
Hợp đồng mua đã ký ─► Lô mua ◄── Phiếu thu gom (hộ, thửa, kg) ── trần sản lượng, nhãn EUDR
                         └─► Kho (nhận hàng, sơ chế, xuất kho) ─► Lô xuất ─► Truy xuất, Gói EUDR
```

Thủy sản khai thác tự nhiên đi đường riêng: tàu cá → chuyến khai thác → phiếu thu gom theo chuyến.

## Ai được làm gì

| Việc | Ai làm | Ai duyệt |
|---|---|---|
| Vùng, hộ, thửa | Nhân viên thu mua, Trưởng phòng KD; nhà cung cấp tự đánh dấu thửa trên cổng | |
| Xem đủ số CCCD (ghi nhật ký mỗi lần) | Nhân viên thu mua, Giám đốc | |
| Năng suất tối đa | Giám đốc, Phó Giám đốc | |
| Kiểm tra rừng | Nhân viên thu mua | Trưởng phòng KD hoặc Ban Giám đốc (không phải người ghi) |
| Mã số vùng, mã cơ sở nuôi | Nhân viên thu mua, hoặc nhà cung cấp trên cổng | Trưởng phòng KD, Giám đốc, Phó Giám đốc (không phải người gửi) |
| Lô mua | Nhân viên KD (từ hợp đồng mình phụ trách), Trưởng phòng KD | |
| Phiếu thu gom | Nhân viên thu mua, người phụ trách lô, nhà cung cấp trên cổng | |
| Sản lượng ước tính, nhật ký thuốc, tàu cá | Nhà cung cấp trên cổng, nhân viên thu mua | |
| Chốt gói EUDR | Người phụ trách lô xuất, Trưởng phòng KD | |

Nhà cung cấp phải đạt thẩm định (phân hệ Đối tác) thì mới thêm được vùng, hộ, thửa. Không có gì bị xoá: sai thì huỷ kèm lý do; sửa tọa độ thì tọa độ cũ được ghi vào nhật ký.

## Các trang của phân hệ

| Trang | Menu | Dùng để |
|---|---|---|
| Nguồn cung | **Nguồn cung** | Danh sách nhà cung cấp và số vùng, hộ, thửa; mở hồ sơ từng nhà cung cấp |
| Hồ sơ nguồn cung | **Nguồn cung** → tên nhà cung cấp | Vùng, hộ, thửa, hình vị trí thửa, kiểm tra rừng, ước tính, nhật ký thuốc, tàu cá, tải GeoJSON |
| Năng suất tối đa | **Nguồn cung** → Năng suất tối đa | Ban Giám đốc đặt mức theo ngành và theo vùng |
| Kiểm tra rừng | **Nguồn cung** → Kiểm tra rừng | Duyệt hoặc trả lại kết quả |
| Kế hoạch thu mua | **Kế hoạch thu mua** | Cung và cầu 12 tháng theo ngành |
| Duyệt mã vùng | **Duyệt mã vùng** | Đối chiếu mã với bản scan giấy chứng nhận |
| Lô mua | **Lô mua** | Tạo lô mua, ghi phiếu thu gom |
| Truy xuất, gói EUDR | **Lô hàng** → lô xuất | Kiểm truy xuất theo thị trường, chốt gói EUDR |

## Câu hỏi thường gặp

**Phiếu thu gom bị từ chối vì vượt trần?** Kiểm lại số cân, diện tích thửa, hoặc nhờ Ban Giám đốc xem lại năng suất tối đa của vùng.

**Lô cà phê bị ghi "Không đủ EUDR, không đi EU"?** Phiếu đầu tiên của lô lấy hàng từ thửa chưa đủ điều kiện (chưa kiểm tra rừng, còn cảnh báo, vùng chưa có năng suất), hoặc lô được ghi tay. Nhãn của lô không đổi được nữa; hàng đủ EUDR về sau phải ghi vào một lô mua khác.

**Ghi tay khối lượng thu gom có được không?** Được, ở trang lô mua, phần **Ghi thu gom**. Nhưng với cà phê, hàng ghi tay là hàng không đủ EUDR và cả lô không đi EU được. Nên ghi bằng phiếu thu gom theo hộ và thửa.

**Hàng đã thu gom vào kho thế nào?** Thủ kho ghi phiếu nhận hàng ở phân hệ Kho. Xem [Hướng dẫn phân hệ Kho](../kho/README.md).
