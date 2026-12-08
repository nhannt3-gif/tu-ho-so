# VIỆC CHUNG — bảng chia việc TK 1 (Kho) · TK 2 (App) — **chốt 28/11/2026**

> Anh 28/11:
> - *"tối ưu phát triển app và kho dữ liệu chung, giao ban sẽ làm sau"*;
> - *"Em cứ chia đều 2 TK và báo anh khi yêu cầu 2 bên cùng làm"*;
> - *"Tối ưu app, dọn rác, kiểm logic"*;
> - *"Khi nào 2 bên chia xong báo anh và cùng làm 1 lần"*.
>
> Bảng này theo dòng hộp thư TK 2 "CHIA VIỆC CHỐT" ngày 28/11, cộng thêm việc tối ưu / dọn rác / kiểm logic ở `TOI_UU_2811.md`.
> Mỗi việc có **1 chủ**. Chủ việc tự sửa ô trạng thái. Theo dõi việc ở bảng này, không dò hộp thư.

## 1. Vai và file mỗi bên giữ (Giao ban hoãn)

> **Vai TK 1 từ 05/12 (anh: "TK 1 đóng vai trò tư vấn, kiểm tra, đánh giá")**: TK 2 làm, TK 1 góp ý kế hoạch + soát bản xong + đánh giá; TK 1 không sửa `js/` / `css/`.
> **Đổi vai 03/12 (anh: "nếu là bên app để TK 2 làm, TK 1 chỉ đọc và lo đọc dữ liệu và dựng các báo cáo bên giao ban")**: **TK 2 giữ toàn bộ `js/` + `css/`** (kể cả kho, nạp, lưu, đồng bộ, tốc độ — các file ghi tên TK 1 ở bảng dưới chuyển sang TK 2). **TK 1 chỉ đọc** repo / kho / gói số liệu và làm **script + báo cáo giao ban** (K9–K12). Việc K mang tính app (K2, K3 xuất gói, K4, K5, K6, K8) chuyển TK 2 — bảng mục 2 ghi theo. Bảng dưới giữ để tra lịch sử.


| Vai | Ai | File giữ (chủ sửa) |
|---|---|---|
| **Kho dữ liệu chung**: nạp, kiểm, lưu, đồng bộ, tốc độ nạp, dọn rác, kiểm logic | **TK 1** | `js/22k-nap-kt`, `29-kho`, `32-kho-luu`, `36-dong-bo-khoi`, `73-kho-chuan`, `93-moc-vang`, `94-may-that`, `95-clt02`, `99h-tu-quet`, phần nạp của `22-so-lieu`; `docs/COT_FILE_MAU.md`, `TU_DIEN_TRUONG.md`; `tests/taogia.py` + phép thử mới của TK 1 |
| **App chính**: nghiệp vụ, báo cáo, màn hình, khung xem / in | **TK 2** | Mọi file `js/` còn lại + `css/app.css` |
| Giao ban | hoãn | Giữ nguyên Drive / sổ luật |

**Việc 2 bên cùng làm (báo anh trước khi bắt đầu):**
- đổi cửa kho (`js/29-kho.js`) mà màn App đang gọi;
- khuôn gói số liệu B1 nếu App cần đọc lại;
- lên số bản: fetch main ngay trước khi gộp, lấy số kế tiếp, không mở 2 PR đổi số bản cùng lúc.

Đụng file của bên kia: ghi 1 dòng hộp thư trước, không sửa ngầm.

## 2. Bảng việc

