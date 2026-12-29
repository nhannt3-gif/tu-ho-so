# KẾ HOẠCH APP MỚI — Tủ hồ sơ (dựng lại từ đầu)

> **Trạng thái:** đang BÀN & LẬP KẾ HOẠCH (29/12/2026). **Chưa viết code.** Chỉ làm khi anh Nhân duyệt từng mốc và nhắn "code".
> Nối tiếp `docs/KIEN_TRUC_3_LOP.md` (thiết kế 4 lớp anh đã chốt 10/10). Không chứa dữ liệu thật.
> Lý do dựng lại từ đầu (anh 29/12): thoát "lối mòn" của app cũ để tư duy không bị trói; lấy dữ liệu **đơn giản hơn** (1 file/ngày), không rối như app cũ.

---

## 1. Mục tiêu & phạm vi

**Mục tiêu:** một app **máy tính/web** mới, nền sạch, dữ liệu gọn, **thay dần app cũ** rồi bỏ hẳn khi đủ dùng.

**Tầm nhìn (anh 29/12):** app mới hướng tới một **"HTNV cá nhân" tối ưu theo nhu cầu** — học hỏi mô hình HTNV nhưng gọn, đúng việc của CBTD địa bàn. **Dùng nguồn V3** (mục 15). **App cũ giữ Mẫu 31, không đổi.**

**Trong phạm vi (sẽ làm):**
- Nạp **1 bộ data đầy đủ theo ngày** (câu lệnh lấy tối đa trường HTNV cho — kiểu Mẫu 31 mới mở rộng: điểm GD + TK 105 + Ngày xuất + ngày vay/lãi suất/mức vay/chương trình…) làm nguồn chính.
- **App không tích trữ lịch sử** (anh 29/12): lưu **1 bộ data đầy đủ theo ngày** (tất cả HTNV có thể cho) + **thư viện câu lệnh truy vấn (SQL)**. Cần cập nhật → chạy lệnh ở HTNV → xuất → nạp đè. Mẫu biểu/báo cáo/dashboard **tính khi cần**, không lưu sẵn.
- Tra cứu nhanh KH / tổ; báo cáo giao ban + biến động; in biểu mẫu / danh sách.
- Quản lý **thư viện lệnh truy vấn** (lưu nhiều câu, gọi lại khi cần).
- Đồng bộ nhiều máy **an toàn, không mất dữ liệu** (mục 5).

**Ngoài phạm vi (KHÔNG làm, anh chốt 29/12):**
- **Bản điện thoại cho app SỐ LIỆU** — tạm bỏ, không khả thi, tránh tốn công. App số liệu chỉ tối ưu máy tính (vẫn mở được trên web). *(Lưu ý: app Văn bản tách riêng thì CÓ cần điện thoại — xem mục 13.)*
- **Nghĩ lại luật nghiệp vụ.** Code viết mới hoàn toàn, nhưng **hành vi nghiệp vụ theo đúng app cũ** (qua đặc tả + đối chiếu, không chép code — mục 7).
- Máy chủ nội bộ: chưa làm, nhưng **chừa sẵn** (mục 5.6, Q9).

**Không mục tiêu rõ ràng:** không chạy đua tính năng; app cũ vẫn là "đáp án" cho tới khi app mới đạt.

---

## 2. Nguyên tắc nền (bất biến mọi mốc)

1. **Không phá app cũ.** App mới ở thư mục riêng (`app2/` — tên tạm), app `index.html` hiện tại chạy song song cho tới khi app mới đủ dùng. Không có ngày "tắt app cũ" đột ngột.
2. **CODE viết mới hoàn toàn** (anh 29/12: tối đa cái mới trong tư duy, thoát lối mòn) — **không chép code app cũ**. Nhưng **LOGIC NGHIỆP VỤ phải cho kết quả y như app cũ**: app cũ là **đặc tả hành vi (spec)**, không phải kho code để chép.
3. **App cũ là "đáp án".** Mỗi luật nghiệp vụ: rút đặc tả từ app cũ → viết lại sạch ở app mới → **đối chiếu test** cho ra **kết quả trùng app cũ** (gồm ca biên) trước khi tin.
4. **Nguồn sự thật = HTNV (hệ thống); app truy vấn khi cần, KHÔNG ôm hết** (anh 29/12). Số liệu luôn **truy vấn lại được** từ HTNV ⇒ app chỉ giữ như bộ nhớ tạm để xem/so biến động. **Ranh giới cứng:** app **không nối thẳng Oracle**, không dùng tài khoản/mật khẩu nhúng HTNV; chỉ **nạp file xuất từ console SQL (SELECT)**.
5. **Dữ liệu QUÝ GIÁ = thứ HTNV không có** (khai tay, ghi chú, văn bản, scan CCCD) → app phải tự giữ + đồng bộ kỹ (mục 5). Số liệu mất thì truy vấn lại; phần này mất là mất thật.
6. **Dữ liệu của anh là thiêng:** không xóa, mọi chuyển đổi đọc ngược được, dữ liệu cũ phải đọc được.
7. **Repo công khai:** không đưa dữ liệu thật vào repo / phép thử (dùng dữ liệu giả `tests/`).
8. Mỗi mốc: anh duyệt → "code" → phép thử + đối chiếu → "gộp". App luôn chạy.

---

## 3. Kiến trúc tổng thể (4 lớp — theo KIEN_TRUC_3_LOP, giản lược nhờ 1 file/ngày)

```
┌──────────────────────────────────────────────────────────────┐
│ LỚP 3 · KHỐI CHỨC NĂNG: Tra cứu KH/tổ · Giao ban · In biểu mẫu │
│   (chỉ gọi LỚP CHUNG + KHO; không gọi thẳng nhau)              │
├──────────────────────────────────────────────────────────────┤
│ LỚP CHUNG · cây địa bàn · chế độ xem (chip/bảng) · In/Excel/PDF │
├──────────────────────────────────────────────────────────────┤
│ LỚP 2 · KHO: dựng khách/món/tổ/cây TỪ 1 file ngày; phép tính    │
│   nghiệp vụ chung; dựng từ 1 bộ data đầy đủ theo ngày          │
├──────────────────────────────────────────────────────────────┤
│ LỚP 1 · LƯU + ĐỒNG BỘ: IndexedDB theo ngăn · "rời ổ cắm"        │
│   (Drive nay, máy chủ nội bộ sau) · nhật ký · sao lưu           │
└──────────────────────────────────────────────────────────────┘
```

**Luật phụ thuộc:** lớp trên chỉ gọi lớp dưới qua **1 cửa công khai** mỗi lp (`KHO1` lưu, `KHO` kho, `CHUAN` lớp chung). Khối Lớp 3 không gọi nhau, không đọc biến toàn cục của nhau. Mỗi khối: **tiền tố riêng** (hàm/CSS/khóa) + **phép thử riêng**.

---

## 4. Mô hình dữ liệu (đơn giản hơn app cũ)

### 4.1 Hai loại dữ liệu — tách bạch (cốt lõi của an toàn)

| Loại | Là gì | Tính chất | Đồng bộ |
|---|---|---|---|
| **A. File ngày (sự kiện)** | Mẫu 31 mới nạp mỗi ngày | **Bất biến** theo ngày (ảnh chụp) | Hợp nhất theo ngày, **không gộp bên trong** |
| **B. Khai tay / ghi chú** | Tên điểm/ấp/Hội khai tay, ghi chú, link scan CCCD, cài đặt | Nhỏ, sửa được | Nhật ký append-only, xóa bằng tombstone |

Nhờ tách vậy: **khối dữ liệu lớn (A) không bao giờ gộp → 0 rủi ro mất**; chỉ phần nhỏ (B) cần gộp.

### 4.2 Kho dựng từ 1 file ngày (Lớp 2)

Mỗi **kỳ = 1 ngày** (`2026-12-29`). Từ file ngày dựng các bảng (giữ tên trường như app cũ để bê phép tính):

| Bảng | Khóa | Trường chính |
|---|---|---|
| `khach` | maKH | ten, cccd?, maTo, stk105[], soDu105, nguon |
| `mon` | soKU (16 số) | maKH, ct, ngayVay, duNo, noLai(TH+QH), qh, khoanh, giaiNgan, trangThai |
| `to` | maTo | ten(tổ trưởng), maDiem, maAp, maXa, maHoi |
| `diem/ap/xa/hoi` | mã | tên, cấp trên |

- Lưu **nén cột** (như `slNen`/`slMoBang` app cũ — đã nhanh, bê sang).
- **Chỉ giữ 1 file ngày hiện hành** (không ôm lịch sử). Biến động cần 2 ngày → nạp **tạm 2 file** lúc so, xong không giữ (phương án A — **chờ anh chốt**, xem 4.4).
- **Nhận diện file + đọc theo tên cột** (không theo vị trí) — bê `SL_LOAI`/`slTimDau` app cũ (vừa sửa ở 3.697: dấu `lai suat` tách Mẫu 31 ↔ Dư nợ chi tiết).

### 4.3 Khai tay / ghi chú (B) — từng khóa

Mỗi bản ghi: `{khoa, giaTri, may, dongHo, lyDo?}`. Ví dụ khóa: `diemTen|<maDiem>`, `hoiXa|<maXa>`, `ghiChu|<id>`, `scan|<maKH>`. Sửa = ghi thêm sự kiện; xóa = tombstone.

