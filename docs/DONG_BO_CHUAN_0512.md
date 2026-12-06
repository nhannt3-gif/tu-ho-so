# Rà đồng bộ Drive 2 máy + phương án chuẩn — TK 1, 05/12/2026 (app 3.620)

> Anh 05/12: "Chỗ lưu và đồng bộ Drive, đặc biệt là 2 máy thường lỗi, em nên rà kỹ, tối ưu, đề xuất phương án chuẩn nhất."
> Mục 1–2 là kết quả rà, mục 3–4 là **đề xuất chờ anh duyệt**. TK 1 chỉ rà và đề xuất, không sửa `js/`; TK 2 làm khi anh duyệt.
> Phép thử chứng minh: `node tests/dongbo_2may.js` (2 máy giả + Drive giả, dữ liệu giả). Tệp này **chưa vào hồi quy**: hiện in ✗ đúng các lỗi bên dưới.
> TK 2 sửa xong thì đổi tên tệp thành `tNNN`.

## 1. Bản đồ các đường đồng bộ

| # | Dữ liệu | File trên Drive | Gói / hàm | Cách ghi | Tải lỗi thì sao |
|---|---|---|---|---|---|
| 1 | Danh sách (văn bản, ghi chú, scan, hồ sơ, biểu mẫu, dấu xóa) | `_Hệ thống/khoi/<khối>__<lô>.json` | js/36 `kdDay` / `kdKeoVe` | tải → gộp theo mục → ghi | ✓ dừng lượt (lỗi truyền ra) |
| 2 | Chỉ mục cho máy cũ | `_Hệ thống/chimuc.json` | js/17 | tải → gộp → chặn ghi trống → ghi | ✓ dừng lượt |
| 3 | Cài đặt | `_Hệ thống/caidat/<khối>.json` (+ `cauhinh.json` cho máy cũ) | js/36 phần 2, js/17 | gộp theo khóa | ✓ |
| 4 | **Sổ số liệu** (mục lục mọi bảng đã nạp) | `_Hệ thống/so_lieu/meta.json` | js/22 `slDayMeta` | tải → gộp → ghi | **✗ nuốt lỗi rồi vẫn ghi đè** |
| 5 | **Sổ Ma trận PDF** (KQGD, CLT02, 10C) | `Ma trận PDF/so_ma_tran_pdf.json` | js/99ia `KPDF.dongBo` | tải → gộp → ghi | **✗ nuốt lỗi rồi vẫn ghi đè** |
| 6 | **Ma trận chốt tháng** | `MT_<tháng>.json.gz` + `ma_tran_so.json` | js/99k `MTT.day` | **ghi thẳng, không đọc Drive** | — |
| 7 | Máy thật (thông tin từng máy) | `_Hệ thống/may_that.json` | js/94 | tải → thêm máy mình → ghi | ✓ dừng |
| 8 | Bảng số liệu, file gốc, PDF | từng file | js/22, js/99ia | file mới hoặc thay theo id | — |

Mọi lệnh tìm file hoặc thư mục theo tên (`thuMucCon`, `timFileTrong`, `KPDF.timSo`) đều lấy **1 kết quả, không sắp xếp**.

## 2. Lỗi tìm thấy