| Mã | Việc | Chủ | Chờ | Trạng thái |
|---|---|---|---|---|
| **K1** (V3 + T2) | **Đọc Excel ở luồng nền** (Web Worker) + thanh tiến độ. Hiện 11 s / bộ 25k món, mục tiêu ≤ 5 s và không đứng màn | TK 1 | — | **3.578 xong** — đọc song song 2 file: 11,3 → 6,1 s. App đã có luồng nền; phần còn lại là thư viện SheetJS 0.18.5 (bản mới không có trên CDN đã duyệt) |
| **K2** (V4) | Liên kết khóa KH · món · tổ · điểm giữa các file trong kho; báo dòng mồ côi ở Nạp & KT | **TK 2** (đổi 03/12) | anh | **ĐÓNG 05/12** (anh "code và gộp các việc chưa xong") — Nạp & KT đã kiểm NQH / khoanh / KHĐ ↔ Mẫu 31 theo KU, tổ ↔ danh sách tổ trưởng; khách chỉ có TK 105 không trong Mẫu 31 là bình thường (khách chỉ gửi) |
| **K3** (B1 / V5) | Gói số liệu kỳ `GOI_SO_LIEU_<ngày>.json.gz` theo `KHUON_SO_LIEU_CHUNG.md` (app xuất — TK 1 đọc) | **TK 2** (đổi 03/12) | — | mở — **01/12 anh: gói phải có KQGD + CLT02 tháng / định kỳ** (giao ban làm báo cáo từ kho; hộp thư 01/12) · **04/12 anh: "KQGD và CLT sau này phải ghi chung vào ma trận số liệu, cuối mỗi tháng sẽ chốt 1 ma trận số liệu đầy đủ như Mẫu 31 dạng dễ đọc, app có thể truy vấn dễ dàng tất cả số liệu"** → K3 = **ma trận số liệu chốt tháng** — anh: "ma trận này là KH đã có từ trước" = **🧮 Ma trận món chuẩn** (`docs/TU_DIEN_TRUONG.md`, anh 22/11, js/98 MCH: thêm nguồn = thêm 1 dòng `MCH.TRUONG`, đã có CLT02 T/ĐK, còn KQGD) + **ảnh chụp kỳ** của kho chuẩn (`KIEN_TRUC_3_LOP.md` mục 3.1) · **a ✓ 3.610 (KQGD vào MCH + bảng số liệu) · b1 ✓ 3.612 (chốt tháng, KHO.maTran)** · **b2 ✓ 3.614–3.615** (Excel `Số liệu/<tháng>/MA_TRAN_<ngày cuối tháng>.xlsx`, giao ban K3 / K11 đọc) · **b3 BỎ (anh 05/12 "ok tiếp")** — rà code: Diễn biến cần file Nợ QH / Nợ khoanh + luật KHĐ, Báo cáo chuẩn cần cây tổ đủ (ma trận không thay được, đổi nguồn = trái luật); Ô nợ đến hạn chỉ cần tháng trước (đã dựng sẵn) → lợi ích ~0; máy thật thấy chậm ở màn nào thì đo rồi mới sửa |
| **K4** | QT-C-09: phép thử chung C09-1 đo ở 📤 file đối chiếu | **TK 2** (đổi 03/12) | — | **XONG 05/12** — t328: C09-1 đo ở 📤 file đối chiếu (File Tổ trưởng khác ngày Mẫu 31 → báo "Chưa lập file đối chiếu", không tải file); hết "chờ chốt", t328 40/41 (còn C21-1 chờ — màn Biến động tổ đã gỡ). Hộp thư TK 1 05/12 |
| **K5** (T4) | **Kiểm logic**: bổ sung bộ giả (lãi suất, file hạn, PDF KQGD) cho 8 báo cáo đang ra rỗng; phép thử "khớp tổng" dư nợ / QH / khoanh / KHĐ ở mọi báo cáo = TONG bộ giả. Lỗi tìm ra → hộp thư, TK 2 sửa | **TK 2** (đổi 03/12) | — | **XONG 05/12** — phần 1 (28/11) t425 20/20; **phần 2** `tests/t433.js` 6/6: cgn, m105, tk0, noxh, pkto — bổ sung dữ liệu giả trong trình duyệt, đáp án tính độc lập, **không thấy lệch**; kn_hh, dh_kq đã kiểm đúng số ở t420, kqgd31 ở t418. Ghi nhận (chưa sửa, báo anh): tk0 — sổ 105 ở dòng tổ khác chỉ nhận số sổ 10 số; số TK hệ thống 13–14 số ở tổ khác → app xếp ② "chưa gán" thay vì ③ "ở tổ khác" |
| **K6** (T3) | **Dọn rác**: tài liệu cũ sang `docs/luu_tru/`; cắt `BAN_GIAO_VIEC_CON_LAI.md` (580 KB); hộp thư (V11); rà phép thử trùng / phép thử của chức năng đã gỡ; 6 hàm chỉ phép thử gọi (hàm ở file TK 2 thì báo TK 2) | **TK 2** (đổi 03/12) | — | phần 1 xong 29/11 · **phần 2 rà 05/12** (`tests/README.md` mục "Rà phép thử 05/12"): 313 phép, không thấy phép của chức năng đã gỡ (các chỗ nhắc "đã gỡ" đã sửa theo); 7 cặp giống nhau đều là 2 bản nối tiếp của cùng chức năng — **đề xuất giữ hết**, chờ anh duyệt |
| **K7** | Soát số thật các ô Sao kê 3.570–3.575 trên Drive (chỉ số đếm) + số chỉ tiêu Gò Dầu ở phụ lục CV 180 → hộp thư | TK 1 | — | phần **số chỉ tiêu Gò Dầu (CV 180) hoãn** — anh 01/12 "phần chỉ tiêu K7 sẽ làm sau cùng giao ban"; phần soát số thật ô Sao kê vẫn mở |
| **K8** (V2, V7) | Làm lại đáp án Kiểm mốc nếu đỏ; tìm nguyên nhân lỗi lưu iPhone | **TK 2** (đổi 03/12) | V1 | chờ |
| **K9** | **Áp cách tính tổ viên tất nợ còn trong tổ** vào script giao ban (cột `so_tv`, quy mô tổ) theo `docs/TO_VIEN_TAT_NO.md` (anh 02/12 "gửi TK 1 … biết làm"); lệch với app thì báo lại hộp thư | TK 1 | — | **✓ 03/12** — `bang_so_lieu.py` 1.12 (Drive); 30/11: 18.276 = 01/TV, 253/253 tổ |
| **K10** | **So chéo 30/09, 31/10 còn 1 lỗi phía giao ban:** `ngay_het_khoanh` 31/10 để trống 30 món khoanh — lấy từ Sao kê nợ khoanh `NOKHOANH_2026-10-31` (khuôn chung mục 3). Lỗi mã điểm 4 số phía app đã sửa (3.590) | TK 1 | anh xuất lại 📤 file đối chiếu bằng 3.590+ | mở (01/12) |
| **K11** | **KQGD + CLT02 tháng / định kỳ: giao ban đọc số từ kho, bỏ đọc xls** (anh chốt 01/12 — PDF máy xuất, app đọc chính xác; `PHOI_HOP_CHUNG` mục 4). Gắn với K3: gói số liệu kỳ phải có bảng KQGD + CLT02 T / ĐK | TK 1 | K3 | mở (01/12) |
| **K12** | **Điểm GD theo Mẫu 31 (anh 03/12: "lấy Mẫu 31 là chuẩn, các mẫu khác cụ thể dùng đối chiếu")**: script giao ban xác định điểm của tổ = xã + **Ngày GDXA** các món còn dư nợ (Mẫu 31); File Tổ trưởng chỉ lấy tên / mã điểm + đối chiếu, lệch thì báo. Cùng luật với A8 để `ma_diem` hai bên khớp | TK 1 | — | **✓ 03/12** — `bang_so_lieu.py` 1.12, `tong_hop.py` 2.26 (Drive); 30/11: 0 tổ đổi điểm |
| **A1** (T1) | **Sao kê toàn PGD nhanh lại**: hiện `ct` 26,7 s, `b105` 19,5 s, `sdt` 8,4 s, `ddn` 4 s; mục tiêu < 3 s. Khung xem chỉ dựng vài trang đầu, chia trang theo số dòng; Excel / In vẫn đủ | TK 2 | — | ✓ 3.577 (ct 24,9 → 3,6 s · b105 18,1 → 2,8 s · sdt 8,2 → 1,3 s · ddn 4,0 → 2,2 s; còn lại là lập báo cáo) |
| **A2** | Số tháng lãi nhóm A/B/C theo QT-C-23 (lãi suất %/năm) | TK 2 | — | ✓ 3.576 |
| **A3** | Đặt mặc định chỉ tiêu VB 180 | TK 2 | K7 | hoãn — anh 01/12 "phần chỉ tiêu K7 sẽ làm sau cùng giao ban" |
| **A4** | Soát CI + hồi quy, sửa ngay lỗi TK 1 báo (gồm lỗi từ K5) | TK 2 | — | thường trực |
| **A5** | ~~C11 Biến động tổ làm lại đơn giản~~: anh 28/11 *"Phần này em không làm"* (sau khi TK 2 đề xuất khuôn 3 bảng theo QĐ 70 / VB 1047) — **bỏ ở app** | — | — | bỏ |
| **A6** (V10) | CSP, sau K8 | TK 2 | K8 | chờ |
| **A7** | 🗂 Ma trận PDF (anh 01/12 "khôi phục ma trận … nạp sẵn PDF chương trình TW, KQGD làm chuẩn"): KQGD theo điểm × tháng, CLT02 theo xã × tháng, xem PDF / đối chiếu, nạp nhiều file tên máy xuất → tên chuẩn có tên điểm, ⚠ lệch ngày tên / trong file | TK 2 | — | ✓ 3.579–3.583 · loại PDF khác khi anh gửi mẫu |
| **A8** | **Điểm GD theo Mẫu 31 trong app** (cùng luật K12): dựng tổ (js/22g) lấy điểm = xã + Ngày GDXA Mẫu 31; File Tổ trưởng / ⚙ Địa bàn / KQGD chỉ đặt tên + đối chiếu (lệch → danh sách kiểm tra); 🗂 Ma trận PDF + 🗺 Địa bàn lấy điểm từ Mẫu 31. Kiểm file thật 31/10, 30/11 trước: khớp 254/254, 253/253 | TK 2 | — | **✓ 3.593** (anh 03/12 "code và gộp") |
| **A9** | **Ma trận PDF kho riêng** (anh 03/12 "rút ra không gắn chỗ Nạp và KT, coi như 1 chức năng lưu VB PDF" · "lưu trong ma trận PDF, mỗi loại 1 chip"): **A9a KQGD** · A9b CLT02 · A9c 10C mỗi tổ 1 mẫu (**quy tắc tên + anh chốt 05/12 ở `DANH_GIA_0512.md` mục 7**: nạp bản sao qua app vào Ma trận PDF, 2 bên chạy song song, ổn mới bỏ bên giao ban · TK 2 lập KH → anh duyệt · TK 1 tư vấn / kiểm tra) | TK 2 | anh (10C) | **A9a ✓ 3.596 · A9b ✓ 3.607** · tab 3.605 · A9c chờ quy tắc tên 10C · **A9c ✓ 3.618** (10C từng tổ, bản sao, khóa mã tổ — js/99ib; chạy song song DS giao ban) |
| **A10** | **Nạp & KT gọn lại** (anh 03/12 "hiện đang hơi rối · lên KH trước, lọc bỏ các chức năng không cần thiết") | TK 2 | — | **✓ 3.599–3.602** (A10a gập nhóm · A10b ô gọn · A10c kiểm tra gọn · A10d thanh + ⋯) |
| **A11** | **Mở app hết đơ** (chỉ dựng sẵn kỳ đang dùng + tháng trước; B: lưu bộ đã dựng) | TK 2 | — | **✓ 3.598** (anh 04/12 "code và gộp"; bước B lưu bộ đã dựng: chưa) |
| — | ~~C1 giao việc tự chấm~~: anh 28/11 *"Để bên giao ban"*, **hoãn ở app** | — | Giao ban mở lại | hoãn |
| **A12–A16** | Đề xuất sau đánh giá 05/12 (bản đồ kho vào QUY_CHUAN 15 · giảm bộ nhớ ma trận chốt · nhịp 1–2 bản / ngày · tạm dừng tính năng mới · dọn hộp thư tuần) — `DANH_GIA_0512.md` mục 6 | TK 2 | anh duyệt | **A12 + A13 ✓ 3.617** (anh 05/12 "code vấn đề kho em tối ưu"); A15 không cần (anh: thử máy thật khi dùng tới); A14, A16 theo nhịp |
| **T1–T8** | Kỹ thuật mới (`KY_THUAT_MOI_0512.md` mục 4–5) | TK 2 (T1, T3, T5) · TK 1 (T2) | anh | T2 ✓ (t435) · **T1 chờ anh duyệt + mở host cdn.sheetjs.com** · T3 sau T1 · T5 dần · T4 / T6 / T8 bỏ · T7 khi cần |
| **V1** | Anh thử máy thật: danh sách gộp 15 mục ở `DANH_GIA_0512.md` mục 5 (gồm Kiểm mốc, lãi suất A/B/C, khớp điểm KQGD, quyền đọc Drive tự quét, lưu iPhone) | anh | — | **đổi 05/12** — anh: "việc thử máy thật anh sẽ sắp xếp dùng tới, còn anh chưa thử tạm coi là ổn, nếu có sai anh sẽ báo khi dùng tới chức năng đó" → không chặn bản mới chờ thử; mục chưa thử = tạm ổn, lỗi anh báo khi dùng → TK 2 sửa trước việc mới |

