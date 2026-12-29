# ĐẶC TẢ NGHIỆP VỤ — M1: TRA CỨU KHÁCH HÀNG / TỔ (app mới)

> Trạng thái: **đặc tả (chưa code)**. Thuộc KE_HOACH_APP_MOI.md §8 (lộ trình) · §17 (giao diện học theo HTNV).
> Nguồn nghiệp vụ: HTNV (màn tra cứu tín dụng) + app cũ (đáp án đối chiếu). Nền dữ liệu: V3 theo ngày.
> Chỉ mô tả chức năng — KHÔNG schema/SQL thô (repo công khai).

## 1. Mục tiêu & phạm vi
**Mục tiêu:** từ 1 bộ data V3 của 1 ngày, CBTD tra cứu tức thì mọi khách/tổ trên địa bàn, xem đủ thông tin để làm việc (hỏi khách, giao ban, soát hồ sơ).

**Trong phạm vi M1:**
- Ô tìm thông minh (tên / mã KH / CCCD / số TK).
- Lọc đa chiều theo địa bàn & tổ chức (Xã/Hội/ĐGD/Tổ/Cán bộ/Chương trình).
- Lưới danh sách khách–món (bộ cột chuẩn).
- Trang chi tiết 1 khách (hồ sơ + tổ/Hội + món vay + tài khoản).
- Tra cứu & xem nhanh 1 tổ.
- Xuất Excel danh sách đang xem.

**Ngoài phạm vi M1 (để mốc sau):** in khuôn mẫu (M3), giao ban/biến động (M2), chấm điểm, kiểm tra dấu hiệu, kế toán cân đối (đọc sau khi có GL).

## 2. Dữ liệu nền dùng ở M1
- **Bắt buộc:** khối **tín dụng** (khách + tổ + món + chương trình + dư nợ thường/QH/khoanh + lãi tồn + ngày giải ngân/đến hạn + địa bàn) và khối **tài khoản** (số dư theo sản phẩm, gồm **105/104**).
- **Danh mục** (để hiển thị tên thay mã): xã/thôn, Hội đoàn thể, điểm giao dịch, chương trình, sản phẩm.
- Nạp 1 lần → **chuẩn hóa sẵn** cột **tên-không-dấu** (KH, vợ/chồng, tổ trưởng) để tìm nhanh.
- *(Chưa cần GL ở M1; dư nợ hiển thị lấy theo món — ghi rõ "theo món". Số cân đối chuẩn để mốc kế toán sau.)*

## 3. Bố cục màn hình (theo §17 — khuôn HTNV, làm web hiện đại)
```
┌───────────┬──────────────────────────────────┬───────────────┐
│ CÂY CẤP    │ [ Ô TÌM THÔNG MINH            🔍 ] │  CHI TIẾT KH   │
│ PGD        │ [bộ lọc: Xã▾ Hội▾ ĐGD▾ Tổ▾ CB▾ CT▾]│  (khi chọn 1   │
│ └ Hội      │ ┌──────────────────────────────┐ │   dòng ở lưới) │
│   └ Xã     │ │  LƯỚI DANH SÁCH (bộ cột §4.3)│ │               │
│     └ ĐGD  │ │  … khách / món …             │ │               │
│       └ Tổ │ └──────────────────────────────┘ │               │
│            │ [Σ tổng dòng · Xuất Excel]       │               │
└───────────┴──────────────────────────────────┴───────────────┘
```
- Trái: cây cấp địa bàn (bấm = lọc nhanh phạm vi). Thu gọn được trên màn nhỏ.
- Giữa: ô tìm + bộ lọc + lưới + dòng tổng.
- Phải: chi tiết khách đang chọn (hoặc mở trang riêng).

## 4. Chi tiết chức năng

### 4.1 Ô tìm thông minh (1 ô, tự nhận kiểu)
| Người dùng gõ | App hiểu là | Cách khớp |
|---|---|---|
| 12 chữ số | **CCCD** | khớp đúng; thử cả 9 số (CMT cũ), có cắt khoảng trắng |
| chuỗi số ngắn / có tiền tố TK | **mã KH hoặc số TK** | khớp mã KH; khớp số TK (cả TK phụ, biến thể ghép tiền tố) |
| có chữ cái | **tên** | **bỏ dấu + gần đúng (chứa)**, quét tên KH + tên vợ/chồng + tên tổ trưởng |
- Bỏ dấu bằng `normalize('NFD')` + bỏ ký tự dấu; không phân biệt HOA/thường.
- Gõ xong hiện kết quả ngay trong lưới (lọc trực tiếp bộ data trong máy → tức thì).

### 4.2 Lọc đa chiều (combo/cây, kết hợp được nhiều lớp)
Xã · Hội đoàn thể · Điểm giao dịch · Tổ · Cán bộ phụ trách · Chương trình · (tùy chọn) chỉ còn dư nợ / chỉ có nợ quá hạn.
- Chọn trên cây cấp = đặt nhanh Xã/ĐGD/Tổ tương ứng.
- Các lớp lọc **cộng dồn** (AND); hiện "đang lọc: …" + nút xóa lọc.

