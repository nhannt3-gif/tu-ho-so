# CHỐT PHÂN TÍCH YÊU CẦU — App mới (Tủ hồ sơ dựng lại)

> Bản gom toàn bộ quyết định đã thống nhất, **tính đến 29/12/2026**. Trạng thái: **đang phân tích yêu cầu — CHƯA viết code** (chỉ code khi anh Nhân nhắn "code"). Chi tiết dài ở `docs/KE_HOACH_APP_MOI.md`; đặc tả mốc ở `docs/DAC_TA_M1_TRA_CUU.md`.

## A. Tầm nhìn & phạm vi — ĐÃ CHỐT
- App mới = **"HTNV cá nhân"** tối ưu theo nhu cầu CBTD địa bàn; **dựng lại từ đầu**, thay dần app cũ rồi bỏ.
- **App cũ giữ Mẫu 31, không đổi**, chạy song song tới khi app mới thay được.
- **Tách app cũ thành 2 app:** ① **Số liệu** (máy bàn cơ quan là chính; **bỏ bản điện thoại**) · ② **Mini app** = Văn bản + Ghi chú + Scan CCCD (chạy máy + điện thoại).
- **Code mới hoàn toàn**; **nghiệp vụ theo app cũ qua đặc tả + đối chiếu** (app cũ = đáp án, KHÔNG chép code).
- Học **nghiệp vụ & giao diện** của HTNV; **cách lưu làm theo hướng riêng** (xem C).

## B. Nguồn dữ liệu — ĐÃ CHỐT
- **CHỈ dựa V3:** app nạp **1 file V3/ngày** (anh chạy câu V3 trên console TTBC, SELECT, xuất file). **Không viết lệnh rời**; cần thêm trường → **chỉnh chính câu V3**.
- **Nguồn sự thật = HTNV; KHÔNG nối thẳng Oracle; không dùng credential** — chỉ nạp file xuất ra.
- **✅ V3 đầy đủ như live Oracle (anh 29/12):** theo HTNV, file V3 **đảm bảo đầy đủ dữ liệu như Oracle trực tiếp** → app mới dựa V3 là đủ, không lo thiếu trường; chỉ cần kiểm **vị trí cột** khi có 1 file thật.
- V3 **đã có sẵn `GL_VBSP` (sổ cái) + `HSBT` (bút toán)** (⚠ kiểm cột khi có file).
- **Dư nợ / nguồn vốn / tiền mặt / tiền gửi lấy CHUẨN từ sổ cái GL** (theo loại tài khoản) — **không cộng từ món vay**; số theo món chỉ để **đối chiếu** (anh chốt 29/12 cho M2 giao ban).
- **Số liệu truy vấn lại được = không quý**; **quý = khai tay / ghi chú / văn bản / scan / chấm điểm**.
- Mã sản phẩm: **105 = tiết kiệm tổ viên, 104 = tổ trưởng**.

