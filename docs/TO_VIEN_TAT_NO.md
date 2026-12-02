# CÁCH APP TÍNH TỔ VIÊN ĐÃ TẤT NỢ NHƯNG VẪN CÒN TRONG TỔ (theo Mẫu 31) — gửi TK 1

> TK 2 soạn 02/12/2026 theo yêu cầu anh Nhân: *"em gửi cho TK 1 cách tính các hộ vay đã tất nợ theo Mẫu 31 nhưng vẫn còn tính là thành viên trong tổ"*.
> Căn cứ đã chốt: **QT-01…QT-05, QT-18** (`docs/QUY_CHUAN_KIEN_TRUC.md` mục 4) và **QT-C-14** (`docs/QUY_TAC_SO_LIEU.md`). Đây là cách app **đang chạy** (bản 3.591). Tài liệu không có dữ liệu thật.
> Kết quả kiểm trên file thật 30/09/2026: app khớp Mẫu 01/TV của TW **18.816 / 18.816 thành viên, 370 / 370 tổ** (cả tổng tổ viên lẫn tổ viên có dư nợ).

## 1. Hiểu Mẫu 31 trước khi đếm

| Điều | Nội dung | Luật |
|---|---|---|
| Mỗi dòng là gì | 1 món vay (khế ước). Mẫu 31 chứa **cả các món đã tất nợ trong năm** | QT-01 |
| "Mã tổ" trên dòng | Là **tổ lúc vay**. Món đã tất toán vẫn mang mã tổ cũ, kể cả khi hộ đã ra khỏi tổ | QT-01 |
| Dấu hiệu hộ còn trong tổ | **TK 105** (sổ tiết kiệm tổ) **còn gắn mã tổ** đó | QT-03 |
| Dòng lặp | Một khách có nhiều sổ TK 105 → có dòng phụ (không có số khế ước). Dòng phụ cũng xét TK 105 | — |

Cột Mẫu 31 app dùng (so khớp tên cột không dấu, chữ thường):

| Trường | Tên cột Mẫu 31 |
|---|---|
| mã khách | `Mã khách hàng` |
| mã tổ | `Mã tổ` |
| khế ước | `Mã món vay` / `Số khế ước` |
| trạng thái món | `Tình trạng món vay` (`CLOSE` = đã đóng) |
| giải ngân | `Số tiền giải ngân` / `Tổng giải ngân` |
| dư nợ | `Tổng dư nợ` |
| lãi tồn | `Lãi tồn trong hạn` + `Lãi tồn quá hạn` |
| sổ TK 105 | `Số tiết kiệm 105` |
| số dư TK 105 | `105 ngày BC` / `Số dư tiền gửi 105` |

## 2. Thuật toán (từng khách, xét theo các món của khách)

**Định nghĩa phụ:**
- **Món đã đóng** = `Tình trạng món vay` = `CLOSE` **và** dư nợ = 0 **và** lãi tồn = 0.
- **Món hủy** = `CLOSE` + giải ngân = 0 + dư nợ = 0 + lãi tồn = 0 → **bỏ hẳn**, không tính gì (QT-05).
- **Món chưa giải ngân** = khác `CLOSE`, giải ngân = 0, dư nợ = 0 → **vẫn là tổ viên** như TW (QT-18; file thật T9: 21/21 khách chưa giải ngân có trong 01/TV). **Không** coi là tất nợ.
- **Tổ thật** = mã tổ khác rỗng, khác `0` / `0000000` (mã tổ toàn số 0 = sổ không gắn tổ).
- **Còn TK 105** = có số sổ TK 105, hoặc số dư TK 105 > 0 (xét cả dòng món vay lẫn dòng phụ của khách).

**Các bước:**
1. Gom mọi dòng theo **mã khách**.
2. **Khách còn ít nhất 1 món chưa đóng** (còn dư nợ hoặc còn lãi tồn):
   - Khách là tổ viên của **tổ có món chưa đóng** (QT-02).
   - Món **đã đóng ở tổ khác** (tổ cũ) chỉ là lịch sử → khách **ra khỏi tổ cũ**, lý do "chuyển sang tổ … (vay mới)" (QT-04). Không đếm ở tổ cũ.
