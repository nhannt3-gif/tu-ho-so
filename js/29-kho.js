/* ===== 3.216 (anh 15/10/2026): CỬA KHO — kho số liệu chung (KIEN_TRUC_3_LOP 3.5 · QUY_CHUAN_KIEN_TRUC mục 3 "cửa = hợp đồng") =====
   - Mọi tab hỏi số liệu chung (tổ, tổ viên, khách, TK 104, TK 105, CCCD, thành viên TƯ) qua KHO.*, KHÔNG tự đọc TO_K / SL_DB / Sao kê.
   - Bước C1 (KE_HOACH_B_C mục 2): chỉ BỌC hàm sẵn có — bên trong chưa viết lại, kết quả giống hệt trước (phép thử so bản in Giấy lĩnh / Hồ sơ vay trước – sau).
   - Kỳ: các cửa đọc KỲ ĐANG DỰNG (TO_K = kỳ chọn ở dải lịch, dựng bằng KHO.nap). Chưa dựng kỳ → trả null / rỗng, không báo lỗi.
   - Quy tắc nguồn (sổ QT, QUY_CHUAN mục 4) nằm ở hàm được bọc; số QT ghi trên từng cửa. Đổi quy tắc → sửa 1 chỗ, mọi tab theo.
   - Thêm cửa mới: ghi hợp đồng (đầu vào · đầu ra · đơn vị · QT) ngay trên dòng, không đọc biến chung ở tab. */
