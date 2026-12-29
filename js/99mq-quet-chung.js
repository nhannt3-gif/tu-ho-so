/* ===== 3.674 (anh 21/12/2026 "anh muốn scan cccd này sẽ gọi tab scan khi cần scan" · "Scan CCCD chỉ là nghiệp vụ quản lý, lưu trữ cccd"):
   QUET — DỊCH VỤ QUÉT CHUNG. Chỉ quét + xử lý ảnh rồi TRẢ ẢNH cho nơi gọi; không lưu, không đặt tên, không tra khách (việc của nơi gọi).
   - QUET.mo({loai:['cccd','photo','ky'], tieuDe, xong:function(ds){…}, tienDo:function(i, n){…}}) → hộp "Quét gì?" (loại × nguồn, nhớ lần trước trên máy)
       → camera / webcam rời (màn camera của Scan, nhớ camera) hoặc ảnh có sẵn (chọn nhiều, ảnh / PDF) → xử lý → xong(ds).
   - Mỗi phần tử ds: {id, ten, loai, goc (ảnh gốc), b (ảnh đã cắt — Blob JPG), q (thông số cắt: khung, tin, xoay, loc), mat ('truoc' | 'sau'), to (số thứ tự tờ — bản photo: 2 thẻ cùng tờ)}.
   - QUET.xuLy(files, loai, tienDo) → Promise ds (không hộp) · QUET.chinh(it, xong) màn kéo 4 góc · QUET.xoay(it) xoay 180° · QUET.lam(it, x) cắt lại.
   - Gom các hàm Scan đang chạy (QTL.anh, XLN.lam, sxChiaDoi tách tờ photo, moManCG, moCamera, qcTrangPDF) — không sửa chúng.
   - ✍ Chữ ký: hiện mờ "bản sau" (anh 21/12: chữ ký gắn theo người làm ở bản sau). Tab Scan cũ chưa đổi; bản dựng lại tab Scan sẽ là giao diện của gói này.
   ES5, 1 không gian tên; cắm rút: bỏ dòng <script> → Scan CCCD báo "thiếu dịch vụ quét". ===== */