3. **Khách đã đóng mọi món (tất nợ)** — đây là trường hợp anh hỏi:
   - Lấy các tổ thật của các món → nếu không có tổ thật (vay trực tiếp) → **không xét** tổ viên.
   - Nếu **có dòng nào của khách** mà **mã tổ thuộc các tổ đó và còn TK 105** → khách **VẪN LÀ TỔ VIÊN** của tổ đó (QT-03). Đây là "hộ tất nợ còn trong tổ".
   - Ngược lại → **đã ra khỏi tổ**, lý do:
     - còn TK 105 nhưng sổ nằm ở dòng không gắn tổ (mã tổ 0) → "tất nợ, TK 105 không còn gắn tổ";
     - không còn TK 105 → "tất nợ, đã đóng TK 105".
4. Mỗi mã khách tính **1 lần / tổ**; bỏ nhóm vay trực tiếp.

**Phân loại tổ viên không còn dư nợ gốc** (để hiện và để xét "cần cho ra"):

| Loại | Điều kiện | Ý nghĩa |
|---|---|---|
| còn lãi tồn | dư nợ gốc = 0, lãi tồn > 0 | **chưa tất nợ** (anh chốt) — vẫn là tổ viên, tô cam |
| còn TK 105 | dư nợ = 0, lãi = 0, còn TK 105 | tổ viên tất nợ **còn trong tổ** |
| cần cho ra | dư nợ = 0, lãi = 0, không TK 105 | đề xuất cho ra khỏi tổ |

## 3. Bù theo Mẫu 01/TV của TW (chỉ kỳ cuối tháng)

Mẫu 31 không có khách **TK 105 số dư 0 và không có món vay trong năm** (QT-06). Nên **tổng tổ viên** (QT-18):
- = tổ viên theo Mẫu 31 (mục 2)
- **+** người có trong **Mẫu 01/TV gần nhất** của TW còn ở tổ đó, **dư nợ 0**, mà Mẫu 31 kỳ này không có ở tổ đó.
- Kỳ **cuối tháng cùng tháng** với Mẫu 01/TV → bù đủ như TW (khách ghi ở ≥ 2 tổ thì tính ở mỗi tổ).
- Kỳ **theo ngày** (phiên) → **không bù**; nếu bù từ 01/TV tháng trước thì bỏ khách đã có món ở tổ khác (chuyển tổ).

## 4. Dùng số nào ở đâu (QT-C-14, anh chốt 31/10)

| Chỉ tiêu | Dùng cho | Hai bên |
|---|---|---|
| **Tổ viên còn dư nợ** (mã KH có dư nợ gốc > 0) | văn bản mẫu 08 ("… khách hàng còn dư nợ"), cột `so_tv_du_no` file đối chiếu | **phải khớp** |
| **Tổng tổ viên** (gồm tất nợ còn trong tổ + chưa giải ngân + bù 01/TV) | mẫu biểu tổ của app, quy mô tổ (QĐ 70: 20–100, phấn đấu 50–90), cột `so_tv` | theo cách app (mục 2–3); lệch với số cũ "còn dư nợ + tất nợ còn TK 105" của giao ban = **khác định nghĩa**, không phải lỗi |

## 5. Mã app tham chiếu (đọc thuật toán gốc)

- `slDanhRaTo(B, rows)` — `js/22-so-lieu.js`: mục 2 bước 2–3 (đánh dấu ra khỏi tổ + lý do).
- `slKUHuy` / `slKUChuaGN` — `js/22-so-lieu.js`: món hủy / chưa giải ngân.
- `toKhach`, `toTV` — `js/22g-to.js`: gom tổ viên theo khách.
- `tvChuan(t, K)` — `js/28-tv-tk.js` (cửa `KHO.tvChuan`): tổng tổ viên = Mẫu 31 + bù Mẫu 01/TV; phân loại có dư nợ / còn lãi tồn / còn TK 105 / cần cho ra.
- `tvDoiChieu(B)` — `js/28-tv-tk.js`: đối chiếu app ↔ Mẫu 01/TV (khớp · thiếu · thừa · cần cho ra · ở 2 tổ · còn lãi tồn).
- Phép thử chung: `tests/chung/truong_hop_mau.json` (QT-C-14) để script giao ban chạy cùng ca mẫu.
