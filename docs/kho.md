# Kho và sơ chế

Theo "Thiết kế phân hệ Kho và Sơ chế" (KS-1..9). Bước K1: kho, khu, nhận hàng, tồn kho, chuyển khu. Bước K2: lệnh sơ chế, định mức hao hụt, truy xuất qua sơ chế. Bước K3a: phiếu xuất kho cho lô xuất.

## Khu
- Mỗi kho, xưởng (danh mục cơ sở) chia thành khu. Loại khu: khu thường, khu đủ EUDR, kho lạnh; có thể ghi sức chứa.
- Cà phê đủ EUDR chỉ vào khu đủ EUDR; khu đủ EUDR chỉ nhận cà phê đủ EUDR. Thủy sản chỉ vào kho lạnh.
- Không nhận quá sức chứa của khu. Khu còn hàng không ngừng dùng được.

## Thủ kho
- Vai trò mới Thủ kho (bắt buộc đăng nhập 2 lớp). Trưởng phòng KD hoặc Ban Giám đốc giao thủ kho cho từng kho.
- Thủ kho chỉ ghi phiếu ở kho mình được giao.

## Lô tồn và nhận hàng
- Phiếu nhận hàng: mỗi chuyến xe một phiếu (cân tại kho, số bao, độ ẩm). Mỗi phiếu sinh một lô tồn nguyên liệu, mang 100% nguồn gốc từ lô mua.
- Phần mềm so tổng đã nhận với tổng thu gom của lô mua: nhận nhiều hơn quá 1% thì cảnh báo; không chặn.
- Huỷ phiếu (kèm lý do) chỉ khi hàng của phiếu chưa bị chuyển, tách hay dùng.
- Chuyển khu trong cùng kho: chuyển cả lô giữ nguyên mã; chuyển một phần thì tách thành lô tồn mới, cùng tỷ lệ nguồn gốc.
- Sổ kho (stock_moves) chỉ ghi thêm, chặn sửa, xoá trong cơ sở dữ liệu.

## Sơ chế (K2)
- Lệnh sơ chế (LSC-YYYY-NNNN): thủ kho được giao ghi; nhiều lô tồn vào, nhiều dòng ra theo hạng, cộng phụ phẩm. Vào = ra + phụ phẩm + hao hụt.
- Trộn (KS-1): cùng kho, cùng mặt hàng, cùng nhãn EUDR, cùng loại giao dịch. Hàng môi giới chỉ trộn các lô của cùng một nhà cung cấp. Phụ phẩm không vào sơ chế (KS-8).
- Công đoạn theo ngành (cà phê: phơi, sấy, xát, sàng phân loại, tách màu, đánh bóng, đóng bao; gia vị; thủy sản). Mạ băng (thủy sản) được tăng khối lượng, không xét định mức.
- Định mức hao hụt: Giám đốc, Phó Giám đốc đặt theo ngành và công đoạn (quyền SO_CHE_DINH_MUC).
- Vượt định mức, hoặc công đoạn chưa có định mức (KS-3): thủ kho phải ghi lý do; lô ra ở trạng thái "chờ duyệt", không chuyển khu, không sơ chế tiếp. Giám đốc, Phó Giám đốc (SO_CHE_DUYET) duyệt thì lô ra dùng được; từ chối (kèm lý do) thì lô ra bị huỷ, hàng trả lại các lô vào.
- Nguồn gốc lô ra (KS-2): trộn theo tỷ lệ khối lượng các lô vào. Trang lô tồn có "Đường đi của hàng": lần ngược qua các lệnh sơ chế, các lần tách lô, về phiếu nhận hàng và lô mua (GET /kho/lo-ton/:id/truy-xuat).
- Bảng tồn tách theo loại (nguyên liệu, thành phẩm, phụ phẩm), hạng và trạng thái.

