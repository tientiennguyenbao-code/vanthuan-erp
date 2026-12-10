# Phân hệ Giao dịch: đối tác, hợp đồng, lô hàng, chứng từ, phí, thanh toán

Đây là xương sống của phần mềm: thẩm định đối tác, báo giá, ký hợp đồng có sổ cái chống sửa, điều phối lô xuất tới lúc xếp tàu, bộ chứng từ, phí trọn gói, thu chi, tài trợ ngân hàng, khiếu nại và quyết toán từng lô.

> Ảnh chụp trong hướng dẫn lấy từ bản thử với dữ liệu mẫu, chụp qua nhiều lần làm phần mềm. Màn hình thật có thể khác đôi chút (thêm phần, thêm liên kết), nhưng tên nút và các bước giữ nguyên.

## Chọn trang theo vai trò của bạn

| Bạn là | Đọc trang | Việc chính |
|---|---|---|
| Nhân viên kinh doanh | [Nhân viên kinh doanh](nhan-vien-kd.md) | Đối tác và thẩm định, báo giá, soạn hợp đồng, lô xuất, phân bổ, giám định, booking, chứng từ |
| Trưởng phòng kinh doanh | [Trưởng phòng kinh doanh](truong-phong-kd.md) | Duyệt thẩm định, duyệt phân bổ, duyệt chứng từ, quy tắc chứng từ, khiếu nại, danh mục |
| Kế toán viên, Kế toán trưởng | [Kế toán](ke-toan.md) | Thu chi, tài trợ, đề nghị thu phí, xuất MISA, lập và duyệt quyết toán |
| Giám đốc, Phó Giám đốc | [Ban Giám đốc](giam-doc.md) | Ký hợp đồng, ủy quyền ký, mức sàn phí, duyệt phí dưới sàn, mở chặn xếp tàu, cho trả vượt, duyệt quyết toán |
| Quản trị hệ thống | [Quản trị hệ thống](quan-tri.md) | Tạo tài khoản, đổi vai trò, mở khoá, đặt lại đăng nhập 2 lớp |
| Nhà cung cấp | [Nhà cung cấp](nha-cung-cap.md) | Nộp chứng từ phần mình, xác nhận đã nhận tiền (lô môi giới) |

Người mua dùng cổng tiếng Anh: xem [Buyer portal guide](../ban-hang/nguoi-mua.md).

## Đường đi của một giao dịch

```
Đối tác ── thẩm định đạt ──► Báo giá mua / bán ──► chấp nhận ──► Hợp đồng nháp
                                                                     │ soạn, trình ký
                                                                     ▼
                                       Ký (Giám đốc, hoặc Phó GĐ có ủy quyền) ── ghi sổ cái, mã xác minh
                                                                     │
          Lô mua (thu gom, kho) ──── phân bổ / phiếu xuất kho ────► Lô xuất
                                                                     │ đóng gói, phân bổ → nhập kho → giám định
                                                                     │ → đặt chỗ, đóng cont → (chứng từ đủ) → xếp tàu → hoàn tất
                                                                     ▼
                          Đề nghị thu phí ── MISA · Thu chi, tài trợ · Khiếu nại ──► Quyết toán lô
```

## Mấy khái niệm cần biết

**Thẩm định (KYC).** Đối tác phải thẩm định đạt (và còn hạn) mới dùng được trong hợp đồng. Người trình không tự duyệt. Hạn tái thẩm định 12 tháng, rủi ro cao 6 tháng.

**Loại hợp đồng.** Hợp đồng mua (HDM) và hợp đồng bán (HDB) cho giao dịch mua đứt bán lại; hợp đồng mua bán trực tiếp (HDTT, nhà cung cấp ký thẳng với người mua) và hợp đồng dịch vụ môi giới (HDMG) cho giao dịch môi giới.

**Sổ cái hợp đồng.** Mỗi lần tạo, sửa, trình ký, ký, phụ lục, huỷ là một dòng, mang mã băm của dòng trước. Sửa lén một dòng làm gãy chuỗi và bị phát hiện ngay. Ai cũng kiểm được hợp đồng bằng mã xác minh ở trang **Xác minh** mà không cần đăng nhập, không lộ tên, giá hay điều khoản.

