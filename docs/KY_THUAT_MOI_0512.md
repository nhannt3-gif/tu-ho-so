# KỸ THUẬT MỚI CÓ THỂ BỔ SUNG — 05/12/2026 (TK 1 tư vấn) · **anh đã chốt — mục 4**

> Anh 05/12: *"nghiên cứu sâu hơn giúp anh về các kỹ thuật mới có thể bổ sung"*.
> Cách làm: dò mã 3.617 xem app **đã có** gì, rồi tra nguồn chính thức (Chrome / Google / cơ sở dữ liệu lỗ hổng). **Chưa sửa code.** Anh chọn việc nào → TK 2 lập kế hoạch ngắn → anh duyệt → code.
> Giữ luật cũ: ES5, không build / npm, thư viện chỉ theo danh mục anh duyệt (QUY_CHUAN 10), không gửi dữ liệu khách ra ngoài, không phá cái đang chạy.

## 0. Đã có — không đề xuất lại
Đọc Excel ở luồng nền + đọc song song + tùy chọn đọc gọn (`dense`, bỏ định dạng — 3.86 / 3.578) · nén gzip (`CompressionStream`) · chạy không mạng (service worker) · cài ra màn hình chính (manifest) · xin lưu bền · khóa giữa các tab (`BroadcastChannel`) · chọn thư mục máy (`showDirectoryPicker`) · dấu vân tay thư viện (SRI) · đọc QR gốc của trình duyệt (`BarcodeDetector`, js/41) · đọc chữ trong máy (Tesseract) · bộ kỳ giữ sẵn, khung xem 20 trang đầu. Các mục E / F của `DANH_GIA_CHUYEN_GIA_1511.md` 4b phần lớn đã làm.