### 4.4 App lưu 1 bộ data ĐẦY ĐỦ + thư viện lệnh (anh 29/12)

> Làm rõ (29/12): app lưu **bộ data đầy đủ theo ngày** làm bộ làm việc chính. **Cập nhật (anh 29/12): giữ NHIỀU MỐC** (cuối năm, cuối tháng trước, các ngày trong tháng), tự dọn cuối tháng — xem chi tiết cuối mục này; vẫn không tích trữ vô hạn.

App giữ 2 thứ về số liệu:
1. **1 bộ data ĐẦY ĐỦ theo ngày** — xuất từ câu lệnh **lấy tất cả trường/dữ liệu HTNV có thể cho** (không phải bản tối giản như Mẫu 31 hẹp; giàu như câu loan-detail: ngày vay, lãi suất, mức vay, chương trình, điểm GD, 105…), **gắn với 1 ngày (Ngày xuất)**. Đây là dữ liệu làm việc chính. Cập nhật theo ngày = chạy lại lệnh ở HTNV → xuất → **nạp đè** bằng bộ ngày mới.
2. **Thư viện câu lệnh truy vấn (SQL)** — câu lấy data đầy đủ + các câu phụ khi cần. Nhỏ, không phải dữ liệu KH → lưu lâu dài + đồng bộ.

- **Mẫu biểu / báo cáo / dashboard (nếu có): tính/đọc khi cần** từ bộ data đầy đủ, **không lưu sẵn kết quả** (anh 29/12) — cần là dựng ra, đúng tinh thần không tích trữ.
- **Lợi:** 1 bộ data là đủ dùng cho mọi tra cứu/giao ban/in/dashboard; luôn lấy lại/làm mới được từ HTNV; không phình như app cũ.
- **✅ CHỈNH mô hình lưu (anh 29/12 — thay "chỉ 1 bộ/ngày"):** giữ **NHIỀU MỐC** số liệu, không chỉ 1 ngày:
  - **Cuối năm trước** (bộ 31/12) · **cuối tháng trước** · **các ngày trong tháng anh thực nạp** (không bắt buộc mọi ngày).
  - **Tự dọn cuối tháng:** sang tháng mới → **giữ bộ cuối tháng làm mốc, bỏ các ngày lẻ**; cuối năm giữ bộ 31/12.
  - → Biến động (cách A) có sẵn 2 mốc cuối tháng/năm, khỏi nạp tạm.
- **An toàn dung lượng (3 chốt bắt buộc):** ① xin **lưu bền** `navigator.storage.persist` (trình duyệt không tự xóa); ② **đo quota mỗi lần nạp + cảnh báo khi gần đầy** (vd >80%); ③ **chỉ nạp vào RAM bộ đang xem + bộ so sánh** (giữ nhiều ở đĩa, không ngốn RAM). Nén bộ cũ: để dành, chưa làm.
- **Ước lượng:** ~20–40 MB/bộ (từ ~25.859 món) → ~0,5–1,3 GB cho ~25–33 bộ; máy bàn đủ. **Đo chính xác sau khi có 1 file V3.**

---

## 5. Lớp đồng bộ (trọng tâm — anh yêu cầu làm rõ: CHỊU ĐƯỢC 2 MÁY CÙNG LÚC)

> Điểm đau app cũ: đồng bộ **phân mảnh nhiều đường** + **suy "xóa" từ "thiếu"** → 1 máy mất dữ liệu đẩy lệnh xóa lan ra mọi máy (vụ 09/10 mất khai Hội, 23/12 mất sạch tab Văn bản). App cũ vá bằng **ngưỡng đoán** (>20 & quá nửa) — không chắc.

### 5.0 Bối cảnh dùng thực tế (anh 29/12)

- **Máy bàn cơ quan = máy chính NẠP dữ liệu**; **laptop phụ**; **máy nhà đôi khi** mở thêm.
- Hệ quả thiết kế: **file ngày (dữ liệu nặng) gần như chỉ 1 nơi ghi** (máy bàn) → các máy khác chủ yếu **nhận/xem** → tranh chấp dữ liệu nặng **hầu như không xảy ra**.
- Tranh chấp 2 máy cùng lúc (nếu có) chủ yếu rơi vào **khai tay / ghi chú nhỏ (loại B)** — đã xử an toàn ở 5.3. Vẫn thiết kế chịu được cả khi anh lỡ nạp ở 2 máy (giữ bản Ngày xuất mới hơn).

### 5.1 Nguyên tắc chống mất theo cấu trúc (không bằng ngưỡng đoán)

1. **1 cơ chế duy nhất** cho mọi dữ liệu (không còn 3–4 đường riêng).
2. **Mỗi máy 1 nhật ký riêng, chỉ ghi thêm**, không sửa nhật ký máy khác → không đè chéo.
3. **Đồng hồ logic lai** (giờ thực + bộ đếm máy + mã máy) để xếp thứ tự ổn định dù lệch giờ; hòa thì phá hòa theo mã máy (tất định). **Không dựa createdTime của Drive** (điểm yếu app cũ: Drive đổi thứ tự).
4. **Chỉ xóa bằng tombstone từ hành động xóa thật của anh** (mang máy + thời điểm + lý do). **Không bao giờ suy xóa từ "máy này thiếu".**
5. **Sao lưu phiên bản trước khi áp** (rẻ vì phần B nhỏ) → luôn lấy lại được.

### 5.2 Đẩy / kéo (giống app cũ nhưng sạch)

- **Đẩy:** ghi 1 file thay đổi nhỏ của riêng mình `td_<may>_<dongHo>.json` chứa các sự kiện kể từ lần đẩy trước.
- **Kéo:** lấy các file thay đổi của máy khác mới hơn mốc → **phát lại (replay)** theo đồng hồ logic → áp vào kho.
- Idempotent: áp lại cùng sự kiện không đổi kết quả.

### 5.3 Bảng xử lý tranh chấp 2 máy cùng lúc

| Tình huống | Cách xử lý | Mất? |
|---|---|---|
| File ngày cùng ngày, 2 máy nạp khác nhau | Giữ bản **"Ngày xuất" mới hơn**; bản kia vào lịch sử | Không |
| Khai/ghi chú **khác khóa** | Áp cả hai | Không |
| **Cùng khóa**, 2 máy sửa khác | **Giữ cả hai** + hiện ⚠ "2 máy sửa khác nhau" để anh chọn | Không (chờ anh) |
| Một máy sửa, máy kia xóa (cùng khóa) | Tombstone thắng chỉ khi **mới hơn** lần sửa; cũ hơn → bản sửa sống lại | Không |
| Một máy **mất dữ liệu** rồi nối mạng | Máy đó không có tombstone → chỉ kéo về dựng lại, **không đẩy xóa** → tự lành | Không |

→ Trường hợp xấu nhất chỉ là ô ⚠ chờ anh chọn; **không mất gì ở mọi ca**.

### 5.4 Phép thử giả lập nhiều máy (cổng bắt buộc — app cũ thiếu)

Giả lập A/B (và C) trên 1 trang: A sửa offline khóa X, B sửa offline khóa X khác → nối lại ⇒ ⚠ chờ chọn, không mất. Các ca: khác khóa (gộp), xóa-vs-sửa, 1 máy mất sạch → nối lại tự dựng, áp lại trùng (idempotent), lệch đồng hồ.

### 5.5 Giao diện tranh chấp

Mục ⚠ "2 máy sửa khác nhau" liệt kê từng khóa trùng: giá trị máy A / máy B / lúc nào / máy nào → anh bấm giữ A, giữ B, hoặc giữ cả (2 mục). Giữ lịch sử, không mất.

### 5.6 "Rời ổ cắm" (Q9)

Lớp đồng bộ tách khỏi nơi chứa: nay cắm **Google Drive**; sau cắm thêm **máy chủ nội bộ** (exe nhỏ trong mạng cơ quan, có mật khẩu/nhật ký/sao lưu) **mà không viết lại logic gộp**. Có công tắc tắt Drive (nếu quy định không cho để dữ liệu KH trên Drive cá nhân).

---

## 6. Công nghệ

