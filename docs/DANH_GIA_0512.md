# ĐÁNH GIÁ TỔNG THỂ APP 3.616 SO VỚI ĐỊNH HƯỚNG — 05/12/2026 (phiên TK chính) · bàn giao TK 2

> Anh 05/12: *"Mấy hôm nay anh đổi thêm cấu trúc hơi nhiều, em đánh giá tổng thể app so định hướng"* → *"Em cứ đánh giá thêm và ghi bàn giao cho TK 2 phối hợp"*.
> Phạm vi: bản 3.578 → 3.616 (29/11–05/12, 38 bản). **Chỉ đánh giá, không sửa code.** Các mục "đề xuất" chờ anh duyệt rồi TK 2 mới làm.
> Căn cứ định hướng: `KIEN_TRUC_3_LOP.md` (Q3 Mẫu 31 / hồ sơ chi tiết là nguồn chính · Q5 một kho chung, tab chỉ tra cứu) · `QUY_CHUAN_KIEN_TRUC.md` mục 13 (gói mới 1 không gian tên, cắm rút), 15 (kho chuẩn) · nguyên tắc 14/11 (App = số cứng, Giao ban linh hoạt, cùng nguồn) · `DANH_GIA_CHUYEN_GIA_1511.md` (N1 thử máy thật, N2 ra bản nhanh hơn thử, D3 nhịp 1–2 bản / ngày).
> Số đo: máy chủ đám mây, Chromium không giao diện, dữ liệu GIẢ `tests/gia31` (25.057 món). So tỉ lệ, không so tuyệt đối với máy anh. Bộ nhớ là `usedJSHeapSize` lúc đo (chưa ép dọn rác), chỉ để ước lượng.

## 1. Kết luận ngắn
- **Kiến trúc đi đúng hướng, kỷ luật code tốt hơn trước:** Mẫu 31 là chuẩn; mọi chỗ đọc qua cửa `KHO` (kiem.py "đọc thẳng" = 0); gói mới đúng chuẩn; hồi quy đủ chạy đều (311/311).
- **3 rủi ro chính:**
  1. **Chưa thử máy thật.** 38 bản / 6 ngày; 193 mục thử máy thật (77 bản từ 3.540) chưa mục nào ghi Đạt.
  2. **KQGD / CLT02 đổi chỗ lưu 3 lần trong 2 tuần.** Thực tế "1 kho" nay là **3 ngăn** nhưng chưa ghi thành quy chuẩn.
  3. **Ma trận chốt tháng tốn bộ nhớ khi mở** (≈ 270 MB / tháng ở cỡ 25k món, mục 2), trong khi app đã ở mức ≈ 0,6 GB sau khi nạp. **→ ĐÍNH CHÍNH 05/12 tối (mục 8): số này là bộ nhớ tạm chưa dọn; ép dọn rác thì app giữ ≈ 85–105 MB, mở 1 tháng ma trận chỉ +22 MB — không phải rủi ro.**

## 2. Số đo bản 3.616 (bộ giả 25.057 món)
| Bước | 28/11 (3.574–3.578) | 05/12 (3.616) | Nhận xét |
|---|---|---|---|
| Mở app đến sẵn sàng | 0,45 s | 1,0 s | Còn nhanh; tăng do thêm gói (chưa tách đo) |
| Đọc bộ 7 file Excel | 6,1 s | 6,6 s | Như 3.578 |
| Ghi kho sau đọc | 2,4 s | 3,0 s | |
| Dựng bộ kỳ `KHO.nap` | — | 2,2 s | Lần đầu; sau giữ sẵn |
| **Chốt ma trận 1 tháng** (`MTT.chot`) | — | **2,8 s** | Chạy ngầm khi rảnh, chia nhỏ — chấp nhận được |
| Lưu 1 tháng chốt trên máy (IDB `mtt_<tháng>`) | — | **11,5 MB** (+ 1 bản `_truoc`) | 12 tháng ≈ 140 MB, tính cả bản trước ≈ 280 MB |
| Lưu 1 tháng trên Drive (`MT_<tháng>.json.gz`) | — | 0,9 MB | Nhẹ |
| **Bộ nhớ:** sau nạp → sau `KHO.nap` → sau chốt → sau mở 1 tháng ma trận (`MTT.doc`) | — | 529 → 626 → 819 → **1.085 MB** | `MTT.doc` trả bản giải nén ≈ 85 MB dạng chữ / tháng. Mở nhiều tháng cùng lúc thì máy yếu có thể hết bộ nhớ (**suy luận**, chưa thử máy thật) | **(đã đính chính — mục 8)**
| Mở tab Sao kê (đã có bộ) | 1,5 s | 0,05–0,09 s | Tốt (A11 giữ sẵn) |
| Sao kê theo chương trình toàn PGD | 26,7 s | 3,6 s (TK 2 đo 3.577) | Tốt |

