# NỀN DÙNG CHUNG — danh mục để bàn (app mới "Tủ hồ sơ V2")

> **Trạng thái:** đang BÀN (30/12/2026). Chưa code. Đây là xương sống để **đi từng phần, bàn kỹ mới chốt** (anh 30/12: "còn nhiều phần… rà soát app cũ + hướng mới để đề xuất, bàn kỹ rồi mới làm từng bước, không vội vào vết xe đổ cũ").
> **Tinh thần:** app cũ nền **phong phú nhưng tản mát/chắp vá** (lỗi gốc A5 "phình không nền"). Nhiều ý **rất hay → giữ làm đáp án**, chỉ **dựng lại gọn trên nền chắc**, cắm–rút độc lập.
> Ký hiệu trạng thái: ✅ đã chốt hướng · 🔶 cần bàn · ⬜ chưa đụng. Mỗi phần: *app cũ (file)* → *hướng mới*.

## ✅ CHỐT Nhóm 1 (anh 30/12): mô hình LƯU = SQLite cục bộ + V3 nguồn chuẩn trên Drive
- **App số liệu (máy bàn, truy vấn nặng): SQLite‑WASM (OPFS)** làm engine chính. Mini app (iPhone, văn bản nhẹ): IndexedDB + RAM.
- **V3 thô (nén) trên Drive = nguồn chuẩn ("Oracle của mình")** — ảnh chụp theo NGÀY, giữ **nhiều mốc**.
- **Mở app:** dựng SQLite cục bộ **1 lần/mốc** (đọc+parse V3 → nạp), **giữ bền OPFS**; lần sau dùng thẳng; chỉ dựng lại khi **có mốc mới / máy mới**.
- **Đồng bộ (tinh chỉnh câu "toàn bộ lên Drive"):** PHẢI đồng bộ = **V3 thô** + **dữ liệu quý** (ghi chú/văn bản/scan/khai tay). **KHÔNG đồng bộ SQLite** (dựng lại được) → nhẹ Drive, ít tranh chấp. *(Ảnh CCCD vẫn đồng bộ như app cũ.)*
- Thêm thư viện SQLite‑WASM → cần đưa vào danh mục QUY_CHUAN §10 (anh duyệt khi code).
- **✅ CHỐT mô hình DB (anh 30/12): A — 1 DB NHIỀU MỐC** — mỗi bảng có cột `ngay_moc`; biến động / so sánh kỳ = **1 câu SQL** chọn 2 mốc. Nạp V3→SQLite chạy nền (web worker), không khựng giao diện.
- **Mốc chuẩn (anh 30/12):** 3 mốc gốc = **31/12 năm trước · cuối tháng trước · ngày hiện tại**; giữ thêm **cuối mỗi tháng trong năm** (ma trận xu hướng 12 tháng). Tối đa ~14 mốc ≈ ~150 MB.
- **Retention (anh 30/12):** trong tháng hiện tại có thể có nhiều **mốc con** (các ngày lẻ); **sang tháng mới → chốt ngày cuối tháng vừa qua thành mốc tháng (giữ lâu), XÓA hết mốc con** của tháng đó. 31/12 năm trước + cuối các tháng giữ lâu. Lỡ cần mốc con cũ → dựng lại từ V3 thô (Drive = nguồn chuẩn).