**Phí trọn gói.** Phần trăm trên giá trị lô, bên bán trả, đàm phán theo từng hợp đồng. Ban Giám đốc đặt mức sàn; hợp đồng dưới sàn cần Ban Giám đốc duyệt phí mới ký được. Phí thu khi giao hàng: lô xếp tàu thì phần mềm tự lập đề nghị thu phí.

**Lô xuất.** Mỗi lô xuất ứng với một hợp đồng đối ứng (hoặc một đợt giao) và một booking. Các bước: **Đóng gói, phân bổ** → **Nhập kho** → **Giám định** → **Đặt chỗ, đóng cont** → **Đã xếp tàu** → **Hoàn tất**. Thiếu điều kiện thì không sang bước kế.

**Checklist chứng từ.** Sinh theo quy tắc ngành × thị trường × Incoterms × loại giao dịch. Chứng từ bắt buộc trước xếp tàu chưa duyệt thì không xếp tàu được (Giám đốc mở chặn một lần, có lý do).

**Quyết toán lô.** Lập khi đủ 6 điều kiện: bộ chứng từ hoàn tất, người mua trả đủ, đã trả đủ nhà cung cấp (mua đứt) hoặc nhà cung cấp xác nhận đã nhận tiền (môi giới), đã thu phí, đã tất toán tài trợ, không còn khiếu nại mở.

## Ai được làm gì

| Việc | Ai làm | Ai duyệt |
|---|---|---|
| Đối tác | Nhân viên KD (đối tác mình phụ trách), Trưởng phòng KD | Thẩm định: Trưởng phòng KD hoặc BGĐ; rủi ro cao chỉ GĐ, PGĐ |
| Báo giá, hợp đồng | Nhân viên KD (của mình), Trưởng phòng KD | Ký: Giám đốc, hoặc Phó GĐ có ủy quyền trong hạn mức |
| Mức sàn phí, duyệt phí dưới sàn | Ban Giám đốc | Người trình không tự duyệt |
| Lô xuất, giám định, booking | Nhân viên KD (lô của mình), Trưởng phòng KD | Phân bổ: Trưởng phòng KD |
| Chứng từ | Nhân viên KD, nhà cung cấp (phần của họ) | Trưởng phòng KD; người cập nhật không tự duyệt |
| Mở chặn xếp tàu | Giám đốc | |
| Đề nghị thu phí | Phần mềm tự lập | Kế toán trưởng |
| Thu chi, tài trợ | Kế toán viên, Kế toán trưởng | Trả nhà cung cấp vượt số đã thu: Giám đốc |
| Khiếu nại | Nhân viên KD, Trưởng phòng KD, người mua mở | Trưởng phòng KD hoặc Ban Giám đốc kết luận |
| Quyết toán | Kế toán lập | Kế toán trưởng; thêm Giám đốc khi lô lỗ hoặc biên thấp hơn dự toán quá 10% |
| Tài khoản người dùng | Quản trị hệ thống | |

## Các trang

| Menu | Dùng để |
|---|---|
| **Đối tác** | Danh sách, hồ sơ, thẩm định, tài liệu, người liên hệ, tài khoản cổng |
| **Danh mục** | Mặt hàng, kho và xưởng, mã đăng ký cơ sở |
| **Báo giá** | Báo giá mua, bán; so sánh báo giá mua |
| **Hợp đồng** | Soạn, trình ký, ký, phụ lục, sổ cái; **Mức sàn phí**; **Ủy quyền ký** |
| **Lô hàng** | Bảng điều phối, lô xuất, phân bổ, chứng từ, thu chi, khiếu nại, quyết toán; **Quy tắc chứng từ**; **Đề nghị thu phí** |
| **Quyết toán** | Danh sách quyết toán theo trạng thái |
| **Nhật ký** | Mọi thao tác quan trọng, chỉ đọc (Ban Giám đốc) |
| **Tài khoản** | Quản trị hệ thống quản lý người dùng |
| Trang **Xác minh** (`/xac-minh`) | Ai cũng kiểm được hợp đồng bằng mã xác minh |
