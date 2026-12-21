# Sổ khóa lưu nhỏ lẻ trên máy (tự sinh — `python3 tools/so_khoa_may.py`)

> Trạng thái vặt riêng từng máy (localStorage / sessionStorage): đang thu gọn / mở, hàng chờ, khóa Drive, công tắc cứu 1 máy… **Không** chứa dữ liệu chính
> (dữ liệu chính: kho chung D + kho file IndexedDB `luuFile` / `docFile`, đồng bộ Drive qua nhật ký đồng bộ). Mô tả ghi ở `tests/khoa_may.json`.
> Luật: khóa MỚI đặt tiền tố `tuhoso_`; khóa cũ giữ tên (đổi tên = mất trạng thái đã lưu trên máy anh). `tests/kiem.py` chặn khóa chưa ghi sổ (mốc 0).

| Khóa | Loại | Số chỗ | File dùng | Mô tả |
|---|---|---|---|---|
| `gdxmini_c` | local | 2 | 27-mini-gdx.js | Cửa sổ GDX mini: vị trí / cỡ chung |
| `gdxmini_max` | local | 2 | 27-mini-gdx.js | Cửa sổ GDX mini: đang phóng to |
| `gdxmini_t_` | local | 2 | 27-mini-gdx.js | Cửa sổ GDX mini: trạng thái từng cửa sổ (tiền tố + mã cửa sổ) |
| `tb_gon` | local | 3 | 23-dieu-huong.js | Thanh bên thu gọn 60 px (1 thu / 0 mở) |
| `tb_mo` | local | 2 | 23-dieu-huong.js | Nhóm thanh bên đang mở / đóng |
| `tuhoso_ban_tu` | phiên | 3 | 92-ban-moi.js | (phiên) Đã tự tải lại khi có bản mới — chống tải lặp |
| `tuhoso_caunoi` | local | 2 | 12d-scan-ocr-cau-noi.js | Cài đặt cầu nối OCR riêng máy (không đồng bộ) |
| `tuhoso_chup` | local | 2 | 32-kho-luu.js | Danh sách bản chụp kho dự phòng (tối đa 10) |
| `tuhoso_cn_an` | local | 3 | 12d-scan-ocr-cau-noi.js | Cầu nối: đã ẩn gợi ý cài (cũ, chỉ còn xóa) |
| `tuhoso_cn_ban` | local | 3 | 12d-scan-ocr-cau-noi.js | Cầu nối: đã cài bộ cài bản 2 |
| `tuhoso_dbk` | local | 3 | 36-dong-bo-khoi.js | Công tắc cứu 1 máy: tắt đồng bộ danh sách hồ sơ qua nhật ký ("tat") |
| `tuhoso_dbn` | local | 3 | 36b-dong-bo-nhat-ky.js | Công tắc cứu 1 máy: tắt đồng bộ nhật ký thay đổi ("tat") |
| `tuhoso_dbn_nk` | local | 2 | 36b-dong-bo-nhat-ky.js | Nhật ký vài lần đồng bộ gần nhất (xem lỗi) |
| `tuhoso_ddoi` | local | 1 | 36d-drive-doi.js | Công tắc cứu 1 máy: tắt đọc đổi Drive ("tat") |
| `tuhoso_ddoi_tok` | local | 3 | 36d-drive-doi.js | Mốc đọc đổi Drive (pageToken) |
| `tuhoso_do` | local | 2 | 68-do-toc-do.js | Đo tốc độ: phiên này + phiên trước |
| `tuhoso_drtk` | local | 4 | 06c-drive.js | Phiên đăng nhập Drive (token tạm) của máy |
| `tuhoso_dt_xem` | local | 2 | 66-dt-may.js | Ngày xem văn bản (giữ bản đã xem trong ngày) |
| `tuhoso_e1_thu` | local | 1 | 94-may-that.js | Phép thử tự động: bỏ chặn mở nhiều trang |
| `tuhoso_gdx` | local | 2 | 04b-hom-nay.js | Giao dịch xã đang chọn ở Hôm nay |
| `tuhoso_gdx_nhatky` | local | 2 | 26-giao-dich-xa.js | Nhật ký thao tác Giao dịch xã trên máy |
| `tuhoso_hang` | local | 7 | 07-cccd.js · 12-scan.js | Hàng chờ đẩy ảnh scan lên Drive |
| `tuhoso_hs_noi_mau` | local | 2 | 04b-hom-nay.js | Mẫu hồ sơ nổi (HSSV) chọn gần nhất |
| `tuhoso_ln` | local | 3 | 12b-scan-dien-thoai.js | Lưu nhanh ra thư mục máy: cài đặt |
| `tuhoso_ln_cho` | local | 7 | 34-luu-ngan.js | Lưu ngăn: còn ngăn chưa ghi IndexedDB → lần mở sau đọc IndexedDB trước |
| `tuhoso_loi` | local | 2 | 67-nhat-ky-loi.js | Nhật ký lỗi trên máy (100 lỗi gần nhất) |
| `tuhoso_luu` | local | 3 | 34-luu-ngan.js | Công tắc quay lại cách lưu cũ ("cu") |
| `tuhoso_may` | local | 2 | 17-dong-bo-cai-dat.js | Mã máy (sinh 1 lần, phân biệt máy khi đồng bộ) |
| `tuhoso_quet_chon` | local | 2 | 99n0-quet-chung.js | 3.674 dịch vụ quét chung QUET: loại + nguồn chọn lần trước ở hộp Quét gì? — riêng máy này |
| `tuhoso_scc_chan` | local | 2 | 99n-scan-cccd.js | Scan CCCD (js/99n): nhật ký lần giữ lại bản scan khi máy khác gửi lệnh xóa không qua Thùng rác (20 lần gần nhất) |
| `tuhoso_scc_dem` | local | 2 | 99n-scan-cccd.js | Scan CCCD (js/99n): số bản CCCD (cả Thùng rác, dấu xóa hẳn) lần trước — giảm > 10 thì báo |
| `tuhoso_scc_xem` | local | 2 | 99n-scan-cccd.js | 3.674 Scan CCCD: kiểu xem (Bảng / Danh sách / Cây), nhóm ngày, khung xem, cột sắp — riêng máy này |
| `tuhoso_thu_may` | local | 2 | 94-may-that.js | Thử máy thật: kết quả trên máy |
| `tuhoso_v1` | local | 12 | 02-nen.js · 06b-xoa-nhieu.js · 34-luu-ngan.js | Bản đọc nhanh kho chung D lúc mở app (dữ liệu chính ở IndexedDB) |
