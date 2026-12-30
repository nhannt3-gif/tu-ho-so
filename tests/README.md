# Bộ phép thử — Tủ hồ sơ

Chỉ dùng **dữ liệu giả**. Repo công khai: **không bao giờ** đưa file / ảnh / tên / CCCD thật của khách vào thư mục này.
File thật anh Nhân gửi để xem cấu trúc chỉ dùng trong máy làm việc (thư mục nháp), không commit.

## Chuẩn bị (một lần)
```bash
# Playwright + Chromium cài sẵn (npm -g playwright). Thư viện CDN mà app tải → bản npm cùng phiên bản:
cd tests && mkdir -p lib && cd lib
for p in xlsx@0.18.5 pdfjs-dist@3.11.174 pdf-lib@1.17.1 framework7@8.3.4 dompurify@3.2.6 jsqr@1.4.0 heic-to@1.6.5 qrcode-generator@1.4.4 tesseract.js@5.1.1 tesseract.js-core@5.1.0; do n=${p%@*}; v=${p#*@}; mkdir -p $n-$v && (cd $n-$v && npm pack $p && tar xzf *.tgz && rm *.tgz); done
mkdir -p tesseract.js-data-eng-1.0.0 && (cd tesseract.js-data-eng-1.0.0 && npm pack @tesseract.js-data/eng@1.0.0 && tar xzf *.tgz && rm *.tgz)   # 3.269: chữ tiếng Anh cho Tesseract (đọc mã máy đọc CCCD)
cd ../..
# bộ file Excel GIẢ cho tab Số liệu (cùng cấu trúc hệ thống)
python3 tests/taogia.py 25000 tests/gia      # bộ lớn (đo tốc độ)
python3 tests/taogia.py 300 tests/gianho     # bộ nhỏ (giao diện, đồng bộ) — có Mẫu 10 (đã bỏ từ 3.120)
python3 tests/taogia.py 300 tests/gianho31 m31   # bộ nhỏ có Mẫu 31 — cho t103.js (3.120)
python3 tests/taogia.py 25000 tests/gia31 m31   # bộ có Mẫu 31 (2 tháng) thay Mẫu 10 — cho t100.js
```
`tests/lib`, `tests/gia*` (gồm `gia31`), `tests/*.png` nằm trong `.gitignore`.

## Hồi quy theo đổi — chức năng đã chốt không chạy lại (3.384, anh 26/10)
- `bash tools/hoiquy.sh <tên> <tmp> doi 2` — **mặc định mỗi bản**: chỉ chạy phép thử **chưa chốt** hoặc có **file phụ thuộc đã đổi** (`tools/hoiquy_pt.py` dò: phần chung + file JS định nghĩa hàm phép thử gọi + `css/app.css` nếu đo bố cục + tệp phụ / bộ sinh dữ liệu giả). Đổi 1 file **phần chung** (khung, KHO, bộ lọc, hộp thoại, lưu…) → chạy lại hết.
- `bash tools/hoiquy.sh <tên> <tmp> tat 2` — **hồi quy đủ**: định kỳ 3–4 bản và trước bản lớn (bắt chỗ phụ thuộc dò sót — phép dò chỉ 1 tầng).
- Mọi lượt xong tự ghi mốc `tests/hoiquy_moc.json`: phép đạt → **đã chốt** (dấu vân tay file phụ thuộc, bỏ phần đổi theo mỗi bản: số bản, `?v=`, Có gì mới), phép trượt → bỏ chốt. Commit mốc cùng bản.
- `python3 tools/hoiquy_pt.py xem t278` — phép thử dựa vào file nào, file nào đổi (✱) so với mốc · `python3 tools/hoiquy_pt.py bang` → `docs/DA_CHOT.md` (bảng chức năng đã chốt, chốt từ bản nào).
- Cột `✗=` chỉ đếm dòng **bắt đầu** bằng ✗ (✗ trong câu mô tả của ý đạt không tính — hết 6 báo nhầm t192 / t207 / t208 / t210 / t224 / t254).

