/* ===== 3.684 (anh 22/12 duyệt rà soát Scan cũ ↔ Scan CCCD — mục A2 "Rà CCCD đã lưu hàng loạt + thẻ hết hạn", "em code và gộp theo đề xuất"):
   SCAN CCCD — 🔎 RÀ ĐỌC LẠI HÀNG LOẠT · CẢNH BÁO TỪ THẺ. Gắn vào SCC (js/99n, nạp trước). ES5. Cắm rút: bỏ dòng <script> → mất chip 🔎 Cần rà + lệnh rà, phần khác không đổi.
   - ⋯ › 🔎 Rà đọc lại: đọc số trên ảnh 2 mặt (QR / 3 dòng mã máy đọc — docCCCD) cho các bản chưa đọc (hoặc tất cả), ghi k.cccdDoc; có nút Dừng.
   - Mỗi bản (k.cccdDoc) → o.ra = các cảnh báo (như 🔎 Rà của tab Scan cũ js/42, bản gọn):
       ⏰ thẻ hết hạn (hạn in trên thẻ hoặc tính theo mốc tuổi 14/25/40/60 từ ngày sinh + ngày cấp; CMND 9 số hết hiệu lực từ 01/01/2025)
       · số đọc trên thẻ khác số đã lưu · số trên thẻ là của mã KH khác (Mẫu 31) · Mẫu 31 còn số CMND cũ · Mẫu 31 ghi số khác thẻ.
   - Chip 🔎 Cần rà (n) · huy hiệu ⏰ / 🔎 sau họ tên (rê chuột xem lý do). Chỉ báo — anh sửa bằng ✏ hoặc trên hệ thống. ===== */