- **✅ Công nghệ anh DUYỆT 29/12: web app, JavaScript hiện đại thuần** (ES module, class, async/await) — **không build, không npm**; mở thẳng trên GitHub Pages / file như app cũ. Thoát "lối mòn ES5" mà không phá luật cốt lõi (mở là chạy, không công cụ). Chạy máy cơ quan không cần cài; đóng gói **PWA** sau mà không đổi code.
- Thư viện: dùng danh mục anh đã duyệt — **SheetJS** đọc/ghi `.xlsx` (V3 xuất `.xlsx/.zip`; `cdn.sheetjs.com` trong mạng cho phép); in/PDF dùng thẳng trình duyệt.
- **Xuất mẫu biểu:** thay Crystal Reports bằng — in giấy (HTML + CSS `@media print`), PDF (In→Lưu PDF trình duyệt), Excel (SheetJS). Mỗi mẫu = 1 hàm dựng khi cần (không lưu sẵn).
- **✅ Mức mẫu biểu anh chốt lại 29/12: MỨC A "CHỈN CHU" — bảng nội bộ nhưng in A4 dùng được thực tế** (KHÔNG gò khớp khuôn chính thức cứng như B). Nghĩa: làm nhanh, không chờ mẫu trống chính thức; nhưng **đẹp – rõ – chuyên nghiệp**: tiêu đề biểu, đơn vị (PGD Gò Dầu), kỳ/ngày báo cáo, người lập, chỗ ký; cột gọn, dòng tổng, ngắt trang chuẩn. Số liệu tính từ V3 (không nhập tay).
- **✅ Cách làm mẫu biểu (anh 29/12): KHÔNG dựng trước, KHÔNG sa đà.** Mẫu biểu làm **theo yêu cầu — cần mẫu nào mới làm chuyên sâu, chuẩn mẫu đó.** **Đa số mẫu đã chuẩn ở APP CŨ → lấy khuôn app cũ làm đáp án** (tham khảo bố cục + đối chiếu), khỏi làm lại từ đầu. Ưu tiên hiện tại: **nền + tra cứu (M1)**, không phải mẫu biểu.
- **✅ Yêu cầu A4 (anh 29/12): MỌI mẫu đều xem trên màn + in đúng khổ A4.** CSS `@page{size:A4}` + canh lề; xem trước giống bản in (WYSIWYG); mẫu hẹp A4 dọc, bảng nhiều cột A4 ngang; ngắt trang gọn, lặp tiêu đề cột khi sang trang, đánh số trang; vẫn xuất Excel song song.
- Cấu trúc thư mục (tạm): `app2/index.html` + `app2/js/lop1-*`, `lop2-*`, `chung-*`, `khoi-*` + `app2/css/`.
- Phép thử: Playwright như app cũ; bộ `app2/tests/`.

---

## 7. Nghiệp vụ: viết lại sạch, hành vi trùng app cũ (KHÔNG chép code)

> Anh 29/12: **code mới hoàn toàn** để tối đa cái mới trong tư duy; **logic nghiệp vụ vẫn theo app cũ**. ⇒ app cũ là **đặc tả hành vi**, không phải kho code.

**Quy trình 3 bước cho mỗi luật** (không chép hàm cũ):
1. **Rút đặc tả** từ app cũ: mô tả hành vi + ca biên thành văn bản (`docs/LUAT_NGHIEP_VU.md` — lập dần khi mở từng khối). Đọc code cũ để HIỂU luật, không để chép.
2. **Viết lại sạch** ở app mới, đặt sau cửa `KHO`/`CHUAN`, tên/khung do app mới tự quyết.
3. **Đối chiếu test** với app cũ trên nhiều ca (gồm ca biên + file thật chạy máy): phải **trùng kết quả** mới tin.

Các luật cần rút đặc tả + viết lại:

| Nhóm | Luật app cũ (tham chiếu để HIỂU) | Dùng ở |
|---|---|---|
| Nhận diện + đọc file | `SL_LOAI`/`slTimDau` (dấu `lai suat` tách Mẫu 31↔Dư nợ chi tiết — 3.697), nén cột | Lớp 1/2 |
| Dựng tổ + điểm GD | `toNap`, `toKhach`, `toSoTo`, `toDiem31`, suy điểm GD | Lớp 2 |
| Phép tính | `tatNo`, `noLai`, `conDuNo` (còn lãi=còn nợ), `quaHan`, `khoanh`, `khd3Thang`, biến động tổ | Lớp 2 |
| Cây/ phạm vi | chọn phạm vi xã→điểm→hội→tổ, chuẩn hóa Hội | Lớp chung |
| In | khuôn bảng A4, Excel/Word | Lớp chung |

**Số tổ viên:** đặc tả phải khớp đúng cách app cũ đang tính (`toKhach`/`toSoTo` — anh chốt đang chính xác); viết lại rồi đối chiếu bằng số.

**Rủi ro & cách giảm (quan trọng):** viết lại dễ sai lệch tinh vi hơn là chép. Giảm bằng: (a) **rút đặc tả thành văn bản TRƯỚC khi code** từng luật; (b) **đối chiếu test rộng** (nhiều ca + ca biên + file thật local); (c) làm từng luật nhỏ, trùng app cũ mới sang luật kế.

---

## 8. Lộ trình mốc (mỗi mốc: duyệt → code → đối chiếu → gộp; app luôn chạy)

| Mốc | Nội dung | Tiêu chí ĐẠT | Phép thử |
|---|---|---|---|
| **M0 · Nền** | Khung app2; Lớp 1 (IndexedDB theo ngăn) + **lớp đồng bộ an toàn** (mục 5); nạp 1 bộ data đầy đủ theo ngày → KHO dựng khách/món/tổ/cây; thư viện lệnh | Nạp file thật → số khách/món/tổ/dư nợ **trùng app cũ**; giả lập 2 máy không mất | Đối chiếu app cũ + giả lập nhiều máy |
| **M1 · Tra cứu KH/tổ** | Tra khách, tổ TK&VV, dư nợ/lãi/105, cây xã→điểm→hội→tổ, chọn ngày | Kết quả tra cứu + số tổ viên **trùng app cũ** | Đối chiếu |
| **M2 · Giao ban + biến động** | Tổng hợp xã/điểm/CT/Hội; biến động = **ngày hiện tại so 2 mốc: cuối tháng trước + cuối năm trước** (anh 29/12). **Số liệu CHUẨN lấy từ sổ cái GL** (dư nợ/nguồn vốn/tiền mặt/tiền gửi), món chỉ để đối chiếu (anh 29/12) | Số tổng (từ GL) **trùng app cũ/HTNV**; biến động đúng | Đối chiếu nhiều ngày + đối chiếu GL vs món |
| **M3 · In biểu mẫu/danh sách** | Danh sách tổ, bảng in A4, biểu mẫu | In đúng, đủ dữ liệu | Ảnh chụp + đối chiếu |
| **M4 · KTGS + Kế hoạch** (anh nêu 29/12 — xem §18) | KTGS Hội (Mẫu 06/16/04, đột xuất, sau GN, khai báo Hội–xã) + Kế hoạch/Lịch năm 01/KH; **số liệu đọc thẳng từ mốc V3** (bỏ lớp ghép nhiều file); **thiết kế lại cách lưu KH kiểm tra + kết quả** (tầng B quý, đồng bộ) | Mẫu in đúng; số liệu mốc **trùng app cũ**; KH kiểm tra lưu/đồng bộ không mất | Đối chiếu app cũ + giả lập nhiều máy |
| (sau) Máy chủ nội bộ, dọn app cũ | Khi M0–M4 ổn + tin học đồng ý | | |

**Mô hình gợi ý:** Opus cho M0 (đụng lõi + đồng bộ); Sonnet cho việc lẻ khi khung đã ổn.

---

## 9. Chiến lược phép thử

- **Đối chiếu app cũ** (chính): cùng 1 file giả → app mới và app cũ cho cùng số (khách, món, dư nợ, số tổ viên, điểm GD…).
- **Giả lập nhiều máy** (đồng bộ): mục 5.4.
- **Hồi quy app2** riêng + `kiem.py` kiểu mới; không trộn với bộ test app cũ.
- Dữ liệu giả, không dữ liệu thật.

---

## 10. Rủi ro & cách giảm

| Rủi ro | Giảm |
|---|---|
| Viết lại code mới làm sai lệch luật nghiệp vụ | Rút đặc tả trước khi code + đối chiếu app cũ rộng (ca biên + file thật) làm "đáp án"; từng luật nhỏ, trùng mới sang luật kế |
| Mất dữ liệu khi đồng bộ | Mô hình mục 5 (không suy xóa, tombstone, sao lưu trước khi áp, phép thử nhiều máy) |
| App mới "nửa vời" kéo dài | Mỗi mốc chạy được + gộp được; app cũ vẫn chạy |
| File ngày đổi cấu trúc | Đọc theo tên cột + dấu vân tay cấu trúc, báo khi đổi |
| 2 app song song gây lẫn | Thư mục/khóa lưu riêng; không dùng chung kho tới khi chủ ý |

---

## 11. Đã chốt / còn mở

**Đã chốt (29/12):** **app mới dùng nguồn V3 (app cũ giữ Mẫu 31, không đổi); tầm nhìn: "HTNV cá nhân" tối ưu**; dựng lại từ đầu; **tách app cũ thành 2 app** (① Số liệu máy tính · ② Mini app = Văn bản+Ghi chú+scan, CÓ điện thoại — mục 13); app số liệu **bỏ bản điện thoại**; thay dần app cũ rồi bỏ; **app lưu 1 bộ data đầy đủ theo ngày + thư viện lệnh, không ôm lịch sử; mẫu biểu/báo cáo/dashboard tính khi cần, không lưu sẵn** (4.4); JS hiện đại không build; đồng bộ chịu 2 máy cùng lúc theo mục 5; **máy bàn cơ quan là máy chính nạp, laptop phụ, máy nhà đôi khi** (5.0); thứ tự v1 M0→M3; **code mới hoàn toàn, nghiệp vụ theo app cũ qua đặc tả + đối chiếu (không chép code)**; **nguồn sự thật = HTNV, truy vấn khi cần, không nối thẳng Oracle; số liệu truy vấn lại được (không quý), quý là khai tay/ghi chú/văn bản/scan**; phân 3 tầng dữ liệu (cục bộ/đồng bộ/số liệu — 13.1), ảnh CCCD để cục bộ.

