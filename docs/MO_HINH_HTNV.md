# MÔ HÌNH HTNV — đọc ngược "cách lấy báo cáo" để học theo (app mới)

> **Mục đích:** học theo HTNV để dựng app mới (mục 16 `KE_HOACH_APP_MOI.md`). Ghi **cách lấy** từng báo cáo ở mức **nghiệp vụ** (nguồn → lọc → công thức).
> **Giới hạn:** KHÔNG có mã nguồn HTNV.exe. Nguồn phân tích: **câu lệnh V3** (anh gửi 29/12) + **cách app cũ xử lý** + báo biểu. Phần suy luận có ghi "(suy luận)".
> **Đã kiểm (29/12):** file `HTNV.exe` anh gửi là **Launcher/Updater** (.NET, chỉ có chuỗi Launcher/Manifest/Payload/Download; 0 SQL, 0 công thức nghiệp vụ) — nó **tải app thật từ server rồi chạy**. Logic báo cáo/SQL/công thức nằm ở **payload tải về**, KHÔNG có trong file này. Không tự tải payload (hạ tầng nội bộ + ngoài ranh giới). → Học cách lấy báo cáo qua: **báo biểu HTNV xuất ra** (CLT02/BC0437…) + câu lệnh V3 + (nếu có) thư mục cài HTNV thật sau cập nhật.
> **Bảo mật:** chỉ ghi mô tả chức năng/công thức bằng từ nghiệp vụ; **KHÔNG chép tên bảng/cột Oracle thô / SQL** (repo công khai). Chi tiết kỹ thuật thô giữ cục bộ + thư viện lệnh.
> Trạng thái: đang lập dần (29/12/2026). Chưa code.

---

## 1. Cách HTNV lấy DỮ LIỆU NỀN (1 lần xuất theo kỳ)

HTNV/TTBC xuất **1 gói dữ liệu cho 1 Mã PGD + 1 Ngày báo cáo**, gồm nhiều khối (phân theo loại bản ghi). Điểm chung:

- **Tự nhận kỳ THÁNG hay NGÀY:** nếu đã có bản chốt tháng cho ngày báo cáo → lấy nguồn **chốt tháng**; chưa có → lấy nguồn **kỳ ngày (daily)**. 1 câu lệnh chạy được cả hai.
- Mọi khối đều lọc theo **Mã PGD + Ngày báo cáo**.

| Khối | Nguồn (nghiệp vụ) | Lọc chính | Nội dung chính |
|---|---|---|---|
| **Tín dụng (món vay)** | Hồ sơ khế ước | Món **đang mở** HOẶC **có phát sinh trong kỳ** (giải ngân / thu nợ thường / thu nợ QH > 0) | Khách + tổ + món + CT + ngày + lãi + dư nợ (thường/QH/khoanh) + phát sinh tháng + lũy kế + ngày GD xã |
| **Tài khoản (CASA)** | Tài khoản thanh toán/tiết kiệm | Trạng thái hoạt động; gắn mã tổ | Số dư theo **sản phẩm** (gồm 105 tổ viên / 104 tổ trưởng — suy luận theo mã sản phẩm) |
| **Tiền gửi (HSTG)** | Sổ tiết kiệm có kỳ hạn | Trạng thái A, số dư > 0 | Số TK, seri, sản phẩm, số dư |
| **Phân kỳ (KHTN)** | Kế hoạch trả nợ | Món đang mở, còn gốc đến hạn chưa trả | Ngày đến hạn, gốc đến hạn / đã trả |
| **Chỉ tiêu (CT_VBSP)** | Chỉ tiêu kế hoạch | Cấp tổng hợp | Mã chỉ tiêu, giá trị |
| **Sổ cái (GL)** | Kế toán | Theo ngày BC | TK, dư đầu/cuối, phát sinh nợ/có |
| **Bút toán (HSBT)** | Giao dịch rút/nộp | Theo ngày BC | Ngày GD, số BT, TK nợ/có, số tiền, ghi chú |
| **Danh mục** | Danh mục mã + sản phẩm | — | Để đọc đúng mã (chương trình, sản phẩm…) |
| **Chuyên đề** | HSSV, giải ngân KH, XKLĐ, phụ lục KT, KH doanh nghiệp, NQ11 | Gắn món đang mở | Thông tin bổ sung theo chuyên đề |
| **Thông tin PGD (META)** | Danh mục PGD | 1 dòng | Mã, chi nhánh, tên, tỉnh, địa chỉ, ngày BC |