**Thước đo code (kiem.py 3.616):**
- JS 4.549 KB (28/11: 4.441, +108 KB / 6 ngày); hàm chung 3.768; biến chung 678; onclick 278; phép thử 312.
- Mọi thước đo trong mốc: đọc thẳng biến kho 0, đọc thẳng bảng gốc 0, mồ côi 0, CSS chết 0.

## 3. So với định hướng

### 3.1 Đúng hướng
| Định hướng | Thực tế |
|---|---|
| Q3 / QT: Mẫu 31 là chuẩn, file khác đối chiếu | 3.563 QH / khoanh / KHĐ từ Mẫu 31 · 3.593 điểm GD theo Mẫu 31 (file Tổ trưởng chỉ đặt tên + đối chiếu) — đã kiểm file thật (số đếm) trước khi làm |
| QUY_CHUAN 15: mọi thứ qua kho | 3.615–3.616: thêm cửa `KHO.daDung / kyDat / pdf / giuTen / dsDaDung / boTinhLai / lamMoiBo`; 7 chỗ cũ đọc thẳng `TO_KS` đã chuyển; kiem.py dò thêm `TO_KS` |
| QUY_CHUAN 13: gói mới 1 không gian tên, cắm rút | `99i MTP`, `99ia KPDF`, `99j SOPDF`, `99k MTT` đều đúng; phần cũ không bị sửa ngầm |
| 14/11: App số cứng, Giao ban cùng nguồn | Giao ban đọc `MA_TRAN_<ngày>.xlsx` app xuất (K3 / K11); 03/12 đổi vai: TK 1 chỉ đọc |
| Tốc độ (N6) | Nạp 11,3 → 6,6 s; Sao kê toàn PGD 26,7 → 3,6 s; mở app chỉ dựng 2 kỳ (A11) |
| Giao diện gọn (anh 03/12) | Nạp & KT gọn 4 bước (A10a–d), không bỏ nút — đúng "chỉ thu gọn" |
| Chất lượng (N4) | Hồi quy đủ 311/311; mốc ghi 16 lần / 6 ngày; 3.606 tự phát hiện 3 phép dừng giữa chừng và sửa bộ lọc |

