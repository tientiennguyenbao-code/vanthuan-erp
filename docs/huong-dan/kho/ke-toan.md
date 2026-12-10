# Hướng dẫn cho Kế toán

[← Phân hệ Kho và sơ chế](README.md)

Kế toán viên và Kế toán trưởng ghi phí lưu kho, phí sơ chế theo hoá đơn. Kế toán trưởng còn duyệt các đợt kiểm kê lệch nhiều.

**Mục lục**

1. [Ghi phí lưu kho](#1-ghi-phí-lưu-kho)
2. [Ghi phí sơ chế](#2-ghi-phí-sơ-chế)
3. [Xem phí đã chia, huỷ phiếu phí](#3-xem-phí-đã-chia-huỷ-phiếu-phí)
4. [Phí kho trong quyết toán lô](#4-phí-kho-trong-quyết-toán-lô)
5. [Kế toán trưởng: duyệt kiểm kê](#5-kế-toán-trưởng-duyệt-kiểm-kê)

---

## 1. Ghi phí lưu kho

**Khi nào:** nhận hoá đơn tiền thuê kho (kho thuê, kho nhà cung cấp) cho một kỳ đã qua.

1. Vào menu **Kho** → **Phí kho, phí sơ chế →**.
2. Phần **Ghi phiếu phí**: **Loại phí** chọn phí lưu kho.
3. Chọn **Kho**, **Từ ngày**, **Đến ngày** theo kỳ trên hoá đơn (tối đa 366 ngày, không chọn ngày tương lai).
4. Bấm **Xem hàng nằm kho trong kỳ** để thấy số tấn bình quân và số tiền gợi ý theo đơn giá thuê đã khai. Đối chiếu với hoá đơn.
5. Ghi **Số tiền theo hoá đơn**, **Tiền tệ**. Nếu là VND thì ghi **Tỷ giá (VND/USD)**. Ghi **Số hoá đơn**, **Ghi chú**.
6. Bấm **Ghi phiếu và chia phí**.

![Ghi phiếu phí và xem phần chia cho các lô mua](anh/19-phi-kho.jpg)

Phần mềm chia số tiền cho từng lô mua theo kg × số ngày hàng của lô đó nằm ở kho trong kỳ. Số ngày tính theo ngày ghi trên phiếu nhận, xuất, sơ chế, chuyển kho, kiểm kê, không theo ngày bấm máy.

## 2. Ghi phí sơ chế

**Khi nào:** nhận hoá đơn của xưởng sơ chế cho một lệnh sơ chế.

1. Ở phần **Ghi phiếu phí**, **Loại phí** chọn phí sơ chế.
2. Chọn **Lệnh sơ chế** (lệnh bị Giám đốc từ chối không chọn được).
3. Ghi số tiền, tiền tệ, tỷ giá, số hoá đơn như trên. Bấm **Ghi phiếu và chia phí**.

Phần mềm chia theo số kg mỗi lô mua đưa vào lệnh.

## 3. Xem phí đã chia, huỷ phiếu phí

Bảng **Phiếu phí đã ghi** liệt kê mọi phiếu (mã PK-…), kỳ hoặc lệnh sơ chế, số tiền gốc và tỷ giá, phần Vạn Thuận chịu và phần nhà cung cấp chịu.

- Bấm **Chi tiết** để xem từng lô mua gánh bao nhiêu, ai chịu.
- Ghi sai: mở **Chi tiết**, ghi **Lý do huỷ**, bấm **Huỷ phiếu**, rồi ghi phiếu mới.

Ai chịu phí:

| Loại giao dịch của lô mua | Ai chịu | Ảnh hưởng |
|---|---|---|
| Mua đứt | Vạn Thuận | Trừ vào biên lợi nhuận của lô xuất khi quyết toán |
| Môi giới | Nhà cung cấp | Chỉ ghi để theo dõi, không trừ vào biên |

## 4. Phí kho trong quyết toán lô

Khi quyết toán một lô xuất mua đứt, phần mềm tự thêm hai dòng **Phí lưu kho phân bổ** và **Phí sơ chế phân bổ**. Phần phí của một lô mua chia tiếp cho các lô xuất theo số kg đã xuất, trên tổng số kg đã xuất cộng số kg còn trong kho (không tính phụ phẩm).

![Quyết toán lô: dòng phí kho phân bổ](anh/20-quyet-toan-phi-kho.jpg)

Không ghi lại phí kho ở lịch thu chi của lô, để khỏi tính hai lần.

## 5. Kế toán trưởng: duyệt kiểm kê

Khi thủ kho chốt kiểm kê mà có lô lệch quá 0,5% so với sổ, đợt chờ Kế toán trưởng duyệt.

1. Vào **Kho** → **Kiểm kê tháng →**, chọn kho.
2. Ở bảng **Các đợt kiểm kê**, bấm mã đợt (KK-…) đang chờ duyệt.
3. Xem từng lô: số sổ lúc mở, số đếm, chênh lệch, ghi chú của thủ kho. Lô lệch quá ngưỡng được tô màu.
4. Chấp nhận: bấm **Duyệt, điều chỉnh sổ**. Sổ kho được điều chỉnh theo số đếm.
5. Không chấp nhận: ghi **Ghi chú (bắt buộc khi trả lại)**, bấm **Trả lại để đếm lại**. Sổ giữ nguyên, thủ kho mở đợt mới.

![Kế toán trưởng duyệt kiểm kê](anh/14-ke-toan-truong-duyet-kiem-ke.jpg)