## ✅ CHỐT Mô hình 3 lớp (anh 30/12) — "SQL quyết định đồng bộ"
Tách để mỗi lớp đồng bộ 1 kiểu, cô lập bài toán khó:
1. **V3 thô — Drive — BẤT BIẾN (nguồn chuẩn):** mỗi mốc = 1 bộ file V3 nén, ghi 1 lần. Đồng bộ = tải mốc còn thiếu về → **append-only, không bao giờ xung đột** (2–3 máy OK). Xóa chỗ đau nhất của app cũ.
2. **SQLite cục bộ — KHÔNG đồng bộ — dựng lại được:** khung nhìn để truy vấn (mô hình A, nhiều mốc). Mất thì dựng lại từ V3 → không có "xung đột DB".
3. **Dữ liệu quý — Drive — KHẢ BIẾN (chỗ KHÓ duy nhất):** ghi chú, văn bản, scan khai tay, tổ phó / SĐT / tên điểm GD, nhận xét kỳ — thứ KHÔNG có trong V3. Lớp duy nhất cần sync tinh (khóa mềm "1 nơi sửa", chống mất) nhưng **nhỏ**. Khóa gắn **theo thực thể** (mã KH / tổ / món) để sống qua mọi mốc.
> Mở app = dựng ② từ ①, rồi **phủ chồng ③** lên theo khóa. *(Còn bàn: liệt kê đầy đủ "dữ liệu quý" + khóa từng loại.)*
> **Chung 2 app (anh 30/12):** Lớp ① + ③ + **danh bạ nhẹ** (mã KH+tên+tổ+xã — app lớn phát / mini đọc) = **nền DÙNG CHUNG** cho cả **app lớn** (số liệu) và **mini app** (iPhone, văn bản nhẹ). Chỉ **Lớp ② (SQLite)** là riêng app lớn; mini app không parse V3. ③ bàn **chung 1 hợp đồng** (format + khóa + sync), cả 2 app cùng theo.
> **Trọng tâm sync = mini app (anh 30/12):** phần lớn **dữ liệu cần sync do MINI APP sinh ra** (ghi chú, khai tay tổ, scan, văn bản hiện trường…). **App lớn gần như chỉ ĐỌC** (V3→SQLite→truy vấn→xuất; số liệu dựng lại được, không sync); app lớn chỉ tự sinh **"nhận xét kỳ / giao ban"**. ⇒ Lớp ③ + cơ chế sync **thiết kế xoay quanh mini app**; ③ là **bản ghi/file TRUNG LẬP trên Drive** (KHÔNG nằm trong SQLite): mini ghi, app lớn đọc-phủ-chồng.
> **Lớp ④ — Cấu hình người dùng (anh 30/12):** app lớn **hạn chế sync**, thứ nó cần sync ≈ **sở thích người dùng** (chế độ xem, cột hiển thị, ngưỡng, cài đặt) để theo anh **qua các máy** — nhỏ, "bản mới nhất thắng". **Phân biệt:** cấu hình **theo người** → sync; **trạng thái riêng máy** (tab đang mở, cache, SQLite cục bộ) → KHÔNG sync. ⇒ Dữ liệu cần-sync = **③ dữ liệu quý (mini là chính)** + **④ cấu hình người dùng (app lớn là chính, nhỏ)**.
> **Mẫu biểu = TRUY VẤN KHI CẦN (anh 30/12):** mọi mẫu biểu / báo cáo **không lưu kết quả, không sync** — mỗi mẫu = 1 câu SQL (+ khuôn in) chạy **khi cần** trên SQLite (②), cho **bất kỳ mốc nào**. Lợi: luôn tính lại từ nguồn (không lệch), không phình, không cần đồng bộ báo cáo. (Khớp Nhóm 5 — mẫu biểu tham số hóa.)
> **④ tối ưu — theme/profile (em tư vấn, anh 30/12 giao):** 1 file nhỏ `profile.json` trên Drive, chia phạm vi `chung` / `appLon` / `mini`. Chống xung đột = **LWW theo TỪNG KHÓA** (mỗi khóa kèm `luc`) → 2 máy sửa 2 setting khác nhau không đè nhau. Ghi **local tức thì + đẩy Drive debounce**; mở app kéo về merge per-field. **KHÔNG dùng cơ chế nặng cho ④** (đè nhầm không đau) — dành khóa mềm "1 nơi sửa" + chống mất cho ③. Trạng thái riêng máy (tab/cache/SQLite) ở localStorage, không vào profile.json.

## ✅ CHỐT Tổ chức dự án (anh 30/12): app mới ở **cùng repo, thư mục `v2/`**
- App mới (Tủ hồ sơ V2) đặt trong **`v2/` cùng repo** — dễ kế thừa "đáp án" app cũ (NEN_DUNG_CHUNG là bản đồ *file cũ → mới*), dùng chung tài liệu / từ điển V3 / mẫu SQL, 2 app chạy song song khi thay thế dần.
- **Cô lập bắt buộc:** `v2/` có **tool + tài liệu + luật riêng**; công cụ app cũ (`kiem.py`, `bando.py`, `hoiquy`, luật `?v=`, CLAUDE.md) **KHÔNG quét `v2/`** và ngược lại — 2 bên không giẫm chân nhau.
- **Thư mục Drive RIÊNG (anh 30/12):** app mới đồng bộ vào **1 thư mục Drive riêng**, tách hẳn folder app cũ → nghịch/thử không đụng dữ liệu đang chạy (an toàn giai đoạn dev).
- **Tách ra repo riêng về sau** (git subtree, giữ lịch sử) khi app mới đã chín / bắt đầu thay hẳn app cũ.
- **Luật bảo mật giữ nguyên:** repo công khai → không dữ liệu thật / schema HTNV; phép thử dùng dữ liệu giả.