### 4.3 Lưới danh sách — BỘ CỘT CHUẨN (giữ như HTNV, CBTD quen)
`Xã · Thôn · Hội · Tổ · Tổ trưởng · Mã KH · Tên KH · CCCD · Số món · Chương trình · Dư nợ thường · Nợ quá hạn · Nợ khoanh · Lãi tồn · Số TK · Số dư 105 · Mức vay · Ngày giải ngân · Ngày đến hạn`
- 1 dòng = 1 món vay của 1 KH (KH nhiều món → nhiều dòng).
- Cho: **sắp xếp** mọi cột, **ẩn/hiện cột**, **lọc nhanh trong cột**, dòng **tổng** (cộng dư nợ/QH/khoanh/lãi, đếm KH/tổ).
- Bấm dòng → mở chi tiết KH (4.4).

### 4.4 Trang chi tiết 1 khách
- **Hồ sơ:** tên, CCCD, ngày sinh, SĐT, vợ/chồng (tên + CCCD), địa chỉ.
- **Tổ chức:** tổ, tổ trưởng, Hội đoàn thể, xã/thôn, điểm GD, cán bộ phụ trách.
- **Bảng món vay:** mỗi món = chương trình, số món, mức vay, dư nợ thường/QH/khoanh, lãi tồn, ngày giải ngân, ngày đến hạn, trạng thái.
- **Bảng tài khoản:** sản phẩm (105/104/…), số TK, số dư, trạng thái.
- (Chuẩn bị chỗ cho mốc sau: lịch sử giao dịch, cảnh báo dấu hiệu, phân kỳ trả nợ.)

### 4.5 Tra cứu tổ (xem nhanh 1 tổ)
- Từ cây/ lọc chọn 1 tổ → hiện: tổ trưởng, Hội, xã, **số tổ viên**, **tổng dư nợ / QH / khoanh**, **lãi tồn**, **số dư 105 của tổ**, danh sách KH trong tổ.
- (Chấm điểm tổ để mốc sau.)

### 4.6 Xuất Excel
- Xuất đúng **danh sách đang lọc/sắp xếp** (giữ cột đang hiện) ra `.xlsx`. Không gửi dữ liệu ra ngoài máy.

## 5. Nghiệp vụ tính toán ở M1
- **Dư nợ/QH/khoanh, lãi tồn:** lấy theo món từ nền (hiển thị "theo món"). Lãi (nếu cần ước) dùng công thức đã học: `dư nợ × lãi suất × số ngày / 36500`, nợ quá hạn ×1,3. *(Số dư nợ chuẩn theo sổ cái để mốc kế toán.)*
- **Số dư 105:** tổng số dư tài khoản sản phẩm 105, gắn theo tổ/khách.
- Hiển thị tên thay mã qua danh mục.

## 6. Ranh giới & nguyên tắc
- Không sửa dữ liệu nền; M1 chỉ đọc + lọc + hiển thị + xuất.
- Mọi tính toán nêu rõ **theo món** hay **theo sổ cái** (tránh nhầm số kế toán).
- Dữ liệu nằm trong máy → tra tức thì, không gọi mạng.

## 7. Phép thử (đối chiếu app cũ = đáp án)
- Dùng **dữ liệu giả** (`tests/`), không dữ liệu thật.
- Tìm: gõ tên có dấu / không dấu / HOA đều ra; CCCD 12 & 9 số; mã KH; số TK.
- Lọc: Xã/Hội/ĐGD/Tổ/Cán bộ/Chương trình cho đúng tập con; dòng tổng cộng khớp.
- Chi tiết KH: số món, dư nợ, 105 khớp nền.
- Đối chiếu tổng dư nợ/đếm KH với kết quả app cũ trên cùng bộ data giả.
- Xuất Excel: đủ dòng/cột đang hiện.

## 8. Phụ thuộc / câu hỏi còn mở (cập nhật 29/12)
- **✅ V3 đầy đủ như live Oracle (anh 29/12):** theo HTNV, file V3 **đảm bảo đầy đủ dữ liệu như Oracle trực tiếp** → yên tâm V3 có đủ trường (gồm tên vợ/chồng, SĐT, số TK phụ). **Chỉ còn kiểm VỊ TRÍ cột** để lập từ điển vị trí trường (khi có 1 file thật) — không còn lo thiếu dữ liệu.
- **✅ Giao diện chi tiết KH (anh 29/12): PANEL BÊN PHẢI + nút mở rộng ra trang riêng** (tra nhanh không rời lưới; mở rộng khi xem kỹ/in).
- **✅ Cán bộ phụ trách (anh 29/12): CHƯA CẦN** hiển thị/lọc theo cán bộ (địa bàn chủ yếu là anh) — để mốc sau nếu cần.
- *(Còn mở)* Sản phẩm khác ngoài 105/104 có cần hiện riêng không — xác nhận khi gặp trong file.

## 9. Tiêu chí hoàn thành M1
Nạp 1 file V3 → tìm được bất kỳ khách bằng tên/mã/CCCD/TK; lọc đủ 6 chiều; lưới đúng bộ cột + tổng; chi tiết KH & tổ đủ thông tin; xuất Excel; đối chiếu khớp app cũ trên data giả.