## C. Lưu trữ & offline — ĐÃ CHỐT
- **Nguồn data & Drive (anh làm rõ 29/12):** "offline" chỉ nghĩa là **không nối Oracle live như HTNV** (data từ file V3). **Drive ưu tiên LUÔN kết nối**, đồng bộ liên tục; mạng rớt tạm vẫn xem/ghi được rồi đồng bộ lại (ngoại lệ).
- **Tranh chấp:** **"1 nơi sửa" khóa mềm qua Drive là chính** (máy bàn là nơi sửa chính) + phao "giữ cả hai + ⚠" cho lúc cả 2 rớt mạng (hiếm). CCCD lên Drive **không mã hóa** (như app cũ).
- **Lưu NHIỀU MỐC** (anh 29/12): cuối năm + cuối tháng trước + các ngày trong tháng anh nạp; **tự dọn cuối tháng** (giữ mốc cuối tháng, bỏ ngày lẻ). 3 chốt an toàn: xin lưu bền + đo quota cảnh báo đầy + chỉ load RAM bộ đang xem/so sánh. Đo dung lượng chính xác sau.
- **IndexedDB** (chia ngăn theo tầng) + **nạp RAM có chỉ mục** → tra tức thì. (App cũ đã phải chuyển localStorage→IndexedDB; app mới dùng IndexedDB ngay từ đầu.)
- **Mẫu biểu / báo cáo / dashboard: tính khi cần, không lưu sẵn.**
- **✅ CHỈNH (anh 29/12): TOÀN BỘ đồng bộ Drive như app cũ** — số liệu (C) + ghi chú/văn bản (B) + ảnh CCCD (A) + thư viện lệnh (D) đều lên Drive; máy nào mở cũng có, khỏi nạp lại. Phân tầng giờ chỉ để xử lý khác nhau: **số liệu nén** (nhẹ Drive ~GB), **ảnh CCCD đề xuất mã hóa** (chờ chốt).
- **Cơ chế đồng bộ: 1 đường duy nhất, an toàn**, chịu 2 máy cùng lúc (ghi thêm không đè, xóa=tombstone → không suy xóa từ "thiếu" như app cũ, nhãn thời gian thông minh, gộp union, **giữ cả hai khi tranh chấp**, rời ổ cắm: Drive nay → máy chủ nội bộ sau).

## D. Công nghệ — ĐÃ CHỐT (anh duyệt 29/12)
- **Web app, JavaScript hiện đại** (ES module, class, async) — **không build, không npm**; mở là chạy; đóng gói **PWA** sau không đổi code.
- Thư viện đã duyệt: **SheetJS** đọc/ghi `.xlsx`; **in/PDF bằng trình duyệt**.

## E. Mẫu biểu — ĐÃ CHỐT
- **Mức A "chỉn chu":** bảng nội bộ nhưng **in A4 dùng được thực tế** (không gò khuôn chính thức cứng). Có tiêu đề/đơn vị/kỳ-ngày/người lập/chỗ ký; cột gọn, dòng tổng, ngắt trang chuẩn.
- **Mọi mẫu: xem trên màn + in đúng A4** (CSS `@page A4`, dọc/ngang tùy mẫu).
- **Không dựng trước, không sa đà** — làm **theo yêu cầu**, cần mẫu nào làm chuẩn mẫu đó; **đa số mẫu đã chuẩn ở app cũ → lấy khuôn app cũ làm đáp án**.
- **✅ NGUYÊN TẮC MẪU BIỂU (anh 29/12):** mỗi mẫu biểu **làm chuẩn 1 LẦN** (khuôn tham số hóa trong thư viện mẫu dùng chung); sau này **mỗi chỗ cần chỉ GỌI + truyền tham số** (tổ/kỳ/điểm…). Sửa khuôn 1 chỗ → mọi nơi gọi cập nhật theo. Không copy khuôn nhiều bản (xem KE_HOACH sổ tay E1/E6).

## F. Giao diện — ĐÃ CHỐT (học HTNV, xem KE_HOACH §17)
- **3 phần:** trái cây cấp (PGD→Hội→Xã→ĐGD→Tổ→KH) · giữa ô tìm + lưới · phải chi tiết KH.
- **Ô tìm thông minh** (1 ô): tự nhận CCCD / mã KH / số TK / tên; tìm tên **bỏ dấu, gần đúng**, quét KH + vợ/chồng + tổ trưởng.
- **Lọc đa chiều:** Xã/Hội/ĐGD/Tổ/Cán bộ/Chương trình.
- **Bộ cột lưới chuẩn** (giữ như HTNV) + sắp xếp/ẩn cột/dòng tổng.

## G. Máy & lộ trình — ĐÃ CHỐT
- Máy: **máy bàn cơ quan = máy chính nạp**; laptop phụ; máy nhà đôi khi.
- Lộ trình: **M0 nền → M1 tra cứu → M2 giao ban + biến động → M3 in.**
- **Biến động = cách A** (nạp thêm bộ data mốc cuối tháng/năm trước để so, không ôm lịch sử).
- **Đặc tả M1 (Tra cứu KH/tổ): đã duyệt** (`docs/DAC_TA_M1_TRA_CUU.md`).