## 🔶 Lưu VĂN BẢN mini app (iPhone) — LÕI QUAN TRỌNG NHẤT của mini app (anh 30/12, đang bàn)
> **App cũ (đọc code 99ia/02-nen/36):** lưu 3 tầng rời — sổ `kpdf_so` + blob `kpdf_g_<loai>_<ky>` (IndexedDB store `f`) + file Drive (`slGhiBlob`→driveId); xóa = tombstone `M.S.xoa`. **Lỗi gốc:** ① mồ côi khi xóa chéo máy (2 đường xóa gopChiMuc cũ / DBN mới không nhất quán); ② IndexedDB lỗi → blob rơi RAM `khoTam` → đóng app MẤT (chỉ mục còn); ③ `drive.file` hẹp không thấy file ngoài; ④ lệch chỉ mục khi đổi tên thư mục Drive (tham chiếu theo TÊN).
> **Ràng buộc iOS:** IndexedDB bị XÓA sau ~7 ngày không mở (ITP); PWA bị kill khi chuyển nền (upload đứt); hạn mức nhỏ + Safari kill tab khi ngốn RAM; không background sync tin cậy; Safari cũ lỗi lưu Blob.
> **Thiết kế (tránh lỗi cũ + chịu iPhone):**
> 1. **Drive = sự thật tuyệt đối; local chỉ cache** → mất cache (iOS xóa) tải lại, KHÔNG mất văn bản.
> 2. **"Lưu xong = Drive ĐÃ XÁC NHẬN":** thêm văn bản → ghi local + hàng đợi chờ-đẩy **BỀN**, chỉ đánh dấu an toàn khi Drive OK; PWA kill giữa chừng → mở lại **tự đẩy tiếp** (idempotent). Hiện trạng ⏳ chờ / ✓ đã lên Drive.
> 3. **Cache local có hạn** (gần/đang mở + hàng chờ); còn lại tải Drive khi cần.
> 4. **Kỹ thuật cứng:** lưu **ArrayBuffer** (không Blob); xin `navigator.storage.persist()`; nén ảnh khi chụp; chặn file quá to.
> 5. **Đồng bộ foreground** (mở/quay lại), debounce, nối lại được — không dựa background iOS.
> 6. **PDF mở từng trang** (pdf.js lazy) — không nạp cả file to vào RAM (tránh Safari kill tab).
> 7. **Chung:** atomic (metadata+blob 1 giao dịch) · 1 đường ghi/xóa · tham chiếu bằng **ID** (đổi tên không lệch).
> **Khác cốt lõi với app cũ:** KHÔNG bao giờ coi là đã lưu nếu Drive chưa nhận (bỏ kiểu âm thầm giữ RAM `khoTam`).

## Nhóm 1 — LƯU & ĐỒNG BỘ
| Phần | App cũ (file) + điểm mạnh/yếu | Hướng mới đề xuất | TT |
|---|---|---|---|
| Lưu atomic | localStorage+IndexedDB theo ngăn (`02/32/34`); mạnh nhưng rải nhiều khóa | IndexedDB atomic + chỉ mục RAM, 1 lớp | ✅ |
| Đồng bộ Drive | `06c/36*/36d`; **rối nhất** (phân mảnh, drive.file hẹp) | 1 cơ chế, khóa mềm "1 nơi sửa", toàn bộ lên Drive, chịu 2 máy | ✅ |
| Rời ổ cắm (module) | `5.6` cắm–rút | Giữ: mỗi phần 1 không gian tên, 1 script | ✅ |
| Quét mồ côi | `07/99m` (danh sách rời ảnh → mồ côi) | V2: atomic + lưới an toàn + khóa blob tự mô tả | ✅ |
| Xuất/nạp từng mảng | rải rác | Chuẩn hóa migration app cũ→mới từng mảng | ✅ |
| Sức khỏe sao lưu | `59` chỉ đọc trạng thái, màu theo tuổi | Giữ: 1 thẻ sức khỏe mọi đường lưu | 🔶 |
| Offline / Service Worker | `85` + `01` cache lib | Nền PWA chuẩn (máy + iPhone) | 🔶 |

## Nhóm 2 — DỮ LIỆU & DANH BẠ
| Phần | App cũ (file) | Hướng mới | TT |
|---|---|---|---|
| Truy xuất dữ liệu (KHO) | `29/73` lớp truy xuất trung tâm; mạnh | Giữ mô hình KHO, đọc từ V3 chuẩn hóa | ✅ |
| Danh bạ khách nhẹ | — (mới) | mã KH+tên+tổ+xã; app lớn phát, mini đọc | ✅ |
| Cây địa bàn | `08/57/82` nhiều tầng khai báo rườm | 1 cây duy nhất, dựng thẳng từ V3, gọn | ✅ |
| Danh mục nền + **bộ sửa danh mục dùng chung** | `19` 1 bộ sửa cho Mảng/CT/Loại VB/Tag/Nhãn/Hội; đổi tên→file theo; xóa→hỏi chuyển | Giữ nguyên ý (rất hay): 1 bộ sửa danh mục tham số hóa | 🔶 |
| Sổ quy tắc tên + nơi lưu | `49` "Khóa - Họ tên - Loại", thư mục phẳng; scan+hồ sơ gọi chung | Giữ: 1 sổ quy tắc tên/nơi lưu dùng chung | 🔶 |

