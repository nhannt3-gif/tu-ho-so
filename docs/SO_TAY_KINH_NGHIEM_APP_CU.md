# SỔ TAY KINH NGHIỆM LÀM APP CŨ → tối ưu cho app mới

> Mục đích: gom **bẫy/lỗi đã gặp + lối mòn code cũ cần bỏ + cái app cũ làm tốt (giữ) + cái app mới làm hay hơn**, để dựng app mới **không lặp lỗi cũ**. Tư liệu lấy thật từ `js/` + `docs/nhat_ky/APP.md` (không bịa).
> Cách dùng: anh nêu từng mục → em **phản biện + đề xuất cách hay hơn** → chốt → ghi vào kế hoạch.
> **Phân vai (anh 29/12):** anh **nêu yêu cầu/định hướng**; em **lo kỹ thuật & tự quyết chi tiết** (cách lưu, khóa, cơ chế, cấu trúc code) — **không bắt anh xác nhận từng chi tiết kỹ thuật**. Em **chỉ hỏi khi là quyết định NGHIỆP VỤ / ảnh hưởng CÁCH DÙNG / rủi ro mất dữ liệu**. Mọi quyết định đều ghi vào docs để không mất mạch.

---

## A. BẪY / LỖI ĐÃ GẶP (ghi để KHÔNG lặp)

| # | App cũ bị gì | Vì sao rối | App mới làm gì |
|---|---|---|---|
| A1 | **Đồng bộ Drive phân mảnh → mất dữ liệu** | Sổ chính qua DBN chỉ 4, còn ~20 file **tự đồng bộ riêng** mỗi đường một kiểu | **1 cơ chế đồng bộ duy nhất** (ghi thêm/tombstone/khóa mềm/giữ cả hai) cho mọi thứ |
| A2 | **CCCD mất thông tin, phải khai lại** | **Danh sách (thông tin) lưu TÁCH RỜI ảnh** (ảnh ở IndexedDB, danh sách ở localStorage); danh sách hỏng → còn ảnh mất thông tin | **Lưu ATOMIC** (thông tin + ảnh cùng 1 bản ghi/ngăn) + đồng bộ Drive |
| A3 | **CCCD trùng lắp** (lưu thêm bản "(2)") | Không khóa định danh từ đầu, vá "mã đã có → gắn ảnh" về sau | **Khóa = số CCCD (và mã KH)**; trùng → gộp bản cũ, không tạo mới; báo trùng trước khi lưu |
| A4 | **localStorage đầy → phải chuyển IndexedDB giữa chừng** | Khởi đầu dùng localStorage (nhỏ), lớn lên mới đổi | **Dùng IndexedDB ngay từ đầu** (chia ngăn) |
| A5 | **Phình to không nền** (rối nhất) | Khởi đầu chỉ app văn bản/ghi chú rồi phát triển quá nhanh | **Làm nền (lưu/đồng bộ) CHẮC trước**, phân hệ cắm vào sau |
| A6 | **Ghép nhiều file số liệu dễ sai cột** | Mẫu 31 + BC0437/0438 + 105 + Dư nợ chi tiết, mỗi file khác cột; dấu phân biệt tinh vi (Mức vay/Ngày vay) | **1 nguồn V3** đầy đủ như Oracle → bỏ ghép nhiều file |
| A7 | **Cột lưới gắn cứng CSS `nth-child`** | Ẩn/hiện cột theo vị trí → đổi thứ tự cột phải sửa CSS | Cột khai báo bằng **dữ liệu** (khóa cột), không theo vị trí CSS |
| A8 | **Quyền Drive `drive.file` hẹp** | App chỉ thấy thư mục con nó tạo trong "Tủ hồ sơ" | Giữ mô hình thư mục con app tạo; **app mới dùng thư mục Drive RIÊNG** |

## B. LỐI MÒN CODE CŨ CẦN BỎ
- **ES5 + global namespace 1 khối** (161 file nối nhau) → app mới **ES module, class, async**, mỗi gói 1 không gian tên.
- **Nhiều đường đồng bộ** → **1 lớp đồng bộ** duy nhất.
- **Lưu danh sách rời file/ảnh** → **lưu atomic**.
- **Ẩn/hiện cột theo CSS vị trí** → cấu hình cột theo dữ liệu.
- **Số liệu tính rải theo món, lẫn với sổ cái** → **GL làm chuẩn**, món để đối chiếu; ghi rõ "theo món" / "theo sổ cái".

