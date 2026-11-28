# Nhật ký vai: Kho dữ liệu chung

> Hiện do: **TK 1** (anh 28/11 chia việc — `docs/VIEC_CHUNG.md`; Giao ban hoãn) · Làm ở: repo · file giữ: `js/22k`, `29-kho`, `32`, `36`, `73`, `93`, `94`, `95`, `99h`, phần nạp `22-so-lieu`; `docs/COT_FILE_MAU.md`, `TU_DIEN_TRUONG.md`.
> **Mẫu mục** như `APP.md` (thêm ở ĐẦU danh sách, không dữ liệu khách).

### 29/11/2026 — TK 1 · PHIÊN (K5, K1 3.578, K6)
- Đã làm: K5 `tests/t425.js` khớp tổng giữa các báo cáo Sao kê — 20/20, không lệch (PR #607) · K1 3.578 nạp cả bộ đọc song song 2 file, 11,3 → 6,1 s (t426) · K6 lưu trữ hộp thư (99 → 5 dòng) + mục máy thật trước 3.540 (580 → 123 KB) (PR #608).
- Đang dở: —
- Bước tiếp: K2 (đề xuất đóng — Nạp & KT đã kiểm NQH / khoanh / KHĐ ↔ Mẫu 31, tổ ↔ danh sách tổ; chờ anh) · K3 gói số liệu B1 · K4 QT-C-09 · K7 soát số thật Drive · K8 sau V1.
- Chờ ai: anh (K2, V1 thử máy thật).
- Lưu ý / bẫy: (1) Máy thử phải cài ĐỦ `tests/lib` (README dòng 9–11) — thiếu jsQR / qrcode / framework7 thì 14 phép trượt "ENOENT", không phải lỗi mã. (2) `XLSX.read` 4,1 s / Mẫu 31 6 MB là giới hạn SheetJS 0.18.5 (bản mới không có trên CDN đã duyệt). (3) Không sửa `taogia.py` để thêm trường hợp — bổ sung trong trình duyệt như t425 (nhiều phép thử dựa vào chuỗi ngẫu nhiên cũ). (4) Số phép thử: TK 2 cũng đặt tên t4xx — fetch main trước khi đặt tên.
