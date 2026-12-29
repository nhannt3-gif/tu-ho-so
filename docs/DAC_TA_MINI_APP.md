# ĐẶC TẢ NGHIỆP VỤ — MINI APP "ĐỒNG HÀNH" (app mới)

> Trạng thái: **đặc tả (chưa code)**. Thuộc KE_HOACH_APP_MOI.md §13 (bộ app nhỏ) · §13.3 (Văn bản & Ghi chú). Gom các quyết định anh Nhân chốt 29/12.
> Chỉ mô tả chức năng — repo công khai, không dữ liệu thật; phép thử dùng dữ liệu giả.

## 1. Mục tiêu & phạm vi
Mini app **đồng hành** lo phần **không liên quan số liệu nặng**: **Văn bản (PDF) · Ghi chú · Scan CCCD**. Chạy **máy + điện thoại**, **đồng bộ Drive**, đọc/tra nhanh ngoài bàn làm việc.
- **Đợt đầu CHỈ làm Văn bản** (chuyên sâu); Ghi chú, Scan CCCD làm sau.
- Là **bản chạy đầu tiên** của cả dự án (nhỏ, độc lập, thử nền đồng bộ/lưu cho chắc).

## 2. Nguyên tắc
- **Chạy ĐỘC LẬP:** mỗi phân hệ (Văn bản/Ghi chú/Scan) có entry riêng, mở một mình được; không cần app số liệu.
- **PWA tối ưu iPhone:** web + "Thêm vào màn hình chính" + offline; **không** làm app native. 1 bộ code chạy máy bàn/iPhone/Android.
- **NỀN chung dựng trước:** dù đợt đầu chỉ Văn bản, vẫn dựng nền (lưu/đồng bộ/danh bạ) ngay → sau thêm phân hệ không phải đập đi (tránh lỗi gốc app cũ "làm nhỏ rồi phình không nền").
- Kế thừa app cũ làm **đáp án, viết lại sạch** (không chép code).

## 3. Kiến trúc: KHUNG CHUNG (thư viện nền) + phân hệ cắm vào
"Khung chung" = **thư viện nền dùng chung**, KHÔNG phải 1 màn hình ôm cả 3:
- **Lưu trữ:** IndexedDB (chia ngăn). Mỗi bản ghi lưu **ATOMIC** (thông tin + file/ảnh cùng 1 chỗ) — không để "danh sách rời file".
- **Đồng bộ Drive:** **1 cơ chế duy nhất** (KE_HOACH §5): ghi thêm/tombstone/giữ cả hai, "1 nơi sửa" khóa mềm; **thư mục Drive riêng** app mới. Toàn bộ lên Drive.
- **Danh bạ khách nhẹ + cây địa bàn:** lấy từ **app lớn** (mã KH + tên + tổ + xã + Hội + điểm GD), **mặc định mốc MỚI NHẤT**; mini app giữ bản nhẹ để chạy độc lập vẫn gắn được.
  - **✅ Cây địa bàn (anh 29/12): kế thừa TƯ DUY app cũ (cơ bản đã ổn), đi theo hướng GỌN LẠI** — **1 cây duy nhất** (xã/thôn → Hội → ĐGD → tổ → KH) dựng thẳng từ V3/danh bạ nhẹ, **bớt khai báo nhiều tầng rườm rà** như app cũ; dùng chung lọc phạm vi mọi nơi.
- **SCAN CHUNG (chức năng nền — anh 29/12):** giống **CamScanner/Scannerlens** — chụp/scan **mọi giấy tờ** → cắt mép, chỉnh sáng/xoay, **nhiều trang gộp 1 PDF** → đưa vào kho PDF tổng quát (gắn loại + cây địa bàn). **Mọi phân hệ gọi chung 1 engine scan này.** **Scan CCCD = 1 CHẾ ĐỘ chuyên biệt gọi qua scan chung** (thêm đọc QR/MRZ + gán số CCCD/mã KH). Thêm "scan loại khác" sau = thêm 1 chế độ, không viết engine mới. *(Thư viện cắt mép/nhận cạnh: chọn trong danh mục anh duyệt — QUY_CHUAN §10.)*

## 4. PHÂN HỆ VĂN BẢN (đợt đầu — chi tiết)

### 4.1 Kho PDF tổng quát
- Lưu **mọi loại PDF** chung 1 kho, phân biệt bằng trường **`loại`**. **Thêm loại mới = thêm 1 giá trị, KHÔNG thêm code.**
- Loại khởi đầu: công văn / quyết định / hướng dẫn / **KQGD (đặc biệt)** / khác.