### 3.2 Lệch hướng / rủi ro
| # | Vấn đề | Căn cứ | Mức |
|---|---|---|---|
| R1 | **Ra bản nhanh hơn thử (N2)** | 38 bản / 6 ngày (≈ 6 / ngày; khuyến nghị 1–2). 193 mục thử máy thật chưa mục nào Đạt; V1 treo từ 15/11. Có thay đổi đụng dữ liệu thật trên Drive chưa ai thử: dời file KQGD sang `Ma trận PDF/` (3.596, `KPDF.chuyen` — đã đọc mã: lỗi từng ô thì để nguyên, file bảng cũ vào Thùng rác Drive, an toàn tương đối); ma trận tự chốt + ghi Drive khi rảnh (3.613–3.614); tự quét hộp đến (3.574) | **Cao** |
| R2 | **KQGD / CLT02 đổi chỗ lưu 3 lần** | vào Nạp & KT (3.549–3.573) → rút ra (3.588) → kho riêng Ma trận PDF + dời file Drive (3.596, 3.607) → bơm số ngược vào bộ kỳ (`KHO.boThem`, 3.607), ma trận món chuẩn (3.610), ma trận chốt (3.612). Chỗ đặt cuối hợp lý, nhưng mỗi lần đổi là 1 lần chuyển dữ liệu thật | Vừa |
| R3 | **"1 kho" thành 3 ngăn, chưa ghi quy chuẩn** | Kho Số liệu (sổ `DANH_MUC_NAP`) · kho Ma trận PDF (`so_ma_tran_pdf.json`) · ma trận chốt tháng (`ma_tran_so.json`) — 3 sổ, 3 luật đồng bộ; QUY_CHUAN 15 vẫn ghi 1 kho | Vừa |
| R4 | **Ma trận chốt là bản sao số liệu** | Mỗi tháng chép toàn bộ món Mẫu 31 + bản trước. TK 2 đã ghi bẫy "không thay được bộ kỳ"; b3 đã bỏ (anh 05/12). Chưa có luật chặn màn hình đọc nhầm ma trận thay bộ kỳ | Vừa |
| R5 | ~~**Bộ nhớ**~~ (đính chính mục 8 — không phải rủi ro) | Mục 2: mở 1 tháng ma trận +270 MB; app ≈ 0,6 GB sau nạp. Excel `MA_TRAN` (3.614) đọc ma trận — nếu sau này xuất nhiều tháng / so nhiều tháng thì dễ quá tải | Vừa (suy luận) |
| R6 | Code tăng | +108 KB / 6 ngày; biến chung +9 (669 → 678); gói mới đúng chuẩn nhưng phần cũ không giảm (N3) | Thấp |
| R7 | Sổ chung phình lại | `PHOI_HOP_CHUNG.md` 42 KB (29/11) → 62 KB; dòng `VIEC_CHUNG.md` dài (một ô > 500 chữ) | Thấp |
| R8 | Việc treo lâu | K8 / A6 CSP chờ V1 (K2 đóng, K4 xong 05/12 — TK 2; quy tắc tên 10C đã có — mục 7) | Thấp |

## 4. Bản đồ kho hiện tại (thực tế 3.616) + đề xuất luật — **chờ anh duyệt rồi ghi vào QUY_CHUAN 15**
| Ngăn | Chứa gì | Ai ghi | Lưu máy / Drive | Cửa đọc |
|---|---|---|---|---|
| **① Kho Số liệu** (gốc) | Mẫu 31 + file TW / chi tiết theo kỳ (Nạp & KT) | Nạp & KT | IDB `sl_*` · Drive `Số liệu/<tháng>/` + sổ `DANH_MUC_NAP` | `KHO.nap / bo / kc*` |
| **② Kho Ma trận PDF** (file phụ) | PDF KQGD, CLT02 (10C sắp vào) + bảng đã đọc | Tủ tài liệu › Ma trận PDF | IDB `kpdf_*` · Drive `Ma trận PDF/<loại>/<năm>/` + `so_ma_tran_pdf.json` | `KHO.pdf`, `SOPDF`; số bơm vào bộ kỳ qua `KHO.boThem` |
| **③ Ma trận chốt tháng** (bản chụp) | Món · tổ · điểm của 1 tháng, chụp từ ① + ② khi tháng Đạt | Tự chốt khi rảnh | IDB `mtt_*` · Drive `_Hệ thống/ma_tran/` + `Số liệu/<tháng>/MA_TRAN_<ngày>.xlsx` | `KHO.maTran` |

