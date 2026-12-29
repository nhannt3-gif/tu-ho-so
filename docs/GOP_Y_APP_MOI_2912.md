# Góp ý dựng lại app mới — TK 1, 29/12/2026 (app hiện tại 3.697)

> Anh 29/12: "Anh đang phân tích yêu cầu để dựng lại app mới hoàn toàn, em nên đọc tiếp và góp ý dùng bản cao nhất."
> Em hiểu "bản cao nhất" là: phương án tốt nhất, dùng **công nghệ bản mới nhất mà đã ổn định**. Nếu anh muốn nói điều khác (ví dụ chọn model AI), anh nói em sửa.
>
> **Đã đọc:**
> - 6 tháng mã và tài liệu của app hiện tại;
> - trên Drive của anh: `Ban_giao_Mau_31_IMSReport.md` (28/12) và `TTBC_SQL_Xuat_IMS_daily.txt` (29/12).
>
> **Chưa thấy:** tài liệu "yêu cầu app mới" riêng. Anh gửi link thì em đối chiếu từng yêu cầu.
>
> Tài liệu này không có dữ liệu khách. Đây là góp ý, **chờ anh duyệt**.

## 1. Nhận định gốc: điều gì đổi hẳn so với lúc dựng app cũ

1. **Nguồn số liệu đổi:**
   - Cũ: nạp 7–10 file Excel rời (Mẫu 31, Khoanh nợ, Nợ quá hạn, Tổ trưởng…). App phải đoán loại file, đoán kỳ, ghép cột; phần lớn bẫy trong nhật ký nằm ở đây.
   - Mới: **1 câu SELECT trên console IMSReport** xuất 1 file gồm mọi loại bản ghi (HSTD, CASA, HSTG, KHTN, KHGN, GL, HSBT, danh mục…). Mỗi bản ghi có mã loại và khóa chuẩn: số khế ước, mã KH, mã tổ, mã PGD, ngày báo cáo. 3.697 đã đi bước đầu theo hướng này (1 file thay bộ 3 file).
   - Hệ quả: app mới **không cần lớp đoán file**. Dữ liệu vào đã chuẩn hóa theo khóa của chính hệ thống, nên lõi dữ liệu nên được thiết kế lại theo khóa đó.
2. **Anh đã quen nghĩ bằng SQL.** Có từ điển 14 bảng, 272 cột, và nhu cầu "mini app query, lưu nhiều câu".
   - App mới nên có **SQL ngay trong máy**: anh viết câu hỏi trên dữ liệu đã nạp như ở console, nhưng chạy offline, nhanh, lưu được.
3. **Luật nghiệp vụ là tài sản lớn nhất của app cũ**, không phải giao diện:
   - khoảng 3.700 bản;
   - khoảng 365 phép thử dữ liệu giả;
   - bẫy đã ghi: kỳ ngày / tháng, 105, lãi tồn, tổ trực tiếp, khuôn in đã khóa…
   - Dựng lại mà bỏ những thứ này là trả lại từng lỗi một lần nữa.

## 2. Kiến trúc đề xuất

| Lớp | Đề xuất | Bản (kiểm npm 29/12) | Vì sao |
|---|---|---|---|
| **Lõi dữ liệu** | **SQLite chạy trong trình duyệt** (bản WebAssembly chính thức của sqlite.org), lưu bền bằng OPFS | `@sqlite.org/sqlite-wasm` 3.55.0 | Mỗi kỳ là các bảng thật (`hsku`, `hskh`, `casa`, `hsto`…) đúng tên cột IMS, nên **câu SQL anh viết ở console chạy gần như nguyên văn trong app**. Lọc, gộp, ghép bảng bằng SQL thay vì hàng nghìn dòng JS. OPFS ít bị xóa hơn IndexedDB và nhanh hơn nhiều. |
| Phân tích nặng (tùy chọn, sau) | DuckDB WebAssembly | 1.33.1 **(npm đang gắn nhãn "dev")** | Rất mạnh cho tổng hợp nhiều tháng, nhưng bản phát hành chưa ổn định, nên **chưa dùng ở bản đầu** |
| Ngôn ngữ | **TypeScript** + mô-đun ES (hết biến toàn cục) | `typescript` 7.1.2 | App cũ có 3.770 hàm chung và 98 chỗ "móc đè" (THAM_DINH TĐ2); kiểu dữ liệu bắt lỗi trước khi chạy |
| Đóng gói | **Vite** (1 lệnh ra bản tĩnh, vẫn chạy GitHub Pages + không mạng) | `vite` 8.4.6 | Vẫn là web tĩnh như cũ, không cần máy chủ |
| Đọc / ghi Excel | **SheetJS 0.20.3** (app cũ đã nâng, hết 2 lỗ hổng của 0.18.5) | — | Giữ thứ đã chạy ổn; **không dùng `xlsx` trên npm** (kẹt ở 0.18.5) |
| Phép thử | **Vitest** cho luật nghiệp vụ (chạy vài giây) + **Playwright** cho màn hình | `vitest` 5.1.2 · `@playwright/test` 1.66.1 | Hồi quy cũ mất khoảng 1 giờ vì luật và giao diện dính nhau. Tách ra thì luật thử trong vài giây. |
| Đồng bộ nhiều máy | **Nhật ký thay đổi** (DONG_BO_CHUAN mục 5, anh đã duyệt), làm **từ ngày đầu** | — | Không lặp lại 7 lỗi đồng bộ đã gặp |