## C. CÁI APP CŨ LÀM TỐT — GIỮ LÀM ĐÁP ÁN
- **Bộ cột lưới chuẩn** (CBTD quen) — giữ nguyên.
- **Scan CCCD:** jsQR quét QR + đọc MRZ + Tesseract OCR dự phòng + báo trùng CCCD + bản điện thoại.
- **Khôi phục ảnh mồ côi** (khi mất danh sách) — ý tưởng cứu dữ liệu hay; app mới lưu atomic nên ít cần, vẫn giữ làm lưới an toàn.
- **Ma trận PDF/KQGD**, **khuôn in** các mẫu, **tìm bỏ dấu** (NFD), **nhắc hạn văn bản**.
- **Import dữ liệu đã nhập** (văn bản/ghi chú) — giữ công sức.

## D. CÁI APP MỚI LÀM HAY HƠN (kỹ thuật — anh hỏi 29/12)

| Mảng | App cũ | App mới (hay hơn) |
|---|---|---|
| 1. Kiến trúc code | ES5, 161 file global 1 khối → sửa 1 chỗ vỡ chỗ khác | ES module/class/async, mỗi tính năng 1 không gian tên, module cắm–rút độc lập + đăng ký động → sửa không lan. Vẫn không build/không npm |
| 2. Nguồn dữ liệu | Ghép nhiều file (Mẫu 31+BC+105+dư nợ CT), dễ sai cột | 1 nguồn V3 (đầy đủ như Oracle) → bỏ ghép; số liệu chuẩn từ GL |
| 3. Lưu trữ | localStorage nhỏ → đổi IndexedDB giữa chừng; danh sách tách ảnh → mất/mồ côi | IndexedDB từ đầu, lưu ATOMIC; chống trùng theo số CCCD; nhiều mốc + tự dọn |
| 4. Đồng bộ | ~20 đường tự đồng bộ → phân mảnh → mất dữ liệu | 1 cơ chế duy nhất (ghi thêm/tombstone/khóa mềm/giữ cả hai), rời ổ cắm, thư mục Drive riêng |
| 5. Giao diện/UI | 1162 nút tự style, class chồng chéo, nút giãn tràn, cột nth-child cứng | Component nút + biến CSS + data-lenh; bố cục có cấu trúc, responsive 3 cỡ màn; cột theo dữ liệu |
| 6. Mẫu biểu/in/xuất | Word hsoDocx hay vỡ; mỗi định dạng 1 đường dễ lệch | 1 khuôn → xem/in/PDF; mẫu tham số hóa dùng chung; PDF print-to-PDF; Word chọn lọc |
| 7. Scan | Scan CCCD riêng, báo trùng vá sau | Scan chung 1 engine (CCCD là 1 chế độ), chống trùng từ gốc |
| 8. Nền tảng chạy | Web, chưa tối ưu điện thoại đồng đều | PWA — 1 bộ code máy bàn+iPhone+Android, offline, thêm vào màn hình chính |
| 9. Mở rộng | Phình to không nền → rối (gốc) | Nền chắc trước + kho PDF tổng quát (thêm loại không cần code) + module cắm–rút |

**Tóm:** app cũ mạnh **tính năng** nhưng **nền yếu** → càng lớn càng rối; app mới **giữ tính năng làm đáp án** trên **nền chắc** (1 nguồn V3, lưu atomic, 1 đồng bộ, module độc lập, UI/mẫu dùng chung) → gọn, bền, dễ mở rộng, không phá cái cũ.

## E. MỤC ANH BỔ SUNG (anh nói từng cái → em phản biện + đề xuất)

### E1. Nền "Xem trước – In – Xuất" (PDF/Word/XLS) + tiến/lùi + sơ đồ bước — ✅ CHỐT 29/12
- **App cũ:** khuôn in HTML; Word `hsoDocx` (đọc khuôn) **hay vỡ layout** (ô trống cao theo cỡ chữ, mẫu flex phải dựng bản Word riêng) — Word là chỗ rối nhất; Excel SheetJS.
- **Chốt hướng app mới (hay hơn + gọn):**
  1. **1 KHUÔN → NHIỀU ĐẦU RA:** mỗi biểu định nghĩa 1 lần (dữ liệu + bố cục) → **xem trước = in = PDF** từ cùng khuôn (không mỗi định dạng một đường như app cũ).
  2. **Xuất PDF = In → Lưu PDF trình duyệt** (print-to-PDF), khớp y hệt A4 (cùng CSS `@page`), **không lib PDF nặng**; lib chỉ khi cần xuất tự động không qua hộp in.
  3. **Word: có chọn lọc** — biểu nào thật cần (sửa tay/nộp) dùng **khuôn Word riêng** (điền dữ liệu vào template), **không** ép HTML→Word mọi biểu (tránh bẫy `hsoDocx`).
  4. **Excel: SheetJS** cho bảng/danh sách.
  5. **Thanh bước (stepper) + nút tiến/lùi = 1 COMPONENT CHUNG:** luôn hiện đang ở bước nào, nhảy về bước đã qua; mọi quy trình nhiều bước gắn vào.
  6. **iPhone:** print-to-PDF chạy tốt; Word/Excel mở bằng app ngoài → **PDF là đầu ra chính trên điện thoại**.
  → Là **chức năng nền dùng chung** (bổ sung mục C9 danh mục nền).