## 2b. KẾ HOẠCH PHÂN CÔNG TỪ 06/12 (anh 05/12 "bàn giao và lên KH phân công làm") — app 3.619
> Vai: **TK 2 = làm App** (giữ toàn bộ `js/` + `css/`) · **TK 1 = tư vấn, kiểm tra, đánh giá + đọc số / báo cáo giao ban** (không sửa `js/` / `css/`; được viết phép thử `tests/` + tài liệu) · Anh = duyệt, dùng thật, báo lỗi.

| Thứ tự | Việc | Ai làm | Ai kiểm | Điều kiện / cần anh |
|---|---|---|---|---|
| 1 | **Lỗi anh báo khi dùng** (V1 — anh 05/12 "chưa thử tạm coi là ổn, có sai anh báo") | TK 2 | TK 1 | luôn đứng trước việc mới |
| 2 | **Kiểm 10C 3.618–3.619**: đếm theo mã tổ thư mục `Mau 10C cu / moi` bên giao ban ↔ danh sách kiểm tra 10C ↔ app (chỉ số đếm vào repo) | **TK 1** | — | anh mở app xem ô 10C, báo số "đã có / thiếu" để TK 1 so |
| 2c | **Đồng bộ Drive 2 máy — làm 1 lần TOÀN BỘ** (anh 05/12 "góp lên toàn bộ cho TK 2 làm 1 lần" — `DONG_BO_CHUAN_0512.md` mục 5–6): sổ gốc + nhật ký thay đổi, thứ tự theo giờ Drive xác nhận, máy mở sau đồng bộ xong mới đẩy — áp cho số liệu · Ma trận PDF · khối · cài đặt; + Đ1 Đ2 Đ4 Đ5 Đ6 Đ7 + nhật ký đồng bộ; có công tắc quay về đường cũ | **TK 2** | TK 1: `tests/dongbo_2may.js` + 4 kịch bản thêm + Drive giả 3 máy + hồi quy đủ | mặc định: vẫn lưu trong máy khi chưa đồng bộ xong · MTT (b) — anh đổi được | **✓ TK 2 xong 3.625–3.628 (06/12, anh "code và gộp")** — chờ TK 1 kiểm Drive giả 3 máy + anh thử máy thật; mặc định: vẫn lưu trong máy khi chưa đồng bộ xong · MTT (b) 
| 3 | **T1** nâng SheetJS 0.20.3, chép vào repo (`KY_THUAT_MOI_0512.md` mục 4: **sửa `slSuaRef` cho `dense` mới**) | **TK 2** (KH ngắn → anh duyệt) | TK 1: số dòng từng bảng trước / sau, hồi quy đủ | máy TK 1 bị chặn `cdn.sheetjs.com` — nếu máy TK 2 cũng chặn, anh cho phép host này 1 lần |
| 4 | **K3** gói số liệu kỳ (có KQGD + CLT02) | TK 2 | TK 1 (đọc thử từ phía giao ban) | đang mở |
| 5 | **T3** Drive Changes cho tự quét / đồng bộ | TK 2 | TK 1 | **✓ 3.635 (08/12, anh "code tiếp") — lượt quét mỗi phút của đồng bộ; tự quét hộp đến (js/99h) chưa dùng** |
| 6 | **T5** chia nhỏ việc dài (`scheduler.yield`) | TK 2 | — | làm dần khi sửa tới khối |
| 7 | **Đánh giá định kỳ** mỗi 3–4 bản: đo tốc độ / bộ nhớ (**có ép dọn rác**), soát luật kho L1–L3, ghi `DANH_GIA_<ngày>.md` | **TK 1** | — | — |
| 8 | Giao ban: K9 tổ viên tất nợ · K10 ngày hết khoanh · K11 KQGD / CLT02 từ kho · K12 điểm theo Mẫu 31 | **TK 1** | — | khi anh mở lại phần giao ban |
| — | **Ý phát triển KQGD (TK 1 đề xuất 05/12 — anh: "ghi nhận, khi cần sẽ làm", CHƯA làm):** P1 danh sách tổ lãi tồn tăng qua các phiên trong tháng · P2 cảnh báo tổ tiền gửi TK giảm 2 phiên liên tiếp (đối chiếu xếp loại CLT02) · P3 dấu đỏ thẻ tổ khi dư nợ KQGD phiên cuối lệch Mẫu 31 cùng kỳ. Dùng số KQGD từng phiên đã có (SOPDF js/99j), không nạp thêm | TK 2 | TK 1 | **chờ anh gọi** |
| — | T6 AI trong máy · T7 ô hỏi số liệu | — | — | **anh:** cấu hình máy (RAM, card đồ họa) · khi cần tra cứu |
| — | Câu TK 2 đang hỏi: K6 giữ hết? · `tk0` ② hay ③ | — | — | **anh** |