var KHO = (function(){
  var CCCD_CM = {};
  function co(){ return typeof TO_K!=='undefined' && !!TO_K; }
  function to(ma){ return co() && ma && TO_K.to ? TO_K.to[ma] || null : null; }
  function toThat(ma){ var t = to(ma); return t && !(typeof toLaTT==='function' && toLaTT(t)) ? t : null; }
  return {
    /* KHO.coKy() → true khi đã dựng kỳ (đã nạp Mẫu 31 và mở số liệu) */
    coKy: function(){ return co(); },
    /* KHO.maTo() → [mã tổ] của kỳ đang dựng, kể cả tổ "trực tiếp" (đúng thứ tự cây) · KHO.maDong() → [mã tổ có dòng Mẫu 31] */
    maTo: function(){ return co() ? Object.keys(TO_K.to||{}) : []; },
    maDong: function(){ return co() ? Object.keys(TO_K.kh||{}) : []; },
    /* KHO.coBang(loại, kỳ) → true khi máy đã có bảng file loại đó của kỳ (vd 'hstd' = Mẫu 31) */
    coBang: function(loai, ky){ return typeof SLM!=='undefined' && !!(SLM.bang && SLM.bang[slKhoa(loai, ky)]); },
    /* 3.341 K1: KHO.soBang() → số bảng file đã nạp trên máy (0 = chưa nạp gì) · KHO.dsKyHS() → [kỳ có Mẫu 31 / hồ sơ chi tiết], mới nhất trước (tháng + ngày) */
    soBang: function(){ return typeof SLM!=='undefined' && SLM.bang ? Object.keys(SLM.bang).length : 0; },
    dsKyHS: function(){ if(typeof SLM==='undefined' || !SLM.bang) return []; var gap = {};
      return Object.keys(SLM.bang).map(function(k){ return SLM.bang[k]; }).filter(function(e){ return slLaHS(e.loai) && !gap[e.ky] && (gap[e.ky] = 1); }).map(function(e){ return e.ky; })
        .sort(function(a, b){ return slThuTu(a)<slThuTu(b) ? 1 : -1; }); },
    /* KHO.ky() → {ky, ngay, ten:'Mẫu 31 dd/mm/yyyy', nguon:{loại: kỳ file}} | null — kỳ đang dựng */
    ky: function(){ return co() ? {ky:TO_K.ky, ngay:TO_K.ngay, thang:TO_K.thang, ten:TO_K.hsTen || '', hsoTen:TO_K.hsoTen, nguon:(TO_K.B && TO_K.B.nguon) || {}} : null; },
    /* KHO.nap(ky) → Promise<kỳ đã dựng> — dựng cây tổ + tổ viên của kỳ (bọc toNap; gán TO_K là việc của tab gọi) */
    nap: function(ky){ return toNap(ky); },
    /* KHO.to(maTo) → đối tượng tổ của kỳ đang dựng (ma, ten, xa, tenXa, diem, khoaDiem, tenDiem, thon, tenThon, cif, ds, tt…) | null · QT-12 */
    to: function(ma){ return to(ma); },
    /* KHO.dsTo() → [tổ] (bỏ tổ giả "trực tiếp") của kỳ đang dựng */
    dsTo: function(){ return co() ? Object.keys(TO_K.to||{}).map(function(m){ return TO_K.to[m]; }).filter(function(t){ return t && !(typeof toLaTT==='function' && toLaTT(t)); }) : []; },
    /* KHO.dongTo(maTo) → [dòng Mẫu 31 kỳ đang dựng của tổ] (kh, ten, cccd, tenThon, tenXa, món…) */
    dongTo: function(ma){ return co() && ma ? kcTo(TO_K, ma).dong : []; },   /* 3.384: qua kho chuẩn (theoTo = K.kh) */
    /* KHO.toVien(maTo | tổ) → [tổ viên + trạng thái: còn nợ / tất nợ còn TK 105 / vào / ra…] (bọc toTV) · QT-01…07 */
    /* KHO.doiChieu(maTo | tổ) → tổ viên cần đối chiếu số dư tiền vay, tiền gửi: còn nợ / còn lãi tồn / còn tiền gửi 105 (QT-22 · 02/BG Hồ sơ Tổ · 15/TD KTGS) */
    doiChieu: function(x){ return KHO.toVien(x).filter(function(k){ return k.conNo || k.lt>0 || k.t105>0; }); },
    toVien: function(x){ var t = typeof x==='string' ? toThat(x) : x; if(!t || !co()) return []; try { return toTV(t); } catch(e){ return []; } },
    /* KHO.bangTo(maTo) → dòng BẢNG TỔ DỰNG SẴN {kh tổ trưởng (Mã CIF TT), cccd, ncap, ccTu, ccLy, han, tk (104), tkTu, tkLy, tkDs, tkTrung, diem…, thieu} | null · QT-12, 13 */
    bangTo: function(ma){ if(!co() || typeof tkBangTo!=='function') return null; var T = tkBangTo(); return T && ma ? T[ma] || null : null; },
    /* KHO.toTruong(tổ) → {kh, tk, tu, ly, ds, trung} — tổ trưởng + TK 104 (bọc tkTT) · QT-12 */
    toTruong: function(t){ return typeof tkTT==='function' ? tkTT(t) : {kh:'', tk:'', tu:'', ly:''}; },
    /* KHO.toTruongKH(tổ) → {kh, cc} — mã KH tổ trưởng: Mã CIF TT → Danh sách tổ → trùng tên (bọc hsoTTKH) · QT-12 */
    toTruongKH: function(t){ return t && typeof hsoTTKH==='function' ? hsoTTKH(t) : {kh:'', cc:''}; },
    /* 3.264: KHO.dsKhach() → {maKH: {ten, cccd, xa, tenXa, thon, tenThon, to, toTen, …}} danh bạ khách Mẫu 31 các kỳ (chỉ đọc) · KHO.toDanhBa(maTo) → {ten, diem, tenThon, …} | null */
    /* 3.346 (K2): KHO.dsToDanhBa() → {maTo: {ten, diem, tenThon, …}} danh bạ tổ các kỳ (chỉ đọc) · KHO.chiMuc() → [{m, ten, t, c, k, s, ns}] chỉ mục tìm khách · KHO.phu() → [{loai:'vc'|'hs', ten, t, so, kh, ku}] vợ/chồng + HSSV Mẫu 31 mới nhất · KHO.bo(kỳ) → Promise bộ dữ liệu kỳ (bọc slBo) */
    /* 3.346 (K2): cửa đọc KỲ CỦA TAB (K = KHO.nap(kỳ) giữ riêng, vd Tra cứu TC_K) — KHO.toKy(K, maTo) → tổ | null · KHO.dsToKy(K) → [tổ] · KHO.monKy(K, maKH) → [dòng món Mẫu 31 của khách] · KHO.khdKy(K) → {số KU: món 3 tháng KHĐ} · KHO.saoKeKy(K, loại) → {ky, rows} | null (gắn kỳ đó, không có thì kỳ đang dựng) */
    toKy: function(K, ma){ return K && K.to && ma ? K.to[ma] || null : null; },
    dsToKy: function(K){ return K && K.to ? Object.keys(K.to).map(function(m){ return K.to[m]; }) : []; },
    monKy: function(K, kh){ var c = kh && kcDung(K); return c ? c.theoKH[kh] || [] : []; },   /* 3.384: qua kho chuẩn */
    khdKy: function(K){ return (K && K.B && K.B.khd) || {}; },
    saoKeKy: function(K, loai){ return (K && K.tk && K.tk[loai] && (kcTK(K, loai) || K.tk[loai])) || this.saoKe(loai); },   /* 3.384: qua kho chuẩn (gắn theo mã KH) */
    /* 3.346 (K3): KHO.bang(loại, kỳ) → thông tin bảng đã nạp {loai, ky, ngay, ten, luc, dong, …} | null · KHO.dsBang(loại?) → [thông tin bảng] (mọi loại hoặc 1 loại) · KHO.docBang(loại, kỳ) → Promise bảng {rows, …} (bọc slDocBang) */
    bang: function(loai, ky){ return (typeof SLM!=='undefined' && SLM.bang && SLM.bang[slKhoa(loai, ky)]) || null; },
    dsBang: function(loai){ if(typeof SLM==='undefined' || !SLM.bang) return []; return Object.keys(SLM.bang).map(function(k){ return SLM.bang[k]; }).filter(function(e){ return !loai || e.loai===loai; }); },
    docBang: function(loai, ky){ return slDocBang(loai, ky); },
    /* 3.596 (A9a): bỏ 1 ô khỏi kho Số liệu KHÔNG đụng file trên Drive (file đã dời sang kho khác — Ma trận PDF): dấu xóa SLM.xoa để máy khác bỏ bản trong máy; gọi xong lưu sổ bằng KHO.luuSo() */
    boO: function(loai, ky, luc){ var k = slKhoa(loai, ky); if(typeof SLM==='undefined' || !SLM.bang[k]) return false; SLM.xoa[k] = luc || new Date().toISOString(); delete SLM.bang[k]; xoaFile(slIDB(loai, ky)); xoaFile('sl_g_'+loai+'_'+ky); return true; },
    luuSo: function(){ return slLuuMeta(); },
    /* 3.607 (A9b): kho khác bơm bảng vào bộ kỳ khi dựng (f(B) — B.co[loại] = dòng, B.nguon[loại] = kỳ) · bỏ bộ đã dựng khi kho khác đổi số liệu kỳ đó */
    BO_THEM: [],
    boThem: function(f){ KHO.BO_THEM.push(f); },
    boXoa: function(ky){ if(typeof slBoXoa==='function') slBoXoa(ky); },
    /* 3.612 (b1): ma trận số liệu chốt tháng (js/99k MTT) → {thang, luc, tong, nguon, mon, to, diem} | null */
    maTran: function(thang, opt){ return typeof MTT!=='undefined' ? MTT.doc(thang, opt) : Promise.resolve(null); },   /* 3.617 A13: opt {bang, cot} — chỉ mở bảng / cột cần (không có = đủ như cũ) · CHỈ để xuất / lưu vết / so "đã chốt ↔ hiện tại" — màn hình đọc bộ kỳ KHO.nap (QUY_CHUAN 15, luật L1) */
    /* 3.615 (anh 04/12 "phải tuân thủ quy tắc, cắm rút, mọi thứ phải qua kho, lưu trữ theo đúng quy định") — cửa cho gói mới, không đọc thẳng biến kho / kho khác / hàm của tab:
       daDung(tháng) → true khi bộ kỳ đã dựng sẵn trong phiên (không dựng thêm) · kyDat(kỳ) → true khi Kiểm tra kỳ Đạt (luật kiểm ở lõi nạp js/22k slDanhGia; rút → false)
       pdf.ds(lọc?) → [mục sổ kho Ma trận PDF {loai, ky, ngay, tong, b…}] · pdf.dong(mục) → [dòng bảng đã đọc] (kho riêng js/99ia KPDF; rút → [])
       giuTen(re) — gói lập file trong Số liệu/ đăng ký mẫu tên để 🧹 Tìm file rác bỏ qua · laGiuTen(tên) → true / false */
    daDung: function(ky){ return typeof TO_KS!=='undefined' && !!TO_KS && !!TO_KS[ky]; },
    /* 3.616 (anh 05/12 "code và gộp" — dọn chỗ cũ đọc thẳng TO_KS): dsDaDung() → [kỳ đã dựng sẵn], mới → cũ · boTinhLai(trường) → xóa trường tính tạm (vd '_tv') trên mọi bộ đã dựng, trả số bộ đã xóa ·
       lamMoiBo() → bỏ mọi bộ / cây tổ đã dựng (bộ kỳ, bộ tháng, bản đồ tổ, bộ lọc phạm vi) để dựng lại từ kho — không đụng bảng đã nạp, không đổi kỳ đang dùng */
    dsDaDung: function(){ return typeof TO_KS!=='undefined' && TO_KS ? Object.keys(TO_KS).sort().reverse() : []; },
    boTinhLai: function(f){ var n = 0; if(typeof TO_KS==='undefined' || !TO_KS) return 0; Object.keys(TO_KS).forEach(function(k){ var x = TO_KS[k]; if(x && x.B && f in x.B){ delete x.B[f]; n++; } }); return n; },
    lamMoiBo: function(){ TO_KS = {}; SL_BO = {}; TH_KS = {}; TO_MAP = {}; TO_BD = null; TO_BDT = null; TO_PVC = null; },
    kyDat: function(ky){ try{ return typeof slDanhGia==='function' && !!slDanhGia(ky).dat; }catch(e){ return false; } },
    pdf: {ds: function(fn){ return typeof KPDF!=='undefined' && KPDF.S ? KPDF.ds(fn) : []; }, dong: function(e){ return typeof KPDF!=='undefined' && e && e.b ? KPDF.dong(e) || [] : []; }},
    GIU_TEN: [],
    giuTen: function(re){ KHO.GIU_TEN.push(re); },
    laGiuTen: function(ten){ return KHO.GIU_TEN.some(function(re){ return re.test(String(ten || '')); }); },
    dsToDanhBa: function(){ return (typeof SL_DB!=='undefined' && SL_DB && SL_DB.to) || {}; },
    chiMuc: function(){ return typeof SL_TIM!=='undefined' ? SL_TIM : []; },
    phu: function(){ return typeof SL_PHU!=='undefined' ? SL_PHU : []; },
    bo: function(ky){ return slBo(ky); },
    dsKhach: function(){ return (typeof SL_DB!=='undefined' && SL_DB && SL_DB.kh) || {}; },
    toDanhBa: function(ma){ return (typeof SL_DB!=='undefined' && SL_DB && SL_DB.to && ma && SL_DB.to[ma]) || null; },
    /* KHO.khach(maKH, tổ?) → {kh, ten, ns, cccd, ncap, noiCap, ap, tenXa} — danh bạ Mẫu 31 các kỳ + dòng kỳ đang xem (bọc hsoKhach) · QT-13 */
    khach: function(kh, t){ return hsoKhach(kh, t); },
    /* KHO.danhBa(maKH) → bản ghi danh bạ Mẫu 31 các kỳ (sdt, voChong, gt, danToc, to, xa, stk…) | null */
    danhBa: function(kh){ return typeof SL_DB!=='undefined' && SL_DB && SL_DB.kh && kh ? SL_DB.kh[kh] || null : null; },
    /* KHO.voiKy(K, hàm) → chạy hàm với kỳ K (đã dựng bằng KHO.nap) làm kỳ đang dựng rồi trả lại kỳ cũ — đọc kỳ khác không đổi màn hình (3.231) */
    /* 3.346 (K4): KHO.kyDung() → kỳ đang dựng (đối tượng kỳ) | null · KHO.datKy(K) → đặt K làm kỳ đang dựng (tab chủ động đổi kỳ, vd KTGS) */
    kyDung: function(){ return typeof TO_K!=='undefined' ? TO_K : null; },
    datKy: function(K){ TO_K = K; return K; },
    voiKy: function(K, f){ var cu = TO_K; TO_K = K; try { return f(); } finally { TO_K = cu; } },
    /* KHO.phienDanhBa() → đối tượng nhận diện bản danh bạ đang dùng (đổi khi nạp lại) — chỉ để biết khi nào dựng lại chỉ mục (3.228) */
    phienDanhBa: function(){ return typeof SL_DB!=='undefined' ? SL_DB : null; },
    /* KHO.monKH(maKH) → [{ct, ku, dn, nv, gn, qh, kn, dh, to, xong, md, truong, raTruong}] — món theo Mẫu 31 mới nhất (cần slKhMonNap() trước; chưa nạp → []) · 3.228 */
    monKH: function(kh){ return typeof SL_KHMON!=='undefined' && kh ? SL_KHMON[kh] || [] : []; },
    /* KHO.hssvPhu() → [{ten, so (CCCD HSSV), kh, ku, dn, xong}] — HSSV trong món Mẫu 31 mới nhất (cần slKhMonNap()) · 3.228 */
    hssvPhu: function(){ return typeof SL_PHU!=='undefined' ? SL_PHU.filter(function(p){ return p.loai==='hs'; }) : []; },
    /* KHO.coMonMoi() → true khi chỉ mục món đã theo Mẫu 31 mới nhất */
    coMonMoi: function(){ return typeof SL_PHU_KY!=='undefined' && !!SL_PHU_KY && typeof slMau31Moi==='function' && SL_PHU_KY===slMau31Moi(); },
    /* KHO.coDanhBa() → true khi đã có danh bạ (đã nạp Mẫu 31) */
    coDanhBa: function(){ return typeof SL_DB!=='undefined' && !!(SL_DB && SL_DB.kh); },
    /* KHO.dsDanhBa() → [mã KH] trong danh bạ */
    dsDanhBa: function(){ return this.coDanhBa() ? Object.keys(SL_DB.kh) : []; },
    /* KHO.timCCCD(số CCCD) → mã KH trên danh bạ có CCCD đó | '' (chỉ mục dựng lại khi danh bạ đổi) */
    timCCCD: function(cccd){ cccd = String(cccd||'').replace(/\D/g, ''); if(cccd.length<9 || !this.coDanhBa()) return '';
      if(CCCD_CM.db!==SL_DB){ CCCD_CM = {db:SL_DB, m:{}}; Object.keys(SL_DB.kh).forEach(function(k){ var c = String(SL_DB.kh[k].cccd||'').replace(/\D/g, ''); if(c) CCCD_CM.m[c] = k; }); }
      return CCCD_CM.m[cccd] || ''; },
    /* KHO.tim(chuỗi, tối đa) → [{m: mã KH, ten, …}] — tìm tên / CCCD / mã KH / số KU / ngày sinh (bọc slTimKH) */
    tim: function(q, n){ try { return slTimKH(q, n); } catch(e){ return []; } },
    /* KHO.cccd(maKH, tổ?, laTT?) → {cccd, ncap, noiCap, ns, tu (nguồn), ly (lý do thiếu), han:{kq, chu, den}} (bọc cccdCua) · QT-13 */
    cccd: function(kh, t, laTT){ return cccdCua(kh, t, laTT); },
    /* KHO.hanCCCD(số, ngày sinh, ngày cấp) → {kq:'ok'|'sap'|'het'|'?', chu, den} (bọc toCCCDHan) · QT-13 */
    hanCCCD: function(so, ns, ncap){ return toCCCDHan(so, ns, ncap); },
    /* KHO.tk105(maKH) → {ds:[{stk, t105, ndk}], ky, trung, daChon} | null — Sao kê TK 105 gắn kỳ đang dựng; TK anh chọn đứng đầu (bọc tkCua) · QT-11 */
    /* 3.380 KHO.hoVay(maTo) → [hộ vay] 1 dòng / khách: Mẫu 31 + Sao kê TK 105 cùng ngày + tổ (js/72, docs/THIET_KE_HO_VAY.md) · KHO.hoVayKH(kh) → 1 hộ */
    /* 3.381 KHO CHUẨN (js/73): gốc Mẫu 31 nguyên bản + gắn thêm TK 105 / 104 (mã KH), Nợ QH / khoanh / KHĐ (số KU), tổ (mã tổ) — tab chỉ truy vấn, không tự ghép */
    kc: function(){ return co() && typeof kcDung==='function' ? kcDung(TO_K) : null; },
    kcKH: function(kh){ return co() && typeof kcKH==='function' ? kcKH(TO_K, kh) : null; },
    kcKU: function(ku){ return co() && typeof kcKU==='function' ? kcKU(TO_K, ku) : null; },
    kcTo: function(ma){ return co() && typeof kcTo==='function' ? kcTo(TO_K, ma) : {dong:[], lap:[]}; },
    hoVay: function(ma){ return typeof hvDung==='function' ? hvDung(ma) : []; },
    hoVayKH: function(kh){ return typeof hvDungKH==='function' ? hvDungKH(kh) : null; },
    tk105: function(kh){ return typeof tkCua==='function' ? tkCua('tk105', kh) : null; },
    /* KHO.tk104(maKH tổ trưởng) → như tk105, Sao kê TK 104 (chỉ tham khảo — TK đang dùng ở KHO.bangTo) · QT-12 */
    tk104: function(kh){ return typeof tkCua==='function' ? tkCua('tk104', kh) : null; },
    /* KHO.saoKe(loại 'tk104'|'tk105') → {ky, rows} | null — bảng Sao kê gắn kỳ đang dựng */
    saoKe: function(loai){ return typeof tkBang==='function' ? tkBang(loai) : null; },
    /* KHO.thanhVienTW() → đối chiếu Mẫu 01/TV với app (cần cho ra khỏi tổ…) | null (bọc tvDoiChieu) · QT-14 */
    thanhVienTW: function(){ return co() && typeof tvDoiChieu==='function' ? tvDoiChieu(TO_K.B) : null; },
    /* KHO.tv01(maKH) → dòng Mẫu 01/TV của khách | null · QT-14 */
    tv01: function(kh){ return typeof tv01Cua==='function' ? tv01Cua(kh) : null; },
    /* KHO.tvChuan(maTo | tổ) → {tong, coNo, khongNo, laiTon, choRa, bs, kyTW, ds:[{kh, ten, dn, lt, t105, loai:'no'|'105'|'lai'|'ra', nguon}]} | null · QT-18 */
    tvChuan: function(x, K){ var t = typeof x==='string' ? (K ? K.to[x] : toThat(x)) : x; if(!t || (!K && !co())) return null; try { return tvChuan(t, K); } catch(e){ return null; } },
    /* KHO.duNoAp(kỳ) → Promise<{ky, ds:[{xa, tenXa, thon, tenThon, ct (mã 2 số), nguon (1 TW / 2 ĐP / 0 không rõ), dn (ĐỒNG), mon}]} | null>
       — dư nợ Mẫu 31 kỳ đó gộp theo xã × thôn × chương trình × nguồn; chỉ món còn dư nợ (> 0, chưa CLOSE), mỗi khế ước 1 lần (bỏ dòng lặp).
       Chưa có Mẫu 31 kỳ đó → null. Chỉ đọc. Dùng: 🎯 Phân bổ KH (QT-15 chế độ chính xác) — P1 KE_HOACH_PHAN_BO_KH (anh 20/10/2026) */
    duNoAp: function(ky){
      if(!ky || !this.coBang('hstd', ky)) return Promise.resolve(null);
      var nguon = pbNguon;   /* 3.529: dùng chung pbNguon (js/47) — trước chép trùng thân hàm */
      return slBo(ky).then(function(B){
        var g = {}, ku = {}, ds = [];
        ((B && B.co && B.co.hstd) || []).forEach(function(o){
          if(!o.ku || ku[o.ku] || o.ttMon==='CLOSE' || !((+o.dn || 0) > 0)) return; ku[o.ku] = 1;
          var nv = nguon(o.nguon), k = o.xa+'|'+o.thon+'|'+o.ct+'|'+nv, d = g[k];
          if(!d){ d = g[k] = {xa:String(o.xa || ''), tenXa:String(o.tenXa || ''), thon:String(o.thon || ''), tenThon:String(o.tenThon || ''), ct:String(o.ct || ''), nguon:nv, dn:0, mon:0}; ds.push(d); }
          d.dn += +o.dn; d.mon++; });
        return {ky:ky, ds:ds};
      });
    },
    /* ---------- 3.328 (P0 — docs/KE_HOACH_KHO_KTGS.md, TK 2 làm song song TK 3): cửa cho KTGS — chỉ đọc, trả đúng dạng KTGS đang dùng,
       KHÔNG gán biến của KTGS (KT_K / KT_GN / KT_TRUOC); KTGS chưa gọi (TK 3 đang giữ file) — sau bàn giao thay thân ktNguon* bằng các cửa này ---------- */
    /* tháng 'YYYY-MM' → {ky, tam}: Mẫu 31 chốt tháng; chưa chốt → Mẫu 31 ngày mới nhất trong tháng (tam:true); không có → null */
    chotThang: function(th){ if(!th) return null; th = String(th).slice(0, 7); if(this.coBang('hstd', th)) return {ky:th, tam:false};
      var ds = slCacNgay('hstd', th); return ds.length ? {ky:ds[ds.length-1].ky, tam:true} : null; },
    /* ngày ISO → {ky, ngay, lui}: Mẫu 31 đúng ngày; không có → ngày gần nhất TRƯỚC đó (lui:true; chốt tháng tính là ngày cuối tháng); không có → null */
    theoNgay: function(iso){ if(!iso) return null; var tot = null;
      Object.keys(SLM.bang).forEach(function(k){ var e = SLM.bang[k]; if(e.loai!=='hstd') return; var ky = String(e.ky), ng = ky.length>7 ? ky : tdnCuoiKy(ky);
        if(ng<=iso && (!tot || ng>tot.ngay || (ng===tot.ngay && ky.length===7))) tot = {ky:ky, ngay:ng}; });
      return tot ? {ky:tot.ky, ngay:tot.ngay, lui:tot.ngay!==iso} : null; },
    /* BC0437 / BC0438 cùng kỳ (hoặc cùng tháng, không thì bản mới nhất — luật KTGS 3.333) → Promise {e, rows, theoTo} / {e, rows} | null */
    bc37: function(ky){ return this._bc('k37', ky); },
    bc38: function(ky){ return this._bc('k38', ky); },
    _bc: function(L, ky){ var ds = Object.keys(SLM.bang).map(function(k){ return SLM.bang[k]; }).filter(function(e){ return e.loai===L; }).sort(function(a, b){ return slThuTu(a.ky)<slThuTu(b.ky) ? 1 : -1; });
      var e = ds.find(function(x){ return x.ky===ky; }) || ds.find(function(x){ return slThang(x.ky)===slThang(ky); }) || ds[0]; if(!e) return Promise.resolve(null);
      return slDocBang(L, e.ky).then(function(b){ if(!b) return null; var rows = slMoBang(b), x = {e:e, rows:rows}; if(L==='k37'){ x.theoTo = {}; rows.forEach(function(o){ x.theoTo[o.to] = o; }); } return x; }); },
    /* số dư TK 105 từng khách tháng liền trước kỳ K (K.thang) — như ktTruocNap → Promise {ky, co, t105:{maKH: số dư}} */
    t105Truoc: function(K){ var tr = kyLui(K && K.thang || K, -1); if(!this.coBang('hstd', tr)) return Promise.resolve({ky:tr, co:false, t105:{}});
      return slBo(tr).then(function(B){ var t = {}; (B.co.hstd||[]).concat(B.lap||[]).forEach(function(o){ if(o.kh) t[o.kh] = slT105Them(t, o, o.kh); });   /* 3.409 QT-C-01 cộng sổ */
        return {ky:tr, co:true, t105:t}; }).catch(function(){ return {ky:tr, co:false, t105:{}}; }); },
    /* món giải ngân trong tháng th — như 1 tháng của ktGNNap → Promise {ky, ngay, ds:{maTo:{t, mon}}} | null (chưa có Mẫu 31) */
    monGN: function(th, ky){ var co = ky && String(ky).length>7 && slThang(ky)===String(th).slice(0, 7) && this.coBang('hstd', ky) ? {ky:String(ky), tam:true} : this.chotThang(th); if(!co) return Promise.resolve(null);   /* 3.513: ky = Mẫu 31 ngày trong tháng th (kỳ chọn) — không truyền thì như cũ */ var nd = co.tam ? co.ky : '';
      return (typeof toNap==='function' ? toNap(co.ky).catch(function(){}) : Promise.resolve()).then(function(){ return slBo(co.ky); }).then(function(B){ var hs = B.co.hstd || [], gap = {}, D1 = {}, KH = {};   /* 3.522: qua toNap trước → lãi tồn đã trừ lãi dồn (QT-C-03) như thẻ tổ */
        hs.forEach(function(o){ if(!o.kh) return; var k = KH[o.kh] = KH[o.kh] || {lt:0, t105:0, loai:false}; k.lt += laiTon(o); k.t105 = slT105Them(k, o); if((o.qh||0)>0 || (o.kn||0)>0) k.loai = true; });   /* 3.333: như KT_GN.kh của KTGS 3.329 */
        hs.forEach(function(o){
          if(!o.ku || gap[o.ku] || !o.to || o.to===TO_GIA || !((o.gnT||0)>0)) return;
          if(nd && o.c_ngay_gn_cuoi_cung){ var g = ktGNNgay(o); if(g && /^\d{4}-\d{2}-\d{2}$/.test(g) && (slThang(g)!==th || g>nd)) return; }
          gap[o.ku] = 1;
          var x = D1[o.to] = D1[o.to] || {t:{ma:o.to, ten:o.toTen||'', tenThon:o.tenThon||'', tenXa:o.tenXa||'', xa:o.xa, dv:String(o.dv||'')}, mon:[]};
          x.mon.push(o); });
        Object.keys(D1).forEach(function(m){ D1[m].mon.sort(function(a, b){ return ktTheoKH(a, b) || (a.ku<b.ku ? -1 : 1); }); ktMaKV(D1[m].mon); });
        return {ky:co.ky, ngay:nd, ds:D1, kh:KH}; }); }
  };
})();

