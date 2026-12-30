# BÀN GIAO VIỆC CÒN LẠI — App Tủ hồ sơ (v2.1)

**Bản hiện tại:** 3.144 · build 10/10/2026
**Kho:** `nhannt3-gif/tu-ho-so` → `index.html` + `css/app.css` + `js/*.js` (từ 3.142 tách file; ghép lại 1 file: `python3 tests/ghep.py ra.html`)
**App đang chạy thật:** https://nhannt3-gif.github.io/tu-ho-so/
**ĐỌC TRƯỚC khi làm tiếp:** `docs/luu_tru/BAN_GIAO_TIEP_TUC.md` (người dùng, quy tắc, kiến trúc, quy trình, việc đang dở) · phép thử: `tests/README.md` · `CLAUDE.md`
**Tài liệu kèm:** `docs/CHANGELOG.md` (đã làm gì) · `docs/REVIEW.md` (rà soát lỗi, rủi ro, tình trạng từng mục)
**Dự án tách riêng:** `docs/DAC_TA_APP_SCAN_EXE.md` — đặc tả app Scan + Chữ ký·CCCD chạy offline dạng .exe (anh làm riêng)

---

## 0. Ràng buộc bắt buộc (giữ nguyên từ v1.1)

- **Quy tắc làm việc (anh Nhân chốt 27/09/2026): lên kế hoạch trước, anh chốt "code" mới được sửa code.**

1. Giữ kiến trúc **một file HTML**. Không tách file, không thêm thư viện, không build, không npm. Mở được bằng nhấp đúp khi không có mạng.
2. **Không phá** chức năng đang chạy.
3. **Không xóa dữ liệu** người dùng; không đổi cấu trúc `D` theo cách làm mất dữ liệu cũ. Trường mới phải chịu được khi chưa có.
4. Tên hàm, biến bằng tiếng Việt không dấu theo nếp cũ; chú thích bằng tiếng Việt.
5. **Sau mỗi lần sửa, chạy 3 phép kiểm:** `Cú pháp OK · Trùng tên: không · Thiếu hàm: không`.
   - ⚠ Phép "thiếu hàm" phải quét **mọi lời gọi hàm trong mã**, không chỉ `onclick=`. Bản cũ chỉ quét `onclick` nên bỏ sót lỗi `demDiaBan` (xem mục 3).
6. `grep` tên lớp CSS và tên hàm mới trước khi đặt.
7. Cập nhật `APP_BAN`, `APP_LUC` (hiện ở dòng 1697) mỗi bản.
8. Giao lại đúng tên `index.html`. Làm trên nhánh mới + Pull Request.
9. **Mới:** không đưa dữ liệu cá nhân (tên tổ trưởng, tên khách hàng…) vào mã nguồn — repo đang **công khai**.

---

## 1. Đã xong ở bản 3.31 → 3.53

Mục 1 → 11 của bàn giao v1.1 và toàn bộ đợt 0 (lỗi nền). Chi tiết ở `docs/CHANGELOG.md`.

**Quyết định đã chốt với anh Nhân:**
- Bỏ danh sách tổ khỏi mã nguồn, giữ cây xã → điểm → ấp; tổ trưởng anh nhập tay. Thay tổ trưởng thì giữ mã tổ, sửa tên.
- **Mục 2:** không sửa `dsDonVi('xa')`, vì hàm này còn dùng để nhận dạng phạm vi file. Chỉ đổi phần hiển thị và phần đếm của ma trận.
- **Mục 1:** dùng lại `D.cauHinh.capThang`, không tạo thêm `capMaTran`.
- **Mục 6:** "Dùng chung" là tag **suy từ nhóm** của biểu mẫu, không lưu thêm dữ liệu trùng.
- **Mục 5 + 6:** ghim và Dùng chung đều "đứng đầu" → thứ tự là nhóm 📌 Đã ghim, rồi Dùng chung, rồi các chương trình.
- **Mục 8:** thay hẳn nút Dọn cũ. Bản thừa vào thùng rác, không xóa hẳn.
- **Mục 9:** mở rộng `lienQuanHTML` có sẵn. Không có hàm `veChiTiet`.
- **Mục 7:** hàm cần sửa là `veCayDB` (cây địa bàn). `veCay` là mã chết.
- **3.32 — Ảnh CCCD không mã hóa.** Anh Nhân coi Drive của anh là nơi lưu bảo mật; PDF hồ sơ mặc định lên Drive.
- **3.32 — "Xóa hẳn" chuyển file vào thùng rác Google Drive,** không xóa vĩnh viễn.
- **3.32 — Nhiều máy cùng lúc:** ít khi dùng, nên việc đồng bộ gộp trước khi ghi để ưu tiên thấp.
- **Tên tổ trưởng ở các bản cũ trên GitHub:** anh chốt **để nguyên, không viết lại lịch sử**.
- **3.33 — Scan:**
  - Mỗi hồ sơ một PDF trên Drive, lưu lại là cập nhật đè, đổi địa bàn là dời file.
  - Xóa hồ sơ thì PDF vào thùng rác Drive.
  - Để trống địa bàn thì giữ trống, không tự điền lần trước.
