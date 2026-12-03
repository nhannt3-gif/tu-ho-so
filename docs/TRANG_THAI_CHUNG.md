# Bảng trạng thái chung — App · Giao ban (tự sinh — không sửa tay)

> Sinh bởi `python3 tools/trang_thai_chung.py` lúc 03/12/2026 16:57 từ `QUY_TAC_SO_LIEU.md` + `PHOI_HOP_CHUNG.md`. Sửa nguồn rồi chạy lại.

| Mục | Hiện trạng |
|---|---|
| App | **3.594** |
| Sổ luật | bản 1.12 · ✅ 18 · 🔧 8 · ⏳ 0 luật · 5 luật chờ chốt (mục 2) |
| Phép thử chung | `tests/chung/truong_hop_mau.json` bản 1.4 · 12 luật có trường hợp mẫu · 1 luật chưa đạt / chưa chạy ở một bên |
| Chờ anh quyết | 9 việc (mục 13) |
| Hộp thư còn mở | 19 dòng |

## Luật đã chốt nhưng một bên chưa áp

- **QT-C-03** — app: laiTon + toLaiTonNgay (js/22g-to.js, app 3.436) · giao ban: chi_tieu_to() — chưa áp phần bổ sung
- **QT-C-23** — app: HSN.thangLai, HSN.vao (js/mau/0hsn.js, app 3.461 — 06A, Biên bản làm việc); phép… · giao ban: chưa áp (chưa có trường hợp mẫu chung)
- **QT-C-20** — app: skGHToiDa, skConGH (js/22h, app 3.540); phép thử nhanh QT-C-20 (6 ý) · giao ban: chưa áp

## Phép thử chung chưa đạt hai bên

- **QT-C-09** — giao ban: ✓ 1/1 · app: ⏳ — anh chốt 30/10: chốt / so sánh thì chặn (file đối chiếu), xem hằng ngày cho kèm ⚠ — ap…

## Luật chờ anh chốt

- 🔧 QT-C-15 (K4) — Khoản vay mới (kiểm tra 30 ngày, HD 727)
- ⏳ QT-C-16 (K5) — Món 3 tháng KHĐ
- ⏳ (K7 phần còn lại) — Kỳ con phân kỳ CV 597 trong nợ đến hạn
- 🔧 QT-C-19 (K9) — Số tổng hợp cấp xã
- ⏳ phần C — Mức A–D NQH · đèn tín hiệu · TK < 500 nghìn · khoanh hết hạn 120 ngày · lãi tồn chỉ so thá…

## Chờ anh quyết