## 1. Đề xuất — xếp theo lợi / công
| # | Kỹ thuật | Giải quyết gì cho anh | Căn cứ / độ chắc | Công | Khuyên |
|---|---|---|---|---|---|
| **T1** | **Nâng SheetJS 0.18.5 → 0.20.3** (thư viện đọc / ghi Excel) | Vá 2 lỗi đã công bố: **CVE-2023-30533** (file Excel độc làm "nhiễm" dữ liệu chung — vá từ 0.19.3) và **CVE-2024-22363** (file độc làm treo máy — vá 0.20.2). App đọc file người khác gửi (Tổ trưởng, giao ban, Zalo) nên nên vá | Chắc (NVD, GitLab advisory). **Vướng:** bản vá **không có trên npm / jsDelivr** (npm dừng ở 0.18.5) → phải **chép file thư viện vào repo** (giấy phép Apache-2.0, không phải dữ liệu) hoặc nạp từ `cdn.sheetjs.com` (thêm nguồn vào danh mục). Tốc độ bản mới: phải đo, chưa biết | ít – vừa | **Làm** (anh duyệt cách nạp) |
| **T2** | **Ảnh mẫu in chuẩn (so ảnh)** cho các khuôn in đã khóa | Sửa CSS / khung chung mà mẫu in lệch 1 dòng thì phép thử hiện tại (so HTML, t165) có thể không thấy. Thêm phép chụp ảnh trang in trên **dữ liệu giả**, so điểm ảnh với ảnh chuẩn → lệch là báo | Chắc (Playwright đã có sẵn trong máy thử) | ít | **Làm** — bảo vệ "không phá cái đang chạy" |
| **T3** | **Drive "Changes"** (`changes.getStartPageToken` + `changes.list`) | Tự quét hộp đến (js/99h) và đồng bộ khối (js/36) hiện **liệt kê lại cả thư mục / so ngày sửa từng file** mỗi lần. Dùng "sổ thay đổi" của Drive: 1 lần gọi biết file nào mới / đổi / xóa từ lần trước; mã đánh dấu không hết hạn | Chắc (tài liệu Drive API). Lưu ý: sổ thay đổi là **cả Drive tài khoản**, app phải lọc theo thư mục cha; cần quyền đọc Drive (đã có từ 3.574) | vừa | Làm khi rảnh — bớt gọi mạng, quét nhanh hơn (chưa đo) |
| **T4** | **Nhận file chia sẻ trên điện thoại** (Web Share Target) | Trên Android: từ Zalo / Thư viện ảnh bấm **Chia sẻ → Tủ hồ sơ** là PDF / ảnh vào thẳng app (hộp đến / Scan / Ma trận PDF — vd 10C, KQGD gửi qua Zalo), không phải tải về rồi chọn file | Chắc với **Android Chrome** (khai `share_target` trong manifest + service worker đã có). **iPhone không hỗ trợ** (theo hiểu biết, chưa tra lại). App phải được cài ra màn hình chính | vừa | Làm nếu anh hay nhận file qua Zalo trên điện thoại Android |
| **T5** | **Nhường máy giữa việc dài** (`scheduler.yield`) | Dựng bộ kỳ, chốt ma trận, vẽ bảng lớn: chia nhỏ để bấm / cuộn không bị khựng. Khác E5 cũ (chỉ chạy lúc rảnh) | Chắc: Chrome / Edge 129+, Firefox 142+; Safari chưa có → kèm dự phòng `setTimeout` | ít, làm dần | Làm dần khi sửa tới khối |
| **T6** | **AI chạy trong máy của Chrome** (Summarizer API, Prompt API — mô hình Gemini Nano) | Tóm tắt văn bản mới (tab Văn bản), gợi ý loại / nhãn văn bản, rút ý chính. **Dữ liệu không ra khỏi máy** → không vi phạm luật "không gửi dữ liệu khách cho AI ngoài" | Summarizer: chính thức từ Chrome 138 (chắc). Prompt API: báo chính thức Chrome 148 (chưa xác minh trang chính). **Điều kiện máy:** card đồ họa > 4 GB, hoặc RAM ≥ 16 GB + 4 nhân; trống ~22 GB; **không chạy trên điện thoại**. Chất lượng tiếng Việt: **chưa biết** | vừa | **Thử nghiệm nhỏ** (gói cắm rút, chỉ hiện nút khi máy đủ) — trước hết anh cho biết cấu hình máy |
| **T7** | **Ô "Hỏi số liệu"** trên ma trận chốt tháng | Anh 04/12: *"app có thể truy vấn dễ dàng tất cả số liệu"*. Bộ lọc dựng sẵn: chọn bảng (món / tổ / điểm) → điều kiện → cột → nhóm / cộng → xem / xuất Excel. Đúng luật L1 (ma trận chốt để tra cứu / xuất) | Suy luận thiết kế; không cần thư viện mới | vừa | Làm khi anh cần; sau có thể nối T6 (gõ câu hỏi tiếng Việt → bộ lọc) |
| T8 | Lưu file lớn bằng **OPFS** (ổ đĩa riêng của trình duyệt) thay IndexedDB | Ghi / đọc khối lớn nhanh hơn (nguồn ngoài báo 3–10 lần, đo không đồng nhất) | Hiện ghi kho 2,9 s / bộ, ma trận 11 MB / tháng — **IndexedDB đang đủ** | vừa – lớn | **Chưa cần** — chỉ xem lại nếu lưu nhiều năm thấy chậm |

## 2. Không khuyên
- **DuckDB / SQLite chạy trong trình duyệt:** nặng (vài chục MB), cần module / build — trái luật ES5 không build; T7 làm được bằng bộ lọc sẵn.
- **pdf.js 4 trở lên:** chỉ phát hành dạng module (ESM) → phá cách nạp ES5; giữ 3.11.174 (đã có SRI).
- **CSP chặt lại:** đã thử 3.551, vỡ iPhone + 5 phép thử → gỡ 3.553; chỉ xem lại sau khi hết `onclick` cũ (anh 22/11 không đổi hàng loạt).
- **AI qua mạng (gửi văn bản / số liệu ra ngoài):** giữ luật cũ.