## Xuất kho cho lô xuất (K3a, KS-5)
- Phiếu xuất kho (PXK-YYYY-NNNN): thủ kho được giao chọn một lô xuất đang đóng gói và các lô tồn ở kho mình, ghi khối lượng, xe, container.
- Lô tồn xuất được: sẵn sàng (không chờ duyệt hao hụt), không phải phụ phẩm, cùng mặt hàng và loại giao dịch với lô xuất; cà phê đi EU phải đủ EUDR. Không xuất quá khối lượng hợp đồng cộng dung sai.
- Phần mềm quy khối lượng về từng lô mua theo tỷ lệ nguồn gốc của lô tồn và ghi thành dòng phân bổ trên lô xuất (gắn mã phiếu). Các dòng này vẫn chờ Trưởng phòng KD duyệt; chia lô, đồng ý của nhà cung cấp, chứng từ, truy xuất, quyết toán đọc như trước.
- Lô mua đã nhận vào kho thì không phân bổ thẳng nữa. Dòng phân bổ từ phiếu xuất không huỷ lẻ: thủ kho huỷ cả phiếu (khi lô xuất còn đóng gói), hàng trở về lô tồn. Huỷ lô xuất cũng huỷ các phiếu xuất còn hiệu lực.
- Truy xuất của lô xuất ghi các kho đã nhận hàng của lô mua.

## Chuyển kho (K3b)
- Phiếu chuyển kho (CK-YYYY-NNNN): thủ kho của kho đi chọn lô tồn sẵn sàng, kho đến (khác kho đi; trong cùng kho thì dùng chuyển khu), khối lượng, xe. Hàng trừ khỏi lô tồn ngay và "đang đi đường".
- Thủ kho của kho đến cân lại, chọn khu (vẫn theo quy tắc khu: EUDR, kho lạnh, sức chứa) và nhận. Phần mềm sinh lô tồn mới ở kho đến, cùng mặt hàng, hạng, loại giao dịch, EUDR và cùng nguồn gốc lô mua. Không nhận nhiều hơn số đã gửi; phần thiếu là hao hụt vận chuyển, ghi trên phiếu.
- Khi chưa nhận, kho đi huỷ được phiếu (ghi lý do), hàng về lại lô tồn.
- Truy xuất lô nhận về có bước "Chuyển kho" rồi đi tiếp về lô ở kho đi.

## Kiểm kê tháng (K3b, KS-6)
- Thủ kho mở đợt (KK-YYYY-NNNN) cho kho mình; mỗi kho chỉ một đợt chưa xong. Mở đợt thì chụp số sổ của mọi lô tồn còn hàng.
- Thủ kho ghi số đếm từng lô (lưu nhiều lần được), rồi chốt khi đã đếm đủ.
- Không lô nào lệch quá 0,5%: sổ điều chỉnh ngay. Có lô lệch hơn: chờ Kế toán trưởng (KIEM_KE_DUYET) duyệt thì điều chỉnh, trả lại (ghi lý do) thì sổ giữ nguyên và thủ kho mở đợt mới để đếm lại.
- Điều chỉnh theo phần chênh (đếm trừ sổ lúc mở), nên hàng ra vào trong lúc đếm vẫn giữ đúng. Mỗi điều chỉnh là một dòng "kiểm kê" trong sổ kho của lô.

## Kho lạnh và hạn dùng (K3c, KS-9)
- Thủ kho ghi nhiệt độ từng khu kho lạnh ít nhất 2 lần mỗi ngày (ghi bù được trong 48 giờ). Nóng hơn −18 °C thì phải ghi việc đã làm; lần nóng được lưu vào nhật ký.
- Trang /kho/kho-lanh: lần đo mới nhất, bảng 14 ngày (số lần ghi, nhiệt độ cao nhất), số ngày ghi thiếu và ngày có lần nóng.
- Hạn dùng: thủy sản bắt buộc ghi khi nhận hàng, mặt hàng khác tuỳ chọn; hạn phải sau ngày nhận. Lô tách và lô chuyển kho mang theo hạn; đầu ra sơ chế lấy hạn sớm nhất của các lô vào, hoặc hạn thủ kho ghi (ví dụ sau cấp đông).
- Lô có hạn xếp hạn sớm trước; còn 30 ngày trở xuống là gần hết hạn. Phiếu xuất kho gợi ý lô hạn sớm trước và không cho xuất lô đã quá hạn.

