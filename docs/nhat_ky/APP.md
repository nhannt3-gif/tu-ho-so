# Nhật ký vai: App chính

> Hiện do: **TK 2** (nhận lại 10/11 từ TK 3, anh 10/11 "đọc trạng thái làm tiếp của TK bàn giao") · Làm ở: repo · `index.html`, `js/`, kho số liệu, bộ số / nháp văn bản đối chiếu. Bảng vai: `docs/PHOI_HOP_CHUNG.md` mục 1; cách ghi / đổi vai: mục 1a.
> **Mẫu mục** (thêm ở ĐẦU danh sách, mới nhất trên cùng; không dữ liệu khách / tên tổ trưởng / mã tổ):
>
> ```
> ### dd/mm/yyyy hh:mm — TK x · [PHIÊN | BÀN GIAO | NHẬN VAI]
> - Đã làm: … (bản / PR)
> - Đang dở: …
> - Bước tiếp: …
> - Chờ ai: anh / TK … (việc gì)
> - Lưu ý / bẫy: …
> ```

### 29/12/2026 — App (phiên cloud) · 3.697
- Đã làm: 3.697 nạp 1 file Mẫu 31 mới (1 truy vấn hệ thống gồm điểm GD + TK 105 + Ngày xuất) thay bộ 3 file. Nhận diện: hstd +'lai suat' bỏ khong 'ma diem giao dich'; dnct +khong 'lai suat'. Điểm GD tổ lấy mã+tên từ Mẫu 31 (js/22g-to.js chung + diemTu), KHÔNG lấy ngayGD (phá khuôn in/snapshot). t493 (9/9); hồi quy đủ + hoiquy2 + loạt phép đạt. Kèm: file .sql hoàn chỉnh + mini app "Kho câu truy vấn" (artifact) để lưu câu + điền ngày/PGD.
- Bẫy đã gặp (ghi để không lặp): (1) Dấu phân biệt Mẫu 31↔Dư nợ chi tiết phải là cột MỌI Mẫu 31 có nhưng Dư nợ chi tiết (hẹp) KHÔNG: Mức vay sai (t328 tối giản thiếu → rớt 13/60), Ngày vay sai (Dư nợ chi tiết t129/t130 CÓ Ngày vay → rớt), chỉ **Lãi suất** đạt. (2) Thêm cột vào `chung` (toDien) coi chừng đụng field có logic riêng — ngayGD gán Ngày GDXA thô sớm làm sai khuôn in GDX (t179) + snapshot (t276). (3) CO_GI_MOI thêm dòng phải bỏ dòng cũ nhất (giữ 15 — t192). (4) tests/lib phải đủ (jsqr, framework7, dompurify, heic-to, tesseract, qrcode-generator) mới chạy hồi quy đủ. (5) Câu "Mẫu 18" anh đưa là loan-detail giàu cột (khác Dư nợ chi tiết hẹp của app).
- Đối chiếu file thật 30/11: khớp Mẫu 31 chuẩn từng đồng (25.859 KU, dư nợ 758.904.696.648), 0 lặp, 105 gắn 17.636 KH, 253 tổ lấy điểm từ Mẫu 31.
- Đang dở: chưa gộp PR (chờ anh nhắn "gộp"). Giữ Danh sách tổ tùy chọn cho CCCD/TK104/tổ viên thực tế.
- Bước tiếp: anh thử nạp 1 file trên máy thật (bảng thử 3.697); bàn tiếp mini app query (lưu nhiều câu) + app mới.
- Chờ ai: anh (thử máy thật + duyệt gộp).
- Lưu ý: nguồn Oracle chỉ qua console SQL (SELECT), không nối trực tiếp / không dùng TK-pass nhúng HTNV.

### 28/12/2026 — App (phiên cloud) · 3.696
- Đã làm: gộp 3.695 (PR 760). 3.696 📥 gom tất cả ghi chú về hôm nay (anh chọn "gom hết"), ↶ / ↩ trả về; t492 9 ý.
- Việc chờ: anh thử gom + ♻ trên máy thật; kế hoạch bỏ Scan cũ.

### 27/12/2026 — App (phiên cloud) · 3.695
- Đã làm: gộp 3.694 (PR 759). 3.695 ghi chú Hôm nay: 📜 xem tất cả, ♻ tìm ghi chú đã mất, sao lưu đầu ngày mang ghi chú (js/04b8 mới, t492).
- Việc chờ: anh thử ♻ trên máy thật (đã nối Drive); kế hoạch bỏ Scan cũ.

### 26/12/2026 — App (phiên cloud) · 3.694
- Đã làm: gộp 3.693 (PR 758). 3.694: Hôm nay tự mang việc chưa xong sang hôm nay (t491) + Scan CCCD tổ trưởng theo tổ gần nhất (t474).
- Việc chờ: kế hoạch bỏ Scan cũ (chưa duyệt); chưa xác nhận "note cũ bị mất" trên máy anh.

### 24/12/2026 — App (phiên cloud) · 3.693
- Đã làm: gộp 3.692 (PR 757). 3.693 Scan CCCD hiện gọn theo Scan cũ (js/99n4 mới; t474/t475/t484 chỉnh).
- Việc chờ: kế hoạch chuyển 4 nút Scan cũ + bỏ màn cũ (anh chưa duyệt).

### 23/12/2026 — App (phiên cloud) · 3.692
- Đã làm: gộp 3.691 (PR 756), anh xác nhận gỡ xong, ổn. Tìm nguyên nhân Văn bản mất: rào xóa hàng loạt của nhật ký đồng bộ tính trên tổng sổ → 3.692 thêm rào theo ngăn (t490).
- Đang dở: chưa rõ điều làm ngăn Văn bản 1 máy trống lúc đầu — đã hỏi anh (báo đỏ? máy nào? xóa dữ liệu trình duyệt?).

### 23/12/2026 — App (phiên cloud) · 3.691
- Đã làm: gộp 3.690 (PR 755). 3.691 nhận KQGD trống số hiệu theo đầu trích yếu (t489).
- Scan CCCD: anh chưa bấm Gỡ 690 dòng — đã hướng dẫn.

### 23/12/2026 — App (phiên cloud) · 3.690
- Đã làm: gộp 3.689 (PR 754, hồi quy 366/366). 3.690 gỡ văn bản KQGD khỏi tab Văn bản + gỡ dòng thừa Lập chỉ mục ở Scan CCCD + Lập chỉ mục bỏ qua CCCD / Hồ sơ scan (t489).
- Lưu ý: nếu anh từng bấm Duyệt file KQGD ở khay thì file đã bị dời sang thư mục Văn bản trên Drive (Ma trận PDF vẫn đọc theo id file nên không hỏng).
- Đang dở: CHƯA rõ vì sao ngăn Văn bản máy anh bị trống.

### 23/12/2026 — App (phiên cloud) · 3.689
- Đã làm: gộp 3.688 (PR 753, hồi quy 366/366). 3.689 bỏ nhanh ở màn Chờ khai + thanh dưới khay; kho riêng gồm thư mục Scan; Lập chỉ mục chỉ nhận văn bản trong thư mục Văn bản (dấu app cũ ở thư mục khác bỏ qua) + gỡ văn bản dựng nhầm (KQGD). Anh: v3.688 "chưa thấy ý 1", khay 178 ảnh Scan chờ sắp xếp, "các file kqgd cũng bị dính vào".
- Đang dở: CHƯA rõ vì sao ngăn Văn bản máy anh bị trống.

### 22/12/2026 — App (phiên cloud) · 3.688
- Đã làm: gộp 3.687 (PR 752, hồi quy 364/365, t216 sửa). 3.688 Lập chỉ mục bỏ qua kho riêng + bỏ nhanh khay chờ + Sao lưu nhận lại thông tin văn bản dựng lại (t488).
- Đang dở: CHƯA rõ vì sao ngăn Văn bản máy anh bị trống (chờ anh kể thao tác trước đó).
- Chờ anh: "gộp" 3.688.

### 22/12/2026 — App (phiên cloud) · 3.687
- Đã làm: gộp 3.686 (PR 751). 3.687 gỡ 🔎 Rà CCCD cũ (js/42) theo anh "Gỡ Rà cũ luôn" (t487; bỏ ý Rà ở t208/t210/t217/t223).
- Bước tiếp: gỡ tiếp code CCCD trong hàng quét tab Scan cũ (chế độ Thẻ) — báo anh danh sách trước.

### 22/12/2026 — App (phiên cloud) · 3.686
- Đã làm: gộp 3.685 (PR 750). 3.686 gỡ bước 1 — tab Scan cũ không quét CCCD, sang Scan CCCD (t486; sửa ý cũ ở 7 phép thử).
- Đang dở: 🔎 Rà CCCD cũ (js/42) GIỮ — gỡ thì mất Rà Drive (file thả tay, sai thư mục) và 4 phép thử t208/t210/t217/t223; chờ anh xác nhận.
- Bước tiếp: gỡ tiếp code CCCD trong tab Scan cũ (hàng quét chế độ Thẻ) khi đã không còn lối vào.

### 22/12/2026 — App (phiên cloud) · 3.685
- Đã làm: gộp 3.684 (PR 749, hồi quy 364/364). 3.685 Quét CCCD ở form lưu như Scan CCCD (t485).
- Bước tiếp: gỡ code Scan cũ — CHỜ ANH DUYỆT danh sách đã sửa (70 báo trùng còn phục vụ form; 99m gắn với ☁ Nối lại bản khôi phục 3.672).

### 22/12/2026 — App (phiên cloud) · 3.684
- Đã làm: gộp 3.683 (PR 748). 3.684 Rà đọc lại hàng loạt + cảnh báo từ thẻ (js/99n3, t484).
- Bước tiếp: Quét CCCD ở form (js/44) lưu kiểu Scan CCCD → gỡ dần code Scan cũ (99m, 70 trước).

### 22/12/2026 — App (phiên cloud) · 3.683
- Đã làm: gộp 3.682 (PR 747, hồi quy 360/360). 3.683 QUET đọc PDF nhiều trang + thanh chọn Lưu PDF / Lên Drive. t483.
- Bước tiếp: 3.684 Rà hàng loạt + hạn thẻ → Quét CCCD ở form lưu kiểu mới → gỡ dần code Scan cũ.

### 22/12/2026 — App (phiên cloud) · 3.682
- Đã làm: 3.682 Tra trong hộp Sửa gộp 1 dòng vay + tổ trưởng (M.gopKQ, t482). Rà soát Scan cũ ↔ Scan CCCD; anh duyệt "code và gộp theo đề xuất".
- Bước tiếp (đề xuất đã duyệt): PDF nhiều trang + Lưu PDF / Lên Drive chọn nhiều → Rà hàng loạt + hạn thẻ → Quét CCCD ở form lưu kiểu mới → gỡ dần code Scan cũ. Chữ ký: anh yêu cầu sau khi CCCD ổn.
- Chưa chốt: kiểm thiếu CCCD hộ vay theo tổ (A3), giao diện điện thoại riêng (A7) — giữ nguyên, chờ anh.

### 22/12/2026 — App (phiên cloud) · 3.681
- Đã làm: gộp PR 743–745 (3.678–3.680). 3.681 thanh bên vẽ 1 lần sau DOMContentLoaded (anh "em cho vẽ 1 lần đồng bộ") — Scan CCCD / Ma trận PDF không hiện chậm. t481.
- Bước tiếp: 3.682 ✍ Chữ ký trong Scan CCCD → tab Scan mới → gỡ CCCD khỏi tab Scan cũ.
- Lưu ý / bẫy: mục thanh bên do file 99* thêm vào DH_MUC — giờ vẽ sau khi nạp hết file, không cần tự gọi dhVe.

### 22/12/2026 — App (phiên cloud) · 3.680
- Đã làm: 3.680 Scan CCCD quét theo luồng tab Scan cũ ① Chỉnh › ② Xem › ③ Lưu & gửi; ảnh vẫn do QUET cắt (anh: bộ mới nhận viền tốt hơn). t480. Nhánh tách từ 3.679 (PR 743 → 744 → bản này, gộp theo thứ tự).
- Bước tiếp: 3.681 ✍ Chữ ký trong Scan CCCD → tab Scan mới → gỡ CCCD khỏi tab Scan cũ.
- Lưu ý / bẫy: "Quét gì?" giữ hộp QUET (anh nói "chỗ này làm như cũ" — em hiểu là luồng các bước; nếu anh muốn hộp Quét gì? kiểu cũ 4 loại thì làm thêm).

### 22/12/2026 — App (phiên cloud) · 3.679
- Đã làm: 3.679 Scan CCCD gộp bản trùng (khóa người mã KH ⇄ số CCCD, chip ⧉ Trùng, hộp Gộp) + đã có số CCCD thì không tự gán theo họ tên. t478. Nhánh tách từ 3.678 (chưa gộp).
- Bước tiếp: 3.680 quét theo luồng cũ ① Chỉnh › ② Xem › ③ Lưu & gửi (giữ bộ nhận viền QUET mới — anh: "bản mới tự nhận viền cccd tốt hơn bản cũ") → 3.681 ✍ Chữ ký.
- Lưu ý / bẫy: t473 ⑤ thỉnh thoảng trượt do DBN.SO.kd chưa đăng ký kịp (chạy lại thì đạt). Phép thử chỉ dùng tên / mã giả — không lấy từ ảnh anh gửi.

### 22/12/2026 — App (phiên cloud) · 3.678
- Đã làm: 3.678 Scan CCCD — luật gán tổ anh chốt (TT → tổ mình · còn vay Mẫu 31 mới nhất → tổ · hết vay → chỉ ấp); ✏ Sửa dùng cây LỌC ĐỊA BÀN ('sccs', không đổi lọc tab) + 💡 Máy gợi ý. t477; t474 / t475 sửa theo luật mới. Hồi quy đủ.
- Bước tiếp: 3.679 ✍ Chữ ký trong Scan CCCD → 3.680 tab Scan mới → gỡ CCCD khỏi tab Scan cũ.
- Lưu ý / bẫy: gợi ý "tổ anh chọn lần quét gần nhất" chưa làm (app chưa nhớ tổ lúc quét) — nếu anh cần thì làm sau.

### 22/12/2026 — App (phiên cloud) · 3.677
- Đã làm: 3.677 Scan CCCD nhận tổ trưởng kỹ hơn (SCC.timTT: mã KH · số CCCD kể cả khi có mã KH mà Mã TT trống · CMND cũ trên thẻ · mất 0 đầu · họ tên + ngày sinh; trùng tên cùng tổ / Mã TT khác → ⚠ không tự gán). t476. Anh chốt 3 câu tab Scan theo đề xuất ("em"): người chưa có CCCD vẫn lưu chữ ký · bản tài liệu cũ xem ở "Bản cũ" · PDF nhiều trang / JPG 1 trang; lưu cả máy + Drive; Chữ ký làm mới trong Scan CCCD.
- Bước tiếp: 3.678 ✍ Chữ ký trong Scan CCCD (dùng D.kyAnh + đồng bộ sẵn) → 3.679 tab Scan mới → gỡ CCCD khỏi tab Scan cũ (danh sách anh duyệt).
- Lưu ý / bẫy: Drive app chỉ có quyền drive.file → thư mục Drive "chọn được" = thư mục con app tạo trong Tủ hồ sơ.

### 22/12/2026 — App (phiên cloud) · 3.676
- Đã làm: 3.676 Scan CCCD — hộp ✏ Sửa bản quét làm lại theo hộp cũ (ảnh 2 mặt phải; App đọc từ thẻ; tra Mẫu 31 / DS tổ trưởng các kỳ → bảng Chọn; Xã › Điểm › Ấp → tổ; thay mặt thẻ; Ctrl+Enter) + bản chưa có tổ lọc theo tên xã / ấp + 💾 Xuất file (js/50) ở khung xem. t475. Anh 22/12 "làm như vậy và cải tiến thêm" · "em làm tối ưu trong thời gian anh đi làm".
- Chờ anh: thử bảng 3.676; chốt 4 câu tab Scan mới (thư mục máy / Drive · Chữ ký chuyển sang Scan CCCD · bản tài liệu cũ để mục "Bản cũ" · PDF / JPG mặc định) trước khi code 3.677.
- Lưu ý / bẫy: "Mẫu 31 các kỳ" = danh bạ gộp (KHO.dsKhach, trường ky) — chưa có bảng riêng từng kỳ. Lớp `.rong` toàn app là khối "trống" (căn giữa, đệm) — đừng dùng làm tên lớp ô rộng.

### 22/12/2026 — App (phiên cloud) · 3.675
- Đã làm: 3.675 Scan CCCD gọn màn nhỏ (chỉ CSS: điện thoại ẩn cột Ngày / Lưu, hộp ✏ 1 cột; <1200px ⋯ ❓ dính phải; <900px ẩn đếm bản). t474 ⑬. Anh cho "tự tối ưu và tự gộp".
- Chờ anh: thử máy thật bảng 3.674 + 3.675.
- Lưu ý / bẫy: cột ẩn theo `nth-child(6/7)` của `.scc-ds` — đổi thứ tự cột Bảng phải sửa CSS theo.

