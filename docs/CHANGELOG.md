# CHANGELOG — Tủ hồ sơ

Ghi theo từng bản. Chi tiết lỗi/rủi ro và mã số (L1, R1, N1…) xem `docs/REVIEW.md`.

---

## 3.698 — 30/12/2026 — Nạp Mẫu 31: báo rõ đọc đúng “Mẫu 31 mới” + đếm khách có sổ 105 / số tổ
- **Anh nêu:** cần ghi chú ngay ở bước nạp để biết app nhận đúng Mẫu 31 mới (1 truy vấn, có điểm GD + TK 105) và đọc **đủ** 105 + tổ — tiền đề trước khi bỏ Mẫu 18.
- `slPhanTich` (js/22-so-lieu.js): file loại `hstd` tính thêm `kq.mau31Moi` (có cột điểm GD + TK 105), `kq.so105` (số khách có số sổ 105), `kq.soTo` (số tổ phân biệt) — chỉ là cờ hiển thị, KHÔNG đổi cách đọc/ghi dữ liệu.
- `slTrangThai` (js/22k-nap-kt.js): ô **Kiểm tra** của bảng xem trước, với file Mẫu 31, ghi “✓ Mẫu 31 mới — đọc được N khách có sổ 105, M tổ”; Mẫu 31 cũ (thiếu TK 105 / điểm GD) thì nhắc “⚠ Mẫu 31 cũ”.
- **Chưa đụng Mẫu 18:** bản này chỉ thêm ghi chú; bỏ hẳn Mẫu 18 để bản sau (anh duyệt).
- **Phép thử:** mở rộng `tests/t493.js` (+2) — cờ `mau31Moi` (mới/cũ), đếm 1 khách có sổ 105 · 2 tổ.

## 3.697 — 29/12/2026 — Nạp 1 file Mẫu 31 mới (gồm điểm GD + TK 105)
- **Nguồn:** anh 28–29/12 "phần nạp cũ có 3 file chính, Mẫu 31, 18 và tổ, em nên xuất 1 file thay thế" + "nếu không quá khó nên làm luôn cho tiện". Lấy số liệu từ 1 câu truy vấn hệ thống (Mẫu 31 chi tiết) đã gồm **điểm GD + sổ/dư TK 105 + Ngày xuất**. Đối chiếu file thật 30/11: khớp Mẫu 31 chuẩn từng đồng (25.859 khế ước, dư nợ 758.904.696.648, lãi tồn 2.384.445.478), 0 lặp.
- **Nhận diện loại (js/22-so-lieu.js):** `hstd` (Mẫu 31) thêm cột bắt buộc `lai suat` + bỏ loại trừ `ma diem giao dich` (luật 3.120 cũ) → Mẫu 31 mới (có điểm GD + Lãi suất) vào đúng Mẫu 31; `dnct` (Mẫu 18) thêm `khong:['lai suat']` → Dư nợ chi tiết hẹp (không có cột Lãi suất, dù đôi khi có Ngày vay) vẫn vào đúng loại; Mẫu 31 cũ (không điểm GD) vẫn nhận đúng. (Chọn `lai suat` chứ không `muc vay`/`ngay vay`: mọi Mẫu 31 đều có Lãi suất, còn Mức vay thì bản tối giản thiếu và Ngày vay thì Dư nợ chi tiết đôi khi có.) 105 app tự đọc từ cột trong Mẫu 31 (không cần Mẫu 18); số tổ viên giữ nguyên cách tính `toKhach`/`toSoTo` (anh chốt đang chính xác).
- **Điểm GD của tổ (js/22g-to.js):** `chung` lấy mã + tên điểm GD từ chính dòng Mẫu 31 (diemTu='Mẫu 31'); KHÔNG lấy ngày GDXA ở đây — để `toDiem31` tính Ngày GDXA đa số như cũ (khuôn in / snapshot không đổi). File thật 30/11: 253 tổ lấy điểm từ Mẫu 31. File cũ không có cột điểm GD → suy luận như cũ, không đổi.
- **Không phá cũ:** vẫn nạp được bộ nhiều file (Mẫu 31 + Mẫu 18 + Danh sách tổ) như trước. CCCD/TK104/tổ viên thực tế (gồm chỉ gửi tiết kiệm) vẫn cần Danh sách tổ khi muốn chuyên sâu.
- **Mã:** js/22-so-lieu.js (SL_LOAI hstd/dnct), js/22g-to.js (chung + diemTu). **Phép thử:** t493 (9 ý — nhận diện 3 loại, nạp 1 file: 105 + điểm GD + số tổ viên).

## 3.696 — 28/12/2026 — Gom tất cả ghi chú về hôm nay
- **Nguồn:** anh 28/12 "em gom hết cái ghi chú vào hiện tại" → chọn "gom hết" (cách B).
- **📥 Gom về hôm nay** (hộp 📜): mọi mẩu các ngày trước — việc ▤ (cả đã xong), Note màu, 📓 họp, ghi chép kiểu cũ — chuyển sang hôm nay, giữ ngày gốc (`tuNgay`, chữ xám "từ dd/mm" trên mẩu và trong 📜). Ghi chép kiểu cũ cả khối tách thành từng dòng (dòng đầu dùng lại mẩu gốc — không xóa mẩu nào).
- Hỏi xác nhận trước khi gom; ↶ hoàn tác ngay; 📜 › **↩ Trả về ngày cũ** trả các mẩu đã gom về đúng ngày gốc sau này.
- **Mã:** js/04b8 (GCTC.gom / hoiGom / traVe / daGom), js/04b2 nhãn "từ dd/mm" trên Note. **Phép thử:** t492 thêm 2 ý (9 ý).

## 3.695 — 27/12/2026 — Ghi chú Hôm nay: xem tất cả · tìm lại · sao lưu
- **Nguồn:** anh 26/12 "em rà lại xem tất cả ghi chú cũ ghi ở đâu cho hiện ra lại". Rà mã: ghi chú gắn theo ngày tạo (phải bấm đúng ngày trên lịch); dòng xóa thường bỏ hẳn (chỉ ↶ lúc đó); bản sao lưu đầu ngày KHÔNG chứa ghi chú. Anh duyệt "Code 3.695 đủ 3 việc".
- **① 📜 Tất cả ghi chú** (nút cạnh ↶ ở tiêu đề sổ): mọi mẩu mọi ngày — ▤ việc, ⬚ Note, 📓 họp (chủ trì, kết luận), ghi chép cũ — nhóm theo ngày (mới trước), ô tìm (bỏ dấu), bấm → mở đúng ngày.
- **② ♻ Tìm ghi chú đã mất:** quét bản sao lưu đầu ngày (máy + Drive), _Hệ thống/lich.json + các phiên bản cũ Google Drive giữ, file thay đổi đồng bộ lịch (~30 ngày), bản cũ lúc chuyển lưu IndexedDB → mẩu không còn trong máy (mẩu anh đã xóa bỏ tích sẵn), ghi rõ nguồn đã quét → tích → Lấy lại về đúng ngày, bỏ dấu xóa. Chỉ thêm, không đè.
- **③ Sao lưu:** bản đầu ngày trong máy + dự phòng Drive mang theo ghi chú (chimuc.json không đổi); 🛟 So sánh đếm ghi chú thiếu, Lấy lại thêm (không lấy mẩu anh đã xóa).
- **Mã:** gói mới js/04b8-ghi-chu-tat-ca.js (GCTC); js/17 sao lưu; js/04b3 nút. **Phép thử:** t492 (7 ý).

## 3.694 — 26/12/2026 — Hôm nay tự mang việc chưa xong · Scan CCCD tổ trưởng mới nhất
- **Nguồn:** anh 26/12 "tab hôm nay mấy note cũ bị mất, nên có chức năng nếu chưa thực hiện xong cứ mang sang ngày tiếp theo" + "về cách lấy tổ trưởng còn lấy tổ cũ nên lấy tổ mới nhất". Anh duyệt "Code 3.694 cả 2 việc".
- **Kiểm "note cũ bị mất":** ghi chú gắn theo ngày tạo; trước chỉ nhắc việc chưa xong của ĐÚNG hôm qua và phải bấm tay → việc cách nhiều ngày không hiện ở hôm nay (vẫn còn ở ngày cũ trên lịch). Suy luận từ mã, chưa kiểm trên máy anh.
- **Hôm nay › ▤ Dòng:** mở hôm nay → việc chưa tick xong của các ngày trước (60 ngày, dòng có chữ) tự chuyển sang hôm nay, ngày cũ trước, giữ ngày gốc (tuNgay) + chữ "từ dd/mm"; báo "↪ Đã mang N việc…". Việc đã xong ở lại ngày cũ; xem ngày cũ trên lịch không chuyển gì (nút "→ Ngày này" cũ giữ cho ngày khác hôm nay). Note màu không tự mang (dùng 📌 Ghim).
- **Scan CCCD (sửa ③ của 3.693):** người hết vay / TT cũ → tổ GẦN NHẤT theo Mẫu 31 / Danh sách tổ + tên tổ trưởng HIỆN TẠI của tổ đó (Danh sách tổ mới nhất); chỉ hết dữ liệu mới lấy tổ lưu lúc quét. Chữ xám, rê chuột xem nguồn.
- **Phép thử:** t491 (6 ý); t474 sửa ý tổ trưởng.

## 3.693 — 24/12/2026 — Scan CCCD hiện gọn theo Scan cũ
- **Nguồn:** anh 23/12 "cách hiện của scan cũ thấy gọn hơn, ko có nhiều file rác… tinh chỉnh scan cccd mới để tiến tới bỏ cũ" (2 ảnh so sánh). Anh duyệt "Code 3.693 đủ 5 việc". Chỉ đổi cách hiện, không sửa dữ liệu.
- **① Chờ khai riêng:** bản chưa xác định người (chưa gắn khách) không nằm trong Tất cả → dải "⏳ N bản chờ khai ›" trên cùng, bấm để lọc ra khai.
- **② Cột Bảng theo Scan cũ:** Mã KH · Họ tên · Ấp · Tổ trưởng · Ngày · Trạng thái (✓ đủ / ⚠ cần khai, rê chuột xem lý do) · Lưu.
- **③ Tổ trưởng không trống:** không còn ở Danh sách tổ mới nhất (TT cũ / hết vay) → hiện tổ trưởng lưu lúc quét, chữ xám.
- **④ Chip gọn:** Tất cả · Tổ trưởng · Hộ vay; Chưa xác định gộp vào ⚠ Cần khai; Cần khai / TT còn thiếu CCCD / Trùng / Cần rà sau ô tìm, chỉ hiện khi có số.
- **⑤ Nhãn gọn:** TT / TP giữ; TT cũ · Khác · • vay · hết vay → 1 dấu ⓘ (rê chuột xem); ⚠ / 🔎 ở Bảng chuyển sang cột Trạng thái (Danh sách giữ như cũ).
- **Mã:** gói mới js/99n4-scan-cccd-gon.js (bọc SCC.thongTin / tinh / chipHTML / vaiGon / bangHTML / css). **Phép thử:** t474 cập nhật theo cách hiện mới + ý tổ trưởng lưu; t475, t484 chỉnh theo.

## 3.692 — 23/12/2026 — Chặn mất hàng loạt theo từng ngăn khi đồng bộ
- **Nguồn:** anh 23/12 "Tìm nguyên nhân" tab Văn bản mất sạch (mọi máy, không có trong thùng rác). Dò mã: nhật ký đồng bộ (3.627) bỏ thẳng mục khỏi danh sách ở máy nhận; rào "chặn xóa hàng loạt" tính trên TỔNG cả sổ (Scan ~850 mục) nên riêng ngăn Văn bản (134) biến mất vẫn lọt. Điều làm ngăn Văn bản trên 1 máy trống lúc đầu: CHƯA xác định (cần dấu vết máy anh). Anh duyệt "Code 3.692".
- **Đồng bộ (js/36b):** thêm rào theo từng ngăn — mục bỏ mà id không còn ở ngăn khác (không vào Thùng rác, không có dấu xóa hẳn) tính là "mất không rõ lý do"; một ngăn mất >20 mục và quá nửa ngăn → không đẩy, báo đỏ, hướng vào 🛟 Sao lưu. Xóa / gỡ bình thường (có rác hoặc dấu xóa) đồng bộ như cũ.
- **Phép thử:** t490 (5 ý).

## 3.691 — 23/12/2026 — Gỡ cả văn bản KQGD trống số hiệu
- **Nguồn:** anh 23/12 ảnh tab Văn bản còn 4 dòng "KẾT QUẢ GIAO DỊCH TẠI ĐIỂM GIAO DỊCH: …" không có số hiệu (3.690 chỉ nhận khi có 13/GDX). Anh duyệt "Code 3.691".
- **Tab Văn bản:** trích yếu bắt đầu bằng "Kết quả giao dịch tại điểm giao dịch" → vào dải vàng 🧹 Gỡ, không cần số hiệu. Văn bản chỉ nhắc "kết quả giao dịch" giữa câu vẫn giữ.
- **Phép thử:** t489 thêm KQGD trống số hiệu.

## 3.690 — 23/12/2026 — Gỡ văn bản KQGD · gỡ dòng thừa Scan CCCD · Lập chỉ mục không dựng bản Scan
- **Nguồn:** anh 23/12 ảnh tab Văn bản còn các dòng 13/GDX ("tab văn bản ko có nút em nói") + Scan CCCD "bị mất các cột" (692 Chưa xác định). Anh duyệt "Code 3.690".
- **Tab Văn bản:** văn bản KQGD — số hiệu 13/GDX + tên "Kết quả giao dịch tại điểm giao dịch", hoặc file trùng file kho 🗂 Ma trận PDF — vào dải vàng cùng mục Lập chỉ mục dựng nhầm → 🧹 Gỡ (hỏi xác nhận; chỉ gỡ khỏi tab, dấu xóa cho máy khác, không đụng Drive / Ma trận PDF).
- **Scan CCCD:** dòng Lập chỉ mục (bản trước) tạo từ từng file Drive trong thư mục CCCD, chưa có mã KH → dải vàng + 🧹 Gỡ N dòng; bản thật (mã KH, lưu theo số CCCD) không đụng.
- **Lập chỉ mục:** thư mục CCCD, Hồ sơ scan vào danh sách kho riêng — không dựng bản Scan từ file Drive nữa (Scan CCCD có đồng bộ Drive riêng).
- **Phép thử:** t489 (5 ý); t488 thêm ý PDF lạ ở CCCD / Hồ sơ scan.

## 3.689 — 23/12/2026 — Bỏ nhanh ở màn Chờ khai · kho riêng gồm thư mục Scan · gỡ văn bản lấy nhầm (KQGD)
- **Nguồn:** anh 23/12 "chưa thấy ý 1" (đã là v3.688) + ảnh màn 📥 Chờ khai thông tin (219): khay 178 file là ảnh .jpg ở Tủ hồ sơ / Scan chờ sắp xếp.
- **Màn Chờ khai** (chip chờ khai): nhóm Khay có 🗑 Bỏ file kho riêng (N) · 🗑 Bỏ cả khay. **Khay chờ**: 2 nút bỏ nhanh có thêm ở thanh dưới (cạnh Duyệt tất cả).
- **Kho riêng** thêm thư mục của Scan không có quy tắc dựng lại: Scan chờ sắp xếp, Hồ sơ vay, Chữ ký - Ảnh khách — Lập chỉ mục bỏ qua, nút bỏ nhanh nhận ra.
- **Lập chỉ mục:** ảnh 2 mặt thẻ Scan đã đưa lên Drive (anhDrive) tính là file app đã biết — không dựng thành bản Scan mới.
- **Lập chỉ mục — văn bản chỉ từ thư mục Văn bản** (anh: "các VB chỉ đọc từ các văn bản đã lưu"): dấu app trên file chỉ dùng khi file nằm đúng thư mục của tab (Văn bản / Ghi chú / Biểu mẫu). File mang dấu văn bản cũ ở thư mục khác (KQGD từng là văn bản, nay ở Ma trận PDF) → bỏ qua, không thành văn bản, không vào khay; cuối lượt báo số file bỏ qua.
- **Tab Văn bản:** mục Lập chỉ mục dựng nhầm (file không nằm trong thư mục Văn bản) (anh: "các file kqgd cũng bị dính vào") → dải vàng + 🧹 Gỡ N mục khỏi tủ (hỏi xác nhận; dấu xóa cho máy khác; không qua thùng rác, không đụng Drive).
- Bỏ = gỡ khỏi khay của app, file Drive giữ nguyên.
- **Phép thử:** t488 thêm 4 ý (12 ý).

## 3.688 — 22/12/2026 — Lập chỉ mục bỏ qua kho riêng · bỏ nhanh khay chờ · lấy lại thông tin từ sao lưu
- **Nguồn:** anh 22/12 tab Văn bản trống → chạy 🗂 Lập chỉ mục → văn bản hiện lại nhưng khay chờ đầy file Ma trận PDF ("anh muốn bỏ nhanh"), chip 228 chờ khai. Anh duyệt "Code 3.688".
- **Lập chỉ mục / Quét rác:** bỏ qua thư mục kho riêng Ma trận PDF (Số liệu, _Hệ thống đã bỏ qua từ trước) — file 10C, KQGD… không vào khay chờ nữa (trước: "chưa rõ phần", Duyệt còn dời file ra khỏi kho). Cuối lượt báo số file kho riêng bỏ qua.
- **Khay chờ:** nút 🗑 Bỏ file kho riêng (N) và 🗑 Bỏ các file đang hiện / tất cả (theo ô tìm) — hỏi xác nhận, gỡ khỏi khay, file Drive giữ nguyên.
- **🛟 Sao lưu:** mục thiếu mà cùng file Drive với văn bản Lập chỉ mục vừa dựng lại → thay bằng bản sao lưu (đủ số hiệu, loại, trích yếu, ghi chú, liên kết), mục dựng lại ghi dấu xóa để máy khác bỏ theo; cùng file với mục thường → bỏ qua (trước: Lấy lại sinh 2 dòng trùng).
- **Phép thử:** t488 (7 ý, Drive giả; ý ① trượt trên mã cũ đúng như lỗi anh gặp).

## 3.687 — 22/12/2026 — Gỡ 🔎 Rà CCCD cũ
- **Nguồn:** anh 22/12 "Gỡ Rà cũ luôn".
- **Gỡ:** js/42 (🔎 Rà CCCD đã lưu): đọc lại ảnh đối chiếu Mẫu 31, bản trùng, Rà Drive (nhận file thả tay, sai thư mục, file trùng md5), khối Ảnh cắt từ PDF. Bỏ thẻ / nút Rà ở Quản lý hồ sơ scan và thanh Sắp xếp, CSS rs-*.
- **Thay bằng:** Scan CCCD › 🔎 Cần rà + Rà đọc lại (3.684); ✎ Sửa thay cho Cắt lại ảnh (bấm ảnh cắt từ PDF ở Sắp xếp → mở Sửa ở Scan CCCD).
- **Chuyển:** 🧹 Dọn ảnh tải về → ⋯ Scan CCCD. rsSo, sxHanCCCD giữ (dùng chung) — dời sang js/43.
- **Không còn:** nhận file anh thả tay lên Drive vào app (thả tay thì quét lại / thả vào Scan CCCD).
- **Phép thử:** t487 (3 ý); bỏ ý Rà ở t208 (còn 2 ý hạn thẻ), t210, t217, t223 (còn ý tải / dọn ảnh).

## 3.686 — 22/12/2026 — Gỡ bước 1: tab Scan cũ không quét CCCD nữa
- **Nguồn:** anh 22/12 "Gỡ theo danh sách" (rà soát Scan cũ ↔ Scan CCCD, mục tiêu bỏ code thừa).
- **Nay:** hộp "Quét gì?" tab Scan bỏ 🪪 CCCD và 🗎 Bản photo CCCD, thay bằng 1 nút sang 🪪 Scan CCCD (mở tab + hộp quét). Máy từng nhớ loại CCCD / chế độ Thẻ → mặc định 📄 Tài liệu. Dán ảnh (Ctrl+V) ở tab Scan → Scan CCCD nhận. PDF tài liệu trông giống CCCD → nút "🪪 Quét ở Scan CCCD để cắt". Bỏ ô tích "photo 2 mặt" và bộ bọc Bản photo ở js/41, js/51.
- **Giữ:** 🔎 Rà CCCD đã lưu (js/42) — còn phần Rà Drive (nhận file thả tay, sai thư mục) và Ảnh cắt từ PDF; gỡ ở bước sau khi anh xác nhận.
- **Phép thử:** t486 (4 ý, dữ liệu giả); sửa ý cũ theo hành vi mới ở t186, t207, t212, t213, t219, t227, t323.

## 3.685 — 22/12/2026 — 🪪 Quét CCCD ở form lưu như bản Scan CCCD
- **Nguồn:** anh duyệt rà soát Scan cũ ↔ Scan CCCD ("em code và gộp theo đề xuất") — bước chuyển Quét CCCD ở form sang cách lưu mới (điều kiện để gỡ dần code tab Scan cũ).
- **Trước:** Sổ hộ vay / 01/TD › 🪪 Quét CCCD › ☑ Lưu ảnh vào tủ — người chưa có mã KH lưu "cccd-Họ tên - số" ở thư mục Scan chờ sắp xếp.
- **Nay:** đọc được số → lưu như bản 🪪 Scan CCCD: khóa theo số CCCD, tên thật, thư mục CCCD ("số - Họ tên - CCCD"), hiện ngay ở tab Scan CCCD (nhận tổ trưởng / hộ vay như bản quét). Có mã KH: như cũ. Không đọc được số: như cũ. Dòng nhắc trong hộp ghi đúng nơi lưu.
- **Phép thử:** t485 (3 ý, dữ liệu giả); t271 (báo trùng ở form) vẫn đạt.

## 3.684 — 22/12/2026 — 🪪 Scan CCCD: 🔎 Rà đọc lại hàng loạt · ⏰ thẻ hết hạn
- **Nguồn:** anh duyệt rà soát Scan cũ ↔ Scan CCCD ("em code và gộp theo đề xuất") — mục A2 (bản gọn của 🔎 Rà CCCD đã lưu, tab Scan cũ js/42).
- **⋯ › 🔎 Rà đọc lại** bản chưa đọc / tất cả: đọc QR / mã máy đọc trên ảnh 2 mặt, ghi kết quả vào bản lưu; có nút Dừng; xong tự lọc chip Cần rà.
- **Cảnh báo mỗi bản** (huy hiệu ⏰ / 🔎 sau họ tên, rê chuột xem lý do; chip **🔎 Cần rà (n)**): thẻ hết hạn (hạn in trên thẻ hoặc mốc tuổi 14/25/40/60; CMND 9 số hết hiệu lực 01/01/2025) · số đọc trên thẻ khác số đã lưu · số trên thẻ là của mã KH khác · Mẫu 31 còn số CMND cũ · Mẫu 31 ghi số khác thẻ. Chỉ báo, không tự sửa.
- **Kỹ thuật:** file mới `js/99n3-scan-cccd-ra.js` (gắn vào SCC, cắm rút).
- **Phép thử:** t484 (7 ý, dữ liệu giả).

## 3.683 — 22/12/2026 — 🪪 Scan CCCD: quét PDF nhiều trang · Lưu PDF / Lên Drive bản đã chọn
- **Nguồn:** anh duyệt rà soát Scan cũ ↔ Scan CCCD ("em code và gộp theo đề xuất") — mục A1, A4.
- **PDF nhiều trang (A1):** dịch vụ quét chung QUET đọc mọi trang (tối đa 40). 🪪 CCCD: mỗi trang dò 1–2 thẻ trên nền trắng (bộ dò của tab Scan cũ, js/81), không dò được → lấy nguyên trang; 🗎 Bản photo: mỗi trang 1 tờ (tách 2 thẻ). Trước: chỉ trang 1.
- **Thanh chọn (A4):** + 💾 Lưu PDF (ghép 4 người / A4, lưu vào máy) · ☁ Lên Drive (đưa ngay, không chờ đồng bộ) — dùng hàm tab Scan cũ luuTheRaMay / lenDriveThe.
- **Phép thử:** t483 (4 ý, dữ liệu giả) — code cũ trượt ①②.

## 3.682 — 22/12/2026 — 🪪 Scan CCCD: tra ra 1 dòng cho người vừa vay vừa là tổ trưởng
- **Nguồn:** anh 22/12 "vừa vay, vừa tt cũ chỉ cần hiện 1 dòng".
- **Trước:** 🔎 Tra trong hộp Sửa nối kết quả Mẫu 31 và Danh sách tổ trưởng → 1 người 2 dòng.
- **Nay:** dòng tổ trưởng cùng mã KH hoặc cùng số CCCD với dòng Mẫu 31 → gộp vào 1 dòng: nhãn `M31 • vay TT cũ` / `TT`, cột Kỳ ghi cả kỳ TT. Chọn: đang là tổ trưởng → vai Tổ trưởng + tổ của mình; tổ trưởng cũ còn vay → tổ theo Mẫu 31 (luật 3.678).
- **Kỹ thuật:** js/99n-scan-cccd.js vượt 150 KB → tách 3 bước quét (3.680) sang `js/99n2-scan-cccd-buoc.js` (gắn vào SCC, lệnh đăng ký thêm vào khối `scc`), không đổi chức năng.
- **Phép thử:** t482 (4 ý, dữ liệu giả).

## 3.681 — 22/12/2026 — Thanh bên vẽ 1 lần, đủ mục
- **Nguồn:** anh 22/12 "mục scan cccd thường dựng chậm sau các mục khác" → "em cho vẽ 1 lần đồng bộ".
- **Nguyên nhân:** thanh bên vẽ ngay khi nạp js/23 — mục do file nạp sau thêm vào (🪪 Scan CCCD js/99n, 🗂 Ma trận PDF js/99i) chưa có; tới lần vẽ lại (chuyển tab…) mới hiện.
- **Sửa:** chờ nạp xong mọi file (DOMContentLoaded) rồi vẽ thanh bên + thanh dưới 1 lần, đủ mục.
- **Phép thử:** t481 (3 ý) — code cũ trượt (thiếu 2 mục), code mới đạt.

## 3.680 — 22/12/2026 — 🪪 Scan CCCD: quét theo luồng tab Scan cũ ① Chỉnh › ② Xem › ③ Lưu & gửi
- **Nguồn:** anh 22/12 "em hiện phần chỉnh để có thể chỉnh khi cần, có các bước có thể chọn in hay lưu" · "em đọc lại nguyên quy trình scan cũ" · "bản mới này em tự nhận viền cccd tốt hơn bản cũ".
- **Giữ bộ cắt mới:** ảnh vẫn do dịch vụ quét chung QUET cắt / nhận viền; chỉnh viền = màn kéo 4 góc của QUET, lật = QUET.xoay. Chỉ lấy GIAO DIỆN 3 bước của tab Scan (thanh bước, ô ảnh .hc-*, PDF thẻ dungPDFThe, bộ nút sx-o).
- **① Chỉnh** (tự mở sau khi quét): mỗi người 1 hàng Mặt trước | Mặt sau — ảnh kết quả (chạm 1 ảnh rồi chạm ảnh khác = đổi chỗ, kể cả giữa 2 người) + ảnh gốc có khung xanh (bấm = kéo viền); ◀ ▶ ▲ ▼ dời 4 chiều, ⇄ đổi mặt, 🔄 Lật, ✕ bỏ; ▲▼ cạnh "Người n" dời cả người; dòng "Người n" ghi người app nhận. Đổi chỗ ảnh → app đọc / tra lại người. + Quét thêm · 🗑 Bỏ hết.
- **② Xem:** PDF thẻ đúng khổ như khi in (4 người / A4).
- **③ Lưu & gửi:** 🗄 Lưu vào Scan CCCD (đủ người rõ → lưu luôn; còn người chưa đọc được số / chưa có trong số liệu / đã có bản → mở danh sách để anh kiểm rồi 💾 Lưu) · 🖨 In · 💾 Lưu vào máy · 📤 Gửi Zalo · 🖼 Gửi ảnh JPG. Tên file sửa được.
- **Không đổi:** hộp Quét gì?, cách lưu / đặt tên, danh sách kiểm sau quét.
- **Phép thử:** t480 (7 ý, dữ liệu giả).

## 3.679 — 22/12/2026 — 🪪 Scan CCCD: gộp bản trùng, có số CCCD thì chỉ theo số
- **Nguồn:** anh 22/12 "1 số tổ trưởng bị lưu trùng 2 lần, khi đã đọc ra dc số cccd rồi thì sẽ chọn dc 1 KH thôi ko còn theo tên hay thứ khác nữa".
- **Nguyên nhân (đọc code):** lúc quét và lúc Dựng lại từ Drive, app so mã KH và số CCCD riêng rẽ — bản chỉ có số CCCD và file / bản chỉ có mã KH của cùng người không nhận ra là 1 → thêm bản thứ 2.
- **Khóa người (`SCC.khoa`):** mã KH và số CCCD quy đổi qua lại (Mẫu 31: số ⇄ mã KH; Danh sách tổ: số → Mã TT). Dùng cho lúc quét (Giữ cũ / Dùng mới), Dựng lại từ Drive, nhận bản trùng.
- **⧉ Trùng:** chip đếm + huy hiệu ⧉ ở dòng; lọc ⧉ thì các bản trùng đứng cạnh nhau. Bấm ⧉ → hộp **Gộp**: các bản cạnh nhau (ảnh mặt trước, mã KH, số, ngày quét, Drive / máy, khôi phục, khai tay) → **✓ Giữ bản này**: bổ sung chỗ thiếu từ bản kia (họ tên, mã KH, số, đọc từ thẻ, khai tay, ghi chú, ảnh, file Drive — file chuyển sang bản giữ, không bị đưa vào thùng rác Drive); bản kia vào 🗑 Thùng rác (↩ Hoàn tác).
- **Có số thì chỉ theo số:** đã đọc ra số CCCD mà không khớp số / CMND nào ở Danh sách tổ → trùng họ tên + ngày sinh chỉ còn ⚠ "Có thể là tổ trưởng…" (3.677 tự gán). Chưa có số vẫn nhận theo họ tên + ngày sinh.
- **Phép thử:** t478 (5 ý, dữ liệu giả); t476 ④⑧⑨⑩ sửa theo luật mới; t474 ① thêm nút 🖨 In (3.678).

## 3.678 — 22/12/2026 — 🪪 Scan CCCD: luật gán tổ + cây địa bàn trong ✏ Sửa
- **Nguồn:** anh 22/12 "phần sửa nên đưa cây địa bàn vào để chọn luôn, app tự nhận còn thiếu anh sẽ chọn do máy gợi ý" · "nếu còn vay thì nhận tổ theo mẫu 31, còn ko còn thì nhận đến ấp, nếu là tổ trưởng mặc định đưa vào tổ đó".
- **Luật gán tổ:** tổ trưởng (Danh sách tổ mới nhất) → tổ của mình · còn vay (có món ở **Mẫu 31 mới nhất**) → tổ theo Mẫu 31 · hết vay / không vay / tổ trưởng cũ không vay → **chỉ xã, ấp** (không lấy tổ cũ, không báo Chưa rõ tổ). Trước: người tất toán vẫn mang tổ cũ, "còn vay" tính theo kỳ cuối có mặt trong danh bạ.
- **✏ Sửa:** thay 3 ô Xã / Điểm / Ấp bằng cây **LỌC ĐỊA BÀN** dùng chung (Xã › Điểm GD › Hội › Ấp › Tổ) — trạng thái riêng của hộp, không đổi lọc các tab, ẩn 📌 ghim. Tự chọn sẵn theo luật; chọn tổ = khai tổ; chỉ chọn tới ấp = khai xã / ấp; "Bỏ — theo số liệu" về luật. Dòng chữ ghi luật đang áp dụng.
- **💡 Máy gợi ý:** tổ trưởng nghi (3.677) · tổ cũ theo Mẫu 31 / DS tổ (người hết vay, ghi kỳ) · ấp theo địa chỉ thường trú đọc từ QR thẻ. Bấm → cây nhảy tới; app không tự gán.
- **Ảnh hưởng:** người hết vay mất cột Tổ trưởng, vẫn lọc được theo Xã / Ấp; lọc Hội / Tổ không thấy. Ô anh đã khai giữ nguyên.
- **Thêm (anh 22/12):** tab Scan CCCD giãn hết màn hình (bỏ giới hạn 1180px — laptop / máy bàn 17") · nút **🖨 In** hiện sẵn trên thanh nút (in các bản đã tích, chưa tích thì in người đang xem).
- **Phép thử:** t477 (11 ý, dữ liệu giả); t474 ②④ và t475 ④ sửa theo luật / cây mới; t473, t476 đạt.

## 3.677 — 22/12/2026 — 🪪 Scan CCCD: nhận tổ trưởng kỹ hơn (không vay / đã tất toán)
- **Nguồn:** anh 22/12 "có t/h cccd của tổ trưởng luôn nhưng app ko tự nhận dc" · "1 số tổ đã tất nợ hoặc ko vay sẽ sót em làm kỹ chổ này".
- **Nguyên nhân (đọc code):** app chỉ nhận khi mã KH = Mã TT hoặc số CCCD 12 số khớp; bản đã có mã KH thì không so số CCCD — Danh sách tổ bỏ trống Mã TT (tổ trưởng không vay / đã tất toán) là sót. Chưa so CMND cũ trên thẻ, số bị mất 0 đầu (Excel), họ tên + ngày sinh.
- **Sửa:** nhận theo thứ tự ① mã KH = Mã TT ② số CCCD (kể cả bản có mã KH) ③ CMND cũ 9 số đọc từ QR thẻ ④ số mất 0 đầu ⑤ họ tên + ngày sinh (chỉ 1 người). Chỉ trùng họ tên + cùng tổ, hoặc Mã TT khác mã KH của bản → **không tự gán**, ⚠ "Có thể là tổ trưởng …" để anh xác nhận ở ✏ › 👑. Áp dụng cả lúc quét. Khung xem ghi "Nhận TT theo". Chip TT còn thiếu CCCD tính cả tổ đã nhận theo cách mới / anh khai. ✏ › 👑 Chọn dòng tổ trưởng: không đè số CCCD / mã KH đã có, đặt vai Tổ trưởng.
- **Không đổi:** cách lưu, tên file, dữ liệu nạp.
- **Phép thử:** t476 (10 ý, dữ liệu giả); t473–t475 đạt.

## 3.676 — 22/12/2026 — 🪪 Scan CCCD: hộp ✏ Sửa bản quét làm lại + lọc xã / ấp cho bản chưa có tổ + 💾 Xuất file
- **Nguồn:** anh 22/12 (ảnh hộp Sửa bản quét CCCD của tab Scan cũ) "làm như vậy và cải tiến thêm" · "chỗ sửa nên lấy cơ bản từ scan qua… hiện những gì app tự đọc 1 khung, có nút tra Mẫu 31 các kỳ, DS tổ trưởng mới các kỳ, hiện các kết quả tra để chọn, có ô điền tay họ tên, CCCD… khung kèm hình CCCD để nhìn bằng mắt" · "cccd chưa có tổ thì hiện theo xã, ấp" · "ảnh khách mặc định là mặt trước cccd" · "em làm tối ưu trong thời gian anh đi làm".
- **✏ Sửa bản quét CCCD:** trái — khung 🪪 App đọc từ thẻ (số, họ tên, ngày sinh, giới tính, thường trú, nguồn QR / mã máy đọc; số khác ô Số CCCD → ⚠) + ↓ Dùng số này + 🪪 Đọc lại; ô Họ tên · Số CCCD · Mã KH; 🔎 Tra Mẫu 31 (các kỳ — danh bạ gộp, ghi kỳ) · 👑 Tra DS tổ trưởng (mọi File Danh sách tổ: TT / TT cũ, gom kỳ) → bảng kết quả, **bấm Chọn mới điền** (tên, mã KH, CCCD, tổ); mở hộp có số / gõ đủ 12 số / 10 số → tự tra; Vai trò; Tổ / ấp: Xã › Điểm GD › Ấp (kỳ đang dùng) → bấm nút tổ, tìm nhanh, gõ tay; Ghi chú. Phải — ảnh 2 mặt (bấm phóng to, máy chưa có ảnh → lấy từ Drive), 📷 Chụp / 🖼 Ảnh thay từng mặt (2 ảnh → tự nhận mặt; lưu ngay, đánh dấu đồng bộ lại, giữ ô đang gõ, tự đọc lại số). Ctrl+Enter = Lưu. Điện thoại: ảnh 2 mặt nhỏ cạnh nhau trên đầu.
- **Lọc địa bàn:** bản không có tổ ở Danh sách tổ kỳ đang dùng → lọc Xã / Ấp theo tên xã / ấp của bản (Mẫu 31 theo mã KH hoặc anh khai); lọc Điểm / Hội / Tổ thì vẫn ẩn.
- **💾 Xuất file** (hộp có sẵn js/50): ở ▣ Khung xem và hộp xem — CCCD 2 mặt ghép · Ảnh khách = mặt trước CCCD · Chữ ký, JPG < 200 KB tên chuẩn.
- **Không đổi:** cách lưu / tên file / đồng bộ, tab Scan cũ, Khai chung tổ (vẫn hộp chỉ tổ / ấp, thêm Xã › Điểm › Ấp).
- **Phép thử:** t475 (7 ý, dữ liệu giả); t473, t474 đạt.

## 3.675 — 22/12/2026 — 🪪 Scan CCCD gọn trên màn nhỏ
- **Nguồn:** anh 21/12 "nếu xong sớm em có thể tiếp tục tối ưu và tự gộp" — rà 3.674 trên điện thoại 390px và màn 1024px.
- **Sửa (chỉ CSS của tab Scan CCCD):** điện thoại (<600px) Bảng ẩn cột Ngày · Lưu, hộp ✏ Sửa các ô 1 cột, ô nhập không tràn; <1200px cụm ⋯ ❓ dính mép phải thanh nút (như các tab khác <900px), <900px ẩn chữ "n bản · TT a/b" để không đè nút; bảng cuộn ngang trong khung nếu vẫn chật.
- **Không đổi:** chức năng, dữ liệu, máy tính rộng ≥1200px giữ nguyên.
- **Phép thử:** t474 thêm ⑬ màn hẹp.

## 3.674 — 22/12/2026 — 🪪 Scan CCCD giao diện mới + 📷 dịch vụ quét chung
- **Nguồn:** anh 21/12 "em nên bố trí các kiểu xem kế thừa như tab cũ, có cột tổ trưởng, ấp, mã kh, tên" · "tab scan cũ đã quá rối nên anh muốn dựng lại gọn" · "nên làm lại theo bố cục này" (thanh nút) · "nút lọc cũ anh chưa hài lòng… lọc tổ và lọc theo xã, điểm, hội" · "chip lọc như vậy cũng hay" · "nên hiện họ tên rồi đến mã kh, số cccd ẩn" · "vai trò theo cách gọn" · "cứ ghi tên tổ trưởng để còn lọc, ghi ấp thôi" · "duy trì nút sửa / khai báo cuối mỗi dòng" · "scan cccd sẽ gọi tab scan khi cần scan" · "Scan CCCD chỉ là nghiệp vụ quản lý, lưu trữ cccd" → "em code và gộp luôn".
- **Gói mới js/99mq `QUET` — dịch vụ quét chung:** hộp *Quét gì?* (🪪 CCCD · 🗎 Bản photo CCCD — tách 2 thẻ bằng hàm sẵn có, lọc Photo rõ · ✍ Chữ ký mờ, bản sau) × *Lấy từ đâu?* (📷 Camera / webcam rời · 🖼 Ảnh có sẵn nhiều ảnh / PDF), nhớ lựa chọn trên máy; cắt thẻ, chỉnh 4 góc, xoay → trả ảnh cho nơi gọi. Gom hàm Scan đang chạy, không sửa. Luật mới QUY_CHUAN mục 20.
- **Scan CCCD (js/99n `SCC`):** quét gọi `QUET`; thanh nút như tab Scan (mã riêng): + Quét bản mới · 🗑 Xóa · 📋 Chép · ⚲ Lọc · ⇅ Ngày ▾ · ☰ Danh sách · 🌳 Cây địa bàn · ▦ Bảng · ▣ Khung xem · n bản · TT a/b · ⋯ (☁ Dựng lại từ Drive, In ghép) · ❓.
- **Chip:** Tất cả · Tổ trưởng · Hộ vay · Chưa xác định · **TT còn thiếu CCCD** (Danh sách tổ mới nhất chưa có bản — dòng mờ, 📷 Quét gán đúng người) · **⚠ Cần khai**; số đếm theo địa bàn + ô tìm đang lọc. **⚲ Lọc** = khối LỌC ĐỊA BÀN dùng chung (Xã › Điểm GD › Hội › Ấp › Tổ, chung phạm vi các tab, 📌 Ghim).
- **Bảng:** Họ tên + huy hiệu gọn (`TT` · `TT cũ` · `• vay` · `hết vay` · `⚠`; hộ vay đang vay không ghi) · Mã KH · Tổ trưởng (luôn ghi tên) · Ấp · Ngày · Lưu ☁/💻 · ✏; số CCCD ẩn (rê chuột / khung xem / ô tìm). Bấm tiêu đề cột sắp ▲▼. **Danh sách** 2 dòng nhóm Ngày / Tuần / Tháng · **Cây** Xã › Ấp › Tổ (✓ / ○ tổ trưởng có CCCD, bấm tổ lọc). **Khung xem** bên phải: 2 mặt, số CCCD, tổ, ấp · xã, Hội, điểm GD, vay; ✏ Sửa · 🔄 Thay bản mới · ☁ Mở Drive · 🗑 Xóa; phím ↑ ↓.
- **✏ Sửa / khai báo:** họ tên, mã KH, số CCCD (gõ là tra), vai trò, tổ (tìm theo tổ trưởng / mã / ấp hoặc gõ tay tổ ngoài DS tổ), ghi chú. Ô khai tay lưu `k.tay` — số liệu nạp sau không ghi đè, khác thì ⚠. Đổi họ tên / mã KH bản đã lên Drive → đổi tên file ở lần đồng bộ (cơ chế sẵn có). Tích nhiều dòng → **Khai chung tổ**.
- **Không đổi:** tab Scan cũ, cách lưu / đồng bộ / tên file Drive, chốt chặn xóa, ✓ ở Tra cứu KH.
- **Phép thử:** t474 (12 ý, dữ liệu giả) + t473 theo giao diện mới.

## 3.673 — 21/12/2026 — 🪪 Tab mới Scan CCCD + Dựng lại từ Drive + chốt chặn xóa
- **Nguồn:** anh 21/12 "anh scan 1 cccd lên, app tự đọc số cccd và so với mẫu 31 mới nhất và mẫu 31 đầu năm … nếu là tổ trưởng thì ghi nhận thêm" · "lấy kỳ 31/12 năm trước" · "có Mã KH rồi thì dùng mã KH, chưa có dùng số cccd" · "tổ, ấp lấy theo Mau 31 và ds tổ" · "mỗi người chỉ 1 bản nhưng cho chọn bản nào đẹp" · "quét từ ảnh có sẵn chọn nhiều" · "web cam rời" · "ô nhập tay số + tên" · "em gom code 1 lần".
- **Gói mới js/99n `SCC` (cắm rút):** tab con 🪪 Scan CCCD ở nhóm Tủ tài liệu (sau Scan). Sổ tra: mã KH (CIF) 10 số / số CCCD 12 (9) số / tên → Mẫu 31 các kỳ đã nạp (`KHO.dsKhach`) + Danh sách tổ (kỳ mới nhất = Tổ trưởng; kỳ cũ = Tổ trưởng cũ, vẫn lưu). Tổ, ấp theo Danh sách tổ (tổ trưởng) / Mẫu 31 (hộ vay). Báo khi chưa có Mẫu 31 kỳ 31/12 năm trước hoặc chưa nạp Danh sách tổ.
- **Quét:** chọn nhiều ảnh / PDF hoặc webcam (`moCamera`, nhớ camera) → cắt thẻ (XLN, chế độ thẻ) → đọc QR / MRZ → ghép 2 mặt theo số, ảnh không đọc được ghép theo thứ tự (gắn cờ kiểm lại). Mỗi dòng: ✏ sửa 4 góc (bộ chỉnh ảnh của Scan), ⟳ xoay, ⇄ đổi mặt; ô số / tên nhập tay tra ngay. Người đã có bản: chọn **Giữ bản cũ** / **Dùng bản mới** (bản cũ vào Thùng rác).
- **Lưu:** bản ghi Scan `che:'the'` như cũ (đồng bộ / đẩy Drive không đổi). Có mã KH → tên file theo mã KH như cũ; chưa có mã KH → `Số CCCD - Tên - CCCD.pdf` trong thư mục CCCD.
- **☁ Dựng lại từ Drive:** đọc tên file thư mục CCCD + Scan chờ sắp xếp (chỉ GET) → bổ sung tên / mã KH / số / file cho bản trên máy (bản ♻ khôi phục hoặc chưa có ảnh), thêm bản còn thiếu; bỏ qua file của bản đã vào Thùng rác / xóa hẳn. Xem trước rồi mới áp dụng.
- **🛡 Chốt chặn xóa:** lệnh xóa bản scan / chữ ký nhận qua nhật ký đồng bộ mà không có lý do (Thùng rác / xóa hẳn) → giữ lại, ghi nhật ký; gửi đi > 10 lệnh như vậy → chặn và báo. Khi mở app so số bản CCCD với lần trước, giảm > 10 → báo.
- **Tra cứu KH:** chip ✓ CCCD (xanh = đã lên Drive, vàng 💻 = mới trên máy), bấm xem ảnh.
- **Chưa làm (bản sau):** chữ ký gắn theo người, tổ phó, bỏ chức năng CCCD ở tab Scan cũ.
- **Phép thử:** t473 (9 ý, dữ liệu giả).

## 3.672 — 21/12/2026 — Scan: ☁ Nối lại bản khôi phục từ Drive
- **Nguồn:** anh 21/12 gửi ảnh thư mục Drive *Tủ hồ sơ / Scan chờ sắp xếp* (453 file: PDF `cccd-<số>` + `- Mặt trước / Mặt sau`) → "em chỉ cần đọc chỉ mục lại thư mục chứa" → "code".
- **Đính chính 3.671:** file trên Drive không vào thùng rác → 146 bản không mất qua đường "xóa hẳn trong Thùng rác" (3.671 vá đường đó — vẫn đúng); bản ghi mất theo đường khác (nghi: máy có danh sách Scan thiếu đồng bộ "xóa" sang máy kia) — chưa kiểm chứng, chờ anh trả lời số máy / máy bị xóa dữ liệu.
- **Gói js/99m `SKP` thêm:** nút **☁ Nối lại từ Drive** (thanh Chờ sắp xếp, khi đã cài Drive) → đọc thư mục chờ (`SKP.moNoi`, phân trang, **chỉ GET**) → `SKP.keHoach`: gom file theo tên (`SKP.boc`: PDF / mặt trước / mặt sau, hậu tố `(n)`), bỏ file đã thuộc bản trong app; ghép bản ♻ CCCD theo số (số đọc từ thẻ hoặc trong tên) — đúng 1 bộ + 1 bản → nối; nhiều bộ / nhiều bản cùng số, không thấy file, chưa đọc ra số, bản Tài liệu → giữ nguyên. Hộp xem trước → **☁ Nối n bản** (`SKP.apNoi`): `ten` = tên file Drive, `driveId` / `driveCha` / `anhDrive`, bỏ `khoiPhuc` / `chuaKhai`, không đặt `canDay` (không đẩy lại, không tạo trùng trên Drive).
- **Phép thử:** t471 (5 ý, Drive giả).

## 3.671 — 21/12/2026 — Scan: sửa gốc bản khôi phục trống tên + lọc / dấu trùng
- **Nguồn:** anh 21/12 "lỗi bị mất thông tin tài liệu scan" (146 bản trống tên sau ♻ Khôi phục) → "sửa từ gốc vì đây là phần quan trọng" → "code"; "các file đã lưu với tên đúng chuẩn".
- **Gốc lỗi (js/36 `kdDbnAp`, đồng bộ nhật ký 3.627):** máy kia **xóa hẳn** bản scan đang ở Thùng rác (bấm tay / tự xóa 30 ngày) → máy này nhận `rac|id = null` chỉ bỏ bản ghi, dấu `xh|id` chỉ dò D.scan → **ảnh trong máy thành mồ côi** → thanh đỏ "còn n bản scan có ảnh…" → ♻ Khôi phục dựng bản trống tên (bản thừa của bản đã xóa). Đường cũ (js/17 gopChiMuc) có xóa ảnh, đường mới thiếu.
- **Sửa:** `xh|id` dò cả Thùng rác + bản vừa bỏ khỏi Thùng rác (`KD_RAC_BO`) → `kdXoaAnhScan` (chỉ ảnh trong máy, không gọi Drive); `rac|id = null` có dấu xh → bỏ ảnh, chưa có (xh tới sau / khôi phục) → nhớ tạm; bản đã có lại trong danh sách Scan (khôi phục) → không đụng ảnh.
- **Bảng Scan (js/11):** cột Tên trống → *♻ Khôi phục · ngày* / *(chưa đặt tên)* (sắp xếp vẫn theo tên thật).
- **Gói mới js/99m `SKP` (cắm rút):** nút lọc **♻ Bản khôi phục (n · ⧉ trùng)** trên thanh Chờ sắp xếp (mọi kiểu xem); **⧉** ở cột Trạng thái khi bản khôi phục cùng số CCCD với bản đã có (tên chuẩn / đã gắn khách); 🧹 Sắp xếp **không tự xếp** bản trùng (khối riêng `kpTrung`) — tránh lưu thêm "(2)" + đẩy trùng lên Drive. Không tự xóa, không sửa dữ liệu.
- **Chưa làm:** dọn ảnh mồ côi đã có sẵn trong máy (bản khôi phục đã tạo xóa bằng 🗑 vào Thùng rác như thường); bản Tài liệu khôi phục chưa so trùng (không có số CCCD).
- **Phép thử:** t470 (7 ý; ①–③ trượt với mã cũ).

## 3.670 — 21/12/2026 — Giấy lĩnh: Tại Ngân hàng ghi sẵn / để chấm (TK 2)
- **Nguồn:** anh 21/12: "dòng tại ngân hàng cũng điền tên PGD Gò Dầu 'Chính sách xã hội Gò Dầu'".
- **js/26:** ⚙ Khai báo riêng › Tại Ngân hàng: **Ghi sẵn** (mặc định, ô sửa tên) / **Để chấm** — như dòng tên PGD (3.669). Máy cũ ô trống → mở app tự điền 1 lần "Chính sách xã hội <tên PGD>" (Gò Dầu); xóa trống sau đó → in chấm. Phiếu trắng vẫn chấm. Khóa mới `glTaiNHCach` (js/27 đồng bộ cửa sổ mini).
- **Chuẩn bản in:** ghi lại `gdx_gl_104`, `gdx_gl_105` (t179 + t435) — dòng Tại Ngân hàng có chữ (anh yêu cầu); mẫu khác không đổi.
- **Phép thử:** t469 (6 ý).

## 3.669 — 21/12/2026 — Giấy lĩnh: tên PGD ghi sẵn / để chấm (TK 2)
- **Nguồn:** anh 21/12: "(Giấy lĩnh) không hiện tên PGD Gò Dầu" → "em để chức năng ghi sẵn, và có thể để chấm" · "chỗ khai báo riêng mặc định ghi, cho chọn chấm chấm khi cần".
- **js/26:** ⚙ Khai báo riêng › *Dòng dưới tên chi nhánh*: **Ghi sẵn** (mặc định — ô tên + Đậm / Thường) · **Để chấm** (dòng chấm ghi tay). Máy cũ ô tên trống → mở app tự điền 1 lần theo tên PGD của Bảng kê (Gò Dầu); sau đó xóa trống ô thì không tự điền lại. Phiếu trắng đúng form vẫn để chấm. Khóa mới `glPGDCach` (đồng bộ cửa sổ mini — js/27; nhãn Khai báo — js/30).
- **Phép thử:** t468 (6 ý).
- **Chuẩn bản in:** ghi lại chuẩn 2 mẫu giấy lĩnh \`gdx_gl_104\`, \`gdx_gl_105\` (t179 HTML + t435 bố cục) — nay có dòng PHÒNG GIAO DỊCH GÒ DẦU (thay đổi anh duyệt); mẫu khác không đổi.

## 3.668 — 18/12/2026 — Mẫu 12/GDX: chọn tổ in sẵn tên + tự chia tờ (TK 2)
- **Nguồn:** anh 18/12: "xếp theo mã KH (10A), chức năng điền tên sẵn nên cho chọn tổ để add vào cho linh hoạt" · "do ds có 15 tổ, 30 nên phải in 2 ds cần chọn" · "đánh lại từ 1" · "ý 2 không cần nhớ" · "không cần ghi 1/2" → "code và gộp".
- **js/26 Mẫu 12, "In sẵn tên tổ trưởng":** danh sách tổ của điểm (tên tổ trưởng · ấp, thứ tự như cũ), bấm bật / tắt từng tổ, **Chọn hết / Bỏ hết**; mặc định chọn hết, **không nhớ** (đổi điểm / mở lại app → chọn hết). Số tổ đã chọn > số dòng / tờ → **tự in thêm tờ**: mỗi tờ 1 Mẫu 12 trọn vẹn, **STT mỗi tờ từ 1**, không ghi số tờ. In · PDF · 📝 Word (mỗi tờ 1 trang) đủ các tờ; in lại từ nhật ký đúng các tổ lúc in. Nút "Theo số tổ" = số tổ đã chọn; bỏ cảnh báo "thiếu tổ" (đã tự chia tờ), thêm cảnh báo khi bỏ hết tổ. Để trống ghi tay → 1 tờ như cũ.
- **C12 chốt:** Mẫu 10A giữ xếp tổ viên theo Mã KH (PHOI_HOP_CHUNG).
- **Phép thử:** t467 (7 ý).

## 3.667 — 18/12/2026 — Mẫu 12/GDX xuất Word (TK 2)
- **Nguồn:** anh 18/12: "Tab gdxa mẫu 12 em cho xuất ra word được luôn" → kế hoạch → "code và gộp".
- **js/26:** nút **📝 Word** cạnh PDF / 🖨 IN khi đang chọn Mẫu 12/GDX → `Mau12GDX_<Điểm>_<ngày>.docx` (tên như PDF). `gdxHTML12Word`: cùng nội dung bản in (đơn vị + gạch, Mẫu số 12/GDX, tiêu đề, ngày, điểm / mã / xã, GDV, bảng đầu cột gộp ô, số dòng + tên tổ trưởng theo khai báo, Tổng cộng, Phần II, 3 ô ký có tên) dựng theo khuôn bộ chuyển Word chung `hsoDocx` — bản in `gdxHTML12` giữ nguyên. Tự co theo số dòng như bản in (cao dòng · cỡ chữ) → luôn 1 trang A4 (thử 5–40 dòng bằng LibreOffice).
- **js/25b `hsoDocx`:** thuộc tính mới `data-cao-than` (mm) — chỉ hàng thân bảng (không thead) cao cố định; bảng không khai báo → như cũ.
- **Không làm:** Word cho mẫu khác của tab Giao dịch xã.
- **Phép thử:** t466 (6 ý).

## 3.666 — 17/12/2026 — Sao kê toàn PGD nhanh gần gấp đôi (TK 2)
- **Nguồn:** anh 17/12 "tiếp tối ưu". Đo lại cả app trên bộ giả cỡ thật gia31: mở tab không giật (Tổ 0,2 s, Kiểm tra 0,1 s); chậm nhất là Sao kê toàn PGD — `ct` 2 s (1 đoạn đứng 1,3 s), `b105` 2,1 s; **định dạng số tiền `tdnTien` chiếm 1,5–1,7 s / báo cáo**.
- **js/04e `tdnTien`:** 1 bộ định dạng `Intl.NumberFormat('vi-VN')` dựng sẵn (`toLocaleString` dựng lại mỗi lần gọi) — nhanh ~20 lần, chuỗi ra y hệt.
- **js/02 `coChuHTML`:** đổi chuỗi trực tiếp (& < > nbsp ") thay tạo thẻ div mỗi lần — y hệt cách trình duyệt thoát chữ.
- **Đo (không bật đo hàm):** `ct` 1.964 → 1.060 ms (đoạn đứng dài nhất 1.291 → 499 ms) · `b105` 2.110 → 1.374 ms (1.093 → 756 ms). Kiểm: HTML báo cáo `ct` (5,7 triệu ký tự) và `b105` **giống từng ký tự** hàm cũ.
- **Còn lại (chưa làm):** cắt bản dài trước khi nạp khung xem (`trRut` ~0,3 s), phân trang trong khung (`vuaTrang` ~0,3 s); mở app — cần đếm cột trống Mẫu 31 thật (chờ anh).
- **Phép thử:** t465 (4 ý).
- **Hồi quy đủ phát hiện 2 phép cũ chưa theo 3.664 / 3.665 (lỗi có sẵn trên main, không do 3.666):** t386 còn kiểm In DS tổ A4 dọc → sửa kiểm A4 ngang (3.664, 8 cột cũ vẫn đủ); t364 còn kiểm 10A 4 trang → 5 trang (3.665). Chỉ sửa phép thử.

## 3.665 — 16/12/2026 — Mẫu 10A: danh sách tổ viên 2 cột, 5 trang
- **Nguồn:** anh 16/12 "dùng mẫu này thay cho mẫu 3 cột ghi tên trong phần mẫu 10A mới" (2 file PDF mẫu) · "tổ tối đa 100, em phải lưu ý" · "chuyển sang mẫu 5 trang" · "code".
- **js/mau/10a.js:** mục I = 2 bảng `table.tv100` 4 cột (số canh phải 10 mm · tên 70,75 mm × 2): trang 1 15 hàng (1–15 | 16–30, cao 7 mm), trang 2 35 hàng (31–65 | 66–100, cao 7,1 mm, lớp `tr-sang-in`); ô chưa có người = dòng chấm; "Tổng số: N tổ viên." canh phải dưới khung. Phần đầu trang 1 dư dòng → thu chiều cao hàng trang 1 (giữ 15 hàng). Khóa trang: `tr-sang-in` ở khung trang 2, "II.", "5.", "III." (bỏ ở "b) Tổ phó") → 5 trang. Tên dài thu cỡ theo cột tên rộng 70 mm. Chữ mẫu, "3 Cuộc họp" giữ nguyên; "tiêu thụ" giữ đúng.
- **js/25b (Word, phần chung):** bảng có lớp `tr-sang` / `tr-sang-in` → đoạn ngắt trang cao 1 pt trước bảng (chỉ 10A dùng). LibreOffice mở bản Word: 5 trang, đầu trang như bản in.
- **Phép thử:** t464 (mới, 26 ý — tổ 0 / 30 / 90 / 100 / 105 người, Word); t358 sửa các ý khóa 3 cột / 4 trang theo bố cục mới.

## 3.664 — 16/12/2026 — In DS tổ: A4 ngang + tuổi TT / TP, SĐT tổ phó, dư nợ tổ
- **Nguồn:** anh 16/12 "thêm vào bảng đó các cột tuổi của tổ trưởng, tổ phó, sđt tổ phó, dư nợ tổ" · "dọc không đủ thì in giấy ngang" · "code" (theo khuyến nghị: tuổi tròn đến ngày số liệu, dư nợ đồng, nguồn Mẫu 31).
- **js/58b (TCIN):** 12 cột STT · Tổ trưởng · Tuổi TT · SĐT TT · Tổ phó · Tuổi TP · SĐT tổ phó · Mã tổ · Ấp · TV · Có DN · Dư nợ tổ; mẫu `tcto` `ngang:true`. `TCIN.tuoi(ns, den)` tuổi tròn đến ngày số liệu (TC_K.ngay / cuối tháng; chỉ có năm → hiệu năm). Ngày sinh TT = NGAYSINHTT File Tổ trưởng → danh bạ khách theo MATT / cif; TP = danh bạ khách theo MATP (File không có ngày sinh tổ phó → không phải khách vay thì trống). SĐT tổ phó = MOBILETP. Dư nợ tổ = tổng dư nợ gốc thành viên `KHO.tvChuan` (cùng kỳ, cùng cách đếm TV / Có DN); Cộng điểm / xã / tổng có dư nợ.
- **Phép thử:** t463 (mới, 13 ý — File Tổ trưởng giả).

## 3.663 — 16/12/2026 — Scan gửi ảnh JPG cho Zalo (TK 2)
- **Nguồn:** anh 16/12 "Làm Scan JPG Zalo" (rà soát Scan mục 4: ảnh dễ xem trên Zalo hơn PDF).
- **Hộp "làm gì với bản này?" (js/35):** thêm **🖼 Gửi ảnh JPG** — tài liệu mỗi trang 1 ảnh, CCCD mỗi người 1 ảnh (mặt trước trên, mặt sau dưới); tên `<Tên file>_1.jpg…`; ảnh lấy thẳng từ hàng chờ đã cắt lọc (trang PDF nhập vào → vẽ 1240 px). Điện thoại → bảng chia sẻ 1 lần đủ ảnh (Zalo); máy tính → tải về từng ảnh. Máy tính thêm **📋 Chép ảnh**: 1 ảnh ghép (`scanAnhGhep` có sẵn) → dán Zalo PC (Ctrl+V). Nút cũ In · Lưu vào tủ · Lưu vào máy · Gửi Zalo (PDF) giữ nguyên. Nút mới qua lệnh chung (`f35.scanGuiJPG`, `f35.scanChepAnh`).
- **QTL (js/13b):** thêm `QTL.guiNhieu(files)` gửi nhiều ảnh 1 lần (dùng chung).
- **Phép thử:** t462 (7 ý); t151 đếm 4 nút chuẩn cũ (bỏ qua nút ảnh mới).

## 3.662 — 16/12/2026 — Scan: lọc màu cũng ở luồng nền (TK 2)
- **Nguồn:** anh 16/12 "ok gộp và tiếp tục tối ưu".
- **XLN (js/13):** luồng nền chạy trọn xuLyTuAnh kể cả **lọc màu** — chép nguyên chuỗi bọc `apLoc` (js/13 gốc `SC_AP_LOC_CU` → js/35 Văn bản rõ `LP_AP_LOC` → js/52 Photo rõ / Xám / Giấy trắng / Đen trắng / Magic) + hàm lọc js/52 (`XLN.TEN_PHU`, `XLN.CHUOI`). Trang chỉ còn vẽ ảnh trả về + nén JPG. Gói sau bọc thêm apLoc mà luồng nền thiếu hàm → lỗi → tự làm trên trang như cũ.
- **Đo (4 trang giả 2000×1500):** thời gian trang đứng ≥ 50 ms: 1.309 ms → **0** (3.661: 664 ms). **7 kiểu lọc trùng khớp cách cũ (0 điểm lệch)**.
- **Phép thử:** t461 ⑦ (7 kiểu lọc).

## 3.661 — 16/12/2026 — Scan: cắt nắn ở luồng nền (TK 2)
- **Nguồn:** anh 16/12 "tiếp tối ưu" (rà soát Scan mục 2: xử lý ở luồng nền).
- **XLN (js/13):** tìm khung · nắn phối cảnh · xoay · làm thẳng chạy trong Web Worker + OffscreenCanvas — mã hàm chép NGUYÊN từ js/13 lúc chạy (không có bản thứ 2); bước **lọc màu (apLoc) chạy trên trang như cũ** vì js/35, js/52 bọc thêm kiểu lọc (Văn bản rõ, Photo rõ…). Không có luồng nền vẽ ảnh / luồng nền lỗi / quá 30 giây → tự làm trên trang như cũ (cả phiên). Áp cho tab Scan (`xuLyAnhScan`), CCCD (`chuanAnhCT`), quét ghi chú (QTL). js/68 đo tốc độ giữ hàm gốc (`g.goc`).
- **Đo (4 trang giả 2000×1500):** tổng thời gian trang đứng 1.522 → 664 ms, đoạn đứng dài nhất 494 → 176 ms; **ảnh ra trùng khớp cách cũ (0 điểm lệch)**, cả tài liệu và thẻ.
- **Đính chính 3.660:** lọc Giấy trắng nhanh áp cho Văn bản rõ + Giấy trắng; Xám / Đen trắng / Magic dùng bộ lọc js/52 (không đổi).
- **Phép thử:** t461 (6 ý).

## 3.660 — 16/12/2026 — Ô ngày / giờ kiểu Việt cho biên bản họp + tối ưu lọc Giấy trắng của Scan (TK 2)
- **Nguồn:** anh 16/12: "ok gộp và tối ưu, biên bản họp chỗ chọn ngày chưa thực hiện" → chọn "Hiện kiểu Việt"; tối ưu theo bản rà soát Scan (mục 1 + 5).
- **Ô ngày / giờ kiểu Việt dùng chung (js/21 NGVN):** `NGVN.ngay(iso, thuộc tính)` = ô gõ `16/12/2026` (nhận 16/12 → năm nay, 16-12-26, 16122026) + nút 📅 mở lịch của máy (ô date ẩn giữ nguyên lệnh + giá trị ISO của nơi gọi — nơi gọi không đổi cách đọc); `NGVN.gio` = giờ 24 giờ (nhận 8h30, 830, 14g). Gõ sai → báo, giữ giá trị cũ. Áp vào hộp **Biên bản họp**: Ngày, Giờ, Hạn việc giao (trước: ô của trình duyệt hiện 12/16/2026, 08:33 AM). Chỗ khác cần thì gọi NGVN.
- **Scan — lọc Giấy trắng (js/13):** nền sáng 3 kênh tính 1 lượt (`nenSang3`: đếm tần suất thay sắp xếp, 1 lần làm mờ cho cả 3 kênh) + bảng tra thay lũy thừa. Đo: 1 trang A4 ~900 ms → ~80 ms; **ảnh ra trùng khớp cách cũ (0 điểm ảnh lệch)**. Áp cho kiểu lọc **Văn bản rõ** (mặc định tài liệu — js/35) và **Giấy trắng** (js/52 locTrang2). _(Đính chính 3.661: Xám / Đen trắng / Magic dùng bộ lọc khác ở js/52 — không đổi; 3.660 ghi nhầm là áp cả Xám / Đen trắng.)_
- **Camera (js/12c):** nút ⚡ Tự động bỏ onclick viết thẳng → lệnh chung `f12c.tuDongCam`.
- **Phép thử:** t460 (7 ý).

## 3.659 — 14/12/2026 — Ảnh kèm ghi chú thành chip nhỏ (TK 2)
- **Nguồn:** anh 14/12: "em làm ảnh nhỏ lại chỉ có ký hiệu để biết, nhấp vào mới mở ra, cho gọn" → "code và gộp, tab scan gọi để sau vì nó đang ổn".
- **Sửa (js/04b2, js/04b3, js/04b7, css):** bỏ ảnh nhỏ 64 px dưới dòng; ảnh kèm gom thành **1 chip** `nkChipAnh`: 🖼 (📄 khi có ảnh tài liệu đã cắt) + số ảnh nếu > 1, rê chuột hiện tên + dung lượng. Kiểu Dòng: chip cùng hàng chữ (trước giờ); Note màu / Họp: chip trong mẩu. File khác (📎 PDF…) giữ chip tên file. Bấm chip → khung xem lớn như cũ (‹ › lật ảnh). Nút ✕ trên ảnh nhỏ chuyển vào khung xem thành **🗑 Gỡ ảnh** (thùng rác + Hoàn tác như cũ). Danh sách không còn tải ảnh nhỏ → vẽ nhẹ hơn.
- **Không làm:** tab Scan gọi QTL (anh: để sau, đang ổn).
- **Phép thử:** t459 (5 ý).

## 3.658 — 14/12/2026 — Quét tài liệu dùng chung + ảnh tài liệu trong ghi chú (TK 2)
- **Nguồn:** anh 14/12: "anh chụp bằng cam của laptop và add vào ghi chú, nên có thêm chức năng đọc nhận dạng cắt viền" → "em dùng tính năng của bên scan" → "anh cũng cần lưu định dạng vì ảnh sẽ dễ gửi cho tổ trưởng xem hơn, anh phải cắt lọc chuẩn" → "code và gộp" → "em nên làm chức năng quét riêng, rồi chỗ nào cần cứ gọi".
- **Gói mới js/13b QTL — quét tài liệu dùng chung:** bọc nguyên bộ xử lý của Scan (`xuLyTuAnh`: tìm mép giấy → nắn phối cảnh → xoay chữ đứng → làm thẳng → lọc theo Cài đặt › Scan) + màn kéo 4 góc có kính lúp (js/12 `moManCG`, móc mới `CG.tra`). Không thuật toán mới. API: `QTL.chup` (camera chế độ Tài liệu) · `QTL.chuan` · `QTL.lam` (cắt lại từ ảnh gốc) · `QTL.chinh` (kéo 4 góc) · `QTL.gui` / `QTL.chep`. Ảnh ra JPG 0,9, khổ A4 cạnh dài 1754 px.
- **Camera (js/12c):** nơi gọi có `chonTL` → nút 📄 Tài liệu (dò khung tờ giấy, ⚡ tự chụp như Quét tài liệu) / 🖼 Ảnh thường; nhớ ở cài đặt `camTaiLieu` (mặc định Tài liệu).
- **Ghi chú (gói mới js/04b7 NKQ + js/04b2):** 📷 Chụp ảnh gọi `QTL.chup`; ảnh tài liệu lưu kèm bản đã cắt + **giữ ảnh gốc** (`goc`, `quet` trong mục đính kèm). Khung xem ảnh: ✂ Cắt viền (ảnh đã gắn trước) · ⌗ Kéo 4 góc · ⟳ Xoay · kiểu lọc · ↺ Ảnh gốc · 📤 Gửi (điện thoại → Zalo) · 📋 Chép ảnh (máy tính → dán Zalo) · ⬇ Tải về tên `GhiChu_<ngày giờ>_<dòng ghi chú>.jpg`. Cắt lại = file mới; bản cắt cũ đã lên Drive → thùng rác Hôm nay. Mã Drive ảnh gốc tính là file của app (không bị quét rác).
- **Không làm:** 🔤 Đọc chữ (anh chưa chốt). Bên Scan không đổi hành vi.
- **Phép thử:** t458 (8 ý, ảnh tờ giấy giả máy vẽ, camera giả của trình duyệt).

## 3.657 — 12/12/2026 — Lưu trữ thống nhất bước 3: ma trận chốt dạng gọn + sổ khóa lưu máy (TK 2)
- **Nguồn:** anh 12/12: "các chỗ lưu có thống nhất với nhau hay mỗi tab lưu 1 kiểu" → "code hết và gộp" (bước 1 = 3.653 bảng gọn kho số liệu, bước 2 = 3.655 Lịch qua nhật ký đồng bộ).
- **Ma trận chốt tháng (js/99k MTT):** lưu máy `mtt_<tháng>` dạng bảng gọn như kho số liệu 3.653 (`slBangGonCot`: cột số → Float64Array, chỉ mục từ điển → Uint16/Int32Array). Drive vẫn JSON mảng thường (`slJsonThay`) — máy cũ đọc được. Bản cũ trong máy đọc ra → tự đổi khi máy rảnh (`slHenGon(id, MTT.gon)`; js/22 `slHenGon` nhận hàm đổi riêng). Đang chốt thì không đổi (khỏi ghi đè bản mới). Đo bộ giả cỡ thật gia31 (25.001 món, 182 cột): đọc IndexedDB 75–120 ms → 70–100 ms (lợi ít hơn Mẫu 31 vì bảng ma trận đa phần cột từ điển) — mục tiêu chính là cùng 1 định dạng.
- **Kho PDF: không đổi** — bảng PDF nằm trong sổ `kpdf` nhỏ (vài trăm dòng / file), đổi dạng không đáng rủi ro.
- **Sổ khóa lưu máy (mới):** `tools/so_khoa_may.py` quét `localStorage / sessionStorage` (khóa chữ, hằng, hàm bọc `doc(k)` / `lsDoc(k)`) → `docs/SO_KHOA_MAY.md` (30 khóa: loại, chỗ dùng, mô tả ở `tests/khoa_may.json`). `tests/kiem.py` thước đo mới "khóa máy chưa ghi sổ" (mốc 0). QUY_CHUAN mục 19: 3 tầng lưu (kho D / kho file IndexedDB / DBN đồng bộ), localStorage chỉ trạng thái vặt riêng máy, khóa mới tiền tố `tuhoso_`, khóa cũ giữ tên.
- **Phép thử:** t457 (4 ý: chốt → gọn + đọc y hệt, bản cũ tự đổi, JSON Drive, sổ khóa đủ).

## 3.656 — 12/12/2026 — Chuẩn hóa mã phần ghi chú (TK 2)
- **Nguồn:** anh 12/12: "do phần ghi chú làm đầu tiên nên còn kiểu cũ nên đồng bộ theo chuẩn mới … tất cả nên đồng bộ trong app" (trong lệnh "code hết và gộp").
- **Sửa (js/04b2, js/04b3, js/04b):** bỏ toàn bộ `on…=""` viết thẳng trong khung ghi chú (Dòng / Note màu / 📎 / xem ảnh): bấm / đổi / gõ chữ → `data-lenh` (bộ nghe chung GD — chuẩn 3.476); rời ô (lưu + thu), vào ô (tự cao), phím Enter / Backspace của dòng, Enter ô Gõ việc, kéo thả mẩu Note màu, vuốt ảnh, nhấn chấm màu (giữ focus) → bộ nghe chung của khối ghi chú (`data-roi`, `data-keo`, `data-giu`, `data-a1/a2`). Giao diện, hành vi không đổi. **Giữ nguyên** các ô / nút HSSV (`hs…`, `ccChep`): có thể nằm trong cửa sổ nổi (Document Picture-in-Picture — trang riêng, bộ nghe chung không với tới) — ghi chú lý do trong mã.
- **Phép thử:** t456 (8 ý: phím, ô Gõ việc, vào / rời ô, kéo thả, 📎, chấm màu, không còn on…="").

## 3.655 — 12/12/2026 — Lịch · ghi chú đồng bộ theo khuôn nhật ký chung (TK 2)
- **Nguồn:** anh 12/12: "do phần ghi chú làm đầu tiên nên còn kiểu cũ nên đồng bộ theo chuẩn mới, nền màu vàng hay gì đó chỉ là giao diện còn tất cả nên đồng bộ trong app" (trong lệnh "code hết và gộp" bước thống nhất lưu trữ).
- **Rủi ro đã có (đọc mã):** `dayLichLenDrive` GHI ĐÈ cả `_Hệ thống/lich.json` mà không kéo về gộp trước; máy chỉ kéo lịch 1 lần lúc nối Drive → mở 2 máy cùng ghi, máy đẩy sau có thể xóa ghi chú máy kia vừa ghi.
- **Gói mới js/36e-dong-bo-lich.js (DBL):** sổ nhật ký đồng bộ `lc` (js/36b DBN — như danh sách hồ sơ / số liệu / kho PDF / cài đặt): mỗi việc lịch (v|id), mẩu ghi chú — TO-DO / Note màu / cuộc họp (n|id), ghi chép ngày (k|ngày) là 1 mục; đẩy = file thay đổi nhỏ `_Hệ thống/lich/td_lc_…`, kéo xong mới đẩy, bản Drive xác nhận sau thắng; xóa lan (kèm dấu xóa cho đường cũ). Kéo mỗi phút (tab đang mở) + khi quay lại app + lúc nối Drive. `lich.json` vẫn ghi cho máy chưa cập nhật (thôi khi bật "Máy cũ đã cập nhật hết"); đọc `lich.json` bỏ mục đã theo nhật ký. Cắm rút: tắt nhật ký đồng bộ → đường cũ.
- **Phép thử:** t455 (3 máy giả + Drive giả, 8 ý).

## 3.654 — 12/12/2026 — Mở app: ghi chú không chờ dựng kỳ, dựng sẵn tháng phụ khi rảnh (TK 2)
- **Nguồn:** anh 12/12 (ảnh TO-DO cột Xã · Tổ trống): "khi mới mở cập nhật còn chậm" → "ok code và gộp".
- **Nguyên nhân:** ① ghi chú (GCDB) chỉ nhận tổ khi đã dựng kỳ → lúc mở app phải dựng kỳ (nặng nhất) mới hiện cột Xã · Tổ / dòng chọn. ② dựng sẵn số liệu (slNapSan) dựng tới 12 tháng, giữa các tháng chỉ nghỉ 1 giây dù anh đang thao tác.
- **Sửa:** ① js/04b5 — nguồn tổ = **danh bạ** (KHO.dsKhach: tổ của khách có mặt trong Mẫu 31 mới nhất của danh bạ, xã, Hội + KHO.toDanhBa: tên tổ trưởng, điểm GD, ấp); bỏ tổ vay trực tiếp; danh bạ chưa đọc xong lúc vẽ → chờ tối đa 15 giây rồi vẽ lại; máy chưa có danh bạ → dựng kỳ như cũ. Không dựng kỳ chỉ vì ghi chú / hộp chọn. ② js/22-so-lieu — kỳ không ưu tiên chỉ dựng khi anh để yên máy ≥ 2,5 giây (2 kỳ ưu tiên vẫn dựng ngay).
- **Phép thử:** t451 ④ viết lại (chưa dựng kỳ → có nhãn ngay từ danh bạ, không dựng kỳ; danh bạ chưa sẵn → chờ rồi vẽ lại), ① / ⑤ lấy tổ theo nguồn của GCDB.

## 3.653 — 12/12/2026 — Bảng số liệu lưu dạng gọn trong máy (TK 2)
- **Nguồn:** anh 12/12 duyệt "đổi cách lưu bảng" (đề xuất sau khi đo: đoạn đứng máy còn lại lúc mở app là trình duyệt đọc bảng lớn từ IndexedDB) → "code và làm theo em, gộp".
- **Đo (bộ giả cỡ thật gia31, bảng Mẫu 31 175 cột × 25 nghìn dòng):** đọc bảng từ IndexedDB 331–406 ms → 50–55 ms; sao chép cấu trúc 520 → 34 ms; dựng bộ kỳ: tổng thời gian đứng máy 766 → 242 ms, đoạn dài nhất 206 → 162 ms; Kiểm tra kỳ tổng 1.080 → 760 ms. Đoạn còn lại ~0,15–0,2 s chủ yếu là trình duyệt dọn bộ nhớ sau khi dựng 25 nghìn dòng.
- **Sửa (js/22-so-lieu, js/99ia):** `slBangGon` — khi lưu bảng vào máy: cột mã (chỉ số từ điển) → Uint16Array / Int32Array, cột số (toàn số hữu hạn) → Float64Array, cột chữ giữ nguyên; `slMoBang` / `slMoBangDan` đọc cả 2 dạng (`slCotThang`) — giá trị ra y hệt. Lưu dạng gọn ở: nạp file (slGhi), tải từ Drive (slDocBang), dời ô (slDoiKhoa). Bảng cũ đọc ra → `slHenGon` chuyển dạng gọn khi máy rảnh (từng bảng 1). **Drive giữ mảng thường** (`slJsonThay` khi JSON) — máy khác / bản cũ đọc như trước; kho PDF chép bảng từ kho số liệu đổi về mảng thường.
- **Phép thử:** t454 (4 ý: dạng gọn + đọc y hệt, bảng cũ tự chuyển, JSON Drive mảng thường, bộ kỳ gọn = cũ); hồi quy đủ.

## 3.652 — 12/12/2026 — Hoàn chỉnh Nhật ký họp + bớt giật lúc mở app (TK 2)
- **Nguồn:** anh 12/12: "đã giảm giật nhưng vẫn còn, em tiếp tục nghiên cứu và hoàn chỉnh chức năng họp" → đề xuất 6 mục → "code và làm theo em, gộp".
- **Họp (js/04b6, js/04b, js/04b3):** ① việc giao có trạng thái ✓ xong (dòng TO-DO đã tick) / ⏰ quá hạn / đang làm; danh sách cuộc họp ghi ☑ xong/tổng + ⏰; **Cần xử lý** ở Hôm nay có "📓 n việc giao quá hạn" (bấm → 📚 Tất cả lọc quá hạn). ② **📋 Chèn mẫu** — khung đề mục theo loại họp (mặc định cho Giao ban / Họp tổ / Làm việc với xã / Hội; sửa ở ⚙ — `D.cauHinh.hopMau`). ③ Thành phần: chip gợi ý từ các cuộc họp trước. ④ Lịch: ngày có cuộc họp có dấu 📓. ⑤ In biên bản kèm tối đa 6 ảnh + chỗ ký Thư ký / Chủ trì. ⑥ 📚 Tất cả: lọc theo Xã › Điểm GD › Hội › Tổ (dòng chọn) + ⏰ có việc quá hạn.
- **Giật (js/22-so-lieu):** slXaTenTu tính chữ hoa / thường 1 lần mỗi tên (124 → 19 ms / bộ cỡ thật); slMoBangDan nhường máy theo thời gian (~25 ms). Phần còn lại lúc mở app là trình duyệt đọc bảng lớn từ IndexedDB (~0,2 s / bảng) → bản sau đổi cách lưu (anh đã duyệt).
- **Phép thử:** t452 ⑧ (3 ý), ④ đổi theo ☑ xong/tổng.

## 3.651 — 12/12/2026 — Ghi chú không vẽ lại thừa (TK 2)
- **Nguồn:** anh 12/12: "chỗ ghi chú kiểu em đang vẽ lại giao diện nên gây ra hiện tượng lag chỗ ghi chú".
- **Đo:** 1 lần vẽ khung ghi chú (15 dòng, bộ giả cỡ thật) ~15 ms — không nặng; cái gây giật là khung bị THAY TOÀN BỘ mỗi khi việc khác gọi vẽ lại (đồng bộ, đổi kỳ, dựng xong số liệu…) dù nội dung không đổi → ảnh kèm nạp lại, nháy, con trỏ đang gõ nhảy.
- **Sửa (js/04b3 `veNhatKy`):** nhớ HTML lần vẽ trước — giống hệt thì không thay khung; phải thay thì giữ ô đang gõ (textarea dòng / ô Gõ việc / ô tìm tổ): chữ chưa lưu, focus, vị trí con trỏ.
- **Phép thử:** t453 (4 ý).

## 3.650 — 12/12/2026 — 📓 Nhật ký họp (TK 2)
- **Nguồn:** anh 12/12: "trong ghi chú anh cần thêm 1 chức năng ghi nhật ký, kiểu có 1 cuộc họp sẽ ghi lại nội dung cuộc họp" → kế hoạch → "loại họp có thể chỉnh sửa trong cài đặt kế bên cho linh hoạt, ngày giờ như em đề xuất, địa bàn cho chọn, có thể có tại PGD, còn lại theo em".
- **Gói mới js/04b6-nhat-ky-hop.js (NKH):** chế độ thứ 3 của ghi chú Hôm nay **📓 Họp** (cạnh Dòng / Note màu): danh sách cuộc họp của ngày (giờ · loại · dòng đầu nội dung · 📍 địa bàn · số việc / file), **＋ Ghi cuộc họp**, **📚 Tất cả cuộc họp** (tìm chữ không dấu, lọc loại). Hộp ghi: Loại (⚙ sửa danh sách ngay bên cạnh — `D.cauHinh.hopLoai`), Ngày, Giờ (mặc định lúc bấm), Địa bàn (🏢 Tại PGD hoặc dòng chọn Xã › Điểm GD › Hội › Tổ của GCDB), Chủ trì, Thành phần, Nội dung (tự lưu khi gõ), Kết luận / việc giao (hạn, **→ TO-DO** tạo dòng ngày hạn gắn tổ của cuộc họp), 📷 Chụp ảnh / 📁 File (cách gắn của ghi chú), 🖨 In biên bản (khuôn in chung), 🗑 Xóa (thùng rác).
- **Lưu:** 1 cuộc họp = 1 mẩu ghi chú `kieu:'hop'` (chung kho + đồng bộ lịch, thùng rác); `ntNgay` bỏ mẩu họp khỏi lưới Note màu. GCDB (js/04b5) thêm `dangKyNgoai` để gói khác dùng dòng chọn.
- **Phép thử:** t452 (8 ý).

## 3.649 — 12/12/2026 — TO-DO: ✓ Xác nhận tổ tự nhận + ô chọn đậm (TK 2)
- **Nguồn:** anh 12/12 (ảnh bảng TO-DO: dòng Tùng chọn tay có ✓ xanh, dòng tự nhận không): "nút xã, điểm GD để lọc cho màu đậm và nổi lên 1 chút, app tự nhận sau khi xác nhận sẽ giống nhau hết cho dễ xem".
- **Sửa (js/04b5, js/04b3, css):** nút **✓ Xác nhận n** (cạnh ⇅ Sắp theo địa bàn, chỉ hiện khi còn dòng app tự nhận CHẮC) → ghi `dbTo` cho các dòng đó như chọn tay — hiện ✓ giống nhau, sửa chữ sau này không đổi tổ; ↶ hoàn tác. Ô chọn Xã · Điểm GD · Hội · ô Tổ ở dòng chọn: chữ đậm, nền sáng, viền nâu, bóng nổi; ô đã chọn đậm màu hơn.
- **Phép thử:** t451 ⑪ (2 ý).

## 3.648 — 11/12/2026 — Bớt giật khi dựng số liệu / Kiểm tra kỳ (TK 2)
- **Nguồn:** anh 11/12: "chạy giật lag", "giật lag như hz thấp" → đề xuất B → "ok tiếp tối ưu".
- **Đo (bộ giả cỡ thật tests/gia31, 25 nghìn món, Playwright longtask):** trước — dựng kỳ (KHO.nap) đứng máy liền 608 ms, Kiểm tra kỳ 1.024 ms, chốt ma trận 612 ms. Sau — 244 ms, 231 ms, 447 ms (chốt chỉ chạy khi máy rảnh ≥ 60 giây; phần còn lại là trình duyệt ghi / đọc IndexedDB — không chia được nếu không đổi cách lưu).
- **Sửa (kết quả số liệu không đổi):** ① `slMoBangDan` (js/22-so-lieu) — giải nén bảng từng 3.000 dòng, nhường máy giữa phần; `slBo0` nhường máy sau đọc bảng + dùng giải nén từng phần. ② `slKiemTra` (js/22k) nhường máy ở 3 chỗ (sau phép đối chiếu sẵn có · giữa 2 nửa phép kiểm · trước bảng đối chiếu chéo). ③ `slChuan` nhớ kết quả theo chuỗi (hàm thuần; tối đa 50 nghìn mục rồi làm lại) — Kiểm tra kỳ chuẩn hóa tên xã ~100 nghìn lần. ④ `twTinh31` (js/22i) gọi khoa(o) 1 lần / dòng (trước 2 lần).
- **Phép thử:** hồi quy đủ 330/331 — t396 trượt khi chạy song song: phép thử đọc dấu lãi dồn trên bộ cũ trong khi toNap dùng bộ đã làm mới sau slGhi (dựng bộ nay nhường máy nên chậm hơn) → t396 kiểm trên bộ toNap dùng (K8.B); chạy 4 bản song song đạt cả 4.

## 3.647 — 11/12/2026 — TO-DO dạng bảng ẩn + chụp ảnh kèm bằng khung camera của app (TK 2)
- **Nguồn:** anh 11/12: "nếu được các dòng sắp xếp theo như 1 bảng ẩn, có thể sắp xếp khi nhấp vào" · "nếu chưa có xã tổ của dòng coi như trống" · "chỗ thêm file kèm sau này nên nối với camera để chụp ảnh và lưu kèm" → kế hoạch → "code và gộp".
- **Bảng ẩn (js/04b5, js/04b3, css):** dòng tiêu đề mảnh ☐ · Xã · Tổ · Nội dung · Giờ; mỗi dòng có cột Xã, Tổ (app tự nhận / chọn tay ✓; chưa rõ → trống, rê chuột thấy 📍＋; "?" khi lệch). Bấm tiêu đề: ▲ → ▼ → về thứ tự ghi (+ chữ "↺ thứ tự ghi"). Sắp Xã: xã quản lý trước › tổ › giờ ghi. Dòng trống luôn cuối, giữ thứ tự ghi. **Chỉ cách xem** — thứ tự lưu không đổi (⇅ Sắp theo địa bàn vẫn để đổi hẳn); nhớ ở `D.cauHinh.nkSx`; đang sắp thì ẩn ↑↓. Điện thoại: ẩn cột Xã / Giờ. Bỏ nhãn chip 📍 cạnh giờ (thay bằng 2 cột).
- **Camera (js/12c, js/04b2):** `moCamera({muc:'ghichu', cb})` — chế độ mới của khung camera Scan: không cần mở hồ sơ, chụp tay (không tự chụp), nhiều tấm, Xong → trả ảnh về. `nkChonFile(chụp)` (📎 › 📷 Chụp ảnh và nút 📷 cạnh ô Gõ việc) dùng khung này khi trình duyệt có camera; bị chặn quyền / không có camera → báo, lần bấm sau chọn ảnh như cũ (`NK_CAM_CU`). Dòng "📷 Ảnh …" tạo từ nút 📷 gắn tổ đang chọn ở dòng chọn.
- **Phép thử:** t451 ⑨ (2 ý), ⑩ (camera giả); các ý cũ đọc cột Xã · Tổ.

## 3.646 — 11/12/2026 — TO-DO tự nhận theo CCCD / KU / tên hộ + sửa dựng kỳ rỗng lúc mở app (TK 2)
- **Nguồn:** anh 11/12: "trong ghi chú anh luôn ghi tên tổ hoặc mã tổ nếu có hoặc vài thông tin về hộ như mã KH, CCCD → làm chức năng tự lọc" → kế hoạch → "code và gộp".
- **Tự nhận thêm (js/04b5):** CCCD 12 số / CMND 9 số → khách → tổ; số khế ước 12–16 số → món → tổ; tên hộ sau chữ "hộ" (thử 5 → 2 chữ; đúng 1 khách, hoặc khách trong tổ ghi kèm). Thứ tự: chọn tay → mã KH / CCCD / KU → mã tổ → tên tổ trưởng → tên hộ; 2 nguồn chỉ 2 tổ khác → "📍 ?" kèm lý do. Rê nhãn: "theo mã KH … / CCCD …1234 / số KU …123456 / hộ …". Đang gõ ô Gõ việc (chưa chọn tổ) → "📍 sẽ gắn: Tổ … (theo …)". Chỉ đọc danh bạ khách (chỉ mục dựng 1 lần / bản danh bạ).
- **Sửa lỗi (phát hiện qua t241 khi hồi quy 3.645):** Hôm nay vẽ lúc mở app trước khi danh mục số liệu nạp xong → GCDB gọi KHO.nap → dựng kỳ RỖNG và giữ trong bộ đệm kỳ (TO_KS) → tab Tổ có thể dùng kỳ rỗng tới khi đổi kỳ / tải lại. Nay chỉ dựng khi `KHO.soBang()` > 0, chưa có thì thử lại sau 15 giây; kỳ chung đổi trong lúc dựng thì không gán. (Rủi ro này có từ 3.643 khi trang Hôm nay có dòng ghi chú.)
- **Phép thử:** t451 ⑧ (2 ý); t241 đạt lại.

## 3.645 — 11/12/2026 — TO-DO: dòng chọn Xã › Điểm GD › Hội › Tổ (TK 2)
- **Nguồn:** anh 11/12 (ảnh dòng lọc bảng 10C): "nên để 1 dòng lọc chung thêm 1 ô tổ … em bố trí cách ghi và chọn cho nhanh" → "ý anh là lấy phần lọc này làm cho ghi chú … em nghĩ cách tối ưu thuận tiện khi làm".
- **Sửa (js/04b5, js/04b3, css):** ① **Ghi mới:** trên ô "Gõ việc…" có dòng 📍 [Xã] › [Điểm GD] › [Hội] › [Tổ: gõ tên / mã…] — gõ → gợi ý (tên tổ trưởng / mã tổ / ấp, không dấu, trong phạm vi đã chọn), ↑↓ Enter hoặc bấm chọn → chip ✓ Tổ (Xã / Điểm / Hội tự điền), con trỏ về ô Gõ việc; mọi dòng ghi từ ô này gắn tổ (📍✓), tổ giữ lại để ghi tiếp; ✕ bỏ chọn. ② **Hộp 📍 chỉnh dòng:** dùng chung dòng chọn này (thêm Hội), Enter chọn tổ đầu. ③ Danh sách tổ theo **Mẫu 31 mới nhất**. ④ Hôm nay vẽ trước khi danh mục số liệu nạp xong → thử dựng kỳ lại sau 15 giây.
- **Không đổi:** bảng 10C; nhãn 📍, ⇅, tự nhận; dữ liệu cũ. Bọc `dongGoThem` / `dongThem` (js/04b2) — cách ghi cũ y nguyên khi không chọn tổ.
- **Phép thử:** t451 ⑦ (2 ý).

## 3.644 — 11/12/2026 — TO-DO: chọn tay Xã › Tổ từng dòng (TK 2)
- **Nguồn:** anh 11/12 (ảnh: 6/9 dòng có nhãn, 3 dòng không, 2 dòng mã KH ra tổ khác tổ anh ghi): "mỗi dòng nên có chỗ thêm chỉnh xã, tổ" → kế hoạch → "code và gộp".
- **Sửa (js/04b5, js/04b3, css):** bấm nhãn 📍 (hoặc 📍＋ ở dòng chưa nhận ra) → hộp chọn Xã › Điểm GD (ô chọn như Lọc địa bàn) + ô tìm tên tổ trưởng / mã tổ → bấm tổ: lưu `dbTo` vào dòng (chữ không đổi, đồng bộ như ghi chú), nhãn 📍✓ màu xanh; ↺ Để app tự nhận; ↶ hoàn tác. Tổ chọn tay thắng mọi cách dò; ⇅ coi là chắc.
- **Mã KH ↔ chữ "Tổ <tên>" lệch** (khách thuộc tổ khác tổ ghi) → "📍 ?" kèm lý do, không tự sắp (trước: lấy theo mã KH).
- **Phụ:** chưa chọn kỳ chung → dựng kỳ mới nhất; kỳ rỗng thì không gán TO_K (tránh tab khác tưởng đã dựng).
- **Phép thử:** t451 ⑥ (3 ý), ② đổi theo 📍＋.

## 3.643 — 11/12/2026 — Sửa nhãn Xã › Tổ / nút Sắp không chạy ở Hôm nay (TK 2)
- **Nguồn:** anh 11/12 (ảnh TO-DO 9 dòng, không nhãn nào): "anh thấy chưa chạy được sắp xếp".
- **Nguyên nhân:** trang Hôm nay mở đầu chưa dựng kỳ (TO_K chỉ dựng khi vào tab Tổ / Sao kê / Địa bàn…) → GCDB không có danh sách tổ → không nhãn, nút ⇅ báo chưa có số liệu. Phép thử 3.642 dựng kỳ sẵn nên không lộ.
- **Sửa (js/04b5):** `GCDB.choKy` — chưa có kỳ thì dựng kỳ chung 1 lần khi máy rảnh (requestIdleCallback, như Địa bàn / Scan: KHO.nap + toGanNeuTrong), xong vẽ lại Hôm nay (đang gõ thì để lần vẽ sau); bấm ⇅ khi chưa có kỳ → dựng rồi sắp. Mã KH: danh bạ khách chưa nạp → tra món Mẫu 31 kỳ dựng. **Tên ngắn** (2–3 chữ cuối tên tổ trưởng, vd "Tổ Hồng Nhung") — đủ họ tên ưu tiên, tên ngắn chỉ chắc khi đúng 1 tổ.
- **Phép thử:** t451 ④ (Hôm nay chưa dựng kỳ + danh bạ trống), ⑤ (tên ngắn).

## 3.642 — 11/12/2026 — Ghi chú TO-DO: nhãn Xã › Tổ + nút Sắp theo địa bàn (TK 2)
- **Nguồn:** anh 11/12 (ảnh TO-DO LIST): "ghi chú tự động gom và sắp xếp theo xã, điểm GD, tổ" → "bật dòng xã, tổ là đủ; lúc ghi anh ghi nhanh, rảnh ghi cụ thể lại và sắp xếp; app hỗ trợ nút sắp xếp tự động nếu chắc chắn" → "code và gộp".
- **Gói mới js/04b5-ghi-chu-dia-ban.js (GCDB):** dò tổ của 1 dòng — ① mã KH 10 số (danh bạ khách) → ② mã tổ 7 số → ③ "Tổ <tên tổ trưởng>" khớp đúng 1 tổ (bỏ dấu, hoa thường). Trùng tên tổ trưởng → "📍 ?" (rê chuột xem lý do), không có gì → không nhãn.
- **Nhãn** "📍 Xã › Tổ …" cạnh giờ mỗi dòng (rê chuột: Xã › Điểm GD › Tổ (mã)). **Nút ⇅ Sắp theo địa bàn** (≥ 2 dòng): dời dòng chắc chắn theo Xã (xã quản lý trước) › Điểm GD › Tổ, trong tổ giữ thứ tự; dòng chưa rõ xuống cuối giữ thứ tự; chỉ đổi thứ tự (`thuTu`), chữ không đổi; ↶ hoàn tác.
- **Không đổi:** Note màu, tick / 📎 / 🕘 / ↑↓, dữ liệu cũ. Cắm rút: bỏ dòng <script> 04b5.
- **Phép thử:** t451 (5 ý, bộ giả gianho31).

## 3.641 — 11/12/2026 — Theo dõi hộ vay cả năm: tự Kiểm tra kỳ tháng cũ (TK 2)
- **Nguồn:** anh 11/12 (về T1–T8 trống vì chưa Đạt): "em nên tự chạy, nếu có thể" → kế hoạch → "code và gộp".
- **Nguyên nhân:** tự kiểm ngầm (3.156) chỉ kiểm tháng vừa đổi số liệu / tháng đang xem → tháng cũ nạp xong không mở lại thì chưa từng Kiểm tra kỳ → không Đạt → không chốt ma trận.
- **Sửa (js/99k):** `MTT.kiemKy` — trong `MTT.lichSu`, tháng có Mẫu 31 chốt tháng mà chưa kiểm / kết quả cũ → chạy `slKiemTra(tháng, ngầm)` (đúng hàm Nạp & KT) trước khi xét chốt; thanh tiến độ ghi Kiểm tra kỳ / Chốt tháng đang làm. `MTT.lyDo` chưa Đạt ghi rõ: thiếu file …, sai ngày số liệu …, file 0 dòng. Luật Đạt / chốt, báo cáo khác, tự kiểm cũ: không đổi.
- **Phép thử:** t450 ⑥ (tự kiểm 1 lần, lần sau không kiểm lại, lý do chưa Đạt).

## 3.640 — 11/12/2026 — Sửa Theo dõi hộ vay cả năm chỉ ra 1 tháng (TK 2)
- **Nguồn:** anh 11/12 (ảnh, khách vay 22/01/2025): "chưa ra số liệu" — chỉ T11 có số, T1–T10 "chưa có số liệu" dù Drive đã có MT_2026-09 / MT_2026-10.
- **Nguyên nhân (2 lỗi js/99k):** ① `MTT.doc` tải bản chốt trên Drive: `slMoGZ` đã trả đối tượng mà còn `JSON.parse` lần 2 → luôn lỗi, nuốt lỗi trả null (lỗi có từ 3.612 — máy không tự chốt tháng đó thì không mở được bản Drive). ② Sổ ma trận máy này chỉ nhận tháng / mã file Drive khi chính máy chốt + đẩy → tháng máy khác chốt có thể không có mã file.
- **Sửa:** ① nhận cả đối tượng lẫn chữ. ② `MTT.dongSo` — trước khi đọc lưu vết, nhận mã file từ sổ `ma_tran_so.json` trên Drive (chỉ thêm, không ghi đè dấu nguồn máy này). ③ `MTT.lyDo` — tháng thiếu ghi lý do: chưa nạp Mẫu 31 chốt tháng / có Mẫu 31 nhưng Kiểm tra kỳ chưa Đạt / không tải được bản chốt (lỗi) / chốt lỗi.
- **Số liệu thật (đọc sổ Drive, không đưa vào repo):** ma trận đã chốt T9, T10, T11/2026; T1–T8 chưa chốt → sau bản này vẫn ghi lý do (cần Kiểm tra kỳ Đạt mới tự chốt).
- **Phép thử:** t450 ⑤ (máy mất bản chốt + sổ thiếu tháng → nhận từ sổ Drive, tải về có số; tháng tải lỗi / chưa nạp ghi lý do) — trên mã cũ trượt đúng lỗi JSON.

## 3.639 — 11/12/2026 — Sửa nút "Tên ấp cũ" đè ô lọc khi mở Gia Lộc (TK 2)
- **Nguồn:** anh 11/12 (ảnh Số liệu › Sao kê): "giao diện bị như vậy khi mở Gia Lộc".
- **Nguyên nhân:** js/83 (3.407) chèn nút 🏷 Tên ấp cũ vào cuối hàng ô chọn (`.pv-hang1`) — hàng ô chọn đã đổi bố cục ở các bản sau → nút đè lên ô chọn ấp, nút ↺ và nút ghim; hàng ô chọn bị đẩy xuống 2 dòng. Tái hiện được trên bộ giả gianho31 (xã 540034).
- **Sửa (js/83, css/app.css):** chữ Gia Lộc + nút 🏷 Tên ấp cũ cùng nằm trên dải tiêu đề LỌC ĐỊA BÀN (trước nút Tìm tổ / Chip); danh sách ấp cũ khi bật vẫn hiện dưới khung. Khung lọc còn 1 hàng ô chọn (cao 113 → 87 px trên bộ giả).
- **Phép thử:** t327 ý ① đổi theo vị trí mới + kiểm nút không đè ô / nút nào (mã cũ: đè `pv-ap`, `pv-x`, `pv-gh` → trượt; mã mới đạt 12/12).

## 3.638 — 08/12/2026 — Theo dõi 1 hộ vay cả năm (TK 2)
- **Nguồn:** anh 08/12 (ảnh báo cáo Sao kê TK 105): "theo dõi của 1 hộ vay trong năm, số tiền CK vào và số tiền CK trả lãi qua từng tháng" · "cũng cần xem diễn biến dư nợ qua các tháng" · "đầu có ghi ngày vay" · "code và gộp — mục tiêu: diễn biến dư nợ theo tháng, TK 105 vào ra, CK trả gốc hay trả lãi, thu lãi từ tiền mặt hay từ TK 105".
- **Gói mới `js/99l-ho-nam.js` (HNAM):** hộp 3 bảng — ① TK 105: số dư đầu / cuối tháng, khách chuyển vào, ra khỏi 105 (ngoài trả nợ), lãi phải thu, trả lãi, trả gốc, **trả bằng (suy luận)**: 🏦 trích từ số dư 105 · 🏦 KH chuyển vào rồi trích (hoặc 💵 tiền mặt) · 💵? tiền mặt (105 trống) · 🟠 thu lãi < phải thu; ② dư nợ cuối tháng · trong hạn · quá hạn · khoanh · giải ngân trong tháng · thu nợ gốc · tăng / giảm; ③ từng món (chương trình, KU, **ngày vay**, hạn trả, mức vay, dư nợ T1–T12). Đầu hộp: tên, mã KH, tổ, TK 105, món vay kèm ngày vay. Chọn năm; In (khuôn chung) · Excel 3 sheet. Tháng chưa nạp Mẫu 31 → "chưa có số liệu".
- **Nguồn số:** ma trận chốt từng tháng (③ — lưu vết, QUY_CHUAN 15 L1) qua cửa mới `MTT.lichSu(năm, mã KH)` trong js/99k (chỉ mở cột cần; tháng có Mẫu 31 chưa chốt → chốt trước, có thanh tiến độ); tháng 12 năm trước = số dư đầu tháng 1. Khách chuyển vào = (số dư cuối − đầu) + trả lãi + trả gốc (như báo cáo Sao kê TK 105). Mẫu 31 không ghi trả bằng gì → **suy luận**, ghi rõ chân bảng.
- **Mở:** thẻ khách Tra cứu (js/22f) nút 📈 Theo dõi cả năm · báo cáo Sao kê TK 105 bấm Mã KH — **không đổi mã báo cáo** (t276 bản chụp): khung xem nạp xong, HNAM gạch chân ô Mã KH (cột 2, 10 số) + bắt cú bấm (không thêm onclick).
- **Phép thử:** t450 (mới, 9 — tính trên dữ liệu giả nhiều tháng; khớp báo cáo 1 tháng trên bộ gianho31; hộp / in / Excel; link trong khung báo cáo). t276 (bản chụp báo cáo) đạt — lần đầu em đổi ô Mã KH thành link làm khác bản chụp, đã bỏ, dùng cách gắn sau khi hiện.

## 3.637 — 08/12/2026 — Xin lại quyền Drive theo cú bấm, việc ngầm không mở cửa sổ Google (TK 2)
- **Nguồn:** anh 08/12 "dạo này anh thấy Drive hay hỏi đăng nhập lại" → "iPhone chưa dùng, tối ưu bản web trước, em cứ tối ưu cách tốt nhất".
- **Nguyên nhân (đọc mã):** quyền Google ~1 giờ; xin lại phải mở cửa sổ Google — trình duyệt chỉ cho khi người dùng vừa bấm. Từ 3.613 có thêm nhiều việc chạy ngầm (tự chốt ma trận, 10C, nhật ký, quét mỗi phút) → thường chính việc ngầm đụng lúc quyền hết → tự mở cửa sổ (bị chặn → chip 🟡 bấm để nối, hoặc bật lên bất ngờ).
- **js/06c:** `canToken` — không phải anh vừa bấm (mốc `DR.bamLuc` ≤ 2 giây, kèm `navigator.userActivation`) → **không mở cửa sổ Google**: đánh dấu `DR.choQuyen`, lệnh vào hàng chờ (lệnh ghi đè sổ chung vẫn báo lỗi để lượt sau làm lại); `drBamGiaHan` (bấm chuột / phím, chặn lặp 30 giây): đã từng nối trên máy và quyền còn < 5 phút / đã hết / đang chờ → xin lại ngầm ngay trong cú bấm → hàng chờ tự chạy. Hàng chờ gộp lệnh ĐỌC trùng địa chỉ. Chip "🟡 Drive chờ cấp lại quyền — bấm bất kỳ đâu". Giữ "lần bấm đầu sau khi mở app thì nối" (3.48) và nút Nối Drive.
- **Giới hạn:** app web không có máy chủ riêng thì Google không cho giữ quyền > 1 giờ — vẫn phải xin lại, nay gắn vào cú bấm nên gần như không thấy.
- **Phép thử:** t449 (mới, 6 — Google giả); 33 phép có Drive đạt.

## 3.636 — 08/12/2026 — T1: SheetJS 0.20.3 chép trong repo (TK 2)
- **Nguồn:** `KY_THUAT_MOI_0512.md` mục 4 (anh 05/12 "chép file vào repo") → anh 08/12 mở host `cdn.sheetjs.com` cho môi trường phiên ("đã mở").
- **Thư viện:** `js/thu_vien/xlsx-0.20.3.full.min.js` (tải từ cdn.sheetjs.com, `version="0.20.3"`) + `LICENSE-sheetjs-0.20.3.txt` (Apache-2.0). Thay 0.18.5 (jsDelivr npm — còn CVE-2023-30533, CVE-2024-22363). Dấu SHA-384 trong `TV_DAU`.
- **js/01 bộ nạp:** khóa cất máy theo số bản (`tv.khoa` = `xlsx@0.20.3`) — máy cũ đã cất 0.18.5 tự tải bản mới; chưa tải được (mất mạng ngay sau cập nhật) → tạm dùng bản cũ đã cất; `tvMa(ten)` cho luồng phụ; URL tương đối đọc qua `TV_GOC` (phép thử). **js/22** luồng phụ đọc Excel dùng `tvMa('xlsx')`. `slSuaRef` đã đọc `ws['!data']` từ 3.620.
- **So số liệu:** đọc 26 file mẫu (tests/gia, gia31, gianho, gianho31) bằng 0.18.5 và 0.20.3 → **0 file khác** (loại, kỳ, số dòng, nội dung từng dòng); thời gian 17,1 → 18,4 s (dao động lần chạy).
- **Phép thử:** t448 (mới, 5 — nạp bản mới, máy cũ tự nâng, mất mạng dùng bản cũ, sai dấu không nạp, luồng phụ + xuất / đọc lại); tests/tv.js chuyển `TV_GOC` về file repo. QUY_CHUAN mục 10 cập nhật danh mục.

## 3.635 — 08/12/2026 — T3: sổ thay đổi Drive cho lượt quét mỗi phút (TK 2)
- **Nguồn:** `KY_THUAT_MOI_0512.md` T3 → anh 08/12 "code tiếp".
- **Gói mới `js/36d-drive-doi.js` (DDOI):** `changes.getStartPageToken` + `changes.list` từ mã lần trước — lượt quét mỗi phút (js/12c) chỉ chạy `taiChiMucTuDrive` khi Drive có file đổi; không đổi → bỏ lượt liệt kê, vẫn `kdDay` (đẩy phần máy này). Quyền drive.file → sổ chỉ gồm file của app. An toàn: chưa có mã / lỗi sổ (bỏ mã) / mất mạng / quá 10 phút từ lần quét đủ → quét đủ như cũ; mở app, quay lại app, bấm tay không qua cửa này. Cắm rút `localStorage tuhoso_ddoi = tat`. Sổ gồm cả thay đổi của chính máy mình → sau khi tự ghi có thể quét thêm 1 lượt.
- **tests/fakedrive.js:** + sổ thay đổi (`changes/startPageToken`, `changes`).
- **Phép thử:** t447 (mới, 3); 21 phép dùng Drive giả đạt.

## 3.634 — 06/12/2026 — Thanh tiến độ cho việc chạy ngầm (TK 2)
- **Nguồn:** anh 06/12 "khi chạy ngầm hay gì cũng có thanh chạy để biết chạy tới đâu" → "code và gộp".
- **Gói mới `js/36c-tien-do.js` (TIEN):** `bat / toi / them / xong / boc`; hiện ở ô trạng thái sẵn có (js/23 `ttVe` / `ttDen`): "🔄 <việc> n/tổng · %" + thanh (chưa biết tổng → thanh chạy qua lại), nhiều việc "(+n việc)", đèn vàng; bấm ô → hộp Tin gần đây có mục **Đang chạy** (mỗi việc 1 dòng + thanh); việc < 0,7 giây không hiện; xong → "✓ Xong …", lỗi → tin đỏ. Việc bấm tay (batChay) vẫn ưu tiên. Điện thoại (js/66): ô trạng thái hiện cả khi có việc ngầm.
- **Gắn vào việc ngầm:** lấy 10C giao ban (P10C) · đẩy PDF Ma trận (KPDF) · đẩy / nhận số liệu (slDay, slTaiTuDrive) · đẩy / nhận danh sách khối (kdDay, kdKeoVe) · nhận thay đổi nhật ký từng sổ (DBN) · đồng bộ cài đặt · tự chốt ma trận tháng + lưu Excel (MTT) · gửi hàng chờ Drive khi có mạng lại.
- **Phép thử:** t446 (mới, 6 — chữ / % / thanh, nhiều việc, Đang chạy, xong / lỗi, việc nhanh không hiện, việc ngầm thật với Drive giả, điện thoại 390 px).

## 3.633 — 06/12/2026 — Sửa thanh bên kẹt "Đang tải…" (TK 2)
- **Nguồn:** anh 06/12 (ảnh): "thấy có chữ đang tải nhưng không thấy chạy gì".
- **Nguyên nhân:** thanh bên (js/23) chép chữ ô `#donvi` lúc vẽ; vẽ trước khi `capNhatDau` (js/20) điền tên đơn vị → giữ "Đang tải…" đến lần vẽ sau (không phải app treo). Tái hiện được trên mã cũ (mở app trống).
- **Sửa:** chữ thanh bên có `id="tb-donvi"`; `capNhatDau` cập nhật luôn chữ này.
- **Phép thử:** t445 thêm 1 ý.

## 3.632 — 06/12/2026 — Mở trang tự cập nhật bản mới nhất (TK 2)
- **Nguồn:** anh 06/12 "phát triển thêm chức năng kiểm tra bản mới nhất" · "khi mở trang sẽ kiểm tra và tự cập nhật bản mới nhất".
- **js/92 BMN:** mở trang → kiểm ngay (trước chờ 5 giây) → có bản mới thì **tự tải lại** (không bấm); quay lại app sau ≥ 10 phút cũng tự (trừ khi đang mở hộp thoại — chỉ phủ màn hình). Chống lặp: mỗi bản tự thử tối đa 2 lần (sessionStorage `tuhoso_ban_tu`), vẫn cũ → phủ màn hình có nút + lời dặn đóng hẳn trình duyệt. Đang dùng (lượt 30 phút) không tự tải lại — phủ màn hình bắt cập nhật như 3.630 (tránh mất ô đang gõ).
- **Phép thử:** t402 ⑨ đổi: mở app có bản mới → tự tải lại 2 lần rồi phủ màn hình (máy chủ giả luôn báo mới hơn); t341, t444, t195 đạt.

## 3.631 — 06/12/2026 — Ma trận PDF: đầu khung xem gọn 1 hàng · 10C bỏ bảng theo tháng (TK 2)
- **Nguồn:** anh 06/12 thử máy thật: "tốn chỗ chiều dọc quá, tối ưu chỗ này" (ảnh khung xem 10C) · "bỏ phần theo tháng" (ảnh tab 10C).
- **js/99i `MTP.moFile`:** tiêu đề + 2 dòng thông tin + hàng nút → **1 hàng** `.mtp-dau` (nút · 📄 tên + thông tin 1 dòng, dài thì cắt, rê chuột xem đủ kể cả tên máy xuất · ✕); PDF cao `calc(94vh - 70px)` (trước 70vh). Điện thoại: tên xuống dòng dưới nút.
- **10C:** có gói P10C thì bỏ bảng theo tháng (DS 10C giao ban) — chỉ còn bảng tổ; DS giao ban vẫn nạp qua 📥 Nạp nhiều file. Rút js/99ib → như cũ.
- **Phép thử:** t445 thêm 1 ý; t434 sửa ý bảng DS (anh bỏ); t418, t430–t436 đạt.

## 3.630 — 06/12/2026 — Bắt buộc cập nhật bản mới · công tắc đồng bộ chung · 10C lọc / sắp, bỏ năm (TK 2)
- **Nguồn:** anh 06/12 thử máy thật: "xem lại ý này, phải không phụ thuộc vào máy" (công tắc) · "thêm chức năng kiểm tra bản mới nhất phải up lên mới cho chạy, thêm bộ lọc đơn giản Xã, điểm GD, Hội" · "các cột có thể sắp theo A-Z" · "10C thì không cần có năm" + ảnh Ma trận PDF 10C (Năm "0365").
- **js/92 BMN:** máy chủ có bản mới hơn → **phủ cả màn hình**, chỉ nút ⟳ Cập nhật ngay (bỏ "Để sau"); mất mạng / không hỏi được → dùng bình thường. t402 ④⑤ đổi theo (anh duyệt bỏ Để sau).
- **js/36b DBN:** công tắc **chung** `D.cauHinh.dbnTat` (đi đường file cài đặt kiểu cũ — máy đang bật hay tắt đều nhận; ghi rõ false khi bật lại) + công tắc **riêng máy** giữ để cứu 1 máy; 💾 Sao lưu 2 nút. js/36: `dbnTat` không vào nhật ký cài đặt, không bị lọc.
- **js/99i:** `MTP.ngay` chỉ nhận ngày thật — khóa 10C `<mã tổ>_moi` trước bị đọc thành năm "0365"; 10C ẩn ô Năm, chip = số bản 10C. **js/99ib:** bảng 10C từng tổ: lọc Xã / Điểm GD (theo xã) / Hội, bấm tiêu đề cột sắp ▲▼ trong từng nhóm điểm, ✕ Bỏ lọc / sắp (trong phiên).
- **Phép thử:** t445 (mới, 7 — 2 máy giả công tắc chung, 10C không năm, lọc, sắp); t402 sửa ④⑤.
- **Ghi nhận (chưa sửa — cần máy thật):** ảnh anh: 10C cũ 0 tổ. Drive giao ban `Mau 10C cu` có file đúng tên; mã lấy cũ đã có phép thử (t434) → khả năng máy có quyền chỉ đọc chưa lấy tới lượt (5 file / lượt rảnh, mới trước cũ sau). Anh bấm 🔄 Lấy ngay trên máy đã bật quyền chỉ đọc; vẫn 0 thì báo.

## 3.629 — 06/12/2026 — Sửa TĐ1: bộ đệm chạy không mạng phình theo bản (TK 2)
- **Nguồn:** TK 1 thẩm định 05/12 (`docs/THAM_DINH_0512.md` TĐ1, đo thật 173 → 345 → 517 mục / 5 → 15 MB sau 3 bản) → anh 05/12 "chỉ sửa lỗi" (TĐ1 giao TK 2).
- **dt-sw.js:** cất 1 tệp bản máy tính vào kho `tuhoso-may` → xóa các bản `?v=` khác của chính tệp đó trước (1 bản / tệp); lúc kích hoạt bộ đệm mới → dọn mục `?v=` khác bản đang chạy (dọn phần đã phình ở máy anh). Mất mạng vẫn mở được như cũ.
- **Phép thử:** t444 (mới, 3 — máy chủ tạm đổi số bản 3 lần: 174 → 174 mục; mã cũ 174 → 520). t341, t195 đạt.

## 3.628 — 06/12/2026 — Đồng bộ 2 máy: Đ4 Đ5 Đ6 Đ7 + nhật ký đồng bộ (TK 2)
- **Đ4 js/99k `MTT.day`:** đọc `ma_tran_so.json` trên Drive trước — tháng máy khác đã chốt cùng dấu nguồn → dùng bản đó (cách (b)); `MT_<tháng>` tìm theo tên để ghi đè; tháng chỉ Drive có → nhận vào sổ máy này; đọc sổ lỗi → dừng lượt.
- **Đ5:** tìm theo tên (`timFileTrong`, `thuMucCon`, `KPDF.timSo`, `kdDanhSach`) → `orderBy=createdTime`, mọi máy chọn **bản tạo sớm nhất**.
- **Đ6 (thu hẹp so với đề xuất):** lệnh **ghi đè sổ chung** (`ghiJSONLenDrive` có file cũ, sổ KPDF / MTT — cờ `khongCho`) không xếp hàng chờ khi mất mạng → báo lỗi, lượt sau làm lại; tạo file mới (scan, file thay đổi) vẫn xếp hàng như cũ.
- **Đ7 js/36b:** lỗi lặp → giãn 0 / 30 s / 1 / 2 … tối đa 30 phút. **Nhật ký đồng bộ** 50 lượt (localStorage `tuhoso_dbn_nk`) ở 💾 Sao lưu + nút Tắt / Bật.
- **Sửa trong lúc làm (phép cũ t136 bắt được):** trạng thái nhật ký **gắn với thư mục Drive** (`DBN.ganTM`) — đổi thư mục (cài đặt trống chạy với thư mục khác, sự cố 09/10) → khởi đầu lại, không đè bản tốt. Cài đặt: nhật ký chạy trước khối / cauhinh.json, khóa nhận qua nhật ký đánh dấu đã đồng bộ (t117). Khối: bỏ `td_*` khỏi danh sách file khối. **Cài đặt gộp sâu (t188 hồi quy đủ bắt được):** mục nhật ký cài đặt = từng ô tới tầng 3 (`khóa␟con␟ô`, như `chGop`), không phải cả khóa — 2 máy sửa khác ô cùng dòng khai báo giữ cả hai; gộp kiểu cũ giữ giá trị máy này ở ô đã có tem.
- **Phép thử:** t443 (mới, 8). 31 phép đồng bộ / Drive đạt (t103–t258, t404, t431–t443, …).

## 3.627 — 06/12/2026 — DBN cho khối danh sách + cài đặt (TK 2)
- **js/36 khối (`kd`):** mục `<ngăn>|<id>` (vanBan, ghiChu, scan, kyAnh, duLieu, boHS, bieuMau, rac = thùng rác), `xh|<id>` = xóa hẳn (bỏ ảnh scan / chữ ký như gopTuRemote). Sửa tại chỗ (HS.ds cùng mảng D.scan). Bọc `gopTuRemote`: mục có tem bỏ khỏi gộp kiểu cũ — áp cho cả file khối lẫn chimuc.json máy cũ. `kdDbn` chạy sau mỗi lần đẩy / kéo khối. **Đ3 (KB2) hết:** 2 máy ghi chen, máy B đóng app → máy mới vẫn đủ.
- **js/36 cài đặt (`ch`):** mỗi khóa (trừ CH_RIENG) = 1 mục; khóa có tem bỏ khỏi gộp kiểu cũ trừ khi anh bấm "Lấy từ Drive"; `chDbn` chạy cuối `chKhoiDongBo`.
- **js/36b DBN:** 1 lượt / sổ một lúc; **chặn xóa hàng loạt** (> 20 mục và > nửa sổ → không đẩy, báo lỗi, như "chặn ghi trống").
- **Giới hạn (ghi rõ):** công tắc `tuhoso_dbn = tat` phải tắt trên **mọi máy** mới về hẳn đường cũ (máy còn bật bỏ qua bản file khối của mục đã theo nhật ký).
- **Phép thử:** t441 (mới, 7 — khối), t442 (mới, 6 — cài đặt); tắt DBN thì ghi chen trượt. t103–t258, t404, t438–t440 đạt.

## 3.626 — 06/12/2026 — DBN cho sổ Ma trận PDF (TK 2)
- **js/99ia KPDF:** bộ nối DBN sổ `kp` (`m|ô` = 1 file PDF đã đọc bỏ choDay/cuId; `x|ô` = dấu xóa; PDF chưa đẩy = giữ chỗ). `dongBo`: đọc sổ gốc → mục có tem theo tem, còn lại gộp kiểu cũ → chuyển / đẩy PDF → `DBN.dong('kp')` (kéo xong mới đẩy; lỗi → không ghi sổ gốc) → ghi sổ gốc + `dbn.tem`.
- **js/36b DBN:** khuôn chung `chupTu` / `locGoc` (sổ số liệu js/22 dùng lại).
- **Phép thử:** t440 (mới, 7 — 5 máy giả; tắt DBN thì lệch giờ trượt). t436, t418, t430, t432–t434, t439 đạt.

## 3.625 — 06/12/2026 — Đồng bộ nhật ký thay đổi (DBN) — sổ số liệu (TK 2)
- **Nguồn:** anh 05/12 "máy nào ghi trước và được xác nhận thì máy mở sau đó phải đồng bộ tuần tự theo thứ tự thời gian" + "góp lên toàn bộ cho TK 2 làm 1 lần" (`docs/DONG_BO_CHUAN_0512.md` mục 5–6) → anh 06/12 "code và gộp" (mặc định: vẫn lưu trong máy khi chưa đồng bộ xong; MTT cách (b)).
- **Gói mới `js/36b-dong-bo-nhat-ky.js` (DBN, 1 không gian tên):** ghi = thêm file `td_<sổ>_<giờ>_<máy>_<ngẫu nhiên>.json` (chỉ mục vừa đổi) · tem mục = giờ tạo Drive cấp + id file → bản Drive xác nhận sau thắng (không theo giờ máy) · `DBN.dong` = kéo xong mới đẩy · sổ gốc giữ định dạng cũ + `dbn.tem` · lần đầu bật: chỉ mục trùng sổ gốc coi là đã đồng bộ, chụp sao lưu sổ trong máy (`dbn_sl_truoc`) · dọn file thay đổi > 30 ngày (1 lần / ngày) · cắm rút `localStorage tuhoso_dbn = tat`.
- **js/22:** bộ nối sổ số liệu `slDbnDangKy / slDbnChup / slDbnGoc` (gói DBN không đọc biến kho); `slDayMeta` / `slTaiTuDrive` gọi DBN (mục có tem theo tem, còn lại gộp kiểu cũ). **js/22k** dọn rác Số liệu giữ `td_*`. **tests/fakedrive.js:** + createdTime, `name contains`, `createdTime >/<`, `orderBy=createdTime`.
- **Phép thử:** t439 (mới, 9 — 5 máy giả: ghi chen, máy chậm 10 phút ghi sau thắng, máy mới, xóa lan, liệt kê lỗi, cắm rút; tắt DBN thì ghi chen + lệch giờ trượt). t438, dongbo_2may KB1, t103–t223 đồng bộ đạt.

## 3.624 — 06/12/2026 — Đồng bộ 2 máy đợt 1: sổ số liệu không ghi đè khi tải lỗi (Đ1) (TK 2)
- **Nguồn:** TK 1 rà đồng bộ 2 máy 05/12 (`docs/DONG_BO_CHUAN_0512.md` Đ1, chứng minh `tests/dongbo_2may.js` KB1) → anh duyệt "đợt 1 ngay" + 06/12 "làm tiếp".
- **js/22 `slDayMeta`:** tải `meta.json` trên Drive lỗi (trước: `.catch(function(){})` nuốt lỗi rồi vẫn ghi đè sổ Drive bằng sổ máy này → mất bảng / dấu xóa máy khác) → **không ghi lượt đó**, đánh dấu `SLM.choDayMeta` (giữ qua lần mở app, không lên Drive); `slTaiTuDrive` thấy dấu → hẹn đẩy lại; ghi được thì bỏ dấu.
- **Phép thử:** t438 (mới, 4 — 3 máy giả + Drive giả; trượt 4/4 trên mã cũ). `dongbo_2may.js` KB1 ✓ hết; KB2 (Đ3 khối ghi chen) để mô hình nhật ký thay đổi.

## 3.623 — 06/12/2026 — Ghép tổ KQGD nhanh ~10× (theo rà mã TK 1) (TK 2)
- **Nguồn:** TK 1 rà SOPDF 05/12 ý (1) → anh 06/12 "nhận các góp ý từ TK 1 … nếu đúng thì sửa lỗi" + "code và gộp".
- **js/99b KQPDF.toCua:** chuẩn hóa tên tổ trưởng **1 lần / bảng tổ của điểm** (`KQPDF.chuanTo`, đệm ẩn trên bảng tổ, tự dựng lại khi số tổ đổi) thay vì mỗi dòng PDF lọc + chuẩn hóa lại toàn bộ tổ. **Cách ghép giữ nguyên** (cùng Hội + tên tổ trưởng khớp đúng 1 tổ; tên ≥ 8 ký tự khớp phần đầu đúng 1 tổ; không chắc → trống). `KQPDF.toCuaCu` = bản gốc, giữ cho phép thử so.
- **Phép thử:** t437 (mới, 4 — dữ liệu giả 4.000 dòng: mới = cũ từng dòng, đệm không lộ, thêm tổ dựng lại, đo nhanh ~10×).

## 3.622 — 06/12/2026 — Sửa theo rà mã TK 1: kho Ma trận PDF + bảng số liệu PDF (TK 2)
- **Nguồn:** TK 1 rà mã 05/12 (hộp thư: KPDF 3.596–3.618, SOPDF 3.610–3.611) → anh 06/12 "nhận các góp ý từ TK 1 để xem lại nếu đúng thì sửa lỗi". TK 2 kiểm mã: đúng.
- **js/99ia KPDF.dongBo:** đọc sổ `so_ma_tran_pdf.json` trên Drive lỗi (mạng chập chờn) → **không ghi đè sổ Drive** lượt đó (trước: ghi đè bằng sổ máy này — có thể mất mục máy khác vừa thêm / dấu xóa); gọi lúc đang đồng bộ → xong lượt **chạy bù 1 lượt** (file vừa ghi có id ngay, máy khác mở được PDF).
- **js/99j SOPDF:** `kqgd / clt(tos, 'YYYY')` lọc theo năm; `phienTu(rows)`. **js/99i** bảng số liệu chỉ đọc file năm đang xem (trước: mọi file mọi năm mỗi lần vẽ, giải nén giữ RAM). **js/99k** chốt tháng dựng KQGD tháng 1 lần (trước 2 lần).
- **Chưa làm (ghi lại):** ghép tổ KQGD nhanh ~11× (`KQPDF.toCua` chuẩn hóa tên tổ 1 lần / điểm) — cần phép thử so kết quả trước / sau, bản sau.
- **Phép thử:** t436 (mới, 2 — Drive giả); t418, t427, t431 đạt.

## 3.621 — 05/12/2026 — Giãn việc chạy ngầm khi rảnh (TK 1 rà mã) (TK 2)
- **Nguồn:** TK 1 rà mã 3.613–3.619 (hộp thư 05/12): P10C `M.ranh` mỗi 30 s gọi Drive 3–4 lần dù đã đồng bộ xong (~400–500 lần / giờ khi máy đứng yên, cả tab ẩn); MTT chốt tháng / lưu Excel lỗi lặp lại thì thử lại mỗi 30 s mãi (dựng lại cả tháng / Excel ~285 MB). Lỗi trên việc của TK 2 — sửa trước việc mới (anh 05/12).
- **js/99ib P10C:** tab ẩn → bỏ; lượt trước không còn file mới hoặc lỗi → chờ 30 phút (`M.sau`); 🔄 Lấy ngay không bị chặn.
- **js/99k MTT:** tab ẩn → bỏ; `M.loi[tháng | xl|tháng] = {lan, luc}` — lỗi → thử lại sau 30 phút, 3 lần → dừng tới lần mở app sau + 1 dòng thanh trạng thái (`M.ghiLoi / choLoi`).
- **Phép thử:** t434 +1 (rảnh 3 lượt sau đồng bộ xong → 0 lệnh Drive 10C; tab ẩn → 0), t431 +1 (giãn / dừng khi lỗi).

## 3.620 — 05/12/2026 — T1 chuẩn bị · T5 nhường máy · 10C cần quyền chỉ đọc Drive (TK 2)
- **Nguồn:** anh 05/12 "điện thoại anh iPhone, máy làm việc cơ bản văn phòng, em đọc bàn giao với TK 1 và phân công làm" · "anh cần em sắp xếp làm 1 phiên toàn diện" (`KY_THUAT_MOI_0512.md` mục 4–5).
- **10C (js/99ib):** file 10C do giao ban tạo — quyền Drive thường của app (`drive.file`) không thấy; cần quyền **chỉ đọc** (`drive.readonly`, bật ở ⋯ Nạp & KT › 🔄 Bật tự quét hộp đến — js/99h 3.574). Chưa bật → không tìm, dòng bảng tổ báo cách bật (trước: báo nhầm "không thấy thư mục"); 🔄 Lấy ngay báo lỗi rõ.
- **T1 chuẩn bị (js/22 `slSuaRef`):** đọc cả 2 dạng trang dense — mảng dòng (SheetJS ≤ 0.18, đang dùng) và `ws['!data']` (≥ 0.19) → khi nâng 0.20.3 không mất dòng âm thầm ở file khai vùng sai. Kết quả với bản đang dùng không đổi. Chưa nâng thư viện: máy TK 2 bị chặn `cdn.sheetjs.com` (403); đã lập môi trường `tu-ho-so` cho phép host này — phiên sau chạy trên môi trường đó để tải.
- **T5 (js/02 `nhuongMay`):** nhường máy bằng `scheduler.yield` (Chrome / Edge 129+), không có (Safari / iPhone) → `setTimeout 0`; áp ở chốt ma trận (js/99k `M.nghi`). Làm dần khi sửa tới khối khác.
- **Ấp của tổ theo Mẫu 31** (anh 05/12 "tất cả theo Mẫu 31" — thay QT-C-10 3.401): js/22g — ấp của tổ = ấp đa số món còn dư nợ trên Mẫu 31; File Tổ trưởng chỉ bù ấp trống, khác → `t.thonDS` + Kiểm tra kỳ nhóm 6 mục mới "Ấp của tổ: Mẫu 31 khác File Tổ trưởng"; món lệch ấp so theo ấp Mẫu 31 (trước chỉ khi có File Tổ trưởng cùng ngày). Kiểm file thật 30/11: 253/253 tổ trùng ấp, 0 món lệch → số kỳ này không đổi. t321 sửa theo luật mới (12/12). Hộp thư TK 1.
- **TK 105 — bổ sung ở lõi kho, báo cáo cũ giữ cách lấy** (anh 05/12 "nguyên tắc gốc lấy từ Mẫu 31, lấy số TK từ Mẫu 18 gán vào Mẫu 31" · "các báo cáo cũ đã chạy ổn nên không thay đổi cách lấy, chỉ bổ sung … nếu còn thiếu bên Mẫu 31 thì lấy từ Sao kê 105"; QUY_CHUAN 15 anh 26/10 "bổ sung số TK 105, 104"): `slGanTK105` (js/22, khi dựng bộ kỳ) — dòng Mẫu 31 chưa có số 10 số → nối thêm số sổ từ **Mẫu 18 theo số khế ước**, còn thiếu → **Sao kê TK 105 gần nhất theo mã KH** (1 sổ → sổ đó; nhiều sổ → sổ cùng số dư; không chắc → để trống); giữ số hệ thống 13–14 số; nguồn `o._stkTu`. tk0 (js/76b) **trả về cách lấy cũ** (bản sửa trước đó trong phiên bỏ). **Kiểm file thật 30/11 (chỉ đếm):** Mẫu 31 0 dòng có số 10 số; gán từ Mẫu 18 17.636 dòng, bù Sao kê 5.950 dòng, còn 1 dòng có số dư 105 chưa có số TK. **Ảnh hưởng báo cáo cũ (mô phỏng):** chỗ cộng tiền gửi theo sổ trên dòng Mẫu 31 trước không thấy sổ nào → nay đủ — Báo cáo chuẩn tiền gửi (sổ gắn tổ) 0 → 68.376.768.257 đ (tổng theo số TK hệ thống Mẫu 31: 68.731.765.154 đ, phần chênh là sổ ở dòng không tổ); TB KL tổ tiền gửi thấp, so 105 kỳ trước tab Tổ cùng nguồn. Khách tất nợ: Mẫu 18 không có sổ (1.358 khách dư nợ 0 trên Mẫu 18 đều không sổ) → lấy Sao kê.
- **Gộp vào bản lớn (anh 05/12 "em sắp xếp làm 1 bản lớn"):** T2 của TK 1 — `tests/t435.js` bố cục bản in 44 mẫu (đổi tên từ t434 vì trùng phép thử 10C) + `tests/chuan/bocuc.json`; `KY_THUAT_MOI_0512.md`; phân việc T1–T8. Sửa: khóa `p10c` (3.619) chưa ghi sổ cài đặt js/17b → kiem.py báo ở dòng "Cú pháp" (t192 trượt ở hồi quy theo đổi 3.619) — đã ghi.
- **Phép thử:** t113 +1 (dense dạng mới), t434 +1 (chưa có quyền chỉ đọc); t431 đạt; t435 (T2 TK 1) 45/45; t192 9/9; hồi quy đủ trước gộp.

## 3.619 — 05/12/2026 — 10C tự đồng bộ từ thư mục giao ban (TK 2)
- **Nguồn:** anh 05/12 "mẫu 10C bên giao ban là do anh scan vào 1 thư mục tạm rồi giao ban đọc và đặt tên phân loại cũ mới, em đọc phần đó để nắm rõ hơn" (đã đọc nhật ký Quản lý Tổ TK&VV mục 5, 8, 9, 11: scan → `00_CHO_XU_LY` → giao ban nhận tổ + mẫu theo chữ in sẵn → đặt tên, chép vào `Mau 10C moi | cu`) · "nếu lấy được bằng cách đồng bộ tự động cũng được" → "code và gộp".
- **js/99ib P10C:** tự đồng bộ khi nối Drive + máy rảnh ≥ 60 giây (≤ 5 file / lượt; 🔄 Lấy ngay lấy hết): tìm thư mục `01 Mau 10C da scan` theo tên (1 → nhớ `D.cauHinh.p10c.tm`; 0 / nhiều → báo, anh chọn), đọc 2 thư mục con `Mau 10C moi` / `Mau 10C cu` (**chỉ GET**), chép bản sao file app chưa có — **mẫu theo thư mục**; nhớ mã file Drive + md5 trong `tong.nguon / md5` (giao ban ghi đè → thay bản app; bản nạp tay không đè); bỏ `ChuaRoTo`, file không đúng quy tắc (vd `_Huong_dan_dat_ten.txt`). Bảng tổ mặc định chỉ tổ trong DS 10C giao ban (`D.cauHinh.p10c.xem`), nhóm "Tổ không còn trong Mẫu 31" chỉ gồm tổ không có trong Mẫu 31.
- **Số thật (chỉ đếm, 05/12):** `Mau 10C moi` ~37 file, `Mau 10C cu` ~13 file — dạng tên đều khớp quy tắc; phạm vi DS giao ban 112 tổ (GL / TM1 / TM2, gồm 34 tổ giải thể).
- **Phép thử:** t434 +4 (Drive giả: mẫu theo thư mục, chỉ lấy file mới, md5 đổi → thay, không lệnh ghi tới file giao ban, không thấy thư mục → báo, chạy khi rảnh, lọc DS); t427, t416, t428 đạt.

## 3.618 — 05/12/2026 — A9c biên bản 10C từng tổ ở Ma trận PDF (TK 2)
- **Nguồn:** anh 05/12 "Nên nạp bản sao qua app, 2 bên vẫn giữ ban đầu, khi nào ổn sẽ bỏ bên giao ban" · "Nên lưu 10C qua ma trận của app cho dễ quản lý" · "chưa rõ tổ không nạp qua app" · "có thể dùng tên điểm GD đầy đủ trong tên 10C cho dễ đọc" · quy tắc tên anh chốt 06/11, 08/11 (`docs/DANH_GIA_0512.md` mục 7, TK 1 ghi lại + tư vấn PR #680) → "em đọc thêm bàn giao của TK 1 và làm".
- **Gói mới js/99ib `P10C`** (1 không gian tên, cắm rút): nhận PDF 10C theo tên `10C_<Điểm>_<Ấp>_<Hội>_<Mã tổ 7 số>-<Tổ trưởng>[_2].pdf` (bản scan — không đọc nội dung); `ChuaRoTo` / sai quy tắc → không nạp, báo lý do; mã tổ ngoài Mẫu 31 mới nhất → vẫn lưu + cảnh báo. Tên lưu: điểm GD **đầy đủ theo Mẫu 31** (GL → GiaLoc…), ấp / hội / tổ trưởng giữ như tên file. Mẫu cũ / mới chọn ở xem trước (mặc định mới). Kho KPDF loại `10c`, kỳ `<mã tổ>_<moi|cu>[_<bản>]`; Drive `Ma trận PDF/10C/Mau 10C moi | Mau 10C cu/`. Chip 10C: hàng DS 10C giao ban **giữ nguyên** + bảng tổ (xã › điểm): 10C mới · 10C cũ · DS giao ban + dòng đối chiếu (khớp / app thiếu / giao ban thiếu).
- **Chỗ gắn (typeof):** js/99ia `KPDF.THEM` (gói đăng ký loại: thư mục + tên) · js/99i (đọc PDF 10C theo tên, trạng thái, tên chuẩn + chọn mẫu ở xem trước, bảng tổ dưới chip 10C, xem / tải tên chuẩn) · js/99-10c (cột "10C mới" Tra cứu KH: có bản app → "Có (app)" / mở bản app; chưa có → tìm Drive như cũ). Không đụng kho Số liệu / Nạp & KT; thư mục 10C gốc bên giao ban không dời / sửa (luật L2).
- **Phép thử:** t434 (mới, 9 — tên giả); t427, t418, t416, t417, t428, t431, t138, t113, t430 đạt.

## 3.617 — 05/12/2026 — A12 bản đồ kho 3 ngăn + A13 giảm bộ nhớ ma trận chốt (TK 2)
- **Nguồn:** TK 1 đánh giá 05/12 (`docs/DANH_GIA_0512.md` mục 4, 6 — A12, A13) → anh 05/12 "gộp và code vấn đề kho em tối ưu".
- **A12 — QUY_CHUAN mục 15:** bản đồ kho 3 ngăn (① Số liệu gốc · ② Ma trận PDF · ③ Ma trận chốt tháng) + luật L1 (màn hình đọc ① qua `KHO.nap`; ③ chỉ xuất / lưu vết / so) · L2 (không dời dữ liệu giữa ngăn nếu không có lý do nghiệp vụ mới; dời phải kiểm số đếm file thật) · L3 (loại file mới: ảnh hưởng số liệu kỳ → ①, lưu xem / đối chiếu → ②). `tests/kiem.py` thước đo mới **đọc ma trận chốt ngoài gói** (mốc 0).
- **A13 — js/99k + js/29-kho:** `KHO.maTran(tháng, {bang, cot})` chỉ mở bảng / cột cần (không có = đủ như cũ — hợp đồng giữ nguyên); Excel ma trận chỉ giải nén 25 / 182 cột món (`MTT.cotMon` đọc tên trường từ chính hàm cột); trên máy chỉ giữ 1 bản `_truoc` (tháng vừa chốt lại).
- **Đo (bộ giả gia31, 25.001 món, Chromium không giao diện):** mở 1 tháng đủ cột +62 MB tạm / 0,5–0,7 s → chỉ cột cần +30 MB / 0,3 s; sau dọn rác chỉ giữ +18 MB (số 270 MB ở đánh giá là bộ nhớ tạm chưa dọn); xuất Excel đỉnh ~285 MB do bộ ghi Excel, không đổi; mỗi bản `_truoc` ~11 MB trên máy. Excel 4 sheet giống hệt bản đọc đủ (gianho31 + gia31).
- **Phép thử:** t431 +1 (A13); t432, t427, t430, t113, t418 đạt.

## 3.616 — 05/12/2026 — 7 chỗ cũ đọc thẳng TO_KS chuyển qua cửa KHO (TK 2)
- **Nguồn:** anh 04/12 "mọi thứ phải qua kho" → 3.615 đặt mốc 7 chỗ cũ → kế hoạch 3.616 → anh 05/12 "code và gộp".
- **js/29-kho — cửa mới:** `KHO.dsDaDung()` (kỳ đã dựng, mới → cũ) · `KHO.boTinhLai(trường)` (xóa trường tính tạm trên mọi bộ đã dựng) · `KHO.lamMoiBo()` (bỏ bộ kỳ / bộ tháng / bản đồ tổ / bộ lọc phạm vi — không đụng bảng đã nạp). Đã grep: 3 tên chưa dùng.
- **Chỗ dùng:** js/22gb `toThuLai` → `KHO.lamMoiBo` · js/23 `ttNghi` → `KHO.dsDaDung` · js/64 `stvHen` → `KHO.boTinhLai('_tv')` · js/68 bọc `KHO.nap` → `KHO.daDung`.
- **tests/kiem.py:** "đọc thẳng biến kho" 7 → 0, mốc 0.
- **Phép thử:** t432 (mới, 4); t103, t268, t270, t301, t311 đạt.

## 3.615 — 04/12/2026 — Ma trận số liệu tuân thủ quy tắc kho (TK 2)
- **Nguồn:** anh 04/12 "phải tuân thủ quy tắc, cắm rút, mọi thứ phải qua kho, lưu trữ theo đúng quy định" → rà b1–b2 theo QUY_CHUAN 1a · 12 · 13 · 15 + PHOI_HOP mục 4: 5 chỗ chưa đúng → "code và gộp".
- **js/29-kho — cửa mới:** `KHO.daDung(tháng)` (bộ kỳ đã dựng sẵn) · `KHO.kyDat(kỳ)` (Kiểm tra kỳ Đạt — luật ở lõi nạp `slDanhGia`) · `KHO.pdf.ds / dong` (kho Ma trận PDF) · `KHO.giuTen / laGiuTen` (gói lập file trong Số liệu/ đăng ký tên không phải rác). Chú ý: tên `KHO.datKy` đã có (đặt kỳ đang dùng) — cửa mới đặt `kyDat`.
- **js/99k MTT:** bỏ đọc thẳng `TO_KS`, `slDanhGia`, `KPDF` → qua cửa KHO; Excel `MA_TRAN_<ngày cuối tháng>.xlsx` (quy tắc `<MÃ>_<ngày số liệu>`), mô tả file Drive + mã file ghi sổ `SO[tháng].xlId` (quy chuẩn mục 12); tự đăng ký tên qua `KHO.giuTen` (rút gói → không còn dấu vết ở js/22k).
- **js/99j SOPDF:** đọc kho PDF qua `KHO.pdf`. **js/22k:** Tìm file rác bỏ mẫu tên ma trận ghi cứng, dùng `KHO.laGiuTen`; giữ thêm `DOI_CHIEU_MON_APP_<ngày>.csv` (trước bị liệt kê nhầm là rác).
- **tests/kiem.py:** luật "đọc thẳng biến kho" dò thêm `TO_KS` — code cũ còn 7 chỗ (js/22gb, 23, 64, 68) đặt mốc 7, chưa sửa (chờ kế hoạch riêng).
- **Phép thử:** t431 +1 (tên file, cửa KHO, `KHO.datKy` giữ nguyên), sửa phép rác; t427, t418, t430, t416, t113 đạt.

## 3.614 — 04/12/2026 — b2 Excel ma trận số liệu chốt tháng (TK 2)
- **Nguồn:** anh 04/12 "cuối mỗi tháng sẽ chốt 1 ma trận số liệu đầy đủ như Mẫu 31 dạng dễ đọc" → cách làm b2 → "code và gộp".
- **js/99k MTT:** `M.aoa(m)` dựng 4 sheet từ bản đã chốt (`KHO.maTran`, không dựng lại số): Thông tin (tháng, lúc chốt, bản app, tổng kiểm, file nguồn loại · kỳ · lúc nạp · kho, giải thích) · Món (cột Bảng món chuẩn `MCH.COT` + trường bổ sung `mc_*` có trong tháng, dòng 2 nguồn; Xã / Điểm / Hội / Tổ lấy từ bảng tổ của ma trận) · Tổ (24 cột, KQGD từng phiên ghi chữ) · Điểm KQGD (cột theo `SOPDF.THU_KQ` có số). `M.xlsx` / `M.tai` (nút ⋯ › Tải & xuất › 📊 Tải Excel ma trận) · `M.dayXL` lưu Drive `Số liệu/<tháng>/MA_TRAN_<tháng>.xlsx` ghi đè; chạy khi máy rảnh sau khi hết tháng cần chốt (`M.choXL`, sổ `SO[tháng].xl`).
- **js/22k:** nút ở ⋯; 🧹 Tìm file rác bỏ qua `MA_TRAN_<tháng>.xlsx`.
- **Hộp thư TK 1:** K3 / K11 đọc file Excel này (PHOI_HOP mục 4 + 14).
- **Phép thử:** t431 +2 (4 sheet, số món, dư nợ khớp tổng kiểm, nút, rác).

## 3.613 — 04/12/2026 — Ma trận tự chốt hết + báo tháng đủ / thiếu (TK 2)
- **Nguồn:** anh 04/12 "nút khóa chốt ở tab Nạp và KT có cần không … có tháng chốt khóa được có tháng không" · "cái gì làm tự động thì nên làm và chỉ báo không cần anh bấm chốt" · "tháng nào đã ổn, đủ số liệu thì báo đã đủ, còn thiếu thì báo anh bổ sung".
- **js/99k MTT:** bỏ nút ⋯ › 🔒 Chốt lại và dấu 🔒 tiêu đề cột (chỉ còn ⟳ khi đang chờ chốt lại); `canChot(caCu)` + `M.ranh` — máy rảnh ≥ 60 giây (không phím / chuột) mỗi 30 giây chốt 1 tháng đủ điều kiện kể cả tháng cũ (dựng từng phần, không đơ — A11); chốt xong `ttTin` "Đã chốt ma trận số liệu T../….".
- **js/22k:** `slDuThieu(g)` — tiêu đề cột chốt tháng: "thiếu n" (đỏ) hoặc "đủ ✓" khi Kiểm tra Đạt; rê chuột: "Còn thiếu: … — anh bổ sung"; `slBaoThieu(ky)` báo 1 lần / tháng / phiên ở thanh trạng thái.
- **Phép thử:** t430 (+1 đủ / thiếu), t431 (sửa: không nút, tự chốt khi rảnh); t146 bỏ đếm chữ "thiếu" ở tiêu đề cột.

## 3.612 — 04/12/2026 — Ma trận số liệu chốt tháng (b1) + viên T │ ĐK (TK 2)
- **Nguồn:** anh 04/12 "cuối mỗi tháng sẽ chốt 1 ma trận số liệu đầy đủ như Mẫu 31 dạng dễ đọc, app có thể truy vấn dễ dàng tất cả số liệu" · "kỹ thuật lưu trữ là của em đề xuất" → cách làm b1 → "code và gộp"; giữa lúc làm: "làm nút T ĐK cho mượt và đẹp hơn chút, nhìn còn thô quá, khi chọn phải có đổi màu để biết".
- **Gói mới js/99k `MTT`:** chốt tháng = 3 bảng nén cột (slNen) — MÓN (món Mẫu 31 cuối tháng bỏ hủy qua `kcGoc`, đủ cột + trường `MCH.TRUONG` gộp món), TỔ (địa bàn, điểm GD, tổ viên `tvChuan`, dư nợ / QH / khoanh / lãi tồn, CLT02 T + ĐK, KQGD từng phiên), ĐIỂM (KQGD dòng Hội) + dấu nguồn (file chốt tháng kho Số liệu + KQGD / CLT02 của tháng ở KPDF, kỳ + lúc nạp) + tổng kiểm. Lưu máy `mtt_<tháng>` (+ `_truoc`), Drive `_Hệ thống/ma_tran/MT_<tháng>.json.gz`, sổ `mtt_so` / `ma_tran_so.json`. Chạy từng phần (1.500 món, 15 cột / lần) nhường máy; tự chốt ngầm từng tháng 1 khi Mẫu 31 chốt tháng + Kiểm tra Đạt + tháng đã dựng sẵn (không dựng thêm tháng cũ — A11); dấu nguồn đổi → ⟳. Đo bộ giả: ~100 ms / tháng (300 món; bộ thật ~28.800 món — ước vài giây, chạy từng phần).
- **js/29-kho:** `KHO.maTran(tháng)`. **js/22k:** tiêu đề cột chốt tháng thêm 🔒 / ⟳ + rê chuột (lúc chốt, tổng kiểm); ⋯ › Nâng cao › 🔒 Chốt lại ma trận.
- **js/99i:** viên `.mtp-doi` kiểu viên trượt (2 nửa trên nền xám, bo tròn, rê / bấm có hiệu ứng); nút vừa bấm (`MTP.chon`) lớp `dang` xanh đậm — đổi ngay khi bấm, giữ khi vẽ lại; cả nút ngày KQGD. Chú thích nơi lưu CLT02 theo 3.607.
- **Phép thử:** t431 (mới, 6); t427 thêm phép nút đổi màu; t430, t152, t146, t141, t127, t429, t418 đạt.

## 3.611 — 04/12/2026 — Bảng số liệu KQGD / CLT02 chi tiết như mẫu (TK 2)
- **Nguồn:** anh 04/12 "bảng CLT bên bảng số liệu mới có đến tháng 9, chưa biết là ĐK hay tháng, nên có chi tiết, có số điểm tối đa ở tiêu đề như mẫu … nên thể hiện chi tiết nhất có thể, như ánh xạ PDF thành số liệu truy vấn được" → cách làm 6 điểm → "code và gộp".
- **Nguyên nhân:** bảng chỉ hiện 300 dòng đầu cả năm (thấy tới T9); dòng các file liền nhau không tách; đọc CLT02 chỉ 12/16 cột, không lấy chữ tiêu đề cột; KQGD hiện 9/14 cột.
- **js/95 (CLT02):** dòng tổ giữ đủ cột `c3…c16`; `cot` = chữ tiêu đề từng cột trong file (bỏ dòng tiêu đề biểu) → `tong.cot`, `tong.den`. **js/99b:** CLT02 PDF giữ dòng tiêu đề cột (đặt đúng cột); KQGD đọc chữ tiêu đề cột theo vị trí (trang 1, trên dòng STT đầu) → `tong.cot`.
- **js/99j `SOPDF`:** tên chuẩn cột KQGD (`TEN_KQ`, đủ cột theo mẫu của file — 13/GDX hoặc mẫu cũ, cả cột trống) + CLT02 (`TEN_CLT`), `cotBang`; dòng ghi `file` + `tieuFile`; CLT02 ghi kỳ định kỳ từ – đến.
- **js/99i:** bảng nhóm theo file (dòng tiêu đề), tiêu đề cột theo mẫu, mặc định tháng mới nhất ("Cả năm" vẫn chọn được, màn hình 400 dòng), Excel cùng cấu trúc. **js/99ia `KPDF.docLai`:** đọc lại 1 lần file nạp trước (chưa có tiêu đề cột) từ bản gốc trong máy / Drive khi mở tab — không cần nạp lại.
- **Phép thử:** t418, t427 cập nhật + thêm phép đọc lại; t405 đạt.

## 3.610 — 04/12/2026 — KQGD vào ma trận món chuẩn + bảng số liệu KQGD / CLT02 (bước a, TK 2)
- **Nguồn:** anh 04/12 duyệt bước a (KQGD vào ma trận món chuẩn — KH 22/11 `TU_DIEN_TRUONG.md`) "code và gộp và ghi lại để khi truy vấn có thể biết được KQGD của các phiên, nếu có thể có thể theo dõi KQGD riêng 1 bảng, CLT cũng vậy".
- **Gói mới js/99j `SOPDF`:** đọc bảng của mọi file KQGD / CLT02 trong kho riêng Ma trận PDF (`KPDF.dong`), ghép tổ (KQGD: `KQPDF.toCua` Hội + tên tổ trưởng trong điểm; CLT02: `CLT.ghep`), không ghép được → mã tổ trống. `kqgd(tos, tháng)`, `clt(tos, tháng)`, `phienTo`. **9 trường KQGD cấp tổ** vào `MCH.TRUONG` + 🧩 Báo cáo của tôi (món · khách · tổ): số phiên, từng phiên, ngày / số KH / dư nợ / lãi tồn / tiền gửi phiên cuối, cộng thu nợ / thu lãi trong tháng.
- **js/99i:** chip KQGD / CLT02 có **🗂 Ma trận · 📋 Bảng số liệu**; bảng: lọc tháng, màn hình 300 dòng, 📊 Excel đủ dòng (`MTP.bangHTML / excel`).
- **Tài liệu:** `TU_DIEN_TRUONG.md` 9 dòng trường KQGD.
- **Phép thử:** t418 thêm 2 phép (ghép tổ · trường từng phiên · Báo cáo của tôi · bảng số liệu KQGD), t427 thêm 1 phép (bảng số liệu CLT02), t416 đếm thêm trường KQGD; t417, t425 đạt.

## 3.609 — 04/12/2026 — Ô Nạp & KT: chỉ tiêu cơ bản + so đầu tháng / đầu năm (TK 2)
- **Nguồn:** anh 04/12 (ảnh Nạp & KT chỉ còn ✓) "bổ sung lại các chỉ tiêu cơ bản của các mẫu, ví dụ món vay 3 tháng là số món, quá hạn số tiền, khoanh số tiền, số món vay, số KH, số tổ, có so sánh đầu tháng, đầu năm — lúc trước đã có nhưng chưa đầy đủ" → bảng chỉ tiêu → "lúc trước đã có trước khi làm gọn, em code và gộp". Thay cách ô chỉ ✓ của 3.600.
- **js/22k `slOMT`:** ô chốt tháng dòng 1 = chỉ tiêu chính (`slChinh`) + ▲▼ so bản liền trước (đầu tháng); dòng 2 `slODong2`: Mẫu 31 món · KH · tổ · QH · KN; Dư nợ chi tiết món · KH; Danh sách tổ tổ viên; KHĐ KH · dư nợ; NQH món · KH · QH mới; khoanh món · KH; Tổng dư nợ theo CT số chương trình. Rê chuột thêm `slSoDauNam` (so 31/12 năm trước; chưa có → T1 cùng năm, ghi rõ). Nhóm Ⓐ đối chiếu TW giữ ✓ / ⚠ + dư nợ TW. `slChinh`: Danh sách tổ có so sánh (đơn vị tổ); NQH / khoanh dòng 1 số tiền. **js/22-so-lieu `slTong`:** thêm số tổ (Mẫu 31) và số tổ viên (Danh sách tổ) — file đã nạp trước cần 🧹 Làm sạch & nạp lại hoặc nạp lại mới có. **css:** dòng 2 `.sl-o-phu`.
- **Phép thử:** t141 trở lại kiểm số trên ô; t430 thêm phép chỉ tiêu cơ bản; t152, t146, t110, t102 đạt.

## 3.608 — 04/12/2026 — CLT02: ô viên đôi T │ ĐK (TK 2)
- **Nguồn:** anh 04/12 (ảnh ma trận CLT02 40 file) "ĐK và T sắp lộn xộn quá, có phương án nào gọn hiện đại hơn" → 3 phương án → anh chọn A "code và gộp".
- **Nguyên nhân:** ô xếp file theo ngày; T và ĐK cùng ngày cuối tháng → thứ tự ngẫu nhiên, 2 nút chồng 2 hàng.
- **js/99i `MTP.doi(ds, m)`:** ô CLT02 = `span.mtp-doi` 2 nửa cố định T │ ĐK — nửa có file (`.co`, xanh) bấm `mtp.mo`, rê chuột: loại · ngày · tên chuẩn · tên máy xuất; nửa chưa có (`.thieu`, mờ) bấm `mtp.chon` để nạp. Ô không có file nào giữ dấu + như cũ. KQGD, 10C không đổi.
- **Phép thử:** t427 thêm 1 phép (thứ tự cố định dù ĐK ghi trước; thiếu T → nửa mờ để nạp), sửa 1 phép đọc nút CLT02.

## 3.607 — 04/12/2026 — CLT02: kho riêng của Ma trận PDF (A9b, TK 2)
- **Nguồn:** anh 03/12 "phần KQGD và CLT em nên rút ra không gắn chỗ Nạp và KT" → kế hoạch A9b → anh 04/12 "code và gộp".
- **js/99ia `KPDF`:** `la` nhận thêm CLT02 (`laCLT`), thư mục `Ma trận PDF/CLT02/<năm>`; ghi CLT02 → `KHO.boXoa(kỳ)` (dựng lại bộ). Bơm bảng CLT02 vào bộ số liệu kỳ khi dựng (`M.bom` qua `KHO.boThem`, luật chọn kỳ như `slKyDung`: đúng kỳ → ngày gần nhất trước trong tháng → cuối tháng trước) nên `CLT.cua` / `kcBang` (thẻ tổ, phiếu phiên js/96, ma trận món js/98, CT180 js/99f) không đổi. Chuyển 1 lần (`chuyen`) nay gồm cả CLT02 (kho thật chưa có file). Mở app đăng ký loại CLT02 từ sổ riêng.
- **js/29-kho:** `KHO.BO_THEM / boThem(f) / boXoa(ky)`. **js/22-so-lieu `slBo0`:** gọi các hàm `KHO.BO_THEM` trước khi lưu bộ.
- **Phép thử:** t427 thêm 1 phép (CLT02 không vào kho Số liệu, có trong bộ T8, thẻ tổ ghép được), sửa 1 phép đọc CLT qua `KQPDF.dsBang`; t405, t418, t423, t428 đạt.

## 3.606 — 04/12/2026 — Thứ tự nút Hộp đến + sửa 3 phép thử theo thanh công cụ mới (TK 2)
- **Nguồn:** hồi quy đủ 3.605: 307/310 — t100, t146, t152 dừng giữa chừng (còn bấm / chờ nút Tổng quan · Thu gọn trên thanh, đã vào ⋯ từ 3.602). Lúc chạy sau 3.602 bộ lọc của TK 2 chỉ bắt dấu ✗ nên sót lỗi dừng (nay xem cả dòng kết quả cuối).
- **js/22k:** ☁ Hộp đến ngay sau 📥 Nạp file (kế hoạch A10d: "Nạp file gộp ☁ Hộp đến"), trước 🔍 Kiểm tra lại.
- **Phép thử:** t100 chờ nút ⋯; t146 mở ⋯ theo `data-lenh`; t152 hàng nút mới + Tổng quan / Thu gọn bấm trong ⋯, nút về `.sl-mt-dang`. t100 6/6, t146 12/12, t152 18/18, t430 đạt.

## 3.605 — 04/12/2026 — Ma trận PDF thành tab của Tủ tài liệu (TK 2)
- **Nguồn:** anh 04/12 "em nên cho ma trận PDF thành 1 tab chức năng như tab Văn bản cho đồng bộ" → phương án (tab trong vùng chính, gọn ≤ 1000 px, hộp nổi chỉ còn xem PDF / xem trước) → "code và gộp".
- **js/99i:** `MTP.veTab(e)` vẽ ma trận vào ngăn 7 khi `slTab='mtp'` (cùng cách Giao dịch xã / Phân bổ KH), `MTP.chuanBi()` (nạp Mẫu 31 mới nhất, đồng bộ KPDF, CSS, đăng ký loại), `MTP.veLai()` vẽ lại tab khi dữ liệu nạp xong (không đóng hộp đang mở), `MTP.mo1()` = đóng hộp + về / vẽ lại tab. Mục thanh bên mở `dhSL('mtp')`. Tiêu đề trang thay tiêu đề hộp, bỏ ✕; `.mtp-trang` ≤ 1000 px. Chú thích nơi lưu KQGD theo 3.596. **js/22k `veSoLieu`:** thêm nhánh `mtp`.
- **Phép thử:** t427 thay phép bố cục 3.586 bằng 2 phép tab (tab · không ✕ · chip · + · điều hướng; xem PDF → ← Ma trận về tab), sửa 1 phép đọc nhầm bảng xem trước cũ; t418, t428, t143 đạt.

## 3.604 — 04/12/2026 — Ô gọn: số chính ở rê chuột (A10b, TK 2)
- **Nguồn:** hồi quy đủ 3.603: 306/310 — t141 4 ý theo cách hiện cũ (số + mũi tên trên ô, nút File cần xuất trên thanh); rà lại thấy rê chuột ô Danh sách tổ chỉ ghi "31 dòng", mất "31 tổ".
- **js/22k `slOMT`:** ô gọn (loại khác Mẫu 31) — title đầu ghi số chính `slChinh` (như trước hiện trên ô) rồi tóm tắt + tăng / giảm.
- **Phép thử:** t141 theo cách hiện mới (ô gọn, số ở rê chuột; File cần xuất trong ⋯) 35/35; t430 đạt.

## 3.603 — 04/12/2026 — Dọn CSS chết sau A10d (TK 2)
- **Nguồn:** kiem.py 3.602 "VƯỢT MỐC: lớp CSS chết" (`.sl-mt-nhom` — nhóm nút Tổng quan / Thu gọn trên thanh đã chuyển vào ⋯). 3.602 lỡ gộp trước khi đọc kết quả kiem.
- **css:** bỏ 4 luật `.sl-mt-nhom`; **js/22k:** bỏ hàm phụ `kieu` không dùng. kiem.py trong mốc; t430 đạt. Hồi quy đủ 3.598: 309/309.

## 3.602 — 04/12/2026 — Nạp & KT gọn bước 4: thanh công cụ + ⋯ (A10d, TK 2)
- **Nguồn:** anh 03/12 "Nạp và KT gọn lại" · 04/12 "không nên bỏ" → kế hoạch bước 5 → "code và gộp".
- **js/22k `slNapThanhHTML`:** thanh còn dải tháng · 📥 Nạp file · ☁ Hộp đến (`kqpdf.hopDen`, trước nằm trong ⋯) · 🔍 Kiểm tra lại · ⋯ · ❓; ⇔ Tổng quan / ▾ Thu gọn / 📋 File cần xuất chuyển vào ⋯; đang ở kiểu Tổng quan / Thu gọn thì thanh có 1 nút `sl-mt-dang` để về.
- **`slNapThem` (⋯):** 4 phần Kiểu xem (Tổng quan, Thu gọn) · Tải & xuất (File cần xuất, Lấy từ hộp đến, Tải file gốc cả tháng, 📤 File đối chiếu, Tóm tắt) · Dọn (Xóa bản theo ngày cũ, Xóa cả bộ tháng, Tìm file rác, 🏷 Chuẩn hóa tên) · Nâng cao (Làm sạch & nạp lại, ⚡ Giữ sẵn, ♻ Làm mới toàn bộ). Kế hoạch ghi 3 phần — thêm phần "Kiểu xem" cho 2 nút đổi kiểu xem. Không bỏ nút nào. **css:** `.sl-them-phan / -tit / -nut`, `.sl-mt-dang`.
- **Phép thử:** t430 thêm 2 phép; t100, t127, t140, t146, t152, t158, t398, t418, t423 đạt.

## 3.601 — 04/12/2026 — Nạp & KT gọn bước 3: kết quả kiểm tra gọn (A10c, TK 2)
- **Nguồn:** anh 04/12 "các phần hiển thị kiểm tra nên gọn hoặc ẩn bớt đi, vì lúc này các chức năng đã chạy ổn không cần quá nhiều kiểm tra" → kế hoạch bước 4 → "code và gộp".
- **js/22k:** khối Kết quả kiểm tra mặc định gập, mở chỉ nhớ trong phiên (`SL_KQ_MO`, trước nhớ mãi `D.cauHinh.slKqMo`); tóm tắt "✅ Đạt · khớp hết / ⚠ n chênh lệch" (bỏ đếm khớp / lưu ý); lọc mặc định `lech` (trước `lc` = ⚠ + ⓘ) — chip anh đã chọn vẫn nhớ; bảng đối chiếu chéo gập trong `details.sl-dc-gon`. Không bỏ bước kiểm nào, dấu ⚠ trên ô như cũ.
- **Phép thử:** t430 thêm 1 phép; t160, t152 theo cách hiện mới; 15 phép hiển thị kiểm tra khác đạt.

## 3.600 — 04/12/2026 — Nạp & KT gọn bước 2: ô ma trận gọn (A10b, TK 2)
- **Nguồn:** anh 03/12 "Nạp và KT … đang hơi rối" (ảnh: mọi ô ghi lại "754,43 tỷ ▲10,75 tỷ") → kế hoạch bước 3 → "code và gộp".
- **js/22k `slOMT`:** ô chốt tháng — chỉ Mẫu 31 (`hstd`) ghi số chính + mũi tên; loại khác lớp `gon`: dấu ✓ / ⚠ của kiểm tra (chưa kiểm → ✓ "đã có file"), số + tên file + kỳ ở rê chuột (title như cũ), bấm ô = thay / xem như cũ. **css:** `td.gon .sl-dau` giữa ô.
- **Phép thử:** t430 thêm 1 phép; t102, t105, t106, t110, t152 đạt.

## 3.599 — 04/12/2026 — Nạp & KT gọn bước 1: gập nhóm (A10a, TK 2)
- **Nguồn:** anh 03/12 "Nạp và KT gọn lại, hiện đang hơi rối" · 04/12 "cơ bản không nên bỏ dòng nào chỉ thu gọn" → kế hoạch bước 2 → "code và gộp".
- **js/22k `slNhomMo` / `slMoNhom`:** mở / gập nhóm chỉ nhớ trong phiên (`SL_MO`) — trước nhớ mãi trong cấu hình (`D.cauHinh.slMo`, nay bỏ qua) nên nhóm Ⓐ anh mở 1 lần cứ mở mãi. Mặc định (đã có từ 3.91): Ⓑ mở, nhóm khác gập thành 1 dòng chip tóm tắt. Không bỏ dòng nào.
- **Phép thử:** t430 (mới, 3). t105, t106 đổi sang `SL_MO`.

## 3.598 — 04/12/2026 — Mở app nhanh: chỉ dựng sẵn 2 kỳ (A11, TK 2)
- **Nguồn:** anh 03/12 "dữ liệu load bị chậm và đơ màn hình, trong cùng 1 ngày mà cứ đọc lại dữ liệu khi đóng trình duyệt và mở lại" · "các nút … đôi khi bấm đơ không thấy thay đổi gì" → kế hoạch bước 1 → anh 04/12 "code và gộp".
- **Đo (bộ giả 11 tháng):** mỗi lần mở app `slNapSan` dựng lại cả 11 tháng (⚡ Giữ sẵn mặc định 12); nút Tổng quan / Thu gọn / File cần xuất chỉ 1–10 ms → máy đơ vì dựng ngầm (Mẫu 31 thật ~28.800 dòng ≈ 87 lần bộ giả — suy luận, chưa đo máy anh).
- **js/22-so-lieu `slDungSanSo()`:** số kỳ dựng sẵn lúc mở = 2 (kỳ đang dùng + tháng liền trước) khi chưa chọn / chọn "2 tháng (mở app nhanh)" (`slGiu='nhanh'`); 12 tháng / tất cả → như cũ. Số kỳ GIỮ trong phiên (`slGiuToiDa`) không đổi (12). **js/22k:** ⋯ ⚡ Giữ sẵn thêm lựa chọn "2 tháng (mở app nhanh)" (mặc định).
- **Phép thử:** t429 (mới, 4). t127, t332 đặt Giữ sẵn 12 tháng để vẫn kiểm cách dựng nhiều tháng.

## 3.597 — 03/12/2026 — Thứ tự nạp js/99ia (TK 2)
- **Nguồn:** hồi quy đủ 3.596: 307/308 — t138 "nạp đủ file js theo thứ tự tên" (99ia đặt trước 99i).
- **index.html:** `js/99ia-kho-pdf.js` nạp sau `js/99i-ma-tran-pdf.js` (KPDF chỉ gọi lúc chạy — không phụ thuộc thứ tự). t138, t427 đạt.

## 3.596 — 03/12/2026 — KQGD: kho riêng của Ma trận PDF (A9a, TK 2)
- **Nguồn:** anh 03/12 "phần KQGD và CLT em nên rút ra không gắn chỗ Nạp và KT, coi như đây là 1 chức năng lưu VB PDF" · "em cứ lưu trong ma trận PDF, mỗi loại là 1 nút chip" · "ma trận PDF đang ở Tủ tài liệu như hiện tại" · "em cứ phát triển hoàn chỉnh ma trận KQGD trước".
- **Gói mới js/99ia `KPDF`:** sổ riêng (IDB `kpdf_so` + Drive `<Tủ hồ sơ>/Ma trận PDF/so_ma_tran_pdf.json`, gộp theo `luc` + `xoa`), PDF `<Tủ hồ sơ>/Ma trận PDF/KQGD/<năm>/<tên chuẩn>` (IDB `kpdf_g_*`). Cửa `ds` · `bang` · `docBang` (→ bảng nén, slMoBang) · `layGoc` · `ghi` · `dongBo`.
- **Chuyển 1 lần** (`KPDF.chuyen`, khi nối Drive): ô KQGD ở kho Số liệu → sổ riêng (bảng đọc lại từ kho), PDF trên Drive **dời** thư mục + tên chuẩn (không tải lại, không xóa), ô bỏ khỏi kho Số liệu bằng dấu `SLM.xoa` (máy khác chỉ bỏ bản trong máy), bảng đọc nhanh cũ vào Thùng rác Drive. Ô lỗi để nguyên, lần sau chuyển tiếp.
- **js/29-kho:** cửa mới `KHO.boO(loai, ky, luc)` (bỏ ô khỏi kho Số liệu, không đụng file Drive) + `KHO.luuSo()` — KPDF không đọc thẳng `SLM` (kiem.py trong mốc).
- **js/99b:** `KQPDF.dsBang / docBang / layGoc` (kho riêng trước, ô chưa chuyển vẫn đọc kho Số liệu) — đăng ký loại, đối chiếu KQGD ↔ Mẫu 31 dùng cửa này. **js/99i:** ma trận đọc / ghi KQGD qua KPDF (CLT02, 10C vẫn kho Số liệu — bước sau); mở ma trận → đồng bộ sổ.
- **Phép thử:** t427 sửa 1 ý + thêm phép chuyển 1 lần (giả Drive). t205, t313, t314, t418, t422, t423, t425, t428 đạt.

## 3.595 — 03/12/2026 — Siết luật điểm GD theo Mẫu 31 (sửa hồi quy 3.593, TK 2)
- **Nguồn:** hồi quy đủ 3.593: 302/308 — t123, t179, t276, t325, t328 (ca chung C12-12e QT-C-12), t344 trượt: bộ giả có nhiều điểm cùng xã cùng ngày GDXA 19; tổ đúng điểm bị gán ngày GD theo món (tổ mới chuyển điểm còn mang GDXA cũ).
- **js/22g `toDiem31`:** xã + ngày có ≥ 2 điểm thật (mỗi điểm ≥ 2 tổ, ≥ 20%) → không đổi tổ nào của nhóm; tổ có điểm suy mà ngày chưa có điểm → giữ suy (không tạo "Điểm GD ngày n"); tổ đúng điểm → không đổi ngày GD (ngày điểm tính theo đa số như cũ). File thật 31/10, 30/11 không có trường hợp nào ở trên → kết quả như 3.593.
- **Phép thử:** t428 sửa 1 ý; 7 phép trượt đạt lại.

## 3.594 — 03/12/2026 — Sửa lỗi xóa nhầm file phụ + cột ngày thừa ở Nạp & KT (TK 2)
- **Nguồn:** anh 03/12 "anh đã nạp rồi nhưng bị mất dữ liệu đó" (cột 10C mới ở Tra cứu KH) + ảnh Nạp & KT T11 có cột ngày trống 05, 13, 15, 18, 19, 23, 25/11. Tra Drive: `DS10C_2026-11-21.xlsx` + `ds10c_2026-11-21.json.gz` nằm trong Thùng rác.
- **Nguyên nhân:** DS 10C (`tuy`, kỳ theo ngày 21/11) bị `slDsNgay` coi là bản Mẫu 31 theo ngày → nạp Mẫu 31 ngày mới hỏi "Xóa bản theo ngày cũ" kèm DS 10C. KQGD (`ngay`, mỗi điểm 1 loại) — `slDsSkCu` coi tháng trước là sao kê cũ (chưa xóa, nhưng sẽ xóa lần tới); `slCotNap` vẽ cột ngày theo ngày KQGD.
- **Sửa** (file Kho — đã ghi hộp thư TK 1): `slPhu(L)` (js/22-so-lieu, nhóm `P`); `slDsNgay`, `slDsSkCu` (js/22k) và `slCotNap` (js/22-so-lieu) bỏ loại phụ.
- **Phép thử:** t428 thêm 1 phép.

## 3.593 — 03/12/2026 — Điểm GD theo Mẫu 31 (A8, TK 2)
- **Nguồn:** anh 03/12 "điểm giao dịch cũng nên theo Mẫu 31 hết" · "lấy Mẫu 31 là chuẩn, các mẫu khác cụ thể dùng đối chiếu" · "code và gộp như em đề xuất". Kiểm file thật trước (số đếm): 31/10 khớp 254/254 tổ còn dư nợ, 30/11 khớp 253/253; 10 điểm, mỗi ngày GDXA chỉ ở 1 xã. Giao ban cùng luật: VIEC_CHUNG K12 (hộp thư 03/12).
- **js/22g `toDiem31(K)`** (sau `toSuyDiem`): Mẫu 31 không có cột điểm → điểm của tổ **còn dư nợ** = xã + Ngày GDXA đa số món còn dư nợ (`toNgayGDXA` đọc ngày đủ / dd/mm/yyyy / số). Tên, mã điểm = điểm đa số tổ cùng xã + ngày trên File Tổ trưởng. Tổ file ghi lệch → theo Mẫu 31, giữ `t.diemFile` → Kiểm tra kỳ (`toKiemAp` → `q.toLech`) ghi lý do. Ngày chưa có điểm nào → "Điểm GD ngày n". Chốt an toàn: cùng xã + ngày có ≥ 2 điểm thật (mỗi điểm ≥ 2 tổ, ≥ 20%) → giữ điểm file. Tổ hết dư nợ, món trực tiếp (QT-C-11) không đổi.
- **js/99i:** hàng KQGD / CLT02 theo tổ Mẫu 31 kỳ mới nhất (`MTP.dsTo31` / `MTP.nap31` — nạp 1 lần rồi vẽ lại), bỏ danh mục ⚙ Cài đặt làm nguồn hàng.
- **Phép thử:** t428 (mới, 12). t113, t410 đạt (dữ liệu giả có 2 điểm cùng ngày → chốt an toàn).

## 3.592 — 03/12/2026 — Ma trận PDF lấy file từ hộp đến (TK 2)
- **Nguồn:** từ 3.588 file KQGD / CLT02 / 10C bị chặn ở Nạp & KT (cả 📥 Lấy từ hộp đến và tự quét), còn Ma trận PDF chỉ nạp được file trong máy → file đã nằm trên Drive không có đường vào ma trận.
- **js/99b `KQPDF.hopDenVao(fn)`**: dùng lại Google Picker hộp đến, file tải về đưa cho `fn` (mặc định vẫn `slDocNhieu` — nút ở Nạp & KT không đổi); hủy chọn thì trả nơi nhận mặc định.
- **js/99i**: nút `☁ Lấy từ hộp đến` (`mtp.hopDen`) cạnh 📥 Nạp nhiều file → `MTP.doc` (xem trước, ưu tiên PDF, cảnh báo lệch ngày như cũ). Chỉ tải về đọc, không dời / xóa file gốc trên Drive.
- **Phép thử:** t427 thêm 1 phép (giả Picker + fetch); t418 đạt.

## 3.591 — 02/12/2026 — Ngày trong tên file chỉ nhận ngày có thật (TK 2)
- **Nguồn:** rà 12 sổ `DANH_MUC_NAP` (01/12): sổ tháng 4 ghi "xuất 31/04/2026 sau ngày số liệu" — ngày không có thật; tên file có cụm 31-04-2026 nên app hiểu là ngày xuất (kiểm chỉ ≤ 31).
- **js/22-so-lieu `slNgayXuat`** (phần nạp — file Kho, đã ghi hộp thư TK 1) và **js/99i `MTP.ngayTen`**: ngày phải ≤ số ngày thật của tháng.
- **Phép thử:** t427 thêm 1 phép.

## 3.590 — 02/12/2026 — File đối chiếu ghi đủ mã điểm (TK 2)
- **Nguồn:** so chéo App ↔ Giao ban 30/09 (anh 01/12 "căn cứ tháng 9, 10 làm trước và cùng TK 1 so sánh chéo"): 383 tổ khớp, riêng 1 tổ app ghi `ma_diem` = `3501`, giao ban `TXN0543501`. Khuôn chung 1.0 mục 5.1 (anh chốt 15/11): ghi đủ `TXN054` + 4 số.
- **js/22k `slDCDiem`** (file Kho — đã ghi hộp thư TK 1 01/12 trước khi sửa): mã điểm 4 số → `TXN054`+4 số; mã đủ / trống / dạng khác giữ nguyên. Áp cho cả File 1 (tổ) và File 2 (món).
- **Phép thử:** t325 thêm 1 phép; t343, t347 đạt.

## 3.589 — 01/12/2026 — Ma trận PDF ưu tiên bản PDF (TK 2)
- **Nguồn:** kiểm 4 file CLT02 thật T10 Truông Mít (tháng / định kỳ × PDF / Excel; chỉ số đếm, đã xóa bản tải về): app phân biệt đúng T / ĐK; PDF và Excel cùng bản cho cùng số liệu (48 tổ, cùng xếp loại) nhưng 1 ô chỉ giữ 1 file → nạp cả 2 thì file sau thay file trước. Anh 01/12 "code ưu tiên PDF".
- **js/99i `MTP.trangThai` / `xemTruoc`:** ô đã có PDF + nạp Excel cùng kỳ → "bỏ qua"; ô có Excel + nạp PDF → thay bằng PDF; cùng lần nạp có cả 2 → giữ PDF.
- **Kho chung / giao ban (anh 01/12 "giao ban sẽ lấy số liệu KQGD và CLT T và ĐK làm báo cáo từ kho"):** file nạp qua ma trận đã vào kho chung (Số liệu/<tháng>/ tên chuẩn + sổ DANH_MUC_NAP + bảng đã đọc). Hộp thư: nhờ TK 1 đưa bảng KQGD + CLT02 T / ĐK vào gói số liệu kỳ (K3); sửa thư 3.588 (ghi nhầm K3 không cần).
- **Phép thử:** t427 thêm 1 phép.

## 3.588 — 01/12/2026 — File phụ ra khỏi Nạp & KT; Ma trận PDF đúng xã, gọn (TK 2)
- **Nguồn:** anh 01/12: "phần KQGD và CLT và mẫu 10C này là phụ, không liên quan số liệu bên Nạp nên em bỏ hẳn tránh ảnh hưởng" · "loại hẳn không liên quan đến Nạp và KT" · "sau này các chỗ theo dõi PDF sẽ thêm vào chỗ này, chỉ lưu để xem và xuất file khi cần" · (ảnh "Chưa rõ xã") "em xem lại đưa các điểm giao dịch vào đúng xã" · "thu gọn lại không cần full hết màn hình".
- **Loại phụ ra khỏi Nạp & KT:** KQGD (js/99b), CLT02 (bọc `CLT.dangKy` từ js/99b — không sửa js/95), DS 10C (js/99-10c) vào nhóm `P` — ma trận Nạp & KT chỉ vẽ nhóm B · A · D · K nên không còn dòng (không dùng cờ `an` vì Dọn kho coi là loại đã bỏ). js/99i bọc `slXemTruoc`: file phụ nạp ở Nạp & KT (Nạp file, hộp đến, tự quét) → báo "nạp ở Tủ tài liệu › 🗂 Ma trận PDF", không ghi. Dữ liệu đã lưu giữ nguyên.
- **Ma trận PDF:** chip **10C** (DS kiểm tra 10C đã scan, 1 hàng Toàn PGD) · hàng điểm / xã lấy theo **Cây địa bàn** đã khai (`D.cauHinh.diaBan`, + điểm Mẫu 31 nếu cây chưa có) — không phụ thuộc kỳ Mẫu 31 đang mở; điểm chỉ có trong file vào nhóm xã cùng tên, không có → "Chưa có trong cây địa bàn" · nhãn "đến Tn" theo số liệu (điểm dừng trước tháng cuối có file của cả bảng) · hộp rộng vừa (≤ 1000 px), chỉ khung xem PDF mở rộng.
- **Phép thử:** t427 (16 phép) thêm Nạp & KT chặn file phụ + chip 10C; t405 (Nạp & KT không còn dòng CLT02).

## 3.587 — 01/12/2026 — Ma trận PDF: điểm GD cũ giữ trong năm 2026 (TK 2)
- **Nguồn:** anh 01/12 "tạm trong năm 2026 vẫn để các điểm GD cũ, sang năm 2027 sẽ bỏ hẳn".
- **js/99i `MTP.hang`:** điểm không còn trong Mẫu 31 hiện tại xếp vào **đúng nhóm xã** (so tên xã bỏ Xã / Phường) thay vì nhóm cuối; nhãn xám "đến Tn" (tháng cuối có file); các tháng sau đó để trống (không +). Năm chọn không có file của điểm cũ → điểm cũ không hiện (2027 tự bỏ, không cần sửa).
- **Phép thử:** t427 thêm 1 phép.

## 3.586 — 01/12/2026 — Ma trận PDF gọn, dùng thành phần chung (TK 2)
- **Nguồn:** anh 01/12 (ảnh ma trận thật): "bố trí ma trận còn thô chưa gọn đẹp, có 1 số thay đổi về ngày giao dịch… từ tháng 11 bỏ 2 điểm GD ngày 7 và 12" · "tên điểm giao dịch còn nhân đôi, nhìn còn thô chưa hiện đại" · "chưa có nút thoát, đóng, mỗi mẫu như KQGD hay CLT sẽ làm 1 nút chip" · "kỳ nào chưa có thì để dấu + để thêm vào" · "em nên đồng bộ các chức năng có thể dùng chung của app".
- **js/99i:** bỏ mã viết hoa sau tên điểm (mã ở chú thích khi rê chuột) · cột **Ngày GD** (Mẫu 31; điểm cũ = ngày hay gặp) · file của điểm **đổi tên** (bỏ Xã / Phường, cùng quy tắc tên file — "Phường Gò Dầu" = "Gò Dầu") gộp 1 hàng, dấu ↺ + tên cũ ở chú thích · điểm không còn trong Mẫu 31 hiện tại xuống nhóm cuối "đã bỏ / đổi lịch" · ô tháng đến tháng hiện tại chưa có file có **+** để nạp · hàng **Số file** theo tháng · tháng hiện tại viền xanh · khung cuộn có tiêu đề / cột tên đứng yên.
- **Dùng thành phần chung:** chip mẫu `GD.chip` (kèm số file), nút `GD.nut` / `GD.hang`, nút ✕ `hop.dong` (Esc), nhãn ngày `.nh .nh-luc` / `.nh-cam` (bảng 7 màu QUY_CHUAN mục 14) — bỏ kiểu riêng.
- **Phép thử:** t427 (13 phép) theo bố cục mới + chip / ✕ / +.

## 3.585 — 01/12/2026 — Tên file KQGD bỏ Xã / Phường đầu tên điểm (TK 2)
- **Nguồn:** anh 01/12 (ảnh màn xem trước: `KQGD_PhuongGoDau_2026-01-05.pdf`) "vẫn còn để Phường Gò Dầu".
- **js/99b `KQPDF.tenKD`:** bỏ "Điểm giao dịch / ĐGD" rồi "Xã / Phường / Thị trấn / TT" đầu tên điểm trước khi viết liền không dấu → `GoDau`, `TruongMit`, `GiaLoc2`, `PhuocTrach`. PHOI_HOP_CHUNG mục 4 đã ghi.
- **Phép thử:** t427 thêm 1 phép.

## 3.584 — 01/12/2026 — Tên chuẩn KQGD chỉ tên điểm (TK 2)
- **Nguồn:** anh 01/12 "tên em chỉ cần ghi tên điểm giao dịch như trên Mẫu 31 và các hồ sơ lưu".
- **js/99b `KQPDF.dangKy`:** `SL_MA[kqgd_<mã>]` = `KQGD_<TênĐiểm>` — tên điểm lấy theo Mẫu 31 / File Tổ trưởng (`M.tenApp`, tổ có cùng mã điểm), chưa có thì theo tên trong file KQGD; viết liền không dấu (`M.tenKD`). Bỏ mã điểm (3.580 có mã). Loại trong kho vẫn `kqgd_<mã điểm>`. File đã lưu giữ tên cũ tới khi anh bấm 🏷 Chuẩn hóa tên. PHOI_HOP_CHUNG mục 4 + thư TK 1 đã ghi.
- **Phép thử:** t418, t427 theo tên mới.

## 3.583 — 01/12/2026 — Ma trận PDF báo lệch ngày tên file / trong file (TK 2)
- **Nguồn:** chạy thử đọc + đặt tên trên 5 file KQGD thật tháng 11 (chỉ in tên chuẩn / số đếm, không lưu repo): file tên ghi 23/11 nhưng trong file "Ngày giao dịch: 11/25/2026"; 4 file còn lại khớp. Luật nạp PHOI_HOP_CHUNG mục 4 (anh chốt): "ngày trong file khác ngày trong tên → báo, không tự sửa".
- **js/99i:** `MTP.ngayTen` đọc ngày trong tên máy xuất (yyyy_mm_dd · dd-mm-yyyy · yyyymmdd); KQGD lệch ngày giao dịch trong file → dòng xem trước có ⚠ (vẫn lưu theo ngày trong file).
- **Phép thử:** t427 thêm 1 phép.

## 3.582 — 01/12/2026 — Ma trận PDF: bỏ hộp hỏi sau ghi (TK 2)
- **Nguồn:** hồi quy sau gộp 3.581 — t427 trượt chập chờn (1/3): sau 💾 Ghi, ma trận gọi `slSauNap` (bước sau nạp của Nạp & KT) → với loại theo ngày (KQGD) và còn sao kê ngày cũ thì 300 ms sau bật hộp hỏi xóa sao kê cũ, đè lên ma trận.
- **js/99i:** bỏ lời gọi `slSauNap` (KQGD / CLT02 không cần hỏi xóa ngày cũ hay dựng bộ số liệu). Đã báo TK 1: ở Nạp & KT, nạp KQGD cũng có thể bật hộp hỏi này (`slLaNgay` gồm loại kqgd_*).
- **Phép thử:** t427 chờ đủ dòng bảng; chạy 5/5 đạt.

## 3.581 — 01/12/2026 — Ma trận PDF thêm CLT02 (TK 2)
- **Nguồn:** anh 01/12 "code tên điểm và tiếp theo KH" — bước kế hoạch Ma trận PDF: thêm loại PDF khác của chương trình TW (CLT02 trước, đã đọc được từ 3.549 / 3.566).
- **js/99i `MTP`:** `M.LOAI` có khung hàng / khoa / nhãn ô cho từng loại; nút chọn **KQGD | CLT02**. CLT02: hàng = xã (địa bàn app + xã chỉ có trong file), ô = **T** (tháng) / **ĐK** (định kỳ) theo tháng của kỳ; bấm → xem PDF hoặc báo tải file Excel (không có nút đối chiếu). Nạp nhiều file nhận KQGD + CLT02 (PDF / Excel), loại khác báo nạp ở Nạp & KT; ghi xong ma trận chuyển sang loại vừa nạp.
- **Phép thử:** t427 thêm 2 phép CLT02.

## 3.580 — 01/12/2026 — Tên chuẩn KQGD có tên điểm GD (TK 2)
- **Nguồn:** anh 01/12 "có nên lưu tên điểm GD cho dễ nhận biết" → TK 2 đề xuất giữ mã + thêm tên viết liền không dấu → "code tên điểm".
- **js/99b `KQPDF.dangKy`:** `SL_MA[kqgd_<mã>]` = `KQGD_<MÃ ĐIỂM>_<TênĐiểm>` (`M.tenKD`: bỏ "Điểm giao dịch", không dấu, viết liền; mã lấy từ tên thì không lặp tên) → tên chuẩn `KQGD_TXN0543405_GiaLoc_2026-11-19.pdf`. Thứ tự loại trước, ngày sau giữ nguyên (PHOI_HOP_CHUNG mục 4 đã ghi). File cũ giữ tên cũ tới khi anh bấm 🏷 Chuẩn hóa tên.
- **Phép thử:** t418, t427 theo tên mới.

## 3.579 — 01/12/2026 — 🗂 Ma trận PDF (TK 2)
- **Nguồn:** anh 01/12 "khôi phục chức năng ma trận như lúc xưa để nạp sẵn file PDF của chương trình TW khi cần mở coi và đối chiếu luôn cho nhanh, ban đầu lưu KQGD làm chuẩn" · "đưa vào các file với tên do máy xuất ra, app nạp vào và đổi tên lưu logic" · "2 em tự lưu cho khoa học, logic · 3 (nhiều file / tháng) lưu theo ngày giao dịch" → "code ma trận".
- **Không dựng lại tab Tháng cũ** (3.144 anh chốt bỏ, dữ liệu đã dọn). Ma trận mới là màn xem trên **kho Số liệu sẵn có**: file KQGD nạp qua app đã lưu tên chuẩn `Số liệu/<YYYY-MM>/KQGD_<MÃ ĐIỂM>_<YYYY-MM-DD>.pdf` (3.400 + 3.566; tên máy xuất ở mô tả file Drive + sổ `DANH_MUC_NAP`). Không lập kho thứ hai.
- **js/99i `MTP` (gói mới, cắm rút):** mục 🗂 Ma trận PDF đầu nhóm Tủ tài liệu · bảng điểm GD (theo xã) × 12 tháng, ô = các ngày giao dịch đã có file (2 file / tháng → 2 nút) · bấm ngày → xem PDF trong app (bản trong máy / Drive), ↗ thẻ mới, 📊 Đối chiếu (Sao kê `kqgd31` kỳ Mẫu 31 cùng ngày hoặc tháng), ⬇ tải · 📥 Nạp nhiều file PDF: xem trước tên máy xuất → tên chuẩn · điểm · ngày · Mới / Thay / Trùng / lỗi → 💾 Ghi (cửa kho `slGhi`, như Nạp & KT).
- **Phép thử:** t427 mới; t143 (Tủ tài liệu 5 mục).

## 3.578 — 29/11/2026 — Nạp cả bộ đọc song song (TK 1, K1 bảng chia việc)
- **Nguồn:** `docs/VIEC_CHUNG.md` K1 (đo `docs/TOI_UU_2811.md`); anh 28/11 "Gộp lên và code đi".
- **Đo trước:** app đã đọc Excel ở luồng nền; thời gian nằm ở thư viện SheetJS 0.18.5 (`XLSX.read` 4,1 s / Mẫu 31 6 MB) và các file đọc LẦN LƯỢT. Bản SheetJS mới không có trên CDN đã duyệt → không nâng.
- **js/22k `slDocNhieu`:** đọc song song tối đa `SL_SONG_SONG` = 2 file (≤ số lõi − 1), giữ đúng thứ tự file chọn; 1 file lỗi bất ngờ chỉ báo lỗi dòng đó (trước: cả lượt dừng).
- **js/22 `slWorkerURL`:** mã luồng nền (thư viện ~900 KB + `slSuaRef`) dựng 1 blob, dùng lại cho mọi file.
- **Số đo (bộ giả 25.057 món, máy chủ 4 lõi):** đọc bộ 7 file 11,3 → **6,1 s**.
- **Phép thử:** t426 mới.

## 3.577 — 28/11/2026 — Sao kê toàn PGD nhanh lại (TK 2, A1 bảng chia việc)
- **Nguồn:** `docs/VIEC_CHUNG.md` A1 (đo `docs/TOI_UU_2811.md`: `ct` 26,7 s, `b105` 19,5 s, `sdt` 8,4 s, `ddn` 4 s); anh 28/11 "em xem bàn giao và làm theo kế hoạch giữa 2 TK".
- **js/05 khung xem chung (`trDan`, `inChuan`):** khung xem báo cáo khối `.trang` chỉ dựng **20 trang đầu**; báo "Xem nhanh 20 trang đầu / khoảng N trang" + nút **Xem đủ**. Bản dài (> 400 KB) cắt còn 1.200 dòng thân bảng trước khi nạp khung (`trRut`, DOMParser). 🖨 In / 💾 PDF trong khung: bản đã cắt → nạp lại bản đủ rồi in; bản chưa cắt → dựng đủ ngay rồi in; Ctrl+P bản đã cắt → trang in báo bấm 🖨 In. Khung in ẩn (In / Word / PDF ngoài khung), Excel không đổi — luôn đủ.
- **Số đo (bộ giả 25.057 món, máy chủ):** `ct` 24,9 → 3,6 s · `b105` 18,1 → 2,8 s · `sdt` 8,2 → 1,3 s · `ddn` 4,0 → 2,2 s (phần còn lại chủ yếu là lập báo cáo 1,5–2 s).
- **Phép thử:** t424 mới.

## 3.576 — 28/11/2026 — Số tháng lãi nhóm A/B/C theo QT-C-23 (TK 2)
- **Nguồn:** chia việc chốt anh 28/11 (TK 2 mục ③).
- **js/99d `OKHD.thangLai`:** bỏ đoán "lãi suất ≤ 2 là %/tháng"; luôn 1 tháng lãi = dư nợ × lãi suất ÷ 100 ÷ 12 (cột Lãi suất Mẫu 31 là %/năm, QT-C-23 — giống HSN.thangLai của Biên bản 06A).
- **Phép thử:** t419 thêm 1 phép (lãi suất 1,2 %/năm).

## 3.575 — 28/11/2026 — VB 180: chỉ tiêu lãi tồn (TK 2)
- **Nguồn:** danh sách việc TK 2 anh duyệt 28/11 "Ok code và gộp" (V8 bảng chia việc).
- **js/99f `CT180`:** thêm chỉ tiêu 8 *Lãi tồn* (tổng lãi tồn TH + QH mọi món, Mẫu 31 hiện tại; đạt khi giảm so 31/12 hoặc bằng 0) và 9 *Món GN từ 01/01 có lãi tồn* (ngày GN đầu tiên / ngày vay ≥ 01/01 năm Sao kê, còn dư nợ; kết quả số món có lãi tồn / số món GN mới; chỉ tiêu 0). Ghi chú cuối bảng chỉ còn *điểm CL giao dịch xã* chưa có nguồn.
- **js/99c `DBT`:** chỉ tiêu tỷ lệ (qh) lưu thêm `ltTo` (lãi tồn theo tổ); `BAN` 3 → 4 (sổ theo dõi tự tính lại 1 lần).
- **js/99e:** `ONO.dnNhom(k, f, tr)` thêm tham số trường (mặc định `dnTo`).
- **Phép thử:** t421 thêm 2 phép (lãi tồn hiện tại / 31/12, món GN mới có lãi tồn).

## 3.574 — 28/11/2026 — Tự quét hộp đến (TK 2)
- **Nguồn:** anh 28/11 "em làm phần tự nạp file PDF KQGD có sẵn vào kho chưa" → đề xuất tự quét (cần quyền chỉ đọc Drive) → "duyệt tự quét".
- **js/99h `TUQ`:** ⋯ Nạp & KT › 🔄 Bật tự quét hộp đến → xin thêm quyền `drive.readonly` (DRIVE_SCOPE thêm, đồng ý 1 lần), kiểm quyền thật bằng tokeninfo; chưa có (dự án Google Cloud chưa khai scope) → không bật, báo cách khai (OAuth consent screen › Scopes, Test users). Thư mục quét: hộp đến đã nhớ (`hopDenId`) + thư mục thêm bằng Picker (`tqThuMuc`); chỉ PDF / Excel trực tiếp trong thư mục. Mở Nạp & KT → quét (≤ 1 lần / 10 phút) → dòng "🔄 Hộp đến có n file mới — 📥 Nạp n file" ngay dưới thanh công cụ (thanh vẫn 1 hàng) → tải GET → xem trước (slDocNhieu) → anh ghi. CHỈ CHÉP vào kho, không dời / xóa. "Đã thấy" lưu trên máy theo mã file + md5 (file đổi nội dung báo lại); có Quét lại từ đầu · Thêm thư mục · Tắt.
- **Phép thử:** t423 (mới, Drive giả).

## 3.573 — 28/11/2026 — Ô Sao kê Kết quả giao dịch (theo Hội, biến động) (TK 2)
- **Nguồn:** anh 28/11 "riêng phần nào KQGD em lên KH làm luôn" → kế hoạch 3.573 → "Code và gộp".
- **js/99g `OKQ` — ô 📋 Kết quả giao dịch (trước nhóm Thông tin tổ, A4 ngang):** B1 Kết quả theo Hội đoàn thể nhận ủy thác (khuôn mục 1 + 6 giao ban): mỗi điểm GD (Hội + Cộng điểm) rồi Toàn xã (Hội + Cộng xã) — số tổ, số khách hàng còn dư nợ, doanh số cho vay / thu nợ tháng, tổng dư nợ, tỷ trọng, nợ quá hạn + tỷ lệ, nợ khoanh, hộ KHĐ, tiết kiệm · B2 Biến động so tháng trước theo Hội: khách hàng, dư nợ, tiền gửi, lãi tồn — kỳ này / tháng trước / ± (lãi tồn tăng tô đỏ). Chuyển hẳn vào ô: "Kết quả giao dịch tại điểm GD" (chi tiết từng tổ) và "Đối chiếu KQGD ↔ Mẫu 31".
- **Số liệu:** dùng lại `ttDuLieu` (js/22j — cùng cách đếm KQGD chi tiết), kỳ Mẫu 31 chốt tháng như nhóm Thông tin tổ; tháng trước = `KHO.nap(tháng trước)`. js/22h thêm `SK_TT_CAN` (báo cáo cắm rút cần nạp như Thông tin tổ).
- **Phép thử:** t422 (mới); t205, t314, t418 cập nhật; t276 chụp thêm 2 bảng (KQGD chi tiết, đối chiếu PDF không đổi kết quả).

## 3.572 — 28/11/2026 — Phân nhóm xử lý A/B/C món vay 3 tháng KHĐ (TK 2)
- **Nguồn:** danh sách việc anh duyệt 28/11, mục 7 (khuôn Phụ lục mục 3 "Nội dung họp giao ban": nhóm A mới phát sinh lãi tồn dưới 6 tháng lãi, nhóm C lãi tồn từ 12 tháng lãi trở lên, nhóm B còn lại).
- **js/99d:** bảng `khd_abc` trong ô KHĐ — mỗi món KHĐ (Mẫu 31 hiện tại, theo lọc Sao kê): Hội · Tổ trưởng · Khách hàng (đánh dấu mới) · Ấp · Chương trình · Dư nợ · GD gần nhất · Lãi tồn · Số tháng lãi · Nhóm; nhóm theo Điểm GD (đếm A/B/C từng điểm), tóm tắt đầu bảng. Số tháng lãi = lãi tồn / (dư nợ × lãi suất tháng theo Mẫu 31; lãi suất > 2 hiểu là %/năm). "Mới" = không có trong KHĐ tháng chốt trước (sổ theo dõi DBT). Thiếu lãi suất → nhóm "?".
- **Phép thử:** t419 thêm ý A/B/C; t314 (39 báo cáo); t276 chụp thêm khd_abc.

## 3.571 — 28/11/2026 — Ô Chỉ tiêu VB 180 + bỏ ô Nợ cần xử lý (TK 2)
- **Nguồn:** danh sách việc anh duyệt 28/11 (mục 5 dọn ô Nợ cần xử lý, mục 6 bảng đối chiếu toàn bộ chỉ tiêu VB 180) · "em cứ làm theo em thấy tốt nhất".
- **js/99f `CT180` — ô 🎯 Chỉ tiêu VB 180 (đầu Sao kê, A4 ngang 1 trang):** Toàn PGD › Xã › Điểm GD (mọi điểm có tổ) × 7 chỉ tiêu, mỗi chỉ tiêu Kết quả · Chỉ tiêu · ĐG (✓ / ✗ / trống = chưa đủ số liệu), cột Số chỉ tiêu đạt: tỷ lệ QH ≤ min(31/12, 0,08%) · KHĐ ≤ chỉ tiêu quý (−30%) · khoanh ≤ chỉ tiêu quý (−5%) · thu nợ gốc đến hạn ≥ 99% (ước tính) · tổ TB/Yếu = 0 và điểm CL tổ bình quân ≥ 93 (CLT02 tháng, kỳ Sao kê) · tổ viên còn dư nợ gửi TK 105 ≥ 10.000 đ ≥ 99%. Chưa có nguồn: điểm CL giao dịch xã, lãi tồn so đầu năm (ghi chú cuối bảng).
- **Dọn ô:** `cgn` (KU đã nhập máy chưa giải ngân) sang ô Phát sinh tháng; ô Nợ cần xử lý hết mục → bỏ (rút js/99e là về như cũ).
- **Ô sửa chỉ tiêu** (KHĐ %, PGD món; trần QH; khoanh %; thu nợ đến hạn %): chuyển sang hook `SK_BC.tuyChon` ở thanh công cụ báo cáo — khung xem là iframe nên ô nhập trong báo cáo không chạy, và không lọt vào bản in.
- **Sửa lỗi gọi vòng:** các lớp "nạp trước" bọc `skXem` (js/99b, 99c, 99e) giữ cờ tới khi xem xong (trước: cờ trả về ngay khi lời gọi trả promise → 2 lớp lồng nhau gọi nhau không dứt khi chọn bảng cần cả 2).
- js/99e dùng chung hàm định dạng + `hangTu` (dựng hàng Toàn PGD › Xã › Điểm) cho js/99f (kiem.py: không hàm trùng).
- **Phép thử:** t421 (mới); t419, t420, t314 cập nhật; t276 chụp lại (B1 3 ô bỏ khối ô nhập, thêm ct180).

## 3.570 — 28/11/2026 — Ô Sao kê KHĐ · Quá hạn · Khoanh + thu nợ đến hạn, đối chiếu chỉ tiêu VB 180 (TK 2)
- **Nguồn:** anh 28/11 "diễn biến món vay 3 tháng chưa vừa ý, cần đơn giản theo xã, điểm GD biến động từ đầu năm qua các tháng" · "mũi tên / màu biết tăng giảm, hiện tại so kỹ, rà VB 180 xem KH của tỉnh và đối chiếu" · "chia 1 ô như vậy là được" · "bỏ luôn bên nợ cần xử lý" · "tương tự em có ô Nợ quá hạn, nợ khoanh, nợ đến hạn" · "khuôn A4 ngang, các cột cơ bản đến chi tiết, cho vừa trang, tham khảo các báo cáo chuẩn hiện có" · "theo VB 180, em cứ làm theo em thấy tốt nhất" · "em gộp các bảng làm 1 lần và gộp".
- **Căn cứ chỉ tiêu (đã đọc trên Drive):** CV 180/NHCS-KHTD 10/02/2026 (Chi nhánh tỉnh — phụ lục chỉ tiêu theo PGD, mốc quý) + VB chỉ đạo UBND xã Truông Mít / phường Gia Lộc theo VB 180: KHĐ giảm ≥ 30%, tỷ lệ QH không tăng so đầu năm (≤ 0,08%), nợ khoanh giảm ≥ 5%, thu nợ gốc đến hạn ≥ 99%. Khuôn bảng theo "Nội dung họp giao ban" PGD (mục 4 KHĐ, đối chiếu chỉ tiêu KH 1166). Số chỉ tiêu riêng Gò Dầu trong phụ lục (bản quét) không đọc chắc → có ô nhập.
- **js/99d `OKHD` — ô 📉 Món vay 3 tháng KHĐ:** B1 Tổng quan đối chiếu chỉ tiêu (Toàn PGD › Xã › Điểm GD; 31/12 · tháng trước · hiện tại món / dư nợ / lãi tồn; ± ; chỉ tiêu năm + lộ trình quý chia đều; Đạt / Tiếp tục phấn đấu) · B2 Diễn biến từng tháng (▲ đỏ / ▼ xanh) · B3 So sánh tháng trước theo Hội / Tổ trưởng (khuôn mục 4 giao ban, tóm tắt món đã GD lại / mới phát sinh) · Sao kê KHĐ (chuyển hẳn từ ô Nợ cần xử lý) · B5 Món chậm nộp lãi có nguy cơ thành KHĐ 2 tháng tới (luật KHĐ 3.563 áp ngày tương lai, không tính QH / khoanh).
- **js/99e `ONO` — ô 🔴 Nợ quá hạn:** B1 (món, dư nợ QH, tỷ lệ / tổng dư nợ; chỉ tiêu = min(tỷ lệ 31/12, trần 0,08%)) · B2 · B3 · Sao kê QH + Nợ chuyển QH trong tháng (chuyển hẳn). **Ô 🟠 Nợ khoanh:** B1 (giảm ≥ 5%, lộ trình quý) · B2 · B3 · Món hết hạn khoanh 120 ngày tới · Sao kê khoanh (chuyển hẳn). **Ô Nợ đến hạn:** thêm đầu ô "Kết quả thu nợ đến hạn tháng trước" — ƯỚC TÍNH từ 2 Mẫu 31 chốt (món đến hạn cuối, đã thu / gia hạn / chuyển QH / chưa thu, tỷ lệ = đã thu / (đến hạn − gia hạn), chỉ tiêu ≥ 99%).
- **js/99c DBT:** bỏ báo cáo db_khd (3.567); bộ máy dùng chung: chỉ tiêu `khd`, `qh`, `kn`; sổ theo dõi BAN 3 (thêm lãi tồn, tên tổ trưởng, tổng dư nợ theo tổ); `DBT.dangKyBC` nạp trước các kỳ + Mẫu 31 hiện tại.
- Ô Nợ cần xử lý còn "KU đã nhập máy chưa giải ngân" (dời / bỏ ô ở bản sau theo danh sách đã duyệt). Ô sửa chỉ tiêu ở thanh công cụ báo cáo (không vào bản in): `D.cauHinh.khdCT / qhCT / knCT / dhCT`.
- **Phép thử:** t419 (viết lại cho ô KHĐ), t420 (mới: ô Quá hạn, Khoanh, thu nợ đến hạn); t314, t415 cập nhật; t276 chụp lại (bỏ db_khd, thêm bảng mới — báo cáo cũ không đổi). In A4 ngang: các bảng vừa trang, không cắt chữ.

## 3.569 — 27/11/2026 — In DS tổ: nhóm theo Hội, STT theo Hội, thêm SĐT tổ trưởng + tổ phó (TK 2)
- **Nguồn:** anh 27/11 (ảnh bản in DS tổ) "bỏ cột Hội, nhóm theo dòng, có số thứ tự nhìn là biết Hội bao nhiêu tổ, xã điểm bao nhiêu tổ, thêm tên tổ phó, số ĐT tổ trưởng" · chọn "STT theo Hội nhưng có tổng của điểm và xã" · "bỏ cột 10C đi không cần, em code và gộp".
- **js/58b `TCIN`:** `dl` nhóm Xã → Điểm GD → Hội (HND → HPN → HCCB → ĐTN; trong Hội giữ thứ tự bảng đang sắp), cộng Hội / điểm / xã / tổng có số tổ từng Hội. `html`: 8 cột STT · Tổ trưởng · SĐT tổ trưởng · Tổ phó · Mã tổ · Ấp / Khu phố · TV · Có DN (chữ 10 pt, A4 dọc); dòng nhóm XÃ (khi xã nhiều điểm hoặc in nhiều xã) / Điểm GD / Hội ghi số tổ; STT đánh lại từ 1 mỗi Hội; Cộng điểm, Cộng xã, TỔNG CỘNG "n tổ (HND a · HPN b · …)". SĐT = `t.sdt`, tổ phó = `t.pho` (như Tra cứu KH; trống = chưa có). Bỏ `html10` (cột 10C mới khỏi bản in — cột 10C trên màn hình Tra cứu giữ nguyên).
- **Phép thử:** t386 (8 cột, nhóm Hội đếm đúng, STT theo Hội, chia Hội ở dòng cộng, in SĐT + tổ phó); t417 (bản in không còn cột 10C).

## 3.568 — 27/11/2026 — Sửa cột 10C mới bị ẩn ở Tra cứu KH + cân đối cột bảng tổ (TK 2)
- **Nguồn:** anh 27/11 (ảnh bảng tổ Tra cứu KH) "anh nạp rồi mà vẫn không thấy cột, em 1 độ rộng cho phần đó" · "cân đối lại các cột đã có".
- **Lỗi (3.565):** bảng tổ `table-layout:fixed`, CSS chỉ chia độ rộng 7 cột (đến CCCD) → cột thứ 8 "10C mới" rộng 0 px (có trong bảng nhưng không thấy); CCCD cũng bị cắt còn "Thi…". Phép thử t417 chỉ kiểm cột có trong bảng, không đo độ rộng → lọt.
- **Sửa:** js/58 thêm lớp `co10c` khi có cả CCCD + 10C mới; css/app.css chia 8 cột: Tổ trưởng 24 · Mã tổ 14 · TV 7 · Có DN 7 · Ấp 14 · Hội 9 · CCCD 11 · 10C mới 14 (%); ô 10C mới xuống dòng khi "(n bản)". Đo ở 1536 / 1366 / 1100 px: không cột nào cắt chữ. Bảng chưa nạp DS 10C (7 cột) giữ như cũ.
- **Phép thử:** t417 thêm ý đo độ rộng (mỗi cột ≥ 28 px, 10C mới ≥ 50 px, không cắt chữ, không tràn khung) — chạy trên bản cũ ra ✗ (10C mới 0 px), bản mới ✓.

## 3.567 — 25/11/2026 — Diễn biến món vay 3 tháng KHĐ theo tháng (TK 2)
- **Nguồn:** anh 25/11 "tạo 1 báo cáo theo dõi món vay 3 tháng KHĐ theo xã, điểm giao dịch, hội đoàn thể diễn biến theo từng tháng, đầu năm, riêng hiện tại lấy dữ liệu ngày gần nhất" · "đồng ý, coi như đây là 1 chức năng quan trọng có thể theo dõi nhiều sau này" (đồng ý: mỗi ô số món + dư nợ, có cột Mới / Thoát) · "code và gộp".
- **Gói mới js/99c (`DBT`, cắm rút) — bộ máy diễn biến theo tháng dùng chung:** chỉ tiêu khai trong `DBT.CHI` (k · tên · `lay(B)` → món); bản này chỉ tiêu `khd` = KHĐ TỰ TÍNH từ Mẫu 31 từng kỳ (luật 3.563, không dùng file mẫu 14). Thêm chỉ tiêu sau (QH, khoanh…) = thêm 1 dòng.
- **Báo cáo `db_khd` (Sao kê › Nợ cần xử lý, ngay sau sao kê KHĐ):** cột Đầu năm (Mẫu 31 chốt 12 năm trước) · T1 … các tháng trước tháng hiện tại · Hiện tại (Mẫu 31 mới nhất trong năm — ngày gần nhất) · Tăng/giảm so đầu năm · Mới KHĐ / Thoát KHĐ (hiện tại so tháng chốt liền trước, theo số KU trên toàn kỳ). Mỗi kỳ: số món + dư nợ (màn hình triệu đồng, Excel đồng). Hàng: Tổng · Xã · Điểm GD · Hội (HND, HPN, HCCB, ĐTN, Vay trực tiếp) theo tổ CỦA KỲ ĐÓ; theo lọc Xã / Điểm / Hội / Tổ của Sao kê. Tháng chưa nạp Mẫu 31 → "—".
- **Sổ theo dõi trên máy:** mỗi kỳ tính 1 lần → tóm tắt nhỏ (số KU, dư nợ, tổ) lưu IndexedDB khóa `dbt|khd|<kỳ>|<mã băm Mẫu 31>` — mở lại không dựng lại Mẫu 31; thay Mẫu 31 → tự tính lại kỳ đó. Lần đầu hiện "Diễn biến KHĐ: đọc kỳ x/n".
- **Phép thử:** t419 (mới); t314 (26 báo cáo), t276 chụp thêm db_khd.

## 3.566 — 24/11/2026 — Nạp PDF hệ thống (KQGD, CLT02) + hộp đến + đối chiếu KQGD (TK 2)
- **Nguồn:** anh 22–24/11 "thêm 1 chỗ nạp các file KQGD … chấm điểm CLT … tự đọc PDF và nhận diện chính xác" · "PDF này xuất từ hệ thống" · "TM KQGD anh hay chép coi như nguồn chưa xử lý, khi xử lý rồi thì đưa vào kho" · "tạm chưa dời, chỉ chép thêm vào kho" · "code và gộp".
- **Gói mới js/99b (`KQPDF`, cắm rút):** đọc lớp chữ + tọa độ PDF (pdf.js, không OCR). KQGD: số vào cột theo mép phải (tọa độ của script giao ban kqgd.py / kqgd13.py), mẫu 13/GDX nghìn → đồng, mẫu cũ đồng; dòng Hội / tổ / CT / Cộng / Tổng cộng; ngày "Ngày giao dịch" (13/GDX ghi tháng/ngày/năm); loại động `kqgd_<mã điểm app>` (ghép tên điểm với Mẫu 31 / File Tổ trưởng), tên chuẩn `KQGD_<mã điểm>_<ngày>.pdf`; tự kiểm cộng tổ = dòng Hội. CLT02 PDF: dựng lại bảng theo dòng đánh số cột 1…16 → dùng nguyên bộ đọc CLT02 Excel (js/95).
- **Chạy thử file THẬT (chỉ đếm, không đưa vào repo):** 3 KQGD (2 mẫu 13/GDX, 1 mẫu cũ) cộng tổ = dòng Hội mọi Hội, Cộng = tổng Hội; 2 CLT02 (tháng 30 tổ, định kỳ 48 tổ) số Tốt/Khá/TB/Yếu từng Hội khớp dòng Hội, điểm = tổng 5 tiêu chí. Xử lý 3 tật file thật: chữ có dấu tách mảnh, tên dài căn giữa ô (trên + dưới dòng STT), mẫu cũ in 2 hàng so le.
- **📥 Lấy từ hộp đến (menu ⋯ của Nạp & KT — đặt trong menu để thanh công cụ giữ 1 hàng, luật 3.524):** Google Picker (quyền `drive.file` như cũ) chọn nhiều file → tải (GET) → xem trước như Nạp file → ghi bản tên chuẩn vào kho. KHÔNG dời / xóa file gốc. Nhớ thư mục lần trước (`D.cauHinh.hopDenId`, sổ cấu hình). File đã nạp nhận ra theo mã băm.
- **Sao kê › Thông tin tổ: Đối chiếu KQGD ↔ Mẫu 31 (`kqgd31`):** mỗi điểm lấy KQGD đúng ngày Mẫu 31 (không có thì phiên gần nhất trước, ghi rõ khác ngày); từng Hội + từng tổ: dư nợ, QH, khoanh, lãi tồn (KQGD / Mẫu 31 / chênh), tiền gửi theo Hội; ô lệch ≥ 1.000 đ tô đỏ. KQGD chỉ để đối chiếu (PHOI_HOP_CHUNG mục 3).
- **Móc nhỏ:** js/22k nhận .pdf + nút hộp đến khi có gói; js/17b sổ cài đặt `hopDenId`.
- **Phép thử:** t418 (mới) — PDF giả dựng bằng pdf-lib đúng tọa độ mẫu thật + các tật file thật.

## 3.565 — 25/11/2026 — 10C mới của tổ ở Tra cứu KH (TK 2)
- **Nguồn:** anh 24/11 "liên kết bên giao ban cập nhật phần mẫu 10C mới scan kế bên cột CCCD trong tab Tra cứu KH" (ảnh: bảng tổ) · "1 tổ có thể lưu nhiều bản 10C mới để lựa chọn khi dùng" · "code và gộp".
- **Gói mới js/99 (`M10C`, cắm rút):** loại nạp `ds10c` (Ⓓ, mã chuẩn `DS10C`) — nhận theo nội dung (cột Mã tổ + "10C mới đã scan"), ngày = dòng "Cập nhật: dd/mm/yyyy" ở sheet Tổng hợp (bọc `slPhanTich`, chỉ loại này). Dùng BẢN MỚI NHẤT đã nạp (`KHO.docBang`), ghép MÃ TỔ 7 số, cột "File 10C mới" nhiều file cách ";" → nhiều bản.
- **Tra cứu KH › bảng tổ (js/58):** cột "10C mới" sau CCCD (chỉ khi đã nạp DS 10C): Đã scan (n bản) / Thiếu, rê chuột thấy tên file + sắp xếp QĐ 70, lọc cột (js/77), dòng Cộng = đã scan / tổng; bấm ô → 1 bản mở thẳng, nhiều bản → hộp chọn từng bản (link tìm đúng tên file trên Drive, tab mới; không thêm quyền Drive); bấm ô không chọn dòng tổ.
- **🖨 In DS tổ (js/58b):** `TCIN.html10` thêm cột 10C mới + tổng khi đã nạp; chưa nạp → bản in như cũ.
- **Ma trận món chuẩn (js/98):** trường `mc_10c` "10C mới (tổ)" (🧩 Báo cáo của tôi 3 kiểu gộp). docs/TU_DIEN_TRUONG.md, FILE_XUAT_HANG_THANG.md (mã DS10C).
- Phép thử mới t417 (8 ý, file DS 10C giả đúng khuôn 2 sheet); t416 (12 / 4 cột khi có js/99); t276 chụp lại Bảng món chuẩn.

## 3.564 — 24/11/2026 — Ma trận món chuẩn (TK 2)
- **Nguồn:** anh 22/11 "luôn tạo ra 1 ma trận dữ liệu đa chiều lấy Mẫu 31 làm chuẩn, dữ liệu nào Mẫu 31 không có thì thu thập từ các mẫu khác để khi cần có thể có báo cáo được đầy đủ nhất"; anh 24/11 "gộp và tiếp".
- **Gói mới js/98 (`MCH`, cắm rút):** `MCH.TRUONG` — từ điển 11 trường bổ sung (mã · tên · nguồn · khóa ghép · kiểu gộp · cách lấy): chuyển QH trong tháng, ngày chuyển QH, ngày ĐH theo GDXA, KHĐ ≥ 3 tháng (tự tính), hết hạn / hiệu lực / nguyên nhân khoanh, tiền gửi 105 khách (cộng các sổ, mỗi sổ 1 lần — QT-C-01), ngày GDXA điểm, CLT02 tháng / định kỳ của tổ. Đọc qua cửa kho chuẩn (`kcKU` / `kcKH` / `kcGoc`), không sửa số Mẫu 31.
- **🧩 Báo cáo của tôi (js/63):** thêm các trường vào danh mục cột 3 kiểu gộp (món 11 · khách · tổ 3); bọc `btDong` để điền — rút js/98 thì 🧩 chạy như cũ.
- **Sao kê › Khách hàng › Bảng món chuẩn (`mch`):** mỗi món 1 dòng; màn hình 200 dòng đầu, Excel đủ; dòng 2 Excel ghi nguồn từng cột; tiêu đề cột rê chuột thấy nguồn.
- **Tài liệu:** `docs/TU_DIEN_TRUONG.md` (thêm nguồn mới = thêm 1 dòng `MCH.TRUONG` + 1 dòng bảng).
- Phép thử mới t416 (7 ý); t314 (24 báo cáo); t276 chụp thêm báo cáo mới (báo cáo cũ không đổi).

## 3.563 — 24/11/2026 — QH · khoanh · KHĐ tính từ Mẫu 31 + Nợ chuyển QH trong tháng (TK 2)
- **Nguồn:** anh 22/11 "các loại sao kê nợ quá hạn, nợ khoanh, món vay 3 tháng KHĐ em phải tính được từ Mẫu 31, còn các file … chỉ để tham khảo đối chiếu" + "làm thêm chức năng nợ quá hạn đã chuyển trong tháng, ngày chuyển" (đồng ý 4 điểm); đúng PHOI_HOP_CHUNG mục 3 (Mẫu 31 = nguồn tính duy nhất).
- **js/22:** `slNoTinh` (mỗi món 1 dòng Mẫu 31 + `ncqh` = Ngày CNQH gần nhất; khoanh lấy `nhl` / `nn` từ file Nợ khoanh nếu có) · `slNoGan` (B.nqh / B.nk / B.khd + B.tinh, gọi cuối `slBo0` khi có Mẫu 31) · `slDsNo(B, L)` (danh sách dùng chung; không có Mẫu 31 → file riêng như cũ) · `slKHD` ưu tiên số tự tính; `slKHDTinh` thêm hạn (dhg / dhgh / dhgd).
- **Đổi chỗ đọc:** Sao kê QH / khoanh / KHĐ (js/76 — bỏ "Chưa nạp file", ghi "tính từ Mẫu 31" + dòng đối chiếu file `skNoGhi`), tab Tổ › Nợ cần xử lý (js/22h), Thông tin tổ chia điểm (js/22j), Đăng ký báo cáo nợ cần xử lý (js/62). Tra cứu / File đối chiếu giao ban / KTGS đọc B.nqh / B.nk / B.khd → tự theo.
- **Kiểm tra (js/22i):** thêm 2 mục "Nợ quá hạn / Nợ khoanh tính từ Mẫu 31 ↔ file" — từng món: chỉ có trong file · Mẫu 31 có file không · lệch số tiền · lệch ngày.
- **Gói mới js/97 (`CQH`):** Sao kê "Nợ chuyển quá hạn trong tháng" — món "Chuyển QH trong tháng" > 0 (cả món đã thu hết), ngày chuyển, số ngày QH, dư nợ QH còn, ghi chú, cột Nguyên nhân trống; "Mới" = chuyển sau ngày Mẫu 31 nạp liền trước trong tháng (tô nền); tóm tắt Xã › Hội.
- **Ghi nhận:** File đối chiếu giao ban giờ dùng KHĐ / ngày CNQH từ Mẫu 31 → 🧪 Kiểm mốc vàng có thể báo lệch đúng các món file ≠ tự tính (đây cũng là câu trả lời "kiểm khả năng tự tính").
- Phép thử mới t415 (7 ý); t276 chụp lại (so từng báo cáo: chỉ đổi đúng phần nguồn), t314 (23 báo cáo).
- **Dữ liệu giả (tests/taogia.py):** Mẫu 31 giả nay ghi "Ngày giao dịch gần nhất" 07/05/2026 cho đúng các món có trong file KHĐ giả (trước để 19/06 mọi món → tự tính ra 0 món KHĐ, t259 / t377 trượt). Không thêm lần gọi ngẫu nhiên — dữ liệu giả khác giữ nguyên. KHĐ tự tính 3 món / file 5 món (2 món bị loại theo luật hệ thống) — mục đối chiếu báo đúng.

## 3.562 — 22/11/2026 — Chuẩn hóa nút: danh mục, KTGS, hộp thoại chung, Hôm nay (TK 2)
- **Nguồn:** anh 22/11 "tiếp và gộp" (tiếp chuyển onclick 3–4 file / bản).
- **js/19** (11): bộ sửa danh mục + ⚙ mẫu báo cáo → `f19.*`. **js/22b** (10): bảng ngành, 2 mặt, 🏛 Khai báo → `f22b.*`; `ktInNutXem` nhận HÀM (giữ ở `KT_IN_XEM` theo số, nút `f22b.xem`) — 6 nơi gọi đổi chuỗi → hàm (js/22c, 22d, 22e ×2, 56, 80).
- **js/06** (12): hộp hỏi Đồng ý (`f06.hoiOK`), chip gọn, ✕ tag, tag gợi ý, ô số hiệu, loại, 📂, Hôm nay, ❓ / ✨ ở Cài đặt → `f06.*`; liên kết biểu mẫu kèm dùng `f10.chon`. Còn 1: nút "Có gì mới" (lệnh do tools/bump.py ghi).
- **js/04b3** (11): kiểu chữ sổ, ✓ việc lịch, ô dòng sổ, Thêm / Xóa dòng, Dời, tính ngày → `f04b3.*`; "Cần xử lý": `fn` nay là HÀM, chip / thẻ gọi qua `HN_VIEC` (`f04b3.viec`).
- Không đổi (có lý do): js/27 (lõi bản mini — chép bằng Function.toString ra file HTML riêng, không có bộ lệnh chung), js/26 (chip GDX truyền chuỗi lệnh khắp file — bản riêng).
- Thước đo onclick 322 → 278. Phép thử mới t414 (7 ý).

## 3.561 — 22/11/2026 — Chuẩn hóa nút: khung tab, Biểu mẫu, cây địa bàn, khung xem PDF (TK 2)
- **Nguồn:** đề xuất sau 3.560 (3 mục); anh 22/11 "code và gộp".
- **6 chỗ bấm động** (js/10 + 11): `+ Thêm` → `f11.them` gọi `TL_OPT[tab].hamThem` (5 nơi gọi đổi chuỗi lệnh → hàm: js/04c ×2, 04e, 09, 12); chip / menu kiểu xem → `f11.kieuXem` (hamXem vẫn là TÊN hàm); chip lọc → `f11.datLoc` (bỏ tham số `ham` không nơi nào truyền); Khác › Drive → `f10.khacDK`, Quét rác Sửa → `f10.suaQD` (chỉ gọi hàm trong danh sách `F10_KHAC` / `F10_SUA`, không eval).
- **js/09** (11): dòng biểu mẫu dùng chung `f10.chon`; W / G / 🖨 / ☐ / Bỏ chọn / bộ mẫu → `f09.*`. **js/18** (13): cây địa bàn → `f18.*` (`data-a1` = "ix,iz,ia", `f18So`). **js/05** (16): thanh khung xem PDF, ô số trang (`data-su=change`), OCR trang ảnh, hộp chép chữ, hộp file trùng → `f05.*` (`f05So`).
- Thước đo onclick 368 → 322. Không đổi: 🗑 Xóa / 📋 Chép (js/06b), cửa sổ nổi HSSV (js/04b, PiP). Phép thử mới t413 (9 ý).
- **t270 sửa cho bền (không do bản này):** bộ đo tốc độ bỏ bước < 30 ms → máy GitHub nắn ảnh giả nhanh hơn → thiếu dòng "nắn phối cảnh". Nay kiểm 5 bước đều được bọc đo + bước trọn có số.

## 3.560 — 22/11/2026 — Chuẩn hóa danh sách văn bản js/10 + 11 (TK 2)
- **Nguồn:** kế hoạch chuẩn hóa (đề xuất 3.557); anh 22/11 "code và gộp".
- 13 onclick viết thẳng → `data-lenh` (QUY_CHUAN mục 10): dòng văn bản `f10.chon`, ⚠ trùng `f10.gopTrung`, 🔗 `f10.diToi`, 📋 `f10.chep`, ✎ `f10.suaBM` / `f10.suaCho`, ⋯ `f10.menu`, thùng rác `f10.khoiPhuc` / `f10.khoiPhucChon`, nút thông báo `f10.baoHT`; ⭐ `f11.sao`, dòng bảng `f11.moDong`, ✎ khách `f11.themKhach`. Bộ nghe GD chỉ chạy lệnh phần tử trong cùng → nút trên dòng không chọn dòng (như stopPropagation cũ).
- Bộ chọn dòng (`dongVBChon`, js/05 di chuột tải trước) nhận cả dạng mới và dạng onclick còn ở Biểu mẫu (js/09).
- **Khác nhỏ (sửa luôn):** dạng bảng, bấm ô tích ✓ trước đây vừa tích vừa mở văn bản (onclick dòng chạy trước) → nay chỉ tích.
- Còn 6 onclick tên hàm / đoạn lệnh động (js/10 402, 450; js/11 161, 184, 218, 247) — cần đổi từ nơi gọi, để bản sau. Thước đo onclick −13. Phép thử mới t412 (6 ý).

## 3.559 — 22/11/2026 — Chuẩn hóa: tách dòng dài js/26 + mẫu in (TK 2)
- **Nguồn:** kế hoạch chuẩn hóa (đề xuất 3.557, anh 21/11 "làm C2 và kết hợp chuẩn hóa theo kế hoạch" · "tiếp tục").
- `tools/tach_dong.py` (xuống dòng chỉ sau `+` / `,` ngoài chuỗi; so không khoảng trắng + `node --check`): js/26 21 → 10 dòng > 400; js/mau/01td, 01uq, 03td, 07b, 10b, 10d → 0; 01gqvl, 01tgtv, 10a, 11, 11cu giảm. Thước đo `kiem.py` dòng > 400: −42. Phần còn lại là chuỗi mẫu liền khối — để nguyên.
- Không đổi chức năng, không đổi nội dung mẫu in (hồi quy theo đổi gồm các phép thử mẫu in).

## 3.558 — 21/11/2026 — C2 Phiếu chuẩn bị phiên GD + chuẩn hóa (TK 2)
- **Nguồn:** `docs/DANH_GIA_CHUYEN_GIA_1511.md` nhóm C (C2); anh 21/11 "làm C2 và kết hợp chuẩn hóa theo kế hoạch" · "code và gộp".
- **Gói mới `js/96-phieu-phien.js` (`PPH`, cắm rút):** báo cáo Sao kê `pph` (nhóm Nợ đến hạn, A4 dọc), mỗi điểm GD trong phạm vi 1 trang: I tóm tắt (tổ, hộ, dư nợ, QH, khoanh, lãi tồn) · II–III **gọi lại `skBCDH`** (nhóm ① ② ③ QT-C-12, Còn GH QT-C-20) chỉ món của tổ thuộc điểm, từ ngày sau ngày số liệu đến **phiên kế tiếp** (ngày GDXA của điểm) → khớp Sao kê nợ đến hạn · IV tổ cần chú ý: món lãi tồn ≥ 3 tháng (QT-C-23, HSN.thangLai) · CLT02 TB / Yếu (js/95) · tổ viên đề xuất cho ra (tvChuan) · dòng ghi chú + ký CBTD. Không đổi khoảng ngày anh đang chọn.
- **Chuẩn hóa (đề xuất 3.557):** công cụ mới `tools/tach_dong.py` (xuống dòng chỉ sau `+` / `,` ngoài chuỗi, so không khoảng trắng + `node --check`) → dòng > 400 ở js/22c 13 → 4, js/22d 17 → 4; bỏ hàm chết `scanCopyAnh` (không nút gọi từ 3.224; t151 bỏ ý đó).
- Phép thử mới t410 (5 ý — khớp sao kê gốc với 3 món đến hạn giả).

## 3.557 — 20/11/2026 — Rà soát chuẩn hóa code cho gọn (không đổi chức năng)
- **Nguồn:** anh 20/11 "tiếp tục rà soát chuẩn hóa code cho gọn" → duyệt kế hoạch 4 việc, "code 1 lần theo em đề xuất" (không gộp lớp bọc Scan — giữ cắm rút).
- **① Hàm bị thay hẳn:** thước đo mới `thay_han` trong `tests/kiem.py` (mốc 0) — `function x(){…}` mà file sau gán `x = function…` không giữ bản cũ → thân cũ là mã chết (`kiem.py` cũ không bắt được). Xóa 17 thân cũ: js/08 `tenTheCCCD`, `duongTheCCCD`, `duongScan`, `tenScanDrive`; js/12 `batDauScan`, `scanXongHop`, `scanLuuMay`, `scanGui`, `scanLuuTu`; js/12b `quetNhanh`, `moThuMucKA`, `moKyAnh`, `dayKAMot`; js/12d `ghiLuuTam`; js/35 `scanLuuApp`; js/41 `sxAnhDoc`, `sxAnhTuCCCD` + `duongDongHTML` (js/10, chỉ hàm chết gọi). Bản thay (js/35, 41, 43, 46, 51) giữ nguyên.
- **② Bộ đọc PDF chung `PDFA`** (js/03): `PDFA.mo(Blob | ArrayBuffer)`, `PDFA.ve(trang, {rong | canh, toiDa, xoay})`, `PDFA.veTrang(tài liệu, số, o)` — thay 12 chỗ viết lặp ở js/03 (`docChuPDF`), 05 (`moPDFNho`, `ocrTrang`), 10 (`kiemMotFileQD`), 12 (`moPDFNguon`, `anhTrangPDF`), 12b (`veTrangXP`), 12d, 43, 44 (`qcTrangPDF`), 81 (`scVeTrang`, `scPDFThe`, `sxCatTuPDF`), 81b. Giữ riêng khung xem PDF js/05 (vẽ theo độ nét màn hình).
- **③ Đ4 onclick → data-lenh:** js/04b (19 — phần HSSV hiện ở cửa sổ nổi 📌 giữ onclick: cửa sổ riêng không có bộ nghe GD), js/12 (21), js/06a (16), js/10 (9), js/11 (8) — thước đo onclick 458 → 381. Chỗ tìm nút theo `onclick` sửa theo: js/46 (`boChonHS`), js/81 (`quetThemHang`), t111, t221. Để nguyên có chủ ý: hàng danh sách văn bản js/10 + js/11 (nút con dùng chung ★ / ⋯ / ✎ chặn lan sự kiện — phải đổi cả cụm), nút trên thông báo nổi (`#bao` có bộ nghe riêng), khôi phục thùng rác (gọi `ve()` vùng riêng), lệnh tên động (`'+fn+'(…)`).
- **④ Đ7 dòng dài:** js/25, 25b, 25c 85 → 1 dòng > 400 ký tự (cả app 159 → 108): chỉ xuống dòng sau `+` / `,`, ghi chú cuối dòng lên dòng riêng, chuỗi dài tách `'…'+'…'` ở ngữ cảnh an toàn — kiểm bằng so dãy token trước / sau (gộp lại chuỗi) giống hệt → mẫu in không đổi chữ nào.
- Phép thử mới t411 (12 ý).

## 3.556 — 17/11/2026 — Bản photo CCCD / CCCD nhận file PDF
- **Nguồn:** anh 17/11 "scan cccd 2 mặt trên 1 tờ app chỉ đọc ảnh, ko đọc từ file pdf mà anh scan pdf" → duyệt "code mở pdf luôn" (cả 🪪 CCCD).
- **Nguyên nhân:** 🖼 Ảnh có sẵn mở hộp chọn file `image/*,.heic,.heif` (js/12 `chonNguon`) → PDF mờ, không chọn được; lối PDF chế độ Thẻ của js/81 (3.403) chỉ dò thẻ trên nền trắng, không qua bước tách tờ photo.
- **File mới `js/81b-scan-pdf-photo.js`** (gói `SCPP`, cắm rút): chế độ Thẻ + 🖼 Ảnh có sẵn → hộp chọn nhận thêm `.pdf`; chữ dưới nút "Ảnh hoặc PDF trong máy" (CCCD / Bản photo). Bản photo + PDF: mỗi trang (≤ 40) → 1 ảnh JPG nguyên tờ (~2480 điểm) rồi đi luồng tờ photo cũ (js/41 + js/51: dò 2 khung thẻ / chia đôi → nắn, 📠 Photo rõ, ghép mặt, đọc số). PDF hỏng / mật khẩu → báo tên, ảnh kèm vẫn xử lý. 🪪 CCCD + PDF giữ lối js/81. 📄 Tài liệu, Camera, ✍ Chữ ký không đổi.
- Phép thử mới t410 (10 ý).

## 3.555 — 16/11/2026 — Nút 🗑 trên tiêu đề cột ngày cũ (TK 2)
- **Nguồn:** anh 16/11 "nút xóa ngày cũ ở chỗ nào cho dễ thấy" → "ok vậy đi cho dễ nhìn".
- `slDsXoaNgay(giu, chiNgay)` (js/22k) gom danh sách bản thừa (bản theo ngày cũ + sao kê theo ngày cũ 3.554), lọc theo 1 ngày; `slXoaNgayCu(giu, chiNgay)`; tiêu đề cột ngày (không phải chốt tháng) có bản thừa → nút 🗑 `nkt.xoaCot` (hỏi xác nhận, vào 🗑 Thùng rác). Nút cũ trong ⋯ giữ nguyên.
- t409 thêm 1 ý.

## 3.554 — 16/11/2026 — Xóa sao kê theo ngày cũ (TK 2)
- **Nguồn:** anh 16/11 "ngày 25/10 đã xóa rồi vẫn hiện lại" → tra `meta.json` Drive: Mẫu 31 + DSTO 25/10 đã xóa (14/11); "2 file" còn lại là Sao kê TK 104 / 105 ngày 25/10 — nút "Xóa bản theo ngày cũ" (`slDsNgay`) bỏ qua loại lưu theo ngày nên không bao giờ xóa. Anh "code xóa dữ liệu cũ không phải cuối tháng và có sao kê mới".
- `slDsSkCu()` (js/22k): sao kê loại theo ngày (TK 104, TK 105, phân kỳ) có ngày **không phải cuối tháng** và đã có **bản mới hơn cùng loại** → vào danh sách `slXoaNgayCu` (vào 🗑, khôi phục được). Nút hiện cả khi chỉ còn sao kê cũ; nạp sao kê ngày mới → tự hỏi xóa bản cũ. Bản cuối tháng + bản mới nhất mỗi loại giữ nguyên.
- Phép thử mới t409 (3 ý).

## 3.553 — 15/11/2026 — Gỡ thẻ CSP của 3.551 (TK 2)
- **Nguồn:** hồi quy đủ 3.551 trượt 5 phép (t207 / t208 / t209 / t212 / t219 — thư viện `heic-to` đổi ảnh HEIC và phép thử cần `eval`, CSP chặn); anh gửi ảnh iPhone 21:46 (3.551, app cài ra MH chính): Hôm nay trắng + "Không lưu được — bộ nhớ trình duyệt đã đầy".
- Gỡ `<meta http-equiv="Content-Security-Policy">` khỏi `index.html` (chuỗi ghi lại ở `DANH_GIA_CHUYEN_GIA_1511.md` mục 4d để làm lại khi thử được Safari thật + cho `'unsafe-eval'`). **Giữ** dấu vân tay thư viện (`js/01`) + jsDelivr. t407 sửa theo (kiểm không còn thẻ CSP, vẫn kiểm dấu).
- Lưu ý iPhone: app cài ra màn hình chính (3.550) có **kho dữ liệu riêng, tách Safari** — mở lần đầu trống, cần nối Drive trong app đó.

## 3.552 — 15/11/2026 — F7 + F8 (đợt 2 còn lại, TK 2)
- **Nguồn:** `docs/DANH_GIA_CHUYEN_GIA_1511.md` mục 4c (đợt 2: F7, F8); anh 15/11 "gộp và tiếp".
- **F7:** `:focus-visible` viền 2px màu app (chỉ khi đi phím, bấm chuột không hiện; chỗ đã tự đặt `outline:none` giữ nguyên) + `accent-color` cho ô tích / chọn / thanh trượt.
- **F8:** `td.s`, `td.so`, `td.r`, `.tien` → `font-variant-numeric:tabular-nums` (số thẳng cột; trước chỉ 13 khối có).
- Phép thử mới t408 (3 ý).

## 3.551 — 15/11/2026 — Đợt 3 phần 2: E3 CSP + dấu vân tay thư viện (TK 2)
- **Nguồn:** `docs/DANH_GIA_CHUYEN_GIA_1511.md` mục 4b E3 / 4d; anh 15/11 "gộp và tiếp tục".
- **CSP** (`<meta http-equiv="Content-Security-Policy">` trong `index.html`): script chỉ từ app + jsDelivr + Google đăng nhập / API (`'unsafe-inline'` vì còn onclick viết thẳng; `'wasm-unsafe-eval'` cho Tesseract; `blob:` cho luồng nền); kết nối chỉ `*.googleapis.com`, `accounts.google.com`, jsDelivr; khung chỉ Google; `object-src 'none'`, `base-uri 'self'`. Ảnh `https:` (ảnh Drive).
- **Dấu vân tay thư viện** (`js/01` `TV_DAU` + `tvKiemDau`): tải mới thì băm SHA-384 so bảng — sai → không chạy, không cất. Thư viện chính (pdf.js, pdf-lib, SheetJS) chuyển **cdnjs → jsDelivr npm cùng bản** (byte đúng gói npm, đúng bản phép thử dùng; máy này không kiểm được byte cdnjs). Bản đã cất trong máy dùng tiếp.
- Phép thử mới t407 (5 ý — vi phạm CSP khi nạp Excel / đọc PDF / qua 8 tab, dấu đúng / sai, chặn nguồn lạ).

## 3.550 — 15/11/2026 — Đợt 3 phần 1: E6 cài như phần mềm · F5 dvh · F2 trang mẫu giao diện (TK 2)
- **Nguồn:** `docs/DANH_GIA_CHUYEN_GIA_1511.md` mục 4d (kế hoạch đợt 3 TK 2); anh 15/11 "code tiếp".
- **E6:** `manifest.webmanifest` (Tủ hồ sơ, standalone, start `index.html`) + `img/tuhoso-192.png` / `-512.png` / `-180.png` (chữ TH màu logo) + `<link rel=manifest|icon|apple-touch-icon>` + theme-color.
- **F5:** `css/app.css` 25 chỗ `100vh` → `var(--vh,100vh)`; `:root{--vh:100vh}` + `@supports(height:100dvh){--vh:100dvh}`. Máy tính không đổi (dvh = vh); điện thoại khung cao tính theo phần nhìn thấy.
- **F2:** `docs/mau-giao-dien.html` — 15 mảnh chuẩn (nút / hàng nút / ô ngày, số, tên, tìm / chip / nhãn – giá trị sinh từ `GD.*` thật + báo, bảng, hộp, khối gập) hiển thị bằng `css/app.css`; QUY_CHUAN mục 10 trỏ tới trang này.
- **Sửa nhỏ 3.546:** hộp 🧪 Kiểm mốc dùng lớp không có CSS (`bang-nho`, `hop-nut`) → `tc-to-tvb`, `hang-nut` (phát hiện khi lập trang mẫu).
- Phép thử mới t406 (7 ý).

## 3.549 — 15/11/2026 — C5 nạp CLT02 xếp loại tổ (TK 2)
- **Nguồn:** hộp thư TK 1 02/11 (chỗ nạp CLT02 — file mẫu 31/10); anh 15/11 "code cả 2 và gộp" · "CLT sẽ nạp theo xã và 2 loại tháng và định kỳ".
- **Gói mới `js/95-clt02.js` (`CLT`, cắm rút):** đọc "Mẫu số 02/CLT" (sheet `CLT02_VB3986`) theo NỘI DUNG — tên xã ở dòng "TẠI XÃ/PHƯỜNG …", loại theo dòng kỳ (Tháng MM/YYYY = tháng · Từ … đến … = định kỳ), ngày số liệu = ngày cuối kỳ; vị trí cột theo dòng đánh số 1…16; Hội (La Mã) → tổ: tên tổ trưởng, xếp loại Tốt / Khá / TB / Yếu (dấu x), tổng điểm, 5 tiêu chí (số có dấu phẩy); dừng ở Tổng cộng.
- **Mỗi xã × loại = 1 ô nạp** (loại động `cltT_<MÃ>` / `cltDK_<MÃ>`, MÃ = tên xã bỏ dấu viết liền, nhóm Ⓓ) — dùng lại trọn luồng nạp (lưu, thay → 🗑, Drive); tên chuẩn `CLT02T_<MÃ>_<ngày>` / `CLT02DK_<MÃ>_<ngày>` (TK 1 gợi ý mã xã Mẫu 31 — dùng tên xã để không phụ thuộc Mẫu 31). Ô hiện khi nạp file đầu của xã.
- **Ghép tổ app** theo xã + Hội + tên tổ trưởng (không dấu); không ghép được → cảnh báo lúc nạp (không đoán). Thẻ tổ thêm "CLT02 tháng: Tốt 81,42 · định kỳ: Khá …".
- Thử file thật Gia Lộc 31/10 (máy làm việc, không vào repo): tháng 31 tổ (Tốt 18 · Khá 9 · TB 3), định kỳ 31 tổ (Tốt 23 · Khá 7) — khớp dòng Tổng cộng. Chưa: PDF tháng cũ, đưa vào văn bản (việc Giao ban).
- Phép thử mới t405 (8 ý, file CLT02 giả dựng từ tổ giả).

## 3.548 — 15/11/2026 — Đợt 2 đánh giá: máy thật ↔ AI (A2 · A3) + khóa tab (E1) + lưu bền (E2) (TK 2)
- **Nguồn:** `docs/DANH_GIA_CHUYEN_GIA_1511.md` A2, A3 (anh ✓), mục 4c E1, E2; anh 15/11 "code cả 2 và gộp".
- **Gói mới `js/94-may-that.js` (`MTH`, cắm rút):** A2 — "Có gì mới" thêm khối Kết quả thử: mỗi việc ✓ Đạt / ✗ Chưa (+ ghi chú), lưu `localStorage tuhoso_thu_may` theo bản (giữ 10 bản). A3 — nhật ký lỗi js/67 (50 gần nhất) đẩy Drive, che dãy ≥ 6 chữ số + email. A4 thêm — bản + lúc mở + trình duyệt từng máy. Cả 3 vào **1 file** `<thư mục app>/_Hệ thống/may_that.json` `{may:{<mã máy>:{ban, luc, ua, thu, loi}}}` — đọc → thay mục máy mình → ghi (2 máy không đè nhau); đẩy 20 s sau mở, 3 s sau bấm thử, 60 s sau lỗi mới.
- **E1:** BroadcastChannel `tuhoso-tab` — tab mở sau thấy tab chính → chỉ xem (bọc `luuNgay` không ghi), dải ⛔ + "Dùng tab này" (đổi vai); 2 tab mở cùng lúc → mã nhỏ làm chính. Trình duyệt tự động (phép thử) không khóa trừ khi cờ `tuhoso_e1_thu`. **E2:** mở app +3 s tự `navigator.storage.persist()` nếu chưa.
- Phép thử mới t404 (9 ý — Drive giả 2 máy, 2 tab qua http).

## 3.547 — 15/11/2026 — Nạp & KT báo gọn (TK 2)
- **Nguồn:** anh 15/11 "các phần đối chiếu, kiểm tra nay đã chuẩn dần nên không cần ghi quá chi tiết ra chỗ nạp và kiểm tra" · "có thể báo nhưng đơn giản lại" · "code gọn nạp và gộp".
- **Kết quả kiểm tra (js/22k):** mục so 2 file chỉ hiện 1 lần ở file đứng trước — bỏ dòng "↗ xem ở …" lặp; file không còn mục riêng thì không hiện; bỏ dòng "Ghi nhận chênh lệch…" (vào chữ rê chuột dòng Đã kiểm); "Chưa kiểm" 1 dòng (giải thích rê chuột). Bảng số đối chiếu (`slDCHTML`) gập trong `<details>`, có ô lệch thì tự mở; chú giải màu vào chữ rê chuột.
- **Khối 🏦 Tổ trưởng (`tkKhoiHTML`, js/28 — Nạp & KT + ⚙ Khai báo chung):** 1 dòng trạng thái (Danh sách tổ · Sao kê TK 104 · 105 · Mẫu 01/TV), 2 dòng chữ xám vào chữ rê chuột ở tiêu đề ⓘ. 4 nút giữ nguyên.
- Không bỏ chức năng, không đổi cách kiểm. t160 sửa theo (không còn dòng ↗ lặp).

## 3.546 — 15/11/2026 — A1 🧪 Kiểm mốc vàng + B4 kiểm tự động PR (TK 2)
- **Nguồn:** `docs/DANH_GIA_CHUYEN_GIA_1511.md` đợt 1; anh 15/11 "code cả 2 và gộp"; anh 15/11 "đối chiếu, kiểm tra đã chuẩn dần nên không cần ghi quá chi tiết ở Nạp & KT — có thể báo nhưng đơn giản lại".
- **A1 — gói mới `js/93-moc-vang.js` (`MVG`, cắm rút):** nút 🧪 Kiểm mốc cạnh 📤 File đối chiếu. Đáp án = file đối chiếu đã khớp giao ban, để trên Drive của anh `<thư mục app>/Mốc vàng/VANG_DOI_CHIEU_APP_<ngày>.csv` + `VANG_DOI_CHIEU_MON_APP_<ngày>.csv` (không vào repo); chưa nối Drive → chọn file trên máy. Tính lại File 1 + File 2 đúng ngày mốc từ kho (`slDCGBTinh` / `slDCCsv` / `slDCMonCsv`) → so từng ô (khóa tổ `khoa`, món `so_ku`; bỏ dòng `#`) → 1 dòng / mốc ✅ khớp / ❌ N chỗ lệch, chi tiết gập. Chỉ đọc.
- **B4 — `.github/workflows/kiem-pr.yml` + `tools/kiem_pr.sh`:** mỗi PR vào main: `kiem.py` (cú pháp, trùng tên, thước đo trong mốc) + phép thử chọn theo mốc hồi quy **của main** (không tin mốc PR tự ghi), chia 4 phần song song, trượt chạy lại 1 lần, log phép trượt tải về được. Dữ liệu giả `taogia.py`; thư viện thử đệm.
- Phép thử mới t403 (6 ý).

## 3.545 — 15/11/2026 — A4: biết máy chạy bản nào + nhắc cập nhật (TK 2)
- **Nguồn:** `docs/DANH_GIA_CHUYEN_GIA_1511.md` ý A4 (sự cố 15/11: laptop còn 3.519 khi main 3.542 → file đối chiếu 30/09 phải xuất lại). Anh 15/11 "code A4 và gộp".
- **Gói mới `js/92-ban-moi.js` (không gian tên `BMN`, cắm rút):** hỏi máy chủ `js/02-nen.js?kiem_ban=1` (không đệm) lúc mở app +5 s, 30 phút / lần, khi quay lại tab sau ≥ 10 phút → bản mới hơn `APP_BAN` thì dải `#dai-ban` trên cùng + ⟳ Cập nhật ngay (làm mới đệm trang gốc + bộ đệm không mạng rồi tải lại) / Để sau (ẩn trong phiên). Bọc `slDCXuat`: kiểm lại ngay trước khi xuất — bản cũ → không xuất; không hỏi được (mất mạng) → xuất như cũ. Mở bằng file:// → không hỏi. Không gửi gì đi đâu.
- Chưa làm (ngoài phạm vi): ghi bản từng máy vào Drive (đi cùng A2), chặn bộ số chuẩn CSV (chỉ dùng trong app).
- Phép thử mới t402 (10 ý, máy chủ tĩnh tại chỗ).

## 3.544 — 15/11/2026 — Ngày chuyển QH: thêm "Ngày CNQH gần nhất" Mẫu 31 (TK 2)
- **Nguồn:** TK 1 hộp thư 15/11 (PR #565, gộp vào nhánh TK 2 — có xung đột hộp thư với main): so 3.542 ↔ GB 1.12 — File 1 307/307 tổ khớp; 3 món ngày chuyển QH app sai (đã sửa 3.543); nhờ ưu tiên "Ngày CNQH gần nhất" khi có. Anh "gộp và code".
- **Sửa (`slDCNgayCQH`, js/22k):** ngày chuyển QH = Sao kê nợ quá hạn → Mẫu 31 "Ngày CNQH gần nhất" (`c_ngay_cnqh_gan_nhat`, đọc dd/mm/yyyy hoặc số Excel qua `tdnNgay`) → QT-C-12. Mốc cuối tháng không đổi (có sao kê); kỳ giữa tháng nay có ngày hệ thống.
- t325 +1 ý.

## 3.543 — 15/11/2026 — File 2: ngày theo file hệ thống (TK 2)
- **Nguồn:** TK 2 tự so File 2 mốc 31/10 (TK 1 hết hạn mức): App 3.542 = GB 687 món, cùng KU, tiền / nhóm / số tháng lãi khớp; lệch ngày hết khoanh 30 món (GB trống) + ngày chuyển QH 3 món. Anh chốt 15/11 "ngày khoanh và hết hạn khoanh, ngày chuyển nợ quá hạn nếu có thống nhất 2 bên".
- **Sửa (`slDCMonTinh`, js/22k):** `ngay_chuyen_qh` = "Ngày chuyển quá hạn" Sao kê nợ quá hạn (không có → QT-C-12); thêm **cột 20 `ngay_khoanh`** (ngày hiệu lực khoanh, Sao kê nợ khoanh) ở cuối — script đọc 19 cột vẫn chạy. Khuôn mục 3 ghi; hộp thư nhờ GB làm theo.
- t325 +1 ý.

## 3.542 — 15/11/2026 — Điện thoại Đ2 (tiếp): nhóm chip KTGS / Tổ TK&VV 1 dòng (TK 2)
- **Nguồn:** anh 15/11 "gộp và tiếp" — làm nốt Đ2 mục 4.
- **Chỉ ≤ 600 px** (`css/dt-may.css`): `.kt-to-nhom` (Món / Kiểu / Số hộ) và `.to-nhom` (Khách / Cần xử lý) mỗi nhóm 1 dòng cuộn ngang có quán tính, bắt dính từng chip (trước xuống 2–4 dòng). KTGS lên cao ~90 px, Tổ TK&VV ~130 px.
- t401 +1 ý.

## 3.541 — 15/11/2026 — Điện thoại Đ2: vuốt kiểu iPhone + gọn các màn còn lại (TK 2)
- **Nguồn:** anh 15/11 "tinh chỉnh cho màn iPhone, tận dụng khả năng vuốt mượt của iP" (duyệt Đ2 mục 1–4 TK 2 đề xuất).
- **Chỉ ≤ 600 px** (`css/dt-may.css`, `js/66-dt-may.js` `DTM.vuotTab` / `DTM.vuotHop` / `DTM.cuonNgang`):
  - Vuốt ngang giữa 4 tab chính (trái = tab kế, phải = tab trước); bỏ qua khi bắt đầu sát mép (vuốt lùi Safari), trong ô nhập / bảng / lọc / hàng cuộn ngang, khi đang mở hộp hay xem VB.
  - Vuốt xuống đóng hộp (thẻ khách, ☰ Mọi mục…): hộp đi theo ngón tay, thả > 100 px thì đóng, ít hơn trượt về; thanh kéo như bảng iOS.
  - LỌC ĐỊA BÀN gọn 1 dòng ở **mọi màn** có cây lọc (trước chỉ Tra cứu): dòng gọn ghi phạm vi 🏠 PGD › xã › điểm; bấm mở / gọn; đang gõ tìm tổ thì luôn mở.
  - Giao dịch xã: 15 nút mẫu 1 dòng cuộn ngang (trước 5 dòng); các hàng chip / thanh xem VB cuộn có quán tính, bắt dính từng nút.
  - Nút / chip / ô chọn trong trang tối thiểu 34 px (trừ trong bảng).
- t401 +4 ý (lọc gọn 3 màn, chip GDX, vuốt tab, vuốt đóng hộp); t312 đo lọc khi mở.

## 3.540 — 15/11/2026 — QT-C-20 gia hạn tối đa + file đối chiếu theo TK 1 (TK 2)
- **Nguồn:** anh 15/11 "về gia hạn nợ QĐ 54 có trên Drive" → "cứ code và nội suy" (đọc tài liệu tập huấn QĐ 54 + VB 7442/NHCS-TDNN 15/9/2023 mục 1; VB 4341 + 1040 dẫn Điều 7 QĐ 54); TK 1 PR #560 (anh chốt mã điểm đầy đủ, `so_thang_lai` tháng lịch).
- **QT-C-20 (js/22h `skGHToiDa`, `skCTMa`, `skConGH`):** HSSV (CT 02) ½ thời hạn trả nợ = ĐH HĐ − (ngày ra trường + 12 tháng), thiếu ngày ra trường → nội suy (thời hạn cho vay − 12) ÷ 2 ÷ 2, hiện ≈; NOXH (CT 12) ngắn 12 / trung dài 24 tháng; khác: ngắn hạn (≤ 12 tháng) 12 tháng, trung dài ½ thời hạn cho vay. Trước: mọi món ½ thời hạn cho vay. Còn gia hạn làm tròn +0,1 tháng (tránh 5,98 → 5). Sổ luật 1.12.
- **File đối chiếu (js/22k):** `slDCDiem` ghi lại đủ mã `TXN…` (bỏ 4 số của 3.538); `slDCMonThangLai` lãi suất / dư nợ 0 → tháng lịch (như `bang_so_lieu.py`), mọi giá trị dạng `n.n`.
- Phép thử nhanh +6 (QT-C-20); t325 sửa 3 ý.

## 3.539 — 15/11/2026 — File 2 danh sách món (khuôn chung 1.1) (TK 2)
- **Nguồn:** TK 1 `docs/KHUON_SO_LIEU_CHUNG.md` mục 3 (bản 1.1, PR #557) — nhờ App xuất `DOI_CHIEU_MON_APP_<ngày>.csv`; anh "gộp và tiếp".
- **Mới (js/22k `slDCMonTinh` / `slDCMonCsv` / `slDCMonThangLai`):** nút 📤 File đối chiếu ghi thêm File 2 cùng thư mục File 1. Mỗi khế ước 1 dòng (dòng đầu theo số KU) nếu thuộc ≥ 1 nhóm: quá hạn · khoanh · 3 tháng KHĐ (như `so_mon_khd`) · đến hạn tháng tới (như `so_mon_den_han_thang_toi`). 19 cột đúng thứ tự khuôn; `hoi` / `ma_ap` / `ma_diem` theo dòng tổ File 1; `ngay_chuyen_qh` QT-C-12 (món quá hạn); `ngay_den_han` gia hạn / HĐ (món đến hạn); `ngay_het_khoanh` theo Sao kê nợ khoanh; `so_thang_lai` QT-C-23 (lãi suất / dư nợ 0 → số tháng từ ngày GD gần nhất, ÷ 30 ngày). Không ghi họ tên.
- t325 +7 ý (bộ giả lớn gia31: 438 món, nhóm khớp File 1).

## 3.538 — 15/11/2026 — File đối chiếu theo khuôn số liệu chung 1.0 (TK 2)
- **Nguồn:** TK 1 `docs/KHUON_SO_LIEU_CHUNG.md` mục 5.1–5.2 (anh gộp PR #555, "gộp và tiếp TK 1 nhờ"), kịp kỳ 30/11.
- **Sửa (`slDCGBTinh`, js/22k):** ① `ma_diem` ghi 4 số cuối (`slDCDiem`: TXN0543502 → 3502; không đủ 4 số thì giữ) cho mọi dòng (tổ, tổ đã đóng, vay trực tiếp); ② nhóm vay trực tiếp `TT|<mã ấp>`: `so_tv` chỉ đếm khách còn dư nợ (= `so_tv_du_no`). Màn app không đổi.
- t325 +3 ý.

## 3.537 — 14/11/2026 — Sửa lọc địa bàn trên iPhone (TK 2)
- **Nguồn:** anh 14/11 gửi ảnh iPhone "ko lọc địa bàn được" — lọc đã gọn (CSS ≤ 600 px chạy) nhưng bấm không mở; thanh dưới vẫn kiểu cũ (GD xã · Số liệu · Hồ sơ) ⇒ phần JS điện thoại (js/66) không khởi động lúc nạp (suy luận: máy báo cỡ màn > 600 lúc nạp script; chưa thử được Safari thật).
- **Sửa (js/66, css/dt-may.css):** gom khởi động vào `dtmKhoi()` chạy 1 lần — ngay lúc nạp nếu ≤ 600 px, không thì thử lại khi trang tải xong / đổi cỡ / sau 1,5 giây; `body.dtm-on` bật khi JS đã chạy — CSS gọn lọc / ẩn ô tìm chung chỉ áp khi có `dtm-on` (JS không chạy thì lọc hiện đủ như cũ, không kẹt); bấm LỌC ĐỊA BÀN luôn đăng ký.
- t401 +2 ý (nạp màn rộng rồi thu về 390; không có JS thì lọc hiện đủ).

## 3.536 — 14/11/2026 — Điện thoại: VB đã xem giữ trong ngày (TK 2)
- **Nguồn:** anh 14/11 "có nên tải sẵn ko vì máy có 5G đọc file từ Drive rất nhanh, có thể ko tự tải nhưng file đã xem thì lưu lại 1 thời gian" → "giữ trong ngày thôi". (Bỏ nút ⬇ Tải sẵn đã làm thử, chưa gộp.)
- **Mới (chỉ ≤ 600 px, js/66 `DTM.xemGhi` / `DTM.don`):** mở VB (moXem) ghi ngày xem (localStorage `tuhoso_dt_xem`, không đồng bộ); mở app ngày mới (sau 8 giây) → xóa bản trong máy của VB **đã có trên Drive** mà hôm nay chưa xem, báo "🧹 Đã dọn N văn bản". Không đụng VB chỉ có trong máy, khi còn việc chờ đẩy Drive, scan / dữ liệu khác. Máy tính không đổi.
- Rà Hôm nay / Scan / ☰ trên 390 px: không tràn, không lỗi.
- t401 +2 ý (dọn đúng / máy tính không dọn).

## 3.535 — 14/11/2026 — Điện thoại Đ1: Tra cứu KH + Văn bản (TK 2)
- **Nguồn:** anh 14/11 "trên điện thoại đang lỗi… làm lại cho phù hợp, kiểu giao diện riêng không ổn" · "dùng nhiều nhất là xem văn bản, tra cứu KH" · "load đọc nhanh các VB đã lưu, gửi cả VB hay 1 trang". Hướng chốt: 1 bản app (index.html) tự gọn trên điện thoại; dt.html gỡ ở Đ3 khi Đ1–Đ2 ổn.
- **Chỉ ≤ 600 px** (`css/dt-may.css` + `js/66-dt-may.js` gói `DTM`, bọc hàm gốc — máy tính không đổi):
  - Tra cứu KH: ẩn ô tìm chung (tìm văn bản) khi ở Tra cứu → 1 ô tìm khách ở đầu; LỌC ĐỊA BÀN gọn 1 dòng, bấm mở 3 ô chọn (cờ `body.dtm-loc-mo`); thẻ khách có 📞 Gọi (`tel:`, js/22f — máy tính ẩn).
  - Văn bản: thẻ gọn (bỏ 📄, ☆ góc phải, tên 2 dòng); xem VB: bỏ nhóm zoom trùng ở đầu, thanh điều khiển 1 dòng cuộn ngang, mỗi trang nút "📤 Gửi trang này" (`DTM.gui1` → `guiTrangChon` tách 1 trang → bảng chia sẻ), nút dưới "📤 Gửi cả VB" / "📤 Gửi N trang", "✕ Đóng".
  - Bỏ nút 📱 nổi (đè nội dung); bản gọn vẫn vào ở ☰ Thêm tới Đ3.
- Đọc nhanh: VB mở lần đầu tải Drive rồi cất máy (sẵn có) — lần sau mở ngay.
- t401 mới (3 cỡ điện thoại + máy tính); t193 / t262 / t266 vào bản gọn qua ☰ Thêm.

## 3.534 — 14/11/2026 — Tinh gọn đợt 1 (TK 2)
- **Nguồn:** anh 14/11 "app đã chạy cơ bản nên dần tinh gọn bỏ chức năng thừa" — anh duyệt từng mục.
- **Bỏ:** ô trống "Công cụ 6" (js/04b `CONG_CU`); nút 📦 Mini app + hộp xuất gửi đồng nghiệp (`gdxMiniHop`, `gdxMiniXuat` — js/27). **Giữ lõi mini** (`gdxMiniGoi` / `gdxMiniHTML` / `gdxMiniApp`) vì bản điện thoại (gói xem js/38 → tab 🏢) đang dùng.
- **Giữ (rà ra dính chức năng đang dùng, chờ anh quyết):** dt.html (cả bản điện thoại), Thư viện (Bộ hồ sơ + Ghi chú ảnh), Biểu mẫu, OCR tiếng Việt (đọc lại gợi ý tên văn bản chụp, chép chữ trang ảnh), Cắt ảnh CCCD từ PDF / Rà CCCD đã lưu (gắn với 3.271 ảnh 2 mặt lên Drive, CMND 9 số), cầu nối Windows (chép / mở file).
- t168: bỏ ý hộp xuất, thêm ý không còn nút Mini app, lõi mini vẫn dựng được.

## 3.533 — 14/11/2026 — Lãi tồn: ngày GD sau ngày số liệu (TK 2)
- **Nguồn:** TK 1 dò 2 tổ còn lệch (30/09, 31/10): không do lãi suất (cả hai 5,4%) mà do Ngày GD gần nhất **sau** ngày số liệu (01/10, 01/11 — Mẫu 31 xuất muộn). Luật giao ban: số ngày dồn = ngày số liệu − ngày GD + 1; ≤ 0 → lãi dồn 0 → TH > 1.000 đ thì giữ nguyên.
- **Sửa (`toLaiTonNgay`, js/22g):** số ngày âm → lãi dồn 0 (trước: không tính được → bỏ hết TH). `soNgay` trả null khi không đọc được ngày (trước −1, lẫn với ngày âm). Giữ sửa 3.532 (món không lãi suất → lãi dồn 0, đúng luật giao ban).
- t352 +1 ý (K10).

## 3.532 — 14/11/2026 — Lãi tồn: món không có lãi suất (TK 2)
- **Nguồn:** TK 1 so 2 mốc bản 3.531: tiền gửi khớp TW 20/20 Hội cả 2 mốc; lãi tồn giữ luật trừ lãi dồn mọi kỳ (kể cả chốt tháng — 30/09 chạy `lai_ton_ngay` gần TW hơn). Còn 2 tổ app thấp hơn giao ban ~1,7 tr (30/09 tổ 3405, 31/10 tổ 8202).
- **Sửa (`toLaiTonNgay`, js/22g):** món đã GD ở phiên mà không có lãi suất (trống / 0) → trước bỏ hết lãi tồn TH; nay như giao ban: lãi dồn = 0 → TH ≤ 1.000 đ thì bỏ, lớn hơn thì giữ. Chỉ khi file có cột lãi suất (`coCot`); file theo ngày cũ không có cột lãi suất giữ cách cũ.
- t352 +1 ý (K9).

## 3.531 — 14/11/2026 — Lãi tồn + tiền gửi theo đúng hàm giao ban (TK 2)
- **Nguồn:** TK 1 so app thật 3.528 / 3.530 với TW BC0438: 30/09 lãi tồn bằng giao ban từng tổ (chênh nền +84,7 tr chung 2 bên — việc riêng); 31/10 app 2.623,2 tr ≠ TW 2.246,4 tr — 3 điểm 2 phiên/tháng do gộp điểm (3405: 07 + 23; 3503: 12 + 18; 3502: 05 + 18). TK 1 gửi quy tắc giao ban.
- **Lãi tồn (`toLaiTonNgay`, js/22g — như `lai_ton_ngay` giao ban, QT-C-03 bổ sung):** phiên = Ngày GDXA của chính món trong tháng ngày số liệu (chưa tới → tháng trước); món đổi Ngày GDXA so kỳ trước (`toGdxaTruoc`, đọc Mẫu 31 tháng trước) → phiên sớm hơn; GD ≥ phiên: lãi dồn = dư nợ × lãi suất / 100 / 360 × (ngày số liệu − ngày GD + 1); TH ≤ lãi dồn × 1,05 + 1.000 → bỏ hết, ngược lại **chỉ trừ phần lãi dồn**; giữ QH; món vay trực tiếp không trừ. Giữ tầng nhận file 3.530 (30/09 không trừ — TK 1 xác nhận khớp giao ban từng tổ).
- **Tiền gửi tổ (`slT105To`, js/22 — như `mon_vay` giao ban, khớp BC0438 20/20 Hội):** duyệt mọi dòng Mẫu 31 theo thứ tự file (kể cả KU hủy, tất nợ — `B.hsGoc`); khóa "Sổ tiết kiệm 105", sổ gặp lần đầu lấy số dư dòng đó; cộng vào tổ của dòng khi có Hội (Mã ĐVUT 11–14); vay trực tiếp không cộng. `toSoTo` dùng số này (thẻ tổ, bảng xã / điểm, file đối chiếu). Tiền gửi từng khách giữ cách cũ.
- t352 +2 ý (đổi Ngày GDXA, vay trực tiếp), sửa ý trừ một phần; t396 +1 ý tiền gửi khóa sổ.

## 3.530 — 14/11/2026 — Lãi tồn: xét lãi dồn theo số tiền từng món (TK 2)
- **Nguồn:** anh xuất lại 2 mốc bằng 3.528 — 30/09 nhận đúng "chốt tháng thật" (823/20.817 = 4% món đã GD ở phiên còn lãi TH), nhưng **31/10 cũng bị nhận nhầm là chốt thật** (4.843/18.653 = 26% < ngưỡng 50%) → không bỏ lãi dồn (lỗi 3.527).
- **Sửa `toLaiTonNgay` (js/22g) — 2 tầng theo SỐ TIỀN:** lãi dồn của món = dư nợ trong hạn × lãi suất %/năm × số ngày từ ngày GD gần nhất tới ngày số liệu / 36500 (+5% +1.000đ). ① FILE có lãi dồn khi phần lớn (≥ 50%) món đã GD ở phiên còn TH có TH ≤ lãi dồn (file chốt thật: TH lớn hơn hẳn — 30/09 trung bình ~535 nghìn/món). ② File có lãi dồn: từng món chỉ bỏ khi TH ≤ lãi dồn; TH lớn hơn = lãi tồn thật → giữ. Món không có lãi suất theo tầng ①; kỳ theo ngày luôn coi có lãi dồn.
- Dòng `#` file đối chiếu: `lãi tồn=file có lãi dồn / chốt tháng thật (khớp/có LS) — bỏ … món, giữ … món`.
- Phép thử chung 1.4: C03-2 lãi TH 120.000 → 40.000 (đúng luật mới). t352 +2 ý, t396 sửa dữ liệu mẫu (có lãi suất).

## 3.529 — 14/11/2026 — Dọn hàm trùng (TK 2)
- Anh 14/11 "em làm tiếp phần tối ưu" · "app đã chạy cơ bản nên dần tinh gọn". Thước đo `kiem.py` hàm trùng 2 → 0, không đổi chức năng.
- `ghepPDFVao(moi, ds)` (js/04e) dùng chung cho Ghép PDF kỳ (`lamGhep`) và Ghép bộ biểu mẫu (js/09) — trước chép nguyên đoạn 13 dòng ở 2 nơi.
- `KHO` nguồn vốn (js/29) dùng `pbNguon` (js/47) thay bản chép.

## 3.528 — 14/11/2026 — Cỡ chữ tự động theo cỡ màn (TK 2)
- **Anh 14/11:** màn ở nhà 24" (1920), cơ quan 17" 1600×900 100%, laptop 17" để 125%; "không nên tự ẩn nút" · "em nên tự nhận và tối ưu cỡ chữ".
- **Cỡ chữ Tự động** (mặc định, khóa mới `coTu` — lưu riêng từng máy, `CH_RIENG`): `coTuDong` theo cỡ trang (px CSS) — rộng ≥ 1800 → 1.1 · thấp < 760 mà rộng ≥ 1400 (laptop 125% ~1536×730) → 0.95 · còn lại (1600×780, 1366…) → 1. Tự đổi khi kéo cửa sổ / đổi màn (`resize`). Không ẩn, không đổi nút.
- ⚙ Cài đặt › Hiển thị › Cỡ chữ: thêm nút **Tự động**; bấm Nhỏ / Vừa / To → dùng cỡ chọn (tắt tự động). Máy đã chọn cỡ trước đây → nay theo Tự động (bấm lại cỡ cũ nếu muốn giữ).
- Phép thử bố cục t260 thêm 3 màn thật của anh (1536×730, 1600×780, 1920×950): 84/84 — không nút nào cắt chữ / tràn. Phép thử mới t400 (7 ý).

## 3.527 — 14/11/2026 — Lãi tồn: nhận đúng file có lãi dồn + ngày phiên theo món (TK 2)
- **Nguồn:** TK 1 so app thật 3.525 với biểu TW BC0438 theo Hội (14/11): lãi tồn 30/09 lỗi app (3.522 bỏ lãi dồn cả file chốt tháng thật — file 30/09 không có lãi dồn: TW 2.201,1 tr, GB thô 2.285,9 tr, app 1.844,9 tr); 31/10 lỗi app hai chiều (điểm 3405 / 3503 không có ngày phiên → để thô; 8201/8202, 7901/7902 trừ quá tay — sai ngày phiên sau gộp xã).
- **Sửa `toLaiTonNgay` (js/22g):** ① ngày phiên theo TỪNG MÓN = cột Ngày GDXA của dòng Mẫu 31 (trống → ngày của điểm như cũ); ② kỳ chốt tháng chỉ bỏ lãi dồn khi file có lãi dồn: trong các món đã GD ở phiên mà không có lãi QH, ≥ 50% còn lãi TH > 0 → file xuất theo ngày (31/10) → bỏ; ít hơn → chốt tháng thật (30/09) → giữ (cách nhận biết TK 1 đề xuất). Kỳ theo ngày luôn bỏ (3.436). Kết quả xét lưu 1 lần trên bảng dòng.
- File đối chiếu: dòng `#` ghi thêm `lãi tồn=…` (bỏ / giữ, căn cứ) để TK 1 so.
- Tiền gửi lệch nhỏ (9 tổ 30/09, 1 tổ 31/10): **chưa sửa** — chờ TK 1 cho biết giao ban xác định "mỗi sổ 1 lần" theo cột nào (nghi dòng chỉ ghi số TK 14 số, không số sổ 10 số; sửa đoán có thể cộng trùng).
- t352 thêm 2 ý.

## 3.526 — 14/11/2026 — Chọn File Tổ trưởng theo ngày + sửa khung lọc 3.524 (TK 2)
- **Anh 14/11:** "tinh chỉnh lại tại sao chọn file tổ cũ" — xuất file đối chiếu T10 bị chặn (QT-C-09) tới khi anh xóa các bản theo ngày cũ.
- **Nguyên nhân:** `dsChonKy` (js/28) xếp các File Tổ trưởng theo CHỮ của kỳ — bản chốt `2026-10` đứng trước `2026-10-25` … `2026-10-30` → "bản mới nhất trong tháng" lấy nhầm bản ngày 30/10 thay bản chốt 31/10 → lệch ngày Mẫu 31 → chặn.
- **Sửa:** `dsNgayKy` / `dsSoKy` — xếp theo NGÀY (chốt tháng = cuối tháng; trùng ngày → ưu tiên bản chốt). Áp cho Danh sách tổ, Sao kê TK 104 / 105 (`tkMoiNhat`, `tkChonBan` — so ngày thay so chữ).
- **Khung LỌC ĐỊA BÀN (3.524, hồi quy đủ trượt t162 / t260 / t278):** kiểu 1 hàng chỉ áp chế độ gọn (`.gon`, chế độ ▦ Chip như cũ); hàng ô chọn co lại / xuống dòng trong khung khi nhiều ô (đã chọn xã → thêm Điểm GD, Tổ) — không tràn ngang; thiếu chỗ thì hàng ô chọn xuống dòng 2.
- Phép thử mới t399 (6 ý); t278 cập nhật theo bố cục 3.524.

## 3.525 — 14/11/2026 — File đối chiếu ghi giờ xuất + File Tổ trưởng (TK 2)
- **TK 1 nhờ (anh 14/11 "làm thêm ý này")**: xuất file đối chiếu 2 mốc bằng app thật, dòng đầu ghi bản app, ngày giờ xuất, File Tổ trưởng đã dùng.
- `slDCCsv` (js/22k): dòng `#` thêm `xuất lúc=dd/mm/yyyy hh:mm` (`slDCLuc`) + `File Tổ trưởng=<tên file> (ngày …)` hoặc `không có (điểm GD theo dự phòng)`; ghi "KHÁC NGÀY Mẫu 31" nếu lệch ngày (`slDCTT`). Không đổi số, không đổi cột.
- t325 thêm 1 ý.

## 3.524 — 14/11/2026 — Gọn giao diện các tab còn lại (TK 2)
- **Anh 14/11** "code hết 1 lần và gộp" (đề xuất rà 5 tab, đo 1366×768).
- **④ Khung LỌC ĐỊA BÀN** (CSS chung, màn ≥ 1100px): nhãn · số tổ / chip báo · 3 ô chọn · nút Tìm tổ / Chip / Về ghim **1 hàng** (trước: nhãn nổi trên viền + hàng ô chọn, khung 56px + lề 14px → 45px); ô chọn co theo chỗ trống (96–168px). Màn hẹp giữ như cũ. Bảng các tab lên cao ~13–20px.
- **① 📥 Nạp & KT:** nút thanh công cụ 28px → 1 hàng (trước ⋯ / ❓ rớt hàng 2) — bảng file lên 40px.
- **② Tổng hợp:** chip Nguồn vốn nhỏ (22px). **Giữ vị trí trên khung lọc** — anh đã chốt 3.157 (nguồn vốn là lọc lớn nhất) + 11/10 ("Nguồn vốn + Chương trình 1 dòng, cây lọc dưới").
- **③ Tra cứu:** chữ gợi ý ô tìm ngắn cho vừa ô (đủ ý ở chú thích chip). **Giữ cỡ chip Tìm theo 28px** — anh chốt 3.383 "nổi hơn".
- Không đổi chức năng. Phép thử mới t398 (10 ý).

## 3.523 — 14/11/2026 — Kiểm tra sau 30 ngày: chọn tổ + cột mới (TK 2)
- **Anh 14/11** (ảnh màn hình): "ghi rõ ngày giải ngân, mục đích, các cột còn trống và bị lệch" + "nên có ô tích chọn tổ hoặc chọn hết"; "ok code theo em" (có cột Hạn KT).
- Bảng tổ (`ktGNDsHTML`, js/22c): cột ☐ · Tổ (mã) · Ấp · **Ngày GN** (các ngày trong tháng) · **Hạn KT** (ngày GN sớm nhất + 30 ngày — 727; quá hạn tô đỏ) · Số hộ · Số món · GN (tr) · **Mục đích** (ngành kinh tế như phiếu Mẫu 06, gom "×n"). Bỏ cột Tháng GN; xã chỉ hiện khi ≥ 2 xã.
- **Ấp:** tra theo danh sách tổ của kỳ (`KT_K`, File Tổ trưởng — QT-C-10) như phiếu in; trước lấy ô ấp Mẫu 31 (thường trống) → "(chưa rõ ấp)".
- **Chọn tổ:** ô tích từng tổ (1 tổ × 1 tháng = 1 phiếu) + ô Chọn hết ở tiêu đề; `KT_GN_BO_TO`; nút Xem phiếu / dòng đếm chỉ tính tổ đang tích; tổ bỏ tích hiện mờ. Chọn hộ / món khi xem 1 tổ giữ như cũ.
- **Cột thẳng:** bảng co theo nội dung, tên tổ căn trái, tiêu đề + số căn phải.
- Phép thử mới t397 (13 ý).

## 3.522 — 14/11/2026 — Lãi tồn cuối tháng + tiền gửi sổ trên KU hủy (TK 2)
- **Nguồn:** TK 1 so 2 mốc 30/09 + 31/10 (Drive `KQ_DOI_CHIEU_2_MOC_30-09_31-10-2026.xlsx`): khớp tuyệt đối dư nợ, NQH, khoanh, tổ viên còn dư nợ, cho vay, thu nợ, KHĐ, đến hạn; lệch lãi tồn 31/10 (app +759 tr) và tiền gửi (app −268 tr / −172 tr).
- **A — lãi tồn (anh chốt 14/11: "món vay đã trả lãi đến ngày giao dịch coi như không có lãi tồn"; file 31/10 là bản chốt tháng nhưng lãi tồn TH có lãi dồn như bản ngày):** `toLaiTonNgay` (js/22g) áp cả kỳ chốt tháng (trước chỉ kỳ theo ngày, 3.436). `KHO.monGN` (KTGS sau giải ngân) chạy qua `toNap` trước → lãi tồn phiếu Mẫu 06 cùng số thẻ tổ. Với file chốt tháng không có lãi dồn: không đổi số.
- **B — tiền gửi TK 105 (lỗi app, QT-C-01):** dòng KU hủy vẫn loại khỏi món / tổ viên (3.138), nhưng sổ TK 105 trên dòng đó giữ thành dòng lặp (`slHuyLap`, js/22 — không mã KU, không dư nợ) → mọi chỗ cộng 105 đã đọc `B.lap` tự tính, mỗi sổ 1 lần. Gắn sau `slDanhRaTo` → không đổi luật ra khỏi tổ.
- Phép thử chung `tests/chung/truong_hop_mau.json` 1.3: C03-1 đặt Ngày GD 05/09 (giữ ý TH + QH), thêm C03-2 (GD đúng phiên → chỉ còn QH) — báo TK 1 chạy lại phía giao ban.
- Phép thử mới t396 (7 ý); t352 sửa ý "chốt tháng không đổi" theo luật mới.

## 3.521 — 14/11/2026 — Gọn chip các tab (TK 2)
- **Anh 14/11** "gộp và code 4 ý" (đề xuất đo 1366×768).
- **① Hồ sơ vay › 📒 Sổ hộ vay** (`hmSoHTML`, js/25c + CSS): chip Ngày nhập + loại hộ (Tất cả / Hộ cũ / Hộ mới / HSSV / Cần bổ sung / Chưa có tổ / Có cảnh báo) chung 1 khung chip nhỏ (22px); số hộ lên hàng nút ＋ Hộ mới (bỏ dòng "📒 Sổ hộ vay — n hộ"); dòng "✎ Nhập liệu — Sổ hộ vay" ẩn (chế độ rộng); hướng dẫn vào ⓘ Cách dùng sổ; nút Phóng to / In / PDF / Word / Gửi cùng hàng tiêu đề (màn ≥ 900px). Bảng y 493 → 338.
- **② Giao dịch xã:** chip mẫu nhỏ (22px, chữ 12px), chip + cụm nút chảy chung dòng (`display:contents`) → khung chip 134 → 93px (2 hàng chip + nút).
- **③ Phân bổ KH › 📋 Quyết định:** 6 nút (QĐ mới · Đọc QĐ · Nạp QĐ · Tải mẫu · Xuất · Dòng thời gian) 1 nhóm, nút nhỏ 26px (cột hẹp tự xuống dòng: 4 → 3 hàng); ☰ Xem gọn nhỏ.
- **④ Hồ sơ Tổ / Hồ sơ vay:** chip mẫu 12.5px, cao 26px.
- CSS áp riêng từng tab; Tổ TK&VV, Tra cứu, Sao kê, Tổng hợp giữ nguyên. Không đổi chức năng.
- Phép thử mới t395 (12 ý). t245 cập nhật (khung chip GDX dùng `display:contents`).

## 3.520 — 14/11/2026 — Dọn code màn cũ KTGS (TK 2)
- **Anh 14/11** "ok" (việc 1: dọn hàm màn cũ KTGS sau 3.514).
- Bỏ nhánh vẽ màn cũ ở `ktVeThe` (Định kỳ `dk`, Mẫu 04 `bc`, khung 1 tổ cũ) và lệnh nút cũ (`ktk.dx04 · kieu · so · goiYLai · loc · xuat · dkTich · dkMo · dkLich · che`, `kta.th`, `f22b.ktTich · ktChonTo`, `f22d.ktBCTich · ktBCNgay · ktBCXem`, `f22e.ktDKXem · ktDKIn`).
- Xóa 36 hàm không còn gọi (đo bằng `tests/rac.js`): js/22b `ktToanPGDHTML ktHoi38 ktBangToHTML ktTheHTML ktTich ktChonHTML ktXuatNut ktInNut ktXuat ktDoiKieu ktDoiSo ktGoiYLai` · js/22d `ktBCVe ktBCVeG ktBCTheoKHHTML ktBCGhi ktBCKH ktBCTheoKH ktBCTich ktBCTichAp ktBCNgay` · js/22e `ktKHBanDung ktDKVe ktDKVeG ktDKXem ktDKXemG ktDKIn ktDKTich ktDKLich` · js/56 `ktNguonKy ktNguonVe ktAThangDs ktAThangHTML` · js/56b `kt727Nut`; CSS chết `.kt-hoi .kt-chon .kt-kieu .kt-loc .kt-dk-bang .kt-bc-bang`. Giữ hàm Kế hoạch năm còn dùng (in theo tháng `ktDKGiaTri · ktDKTyLe · ktDKMo…`) và hàm phép thử khóa mẫu dùng (`ktDaChon`, `ktGoiY`, `ktChonTo`).
- **Sửa thiếu sót 3.514:** ↺ Gợi ý lại ở 🎯 Kiểm tra tổ chỉ tính lại cùng kết quả → nay mỗi lần ra lượt hộ khác (tránh hộ đã gợi ý, giữ hộ bắt buộc, hết thì quay vòng — như `ktGoiYLai` cũ) — `KTTO.lai`.
- Phép thử sửa theo hàm mới (KTTO): t106, t108, t110, t111, t119, t122, t125, t132, t319. t179 (khóa mẫu) không đổi. Thước đo: hàm không tới được 0, lớp CSS chết 0.

## 3.519 — 12/11/2026 — Sửa nút đổi chữ che ô Tên văn bản (TK 2)
- **Anh 12/11** (ảnh): "tab văn bản bị che, em ghi nhận sửa 1 lần".
- Nguyên nhân: 4 nút đổi chữ (3.437) đặt nổi `position:absolute; top:0; right:0` — nút cao hơn dòng nhãn nên đè lên ô nhập (đo: nút y 295–329, ô y 310–339).
- Sửa (`js/06-hop-thoai.js` `suaCho`, `css/app.css`): nhãn + nút trong 1 hàng flex `.o-chu-dau` (nút bên phải, tự xuống dòng khi hẹp), nút cao 22px. Chỉ ô Tên văn bản dùng nút này (`chuDoiNut` 1 chỗ).
- Phép thử mới t394 (10 ý: 1366 / 1100 tối / 420px — không đè, nút ≤ 26px, Aa Aa vẫn đổi chữ). t353, t374 đạt.

## 3.518 — 12/11/2026 — Nhận kế hoạch đã chốt về mã xã / Hội hiện tại (TK 2)
- **Anh 12/11:** "bản cũ anh đã chốt nhưng chuyển qua bản mới làm lại báo chưa chốt" → "code và gộp". Kiểm code: không chỗ nào khi lên bản tự xóa / đổi trạng thái chốt; nghi do Mẫu 31 sau sáp nhập (01/7/2026) đổi mã xã → khóa kế hoạch (năm · mã xã · mã Hội) khác.
- `js/80b-ktgs-kh-sl.js`: bảng 🔎 Kế hoạch đã lưu — dòng mã xã / Hội không còn trong số liệu có nút **↪ Nhận về xã / Hội hiện tại** (`KTKH.nhan`): tìm đích theo mã tổ trong kế hoạch ở Mẫu 31 mới nhất (nhiều tổ khớp nhất, `KTKH.dich`); hộp hỏi trước (bản cũ, số lần chốt, đích, khớp n tổ); chép lịch + lịch sử chốt (giữ đã chốt, ghi `nhan.tu`); bản cũ giữ nguyên; đích có bản nháp → nháp vào 🗑 Thùng rác (khôi phục được); đích đã chốt → không ghi đè. Mở đúng kế hoạch sau khi nhận; tổ đã gộp chỉ cảnh báo.
- Phép thử mới t393 (9 ý).

## 3.517 — 11/11/2026 — Kế hoạch năm lập theo Mẫu 31 đầu năm (TK 2)
- **Anh 11/11:** "KH năm lấy theo Mẫu 31 đầu năm" · "khi lập, còn in số liệu thì lấy đúng tháng KH" → "code và gộp".
- `js/80b-ktgs-kh-sl.js` (`KTKH`): màn 🗓 Kế hoạch năm **lập** theo Mẫu 31 **đầu năm = chốt 31/12 năm trước** (`KTKH.dau(năm)`; chưa nạp → tháng chốt gần nhất trước đó; không có → bản sớm nhất, dòng 📌 ghi ⚠) — thay "Mẫu 31 mới nhất" của 3.516. In theo tháng giữ như cũ (cuối tháng liền trước tháng kiểm tra).
- So danh sách đầu năm với **Mẫu 31 mới nhất** (`KTKH.baoHTML`): tổ đã gộp / đi khỏi → ⚠ **chỉ cảnh báo**, kế hoạch / bản chốt giữ nguyên, tháng in mà tổ không còn thì không in; tổ mới → 🆕 "in theo T… của ấp" hoặc ⚠ "ấp chưa có tháng". Số liệu đã mở theo kỳ cache `KTKH.c`.
- Phép thử t392 viết lại (15 ý: KH 2026 chưa có T12/2025 → bản sớm nhất + ⚠; KH 2027 → T8/2026; tổ gộp / tổ mới giả). t125 xóa tổ ở số liệu lập (`KTKH.Kdung`).

## 3.516 — 11/11/2026 — Kế hoạch năm theo Mẫu 31 mới nhất + 🔎 Kế hoạch đã lưu (TK 2)
- **Anh 11/11:** "kế hoạch anh đã ghi chốt lưu sao giờ lại không lưu" · "hiện tại theo Mẫu 31 mới đã sắp xếp lại các tổ, nhưng kế hoạch phải lưu và chạy theo Mẫu 31 hàng tháng" · "KH vẫn hiện đúng dữ liệu hiện tại, tổ đã gộp" · "nếu hiện tại tổ đã gộp thì chỉ cảnh báo" → duyệt A + B + C.
- Kiểm tra code: 3.513–3.515 không sửa chỗ lưu / chốt / đọc Kế hoạch năm (đối chiếu diff). Ảnh anh gửi: bản đang mở là nháp có từ trước, chưa có lần chốt nào → bản chốt (nếu có) nằm ở năm / mã xã / mã Hội khác hoặc máy khác — 🔎 để tìm.
- Gói mới `js/80b-ktgs-kh-sl.js` (`KTKH`, cắm rút): **B** màn Kế hoạch năm lấy Mẫu 31 **mới nhất đã nạp** (chốt tháng hoặc theo ngày — tổ hiện tại), không theo Kỳ đầu trang (`ktKHDsTo` đọc `KTKH.Kdung()`); In theo tháng giữ như cũ — Mẫu 31 cuối tháng liền trước tháng kiểm tra (bọc `ktKHVoiSL` đặt cờ `KTKH.muon`). **A** kế hoạch đã chốt giữ nguyên khi Mẫu 31 sắp lại tổ: tổ đã gộp / đi khỏi → chỉ cảnh báo ⚠ (dòng sẵn có), không sửa kế hoạch / bản chốt; tổ mới của ấp có tháng → 🆕 tự theo tháng ấp, không cần chốt lại; tổ mới ở ấp chưa có tháng → ⚠ cần xếp, bản chốt vẫn dùng để in. **C** 🔎 Kế hoạch đã lưu (chỉ xem): mọi kế hoạch trong máy + bản đã xóa trong 🗑 Thùng rác — năm · xã · Hội · số tổ · nháp · số lần chốt + ngày · trạng thái; ghi rõ bản có mã xã / Hội không còn trong số liệu; bấm Mở → đúng năm / xã / Hội.
- Không đổi chỗ lưu (`D.cauHinh.ktKH[năm|xã|hội]`), bản in 01/KH / 06 / 16 / 04.
- Phép thử mới t392 (13 ý). t389 sửa dòng 📌 Kế hoạch.

## 3.515 — 11/11/2026 — KTGS gọn chỗ chip (TK 2)
- **Anh 11/11** "rà soát giao diện tối ưu tránh chiếm quá nhiều chỗ của các chip" → "code và gộp" (chỉ trong KTGS).
- Đo ở 1366×768 (t391): 🎯 Kiểm tra tổ — khung chọn hộ 3 hàng (116px) → 1 hàng (34px), chip nhãn ngắn (👍 Tốt · ⚠ Cần QT · ⚖ Trung hòa · ✅ Hết tổ; 📜 Đúng luật · Mọi món — tên đủ + chú thích số hộ ở title), ↺ thay "↺ Gợi ý lại"; nút ▾ Hộ thành chữ nhỏ (dòng tổ đã tích 39 → 27px); bảng tổ bắt đầu y 358 → 262. 📅 Sau 30 ngày — chip Tất cả / Lần 1 lên hàng tháng giải ngân, nhắc 30 ngày vào dòng đếm phiếu: bảng y 335 → 262. Thanh 5 nút 32 → 28px, ‹ Lùi nhỏ.
- CSS chỉ trong `#kt-the` (chip tab khác giữ cỡ — t391 kiểm). Không đổi chức năng, bản in, dữ liệu.
- Phép thử mới t391 (10 ý đo chiều cao).

## 3.514 — 11/11/2026 — KTGS: 5 nút, Kiểm tra tổ nhiều tổ + kiểu chọn hộ, khai báo chọn hộ, Esc lùi (TK 2)
- **Anh 11/11:** "nút giờ em làm Kiểm tra sau 30 ngày, Kiểm tra tổ, Kiểm tra Hội, Kế hoạch năm, Khai báo" · "định kỳ coi như nằm trong kiểm tra tổ, kiểm tra tổ cho chọn nhiều tổ" · "kế hoạch năm để riêng, không link qua kiểm tra tổ… cho các kiểu chọn hộ: toàn hộ tốt, toàn hộ cần quan tâm, chia đều hoặc chọn hết tổ" · "theo đúng luật, nên có nút chọn 2 kiểu; chia 30% cần quan tâm gọi là trung hòa; 1 ô ngày chung cho 1 đợt" · "mẫu 04 in kèm bộ 06, 16, 15TD" · "cấu trúc trung hòa và số hộ cho khai báo" · "nút Esc để lùi về 1 cấp" · BC0437 thiếu tháng → "để trống".
- **Thanh 5 nút** (`ktKhoiHTML`, js/56): 🎯 Kiểm tra tổ (`dx`) · 📅 Kiểm tra sau 30 ngày (`gn`) · 🏛 Kiểm tra Hội (`hx`) · 🗓 Kế hoạch năm (`kh`, như cũ) · ⚙ Khai báo (`hdt`) + ‹ Lùi (Esc). Khóa cũ `dk` / `bc` đọc thành `dx` (`ktCheDo`) — dữ liệu cũ đọc được.
- **🎯 Kiểm tra tổ** (gói mới `js/80-ktgs-to.js`, `KTTO`): bảng tổ theo cây lọc, tích 1 hay nhiều tổ (chung `KT_DK_CHON` — giữ khi đổi cây); **Món xét** 📜 Đúng luật (món GN trước 01/01 năm kiểm tra — như Định kỳ cũ) / Mọi món còn dư nợ; **Kiểu chọn hộ** 👍 tốt · ⚠ cần quan tâm · ⚖ Trung hòa (% cần quan tâm) · ✅ hết tổ (`ktGoiY` thêm `loc`, kiểu `het`, Trung hòa theo %; trước: 2 hộ KHĐ); số hộ − / + cho đợt; ▾ Hộ sửa từng tổ; **1 ô ngày chung**; hàng nút ngay trên bảng 📋 Tóm tắt · 📄 06/TD · 15/TD · 16/TD · 04 (mỗi nút → hộp xem In / PDF / Word). Chưa khai ngày → phiếu ghi tháng kiểm tra như Định kỳ cũ (kỳ tháng → tháng sau; kỳ ngày → chính tháng). **✅ Hết tổ + 📜 Đúng luật + kỳ cuối tháng = bản in Định kỳ cũ giống hệt** (t390). Bộ khai báo mặc định ① Hội kiểm tra mọi chỗ (② chọn ở hộp In); dòng 🧾 Khai báo in + ✎.
- **⚙ Khai báo › 🎯 Chọn hộ kiểm tra** (`D.cauHinh.ktChonHo`): số hộ theo số tổ viên (6 / 7 / 8 ≤ 20 / ≤ 40 TV), Trung hòa % (30), kiểu + món xét mặc định; theo 🔒 khóa + 📜 nhật ký khai báo Hội (↶ khôi phục).
- **BC0437 đúng tháng** (`ktBC37Dung`): không có đúng tháng cần → điểm / xếp loại để trống (trước: lấy bản mới nhất) — Kiểm tra tổ, Hội cấp xã (03/BB-CX), Tóm tắt; dòng 📌 ghi "điểm để trống".
- **Esc lùi 1 cấp** (`KTTO.esc` gọi cuối `phimChung`, js/10 — chỉ khi Esc chưa dùng cho hộp / menu, không lùi khi đang gõ): ▾ tổ → cấp cây lọc (`pvLen`); ⚙ mục con → 🏛 Hội – xã.
- Bỏ: thanh Bắt buộc / Đột xuất + 4 thẻ con; màn Định kỳ, màn Mẫu 04 (gộp Kiểm tra tổ — hàm giữ cho Kế hoạch in theo tháng); nút "Tích tổ có lịch", hàng "Theo kế hoạch". `js/78` bỏ qua màn Kiểm tra tổ / Kiểm tra Hội (tự sắp hàng).
- Phép thử mới t390 (28 ý). Sửa theo màn mới: t106, t108, t109, t110, t111, t114, t118, t125, t134, t236, t237, t238, t273, t318, t383, t389 (phần kiểm số liệu / bản in / Word giữ). t179 (khóa mẫu) không đổi.

## 3.513 — 11/11/2026 — KTGS tinh gọn: thống nhất cách lấy số liệu (TK 2)
- **Anh 11/11** "tạm thời không phân chia bắt buộc hay đột xuất mà thống nhất cách lấy số liệu của các mẫu cho gọn; kiểm tra KH năm lấy dữ liệu như cũ… các mẫu khác theo dữ liệu chọn" · "khi chọn tổ cho in Tóm tắt, 06TD, 15TD, 16TD" · "Hội cấp xã 03CX vẫn giữ… gom lại không bỏ chức năng" · "lấy ngày chọn, chấm điểm ngày không có thì lấy cuối tháng trước" · "kiểm tra sau giải ngân chọn kỳ 31/5 thì hiện tất cả các món giải ngân trong tháng 5" · "không có phiếu kiểm tra 3 tháng".
- **Giữ như cũ:** Kế hoạch năm 01/KH + Định kỳ 06 + 16 — ô Tháng kiểm tra, Mẫu 31 chốt cuối tháng liền trước (`ktNguonVoi`). Bản in 06 / 16 / 04 / 01/KH không đổi (t179 khóa).
- **Theo Kỳ đầu trang:** 🎯 1 tổ, 🏛 Hội cấp xã (như trước) + **Mẫu 04** (bỏ `ktNguonVoi` — `ktBCVe / ktBCGiaTri / ktBCXem`; kỳ là ngày → tháng kiểm tra = chính tháng đó, `ktThangKT` chỉ ở Mẫu 04 / Sau GN) + **Sau giải ngân** (khoảng mặc định = tháng của kỳ chọn; kỳ là ngày giữa tháng → Mẫu 31 ngày đó, món GN đến ngày đó — `KHO.monGN(th, ky)` thêm tham số tùy chọn, không truyền thì như cũ; anh tự đổi ô từ–đến thì giữ trong kỳ đó — `KT_GN_KY`).
- **Chấm điểm BC0437 / BC0438** (chỉ có theo tháng): kỳ là ngày giữa tháng → cuối tháng liền trước (`ktBCKyChon`, áp ở `veKTGS`; ngày cuối tháng / có BC đúng ngày → như cũ). Chip BC0437 trên dải lọc so theo luật này.
- **Gọn nút (không bỏ chức năng):** hàng nút 1 tổ = 📋 Tóm tắt · 06/TD · 15/TD · 16/TD (bỏ 📋 Mẫu 04 — lập ở thẻ Báo cáo tổng hợp); Định kỳ bỏ 📋 Tóm tắt từng dòng / n tổ + 📄 15/TD (lặp). Hàm cũ giữ (`ktDX04`, `kttt.dk`).
- **Dòng 📌 Số liệu** mỗi màn (`ktSLDong`: Mẫu 31 kỳ · BC0437 tháng, ⚠ khi lệch): bảng tổ / 1 tổ, Mẫu 04, Hội cấp xã, Sau giải ngân (tháng + ngày), Kế hoạch năm (ghi giữ như cũ); Định kỳ giữ dòng "Số liệu in T…".
- Phép thử mới t389 (19 ý: Mẫu 31 giả ngày 15/08 + BC0437 giả T7 / T8). Sửa theo bố cục mới: t106, t237, t238, t273, t318.

## 3.512 — 11/11/2026 — Sao kê TK 105 của khách vay trong tổ — 3 trường hợp (TK 2)
- **Anh 11/11:** "sao kê hộ vay có TK105 nhưng chưa gán mã tổ" → "KH có dư nợ trong tổ nhưng TK 105 chưa có gán mã tổ" → "kiểm 2 loại: có dư nợ chưa có TK 105 → tạo mới; TK 105 còn hoạt động nhưng đã gỡ mã tổ → gắn lại; dư nợ 1 tổ nhưng TK 105 ở tổ khác — phân rõ" · "có dư nợ chưa có TK 105 em có làm rồi nên kiểm lại thôi" · "cho sao kê" · "lấy Mẫu 31 làm chuẩn, kiểm cấu trúc rút ra logic" · "em tự nội suy, anh không chắc".
- **Cấu trúc Mẫu 31** (`docs/COT_FILE_MAU.md`, file thật 19/10): mỗi dòng = 1 khế ước mang mã tổ của món vay; cột 173 "Sổ tiết kiệm 105" + 174 "Số dư tiền gửi 105" nằm trên dòng món vay (nhiều sổ → khế ước lặp dòng); không có dòng TK 105 riêng cho khách đang vay; ~1/4 món trống sổ.
- **Logic suy ra (chưa xác nhận — mỗi dòng ghi cột Căn cứ để anh đối chiếu hệ thống):** khách còn dư nợ ở tổ A, mọi dòng tổ A (cả dòng lặp) không có sổ 105 → ③ cùng khách có dòng tổ khác mang sổ → TK 105 ở tổ khác, chuyển về tổ A · ② không, nhưng có TK 105 (Sao kê TK 105 cùng kỳ / số TK hệ thống 13–14 số / số dư 105 Mẫu 31 / danh bạ) → chưa gán vào tổ, gắn lại · ① không thấy TK 105 ở đâu → mở mới. Tổ A có sổ → không báo.
- **Kiểm lại chức năng đã có** (chip "Chưa có TK 105" tab Tổ, 3.161): luật chip gộp số sổ Mẫu 31 + danh bạ + Sao kê 105 — khách có TK 105 mà dòng vay trống sổ bị coi là "đã có", không báo → nay hiện ở ②. Phép thử: ① ⊆ chip (cùng luật).
- Gói `js/76b-sk-105-to.js` (không gian tên `SK105T`, cắm rút — `SK_BC` 'tk0', nhóm Khách hàng, A4 ngang): 3 phần ① ② ③, chia theo tổ đang vay (lọc tới tổ): STT · Mã KH · Họ tên · Dư nợ trong tổ · Số TK 105 · Số dư 105 · Căn cứ · Việc cần làm (… tổ tên (mã)).
- Phép thử t388 (10 ý — Mẫu 31 T7 + T8 giả: P ①, Q ② có Sao kê 105, R ③ thêm món tổ khác mang sổ, S có sổ không ra; ① ⊆ chip tab Tổ; lọc đến tổ; Xem + Excel). t314 + t276 cập nhật theo báo cáo mới (70 báo cáo cũ giống hệt bản chụp).
## 3.511 — 10/11/2026 — 03/GDX: Tổ giao dịch chọn từ danh sách khai báo cán bộ (TK 3)
- **Anh 10/11:** "ds lấy từ khai báo cán bộ".
- Ô tên mỗi vai (Tổ trưởng · KSV · GDV chính · GDV) đổi từ ô gõ + gợi ý sang **ô chọn từ danh sách cán bộ** (⚙ khai báo đơn vị › cán bộ — dùng chung 12/GDX, `gdx.danhSachCanBo`), như 12/GDX: "— chọn —" + cán bộ, **đã loại người giữ vai khác** (trừ Tổ trưởng ↔ KSV) và người đã ở vai đó. Chưa có danh sách → cảnh báo + liên kết ⚙ khai báo cán bộ. Tên cũ không còn trong danh sách vẫn hiện ở ô (không mất dữ liệu).
- **Kiêm nhiệm theo vai** (anh 10/11 "chỉ có tổ trưởng kiêm bảo vệ, KS hay GDV có thể kiêm lái xe"): dòng Tổ trưởng chỉ có nút 🛡 Bảo vệ; KSV, GDV chỉ có 🚗 Lái xe; GDV chính không kiêm (`G4_O` cột 5, `g4KiemDuoc` — hàm `g4KiemDoi` không bật kiêm ngoài quy tắc). Kiêm cũ ngoài quy tắc (dữ liệu trước, hoặc nút PA 1 / PA 3 cho Tổ trưởng lái xe) vẫn hiện nút đang bật để tắt.
- **Bỏ mục Phương án đi đường (PA 1/2/3, 04/GDX)** ở 03/GDX (anh 10/11 "phần phương án bỏ, chưa cần") — kiêm Lái xe / Bảo vệ khai thẳng ở Tổ giao dịch; bỏ `G4_PA`, `g4PaGan`, lệnh `g4.pa` và phép thử PA. Cảnh báo "Đi đường: chưa có lái xe / bảo vệ" giữ.
- t382 (33/33) cập nhật theo ô chọn + kiêm theo vai + bỏ PA; tests/nhanh 52/52.

## 3.510 — 10/11/2026 — 03/GDX: Tổ giao dịch khung cố định + lưu phiên theo điểm (TK 3)
- **Anh 10/11** (ảnh 03/GDX khai từng người + chip vai): "làm trước mẫu 03 theo dạng khung cố định theo thứ tự tổ trưởng, ksv, gdv chính, gdv". TK 3 nhận lại vai App chính.
- **Anh 10/11** (sau demo): "chỉ cần khai đơn giản vậy thôi, Lái xe và BV là kiêm nhiệm — Tổ trưởng kiêm bảo vệ, Kiểm soát hoặc GDV kiêm lái xe, cho chọn thêm kiêm nhiệm; BV chỉ chung 1 dạng bảo vệ; sang Mẫu 03 đúng như cũ" · "có thể có 2 KSV nên có nút thêm nếu cần, GDV mặc định để 3, có thể thêm xóa".
- **👥 Tổ giao dịch** (js/26c `g4ToHTML`): bỏ khai từng người + bấm chip vai → **khung cố định 4 vai đúng thứ tự**: Tổ trưởng · Kiểm soát viên (＋ thêm KSV khi cần) · GDV chính (áp tải) · Giao dịch viên (mặc định 3 dòng, ＋ thêm / × bớt). Gõ hoặc chọn tên (gợi ý = danh sách cán bộ + người đã khai); cùng tên ở 2 ô = 1 người kiêm (vd Tổ trưởng kiêm KSV). Mỗi dòng có nút **kiêm nhiệm 🚗 Lái xe · 🛡 Bảo vệ** (Bảo vệ 1 dạng chung = bảo vệ đường đi + tại điểm; chỉ 1 lái xe; GDV chính áp tải không có nút kiêm). Enter / Tab chuyển ô kế.
- **03/GDX như cũ:** dữ liệu giữ `g4To = [{ten, vai}]` (hàm thuần mới `g4OGan`, `g4KiemDoi`; bỏ `g4VaiDoi` + lệnh chip cũ) → Phần I áp tải · lái xe · bảo vệ, Phần II mỗi vai 1 dòng + CCDC, 📘 Nhiệm vụ, đồng bộ 12/GDX, kiểm QT-19, PA 1/2/3, ⭐ tổ hay dùng không đổi. Người không còn vai Tổ GD nào tự bỏ. Không còn khai người ngoài (bảo vệ thuê) — theo anh "khai đơn giản".
- **Loại trừ cán bộ như cũ** (anh 10/11 "tổ trưởng có thể kiêm KSV, còn các nơi khác em loại trừ cán bộ như cũ"): mỗi người chỉ 1 vai Tổ GD, trừ cặp Tổ trưởng ↔ KSV. Gợi ý tên từng ô bỏ người đang giữ vai khác (ô KSV vẫn có Tổ trưởng); gõ người đang giữ vai khác → không nhận, báo "… đang là … — bỏ ở ô đó trước" (`g4VaiChan`).
- **💾 Phiên giao dịch theo điểm** (anh 10/11 "thêm chức năng lưu phiên theo điểm, có thể mở ra xem lại theo tháng, khi lưu có thể liên kết dữ liệu in mẫu 12"; "trong tháng cho lưu, khai bổ sung cho các phiên cũ, cảnh báo thiếu phiên nào, bắt đầu từ tháng 11"): mục mới ở 03/GDX — **💾 Lưu phiên: điểm · ngày GD** (Tổ GD + kiêm, phương tiện, công cụ hỗ trợ, GDV / KSV / Tổ trưởng 12/GDX; cùng điểm + ngày lưu lại = ghi đè) · **📂 Phiên đã lưu**: chọn tháng ‹ ›, tất cả điểm / điểm đang chọn, bảng Ngày · Điểm · Tổ trưởng · KSV · GDV chính · GDV · Lái xe · Bảo vệ, **📂 Mở** (điền lại 03/GDX), **🖨 12/GDX** (điền lại GDV · KSV · Tổ trưởng + chuyển sang 12/GDX), × xóa. **⚠ Thiếu phiên từ tháng 11/2026**: mỗi điểm có ngày GD hằng tháng, tháng chưa có phiên nào mà ngày GD đã qua → cảnh báo dưới nút + mục "Thiếu … phiên tháng …" trong hộp, **＋ Khai bổ sung** chọn đúng điểm + ngày (đặt cả bộ lọc địa bàn) để khai rồi lưu. Dữ liệu `D.cauHinh.gdx.g4Phien` (đồng bộ Drive cùng khối Giao dịch xã; nhật ký in không chụp). Hàm thuần `g4PhienTao` · `g4PhienGhi` · `g4PhienDung` · `g4PhienThieu`.
- **Dữ liệu gốc phân công** (anh 10/11 "số liệu phân công giao dịch này lưu lại để sau này dùng làm dữ liệu cho việc khác, như chấm công GD xã, thanh toán xăng, lệnh điều xe"; "em vẫn làm khai báo riêng cho mẫu này để tùy biến, ví dụ giờ giao dịch của phiên là cố định"): ⚙ khai báo riêng 03/GDX thêm **Giờ phiên cố định** (giờ đi · bắt đầu GD · kết thúc GD · giờ về; mặc định GD 07:30–11:00, anh sửa); mục mới **Km đi – về của điểm** (nhớ theo điểm, khai 1 lần). Mỗi phiên lưu kèm `gio`, `km` và **phiên bản dạng dữ liệu `v = 1`** (thêm trường sau này thì tăng v, phiên cũ vẫn đọc). **Chỗ đọc chung** `g4PhanCong(ds, tháng, điểm)` — mỗi người × mỗi phiên 1 dòng (vai, lái xe, bảo vệ, xe, giờ, km chỉ tính cho lái xe) cho chấm công / xăng / lệnh điều xe sau này. Hộp 📂 thêm cột Giờ GD · Km và **📊 Excel tháng** (bảng phân công `Phan cong To GD yyyy-mm.xlsx`).
- t382 (33/33): loại trừ + gợi ý từng ô, phiên lưu / tháng / Mở / 12/GDX / ghi đè / xóa, thiếu phiên + khai bổ sung; thứ tự ô, ＋ / × GDV, kiêm Lái xe / Bảo vệ, 1 lái xe, ＋ KSV, GDV chính không kiêm, 03/GDX Phần I–II. `tests/nhanh` thay ý chip vai bằng `g4OGan` / `g4KiemDoi`, thêm phiên + thiếu phiên + bảng phân công (53/53).

## 3.509 — 09/11/2026 — Biểu 07 cũ: giãn dòng theo mẫu gốc (TK 2)
- **Anh 09/11** "em xem lại biểu 07 hiện tại chưa giãn dòng và canh lề chuẩn 2,2,3,2" → "biểu 07 cũ".
- Đối chiếu mẫu gốc `tests/mau_goc/07pb.docx`: lề trên 2 · phải 2 · dưới 2 · trái 3 cm (app đã đúng — `omMg([20, 20, 20, 30])`, khung xem chia trang theo `data-tr-mg`); đoạn thân giãn 1,15 + cách sau 10 pt. App trước: 1,15 + cách trước 6 pt → dày hơn mẫu.
- Sửa (js/mau/07pb.js `P`): đoạn thân (canh đều) giãn dòng 1,3 + cách trước 6 / sau 4 pt (≈ 10 pt giữa đoạn); dòng căn giữa (Kính gửi, Kèm theo…) giữ 1,15. Word dựng từ bản in (`hsoDocx`) nên cùng thông số. Trang Thông báo vẫn 1 trang.
- 07/KH · 08/KH · 09/KH không đổi (đã thử giãn 1,2–1,3 thì chữ ký 07/KH bị đẩy sang trang 2 → trả lại).
- t381 (25/25) thêm `T381_SNAP` ghi khung xem đã chia trang (khung07, khungCu) để so bố cục.

## 3.508 — 09/11/2026 — Tên mới chương trình GQVL chung cả app (TK 2)
- **Anh 09/11** "cho tên mới, lúc trước làm chưa đúng, em gộp lên và sửa hết nếu ổn" (sau 3.507 Phân bổ; Biểu 07 cũ cũng ghi tên mới).
- Bảng tên chung: `TDN_CT['03']` (js/04e — danh mục hệ thống, tên đầy đủ) và `MAC_DINH.ctTen.GQVL` (js/02 — khai báo) = "Cho vay hỗ trợ tạo việc làm, duy trì và mở rộng việc làm"; `CT_VT_TEN.GQVL` (js/22g — 02/BG, 15/TD, sao kê) = "Hỗ trợ tạo việc làm, duy trì và mở rộng việc làm" (bảng này không có chữ "Cho vay" như các CT khác); `CT_NGAN['03']` (cột bảng tổng hợp) = "Hỗ trợ tạo việc làm" (tên dài làm vỡ cột).
- Dữ liệu đã lưu: `D.cauHinh.ctTen.GQVL` còn đúng tên mặc định cũ → tự đổi tên mới mỗi lần mở (js/10); tên anh tự sửa giữ nguyên. Giữ `js/03-doc-pdf.js` (bảng đọc chữ viết tắt GQVL khi tìm văn bản PDF cũ).
- §18 so đầu ra: t179 (bản in chuẩn khóa) 45/45 không đổi · t276: 66/70 báo cáo giống hệt, 4 bản (sao kê nhà đầu tư · theo chương trình, toàn PGD + 1 xã) chỉ khác đúng chữ tên CT — đã kiểm bằng thay tên mới về cũ thì băm khớp bản chụp cũ → ghi lại bản chụp. 02/BG (t163, t164, t180), 15/TD (t383), sao kê (t279, t387), Phân bổ (t381), Tổng hợp (t102) đạt. t276 thêm `T276_RA` (ghi nội dung để so khi đổi có chủ đích).

## 3.507 — 09/11/2026 — Phân bổ KH: tên mới chương trình 03 (TK 2)
- **Anh 09/11** "Chương trình Cho vay hỗ trợ tạo việc làm, duy trì và mở rộng việc làm" · "trong QĐ mẫu 07 em ghi Cho vay giải quyết việc làm" · "em sửa trước ở chỗ Phân bổ kế hoạch".
- `pbTenDung(ma, ten)` (js/47, `PB_CT_TEN`): mã 03 — dòng QĐ đã lưu tên cũ ("… giải quyết việc làm") hoặc trống → hiện / in tên mới; **dữ liệu QĐ đã lưu không ghi đè**. Áp ở `pbBieu07DL` (Biểu 07 cũ, 07/KH, 08/KH), `pbTenCT` (danh mục, Tờ trình 09/KH, xuất Excel), màn đối chiếu, bảng toàn tỉnh.
- Đọc QĐ (PDF / Excel): tên mới "hỗ trợ tạo việc làm…" cũng nhận là mã 03 (`PB_CT_TU`).
- **Chưa đổi** bảng tên chung của app (`TDN_CT`, `CT_VT_TEN`, `CT_NGAN`, khai báo `ctTen` — 02/BG, 15/TD, sao kê, Tổng hợp): anh dặn sửa Phân bổ trước, phần chung chờ anh chốt.
- Phép thử: `tests/nhanh` +2 (tên mới / giữ tên khác · đọc QĐ nhận mã 03), t381 +1 (07/KH ghi tên mới). Phép thử Phân bổ t252–t256, t355, t370–t372, t376, t380 đạt.

## 3.506 — 09/11/2026 — Sao kê theo chương trình vay (TK 2)
- **Anh 09/11** "thêm chức năng sao kê danh sách theo chương trình vay"; anh chốt: ô chọn 1 CT / Tất cả · chia Chương trình › Tổ › món · cột cơ bản, món còn dư nợ, A4 ngang.
- Gói mới `js/74b-sk-ct.js` (không gian tên `SKCT`, cắm rút — tự đăng ký `SK_BC` 'ct', nhóm Thông tin tổ): ô chọn sổ sẵn CT còn dư nợ trong phạm vi (số món · dư nợ, lớn trước) — lưu `skCH().ctLoc`; bảng STT · Mã KH · Họ tên · Số KU · Ngày vay · Hạn trả · Dư nợ · Quá hạn · Khoanh · Lãi tồn; vay trực tiếp nhóm riêng; cộng tổ · chương trình · TỔNG CỘNG; theo cây lọc địa bàn Sao kê. Nguồn Mẫu 31 qua kho chuẩn (`kcGoc`), tên CT `ctNgan` + `CT_VT_TEN` như sao kê nhà đầu tư.
- Phép thử t387 (8 ý: danh mục + khổ ngang, ô chọn đủ CT, chia nhóm, tổng = Mẫu 31, chọn 1 CT, lọc đến tổ, 👁 Xem + Excel, không lỗi).

## 3.505 — 09/11/2026 — Tra cứu KH: in danh sách tổ theo lọc (TK 2)
- **Anh 09/11** (ảnh Tra cứu › danh sách tổ: "cần xuất nhanh ds tổ có xã, điểm theo ds lọc khi cần, A4 dọc, các cột cơ bản"); anh chọn: nhóm theo Xã → Điểm GD, xuất In / PDF.
- Gói mới `js/58b-tc-to-in.js` (không gian tên `TCIN`, khung `MAU_IN` — mẫu thứ 3 dùng khung): nút 🖨 In DS tổ ở đầu bảng tổ (js/58, kiểm `typeof TCIN`). In đúng danh sách đang hiện (cây lọc + ô tìm + lọc / sắp từng cột — dòng bị lọc cột không in, giữ thứ tự sắp), cột STT · Tổ trưởng · Mã tổ · Ấp / Khu phố · Hội · TV · Có DN; dòng nhóm "Xã · Điểm GD · ngày GD — n tổ", cộng từng điểm, Tổng cộng cuối; tiêu đề cột lặp mỗi trang. TV / Có DN = `KHO.tvChuan` (QT-18) như bảng trên màn.
- Phép thử t386 (7 ý: nút, A4 dọc + 7 cột, đúng danh sách lọc cột, thứ tự, nhóm + tổng, mở lại sau khi đóng, không lỗi).

## 3.504 — 08/11/2026 — Thử nhanh QT + bộ giả "giống file thật" (Đợt 2 mục 5, 6) (TK 2)
- **Thử nhanh QT** (`tests/nhanh/thu.js`, node, không trình duyệt): +10 phép — QT-19 Tổ GD (đủ vai, TT làm bảo vệ điểm không kiêm KSV, GDV chính không lái xe / bảo vệ đường, thiếu TT, dưới 3 người, bấm vai, phương án đi đường), QT-20 chọn QĐ gần nhất (đúng xã + nguồn, cùng ngày → lập sau), QT-22 danh sách đối chiếu, khung mẫu in (điền ô, mẫu chưa đăng ký). 48/48 · ~180 ms.
- **Bộ giả "giống file thật"** (`tests/gia_that.js` — biến thể gianho31, QUY_CHUAN §18.3): Thông tin tổ trưởng TÊN XÃ / THÔN TOÀN HOA + khoảng trắng thừa, "Ông  …" tổ trưởng; Mẫu 31 tên khách thừa khoảng trắng, ô SĐT / ngày sinh trống, mã tổ mất số 0. Phép thử t385 chạy app với bộ gốc và bộ giống thật, so số tổ / khách / dư nợ, tên, địa danh, các màn chính.
- **Lỗi thật bộ giả bắt được (sửa):** tên thôn TOÀN CHỮ HOA từ File Tổ trưởng / Thông tin tổ trưởng hiện nguyên chữ hoa (cây tổ, mẫu in) — cùng kiểu lỗi tên xã 3.479 nhưng thôn chưa sửa. `toNap` (js/22g): tên thôn toàn hoa → cách viết Mẫu 31 cùng mã thôn, không có thì `tenHoaDau`; tên thường giữ nguyên (bỏ khoảng trắng thừa).
- §18 chỗ dùng: `tenThon` của cây tổ — 41 file (tab Tổ, Tra cứu, KTGS, Hồ sơ, GDX, mẫu in). So đầu ra bộ gốc: t179 (bản in chuẩn khóa) 45/45, t276 (64 báo cáo) 4/4, t373 đạt — không đổi.

## 3.503 — 08/11/2026 — Khung mẫu in chung MAU_IN (Đợt 2 mục 4) (TK 2)
- **Anh 08/11** "làm đợt tiếp theo, có thể gom 1 lần tất cả".
- Gói mới `js/31b-mau-in.js` (1 không gian tên `MAU_IN`): sổ mẫu (`dangKy` / `lay`), bản in (`trang` — qua `hsoTrang`), hộp xem + bộ nút chuẩn (`hop` — mở lại an toàn sau khi đóng, `chiXem` giữ ô đang gõ), khuôn Word tải khi cần (`khuon` → `js/khuon/<tệp>.js` ghi `MAU_KHUON`), điền ô (`dien` — thêm cách khi nhãn dính chấm), ghép .docx từ khuôn file gốc (`docx` — nhiều bản ngắt trang, chân trang số trang), `word` / `wordTai`.
- **Chuyển 15/TD, 03/BB-CX (js/56b) sang khung:** khuôn `js/khuon/kt727.js` (`tools/khuon_727.py`), bỏ `kt727Khuon`, `kt7Dien`, `kt7Trang`, `kt7Word`, `KT_DOCX_THEM`; bỏ móc ở `ktDocxLam` (js/22c — lõi Word KTGS về như trước 3.498). So trước / sau: bản in HTML 15/TD, 03/BB-CX giống hệt từng ký tự; thân Word (document.xml trừ phần cài đặt trang) giống hệt — gói khai `sau: ktChamMin` giữ dòng chấm mịn KTGS.
- §18 chỗ dùng: `ktDocxLam` (mọi Word KTGS — chỉ bỏ 1 dòng móc, t179 45/45), `MAU_IN` mới chỉ 56b dùng.
- Luật QUY_CHUAN mục 9.9: mẫu mới dùng khung; mẫu cũ chuyển dần khi sửa tới.
- Phép thử: t384 (khung, 11 ý: sổ, bản in, hộp mở lại / chiXem, điền, khuôn lỗi rõ, docx 1 / nhiều bản hợp lệ) · t383 20/20 (đổi sang `MAU_IN.word`).

## 3.502 — 08/11/2026 — Đợt 1 "gọn nền" sau đánh giá kiến trúc (TK 2)
- **Anh 08/11** ("rà soát cấu trúc code, đánh giá tốc độ phát triển và sự bền vững… ok làm đi"): Đợt 1 — không đổi chức năng, không đổi code chạy.
- **Tài liệu:** `CLAUDE.md` còn luật + thứ tự đọc (lịch sử bàn giao → `docs/luu_tru/CLAUDE_LICH_SU.md`); `docs/README.md` bản đồ 68 file (A đọc khi bắt đầu · B tra khi đụng · C kế hoạch còn dở · D lịch sử); `docs/CHANGELOG.md` chỉ giữ từ 01/11 (881 → 118 KB; cũ → `docs/luu_tru/CHANGELOG_DEN_3110.md`); nhật ký vai `docs/nhat_ky/APP.md` ghi phiên 3.489–3.502.
- **Luật gói mới = 1 không gian tên** (QUY_CHUAN mục 13): `tests/js_cu.json` = 143 file có trước; file mới không khai hàm rời toàn cục — `kiem.py` thước đo "hàm rời ở gói mới" (mốc 0). Code cũ chuyển dần khi sửa tới.
- **Sổ cấu hình `D.cauHinh`:** `tools/so_cau_hinh.py` → `docs/SO_CAU_HINH.md` (176 khóa: chủ, số chỗ, file dùng, mô tả — 51 khóa lấy được mô tả từ chú thích code) + `tests/cau_hinh.json`; `kiem.py` thước đo "khóa cấu hình chưa ghi sổ" (mốc 0). Đã thử: bỏ 1 khóa khỏi sổ / bỏ 1 file khỏi danh sách cũ → báo VƯỢT MỐC.

## 3.501 — 08/11/2026 — Rà tổng thể 3.480–3.500 theo QUY_CHUAN + hồi quy định kỳ (TK 2)
- **Anh 08/11** chọn "Rà tổng thể + hồi quy định kỳ".
- **Lỗi thật (sửa):** hộp 15/TD · 03/BB-CX (js/56b) đóng rồi mở lại không hiện — `dongHop` chỉ ẩn hộp, khung cũ còn trong trang nên `kt7Hop` tưởng hộp đang mở. Nay mở lại khi hộp đã đóng hoặc đổi mẫu. Đã tìm cùng kiểu ở chỗ khác: không có.
- **§11 bàn phím:** khai báo cán bộ hộp 03 dùng bộ phím chung (`phim-chung`: Enter / Tab sang ô kế); đổi ô chỉ dựng lại bản xem, không vẽ lại khung khai báo (giữ con trỏ).
- **Rà, không phải sửa:** onclick mới 0 (dòng 22e là dòng cũ tách ra); style trong chuỗi chỉ ở khuôn in (mm — như các mẫu cũ); mẫu không gọi mẫu khác; số liệu qua KHO (đọc thẳng biến kho 0, bảng gốc 0); gói mới cắm rút (`typeof`). §18: 3.498 đổi 02/BG sang `KHO.doiChieu` — `hsoTVTo` vốn = `KHO.toVien` nên kết quả không đổi; `hsoCTMon` → `ctTenMon` cùng thân (dùng ở 25, 25b, mẫu 06a, 09a, 0hsn).
- Phép thử t383: + bàn phím hộp 03 + mở lại sau khi đóng (20/20).

## 3.500 — 08/11/2026 — KTGS: khối riêng 🏛 Hội cấp xã cho 03/BB-CX (TK 2)
- **Anh 08/11** "mẫu 03 là kiểm tra Hội nên phải trên cấp tổ, em riêng ra cho dễ kiếm" — anh chọn: khối riêng thứ 4, bỏ nút 03 ở cấp tổ.
- Thanh khối KTGS: 📅 Bắt buộc · 🎯 Đột xuất · **🏛 Hội cấp xã** · ⚙ Khai báo (`che = 'hx'`; `ktCheDo`, `ktKhoi`, `ktKhoiHTML`, `ktVeThe` thêm 1 nhánh, gói 56b cắm rút — kiểm `typeof kt7HXVe`).
- Màn 🏛 Hội cấp xã (`kt7HXVe`, js/56b): bảng Hội – xã theo lọc xã + Hội — số tổ, thôn, khách, dư nợ, nợ quá hạn (triệu, %), xếp loại tổ BC0437; mỗi dòng nút 🏛 03/BB-CX mở hộp xem / In / Word (như 3.498). Số liệu theo Kỳ đầu trang.
- Bỏ nút 03/BB-CX ở cấp tổ (khối Đột xuất, Định kỳ, Mẫu 04); 📄 15/TD giữ ở cấp tổ.
- Phép thử: t383 19/19 (khối Hội cấp xã, không còn nút 03 cấp tổ); t238 thanh 4 khối.

## 3.499 — 07/11/2026 — Giao dịch xã: chip mẫu hiện đủ (TK 2)
- **Anh 07/11** "các chip mẫu biểu tab GDX em cho hiện ra đủ hết như bên tab hồ sơ vay, hồ sơ tổ": GDX nay 14 mẫu, khung trái hẹp → dải cuộn 1 hàng (3.334) chỉ thấy 4 chip. Đổi riêng GDX: chip xuống dòng hiện đủ (`.gdx2-du`), khung hẹp thì nhóm nút Tra cứu / Xem / ⋯ xuống hàng dưới (`.gdx2-dau-du`). Hồ sơ vay / Hồ sơ tổ giữ khung cuộn ‹ › (`cnHang`).
- Rà kỹ thuật 3.498 (anh 07/11 "rà coi có đúng hướng"): 03/BB-CX bỏ khoảng trắng thừa "Hội  Đoàn…" (HOIXA); t383 thêm 2 ý khối A (Định kỳ → 15/TD, Mẫu 04 → 03/BB-CX) — 18/18.
- Phép thử t245: ý GDX đổi từ "khung cuộn có ‹ ›" sang "đủ chip, hiện hết không khuất, không nút ‹ ›".

## 3.498 — 07/11/2026 — KTGS: 15/TD + 03/BB-CX (VB 727) (TK 2)
- **Anh 07/11** (gửi 2 mẫu 727: "đưa vào phần kiểm tra giám sát"; chốt: 15/TD in toàn bộ, nợ lãi = lãi tồn, 03/BB-CX sửa IV → III, V → IV, Word dùng khuôn từ file gốc).
- Gói mới `js/56b-ktgs-727.js` (cắm rút): 📄 **15/TD** — toàn bộ tổ viên còn nợ / lãi tồn / tiền gửi (`KHO.doiChieu`, QT-22 — dùng chung 02/BG), dòng khách + dòng món, Tổng cộng, A4 ngang; 🏛 **03/BB-CX** — Hội – xã của tổ, mục I tự điền (số tổ, thôn, khách, dư nợ / NQH / khoanh triệu đồng + tỷ lệ, xếp loại tổ theo BC0437), khai báo cán bộ NH lưu `ktIn.kt03`.
- Nút ở khối B (tổ đang chọn), khối A Định kỳ (tổ đã tích), khối A Mẫu 04 (chỉ 03/BB-CX).
- Word theo khuôn gốc: `tools/khuon_727.py` → `js/khuon/kt-khuon-727.js` (nạp khi cần), `ktDocxLam` gọi `KT_DOCX_THEM[mau]` nếu có; hàng tiêu đề 15/TD lặp mỗi trang; cột số 9–10 pt cho không ngắt dòng.
- Chung: `KHO.doiChieu(t)` (js/29), `ctTenMon(m)` (js/22g) — 02/BG đổi sang dùng, kết quả không đổi (t163, t164, t180 đạt). Mẫu KTGS khóa (t179) không đổi.
- Phép thử: t383 (16 phép, có kiểm XML hợp lệ).

## 3.497 — 07/11/2026 — Dọn cấu trúc theo QUY_CHUAN (soát 07/11), không đổi chức năng
- **Anh 07/11:** "em soát lại các mẫu mới … ý anh là cấu trúc code" → em soát 6 chỗ lệch; "em làm tuần tự và gộp lên rồi tiếp không cần hỏi lại".
- **① Mục 9.4 — mẫu không gọi mẫu khác:** phần dùng chung các mẫu Phân bổ (khai báo nền ô `pb07Cach / pb07GT / pb07OK`, chữ `pb07O / pb07SoQD / pb07NgayDai / pb07Ten0`, bọc cỡ chữ `pb07Boc`, `pbNgayVN`) tách sang **`js/mau/0pb.js`**; Biểu 07 cũ (07pb) và 07/KH · 08/KH · 09/KH (07kh) cùng gọi phần chung.
- **② Mục 1 — mẫu không đọc biến giao diện:** danh sách ô khai báo truyền qua `K.ds` (js/48 `pb07DsO`), bỏ đọc `PB07.mau` trong mẫu; ô 🤖 khai `tuFn` ở mẫu; ngày đọc cấu hình qua `KHO1.doc('pb')` thay `pbDL()`.
- **③ Mục 1.2 — giao diện không tự tính:** phép tính Tờ trình 09/KH chuyển sang **js/47 `pbToTrinh` + `pbQDCuoi`** (thuần, QT-20); js/48c chỉ vẽ.
- **④ Mục 1.3 — tách lớp:** 👥 Tổ giao dịch tách khỏi js/26b sang **`js/26c-gdx-to.js`** (dữ liệu · nghiệp vụ thuần `g4KiemTo / g4Dong03II / g4PaGan / g4VaiDoi` (QT-19) · giao diện); js/26b chỉ còn mẫu in (gọi 26c có kiểm `typeof` — cắm rút).
- **⑤ Mục 4 — sổ QT:** thêm **QT-19** thành phần Tổ giao dịch, **QT-20** Tờ trình 09/KH, **QT-21** 07/KH · 08/KH dùng chung phân bổ, Biểu 07 cũ giữ.
- **⑥ Mục 11 — bàn phím:** khung Tổ giao dịch: Enter / Tab ô tên kế, Shift lùi, ô cuối Enter thêm người, vẽ lại vẫn giữ con trỏ; Tờ trình 09/KH: Enter / Tab ô đề nghị dòng kế.
- **Kiểm:** 14 bản in (Biểu 07 cũ, 07/08/09KH, 03/06/07/09/10/11/14/15/GDX, 03/GDX có tổ, Nhiệm vụ) **trùng từng ký tự** trước / sau dọn; t381 +2 (bàn phím, `pbToTrinh` thuần), t382 +3 (bàn phím ×2, QT-19 thuần).

## 3.496 — 07/11/2026 — Giao dịch xã: Tổ giao dịch trực quan (03/GDX) + 📘 Nhiệm vụ Tổ giao dịch
- **Anh 07/11:** "mẫu 03 cho chọn trực quan, 1 số quy tắc em đọc kỹ VB — ví dụ tổ trưởng tổ GD kiêm bảo vệ"; "tạm cứ cho khai thủ công tất cả các thành viên"; "thêm 1 phần in nhiệm vụ … các thành viên tổ giao dịch tóm gọn để thực hiện"; "1 tờ chung bố trí gọn, đủ nhiệm vụ, chữ nhỏ" → "Được code".
- **👥 Tổ giao dịch** (js/26b, mục `g4to` của 03/GDX và Nhiệm vụ): mỗi người 1 dòng gõ tên (gợi ý từ danh sách cán bộ) + chip vai Tổ trưởng · KSV · GDV chính · GDV · Lái xe · BV đường · BV tại điểm; 1 Tổ trưởng, 1 GDV chính (bấm ở người khác tự chuyển); PA 1/2/3 theo 04/GDX gán lái xe, bảo vệ đường; ⭐ lưu / chọn lại tổ hay dùng (không chụp vào nhật ký in); tổ trống lấy sẵn Tổ trưởng · KSV · GDV của 12/GDX, khai xong đồng bộ ngược 12/GDX (ô chọn 12/GDX hiện cả tên khai tay — `gdxCB` js/26).
- **Kiểm tra quy tắc VB 4368** (mục II.2, II.7 — cảnh báo, không chặn): < 3 người; thiếu Tổ trưởng / GDV chính (đỏ), KSV (vàng); Tổ trưởng bảo vệ tại điểm + kiêm KSV (đỏ); GDV chính lái xe / bảo vệ đường (đỏ, là người áp tải); thiếu lái xe / bảo vệ đường / bảo vệ tại điểm; lái xe = bảo vệ; trùng tên.
- **03/GDX tự điền:** Phần I áp tải = GDV chính, lái xe, bảo vệ, phương tiện / biển số, công cụ hỗ trợ (khai 1 lần), nơi đi / đến (trụ sở PGD ↔ điểm GD, chọn để chấm); Phần II mỗi (người, vai) 1 dòng + CCDC theo vai (chọn để trống); quá số dòng thì tờ 2 dài thêm.
- **📘 Nhiệm vụ Tổ giao dịch** (chip mới, A4 dọc 1 mặt, chữ 8,5 pt — 9 / 9,5 pt cảnh báo sang mặt 2): quy định chung 4 ý + bảng 6 vai × ① trước khi đi ② tại điểm ③ sau phiên, tên thành viên cạnh vai; tóm tắt VB 4368 mục II, III.
- **Phép thử:** `tests/t382.js` (mới, 24).

## 3.495 — 07/11/2026 — Giao dịch xã: rà 03/GDX theo mẫu gốc
- **Anh 07/11:** "em rà mẫu GDX làm mẫu 03". So với VB 4368 trang 34–35: ô Lái xe — Nơi đi / Nơi đến mỗi nơi + 2 dòng chấm; Phần II mặc định tờ 1 = 1 dòng, tờ 2 = 8 dòng + chỗ ký (như mẫu trắng; lựa chọn 1|8 · 3|8 · 1 tờ 4 dòng); dòng trống Phần II cao 15 mm, Phần I 8 mm.
- **Sửa lỗi CSS** (js/26b): chiều cao dòng riêng từng bảng (03, 10, 11, 14/15/GDX) bị luật chung `table.g4-b tbody tr` đè → nay đúng chiều cao đặt; mọi mẫu vẫn trọn trang (t380).

## 3.494 — 07/11/2026 — Phân bổ KH: 07/KH · 08/KH · 09/KH theo QĐ 4686
- **Anh 07/11:** QĐ 4686/QĐ-NHCS ngày 21/10/2026 (thay QĐ 86/2014) + mẫu trắng Biểu 05, 07, 08, 09/KH. Anh chốt: "Biểu 07 cũ vẫn giữ, không được bỏ, tạo thêm mẫu mới — để in lại cái cũ khi cần"; "mẫu 09 khi trình sẽ lấy số dư của chương trình, QĐ trước đó, là 1 quy trình ngược của phân bổ"; 01/02/03 làm sau; "em làm 1 lần tất cả".
- **07/KH** (QĐ Ban Đại diện HĐQT xã …/QĐ-BĐD, căn cứ QĐ 56/QĐ-HĐQT · QĐ 4686 · QĐ tỉnh · Nghị quyết xã, Điều 1–3, TM. Ban Đại diện – Trưởng ban) và **08/KH** (QĐ Giám đốc PGD …/QĐ-NHCS khi được Nghị quyết xã giao): `js/mau/07kh.js`, dùng chung số liệu phân bổ + chặn khớp QĐ (QT-16) + hộp xem / In / PDF / Word của Biểu 07; chọn mẫu ở đầu hộp (nhớ lần chọn, mặc định Biểu 07 cũ). Bảng thôn → CT: Số tăng trưởng (tăng/giảm) · Số dư nợ năm; chip "đủ các thôn" (mặc định chỉ thôn có tăng / giảm như Biểu 07 cũ — `pbBieu07DL` thêm `apDu`). Cỡ chữ mặc định 13,5 (vừa 1 trang QĐ).
- **Khai báo riêng** 3 mẫu mới lưu `ch.bKH` (tách `ch.b07` của Biểu 07 cũ); số / ngày QĐ 56 và QĐ 4686 điền sẵn (⌨ sửa được); Nghị quyết xã, số văn bản, Trưởng ban, Giám đốc: để chấm hoặc khai.
- **📤 Tờ trình 09/KH** (`js/48c-pb-to-trinh.js`, mục thứ 5 tab Phân bổ): chọn năm · xã · nguồn; mỗi CT có QĐ: Số tăng trưởng đã giao = cộng dồn tăng / giảm các QĐ trong năm (sửa tay được, ↺ bỏ), KH hiện tại = Đến 31/12 QĐ gần nhất, dư nợ thực tế Mẫu 31 kỳ mới nhất + KH còn trống (tham khảo), Đề nghị điều chỉnh anh gõ, Số dư nợ năm = KH + đề nghị; lưu `KHO1 'pb'.tt`; in tờ trình căn cứ QĐ gần nhất của tỉnh, danh mục chỉ CT có đề nghị (hoặc đủ CT); bản chụp đã in `pb.b09`.
- **Không đổi:** Biểu 07 cũ (bản in y hệt — t253 · t256 đạt); `pb07Lap` chỉ tách hàm bọc cỡ chữ `pb07Boc` (dùng chung), `pb07OK` đọc danh sách ô theo mẫu đang chọn.
- **Phép thử:** `tests/t381.js` (mới, 22).

## 3.493 — 07/11/2026 — Giao dịch xã: 8 mẫu GDX theo VB 4368
- **Anh 07/11:** "các mẫu nào dựng nhanh đơn giản em cứ dựng theo đúng chuẩn gắn mẫu đã làm, mẫu 12 đã làm ổn rồi". VB 4368/HD-NHCS hiệu lực 01/10/2026 (Phụ lục II, 15 mẫu 01–15/GDX).
- **Mẫu mới** (`js/26b-gdx-4368.js`, cắm vào js/26 qua `GDX_THEM`): 03/GDX Bảng kê theo dõi GDX (A4 ngang, 2 tờ — Phần II tờ 1 · tờ 2 chọn số dòng) · 06/GDX Giấy đề nghị tiếp quỹ kiêm tạm ứng tiền và thẻ TK · 07/GDX Nội dung phổ biến cho KH vay vốn (chữ cố định, SĐT PGD khai 1 lần) · 09/GDX Báo cáo thẻ TK tại điểm (A4 ngang) · 10/GDX Bảng kê kiểm quỹ cuối phiên · 11/GDX Biên bản thẻ TK hỏng, mất · 14/GDX Phiếu xuất kho · 15/GDX Phiếu nhập kho. Bố cục / chữ / cột theo mẫu trong VB; ô không có thông tin để chấm (dòng chấm tự lấp đủ chỗ, không tràn), không tự tạo số.
- **Dùng chung với 12/GDX** (cùng phiên): 2 dòng tên cơ quan đầu mẫu, điểm GD (khối LỌC ĐỊA BÀN), ngày GD, GDV · KSV · Tổ trưởng tổ GD — đổi ở mẫu nào cũng áp cho các mẫu kia.
- **js/26 (móc chung):** `GDX_THEM` + 7 chỗ gọi (gdxChup / gdxDung / gdxMucHTML / gdxTom / gdxThanhHTML / gdxXem / gdxTenFile); `gdxRuotHTML` lấy điểm theo `m04 ? ma04 : m12SelectedDiem`; `gdxDoiMau` tự chọn điểm theo `cap==='diem'` (như cũ với 04/TD, 12/GDX, Bảng kê). Mẫu cũ không đổi.
- **Chưa làm (để sau, anh 07/11):** 01, 02, 04, 05, 13/GDX; 08/GDX lấy bản chuẩn bên Giao ban.
- **Phép thử:** `tests/t380.js` (mới, 19 — gồm đếm trang khi in: 03 = 2 tờ, còn lại 1 trang).

## 3.492 — 07/11/2026 — Word 10A khóa trang như bản in (TK 2)
- **Anh 07/11:** "làm tiếp đi" (phương án 1 — khóa trang 10A cho cả Word; 3.454 khóa chỉ áp bản in vì Word khi đó chưa theo bản in).
- `hsoDocx` (js/25b, khối nền ô): lớp `tr-sang-in` → ngắt trang cứng cả Word; bảng có `data-cao-w` → chiều cao hàng riêng cho Word. `js/mau/10a.js`: khung tổ viên Word thấp hơn bản in **0,5 mm / hàng** (`HSO_10A_CAO_W`, js/25) — bù phông Word / LibreOffice rộng hơn trình duyệt (~2 dòng ở trang 2); chữ trong ô không bị cắt.
- Kết quả (LibreOffice): Word 10A **4 trang**, trang 3 "b) Tổ phó", trang 4 "III." — cả khi tên Trưởng ấp / Thư ký dài (khung bớt hàng).
- `t358` (Word: 2 chỗ ngắt cứng, hàng Word thấp hơn bản in).

## 3.491 — 07/11/2026 — Word 07b, BBLV đúng số trang (TK 2)
- **Anh 07/11:** "gộp và làm tiếp" — 2 mẫu còn lệch sau 3.490.
- `hsoDocx` (js/25b), chỉ khối nền ô: bảng ghi cỡ chữ / giãn dòng trên thẻ bảng (07b lịch trả nợ 12 pt) → Word theo đúng (trước: chữ 14, dòng cao hơn → dư 1 trang); khối "không cắt giữa trang" (`break-inside:avoid` — BBLV tình huống) → Word giữ liền các đoạn (`keepNext` / `keepLines`).
- Kết quả (LibreOffice, Bản mẫu): **17/17** mẫu nền ô Word cùng số trang bản in. Mẫu không nền ô vẫn xuất như cũ.
- `t379` thêm 2 kiểm tra.

## 3.490 — 07/11/2026 — Word các mẫu nền ô giống bản in (TK 2)
- **Anh 07/11:** "gộp và code tiếp" (kế hoạch Word giống bản in).
- **Hiện trạng đo:** hàm xuất Word `hsoDocx` (js/25b) chỉ đọc lớp (`c`, `j`, `thut`, `s14`…), bỏ qua style viết thẳng mà mẫu nền ô dùng → Word canh trái hết, không thụt dòng, chữ 13, giãn dòng tự động; 3/17 mẫu lệch số trang.
- **Sửa (chỉ trong khối nền ô `.om-goc` / `.om-co`; mẫu khác xuất như cũ — so Word Sổ hộ vay, Phê duyệt NH, 01/BG, 02/BG cũ ↔ mới giống hệt từng byte):** đọc canh lề, thụt đầu dòng, lề trái, cỡ chữ thân mẫu / từng đoạn / từng chữ, nén chữ; giãn dòng → **cố định đúng pt** (CSS 1,15 = 1,15 × cỡ chữ; Word "1,15" cao hơn ~15 %); cách đoạn gộp như bản in (lấy số lớn, không cộng), không nhận cách âm; dòng 1 dòng có dãy chấm → bớt chấm cho vừa (Word không nén chữ); hộp "Mẫu số…" neo trên–phải → khung nổi; khối chú thích neo đáy → khung đáy trang; ô nhiều dòng (chữ phủ dòng chấm ẩn) → đoạn chữ + dòng trống cho đủ; bảng không khai `data-w` → lấy cột theo bản in (trước: cột rộng 0, bảng phình nhiều trang).
- **Kết quả (LibreOffice đếm trang, Bản mẫu):** 15/17 mẫu Word = bản in (trước 14/17 nhưng chữ 13, canh trái). Còn lệch: **07b** Word +1 trang (dòng trống cuối bảng lịch trả nợ tràn), **BBLV** bản mẫu (tờ hướng dẫn) Word −1 trang (lệch từ trước). Khóa trang 10A vẫn chỉ áp bản in (Word dài hơn ~2 dòng ở LibreOffice → khóa sẽ thành 5 trang).
- Lớp cách đoạn có sẵn (`tr` / `tr2` / `tr3`, `sau` / `sau2` — Thông báo KH dư nợ 07pb) vẫn ưu tiên như hàm cũ (hồi quy đủ bắt ở `t253`).
- Phép thử mới `t379`. Hồi quy đủ.

## 3.489 — 06/11/2026 — Tab Tổ mở lần đầu dưới 300 ms (TK 2, Đ6 kế hoạch dọn)
- **Kế hoạch dọn** (`docs/KE_HOACH_DON_NEN.md` mục 8, anh duyệt 04/11 làm tuần tự; anh 06/11 "gộp rồi làm tiếp"): Đ6 còn thiếu — tab Tổ lần đầu ~350 ms (3.477), mục tiêu < 300 ms.
- **Đo** (máy ảo, bộ giả 25.000 khách `tests/gia31`, mở tab Tổ cấp PGD): lần đầu `toKhach` mỗi tổ bị tính **2 lần** (danh sách tổ viên phạm vi `toTVPV` + bảng số PGD `toSoTo`); `skNhomDH` luôn tính ngày chuyển QH (phiên điểm GD) kể cả món đến hạn còn xa; hạn CCCD mỗi khách tính 2 lần.
- **Sửa:** ghi nhớ CHỈ trong 1 lần vẽ thẻ tổ (`TO_KH_TAM`, js/22gb `toVeThe` → `toVeThe0`; js/22h `toKhach` → `toKhach0`; js/22g `toCCCDHan` → `toCCCDHan0`) — xong lần vẽ là bỏ, không giữ số sang lần sau (lý do TK 3 không ghi nhớ lâu dài vẫn giữ). `skNhomDH` (js/22h): đến hạn ngoài 2 nhánh → 0 ngay (đổi thứ tự xét, kết quả như cũ).
- **Kết quả** (cùng máy, 3 lượt): lần đầu **312–333 → 173–273 ms**; các lần sau ~120–140 ms như cũ. **So cũ ↔ mới:** HTML tab Tổ cấp PGD, cấp xã, 4 tổ giống hệt từng ký tự.
- **Sửa lỗi có từ 3.474–3.476** (hồi quy đủ phát hiện ở `t147`, `t229` — có cả trên 3.488): menu nhỏ `moMenuTL` (js/11) gọi qua `data-lenh` → `ev.currentTarget` là cả trang → "getBoundingClientRect is not a function", menu không định vị được; nay lấy đúng nút được bấm.
- Phép thử mới `t378` (có / không ghi nhớ bằng nhau 60 tổ; `skNhomDH` = công thức cũ 301 món × 3 mốc kỳ). Hồi quy đủ.

## 3.488 — 06/11/2026 — Khung xem trước: mất dấu chữ HOA dòng đầu trang (TK 3)
- **Anh 06/11** (ảnh khung xem BBLV: "CONG HOA XA HOI CHU NGHIA VIET NAM"): "in ra có dấu đầy đủ, em xem lại bản view, nêu lõi sửa cho chuẩn".
- **Lõi:** bộ in chuẩn (js/05, `TR_CSS`) đặt vùng nội dung mỗi trang `.tr-nd` là `overflow:hidden`, mép trên đúng bằng đầu dòng thứ nhất. Dấu trên chữ HOA (Ộ, Ò, Ã, Ủ, Ĩ, Ệ) nhô cao hơn khoảng dòng (dòng 1,15) → phần nhô bị cắt. Trên máy Windows (phông Times New Roman, chỉ số ascent thấp hơn phông Linux) dấu mất hẳn ở khung xem; bản in không cắt nên vẫn đủ dấu. Dòng chữ thường (Độc lập…) và tiêu đề có lề trên không bị.
- **Sửa chung (mọi mẫu dùng bộ in chuẩn):** `.tr-nd` bỏ `overflow:hidden`, thay `clip-path:inset(-3mm 0 0 0)` — trái · phải · dưới vẫn cắt như cũ (bảng rộng, chống tràn trang), riêng mép trên chừa 3 mm (nằm trong lề trang ≥ 15 mm, trống); `display:flow-root` giữ khối riêng như cũ (lề không gộp). Chia trang, số trang, bản in không đổi (t179 chuẩn khóa 45/45).
- Phép thử t366 thêm ý: mép trên không cắt, mép dưới vẫn cắt.

## 3.487 — 06/11/2026 — BBLV: gạch dưới tiêu ngữ chuẩn (TK 3)
- **Anh 06/11** (ảnh đầu BBLV có dòng "--------"): "em gạch chuẩn dưới tiêu ngữ".
- Dòng gạch "--------------------------------" dưới tiêu ngữ thay bằng **kẻ liền mảnh 0,5 pt, dài đúng bằng dòng "Độc lập – Tự do – Hạnh phúc"** (theo thể thức văn bản — Nghị định 30/2020), cùng cách các mẫu khác đang dùng (`hsoKe` + `omRong` đo bề rộng chữ 13 pt đậm — như 01/TĐCK, quốc hiệu `hsoQH`). In / PDF / Word cùng 1 đường kẻ. 06A không có quốc hiệu nên không đổi.
- Vẫn 1 trang / biên bản (t366 đạt).

## 3.486 — 05/11/2026 — Hồ sơ vay › BBLV / 06A: chọn món theo cả Hội; bảng chọn món hiện đủ cột (TK 3)
- **Anh 05/11** (ảnh Hồ sơ vay › BBLV): "chỗ này khi lọc Hội nên cho hiện cả Hội ra luôn" · "có chỗ chọn" · "cột STT nhỏ lại, cho hiện đủ cột".
- **Lọc tới Hội / điểm GD / xã, ô tổ để "— Tất cả tổ —"** → bảng chọn món hiện hộ còn nợ của **mọi tổ trong phạm vi** (dòng nhóm "Tổ · ấp — n hộ", xếp xã › Hội › tổ); nút nhóm (Nợ quá hạn, Khoanh, 3T KHĐ…), Tích hết, tìm, đếm chạy trên cả Hội; bản xem / In / PDF / Word gộp biên bản các tổ có món đã tích (mỗi hộ 1 BBLV; 06A mỗi món 1 phiếu), tên file theo phạm vi. Chọn 1 tổ ở ô tổ → như cũ (chỗ chọn: ô tổ của bộ lọc). Không còn nhắc "Chọn 1 tổ" cho 2 mẫu này khi đã chọn tới Hội.
- **Bảng chọn món đủ cột:** luật CSS chung "cột đầu bảng dính, rộng tối thiểu 150px" (css/app.css dòng ~1175, cho bảng thường) làm cột ô tích rộng 150px → bảng tràn, mất cột Lãi tồn / Tình trạng. Bỏ luật đó riêng cho `.hsn-bang`; cột STT hẹp lại, lề ô 4px, Tình trạng nhiều chip tự xuống dòng; ẩn Số KU khi khung < 680px.
- **Kỹ thuật:** `HSN.pvTo` (tổ trong phạm vi qua `KHO.dsTo` + `pvLoc`), `HSN.ds` nhận mảng tổ, `HSN.tHien`, `HSN.pvNhieu` → `hsoLap` (js/25b) gộp như 3.484; js/25c bỏ nhắc chọn tổ khi mẫu `nhieuTo` có phạm vi. t377 thêm 2 ý.

## 3.485 — 05/11/2026 — Sổ quy tắc tên: thêm BBLV, 06A (TK 3)
- **Anh 05/11:** "ok theo em" (đề xuất thêm 2 mẫu vào sổ quy tắc tên).
- `TC.loaiMau` (js/49) thêm `06a → 06A`, `06atd → 06ATD`, `bblv → BBLV`: **chữ trong tên file giữ như cũ** (trước đây tự suy ra đúng chữ này), nay được nhận là **mẫu hồ sơ vay** → bản scan BBLV / 06A đã ký gắn khách lưu vào thư mục **Hồ sơ vay** (trước: Hồ sơ scan).
- Chỗ dùng sổ: tên file Scan / Hồ sơ vay (`tcLoaiMau`), nơi lưu Scan (`sxLaHSV` js/41). Mẫu khác không đổi. Phép thử: tests/nhanh (tcLoaiMau), t207 thêm ca scan BBLV / 06A.

## 3.484 — 05/11/2026 — BBLV / 06A: in 1 lần theo Hội đoàn thể (nhiều tổ) (TK 3)
- **Anh 05/11:** "anh cần in 1 theo Hội đoàn thể hoặc từng tổ".
- **Tab Tổ:** danh sách nhiều tổ (chọn Hội / xã / toàn PGD + chip Nợ quá hạn / Nợ khoanh / 3 tháng KHĐ) → 📄 BBLV / 📄 06A → hộp có nút **🖨 In 1 lần cả danh sách: <phạm vi> — n tổ · m hộ**; vẫn chọn được từng tổ như 3.483. Tổ xếp Xã › Hội › tên tổ.
- **Hồ sơ vay chế độ nhiều tổ** (`HSO.nhieu`): cột trái thay bảng chọn 1 tổ bằng khung tóm tắt (từng tổ: số hộ · số món), ô In 2 mặt, nút **↩ Về từng tổ**; bản xem / In / PDF / Word gộp đủ biên bản (mỗi hộ 1 BBLV; 06A mỗi món 1 phiếu) của mọi tổ, tên file theo phạm vi. Đổi tổ ở bộ lọc → tự về chế độ 1 tổ.
- **Kỹ thuật:** `hsoLap` (js/25b) — mẫu có đặc tính `nhieuTo` (BBLV, 06A) + `HSO.nhieu` → lập `M.lap` từng tổ rồi nối `x.ds`; `HSN.tuTo` nhận mảng tổ; `HSN.nhieuHTML` khung tóm tắt; lệnh `hsn.boNhieu`, `to.hsnCa`. Mẫu khác không đổi (không có `nhieuTo`). t377 thêm 5 ý.

## 3.483 — 05/11/2026 — Tab Tổ → BBLV / 06A tích sẵn theo loại nợ (TK 3)
- **Anh 05/11:** "em liên kết 2 biên bản qua bên tab Tổ luôn" (bước 2, sau 3 chip riêng 3.482).
- **Nút 📄 BBLV · 📄 06A** ở đầu danh sách tab Tổ khi đang chọn chip Nợ quá hạn / Nợ khoanh / 3 tháng KHĐ (cả danh sách 1 tổ lẫn phạm vi xã / Hội / toàn PGD).
  - Danh sách 1 tổ → mở thẳng Hồ sơ vay: đúng tổ, đúng mẫu, **tích sẵn mọi món đúng loại nợ đang lọc** (cờ `f.qh` / `f.kn` / `f.khd` của bộ chọn món HSN — cùng nguồn với bảng chọn món), giữ kỳ đang xem.
  - Danh sách nhiều tổ → hộp chọn tổ (tên tổ · số hộ); Hồ sơ vay lập theo từng tổ, in xong quay lại chọn tổ tiếp.
- **Kỹ thuật:** `HSN.tuTo(mẫu, tổ, loại)` (js/mau/0hsn.js, dùng chung 2 mẫu); tích sau khi Hồ sơ vay đổi tổ / mẫu qua `HSO_DEN.ap` (js/25c — `hsoVe` đổi tổ tạo `HSO` mới nên tích trước bị mất). Nút + hộp ở js/22gb (`toHsnNut` / `toHsnMo` / `toHsnChon`), danh sách phạm vi js/22h (`toHsnDsTo`). Lệnh `to.hsn` · `to.hsnChon` (data-lenh).
- Chỗ dùng `HSO_DEN` (KTGS Mẫu 06 → 06A, `hso06aMo`) giữ nguyên: vẫn đặt người vay + món như cũ (t366 đạt). Phép thử t377 thêm 6 ý.

## 3.482 — 05/11/2026 — Tab Tổ: chip lọc Nợ quá hạn · Nợ khoanh · 3 tháng KHĐ riêng (TK 3)
- **Anh 05/11:** "làm từng bước, trước tiên em làm chip lọc các loại Nợ quá hạn, Nợ khoanh, 3 tháng KHĐ riêng, hiện tại chung 1 chip" (bước 1 của việc lọc + in theo Xã · Hội · Tổ, rồi lập BBLV / 06A hàng loạt).
- **Tách** chip "Có nợ cần xử lý (QH · khoanh · KHĐ)" (nhóm Cần xử lý, `TO_LOC` js/22g) thành 3 chip: **Nợ quá hạn** (dư nợ quá hạn > 0) · **Nợ khoanh** (nợ khoanh > 0) · **3 tháng KHĐ** (món không giao dịch 3 tháng — `slKHD`, như cũ). Số trên chip = số khách.
- Dùng ở mọi phạm vi bộ lọc (toàn PGD / xã / điểm GD · Hội / 1 tổ) — danh sách, In, Excel theo chip đang chọn như các chip khác.
- Chỗ dùng chip cũ `xl`: chỉ danh sách `TO_LOC` + nhóm `TO_LOC_NHOM` (đã kê, không phép thử / báo cáo nào gọi theo mã). Phép thử mới t377.

## 3.481 — 05/11/2026 — Bản in: bỏ tô nền dòng tiêu đề bảng (TK 3)
- **Anh 05/11:** "dòng tiêu đề không cần fill màu, in ra hơi rối, các mẫu khác cũng vậy nên bỏ".
- **Bỏ nền `th`** ở mọi mẫu in có tô: BBLV bảng nhiều món (js/mau/bblv.js, nền xám 3.480), Mẫu 12 / Mẫu 04 GDX (`.m12-table th`, js/26), sao kê cấp Hội (js/22h), tóm tắt KTGS (js/71), nội dung họp giao ban (js/88, 3 bảng), thông báo kết luận (js/89, 2 bảng). Tiêu đề vẫn đậm, canh giữa.
- **Giữ nguyên:** thanh xanh A- / B- / C- của 01/TGTV (đúng mẫu NHCSXH); màu dòng nhóm / tổng trong sao kê, thông tin tổ (không phải dòng tiêu đề); màu trên màn hình app.
- **Chuẩn khóa:** ghi lại `tests/chuan/gdx_m04.html`, `gdx_m12.html` (anh duyệt đổi) — t179 45/45.

## 3.480 — 05/11/2026 — Hồ sơ vay › BBLV: mặc định in 1 mặt; sửa tắt 2 mặt vẫn in 2 mặt (TK 3)
- **Anh 05/11:** "mẫu BBLV in 1 mặt mặc định cho an toàn" · "do hiện tại bị lỗi có 1 số trường hợp tắt in 2 mặt vẫn ra 2 mặt".
- **Nguyên nhân lỗi:** bấm ô ☐ In 2 mặt (06A, BBLV — bộ chọn hộ HSN js/mau/0hsn.js) chỉ ghi lựa chọn, **không vẽ lại khung xem trước** → 🖨 In in đúng khung đang hiện (bản cũ 2 mặt, có trang trắng chèn).
- **Sửa:** bấm ô → vẽ lại khung xem trước ngay (06A cũng hết lỗi này). **BBLV có công tắc riêng** `bblvHaiMat` — **chưa khai = 1 mặt**; bản in BBLV gắn cờ 1 / 2 mặt cho bộ in chuẩn (đặc tính mẫu `haiMat`, `hsoLap` đọc chung). 06A và KTGS vẫn dùng công tắc In 2 mặt cũ (không đổi). Sổ cài đặt: thêm khóa `bblvHaiMat`.
- **Đơn vị tiền** (anh 05/11 "số tiền vay hiện đơn vị đồng"): BBLV dạng bảng (nhiều món) ghi "; đơn vị: đồng" ở tiêu đề mục 1 (cột Số tiền vay, Nợ gốc, Nợ lãi); dạng 1 món vẫn ghi "… đồng" sau từng số. Vẫn 1 trang.
- **Bảng nhiều món gọn hơn** (anh 05/11 "bảng tốn nhiều dòng quá"): số KU 9pt không bẻ dòng, mục đích + 3 ngày 9pt, lề ô nhỏ, cột chia lại → mỗi món còn 3 dòng (đúng 3 ngày).
- **Tình trạng ghi ngắn** (anh 05/11 "không cần diễn giải số tháng"): Nợ quá hạn · Nợ khoanh · 3 tháng KHĐ · Lãi tồn — hàm riêng `bblvTT` (js/mau/bblv.js, anh "dùng hàm riêng cho các loại đặc thù"); `HSN.nhan` dùng chung (bộ chọn món 06A / BBLV) giữ nguyên.
- **Bảng chuẩn trình bày** (anh 05/11 "tiêu đề canh giữa đều đẹp… theo quy chuẩn ngân hàng"): tiêu đề in đậm, canh giữa cả ngang lẫn dọc, nền xám nhạt; ô canh giữa theo chiều dọc; tiền canh phải, ngày canh giữa, "Cộng" canh giữa; cột chia lại (TT 7 · CT·KU 28 · Mục đích 24 · Số tiền vay 22 · Ngày 18 · Nợ gốc 22 · Nợ lãi 17 mm · Tình trạng phần còn lại) → số trăm triệu không tràn cột.
- **Bỏ số tháng nợ trên biên bản** (anh 05/11 "quá cụ thể"): dạng 1 món dòng "- Tình trạng:" bỏ "(≈ N tháng)", nhãn thống nhất với bảng: ☐ Nợ quá hạn ☐ Nợ khoanh ☐ 3 tháng KHĐ ☐ Lãi tồn (cả bản trắng). Nút lọc trên màn hình (Lãi > 3T · 6T · 12T) giữ nguyên để CB chọn món — không in ra biên bản.
- **Phép thử** t366: mặc định 1 mặt (không trang trắng), ô bỏ tích sẵn; tích → chèn trang trắng, công tắc KTGS không đổi; bấm ô → khung xem trước đổi ngay.

## 3.479 — 05/11/2026 — Sửa: tên xã viết hoa đầu từ (TK 3)
- **Anh 05/11:** "sao tên xã lại viết hoa hết, phải viết hoa đầu từ như trước".
- **Nguyên nhân** (lỗi của 3.470 / 3.472): tên xã lấy ưu tiên File Tổ trưởng — cột TENXA của file này ghi **toàn chữ hoa** ("PHƯỜNG GIA LỘC") → mọi tab hiện tên xã chữ hoa.
- **Sửa** (lõi `slXaTenTu`, js/22): đếm phiếu tên **không phân biệt hoa thường** (thứ tự ưu tiên giữ nguyên: File Tổ trưởng → Mẫu 31 → danh bạ → danh mục); hiển thị cách viết có chữ thường (Mẫu 31 — viết hoa đầu từ); chỉ có bản toàn chữ hoa → tự viết hoa đầu từ.
- **Phép thử:** t373 thêm 2 ý (File Tổ trưởng chữ hoa → hoa đầu từ; bộ số liệu không còn tên xã toàn chữ hoa).

## 3.478 — 05/11/2026 — Phân bổ KH: báo đứt chuỗi QĐ (TK 3)
- **Anh 05/11:** "khi nhập KH cơ bản sẽ liền mạch nhưng đôi khi có vài chương trình bị đứt quãng, không khớp — nguyên tắc luôn theo QĐ mới nhất, và báo bị đứt chênh ở QĐ nào, chương trình nào".
- **Lõi** `pbDutChuoi(dsQD, năm, ngưỡng)` (js/47, chạy được trong node): theo (xã, chương trình, nguồn) trong năm, QĐ theo ngày rồi lúc ghi — Đã giao của QĐ sau khác Đến 31/12 của QĐ trước (QĐ trước không ghi Đến 31/12 → Đã giao + Tăng/giảm) quá ngưỡng lệch (⚙ ngưỡng đối chiếu, mặc định 1 triệu) → 1 dòng: QĐ bị đứt · QĐ trước · chương trình · xã · nguồn · Đã giao · Đến 31/12 trước · chênh. **Chỉ báo — KH vẫn theo QĐ mới nhất** (không đổi cách tính Diễn biến).
- **Bảng ⚠ Đứt chuỗi QĐ** (js/48b `pbDutHTML`): cuối danh sách 📋 Quyết định (mọi năm) và đầu 📈 Diễn biến (theo năm + bộ chọn xã / chương trình / nguồn); bấm dòng = ✎ sửa QĐ đó. Bảng cơ bản: dòng có đứt ghi **⚠ đứt ±x** (dòng tổng cộng dồn); **Tách từng QĐ**: ô QĐ bị đứt tô màu, rê chuột thấy chênh. In có bảng; Excel thêm sheet `Dut chuoi`.
- **Lưu QĐ:** câu hỏi "n dòng đứt chuỗi" nay liệt kê từng dòng: chương trình · xã · Đã giao khác Đến 31/12 QĐ trước bao nhiêu.
- **Phép thử** mới `t376` (6 ý lõi + 8 ý màn); t255 thêm sheet Excel.

## 3.477 — 05/11/2026 — Tab Tổ mở nhanh hơn (TK 3, Đ5 + Đ6 kế hoạch dọn)
- **Đ6 — đo lại** (máy ảo, bộ giả 25.000 khách `tests/taogia.py`, Mẫu 31 hai kỳ): mở tab Tổ lần đầu **470 ms**, các lần sau ~160 ms. Đo từng hàm: `toTV` (danh sách tổ viên mỗi tổ, gọi 60 lần) chiếm phần lớn lần đầu — với mỗi khách lại lọc **toàn bộ** dòng Mẫu 31 của tổ để tìm dòng của khách đó (tăng theo bình phương số khách / tổ) và tính lại danh sách KHĐ cho từng tổ.
- **Sửa** (js/22g `toTV`): gom dòng theo khách 1 lần / tổ; danh sách KHĐ tính 1 lần / kỳ (`K._khd`). Kết quả không đổi (cùng thứ tự dòng). Sau sửa: lần đầu **~350 ms**, các lần sau **~150 ms** (dưới ngưỡng 300). Không ghi nhớ `toKhach` (nhiều tab dùng chung, ghi nhớ dễ lệch số khi dữ liệu đổi).
- **Đ5 — rà lại:** đã xong từ trước — Theo dõi nợ đã gỡ (3.399), mini Giao dịch xã đọc qua `KHO`, thước đo `kiem.py` "đọc thẳng biến kho" = 0, "đọc thẳng bảng gốc" = 0. Phần đọc sâu kỳ riêng của tab (KTGS, Sao kê, Tổng hợp) là thiết kế "kỳ là của tab" (RA_SOAT_KHO_2410 mục 4) — làm khi sửa tab đó.

## 3.476 — 05/11/2026 — Dọn: bỏ onclick viết thẳng đồng loạt (TK 3, Đ4 kế hoạch dọn — phần 3)
- **Công cụ `tools/doi_onclick.py`**: chuyển dạng chuẩn `on<sự kiện>="[dongHop();]HÀM(tham số…)"` (tham số: chuỗi từ biểu thức, chữ, số, true / false / null, this.value / this.checked / this / event) → `data-lenh="<khối>.<lệnh>"` + `data-a1…`, sinh khối `gdDangKy('<khối>', gdLenh({…}))` cuối file — mỗi lệnh gọi **đúng hàm cũ**, đúng kiểu tham số. `dongHop()` trơn → lệnh chung `hop.dong`. Bỏ qua (giữ nguyên): `event.stopPropagation()`, chuỗi có `.replace(/'/g…)`, tham số ghép thô, câu lệnh gán / nhiều lệnh, chú thích, và **hàm mà chỗ khác tra theo chữ onclick** (chonDong, doiNgan, doiCD, ktKHXepLai…, boChonHS, quetThemHang, ccMo).
- **Chạy cho 70 file** (trừ js/04b — cửa sổ nổi HSSV vẽ vào cửa sổ PiP riêng, không có bộ nghe chung): **onclick 1.174 → 467**. Hàm chung mới (js/02): `gdA(el, i)` tham số, `gdLenh(ds)` (data-dong="1" = đóng hộp trước). `GD.coLenh(k)` (js/39) cho phép thử.
- **Sửa lỗi có sẵn:** nút **⚙ Khai báo riêng** ở đầu Hồ sơ Tổ có lúc bấm không ăn (lệnh `omkb.*` chỉ đăng ký khi cột trái vẽ Chọn nhanh) → đăng ký lúc nạp. Esc trong hộp: nút `hop.dong` (Đóng / Thôi) nay cũng được nhận là nút Esc (js/06 `ganNutEsc` nhận cả data-lenh). Bộ chọn dòng scan đang xem (js/08) theo data-lenh.
- **Phép thử:** mới **t375** — lưới an toàn: đi 16 tab / tab con, mọi phần tử data-lenh đang hiện (~1.000) phải có lệnh đăng ký; các phép thử chọn nút theo onclick đổi sang data-lenh; mọi phép thử phát `change` / `input` nay lan lên (`bubbles:true`, như trình duyệt thật).

## 3.475 — 05/11/2026 — Dọn: menu chuột phải + dải tháng bỏ onclick (TK 3, Đ4 kế hoạch dọn — phần 2)
- **Menu chuột phải danh sách file** (js/10): 21 mục `onclick="dongMenu();…('id')"` → `data-lenh="menu.*"`; mục đang mở ghi ở `#menu[data-id]` (biểu mẫu: `data-bm`), một khối lệnh đóng menu rồi gọi đúng hàm cũ (xem, đọc lại & gợi ý tên, gửi, in, sửa, Drive, mở trên máy tính 4 kiểu, đường dẫn ổ G, khung xem nhanh, tên file, ghi chú / gắn VB / bản mới biểu mẫu, chép AI, Excel / Word, xóa vào thùng rác).
- **Dải tháng Nạp & KT** (js/22): nút tháng, ‹ › số tháng hiện, ▾ chọn tháng, ⦿ Gần nhất → `nkt.*`.
- Phép thử mới **t374**: bấm từng mục menu (hàm đích thay bằng bộ ghi) → đúng hàm, đúng mã mục, menu đóng; Nạp & KT không còn `onclick` viết thẳng; hộp chọn tháng, Kiểm tra kỳ, ô ma trận; không nút nào "Chưa có lệnh".
- Thước đo: onclick 1.200 → 1.174.

## 3.474 — 05/11/2026 — Dọn: Nạp & KT bỏ onclick viết thẳng (TK 3, Đ4 kế hoạch dọn — phần 1)
- **Nền:** hàng chờ `gdDangKy(khối, lệnh)` (js/02) — file nạp **trước** bộ lệnh chung `GD` (js/39) vẫn đăng ký `data-lenh` được; js/39 nhận hàng chờ khi nạp. Bỏ cách đăng ký "lười lúc vẽ lần đầu" của dải chip mẫu (`cnHang`, js/26).
- **js/22k (Nạp & KT):** 66 `onclick` / `onchange` / `oninput` → `data-lenh="nkt.*"` (tham số ở `data-a` / `data-b` / `data-c`, `data-dong="1"` = đóng hộp trước), một khối lệnh cuối file. Bấm như cũ: chọn tháng, ô ma trận, nạp / thay / xóa / tải file gốc, Kiểm tra kỳ (lọc, mở hết, tìm, bấm ⚠ tới mục), đối chiếu chéo, hộp nạp nhiều file / 1 file.
- Thước đo: onclick 1.266 → 1.200.
- Phép thử t127, t129 đổi chọn nút theo `data-lenh`.

## 3.473 — 05/11/2026 — Dọn: mẫu Hồ sơ gắn qua cổng chung, bỏ 52 nhánh rẽ theo mã mẫu (TK 3, Đ3 kế hoạch dọn)
- Trước: `hsoLap` (25b) và `hsoTuyHTML` / `hsoTuyVay` / `hsoTuyHo` (25c) rẽ nhánh theo mã từng mẫu (`M.k==='10c'`, `/^(01uq|01td…)$/.test(M.k)`…) — **52 chỗ**, thêm mẫu là phải sửa nhiều nơi.
- Nay mỗi mẫu tự mang **cách lập** (`lap`, `ai`, `kem`, `lapRieng` — khối cuối js/25b) và **cột nhập liệu** (`trai` — khối cuối js/25c) qua cổng `hsoMauGan` (đã dùng cho 06A, BBLV, 11/TD từ 3.462–3.463); chỗ khác so **đặc tính mẫu** (khối cờ ở js/25: `canBD`, `canTruongAp`, `rong`, `khongCanTo`, `logoSan`, `kbRieng`, `gq`, `coKem`, `kem06`…). Thân từng nhánh giữ nguyên. Bỏ 3 nhánh không bao giờ tới (01/UQ, 01/TGTV trong `hsoTuyHo`; 01/GQVL không GQVL sau khi đã trả về).
- **Kiểm giống hệt:** công cụ chụp 172 trạng thái (mọi mẫu Hồ sơ Tổ + Hồ sơ vay × mẫu trắng / có số liệu / bản ghi mẫu: bản in + cột nhập liệu + tên file) trước và sau — **khác 0**; t179 (bản in chuẩn từng ký tự) 45/45.
- Thước đo `kiem.py`: **nhánh mẫu riêng 52 → 0**.

## 3.472 — 05/11/2026 — Dọn: một lõi tên xã chung (TK 3, Đ2 kế hoạch dọn)
- Trước có **3 cách tính tên xã** song song: `toTenXa` (3.409/3.448, cây tổ: đếm đa số Mẫu 31 + File Tổ trưởng + danh bạ), `xaTenSach` (3.433, danh bạ / Tra cứu / hồ sơ: dò tổ cùng mã xã) và `slXaTenChuan` (3.470, chỗ đọc bộ số liệu).
- Nay **một lõi** `slXaTenTu(hs, dsto, phu)` (js/22): File Tổ trưởng / Thông tin tổ trưởng (TENXA) → Mẫu 31 tên sạch (đa số) → nguồn phụ (danh bạ khách) → danh mục ⚙ Cài đặt → "Mã xã …". `slXaTenChuan` (bộ số liệu) và `toTenXa` (cây tổ) cùng gọi lõi này; `xaTenSach` (danh bạ đã lưu) tra bảng `SL_XA_TEN` (gộp từ các bộ đã dựng) rồi danh mục. Hàm `slLaTT` dùng chung thay 4 chỗ viết lại biểu thức "trực tiếp".
- Không đổi kết quả: t330, t350, t360, t373, t321, t112, t113, t128, t167, t205 đạt nguyên.

## 3.471 — 05/11/2026 — Phân bổ KH › Diễn biến: bảng cơ bản (TK 3, Đ1 kế hoạch dọn)
- **Anh 04/11** (ảnh Diễn biến): "tab nhìn còn rối rắm quá, biểu đồ này nọ khó hiểu, anh cần bảng biểu cơ bản trước, theo đúng phong cách giao vốn đầu năm, giao tăng giảm, KH cuối năm, dư nợ hiện tại, còn thực hiện, kẻ bảng, chọn đa chiều, chia nguồn"; anh duyệt kế hoạch (em chọn sẵn: Xem thêm ẩn biểu đồ, có cột dư nợ 31/12 năm trước, mặc định chương trình › xã).
- **Bảng cơ bản** (`pbDBHang` / `pbDBBang`, js/48b): STT · Đơn vị · Dư nợ 31/12 năm trước · Giao đầu năm · Tăng / giảm (hoặc **Tách từng QĐ** = mỗi QĐ 1 cột) · KH cuối năm · Dư nợ kỳ chọn · Còn phải thực hiện (âm = vượt, đỏ) · % thực hiện. Khối **A. Nguồn TW / B. Nguồn ĐP / TỔNG CỘNG**; cấp 1 in đậm = tổng, bấm gập / mở; chương trình không giao ghi "không giao" (KH = dư nợ đầu năm, luật 3.305); có dư nợ mà chưa có KH (chưa nạp Mẫu 31 kỳ 12 năm trước) → ô Còn phải TH "—" + cảnh báo trên bảng (không báo vượt sai).
- **Chọn đa chiều**: năm · kỳ dư nợ (Mẫu 31 kỳ nào) · nguồn (cả 2 chia khối / TW / ĐP) · xếp chương trình › xã / xã › chương trình · chip chọn nhiều xã, nhiều chương trình (lõi `pbDienBien` nhận mảng — `pbLocCo`).
- Thẻ số, biểu đồ, ma trận xã × chương trình, bảng theo mốc tháng: giữ nguyên, vào **▸ Xem thêm** (mặc định ẩn). In / Excel: bảng cơ bản trước (sheet `Bang KH`), phần Xem thêm khi đang mở.
- **Dọn:** tách phần Diễn biến khỏi js/48 sang `js/48b-phan-bo-db.js` (js/48 159 KB → 119 KB, không còn file > 150 KB); đoạn cách dòng Word (`hsoDocx`) gom thành `khTr` / `khSau` (bớt dòng dài).
- **Phép thử:** t255 thêm 6 ý bảng cơ bản; t256, t373 theo bố cục mới.

## 3.470 — 04/11/2026 — Tên xã theo mã xã ở chỗ đọc chung (gộp điểm GD) (TK 3)
- **Anh 04/11** (ảnh Diễn biến: chọn Tất cả xã lại ra "Vay trực tiếp"): "lỗi này đã phát hiện nhưng em chưa sửa hết các tab" · "có thể do đang chuyển đổi dữ liệu nên Mẫu 31 chưa chuẩn" · "đang gộp các điểm giao dịch, Gia Lộc gộp làm 1".
- **Nguyên nhân (suy từ các lần anh báo):** lúc hệ thống gộp điểm GD, cột Tên xã Mẫu 31 ghi "… Vay trực tiếp", mỗi kỳ sai một kiểu (29/10: 3 xã; T10: cả 5 xã). Mã xã không đổi. 3.409 / 3.433 / 3.448 chỉ vá từng chỗ (cây địa bàn, danh bạ, Tra cứu); Phân bổ › Diễn biến lấy tên thẳng từ dòng dư nợ nên vẫn dính.
- **Sửa ở gốc** (`slXaTenChuan`, js/22, gọi trong `slBo`): tên xã mọi dòng mọi bảng của bộ số liệu = tên chuẩn theo mã xã — File Tổ trưởng / Thông tin tổ trưởng (TENXA) → Mẫu 31 tên sạch (đa số) → danh mục ⚙ Cài đặt → "Mã xã …". Tên gốc giữ ở `tenXaGoc`; `B.xaTen` = bảng mã → tên. Món vay trực tiếp vẫn nhận theo tổ / ấp như cũ. Các lớp đỡ cũ (`toTenXa`, `xaTenSach`) giữ cho dữ liệu đã lưu.
- **Kiểm tra kỳ** (nhóm 6): dòng "Tên xã trên Mẫu 31 = tên chuẩn theo mã xã" — liệt kê mã xã · tên chuẩn · tên trên Mẫu 31 · số dòng; hết chênh = Mẫu 31 đã chuẩn lại.
- **Phân bổ › Diễn biến:** ô chọn xã ghi tên theo cây địa bàn; dòng không có mã xã không còn thành mục trùng "Tất cả xã".
- **Biểu 07 (Thông báo giao / điều chỉnh KH dư nợ) bản Word** (anh 04/11 ảnh: "dòng tiêu đề sát các dòng trên dưới, nên giãn dòng thêm"): bộ chuyển Word (`hsoDocx`) chỉ hiểu lớp `tr` / `sau` (6 pt), bỏ qua `margin-top:18pt` ghi thẳng → thêm lớp chung `tr3` (trước 18 pt) / `sau2` (sau 12 pt) cho màn hình + Word; Biểu 07: trước "THÔNG BÁO …" 18 pt, sau "NĂM …" 12 pt.
- **Phép thử** mới `t373` (Mẫu 31 giả: cả 1 xã ghi "… Vay trực tiếp"). t253 thêm kiểm khoảng cách tiêu đề Word. Hồi quy đủ.

## 3.469 — 04/11/2026 — Phân bổ KH: QĐ không giao cho PGD gom vào ＋ QĐ mới (QĐ 0 xã) (TK 3)
- **Anh 04/11**: "QĐ không giao cho PGD cũng gom 1 chỗ nhập QĐ mới nhưng không add xã nào, chỉ nhập thông tin và lưu, báo 0 xã" · "anh đã nhập 1 QĐ không giao cho PGD em gom lại luôn" · "nếu nhìn nhầm thì sửa thêm xã là xong".
- Bỏ nút / hộp riêng "＋ QĐ không giao cho PGD". ＋ QĐ mới không tích xã → Lưu hỏi xác nhận → ghi QĐ 0 xã (vẫn lưu ở `qdKhong`, dữ liệu cũ tự hiện chung).
- Danh sách QĐ (chi tiết + xem gọn) xếp chung theo ngày, QĐ 0 xã có nhãn **0 xã — không giao cho PGD**; bấm → cột phải báo 0 xã + ✎ Sửa QĐ. Dòng thời gian: bấm dòng 0 xã cũng mở như vậy.
- ✎ Sửa QĐ 0 xã dùng cùng hộp QĐ: tích thêm xã + Lưu → thành QĐ có số liệu (bỏ khỏi 0 xã); QĐ có xã bỏ hết xã → thành QĐ 0 xã. Hộp QĐ có thêm ô Ghi chú. Dòng thiếu đợt (＋ ghi số QĐ) và QĐ đọc vào không có khối PGD mình đều mở ＋ QĐ mới điền sẵn.
- Sửa lỗi nhỏ: vẽ lại bảng hộp sau khi đã Lưu không còn báo lỗi.
- **Phép thử**: t372 cập nhật (thêm sửa 0 xã → có số liệu).

## 3.468 — 04/11/2026 — Phân bổ KH: đối chiếu dòng PGD chỉ theo cột điều chỉnh (TK 3)
- **Anh 04/11** (ảnh hộp sửa QĐ): "trên QĐ chỉ có cột chỉ tiêu đợt này mới có tổng, còn cột đầu, cuối có hiện thêm các xã có tên mà không có giao chỉ tiêu, nên chỉ đối chiếu được tổng chỉ tiêu đợt này thôi, em sửa lại cho đơn giản".
- Hộp nhập / sửa: dòng **"Tổng điều chỉnh PGD trên QĐ"** chỉ còn 1 ô ở cột Điều chỉnh đợt này; đã giao / đến 31/12 chỉ hiện Σ các xã. Báo lệch chỉ khi Σ điều chỉnh các xã ≠ dòng PGD.
- Bảng xem QĐ: dòng chương trình = Σ các xã; chip "✓ khớp điều chỉnh PGD" / "✗ Σ điều chỉnh n xã ≠ PGD +…". Xuất Excel THEO_QD / DM_<số> theo cùng cách.
- Đọc PDF / Excel vẫn kiểm đủ 3 cột dòng PGD với các xã **trên chính bảng QĐ** (kiểm việc đọc đúng). Dữ liệu cũ đọc được (dòng tổng lưu cũ vẫn giữ, chỉ so cột điều chỉnh).
- **Phép thử**: t370 cập nhật.

## 3.467 — 04/11/2026 — Phân bổ KH: dòng thời gian QĐ, ghi số QĐ không giao cho PGD (TK 3)
- **Anh 04/11**: "thêm 1 nút thống kê QĐ theo ngày, dòng thời gian, có số thứ tự để kiểm tra xem có đợt nào bỏ sót; có trường hợp tỉnh có đợt giao QĐ nhưng không giao cho Gò Dầu anh cũng muốn nhập số QĐ … để theo dõi đợt"; "số đợt lưu theo QĐ anh nhập nếu QĐ có ghi, còn em cứ ghi stt từ QĐ đầu tiên"; "code và gộp lên".
- **📅 Dòng thời gian QĐ** (mục 📋 Quyết định, cột phải): mỗi năm × nguồn TW / ĐP 1 bảng, xếp theo ngày, **STT 1, 2, 3… từ QĐ đầu tiên**; cột Đợt (như QĐ ghi) · Số QĐ · Ngày · Loại · Giao cho PGD (số xã / không giao) · Σ điều chỉnh PGD · Ghi chú. Soát đợt trên QĐ có ghi đợt: **dòng đỏ "⚠ Thiếu đợt N — chưa nhập"** + nút ＋ ghi số QĐ (điền sẵn đợt, nguồn); đợt trùng / đợt nhỏ hơn QĐ trước tô vàng; QĐ không ghi đợt không nhắc. Bấm dòng → xem QĐ. In / PDF / Word / Excel.
- **QĐ không giao cho PGD**: nút ＋ — chỉ số QĐ, ký hiệu, ngày, nguồn, loại, đợt, ghi chú; lưu riêng (`qdKhong`) — phân bổ, Biểu 07, Diễn biến, Đối chiếu không đụng; có STT trong dòng thời gian, nhóm riêng ở cột trái (bấm sửa / xóa). Đọc PDF / Excel mà QĐ **không có khối PGD mình** → báo + nút "📄 Lưu số QĐ (không giao cho PGD)" điền sẵn từ QĐ.
- Lõi `pbDongThoiGian` (js/47, chạy được trong node).
- **Anh 04/11 (ảnh tab Phân bổ):** "có nút chuyển xem gọn, 1 QĐ 1 dòng, khi nhấp vào sẽ hiện bảng bên phải, bảng bên phải dòng tổng thì in đậm, dòng con in thường" → nút **☰ Xem gọn / ▤ Xem chi tiết** (nhớ lựa chọn `pbGonQD`): mỗi QĐ 1 dòng (số · ngày · nguồn · đợt · GM/ĐC · số xã · Σ điều chỉnh, ✎); bảng bên phải: dòng tổng (chương trình / xã) đậm cả 3 cột số, dòng con in thường.
- **Anh 04/11:** "em cũng nên xuất số liệu đã lưu để kiểm tra đối chiếu xem số liệu đã nhập có đúng không"; "em xuất ra 1 file đầy đủ như file đã nhập để cho các AI khác rà soát lại" → bảng xem 1 QĐ có thanh xuất (In / PDF / Word / Excel — đúng bảng đang xem); nút **⬇ Xuất số liệu đã lưu** = 1 file Excel: DANH_SACH (dòng thời gian, STT, đợt sót) · THEO_QD (từng QĐ như danh mục) · CHI_TIET (xã × chương trình, kiểm 3 + 4 = 5) · **QD + DM_<số QĐ> đúng cột mẫu nhập** · HUONG_DAN_AI (lời nhắc rà soát với QĐ gốc, liệt kê chỗ khác). Chỉ có số của PGD mình — dòng chương trình toàn tỉnh để trống, ghi rõ.
- **Phép thử**: t372 mới (21).

## 3.466 — 04/11/2026 — Phân bổ KH: sửa QĐ linh động (TK 3)
- **Anh 04/11**: "khi sửa các QĐ, sao cho linh động được" → "làm hết, em code".
- **① ✎ Sửa nhanh ngay tại bảng xem** (cột phải mục 📋 Quyết định): cùng bộ sửa với hộp QĐ — Lưu / Bỏ ở cuối bảng, Enter xuống cùng cột, Ctrl+Enter = Lưu; Bỏ → về bảng xem, không ghi.
- **② Hộp sửa xếp theo chương trình ↔ theo xã** (mở theo kiểu đang xem, chuyển qua lại không mất số đang gõ).
- **③ Thao tác theo khối**: đầu khối chương trình — đổi mã (cả khối, giữ số, không trùng mã), ＋ xã (xã trong QĐ hoặc xã cây chưa có trong QĐ), 🗑 bỏ chương trình; kiểu theo xã — ＋ chương trình cho riêng xã, 🗑 bỏ xã.
- **④ Ghép xã chưa khớp cây địa bàn**: ô "⚠ ghép xã…" — lưu thì nhớ tên trên QĐ → mã xã (`ch.xaQD`), lần đọc PDF / Excel sau tự ghép.
- **⑤ ⧉ QĐ kế tiếp**: chép xã + chương trình, Đã giao = Đến 31/12 của QĐ này, đợt + 1, loại Điều chỉnh — chỉ gõ số, ngày, cột điều chỉnh.
- **⑥ Đọc lại PDF / Excel của QĐ đã có**: màn xem trước so sánh cũ ↔ mới từng xã · chương trình (chỉ dòng đổi, số dòng giữ nguyên) trước khi ghi đè.
- Sửa thêm: dòng QĐ đã lưu đang khớp 3 + 4 = 5 → sửa cột điều chỉnh thì Đến 31/12 tự tính lại (dòng gõ tay lệch giữ nguyên).
- **Phép thử**: t371 mới (15); t370 cập nhật (hộp sửa mở theo kiểu đang xem, đầu khối có ô đổi mã).

## 3.465 — 04/11/2026 — Phân bổ KH: nhập QĐ theo chương trình — đọc thẳng PDF QĐ, Excel chép nguyên bảng, xem 2 kiểu (TK 3)
- **Anh 04/11** (gửi QĐ mẫu 13821/QĐ-BĐDHĐQT điều chỉnh đợt 7): "QĐ của tỉnh sẽ có cấu trúc theo từng chương trình vay, nên khi nhập liệu em cũng cho nhập như vậy"; "code cả a, b, c, khi nhập thì theo chương trình, nhưng khi hiện thì cho chọn qua lại cả 2 kiểu theo xã (các chương trình của xã) hoặc chương trình (các xã có giao), và hiện đủ 3 cột như trên QĐ để đối chiếu".
- **Lõi đọc danh mục QĐ** (`js/47`, chạy được trong node): `pbDauQD` (số / ký hiệu / ngày / nguồn TW-ĐP / loại / đợt — kể cả số + ngày đóng thêm ở lớp riêng, không lấy số của Căn cứ), `pbChuDM` (chữ PDF — font dùng ký tự rỗng làm dấu cách), `pbXlsDM` (Excel DANH_MUC), `pbDanhMuc` (chương trình → PGD → xã, 3 cột; kiểm từng dòng 5 = 3 + 4, tổng các xã = dòng PGD, tổng các PGD = dòng chương trình), `pbCTMa` (tên CT trên QĐ → mã; dân tộc thiểu số hỏi anh; nhớ lựa chọn), `pbQDTuDM` (bản ghi mỗi xã của PGD đang dùng, giữ dòng tổng PGD). QĐ mẫu của anh: 3 chương trình · 24 PGD · 96 xã, mọi phép kiểm khớp.
- **A · 📄 Đọc QĐ (PDF)**: chọn file → xem trước theo chương trình (dòng chương trình toàn tỉnh · dòng PGD · các xã), tự chọn PGD khai báo (Gò Dầu), bỏ tích xã, chọn mã CT chưa ghép, sửa phần đầu → Lưu (trùng → ghi đè / bỏ qua). PDF dạng ảnh scan → báo dùng cách khác.
- **B · Nhập tay theo chương trình**: hộp QĐ xếp I, II, III… như QĐ → dòng **Tổng PGD trên QĐ** (gõ để đối chiếu, báo tổng các xã ≠ dòng PGD) → các xã theo thứ tự QĐ; cột "Chỉ tiêu KH đã giao (3) · Điều chỉnh đợt này (4) · Đến 31/12 (5 = 3 + 4)"; gõ "-" = 0; **Enter xuống dòng dưới cùng cột**.
- **C · Mẫu Excel mới**: sheet DANH_MUC chép nguyên bảng QĐ (Gemini chép đúng thứ tự) → cùng màn xem trước. Mẫu cũ CHI_TIET vẫn nạp được.
- **Xem QĐ 2 kiểu** (mục 📋 Quyết định, cột phải — bấm đầu QĐ): **Theo chương trình** (dòng PGD trên QĐ + các xã có giao, chip ✓ khớp / ✗ Σ xã ≠ dòng PGD) ↔ **Theo xã** (các chương trình của xã); đủ 3 cột như QĐ; nhớ lựa chọn.
- Dữ liệu cũ đọc được (bản ghi QĐ thêm `pgd`, `tong` — không có thì như cũ). File QĐ thật chỉ dùng thử trong vùng tạm, không vào repo.
- **Dọn kèm:** bỏ CSS `pb-f-xa-dong` (bảng nhập cũ theo xã).
- **Phép thử**: t369 mới (lõi, node, QĐ giả — 15) · t370 mới (giao diện, PDF QĐ giả dựng bằng trình duyệt — 13) · t252, t256, t355 (mẫu Excel mới DANH_MUC; mẫu cũ CHI_TIET vẫn nạp được) cập nhật.

## 3.464 — 04/11/2026 — Bản dọn: bỏ mã rác, thước đo mã rác, đo tốc độ (TK 3)
- **Anh 04/11**: "ý anh là hạn chế code rác, tối ưu chương trình, ko phải gò ép trong khoảng nào" → "code tiếp cho bản dọn". Kế hoạch / kết quả: `docs/KE_HOACH_DON_NEN.md` mục 7.
- **Hàm thừa**: bỏ `ktDsBC`, `ktChonBC` (js/22b — không ai gọi từ 3.333). 5 hàm chỉ phép thử gọi giữ (lõi nghiệp vụ có phép thử).
- **Hàm trùng**: `P()` của mẫu 10A / 10B / 10C / 10D → phần chung `HST.P` (js/mau/0hst.js); `chanTrang` 07b / 10C → `omChanTrang` (js/31). Bản in mọi mẫu khớp chuẩn từng ký tự (t179 45/45).
- **CSS**: bỏ 82 quy tắc của 50 lớp không còn dùng (~8 KB) — soát từng lớp; giữ lớp ghép tên động (`gl-c`+số) và lớp pdf.js tự sinh.
- **Thước đo mã rác** (`tests/kiem.py` + `tests/rac.js` phân tích cú pháp bằng acorn): hàm không tới được **0** · hàm trùng **2** (có lý do) · lớp CSS chết **0** — không được tăng. Đặt mốc mới.
- **Đo tốc độ** (bộ giả 25.000 khách): chỉ tab Tổ mở lần đầu > 300 ms (461 ms) → ghi đề xuất, chưa sửa.
- **Dọn kèm:** chính bản này.

## 3.463 — 04/11/2026 — Mẫu 11/TD mới + cũ theo chuẩn 10A, đúng mẫu gốc từng chữ, tổ trưởng theo Danh sách tổ mới nhất (TK 3)
- **Anh 04/11**: "em tiếp tục làm Mẫu 11 mới theo chuẩn 10A"; "đúng mẫu từng chữ, ko được bỏ hay sửa"; "tổ trưởng lấy theo danh sách tổ mới nhất"; "khi cần in bổ sung lại tổ cũ thì chọn dữ liệu cũ"; "làm luôn mẫu 11 cũ song song với mẫu mới"; "nhớ chuyển qua mẫu chung".
- **Đúng chữ mẫu gốc** (so từng chữ với `tests/mau_goc/11_moi.docx`, `11_cu.docx`): 11 mới sửa 3 chỗ lệch có từ trước — "…nợ bị rủi ro **để trình** cấp có thẩm quyền" (app in nhầm "gửi"), "(Ký tên, đóng dấu)" (thừa khoảng trắng), tên PGD dính chữ "xã hội". 11 cũ khớp sẵn. Chữ in sẵn không đổi; không đổi "Thôn" / "xã" của mẫu.
- **Tổ trưởng ký hợp đồng** (cột trái, chung 2 mẫu — `HST.tt`, `HST.ttHTML`): mặc định **Danh sách tổ mới nhất** đã nạp (tên, mã KH, CCCD, ngày cấp; nơi cấp từ danh bạ cùng số thẻ); **in bổ sung tổ cũ** → ô "Lấy theo" chọn bản Danh sách tổ cũ hoặc Mẫu 31 kỳ đang chọn, nhớ theo tổ, nút ↺ Về mới nhất; bản chọn không có tổ → báo, lấy bản gần nhất có tổ (QT-C-18 / QT-C-22).
- **Chuẩn 10A trên phần chung HST** (`js/mau/0hst.js`): chữ điền liền, in thường; tên hoa đầu từ; "Đại diện Ông (Bà): tên ⇥ Chức vụ"; Hội bỏ xã; tách ô (Bên A chức vụ · ngày cấp · nơi cấp · xã · tỉnh · chữ ký Bên A — cách đã chọn ở ô cũ tự chuyển); khối Nhập liệu riêng Điền hết / Tùy chọn. Đoạn văn chung `HST.P` (thay bản `P` riêng của 2 mẫu).
- **Gắn qua cổng `hsoMauGan`**: bỏ 2 dòng danh sách (js/25), hàm thay `hsoLap11Cu`, **hàm lập 11 kiểu cũ `hsoLap11` (72 dòng, không còn dùng)**, 2 mục trong bảng lập (js/25b), nhánh cột trái (js/25c → `M.trai`). Rút file mẫu → mất chip, app chạy như trước.
- **Dọn kèm:** bỏ `hsoLap11` cũ; `kiem.py` bỏ ⚠ ngân sách KB (anh 04/11 "không gò ép trong khoảng nào" — KB chỉ theo dõi); phép thử nhanh node nạp cả dòng `<script>` có chú thích (trước bỏ sót `0hst`, `0hsn`, `bblv`).
- **Phép thử**: t368 mới (chữ in sẵn = file gốc 2 mẫu, chuẩn 10A, nguồn tổ trưởng: mới nhất / bản cũ / không có tổ / Mẫu 31 / về mới nhất — Danh sách tổ GIẢ); t181 11 / 11cu vào nhóm chữ liền; chuẩn in t179 ghi lại 4 bản 11 (anh duyệt đổi).

## 3.462 — 04/11/2026 — Dọn nền theo nhịp phát triển: cổng gắn mẫu, ngân sách tăng (TK 3)
- **Anh 04/11**: "em so với định hướng bố cục có đi lệch khi app phình to quá nhanh ko" → "em làm tất cả luôn, theo kế hoạch dọn nền tương ứng với phát triển thêm". Kế hoạch: `docs/KE_HOACH_DON_NEN.md`.
- **Cổng gắn mẫu `hsoMauGan`** (`js/25-ho-so.js`): file `js/mau/*.js` tự gắn chip + `lap` + `ai` (tên file) + `trai` (cột trái) vào `HSO_MAU`. 06A, Biên bản làm việc chuyển sang cổng — bỏ nhánh riêng ở `js/25` (2 dòng danh sách), `js/25b` (nhánh BBLV, 3 hàm thay, 06A trong bảng lập), `js/25c` (cột trái); `HSN.trai` dùng chung. Rút 3 file `0hsn` / `06a` / `bblv` → app chạy như trước (KTGS mở 06A chỉ báo thiếu).
- **`tests/kiem.py`**: ngân sách tăng (JS +100 KB · CSS +15 · hàm +60 · biến +15 so mốc → dòng ⚠ NGÂN SÁCH TĂNG riêng, t192 vẫn đạt); thước đo mới "nhánh mẫu riêng (js/25*)" (54, chỉ được giảm); bớt báo nhầm "thiếu hàm" (10 → 0). Hiện ⚠ JS +180 KB so mốc 3.429 → **bản kế là bản dọn** (KE_HOACH_DON_NEN mục 5 N3) rồi mới đặt mốc mới.
- **Đo, không làm**: nạp khi dùng `js/mau/*` — lợi ~30 ms, rủi ro gọi chéo; đo lại khi JS > 5 MB / nạp > 1 giây.
- **Sửa bản rà 04/11**: lưu theo ngăn, dòng thời gian, nhật ký lỗi, sức khỏe sao lưu **đã có** (bản rà ghi nhầm "chưa thấy"); còn thiếu thật: "Việc cần xử lý" ở Hôm nay, danh mục lý do lệch anh khai được — chờ anh (KE_HOACH_DON_NEN mục 6).
- **Dọn kèm:** chính bản này (cổng mẫu, −8 nhánh / hàm thay ở khung Hồ sơ).
- **Phép thử**: t367 mới (cổng + rút file); t366, t349 đạt.

## 3.461.9 — 04/11/2026 — 8 tình huống mẫu biên bản làm việc (TK 3)
- **Anh 04/11**: "nghĩ thêm có tình huống nào nữa ngoài 3 t/h trên"; "3 t/h đã 2 mặt hướng dẫn, em soạn tiếp các tình huống còn lại luôn"; "khi in bản mẫu sẽ sổ ra các tùy chọn tình huống".
- `js/mau/bblv.js`: thêm ④ Khách chết / mất tích / mất năng lực hành vi · ⑤ Rủi ro khách quan (thiên tai, dịch bệnh) · ⑥ Sử dụng vốn sai mục đích / vay hộ · ⑦ Đã nộp cho Tổ trưởng nhưng Ngân hàng chưa nhận · ⑧ Đang chấp hành án / tạm giam — mỗi tình huống có Dấu hiệu, Nên mời, câu mẫu mục 2–5 (cũng vào gợi ý bản thật). Ô chọn ở khung 📝 Bản mẫu thành **danh sách sổ xuống**: Tất cả tình huống (tờ hướng dẫn ≈ 5 trang) · ① … ⑧ (biên bản mẫu đầy đủ 1 tình huống). Câu do TK 3 soạn theo nghiệp vụ thường gặp, chưa đối chiếu văn bản — anh sửa thì báo.
- t181: bản mẫu BBLV là tờ hướng dẫn / mẫu tham khảo → không so chồng khít (chỉ bản thật). t366 theo 8 tình huống.

## 3.461.8 — 04/11/2026 — Tờ Hướng dẫn ghi biên bản làm việc (TK 3)
- **Anh 04/11**: "đây là hướng dẫn nên em hướng dẫn kỹ các tình huống, câu văn sát thực tế nhất" → 📝 Bản mẫu **Cả 3 tình huống** thành tờ **HƯỚNG DẪN GHI BIÊN BẢN LÀM VIỆC** (≈ 2 trang): khung **Lưu ý chung** (nơi lập, thành phần tối thiểu, đối chiếu mục 1 với sổ vay vốn / biên lai, ghi cụ thể không chung chung, cam kết có số tiền + ngày, đọc lại và ký đủ); mỗi tình huống ① ② ③ có **Dấu hiệu**, **Nên mời**, câu mẫu mục 2 – 5 (viết lại sát thực tế, chỗ "…" để ghi thời gian, số tiền, tên người). Câu mới cũng thay vào gợi ý bản thật. Câu do TK 3 soạn — anh sửa thì báo.
- t366 sửa theo câu mới.

## 3.461.7 — 04/11/2026 — Tờ mẫu gọn 3 tình huống (TK 3)
- **Anh 04/11**: "anh định in 3 tình huống trong 1 bản, cho gọn"; "có thể bỏ bớt các phần không cần, thêm dòng hướng dẫn ghi mẫu" → 📝 Bản mẫu **Cả 3 tình huống** = 1 tờ: tiêu đề, khung **Hướng dẫn ghi** (chọn tình huống đúng với hộ, chép câu vào từng mục, ghi tiếp chỗ "…", ghép câu nếu nhiều nguyên nhân; thành phần / món vay / chữ ký ghi như biên bản thật), rồi mục 2–5 mỗi mục liệt kê câu ① ② ③. Bỏ thành phần, thông tin món vay, chữ ký ở tờ mẫu này. Chọn ① / ② / ③ vẫn in biên bản mẫu đầy đủ theo 1 tình huống.
- t366 sửa ý 3.461.6 → 3.461.7.

## 3.461.6 — 04/11/2026 — Bản mẫu BBLV: chọn tình huống ngay ở khung Bản mẫu, in cả 3 (TK 3)
- **Anh 03/11**: "cho chọn 3 tình huống ngay chỗ này luôn, hiện cả 3 t/h luôn để in ra làm mẫu" → khung 📝 Bản mẫu (dưới dòng Điền) có dòng **Tình huống mẫu: Cả 3 tình huống · ① · ② · ③**; mặc định **Cả 3** → 3 biên bản mẫu liền nhau, mỗi tình huống 1 trang.
- Lớp nền ô (`js/31-o-mau.js` `omKieuHTML`): mẫu tự thêm lựa chọn riêng cho Bản mẫu qua `OM_MAU[mk].mauThem()`. Ô `tinhMau` thôi ở Chọn nhanh cột trái.
- t366 thêm 1 ý.

## 3.461.5 — 04/11/2026 — Biên bản làm việc: tình huống mẫu cho mục 2–5 (TK 3)
- **Anh 03/11**: "khi chọn bản mẫu anh muốn các gợi ý này hiện ra tương ứng từng mục 2-3-4-5"; "cho chọn tình huống mẫu: KH bỏ địa phương hay còn gọi đi làm ăn xa, khách hàng còn địa phương nhưng khó khăn, nhóm KH có điều kiện nhưng chây ỳ"; "em code và gộp lên".
- `js/mau/bblv.js`: 3 bộ câu `MAU` (mục 2 Nguyên nhân · 3 Thực trạng · 4 Cam kết · 5 Kiến nghị); ô chọn **📝 Bản mẫu — tình huống mẫu** (`tinhMau`, Chọn nhanh, không báo thiếu số liệu); 📝 Bản mẫu in bộ câu của tình huống chọn; 12 câu thêm vào gợi ý chọn nhanh của bản thật (mặc định vẫn ✍ chấm). Câu do TK 3 soạn theo cách ghi thường gặp — anh sửa chữ thì báo.
- t366 thêm 2 ý.

## 3.461.4 — 03/11/2026 — Biên bản làm việc chỉnh theo góp ý; bảng chọn có STT (TK 3)
- **Anh 03/11**: "mất chữ Tây Ninh" → dòng "Hôm nay, ngày …, tại …" có địa chỉ thì tự xuống dòng (trước khóa 1 dòng nên cắt chữ); bản trắng vẫn giữ 1 dòng chấm.
- "số tiền vay nếu chương trình vay dài thì cho xuống dòng" → đo độ dài (> 150 mm) thì "- Số tiền vay: … đồng;" thành dòng riêng.
- "ghi thêm là thành viên tổ … cho đồng nhất với bên 06A" → câu "Là thành viên Tổ TK&VV do Ông (bà): … làm Tổ trưởng, thuộc tổ chức Hội … quản lý." sau Địa chỉ (ô `tt`, `hoi` có khai báo riêng; Hội không lặp chữ).
- "số thứ tự của các thành phần in thường, không đậm".
- "cột tích còn lớn, nên có cột STT" (STT theo hộ — anh chốt) → `HSN.bang`: cột ô tích 22 px, cột STT đánh theo hộ (món sau của cùng hộ để trống).
- t366 thêm 2 ý.

## 3.461.3 — 03/11/2026 — Bảng chọn món gọn, cuộn trong khung (TK 3)
- **Anh 03/11**: "bố trí cuộn trong 1 cửa sổ cố định, tính cho laptop 125% và màn hình 17 inch, nếu đủ chỗ thì bố trí 1 dòng 1 món vay, 1 hộ vay"; "các cột còn rộng thì bố trí đủ, nếu không đủ thì bỏ số KU, ghi chương trình vay, thêm cột lãi tồn"; "theo cho là tốt nhất, đầy đủ nhất, em code".
- `HSN.bang` (js/mau/0hsn.js) viết lại: khung cuộn cao = phần màn hình còn lại (`calc(100vh − 330px)`, tối thiểu 260 px), tiêu đề cột đứng yên; mỗi món 1 dòng 22 px; hộ nhiều món: tên + mã KH ở dòng đầu, dòng sau 〃; cột ☑ · Hộ · Mã KH · Số KU (ẩn khi khung < 600 px — container query) · CT (viết tắt, rê chuột ra tên Mẫu 31) · Dư nợ · Lãi tồn · Tình trạng (chip màu Quá hạn / Khoanh / 3T KHĐ / Lãi ≈ nT).
- **Bấm cả dòng để tích / bỏ tích**, bấm tên hộ để xem trước; **"Chỉ món có vấn đề" mặc định bật**; ô 🔎 tìm tên / mã KH / số KU; Tích hết = các món đang hiện. CSS cuối `css/app.css`.
- Cảnh báo "Trước khi in" bỏ qua ô cài đặt (`khongBao` — BBLV "Bản trắng — mục 1").

## 3.461.2 — 03/11/2026 — 06A chỗ ký / chú thích sát đáy, tên chương trình chuẩn; BBLV giao dịch lần cuối (TK 3)
- **Anh 03/11**: "chỗ ký cho rộng ra, hàng hướng dẫn cho sát đáy" → bộ in chung (`js/05-them-file.js`) thêm lớp **`tr-day`**: khối mang lớp được đẩy xuống sát đáy trang chứa nó (sau khi chia trang). 06A: họ tên dưới chữ ký + chú thích (1), (2) là khối `tr-day` → khoảng ký giãn theo chỗ trống của trang.
- **Anh 03/11**: "chương trình vay lấy từ dữ liệu nào cho chuẩn, mã món vay bị xuống dòng" → tên chương trình theo cột **"Tên chương trình" Mẫu 31** (`ctTen`, bỏ chữ "Cho vay" đầu — `HSN.ctTen`), trước là tên rút gọn của app; tên dài thì "- Mã món vay" xuống dòng riêng (không bẻ số KU). Áp 06A + Biên bản làm việc.
- **Anh 03/11**: "tên hộ vay chuyển hoa đầu từ" → 06A tên khách, tổ trưởng `tenHoaDau`.
- **Anh 03/11**: "trong biên bản ghi thêm giao dịch lần cuối" → BBLV dạng dòng thêm "- Giao dịch lần cuối: dd/mm/yyyy" (Ngày GDXA gần nhất của món, Mẫu 31); dạng bảng cột ngày thêm dòng *GD cuối*.

## 3.461.1 — 03/11/2026 — Ô In 2 mặt ở BBLV / 06A (TK 3)
- **Anh 03/11**: "em nên để chế độ chọn nếu máy in 1 mặt" → ô ☑ **In 2 mặt** ở bảng chọn món (`HSN.bang`, js/mau/0hsn.js), dùng chung công tắc của bộ in (`D.cauHinh.ktHaiMat`, như KTGS — mặc định bật). Bỏ tích → in nhiều bản không chèn trang trắng. t366 thêm ý.

## 3.461 — 03/11/2026 — Biên bản làm việc + 06A chọn nhiều phiếu, khai báo đủ (TK 3, vai App chính)
- **Anh 03/11**: "tạo 1 biên bản đơn giản để kiểm tra hộ vay linh hoạt nhiều tình huống, từ nợ lãi, 3 tháng KHĐ, nợ quá hạn, nợ khoanh"; "làm chung 1 hộ nhiều món… liệt kê ra"; "lãi tồn chỉ lấy các món lãi tồn cao, cụ thể trên 3 tháng lãi, 6 tháng lãi, 12 tháng lãi"; "mặc định để chấm ghi tay là tốt nhất"; "4 dòng đại diện để trống"; "nếu chọn nhiều món của 1 hộ thì kẻ dạng bảng"; "BB sẽ trọn 1 trang A4 nên em cứ giãn dòng"; 06A: "sau ông bà có :, tên Hội bị trùng, chỗ tại ghi địa chỉ, đến ngày gõ liền, chữ đồng ghi liền, cho chọn được 1 lần nhiều hộ", "rà soát lại các dòng đều cho khai báo riêng theo quy chuẩn".
- **Mới `js/mau/0hsn.js` (`HSN`)**: bảng chọn món nợ của tổ (nhóm Nợ quá hạn · khoanh · 3 tháng KHĐ · lãi tồn > 3/6/12 tháng · ⭐ Nợ cần quan tâm, tích tay), chọn nhớ theo mẫu trong phiên. Luật **QT-C-23** lãi tồn cao (sổ luật 1.11): lãi tồn > N × (dư nợ × lãi suất ÷ 100 ÷ 12) — lãi suất Mẫu 31 là %/năm (kiểm file thật 25/10).
- **Mới `js/mau/bblv.js` — Biên bản làm việc** (mẫu gốc `tests/mau_goc/bblv.doc`, anh cho phép lưu): mỗi hộ 1 biên bản; 1 món → dạng dòng như mẫu gốc ("Dư nợ đến ngày …: gốc … đồng; lãi … đồng.", tình trạng ☒/☐), nhiều món → bảng (CT · Số KU, Mục đích, Số tiền vay, Ngày vay / đến hạn, Nợ gốc, Nợ lãi, Tình trạng, Cộng); câu "khoản nợ quá hạn, nợ khoanh…" theo tình huống; tại / địa chỉ = địa chỉ khách; 4 dòng thành phần + chỗ ký để chấm (bật 🤖 được); mục 2–5 chấm, câu gợi ý tùy chọn (chọn nhiều); **trọn 1 trang**: đo chiều cao, nhiều dòng chấm nhất (4 → 1 / mục) rồi giãn dòng (1,15 → 1,5); không vừa → ⚠. Bản trắng dạng dòng (⚙ chọn bảng 3–6 dòng trống).
- **06A** (`js/mau/06a.js`): khai báo đủ 39 ô (đoàn kiểm tra, thực tế + chênh lệch, sử dụng đúng / sai mục đích, hóa đơn, hiệu quả, khả năng trả nợ, ý kiến, ký tên); có chữ in liền, ô giữa dòng kiểu cột giữ bề rộng chấm (QUY_CHUAN 9.7); "Ông (bà): Tên"; Hội không lặp chữ; tại = địa chỉ khách; ngày dd/mm/yyyy liền; "đồng" liền; ô nhiều dòng chữ phủ lên dòng chấm (không chen dòng). Chọn nhiều món → mỗi món 1 phiếu (2 trang); 📄 06A từ KTGS tích sẵn đúng món.
- Phép thử mới `t366`; t163 / t170 / t204 (14 chip, thứ tự + BBLV); t181 06A, BBLV nhóm DUNG (chỉ giữ số trang).

## 3.460 — 03/11/2026 — 10A về khuôn chung HST (TK 3, vai App chính)
- **Anh 03/11**: "10A em chưa đưa kiểu HST à" → "gộp rồi code" (anh đã đồng ý "chuẩn cho 3 mẫu").
- `js/mau/10a.js` dùng chung `HST` (js/mau/0hst.js) như 10B / 10C: danh sách tổ viên `HST.ds`, bảng hộ vay `HST.bang` (cột In, giữ mặc định tích hết + dòng tổng hộ / dư nợ), tỷ lệ tham dự / tán thành `HST.tl / so / bq / tlHTML`, cấp ấp `HST.capAp`, tên Hội `HST.hoi`. Bỏ bản riêng `hso10aTl / So / TlDat / TL10A / dvAp / hso10aHoi` và bảng riêng `h10a.*`.
- **Dữ liệu cũ:** tỷ lệ đã lưu `hsoLuu().tl10a / tl10aBq` chuyển 1 lần sang `tlHop['10a'].du / bq` (cờ `tl10aHST`).
- Giữ riêng 10A: phê duyệt UBND (`hso10aUbNut / UbDat`), khóa trang in (`hso10aDong`, `HSO_10A_DAU`), Thành lập / Kiện toàn, tách ô 3.449.
- **Bản in 10A không đổi:** t179 (chuẩn khóa `hst_10a_*`) 45/45, t181 49/49. t358 / t364 sửa theo tên nút mới (`hst.*`, `hstl.*`), t364 thêm ý chuyển tỷ lệ cũ.

## 3.459 — 03/11/2026 — 10A: địa chỉ phê duyệt tách dòng, dòng chấm gọn, tên dưới chữ ký theo dòng trên (TK 2)
- **Anh 03/11:** "phê duyệt UB, địa chỉ cho chọn tự điền và chấm — chia ra, không làm chung cả cụm"; "đổi tên cả phần dễ hiểu nhầm"; "form chức vụ khi chấm phần III làm ngắn lại cỡ như khi có chữ"; "số tiền làm dấu ngăn nhóm số"; "dòng trưởng ấp khi chọn chấm thì canh phải cho khoảng ghi rộng ra"; "tổ trưởng in sẵn, thư ký, tổ phó ghi tay"; "tên thư ký, trưởng ấp và Hội chỗ ký".
- `js/mau/10a.js`: phê duyệt UBND địa chỉ = 3 ô `ubAp` / `ubXa` / `ubTinh` (Chọn nhanh; ô cũ `ubDiaBan` chuyển cách sang cả 3); nút "Phê duyệt UBND — Tên Tổ trưởng, Tổ phó, ngày" (`hso10aUbDat`, chỉ `ubTT` / `ubPho` / `ubNgay`); III để chấm → chấm đến điểm tab chung, "Chức vụ" thẳng cột (`chamMM`); Trưởng ấp / Thư ký để chấm → chấm kín dòng (`chamDay`, nowrap + canh đều cuối); tiết kiệm tối thiểu có dấu ngăn nhóm số (cả số tự gõ); ô mới `kyTK` (tên dưới chữ ký Thư ký); `kyTK` / `kyTA` / `kyCT` mặc định theo dòng Thư ký / Trưởng ấp / Chủ trì (trên chấm → trống, trên gõ → đúng chữ gõ).
- `t358`, `t364` cập nhật + 7 kiểm tra mới; chuẩn in `t179` 10A ghi lại.

## 3.458 — 03/11/2026 — 10A phê duyệt UBND theo Về việc (TK 2)
- **Anh 03/11:** "đổi luôn (hay cho nút bật đổi hay không)" — chọn Kiện toàn thì phần Phê duyệt UBND đổi theo.
- `js/mau/10a.js`: Kiện toàn → "… làm Tổ phó được kiện toàn, hoạt động theo Quy ước…" (Thành lập giữ "được thành lập"); ô chọn mới `ubVv` (Theo Về việc · Luôn "thành lập"), có ở Chọn nhanh.
- `t364` thêm 3 kiểm tra.

## 3.457 — 02/11/2026 — 10B, 10C số tham dự / biểu quyết theo tỷ lệ (TK 2)
- **Anh 02/11:** "làm luôn" (10B, 10C như 10A 3.456).
- Phần chung `js/mau/0hst.js`: `HST.tl` / `HST.so` / `HST.thamDu` / `HST.bq` / `HST.tlHTML` / `HST.tlDat` / `HST.nhanhThem` — tỷ lệ nhớ riêng từng mẫu `hsoLuu().tlHop[mẫu]`.
- `js/mau/10b.js`, `js/mau/10c.js`: "…/… tổ viên dự họp" = số tham dự (tổ viên trước họp × tỷ lệ, làm tròn lên, > 1/2) / số tổ viên; ⌨ gõ 1 số = số tham dự, tổng tự lấy. Biểu quyết "tán thành / tham dự" theo số dự họp in ở trên (> 2/3, QĐ 70); dự họp để chấm → biểu quyết chấm. 2 ô ra Chọn nhanh, có − / + tỷ lệ.
- Phép thử mới `t365`; chuẩn in `t179` 10B, 10C ghi lại. (10A giữ hàm riêng 3.456 — chuyển sang `HST` cùng lần đưa 10A về phần chung.)

## 3.456 — 02/11/2026 — 10A số tham dự, biểu quyết theo tỷ lệ; III, IV, phê duyệt linh hoạt (TK 2)
- **Anh 02/11:** "số tv tham dự tối thiểu 50% số thành viên tổ, chọn theo số tv tổ, tỷ lệ điều chỉnh được nhưng > 50% <= 100%"; "để sẵn 100% cho chọn được tăng giảm %, mục III, IV và phần phê duyệt cũng cho chọn linh hoạt".
- `js/mau/10a.js`: số tham dự = số tổ viên (ô Tổng số) × tỷ lệ, làm tròn lên, luôn > 1/2 (`hso10aThamDu`); tỷ lệ mặc định 100%, − / + 5%, gõ 51–100 (`hso10aTlHTML`, nhớ `hsoLuu().tl10a`). IV "tán thành / tham dự" theo số tham dự in ở trên (tự tính / tự gõ; để chấm → IV chấm), tán thành > 2/3 (QĐ 70), tỷ lệ riêng mặc định 100% (`tl10aBq`). III a / b: ⌨ gõ hoặc chọn tên trong tổ (gợi ý `goiY`); Phê duyệt UBND lấy tên theo III. Cuối Chọn nhanh: Phê duyệt UBND cả phần ✍ chấm / 🤖 tự điền. Số tham dự, III a / b, IV ra Chọn nhanh.
- Khung mẫu chung (js/31): ô tự động có thể kèm nút riêng (`tuUi`), ô tự gõ có danh sách gợi ý (`goiY`).
- Phép thử mới `t364`; chuẩn in `t179` 10A ghi lại.

## 3.455 — 02/11/2026 — Khai báo riêng thống nhất mọi mẫu, trực quan liên kết 2 chiều (TK 2)
- **Anh 02/11:** "chỗ khai báo riêng trực quan rất hay, nên bố trí cho mọi mẫu, và có ký hiệu tương đồng — ví dụ chọn bên trong mẫu thì chỗ khai bên ngoài nổi bật lên để biết, còn khai báo thường bị dồn chữ rất xấu"; "càng trực quan càng dễ dùng" → làm cả bấm chữ trên bản xem trước.
- `js/31-o-mau.js`: phần dòng dùng chung `omO1Phan` / `omDsDong` (tên + nguồn · nút ✍ / 🤖 / ⌨ · giá trị · Chọn nhanh, vạch màu trái = nguồn, cùng màu nền ô trên mẫu); ⚙ Khai báo riêng hết dồn chữ (trước tên rơi vào cột 170 px), tiêu đề có tóm tắt số ô theo nguồn (`omDemNguon`), chọn cỡ chữ; bấm tên dòng → mở 🖼 trực quan đúng dòng.
- 🖼 Trực quan: khung phải = cả danh sách, dòng đang chọn mở rộng chi tiết cũ (`omKBChiTiet`: nguồn, tự gõ, chép tự động, chữ mẫu, mặc định ô, cả phần); bấm trên mẫu ↔ dòng sáng, `omKBDanh` viền đỏ + cuộn; gõ không mất con trỏ.
- Bản xem trước (`omXemGan` / `omXemBam`): chữ app điền rê chuột có viền màu nguồn (chỉ màn hình); bấm → dòng Chọn nhanh cột trái sáng + con trỏ vào ô, không có → mở trực quan đúng dòng.
- Mọi mẫu nền ô: nút ⚙ Khai báo riêng cạnh ⚙ Khai báo đơn vị; cột trái chỉ Chọn nhanh (có vạch màu); mẫu in kèm (01/TĐCK theo 09A) có nút ⚙ ngay ở Chọn nhanh.
- Phép thử mới `t363`; `t176`, `t184`, `t191`, `t201` cập nhật theo bố cục mới.

## 3.454 — 02/11/2026 — Mẫu 10A khóa trang 3–4, tự bù khi phần đầu dài (TK 2)
- **Anh 02/11:** "Mẫu 10A anh muốn khóa cứng trang cuối như vậy" (trang 3 bắt đầu "b) Tổ phó", trang 4 bắt đầu "III."); "trang 1-2 nếu có dài ra 1 dòng thì giảm…"; "có thể giảm dòng số hộ vay, vì ít khi tổ đủ 100".
- `js/mau/10a.js`: ngắt trang cứng bản in trước "b) Tổ phó" và "III. BẦU BAN QUẢN LÝ" (lớp `tr-sang-in`); app ước số dòng phần đầu trang 1 (`hso10aDong`, mốc `HSO_10A_DAU` = 15 ở js/25) — dư bao nhiêu dòng bớt bấy nhiêu hàng khung tổ viên (còn đủ ô cho tổ); tổ gần đủ 100 / khung để chấm → giữ 34 hàng, thu chiều cao hàng.
- **Word:** chưa khóa ngắt — Word các mẫu nền ô chưa theo canh / cỡ chữ của bản in (đoạn canh trái, chữ 13), khóa ngắt trong Word thành 5 trang; Word giữ như cũ (4 trang). Việc làm Word giống bản in để sau, chờ anh duyệt.
- Phép thử `t358` thêm 4 trường hợp (thường, Trưởng ấp tên dài, + Thư ký tên dài, khung để chấm + tên dài); chuẩn in `t179` 10A ghi lại.

## 3.453 — 02/11/2026 — Mẫu 10C theo quy chuẩn 10A, kết nạp / cho ra số lượng lớn (TK 2)
- **Anh 02/11:** "10C cũng tương tự, riêng 10C cho chọn hộ từ danh sách để kết nạp và cho ra khi chia tách số lượng lớn"; Về việc "Kết nạp tổ viên, cho tổ viên ra khỏi Tổ, bình xét cho vay, sửa đổi Quy ước hoạt động của Tổ,… và các nội dung khác"; "bảng kẻ ô tùy biến số dòng kết nạp, cho ra (cùng 1 bảng như nhau), số dòng họp bình xét thêm hoặc bớt"; "chọn KH từ danh sách tổ chọn từ cây địa bàn"; "cho ra là từ tổ đang chọn, kết nạp từ tổ khác và cũng có thể từ tổ của mình (hoàn thiện thủ tục)"; "kết nạp hay cho ra qua lại chỉ trong cùng 1 ấp".
- `js/mau/10c.js` (dùng chung `HST`): chữ 14, tiêu đề 15 + kẻ; Về việc **chọn nhiều** (tự theo việc đã làm: kết nạp / cho ra / có danh sách vay); chữ liền in thường, chấm giữ form; ấp / khu phố – xã / phường, Trưởng ấp; Chủ trì / Thư ký / cán bộ Hội "Ông (bà): tên ⇥ Chức vụ"; Hội bỏ xã; bảng I / II và bảng 2 có dòng tiêu đề lặp khi sang trang, **số dòng ＋ / −** (không ít hơn số hộ); tên theo Mã KH, hoa đầu từ; tách ô (cán bộ Hội 3, kết nạp / cho ra 2, chữ ký 4); Nhập liệu riêng (Điền hết / Tùy chọn); 2 trang.
- **Cột trái 10C** (`hso10cTrai`): bảng hộ vay 2 cột **Cho ra · Kết nạp** (loại trừ nhau; mới vào → Kết nạp, tất nợ / đã ra khỏi tổ → Cho ra tích sẵn), hộ khác ấp không cho tích Kết nạp; **➕ Kết nạp từ tổ khác (cùng ấp)**: hộp chỉ hiện tổ cùng xã + cùng mã ấp, tích / tích hết, "Kết nạp n hộ"; app nhớ hộ chuyển sang tổ nào (`chuyen10c`) → lập 10C cho tổ nguồn tự tích Cho ra.
- Sổ luật: QT-C-10 bổ sung "kết nạp / cho ra chỉ trong cùng 1 ấp".
- Phép thử mới `t362`; `t163` cập nhật; `t180` / `t181` 10C nhóm đổi bố cục anh duyệt; chuẩn in `t179` 10C. Hồi quy đủ.

## 3.452 — 02/11/2026 — Mẫu 10B theo quy chuẩn 10A (TK 2)
- **Anh 02/11:** "làm tiếp mẫu 10B theo đúng quy chuẩn 10A đã làm".
- **Phần chung mới `js/mau/0hst.js` (`HST`)** cho mẫu Hồ sơ Tổ làm lại (10B, 10C; 10A chuyển sang dùng chung lần sửa tới): `HST.ds` (tổ viên + TT / TP theo File Tổ trưởng, sắp Mã KH), `HST.bo` (chữ liền / chấm, ô 1 giá trị ⌨ đè, "Ông (Bà): tên", địa bàn, tab chức vụ, tiêu đề + Về việc vừa dòng + kẻ), `HST.bang` (bảng hộ vay: cột tích theo mẫu, lọc ấp, tìm, tích / bỏ hết, sắp), `HST.tach`, `HST.noi`, `HST.hoi`.
- Khung mẫu chung (js/31): **ô chọn nhiều** `nhieu:1` (nút bật / tắt theo thứ tự chọn, `chonTu` = theo việc đã làm, ➕ thêm nội dung).
- `js/mau/10b.js`: Về việc chọn nhiều (kết nạp tổ viên · bầu thay đổi thành viên BQL — tự theo việc tích); chữ 14, tiêu đề 15 + kẻ; chữ liền in thường, chấm giữ form (dòng chấm không xuống dòng); ấp / khu phố / thôn – xã / phường, Trưởng ấp / khu phố; "Ông (bà): tên" ⇥ "Chức vụ" (chủ trì, bầu thay); Hội bỏ xã; kết nạp in theo Mã KH, hoa đầu từ; PHÊ DUYỆT đậm; tách ô (bầu thay 4, UBND 4, chủ trì 3, chữ ký 2, tổ tại thôn / Hội, tổng số sau họp); Nhập liệu riêng (Điền hết / Chừa phê duyệt UBND / Tùy chọn); 2 trang, 3 chú thích giữ đáy trang 1.
- `js/25c`: 10B bảng hộ vay (cột Kết nạp, mới vào tích sẵn), ô bầu thay có danh sách tên trong tổ, Chọn nhanh; nút ⚙ Khai báo riêng chung cho mẫu có khối Nhập liệu riêng.
- Phép thử mới `t361`; `t180` / `t181` 10B vào nhóm đổi bố cục anh duyệt; chuẩn in `t179` 10B. Hồi quy đủ.

## 3.451 — 02/11/2026 — Thông báo kế hoạch dư nợ: giãn tiêu đề, gọn số (TK 2)
- **Anh 02/11** (ảnh Thông báo điều chỉnh KH dư nợ, tab Phân bổ KH): "giãn thêm dòng tiêu đề như hình, thu gọn khoảng trống số QĐ".
- `js/mau/07pb.js`: 2 dòng tiêu đề "THÔNG BÁO … KẾ HOẠCH DƯ NỢ" / "NĂM …" cách 6 pt giữa và sau (lớp `sau` — Word cùng thông số); chỗ trống số thông báo khi chưa có số 10 → 5 khoảng trắng.
- Phép thử `t253`, `t256` đạt.

## 3.450 — 02/11/2026 — Mẫu 10A: sửa thụt dòng Chủ trì (TK 2)
- **Anh 02/11** (ảnh): "chủ trì bị thụt vào".
- Nguyên nhân: khung tên trước tab thừa hưởng thụt đầu dòng 12,7 mm → thụt gấp đôi (cả III a / b). Sửa: khung tên `text-indent:0`.
- Dòng dài (Chủ trì có chức vụ + Hội): điểm tab lùi về sát tên để vừa 1 dòng; vẫn dài thì canh trái (không giãn chữ). III a / b dùng chung 1 điểm tab → thẳng hàng cả khi tên dài. Word theo cùng điểm tab.
- Ô 1 giá trị (họ tên trưởng thôn, chủ trì, chức vụ, Hội, thư ký, III a / b, UBND tổ trưởng / tổ phó, chữ ký): ⌨ tự gõ / 📝 chữ mẫu nay đè số liệu tự động (trước in số liệu tự động).
- `t358` thêm 3 ý; chuẩn in `t179` 10A.

## 3.449 — 02/11/2026 — Mẫu 10A: bảng hộ vay của tổ, họ tên ⇥ chức vụ, tách ô (TK 2)
- **Anh 02/11:** "app điền thì cách 1 tab và có 2 chấm, để chấm thì giữ form"; "Về việc dài thu nhỏ 1 cấp cho vừa 1 dòng hoặc cân 2 dòng"; "có dòng gạch dưới tiêu đề, dài bằng chữ Biên bản họp"; "Hội Nông dân, Hội Phụ nữ không cần ghi tên xã phường"; "mỗi dòng cho chọn tự động hay chấm ghi tay — phần III bầu, phần UB phê duyệt cũng vậy"; "chọn tổ hiện bảng danh sách hộ vay theo mã KH, dư nợ để loại hộ dư nợ = 0 — in theo mã KH, mặc định tích hết — phải có tổ trưởng, tổ phó".
- `js/mau/10a.js`: **bảng hộ vay của tổ** ở cột trái (`hso10aDs`, `hso10aBang`, lệnh `h10a.*`): tổ viên + **tổ trưởng / tổ phó theo File Tổ trưởng (MATT / MATP) dù không vay**, nhãn TT / TP, sắp Mã KH (bấm Dư nợ để sắp theo dư nợ), hộ dư nợ 0 tô vàng, nút bỏ tích hộ dư nợ = 0 (giữ TT / TP), mặc định tích hết, ghi kỳ số liệu; **in vào khung theo Mã KH**. Họ tên app điền: "Ông (Bà): tên" (trưởng thôn, chủ trì, thư ký, III a / b), III a / b và Chủ trì có **tab** trước "Chức vụ:" (Word: tab thật + điểm dừng 95 mm); để chấm giữ form gốc. Dòng Về việc dài → cỡ 13 vừa 1 dòng, không vừa → 2 dòng cân; **kẻ dưới tiêu đề dài bằng "BIÊN BẢN HỌP"**. Hội ở dòng Chủ trì bỏ xã / phường. **Tách ô**: III a / b · phê duyệt UBND (địa bàn / tổ trưởng / tổ phó) · địa bàn 2 dòng · chủ trì (họ tên / chức vụ / Hội) · chữ ký (trưởng thôn / chủ trì) — cách đã chọn ở ô cũ chuyển sang ô con.
- `hsoDocx` (js/25b): `span.tab` → tab, `p[data-tab]` → điểm dừng tab (chỉ mẫu dùng mới có tác dụng).
- Phép thử `t358` thêm ý, `t163` Tổng số tính cả TT / TP; chuẩn in `t179` 10A. Hồi quy đủ.

## 3.448 — 02/11/2026 — Mẫu 10A theo VB 4336, khai báo riêng dạng nút; cây lọc tên xã (TK 2)
- **Anh 02/11:** "cây lọc địa bàn bị lỗi ra vay trực tiếp" (ảnh: kỳ T10 cả 5 xã hiện "Vay trực tiếp"); "khai báo riêng làm 1 nút riêng như các mẫu Giao dịch xã"; "tổng số tổ viên để bên cột cuối, chữ 14 vẫn vừa"; "dòng phê duyệt UBND in đậm"; "họ tên — chức vụ ghi liền"; "phần Nhập liệu thiết kế cho đơn vay, mỗi mẫu thiết kế riêng"; "xã ấp tự đổi theo đơn vị hành chính"; VB 4336/HD-NHCS: tiêu đề "Biên bản họp về việc kiện toàn hoạt động của Tổ TK&VV theo Quyết định số 70/QĐ-HĐQT", nội dung "…tự nguyện họp để kiện toàn hoạt động của Tổ Tiết kiệm và vay vốn…".
- **Cây lọc (js/22g `toTenXa`):** tên xã của tổ lấy Mẫu 31 → File Tổ trưởng (TENXA theo mã tổ, ưu tiên) → danh bạ khách → danh mục; không bao giờ để tên dạng "… trực tiếp"; không ra tên → "Mã xã …". Nguyên nhân (suy từ code): file T10 cột Tên xã không cho ra tên thật, bước sửa 3.409 chỉ dựa Mẫu 31 + danh mục.
- **10A (`js/mau/10a.js`):** ô Về việc **Thành lập / Kiện toàn** — Kiện toàn đổi tiêu đề và câu nội dung theo VB 4336 (phê duyệt UBND giữ); chữ 14, tiêu đề 15; "Tổng số … tổ viên" ở dòng cuối cột 3; dòng PHÊ DUYỆT UBND in đậm; địa bàn "Ấp / Khu phố / Thôn …, xã / phường …", "Trưởng ấp / khu phố / thôn" theo tên ấp (để chấm giữ gốc); dòng chấm Trưởng thôn / Thư ký vừa 1 dòng; ô ✏ gõ trong lần làm (giờ, số người, biểu quyết, kết thúc) nay in đúng; 4 trang (in + Word).
- **Khối Nhập liệu riêng 10A:** Điền hết / Chừa phê duyệt UBND / Tùy chọn (tên phần theo 10A) — khung chung cho mẫu tự khai `dien` / `phanTen`, mẫu chưa khai như cũ.
- **Nút ⚙ Khai báo riêng** cạnh ⚙ Khai báo đơn vị: hộp mọi dòng theo thứ tự mẫu (nguồn, giá trị / nút chọn, Chọn nhanh, sang 🖼 trực quan, ↺ mặc định); cột trái chỉ còn dòng Chọn nhanh.
- Quy chuẩn mẫu ghi `QUY_CHUAN_KIEN_TRUC.md` mục 9.8. Phép thử `t358` cập nhật, mới `t360`; chuẩn in `t179` 10A. Hồi quy đủ.

## 3.447 — 02/11/2026 — Mẫu 10A: rà bố cục tổng thể (TK 2)
- **Anh 02/11:** "rà xem lại khung Mẫu 10A, đảm bảo bố cục tổng thể".
- **Sửa lỗi (từ 3.443):** biến dòng tổ viên trùng tên biến ngày họp → dòng "Thời gian bắt đầu" in sai "ngày 1/0/2"; nay in đúng ngày đã chọn (hoặc chấm).
- Chữ liền: thêm khoảng trắng sau ", xã", ", tỉnh" (thành phần tham dự, phê duyệt UBND), "kể từ tháng" — trước dính "xãGia Lộc", "tỉnhTây Ninh".
- Dòng "Thư ký" để chấm vừa 1 dòng (rút dòng chấm).
- Rà 4 trang (dữ liệu giả, bản in): trang 1 đầu mẫu + tổ viên 1–22 · trang 2 tổ viên 23–34 / 57–68 / 91–100, Tổng số, II.1–4 · trang 3 II.4a–5g · trang 4 hết II, III, IV, chữ ký (~4 cm), phê duyệt UBND (~3 cm dưới chỗ ký). Word 4 trang.
- `t358` thêm ý ngày họp. Hồi quy đủ 3.446: 238/239 — `t181` (chồng khít) 10A trượt do chữ liền anh chốt → 10A chỉ giữ cùng số trang (như 01/TD, 03/TD).

## 3.446 — 02/11/2026 — Mẫu 10A: chữ đều, khai báo riêng (TK 2)
- **Anh 02/11:** "chữ cả file không đều, lúc to lúc nhỏ, đậm lợt không khớp mẫu — font 13, tiêu đề Biên bản họp lớn hơn; điền tự động theo dạng gõ tự nhiên, để chấm mới giữ form ghi tay; tên qua bước hoa đầu từ; làm khai báo riêng mẫu từ trên xuống: Về việc có 2 loại (thành lập / củng cố — tạm chỉ đổi tiêu đề), số người, trưởng thôn, chủ trì…; họp định kỳ chọn quý hoặc tháng rồi ngày; nút chọn 1–2 hoặc danh sách sổ xuống, thêm được trong khai báo riêng; Thời gian / Địa điểm chỉ đậm phần có sẵn; vừa đủ 4 trang".
- `js/mau/10a.js`: cả mẫu cỡ 13 (ô "Mẫu số" góc phải giữ 11 như gốc), "BIÊN BẢN HỌP" cỡ 15; chữ điền **liền như gõ tay, in thường** (`lien`), ô trống giữ chấm; đậm đúng gốc (nhãn "Thời gian bắt đầu:", "Địa điểm:", "Tổng số:"…; "PHÊ DUYỆT…" thường); tên tổ viên, tổ trưởng, tổ phó, trưởng thôn, chủ trì, thư ký **hoa đầu từ** (`tenHoaDau`, không thêm dấu); khung tổ viên cỡ 13, tên dài thu 12 / 11 / 10; 4 trang (in + Word).
- Ô mới: **Về việc** (Thành lập / Củng cố — chỉ đổi dòng tiêu đề, nội dung + phê duyệt giữ "thành lập" chờ anh), **Họp định kỳ hằng tháng / quý** (chưa chọn → giữ "tháng (quý)"), ngày họp định kỳ + tiết kiệm lấy số đã gõ ở ô cũ.
- **⚙ Khai báo riêng 10A** ở cuối cột trái (mẫu Hồ sơ Tổ trước chưa có): đủ ô từ trên xuống, 🖼 Khai báo trực quan, Chọn nhanh mặc định Về việc · ngày họp · họp định kỳ · ngày · tiết kiệm. Bỏ 2 ô cũ cột trái (vẫn hiện nếu rút mô-đun 10A).
- Phần chung: khung mẫu nền ô (js/31) thêm **ô chọn** `l:'chon'` — ≤ 3 lựa chọn nút bấm, nhiều hơn danh sách sổ xuống, ➕ thêm lựa chọn riêng (`hsoLuu().omChon`), lệnh GD `omc.*`; Word (`hsoDocx`) giữ in thường cho chữ điền trong dòng đậm. Mẫu khác không dùng nên không đổi.
- Phép thử `t358` thêm ý; chuẩn in `t179` 10A ghi lại. Hồi quy đủ.

## 3.445 — 02/11/2026 — Scan: bổ sung ấp cho bản tổ trưởng thiếu ấp (TK 2)
- **Anh 02/11** (ảnh tab Scan): "t/h là tổ trưởng nhưng không nhận ấp" → duyệt: sửa lúc lưu + nút bổ sung cho bản cũ.
- Nguyên nhân (suy từ code): tổ trưởng nhận qua **chủ TK 104** (3.442) không có dòng File Tổ trưởng → ấp, tổ trống; tổ trưởng cũ từ File Tổ trưởng thiếu cột tên thôn; bản lưu từ bản app trước.
- `ttApBu(k)` (js/84): bản đã gắn mã KH mà trống ấp → ấp theo ① tổ (bảng tổ kỳ đang mở / danh bạ tổ) ② File Tổ trưởng mọi kỳ (mã KH = MATT hoặc mã tổ) ③ Mẫu 31 (chính khách đó, rồi ấp đa số món vay của tổ) ④ mã thôn đã có (TK 104) → tên ấp theo tổ / khách cùng mã thôn, cuối cùng danh mục Cài đặt. Không ra → để trống, vẫn ⚠ (không đoán). Ghi nguồn `k.apTu`.
- Lúc lưu (`scanLuuTu`, js/41): giữ `k.maTo`, tự gọi `ttApBu`. Bản đã lưu: nút **🔧 Bổ sung ấp (n)** trên thanh Chờ sắp xếp (lệnh `ttap.bu`) — anh bấm mới điền, chỉ điền ô trống.
- Dòng CCCD không nhận (QR không đọc ra tên, số không có trong Mẫu 31 / File Tổ trưởng): chờ anh cho biết người đó — chưa sửa.
- Phép thử mới `t359` (dữ liệu giả).

## 3.444 — 02/11/2026 — Mẫu 10A gọn 4 trang, chừa chỗ ký (TK 2)
- **Anh 02/11:** "bố cục lại còn 4 trang" → chọn cách A; "chừa chỗ ký tên cho thoải mái, có thể giảm lề và các giãn dòng dư".
- `js/mau/10a.js`: bỏ ngắt trang cứng trước phần II (khung 100 dòng cao cố định + Tổng số đã giữ bố cục — sửa tên không xô trang); lề trên / dưới 20 → 15 mm; thân bài giãn dòng 17 → 16 pt (chữ vẫn 14); khoảng trống dưới tiêu đề 11 → 6 mm; dòng khung 6,2 → 5,8 mm (`HSO_10A_CAO`); chỗ ký Thư ký / Trưởng thôn / Chủ trì 3 → 4 dòng trống; tiêu đề mục II–IV không treo cuối trang (class `kt-b`).
- Tên dài hơn ô → tự thu chữ 11 / 10 / 9 (`hso10aCo`), ô không xuống dòng.
- Kết quả (dữ liệu giả): bản in **4 trang**, trang 4 dưới "UBND CẤP XÃ (Ký tên, đóng dấu)" còn ~31 mm; Word (mở bằng LibreOffice) 4 trang, 100 tên dài vẫn 4 trang.
- Phép thử `t358` cập nhật; chuẩn in `t179` 10A ghi lại; `t180` `doiChuY` 10A thêm bỏ so lề (lề 15 mm anh duyệt).

## 3.443 — 02/11/2026 — Mẫu 10A: khung 100 tổ viên cố định (TK 2)
- **Anh 02/11:** "Mẫu 10A của tổ có tối đa 100 thành viên, dựng sẵn khung tối đa 100 tv, 3 cột, nằm trong trang 1 và trang 2, để khi thay đổi thành viên nếu gõ nhầm không ảnh hưởng trang 3, 4" → chọn 3 cột.
- `js/mau/10a.js`: danh sách tổ viên = khung cố định **100 ô, 3 cột × 34 dòng, đánh số dọc theo cột** (1–34 │ 35–68 │ 69–100), chữ cỡ 12, ô trống để chấm; "Tổng số" ngay dưới khung; "II. QUY ƯỚC" luôn sang **trang 3** (phần II → phê duyệt UBND vẫn 3 trang như mẫu gốc → cả mẫu 5 trang).
- Tích > 100 tổ viên → cột trái báo ⚠, chỉ in 100 người đầu, Tổng số 100.
- Phần chung (chỉ mẫu dùng mới có tác dụng): bộ in `trDan` (js/05) nhận `.tr-sang` = buộc sang trang; Word `hsoDocx` (js/25b): `.tr-sang` → ngắt trang (pageBreakBefore), bảng `data-cao` → dòng cao cố định (sửa tên không đẩy trang). Hằng `HSO_10A_TV / DONG / CAO` (js/25).
- Phép thử mới `t358` (dữ liệu giả). Hồi quy đủ 235/238 → sửa 3 phép (gộp sau): chuẩn in `t179` 10A ghi lại (anh duyệt đổi mẫu); `t180` 10A đổi bố cục chủ ý (`khop.json` `doiChuY`: 5 trang / gốc 4, không so vị trí dòng); `t309` bảng Tổ trưởng 7 cột (3.440 thêm CCCD — phép thử cũ chưa cập nhật).

## 3.442 — 02/11/2026 — Quét CCCD: đối chiếu chủ TK 104 (TK 2)
- **Anh 02/11:** "em cho quét số TK 104 cho chắc" → chọn **đối chiếu chủ TK 104**.
- `tk104TimTT` (js/28): File Tổ trưởng không khớp (số CCCD / CMND cũ / tên + ngày sinh) → rà MỌI file Sao kê TK 104 đã nạp — người đứng tên TK 104 là tổ trưởng; Sao kê không có số CCCD nên khớp **họ tên**, chỉ nhận khi **đúng 1 mã KH** mang tên đó (trùng → không đoán); tổ lấy theo File Tổ trưởng (MATT = mã KH) hoặc tổ đang có tổ trưởng mã KH đó (`trTTHienTai`) → lưu như tổ trưởng hiện tại / tổ trưởng cũ. Dòng báo ghi "chủ TK 104 <số TK> (cùng họ tên)".
- `t357` thêm 2 ý (9/9); Scan `t336`, `t337` đạt.

## 3.441 — 02/11/2026 — Quét CCCD: nhận tổ trưởng không vay qua mọi File Tổ trưởng (TK 2)
- **Anh 02/11:** "khi gặp CCCD em cũng cho rà ds các tổ trưởng cũ nếu đúng thì lưu luôn, hiện tại có 1 số tổ trưởng nhưng không có vay không nhận ra".
- **Nguyên nhân có thể (chưa có file thật để xác minh):** ① File Tổ trưởng / Danh sách tổ còn ghi **số CMND cũ 9 số** trong khi thẻ là CCCD 12 số → không khớp số; ② Mẫu 31 có **người trùng tên** (gợi ý) → app bỏ qua bước tra tổ trưởng (3.415 chỉ tra khi Mẫu 31 không có gợi ý nào).
- **Sửa:** `dsTimTT` (js/28) rà MỌI File Tổ trưởng đã nạp (mới nhất trước) theo số CCCD → số CMND cũ đọc từ thẻ (QR) → **họ tên + ngày sinh** (2 người trùng → không đoán); `trTimTT` (js/45) bảng tổ kỳ đang dựng khớp cả CMND cũ; `trTTHienTai`: cùng CIF tổ trưởng hiện tại của tổ → lưu như tổ trưởng hiện tại, không → tổ trưởng cũ. Quét CCCD (js/41) tra tổ trưởng cả khi Mẫu 31 chỉ có gợi ý trùng tên (không khớp số); 🔎 Tra Mẫu 31 hộp Lưu dùng CMND cũ + ngày sinh đọc từ thẻ.
- Phép thử mới `t357` (7 ý); Scan `t235`, `t336`, `t337`, `t338`, `t339` đạt.

## 3.440 — 02/11/2026 — Tra cứu: cột CCCD tổ trưởng trong bảng Tổ trưởng (TK 2)
- **Anh 02/11** (ảnh Tra cứu › Tìm theo Tổ trưởng): "anh muốn truy vấn được CCCD tổ trưởng từ đây, dùng cây lọc địa bàn".
- Bảng Tổ trưởng (js/58 `tcToTim`) thêm cột **CCCD**: **Đã lưu** / **Thiếu** — cùng luật 👑 Kiểm CCCD tổ trưởng (`ttkCo`, js/84: khớp mã KH tổ trưởng CIF hoặc số CCCD Danh sách tổ / Mẫu 31 với bản scan đã lưu); rê chuột thấy số CCCD + ngày lưu; lọc cột Đã lưu / Thiếu (js/77); dòng Cộng ghi đã lưu / tổng theo lọc địa bàn. Rút js/84 → không có cột (cắm rút).
- Phép thử mới `t356` (4 ý); `t246` sửa theo cột mới; Tra cứu `t107`, `t244`, `t247`, `t351` đạt.

## 3.439 — 01/11/2026 — Phân bổ KH: nạp QĐ từ mẫu Excel chuẩn, bỏ nhập file app cũ (TK 2)
- **Anh 01/11:** chọn "bỏ app cũ, nạp QĐ mới" + "file scan và chụp không chuẩn để đọc 100%, nên anh cần em đưa ra bố cục Xls chuẩn để anh cho Gemini tạo" → duyệt mẫu → "code rồi gộp".
- **Mẫu Excel** (⬇ Tải mẫu trong tab): HUONG_DAN (luật + lời nhắc cho Gemini) · QD (mỗi QĐ 1 dòng) · CHI_TIET (1 QĐ × 1 xã × 1 CT, triệu đồng, giảm ghi âm) · TONG (dòng tổng trên QĐ) · DM_CT (mã chương trình app).
- **📥 Nạp QĐ (Excel mẫu):** `pbTuXls` (js/47, thuần) đọc + kiểm; giao diện `pbNhapXls` / `pbXlsVe` / `pbXlsLuu` (js/48): **xem trước** — lỗi đỏ (thiếu cột, số QĐ không có ở QD, mã CT ngoài danh mục, số không đọc được, lặp) thì không cho lưu; tô vàng: đến 31/12 ≠ đã giao + tăng/giảm, tổng các xã ≠ dòng tổng QĐ, Gemini ghi "KHÔNG CHẮC", đã giao ≠ đến 31/12 QĐ trước, chưa ghép được xã; QĐ trùng (số + ngày + nguồn + xã) → **ghi đè / bỏ qua**. Bấm Lưu mới ghi.
- **Bỏ:** nút 📥 Nhập từ bản WPF + `pbTuWPF`, `pbNhapWPF` (anh chọn bỏ app cũ); QĐ đã nhập trước đây giữ nguyên.
- Phép thử: `t250` thay ý WPF bằng 6 ý mẫu Excel (69/69); `t252`–`t256` nạp QĐ giả qua mẫu Excel (tiện ích `tests/pb_gia.js`); mới `t355` (5 ý).

## 3.438 — 01/11/2026 — Tag nguồn văn bản theo số hiệu + loại văn bản Trung ương (TK 2)
- **Anh 01/11:** "Nghị định của CP có dạng số hiệu như vậy (54/2026/NĐ-CP) nên em nên có 1 tag riêng để chọn các VB của ban ngành TW" + "của ngân hàng tỉnh thường có dạng NHCS-KHTD, gặp loại này em lọc riêng 1 dạng tag gọi là chỉ đạo của Tỉnh" → "đồng ý em code".
- **Gói cắm rút mới `js/91-nguon-vb.js`:** `vbnNhom(số hiệu)` → 🏛 **VB Trung ương** (số/NĂM/ký hiệu, -CP, -TTg, -BTC, -NHNN, …/QH15…), 🏦 **NHCSXH Trung ương** (HĐQT, NHCS-TDNN / TDSV / KHNV, HD-NHCS), 📍 **Chỉ đạo của Tỉnh** (NHCS-KHTD); ký hiệu khác chưa có trong danh sách → không gắn. Khai / sửa văn bản: gõ số hiệu → tự thêm chip tag (gỡ được). Văn bản cũ: nút **🏷 Gắn tag nguồn (n)** đầu tab Văn bản — hỏi trước, chỉ thêm tag (`suaLuc` để đồng bộ). Lọc: bộ lọc tag sẵn có.
- **Trước:** số hiệu 54/2026/NĐ-CP đoán loại "Công văn". **Nay:** `doanLoai` nhận Nghị định · Thông tư · Nghị quyết · Chỉ thị · Luật · Quyết định (TTg) cho văn bản Trung ương; danh mục loại thêm 5 loại mới (1 lần, giữ loại cũ — anh bỏ thì không tự thêm lại; khóa `loaiVB3438` ghi sổ cài đặt).
- **Tự động khi thêm file (anh 01/11 "dạng 54/2026/NĐ-CP hiện em chưa có tự động"):** đọc chữ PDF "Số: 54/2026/NĐ-CP" trước chỉ ra "54" → nay đủ số hiệu (`rutSoHieu`, js/03); tên file "54_2026_NĐ-CP", "54-2026-NĐ-CP", "54 2026 NĐ-CP" → 54/2026/NĐ-CP (`tuTenFile`; ký hiệu phải VIẾT HOA để không nhận nhầm chữ thường); loại đoán theo số hiệu đủ (Nghị định dù nội dung có chữ "quyết định"). Mở hộp khai (`suaCho`): số hiệu Trung ương có sẵn → tự gắn tag; loại đang "Công văn" (đoán cũ) → đúng loại.
- Phép thử mới `t354` (23 ý); thứ tự nạp `t138`, phép thử nhanh 37/37 đạt.

## 3.437 — 01/11/2026 — Nút đổi chữ ô Tên văn bản (TK 2)
- **Anh 01/11** (ảnh khai văn bản tên viết HOA hết): "anh muốn có nút sang chữ thường, viết hoa đầu câu, hoặc chuyển hết sang chữ hoa, hoặc sang chữ hoa đầu từ như tên".
- Ô **Tên văn bản** (khai / sửa văn bản): 4 nút góc phải **aa** (thường) · **Aa.** (hoa đầu câu) · **AA** (hoa hết) · **Aa Aa** (hoa đầu mỗi từ) — `chuDoi`, `chuDoiNut` (js/06, lệnh GD `chu.doi`). Giữ nguyên ký hiệu / viết tắt: từ có số, "/", "-" hoặc trong danh sách (NHCSXH, HĐQT, QĐ, UBND, TK&VV…); gọn khoảng trắng thừa; đổi xong xem trước tên file cập nhật.
- Phép thử mới `t353` (8 ý).

## 3.436 — 01/11/2026 — Lãi tồn số liệu theo ngày (QT-C-03 bổ sung) (TK 2)
- **Anh 01/11:** "cách tính lãi tồn trước đây đúng, ví dụ món vay đã trả lãi đến ngày GD của tháng trước coi như không có lãi tồn, nếu chưa đến ngày GD tháng sau" → "code rồi gộp".
- **Kiểm:** công thức không đổi từ 24/10 (TH + QH); khác do loại file — Mẫu 31 **theo ngày** ghi Lãi tồn TH gồm lãi tính dồn từ phiên gần nhất đến ngày báo cáo, Mẫu 31 **chốt tháng** thì không (anh so tab Tổ T9: chỉ 3 người có nợ lãi ↔ 30/10: cả tổ có lãi tồn nhỏ).
- **Sửa (js/22g `toLaiTonNgay`, gọi trong dựng kỳ):** kỳ theo ngày — phiên gần nhất = ngày GD của điểm trong tháng của ngày số liệu (chưa tới → tháng trước, `toPhienGan`); món có Ngày GD gần nhất ≥ phiên → lãi tồn = Lãi tồn QH; không giao dịch ở phiên → giữ TH + QH; chốt tháng, món trực tiếp, dòng có cột lãi tồn riêng (Mẫu 10) không đổi. Mọi chỗ dùng `laiTon` theo (thẻ tổ, thẻ khách, số tháng lãi, bộ số, file đối chiếu, 06A).
- Sổ luật QT-C-03 ghi bổ sung (🔧 — giao ban chưa áp); hộp thư nhờ TK 1 áp + thêm trường hợp mẫu C03-2 + kiểm cột *Lãi DT chưa đến hạn*.
- Phép thử mới `t352` (10 ý); `t328` 38/40 như cũ.

## 3.435 — 01/11/2026 — Tra cứu theo ô kỳ góc phải, ghi rõ kỳ số liệu (TK 2)
- **Anh 01/11:** "anh chọn dữ liệu trên góc phải tháng 9 mà vẫn tính tháng 10" → "app sẽ mặc định lấy kỳ mới nhất nhưng khi anh chọn thì phải theo cột số liệu" + "em luôn ghi là lấy dữ liệu theo kỳ nào ở các bảng".
- **Trước (3.347, anh 24/10):** Tra cứu luôn lấy số liệu MỚI NHẤT, không theo ô kỳ. **Nay:** `tcKyDung()` (js/22h) = kỳ chung có số liệu → kỳ đó; chưa chọn / không có → mới nhất. Thẻ khách: món vay, Tổng dư nợ / QH / khoanh / lãi tồn, **Số dư 105 (QT-C-01, theo kỳ)** lấy kỳ đang dùng; đầu thẻ ghi **📅 kỳ**; khách không có ở kỳ chọn → báo "không có trong số liệu … (có ở …)"; nhân thân / SĐT / CCCD theo bản gần nhất (QT-C-22), dòng Số dư 105 khối Liên hệ ghi kỳ nguồn khi khác. Thẻ tổ + cây phạm vi + dòng LỌC ĐỊA BÀN theo kỳ đang dùng.
- Luật ghi `AGENTS.md`: mọi bảng / thẻ có số liệu ghi rõ kỳ.
- Phép thử mới `t351` (9 ý); Tra cứu `t107`, `t244`, `t246`, `t247`, `t277`, `t350` đạt.

## 3.434 — 01/11/2026 — Tra cứu khách: khối Tổ & địa bàn trọn trong ô (TK 2)
- **Anh 01/11** (ảnh thẻ khách): "khối tổ phải cuộn do số liệu nhiều, cân đối lại cho trọn trong ô".
- **Sửa (js/58 `tcToKhoiHTML` + CSS):** mã tổ (chép được) + nút 🏘 Tổ của điểm GD lên dòng tiêu đề khối; ghi chú "Số liệu ngày … theo Mẫu 31 …" → ⓘ rê chuột cuối dòng Thành viên; nhãn "Hội · Điểm". Hàng 3 cột: tối thiểu 170px như 3.337, nhiều số liệu thì cao thêm (không cuộn trong ô); cột Tổ rộng 1,3 phần.
- **Thẻ tổ (Tra cứu): bỏ nút 👪 Lập hồ sơ hộ mới vào tổ** — anh 01/11 "nút lập hs mới của tổ anh đã yêu cầu bỏ đi" (anh 29/10 đã bỏ; 3.410 gỡ Diễn biến tổ đã trả lại nhầm). Lập hồ sơ vào tổ vẫn có ở 🏘 Tổ của điểm GD (chọn tổ → 👪 Lập hồ sơ hộ mới vào tổ này) và Hồ sơ vay › Sổ hộ vay. Bỏ lệnh `tc.ketNap`; `t246` sửa theo.
- Chụp khổ 1366 / 1920 (bộ giả): khối Tổ cao vừa nội dung, không thanh cuộn. `t244` sửa theo (mã tổ ở tiêu đề); `t246`, `t247` đạt.

## 3.433 — 01/11/2026 — Tên xã không còn "Vay trực tiếp" (TK 2)
- **Anh 01/11** (ảnh Tra cứu khách có món GQVL): "chỗ khối liên hệ dòng địa chỉ sao lại có vay trực tiếp" — dòng Ấp · xã ghi "Thuận Tân, Vay trực tiếp".
- **Nguyên nhân:** dòng món vay trực tiếp trong Mẫu 31 ghi cột Tên xã dạng "… Vay trực tiếp"; 3.409 đã sửa cho cây địa bàn (`toTenXa`) nhưng danh bạ khách vẫn lấy nguyên chữ này.
- **Sửa:** danh bạ khách lấy tên xã ở dòng không phải "trực tiếp" (js/22); hàm chung `xaTenSach(mã xã, tên)` (js/22g) — tên dạng "trực tiếp" → tên xã của tổ cùng mã xã, không có → danh mục ⚙ Cài đặt; dùng ở Tra cứu (Ấp · xã, nơi ở gọn, danh sách) và địa chỉ mẫu hồ sơ (`hsoDiaChi` — 09A, 06A…). Danh bạ đã lưu cũng hiện đúng (sửa ở chỗ hiển thị).
- Phép thử mới `t350` (6 ý).

## 3.432 — 01/11/2026 — Có gì mới: hướng dẫn thử + chức năng đã bỏ (TK 2)
- **Anh 01/11:** "mấy hướng dẫn này em luôn ghi vào Có gì mới, và bỏ đi chức năng nào".
- Hộp ✨ Có gì mới: mục **"Thử trên máy — nút mới ở đâu"** (thay "Thử nhanh (5 phút)" cũ — 3 bước của bản 3.2xx) ghi từng nút mới theo bản: Tab › nút: bấm gì → thấy gì (17 dòng 3.415 → 3.431); mục mới **"Đã bỏ / thay thế"** (3.410 gỡ theo dõi tổ, 3.416.x thẻ tổ / danh sách tổ / 👑 bỏ tổ phó).
- `tools/bump.py`: spec **bắt buộc** `thu` (nút mới ở đâu, `[]` nếu không có), `bo` khi bỏ / thay chức năng — tự thêm lên đầu, giữ 20 dòng; mẫu `tools/mau_spec.json`, luật ghi `AGENTS.md`.
- `t192` kiểm 2 mục mới.

## 3.431 — 01/11/2026 — 06A số liệu mặc định cuối tháng trước; đổi tên hàm đối chiếu giao ban (TK 2)
- **Anh 01/11:** "lãi chỉ tính lãi tồn đến ngày báo cáo hoặc số liệu gần nhất có được, nên lấy đến cuối tháng trước làm mặc định".
- **Mẫu 06A:** khi VÀO 06A (bấm chip ở Hồ sơ vay / nút 📄 06A từ KTGS) app đặt kỳ số liệu = **Mẫu 31 chốt tháng trước**; chưa có → số liệu gần nhất trước cuối tháng trước; món chỉ có từ kỳ sau (giải ngân trong tháng này, mở từ KTGS) → kỳ có món. Báo "📅 06A: số liệu đến …"; sau đó anh đổi ô kỳ đầu trang tự do. `hso06aKyMD(kyCo)` (`js/mau/06a.js`), nút KTGS mang `data-ky`.
- **Đổi tên theo TK 1 (bỏ Tèo):** `slDCTeoTinh` → `slDCGBTinh` (`js/22k`, `js/90`, t328, t343, t347); chú thích `js/87`, t344 trỏ `tools/dap_an_giao_ban.py`. Đã gộp PR #449 của TK 1.
- t349 thêm 4 phép (kỳ mặc định 06A).

## 3.430 — 01/11/2026 — Mẫu 06A/TD vào kho mẫu (TK 2)
- **Anh chốt 01/11:** "Mẫu 06 kiểm tra nhiều hộ (hộ vay đúng); khi có sai cần kiểm tra đánh giá từng hộ dùng Mẫu 06A" (sai mục đích, 3 tháng KHĐ) · **mỗi món 1 phiếu** · **số tiền nợ lãi = lãi tồn tất cả** (Mẫu 31 chỉ có Lãi tồn TH + QH — `laiTon`) · "đưa vào kho mẫu, chỗ nào cần thì gọi".
- **Kho mẫu:** file gốc trống `tests/mau_goc/06a.docx` (đã bỏ tên người soạn) + mô-đun `js/mau/06a.js` (nền ô, nguyên văn mẫu, lề 20/20/18/27,5, TNR 13,5, dòng 18 pt) — tab **Hồ sơ vay › 06A/TD**: chọn người vay + món; ô tự điền: tên, mã KH, tổ trưởng, Hội, ngày số liệu, chương trình, số khế ước, giải ngân, dư nợ, nợ lãi, TK 105, mục đích (ngành nghề). Món đã chọn mà kỳ đang mở không còn dư nợ → để chấm (không lấy nhầm món khác).
- **Gọi mẫu:** `hso06aMo(mã tổ, mã KH, số khế ước)` → tab Hồ sơ vay chọn sẵn (`HSO_DEN`). KTGS › Mẫu 06 sau giải ngân (chọn đến tổ): mỗi món có nút **📄 06A**. Danh sách 3 tháng KHĐ: thêm nút sau khi chốt K5.
- Phép thử mới `t349` (Mẫu 31 giả: tự điền, mỗi món 1 phiếu, chữ đúng file gốc, Word, nút KTGS).

## 3.429 — 01/11/2026 — K4: kiểm tra 30 ngày chọn Tất cả / Lần 1; dọn bàn giao cũ (TK 2)
- **Anh chốt 01/11 (K4 / QT-C-15, tạm — chốt lại sau kỳ mới):** "kiểm tra 30 ngày cho chọn lần 1 và tất cả, tính món giải ngân tất cả; 727 chỉ quy định lần 1 nên khi giao kế hoạch cần tối thiểu theo văn bản, còn khi mình cần nên kiểm tra hết".
- **Mẫu 06 kiểm tra sau giải ngân:** chip **Tất cả (n)** (mặc định — như cũ) / **Lần 1 (m)** = món có "Ngày GN đầu tiên" trong tháng GN; thiếu ngày → báo, không tính Lần 1. Ghi chú cuối màn theo lựa chọn. `ktGNLan1`, `ktGNDem`, `ktGNLanHTML` (lệnh GD `ktgn.lan`), `ktGNTo` lọc theo `ktCH().gnLan`.
- **Dọn tài liệu (anh duyệt):** `BAN_GIAO_3224`, `BAN_GIAO_TK2_2510`, `BAN_GIAO_TIEP_TUC` → `docs/luu_tru/` (README); CLAUDE.md dòng đầu trỏ trạng thái hiện nay (`docs/nhat_ky/APP.md`, `TRANG_THAI_CHUNG.md`).
- Phép thử mới `t348` (dữ liệu giả). Hồi quy đủ, chốt lại mốc thước đo.

## 3.428 — 01/11/2026 — Bỏ tên "Tèo", bảng vai, nhật ký theo vai (TK 2)
- **Anh 01/11:** "anh muốn đổi đồng bộ bỏ Tèo … sau này anh sẽ gọi app, giao ban, TK 1, 2, 3 và Gemini — ai sẽ làm gì và ở đâu; các TK khi làm sẽ ghi nhật ký và bàn giao để có thể đổi vai trò".
- **Đổi tên tài liệu** (giữ file tên cũ 1 dòng trỏ — link raw giao ban đang dùng — tới ~01/12): `PHOI_HOP_CHUNG.md` · `QUY_TAC_SO_LIEU.md` · `TRANG_THAI_CHUNG.md` (+ `tools/trang_thai_chung.py`) · `GIAO_BAN_KY_NANG.md` · `KE_HOACH_KY_DOI_CHIEU.md` · `AP_KP_CU.md`; sửa mọi chỗ trỏ trong repo (30 file). Tên kỹ thuật `tests/teo/teo_ca.json` giữ tới khi TK 1 đổi cùng script giao ban.
- **Bảng vai** (`PHOI_HOP_CHUNG.md` mục 1): cổng App (Tủ hồ sơ) · cổng Giao ban (Project chat) · sổ chung; vai App chính (TK 2) · App phụ (TK 3) · Giao ban (TK 1) · Đọc tài liệu (Gemini — đề xuất, chờ anh giao), mỗi vai: làm gì, cửa / quyền ghi, nhật ký.
- **Nhật ký theo vai** `docs/nhat_ky/` (APP · APP_PHU · GIAO_BAN · GEMINI + README): cuối mỗi phiên 1 mục (đã làm · đang dở · bước tiếp · chờ ai · bẫy); đổi vai ghi BÀN GIAO / NHẬN VAI (mục 1a). TK 2 ghi mục đầu `APP.md` (tóm 3.409 → 3.428). `AGENTS.md`, `CLAUDE.md`, `BAT_DAU.md` sửa lời dẫn.
- Chữ app: "📤 File đối chiếu **giao ban**", "Bảng trạng thái chung". Hộp thư: thư gấp cho TK 1 (đổi link raw, cách gọi bên giao ban, tên file phép thử), TK 3, Gemini.
- `t325`, `t328`, `t344`, `t347`, `t138` đạt (sửa chữ nút trong phép thử).

## 3.427 — 01/11/2026 — Tèo: so file giao ban tự phân loại lệch, bảng trạng thái, luật chốt phải có phép thử (TK 2)
- **Anh 01/11:** "em đánh giá nên làm thì anh chốt làm, em code đi" — 3 ý TK 2 đề xuất (ý 2, 3, 1; ý 4 lịch kỳ sau 02/11).
- **Ý 2 — chốt luật = có phép thử** (`QUY_TAC_SO_LIEU.md` 1.10, đầu file): luật ✅ khi đủ câu chữ + ≥ 1 trường hợp mẫu `teo_ca` + hai bên chạy đạt; thiếu → 🔧. **Phân quyền** ghi `AGENTS.md`: kỹ thuật code / GitHub → TK tự chọn tối ưu; việc ảnh hưởng cách anh làm việc / luật → nêu ưu khuyết để anh chọn.
- **Ý 3 — 🔎 So file giao ban** (gói cắm rút mới `js/90-so-gb.js`, nút cạnh 📤 File đối chiếu Tèo): nạp `DOI_CHIEU_GB_<ngày>.csv` (bỏ dòng "#", lấy ngày số liệu), so từng tổ × 17 cột với `slDCTeoTinh`, tự gắn loại: **A** cùng luật mà lệch · **B** `so_tv` (QT-C-14 khác định nghĩa) / `so_mon_khd` (K5 chờ chốt) · **C** khác ngày số liệu · **D** tiền lệch ≤ 1 đồng · **?** dòng chỉ một bên / cột chưa có luật (không đoán); ĐTN ≡ DTN. Bảng tổng tiền 7 cột hai bên, lọc theo loại, 📥 CSV lệch gửi TK 1.
- **Ý 1 — bảng trạng thái Tèo** `docs/TRANG_THAI_CHUNG.md`, tự sinh bởi `tools/trang_thai_chung.py` (gắn vào `tools/bump.py` — mỗi bản tự cập nhật): bản app, sổ luật (✅ / 🔧 / ⏳, luật chờ chốt), phép thử chung chưa đạt hai bên, luật một bên chưa áp, chờ anh quyết (mục 13), hộp thư còn mở theo bên nhận. `AGENTS.md` trỏ tới.
- Phép thử mới `t347` (10 ý); `t138` đạt.

---
Các bản đến 31/10/2026 (3.4xx trở về trước): `docs/luu_tru/CHANGELOG_DEN_3110.md`.