**Ghép (join) nghiệp vụ:** món → khách (bản mới nhất, ưu tiên trạng thái 'A') → tổ (chỉ **tổ TK&VV loại '01'**, bản mới nhất) → PGD; xã lấy theo **6 ký tự đầu mã địa phương của khách**, thôn theo mã địa phương.

---

## 2. Cách lấy TỪNG BÁO CÁO (dựng từ dữ liệu nền)

> Bài học lớn: hầu hết báo cáo = **cùng 1 nền tín dụng**, chỉ khác **bộ lọc + cách gom + công thức**. ⇒ app mới nạp 1 nền rồi **tự dựng báo cáo**, không cần nhiều file.

| Báo cáo | Cách lấy (nguồn → lọc → tính) |
|---|---|
| **Mẫu 31 (HSTDCT)** | = khối Tín dụng, gần như trực tiếp (mỗi dòng 1 món) |
| **Sao kê TK 105 / 104** | Khối CASA, lọc theo **mã sản phẩm 105 (tổ viên) / 104 (tổ trưởng)**; gom theo tổ/khách |
| **Nợ quá hạn** | Tín dụng, lọc **dư nợ QH > 0** |
| **Nợ khoanh** | Tín dụng, lọc **dư nợ khoanh > 0** + ngày hết hạn khoanh |
| **Món KHĐ N tháng (mẫu 14)** | Tín dụng + **ngày giao dịch gần nhất**, lọc món không hoạt động ≥ N tháng |
| **Tổng dư nợ theo CT** | Tín dụng, **gom theo chương trình × thôn/xã**, cộng dư nợ + đếm KH |
| **Phân kỳ (NOXH)** | Khối Phân kỳ, lấy kỳ tới + số tiền đến hạn |
| **Chấm điểm/xếp loại tổ (CLT02 — Mẫu 02/CLT)** | **KHÔNG nằm trong gói nền** — báo biểu riêng theo tháng. Công thức 5 tiêu chí: tham gia GD 20 · thu nợ gốc 15 · thu lãi 20 · tiền gửi · nợ quá hạn 30 → tổng điểm → Tốt/Khá/TB/Yếu. App cũ đọc file + ghép tổ theo Hội + tên tổ trưởng |
| **KTGS BC0437 / BC0438** | Báo biểu riêng: tổ TK&VV do HĐT quản lý / ủy thác theo xã × hội; xếp loại tổ theo công thức từ cột điểm |

**Quy tắc kỳ (app cũ, anh chốt 23/10):** số liệu tổ (dư nợ, tổ viên, QH, khoanh, lãi tồn, tiết kiệm) lấy **theo NGÀY** (nền tín dụng); **chấm điểm tổ theo THÁNG** (CLT02/BC0437).

---

## 3. Bài học cho app mới

1. **1 file nền đầy đủ theo ngày** (V3) → tự dựng gần hết báo cáo bằng **lọc + gom + công thức**, không cần nạp nhiều file.
2. Báo cáo HTNV **không giữ** phần chấm điểm (CLT02) và một số KTGS (BC0437/0438) trong gói nền → cần **lệnh/báo biểu phụ theo tháng** (thư viện lệnh).
3. App mới có thể **tự tính lại** theo công thức HTNV (vd chấm điểm tổ) từ nền — nếu nền đủ dữ kiện; tiêu chí thiếu (tham gia GD) → đọc báo biểu phụ / khai.
4. Cần **danh mục** (sản phẩm, chương trình) đi kèm để đọc đúng mã.

---

## 4. Còn mở / cần anh cung cấp dần
- Mã sản phẩm CASA nào = 105 / 104 (xác nhận).
- File mẫu **CLT02, BC0437, BC0438** để em đọc đúng công thức/bố cục.
- Ảnh/menu các **phân hệ HTNV** (Tín dụng · Kế toán · Kiểm tra nội bộ · Hồ sơ NOXH · Hành chính) → học khung chức năng.
- Báo biểu anh **hay dùng nhất** để ưu tiên dựng trước.
