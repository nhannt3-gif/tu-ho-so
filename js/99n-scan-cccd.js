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
    var S = {db:KHO.phienDanhBa && KHO.phienDanhBa(), soDs:M.soDs(), tt:{}, ttSo:{}, tp:{}, kyDs:'', nTT:0, dsTT:[]};
    return (typeof dsTTDs==='function' ? dsTTDs() : Promise.resolve([])).catch(function(){ return []; }).then(function(B){
      (B || []).forEach(function(b, i){ (b.rows || []).forEach(function(r){
        var kh = String(r.ttKH || '').trim(), so = M.so(r.cccd), o = {vai:i===0 ? 'tt' : 'ttCu', ma:kh, so:so, ten:M.ten(r.toTen || ''), maTo:String(r.to || ''), ap:r.tenThon || '', xa:r.tenXa || '', ky:b.ky};
        if(!o.ten && !kh && !so) return;
        if(i===0){ S.nTT++; S.dsTT.push(o); }
        if(kh && !S.tt[kh]) S.tt[kh] = o; if(so && !S.ttSo[so]) S.ttSo[so] = o;
        var p = String(r.phoKH || '').trim(); if(i===0 && p && !S.tp[p]) S.tp[p] = {vai:'tp', ma:p, so:'', ten:M.ten(r.phoTen || ''), maTo:String(r.to || ''), ap:r.tenThon || '', xa:r.tenXa || ''}; }); });
      S.kyDs = B && B.length ? B[0].ky : '';
      M.SO = S; return S; }); };
  M.soDs = function(){ return typeof KHO!=='undefined' && KHO.dsBang ? KHO.dsBang('dsto').length : 0; };
  M.soRong = function(){ return M.SO || {tt:{}, ttSo:{}, tp:{}, nTT:0, dsTT:[]}; };
  /* Mẫu 31 kỳ 31/12 năm trước đã nạp chưa (anh 21/12 "nên lấy kỳ 31/12 năm trc") */
  M.kyDauNam = function(){ var y = new Date().getFullYear()-1; return String(y)+'-12'; };
  M.coDauNam = function(){ var k = M.kyDauNam(); return (KHO.dsKyHS ? KHO.dsKyHS() : []).some(function(x){ return String(x).slice(0, 7)===k; }); };
  /* thông tin 1 người theo khóa → {ma, so, ten, vai, coVay, maTo, tenTo, ap, xa, diem, theo} */
  M.nguoi = function(ma, tt, so, theo){
    var S = M.soRong(), KH = M.kh(), c = ma ? KH[ma] : null; tt = tt || (ma && S.tt[ma]) || null;
    var tp = M.TP && ma && !tt ? S.tp[ma] || null : null;
    var r = {ma:ma || '', so:M.so(so) || M.so(c && c.cccd) || (tt && tt.so) || '', ten:'', vai:'', coVay:!!(c && c.mon>0), coKH:!!c, maTo:'', tenTo:'', ap:'', xa:'', diem:'', theo:theo || ''};
    r.ten = M.ten((c && c.ten) || (tt && tt.ten) || (tp && tp.ten) || '');
    r.vai = tt ? tt.vai : tp ? 'tp' : c ? 'vay' : '';
    var nguon = (tt && tt.vai==='tt') ? tt : c ? {maTo:c.to, ap:c.tenThon, xa:c.tenXa} : tt || tp;
    if(nguon){ r.maTo = String(nguon.maTo || ''); r.ap = nguon.ap || ''; r.xa = nguon.xa || ''; }
    var d = r.maTo && KHO.toDanhBa ? KHO.toDanhBa(r.maTo) || {} : {}; r.tenTo = M.ten(d.ten || ''); r.diem = d.diem || '';
    if(!r.ap && d.tenThon) r.ap = d.tenThon;
    return r; };
  /* tra theo ô Số (12 / 9 số CCCD · 10 số mã KH) hoặc Họ tên → người | {ds:[ứng viên]} | {khong, ly} */
  M.tra = function(o){
    var S = M.soRong(), KH = M.kh(), so = M.so(o.so), ma = M.so(o.ma), ten = String(o.ten || '').trim(), tt = null, theo = '';
    if(!ma && so.length===10){ ma = so; so = ''; }
    if(ma){ if(!KH[ma] && !S.tt[ma] && !S.tp[ma]) return {khong:1, so:so, ma:ma, ly:'Mã KH '+ma+' không có trong Mẫu 31 / Danh sách tổ'}; theo = 'mã KH'; }
    else if(so){
      ma = KHO.timCCCD ? KHO.timCCCD(so) || '' : '';
      if(ma) theo = 'số CCCD (Mẫu 31)';
      else if(S.ttSo[so]){ tt = S.ttSo[so]; ma = tt.ma; theo = 'CCCD tổ trưởng (Danh sách tổ'+(tt.vai==='ttCu' ? ' '+(typeof slKyChu==='function' ? slKyChu(tt.ky) : tt.ky) : '')+')'; } }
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

  /* ---------- ② QUÉT ---------- */
  M.uAnh = function(it){ if(it && it.b && !it.u) it.u = URL.createObjectURL(it.b); return it ? it.u || '' : ''; };
  M.boU = function(it){ if(it && it.u){ try{ URL.revokeObjectURL(it.u); }catch(e){} it.u = ''; } };
  M.lam = function(cv, x, tuDong){ return typeof XLN!=='undefined' ? XLN.lam(cv, x, tuDong, 0.9) : canvasRaBlob(xuLyTuAnh(cv, x, tuDong), 0.9); };
  M.cv = function(it){ return typeof QTL!=='undefined' ? QTL.anh(it.goc, it.id) : anhTuBlob(it.goc).then(function(im){ var c = document.createElement('canvas'); c.width = im.width; c.height = im.height; c.getContext('2d').drawImage(im, 0, 0); return c; }); };
  M.doc = function(it){ return (typeof docCCCD==='function' ? docCCCD(it.b, null) : Promise.resolve(null)).catch(function(){ return null; }).then(function(r){ it.r = r && r.cccd ? r : null;
    if(it.r && /máy đọc|MRZ/i.test(String(it.r.nguon || ''))) it.mat = 'sau'; return it; }); };
  M.xuLy1 = function(f){
    var it = {id:idMoi(), ten:f.name || ''};
    return (/pdf$/i.test(f.type || '') || /\.pdf$/i.test(f.name || '') ? (typeof qcTrangPDF==='function' ? qcTrangPDF(f) : Promise.resolve(null)) : Promise.resolve(f)).then(function(goc){
      if(!goc) throw new Error('Không mở được file '+(f.name || ''));
      it.goc = goc; return M.cv(it); }).then(function(cv){ var x = {che:'the'};
      return M.lam(cv, x, true).then(function(b){ it.b = b; it.q = {khung:x.khung, tin:x.tin, xoay:x.xoay || 0, mat:x.mat, loc:x.loc}; it.mat = x.mat || 'truoc'; }); })
      .then(function(){ return M.doc(it); }); };
  M.nhan = function(files){
    files = [].slice.call(files || []); if(!files.length) return;
    var ra = [], i = 0, n = files.length;
    M.dang = 'Đang đọc ảnh 0/'+n+'…'; M.veLai();
    return files.reduce(function(p, f){ return p.then(function(){ return typeof nhuongMay==='function' ? nhuongMay() : null; }).then(function(){ return M.xuLy1(f); })
      .then(function(it){ ra.push(it); }, function(er){ console.warn('SCC đọc ảnh', er); })
      .then(function(){ i++; M.dang = 'Đang đọc ảnh '+i+'/'+n+'…'; var t = document.getElementById('scc-dang'); if(t) t.textContent = M.dang; }); }, Promise.resolve())
      .then(function(){ return M.napSo(); }).then(function(){
        M.dang = ''; var moi = M.ghep(ra); moi.forEach(function(d){ M.traDong(d); }); M.HANG = M.HANG.concat(moi);
        bao('Đã đọc '+ra.length+'/'+n+' ảnh → '+moi.length+' người.'+(ra.length<n ? ' '+(n-ra.length)+' ảnh không mở được.' : ''), 5); M.veLai(); }); };
  /* ghép 2 mặt: cùng số CCCD → 1 người; ảnh không đọc ra số → gắn vào người đứng kề còn thiếu mặt, còn lại ghép theo thứ tự chọn (có dấu kiểm lại) */
  M.ghep = function(ds){
    ds.forEach(function(it, i){ it.i = i; });
    var theo = {}, thu = [], le = [], ra = [];
    ds.forEach(function(it){ var s = it.r && it.r.cccd; if(!s) return le.push(it); if(!theo[s]){ theo[s] = []; thu.push(s); } theo[s].push(it); });
    var dong = function(a, b, s){ var x = a, y = b, doan = false;
      if(x && y){ if(x.mat==='sau' && y.mat!=='sau'){ var t = x; x = y; y = t; } else if(x.mat===y.mat) doan = true; }
      else if(x && x.mat==='sau'){ y = x; x = null; }
      var r = (x && x.r) || (y && y.r) || null;
      return {id:idMoi(), truoc:x || null, sau:y || null, so:s || (r && r.cccd) || '', the:r, tenThe:r && r.ten ? M.ten(String(r.ten).toLowerCase()) : '', tenGo:'', chon:true, giu:'moi', doan:doan, thuTu:false, i:Math.min(x ? x.i : 1e9, y ? y.i : 1e9)}; };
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
  M.traDong = function(d){ d.tra = M.tra({so:d.so, ten:d.so ? '' : (d.tenGo || d.tenThe)}); d.cu = M.cu(d); return d; };
  /* bản CCCD đã có của người này (khóa mã KH / số CCCD) */
  M.cu = function(d){ var t = d.tra || {}, ma = t.ma || '', so = d.so || t.so || '';
    if(!ma && !so) return [];
    return M.ds().filter(function(k){ return (ma && k.maKH===ma) || (so && (M.so(k.cccd)===so || M.so(k.khoaCCCD)===so)); }); };
  M.tenLuu = function(d){ var t = d.tra || {}; return (d.tenGo || '').trim() || t.ten || d.tenThe || ''; };
  /* ---- chỉnh ảnh: màn kéo 4 góc của Scan (CG.tra), xoay 180°, đổi mặt ---- */
  M.chinh = function(id, mat){ var d = M.dong(id), it = d && d[mat]; if(!it || typeof moManCG!=='function') return;
    M.cv(it).then(function(cv){
      var k = (it.q && it.q.khung) || khungMacDinh(cv, 'the');
      CG = {im:cv, che:'the', goc:xepGoc4(k.map(function(p){ return [p[0], p[1]]; })), keo:-1, tra:function(g, th){
        var x = {che:'the', khung:g, tin:1, xoayTay:false, loc:it.q && it.q.loc}; if(th) x.thang = true;
        M.lai(d, it, cv, x); }};
      moManCG('thẻ'); }).catch(function(er){ baoLoi('Không mở được màn chỉnh khung: '+(er && er.message || er)); }); };
  M.xoay = function(id, mat){ var d = M.dong(id), it = d && d[mat]; if(!it) return;
    M.cv(it).then(function(cv){ var x = {che:'the', khung:it.q && it.q.khung, tin:it.q && it.q.tin, xoay:(((it.q && it.q.xoay) || 0)+180)%360, xoayTay:true, loc:it.q && it.q.loc}; M.lai(d, it, cv, x); }); };
  M.lai = function(d, it, cv, x){ batChay(true, 'Đang cắt lại…');
    M.lam(cv, x, false).then(function(b){ M.boU(it); it.b = b; it.q = {khung:x.khung, tin:x.tin, xoay:x.xoay || 0, mat:x.mat, loc:x.loc};
      return d.so ? null : M.doc(it).then(function(){ if(it.r && it.r.cccd){ d.so = it.r.cccd; d.the = it.r; if(!d.tenThe && it.r.ten) d.tenThe = M.ten(String(it.r.ten).toLowerCase()); M.traDong(d); } }); })
      .then(function(){ tatChay(); M.veLai(); }, function(er){ tatChay(); baoLoi('Không cắt lại được: '+(er && er.message || er)); }); };
  M.doiMat = function(id){ var d = M.dong(id); if(!d) return; var t = d.truoc; d.truoc = d.sau; d.sau = t; d.doan = false; M.veLai(); };
  M.boDong = function(id){ var d = M.dong(id); if(!d) return; M.boU(d.truoc); M.boU(d.sau); M.HANG = M.HANG.filter(function(x){ return x!==d; }); M.veLai(); };
  M.boHet = function(){ M.HANG.forEach(function(d){ M.boU(d.truoc); M.boU(d.sau); }); M.HANG = []; M.veLai(); };
  M.chonAnh = function(){
    var i = document.createElement('input'); i.type = 'file'; i.multiple = true; i.accept = 'image/*,.heic,.heif,.pdf,application/pdf';
    i.onchange = function(){ var fs = [].slice.call(i.files || []); if(fs.length) M.nhan(fs); }; i.click(); };
  M.cam = function(){ if(typeof moCamera==='function' && typeof coCamera==='function' && coCamera()) return moCamera({muc:'cccd', cb:function(ds){ M.nhan(ds); }});
    bao('Trình duyệt này không mở được camera trong app — chọn ảnh có sẵn.', 4); M.chonAnh(); };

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
    var theoMa = {}, theoSo = {};
    M.ds().forEach(function(k){ if(k.maKH) (theoMa[k.maKH] = theoMa[k.maKH] || []).push(k); [k.cccd, k.khoaCCCD].forEach(function(s){ s = M.so(s); if(s) (theoSo[s] = theoSo[s] || []).push(k); });
      if(!k.cccd && !k.khoaCCCD){ var s2 = (String(k.ten || '').match(/\d{9,12}/g) || []).pop(); if(s2) (theoSo[s2] = theoSo[s2] || []).push(k); } });
    var R = {them:[], bosung:[], khop:0, trung:[], daXoa:0, dung:{}};
    bo.forEach(function(g){ var ids = [g.pdf, g.truoc, g.sau].filter(Boolean).map(function(f){ return f.id; });
      if(ids.some(function(id){ return xoa[id]; })) return R.daXoa++;
      var k = ids.map(function(id){ return biet[id]; }).filter(Boolean)[0];
      if(!k){ var ung = []; if(g.ma) ung = (theoMa[g.ma] || []).slice(); if(g.so) (theoSo[g.so] || []).forEach(function(x){ if(ung.indexOf(x)<0) ung.push(x); });
        var trong = ung.filter(function(x){ return !x.driveId && !R.dung[x.id] && (x.khoiPhuc || !x.matTruoc); });   /* bản mới quét chưa lên Drive (còn ảnh trong máy) → không gắn file cũ */
        if(trong.length===1) k = trong[0];
        else if(ung.length){ R.trung.push({g:g, n:ung.length}); return; }
        else { R.them.push(g); var gia = {id:'moi'+R.them.length, driveId:'(mới)'}; if(g.ma) (theoMa[g.ma] = theoMa[g.ma] || []).push(gia); if(g.so) (theoSo[g.so] = theoSo[g.so] || []).push(gia); return; } }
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
      '<div class="sx-chan">'+GD.hang([GD.nut({chu:'Đóng', lenh:'scc.dongDung'})], true)+'</div>', true);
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
  M.CSS = '.scc-trang{max-width:1180px;padding:10px 12px 40px}.scc-trang h3{margin:4px 0 8px;font-size:calc(17px*var(--co))}'+
    '.scc-bao{margin:6px 0;padding:6px 10px;border-radius:8px;border:1px solid var(--vang);background:var(--vang-nen)}.scc-bao.do{border-color:var(--do);background:var(--do-nen)}'+
    '.scc-bang{width:100%;border-collapse:collapse;margin-top:8px}.scc-bang th,.scc-bang td{border-bottom:1px solid var(--vien);padding:5px 6px;vertical-align:top;text-align:left}'+
    '.scc-bang td:first-child,.scc-bang th:first-child{min-width:0;position:static;border-right:0;background:inherit}.scc-hang td:first-child{width:1%}.scc-bang th{font-size:calc(12px*var(--co));color:var(--chu-phu);font-weight:600}.scc-anh{width:150px}.scc-anh img{width:140px;height:88px;object-fit:contain;background:#0002;border-radius:6px;display:block}'+
    '.scc-anh .scc-nho{display:flex;gap:4px;margin-top:3px}.scc-anh .scc-nho button{padding:1px 6px}.scc-anh.canh img{outline:2px solid var(--vang)}'+
    '.scc-trong-o{width:140px;height:88px;border:1px dashed var(--vien);border-radius:6px;display:flex;align-items:center;justify-content:center;color:var(--chu-phu);font-size:12px}'+
    '.scc-o input{width:150px}.scc-o input.vang{border-color:var(--vang);background:var(--vang-nen)}.scc-kq{min-width:220px;max-width:330px}.scc-kq small{color:var(--chu-phu)}'+
    '.scc-ung{display:flex;flex-wrap:wrap;gap:4px;margin-top:4px}.scc-cu img{width:110px;height:69px;object-fit:contain;border-radius:6px;background:#0002;display:block}'+
    '.scc-loc{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:14px 0 4px}.scc-xem{display:flex;gap:12px;flex-wrap:wrap}.scc-xem figure{margin:0;flex:1 1 300px}'+
    '.scc-xem img{width:100%;max-height:60vh;object-fit:contain;background:#0002;border-radius:8px}.scc-xem figcaption{text-align:center;color:var(--chu-phu)}.scc-trong img{display:none}'+
    '.scc-dau{cursor:pointer}.scc-dang{margin:6px 0;color:var(--xanh-dam)}';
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
  /* danh sách CCCD đã lưu */
  M.dsHTML = function(){
    var KH = M.kh(), tim = sxChuan(M.tim || ''), dem = {tat:0, tt:0, vay:0, cxd:0}, ra = [];
    M.ds().forEach(function(k){ var so = M.so(k.cccd || k.khoaCCCD), r = k.maKH ? M.nguoi(k.maKH, null, so, '') : so ? M.tra({so:so}) : {khong:1};
      var nhom = r.khong || r.ds ? 'cxd' : (r.vai==='tt' || r.vai==='ttCu' || r.vai==='tp') ? 'tt' : 'vay'; dem.tat++; dem[nhom]++;
      if(M.loc!=='tat' && M.loc!==nhom) return;
      if(tim && sxChuan([k.ten, k.maKH, so, r.ten, r.ap, r.maTo, r.tenTo].join(' ')).indexOf(tim)<0) return;
      ra.push({k:k, r:r, so:so}); });
    ra.sort(function(a, b){ return String(b.k.gioQuet || b.k.taoLuc || '').localeCompare(String(a.k.gioQuet || a.k.taoLuc || '')); });
    var S = M.soRong(), coTT = 0; S.dsTT.forEach(function(x){ if(M.cua(x.ma, x.so)) coTT++; });
    var loc = '<div class="scc-loc"><b>Bản CCCD đã lưu</b>'+
      [['tat', 'Tất cả'], ['tt', 'Tổ trưởng'], ['vay', 'Hộ vay'], ['cxd', 'Chưa xác định']].map(function(x){ return GD.chip(x[1]+' ('+dem[x[0]]+')', M.loc===x[0], 'scc.loc', {v:x[0]}); }).join('')+
      GD.o({loai:'tim', gt:M.tim, ph:'Tìm tên, mã KH, CCCD, ấp, tổ…', lenh:'scc.tim', su:'input', id:'scc-tim'})+
      (S.nTT ? '<span class="nh nh-tim" title="Tổ trưởng theo Danh sách tổ mới nhất đã có bản CCCD">Tổ trưởng có CCCD: '+coTT+'/'+S.dsTT.length+'</span>' : '')+'</div>';
    var MAX = 300;
    return loc+(ra.length ? '<table class="scc-bang"><thead><tr><th>Mã KH / CCCD</th><th>Họ tên</th><th>Vai trò</th><th>Tổ · Ấp</th><th>Ngày quét</th><th>Lưu</th><th></th></tr></thead><tbody>'+
      ra.slice(0, MAX).map(function(x){ var k = x.k, r = x.r;
        return '<tr><td>'+M.h(k.maKH || x.so || '')+(k.maKH && x.so ? '<br><small>'+M.h(x.so)+'</small>' : '')+'</td><td>'+M.h(k.ten || (r.ten || ''))+(k.khoiPhuc ? ' <span class="nh nh-vang">♻</span>' : '')+'</td><td>'+M.vaiHTML(r)+'</td><td><small>'+M.noiHTML(r)+'</small></td>'+
          '<td>'+M.h(ngayVN(String(k.gioQuet || k.taoLuc || k.ngay || '').slice(0, 10)))+'</td><td>'+(k.driveId ? '☁' : '💻')+'</td><td>'+GD.nut({chu:'👁', lenh:'scc.xem', du:{id:k.id}, tit:'Xem ảnh'})+'</td></tr>'; }).join('')+'</tbody></table>'+
      (ra.length>MAX ? '<div class="sx-hd">Hiện '+MAX+'/'+ra.length+' bản — gõ ô tìm để lọc.</div>' : '') : '<div class="rong">Chưa có bản CCCD nào'+(M.loc!=='tat' || tim ? ' khớp bộ lọc' : '')+'.</div>'); };
  M.html = function(){
    var bao1 = [];
    if(M.canhBao) bao1.push('<div class="scc-bao do">⚠ Danh sách CCCD trong máy ít hơn lần trước <b>'+(M.canhBao.cu-M.canhBao.nay)+'</b> bản ('+M.canhBao.cu+' → '+M.canhBao.nay+'). Bấm <b>☁ Dựng lại từ Drive</b> để lấy lại. '+GD.nut({chu:'Đã kiểm — bỏ báo', lenh:'scc.daKiem'})+'</div>');
    if(M.NK.length && Date.now()-new Date(M.NK[0].luc).getTime()<7*864e5) bao1.push('<div class="scc-bao">🛡 '+M.h(ngayVN(M.NK[0].luc.slice(0, 10)))+': đã giữ lại '+M.NK[0].n+' bản scan mà máy khác gửi lệnh xóa không qua Thùng rác.</div>');
    if(!M.soDs()) bao1.push('<div class="scc-bao">Chưa nạp Danh sách tổ — chưa nhận ra tổ trưởng (Nạp &amp; KT).</div>');
    if(KHO.coDanhBa && !KHO.coDanhBa()) bao1.push('<div class="scc-bao">Chưa nạp Mẫu 31 — chưa tra được hộ vay (Nạp &amp; KT).</div>');
    else if(!M.coDauNam()) bao1.push('<div class="scc-bao">Chưa có Mẫu 31 kỳ 31/12/'+(new Date().getFullYear()-1)+' trên máy — người tất toán trong năm có thể không tra ra; vẫn tra theo các kỳ đã nạp.</div>');
    var hang = M.HANG.length ? '<table class="scc-bang scc-hang"><thead><tr><th></th><th>Mặt trước</th><th>Mặt sau</th><th>Số CCCD · Họ tên</th><th>Kết quả</th><th>Bản cũ</th><th></th></tr></thead><tbody>'+M.HANG.map(M.dongHTML).join('')+'</tbody></table>' : '';
    return '<h3>🪪 Scan CCCD</h3>'+bao1.join('')+
      GD.hang([GD.nut({chu:'🖼 Chọn ảnh có sẵn', lenh:'scc.chonAnh', chinh:!M.HANG.length, tit:'Chọn nhiều ảnh / PDF — tự cắt, đọc số, ghép 2 mặt'}), GD.nut({chu:'📷 Webcam / camera', lenh:'scc.cam', tit:'Chụp bằng webcam gắn ngoài hoặc camera máy — chụp mặt trước rồi mặt sau, nhiều người, xong bấm Xong'}),
        GD.nut({chu:'☁ Dựng lại từ Drive', lenh:'scc.dung', tit:'Đọc thư mục CCCD + Scan chờ sắp xếp trên Drive, thêm / bổ sung bản còn thiếu (chỉ đọc Drive)'})].concat(M.HANG.length ? [GD.nut({chu:M.chuLuu(), lenh:'scc.luu', chinh:1}), GD.nut({chu:'Bỏ hết', lenh:'scc.boHet'})] : []))+
      (M.dang ? '<div class="scc-dang" id="scc-dang">'+M.h(M.dang)+'</div>' : '')+hang+M.dsHTML(); };
  M.veTab = function(e){ M.css(); var dau = !M.SO;
    if(dau) M.napSo().then(function(){ M.veLai(); });
    e.innerHTML = '<div class="scc-trang">'+M.html()+'</div>';
    M.HANG.forEach(M.napCu);
    if(!e.__scc){ e.__scc = 1; e.addEventListener('keydown', function(ev){ var t = ev.target; if(ev.key!=='Enter' || !t || !t.classList || !(t.classList.contains('scc-so') || t.classList.contains('scc-ten'))) return;
      ev.preventDefault(); var d = M.dong(t.getAttribute('data-id')); if(d){ M.traDong(d); M.capNhat(d); }
      var tiep = M.HANG.filter(function(x){ return !x.tra || x.tra.khong || x.tra.ds; }).filter(function(x){ return x!==d; })[0], o = tiep && document.querySelector('.scc-so[data-id="'+tiep.id+'"]'); if(o) o.focus(); }); } };
  M.HEN = null;
  GD.dangKy('scc', {chonAnh:function(){ M.chonAnh(); }, cam:function(){ M.cam(); }, dung:function(){ M.dung(); }, apDung:function(){ M.apDung(); }, dongDung:function(){ M.KH = null; dongHop(); },
    luu:function(){ M.luu(); }, boHet:function(){ M.boHet(); }, boDong:function(el){ M.boDong(el.getAttribute('data-id')); },
    chinh:function(el){ M.chinh(el.getAttribute('data-id'), el.getAttribute('data-mat')); }, xoay:function(el){ M.xoay(el.getAttribute('data-id'), el.getAttribute('data-mat')); }, doiMat:function(el){ M.doiMat(el.getAttribute('data-id')); },
    tich:function(el){ var d = M.dong(el.getAttribute('data-id')); if(d){ d.chon = !!el.checked; M.capNhat(d); } },
    giu:function(el){ var d = M.dong(el.getAttribute('data-id')); if(d){ d.giu = el.getAttribute('data-v'); M.capNhat(d); } },
    so:function(el){ var d = M.dong(el.getAttribute('data-id')); if(!d) return; d.so = M.so(el.value); el.classList.toggle('vang', !(d.so.length===12 || d.so.length===9));
      if(d.so.length===12 || d.so.length===9 || d.so.length===10 || !d.so){ M.traDong(d); M.capNhat(d); } },
    ten:function(el){ var d = M.dong(el.getAttribute('data-id')); if(!d) return; d.tenGo = el.value; if(d.so) return;
      clearTimeout(M.HEN); M.HEN = setTimeout(function(){ M.traDong(d); M.capNhat(d); }, 400); },
    chon:function(el){ var d = M.dong(el.getAttribute('data-id')); if(!d) return; var ma = el.getAttribute('data-ma'), so = el.getAttribute('data-so'), S = M.soRong();
      d.tra = M.nguoi(ma, !ma && so ? S.ttSo[so] : null, so, 'anh chọn'); if(!d.so && d.tra.so) d.so = d.tra.so; d.cu = M.cu(d);
      var o = document.querySelector('.scc-so[data-id="'+d.id+'"]'); if(o) o.value = d.so; M.capNhat(d); },
    loc:function(el){ M.loc = el.getAttribute('data-v'); M.veLai(); },
    tim:function(el){ M.tim = el.value; clearTimeout(M.HEN); M.HEN = setTimeout(function(){ M.veLai(); var o = document.getElementById('scc-tim'); if(o){ o.focus(); var n = o.value.length; try{ o.setSelectionRange(n, n); }catch(e){} } }, 300); },
    xem:function(el){ M.xem(el.getAttribute('data-id')); }, daKiem:function(){ M.ghiDem(); M.veLai(); }});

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
