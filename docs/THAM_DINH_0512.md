# Thẩm định phần mềm cấp cao — TK 1, 05/12/2026 (app 3.622)

> Anh 05/12: "Lần này hãy coi như 1 chuyên gia thẩm định phần mềm cao cấp và có những đề xuất đột phá hơn."
> Mục 1–2 là kết quả đo hoặc thử thật (dữ liệu giả). Mục 3 là đề xuất, **chờ anh duyệt**.
> Phần đồng bộ 2 máy đã giao TK 2 (`DONG_BO_CHUAN_0512.md`), không nhắc lại ở đây.
> Đã đối chiếu với lần đánh giá chuyên gia 15/11 (`DANH_GIA_CHUYEN_GIA_1511.md`) để không lặp lại.

## 1. Kết luận

**Ổn:**
- App vững ở lớp hiển thị:
  - em chèn mã độc vào tên khách và tên tổ trưởng trong file Excel giả: app khử đúng, không chạy mã;
  - đã quét 167 hàm vẽ HTML, 750 lần vẽ.
- Nạp và chốt tháng không còn điểm nghẽn tính toán.
- Có sẵn kiểm tự động mỗi PR, nhật ký lỗi trong máy, chạy không mạng, xin lưu bền.

**3 rủi ro lớn nhất hiện nay** không nằm ở tính năng mà ở **vận hành**:
- (1) đồng bộ 2 máy: đã giao TK 2;
- (2) bộ đệm chạy không mạng phình không giới hạn: lỗi mới, đo được;
- (3) tốc độ ra bản vẫn khoảng **6,4 bản / ngày** (45 bản trong 7 ngày). Lần 15/11 đã nêu (N2), chưa giải.

## 2. Phát hiện mới (có bằng chứng)

| Mã | Mức | Phát hiện | Bằng chứng | Hậu quả |
|---|---|---|---|---|
| **TĐ1** | **Cao** | Bộ đệm chạy không mạng của bản máy tính (`dt-sw.js`, kho `tuhoso-may`) lưu theo khóa có `?v=`. Mỗi bản mới thêm trọn bộ js/css, **không bao giờ xóa bản cũ** (bước `activate` chỉ dọn kho `tuhoso-dt-*`). | Đo thật: chạy máy chủ thử ở máy, mở app 3 bản liên tiếp → **173 → 345 → 517 mục, 5,1 → 10,2 → 15,2 MB**. | Dùng hằng ngày với nhịp 6 bản / ngày thì cỡ **+150–200 MB / tuần**, mỗi máy. Bộ nhớ trình duyệt đầy thì trình duyệt có thể **xóa cả dữ liệu app** (IndexedDB: sổ, số liệu, ma trận). iPhone hạn mức nhỏ nên dễ gặp nhất. Lỗi này nối thẳng vào kiểu lỗi "máy trống → đồng bộ hỏng". |
| TĐ2 | Trung bình | **98 chỗ "móc đè" hàm toàn cục** (`var cu = f; f = function(){…cu()}`) trên **73 hàm**. Ví dụ `veSoLieu`, `skXem`, `veScan` mỗi hàm bị 4 gói móc; `slBo0` 2 gói. | đếm trên mã 3.622 | Thứ tự `<script>` quyết định hành vi; bỏ hay đổi chỗ 1 gói là đổi ngầm hành vi gói khác. Đây là gốc của việc "sửa 1 chỗ hỏng chỗ khác", và là lý do hồi quy phải chạy rộng. |
| TĐ3 | Trung bình | `index.html` **chưa có CSP** (E3 từ 15/11: mới có ở `dt.html`). Quyền Drive lưu trong `localStorage`. | `grep` | Lớp hiển thị hiện khử mã tốt (đã thử), nhưng không có lớp chặn thứ hai. Một sơ suất `innerHTML` (71 file dùng) là lộ quyền Drive và CCCD. |
| TĐ4 | Thấp | Nhật ký lỗi (js/67) **chỉ nằm trong máy anh**. AI không thấy lỗi máy thật trừ khi anh 📋 chép gửi (N1 từ 15/11, chưa giải). | đọc mã | Lỗi iPhone / máy thứ 2 không ai biết, đến lúc thành sự cố mới lộ. |

## 3. Đề xuất đột phá (xếp theo lợi ích / công sức)

### Đ-A. Hai kênh: **"Bản dùng"** và **"Bản thử"** — giải N2 + TĐ1 + rủi ro việc đồng bộ lớn
- Theo em hiểu, hiện mỗi lần gộp vào `main` là anh dùng ngay bản đó. Em chưa xem được cấu hình Pages (bị chặn quyền), anh xác nhận giúp. Nhịp 6 bản / ngày nghĩa là anh luôn chạy bản chưa ai dùng thật.
- Đề xuất:
  - GitHub Pages phát từ nhánh **`ban-dung`**;
  - `main` thành **bản thử** (anh mở bằng đường dẫn riêng khi muốn thử);
  - anh nhắn **"lên bản"** thì `main` mới chép sang `ban-dung`, ví dụ 1–2 lần / tuần.
