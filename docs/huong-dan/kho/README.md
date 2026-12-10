# Phân hệ Kho và sơ chế

Phân hệ này theo dõi hàng thật nằm ở đâu, bao nhiêu, hạng gì, đến từ lô mua nào, từ lúc xe chở hàng vào kho cho tới lúc hàng lên container đi cảng.

> Ảnh chụp trong hướng dẫn lấy từ bản thử với dữ liệu mẫu. Màn hình thật có thể khác đôi chút (thêm liên kết, thêm ô), nhưng tên nút và các bước giữ nguyên.

## Chọn trang theo vai trò của bạn

| Bạn là | Đọc trang | Việc chính |
|---|---|---|
| Thủ kho | [Thủ kho](thu-kho.md) | Nhận hàng, sơ chế, xuất kho, chuyển kho, kiểm kê, ghi nhiệt độ kho lạnh, xác nhận phiếu của kho đối tác |
| Trưởng phòng kinh doanh | [Trưởng phòng kinh doanh](truong-phong-kd.md) | Khai kho, khu, giao thủ kho, đơn giá thuê kho, duyệt phân bổ từ phiếu xuất kho |
| Nhân viên thu mua | [Nhân viên thu mua](nhan-vien-thu-mua.md) | Theo dõi hàng về kho so với thu gom, xác nhận phiếu của kho đối tác |
| Nhân viên kinh doanh | [Nhân viên kinh doanh](nhan-vien-kd.md) | Xem tồn kho, nguồn gốc hàng, theo dõi hàng xuất cho lô của mình |
| Kế toán viên, Kế toán trưởng | [Kế toán](ke-toan.md) | Ghi phí lưu kho, phí sơ chế; Kế toán trưởng duyệt kiểm kê lệch nhiều |
| Giám đốc, Phó Giám đốc | [Ban Giám đốc](giam-doc.md) | Đặt định mức hao hụt, duyệt lệnh sơ chế hao hụt vượt mức |
| Người của kho thuê, kho nhà cung cấp | [Kho đối tác](kho-doi-tac.md) | Ghi phiếu nhận hàng, sơ chế, xuất kho qua trang "Kho của tôi" |

## Mấy khái niệm cần biết

**Kho, xưởng.** Nơi để hoặc sơ chế hàng. Có ba kiểu: kho Vạn Thuận tự vận hành, kho thuê, và kho của nhà cung cấp. Kho, xưởng được khai ở trang **Danh mục**.

**Khu.** Mỗi kho chia thành các khu, ký hiệu bằng chữ (A, B, L…). Có ba loại khu:

| Loại khu | Để hàng gì |
|---|---|
| Khu đủ EUDR | Chỉ cà phê đủ EUDR (đã xác minh không phá rừng). Cà phê đủ EUDR cũng chỉ được để ở đây. |
| Khu thường | Cà phê không đủ EUDR, gia vị |
| Kho lạnh | Thủy sản (bắt buộc), gia vị cũng để được |

Phần mềm chặn ngay khi để hàng sai khu, và không cho nhận quá sức chứa của khu.

**Lô mua.** Hàng mua của một nhà cung cấp (phân hệ Thu mua lập). Một lô mua có thể về kho bằng nhiều chuyến xe.

**Lô tồn.** Một khối hàng thật, cùng mặt hàng, cùng hạng, nằm ở một khu. Mã dạng `LT-2026-00001`. Mỗi lô tồn nhớ nó đến từ những lô mua nào và theo tỷ lệ bao nhiêu phần trăm. Nhờ vậy, dù hàng đã qua sơ chế, trộn, chuyển kho, phần mềm vẫn lần ngược được về tận nhà cung cấp và vùng trồng.

Lô tồn có ba loại: **nguyên liệu** (hàng mới nhận), **thành phẩm** (hàng đã sơ chế, có hạng như S16, S18, 550 g/l) và **phụ phẩm** (vỏ, đá, hạt vỡ…, không dùng cho hàng xuất khẩu).

**Sổ kho.** Mọi lần hàng vào, ra, chuyển, điều chỉnh đều ghi một dòng vào sổ kho của lô tồn. Sổ chỉ ghi thêm, không ai sửa hay xoá được. Ghi sai thì huỷ phiếu (kèm lý do) rồi ghi lại.

## Đường đi của hàng

```
Lô mua ──(xe về kho)──► Phiếu nhận hàng ──► Lô tồn nguyên liệu
                                              │
                         ┌────────────────────┼─────────────────────┐
                         ▼                    ▼                     ▼
                   Chuyển khu          Lệnh sơ chế            Phiếu chuyển kho
                  (cùng kho)      (ra thành phẩm theo hạng,   (sang kho khác)
                                   phụ phẩm, hao hụt)
                                              │
                                              ▼
                                    Phiếu xuất kho cho lô xuất
                                              │
                                              ▼
                     Dòng phân bổ trên lô xuất (quy về từng lô mua)
                           ──► Trưởng phòng KD duyệt ──► chứng từ, xếp tàu, quyết toán
```