## 3. Thứ tự em đề xuất
1. **T1 + T2** (an toàn + bảo vệ mẫu in) — 1 bản, TK 2 làm, TK 1 kiểm.
2. **T3** (tự quét / đồng bộ nhẹ hơn) · **T4** nếu anh dùng Android nhận file Zalo.
3. **T5** làm dần · **T6** thử nghiệm khi anh cho cấu hình máy · **T7** khi anh cần tra cứu.

**Anh trả lời giúp:** (1) T1 nạp thư viện cách nào — chép vào repo (em khuyên, chạy offline, có SRI) hay `cdn.sheetjs.com`? (2) Điện thoại anh Android hay iPhone (T4)? (3) Máy làm việc: RAM bao nhiêu, có card đồ họa rời không (T6)? (4) Chọn những mục nào làm.

## 4. Anh chốt 05/12 + phân việc
> Anh: *"Anh dùng iPhone, em lên kế hoạch và làm luôn hoặc báo TK 2 làm"*.

| # | Quyết định | Ai | Trạng thái |
|---|---|---|---|
| T4 | **Bỏ** — iPhone không nhận file chia sẻ vào app web | — | bỏ |
| **T2** | Làm — phép thử, không đụng `js/` | **TK 1** | **✓ 05/12** `tests/t435.js` + `tests/chuan/bocuc.json` (44 mẫu, 45/45 đạt); thử làm lệch `letter-spacing` 0,2 px → 39 / 44 mẫu báo, t179 không thấy. Không lên số bản |
| **T1** | Làm — cách nạp: **chép file vào repo** (em khuyên, chạy offline, có SRI) | **TK 2** (giữ `js/`) | chờ TK 2 lập KH ngắn |
| T3 | Làm sau T1 | TK 2 | chờ |
| T5 | Làm dần khi sửa tới khối | TK 2 | thường trực |
| T6 | **Bỏ** — anh 05/12: "máy làm việc cơ bản văn phòng" (AI trong Chrome cần card đồ họa > 4 GB hoặc RAM ≥ 16 GB + 4 nhân, ~22 GB trống) | — | bỏ |
| T7 | Khi anh cần tra cứu | — | chờ anh |
| T8 | Không làm | — | — |