**Đã rõ thêm (29/12, đọc HTNV + xác nhận V3):** dư nợ/nguồn vốn/tiền mặt/tiền gửi **lấy chuẩn từ sổ cái** (loại tài khoản) **chứ không cộng từ món vay**; **V3 đã có sẵn `GL_VBSP` (sổ cái) + `HSBT` (bút toán)** → app mới lấy số kế toán chuẩn thẳng từ V3. *(Cần kiểm khi có file: khối GL_VBSP có đủ tài khoản + dư cuối Nợ/Có để dựng cân đối.)* Mã sản phẩm tiết kiệm 105 / tổ trưởng 104. Biến động = dư nợ hiện tại − mốc đầu năm/đầu tháng, tách theo nguồn (cách A). Giao diện M1 theo **§17**.

**Đặc tả mốc đã duyệt:** **M1 — Tra cứu KH/tổ: `docs/DAC_TA_M1_TRA_CUU.md` (anh duyệt 29/12).** Chưa code (chờ anh nhắn "code"). Trước khi code nên: anh trả lời 4 câu hỏi mở §8 của đặc tả + em làm mockup giao diện M1 để anh duyệt.

**Chốt nguồn dữ liệu (anh 29/12): CHỈ DỰA V3.** App chỉ nạp **1 file V3/ngày** (anh chạy câu V3 trên console, xuất file). **Không tự viết câu lệnh rời.** Cần thêm trường → **chỉnh chính câu V3** (anh chạy lại 1 lần), không tạo lệnh phụ. "Thư viện lệnh" = chỉ giữ câu V3 + các phiên bản của nó. → App phải **parse chuẩn định dạng V3** (`rec_type|p1|p2|p3` theo vị trí) + có **từ điển vị trí trường theo phiên bản**; M1 lấy từ khối **HSTD + CASA**.

**Chốt nguồn data & Drive (anh 29/12 — làm rõ "offline"):** "offline" **chỉ nghĩa là KHÔNG nối Oracle live như HTNV** (lấy data từ **file V3**), KHÔNG phải "chạy không mạng". → **Drive: ưu tiên LUÔN kết nối, đồng bộ liên tục là mặc định.** Khi mạng rớt tạm (máy nhà / đi địa bàn) → vẫn **xem/ghi tạm được rồi đồng bộ lại** khi có mạng (không để "chết"), nhưng đây là ngoại lệ, không phải thiết kế chính. → Cách lưu: **IndexedDB (chia ngăn theo tầng) + nạp RAM có chỉ mục để tra tức thì**; **toàn bộ đồng bộ Drive** (§13.1). (App cũ đã phải chuyển localStorage→IndexedDB vì localStorage nhỏ — app mới dùng IndexedDB ngay từ đầu.)
**Chốt tranh chấp đồng bộ (anh 29/12):** **"1 nơi sửa" bằng khóa mềm qua Drive là CHÍNH** (Drive luôn nối nên tin cậy — máy đang sửa 1 mục thì máy khác chỉ xem; máy bàn cơ quan là nơi sửa chính). **Phao an toàn "giữ cả hai + ⚠"** chỉ dùng cho trường hợp hiếm cả 2 cùng rớt mạng sửa 1 mục → không bao giờ mất dữ liệu. CCCD lên Drive **không mã hóa** (như app cũ).

**Còn mở (bàn tiếp khi lập chi tiết mốc):**
- Tên app + tên thư mục (`app2/`?), số bản khởi đầu.
- Kiểm khối GL_VBSP trong V3 có đủ cột (tài khoản + dư cuối Nợ/Có) khi anh gửi lại file; V3 có đủ tên vợ/chồng, SĐT, số TK phụ cho tra cứu không.
- Khai tay nào thật sự cần (điểm/ấp/Hội/ghi chú/scan) — rà khi làm M0.
- Giao diện: sidebar như KIEN_TRUC mục 7.1? mockup trước khi code M1.
- Khi nào bắt đầu "dọn" app cũ.

---

## 12. Trạng thái bàn giao (để chat/AI khác tiếp ngay)

- Đang ở bước **BÀN & KẾ HOẠCH**, chưa code. File này là kế hoạch tổng thể.
- Nền đã có sẵn ở app cũ (3.697): nhận diện 1 file Mẫu 31 mới (dấu `lai suat`), đọc 105 + điểm GD từ chính file — chính là nguồn dữ liệu app mới.
- Bước kế: anh duyệt kế hoạch này → chốt các mục "còn mở" → lập **chi tiết mốc M0** (thiết kế cửa `KHO1`/đồng bộ) → anh nhắn "code".
- Luật chung: `AGENTS.md`, `CLAUDE.md`, `docs/QUY_CHUAN_KIEN_TRUC.md`, `docs/KIEN_TRUC_3_LOP.md`.

---

## 13. Hướng lớn: tách app cũ thành BỘ APP NHỎ ĐỘC LẬP (anh 29/12)

> Lý do: app cũ phát triển quá nhanh → rối. Thay vì 1 app to, tách thành nhiều **app nhỏ độc lập**, mỗi app lo 1 việc, dễ bảo trì, chia sẻ được.

**Hai app (anh gom gọn 29/12 — không tách 3):**

| App | Việc | Thiết bị | Ghi chú |
|---|---|---|---|
| **① Số liệu** (app này) | Nạp 1 file/ngày, tra cứu KH/tổ, giao ban, in | **Máy bàn cơ quan là chính** (bỏ điện thoại) | Kế hoạch mục 1–12; dữ liệu nặng |
| **② Mini app "đồng hành"** | **Scan CCCD + đọc Văn bản + Ghi chú** gộp 1 chỗ | **Máy + điện thoại** | Gộp Văn bản/Ghi chú/(có thể) Scan CCCD → **1 cơ chế lưu trữ & đồng bộ** |

Lý do gộp mini app: Văn bản/Ghi chú/Scan CCCD đều là việc hay dùng **ngoài bàn làm việc / trên điện thoại**; gộp 1 app ⇒ **tối ưu lưu trữ + đồng bộ** (1 kho, 1 cơ chế thay vì nhiều đường như app cũ).

**Nguyên tắc chung cho bộ app:**
- Mỗi app **độc lập** (thư mục / địa chỉ riêng, chạy riêng được), không kéo theo cả app cũ.
- Mini app **responsive, nhẹ** (chạy điện thoại tốt). **✅ PWA tối ưu iPhone (anh 29/12):** KHÔNG làm app native iPhone (tốn Mac/Xcode/phí Apple/duyệt store, phá nguyên tắc web) → làm **PWA** (web + "Thêm vào màn hình chính" + offline), 1 bộ code chạy cả máy bàn/iPhone/Android. ⚠ Hạn chế Safari: lưu trữ khắt khe hơn (không ôm nhiều PDF nặng trên iPhone — data quý vẫn an toàn nhờ đồng bộ Drive), thông báo nền hạn chế, camera QR cần HTTPS, OCR vẫn chỉ máy tính.
- Dùng lại **lớp đồng bộ an toàn** (mục 5) + lớp lưu "rời ổ cắm" (5.6) làm nền chung — viết 1 lần, mỗi app cắm vào.
- **✅ Chốt cách dựng mini app (anh 29/12):** **1 KHUNG CHUNG = thư viện nền dùng chung** (danh bạ khách nhẹ + điều hướng + lưu/đồng bộ); **3 phân hệ (Văn bản · Ghi chú · Scan CCCD) cắm vào, MỖI phân hệ chạy ĐỘC LẬP được** (entry riêng, mở một mình — xem §13.3). Dựng nền trước, mỗi phân hệ làm dần (không ôm cả 3 một lúc, không phải 1 màn hình ôm 3).
- **✅ SCAN CHUNG = chức năng nền (anh 29/12):** giống **CamScanner/Scannerlens** — scan **mọi giấy tờ** → cắt mép/chỉnh/nhiều trang gộp **1 PDF** → vào kho PDF. **Scan CCCD chỉ là 1 CHẾ ĐỘ chuyên gọi qua scan chung** (thêm đọc QR/MRZ + gán). 1 engine scan dùng chung cho Văn bản + CCCD; thêm loại scan sau = thêm chế độ.
- **✅ Chốt Scan CCCD (anh 29/12): ưu tiên QUÉT QR** trên CCCD gắn chip (lấy sẵn số CCCD/họ tên/ngày sinh/giới tính/địa chỉ/ngày cấp — nhẹ, chính xác, offline); **OCR ảnh chỉ DỰ PHÒNG và CHỈ chạy trên MÁY TÍNH** (Tesseract nặng, không chạy điện thoại). **Ảnh CCCD + dữ liệu đọc ra: ĐỒNG BỘ Drive như app cũ** (anh 29/12) — đề xuất **mã hóa trước khi lên Drive** (chờ anh chốt).
- **✅ Kế thừa app cũ (anh 29/12 — "scan app cũ tương đối ổn"):** app cũ đã có hệ scan khá đủ (`jsQR` quét QR + đọc **MRZ** mặt sau + **Tesseract** OCR dự phòng + `getUserMedia` camera + bản điện thoại + **báo trùng CCCD**). Mini app mới **lấy đặc tả này làm đáp án, viết lại sạch** theo nền mới (không chép code). Files tham khảo: `07-cccd`, `44-quet-cccd-form`, `99n-scan-cccd*`, `12b-scan-dien-thoai`, `70-bao-trung-cccd`.