- **3.34 — Báo cáo tự thiết lập:** mỗi báo cáo chỉnh bằng nút ⚙ (cấp, dạng bảng/một ô, chu kỳ, dòng Excel), không sửa code. Mã báo cáo không đổi trong hộp ⚙.
- **3.34 — SL_GB:** chỉ cấp điểm giao dịch; chuyển một lần (`slgbDaDoi`).
- **3.34 — Hàng lọc nhanh:** hiện ở mọi tab kể cả điện thoại (vuốt ngang), ẩn/hiện nhớ theo tab.
- **3.34 — File trùng:** không lưu bản sao; thêm từ ô ma trận thì cho chuyển mục cũ vào ô.
- **3.35 — Scan:** tự động trước (tìm khung, nắn, tự lật, nhận mặt, lọc Magic/Giấy trắng), còn sót thì chỉnh tay (4 góc có kính lúp, ⇅, ⇄, ◀ ▶). In CCCD 4 người × 2 mặt mỗi A4, thẻ 88 × 55,5 mm (to hơn thẻ thật), lề 10 mm, khe cắt đều 14 mm (3.37), có dấu cắt góc, xếp từ trên xuống — anh chốt không cần đúng cỡ thật. PDF trong tab Scan dời/xoay/bỏ/chèn trang, chép nguyên trang không đổi thành ảnh.
- **3.35 — Ảnh CCCD thật anh gửi** chỉ dùng để thử trong phiên làm việc, **không đưa vào repo**.
- **3.37 — Hàng chờ Scan:** luôn hiện ảnh gốc kèm viền cắt để kéo chỉnh khi app cắt lệch; kiểu màu là nút bấm hiện sẵn.
- **3.38:** sổ ghi chú nền tối dịu vàng (#D8CBA6), không sậm. In CCCD thẻ 92 × 58 mm, 2 mặt cách 6 mm, khe người ≈ 15 mm; dấu cắt chỉ 1 vạch đầu–giữa–cuối mỗi đường cắt (bỏ dấu 4 góc) — anh chốt.
- **3.39 (sau rà soát bố cục):** khung xem cố định vừa đủ — 60/40, tab Tháng 65/35, nhớ riêng từng tab (anh chốt KHÔNG thu khung xem). Điện thoại tối giản: lọc nhanh ẩn mặc định, đầu trang/dải chờ khai/thanh nút gọn 1 dòng (anh chốt: điện thoại để xem và vuốt, máy tính hiện đủ chi tiết). Gộp nhãn Ghi chú một nguồn; số mục trên đầu đủ 5 tab; Cài đặt căn trái; ẩn tùy chọn không có tác dụng.

- **3.40 — Cài đặt viết lại (anh chốt 1a 2a 3a):** bộ sửa danh mục dùng chung (đổi tên lan sang file, xóa có chuyển), từ khóa nhận dạng Mảng/CT/Tag và viết tắt loại VB sửa được, tự lưu (bỏ nút Lưu), mẫu báo cáo qua ⚙, nhắc giao ban, cỡ in CCCD và kiểu màu Scan mặc định trong Cài đặt; bỏ "Nhãn nút Thêm"; "Dùng chung" Biểu mẫu chỉ ở hàng Chương trình.
  - **Quyết định anh chốt: thêm từ tab nào thì mặc định lưu vào tab đó** (Văn bản/Tháng/Ghi chú), khay chờ ghi rõ "→ Tab …"; chỉ thả vào khay chờ, quét Drive, Picker mới tự xếp.
  - Sửa lỗi anh báo: thêm file ở tab Văn bản bị vào Dữ liệu tháng (nhớ sai tab trước); bộ đọc tên file viết lại (gạch dưới, ngày viết liền, số hiệu ăn lan sang ngày/năm).
  - Không làm cột "Ẩn" đã nêu trong đề xuất: xóa một mục vốn đã giữ nguyên tên trên file cũ (hoặc chuyển sang mục khác), nên "Ẩn" trùng việc với "Xóa".

- **3.41 — Scan (anh thử trên điện thoại):** In ngay hỏi trước, mặc định lưu tạm rồi in; Lưu PDF / Gửi; hàng chờ giữ qua lần tải lại; tên lưu tạm "Scan dd-mm-yyyy HHhMMmSS" chống trùng; kéo giữa cạnh; tự làm thẳng (📐). **Quy tắc chung anh chốt: việc app tự làm luôn kèm bản gốc để chỉnh tay.**
  - Giới hạn: trình duyệt không báo in thành công hay không → app không "báo khi in lỗi" được, thay bằng lưu trước.

- **3.42 — Bảo trì kho:** Cài đặt › 🧰 Bảo trì kho (thay "Lập chỉ mục") gom Quét tủ, Picker, đồng bộ chỉ mục, quét dọn rác, gom trùng, thùng rác, bảng lập chỉ mục, nhờ AI — mỗi việc ghi rõ làm gì, đụng tới gì.

- **3.43 — Scan iPhone kiểu Lens + ma trận đồng nhất:**
  - Luồng Scan trên iPhone: 📷 Quét → hàng chờ → ✓ Xong → lưu tạm "Scan ngày giờ" → xem trước PDF (sửa tên) → 📤 Gửi qua bảng chia sẻ (Zalo, Drive, Tệp).
  - Ma trận: mọi báo cáo hiện đủ các cột; có file ✓, chưa có +; ô xã theo điểm n/n; ô không tính thiếu thì cùng dấu + nhưng nhạt; bảng canh trái.
  - **Anh chốt:** mọi báo cáo hiện đồng nhất; ô không tính thiếu vẫn cho thêm file.
  - **Tab Thư viện** (thay tên tab Ghi chú): 2 phần Ghi chú · Bảo trì kho (`tvPhan()`, `D.cauHinh.tvPhan`), dùng lại `veNoiCD('chimuc')`.

- **3.44 — Scan:**
  - Xóa hẳn bản scan hư (dòng danh sách, màn xem trước, hàng chờ).
  - PDF thẻ không in chữ; chỉ đường mỏng giữa khe giữa 2 thẻ.
  - **Chữ ký · Ảnh KH:**
    - Hàm `moKyAnh`, `nhanKA`, `veCatKA`, `dungKA`, `luuKA`, `dayKAMot`; dữ liệu `D.kyAnh`, ảnh lưu `hs_ka…`.
    - Kéo khung cắt như Zalo; nén dưới 200 KB; đặt tên nhanh; lưu lên Drive `Chữ ký - Ảnh KH/ngày`.
- **3.45 — Camera trong app + thư mục Chữ ký - CCCD:**
  - Module "CAMERA TRONG APP": `moCamera`, `khungCam`, `chupCam`, `xongCam`, `dongCam`.
    - Dò khung bằng `timKhungThe` / `timKhungGiay` trên khung hình 640px, khoảng 5 lần mỗi giây.
    - Tự chụp khi đứng yên 1 giây; chờ cảnh đổi (`CAM.sanSang`) mới chụp tiếp.
    - Kiểu chụp nhớ ở `D.cauHinh.camTuDong`, camera chọn nhớ ở `camId`.
  - PDF thẻ: đường ngang đứt quãng giữa 2 người, có hình kéo (`veKeo`, `duongCat`).
  - Chữ ký · CCCD: `tenFileKA` ra "ngày tên CK|CCCD.jpg"; thư mục tháng (`duongKA`, `moThuMucKA`, `D.cauHinh.kaTM`).
  - **Cần anh thử trên máy thật:**
    - iPhone: khung xanh có bám kịp, tự chụp có đúng lúc không.
    - Webcam máy bàn: có nét không.
    - Mở thư mục Drive từ nút ☁.

- **3.46 — Luồng 3 bước + đồng bộ Drive + PDF nhanh + OCR:**
  - **Luồng 3 bước:**
    - Hàm `moHangCho` (①), `xemTruocHang` (②, `XH.bl`), `tiepHang` → `moXemPDF(ids, moi, blSan)` (③).
    - Thao tác: `chamHang` / `doiHaiHang` (chạm đổi chỗ, kéo thả), `dichNguoi` (▲▼).
    - Chữ ký · CCCD: `veCatKA` → `xemKA2` → `luuKA` → `kaXong`. Thanh bước `buocHTML`.
    - Đã bỏ `inNgayHang` / `inHang`.
  - **Đồng bộ Drive:**
    - Hàm `dongBoScan`, `dongBoNgay`, `scanCanDay`, `kaCanDay`; cờ `k.canDay`.
    - Bản chưa khai có đường dẫn riêng trong `duongScan` / `tenScanDrive`.
    - Tùy chọn `D.cauHinh.dbMoApp`, `dbRoiApp`, `dbSauLuu`, `db5p`.
  - **PDF:** `thuChoPDF` (cache `PDF_THU`), `nutNetPDF` (`D.cauHinh.pdfNet`), `veTrangXP` vẽ dần.
  - **OCR:** `canOCR`, `docChuOCR` (Tesseract 5.1.1 từ jsdelivr), `moKetQuaOCR`, `apDungOCR`; cờ `m.anhPDF`.

- **3.47 — Sửa đồng bộ 2 máy + tiện ích:**
  - **Gộp chỉ mục:**
    - Hàm `dayChiMucLenDrive` gộp trước khi ghi (`gopTuRemote`); `taiChiMucTuDrive` so `D.cauHinh.chiMucDriveTG` (giờ Drive).
    - `gopTheoSua` gộp scan / kyAnh theo `suaLuc`; bản ghi có `may` = máy tạo.
  - **Mở bản máy khác:** `coAnhTrongMay`, `taiPDFDrive`.
  - **Gửi lên / dời file:** `dayMotScan` (có ảnh thì dựng PDF, không có thì `dayMetaScan` chỉ đổi tên / dời).
  - **Khác:**
    - Kiểm tra bản trắng: `kiemBanTrang`. Dải nối Drive: `capNhatDaiDrive`.
    - Zalo máy tính: `coChiaSeFile`, `chepAnhKA`.
    - Khai hàng loạt có chọn: `khaiHangLoat(chon)`, `demKL`.
    - Đọc lại & gợi ý tên: `coTheDocLai`, `docLaiGoiY`, `apDungOCRSua`, `apGoiYSua`.
  - Phép thử 2 máy dùng chung Drive giả: `t42.js` + `fakedrive.js` (thư mục nháp).
- **3.48 — Cầu nối máy tính + đọc theo bố cục + hàng đợi Drive:**
  - **Cầu nối:**
    - Hàm `scriptCauNoi` (PowerShell nhúng base64 trong `.reg`, lối mở `tuhoso:`), `taiBoCaiCauNoi`, `goiCauNoi`, `cnHanh`, `relCua`, `nutCauNoi`.
    - Đánh dấu "đã cài" lưu theo từng máy (localStorage `tuhoso_caunoi`, không đồng bộ).
    - Có sẵn PowerShell 7 Linux trong thư mục nháp để thử script (biến `TUHOSO_THU=1` in ra thay vì mở).
  - **Đọc theo bố cục:** `docLaiGoiY` → `dongTuPDF` / `docDongOCR` → `phanTichBoCuc` → `moSoSanhGoiY` / `apDungSS`. Màn Sửa dùng `GOI_Y_SUA` + `apGoiYSua` (chỉ điền mục đã tích).
  - **Hàng đợi Drive:** `moHangDoiDrive`; cờ `k.dbLoi` / `dbThu` / `dbLuc` / `dbDang`; nối ở lần bấm đầu (`DB_BAM_DAU`); kiểm tra chỉ mục mỗi 60 giây.
  - **Đã bỏ:** `kiemBanTrang` / `xoaBanTrang`.
  - **Máy anh:** ổ **G:\\My Drive**; máy cơ quan chạy được `.reg`.

- **3.49 — − Bớt file · Quét rác mở rộng · nút cầu nối ở khung xem · Lưu nhanh + Copy máy bàn:**
  - **Bớt file:**
    - `BOT` / `BOT_DS` (danh sách đang lọc từng tab), `botAt(id)` gắn `data-bot` vào dòng, bắt bấm ở pha capture.
    - `thanhBot`, `botXacNhan`, `thucHienBot`, `boScanHan`, `boKAHan`.
    - Mức Vào thùng rác dùng `chuyenVaoRac`; Xóa hẳn thêm `thucHienXoaHan`.
  - **Quét rác:**
    - `moQuetDon` gọi `phanLoaiDriveQD` (phần Drive) và `quetTrongApp` (phần trong app, chạy cả khi chưa nối Drive).
    - `kiemNoiDungQD` / `kiemMotFileQD` kiểm tra nội dung; `lapChiMucQD` đưa file lạc vào khay chờ (`tuKhay` + `tuKhayCha`).
    - Tập file "đã biết" gồm cả `D.scan`, `D.kyAnh`, `D.cho`.
  - **Cầu nối:** `veNutCN(m)` vẽ nút ở `#cp-cn` / `#x-cn` và gợi ý ở `#cp-cnmeo` (ẩn: localStorage `tuhoso_cn_an`). `moThuCauNoi` hỏi để tự bật.
  - **Lưu nhanh:**
    - `luuNhanh(loai, bl, ten, thang, tuDong)`: thư mục (FileSystemDirectoryHandle) lưu IndexedDB khóa `ln_tm_ka` / `ln_tm_scan`; tùy chọn ở localStorage `tuhoso_ln`.
    - `lnKA`, `lnXP`, `copyKA`, `copyXP`, `lnCaiHTML`. `laMayBan()` = không phải điện thoại và không có bảng chia sẻ file.
  - **Còn giới hạn:**
    - Scan, Chữ ký · CCCD không có thùng rác trong app — chỉ Xóa hẳn (Drive giữ 30 ngày).
    - Copy PDF không có cầu nối thì trình duyệt không chép được.
    - Kiểm tra nội dung chỉ biết PDF hỏng / không trang; chưa dò PDF có trang nhưng trắng.
  - Phép thử mới: `t47.js`, `t48.js`, `t49.js`. `fakedrive.js` đã trả thêm size / md5 / mimeType / parents khi liệt kê.

- **3.49b:**
  - "Bớt file" đổi tên thành **🗑 Xóa file**.
  - Thanh chọn cập nhật theo lớp `.thanh-bot .bot-nut/.bot-dem/.bot-tat/.bot-ngay`; `doiNgan` xóa thanh cũ.
  - `laMayBan()` nhận theo loại thiết bị (Windows có `canShare` nên không dùng được làm dấu hiệu). Phép thử mới `t50.js`.

- **3.50 — Dọn kho · thùng rác chia ngăn · Lập chỉ mục theo thư mục · xem thử · Chữ ký·CCCD dùng màn chỉnh Scan · Esc · Hướng dẫn:**
  - **Rác:**
    - `chuyenVaoRac` nhận thêm `scan`, `kyAnh`; `khoiPhucRac` trả về đúng mảng.
    - `laScanKA` + `doiChoScanKA` chỉ DỜI file Drive (không ghi thuộc tính văn bản); `xoaAnhMayCua` xóa ảnh khi xóa hẳn.
    - `gopChiMuc` gộp cả `scan` / `kyAnh` theo giờ sửa; `gopTheoSua` bỏ qua mục đang ở rác.
    - `xoaNhieuVaoRac` + `baoHoanTac` (↩ Hoàn tác).
    - `tuDonRac` (cờ `D.cauHinh.racTuXoa`).
  - **Dọn kho:**
    - `DK`, `moDonKho(phan)`, `veDonKho`, `veRacHTML`, `nganRac`, `noiCu`, `duongThat`.
    - Trang vẽ trong `#ds-vb` của tab Văn bản (giống Chờ khai); `doiNgan` tự tắt.
  - **Lập chỉ mục:** `lapChiMuc` (tên cũ `quetTu` vẫn gọi được), `phanTheoDuong`, `taoMucTuDrive`, `veLapChiMucHTML`; file chưa rõ phần → `lapChiMucQD`.
  - **Quét rác:** `moQuetDon` → `veQuetRacHTML` (trang), `nhomTrungQD` (SHA trong app + md5 Drive), `xuLyQuetDon` → thùng rác.
  - **Xem thử:** `xemThu(loai,id,i)`; `layNoiDung` hiểu scan / KA / `tuKhay` / `khongLuu`; `xemExcel` (SheetJS), `xemWord` (XLSX.CFB đọc docx).
  - **Chữ ký·CCCD:** `kaTuTimKhung`, `kaXuLy` (nanPhoiCanh), `moChinhGocKA` dùng chung `moManCG` với Scan.
  - **Thanh bước:** `buocHTML(n, {lui, tiep, b1..b3})`; `phimChung` (Esc / Enter, bắt ở pha capture).
  - **Hướng dẫn:** `moHuongDan(phan)`, `noiDungHD`, `CO_GI_MOI` (sửa mỗi bản), `kiemCoGiMoi` (cờ `D.cauHinh.daXemMoi`; máy chưa có dữ liệu thì không hiện).
  - **Đã xóa:** `moChiMuc`, `quetDrive`, `moGomTrung`, `gomTrungLam`, `gomFile`, `napMotTuDrive`, màn cắt KA cũ, `boScanHan` / `boKAHan`.
  - **Giới hạn:** Lập chỉ mục chỉ thấy file app tạo hoặc chọn qua Picker (quyền Drive giữ như hiện tại, nâng cấp sau); Word `.doc` cũ không xem được trong app.

- **3.50b — Đường dẫn dưới mỗi dòng Scan và Chữ ký·CCCD:** `duongDongHTML` / `moNoiLuu` (bấm mở thư mục Drive; chưa lên Drive ghi "chỉ trong máy"). Phép thử `t53.js`.

- **3.51 — Mở PDF nhanh · 📁 Bộ hồ sơ trong Thư viện · sửa Chữ ký·CCCD không lưu trong máy:**
  - **PDF nhanh:**
    - `moPDFNho(khoa, b)` giữ 6 tài liệu đã mở (`PDF_MO`/`PDF_MO_THU`), mở lại không đọc lại.
    - `hamNongPDF()` khởi động worker PDF.js sau 3 giây mở app.
    - Rê chuột lên dòng 150 ms → `taiTruocMuc(id)` tải sẵn.
    - `veTamNhin` vẽ từng trang nối tiếp (`S.chuoi`), dpr tối đa 2; `veVaoKhung` bỏ kết quả cũ khi đã chọn file khác.
    - `xemBenPhai` chỉ đổi lớp `.chon`, không vẽ lại cả danh sách; `luu` dời 1,5 giây.
    - Đo giả lập: mở lần đầu 1,6 s → 0,23 s; mở lại 0,6 s → 0,02 s.
  - **Sửa lỗi cũ:** `nap()`/`luu()` trước đây không lưu `kyAnh` trong máy (chỉ có trên Drive) → nay lưu cả `kyAnh`, `boHS`.
  - **Bộ hồ sơ (`D.boHS`):**
    - Mục: `{id, ten, loai, khach, xa, diem, ap, to, hoi, ghiChu, file:[{k:'muc'|'scan'|'ka'|'rieng', id, ten, co, loai, driveId, driveCha}], taoLuc, suaLuc}`.
    - Hàm: `BO`, `LOAI_BO_MD`/`dsLoaiBo` (`D.cauHinh.loaiBoHS`), `taoBoHS`/`xongTaoBo`, `suaBoHS` (chọn Xã → Điểm → Ấp → Tổ; Hội tự lấy theo tổ qua `hoiCuaTo`), `veBoHS` (cây + lọc Hội), `veMotBo`, `moGanFileBo`/`xongGanFile` (gắn file có sẵn), `themFileBo` (file riêng, IDB `bf…`), `dayFileBoCho` (đẩy lên `Tủ hồ sơ / Bộ hồ sơ / <tên bộ>`), `goFileBo`, `xoaBoHS`, `boCuaFileHTML` (dòng "Thuộc bộ" ở khung xem).
    - Gỡ file gắn = chỉ bỏ liên kết (có Hoàn tác), file gốc giữ nguyên; xóa file riêng / xóa bộ → thùng rác ngăn **📁 Bộ hồ sơ**.
    - Đồng bộ qua chỉ mục (`goiChiMuc`, `gopChiMuc` theo giờ sửa). Lập chỉ mục / Quét rác coi file riêng của bộ là file đã biết.
    - Lớp CSS `bhs-*` (tránh trùng `.bo-*` của bộ biểu mẫu); hàm `suaBoHS` (tránh trùng `suaBo`).
  - **Thư viện:** 2 phần 📁 Bộ hồ sơ (mặc định) · 🖼 Ghi chú ảnh. **Bỏ phần Bảo trì kho trong Thư viện**; tóm tắt sức khỏe kho chuyển lên đầu trang 🧰 Dọn kho.
  - Phép thử mới `t54.js` (tốc độ), `t55.js` (Bộ hồ sơ), sửa `t33.js`.

- **3.52 — Hôm nay: chụp nhanh, gắn file, sửa việc SCHEDULE:**
  - **Dữ liệu:** mẩu / dòng (`D.lich.note`) có thêm `dinh:[{k:'rieng'|'muc'|'scan'|'ka', id, ten, co, loai, anh, driveId, driveCha, may, themLuc}]`.
    - File riêng nằm trong IDB `nf…`, ảnh nhỏ ở `nf…_nho`.
    - Lên Drive ở `Tủ hồ sơ / Nhật ký / YYYY-MM`.
  - **Hàm:**
    - Lưu và chọn file: `nkAnhRa` (thu nhỏ), `nkLuuFile`, `nkChonFile`, `nkThemVao`, `nkChupNhanh` / `nkTaoDongAnh`, `nkMenuDinh`, `moGanFileNK`.
    - Hiển thị và xem: `nkDinhHTML`, `nkNapAnhNho` / `nkLayAnhNho`, `nkXem` + `nkVeLB` / `nkLat` / `nkVuot` / `nkTaiVe`.
    - Gỡ và thùng rác: `nkGo`, `nkVaoRac` / `nkKhoiPhuc` / `nkFileCuaRac`.
    - Drive: `nkDriveIds`, `dayFileNKCho`, `dayBlobLenDrive` (dùng chung với Bộ hồ sơ).
    - SCHEDULE: `lcSua` / `lcSuaXong`.
  - **Hộp Gắn file dùng chung:** `GAN.nk` + `ganDich()`.
  - **Thùng rác:** mục `khoCu:'homNay'` giữ `note` (cả dòng) hoặc `nkFile` + `nkNote` (một file). `khoiPhucRac` gọi `nkKhoiPhuc`; `xoaAnhMayCua` xóa file riêng.
  - **Sửa lỗi trùng biến:** `HOAN_TAC` là ngăn hoàn tác của sổ; biến của `baoHoanTac` đổi thành `BAO_HT`. ⚠ `kiem.py` chỉ bắt trùng tên hàm, không bắt trùng biến `var` → khi thêm biến toàn cục phải `grep` trước.
  - **Phép thử mới:** `t56.js` (máy tính + iPhone: chụp, nén, xem, gắn, gỡ, rác, Drive, tải lại), `t57.js` (máy thứ hai lấy ảnh từ Drive).

- **3.53 — Đọc phần đầu văn bản · Hôm nay gọn · chip hệ thống · bộ nhớ máy:**
  - **Đọc văn bản:**
    - Nhận tiêu đề và thân: `RE_TIEU_DE_VB`, `RE_THAN_VB`, `laTieuDeVB`.
    - Phần đầu: `vungDauVB` (các dòng trước tiêu đề / "Căn cứ"), `docDauVB` (số, ngày, dòng "ban hành kèm theo").
    - Trích yếu: `rutTyVB` (V/v → tiêu đề + dòng dưới → cách cũ).
    - So số hiệu: `chuanSoHieu`.
    - `phanTichBoCuc` giới hạn `yThan` và bỏ tìm cả trang.
    - ⚠ Regex tiếng Việt: không dùng `\b` sau chữ có dấu (JS coi "Ế" không phải ký tự chữ) → dùng `(?![A-Za-zÀ-ỹĐđ])`.
  - **Hôm nay:**
    - `datGon(k)` với cờ `D.cauHinh.moCXL` / `moGanDay`; lớp CSS `.gon-dong`, `.gon-chip`.
    - Chấm màu tách ra `.dong-mau` (hiện khi `:focus-within` / `:hover`).
  - **Thanh đáy và bộ nhớ:**
    - `capNhatChip` chỉ báo trạng thái nối; thêm `#chip-chua`, `#chip-loi`, `#chip-bn`.
    - `capNhatDaiDrive` không tạo dải vàng nữa.
    - Bộ nhớ: `BN`, `capNhatBoNho` (hỏi `navigator.storage.estimate` tối đa 15 giây / lần), `moBoNho`, `demKhoTheoLoai` (duyệt IndexedDB theo tiền tố khóa), `xinGiuDuLieu`, `nkChuaLen`.
  - **Số đếm:** `capNhatDemTab` điền `.dem-tab` từ `BOT_DS[tab]`.
  - **Phép thử mới:** `t58.js` (4 mẫu văn bản), `t59.js` (giao diện Hôm nay, thanh đáy, bộ nhớ, số đếm).

> **Dọn 29/11/2026 (K6, `docs/VIEC_CHUNG.md`):** 539 mục "Danh sách thử trên máy thật" / "Ghi chú kỹ thuật" của các bản **trước 3.540** đã chuyển nguyên văn sang `docs/luu_tru/BAN_GIAO_MAY_THAT_DEN_3539.md` (grep vẫn tìm được). File này chỉ giữ các bản từ 3.540.

### Danh sách thử trên máy thật (3.698) — anh ghi Đạt / Chưa
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | 📥 Nạp & KT › Nạp file → chọn **Mẫu 31 mới** (1 truy vấn) | Cột **Kiểm tra** (xem trước) ghi “✓ Mẫu 31 mới — đọc được N khách có sổ 105, M tổ” (N, M khớp số thật) | |
| 2 | Nạp **Mẫu 31 cũ** (không TK 105 / điểm GD) | Cột Kiểm tra ghi “⚠ Mẫu 31 cũ (thiếu TK 105 / điểm GD)” | |
| 3 | Đối chiếu N (khách có sổ 105) và M (số tổ) với thực tế địa bàn | Đọc đủ, không hụt | |

**Ghi chú kỹ thuật 3.698:** `kq.mau31Moi/so105/soTo` chỉ để hiển thị ở ô Kiểm tra (không ảnh hưởng số liệu). `so105` = số **mã KH** có số sổ 105 không rỗng (gồm cả dòng lặp giữ riêng); `soTo` = số **mã tổ** phân biệt. Mẫu 18 vẫn còn nguyên, chưa bỏ.

### Danh sách thử trên máy thật (3.697) — anh ghi Đạt / Chưa
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Chạy câu Mẫu 31 mới (file .sql / mini app) → Xuất Excel → nạp 1 file đó vào tab Số liệu | Nhận đúng "Mẫu 31", không báo nhầm Mẫu 18; tổng dư nợ đúng | |
| 2 | Tab Tổ sau khi nạp 1 file | Tổ lên cây theo điểm GD, điểm GD đúng tên (từ Mẫu 31), số tổ viên + có dư nợ đúng | |
| 3 | Tra cứu khách có 105 | Hiện số sổ + số dư 105 (không cần nạp Mẫu 18) | |
| 4 | Nạp lại bộ cũ (Mẫu 31 + Mẫu 18 + Danh sách tổ) như trước | Vẫn nạp được, nhận đúng từng loại | |

**Ghi chú kỹ thuật 3.697:** Nhận diện (js/22-so-lieu.js SL_LOAI): hstd can +`lai suat`, bỏ `khong:['ma diem giao dich']`; dnct +`khong:['lai suat']` → tách Mẫu 31 mới (có điểm GD + Lãi suất) khỏi Dư nợ chi tiết (bản hẹp: điểm GD + 105 + dư nợ + tình trạng, đôi khi có Ngày vay, nhưng KHÔNG có cột lãi suất/chương trình/lãi tồn); Mẫu 31 cũ (không điểm GD) vẫn hstd. **Chọn `lai suat`**: thử `muc vay` thì t328 (Mẫu 31 tối giản không có Mức vay) rớt 13/60; thử `ngay vay` thì t129/t130 (Dư nợ chi tiết CÓ Ngày vay) rớt — chỉ Lãi suất vừa có ở mọi Mẫu 31 vừa vắng ở mọi fixture Dư nợ chi tiết. Lưu ý: câu "Mẫu 18" anh từng đưa là truy vấn loan-detail giàu cột (có cả Lãi suất) — nếu nạp sẽ vào hstd, nhưng app chỉ cần 1 file Mẫu 31 nên không vấn đề. 105 đọc từ cột Mẫu 31 (slVaoDanhBa dòng 608–611, không cần dnct). Điểm GD tổ: js/22g-to.js `chung` + ['diem','tenDiem'] (KHÔNG ngayGD — nếu thêm ngayGD sẽ gán Ngày GDXA thô sớm, phá khuôn in GDX t179 + snapshot t276); toDiem31 vẫn chốt Ngày GDXA theo xã đa số. Số tổ viên giữ nguyên toKhach/toSoTo. File thật 30/11: hstd, 25.859 KU, dư nợ 758.904.696.648, 105 gắn 17.636 KH, 253 tổ lấy điểm từ Mẫu 31, 0 cảnh báo. Phép t493 (9/9); hồi quy đủ + hoiquy2 + t102/t104/t105/t124/t128/t129/t130/t179/t192/t276/t328 đạt. (Lib test bổ sung: jsqr, framework7, dompurify, heic-to, tesseract, qrcode-generator — chỉ chạy máy, không vào repo.)

### Danh sách thử trên máy thật (3.696) — anh ghi Đạt / Chưa
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Hôm nay › 📜 › 📥 Gom về hôm nay → Gom | Mọi ghi chú cũ hiện ở hôm nay, có chữ "từ dd/mm" | |
| 2 | Bấm ↶ ngay sau đó | Về lại ngày cũ như trước | |
| 3 | Máy thứ 2 sau đồng bộ | Thấy giống máy 1 | |

**Ghi chú kỹ thuật 3.696:** GCTC.gom: m.ngay=hôm nay, m.tuNgay=ngày gốc, m.gom=lúc gom, thuTu nối sau mẩu hôm nay; mẩu chung (ghi chép khối) → kieu 'dong' dòng đầu + mẩu mới cho dòng sau, xóa nhatKy[ngày gốc]; không tạo dấu xóa (tránh rào chặn mất 3.692). traVe theo dấu m.gom.

### Danh sách thử trên máy thật (3.695) — anh ghi Đạt / Chưa
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Hôm nay › 📜 | Danh sách ghi chú mọi ngày, tìm chữ được, bấm mở đúng ngày | |
| 2 | 📜 › ♻ Tìm ghi chú đã mất (đã nối Drive) | Ghi "Đã quét: …" từng nguồn; có mẩu thì tích → Lấy lại → mẩu về đúng ngày | |
| 3 | Ngày mai: 🛟 Sao lưu › So sánh | Bản mới có dòng "Ghi chú Hôm nay" khi máy thiếu | |

**Ghi chú kỹ thuật 3.695:** GCTC.tatCa / timMat (nguồn: dsSaoLuuMay/Drive .lich, docFile ln:banCu, lich.json + revisions, thư mục _Hệ thống/lich muc n|id) / them (bỏ noteXoa) / goiSL; js/17 goi.lich (máy + du_phong), mucThieuTuSaoLuu.ghiHN. Giới hạn: mẩu mất quá ~30 ngày hoặc chưa từng lên Drive có thể không tìm lại được.

### Danh sách thử trên máy thật (3.694) — anh ghi Đạt / Chưa
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Hôm nay (▤ Dòng) có việc chưa tick hôm trước | Tự hiện ở hôm nay, chữ "từ dd/mm", dòng báo "Đã mang N việc" | |
| 2 | Bấm ngày cũ trên lịch | Việc đã xong vẫn ở ngày đó; không chuyển gì | |
| 3 | Scan CCCD người hết vay | Tổ trưởng = tổ trưởng hiện tại của tổ gần nhất (xám) | |

**Ghi chú kỹ thuật 3.694:** js/04b2 dongMangSang + DONG_MANG (gọi trong veNhatKy js/04b3, chỉ khi LICH.chon = hôm nay); js/99n4 thongTin dùng o.toCu → M.T()[toCu].ten / KHO.toDanhBa.

### Danh sách thử trên máy thật (3.693) — anh ghi Đạt / Chưa
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Scan CCCD › Tất cả | Không còn dòng (chưa có tên) / ♻ Khôi phục; số Tất cả = Tổ trưởng + Hộ vay (+ Khác) | |
| 2 | Bấm dải ⏳ N bản chờ khai | Hiện đúng các bản đó, ✏ khai được; ✕ Về Tất cả | |
| 3 | Cột Tổ trưởng | Người TT cũ / hết vay có tên tổ trưởng chữ xám | |
| 4 | Cột Trạng thái | ✓ bản đủ; ⚠ rê chuột thấy lý do | |
| 5 | Điện thoại | Ẩn Ngày · Lưu, còn Trạng thái | |

**Ghi chú kỹ thuật 3.693:** js/99n4 bọc các hàm hiển thị của SCC (nạp sau js/99n3); loc 'cho' = nhom cxd; loc 'cxd' cũ tự đổi sang 'khai'. Bước tiếp (chưa làm): chuyển 4 nút của Scan cũ (Quản lý hồ sơ scan, Bổ sung ấp, Bản khôi phục, Nối lại từ Drive) rồi bỏ màn cũ — lập kế hoạch riêng.

### Danh sách thử trên máy thật (3.692) — anh ghi Đạt / Chưa
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Xóa 1 văn bản thử → mở máy khác | Máy khác cũng bỏ (vào Thùng rác) như cũ | |
| 2 | Dùng bình thường 1 ngày | Không có báo đỏ "Không đồng bộ: ngăn …" | |

**Ghi chú kỹ thuật 3.692:** js/36b DBN.matNgan + kiểm trong DBN.day (sau rào tổng cũ). Nguyên nhân gốc làm 1 máy trống ngăn Văn bản: chưa rõ.

### Danh sách thử trên máy thật (3.691) — anh ghi Đạt / Chưa
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Tab Văn bản › dải vàng › 🧹 Gỡ | Hết mọi dòng KẾT QUẢ GIAO DỊCH TẠI ĐIỂM GIAO DỊCH; văn bản thật giữ | |

**Ghi chú kỹ thuật 3.691:** js/06c vbKQGD nhận theo đầu trích yếu.

### Danh sách thử trên máy thật (3.690) — anh ghi Đạt / Chưa
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Tab Văn bản › dải vàng › 🧹 Gỡ | Hết dòng 13/GDX; văn bản thật giữ | |
| 2 | Scan CCCD › dải vàng › 🧹 Gỡ N dòng | Chưa xác định giảm mạnh; Tổ trưởng 95 / Hộ vay 61 giữ | |
| 3 | 🗂 Ma trận PDF › KQGD | Vẫn mở / đọc được như cũ | |

**Ghi chú kỹ thuật 3.690:** js/06c vbKQGD + dsGoVb, dsKhoRieng + cccd/tl; js/99n3 M.thua / baoThua / goThua (hook ở M.chipHTML js/99n).

### Danh sách thử trên máy thật (3.689) — anh ghi Đạt / Chưa
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Chip 📥 chờ khai › nhóm Khay › 🗑 Bỏ file kho riêng | Hết ảnh Scan chờ sắp xếp / file Ma trận PDF ở khay | |
| 2 | Khay chờ, thanh dưới | Có 🗑 Bỏ file kho riêng cạnh Duyệt tất cả | |
| 3 | Tab Văn bản › dải vàng › 🧹 Gỡ N mục | Hết dòng KQGD 13/GDX; văn bản thật giữ; Ma trận PDF vẫn đủ | |
| 4 | Chạy lại 🗂 Lập chỉ mục | Không thêm file thư mục Scan / Ma trận PDF vào khay | |

**Ghi chú kỹ thuật 3.689:** js/06c dsKhoRieng (+ TC.thuMuc.cho/hsv/ka), biet thêm anhDrive; js/06a veChoKhai gọi nutBoNhanhCho(false, true); js/04e thanh dưới nutBoNhanhCho(true); lệnh f05.boTatCa; js/06c vbKhoRieng / goVbKhoRieng, js/04c dải báo.

### Danh sách thử trên máy thật (3.688) — anh ghi Đạt / Chưa
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Khay chờ › 🗑 Bỏ file kho riêng | Hết file Ma trận PDF ở khay; Drive còn nguyên | |
| 2 | Gõ ô tìm, 🗑 Bỏ các file đang hiện | Chỉ bỏ file đang hiện | |
| 3 | Dọn kho › 🛟 Sao lưu › So sánh bản trước hôm mất → Lấy lại | Văn bản đủ số hiệu / trích yếu, không trùng, chip chờ khai giảm | |
| 4 | Chạy lại 🗂 Lập chỉ mục | Không thêm file Ma trận PDF vào khay; báo bỏ qua N file kho riêng | |

**Ghi chú kỹ thuật 3.688:** js/06c KHO_RIENG_TM + laKhoRieng; js/10 gomTatCaDon bỏ thư mục gốc Ma trận PDF; js/05 choKhoRieng / choDangHien / boNhieuCho; js/17 mucThieuTuSaoLuu thêm .thay / .trung.

### Danh sách thử trên máy thật (3.687) — anh ghi Đạt / Chưa
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Tab Scan › 🗂 Quản lý hồ sơ scan | Không còn 🔎 Rà CCCD đã lưu | |
| 2 | Scan CCCD › ⋯ | Có 🔎 Rà đọc lại; có 🧹 Dọn ảnh tải về khi máy có ảnh tải từ Drive | |

**Ghi chú kỹ thuật 3.687:** xóa js/42; rsSo + sxHanCCCD ở đầu js/43; bỏ sxCatXuLy; lệnh scc.donAnh ở js/99n3.

### Danh sách thử trên máy thật (3.686) — anh ghi Đạt / Chưa
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Tab Scan › Quét | Hộp Quét gì? chỉ Tài liệu · Chữ ký + nút sang Scan CCCD | |
| 2 | Bấm nút sang Scan CCCD | Mở tab Scan CCCD + hộp quét | |
| 3 | Tab Scan, Ctrl+V ảnh CCCD | Ảnh vào Scan CCCD | |
| 4 | Quét tài liệu, chữ ký như cũ | Không đổi | |

**Ghi chú kỹ thuật 3.686:** js/35 SC_LOAI bỏ cccd, lệnh f35.sangSCC; js/12 napCheScan → tailieu; js/46 dán → SCC.nhanFile; js/81 scSangThe → SCC.nhanFile; js/99n2 thêm M.nhanFile.

### Danh sách thử trên máy thật (3.685) — anh ghi Đạt / Chưa
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Sổ hộ vay › 🪪 Quét CCCD người chưa có mã KH, tích Lưu ảnh vào tủ | Bản ở Scan CCCD, tên "số - Họ tên - CCCD" | |
| 2 | 01/TD › Quét CCCD người có mã KH | Như cũ "MãKH - Họ tên - CCCD" | |

**Ghi chú kỹ thuật 3.685:** js/44 qcLuuTu: có số → `scc:1`; không mã KH → `khoaCCCD` + tên thật (SCC.ten).

### Danh sách thử trên máy thật (3.684) — anh ghi Đạt / Chưa
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | ⋯ › 🔎 Rà đọc lại bản chưa đọc | Chạy lần lượt, có Dừng; xong báo số đọc được | |
| 2 | Chip 🔎 Cần rà | Các bản có ⏰ / 🔎, rê chuột thấy lý do | |
| 3 | Bản tổ trưởng / khách thẻ cũ | ⏰ thẻ hết hạn từ … | |

**Ghi chú kỹ thuật 3.684:** `SCC.raCua(k)` → {ds, het} từ k.cccdDoc; `raHan` dùng toCCCDHan0 (js/22g, ngày ISO); thongTin bọc thêm o.ra / o.raHet; `raChay(tat)` dùng sxAnhDoc + docCCCD, Dừng = nút chung (QUET.dung).

### Danh sách thử trên máy thật (3.683) — anh ghi Đạt / Chưa
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Quét CCCD từ PDF nhiều trang (thẻ trên nền trắng) | Đủ thẻ các trang ở ① Chỉnh | |
| 2 | Quét Bản photo từ PDF nhiều trang | Mỗi trang tách 2 mặt | |
| 3 | Tích vài bản → 💾 Lưu PDF | Ra file PDF 4 người / A4 | |
| 4 | ☁ Lên Drive | Các bản lên Drive ngay | |

**Ghi chú kỹ thuật 3.683:** `QUET.trangPDF(f, loai, to)` → [{goc, to}] (scDoThe js/81 cho CCCD); `to` bản photo nhiều trang = `tệp-trang`. SCC lệnh `luuPDF` / `lenDrive` (nạp HS.ds = D.scan trước).

### Danh sách thử trên máy thật (3.682) — anh ghi Đạt / Chưa
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | ✏ Sửa bản tổ trưởng cũ còn vay → 🔎 Tra | 1 dòng `M31 • vay TT cũ` | |
| 2 | Bấm Chọn | Tổ theo Mẫu 31 | |
| 3 | Tổ trưởng hiện tại có vay → Chọn | Vai Tổ trưởng, tổ của mình | |

**Ghi chú kỹ thuật 3.682:** `SCC.gopKQ(m31, tt)` gắn dòng TT vào dòng Mẫu 31 (`r.tt`); veKQ hiện thêm nhãn; sChon dùng r.tt khi TT hiện tại.

### Danh sách thử trên máy thật (3.681) — anh ghi Đạt / Chưa
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Mở / tải lại app | Nhóm Tủ tài liệu có ngay 🗂 Ma trận PDF và 🪪 Scan CCCD, không hiện sau | |
| 2 | Điện thoại: thanh dưới | Hiện bình thường | |

**Ghi chú kỹ thuật 3.681:** js/23 cuối file: `dhVe(); dtVe();` → chạy ở DOMContentLoaded (nếu trang còn đang nạp).

### Danh sách thử trên máy thật (3.680) — anh ghi Đạt / Chưa
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Quét bản mới (ảnh có sẵn, 2–4 người) | Tự mở ① Chỉnh, mỗi người Mặt trước \| Mặt sau, có ảnh gốc khung xanh | |
| 2 | Chạm mặt sau người 1 rồi mặt trước người 2 | 2 ảnh đổi chỗ, dòng Người n ghi lại người | |
| 3 | ✂ Chỉnh viền / bấm ảnh gốc | Màn kéo 4 góc; xong quay lại ① với ảnh mới | |
| 4 | 🔄 Lật | Ảnh xoay 180° | |
| 5 | Xem trước › | PDF thẻ 4 người / A4 | |
| 6 | ③ 🖨 In / 💾 Lưu vào máy / 📤 Gửi Zalo / 🖼 JPG | Chạy, nút có ✓ | |
| 7 | ③ 🗄 Lưu vào Scan CCCD | Người rõ lưu luôn; người chưa rõ → danh sách để kiểm | |

**Ghi chú kỹ thuật 3.680:** `SCC.buoc1/2/3`, `SCC.B` (bước, ô chọn, PDF), `oList/oDat` (ô ảnh phẳng [trước, sau, …] → hàng người; đổi ô → traDong lại), `veGoc` (ảnh gốc + khung từ it.q.khung qua QUET.cv), `pdf()` lưu ảnh tạm `sccq_…` → dungPDFThe → `boTam` dọn. buocHTML dùng onclick SCC.buoc*().

### Danh sách thử trên máy thật (3.679) — anh ghi Đạt / Chưa
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Chip ⧉ Trùng | Hiện các tổ trưởng bị lưu 2 lần, đứng cạnh nhau | |
| 2 | Bấm ⧉ → ✓ Giữ bản đẹp | Còn 1 bản, đủ tên / mã KH / ảnh; bản kia ở Thùng rác | |
| 3 | Bấm ↩ Hoàn tác ngay sau gộp | Bản kia về lại | |
| 4 | Quét lại 1 tổ trưởng đã có bản | Hiện Giữ cũ / Dùng mới, không thêm dòng | |
| 5 | ⋯ › Dựng lại từ Drive | Không thêm bản trùng | |
| 6 | Vẫn còn trùng mà chip không nhận | Anh báo 2 dòng đó ghi mã KH / số gì (không gửi số thật) | |

**Ghi chú kỹ thuật 3.679:** `SCC.khoa(ma, so)` → ['m…', 's…'] (+ quy đổi KHO.timCCCD / ttTheoSo / danh bạ cccd); `SCC.khoaK(k)`; `SCC.trung()` nối nhóm (cache theo D.scan + kỳ DS tổ); `SCC.gop(id)` / `SCC.gopGiu(id)`; keHoach Drive dùng chỉ mục theoK. timTT: có so / cmnd mà chỉ khớp họ tên + ns → nghi.

### Danh sách thử trên máy thật (3.678) — anh ghi Đạt / Chưa
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Bảng Scan CCCD, người đã tất toán | Cột Tổ trưởng trống, cột Ấp có | |
| 2 | Người còn vay | Tổ theo Mẫu 31 mới nhất | |
| 3 | Tổ trưởng đang vay ở tổ khác | Vào tổ mình làm tổ trưởng | |
| 4 | ✏ Sửa → cây LỌC ĐỊA BÀN | Chọn sẵn theo luật; chọn tổ → Lưu → Đã khai | |
| 5 | ✏ Sửa người hết vay → 💡 Máy gợi ý | Có tổ cũ / ấp theo địa chỉ thẻ; bấm → cây nhảy | |
| 6 | Chỉ chọn tới ấp → Lưu | Bản có xã / ấp, không tổ | |
| 7 | Lọc của tab sau khi đóng hộp | Không đổi | |

**Ghi chú kỹ thuật 3.678:** `SCC.conVay(c)` = mon>0 và kỳ danh bạ ≥ `slMau31Moi()`. `M.nguoi` → r.toTheo (tt / vay / ap / tp), r.toCu, r.toCuKy. `PV_DUNG.sccs` (S = M.S.db, sau = M.sauCay: chỉ coi là khai khi khác giá trị ban đầu toGoc / apGoc). Gợi ý `M.goiY`; chọn ấp → `M.S.apCay` → luuSua ghi k.xa / k.ap + tay.to. Ô Xã / Điểm / Ấp cũ (`M.veDBCu`) còn giữ làm dự phòng khi không có pvVeCay.

### Danh sách thử trên máy thật (3.677) — anh ghi Đạt / Chưa
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Chip Tổ trưởng | Tổ trưởng không vay / đã tất toán (đã có CCCD) nay có nhãn TT | |
| 2 | ▣ Khung xem 1 tổ trưởng | Dòng "Nhận TT theo" (mã KH / số CCCD / CMND cũ / họ tên + ngày sinh) | |
| 3 | ⚠ Cần khai "Có thể là tổ trưởng …" → ✏ › 👑 → Chọn → Lưu | Thành TT, số CCCD trên thẻ giữ nguyên | |
| 4 | Chip TT còn thiếu CCCD | Giảm đúng, chỉ còn tổ thật sự chưa có | |
| 5 | Tổ trưởng vẫn chưa nhận | Anh báo em dòng Danh sách tổ ghi gì (Mã TT / số / ngày sinh) — không gửi số thật | |

**Ghi chú kỹ thuật 3.677:** `SCC.timTT` (js/99n) + chỉ mục `ttSo0` (số 11 / 8 chữ số → thêm 0), `ttTen` (họ tên → các dòng, kèm `ns` yyyymmdd). `M.nguoi` nhận thêm theo số CCCD khi Mã TT trống (`ttTheoSo`, bỏ khi Mã TT khác mã KH). Ngày sinh: QR / Mẫu 31 (`M.ngay8`). Chip thiếu: tổ có bản vai `tt` cùng mã tổ coi là đã có.

### Danh sách thử trên máy thật (3.676) — anh ghi Đạt / Chưa
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Scan CCCD › ✏ một dòng | Trái ô nhập, phải ảnh 2 mặt; khung App đọc từ thẻ | |
| 2 | Bản chưa đọc ra tên → 🪪 Đọc lại → ↓ Dùng số này | Điền số, tự tra, bảng kết quả hiện | |
| 3 | 🔎 Tra Mẫu 31 / 👑 Tra DS tổ trưởng theo họ tên | Đủ người trùng tên, có kỳ; tổ trưởng cũ ghi TT cũ | |
| 4 | Bấm Chọn 1 dòng → 💾 Lưu (Ctrl+Enter) | Đủ tên / mã KH / CCCD / tổ; hết ⚠ | |
| 5 | Xã › Điểm › Ấp → bấm tổ | Tổ đúng, lưu giữ khi nạp Mẫu 31 mới | |
| 6 | 📷 / 🖼 thay mặt sau | Ảnh mới hiện, ô đang gõ không mất | |
| 7 | ⚲ Lọc Xã → bản khai tay xã / ấp | Vẫn hiện trong danh sách | |
| 8 | ▣ Khung xem → 💾 Xuất file | 3 file JPG nhẹ đúng tên | |

**Ghi chú kỹ thuật 3.676:** "Mẫu 31 các kỳ" = danh bạ gộp `KHO.dsKhach()` (mỗi khách giữ bản kỳ mới nhất có mặt, trường `ky`) — chưa có bảng riêng từng kỳ; DS tổ trưởng các kỳ = `dsTTDs()`. Kết quả đọc thẻ lưu `k.cccdDoc` (`sxGhiDoc`). Thay mặt thẻ: `chuanAnhCT` + `luuAnhHS`, đặt `canDay` nếu đã lên Drive. Hộp không dùng `window.__k` / `veDiaBan` của hộp cũ (tránh sửa thẳng bản ghi trước khi Lưu).

### Danh sách thử trên máy thật (3.675) — anh ghi Đạt / Chưa
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Điện thoại › Scan CCCD › ▦ Bảng | Họ tên · Mã KH · Tổ trưởng · Ấp · ✏ vừa màn; ⋯ ❓ thấy được | |
| 2 | Điện thoại › ✏ trên 1 dòng | Hộp Sửa / khai báo các ô 1 cột, không tràn | |
| 3 | Máy tính 1024px | ❓ không bị cắt mép phải | |

**Ghi chú kỹ thuật 3.675:** chỉ thêm CSS cuối `SCC.CSS` (js/99n-scan-cccd.js); cột ẩn theo `nth-child(6/7)` của `.scc-ds` — đổi thứ tự cột Bảng phải sửa theo.

### Danh sách thử trên máy thật (3.674) — anh ghi Đạt / Chưa
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Tủ tài liệu › 🪪 Scan CCCD | Thanh nút như tab Scan; chip đủ số; Bảng Họ tên · Mã KH · Tổ trưởng · Ấp · Ngày · Lưu | |
| 2 | + Quét bản mới | Hộp Quét gì? (CCCD · Bản photo CCCD · Chữ ký mờ) × Camera / Ảnh có sẵn; nhớ lần trước | |
| 3 | Bản photo CCCD → ảnh tờ photo | 1 tờ ra 1 người đủ 2 mặt | |
| 4 | Chip TT còn thiếu CCCD → 📷 Quét | Dòng mới gán đúng tổ trưởng đó | |
| 5 | ⚲ Lọc → Xã / Hội / Tổ | Danh sách + số chip theo địa bàn; 📍 ✕ bỏ lọc | |
| 6 | ✏ trên dòng ⚠ → khai tổ / tên → 💾 | Hết ⚠; nạp Mẫu 31 lại không mất ô đã khai | |
| 7 | ▣ Khung xem · phím ↑ ↓ | Ảnh 2 mặt + số CCCD, chuyển người nhanh | |
| 8 | 🌳 Cây địa bàn → bấm tổ | Về Bảng, lọc đúng tổ | |

**Ghi chú kỹ thuật 3.674:** `QUET` (js/99mq) chỉ gom hàm sẵn có (QTL.anh, XLN.lam, sxChiaDoi, moManCG, moCamera, qcTrangPDF). Lọc địa bàn dùng `PV_DUNG.scc` + `pvGan` (phạm vi chung các tab) — bản chỉ lọc được khi có mã tổ khớp Danh sách tổ kỳ đang dùng. Khóa máy mới: `tuhoso_scc_xem`, `tuhoso_quet_chon`.

### Danh sách thử trên máy thật (3.673) — anh ghi Đạt / Chưa
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Tủ tài liệu › 🪪 Scan CCCD | Tab mở; báo nếu chưa nạp Danh sách tổ / Mẫu 31 kỳ 31/12 năm trước; danh sách bản CCCD đã lưu hiện đủ | |
| 2 | 🖼 Chọn ảnh có sẵn → chọn 2–6 ảnh CCCD | Mỗi người 1 dòng, 2 mặt ghép đúng, số CCCD đọc được, Kết quả: Tổ trưởng / Hộ vay + tổ, ấp | |
| 3 | Ảnh không đọc được số → gõ số / tên | Tra ra người ngay | |
| 4 | Người đã có bản → Giữ bản cũ / Dùng bản mới → 💾 Lưu | Dùng bản mới: bản cũ vào Thùng rác; file Drive đúng tên | |
| 5 | 📷 Webcam / camera | Chọn được webcam rời, chụp ra dòng mới | |
| 6 | ☁ Dựng lại từ Drive | Hộp xem trước số Bổ sung / Thêm / Khớp / Trùng; Áp dụng → bản ♻ có lại tên, mã KH | |
| 7 | Tra cứu KH › người có CCCD | Chip ✓ CCCD, bấm xem ảnh | |

**Ghi chú kỹ thuật 3.673:** chốt chặn bọc `kdDbnAp` / `DBN.SO.kd.ap` (nhận) và `DBN.day` (gửi) — lệnh null cho `scan|id` / `kyAnh|id` không có trong `D.rac` / `daXoaHan` / ngăn khác thì hoãn 1 vi tác vụ rồi xét lại; nhật ký ở khóa máy `tuhoso_scc_chan`. Đếm bản CCCD ở `tuhoso_scc_dem`.

### Danh sách thử trên máy thật (3.672) — anh ghi Đạt / Chưa
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Scan › ☁ Nối lại từ Drive | Hộp xem trước: số file đã đọc (~453), Nối được n, các nhóm giữ nguyên | |
| 2 | Bấm ☁ Nối n bản | Các bản đó tên `cccd-<số>` như Drive, hết dấu ♻, nút ♻ Bản khôi phục giảm | |
| 3 | Mở 1 bản vừa nối | Xem được ảnh / PDF; trên Drive không sinh file mới | |
| 4 | Còn lại (nhiều bộ cùng số…) | Giữ nguyên, xem tay | |

**Ghi chú kỹ thuật 3.672:** chỉ GET Drive; bản nối có driveId → `scanCanDay` không đẩy lại; 🧹 Sắp xếp sau đó dời PDF + 2 ảnh như bản thường.

### Danh sách thử trên máy thật (3.671) — anh ghi Đạt / Chưa
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Scan › Bảng | Dòng trống tên hiện *♻ Khôi phục · ngày* (chữ nghiêng xám) | |
| 2 | Thanh Chờ sắp xếp › ♻ Bản khôi phục | Chỉ còn bản khôi phục; bấm lại → đủ danh sách | |
| 3 | Bản khôi phục đã đọc được số CCCD trùng khách đã có bản | Cột Trạng thái có ⧉ (rê chuột: tên bản đã có) | |
| 4 | 🗂 Quản lý › ⏳ Chờ sắp xếp | Khối ⧉ Bản khôi phục trùng — không nằm ở ✓ Xác định chắc | |
| 5 | Tích các bản ⧉ › 🗑 Xóa | Vào Thùng rác, khôi phục được | |
| 6 | 2 máy: máy A xóa hẳn 1 bản scan trong Thùng rác → máy B đồng bộ | Máy B không hiện thanh đỏ "còn n bản scan có ảnh…" | |

**Ghi chú kỹ thuật 3.671:** `kdXoaAnhScan` chỉ xóa ảnh trong máy (hs_<id>_matTruoc / _matSau / trang), không gọi Drive; `KD_RAC_BO` chỉ trong phiên (xh tới ở phiên sau → ảnh còn mồ côi, ít gặp vì 2 khóa cùng 1 file thay đổi). SKP.trung so số CCCD (cccd / khoaCCCD / cccdDoc / CCCD Mẫu 31 theo mã KH).

### Danh sách thử trên máy thật (3.670)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Giấy lĩnh in | Tại Ngân hàng: Chính sách xã hội Gò Dầu | |

**Ghi chú kỹ thuật 3.670:** gdxC gl670 + glTaiNHCach (js/26).

### Danh sách thử trên máy thật (3.669)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Giấy lĩnh in | Có PHÒNG GIAO DỊCH GÒ DẦU | |
| 2 | ⚙ › Để chấm | Dòng chấm ghi tay | |

**Ghi chú kỹ thuật 3.669:** gdxC gl669 (tự điền 1 lần) + glPGDCach (js/26).

### Danh sách thử trên máy thật (3.668)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Mẫu 12, điểm > 15 tổ, 15 dòng, In sẵn tên | 2 tờ, STT tờ 2 từ 1 | |
| 2 | Bỏ vài tổ rồi In / Word | Tổ bỏ không in | |

**Ghi chú kỹ thuật 3.668:** GDX_M12 (bỏ chọn, chỉ trong bộ nhớ), gdxM12Phan (chia tờ) — js/26.

### Danh sách thử trên máy thật (3.667)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Giao dịch xã › Mẫu 12 › 📝 Word, mở bằng Word | 1 trang, giống bản in, sửa được | |

**Ghi chú kỹ thuật 3.667:** gdxHTML12Word + gdxWord12 (js/26); hsoDocx data-cao-than (js/25b).

### Danh sách thử trên máy thật (3.666)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Sao kê toàn PGD theo chương trình / TK 105 | Nhanh hơn, số + bản in như cũ | |

**Ghi chú kỹ thuật 3.666:** TDN_NF (js/04e) · coChuHTML đổi chuỗi (js/02).

### Danh sách thử trên máy thật (3.665) — anh ghi Đạt / Chưa
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Hồ sơ Tổ › chọn tổ ~90 người › 10A › 👁 Xem | 5 trang; trang 1: 1–30 hai cột; trang 2: 31–100, ô trống chấm, "Tổng số: N tổ viên." | |
| 2 | Trang 3 / 4 / 5 | Bắt đầu lần lượt "II.", "5.", "III."; trang 5 còn chỗ UBND ký | |
| 3 | 🖨 In / 📄 Word | Bản in và Word cùng 5 trang, đầu trang như xem | |
| 4 | Tổ có Trưởng ấp / Thư ký tên dài | Vẫn 5 trang, trang 1 vẫn đủ 1–30 | |

**Ghi chú kỹ thuật 3.665:** thứ tự tổ viên vẫn theo Mã KH (3.449) — mẫu anh gửi xếp Tổ trưởng, Tổ phó đầu rồi theo tên: chưa đổi, chờ anh quyết.

### Danh sách thử trên máy thật (3.664) — anh ghi Đạt / Chưa
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Tra cứu KH › danh sách tổ (lọc 1 điểm, 1 Hội) › 🖨 In DS tổ | A4 ngang, 12 cột, tên không gãy dòng | |
| 2 | Cột Tuổi TT / Tuổi TP | Tuổi tròn đến ngày số liệu; tổ phó không phải khách vay → trống | |
| 3 | Cột SĐT tổ phó | Theo File Tổ trưởng (MOBILETP) | |
| 4 | Cột Dư nợ tổ + dòng Cộng điểm | Khớp tổng dư nợ tổ trên Tra cứu / Tổ TK&VV cùng kỳ | |

**Ghi chú kỹ thuật 3.664:** File Tổ trưởng không có ngày sinh tổ phó → tra danh bạ khách theo mã KH tổ phó (MATP); tổ chỉ có Thông tin tổ trưởng (không DSTO) thì SĐT tổ phó trống.

### Danh sách thử trên máy thật (3.663)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | iPhone: Scan tài liệu 3 trang → 🖼 Gửi ảnh JPG → Zalo | Zalo nhận 3 ảnh | |
| 2 | Máy tính: 📋 Chép ảnh → Ctrl+V vào Zalo PC | Dán được 1 ảnh | |

**Ghi chú kỹ thuật 3.663:** scanNutJPG / scanDsJPG / scanGuiJPG / scanChepAnh (js/35); QTL.guiNhieu.

### Danh sách thử trên máy thật (3.662)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Scan quét nhiều trang, đổi kiểu lọc trong hàng chờ | Màn hình không đứng; ảnh như cũ | |

**Ghi chú kỹ thuật 3.662:** thêm gói bọc apLoc mới → thêm biến giữ bản cũ vào XLN.CHUOI + hàm lọc vào XLN.TEN_PHU (t461 ⑦ bắt).

### Danh sách thử trên máy thật (3.661)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Scan quét nhiều trang / CCCD (máy văn phòng + iPhone) | Màn hình không đứng; ảnh như cũ | |

**Ghi chú kỹ thuật 3.661:** XLN (cuối js/13) — thêm hàm mới vào bước hình học thì thêm tên vào XLN.TEN (t461 ① bắt lỗi rơi về cách cũ).

### Danh sách thử trên máy thật (3.660)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Họp: gõ ngày 20/12, giờ 8h30, Hạn 18/12; bấm 📅 | Hiện 20/12/2026, 08:30; lịch máy mở được | |
| 2 | Scan: quét 5 trang tài liệu | Ảnh như cũ, nhanh hơn rõ | |

**Ghi chú kỹ thuật 3.660:** NGVN (js/21) — ô date ẩn .ngvn-an mang data-lenh nơi gọi; nenSang3 + gtBang (js/13).

### Danh sách thử trên máy thật (3.659)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Ghi chú dòng có ảnh | Chip 🖼 / 📄 nhỏ cùng hàng; bấm mở xem; 🗑 Gỡ ảnh được | |

**Ghi chú kỹ thuật 3.659:** nkChipAnh + nkDinhHTML(m, boAnh) (js/04b2); nkGoXem.

### Danh sách thử trên máy thật (3.658)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Ghi chú › 📷 Chụp ảnh (laptop), chế độ 📄 Tài liệu | Khung xanh bám mép giấy; ảnh lưu đã cắt, nền trắng | |
| 2 | Mở ảnh cũ trong ghi chú › ✂ Cắt viền / ⌗ Kéo 4 góc / ↺ Ảnh gốc | Cắt đúng; về gốc được | |
| 3 | 📋 Chép ảnh → Ctrl+V vào Zalo PC; điện thoại 📤 Gửi | Ảnh đã cắt gửi được | |

**Ghi chú kỹ thuật 3.658:** QTL (js/13b) dùng chung — chỗ khác cần quét gọi QTL.chup / QTL.chuan; NKQ (js/04b7) chỉ phần ghi chú; móc CG.tra (js/12).

### Danh sách thử trên máy thật (3.657)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Mở app máy đã có ma trận chốt (bản cũ), xem lịch sử năm 1 khách | Như cũ; sau ~1 phút rảnh bản trong máy tự đổi dạng gọn | |

**Ghi chú kỹ thuật 3.657:** MTT.gon (js/99k) · slHenGon(id, doi) (js/22) · tools/so_khoa_may.py + tests/khoa_may.json + kiem.py khoa_may_la.

### Danh sách thử trên máy thật (3.656)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Ghi chú: Enter / Backspace / kéo thả Note màu / 📎 | Như cũ | |

**Ghi chú kỹ thuật 3.656:** bộ nghe khối ghi chú cuối js/04b2 (focusout, drag, touch) và js/04b3 (focusin/out, keydown, mousedown).

### Danh sách thử trên máy thật (3.655)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | 2 máy cùng ghi TO-DO | ~1 phút sau 2 máy đủ dòng | |
| 2 | 💾 Sao lưu › Nhật ký đồng bộ | Có dòng sổ "Lịch · ghi chú" | |

**Ghi chú kỹ thuật 3.655:** DBL (js/36e); DBN sổ 'lc' (TEN_SO 'Lịch · ghi chú'); bọc dayLichLenDrive / gopLich / taiLichTuDrive.

### Danh sách thử trên máy thật (3.654)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Mở app ở Hôm nay | Cột Xã · Tổ hiện ngay | |
| 2 | Vừa mở app vừa gõ ghi chú | Ít giật; chip ⚡ dựng sẵn chờ lúc rảnh | |

**Ghi chú kỹ thuật 3.654:** GCDB.danhBa / coNguon / choDB; SL_THAO_TAC (js/22-so-lieu).

### Danh sách thử trên máy thật (3.653)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Mở app (lần đầu sau cập nhật) rồi chờ 1–2 phút | Bảng cũ tự chuyển ngầm | |
| 2 | Mở lại app, đổi kỳ | Nhanh, ít giật hơn; số liệu y như trước | |

**Ghi chú kỹ thuật 3.653:** sl_b_* có cờ gon=1; slCotGon / slBangGon / slJsonThay / slHenGon / slChayGon.

### Danh sách thử trên máy thật (3.652)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Việc giao → TO-DO → tick xong | Cuộc họp hiện ✓ xong | |
| 2 | Việc giao hạn đã qua | ⏰ quá hạn + chip Cần xử lý | |
| 3 | 📋 Chèn mẫu, 🖨 In biên bản | Đủ đề mục, ảnh, chỗ ký | |

**Ghi chú kỹ thuật 3.652:** NKH.tt / quaHan / mau / goiTP / hopDB / coNgay; GCDB ngoài 'nkhl'; D.cauHinh.hopMau.

### Danh sách thử trên máy thật (3.651)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Gõ ghi chú lúc app đồng bộ Drive | Không nháy, không mất chữ | |

**Ghi chú kỹ thuật 3.651:** veNhatKy so e._h (HTML lần trước); giữ activeElement theo id / data-a1.

### Danh sách thử trên máy thật (3.650)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | 📓 Họp › ＋ Ghi cuộc họp, gõ nội dung, đóng, mở lại | Nội dung còn nguyên | |
| 2 | Việc giao có hạn → TO-DO | Dòng TO-DO ngày hạn có 📍 tổ | |
| 3 | 🖨 In biên bản | Mở bản in đủ mục | |

**Ghi chú kỹ thuật 3.650:** NKH (js/04b6); mẩu kieu 'hop' + trường hop; ntCheDo 'hop'; GCDB.dangKyNgoai / veK / idGoi.

### Danh sách thử trên máy thật (3.649)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Bấm ✓ Xác nhận n | Dòng tự nhận có ✓ như chọn tay; ↶ về như cũ | |

**Ghi chú kỹ thuật 3.649:** GCDB.demTuNhan / xacNhan; nút trong GCDB.nut.

### Danh sách thử trên máy thật (3.648)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Mở app, đổi kỳ, cuộn / gõ ghi chú trong lúc dựng | Mượt hơn, không đứng 1 giây | |
| 2 | Số liệu các báo cáo | Y như bản trước | |

**Ghi chú kỹ thuật 3.648:** slMoBangDan / SL_CHUAN_NHO (js/22-so-lieu); nhuongMay trong slKiemTra; twTinh31 tgK.

### Danh sách thử trên máy thật (3.647)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Bấm tiêu đề Tổ 3 lần | ▲ → ▼ → thứ tự ghi; dòng trống cuối | |
| 2 | 📎 › 📷 Chụp ảnh trên máy tính có webcam | Khung camera, chụp, Xong → ảnh kèm dòng | |

**Ghi chú kỹ thuật 3.647:** GCDB.oCot / dauBang / sapXem / doiSx; CAM.cb (js/12c) — xongCam trả ảnh cho cb; NK_CAM_CU (js/04b2).

### Danh sách thử trên máy thật (3.646)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Gõ dòng có CCCD / số KU / 'hộ <tên>' | Xem trước '📍 sẽ gắn: Tổ …' trước Enter | |
| 2 | Mở app → vào tab Tổ ngay | Có đủ tổ (không trống) | |

**Ghi chú kỹ thuật 3.646:** GCDB.chiMuc (cc / ku / ten), doHS, doHo, xem; choKy chờ KHO.soBang() > 0.

### Danh sách thử trên máy thật (3.645)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Gõ tên tổ ở ô Tổ (trên ô Gõ việc), Enter, rồi ghi 2 việc | 2 dòng 📍✓ cùng tổ | |
| 2 | Bấm 📍 dòng cũ → chọn Xã › Hội › gõ tổ | Lọc đúng, bấm tổ lưu | |

**Ghi chú kỹ thuật 3.645:** GCDB.G (chọn ghi mới, trong phiên) / C (hộp); GCDB.hang dùng chung; KM = kỳ Mẫu 31 mới nhất; bọc dongGoThem / dongThem.

### Danh sách thử trên máy thật (3.644)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Bấm 📍＋ dòng Huỳnh Văn Tùng → chọn tổ | 📍✓ Xã › Tổ | |
| 2 | Dòng Tổ Nguyễn Minh Luân (mã KH tổ khác) | 📍 ? — bấm chọn | |

**Ghi chú kỹ thuật 3.644:** mẩu ghi chú thêm trường `dbTo` (mã tổ chọn tay); GCDB.chon / veHop / ghi; GCDB.do nhận mẩu hoặc chữ.

### Danh sách thử trên máy thật (3.643)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Mở app ở Hôm nay, chờ vài giây | Dòng TO-DO có 📍 Xã › Tổ | |
| 2 | ⇅ Sắp theo địa bàn | Gom theo Xã › Điểm GD › Tổ | |

**Ghi chú kỹ thuật 3.643:** GCDB.choKy / GCDB.daThu / GCDB.dangNap; dsTen có khóa tên ngắn (du:0).

### Danh sách thử trên máy thật (3.642)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | TO-DO LIST có dòng "Tổ <tên tổ trưởng> …" / mã KH | Hiện 📍 Xã › Tổ | |
| 2 | Bấm ⇅ Sắp theo địa bàn | Gom theo Xã › Điểm GD › Tổ, dòng chưa rõ cuối; ↶ về như cũ | |

**Ghi chú kỹ thuật 3.642:** GCDB (js/04b5) — GCDB.do / nhan / sap / sapNgay; js/04b3 gọi có typeof.

### Danh sách thử trên máy thật (3.641)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | 📈 Theo dõi hộ vay cả năm (lần đầu) | Thanh tiến độ Kiểm tra kỳ / Chốt từng tháng; tháng Đạt có số; chưa Đạt ghi thiếu file | |

**Ghi chú kỹ thuật 3.641:** MTT.kiemKy (js/99k) gọi slKiemTra(th, true) khi slDanhGia(th).daKiem = false.

### Danh sách thử trên máy thật (3.640)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | 📈 Theo dõi hộ vay cả năm 1 khách | T9, T10, T11 có số; T11 có số dư 105 đầu tháng; T1–T8 ghi lý do | |

**Ghi chú kỹ thuật 3.640:** MTT.dongSo / MTT.lyDo / MTT.loiDoc (js/99k); slMoGZ trả đối tượng (không parse lại).

### Danh sách thử trên máy thật (3.639)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Lọc Phường Gia Lộc ở Sao kê / Tra cứu | Không chữ đè; nút Tên ấp cũ ở dải tiêu đề | |

**Ghi chú kỹ thuật 3.639:** apCuGan chèn trước `.pv-dau-nut` (span .pv-apcu.pv-apcu-dau).

### Danh sách thử trên máy thật (3.638)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Tra cứu 1 khách › 📈 Theo dõi cả năm | 3 bảng; tháng có Mẫu 31 có số; đầu có ngày vay | |
| 2 | So 1 tháng với báo cáo Sao kê TK 105 cùng tháng | Dư nợ, trả lãi, trả gốc khớp (số dư 105 có thể khác nếu Sao kê khác ngày Mẫu 31) | |
| 3 | Báo cáo Sao kê TK 105 › bấm Mã KH | Mở theo dõi cả năm | |

**Ghi chú kỹ thuật 3.638:** MTT.lichSu / COT_KH (js/99k); HNAM.tinh (thuần) / ve / inHTML / aoa (js/99l); lệnh hnam.mo / nam / in / excel.

### Danh sách thử trên máy thật (3.637)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Để app mở > 1 giờ trên máy tính rồi dùng tiếp | Không bị hỏi đăng nhập; nếu chip vàng "chờ cấp lại quyền" thì bấm bất kỳ đâu là xanh lại | |

**Ghi chú kỹ thuật 3.637:** drVuaBam / drBamGiaHan / DR.choQuyen / DR.bamLuc / DR.BAM_GIA (js/06c); xepHangCho gộp GET trùng.

### Danh sách thử trên máy thật (3.636)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Nạp lại bộ file Excel quen thuộc | Số dòng / số liệu như cũ | |
| 2 | Xuất 1 báo cáo Excel | Mở được | |

**Ghi chú kỹ thuật 3.636:** THU_VIEN xlsx {url:'js/thu_vien/xlsx-0.20.3.full.min.js', khoa:'xlsx@0.20.3'}; tvKhoa / tvUrl / tvMa (js/01).

### Danh sách thử trên máy thật (3.635)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | 2 máy mở app; máy kia thêm ghi chú | Máy này thấy trong ~1 phút | |

**Ghi chú kỹ thuật 3.635:** DDOI.coDoi / GIAN 10 phút / localStorage tuhoso_ddoi_tok.

### Danh sách thử trên máy thật (3.634)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Để app tự lấy 10C / đồng bộ | Ô trạng thái hiện tên việc + n/tổng · %, xong báo ✓ | |
| 2 | Bấm ô trạng thái khi đang chạy | Hộp có mục Đang chạy | |
| 3 | iPhone | Thanh tiến độ trên thanh đáy | |

**Ghi chú kỹ thuật 3.634:** TIEN.CHO = 700 ms; vẽ lại 0,5 s khi còn việc; mã việc: p10c, kpdf, slday, slkeo, kdday, kdkeo, dbn_<sổ>, ch, mtt, mttxl, hangcho.

### Danh sách thử trên máy thật (3.633)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Mở app | Dưới tên app hiện tên đơn vị · số mục | |

**Ghi chú kỹ thuật 3.633:** #tb-donvi (js/23) cập nhật trong capNhatDau (js/20).

### Danh sách thử trên máy thật (3.632)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Có bản mới, mở app | Tự tải lại lên bản mới, không phải bấm | |

**Ghi chú kỹ thuật 3.632:** BMN.kiemMo / tuCapNhat / TU_LAN = 2.

### Danh sách thử trên máy thật (3.631)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Ma trận PDF › bấm 1 bản PDF | Đầu khung 1 hàng, PDF cao | |
| 2 | Tab 10C | Không còn bảng T1–T12 | |

**Ghi chú kỹ thuật 3.631:** .mtp-dau / .mtp-dau-ten (M.CSS); 10C ẩn ma trận khi typeof P10C!=='undefined'.

### Danh sách thử trên máy thật (3.630)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Máy còn bản cũ mở app (có mạng) | Phủ màn hình, bấm Cập nhật vào bản mới | |
| 2 | 💾 Sao lưu › Tắt cho mọi máy (máy tính) → mở iPhone | iPhone cũng tắt; bật lại tương tự | |
| 3 | Ma trận PDF › 10C: lọc Xã / Điểm / Hội, bấm tiêu đề cột | Lọc đúng, sắp ▲▼ | |
| 4 | Máy có quyền chỉ đọc: 10C › 🔄 Lấy ngay | 10C cũ ~13 tổ | |

**Ghi chú kỹ thuật 3.630:** DBN.rieng / chung / doiChung; lệnh dbn.doiChung; P10C.LOC / SX / locNhom / thSx; lệnh p10c.loc / sx / boLoc.

### Danh sách thử trên máy thật (3.629)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Sau khi app tự cập nhật, tắt mạng mở app | Vẫn mở được | |

**Ghi chú kỹ thuật 3.629:** dt-sw.js BAN = KHO bỏ tiền tố; fetch: c.delete(req, {ignoreSearch:true}) rồi put; activate dọn ?v= ≠ BAN.

### Danh sách thử trên máy thật (3.628)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | 💾 Sao lưu › Nhật ký đồng bộ | Có lượt Nhận về / Gửi đi, không lỗi lặp | |
| 2 | Tắt mạng iPhone, sửa ghi chú, bật lại | Ghi chú lên Drive, máy tính thấy | |

**Ghi chú kỹ thuật 3.628:** goiDrive tuyChon.khongCho; slGhiBlob(…, khongCho); DBN.gian / LOI / nk / ghiNK / nkHTML / ganTM; lệnh `dbn.doi`.

### Danh sách thử trên máy thật (3.627)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | 2 máy thêm ghi chú / văn bản gần cùng lúc, 1 máy đóng app | Máy còn lại / mở sau thấy đủ | |
| 2 | Đổi 1 cài đặt trên iPhone | Máy tính mở lại thấy | |

**Ghi chú kỹ thuật 3.627:** kdDbnChup / kdDbnAp / kdDbnLoc (bọc gopTuRemote); chDbnLoc / chDbn; DBN.CHAY (khóa lượt), chặn xóa hàng loạt trong DBN.day.

### Danh sách thử trên máy thật (3.626)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | 2 máy cùng lưu PDF vào Ma trận PDF | Cả 2 máy thấy đủ; Drive › Ma trận PDF có `td_kp_…json` | |

**Ghi chú kỹ thuật 3.626:** KPDF.dbnDangKy / dbnChuan / DBN_BO; base đọc bằng DBN.locGoc.

### Danh sách thử trên máy thật (3.625)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Máy tính nạp bảng, iPhone nạp bảng khác / xóa 1 bảng; mở lại cả 2 | 2 máy giống nhau | |
| 2 | Drive › Tủ hồ sơ › _Hệ thống › so_lieu | Có thêm file `td_sl_…json` nhỏ, meta.json vẫn còn | |

**Ghi chú kỹ thuật 3.625:** DBN.TT[sổ] lưu IDB `dbn_<sổ>` {tem, goc (băm), da, moc}; liệt kê lùi mốc 15 phút; khóa sổ sl: b|ô, x|ô, k|tháng, g|khóa (ndt, dbLuc gộp kiểu cũ); bảng choDay = {__cho:1} (chặn đè, chưa đẩy).

### Danh sách thử trên máy thật (3.624)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Máy tính nạp 1 bảng, iPhone nạp bảng khác, mở lại cả 2 | Cả 2 máy thấy đủ 2 bảng | |

**Ghi chú kỹ thuật 3.624:** slDayMeta: loi → SLM.choDayMeta = true, bỏ ghi; slChuanMeta giữ choDayMeta; bản lên Drive xóa choDayMeta.

### Danh sách thử trên máy thật (3.623)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Ma trận PDF › KQGD › 📋 Bảng số liệu; Báo cáo › Đối chiếu KQGD ↔ Mẫu 31 | Mở nhanh hơn, mã tổ / số như cũ | |

**Ghi chú kỹ thuật 3.623:** KQPDF.chuanTo(ATo) → {hội: [[tên chuẩn, b]]} đệm `ATo.__chuan` (defineProperty, không liệt kê; n = số khóa). toCuaCu giữ để so.

### Danh sách thử trên máy thật (3.622)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Ma trận PDF › KQGD › 📋 Bảng số liệu, đổi năm / tháng | Số như cũ, không đơ | |

**Ghi chú kỹ thuật 3.622:** KPDF.dongBo: loiSo → bỏ ghi sổ; canLai → chạy bù.

### Danh sách thử trên máy thật (3.621)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Để app rảnh 10 phút sau khi 10C đã lấy xong | Không báo lặp, máy không chậm | |

**Ghi chú kỹ thuật 3.621:** việc rảnh: P10C.sau (30 phút), MTT.loi / ghiLoi / choLoi.

### Danh sách thử trên máy thật (3.620)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Ma trận PDF › 10C khi CHƯA bật tự quét hộp đến | Dòng báo cần quyền chỉ đọc Drive + chỗ bật | |
| 2 | Bật ⋯ Nạp & KT › 🔄 Bật tự quét hộp đến (Google hỏi quyền đọc) → Ma trận PDF › 10C › 🔄 Lấy ngay | Lấy được biên bản 10C từ thư mục giao ban | |
| 3 | **TK 105 (chưa kiểm — anh 05/12 "ý 105 anh chưa kiểm tra được")**: Sao kê › Khách hàng › TK 105 của khách vay trong tổ (tk0) T11 | Chủ yếu ① ~32 khách chưa có TK 105; không còn hàng loạt ② | |
| 4 | Báo cáo chuẩn (giao ban) T11: cột tiền gửi theo điểm / Hội | Có số (mô phỏng ~68,38 tỷ sổ gắn tổ); trước 3.620 có thể trống | |
| 5 | Tab Tổ › 1 tổ › khách vay: số TK 105 | Số 10 số theo Mẫu 18 (khách tất nợ: theo Sao kê TK 105) | |
| 6 | Kiểm tra kỳ T11 nhóm 6 | Mục "Ấp của tổ: Mẫu 31 khác File Tổ trưởng" = khớp | |

**Ghi chú kỹ thuật 3.620:** T1 còn bước tải `xlsx.full.min.js` 0.20.3 — phiên sau trên môi trường `tu-ho-so` (mở host cdn.sheetjs.com).

### Danh sách thử trên máy thật (3.619)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Nối Drive, để máy rảnh 1–2 phút (hoặc Ma trận PDF › 10C › 🔄 Lấy ngay) | Báo "Đã lấy n biên bản 10C…"; ô Mới / Cũ đúng thư mục giao ban; thư mục giao ban không đổi | |
| 2 | Bảng tổ › Tổ trong DS giao ban | Chỉ tổ GL / TM1 / TM2; dòng đối chiếu khớp / app thiếu / giao ban thiếu | |

**Ghi chú kỹ thuật 3.619:** lần đầu ~50 file (~40 MB) tải dần khi rảnh, 5 file / lượt; khóa `D.cauHinh.p10c` {tm, xem}.

### Danh sách thử trên máy thật (3.618)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Ma trận PDF › 10C › 📥 Nạp nhiều file: vài PDF 10C mẫu mới | Xem trước: tên chuẩn có tên điểm đầy đủ; ChuaRoTo báo không nạp; Ghi → ô Mới ở bảng tổ | |
| 2 | Nạp 1 file mẫu cũ, chọn "Mẫu cũ" ở xem trước | Ô Cũ; Drive Ma trận PDF/10C/Mau 10C cu/ | |
| 3 | Dòng đối chiếu dưới tiêu đề bảng tổ | Số tổ khớp / app thiếu / giao ban thiếu hợp lý với DS 10C giao ban | |
| 4 | Tra cứu KH › bảng tổ › 10C mới của tổ đã nạp | Mở PDF bản app | |

**Ghi chú kỹ thuật 3.618:** loại mới vào kho PDF qua `KPDF.THEM.push({la, thuMuc, ten})`; 10C không có kỳ số liệu (khóa theo tổ).

### Danh sách thử trên máy thật (3.617)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | ⋯ › Tải & xuất › 📊 Tải Excel ma trận T11 | Như 3.615 (4 sheet, MA_TRAN_2026-11-30.xlsx) | |

**Ghi chú kỹ thuật 3.617:** gói / màn hình mới cần số đã chốt: `KHO.maTran(th, {bang:[…], cot:{mon:[…]}})`; màn hình đọc số liệu kỳ: `KHO.nap` (luật L1, kiem chặn).

### Danh sách thử trên máy thật (3.616)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Tab Tổ › Thử lại | Dựng lại, số như trước | |
| 2 | Để app rảnh | Thanh trạng thái ghi ⚡ Số liệu sẵn dùng … | |

**Ghi chú kỹ thuật 3.616:** ngoài lõi kho (js/22, 22g, 22k, 28, 29) không còn chỗ đọc thẳng TO_KS; gói / tab mới dùng `KHO.daDung / dsDaDung / boTinhLai / lamMoiBo`.

### Danh sách thử trên máy thật (3.615)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | ⋯ › Tải & xuất › 📊 Tải Excel ma trận T11 | Tên MA_TRAN_2026-11-30.xlsx | |
| 2 | 🧹 Tìm file rác | Không có DOI_CHIEU_MON_APP_… / MA_TRAN_2026-11-30.xlsx; file tên cũ MA_TRAN_2026-11.xlsx (nếu có) được liệt kê | |

**Ghi chú kỹ thuật 3.615:** gói mới đọc kho qua `KHO.daDung / kyDat / pdf / laGiuTen`; còn 7 chỗ code cũ đọc thẳng `TO_KS` (mốc kiem 7).

### Danh sách thử trên máy thật (3.614)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | ⋯ › Tải & xuất › 📊 Tải Excel ma trận T11 | Tải về MA_TRAN_2026-11.xlsx, 4 sheet; cộng cột Dư nợ sheet Món = ô Mẫu 31 | |
| 2 | Để máy rảnh vài phút (đã nối Drive) | Drive Số liệu/2026-11/MA_TRAN_2026-11.xlsx | |
| 3 | 🧹 Tìm file rác | Không liệt kê MA_TRAN_… | |

**Ghi chú kỹ thuật 3.614:** Excel chỉ lập từ bản đã chốt; ghi Excel cả tháng (~28.800 món) chạy liền 1 lượt nên chỉ làm khi máy rảnh, nút tải thì anh chủ động bấm (có vòng chờ). Lưu ý cũ chưa sửa: 🧹 Tìm file rác chưa bỏ qua `DOI_CHIEU_MON_APP_<ngày>.csv` (chờ anh duyệt).

### Danh sách thử trên máy thật (3.613)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Mở Nạp & KT | Tiêu đề cột tháng ghi đủ ✓ hoặc thiếu n (đỏ); thanh trạng thái báo 1 lần còn thiếu gì | |
| 2 | Để máy rảnh 1–2 phút | Thanh trạng thái: Đã chốt ma trận số liệu T../2026; không còn nút 🔒 ở ⋯ | |

**Ghi chú kỹ thuật 3.613:** tự chốt khi rảnh lấy `MTT.luc` (lần phím / chuột cuối); chỉ chốt tháng Mẫu 31 chốt tháng + Kiểm tra Đạt; mỗi lượt 1 tháng.

### Danh sách thử trên máy thật (3.612)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Nạp & KT, chờ ~10 giây | Cột T11 (nếu Đạt) có 🔒; rê chuột ghi lúc chốt + tổng kiểm khớp ô Mẫu 31 | |
| 2 | ⋯ › Nâng cao › 🔒 Chốt lại ma trận T11 | Báo số món · tổ · dòng KQGD; Drive có _Hệ thống/ma_tran/MT_2026-11.json.gz | |
| 3 | Ma trận PDF › CLT02: bấm 1 nửa T / ĐK | Nửa đó xanh đậm; quay lại vẫn giữ | |

**Ghi chú kỹ thuật 3.612:** tự chốt chỉ tháng đã dựng sẵn (mặc định tháng đang dùng + tháng trước); tháng cũ chốt khi mở tới hoặc bấm 🔒 Chốt lại. Báo cáo chưa đọc bản chốt (b3); Excel dễ đọc ở b2.

### Danh sách thử trên máy thật (3.611)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Ma trận PDF › CLT02 › 📋 Bảng số liệu (chờ vài giây lần đầu) | T11; dòng "CLT02 THÁNG 11/2026 — …" và "CLT02 ĐỊNH KỲ 01/01/2026 – 30/11/2026 — …"; cột tiêu chí có điểm tối đa | |
| 2 | KQGD › 📋 Bảng số liệu | Nhóm theo phiên; đủ cột mẫu 13/GDX | |
| 3 | Tháng › Cả năm, 📊 Excel | Excel đủ các tháng, dòng tiêu đề từng file | |

**Ghi chú kỹ thuật 3.611:** chữ tiêu đề cột KQGD đọc theo vị trí trên PDF (cột số); file nào không đọc được tiêu đề → tên chuẩn em soạn (`SOPDF.TEN_KQ`) — anh thấy tên nào sai thì báo để sửa.

### Danh sách thử trên máy thật (3.610)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Ma trận PDF › KQGD › 📋 Bảng số liệu, chọn T11 | Các phiên T11, dòng Hội + tổ có Mã tổ; số tổ chưa ghép ghi ở đầu bảng | |
| 2 | CLT02 › 📋 Bảng số liệu | Tháng / định kỳ · xã · tổ · xếp loại | |
| 3 | 🧩 Báo cáo của tôi gộp theo tổ, thêm cột "KQGD từng phiên" | Ngày phiên + dư nợ · thu nợ · lãi tồn · tiền gửi | |

### Danh sách thử trên máy thật (3.609)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Nạp & KT T11 | Mẫu 31: dư nợ ▲ + dòng món · KH · QH · KN (số tổ có sau khi Làm sạch & nạp lại) | |
| 2 | Mở nhóm Ⓓ | KHĐ số món; QH, khoanh số tiền + số món | |
| 3 | Rê chuột ô Mẫu 31 T11 | Có "so đầu năm …" | |

**Ghi chú kỹ thuật 3.609:** số tổ (Mẫu 31), số tổ viên (Danh sách tổ) tính lúc nạp — bảng nạp trước 3.609 chưa có, ô để trống phần đó tới khi nạp lại / Làm sạch & nạp lại.

### Danh sách thử trên máy thật (3.608)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Ma trận PDF › CLT02 | Mọi ô có file: "T │ ĐK", mỗi xã 1 hàng, cùng thứ tự | |
| 2 | Bấm nửa T / ĐK | Mở đúng file tháng / định kỳ | |

### Danh sách thử trên máy thật (3.607)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Ma trận PDF › CLT02: nạp 1 file CLT02 tháng (PDF) → Lưu | Ô tháng có T; Drive Ma trận PDF/CLT02/2026 có file | |
| 2 | Tổ TK&VV → thẻ 1 tổ của xã đó | Có "CLT02 tháng: <xếp loại> <điểm>" | |
| 3 | Nạp & KT | Không có dòng / cột nào của CLT02 | |

### Danh sách thử trên máy thật (3.606)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Nạp & KT | ☁ Hộp đến ngay sau 📥 Nạp file | |

### Danh sách thử trên máy thật (3.605)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Tủ tài liệu › 🗂 Ma trận PDF | Mở tab (như Văn bản), tiêu đề "Tủ tài liệu › Ma trận PDF" | |
| 2 | Bấm ô ngày → "← Ma trận" | Hộp xem PDF đóng, về tab | |
| 3 | 📊 Đối chiếu → nút ← trên thanh trên | Về lại ma trận | |

### Danh sách thử trên máy thật (3.604)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Rê chuột ô Danh sách tổ / NQH / KHĐ | Ghi số tổ / số món + tăng giảm so tháng trước | |

### Danh sách thử trên máy thật (3.603)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Như 3.602 | Như 3.602 | |

### Danh sách thử trên máy thật (3.602)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Nạp & KT | Thanh 1 hàng: tháng · Nạp file · ☁ Hộp đến · Kiểm tra lại · ⋯ · ❓ | |
| 2 | ⋯ | 4 phần, đủ nút cũ; ⇔ Tổng quan → có nút "Tổng quan ✕" trên thanh để về | |

### Danh sách thử trên máy thật (3.601)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Nạp & KT, cuối ma trận | 1 dòng "🔍 Kết quả kiểm tra … ✅ Đạt · khớp hết" (hoặc ⚠ n chênh lệch), gập | |
| 2 | Mở dòng đó | Chỉ mục ⚠; bảng đối chiếu chéo gập 1 dòng; chip Tất cả thấy đủ | |

**Ghi chú kỹ thuật 3.601:** nếu trước đây anh đã bấm chip lọc khác (Tất cả / ⚠ + ⓘ) thì app vẫn nhớ chip đó.

### Danh sách thử trên máy thật (3.600)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Nạp & KT, mở nhóm Ⓐ | Chỉ dòng Mẫu 31 có số; các dòng khác ✓ / ⚠; rê chuột thấy số | |

### Danh sách thử trên máy thật (3.599)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Mở Nạp & KT | Ⓑ mở 3 dòng; Ⓐ Ⓓ Ⓚ mỗi nhóm 1 dòng tóm tắt | |
| 2 | Bấm dòng Ⓐ | Mở đủ 6 dòng; mở lại app → gập lại | |

### Danh sách thử trên máy thật (3.598)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Đóng hẳn trình duyệt, mở lại app, vào Nạp & KT bấm ⇔ Tổng quan / ▾ Thu gọn ngay | Đổi ngay, không đơ | |
| 2 | Mở Tổng hợp / Tổ của tháng cũ (vd T3) | Chờ ~1 giây rồi ra số đúng | |

**Ghi chú kỹ thuật 3.598:** nếu máy anh trước đây đã chọn ⚡ Giữ sẵn "12 tháng" (lưu `slGiu='12'`) thì vẫn dựng 12 — chọn lại "2 tháng (mở app nhanh)". Bước B (lưu bộ đã dựng trong máy) chưa làm.

### Danh sách thử trên máy thật (3.597)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Như 3.596 (Ma trận PDF › KQGD) | Như 3.596 | |

### Danh sách thử trên máy thật (3.596)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Mở app (đã nối Drive), chờ ~10 giây | Báo "đã chuyển n file KQGD" (1 lần) | |
| 2 | 🗂 Ma trận PDF › KQGD | Đủ các ô như trước; bấm ngày xem PDF; ☁ / 📥 nạp file mới vẫn được | |
| 3 | Drive › Tủ hồ sơ › Ma trận PDF | Có so_ma_tran_pdf.json + KQGD/2026/KQGD_<điểm>_<ngày>.pdf; Số liệu/<tháng> không còn file KQGD | |
| 4 | Sao kê › Đối chiếu KQGD ↔ Mẫu 31 (nút 📊 Đối chiếu trong ma trận) | Ra số như trước | |

**Ghi chú kỹ thuật 3.596:** máy thứ 2 mở app: dấu xóa ở sổ kho Số liệu bỏ ô KQGD trong máy, sổ riêng kéo về khi mở ma trận / sau 8 giây. Cắm rút js/99ia: KQGD quay về kho Số liệu (ô đã chuyển nằm ở sổ riêng, không mất).

### Danh sách thử trên máy thật (3.595)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Tổ TK&VV, Giao dịch xã (ngày phát tiền / ngày GD trên mẫu 04, 12) | Ngày GD đúng ngày điểm như trước | |

### Danh sách thử trên máy thật (3.594)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Nạp & KT › T11 | Không còn cột ngày trống theo ngày KQGD; còn cột ngày Mẫu 31 thật (nếu có) | |
| 2 | Khôi phục DS 10C (🗑 Thùng rác của app hoặc Thùng rác Drive) → Tra cứu KH | Cột 10C mới hiện lại | |

### Danh sách thử trên máy thật (3.593)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Số liệu › Tổ TK&VV (kỳ 30/11) | 10 điểm, Phước Trạch ngày 06; số tổ mỗi điểm như trước | |
| 2 | Nạp & KT › Kiểm tra kỳ | Không có (hoặc ít) dòng "File Tổ trưởng ghi điểm … — Mẫu 31 …"; nếu có thì đúng tổ đã chuyển điểm | |
| 3 | 🗂 Ma trận PDF › KQGD | Hàng theo Mẫu 31 mới nhất; không còn "Chưa có trong cây địa bàn" cho điểm đang chạy | |

**Ghi chú kỹ thuật 3.593:** cây 🗺 Địa bàn (js/82) dựng từ `KHO.dsToKy` nên tự theo điểm mới. Danh mục ⚙ Cài đặt › Địa bàn vẫn còn dùng cho văn bản cấp điểm / Scan chọn địa bàn / gán món trực tiếp khi ấp chưa có tổ — đồng bộ bằng nút ⟳ Cập nhật danh mục theo số liệu (js/82) như cũ.

### Danh sách thử trên máy thật (3.592)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Tủ tài liệu › 🗂 Ma trận PDF › ☁ Lấy từ hộp đến, chọn 1–2 file KQGD trên Drive | Bảng xem trước của ma trận → Lưu → ô tháng hiện ngày GD; file gốc trên Drive vẫn còn | |
| 2 | Nạp & KT › 📥 Lấy từ hộp đến (file Mẫu 31) | Vẫn vào xem trước Nạp & KT như cũ | |

### Danh sách thử trên máy thật (3.591)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Nạp & KT › tháng 4: xem cột Kiểm của Mẫu 31 (hoặc nạp lại) | không còn "xuất 31/04/2026" (sổ cập nhật khi nạp lại / thay file) | |

### Danh sách thử trên máy thật (3.590)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | 📤 File đối chiếu 30/09 | ma_diem mọi dòng dạng TXN054xxxx (hoặc trống với vay trực tiếp chưa xác định điểm) | |

### Danh sách thử trên máy thật (3.589)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Ma trận PDF › nạp CLT02 tháng (PDF + Excel cùng lúc) | Excel “bỏ qua”, PDF ghi; ô có nhãn T | |
| 2 | Nạp lại Excel khi ô đã có PDF | bỏ qua, PDF giữ nguyên | |

### Danh sách thử trên máy thật (3.588)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Nạp & KT | không còn dòng KQGD / CLT02 / DS 10C | |
| 2 | Nạp & KT › Nạp file: 1 KQGD + 1 Mẫu 31 | KQGD báo nạp ở Ma trận PDF; Mẫu 31 như cũ | |
| 3 | 🗂 Ma trận PDF (mở từ thanh bên) | điểm đúng xã theo Cây địa bàn, không còn "Chưa rõ xã"; nhãn đến Tn chỉ ở điểm đã thôi | |
| 4 | Chip 10C › Nạp nhiều file: DS 10C | xem trước DS10C_<ngày>.xlsx → Ghi → ô tháng | |

Ghi chú: điểm GD sai xã → sửa ở ⚙ Cây địa bàn (ma trận theo cây).

### Danh sách thử trên máy thật (3.587)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Ma trận PDF năm 2026 | 2 điểm ngày 7, 12 trong nhóm xã, nhãn "đến T10", T11–T12 trống | |

### Danh sách thử trên máy thật (3.586)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | 🗂 Ma trận PDF | chip KQGD n · CLT02 n; ✕ góc phải đóng hộp (Esc cũng đóng) | |
| 2 | Hàng điểm | không còn mã viết hoa; cột Ngày GD; Phường Gò Dầu + Gò Dầu cùng 1 hàng (↺) | |
| 3 | Điểm ngày 7, 12 | ở nhóm cuối "Điểm không còn trong Mẫu 31 hiện tại" | |
| 4 | Ô trống | dấu + → chọn file nạp | |

### Danh sách thử trên máy thật (3.585)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Ma trận PDF › nạp KQGD Phường Gò Dầu | tên chuẩn KQGD_GoDau_<ngày>.pdf | |

### Danh sách thử trên máy thật (3.584)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Ma trận PDF › Nạp nhiều file KQGD T11 | Tên chuẩn KQGD_GiaLoc_… · KQGD_TruongMit2_… (tên điểm như Mẫu 31, không mã) | |

### Danh sách thử trên máy thật (3.583)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Ma trận PDF › nạp file KQGD Gia Lộc tên 23/11 | xem trước ⚠ Tên file ghi ngày 23/11/2026, trong file là ngày giao dịch 25/11/2026 | |

Ghi chú: file thật tên "Go_Dau" là điểm Thanh Phước, "Thanh_Duc" là điểm Cẩm Giang — app đặt tên theo điểm trong file.

### Danh sách thử trên máy thật (3.582)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | 🗂 Ma trận PDF › Nạp nhiều file → 💾 Ghi | về thẳng ma trận, không có hộp hỏi xóa sao kê cũ | |

### Danh sách thử trên máy thật (3.581)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | 🗂 Ma trận PDF › 📥 Nạp nhiều file: CLT02 tháng 11 các xã (Excel / PDF) | xem trước CLT02T_<xã>_2026-11-30 / CLT02DK_…; 💾 Ghi | |
| 2 | Nút CLT02 | hàng = xã, ô T11 có T / ĐK | |
| 3 | Bấm T / ĐK | PDF: xem trong app · Excel: báo ⬇ Tải | |

### Danh sách thử trên máy thật (3.580)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | 🗂 Ma trận PDF › 📥 Nạp nhiều file PDF KQGD tháng 11 | cột Tên chuẩn: KQGD_<mã>_<TênĐiểm>_<ngày>.pdf | |
| 2 | Drive: Tủ hồ sơ/Số liệu/2026-11/ | file mới có tên điểm, mô tả file ghi tên gốc | |

### Danh sách thử trên máy thật (3.579)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Tủ tài liệu › 🗂 Ma trận PDF | bảng điểm GD × 12 tháng; ô có file KQGD đã nạp hiện ngày | |
| 2 | 📥 Nạp nhiều file PDF: các KQGD tháng 11 tên máy xuất | xem trước đúng tên chuẩn, điểm, ngày; 💾 Ghi → ô T11 hiện ngày | |
| 3 | Bấm ngày trong ô | xem PDF trong app; iPhone: ↗ Thẻ mới xem đủ trang | |
| 4 | 📊 Đối chiếu Mẫu 31 | sang Sao kê, báo cáo đối chiếu KQGD đúng ngày / tháng | |
| 5 | Drive: Tủ hồ sơ/Số liệu/2026-11/ | có KQGD_<mã điểm>_<ngày>.pdf; mô tả file ghi tên gốc | |

Ghi chú kỹ thuật: MTP đọc `KHO.dsBang()` lọc `KQPDF.laLoai`; hàng điểm = `KQPDF.dsTo()` + điểm chỉ có trong file; thêm loại PDF khác = thêm dòng `MTP.LOAI`.

### Danh sách thử trên máy thật (3.578)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | ⋯ Nạp & KT › Nạp cả bộ file tháng (có Mẫu 31 2 tháng) | xem trước đủ file đúng thứ tự, nhanh hơn 3.577 | |
| 2 | Máy yếu / ít RAM: nạp 2 Mẫu 31 cùng lúc | không treo, không báo hết bộ nhớ | |

### Ghi chú kỹ thuật 3.578
- Đọc song song: `SL_SONG_SONG` (js/22k) — đặt 1 là về đọc lần lượt như cũ. `slSoLuong(n)` = min(SL_SONG_SONG, lõi − 1, n).
- Blob luồng nền giữ ở `SL_WK` (js/22), đổi nguồn thư viện thì dựng lại.

### Danh sách thử trên máy thật (3.577)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Sao kê › Theo chương trình › Toàn PGD | hiện nhanh (vài giây), dòng “Xem nhanh 20 trang đầu / khoảng N trang” | |
| 2 | Bấm 🖨 In trong khung | chờ dựng đủ, hộp in đủ số trang | |
| 3 | Bấm Xem đủ | cuộn được tới trang cuối | |
| 4 | iPhone: Sao kê toàn PGD | không đứng màn | |

Ghi chú kỹ thuật: ngưỡng `TOI` 20 trang (trDan), cắt khi HTML > 400 KB còn 1.200 dòng (`trRut`). Chỉ khối `.trang` (Sao kê, tổng hợp…); hồ sơ / KTGS (`.kt-to`) không đổi.

### Danh sách thử trên máy thật (3.576)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Sao kê › KHĐ › Phân nhóm A/B/C | số tháng lãi = lãi tồn ÷ (dư nợ × lãi suất %/năm ÷ 12), khớp Biên bản 06A | |

### Danh sách thử trên máy thật (3.575)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Sao kê › 🎯 Chỉ tiêu VB 180 | thêm cột Lãi tồn, Món GN từ 01/01 có lãi tồn | |
| 2 | Đối chiếu tổng lãi tồn Toàn PGD với Mẫu 31 | khớp (tr.đ) | |
| 3 | Món GN mới có lãi tồn | đúng số món giải ngân trong năm có lãi tồn | |

Ghi chú kỹ thuật: DBT.BAN 4 → lần mở đầu sau bản này tính lại sổ theo dõi các kỳ (chậm hơn 1 lần).

### Danh sách thử trên máy thật (3.574)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | ⋯ Nạp & KT › 🔄 Bật tự quét hộp đến | màn Google hỏi thêm quyền xem Drive → đồng ý → báo đã bật | |
| 2 | 📁 Thêm thư mục tự quét: 03_DU_LIEU_GOC/KQGD | dòng báo đủ số file KQGD cũ | |
| 3 | 📥 Nạp n file → xem trước → ghi | file KQGD vào kho, tên chuẩn; file gốc còn nguyên | |
| 4 | Mở lại Nạp & KT | không báo lại file đã nạp | |

Ghi chú kỹ thuật 3.574: nếu màn Google không hỏi quyền đọc — dự án OAuth chưa khai `.../auth/drive.readonly` (scope nhạy cảm; app chưa xác minh thì thêm tài khoản vào Test users). Quyền đã cấp gỡ ở myaccount.google.com.

### Danh sách thử trên máy thật (3.573)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Sao kê › Kết quả giao dịch › theo Hội (1 điểm) | khớp bảng mục 1 giao ban (số tổ, KH, dư nợ, tỷ trọng, QH, KHĐ) | |
| 2 | Theo Hội (cả xã) | có Toàn xã như mục 6 giao ban | |
| 3 | Biến động so tháng trước | dư nợ / tiền gửi / lãi tồn ± khớp bảng 2 mục 1 giao ban | |

Ghi chú kỹ thuật 3.573: OKQ.b2 tạm đổi SK_K sang kỳ tháng trước để gọi ttDuLieu (try/finally khôi phục). Ghép điểm giữa 2 kỳ theo tên điểm + tên xã.

### Danh sách thử trên máy thật (3.572)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Ô KHĐ › Phân nhóm A/B/C | khớp nhóm từng món ở Phụ lục mục 3 giao ban | |
| 2 | Số tháng lãi | hợp lý với lãi suất chương trình (kiểm vài món) | |

Ghi chú kỹ thuật 3.572: OKHD.thangLai(o, ls) — đơn vị lãi suất Mẫu 31 chưa đối chiếu file thật (giả định > 2 là %/năm); sai thì sửa 1 chỗ.

### Danh sách thử trên máy thật (3.571)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Sao kê › 🎯 Chỉ tiêu VB 180 | đủ xã / điểm, ✓ ✗ hợp lý; in 1 trang ngang | |
| 2 | Ô Phát sinh tháng | có KU đã nhập máy chưa giải ngân; không còn ô Nợ cần xử lý | |
| 3 | Sửa chỉ tiêu ở thanh công cụ (ô KHĐ / QH / Khoanh / Đến hạn) | bảng tính lại, bản in không có ô nhập | |

Ghi chú kỹ thuật 3.571: lớp bọc skXem phải giữ cờ tới khi promise xong (Promise.resolve(kq).then(het, het)) — nếu không, nhiều lớp nạp trước lồng nhau sẽ gọi vòng. DBT.dangKyBC(mã, [chỉ tiêu…]) nhận mảng.

### Danh sách thử trên máy thật (3.570)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Sao kê › ô KHĐ › Tổng quan | số món hiện tại khớp sao kê KHĐ; đầu năm có Mẫu 31 chốt 12/2025 | |
| 2 | Ô KHĐ › So sánh theo tổ | khớp bảng mục 4 giao ban tháng | |
| 3 | Ô KHĐ › Nguy cơ | khớp phụ lục mục 6 giao ban (món chậm nộp lãi) | |
| 4 | Ô Nợ quá hạn › Tổng quan | tỷ lệ QH khớp hệ thống | |
| 5 | Ô Nợ đến hạn › Kết quả thu nợ | so báo cáo thu nợ hệ thống (ước tính) | |
| 6 | In / PDF các bảng | A4 ngang vừa trang | |

Ghi chú kỹ thuật 3.570: js/99d OKHD (helper chung cot / gop / loc / hang / moc / b2(f) / b3(f)), js/99e ONO dùng lại; DBT.BAN 3 — đổi cách tính phải tăng BAN để bỏ sổ cũ. Thu nợ đến hạn: so Mẫu 31 chốt T−1 và T, kyLui(m, −1) = tháng trước.

### Danh sách thử trên máy thật (3.569)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | 🖨 In DS tổ — chọn 1 điểm | Điểm → Hội, STT lại từ 1 mỗi Hội, Cộng điểm chia theo Hội | |
| 2 | 🖨 In DS tổ — chọn 1 xã nhiều điểm | thêm dòng XÃ + Cộng xã chia theo Hội | |
| 3 | Cột SĐT tổ trưởng, Tổ phó | đúng như Tra cứu KH; trống nếu chưa có | |

Ghi chú kỹ thuật 3.569: `TCIN.dl` trả {xa:[{xa, c, diem:[{diem, ngay, c, dsHoi:[{dv, ten, c, dong}]}]}], tong}; `c` = {to, tv, no, hoi:{dv: số tổ}}.

### Danh sách thử trên máy thật (3.568)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Tra cứu KH › Tổ trưởng (đã nạp DS 10C) | cột 10C mới sau CCCD, Đã scan / Thiếu | |
| 2 | Cột CCCD, Mã tổ, Hội | đọc đủ chữ, không “…” | |

Ghi chú kỹ thuật 3.568: bảng tổ fixed layout — thêm cột mới phải thêm độ rộng cho đủ số cột (lớp theo số cột, vd `co10c`), không thì cột cuối 0 px.

### Danh sách thử trên máy thật (3.567)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Sao kê › Diễn biến món vay 3 tháng KHĐ (kỳ năm 2026) | cột Đầu năm · T1… · Hiện tại ngày gần nhất; tháng chưa nạp Mẫu 31 là — | |
| 2 | So cột Hiện tại với Sao kê KHĐ cùng ngày | số món / dư nợ khớp | |
| 3 | Mới / Thoát | món mới đúng các món vừa rơi vào KHĐ | |
| 4 | Mở lại báo cáo lần 2 | nhanh (không đọc lại từng kỳ) | |

Ghi chú kỹ thuật 3.567: js/99c `DBT` — `kyNam(năm)` chọn kỳ, `so(chỉ tiêu, e)` sổ theo dõi (IndexedDB qua luuFile / docFile, khóa có mã băm + `DBT.BAN`), `gop` lọc bằng `pvLoc` trên tổ đã lưu của kỳ, bọc `skXem` để nạp trước các kỳ. Đổi cách tính → tăng `DBT.BAN` để bỏ sổ cũ.

### Danh sách thử trên máy thật (3.566)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | 📥 Nạp file: KQGD_<điểm>_<ngày>.pdf mẫu 13/GDX | nhận KQGD · điểm, đúng ngày, “Đọc đúng.” (không cảnh báo lệch Hội) | |
| 2 | Nạp 1 KQGD mẫu cũ (trước 9/2026) | như trên | |
| 3 | Nạp CLT02 PDF (tháng + định kỳ) | ra cùng ô với CLT02 Excel | |
| 4 | 📥 Lấy từ hộp đến, chọn vài file | xem trước đủ; file ở X_GoDau/2. KQGD vẫn còn | |
| 5 | Sao kê › Đối chiếu KQGD ↔ Mẫu 31 | các tổ ghép được, lệch (nếu có) đúng thực tế | |

Ghi chú kỹ thuật 3.566: js/99b `KQPDF` — `dong` (pdf.js → dòng, ghép mảnh < 1,5 pt), `docKQGD` (mép phải ±12 pt, dòng phụ gắn dòng STT gần nhất ≤ 12 pt, xếp loại sau ghép tên), `sheetCLT` (ranh cột tên = mép số 1 + 6 / mép số 3 − 6), bọc `slDocFile` (.pdf), `slTomRieng`, `slBo0`/`veSoLieu` (loại động), `skXem` (nạp trước bảng KQGD khi chọn kqgd31). Tên điểm chưa ghép → mã từ tên + cảnh báo.

### Danh sách thử trên máy thật (3.565)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Nạp Danh_sach_kiem_tra_10C_da_scan.xlsx | nhận “DS kiểm tra 10C đã scan”, ngày = Cập nhật | |
| 2 | Tra cứu KH › Tổ trưởng | cột 10C mới sau CCCD, Đã scan / Thiếu khớp file giao ban | |
| 3 | Bấm ô tổ có 2 bản | hộp chọn 2 bản, mở đúng file trên Drive | |
| 4 | 🖨 In DS tổ | có cột 10C mới | |

### Danh sách thử trên máy thật (3.564)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | 🧩 Báo cáo của tôi › tạo báo cáo từng món, chọn KHĐ + Tiền gửi 105 | cột có số, KHĐ ghi “Có” đúng món | |
| 2 | Sao kê › Bảng món chuẩn › 📊 Xuất Excel | đủ món, dòng 2 ghi nguồn | |

### Danh sách thử trên máy thật (3.563)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Sao kê › Nợ quá hạn / khoanh / 3 tháng KHĐ | có số từ Mẫu 31; dòng cuối đối chiếu file | |
| 2 | Sao kê › Nợ chuyển quá hạn trong tháng | đủ món, ngày chuyển, đã thu hết, Mới | |
| 3 | ⋯ Nạp & KT › Kiểm tra tháng 10 | 2 mục đối chiếu NQH / NK + mục KHĐ | |
| 4 | 🧪 Kiểm mốc vàng | khớp, hoặc lệch đúng cột KHĐ / ngày chuyển QH (báo em) | |

### Danh sách thử trên máy thật (3.562)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Cài đặt › danh mục: sửa, ↑ ↓, ✕, + Thêm, mặc định; ⚙ mẫu BC | như cũ | |
| 2 | KTGS: 👁 Xem trước (06, 04, kế hoạch, Kiểm tra tổ), bảng ngành, In 2 mặt | như cũ | |
| 3 | Hộp hỏi Đồng ý; tag ✕; Hôm nay; chip chọn | như cũ | |
| 4 | Hôm nay: Cần xử lý, ✓ việc, kiểu chữ sổ, Thêm / Xóa dòng, Dời | như cũ | |

### Danh sách thử trên máy thật (3.561)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | + Thêm ở Văn bản / Dữ liệu tháng / Biểu mẫu / Scan / Chữ ký·CCCD | như cũ | |
| 2 | Chip kiểu xem, chip lọc (cả giá trị có dấu) | đúng | |
| 3 | Biểu mẫu: dòng, W / G / 🖨 / ô tích, bộ mẫu | đúng, nút không nhảy chọn dòng | |
| 4 | Cài đặt › Cây địa bàn: sửa / thêm / bỏ | đúng | |
| 5 | Khung xem PDF: lật trang, ô số trang, zoom, ↔ ⊡, 📋, Đọc chữ | đúng | |

### Danh sách thử trên máy thật (3.560)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Danh sách văn bản: bấm dòng, ⋯, ⭐, ✎, 🔗 | như cũ; nút không làm nhảy chọn dòng | |
| 2 | Dạng bảng: bấm dòng mở, ô tích chỉ tích | đúng | |
| 3 | Thùng rác: khôi phục 1 mục / mục đã chọn | đúng | |

### Danh sách thử trên máy thật (3.559)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | In 01/TD, 04/TD, 10A | giống bản trước | |

### Danh sách thử trên máy thật (3.558)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | 📑 Sao kê › Phiếu chuẩn bị phiên GD, chọn 1 điểm | 1 trang, ngày phiên đúng ngày GDXA kế tiếp | |
| 2 | So mục II–III với Sao kê nợ đến hạn (cùng điểm, cùng khoảng) | cùng số món | |
| 3 | In A4 dọc | vừa trang, đọc rõ | |

Ghi chú kỹ thuật 3.558: `tools/tach_dong.py <file>` tách dòng dài an toàn (dùng tiếp cho js/26, mẫu in).

### Danh sách thử trên máy thật (3.557) — anh ghi Đạt / Chưa
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Tab Scan: quét CCCD 2 mặt → hàng chờ → ▲▼ dời, ✂, 🔄 Lật, bỏ ảnh → Xem → 🗄 Lưu vào tủ | Như trước | |
| 2 | Tab Scan: mở PDF (Tài liệu) → xem trước trang; Thêm file PDF → 🔍 Đọc chữ | Như trước | |
| 3 | Cài đặt: đổi mục bên trái, cỡ chữ Nhỏ / Vừa / To, "Đưa thẳng lên Drive / Chỉ lưu vào máy" | Như trước, nút sáng đúng | |
| 4 | Hôm nay: Chương trình vay (chọn nhóm, gõ tìm, mở thẻ, 📋 Chép) · câu chốt | Như trước | |
| 5 | Hồ sơ vay: in vài mẫu (01/TD, 03/TD, Hồ sơ Tổ) | Bản in giống hệt bản 3.556 | |

**Ghi chú kỹ thuật 3.557:** thước đo `thay_han` (`kiem.py`) bỏ qua tên làm khóa bảng lệnh (`{ten:function…}`); `PDFA.ve` làm tròn kích thước canvas (trước vài chỗ cắt phần lẻ — lệch ≤ 1 điểm ảnh). Công cụ tách dòng dài an toàn: so dãy token (acorn) — dùng lại được cho js/26, 22d, 22c, mẫu in khi anh duyệt. `scanCopyAnh` (📋 Copy ảnh) không còn nút từ 3.224, chỉ t151 gọi — giữ, chờ anh quyết bỏ.

### Danh sách thử trên máy thật (3.556) — anh ghi Đạt / Chưa
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Scan › 🗎 Bản photo CCCD › 🖼 Ảnh có sẵn | Hộp chọn file thấy được file PDF; dưới nút ghi "Ảnh hoặc PDF trong máy" | |
| 2 | Chọn PDF scan 1 tờ photo 2 mặt | Hàng chờ ra 2 mặt thẻ (trước / sau), lọc Photo rõ, đọc được số | |
| 3 | PDF nhiều trang (mỗi trang 1 tờ photo) | Mỗi trang ra 2 mặt, ghép đúng người | |
| 4 | 🪪 CCCD › 🖼 Ảnh có sẵn → chọn PDF CCCD đã lưu | Cắt ra mặt thẻ như 3.403 | |
| 5 | 📄 Tài liệu › Ảnh có sẵn | Như cũ (PDF chọn ở nút 📄 File) | |

**Ghi chú kỹ thuật 3.556:** js/81b bọc `chonNguon` (chỉ nhánh `photo` khi `SC.che==='the'`), `batDauScan` (đổi chữ), `nhanVaoScan` (chỉ khi `SC.photo2` + có PDF → ảnh nguyên tờ rồi gọi chuỗi cũ js/81 → js/41). Trang PDF dựng ~2480 điểm cạnh dài; tờ photo scan quá mờ vẫn rơi về chia đôi tờ như ảnh chụp.

### Danh sách thử trên máy thật (3.555)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Nạp & KT, cột 25/10/2026 🗑 | xác nhận → cột 25/10 biến mất (mọi máy) | |

### Danh sách thử trên máy thật (3.554)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | ⋯ Nạp & KT › 🗑 Xóa bản theo ngày cũ | liệt kê Sao kê TK 104 + 105 ngày 25/10 → xóa → cột 25/10 mất trên mọi máy | |

### Danh sách thử trên máy thật (3.553)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | iPhone Safari (tab thường) | có dữ liệu, không báo lỗi lưu | |
| 2 | iPhone app cài ra MH chính | trống lần đầu → nối Drive → có dữ liệu; nếu vẫn báo lỗi lưu: ⚠ chip lỗi → 📋 Chép gửi em | |
| 3 | Scan: dán ảnh HEIC | vào hàng quét | |

### Danh sách thử trên máy thật (3.552)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Bấm Tab qua các ô nhập | viền xanh ở ô đang đứng | |

### Danh sách thử trên máy thật (3.551)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Nối Drive, đồng bộ | như cũ | |
| 2 | Nạp Excel, xem PDF văn bản | như cũ | |
| 3 | Scan CCCD (đọc mã máy / OCR), Picker chọn file Drive cũ | như cũ | |

Ghi chú kỹ thuật 3.551: thêm nguồn ngoài mới → sửa thẻ CSP trong `index.html`; thêm / nâng thư viện → thêm dấu `TV_DAU` (openssl dgst -sha384 -binary | base64).

### Danh sách thử trên máy thật (3.550)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Chrome laptop › Cài đặt ứng dụng | cửa sổ riêng, biểu tượng TH | |
| 2 | iPhone › Thêm vào MH chính | biểu tượng TH, mở toàn màn | |
| 3 | Điện thoại: khung cao (Tra cứu, Sổ hộ vay) | nút đáy không bị thanh địa chỉ che | |

### Danh sách thử trên máy thật (3.549)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Nạp 4 file CLT02 31/10 (Gia Lộc, Truông Mít × tháng / ĐK) | 4 dòng CLT02 ở Ⓓ Phụ, tóm tắt Tốt / Khá / TB / Yếu đúng Tổng cộng | |
| 2 | Cảnh báo lúc nạp | số tổ chưa ghép (nếu có) — anh xem tên có sai chính tả | |
| 3 | Tab Tổ › chọn tổ | thẻ tổ có CLT02 tháng / định kỳ | |

Ghi chú kỹ thuật 3.549: loại động đăng ký lúc nạp + lúc mở (`CLT.dongBo` từ `KHO.dsBang()` trước `slBo0` / `veSoLieu`).

### Danh sách thử trên máy thật (3.548)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | ❓ Có gì mới › ✓ Đạt / ✗ Chưa | nút sáng; sau ~3 s có file `_Hệ thống/may_that.json` trên Drive | |
| 2 | Mở app 2 tab | tab sau dải đỏ chỉ xem; "Dùng tab này" đổi vai | |

Ghi chú kỹ thuật 3.548: AI đầu phiên đọc Drive `Tủ hồ sơ/_Hệ thống/may_that.json` (kết quả thử + lỗi + bản từng máy).

### Danh sách thử trên máy thật (3.547)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | 📥 Nạp & KT › Kết quả kiểm tra | gọn, không dòng ↗ lặp; bảng số gập (lệch thì mở) | |
| 2 | Khối 🏦 Tổ trưởng | 1 dòng trạng thái + 4 nút | |

### Danh sách thử trên máy thật (3.546)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | ⋯ Nạp & KT › 🧪 Kiểm mốc (laptop, đã nối Drive) | ✅ Mốc 31/10/2026: khớp | |
| 2 | Mở PR bất kỳ trên GitHub | có dấu kiểm "Kiểm PR" chạy, xanh mới gộp | |

Ghi chú kỹ thuật 3.546: đáp án mốc vàng do TK 2 chép từ `App_that` (2 file 31/10 đã khớp GB) sang Drive `Tủ hồ sơ/Mốc vàng/`. Thêm mốc: đặt thêm cặp file `VANG_DOI_CHIEU_(MON_)APP_<ngày>.csv`. CI: `bash tools/kiem_pr.sh <phần> <số phần> <mốc main>` chạy tay được.

### Danh sách thử trên máy thật (3.545)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Máy còn bản cũ, mở app | sau ~5 giây dải vàng "đang chạy bản X — đã có bản Y" | |
| 2 | Bấm ⟳ Cập nhật ngay | tải lại, góc trên ghi bản mới, hết dải | |
| 3 | 📤 File đối chiếu trên máy bản cũ | báo chưa lập, nhắc cập nhật | |

Ghi chú kỹ thuật 3.545: `BMN.kiem()` đọc `APP_BAN` trong `js/02-nen.js?kiem_ban=1` (`cache:'no-store'`); bộ đệm không mạng (dt-sw.js) đi mạng trước nên không kẹt. `BMN.chan(viec, goi)` dùng lại được cho nút xuất khác.

### Danh sách thử trên máy thật (3.544)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | 📤 File đối chiếu kỳ có / không có Sao kê NQH | ngày chuyển QH theo hệ thống | |

### Danh sách thử trên máy thật (3.543)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | 📤 File đối chiếu 31/10 | DOI_CHIEU_MON_APP 20 cột; 3 món ngày chuyển QH như Sao kê NQH | |

### Danh sách thử trên máy thật (3.542)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | iPhone › KTGS › Kiểm tra tổ | Món / Kiểu / Số hộ mỗi nhóm 1 dòng, vuốt ngang | |
| 2 | iPhone › Tổ TK&VV | Khách / Cần xử lý 1 dòng vuốt ngang | |

### Danh sách thử trên máy thật (3.541)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | iPhone: vuốt trái / phải ở Hôm nay | đổi tab Tra cứu ⇄ Văn bản ⇄ Scan; vuốt từ mép trái vẫn là lùi của Safari | |
| 2 | Mở thẻ khách → vuốt xuống | hộp trượt theo tay, thả đóng | |
| 3 | GD xã: hàng nút mẫu | 1 dòng, vuốt ngang mượt | |
| 4 | Tổ TK&VV / KTGS: LỌC ĐỊA BÀN | 1 dòng ghi phạm vi, bấm mở 3 ô chọn | |

### Danh sách thử trên máy thật (3.540)
| # | Việc thử | Kết quả mong đợi | Đạt? |
|---|---|---|---|
| 1 | Sao kê nợ đến hạn › cột Còn GH | món ngắn hạn tối đa 12 tháng, NOXH 24, HSSV ≈ khi thiếu ngày ra trường | |
| 2 | 📤 File đối chiếu 30/09, 31/10 | ma_diem TXN…; TK 1 so File 1 + File 2 | |

### Ghi chú kiểm thử
- `hoiquy.js` thỉnh thoảng báo 1 lỗi rồi chạy lại thì đạt (7 lần liên tiếp sạch, cả khi chạy song song) — do thời gian chờ cố định trong kịch bản thử, không phải lỗi app. Lần sau nên đổi các chỗ chờ cố định sang chờ theo điều kiện.

### Kế hoạch tiếp theo
- **Để sau (anh nói sẽ tính kỹ):** con số "N thiếu" dưới ma trận đang đếm theo cột đang hiện, nên gộp hay tách điểm thì số đổi. Nên đếm theo đúng danh sách thiếu dùng khi Chốt kỳ để số không đổi.
- Backlog cũ (F đồng bộ nhiều máy, G SRI, H cảnh báo chép AI, I định dạng số, J cắt ảnh nền kính, K ngày của PDF scan không chữ) vẫn chờ anh chốt.
- Khuyên KHÔNG mở tên thư mục chuẩn trên Drive (đổi là lệch chỉ mục).
- **3.36 — Chế độ tối:** sổ ghi chú luôn giữ giấy vàng, không đổi theo máy.
- **3.32 — Giao diện:** mọi nút mới dùng khối CSS "CHUẨN HÓA NÚT & BỐ CỤC" ở cuối `<style>`, không tự đặt cỡ hay màu riêng.

---

## 2. Việc còn lại — chờ anh Nhân quyết

| # | Việc | Vì sao chưa làm |
|---|---|---|
| F | Đồng bộ nhiều máy ghi đè cả file — L8 | Anh ít dùng nhiều máy cùng lúc → ưu tiên thấp |
| G | Thư viện CDN không có SRI, bản cất không tự cập nhật — R5 | Nâng SheetJS, thêm SRI, cất theo phiên bản |
| H | Cảnh báo dữ liệu khách khi bấm 📋 Chép sang AI — R4 | ✅ **Đã làm 3.74** (cảnh báo + che sẵn họ tên, CCCD, điện thoại, địa chỉ) |
| I | `soTu` đọc sai số viết kiểu Anh (1,234.5) khi cộng thử bảng Excel | ✅ **Đã làm 3.74** |
| J | Tìm khung CCCD nhạt màu trên nền sáng bóng (bàn kính) còn lệch 71–91% → phải kéo góc tay | Cần thêm ảnh thật nhiều kiểu nền để dò tiếp trọng số `TS_THE` |
| K | PDF chụp scan không có chữ: ngày tự điền "hôm nay" khi thêm vào tab Văn bản | ✅ Đã làm ở 3.46 (không tự điền ngày, nhãn "PDF ảnh") — rà lại 3.74 |
| L | **Thống nhất nút Đóng ↔ Esc toàn app** (anh chốt 01/10/2026): mọi hộp / màn có nút đóng ghi **"Đóng (Esc)"**, bấm nút và bấm Esc làm **cùng một việc**. Gộp các nút trùng việc (Xong, Thôi đóng hộp, ✕, ‹ Về danh sách…) cho khớp. | Anh dặn chưa cần làm liền — **làm luôn ở lần sửa kế tiếp** |

### Kế hoạch gom — làm một lượt (anh chốt 01/10/2026: anh dùng thử, ghi thêm tinh chỉnh vào đây; gom đủ thì làm một lần)

✅ **Đã làm hết L → T ở bản 3.61** (02/10/2026). M: không sửa cầu nối (máy tính dùng .zip), tên zip tự đặt. Việc mới anh nêu thì ghi tiếp dưới bảng này.

| # | Việc | Nội dung đã thống nhất | Còn chờ anh chốt |
|---|---|---|---|
| L | Nút Đóng ↔ Esc toàn app | Mọi hộp / màn: nút ghi **"Đóng (Esc)"**, bấm nút = bấm Esc; gộp các nút trùng việc (Xong, Thôi đóng hộp, ✕, ‹ Về danh sách…) | — |
| M | Biểu mẫu: gửi nhiều mẫu một lần | **1. Chọn:** ô ☐ rõ ở mỗi dòng (như tab Scan 3.58). Thanh dính trên cùng: `Đã chọn N mẫu (x MB) · 📤 Gửi N file · 🗜 Nén .zip · 🖨 In cả bộ · Bỏ chọn`. 📚 Bộ biểu mẫu tích sẵn mẫu của bộ → Gửi ngay.<br>**2. 📤 Gửi nhiều:** điện thoại mở bảng chia sẻ với cả N file (Zalo nhận đủ một lần, giữ tên chuẩn); máy tính có cầu nối: 📋 Copy N file → Ctrl+V vào Zalo PC; không cầu nối: dùng .zip.<br>**3. 🗜 Nén .zip:** app tự nén (không cần mạng / thư viện), tên tiếng Việt giữ đúng, ví dụ `Bieu mau - Ho so vay HN - 01-10-2026.zip`; điện thoại → chia sẻ, máy tính → Lưu nhanh / tải về.<br>**4.** Mẫu chỉ có trên Drive tự tải về trước, có tiến độ "Đang lấy 3/5…".<br>**Tư vấn:** gửi tổ trưởng / Hội → dùng Gửi nhiều file (mở trên điện thoại dễ); .zip cho người dùng máy tính hoặc > 10 file → Gửi là nút chính, Nén là nút phụ. | (1) Sửa cầu nối để Copy nhiều file — anh phải chạy lại file cài cầu nối 1 lần? (2) Tên .zip theo mẫu trên hay hỏi tên mỗi lần? |
| N | Scan: trạng thái Đạt / Chưa đạt + 2 cách xem danh sách | **N1.** Dòng dưới tên mỗi bản: **✓ Đạt** (xanh) `✓ Đạt · Xã › Điểm › Ấp › Tổ · ☁ đã lên Drive`; hoặc **⚠ Chưa đạt** (vàng) ghi rõ thiếu gì trên một dòng (Tên tạm · Thiếu mặt sau · Chưa gán tổ · Chưa lên Drive). Đề xuất Đạt khi: tên là tên khách (không phải tên tạm) + đủ 2 mặt CCCD (tài liệu ≥ 1 trang) + đủ Xã › Điểm › Ấp › Tổ + đã lên Drive đúng thư mục tổ. Chip lọc nhanh `⚠ Chưa đạt (n)`.<br>**N2.** Nút chuyển kiểu xem (nhớ lựa chọn): **☰ Danh sách** nhóm theo Ngày / Tuần / Tháng (đầu nhóm: số bản · đạt · chưa); **🌳 Cây** Xã › Điểm GD › Ấp/KP › Tổ (đếm + số chưa đạt, bấm tổ để lọc, nhánh riêng "Chưa khai địa bàn"; dùng lại kiểu cây Bộ hồ sơ; điện thoại thu gọn). Ô ☐ in nhiều người vẫn dùng ở cả hai. | ✅ Anh chốt 01/10/2026: (1) tiêu chí Đạt giữ đúng 4 điều kiện trên, **không** thêm "đã in"; (2) mặc định mở tab: **☰ Danh sách, bản mới lưu lên trước** (nhóm theo ngày). |
| O | Scan (và Chữ ký · CCCD): bấm vào file → xem ở khung preview bên phải trước | Theo đúng nguyên tắc tab Văn bản: **máy tính** bấm một dòng → PDF / ảnh hiện ở **khung xem bên phải** (tên, đường dẫn, trạng thái Đạt / thiếu gì), dưới khung có nút nhanh 🖨 In · 📋 Copy / 📤 Gửi · ✎ Khai · **⛶ Mở lớn** — cần chỉnh / lưu & gửi đầy đủ mới bấm Mở lớn (ra màn ③ Lưu & gửi như hiện nay). **Điện thoại** (không có khung phải) giữ như cũ: mở khung xem lớn. Rê chuột tải trước như PDF văn bản (3.51). | Anh nêu 01/10/2026 — chưa cần chốt thêm |
| P | Scan: mỗi bản 2 dòng thay 3 (làm chung với N) | Hiện 3 dòng (tên · đường dẫn · nhãn + nút). Gom 2 dòng, không bớt thông tin: **Dòng 1** `☐ 🪪 Tên · Ấp · Tổ ······ ngày [🖨][✎][🗑]` (ngày + nút sang phải); **Dòng 2** trạng thái + nơi lưu gộp: `✓ Đạt · ☁ Xã › Điểm › Ấp › Tổ` hoặc `⚠ Thiếu mặt sau · Chưa khai tổ · 💻 chỉ trong máy`; đường dẫn rút từ cấp Xã (bỏ "Tủ hồ sơ / CCCD /"), rê chuột thấy đủ, bấm mở thư mục như 3.50b; tag / chương trình vay thành chip nhỏ cuối dòng 2, ghi chú hiện khi rê chuột. Điện thoại vẫn 2 dòng (ẩn 🖨 ✎ như nay). Đề xuất làm cùng kiểu cho danh sách Chữ ký · CCCD. | Anh nêu 01/10/2026 |
| Q | Mọi danh sách toàn app: mỗi mục tối đa 2 dòng (mở rộng P) | **Quy tắc chung:** **Dòng 1** = ☐ · biểu tượng · **tên** · thông tin chính (trích yếu / kỳ / ấp-tổ, cắt "…" khi dài) · ngày bên phải; **Dòng 2** = trạng thái (✓ đủ / ⚠ thiếu gì) · nơi lưu rút gọn (bấm mở thư mục, rê chuột thấy đủ) · chip nhãn nhỏ · **nút nhỏ 28px** bên phải (hiện nay nút 34px làm dòng 2 dày). Áp cho: Văn bản, Tháng (danh sách), Biểu mẫu, Thư viện (Bộ hồ sơ, Ghi chú ảnh), Scan, Chữ ký·CCCD, **Chờ khai** (nay 3 dòng: tên / nhãn / đường dẫn), Thùng rác, Dọn kho (Lập chỉ mục, Quét rác), Hôm nay › Vừa xem gần đây. Kèm: thanh "Sắp xếp · Danh sách / Nhóm · Khung xem · Ổ G · Drive" đang xuống 2 hàng ở khổ 1366 → gọn 1 hàng (nút nhỏ, vuốt ngang khi hẹp). Điện thoại: vẫn 2 dòng, nút phụ ẩn như nay. **Thêm (anh nêu):** chữ mờ sau tên file ở tab Văn bản là trích yếu — bỏ khi trích yếu đã nằm trong tên (đa số), chỉ hiện khi tên khác trích yếu (file chưa đổi tên chuẩn / tên bị cắt); rê chuột vào tên thấy đủ tên + trích yếu; tên dài được cả dòng 1. | Anh nêu 01/10/2026 |
| R | Chi tiết / Sửa văn bản: khung xem văn bản ngay bên cạnh | Máy tính: hộp sửa chia đôi — trái là ô số hiệu, ngày, trích yếu, loại + tên chuẩn đề xuất (cập nhật khi gõ); phải là khung xem văn bản mở sẵn trang 1 (lật trang, phóng to). Điện thoại: văn bản ở trên (thu gọn được), ô sửa ở dưới. 🔍 Đọc lại & gợi ý tên / bảng so sánh cũng kèm khung xem. Áp cho thẻ Chờ khai, khay chờ duyệt, ✎ Sửa ở tab Văn bản. | Anh nêu 01/10/2026 |
| S | **Lỗi đọc tên (do 3.53)** — đề xuất sửa riêng ngay | (1) Luật "ban hành kèm theo Quyết định số … ngày …" chỉ áp khi tiêu đề là QUY CHẾ / QUY ĐỊNH / ĐIỀU LỆ — hướng dẫn 4336/HD-NHCS bị lấy nhầm 70/QĐ-HĐQT. (2) Không lấy ngày trong dòng V/v (4339 bị lấy ngày 27/8 của QĐ được nhắc) — ưu tiên dòng "…, ngày … tháng … năm …". (3) Nhận ra lớp chữ PDF lỗi font ("NQI DUNG… LA4P… DO!") → không dùng, lấy trích yếu theo tên file + ghi "chữ PDF lỗi font — kiểm tra bằng khung xem". Thêm 3 mẫu này vào t58. | Chờ anh: sửa riêng ngay hay gom |
| T | Mọi ô nhập có mẫu gợi ý | Mỗi ô nhập có **chữ mờ mẫu** trong ô + **1 dòng nhỏ hướng dẫn** ngay dưới (hiện khi bấm vào ô). Ví dụ: Số hiệu `4339/NHCS-TDNN · 70/QĐ-HĐQT · 125/TB-NHCS` (số / loại-cơ quan; không cần gõ dấu, app tự thêm Đ); Ngày `dd/mm/yyyy — gõ 150926 tự thành 15/09/2026`; Trích yếu `Viết như dòng V/v, không ghi "V/v", không dấu chấm cuối`; Kỳ `08/2026`; Tên khách `Họ tên đầy đủ, có dấu`; Tổ `05 — Nguyễn Văn A`. Áp cho: Khai / Sửa văn bản, Dữ liệu tháng, Biểu mẫu, Scan (khai khách), Chữ ký·CCCD, Bộ hồ sơ, Lịch (sửa việc), Cài đặt. Rà ô nào chưa có thì thêm, ô đã có thì thống nhất cách ghi. | Anh nêu 01/10/2026 |

#### Đợt gom sau 3.61 — ✅ đã làm hết U · V · W · W① · W② ở bản 3.62 (03/10/2026). Việc mới anh nêu thì ghi tiếp bên dưới.

| # | Việc | Nội dung đã thống nhất | Còn chờ anh chốt |
|---|---|---|---|
| U | Khung xem file (PDF văn bản, scan CCCD…): vùng xem rộng tối đa, kéo chạm đáy màn hình | Anh nêu 02/10/2026 (ảnh khung xem scan "Đạt"): nút đang chiếm nhiều chỗ, khung xem chưa chạm dòng cuối. **Đề xuất:** (1) Hộp xem cao gần hết màn hình, vùng trang tự giãn kéo tới sát hàng nút dưới cùng, không để khoảng trắng thừa. (2) Thanh công cụ (⏮ ‹ trang › ⏭ · − % + · ↔ · ⊡ · ↗) gọn còn 1 dòng nút 28px, gộp lên cùng dòng tiêu đề khi đủ chỗ; file chỉ 1 trang thì ẩn cụm lật trang. (3) Hàng nút dưới (Gửi cả file · In · Sửa) thấp lại khoảng 34px, giữ đủ 3 nút và chữ. (4) **Bỏ hẳn dòng nhắc "Mở thẳng file trên máy… Cài cầu nối" khỏi khung xem, không thêm chip thường trực** (anh chốt lại 02/10/2026: việc cài chỉ làm 1 lần). Chỉ báo khi cần: trên máy tính **chưa xác nhận cài**, lần đầu anh bấm việc cần cầu nối (🖥 Mở trên máy · 📋 Copy file · 📂 Mở thư mục) → hiện hộp "Máy này chưa cài cầu nối" với [Tải bộ cài · Mở thử · Để sau]; Mở thử thấy hộp "Cầu nối đã chạy" → bấm "Có, đã thấy" → app nhớ theo máy, **từ đó không nhắc gì nữa**. "Để sau" → dùng cách dự phòng như hiện nay (tải file / chép ảnh), không nhắc lại mỗi lần. Máy đã cài → bỏ qua hoàn toàn. Điện thoại không liên quan. **Giới hạn kỹ thuật:** trình duyệt không cho trang web tự dò lối mở `tuhoso:` đã cài hay chưa và không báo khi mở thất bại, nên "đã cài" dựa trên lần xác nhận Mở thử (như 3.49). Nếu sau này gỡ / cài lại: Cài đặt › Cầu nối vẫn có ô "Máy này đã cài cầu nối" + nút Mở thử. (5) Scan CCCD mở sẵn chế độ "vừa khung" để 2 mặt thẻ to nhất có thể. Áp chung cho khung xem lớn và khung xem bên phải. | ✅ Anh chốt: chỉ báo khi chưa cài, cài rồi bỏ qua (02/10/2026) |
| V | Dòng danh sách (Văn bản, Scan, các tab khác) mỏng hơn — thấy nhiều file hơn trên 1 màn hình | Anh nêu 02/10/2026: đã 2 dòng/mục nhưng còn dày. **Yêu cầu:** vẫn đủ thông tin, **không mất chữ**. **Đề xuất:** đo chiều cao hiện tại mỗi mục rồi giảm khoảng 25–30%: bớt khoảng đệm trên/dưới, khoảng cách giữa 2 dòng, dòng 2 chữ nhỏ hơn một chút (11,5px), nút 24–26px canh giữa theo 2 dòng; biểu tượng file nhỏ lại; đường kẻ giữa các mục mảnh hơn. Không cắt chữ thêm so với hiện nay (tên vẫn dài hết dòng 1, rê chuột thấy đủ). Chụp màn hình trước/sau ở khổ 1366 và iPhone để anh so số file thấy được trên 1 màn hình. Áp cho mọi danh sách đã chuẩn 2 dòng ở mục Q. | — |
| W | Tab Hôm nay: lịch thu 70% + cột **Công cụ** (gadget) bên phải — **đợt này chỉ làm bố cục** | Anh chốt 02/10/2026 (đã xem ảnh demo). **Bố cục:** lưới lịch rộng 70% (ô ≈ 43×34 ở 1366, không mất ngày âm, chấm việc); 30% còn lại là cột nút Công cụ xếp dọc, cao bằng lịch. Bấm một nút → **ô công cụ mở ngay dưới lịch** (không che sổ bên phải), có "Đóng (Esc)"; bấm nút khác thì thay ô; bấm lại nút đang mở thì đóng. Điện thoại: nút thành hàng biểu tượng vuốt ngang trên lịch, ô mở toàn màn.<br>**Khung dùng chung:** mỗi công cụ là 1 mục đăng ký (biểu tượng · tên · hàm vẽ ô) → thêm công cụ sau này không sửa bố cục. **Tên (anh chốt 02/10/2026):** cột **🧰 Công cụ**; Công cụ 1 nút **"🎓 Hạn trả HSSV"** (nút hẹp thì rút còn "🎓 HSSV"), tiêu đề khi mở "Tính hạn trả nợ HSSV"; Công cụ 2 nút **"🗺 Địa bàn"**, tiêu đề "Cây địa bàn — mã xã, điểm GD, ấp/KP"; công cụ sau đặt tên kiểu biểu tượng + 2–3 chữ; còn lại đặt sẵn ô **"Công cụ 3, 4…"** (bấm vào hiện "Đang chuẩn bị"), trừ công cụ nào đã có nghiệp vụ.<br>**Thứ tự làm công cụ (từng bước, mỗi cái anh cung cấp đủ nghiệp vụ khi làm):** ① 🎓 **Tính ngày đến hạn HSSV** — làm đầu tiên, chờ anh gửi quy định; sau đó các công cụ khác (tính lãi, lãi suất các CT, nợ quá hạn, phân kỳ 12/24 tháng…) theo thứ tự anh chọn. **Nguyên tắc:** số liệu nghiệp vụ (lãi suất, tỷ lệ, quy định) do anh nhập / cung cấp, app không tự đặt số; kết quả luôn hiện công thức để đối chiếu, có 📋 Chép và 📝 Ghi vào to-do. | Chờ anh gửi nghiệp vụ HSSV khi bắt đầu công cụ ①. Chưa chốt: dời nút "Danh sách" / "Tính ngày" ở đầu lịch xuống cột Công cụ hay giữ nguyên. |

**W① Công cụ 1 — 🎓 Tính ngày đến hạn HSSV (thiết kế nháp, chờ anh chốt các câu hỏi dưới; chưa code)**

*Căn cứ anh gửi 02/10/2026:* Hướng dẫn nghiệp vụ cho vay HSSV của NHCSXH, ký tháng 12/2024, **hiệu lực 01/01/2025** (bản PDF là ảnh quét, em đọc qua lớp chữ nhận dạng nên số hiệu văn bản chưa đọc rõ — anh ghi giúp số hiệu). Các điểm dùng cho công cụ:
- **9.1.1 Thời hạn phát tiền vay (TP):** từ ngày nhận vốn vay lần đầu đến ngày HSSV kết thúc khóa học (SV Y khoa: kết thúc thời gian thực hành), kể cả thời gian nghỉ học có thời hạn được bảo lưu.
- **9.1.2 Thời hạn trả nợ (TTN) tối đa:** đào tạo **đến 1 năm** và **SV Y khoa sau tốt nghiệp** = **2 × TP**; đào tạo **trên 1 năm** = **TP**. Y khoa vay tiếp khi còn dư nợ: TP = TP trước + TP lần này; TTN tối đa = TP trước + 2 × TP lần này.
- **9.1 Thời hạn cho vay** = TP + TTN (từ ngày nhận vốn đến ngày trả hết nợ).
- **9.2 Nhập ngũ / nghĩa vụ công an:** thời hạn cho vay **cộng thêm thời gian tại ngũ** (từ ngày ghi trên Lệnh gọi nhập ngũ đến ngày QĐ xuất ngũ có hiệu lực); 14.4: kéo dài thời hạn trả nợ tương ứng.
- **14.1 Kỳ hạn trả nợ gốc 12 tháng/lần**; **12 tháng kể từ ngày kết thúc khóa học** phải trả nợ gốc + lãi lần đầu (Y khoa: tính từ ngày kết thúc thực hành). Lãi trả hằng tháng trong thời hạn trả nợ.
- **21.2 Chuyển tiếp:** khoản vay **phê duyệt trước 01/01/2025** vẫn theo văn bản 2162/NHCS-TD ngày 02/10/2007.
- (Tham khảo, không dùng cho công cụ này) 8: lãi suất 0,55%/tháng, quá hạn 130% — theo văn bản tại thời điểm ban hành.

*Ô nhập:* loại đào tạo (trên 1 năm / đến 1 năm / Y khoa sau TN) · ngày nhận vốn lần đầu · ngày kết thúc khóa học (thực hành) · ngày phê duyệt (để cảnh báo khoản vay trước 01/01/2025) · tổng số tiền vay (không bắt buộc) · kỳ hạn trả gốc (mặc định 12 tháng/lần) · ☐ có thời gian tại ngũ (từ ngày → đến ngày) · ☐ Y khoa vay tiếp (TP trước, tháng).
*Kết quả:* TP (tháng) · TTN tối đa · thời hạn cho vay · **ngày trả nợ gốc + lãi lần đầu** · bảng các kỳ trả gốc (ngày, số tiền mỗi kỳ) · **hạn trả nợ cuối cùng** · dòng công thức + căn cứ điểm/khoản; nút 📋 Chép (dán Zalo) — ghi sẵn đúng các ô của mẫu 01/TD và phần phê duyệt ("Thời hạn cho vay … tháng; Kỳ hạn trả nợ … tháng/lần; Số tiền trả nợ … đồng/lần; Hạn trả nợ cuối cùng …").

*Bảng Excel "Công thức tính hạn trả nợ HSSV" anh gửi 02/10/2026 (Phòng Tin học xây dựng, gửi PGD tham khảo) — em đã rà từng công thức:*
- **Hạn trả nợ cuối** (cột H):
  - Học **trên 12 tháng**: `= EDATE(ngày ra trường + (ngày ra trường − ngày vay), 12)` → ra trường + **số ngày phát tiền vay** + **12 tháng ân hạn**. (Dòng ghi "số tháng" nhưng công thức thực ra cộng số **ngày**; cột E "47 tháng" chỉ để xem, không dùng.)
  - Học **dưới 12 tháng**: `= EDATE(ngày ra trường, số tháng × 2 + 12)`, số tháng = DATEDIF "M" (bỏ ngày lẻ).
  - Cách "số ngày": `ra trường + số ngày (×2 nếu dưới 12 tháng) + 365`.
- **Hạn trả nợ cuối theo ngày GDX** (cột I): đưa về **ngày giao dịch xã gần nhất trước hạn cuối**: nếu hạn cuối ≤ ngày GDX của cùng tháng → ngày GDX tháng trước; nếu không → ngày GDX tháng đó. Ví dụ Sheet2: vay 25/09/2026, ra trường 28/02/2029, GDX 25 → hạn cuối 04/08/2032 → **25/07/2032**.
- ⇒ Trả lời câu hỏi 1 ở trên: PGD tính theo **cách (b)** — 12 tháng ân hạn **tính riêng**, cộng thêm ngoài thời hạn trả nợ (TTN = TP hoặc 2 × TP).
- **Điểm em thấy cần anh lưu ý (không tự sửa, chờ anh quyết):**
  1. Học dưới 12 tháng: cách "tháng" và cách "ngày" lệch nhau tới **52 ngày** (ví dụ mẫu: 20/04/2019 so với 11/06/2019) vì DATEDIF "M" bỏ 26 ngày lẻ rồi nhân 2. Học trên 12 tháng thì 2 cách chỉ lệch 1 ngày (năm nhuận). → PGD dùng dòng nào làm chuẩn?
  2. Hạn cuối **trùng đúng** ngày GDX (ví dụ hạn 10/09, GDX 10) → công thức lùi về 10/08 (dấu ≤). Có đúng ý không, hay giữ 10/09?
  3. Ngày GDX 29–31 rơi vào tháng thiếu ngày (tháng 2…) → Excel tự nhảy sang tháng sau. App sẽ lấy ngày cuối tháng — anh xác nhận.
  4. Sheet2 ô I6 gõ nhầm `YEAR(I10)` (ô trống) — không ảnh hưởng kết quả mẫu nhưng sai nếu đổi số; Sheet1 đúng.
  5. Excel chỉ ra hạn cuối, **chưa có lịch các kỳ trả gốc 12 tháng/lần** và số tiền mỗi kỳ — app có thể làm thêm nếu anh cần (hỏi ở dưới).

*Thiết kế công cụ theo Excel (thay phần ô nhập/kết quả ở trên):*
- **Ô nhập:** ngày vay (nhận vốn lần đầu) · ngày ra trường (Y khoa: kết thúc thực hành) · thời gian học: *trên 12 tháng / đến 12 tháng / Y khoa sau TN* (app tự gợi ý theo 2 ngày, anh đổi được) · **điểm giao dịch** (chọn từ danh mục địa bàn → tự điền ngày GDX đã khai trong Cài đặt; hoặc gõ ngày) · ☐ thời gian tại ngũ (từ → đến) · ngày phê duyệt (cảnh báo khoản trước 01/01/2025).
- **Kết quả:** thời hạn phát tiền vay (ngày · tháng) · ân hạn 12 tháng · thời hạn trả nợ · **ngày trả nợ lần đầu** · **hạn trả nợ cuối** · **hạn cuối theo ngày GDX** (dòng đậm, dùng ghi hồ sơ) · công thức từng bước + căn cứ · 📋 Chép (dán Zalo / ghi vào mẫu 01/TD).
- **Kiểm thử bắt buộc:** app phải ra **đúng từng số** trong 2 sheet mẫu (15/09/2024 → 10/09/2024; 14/09/2024; 20/04/2019 → 10/04/2019; 11/06/2019 → 10/06/2019; 04/08/2032 → 25/07/2032).

*✅ Anh chốt 02/10/2026:* (1) tính **theo tháng**; (2) hạn trùng đúng ngày GDX → **lùi 1 tháng** (chắc chắn không vượt thời hạn tối đa); (3) **tính thêm ngày trả đầu tiên + lịch các kỳ + số tiền trả mỗi kỳ**; (4) **không** đưa tại ngũ vào công cụ này; (5) **không** xét khoản vay trước 01/01/2025. Đã gửi ảnh demo bố cục.

*Bố cục chốt theo cột Excel (ô mở dưới lịch):*
- **Hàng nhập 1:** Ngày vay · Ngày ra trường · Ngày GDX (gõ tay 1–31, nhớ lần trước).
- **Hàng nhập 2:** Thời gian học [Trên 12 tháng | Đến 12 tháng · Y khoa] (app tự gợi ý theo 2 ngày) · Số tiền vay.
- **Bảng kết quả 1 dòng như Excel:** Phát tiền vay (tháng) · Ân hạn 12 tháng · Trả nợ tối đa (= TP hoặc 2×TP) · Hạn cuối · **Hạn cuối theo GDX** (ô đậm).
- **Bảng kỳ trả:** Kỳ · Ngày trả (theo GDX) · Gốc phải trả — kỳ 1 (đầu tiên) tô nổi.
- Dòng công thức · 📋 Chép · 📝 Ghi vào to-do. Đổi ô nào tính lại ngay, không cần bấm.

*Công thức chốt = đúng Sheet2 anh đang dùng (02/10/2026; "theo tháng" = các dòng "Thời hạn phát tiền vay là số tháng"):*
- **Trên 12 tháng (Sheet2 dòng 2):** Hạn cuối = EDATE(ngày ra trường + (ngày ra trường − ngày vay), 12) — tức ra trường + số ngày phát tiền vay + 12 tháng ân hạn. Hiện thêm TP = DATEDIF "M" để xem.
- **Đến 12 tháng / Y khoa (dòng 5):** Hạn cuối = EDATE(ngày ra trường, DATEDIF "M" × 2 + 12).
- **Tổng thời hạn cho vay (tháng, ghi hồ sơ / mẫu 01/TD), tính từ ngày nhận món vay đầu tiên:** trên 12 tháng = TP × 2 + 12 (như J2); đến 12 tháng / Y khoa = TP × 3 + 12 (TP + ân hạn 12 + trả nợ 2 × TP) — anh xác nhận thêm công thức cho trường hợp đến 12 tháng.
- **Theo GDX (cột I):** hạn ≤ ngày GDX cùng tháng → ngày GDX tháng trước; ngược lại → ngày GDX tháng đó. Áp cho mọi ngày trả (kỳ đầu, các kỳ, hạn cuối). Kỳ đầu = ra trường + 12 tháng; các kỳ sau cách 12 tháng; kỳ cuối = hạn cuối theo GDX.
- Đã chạy thử lại bằng máy đúng công thức trên: ra **đúng từng số** trong file (Sheet2 dòng 2: 04/08/2032 → 25/07/2032; dòng 5: 20/04/2019 → 10/04/2019; Sheet1: 15/09/2024 → 10/09/2024).

*Lỗi nhỏ trong Sheet2 (anh sửa file Excel nếu còn dùng; app sẽ tránh):*
- **Dòng 3** ("số ngày", trên 12 tháng): trống công thức — E3, H3, I3 không có gì, D3 = 0.
- **Ô I6** (dòng 6): gõ nhầm `YEAR(I10)` (ô trống → năm 1900). Kết quả mẫu đúng do tình cờ; nếu hạn cuối rơi trước hoặc đúng ngày GDX thì I6 ra ngày GDX **sau** hạn cuối (vượt hạn). Sửa: `YEAR(H6)`.
- ~~Ô J2 và E10 sai~~ — **em nhận định nhầm, đã sửa:** J2/E10 = 70 là **tổng thời hạn cho vay (tháng) tính từ ngày nhận món vay đầu tiên** = TP 29 + ân hạn 12 + trả nợ 29 (anh xác nhận 02/10/2026). Kiểm: 25/09/2026 + 70 tháng = 25/07/2032, khớp hạn cuối theo GDX.
- **Ngày GDX 29–31:** tháng thiếu ngày thì Excel nhảy sang đầu tháng sau, có thể **vượt** hạn cuối (ví dụ hạn 01/03/2032, GDX 31 → ra 02/03/2032). App lấy ngày cuối tháng để không vượt.

*✅ Anh chốt thêm 02/10/2026:*
- Tổng thời hạn cho vay: trên 12 tháng = TP × 2 + 12; **đến 12 tháng / Y khoa = TP × 3 + 12** (đúng). Anh sẽ tự thử kỹ nhánh đến 12 tháng / Y khoa khi có hồ sơ thật (PGD chưa cho vay trường hợp này).
- **Số tiền vay: anh tự gõ**, đơn vị **triệu đồng** (gõ `40` = 40.000.000 đ).
- **Phân kỳ: chia đều, làm tròn xuống hàng trăm nghìn, phần dư dồn kỳ cuối.** Ví dụ 40 triệu / 3 kỳ → 13.300.000 · 13.300.000 · **13.400.000**. (Em hiểu "hàng trăm" là hàng trăm nghìn đồng — nếu anh muốn khác thì báo.)
- Kỳ đầu = ra trường + 12 tháng (điểm 14.1 hướng dẫn), đưa về ngày GDX; các kỳ sau cách 12 tháng; kỳ cuối = hạn cuối theo GDX — anh kiểm lúc thử.

*Hiện công thức để kiểm chứng (anh yêu cầu "càng trực quan càng tốt"):* dưới bảng kết quả có khung **"Cách tính"** ghi từng bước **có thay số thật**, giống cột Excel, ví dụ:
1. Thời gian phát tiền vay = DATEDIF(25/09/2026 → 28/02/2029, tháng) = **29 tháng** (887 ngày)
2. Hạn cuối = 28/02/2029 + 887 ngày = 04/08/2031 → + 12 tháng ân hạn = **04/08/2032**
3. Theo ngày GDX 25: 04/08/2032 ≤ 25/08/2032 → lùi về **25/07/2032**
4. Thời hạn cho vay = 29 × 2 + 12 = **70 tháng** (kiểm: 25/09/2026 + 70 tháng = 25/07/2032 ✓)
5. Kỳ đầu = 28/02/2029 + 12 tháng = 28/02/2030 → GDX **25/02/2030**; …
6. Mỗi kỳ = 40.000.000 ÷ 4 = 10.000.000 (làm tròn trăm nghìn) · kỳ cuối nhận phần dư
- Nhánh đến 12 tháng / Y khoa hiện đúng các bước tương ứng (× 2, × 3) để anh đối chiếu khi thử.
- Có dấu ✓/⚠ tự kiểm: ngày vay + thời hạn cho vay phải ≤ hạn cuối; ngày ra trường phải sau ngày vay; ngày GDX 1–31.
- Kiểm thử máy bắt buộc: khớp mọi số trong Sheet1, Sheet2 và ví dụ chia tiền ở trên.

*✅ Ngày GDX (anh chốt 02/10/2026): **gõ tay** một ô số (1–31) cho nhanh, không phụ thuộc danh mục địa bàn (ngày GDX xã có thể đổi). App nhớ số gõ lần trước để lần sau khỏi gõ lại. Bỏ ô chọn "Điểm GD" ở bố cục.*

*✅ Hiển thị (anh chốt 02/10/2026):* **giữ đúng bố cục ảnh demo** (bảng 1 dòng giống cột Excel: Phát tiền vay · Ân hạn · Trả nợ tối đa · **Thời hạn cho vay (tháng)** (như cột "THÁNG" J2 của Excel, anh chốt thêm) · Hạn cuối · Hạn cuối theo GDX; bảng kỳ trả; dòng công thức), gói trong 1 màn hình (bảng kỳ trả / Cách tính dài thì thu gọn ▸, đủ chỗ thì mở sẵn). **Thêm "Câu chốt"** ô chữ đậm ngay dưới bảng Excel, bấm là chép, đúng mẫu anh dùng ghi hồ sơ:
`Số tiền vay 160.000.000 đồng, thời hạn 104 tháng, hạn cuối 25/07/2032, trả 10.000.000 đồng/lần, lần 1: 25/06/2029`
(câu anh gửi chỉ là **mẫu cách ghi** — số trong câu tự lấy từ kết quả; kỳ hạn giữ 12 tháng/lần, không thêm ô kỳ hạn: số tiền anh gõ · thời hạn cho vay · hạn cuối theo GDX · số tiền mỗi kỳ · ngày trả kỳ đầu; kỳ cuối khác số thì thêm ", lần cuối …đồng").

**W② Công cụ 2 — 🗺 Cây địa bàn (anh nêu 02/10/2026; chưa code)**
- Nút ở cột Công cụ → ô mở dưới lịch (cùng kiểu W①), gói trong 1 màn hình, cuộn bên trong nếu dài.
- **Cây:** Xã/phường (mã xã) → Điểm giao dịch (mã điểm · ngày GD) → Ấp/KP (mã ấp) → số tổ. **Sắp theo thứ tự mã** ở mọi cấp. Mặc định mở cấp Xã → Điểm, bấm để xổ ấp.
- Ví dụ một dòng: `540035 Phường Gò Dầu` → `TXN0543502 Phường Gò Dầu · GD ngày 05` → `54003507 Thanh Hà`.
- **Ô tìm nhanh** trên cùng: gõ tên hoặc mã ấp/KP (không dấu cũng được) → hiện đúng nhánh Xã › Điểm › Ấp kèm mã — tiện khi ấp/KP mới gộp, tách chưa nhớ.
- **Bấm vào mã để chép** (dán vào hệ thống / Excel). Nút 📋 chép cả cây dạng bảng (mã xã · xã · mã điểm · điểm · ngày GD · mã ấp · ấp) để dán Excel.
- **Nguồn dữ liệu:** đúng danh mục đã khai ở Cài đặt › Địa bàn (app đã có sẵn mã xã, mã điểm, ngày GD, mã ấp). Không thêm dữ liệu mới; ấp/KP gộp, tách thì sửa ở Cài đặt, cây tự cập nhật. Có nút "✎ Sửa danh mục" dẫn tới Cài đặt › Địa bàn.
- Ô nào thiếu mã → hiện "chưa có mã" màu nhạt để anh biết mà bổ sung.

#### Đợt gom sau 3.62 — ✅ X đã làm ở bản 3.63 (03/10/2026). Việc mới ghi tiếp bên dưới.

| # | Việc | Đề xuất | Chờ anh chốt |
|---|---|---|---|
| X | 🎓 Hạn trả HSSV: gọn phần "Thời gian học" | Anh nêu 03/10/2026: nút "Tự chọn" thừa; thường chỉ cho vay trên 12 tháng; đưa lên dòng trên cùng, nhỏ lại, tránh bấm nhầm. **✅ Anh chốt 03/10/2026:** (1) bỏ nút "Tự chọn", bỏ dòng "Thời gian học"; (2) **ô chọn (danh sách thả xuống) nhỏ** trên dòng tiêu đề: `🎓 Hạn trả HSSV [Trên 12 tháng ▾] ······ 📋 Chép 📝 To-do Đóng (Esc)`, **mặc định Trên 12 tháng**, lựa chọn còn lại "Đến 12 tháng · Y khoa"; (3) chọn "Đến 12 tháng · Y khoa" → ô chọn **đổi màu cam** + dòng lưu ý nhỏ màu cam ngay dưới tiêu đề ("Đang tính theo đến 12 tháng / Y khoa: trả nợ = 2 × phát tiền vay") — **không bật hộp / cửa sổ**; (4) nếu số tháng phát tiền vay ≤ 12 mà đang để Trên 12 tháng → chỉ hiện dòng lưu ý cam trong ô kết quả: "Phát tiền vay chỉ N tháng — nếu **khóa học** dài trên 1 năm (vay ở năm cuối) thì giữ nguyên; khóa học đến 1 năm / Y khoa thì đổi ô chọn", không bật hộp. **Lý do bỏ "Tự chọn":** nó đoán theo số tháng phát tiền vay (từ ngày vay đến ra trường), nhưng hướng dẫn phân loại theo **thời gian khóa đào tạo** — SV học 4 năm, vay năm cuối (phát tiền vay 10 tháng) sẽ bị đoán nhầm "đến 12 tháng" → thời hạn trả nợ gấp đôi, sai.; (5) mở lại công cụ thì về mặc định Trên 12 tháng. Bớt 1 dòng cho phần kết quả. | ✅ Làm ở 3.63 |
| Y | Bỏ chữ nhắc "file Excel (Sheet2)" trên giao diện | Anh nêu 03/10/2026: nhìn kỳ. Bỏ ở 3 chỗ anh thấy được: (1) dòng hướng dẫn trong ô Hạn trả HSSV "Gõ ngày vay, ngày ra trường và ngày GDX — kết quả hiện ngay~~, đúng công thức file Excel (Sheet2)~~"; (2) mục Hướng dẫn › Hôm nay "tính đúng như file Excel (Sheet2)"; (3) Có gì mới "đúng công thức file Excel (Sheet2)". Chú thích trong code và tài liệu bàn giao giữ nguyên để người sau biết nguồn công thức. | ✅ Làm ở 3.64 |

**Z. Theo dõi món vay có vấn đề — Nợ quá hạn · Nợ khoanh · 3 tháng không hoạt động (anh nêu 03/10/2026; thiết kế nháp, chưa code)**

*✅ Anh chốt 03/10/2026:*
- **Chỗ đặt:** trong tab **Thư viện** — ngăn mới "⚠ Theo dõi nợ" (cạnh Bộ hồ sơ, Ghi chú ảnh).
- **Nguồn danh sách:** anh có danh sách 3 tháng KHD, nợ quá hạn, nợ khoanh **theo tháng**. Mỗi tháng anh chỉ file → app đọc vào, **cập nhật số dư** của món đã có, thêm món mới.
- **Hai cách xem:** ☰ Danh sách và 🌳 Cây địa bàn Xã › Điểm › Ấp › **Tổ** (như tab Scan).
- **Khi cần làm việc / bổ sung một món:** mở món đó lên để: 📎 thêm bản scan **hồ sơ gốc**; 📍 **định vị nhà**; 📝 **xuất biên bản làm việc theo mẫu**; 📈 **theo dõi tiến độ làm việc**.

*Thiết kế đề xuất:*
1. **Cập nhật hằng tháng** (nút 📥 Cập nhật tháng): chọn file sao kê tháng — lấy từ file đã lưu ở tab Tháng (NQH, NK, 3TKHD, SK_NQH, SK_NK) hoặc chọn file mới → app đọc Excel, nhận từng món bằng **mã món vay / số khế ước** (nếu sao kê có), không có thì theo tên + ấp/tổ + chương trình → màn **xem trước** trước khi ghi: `+ 5 món mới · 12 món cập nhật số dư · 3 món không còn trong danh sách`. Món không còn trong sao kê **không xóa** — chuyển trạng thái "Đã ra khỏi danh sách tháng MM/YYYY" (thu hồi xong / hết quá hạn), vẫn giữ lịch sử. Mỗi món lưu **lịch sử số dư theo tháng** (xem biến động).
2. **Dòng danh sách (2 dòng):** tên khách · ấp · tổ · chương trình ······ dư nợ / số quá hạn · **nhãn loại** (QH / Khoanh / 3T KHD) · ngày làm việc gần nhất · ⚠ "chưa làm việc > 30 ngày" / "đến hạn cam kết". Lọc theo loại, trạng thái, địa bàn; đầu cây có đếm số món + tổng dư nợ từng nhánh.
3. **Mở một món** (khung phải trên máy tính, toàn màn trên điện thoại): thông tin món vay (từ sao kê, không sửa tay số liệu gốc) · lịch sử số dư · **nhật ký làm việc** (ngày, hình thức, thành phần, nội dung, kết quả, cam kết trả số tiền + hạn → tự lên lịch Hôm nay, số thu được) · **tài liệu**: hồ sơ gốc (dùng lại bộ quét Scan → PDF), biên bản đã ký (chụp lại), ảnh nhà · **📍 vị trí**: điện thoại bấm "Lấy vị trí tại đây" khi đứng ở nhà khách (GPS) hoặc dán link Google Maps → nút "Chỉ đường".
4. **📝 Xuất biên bản theo mẫu:** anh đưa file Word mẫu có chỗ trống đánh dấu (ví dụ `{Họ tên}`, `{Địa chỉ}`, `{Dư nợ}`, `{Số quá hạn}`, `{Ngày}`…) → app điền thông tin món vay + lần làm việc, tạo file Word để sửa / in / ký; bản ký xong chụp lại gắn vào lần làm việc.
5. **Lưu trữ:** Drive `Tủ hồ sơ/Theo dõi nợ/<Xã>/<Điểm>/<Ấp>/<Tổ>/<Tên khách>/`; dữ liệu khách chỉ nằm trên máy + Drive của anh (không đưa lên kho mã nguồn).
6. **Tổng hợp:** số món / dư nợ theo loại, theo xã; "cần làm việc tuần này" lên dòng ⚠ Cần xử lý ở Hôm nay. *(Đợt sau: xuất Excel theo dõi cho giao ban.)*

*Đã rà 3 file mẫu anh gửi (kỳ 31/08/2026 — file thật có tên khách, **không đưa vào repo**, phép thử sẽ dùng dữ liệu giả cùng cấu trúc):*
- Cả 3 file xuất từ hệ thống, trang **BCQUERY**, dòng tiêu đề cột ở **dòng 5** (B5), dữ liệu từ dòng 6. File 3 tháng KHD còn các trang "BC <điểm>" anh tự lập và trang bảng mã chương trình — app chỉ đọc BCQUERY.
- **Khóa nhận món vay: "Số khế ước"** (có ở cả 3 file, không trùng) + "Mã khách hàng".
- **3 tháng KHD** ("14. Sao kê món vay N tháng không hoạt động"): mã ấp · mã/tên điểm GDX · ĐVUT · mã tổ · tổ trưởng · mã/tên KH · số khế ước · mã sản phẩm · ngày đăng ký, giải ngân, đến hạn (gốc, GH, GDX) · chương trình (mã) · tổng dư nợ, trong hạn, quá hạn, khoanh · **ngày giao dịch gần nhất** · lãi đã thu · lãi tồn. Không có cột mã xã (suy từ mã ấp / điểm).
- **Nợ khoanh** ("13. Danh sách nợ khoanh"): ngày GDX · mã/tên điểm · mã/tên xã · KH · mã tổ · tổ trưởng · số khế ước · ĐVUT · **dư nợ khoanh** · ngày hiệu lực · **ngày hết hạn khoanh** · chương trình · **nguyên nhân**. **Không có cột ấp** → app suy ấp theo mã tổ (từ 2 file kia / danh mục): kỳ này 41/55 món suy được, 14 món hiện "chưa rõ ấp" để anh gán 1 lần, app nhớ.
- **Nợ quá hạn** ("2. Sao kê danh sách nợ quá hạn"): mã/tên xã · mã ấp (cột Thôn) · điểm · tổ · ĐVUT · KH · số khế ước · **dư nợ quá hạn** · chuyển QH trong tháng · **ngày chuyển quá hạn** · chương trình · số dư TK105 · ngày báo cáo.
- **Số lượng kỳ 31/08/2026:** 3T KHD 327 món · khoanh 55 · quá hạn 54 (43 món có mặt ở cả DS quá hạn và DS 3T KHD).
- **✅ Anh chốt 03/10/2026: 3 loại theo dõi RIÊNG, không gộp.** Ngăn "⚠ Theo dõi nợ" chia 3 mục con: **⏳ 3 tháng KHD · 🔴 Nợ quá hạn · 🔒 Nợ khoanh** — mỗi mục có danh sách + cây địa bàn riêng, nhập file tháng riêng, cột riêng theo đúng file, nhật ký làm việc / biên bản / tiến độ riêng. *Đề xuất nhỏ (chờ anh):* món có mặt ở 2 danh sách chỉ hiện dòng nhắc nhỏ "cũng có trong DS quá hạn" (bấm để mở), không gộp; hồ sơ gốc scan và định vị nhà gắn theo **khách hàng** (mã KH) để khỏi nhập lại ở từng danh sách.
- Mã ĐVUT: 11 Hội Nông dân · 12 Hội Phụ nữ · 13 Hội CCB · 14 Đoàn TN. Mã chương trình → tên viết tắt theo bảng mã (HONGHEO, GQVL, NSVSMT…).
- *Đề xuất thêm:* 3T KHD nhiều món (327) → mặc định lọc hiện món **quá hạn / khoanh + 3T KHD lâu nhất** (xếp theo ngày giao dịch gần nhất cũ nhất), có ô tìm tên / mã KH / số khế ước.

*Mẫu biên bản làm việc anh gửi (BIEN_BAN_LAM_VIEC_Go_Dau.doc, 1 trang — Word đời cũ .doc; không đưa vào repo):* Tiêu đề Quốc hiệu · "BIÊN BẢN LÀM VIỆC" · Hôm nay ngày …, tại … tỉnh Tây Ninh · **Chúng tôi gồm** 4 người (1–2 đại diện …, 3 đại diện Tổ TK&VV, 4 khách hàng vay vốn) · xác minh khoản nợ của ông (bà) … · Địa chỉ · **Thông tin món vay** (chương trình, số tiền vay, mục đích, ngày vay, ngày đến hạn, tổng nợ đến ngày …: nợ gốc, nợ lãi) · **2. Nguyên nhân không trả được nợ · 3. Thực trạng kinh tế và khả năng trả nợ · 4. Cam kết của khách hàng (hoặc người trả nợ thay) · 5. Kiến nghị biện pháp xử lý nợ** · ký: KH vay vốn · Tổ TK&VV · Đại diện … · Đại diện ….
- *Đề xuất:* app **dựng sẵn biên bản đúng bố cục mẫu này thành file Word (.docx)** để sửa / in / ký — anh không phải chuẩn bị gì thêm. (App không ghi được .doc đời cũ; .docx mở bằng Word bình thường.)
- **Ô nhập "Lần làm việc" đặt theo đúng 4 mục 2–5 của biên bản** (nguyên nhân · thực trạng · cam kết · kiến nghị) + ngày, địa điểm, thành phần → ghi nhật ký xong là có biên bản.
- **Điền sẵn từ file sao kê:** tên KH, địa chỉ (ấp, xã), chương trình, tổ trưởng (thành phần 3), Hội đoàn thể theo ĐVUT (thành phần 2 + ô ký), dư nợ (nợ gốc), nợ lãi = lãi tồn (DS 3T KHD), ngày vay / ngày đến hạn (DS 3T KHD có; DS quá hạn không có → để chấm cho anh ghi tay), ngày tổng nợ = ngày sao kê. Mục đích sử dụng vốn, số tiền vay ban đầu không có trong sao kê → để trống (hoặc anh nhập 1 lần ở thẻ món vay).
- Chờ anh: thành phần 1 (cán bộ NHCSXH — tên, chức vụ mặc định?), địa điểm mặc định ("nhà khách hàng, ấp …, xã …"?), có cần dòng đầu "NGÂN HÀNG CSXH TỈNH TÂY NINH · PGD GÒ DẦU" bên trái không.
- *Danh mục đề xuất (anh sửa):* **Hình thức:** Đến nhà khách hàng · Mời lên điểm giao dịch / UBND xã · Họp Tổ TK&VV · Điện thoại / Zalo · Cùng Hội đoàn thể. **Trạng thái:** Chưa làm việc · Đang làm việc · KH cam kết trả · Đã thu một phần · Đã thu hồi hết · Đề nghị gia hạn / điều chỉnh kỳ hạn · Đề nghị khoanh · Đề nghị xử lý rủi ro · KH vắng mặt / bỏ địa phương.

*✅ Anh chốt 03/10/2026 về biên bản:* (1) các dòng **thành phần để trống** cho linh hoạt; (2) **địa điểm mặc định = ấp của khách** ("ấp …, xã/phường …", sửa được); (3) chưa cần dòng tên đơn vị bên trái; (4) **sau này sẽ có nhiều dạng biên bản** cho các mục đích kiểm tra khác nhau → làm **danh mục mẫu biên bản** (như cột Công cụ): mỗi mẫu là 1 mục đăng ký (tên, các ô cần nhập, cách dựng file Word); đợt đầu có 1 mẫu "Biên bản làm việc — xác minh khoản nợ"; thêm mẫu sau không sửa phần khác. Các vấn đề còn lại anh giao em tư vấn theo nghiệp vụ (bên dưới) — anh xem, không hợp thì bỏ.

*Tư vấn theo nghiệp vụ (em đề xuất, anh duyệt ở ảnh demo):*
- **⏳ 3 tháng KHD** — mục tiêu: không để chuyển quá hạn, đôn đốc trả lãi. Xếp mặc định theo **số tháng không giao dịch** (tính từ "ngày giao dịch gần nhất" tới ngày sao kê), nhóm 3–6 tháng / 6–12 tháng / trên 12 tháng; nhãn **"sắp đến hạn"** khi ngày đến hạn (hoặc hạn GDX) còn ≤ 3 tháng; hiện **lãi tồn**. Tháng sau món biến mất khỏi danh sách → ghi "đã giao dịch lại".
- **🔴 Nợ quá hạn** — mục tiêu: thu hồi, xác định nguyên nhân. Tính **số ngày quá hạn** từ "ngày chuyển quá hạn"; nhãn **"mới phát sinh tháng này"** (cột Chuyển QH trong tháng > 0) xếp lên đầu; nhóm theo thời gian quá hạn; hiện **số dư TK105** của khách để anh cân nhắc khi làm việc; so với tháng trước: tăng / giảm / đã thu hết.
- **🔒 Nợ khoanh** — mục tiêu: rà soát trước khi hết thời hạn khoanh. Nhãn **"sắp hết hạn khoanh"** khi ngày hết hạn khoanh còn ≤ 6 tháng (lên dòng ⚠ Cần xử lý ở Hôm nay); hiện **nguyên nhân khoanh** từ sao kê; theo dõi số đã thu trong thời gian khoanh.
- **Chung cả 3:** dòng nhắc chéo khi món có ở danh sách khác (không gộp); **hồ sơ gốc scan + định vị nhà dùng chung theo mã khách hàng**; nhắc "chưa làm việc > 30 ngày" (số ngày đổi được); **tiến độ** = mỗi tháng: số món, dư nợ, số món đã làm việc, số tiền thu được, so tháng trước; hạn cam kết của khách tự lên SCHEDULE Hôm nay.
- **Mẫu biên bản sau này** (ví dụ): kiểm tra sử dụng vốn vay (tham chiếu Phiếu kiểm tra sử dụng vốn vay mẫu 06/TD), xác minh khách vắng mặt / bỏ địa phương, đề nghị xử lý rủi ro — anh gửi mẫu khi cần.
- **Bảo mật:** danh sách khách chỉ lưu trên máy + Drive của anh; khi chia sẻ biên bản qua Zalo chỉ gửi đúng file đó.

*✅ Anh chốt 03/10/2026 — trọng tâm & lưu vết:*
- **Quan trọng nhất là phần bổ sung thông tin hộ vay:** thừa kế / người trả nợ thay · thực trạng hộ · tài sản · tình hình sử dụng vốn · nguyên nhân.
- **Lưu vết:** danh sách tháng mới sẽ thay đổi; món 3T KHD tháng này không có nhưng tháng sau có thể **phát sinh lại** → **không bao giờ xóa**, lần sau chỉ **cập nhật số liệu**, thông tin đã bổ sung giữ nguyên.

*Thiết kế dữ liệu đề xuất (3 lớp):*
1. **Hồ sơ hộ vay** — khóa **Mã khách hàng**, dùng chung cho cả 3 danh sách, **không bao giờ xóa**. Chứa toàn bộ phần anh bổ sung (mục dưới) + hồ sơ gốc scan + vị trí nhà + SĐT. Một hộ có thể có nhiều món (kỳ 31/08 đã thấy hộ 2–3 khế ước).
2. **Món vay** — khóa **Số khế ước**, thuộc 1 hộ. Mỗi tháng nhập file → lưu **bản số liệu của tháng đó** theo từng danh sách (dư nợ, quá hạn, khoanh, lãi tồn, ngày GD gần nhất…). Có **dòng thời gian xuất hiện**: tháng nào có trong DS nào, "ra khỏi DS tháng 09/2026", "**phát sinh lại** tháng 11/2026 (lần 2)".
3. **Nhật ký làm việc** — mỗi lần gắn với hộ + món + loại danh sách; xem được ở cả thẻ món và hồ sơ hộ.

*Phần bổ sung thông tin hộ vay (tư vấn nghiệp vụ — anh sửa):* mỗi mục có **ngày cập nhật + nguồn** (lần làm việc nào / anh gõ tay) và **lịch sử các lần thay đổi** (không ghi đè mất cũ).
- **Người vay & hộ:** tình trạng người vay (bình thường · ốm đau / tai nạn · đã chết · mất tích · bỏ khỏi địa phương · đi làm ăn xa · đang chấp hành án…); thành viên hộ, số lao động; SĐT liên hệ (người vay, người thân).
- **Thừa kế / người trả nợ thay:** họ tên · quan hệ với người vay · năm sinh · SĐT · nơi ở · đồng ý trả nợ thay không · cam kết (số tiền, thời hạn) · giấy tờ kèm theo (giấy chứng tử, xác nhận của UBND xã…, scan gắn vào).
- **Thực trạng kinh tế:** nghề / nguồn thu nhập chính · thu nhập ước tính tháng · hoàn cảnh đặc biệt (hộ nghèo, cận nghèo, ốm đau dài ngày…) · đánh giá **khả năng trả nợ**: có khả năng / khó khăn tạm thời / không có khả năng.
- **Tài sản:** danh sách (đất ở / đất sản xuất · nhà · vật nuôi · phương tiện · khác) + ước giá trị + ghi chú; tổng tài sản ước tính.
- **Tình hình sử dụng vốn:** mục đích vay (đối tượng đầu tư: bò, heo, giếng, nhà vệ sinh…) · sử dụng **đúng / sai mục đích (một phần · toàn bộ)** · **hiện trạng vốn** (còn · đã bán · chết / mất · hư hỏng) + giá trị còn lại · ảnh chụp hiện trạng · tham chiếu Phiếu kiểm tra sử dụng vốn vay (mẫu 06/TD).
- **Nguyên nhân không trả được nợ:** tích nhiều — *khách quan:* thiên tai · dịch bệnh vật nuôi / cây trồng · ốm đau, tai nạn · người vay chết / mất tích · giá cả, thị trường; *chủ quan:* sử dụng vốn sai mục đích · làm ăn thua lỗ · chây ỳ · bỏ khỏi địa phương · khác + ghi rõ. (Nợ khoanh đã có sẵn nguyên nhân từ sao kê → điền sẵn để đối chiếu.)
- **Phương án đề xuất:** đôn đốc thu hồi · người thừa kế trả thay · gia hạn / điều chỉnh kỳ hạn · đề nghị khoanh · đề nghị xử lý rủi ro · phối hợp chính quyền, Hội đoàn thể — kèm hạn thực hiện.
- Các mục trên **điền sẵn vào biên bản** (mục 2 Nguyên nhân, 3 Thực trạng, 4 Cam kết, 5 Kiến nghị) → anh chỉ sửa câu chữ.
- Nhập nhanh trên điện thoại khi đi thực địa: chọn bằng nút (chip) + ô ghi thêm; không có mạng vẫn ghi, có mạng tự lên Drive.

*Quy tắc cập nhật danh sách tháng (lưu vết):*
- Món **có trong file**: lưu số liệu tháng đó; nếu trước đó đã ra khỏi DS → ghi "**phát sinh lại**" (đếm số lần); thông tin hộ, nhật ký giữ nguyên.
- Món **không có trong file** tháng này: giữ nguyên, ghi "không có trong DS từ tháng …" (số liệu tháng cuối còn xem được); mặc định ẩn khỏi danh sách "Đang có", xem ở bộ lọc "Đã ra khỏi DS".
- **Nhập lại cùng tháng** (file sửa lại): thay số liệu tháng đó, không nhân đôi. File **cũ hơn** tháng đã nhập: cảnh báo, chỉ bổ sung lịch sử, không đè số mới.
- Màn **xem trước** trước khi ghi: món mới · phát sinh lại · cập nhật số dư (tăng / giảm) · ra khỏi DS.

*🛠 KẾ HOẠCH CODE ĐỢT 1 — bản 3.64 (anh bảo "lên KH vào code" 03/10/2026) — ✅ ĐÃ LÀM ở 3.64:*
- **Z1 · Dữ liệu:** biến `NO` = {ho (theo mã KH), mon (theo số khế ước, số liệu từng tháng từng loại), lan (lần làm việc), nhap (kỳ đã nhập từng loại), toAp (mã tổ → mã ấp học được)} — lưu **IndexedDB** (không chiếm chỗ localStorage), đồng bộ Drive `_Hệ thống/theodoino.json` (gộp theo thời điểm sửa, như lịch). **Đọc sao kê**: tự tìm trang có cột "Số khế ước", tự nhận loại theo cột (khoanh / quá hạn / 3T KHD), kỳ theo cột "Ngày báo cáo" hoặc ngày trong tên file (hỏi nếu không rõ); chọn file từ máy hoặc từ file đã lưu ở tab Tháng. **Màn xem trước** rồi mới ghi; quy tắc lưu vết như trên.
- **Z2 · Giao diện:** Thư viện › **⚠ Theo dõi nợ** · 3 ô ⏳ / 🔴 / 🔒 · ☰ Danh sách (nhóm theo nghiệp vụ từng loại) / 🌳 Cây Xã › Điểm › Ấp › Tổ (đếm + tổng tiền) · lọc Đang có / Đã ra khỏi DS · tìm tên, mã KH, số KƯ · bấm món → **thẻ món**: số liệu, lịch sử tháng, danh sách khác có món này, món khác cùng hộ · **Hồ sơ hộ vay** 7 mục (người vay & hộ, thừa kế, thực trạng, tài sản, sử dụng vốn, nguyên nhân, phương án) — mỗi mục có ngày cập nhật + lịch sử · **Nhật ký làm việc** · **Tài liệu** (thêm file / chụp, gắn file có sẵn; lên Drive `Theo dõi nợ/<Xã>/<Tên KH – mã KH>`) · **📍 Vị trí** (lấy GPS / dán link, chỉ đường).
- **Z3 · Biên bản & nhắc việc:** danh mục mẫu biên bản (đợt 1: "Biên bản làm việc — xác minh khoản nợ" theo mẫu PGD) → tạo **file Word .docx** điền sẵn; cam kết trả (số tiền + hạn) tự lên lịch Hôm nay; dòng ⚠ Cần xử lý có "Theo dõi nợ: n việc" (cam kết đến hạn, sắp hết hạn khoanh). Kèm **Y** (bỏ chữ "file Excel (Sheet2)").
- **Kiểm thử:** file sao kê **giả** cùng cấu trúc (không dùng file thật); nhập 2 tháng liên tiếp để thử phát sinh lại / ra khỏi DS / nhập lại cùng tháng / file cũ hơn; biên bản mở được (kiểm cấu trúc docx); hồi quy toàn bộ.
- **Đợt 2 (sau):** xuất Excel theo dõi cho giao ban, thống kê tiến độ theo tháng, thêm mẫu biên bản khác.

*Cần anh gửi trước khi code (che tên khách):*
- (a) ✅ Đã nhận 3 file mẫu kỳ 31/08/2026 (xem phần rà ở trên).
- (b) ✅ Đã nhận mẫu biên bản (xem trên).
- (c) Danh mục **trạng thái** và **hình thức làm việc** anh hay ghi (em có đề xuất sẵn, anh sửa).
- (d) ✅ Theo dõi riêng 3 loại (anh chốt). Chờ anh: dòng nhắc chéo + dùng chung hồ sơ gốc / định vị theo mã KH?

#### Đợt gom sau 3.64 — ✅ AA · AB · AC đã làm ở bản 3.65 (03/10/2026). Việc mới ghi tiếp bên dưới.

| # | Việc | Nội dung | Chờ anh chốt |
|---|---|---|---|
| AA | **Quan hệ văn bản — chọn VB chính bằng số hiệu** (anh báo chọn VB chính không chạy, 03/10/2026) | **Nguyên nhân:** ô chọn chỉ liệt kê văn bản đã đánh dấu "VB chính" → kho chưa có → trống. **✅ Anh chốt (đã nghĩ lại):** (1) **giữ khái niệm "VB chính"**; (2) vai trò: VB độc lập · VB chính · VB sửa đổi, bổ sung · **VB hướng dẫn thực hiện** (thêm mới); (3) chọn "sửa đổi" hoặc "hướng dẫn" → ô **"Của văn bản số…"**: **gõ số hiệu để tìm trong TẤT CẢ văn bản của app, mọi loại** (QĐ, HD, CV, TB…), hiện gọn số hiệu + tên; chọn xong văn bản kia **tự thành "VB chính"** (không phải đánh dấu trước); (4) **không tự đoán / tự gợi ý** — anh chọn tay. Ô "Được thay thế bởi" cũng tìm theo số hiệu. Khi VB chính hết hiệu lực vẫn hỏi có cho các VB sửa đổi / hướng dẫn của nó hết theo không. | — |
| AC | **⭐ Đánh dấu sao văn bản quan trọng** (anh nêu 03/10/2026) — **tách riêng với VB chính** | Nút ☆/⭐ trên dòng văn bản (cạnh tên) và trong hộp Sửa — bấm bật/tắt; **không cần quan tâm nữa thì bỏ sao**; chip lọc **"⭐ Quan trọng"** ở hàng lọc tab Văn bản; đồng bộ các máy. **Áp cả tab Biểu mẫu** (mẫu hay dùng) — anh đồng ý. | — |
| AB | Hộp Khai / Sửa văn bản + dòng văn bản (✅ anh đồng ý 03/10/2026) | (1) Tên file mới bị cắt dở "…Quy chế hoạt động **của.pdf**" trong khi tên văn bản đủ "…của Tổ TK&VV" → không cắt giữa chừng, cắt thì cắt ở ranh giới cụm từ và báo độ dài; (2) chữ hoa giữa câu "Hướng dẫn **Thực** hiện…" → "thực"; (3) ô Trích yếu để trống dù có dòng tiêu đề → điền từ tiêu đề; (4) ô "NHÓM" chiếm cả khung chỉ để 4 nút → thu 1 dòng; (5) **rê / nhấp vào tên văn bản ở danh sách, dòng gợi ý lặp lại tên + trích yếu gần như y hệt → thừa**: trích yếu đã nằm trong tên thì chỉ hiện tên đầy đủ (bỏ phần lặp). | — |

#### Đợt gom sau 3.65 — ✅ đã làm hết: AI (3.66), AH (3.67), AD · AE · AF · AG (3.68), AJ (3.69, 05/10/2026). AM (3.70), AN (3.72), AO (3.73), AK-2 · AL (3.74) (anh nêu 03/10/2026)

| # | Việc | Đề xuất | Chờ anh chốt |
|---|---|---|---|
| AD | Hộp sửa văn bản: lỡ nhấp ra ngoài là thoát, mất công | **Hộp có ô nhập** (sửa văn bản, khai, ghi lần làm việc, hồ sơ hộ, lịch…) **không đóng khi nhấp ra ngoài** — chỉ đóng bằng nút Đóng / Thôi (Esc) hoặc Lưu. **Nút Lưu + Đóng dính ở đáy hộp**, luôn thấy, không phải cuộn xuống cuối. Hộp chỉ để xem / thông báo vẫn nhấp ra ngoài là đóng như cũ. Bấm Đóng / Esc khi đang điền dở → giữ bản nháp, mở lại còn nguyên. | ✅ **Đã làm 3.68** (hộp sửa văn bản, hồ sơ hộ, lần làm việc, sửa việc lịch; nháp giữ trong lần mở app). ✅ Anh chốt: **không hỏi** — bấm Đóng / Esc thì **giữ bản nháp** đang điền; mở lại hộp của đúng văn bản đó thì các ô **còn nguyên chỗ đang điền dở** (nháp xóa khi bấm Lưu) |
| AE | Gỡ file khỏi dòng (Hôm nay) → khung báo Hoàn tác hiện rất lâu, khó chịu | Khung báo có nút ↩ Hoàn tác **hiện 3 giây** (nay 7 giây), nhỏ gọn ở góc, không che nội dung; lỡ tay sau đó vẫn hoàn tác được bằng nút ↶ trên đầu sổ / Ctrl+Z (đã có). Áp cho mọi khung báo Hoàn tác trong app. | ✅ **Đã làm 3.68.** ✅ Anh đồng ý — áp chung toàn app |
| AF | **Gọn quan hệ văn bản: bỏ "vai trò", chỉ còn "văn bản liên quan" + dòng thời gian** (anh nêu 03/10/2026, thay cho đề xuất "VB có liên quan" trước đó) | **Em góp ý — đồng ý, gọn và đúng cách anh dùng hơn.** (1) **Bỏ ô Vai trò** (độc lập / chính / sửa đổi / hướng dẫn) và nhãn "VB chính"; (2) mỗi văn bản có mục **🔗 Văn bản liên quan**: gõ số hiệu để thêm (như 3.65), thêm được nhiều, **liên kết 2 chiều** (thêm ở 4336 thì mở QĐ 70 cũng thấy), ✕ để gỡ; (3) khung xem hiện **🕘 Dòng thời gian** cả chùm văn bản liên quan (vd QĐ 70 → HD 4336 → CV …) xếp theo **ngày ban hành**, văn bản đang xem in đậm, bấm dòng nào mở dòng đó; dòng danh sách có chip nhỏ "🔗 3"; (4) **giữ "Hết hiệu lực"** (gạch ngang trên dòng thời gian, dải đỏ ở khung xem) vì cần biết văn bản nào còn dùng — "Được thay thế bởi" gộp thành: đánh dấu hết hiệu lực + văn bản thay thế nằm trong chùm liên quan; (5) dữ liệu cũ: quan hệ sửa đổi / hướng dẫn / thay thế đã có **tự chuyển thành liên kết**, không mất; ⭐ giữ nguyên. **✅ Anh lưu ý: liên kết bắt cầu (A–B, B–C ⇒ A–C) đôi khi không chính xác → KHÔNG bắt cầu:** dòng thời gian của một văn bản chỉ gồm **chính nó + các văn bản liên kết TRỰC TIẾP** với nó; muốn xem tiếp thì bấm sang văn bản kia (nó có dòng thời gian riêng). *Tùy chọn (em không đề xuất làm ngay):* ghi chú ngắn cho mỗi liên kết ("sửa đổi", "hướng dẫn") — để sau nếu anh thấy cần. | ✅ **Đã làm 3.68.** Bỏ luôn ô "Được thay thế bởi" (văn bản thay thế nằm trong liên quan; dải đỏ gợi ý văn bản mới hơn còn hiệu lực) và hỏi "VB sửa đổi hết hiệu lực theo". ✅ Bỏ Vai trò, giữ Hết hiệu lực, chỉ liên kết trực tiếp (không bắt cầu) |
| AG | Nút **Hôm nay · Danh sách · Tính ngày** (đầu lịch) rê chuột không đổi màu; đang ở hôm nay thì nút Hôm nay nên chìm | Rê chuột: đổi nền / viền như các nút khác. **Đang xem đúng hôm nay → nút "Hôm nay" mờ, không bấm được**; chuyển sang ngày / tháng khác → nút sáng lên (nổi) để bấm quay về. | ✅ **Đã làm 3.68** |
| AJ | **Hộp sửa văn bản gọn trong 1 màn hình, nhập nhanh theo bước** (anh nêu 04/10/2026) — demo: https://claude.ai/artifact/EoW42PVcRBgnf2on6b2Cs3 | (1) Dòng đầu: **1 dòng tên file sẽ lưu** + ☆ + 🔍 Đọc lại (bỏ khung Tên gốc/Tên mới 3 dòng); Nhóm là dãy nút nhỏ 1 dòng. (2) Thanh **① Nhận dạng · ② Phân loại · ③ Liên quan & lưu** sáng theo ô đang gõ, khối đang gõ viền xanh. (3) ① Số · Ngày · Loại 1 hàng; Tên văn bản; Trích yếu 2 dòng. ② **Mảng · CT vay · Hiệu lực 1 hàng dạng ô chọn** (thay dãy chip dài); Tag = chip + ô gõ chung 1 ô. ③ Văn bản liên quan = chip + ô gõ số hiệu; Ghi chú riêng 1 dòng; Nơi lưu 1 dòng + ✎ đổi. (4) **Enter / Tab sang ô kế** theo thứ tự gõ (cả ô chọn); Shift+Enter xuống dòng trong trích yếu; ô Tag/Liên quan có chữ thì Enter thêm, trống thì sang ô kế; ô cuối Enter = Lưu; **Ctrl+Enter = Lưu** mọi lúc; mở hộp con trỏ ở ô đầu còn trống. (5) Mỗi ô có chữ mờ là **ví dụ thật**; hướng dẫn gom về **1 dòng 💡 dưới cùng** đổi theo ô đang gõ. (6) Giữ: văn bản bên phải để nhìn mà gõ, đủ các ô như cũ, không đóng khi nhấp ngoài, Esc giữ nháp. Hộp Dữ liệu tháng / Ghi chú / Khác làm cùng kiểu. | ✅ Anh chốt 04/10/2026: **dùng ô chọn** (Mảng, CT vay, Hiệu lực, Loại); **↑ ↓ đổi lựa chọn ngay tại ô** (không bật danh sách, máy nào cũng như nhau), cũng dùng ↑ ↓ trong gợi ý Tag / Liên quan; **Enter / Tab sang ô kế, Shift+Enter / Shift+Tab lùi ô trước** (trích yếu không xuống dòng bằng phím, chữ tự xuống dòng). Đầu hộp **2 dòng: Tên cũ (gạch mờ) · Tên mới đổi ngay theo từng chữ gõ**; nút nhỏ ☆ và 🔍 (đọc gợi ý) **luôn hiện sẵn** cạnh bên (anh chốt). **Tag (anh nêu):** đứng ở ô Tag thì dòng 💡 thành hàng **gợi ý bấm được** (tag có chữ trùng tên/trích yếu + tag dùng gần đây); **↓ khi ô trống mở cả danh sách tag đã có**, dùng nhiều xếp trước kèm số văn bản; gõ không dấu vẫn ra; chưa có thì "＋ Tạo tag mới". **Trích yếu (anh chốt): không tự chép lại tên văn bản** — để trống, chỉ ghi thêm ý chính để tìm (bỏ việc điền sẵn bằng `tyDayDu`, dữ liệu cũ giữ nguyên); làm kèm: **ô tìm tự hiểu viết tắt** (bảng `MO_VIET_TAT`, gõ "tiết kiệm và vay vốn" vẫn ra văn bản ghi TK&VV). **Giữ đủ mọi nút (anh dặn):** dung lượng · số trang · trạng thái Drive cạnh tên cũ; ☆; 🔍; Nhóm; gợi ý Loại theo số; gõ ngày liền; cảnh báo trùng số hiệu; CT vay kèm tên đầy đủ; link Sửa danh sách tag; Nơi lưu đủ ✎ · Mặc định · 📂 · ☁ · ↗; Xóa khỏi tủ · Thôi · Lưu; khung xem bên cạnh. **Hàng lọc (anh chốt: vẫn chip nhưng gọn):** 4 dòng → 2 dòng — Năm · Mảng · CT vay chung 1 dòng (vạch ngăn), Tag 1 dòng, cuộn ngang trong dòng; chip cao 22px kèm số văn bản; **bỏ chip "Tất cả"** — bấm chip lọc (xanh có ✕), bấm lại bỏ, đang lọc hiện "✕ Bỏ lọc (n)"; giữ ★ Quan trọng, ẩn ▴; các tab khác cùng kiểu. **"Dùng chung" → hiển thị "Tất cả CT"** mọi chỗ (hàng lọc, hộp sửa, Biểu mẫu); giá trị lưu và thư mục Drive giữ tên cũ để khỏi dời file (✅ anh chốt: thư mục không cần đổi). ✅ **Đã làm 3.69** — kèm sửa lỗi 3.68: chọn gợi ý 🔍 khi đang có nháp không được điền. |
| AK | Sau 3.69 (anh nêu 05/10/2026): (1) Tag trong hộp sửa làm lại **dạng chip**; (2) hàng lọc gọn rồi còn **khoảng trống** phía dưới — dời lên / tận dụng | (1) **Tag = hàng chip bấm bật / tắt** như trước nhưng gọn: chip đang chọn xanh đứng đầu, rồi tag hay dùng; hiện 1–2 dòng, dư thì nút **+n** mở hết; cuối hàng ô nhỏ **＋ tag mới** (gõ không dấu cũng lọc chip); giữ dòng 💡 gợi ý theo nội dung; Enter ở ô ＋ trống thì sang ô kế. (2) **Bỏ khoảng trống** giữa hàng lọc và danh sách; **gộp dòng "n kết quả" vào đầu hàng Sắp xếp** (trái: "3 kết quả", phải: nút sắp xếp / xem) → danh sách lên thêm ~2 dòng; áp mọi tab. | (1) ✅ **Đã làm 3.72** theo ý anh bổ sung: tag hiện sẵn hết dạng chip nhỏ. (2) ✅ **Đã làm 3.74**: số kết quả lên đầu hàng Sắp xếp, bỏ khoảng trống |
| AL | Khung xem PDF không bôi đen / chép chữ được (anh nêu 05/10/2026) | Nguyên nhân: trang PDF đang vẽ thành ảnh (canvas) nên không có chữ để chọn. Đề xuất: (1) thêm **lớp chữ trong suốt** đè lên trang (pdf.js có sẵn) → **bôi đen, Ctrl+C / chuột phải Chép** như mở PDF thường, ở khung xem bên phải, khung xem to và khung xem cạnh hộp sửa; (2) nút **📋 Chép chữ trang này** chép cả trang một lần (nối dòng đúng như chức năng đọc tên đang dùng); (3) **PDF chụp / ảnh** (không có lớp chữ): báo "trang này là ảnh" kèm nút **🔍 Đọc chữ** (OCR có sẵn, lần đầu cần mạng) rồi chép. Lưu ý: PDF gõ bằng font cũ (TCVN3/VNI) chép ra có thể lỗi dấu — app báo khi gặp. | ✅ **Đã làm 3.74** |
| AM | Văn bản liên quan: hiện **số hiệu** thay vì chỉ "🔗 1", bấm vào **đi tới** văn bản đó (anh nêu 05/10/2026) | (1) **Dòng danh sách:** chip "🔗 1" đổi thành **"🔗 70/QĐ-HĐQT"** (tối đa 2 số hiệu, dư thì "+n"; văn bản chưa có số thì hiện tên ngắn); rê chuột thấy tên đầy đủ + ngày. **Bấm số hiệu → đi tới văn bản đó**: chọn dòng, cuộn tới, khung xem mở văn bản đó; nếu văn bản đang bị hàng lọc ẩn (khác năm, khác tag…) thì vẫn mở ở khung xem và báo nhỏ "đang bị lọc ẩn — bỏ lọc". Có nút **‹ Quay lại** văn bản vừa xem. (2) **Khung xem:** dòng thời gian đã bấm được — giữ, thêm nút ‹ Quay lại như trên. (3) **Hộp sửa:** chip liên quan hiện số hiệu (đang có); rê chuột thấy tên đầy đủ; thêm nút nhỏ ↗ trên chip để mở xem văn bản đó ở khung xem cạnh hộp, không đóng hộp, không mất phần đang điền. | ✅ **Đã làm 3.70** |
| AN | Khay chờ / hộp sửa (anh nêu 06/10/2026): Lưu = duyệt; tag hiện sẵn; gợi ý ngay trên ô; số hiệu tự thêm / | ✅ **Đã làm 3.72**: file trong khay chờ sửa xong bấm Lưu là vào tủ; tag chip nhỏ hiện sẵn (gộp AK-1); bong bóng hướng dẫn + ví dụ nằm ngay trên ô đang gõ; số hiệu gõ `4336hd nhcs` → `4336/HD-NHCS`. | ✅ |
| AO | Xem Nhóm (cây năm › tháng) có nút bung / thu hết; chế độ gọn ẩn dòng 2 (tag, CT vay); nút đặt cùng hàng Sắp xếp (anh nêu 06/10/2026) | ✅ **Đã làm 3.73**: ⊞ bung hết · ⊟ thu hết (hiện khi xem 🗂 Nhóm), ▤ Gọn (mỗi file 1 dòng, nhớ lựa chọn), cùng hàng Sắp xếp. | ✅ |
| AP | Quét ảnh: tự chụp chậm, cầm tay run; hộp **Sửa bản quét** dài, nút to — làm gọn 1 trang, phím như hộp sửa văn bản, 1 bên xem bản quét (anh nêu 01/10/2026) | **(1) Chụp nhanh hơn:** hiện phải giữ yên **1 giây** (khung so 5 lần/giây, ảnh dò 640px) mới tự chụp → hạ còn **~0,5 giây**, dò 10 lần/giây, nới ngưỡng rung tay (lệch khung 2,5% → 4%); trong lúc giữ yên app giữ lại khung hình **nét nhất** (đo độ nét) để chụp, không lấy khung đúng lúc bị run; điện thoại hỗ trợ thì bật lấy nét liên tục. Thêm chọn tốc độ ⚡ Nhanh 0,5s / Vừa 0,8s / Chắc 1,2s (nhớ theo máy). **(2) Hộp Sửa bản quét (CCCD và tài liệu) theo kiểu hộp sửa văn bản 3.69:** máy tính chia đôi — **trái** ô nhập gọn (Tên · Xã · Điểm · Ấp · Tổ · CT vay · Tag chip · Ghi chú, nhãn bên trái, ô 30px), nút Chụp / Chọn ảnh thành nút nhỏ một hàng; **phải** khung xem bản quét (2 mặt thẻ / các trang); Lưu + Đóng dính đáy; vừa 1 màn hình không cuộn. Điện thoại: xem ở trên (thu gọn được), ô ở dưới. **(3) Phím — QUY TẮC CHUNG TOÀN APP (anh chốt 01/10/2026, chọn cách a):** **Enter / Tab** = ghi nhận ô và sang **đúng 1 ô kế** (không tự nhảy qua ô đã có dữ liệu); **Shift+Enter / Shift+Tab** lùi 1 ô; **← →** — ô chọn: tiến / lùi 1 ô; **ô gõ chữ: chỉ di con trỏ trong ô, không nhảy ô** (anh chốt lại 07/10/2026 cho an toàn, làm ở 3.76); **↑ ↓** như thanh cuộn — cuộn lựa chọn trong ô chọn / danh sách gợi ý; Ctrl+Enter Lưu. **Ô trống:** ô **gốc của cây** (Xã → Điểm GD → Ấp → Tổ; tương tự các cặp cha–con khác) để trống mà Enter sang ô con → **báo "Chưa có dữ liệu — chọn Xã trước"**, đứng lại; **ô tự do** (tên, ghi chú, tag…) trống vẫn cho qua. **Ô bắt buộc** (phải có dữ liệu mới cho qua / cho Lưu): **chốt sau**. Áp cho hộp Sửa bản quét trước, rồi thống nhất hộp sửa văn bản và các hộp nhập khác. | ✅ **Đã làm 3.75** (hộp sửa bản quét + hộp sửa văn bản; các hộp nhập khác làm dần) |
| AH | Theo dõi nợ: **in danh sách** gom theo Xã › Điểm › Ấp › Tổ, vài cột cơ bản | Nút **🖨 In danh sách** ở từng danh sách (in theo đúng lọc đang xem: loại, Đang có / Đã ra, nhánh cây đang chọn). Bảng A4 ngang, tiêu đề "DANH SÁCH … ĐẾN NGÀY …", gom theo **Xã › Điểm GD › Ấp › Tổ** có dòng cộng từng nhóm + tổng cộng. **Cột:** STT · Họ tên KH · Mã KH · Số khế ước · Tổ trưởng · Chương trình · số tiền chính (dư nợ / quá hạn / khoanh) · cột mốc (ngày GD gần nhất / ngày chuyển QH / ngày hết hạn khoanh) · Trạng thái làm việc · Ghi chú (để trống ghi tay). Kèm nút **Xuất Excel** cùng bảng (tiện chỉnh, gửi). | ✅ **Đã làm 3.67** (anh bổ sung: kèm **tổng hợp theo xã, điểm GD** cả 3 danh sách). Chi tiết gom Xã › Điểm › Ấp (tổ xếp trong ấp, cột Tổ trưởng), cột mốc kèm số tháng/ngày. ✅ Có — kèm **Xuất Excel** cùng bảng |
| AI | **🧾 Phiếu thông tin món vay** — kiểu "sơ yếu lý lịch" món nợ xấu, tóm tắt nhưng đầy đủ nhất (anh nêu 03/10/2026) | Nút **🧾 In phiếu** trên thẻ món (Theo dõi nợ). **1–2 trang A4 dọc**, in thẳng hoặc ra **Word (.docx)** để sửa. Nội dung: **Tiêu đề** "PHIẾU THÔNG TIN MÓN VAY" · ngày lập · kỳ số liệu. **I. Khách hàng:** họ tên, mã KH, địa chỉ (ấp, xã), tổ + tổ trưởng, Hội đoàn thể, SĐT, vị trí nhà (tọa độ + ghi chú đường đi). **II. Món vay:** số khế ước, chương trình, ngày giải ngân, ngày đến hạn, tổng dư nợ / quá hạn / khoanh, lãi tồn, ngày giao dịch gần nhất; **tình trạng ở 3 danh sách** (đang có / đã ra, từ tháng nào, phát sinh lại mấy lần; số tháng không GD · số ngày quá hạn · ngày hết hạn khoanh + nguyên nhân khoanh); bảng **số dư qua các tháng**. **III. Hồ sơ hộ vay:** 7 mục tóm tắt (người vay & hộ, thừa kế / người trả thay, thực trạng, tài sản, sử dụng vốn, nguyên nhân, phương án) kèm ngày cập nhật. **IV. Quá trình làm việc:** bảng các lần (ngày, hình thức, nội dung chính, cam kết, đã thu, trạng thái) + **tổng đã thu**. **V. Tài liệu đã có:** danh sách hồ sơ gốc, biên bản đã ký, ảnh. **VI. Món khác cùng hộ** (nếu có). Cuối phiếu: **Nhận xét / đề xuất** (từ Phương án, để trống thì chừa dòng ghi tay) + ô ký **Người lập**. Mục nào chưa có thông tin thì in "chưa có" để biết còn thiếu gì. *Đề xuất thêm:* ở danh sách (AH) có nút **In phiếu cả nhánh** (vd cả tổ) — in liền nhiều phiếu khi cần đi làm việc một lượt. **Bổ sung (tư vấn theo cách các hệ thống thu hồi nợ hiện đại, anh ok):** (1) **Trang đầu tóm tắt đọc 30 giây** đặt trước I–VI: khung số chính (dư nợ · quá hạn/khoanh · lãi tồn), nhãn tình trạng (vd QUÁ HẠN 26 tháng · Thất hứa 2/3 lần · Hồ sơ đủ 5/8), khả năng thu + hướng xử lý, **▶ Việc tiếp theo** (việc/cam kết sắp tới gần nhất). (2) **Dòng thời gian** món vay: vay → quá hạn/khoanh (theo kỳ số liệu) → các lần làm việc → cam kết → đã thu, xếp theo ngày; chỉ dựng từ dữ liệu đã có. (3) **Cam kết giữ/thất hứa:** mỗi cam kết ở phần Làm việc có nút đánh dấu ✓ giữ đúng / ✗ thất hứa (mặc định: chờ); đếm "thất hứa x/y lần" hiện trên thẻ món và phiếu. (4) **2 ô chọn mới trong hồ sơ hộ:** *Khả năng thu hồi* (Có khả năng / Khó / Không còn khả năng / chưa đánh giá) và *Hướng xử lý* (Đôn đốc thu · Điều chỉnh kỳ hạn · Gia hạn nợ · Lập hồ sơ khoanh/xóa theo cơ chế xử lý nợ bị rủi ro · Nhờ chính quyền, đoàn thể can thiệp · Khác), ghi lịch sử như 7 mục. **Để sau:** danh mục hồ sơ ✓/✗ (% đầy đủ) — chờ anh gửi danh mục giấy tờ chuẩn (nhất là bộ hồ sơ khoanh/xóa), em không tự đặt; tạm thời nhãn "Hồ sơ đủ" chưa hiện. | ✅ **Đã làm 3.66.** Hướng xử lý dùng lại mục *Phương án đề xuất* có sẵn (không thêm ô trùng); In phiếu cả nhánh đặt ở thanh Theo dõi nợ (in các món đang hiện). ✅ Có — In phiếu cả nhánh: **có**; gồm trang đầu tóm tắt, dòng thời gian, cam kết giữ/thất hứa, 2 ô khả năng thu + hướng xử lý. Danh mục hồ sơ ✓/✗: chờ căn cứ |

## 3. Việc cần kiểm trên máy thật

Đã chạy thử bằng Chromium giả lập. Các phần sau **chưa thử được** trong môi trường giả lập:
- **Google Picker (mục 10):** cần API key thật — cách tạo và cách dùng xem mục 5. Với quyền `drive.file`, chưa chắc chọn **thư mục** thì app có đọc được file bên trong không. Nếu không đọc được, app đã báo và hướng dẫn chọn trực tiếp file.
- **Mở biểu mẫu bằng Google Docs** (`docs.google.com/document/d/<id>/edit?rtpof=true`) với file `.docx` trên Drive của anh.
- **Chép đường dẫn ổ G:** tên ổ đĩa đúng theo máy (Cài đặt › Google Drive › Thư mục Drive trên máy).
- **Cây địa bàn trên iPhone thật:** trên giả lập đo dưới 10 ms mỗi lần bấm.
- **Tab Scan 3.35 trên điện thoại thật:** tốc độ xử lý ảnh (giả lập 0,3–0,5 giây/ảnh), kéo góc bằng ngón tay, in thật xem thẻ rộng khoảng 88 mm, khe cắt đều 14 mm (nhớ chọn "Kích thước thật / 100%").

## 4. Cách kiểm thử đã dùng cho 3.31

- 3 phép kiểm mục 0.5 (bản quét mọi lời gọi hàm).
- Chromium không giao diện, chạy cả khổ máy tính và iPhone 13, trên máy trắng và máy có dữ liệu cũ (dữ liệu dạng 3.29):
  - Đi đủ 6 tab và 12 trang Cài đặt.
  - Thêm file vào từng tab: PDF văn bản thật, Excel tab Tháng, biểu mẫu, ảnh ghi chú, scan 2 mặt.
  - Xuất và nạp lại dự phòng.
  - Tái hiện lại từng lỗi đã sửa để xác nhận đã hết.
- Thư viện pdf.js 3.11.174, pdf-lib 1.17.1, SheetJS 0.18.5 lấy qua npm cùng phiên bản với CDN, định tuyến thay cdnjs khi chạy thử.
- Các kịch bản thử hiện nằm ngoài repo (cần Playwright). Nếu anh đồng ý, có thể đưa vào thư mục `tests/`; việc này không ảnh hưởng app.

## 5. Google Picker — quét kho Drive cũ (giải thích cho anh Nhân)

**Vì sao cần Picker:** app xin quyền hẹp `drive.file`, tức là **chỉ thấy file do chính app tạo ra hoặc file anh tự tay chọn cho app**. Kho cũ anh chép bằng tay vào ổ G thì app không nhìn thấy. Picker là cửa sổ chọn file của chính Google: anh chọn file nào, Google cấp cho app quyền **với đúng file đó**, không cấp gì thêm.

**Vì sao không xin quyền đọc toàn bộ Drive:** quyền đó (`drive.readonly`/`drive`) bị Google xếp loại nhạy cảm, phải qua Google thẩm định app mới dùng được cho người ngoài dự án, và mở cho app đọc mọi thứ trong Drive. Picker an toàn hơn và không cần thẩm định.

**Cần chuẩn bị một lần (anh tự làm trong Google Cloud, cùng dự án với Client ID đang dùng):**
1. APIs & Services › Library › bật **Google Picker API**.
2. APIs & Services › Credentials › Create credentials › **API key**.
3. Giới hạn key: Application restrictions = Websites, chỉ cho `https://nhannt3-gif.github.io/*`; API restrictions = chỉ Google Picker API.
4. Dán key vào app: Cài đặt › Google Drive › ô "API key của Google Picker". Key chỉ lưu trong máy, không đồng bộ lên Drive.

**Cách dùng:** Cài đặt › Google Drive › **Chọn thư mục / file cũ trên Drive…** → cửa sổ Google hiện ra → chọn → app tải từng file về đọc (số hiệu, ngày, trích yếu, loại báo cáo) → đưa cả xấp vào **khay chờ** → anh xem tên đề xuất, sửa nếu cần, bấm **Duyệt** → lúc đó app mới đổi tên và dời file vào đúng thư mục trong Tủ hồ sơ. Bấm "Bỏ" thì file gốc không bị đụng tới.

**Giới hạn cần biết:**
- **Chọn thư mục:** theo tài liệu Google, quyền `drive.file` cấp cho mục được chọn; với thư mục, **chưa chắc** app đọc được các file bên trong. Nếu không đọc được, app báo và anh chọn thẳng các file (giữ Ctrl hoặc Shift để chọn nhiều, có thể chọn cả trăm file một lần). Việc này phải thử trên Drive thật mới chắc.
- **File Google Docs/Sheets gốc** (không phải .docx/.xlsx) chưa đọc được → app bỏ qua và báo số lượng.
- **File trùng nội dung** với file đã có trong tủ → app bỏ qua và báo số lượng.
- Mỗi file phải tải về máy để đọc (tốn mạng như mở file). Đọc xong app chỉ giữ bản sao để xem nhanh.