## Phí lưu kho, phí sơ chế (K4a, KS-7)
- Kế toán (KHO_CHI_PHI: kế toán viên, Kế toán trưởng) ghi phiếu phí (PK-NNNN) theo hoá đơn, trang /kho/chi-phi. Phí không phải USD thì ghi tỷ giá; phiếu lưu cả số gốc và số quy USD.
- Phí lưu kho: chọn kho và kỳ đã qua (tối đa 366 ngày). Phần mềm cộng kg × ngày của mọi lô tồn ở kho trong kỳ (số tồn cuối mỗi ngày, theo ngày ghi trên phiếu nhận, xuất, sơ chế, chuyển, kiểm kê), quy về lô mua theo tỷ lệ nguồn gốc và chia số tiền theo đó.
- Phí sơ chế: chọn lệnh sơ chế (không chọn được lệnh bị từ chối). Chia theo kg mỗi lô mua đưa vào lệnh.
- Đơn giá thuê kho (theo tấn mỗi tháng) do Trưởng phòng KD hoặc Ban Giám đốc khai; nút "Xem hàng nằm kho trong kỳ" cho tấn bình quân và số tiền gợi ý.
- Quyết toán lô xuất: phần phí của một lô mua chia tiếp theo kg đã xuất cho lô xuất, trên tổng kg đã xuất cho mọi lô xuất cộng kg còn trong kho (trừ phụ phẩm). Phụ phẩm và hao hụt không gánh phí riêng. Mua đứt: hai dòng "Phí lưu kho phân bổ", "Phí sơ chế phân bổ" trừ vào biên. Môi giới: nhà cung cấp chịu, chỉ hiện để theo dõi.
- Huỷ phiếu phí phải ghi lý do; không huỷ được khi phí đã vào một bản quyết toán. Ghi phiếu mới cho lô đã lập quyết toán thì phần mềm báo để kế toán biết.
- Không ghi lại phí kho, phí sơ chế ở lịch thu chi của lô để khỏi tính hai lần.

## Cổng kho đối tác (K4b, KS-4)
- Đối tác mang vai "kho" được mời tài khoản cổng vai Kho đối tác (KHO_DOI_TAC, bắt buộc 2 lớp). Nhà cung cấp có kho riêng (hình thức "của nhà cung cấp") dùng luôn tài khoản cổng nhà cung cấp.
- Trang /cong/kho: chỉ thấy kho mà đối tác của mình sở hữu (thuê, của nhà cung cấp). Ghi phiếu nhận hàng, lệnh sơ chế, phiếu xuất kho đúng khuôn của thủ kho. Kho của nhà cung cấp chỉ nhận lô mua của chính nhà cung cấp đó. Lô xuất chỉ hiện mã, mặt hàng, thị trường.
- Khi gửi, phần mềm chạy thử phiếu theo đúng quy tắc kho (khu EUDR, kho lạnh, sức chứa, cân bằng khối lượng, hạn dùng, hợp đồng lô xuất) rồi bỏ, nên lỗi hiện ngay. Phiếu đúng thành PDT-YYYY-NNNN, chờ xác nhận; chưa vào tồn.
- Trang /kho/doi-tac: thủ kho được giao kho đó hoặc nhân viên thu mua (KHO_XAC_NHAN_DOI_TAC) xác nhận thì phần mềm lập phiếu thật (PNH, LSC, PXK) như thủ kho ghi, người xác nhận đứng tên; hoặc trả lại kèm lý do. Đối tác rút lại được phiếu chưa xác nhận.

## Bỏ bước "sơ chế", "nhập kho" cũ trên lô mua (Giám đốc đồng ý 10/12/2026)
- Lô mua chỉ còn ghi thu gom (phiếu theo hộ, thửa, chuyến tàu, hoặc ghi tay) và huỷ. Trạng thái chỉ còn "Đang thu gom" và "Đã huỷ". POST /lo-mua/:id/su-kien chỉ nhận loai "thu_gom".
- Sơ chế, nhập kho làm ở phân hệ Kho: phiếu nhận hàng, lệnh sơ chế (hao hụt ghi trên lệnh), phiếu xuất kho. Kho thuê, kho nhà cung cấp ghi qua cổng kho đối tác.
- Hàng đi thẳng không qua kho (ví dụ nhà cung cấp giao thẳng ra cảng) vẫn phân bổ thẳng từ lô mua sang lô xuất, không cần bước sơ chế; khối lượng dùng được là khối lượng thu gom. Lô mua đã cân vào kho thì chỉ đi bằng phiếu xuất kho (như trước).
- Khi ghi thu gom tay có thể chọn nơi nhận hàng; truy xuất của lô xuất ghi nơi này cùng các kho đã nhận hàng.
- Phiếu thu gom không huỷ được khi hàng của lô đã nhận vào kho hoặc đã phân bổ cho lô xuất.
- Không còn mốc "thôi thu gom", nên phiếu nhận hàng chỉ cảnh báo khi nhận nhiều hơn thu gom quá 1%.
- Di trú 0034: lô mua đang ở trạng thái cũ (đã sơ chế, đã nhập kho) chuyển về "Đang thu gom"; hao hụt đã ghi giữ nguyên.