(function(M){
  if(!M) return;
  var so = function(s){ return String(s || '').replace(/\D/g, ''); }, ngVN = function(iso){ return /^\d{4}-\d\d-\d\d$/.test(iso) ? iso.slice(8)+'/'+iso.slice(5, 7)+'/'+iso.slice(0, 4) : iso; };
  /* hạn thẻ (ISO) từ kết quả đọc */
  M.raHan = function(r){ if(!r) return ''; var s = so(r.cccd);
    if(s.length===9) return '2025-01-01';
    if(r.han && /^\d{4}-\d\d-\d\d$/.test(r.han)) return r.han;
    var iso = function(v){ var x = M.ngay8 ? M.ngay8(v) : ''; return x ? x.slice(0, 4)+'-'+x.slice(4, 6)+'-'+x.slice(6) : ''; }, ns = iso(r.ns), nc = iso(r.ncap);
    if(!ns || !nc || typeof toCCCDHan0!=='function') return '';
    var h = toCCCDHan0(s || '000000000000', ns, nc); return h && h.den ? h.den : ''; };
  M.raCua = function(k){ var r = k.cccdDoc || k.raDoc, ra = [], het = false; if(!r || !r.cccd) return {ds:ra};
    var s = so(r.cccd), cm = so(r.cmnd), luu = so(k.cccd || k.khoaCCCD), KH = M.kh(), c = k.maKH ? KH[k.maKH] : null, mc = c ? so(c.cccd) : '';
    var han = M.raHan(r), hom = typeof ngayISO==='function' && typeof nay==='function' ? ngayISO(nay()) : new Date().toISOString().slice(0, 10);
    if(han && han<hom){ het = true; ra.push('⏰ thẻ hết hạn từ '+ngVN(han)); }
    if(luu && s!==luu && cm!==luu) ra.push('số đọc trên thẻ '+s+' khác số đã lưu '+luu);
    var m2 = KHO.timCCCD ? KHO.timCCCD(s) || '' : ''; if(k.maKH && m2 && m2!==k.maKH) ra.push('số trên thẻ là của mã KH '+m2+' (Mẫu 31), bản lưu ghi '+k.maKH);
    else if(mc && mc!==s){ if(cm && mc===cm) ra.push('Mẫu 31 còn số CMND cũ '+mc+' — cần cập nhật số CCCD '+s+' trên hệ thống'); else ra.push('Mẫu 31 ghi số '+mc+', thẻ là '+s); }
    return {ds:ra, het:het}; };
  var cuTT = M.thongTin;
  M.thongTin = function(k){ var o = cuTT.apply(this, arguments); if(o && k){ var x = M.raCua(k); o.ra = x.ds; o.raHet = x.het; } return o; };
  M.chipRa = function(c, d){ return d.ra || M.loc==='ra' ? c('ra', '🔎 Cần rà', d.ra || 0, 'cam', 'Đọc lại thẻ thấy: hết hạn · lệch số với bản lưu / Mẫu 31 · Mẫu 31 còn CMND cũ — rê chuột lên ⏰ / 🔎 ở dòng để xem') : ''; };
  M.menuRa = function(){ var n = M.ds().filter(function(k){ return !(k.cccdDoc && k.cccdDoc.cccd); }).length;
    return '<button data-lenh="scc.raChay" data-v="">🔎 Rà đọc lại bản chưa đọc ('+n+')</button><button data-lenh="scc.raChay" data-v="1">🔎 Rà đọc lại tất cả ('+M.ds().length+')</button>'+
      (typeof sxDonAnhTai==='function' && typeof sxDsAnhTai==='function' && sxDsAnhTai().length ? '<button data-lenh="scc.donAnh" title="Ảnh 2 mặt máy này tải từ Drive để xem / in → xóa bản trong máy cho nhẹ; Drive vẫn giữ">🧹 Dọn ảnh tải về ('+sxDsAnhTai().length+')</button>' : ''); };   /* 3.686: chuyển từ 🔎 Rà cũ (js/42 đã gỡ) */
  /* đọc lại số trên ảnh — lần lượt, có nút Dừng */
  M.raChay = function(tat){
    if(typeof docCCCD!=='function' || typeof sxAnhDoc!=='function') return baoLoi('Thiếu bộ đọc CCCD.');
    var ds = M.ds().filter(function(k){ return tat || !(k.cccdDoc && k.cccdDoc.cccd); }), n = ds.length, doc = 0, khong = 0, i = 0;
    if(!n) return bao('Các bản đều đã đọc số — bấm "Rà đọc lại tất cả" nếu cần đọc lại.', 4);
    if(typeof QUET!=='undefined') QUET.dung = false;
    batChay(false, '🔎 Đang rà 0/'+n+'…', true);
    var mot = function(k){ return sxAnhDoc(k).then(function(b){ if(!b || (!b[0] && !b[1])) return null; return docCCCD(b[0], b[1]); })
      .then(function(r){ if(r && r.cccd){ k.cccdDoc = typeof sxGhiDoc==='function' ? sxGhiDoc(r) : r; if(r.cmnd) k.cmnd = r.cmnd; doc++; } else khong++; }, function(){ khong++; }); };
    return ds.reduce(function(p, k){ return p.then(function(){ if(typeof QUET!=='undefined' && QUET.dung) return;
      i++; if(typeof dangLamChu==='function') dangLamChu('🔎 Đang rà '+i+'/'+n+'…');
      return (typeof nhuongMay==='function' ? nhuongMay() : Promise.resolve()).then(function(){ return mot(k); }).then(function(){ if(i%10===0 && typeof luu==='function') luu(); }); }); }, Promise.resolve())
      .then(function(){ tatChay(); if(typeof luu==='function') luu(); var dung = typeof QUET!=='undefined' && QUET.dung; if(typeof QUET!=='undefined') QUET.dung = false;
        var R = M.tinh(), can = R.dem.ra || 0; if(can) M.loc = 'ra'; M.veDs();
        bao((dung ? 'Đã dừng · ' : '')+'Rà '+i+'/'+n+' bản: đọc được '+doc+(khong ? ', chưa đọc được '+khong+' (ảnh mờ / chưa có ảnh trong máy)' : '')+' · '+(can ? can+' bản cần xem (chip 🔎 Cần rà).' : 'không thấy gì cần xem.'), 8); },
        function(er){ tatChay(); baoLoi('Rà lỗi: '+(er && er.message || er)); }); };
  /* 3.690 (anh 23/12: Scan CCCD 692 dòng "Chưa xác định" — "… - Mặt trước / Mặt sau / CCCD"): dòng Lập chỉ mục (bản trước 3.690) tạo từ từng file Drive trong thư mục CCCD,
     chưa có mã KH → gỡ khỏi danh sách của app; file Drive giữ nguyên, bản thật không đụng */
  M.thua = function(){ return M.ds().filter(function(k){ return k.tuDrive && /^Lập chỉ mục/.test(k.canCu || '') && !k.maKH; }); };
  M.baoThua = function(){ var n = M.thua().length; if(!n) return '';
    return '<div class="sl-bao vang" style="margin:0 0 8px">⚠ <b>'+n+'</b> dòng thừa do Lập chỉ mục tạo từ từng file trên Drive (ảnh mặt trước / sau, PDF — chưa có mã KH). '+
      '<button class="nho xau" data-lenh="scc.goThua">🧹 Gỡ '+n+' dòng</button> <small>File trên Drive giữ nguyên; bản đã khai (có mã KH) không đụng.</small></div>'; };
  M.goThua = function(){ var ds = M.thua(); if(!ds.length) return bao('Không có dòng thừa.', 3);
    hoi('Gỡ '+ds.length+' dòng thừa khỏi Scan CCCD?', 'Chỉ gỡ khỏi danh sách của app. File trên Drive giữ nguyên, không đổi tên, không dời. Bản đã có mã KH không bị đụng.', 'Gỡ '+ds.length+' dòng', function(){
      var bay = new Date().toISOString(), bo = {}; D.daXoaHan = D.daXoaHan || [];
      ds.forEach(function(k){ bo[k.id] = 1; D.daXoaHan.push({id:k.id, driveId:'', luc:bay}); delete M.V.chon[k.id]; });   /* dấu xóa không driveId — máy khác bỏ theo, Drive không đụng */
      D.scan = (D.scan || []).filter(function(k){ return !bo[k.id]; }); if(typeof HS!=='undefined') HS.ds = D.scan;
      luu(); M.veDs(); bao('Đã gỡ '+ds.length+' dòng thừa (Drive giữ nguyên).', 4); }); };
  GD.dangKy('scc', {raChay:function(el){ M.raChay(!!el.getAttribute('data-v')); }, donAnh:function(){ if(typeof sxDonAnhTai==='function') sxDonAnhTai(); }, goThua:function(){ M.goThua(); }});
})(typeof SCC!=='undefined' ? SCC : null);