**Đề xuất luật (chờ anh):**
- L1: Màn hình app luôn đọc ① (qua `KHO.nap`), số phụ từ ② qua `KHO.boThem`. **③ chỉ để xuất** (Excel giao ban, lưu vết) và đối chiếu "đã chốt vs hiện tại" — không dùng thay bộ kỳ.
- L2: **Không dời dữ liệu giữa các ngăn nữa** nếu không có lý do nghiệp vụ mới; mỗi lần dời phải có kế hoạch riêng + kiểm số đếm trên file thật trước khi gộp (như 3.583 / 3.593 đã làm).
- L3: Loại file mới phải chọn ngăn ① hoặc ② ngay từ đầu, theo tiêu chí: **có ảnh hưởng số liệu kỳ → ①; lưu để xem / đối chiếu → ②** (anh 01/12 "phụ, chỉ lưu để xem").

## 5. Danh sách thử máy thật gộp (V1) — 15 mục, ưu tiên phần đụng dữ liệu thật
> Thay 193 mục rời (giữ nguyên ở `BAN_GIAO_VIEC_CON_LAI.md`). Anh ghi Đạt / Chưa vào cột cuối; TK 2 đọc rồi đóng các mục rời tương ứng.

| # | Bản | Việc thử | Mong đợi | Đạt? |
|---|---|---|---|---|
| 1 | 3.596 | Mở app (đã nối Drive), chờ ~10 s | Báo "đã chuyển n file KQGD" 1 lần; Drive `Ma trận PDF/KQGD/2026/` đủ file; `Số liệu/<tháng>` không còn KQGD | |
| 2 | 3.607 | Ma trận PDF › CLT02: nạp 1 file tháng (PDF) → Lưu | Ô có T; Drive `Ma trận PDF/CLT02/2026/` có file; thẻ tổ ở Tổ TK&VV có "CLT02 tháng: …" | |
| 3 | 3.611 | KQGD / CLT02 › 📋 Bảng số liệu (T11) | Đủ cột mẫu, nhóm theo file; CLT02 có dòng THÁNG và ĐỊNH KỲ | |
| 4 | 3.593 | Tổ TK&VV kỳ 30/11 | 10 điểm, Phước Trạch ngày 06; số tổ mỗi điểm như trước | |
| 5 | 3.613 | Mở Nạp & KT rồi để máy rảnh 1–2 phút | Tiêu đề cột ghi "đủ ✓" / "thiếu n"; thanh trạng thái "Đã chốt ma trận số liệu T11" | |
| 6 | 3.614–3.615 | ⋯ › Tải & xuất › 📊 Excel ma trận T11 | `MA_TRAN_2026-11-30.xlsx`, 4 sheet; cộng Dư nợ sheet Món = ô Mẫu 31 | |
| 7 | 3.598 | Đóng hẳn trình duyệt, mở lại, vào Nạp & KT bấm ngay ⇔ / ▾ | Đổi ngay, không đơ; tháng cũ (T3) mở ~1 s | |
| 8 | 3.578 | Nạp cả bộ file tháng có 2 Mẫu 31 | Nhanh hơn trước, xem trước đúng thứ tự, máy không treo | |
| 9 | 3.599–3.602 | Nạp & KT | Thanh 1 hàng; Ⓑ mở, Ⓐ Ⓓ Ⓚ gập; ⋯ 4 phần đủ nút cũ; kết quả kiểm tra gập 1 dòng | |
| 10 | 3.609 | Nạp & KT T11 + rê chuột ô Mẫu 31 | Dòng món · KH · QH · KN; có "so đầu năm" | |
| 11 | 3.577 | Sao kê › Theo chương trình › Toàn PGD › 🖨 In | Hiện nhanh "20 trang đầu"; In ra đủ trang | |
| 12 | 3.574 | Bật ☁ tự quét hộp đến | Google hỏi quyền đọc Drive; file mới hiện dòng báo | |
| 13 | 3.572 | Sao kê › KHĐ › nhóm A/B/C: so 2–3 món với hệ thống | Số tháng lãi đúng (lãi suất %/năm) | |
| 14 | 3.566 / 3.573 | Ô Kết quả giao dịch › Đối chiếu KQGD ↔ Mẫu 31 | Khớp điểm, số như PDF | |
| 15 | iPhone | Mở `dt.html`, lưu 1 văn bản / 1 ảnh scan | Lưu được (K8 — lỗi lưu iPhone còn treo) | |