- Lợi ích:
  - anh chỉ gặp bản đã qua thử;
  - bộ đệm chỉ tăng theo số lần lên bản;
  - việc đồng bộ mới (nhật ký thay đổi) chạy ở **bản thử trên 2 máy thật** trước khi chạm dữ liệu thật hằng ngày.
- Công sức: ít (cấu hình Pages + 1 quy trình). Không đổi mã app.

### Đ-B. **Hộp đen từ xa** — AI tự thấy lỗi máy thật, giải N1 / TĐ4
- Mỗi máy đẩy `_Hệ thống/hop_den/<mã máy>.json` lên Drive của anh. Nội dung **chỉ gồm** lỗi chạy (nội dung lỗi + file:dòng + bản app), nhật ký đồng bộ (giờ, file, kết quả) và thông tin máy (trình duyệt, dung lượng đã dùng / hạn mức).
- **Lọc bỏ mọi chữ có thể là dữ liệu khách** (tên, số) trước khi ghi.
- TK 1 đọc thẳng bằng công cụ Drive mà phiên này đã có quyền. Anh không phải chép gửi.
- Sau mỗi "lên bản", TK 1 tự đọc hộp đen 2 máy và báo lỗi thật, kể cả lỗi anh chưa thấy.

### Đ-C. **Phép thử hỗn loạn 3 máy** cho đồng bộ (TK 1 làm được ngay, chỉ ở `tests/`)
- Phép thử viết tay chỉ bắt được tình huống mình nghĩ ra.
- Đề xuất bộ thử tự sinh hàng trăm chuỗi thao tác ngẫu nhiên trên 3 máy giả, gồm: thêm / sửa / xóa mục, nạp bảng, đứt mạng giữa chừng, mất phiên, lệch giờ máy, 2 máy ghi chen.
- Sau mỗi chuỗi kiểm **hội tụ**: cả 3 máy và Drive phải giống hệt nhau, không mục nào đã xác nhận bị mất.
- Chuỗi hỏng thì in lại đúng hạt giống ngẫu nhiên để TK 2 tái hiện.
- Đây là "thước đo đúng" để nghiệm thu việc đồng bộ mới, thay cho vài kịch bản tay.

### Đ-D. **Trạm sự kiện thay móc đè** (TĐ2)
- Một gói nhỏ `HOOK`: `HOOK.on('veSoLieu.sau', fn, {thuTu})` / `HOOK.phat('veSoLieu.sau', …)`, có thứ tự rõ và lỗi 1 gói không làm hỏng gói khác.
- Thêm vào `kiem.py` thước đo **"móc đè hàm"**: mốc 98, chỉ được giảm, gói mới cấm móc đè.
- Chuyển dần khi sửa tới gói, không làm 1 lần.

### Đ-E. Sửa nhanh, an toàn (giao TK 2 khi anh duyệt)
1. **TĐ1:**
   - đổi kho bộ đệm theo bản (`tuhoso-may-<APP_BAN>`) và xóa kho bản cũ khi bản mới chạy được;
   - hoặc khi bước `activate` chạy thì xóa mọi mục có `?v=` khác bản hiện tại.
   - Thêm phép thử: mở 3 bản liên tiếp, bộ đệm chỉ còn 1 bản.
2. **TĐ3:** CSP cho `index.html`, theo khuôn `dt.html` đã chạy ổn, cùng danh sách nguồn thư viện đã duyệt.

## 4. Thứ tự em khuyên

| # | Việc | Ai | Vì sao trước |
|---|---|---|---|
| 1 | Đ-E1 sửa bộ đệm phình (TĐ1) | TK 2 | Lỗi thật, đang tăng mỗi ngày, có thể làm mất dữ liệu trên máy |
| 2 | Đ-A hai kênh Bản dùng / Bản thử | TK 2 + anh | Rẻ, che chắn cho việc đồng bộ lớn sắp làm |
| 3 | Đ-C phép thử hỗn loạn 3 máy | **TK 1** | Cần có trước khi TK 2 xong đồng bộ mới, để nghiệm thu |
| 4 | Đ-B hộp đen từ xa | TK 2 (TK 1 đọc) | Khép vòng lỗi máy thật |
| 5 | Đ-E2 CSP | TK 2 | Lớp chặn thứ hai |
| 6 | Đ-D trạm sự kiện | TK 2 làm dần | Lợi dài hạn |

**Cần anh:** duyệt từng mục (hoặc "theo ý em" cả bảng). Riêng Đ-A cần anh đồng ý đổi đường dẫn đang mở app và cách "lên bản".

## 5. Anh chốt 05/12: "Chỉ sửa lỗi, các cải tiến chưa phù hợp"

- **Làm:** TĐ1, lỗi bộ đệm chạy không mạng phình không giới hạn. Giao **TK 2** (Đ-E1: kho theo bản + xóa kho cũ, phép thử mở 3 bản thì còn 1).
- **Không làm lúc này:** Đ-A hai kênh · Đ-B hộp đen từ xa · Đ-C phép thử hỗn loạn · Đ-D trạm sự kiện · Đ-E2 / TĐ3 CSP. Giữ lại làm hồ sơ tham khảo, khi nào anh gọi mới làm.
- TK 1 tiếp tục vai: kiểm, đánh giá, **chỉ báo lỗi**. Cải tiến chỉ ghi khi anh hỏi.
