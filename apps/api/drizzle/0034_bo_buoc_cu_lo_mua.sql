-- Lô mua bỏ hai bước "sơ chế" và "nhập kho" kiểu cũ: sơ chế, nhập kho làm ở phân hệ Kho.
-- Lô đang ở hai trạng thái cũ quay về "thu_gom" (đang hoạt động); hao hụt đã ghi vẫn giữ.
UPDATE "purchase_lots" SET "status" = 'thu_gom' WHERE "status" IN ('da_so_che', 'da_nhap_kho');