## Nhóm 3 — SCAN · ẢNH · PDF
| Phần | App cũ (file) | Hướng mới | TT |
|---|---|---|---|
| Scan chung (engine) | `12/13/35` nắn khung/xoay/lọc tại chỗ; CCCD scan riêng (trùng lắp) | 1 engine CamScanner; CCCD = 1 chế độ | ✅ |
| Xử lý ảnh | `13` (505 dòng) cắt mép/lọc | Giữ lõi, gói thành engine scan chung | 🔶 |
| Đọc PDF | `03` pdf.js wrapper | Giữ: 1 wrapper đọc/kết xuất PDF | 🔶 |
| Kho PDF tổng quát | `99ia/99i` ma trận PDF | Mọi PDF 1 kho, phân "loại"; thêm loại không cần code | ✅ |

## Nhóm 4 — UI KHUNG
| Phần | App cũ (file) | Hướng mới | TT |
|---|---|---|---|
| Điều hướng | `23/11` thanh bên ≥1100px + tab; nhớ per-máy | Khung điều hướng responsive, 1 nguồn mục | 🔶 |
| Hộp thoại chung | `06` (1367 dòng) modal + giữ nháp; hơi phình | 1 modal engine gọn + giữ nháp | 🔶 |
| Hệ nút | `.nut-*` phân mảnh, chớm CSS vars | component + biến CSS + `data-lenh` | ✅ |
| Bố cục responsive | CSS rải; nth-child dễ vỡ | dạng form, cố định cấu trúc, 3 breakpoint | ✅ |
| Tìm–lọc + thẻ lọc + sắp xếp | `14` finder, thẻ cộng dồn; rất hay | Giữ: 1 bộ lọc-thẻ-sắp xếp dùng chung | 🔶 |
| Ô lệnh Ctrl+K | `86` command palette (tab/khách/tổ); hay, cắm-rút | Giữ: 1 ô lệnh dùng chung | 🔶 |
| Chế độ xem chip/bảng | rải | 1 lớp chọn chế độ xem | ⬜ |
| Chữ ký | `51` | Giữ nếu còn dùng | ⬜ |

## Nhóm 5 — XEM · IN · XUẤT · MẪU BIỂU
| Phần | App cũ (file) | Hướng mới | TT |
|---|---|---|---|
| Xuất chung | `24` 👁Xem→In·PDF·Word·Excel·Gửi (hàng nút cố định); rất hay | Giữ: 1 thanh xem–in–xuất + stepper tiến/lùi + sơ đồ bước | 🔶 |
| Khuôn in | `75/31b` khuôn A4 | 1 khuôn → nhiều đầu ra (print-to-PDF) | 🔶 |
| Mẫu biểu tham số hóa | Word `hsoDocx` hay vỡ | Làm chuẩn 1 lần, nhiều nơi gọi (Mẫu 06TD); làm theo yêu cầu | ✅ |

## Nhóm 6 — TIỆN ÍCH & VẬN HÀNH
| Phần | App cũ (file) | Hướng mới | TT |
|---|---|---|---|
| Tiện ích chung | `02/21` bỏ dấu, ngày dd/mm/yyyy, tiền, toast, auto-save rời trang | Giữ: 1 bộ tiện ích (không dấu, ngày, tiền, thông báo) | 🔶 |
| Nhật ký lỗi tự động | `67` bắt lỗi, lưu cục bộ, chép gửi; rất hay | Giữ: nhật ký lỗi local + chép (không gửi đi) | 🔶 |
| Đo tốc độ | `68` | Giữ nếu cần | ⬜ |
| Cài đặt + sổ cấu hình | `18/17b` | 1 lớp cài đặt + sổ cấu hình | 🔶 |
| Thư viện loader + cache | `01` nạp lib động + cache offline | Giữ: loader + cache (hoặc gộp vào SW) | 🔶 |

---
## Cách đi (đề xuất)
1. **Đi từng nhóm/phần**, anh nêu ý → em phản biện + đề xuất → chốt hướng (✅).
2. Chốt xong mới xếp **thứ tự dựng** (nền trước: Lưu/Đồng bộ → Danh bạ/Cây → Scan/Kho PDF → UI khung → Xuất/Mẫu).
3. **Không code tới khi anh duyệt từng phần + nhắn "code".**
4. **Sau khi chốt nền → DEMO giao diện mới (anh 30/12):** mockup xem được (chưa nối dữ liệu) — **linh hoạt · hiện đại · có điểm nhấn riêng** (không nhạt như app cũ). Anh duyệt phong cách trước khi dựng thật. Dự kiến dựng dạng trang xem được để anh bấm thử.