| Mã | Mức | Lỗi | Chứng minh | Hậu quả thực tế |
|---|---|---|---|---|
| **Đ1** | **Cao** | `slDayMeta` (js/22, dòng 864): tải `meta.json` lỗi (mạng chập chờn, iPhone vừa thức) thì `.catch(function(){})` nuốt lỗi. Sau đó app vẫn **ghi đè sổ Drive bằng sổ của máy này**. | ✓ `tests/dongbo_2may.js` KB1. B nạp bảng Nợ quá hạn, A tải lỗi 1 lần rồi đẩy sổ: sổ Drive mất bảng của B. Máy thứ 3 mở lên không thấy bảng đó. B mở lại mà không nạp gì thì sổ **không tự bù**. | "Máy kia nạp rồi mà máy này không thấy." Dấu xóa của máy kia cũng mất, nên bảng đã xóa có thể sống lại ở máy khác. |
| **Đ2** | **Cao** | `KPDF.dongBo` (js/99ia, dòng 59): cùng kiểu lỗi Đ1 (đã báo TK 2 trong hộp thư 05/12). | đọc mã; cùng khuôn với Đ1 | Mất dòng KQGD, CLT02, 10C trong ma trận của máy khác. |
| **Đ3** | Trung bình | Khối danh sách (js/36): từ lúc tải đến lúc ghi, nếu máy kia ghi chen vào giữa thì bản ghi sau đè bản ghi trước. | ✓ KB2. Ngay sau lượt ghi, Drive mất ghi chú của B. Sau 2 vòng đồng bộ thì **tự bù**, với điều kiện B còn mở app. | Mất tạm thời. B đóng app (iPhone) thì máy thứ 3 thiếu mục cho đến khi B mở lại. |
| **Đ4** | Trung bình | MTT (js/99k, dòng 61–63): không bao giờ đọc Drive, vì `id` file chỉ nhớ trong máy. Hai máy cùng tự chốt thì **mỗi máy tạo file riêng**, nên trên Drive có 2 `MT_<tháng>.json.gz` và 2 `ma_tran_so.json`. | đọc mã (chưa chạy) | Trùng file, tải lên thừa khoảng 0,9 MB mỗi tháng mỗi máy. Sau này đọc ma trận từ Drive sẽ không biết bản nào đúng. |
| **Đ5** | Trung bình | Tìm theo tên chỉ lấy 1 kết quả, không sắp xếp. Hai máy cùng tạo lần đầu (thư mục `_Hệ thống/so_lieu`, `meta.json`, sổ PDF) thì sinh **2 bản trùng tên**. Sau đó mỗi máy có thể dùng một bản khác nhau. | đọc mã | Dữ liệu chia đôi, 2 máy không thấy nhau. Đây là dạng lỗi "lúc được lúc không", khó lần ra. |
| **Đ6** | Thấp–TB | Hàng chờ khi mất phiên hoặc mất mạng (js/06c `xepHangCho`): **lệnh ghi** được xếp nguyên nội dung lúc đó, nối lại mới gửi, và gửi **song song không theo thứ tự**. | đọc mã | Bản cũ có thể đè bản mới mà máy kia ghi trong lúc chờ. |
| Đ7 | Thấp | Đồng bộ ngầm chạy đều mỗi 30 giây và không giãn khi lỗi (P10C, MTT; đã báo TK 2). | đọc mã | Tốn pin và mạng; lỗi lặp vô hạn. |

Không lỗi: chặn ghi trống (khối, chimuc) · dấu xóa không làm mục sống lại · cài đặt gộp theo khóa · `may_that.json` tải lỗi thì dừng.

## 3. Phương án chuẩn (đề xuất)

**Một khuôn cho mọi sổ chung:** 1 hàm dùng chung, ví dụ `DBC.ghiSo(tên, thư mục, gộp)`, thay cho 5 cách viết riêng như hiện nay.

1. **Tìm:** tìm file theo tên, sắp theo `createdTime` và lấy tối đa 10 kết quả.
   - Có nhiều hơn 1 bản thì dùng **bản tạo sớm nhất**; nội dung các bản còn lại gộp vào, rồi chuyển chúng vào Thùng rác Drive. Cách này tự dọn Đ5.
   - Thư mục làm cùng cách.
2. **Tải:** lỗi thì **dừng cả lượt** và đánh dấu "chờ đẩy", để lượt sau làm lại. Không bao giờ coi "tải lỗi" là "chưa có file". Cách này sửa Đ1, Đ2.
3. **Gộp:** gộp theo mục như hiện nay (bản sửa sau thắng, có dấu xóa). Danh sách được **sắp theo mã** trước khi so dấu băm, để 2 máy không đẩy qua đẩy lại.
4. **Ghi có kiểm:**
   - Ngay trước khi ghi, lấy lại `modifiedTime` của file. Đã khác lúc tải thì quay lại bước 2, tối đa 3 lần.
   - Ghi xong, so lại: nội dung trên Drive phải chứa đủ mục của máy mình, thiếu thì lượt sau đẩy lại. Cách này sửa Đ3, rút khoảng hở từ vài giây xuống dưới 1 giây và tự bù dù máy kia đã đóng.
   - Theo em biết, Drive API v3 không có kiểu ghi có điều kiện (If-Match) như v2, nên chọn cách kiểm trước và sau. TK 2 nên kiểm lại tài liệu Google trước khi làm.