Hàng giao thẳng từ nhà cung cấp ra cảng, không qua kho, thì nhân viên kinh doanh phân bổ thẳng lô mua sang lô xuất ở trang **Lô hàng**, không cần phiếu kho.

## Ai được làm gì

| Việc | Ai làm | Ai duyệt |
|---|---|---|
| Khai kho, xưởng | Trưởng phòng KD, Ban Giám đốc (trang Danh mục) | |
| Khai khu, giao thủ kho, đơn giá thuê kho | Trưởng phòng KD, Ban Giám đốc | |
| Phiếu nhận hàng, chuyển khu, lệnh sơ chế, phiếu xuất kho, chuyển kho, kiểm kê, ghi nhiệt độ | Thủ kho, chỉ ở kho được giao | |
| Lệnh sơ chế hao hụt vượt định mức | Thủ kho | Giám đốc hoặc Phó Giám đốc |
| Định mức hao hụt | Giám đốc, Phó Giám đốc | |
| Dòng phân bổ từ phiếu xuất kho | (phần mềm tự lập) | Trưởng phòng KD |
| Kiểm kê lệch quá 0,5% | Thủ kho | Kế toán trưởng |
| Phiếu phí lưu kho, phí sơ chế | Kế toán viên, Kế toán trưởng | |
| Phiếu của kho thuê, kho nhà cung cấp | Người của kho đối tác (qua cổng) | Thủ kho được giao kho đó, hoặc nhân viên thu mua |

Mọi người trong công ty có quyền xem kho đều xem được tồn kho, lô tồn, nguồn gốc và sổ kho.

## Các trang của phân hệ

Vào menu **Kho** trên đầu trang. Trang **Kho và tồn kho** có liên kết đến các trang con:

| Trang | Địa chỉ | Dùng để |
|---|---|---|
| Kho và tồn kho | `/kho` | Tổng tồn, tồn theo khu và hạng, khai khu, giao thủ kho |
| Nhận hàng và lô tồn | `/kho/nhan-hang` | Ghi phiếu nhận hàng, xem lô tồn còn hàng |
| Lô tồn | `/kho/lo-ton/…` | Nguồn gốc, đường đi của hàng, sổ kho, chuyển khu |
| Sơ chế | `/kho/so-che` | Ghi lệnh sơ chế, duyệt hao hụt, định mức |
| Xuất kho cho lô xuất | `/kho/xuat-kho` | Ghi phiếu xuất kho |
| Chuyển kho | `/kho/chuyen-kho` | Chuyển hàng giữa hai kho |
| Kiểm kê tháng | `/kho/kiem-ke` | Đếm, chốt, duyệt kiểm kê |
| Kho lạnh và hạn dùng | `/kho/kho-lanh` | Ghi nhiệt độ, xem lô gần hết hạn |
| Phí lưu kho, phí sơ chế | `/kho/chi-phi` | Ghi phí theo hoá đơn, chia cho các lô mua |
| Phiếu kho đối tác | `/kho/doi-tac` | Xác nhận hoặc trả lại phiếu kho đối tác gửi |
| Kho của tôi | `/cong/kho` | Trang của người kho đối tác |

Các trang dùng được trên điện thoại. Thủ kho có thể ghi phiếu ngay tại bàn cân.

## Câu hỏi thường gặp

**Ghi nhầm phiếu thì sửa thế nào?** Không sửa được. Bấm **Huỷ** ở dòng phiếu, ghi lý do, rồi ghi phiếu mới. Phiếu chỉ huỷ được khi hàng của nó chưa bị dùng tiếp (chưa chuyển, chưa sơ chế, chưa xuất). Nếu hàng đã dùng, huỷ các phiếu sau trước.

**Vì sao tôi không thấy ô ghi phiếu?** Bạn chưa được giao kho này. Trưởng phòng KD giao kho ở trang **Kho và tồn kho**. Ô chọn kho có chữ "(kho của tôi)" cạnh các kho bạn được giao.

**Hàng nhận nhiều hơn thu gom thì sao?** Nhận nhiều hơn quá 1% thì phần mềm cảnh báo nhưng vẫn cho ghi. Nhân viên thu mua kiểm lại phiếu thu gom.

**Hàng của lô xuất bị lấy nhầm lô tồn?** Khi lô xuất còn đang đóng gói, thủ kho huỷ cả phiếu xuất kho, hàng trở về lô tồn, rồi ghi phiếu mới.
