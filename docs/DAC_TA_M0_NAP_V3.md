# ĐẶC TẢ NGHIỆP VỤ — M0: NỀN & NẠP / CHUẨN HÓA V3 (app mới)

> Trạng thái: **đặc tả (chưa code)**. Nền cho mọi mốc (M1 tra cứu, M2 giao ban, M3 in). Thuộc KE_HOACH §4.4 (mô hình lưu) · §6 (công nghệ).
> Chỉ mô tả chức năng — KHÔNG schema/SQL thô (repo công khai).

## 1. Mục tiêu
Nạp 1 file V3 (anh xuất từ console TTBC) → kiểm tra → chuẩn hóa → lưu bền → sẵn sàng cho tra cứu/giao ban/in. **Offline, không nối Oracle.**

## 2. Các bước xử lý khi nạp
1. **Đọc file:** V3 `.xlsx` / `.zip` → đọc bằng **SheetJS** (zip thì giải nén). Mỗi dòng có `rec_type` + dữ liệu gộp **theo vị trí** (`p1|p2|p3`).
2. **Từ điển vị trí trường (versioned):** bảng ánh xạ "`rec_type` → tên trường → nằm ở p mấy, vị trí mấy", **đánh số phiên bản V3**. IMS đổi bố cục → **sửa từ điển, không sửa app**.
3. **Kiểm tra khi nạp (validate):**
   - Đủ các khối cần (HSTD, CASA… tối thiểu cho M1)?
   - Đủ số trường mỗi dòng theo từ điển?
   - Đúng **Mã PGD 004820**? Đúng **ngày báo cáo**?
   - Thiếu/lệch → **cảnh báo rõ, không nạp bừa**; **giữ nguyên bộ đang dùng** cho tới khi nạp xong (nạp lỗi không mất dữ liệu cũ).
4. **Chuẩn hóa (normalize):**
   - Tách bảng **khách / món / tổ / CASA**; đổi mã → tên qua **danh mục** (xã/thôn/Hội/chương trình/sản phẩm có trong file).
   - Thêm cột **tên-không-dấu** (KH, vợ/chồng, tổ trưởng) để tra nhanh.
   - Gắn **105 / 104** vào KH & tổ; tính sẵn dư nợ/lãi theo món (ghi rõ "theo món"); số liệu kế toán chuẩn lấy từ khối **GL** (khi dùng).
5. **Lưu bền + chỉ mục:** vào **IndexedDB (tầng C)**; dựng **chỉ mục** (mã KH, CCCD, tên-không-dấu, mã tổ, xã) — nạp vào RAM khi dùng.

### 2b. CHUẨN HÓA QUA BẢNG + giữ bản thô (anh hỏi 29/12 — đã chốt)
- **App CHUẨN HÓA qua bảng để đọc** (không truy xuất file thô mỗi lần): nạp 1 lần → tách bảng khách/món/tổ/CASA + chỉ mục → tra/giao ban/báo cáo **đọc từ bảng đã chuẩn hóa** → tra tức thì, liên kết được khách↔món↔tổ↔105.
- **Giữ THÊM bản thô V3 (nén)** để nạp lại / đối chiếu / **parse lại khi đổi từ điển vị trí** (khỏi xin xuất file mới).
- **So app cũ (anh 29/12):** app cũ CŨNG chuẩn hóa qua bảng + chỉ mục + gắn 105 + cây tổ — app mới **kế thừa tư duy đó**. **Khác:** app cũ đọc **nhiều file** nên phải gộp/đối chiếu/ưu tiên (Mẫu 31 > Mẫu 10…), lệ thuộc thứ tự cột; app mới **1 file V3 nhất quán** → **bỏ khâu gộp/đối chiếu nhiều file** (các khối `rec_type` cùng 1 file, cùng ngày/PGD, không lệch). Đây là chỗ gỡ cái rối lớn nhất của app cũ.
- **Phân biệt "lệnh":** (1) **câu V3 (SQL)** chạy ở **console HTNV để xuất file** — thư viện lệnh tầng D, KHÔNG chạy trong app; (2) lúc tra cứu, app chỉ **lọc bằng JavaScript trên bảng đã chuẩn hóa** (không phải SQL), offline, tức thì. → App **không chạy SQL trên dữ liệu đã nạp**.