5. **Hàng chờ chỉ giữ lệnh đọc.** Mất phiên lúc đang ghi thì hủy lượt và giữ dấu "chờ đẩy"; nối lại thì **chạy lại cả lượt từ bước 1** với dữ liệu mới. Sửa Đ6.
6. **Giãn khi lỗi:** thử lại sau 30 giây → 1 phút → 2 phút → … tối đa 30 phút; tab ẩn thì dừng. Sửa Đ7.
7. **MTT:** đọc `ma_tran_so.json` trên Drive trước, tìm `MT_<tháng>` theo tên rồi mới tạo. Sửa Đ4.
   - Ngoài ra có 2 cách chọn máy tự chốt, cần anh chọn:
     - **(a)** chỉ 1 máy "máy chính" tự chốt;
     - **(b)** máy nào chốt trước thì máy sau thấy trên Drive mà dấu nguồn giống nhau thì bỏ qua.
8. **Nhật ký đồng bộ nhỏ** (50 dòng gần nhất, chỉ trong máy): giờ, file, tải/ghi, kết quả, lỗi. Hiện ở 💾 Sao lưu để anh xem khi "2 máy lệch" mà không cần đoán.
9. **Phép thử 2 máy bắt buộc** cho mọi sổ chung, 4 kịch bản:
   - tải lỗi;
   - ghi chen;
   - máy mới trống;
   - 2 máy cùng tạo lần đầu.

## 4. Thứ tự làm (đề xuất)

| Đợt | Việc | Cỡ | Ghi chú |
|---|---|---|---|
| 1 | **Đ1 + Đ2**: bỏ `.catch(function(){})` ở 2 chỗ: tải lỗi thì không ghi sổ, lượt sau làm lại | vài dòng | Sửa ngay được. KB1 chuyển ✓. |
| 2 | Hàm chung `DBC.ghiSo` (bước 1–4) dùng cho meta, KPDF, MTT, may_that; dọn file trùng (Đ5); MTT đọc Drive (Đ4) | vừa (1 gói mới) | Đụng phần chung lưu / đồng bộ nên **hồi quy đủ**. |
| 3 | Khối js/36: kiểm sau ghi + tự bù (Đ3); hàng chờ chỉ đọc (Đ6); giãn khi lỗi (Đ7); nhật ký đồng bộ | vừa | Sau đợt 2. |

**Anh chốt 05/12: "Ưu tiên trước sau"** → làm theo thứ tự đợt 1 → 2 → 3; xong đợt trước, TK 1 kiểm đạt mới sang đợt sau. Đợt 1 giao TK 2 ngay.
Điểm (a)/(b) của MTT chỉ cần ở đợt 2. TK 1 đề xuất **(b)** vì không phụ thuộc máy nào đang mở. Anh chốt trước khi TK 2 vào đợt 2.

**Còn cần anh:**
- duyệt phương án;
- chọn (a) hoặc (b) cho MTT;
- cho biết 2 máy hay lệch là những máy nào (máy tính + iPhone?) và lỗi thường thấy là gì (mất mục, không thấy file mới, hay bị trùng) để em ưu tiên đúng chỗ.

## 5. Yêu cầu của anh (05/12, nguyên văn) và mô hình đề xuất — CHỜ ANH DUYỆT

> "Máy nào ghi trước và được xác nhận thì máy mở sau đó phải đồng bộ tuần tự theo thứ tự thời gian."

