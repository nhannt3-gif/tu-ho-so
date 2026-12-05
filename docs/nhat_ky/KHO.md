# Nhật ký vai: Kho dữ liệu chung

> Hiện do: **TK 1** (anh 28/11 chia việc — `docs/VIEC_CHUNG.md`; Giao ban hoãn) · Làm ở: repo · file giữ: `js/22k`, `29-kho`, `32`, `36`, `73`, `93`, `94`, `95`, `99h`, phần nạp `22-so-lieu`; `docs/COT_FILE_MAU.md`, `TU_DIEN_TRUONG.md`.
> **Mẫu mục** như `APP.md` (thêm ở ĐẦU danh sách, không dữ liệu khách).

### 05/12/2026 khuya — TK 1 · BÀN GIAO
- Đã làm: gộp #685 (kế hoạch phân công `VIEC_CHUNG.md` mục 2b, t435, kiểm 10C phía giao ban: mới 34 tổ / 37 file, cũ 13 tổ). Hồi quy 3.619: 314/315 (t192 trượt do lỗi `p10c` của TK 2). Anh mở host `cdn.sheetjs.com` cho môi trường; xác nhận lại rủi ro dense SheetJS.
- Đang dở: —
- Bước tiếp: so số ô 10C trên app khi anh báo; kiểm T1 khi TK 2 làm (số dòng trước / sau).
- Chờ ai: TK 2 (sửa `p10c`, KH T1); anh (số ô 10C, K6, tk0).
- Lưu ý / bẫy: phiên TK 1 không được chạy lệnh tải file thư viện ngoài, cũng không được đưa nhánh về main kiểu đặt lại + đẩy đè → dùng `git merge --ff-only origin/main`. Máy thử mới phải cài đủ `tests/lib` (tesseract, heic-to) — thiếu thì 9 phép trượt ENOENT.

### 05/12/2026 tối — TK 1 · BÀN GIAO (tư vấn / kiểm tra)
- Đã làm: gộp #678 / #680 / #683; đính chính số bộ nhớ (đo có dọn rác: app giữ ≈ 85–105 MB); `KY_THUAT_MOI_0512.md` (T1–T8, anh chốt mục 4); **T2 xong**: `tests/t435.js` bố cục bản in 44 mẫu + `chuan_lay.js` thêm `trang` (đổi từ t434 vì trùng TK 2); kế hoạch phân công `VIEC_CHUNG.md` mục 2b.
- Đang dở: PR #685 chờ anh "gộp".
- Bước tiếp: việc 2 mục 2b (kiểm 10C đếm theo mã tổ); kiểm T1 khi TK 2 làm; đánh giá định kỳ.
- Chờ ai: anh (gộp #685; số ô 10C trên app; cấu hình máy cho T6; K6 / tk0 TK 2 hỏi).
- Lưu ý / bẫy: `hoiquy.sh doi` dò theo bản ĐÃ COMMIT — phép mới chưa commit không được chạy / ghi mốc. Host `cdn.sheetjs.com` bị chặn ở máy TK 1. SheetJS ≥ 0.19 đổi dạng `dense` → `slSuaRef` mất dòng nếu không sửa.

### 05/12/2026 — TK 1 · PHIÊN (đánh giá 3.616 + bàn giao TK 2)
- Anh 05/12: TK 1 nay **tư vấn, kiểm tra, đánh giá**; A9c 10C giao TK 2 (nạp bản sao qua app, chạy song song với giao ban) — ghi `DANH_GIA_0512.md` mục 7.
- Đã làm: `docs/DANH_GIA_0512.md` — đánh giá 3.578→3.616 so định hướng, đo bộ giả 25k món (mở app 1,0 s · đọc bộ 6,6 s · `MTT.chot` 2,8 s · bộ nhớ 529→1.085 MB khi mở 1 tháng ma trận · IDB 11,5 MB / tháng), bản đồ kho 3 ngăn + luật L1–L3, 15 mục thử máy thật gộp, đề xuất A12–A16. Không sửa code.
- Đang dở: —
- Bước tiếp: chờ anh duyệt A12–A16, điền mục 5; TK 2 xác nhận ở hộp thư.
- Chờ ai: anh (K2, 10C, A12–A16, buổi thử V1).
- Lưu ý / bẫy: số bộ nhớ là `usedJSHeapSize` chưa ép dọn rác — chỉ ước lượng; từ 03/12 TK 1 chỉ đọc, `js/` + `css/` do TK 2 giữ.

### 29/11/2026 — TK 1 · PHIÊN (K5, K1 3.578, K6)
- Đã làm: K5 `tests/t425.js` khớp tổng giữa các báo cáo Sao kê — 20/20, không lệch (PR #607) · K1 3.578 nạp cả bộ đọc song song 2 file, 11,3 → 6,1 s (t426) · K6 lưu trữ hộp thư (99 → 5 dòng) + mục máy thật trước 3.540 (580 → 123 KB) (PR #608).
- Đang dở: —
- Bước tiếp: K2 (đề xuất đóng — Nạp & KT đã kiểm NQH / khoanh / KHĐ ↔ Mẫu 31, tổ ↔ danh sách tổ; chờ anh) · K3 gói số liệu B1 · K4 QT-C-09 · K7 soát số thật Drive · K8 sau V1.
- Chờ ai: anh (K2, V1 thử máy thật).
- Lưu ý / bẫy: (1) Máy thử phải cài ĐỦ `tests/lib` (README dòng 9–11) — thiếu jsQR / qrcode / framework7 thì 14 phép trượt "ENOENT", không phải lỗi mã. (2) `XLSX.read` 4,1 s / Mẫu 31 6 MB là giới hạn SheetJS 0.18.5 (bản mới không có trên CDN đã duyệt). (3) Không sửa `taogia.py` để thêm trường hợp — bổ sung trong trình duyệt như t425 (nhiều phép thử dựa vào chuỗi ngẫu nhiên cũ). (4) Số phép thử: TK 2 cũng đặt tên t4xx — fetch main trước khi đặt tên.