## 6. Bàn giao TK 2 — phối hợp
**Làm ngay (không cần duyệt thêm — thuộc việc thường trực A4 / nhịp đã chốt):**
- B1: Đọc tài liệu này; ghi 1 dòng hộp thư xác nhận.
- B2: Khi anh điền mục 5 → đóng các mục rời tương ứng ở `BAN_GIAO_VIEC_CON_LAI.md`, lỗi nào thì sửa trước khi làm tính năng mới.

**Đề xuất — chờ anh duyệt (TK 2 lập kế hoạch ngắn khi anh gật):**
| Mã | Việc | Lý do |
|---|---|---|
| A12 | **Ghi "bản đồ kho" + luật L1–L3 (mục 4) vào QUY_CHUAN 15**; thêm luật kiem.py: màn hình (ngoài 99k / xuất Excel) không gọi `KHO.maTran` | R3, R4 |
| A13 | **Giảm bộ nhớ ma trận chốt**: `KHO.maTran` mặc định trả bản nén cột / chỉ cột cần, không giải nén cả tháng; bỏ bản `_truoc` trên máy (Drive đã có lịch sử) hoặc chỉ giữ 1 tháng gần nhất; đo trước / sau như mục 2 | R5 |
| A14 | **Nhịp bản**: gom 1–2 bản / ngày; trước bản có đổi cấu trúc lưu trữ phải có bước kiểm file thật (số đếm) ghi vào CHANGELOG | R1, R2 |
| A15 | **Tạm dừng tính năng mới đến khi anh xong mục 5** (trừ sửa lỗi) | R1 |
| A16 | Dọn hộp thư mỗi tuần (như K6 29/11): dòng ✓ sang `luu_tru/HOP_THU_<ngày>.md`; ô `VIEC_CHUNG` ≤ 2 câu, chi tiết để ở CHANGELOG | R7 |

**Cần anh quyết (gom 1 chỗ):** A12–A16 làm hay không · lịch 1 buổi thử mục 5 · 3 câu A9c ở mục 7. (K2 đóng, K4 xong 05/12.)

## 7. Quy tắc tên Mẫu 10C (A9c) — anh đã chốt, ghi lại cho TK 2
> Anh 05/12: *"Quy tắc đặt tên 10C anh đã ghi trong project họp giao ban phần scan"*. Nguồn: nhật ký Quản lý Tổ TK&VV trên Drive (mục 5, 8, 9 — chốt 06/11 và 08/11/2026) + file danh sách kiểm tra 10C đã scan (21/11). Ví dụ dưới là **giả**, không chép tên thật vào repo.

**Tên chuẩn (cả bản scan lẫn bản lập):** `10C_<Điểm GD>_<Ấp>_<Hội>_<Mã tổ>-<Tổ trưởng>.pdf`
- Ví dụ giả: `10C_TM1_Ap1_HND_0012345-NguyenVanA.pdf`.
- **Không ghi ngày.** **Bỏ đuôi KN / RA** (từ 08/11/2026 — một biên bản có thể vừa kết nạp vừa cho ra; loại KN / RA chỉ theo dõi ở Excel đối chiếu).
- Một tổ có 2 biên bản → thêm `_2` (`…-NguyenVanA_2.pdf`).
- **Điểm GD:** `GL` (Gia Lộc, gồm Gia Lộc 2 cũ) · `TM1` (Truông Mít) · `TM2` (Truông Mít 2). **Hội:** `HND` · `HPN` · `HCCB` · `DTN`. Ấp và tên tổ trưởng viết không dấu, liền chữ (vd `Ap1`, `ThuanTan`).
- **Khóa nhận diện = mã tổ 7 số** trong tên file (không dựa vào tên tổ trưởng).
- **2 loại mẫu, lưu tách:** mẫu cũ → thư mục `Mau 10C cu`; mẫu mới theo VB 4336 (từ 01/10/2026) → `Mau 10C moi`.
- **Chưa nhận được tổ:** `10C_<Điểm|X>_<Ấp|X>_<Hội|X>_ChuaRoTo.pdf` (thiếu cả loại mẫu thì thêm `_ChuaRoMau`), để ở `00_CHO_XU_LY/_Chua_nhan_dien`, chờ anh xác nhận.
- Thực tế: phần lớn bản scan chỉ có **trang ký** (trang 2), không có trang 1 → máy không tự đọc được tổ; tên Trưởng ấp in sẵn có thể trùng tên Tổ trưởng → không dùng để nhận tổ.