### 13.1 Phân tầng dữ liệu — ✅ CHỈNH: TOÀN BỘ đồng bộ Drive như app cũ (anh 29/12)

> **Anh chốt 29/12:** "Toàn bộ phải đồng bộ lên Drive như app cũ." Kiểm app cũ: app cũ **đồng bộ hết** — Số liệu, Ma trận PDF (văn bản), Danh sách, Cài đặt, **và cả ảnh CCCD** (`… - Mặt trước.jpg / Mặt sau.jpg` lên Drive). → **BỎ hướng "tầng A/C không đồng bộ" trước đó.** Mọi tầng đều lên Drive; phân tầng giờ chỉ để **xử lý khác nhau về kích thước & nhạy cảm**, không phải để quyết có đồng bộ hay không.

| Tầng | Gồm gì | Đồng bộ Drive | Xử lý riêng |
|---|---|---|---|
| **A. Ảnh CCCD** (nhạy cảm) | Ảnh scan + dữ liệu đọc ra | **Có** (như app cũ) | ⚠ Đề xuất **mã hóa trước khi lên Drive** (an toàn hơn app cũ) — *chờ anh chốt* |
| **B. Quý, nhẹ** | Ghi chú, metadata văn bản, khai tay | **Có** | cơ chế an toàn mục 5 |
| **C. Số liệu ngày** (nhiều mốc) | Các bộ data V3 theo mốc | **Có** | ⚠ **Nén bản thô** cho nhẹ Drive (~GB) + theo dõi dung lượng — *em làm mặc định* |
| **D. Thư viện lệnh** | Câu V3 + phiên bản | **Có** | nhỏ |

- **Lợi:** máy nào mở cũng có đủ (số liệu + văn bản + CCCD + ghi chú), **không phải nạp lại** — đúng thói quen app cũ, tiện cho anh.
- **Đổi lại (cảnh báo):** Drive nặng hơn app cũ (V3 ~GB) → **nén số liệu** + theo dõi dung lượng; ảnh CCCD lên Drive cá nhân → **nên mã hóa**.
- Cơ chế đồng bộ: **1 đường duy nhất, an toàn** (mục 5: ghi thêm/tombstone/giữ cả hai), **rời ổ cắm** (Drive nay → máy chủ nội bộ sau).

### 13.2 Cầu nối mini app ↔ app lớn (anh 29/12)

Mini app **không cô lập hoàn toàn** — cần **đọc dữ liệu từ app lớn**, ví dụ khi **lưu CCCD** phải gắn đúng mã khách hàng (kịch bản Q11).

**Cầu nối = kho chung + "danh bạ khách nhẹ"** (không phải mini app gọi thẳng app lớn — vì khác máy, app lớn ở máy bàn):
- **App lớn xuất danh bạ khách nhẹ** (mã KH, tên, tổ, xã — KHÔNG kèm số liệu nặng) vào **kho chung đồng bộ** (tầng B).
- **Mini app đọc danh bạ nhẹ** để gợi ý/khớp khi lưu CCCD → kể cả trên điện thoại, offline vẫn gắn được.
- Lưu kết quả: **ảnh CCCD = đồng bộ Drive** (tầng A, nhạy cảm — đề xuất mã hóa) · **liên kết mã KH + metadata = đồng bộ** (tầng B) → app lớn đọc lại được.
- Một chiều đọc là chính (mini đọc danh bạ do app lớn phát); ghi lại chỉ là liên kết nhẹ → ít tranh chấp.

**Đã chốt thêm (anh 29/12):** danh bạ khách nhẹ = mã KH + tên + tổ + xã, **KHÔNG kèm CCCD** (gọn, danh bạ để khớp tên); **ảnh CCCD ĐỒNG BỘ Drive như app cũ** (xem §13.1 — đề xuất mã hóa).

**Còn mở (bàn sau):** thứ tự làm ① ②; danh bạ khách nhẹ cập nhật thế nào (mỗi lần app lớn nạp file ngày → phát lại danh bạ?); có chia sẻ mini app cho người khác không.

### 13.3 Văn bản & Ghi chú mini app — ĐÃ CHỐT (anh 29/12)

**Kế thừa app cũ (đáp án, viết lại sạch):**
- **Văn bản** (`04c-van-ban-thang`, `99i-ma-tran-pdf`, `99ia-kho-pdf`, `03-doc-pdf`): loại (công văn/quyết định/hướng dẫn) + số hiệu + trích yếu + ngày + **hạn xử lý & nhắc hạn** + file PDF; tổ chức theo tháng/loại; xem PDF ngay.
- **Ghi chú** (`04b2-hom-nay`, `04b5-dia-ban`, `04b7-quet`, `04b8-tat-ca`): gắn khách/tổ/địa bàn, "ghi chú hôm nay", ghi chú từ ảnh quét, xem tất cả.

**Quyết định:**
- **PDF văn bản: ĐỒNG BỘ lên Drive** (để xem trên điện thoại; văn bản không nhạy cảm như CCCD). ⚠ Lưu ý dung lượng → cần **nén / cho chọn văn bản nào cần lên** để không đầy Drive.
- **Điện thoại: XEM + THÊM/SỬA** (ghi chú nhanh lúc đi địa bàn; xem văn bản mọi nơi).
- **Nhập dữ liệu app cũ 1 lần**: làm đường import văn bản/ghi chú đã có từ app cũ sang mini app (giữ công sức đã nhập).
- Metadata văn bản + ghi chú = tầng B (đồng bộ); gắn khách/tổ qua **danh bạ khách nhẹ**.
- **✅ Văn bản CHẠY ĐỘC LẬP (anh 29/12):** phân hệ **Văn bản là app chạy riêng được** — mở & dùng một mình (nhất là trên điện thoại), **không cần app số liệu hay phân hệ Ghi chú/Scan**. "Khung chung" = **thư viện nền dùng chung** (lưu/đồng bộ/danh bạ), **KHÔNG phải 1 màn hình ôm cả 3**. → Mỗi phân hệ có entry riêng, chạy độc lập; dùng chung nền.
- **✅ ĐỢT ĐẦU CHỈ LÀM VĂN BẢN (anh 29/12):** mini app bản đầu **chuyên về Văn bản**, chuyên sâu cho tốt; Ghi chú/Scan CCCD làm sau. **⚠ Vẫn dựng trên NỀN chung (đồng bộ/lưu/danh bạ) ngay từ đầu** — để sau thêm phân hệ **không phải đập đi làm lại** (tránh lỗi gốc app cũ "làm nhỏ rồi phình không nền"). → Thứ tự mini app: **① Văn bản → ② Ghi chú → ③ Scan CCCD**.
- **✅ KHO PDF TỔNG QUÁT + CÂY ĐỊA BÀN (anh 29/12):** kho văn bản là **kho PDF tổng quát** — lưu **mọi loại PDF** (văn bản, KQGD, mẫu PDF khác về sau) chung 1 kho, phân biệt bằng **trường "loại"**; thêm loại mới = **thêm 1 giá trị, KHÔNG cần thêm code**. Mỗi PDF **gắn được vào CÂY ĐỊA BÀN** (xã/thôn → Hội → ĐGD → tổ → KH) để lọc/tổ chức; lúc lưu chọn **loại + vị trí trên cây**. ⚠ Cây địa bàn lấy từ **danh bạ khách nhẹ** (app lớn phát), **mặc định mốc MỚI NHẤT** → mini app cần sẵn cây nhẹ, chạy độc lập vẫn gắn được. **Gắn địa bàn là TÙY CHỌN** (công văn chung để trống, không ép gắn sai).

- **✅ SCAN CCCD — CÁCH LƯU, sửa điểm yếu app cũ (anh 29/12; em đọc `07-cccd`, `70-bao-trung-cccd`):**
  - **Gốc rễ 2 lỗi app cũ:** (a) *mất thông tin phải khai lại* — app cũ lưu **danh sách (thông tin khai) TÁCH RỜI ảnh** (ảnh ở IndexedDB `hs_<id>_...`, danh sách ở localStorage); danh sách hỏng → ảnh còn mà mất thông tin → phải "khôi phục ảnh mồ côi" thành bản *chưa khai* rồi khai lại. (b) *trùng lắp* — app cũ phải vá sau logic "mã đã có → gắn ảnh, đừng tạo bản trùng".
  - **App mới sửa tận gốc:** ① **Lưu ATOMIC** — mỗi CCCD = **1 bản ghi gồm {thông tin khai + ảnh} cùng 1 ngăn IndexedDB** + đồng bộ Drive (không để danh sách rời ảnh; mất máy vẫn còn). ② **Chống trùng bằng khóa = số CCCD (và mã KH)** — scan trùng số đã có → **gộp vào bản cũ** (bổ sung mặt thiếu/ảnh mới), không tạo bản mới; báo trùng trước khi lưu. ③ **Trạng thái rõ: "đã gán"** (có số CCCD + mã KH + địa bàn) **vs "chưa khai"** → lọc + nhắc hoàn thiện. ④ **Lưu kèm số CCCD + mã KH + tên;** **tổ trưởng / ấp / xã / điểm GD LẤY THEO CÂY ĐỊA BÀN** (từ mã KH tra cây), không khai tay → đỡ sai/thiếu.
  - Đáp án: `07-cccd`, `44-quet-cccd-form`, `99n-scan-cccd*`, `70-bao-trung-cccd` (viết lại sạch, không chép).