## G2. Mini app ② (đồng hành) — ĐÃ CHỐT
- **1 khung chung** (danh bạ khách nhẹ + điều hướng + lưu/đồng bộ) → **3 phân hệ cắm vào**: Văn bản · Ghi chú · Scan CCCD; dựng khung trước, làm dần.
- **Scan CCCD: ưu tiên QUÉT QR** (CCCD gắn chip — nhẹ/chính xác/offline); **OCR ảnh chỉ dự phòng** cho CCCD cũ.
- **Ảnh + dữ liệu CCCD = đồng bộ Drive như app cũ** (đề xuất mã hóa — chờ chốt).
- **Danh bạ khách nhẹ** (app số liệu xuất): mã KH + tên + tổ + xã, **không kèm CCCD**.
- Chạy máy + điện thoại (web/PWA).
- **Scan CCCD kế thừa app cũ** (jsQR + MRZ + Tesseract OCR dự phòng **chỉ trên máy tính** + báo trùng CCCD), viết lại sạch.
- **Văn bản:** loại/số hiệu/trích yếu/hạn+nhắc/PDF; **PDF đồng bộ Drive** để xem điện thoại (lưu ý dung lượng → nén/chọn). **Ghi chú:** gắn khách/tổ/địa bàn. Metadata tầng B.
- **Điện thoại: xem + thêm/sửa.** **Nhập dữ liệu Văn bản/Ghi chú từ app cũ 1 lần.**

## G3. M4 · KTGS + Kế hoạch — ĐANG PHÂN TÍCH (anh nêu 29/12, chi tiết KE_HOACH §18)
- App cũ nhiều công sức (đáp án: BAN_GIAO_KTGS). App mới **giữ nghiệp vụ, tối ưu theo V3**: KTGS **đọc thẳng số liệu mốc V3**, bỏ lớp ghép Mẫu 31+BC+105 nhiều file → gọn hẳn.
- **Kế hoạch:** mẫu MỚI → dựng lại khuôn in; nghiệp vụ lập lịch/phân bổ tổ **không đổi**.
- **Cách lưu KH kiểm tra: thiết kế lại** — tầng B quý, đồng bộ Drive, theo sự kiện; tách (a) kế hoạch (b) bộ mẫu (c) kết quả từng lần. Bỏ lệ thuộc localStorage như app cũ.

## H. CÒN MỞ (bàn tiếp)
- **✅ M1 đã chốt 3/4 câu (29/12):** chi tiết KH = **panel phải + mở rộng**; cán bộ phụ trách = **chưa cần**; **V3 đầy đủ như Oracle** (chỉ kiểm vị trí cột). Còn: sản phẩm nào hiện ngoài 105/104 (chờ file).
- **Kiểm khi có file V3:** khối `GL_VBSP` đủ cột (tài khoản + dư cuối Nợ/Có)? + vị trí cột các trường.
- **✅ TÊN APP (anh 29/12): "Tủ hồ sơ V2"** — giữ tên cũ + V2. Thư mục Drive **RIÊNG "Tủ hồ sơ V2"** (tách khỏi "Tủ hồ sơ" app cũ → không ghi đè — giải quyết luôn câu Drive riêng). Thư mục code: `tuhoso-v2/` (hoặc `app2/`) cùng repo. Số bản khởi đầu `0.1.0`.
- **M4 KTGS:** chờ mẫu KH mới; KTCT dấu hiệu gộp M4 hay tách; cấu trúc lưu chi tiết.
- Khai tay nào thật sự cần (điểm/ấp/Hội/ghi chú/scan).
- Khi nào bắt đầu "dọn" app cũ.

## I. Bước kế tiếp đề xuất
- Mockup giao diện M1 (tĩnh, dữ liệu giả) để anh "thấy" trước khi code — **đang chờ anh**.
- Hoặc bàn tiếp các vấn đề anh gợi ý.