**Lưu ý cho TK 2 khi làm A9c (phản biện, chưa phải quyết định):**
- Mã điểm trong tên 10C (`GL / TM1 / TM2`) **khác** mã điểm của app (`TXN054…`, tên điểm theo Mẫu 31 — 3.593) → cần **bảng quy đổi** (GL ↔ điểm Gia Lộc…); không đoán, lấy theo Mẫu 31 + hỏi anh.
- Tên không có ngày nên **không có "kỳ"** như KQGD / CLT02 → ô ma trận 10C nên theo **tổ** (có / chưa có, cũ / mới), không theo tháng.
- Bộ 10C hiện đã nằm trên Drive ở thư mục Quản lý Tổ TK&VV (anh và Claude bên Project giao ban đang dùng, có script kiểm tra). **Không dời** các file đó (luật L2 mục 4) khi chưa có ý anh.

**Anh chốt 05/12:** *"Nên nạp bản sao qua app, 2 bên vẫn giữ ban đầu, khi nào ổn sẽ bỏ bên giao ban và lấy trên app … báo cho TK 2 làm, TK 1 đóng vai trò tư vấn, kiểm tra, đánh giá"*
1. **Nạp bản sao 10C qua app** vào kho Ma trận PDF (`Ma trận PDF/10C/…`, sổ `so_ma_tran_pdf.json`) — **không dời, không sửa** thư mục 10C gốc bên giao ban.
2. **Chạy song song:** bên giao ban giữ nguyên thư mục + danh sách kiểm tra 10C như hiện nay; app giữ bản của app. **Khi app chạy ổn (anh xác nhận) mới bỏ bên giao ban**, lấy số trên app.
3. **TK 2 làm A9c** (lập kế hoạch ngắn → anh duyệt → code). **TK 1 tư vấn, kiểm tra, đánh giá**: góp ý kế hoạch, soát bản làm xong so với quy tắc tên trên và so với danh sách kiểm tra bên giao ban (chỉ số đếm, không tên thật vào repo).
4. Còn để TK 2 đề xuất trong kế hoạch: ô ma trận theo tổ (cũ ✓ / mới ✓ / chưa); bảng quy đổi GL / TM1 / TM2 ↔ điểm app; tên chưa rõ tổ (`ChuaRoTo`) xử lý thế nào khi nạp.

**Tư vấn TK 1 (05/12, đọc mã 3.616) — app đã có sẵn 2 phần 10C, A9c nên nối vào, không làm lại:**
| Đã có | Chỗ | Làm gì |
|---|---|---|
| `M10C` (3.565) | `js/99-10c.js` | Đọc file giao ban `Danh_sach_kiem_tra_10C_da_scan.xlsx` (loại `ds10c`, bản mới nhất), ghép theo **mã tổ 7 số** → cột "10C mới" ở Tra cứu KH › bảng tổ, In DS tổ, ma trận món chuẩn. Bấm ô → **tìm tên file trên Drive** (`M.url` = tìm theo tên, tức file ở thư mục giao ban) |
| Chip `10C` ở Ma trận PDF (3.588) | `js/99i-ma-tran-pdf.js` dòng 30–34 | Chỉ giữ **danh sách Excel** `ds10c` (1 hàng Toàn PGD, ô = ngày cập nhật), **chưa giữ PDF từng tổ** |

