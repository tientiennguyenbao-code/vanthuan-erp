# Hướng dẫn cho Kế toán

[← Phân hệ Bán hàng và Người mua](README.md)

Kế toán viên và Kế toán trưởng xem công nợ, tuổi nợ của người mua và báo cáo kinh doanh. Kế toán trưởng đề xuất hạn mức nợ cho người mua mua trả chậm.

## 1. Xem công nợ, tuổi nợ

1. Vào menu **Công nợ**. Mỗi người mua một dòng: hạn mức, dư nợ, còn trống, số ngày trả chậm được duyệt, khoản quá hạn.
2. Bấm tên người mua để xem **Tuổi nợ** và **Các khoản phải thu**.

![Tuổi nợ của một người mua](anh/15-tuoi-no-nguoi-mua.jpg)

Cách phần mềm tính:

- **Dư nợ** = các khoản tiền hàng người mua đã lên lịch thu mà chưa thu (quy USD) + giá trị các hợp đồng bán trả chậm đã trình hoặc đã ký nhưng chưa lên lịch thu khoản nào.
- **Tuổi nợ** theo ngày đến hạn của từng khoản: chưa đến hạn, quá 1–30, 31–60, 61–90, trên 90 ngày, chưa có ngày đến hạn.
- Hợp đồng môi giới không tính, vì người mua trả thẳng nhà cung cấp.

Khoản đã thu được ghi ở lịch thu chi của lô (phân hệ Thanh toán và quyết toán).

## 2. Kế toán trưởng: đề xuất hạn mức nợ

**Khi nào:** người mua muốn mua trả chậm, hoặc cần nới hạn mức.

1. Vào **Công nợ**, mở người mua, phần **Hạn mức nợ**.
2. Ghi **Hạn mức (USD)**, **Trả chậm tối đa (ngày)**, **Lý do, căn cứ** (ví dụ báo cáo tài chính, lịch sử thanh toán, bảo hiểm tín dụng).
3. Bấm **Gửi Giám đốc duyệt**.

Đề xuất chờ Giám đốc duyệt. Đề xuất được duyệt mới nhất là hạn mức đang dùng. Chưa có đề xuất nào được duyệt thì hạn mức là 0.

## 3. Khi nào hợp đồng trả chậm bị chặn

Phần mềm chặn trình ký và ký hợp đồng bán trả chậm khi:

1. Người mua chưa có hạn mức.
2. Số ngày trả chậm của hợp đồng vượt số ngày được duyệt.
3. Dư nợ cộng giá trị hợp đồng này vượt hạn mức.
4. Người mua có khoản quá hạn trên 30 ngày.

Hợp đồng thanh toán trước hoặc theo chứng từ không bị chặn.