### E2. Hệ nút — ✅ CHỐT 29/12 (kế thừa `data-lenh` app cũ + làm sạch)
- **App cũ:** 1162 `<button>`; **đã chuyển sang `data-lenh`** (1550 nút) + **ủy nhiệm trung tâm** (`closest('[data-lenh]')` → bảng lệnh) — **pattern TỐT**; còn **162 onclick inline sót** (chỗ cần preventDefault/stopPropagation); class nút chồng chéo (`.nut-cd/.nut-rac/.nut-them/.nut-chinh/.nut-phu…`), biến CSS chớm (`--nut-cao/--nut-bo`) chưa nhất quán.
- **Chốt app mới:**
  1. **KẾ THỪA `data-lenh` + ủy nhiệm trung tâm** (1 listener gốc → `closest('[data-lenh]')` → bảng lệnh). Thêm/sửa nút = khai `data-lenh` + đăng ký 1 hàm; không gắn sự kiện rải rác.
  2. **Bỏ nốt 162 onclick inline** → đưa hết về `data-lenh` (1 đường duy nhất).
  3. **Component nút + biến CSS gốc** (`:root`), **~5 vai trò** (chính/phụ/nguy/ghost/nhỏ) — bỏ class chồng chéo; đổi 1 chỗ áp toàn app.
  4. **Cỡ chạm ≥44px** (PWA); vị trí nút chính nhất quán; icon/disabled/đang-chạy/aria trong component.
  → Nền khung UI dùng chung (mục C11): **nhất quán KIỂU DÁNG (component+biến CSS) + nhất quán CÁCH BẤM (`data-lenh`)**.

### E3. Bố cục / responsive — ✅ CHỐT 29/12
- **Bệnh cần tránh:** nút/field `width:100%` vô tội vạ → màn rộng giãn tràn, xấu; không cấu trúc chung → laptop khác độ phân giải là vỡ.
- **Chốt app mới:**
  1. Vùng nội dung/form có **`max-width`** canh giữa (không giãn tràn); nút theo nội dung ở desktop.
  2. **Bố cục form bằng CSS grid** (label + field thẳng hàng) — cố định cấu trúc như biểu mẫu.
  3. **Nút full-width CHỈ trên điện thoại**; laptop/máy bàn nút gọn, nhóm nút canh phải/cuối form.
  4. **3 breakpoint:** điện thoại ~390 · laptop ~1366 · máy bàn ~1920; dùng **biến CSS + clamp()/rem** (tránh px cứng → laptop khác độ phân giải vẫn cân đối).
  5. **1 shell layout chung** (header + nội dung max-width + thanh hành động) → mọi màn 1 cấu trúc.
  6. **Phép thử:** chụp 3 cỡ màn đối chiếu.
  → Nền khung UI dùng chung (C11).

### E4. Quét file mồ côi — ✅ em CHỐT KỸ THUẬT 29/12
- **App cũ:** tìm ảnh `hs_*` không được tham chiếu → gom (thẻ/tài liệu; ảnh lẻ **đoán theo giờ ≤15 phút**); kéo chỉ mục Drive lấy lại thông tin; mã đã có → gắn bản cũ; còn lại tạo bản "chưa khai".
- **V2:** lưu **atomic** → hầu như không sinh mồ côi; **vẫn giữ quét mồ côi làm lưới an toàn**. Làm chính xác hơn: **khóa blob tự mô tả** (mã bản + mặt trước/sau/trang n + số CCCD) → khỏi đoán theo giờ; **phục hồi cả thông tin** từ nhật ký sự kiện Drive (không để "chưa khai" trống); giữ 2 ý hay app cũ (kéo nhật ký Drive trước khi quét + gắn bản cũ chống trùng).

### E5. Chuyển dữ liệu app cũ → V2 — ✅ em CHỐT KỸ THUẬT 29/12
- **Điểm chặn:** app cũ dùng **`drive.file`** → V2 (app khác) **không đọc thẳng** được data cũ.
- **Cách: XUẤT từ app cũ → NẠP vào V2, từng mảng, COPY không xóa**, đối chiếu mỗi bước, app cũ chạy song song tới khi V2 ổn. Thứ tự: B1 Văn bản/KQGD → B2 Ghi chú → B3 CCCD (chuẩn hóa lại) → B4 khai tay/số liệu.