Gợi ý cho kế hoạch A9c (TK 2 quyết, anh duyệt):
- **Bên app (mới):** PDF 10C nạp qua Ma trận PDF → `KPDF` lưu bản sao, khóa = mã tổ (+ `cu` / `moi`, + số bản `_2`). Không cần "kỳ".
- **Bên giao ban (giữ song song):** `ds10c` + `M10C` để nguyên. Cột "10C mới" ở Tra cứu KH: **có bản app thì mở bản app, không có thì vẫn tìm trên Drive như cũ** → không mất chức năng đang dùng.
- **Ô đối chiếu 2 bên** (để anh biết lúc nào "ổn" mà bỏ giao ban): theo tổ, so "app có bản" ↔ `ds10c` "đã scan" → đếm khớp / app thiếu / giao ban thiếu. Đây là chỗ TK 1 sẽ dùng để kiểm.
- Phép thử: tên giả theo quy tắc trên (đủ `_2`, `ChuaRoTo`, mẫu cũ / mới), không dùng tên thật.

**Anh chốt thêm 05/12:** *"Nên lưu 10C qua ma trận của app cho dễ quản lý"* → PDF 10C **lưu ở Ma trận PDF của app** (chip `10C`, ô theo tổ), là chỗ quản lý chính về sau. Phần giao ban (`ds10c`, thư mục 10C gốc) vẫn giữ song song đến khi anh xác nhận ổn. TK 2 lập kế hoạch theo hướng này → anh duyệt.

## 8. Đính chính số đo bộ nhớ + đo lại 3.617 (05/12 tối, TK 1 kiểm tra)
> Anh 05/12: *"dữ liệu vậy là quá lớn"*. Đo lại có **ép dọn rác** (`gc()` 3 lần trước mỗi lần đọc) — cách đo đúng. Số mục 2 cũ đo `usedJSHeapSize` không dọn rác, nên gộp cả bộ nhớ tạm sắp bị dọn → **phóng đại 5–10 lần**. Lỗi cách đo của TK 1; TK 2 đã chỉ ra ở CHANGELOG 3.617 ("số 270 MB là bộ nhớ tạm chưa dọn").

| Bước (3.617, gia31 25.001 món) | Bộ nhớ app thực giữ |
|---|---|
| Sau nạp bộ 7 file | ≈ 105 MB |
| Sau dựng bộ kỳ (`KHO.nap`) + chốt ma trận tháng | ≈ 85 MB |
| Đang mở 1 tháng ma trận đủ cột (`KHO.maTran`) | ≈ 107 MB (+22 MB; đỉnh tạm ≈ 149 MB, 0,8 s) |
| Đóng ma trận | về ≈ 85 MB |

- **Kết luận:** bộ nhớ app **không lớn** ở cỡ 1 PGD (25k món); R5 bỏ. Lưu trên máy mỗi tháng chốt ≈ 11 MB (+ 1 bản `_truoc` ≈ 11 MB, A13 đã giới hạn) — 12 tháng ≈ 130–140 MB ổ đĩa trình duyệt, chấp nhận được.
- Chỗ tốn nhất còn lại là **đỉnh tạm khi xuất Excel ma trận** (~285 MB — TK 2 đo; bộ ghi Excel SheetJS) — chỉ lúc bấm xuất, máy 4 GB RAM vẫn chịu được (suy luận).
- Thời gian 3.617: mở app 1,2 s · đọc bộ 7 file 7,4 s · ghi kho 2,9 s · chốt 1 tháng 1,8 s (3.616: 2,8 s).
- Từ nay số bộ nhớ trong đánh giá phải đo có ép dọn rác.
