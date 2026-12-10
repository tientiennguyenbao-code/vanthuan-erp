# Phân hệ Bán hàng và Người mua

Phân hệ này theo một đơn bán từ lúc người mua hỏi hàng tới lúc hàng giao xong: phiếu hỏi hàng, báo giá bán, mẫu hàng, hợp đồng bán giao nhiều đợt, chốt giá trừ lùi (cà phê), công nợ và hạn mức nợ của người mua, cổng tiếng Anh cho người mua, và báo cáo kinh doanh.

> Ảnh chụp trong hướng dẫn lấy từ bản thử với dữ liệu mẫu. Màn hình thật có thể khác đôi chút, nhưng tên nút và các bước giữ nguyên.

## Chọn trang theo vai trò của bạn

| Bạn là | Đọc trang | Việc chính |
|---|---|---|
| Nhân viên kinh doanh | [Nhân viên kinh doanh](nhan-vien-kd.md) | Hỏi hàng, báo giá bán, mẫu hàng, hợp đồng nhiều đợt, lô xuất theo đợt, chốt giá, mời người mua vào cổng |
| Trưởng phòng kinh doanh | [Trưởng phòng kinh doanh](truong-phong-kd.md) | Theo dõi mọi phiếu, báo giá, mẫu; chốt giá mọi lô; công nợ; báo cáo kinh doanh |
| Kế toán trưởng, kế toán viên | [Kế toán](ke-toan.md) | Xem công nợ, tuổi nợ; Kế toán trưởng đề xuất hạn mức nợ |
| Giám đốc, Phó Giám đốc | [Ban Giám đốc](giam-doc.md) | Duyệt hạn mức nợ, xem báo cáo kinh doanh, mở chặn xếp tàu |
| Người mua (khách hàng nước ngoài) | [Buyer portal (English)](nguoi-mua.md) | Xem hợp đồng, lô hàng, chứng từ, mẫu, giá đã chốt, khoản phải trả; góp ý bản nháp chứng từ; mở khiếu nại |

## Đường đi của một đơn bán

```
Phiếu hỏi hàng (YCH) ──► Báo giá bán ──► Đã gửi ──► Người mua chấp nhận ──► Hợp đồng bán nháp
      │   └─ mẫu chào hàng                                   │
      └─ thua (ghi lý do) / huỷ                              ▼
                                       Hợp đồng ký (giao một lần hoặc nhiều đợt, có thể trả chậm, giá trừ lùi)
                                                             │
                                                             ▼
                                       Lô xuất cho từng đợt ── mẫu trước xuất ── chốt giá ── xếp tàu
                                                             │
                                                             ▼
                                       Khoản phải thu ── công nợ, tuổi nợ ── báo cáo kinh doanh
```

## Mấy khái niệm cần biết

**Phiếu hỏi hàng.** Mỗi yêu cầu của người mua là một phiếu, mã `YCH-2026-0001`. Trạng thái: **Mới** → **Đang báo giá** (tự chuyển khi lập báo giá từ phiếu) → **Thắng** (tự chuyển khi báo giá được chấp nhận) hoặc **Thua** (ghi lý do). Phiếu mới quá 2 ngày làm việc chưa có báo giá bị đánh dấu quá hạn.

**Mẫu hàng.** Ba loại: **Chào hàng** (gửi theo phiếu hỏi hàng), **Trước xuất** (gửi người mua duyệt trước khi xếp tàu, gắn lô xuất), **Đối chứng** (Vạn Thuận lưu lại, không gửi). Mẫu đi: đang chuẩn bị → đã gửi → đạt hoặc không đạt.

**Hợp đồng giao nhiều đợt.** Một hợp đồng bán chia tối đa 24 đợt, mỗi đợt một tháng và một khối lượng. Mỗi đợt thành một lô xuất.

**Giá trừ lùi (cà phê).** Giá = giá sàn kỳ hạn (ICE London hoặc ICE New York) + chênh lệch. Đơn giá trong hợp đồng chỉ là giá tạm. Mỗi lô xuất phải chốt giá đủ khối lượng trước khi xếp tàu.

**Hạn mức nợ.** Số tiền tối đa một người mua được nợ khi mua trả chậm. Kế toán trưởng đề xuất, Giám đốc duyệt. Chưa có hạn mức thì là 0, nghĩa là không bán trả chậm được.

**Cổng người mua.** Trang tiếng Anh cho người của người mua. Họ không thấy giá mua, phí, chi phí, ghi chú nội bộ hay giấy tờ riêng của nhà cung cấp. Lô mua đứt không hiện tên nhà cung cấp.

## Ai được làm gì

| Việc | Ai làm | Ai duyệt |
|---|---|---|
| Phiếu hỏi hàng, báo giá bán, mẫu | Nhân viên KD (của mình), Trưởng phòng KD (tất cả) | |
| Hợp đồng bán | Nhân viên KD soạn | Giám đốc ký, hoặc Phó Giám đốc được ủy quyền |
| Chốt giá trừ lùi | Người phụ trách lô, Trưởng phòng KD | |
| Hạn mức nợ | Kế toán trưởng đề xuất | Giám đốc (người đề xuất không tự duyệt) |
| Xem công nợ | Ban Giám đốc, Kế toán trưởng, kế toán viên, Trưởng phòng KD | |
| Báo cáo kinh doanh | Ban Giám đốc, Kế toán trưởng, kế toán viên, Trưởng phòng KD | |
| Mời người mua vào cổng | Nhân viên KD | |

## Các trang của phân hệ

| Trang | Menu | Dùng để |
|---|---|---|
| Hỏi hàng | **Hỏi hàng** | Phiếu hỏi hàng, tổng hợp đang mở, quá hạn, tỷ lệ thắng |
| Báo giá | **Báo giá** | Báo giá bán (và báo giá mua), chấp nhận sinh hợp đồng |
| Mẫu hàng | **Mẫu hàng** | Mẫu trước xuất, mẫu đối chứng, kết quả mẫu |
| Hợp đồng | **Hợp đồng** | Soạn hợp đồng bán nhiều đợt, xem tiến độ giao từng đợt |
| Lô hàng | **Lô hàng** | Tạo lô xuất theo đợt; phần **Bán hàng: đợt giao, mẫu, chốt giá** |
| Công nợ | **Công nợ** | Dư nợ, tuổi nợ, hạn mức của từng người mua |
| Báo cáo kinh doanh | **Báo cáo kinh doanh** | Ký, giao, tỷ lệ thắng theo tháng, ngành, thị trường, người mua |

## Câu hỏi thường gặp

**Không trình ký được hợp đồng trả chậm?** Một trong bốn lý do: người mua chưa có hạn mức; số ngày trả chậm vượt số ngày được duyệt; dư nợ cộng hợp đồng này vượt hạn mức; người mua có khoản quá hạn trên 30 ngày. Màn hình ghi rõ lý do.

**Không xếp tàu được vì "chưa chốt giá" hoặc "chưa có mẫu đạt"?** Hai điều kiện bán hàng này nằm chung danh sách "chưa đủ để xếp tàu" với chứng từ. Chốt nốt phần giá, ghi kết quả mẫu, hoặc nhờ Giám đốc mở chặn.

**Báo giá lập từ phiếu hỏi hàng có đổi người mua được không?** Không. Báo giá lập từ phiếu giữ nguyên người mua và mặt hàng của phiếu.