- **✅ KQGD = LOẠI VĂN BẢN ĐẶC BIỆT (anh 29/12):** PDF Kết quả giao dịch (KQGD, app cũ là "ma trận PDF") **KHÔNG làm phân hệ riêng** → lưu như **một loại văn bản đặc biệt** trong phân hệ Văn bản, thêm trường riêng (**điểm giao dịch, kỳ/ngày GD**). Lợi: 1 kho văn bản duy nhất, ít code, **đợt đầu làm Văn bản là có luôn KQGD**. **Xem dạng ma trận** (điểm × kỳ) = chế độ **lọc/hiển thị trên chính Văn bản** (loại = KQGD), không phải module riêng. → App lớn chỉ **tham chiếu** KQGD qua liên kết tổ/điểm nếu cần; **nơi lưu là mini app**.

---

## 14. Khảo sát app cũ: ngoài Mẫu 31 còn gì, đồng bộ được gì (29/12)

> Anh giao: đọc hết các loại dữ liệu app cũ, báo ngoài Mẫu 31 còn gộp/đồng bộ được gì; lưu ý chấm điểm tổ/hội. Nguồn: `SL_LOAI` (js/22-so-lieu.js, ~20 loại) + cơ chế đồng bộ (js/36b + ~20 file tự đồng bộ).

### 14.1 Lấy từ HTNV → GỘP vào 1 bộ data đầy đủ, KHÔNG cần đồng bộ (truy vấn lại được)
- Mẫu 31 (HSTD) · Dư nợ chi tiết (105 + điểm GD) · Nợ quá hạn · Nợ khoanh · KHĐ 3 tháng (mẫu 14) · Tổng dư nợ theo CT · Danh sách tổ TK&VV · phân kỳ NOXH.
- **Theo ngày / chuyên sâu (câu lệnh phụ trong thư viện):** **TK 105 theo ngày**, TK 104 (tổ trưởng), sao kê phân kỳ.
- **KTGS lấy máy:** BC0437 / BC0438 (tổ & ủy thác do HĐT quản lý).
- **Chấm điểm/xếp loại tổ:** **CLT02 (Mẫu 02/CLT)** hoặc **BC0437**, theo **THÁNG** — HTNV chấm sẵn (5 tiêu chí: GD 20 · thu gốc 15 · thu lãi 20 · tiền gửi · NQH 30), app chỉ đọc/ghép tổ (Hội + tên tổ trưởng). Quy tắc: **số liệu tổ theo ngày (Mẫu 31), chấm điểm theo tháng**. → **V3 KHÔNG có phần chấm điểm** → cần lệnh/báo cáo phụ (CLT02/BC0437) theo tháng, hoặc app **tự tính lại điểm theo công thức HTNV** từ V3 (vài tiêu chí như "tham gia GD" có thể V3 thiếu → đọc CLT02 / khai).
→ Câu lệnh "đầy đủ" lấy tối đa trường → phần lớn gộp **1 bộ** (cùng mức món/khách/tổ); loại theo ngày/kỳ/báo biểu khác = **câu lệnh phụ**.

### 14.2 HTNV KHÔNG có → PHẢI tự giữ + đồng bộ (phần "đồng bộ ngoài Mẫu 31")
| Dữ liệu | Nguồn | Ưu tiên đồng bộ |
|---|---|---|
| **Hồ sơ KTGS anh tạo tay** (biên bản kiểm tra, kết luận, nội dung họp, phiếu) | Anh tạo tay, nhiều trường | **Cao nhất** — dễ đụng 2 máy |
| Văn bản (số hiệu, trích yếu, file) | Anh nhập / tải | Cao (mini app) |
| Ghi chú / lịch việc | Anh nhập | Cao (mini app) |
| Scan CCCD | Anh chụp | Ảnh **cục bộ**, link đồng bộ |
| Khai tay (tên điểm GD, ấp/thôn, Hội, SĐT tổ trưởng) | Anh khai | Vừa |
| Thư viện lệnh truy vấn · Cài đặt | Anh lập | Vừa |

### 14.3 Hiện trạng đồng bộ app cũ (gốc gây mất — app mới phải gom về 1)
- Sổ chính qua DBN chỉ 4: `Số liệu · Ma trận PDF · Danh sách · Cài đặt`.
- Còn ~20 file **tự đồng bộ riêng** (scan, ghi chú, danh mục, ma trận tháng, kho PDF, khối…) → **phân mảnh** → mất dữ liệu.
- App mới: **1 cơ chế đồng bộ duy nhất** (mục 5) cho toàn bộ nhóm ②.

> **⭐ BÀI HỌC GỐC (anh 29/12):** app cũ rối nhất ở **đồng bộ Drive + quản lý dữ liệu**, vì **khởi đầu chỉ là app văn bản/ghi chú rồi phình to mà KHÔNG có nền** cho hai việc đó. → App mới **làm NỀN đồng bộ + quản lý dữ liệu CHẮC ngay từ M0**, trước khi thêm chức năng (không lặp "làm nhỏ rồi phình"). Đây là lý do cốt lõi của cả dự án dựng lại.
> **Thư mục Drive:** toàn bộ data app cũ nằm ở thư mục **"Tủ hồ sơ"** trên Drive. App mới dùng **thư mục Drive RIÊNG** (tách hẳn) để chạy song song **không ghi đè/làm hỏng** data app cũ. **✅ Tên app = "Tủ hồ sơ V2" (anh 29/12)** → thư mục Drive riêng **"Tủ hồ sơ V2"**; thư mục code `tuhoso-v2/` (hoặc `app2/`); số bản khởi đầu `0.1.0`. Gộp/chuyển sau khi dọn app cũ.

**Còn mở:** chấm điểm tổ/hội đồng bộ theo khóa nào (từng tổ/hội/kỳ); KTGS gộp vào mini app hay app lớn.

---

## 15. Nguồn dữ liệu đầy đủ: file TTBC V3 (export IMS theo ngày) — anh gửi 29/12

> Anh gửi câu lệnh `TTBC_SQL_Xuat_IMS_daily.txt`. Đây **chính là "1 bộ data đầy đủ theo ngày"** (mục 4.4) — thay thế cách nạp nhiều file (Mẫu 31 + Dư nợ chi tiết + …) ở §14.1.

**Cách lấy (đúng ranh giới đã chốt):** Web TTBC \ Tiện ích \ Báo cáo giám sát từ xa \ **Sao kê chi tiết** → chạy câu V3 → xuất `.xlsx/.zip` theo **Mã PGD + Ngày báo cáo**. Chạy ở công cụ web chính thức, SELECT, **không nối thẳng Oracle, không credential**.

**1 file = nhiều loại bản ghi** (cột `rec_type`):

| Nhóm | Nội dung (chức năng) |
|---|---|
| **HSTD** | Tín dụng đầy đủ: khách + tổ + món + CT + các ngày + lãi suất + dư nợ thường/QH/khoanh + phát sinh + ngày GD xã + ngày BC (giàu hơn Mẫu 31) |
| **CASA** | Tài khoản/số dư theo sản phẩm + mã tổ → gồm **TK 105 / 104** (cần đối chiếu mã sản phẩm) |
| **HSTG** | Tiền gửi / sổ tiết kiệm |
| **KHTN** | Kế hoạch trả nợ **phân kỳ** |
| **GL_VBSP · HSBT** | Kế toán (sổ cái + bút toán rút/nộp) |
| **CT_VBSP** | Chỉ tiêu |
| **DMKHAC · DM_SCHEME · META** | Danh mục + thông tin PGD |
| **HSSV · KHGN · HSXK · PLKT · HSKH_DN · NQ11** | Hồ sơ chuyên đề |

**Điểm kỹ thuật:**
- Tự nhận **kỳ tháng / kỳ ngày** (cờ `is_monthly`) → 1 lệnh cho cả hai.
- Theo **Ngày báo cáo** → đúng "theo ngày"; app parse **theo `rec_type`**.
- HTNV tự giữ mốc **"cuối tháng trước / cuối năm trước"** → hỗ trợ biến động (vẫn theo cách A: nạp thêm file mốc).

**⚠ Bảo mật (quan trọng):** câu SQL lộ **toàn bộ tên bảng/cột Oracle nội bộ**. Repo **công khai** → **KHÔNG commit câu SQL thô / schema vào repo**. Chỉ ghi **mô tả chức năng** (mục này). Câu lệnh thật giữ **cục bộ + trong "thư viện lệnh"** (tầng B, đồng bộ riêng tư, không lên repo). Phép thử dùng dữ liệu giả.

### 15.1 Đánh giá (nên dùng V3 làm nền)

**Lợi:**
- 1 file bao trùm gần hết nghiệp vụ → đúng mục tiêu "1 file nạp 1 ngày", bỏ cảnh nạp 3 file.
- Giàu trường hơn Mẫu 31 → tính được phân kỳ, kế toán, tiết kiệm, 105/104 mà không cần file phụ.
- Định dạng **`rec_type|p1|p2|p3` pipe-delimited** → parse ổn định, **không lệ thuộc thứ tự cột Excel** (điểm yếu app cũ).
- Tự nhận kỳ tháng/ngày; theo Ngày báo cáo; đúng ranh giới bảo mật.