/* ---------- lõi kho (dời từ js/25 ở 3.216 — giữ tên hàm cũ để mọi chỗ gọi cũ vẫn chạy; tab mới gọi qua KHO.*) ---------- */
function hsoKhach(kh, t){   /* nhân thân khách: danh bạ (Mẫu 31 các kỳ) + dòng Mẫu 31 kỳ đang xem */
  var c = (SL_DB && SL_DB.kh && SL_DB.kh[kh]) || {}, r0 = ((TO_K && t && TO_K.kh[t.ma]) || []).find(function(o){ return o.kh===kh && o.cccd; }) || {};
  var g = function(f){ return c[f] || r0[f] || ''; };
  return {kh:kh, ten:g('ten'), ns:g('ns'), cccd:g('cccd'), ncap:g('ncap'), noiCap:g('noiCap'), ap:hsoApTen({tenThon:g('tenThon')}) || (t ? hsoApTen(t) : ''), tenXa:g('tenXa') || (t ? t.tenXa : '')};
}
function hsoTTKH(t){   /* mã KH của tổ trưởng: DSTO / Thông tin tổ trưởng; không có → tổ viên trùng tên (chỉ 1 người) */
  if(t.cif) return {kh:t.cif, cc:'Mã CIF TT (Mẫu 31 / Mẫu 18)'};   /* 3.201: hệ thống ghi sẵn mã KH tổ trưởng trên từng dòng */
  var m = (t.ds && t.ds.ttKH) || (t.tt && t.tt.ttKH) || ''; if(m) return {kh:m, cc:'mã KH tổ trưởng trên Danh sách tổ'};
  var ds = {}; ((TO_K && TO_K.kh[t.ma]) || []).forEach(function(o){ if(o.kh && slChuan(o.ten)===slChuan(t.ten)) ds[o.kh] = 1; });
  var k = Object.keys(ds); return k.length===1 ? {kh:k[0], cc:'tổ viên trùng tên tổ trưởng'} : {kh:'', cc:''};
}