Mô hình hiện tại không đáp ứng đủ yêu cầu này, vì 3 lẽ:
- (1) mỗi máy **ghi đè cả sổ**, nên máy sau có thể xóa mất phần máy trước đã được xác nhận (Đ1–Đ3, Đ6);
- (2) "mới hơn thắng" dùng **giờ của từng máy** (`luc = new Date()`). Máy nào lệch giờ (điện thoại để sai giờ, máy tính chạy chậm) thì thứ tự sai;
- (3) máy mở sau được phép ghi **trước khi kéo hết** phần đã xác nhận.

**Mô hình đề xuất: sổ gốc + nhật ký thay đổi**, áp cho sổ số liệu, sổ Ma trận PDF, khối danh sách, cài đặt:
1. **Ghi = thêm, không đè:** mỗi lần lưu, máy tạo **1 file thay đổi nhỏ mới** trên Drive, chỉ chứa các mục vừa đổi, kèm mã thay đổi duy nhất. Không bao giờ sửa file của máy khác.
2. **Xác nhận = Drive nhận:** khi Drive trả mã file và **giờ tạo do máy chủ Google cấp**, thay đổi mới tính là "đã xác nhận". Chưa nhận thì giữ chờ trong máy, thử lại; mã duy nhất bảo đảm không bị ghi 2 lần.
3. **Thứ tự = giờ Drive, không dùng giờ máy:** mọi máy áp thay đổi theo giờ tạo trên Drive, trùng giờ thì xếp theo mã. Cùng một mục bị sửa ở 2 máy thì **bản được xác nhận sau thắng**.
4. **Máy mở sau phải đồng bộ xong mới được ghi:**
   - mở app thì tải sổ gốc, rồi áp **lần lượt** mọi thay đổi sau mốc của sổ gốc;
   - trong lúc chưa xong, thanh trạng thái hiện "đang đồng bộ đến …"; máy vẫn lưu trong máy bình thường, chỉ chưa đẩy lên Drive;
   - xong thì đẩy phần của mình.
5. **Gộp định kỳ:** máy rảnh gộp các thay đổi cũ hơn 7 ngày vào sổ gốc (sổ gốc ghi "đã gồm đến thay đổi X"). File thay đổi đã gộp quá 30 ngày thì chuyển vào Thùng rác Drive. Sổ gốc giữ **đúng định dạng cũ**, nên máy chưa cập nhật vẫn đọc được.

Ảnh hưởng:
- Hết lỗi ghi đè từ gốc (Đ1, Đ2, Đ3, Đ6). Đ5 cũng hết vì file thay đổi luôn là file mới.
- Thêm nhiều file nhỏ: mỗi lượt kéo về chỉ cần 1 lệnh liệt kê "file thay đổi mới hơn mốc".
- Việc lớn hơn khuôn `DBC.ghiSo` ở mục 3, nên **thay đợt 2 + 3** bằng: làm cho sổ số liệu trước (đợt 2a), chạy ổn rồi mới mở sang Ma trận PDF, khối danh sách, cài đặt (đợt 2b).
- **Đợt 1 giữ nguyên:** sửa vài dòng, chặn mất dữ liệu ngay trong lúc chờ làm mô hình mới.

## 6. Anh chốt 05/12: "Em góp lên toàn bộ cho TK 2 làm 1 lần"

- **Duyệt mô hình mục 5** (sổ gốc + nhật ký thay đổi, xếp thứ tự theo giờ Drive xác nhận) cho cả 4 sổ: số liệu · Ma trận PDF · khối danh sách · cài đặt.
- Phạm vi gồm: đợt 1 (Đ1; Đ2 TK 2 đã sửa ở 3.622), mô hình mục 5, Đ4 (MTT đọc Drive), Đ5 (dọn file trùng), Đ6 (hàng chờ chỉ giữ lệnh đọc), Đ7 (giãn khi lỗi), nhật ký đồng bộ.
- TK 2 làm **trong 1 đợt**, tách thành nhiều bản nhỏ nhưng gộp chung một lần.
- **Mặc định TK 1 chọn, anh chưa trả lời; anh đổi được:**
  - trong lúc chưa đồng bộ xong, máy **vẫn làm việc và lưu trong máy**, chỉ chặn đẩy lên Drive;
  - MTT dùng cách **(b)**: máy nào chốt trước thì máy sau thấy trên Drive mà dấu nguồn giống nhau thì bỏ qua.