## 3. Mô hình lưu nhiều mốc (anh chốt 29/12)
- Giữ: **cuối năm trước** (bộ 31/12) · **cuối tháng trước** · **các ngày trong tháng anh thực nạp** (không bắt buộc mọi ngày).
- **Tự dọn cuối tháng:** sang tháng mới → giữ **bộ cuối tháng làm mốc, bỏ ngày lẻ**; cuối năm giữ bộ 31/12.
- → Biến động (cách A) có sẵn 2 mốc cuối tháng/năm, khỏi nạp tạm.

## 4. An toàn dung lượng (3 chốt bắt buộc)
1. **Xin lưu bền** `navigator.storage.persist` → trình duyệt không tự xóa.
2. **Đo quota mỗi lần nạp + cảnh báo khi gần đầy** (vd >80%).
3. **Chỉ nạp vào RAM bộ đang xem + bộ so sánh** (giữ nhiều ở đĩa, không ngốn RAM).
- Dự phòng: IndexedDB bị chặn (ẩn danh) → báo rõ. Nén bộ cũ (chỉ giữ trường cần cho biến động): để dành, chưa làm.
- **Ước lượng:** ~20–40 MB/bộ → ~0,5–1,3 GB cho ~25–33 bộ; máy bàn đủ. **Đo chính xác khi có 1 file V3.**

## 5. Xử lý nạp nhầm
- File **khác ngày** đang chưa có → thêm bộ ngày đó; nếu **trùng ngày đã có** → hỏi "ghi đè?".
- File **nhầm Mã PGD** (khác 004820) → **chặn + báo** (không nạp địa bàn khác).
- File **sai định dạng / thiếu khối** → báo rõ khối thiếu, không nạp.

## 6. Nhiều máy
- Máy bàn cơ quan nạp chính. **CHỈNH (anh 29/12): số liệu ĐỒNG BỘ Drive như app cũ** → máy khác mở là có, không phải tự nạp lại. Đồng bộ **bản thô V3 đã nén** cho nhẹ Drive (~GB) + theo dõi dung lượng. Thư viện lệnh (D) cũng đồng bộ.

## 7. Phép thử (dữ liệu giả)
- Nạp file V3 giả đủ khối → tách bảng đúng số dòng; chỉ mục tra đúng.
- File thiếu khối / nhầm PGD / sai định dạng → chặn + báo đúng.
- Nạp ngày mới → thêm mốc; sang tháng → tự dọn ngày lẻ, giữ mốc cuối tháng.
- Đo & cảnh báo quota hoạt động.
- Đối chiếu tổng dư nợ / đếm KH với app cũ trên cùng data giả.

## 8. Phụ thuộc / còn mở
- **Cần 1 file V3 thật** để: lập **từ điển vị trí trường** chính xác + **đo dung lượng** thật.
- **✅ GL_VBSP "Cân đối tài khoản" xác nhận CÓ trong V3** (ảnh HTNV 29/12) — còn kiểm cột chi tiết (tài khoản + dư cuối Nợ/Có) khi dựng.
- **✅ Luồng kiểm tra học theo HTNV:** báo **bảng có/không + số dòng + ẢNH HƯỞNG khi thiếu** (vd PLKT 0 dòng → ảnh hưởng chỉ tiêu LĐ GQVL); lưu **nhiều kỳ/mốc**; mốc so sánh **cuối tháng trước + cuối năm trước tự tính**.
- V3 đủ **tên vợ/chồng, SĐT, số TK phụ** cho tra cứu không.

## 9. Tiêu chí hoàn thành M0
Nạp được file V3 thật → kiểm tra đúng → tách bảng + chỉ mục → lưu bền nhiều mốc + tự dọn cuối tháng → cảnh báo quota → sẵn sàng cho M1. Chặn đúng các trường hợp nạp nhầm.
