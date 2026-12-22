/* ===== 3.673 (anh 21/12/2026 — làm mới tab Scan cho CCCD: "anh sẽ scan 1 cccd lên, app sẽ tự đọc số cccd và so với mẫu 31 mới nhất và mẫu 31 đầu năm…
   nếu là tổ trưởng thì ghi nhận thêm là tổ trưởng… mục tiêu là anh cần quan trọng nhất là cccd của tổ trưởng, tổ phó, còn hộ vay sẽ thu thập từ từ"
   → "đổi tên là Scan CCCD" → "em gom code 1 lần anh ktra cho dể"): SCC — 🪪 SCAN CCCD, tab của Tủ tài liệu (ngăn 7, slTab 'scc', cạnh tab Scan).
   ① SỔ TRA (chỉ đọc): khóa = mã KH (CIF tổ trưởng cũng là mã KH), chưa có mã KH → số CCCD.
      Mẫu 31 = danh bạ khách các kỳ đã nạp (KHO.dsKhach — có kỳ 31/12 năm trước nếu đã nạp) · Danh sách tổ mới nhất (dsTTDs[0]) → Tổ trưởng ·
      Danh sách tổ các kỳ trước → Tổ trưởng cũ. Vai trò (Danh sách tổ) tách riêng với có vay hay không (Mẫu 31). Tổ / ấp luôn tính lại từ Mẫu 31 + Danh sách tổ.
      Tổ phó: chừa sẵn (M.TP = false — anh 21/12 "tổ phó tạm thời chưa chuẩn, để làm sau, chừa sẵn").
   ② QUÉT: 🖼 ảnh có sẵn (chọn nhiều, cả PDF) · 📷 webcam gắn ngoài / camera (màn camera của Scan — chọn camera, nhớ camera) → bộ cắt nắn lọc của Scan (js/13 XLN,
      che 'the') → đọc QR / mã máy đọc (docCCCD js/41) → ghép 2 mặt theo số CCCD (không đọc ra số → ghép theo thứ tự, có dấu) → mỗi người 1 dòng: ô Số CCCD + ô Họ tên
      (gõ là tra ngay), ✏ chỉnh khung (màn kéo 4 góc của Scan), ⟳ xoay, ⇄ đổi mặt; người đã có bản → anh chọn Giữ bản cũ / Dùng bản mới (bản cũ vào 🗑 Thùng rác).
   ③ LƯU: ghi vào danh sách Scan có sẵn (D.scan, che 'the' — đồng bộ / Thùng rác / lên Drive như cũ, tab Scan cũ vẫn thấy) — tên chuẩn "MãKH - Họ tên - CCCD";
      chưa có mã KH → "SốCCCD - Họ tên - CCCD" ở thư mục CCCD (bản lập ở tab này, cờ scc).
   ④ ☁ DỰNG LẠI TỪ DRIVE: chỉ ĐỌC 2 thư mục CCCD + Scan chờ sắp xếp, tách tên file → thêm bản còn thiếu / bổ sung bản thiếu thông tin; xem trước, anh bấm mới ghi.
   ⑤ CHỐT CHẶN XÓA (js/36 kdDbnAp · js/36b DBN.day): lệnh "xóa bản scan / Chữ ký · CCCD" từ máy khác không kèm Thùng rác / xóa hẳn → không áp, giữ bản, ghi Nhật ký đồng bộ;
      máy này định gửi > 10 lệnh xóa như vậy trong 1 lượt → dừng, báo. ⑥ KIỂM KHI MỞ: số bản CCCD (cả Thùng rác) giảm > 10 so với lần trước → báo, gợi ý Dựng lại.
   ⑦ ✓ CCCD ở Tra cứu KH (danh sách + thẻ khách): có bản CCCD theo mã KH / số CCCD — xanh đã lên Drive, vàng chỉ trong máy; bấm xem ảnh.
   3.674 (anh 21/12 "bố cục lại như tab cũ" … "Scan CCCD chỉ là nghiệp vụ quản lý, lưu trữ cccd" → "em code và gộp luôn"):
      ② quét gọi dịch vụ quét chung QUET (js/99mq) — ở đây chỉ đọc số / ghép / tra; tab: thanh nút bố cục tab Scan cũ (mã riêng) · chip Tất cả / Tổ trưởng / Hộ vay /
      Chưa xác định / TT còn thiếu CCCD / ⚠ Cần khai · LỌC ĐỊA BÀN dùng chung (pvVeCay 'scc') · ▦ Bảng (Họ tên + huy hiệu gọn · Mã KH · Tổ trưởng · Ấp · Ngày · Lưu ✏) /
      ☰ Danh sách / 🌳 Cây · ▣ Khung xem (↑ ↓) · ✏ Sửa / khai báo + Khai chung tổ (ô khai tay k.tay: không ghi đè, khác số liệu → ⚠) · Xóa / Chép / In ghép dùng hàm sẵn có.
   3.676 (anh 22/12 ảnh hộp Sửa bản quét cũ "làm như vậy và cải tiến thêm"): ✏ Sửa bản quét — trái ô nhập (khung App đọc từ thẻ, Họ tên · Số CCCD · Mã KH,
      🔎 Tra Mẫu 31 các kỳ / 👑 DS tổ trưởng các kỳ → bảng chọn, Xã › Điểm › Ấp › nút tổ), phải ảnh 2 mặt (📷 / 🖼 thay mặt) · bản chưa có tổ lọc theo tên xã / ấp · 💾 Xuất file (js/50).
   3.677 (anh 22/12 "1 số tổ đã tất nợ hoặc ko vay sẽ sót"): nhận tổ trưởng M.timTT — mã KH · số CCCD (kể cả có mã KH mà Mã TT trống) · CMND cũ trên thẻ ·
      số mất 0 đầu · họ tên + ngày sinh; chỉ trùng tên + cùng tổ → ⚠ không tự gán.
   3.678 (anh 22/12): luật gán tổ — tổ trưởng → tổ của mình · còn vay (Mẫu 31 mới nhất) → tổ Mẫu 31 · hết vay → chỉ ấp; ✏ Sửa có cây LỌC ĐỊA BÀN ('sccs') + 💡 Máy gợi ý.
   3.679 (anh 22/12 "1 số tổ trưởng bị lưu trùng 2 lần, đã đọc ra số cccd thì chỉ chọn 1 KH"): khóa người M.khoa (mã KH ⇄ số CCCD qua Mẫu 31 / DS tổ) cho
      lúc quét, Dựng lại Drive, chip ⧉ Trùng + hộp Gộp (giữ bản đẹp, bổ sung chỗ thiếu, bản kia vào Thùng rác); đã có số thì họ tên + ngày sinh chỉ ⚠ gợi ý.
   3.680 (anh 22/12 "hiện phần chỉnh… các bước chọn in hay lưu" · "đọc lại quy trình scan cũ"): quét xong → ① Chỉnh › ② Xem › ③ Lưu & gửi như tab Scan cũ,
      ảnh vẫn do QUET cắt (anh: bản mới nhận viền tốt hơn) — M.buoc1 / buoc2 / buoc3.
   3.682 (anh 22/12 "vừa vay, vừa tt cũ chỉ cần hiện 1 dòng"): 🔎 Tra trong hộp Sửa — người có ở Mẫu 31 và Danh sách tổ trưởng (cùng mã KH / số) hiện 1 dòng, đủ nhãn — M.gopKQ.
   ES5, 1 không gian tên; cắm rút: bỏ dòng <script> → mất tab Scan CCCD, chốt chặn, dấu ✓ — phần khác như cũ. ===== */