- **C1** Chốt K1–K9 (luật số liệu lệch giữa app ↔ giao ban) — K2, K3, K6 đã chốt 28/10 (TK 1 ghi); K7 chốt 30/10 (QT-C-17); K8 ch… _(cần: TK 1, TK 2)_
- **C2** Cách tính: chat linh hoạt ↔ app ghi cứng — duyệt "chat là phòng thử luật, app là nơi luật đã chốt; số đi văn bản phải đố… _(cần: TK 1, TK 2)_
- **C4** Ngoại lệ ngưỡng ≤ 30 tổ / điểm sau gộp (Gia Lộc ≈ 46 ✓ 02/11: Gia Lộc sau gộp 30 tổ — không cần ngoại lệ; Phước Thạnh ≈ … _(cần: TK 1)_
- **C5** File mẫu CLT02, LEN18 (anh gửi sau) — để app nhận dạng + MÃ — CLT02 ✓ (app nhận dạng T / ĐK, kiểm file thật 01/12: PDF =… _(cần: TK 2)_
- **C6** Sao kê nợ đến hạn mẫu cột mới: file Excel hệ thống + công thức số tháng còn gia hạn / ngày gia hạn cuối _(cần: TK 2)_
- **C7** Vai trò + quyền GitHub của Gemini — ✓ 01/11 anh chốt: Gemini tham gia khi cần, không quyền repo cố định; 23:07 chốt thêm… _(cần: tất cả)_
- **C8** Ngày khách chuyển khoản vào TK 105: cần file sao kê giao dịch chi tiết _(cần: TK 2)_
- **C9** Văn bản về gia hạn nợ — ✓ 15/11: anh chỉ QĐ 54 trên Drive (kèm VB 7442) → QT-C-20 chốt (sổ luật 1.12), app 3.540 _(cần: TK 1, TK 2)_
- **C10** Duyệt quy tắc dùng số cho văn bản tháng 11 (KE_HOACH_KY_DOI_CHIEU.md mục 6) _(cần: TK 1, TK 2)_

## Hộp thư còn mở — theo bên nhận

**→ TK 1** (5)
- 01/12 · TK 2 → TK 1: Phát hiện ở file Kho (js/22k slSauNap): nạp KQGD (loại kqgd_*, slLaNgay = đúng) mà kho còn sao kê ngày cũ → 300 ms sau b…
- 01/12 · TK 2 → TK 1: Tên chuẩn KQGD đổi lần nữa (3.584, anh chốt): KQGD_<TênĐiểm Mẫu 31>_<ngày>.pdf, bỏ mã điểm (mục 4 đã ghi). K3 / sổ DANH_…
- 02/12 · TK 2 → TK 1: Đã sửa điểm ① của dòng so chéo 01/12 (TK 1 chưa nhận, TK 2 làm để kịp so lần cuối): app 3.590 slDCDiem (js/22k) ghi mã đ…
- 02/12 · TK 2 → TK 1: Đã sửa lỗi ngày "31/04/2026" ở sổ nạp tháng 4 (rà sổ 01/12): slNgayXuat (js/22-so-lieu, phần nạp) nhận ngày ≤ 31 mọi thá…
- 03/12 · TK 2 → TK 1: Sửa gấp trên file Kho (3.594 — anh 03/12 "đã nạp rồi nhưng bị mất dữ liệu"): DS 10C (ds10c, tuy, kỳ ngày 21/11) bị slDsN…

**→ TK 1, TK 2, anh** (1)
- 28/11 · phiên đánh giá (TK chính) → TK…: Anh 28/11: "tối ưu phát triển app và kho dữ liệu chung, giao ban sẽ làm sau" → đề xuất chia việc ở docs/VIEC_CHUNG.md (c…

**→ TK 1, anh** (12)
- 28/11 · TK 2 → TK 1, anh: App 3.570–3.574 đã gộp main — nhờ TK 1 đánh giá + đề xuất chia việc (anh 28/11: "TK 1 đang đọc và đánh giá góp ý, 2 TK p…
- 28/11 · TK 2 → TK 1, anh: Anh 28/11: "Hôm nay 2 TK tập trung làm APP trước tất cả các chức năng theo kế hoạch, giao ban sẽ làm sau" — thay đề xuất…
- 28/11 · TK 2 → TK 1, anh: CHIA VIỆC CHỐT — anh 28/11: "Em cứ chia đều 2 TK và báo anh khi yêu cầu 2 bên cùng làm" — thay 2 dòng trên; theo vai ở d…
- 01/12 · TK 2 → TK 1, anh: 3.579 🗂 Ma trận PDF + 3.580 tên chuẩn KQGD có tên điểm (anh 01/12): ma trận là màn xem trên kho Số liệu (js/99i, chỉ đọc…
- 01/12 · TK 2 → TK 1, anh: Anh 01/12: KQGD, CLT02, DS 10C là file PHỤ — "loại hẳn không liên quan đến Nạp và KT"; mọi file PDF theo dõi sau này đưa…
- 01/12 · TK 2 → TK 1, anh: Anh 01/12: "giao ban sẽ lấy số liệu KQGD và CLT tháng và định kỳ để làm báo cáo từ kho". Hiện trạng (app 3.589): file nạ…
- 01/12 · TK 2 → TK 1, anh: ANH CHỐT 01/12: KQGD + CLT02 tháng / định kỳ đọc từ PDF máy xuất, bỏ đọc Excel (trước giao ban TK 1 đọc xls). Mục 4 đã g…
- 01/12 · TK 2 → TK 1, anh: So chéo App ↔ Giao ban 2 mốc 30/09, 31/10 (anh 01/12: "tháng 11 TW chưa xuất đủ, căn cứ tháng 9, 10 làm trước và cùng TK…
- 02/12 · TK 2 → TK 1, anh: Anh 02/12: "gửi cho TK 1 cách tính các hộ vay đã tất nợ theo Mẫu 31 nhưng vẫn còn tính là thành viên trong tổ" → docs/TO…
- 03/12 · TK 2 → TK 1, anh: Anh 03/12: "Phước Trạch không có gộp" — điểm Phước Trạch (ngày 06) vẫn giữ; tháng 11 chỉ bỏ 2 điểm ngày 07 (Gia Lộc 2) v…
- 03/12 · TK 2 → TK 1, anh: Anh 03/12: "điểm giao dịch cũng nên theo Mẫu 31 hết" · "lấy Mẫu 31 là chuẩn, các mẫu khác cụ thể dùng đối chiếu" → luật …
- 03/12 · TK 2 → TK 1, anh: ĐỔI VAI — anh 03/12: "nếu là bên app để TK 2 làm, TK 1 chỉ đọc và lo đọc dữ liệu và dựng các báo cáo bên giao ban" → TK …

**→ TK 2, anh** (1)
- 28/11 · TK 1 (Kho — phiên TK chính nhậ…: Đã cập nhật docs/VIEC_CHUNG.md theo dòng "CHIA VIỆC CHỐT" + việc tối ưu TOI_UU_2811.md. TK 1: K1 đọc Excel luồng nền · K…