- **Điều kiện xong:**
  - `tests/dongbo_2may.js` ✓ hết, rồi đổi tên thành tNNN;
  - thêm 4 kịch bản: máy mới trống, 2 máy cùng tạo lần đầu, máy lệch giờ (giờ máy B chậm 10 phút mà B ghi sau thì B vẫn thắng), mất phiên giữa lượt ghi;
  - dữ liệu cũ (meta.json, so_ma_tran_pdf.json, file khối, caidat) đọc được, máy chưa cập nhật vẫn đọc sổ gốc;
  - hồi quy đủ (`tat`);
  - TK 1 kiểm lại trên Drive giả 3 máy trước khi gộp.
- **Rủi ro (TK 1 lưu ý):** việc này đụng toàn bộ phần lưu / đồng bộ.
  - TK 2 nên giữ đường cũ chạy song song theo kiểu cắm-rút: có công tắc trong máy, như `tuhoso_dbk` của 3.225, để tắt mô hình mới, quay về đường cũ mà không mất dữ liệu.
  - Phải chụp sao lưu trước lần chuyển đầu tiên.

## 7. TK 2 đã làm (3.624–3.628, 06/12 — anh "code và gộp")

| Bản | Việc | Phép thử |
|---|---|---|
| 3.624 | Đ1 `slDayMeta` tải sổ lỗi → không ghi đè, dấu `choDayMeta` | t438 (KB1) |
| 3.625 | Gói `js/36b` **DBN** (nhật ký thay đổi: `td_<sổ>_…json`, tem = giờ Drive tạo + id, kéo xong mới đẩy, sổ gốc + `dbn.tem`, cắm rút `tuhoso_dbn`) — sổ số liệu | t439 |
| 3.626 | DBN cho sổ Ma trận PDF (Đ2 đã ở 3.622) | t440 |
| 3.627 | DBN cho khối danh sách (bọc `gopTuRemote` — lọc cả chimuc.json máy cũ) + cài đặt; chặn xóa hàng loạt | t441 (KB2 theo máy thứ 3), t442 |
| 3.628 | Đ4 MTT đọc Drive trước (b) · Đ5 `orderBy=createdTime` chọn bản sớm nhất · Đ6 thu hẹp: chỉ lệnh ghi đè sổ chung không xếp hàng · Đ7 giãn · nhật ký đồng bộ 💾 Sao lưu · trạng thái gắn thư mục (`ganTM`) | t443 |

**Khác đề xuất / lưu ý cho TK 1 kiểm:**
- `tests/dongbo_2may.js` **KB2 vẫn ✗ có chủ đích**: phép đó đọc thẳng file khối `lich__ds.json` — mô hình mới không sửa việc ghi đè file khối mà đưa nội dung đúng qua nhật ký; kiểm theo cách anh thấy là **t441 KB2** (máy B đóng app → máy mới vẫn đủ). Chưa đổi tên `dongbo_2may.js` (để TK 1 quyết).
- Đ5: chưa gộp + bỏ bản trùng vào Thùng rác (chỉ thống nhất chọn bản sớm nhất) — đủ để không chia đôi dữ liệu; dọn bản trùng làm sau nếu cần.
- Đ6: không đổi hàng chờ của lệnh tạo file mới (scan lúc mất mạng vẫn gửi khi có mạng lại).
- Công tắc `tuhoso_dbn = tat` phải tắt trên **mọi máy** mới về hẳn đường cũ.
- Máy chưa cập nhật app: vẫn đọc sổ gốc; sửa ở máy cũ với mục đã theo nhật ký sẽ không sang máy mới (máy tự cập nhật qua SW nên chỉ là khoảng ngắn).