### 22/12/2026 — App (phiên cloud) · 3.674
- Đã làm: gộp 3.673 (#738); 3.674 Scan CCCD giao diện mới (thanh nút bố cục tab Scan, chip + TT còn thiếu CCCD + ⚠ Cần khai, LỌC ĐỊA BÀN dùng chung `PV_DUNG.scc`, Bảng / Danh sách / Cây, Khung xem ↑ ↓, ✏ Sửa / khai báo `k.tay`, Khai chung tổ) + gói mới js/99mq `QUET` (dịch vụ quét chung). QUY_CHUAN mục 20. t474, t473 sửa theo.
- Chờ anh: thử máy thật bảng 3.674 (anh duyệt "code và gộp luôn" — đã tự gộp).
- Bước tiếp (chưa duyệt code): chữ ký gắn theo người vào Scan CCCD; tổ phó; bản dựng lại tab Scan = giao diện `QUET` + lưu vào thư mục chọn (lập danh sách gỡ CCCD / quản lý hồ sơ → anh duyệt).
- Lưu ý / bẫy: lớp CSS `.cu` toàn app có gạch ngang — huy hiệu dùng `scc-b-*`. Lọc địa bàn chỉ lọc được bản có mã tổ khớp Danh sách tổ kỳ đang dùng (`KHO.kyDung().to`). `pvGan` → đổi địa bàn ở Scan CCCD đổi luôn phạm vi chung các tab (đúng luật mục 17).

### 21/12/2026 — App (phiên cloud) · 3.673
- Đã làm: 3.673 tab mới 🪪 Scan CCCD — gói js/99n `SCC` (sổ tra Mẫu 31 + DS tổ, quét chọn nhiều ảnh / webcam, ghép 2 mặt, giữ cũ / dùng mới, ☁ Dựng lại từ Drive theo tên file, chốt chặn xóa nhận / gửi, kiểm khi mở, ✓ CCCD ở Tra cứu KH). Bỏ ý 3.673 cũ (truy vết nhật ký). t473.
- Chờ anh: thử máy thật bảng 3.673 (nhất là ☁ Dựng lại trên dữ liệu thật); "gộp".
- Bước tiếp (chưa duyệt code): chữ ký gắn theo người; tổ phó (cờ `SCC.TP`); ✓ ở danh sách tổ + màn thiếu CCCD TT/TP; bản 4 bỏ CCCD khỏi tab Scan cũ.
- Lưu ý / bẫy: chốt chặn bọc `kdDbnAp` / `DBN.day` — đụng đồng bộ thì chạy t473 ⑤⑥. CSS chung `td:first-child` sticky 150px — bảng SCC đã ghi đè.

### 21/12/2026 — App (phiên cloud) · 3.672
- Đã làm: 3.672 ☁ Nối lại bản khôi phục từ Drive (js/99m SKP.moNoi / keHoach / apNoi — chỉ GET Drive, ghép theo số CCCD, xem trước). t471.
- Đính chính 3.671: file trên Drive không vào thùng rác → 146 bản mất theo đường khác (nghi: máy danh sách Scan thiếu đồng bộ "xóa" sang máy kia qua DBN choDay null) — CHƯA kiểm chứng.
- Chờ anh: thử ☁ Nối trên máy thật; trả lời dùng mấy máy / máy nào bị xóa dữ liệu → tìm đường mất thật; "gộp".
- Lưu ý / bẫy: nhiều bộ cùng số (hậu tố (n)) giữ nguyên — anh xem tay.

### 21/12/2026 — App (phiên cloud) · 3.671
- Đã làm: 3.671 Scan — sửa gốc "bản khôi phục trống tên": js/36 `kdDbnAp` xóa hẳn ở máy kia (xh / rac=null) nay bỏ ảnh trong máy (`kdXoaAnhScan`, `KD_RAC_BO`); js/11 tên tạm cột Tên; gói mới js/99m `SKP` (lọc ♻ Bản khôi phục, ⧉ trùng CCCD, Sắp xếp không tự xếp bản trùng). t470 (①–③ trượt với mã cũ).
- Chờ anh: thử máy thật bảng 3.671; "gộp".
- Lưu ý / bẫy: anh đã bấm ♻ Khôi phục (146 bản) + đang chạy đọc CCCD — bản trùng bản đã có KHÔNG xếp bằng 🧹 (lưu thêm "(2)" + đẩy Drive). Ảnh mồ côi đã có sẵn chưa dọn (ngoài phạm vi). Bản Tài liệu khôi phục chưa so trùng.

### 21/12/2026 — TK 2 · 3.670
- Đã làm: gộp 3.669 (#733); 3.670 Giấy lĩnh "Tại Ngân hàng" ghi sẵn "Chính sách xã hội Gò Dầu" / để chấm (gl670 tự điền 1 lần). Ghi lại chuẩn gdx_gl_104 / 105. t469.
- Chờ anh: "gộp" 3.670.

### 21/12/2026 — TK 2 · 3.669
- Đã làm: gộp 3.668 (#732); 3.669 Giấy lĩnh dòng tên PGD: Ghi sẵn (mặc định, máy cũ tự điền 1 lần theo Bảng kê) / Để chấm. t468.
- Chờ anh: "gộp" 3.669; thử máy thật 3.667–3.669.
- Lưu ý / bẫy: cờ gl669 — chỉ tự điền tên PGD 1 lần; anh xóa trống thì in chấm.

### 18/12/2026 — TK 2 · 3.668
- Đã làm: gộp 3.667 (#731); 3.668 Mẫu 12 chọn tổ in sẵn tên (không nhớ) + tự chia tờ (STT từ 1, không ghi số tờ), In / PDF / Word đủ tờ. C12 chốt: 10A giữ Mã KH. t467.
- Chờ anh: thử máy thật 3.667 (Word Mẫu 12) + 3.668.
- Lưu ý / bẫy: X.d của Mẫu 12 trong gdxChup đã lọc tổ đã chọn — đếm theo danh sách gốc dùng gdxDiem(C.m12SelectedDiem).

### 18/12/2026 — TK 2 · 3.667
- Đã làm: 3.667 Mẫu 12/GDX nút 📝 Word (gdxHTML12Word theo khuôn hsoDocx; bản in giữ nguyên); hsoDocx thêm data-cao-than (hàng thân bảng cao cố định). t466.
- Chờ anh: thử Word Mẫu 12 trên máy thật; C12 thứ tự tổ viên 10A.
- Lưu ý / bẫy: hsoDocx chỉ đọc khuôn p / table (lớp c, b, i, sNN, ke, luoi, data-w) — mẫu dựng bằng flex / style riêng (GDX…) phải dựng bản Word riêng; ô trống trong Word cao theo cỡ chữ mặc định 13 pt → muốn hàng thấp dùng data-cao-than.

### 17/12/2026 — TK 2 · 3.666
- Đã làm: đo lại cả app (gia31): tab không giật; Sao kê toàn PGD chậm nhất — tdnTien (toLocaleString mỗi lần) 1,5–1,7 s. 3.666: tdnTien dùng Intl.NumberFormat dựng sẵn + coChuHTML đổi chuỗi — kết quả y hệt (HTML báo cáo 5,7 triệu ký tự giống từng ký tự); ct 2,0 → 1,1 s. t465.
- Chốt 17/12 (sau gộp #730): DỪNG tối ưu — bỏ "bỏ cột trống Mẫu 31" (167 chỗ liệt kê cột của dòng → dễ sai báo cáo; không đếm file thật nữa); không đụng vuaTrang (đổi cách ngắt trang → bản in khác) / trRut (lợi ~0,3 s, rủi ro). Anh báo chỗ chậm cụ thể trên máy thật thì đo + sửa đúng chỗ. Tab Scan gọi QTL: để sau.
- Lưu ý / bẫy: 2 phiên cùng làm App — đặt tên phép thử mới phải xem `ls tests/t4*.js` trên main mới nhất (lần này suýt ghi đè t463 của phiên kia, đã khôi phục).

### 17/12/2026 — App (phiên cloud) · BÀN GIAO (main = 3.665, anh đang thử máy thật)
- Đã làm (16–17/12, đều đã gộp): gộp 3.663 (#727, TK 2 — Scan gửi ảnh JPG) · **3.664** In DS tổ A4 ngang + Tuổi TT / Tuổi TP / SĐT tổ phó / Dư nợ tổ (#728, js/58b, t463) · **3.665** Mẫu 10A danh sách tổ viên 2 cột đánh số theo trang (1–30 / 31–100), khung 100 ô, khóa 5 trang (#729, js/mau/10a.js + js/25b Word, t464; t358 / t179 / t435 / t180 cập nhật mốc).
- Đang dở: — (không có code dở).
- Bước tiếp: sửa lỗi anh báo khi thử máy thật 3.664 / 3.665; nếu anh chọn đổi thứ tự tổ viên 10A (C12) → làm bản sau (đổi luật 3.449, phải hỏi lại anh cách xếp tên).
- Chờ ai: **anh** thử máy thật 3.664 (Tra cứu KH › 🖨 In DS tổ: A4 ngang, tuổi, SĐT tổ phó, dư nợ khớp Tổ TK&VV) + 3.665 (Hồ sơ Tổ › 10A: 5 trang, Word 5 trang) — bảng thử `docs/BAN_GIAO_VIEC_CON_LAI.md`; **anh** quyết C12 (thứ tự tổ viên 10A).
- Lưu ý / bẫy: 10A trang 2 khung 35 hàng × 7,1 mm chỉ dư ~8 mm — đổi cỡ chữ / lề / hàng phải đo lại (t464 "không tràn"); bảng có lớp `tr-sang-in` → Word chèn đoạn ngắt trang 1 pt (js/25b, chỉ 10A dùng). In DS tổ: tuổi tổ phó tra danh bạ khách theo MATP (File Tổ trưởng không có ngày sinh tổ phó) → tổ phó không vay để trống. Bản sao nông (shallow) trong phiên cloud: đặt `remote.origin.fetch` cho nhánh mới, nếu không hook báo "chưa đẩy" sai.

### 16/12/2026 — App (phiên cloud) · 3.665
- Đã làm: gộp #727 (3.663) + #728 (3.664). 3.665 Mẫu 10A (js/mau/10a.js) mục I 2 cột đánh số theo trang (1–30 / 31–100), khung 100 ô, khóa 5 trang (II · 5. · III); Word (js/25b) bảng tr-sang-in → đoạn ngắt trang 1 pt. t464 mới, t358 sửa theo bố cục mới.
- Chờ anh: thử máy thật bảng 3.665; quyết thứ tự tổ viên 10A (mẫu anh gửi: TT, TP đầu rồi theo tên — app đang theo Mã KH 3.449).
- Lưu ý / bẫy: trang 2 khung 35 hàng × 7,1 mm chỉ dư ~8 mm — đổi cỡ chữ / lề 10A phải đo lại (t464 ý "không tràn").

### 16/12/2026 — App (phiên cloud) · 3.664
- Đã làm: 3.664 In DS tổ (js/58b TCIN) A4 ngang 12 cột: + Tuổi TT / Tuổi TP / SĐT tổ phó / Dư nợ tổ, dòng Cộng có dư nợ. t463. Nhánh nối tiếp 3.663 (#727) — gộp sau #727.
- Chờ anh: thử máy thật (bảng thử 3.664); gộp #727 trước rồi PR này.
- Lưu ý / bẫy: File Tổ trưởng không có ngày sinh tổ phó → tuổi TP tra danh bạ khách theo MATP (tổ phó không vay → trống). Dư nợ tổ = tổng dn KHO.tvChuan (không lấy cột DUNO File Tổ trưởng).

### 16/12/2026 — TK 2 · 3.663
- Đã làm: gộp 3.662 (#726); 3.663 Scan hộp ⑤ thêm 🖼 Gửi ảnh JPG + 📋 Chép ảnh (máy tính); QTL.guiNhieu. t462; t151 đếm 4 nút chuẩn cũ.
- Chờ anh: tab Scan gọi QTL (để sau); đếm cột trống Mẫu 31 thật (giảm giật mở app).
- Lưu ý / bẫy: nút mới ở hộp Scan có data-sx (scanDaNut đánh ✓) — nút cũ vẫn onclick + scanDa.

### 16/12/2026 — TK 2 · 3.662
- Đã làm: gộp 3.660 + 3.661 (#725 — CI phần 2 lần đầu lỗi cài trình duyệt (packages.microsoft.com 403), chạy lại 1 lần đạt); 3.662 lọc màu cũng ở luồng nền (chép chuỗi bọc apLoc js/13 → 35 → 52). Trang đứng 4 trang: 0 ms.
- Chờ anh: Scan lưu JPG + gửi Zalo; tab Scan gọi QTL (để sau); đếm cột trống Mẫu 31 thật.
- Lưu ý / bẫy: gói mới bọc apLoc → thêm vào XLN.CHUOI / TEN_PHU, nếu không XLN rơi về cách cũ (vẫn đúng nhưng chậm).

### 16/12/2026 — TK 2 · 3.661
- Đã làm: 3.661 XLN (js/13) Scan cắt nắn ở luồng nền, lọc màu trên trang (js/35, js/52 bọc apLoc); tự về cách cũ khi lỗi. t461. Đính chính 3.660 (Xám / Đen trắng không dùng locGiayTrang).
- Chờ anh: Scan lưu JPG + gửi Zalo (mục 4); tab Scan gọi QTL (để sau); đếm cột trống Mẫu 31 thật.
- Lưu ý / bẫy: XLN chép mã hàm js/13 vào luồng nền theo danh sách XLN.TEN — bước hình học gọi hàm mới thì thêm tên; hàm bị bọc (js/68) phải có .goc.

### 16/12/2026 — TK 2 · 3.660
- Đã làm: gộp 3.659 (#724); 3.660 ô ngày / giờ kiểu Việt dùng chung NGVN (js/21) áp hộp Biên bản họp; Scan lọc Giấy trắng nhanh ~10 lần (ảnh trùng khớp 0 điểm lệch); nút ⚡ camera qua lệnh chung. t460.
- Chờ anh: các đề xuất Scan còn lại (2 luồng nền · 3 tab Scan gọi QTL — anh "để sau" · 4 Scan lưu JPG + gửi Zalo); đếm cột trống Mẫu 31 thật.
- Lưu ý / bẫy: ô ngày NGVN = ô chữ + ô date ẩn (.ngvn-an) mang data-lenh — phép thử / code cũ đặt value ô date rồi bắn change vẫn chạy.

### 14/12/2026 — TK 2 · 3.659
- Đã làm: gộp 3.658 (#723); 3.659 ảnh kèm ghi chú thành chip 🖼 / 📄 (số ảnh), bấm mới mở; gỡ ảnh trong khung xem. t459. Báo anh rà soát tab Scan (5 đề xuất) — anh: tab Scan gọi QTL để sau.
- Chờ anh: duyệt đề xuất tối ưu Scan (1 lọc Giấy trắng nhanh hơn + 5 nút camera kiểu chung); đếm cột trống Mẫu 31 thật (tốc độ mở app).
- Lưu ý / bẫy: danh sách ghi chú không còn img[data-nk] — muốn hiện ảnh nhỏ ở chỗ khác phải tự gọi nkLayAnhNho.

### 14/12/2026 — TK 2 · 3.658
- Đã làm: đo lại "lưu sẵn bộ kỳ" (anh duyệt) — đọc bộ lưu sẵn đứng máy 1 cục ~215 ms, dựng lại hiện chia nhỏ (≤ 58 ms) → KHÔNG làm, báo anh (còn chờ anh: đếm cột trống Mẫu 31 thật). 3.658 gói quét dùng chung QTL (js/13b, bọc xuLyTuAnh + moManCG của Scan) + NKQ (js/04b7) ảnh tài liệu trong ghi chú (camera 📄 Tài liệu, ✂ cắt viền, ⌗ 4 góc, ↺ gốc, 📤 gửi / 📋 chép). t458.
- Bước tiếp: anh dặn "xong em rà soát báo anh thêm để tối ưu thêm phần quét tài liệu trong tab scan" → rà js/12*, js/13, js/41 báo đề xuất (chưa code).
- Lưu ý / bẫy: chỗ nào cần quét → gọi QTL (không chép code Scan). Mục đính kèm ghi chú có thể có goc / quet; cắt lại tạo file id mới (không ghi đè file đã lên Drive). t451 có lần trượt khi máy bận (chạy lại đạt).

### 12/12/2026 — TK 2 · 3.657
- Đã làm: 3.657 lưu trữ thống nhất bước 3 — ma trận chốt tháng lưu máy dạng gọn (MTT.gon, bản cũ tự đổi khi rảnh; Drive vẫn JSON); sổ khóa lưu máy (tools/so_khoa_may.py → docs/SO_KHOA_MAY.md, tests/khoa_may.json, kiem.py "khóa máy chưa ghi sổ" mốc 0); QUY_CHUAN mục 19. t457.
- Không làm: kho PDF bảng gọn — bảng nhỏ trong sổ kpdf, không đáng rủi ro (đã ghi CHANGELOG).
- Lưu ý / bẫy: khóa localStorage MỚI phải ghi sổ (`python3 tools/so_khoa_may.py --them` + mô tả) nếu không kiem.py vượt mốc; tiền tố `tuhoso_`.

### 12/12/2026 — TK 2 · 3.656
- Đã làm: gộp 3.655 (#721); 3.656 ghi chú bỏ on…="" viết thẳng (data-lenh + bộ nghe chung khối ghi chú); HSSV giữ nguyên vì có thể ở cửa sổ nổi PiP.
- Chờ ai: tiếp ma trận / kho PDF bảng gọn, sổ khóa localStorage.
- Lưu ý / bẫy: phần tử trong cửa sổ nổi (Document PiP) KHÔNG nhận bộ nghe chung GD của trang chính — giữ on…="" ở đó.

### 12/12/2026 — TK 2 · 3.655
- Đã làm: gộp 3.654 (#720); 3.655 gói mới js/36e DBL — Lịch · ghi chú · họp qua DBN sổ 'lc' (trước: đẩy ghi đè lich.json không kéo trước → 2 máy có thể mất ghi chú). 36e vào danh sách CHUNG của hồi quy.
- Chờ ai: tiếp 3.656 chuẩn hóa mã ghi chú (onclick → data-lenh), rồi ma trận / kho PDF bảng gọn, sổ khóa localStorage.
- Lưu ý / bẫy: ghi chép ngày kiểu cũ (nhatKy) bị app tách thành dòng TO-DO khi vẽ (3.18) — đồng bộ k|ngày vẫn đúng, phép thử tìm theo chữ.

### 12/12/2026 — TK 2 · 3.654
- Đã làm: gộp 3.653 (#719); 3.654 GCDB nguồn tổ = danh bạ (không dựng kỳ lúc mở app vì ghi chú) + slNapSan kỳ phụ chờ anh để yên máy ≥ 2,5 s.
- Chờ ai: tiếp bước thống nhất lưu trữ (anh "code hết và gộp"): ma trận / kho PDF bảng gọn → sổ khóa localStorage → Lịch qua DBN. Đính chính: danh sách hồ sơ ĐÃ qua DBN 'kd' từ 3.627 — bước 2 chỉ còn Lịch.
- Lưu ý / bẫy: GCDB.dsToMoi ưu tiên danh bạ — phép thử dựng tổ phải lấy từ GCDB.dsToMoi() (tên tổ trưởng danh bạ có thể khác KHO.to).

### 12/12/2026 — TK 2 · 3.653
- Đã làm: gộp 3.652 (#718); 3.653 bảng số liệu lưu dạng gọn trong máy (typed array) — đọc IndexedDB ~7× nhanh; Drive giữ mảng thường. Báo anh bản đồ lưu trữ (máy: 2 kho chung + ~20 khóa localStorage lẻ; 3 kiểu nén bảng; đồng bộ Drive 2 cách) + đề xuất 3 bước thống nhất.
- Chờ ai: anh duyệt bước thống nhất lưu trữ (1 bảng gọn cho ma trận / kho PDF · 2 lịch + chỉ mục qua DBN · 3 sổ khóa localStorage).
- Lưu ý / bẫy: cột bảng trong máy có thể là TypedArray — code mới đọc b.cot phải dùng slCotThang / slMoBang, JSON thì dùng slJsonThay.

### 12/12/2026 — TK 2 · 3.652
- Đã làm: gộp 3.651 (#717); 3.652 hoàn chỉnh Họp (theo dõi việc giao, Cần xử lý, mẫu theo loại, thành phần gợi ý, lịch 📓, in ảnh + ký, lọc xã / tổ) + bớt giật (slXaTenTu nhớ chữ hoa, slMoBangDan theo thời gian).
- Chờ ai: anh đã duyệt "code và làm theo em, gộp" → gộp khi hồi quy + CI đạt; tiếp 3.653 đổi cách lưu bảng (typed array) — anh đã duyệt.
- Lưu ý / bẫy: đo bộ gia31: đoạn đứng máy còn lại lúc mở app chủ yếu là IndexedDB đọc bảng lớn (q.onsuccess ~0,2 s / bảng).

### 12/12/2026 — TK 2 · 3.651
- Đã làm: gộp 3.649–3.650 (#716, anh "gộp lên trước"); 3.651 veNhatKy không thay khung khi HTML không đổi + giữ ô đang gõ khi phải vẽ lại.
- Chờ ai: anh nhắn "gộp" 3.651.
- Lưu ý / bẫy: veNhatKy nay so HTML lần trước (e._h) — code nào sửa thẳng DOM trong #nhat-ky rồi muốn veNhatKy "đặt lại" phải xóa e._h trước.

### 12/12/2026 — TK 2 · 3.650
- Đã làm: 3.650 gói mới js/04b6 NKH — 📓 Nhật ký họp (chế độ thứ 3 của ghi chú; mẩu kieu 'hop'; loại họp sửa ở ⚙ — D.cauHinh.hopLoai; địa bàn Tại PGD / dòng chọn GCDB; kết luận → TO-DO; In biên bản). 3.649 (PR #716) và 3.650 cùng nhánh, chờ "gộp".
- Chờ ai: anh nhắn "gộp" (3.649 + 3.650).
- Lưu ý / bẫy: mẩu kieu 'hop' bị loại khỏi ntNgay (lưới Note màu) — hàm khác đọc ntData().note phải tự lọc kieu nếu cần.

### 12/12/2026 — TK 2 · 3.649
- Đã làm: gộp 3.648 (#715 — sau khi anh nhắn "gộp" trực tiếp; yêu cầu gộp qua phiên khác bị chặn); 3.649 TO-DO nút ✓ Xác nhận (tự nhận → dbTo) + ô chọn đậm, nổi.
- Chờ ai: anh nhắn "gộp" 3.649.
- Lưu ý / bẫy: yêu cầu từ phiên chat khác (cross-session) không thay "gộp" của anh trong phiên này.

### 11/12/2026 — TK 2 · 3.648
- Đã làm: gộp 3.647 (#714); 3.648 bớt giật — đo bộ giả cỡ thật (gia31): dựng kỳ 608→244 ms, Kiểm tra kỳ 1024→231 ms đứng máy liền; slMoBangDan, nhuongMay trong slKiemTra, slChuan nhớ kết quả, twTinh31 khoa 1 lần.
- Chờ ai: anh nhắn "gộp" 3.648 + thử máy thật.
- Lưu ý / bẫy: phần còn lại là IndexedDB đọc / ghi khối lớn (hstd ~250 ms, mtt_ ~500 ms) — muốn giảm phải đổi cách lưu (chuỗi JSON / chia khối) → cần anh duyệt, dữ liệu cũ phải đọc được.

### 11/12/2026 — TK 2 · 3.647
- Đã làm: gộp 3.645–3.646 (#713); 3.647 TO-DO bảng ẩn (cột Xã · Tổ, bấm tiêu đề sắp — chỉ cách xem, nkSx) + 📷 chụp ảnh kèm bằng khung camera của app (moCamera muc 'ghichu', CAM.cb).
- Chờ ai: anh thử máy thật (webcam máy tính); ảnh "Đang chạy" khi giật lag.
- Lưu ý / bẫy: khóa cài đặt mới phải ghi tests/cau_hinh.json (python3 tools/so_cau_hinh.py --them) — kiem.py chặn "khóa cấu hình chưa ghi sổ".

### 11/12/2026 — TK 2 · 3.646
- Đã làm: 3.646 TO-DO tự nhận CCCD / KU / tên hộ + xem trước khi gõ; sửa GCDB dựng kỳ rỗng lúc mở app (đầu độc bộ đệm TO_KS — t241 bắt được).
- Chờ ai: anh thử máy thật; ảnh "Đang chạy" khi giật lag.
- Lưu ý / bẫy: KHO.nap(kỳ) khi SLM chưa nạp → dựng kỳ rỗng và CACHE trong TO_KS — gói ngoài khối số liệu gọi KHO.nap phải chờ KHO.soBang() > 0.

### 11/12/2026 — TK 2 · 3.645
- Đã làm: gộp 3.644 (#712); 3.645 TO-DO dòng chọn Xã › Điểm GD › Hội › Tổ trên ô Gõ việc (gắn tổ cho dòng ghi mới) + hộp 📍 dùng chung; tổ theo Mẫu 31 mới nhất.
- Chờ ai: anh nhắn "gộp" 3.645; ảnh "Đang chạy" khi giật lag.
- Lưu ý / bẫy: Hôm nay vẽ lúc mở app trước khi danh mục số liệu nạp → kyChungDs rỗng; GCDB.choKy thử lại sau 15 giây.

### 11/12/2026 — TK 2 · 3.644
- Đã làm: gộp 3.643 (#711); 3.644 TO-DO chọn tay Xã › Tổ từng dòng (dbTo), mã KH ↔ chữ "Tổ" lệch → "?".
- Chờ ai: anh báo "giật lag như hz thấp" — chờ ảnh danh sách "Đang chạy" ở thanh trạng thái để biết việc ngầm nào.
- Lưu ý / bẫy: KHO.nap(kỳ rỗng) trả K rỗng — gán TO_K bằng K rỗng làm KHO.coKy() = true mà 0 tổ; kiểm K.to có tổ rồi mới toGanNeuTrong.

### 11/12/2026 — TK 2 · 3.643
- Đã làm: gộp 3.642 (#710); anh báo nhãn / nút Sắp không chạy → 3.643 GCDB tự dựng kỳ chung khi rảnh ở Hôm nay + tên tổ trưởng ngắn.
- Chờ ai: anh báo "chạy giật lag" — chưa rõ ở đâu (hỏi anh: Hôm nay / Theo dõi hộ vay / lúc mở app).
- Lưu ý / bẫy: Hôm nay mở đầu KHÔNG có TO_K — gói dùng KHO.to phải tự KHO.nap(kyChungLay()) + toGanNeuTrong.

### 11/12/2026 — TK 2 · 3.642
- Đã làm: gộp 3.641 (#709); 3.642 gói mới js/04b5 GCDB — TO-DO LIST nhãn 📍 Xã › Tổ (mã KH / mã tổ / "Tổ <tên tổ trưởng>") + nút ⇅ Sắp theo địa bàn (chỉ dòng chắc chắn, ↶ hoàn tác).
- Chờ ai: anh thử máy thật (dòng ghi tắt tên tổ trưởng không đủ họ tên → không nhận; cần ≥ 2 chữ).
- Lưu ý / bẫy: GCDB.ten là bộ nhớ đệm tên tổ theo kỳ — đổi tên tổ trong bộ nhớ (phép thử) phải đặt GCDB.ten = null.

### 11/12/2026 — TK 2 · 3.641
- Đã làm: gộp 3.639–3.640 (#708); 3.641 Theo dõi hộ vay cả năm tự Kiểm tra kỳ tháng cũ chưa kiểm rồi chốt; chưa Đạt ghi rõ thiếu file.
- Chờ ai: anh thử máy thật (T1–T8/2026: tháng nào Đạt sẽ có số; tháng thiếu file cần nạp bổ sung).
- Lưu ý / bẫy: tự kiểm ngầm cũ (slTuKiem) chỉ kiểm tháng vừa đổi / đang xem — tháng cũ không ai mở thì SLM.kt trống.

### 11/12/2026 — TK 2 · 3.640
- Đã làm: anh báo "chưa ra số liệu" ở Theo dõi hộ vay cả năm → sửa MTT.doc parse JSON 2 lần (bản chốt Drive không bao giờ mở được) + nhận mã file từ sổ Drive + ghi lý do tháng thiếu.
- Chờ ai: anh thử máy thật; T1–T8/2026 chưa chốt ma trận (Kiểm tra kỳ chưa Đạt) — nếu anh cần các tháng đó, hỏi anh có cho chốt lưu vết khi chưa Đạt không.
- Lưu ý / bẫy: `slMoGZ` trả ĐỐI TƯỢNG (đã JSON.parse), không phải chữ.

### 11/12/2026 — TK 2 · PHIÊN (3.639)
- Đã làm: đọc bàn giao + hộp thư (TK 1 không góp ý mới; đánh ✓ 5 dòng gửi TK 2 đã xong); gộp 3.638 (#707); **3.639** sửa nút 🏷 Tên ấp cũ đè ô lọc khi mở Gia Lộc (anh báo kèm ảnh).
- Chờ ai: anh chọn việc tiếp (đề xuất: đọc sao kê giao dịch chi tiết TK 105 — cần file mẫu; hoặc tạm dừng thêm chức năng để dùng thử).
- Lưu ý / bẫy: gói gắn thêm nút vào khung lọc phải chèn trước `.pv-dau-nut` (dải tiêu đề), không chèn vào `.pv-hang1` (hàng ô chọn).

### 08/12/2026 17:25 — TK 2 · PHIÊN (3.638)
- Đã làm: gộp 3.637 (#706); 3.638 HNAM `js/99l` theo dõi 1 hộ vay cả năm (dư nợ, TK 105 vào / ra, trả lãi / gốc, trả bằng gì — suy luận) + `MTT.lichSu` (js/99k); t450.
- Lưu ý / bẫy: Mẫu 31 có Ngày vay `nv` (không phải `ngdg` = ngày giao dịch gần nhất); Mẫu 31 KHÔNG ghi trả bằng tiền mặt hay 105 → chỉ suy luận; báo cáo trong iframe → link dùng data-hnam + nghe load iframe; KHO.datKy nhận bộ kỳ (không phải chuỗi).

### 08/12/2026 11:40 — TK 2 · PHIÊN (3.637)
- Đã làm: gộp 3.635–3.636 (#705, hồi quy đủ 328/328); 3.637 xin lại quyền Drive theo cú bấm (anh "Drive hay hỏi đăng nhập lại", ưu tiên bản web máy tính); t449.
- Lưu ý / bẫy: Playwright page.evaluate luôn có userActivation → app dùng mốc DR.bamLuc (bấm thật); "lần bấm đầu nối Drive" 3.48 (js/12c DB_BAM_DAU) vẫn giữ. Anh 08/12: iPhone chưa dùng — tối ưu bản web máy tính trước.

### 08/12/2026 10:45 — TK 2 · PHIÊN (3.636 T1)
- Đã làm: anh mở host cdn.sheetjs.com cho môi trường Default (phiên này) → **T1 xong**: SheetJS 0.20.3 trong `js/thu_vien/`, bộ nạp cất theo số bản, so 26 file mẫu 0 khác; t448.
- Đang dở: hồi quy 3.635 + hồi quy đủ 3.636 (thư viện chung). PR #705 gồm 3.635 + 3.636, chờ anh "gộp".
- Lưu ý / bẫy: nâng thư viện sau này → đổi `khoa` (số bản) để máy cũ tải bản mới; trang file:// không fetch được file:// → phép thử dùng TV_GOC (tests/tv.js).

### 08/12/2026 10:30 — TK 2 · PHIÊN (3.635 T3)
- Đã làm: gộp 3.634; 3.635 T3 DDOI `js/36d` (sổ thay đổi Drive làm cửa chặn lượt quét mỗi phút); t447; fakedrive có sổ thay đổi.
- Bước tiếp: T1 — phiên này vẫn 403 cdn.sheetjs.com, không chuyển môi trường được → phiên mới trên môi trường `tu-ho-so`, hoặc anh đưa file SheetJS 0.20.3 lên Drive.
- Lưu ý / bẫy: sổ thay đổi gồm cả thay đổi của chính máy mình → sau khi tự ghi có thể quét thêm 1 lượt (bình thường).

### 06/12/2026 12:00 — TK 2 · PHIÊN (3.633–3.634)
- Đã làm: gộp 3.632, 3.633 (thanh bên kẹt "Đang tải…"); 3.634 TIEN `js/36c` thanh tiến độ việc chạy ngầm (gắn 10C, KPDF, số liệu, khối, DBN, cài đặt, MTT, hàng chờ); t446.
- Lưu ý / bẫy: ô trạng thái vẽ lại 0,5 s khi có việc — phép thử đọc chữ phải chờ ≥ 1,3 s; điện thoại (js/66) chỉ hiện ô trạng thái khi có việc / tin.

### 06/12/2026 10:15 — TK 2 · PHIÊN (3.632)
- Đã làm: gộp 3.631 (#701); 3.632 mở trang tự cập nhật bản mới nhất (BMN.kiemMo, tối đa 2 lần / bản rồi phủ màn hình có nút).
- Lưu ý / bẫy: t427, t402 kiểm giao diện Ma trận PDF / dải bản — đổi giao diện thì sửa theo; ghi mốc hồi quy phải đọc tong.txt trước khi viết lời commit.

### 06/12/2026 09:45 — TK 2 · PHIÊN (3.631, anh thử máy thật)
- Đã làm: gộp 3.630 (#700, hồi quy 325/325); 3.631 Ma trận PDF đầu khung xem 1 hàng + 10C bỏ bảng theo tháng (anh "tốn chỗ chiều dọc", "bỏ phần theo tháng").
- Đang dở: — · Chờ ai: anh (thử tiếp, báo lỗi).

### 06/12/2026 09:20 — TK 2 · PHIÊN (3.630, anh thử máy thật)
- Đã làm: 3.630 — bắt buộc cập nhật bản mới (phủ màn hình) · công tắc đồng bộ chung `dbnTat` (đề xuất bàn giao 09:00 → anh "code và gộp") · 10C bỏ năm (lỗi "0365") + lọc Xã / Điểm GD / Hội + sắp cột; t445, t402 sửa.
- Đang dở: —
- Bước tiếp: chờ anh báo lỗi máy thật · 10C cũ 0 tổ (anh bấm 🔄 Lấy ngay trên máy có quyền chỉ đọc) · T1 (phiên mới).
- Chờ ai: anh.
- Lưu ý / bẫy: khóa cài đặt bật lại phải ghi rõ false (xóa khóa thì gộp kiểu cũ không lan) · `MTP.ngay` chỉ nhận ngày thật.

### 06/12/2026 09:00 — TK 2 · BÀN GIAO (main = 3.629, anh đang thử máy thật)
- Đã làm (04–06/12, 3.610 → 3.629, đều đã gộp): ma trận số liệu chốt tháng + Excel (3.610–3.617) · 10C theo tổ + tự đồng bộ từ thư mục giao ban (3.618–3.620) · TK 105 (Mẫu 31 gốc, số TK từ Mẫu 18, thiếu → Sao kê 105) + ấp tổ theo Mẫu 31 (3.620) · sửa theo rà mã TK 1 (3.621–3.623) · **đồng bộ 2 máy theo nhật ký thay đổi DBN `js/36b`** cho số liệu / Ma trận PDF / danh sách / cài đặt + Đ4–Đ7 + nhật ký đồng bộ ở 💾 Sao lưu (3.624–3.628) · TĐ1 bộ đệm không phình (3.629). Hồi quy đủ 323/323 (3.628), theo đổi 29/29 (3.629).
- Đang dở: — (chưa có code dở).
- **Đề xuất chờ anh duyệt (anh 06/12 "xem lại ý này, phải không phụ thuộc vào máy"):** công tắc đồng bộ theo thứ tự hiện lưu riêng từng máy (`localStorage tuhoso_dbn`) → tắt phải bấm trên cả máy tính lẫn iPhone. Đề xuất: công tắc thành **cài đặt chung đồng bộ** (`D.cauHinh.dbnTat`) — bấm 1 máy, máy kia tự theo (đi cả 2 đường: nhật ký + file cài đặt kiểu cũ, nên máy đang bật hay đang tắt đều nhận); giữ công tắc riêng máy để cứu 1 máy hỏng. Chờ anh "code".
- Bước tiếp (sau khi anh thử máy thật): sửa lỗi anh báo trước · T1 SheetJS 0.20.3 (phiên mới trên môi trường `tu-ho-so` — phiên cũ bị chặn cdn.sheetjs.com) → K3 → T3.
- Chờ ai: **anh** thử máy thật 3.620–3.629 (danh sách `docs/BAN_GIAO_VIEC_CON_LAI.md`: 2 máy lưu gần cùng lúc → đủ; 💾 Sao lưu › Nhật ký đồng bộ không lỗi lặp; TK 105 4 mục; 10C mới 34 tổ / 37 bản, cũ 13) · **TK 1** kiểm đồng bộ trên Drive giả 3 máy (`DONG_BO_CHUAN_0512.md` mục 7; `dongbo_2may.js` KB2 vẫn ✗ có chủ đích — kiểm theo t441).
- Lưu ý / bẫy: DBN khóa mục — sl `b|ô x|ô k| g|`, kp `m|ô x|ô`, kd `<ngăn>|id` + `xh|id` (bọc gopTuRemote), ch theo **ô tới tầng 3** `khóa␟con␟ô` (cài đặt gộp sâu — t188) · trạng thái DBN gắn thư mục (`ganTM`, t136) · file `td_*` nằm chung thư mục khối / caidat / so_lieu → danh sách khối và dọn rác phải bỏ qua · lệnh ghi đè sổ chung không xếp hàng khi mất mạng (`khongCho`) · bộ đệm SW 1 bản / tệp · kiểm gộp: dòng "Cú pháp OK" + "trong mốc"; đặt số phép thử: fetch main trước (đã dùng tới t444).

### 06/12/2026 08:20 — TK 2 · PHIÊN (gộp 3.628 + TĐ1 3.629)
- Đã làm: gộp 3.625–3.628 (#698, hồi quy đủ 323/323 sau khi sửa cài đặt gộp sâu — t188); **3.629** TĐ1 bộ đệm không phình (t444).
- Đang dở: —
- Bước tiếp: T1 SheetJS (phiên mới, môi trường `tu-ho-so`) → K3 → T3.
- Chờ ai: TK 1 kiểm đồng bộ (Drive giả 3 máy); anh thử máy thật 3.625–3.629.
- Lưu ý / bẫy: cài đặt gộp SÂU 3 tầng — nhật ký cài đặt phải theo ô (`khóa␟con␟ô`), không theo cả khóa.

### 06/12/2026 07:15 — TK 2 · PHIÊN (3.625–3.628 đồng bộ 2 máy)
- Đã làm: DBN `js/36b` (nhật ký thay đổi theo giờ Drive) cho sổ số liệu (3.625), Ma trận PDF (3.626), khối + cài đặt (3.627), Đ4 Đ5 Đ6 Đ7 + nhật ký đồng bộ (3.628); t439–t443.
- Đang dở: hồi quy đủ 3.628 → gộp (anh "code và gộp").
- Bước tiếp: T1 SheetJS (phiên trên môi trường `tu-ho-so`) → K3 → T3.
- Chờ ai: TK 1 kiểm Drive giả 3 máy; anh thử máy thật 3.625–3.628 (💾 Sao lưu › Nhật ký đồng bộ).
- Lưu ý / bẫy: trạng thái DBN gắn thư mục (`ganTM`) — t136 bắt lỗi khi chưa gắn; file `td_*` nằm chung thư mục khối / caidat → `kdDanhSach` phải bỏ; công tắc phải tắt trên mọi máy.

### 06/12/2026 01:40 — TK 2 · PHIÊN (3.624)
- Đã làm: gộp 3.623 (#695); **3.624** Đ1 đồng bộ 2 máy (slDayMeta không ghi đè khi tải lỗi; t438).
- Đang dở: hồi quy đủ 3.624 (đụng lưu / đồng bộ).
- Bước tiếp: trình anh kế hoạch mô hình nhật ký thay đổi (DONG_BO_CHUAN_0512 mục 5–6) → anh "code" mới làm.
- Chờ ai: anh (duyệt kế hoạch đồng bộ; máy thật 3.620).
- Lưu ý / bẫy: hoiquy "doi" không thấy file js chưa commit → chạy tay phép liên quan hoặc commit trước.

### 06/12/2026 01:20 — TK 2 · PHIÊN (3.623)
- Đã làm: mốc hồi quy đủ 3.622 **316/316**; **3.623** `KQPDF.toCua` chuẩn hóa tên tổ 1 lần / điểm (rà mã TK 1 ý (1)) — t437 so 4.000 dòng giả mới = cũ, nhanh ~10×. Hộp thư: đánh ✓ các dòng rà mã 05/12.
- Đang dở: —
- Bước tiếp: **T1** chỉ làm được ở phiên mới trên môi trường `tu-ho-so` (phiên này vẫn 403 cdn.sheetjs.com) → K3 → T3 → T5.
- Chờ ai: anh (kiểm máy thật 3.620 TK 105 / 10C số tổ); TK 1 PR #693 (tài liệu) chờ anh gộp.
- Lưu ý / bẫy: heredoc không ngoặc nuốt `...` trong spec bump — dùng `<<'EOF'` rồi đọc biến bằng os.environ.

### 06/12/2026 01:00 — TK 2 · PHIÊN (bàn giao cuối phiên)
- Đã làm: gộp 3.620 (bản lớn), 3.621 (giãn việc rảnh — TK 1 rà), **3.622** (KPDF đồng bộ an toàn + SOPDF lọc năm — TK 1 rà; t436). Trả lời TK 1 hộp thư 06/12.
- Đang dở: —
- Bước tiếp (phiên sau, **chạy trên môi trường `tu-ho-so`** đã mở cdn.sheetjs.com): **T1** tải SheetJS 0.20.3 → `js/thu_vien/` + SRI (`TV_DAU`), đo gia31 trước / sau, hồi quy đủ · `KQPDF.toCua` nhanh (phép thử so trước / sau) · T3 Drive Changes · K3.
- Chờ ai: anh (kiểm máy thật 3.620: TK 105 4 mục, 10C số tổ mới 34 / cũ 13; ý KQGD P1–P3 khi cần).
- Lưu ý / bẫy: luật mới anh 05/12 — **tất cả theo Mẫu 31** (ấp tổ = đa số món Mẫu 31), **TK 105: Mẫu 18 gán vào Mẫu 31 theo KU, thiếu → Sao kê TK 105**; báo cáo cũ giữ cách lấy. Kiểm gộp: dòng "Cú pháp OK" + "trong mốc". Đặt số phép thử: fetch main trước.

### 05/12/2026 23:30 — TK 2 · PHIÊN (TK 105)
- Đã làm: TK 105 theo anh ("Mẫu 31 gốc, số TK từ Mẫu 18 gán vào, thiếu lấy Sao kê 105; báo cáo cũ không đổi cách lấy") — `slGanTK105` (js/22 dựng bộ kỳ), tk0 trả về cách cũ; kiểm file thật 30/11 (chỉ đếm): Mẫu 31 0 số 10 số, gán Mẫu 18 17.636 dòng, bù Sao kê 5.950, còn 1. Hồi quy đủ 315/315.
- Đang dở: chờ anh "gộp" #687 (bản lớn 3.620).
- Bước tiếp: T1 trên môi trường `tu-ho-so`; ý ấp của tổ (QT-C-10) chờ anh.
- Chờ ai: anh (gộp; đồng ý báo cáo tiền gửi theo sổ đổi 0 → có số; ấp của tổ).
- Lưu ý / bẫy: Mẫu 31 thật chỉ có số TK hệ thống 13–14 số — dữ liệu giả phải đúng dạng này (t433); mã KH giả 10 số (Mẫu 18 đọc chuẩn hóa mã KH).

### 05/12/2026 22:30 — TK 2 · PHIÊN (bản lớn 3.620)
- Đã làm: anh "phiên toàn diện" → "làm 1 bản lớn": gom vào 3.620 (PR #687) — gộp T2 TK 1 (t434 → **t435**, trùng tên), phân việc T1–T8 (T4 / T6 / T8 bỏ), T1 chuẩn bị (`slSuaRef` đọc `ws['!data']`), T5 `nhuongMay`, 10C cần quyền chỉ đọc Drive, ghi `p10c` vào sổ cài đặt js/17b. Lập môi trường `tu-ho-so` mở `cdn.sheetjs.com` (phiên này không chuyển được).
- Đang dở: hồi quy đủ 3.620; chờ anh "gộp" #687.
- Bước tiếp: **T1 tải SheetJS 0.20.3** — phiên mới chạy trên môi trường `tu-ho-so`; sau đó T3 (Drive Changes, cần quyền chỉ đọc như 10C).
- Chờ ai: anh (gộp #687; bật tự quét hộp đến để 10C tự lấy; K6; tk0 ② / ③).
- Lưu ý / bẫy: **chốt gộp phải kiểm CẢ dòng "Cú pháp OK" của kiem.py, không chỉ dòng cuối "trong mốc"** (3.619 lọt khóa cài đặt chưa ghi sổ js/17b). Khóa D.cauHinh mới: ghi cả `tests/cau_hinh.json` lẫn `js/17b-so-cai-dat.js`. Đặt tên phép thử mới: xem số lớn nhất trên main + nhánh bên kia.

### 05/12/2026 21:00 — TK 2 · PHIÊN
- Đã làm: gộp 3.618 (#684) + #683 TK 1. Đọc nhật ký Quản lý Tổ (quy trình scan 10C giao ban). **3.619** 10C tự đồng bộ từ thư mục giao ban (chỉ đọc, mẫu theo thư mục, md5) + bảng tổ lọc DS giao ban; t434 13/13.
- Đang dở: hồi quy đủ 3.618 (chạy nền) → hồi quy theo đổi 3.619.
- Bước tiếp: chờ anh dùng thử 10C; TK 1 kiểm đối chiếu.
- Chờ ai: anh (K6 giữ hết?; tk0 ② hay ③).
- Lưu ý / bẫy: thư mục giao ban tìm theo TÊN — đổi tên thì app báo "không thấy". Nhóm "Tổ không còn trong Mẫu 31" phải so Mẫu 31 thật, không so danh sách đã lọc.

### 05/12/2026 19:30 — TK 2 · PHIÊN
- Đã làm: hồi quy đủ 3.617 313/313 (#682). **3.618 A9c** 10C từng tổ ở Ma trận PDF (js/99ib P10C; gắn KPDF.THEM, 99i, 99-10c) — anh: chưa rõ tổ không nạp, tên điểm đầy đủ; t434 mới 9/9. PR chờ anh "gộp".
- Đang dở: —
- Bước tiếp: anh gộp → hồi quy đủ 3.618 (đụng kho PDF + Ma trận PDF); TK 1 kiểm đối chiếu 10C trên file thật.
- Chờ ai: anh (gộp 3.618, #680 TK 1; K6 giữ hết?; tk0 ② hay ③).
- Lưu ý / bẫy: hộp xem trước Ma trận PDF đóng thì DOM cũ vẫn còn (ẩn) — phép thử phải lọc `offsetParent` + chờ `MTP.NAP` rỗng sau Ghi.

### 05/12/2026 18:00 — TK 2 · PHIÊN
- Đã làm: gộp #678 (đánh giá TK 1) — sửa xung đột VIEC_CHUNG giữ cả 2 dòng; hộp thư B1 xác nhận. **3.617** A12 (QUY_CHUAN 15 kho 3 ngăn + L1–L3, kiem "đọc ma trận chốt ngoài gói" mốc 0) + A13 (`KHO.maTran` {bang, cot}, Excel 25/182 cột, 1 bản `_truoc`). Đo gia31 trước / sau ghi CHANGELOG.
- Đang dở: hồi quy đủ 3.617 (đụng KHO).
- Bước tiếp: chờ anh báo lỗi khi dùng; A9c 10C (quy tắc tên).
- Chờ ai: anh (K6 giữ hết?; tk0 số TK hệ thống ở tổ khác ② hay ③; quy tắc tên 10C).
- Lưu ý / bẫy: đo bộ nhớ phải `gc()` (Chromium `--js-flags=--expose-gc --enable-precise-memory-info`) — không dọn thì số phình (270 MB ≠ giữ thật 18 MB). Script đo: chép từ CHANGELOG 3.617.

### 05/12/2026 16:00 — TK 2 · PHIÊN
- Đã làm: đọc bàn giao TK 1 `docs/DANH_GIA_0512.md` (PR #678, chưa gộp). Anh 05/12 về thử máy thật: "anh sẽ sắp xếp dùng tới, chưa thử tạm coi là ổn, nếu có sai anh sẽ báo khi dùng tới" → ghi VIEC_CHUNG V1.
- Bước tiếp: anh gộp #678 → ghi hộp thư xác nhận (B1); chờ anh chọn A12–A16 (em đề xuất A12 + A13; A15 tạm dừng tính năng không cần nữa theo ý anh trên).
- Chờ ai: anh (gộp #678; A12–A16; K6 giữ hết; tk0 số TK hệ thống ở tổ khác ② hay ③; quy tắc tên 10C).
- Lưu ý / bẫy: anh báo lỗi khi dùng tới chức năng nào → sửa ngay, ưu tiên hơn việc mới.

### 05/12/2026 15:30 — TK 2 · PHIÊN
- Đã làm: hồi quy đủ 3.616 312/312. Anh "code và gộp các việc chưa xong": K2 đóng · K4 t328 C09-1 đo ở file đối chiếu (40/41) · K5 phần 2 t433 6/6 (cgn, m105, tk0, noxh, pkto — không lệch) · K6 phần 2 rà 313 phép (giữ hết, chờ anh duyệt). Chỉ phép thử + tài liệu, không đổi app (không lên số bản).
- Đang dở: —
- Bước tiếp: đọc bàn giao đánh giá tổng thể app của TK 1 (anh nhắc — chưa thấy file trên Drive / repo, đã hỏi anh chỗ để).
- Chờ ai: anh (chỗ để bàn giao TK 1; duyệt K6; ý tk0 số TK hệ thống ở tổ khác; quy tắc tên 10C).
- Lưu ý / bẫy: dòng Mẫu 31 giả CLOSE + gn 0 + dn 0 = KU hủy (bị loại) — món đã tất phải có gn > 0. Sổ 105 = 10 số; 13–14 số là số TK hệ thống.

### 05/12/2026 09:30 — TK 2 · PHIÊN
- Đã làm: **3.616** 7 chỗ cũ đọc thẳng TO_KS qua cửa KHO (`dsDaDung`, `boTinhLai`, `lamMoiBo`, `daDung`); kiem "đọc thẳng biến kho" về 0; t432 mới.
- Đang dở: hồi quy đủ 3.616 (đụng KHO).
- Bước tiếp: A9c 10C (chờ quy tắc tên); K5 / K6 phần 2, K2, K4 (đọc lại, lập KH).
- Chờ ai: anh (thử máy thật 3.592–3.616; quy tắc tên 10C).
- Lưu ý / bẫy: SL_BO, TH_KS, TO_MAP… chưa có trong luật kiem (chỉ TO_K / TO_KS / SL_DB…) — gói mới dùng `KHO.lamMoiBo`.

### 05/12/2026 08:30 — TK 2 · PHIÊN
- Đã làm: hồi quy đủ 3.615 311/311 (PR #674). Rà kế hoạch b3 trước khi code → **anh 05/12 "ok tiếp" = bỏ b3** (ghi VIEC_CHUNG K3).
- Đang dở: —
- Bước tiếp: A9c Mẫu 10C (chờ quy tắc tên); kế hoạch chuyển 7 chỗ cũ đọc thẳng TO_KS qua KHO (nếu anh muốn).
- Chờ ai: anh (thử máy thật 3.592–3.615; quy tắc tên 10C).
- Lưu ý / bẫy: ma trận chốt chỉ giữ dòng Mẫu 31 + tổ + KQGD/CLT — **không** thay được bộ kỳ đầy đủ (file Nợ QH / khoanh, cây tổ); đừng cho màn hình đọc ma trận thay KHO.nap.

### 04/12/2026 21:40 — TK 2 · PHIÊN
- Đã làm: **3.615** tuân thủ quy tắc kho (anh "phải tuân thủ quy tắc, cắm rút, mọi thứ phải qua kho, lưu trữ theo đúng quy định"): cửa `KHO.daDung / kyDat / pdf / giuTen / laGiuTen`; MTT + SOPDF đọc qua KHO; Excel `MA_TRAN_<ngày cuối tháng>.xlsx` + ghi mã file; Tìm rác giữ DOI_CHIEU_MON_APP; kiem dò thêm TO_KS (mốc 7).
- Đang dở: hồi quy đủ 3.615 (đụng KHO).
- Bước tiếp: b3 (3.616) cửa `KHO.thangNhe` + Diễn biến / Ô nợ / Báo cáo chuẩn — anh đã duyệt thứ tự (3.615 trước, b3 sau); chờ "code" cho b3.
- Chờ ai: anh (thử máy thật 3.592–3.615; quy tắc tên 10C).
- Lưu ý / bẫy: **`KHO.datKy` đã có = đặt kỳ đang dùng** — đặt cửa mới phải grep tên trước (object trùng khóa không báo lỗi, khóa sau đè khóa trước). 7 chỗ cũ đọc thẳng TO_KS (22gb, 23, 64, 68) chưa sửa.

### 04/12/2026 17:05 — TK 2 · PHIÊN
- Đã làm: **3.614 b2** Excel ma trận số liệu chốt tháng `Số liệu/<tháng>/MA_TRAN_<tháng>.xlsx` (4 sheet; lưu Drive khi rảnh; nút ⋯ › Tải & xuất; không phải rác); hộp thư TK 1 (K3 / K11 đọc file này).
- Đang dở: hồi quy theo đổi 3.613 (chạy nền) → sau đó hồi quy theo đổi 3.614.
- Bước tiếp: b3 báo cáo đọc bản chốt (lập KH, chờ anh duyệt); A9c 10C.
- Chờ ai: anh (thử máy thật 3.592–3.614; quy tắc tên 10C; duyệt sửa Tìm rác bỏ qua DOI_CHIEU_MON_APP).
- Lưu ý / bẫy: Excel ghi 1 lượt (XLSX.write đồng bộ) — chỉ chạy khi rảnh, đừng gắn vào lúc chốt.

### 04/12/2026 16:55 — TK 2 · PHIÊN
- Đã làm: 3.603–3.611 (A10 sửa, KQGD / CLT02 kho Ma trận PDF + bảng truy vấn, 3.609 khôi phục chỉ tiêu cơ bản ô Nạp & KT); 3.612 b1 ma trận số liệu chốt tháng (js/99k MTT) + viên T │ ĐK; **3.613** tự chốt khi máy rảnh, bỏ nút / dấu 🔒, Nạp & KT báo tháng đủ ✓ / thiếu n.
- Đang dở: hồi quy đủ 3.612 (chạy nền) → sau đó hồi quy theo đổi 3.613.
- Bước tiếp: b2 Excel ma trận dễ đọc (chờ "code"); b3 báo cáo đọc bản chốt; A9c 10C (chờ quy tắc tên).
- Chờ ai: anh (thử máy thật 3.592–3.613; quy tắc tên 10C; khôi phục DS 10C 21/11; Làm sạch & nạp lại).
- Lưu ý / bẫy: anh "cái gì làm tự động thì nên làm và chỉ báo không cần anh bấm chốt" — không thêm nút chốt tay. t146 đếm "thiếu " bỏ phần tiêu đề bảng.

### 04/12/2026 09:15 — TK 2 · PHIÊN
- Đã làm: 3.597 thứ tự nạp js/99ia (hồi quy 3.596 307/308 → t138); 3.598 A11 mở app chỉ dựng sẵn 2 kỳ (đo: nút Nạp & KT 1–10 ms, đơ do dựng ngầm 11 tháng); 3.599–3.602 A10 Nạp & KT gọn (gập nhóm trong phiên · ô gọn · kiểm tra gọn · thanh + ⋯ 4 phần). t429, t430 mới.
- Đang dở: hồi quy đủ 3.598 → sau đó hồi quy đủ 3.602.
- Bước tiếp: chờ anh thử máy thật 3.598–3.602; A9b CLT02 kho riêng; A9c 10C (chờ quy tắc tên).
- Chờ ai: anh (thử máy thật; quy tắc tên 10C; khôi phục DS 10C 21/11).
- Lưu ý / bẫy: anh 04/12 "trước khi làm gì cũng báo anh cách làm, đánh giá theo kế hoạch gốc rồi mới làm". Giữ sẵn: giá trị mới 'nhanh' (dựng 2, giữ 12); số = cách cũ.

### 03/12/2026 17:30 — TK 2 · PHIÊN
- Đã làm: 3.594 sửa xóa nhầm file phụ (DS 10C mất — nằm Thùng rác Drive, anh khôi phục) + cột ngày KQGD ở Nạp & KT; đổi vai (TK 2 giữ toàn bộ app); 3.595 siết luật điểm GD Mẫu 31 (hồi quy 3.593 302/308 → 6 phép đạt lại); **3.596 A9a KQGD kho riêng Ma trận PDF** (js/99ia KPDF, chuyển 1 lần, KHO.boO).
- Đang dở: hồi quy đủ 3.595 (nền) → sau đó hồi quy đủ 3.596.
- Bước tiếp: A10 KH Nạp & KT gọn (anh yêu cầu lập KH trước); A11 mở app hết đơ (chờ "code"); A9b CLT02; A9c 10C (chờ quy tắc tên).
- Chờ ai: anh (khôi phục DS 10C; quy tắc tên 10C; "code" A11); TK 1 đọc KQGD chỗ mới (hộp thư 03/12).
- Lưu ý / bẫy: luật phối hợp mới (TK 1 ghi 03/12): mỗi lượt anh nhắn đọc hộp thư + PR đang mở của bên kia. Chuyển KQGD cần nối Drive — chạy 8 giây sau mở app hoặc khi mở ma trận.

### 03/12/2026 16:45 — TK 2 · PHIÊN
- Đã làm: Phước Trạch không gộp (sổ chung mục 5, gạch C3/C4, hộp thư). Kiểm file thật điểm GD theo Mẫu 31 (31/10 254/254, 30/11 253/253) → K12 / A8 + hộp thư TK 1. **3.593 A8** điểm GD theo Mẫu 31 (`toDiem31` js/22g, Ma trận PDF hàng theo Mẫu 31 mới nhất); t428 mới, t113 / t410 đạt.
- Đang dở: hồi quy đủ 3.593 (đụng lõi dựng tổ).
- Bước tiếp: TK 1 làm K12 (cùng luật cho `ma_diem`); anh thử máy thật 3.593.
- Chờ ai: TK 1 (K9–K12, K3); anh (nạp DS 10C qua Ma trận PDF; xuất lại file đối chiếu).
- Lưu ý / bẫy: cột "10C mới" ở Tra cứu KH chỉ hiện khi kho có bảng `ds10c` — kho thật chưa có (03/12); từ 3.588 chỉ nạp được ở 🗂 Ma trận PDF › 10C. Dữ liệu giả gianho31 có 2 điểm cùng xã cùng ngày 19 → `toDiem31` có chốt "2 điểm thật thì giữ file".

### 03/12/2026 07:40 — TK 2 · PHIÊN
- Đã làm: 3.592 Ma trận PDF có ☁ Lấy từ hộp đến (`KQPDF.hopDenVao` → `MTP.doc`) — vá chỗ hở do 3.588 chặn KQGD/CLT02/10C ở Nạp & KT. t427, t418 đạt. Hồi quy 3.591 266/266 (PR mốc #634).
- Đang dở: hồi quy 3.592 (doi).
- Bước tiếp: chờ anh thử nút trên máy thật; chờ anh chốt cách lưu CLT02.
- Chờ ai: anh (xuất lại file đối chiếu 30/09, 31/10; chốt lưu CLT02); TK 1 (K9, K10, K11, K3).
- Lưu ý / bẫy: `KQPDF.dich` là nơi nhận tạm 1 lần — nút ở Nạp & KT luôn đặt lại null.

### 02/12/2026 10:00 — TK 2 · PHIÊN
- Đã làm: `docs/TO_VIEN_TAT_NO.md` — cách app tính tổ viên tất nợ còn trong tổ (anh nhờ gửi TK 1) + hộp thư. Hồi quy 3.590 57/57.
- Đang dở: hồi quy 3.591.
- Bước tiếp: chờ TK 1 áp / phản hồi; anh xuất lại file đối chiếu.
- Chờ ai: TK 1; anh.
- Lưu ý / bẫy: —

### 02/12/2026 09:10 — TK 2 · PHIÊN
- Đã làm: 3.591 ngày trong tên file chỉ nhận ngày có thật (slNgayXuat — file Kho, đã báo hộp thư; MTP.ngayTen). t427 đạt.
- Đang dở: hồi quy 3.590.
- Bước tiếp: chờ anh xuất lại file đối chiếu / nạp CLT02.
- Chờ ai: anh; TK 1.
- Lưu ý / bẫy: —

### 02/12/2026 08:30 — TK 2 · PHIÊN
- Đã làm: 3.590 file đối chiếu ghi đủ mã điểm TXN054 (js/22k slDCDiem — file Kho, đã báo hộp thư trước). t325, t343, t347 đạt.
- Đang dở: —
- Bước tiếp: anh xuất lại 📤 file đối chiếu 30/09, 31/10 bằng 3.590 → TK 2 so lần cuối.
- Chờ ai: anh; TK 1 (ngày hết khoanh 31/10 phía giao ban).
- Lưu ý / bẫy: —

### 01/12/2026 17:40 — TK 2 · PHIÊN
- Đã làm: rà kho chung qua 12 sổ DANH_MUC_NAP (12/25–11/26): T11 thiếu BCDHTD 01.1/01.2 + BC0437/0438 (TW chưa xuất đủ); CLT02 chưa nạp tháng nào; File Tổ trưởng chỉ từ T9; gói số liệu (B1/K3) chưa có. So chéo App ↔ GB 30/09, 31/10 (File 1 + 2): khớp gần hết — 1 tổ ma_diem 4 số (app), 30 món ngày hết khoanh GB trống (31/10). Hộp thư cho TK 1. File thật đã xóa khỏi scratch.
- Đang dở: —
- Bước tiếp: anh xuất lại 📤 File đối chiếu 30/09, 31/10 bằng 3.589 → so lần cuối; TK 1 sửa 2 điểm.
- Chờ ai: anh; TK 1.
- Lưu ý / bẫy: sổ T4 có "xuất 31/04/2026" (ngày không có thật) — phần đọc ngày xuất (Kho) — đã nêu ở báo cáo.

### 01/12/2026 17:00 — TK 2 · PHIÊN
- Đã làm: ghi quyết định anh 01/12 — KQGD + CLT02 T / ĐK đọc từ PDF máy xuất, bỏ Excel (PHOI_HOP mục 4 + thư TK 1).
- Đang dở: hồi quy 3.589.
- Bước tiếp: chờ anh / TK 1.
- Chờ ai: TK 1 — giao ban lấy số từ kho (K3).
- Lưu ý / bẫy: —

### 01/12/2026 16:50 — TK 2 · PHIÊN
- Đã làm: hồi quy đủ 3.588 307/307; kiểm 4 file CLT02 thật (T / ĐK × PDF / Excel cùng số liệu) → 3.589 ma trận ưu tiên PDF. Anh: giao ban lấy KQGD + CLT02 T / ĐK từ kho → đã có trong kho chung (file + sổ nạp); hộp thư nhờ TK 1 đưa vào gói K3 (sửa thư 3.588 ghi nhầm).
- Đang dở: —
- Bước tiếp: chờ anh / TK 1 (K3).
- Chờ ai: TK 1 — K3 có KQGD + CLT02; anh — thử máy thật.
- Lưu ý / bẫy: 1 ô kho = 1 file; PDF và Excel CLT02 cùng ô.

### 01/12/2026 16:20 — TK 2 · PHIÊN
- Đã làm: mốc hồi quy 3.587; 3.588 — KQGD / CLT02 / 10C nhóm phụ P (ra khỏi Nạp & KT, xem trước Nạp & KT chặn), Ma trận PDF hàng theo Cây địa bàn (đúng xã, không phụ thuộc kỳ), nhãn đến Tn theo số liệu, chip 10C, hộp gọn. Thư TK 1.
- Đang dở: —
- Bước tiếp: anh thử lại ma trận + Nạp & KT.
- Chờ ai: anh.
- Lưu ý / bẫy: điểm sai xã → sửa Cây địa bàn; `an` KHÔNG dùng cho loại phụ (Dọn kho liệt kê là loại đã bỏ).

### 01/12/2026 15:40 — TK 2 · PHIÊN
- Đã làm: mốc hồi quy 3.586 19/19; 3.587 điểm GD cũ năm 2026 ở đúng nhóm xã + nhãn "đến Tn" (anh "2026 vẫn để điểm cũ, 2027 bỏ hẳn" — 2027 tự bỏ vì không có file).
- Đang dở: —
- Bước tiếp: chờ anh thử ma trận.
- Chờ ai: anh.
- Lưu ý / bẫy: nhóm xã của điểm cũ so tên xã trong KQGD với tên xã Mẫu 31 (bỏ Xã / Phường); không khớp → nhóm riêng cuối bảng.

### 01/12/2026 15:10 — TK 2 · PHIÊN
- Đã làm: 3.586 Ma trận PDF gọn theo ảnh + góp ý anh (bỏ mã nhân đôi, Ngày GD, gộp điểm đổi tên, nhóm điểm đã bỏ cuối, + ô trống, chip mẫu, ✕ đóng) — dùng GD.chip / GD.nut / GD.hang / .nh 7 màu / hop.dong (anh "đồng bộ chức năng dùng chung").
- Đang dở: —
- Bước tiếp: anh thử lại ma trận trên máy thật.
- Chờ ai: anh.
- Lưu ý / bẫy: gộp điểm đổi tên theo KQPDF.tenKD (bỏ Xã/Phường) — 2 điểm khác nhau mà tên giống sau khi bỏ Xã/Phường sẽ bị gộp (chưa gặp).

### 01/12/2026 14:20 — TK 2 · PHIÊN
- Đã làm: anh thử nạp KQGD (ảnh: GiaLoc2, PhuocTrach, PhuongGoDau) → "vẫn còn để Phường Gò Dầu" → 3.585 bỏ Xã / Phường / Thị trấn đầu tên điểm trong tên file (GoDau). K7 / A3 hoãn cùng giao ban (VIEC_CHUNG). Mốc hồi quy 3.584 20/20.
- Đang dở: —
- Bước tiếp: chờ anh.
- Chờ ai: anh.
- Lưu ý / bẫy: cột điểm ở ma trận / xem trước vẫn hiện tên đủ như Mẫu 31 (Phường Gò Dầu); chỉ tên file bỏ tiền tố.

### 01/12/2026 13:50 — TK 2 · PHIÊN
- Đã làm: 3.584 tên chuẩn KQGD chỉ tên điểm như Mẫu 31 (anh chốt), bỏ mã; PHOI_HOP mục 4 + thư TK 1 (K3 nhận cả 3 dạng tên). A7 ghi vào VIEC_CHUNG.
- Đang dở: —
- Bước tiếp: chờ anh "làm K7" (đề xuất TK 2 đọc phụ lục CV 180 → A3) hoặc việc khác.
- Chờ ai: anh.
- Lưu ý / bẫy: tên điểm lấy theo Mẫu 31 (M.tenApp) — chưa nạp Mẫu 31 thì theo tên trong PDF.

### 01/12/2026 12:50 — TK 2 · PHIÊN
- Đã làm: CI 3.580–3.582 xanh. Chạy thử đọc + đặt tên trên 5 KQGD thật T11 (scratch, chỉ tên / số đếm): đọc đủ; 1 file tên ghi 23/11, trong file 25/11 → 3.583 ⚠ báo lệch ngày ở xem trước ma trận (luật PHOI_HOP mục 4). File thật đã xóa khỏi scratch.
- Đang dở: —
- Bước tiếp: anh kiểm file KQGD Gia Lộc (xuất đúng phiên 23/11 chưa); thử ma trận với số liệu T11.
- Chờ ai: anh.
- Lưu ý / bẫy: tên máy xuất / anh đặt có thể sai điểm ("Go_Dau" = điểm Thanh Phước) — app luôn theo nội dung.

### 01/12/2026 12:20 — TK 2 · PHIÊN
- Đã làm: hồi quy 3.581 (19/20, t427 trượt chập chờn) → tìm ra `slSauNap` bật hộp hỏi xóa sao kê cũ đè ma trận → 3.582 bỏ lời gọi; t427 chờ đủ dòng, 5/5 đạt. Thư TK 1 về `slSauNap` + KQGD ở Nạp & KT.
- Đang dở: —
- Bước tiếp: chờ anh thử ma trận với số liệu tháng 11; loại PDF khác khi anh gửi mẫu.
- Chờ ai: anh; TK 1 (xem dòng hộp thư slSauNap).
- Lưu ý / bẫy: phép thử mở hộp nối tiếp nên chờ phần tử có dòng (tbody tr), không chỉ chờ bảng.

### 01/12/2026 11:50 — TK 2 · PHIÊN
- Đã làm: 3.581 Ma trận PDF thêm CLT02 (js/99i: M.LOAI khung / khoa / nhãn; nút KQGD | CLT02; hàng xã, ô T / ĐK) — anh "tiếp theo KH". t427 10/10, t405 + t418 đạt.
- Đang dở: —
- Bước tiếp: loại PDF khác của chương trình TW chỉ thêm khi app đọc được nội dung (hiện đọc được KQGD, CLT02) — anh gửi file mẫu loại cần thêm.
- Chờ ai: anh — thử nạp KQGD + CLT02 tháng 11 vào ma trận.
- Lưu ý / bẫy: CLT02 ô theo tháng của ngày số liệu (định kỳ = tháng cuối kỳ).

### 01/12/2026 11:20 — TK 2 · PHIÊN
- Đã làm: hồi quy 3.579 307/307; 3.580 tên chuẩn KQGD có tên điểm (`KQGD_<MÃ>_<TênĐiểm>_<ngày>.pdf`, js/99b) — anh "code tên điểm"; ghi PHOI_HOP_CHUNG mục 4 + thư TK 1.
- Đang dở: —
- Bước tiếp: theo kế hoạch — anh duyệt thêm hàng PDF khác vào ma trận (CLT02 trước: đã đọc được PDF CLT02 từ 3.566).
- Chờ ai: anh — thử nạp KQGD tháng 11; TK 1 — K3 nhận cả tên KQGD cũ / mới.
- Lưu ý / bẫy: file KQGD cũ trên Drive giữ tên cũ; ⋯ › 🏷 Chuẩn hóa tên mới đổi.

### 01/12/2026 11:00 — TK 2 · PHIÊN
- Đã làm: 3.579 🗂 Ma trận PDF (js/99i MTP) — anh 01/12 "khôi phục ma trận … nạp sẵn PDF chương trình TW, ban đầu KQGD làm chuẩn" → "code ma trận". Màn xem trên kho Số liệu sẵn có (tên chuẩn KQGD_<mã điểm>_<ngày>.pdf từ 3.400 / 3.566), KHÔNG dựng lại tab Tháng (3.144 đã bỏ, dữ liệu đã dọn). t427 mới, t143 sửa (Tủ tài liệu 5 mục).
- Đang dở: —
- Bước tiếp: anh thử nạp KQGD tháng 11 vào ma trận; khi anh duyệt → thêm hàng PDF khác (CLT02…) ở MTP.LOAI.
- Chờ ai: anh — thử máy thật; TK 1 — K5 / K7 / K8.
- Lưu ý / bẫy: ma trận chỉ đọc kho + ghi qua slGhi — không đổi nạp / lưu của Kho (TK 1). Nhiều file cùng điểm cùng ngày → thay (bản cũ vào Thùng rác), khác ngày → 2 ô ngày.

### 28/11/2026 12:40 — TK 2 · PHIÊN
- Đã làm: dừng A1 (anh "dừng A1"; ct 2,6–3,6 s); đề xuất khuôn C11 Biến động tổ → anh "Phần này em không làm" → A5 bỏ (VIEC_CHUNG, hộp thư C11). Ghi nhận anh: VB 958 hết hiệu lực (app chỉ còn 958 làm ví dụ đọc số hiệu, không phải luật).
- Đang dở: —
- Bước tiếp: A3 khi TK 1 gửi K7; A4 sửa lỗi TK 1 báo (K5); A6 sau K8.
- Chờ ai: TK 1 (K5, K7, K8); anh (V1 thử máy thật).
- Lưu ý / bẫy: không làm lại màn Biến động tổ trừ khi anh yêu cầu mới.

### 28/11/2026 12:10 — TK 2 · PHIÊN
- Đã làm: đọc bảng chia việc chốt `docs/VIEC_CHUNG.md` (TK 1); 3.577 A1 Sao kê toàn PGD nhanh lại (js/05 khung xem 20 trang đầu + cắt dòng > 400 KB; In / PDF nạp lại bản đủ) — t424; A2 ✓ 3.576.
- Đang dở: hồi quy đủ (tat) sau gộp 3.577 (đụng khung xem / in chung).
- Bước tiếp: A5 C11 đề xuất khuôn (chờ anh 3 câu hỏi); A3 chờ K7 TK 1; A4 sửa lỗi TK 1 báo (K5).
- Chờ ai: anh — C11 (mục đích, mẫu biểu, mốc so); TK 1 — K7 số chỉ tiêu Gò Dầu.
- Lưu ý / bẫy: khung xem `.trang` chỉ có 20 trang — phép thử đếm trang ở khung xem phải dùng `inChuan` không xem hoặc bấm "Xem đủ"; TR_CAT / TR_UOC mới.

### 28/11/2026 11:00 — TK 2 · PHIÊN
- Đã làm: chốt chia việc đều TK 1 (Kho) / TK 2 (App) vào PHOI_HOP_CHUNG mục 14 (PR 601); t276 bản chụp ct180 + mốc hồi quy 3.575 (302/303 → sửa); 3.576 số tháng lãi A/B/C theo QT-C-23.
- Đang dở: —
- Bước tiếp: kế hoạch C1 giao việc + khuôn C11 Biến động tổ → anh duyệt.
- Chờ ai: anh — duyệt kế hoạch C1, C11; TK 1 cập nhật VIEC_CHUNG.md theo dòng chia việc chốt.
- Lưu ý / bẫy: `js/99h-tu-quet.js` đã bàn giao TK 1 — TK 2 không sửa nữa.

### 28/11/2026 10:35 — TK 2 · PHIÊN
- Đã làm: 3.575 — VB 180 thêm chỉ tiêu Lãi tồn so 31/12 + Món GN từ 01/01 có lãi tồn (js/99f; DBT lưu ltTo, BAN 4). Đọc đề xuất `docs/VIEC_CHUNG.md` của TK 1 (nhánh TK 1, chưa gộp).
- Đang dở: B1 gói số liệu kỳ và QT-C-09 (phép thử C09-1 đo ở file đối chiếu) — trùng V5 / vai Kho của TK 1, đề xuất chuyển TK 1, chờ anh chọn.
- Bước tiếp: hồi quy sau gộp 3.575; xem 5 kiểm tra GitHub 3.574–3.575.
- Chờ ai: anh — duyệt bảng VIEC_CHUNG (B1, QT-C-09 cho ai); V1 thử máy thật.
- Lưu ý / bẫy: cột "chỉ tiêu" ở aoa ct180 không duy nhất tên — phép thử lấy theo vị trí (kết quả + 1).

### 28/11/2026 — TK 2 · PHIÊN (3.574 tự quét hộp đến)
- Anh "duyệt tự quét": js/99h TUQ — xin thêm drive.readonly (DRIVE_SCOPE + tokeninfo kiểm), quét hopDenId + tqThuMuc, dòng báo file mới dưới thanh Nạp & KT, Nạp = GET + slDocNhieu, đã thấy theo id + md5. t423 8/8.
- Chờ anh: bật trên máy thật; nếu Google không hỏi quyền đọc → khai scope drive.readonly ở OAuth consent screen (+ Test users).

### 28/11/2026 — TK 2 · PHIÊN (3.573 ô Kết quả giao dịch)
- Anh "Code và gộp" kế hoạch KQGD: js/99g OKQ (theo Hội + biến động, gom KQGD chi tiết + đối chiếu PDF), js/22h SK_TT_CAN. t422 6/6. Hồi quy sau gộp 3.571: 300 đạt, t131 trượt do dời cgn → sửa phép thử (PR #594).
- Bẫy: báo cáo nhóm Thông tin tổ lập qua `b.lap = ttBaoCao(b.k)` gán theo mã (không theo nhóm) → dời nhóm an toàn; cần nạp ttChuanBi thì push mã vào SK_TT_CAN.

### 28/11/2026 — TK 2 · PHIÊN (3.572 phân nhóm A/B/C món KHĐ)
- Mục 7 danh sách đã duyệt: bảng khd_abc trong ô KHĐ (khuôn Phụ lục mục 3 giao ban). Bẫy: đơn vị lãi suất Mẫu 31 chưa đối chiếu file thật — giả định > 2 là %/năm (OKHD.thangLai), cần anh kiểm vài món.
- Hết danh sách việc đã duyệt (trừ phần KQGD — lên kế hoạch chờ anh duyệt).

### 28/11/2026 — TK 2 · PHIÊN (3.571 ô Chỉ tiêu VB 180 + bỏ ô Nợ cần xử lý)
- Mục 5 + 6 danh sách đã duyệt: js/99f CT180 (1 bảng đối chiếu 7 chỉ tiêu VB 180 theo Toàn PGD › Xã › Điểm), cgn sang ô Phát sinh, bỏ ô xl. Hồi quy sau gộp 3.570: 299 đạt, 1 trượt t276 (bản chụp cũ trước khi dời ô nhập) → chụp lại ở 3.571.
- Bẫy: lớp bọc `skXem` giữ cờ trong try/finally đồng bộ → khi lời gọi trả promise, cờ trả về sớm; 2 lớp (99c DBT + 99e thu nợ ĐH) lồng nhau gọi vòng vô hạn (t421 treo). Sửa: cờ trả về khi promise xong.
- Còn tồn: nhóm A/B/C KHĐ (cần lãi suất từng CT) · kế hoạch phần KQGD (anh "riêng phần nào KQGD em lên KH làm luôn") · điểm CL giao dịch xã + lãi tồn so đầu năm cho bảng VB 180 (chưa có nguồn).

### 28/11/2026 — TK 2 · PHIÊN (3.570 ô Sao kê KHĐ · Quá hạn · Khoanh + thu nợ đến hạn, chỉ tiêu VB 180)
- Anh duyệt danh sách việc + "theo VB 180, em cứ làm theo em thấy tốt nhất" + "em gộp các bảng làm 1 lần và gộp": js/99d OKHD (ô KHĐ 5 bảng), js/99e ONO (ô Quá hạn, Khoanh, thêm "Kết quả thu nợ đến hạn" vào ô Nợ đến hạn), js/99c DBT chỉ tiêu khd/qh/kn (BAN 3), bỏ db_khd. t419 14/14, t420 10/10.
- Căn cứ đã đọc: CV 180/NHCS-KHTD (phụ lục bản quét — số Gò Dầu không đọc chắc → ô nhập), VB UBND Truông Mít / Gia Lộc theo VB 180 (KHĐ −30%, QH ≤ 0,08% không tăng, khoanh −5%, thu nợ ĐH ≥ 99%), "Nội dung họp giao ban" T11 (khuôn bảng; giao ban ghi KHĐ "Giảm 20%" theo KH 1166 — anh chốt theo VB 180).
- Bẫy: (1) khung xem Sao kê là iframe srcdoc → ô nhập trong báo cáo không chạy GD; dùng hook `SK_BC.tuyChon()` (thanh công cụ). (2) `kyLui(k, 1)` = tháng SAU; tháng trước = `kyLui(k, −1)`. (3) Dữ liệu giả nhỏ không có QH / KHĐ đầu năm → phép thử tự gán ngày GD cũ / qh cho vài món.
- Còn tồn (đã duyệt, làm tiếp): dời KU chưa GN + bỏ ô Nợ cần xử lý · bảng đối chiếu toàn bộ chỉ tiêu VB 180 · nhóm A/B/C KHĐ · kế hoạch phần KQGD (anh 28/11 "riêng phần nào KQGD em lên KH làm luôn").

### 27/11/2026 — TK 2 · PHIÊN (3.569 In DS tổ nhóm theo Hội)
- QUY TẮC MỚI (anh 28/11 "ok gộp đi, làm xong gộp liền rồi chạy sau"): code xong + kiem.py sạch + phép thử khối đó đạt → gộp ngay; hồi quy / 5 kiểm tra GitHub chạy sau, trượt thì vá bản kế. 3.569 gộp theo cách này, hồi quy sau gộp 13/13 đạt.
- Anh (ảnh bản in) + chọn "STT theo Hội nhưng có tổng của điểm và xã" + "bỏ cột 10C, code và gộp": js/58b `TCIN.dl` nhóm Xã → Điểm → Hội, `html` 8 cột (+ SĐT tổ trưởng `t.sdt`, Tổ phó `t.pho`), Cộng điểm / xã chia theo Hội; bỏ `html10`. t386 9/9, t417 cập nhật.

### 27/11/2026 — TK 2 · PHIÊN (3.568 sửa cột 10C mới bị ẩn ở Tra cứu KH)
- Anh báo (ảnh) đã nạp DS 10C mà không thấy cột → đo: cột có trong bảng nhưng rộng 0 px (bảng fixed layout, CSS chỉ chia 7 cột). Sửa lớp `co10c` + chia 8 cột; anh "cân đối lại các cột đã có" → đo 3 cỡ màn, không cột nào cắt chữ.
- Bẫy: phép thử bố cục phải ĐO độ rộng / cắt chữ, không chỉ kiểm có phần tử (t417 thêm ý đo). Máy khởi động lại mất tests/lib + tests/gia* → dựng lại theo .github/workflows/kiem-pr.yml (npm pack + taogia.py; cần `python3 -m pip install openpyxl`).

### 26/11/2026 — TK 2 · PHIÊN (3.567 diễn biến món vay 3 tháng KHĐ theo tháng)
- Anh duyệt kế hoạch ("đồng ý, coi như đây là 1 chức năng quan trọng có thể theo dõi nhiều sau này" → "code và gộp"): js/99c `DBT` — bộ máy diễn biến theo tháng (chỉ tiêu khai trong `DBT.CHI`), chỉ tiêu đầu tiên KHĐ; Sao kê `db_khd` (Nợ cần xử lý). t419 10/10.
- Thiết kế: mỗi kỳ tính KHĐ từ Mẫu 31 kỳ đó (`KHO.bo` + `slDsNo(B,'khd')`), tổ của kỳ (`KHO.nap`) → sổ tóm tắt IndexedDB (khóa có mã băm Mẫu 31 + `DBT.BAN`); lọc phạm vi bằng `pvLoc` trên tổ đã lưu; Mới / Thoát theo KU toàn kỳ.
- Bẫy: dữ liệu giả T8 và bản ngày giống nhau → t419 tự sửa ngày GD gần nhất 2 món ra / 2 món vào KHĐ. Js/76 rút → `db_khd` nằm cuối danh sách (t314).
- Tiếp (chờ anh chọn): thêm chỉ tiêu khác vào `DBT.CHI` (QH, khoanh, dư nợ…).

### 25/11/2026 — TK 2 · PHIÊN (3.566 nạp PDF hệ thống KQGD / CLT02 + hộp đến + đối chiếu KQGD)
- Anh "code và gộp": js/99b `KQPDF` — đọc lớp chữ + tọa độ PDF (không OCR): KQGD mẫu 13/GDX + mẫu cũ (loại động `kqgd_<mã điểm>`), CLT02 PDF → bảng giả theo dòng số cột 1…16 → `CLT.doc`; 📥 Lấy từ hộp đến (Picker, chỉ tải + chép, không dời / xóa); Sao kê `kqgd31` đối chiếu KQGD ↔ Mẫu 31. t418 11/11.
- Đã chạy thử file THẬT trên Drive (chỉ in số đếm, không lưu repo): 3 KQGD + 2 CLT02 đều khớp tự kiểm (cộng tổ = dòng Hội; Tốt/Khá/TB/Yếu từng Hội = dòng Hội).
- Bẫy: (1) pdf.js tách chữ có dấu thành mảnh sát nhau → `M.ghep` (< 1,5 pt). (2) Tên dài căn giữa ô → phần tên nằm TRÊN và DƯỚI dòng STT → gắn dòng phụ vào dòng STT gần nhất (≤ 12 pt), xếp loại dòng sau khi ghép tên. (3) KQGD mẫu cũ in số / tên 2 hàng so le ~3 pt; số hộ x0 ≈ 144 → vùng số theo mép phải ≥ 150. (4) CLT02: tên căn trái lệch số cột "2" → ranh cột 1|2 = mép số 1 + 6, 2|3 = mép số 3 − 6. (5) Heredoc bash không nháy nuốt `…` trong spec → ghi spec bằng file .py.
- Chờ anh: thử máy thật (bảng 3.566) — nhất là ghép tên điểm KQGD với điểm GD của app.

### 25/11/2026 — TK 2 · PHIÊN (3.565 10C mới của tổ ở Tra cứu KH)
- Anh "code và gộp": js/99 `M10C` — nạp DS kiểm tra 10C đã scan (file giao ban) → cột 10C mới sau CCCD ở bảng tổ Tra cứu KH (nhiều bản / tổ, bấm chọn bản mở Drive), in DS tổ, ma trận `mc_10c`. t417 8/8.
- Bẫy: ngày của file giao ban nằm ở sheet Tổng hợp (dòng "Cập nhật"), danh sách ở sheet khác → `slTimKy` không thấy → bọc `slPhanTich` chỉ cho loại ds10c. Đọc bảng qua `KHO.docBang` (kiem.py cấm `slDocBang(` ngoài js/22*, 28, 29).
- Tiếp: 3.566 KQGD / CLT PDF + hộp đến (chỉ chép).

### 24/11/2026 — TK 2 · PHIÊN (3.564 ma trận món chuẩn)
- Anh "gộp và tiếp" → js/98 `MCH` (từ điển `MCH.TRUONG` 11 trường bổ sung có nguồn + khóa) → 🧩 Báo cáo của tôi (bọc `btDong`, thêm cột) + Sao kê `mch` Bảng món chuẩn; docs/TU_DIEN_TRUONG.md. t416 7/7.
- Bẫy: kiem.py cấm đọc thẳng `.co.hstd` / `.theoKH` / `B.mon` ngoài js/22, 22g, 22k, 29, 73 → dùng `kcKU(K, ku)` / `kcKH(K, kh)` / `kcGoc(B)` (KHÔNG dùng `KHO.kcKU` — chỉ nhận ku, luôn đọc kỳ tab Tổ).
- Tiếp: 3.565 hộp đến (chỉ chép) + KQGD / CLT PDF.

### 24/11/2026 — TK 2 · PHIÊN (3.563 QH · khoanh · KHĐ tính từ Mẫu 31 + Nợ chuyển QH trong tháng)
- Anh 22/11: "sao kê nợ quá hạn, nợ khoanh, 3 tháng KHĐ phải tính từ Mẫu 31, các file chỉ tham khảo đối chiếu" → `slNoTinh` / `slNoGan` / `slDsNo` (js/22): B.nqh / B.nk / B.khd + B.tinh từ Mẫu 31; tháng không có Mẫu 31 vẫn dùng file. Đổi chỗ đọc: js/76, 22h (toBCNo), 22j (ttSaoKe), 62. Kiểm tra (22i) thêm đối chiếu từng món NQH / NK. Gói mới js/97 (`CQH`, Sao kê `cqh`). t415 7/7; t276 chụp lại (đã so từng báo cáo: chỉ đổi đúng phần nguồn), t314 23 báo cáo.
- Bẫy: gianho31 KHĐ file 5 món nhưng Mẫu 31 giả tính 0 (dữ liệu giả sinh ngẫu nhiên) — không phải lỗi. File đối chiếu giao ban (22k) giờ dùng KHĐ / ngày CNQH từ Mẫu 31 → 🧪 Kiểm mốc vàng 31/10 có thể báo lệch đúng các món file ≠ tự tính (nhờ anh bấm 🧪 sau khi cập nhật).
- Chờ anh: thử máy thật; bấm 🧪 Kiểm mốc. Tiếp: 3.564 ma trận món chuẩn · 3.565 hộp đến (chỉ chép) + KQGD / CLT PDF. Quyết định kho / hộp đến ghi hộp thư PHOI_HOP_CHUNG 24/11.

### 22/11/2026 — TK 2 · QUYẾT ĐỊNH (dừng đổi onclick hàng loạt)
- Anh chưa có thời gian thử máy thật → chọn **A**: dừng ở 278 onclick (sau 3.562). Chỉ đổi khối đang sửa cho nghiệp vụ, kèm phép thử riêng. Ghi ở QUY_CHUAN_KIEN_TRUC.md (dưới "Code mới").
- Lý do: ~210 chỗ đổi được ở ~40 màn dùng hằng ngày, chỉ 12 tự động; ~65 chỗ phải giữ (js/27 mini, PiP js/04b, js/26, Có gì mới, mẫu in) → dù đổi hết cũng chưa bật được CSP chặt.

### 22/11/2026 — TK 2 · PHIÊN (3.562 chuẩn hóa nút danh mục / KTGS / hộp thoại / Hôm nay)
- Anh "tiếp và gộp": js/19, 22b, 06, 04b3 (44 chỗ) → data-lenh; `ktInNutXem` + "Cần xử lý" `fn` nhận HÀM thay chuỗi lệnh. onclick 322 → 278. t414 7/7.
- Không đổi: js/27 lõi mini (Function.toString → file HTML riêng, KHÔNG có GD) · js/26 chip GDX truyền chuỗi lệnh (cần bản riêng) · nút Có gì mới (js/06 noiDungCoGiMoi, lệnh từ bump.py).

### 22/11/2026 — TK 2 · PHIÊN (3.561 chuẩn hóa nút khung tab / Biểu mẫu / cây địa bàn / khung xem PDF)
- Anh "code và gộp" 3 mục: 6 chỗ bấm động js/10 + 11 (hamThem nay là hàm; Khác / Sửa chỉ gọi hàm trong danh sách) + js/05, 09, 18 chuyển tay. onclick 368 → 322. t413 9/9.
- Bẫy: js/06b chặn bấm dòng ở pha capture khi đang chọn nhiều (stopPropagation) → data-lenh cũng bị chặn đúng như onclick cũ. ↔ / ⊡ là bật–tắt (bấm lại chế độ đang bật → tắt).
- Còn ~320 onclick ở các file khác — làm dần nếu anh duyệt.

### 22/11/2026 — TK 2 · PHIÊN (3.560 chuẩn hóa danh sách văn bản)
- 13 onclick js/10 + 11 → data-lenh f10.* / f11.*; bộ chọn dòng nhận 2 dạng (Biểu mẫu js/09 còn onclick). t412 6/6. Còn 6 onclick động (tên hàm truyền vào).
- Bẫy: đổi onclick dòng phải đổi CẢ dòng lẫn nút trên dòng cùng lúc (onclick dòng chạy trước bộ nghe GD ở document); grep `[onclick^=` trong js + tests.

### 22/11/2026 — TK 2 · PHIÊN (3.559 chuẩn hóa tách dòng js/26 + mẫu in)
- Anh "tiếp tục": `tools/tach_dong.py` cho js/26, js/31, js/mau/* (62 chỗ, kiem.py dòng > 400 −42). Còn: cụm danh sách văn bản js/10 + 11 (bản riêng, chờ anh duyệt vì đụng màn dùng nhiều nhất).

### 21/11/2026 — TK 2 · PHIÊN (3.558 C2 Phiếu chuẩn bị phiên + chuẩn hóa)
- Anh "làm C2 và kết hợp chuẩn hóa theo kế hoạch" → `js/96-phieu-phien.js` (`PPH`, báo cáo Sao kê `pph`, gọi lại `skBCDH` để khớp sao kê gốc). `tools/tach_dong.py` (js/22c, 22d); bỏ `scanCopyAnh`. t410 5/5.
- Còn chuẩn hóa: tách dòng js/26 + mẫu in (dùng tools/tach_dong.py), cụm danh sách văn bản js/10 + 11 (bản riêng). Đợt 4 còn C1 (cần Giao ban).
- Bẫy: dữ liệu giả gianho31 không có món đến hạn sau 08/2026 — t410 tự đặt 3 món đến hạn trước phiên để phép khớp có nghĩa.

### 20/11/2026 — TK 2 · PHIÊN (3.557 rà soát gọn code)
- Anh "rà soát chuẩn hóa code cho gọn" → duyệt 4 việc, "code 1 lần": ① thước đo `thay_han` + xóa 18 hàm chết · ② `PDFA` (js/03) thay 12 chỗ đọc PDF · ③ onclick 458 → 381 · ④ dòng dài js/25* 85 → 1 (cả app 159 → 108). t411 12/12. Không gộp lớp bọc Scan (anh chọn giữ cắm rút).
- Chờ anh: thử máy thật bảng 3.557; "gộp". Đề xuất tiếp: tách dòng dài js/26, 22d, 22c, mẫu in (cùng công cụ); đổi cả cụm hàng danh sách văn bản js/10 + 11; bỏ `scanCopyAnh` (không còn nút từ 3.224).
- Bẫy: nội dung cửa sổ nổi 📌 HSSV (js/04b hsNoiHTML) phải giữ onclick (cửa sổ PiP riêng, gọi qua HS_NOI_HAM) — hồi quy t111 / t138 bắt được. Đổi onclick phải grep chỗ tìm nút theo `[onclick^=…]` (js + tests); nút con có `event.stopPropagation()` trong hàng có onclick thì phải đổi cả hàng.

### 17/11/2026 — TK 2 · PHIÊN (3.556 Bản photo CCCD / CCCD nhận PDF)
- Anh "scan cccd 2 mặt trên 1 tờ app chỉ đọc ảnh, ko đọc pdf" → duyệt "code mở pdf luôn" (cả 🪪 CCCD). File mới `js/81b-scan-pdf-photo.js` (gói `SCPP`): hộp chọn Ảnh có sẵn chế độ Thẻ nhận PDF; Bản photo + PDF → ảnh nguyên tờ → luồng tách tờ photo cũ. t410 10/10.
- Chờ anh: thử máy thật với PDF scan tờ photo thật (bảng thử 3.556); gộp PR khi anh nhắn "gộp".
- Bẫy: js/81b phải nạp SAU js/81 (bọc ngoài cùng `nhanVaoScan`); `tests/kiem.py` "Thiếu hàm: sectPr" có sẵn từ 3.555, không do bản này.

### 16/11/2026 — TK 2 · PHIÊN (3.555 nút 🗑 trên cột ngày cũ)
- Anh "cho dễ nhìn": nút 🗑 trên tiêu đề cột ngày có bản thừa (`nkt.xoaCot` → `slXoaNgayCu('', ngày)`). t409 4/4.

### 16/11/2026 — TK 2 · PHIÊN (3.554 xóa sao kê theo ngày cũ)
- Anh "25/10 đã xóa vẫn hiện" → tra meta.json Drive: còn Sao kê TK 104 / 105 25/10 (nút xóa ngày cũ bỏ qua loại theo ngày). `slDsSkCu` + t409. Anh đã ok iPhone sau 3.553.

### 15/11/2026 — TK 2 · PHIÊN (3.553 gỡ CSP)
- Hồi quy đủ 3.551: 5 trượt (heic-to + phép thử cần eval, CSP chặn) + anh báo iPhone trắng màn / "không lưu được" (app cài MH chính) → gỡ thẻ CSP, giữ dấu vân tay. 6 phép đạt lại.
- **Bẫy lớn:** CSP phải thử trên Safari iPhone thật trước khi bật lại; heic-to cần `'unsafe-eval'`. App cài ra MH chính trên iOS có kho riêng (trống, nối Drive lại). Chưa rõ nguyên nhân "không lưu được" trên iPhone — chờ anh gửi nhật ký lỗi (⚠ chip → 📋 Chép).

### 15/11/2026 — TK 2 · PHIÊN (3.552 F7 + F8)
- Anh "gộp và tiếp": gộp #573 (3.551). B1 chờ TK 1 chốt khuôn gói → làm phần đợt 2 còn sót: F7 (`:focus-visible`, accent-color), F8 (ô số tabular-nums). t408 3/3. Còn lại đợt 3: B1 (chờ TK 1), B3 (TK 1); A5 hoãn.

### 15/11/2026 — TK 2 · PHIÊN (3.551 E3 CSP + dấu vân tay)
- Anh "gộp và tiếp tục, không cần kiểm liên tục tốn token" → gộp #572, **bỏ lịch kiểm định kỳ**. 3.551: thẻ CSP `index.html`; `js/01` TV_DAU + tvKiemDau (SHA-384); thư viện chính cdnjs → jsDelivr npm cùng bản (máy làm việc không tải được cdnjs để đối byte). t407 5/5.
- Bẫy: thêm nguồn ngoài (CDN / API mới) phải sửa thẻ CSP; nâng thư viện phải tính lại dấu — không thì app không nạp thư viện đó.

### 15/11/2026 — TK 2 · PHIÊN (3.550 đợt 3 phần 1: E6 · F5 · F2)
- Kế hoạch đợt 3 ở `DANH_GIA_CHUYEN_GIA_1511.md` mục 4d (A5 đề xuất hoãn — 2 kênh chung kho trình duyệt). 3.550: manifest + biểu tượng TH, `--vh` = 100dvh (25 chỗ), `docs/mau-giao-dien.html` (15 mảnh từ GD.*). Sửa lớp CSS thiếu ở hộp 🧪 (3.546). t406 7/7.
- Kiểm GitHub (B4): t244 / t260 / t395 trượt do phông DejaVu → workflow cài Inter + fontconfig như máy làm việc (edfcd50). Chờ lượt kiểm PR kế tiếp xác nhận xanh trước 3.551 (CSP).

### 15/11/2026 — TK 2 · PHIÊN (3.549 C5 CLT02)
- `js/95-clt02.js` (`CLT`): mỗi xã × (tháng | định kỳ) = 1 ô loại động `cltT_<MÃ>` / `cltDK_<MÃ>` (MÃ = tên xã bỏ dấu); ghép tổ app theo xã + Hội + tên tổ trưởng, không ghép → cảnh báo. File thật Gia Lộc 31/10 đọc đúng (khớp Tổng cộng) — chỉ thử ở thư mục nháp. t405 8/8.
- Bẫy: loại động phải đăng ký trước `slBo0` / `veSoLieu` (CLT.dongBo đọc KHO.dsBang()) — rút gói thì ô CLT02 đã nạp không hiện (dữ liệu vẫn trong kho).

### 15/11/2026 — TK 2 · PHIÊN (3.548 đợt 2: A2 · A3 · E1 · E2)
- `js/94-may-that.js` (`MTH`): 1 file Drive `Tủ hồ sơ/_Hệ thống/may_that.json` gom kết quả thử (A2) + lỗi đã che (A3) + bản từng máy. **Phiên AI sau: đọc file này đầu phiên.** E1 khóa tab (BroadcastChannel, tab sau chỉ xem), E2 tự xin lưu bền. t404 9/9.
- Bẫy: E1 tắt khi trình duyệt tự động (navigator.webdriver) để phép thử cũ mở nhiều trang không bị khóa — phép thử E1 bật bằng cờ `tuhoso_e1_thu`.
- Tiếp: 3.549 CLT02 (anh: nạp theo xã, 2 loại tháng + định kỳ).

### 15/11/2026 — TK 2 · PHIÊN (3.547 Nạp & KT báo gọn)
- Anh "code gọn nạp và gộp": bỏ dòng ↗ lặp, bảng số đối chiếu gập (lệch thì mở), khối 🏦 Tổ trưởng 1 dòng; giải thích vào chữ rê chuột. Không bỏ chức năng. Màn mẫu dữ liệu giả 2.600 → 900 px.

### 15/11/2026 — TK 2 · PHIÊN (3.546 A1 + B4 — xong đợt 1 đánh giá)
- Anh "code cả 2 và gộp": A1 `js/93-moc-vang.js` (`MVG`) 🧪 Kiểm mốc — đáp án Drive `Tủ hồ sơ/Mốc vàng/VANG_DOI_CHIEU_(MON_)APP_2026-10-31.csv` (TK 2 chép từ App_that); B4 `.github/workflows/kiem-pr.yml` + `tools/kiem_pr.sh` (mốc của main, 4 phần, trượt chạy lại 1 lần). t403 6/6.
- Anh 15/11: "đối chiếu, kiểm tra đã chuẩn dần — không cần ghi quá chi tiết ở Nạp & KT, có thể báo nhưng đơn giản lại" → kết quả 🧪 1 dòng / mốc, chi tiết gập. Phần cũ dài ở Nạp & KT (khối 🏦 Tổ trưởng 3 dòng + 2 dòng chữ xám; Kết quả kiểm tra mở ra) → trình phương án gọn, chờ anh duyệt.
- Bẫy: B4 chạy lần đầu trên GitHub chưa thấy kết quả thật (máy này không chạy được Actions) — xem dấu "Kiểm PR" ở PR đầu tiên.

### 15/11/2026 — TK 2 · PHIÊN (3.545 A4 nhắc bản mới)
- Hồi quy đủ 3.543: 276/279 — 3 trượt (t241, t315, t398) do lọc ĐT thu gọn 3.541 (chủ ý) → sửa phép thử (PR #568); hồi quy theo đổi 3.544 279/279.
- Anh "code A4 và gộp": `js/92-ban-moi.js` (`BMN`) hỏi bản máy chủ (mở +5 s, 30 phút, quay lại tab), dải `#dai-ban` + ⟳ Cập nhật ngay; bọc `slDCXuat` chặn xuất khi bản cũ. t402 10/10.
- Anh đang nhờ TK 1 đánh giá lại app → TK 2 theo dõi hộp thư / nhánh TK 1, nhận việc qua anh duyệt.
- Bẫy: phép thử mở app bằng file:// → BMN không hỏi (cố ý); muốn thử phải chạy qua http (t402 tự dựng máy chủ).

### 15/11/2026 — TK 2 · PHIÊN (3.544 Ngày CNQH gần nhất)
- 2 mốc 3.543 xuất xong: File 2 khớp GB (30/09 tuyệt đối; 31/10 trừ ngày hết khoanh GB trống — TK 1 đã sửa GB 1.12). Ngày khoanh: NOKHOANH hệ thống không có cột Ngày hiệu lực → trống.
- PR #565 TK 1 xung đột hộp thư → gộp nhánh TK 1 vào nhánh TK 2 (không sửa nhánh TK 1). 3.544 `slDCNgayCQH`. Hồi quy đủ 3.543 đang chạy.

### 15/11/2026 — TK 2 · PHIÊN (3.543 File 2 ngày theo hệ thống)
- TK 1 hết hạn mức → TK 2 tự so File 2 31/10: 687 = 687, khớp trừ ngày (hết khoanh GB trống 30; chuyển QH 3). Anh chốt 3 ngày theo file hệ thống. 3.543: ncqh Sao kê NQH, cột 20 ngay_khoanh. Laptop anh chạy app 3.519 (cũ) — đã hướng dẫn Ctrl+Shift+R; kỳ 25/10 còn trên laptop chờ anh thử lại.

### 15/11/2026 — TK 2 · PHIÊN (3.542 Đ2 nốt)
- Anh "gộp và tiếp": gộp 3.541; 3.542 nhóm chip KTGS / Tổ TK&VV 1 dòng cuộn. Đ2 xong phần TK 2 đề xuất — chờ anh thử iPhone thật → Đ3 (gỡ dt.html).

### 15/11/2026 — TK 2 · PHIÊN (3.541 điện thoại Đ2 — vuốt iPhone)
- Anh "tinh chỉnh cho màn iPhone, tận dụng vuốt mượt": `DTM.vuotTab` (vuốt ngang 4 tab), `DTM.vuotHop` (vuốt xuống đóng hộp), lọc gọn mọi `.pv-cay`, chip GDX 1 dòng (khung chip là display:contents trên ĐT — ép flex), nút ≥ 34 px. Chưa thử Safari thật — chờ anh.
- Bẫy: vuốt tab bỏ qua mép 24 px (vuốt lùi Safari), bảng / ô nhập / hàng cuộn ngang.

### 15/11/2026 — TK 2 · PHIÊN (3.540 QT-C-20 gia hạn tối đa + theo PR #560 TK 1)
- Anh chỉ QĐ 54 trên Drive → đọc tài liệu tập huấn QĐ 54 + VB 7442 (mục 1 thời gian gia hạn) → anh "cứ code và nội suy": `skGHToiDa` (HSSV ½ thời hạn trả nợ, nội suy khi thiếu ngày ra trường; NOXH 12/24; ngắn hạn 12; khác ½). Sổ luật 1.12, gạch C9.
- Theo PR #560 (TK 1, chưa gộp): mã điểm đủ `TXN…`, số tháng lãi tháng lịch. Bẫy: số tháng lãi giờ là chuỗi `n.n`.

### 15/11/2026 — TK 2 · PHIÊN (3.539 File 2 danh sách món)
- Anh "gộp và tiếp": gộp 3.538 (xử lý xung đột hộp thư với PR #557 TK 1 — giữ cả 2 dòng). 3.539: `slDCMonTinh` / `slDCMonCsv` — File 2 khuôn 1.1. Chờ TK 1 xác nhận 3 cách hiểu (hộp thư 15/11) + anh xuất lại 31/10.

### 15/11/2026 — TK 2 · PHIÊN (3.538 khuôn số liệu chung 1.0)
- Anh gộp PR #555 (TK 1: `docs/KHUON_SO_LIEU_CHUNG.md`) + "tiếp TK 1 nhờ": `slDCDiem` (mã điểm 4 số), TT `so_tv` = khách còn dư nợ. t325 +3. Chờ: anh thử 3.537 iPhone; File 2 (1.1) chờ khuôn TK 1.

### 14/11/2026 — TK 2 · PHIÊN (3.537 sửa lọc địa bàn iPhone)
- Ảnh iPhone anh: lọc gọn nhưng bấm không mở, thanh dưới kiểu cũ ⇒ JS điện thoại không khởi động (CSS có). Sửa: `dtmKhoi()` chạy lại khi tải xong / đổi cỡ; CSS gọn chỉ khi `body.dtm-on`. Bẫy: không thử được Safari thật — chờ anh xác nhận thanh dưới mới hiện.

### 14/11/2026 — TK 2 · PHIÊN (3.536 VB đã xem giữ trong ngày trên điện thoại)
- Anh "gộp và làm tiếp": rà Hôm nay / Scan / ☰ trên 390 px — ổn. Anh bỏ ý tải sẵn (5G đủ nhanh) → "giữ trong ngày thôi": VB đã xem cất máy trong ngày, ngày mới tự dọn (chỉ VB đã lên Drive). Chờ anh dùng thật góp ý → Đ2 tiếp; Đ3 gỡ dt.html.

### 14/11/2026 — TK 2 · PHIÊN (3.535 điện thoại Đ1)
- Anh: điện thoại đang lỗi, giao diện riêng (dt.html) không ổn; dùng nhiều nhất xem VB + tra cứu KH; muốn đọc nhanh VB đã lưu, gửi cả VB / 1 trang. Hướng: 1 bản app tự gọn ≤ 600 px; Đ3 gỡ dt.html khi ổn.
- 3.535: `DTM` (js/66) + css/dt-may.css — Tra cứu 1 ô tìm, lọc gọn bấm mở, 📞 Gọi; Văn bản thẻ gọn, 📤 Gửi trang này / Gửi cả VB; ẩn nút 📱 nổi. t401 mới.
- Chờ anh: ảnh lỗi điện thoại thật (chưa thấy được lỗi anh gặp); thử máy thật → Đ2.

### 14/11/2026 — TK 2 · PHIÊN (3.534 tinh gọn đợt 1)
- Bỏ ô Công cụ 6 + nút 📦 Mini app (giữ lõi mini — bản điện thoại dùng). Rà sâu: OCR tiếng Việt (đọc lại gợi ý tên, chép chữ trang ảnh), Cắt ảnh CCCD từ PDF / Rà CCCD (3.271 anh chốt) dính chức năng đang dùng → KHÔNG xóa, chờ anh quyết lại. Bẫy: napOCR còn dùng đọc mã máy CCCD (js/41) — không gỡ.

### 14/11/2026 — TK 2 · PHIÊN (đóng so 2 mốc · bắt đầu tinh gọn)
- TK 1 xác nhận 3.533 = GB toàn bộ 2 mốc → đóng. Tổ viên theo Mẫu 01/TV giữ nguyên.
- Tinh gọn: anh chọn bỏ 5 mục (ô Công cụ 6, Mini app GDX, OCR/cầu nối Windows, Cắt ảnh CCCD từ PDF cũ, Rà CCCD đã lưu). dt.html / Thư viện / Biểu mẫu: TK 2 mô tả sai lúc hỏi (là bản điện thoại / dữ liệu anh) → giữ, chờ anh xác nhận lại.

### 14/11/2026 — TK 2 · PHIÊN (2 mốc 3.533 khớp giao ban)
- Anh xuất 2 mốc bằng 3.533 → TK 2 chép `App_that`. Chỉ 2 tổ đổi đúng số; tổng lãi tồn = GB (31/10 lệch 4 đ làm tròn). TK 1 hết hạn mức → chờ xác nhận lần cuối, đóng việc so 2 mốc.

### 14/11/2026 — TK 2 · PHIÊN (3.533 lãi tồn: ngày GD sau ngày số liệu)
- TK 1 dò: 2 món lệch do Ngày GD gần nhất sau ngày số liệu (Mẫu 31 xuất muộn), không do lãi suất. 3.533: số ngày dồn ≤ 0 → lãi dồn 0, giữ TH. Chờ anh gộp → xuất lại 2 mốc → TK 1 xác nhận khớp toàn bộ.
- Bẫy: `soNgay` trả null khi không đọc được ngày (đừng dùng −1).

### 14/11/2026 — TK 2 · PHIÊN (3.532 lãi tồn món không có lãi suất)
- TK 1: 3.531 đạt (tiền gửi 20/20 Hội; giữ trừ lãi dồn mọi kỳ). Còn 2 tổ app thấp hơn GB ~1,7 tr. TK 2 không tải được Mẫu 31 thật (23 MB > giới hạn) → suy từ mã: món không có lãi suất bị bỏ hết TH, giao ban giữ (lãi dồn 0). 3.532 sửa; chờ TK 1 xác nhận số KU + anh gộp, xuất lại.
- Bẫy: file cũ không có cột lãi suất giữ cách cũ (`coCot`).

### 14/11/2026 — TK 2 · PHIÊN (xuất lại 2 mốc bằng 3.531)
- Đã làm: chép 2 file 3.531 vào `App_that`. 31/10 khớp GB theo ngày; 30/09 tiền gửi = GB, lãi tồn bị trừ lãi dồn (−63,1 tr so GB, gần TW hơn).
- Chờ ai: TK 1 so 30/09 với BC0438 → quyết có trừ lãi dồn file chốt tháng không (anh duyệt). Không tự sửa trước.

### 14/11/2026 — TK 2 · PHIÊN (3.531 lãi tồn + tiền gửi đúng hàm giao ban)
- TK 1 gửi quy tắc `lai_ton_ngay` + `mon_vay`. 3.531: `toLaiTonNgay` (phiên theo dòng, `toGdxaTruoc`, /360, trừ một phần), `slT105To` (khóa sổ lần đầu, `B.hsGoc`) cho `toSoTo`. Chờ "gộp" → anh xuất lại 2 mốc → TK 1 so TW.

### 14/11/2026 — TK 2 · PHIÊN (3.530 lãi tồn xét theo số tiền từng món)
- Anh xuất lại 2 mốc bằng 3.528 → 31/10 bị nhận nhầm chốt thật (26% < 50%). 3.530: `toLaiTonNgay` 2 tầng theo số tiền (TH ≤ lãi dồn = th × ls × ngày/36500). Phép thử chung 1.4 (C03-2). Chờ "gộp" 3.529 + 3.530; sau đó anh xuất lại, TK 1 so TW.
- Bẫy: dòng Mẫu 31 thiếu `ls` → theo tầng file; `_ltDon` lưu trên mảng dòng (xét 1 lần).

### 14/11/2026 — TK 2 · PHIÊN (3.529 dọn hàm trùng — anh vắng, "làm tiếp tối ưu" + "dần tinh gọn bỏ chức năng thừa")
- 3.527 + 3.528 gộp (PR #547). 3.529: `ghepPDFVao` (js/04e) + `pbNguon` thay bản chép (hàm trùng 2 → 0). Chờ "gộp".
- Đang lập danh sách đề xuất bỏ chức năng thừa (chờ anh duyệt từng mục — không tự xóa). Chờ anh xuất lại 2 mốc (3.528) cho TK 1.

### 14/11/2026 — TK 2 · PHIÊN (3.528 cỡ chữ tự động theo cỡ màn)
- Màn anh: 24" 1920 (nhà), 1600×900 100% (cơ quan), laptop 17" 125% (~1536×730). Anh: không tự ẩn nút; "em nên tự nhận và tối ưu cỡ chữ" → `coTu` (mặc định) + `coTuDong` / `coApDung` (js/06), resize. t400 mới; t260 thêm 3 cỡ màn (84/84).

### 14/11/2026 — TK 2 · PHIÊN (3.527 lãi tồn theo kết quả TK 1 so TW)
- 3.526 gộp (PR #546). TK 1 so app thật với TW BC0438: tiền gửi đạt (còn lệch nhỏ), lãi tồn 30/09 + 31/10 lỗi app. 3.527: `toLaiTonNgay` ngày phiên theo dòng (Ngày GDXA) + chỉ bỏ lãi dồn khi file có lãi dồn (≥ 50%). Tiền gửi lệch nhỏ chưa sửa — hỏi TK 1 khóa "mỗi sổ".
- Đang dở: tinh chỉnh giao diện 3 cỡ màn (24" 1920, laptop 17" 125% = 1536×730, màn 17" cơ quan) — đã chụp, chưa đề xuất.

### 14/11/2026 — TK 2 · PHIÊN (3.525 file đối chiếu ghi giờ / File Tổ trưởng · 3.526 chọn File Tổ trưởng theo ngày + sửa khung lọc)
- 3.524 + 3.525 gộp (PR #545, anh "gộp trước" khi hồi quy đang chạy) → hồi quy đủ trượt t162 / t260 / t278 (khung lọc tràn khi nhiều ô / chế độ Chip) → sửa ở 3.526.
- Anh xuất 2 file đối chiếu bằng app thật; T10 bị chặn QT-C-09 → nguyên nhân `dsChonKy` xếp chữ ('2026-10' trước '2026-10-25') → chọn nhầm bản ngày 30/10. Sửa `dsSoKy` theo ngày (Danh sách tổ, TK 104 / 105). TK 2 chép 2 file vào Drive giao ban `App_that`, ghi hộp thư cho TK 1.
- Bẫy: so kỳ bằng chữ sai khi trộn kỳ tháng 'YYYY-MM' với kỳ ngày 'YYYY-MM-DD' — dùng `dsNgayKy`.

### 14/11/2026 — TK 2 · PHIÊN (3.524 gọn giao diện các tab còn lại — anh "code hết 1 lần và gộp")
- Đã gộp 3.523 (PR #544). 3.524: khung LỌC ĐỊA BÀN 1 hàng (CSS ≥ 1100px, `.pv-dau{display:contents}` + order; ô chọn co 96–168px), thanh Nạp & KT 1 hàng, chip Nguồn vốn nhỏ, chữ gợi ý Tra cứu ngắn. t398 mới. Hồi quy đủ.
- Không làm theo đề xuất gốc 2 ý vì trái quyết định anh đã chốt: dời Nguồn vốn xuống dưới lọc (3.157 / 11/10) và thu nhỏ chip Tìm theo (3.383 "nổi hơn") — báo anh.
- Bẫy: luật lề cũ `.pv-cay .loc-khoi.co-dau{padding-top:17px;margin-top:14px}` + `body.ngan7 #tr7 .pv-cay .loc-khoi` — muốn đổi lề phải thắng 2 luật này.

### 14/11/2026 — TK 2 · PHIÊN (3.523 Kiểm tra sau 30 ngày — chọn tổ + cột mới)
- Đã gộp 3.522 (PR #543, hồi quy đủ 276/276). Làm 3.523 theo ảnh anh: ô tích tổ + Chọn hết (`KT_GN_BO_TO`), ấp theo `KT_K`, cột Ngày GN / Hạn KT / Mục đích, căn cột. t397 mới. Hồi quy theo đổi. Chờ anh "gộp".

### 14/11/2026 — TK 2 · PHIÊN (3.522 lãi tồn cuối tháng + tiền gửi sổ trên KU hủy — anh "ok code theo em")
- Theo KQ so 2 mốc của TK 1. A: anh chốt bỏ lãi dồn cả file cuối tháng → `toLaiTonNgay` mọi kỳ, `KHO.monGN` qua `toNap`. B: `slHuyLap` (js/22) giữ sổ trên dòng KU hủy vào `B.lap`. Phép thử chung 1.3 (C03-1 sửa ngày GD, thêm C03-2). t396 mới, t352 sửa. Hồi quy đủ. Chờ anh "gộp"; sau đó TK 1 so lại.
- Bước tiếp: 3.523 màn Kiểm tra sau 30 ngày (anh duyệt: cột Ngày GN, Mục đích, Hạn KT, ấp, tích tổ / chọn hết, căn cột).
- Bẫy: Mẫu 31 dòng lặp `B.lap` giờ có thêm dòng `_huy` (không `ku`) — chỗ nào đếm dòng lặp theo số dòng thì lọc `_huy`.

### 14/11/2026 — TK 2 · PHIÊN (phối hợp 2 mốc 30/09 + 31/10 — anh "em và TK giao ban phối hợp làm")
- Đã gộp 3.521 (PR #541). Đọc trạng thái phối hợp: kế hoạch 2 mốc (PR #542, phiên đánh giá). Anh: 30/09 tổ chưa gộp, 31/10 đã gộp → sửa B0 / B3 kế hoạch + 1 dòng hộp thư cho TK 1. Chỉ tài liệu, không lên bản.
- Kiểm `slDCXuat`: không File Tổ trưởng → vẫn xuất (điểm GD dự phòng); File Tổ trưởng khác ngày → chặn (QT-C-09) — đúng ý mốc 30/09, không sửa code.
- Chờ: anh bấm 📤 xuất 2 mốc (B1); TK 1 B2–B4. Bước tiếp phía app: B5 khi có bảng lệch.

### 14/11/2026 — TK 2 · PHIÊN (3.521 gọn chip các tab — anh "gộp và code 4 ý")
- Đã gộp 3.520 (PR #540). Làm **3.521**: Sổ hộ vay (bảng 493 → 338px), GDX (khung chip 134 → 93px), Phân bổ KH (6 nút 1 nhóm nhỏ), Hồ sơ (chip mẫu nhỏ). t395 mới; t245 sửa. Chờ anh "gộp".

### 14/11/2026 — TK 2 · PHIÊN (3.520 dọn code KTGS — anh "ok")
- Anh "tiếp tục" → em đề xuất 4 việc, anh "ok" (việc 1 dọn KTGS trước, việc 2 rà chip các tab — đo + đề xuất).
- Đã làm **3.520**: xóa 36 hàm + 6 lớp CSS chết (rac.js); phát hiện ↺ Gợi ý lại ở Kiểm tra tổ (3.514) không ra lượt khác → sửa `KTTO.lai`. Sửa 9 phép thử sang KTTO. Chờ anh "gộp".

### 12/11/2026 — TK 2 · PHIÊN (3.519 nút đổi chữ che ô Tên văn bản)
- Anh gửi ảnh: "tab văn bản bị che, em ghi nhận sửa 1 lần". Đo lại: nút đặt nổi đè ô nhập. Sửa: nhãn + nút 1 hàng flex, nút nhỏ. t394 (3 bề rộng + tối). Chờ anh "gộp".

### 12/11/2026 — TK 2 · PHIÊN (3.518 nhận kế hoạch đã chốt về mã xã mới — anh "code và gộp")
- Anh: "bản cũ anh đã chốt nhưng chuyển qua bản mới làm lại báo chưa chốt". Kiểm: không code nào đổi trạng thái chốt khi lên bản; nghi mã xã đổi sau sáp nhập 01/7 (suy luận — chờ anh gửi ảnh 🔎).
- Đã làm **3.518**: nút ↪ Nhận về xã / Hội hiện tại trong 🔎 (t393 9 ý). Chờ anh: dùng trên máy thật, báo lại.

### 11/11/2026 — TK 2 · PHIÊN (3.517 Kế hoạch năm lập theo Mẫu 31 đầu năm — anh "code và gộp")
- Anh: "KH năm lấy theo Mẫu 31 đầu năm" · "khi lập, còn in số liệu thì lấy đúng tháng KH". Em chốt hiểu: đầu năm = chốt 31/12 năm trước; in theo tháng giữ luật cũ (cuối tháng liền trước tháng kiểm tra) — anh "code và gộp" không sửa.
- Đã làm **3.517** (`js/80b`, t392 15 ý, t125 sửa). Tổ gộp / mới so với Mẫu 31 mới nhất chỉ cảnh báo.

### 11/11/2026 — TK 2 · PHIÊN (3.516 Kế hoạch năm theo Mẫu 31 mới nhất — anh "code")
- Anh báo kế hoạch đã chốt nay "chưa lưu" (ảnh: Gia Lộc · Đoàn TN, nháp 11/11, chưa chốt, 2 tổ không còn trong số liệu). Đối chiếu diff: 3.513–3.515 không đụng chỗ lưu KH → bản chốt (nếu có) ở khóa năm / mã xã / mã Hội khác hoặc máy khác.
- Anh chốt: kế hoạch phải lưu + chạy theo Mẫu 31 hàng tháng; hiện đúng tổ hiện tại (đã gộp); tổ đã gộp chỉ cảnh báo. Đã làm **3.516** (gói `js/80b`, t392 13 ý). Chờ anh: bấm 🔎 Kế hoạch đã lưu trên máy thật để tìm bản chốt cũ; nếu bản chốt nằm ở mã xã / Hội cũ → đề xuất "nhận về mã mới" (chưa làm).

### 11/11/2026 — TK 2 · PHIÊN (3.515 KTGS gọn chỗ chip — anh "code và gộp")
- Anh: "rà soát giao diện tối ưu tránh chiếm quá nhiều chỗ của các chip" → em đo 5 màn KTGS (1366×768), đề xuất 6 ý chỉ trong KTGS → anh "code và gộp".
- Đã làm: **3.515** — CSS chỉ trong `#kt-the`; khung chọn hộ 1 hàng, chip nhãn ngắn (tên đủ ở title), ▾ Hộ chữ nhỏ; Sau 30 ngày chip Lần 1 lên hàng tháng (`ktGNVeLai` dời phần tử), nhắc 30 ngày vào dòng đếm. t391 đo chiều cao.
- Chưa làm (anh chưa chốt): rà chip các tab khác (Tổ TK&VV, Sao kê, GDX…).

### 11/11/2026 — TK 2 · PHIÊN (3.514 KTGS 5 nút + Kiểm tra tổ nhiều tổ — anh "code và gộp")
- Anh chốt qua nhiều lượt: 5 nút (Kiểm tra tổ · sau 30 ngày · Kiểm tra Hội · Kế hoạch năm · Khai báo); Định kỳ + Mẫu 04 gộp Kiểm tra tổ (chọn nhiều tổ); Kế hoạch năm để riêng, không nối; kiểu chọn hộ tốt / cần quan tâm / Trung hòa 30% / hết tổ; món xét đúng luật + nút kiểu 2; 1 ô ngày chung; số hộ + Trung hòa vào Khai báo; Esc lùi 1 cấp; BC0437 thiếu tháng → để trống.
- Đã làm: **3.514** — gói mới `js/80-ktgs-to.js` (`KTTO`), `docs/BAN_GIAO_KTGS.md` mục 12. t390 mới (28 ý, có so bản in Định kỳ cũ giống hệt); sửa 16 phép thử cũ theo màn mới (phần số liệu / bản in giữ).
- Quyết định TK 2 (báo anh): bộ khai báo mặc định ① Hội kiểm tra mọi chỗ (trước đột xuất mặc định ②); Kiểm tra tổ chưa khai ngày → phiếu ghi tháng kiểm tra như Định kỳ cũ (trước đột xuất để chấm cả tháng).
- Việc sau: dọn hàm màn cũ không còn gọi (`ktDKVe`, `ktBCVe`, `ktChonHTML`…) — cần anh duyệt.

### 11/11/2026 — TK 2 · PHIÊN (3.513 KTGS tinh gọn — anh "code và gộp")
- Đã làm: **3.513** theo phương án dưới — Mẫu 04 + Sau giải ngân chuyển sang Kỳ đầu trang; BC0437/0438 kỳ ngày giữa tháng → cuối tháng trước (`ktBCKyChon`); hàng nút 1 tổ = Tóm tắt · 06 · 15/TD · 16; bỏ nút lặp (Mẫu 04 ở 1 tổ, Tóm tắt + 15/TD ở Định kỳ — hàm giữ); dòng 📌 Số liệu mỗi màn (`ktSLDong`). `KHO.monGN(th, ky)` thêm tham số tùy chọn (chỉ KTGS gọi). t389 mới; sửa t106, t237, t238, t273, t318. `docs/BAN_GIAO_KTGS.md` mục 11.
- Chờ anh: thử máy thật 3.513 (bảng thử trong BAN_GIAO_VIEC_CON_LAI). Bẫy: khoảng Sau GN lưu cũ (`gnTu/gnDen`) chỉ dùng khi anh tự đổi ô trong kỳ đang chọn (`KT_GN_KY`, phiên) — đổi kỳ đầu trang là về tháng kỳ mới.

### 11/11/2026 — TK 2 · PHIÊN (KTGS tinh gọn — PHƯƠNG ÁN ĐÃ ĐỦ, chờ anh "code")
- Anh chốt thêm: "lấy ngày chọn, ví dụ chấm điểm ngày không có thì lấy cuối tháng trước" · "kiểm tra sau giải ngân 30 ngày ví dụ chọn kỳ 31/5 thì hiện tất cả các món giải ngân trong tháng 5" · "không có phiếu kiểm tra 3 tháng".
- **Luật số liệu:** ① GIỮ NHƯ CŨ: Kế hoạch năm 01/KH + Định kỳ 06 + 16 (tích tổ theo lịch) — cuối tháng liền trước tháng kiểm tra. ② THEO KỲ CHỌN (ô kỳ đầu trang): 06 Sau giải ngân = món giải ngân trong tháng của kỳ chọn, đến ngày chọn (31/5 → 01–31/5; 15/6 → 01–15/6), ô từ–đến tháng giữ (mặc định = tháng kỳ chọn); hàng nút 1 tổ (Tóm tắt · 06/TD · 15/TD · 16/TD), Mẫu 04, 03/BB-CX = Mẫu 31 đúng ngày chọn; số liệu chỉ có theo tháng (chấm điểm / xếp loại BC0437, BC0438…) → cuối tháng liền trước ngày chọn.
- **Gọn giao diện (không bỏ chức năng):** hàng nút 1 tổ đúng 4 mẫu; bỏ nút lặp (15/TD + Tóm tắt ở Định kỳ, Mẫu 04 ở hàng 1 tổ); giữ Hội cấp xã, Kế hoạch năm, Sau giải ngân, Khai báo; mỗi màn 1 dòng "📌 Số liệu: Mẫu 31 ngày … · chấm điểm BC0437 …".
- Không đổi bản in (06 / 16 / 04 / 01/KH chuẩn khóa), khai báo, dữ liệu lưu. Phép thử: so bản in nhóm giữ như cũ giống hệt; ngày giữa tháng → Mẫu 31 đúng ngày + chấm điểm cuối tháng trước; Sau giải ngân theo tháng kỳ chọn; sửa phép thử KTGS; hồi quy đủ.

### 11/11/2026 — TK 2 · PHIÊN (bàn KTGS — CHƯA CODE, anh "phần này sẽ bàn kỹ rồi làm")
- Anh 11/11: "chỗ KTGS anh đang rối… kiểm tra định kỳ năm theo kế hoạch thì ổn không nên thay đổi, các chỗ kiểm tra khác muốn gom lại cho tiện" → "tạm thời không phân chia bắt buộc hay định kỳ mà thống nhất cách lấy số liệu của các mẫu cho gọn; kiểm tra KH năm lấy dữ liệu như cũ, phiếu kiểm tra 3 tháng cũng vậy, các mẫu khác theo dữ liệu chọn" · "khi chọn tổ cho in các mẫu Tóm tắt, 06TD, 15TD, 16TD" · "nút Hội cấp xã Mẫu 03CX vẫn giữ… gom lại không bỏ chức năng".
- **Phương án đang bàn (chưa duyệt):** ① KH năm 01/KH + Định kỳ 06 + 16 → như cũ (cuối tháng liền trước tháng KT) · ② 06 Sau giải ngân → như cũ (TK 2 hiểu "phiếu 3 tháng" = phiếu này — **chưa xác nhận**) · ③ mọi mẫu khác theo kỳ đang chọn (ô kỳ đầu trang, đúng ngày): hàng nút khi chọn 1 tổ = Tóm tắt · 06/TD · 15/TD · 16/TD; Mẫu 04 (thẻ Báo cáo tổng hợp); 03/BB-CX (giữ khối Hội cấp xã). Bỏ nút lặp (15/TD, Tóm tắt ở Định kỳ; Mẫu 04 ở hàng 1 tổ) — chức năng vẫn còn chỗ khác; mỗi màn 1 dòng "📌 Số liệu: …". Không đổi bản in / khai báo / dữ liệu lưu.
- Cần chốt khi bàn: "phiếu kiểm tra 3 tháng" là mẫu nào; Mẫu 04 theo kỳ chọn hay giữ cuối tháng; kỳ chọn ngày giữa tháng thì lấy đúng ngày.
- Chỗ code liên quan: `ktNguonVoi` / `ktNguonThangKT` / `ktDKThang` (js/56, js/22e), `ktBCVe` (js/22d), `kt7Chay` (js/56b), `ktttInDs` (js/71), hàng nút khối B (js/22b dòng ~415).

### 10/11/2026 — TK 2 · NHẬN VAI App chính (từ TK 3, anh 10/11 "đọc trạng thái làm tiếp của TK bàn giao")
- Đã đọc: mục TK 3 10/11 (NHẬN VAI, 3.510, 3.511 — mục 3.511 chép từ nhánh `claude/busy-curie-2qescm` chưa gộp) + CHANGELOG 3.510–3.511. Nhánh TK 3: nháp 3.512 (nút kiêm chỉ biểu tượng) TK 3 đã tự hoàn lại theo anh "giữ như cũ" — không có code dở.
- Trạng thái nhận: `main` = **3.511** (PR #531), `kiem.py` trong mốc. Số bản tiếp theo = **3.512**.
- Chờ anh (từ TK 3): thử máy thật 3.510–3.511 (03/GDX Tổ GD khung cố định, 💾 phiên theo điểm, ô chọn cán bộ, kiêm theo vai); giờ phiên thật (tạm 07:30–11:00); mẫu chấm công / xăng / lệnh điều xe nếu có (đọc qua `g4PhanCong`).
- Việc còn treo (từ TK 2 trước): GDX 01/02/04/05/13 · 01–03/KH (làm bằng `MAU_IN`, cần mẫu gốc) · đợt chuẩn hóa đề xuất 09/11 (onclick, mô tả sổ cấu hình, tách js/26) chờ anh duyệt.

### 10/11/2026 — TK 3 · PHIÊN (3.511 gộp #531)
- Đã làm: Tổ GD ô chọn từ danh sách khai báo cán bộ (loại trừ, trừ Tổ trưởng ↔ KSV); kiêm theo vai (Tổ trưởng: Bảo vệ · KSV / GDV: Lái xe · GDV chính: không); bỏ mục Phương án đi đường PA 1/2/3 (anh "chưa cần"). Hồi quy theo đổi đạt.
- Chờ anh: thử máy thật 3.510–3.511.

### 10/11/2026 — TK 3 · PHIÊN (3.510 gộp #530)
- Đã làm: 03/GDX 👥 Tổ GD khung cố định (Tổ trưởng · KSV ＋ · GDV chính · GDV ×3 ＋/×; kiêm 🚗 Lái xe · 🛡 Bảo vệ; loại trừ, chỉ Tổ trưởng kiêm KSV) · 💾 phiên theo điểm + ngày (`gdx.g4Phien`, v = 1, giờ cố định ⚙, km theo điểm), xem theo tháng, Mở / 🖨 12/GDX, ⚠ thiếu phiên từ 11/2026 + khai bổ sung, `g4PhanCong` + 📊 Excel tháng. Hồi quy theo đổi đạt.
- Chờ anh: thử máy thật 3.510; giờ phiên thật (mặc định tạm 07:30–11:00); mẫu chấm công / xăng / lệnh điều xe nếu có — dữ liệu đọc qua `g4PhanCong`.
- Bẫy: bộ lọc địa bàn GDX (`gdxCH().diem`) ghi đè điểm 12/GDX (`gdxTheoLoc`) — mở phiên phải đặt cả bộ lọc (`g4PhienDiem`). Container mới thiếu `tests/lib`, `tests/gia*` → dựng theo `tests/README.md` mục Chuẩn bị trước khi chạy hồi quy.

### 10/11/2026 — TK 3 · NHẬN VAI App chính (từ TK 2, anh 10/11 "em nhận vai, và làm trước mẫu 03 theo dạng khung cố định…")
- Đã đọc: mục TK 2 08/11 (3.489–3.504) + CHANGELOG 3.505–3.509. Trạng thái nhận: `main` = **3.509**, không code dở.
- Việc đầu: 03/GDX › 👥 Tổ giao dịch — khung cố định theo thứ tự Tổ trưởng · KSV · GDV chính · GDV (thay khai từng người + chip vai).
- Số bản tiếp theo = 3.510.

### 08/11/2026 22:40 — TK 2 · PHIÊN (3.503 → 3.504, Đợt 2 — anh "làm đợt tiếp theo, gom 1 lần tất cả")
- Đã làm: 3.503 khung mẫu in chung `MAU_IN` (js/31b; 15/TD · 03/BB-CX chuyển sang, bản in + thân Word giống hệt; bỏ móc `KT_DOCX_THEM` ở lõi Word KTGS; t384). 3.504 thử nhanh QT-19/20/22 + khung (`tests/nhanh`, 48/48) · bộ giả "giống file thật" `tests/gia_that.js` + t385 → bắt và sửa lỗi tên thôn TOÀN HOA (js/22g `toNap`).
- **Đính chính bản đánh giá 08/11:** "tab Tổ nạp tháng trước khi cần" đã làm từ 3.413 (2.214 → 684 ms); "đọc Excel bằng Web Worker" đã có sẵn ở `slDocSheet` (js/22, lỗi → đọc trực tiếp) — không làm lại.
- Còn lại của bản đánh giá (chưa làm, chờ anh): nạp khi cần các gói lớn (mở app ~1,0–1,2 s trên máy đo — lợi nhỏ, rủi ro thứ tự đăng ký lệnh); tách file > 100 KB làm dần khi sửa tới.
- Bước tiếp: mẫu GDX 01/02/04/05/13, 01–03/KH làm bằng `MAU_IN` (cần khuôn từ mẫu gốc: `tools/khuon_<tên>.py`).
- Lưu ý: khung `MAU_IN.hop` dùng id `mi-dau` / `mi-khung` / `mi-nut`; gói khai `sau:` để giữ xử lý riêng (KTGS: `ktChamMin`).

### 08/11/2026 — TK 2 · PHIÊN (3.489 → 3.502)
- Đã làm (PR #514–#522 đã gộp; chi tiết `docs/CHANGELOG.md`):
  - 3.489–3.496 Giao dịch xã VB 4368 (03, 06, 07, 09, 10, 11, 14, 15/GDX; Tổ GD trực quan; 📘 Nhiệm vụ Tổ GD) · Phân bổ QĐ 4686 (07/KH, 08/KH, Tờ trình 09/KH; Biểu 07 cũ giữ).
  - 3.497 dọn cấu trúc theo QUY_CHUAN (`js/mau/0pb.js`, `js/26c-gdx-to.js`, `pbToTrinh`, QT-19…21).
  - 3.498 KTGS VB 727: 15/TD (cấp tổ) + 03/BB-CX, Word theo khuôn gốc (`tools/khuon_727.py`), `KHO.doiChieu` (QT-22). 3.499 GDX chip mẫu hiện đủ. 3.500 KTGS khối riêng 🏛 Hội cấp xã (03/BB-CX). 3.501 rà tổng thể: sửa hộp 727 không mở lại sau khi đóng, bàn phím.
  - 3.502 Đợt 1 "gọn nền" (anh duyệt 08/11 sau bản đánh giá kiến trúc): CLAUDE.md ngắn + `docs/README.md` (bản đồ tài liệu A/B/C/D) + CHANGELOG tách (cũ → `luu_tru/CHANGELOG_DEN_3110.md`); luật gói mới = 1 không gian tên (`tests/js_cu.json`, thước đo "hàm rời ở gói mới" mốc 0); sổ cấu hình `D.cauHinh` (`tools/so_cau_hinh.py` → `docs/SO_CAU_HINH.md`, `tests/cau_hinh.json`, thước đo "khóa cấu hình chưa ghi sổ" mốc 0).
- Đang dở: không có code dở.
- Bước tiếp (đề xuất trong bản đánh giá 08/11, chờ anh duyệt từng đợt): **Đợt 2** — khung đăng ký mẫu in chung (gộp nền ô / HST / khuôn Word Python) trước khi làm GDX 01/02/04/05/13 và 01–03/KH; thử nhanh mỗi QT (`tests/nhanh`); bộ giả thứ 2 "giống file thật". **Đợt 3** — nạp khi cần gói lớn, đọc Excel bằng Web Worker, tab Tổ nạp tháng trước khi bấm, tách file > 100 KB khi sửa tới.
- Chờ anh: thử Word 15/TD · 03/BB-CX bằng MS Word; số mục I 03/BB-CX với số thật; mẫu 10/KH, 15/KH.
- Lưu ý / bẫy:
  - `dongHop` chỉ ẩn hộp (`#hop` bỏ lớp `hien`) — khung cũ còn trong trang: đừng dùng "có phần tử X" để biết hộp đang mở (lỗi 3.498 → sửa 3.501).
  - hoiquy chạy trên worktree của HEAD: sửa phép thử phải commit trước khi chạy lại; dòng tóm tắt phép thử không được bắt đầu bằng "✗".
  - Khuôn Word: kiểm XML hợp lệ (DOMParser) — LibreOffice / Word không mở file hỏng (3.498 bắt được nhờ đó).

### 06/11/2026 — TK 2 · NHẬN VAI App chính (từ TK 3, anh 06/11 đồng ý)
- Đã đọc: mục BÀN GIAO 06/11 14:00 dưới đây; hộp thư `PHOI_HOP_CHUNG.md` mục 14 (dòng 06/11 TK 3 → TK 2 — đã đánh ✓).
- Trạng thái nhận: `main` = **3.488**, hồi quy đủ 257/257 (theo TK 3). Nhánh làm việc TK 2 `claude/html-app-review-ck346k` đưa về đúng cây `main` (merge giữ cây main, không ép đè).
- **PR #484 (TK 2, 06A chuẩn 10A + nhiều phiếu, số bản 3.460–3.461) ĐÃ ĐÓNG, không gộp** — anh 06/11 đồng ý: TK 3 đã làm cùng việc ở 3.461.x (06A khai báo đủ, in nhiều phiếu, HSN, nút tab Tổ) và dùng số bản 3.460 / 3.461. Việc 06A còn thiếu so với bản TK 2 (nếu có) làm bổ sung trên nền 3.488 khi anh giao.
- Bước tiếp: chờ anh thử máy thật 3.471–3.488; kế hoạch dọn Đ4 (onclick) / Đ7 (dòng >400) làm dần khi đụng file (`docs/KE_HOACH_DON_NEN.md` mục 8).
- Lưu ý: số bản tiếp theo = 3.489.

### 06/11/2026 14:00 — TK 3 · BÀN GIAO vai App chính cho TK 2 (anh 06/11 "em bàn giao cho TK 2 làm tiếp")
- **Trạng thái:** `main` = **3.488** (PR #508–#513 đã gộp). Hồi quy đủ 3.488: **257/257 đạt** (mốc `tests/hoiquy_moc.json` đã cập nhật). `kiem.py` trong mốc (dòng >400 = 159, onclick 467).
- **Đã làm 05–06/11 (3.480–3.488)** — chi tiết `docs/CHANGELOG.md`:
  - 3.480 BBLV: mặc định in 1 mặt (công tắc riêng `D.cauHinh.bblvHaiMat`, KTGS / 06A giữ `ktHaiMat`); sửa "tắt 2 mặt vẫn in 2 mặt" (bấm ô → `hsoHen()` vẽ lại khung xem; bản in mang meta `kt-hai-mat`); bảng nhiều món gọn (3 dòng / món), "đơn vị: đồng", tiêu đề canh giữa; tình trạng ghi ngắn bằng hàm riêng `bblvTT` (anh "dùng hàm riêng cho các loại đặc thù" — `HSN.nhan` dùng chung giữ nguyên); bỏ số tháng nợ trên biên bản.
  - 3.481 bản in bỏ tô nền dòng tiêu đề bảng (BBLV, Mẫu 12/04 GDX, sao kê cấp Hội, tóm tắt KTGS, nội dung họp, TB kết luận). **Giữ** thanh xanh A-/B-/C- của 01/TGTV (anh "01TGTV giữ").
  - 3.482 tab Tổ: chip "Có nợ cần xử lý" tách 3 chip **Nợ quá hạn · Nợ khoanh · 3 tháng KHĐ** (`TO_LOC` js/22g).
  - 3.483–3.484 tab Tổ → nút **📄 BBLV · 📄 06A** (chip QH / khoanh / KHĐ): mở Hồ sơ vay tích sẵn đúng món (`HSN.tuTo`); nhiều tổ → hộp chọn tổ + **🖨 In 1 lần cả danh sách** (Hồ sơ vay chế độ nhiều tổ `HSO.nhieu`, đặc tính mẫu `nhieuTo`, `hsoLap` js/25b gộp `x.ds` từng tổ).
  - 3.485 sổ quy tắc tên (js/49 `TC.loaiMau`) thêm 06A / 06ATD / BBLV — tên file giữ chữ cũ, scan đã ký vào thư mục Hồ sơ vay.
  - 3.486 Hồ sơ vay › BBLV / 06A: bộ lọc tới Hội (ô tổ "— Tất cả tổ —") → bảng chọn món cả Hội nhóm theo tổ (`HSN.pvTo`, `HSN.ds` nhận mảng tổ, `HSN.pvNhieu`), in 1 lần; bảng chọn món hiện đủ cột.
  - 3.487 BBLV gạch dưới tiêu ngữ = kẻ liền `hsoKe` dài đúng dòng tiêu ngữ. 3.488 **bộ in chuẩn** (js/05 `TR_CSS`): `.tr-nd` bỏ `overflow:hidden` → `clip-path:inset(-3mm 0 0 0)` (dấu chữ HOA dòng đầu trang bị cắt ở khung xem trên Windows).
- **Đang dở:** không có code dở. Nhánh `claude/busy-curie-2qescm` = `main`.
- **Chờ anh:** thử máy thật 3.471–3.488 (danh sách từng bản ở `docs/BAN_GIAO_VIEC_CON_LAI.md`); quan trọng: in BBLV / 06A theo Hội, khung xem đủ dấu quốc hiệu trên Windows (em không có máy Windows để thấy tận mắt — kiểm bằng phép thử t366 ý 3.488).
- **Bước tiếp (kế hoạch dọn `docs/KE_HOACH_DON_NEN.md` mục 8, anh duyệt làm tuần tự không hỏi lại):** Đ4 còn 467 onclick dạng phức tạp (làm dần khi đụng file; `tools/doi_onclick.py`, lưới an toàn t374 / t375); Đ7 tách dòng >400 ký tự khi đụng file (đang 159, `kiem.py` chặn tăng).
- **Lưu ý / bẫy:**
  - Luật 05/11 (AGENTS.md mục 3, QUY_CHUAN mục 18): sửa phần dùng chung phải kê chỗ dùng, so đầu ra cũ ↔ mới cả cách viết, hồi quy đủ trước gộp.
  - `hsoVe` (js/25c) đổi tổ / mẫu / kỳ là **tạo `HSO` mới** → muốn tích sẵn sau khi mở Hồ sơ vay từ chỗ khác phải qua `HSO_DEN.ap(t)` (không đặt `HSO.nchon` trước).
  - CSS chung `td:first-child,th:first-child{min-width:150px;position:sticky}` (css/app.css ~1175) áp mọi bảng — bảng mới cần cột đầu hẹp thì bỏ riêng (như `.hsn-bang`).
  - Hồ sơ vay lập theo tổ; chế độ nhiều tổ chỉ cho mẫu có `nhieuTo` (BBLV, 06A).
  - t179 chuẩn khóa so từng ký tự bản in: đổi mẫu đã duyệt thì ghi lại `node tests/chuan_tao.js <tên>` (3.481 ghi lại gdx_m04 / gdx_m12).
  - Force push bị chặn — nhánh đã gộp thì đưa lên bằng `git merge --ff-only origin/main` rồi commit nối tiếp.
  - Phép thử mới: t377 (tab Tổ chip + BBLV / 06A + in theo Hội, 21 ý), t366 thêm ý 1 mặt / 2 mặt / không số tháng / khung xem không cắt dấu.

### 05/11/2026 11:00 — TK 3 · PHIÊN (3.476–3.479 · bài học "sửa cái này không lỗi cái kia")
- Gộp 3.476 (bỏ onclick 1.174 → 467), 3.477 (tab Tổ nhanh hơn, Đ5 rà xong), 3.478 (báo đứt chuỗi QĐ), 3.479 (tên xã hoa đầu từ — lỗi do 3.470 lấy TENXA File Tổ trưởng chữ hoa). Hồi quy đủ 256 đạt.
- **Bẫy / bài học (anh 05/11 "ghi nhận lại tránh sửa cái này lỗi cái đã chạy ổn"):** luật mới `AGENTS.md` mục 3 + `QUY_CHUAN_KIEN_TRUC.md` mục 18 — sửa phần dùng chung phải kê chỗ dùng, so đầu ra cũ ↔ mới cả cách viết, dữ liệu giả đúng kiểu nguồn mới; t373 giữ ca File Tổ trưởng chữ hoa → KTGS.
- **Chờ anh:** thử máy thật 3.471–3.479 (Diễn biến, đứt chuỗi QĐ, mẫu Hồ sơ, bấm nút các tab, tên xã khi in).

### 05/11/2026 04:30 — TK 3 · PHIÊN (kế hoạch dọn tuần tự — Đ1 = 3.471)
- 3.470 gộp (#501), hồi quy đủ 253 phép đạt (chạy sau gộp — anh "gộp rồi chạy sau"). Anh duyệt kế hoạch dọn `KE_HOACH_DON_NEN.md` mục 8, làm tuần tự không hỏi lại. **Đ1 = 3.471** Diễn biến bảng cơ bản + tách js/48b. Tiếp: Đ2 (3.472).

### 05/11/2026 03:30 — TK 3 · PHIÊN (3.470 tên xã theo mã xã)
- Anh: hệ thống đang gộp điểm GD (Gia Lộc gộp 1) → Mẫu 31 cột Tên xã ghi "… Vay trực tiếp". 3.470 sửa ở gốc `slXaTenChuan` (js/22, trong `slBo`): tên xã theo mã xã cho mọi tab; Kiểm tra kỳ báo chênh; Diễn biến ô xã.
- **Anh 04/11 duyệt chạy tuần tự không hỏi lại mỗi phiên** theo kế hoạch dọn / chuyển chuẩn sẽ báo — xem `docs/KE_HOACH_DON_NEN.md`.

### 05/11/2026 02:30 — TK 3 · PHIÊN (3.468–3.469 QĐ 0 xã)
- 3.468 đã gộp (#499): đối chiếu dòng PGD chỉ cột điều chỉnh. 3.469 (anh "gom 1 chỗ nhập QĐ mới, không add xã, báo 0 xã"): bỏ nút / hộp QĐ không giao riêng; ＋ QĐ mới không tích xã = QĐ 0 xã (vẫn `qdKhong`), hiện chung danh sách, ✎ Sửa tích thêm xã → QĐ có số liệu.
- **Chờ anh:** thử máy thật 3.463–3.469; bàn tiếp a (cảnh báo Biểu 07 đã xuất), b (nhật ký sửa QĐ).

### 05/11/2026 01:30 — TK 3 · PHIÊN (3.467 dòng thời gian QĐ)
- 3.466 đã gộp (#497). Anh: ý Nháp / Đã chốt không đúng ý (bỏ); a, b, c bàn sau. 3.467 (anh "code và gộp lên"): dòng thời gian QĐ + QĐ không giao cho PGD.
- **Chờ anh:** thử máy thật; bàn tiếp ý "phần KH chưa chuẩn, chưa chốt" (a, b, c).

### 05/11/2026 00:30 — TK 3 · PHIÊN (3.466 sửa QĐ linh động)
- 3.465 đã gộp (#496). 3.466 (anh "làm hết, em code"): 6 ý sửa QĐ linh động — `KE_HOACH_PHAN_BO_KH.md` mục 9.
- **Chờ anh:** chọn thêm (a) cảnh báo sửa QĐ đã xuất Biểu 07 · (b) nhật ký sửa QĐ · (c) ghi chú QĐ; thử máy thật; "gộp".

### 04/11/2026 23:00 — TK 3 · PHIÊN (3.465 nhập QĐ Phân bổ KH)
- 3.464 đã gộp (#495). 3.465 (anh "gộp rồi code cả a, b, c…"): đọc thẳng PDF QĐ, Excel DANH_MUC, nhập tay theo chương trình, xem QĐ 2 kiểu — `KE_HOACH_PHAN_BO_KH.md` mục 9. QĐ mẫu anh gửi (thật) chỉ thử trong vùng tạm: 3 CT · 24 PGD · 96 xã khớp.
- **Chờ anh:** thử máy thật với QĐ thật (PDF điện tử + 1 QĐ scan qua Gemini); "gộp".

### 04/11/2026 21:00 — TK 3 · PHIÊN (3.464 bản dọn)
- 3.463 đã gộp (#494). 3.464 (anh "code tiếp cho bản dọn"): bỏ hàm / CSS chết, gộp `P` 10A–10D → `HST.P`, `omChanTrang`; thước đo mã rác (hàm chết 0, trùng 2, CSS chết 0); đo tốc độ — chỉ tab Tổ > 300 ms.
- **Việc kế (anh 04/11):** "xong phần này anh muốn kiểm tra làm thêm phần nhập QĐ của Phân bổ kế hoạch" — rà `js/47`, `js/48`, `docs/KE_HOACH_PHAN_BO_KH.md` rồi báo anh.

### 04/11/2026 18:40 — TK 3 · PHIÊN (3.463)
- Anh 04/11: bản dọn — "hạn chế code rác, tối ưu chương trình, không gò ép trong khoảng nào", giữ mẫu cũ 10C / 11 cũ → KE_HOACH_DON_NEN mục 7.2–7.3 (bản dọn 3.464 chờ "code").
- 3.463 (anh "code xong gộp lên anh thử"): Mẫu 11/TD mới + cũ chuẩn 10A trên HST, đúng mẫu gốc từng chữ (sửa "để trình", "đóng dấu)", khoảng trắng tên PGD), tổ trưởng theo Danh sách tổ mới nhất / chọn bản cũ / Mẫu 31; gắn qua `hsoMauGan`, bỏ `hsoLap11` cũ.
- **Chờ anh:** thử máy thật 11 mới / cũ + BBLV / 06A; "code" bản dọn 3.464.

### 04/11/2026 17:10 — TK 3 · PHIÊN (3.461.4 → 3.462)
- 3.461.4–3.461.9 (đã gộp #489–#493): BBLV / 06A sửa theo ảnh anh (Tây Ninh, STT theo hộ, cột Lãi tồn, In 2 mặt), tình huống mẫu ①–⑧ + tờ hướng dẫn, ô sổ xuống; hồi quy theo đổi 5/5, mốc tổng 246.
- 3.462 (anh 04/11 "làm tất cả, dọn nền tương ứng với phát triển thêm"): `docs/KE_HOACH_DON_NEN.md` — cổng gắn mẫu `hsoMauGan` (06A, BBLV), ngân sách tăng + thước đo nhánh mẫu trong `kiem.py`, đo nạp khi dùng (không làm), sửa bản rà 04/11 (nhiều việc nền đã có).
- **Chờ anh:** thử máy thật BBLV / 06A; gộp 3.462. Anh 04/11: "Việc cần xử lý" ở Hôm nay bỏ khỏi việc chờ (cần thì anh yêu cầu), danh mục lý do lệch không cần. **Bản kế phải là bản dọn** (⚠ JS +180 KB so mốc 3.429).

### 03/11/2026 23:55 — TK 3 · PHIÊN
- Đã làm: **3.461.1** ô In 2 mặt (dùng chung `D.cauHinh.ktHaiMat`) · **3.461.2** bộ in chung thêm lớp `tr-day` (đẩy khối xuống sát đáy trang — 06A chỗ ký + chú thích), tên chương trình theo cột Mẫu 31 `ctTen` (`HSN.ctTen`), mã món vay không bẻ dòng, tên hoa đầu từ, BBLV giao dịch lần cuối · **3.461.3** bảng chọn món `HSN.bang` viết lại (khung cuộn `calc(100vh − 330px)`, 1 món 1 dòng, cột Lãi tồn / CT, Số KU ẩn khi < 600 px, bấm dòng để tích, lọc "Chỉ món có vấn đề" mặc định bật, tìm), cờ ô `khongBao`. PR #488 (anh "gộp trước" — gộp trước khi hồi quy xong; hồi quy sau đó đạt 108/108, tổng chốt 246).
- Đang dở: không.
- Chờ anh: thử máy thật BBLV / 06A / bảng chọn (laptop 125%, 17 inch).
- Lưu ý / bẫy: phép thử bấm phần tử sau `hsoVe()` phải lấy lại phần tử (DOM vẽ lại). `tr-day` chỉ có hiệu lực ở bộ in app (trDan), không ở Word.

### 03/11/2026 22:30 — TK 3 · PHIÊN
- Đã làm: **3.461** — mới `js/mau/0hsn.js` (`HSN`: bảng chọn món nợ của tổ, nhóm QH / khoanh / KHĐ / lãi tồn > 3·6·12 tháng / ⭐ cần quan tâm) + `js/mau/bblv.js` (**Biên bản làm việc**, mỗi hộ 1 biên bản trọn 1 trang, 1 món dạng dòng / nhiều món bảng, đo chiều cao trong khung in thật `hsoTrang`); 06A sửa trình bày (Ông (bà):, Hội không trùng, tại = địa chỉ, ngày / đồng liền), khai báo đủ 39 ô, in nhiều phiếu, 📄 06A từ KTGS tích sẵn món. Luật **QT-C-23** lãi tồn cao (sổ luật 1.11, 🔧 giao ban chưa áp — hộp thư cho TK 1). Mẫu trắng `tests/mau_goc/bblv.doc` (anh cho phép).
- Phép thử: mới `t366`; t163 / t170 / t204 (14 chip); t181 thêm 06a, bblv nhóm DUNG; hồi quy đủ `tat 3` 246/246.
- Đang dở: không.
- Chờ anh: thử máy thật BBLV + 06A (bảng thử 3.461); các việc chờ cũ (Word giống bản in, 5 mẫu chưa nền ô).
- Lưu ý / bẫy: in nhiều bản → bộ in chèn **trang trắng** giữa các bản (in 2 mặt) — không phải tràn trang. `bblvCao` ghi đồng bộ vào iframe ẩn `about:blank` (dùng `hsoTrang`), khung đo dùng chung giữa các lần. Ô giữa dòng kiểu cột của 06A (thực tế, chức vụ, số tiền đúng / sai) giữ bề rộng chấm (QUY_CHUAN 9.7).

### 03/11/2026 20:15 — TK 3 · PHIÊN
- Đã làm: **3.460** 10A về khuôn chung `HST` (js/mau/0hst.js) như 10B / 10C — `HST.ds`, `HST.bang` (cột In, mặc định tích hết, dòng tổng dưới bảng), `HST.tl / so / bq / tlHTML`, `HST.capAp`, `HST.hoi`; bỏ bản riêng `hso10aTl / So / TlDat`, `TL10A`, `dvAp`, `hso10aHoi`, bảng `h10a.*`. Tỷ lệ cũ `tl10a / tl10aBq` chuyển 1 lần sang `tlHop['10a']` (cờ `tl10aHST`). Giữ riêng: phê duyệt UBND, khóa trang, Thành lập / Kiện toàn, tách ô 3.449.
- Phép thử: t179 45/45 (chuẩn khóa 10A không đổi), t181 49/49, t358, t364 (+ ý chuyển tỷ lệ cũ), t365, t163, t363 đạt; hồi quy `doi 3` đạt, đã chốt 245.
- Đang dở: không. PR chờ anh "gộp".
- Bước tiếp: còn "Chờ anh" như mục NHẬN VAI (thử máy thật 10A/10B/10C · Word giống bản in mẫu nền ô · 5 mẫu chưa nền ô).
- Lưu ý: nút trong bảng 10A nay là `hst.tich` / `hst.bo0` (data-c="in"), tỷ lệ `hstl.cong` / `hstl.go` (data-mk="10a", data-k du | bq); `hso10aDs` / `hso10aThamDu` / `hso10aBq` / `hso10aTlHTML` còn là tên gọi mỏng sang HST cho chỗ gọi cũ.

### 03/11/2026 — TK 3 · NHẬN VAI (anh: "bàn giao từ TK 2, em làm app chính")
- Đã đọc: `AGENTS.md` → `docs/TRANG_THAI_CHUNG.md` → mục BÀN GIAO 09:40 + PHIÊN 17:00 của TK 2. Trạng thái nhận: `main` = **3.459**, không code dở, hồi quy 245 phép đã chốt.
- Nhận nguyên danh sách "Chờ anh" của TK 2 (thử máy thật 10A/10B/10C · Word giống bản in mẫu nền ô · 10A về `HST` · 5 mẫu chưa nền ô · phối hợp App ↔ Giao ban tạm dừng). **Bỏ hẳn việc "Scan 1 dòng không nhận CCCD"** (anh 03/11: "việc này bỏ qua đi, không ghi nhớ") — không theo dõi nữa.
- Vai **App phụ** (`dt.html`, Văn bản + Scan) TK 3 kiêm luôn đến khi anh giao lại. Hộp thư: G3 (`css/dt-may-vbsc.css`) TK 3 xác nhận; `dt.html` "chỉ nạp kỳ gần nhất" còn mở — rà khi anh giao.
- Bước tiếp: chờ anh giao việc; mỗi bản theo `CLAUDE.md` (bump · kiem · hồi quy `doi` / `tat` · bando · nhật ký vai).
- Lưu ý / bẫy: giữ đủ mục "Lưu ý / bẫy" của TK 2 bên dưới.

### 03/11/2026 17:00 — TK 2 · PHIÊN (bổ sung sau bàn giao)
- Đã làm: **3.459** (PR #482) 10A — địa chỉ phê duyệt UBND 3 ô `ubAp` / `ubXa` / `ubTinh`; nút "Phê duyệt UBND — Tên Tổ trưởng, Tổ phó, ngày" (`hso10aUbDat`, không đụng địa chỉ); III để chấm thẳng cột tab (`chamMM`); Trưởng ấp / Thư ký để chấm kín dòng (`chamDay`); tiền tiết kiệm dấu ngăn nhóm số; ô `kyTK`, tên dưới chữ ký theo dòng trên.
- Trạng thái: `main` = **3.459**; mục BÀN GIAO 09:40 bên dưới vẫn đúng (đọc "3.458" là 3.459).
- Lưu ý: `hoiquy2` mục "scan thẻ 2 mặt" thỉnh thoảng trượt do chờ lưu ảnh — chạy lại riêng 1 lần để xác nhận.

### 03/11/2026 09:40 — TK 2 · BÀN GIAO (anh chuyển vai App chính sang TK 3)
- **Trạng thái:** `main` = **3.458** (PR #476–#480 đã gộp). Hồi quy: 245 phép đã chốt, đạt hết (`tests/hoiquy_moc.json`). `python3 tests/kiem.py` sạch, trong mốc (dòng > 400 ký tự = 163, onclick 1265).
- **Đã làm phiên này (02–03/11):**
  - 3.451 Thông báo KH dư nợ (giãn tiêu đề, gọn số TB) · 3.452 **10B** theo quy chuẩn 10A + phần chung mới `js/mau/0hst.js` (`HST`) + ô chọn nhiều (js/31 `nhieu:1`) · 3.453 **10C** (Cho ra / Kết nạp loại trừ nhau, kết nạp từ tổ khác **cùng ấp**, `chuyen10c`, ＋ / − số dòng bảng).
  - 3.454 **10A khóa trang** bản in: trang 3 bắt đầu "b) Tổ phó", trang 4 "III." (lớp `tr-sang-in` — Word bỏ qua); phần đầu dư dòng → bớt hàng khung tổ viên (`hso10aDong`, mốc `HSO_10A_DAU` = 15 ở js/25), khung để chấm → thu chiều cao hàng.
  - 3.455 **Khai báo riêng thống nhất mọi mẫu nền ô** (16 mẫu): dòng dùng chung `omO1Phan` / `omDsDong` (vạch màu nguồn `.om-ds-*`), hộp ⚙ Khai báo riêng (nút cạnh ⚙ Khai báo đơn vị; tóm tắt `omDemNguon`, cỡ chữ, ↺ `omMDChu`), 🖼 trực quan liên kết 2 chiều (`omKBChiTiet`, `omKBDanh`), bấm chữ bản xem trước (`omXemGan` / `omXemBam`). Cột trái mẫu nền ô chỉ còn Chọn nhanh (mẫu in kèm có nút ⚙ riêng).
  - 3.456 **10A** số tham dự = tổ viên × tỷ lệ (mặc định 100%, − / +, > 1/2), IV tán thành / tham dự (> 2/3, QĐ 70), III gõ / chọn tên trong tổ (`goiY`), UBND theo III, phê duyệt cả phần ✍ / 🤖 (`hso10aUbNut`); khung chung: `tuUi`, `goiY` trong `omO1Phan`.
  - 3.457 **10B, 10C** số tham dự / biểu quyết như 10A — phần chung `HST.tl / so / thamDu / bq / tlHTML / tlDat / nhanhThem`, tỷ lệ nhớ `hsoLuu().tlHop[mẫu]`.
  - 3.458 **10A** Kiện toàn → phê duyệt "được kiện toàn", ô `ubVv` (Theo Về việc · Luôn "thành lập").
- **Đang dở:** không có code dở. Nhánh làm việc `claude/html-app-review-ck346k` đã gộp hết vào `main`.
- **Chờ anh:**
  1. Thử máy thật 10A / 10B / 10C (bảng thử 3.452–3.458 ở `docs/BAN_GIAO_VIEC_CON_LAI.md`).
  2. **Word giống bản in** cho mẫu nền ô — `hsoDocx` (js/25b) chỉ đọc lớp (c / j / thut / s14…), **bỏ qua style trong dòng** (canh đều, thụt 12,7, cỡ 14, line-height) → Word 10A canh trái, chữ 13; vì vậy khóa trang 10A chưa áp Word. Việc lớn (đụng phần chung xuất Word) — chờ anh duyệt.
  3. **Đưa 10A về `HST`** (dùng chung với 10B / 10C; 10A còn bản riêng `hso10aDs`, `hso10aBang`, `hso10aTl*`, tab / dvA…) — anh đã đồng ý "chuẩn cho 3 mẫu", chờ lúc gom góp ý.
  4. Scan: 1 dòng không nhận CCCD (người nào / thêm bước quét lại QR?).
  5. 5 mẫu chưa nền ô (01/BG, 02/BG, Sổ hộ vay, 06/TD, Phê duyệt NH) chưa có khai báo trực quan — làm dần khi anh giao.
  6. Phối hợp App ↔ Giao ban (GB-5, APP-1, kỳ đối chiếu T10) **vẫn tạm dừng** theo anh 02/11.
- **Cách làm / phép thử:** quy trình mỗi bản như `CLAUDE.md` (spec `tools/bump.py` có `thu`, `bo` khi bỏ / thay; `tests/bando.py`; dòng `docs/PHOI_HOP_TK2_TK3.md`). Phép thử mẫu Hồ sơ Tổ: `t358` (10A), `t361` (10B), `t362` (10C), `t363` (khai báo riêng / trực quan), `t364` (10A tham dự, III, IV, phê duyệt), `t365` (10B / 10C tham dự); chuẩn in `t179` (đổi bố cục anh duyệt → `node tests/chuan_tao.js <tên>`); `t181` nhóm DUNG chỉ giữ số trang. Đụng js/31 / js/25c / css → hồi quy `tat 3`, còn lại `doi 3`.
- **Lưu ý / bẫy:**
  - `hoiquy.sh` dựng worktree theo HEAD → **commit trước khi chạy**; `pgrep / pkill -f <tên>` khớp luôn shell gọi (đừng kill theo tên).
  - Loại ô `tukb` md `tu` bị `omDangKy` đổi thành `kb` — ô tự tính cần nút riêng dùng `l:'tu'`.
  - Ô 1 giá trị cần ⌨ gõ đè (và đọc giá trị gõ trong `lap`) phải có trong `DON` của mẫu.
  - Script chụp màn hình chạy từ thư mục repo sẽ ghi PNG vào repo — chạy ở scratchpad.
  - 10A mốc `HSO_10A_DAU` ước theo `omRong` (chuỗi chấm tính 85%) — đổi chữ phần đầu trang 1 thì chạy lại 4 trường hợp tên dài trong `t358`.

### 02/11/2026 17:50 — TK 2 · PHIÊN
- Đã làm: 3.443–3.450 Mẫu 10A (khung 100 tổ viên 3 cột, 4 trang, chữ 14, VB 4336 Thành lập / Kiện toàn, xã–ấp theo địa bàn, họ tên ⇥ chức vụ, tách ô tự động / ghi tay, nút ⚙ Khai báo riêng + Nhập liệu riêng mẫu, bảng hộ vay của tổ có TT / TP theo Mã KH); ô chọn chung `l:'chon'` (js/31); 3.445 Scan bổ sung ấp bản tổ trưởng; 3.448 cây lọc tên xã theo File Tổ trưởng; 3.451 Thông báo KH dư nợ giãn tiêu đề. Hồi quy đủ 240/240 (3.449). Quy chuẩn mẫu ghi `QUY_CHUAN_KIEN_TRUC.md` 9.8.
- Đang dở: không.
- Bước tiếp: anh thử 10A trên máy thật, góp ý tiếp; các mẫu Hồ sơ Tổ khác (10B, 10C…) làm lại theo quy chuẩn 9.8 khi anh giao.
- Chờ ai: anh — **phối hợp App ↔ Giao ban tạm dừng** (anh 02/11: việc khác quan trọng hơn): GB-5, APP-1, kỳ đối chiếu tháng 10 chờ anh mở lại; GB-4 anh chạy bản vá khi làm văn bản giao ban; dòng CCCD không nhận ở Scan chờ anh cho biết người đó.
- Lưu ý / bẫy: `hoiquy.sh` lấy worktree theo HEAD — commit trước khi chạy; `pgrep -f <tên>` cũng khớp chính lệnh shell (đừng kill theo tên). 10A chữ liền → `t181` chỉ giữ số trang (nhóm DUNG).

### 01/11/2026 — TK 2 · PHIÊN (3.430)
- Đã làm: Mẫu 06A/TD (727) vào kho mẫu — tab Hồ sơ vay, mỗi món 1 phiếu, lãi = lãi tồn tất cả (TH + QH); nút 📄 06A ở KTGS Mẫu 06 (chọn đến tổ); `hso06aMo` để chỗ khác gọi. Biên bản tự soạn (nháp 1) bỏ — anh chọn dùng 06A chuẩn 727.
- Đang dở: không.
- Bước tiếp: nút 06A ở danh sách 3 tháng KHĐ sau khi chốt K5; gộp PR #449 của TK 1 (đổi tên kỹ thuật) khi anh nhắn.
- Chờ ai: anh (cột "Lãi DT chưa đến hạn" có tính vào nợ lãi 06A không — đang để TH + QH; thử 06A trên máy).
- Lưu ý / bẫy: thêm mẫu vào HSO_MAU.hsv → sửa đếm chip ở t163, t170, t204; `pkill -f wt<tên>` giết luôn shell gọi.

### 01/11/2026 — TK 2 · PHIÊN (3.429)
- Đã làm: K4 / QT-C-15 — Mẫu 06 sau giải ngân chip Tất cả (mặc định) / Lần 1; 3 bàn giao cũ → `docs/luu_tru/`; hồi quy đủ 227/227, chốt lại mốc thước đo (`tests/do_moc.json`); K9 ghi sổ luật.
- Đang dở: nháp biên bản làm việc với khách hàng (người lập CBTD / cán bộ Hội) — anh đang duyệt chữ, chưa đưa vào repo.
- Bước tiếp: anh duyệt chữ → đưa mẫu vào app (tự điền khoản vay từ Mẫu 31) sau kỳ đối chiếu 02/11; TB kết luận thêm nhiệm vụ tháng sau (số món Lần 1 từng Hội).
- Chờ ai: anh (duyệt biên bản, số hiệu VB gia hạn nợ; so Gia Lộc 2); TK 1 (trường hợp mẫu C15, C19).
- Lưu ý / bẫy: luật chống rác anh duyệt — không thêm chức năng mới đến hết 02/11; 3–4 bản có 1 bản dọn.

### 01/11/2026 — TK 2 · PHIÊN (bàn giao đổi tên cho TK 1)
- Đã làm: gộp 3.428 (PR #445 — bỏ tên Tèo, bảng vai, nhật ký vai); ghi anh chốt Gemini tham gia khi cần (C7 ✓); dòng BÀN GIAO cho TK 1 ở `PHOI_HOP_CHUNG.md` mục 14 (anh báo TK 1 đọc).
- Đang dở: không.
- Bước tiếp: chờ TK 1 báo đổi tên `teo_ca.json` / `thu_teo.py` → sửa `t328` cùng lúc; kỳ đối chiếu 02/11.
- Chờ ai: TK 1 (đổi link raw, NHẬN VAI trong `GIAO_BAN.md`); anh (K4, K5, K9; so Gia Lộc 2).
- Lưu ý / bẫy: file tên cũ `TEO_*.md` chỉ còn dòng trỏ — xóa khoảng 01/12 khi TK 1 đã đổi link.

### 01/11/2026 — TK 2 · PHIÊN (mục đầu tiên — tóm 3.409 → 3.427)
- Đã làm: dọn rác theo dõi tổ (3.410); tách file lớn (3.411); tăng tốc (3.412–3.413, 3.422 mở lại app không dựng kỳ 2 lần); scan CCCD tổ trưởng + tổ trưởng cũ + màn 👑 (3.415–3.416.1); thẻ tổ gọn (3.416.2–5); dọn 289 luật CSS, chụp ảnh so giao diện, Ctrl+K, chạy không mạng (3.417–3.421); file đối chiếu sửa 3 lệch TK 1 báo (3.423); QT-C-21 + 📐 bộ số đối chiếu (3.424); nháp Nội dung họp mẫu 08 (3.425); nháp TB kết luận 08/GDX (3.426); 🔎 so file giao ban tự phân loại lệch, bảng trạng thái chung, luật chốt phải có phép thử (3.427); bỏ tên Tèo, bảng vai, nhật ký vai (3.428).
- Đang dở: không.
- Bước tiếp: kỳ đối chiếu 02/11 (anh nạp file đủ tháng → 📤 xuất DOI_CHIEU_APP, 🔎 so file giao ban); lịch kỳ ở tab Hôm nay (ý 4, sau 02/11); Phụ lục Nội dung họp; báo cáo BĐD (sau cùng).
- Chờ ai: anh so 📐 / 📝 / 📄 với bộ ví dụ Gia Lộc 2 (Drive `C2_DAP_AN_GiaLoc2.csv`, `A1`, `B1`); TK 1 trả lời điểm chính / phụ, đổi tên teo_ca / thu_teo; anh chốt K4, K5, K9.
- Lưu ý / bẫy: `kyLui(kỳ, n)` là CỘNG n tháng; đọc kho qua `KHO.nap` (kiem.py chặn `toNap` ngoài lõi); dòng > 400 ký tự bị đếm mốc; gộp PR bằng sha 40 ký tự rồi `git checkout -B <nhánh> origin/main`; PR của TK 1 có thể đẩy thêm commit trước khi gộp — lấy sha mới.