**Rủi ro & cách giảm:**
| Rủi ro | Giảm |
|---|---|
| Lệ thuộc 1 câu SQL phức tạp; IMS đổi schema → hỏng | Đánh **version câu lệnh** trong thư viện; sửa lệnh, không sửa app; kiểm tra khi nạp (đủ rec_type? đủ số trường?) |
| p1/p2/p3 gộp nhiều trường theo **vị trí** → đổi thứ tự là sai | App có **từ điển vị trí trường theo phiên bản (V3)**; chốt bố cục, cảnh báo khi lệch |
| Mã nghiệp vụ (sản phẩm CASA, chương trình, loại tổ '01') | Đối chiếu danh mục (DMKHAC/DM_SCHEME ngay trong file) |
| **HSTD chứa dữ liệu thật KH** (CCCD, địa chỉ, mobile, tên vợ/chồng) | **Chỉ xử lý cục bộ, KHÔNG commit**; phép thử dùng dữ liệu giả |
| 1 câu lệnh "khổng lồ" khó test | Tách parser theo `rec_type` thành module riêng, test từng nhóm; đối chiếu app cũ + HTNV |

**Kết luận:** dùng V3 làm **nguồn chính thức nhóm ①** của app mới; cần (a) parser theo rec_type, (b) từ điển vị trí trường theo phiên bản, (c) kiểm tra khi nạp, (d) giữ lệnh trong thư viện có version.

### 15.3 ✅ XÁC NHẬN từ ảnh HTNV nạp V3 (anh gửi 29/12) — M0 đi đúng hướng
> Chỉ ghi **cấu trúc/luồng**; con số thật của anh (số món/dư nợ/105) KHÔNG đưa lên repo.
- **V3 = `.xlsx`/`.zip`, nạp từng PGD; HTNV "kiểm tra đúng cấu trúc chuẩn trước khi chuyển đổi"** → đúng bước **validate** của M0.
- **HTNV lưu NHIỀU KỲ/MỐC trên máy trạm** (Gói đủ (Ngày) · Kỳ tháng…) → **trùng mô hình nhiều mốc** của app mới. Có nút **"Nạp kỳ cuối tháng / cuối năm"** riêng.
- **Mốc so sánh = Cuối tháng trước + Cuối năm trước, "tự tính"** → **đúng chính xác** biến động M2 (hiện tại so 2 mốc).
- **Rà soát 15 bảng:** báo **bảng có/không + số dòng + ẢNH HƯỞNG khi thiếu** (vd PLKT 0 dòng → ảnh hưởng chỉ tiêu LĐ GQVL) → M0 **validate học theo format này** (báo khối thiếu + hệ quả).
- **`GL_VBSP` nhãn "Cân đối tài khoản" — XÁC NHẬN CÓ THẬT trong V3** → củng cố "GL làm chuẩn" (vẫn kiểm cột chi tiết khi dựng).
- Có nút **"Xuất SQL TTBC"** (xuất chính câu V3) → khớp "thư viện lệnh có version".

### 15.4 ✅ XÁC NHẬN từ 2 FILE THẬT (anh gửi 29/12) — "cái nào chuẩn"
> Phân tích cục bộ, chi tiết ở scratchpad `V3_PHAN_TICH_FILE_THAT.md` (riêng tư). Repo chỉ ghi cấu trúc, KHÔNG con số/giá trị thật.
- **2 loại file khác nhau:**
  - **zip `HSTDCT_…` = TTBC IMS chuẩn xuất (raw):** 14 file con, mỗi file 1 bảng (bảng theo **số đuôi file** .000–.013), tách bằng **`#`**, không nhãn rec_type. Nội dung = **chỉ hồ sơ tín dụng chi tiết** (KH, món, phân kỳ, TSBĐ, XKLĐ, tổ…) — **KHÔNG có GL cân đối / CASA / danh mục / META**.
  - **`KT…xlsx` = HTNV "V3":** 1 sheet, cột **`REC_TYPE | P1 | P2 | P3`** (positional) — **ĐỦ 16 bảng** gồm **GL_VBSP (cân đối), CASA (105), DMKHAC/DM_SCHEME (danh mục), META, NQ11…**; số dòng **khớp rà-soát HTNV**.
- **✅ CHỐT: nguồn chính = HTNV V3 (rec_type)** vì đầy đủ mọi bảng app cần (zip thiếu GL/CASA/danh mục nên không đủ một mình) + có nhãn + khớp rà-soát. **Chốt an toàn:** giữ câu **"Xuất SQL TTBC"** để anh tự chạy trên console TTBC (không phụ thuộc HTNV). **zip HSTDCT** giữ làm **đối chiếu chi tiết tín dụng** khi cần.
- **Parser:** V3 = tách theo **REC_TYPE**, rồi **mở gói P1/P2/P3 theo từ điển vị trí trường từng bảng + phiên bản** (lập từ điển từ file thật — scratchpad).
- **Dung lượng (tin tốt):** 1 ngày "Gói đủ" ≈ **zip 4,7 MB** → nhiều mốc (30 bộ) ≈ ~140 MB nén → **đồng bộ toàn bộ Drive khả thi** (lưu bản thô nén).

### 15.5 Định dạng V3 (đã lập từ điển vị trí trường — v1)
> Chi tiết tên từng trường = **lược đồ nội bộ IMS/HTNV → KHÔNG commit**; để ở scratchpad `V3_TU_DIEN_VI_TRI_TRUONG.md` (đã gửi anh). Repo chỉ ghi định dạng + số trường.
- Mỗi dòng xlsx = **`REC_TYPE | P1 | P2 | P3`**; trong P1/P2/P3 các trường ngăn bằng **`|`**; ghép P1+P2+P3 = danh sách trường **theo vị trí, số trường cố định/bảng**.
- **Số trường/bảng:** HSTD **83** · CASA 13 · HSTG 8 · KHTN 7 · GL_VBSP 11 · HSBT 14 · CT_VBSP 4 · DMKHAC 5 · DM_SCHEME 3 · META 6 · HSSV 10 · KHGN 4 · PLKT 3 · HSKH_DN 6 · HSXK 2 · NQ11 2.
- **Khóa nối:** *mã món vay (16 số)* nối HSTD↔KHTN/KHGN/PLKT/HSSV/NQ11; *maKH* nối HSTD↔CASA/HSTG; *maPGD+ngày* gắn mọi bảng.
- **Parser:** split cột xlsx → split `|` → ghép vị trí → ánh xạ từ điển (có version; đổi số trường → cảnh báo nạp). Giải mã mã bằng DMKHAC + DM_SCHEME trong chính file. Số kế toán chuẩn lấy từ GL_VBSP.
- **Còn chốt khi dựng:** tên chính xác các quỹ dư nợ/lãi HSTD (vị trí 47–64), Nợ/Có GL_VBSP (6–11), vài mã phân loại.

### 15.2 So sánh V3 vs Mẫu 31 (anh hỏi lợi/hại 29/12)

**Tín dụng cốt lõi: không khác mấy** — `HSTD` ≈ Mẫu 31 (cùng khách/tổ/món/CT/ngày/lãi/dư nợ), chỉ giàu trường hơn.

| | Mẫu 31 (cũ) | V3 (HTNV/TTBC) |
|---|---|---|
| Phạm vi | Chỉ tín dụng → cần thêm Dư nợ chi tiết (105+điểm GD), Danh sách tổ | **1 file gồm luôn** 105/104, phân kỳ, kế toán, tiết kiệm, chuyên đề |
| Định dạng | Excel theo **cột/tiêu đề** (thứ tự dễ đổi) | `rec_type\|p1\|p2\|p3` **theo vị trí** (dễ máy, ổn định) |
| Nguồn | HTNV.exe | Web TTBC (Sao kê chi tiết) |
| Kỳ | Từng file | **1 lệnh cho cả tháng & ngày** |

**Lợi V3:** gộp nhiều file → 1; có sẵn 105/104 + phân kỳ + kế toán; parse ổn định; 1 lệnh 2 kỳ.
**Hại V3:** lệ thuộc 1 SQL phức tạp (IMS đổi schema là hỏng — Mẫu 31 report chuẩn ít đổi hơn); phải biết **vị trí trường** chính xác; file nặng hơn; cần đối chiếu mã sản phẩm để đọc 105/104.

**Khuyến nghị:** phần tín dụng đổi sang V3 **không lợi nhiều** so với Mẫu 31 mới (3.697 đã nạp được); V3 **hơn hẳn ở các mảng ngoài tín dụng** + định dạng máy-đọc. → **Dùng V3 làm nguồn đầy đủ, nhưng v1 chỉ đọc nhóm cần (HSTD + CASA 105/104), mở rộng rec_type khác dần** — được "1 file đầy đủ" mà vẫn nhẹ ở v1.

**Còn mở:** map các trường HSTD sang bảng khách/món/tổ của Lớp 2 (lập khi mở M0); có cần các nhóm chuyên đề (HSSV, XKLĐ…) ở v1 không. *(Đã rõ: mã sản phẩm tiết kiệm tổ viên = 105, tổ trưởng = 104 — đọc từ app thật.)*