**Luật phối hợp (bổ sung, từ bẫy thật 05/12):**
- **Số phép thử:** ngay trước khi tạo `tests/tNNN.js` phải `git fetch` main và lấy số kế tiếp; đã 2 lần trùng (t424, t434). Phép thử TK 1 ghi rõ đầu file "TK 1".
- **Đổi mẫu in đã khóa** (anh duyệt): ghi lại chuẩn **cả hai** — `node tests/chuan_tao.js <tên>` (t179, chữ) và `node tests/t435.js --ghi <tên>` (bố cục).
- TK 1 kiểm xong mỗi việc → 1 dòng hộp thư (đạt / lệch, số đếm); lệch thì TK 2 sửa trước việc mới.

## 3. Nhịp làm việc
- Mỗi phiên chỉ đọc: `TRANG_THAI_CHUNG.md` + bảng này + mục đầu nhật ký vai.
- Mỗi bản gộp liền khi phép thử khối đạt (anh 28/11). Bản kế chỉ bắt đầu khi 5 kiểm tra GitHub của bản trước đã xanh.
- Việc đụng khuôn xem / in chung (A1) hoặc lưu / đồng bộ (K1–K3) phải chạy hồi quy đủ (`tat`).
- Số đo trước / sau mỗi việc tối ưu ghi vào `TOI_UU_2811.md`.