var SCC = (function(){
  var M = {TP:false, SO:null, HANG:[], loc:'tat', tim:'', CHAN:10, KH:null, canhBao:null};
  M.so = function(s){ return String(s == null ? '' : s).replace(/\D/g, ''); };
  M.la = function(k){ return !!k && k.che!=='tailieu'; };
  M.ds = function(){ return (D.scan || []).filter(M.la); };
  M.h = function(s){ return coChuHTML(s); };
  M.ten = function(s){ return typeof tenHoaDau==='function' ? tenHoaDau(s) : String(s || '').trim(); };
  M.kh = function(){ return (typeof KHO!=='undefined' && KHO.dsKhach && KHO.dsKhach()) || {}; };

  /* ---------- ① SỔ TRA ---------- */
  M.napSo = function(ep){
    if(M.SO && !ep && M.SO.db===(KHO.phienDanhBa && KHO.phienDanhBa()) && M.SO.soDs===M.soDs()) return Promise.resolve(M.SO);
    var S = {db:KHO.phienDanhBa && KHO.phienDanhBa(), soDs:M.soDs(), tt:{}, ttSo:{}, ttSo0:{}, ttTen:{}, tp:{}, kyDs:'', nTT:0, dsTT:[], ttTo:{}};
    return (typeof dsTTDs==='function' ? dsTTDs() : Promise.resolve([])).catch(function(){ return []; }).then(function(B){
      (B || []).forEach(function(b, i){ (b.rows || []).forEach(function(r){
        var kh = String(r.ttKH || '').trim(), so = M.so(r.cccd), o = {vai:i===0 ? 'tt' : 'ttCu', ma:kh, so:so, ten:M.ten(r.toTen || ''), maTo:String(r.to || ''), ap:r.tenThon || '', xa:r.tenXa || '', ky:b.ky, ns:M.ngay8(r.ns)};
        if(!o.ten && !kh && !so) return;
        if(i===0){ S.nTT++; S.dsTT.push(o); if(o.maTo && !S.ttTo[o.maTo]) S.ttTo[o.maTo] = o; }
        if(kh && !S.tt[kh]) S.tt[kh] = o; if(so && !S.ttSo[so]) S.ttSo[so] = o;
        if((so.length===11 || so.length===8) && !S.ttSo0['0'+so]) S.ttSo0['0'+so] = o;   /* 3.677: file Excel để cột CCCD dạng số → mất số 0 đầu */
        var kt = sxChuan(o.ten); if(kt) (S.ttTen[kt] = S.ttTen[kt] || []).push(o);
        var p = String(r.phoKH || '').trim(); if(i===0 && p && !S.tp[p]) S.tp[p] = {vai:'tp', ma:p, so:'', ten:M.ten(r.phoTen || ''), maTo:String(r.to || ''), ap:r.tenThon || '', xa:r.tenXa || ''}; }); });
      S.kyDs = B && B.length ? B[0].ky : '';
      M.SO = S; return S; }); };
  M.soDs = function(){ return typeof KHO!=='undefined' && KHO.dsBang ? KHO.dsBang('dsto').length : 0; };
  M.soRong = function(){ return M.SO || {tt:{}, ttSo:{}, ttSo0:{}, ttTen:{}, tp:{}, nTT:0, dsTT:[], ttTo:{}}; };
  /* ---- 3.677 (anh 22/12 "có t/h cccd của tổ trưởng nhưng app ko tự nhận được" · "1 số tổ đã tất nợ hoặc ko vay sẽ sót, em làm kỹ chỗ này"): NHẬN TỔ TRƯỞNG
     theo thứ tự: ① mã KH = Mã TT (CIF) ② số CCCD — kể cả bản đã có mã KH mà Danh sách tổ bỏ trống Mã TT (tổ trưởng không vay / đã tất toán)
     ③ CMND cũ 9 số đọc từ QR thẻ (file còn ghi CMND) ④ số bị mất số 0 đầu (Excel) ⑤ họ tên + ngày sinh (chỉ 1 người)
     → {tt, theo}. Chỉ trùng họ tên + cùng tổ (không có ngày sinh) → {nghi} — KHÔNG tự gán, báo ⚠ để anh xác nhận ở ✏. Mã TT khác mã KH của bản → nghi. ---- */
  M.ngay8 = function(v){ v = String(v || '').trim(); var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(v); if(m) return m[1]+m[2]+m[3];
    m = /^(\d{1,2})[\/.\-](\d{1,2})[\/.\-](\d{4})/.exec(v); if(m) return m[3]+('0'+m[2]).slice(-2)+('0'+m[1]).slice(-2); return /^\d{8}$/.test(v) ? v.slice(4)+v.slice(2, 4)+v.slice(0, 2) : ''; };
  M.ttTheoSo = function(so, ma){ var S = M.soRong(); so = M.so(so); if(!so) return null; var t = S.ttSo[so] || S.ttSo0[so] || null; return t && (!ma || !t.ma || t.ma===ma) ? t : null; };
  M.timTT = function(q){ var S = M.soRong(), ma = q.ma || '', nguoi = function(o){ return o.ma || o.so || sxChuan(o.ten)+'|'+o.ns; };
    var nhan = function(t, theo){ return ma && t.ma && t.ma!==ma ? {nghi:{tt:t, theo:theo+' — nhưng Mã TT '+t.ma+' khác mã KH '+ma}} : {tt:t, theo:theo}; };
    if(ma && S.tt[ma]) return {tt:S.tt[ma], theo:'mã KH = Mã TT'};
    var so = M.so(q.so), cm = M.so(q.cmnd);
    if(so && S.ttSo[so]) return nhan(S.ttSo[so], 'số CCCD');
    if(cm && cm!==so && S.ttSo[cm]) return nhan(S.ttSo[cm], 'số CMND cũ trên thẻ');
    if(so && S.ttSo0[so]) return nhan(S.ttSo0[so], 'số CCCD (file mất số 0 đầu)');
    if(cm && S.ttSo0[cm]) return nhan(S.ttSo0[cm], 'số CMND cũ (file mất số 0 đầu)');
    var ten = sxChuan(q.ten || ''), ds = ten ? S.ttTen[ten] || [] : [];
    if(!ds.length) return {};
    if(q.ns){ var d = ds.filter(function(o){ return o.ns && o.ns===q.ns; }), ng = {}; d.forEach(function(o){ ng[nguoi(o)] = 1; });
      if(d.length && Object.keys(ng).length===1){
        /* 3.679 (anh 22/12 "khi đã đọc ra số cccd rồi thì sẽ chọn dc 1 KH thôi, ko còn theo tên hay thứ khác nữa"): đã có số mà số không khớp → chỉ gợi ý */
        if(so || cm) return {nghi:{tt:d[0], theo:'trùng họ tên + ngày sinh (số trên thẻ không khớp Danh sách tổ)'}};
        return nhan(d[0], 'họ tên + ngày sinh'); } }
    var g = q.maTo ? ds.filter(function(o){ return o.maTo===q.maTo; }) : [];
    if(g.length) return {nghi:{tt:g[0], theo:'trùng họ tên, cùng tổ'}};
    return {}; };
  /* Mẫu 31 kỳ 31/12 năm trước đã nạp chưa (anh 21/12 "nên lấy kỳ 31/12 năm trc") */
  M.kyDauNam = function(){ var y = new Date().getFullYear()-1; return String(y)+'-12'; };
  M.coDauNam = function(){ var k = M.kyDauNam(); return (KHO.dsKyHS ? KHO.dsKyHS() : []).some(function(x){ return String(x).slice(0, 7)===k; }); };
  /* thông tin 1 người theo khóa → {ma, so, ten, vai, coVay, maTo, tenTo, ap, xa, diem, theo} */
  M.nguoi = function(ma, tt, so, theo){
    var S = M.soRong(), KH = M.kh(), c = ma ? KH[ma] : null; tt = tt || (ma && S.tt[ma]) || M.ttTheoSo(so || (c && c.cccd), ma) || null;   /* 3.677: có mã KH mà Danh sách tổ bỏ trống Mã TT → vẫn nhận theo số CCCD */
    var tp = M.TP && ma && !tt ? S.tp[ma] || null : null;
    var vay = M.conVay(c), r = {ma:ma || '', so:M.so(so) || M.so(c && c.cccd) || (tt && tt.so) || '', ten:'', vai:'', coVay:vay, coKH:!!c, maTo:'', tenTo:'', ap:'', xa:'', diem:'', theo:theo || '', toTheo:'', toCu:'', toCuKy:''};
    r.ten = M.ten((c && c.ten) || (tt && tt.ten) || (tp && tp.ten) || '');
    r.vai = tt ? tt.vai : tp ? 'tp' : c ? 'vay' : '';
    /* 3.678 (anh 22/12 "nếu còn vay thì nhận tổ theo mẫu 31, còn ko còn thì nhận đến ấp, nếu là tổ trưởng mặc định đưa vào tổ đó"):
       tổ trưởng (DS tổ mới nhất) → tổ của mình · còn vay (Mẫu 31 mới nhất) → tổ theo Mẫu 31 · hết vay / không vay / TT cũ không vay → chỉ xã, ấp (tổ cũ thành gợi ý) */
    var nguon = (tt && tt.vai==='tt') ? tt : c && vay ? {maTo:c.to, ap:c.tenThon, xa:c.tenXa} : tp && !c ? tp : null;
    if(nguon){ r.maTo = String(nguon.maTo || ''); r.ap = nguon.ap || ''; r.xa = nguon.xa || ''; r.toTheo = nguon===tt ? 'tt' : nguon===tp ? 'tp' : 'vay'; }
    else if(c || tt){ var cu = c || tt; r.ap = (c ? c.tenThon : tt.ap) || (tt && tt.ap) || ''; r.xa = (c ? c.tenXa : tt.xa) || (tt && tt.xa) || ''; r.toTheo = 'ap';
      r.toCu = String((c && c.to) || (tt && tt.maTo) || ''); r.toCuKy = (c && c.to ? c.ky : tt && tt.ky) || ''; if(!cu) r.toTheo = ''; }
    var d = r.maTo && KHO.toDanhBa ? KHO.toDanhBa(r.maTo) || {} : {}; r.tenTo = M.ten(d.ten || ''); r.diem = d.diem || '';
    if(!r.ap && d.tenThon) r.ap = d.tenThon;
    return r; };
  /* còn vay = có món vay ở Mẫu 31 MỚI NHẤT đã nạp (danh bạ giữ kỳ cũ của người đã tất toán → không tính) */
  M.conVay = function(c){ if(!c || !(c.mon>0)) return false; var m = (KHO.dsKyHS ? KHO.dsKyHS() : [])[0] || '';   /* kỳ Mẫu 31 mới nhất (qua KHO) */
    return !m || !c.ky || typeof slThuTu!=='function' || slThuTu(c.ky)>=slThuTu(m); };
  /* tra theo ô Số (12 / 9 số CCCD · 10 số mã KH) hoặc Họ tên → người | {ds:[ứng viên]} | {khong, ly} */
  M.tra = function(o){
    var S = M.soRong(), KH = M.kh(), so = M.so(o.so), ma = M.so(o.ma), ten = String(o.ten || '').trim(), tt = null, theo = '';
    if(!ma && so.length===10){ ma = so; so = ''; }
    if(ma){ if(!KH[ma] && !S.tt[ma] && !S.tp[ma]) return {khong:1, so:so, ma:ma, ly:'Mã KH '+ma+' không có trong Mẫu 31 / Danh sách tổ'}; theo = 'mã KH'; }
    else if(so){
      ma = KHO.timCCCD ? KHO.timCCCD(so) || '' : '';
      if(ma) theo = 'số CCCD (Mẫu 31)';
      else if(S.ttSo[so] || S.ttSo0[so]){ tt = S.ttSo[so] || S.ttSo0[so]; ma = tt.ma; theo = 'CCCD tổ trưởng (Danh sách tổ'+(tt.vai==='ttCu' ? ' '+(typeof slKyChu==='function' ? slKyChu(tt.ky) : tt.ky) : '')+')'; } }
    else if(ten){ var ds = M.timTen(ten); if(ds.length===1){ ma = ds[0].ma; tt = ds[0].tt; so = ds[0].so; theo = 'họ tên'; } else if(ds.length) return {ds:ds.slice(0, 8), ten:ten}; }
    if(!ma && !tt) return {khong:1, so:so, ten:ten, ly:so || ten ? 'Không có trong Mẫu 31 / Danh sách tổ' : 'Chưa đọc được số CCCD'};
    return M.nguoi(ma, tt, so, theo); };
  /* tìm theo họ tên (bỏ dấu): khách Mẫu 31 + tổ trưởng Danh sách tổ → [{ma, so, tt}] */
  M.timTen = function(ten){
    var t = sxChuan(ten), KH = M.kh(), S = M.soRong(), ra = [], co = {};
    if(t.split(' ').length<2) return [];
    var them = function(x){ var k = x.ma || 's'+x.so; if(!k || co[k]) return; co[k] = 1; ra.push(x); };
    Object.keys(KH).forEach(function(ma){ if(sxChuan(KH[ma].ten)===t) them({ma:ma, so:M.so(KH[ma].cccd), tt:S.tt[ma] || null}); });
    Object.keys(S.tt).concat(Object.keys(S.ttSo)).forEach(function(k){ var x = S.tt[k] || S.ttSo[k]; if(x && sxChuan(x.ten)===t) them({ma:x.ma, so:x.so, tt:x}); });
    if(!ra.length && KHO.tim) KHO.tim(ten, 8).forEach(function(r){ if(r && r.m) them({ma:r.m, so:M.so((KH[r.m] || {}).cccd), tt:S.tt[r.m] || null}); });
    return ra; };
  M.VAI = {tt:['Tổ trưởng', 'nh-tim'], ttCu:['Tổ trưởng cũ', 'nh-xam'], tp:['Tổ phó', 'nh-tim'], vay:['Hộ vay', 'nh-lam']};
  M.vaiHTML = function(r){ if(!r || r.khong || r.ds) return '<span class="nh nh-vang">Chưa xác định</span>';
    var v = M.VAI[r.vai] || ['—', 'nh-xam'], h = '<span class="nh '+v[1]+'">'+v[0]+'</span>';
    if(r.vai!=='vay' && r.coKH) h += ' <span class="nh nh-lam">'+(r.coVay ? 'có vay' : 'đã tất toán')+'</span>';
    else if(r.vai==='vay' && !r.coVay) h = '<span class="nh nh-xam">Đã tất toán</span>';
    return h; };
  M.noiHTML = function(r){ return M.h([r.maTo ? 'Tổ '+r.maTo+(r.tenTo ? ' · '+r.tenTo : '') : '', r.ap, r.xa].filter(Boolean).join(' · ')); };

  /* ---------- ② QUÉT — 3.674: gọi dịch vụ quét chung QUET (js/99mq: Quét gì?, camera / ảnh có sẵn, cắt thẻ, tách tờ photo, chỉnh 4 góc);
     ở đây chỉ nghiệp vụ: đọc số CCCD, ghép 2 mặt, tra Mẫu 31 + Danh sách tổ ---------- */
  M.uAnh = function(it){ if(it && it.b && !it.u) it.u = URL.createObjectURL(it.b); return it ? it.u || '' : ''; };
  M.boU = function(it){ if(it && it.u){ try{ URL.revokeObjectURL(it.u); }catch(e){} it.u = ''; } };
  M.doc = function(it){ return (typeof docCCCD==='function' ? docCCCD(it.b, null) : Promise.resolve(null)).catch(function(){ return null; }).then(function(r){ it.r = r && r.cccd ? r : null;
    if(it.r && /máy đọc|MRZ/i.test(String(it.r.nguon || ''))) it.mat = 'sau'; return it; }); };
  M.tienDo = function(i, n){ M.dang = n && i<n ? 'Đang đọc ảnh '+i+'/'+n+'…' : n ? 'Đang đọc số CCCD…' : '';
    var t = document.getElementById('scc-dang'); if(t) t.textContent = M.dang; else M.veLai(); };
  /* cho = người đang quét cho (từ dòng "Tổ trưởng còn thiếu CCCD" / 🔄 Thay bản mới) — ảnh không đọc ra số thì gán người này */
  M.quet = function(cho){
    if(typeof QUET==='undefined') return baoLoi('Thiếu dịch vụ quét chung (js/99mq-quet-chung.js).');
    M.CHO_NG = cho || null;
    QUET.mo({loai:['cccd', 'photo', 'ky'], tieuDe:cho ? 'Quét CCCD cho '+(cho.ten || cho.ma || cho.so) : 'Quét gì?', tienDo:M.tienDo, xong:function(ds){ return M.nhanQuet(ds); }}); };
  M.nhan = function(files){ files = [].slice.call(files || []); if(!files.length || typeof QUET==='undefined') return Promise.resolve();
    return QUET.xuLy(files, 'cccd', M.tienDo).then(function(ds){ return M.nhanQuet(ds, files.length); }); };
  M.nhanQuet = function(ds, nFile){
    return ds.reduce(function(p, it){ return p.then(function(){ return M.doc(it); }); }, Promise.resolve()).then(function(){ return M.napSo(); }).then(function(){
      M.dang = ''; var cho = M.CHO_NG; M.CHO_NG = null;
      var moi = M.ghep(ds); moi.forEach(function(d){ M.traDong(d);
        if(cho && moi.length===1 && (!d.tra || d.tra.khong || d.tra.ds)){ d.tra = M.nguoi(cho.ma, cho.tt || null, cho.so, 'anh chọn quét cho'); if(!d.so) d.so = d.tra.so; d.cu = M.cu(d); } });
      M.HANG = M.HANG.concat(moi);
      bao('Đã đọc '+ds.length+' ảnh → '+moi.length+' người'+(nFile && ds.length<nFile ? ' · '+(nFile-ds.length)+' ảnh không mở được' : '')+'.', 4); M.veLai(); if(moi.length) M.buoc1(); }); };   /* 3.680: mở ① Chỉnh */
  /* ghép 2 mặt: 2 thẻ cùng 1 tờ photo → 1 người; cùng số CCCD → 1 người; ảnh không đọc ra số → gắn vào người đứng kề còn thiếu mặt, còn lại ghép theo thứ tự (có dấu kiểm lại) */
  M.ghep = function(ds){
    ds.forEach(function(it, i){ it.i = i; });
    var theo = {}, thu = [], le = [], ra = [];
    var dong = function(a, b, s){ var x = a, y = b, doan = false;
      if(x && y){ if(x.mat==='sau' && y.mat!=='sau'){ var t = x; x = y; y = t; } else if(x.mat===y.mat) doan = true; }
      else if(x && x.mat==='sau'){ y = x; x = null; }
      var r = (x && x.r) || (y && y.r) || null;
      return {id:idMoi(), truoc:x || null, sau:y || null, so:s || (r && r.cccd) || '', the:r, tenThe:r && r.ten ? M.ten(String(r.ten).toLowerCase()) : '', tenGo:'', chon:true, giu:'moi', doan:doan, thuTu:false, i:Math.min(x ? x.i : 1e9, y ? y.i : 1e9)}; };
    var to = {}; ds.forEach(function(it){ if(it.loai==='photo') (to[it.to] = to[it.to] || []).push(it); });
    Object.keys(to).forEach(function(k){ var g = to[k]; if(g.length!==2) return; g.forEach(function(x){ x.gh = 1; });
      var s = (g[0].r && g[0].r.cccd) || (g[1].r && g[1].r.cccd) || ''; var d = dong(g[0], g[1], s); d.photo = true; ra.push(d); });
    ds.forEach(function(it){ if(it.gh) return; var s = it.r && it.r.cccd; if(!s) return le.push(it); if(!theo[s]){ theo[s] = []; thu.push(s); } theo[s].push(it); });
    thu.forEach(function(s){ var g = theo[s]; ra.push(dong(g[0], g[1] || null, s)); g.slice(2).forEach(function(it){ le.push(it); }); });
    le.sort(function(a, b){ return a.i-b.i; });
    var dung = {};
    ra.forEach(function(d){ if(d.truoc && d.sau) return; var co = d.truoc || d.sau;
      var ke = le.filter(function(it){ return !dung[it.id] && Math.abs(it.i-co.i)===1; })[0]; if(!ke) return; dung[ke.id] = 1; d.thuTu = true;
      if(d.truoc) d.sau = ke; else { d.truoc = ke; } });
    var con = le.filter(function(it){ return !dung[it.id]; });
    for(var j = 0; j<con.length; j += 2){ var d = dong(con[j], con[j+1] || null, ''); d.thuTu = !!con[j+1]; ra.push(d); }
    return ra.sort(function(a, b){ return a.i-b.i; }); };
  M.dong = function(id){ return M.HANG.filter(function(d){ return d.id===id; })[0] || null; };
  M.traDong = function(d){ d.tra = M.tra({so:d.so, ten:d.so ? '' : (d.tenGo || d.tenThe)});
    var t = d.tra || {}, the = d.the || {};   /* 3.677: tổ trưởng không vay / đã tất toán — thử CMND cũ, mất số 0 đầu, họ tên + ngày sinh trên thẻ */
    if(t.vai!=='tt' && t.vai!=='ttCu' && !t.ds){ var X = M.timTT({ma:t.ma || '', so:d.so, cmnd:the.cmnd, ns:M.ngay8(the.ns), ten:d.tenGo || d.tenThe || the.ten || '', maTo:t.maTo || ''});
      if(X.tt) d.tra = M.nguoi(t.ma || X.tt.ma || '', X.tt, d.so || X.tt.so, X.theo); }
    d.cu = M.cu(d); return d; };
  /* bản CCCD đã có của người này (khóa mã KH / số CCCD) */
  /* ---- 3.679 (anh 22/12 "1 số tổ trưởng bị lưu trùng 2 lần"): KHÓA NGƯỜI — mã KH và số CCCD quy đổi qua lại (Mẫu 31: số → mã KH, mã KH → số; DS tổ: số → Mã TT)
     → 2 bản cùng khóa = 1 người (bản chỉ có số + bản chỉ có mã KH trước đây không nhận ra là 1). Dùng cho: lúc quét (Giữ cũ / Dùng mới), dựng lại từ Drive, chip ⧉ Trùng. ---- */
  M.khoa = function(ma, so){ ma = M.so(ma); so = M.so(so); var r = [], KH = M.kh();
    if(ma) r.push('m'+ma); if(so) r.push('s'+so);
    if(so && !ma){ var m2 = KHO.timCCCD ? KHO.timCCCD(so) || '' : ''; if(!m2){ var t = M.ttTheoSo(so); m2 = t && t.ma || ''; } if(m2) r.push('m'+m2); }
    if(ma && !so && KH[ma] && M.so(KH[ma].cccd)) r.push('s'+M.so(KH[ma].cccd));
    return r; };
  M.khoaK = function(k){ var r = M.khoa(k.maKH, k.cccd); if(M.so(k.khoaCCCD) && M.so(k.khoaCCCD)!==M.so(k.cccd)) M.khoa('', k.khoaCCCD).forEach(function(x){ if(r.indexOf(x)<0) r.push(x); }); return r; };
  M.cu = function(d){ var t = d.tra || {}, ma = t.ma || '', so = d.so || t.so || '';
    if(!ma && !so) return [];
    var kq = M.khoa(ma, so); return M.ds().filter(function(k){ return M.khoaK(k).some(function(x){ return kq.indexOf(x)>=0; }); }); };
  /* nhóm bản trùng (nối các bản chung 1 khóa) → {cua:{id: mã nhóm}, nhom:{mã nhóm: [bản]}} */
  M.trung = function(){ var ds = M.ds(), khoa = ds.length+'|'+(ds.length ? ds[ds.length-1].id+(ds[ds.length-1].suaLuc || '') : '')+'|'+(M.SO ? M.SO.kyDs || '' : '');
    if(M.TR && M.TR.khoa===khoa) return M.TR;
    var cha = {}, goc = function(x){ while(cha[x]!==x) x = cha[x] = cha[cha[x]]; return x; }, theo = {};
    ds.forEach(function(k){ cha[k.id] = k.id; M.khoaK(k).forEach(function(x){ if(theo[x]) cha[goc(k.id)] = goc(theo[x]); else theo[x] = k.id; }); });
    var nhom = {}; ds.forEach(function(k){ var g = goc(k.id); (nhom[g] = nhom[g] || []).push(k); });
    var R = {khoa:khoa, cua:{}, nhom:{}}; Object.keys(nhom).forEach(function(g){ if(nhom[g].length>1){ R.nhom[g] = nhom[g]; nhom[g].forEach(function(k){ R.cua[k.id] = g; }); } });
    return M.TR = R; };
  M.tenLuu = function(d){ var t = d.tra || {}; return (d.tenGo || '').trim() || t.ten || d.tenThe || ''; };
  /* ---- chỉnh ảnh: bộ chỉnh của dịch vụ quét (kéo 4 góc, xoay 180°), đổi mặt ---- */
  M.sauChinh = function(d, it){ M.boU(it);
    return (d.so ? Promise.resolve() : M.doc(it).then(function(){ if(it.r && it.r.cccd){ d.so = it.r.cccd; d.the = it.r; if(!d.tenThe && it.r.ten) d.tenThe = M.ten(String(it.r.ten).toLowerCase()); M.traDong(d); } }))
      .then(function(){ M.veLai(); }); };
  M.chinh = function(id, mat){ var d = M.dong(id), it = d && d[mat]; if(!it || typeof QUET==='undefined') return; QUET.chinh(it, function(){ M.sauChinh(d, it); }); };
  M.xoay = function(id, mat){ var d = M.dong(id), it = d && d[mat]; if(!it || typeof QUET==='undefined') return;
    batChay(true, 'Đang xoay…'); QUET.xoay(it).then(function(){ tatChay(); return M.sauChinh(d, it); }, function(er){ tatChay(); baoLoi('Không xoay được: '+(er && er.message || er)); }); };
  M.doiMat = function(id){ var d = M.dong(id); if(!d) return; var t = d.truoc; d.truoc = d.sau; d.sau = t; d.doan = false; M.veLai(); };
  M.boDong = function(id){ var d = M.dong(id); if(!d) return; M.boU(d.truoc); M.boU(d.sau); M.HANG = M.HANG.filter(function(x){ return x!==d; }); M.veLai(); };
  M.boHet = function(){ M.HANG.forEach(function(d){ M.boU(d.truoc); M.boU(d.sau); }); M.HANG = []; M.veLai(); };
  /* ---- 3.680 (anh 22/12 "em hiện phần chỉnh để có thể chỉnh khi cần, có các bước có thể chọn in hay lưu" · "em đọc lại nguyên quy trình scan cũ" ·
     "bản mới này tự nhận viền cccd tốt hơn bản cũ"): QUÉT THEO LUỒNG TAB SCAN CŨ — ① Chỉnh › ② Xem › ③ Lưu & gửi (thanh bước buocHTML, ô ảnh .hc-* của tab Scan).
     Ảnh vẫn do dịch vụ quét chung QUET cắt / nhận viền (bộ mới); chỉnh viền = màn kéo 4 góc QUET.chinh; lật = QUET.xoay.
     ① mỗi người 1 hàng Mặt trước | Mặt sau: ảnh kết quả (chạm 1 ảnh rồi chạm ảnh khác = đổi chỗ, kể cả giữa 2 người) + ảnh gốc có khung xanh (bấm = kéo viền),
        ◀ ▶ ▲ ▼ dời 4 chiều, ⇄ đổi mặt, 🔄 lật, ✕ bỏ, ▲▼ cạnh "Người n" dời cả người · + Quét thêm · 🗑 Bỏ hết
     ② PDF thẻ đúng như in (dungPDFThe — 4 người / A4) · ③ 🗄 Lưu vào Scan CCCD · 🖨 In · 💾 Lưu vào máy · 📤 Gửi Zalo · 🖼 Ảnh JPG. Đổi chỗ ảnh → đọc / tra lại người. ---- */
  M.B = null;
  M.oList = function(){ var L = []; M.HANG.forEach(function(d){ L.push(d.truoc || null, d.sau || null); }); return L; };
  M.oDat = function(L){ M.HANG.forEach(function(d, i){ var a = L[2*i] || null, b = L[2*i+1] || null; if(a!==d.truoc || b!==d.sau){ d.truoc = a; d.sau = b; d.doiO = 1; } });
    M.HANG = M.HANG.filter(function(d){ if(d.truoc || d.sau) return true; return false; });
    M.HANG.forEach(function(d){ if(!d.doiO) return; delete d.doiO; var r = (d.truoc && d.truoc.r && d.truoc.r.cccd ? d.truoc.r : null) || (d.sau && d.sau.r && d.sau.r.cccd ? d.sau.r : null);
      d.so = r ? r.cccd : ''; d.the = r; d.tenThe = r && r.ten ? M.ten(String(r.ten).toLowerCase()) : ''; d.doan = false; d.thuTu = false; M.traDong(d); }); };
  M.buoc1 = function(){ if(!M.HANG.length){ M.B = null; dongHop(); return M.veLai(); } M.B = {buoc:1, chon:-1, bl:null};
    moHop(buocHTML(1, {lui:'SCC.buocDong()', tiep:'SCC.buoc2()', b2:'SCC.buoc2()'})+'<div class="hop-tit">Bản vừa quét ('+M.HANG.length+' người)</div>'+
      '<div class="hop-phu">App đã tự cắt, nắn và xếp <b>mặt trước | mặt sau</b> theo từng người — máy không chắc đúng 100%, anh duyệt qua. <b>Chạm 1 ảnh rồi chạm ảnh khác</b> để đổi chỗ (kể cả giữa 2 người)'+
        ' · mỗi mặt ◀ ▶ ▲ ▼ dời 4 chiều · ▲▼ cạnh "Người n" dời cả người · ⇄ đổi mặt · 🔄 Lật ảnh ngược đầu · ảnh gốc bên phải: bấm để kéo viền.</div>'+
      '<div id="scc-b1" class="hc-luoi the"></div>'+
      '<div class="hang-nut" style="margin-top:10px">'+GD.nut({chu:'+ Quét thêm', lenh:'scc.bThem'})+GD.nut({chu:'🗑 Bỏ hết', lenh:'scc.bBoHet', lop:'xau'})+'</div>'+
      '<div class="hang-nut sc-xong-hang">'+GD.nut({chu:'Xem trước ›', lenh:'scc.buoc2', chinh:1, lop:'sc-xong'})+'</div>', true);
    var h = document.getElementById('hop-in'); if(h) h.classList.add('xem-rong');
    M.veB1(); };
  M.veB1 = function(){ var e = document.getElementById('scc-b1'); if(!e || !M.B) return; var L = M.oList(), n = L.length, h = '';
    M.HANG.forEach(function(d, p){ var t = d.tra || {}, ai = t.khong || t.ds ? (d.so ? 'Số '+d.so+' — chưa có trong số liệu' : 'Chưa đọc được số') : [t.ten || d.tenThe, t.ma ? 'mã '+t.ma : (d.so ? 'số '+d.so : '')].filter(Boolean).join(' · ');
      h += '<div class="hc-cap">Người '+(p+1)+' <small>'+M.h(ai)+'</small><span class="hc-cap-nut">'+
        '<button data-lenh="scc.bNguoi" data-v="'+p+'" data-d="-1" title="Dời cả người lên"'+(p===0 ? ' disabled' : '')+'>▲</button>'+
        '<button data-lenh="scc.bNguoi" data-v="'+p+'" data-d="1" title="Dời cả người xuống"'+(p>=M.HANG.length-1 ? ' disabled' : '')+'>▼</button></span></div>';
      [0, 1].forEach(function(m){ var i = 2*p+m, it = L[i], nhan = m ? 'Mặt sau' : 'Mặt trước';
        if(it && it.mat && it.mat!==(m ? 'sau' : 'truoc')) nhan += ' · <span class="hc-lech">⚠ ảnh này giống mặt '+(it.mat==='truoc' ? 'trước' : 'sau')+'</span>';
        var dn = function(dd, ky, tit, tat){ return '<button data-lenh="scc.bDich" data-v="'+i+'" data-d="'+dd+'" title="'+tit+'"'+(tat ? ' disabled' : '')+'>'+ky+'</button>'; };
        var cu = dn(-1, '◀', 'Dời sang trái', i===0)+dn(1, '▶', 'Dời sang phải', i>=n-1)+dn(-2, '▲', 'Dời lên người trên (cùng cột)', i<2)+dn(2, '▼', 'Dời xuống người dưới (cùng cột)', i+2>n-1);
        if(it) cu += '<button data-lenh="scc.bVien" data-v="'+i+'" title="Kéo viền cắt trên ảnh gốc">✂ Chỉnh viền</button><button data-lenh="scc.bDoiMat" data-v="'+i+'" title="Đổi mặt trước ↔ mặt sau">⇄</button>'+
          '<button data-lenh="scc.bLat" data-v="'+i+'" title="Lật ngược 180°">🔄 Lật</button><button class="xau" data-lenh="scc.bBo" data-v="'+i+'" title="Bỏ ảnh này">✕</button>';
        var than = it ? '<div class="hc-hai"><div class="hc-kq" data-lenh="scc.bCham" data-v="'+i+'" title="Chạm để chọn, chạm ảnh khác để đổi chỗ"><img id="scc-b1-i'+i+'" alt=""><small>Kết quả · chạm để đổi chỗ</small></div>'+
            '<div class="hc-goc" data-lenh="scc.bVien" data-v="'+i+'" title="Bấm để kéo viền cắt"><canvas id="scc-b1-g'+i+'"></canvas><small>Ảnh gốc · bấm để kéo viền</small></div></div>'
          : '<div class="hc-trong" data-lenh="scc.bCham" data-v="'+i+'">(trống — chạm ảnh khác rồi chạm đây để dời vào)</div>';
        h += '<div class="hc-o'+(M.B.chon===i ? ' hc-chon' : '')+'"><div class="hc-nhan" data-lenh="scc.bCham" data-v="'+i+'">'+nhan+(M.B.chon===i ? ' <b class="hc-chon-chu">· chạm ảnh cần đổi</b>' : '')+'</div>'+than+'<div class="hc-cu">'+cu+'</div></div>'; }); });
    e.innerHTML = h;
    L.forEach(function(it, i){ if(!it) return; var im = document.getElementById('scc-b1-i'+i); if(im) im.src = M.uAnh(it); M.veGoc(it, i); }); };
  /* ảnh gốc quanh khung cắt (chừa 40% mỗi phía) + tứ giác xanh — như veGocNho của tab Scan */
  M.veGoc = function(it, i){ if(typeof QUET==='undefined' || !it.goc) return;
    (it.cvG ? Promise.resolve(it.cvG) : QUET.cv(it).then(function(cv){ return it.cvG = cv; })).then(function(g){
      var cv = document.getElementById('scc-b1-g'+i); if(!g || !cv) return;
      var k = (it.q && it.q.khung) || [[0, 0], [g.width, 0], [g.width, g.height], [0, g.height]], q0 = typeof xepGoc4==='function' ? xepGoc4(k) : k;
      var xs = q0.map(function(p){ return p[0]; }), ys = q0.map(function(p){ return p[1]; }), x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys);
      var dw = (x1-x0)*0.4, dh = (y1-y0)*0.4; x0 = Math.max(0, x0-dw); y0 = Math.max(0, y0-dh); x1 = Math.min(g.width, x1+dw); y1 = Math.min(g.height, y1+dh);
      var s = Math.min(1, 480/Math.max(x1-x0, y1-y0, 1)); cv.width = Math.max(1, Math.round((x1-x0)*s)); cv.height = Math.max(1, Math.round((y1-y0)*s));
      var t = cv.getContext('2d'); t.drawImage(g, x0, y0, x1-x0, y1-y0, 0, 0, cv.width, cv.height);
      var q = q0.map(function(p){ return [(p[0]-x0)*s, (p[1]-y0)*s]; }), duong = function(){ t.beginPath(); q.forEach(function(p, j){ if(j) t.lineTo(p[0], p[1]); else t.moveTo(p[0], p[1]); }); t.closePath(); };
      t.fillStyle = 'rgba(0,0,0,.4)'; t.beginPath(); t.rect(0, 0, cv.width, cv.height); q.forEach(function(p, j){ if(j) t.lineTo(p[0], p[1]); else t.moveTo(p[0], p[1]); }); t.closePath(); t.fill('evenodd');
      t.strokeStyle = '#3B9BFF'; t.lineWidth = Math.max(2, cv.width/160); duong(); t.stroke();
      q.forEach(function(p){ t.beginPath(); t.arc(p[0], p[1], Math.max(4, cv.width/70), 0, Math.PI*2); t.fillStyle = '#fff'; t.fill(); t.strokeStyle = '#3B9BFF'; t.stroke(); });
    }).catch(function(){}); };
  M.bCham = function(i){ var B = M.B; if(!B) return; if(B.chon<0 || B.chon===i){ B.chon = B.chon===i ? -1 : i; return M.veB1(); }
    var L = M.oList(), t = L[B.chon]; L[B.chon] = L[i]; L[i] = t; B.chon = -1; M.oDat(L); M.veB1(); };
  M.bDich = function(i, d){ var L = M.oList(), j = i+d; if(j<0 || j>=L.length) return; var t = L[i]; L[i] = L[j]; L[j] = t; if(M.B) M.B.chon = -1; M.oDat(L); M.veB1(); };
  M.bDoiMat = function(i){ M.bDich(i%2 ? i : i, i%2 ? -1 : 1); };
  M.bBo = function(i){ var L = M.oList(); M.boU(L[i]); L[i] = null; M.oDat(L); if(!M.HANG.length) return M.buocDong(); M.veB1(); };
  M.bNguoi = function(p, d){ var q = p+d; if(q<0 || q>=M.HANG.length) return; var t = M.HANG[p]; M.HANG[p] = M.HANG[q]; M.HANG[q] = t; M.veB1(); };
  M.bVien = function(i){ var L = M.oList(), it = L[i], d = M.HANG[Math.floor(i/2)]; if(!it || typeof QUET==='undefined') return;
    QUET.chinh(it, function(){ delete it.cvG; M.boU(it); M.sauChinh(d, it).then(function(){ if(M.B) M.buoc1(); }); }); };
  M.bLat = function(i){ var L = M.oList(), it = L[i], d = M.HANG[Math.floor(i/2)]; if(!it || typeof QUET==='undefined') return;
    batChay(true, 'Đang lật…'); QUET.xoay(it).then(function(){ tatChay(); M.boU(it); return M.sauChinh(d, it); }).then(function(){ M.veB1(); }, function(er){ tatChay(); baoLoi('Không lật được: '+(er && er.message || er)); }); };
  M.buocDong = function(){ M.B = null; dongHop(); M.veLai(); };
  /* ② Xem — PDF thẻ đúng như in */
  M.buoc2 = function(){ if(!M.HANG.length) return M.buocDong(); if(!window.PDFLib || typeof dungPDFThe!=='function') return baoLoi('Chưa tải được bộ tạo PDF.');
    M.B = M.B || {buoc:2, chon:-1}; M.B.buoc = 2; M.B.bl = null;
    moHop(buocHTML(2, {lui:'SCC.buoc1()', b1:'SCC.buoc1()', tiep:'SCC.buoc3()'})+'<div class="hop-tit">Xem trước · '+M.HANG.length+' người</div>'+
      '<div class="hop-phu">Đúng bản sẽ in, lưu, gửi (thẻ đúng khổ, 4 người / trang A4). Chưa vừa ý thì bấm <b>‹ Chỉnh tiếp</b>; đạt thì bấm <b>Tiếp</b>.</div>'+
      '<div id="xp-trang" class="xp-trang"><div class="huong-dan">Đang dựng PDF…</div></div>'+
      '<div class="xp-nut"><div class="hang-nut">'+GD.nut({chu:'‹ Chỉnh tiếp', lenh:'scc.buoc1'})+'<button class="nho chinh sc-xong" id="scc-b2-tiep" data-lenh="scc.buoc3" disabled>Đạt — Tiếp ›</button></div></div>', true);
    var h = document.getElementById('hop-in'); if(h) h.classList.add('xem-rong');
    M.pdf().then(function(bl){ if(!M.B) return; M.B.bl = bl; var t = document.getElementById('scc-b2-tiep'); if(t) t.disabled = false; if(typeof veTrangXP==='function') veTrangXP(bl); },
      function(er){ baoLoi('Không dựng được PDF: '+(er && er.message || er)); }); };
  /* ảnh hàng quét → kho ảnh tạm (khóa sccq_…) → dungPDFThe như tab Scan */
  M.pdf = function(){ batChay(false, 'Đang dựng PDF…'); var cap = [], tam = [];
    return M.HANG.reduce(function(p, d){ return p.then(function(){ var c = {truoc:'', sau:'', nhan:''};
      return [['truoc', d.truoc], ['sau', d.sau]].reduce(function(p2, x){ return p2.then(function(){ if(!x[1] || !x[1].b) return; var id = 'sccq_'+x[1].id; tam.push(id); c[x[0]] = id; return luuAnhHS(id, x[1].b); }); }, Promise.resolve())
        .then(function(){ if(c.truoc || c.sau){ if(!c.truoc){ c.truoc = c.sau; c.sau = ''; } cap.push(c); } }); }); }, Promise.resolve())
      .then(function(){ return dungPDFThe(cap, ''); }).then(function(bytes){ tatChay(); M.TAM = tam; return new Blob([bytes], {type:'application/pdf'}); }, function(er){ tatChay(); throw er; }); };
  M.boTam = function(){ (M.TAM || []).forEach(function(id){ try{ xoaFile('hs_'+id); }catch(e){} }); M.TAM = null; };
  /* ③ Lưu & gửi */
  M.tenFile = function(){ var e = document.getElementById('scc-b3-ten'); if(e && e.value.trim()) M.B.ten = e.value.trim(); return (typeof sachTen==='function' ? sachTen(M.B.ten) : M.B.ten); };
  M.buoc3 = function(){ var B = M.B; if(!B || !B.bl) return bao('PDF đang dựng, chờ chút…', 2); B.buoc = 3; B.da = B.da || {};
    if(!B.ten){ var d = new Date(), hai2 = function(x){ return ('0'+x).slice(-2); }; B.ten = 'CCCD '+hai2(d.getDate())+'-'+hai2(d.getMonth()+1)+'-'+String(d.getFullYear()).slice(2)+' '+hai2(d.getHours())+'h'+hai2(d.getMinutes()); }
    var o = function(k, ico, chu, phu){ return '<button class="sx-o'+(B.da[k] ? ' da' : '')+'" data-lenh="scc.b3" data-v="'+k+'"><b>'+ico+'</b><span>'+chu+(B.da[k] ? ' ✓' : '')+'<small>'+phu+'</small></span></button>'; };
    var may = typeof laMayBan==='function' ? laMayBan() : true;
    moHop(buocHTML(3, {lui:'SCC.buoc2()', b1:'SCC.buoc1()', b2:'SCC.buoc2()'})+'<div class="hop-tit">Đạt · '+M.HANG.length+' người — làm gì với bản này?</div>'+
      '<label class="xp-ten">Tên file <input id="scc-b3-ten" value="'+M.h(B.ten)+'" onfocus="this.select()"></label>'+
      '<div class="sx-luoi">'+o('luu', '🗄', 'Lưu vào Scan CCCD', 'đọc số, tra Mẫu 31 / Danh sách tổ — mỗi người 1 bản, tên chuẩn MãKH - Họ tên - CCCD')+
        o('in', '🖨', 'In', 'đúng khổ thẻ, 4 người / A4')+o('may', '💾', 'Lưu vào máy', 'chỉ ra file PDF, không lưu vào app')+
        o('gui', '📤', 'Gửi Zalo', may ? 'tải file, kéo vào Zalo' : 'bảng chia sẻ')+o('jpg', '🖼', 'Gửi ảnh JPG', 'mỗi người 1 ảnh (2 mặt)')+'</div>'+
      '<div class="hop-phu">Chưa lưu gì vào app cho tới khi anh bấm 🗄 Lưu. Người chưa rõ (chưa đọc được số / đã có bản) → app mở danh sách để anh kiểm rồi bấm 💾 Lưu.</div>'+
      '<div class="hang-nut">'+GD.nut({chu:'‹ Xem lại', lenh:'scc.buoc2'})+GD.nut({chu:'✓ Xong', lenh:'scc.bXong', chinh:1})+'</div>', true); };
  M.b3 = function(k){ var B = M.B; if(!B || !B.bl) return; var ten = M.tenFile(), bl = B.bl, xong = function(){ B.da[k] = 1; if(M.B && M.B.buoc===3) M.buoc3(); };
    if(k==='in'){ if(typeof inBlob==='function') inBlob(bl, ten+'.pdf'); return xong(); }
    if(k==='gui'){ if(typeof chiaSePDF==='function') chiaSePDF(bl, ten+'.pdf'); return xong(); }
    if(k==='may'){ var may = typeof laMayBan==='function' ? laMayBan() : true;
      if(may && window.showSaveFilePicker) return window.showSaveFilePicker({suggestedName:ten+'.pdf', types:[{description:'PDF', accept:{'application/pdf':['.pdf']}}]}).then(function(h){ return h.createWritable(); })
        .then(function(w){ return w.write(bl).then(function(){ return w.close(); }); }).then(function(){ bao('Đã lưu vào máy: '+ten+'.pdf', 5); xong(); }, function(e){ if(e && e.name==='AbortError') return; taiXuongBlob(bl, ten+'.pdf'); xong(); });
      if(may) taiXuongBlob(bl, ten+'.pdf'); else if(typeof chiaSePDF==='function') chiaSePDF(bl, ten+'.pdf'); return xong(); }
    if(k==='jpg'){ if(typeof scanGhepDoc!=='function' || typeof QTL==='undefined') return baoLoi('Thiếu bộ ghép ảnh.');
      return Promise.all(M.HANG.map(function(d, i){ var ds = [d.truoc && d.truoc.b, d.sau && d.sau.b].filter(Boolean);
          return (ds.length===1 ? Promise.resolve(ds[0]) : scanGhepDoc(ds)).then(function(b){ return new File([b], ten+(M.HANG.length>1 ? '_'+(i+1) : '')+'.jpg', {type:'image/jpeg'}); }); }))
        .then(function(fs){ return QTL.guiNhieu(fs, ten); }).then(function(kq){ if(kq) xong(); }).catch(function(er){ baoLoi('Không gửi được ảnh: '+(er && er.message || er)); }); }
    if(k==='luu'){ var can = M.HANG.filter(function(d){ var t = d.tra || {}; return t.khong || t.ds || !d.so && !t.ma || (d.cu && d.cu.length) || d.doan; });
      M.boTam(); M.B = null; dongHop();
      if(can.length){ M.veLai(); return bao('Còn '+can.length+' người cần anh xem (chưa đọc được số / chưa có trong số liệu / đã có bản cũ) — kiểm ở danh sách rồi bấm 💾 Lưu.', 8); }
      M.HANG.forEach(function(d){ d.chon = true; }); return M.luu(); } };
  M.bXong = function(){ M.boTam(); M.B = null; dongHop(); M.veLai(); if(M.HANG.length) bao('Bản quét còn ở danh sách phía trên — bấm 💾 Lưu khi cần, hoặc ✕ Bỏ.', 5); };

  /* ---------- ③ LƯU ---------- */
  M.luu = function(){
    var ds = M.HANG.filter(function(d){ return d.chon && (d.truoc || d.sau); }); if(!ds.length) return bao('Chưa tích dòng nào.', 3);
    var bay = new Date(), iso = bay.toISOString(), bo = [], moi = [], giu = 0, ch = Promise.resolve();
    ds.forEach(function(d){
      d.cu = M.cu(d);
      if(d.cu.length && d.giu==='cu'){ giu++; return; }
      d.cu.forEach(function(k){ bo.push(k.id); });
      var t = (d.tra && !d.tra.khong && !d.tra.ds) ? d.tra : {}, ma = t.ma || '', so = d.so || t.so || '', ten = M.tenLuu(d);
      var k = {id:idMoi(), che:'the', tag:['CCCD'], ten:ten, maKH:ma, cccd:so, ghi:'', ctrinh:[], ngay:ngayISO(bay), gioQuet:iso, taoLuc:iso, suaLuc:iso, may:maMayCua(),
        matTruoc:!!d.truoc, matSau:!!d.sau, xa:'', ap:'', diem:'', to:'', scc:1};
      if(ma && M.kh()[ma] && typeof sxKhach==='function'){ var c = sxKhach(ma); k.xa = c.xa; k.ap = c.ap; k.maXa = c.maXa; k.maAp = c.maAp; k.diem = c.diem || ''; k.to = c.to || ''; }
      if(t.vai==='tt' || t.vai==='ttCu'){ k.vaiTro = t.vai; k.maTo = t.maTo; k.xa = k.xa || t.xa; k.ap = t.ap || k.ap; k.diem = t.diem || k.diem; k.to = t.maTo ? t.maTo+' — '+(t.tenTo || t.ten) : k.to; }
      if(!ma && so) k.khoaCCCD = so;
      if(!ma && !so){ k.chuaKhai = true; k.ten = 'cccd-'+(ten || 'Khach'); delete k.scc; }
      if(d.the){ if(typeof sxGhiDoc==='function') k.cccdDoc = sxGhiDoc(d.the); if(d.the.cmnd) k.cmnd = d.the.cmnd; }
      (function(k, d){ ch = ch.then(function(){ return d.truoc ? luuAnhHS(k.id+'_matTruoc', d.truoc.b) : null; }).then(function(){ return d.sau ? luuAnhHS(k.id+'_matSau', d.sau.b) : null; }); })(k, d);
      moi.push(k); });
    return ch.then(function(){
      if(bo.length && typeof chuyenVaoRac==='function') chuyenVaoRac(bo, 'Thay bằng bản quét mới (Scan CCCD)');
      D.scan = D.scan || []; moi.forEach(function(k){ D.scan.push(k); }); if(typeof HS!=='undefined') HS.ds = D.scan;
      if(typeof capNhatDemRac==='function') capNhatDemRac();
      luu(); M.ghiDem();
      if(D.cauHinh.dbSauLuu!==false && typeof henDongBoScan==='function') henDongBoScan();
      M.boHet();
      bao('🪪 Đã lưu '+moi.length+' bản CCCD'+(bo.length ? ' · '+bo.length+' bản cũ vào 🗑 Thùng rác' : '')+(giu ? ' · giữ bản cũ '+giu+' người' : '')+'.', 6);
    }).catch(function(e){ baoLoi('Chưa lưu được: '+(e && e.message || e)); }); };
  /* bản lập ở tab này chưa có mã KH → thư mục CCCD, tên "SốCCCD - Họ tên - CCCD" (anh 21/12 "có Mã KH rồi thì dùng mã KH, chưa có dùng số cccd") */
  M.laKhoaSo = function(k){ return !!k && k.scc && k.che!=='tailieu' && !k.maKH && /^\d{9,12}$/.test(String(k.khoaCCCD || '')) && !k.chuaKhai; };

  /* ---------- ④ DỰNG LẠI TỪ DRIVE (chỉ đọc Drive) ---------- */
  M.boc = function(ten){
    var t = String(ten || ''), duoi = (/\.(\w+)$/.exec(t) || ['', ''])[1].toLowerCase(), g = t.replace(/\.\w+$/, '').trim();
    var n = (/\s*\((\d+)\)\s*$/.exec(g) || ['', ''])[1]; g = g.replace(/\s*\(\d+\)\s*$/, '');
    var mat = /\s-\s*M[ặa]t\s+tr[ưu][ớo]c\s*$/i.test(g) ? 'truoc' : /\s-\s*M[ặa]t\s+sau\s*$/i.test(g) ? 'sau' : '';
    g = g.replace(/\s-\s*M[ặa]t\s+(tr[ưu][ớo]c|sau)\s*$/i, '').replace(/\s*\(\d+\)\s*$/, '').trim();
    if(!n) n = (/\s*\((\d+)\)\s*$/.exec(t.replace(/\.\w+$/, '').replace(/\s-\s*M[ặa]t\s+(tr[ưu][ớo]c|sau)\s*$/i, '')) || ['', ''])[1];
    var cccd = /\s-\s*CCCD\s*$/i.test(g); g = g.replace(/\s-\s*CCCD\s*$/i, '').trim();
    var ma = '', so = '', ho = '', m;
    if((m = /^(\d{10})\s*-\s*(.+)$/.exec(g))){ ma = m[1]; ho = m[2]; }
    else if((m = /^(\d{12}|\d{9})\s*-\s*(.+)$/.exec(g))){ so = m[1]; ho = m[2]; }
    else if((m = /^cccd-\s*(.*?)\s*-\s*(\d{9,12})$/i.exec(g))){ ho = m[1]; so = m[2]; }
    else if((m = /^cccd-\s*(\d{9,12})$/i.exec(g))){ so = m[1]; }
    else if((m = /^cccd-\s*(.+)$/i.exec(g))){ ho = m[1]; }
    var la = (duoi==='pdf' || /^(jpe?g|png|webp)$/.test(duoi)) && !!(ma || so || ho) && (cccd || mat || /^cccd-/i.test(g) || /^\d{9,12}\s*-/.test(g));
    return {la:la, khoa:g+(n ? ' ('+n+')' : ''), ma:ma, so:so, ho:String(ho || '').trim(), mat:mat, pdf:duoi==='pdf', cccd:cccd}; };
  M.docTM = function(loai){
    return baoDamDuong(tcDuong(loai)).then(function(id){ var fs = [], q = encodeURIComponent("'"+id+"' in parents and trashed=false");
      var trang = function(tk){ return goiDrive('https://www.googleapis.com/drive/v3/files?q='+q+'&fields=nextPageToken,files(id,name,mimeType,createdTime)&pageSize=1000'+(tk ? '&pageToken='+encodeURIComponent(tk) : ''))
        .then(function(r){ fs = fs.concat((r && r.files) || []); return r && r.nextPageToken ? trang(r.nextPageToken) : fs; }); };
      return trang('').then(function(){ fs.forEach(function(f){ f.__tm = id; f.__loai = loai; }); return fs; }); }); };
  M.dung = function(){
    if(!coTheNoiDrive() || !(DR.sanSang && DR.online)) return baoLoi(drChuaNoi());
    batChay(false, 'Đang đọc thư mục CCCD + Scan chờ sắp xếp trên Drive…');
    var fs = [];
    return M.docTM('cccd').then(function(a){ fs = fs.concat(a); return M.docTM('cho'); }).then(function(b){ fs = fs.concat(b); return M.napSo(); })
      .then(function(){ tatChay(); M.KH = M.keHoach(fs); M.KH.tong = fs.length; M.veDung(); },
        function(e){ tatChay(); baoLoi('Chưa đọc được Drive: '+(e && e.message || e)); }); };
  M.keHoach = function(fs){
    var biet = {}, xoa = {}, nhom = {}, bo = [];
    var ghi = function(k, m){ if(k.driveId) m[k.driveId] = k; Object.keys(k.anhDrive || {}).forEach(function(x){ var a = k.anhDrive[x]; if(a && a.id) m[a.id] = k; }); };
    M.ds().forEach(function(k){ ghi(k, biet); });
    (D.rac || []).forEach(function(k){ ghi(k, xoa); }); (D.daXoaHan || []).forEach(function(t){ if(t && t.driveId) xoa[t.driveId] = t; });
    fs.forEach(function(f){ if(f.mimeType==='application/vnd.google-apps.folder') return; var b = M.boc(f.name); if(!b.la) return;
      var key = f.__loai+'|'+b.khoa, g = nhom[key]; if(!g){ g = nhom[key] = {khoa:b.khoa, ma:b.ma, so:b.so, ho:b.ho, loai:f.__loai, tm:f.__tm, luc:f.createdTime || ''}; bo.push(g); }
      if(f.createdTime && (!g.luc || f.createdTime<g.luc)) g.luc = f.createdTime;
      if(b.pdf){ if(!g.pdf) g.pdf = f; } else if(b.mat){ if(!g[b.mat]) g[b.mat] = f; } else if(!g.truoc) g.truoc = f; });
    var theoK = {}, dat = function(x, k){ (theoK[x] = theoK[x] || []).push(k); };   /* 3.679: theo khóa người (mã KH ⇄ số CCCD) */
    M.ds().forEach(function(k){ M.khoaK(k).forEach(function(x){ dat(x, k); });
      if(!k.cccd && !k.khoaCCCD){ var s2 = (String(k.ten || '').match(/\d{9,12}/g) || []).pop(); if(s2) dat('s'+s2, k); } });
    var R = {them:[], bosung:[], khop:0, trung:[], daXoa:0, dung:{}};
    bo.forEach(function(g){ var ids = [g.pdf, g.truoc, g.sau].filter(Boolean).map(function(f){ return f.id; });
      if(ids.some(function(id){ return xoa[id]; })) return R.daXoa++;
      var k = ids.map(function(id){ return biet[id]; }).filter(Boolean)[0];
      if(!k){ var ung = [], kg = M.khoa(g.ma, g.so); kg.forEach(function(x){ (theoK[x] || []).forEach(function(y){ if(ung.indexOf(y)<0) ung.push(y); }); });
        var trong = ung.filter(function(x){ return !x.driveId && !R.dung[x.id] && (x.khoiPhuc || !x.matTruoc); });   /* bản mới quét chưa lên Drive (còn ảnh trong máy) → không gắn file cũ */
        if(trong.length===1) k = trong[0];
        else if(ung.length){ R.trung.push({g:g, n:ung.length}); return; }
        else { R.them.push(g); var gia = {id:'moi'+R.them.length, driveId:'(mới)'}; kg.forEach(function(x){ dat(x, gia); }); return; } }
      R.dung[k.id] = 1;
      var doi = M.doiBoSung(k, g); if(doi) R.bosung.push({k:k, g:g, doi:doi}); else R.khop++; });
    var coFile = {}; fs.forEach(function(f){ coFile[f.id] = 1; });
    R.matFile = M.ds().filter(function(k){ return k.driveId && !coFile[k.driveId] && (k.duongDrive ? /CCCD|chờ/.test(k.duongDrive) : true); }).length;
    R.conTrong = M.ds().filter(function(k){ return !k.driveId && !R.dung[k.id] && (k.khoiPhuc || !k.ten); }).length;
    return R; };
  /* bản đang có thiếu gì so với bộ file Drive → {trường: giá trị} | null */
  M.doiBoSung = function(k, g){ var d = {}, ten = g.ma || g.so ? g.ho : '';
    if(ten && (!k.ten || k.khoiPhuc || /^cccd-/i.test(k.ten) && g.ma)) d.ten = ten;
    if(g.ma && !k.maKH) d.maKH = g.ma;
    if(g.so && !k.cccd) d.cccd = g.so;
    if(g.pdf && !k.driveId){ d.driveId = g.pdf.id; d.driveCha = g.tm; }
    ['truoc', 'sau'].forEach(function(m){ var f = g[m]; if(f && !(k.anhDrive && k.anhDrive[m] && k.anhDrive[m].id)) (d.anhDrive = d.anhDrive || {})[m] = {id:f.id, ten:f.name, cha:g.tm}; });
    if(k.khoiPhuc) d.boKP = 1;
    return Object.keys(d).length ? d : null; };
  M.veDung = function(){ var R = M.KH; if(!R) return;
    var dg = function(g){ return '<tr><td>'+M.h(g.ma || g.so || '')+'</td><td>'+M.h(g.ho || '')+'</td><td>'+M.h([g.pdf ? 'PDF' : '', g.truoc ? 'mặt trước' : '', g.sau ? 'mặt sau' : ''].filter(Boolean).join(' + '))+'</td><td>'+M.h(g.loai==='cho' ? 'Scan chờ sắp xếp' : 'CCCD')+'</td></tr>'; };
    var bang = function(ds, f){ return '<table class="to-bang luoi sx-bang"><thead><tr><th>Mã KH / CCCD</th><th>Họ tên (tên file)</th><th>File</th><th>Thư mục</th></tr></thead><tbody>'+ds.slice(0, 300).map(f).join('')+'</tbody></table>'; };
    moHop('<div class="hop-tit">☁ Dựng lại danh sách CCCD từ Drive</div>'+
      '<div class="hop-phu">Đã đọc '+R.tong+' file ở 2 thư mục <i>CCCD</i> + <i>Scan chờ sắp xếp</i>. Chỉ đọc — không sửa, dời hay xóa gì trên Drive. Tổ, ấp, vai trò tính lại từ Mẫu 31 + Danh sách tổ.</div>'+
      '<div class="hop-phu">✓ khớp sẵn: <b>'+R.khop+'</b> · ➕ thêm mới: <b>'+R.them.length+'</b> · ✎ bổ sung: <b>'+R.bosung.length+'</b>'+(R.trung.length ? ' · ⧉ trùng (giữ nguyên, xem sau): '+R.trung.length : '')+
        (R.daXoa ? ' · bỏ qua (đang ở Thùng rác / đã xóa): '+R.daXoa : '')+(R.conTrong ? ' · bản trống tên chưa có file: '+R.conTrong : '')+(R.matFile ? ' · bản có file không thấy ở 2 thư mục: '+R.matFile : '')+'</div>'+
      (R.them.length ? '<details open class="sx-khoi"><summary class="xanh"><b>➕ Thêm mới</b> — '+R.them.length+' người (có file trên Drive, danh sách chưa có)</summary>'+bang(R.them, dg)+'</details>' : '')+
      (R.bosung.length ? '<details class="sx-khoi"><summary class="xanh"><b>✎ Bổ sung</b> — '+R.bosung.length+' bản (thiếu tên / mã KH / file)</summary>'+bang(R.bosung, function(x){ return dg(x.g); })+'</details>' : '')+
      (R.trung.length ? '<details class="sx-khoi"><summary class="vang"><b>⧉ Trùng — giữ nguyên</b> — '+R.trung.length+' bộ file của người đã có bản</summary>'+bang(R.trung, function(x){ return dg(x.g); })+'</details>' : '')+
      '<div class="sx-chan">'+GD.hang([GD.nut({chu:'Đóng', lenh:'scc.dongDung'}), GD.nut({chu:'☁ Áp dụng ('+(R.them.length+R.bosung.length)+')', lenh:'scc.apDung', chinh:1, tat:!(R.them.length+R.bosung.length)})], true)+'</div>', true);
    var h = document.getElementById('hop-in'); if(h) h.classList.add('xem-rong', 'sx-hop'); };
  M.apDung = function(){ var R = M.KH; if(!R) return; var bay = new Date().toISOString(), KH = M.kh(), nt = 0, nb = 0;
    R.bosung.forEach(function(x){ var k = x.k, d = x.doi;
      if(d.ten) k.ten = d.ten; if(d.maKH) k.maKH = d.maKH; if(d.cccd) k.cccd = d.cccd;
      if(d.driveId){ k.driveId = d.driveId; k.driveCha = d.driveCha; k.daLenDrive = true; k.driveLuc = bay; }
      if(d.anhDrive){ k.anhDrive = k.anhDrive || {}; Object.keys(d.anhDrive).forEach(function(m){ k.anhDrive[m] = d.anhDrive[m]; }); }
      if(d.boKP) delete k.khoiPhuc; if(k.maKH) delete k.chuaKhai; delete k.canDay;
      if(k.maKH && KH[k.maKH] && typeof sxKhach==='function' && !k.ap){ var c = sxKhach(k.maKH); k.xa = c.xa; k.ap = c.ap; k.maXa = c.maXa; k.maAp = c.maAp; k.diem = c.diem || ''; k.to = c.to || ''; }
      k.duongDrive = typeof duongScan==='function' ? duongScan(k) : k.duongDrive; k.suaLuc = bay; nb++; });
    D.scan = D.scan || [];
    R.them.forEach(function(g){ var luc = g.luc || bay;
      var k = {id:idMoi(), che:'the', tag:['CCCD'], ten:g.ho || (g.so ? 'cccd-'+g.so : 'CCCD'), maKH:g.ma || '', cccd:g.so || M.so((KH[g.ma] || {}).cccd), ghi:'', ctrinh:[], ngay:String(luc).slice(0, 10), taoLuc:luc, suaLuc:bay,
        may:maMayCua(), matTruoc:false, matSau:false, xa:'', ap:'', diem:'', to:'', tuDrive:bay};
      if(g.pdf){ k.driveId = g.pdf.id; k.driveCha = g.tm; k.daLenDrive = true; k.driveLuc = bay; }
      ['truoc', 'sau'].forEach(function(m){ var f = g[m]; if(f) (k.anhDrive = k.anhDrive || {})[m] = {id:f.id, ten:f.name, cha:g.tm}; });
      if(!g.ma && g.so && g.loai==='cccd'){ k.khoaCCCD = g.so; k.scc = 1; }
      if(!g.ma && g.loai==='cho') k.chuaKhai = true;
      if(g.loai==='cho' && /^cccd-/i.test(g.khoa)) k.ten = g.khoa;
      if(g.ma && KH[g.ma] && typeof sxKhach==='function'){ var c = sxKhach(g.ma); k.xa = c.xa; k.ap = c.ap; k.maXa = c.maXa; k.maAp = c.maAp; k.diem = c.diem || ''; k.to = c.to || ''; }
      k.duongDrive = tcDuong(g.loai); D.scan.push(k); nt++; });
    if(typeof HS!=='undefined') HS.ds = D.scan;
    M.KH = null; luu(); M.ghiDem(); dongHop(); M.veLai();
    bao('☁ Đã dựng lại: thêm '+nt+' · bổ sung '+nb+' bản CCCD từ Drive (không đổi gì trên Drive).', 7); };

  /* ---------- ⑥ KIỂM KHI MỞ: số bản CCCD (cả Thùng rác + dấu xóa hẳn) giảm bất thường ---------- */
  M.dem = function(){ return M.ds().length + (D.rac || []).filter(function(k){ return k && k.che && k.che!=='tailieu'; }).length + (D.daXoaHan || []).length; };
  M.docDem = function(){ try{ return JSON.parse(localStorage.getItem('tuhoso_scc_dem') || 'null'); }catch(e){ return null; } };
  M.ghiDem = function(){ try{ localStorage.setItem('tuhoso_scc_dem', JSON.stringify({n:M.dem(), luc:new Date().toISOString()})); }catch(e){} M.canhBao = null; };
  M.kiemMo = function(bao1){ var cu = M.docDem(), n = M.dem();
    if(cu && cu.n - n > M.CHAN){ M.canhBao = {cu:cu.n, nay:n, luc:cu.luc}; if(bao1 && typeof baoLoi==='function') baoLoi('🪪 Danh sách CCCD trong máy ít hơn lần trước '+(cu.n-n)+' bản — vào Tủ tài liệu › 🪪 Scan CCCD › ☁ Dựng lại từ Drive để lấy lại.'); return; }
    if(!cu || n>=cu.n) M.ghiDem(); };

  /* ---------- ⑤ CHỐT CHẶN XÓA ---------- */
  M.NK = []; M.CHO = {};
  M.lyDo = function(ng, id){ var co = function(a){ return (a || []).some(function(x){ return x && x.id===id; }); };
    return co(D.rac) || co(D.daXoaHan) || co(ng==='scan' ? D.kyAnh : D.scan); };
  M.chanAp = function(cu){ return function(k, v){
    if(v===null || v===undefined){ var i = String(k).indexOf('|'), ng = String(k).slice(0, i), id = String(k).slice(i+1);
      if((ng==='scan' || ng==='kyAnh') && (D[ng] || []).some(function(x){ return x && x.id===id; }) && !M.lyDo(ng, id)){
        var hen = !Object.keys(M.CHO).length; M.CHO[k] = cu;
        if(hen) Promise.resolve().then(M.xetCho);   /* xét sau khi áp hết các mục cùng file thay đổi (dấu Thùng rác có thể tới sau) */
        return; } }
    return cu.apply(this, arguments); }; };
  M.xetCho = function(){ var ds = M.CHO, bo = 0; M.CHO = {};
    Object.keys(ds).forEach(function(k){ var i = k.indexOf('|'), ng = k.slice(0, i), id = k.slice(i+1);
      if(M.lyDo(ng, id)) ds[k](k, null); else bo++; });
    if(bo){ M.NK.unshift({luc:new Date().toISOString(), n:bo}); M.NK = M.NK.slice(0, 20);
      try{ localStorage.setItem('tuhoso_scc_chan', JSON.stringify(M.NK)); }catch(e){}
      if(typeof DBN!=='undefined' && DBN.ghiNK) DBN.ghiNK('kd', 0, 0, 'Giữ lại '+bo+' bản scan: máy khác gửi lệnh xóa không qua Thùng rác (sẽ đẩy lại)');
      if(typeof HS!=='undefined') HS.ds = D.scan; } };
  /* máy này: 1 lượt định gửi > CHAN lệnh xóa bản scan không qua Thùng rác → dừng */
  M.chanDay = function(cu){ return function(ten){
    if(ten==='kd' && DBN.TT && DBN.TT.kd && DBN.TT.kd.goc){ var d = DBN.choDay('kd'), n = 0;
      Object.keys(d).forEach(function(k){ if(d[k]!==null) return; var i = k.indexOf('|'), ng = k.slice(0, i), id = k.slice(i+1);
        if((ng==='scan' || ng==='kyAnh') && !(d['rac|'+id]) && !M.lyDo(ng, id)) n++; });
      if(n>M.CHAN){ if(!M.daBaoDay && typeof baoLoi==='function'){ M.daBaoDay = 1; baoLoi('Không đồng bộ: máy này định xóa '+n+' bản scan mà không qua Thùng rác — có thể danh sách trong máy chưa nạp đủ. Vào 🪪 Scan CCCD › ☁ Dựng lại từ Drive để kiểm tra.'); }
        return Promise.reject(new Error('Chặn xóa bản scan không qua Thùng rác: '+n)); } }
    return cu.apply(this, arguments); }; };
  M.gan = function(){
    try{ M.NK = JSON.parse(localStorage.getItem('tuhoso_scc_chan') || '[]') || []; }catch(e){ M.NK = []; }
    if(typeof kdDbnAp==='function' && !kdDbnAp.scc){ kdDbnAp = M.chanAp(kdDbnAp); kdDbnAp.scc = 1; }
    if(typeof DBN!=='undefined'){
      if(DBN.SO && DBN.SO.kd && DBN.SO.kd.ap && !DBN.SO.kd.ap.scc){ DBN.SO.kd.ap = M.chanAp(DBN.SO.kd.ap); DBN.SO.kd.ap.scc = 1; }
      if(DBN.day && !DBN.day.scc){ DBN.day = M.chanDay(DBN.day); DBN.day.scc = 1; } } };

  /* ---------- ⑦ ✓ CCCD ở Tra cứu KH ---------- */
  M.CM = null;
  M.chiMuc = function(){ var ds = D.scan || [], khoa = ds.length+'|'+(ds.length ? ds[ds.length-1].id+(ds[ds.length-1].suaLuc || '') : '');
    if(M.CM && M.CM.khoa===khoa) return M.CM;
    var C = {khoa:khoa, ma:{}, so:{}}, tot = function(a, b){ return !a || (!!b.driveId && !a.driveId) || ((!!b.driveId===!!a.driveId) && String(b.taoLuc || '')>String(a.taoLuc || '')); };
    M.ds().forEach(function(k){ if(k.maKH && tot(C.ma[k.maKH], k)) C.ma[k.maKH] = k; [k.cccd, k.khoaCCCD].forEach(function(s){ s = M.so(s); if(s && tot(C.so[s], k)) C.so[s] = k; }); });
    return M.CM = C; };
  M.cua = function(ma, so){ var C = M.chiMuc(); so = M.so(so); return (ma && C.ma[ma]) || (so && C.so[so]) || null; };
  M.dauHTML = function(ma, so){ var k = M.cua(ma, so); if(!k) return '';
    var len = !!(k.driveId || (k.anhDrive && k.anhDrive.truoc));
    return ' <span class="nh '+(len ? 'nh-luc' : 'nh-vang')+' scc-dau" data-lenh="scc.xem" data-id="'+M.h(k.id)+'" title="'+(len ? 'Đã lưu CCCD (lên Drive)' : 'Đã lưu CCCD — mới trong máy, chưa lên Drive')+' · bấm xem">✓ CCCD'+(len ? '' : ' 💻')+'</span>'; };
  M.anhK = function(k, mat){ return docAnhHS(k.id+'_'+(mat==='sau' ? 'matSau' : 'matTruoc')).then(function(b){ if(b) return b;
      var a = k.anhDrive && k.anhDrive[mat==='sau' ? 'sau' : 'truoc'], noi = coTheNoiDrive() && DR.sanSang;
      if(a && a.id && typeof slTaiBlob==='function' && noi) return slTaiBlob(a.id).catch(function(){ return null; });
      if(k.driveId && noi && typeof sxAnhDoc==='function') return sxAnhDoc(k).then(function(x){ return (x || [])[mat==='sau' ? 1 : 0] || null; });   /* chỉ có PDF → cắt 2 mặt từ PDF (js/43) */
      return null; }).catch(function(){ return null; }); };
  M.xem = function(id){ var k = (D.scan || []).filter(function(x){ return x.id===id; })[0]; if(!k) return;
    var r = k.maKH ? M.nguoi(k.maKH, null, k.cccd, '') : M.tra({so:k.cccd || k.khoaCCCD});
    moHop('<div class="hop-tit">🪪 '+M.h(k.ten || '')+(k.maKH ? ' · mã '+M.h(k.maKH) : '')+(k.cccd ? ' · CCCD '+M.h(k.cccd) : '')+'</div>'+
      '<div class="hop-phu">'+M.vaiHTML(r)+' '+M.noiHTML(r)+' · quét '+M.h(ngayVN(String(k.gioQuet || k.taoLuc || k.ngay || '').slice(0, 10)))+(k.driveId ? ' · ☁ Drive' : ' · 💻 trong máy')+'</div>'+
      '<div class="scc-xem"><figure><img id="scc-x-t" alt=""><figcaption>Mặt trước</figcaption></figure><figure><img id="scc-x-s" alt=""><figcaption>Mặt sau</figcaption></figure></div>'+
      '<div class="sx-chan">'+GD.hang([typeof xkMo==='function' ? GD.nut({chu:'💾 Xuất file', lenh:'scc.xuat', du:{id:k.id}, tit:'CCCD 2 mặt · Ảnh khách (mặt trước CCCD) · Chữ ký — JPG nhẹ tên chuẩn'}) : '', GD.nut({chu:'✏ Sửa', lenh:'scc.sua', du:{id:k.id}}), GD.nut({chu:'Đóng', lenh:'scc.dongDung'})], true)+'</div>', true);
    [['t', 'truoc'], ['s', 'sau']].forEach(function(x){ M.anhK(k, x[1]).then(function(b){ var im = document.getElementById('scc-x-'+x[0]); if(im && b) anhTam(im, b); else if(im) im.parentNode.classList.add('scc-trong'); }); }); };
  M.ganTraCuu = function(){
    if(typeof tcDongHTML==='function' && !tcDongHTML.scc){ var cuD = tcDongHTML; tcDongHTML = function(c, ma){ var s = cuD.apply(this, arguments), d = M.dauHTML(ma, c && c.cccd);
        return d ? s.replace('</div><small>', d+'</div><small>') : s; }; tcDongHTML.scc = 1; }
    if(typeof slTheKH==='function' && !slTheKH.scc){ var cuT = slTheKH; slTheKH = function(ma){ var kq = cuT.apply(this, arguments);
        try{ var c = KHO.danhBa(ma) || {}, d = M.dauHTML(ma, c.cccd), e = document.getElementById('tc-nhan'); if(e && d && !e.querySelector('.scc-dau')) e.insertAdjacentHTML('afterbegin', d); }catch(er){}
        return kq; }; slTheKH.scc = 1; } };

  /* ---------- TAB ---------- */
  M.dangTab = function(){ return typeof nganHienTai!=='undefined' && nganHienTai===7 && D.cauHinh.slTab==='scc'; };
  M.veLai = function(){ var e = document.getElementById('tr7'); if(e && M.dangTab()) M.veTab(e); };
  M.mo = function(){ if(typeof dhSL==='function') dhSL('scc'); };
  M.css = function(){ if(document.getElementById('scc-css')) return; var s = document.createElement('style'); s.id = 'scc-css'; s.textContent = M.CSS; document.head.appendChild(s); };
  M.CSS = '.scc-trang{max-width:none;padding:10px 12px 40px}.scc-trang h3{margin:4px 0 8px;font-size:calc(17px*var(--co))}'+
    '.scc-bao{margin:6px 0;padding:6px 10px;border-radius:8px;border:1px solid var(--vang);background:var(--vang-nen)}.scc-bao.do{border-color:var(--do);background:var(--do-nen)}'+
    '.scc-bang{width:100%;border-collapse:collapse;margin-top:8px}.scc-bang th,.scc-bang td{border-bottom:1px solid var(--vien);padding:5px 6px;vertical-align:top;text-align:left}'+
    '.scc-bang td:first-child,.scc-bang th:first-child{min-width:0;position:static;border-right:0;background:inherit}.scc-hang td:first-child{width:1%}.scc-bang th{font-size:calc(12px*var(--co));color:var(--chu-phu);font-weight:600}.scc-anh{width:150px}.scc-anh img{width:140px;height:88px;object-fit:contain;background:#0002;border-radius:6px;display:block}'+
    '.scc-anh .scc-nho{display:flex;gap:4px;margin-top:3px}.scc-anh .scc-nho button{padding:1px 6px}.scc-anh.canh img{outline:2px solid var(--vang)}'+
    '.scc-trong-o{width:140px;height:88px;border:1px dashed var(--vien);border-radius:6px;display:flex;align-items:center;justify-content:center;color:var(--chu-phu);font-size:12px}'+
    '.scc-o input{width:150px}.scc-o input.vang{border-color:var(--vang);background:var(--vang-nen)}.scc-kq{min-width:220px;max-width:330px}.scc-kq small{color:var(--chu-phu)}'+
    '.scc-ung{display:flex;flex-wrap:wrap;gap:4px;margin-top:4px}.scc-cu img{width:110px;height:69px;object-fit:contain;border-radius:6px;background:#0002;display:block}'+
    '.scc-loc{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:14px 0 4px}.scc-xem{display:flex;gap:12px;flex-wrap:wrap}.scc-xem figure{margin:0;flex:1 1 300px}'+
    '.scc-xem img{width:100%;max-height:60vh;object-fit:contain;background:#0002;border-radius:8px}.scc-xem figcaption{text-align:center;color:var(--chu-phu)}.scc-trong img{display:none}'+
    '.scc-dau{cursor:pointer}.scc-dang{margin:6px 0;color:var(--xanh-dam)}'+
    /* 3.674: danh sách mới */
    '.scc-thanh{margin:2px 0 6px}.scc-dem{color:var(--chu-phu);font-size:calc(12.5px*var(--co));margin-right:6px;white-space:nowrap}'+
    '.scc-loc .scc-chip.cam .gd-chip{border-color:#e08a2c}.scc-loc .scc-chip.vang .gd-chip{border-color:var(--vang)}.scc-loc .gd-o-tim{min-width:240px;flex:1 1 240px;max-width:380px}.scc-pv{display:inline-flex;align-items:center;gap:4px}'+
    '.scc-pv-o{margin:4px 0 6px}.scc-chon{margin:4px 0;display:flex;flex-wrap:wrap;gap:6px;align-items:center}'+
    '.scc-chia{display:block}.scc-chia.co-kx{display:grid;grid-template-columns:minmax(0,1fr) 340px;gap:12px;align-items:start}'+
    '.scc-kx{position:sticky;top:8px;border:1px solid var(--vien);border-radius:10px;padding:10px;background:var(--the);max-height:calc(100vh - 90px);overflow:auto}'+
    '.scc-kx-anh{display:flex;flex-direction:column;gap:8px}.scc-kx-anh figure{margin:0}.scc-kx-anh img{width:100%;aspect-ratio:1.586;object-fit:contain;background:#0002;border-radius:8px;cursor:zoom-in;display:block}'+
    '.scc-kx-anh figcaption{text-align:center;color:var(--chu-phu);font-size:calc(11.5px*var(--co))}.scc-kx-ten{font-weight:700;margin:8px 0 4px;font-size:calc(15px*var(--co))}'+
    '.scc-kx-d{display:flex;gap:8px;padding:2px 0;font-size:calc(13px*var(--co))}.scc-kx-d span{color:var(--chu-phu);min-width:72px}.scc-kx-d b{font-weight:600}'+
    '.scc-kx-nut{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}.scc-kx-trong{color:var(--chu-phu);padding:24px 8px;text-align:center}'+
    '.scc-ds td,.scc-ds th{padding:4px 6px;vertical-align:middle}.scc-ds .scc-th{cursor:pointer;white-space:nowrap}.scc-ds .scc-th.dang{color:var(--xanh-dam)}'+
    '.scc-ds .scc-c{width:1%}.scc-r{cursor:pointer}.scc-r:hover td{background:var(--xanh-nhat)}.scc-r.dang td{background:var(--xanh-nhat);box-shadow:inset 0 0 0 0 transparent}.scc-r.dang td:first-child{box-shadow:inset 3px 0 0 var(--xanh)}'+
    '.scc-r.thieu td,.scc-dr.thieu{opacity:.62}.scc-r.thieu td.scc-nut{opacity:1}.scc-luu{text-align:center;width:1%}.scc-nut{width:1%;white-space:nowrap}.scc-mo{color:var(--chu-phu);font-style:italic}'+
    '.scc-b{display:inline-block;font-size:calc(10.5px*var(--co));line-height:1.45;padding:0 6px;border-radius:8px;margin-left:3px;border:1px solid var(--vien);color:var(--chu-phu);vertical-align:1px;font-weight:600}'+
    '.scc-b-tt{border-color:var(--luc,#2e9d5b);color:var(--luc,#2e9d5b)}.scc-b-vay{border-color:var(--xanh);color:var(--xanh-dam)}.scc-b-canh{border-color:var(--vang);color:var(--vang)}'+
    '.scc-dr{display:flex;align-items:center;gap:8px;padding:5px 6px;border-bottom:1px solid var(--vien);cursor:pointer}.scc-dr:hover,.scc-dr.dang{background:var(--xanh-nhat)}.scc-dr-g{flex:1;min-width:0}.scc-dr-g small{color:var(--chu-phu)}.scc-dr-p{white-space:nowrap;color:var(--chu-phu)}'+
    '.scc-cay details{margin:4px 0;border:1px solid var(--vien);border-radius:8px;padding:4px 8px}.scc-cay summary{cursor:pointer}.scc-cay-ap{display:flex;flex-wrap:wrap;gap:4px;align-items:center;padding:3px 0 3px 12px}'+
    '.scc-cay-n{min-width:120px;color:var(--chu-phu)}.scc-ok{color:var(--luc,#2e9d5b)}.scc-thieu{color:#e08a2c}'+
    '.scc-quet{border:1px solid var(--vien);border-radius:10px;padding:6px 10px;margin:6px 0 10px}.scc-quet-dau{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between}'+
    '.scc-sua .scc-s-luoi{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:6px 0}.scc-s-o{display:flex;flex-direction:column;gap:2px;text-align:left}.scc-sua .nhan-nhom,.scc-sua .scc-s-kq{text-align:left}.scc-s-o span{font-size:calc(12px*var(--co));color:var(--chu-phu)}'+
    '.scc-s-kq{margin:6px 0;min-height:1.4em}.scc-sua #scc-s-tim{width:100%;margin-top:4px}.scc-s-tay{margin:8px 0}.scc-s-tay summary{cursor:pointer;color:var(--chu-phu)}'+
    /* 3.675: màn hẹp — bảng cuộn ngang trong khung, điện thoại ẩn cột Ngày / Lưu (xem ở ☰ Danh sách), hộp sửa 1 cột, ẩn đếm bản cho thanh nút không đè */
    '#scc-ds-o{min-width:0;overflow-x:auto}.scc-sua input,.scc-sua select{min-width:0;max-width:100%;box-sizing:border-box}'+
    '@media (max-width:1199px){.scc-thanh .dau-phai{position:sticky;right:0;background:var(--nen);padding-left:6px;box-shadow:-8px 0 8px -6px rgba(0,0,0,.12);z-index:1}}@media (max-width:899px){.scc-thanh .scc-dem{display:none}}'+
    /* 3.676: hộp ✏ Sửa bản quét — trái ô nhập, phải ảnh 2 mặt */
    '.scc-sua-mot .scc-s-chia{display:grid;grid-template-columns:minmax(0,1fr) minmax(300px,42%);gap:14px;align-items:start}.scc-s-phai{position:sticky;top:0;border:1px solid var(--vien);border-radius:10px;padding:8px}'+
    '.scc-s-ptit{font-weight:600;margin-bottom:6px}.scc-s-anh{margin:0 0 8px}.scc-s-anh figcaption{display:flex;gap:6px;align-items:center;margin-bottom:4px}.scc-s-anh figcaption span{flex:1;color:var(--chu-phu);font-size:calc(12.5px*var(--co))}'+
    '.scc-s-anh img{width:100%;max-height:36vh;object-fit:contain;min-height:60px;border-radius:9px;border:1px solid var(--vien);background:#0002;cursor:zoom-in;display:block}.scc-s-anh.to{overflow:auto;max-height:72vh}.scc-s-anh.to img{width:220%;max-width:none;cursor:zoom-out}.scc-s-anh.scc-trong img{display:none}'+
    '.scc-s-doc{border:1px solid var(--xanh);border-radius:10px;padding:8px 10px;margin:6px 0;background:var(--xanh-nhat)}.scc-s-dtit{font-weight:600;margin-bottom:4px}.scc-s-dds{display:flex;flex-wrap:wrap;gap:4px 14px}.scc-s-dnut{margin-top:6px;display:flex;gap:6px;flex-wrap:wrap}'+
    '.scc-sua{text-align:left}.scc-sua .hop-tit,.scc-sua .hop-phu{text-align:center}.scc-s-o.dai{grid-column:1/-1}.scc-s-tra{display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin:4px 0}.scc-s-bkq{margin-top:4px;font-size:calc(12.5px*var(--co))}.scc-s-bkq tr.dang td{background:var(--xanh-nhat)}'+
    '.scc-b-trung{cursor:pointer;border-color:#e08a2c;color:#e08a2c}.scc-gop{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:10px;margin:8px 0;text-align:left}'+
    '.scc-gop-o{border:1px solid var(--vien);border-radius:10px;padding:8px;display:flex;flex-direction:column;gap:6px}.scc-gop-o img{width:100%;max-height:30vh;object-fit:contain;background:#0002;border-radius:8px;min-height:60px}'+
    '.scc-s-cay .pv-gh,.scc-s-cay .pv-ghim-nut,.scc-s-cay .pv-chip-o,.scc-s-cay .pv-tim-nut,.scc-s-cay .pv-tim{display:none}.scc-s-cay .loc-khoi{margin:4px 0}'+
    '.scc-s-gyy{display:flex;flex-wrap:wrap;gap:4px 8px;align-items:center;margin:4px 0}.scc-s-gyy small{opacity:.75}.scc-s-gyn{font-weight:600}'+
    '.scc-s-tods{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}.scc-s-chan{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.scc-s-gian{flex:1}.scc-s-kq{overflow-x:auto}'+
    '@media (max-width:599px){.scc-s-chan small{display:none}.scc-s-chan{flex-wrap:nowrap}.scc-s-phai{display:grid;grid-template-columns:1fr 1fr;gap:6px}.scc-s-ptit{grid-column:1/-1}.scc-s-anh figcaption{flex-wrap:wrap}.scc-s-anh figcaption span{flex-basis:100%}.scc-s-anh img{max-height:24vh}}'+
    '@media (max-width:899px){.scc-sua-mot .scc-s-chia{grid-template-columns:minmax(0,1fr)}.scc-s-phai{position:static;order:-1}.scc-s-anh img{max-height:32vh;object-fit:contain}}'+
    '@media (max-width:599px){.scc-ds th:nth-child(6),.scc-ds td:nth-child(6),.scc-ds th:nth-child(7),.scc-ds td:nth-child(7){display:none}.scc-sua .scc-s-luoi{grid-template-columns:minmax(0,1fr)}}';
  M.anhHTML = function(d, mat){ var it = d[mat];
    if(!it) return '<td class="scc-anh"><div class="scc-trong-o">chưa có '+(mat==='sau' ? 'mặt sau' : 'mặt trước')+'</div>'+(mat==='sau' && d.truoc ? '<div class="scc-nho">'+GD.nut({chu:'⇄', lenh:'scc.doiMat', du:{id:d.id}, tit:'Đổi mặt trước / mặt sau'})+'</div>' : '')+'</td>';
    var canh = it.q && it.q.tin!=null && it.q.tin<0.5;
    return '<td class="scc-anh'+(canh ? ' canh' : '')+'"><img src="'+M.uAnh(it)+'" alt="" title="'+(canh ? '⚠ Dò khung chưa chắc — bấm ✏ kéo 4 góc' : M.h(it.ten))+'"><div class="scc-nho">'+
      GD.nut({chu:'✏', lenh:'scc.chinh', du:{id:d.id, mat:mat}, tit:'Chỉnh khung (kéo 4 góc)'})+GD.nut({chu:'⟳', lenh:'scc.xoay', du:{id:d.id, mat:mat}, tit:'Xoay 180°'})+
      (mat==='sau' ? GD.nut({chu:'⇄', lenh:'scc.doiMat', du:{id:d.id}, tit:'Đổi mặt trước / mặt sau'}) : '')+'</div></td>'; };
  M.kqHTML = function(d){ var r = d.tra || {}, h = '';
    if(r.ds){ h = '<span class="nh nh-vang">Trùng tên — chọn</span><div class="scc-ung">'+r.ds.map(function(x){ var n = M.nguoi(x.ma, x.tt, x.so, ''), c = M.kh()[x.ma] || {};
        return GD.nut({chu:M.h(n.ten || x.ma)+' <small>'+M.h([c.ns ? String(c.ns).slice(0, 4) : '', (M.VAI[n.vai] || [''])[0], n.maTo ? 'Tổ '+n.maTo : '', n.ap].filter(Boolean).join(' · '))+'</small>', lenh:'scc.chon', du:{id:d.id, ma:x.ma || '', so:x.so || ''}}); }).join('')+'</div>'; }
    else if(r.khong) h = '<span class="nh nh-vang">Chưa xác định</span> <small>'+M.h(r.ly || '')+'</small>';
    else { h = M.vaiHTML(r)+'<div><b>'+M.h(r.ten)+'</b>'+(r.ma ? ' · mã '+M.h(r.ma) : '')+'</div><small>'+M.noiHTML(r)+(r.theo ? ' · khớp '+M.h(r.theo) : '')+'</small>';
      if(d.tenThe && r.ten && sxChuan(d.tenThe)!==sxChuan(r.ten)) h += '<div><small class="vang">Tên trên thẻ khác: '+M.h(d.tenThe)+' — lưu theo '+(r.coKH ? 'Mẫu 31' : 'Danh sách tổ')+'</small></div>'; }
    if(d.thuTu) h += '<div><span class="nh nh-vang">Ghép 2 mặt theo thứ tự — kiểm lại</span></div>';
    if(d.doan) h += '<div><span class="nh nh-vang">Chưa chắc mặt trước / sau — bấm ⇄ nếu ngược</span></div>';
    return h; };
  M.cuHTML = function(d){ var cu = d.cu || []; if(!cu.length) return '<small>—</small>';
    var k = cu[0];
    return '<div class="scc-cu"><img id="scc-cu-'+M.h(d.id)+'" alt=""><small>Đã có '+cu.length+' bản · '+M.h(ngayVN(String(k.gioQuet || k.taoLuc || k.ngay || '').slice(0, 10)))+'</small></div>'+
      '<div class="scc-ung">'+GD.chip('Giữ bản cũ', d.giu==='cu', 'scc.giu', {id:d.id, v:'cu'})+GD.chip('Dùng bản mới', d.giu!=='cu', 'scc.giu', {id:d.id, v:'moi'})+'</div>'; };
  M.dongHTML = function(d){
    var r = d.tra || {}, so = d.so || '', ten = d.tenGo || (r.ten && !r.khong && !r.ds ? r.ten : '') || d.tenThe || '';
    return '<tr data-id="'+M.h(d.id)+'"><td><input type="checkbox" data-lenh="scc.tich" data-su="change" data-id="'+M.h(d.id)+'"'+(d.chon ? ' checked' : '')+'></td>'+
      M.anhHTML(d, 'truoc')+M.anhHTML(d, 'sau')+
      '<td class="scc-o"><input class="gd-o scc-so'+(so.length===12 || so.length===9 ? '' : ' vang')+'" inputmode="numeric" placeholder="Số CCCD / mã KH" value="'+M.h(so)+'" data-lenh="scc.so" data-su="input" data-id="'+M.h(d.id)+'">'+
        '<input class="gd-o scc-ten" placeholder="Họ tên" value="'+M.h(ten)+'" data-lenh="scc.ten" data-su="input" data-id="'+M.h(d.id)+'" style="margin-top:4px"></td>'+
      '<td class="scc-kq" id="scc-kq-'+M.h(d.id)+'">'+M.kqHTML(d)+'</td>'+
      '<td id="scc-cuo-'+M.h(d.id)+'">'+M.cuHTML(d)+'</td>'+
      '<td>'+GD.nut({chu:'✕', lenh:'scc.boDong', du:{id:d.id}, tit:'Bỏ dòng này'})+'</td></tr>'; };
  M.capNhat = function(d){ var e = document.getElementById('scc-kq-'+d.id), c = document.getElementById('scc-cuo-'+d.id);
    if(e) e.innerHTML = M.kqHTML(d); if(c){ c.innerHTML = M.cuHTML(d); M.napCu(d); }
    var n = document.querySelector('[data-lenh="scc.luu"]'); if(n) n.innerHTML = M.chuLuu(); };
  M.napCu = function(d){ var k = (d.cu || [])[0]; if(!k) return; M.anhK(k, 'truoc').then(function(b){ var im = document.getElementById('scc-cu-'+d.id); if(im && b) anhTam(im, b); }); };
  M.chuLuu = function(){ return '💾 Lưu '+M.HANG.filter(function(d){ return d.chon && (d.truoc || d.sau); }).length+' bản'; };
  /* ---------- TAB (3.674 — anh 21/12 "bố cục lại như tab cũ" · "chip lọc như vậy cũng hay" · lọc "tổ, xã, điểm, hội" · "nên hiện họ tên rồi đến mã KH, số cccd ẩn cho gọn"
     · "vai trò theo cách gọn" · "cứ ghi tên tổ trưởng để còn lọc, ghi ấp thôi, xã sẽ lọc ở trên" · "duy trì nút sửa / khai báo cuối mỗi dòng"):
     thanh nút (bố cục tab Scan cũ, mã riêng) · dòng chip (Tất cả / Tổ trưởng / Hộ vay / Chưa xác định / TT còn thiếu CCCD / ⚠ Cần khai) + ô tìm ·
     LỌC ĐỊA BÀN dùng chung (pvVeCay 'scc' — Xã › Điểm GD › Hội › Ấp › Tổ, dùng chung phạm vi với các tab) · ▦ Bảng / ☰ Danh sách / 🌳 Cây · ▣ Khung xem (↑ ↓) · ✏ Sửa / khai báo ---------- */
  M.KXEM = 'tuhoso_scc_xem';
  M.V = (function(){ var v = {}; try{ v = JSON.parse(localStorage.getItem('tuhoso_scc_xem') || 'null') || {}; }catch(e){}
    return {xem:v.xem || 'bang', nhom:v.nhom || 'ngay', kx:v.kx!==false, sap:v.sap || null, locMo:false, chon:{}, id:''}; })();
  M.ghiV = function(){ try{ localStorage.setItem(M.KXEM, JSON.stringify({xem:M.V.xem, nhom:M.V.nhom, kx:M.V.kx, sap:M.V.sap})); }catch(e){} };
  M.PV = typeof pvGan==='function' ? pvGan({}) : {xa:'', diem:'', hoi:'', ap:'', to:''};
  M.K = function(){ return (typeof KHO!=='undefined' && KHO.kyDung && KHO.kyDung()) || null; };
  M.T = function(){ var K = M.K(); return (K && K.to) || {}; };
  M.moc = function(k){ return String(k.gioQuet || k.taoLuc || k.ngay || ''); };
  M.coPV = function(){ var P = M.PV; return !!(P.xa || P.diem || P.hoi || P.ap || P.to) && !!M.K(); };   /* chưa có số liệu kỳ đang dùng → không lọc địa bàn (khỏi trống danh sách) */
  M.soPV = function(){ var P = M.PV; return ['xa', 'diem', 'hoi', 'ap', 'to'].filter(function(f){ return P[f]; }).length; };
  M.hoiTen = function(dv){ return String(dv)==='99' ? 'Vay trực tiếp' : (typeof tdnHoi==='function' ? tdnHoi(dv) : '') || (dv ? 'Hội '+dv : ''); };
  /* thông tin 1 bản: số liệu (Mẫu 31 + Danh sách tổ) → trường cũ trên bản → ô anh khai tay (k.tay — nạp số liệu mới không ghi đè, khác thì báo) */
  M.thongTin = function(k){
    var so = M.so(k.cccd || k.khoaCCCD), tay = k.tay || {}, d0 = k.cccdDoc || k.raDoc || {}, ma0 = k.maKH || (so && KHO.timCCCD ? KHO.timCCCD(so) || '' : ''), c0 = ma0 ? M.kh()[ma0] : null;
    var X = M.timTT({ma:ma0, so:so, cmnd:k.cmnd || d0.cmnd, ns:M.ngay8(d0.ns || (c0 && c0.ns)), ten:M.tenHien({ten:k.ten}) || d0.ten || (c0 && c0.ten) || '', maTo:(c0 && c0.to) || k.maTo || ''});
    var r = ma0 || X.tt ? M.nguoi(ma0 || X.tt.ma || '', X.tt || null, so || (X.tt && X.tt.so) || '', X.theo || '') : so ? M.tra({so:so}) : {khong:1};
    if(r.ds) r = {khong:1};
    var T = M.T(), o = {k:k, id:k.id, ttTheo:X.tt ? X.theo : '', nghi:X.nghi || null, so:so || M.so(r.so), ma:k.maKH || '', ten:k.ten || r.ten || '', vai:r.khong ? '' : (r.vai || ''), coKH:!!r.coKH, coVay:!!r.coVay,
      maTo:r.maTo || '', ap:r.ap || '', xa:r.xa || '', tenTT:r.tenTo || '', khac:[], khai:[], moc:M.moc(k), len:!!(k.driveId || (k.anhDrive && k.anhDrive.truoc && k.anhDrive.truoc.id))};
    var toCu = String(k.to || ''), maToCu = k.maTo || (/^\s*(\d{5,})/.exec(toCu) || ['', ''])[1];
    o.toTheo = r.toTheo || ''; o.toCu = r.toCu || ''; o.toCuKy = r.toCuKy || '';
    if(!o.vai){ if(!o.maTo && maToCu) o.maTo = maToCu; if(!o.tenTT && toCu) o.tenTT = toCu.replace(/^[\d\s]+[—–-]\s*/, ''); }   /* 3.678: người đã nhận ra → theo luật gán tổ, không lấy tổ lưu cũ */
    if(!o.ap && k.ap) o.ap = k.ap; if(!o.xa && k.xa) o.xa = k.xa;
    if(tay.vai && k.vaiTay){ if(o.vai && o.vai!==k.vaiTay && !(k.vaiTay==='tt' && o.vai==='ttCu')) o.khac.push('Vai trò theo số liệu: '+(M.VAI[o.vai] || [''])[0]); o.vai = k.vaiTay; }
    if(tay.to){ if(r.maTo && r.maTo!==(k.maTo || '')) o.khac.push('Tổ theo số liệu: '+r.maTo+(r.tenTo ? ' · '+r.tenTo : ''));
      o.maTo = k.maTo || ''; o.tenTT = k.toTen || ''; o.ap = k.ap || ''; o.xa = k.xa || ''; o.toTheo = 'tay'; }
    var t = o.maTo ? T[o.maTo] : null;
    if(t){ o.t = t; o.tenTT = M.ten(t.ten || o.tenTT); if(!tay.to || !o.ap) o.ap = t.tenThon || o.ap; if(!tay.to || !o.xa) o.xa = t.tenXa || o.xa; }
    o.nhom = (o.vai==='tt' || o.vai==='ttCu' || o.vai==='tp') ? 'tt' : o.vai==='vay' ? 'vay' : o.vai==='khac' ? 'khac' : 'cxd';
    if(!o.vai) o.khai.push('Chưa xác định người — không có trong Mẫu 31 / Danh sách tổ');
    if(o.nghi && o.vai!=='tt' && o.vai!=='ttCu') o.khai.push('Có thể là tổ trưởng '+(o.nghi.tt.ten || '')+(o.nghi.tt.maTo ? ' (tổ '+o.nghi.tt.maTo+')' : '')+' — '+o.nghi.theo+'; bấm ✏ › 👑 Tra DS tổ trưởng để xác nhận');
    if(!o.maTo && !o.ap) o.khai.push('Chưa rõ tổ / ấp');
    if(!o.ten || /^cccd-/i.test(o.ten)) o.khai.push('Chưa có họ tên');
    if(k.khoiPhuc) o.khai.push('Bản khôi phục — thiếu thông tin');
    if(o.khac.length) o.khai.push('Khác số liệu: '+o.khac.join(' · '));
    return o; };
  /* 3.676 (anh 22/12 "cccd chưa có tổ thì hiện theo xã, ấp"): bản không có tổ ở Danh sách tổ kỳ đang dùng → lọc Xã / Ấp theo TÊN xã / ấp của bản (Mẫu 31 theo mã KH hoặc anh khai);
     đang lọc Điểm / Hội / Tổ thì vẫn ẩn (không biết thuộc điểm / hội / tổ nào) */
  M.boTien = function(s, re){ return sxChuan(String(s || '').replace(re, '')); };
  M.locTen = function(o){ var P = M.PV; if(P.diem || P.hoi || P.to) return false; var T = M.T(), mot = function(f){ var k = Object.keys(T).filter(function(m){ return f(T[m]); })[0]; return k ? T[k] : null; };
    var rx = /^\s*(xã|phường|thị trấn|xa|phuong|thi tran)\s+/i, ra = /^\s*(ấp|khu phố|kp|thôn|ap|khu pho|thon)\s+/i;
    if(P.xa){ var tx = mot(function(t){ return t.xa===P.xa; }); if(!tx || !o.xa || M.boTien(o.xa, rx)!==M.boTien(tx.tenXa || tx.xa, rx)) return false; }
    if(P.ap){ var ta = mot(function(t){ return typeof pvApKhoa==='function' && pvApKhoa(t)===P.ap; }); if(!ta || !o.ap || M.boTien(o.ap, ra)!==M.boTien(ta.tenThon || ta.thon, ra)) return false;
      if(!P.xa && o.xa && M.boTien(o.xa, rx)!==M.boTien(ta.tenXa || ta.xa, rx)) return false; }
    return true; };
  M.locHop = function(o){ var P = M.PV, tim = M.TIM_C;
    if(M.coPV()){ var t = M.T()[o.maTo]; if(t){ if(typeof pvLoc!=='function' || !pvLoc(P, t)) return false; } else if(!M.locTen(o)) return false; }
    if(tim && sxChuan([o.ten, o.ma, o.so, o.tenTT, o.ap, o.maTo, o.xa].join(' ')).indexOf(tim)<0) return false;
    return true; };
  /* danh sách đang hiện + số đếm chip (đếm theo địa bàn + ô tìm đang lọc — cộng dồn) */
  M.tinh = function(){
    M.TIM_C = sxChuan(M.tim || '');
    var S = M.soRong(), TR = M.trung(), moi = M.ds().map(function(k){ var o = M.thongTin(k); o.trung = TR.cua[k.id] || ''; return o; }), tat = moi.filter(M.locHop), dem = {tat:tat.length, tt:0, vay:0, cxd:0, thieu:0, khai:0, trung:0}, coTT = 0, daTo = {};
    moi.forEach(function(o){ if(o.vai==='tt' && o.maTo) daTo[o.maTo] = 1; });   /* 3.677: tổ trưởng nhận theo CMND cũ / họ tên + ngày sinh / anh khai → tổ đó đã có CCCD */
    tat.forEach(function(o){ if(dem[o.nhom]!==undefined) dem[o.nhom]++; if(o.khai.length) dem.khai++; if(o.trung) dem.trung++; });
    var thieu = [];
    S.dsTT.forEach(function(x){ if(M.cua(x.ma, x.so) || (x.maTo && daTo[x.maTo])){ coTT++; return; }
      var o = {thieu:1, id:'tt-'+(x.ma || x.so || x.maTo), ten:x.ten, ma:x.ma, so:x.so, maTo:x.maTo, ap:x.ap, xa:x.xa, tenTT:x.ten, vai:'tt', nhom:'tt', khai:[], khac:[], moc:'', x:x};
      var t = M.T()[x.maTo]; if(t){ o.t = t; o.ap = t.tenThon || o.ap; }
      if(M.locHop(o)) thieu.push(o); });
    dem.thieu = thieu.length;
    var ds = M.loc==='thieu' ? thieu : tat.filter(function(o){ return M.loc==='tat' || (M.loc==='khai' ? o.khai.length : M.loc==='trung' ? o.trung : o.nhom===M.loc); });
    var s = M.V.sap || {cot:'ngay', xuoi:false}, kh = function(o){ return s.cot==='ten' ? sxChuan(o.ten) : s.cot==='ma' ? o.ma || 'zz' : s.cot==='tt' ? sxChuan(o.tenTT) || 'zz' : s.cot==='ap' ? sxChuan(o.ap) || 'zz' : s.cot==='luu' ? (o.len ? '1' : '0') : o.moc; };
    ds.sort(function(a, b){ var x = kh(a), y = kh(b), c = x<y ? -1 : x>y ? 1 : 0; if(!c && s.cot!=='ten') c = sxChuan(a.ten)<sxChuan(b.ten) ? -1 : 1; return s.xuoi ? c : -c; });
    if(M.loc==='trung'){ var vt = {}; ds.forEach(function(o, i){ if(vt[o.trung]===undefined) vt[o.trung] = i; }); ds.sort(function(a, b){ return vt[a.trung]-vt[b.trung] || (a.moc<b.moc ? 1 : -1); }); }   /* bản trùng đứng cạnh nhau */
    return {ds:ds, dem:dem, nTT:S.dsTT.length, coTT:coTT}; };
  /* ---- huy hiệu gọn sau họ tên: TT · TT cũ · • vay · hết vay · ⚠ (hộ vay đang vay không ghi gì) ---- */
  M.vaiGon = function(o){ var h = '';
    if(o.vai==='tt') h += '<span class="scc-b scc-b-tt" title="Tổ trưởng (Danh sách tổ mới nhất)">TT</span>';
    else if(o.vai==='ttCu') h += '<span class="scc-b scc-b-xam" title="Tổ trưởng ở Danh sách tổ kỳ trước">TT cũ</span>';
    else if(o.vai==='tp') h += '<span class="scc-b scc-b-tt">TP</span>';
    else if(o.vai==='khac') h += '<span class="scc-b scc-b-xam" title="Anh khai: không phải tổ trưởng / hộ vay">Khác</span>';
    if(o.coKH && o.coVay && o.nhom==='tt') h += '<span class="scc-b scc-b-vay" title="Có món vay ở Mẫu 31">• vay</span>';
    if(o.coKH && !o.coVay) h += '<span class="scc-b scc-b-xam" title="Không còn dư nợ ở Mẫu 31">hết vay</span>';
    if(o.khai && o.khai.length) h += '<span class="scc-b scc-b-canh" title="'+M.h(o.khai.join(' · '))+'">⚠</span>';
    if(o.trung && o.k) h += '<span class="scc-b scc-b-trung" data-lenh="scc.gop" data-v="'+M.h(o.id)+'" title="Người này có '+((M.trung().nhom[o.trung] || []).length)+' bản — bấm để gộp, giữ bản đẹp">⧉</span>';
    return h; };
  /* ---- 3.679 ⧉ GỘP BẢN TRÙNG: các bản cùng 1 người cạnh nhau (ảnh mặt trước, thông tin) → anh bấm ✓ Giữ bản này;
     bản giữ được bổ sung chỗ còn thiếu (họ tên, mã KH, số, đọc từ thẻ, khai tay, ghi chú, ảnh, file Drive), bản kia vào 🗑 Thùng rác (↩ Hoàn tác được) ---- */
  M.gop = function(id){ var g = M.trung().cua[id], ds = g ? M.trung().nhom[g] : null; if(!ds) return bao('Bản này không còn trùng.', 3); M.GOP = ds.map(function(k){ return k.id; });
    var the = function(k){ var o = M.thongTin(k), len = k.driveId || (k.anhDrive && k.anhDrive.truoc);
      return '<div class="scc-gop-o"><img id="scc-gop-'+M.h(k.id)+'" alt="" title="Mặt trước"><div class="scc-gop-tt"><b>'+M.h(M.tenHien(o) || '(chưa có tên)')+'</b> '+M.vaiGon(Object.assign({}, o, {trung:''}))+
        '<div>Mã KH: <b>'+M.h(k.maKH || '—')+'</b> · Số: '+M.h(M.so(k.cccd || k.khoaCCCD) || (k.maKH && M.kh()[k.maKH] && M.kh()[k.maKH].cccd ? M.kh()[k.maKH].cccd+' (theo Mẫu 31)' : '—'))+'</div><div><small>Quét '+M.h(String(k.gioQuet || k.taoLuc || k.ngay || '').slice(0, 10))+
        ' · '+(len ? '☁ đã lên Drive' : '💻 chỉ trong máy')+(k.matTruoc || k.matSau ? ' · ảnh '+[k.matTruoc ? 'trước' : '', k.matSau ? 'sau' : ''].filter(Boolean).join(' + ') : ' · chưa có ảnh trong máy')+
        (k.khoiPhuc ? ' · bản khôi phục' : '')+(k.tay ? ' · có khai tay' : '')+'</small></div></div>'+GD.nut({chu:'✓ Giữ bản này', lenh:'scc.gopGiu', du:{v:k.id}, chinh:1})+'</div>'; };
    moHop('<div class="hop-tit">⧉ '+ds.length+' bản của cùng 1 người — giữ bản nào?</div><div class="hop-phu">Bản giữ được bổ sung chỗ còn thiếu từ bản kia (tên, mã KH, số, khai tay, ảnh, file Drive). Bản kia vào 🗑 Thùng rác — ↩ Hoàn tác / khôi phục được.</div>'+
      '<div class="scc-gop">'+ds.map(the).join('')+'</div><div class="hang-nut">'+GD.nut({chu:'Đóng', lenh:'hop.dong'})+'</div>', true);
    ds.forEach(function(k){ M.anhK(k, 'truoc').then(function(b){ var e = document.getElementById('scc-gop-'+k.id); if(b && e) e.src = URL.createObjectURL(b); }, function(){}); }); };
  M.gopGiu = function(id){ var ids = M.GOP || [], giu = (D.scan || []).filter(function(k){ return k.id===id; })[0]; if(!giu) return;
    var bo = ids.filter(function(x){ return x!==id; }).map(function(x){ return (D.scan || []).filter(function(k){ return k.id===x; })[0]; }).filter(Boolean);
    var tenTot = function(t){ return t && !/^cccd-/i.test(t) && !/^\(chưa/.test(t); }, doiTen = false, ch = Promise.resolve();
    bo.forEach(function(k){
      if(!tenTot(giu.ten) && tenTot(k.ten)){ giu.ten = k.ten; doiTen = true; }
      if(!giu.maKH && k.maKH){ giu.maKH = k.maKH; delete giu.chuaKhai; doiTen = true; }
      if(!giu.cccd && k.cccd) giu.cccd = k.cccd;
      if(!giu.cccdDoc && k.cccdDoc) giu.cccdDoc = k.cccdDoc; if(!giu.cmnd && k.cmnd) giu.cmnd = k.cmnd;
      if(!giu.tay && k.tay){ giu.tay = k.tay; ['maTo', 'toTen', 'to', 'ap', 'xa', 'vaiTay', 'vaiTro'].forEach(function(f){ if(k[f]!==undefined) giu[f] = k[f]; }); }
      if(k.ghi && String(giu.ghi || '').indexOf(k.ghi)<0) giu.ghi = [giu.ghi, k.ghi].filter(Boolean).join(' · ');
      if(!giu.driveId && k.driveId){ giu.driveId = k.driveId; giu.driveCha = k.driveCha; giu.daLenDrive = k.daLenDrive; delete k.driveId; delete k.driveCha; }   /* chuyển file Drive sang bản giữ — bản bỏ không kéo file vào thùng rác Drive */
      ['truoc', 'sau'].forEach(function(m){ var mt = m==='sau' ? 'matSau' : 'matTruoc';
        if(!giu[mt] && k[mt]) ch = ch.then(function(){ return docAnhHS(k.id+'_'+mt).then(function(b){ if(b) return luuAnhHS(giu.id+'_'+mt, b).then(function(){ giu[mt] = true; }); }); }).catch(function(){});
        if(!(giu.anhDrive && giu.anhDrive[m]) && k.anhDrive && k.anhDrive[m] && !giu[mt]){ giu.anhDrive = giu.anhDrive || {}; giu.anhDrive[m] = k.anhDrive[m]; } }); });
    ch.then(function(){ if(giu.khoiPhuc && tenTot(giu.ten) && (giu.maKH || giu.cccd)) delete giu.khoiPhuc;
      giu.suaLuc = new Date().toISOString(); if(doiTen && (giu.driveId || (giu.anhDrive && giu.anhDrive.truoc))) giu.canDay = true; if(typeof duongScan==='function') giu.duongDrive = duongScan(giu);
      M.GOP = null; dongHop(); M.TR = null; M.CM = null;
      var xong = function(){ M.TR = null; M.CM = null; M.veLai(); };
      if(typeof xoaNhieuVaoRac==='function') xoaNhieuVaoRac(bo.map(function(k){ return k.id; }), xong); else { chuyenVaoRac(bo.map(function(k){ return k.id; }), 'Gộp bản trùng'); luu(); xong(); }
      bao('⧉ Đã gộp: giữ 1 bản, '+bo.length+' bản vào 🗑 Thùng rác.', 5); }); };
  M.tenHien = function(o){ var k = o.k || {}, t = String(o.ten || '').replace(/^cccd-\s*/i, '').replace(/\s*-\s*\d{9,12}$/, '').trim();   /* tên tạm "cccd-Tên - Số" → Tên */
    return t && !/^\d+$/.test(t) ? t : k.khoiPhuc ? '♻ Khôi phục · '+ngayVN(o.moc.slice(0, 10)) : '(chưa có tên)'; };
  M.ngayHien = function(o){ return o.moc ? ngayVN(o.moc.slice(0, 10)) : ''; };
  M.luuHien = function(o){ return o.thieu ? '' : '<span title="'+(o.len ? 'Đã lên Drive' : 'Mới trong máy, chưa lên Drive')+'">'+(o.len ? '☁' : '💻')+'</span>'; };
  M.nutDong = function(o){ return o.thieu ? GD.nut({chu:'📷 Quét', lenh:'scc.quetCho', du:{id:o.id}, tit:'Quét CCCD cho tổ trưởng này'})
    : GD.nut({chu:'✏', lenh:'scc.sua', du:{id:o.id}, tit:'Sửa / khai báo (họ tên, mã KH, số CCCD, vai trò, tổ, ấp)'}); };
  M.tich = function(o){ return o.thieu ? '' : '<input type="checkbox" data-lenh="scc.chon1" data-su="change" data-id="'+M.h(o.id)+'"'+(M.V.chon[o.id] ? ' checked' : '')+'>'; };
  /* ---- ▦ Bảng ---- */
  M.bangHTML = function(ds){
    var s = M.V.sap || {cot:'ngay', xuoi:false}, th = function(c, chu){ return '<th data-lenh="scc.sap" data-v="'+c+'" class="scc-th'+(s.cot===c ? ' dang' : '')+'">'+chu+(s.cot===c ? (s.xuoi ? ' ▲' : ' ▼') : '')+'</th>'; };
    var thuc = ds.filter(function(o){ return !o.thieu; }), het = thuc.length && thuc.every(function(o){ return M.V.chon[o.id]; });
    return '<table class="scc-bang scc-ds"><thead><tr><th class="scc-c">'+(thuc.length ? '<input type="checkbox" data-lenh="scc.chonHet" data-su="change" title="Chọn hết đang hiện"'+(het ? ' checked' : '')+'>' : '')+'</th>'+
      th('ten', 'Họ tên')+th('ma', 'Mã KH')+th('tt', 'Tổ trưởng')+th('ap', 'Ấp')+th('ngay', 'Ngày')+th('luu', 'Lưu')+'<th></th></tr></thead><tbody>'+
      ds.map(function(o){ return '<tr class="scc-r'+(o.thieu ? ' thieu' : '')+(o.id===M.V.id ? ' dang' : '')+'" data-lenh="scc.dong" data-id="'+M.h(o.id)+'">'+
        '<td class="scc-c">'+M.tich(o)+'</td><td title="'+M.h(o.so ? 'CCCD '+o.so : '')+'"><b>'+M.h(M.tenHien(o))+'</b> '+M.vaiGon(o)+'</td>'+
        '<td>'+(o.ma ? M.h(o.ma) : '<i class="scc-mo">chưa có</i>')+'</td><td title="'+M.h(o.maTo ? 'Tổ '+o.maTo : '')+'">'+M.h(o.tenTT || '')+'</td><td>'+M.h(o.ap || '')+'</td>'+
        '<td>'+(o.thieu ? '<i class="scc-mo">chưa có CCCD</i>' : M.h(M.ngayHien(o)))+'</td><td class="scc-luu">'+M.luuHien(o)+'</td><td class="scc-nut">'+M.nutDong(o)+'</td></tr>'; }).join('')+'</tbody></table>'; };
  /* ---- ☰ Danh sách: mỗi người 2 dòng, nhóm Ngày / Tuần / Tháng ---- */
  M.dsDongHTML = function(o){ return '<div class="scc-dr'+(o.thieu ? ' thieu' : '')+(o.id===M.V.id ? ' dang' : '')+'" data-lenh="scc.dong" data-id="'+M.h(o.id)+'">'+M.tich(o)+
    '<div class="scc-dr-g"><div><b>'+M.h(M.tenHien(o))+'</b> '+M.vaiGon(o)+(o.ma ? ' <span class="scc-mo">· '+M.h(o.ma)+'</span>' : '')+'</div>'+
    '<small>'+M.h([o.tenTT ? 'TT '+o.tenTT : '', o.ap].filter(Boolean).join(' · ') || 'chưa rõ tổ / ấp')+'</small></div>'+
    '<span class="scc-dr-p">'+(o.thieu ? '<i class="scc-mo">chưa có CCCD</i>' : M.h(M.ngayHien(o)))+' '+M.luuHien(o)+' '+M.nutDong(o)+'</span></div>'; };
  M.dsHTML2 = function(ds){
    if(M.loc==='thieu' || typeof khoaNhomScan!=='function') return ds.map(M.dsDongHTML).join('');
    var nh = [], theo = {};
    ds.slice().sort(function(a, b){ return b.moc.localeCompare(a.moc); }).forEach(function(o){ var g = khoaNhomScan(o.k, M.V.nhom); if(!theo[g.k]){ theo[g.k] = {nhan:g.nhan, ds:[]}; nh.push(g.k); } theo[g.k].ds.push(o); });
    return nh.map(function(g){ return '<div class="nhan-nhom">'+M.h(theo[g].nhan)+' · '+theo[g].ds.length+' người</div>'+theo[g].ds.map(M.dsDongHTML).join(''); }).join(''); };
  /* ---- 🌳 Cây: Xã › Ấp › Tổ — số người đã có CCCD, ✓ tổ trưởng đã có; bấm tổ → lọc tổ đó ---- */
  M.cayHTML = function(ds){
    var S = M.soRong(), X = {}, thuX = [];
    ds.forEach(function(o){ var xa = o.xa || 'Chưa rõ xã', ap = o.ap || 'Chưa rõ ấp', to = o.maTo || '';
      var x = X[xa] = X[xa] || (thuX.push(xa), {n:0, ap:{}, thuA:[]}); x.n++;
      var a = x.ap[ap] = x.ap[ap] || (x.thuA.push(ap), {n:0, to:{}, thuT:[]}); a.n++;
      var t = a.to[to] = a.to[to] || (a.thuT.push(to), {n:0, ten:o.tenTT || '', ma:to}); t.n++; });
    var so = function(a, b){ return a.localeCompare(b, 'vi', {numeric:true}); };
    return '<div class="scc-cay">'+thuX.sort(so).map(function(xa){ var x = X[xa];
      return '<details open><summary><b>'+M.h(xa)+'</b> <small>'+x.n+' người</small></summary>'+x.thuA.sort(so).map(function(ap){ var a = x.ap[ap];
        return '<div class="scc-cay-ap"><span class="scc-cay-n">'+M.h(ap)+' <small>'+a.n+'</small></span>'+a.thuT.map(function(to){ var t = a.to[to], tt = to && S.ttTo[to], co = tt && M.cua(tt.ma, tt.so);
          return '<button class="to-chip" data-lenh="scc.cayTo" data-v="'+M.h(to)+'" title="'+M.h(to ? 'Tổ '+to+(tt ? ' · tổ trưởng '+(co ? 'đã có CCCD' : 'chưa có CCCD') : '') : 'Chưa rõ tổ')+'">'+
            M.h(t.ten || (to ? 'Tổ '+to : 'Chưa rõ tổ'))+' <small>'+t.n+'</small>'+(tt ? (co ? ' <b class="scc-ok">✓</b>' : ' <b class="scc-thieu">○</b>') : '')+'</button>'; }).join('')+'</div>'; }).join('')+'</details>'; }).join('')+
      (thuX.length ? '' : '<div class="rong">Không có ai khớp bộ lọc.</div>')+'<div class="sx-hd">✓ tổ trưởng đã có CCCD · ○ tổ trưởng chưa có — bấm tổ để lọc danh sách theo tổ.</div></div>'; };
  /* ---- ▣ Khung xem bên phải ---- */
  M.rongKX = function(){ return M.V.kx && window.innerWidth>=1100; };
  M.oDang = function(){ var R = M.R; if(!R) return null; return R.ds.filter(function(o){ return o.id===M.V.id; })[0] || null; };
  M.kxHTML = function(){ var o = M.oDang();
    if(!o) return '<div class="scc-kx-trong">Bấm 1 dòng để xem ảnh CCCD.<br><small>Phím ↑ ↓ để chuyển người.</small></div>';
    var t = o.t, k = o.k || {}, dong = function(n, v){ return v ? '<div class="scc-kx-d"><span>'+n+'</span><b>'+v+'</b></div>' : ''; };
    return (o.thieu ? '<div class="scc-kx-trong">Tổ trưởng này chưa có bản CCCD.</div>' :
        '<div class="scc-kx-anh"><figure><img id="scc-kx-t" alt="" data-lenh="scc.xem" data-id="'+M.h(o.id)+'" title="Bấm xem lớn"><figcaption>Mặt trước</figcaption></figure>'+
        '<figure><img id="scc-kx-s" alt="" data-lenh="scc.xem" data-id="'+M.h(o.id)+'" title="Bấm xem lớn"><figcaption>Mặt sau</figcaption></figure></div>')+
      '<div class="scc-kx-ten">'+M.h(M.tenHien(o))+' '+M.vaiGon(o)+'</div>'+
      dong('Mã KH', M.h(o.ma || 'chưa có'))+dong('Số CCCD', M.h(o.so || ''))+dong('Tổ', M.h([o.maTo, o.tenTT].filter(Boolean).join(' · ')))+
      dong('Ấp · Xã', M.h([o.ap, o.xa].filter(Boolean).join(' · ')))+dong('Hội', t ? M.h(M.hoiTen(t.dv)) : '')+dong('Điểm GD', t ? M.h(t.tenDiemDu || t.tenDiem || '') : '')+
      dong('Nhận TT theo', M.h(o.ttTheo || ''))+dong('Vay', o.coKH ? (o.coVay ? 'đang có món vay (Mẫu 31)' : 'không còn dư nợ (Mẫu 31)') : '')+
      (o.thieu ? '' : dong('Quét', M.h(M.ngayHien(o)))+dong('Lưu', o.len ? '☁ đã lên Drive' : '💻 mới trong máy'))+(k.ghi ? dong('Ghi chú', M.h(k.ghi)) : '')+
      (o.khai.length ? '<div class="scc-bao">⚠ '+M.h(o.khai.join(' · '))+'</div>' : '')+
      '<div class="scc-kx-nut">'+(o.thieu ? GD.nut({chu:'📷 Quét CCCD', lenh:'scc.quetCho', du:{id:o.id}, chinh:1}) :
        GD.nut({chu:'✏ Sửa / khai báo', lenh:'scc.sua', du:{id:o.id}, chinh:!!o.khai.length})+GD.nut({chu:'🔄 Thay bản mới', lenh:'scc.thay', du:{id:o.id}, tit:'Quét lại CCCD người này — lưu xong bản cũ vào Thùng rác'})+
        (typeof xkMo==='function' ? GD.nut({chu:'💾 Xuất file', lenh:'scc.xuat', du:{id:o.id}, tit:'Xuất JPG nhẹ tên chuẩn: CCCD 2 mặt · Ảnh khách (mặt trước CCCD) · Chữ ký'}) : '')+
        (k.driveId ? GD.nut({chu:'☁ Mở trên Drive', lenh:'scc.drive', du:{id:o.id}}) : '')+GD.nut({chu:'🗑 Xóa', lenh:'scc.xoa1', du:{id:o.id}, tit:'Vào Thùng rác (khôi phục được)'}))+'</div>'; };
  M.napKX = function(){ var e = document.getElementById('scc-kx'); if(!e) return; e.innerHTML = M.kxHTML(); var o = M.oDang(); if(!o || o.thieu) return;
    [['t', 'truoc'], ['s', 'sau']].forEach(function(x){ M.anhK(o.k, x[1]).then(function(b){ var im = document.getElementById('scc-kx-'+x[0]); if(!im || M.V.id!==o.id) return; if(b) anhTam(im, b); else im.parentNode.classList.add('scc-trong'); }); }); };
  M.chonDong = function(id, cuon){ M.V.id = id;
    Array.prototype.forEach.call(document.querySelectorAll('#scc-ds-o [data-id]'), function(r){ if(r.classList.contains('scc-r') || r.classList.contains('scc-dr')) r.classList.toggle('dang', r.getAttribute('data-id')===id); });
    if(M.rongKX()) M.napKX(); else { var o = M.oDang(); if(o && !o.thieu) M.xem(id); }
    if(cuon){ var r = document.querySelector('#scc-ds-o [data-id="'+id+'"]'); if(r && r.scrollIntoView) r.scrollIntoView({block:'nearest'}); } };
  /* ---- thanh nút + dòng chip + thanh chọn ---- */
  M.thanhHTML = function(R){ var so = M.soPV(), kx = function(v, ic, chu){ return '<button class="'+(M.V.xem===v ? 'bat' : '')+'" data-lenh="scc.kieu" data-v="'+v+'" title="'+chu+'">'+ic+' <span class="tl-chu">'+chu+'</span></button>'; };
    return '<div class="dau-tab tl-thanh scc-thanh">'+
      '<button class="nut-them" data-lenh="scc.quet" title="Quét CCCD: chọn nhiều ảnh có sẵn hoặc webcam / máy quét"><span class="cong">+</span> Quét bản mới</button>'+
      '<button class="nut-bot" data-lenh="scc.xoa" title="Xóa các bản đã tích (vào Thùng rác)">🗑 Xóa</button>'+
      '<button class="phu nut-chep" data-lenh="scc.chep" title="Chép file CCCD các bản đã tích (Ctrl+V vào thư mục / Zalo — cần cầu nối máy tính)">📋 Chép</button>'+
      '<button class="phu nut-in" data-lenh="scc.inGhep" title="In các bản đã tích — 4 người / trang A4 (chưa tích: in người đang xem ở khung xem)">🖨 In</button>'+   /* 3.678 (anh 22/12 "cho hiện nút in ra luôn") */
      '<button class="phu tl-loc'+(so ? ' co' : '')+(M.V.locMo ? ' bat' : '')+'" data-lenh="scc.locMo" title="Lọc địa bàn: Xã › Điểm GD › Hội › Ấp › Tổ">⚲ Lọc'+(so ? ' ('+so+')' : '')+' ▾</button>'+
      '<button class="phu tl-sap" data-lenh="scc.ngay" title="Nhóm danh sách theo ngày / tuần / tháng">⇅ '+({ngay:'Ngày', tuan:'Tuần', thang:'Tháng'}[M.V.nhom] || 'Ngày')+' ▾</button>'+
      '<span class="tl-kx">'+kx('ds', '☰', 'Danh sách')+kx('cay', '🌳', 'Cây địa bàn')+kx('bang', '▦', 'Bảng')+'</span>'+
      '<button class="phu tl-pv'+(M.V.kx ? ' bat' : '')+'" data-lenh="scc.kx" title="'+(M.V.kx ? 'Tắt' : 'Bật')+' khung xem bên phải">▣ <span class="tl-chu">Khung xem</span></button>'+
      '<span class="dau-phai"><span class="scc-dem">'+R.dem.tat+' bản'+(R.nTT ? ' · <span title="Tổ trưởng (Danh sách tổ mới nhất) đã có CCCD">TT '+R.coTT+'/'+R.nTT+'</span>' : '')+'</span>'+
        '<button class="phu tl-them" data-lenh="scc.them" title="Việc khác">⋯</button><button class="phu nut-hd" data-lenh="scc.hd" title="Hướng dẫn">❓</button></span></div>'; };
  M.chipHTML = function(R){ var d = R.dem, c = function(v, chu, n, lop, tit){ return '<span class="scc-chip '+(lop || '')+'">'+GD.chip(chu+' ('+n+')', M.loc===v, 'scc.loc', {v:v}, tit)+'</span>'; };
    var K = M.K();
    return '<div class="scc-loc">'+c('tat', 'Tất cả', d.tat)+c('tt', 'Tổ trưởng', d.tt)+c('vay', 'Hộ vay', d.vay)+c('cxd', 'Chưa xác định', d.cxd)+
      (R.nTT ? c('thieu', 'TT còn thiếu CCCD', d.thieu, 'cam', 'Tổ trưởng trong Danh sách tổ mới nhất chưa có bản CCCD') : '')+c('khai', '⚠ Cần khai', d.khai, 'vang', 'Bản app chưa gán đủ — bấm ✏ để khai')+(d.trung || M.loc==='trung' ? c('trung', '⧉ Trùng', d.trung, 'cam', 'Cùng 1 người có từ 2 bản (cùng mã KH / số CCCD) — bấm ⧉ ở dòng để gộp, giữ bản đẹp') : '')+
      GD.o({loai:'tim', gt:M.tim, ph:'Tìm tên, mã KH, CCCD, tổ trưởng, ấp…', lenh:'scc.tim', su:'input', id:'scc-tim'})+
      (M.coPV() && typeof pvChu==='function' ? '<span class="nh nh-lam scc-pv">📍 '+M.h(pvChu(M.PV, K))+' '+GD.nut({chu:'✕', lenh:'scc.boPV', tit:'Bỏ lọc địa bàn'})+'</span>' : '')+'</div>'; };
  M.chonDs = function(){ return Object.keys(M.V.chon).map(function(id){ return (D.scan || []).filter(function(k){ return k.id===id; })[0]; }).filter(Boolean); };
  M.thanhChonHTML = function(){ var n = M.chonDs().length; if(!n) return '';
    return '<div class="thanh-chon scc-chon"><span>Đã chọn <b>'+n+'</b> bản</span>'+
      GD.nut({chu:'🖨 In ghép ('+Math.ceil(n/4)+' trang A4)', lenh:'scc.inGhep', tit:'In 4 người / trang A4'})+GD.nut({chu:'✏ Khai chung tổ', lenh:'scc.khaiChung', tit:'Gán cùng tổ / ấp cho các bản đã chọn'})+
      GD.nut({chu:'📋 Chép', lenh:'scc.chep'})+GD.nut({chu:'🗑 Xóa', lenh:'scc.xoa'})+GD.nut({chu:'Bỏ chọn', lenh:'scc.boChon'})+'</div>'; };
  M.thanHTML = function(R){ var MAX = 400, ds = R.ds.slice(0, MAX), rong = M.rongKX() && M.V.xem!=='cay';
    var than = !R.ds.length ? '<div class="rong">'+(M.loc==='thieu' ? 'Tổ trưởng nào cũng đã có CCCD'+(M.coPV() ? ' (trong địa bàn đang lọc)' : '')+'.' : 'Chưa có bản CCCD nào'+(M.loc!=='tat' || M.tim || M.coPV() ? ' khớp bộ lọc' : '')+'.')+'</div>' :
      M.V.xem==='cay' ? M.cayHTML(R.ds) : M.V.xem==='ds' ? M.dsHTML2(ds) : M.bangHTML(ds);
    return M.chipHTML(R)+M.thanhChonHTML()+'<div class="scc-chia'+(rong ? ' co-kx' : '')+'"><div id="scc-ds-o">'+than+
      (R.ds.length>MAX && M.V.xem!=='cay' ? '<div class="sx-hd">Hiện '+MAX+'/'+R.ds.length+' — gõ ô tìm hoặc lọc địa bàn để thu hẹp.</div>' : '')+'</div>'+(rong ? '<aside id="scc-kx" class="scc-kx"></aside>' : '')+'</div>'; };
  /* vẽ phần phụ thuộc bộ lọc (giữ khối LỌC ĐỊA BÀN đang mở) */
  M.veDs = function(){ var th = document.getElementById('scc-than'), tn = document.getElementById('scc-thanh'); if(!th) return;
    var go = document.activeElement && document.activeElement.id==='scc-tim', vt = go ? document.activeElement.selectionStart : 0;
    var R = M.R = M.tinh();
    if(M.V.id && !R.ds.some(function(o){ return o.id===M.V.id; })) M.V.id = '';
    if(!M.V.id && R.ds.length && M.rongKX() && M.V.xem!=='cay') M.V.id = R.ds[0].id;
    if(tn) tn.innerHTML = M.thanhHTML(R); th.innerHTML = M.thanHTML(R); M.napKX();
    if(go){ var o = document.getElementById('scc-tim'); if(o){ o.focus(); try{ o.setSelectionRange(vt, vt); }catch(e){} } } };
  M.baoHTML = function(){ var bao1 = [];
    if(M.canhBao) bao1.push('<div class="scc-bao do">⚠ Danh sách CCCD trong máy ít hơn lần trước <b>'+(M.canhBao.cu-M.canhBao.nay)+'</b> bản ('+M.canhBao.cu+' → '+M.canhBao.nay+'). Bấm ⋯ › <b>☁ Dựng lại từ Drive</b> để lấy lại. '+GD.nut({chu:'Đã kiểm — bỏ báo', lenh:'scc.daKiem'})+'</div>');
    if(M.NK.length && Date.now()-new Date(M.NK[0].luc).getTime()<7*864e5) bao1.push('<div class="scc-bao">🛡 '+M.h(ngayVN(M.NK[0].luc.slice(0, 10)))+': đã giữ lại '+M.NK[0].n+' bản scan mà máy khác gửi lệnh xóa không qua Thùng rác.</div>');
    if(!M.soDs()) bao1.push('<div class="scc-bao">Chưa nạp Danh sách tổ — chưa nhận ra tổ trưởng (Nạp &amp; KT).</div>');
    if(KHO.coDanhBa && !KHO.coDanhBa()) bao1.push('<div class="scc-bao">Chưa nạp Mẫu 31 — chưa tra được hộ vay (Nạp &amp; KT).</div>');
    else if(!M.coDauNam()) bao1.push('<div class="scc-bao">Chưa có Mẫu 31 kỳ 31/12/'+(new Date().getFullYear()-1)+' trên máy — người tất toán trong năm có thể không tra ra; vẫn tra theo các kỳ đã nạp.</div>');
    return bao1.join(''); };
  M.quetHTML = function(){ if(!M.HANG.length && !M.dang) return '';
    var hang = M.HANG.length ? '<table class="scc-bang scc-hang"><thead><tr><th></th><th>Mặt trước</th><th>Mặt sau</th><th>Số CCCD · Họ tên</th><th>Kết quả</th><th>Bản cũ</th><th></th></tr></thead><tbody>'+M.HANG.map(M.dongHTML).join('')+'</tbody></table>' : '';
    return '<div class="scc-quet">'+(M.HANG.length ? '<div class="scc-quet-dau"><b>Vừa quét '+M.HANG.length+' người</b> — kiểm số CCCD, kết quả tra, chọn giữ bản cũ / dùng bản mới'+
      GD.hang([GD.nut({chu:M.chuLuu(), lenh:'scc.luu', chinh:1}), GD.nut({chu:'Bỏ hết', lenh:'scc.boHet'})])+'</div>' : '')+
      (M.dang ? '<div class="scc-dang" id="scc-dang">'+M.h(M.dang)+'</div>' : '')+hang+'</div>'; };
  M.veTab = function(e){ M.css();
    if(!M.SO) M.napSo().then(function(){ M.veLai(); });
    e.innerHTML = '<div class="scc-trang">'+M.baoHTML()+'<div id="scc-thanh"></div>'+M.quetHTML()+'<div id="scc-cay" class="pv-cay scc-pv-o"'+(M.V.locMo ? '' : ' hidden')+'></div><div id="scc-than"></div></div>';
    if(M.V.locMo && typeof pvVeCay==='function') pvVeCay('scc');
    M.veDs(); M.HANG.forEach(M.napCu);
    if(!e.__scc){ e.__scc = 1; e.addEventListener('keydown', function(ev){ var t = ev.target; if(ev.key!=='Enter' || !t || !t.classList || !(t.classList.contains('scc-so') || t.classList.contains('scc-ten'))) return;
      ev.preventDefault(); var d = M.dong(t.getAttribute('data-id')); if(d){ M.traDong(d); M.capNhat(d); }
      var tiep = M.HANG.filter(function(x){ return !x.tra || x.tra.khong || x.tra.ds; }).filter(function(x){ return x!==d; })[0], o = tiep && document.querySelector('.scc-so[data-id="'+tiep.id+'"]'); if(o) o.focus(); }); } };
  /* ↑ ↓ chuyển người (không gõ trong ô, không mở hộp) */
  document.addEventListener('keydown', function(ev){   /* 3.676: Ctrl+Enter trong hộp ✏ Sửa = 💾 Lưu */
    if(ev.key==='Enter' && (ev.ctrlKey || ev.metaKey) && M.S && document.querySelector('#hop.hien .scc-sua')){ ev.preventDefault(); M.luuSua(); } });
  document.addEventListener('keydown', function(ev){
    if((ev.key!=='ArrowDown' && ev.key!=='ArrowUp') || !M.dangTab() || !M.R || M.V.xem==='cay') return;
    var t = ev.target; if(t && /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)) return;
    var h = document.getElementById('hop'); if(h && h.classList.contains('hien')) return;
    var ds = M.R.ds, i = ds.map(function(o){ return o.id; }).indexOf(M.V.id), j = ev.key==='ArrowDown' ? i+1 : i-1;
    if(j<0 || j>=ds.length) return; ev.preventDefault(); M.chonDong(ds[j].id, true); });
  /* ---- ✏ Sửa / khai báo (1 bản) · Khai chung tổ (nhiều bản) — ô anh khai được giữ (k.tay) ---- */
  M.S = null;
  /* ---- ✏ Sửa / khai báo — 3.676 (anh 22/12 "làm như vậy và cải tiến thêm" theo hộp Sửa bản quét CCCD cũ): trái ô nhập, phải ảnh 2 mặt thẻ
     ① khung "App đọc từ thẻ" (QR / mã máy đọc — k.cccdDoc) + 🪪 Đọc lại · ② Họ tên · Số CCCD · Mã KH điền tay · ③ 🔎 Tra Mẫu 31 các kỳ (danh bạ gộp, ghi kỳ)
     · 👑 Tra DS tổ trưởng các kỳ → bảng kết quả, anh bấm Chọn mới điền · ④ địa bàn Xã › Điểm GD › Ấp › tổ (nút) theo kỳ đang dùng + tìm nhanh + gõ tay
     · ⑤ thay mặt thẻ 📷 / 🖼. Nhiều bản (Khai chung tổ) → chỉ phần tổ / ấp. ---- */
  M.oSua = function(id){ var e = document.getElementById(id); return e ? String(e.value || '').trim() : ''; };
  M.sua = function(ids, giu){ ids = [].concat(ids || []); var ds = ids.map(function(id){ return (D.scan || []).filter(function(k){ return k.id===id; })[0]; }).filter(Boolean); if(!ds.length) return;
    var mot = ds.length===1, k = ds[0], o = M.thongTin(k), tay = k.tay || {}, N = (giu && giu.nhap) || null;
    M.S = giu || {ids:ds.map(function(x){ return x.id; }), maTo:mot && tay.to ? k.maTo || '' : '', doiTo:false, kq:null};
    var X = M.S, gt = function(id, v){ return N && N[id]!==undefined ? N[id] : v; };
    if(!X.db){ var t0 = X.maTo ? M.T()[X.maTo] : (mot && o.maTo ? M.T()[o.maTo] : null); X.db = t0 ? M.dbTo(t0) : (mot ? M.dbAp(o.xa, o.ap) : null) || {xa:'', diem:'', hoi:'', ap:'', to:''}; X.toGoc = X.db.to; X.apGoc = X.db.ap; }
    var kv = function(nhan, noi, lop){ return '<label class="scc-s-o'+(lop ? ' '+lop : '')+'"><span>'+nhan+'</span>'+noi+'</label>'; };
    var trai = (mot ? '<div id="scc-s-doc" class="scc-s-doc"></div>'+
        '<div class="scc-s-luoi">'+kv('Họ tên', '<input id="scc-s-ten" class="gd-o" autocomplete="off" value="'+M.h(gt('scc-s-ten', /^\(chưa có tên\)$|^♻/.test(M.tenHien(o)) ? '' : M.tenHien(o)))+'" data-lenh="scc.sTen" data-su="input">', 'dai')+
        kv('Số CCCD', '<input id="scc-s-so" class="gd-o" inputmode="numeric" placeholder="12 số" autocomplete="off" value="'+M.h(gt('scc-s-so', o.so || ''))+'" data-lenh="scc.sTra" data-su="input">')+
        kv('Mã KH', '<input id="scc-s-ma" class="gd-o" inputmode="numeric" placeholder="10 số" autocomplete="off" value="'+M.h(gt('scc-s-ma', k.maKH || ''))+'" data-lenh="scc.sTra" data-su="input">')+'</div>'+
        '<div class="scc-s-tra">'+GD.nut({chu:'🔎 Tra Mẫu 31 (các kỳ)', lenh:'scc.sTraM31', tit:'Tra danh bạ Mẫu 31 các kỳ đã nạp theo số CCCD / mã KH / họ tên đang gõ'})+
          GD.nut({chu:'👑 Tra DS tổ trưởng (các kỳ)', lenh:'scc.sTraTT', tit:'Tra mọi File Danh sách tổ đã nạp (tổ trưởng hiện tại + cũ)'})+'<small id="scc-s-goi"></small></div>'+
        '<div id="scc-s-kq" class="scc-s-kq"></div>'+
        kv('Vai trò', '<select id="scc-s-vai" class="gd-o">'+[['', 'Tự nhận theo số liệu'+(o.vai && !tay.vai ? ' ('+(M.VAI[o.vai] || [''])[0]+')' : '')], ['tt', 'Tổ trưởng'], ['vay', 'Hộ vay'], ['khac', 'Khác']].map(function(x){
          return '<option value="'+x[0]+'"'+(gt('scc-s-vai', tay.vai ? k.vaiTay : '')===x[0] ? ' selected' : '')+'>'+M.h(x[1])+'</option>'; }).join('')+'</select>', 'vai') : '')+
      '<div class="nhan-nhom">Tổ / ấp</div><div id="scc-s-to" class="scc-s-kq"></div><div id="scc-s-gyy" class="scc-s-gyy"></div><div id="sccs-cay" class="scc-s-cay"></div><div id="scc-s-db" hidden></div>'+
      '<input id="scc-s-tim" class="gd-o" placeholder="🔎 Tìm nhanh tổ: tên tổ trưởng, mã tổ, ấp, xã…" data-lenh="scc.sTim" data-su="input" autocomplete="off"><div id="scc-s-gy" class="scc-ung"></div>'+
      '<details class="scc-s-tay"'+(mot && tay.to && !k.maTo ? ' open' : '')+'><summary>Tổ ngoài Danh sách tổ — gõ tay</summary><div class="scc-s-luoi">'+
        kv('Xã', '<input id="scc-s-xa" class="gd-o" value="'+M.h(gt('scc-s-xa', mot && tay.to && !k.maTo ? k.xa || '' : ''))+'">')+kv('Ấp', '<input id="scc-s-ap" class="gd-o" value="'+M.h(gt('scc-s-ap', mot && tay.to && !k.maTo ? k.ap || '' : ''))+'">')+
        kv('Tổ trưởng', '<input id="scc-s-tt" class="gd-o" value="'+M.h(gt('scc-s-tt', mot && tay.to && !k.maTo ? k.toTen || '' : ''))+'">')+'</div></details>'+
      (mot ? kv('Ghi chú', '<input id="scc-s-ghi" class="gd-o" value="'+M.h(gt('scc-s-ghi', k.ghi || ''))+'">', 'dai') : '');
    var phai = mot ? '<div class="scc-s-phai"><div class="scc-s-ptit">🪪 Bản quét · 2 mặt thẻ <small>(bấm ảnh để phóng to)</small></div>'+
      [['t', 'truoc', 'Mặt trước'], ['s', 'sau', 'Mặt sau']].map(function(x){ return '<figure class="scc-s-anh"><figcaption><span>'+x[2]+(k[x[1]==='sau' ? 'matSau' : 'matTruoc'] ? '' : ' — chưa có')+'</span>'+
        GD.nut({chu:'📷 Chụp', lenh:'scc.sThay', du:{mat:x[1], v:'cam'}, tit:'Chụp lại '+x[2].toLowerCase()+' (webcam / camera)'})+GD.nut({chu:'🖼 Ảnh', lenh:'scc.sThay', du:{mat:x[1], v:'anh'}, tit:'Chọn ảnh có sẵn (chọn 2 ảnh: app tự nhận mặt trước / sau)'})+'</figcaption>'+
        '<img id="scc-s-'+x[0]+'" alt="" data-lenh="scc.sPhong" title="Bấm phóng to / thu nhỏ"></figure>'; }).join('')+'</div>' : '';
    moHop('<div class="scc-sua'+(mot ? ' scc-sua-mot' : '')+'"><div class="hop-tit">✏ '+(mot ? 'Sửa bản quét CCCD — '+M.h(M.tenHien(o)) : 'Khai chung tổ cho '+ds.length+' bản')+'</div>'+
      '<div class="hop-phu">Ô anh sửa được <b>giữ</b> — nạp Mẫu 31 / Danh sách tổ mới không ghi đè; số liệu khác sẽ báo ⚠.'+(mot && k.driveId ? ' Đổi họ tên / mã KH → tên file trên Drive tự đổi ở lần đồng bộ.' : '')+'</div>'+
      '<div class="scc-s-chia"><div class="scc-s-trai">'+trai+'</div>'+phai+'</div>'+
      '<div class="sx-chan scc-s-chan">'+(mot ? GD.nut({chu:'🗑 Xóa', lenh:'scc.sXoa', tit:'Xóa bản này — vào Thùng rác'}) : '')+'<span class="scc-s-gian"></span>'+
        GD.nut({chu:'Đóng (Esc)', lenh:'scc.dongDung'})+GD.nut({chu:'💾 Lưu <small>Ctrl+Enter</small>', lenh:'scc.luuSua', chinh:1})+'</div></div>', true);
    var h = document.getElementById('hop-in'); if(h && mot){ h.style.width = 'min(1200px, 97vw)'; h.style.maxWidth = '97vw'; }
    M.veToSua(); M.veDB();
    if(!mot) return;
    M.veDoc(k); M.anhSua(k);
    if(X.kq) M.veKQ(); else M.sTuTra(); };
  M.kSua = function(){ var X = M.S; return X && X.ids.length===1 ? (D.scan || []).filter(function(x){ return x.id===X.ids[0]; })[0] || null : null; };
  M.anhSua = function(k){ [['t', 'truoc'], ['s', 'sau']].forEach(function(x){ var im = document.getElementById('scc-s-'+x[0]); if(!im) return;
    if(!k[x[1]==='sau' ? 'matSau' : 'matTruoc'] && !(k.anhDrive && k.anhDrive[x[1]]) && !k.driveId){ im.parentNode.classList.add('scc-trong'); return; }
    M.anhK(k, x[1]).then(function(b){ var i2 = document.getElementById('scc-s-'+x[0]); if(!i2) return; if(b) anhTam(i2, b); else i2.parentNode.classList.add('scc-trong'); }); }); };
  /* ① app đọc từ thẻ */
  M.veDoc = function(k, dang){ var e = document.getElementById('scc-s-doc'); if(!e) return; var d = k.cccdDoc && k.cccdDoc.cccd ? k.cccdDoc : (k.raDoc && k.raDoc.cccd ? k.raDoc : null);
    var dong = function(n, v){ return v ? '<span><small>'+n+'</small> <b>'+M.h(v)+'</b></span>' : ''; }, so = M.so(M.oSua('scc-s-so'));
    e.innerHTML = '<div class="scc-s-dtit">🪪 App đọc từ thẻ'+(d && d.nguon ? ' <small>('+M.h(d.nguon==='QR' ? 'mã QR' : d.nguon)+')</small>' : '')+'</div>'+
      (dang ? '<div><small>Đang đọc ảnh thẻ…</small></div>' : d ? '<div class="scc-s-dds">'+dong('Số', d.cccd)+dong('Họ tên', d.ten)+dong('Ngày sinh', d.ns)+dong('Giới tính', d.gt)+dong('CMND cũ', d.cmnd)+dong('Thường trú', d.dc)+'</div>'+
        (so && d.cccd!==so ? '<div class="vang">⚠ Số đọc trên thẻ khác ô Số CCCD bên dưới — nhìn ảnh để chọn đúng.</div>' : '')
        : '<div class="vang">Chưa đọc được số trên thẻ — nhìn ảnh rồi gõ tay bên dưới, hoặc bấm 🪪 Đọc lại.</div>')+
      '<div class="scc-s-dnut">'+(d ? GD.nut({chu:'↓ Dùng số'+(d.ten ? ' + tên' : '')+' này', lenh:'scc.sDung', tit:'Điền vào ô Số CCCD'+(d.ten ? ' / Họ tên (ô tên đang trống hoặc khác)' : '')+' rồi tra'}) : '')+
        GD.nut({chu:'🪪 Đọc lại', lenh:'scc.sDoc', tit:'Đọc lại số CCCD trên ảnh 2 mặt (mã QR / 3 dòng mã máy đọc)'})+'</div>'; };
  M.sDoc = function(){ var k = M.kSua(); if(!k || typeof docCCCD!=='function') return; M.veDoc(k, true);
    Promise.all([M.anhK(k, 'truoc'), M.anhK(k, 'sau')]).then(function(b){ return b[0] || b[1] ? docCCCD(b[0], b[1]) : null; })
      .then(function(r){ if(r && r.cccd){ k.cccdDoc = typeof sxGhiDoc==='function' ? sxGhiDoc(r) : r; if(r.cmnd) k.cmnd = r.cmnd; luu(); } if(M.kSua()===k) M.veDoc(k); if(!(r && r.cccd)) bao('Chưa đọc được số trên ảnh thẻ — gõ tay giúp.', 4); },
        function(e){ if(M.kSua()===k) M.veDoc(k); baoLoi(e && e.message || 'Chưa đọc được'); }); };
  M.sDung = function(){ var k = M.kSua(); if(!k) return; var d = k.cccdDoc && k.cccdDoc.cccd ? k.cccdDoc : (k.raDoc || {}); if(!d.cccd) return;
    var s = document.getElementById('scc-s-so'), t = document.getElementById('scc-s-ten'); if(s) s.value = d.cccd;
    if(t && d.ten){ var ten = M.ten(String(d.ten).toLowerCase()); if(!t.value.trim() || sxChuan(t.value)!==sxChuan(ten)) t.value = ten; }
    M.veDoc(k); M.sTuTra(); };
  /* ②③ tra các kỳ */
  M.sTuTra = function(){ var so = M.so(M.oSua('scc-s-so')), ma = M.so(M.oSua('scc-s-ma'));
    if(so.length===12 || so.length===9 || ma.length===10) return M.traHai();
    var g = document.getElementById('scc-s-kq'); if(g && !(M.S && M.S.kq)) g.innerHTML = '<small>Gõ số CCCD (12 số), mã KH (10 số) hoặc họ tên rồi bấm 🔎 Tra — app tra Mẫu 31 và Danh sách tổ trưởng các kỳ, anh chọn đúng người.</small>'; };
  M.traHai = function(){ var a = M.traM31(); return M.traTT().then(function(b){ if(!M.S) return; M.S.kq = M.gopKQ(a, b); M.S.kqLuc = Date.now(); M.veKQ(); }); };
  /* 3.682 (anh 22/12 "vừa vay, vừa tt cũ chỉ cần hiện 1 dòng"): dòng Danh sách tổ trưởng cùng mã KH hoặc cùng số CCCD với 1 dòng Mẫu 31 → gộp vào dòng Mẫu 31 (r.tt) */
  M.gopKQ = function(a, b){ var con = [];
    b.forEach(function(t){ var r = a.filter(function(x){ return !x.tt && (t.ma && x.ma===t.ma || t.so && x.so===t.so); })[0];
      if(!r) return con.push(t); r.tt = t; if(!r.so && t.so) r.so = t.so; });
    return a.concat(con); };
  M.khop = function(){ var ten = sxChuan(M.oSua('scc-s-ten')).replace(/^cccd /, ''), so = M.so(M.oSua('scc-s-so')), ma = M.so(M.oSua('scc-s-ma'));
    if(ma.length!==10){ if(so.length===10 && !ma){ ma = so; so = ''; } else ma = ''; } if(!(so.length===12 || so.length===9)) so = '';
    var tu = ten.split(' ').filter(function(w){ return w; }); return {so:so, ma:ma, tu:tu.length>=2 ? tu : []}; };
  M.traM31 = function(){ var q = M.khop(), KH = KHO.dsKhach(), ra = [], co = {};
    var them = function(m, theo){ var c = KH[m]; if(!c || co[m]) return; co[m] = 1; ra.push({nguon:'m31', ma:m, so:M.so(c.cccd), ten:M.ten(c.ten || ''), ns:c.ns || '', maTo:String(c.to || ''), toTen:M.ten(c.toTen || ''), ap:c.tenThon || '', xa:c.tenXa || '', ky:c.ky ? [c.ky] : [], vay:c.mon>0, theo:theo}); };
    if(q.ma) them(q.ma, 'mã KH');
    if(q.so){ var m1 = KHO.timCCCD ? KHO.timCCCD(q.so) : ''; if(m1) them(m1, 'số CCCD'); Object.keys(KH).forEach(function(m){ if(M.so(KH[m].cmnd)===q.so) them(m, 'CMND'); }); }
    if(q.tu.length){ var n = 0; Object.keys(KH).some(function(m){ var c = ' '+sxChuan(KH[m].ten || '')+' '; if(q.tu.every(function(w){ return c.indexOf(' '+w+' ')>=0; })){ them(m, 'họ tên'); n++; } return n>=15; }); }
    return ra; };
  M.traTT = function(){ var q = M.khop(); if(!(q.so || q.ma || q.tu.length) || typeof dsTTDs!=='function') return Promise.resolve([]);
    return dsTTDs().catch(function(){ return []; }).then(function(B){ var theo = {}, thu = [];
      (B || []).forEach(function(b, i){ (b.rows || []).forEach(function(r){ var kh = String(r.ttKH || '').trim(), so = M.so(r.cccd), ten = M.ten(r.toTen || ''), lyDo = '';
        if(q.ma && kh===q.ma) lyDo = 'mã KH'; else if(q.so && so===q.so) lyDo = 'số CCCD';
        else if(q.tu.length){ var c = ' '+sxChuan(ten)+' '; if(q.tu.every(function(w){ return c.indexOf(' '+w+' ')>=0; })) lyDo = 'họ tên'; }
        if(!lyDo) return; var khoa = kh || so || sxChuan(ten)+'|'+r.to;
        var x = theo[khoa]; if(!x){ x = theo[khoa] = {nguon:'tt', ma:kh, so:so, ten:ten, maTo:String(r.to || ''), toTen:ten, ap:r.tenThon || '', xa:r.tenXa || '', ky:[], moi:i===0, theo:lyDo}; thu.push(khoa); }
        if(x.ky.indexOf(b.ky)<0) x.ky.push(b.ky); if(!x.so && so) x.so = so; if(!x.ma && kh) x.ma = kh; }); });
      return thu.slice(0, 15).map(function(k2){ return theo[k2]; }); }); };
  M.kyChu = function(ky){ return typeof slKyChu==='function' ? slKyChu(ky) : ky; };
  M.veKQ = function(){ var e = document.getElementById('scc-s-kq'), X = M.S; if(!e || !X) return; var ds = X.kq || [], q = M.khop();
    if(!ds.length){ e.innerHTML = '<span class="vang">Không thấy trong Mẫu 31 / Danh sách tổ trưởng các kỳ đã nạp'+(q.so || q.ma || q.tu.length ? '' : ' (chưa gõ gì để tra)')+'</span> — cứ lưu, khai tổ bên dưới.'; return; }
    var dam = function(v, dk){ return dk ? '<b>'+M.h(v)+'</b>' : M.h(v); };
    e.innerHTML = '<table class="scc-bang scc-s-bkq"><thead><tr><th>Nguồn</th><th>Họ tên</th><th>Mã KH</th><th>CCCD</th><th>Tổ · Ấp · Xã</th><th>Kỳ</th><th></th></tr></thead><tbody>'+ds.map(function(r, i){
      var chon = X.chon===i;
      var nhTT = function(t){ return '<span class="scc-b scc-b-'+(t.moi ? 'tt' : 'xam')+'">'+(t.moi ? 'TT' : 'TT cũ')+'</span>'; }, ky = r.ky.map(M.kyChu).concat(r.tt ? r.tt.ky.map(function(x){ return 'TT '+M.kyChu(x); }) : []);
      return '<tr class="'+(chon ? 'dang' : '')+'"><td>'+(r.nguon==='tt' ? nhTT(r) : '<span class="scc-b scc-b-xam">M31</span>'+(r.vay ? ' <span class="scc-b scc-b-vay">• vay</span>' : '')+(r.tt ? ' '+nhTT(r.tt) : ''))+'</td>'+
        '<td>'+dam(r.ten, r.theo==='họ tên')+(r.ns ? '<br><small>'+M.h(r.ns)+'</small>' : '')+'</td><td>'+(r.ma ? dam(r.ma, r.theo==='mã KH') : '<i class="scc-mo">—</i>')+'</td><td>'+(r.so ? dam(r.so, /CCCD|CMND/.test(r.theo)) : '<i class="scc-mo">—</i>')+'</td>'+
        '<td><small>'+M.h([r.maTo ? 'Tổ '+(r.nguon==='m31' && r.toTen ? r.toTen : r.maTo) : '', r.ap, r.xa].filter(Boolean).join(' · '))+'</small></td><td><small>'+M.h(ky.join(', '))+'</small></td>'+
        '<td>'+GD.nut({chu:chon ? '✓ Đã chọn' : 'Chọn', lenh:'scc.sChon', du:{v:i}, chinh:!chon, tit:'Điền họ tên, mã KH, CCCD, tổ / ấp theo dòng này'})+'</td></tr>'; }).join('')+'</tbody></table>'+
      '<small>Khớp theo chữ đậm. Bấm <b>Chọn</b> để điền — app không tự gán khi chưa chắc.</small>'; };
  M.sChon = function(i){ var X = M.S, r = X && X.kq && X.kq[i]; if(!r) return; X.chon = i;
    var f = function(id, v, trong){ var e = document.getElementById(id); if(e && v && !(trong && e.value.trim())) e.value = v; };
    if(r.nguon==='tt'){   /* 3.677: dòng Danh sách tổ — không đè số CCCD / mã KH đã có (số trên file có thể sai / CMND cũ); đặt vai Tổ trưởng để giữ khi nạp lại */
      f('scc-s-ten', r.ten, /^(cccd|\(chưa)/i.test((document.getElementById('scc-s-ten') || {}).value || '') ? false : true); f('scc-s-ma', r.ma, true); f('scc-s-so', r.so, true);
      var v = document.getElementById('scc-s-vai'); if(v && r.moi) v.value = 'tt'; }
    else { f('scc-s-ten', r.ten); f('scc-s-ma', r.ma); f('scc-s-so', r.so);
      if(r.tt && r.tt.moi){ var v2 = document.getElementById('scc-s-vai'); if(v2) v2.value = 'tt'; } }
    if(r.tt && r.tt.moi && r.tt.maTo) r = r.tt;   /* 3.682: đang là tổ trưởng → tổ của mình (luật 3.678); TT cũ còn vay → tổ theo Mẫu 31 */
    if(r.maTo){ X.maTo = r.maTo; X.doiTo = true; var t = M.T()[r.maTo]; if(t){ X.db = M.dbTo(t); X.toGoc = X.db.to; X.doiCay = 1; } }
    else if(r.xa || r.ap){ f('scc-s-xa', r.xa); f('scc-s-ap', r.ap); f('scc-s-tt', r.toTen); }
    M.veKQ(); M.veToSua(); M.veDB(); var k = M.kSua(); if(k) M.veDoc(k); };
  /* ④ địa bàn Xã › Điểm GD › Ấp › tổ (kỳ đang dùng) */
  /* 3.678 (anh 22/12 "phần sửa nên đưa cây địa bàn vào để chọn luôn, app tự nhận còn thiếu anh sẽ chọn do máy gợi ý"): cây LỌC ĐỊA BÀN dùng chung (pvVeCay 'sccs')
     — trạng thái riêng của hộp (M.S.db), không đổi phạm vi lọc các tab; chọn tổ = khai tổ; chỉ chọn tới ấp (không tổ) = khai xã / ấp. 💡 Máy gợi ý ở trên cây. */
  M.dbTo = function(t){ return {xa:t.xa || '', diem:t.khoaDiem || '', hoi:String(t.dv || ''), ap:'', to:t.ma || ''}; };
  M.dbAp = function(xa, ap){ if(!xa && !ap) return null; var T = M.T(), rx = /^\s*(xã|phường|thị trấn|xa|phuong|thi tran)\s+/i, ra = /^\s*(ấp|khu phố|kp|thôn|ap|khu pho|thon)\s+/i;
    var bx = xa ? M.boTien(xa, rx) : '', ba = ap ? M.boTien(ap, ra) : '', t = Object.keys(T).map(function(m){ return T[m]; }).filter(function(t){ return !t.trucTiep && (!bx || M.boTien(t.tenXa || t.xa, rx)===bx) && (!ba || M.boTien(t.tenThon || t.thon, ra)===ba); })[0];
    if(!t) return null; return {xa:t.xa || '', diem:'', hoi:'', ap:ba && typeof pvApKhoa==='function' ? pvApKhoa(t) : '', to:''}; };
  M.veDB = function(){ var X = M.S; if(!X) return; if(typeof pvVeCay==='function' && document.getElementById('sccs-cay')){ pvVeCay('sccs'); M.veGoiY(); return; } M.veDBCu(); };
  M.sauCay = function(){ var X = M.S; if(!X || !X.db) return; var B = X.db;
    if(B.to===(X.toGoc || '') && B.ap===(X.apGoc || '') && !X.doiCay) return;
    X.doiCay = 1; X.maTo = B.to || ''; X.doiTo = true; X.apCay = !B.to && B.ap ? B.ap : ''; M.veToSua(); };
  /* 💡 Máy gợi ý: tổ trưởng nghi · tổ cũ (Mẫu 31 / DS tổ, hết vay) · ấp theo địa chỉ thường trú đọc từ thẻ */
  M.goiY = function(o, k){ var T = M.T(), ra = [], co = {}, X = M.S || {}, B = X.db || {};
    var them = function(g){ var kh = g.to ? 'to:'+g.to : 'ap:'+g.ap; if(co[kh] || (g.to && g.to===B.to) || (!g.to && g.ap===B.ap && !B.to)) return; co[kh] = 1; ra.push(g); };
    if(o.nghi && o.nghi.tt && T[o.nghi.tt.maTo]) them({to:o.nghi.tt.maTo, ly:'tổ trưởng? — '+o.nghi.theo});
    if(o.toCu && T[o.toCu]) them({to:o.toCu, ly:'tổ cũ theo '+(o.vai==='ttCu' || o.vai==='tt' ? 'Danh sách tổ' : 'Mẫu 31')+(o.toCuKy ? ' '+(typeof slKyChu==='function' ? slKyChu(o.toCuKy) : o.toCuKy) : '')+' — đã hết vay'});
    var d = (k && (k.cccdDoc || k.raDoc)) || {}, dc = ' '+sxChuan(d.dc || '')+' ';
    if(dc.trim()){ var rx = /^\s*(xã|phường|thị trấn|xa|phuong|thi tran)\s+/i, rq = /^\s*(ấp|khu phố|kp|thôn|ap|khu pho|thon)\s+/i, ap = {}, coXa = false;
      Object.keys(T).forEach(function(m){ var t = T[m]; if(t.trucTiep) return; var a = M.boTien(t.tenThon || t.thon, rq), x = M.boTien(t.tenXa || t.xa, rx), kh = typeof pvApKhoa==='function' ? pvApKhoa(t) : '';
        if(!a || !kh || dc.indexOf(' '+a+' ')<0) return; var cx = !!x && dc.indexOf(' '+x+' ')>=0; if(cx) coXa = true; if(!ap[kh]) ap[kh] = {t:t, cx:cx}; });
      Object.keys(ap).filter(function(kh){ return !coXa || ap[kh].cx; }).slice(0, 4).forEach(function(kh){ var t = ap[kh].t;
        them({ap:kh, xa:t.xa, chu:(typeof pvApChu==='function' ? pvApChu(t) : t.tenThon)+' · '+String(t.tenXa || '').replace(/^(Xã|Phường|Thị trấn)\s+/i, ''), ly:'theo địa chỉ thường trú trên thẻ'}); }); }
    return ra; };
  M.veGoiY = function(){ var e = document.getElementById('scc-s-gyy'), X = M.S; if(!e || !X) return; var k = X.ids.length===1 ? M.kSua() : null, o = k ? M.thongTin(k) : null;
    var ds = o ? M.goiY(o, k) : [], T = M.T(); X.gy = ds;
    e.innerHTML = ds.length ? '<span class="scc-s-gyn">💡 Máy gợi ý:</span> '+ds.map(function(g, i){ var t = g.to ? T[g.to] : null;
      return GD.nut({chu:M.h(g.to ? 'Tổ '+(M.ten(t.ten || '') || g.to)+(t.tenThon ? ' · '+t.tenThon : '') : g.chu), lenh:'scc.sGoiY', du:{v:i}, tit:g.ly})+'<small>'+M.h(g.ly)+'</small>'; }).join(' ') : ''; };
  M.sGoiY = function(i){ var X = M.S, g = X && X.gy && X.gy[i]; if(!g) return; var T = M.T();
    if(g.to && T[g.to]){ X.db = M.dbTo(T[g.to]); } else { X.db = {xa:g.xa || '', diem:'', hoi:'', ap:g.ap || '', to:''}; }
    M.veDB(); };
  M.veDBCu = function(){ var e = document.getElementById('scc-s-db'), X = M.S; if(!e || !X) return; var T = M.T(), ds = Object.keys(T).map(function(m){ return T[m]; }).filter(function(t){ return t && !t.trucTiep; });
    if(!ds.length){ e.innerHTML = '<small>Chưa có Danh sách tổ kỳ đang dùng — gõ tay ở mục bên dưới.</small>'; return; }
    var B = X.db, apK = function(t){ return typeof pvApKhoa==='function' ? pvApKhoa(t) : String(t.thon || t.tenThon || ''); }, so = function(a, b){ return String(a[1]).localeCompare(String(b[1]), 'vi', {numeric:true}); };
    var gom = function(dsT, khoa, nhan){ var co = {}, ra = []; dsT.forEach(function(t){ var k = khoa(t); if(k && !co[k]){ co[k] = 1; ra.push([k, nhan(t)]); } }); return ra.sort(so); };
    var chon = function(cap, nhan, gtri, opt){ return '<label class="scc-s-o"><span>'+nhan+'</span><select class="gd-o" data-lenh="scc.sDB" data-su="change" data-v="'+cap+'"><option value="">— chọn —</option>'+
      opt.map(function(x){ return '<option value="'+M.h(x[0])+'"'+(x[0]===gtri ? ' selected' : '')+'>'+M.h(x[1])+'</option>'; }).join('')+'</select></label>'; };
    var dX = B.xa ? ds.filter(function(t){ return t.xa===B.xa; }) : [], dD = B.diem ? dX.filter(function(t){ return t.khoaDiem===B.diem; }) : dX, dA = B.ap ? dD.filter(function(t){ return apK(t)===B.ap; }) : dD;
    var to = B.xa && (B.ap || B.diem || dA.length<=24) ? dA.slice().sort(function(a, b){ return String(a.ma).localeCompare(String(b.ma)); }) : [];
    e.innerHTML = '<div class="scc-s-luoi">'+chon('xa', 'Xã / phường', B.xa, gom(ds, function(t){ return t.xa; }, function(t){ return t.tenXa || t.xa; }))+
      chon('diem', 'Điểm giao dịch', B.diem, gom(dX, function(t){ return t.khoaDiem; }, function(t){ return t.tenDiemDu || t.tenDiem || t.khoaDiem; }))+
      chon('ap', 'Ấp / khu phố', B.ap, gom(dD, apK, function(t){ return typeof pvApChu==='function' ? pvApChu(t) : t.tenThon; }))+'</div>'+
      (to.length ? '<div class="scc-s-tods">'+to.map(function(t){ return GD.nut({chu:M.h(t.ma+' — '+M.ten(t.ten || '')), lenh:'scc.sChonTo', du:{v:t.ma}, chinh:t.ma===X.maTo, tit:'Chọn tổ này'}); }).join('')+'</div>'
        : B.xa ? '<small>Chọn điểm / ấp để hiện các tổ ra chọn.</small>' : ''); };
  M.sDB = function(cap, v){ var X = M.S; if(!X) return; var B = X.db; B[cap] = v; if(cap==='xa'){ B.diem = ''; B.ap = ''; } if(cap==='diem') B.ap = ''; M.veDB(); };
  /* ⑤ thay mặt thẻ — camera / ảnh có sẵn (2 ảnh: tự nhận mặt) → lưu ngay, đọc lại số */
  M.giuNhap = function(){ var X = M.S; if(!X) return; X.nhap = {}; ['scc-s-ten', 'scc-s-so', 'scc-s-ma', 'scc-s-vai', 'scc-s-ghi', 'scc-s-xa', 'scc-s-ap', 'scc-s-tt'].forEach(function(id){ var e = document.getElementById(id); if(e) X.nhap[id] = e.value; }); };
  M.sThay = function(mat, nguon){ var k = M.kSua(), X = M.S; if(!k || typeof chuanAnhCT!=='function') return; M.giuNhap();
    var chay = function(fs){ fs = [].slice.call(fs || []); if(!fs.length) return M.sua(X.ids, X);
      var cap = fs.length>1 ? [{f:fs[0], mt:'matTruoc'}, {f:fs[1], mt:'matSau'}] : [{f:fs[0], mt:mat==='sau' ? 'matSau' : 'matTruoc'}], kq = [];
      bao('Đang cắt, nắn thẻ…', 3);
      return cap.reduce(function(p, x){ return p.then(function(){ return chuanAnhCT(x.f, 'the').then(function(r){ kq.push({mt:x.mt, r:r}); }); }); }, Promise.resolve()).then(function(){
        if(kq.length===2 && kq[0].r.mat==='sau' && kq[1].r.mat==='truoc'){ kq[0].mt = 'matSau'; kq[1].mt = 'matTruoc'; }
        return kq.reduce(function(p, y){ return p.then(function(){ return luuAnhHS(k.id+'_'+y.mt, y.r.blob).then(function(){ k[y.mt] = true; if(k.anhDrive) delete k.anhDrive[y.mt==='matSau' ? 'sau' : 'truoc']; }); }); }, Promise.resolve());
      }).then(function(){ delete k.cccdDoc; delete k.catTuPDF; k.suaLuc = new Date().toISOString(); if(k.driveId || k.anhDrive) k.canDay = true; luu();
        M.sua(X.ids, X); M.sDoc(); bao('Đã thay '+kq.length+' mặt thẻ.', 3); }, function(e){ M.sua(X.ids, X); baoLoi('Không xử lý được ảnh: '+(e && e.message || e)); }); };
    if(nguon==='cam' && typeof moCamera==='function' && typeof coCamera==='function' && coCamera()) return moCamera({muc:'cccd', cb:chay});
    var i = document.createElement('input'); i.type = 'file'; i.accept = 'image/*,.heic,.heif'; i.multiple = true; i.onchange = function(){ chay(i.files); }; i.click(); };
  M.veToSua = function(){ var e = document.getElementById('scc-s-to'); if(!e || !M.S) return; var T = M.T(), t = M.S.maTo ? T[M.S.maTo] : null;
    var k = M.kSua(), o = k ? M.thongTin(k) : null;
    e.innerHTML = t ? 'Đã chọn: <b>Tổ '+M.h(M.ten(t.ten || '') || M.S.maTo)+'</b> <small>· mã '+M.h(M.S.maTo)+' · '+M.h([t.tenThon, t.tenXa].filter(Boolean).join(' · '))+'</small> '+GD.nut({chu:'Bỏ — theo số liệu', lenh:'scc.sBoTo'})
      : M.S.maTo ? 'Đã chọn tổ mã '+M.h(M.S.maTo)+' (không có ở Danh sách tổ kỳ đang dùng) '+GD.nut({chu:'Bỏ', lenh:'scc.sBoTo'})
      : M.S.apCay ? 'Đã chọn: <b>'+M.h(M.tenApCay(M.S.db))+'</b> <small>— chỉ đến ấp (chưa vào tổ)</small> '+GD.nut({chu:'Bỏ — theo số liệu', lenh:'scc.sBoTo'})
      : o && (o.maTo || o.ap) ? 'Theo số liệu: <b>'+M.h([o.tenTT ? 'Tổ '+o.tenTT : '', o.ap, o.xa].filter(Boolean).join(' · '))+'</b> <small>— '+M.h(M.LY_TO[o.toTheo] || 'chọn tổ khác trên cây nếu cần đổi')+'</small>'
      : '<span class="vang">Chưa rõ tổ — chọn Xã › Điểm › Ấp › tổ, tìm nhanh hoặc gõ tay.</span>'; };
  M.LY_TO = {tt:'tổ trưởng → tổ của mình (Danh sách tổ)', vay:'còn vay → tổ theo Mẫu 31 mới nhất', ap:'hết vay / không vay → chỉ đến ấp; chọn tổ trên cây nếu cần', tay:'anh đã khai', tp:'tổ phó'};
  M.tenApCay = function(B){ var T = M.T(), t = Object.keys(T).map(function(m){ return T[m]; }).filter(function(t){ return typeof pvApKhoa==='function' && pvApKhoa(t)===B.ap; })[0];
    return t ? [typeof pvApChu==='function' ? pvApChu(t) : t.tenThon, t.tenXa].filter(Boolean).join(' · ') : B.ap; };
  M.sTim = function(q){ var g = document.getElementById('scc-s-gy'); if(!g) return; q = sxChuan(q || ''); if(q.length<2){ g.innerHTML = ''; return; }
    var T = M.T(), tu = q.split(' '), ds = Object.keys(T).map(function(m){ return T[m]; }).filter(function(t){ var c = ' '+sxChuan([t.ma, t.ten, t.tenThon, t.tenXa].join(' ')); return tu.every(function(w){ return c.indexOf(w)>=0; }); }).slice(0, 12);
    g.innerHTML = ds.length ? ds.map(function(t){ return GD.nut({chu:'<b>'+M.h(M.ten(t.ten || '') || 'Tổ '+t.ma)+'</b> <small>'+M.h([t.ma, t.tenThon, t.tenXa].filter(Boolean).join(' · '))+'</small>', lenh:'scc.sChonTo', du:{v:t.ma}}); }).join('')
      : '<small>Không thấy tổ khớp — gõ tay ở mục bên dưới.</small>'; };
  /* giữ tên cũ cho phép thử / nơi gọi cũ */
  M.sTra = function(){ clearTimeout(M.HEN_S); M.HEN_S = setTimeout(M.sTuTra, 250); };
  M.sDien = function(){ if(M.S && M.S.kq && M.S.kq.length) M.sChon(0); };
  M.luuSua = function(){ var X = M.S; if(!X) return; var v = function(id){ var e = document.getElementById(id); return e ? String(e.value || '').trim() : null; };
    var ds = X.ids.map(function(id){ return (D.scan || []).filter(function(k){ return k.id===id; })[0]; }).filter(Boolean), mot = ds.length===1, bay = new Date().toISOString(), T = M.T();
    var ma = mot ? M.so(v('scc-s-ma')) : '', so = mot ? M.so(v('scc-s-so')) : '';
    if(mot && ma && ma.length!==10) return baoLoi('Mã KH phải đủ 10 số.');
    if(mot && so && !(so.length===12 || so.length===9)) return baoLoi('Số CCCD phải 12 số (CMND cũ 9 số).');
    var xa = v('scc-s-xa') || '', ap = v('scc-s-ap') || '', ttTay = v('scc-s-tt') || '', n = 0;
    ds.forEach(function(k){ var tay = k.tay = k.tay || {}, doi = false, doiTen = false;
      if(mot){ var ten = v('scc-s-ten');
        if(ten && ten!==k.ten){ k.ten = ten; tay.ten = 1; doi = doiTen = true; }
        if(ma!==(k.maKH || '')){ k.maKH = ma; tay.ma = 1; doi = doiTen = true; if(ma){ delete k.chuaKhai; } }
        if(so!==M.so(k.cccd)){ k.cccd = so; tay.so = 1; doi = true; }
        if(!k.maKH && /^\d{9,12}$/.test(so)){ if(k.khoaCCCD!==so){ k.khoaCCCD = so; doiTen = true; } k.scc = 1; delete k.chuaKhai; }
        var vai = v('scc-s-vai'); if(vai){ if(!tay.vai || k.vaiTay!==vai){ k.vaiTay = vai; tay.vai = 1; doi = true; if(vai==='tt' || vai==='ttCu') k.vaiTro = vai; } } else if(tay.vai){ delete tay.vai; delete k.vaiTay; doi = true; }
        var g = v('scc-s-ghi'); if(g!==null && g!==(k.ghi || '')){ k.ghi = g; doi = true; } }
      if(X.maTo){ var t = T[X.maTo] || {}; k.maTo = X.maTo; k.toTen = M.ten(t.ten || ''); k.ap = t.tenThon || k.ap || ''; k.xa = t.tenXa || k.xa || ''; k.to = X.maTo+(t.ten ? ' — '+M.ten(t.ten) : ''); tay.to = 1; doi = true; }
      else if(xa || ap || ttTay){ k.maTo = ''; k.xa = xa; k.ap = ap; k.toTen = ttTay; k.to = ttTay; tay.to = 1; doi = true; }
      else if(X.apCay){ var ta = Object.keys(T).map(function(m){ return T[m]; }).filter(function(t){ return typeof pvApKhoa==='function' && pvApKhoa(t)===X.apCay; })[0];   /* 3.678: chọn trên cây tới ấp */
        if(ta){ k.maTo = ''; k.xa = ta.tenXa || ''; k.ap = ta.tenThon || ''; k.toTen = ''; k.to = ''; tay.to = 1; doi = true; } }
      else if(X.doiTo && tay.to){ delete tay.to; delete k.toTen; doi = true; }
      if(!Object.keys(tay).length) delete k.tay;
      if(!doi) return; n++;
      if(k.khoiPhuc && k.ten && !/^cccd-/i.test(k.ten) && (k.maKH || k.cccd)) delete k.khoiPhuc;
      k.suaLuc = bay; if(doiTen && (k.driveId || (k.anhDrive && k.anhDrive.truoc))) k.canDay = true;
      if(typeof duongScan==='function') k.duongDrive = duongScan(k); });
    M.S = null; dongHop(); M.CM = null;
    if(!n) return bao('Không có gì thay đổi.', 3);
    luu(); if(typeof henDongBoScan==='function' && D.cauHinh.dbSauLuu!==false) henDongBoScan();
    M.veLai(); bao('✏ Đã lưu khai báo '+n+' bản.', 4); };
  /* ---- xóa / chép / in ---- */
  M.xoaIds = function(ids){ ids = ids.filter(function(id){ return (D.scan || []).some(function(k){ return k.id===id; }); }); if(!ids.length) return bao('Tích ☐ các dòng cần xóa rồi bấm 🗑 Xóa.', 4);
    var chay = function(){ ids.forEach(function(id){ delete M.V.chon[id]; }); if(typeof xoaNhieuVaoRac==='function') xoaNhieuVaoRac(ids, function(){ M.CM = null; M.veLai(); }); else { chuyenVaoRac(ids, 'Anh xóa'); luu(); M.veLai(); } };
    if(ids.length===1) return chay();
    hoi('Xóa '+ids.length+' bản CCCD?', 'Vào 🗑 Thùng rác — khôi phục được trong 30 ngày.', 'Xóa '+ids.length+' bản', chay); };
  M.chep = function(){ var ds = M.chonDs(); if(!ds.length) return bao('Tích ☐ các dòng cần chép rồi bấm 📋 Chép.', 4);
    if(typeof chepNhieu==='function') return chepNhieu(ds); };
  /* ---- menu ---- */
  M.menuNgay = function(ev){ if(typeof moMenuTL!=='function') return; moMenuTL(ev, [['ngay', 'Ngày'], ['tuan', 'Tuần'], ['thang', 'Tháng']].map(function(x){
    return '<button data-lenh="scc.nhom" data-v="'+x[0]+'">'+(M.V.nhom===x[0] ? '✓ ' : '')+'Nhóm theo '+x[1]+'</button>'; }).join('')); };
  M.menuThem = function(ev){ if(typeof moMenuTL!=='function') return; moMenuTL(ev, '<button data-lenh="scc.dung">☁ Dựng lại từ Drive</button>'+
    '<button data-lenh="scc.inGhep">🖨 In ghép các bản đã chọn</button><button data-lenh="scc.chonHetBan">☑ Chọn hết đang hiện</button>'); };
  M.hd = function(){ moHop('<div class="hop-tit">❓ Scan CCCD</div><div class="hop-phu">'+
    '<p><b>+ Quét bản mới</b> → Quét gì? (CCCD / Bản photo CCCD) × Camera / Ảnh có sẵn (chọn nhiều) → app cắt thẻ, đọc số, ghép 2 mặt, tra Mẫu 31 + Danh sách tổ → kiểm → 💾 Lưu.</p>'+
    '<p><b>Chip</b>: Tất cả · Tổ trưởng · Hộ vay · Chưa xác định · <b>TT còn thiếu CCCD</b> (theo Danh sách tổ mới nhất — bấm 📷 Quét) · <b>⚠ Cần khai</b> (app chưa gán đủ — bấm ✏).</p>'+
    '<p><b>⚲ Lọc</b>: Xã › Điểm GD › Hội › Ấp › Tổ (dùng chung các tab; 📌 Ghim để giữ khi mở lại).</p>'+
    '<p><b>Huy hiệu</b>: <span class="scc-b scc-b-tt">TT</span> tổ trưởng · <span class="scc-b scc-b-xam">TT cũ</span> tổ trưởng kỳ trước · <span class="scc-b scc-b-vay">• vay</span> tổ trưởng có vay · <span class="scc-b scc-b-xam">hết vay</span> không còn dư nợ · <span class="scc-b scc-b-canh">⚠</span> cần khai. Hộ vay đang vay không ghi gì.</p>'+
    '<p><b>✏</b> cuối dòng: sửa họ tên, mã KH, số CCCD, vai trò, tổ / ấp — ô anh khai được giữ, nạp số liệu mới không ghi đè. Tích nhiều dòng → <b>Khai chung tổ</b>.</p>'+
    '<p><b>▣ Khung xem</b>: bấm dòng xem 2 mặt; phím ↑ ↓ chuyển người. ☁ đã lên Drive · 💻 mới trong máy.</p></div>'+
    '<div class="sx-chan">'+GD.hang([GD.nut({chu:'Đóng', lenh:'scc.dongDung'})], true)+'</div>', true); };
  M.HEN = null;
  M.id = function(el){ return el.getAttribute('data-id'); };
  M.oTheoId = function(id){ return M.R ? M.R.ds.filter(function(o){ return o.id===id; })[0] || null : null; };
  GD.dangKy('scc', {quet:function(){ M.quet(); }, dung:function(){ M.dung(); }, apDung:function(){ M.apDung(); }, dongDung:function(){ M.KH = null; M.S = null; dongHop(); },
    luu:function(){ M.luu(); }, boHet:function(){ M.boHet(); }, boDong:function(el){ M.boDong(M.id(el)); },
    chinh:function(el){ M.chinh(M.id(el), el.getAttribute('data-mat')); }, xoay:function(el){ M.xoay(M.id(el), el.getAttribute('data-mat')); }, doiMat:function(el){ M.doiMat(M.id(el)); },
    tich:function(el){ var d = M.dong(M.id(el)); if(d){ d.chon = !!el.checked; M.capNhat(d); } },
    giu:function(el){ var d = M.dong(M.id(el)); if(d){ d.giu = el.getAttribute('data-v'); M.capNhat(d); } },
    so:function(el){ var d = M.dong(M.id(el)); if(!d) return; d.so = M.so(el.value); el.classList.toggle('vang', !(d.so.length===12 || d.so.length===9));
      if(d.so.length===12 || d.so.length===9 || d.so.length===10 || !d.so){ M.traDong(d); M.capNhat(d); } },
    ten:function(el){ var d = M.dong(M.id(el)); if(!d) return; d.tenGo = el.value; if(d.so) return;
      clearTimeout(M.HEN); M.HEN = setTimeout(function(){ M.traDong(d); M.capNhat(d); }, 400); },
    chon:function(el){ var d = M.dong(M.id(el)); if(!d) return; var ma = el.getAttribute('data-ma'), so = el.getAttribute('data-so'), S = M.soRong();
      d.tra = M.nguoi(ma, !ma && so ? S.ttSo[so] : null, so, 'anh chọn'); if(!d.so && d.tra.so) d.so = d.tra.so; d.cu = M.cu(d);
      var o = document.querySelector('.scc-so[data-id="'+d.id+'"]'); if(o) o.value = d.so; M.capNhat(d); },
    loc:function(el){ M.loc = el.getAttribute('data-v'); M.veDs(); },
    tim:function(el){ M.tim = el.value; clearTimeout(M.HEN); M.HEN = setTimeout(M.veDs, 250); },
    xem:function(el){ M.xem(M.id(el)); }, daKiem:function(){ M.ghiDem(); M.veLai(); },
    kieu:function(el){ M.V.xem = el.getAttribute('data-v'); M.ghiV(); M.veDs(); },
    kx:function(){ M.V.kx = !M.V.kx; M.ghiV(); M.veDs(); },
    locMo:function(){ M.V.locMo = !M.V.locMo; var c = document.getElementById('scc-cay'); if(c){ c.hidden = !M.V.locMo; if(M.V.locMo && typeof pvVeCay==='function') pvVeCay('scc'); } M.veDs(); },
    boPV:function(){ ['xa', 'diem', 'hoi', 'ap', 'to'].forEach(function(f){ M.PV[f] = ''; }); if(typeof luu==='function') luu(); if(M.V.locMo && typeof pvVeCay==='function') pvVeCay('scc'); M.veDs(); },
    ngay:function(el, ev){ M.menuNgay(ev); }, them:function(el, ev){ M.menuThem(ev); }, hd:function(){ M.hd(); },
    nhom:function(el){ M.V.nhom = el.getAttribute('data-v'); M.ghiV(); if(typeof dongMenu==='function') dongMenu(); M.veDs(); },
    sap:function(el){ var c = el.getAttribute('data-v'), s = M.V.sap; M.V.sap = s && s.cot===c ? {cot:c, xuoi:!s.xuoi} : {cot:c, xuoi:c!=='ngay'}; M.ghiV(); M.veDs(); },
    dong:function(el){ M.chonDong(M.id(el)); },
    chon1:function(el){ var id = M.id(el); if(el.checked) M.V.chon[id] = 1; else delete M.V.chon[id]; M.veDs(); },
    chonHet:function(el){ (M.R ? M.R.ds : []).forEach(function(o){ if(o.thieu) return; if(el.checked) M.V.chon[o.id] = 1; else delete M.V.chon[o.id]; }); M.veDs(); },
    chonHetBan:function(){ (M.R ? M.R.ds : []).forEach(function(o){ if(!o.thieu) M.V.chon[o.id] = 1; }); M.veDs(); },
    boChon:function(){ M.V.chon = {}; M.veDs(); },
    xoa:function(){ M.xoaIds(Object.keys(M.V.chon)); }, xoa1:function(el){ M.xoaIds([M.id(el)]); }, chep:function(){ M.chep(); },
    inGhep:function(){ var ds = M.chonDs(); if(!ds.length && M.V.id) ds = (D.scan || []).filter(function(k){ return k.id===M.V.id; }); if(!ds.length) return bao('Tích ☐ các dòng cần in (hoặc chọn 1 người ở khung xem) rồi bấm 🖨 In.', 4); if(typeof inGhep==='function') inGhep(ds.map(function(k){ return k.id; })); },
    khaiChung:function(){ var ds = M.chonDs(); if(!ds.length) return bao('Tích ☐ các dòng cần khai.', 3); M.sua(ds.map(function(k){ return k.id; })); },
    sua:function(el){ M.sua(M.id(el)); }, luuSua:function(){ M.luuSua(); },
    sTim:function(el){ M.sTim(el.value); }, sTra:function(){ M.sTra(); }, sDien:function(){ M.sDien(); },
    sTen:function(){ clearTimeout(M.HEN_S); M.HEN_S = setTimeout(function(){ var q = M.khop(); if(q.tu.length || q.so || q.ma) M.sTuTra(); }, 600); },
    sTraM31:function(){ if(!M.S) return; M.S.chon = null; M.S.kq = M.traM31(); M.veKQ(); },
    sTraTT:function(){ if(!M.S) return; M.S.chon = null; M.traTT().then(function(b){ if(M.S){ M.S.kq = b; M.veKQ(); } }); },
    sChon:function(el){ M.sChon(+el.getAttribute('data-v')); }, sDB:function(el){ M.sDB(el.getAttribute('data-v'), el.value); },
    sDoc:function(){ M.sDoc(); }, sDung:function(){ M.sDung(); }, sThay:function(el){ M.sThay(el.getAttribute('data-mat'), el.getAttribute('data-v')); },
    sPhong:function(el){ el.parentNode.classList.toggle('to'); },
    sXoa:function(){ var X = M.S; if(!X) return; var ids = X.ids.slice(); hoi('Xóa bản CCCD này?', 'Vào 🗑 Thùng rác — khôi phục được trong 30 ngày.', 'Xóa', function(){ M.S = null; dongHop(); M.xoaIds(ids); }); },
    xuat:function(el){ if(typeof xkMo==='function') xkMo(M.id(el)); },
    sChonTo:function(el){ if(!M.S) return; M.S.maTo = el.getAttribute('data-v'); M.S.doiTo = true; var g = document.getElementById('scc-s-gy'); if(g) g.innerHTML = ''; var i = document.getElementById('scc-s-tim'); if(i) i.value = '';
      var t = M.T()[M.S.maTo]; M.S.apCay = ''; if(t){ M.S.db = M.dbTo(t); M.S.doiCay = 1; } M.veToSua(); M.veDB(); },
    sBoTo:function(){ var X = M.S; if(!X) return; X.maTo = ''; X.apCay = ''; X.doiTo = true; X.doiCay = 0; X.db = null;
      var k = X.ids.length===1 ? M.kSua() : null, o = k ? M.thongTin(k) : {}, t = o.maTo && !(k.tay || {}).to ? M.T()[o.maTo] : null;
      X.db = t ? M.dbTo(t) : (!(k && (k.tay || {}).to) ? M.dbAp(o.xa, o.ap) : null) || {xa:'', diem:'', hoi:'', ap:'', to:''}; X.toGoc = X.db.to; X.apGoc = X.db.ap; M.veToSua(); M.veDB(); },
    sGoiY:function(el){ M.sGoiY(+el.getAttribute('data-v')); },
    buoc1:function(){ M.buoc1(); }, buoc2:function(){ M.buoc2(); }, buoc3:function(){ M.buoc3(); }, bXong:function(){ M.bXong(); },
    b3:function(el){ M.b3(el.getAttribute('data-v')); }, bThem:function(){ M.B = null; dongHop(); M.quet(); }, bBoHet:function(){ hoi('Bỏ hết bản vừa quét?', 'Chưa lưu gì — bỏ là mất.', 'Bỏ hết', function(){ M.boHet(); M.B = null; dongHop(); }); },
    bCham:function(el){ M.bCham(+el.getAttribute('data-v')); }, bDich:function(el){ M.bDich(+el.getAttribute('data-v'), +el.getAttribute('data-d')); }, bNguoi:function(el){ M.bNguoi(+el.getAttribute('data-v'), +el.getAttribute('data-d')); },
    bDoiMat:function(el){ M.bDoiMat(+el.getAttribute('data-v')); }, bBo:function(el){ M.bBo(+el.getAttribute('data-v')); }, bVien:function(el){ M.bVien(+el.getAttribute('data-v')); }, bLat:function(el){ M.bLat(+el.getAttribute('data-v')); },
    gop:function(el, e){ if(e && e.stopPropagation) e.stopPropagation(); M.gop(el.getAttribute('data-v')); }, gopGiu:function(el){ M.gopGiu(el.getAttribute('data-v')); },
    quetCho:function(el){ var o = M.oTheoId(M.id(el)); if(!o) return; M.quet({ma:o.ma, so:o.so, ten:o.ten, tt:o.x || null}); },
    thay:function(el){ var o = M.oTheoId(M.id(el)); if(!o) return; M.quet({ma:o.ma, so:o.so, ten:o.ten}); },
    drive:function(el){ var o = M.oTheoId(M.id(el)); if(o && o.k && o.k.driveId) window.open('https://drive.google.com/file/d/'+o.k.driveId+'/view', '_blank'); },
    cayTo:function(el){ var ma = el.getAttribute('data-v'), t = M.T()[ma]; if(!t) return bao('Tổ này không có ở Danh sách tổ kỳ đang dùng — gõ tên tổ trưởng vào ô tìm.', 4);
      M.PV.xa = t.xa || ''; M.PV.diem = ''; M.PV.hoi = ''; M.PV.ap = ''; M.PV.to = ma; M.V.xem = 'bang'; M.V.locMo = true; M.ghiV(); luu(); M.veLai(); }});
  if(typeof PV_DUNG!=='undefined') PV_DUNG.scc = {S:function(){ return M.PV; }, K:function(){ return M.K(); }, sau:function(){ M.veDs(); }, daChieu:true};
  if(typeof PV_DUNG!=='undefined') PV_DUNG.sccs = {S:function(){ return (M.S && M.S.db) || {}; }, K:function(){ return M.K(); }, sau:function(){ M.sauCay(); }, daChieu:true};   /* 3.678: cây trong hộp ✏ Sửa */


  /* ---------- gắn vào app ---------- */
  if(typeof duongScan==='function'){ var cuDg = duongScan; duongScan = function(k){ return M.laKhoaSo(k) ? tcDuong('cccd') : cuDg.apply(this, arguments); }; }
  if(typeof tenScanDrive==='function'){ var cuTn = tenScanDrive; tenScanDrive = function(k){ return M.laKhoaSo(k) ? tcTen(k.khoaCCCD, k.ten, 'CCCD'+(typeof sxSoThu==='function' ? sxSoThu(k) : ''), '.pdf') : cuTn.apply(this, arguments); }; }
  if(typeof sxTenAnh==='function'){ var cuTa = sxTenAnh; sxTenAnh = function(k, mat){ return M.laKhoaSo(k) ? tcTen(k.khoaCCCD, k.ten, (mat==='sau' ? 'Mặt sau' : 'Mặt trước')+(typeof sxSoThu==='function' ? sxSoThu(k) : ''), '.jpg') : cuTa.apply(this, arguments); }; }
  if(typeof veSoLieu==='function'){ var cuVe = veSoLieu; veSoLieu = function(){ if(D.cauHinh && D.cauHinh.slTab==='scc'){ var e = document.getElementById('tr7'); if(e){ document.body.classList.add('ngan7'); return M.veTab(e); } } return cuVe.apply(this, arguments); }; }
  if(typeof DH_MUC!=='undefined' && !DH_MUC.some(function(m){ return m.k==='scc'; })){
    DH_MUC.push({k:'scc', bt:'🪪', ten:'Scan CCCD', nhom:'tu', mo:function(){ M.mo(); }});
    var g = (typeof DH_NHOM!=='undefined' ? DH_NHOM : []).filter(function(n){ return n.g==='tu'; })[0];
    if(g && g.con.indexOf('scc')<0){ var vt = g.con.indexOf('4'); g.con.splice(vt>=0 ? vt+1 : g.con.length, 0, 'scc'); } }
  M.gan(); M.ganTraCuu();
  setTimeout(function(){ M.gan(); M.ganTraCuu(); }, 0);
  setTimeout(function(){ try{ M.kiemMo(true); }catch(e){} }, 120000);   /* sau khi đồng bộ đầu phiên xong */
  return M;
})();