---

## 16. "Học theo HTNV" — cách làm (anh 29/12)

> Anh muốn app mới **học theo HTNV** (dựng một HTNV cá nhân tối ưu). Ghi rõ giới hạn + cách làm thực tế.

**Giới hạn:** KHÔNG có mã nguồn HTNV.exe (app nội bộ, logic + Oracle đóng). Không đoán phần không thấy.

**Học theo HTNV qua 3 nguồn:**
1. **Câu lệnh V3** (đã có) → mô hình dữ liệu HTNV (các bảng/trường tín dụng, tiết kiệm, kế toán, phân kỳ…). Phần "ruột" quý nhất.
2. **Báo biểu HTNV xuất ra** (CLT02, BC0437, các mẫu) → công thức + cách trình bày.
3. **Anh cho xem** (ảnh màn hình HTNV, menu các phân hệ, file mẫu) → cấu trúc chức năng.

**Phân hệ HTNV (theo hướng dẫn V3):** Tín dụng · Kế toán · Kiểm tra nội bộ · Hồ sơ NOXH · Hành chính (Rút/Nộp tiền) → gợi ý khung chức năng app mới.

**Cách tiếp cận:** app mới **tự tính lại theo đúng công thức HTNV** từ dữ liệu V3 (vd chấm điểm tổ theo 5 tiêu chí CLT02), thay vì chỉ đọc file kết quả — đúng tinh thần "học hỏi + tối ưu cá nhân". Tiêu chí nào V3 thiếu (vd tham gia GD) → đọc báo biểu phụ / khai.

**Cần anh cung cấp dần (để học chính xác):** ảnh/menu HTNV các phân hệ; file mẫu CLT02, BC0437; công thức/tiêu chí chấm điểm chính thức (nếu có văn bản); các báo biểu anh hay dùng nhất.

**Việc em làm dần:** lập tài liệu **`docs/MO_HINH_HTNV.md`** — mỗi phân hệ/báo biểu/công thức HTNV gặp thì ghi lại (dữ liệu nào, tính sao) làm đặc tả để app mới dựng theo. (Chỉ ghi mô tả chức năng/công thức, KHÔNG chép schema/SQL thô — repo công khai.)

## 17. Giao diện học theo HTNV ⭐ (anh 29/12 — "hay dùng, ghi nhớ kỹ")

> Chi tiết kỹ thuật (tên form/cột thô) ở file riêng anh giữ; đây là **mô hình nghiệp vụ** để app mới bám theo.

**Khuôn mẫu chính = màn tra cứu tín dụng của HTMV:** lọc đa chiều → lưới danh sách → chi tiết KH → in.

- **Bố cục 3 phần:** trái = **cây cấp địa bàn** (PGD → Hội đoàn thể → Xã → Điểm giao dịch → Tổ → Khách); giữa = **ô tìm thông minh + lưới danh sách**; phải/dưới = **chi tiết 1 khách**.
- **Lọc đa chiều** (như HTNV): theo Xã / Hội / Điểm GD / Tổ / Cán bộ / Chương trình — nền V3 có đủ.
- **Bộ cột lưới chuẩn (CBTD đã quen, giữ nguyên):** Xã · Thôn · Hội · Tổ · Tổ trưởng · Mã KH · Tên KH · CCCD · Số món · Chương trình · Dư nợ thường · Nợ quá hạn · Nợ khoanh · Lãi tồn · Số TK · Số dư 105 · Tồn RPA · Mức vay · Ngày giải ngân · Ngày đến hạn.
- **Chi tiết 1 KH gom:** hồ sơ (tên, CCCD, SĐT, vợ/chồng, địa chỉ) + tổ/Hội + bảng món (dư nợ/QH/khoanh/lãi/kỳ hạn) + bảng TK (105…).
- **Tìm kiếm (hơn HTNV):** 1 ô tự nhận CCCD(12 số)/mã KH/số TK/tên; tìm tên **bỏ dấu** (`normalize('NFD')`) + gần đúng, quét tên KH + vợ/chồng + tổ trưởng.
- **Xem & in:** thay Crystal bằng khuôn in HTML/PDF; giữ nút **Xuất Excel**.
- **Nhanh hơn HTNV:** dữ liệu 1 ngày nằm sẵn trong máy → tra tức thì, không chờ truy vấn.

→ **M1 (Tra cứu KH/tổ) dựng đúng khuôn này.**

---

## 18. M4 · KTGS + Kế hoạch (anh nêu 29/12 — "app cũ nhiều công sức, tối ưu lại")

> App cũ làm rất công phu (đáp án: `docs/BAN_GIAO_KTGS.md`, `docs/KE_HOACH_KTGS_GON.md`, `js/22b…22e`, `js/56-ktgs-bo.js`). App mới **giữ nghiệp vụ, tối ưu lại theo V3** — KHÔNG chép code.

### 18.1 Phạm vi (đáp án từ app cũ)
- **KTGS Hội:** Định kỳ **Mẫu 06 + 16**, Sau giải ngân **Mẫu 06**, Báo cáo tổng hợp **Mẫu 04**, Đột xuất; Khai báo **Hội–xã** (CT/PCT/BTV/HĐUT…), bộ khai báo mẫu.
- **Kế hoạch / Lịch năm 01/KH:** lập lịch kiểm tra năm, phân bổ tổ theo tháng, in kế hoạch + in theo tháng.
- (Liên quan) **KTCT dấu hiệu** (kiểm tra chuyên đề) — cân nhắc gộp hay tách mốc sau.

### 18.2 Vì sao V3 làm GỌN hơn (anh 29/12)
- App cũ nặng ở **lớp nguồn số liệu** `ktNguon*`: ghép **Mẫu 31 chốt tháng liền trước + BC0437/0438 + 105 tháng trước** từ nhiều file, bắc cầu qua `KHO` (5–7 cửa — xem BAN_GIAO_KTGS §3).
- App mới: **V3 đủ mọi khối theo mốc trong 1 file** + M0 đã lưu sẵn **mốc cuối tháng** → KTGS **đọc thẳng số liệu mốc cần**, **bỏ hẳn lớp ghép nhiều file**. Đây là chỗ tối ưu lớn nhất.

### 18.3 Kế hoạch — mẫu MỚI (anh 29/12)
- KH sẽ có **mẫu mới** → **dựng lại khuôn in** khi anh có mẫu; **nghiệp vụ cơ bản KHÔNG đổi** (lập lịch năm, phân bổ tổ/tháng, in theo tháng).

### 18.4 Cách lưu KH kiểm tra — THIẾT KẾ LẠI (anh nhấn mạnh 29/12)
- Là **dữ liệu quý (khai tay)** → **tầng B**, **đồng bộ Drive**, lưu **theo sự kiện** (ghi thêm/tombstone/giữ cả hai — mục 5).
- App cũ lưu trong `D.cauHinh.ktIn[...]`/`KT_BO` khá rối, gắn chặt localStorage → app mới **thiết kế lại cấu trúc gọn, bền, đồng bộ sạch**: tách rõ **(a) kế hoạch/lịch năm** · **(b) bộ khai báo mẫu** · **(c) kết quả từng lần kiểm tra** (tổ × tháng × mẫu).
- Mục tiêu: lập — lưu — in — đồng bộ nhiều máy không mất, không lệ thuộc localStorage.

### 18.5 Còn mở
- Chờ **mẫu KH mới** để dựng khuôn in.
- KTCT dấu hiệu: gộp M4 hay tách mốc riêng.
- Cấu trúc lưu chi tiết (khóa, phiên bản mẫu) — thiết kế khi vào M4.

---

## 19. KHO — lớp truy cập số liệu app mới (em chốt kỹ thuật 29/12)

> App cũ có **KHO** = cổng truy cập số liệu trung tâm (mọi nơi gọi `KHO.*`, không đọc biến thô) — **điểm tốt, giữ tư duy**. App cũ rối vì nhiều nguồn + nhiều kỳ + bắc cầu (Mẫu 31 các kỳ, ghép BC/105). V3 1 nguồn → KHO app mới **gọn hơn nhiều**.

- **1 cổng KHO duy nhất** — mọi phần gọi qua, KHÔNG đọc biến thô (tránh lối mòn A7).
- **Theo MỐC** (thay "kỳ"): `KHO.datMoc(ngày)` chọn bộ mốc; mỗi mốc = bảng **khách/món/tổ/CASA/GL + chỉ mục** (M0 chuẩn hóa sẵn).
- **API gọn, rõ nhóm:** tra cứu `timKH / khach / monKH / tim`; tổ `to / toVien / dsTo`; cây `cay()`; số liệu chuẩn `gl(...)` (GL) + `theoMon(...)` (đối chiếu); biến động `bienDong(moc, mocTruoc)`.
- **Nạp RAM có chỉ mục** cho **mốc đang xem + mốc so sánh**; mốc khác ở đĩa (IndexedDB).
- Giữ vài tên quen (`dsKhach/timCCCD`) để dễ đối chiếu app cũ.
- **Phân biệt:** KHO = lớp số liệu của **app lớn**; **mini app** có lớp lưu riêng (PDF/CCCD) nhưng **chung nền** (lưu/đồng bộ mục 5).