var QUET = (function(){
  var M = {KHOA:'tuhoso_quet_chon', O:null};
  M.LOAI = {cccd:{ic:'🪪', ten:'CCCD', mo:'2 mặt, đúng khổ thẻ'}, photo:{ic:'🗎', ten:'Bản photo CCCD', mo:'2 mặt trên 1 tờ — app tách ra'},
    ky:{ic:'✍', ten:'Chữ ký', mo:'bản sau — gắn chữ ký theo người', tat:1}, tailieu:{ic:'📄', ten:'Tài liệu', mo:'giấy A4 — dùng tab Scan', tat:1}};
  M.nho = function(){ try{ return JSON.parse(localStorage.getItem(M.KHOA) || 'null') || {}; }catch(e){ return {}; } };
  M.ghiNho = function(o){ try{ localStorage.setItem(M.KHOA, JSON.stringify(o)); }catch(e){} };
  /* ---------- hộp "Quét gì?" ---------- */
  M.mo = function(o){
    o = o || {}; var ds = (o.loai || ['cccd', 'photo']).filter(function(k){ return M.LOAI[k]; }), nho = M.nho();
    var loai = ds.indexOf(nho.loai)>=0 && !M.LOAI[nho.loai].tat ? nho.loai : ds.filter(function(k){ return !M.LOAI[k].tat; })[0];
    M.O = {o:o, ds:ds, loai:loai, nguon:nho.nguon || 'anh'}; M.veHop(); };
  M.veHop = function(){ var X = M.O; if(!X) return;
    var nut = function(k, ic, tn, mt){ return '<button class="'+(X.nguon===k ? 'bat' : '')+'" data-lenh="quet.nguon" data-v="'+k+'"><span class="ic">'+ic+'</span><span class="tn">'+tn+'</span><span class="mo-ta">'+mt+'</span></button>'; };
    moHop('<div class="hop-tit">'+coChuHTML(X.o.tieuDe || 'Quét gì?')+'</div><div class="sc-loai">'+X.ds.map(function(k){ var x = M.LOAI[k];
        return '<button class="'+(k===X.loai ? 'bat' : '')+(x.tat ? ' quet-tat' : '')+'" data-lenh="quet.loai" data-v="'+k+'"'+(x.tat ? ' disabled title="Chưa dùng ở đây"' : '')+'><b>'+x.ic+' '+x.ten+'</b><small>'+x.mo+'</small></button>'; }).join('')+'</div>'+
      '<div class="hop-tit" style="margin-top:10px">Lấy từ đâu?</div><div class="nguon">'+nut('cam', '📷', 'Camera / máy quét', 'Webcam rời hoặc camera máy')+nut('anh', '🖼', 'Ảnh có sẵn', 'Chọn nhiều ảnh hoặc PDF')+'</div>'+
      '<div class="hang-nut" style="margin-top:12px"><button class="nho" data-lenh="hop.dong">Thôi (Esc)</button></div>');
    var h = document.getElementById('hop-in'); if(h) h.classList.add('quet-hop'); };
  M.chonLoai = function(k){ if(!M.O || !M.LOAI[k] || M.LOAI[k].tat) return; M.O.loai = k; M.veHop(); };
  M.chonNguon = function(n){ var X = M.O; if(!X) return; X.nguon = n; M.ghiNho({loai:X.loai, nguon:n}); dongHop();
    var chay = function(fs){ fs = [].slice.call(fs || []); if(!fs.length) return;
      return M.xuLy(fs, X.loai, X.o.tienDo).then(function(ds){ if(X.o.xong) X.o.xong(ds, {loai:X.loai, nguon:n, soFile:fs.length}); }); };
    if(n==='cam'){ if(typeof moCamera==='function' && typeof coCamera==='function' && coCamera()) return moCamera({muc:'cccd', cb:chay});
      bao('Trình duyệt này không mở được camera trong app — chọn ảnh có sẵn.', 4); }
    M.chonFile(chay); };
  M.chonFile = function(cb){ var i = document.createElement('input'); i.type = 'file'; i.multiple = true; i.accept = 'image/*,.heic,.heif,.pdf,application/pdf';
    i.onchange = function(){ cb(i.files); }; i.click(); };
  /* ---------- xử lý ---------- */
  M.cv = function(it){ return typeof QTL!=='undefined' ? QTL.anh(it.goc, it.id) : anhTuBlob(it.goc).then(function(im){ var c = document.createElement('canvas'); c.width = im.width; c.height = im.height; c.getContext('2d').drawImage(im, 0, 0); return c; }); };
  M.cat = function(cv, x, tuDong){ return typeof XLN!=='undefined' ? XLN.lam(cv, x, tuDong, 0.9) : canvasRaBlob(xuLyTuAnh(cv, x, tuDong), 0.9); };
  M.ghiQ = function(it, x){ it.q = {khung:x.khung, tin:x.tin, xoay:x.xoay || 0, mat:x.mat, loc:x.loc}; };
  /* 3.683 (anh 22/12 duyệt rà soát Scan cũ ↔ mới, mục A1): PDF đọc MỌI trang (tối đa 40) — 🪪 CCCD: mỗi trang dò 1–2 thẻ trên nền trắng (scDoThe js/81,
     như tab Scan cũ), không dò được → nguyên trang; 🗎 Bản photo: mỗi trang 1 tờ. Trước: chỉ trang 1. → [{goc, to}] */
  M.trangPDF = function(f, loai, to){
    if(typeof PDFA==='undefined' || typeof sanSangPDF!=='function') return (typeof qcTrangPDF==='function' ? qcTrangPDF(f) : Promise.resolve(null)).then(function(g){ return g ? [{goc:g, to:to}] : []; });
    return xongTV.then(function(){ if(!sanSangPDF()) throw new Error('Chưa tải được bộ đọc PDF'); return f.arrayBuffer(); }).then(function(ab){ return PDFA.mo(ab); }).then(function(doc){
      var n = Math.min(doc.numPages || 1, 40), ra = [], p = Promise.resolve();
      for(var so = 1; so<=n; so++) p = p.then(function(so){ return PDFA.veTrang(doc, so, {rong:2000, toiDa:4}).then(function(c){
        var the = loai==='cccd' && typeof scDoThe==='function' ? scDoThe(c) : null, ds = the && the.length ? the : [c];
        return ds.reduce(function(p2, x){ return p2.then(function(){ return canvasRaBlob(x, 0.92).then(function(b){ ra.push({goc:b, to:n>1 ? to+'-'+so : to}); }); }); }, Promise.resolve()); }); }.bind(null, so));
      return p.then(function(){ return ra; }); }); };
  /* 1 file → [phần tử]; bản photo → tách 2 thẻ (sxChiaDoi js/51), lọc Photo rõ */
  M.mot = function(f, loai, to){
    var laPdf = /pdf$/i.test(f.type || '') || /\.pdf$/i.test(f.name || '');
    return (laPdf ? M.trangPDF(f, loai, to) : Promise.resolve([{goc:f, to:to}])).then(function(tr){
      if(!tr.length) throw new Error('Không mở được file '+(f.name || ''));
      return tr.reduce(function(p, t){ return p.then(function(ra){
        return (loai==='photo' && typeof sxChiaDoi==='function' ? sxChiaDoi(t.goc).catch(function(){ return [t.goc]; }) : Promise.resolve([t.goc]))
          .then(function(g){ return ra.concat(g.map(function(x, j){ return {goc:x, to:t.to, j:j}; })); }); }); }, Promise.resolve([])); })
      .then(function(ds){ return ds.reduce(function(p, o, j){ var goc = o.goc; j = o.j; return p.then(function(ra){
        var it = {id:idMoi(), ten:f.name || '', loai:loai, goc:goc, to:o.to, viTri:j};
        return M.cv(it).then(function(cv){ var x = {che:'the'}; if(loai==='photo') x.loc = 'photo';
          return M.cat(cv, x, true).then(function(b){ it.b = b; M.ghiQ(it, x); it.mat = x.mat || (loai==='photo' ? (j ? 'sau' : 'truoc') : 'truoc'); ra.push(it); return ra; }); }); }); }, Promise.resolve([])); }); };
  M.xuLy = function(files, loai, tienDo){
    files = [].slice.call(files || []); var ra = [], i = 0, n = files.length; loai = loai || 'cccd';
    if(tienDo) tienDo(0, n);
    return files.reduce(function(p, f, to){ return p.then(function(){ return typeof nhuongMay==='function' ? nhuongMay() : null; }).then(function(){ return M.mot(f, loai, to); })
      .then(function(ds){ ra = ra.concat(ds); }, function(er){ console.warn('QUET đọc ảnh', er); })
      .then(function(){ i++; if(tienDo) tienDo(i, n); }); }, Promise.resolve()).then(function(){ return ra; }); };
  /* ---------- chỉnh lại 1 ảnh ---------- */
  M.lam = function(it, x){ return M.cv(it).then(function(cv){ if(it.loai==='photo' && !x.loc) x.loc = 'photo'; return M.cat(cv, x, false); })
    .then(function(b){ it.b = b; M.ghiQ(it, x); return it; }); };
  M.xoay = function(it){ var q = it.q || {}; return M.lam(it, {che:'the', khung:q.khung, tin:q.tin, xoay:((q.xoay || 0)+180)%360, xoayTay:true, loc:q.loc}); };
  M.chinh = function(it, xong){ if(typeof moManCG!=='function') return;
    M.cv(it).then(function(cv){ var k = (it.q && it.q.khung) || khungMacDinh(cv, 'the');
      CG = {im:cv, che:'the', goc:xepGoc4(k.map(function(p){ return [p[0], p[1]]; })), keo:-1, tra:function(g, th){
        var x = {che:'the', khung:g, tin:1, xoayTay:false, loc:it.q && it.q.loc}; if(th) x.thang = true;
        batChay(true, 'Đang cắt lại…');
        M.lam(it, x).then(function(){ tatChay(); if(xong) xong(it); }, function(er){ tatChay(); baoLoi('Không cắt lại được: '+(er && er.message || er)); }); }};
      moManCG('thẻ'); }).catch(function(er){ baoLoi('Không mở được màn chỉnh khung: '+(er && er.message || er)); }); };
  GD.dangKy('quet', {loai:function(el){ M.chonLoai(el.getAttribute('data-v')); }, nguon:function(el){ M.chonNguon(el.getAttribute('data-v')); }});
  (function(){ if(document.getElementById('quet-css')) return; var s = document.createElement('style'); s.id = 'quet-css';
    s.textContent = '.quet-hop .sc-loai button.quet-tat{opacity:.45;cursor:not-allowed}'; document.head.appendChild(s); })();
  return M;
})();
