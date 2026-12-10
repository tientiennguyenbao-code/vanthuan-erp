# Hướng dẫn cho Thủ kho

[← Phân hệ Kho và sơ chế](README.md)

Thủ kho ghi mọi việc hàng vào, ra, đổi chỗ, đổi hạng ở kho mình được giao. Bạn chỉ ghi phiếu được ở các kho Trưởng phòng KD đã giao cho bạn. Các kho đó có chữ "(kho của tôi)" trong ô chọn **Kho, xưởng**.

Tài khoản thủ kho bắt buộc đăng nhập 2 lớp (mật khẩu và mã 6 số trên điện thoại).

**Mục lục**

1. [Nhận hàng](#1-nhận-hàng)
2. [Xem lô tồn, chuyển khu](#2-xem-lô-tồn-chuyển-khu)
3. [Sơ chế](#3-sơ-chế)
4. [Xuất kho cho lô xuất](#4-xuất-kho-cho-lô-xuất)
5. [Chuyển kho](#5-chuyển-kho)
6. [Kiểm kê tháng](#6-kiểm-kê-tháng)
7. [Kho lạnh và hạn dùng](#7-kho-lạnh-và-hạn-dùng)
8. [Xác nhận phiếu của kho đối tác](#8-xác-nhận-phiếu-của-kho-đối-tác)
9. [Huỷ phiếu ghi nhầm](#9-huỷ-phiếu-ghi-nhầm)
10. [Lỗi thường gặp](#10-lỗi-thường-gặp)

---

## 1. Nhận hàng

**Khi nào:** mỗi chuyến xe chở hàng của một lô mua về tới kho. Mỗi chuyến xe một phiếu.

1. Vào menu **Kho**, bấm **Ghi phiếu nhận hàng, xem lô tồn →**.
2. Ở ô **Kho, xưởng**, chọn kho của bạn.
3. Trong khung **Phiếu nhận hàng**:
   - **Lô mua**: chọn lô của chuyến hàng (mã lô, mặt hàng, nhà cung cấp hiện cùng). Phần mềm hiện ngay lô đã thu gom bao nhiêu, đã nhận vào kho bao nhiêu.
   - **Khu**: chọn khu để hàng. Cà phê đủ EUDR chỉ vào khu đủ EUDR; thủy sản chỉ vào kho lạnh.
   - **Ngày nhận**: mặc định hôm nay, không chọn được ngày tương lai.
   - **Biển số xe**, **Số phiếu cân**.
   - **Khối lượng (kg)**: số cân tại kho, không phải số trên phiếu thu gom.
   - **Số bao**, **Độ ẩm (%)** nếu có.
   - **Hạn dùng**: bắt buộc với thủy sản, phải sau ngày nhận. Mặt hàng khác ghi nếu có.
4. Bấm **Ghi phiếu**.

Phần mềm báo "Đã ghi PNH-…, hàng vào lô tồn LT-…". Hàng của phiếu thành một lô tồn nguyên liệu mới, mang 100% nguồn gốc từ lô mua đó.

![Ghi phiếu nhận hàng thủy sản, bắt buộc hạn dùng](anh/17-nhan-hang-han-dung.jpg)

Nếu tổng đã nhận vượt tổng thu gom của lô mua quá 1%, phần mềm hiện cảnh báo màu vàng nhưng vẫn ghi phiếu. Báo nhân viên thu mua kiểm lại.

Trên điện thoại, trang này xếp các ô thành một cột:

<img src="anh/04-dien-thoai-nhan-hang.jpg" alt="Nhận hàng trên điện thoại" width="300">

---

## 2. Xem lô tồn, chuyển khu

Ở trang **Nhận hàng và lô tồn**, bảng **Lô tồn còn hàng** liệt kê mọi lô tồn trong kho. Bấm mã lô (ví dụ `LT-2026-00003`) để mở trang lô tồn. Trang này có:

- **Đang ở**, **Còn lại**, **Ngày nhận**, **Hạn dùng** (nếu có).
- **Nguồn gốc**: lô tồn mang bao nhiêu phần trăm của mỗi lô mua, của nhà cung cấp nào.
- **Đường đi của hàng**: lần ngược từ lô này qua các lệnh sơ chế, lần tách lô, chuyển kho, về phiếu nhận hàng và lô mua.
- **Sổ kho**: mọi lần hàng vào, ra của lô, ai làm, lúc nào.

![Trang lô tồn: nguồn gốc và sổ kho](anh/03-lo-ton-nguon-goc.jpg)

**Chuyển khu trong cùng kho:**

1. Trên trang lô tồn, ở khung **Chuyển khu**, chọn **Đến khu**.
2. **Khối lượng (kg)**: để trống nếu chuyển cả lô (lô giữ nguyên mã). Ghi một số nhỏ hơn nếu chỉ chuyển một phần: phần đó thành một lô tồn mới, cùng tỷ lệ nguồn gốc.
3. Bấm **Chuyển**.

Muốn chuyển sang kho khác thì dùng [Chuyển kho](#5-chuyển-kho).

---

## 3. Sơ chế

**Khi nào:** đưa hàng vào một công đoạn (phơi, sấy, xát, sàng phân loại, tách màu, đánh bóng, đóng bao với cà phê; các công đoạn của gia vị, thủy sản) và có hàng ra.

Một lệnh sơ chế lấy hàng từ một hoặc nhiều lô tồn, cho ra một hoặc nhiều lô tồn mới theo hạng, cộng phụ phẩm. Phần chênh là hao hụt:

> Vào = Ra + Phụ phẩm + Hao hụt

1. Vào menu **Kho**, bấm **Ghi lệnh sơ chế →**. Chọn kho của bạn.
2. **1. Hàng đưa vào**: đánh dấu các lô tồn đưa vào, ghi số kg lấy vào ở cột **Lấy vào (kg)**.
   - Chỉ trộn được các lô cùng mặt hàng, cùng nhãn EUDR, cùng loại giao dịch (mua đứt hay môi giới).
   - Hàng môi giới chỉ trộn các lô của cùng một nhà cung cấp.
   - Phụ phẩm không đưa vào sơ chế được. Lô đang chờ Giám đốc duyệt hao hụt cũng không.
3. Chọn **Công đoạn** và **Ngày sơ chế**.
4. **2. Hàng ra**: mỗi hạng một dòng: **Loại** (thành phẩm hay phụ phẩm), **Hạng** (ví dụ S18, 31/40), **Khối lượng (kg)**, **Số bao**, **Vào khu**, **Hạn dùng** (để trống thì lấy hạn sớm nhất của các lô vào).
   - Bấm **+ Thêm hạng** cho mỗi hạng thêm; **+ Thêm phụ phẩm** cho vỏ, đá, hạt vỡ…
5. Xem ba ô tổng: **Vào**, **Ra**, **Hao hụt** (số kg, phần trăm, và định mức của công đoạn).
6. Bấm **Ghi lệnh**.

![Ghi lệnh sơ chế, hao hụt vượt định mức](anh/05-ghi-lenh-so-che.jpg)

**Khi hao hụt vượt định mức** (hoặc công đoạn chưa có định mức), ô hao hụt đổi màu, hiện thêm ô **Lý do hao hụt (trình Giám đốc duyệt)** và nút đổi thành **Ghi lệnh, trình duyệt**. Ghi lý do rõ ràng (ví dụ "hàng ẩm, nhiều tạp chất") rồi bấm.

Sau đó các lô ra ở trạng thái **Chờ Giám đốc duyệt hao hụt**: còn nằm trong kho nhưng chưa chuyển khu, sơ chế tiếp hay xuất kho được.

- Giám đốc duyệt: lô ra dùng được bình thường.
- Giám đốc từ chối: lô ra bị huỷ, hàng trả về các lô vào. Bạn xem lý do ở cột **Trạng thái** của bảng **Lệnh sơ chế**, rồi ghi lại lệnh cho đúng.

Mạ băng thủy sản làm hàng nặng thêm; ô hao hụt hiện "Tăng khối (lớp băng)" và không so định mức.

Lô ra nhớ nguồn gốc theo đúng tỷ lệ khối lượng các lô vào. Mở một lô ra, phần **Đường đi của hàng** cho thấy lệnh sơ chế và các lô vào:

![Đường đi của hàng qua lệnh sơ chế](anh/07-duong-di-cua-hang.jpg)

Trang **Kho và tồn kho** tách tồn theo loại (nguyên liệu, thành phẩm, phụ phẩm), theo hạng và trạng thái:

![Tồn theo khu và hạng, có lô chờ duyệt](anh/08-ton-theo-hang.jpg)

---

## 4. Xuất kho cho lô xuất

**Khi nào:** lấy hàng trong kho đóng vào container cho một lô xuất. Lô xuất phải ở trạng thái **đang đóng gói**.

1. Vào menu **Kho**, bấm **Xuất kho cho lô xuất →**. Chọn kho của bạn.
2. **Lô xuất (đang đóng gói)**: chọn lô. Phần mềm hiện khối lượng hợp đồng, dung sai, đã phân bổ, còn thiếu và ngày tàu dự kiến.
3. Bảng lô tồn chỉ hiện các lô xuất được cho lô xuất này: cùng mặt hàng, cùng loại giao dịch, đã sẵn sàng, không phải phụ phẩm, chưa quá hạn. Cà phê đi EU chỉ hiện lô đủ EUDR. Lô có hạn dùng sớm xếp lên trước.
4. Đánh dấu các lô tồn lấy hàng, ghi **Xuất (kg)**.
5. Xem ô **Xuất phiếu này** (không vượt khối lượng hợp đồng cộng dung sai) và ô **Quy về lô mua** (phần mềm tính sẵn mỗi lô mua góp bao nhiêu kg).
6. Ghi **Biển số xe**, **Số container**, **Ghi chú**. Bấm **Ghi phiếu xuất**.

![Ghi phiếu xuất kho cho lô xuất](anh/09-phieu-xuat-kho.jpg)

Phần mềm trừ hàng khỏi lô tồn và ghi các dòng phân bổ (theo từng lô mua) sang lô xuất. Các dòng này chờ Trưởng phòng KD duyệt. Cột **Quy về lô mua** trong bảng **Phiếu xuất kho** hiện từng dòng "chờ duyệt" hay "đã duyệt".

---

## 5. Chuyển kho

**Khi nào:** chở hàng từ kho này sang kho khác (ví dụ từ kho thu mua ở Đắk Lắk về kho Cát Lái). Trong cùng một kho thì dùng chuyển khu.

**Thủ kho của kho đi:**

1. Vào **Kho** → **Chuyển kho →**. Chọn kho của bạn.
2. Chọn **Lô tồn**, **Kho đến**, **Khối lượng chuyển (kg)**, **Ngày chuyển**, **Biển số xe**.
3. Bấm **Ghi phiếu chuyển**.

Hàng trừ khỏi lô tồn ngay và ở trạng thái "đang đi đường". Khi kho đến chưa nhận, bạn còn **Huỷ** được phiếu (ghi lý do), hàng về lại lô tồn.

![Kho đi ghi phiếu chuyển kho](anh/11-phieu-chuyen-kho.jpg)

**Thủ kho của kho đến:**

1. Vào **Kho** → **Chuyển kho →**, chọn kho của bạn. Phiếu chuyển đến hiện trong bảng **Phiếu chuyển đi và chuyển đến**.
2. Khi xe tới, cân lại, bấm **Cân và nhận**.
3. Chọn **Khu nhận** (vẫn theo quy tắc khu EUDR, kho lạnh, sức chứa), ghi khối lượng cân lại, ngày, số bao. Bấm **Nhận**.

Phần mềm sinh một lô tồn mới ở kho đến, cùng mặt hàng, hạng và cùng nguồn gốc lô mua. Không nhận được nhiều hơn số đã gửi. Phần thiếu được ghi là hao hụt vận chuyển trên phiếu.

![Kho đến cân lại và nhận](anh/12-kho-den-nhan.jpg)

---

## 6. Kiểm kê tháng

**Khi nào:** mỗi tháng một lần, đếm lại toàn bộ hàng trong kho.

1. Vào **Kho** → **Kiểm kê tháng →**. Chọn kho của bạn.
2. Chọn **Ngày đếm**, bấm **Mở đợt kiểm kê**. Phần mềm chụp lại số trên sổ của mọi lô tồn còn hàng lúc đó. Mỗi kho chỉ có một đợt chưa xong.
3. Đi đếm từng lô, ghi số kg đếm được vào bảng (có thể ghi chú từng lô). Bấm **Lưu số đếm** bao nhiêu lần cũng được.
4. Đếm đủ mọi lô thì bấm **Chốt kiểm kê**.

![Thủ kho ghi số đếm](anh/13-kiem-ke-ghi-so-dem.jpg)

Sau khi chốt:

- Không lô nào lệch quá 0,5%: sổ kho được điều chỉnh theo số đếm ngay.
- Có lô lệch hơn 0,5%: đợt chờ Kế toán trưởng duyệt. Kế toán trưởng duyệt thì sổ điều chỉnh; trả lại thì sổ giữ nguyên, bạn mở đợt mới để đếm lại.

Hàng vẫn ra vào bình thường trong lúc đếm. Phần mềm chỉ điều chỉnh phần chênh giữa số đếm và số sổ lúc mở đợt, nên không lệch vì các phiếu ghi trong lúc đếm.

Có thể đếm bằng điện thoại ngay trong kho:

<img src="anh/15-dien-thoai-kiem-ke.jpg" alt="Kiểm kê trên điện thoại" width="300">

---

## 7. Kho lạnh và hạn dùng

**Ghi nhiệt độ:** mỗi khu kho lạnh ít nhất 2 lần mỗi ngày.

1. Vào **Kho** → **Kho lạnh, hạn dùng →**.
2. Ở khung của từng khu, ghi **Nhiệt độ (°C)** (ví dụ −20), bấm **Ghi nhiệt độ**.
3. Nếu nóng hơn −18 °C, ô ghi chú đổi thành **Việc đã làm (bắt buộc khi nóng)**: ghi đã làm gì (kiểm tra máy, đóng cửa, gọi thợ…). Lần nóng được lưu vào nhật ký để kiểm tra sau.

Quên ghi thì ghi bù được trong 48 giờ. Bảng 14 ngày dưới mỗi khu cho thấy ngày nào ghi thiếu, ngày nào có lần nóng.

![Ghi nhiệt độ kho lạnh](anh/16-kho-lanh.jpg)

<img src="anh/18-dien-thoai-kho-lanh.jpg" alt="Ghi nhiệt độ trên điện thoại" width="300">

**Hạn dùng:** bảng **Lô có hạn dùng, hạn sớm trước** ở cuối trang. Lô còn 30 ngày trở xuống được đánh dấu gần hết hạn, nên xuất trước. Lô đã quá hạn không xuất kho được.

---

## 8. Xác nhận phiếu của kho đối tác

Kho thuê và kho của nhà cung cấp tự ghi phiếu nhận hàng, sơ chế, xuất kho qua trang "Kho của tôi". Phiếu của họ chỉ vào sổ kho Vạn Thuận khi bạn (thủ kho được giao kho đó) hoặc nhân viên thu mua xác nhận.

1. Vào **Kho** → **Phiếu kho đối tác →**. Lọc **Trạng thái**: **Chờ xác nhận**.
2. Đối chiếu từng phiếu với phiếu cân, ảnh chụp, hoặc gọi điện cho kho.
3. Đúng thì bấm **Xác nhận**: phần mềm lập phiếu thật (PNH, LSC hoặc PXK) như khi bạn tự ghi.
4. Sai thì ghi **Lý do trả lại** (ít nhất 3 chữ) và bấm **Trả lại**. Kho đối tác thấy lý do và gửi lại phiếu khác.

![Xác nhận phiếu kho đối tác](anh/22-xac-nhan-phieu-doi-tac.jpg)

Lúc xác nhận, phần mềm kiểm lại mọi quy tắc (khu, EUDR, định mức, tồn). Phiếu đã hợp lệ lúc gửi nhưng nay không còn hợp lệ (ví dụ hàng đã bị dùng) thì báo lỗi; khi đó trả lại phiếu.

---

## 9. Huỷ phiếu ghi nhầm

Phiếu đã ghi không sửa được. Ghi nhầm thì huỷ rồi ghi lại:

1. Ở bảng phiếu (nhận hàng, xuất kho, chuyển kho), bấm **Huỷ** ở dòng phiếu.
2. Ghi **Lý do huỷ**, bấm **Xác nhận**.

| Phiếu | Huỷ được khi |
|---|---|
| Phiếu nhận hàng | Hàng của phiếu chưa bị chuyển, tách, sơ chế hay xuất |
| Phiếu xuất kho | Lô xuất còn đang đóng gói. Huỷ cả phiếu, hàng về lại lô tồn |
| Phiếu chuyển kho | Kho đến chưa nhận |

Lệnh sơ chế không huỷ được bằng tay. Lệnh chờ duyệt mà sai thì báo Giám đốc từ chối.

---

## 10. Lỗi thường gặp

| Phần mềm báo | Nghĩa là | Làm gì |
|---|---|---|
| Cà phê đủ EUDR chỉ được vào khu đủ EUDR | Chọn sai khu | Chọn khu đủ EUDR |
| (Tên khu) là khu đủ EUDR, chỉ nhận cà phê đủ EUDR | Đưa hàng thường vào khu đủ EUDR | Chọn khu thường |
| Thủy sản chỉ được vào kho lạnh | Chọn sai khu | Chọn khu kho lạnh |
| Lô cà phê chưa thu gom nên chưa biết đủ hay không đủ EUDR | Lô mua chưa có phiếu thu gom | Nhờ nhân viên thu mua ghi thu gom trước |
| (Tên khu) chỉ còn chỗ cho … kg | Khu sắp đầy | Chọn khu khác, hoặc nhờ Trưởng phòng KD khai thêm khu |
| (Tên khu) đã ngừng dùng | Khu đã bị ngừng | Chọn khu khác |
| Bạn chưa được giao kho này | Chưa được giao kho | Nhờ Trưởng phòng KD giao kho |
| (Không thấy khung ghi phiếu) | Chưa được giao kho | Nhờ Trưởng phòng KD giao kho |
| (Không thấy lô tồn khi xuất kho) | Lô đang chờ duyệt, là phụ phẩm, quá hạn, khác mặt hàng hoặc loại giao dịch, hoặc không đủ EUDR khi đi EU | Mở lô tồn xem trạng thái |
| (Không trộn được các lô) | Khác mặt hàng, nhãn EUDR, loại giao dịch, hoặc hàng môi giới khác nhà cung cấp | Tách thành nhiều lệnh |

![Ví dụ: chọn sai khu, phần mềm chặn](anh/02-nhan-hang.jpg)