**Điểm phải anh quyết:** luật hiện tại "ES5, không build, không npm" (CLAUDE.md, QUY_CHUAN mục 10).
- Áp nguyên luật này cho app mới thì phải bỏ TypeScript và Vite.
- Em khuyên **đổi luật cho app mới**: bản phát hành vẫn là file tĩnh, nhưng mã nguồn có bước dựng.

## 3. Năm điều phải làm khác app cũ (bài học thật, có bằng chứng)

1. **Dữ liệu khách không đưa lên Drive ở dạng đọc được.**
   - Chính tài liệu anh viết (`Ban_giao_Mau_31_IMSReport.md` mục 9): "Dữ liệu khách hàng (tên, CCCD, dư nợ) là nhạy cảm → giữ trên máy cơ quan, không đưa lên mạng".
   - App cũ đang đồng bộ sổ số liệu và bảng Mẫu 31 lên Drive cá nhân dạng JSON / Excel đọc được.
   - App mới: **mã hóa trước khi đẩy** (Web Crypto AES-GCM, khóa từ mật khẩu anh đặt, chỉ nằm trong máy). Hoặc số liệu khách **chỉ ở máy**, Drive chỉ giữ văn bản / cấu hình.
2. **Một cửa dữ liệu, có kiểu:** giữ ý tưởng hay nhất của app cũ là cửa `KHO`, nhưng thành mô-đun có kiểu, mọi màn đọc qua đó. Kiểm tự động để không màn nào đọc thẳng bảng.
3. **Phát hành 2 kênh** (THAM_DINH Đ-A), áp từ đầu:
   - anh dùng bản đã thử;
   - bản đang làm ở kênh thử;
   - bộ đệm theo bản, xóa bản cũ (tránh TĐ1).
4. **Nghiệm thu bằng đối chiếu từng đồng:**
   - mỗi màn / báo cáo của app mới chạy cùng bộ dữ liệu giả với app cũ, số phải khớp;
   - với file thật, anh đã làm được kiểu này ở 3.697: khớp từng đồng, 25.859 KU;
   - đây là "phép thử chuyển đổi". Màn nào khớp mới được tắt bên app cũ.
5. **Không làm 1 lần rồi bỏ app cũ (big-bang).** Dựng app mới **song song** theo từng khối. App cũ vẫn chạy cho đến khi khối tương ứng bên mới khớp số và anh duyệt.

## 4. Thứ tự dựng đề xuất (mỗi bước có bản chạy được)

| Bước | Nội dung | Xong khi |
|---|---|---|
| 0 | Chốt yêu cầu: danh sách màn / báo cáo **anh dùng thật** (lấy từ app cũ: nhật ký lỗi, thống kê mở tab nếu có), bỏ phần không dùng | Anh duyệt danh sách |
| 1 | **Lõi dữ liệu:** nạp file xuất IMS (xlsx / zip) → SQLite theo kỳ; ô SQL cho anh (lưu nhiều câu) | Nạp 1 kỳ thật, câu SQL console chạy được trong app, tổng dư nợ khớp |
| 2 | Từ điển và lớp nghiệp vụ: 105, lãi tồn, quá hạn, khoanh, tổ / Hội / điểm GD, kỳ ngày ↔ cuối tháng — **chép luật từ app cũ kèm phép thử** | Phép thử luật xanh, khớp app cũ trên dữ liệu giả |
| 3 | Màn dùng hằng ngày: Tổ, Sao kê, tra khách, giao ban | Đối chiếu từng đồng với app cũ |
| 4 | Mẫu in đã khóa (chuyển khuôn + phép thử bố cục t435 / t179) | Ảnh in trùng app cũ |
| 5 | Văn bản, Scan, ghi chú; đồng bộ nhật ký thay đổi (mã hóa) | Phép thử 2–3 máy giả hội tụ |
| 6 | Tắt dần từng khối ở app cũ | Anh duyệt từng khối |

## 5. Rủi ro và cách che

| Rủi ro | Che |
|---|---|
| Cấu trúc câu xuất IMS đổi (thêm / bớt cột, đổi tên bảng) | Lớp nạp đọc **theo tên cột + mã loại bản ghi**, không theo vị trí; cột lạ thì báo, không đoán |
| Console chỉ chạy được trên máy cơ quan | App mới nhận file, **không nối thẳng Oracle**, không dùng tài khoản nhúng của HTNV (đúng ranh giới anh đã ghi) |
| Trình duyệt máy cơ quan cũ, không hỗ trợ OPFS / WebAssembly | Bước 1 kiểm trên máy thật trước khi đi tiếp; có đường lui IndexedDB |
| Hai app chạy song song làm anh rối | Mỗi khối chỉ 1 app là "chính"; app mới ghi rõ khối nào đang thử |

**Cần anh:**
1. Gửi link tài liệu yêu cầu app mới, để em đối chiếu từng mục.
2. Quyết có đổi luật "không build / không npm" cho app mới không.
3. Số liệu khách trên Drive: mã hóa, hay chỉ để trong máy.