### 4.2 Trường dữ liệu mỗi bản
- Chung: `loại`, `số hiệu`, `trích yếu`, `ngày`, `hạn xử lý` + `nhắc hạn`, `file PDF`, `gắn địa bàn` (tùy chọn: xã/thôn/Hội/ĐGD/tổ/KH theo cây), `ghi chú`, `tag`.
- **KQGD (loại đặc biệt):** thêm `điểm giao dịch`, `kỳ/ngày GD`.
- Gắn địa bàn **tùy chọn** (công văn chung để trống, không ép gắn sai).

### 4.3 Màn hình
- **Danh sách + lọc:** theo loại · cây địa bàn · tháng · hạn; ô tìm theo số hiệu/trích yếu.
- **Xem PDF nhanh** ngay trong app (máy + điện thoại).
- **Thêm/sửa:** chọn loại + gắn cây + đính PDF **hoặc SCAN giấy → PDF** (qua scan chung §3); nhắc hạn.
- **Chế độ ma trận** (điểm × kỳ) = **lọc loại = KQGD** hiển thị dạng lưới (không phải module riêng).

### 4.4 Import từ app cũ (1 lần)
- Đường nhập **văn bản/PDF đã có ở app cũ** sang mini app (giữ công sức đã nhập), chạy 1 lần.

## 5. PHÂN HỆ GHI CHÚ (làm sau — ghi sẵn)
- Gắn khách/tổ/địa bàn; "ghi chú hôm nay"; ghi chú từ ảnh quét; xem tất cả. Metadata tầng B, đồng bộ. Đáp án app cũ: `04b2/04b5/04b7/04b8`.

## 6. SCAN CCCD (chế độ chuyên của SCAN CHUNG — làm sau, ghi sẵn)
- **KHÔNG phải engine riêng:** là **1 chế độ của scan chung** (§3) — dùng cùng camera/cắt mép/ra PDF, thêm bước đọc + gán.
- **Quét QR** CCCD gắn chip là chính (offline, chính xác); **OCR dự phòng chỉ trên máy tính**.
- **Cách lưu (sửa điểm yếu app cũ):**
  1. **Lưu ATOMIC:** mỗi CCCD = 1 bản ghi {thông tin khai + ảnh} cùng 1 ngăn + đồng bộ Drive (không để danh sách rời ảnh → không mất thông tin phải khai lại).
  2. **Chống trùng bằng khóa = số CCCD (và mã KH):** scan trùng → **gộp vào bản cũ** (bổ sung mặt thiếu), không tạo bản mới; báo trùng trước khi lưu.
  3. **Trạng thái rõ:** "đã gán" (có số CCCD + mã KH + địa bàn) vs "chưa khai" → lọc + nhắc hoàn thiện.
  4. **Lưu kèm:** số CCCD + mã KH + tên; **tổ trưởng/ấp/xã/điểm GD lấy THEO CÂY** (từ mã KH), không khai tay.
- Đáp án: `07-cccd`, `44-quet-cccd-form`, `99n-scan-cccd*`, `70-bao-trung-cccd`.

## 7. Đồng bộ & lưu trữ
- Toàn bộ **đồng bộ Drive** (thư mục riêng app mới), 1 cơ chế an toàn (§5). PDF nặng → cân nhắc **nén / cho chọn bản nào cần lên** (dung lượng iPhone hạn chế).
- Lưu atomic, chỉ mục theo loại/địa bàn/ngày để lọc nhanh.

## 8. Phép thử (dữ liệu giả)
- Thêm/sửa/xóa bản PDF; gắn & bỏ gắn cây địa bàn; lọc theo loại/cây/tháng đúng.
- KQGD: hiển thị ma trận điểm × kỳ đúng.
- Giả lập 2 máy: sửa 2 nơi → gộp đủ, không mất (khóa mềm + giữ cả hai).
- Scan CCCD giả: trùng số → gộp không tạo bản mới; mất "danh sách" → bản ghi atomic vẫn đủ thông tin.
- Import app cũ: đủ bản, không trùng.

## 9. Phụ thuộc / còn mở
- **Danh bạ khách nhẹ + cây địa bàn** từ app lớn (cách phát & làm mới khi app lớn nạp mốc mới).
- Tên app + thư mục code + **tên thư mục Drive riêng** — chờ anh chốt.
- Nén/chọn PDF lên Drive (ngưỡng dung lượng).
- Thứ tự & thời điểm làm Ghi chú/Scan sau Văn bản.

## 10. Tiêu chí hoàn thành (đợt đầu = Văn bản)
Chạy độc lập (máy + iPhone PWA); lưu/xem/lọc PDF theo loại + cây địa bàn; KQGD xem ma trận; đồng bộ Drive nhiều máy không mất; import app cũ 1 lần; nền chung sẵn để cắm Ghi chú/Scan sau.