**Ghi chú kỹ thuật cho TK 2 — T1 (TK 1 đã dò trước):**
1. **Lấy file:** `https://cdn.sheetjs.com/xlsx-0.20.3/package/dist/xlsx.full.min.js` + `LICENSE` (Apache-2.0). **05/12 tối: anh đã cho phép host `cdn.sheetjs.com` trong môi trường "repo GitHub"** (trước đó proxy chặn 403). Phiên TK 1 không được quyền chạy lệnh tải → **TK 2 tải**, ghi dấu SHA-384 vào `TV_DAU` + CHANGELOG. **Không** dùng bản chép lại trên npm của người khác (`@e965/xlsx`…) — không phải nguồn chính chủ.
2. **Rủi ro hồi quy lớn nhất — chế độ `dense`** (đã kiểm lại tài liệu SheetJS 05/12: *"Dense worksheets were overhauled in version 0.19.0"*, ô đọc bằng `sheet["!data"][R][C]`; mã cũ duyệt ô phải xét khóa `!data` — [tài liệu Sheet Objects](https://git.sheetjs.com/sheetjs/docs.sheetjs.com/raw/branch/master/docz/docs/07-csf/03-sheet.md)): app đọc với `dense:true` (`SL_XLSX_CH`, js/22). Ở 0.18.5 trang tính dense là **mảng dòng** (`Array.isArray(ws)`); theo tài liệu SheetJS, từ 0.19 trang dense là **đối tượng có `ws["!data"]`**. `slSuaRef` (js/22 dòng 123–129, sửa vùng khai sai 3.108 — DSTO khai `A1:AA14` mà dữ liệu tới dòng 382) đang dựa vào `Array.isArray(ws)` → sang bản mới sẽ rơi vào nhánh đối tượng, **không mở rộng vùng → mất dòng âm thầm**. Phải sửa `slSuaRef` đọc `ws['!data']` (giữ nhánh cũ) + phép thử file khai vùng sai. Kiểm thêm mọi chỗ đọc thẳng ô `ws['A1']` khi dense (TK 1 mới dò js/22; còn js/05, 10, 18, 48 đọc không dense).
3. **Đo trước / sau:** đọc bộ gia31 (t426 + số đo `TOI_UU_2811.md`), số dòng từng bảng phải y nguyên; hồi quy **đủ** (`tat`) vì là thư viện chung; t435 + t179 cho phần xuất Excel ma trận / mẫu.
4. Cập nhật danh mục thư viện QUY_CHUAN mục 10 (SheetJS 0.20.3, nạp từ repo), `TV_DAU`, `tests/README` (cài `tests/lib`), sổ cấu hình nếu có.

## Nguồn
- SheetJS: [NVD CVE-2023-30533](https://nvd.nist.gov/vuln/detail/cve-2023-30533) · [NVD CVE-2024-22363](https://nvd.nist.gov/vuln/detail/CVE-2024-22363) · [GitLab advisory 30533](https://advisories.gitlab.com/npm/xlsx/CVE-2023-30533/) · [GitLab advisory 22363](https://advisories.gitlab.com/npm/xlsx/CVE-2024-22363/) · [SheetJS issue: 0.19.3 không lên npm](https://git.sheetjs.com/sheetjs/sheetjs/issues/2961)
- Drive Changes: [Retrieve changes](https://developers.google.com/workspace/drive/api/guides/manage-changes) · [changes.list](https://developers.google.com/workspace/drive/api/v3/reference/changes/list)
- Web Share Target: [Chrome — Receiving shared data](https://developer.chrome.com/docs/capabilities/web-apis/web-share-target)
- scheduler.yield: [Chrome blog](https://developer.chrome.com/blog/use-scheduler-yield) · [caniuse](https://caniuse.com/mdn-api_scheduler_yield) · [MDN](https://developer.mozilla.org/docs/Web/API/scheduler/yield)
- AI trong Chrome: [Built-in AI APIs](https://developer.chrome.com/docs/ai/built-in-apis) · [Summarizer API](https://developer.chrome.com/docs/ai/summarizer-api) · [blink-dev Intent to Ship: Prompt API](https://groups.google.com/a/chromium.org/g/blink-dev/c/iR6R7-nQeHI)
- OPFS: [MDN Origin private file system](https://developer.mozilla.org/en-US/docs/Web/API/File_System_API/Origin_private_file_system) · [RxDB OPFS](https://rxdb.info/rx-storage-opfs.html)

## 5. TK 2 nhận việc (05/12, anh: "điện thoại anh iPhone, máy làm việc cơ bản văn phòng, em đọc bàn giao với TK 1 và phân công làm")
| # | Ai | Việc | Trạng thái |
|---|---|---|---|
| T2 | TK 1 | `tests/t435.js` (đổi tên từ t434 — trùng phép thử 10C của TK 2 đã gộp 3.618) + `tests/chuan/bocuc.json` | ✓ — TK 2 gộp, chạy lại 45/45 |
| **T1** | **TK 2** | Nâng SheetJS 0.18.5 → 0.20.3 chép vào repo — kế hoạch ngắn ở hộp thư 05/12 (TK 2) · **vướng:** máy TK 2 cũng bị chặn `cdn.sheetjs.com` (403) → khi anh duyệt "code" TK 2 xin anh mở host này cho môi trường (1 lần) | chờ anh duyệt |
| T3 | TK 2 | Drive Changes cho tự quét hộp đến / đồng bộ — sau T1 | chờ |
| T5 | TK 2 | `scheduler.yield` (dự phòng `setTimeout`) — làm dần khi sửa tới khối | thường trực |
| T4, T6, T8 | — | bỏ (iPhone · máy văn phòng cơ bản · IndexedDB đủ) | — |
| T7 | — | Ô "Hỏi số liệu" — khi anh cần | chờ anh |