## Chạy (từ thư mục gốc repo)
| Lệnh | Kiểm gì |
|---|---|
| `python3 tests/kiem.py` | (3.142: ghép `index.html` + `css/` + `js/` rồi kiểm; báo nếu `?v=` khác `APP_BAN`) Cú pháp mọi khối `<script>` · trùng tên hàm · gọi hàm chưa định nghĩa. Phải ra `Cú pháp OK · Trùng tên: không · Thiếu hàm: không` (riêng `CompressionStream, DecompressionStream, Response` là hàm có sẵn của trình duyệt — bỏ qua). Viết regex có `_(`/`_t(` thì dùng `[_]` để khỏi báo nhầm. |
| `node tests/hoiquy.js` | Hồi quy chính (28 phép, máy trắng + máy có dữ liệu cũ). Thỉnh thoảng 27/28 do chờ cố định → chạy lại. |
| `node tests/hoiquy2.js` | Hồi quy 2 (20 phép). **Mỗi bản sửa chuỗi số bản** trong file (`sed -i "s/3\.85/3.86/g" tests/hoiquy2.js`). |
| `node tests/t100.js` (lỗi sẵn từ 3.90.1 — chờ phần tóm tắt cũ; không thuộc bộ hồi quy) | 3.86 Mẫu 31: nhận đúng loại, gộp khế ước trùng, món tất toán, khách chỉ gửi TK, công thức dư nợ 2 tháng, tab con Tra cứu KH (SĐT, khế ước), ô tìm chung ở tab Số liệu. |
| `node tests/t101.js` | 3.120: kiểm Mẫu 10 đã bỏ (loại X, không còn bảng Mẫu 10). Phép cũ của chức năng Mẫu 10 (3.87) giữ ở `tests/t101_mau10_cu.js` — chỉ chạy với bản ≤ 3.119. |
| `node tests/t102.js` | 3.88: tab Số liệu theo tháng (file của tháng, ② Kiểm tra lưu kết quả, dữ liệu đổi → kiểm lại, thu gọn bảng nhiều tháng) · tab con 👥 Tổ TK&VV (phím chung ở cây chọn tổ, chip, gõ tên, 3 báo cáo Xem / In / Excel) — bộ `gia31`, máy tính + điện thoại. |
| `node tests/t103.js` | 3.88.1: máy thứ 2 chưa tải bảng (Drive hết phiên) → cây tổ từ danh bạ + cảnh báo + Nối Drive / Thử lại. |
| `node tests/t104.js` | 3.89: bộ chọn phạm vi chung · Tra cứu KH kiểm trùng CCCD / CMND HSSV, tìm tên khách / vợ-chồng / HSSV, phạm vi · tab con 📑 Sao kê 8 báo cáo (theo xã chia tổ, theo tổ) — bộ `gia31`. |
| `node tests/t105.js` | 3.90: 7 file chuẩn TW giả (dựng từ Mẫu 31 giả) — đọc, kỳ tháng / ngày, kiểm tra chéo (khớp + làm lệch 1 xã), loại đã bỏ (Mẫu 7, Sao kê KH, KHĐ 08/KTNB, KHĐ rỗng), thay file 1 ô, tab con 📊 Tổng hợp 9 báo cáo + phạm vi, chuẩn in, thẻ tổ LEN_31, xóa cả bộ tháng, làm mới toàn bộ; 3.90.1: bảng đối chiếu chéo (ô đỏ → chi tiết), kiểm tháng trống, tải file gốc, tìm / xóa file rác; 3.92: tổ viên + nút lọc, bảng các tổ, hạn CCCD, vay trực tiếp vào cây, sao kê 2 khổ (dọc bỏ Số KU), tổng hợp tiêu đề 2 tầng; 3.91.1: tháng trống không hiện kết quả kiểm cũ, danh sách hộ vay bỏ KU đã tất toán, giữ dòng khách; 3.91: ma trận nhóm sổ / gọn + chip, chọn tháng chữ Việt, 4 bước kiểm tra, chốt (chặn khi chưa Đạt / chưa tích; chặn nạp / xóa) + mở khóa, nợ đến hạn 3 khung + nút chọn nhanh, viết tắt CT + chú thích, sao kê nợ đến hạn kỳ con (NOXH + trực tiếp, in ngang, ước tính ≈, nạp file phân kỳ giả → kỳ tới theo file), bản scan chỉ có PDF trên Drive đổi tên → chỉ đổi tên / dời — bộ `gia31`. |
| `node tests/t106.js` | 3.93 / 3.93.1: tab con 🛡 KTGS Hội — 3.93.1: Mẫu 06 sau giải ngân (2 tháng, chọn xã → mỗi tổ mỗi tháng 1 phiếu, chọn tổ → bỏ tích món, xem trước, Word nhiều phiếu ngắt trang / id hình không trùng, In nhiều phiếu), dòng trống bù, bảng ngành ẩn < 10 món; 3.93: — BC0437 / BC0438 giả dựng từ Mẫu 31 giả (xếp loại theo công thức khi cột = 0, dòng lặp, 3 phần BC0438, chọn sai loại), nạp qua luồng xem trước chung, ma trận KTGS, 🔍 kiểm tra (khớp ① ② và từng tổ, đổi file → kiểm lại, không làm kiểm tra tháng chính cũ), cột mục đích ngành rút gọn, không lên ma trận Nạp, bảng tổ, gợi ý hộ 3 kiểu (bỏ QH / khoanh, HSSV, giải ngân < 30 ngày), mã khoản vay 2-4 / 6, Word Mẫu 06 + 16 (XML hợp lệ, hết dấu `{{`, trống giữ dòng chấm, lặp tiêu đề, giữ liền chữ ký, không trang mẫu tham khảo), In / PDF, lịch sử kiểm tra — bộ `gia31`. |
| `node tests/t107.js` | 3.94: Tra cứu KH gọn — danh sách 2 dòng, thẻ chia nhóm (5 ô số, nhân thân, liên hệ, tiết kiệm, món vay + mục đích, dòng 🎓 HSSV), bấm giá trị để chép, không còn Hồ sơ hộ, hạn CCCD (hết / sắp / còn), địa chỉ gọn, kiểm trùng CCCD người vay / CCCD HSSV / tên vợ-chồng (người thừa kế, gõ không dấu) / không trùng, chi tiết ở cột phải, gõ CCCD ở ô tìm tự kiểm trùng, điện thoại 50 dòng + Xem thêm — bộ `gia31`. |
| `node tests/t108.js [thư mục]` | 3.95: KTGS › 📋 Mẫu 04/BC-TH — xuất Biên bản 16 / Mẫu 06 ghi nhật ký tổ, tổ có phiếu trong tháng tích sẵn (không lấy tháng khác), ngày + phiếu 06 + Biên bản 16, cảnh báo thiếu Biên bản 16, mỗi Hội – xã 1 báo cáo, phạm vi cây (lọc + thêm tổ chưa có phiếu, giữ tổ đã tích), sửa ngày, ⚙ Khai báo Hội (lọc xã, lưu gọn), Word (XML hợp lệ, bỏ MẪU THAM KHẢO, ngắt trang, đơn vị + đoàn, số dòng chấm đúng, lặp tiêu đề, VI.1 số phiếu, giữ liền chữ ký), In / PDF, Hội chưa khai báo giữ dòng chấm — bộ `gia31`; có tham số thì lưu `t108_m04.docx` để mở bằng LibreOffice. |
| `node tests/t109.js [thư mục]` | 3.96: KTGS › 🗓 Kế hoạch năm 01/KH — chip hội của xã, 100% tổ gom ấp, mặc định 02 → 10 chia đều theo ấp, đổi cả ấp / từng tổ (lưu), bỏ tháng → nhắc chưa đủ 100%, đổi khoảng tháng, năm khác lịch riêng, giá trị điền (in hoa, /HĐUT, Gò Dầu, bảng lịch không số hộ), Word (XML hợp lệ, căn cứ 727, không 10566 / 75% / MẪU THAM KHẢO, đoàn đủ 3 dòng, lặp tiêu đề, xuống dòng trong ô, A4, chân trang, không đầu trang, không chữ đỏ), khuôn Mẫu 04 vẫn đủ phần, In / PDF — bộ `gia31`; có tham số thì lưu `t109_kh.docx`. |
| `node tests/t110.js [thư mục]` | 3.97: kỳ số liệu mặc định cuối tháng (theo ngày chỉ trong phiên), ô chọn chia nhóm; BC0437 / BC0438 không theo khóa tháng; ↺ Gợi ý lại ra lượt khác, giữ hộ bắt buộc; khai báo theo thứ tự mẫu (06, 16, Khai báo Hội, định kỳ); 🗓 định kỳ: tháng kiểm tra = tháng sau số liệu, tổ theo lịch 01/KH, món các năm trước, 100% / < 90% đỏ, QH-khoanh tích tay, Word 06 + 16 (…../09/2026, ngày trống, số liệu đến 31/08), nhật ký → Mẫu 04; Kế hoạch khuôn ② (hợp lệ, không tên riêng, TM. BAN THƯỜNG VỤ, footer), không viền bảng đầu trang / ký, cột Quốc hiệu — bộ `gia31`; có tham số thì lưu `t110_*.docx`. |
| `node tests/hssv_exe.js [số ca]` | 3.102: so công thức Hạn trả HSSV giữa app và `tools/hssv/HanTraHSSV.exe` (cần mono; dựng trước bằng `tools/hssv/dung.sh`) — phải khớp 100%. |
| `node tests/t111.js [thư mục]` | 3.106: KH ① câu thành phần, ② căn cứ đủ, bảng khai báo In ra, Mẫu 04 đoàn + nhận xét tổ, dọn rác, chép nhiều file (giả cầu nối) · 3.103: cửa sổ nổi 3 mức + nền sáng / tối · 3.102: 📌 cửa sổ nổi (giả PiP bằng window.open) · 3.101: HSSV tiền vay theo năm học (ca anh gửi, vay giữa năm, cùng năm học), dòng Cách tính · 3.100: HSSV ngày vay gợi ý GDX gần nhất (giả `nay`), làm tròn gần nhất theo nửa năm · 3.99: HSSV gợi ý tiền vay theo nửa năm, ô tiền tự điền / gõ đè, 5 khối (3 lớn + 2 phụ) · 3.98: KTGS chỉ in (không lịch sử / nhật ký / đã lập) · địa danh chuẩn (ấp / khu phố, viết thường, tỉnh Tây Ninh) · danh sách hộ chung (mã KH, số KU, lãi tồn, 105, ghi chú, theo mã KH) · Mẫu 06 Word (bỏ dòng chấm Đơn vị, Chức vụ tab, địa bàn + Tổ, cột Mục đích 2099, dòng 1,5 cm, vMerge theo hộ, PNKT52) + bản In (rowspan) · xem trước tách tờ · Mẫu 16 (địa danh đúng chữ, tên Hội, tab, gợi ý nhận xét / để trống) · Đơn vị kiểm tra tự điền (Mẫu 06 / 16, tên gọn, "-") · 📖 Bảng chuẩn hóa + Kế hoạch ① ② Đoàn ở phường · điểm GD suy · khai báo trong tab + bảng cán bộ theo Hội – xã · Văn bản: CT vay không bắt buộc, sắp xếp Vừa thêm — bộ `gia31`; có tham số thì lưu `t111_*.docx`. `t106` / `t108` / `t110` đã cập nhật theo quy tắc 3.98. |
| `node tests/t112.js` | 3.107: bảng tổ kỳ đang xem thiếu tổ (bảng T7 giả = T8 bỏ 3 tổ) → điểm GD lấy theo bảng tổ tháng gần nhất + căn cứ, Hội theo ĐVUT món; danh bạ tổ (đối ra mã điểm); vay trực tiếp xếp theo ấp → ngày GDXA → xã 1 điểm; dòng báo vàng KTGS (số tổ thiếu, bảng từng tổ); cây KTGS bỏ vay trực tiếp; Mẫu 16 Đoàn kiểm tra = tên Hội cấp xã, bỏ ô khai — bộ `gia31`. |
| `node tests/t113.js` | 3.108: Danh sách tổ (DSTO) giả dựng từ bảng tổ T8 (tiêu đề, dòng tên cột phụ, tổng, chữ ký; cài lệch 1 điểm GD, 1 Hội, thiếu 1 tổ) + bảng tổ T7 thiếu 3 tổ — đọc đúng loại / kỳ, vùng dữ liệu khai sai (`slSuaRef`), tổ thiếu lấy điểm theo DSTO, ② Kiểm tra mục 6 (thiếu, lệch điểm, lệch Hội, tổ trưởng khớp không phân biệt hoa thường, không báo trùng), tên tổ trưởng chuẩn (bỏ Ông / Bà, lấy dấu theo mã KH / thành viên, hoa đầu từ, không lấy nhầm) — bộ `gia31`. |
| `node tests/t114.js` | 3.109: Mẫu 04 dòng ngày theo tháng kiểm tra, III nội dung ghi sẵn, IV.1 lãi tồn, IV.2 a) b) c) liệt kê hộ (món KHĐ, lãi tồn > 6 tháng lãi, ≤ 10 hộ + "và n hộ khác"), Word + bản In; Mẫu 16 tháng theo tháng kiểm tra, tên hộ ở Tồn tại / Kiến nghị; lãi 1 tháng theo lãi suất — bộ `gia31` (cài lãi tồn giả trong phép thử). |
| `node tests/t115.js` | 3.111: Mẫu 06 theo mẫu gốc (tên hoa đầu từ, Nợ lãi = lãi tồn + tổng, lưới cột mới, dòng 567, CT / mục đích dài cỡ 10, Thời điểm ⇥ Địa bàn ⇥ Tổ, Đơn vị tính riêng, tiêu đề cách trên), bản In; Mẫu 16 đầu trang tab giữa, Bảng II điền sẵn / để trống, nhớ lựa chọn; `tgTuId` chặn ngày tương lai / trước 2020 |
| `node tests/t116.js` | 3.112: Kế hoạch ① ② chọn căn cứ 727 / 10566 — chỉ thay 1 dòng, Word hợp lệ, bản In, nhớ theo Hội, tên file |
| `node tests/t117.js` | 3.113: đồng bộ toàn bộ cài đặt qua Drive — 3 máy giả: khóa riêng không lên, máy mới lấy về, 2 máy cùng sửa gộp đủ, xóa lan theo, không đổi thì không đẩy, lưu là tự hẹn đẩy, Lấy từ Drive bằng tay |
| `node tests/t118.js` | 3.113: 🏛 Khai báo Hội đoàn thể — chuyển khai báo cũ, thẻ Hội – xã, Đoàn đổi chức danh, In ra, người kiểm tra = PCT / người ký KH = CT, dòng nhắc thiếu, chép KH tỉnh, tab nhỏ Chuẩn hóa (tô xanh, ↺) |
| `node tests/t119.js` | 3.114: hộp chọn khi in — vai trò → tên / chức vụ, hộp hiện trước khi xuất, nhớ lựa chọn, Mẫu 06 / 16 / 04 / KH theo lựa chọn, ✚ Điền đầy đủ, tên Trưởng đoàn Mẫu 04, nhận xét nợ quá hạn / nợ khoanh có tên hộ, ngày đột xuất cạnh nút In |
| `node tests/t131.js` | 3.138: ⟳ Làm mới + chip kỳ đang dùng (Tổ / Sao kê / KTGS cùng kỳ), TK 105 "đã mở TK" (số TK 14 số, số dư 0), KU hủy / nhập nhầm tổ bị loại (+ dòng ② Kiểm tra), KU chưa giải ngân (không tất nợ, báo cáo Sao kê, quá 1 tháng theo tháng lịch), chip Đến hạn 2 cột (màn hình / In / Excel) — bộ `gia31` + dòng giả cài trong phép thử |
| `node tests/t136.js` | 3.140.4 / 3.141: đồng bộ cài đặt — máy trống chạy với thư mục khác rồi quay về → không ghi đè, lấy file thật về gộp (chFileId); không tạo thư mục "undefined" (Drive giả) |
| `node tests/t137.js` | 3.141: Kế hoạch › In theo tháng tự lấy số liệu cuối tháng trước (T8 → Mẫu 31 T7), kỳ đang chọn giữ nguyên, tên file SL đúng ngày, thiếu tháng → ⚠ (bộ gia31) |
| `node tests/t138.js` | 3.142 (đợt A tách file): mở app qua **máy chủ web tạm** (như GitHub Pages, không phải file://) — đủ 22 file js theo thứ tự, `?v=` = APP_BAN, index.html không còn khối viết trong trang, CSS có tác dụng, mọi hàm cấp ngoài của js/ có trên trang; cửa sổ nổi HSSV chép luật CSS ngay (không link), nền tối đúng màu. **Phép thử dò chữ trong mã** (t111–t113) đọc mã ghép qua `tests/nguon.js` (trước dùng `document.documentElement.innerHTML`). |
| `node tests/t139.js` | 3.143 (Q14): ngày số liệu theo nội dung file — Mẫu 31 tự nhận; KHĐ / tổ trưởng chỉ có ngày tên file → cần khai, ô Kỳ trống, không tích, slGhi từ chối; nút gợi ý tên file; khai tay; ghi nhận nguồn "anh chọn"; nạp từng file chọn kỳ trước như cũ — bộ `gianho31`. **Lưu ý:** `tests/tv.js` (từ 3.143) giả lập anh bấm dùng ngày tên file cho mọi phép thử cũ; t139 tắt bằng `window.KHAI_TU_DONG = false`. |
| `node tests/t140.js` | 3.144 Sắp lại tab: thanh tab (Nạp & KT thay Tháng, tô nút), tab con Số liệu không còn Nạp, nhớ tab con báo cáo, khối BC0437 / BC0438 ở tab Nạp, KTGS chỉ còn nút sang, `doiNgan(2)` → Nạp; Công cụ ẩn Giao ban / Buổi GD; `boThangDon` (chưa / đã nối Drive, khay chờ + thùng rác, daXoaHan, thư mục Drive vào thùng rác, văn bản không bị đụng) — Drive giả `fakedrive.js`. |
| `node tests/t141.js` | 3.145 Bộ file chuẩn mới: 9 file cần cho Đạt, nhóm Ⓑ / Ⓐ / Ⓓ; xóa hẳn bảng B32 / Mẫu 7 / Sao kê KH (`slBoLoaiDon`); ô ma trận số chính + mũi tên đúng chiều / màu; bấm ô trống = nạp, ô có file hỏi thay; 📋 File cần xuất; thay + hoàn tác (trong máy và Drive giả: lấy lại khỏi thùng rác); KHĐ tự tính từ Mẫu 31; DSTO trước Thông tin tổ trưởng; tổ dư nợ 0 cần đóng / ẩn / tìm được. |
| `node tests/t142.js` | 3.146 Kiểm tra kỳ: không còn hàm chốt; meta cũ có chốt đọc được; Đạt = đủ 9 file + đúng kỳ + đúng cấu trúc + đã kiểm; chênh lệch vẫn Đạt; sai kỳ / 0 dòng → chưa Đạt; lưu ý không làm trượt; theo loại báo cáo; giao diện 4 bước, pill, tiêu đề cột ✓, mục Ghi nhận chênh lệch. |
| `node tests/t143.js` | 3.147 Thanh bên: có ở 1536 px (216 px), ẩn tab ngang; đủ 11 mục; bấm mục → đúng màn + tô đúng; lối cũ tô đúng; số đếm; Công cụ; Alt+số; thu 60 px nhớ qua lần mở; 1200 px tự thu; 1000 px / iPhone không thanh bên, không tràn ngang; in; nền tối. |
| `node tests/t135.js [thư mục]` | 3.140.1: Mẫu 06 số tiền 2 số lẻ (nợ lãi dưới 5.000 đ 3 số lẻ), ô số tiền canh phải + lề 30, cỡ theo đúng ô 1,3 cm (1.178,4 · 128,56 · 12.345,67 nằm 1 dòng), Cộng từ số gốc, bản In nowrap; ghi Word ra thư mục để dựng thử |
| `node tests/t134.js` | 3.140 (+3.140.1 Mẫu 16 từng tổ, +3.140.2 tên file Xã_Hội_Ấp_Tổ_Mẫu_Tháng_SL, 📤 PDF gửi Hội): Kế hoạch thứ tự ấp (điểm GD → mã thôn, sắp lại, về mặc định), trọn ấp mỗi tháng, chỉ đổi tháng cả ấp, cảnh báo kế hoạch cũ tách ấp, in theo tháng (06 từng tổ 1 mặt + hỏi dưới 90%, 16 cả tháng 2 mặt, 04 tháng 2 mặt, Word), Định kỳ chọn tự do — bộ `gia31` |
| `node tests/t133.js` | 3.139: báo cáo Dự kiến chia tách tổ (cột, theo mã KH, Tổ mới trống, QH / khoanh in đậm, dòng dự kiến 1 dòng, ký Tổ trưởng, tổ 50 / 60 hộ ≤ 2 trang bản In) · "PGD NHCSXH GÒ DẦU" in đậm góc trái báo cáo Tổ / Sao kê / Tổng hợp — bộ `gia31` |
| `node tests/t132.js` | 3.138 in ấn: Mẫu 06 (chấm nhạt xám, kẻ dòng hộ mảnh, tiêu đề cỡ 11, ngày lên dòng chấm Biện pháp, chỗ ký, mẫu trắng 3 cột chữ bằng nhau; bản In 1 hộ / trắng 1 mặt = 1 trang, 2 mặt = 2 trang), Mẫu 04 (kiến nghị 2d 2đ 3a 3b tùy chọn + nhớ câu sửa, bảng 97,3%, Trưởng đoàn tab 6900, gạch tên đơn vị), Kế hoạch ① ② (gạch theo chữ, cân giữa, không còn hình đường thẳng, bản In có gạch) — bộ `gia31` |
| `node tests/t129.js` | 3.134: Mẫu 06 mục đích cùng cỡ, cột đúng / sai / Hiệu quả đầu tư, tên Hội không đậm, "Mẫu số 06/TD" nhỏ canh phải; Mẫu 06 trắng 1 mặt (4 dòng) / 2 mặt (21 dòng) — đếm trang PDF thật, Word hợp lệ; 3.135: ngày kiểu Mỹ / mơ hồ + tên file / kiểu Việt Nam; xóa riêng bản ngày; dòng gợi ý "ngày/tháng/năm" cạnh mọi ô chọn ngày |
| `node tests/t130.js` | 3.136: kỳ ngày lấy bảng đúng ngày / liền trước (`slKyDung`, `B.nguon`), ghi chú căn cứ + cảnh báo KTGS, Ra khỏi tổ so ngày với cuối tháng trước, ngày chỉ có Dư nợ chi tiết, loại mới nạp theo ngày (ngày chỉ trên tên file → ô tháng), Sau giải ngân dùng Mẫu 31 ngày, cột 📅 Theo ngày + Xóa ngày cũ, dựng sẵn ngày mới nhất; 3.137: cột Nợ lãi cạnh Dư nợ, dư nợ 0 còn lãi = chưa tất nợ |
| `node tests/t128.js` | 3.128: Tổ TK&VV (bản đồ khách → tổ 2 tháng, Mới vào / Ra khỏi tổ, chip chưa TK 105, ngày tất nợ, Biến động cả năm); bộ in chuẩn (chia A4, @page lề 0, Trang x/y Mẫu 06, số trang từ trang 2, lặp tiêu đề bảng, cột cố định, tiêu đề mục không bỏ lại cuối trang, in 2 mặt — đếm trang PDF thật, khung xem) |
| `node tests/t127.js` | 3.125: giữ sẵn nhiều tháng — nạp ngầm 4 tháng (T8 chép thành T5, T6), chuyển tháng không đọc lại bảng, giới hạn + bỏ tháng lâu không xem (giữ tháng mới nhất), Tất cả, nạp lại 1 tháng bỏ bản đã dựng, điện thoại chỉ tháng mới nhất |
| `node tests/t126.js` | 3.124: dòng chấm mịn (Word tách run cỡ 65%, đủ dài; bản In .kt-cham; số tiền không đụng), in 2 mặt (mặc định bật, nhớ lựa chọn, Word oddPage, Mẫu 04 thay nextPage, bản In chèn trang trắng — đếm trang PDF thật) |
| `node tests/t125.js` | 3.123: Phân công BTV (tích người, khuyết CT → Phó đôn lên, khuyết Phó → CT kiêm, không Ủy viên, người ký, ô kiểm tra, hỏi khi còn ⚠, giữ ấp chỉnh tay); rà tên (gợi ý, trùng, NFC, nút Sửa theo gợi ý); Kế hoạch chip tháng (Chọn nhanh, hỏi khi đã chỉnh tay, Word), tự lưu khi Xem, tổ không còn trong số liệu, Báo cáo tổ theo kế hoạch, Xóa kế hoạch, đọc kế hoạch bản cũ |
| `node tests/t124.js` | 3.121 + 3.122 (DSTO báo số tổ): đối chiếu Mẫu 31 ↔ Dư nợ chi tiết (khớp, lệch + danh sách món, cột Dư nợ CT, bản nạp 3.120 nhắc nạp lại) |
| `node tests/t123.js` | 3.120: dòng Dư nợ chi tiết (tự nhận, chỉ lưu cột tham chiếu), số TK 105 từ file tham chiếu (10 chữ số, Mẫu 31 không đè), số dư 105 theo Mẫu 31, điểm GD tổ, bỏ Mẫu 10 (dọn dữ liệu cũ, từ chối file) |
| `node tests/t122.js` | 3.118 + 3.119 (đầu văn bản Phân công): rà mẫu chung 06 / 16 / 04 (Chức vụ:, cách sau dòng chấm, tách đơn vị, viết tắt chức vụ, chứng kiến ngang, Cộng đậm + không rớt dòng, bỏ nhãn đơn vị, tỷ lệ, nơi nhận 04); Phân công: đủ ấp theo cây, chia sẵn, ô nhiệm kỳ |
| `node tests/t121.js` | 3.117: Mẫu 06 phân trang (keepNext Word, khối hộ bản In, đếm trang PDF 1 / 2 / 3 / 4 / 6 hộ); Thông báo phân công BTV (hộp, chia đều, căn cứ, người, ấp, kế toán / thủ quỹ, Word, In, Đoàn) |
| `node tests/t120.js` | 3.115: Mẫu 06 dòng Thời điểm · Địa bàn · Tổ (gọn dần cho vừa 1 dòng), CT canh giữa, tên cán bộ kiểm tra dưới khối ký; Mẫu 16 tên Trưởng đoàn + Tổ trưởng, Bảng II như mẫu tham khảo; KH ① hết dính chữ |
| `node tests/t144.js` | 3.148 Nút & trạng thái: bỏ 🗑 cuối dòng, nút Thêm xanh, hộp thoại Thôi trái / nút chính phải + nút không giãn, tin trong hộp vẫn nổi, tin thường vào ô trạng thái (thanh bên / thanh đáy iPhone), đèn đỏ / vàng, thanh %, hộp Đang xử lý ẩn khi không có Dừng, 🔔 danh sách tin, NhanNT trên thanh bên, thanh đáy ẩn / hiện theo tab, nút ≤ 240 px. |
| `node tests/t145.js` | 3.149 Kỳ + phạm vi chung: ô Kỳ đầu trang, tab không còn ô kỳ riêng, đổi kỳ → mọi tab + SL_KY, phạm vi chọn ở Tổ → các tab khác + pvChung, cây 2 hàng (chip cấp kế tiếp, chọn tới tổ hết chip, bỏ chọn về PGD), KTGS bỏ dòng nạp + cảnh báo Thông tin tổ trưởng. |
| `node tests/t146.js` | 3.150 Tab Nạp & KT gọn: 1 hàng công cụ ≤ 40 px, bỏ chữ / nút thừa, 1 dòng trạng thái (thiếu file liệt kê 1 lần, tooltip báo cáo), ma trận trọn ngang, kết quả kiểm + KTGS gập sẵn, ⋯ đủ việc phụ, ❓, tháng chưa có file, bấm tên tháng → kỳ chung. |
| `node tests/t147.js` | 3.151 Thanh lọc chung tab file (VB, BM, Scan): 1 hàng ≤ 44 px, ⚲ Lọc + chip ✕, ⇅, ☰, ⋯ từng tab, ▦ Bảng (cột, ≤ 32 px / dòng, sắp theo tiêu đề, ô tích, ↑↓), Gọn cũ → Bảng, iPhone vẫn danh sách. |
| `node tests/t148.js` | 3.152 Xuất chung: tên file Loại_Phạm vi_Kỳ, hàng nút Tổng hợp / Sao kê đúng thứ tự, PDF tên điền sẵn, 📤 Gửi (PDF · Excel · Copy ảnh · Copy chữ), Copy chữ ra tab, Copy ảnh PNG, KTGS nhận cách pdf, khung xem file In · Sửa · Gửi, copy số hiệu + trích yếu. |
| `node tests/t149.js` | 3.153 Xóa thống nhất: xóa 1 file không hỏi / nhiều file hỏi 1 lần, không Hoàn tác, việc lịch · lần làm việc · bộ biểu mẫu vào ngăn Mục nhỏ và khôi phục, ngăn Số liệu, tự xóa 30 ngày bật sẵn. |
| `node tests/t150.js` | 3.154 Khai báo Hội 1 bảng: chuyển dữ liệu cũ đủ 9 vai (PCT đầu tiên, 3 BTV dồn lên, người dư ở du), phân công + chọn người in đổi vai theo, cột bảng, ⓘ, Enter / Tab / ↓, dán khối Excel, ngày sai tô đỏ, Đoàn Bí thư, Mẫu 06 dùng Phó CT mới. |
| `node tests/t151.js` | 3.155 Luồng Scan: hộp Lưu máy · Gửi · Copy ảnh · Lưu tủ, không tự lưu tạm, Copy ảnh PNG, chọn khách theo danh bạ, lưu mã KH + tên + ấp, đường dẫn Xã / Ấp / Mã KH Tên.pdf, trạng thái không đòi tổ, Xong hỏi khi chưa làm gì, phiên quá 7 ngày tự bỏ. |
| `node tests/t152.js` | 3.156 Tab Nạp & KT gọn 2: hàng nút, 1 nút nạp (Ⓚ KTGS trong ma trận), 2 tháng + Theo ngày, cột chọn sáng, ô 28 px, tên dài, tự kiểm ngầm + tự kiểm lại sau xóa, dấu ✓ / ⚠, kết quả 1 dòng, vừa 1 màn hình, chuyển tháng, Tổng quan 12 tháng, Thu gọn, ❓. |
| `node tests/t153.js` | 3.157 Khung xem phải sát đáy, đầu 1 dòng + tên khi rê chuột, ⊡ Vừa trang trọn A4 + nhớ chế độ; lọc số liệu hàng chip có nhãn, Hội mọi cấp, 🔎 tìm nhanh (Sao kê tự điền), Tổng hợp Nguồn vốn chip + CT dưới cây + báo cáo 1 dòng, KTGS Kế hoạch bỏ chip Hội riêng. |
| `node tests/t154.js` | 3.158 Khai báo Hội vừa 1 trang: chuyển KH Hội tỉnh cũ sang Chuẩn hóa (+ ngoại lệ xã), cột mới, dòng nhóm xã, 📋 Phân công cạnh tên Hội, bỏ ⇩ Chép, vừa ngang, Excel Enter, Chuẩn hóa 14 mục, Riêng từng xã, KH riêng / chung, in Kế hoạch. |
| `node tests/t155.js` | 3.159 Chân thanh bên: dòng trạng thái không lặp Drive, tin dài ≤ 3 dòng, chip xuống dòng; nút ◐ / ☀ / ☾ xoay giao diện + nhớ; rà tương phản chữ / nền 7 tab ở nền tối; bản in giữ trắng. |
| `node tests/t156.js` | 3.160 Lọc số liệu chung: dòng 📍 + ✕, hàng ① / ② / ③, Hội trước điểm, bấm tên mở lại, ✕ bỏ từng cấp, 5 tab, Tra cứu bỏ khung gập + số khách, nền tối ô nhập, điện thoại giữ ô thả xuống. |
| `node tests/t157.js` | 3.161 Tab Tổ: cách viết số triệu đồng, chip 3 nhóm ≤ 2 dòng, nút đầu bảng, khung cuộn + tiêu đề / Cộng dính, kẻ ô, ngày đủ, cột tự ẩn khi lọc Hội, ⚙ Cột, In A4 dọc / In đầy đủ A4 ngang / Excel, cảnh báo in đậm + cột Lưu ý. |
| `node tests/t156.js` | 3.160 + 3.162 Lọc số liệu chung: hàng Xã luôn hiện + 📍 chỉ báo cùng hàng, Điểm GD │ Hội 1 dòng, Tổ chip + ô sổ xuống, Hội trước điểm, bấm PGD quay lại, 5 tab, Tra cứu, nền tối ô nhập, điện thoại giữ ô thả xuống. |
| `node tests/t158.js` | 3.163 Nạp & KT dải lịch ●◐○ + ⦿ Gần nhất, cột theo ngày + cột chốt, Tổng quan / Thu gọn; tab Tổ cột Tự động không tràn ngang, ⚙ Cột 3 chế độ, In đầy đủ / Excel đủ cột danh sách khách; tiền 2 số lẻ; chip tổ kèm ấp; chip ⚠ Dùng T… + ⚠ ô kỳ. |
| `node tests/t159.js` | 3.164 Tổng hợp: 3 nhóm + nhãn cấp, chọn 1 báo cáo xem ngay ở khung phải, dữ liệu cũ tích nhiều giữ cái đầu, lọc Nguồn vốn tới Hội / Tổ (= Lọc sâu), dòng cộng đúng phạm vi, phạm vi sâu hơn biểu → mờ + dòng vàng. |
| `node tests/t160.js` | 3.165 Kết quả kiểm tra theo file (thứ tự ma trận), đếm ✓ ⚠ ⓘ, "↗ xem ở", chip lọc mặc định ⚠ + ⓘ, Mở hết / Gập hết, tìm mục, bấm ⚠ ô ma trận → đúng file. |
| `node tests/t161.js` | 3.166 thanh chọn nhiều có 📋 Chép n file + Xóa n file; chưa cầu nối → hộp chia sẻ đủ file; không hộp chia sẻ → tải về; có cầu nối → chepNhieu; khung xem 1 file có 🪟 Hộp chia sẻ Windows. |
| `node tests/t162.js` | 3.167 Khối LỌC ĐỊA BÀN ở 5 tab, Điểm GD / Hội 2 thanh riêng, màu chip theo cấp, tên dòng to / đậm, không tràn ngang. |
| `node tests/t153.js` | (3.168) Tổng hợp: Chương trình cùng dòng Nguồn vốn. |
| `node tests/t162.js` | (3.169) khối lọc + tab Tổ hàng Báo cáo của tổ ở đầu. |
| `node tests/t163.js` | (3.170) tab 📝 Hồ sơ Tổ + 📄 Hồ sơ vay: 10 mẫu điền từ số liệu, mẫu trắng, 10C theo ngày họp, khai báo 1 lần, Word đúng khổ, đọc số thành chữ. |
| `node tests/t164.js` | (3.171) bộ hồ sơ vay HSSV / NSVSMT, hộ cũ / hộ mới, mẫu theo PDF (01/UQ, 01/TD, 03/TD, 04/TD, 09A, 01/TGTV), logo, tiêu ngữ nét mảnh, Word nhiều section. |
| `node tests/t165.js` | (3.172) tab 🏢 Giao dịch xã: kiểm tra trước đợt + ngày GD gần nhất, nơi giải ngân điểm / PGD, tên UBND đầy đủ, GQVL, 2 bản, ⭐ Mẫu hay in, mức tiền / cán bộ, 12/GDX tổ từ Địa bàn + trọn 1 trang, lưu cài đặt (Địa bàn giả). |
| `node tests/t166.js` | (3.173) KHĐ tự tính theo luật hệ thống: MONTHS_BETWEEN / ADD_MONTHS kiểu Oracle, ngày GN đầu khi chưa GD, ân hạn CT 05/07/18 · 01 C2 · 06, lãi suất 0, khoanh + gia hạn tháng, bảng Kiểm tra số liệu ghi lý do (dữ liệu giả). |
| `node tests/t167.js` | (3.174) Giao dịch xã có số liệu (`gianho31`): cây theo Mẫu 31, ẩn Hội / Tổ cho mẫu cấp điểm, 12/GDX tên tổ trưởng theo Mẫu 31, 💵 Giấy lĩnh (tìm không dấu, TK 105 / 104, bỏ chấm khi có thông tin, rút hết số dư, cảnh báo vượt số dư, A5 / A4), danh mục tham chiếu + file TK 104 giả, TK 104 không còn là tổ trưởng, 📜 nhật ký in (in lại đúng bản, tự xóa 1 tháng), điện thoại không tràn. `t165.js` viết lại theo bố cục 3.174 (chưa có số liệu, 04/TD + 12/GDX, trọn 1 trang 10–45 dòng). |
| `node tests/t167.js` | (3.174 / 3.175) … thêm 3.175: nạp danh mục qua nút 📥 Nạp file chung (không vào bảng xem trước), khối 📚 Danh mục tổ ở Nạp & KT, chuyển dữ liệu 3.174, Giấy lĩnh bằng chữ 2 dòng / VBSP / 13 pt / form gõ tay / mẫu trắng 1 · 2 mẫu A4. `t165` thêm ▲▼, mức tiền, ngày gõ nhanh, lỗi mở ⚙, 12/GDX in đậm · ô ký · 1 chip ngày. |
| `node tests/t167.js` | (3.175.1) thêm: so tên tổ trưởng danh mục ↔ Mẫu 31 bỏ "Ông / Bà", không dấu, không phân biệt hoa thường. |
| `node tests/t167.js` | (3.176) thêm: ↑↓ Enter ô tìm, khung gọn, ▲▼ 100 nghìn, Nội dung ngang đáy ô Số tiền, chữ chìm 4 mức, nút Làm trống sau in. |
| `node tests/t168.js` | (3.177) 📦 Mini app Giao dịch xã: xuất file từ app (gianho31 + TK 104 giả), số liệu xáo (không thấy tên / TK 104 trong mã), không gói khách TK 105, mở mini in 04/TD · 12/GDX · Giấy lĩnh TK 104, mẫu trắng, lưu lựa chọn, nhắc < 7 ngày, lùi giờ / quá hạn / sửa hạn → khóa, điện thoại không tràn. |
| `node tests/t168.js` | (3.178) thêm: hộp xuất ghi số CCCD tổ trưởng, CCCD không đọc được trong mã, mini chọn tổ trưởng điền CCCD / nơi cấp, tìm trong điểm đang chọn (app + mini) và mở rộng cả PGD. |
| `node tests/t167.js` | (3.179) thêm: Giấy lĩnh mặc định TK 104; Làm trống rồi chọn lại tổ cũ ở khối lọc → điền lại TK 104. Các phép TK 105 chọn loại 105 trước. |
| `node tests/t168.js` | (3.180) thêm: TK 104 tra theo mã lệch số 0 / tên tổ trưởng cùng xã, câu lý do khi không có, Tóm tắt 1 dòng, khối lọc thu gọn Xã / Điểm khi đã chọn điểm. |
| `node tests/t168.js` | (3.181) thêm: khối lọc gọn khi chọn Xã › Hội › Tổ (không chọn điểm), bấm vùng nhập → gọn, đầu khung 1 hàng + menu ⋯. `t167` nút Làm trống sau in kiểm theo lớp `.gdx-moi`. |
| `node tests/t167.js` | (3.182) thêm: ngày lĩnh chỉ Hôm nay · nhập ngày · Để chấm (1 dòng), ô tiền nổi bật, CSS lề trên 13 mm + chữ chìm 42,4 mm + gạch dọc ô Người lĩnh ngắn 5 mm, nút Làm trống ở đầu khung. |
| `node tests/t167.js` | (3.183) thêm: công thức nơi cấp theo ngày cấp (đủ chữ), gõ ngày cấp → nơi cấp tự điền, Họ tên · CCCD · Ngày cấp 1 dòng, nút 👁 Xem: Bật / Tắt. |
| `node tests/t167.js` | (3.184) thêm: bỏ ô Nơi cấp (chữ mờ cạnh nhãn Địa chỉ), Địa chỉ · TK 1 dòng, thẻ cấp trước 10/10/2018 ghi "Cục Cảnh sát" + cảnh báo. `t168` mini kiểm chữ mờ nơi cấp. |
| `node tests/t167.js` | (3.185) thêm: tìm theo 6 số cuối CCCD + ↑↓ Enter → ô số tiền; TK 105 chưa có số sổ → lý do / lấy theo CCCD ở danh bạ (giả lập); Làm trống bỏ chọn tổ. `t168` mini tìm theo CCCD. |
| `node tests/t167.js` | (3.186) CSS Giấy lĩnh: đầu phiếu → Họ tên 8 mm, chữ chìm 48,4 mm, `.gl-len` bằng chữ + Nội dung lên 1 mm. |
| `node tests/t167.js` | (3.187) thêm: Bảng kê (xem theo 💵/🧾, tự chia mệnh giá, mẫu trắng 2 tờ), CCCD tổ trưởng từ Thông tin tổ trưởng + lý do. `t165`: ngày gõ liền 5 / 7 số, năm 2 số cũ. |
| `node tests/t167.js` | (3.188) thêm: Giấy lĩnh + Bảng kê chung 1 tờ A4 (Bảng kê 185 × 105 sát góc dưới trái, tự chia, bằng chữ đủ, 2 nét cắt) + mẫu trắng. |
| `node tests/t167.js` | (3.189) thêm: Bảng kê chữ chìm = logo đã nạp, chưa nạp → VBSP. |
| `node tests/t167.js` | (3.190) thêm: Bảng kê — Họ tên dưới chỗ ký để chấm. |
| `node tests/t167.js` | (3.191) in kèm: Bảng kê 210 × 115, chữ 13 pt, không in sẵn tên, Tổng cộng đậm, bằng chữ đậm nghiêng. |
| `node tests/t167.js` | (3.192) thêm: mẫu trắng Bảng kê 2 tờ / A4 ngang sát 2 mép + nét cắt; ⚙ 2 nhóm Giấy lĩnh / Bảng kê. |
| `node tests/t167.js` | (3.193) mẫu 🧾 Bảng kê riêng (2 tờ A4 ngang, 6 mục khai báo, logo riêng); Giấy lĩnh không còn Bảng kê. `t131`: khách vay món mới ở tổ khác không tính ở tổ cũ. |
| `node tests/t167.js` | (3.194) Giấy lĩnh 3 nút in + Mẫu trắng; Kết hợp điền theo Giấy lĩnh, tự chia, ký tên trống, logo NHCSXH; logo có sẵn + Tải logo. |
| `node tests/t167.js` | (3.195) Bảng kê: tên PGD liền khối cùng font, trống → chấm. |
| `node tests/t165.js` | (3.196) Đường kẻ mọi mẫu ≤ 0,9 px, 12/GDX kẻ giữa dòng xám, Giấy lĩnh chấm mịn (t126: chấm Mẫu 06 xám mịn). |
| `node tests/t167.js` | (3.197) Giấy lĩnh: gạch dọc dài thêm 2 mm, ô Số tiền giãn đều, PGD đậm; Bảng kê: Họ tên nhỏ nghiêng. |
| `node tests/t167.js` | (3.198) Giấy lĩnh không viết tắt PGD. |
| `node tests/t167.js` | (3.199) Giấy lĩnh: ngày tháng cùng dòng PGD, thân phiếu lên 1,25 mm. |
| `node tests/t167.js` | (3.200) Giấy lĩnh: PGD Đậm / Thường; số tiền bằng chữ nghiêng. |
| `node tests/t167.js` | (3.201) Sao kê TK 104 giả → Giấy lĩnh + TK 104 cần đóng; Mẫu 01/TV giả → cần cho ra khỏi tổ; nhớ ngày cấp gõ tay; bỏ danh mục tổ. |
| `node tests/t167.js` | (3.202) Bảng tổ dựng sẵn, hộp thiếu dữ liệu, TK 105 Sao kê 2 TK → chọn TK đang dùng, ⚠ TK trùng. |
| `node tests/t169.js` | (3.203) Gom lưu: 10 lần `luu()` → 1 lần ghi, ghi ngay khi ẩn app / rời trang, bộ nhớ đầy, xóa sạch không ghi lại. |
| `node tests/t167.js` | (3.204) + khối nguồn tổ trưởng: dòng Danh sách tổ, bảng tổ ghi thiếu gì. |
| `node tests/t167.js` | (3.205) + bấm TK 104 chưa đóng khi kỳ đang mở chưa gắn Sao kê → tự gắn. |
| `node tests/t170.js` | (3.206) Cây địa bàn Mở rộng / Thu gọn + về cấp trên, ↺ Phiếu mới, Hồ sơ vay tab mẫu, 09A ô chấm tùy biến, in kèm Mẫu 06/TD. |
| `node tests/t171.js` | (3.207) Hộ vay mới: form nhập nhanh, suy CCCD, địa chỉ, thành viên, Lưu hộ, Lập HS → 01/TD · 01/UQ. |
| `node tests/t172.js` | (3.208) Khai báo chung tab con, thẻ chương trình vay → 01/TD · 03/TD tự điền, thời hạn / hạn cuối gõ hoặc chấm, HSSV gõ số tháng. |
| `node tests/t173.js` | (3.209) Sổ hộ vay: lấy Mẫu 31, hộ mới (tổ, nhiều HSSV), trùng CCCD, gắn mã KH; in theo hộ + in kèm; chuyển Bộ HS cũ. |
| `node tests/t173.js` | (3.209–3.210) Sổ hộ vay + in theo hộ + 03/TD nhiều hộ cùng chương trình. |
| `node tests/t174.js` | (3.211) GQVL: thẻ, lịch trả gốc 24 tháng/lần làm tròn trăm nghìn, lãi theo ưu tiên, 01/GQVL, 07b, in kèm 03/TD. |
| `node tests/t167.js` (3.213) | thêm: Bảng kê 118 × 210 mm, 💵+🧾 Bảng kê cao 118 mm sát đáy không đè Giấy lĩnh. |
| `node tests/t175.js` | 3.214 Sổ hộ vay: form lưới (Enter / Tab, giữ con trỏ khi vẽ lại, Lưu & thêm tiếp), tab 📒 Sổ hộ vay (sửa ô, ↑ ↓, CCCD trùng, Cần bổ sung, tìm / chip / sắp xếp, in đúng danh sách lọc, bản in 12 cột). |
| `node tests/t176.js` | 3.215 Khai báo riêng 01/TD · 03/TD · 01/UQ: thứ tự ô từ trên xuống, mặc định chấm, 🖨 ngày = hôm nay / gõ, lãi suất theo chương trình, số tiền / thời hạn phê duyệt, 03/TD tự đếm + cộng, tên trưởng thôn, bật lại ✍. |
| `node tests/t177.js` | 3.216 Cửa KHO: hợp đồng từng cửa = hàm được bọc, chưa dựng kỳ → rỗng, kiểm tĩnh js/25 + js/26 không đọc thẳng biến kho. |
| `node tests/t167.js` (3.217) | Bảng kê sau chỉnh chữ / logo / nét cắt vẫn 118 × 210, đủ phép cũ. |
| `node tests/t176.js` (3.218) | thêm: 01/TGTV vừa 3 trang. |
| `node tests/t176.js` (3.219) | thêm: 01/TGTV ô tùy biến mặc định chấm / bật in, chữ ký mẫu 2 ô, ép in màu, vẫn 3 trang. |
| `node tests/t176.js` (3.220) | thêm: 01/TĐCK chấp thuận NH, 01/GQVL ngày ký, 07b nơi ký. |
| `node tests/t176.js` (3.221) | thêm: bản ghi mẫu — in số liệu thật, UBND / NH vẫn chấm, không lưu, tên file GhiMau. |
| `node tests/t178.js` | 3.222 Khai báo đơn vị dùng chung (Giao dịch xã mở cùng cửa sổ, tên đơn vị từng mẫu, Hội, TK), bố cục A cột trái, chương trình vay 1 lối vào, 📎 nguồn, ↺ về mặc định, ⚠ nhắc thiếu, 09A / 01/TĐCK cùng khung. |
| `node tests/t179.js` | 3.223 M0 chuẩn khóa: bản in mọi mẫu so từng ký tự với `tests/chuan/*.html` (ghi lại chuẩn mẫu anh duyệt đổi: `node tests/chuan_tao.js <tên>`). |
| `node tests/t180.js` | 3.223 M0 chuẩn gốc: so với file Word gốc (`tests/mau_goc/`) — chữ, số trang, lề, vị trí dòng; mẫu trong `khop.json` bắt buộc đạt. |
| `node tests/t181.js` | 3.223 chồng khít: bản trắng / thật / mẫu cùng số trang, cùng vị trí đoạn ±0,5 mm. |
| `node tests/t182.js` | 3.223 M1 lưu an toàn B1: KHO1 chụp / khôi phục, giữ 10 bản, xuất / nạp khai báo theo nhóm. |
| `node tests/t183.js` | 3.223 M2 sổ hộ vay đủ cột: thông tin thêm, chép sang phiếu, cần bổ sung theo mẫu. |
| `node tests/t184.js` | 3.223 M3 nền ô trên 01/TD: 3 kiểu in, cách từng ô, chữ dài thu nhỏ + ⚠, khai báo trực quan. |
| `node tests/t185.js` | 3.223 M8 lưu theo ngăn IndexedDB: chuyển lần đầu + giữ bản cũ, chỉ ghi ngăn đổi, dữ liệu > 5 MB, localStorage bị xóa mất, công tắc quay lại, IndexedDB bị chặn, xóa sạch, 2 máy giả lập. |
| `node tests/t179.js` (3.223.1) | chuẩn khóa Giấy lĩnh không lệch theo ngày chạy (chuẩn hóa "Ngày"). |
| `node tests/t186.js` | 3.224 scan mới: chọn loại, Tài liệu không ghép mặt sau, Văn bản rõ, bộ nút chuẩn, Lưu vào app không lên Drive khi chưa khai, chữ ký giữ nguyên mẫu ≤ 200 KB, ảnh khách 1 mặt CCCD. |
| `node tests/t187.js` | 3.225 đồng bộ Drive theo khối: 3 máy (1 máy cũ chỉ chimuc.json), chỉ gửi / tải file đổi, dấu xóa, chặn ghi trống, chimuc.json 1 lần / giờ. |
| `node tests/t188.js` | 3.226 Cài đặt theo khối: chia file khối, chỉ ghi khối đổi, không đổi không ghi, máy mới ↔ máy cũ qua cauhinh.json, xóa lan sang, gộp 2 máy, Máy cũ đã cập nhật hết, Lấy từ Drive, máy tắt đồng bộ khối. |
| `node tests/t189.js` | 3.227 Sổ hộ vay gộp tab: lọc khối LỌC ĐỊA BÀN (xã / tổ / hội, hộ chưa có tổ), ngày nhập (nút nhanh, từ ngày), sắp theo ngày nhập, nhóm theo tháng (gập, tích cả tháng, bản in), tích → Lập 03/TD; 📌 Ghim, ⬆ Lên 1 cấp, Backspace. |
| `node tests/t190.js` | 3.228 🔎 Kiểm tra hộ vay: luật khai báo (ngưỡng, mức, tắt), tuổi, CCCD, trùng CCCD / SĐT / tên gần đúng / vợ chồng (sổ + Mẫu 31), trong hộ, hộ đang vay (món, quá hạn, cùng CT), đổi tổ, theo chương trình; form (🔴 chặn lưu, ✓ Đã kiểm tra), lưới (chip, ô 🔎), Khai báo; GQVL số lượng + đơn vị. |
| `node tests/t191.js` | 3.229 Khai báo riêng 4 nguồn: nguồn ô (📊 / ⚙), ⌨ cho mọi ô tự động, 11/TD Bên A mặc định ⌨ (in như chung khi chưa gõ), gõ riêng chỉ đổi mẫu đó, riêng trước, chọn lại 📊, ✍, ⧉ chép, khai báo trực quan, tóm tắt, bản trắng. |
| `node tests/t192.js` | 3.230 R1 chuẩn hóa: "Có gì mới" 15 dòng + link, hàm mồ côi đã dọn, hàm phép thử giữ, thanh lọc Sổ hộ vay không bung, kiem.py thước đo trong mốc, bump.py tự cắt. · `node tests/do_bo_cuc.js [thư mục ảnh]` — đo bố cục 17 trang × 4 cỡ (bảng Markdown). |
| `node tests/t193.js` | 3.231 Bản điện thoại: gói số liệu xem (máy tính), tự chuyển trên điện thoại, đặt PIN, mã hóa trong máy, tra cứu không dấu, thẻ khách, lùi, địa bàn từng cấp (tổng khớp), khóa / PIN sai / mở lại không cần Drive, cài đặt, mở bản máy tính. |
| `node tests/t194.js` | 3.232 Điện thoại phần 2: thanh tab 5 mục, Văn bản (danh sách, lọc không dấu, mục chưa lên Drive), Scan (danh sách, 2 ảnh → PDF A4 bằng pdf-lib), bảng nút chuẩn Xem / Lưu máy / Lưu vào app / Đóng. |
| `node tests/t195.js` | 3.233 Điện thoại phần 3: máy tính lập bản mini GDX theo kỳ mới nhất (không đổi kỳ đang xem, số liệu xáo), điện thoại mở trong app (04/TD, 12/GDX, Giấy lĩnh), cất mã hóa, mở lại không cần Drive, dt-sw.js. |
| `node tests/t196.js` | 3.234 R2: bộ nhận lệnh data-lenh, ô rộng theo loại, bộ nút xuất (thứ tự, mờ không ẩn, Ctrl+P, Lưu vào app), lùi / tiến tab và mẫu, ◀ đóng hộp, hộp con giữ hộp cha, Sổ hộ vay theo data-lenh, hộ nhập bản cũ vẫn hiện khi lọc địa bàn, bảng trống có ✕ Bỏ lọc, tiêu đề bảng chế độ tối, Khai báo 390 px. |
| `node tests/t197.js` | 3.236 R3 phần 2: khuôn Word KTGS không nạp lúc mở app, `ktDocx` tự tải (giữ cờ in 2 mặt), tải đúng 1 lần, Kế hoạch năm tự tải trước khi xem. |
| `node tests/nhanh/thu.js` | 3.237 R4: phép thử NHANH lớp Nghiệp vụ (node, không trình duyệt, < 1 giây; `kiem.py` tự chạy) — chuẩn hóa chữ / ngày, hạn CCCD, thiếu thông tin hộ, kiểm tra tuổi, địa bàn, tổng gói điện thoại, khối cài đặt, thoát HTML, bộ nút xuất. |
| `node tests/t198.js` | 3.239: nút khung app theo data-lenh (tab, ✕ tìm, thùng rác, nền hộp, Gửi file trong khung xem), trả bộ nhớ ảnh tạm (xoayAnh, anhTam). |
| `node tests/t199.js` | 3.240: 01/TD bảng giữ 3 dòng, HSSV xuống dòng, chỗ ký UBND, 1 trang A4; 03/TD 1 hộ 3 dòng / trắng 5 dòng, theo 01/TD; khai báo riêng mở / tắt; phiếu cũ tự gắn Sổ hộ vay. |
| `node tests/t200.js` | (3.242) Form lập 01/TD: thứ tự tờ giấy, gõ Tab / Enter, ngày liền số, nơi cấp tự điền, hộ mới vào Sổ, Xã › Thôn › Tổ (Hội lọc), tự tính, loại công trình theo thẻ, tự có mặc định, Lưu / Làm trống / mở lại, hỏi lưu khi In / Mẫu 03, hộ cũ khóa nhân thân. |
| `node tests/t201.js` | (3.252) Khai báo riêng mọi mẫu nền ô: 💾 Lưu, ✕ Hủy / đóng chưa lưu trả lại, ↺ từng ô, ô gõ tự ra cột trái, nút thẻ chương trình. |
| `node tests/t202.js` | (3.253) Mẫu 06/TD Hồ sơ vay: khuôn KTGS, phần ghi theo hồ sơ điền sẵn, nhiều hộ / phiếu, Word, 01/TD In kèm 06/TD. |
| `node tests/t203.js` | (3.256) Giấy ủy quyền 01/UQ: form theo thứ tự giấy, chọn hộ từ sổ, thành viên ≥ 18 tuổi, người được ủy quyền = người đứng tên vay. |
| `node tests/t204.js` | (3.257) Rà form / bản in từng mẫu không lọt mẫu khác (01/GQVL, 07b, 01/UQ, 01/TGTV, 06/TD, 01/TĐCK, 01/TD) với hộ HSSV / GQVL. |
| `node tests/t205.js` | 3.259 Bộ thông tin tổ: KQGD từng điểm (24 cột, công thức), 3 sao kê chia Điểm › Hội › Tổ, Excel nhiều sheet (24). |
| `node tests/t206.js` | 3.260 Sổ cài đặt (Sao lưu › 🧾), khóa lạ, hàm con kéo đổi tên (5). |
| `node tests/t207.js` | 3.264 Scan lưu tập trung, Sắp xếp, Kiểm tra, đọc QR / mã máy đọc giả, bản photo 2 mặt, ảnh khách từ CCCD (25). |
| `node tests/t250.js` | 3.285 P1 🎯 Phân bổ KH — lõi `js/47-phan-bo.js` (node, không trình duyệt): chia đều / theo tỷ lệ, số chẵn 1 ấp lẻ, giảm không âm, chính xác = dư nợ thật + chênh, "(Chưa rõ ấp)", QT-16 khớp Đã giao / Đến 31/12, sửa tay, 3.000 tình huống ngẫu nhiên, gợi ý Đã giao, đầu năm theo QĐ, chọn kỳ, nhập file WPF. |
| `node tests/t251.js` | 3.285 cửa `KHO.duNoAp(kỳ)` với Mẫu 31 giả (node): gộp thôn × CT × nguồn, dòng lặp khế ước, CLOSE / dư nợ 0 / khách chỉ gửi TK bỏ, kỳ chưa có → null, nối `pbDuNoXa`. |
| `node tests/t252.js` | 3.293 P2 🎯 Phân bổ KH — giao diện (trình duyệt, bộ `gianho31`): nút tab con, cây xã → ấp, 📥 nhập file WPF giả, phân bổ tương đối / chính xác, số chẵn, sửa tay lệch → khớp, giữ ô, hộp QĐ (ngày liền số, gợi ý Đã giao, Đến 31/12 tự tính, ⚠ đứt chuỗi, lưu, tích thêm xã), không lỗi trang. |
| `node tests/t253.js` | 3.293 P3 📄 Biểu 07 Phân bổ KH (trình duyệt, bộ `gianho31` + QĐ giả): ngày thông báo né T7/CN, đơn vị xã / phường, chặn khi lệch QĐ, đúng form gốc `mau_goc/07pb.docx` (chữ, khổ, lề, cỡ, cột), 2 trang, chỉ ấp có tăng/giảm, ngày tự tính / chấm / gõ, Word .docx, 📦 mọi xã, sửa tay lệch → khóa. · 3.303: chuẩn hành chính — tên cơ quan góc trái 2 trang, bảng 13 / 83 / 32 / 32 số canh phải, đoạn canh đều thụt 1 cm, chấm mịn, tên loại 14 đậm. |
| `node tests/t255.js` | 3.301 📈 Diễn biến phân vốn theo KH (`pbDienBien` + màn, bộ `gianho31` + QĐ giả): KH hiệu lực bậc thang theo tháng, KH cuối năm, còn phải TH, %, theo xã, lọc, mốc QĐ, thẻ số, biểu đồ SVG, dòng thời gian, bảng xã → chi tiết, bản in, Excel 4 sheet, thẻ số màn phân bổ / đối chiếu · 3.302: dòng CT không giao, cột Dư nợ CT không giao / Tổng dư nợ thực tế. · 3.305: KH so tổng dư nợ mọi CT, thẻ + sheet nguồn TW / ĐP, KH CT không giao = dư nợ đầu năm / đợt giao mới nhất, chip ↑ / ↓. · 3.308: bảng so theo mốc cuối tháng, ma trận xã × CT (xoay, tách nguồn, tỷ). |
| `node tests/t256.js` | 3.308 🎯 Phân bổ KH — thanh tab ngang 4 mục (nhớ mục, phím 1 – 4, số lệch), chọn nhanh QĐ · xã, L1 vượt KH đỏ, L3 QĐ chưa ghép xã, L5 CT phát sinh giữa năm, L6 giữ sửa tay + ↺ Chia lại, bản chụp Biểu 07 đã xuất, bảng gọn. |
| `node tests/t254.js` | 3.301 🔎 Đối chiếu chéo phân bổ KH (`pbDoiChieu` + màn, bộ `gianho31` + QĐ giả): ngưỡng, đứt chuỗi, đầu năm ↔ dư nợ 31/12 năm trước, cả năm ↔ Đến 31/12 QĐ cuối, nhập lệch, Biểu 07 lệch, xã chưa có ấp, tóm tắt, chỉ nhóm lệch, thực tế tham khảo, bản in, bấm dòng → phân bổ. |
| `node tests/t240.js` | 3.328 Cửa KHO cho KTGS: chotThang, theoNgay, bc37 / bc38 (BC0437 giả), t105Truoc, monGN khớp hàm cũ, không gán KT_*. |
| `node tests/t241.js` | 3.328 Cây địa bàn: mặc định ☰ Gọn mọi tab, ▦ Chip, ⬆, mở lại app về PGD, 📌 ghim giữ địa bàn + kiểu, điện thoại. |
| `node tests/t242.js` | 3.328 Cây nhúng CAY: danh sách Xã / Điểm / Ấp / Tổ, 👪 Hộ vay, ⚙ Khai báo chung. |
| `node tests/t243.js` | 3.328 Thanh bên 2 cấp (nhóm, tô theo nhóm, GDX › Tra cứu KH › quay về, thu gọn) + thanh dưới điện thoại 5 nút + ☰ Thêm. |
| `node tests/t244.js` | 3.333 QT-18 thành viên chuẩn (bù 01/TV, có dư nợ = gốc), Tra cứu KH khung cố định + khối Tổ & địa bàn, bảng tổ của điểm GD theo Hội (cộng, ngưỡng 20–100), kết nạp gọi form Hộ vay, chip 7 màu. |
| `node tests/t245.js` | 3.334 Đợt 1 bố cục: dải chip mẫu cuộn ngang + ‹ ›, Số liệu / Khai báo xuống dòng tên mẫu, tiêu đề không lặp, nút xuất mờ gọn (Gửi 1 hàng), chip BC0437/0438 ở thanh khối KTGS, Tra cứu KH có sẵn danh sách, ô Xã gọn. |
| `node tests/t246.js` | 3.335 Tra cứu KH: dải tìm + lọc toàn trang, chip Tìm theo 9 loại (Tên KH, vợ/chồng, CCCD, mã KH, món vay, Số TK 105 từ Sao kê giả…), kiểu bảng ↔ thẻ, bấm dòng mở chi tiết. |
| `node tests/t246.js` | 3.335–3.336 Tra cứu KH: dải tìm + lọc toàn trang, chip Tìm theo 10 loại (Tên KH, Tổ trưởng, vợ/chồng, CCCD, mã KH, món vay, Số TK 105…), kiểu bảng ↔ thẻ, thẻ tổ (số TV QT-18, thành viên, nút), gợi ý tổ ở Tự nhận. |
| `node tests/t247.js` | 3.337 Tra cứu KH: ngày đến hạn tô màu (quá hạn / 30 / 90 ngày, GH), thẻ khách gọn 1 khung + bảng món vay không tràn ở 1366 và 1920 px, danh sách tình trạng chữ nhỏ cùng dòng tên. |
| `node tests/t248.js` | 3.338 🩺 Sức khỏe sao lưu: màu theo tuổi (≤ 2 / 3–7 / > 7 ngày, chưa có), chưa nối Drive, đếm file chưa lên Drive, mức xấu nhất, thẻ ở ⚙ › 💾 Sao lưu trước bảng 📸. |
| `node tests/t249.js` | 3.340 dữ liệu > 1 MB: bỏ bản sao localStorage, dấu chờ, mở lại trang đọc IndexedDB đủ 6.000 mục, không báo đầy; nhỏ lại → ghi localStorage như cũ. |
| `node tests/t246.js` | 3.335–3.344 Tra cứu KH: dải tìm + lọc, chip Tìm theo 10 loại, kiểu bảng ↔ thẻ, thẻ tổ (3.344: đầu thẻ 3 hàng có tên cột; bảng thành viên STT · mã KH sắp theo mã · CT · dư nợ · ngày vay · hạn trả · lãi tồn · TGTK, Đủ / Gọn, bấm CT / ▸, không tràn), gợi ý tổ. |
| `node tests/t246.js` | 3.335–3.345 Tra cứu KH: dải tìm + lọc, chip Tìm theo 10 loại, kiểu bảng ↔ thẻ, thẻ tổ (3 hàng có tên cột; bảng thành viên Đủ / Gọn, bấm CT / ▸; 3.345: cột Họ tên cân đối, khách không còn món ghi trong tổ / cho ra), gợi ý tổ. |
| `node tests/t257.js` | 3.347 tvChuan kỳ ngày không bù Mẫu 01/TV (kỳ tháng vẫn bù); Tra cứu dựng theo số liệu mới nhất (ngày). |
| `node tests/t258.js` | 3.348 📜 nhật ký đã lập / in: ghi từ hàng nút xuất, tiêu đề dự phòng, thẻ khách / tổ / hộp lọc, gộp máy khác theo id, 13 tháng, còn sau tải lại. |
| `node tests/t258.js` | 3.348–3.349 📜 nhật ký đã lập / in (ghi, tiêu đề dự phòng, thẻ khách / tổ / hộp, gộp máy khác, 13 tháng, còn sau tải lại) + nút `data-lenh="hop.dong"` đóng hộp. |
| `node tests/t246.js` | 3.335–3.350 Tra cứu KH + thẻ tổ (3 hàng, bảng thành viên Đủ / Gọn, cột cân đối, tình trạng khách không còn món + ngày tất nợ). |
| `node tests/t246.js` | 3.335–3.351 Tra cứu KH + thẻ tổ + bảng tổ (đủ mọi tổ, cột Thành viên sau Mã tổ). |
| `node tests/t258.js` | 3.348–3.353 📜 nhật ký đã lập / in (+ KTGS Mẫu 06 ghi tổ / hộ) + nút `hop.dong`. |
| `node tests/t259.js` | 3.355 nền báo cáo bảng `DANG_KY` + Danh sách nợ cần xử lý (khuôn in chuẩn, nhóm, Excel, nhật ký). |
| `node tests/t259.js` | 3.355–3.356 nền báo cáo bảng `DANG_KY` + Danh sách nợ cần xử lý + 🧩 Báo cáo của tôi (tự khai từ Mẫu 31, đối chiếu TW). |
| `node tests/t300.js` | 3.357 Sổ tổ viên / chốt sổ 31/12 (tvChuan + bù 01/TV, tiêu đề chốt tháng 12, chip Gồm, ngày tất nợ, hỏi trước khi xóa ô tháng 12). |
| `node tests/t301.js` | 3.358 năm sau dùng sổ chốt 31/12 (tvChuan gắn sổ, Sổ tổ viên, đối chiếu 01/TV lý do tất nợ năm trước, dựng sổ từ bộ tháng 12). |
| `node tests/t302.js` | 3.359 📅 dòng thời gian khách / tổ (tóm Mẫu 31 từng tháng, sự kiện vào / ra / chuyển tổ, tất nợ, QH, đổi tổ trưởng, khối ở thẻ khách + thẻ tổ). |
| `node tests/t302.js` | 3.359–3.360 📅 dòng thời gian khách / tổ (tóm Mẫu 31 từng tháng, sự kiện vào / ra / chuyển tổ, tất nợ — còn lãi tồn = chưa tất nợ, QH, đổi tổ trưởng; khối ở thẻ khách + thẻ tổ). |
| `node tests/t303.js` | 3.361 bản máy tính trên điện thoại Đ1: css/dt-may.css chỉ nạp ≤ 600 px, đầu trang / Lọc địa bàn gọn, chip vuốt ngang, máy tính 1440 không đổi. |
| `node tests/t304.js` | 3.362 điện thoại Đ2: thẻ khách món vay thành thẻ (CSS), ô kỳ chữ gọn, thẻ tổ không tràn ngang; máy tính 1440 không đổi. |
| `node tests/t305.js` | 3.363 nhật ký lỗi: bắt lỗi chạy + lời hứa, cộng dồn lỗi trùng, chip ⚠ ở chân trang, hộp xem / xóa, bỏ qua lỗi tải ảnh. |
| `node tests/t306.js` | 3.364 điện thoại Đ3: Hôm nay — ô lịch ≤ 36 px, sổ ngày trong màn hình đầu, không tràn ngang, đủ nút; máy tính 1440 không đổi. |
| `node tests/t307.js` | 3.365 Đ4 + sửa lỗi: bảng tổ vuốt ngang — ô tiêu đề góc không bị đè (điện thoại + máy tính 700 px), cột tên ≤ 42% bề ngang ở điện thoại. |
| `node tests/t308.js` | 3.366 Đ5: khung xem trước — điện thoại thanh 1 hàng, nút ≥ 34 px, ẩn ⏮ ⏭; chụm 2 ngón đổi mức phóng + chặn phóng cả màn hình; máy tính 1440 như cũ. |
| `node tests/t309.js` | 3.368 Tra cứu › Tổ trưởng: danh sách tổ đủ 7 cột không cuộn ngang ở 1280 / 1366 / 1920, mã tổ đủ, Hội viết tắt (title tên đủ). |
| `node tests/t310.js` | 3.369 tối ưu nạp: `slNen` / `slMoBang` mới = thuật toán cũ (giữ bản cũ để so), dò Mẫu 01/TV trong 100 dòng đầu vẫn nhận dòng tên cột ở dòng 30. |
| `node tests/t311.js` | 3.372 Đ6 điện thoại: thanh dưới Hôm nay · Tra cứu · Văn bản · Scan · Thêm, đầu trang gọn, Tra cứu gọn, ☰ Thêm có 📱 + ⏱ đo tốc độ (ghi Dựng kỳ); máy 1440 / 900 không đổi. |
| `node tests/t312.js` | 3.390: bộ lọc chuẩn — nút 🔎 Tìm tổ trên dải LỌC ĐỊA BÀN (5 tab), mở / gõ / Enter chọn tổ / Esc đóng, vẽ lại giữ mở khi có chữ, Tra cứu không 🔎 / chip trên dải, chip 📅 nguồn số liệu kỳ ngày (KTGS giữ chip cũ), điện thoại hàng lọc 1 dòng 5 tab + ô tìm hàng riêng — bộ `gianho31`. |
| `node tests/t313.js` | 3.391: báo cáo tổng hợp vừa 1 trang — biểu ngang 34 dòng / dọc 55 dòng có cờ `motTrang` co còn 1 trang (dọc giữ khổ dọc), 200 dòng sang trang 2 ở 8 pt, bảng ngắn không co thừa, SK_BC khai kqgd + thhd, Sao kê kqgd / thhd gắn cờ, danh sách không — bộ `gianho31`. |
| `node tests/t314.js` | 3.392: Sao kê báo cáo danh sách ở `js/76` (cắm rút) — có file: 18 báo cáo, thứ tự nhóm như cũ, 13 báo cáo `lap`, thiếu Mẫu 31 → trang nhắc (`skNen31`); rút file (chặn tải js/76): còn 7 báo cáo nhóm Thông tin tổ, mở Kết quả GD được, không lỗi trang — bộ `gianho31`. Nội dung từng báo cáo: t276. |
| `node tests/t315.js` | 3.394: Tổ TK&VV báo cáo trên hàng thao tác — bảng tổ có 🧩 Sổ tổ viên, không khối trên đầu; chọn tổ: chip DS hộ vay* · Nợ · TK 105 · Chia tách + 👁 Xem, bấm chip bật thêm (lưu), Xem mở đủ báo cáo; điện thoại chọn tới tổ ô ≥ 100 px — bộ `gianho31`. |
| `node tests/t316.js` | 3.395: Scan CCCD — hàng chờ Thẻ còn ảnh quá 30 phút → quét mới thì hỏi (Bỏ ảnh cũ / Giữ ghép tiếp), bỏ → chỉ ảnh mới, giữ → như cũ, quét liền tay không hỏi; Đọc số CCCD không dùng `SX_DOC` lượt trước — ảnh GIẢ. |
| `node tests/t317.js` | 3.396: lọc + sắp xếp cột bảng tổ Tra cứu KH (js/77) — hàng lọc 7 cột, bấm TV ▲ / ▼ / về gốc, xếp tên chữ Việt, lọc Xã (+ Hội), dòng Cộng theo lọc, TV dưới ngưỡng, ô tên gõ không dấu, vẽ lại giữ lọc, rút js/77 bảng như cũ — bộ `gianho31`. |
| `node tests/t318.js` | 3.397: KTGS gọn (js/78) — D1 thẻ con trong hàng 3 khối (chữ phụ ẩn CSS), D2 1 hàng thao tác (Tháng kiểm tra · số liệu · đã chọn), không hiện "Phạm vi", D3 nút Xem / Tóm tắt trên bảng, D4 ghi chú ⓘ, tích tổ vẽ lại vẫn 1 hàng, Xem mở hộp, Sau giải ngân / Mẫu 04, rút js/78 như cũ — bộ `gianho31`. |
| `node tests/t319.js` | 3.398: Kế hoạch năm chốt (khóa, chặn đổi tháng, ✏ Sửa nháp — Định kỳ vẫn bản chốt, Chốt lại → bản 2, ↶ Bỏ sửa, 📜 Lịch sử 2 lần) · khai báo Hội khóa (chặn ghi, ô chỉ xem, mauKH vẫn đổi), 📜 Nhật ký cũ → mới, ↶ Khôi phục · tên chip / nút mới · dòng đầu Hội – xã đúng chỗ — bộ `gianho31`. |
| `node tests/t320.js` | 3.400 (Tèo): tên chuẩn file gốc `<MÃ>_<YYYY-MM-DD>` (ô tháng / ô ngày), MÃ riêng từng loại, tên hiện + (anh đặt), xem trước "→ lưu tên" + báo lệch ngày Mẫu 31 ↔ Tổ trưởng, lần thay, sổ DANH_MUC_NAP.csv (BOM, 12 cột, không ghi lại khi không đổi), 🏷 chuẩn hóa tên tháng cũ (PATCH tên + mô tả) — bộ `gianho31`, Drive giả. |
| `node tests/t321.js` | 3.401 (Tèo QT-C-10 / 11): ấp của tổ theo MADP File Tổ trưởng (ghi đè Mẫu 31), món trực tiếp theo tổ cùng ấp → danh mục → GDXA tạm → chưa rõ, danh sách món lệch ấp / ấp nhiều điểm / món trực tiếp gán tạm, Kiểm tra kỳ nhóm 6 ⚠ — bộ `gianho31` + File Tổ trưởng giả. |
| `node tests/t323.js` | 3.403 CCCD dạng PDF (js/81): `scDoThe` 1 thẻ / trang, mặt sau sáng, 2 thẻ / trang, trang tài liệu không cắt; `scPDFThe`; chế độ Thẻ nhận PDF → 2 ảnh + nút + Thêm PDF; chế độ Tài liệu nhắc chuyển → bấm thành ảnh thẻ; PDF tài liệu không nhắc — PDF giả. |
| `node tests/t324.js` | 3.404 (Tèo QT-C-12): `skPhienTu` (ĐH 10 điểm 05 → 05 tháng sau, gộp điểm 23, trùng ngày, tháng 2), gia hạn, ưu tiên cột hệ thống, ⚠ lệch lịch điểm, món trực tiếp ngay sau ĐH, chưa có, chia khung ③, `toNap` gắn `o._ngGD` — bộ `gianho31`. |
| `node tests/t325.js` | 3.405 (Tèo): DOI_CHIEU_APP csv — BOM, dòng # ghi chú, 17 cột hợp đồng, 1 dòng 1 tổ + TT|thôn, tổng dư nợ / quá hạn = Mẫu 31, tiền nguyên, lưu Drive Số liệu/<tháng>/ (Drive giả), nút ⋯ Nạp & KT — bộ `gianho31`. |
| `node tests/t326.js` | 3.406 🗺 Địa bàn theo số liệu (js/81b): so ấp trước 07/2026 theo mã tổ, cây xã → điểm → ấp → tổ, lệch danh mục (đổi điểm / mới / không còn), tổ còn dư nợ không chuẩn (điểm khác, chưa rõ, ngoài DS tổ, điểm suy), dựng thật trên `gianho31`, ⟳ cập nhật / ↶ khôi phục, 📝 ghi chú + gợi ý, Kiểm tra kỳ mục mới. |
| `node tests/t327.js` | 3.407 ghi chú ấp / KP cũ (js/83): bảng 19 ấp theo mã, dòng Gia Lộc khi toàn PGD / Gia Lộc, nút 🏷 mặc định tắt → bật hiện ghi chú, chọn xã khác ẩn dòng, cờ gỡ, 🗺 Địa bàn 🏷 + gợi ý — bộ `gianho31`. |
| `node tests/t328.js [mã,…]` | 3.407 **phép thử chung** `tests/chung/truong_hop_mau.json` (TK 1; tên cũ `tests/teo/teo_ca.json`): mỗi trường hợp 1 trang sạch, nạp Mẫu 31 + File Tổ trưởng giả qua slDocFile → toNap → so đáp án (dòng file đối chiếu, ngày QH, lệch ấp, ấp nhiều điểm, không ghép DS tổ khác ngày, hàm). `CHO` = lệch chờ chốt (⏳). Kết quả ghi `QUY_TAC_SO_LIEU.md` mục 3. |
| `node tests/t329.js` | 3.408 Tra cứu: khách nhiều TK 105 — gộp danh bạ + Sao kê (số dư từng sổ, ngày mở), nhãn đỏ N TK 105, liệt kê + nhắc đóng, 1 TK không cảnh báo — `gianho31` + Sao kê giả. |
| `node tests/t330.js` | 3.409 QT-C-01 cộng sổ TK 105 (`slT105Them`) · Sao kê khách có từ 2 TK 105 · QT-C-09 File Tổ trưởng khác ngày vẫn ghép, Mẫu 31 là chính (ấp theo Mẫu 31) · toTenXa · nút tạm ⚖ so cách cũ / mới (js/84) — `gianho31` + Sao kê giả. |
| `node tests/t331.js` | 3.410 dọn theo dõi tổ (đã gỡ Diễn biến tổ, Biến động cả năm, dòng biến động, cột Mới vào / 105 tăng giảm, So cách; giữ chip Ra khỏi tổ, máy so tháng trước cho Hồ sơ tổ) · Số TK 105 bù từ Sao kê gần nhất — `gianho31` + Sao kê giả. |
| `node tests/t332.js` | 3.412 thứ tự dựng sẵn khi mở app: kỳ đang dùng / mới nhất → tháng liền trước → các tháng khác (ngầm, nghỉ 1 giây) — `toNap` giả ghi thứ tự. |
| `node tests/t333.js` | 3.412.1 đồng bộ cài đặt: lá rỗng của máy này (mặc định, vd `gdx.danhSachCanBo: []`) không đè giá trị trên Drive; máy đã khai vẫn ưu tiên; máy chưa sửa theo Drive. |
| `node tests/t334.js` | 3.413 R1 tab Tổ cấp phạm vi nạp tháng trước khi bấm chip Ra khỏi tổ (không nạp khi mở), cấp tổ giữ như cũ — `gianho31`. |
| `node tests/t335.js` | 3.414 nút tab Tổ qua bộ lệnh chung `data-lenh` (chip, chọn tổ, In / Excel / Cột / Ngưỡng) + Excel danh sách khách cấp phạm vi (`toExcelDSPV`) — `gianho31`. |
| `node tests/t336.js` | 3.415 Scan CCCD tổ trưởng khớp bảng tổ (CIF) → tên chuẩn CIF - Họ tên - CCCD, Lưu vào tủ gắn đúng người — `gianho31` + Danh sách tổ giả. |
| `node tests/t337.js` | 3.416 Tổ trưởng cũ (tra mọi File Tổ trưởng) lưu tên chuẩn + màn 👑 Kiểm CCCD tổ trưởng · tổ phó (đã lưu / thiếu, lọc tổ trưởng cũ, Excel) — `gianho31` + Danh sách tổ giả. |
| `node tests/t338.js` | 3.416.1 Quét nhiều CCCD: lưu tách — đã xác định vào tủ, chưa chắc → Chờ sắp xếp; đang đọc → chờ đọc xong tự lưu. |
| `node tests/t339.js` | 3.416.1 Thêm file: báo bước dò trùng · lưu · đọc chữ PDF trang i/n, thanh tiến độ theo bước (PDF giả). |
| `node tests/t340.js` | 3.416.1 Sửa bản quét: danh mục chưa khai tổ → tổ của ấp từ Mẫu 31 (`gianho31`). |
| `node tests/t341.js` | 3.419 Bản máy tính chạy không mạng: bộ đệm dt-sw.js cất khung app, tắt mạng vẫn mở (máy chủ tạm localhost). |
| `node tests/t342.js` | 3.420 Ô lệnh Ctrl+K: tìm tab không dấu, Tra khách / Tìm tổ, ↑ ↓ Enter, Ctrl+K lần 2 đóng (`gianho31`). |
| `node tests/t343.js` | 3.423 File đối chiếu Tèo: thu nợ mọi khế ước (kể cả tất nợ, tổ đã đóng), bù mã xã từ mã ấp, bỏ dòng TT\| toàn 0 (`gianho31` + dòng giả). |
| `node tests/t344.js` | 3.424 Bộ số chuẩn (js/87): chỉ tiêu giao ban theo điểm × Hội, kiểm tầng A, CSV dạng dài, so đáp án; kỳ trước QT-C-21 (dữ liệu giả C21-1). |
| `node tests/t345.js` | 3.425 Nháp Nội dung họp mẫu 08 (js/88): đề mục I–IV, bảng II.1 = bộ số chuẩn, QT-C-14, cách viết, ô vàng giao ban điền, xuất Word (`gianho31`). |
| `node tests/t346.js` | 3.426 Nháp TB kết luận theo phiên 08/GDX (js/89): đầu văn bản, ngày ký, I–IV, bảng, tồn tại, nơi nhận điểm phụ, kỳ trước so cuối tháng trước (`gianho31` + C21-1). |
| `node tests/t347.js` | 3.427 So file giao ban (js/90): đọc CSV hợp đồng, tự phân loại lệch A / B / C / D / ?, nút + hộp kết quả (`gianho31`). |
| `node tests/t348.js` | 3.429: Mẫu 06 sau giải ngân chọn Tất cả / Lần 1 (QT-C-15) — dữ liệu giả. |
| `node tests/t349.js` | 3.430: Mẫu 06A/TD (727) — kho mẫu, mỗi món 1 phiếu, tự điền từ Mẫu 31 giả, nút từ KTGS Mẫu 06. |
| `node tests/t350.js` | 3.433: tên xã bỏ dạng "Vay trực tiếp" (xaTenSach, danh bạ, Tra cứu, địa chỉ hồ sơ). |
| `node tests/t351.js` | 3.435: Tra cứu theo ô kỳ góc phải (mặc định mới nhất), ghi rõ kỳ. |
| `node tests/t352.js` | 3.436: QT-C-03 bổ sung — lãi tồn Mẫu 31 theo ngày bỏ lãi dồn khi đã GD phiên gần nhất. |
| `node tests/t353.js` | 3.437: nút đổi chữ ô Tên văn bản. |
| `node tests/t354.js` | 3.438: tag nguồn văn bản theo số hiệu + loại văn bản Trung ương. |
| `node tests/t355.js` | 3.439: Phân bổ KH — tải mẫu Excel nhập QĐ, nạp (lỗi / cảnh báo / trùng ghi đè). Tiện ích `tests/pb_gia.js` cho t252–t256. |
| `node tests/t356.js` | 3.440: Tra cứu › Tổ trưởng — cột CCCD tổ trưởng Đã lưu / Thiếu. |
| `node tests/t357.js` | 3.441: rà mọi File Tổ trưởng theo CCCD / CMND cũ / tên + ngày sinh. |
| `node tests/t358.js` | 3.443: Mẫu 10A khung 100 tổ viên 3 cột, phần II sang trang 3 (bản in + Word). |
| `node tests/t359.js` | 3.445: Scan bổ sung ấp cho bản đã gắn mã KH mà trống ấp (tổ → File Tổ trưởng → Mẫu 31 → mã thôn). |
| `node tests/t360.js` | 3.448: tên xã của tổ không hiện "Vay trực tiếp" (File Tổ trưởng → danh bạ → danh mục → Mã xã). |
| `node tests/t361.js` | 3.452: Mẫu 10B theo quy chuẩn 10A (chọn nhiều Về việc, bảng hộ vay Kết nạp, bầu thay tab, tách ô). |
| `node tests/t362.js` | 3.453: Mẫu 10C — Cho ra / Kết nạp, kết nạp từ tổ khác cùng ấp, nhớ chuyển, ＋ / − số dòng, Về việc chọn nhiều. |
| `node tests/t363.js` | 3.455: Khai báo riêng dùng chung (không dồn chữ, vạch màu nguồn), trực quan liên kết 2 chiều, bấm chữ bản xem trước, nút ⚙ mọi mẫu nền ô. |
| `node tests/t364.js` | 3.456: 10A số tham dự theo tỷ lệ (> 50%), IV tán thành (> 2/3), III gõ / chọn tên, UBND theo III, phê duyệt cả phần. |
| `node tests/t365.js` | 3.457: 10B, 10C số tham dự / biểu quyết theo tỷ lệ (> 50%, > 2/3), nhớ riêng từng mẫu, vẫn 2 trang. |
| `node tests/t378.js` | 3.489: Đ6 tab Tổ — ghi nhớ trong 1 lần vẽ (TO_KH_TAM) cho kết quả như không ghi nhớ; skNhomDH = công thức cũ. |
| `node tests/t379.js` | 3.490: Word mẫu nền ô theo style bản in (canh, thụt, cỡ, giãn dòng cố định, khung Mẫu số, bảng không data-w); mẫu khác không đổi. |
| `node tests/t380.js` | 3.493 Mẫu GDX theo VB 4368 (03, 06, 07, 09, 10, 11, 14, 15/GDX): chip mẫu, xem trước đúng Mẫu số + tiêu đề, dùng chung điểm / ngày GD / GDV · KSV · TT tổ GD với 12/GDX, ô trống để chấm, cảnh báo, nhật ký in, đếm trang khi in; mẫu cũ 04/TD · 12/GDX vẫn chạy. |
| `node tests/t381.js` | 3.494 Phân bổ KH: 07/KH · 08/KH (QĐ 4686) cạnh Biểu 07 cũ — chọn mẫu, chữ mẫu, khớp QĐ, đủ các thôn, khai báo riêng tách Biểu 07, Word; 📤 Tờ trình 09/KH — cộng dồn QĐ, KH QĐ gần nhất, đề nghị lưu, số dư = KH + đề nghị, in 2 trang. |
| `node tests/t380.js` (3.495) | 03/GDX: mặc định Phần II 1 + 8 dòng, vẫn 2 tờ. |
| `node tests/t382.js` | 3.496 Giao dịch xã: 👥 Tổ giao dịch khai tay + chip vai, 1 Tổ trưởng / GDV chính, đồng bộ 12/GDX, quy tắc VB 4368, PA 1/2/3, tổ hay dùng; 03/GDX Phần I, II tự điền, 2 tờ; 📘 Nhiệm vụ 6 vai, tên, 1 mặt A4 ở 8,5 pt. |
| `node tests/t381.js` · `t382.js` (3.497) | + bàn phím Enter / Tab (Tổ giao dịch, đề nghị 09/KH) · `pbToTrinh` (QT-20), `g4KiemTo` / `g4PaGan` (QT-19) thuần. Biến môi trường `T380_SNAP` / `T381_SNAP` / `T382_SNAP` = thư mục ghi bản in để so trước / sau khi dọn. |
| `node tests/t410.js` | 3.556 Bản photo CCCD / CCCD nhận PDF (js/81b): hộp chọn file có PDF + chữ nút (Tài liệu như cũ); PDF tờ photo nền xám 1 trang → 2 mặt thẻ đúng tỉ lệ, 2 trang → 4; PDF hỏng báo tên, ảnh kèm vẫn vào; 🪪 CCCD + PDF vẫn lối js/81 — PDF giả. |
| `node tests/t411.js` | 3.557 Rà soát gọn code: `PDFA` (mở File / ArrayBuffer, vẽ theo rong / canh / toiDa / xoay, PDF hỏng báo lỗi, `docChuPDF`); nút data-lenh mới gọi đúng hàm + tham số (số, chữ, đúng / sai, bật tắt, ô tích); hàm thay hẳn đã xóa — bản thay vẫn chạy, Quét gì? mở được. |
| `node tests/t426.js` | 3.578 Nạp cả bộ đọc song song (K1): xem trước đủ file đúng thứ tự, file hỏng báo riêng, ≤ 2 file cùng lúc, 1 blob luồng nền, đọc lại cùng số dòng. |
| `node tests/t428.js` | 3.593 A8 điểm GD theo Mẫu 31: tổ lạc → theo Mẫu 31 + báo Kiểm tra kỳ, tổ đúng giữ, tổ chưa có điểm / ngày mới, tổ hết dư nợ giữ, 2 điểm cùng ngày giữ file, món trực tiếp không đụng, đọc Ngày GDXA, Ma trận PDF hàng theo Mẫu 31; 3.594 loại phụ không vào Xóa bản theo ngày cũ / cột ngày Nạp & KT. |
| `node tests/t429.js` | 3.598 A11 mở app chỉ dựng sẵn 2 kỳ (bộ giả 11 tháng), tháng khác mở tới vẫn dựng, ⚡ Giữ sẵn có "2 tháng (mở app nhanh)" mặc định, chọn 12 tháng → dựng như cũ. |
| `node tests/t430.js` | 3.599+ A10 Nạp & KT gọn: nhóm Ⓐ Ⓓ Ⓚ gập mặc định, mở nhóm chỉ nhớ trong phiên, không mất dòng; ô gọn (3.600), kết quả kiểm tra gọn (3.601), thanh công cụ + ⋯ 4 phần (3.602), ô chỉ tiêu cơ bản 2 dòng (3.609). |
| `node tests/t432.js` | 3.616 cửa KHO.dsDaDung / boTinhLai / lamMoiBo; tab Tổ Thử lại, thanh trạng thái, Sổ tổ viên không đọc thẳng TO_KS. |
| `node tests/t431.js` | 3.612–3.617 ma trận số liệu chốt tháng: 3 bảng + tổng kiểm, KHO.maTran, ⟳ + chốt lại giữ bản trước, tự chốt khi Đạt / máy rảnh; Excel 4 sheet + nút tải + không phải rác; tên MA_TRAN_<ngày>, cửa KHO; A13 mở cột cần (Excel giống hệt), 1 bản _truoc. |
| `node tests/t434.js` | 3.618–3.619 A9c 10C từng tổ (tên giả): nạp tay + tự đồng bộ thư mục giao ban (Drive giả, chỉ đọc, mẫu theo thư mục, md5 đổi → thay), bảng tổ lọc DS giao ban + đối chiếu, Tra cứu KH mở bản app, rút js/99ib. |
| `node tests/t435.js` | T2 (TK 1, 05/12) bố cục bản in chuẩn 44 mẫu — bổ sung t179; ghi chuẩn: `node tests/t435.js --ghi <tên>`. |
| `node tests/t436.js` | 3.622 KPDF.dongBo (Drive giả): đọc sổ lỗi không ghi đè sổ Drive; gọi lúc đang chạy → chạy bù 1 lượt. |
| `node tests/t437.js` | 3.623 KQPDF.toCua (dữ liệu giả): cách mới = cách cũ từng dòng, đệm ẩn, thêm tổ dựng lại, nhanh hơn. |
| `node tests/t438.js` | 3.624 Đ1 slDayMeta (3 máy giả + Drive giả): tải sổ lỗi không ghi đè; máy 3 thấy đủ; lượt sau tự ghi. |
| `node tests/t439.js` | 3.625 DBN sổ số liệu (5 máy giả + Drive giả): ghi chen, lệch giờ, máy mới, xóa, lỗi liệt kê, cắm rút. |
| `node tests/t440.js` | 3.626 DBN sổ Ma trận PDF (5 máy giả + Drive giả): ghi chen, lệch giờ, xóa, máy mới, cắm rút. |
| `node tests/t441.js` | 3.627 DBN khối danh sách: KB2 ghi chen (máy B đóng app), lệch giờ, thùng rác lan, chặn xóa hàng loạt, cắm rút. |
| `node tests/t442.js` | 3.627 DBN cài đặt: ghi chen cùng file khối, lệch giờ, Lấy từ Drive, cắm rút. |
| `node tests/t443.js` | 3.628 Đ4 ma trận chốt 1 file, Đ5 trùng tên chọn bản sớm nhất, Đ6 không xếp hàng ghi đè, Đ7 giãn, đổi thư mục, nhật ký đồng bộ. |
| `node tests/t444.js` | 3.629 TĐ1: bộ đệm tuhoso-may không phình qua 3 bản (máy chủ tạm đổi ?v=), mất mạng vẫn mở. |
| `node tests/t445.js` | 3.630 công tắc đồng bộ chung (2 máy giả), 10C không năm, lọc Xã / Điểm / Hội, sắp cột; 3.631 đầu khung xem 1 hàng, 10C bỏ bảng tháng. |
| `node tests/t446.js` | 3.634 TIEN tiến độ việc chạy ngầm: chữ / % / thanh, nhiều việc, Đang chạy, xong / lỗi, việc nhanh không hiện, việc ngầm thật (Drive giả), điện thoại. |
| `node tests/t447.js` | 3.635 T3 DDOI: sổ thay đổi Drive — bỏ qua khi không đổi, quét khi máy kia sửa, quá 10 phút / lỗi / tắt / mất mạng quét đủ. |
| `node tests/t448.js` | 3.636 T1 SheetJS 0.20.3 trong repo: nạp, máy cũ tự nâng, mất mạng dùng bản cũ, sai dấu không nạp, luồng phụ + xuất / đọc lại. |
| `node tests/t449.js` | 3.637 xin lại quyền Drive theo cú bấm: việc ngầm không mở cửa sổ Google, hoãn + tự chạy sau khi có quyền, quyền sắp hết bấm thì xin trước, gộp lệnh đọc trùng. |
| `node tests/t450.js` | 3.638 HNAM theo dõi 1 hộ cả năm: tính nhiều tháng (vào / ra 105, suy luận trả bằng gì, dư nợ, từng món), khớp báo cáo 1 tháng, hộp / in / Excel. |
| `node tests/t463.js` | 3.664 In DS tổ A4 ngang: 12 cột, tuổi TT (NGAYSINHTT) / TP (danh bạ theo MATP, trống khi không phải khách), SĐT tổ phó, dư nợ tổ = tổng dư nợ Mẫu 31, dòng Cộng có dư nợ, TV / Có DN giữ cách cũ — File Tổ trưởng giả. |
| `node tests/t464.js` | 3.665 Mẫu 10A 2 cột 5 trang: khung 100 ô đánh số theo trang (1–30 / 31–100), ô trống chấm, Tổng số; 5 trang (II · 5. · III đầu trang) với tổ 0 / 30 / 90 / 100 / 105 người, không tràn; Word 2 bảng 4 cột + 4 ngắt trang. |
| `node tests/t470.js` | 3.671 Scan bản khôi phục: đồng bộ xóa hẳn ở máy kia bỏ ảnh trong máy (2 thứ tự), khôi phục ở máy kia giữ ảnh, tên tạm cột Tên, lọc ♻ Bản khôi phục, ⧉ trùng CCCD + Sắp xếp không tự xếp, nút trên thanh Chờ sắp xếp. |
| `node tests/t471.js` | 3.672 ☁ Nối lại bản khôi phục từ Drive: đọc tên file (mặt, (n), PDF), kế hoạch ghép theo số CCCD (nối / nhiều bộ / không file / không số / Tài liệu / file đã thuộc bản khác), hộp xem trước + Nối (tên Drive, PDF + 2 mặt, bỏ ♻, không đẩy lại), chỉ đọc Drive, nút trên thanh. |
| `node tests/t473.js` | 3.673 🪪 Scan CCCD: sổ tra (mã KH / CCCD / tên, tổ trưởng mới / cũ), ghép 2 mặt, lưu (giữ cũ / dùng mới → Thùng rác, tên file theo số CCCD), Dựng lại từ Drive (bổ sung / thêm / khớp / trùng / đã xóa, chỉ đọc), chốt chặn nhận / gửi, kiểm khi mở, ✓ Tra cứu KH, tab + nhóm Tủ tài liệu. |
| `node tests/t474.js` | 3.674 🪪 Scan CCCD giao diện mới + QUET: thanh nút, Bảng 6 cột + huy hiệu gọn, chip đếm, LỌC ĐỊA BÀN dùng chung, TT còn thiếu CCCD → Quét gán đúng người, tờ photo → 1 người, ✏ Sửa / khai báo (k.tay giữ, khác ⚠, đổi tên → canDay), Khai chung tổ, Khung xem ↑ ↓, Danh sách / Cây, Xóa → Thùng rác, sắp cột + nhớ kiểu xem. |
| `node tests/t474.js` | 3.674–3.675 🪪 Scan CCCD giao diện mới + QUET: thanh nút, Bảng 6 cột + huy hiệu gọn, chip đếm, LỌC ĐỊA BÀN dùng chung, TT còn thiếu CCCD → Quét gán đúng người, tờ photo → 1 người, ✏ Sửa / khai báo (k.tay giữ, khác ⚠, đổi tên → canDay), Khai chung tổ, Khung xem ↑ ↓, Danh sách / Cây, Xóa → Thùng rác, sắp cột + nhớ kiểu xem · ⑬ màn hẹp. Từ 3.693: cách hiện gọn (dải ⏳ chờ khai, cột Mã KH · Họ tên · Ấp · Tổ trưởng · Ngày · Trạng thái · Lưu, chip gọn, nhãn ⓘ, tổ trưởng lưu lúc quét). |
| `node tests/t475.js` | 3.676 🪪 Scan CCCD ✏ Sửa bản quét: 2 cột + ảnh 2 mặt, khung App đọc từ thẻ, tra Mẫu 31 / DS tổ trưởng các kỳ → Chọn, Xã › Điểm › Ấp → tổ, Ctrl+Enter, thay mặt thẻ giữ ô đang gõ, lọc xã / ấp bản chưa có tổ, 💾 Xuất file. |
| `node tests/t476.js` | 3.677 🪪 Scan CCCD nhận tổ trưởng: Mã TT trống (không vay / tất toán) theo số CCCD, mất số 0 đầu, CMND cũ trên thẻ, họ tên + ngày sinh, trùng tên cùng tổ → ⚠ không tự gán, Mã TT khác mã KH, TT cũ, chip thiếu, lúc quét, ✏ › 👑 Chọn giữ số. |
| `node tests/t477.js` | 3.678 🪪 Scan CCCD luật gán tổ (TT → tổ mình · còn vay Mẫu 31 mới nhất → tổ · hết vay / TT cũ → chỉ ấp) + ✏ Sửa cây LỌC ĐỊA BÀN 'sccs' (chọn sẵn, không đổi lọc tab) + 💡 gợi ý (tổ cũ, ấp theo địa chỉ thẻ) + chọn tổ / tới ấp / Bỏ. |
| `node tests/t478.js` | 3.679 🪪 Scan CCCD bản trùng: nhóm theo mã KH ⇄ số CCCD (Mẫu 31, DS tổ), người khác không gộp, chip ⧉ + huy hiệu + lọc cạnh nhau, Gộp giữ bản có ảnh + bổ sung tên / mã KH / file Drive, lúc quét nhận bản theo mã KH, Dựng lại Drive không thêm trùng. |
| `node tests/t480.js` | 3.680 🪪 Scan CCCD quét theo luồng tab Scan cũ: ① Chỉnh (người × 2 mặt, ảnh gốc khung, chạm đổi chỗ giữa 2 người → tra lại, ▲▼ người, ⇄) · ② Xem PDF thẻ · ③ 5 việc (In / Lưu máy / Gửi / JPG / Lưu) · Lưu: đủ người rõ lưu luôn + dọn ảnh tạm, chưa rõ giữ hàng. |
| `node tests/t481.js` | 3.681 Thanh bên vẽ 1 lần đủ mục: không lần vẽ nào thiếu 🪪 Scan CCCD / 🗂 Ma trận PDF, Scan CCCD sau Scan, bấm mở tab. |
| `node tests/t482.js` | 3.682 🪪 Scan CCCD Tra trong hộp Sửa: vay + TT cũ / TT hiện tại cùng số / mã → 1 dòng đủ nhãn; Chọn đúng tổ / vai; TT không có Mẫu 31 vẫn dòng riêng. |
| `node tests/t483.js` | 3.683 QUET đọc PDF nhiều trang (CCCD 2 thẻ / trang → 4 ảnh; photo mỗi trang 1 tờ) · ảnh thường 1 ảnh · Scan CCCD thanh chọn 💾 Lưu PDF / ☁ Lên Drive. |
| `node tests/t484.js` | 3.684 Scan CCCD rà: thẻ hết hạn ⏰ · số lệch bản lưu · Mẫu 31 còn CMND cũ · bản khớp không báo · chip 🔎 Cần rà đếm / lọc · ⋯ Rà bản chưa đọc · Dừng. |
| `node tests/t485.js` | 3.685 Quét CCCD ở form lưu như Scan CCCD: chưa có mã KH → khóa số, tên thật, tên Drive "số - Họ tên - CCCD"; có mã KH như cũ; dòng nhắc nơi lưu. |
| `node tests/t486.js` | 3.686 Tab Scan không quét CCCD: Quét gì? có nút sang Scan CCCD; nhớ cũ → Tài liệu; dán ảnh → Scan CCCD. |
| `node tests/t487.js` | 3.687 Gỡ 🔎 Rà CCCD cũ: không nạp js/42, hàm dùng chung còn, Quản lý không còn Rà, 🧹 Dọn ảnh ở ⋯ Scan CCCD. |
| `node tests/t488.js` | 3.688 Lập chỉ mục bỏ qua kho riêng; khay chờ bỏ nhanh (kho riêng / đang hiện); Sao lưu nhận lại thông tin văn bản dựng lại, không trùng. |
| `node tests/t488.js` | 3.688–3.689 Lập chỉ mục bỏ qua kho riêng; khay chờ bỏ nhanh (đầu khay + thanh dưới); Sao lưu nhận lại thông tin văn bản dựng lại, không trùng. |
| `node tests/t489.js` | 3.690–3.691 Gỡ văn bản KQGD (13/GDX, trống số hiệu, file kho Ma trận PDF) khỏi tab Văn bản; gỡ dòng thừa Lập chỉ mục ở Scan CCCD; bản thật giữ, không gọi Drive. |
| `node tests/t490.js` | 3.692 Nhật ký đồng bộ chặn mất hàng loạt theo từng ngăn (không rác / không dấu xóa); xóa vào rác, gỡ có dấu xóa, mất ít vẫn đẩy. |
| `node tests/t491.js` | 3.694 Hôm nay › ▤ Dòng: việc chưa xong các ngày trước (≤60 ngày) tự mang sang hôm nay, giữ ngày gốc, báo số; việc xong / quá hạn / dòng trống ở lại; xem ngày cũ không chuyển; không mang trùng. |
| `node tests/t492.js` | 3.695 Hôm nay › 📜 Tất cả ghi chú (nhóm ngày, tìm, mở ngày) · ♻ Tìm ghi chú đã mất (sao lưu, Drive giả: lich.json phiên bản cũ, file thay đổi) · sao lưu đầu ngày mang ghi chú + Lấy lại · 3.696 📥 gom tất cả về hôm nay (↶, ↩ trả về). |
| `node tests/t493.js` | 3.698 (mở rộng) + cờ `mau31Moi` (Mẫu 31 mới / cũ) + đếm khách có sổ 105 · số tổ, báo ở ô Kiểm tra bảng xem trước. |































































































































| t382 (3.511) | Tổ giao dịch: ô chọn từ danh sách khai báo cán bộ, loại trừ. |
| t243 (3.540) | Thanh dưới 5 nút kiểu cũ (GD xã · Số liệu · Hồ sơ) thử ở cỡ máy tính bảng 700 px — 390 px là thanh điện thoại mới (t311 / t401). |
| t401 (3.535) | Điện thoại 360 / 390 / 430: Tra cứu KH (1 ô tìm ở đầu, lọc gọn bấm mở, 📞 Gọi), Văn bản thẻ gọn, xem VB "📤 Gửi trang này" tách đúng 1 trang + "📤 Gửi cả VB"; máy tính 1366 không đổi. t193 / t262 / t266: vào bản gọn qua ☰ Thêm › 📱 (nút 📱 nổi ẩn). 3.536: + VB đã xem giữ trong ngày — dọn đúng bản trong máy (chỉ điện thoại). 3.537: + nạp màn rộng rồi thu về 390 tự khởi động; không JS thì lọc hiện đủ. 3.541: + lọc gọn Tổ / GDX / KTGS, chip GDX 1 dòng, vuốt đổi tab, vuốt đóng hộp. 3.542: + nhóm chip Tổ / KTGS 1 dòng. |
| t402 (3.545) | A4 nhắc bản mới: máy chủ tĩnh tại chỗ, giả `js/02-nen.js?kiem_ban=1` bản mới / bằng / mất mạng — dải `#dai-ban`, Để sau, ⟳ Cập nhật ngay tải lại, 📤 File đối chiếu bị chặn khi bản cũ; file:// không hỏi. |
| t403 (3.546) | A1 🧪 Kiểm mốc vàng (`MVG`): đáp án = file đối chiếu app tự lập (dữ liệu giả) → khớp tuyệt đối (bỏ dòng `#`); sửa 1 ô / bớt 1 món → đúng số chỗ lệch, chi tiết gập; mốc không có trong kho → báo; tách CSV ngoặc kép; nút 🧪 cạnh 📤. |
| t404 (3.548) | Đợt 2: A2 ✓ Đạt / ✗ Chưa ở Có gì mới · A3 che số dài / email · Drive giả 2 máy ghi `_Hệ thống/may_that.json` không đè nhau · E1 2 tab cùng máy → tab sau chỉ xem, "Dùng tab này" đổi vai (qua http, cờ `tuhoso_e1_thu`) · E2 tự xin lưu bền. |
| t405 (3.549) | C5 CLT02: file "Mẫu số 02/CLT" GIẢ dựng từ tổ gianho31 — nhận theo nội dung (tháng / định kỳ, xã), ô riêng `cltT_<MÃ>` / `cltDK_<MÃ>`, tên chuẩn, số dấu phẩy, xếp loại, báo tổ không ghép, thẻ tổ hiện CLT02, file thiếu dòng kỳ báo lỗi. |
| t406 (3.550) | Đợt 3: E6 manifest + biểu tượng + thẻ link · F5 mọi `100vh` qua `--vh` (= 100dvh) · F2 `docs/mau-giao-dien.html` khớp HTML `GD.*` đang sinh (đổi mảnh → sinh lại trang: chụp `GD.nut/hang/o/chip/kv` như mục F2 changelog 3.550). |
| t407 (3.551) | E3: CSP — không vi phạm khi nạp Excel (luồng nền), dựng / đọc / vẽ PDF, qua 8 tab (trừ eval thử của pdf.js); dấu vân tay thư viện đúng / sửa 1 byte bị từ chối; script nguồn lạ bị chặn. |
| t408 (3.552) | F7 phím Tab có viền 2px, bấm chuột không · ô tích theo màu app · F8 ô số `td.s` tabular-nums. |
| t409 (3.554 · 3.555) | 🗑 Xóa bản theo ngày cũ gồm sao kê theo ngày (TK 104 / 105 / phân kỳ) không phải cuối tháng + có bản mới hơn; giữ cuối tháng + bản mới nhất; nút hiện khi chỉ còn sao kê cũ; 3.555 nút 🗑 trên tiêu đề cột ngày cũ xóa đúng ngày đó. |
| t410 (3.558) | C2 Phiếu chuẩn bị phiên GD: báo cáo `pph` nhóm Nợ đến hạn, mỗi điểm 1 trang, ngày phiên = GDXA kế tiếp, mục II–III khớp `skBCDH` gốc lọc theo tổ điểm (3 món đến hạn giả), mục IV, không đổi C.tu / C.den. |
| t412 (3.560) | Danh sách văn bản js/10 + 11 data-lenh: bấm dòng chọn + tô sáng; ⋯ / ⭐ / 🔗 không chọn dòng; dạng bảng bấm dòng mở, ⋯ không mở; không còn onclick ở dòng. |
| t413 (3.561) | Bỏ onclick: khung tab (+ Thêm hàm, kiểu xem, chip lọc), Khác / Quét rác (danh sách hàm), Biểu mẫu (dòng + nút + bộ), cây địa bàn, khung xem PDF (lật, ô số trang, zoom, ⊡). |
| t414 (3.562) | Bỏ onclick: danh mục (js/19), KTGS 👁 Xem trước nhận hàm + 2 mặt (js/22b), hộp hỏi / tag / Hôm nay / chip / hướng dẫn (js/06), Cần xử lý + lịch việc + kiểu chữ sổ (js/04b3). |
| t415 (3.563) | QH / khoanh / KHĐ tính từ Mẫu 31 (file chỉ đối chiếu); khoanh lấy ngày hiệu lực + nguyên nhân từ file NK; Sao kê ghi đối chiếu; Kiểm tra từng món NQH / NK; Sao kê Nợ chuyển QH trong tháng (đã thu hết, Mới, tóm tắt Xã › Hội). |
| t416 (3.564) | Ma trận món chuẩn (js/98): Sao kê Bảng món chuẩn (1 món 1 dòng, dòng nguồn), KHĐ = tự tính, 105 cộng mọi sổ, khoanh từ file NK; 🧩 Báo cáo của tôi thêm cột 3 kiểu gộp; rút js/98 vẫn chạy. |
| t417 (3.565) | 10C mới (js/99): nạp DS kiểm tra 10C giả (2 sheet, ngày "Cập nhật"), cột 10C mới sau CCCD ở bảng tổ Tra cứu KH (2 bản / 1 / Thiếu, Cộng, lọc), hộp chọn bản, in DS tổ, ma trận, bản mới hơn thay bản cũ. |
| t418 (3.566) | Nạp PDF hệ thống: KQGD 13/GDX + mẫu cũ (so le), CLT02 PDF = Excel, PDF lạ, đối chiếu KQGD ↔ Mẫu 31, hộp đến chỉ tải, rút js/99b. |
| t419 (3.567 → 3.570) | Ô Sao kê KHĐ (js/99d): bố cục ô, B1 số món 3 kỳ + chỉ tiêu −30% / quý, đổi %, B2 cột tháng ▲▼, B3 tổng + món thoát / mới, B5 nguy cơ đúng luật KHĐ, (3.572) phân nhóm A/B/C, sổ theo dõi, lọc xã, rút js/99d. 3.576: số tháng lãi theo lãi suất %/năm (QT-C-23). |
| t420 (3.570) | Ô Nợ quá hạn / Nợ khoanh (js/99e) + thu nợ đến hạn: dư nợ QH + tỷ lệ + chỉ tiêu min(31/12, 0,08%), B2, B3, khoanh −5%, hết hạn khoanh 120 ngày, kết quả thu nợ đến hạn (ước tính), rút js/99e. |
| t421 (3.571, 3.575) | Ô Chỉ tiêu VB 180 (js/99f): đứng đầu, KHĐ / tỷ lệ QH / tiết kiệm / lãi tồn so 31/12 / món GN mới có lãi tồn Toàn PGD đúng, đủ hàng mọi điểm, cột Số chỉ tiêu đạt, rút js/99f. |
| t422 (3.573) | Ô Kết quả giao dịch (js/99g): bố cục ô, theo Hội = tổng dư nợ Mẫu 31 chốt + tỷ trọng 100% + số tổ, biến động tháng trước = Mẫu 31 T7, KQGD chi tiết vẫn lập, rút js/99g. |
| t423 (3.574) | Tự quét hộp đến (js/99h, Drive giả): nút bật, thiếu quyền không bật, quét chỉ PDF/Excel, dòng báo dưới thanh 1 hàng, Nạp chỉ GET → xem trước, đã thấy / md5 đổi, thư mục thêm, rút js/99h. |
| t424 (3.577) | Khung xem báo cáo dài (bộ giả lớn gia31): 20 trang đầu + báo khoảng N trang, cắt dòng > 400 KB, 🖨 In nạp lại bản đủ rồi in, ước số trang ± 5%, Xem đủ, khung in ẩn không cắt, báo cáo ngắn không báo, bản < 400 KB > 20 trang In dựng đủ. |
| t425 (K5, 28/11 — không lên số bản) | **Kiểm logic "khớp tổng"** (bộ giả gianho31 + 12 món QH, lãi tồn thêm trong trình duyệt): mọi báo cáo Sao kê chạy không lỗi ở toàn PGD và 1 xã; THHD, Bảng món chuẩn, theo chương trình, KQGD theo Hội = tổng Mẫu 31 (dư nợ / QH / khoanh / lãi tồn); QH và khoanh khớp 4 báo cáo; KHĐ khớp 5 báo cáo + THHD; CT180 tỷ lệ QH. |
| t433 (K5 phần 2, 05/12 — không lên số bản) | **Kiểm logic 5 báo cáo trước ra rỗng** (gianho31 + dòng Mẫu 31 T8 thêm trong trình duyệt): cgn đủ 3 KU chưa giải ngân + ghi chú quá 1 tháng; m105 khách giải ngân chưa có sổ 105, số tiền khớp; tk0 đủ 3 trường hợp ① ② ③; noxh món NOXH + cộng dư nợ = Mẫu 31; pkto kỳ tới 9/2026, số tiền gốc kỳ = dư nợ / số kỳ còn lại. |
| t435 (T2 `KY_THUAT_MOI_0512.md`, 05/12 — không lên số bản) | **Bố cục bản in chuẩn** — bổ sung t179: dựng ĐỦ trang in 44 mẫu khóa (`chuan_lay.js` thêm `trang` = bản có CSS, qua `inChuan` như khi In), đo vị trí / cỡ mọi dòng chữ + chiều cao trang, so `tests/chuan/bocuc.json` (lệch ≤ 1 px bỏ qua). Bắt sửa CSS chung làm chữ dời / nhảy trang mà t179 (so ký tự phần thân) không thấy — thử `letter-spacing` 0,2 px ở TR_CSS: 39 / 44 mẫu báo. Ghi lại chuẩn mẫu anh duyệt đổi: `node tests/t435.js --ghi <tên>` (cùng lúc `chuan_tao.js <tên>`). |
| t427 (3.579–3.612) | 🗂 Ma trận PDF (js/99i, PDF KQGD giả): mục ở Tủ tài liệu, xem trước tên máy xuất → tên chuẩn (có tên điểm) · điểm · ngày, PDF lạ báo lỗi, Ghi → ô tháng 2 ngày, nạp lại → Trùng, xem PDF blob + tên máy xuất, Đối chiếu → kqgd31, CLT02 (tên chuẩn T / ĐK, hàng xã, ô T + ĐK, Excel báo tải), ⚠ lệch ngày tên file / trong file, chip mẫu + ✕ đóng + ô + (3.586), điểm GD cũ trong nhóm xã / năm sau tự bỏ (3.587), Nạp & KT chặn file phụ + chip 10C (3.588), ưu tiên PDF (3.589), ngày trong tên file có thật (3.591), hộp đến → ma trận (3.592), KQGD kho riêng + chuyển 1 lần (3.596), ma trận là tab (3.605), CLT02 kho riêng (3.607), ô CLT02 viên đôi T │ ĐK (3.608), rút js/99i. |
| `tools/kiem_pr.sh` (3.546 B4) | Chạy trên GitHub mỗi PR (`.github/workflows/kiem-pr.yml`): `bash tools/kiem_pr.sh <phần> <số phần> <mốc main>` — chọn phép như hồi quy theo đổi nhưng so mốc của main, trượt chạy lại 1 lần. |
| t382 (3.510) | Tổ giao dịch khung cố định: thứ tự ô vai, gõ tên vào ô, kiêm, × bỏ, bàn phím. |












| (3.492) | `t358` Word 10A khóa trang (2 ngắt cứng, hàng Word − 0,5 mm). |
| (3.491) | `t379` + 07b bảng theo cỡ chữ trên bảng, BBLV khối giữ liền. |
| t366 (3.488) | + khung xem: .tr-nd không cắt mép trên (dấu chữ hoa dòng đầu), vẫn cắt mép dưới. |
| t366 (3.487) | BBLV gạch tiêu ngữ = kẻ liền (hsoKe), vẫn 1 trang. |
| t377 (3.486) | + Hồ sơ vay lọc tới Hội (chưa chọn tổ): bảng chọn món cả Hội, Tích hết → in gộp đủ hộ. |
| t207 (3.485) | + scan BBLV / 06A → thư mục Hồ sơ vay, tên giữ chữ cũ. |
| t377 (3.484) | + in 1 lần cả danh sách nhiều tổ: Hồ sơ vay chế độ nhiều tổ, bản in gộp đủ biên bản, Về từng tổ. |
| t377 (3.483) | + nút 📄 BBLV / 06A ở tab Tổ: nhiều tổ → hộp chọn tổ; 1 tổ → mở thẳng; Hồ sơ vay tích sẵn đúng món theo loại nợ. |
| t377 (3.482) | Tab Tổ: 3 chip Nợ quá hạn · Nợ khoanh · 3 tháng KHĐ riêng — số chip = số khách, lọc đúng ở toàn PGD và 1 tổ. |
| (3.481) | t179 chuẩn khóa gdx_m04 / gdx_m12 ghi lại (bỏ nền tiêu đề). |
| (3.480) | t366 BBLV mặc định 1 mặt, bấm ô In 2 mặt vẽ lại xem trước. |
| (3.479) | t373 thêm tên xã hoa đầu từ khi File Tổ trưởng ghi chữ hoa. |
| (3.478) | t376 đứt chuỗi QĐ (lõi + màn). |
| (3.477) | không thêm phép — tab Tổ (t207, t335 …) giữ kết quả. |
| (3.476) | t375 lưới an toàn data-lenh (16 tab); phép thử phát change / input lan lên. |
| (3.475) | t374 nút đã chuyển data-lenh (menu chuột phải, Nạp & KT) gọi đúng hàm cũ. |
| (3.474) | t127 / t129 chọn nút Nạp & KT theo `data-lenh`. |
| (3.473) | không thêm phép — t179 (bản in chuẩn) + chụp 172 trạng thái trước / sau giống hệt. |
| (3.472) | không thêm phép — t330 / t350 / t360 / t373 giữ kết quả với lõi chung `slXaTenTu`. |
| (3.471) | t255 bảng cơ bản Diễn biến (khối nguồn, xếp, tách QĐ, chọn nhiều xã, Excel Bang KH). |
| (3.470) | t373 tên xã theo mã xã khi Mẫu 31 ghi "… Vay trực tiếp" (gộp điểm GD). |
| (3.469) | t372 QĐ 0 xã nhập ở ＋ QĐ mới, sửa thêm xã. |
| (3.468) | t370 đối chiếu dòng PGD chỉ cột điều chỉnh. |
| (3.467) | t372 dòng thời gian QĐ (lõi + giao diện), QĐ không giao cho PGD. |
| (3.466) | t371 sửa QĐ linh động (sửa nhanh, đổi mã / thêm / bỏ khối, ghép xã, QĐ kế tiếp, so sánh đọc lại). |
| (3.465) | t369 lõi đọc danh mục QĐ (node); t370 Đọc QĐ PDF / Excel DANH_MUC / nhập tay theo chương trình / xem 2 kiểu. |
| (3.464) | `tests/rac.js` đo hàm không tới được / trùng (acorn) — `kiem.py` thước đo mã rác. |
| (3.463) | t368 Mẫu 11 mới / cũ: chữ in sẵn = file gốc, chuẩn 10A, nguồn tổ trưởng; t181 11 / 11cu nhóm chữ liền; t179 ghi lại chuẩn 11. |
| (3.462) | t367 cổng gắn mẫu hsoMauGan + rút file mẫu. |
| (3.461.9) | t366 8 tình huống; t181 bỏ so bản mẫu BBLV. |
| (3.461.8) | t366 câu tình huống mới. |
| (3.461.7) | t366 ý tờ mẫu gọn. |
| (3.461.6) | t366 thêm ý Cả 3 tình huống. |
| (3.461.5) | t366 thêm ý bản mẫu 3 tình huống. |
| (3.461.4) | t366 thêm ý STT theo hộ, câu thành viên Tổ. |
| (3.461.3) | t366 thêm 5 ý bảng chọn (khung cuộn, 1 dòng, lọc, bấm dòng, ẩn Số KU). |
| (3.461.2) | t366, t181, t179 chạy lại; hồi quy đủ (đổi bộ in chung). |
| (3.461.1) | t366 thêm ý In 2 mặt. |
| (3.461) | Mới `t366` (BBLV, HSN, 06A nhiều phiếu); t163 / t170 / t204 14 chip; t181 thêm 06a, bblv nhóm DUNG. |
| (3.460) | t358 / t364 tên nút `hst.*` / `hstl.*`; t364 thêm ý chuyển tỷ lệ cũ. |
| (3.459) | `t364` + địa chỉ phê duyệt 3 dòng, nút tên + ngày, III chấm thẳng cột, tiền dấu chấm, chấm kín dòng, tên dưới chữ ký theo dòng trên; `t358` ô tách mới. |
| (3.458) | `t364` + Kiện toàn → phê duyệt "được kiện toàn", nút giữ "thành lập". |
| (3.454) | `t358` + khóa trang 3 ("b) Tổ phó") / trang 4 ("III."), tên dài → bớt hàng khung / thu chiều cao hàng, vẫn 4 trang. |
| (3.451) | `t253`, `t256` — Thông báo KH dư nợ giãn tiêu đề, gọn số. |
| (3.450) | `t358` + khung tên không thụt gấp đôi, III a / b cùng tab, ⌨ họ tên. |
| (3.449) | `t358` + bảng hộ vay TT / TP, tab chức vụ, tách ô, kẻ tiêu đề; `t163` Tổng số + TT / TP. |
| (3.447) | `t358` + ngày họp in đúng. |
| (3.446) | `t358` thêm: cỡ 13 / tiêu đề 15, chữ điền liền, tên hoa đầu từ, ô chọn Về việc / tháng-quý, Chọn nhanh. |
| (3.444) | `t358` cập nhật: 10A 4 trang, chừa chỗ ký, tên dài thu chữ. |
| (3.442) | `t357` + đối chiếu chủ TK 104. |
| (3.434) | `t244` khối tổ: mã tổ ở dòng tiêu đề. |
| (3.432) | `t192` kiểm mục hướng dẫn thử + đã bỏ trong Có gì mới. |
| (3.431) | t349 + kỳ mặc định 06A; t328, t343, t347 đổi tên hàm `slDCGBTinh`. |
| (3.428) | Bỏ tên Tèo — chữ nút trong `t325`, `t344`, `t347` sửa theo. |
| (3.422) | Tăng tốc mở lại app — hồi quy đủ 222/222. |
| (3.421) | Rà bố cục: cuộn ngang khổ 1280 — dò tự động 15 màn × 4 khổ (nháp phiên), so ảnh `tools/chup_man.js`. |
| (3.418) | D2 Tra cứu data-lenh — phép Tra cứu / thẻ tổ / dải tab con đạt. |
| (3.417) | Công cụ: `python3 tools/css_chet.py` (dò / `--xoa` CSS chết) · `node tools/chup_man.js` (chụp 16 màn, `--so` so 2 lần chụp). |
| (3.416.5) | Thẻ tổ Lưu ý xuống dòng, ngày số liệu — `t246` sửa theo. |
| (3.416.4) | Thẻ tổ chip lãi tồn — `t246` +1 ý. |
| (3.416.3) | Thẻ tổ kẻ ô — `t246` sửa theo. |





| (3.389.2) | Chỉ CSS. |
| (3.389.1) | Thử goiCauNoi bằng node trong lượt sửa. |
| (3.389) | t147 thêm nút 📋 Chép. |
| (3.388.3) | Chỉ CSS. |
| (3.388.2) | Chỉ CSS. |
| (3.388.1) | Chỉ CSS. |
| (3.388) | Chỉ CSS + nhãn nút. |
| (3.387) | Hồi quy chỉ còn `doi` / `tat`; t105 đếm `.sk-bc2`. |
| (3.386.2) | t276 chụp lại b105. |
| (3.386.1) | t276 chụp lại b105 (chữ nhỏ). |
| (3.386) | t205 nới tên ngắn báo cáo THHD (màn xem chỉ ghi tên ngắn). |
| (3.385.1) | t276 chụp lại `dh` (khổ dọc mặc định). |
| t279 | (3.385) Sao kê theo nhà đầu tư: ô chọn sổ sẵn mã NĐT, chia NĐT › CT › tổ, tổng khớp Mẫu 31, chọn 1 NĐT, lọc địa bàn, tên NĐT, 👁 Xem (8). |
| (3.384.1) | `tests/tro_thxem.js` (thXem chuyển khỏi app) cho t105 / t148 / t196; t192 canh 9 hàm đã gỡ; hoiquy bỏ N1, t114 bỏ 2 ý ktDsLTC. |
| (3.384) | t158 sửa ý cột Tự động (hết chỗ thì không thêm là đúng). Hồi quy theo đổi: `tools/hoiquy_pt.py` + `hoiquy.sh … doi`, mốc `tests/hoiquy_moc.json`, bảng `docs/DA_CHOT.md`. |
| t278 | (3.383.7) Lọc địa bàn: đổi cấp cao → cấp thấp về Tất cả, dải tiêu đề, 📌 từng ô; Tra cứu: dòng cộng cấp lọc cuối, nút 📊 Biến động TK 105 (9). t241 viết lại: mở lại app giữ địa bàn / ghim từng ô / Về ghim. |
| (3.383.6) | t141: tìm tổ đã đóng không ra; có DS → tổ còn dư nợ không trên DS cảnh báo, dư nợ 0 không trên DS ẩn; thiếu DS → còn TK 105 = cần đóng (35). |
| (3.383.5) | t277 +2: danh sách tổ có dòng cộng theo lọc; nút ✕ ô tìm (17). |
| (3.383.4) | t277 +1: ô dư nợ thẻ tổ tô màu QH / khoanh / 3T KHĐ (gán tạm qh / kn cho món giả) (15). |
| (3.383.3) | t277 +1: nhãn TT / TP cạnh tên tổ viên (gán tạm tổ viên giả làm TT / TP) (14). |
| (3.383.2) | Chỉ CSS — t309, t277, t156 đạt. |
| (3.383.1) | Chỉ CSS canh cột bảng Tra cứu — không thêm phép thử. |
| (3.383) | t277 mới: lọc Xã + Hội / Xã + Ấp / Xã + Hội + Ấp / Hội toàn PGD, ô thu chéo + số tổ, phạm vi có ấp, dòng Tất cả + nút ✕ (giữ ô khác, mờ khi tất cả), Tra cứu bố cục mới, lọc 1 dòng không cắt chữ, thẻ tổ bỏ Đã lập / Dòng thời gian (13). |
| (3.382) | t276 mới: bản chụp kết quả 64 báo cáo (Sao kê, tab Tổ, Tổng hợp, kiểm Nạp TW) — chuyển sang đọc kho phải giống hệt; `--chup` ghi lại khi anh duyệt đổi báo cáo. |
| (3.381) | t275 mới: KHO CHUẨN — toKhach qua kho giống hệt cách cũ (mọi tổ, mọi khách), gốc = mảng Mẫu 31 + chỉ mục, gắn TK 105 (2 TK) / 104 / tổ / Nợ QH theo khóa, kỳ từng nguồn, hoVay, gốc không bị sửa, KU hủy giữ riêng (9). |
| (3.380.1) | t274: cột theo thứ tự dòng tiền + tiêu đề có ngày số dư, bảng hv105 / ô gc. |
| (3.380) | t274 mới: dữ liệu Hộ vay + báo cáo biến động TK 105 — cột, xếp mã KH, 🏦 công thức khách chuyển vào, 2 CT ghi chú, ⏳, 💵? âm, 2 TK 105 cộng, 💵? không TK, 🟠, tổng cộng, tóm tắt, KHO.hoVay / hoVayKH, chưa nạp Sao kê (17). |
| (3.379) | t273 mới: 📋 Tóm tắt tổ — nút ở 🎯 Đột xuất + 📅 Định kỳ (mỗi dòng tổ, n tổ 1 file mỗi tổ 1 trang, số liệu cuối tháng), số liệu đến ngày, đầu trang, 8 ô số khớp ktSoTo, chương trình cộng = dư nợ, hộ cần quan tâm xếp ưu tiên, quá hạn đỏ, 4 nhóm 727 + mục V, quá 18 hộ cắt, tên file, vừa 1 mặt A4 (15). |
| (3.378) | t272 mới: Mẫu 16 Ưu điểm / Tồn tại / Kiến nghị chọn riêng (HTML + Word), Bảng II theo ô (2 dòng có số), dữ liệu cũ nx / b2 'cham', hộp 3 + 2 ô, lưu riêng bộ đột xuất, dòng tóm tắt, ✚ Điền đầy đủ, Mẫu 04 Nhận xét / Kiến nghị riêng (14). |
| (3.377) | t271 mới: báo trùng CCCD lúc đọc ở tab Scan (theo mã KH, theo số CCCD hộ chưa có mã, thẻ mới không báo, mặc định Thay), Thay → bản cũ vào 🗑 / Lưu thêm giữ, Quét ở form Thay / Lưu thêm, ⏱ ở chân thanh bên, Scan có ▣ (8). |
| (3.376) | t270 mới: chip báo khi mở hộp nằm đầu màn hình + bấm xuyên (máy tính, điện thoại), chip có nút vẫn bấm được, ⏱ ghi các bước quét (5). |
| (3.375) | t269 + mục nút ▣ Xem trước: ẩn khi khung mở, hiện góc trên phải khi tắt ✕ / thu tự động, bấm mở khung (9). |
| (3.374) | t264 viết lại: chip năm / loại (không còn Đã ghim), xem PDF trong app, chỉ còn Gửi · Lưu máy, dọn file ghim cũ, danh mục cất máy, mất mạng báo "chỉ xem khi có mạng", chưa lên Drive (12). |
| (3.373) | t268 mới: Drive — dùng lại quyền còn hạn, quyền sắp hết không dùng, tự nối hỏng không báo nổi + ⏱ ghi lý do, xin lại ngầm hỏng giữ nối, hàng chờ không báo nổi, câu chưa nối thống nhất + số chưa lên trong chip, điện thoại chip ngắn chỉ hiện khi cần (7). t269 mới: bố cục Đợt A ① ② ③ ⑥ (7). |
| (3.371) | t267 mới: điện thoại Văn bản (hàng nút không cắt, bớt nút, trích yếu 2 dòng, ≥ 5 / màn), Scan (bỏ chữ lặp, thẻ đầu lên sớm); máy tính không đổi (6). |
| (3.370) | t266 mới: mã điểm ngắn → TXN đủ (đúng xã / xã khác / đủ sẵn / không có → giữ / trống), số liệu giả cắt mã ngắn → tab + 12/GDX in mã đủ, khóa điểm giữ; điện thoại mở index.html ở lại bản chính, cờ cũ, 📱 → dt.html, 🖥 về (8). |
| (3.354) | t265 mới: Hôm nay trang đầu, âm lịch (24/10 = 15/9, Tết 2026), lịch tháng, thêm việc lặp tuần + lưu ý, sắp tới, tick việc lặp theo ngày, ghi chú dòng (Enter / Thêm / tick / xóa), cất mã hóa + mở lại, sửa / xóa "chỉ ngày này", gộp chéo với `gopLich` máy tính và ngược lại, Khách chưa có số liệu có nút Tải (19). |
| (3.352) | t264 mới: chip Văn bản (năm, loại, Đã ghim), xem PDF trong app (canvas đủ trang, vừa ngang), ghim cất mã hóa, trần 200 MB, mở lại không mạng (danh sách + văn bản ghim), báo lỗi chưa ghim / chưa lên Drive, bỏ ghim (18). |
| `python3 tools/ra_kho.py` (3.341 · 3.346) | đếm theo file chỗ đọc thẳng kho số liệu — sau K1–K5 chỉ còn lõi (22-so-lieu, 22g, 22k, 28, 29) + đọc sâu kỳ riêng của tab (`docs/RA_SOAT_KHO_2410.md` mục 4). |
| (3.343) | t263 mới: gói xem có lãi tồn / GH / mã KH TT; 8 chip Tìm theo + nhớ; tìm Vợ/chồng, Tên, CCCD, Khế ước, Tổ trưởng (tên / mã tổ / trống); thẻ khách 5 ô + hạn tô màu; thẻ tổ; Vừa xem (18). |
| (3.342) | t262 mới: điện thoại tạm bỏ PIN, thanh 4 nút, 🖥 mọi trang, 📍 Địa bàn, GDX trong ⚙, dòng kỳ tự cập nhật, 📱 về bản điện thoại (17). t193–t195 bật cờ PIN. |
| `python3 tools/ra_kho.py` (3.341) | đếm theo file chỗ đọc thẳng kho số liệu (biến + hàm tầng dưới) — tiến độ chuyển qua `KHO` (`docs/RA_SOAT_KHO_2410.md`). |
| (3.339 tách file) | `node tests/t138.js` kiểm thứ tự nạp gồm 04 + 04b–04e, 06 + 06b–06c; `tests/hssv_exe.js` đọc công thức HSSV ở `js/04b-hom-nay.js`. |
| (3.332) | t134 tên thẻ Định kỳ mới (khối Bắt buộc). Hồi quy 3.330: t100, t158 sai từ trước 3.327 — chưa sửa. |
| (3.331) | Không thêm phép thử — bàn giao KTGS: bộ phải giữ ghi ở `docs/BAN_GIAO_KTGS.md` mục 5. |
| (3.330) | t238 mới: thanh 3 khối, thẻ con nhớ lần trước, màn Bộ khai báo sửa ① / ② không mở hộp, chép ① → ②, Mẫu 04 đột xuất, tích tổ theo lịch, ô tích data-lenh (17). t108 / t109 / t118 theo thanh khối. |
| (3.329) | t237 mới: Tháng kiểm tra khối Bắt buộc (mặc định, đổi tháng nạp số liệu tháng trước, ô đầu trang giữ, Mẫu 16 / 04 theo tháng), Sau GN 1 tổ × 1 tháng, nhắc 30 ngày, hộ theo Mẫu 31 tháng GN (16). t106 đếm tổ × tháng; t110 dòng Tháng kiểm tra. |
| (3.327) | t236 thêm: hộp in chọn bộ ① / ②, mở hộp mới về mặc định, Bảng II cả bảng + từng ô (chấm / gõ / trống), cả bảng trống như cũ (26). t110 bỏ ô b2o khỏi danh sách id; t114 Mẫu 16 tự ghi tháng chỉ ở định kỳ; t116 tên file KH theo 3.140.2. |
| (3.326) | t110 hộp chọn theo 3.323 (dvc, không dv chung); t236 bấm nút data-lenh ktdx.khai (21). |
| (3.325) | t236 thêm: số liệu tổ = Mẫu 31 ngày chọn (không lấy dư nợ BC0437 giả), xếp loại BC0437 tháng 09; Mẫu 16 đến thời điểm = ngày chọn + chấm điểm tháng 09/2026; đột xuất ngày tháng năm chấm; định kỳ vẫn ghi tháng (20). |
| (3.324) | t236 thêm: dòng Khai báo đột xuất trong tab, khai đơn vị ở 06 → 16 nhận theo, đóng hộp cập nhật tóm tắt (16). |
| (3.323) | t236: đột xuất khóa riêng dx_m06 / dx_m16 (m04 chung); mặc định theo Hội; khai tên đoàn + cán bộ → Mẫu 06 / 16 (đầu trang, ĐOÀN KIỂM TRA, 2 cán bộ); số liệu vẫn ghi sẵn; Bảng II chấm; đơn vị để chấm 06 / 16; chế độ khác không đổi; hộp chọn có ô + nhãn riêng, sửa ô lưu khóa riêng (13). |

| (3.321) | t235: tổ trưởng giả (CCCD chỉ ở bảng tổ) → tra theo CCCD đúng tổ, tên tổ trưởng theo danh bạ tổ, trùng thì không nhận bừa, CCCD lạ null; hộp Sửa: ô tên = tên tổ trưởng + CIF + tổ; không có ở đâu → tên trên thẻ (QR); nút tổ bày sẵn, bấm chọn (9). |

| (3.319) | t234 thêm: nơi cấp dài → viết tắt Cục CS QLHC về TTXH, không font-size nhỏ; chữ quá dài → ⚠ "dài hơn ô" (24). |


| (3.316) | t234 thêm: form khai nhanh 5 ô + chọn xã / ấp, ngày ISO, tự tính ☒ Nữ theo CCCD · Kinh · ☒ Có cư trú · hạn CCCD · nơi cấp, dòng Tự tính (22). |
| (3.315) | t234: 01/TGTV 3 nguồn — Mẫu 31 tích mặc định chưa có TK 105 + in lại người đã có TK, tự khai trống = mẫu trắng, chữ gõ in (in hoa tên, ngày, ấp, xã, ô chấm mặc định), gõ trống giữ chấm, nơi cấp / CCCD 12 ô, ☒ nghề, tên file, không rò OM_TAY, Bản trắng, chép từ Mẫu 31, bấm ô trên bản xem → hộp đúng mục, Enter sang mục kế, ☐ giới tính, Khai người mới (18). |
| (3.314) | t233: Bảng kê Thu / Chi — mặc định Chi, mục Loại đứng đầu, Chi giữ chữ cũ, Thu đổi tiêu đề / người nộp / người nhận, cùng khung mệnh giá, tên file, tóm tắt (8). |

| (3.312) | t232: Giấy nộp tiền — mẫu trong danh mục, tiêu đề / chi nhánh / ngày / VND, người nộp = người nhận, TK CÓ, nội dung mặc định 105 / 104, bằng chữ + Cộng, 5 chữ ký, A5, Để chấm người nhận, Bảng kê nộp (chia mệnh giá, người nộp / nhận), in chung A4, mẫu trắng, Bảng kê chi ra không đổi, bản chụp gn không kiểm số dư, cảnh báo người nộp, tên file (14). |
| (3.311) | t231: 17 inch / laptop 125% mở Hạn trả HSSV — lịch thu gọn, công cụ không cuộn, câu chốt trong màn, tiêu đề không tràn; đóng → lịch lại; màn cao giữ nguyên (6). |
| (3.310) | t230: phân kỳ 24 tháng từ ngày giải ngân (16,6 · 16,6 · 16,8 tr), 36 / 84 / 12 tháng, gốc lịch theo ngày ký khi chưa giải ngân, phương án k = 1, 🎲 đổi k, ô gõ tay giữ, k tự gán, 07b in lịch + giữ chữ mẫu, 01/GQVL in phương án, ③ có tự tính / Đổi số / Ngày giải ngân / In kèm Phê duyệt, Phê duyệt NH in riêng đủ số, in chung sau 01/GQVL (15); t163, t170, t174, t204 sửa. |
| (3.309) | t229: menu ⋯ Scan bỏ 3 mục trùng, điện thoại bỏ Thẻ / Tài liệu + 📁, khung xem có dải chữ ký dưới CCCD (tài liệu không), Hồ sơ của khách bỏ 🧑 Ảnh, nét giống chữ ký mà đọc được số thẻ → Ảnh CCCD, dữ liệu rà ở 3.306 tự rà lại (nhóm đúng hiện, không tích), mốc 3.309, moKyAnh đóng hộp (9); t147, t211, t215, t227 sửa. |
| (3.307) | t228: bản photo giả — đo nền / chữ / chấm / ảnh chân dung cho Photo rõ, Xám, Giấy trắng, Magic, Đen trắng cũ và mới; ảnh màu Magic giữ y cũ; Bản photo mặc định Photo rõ (7). |
| (3.306) | t227: nhận dạng chữ ký / lăn tay / thẻ QR / ảnh trắng, lưu chữ ký là ảnh CCCD bị chặn, chữ ký / lăn tay lưu được (kieuKy), ảnh trắng hỏi, ✍ Rà chữ ký tích sẵn mục nhầm → Thùng rác, mốc rà, không tạo ảnh khách, xuất Ảnh = mặt trước ≤ 200 KB, Quét gì? Bản photo CCCD, tờ photo 2 thẻ tách đúng khung (14); t186, t207, t226 sửa. |
| (3.304) | t226: cột Ck (cùng mã KH / cùng tên khi chưa mã, tài liệu không hiện), nút 💾 chỉ dòng CCCD, khung xem Scan tỉ lệ 3, hộp Xuất (Ảnh chưa có thì mờ), xuất 2 file tên chuẩn vào thư mục giả, CCCD ghép ≤ 200 KB, nhớ thư mục, bỏ tích → chỉ Chữ ký, bản không ảnh mặt thẻ báo lý do (9). |
| (3.300) | t225: đồng hồ (đang chạy đếm giây, xong ≥ 1,5 giây báo kèm thời gian, việc nhanh không ghi), bộ đọc chữ khởi động 1 lần, ảnh 1 thẻ không đọc mảnh, bộ nhớ tạm PDF Drive / dựng từ ảnh, khung xem đếm giây (8). |
| (3.299) | t222 thêm: tổ "mã — tên" chỉ hiện tên, cột Tên rộng hơn cột Tổ trưởng (3). |
| (3.298) | t223 thêm: Rà 3 thư mục — bản 01GQVL ở Hồ sơ scan vào khối Sai thư mục, ✔ dời về Hồ sơ vay tên chuẩn; PDF tài liệu thả tay nhận vào app (8); t208 sửa Drive giả. |
| (3.297) | t224: tài liệu mẫu hồ sơ vay → thư mục Hồ sơ vay, hộ mới khóa số CCCD, Quét bản đã ký điền sẵn → Lưu vào tủ tên chuẩn, Hồ sơ của khách có 01TD, hộ mới không vào Chờ sắp xếp và đổi khóa khi có mã KH (6); t200: nút 📷 Quét bản đã ký (23); t207 sửa thư mục. |
| (3.296) | t200 sửa: Lưu 01/TD tên chuẩn (số CCCD - Họ tên - 01TD) + dòng phụ tổ · ấp; bản cũ đổi tên giữ tên cũ (22). tests/nhanh: tcKhoa, tcLoaiMau (37). |
| (3.295) | tests/nhanh thêm: tcTen, tcSoThu, tcDuong + duongScan dùng chung (35). |
| (3.294) | t223: Rà Drive file thả tay — nhóm theo khách, Nhận vào app (PDF + 2 ảnh tên chuẩn; chỉ ảnh → dựng PDF; PDF lạ → Chờ sắp xếp); tải ảnh ≤ 2 cùng lúc; Dọn ảnh tải về (6). |
| (3.292) | t222: bảng Scan có cột Tổ trưởng sau Ấp — tổ khai trên bản / theo mã KH trên Mẫu 31 (2); t147 sửa thứ tự cột. |
| (3.291) | t221: lưới Bản vừa quét (Thẻ) — ◀ ▶ ▲ ▼ từng mặt, mép tắt nút, chọn + phím mũi tên, nút 🔄 Lật (6). |
| (3.290) | t220: lượt quét nhiều người vào Chờ sắp xếp — tên theo thẻ đọc được + số CCCD, người chưa đọc giữ tên tự đặt, bản cũ đổi tên khi Sắp xếp đọc ra số (4). |
| (3.289) | t219 thêm: ảnh HEIC GIẢ (`tests/mau_anh/the_gia.heic`) — nhận nhãn HEIC, đổi JPG đúng cỡ / màu, dán ở tab Scan vào hàng quét (8). Thư viện thử: `heic-to@1.6.5` trong `tests/lib`. |
| (3.288) | t219 thêm: dán 1 ảnh hỏng (HEIC) + 1 ảnh tốt — ảnh tốt vẫn vào hàng, báo tên ảnh hỏng (5). |
| (3.287) | t219: dán file theo tab — Hôm nay chỉ báo, Văn bản thêm văn bản, Scan vào hàng quét Thẻ, hộp Quét CCCD nhận ảnh (4); t106 sửa: dán ở tab Văn bản. |
| (3.286) | t218: 🪪 Đọc số CCCD — tài liệu đọc chữ số ra số → tự tra, không thấy → hộp quét CCCD → tự tra, gõ 12 số tự tra, nhiều số ưu tiên số trên Mẫu 31; nút Xóa đỏ + Xóa n bản đã tích (9). |
| (3.284) | t217 thêm: dòng trạng thái nhìn thấy ở khung phải máy tính, cách dò 2 (thẻ gần trắng cạnh nhau / chồng dọc / trang trắng), bản hỏng cách cũ thử lại (21). |
| (3.283) | t217 thêm: CCCD cũ che trống vẫn tách + báo; ảnh ghi có mà không tải được → báo đỏ + Tách 2 mặt từ PDF (17). |
| (3.282) | t217 thêm: in nhiều CCCD 4 / A4 — bản cũ tự tách rồi ghép, bản không tách được không ghép + báo tên (15). |
| (3.281) | t217 thêm: dòng trạng thái tách 2 mặt (đã tách / không tách được + lý do / chưa nối Drive / ảnh lúc quét), Thử tách lại, Rà khối bản hỏng (13). |
| (3.280) | t217: CCCD cũ chỉ có PDF mở xem tự tách 2 mặt, dò hỏng xem PDF, Rà gồm bản cũ chưa tách; tài liệu cùng loại đánh số không báo trùng (8). |
| (3.279) | t214 thêm: tài liệu chỉ có PDF trên Drive — Tra Mẫu 31 rồi Lưu được, Tải trang từ Drive (14). |
| t216 | (3.278) 🗂 Quản lý hồ sơ scan 1 nút / 3 thẻ, Khai hàng loạt trong thẻ Chờ; 🗄 Lưu vào tủ tự nhận khách (đọc CCCD / Tên file / chưa rõ → chờ) (8). |
| t215 | (3.277) Sửa nhanh Scan: tên " (2)" khi khách nhiều bản, gộp thanh chưa khai, chữ Chữ ký, in PDF gốc khi ảnh cắt chưa duyệt (6). |
| (3.276) | t213 thêm: khung công cụ Hạn trả HSSV cao tới đáy cửa sổ (9). |
| t214 | (3.275) 🔎 Tra Mẫu 31 cạnh ô tên tab Scan: hộp Sửa (CCCD → gắn khách + địa bàn + tên chuẩn), mã KH, trùng tên ưu tiên tổ, Enter, Lưu mới, Chữ ký / Ảnh (11). |
| t213 | (3.274) Ảnh 1 thẻ không chia đôi dù tích "photo 2 mặt", tờ 2 thẻ vẫn chia, quét mới bỏ tích; Magic khử ám vàng / xanh, giữ màu thẻ (8). |
| t212 | (3.273) 🪪 Quét CCCD điền form: nút cạnh Họ tên (Sổ hộ vay, 01/TD), ảnh có sẵn (QR giả) → hộp xác nhận → Điền + lưu tủ, lấy từ tủ, tên Mẫu 31 khi thẻ không dấu, camera giả (16). |
| t211 | (3.272) Khung xem phải: dòng "Hồ sơ của khách" gom CCCD / chữ ký / ảnh / tài liệu, thiếu ✗, bấm chuyển xem (5). |
| t210 | (3.271) CCCD 3 file lên Drive (Drive giả 2 máy): đổi tên / dời / thùng rác theo PDF, đưa ảnh bản cũ, máy B tự tải ảnh, cắt 2 thẻ từ PDF (PDF gốc giữ), Rà "Ảnh cắt từ PDF", bảng đối chiếu, CMND 9 số (15). |
| (3.270) | t209 thêm: Mẫu 31 ngày mới nhất → Kiểm tra dùng kỳ ngày, Sắp xếp ghi kỳ (17). |
| t209 | (3.269) Đọc CCCD ảnh cả tờ 2 thẻ (mã máy đọc + QR nhỏ, Tesseract trong máy), QR khác mẫu, đọc lại bản cũ đọc hỏng, trùng tên theo ngày sinh, màn Sắp xếp hiện số Mẫu 31 + ảnh thẻ, tổ chọn khi quét (mã tổ), PDF trên Drive khi máy không có ảnh (14). |
| t208 | (3.268) 🔎 Rà CCCD đã lưu: đúng / sai khách / CMND cũ / lệch số / không phải chủ hộ / ngoài Mẫu 31 / 2 mã KH / hết hạn / không đọc được; bản trùng (giống hệt, trước+sau); Drive giả lập (28). |
| (3.267) | t207 thêm: màn Sắp xếp rộng, nút tròn / ô tích, nút đáy đếm số bản (38). |
| (3.266) | t207 thêm: Sắp xếp đọc số CCCD từ ảnh (QR giả) → hết trùng tên, chữ ký cùng tên gợi ý (37). |
| (3.265) | t207 thêm: quy tắc khớp ≥ 2 trong 3 (CCCD · mã KH · tên), gợi ý chờ xác nhận (30). |
| (3.263) | t205 viết lại: KQGD, THHD theo 5 cấp, 3 sao kê riêng (37). |
| (3.262) | t205 thêm: Số hộ / Số hộ đang có dư nợ, nhãn kỳ ngày / chốt tháng, đơn vị tính trên bảng, KQGD xã liền sau điểm, 3 nút sao kê riêng, NK in A4 dọc (35). |
| (3.261) | t205 viết lại: khung đủ sheet như file tổng hợp, cột theo file, bản in cột chính (28). |
| (3.258) | t204 thêm 2 phép thứ tự chip Hồ sơ vay + 01/TD tách theo chương trình (13); t163, t170 đếm 11 chip. |
| (3.255) | t202 thêm 4 phép khai báo riêng 06/TD (12). |
| (3.254) | t201 thêm 5 phép cỡ chữ 13 / 13,5 / 14 (16 phép); chuẩn khóa hst_01bg_*, hsv_01td_*, hsv_01uq_*, hsv_09a_* ghi lại. |
| (3.251) | t199 thêm phép ĐTTH HSSV trên 03/TD (18 phép); chuẩn khóa hsv_03td_so ghi lại. |
| (3.250) | chuẩn khóa hsv_01td_* ghi lại (UBND 4 dòng, NH 2 dòng). |
| (3.249) | t199 UBND ≥ 3 dòng; t164 kẻ tiêu ngữ mới; t180 01/TD lề trên 7 mm; chuẩn khóa hst_01bg_*, hsv_01td_*, hsv_01uq_*, hsv_09a_* ghi lại. |
| (3.248) | t199 NSVSMT +1 dòng chấm; t184 Họ tên in liền + Năm sinh cách 1 tab, thu nhỏ chữ thử ở 09A; chuẩn khóa hsv_01td_* ghi lại; t181 chồng khít đạt với chấm mảnh. |
| (3.247) | t199 thêm 3 phép in 01/TD như đánh máy + hsoHoiNgan; t172, t180, t181, t184 theo chữ 14; chuẩn khóa hsv_01td_* ghi lại. |
| (3.246) | t163, t164, t171, t172, t192 theo luồng Sổ hộ vay → 01/TD + In kèm (Bộ HS cũ đã gỡ). |
| (3.245) | t165: bỏ chip tóm tắt GDX; t168 bắt lỗi bản mini thiếu hàm. |
| (3.244) | t173, t178 theo form 01/TD mới; t200 thêm phép In kèm (21 phép). |
| (3.243) | t165 thêm: Gò Dầu / 03 người / tại địa điểm không tách; 3 nét gạch tay mục 2; Ẩn nét gạch. Chuẩn khóa gdx_m04 ghi lại. |
| (3.241) | t165 theo kiểu gạch mới (½ chữ, nét mảnh); chuẩn khóa gdx_m04, gdx_m12 ghi lại. |
| (3.238) | t196 thêm: Sổ hộ vay › Phóng to xem trong hộp, ＋ Hộ mới sau khi phóng to, mở hộp khi đang toàn màn hình. |
| (3.235) | Tách `22-so-lieu.js`: không thêm phép thử — chạy lại t106, t108, t129, t134, t179–t181 (khóa bản in), t196 + hồi quy; ghép các file `js/22*` + `js/22k-kt-khuon.js` khớp từng byte bản cũ. |


Tiện ích: `tv.js` (định tuyến cdnjs → `tests/lib`), `fakedrive.js` (Drive giả đủ lệnh app dùng: tìm, tạo thư mục, multipart upload, PATCH, alt=media, thùng rác).

Mẫu một phép thử mới: chép `t264.js` (dùng `ok(...)` in ✓ / ✗ + số đạt cuối), đổi phần `p.evaluate(...)`; luôn in `lỗi` (pageerror) cuối cùng — phải là `[]`.

**Bản đồ mã:** `python3 tests/bando.py` sinh `docs/BAN_DO_MA.md` (file, mục, nhóm hàm theo tiền tố, điểm vào — vị trí `file:dòng`) — chạy lại sau mỗi bản.
**Ghép 1 file (3.142):** `python3 tests/ghep.py ra.html` — ghép `index.html` + `css/` + `js/` thành 1 file như trước khi tách (đối chiếu / dùng offline). 3.590: mã điểm 4 số → TXN054+4 số. |

## Rà phép thử 05/12/2026 (K6 phần 2 — chờ anh duyệt)
- **313 phép** (`tests/t*.js`). Cách rà: so tập hàm app mỗi phép gọi (Jaccard ≥ 0,6) + tìm phép nhắc chức năng đã gỡ.
- **Chức năng đã gỡ:** t149, t155, t164, t171, t172, t331, t328 có nhắc "đã gỡ" — đều đã sửa theo (bỏ phần thử cũ / thử là đã gỡ hẳn). Không có phép nào còn thử chức năng không còn.
- **7 cặp giống nhau** — đều là 2 bản nối tiếp của cùng chức năng, mỗi phép giữ ý riêng:

| Cặp | Giống | Khác nhau | Đề xuất |
|---|---|---|---|
| t364 · t365 | 0,77 | 10A tỷ lệ dự họp (3.456) · 10B / 10C cùng luật (3.457) | Giữ (có thể gộp 1 file nếu anh muốn bớt) |
| t115 · t120 | 0,73 | Mẫu 06 theo gốc (3.111) · Mẫu 06 không rớt dòng (3.115) | Giữ |
| t334 · t335 | 0,70 | tab Tổ đo tốc độ (3.413) · nút tab Tổ qua GD (3.414) | Giữ |
| t395 · t398 | 0,62 | gọn chip các tab (3.521) · thanh Nạp & KT 1 hàng (3.524) | Giữ |
| t303 · t304 | 0,61 | điện thoại Đ1 khung (3.361) · Đ2 thẻ dọc (3.362) | Giữ |
| t192 · t395 | 0,61 | chuẩn hóa R1 (3.230) · gọn chip (3.521) | Giữ |
| t421 · t422 | 0,60 | ô Chỉ tiêu VB 180 · ô Kết quả giao dịch | Giữ |

- Hồi quy theo đổi (3.384) đã bỏ chạy lại phép của chức năng đã chốt, nên giữ đủ phép không làm chậm mỗi bản.
