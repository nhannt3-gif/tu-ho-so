/* ===== 3.658 (anh 14/12/2026: "dùng tính năng của bên scan" → "em nên làm chức năng quét riêng, rồi chỗ nào cần cứ gọi"): QTL — QUÉT TÀI LIỆU DÙNG CHUNG.
   Bọc NGUYÊN bộ xử lý của Scan (js/13 xuLyTuAnh: tìm khung tờ giấy → nắn phối cảnh → xoay chữ đứng → làm thẳng → lọc theo Cài đặt › Scan)
   và màn kéo 4 góc có kính lúp (js/12 moManCG, móc CG.tra). Không viết thuật toán mới. Chỗ nào cần quét thì gọi:
     QTL.chup({muc, tieu}, cb)        mở camera chế độ 📄 Tài liệu (có nút đổi 🖼 Ảnh thường) → cb(files) — file đã cắt lọc mang file._qtl = {goc, q}
     QTL.chuan(files)                 ảnh → Promise<files đã cắt lọc> (lỗi ảnh nào thì giữ nguyên ảnh đó)
     QTL.lam(goc, q, doi)             cắt lại từ ẢNH GỐC theo thông số q (doi(q, cv) chỉnh trước) → Promise<{b, q}> — không giảm chất lượng
     QTL.chinh(goc, q, tra)           màn kéo 4 góc của Scan → tra(q mới) · QTL.gui(blob, ten) chia sẻ (Zalo…) · QTL.chep(promiseBlob) chép ảnh (dán Zalo PC)
   q = {khung, tin, xoay, xoayTay, xoayTuDong, thang, loc} — lưu kèm nơi gọi để cắt lại. Ảnh ra: JPG 0,9, khổ A4 cạnh dài 1754 px.
   ES5, 1 không gian tên; cắm rút: bỏ dòng <script> → nơi gọi tự về ảnh thường (kiểm typeof QTL). */
var QTL = (function(){
  var M = {CANH:2000, CL:0.9, nho:null};
  M.co = function(){ return typeof xuLyTuAnh==='function' && typeof anhTuBlob==='function' && typeof canvasRaBlob==='function'; };
  /* ảnh làm việc: cạnh dài ≤ 2000 px, luôn qua khung vẽ (tọa độ khung 4 góc cố định theo ảnh này); nhớ 1 ảnh gần nhất */
  M.anh = function(b, khoa){
    if(khoa && M.nho && M.nho.khoa===khoa) return Promise.resolve(M.nho.cv);
    return anhTuBlob(b).then(function(im){
      var k = Math.min(1, M.CANH/Math.max(im.width, im.height)), c = document.createElement('canvas');
      c.width = Math.round(im.width*k); c.height = Math.round(im.height*k); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
      if(khoa) M.nho = {khoa:khoa, cv:c}; return c; }); };
  M.sao = function(q){ var x = {}; for(var k in (q || {})) if(Object.prototype.hasOwnProperty.call(q, k)) x[k] = q[k]; return x; };
  M.xuLy = function(cv, q){ var x = M.sao(q); x.che = 'tailieu';
    return (typeof XLN!=='undefined' ? XLN.lam(cv, x, !x.khung, M.CL) : canvasRaBlob(xuLyTuAnh(cv, x, !x.khung), M.CL)).then(function(b){   /* 3.661: luồng nền */ return {b:b, q:{khung:x.khung, tin:x.tin, xoay:x.xoay || 0, xoayTay:!!x.xoayTay, xoayTuDong:!!x.xoayTuDong, thang:x.thang, loc:x.loc}}; }); };
  M.nghi = function(){ return typeof nhuongMay==='function' ? nhuongMay() : new Promise(function(r){ setTimeout(r, 0); }); };
  M.chay = function(on, t){ if(on){ if(typeof batChay==='function') batChay(true, t || 'Đang cắt viền, nắn thẳng, lọc giấy trắng…'); } else if(typeof tatChay==='function') tatChay(); };
  M.chuan = function(ds){
    if(!M.co()) return Promise.resolve(ds);
    var ra = []; M.chay(true);
    return ds.reduce(function(p, f){ return p.then(M.nghi).then(function(){ return M.anh(f); }).then(function(cv){ return M.xuLy(cv, null); }).then(function(r){
        var nf = new File([r.b], String(f.name || 'anh').replace(/\.[a-z0-9]{2,5}$/i, '')+'.jpg', {type:'image/jpeg'}); nf._qtl = {goc:f, q:r.q}; ra.push(nf); },
      function(er){ console.warn('QTL chuan', er); ra.push(f); }); }, Promise.resolve())
      .then(function(){ M.chay(false); return ra; });
  };
  /* goc: Blob ảnh gốc (khoa = mã để nhớ ảnh làm việc) */
  M.lam = function(goc, q, doi, khoa){ var cv0;
    M.chay(true);
    return M.anh(goc, khoa).then(function(cv){ cv0 = cv; var x = M.sao(q); if(doi) doi(x, cv); return M.xuLy(cv, x); })
      .then(function(r){ M.chay(false); return r; }, function(er){ M.chay(false); throw er; }); };
  M.chinh = function(goc, q, tra, khoa){
    if(typeof moManCG!=='function') return Promise.reject(new Error('Chưa có màn chỉnh khung'));
    return M.anh(goc, khoa).then(function(cv){
      var k = q && q.khung; if(!k){ var t = timKhungGiay(cv); k = t ? t.goc : khungMacDinh(cv, 'tailieu'); }
      CG = {im:cv, che:'tailieu', goc:xepGoc4(k.map(function(p){ return [p[0], p[1]]; })), keo:-1,
        tra:function(g, th){ var x = M.sao(q); x.khung = g; x.tin = 1; x.xoayTay = false; x.xoayTuDong = false; x.xoay = 0; if(th) x.thang = true; tra(x); }};
      moManCG('tờ giấy'); });
  };
  /* camera chế độ Tài liệu (js/12c moCamera, chonTL) — không có camera trong trình duyệt → chọn ảnh / camera máy rồi cắt lọc */
  M.chup = function(o, cb){ o = o || {};
    var tra = function(ds, x){ if(x && x.taiLieu===false) cb(ds); else M.chuan(ds).then(cb); };
    if(typeof coCamera==='function' && coCamera() && typeof moCamera==='function' && !o.chonFile) return moCamera({muc:o.muc || 'ghichu', cb:tra, chonTL:true});
    var i = document.createElement('input'); i.type = 'file'; i.accept = 'image/*'; i.capture = 'environment';
    i.onchange = function(){ var ds = Array.prototype.slice.call(i.files || []); if(ds.length) M.chuan(ds).then(cb); }; i.click();
  };
  /* ---- gửi / chép ảnh (gửi tổ trưởng qua Zalo) ---- */
  M.coGui = function(){ try{ return !!(navigator.canShare && navigator.canShare({files:[new File([''], 'a.jpg', {type:'image/jpeg'})]})); }catch(e){ return false; } };
  M.coChep = function(){ return !!(navigator.clipboard && navigator.clipboard.write && typeof ClipboardItem!=='undefined'); };
  M.gui = function(pb, ten){ return Promise.resolve(pb).then(function(b){ return navigator.share({files:[new File([b], ten, {type:b.type || 'image/jpeg'})], title:ten}); })
    .catch(function(er){ if(er && er.name==='AbortError') return; baoLoi('Không gửi được: '+(er && er.message || er)); }); };
  /* 3.663: gửi nhiều ảnh 1 lần (điện thoại → bảng chia sẻ, Zalo nhận nhiều ảnh); máy không chia sẻ được nhiều file → tải về từng file */
  M.guiNhieu = function(ds, tieu){
    var co = false; try{ co = !!(navigator.canShare && navigator.canShare({files:ds})); }catch(e){}
    if(co && !(typeof laMayBan==='function' && laMayBan())) return navigator.share({files:ds, title:tieu || ''}).then(function(){ return 'gui'; }, function(er){ if(er && er.name==='AbortError') return ''; throw er; });
    ds.forEach(function(f, i){ setTimeout(function(){ if(typeof taiXuongBlob==='function') taiXuongBlob(f, f.name); }, i*350); });
    return Promise.resolve('tai');
  };
  M.png = function(b){ return anhTuBlob(b).then(function(im){ var c = document.createElement('canvas'); c.width = im.width; c.height = im.height;
    c.getContext('2d').drawImage(im, 0, 0); return new Promise(function(ok){ c.toBlob(ok, 'image/png'); }); }); };
  M.chep = function(pb){   /* gọi NGAY trong lần bấm — ClipboardItem nhận Promise */
    try{ return navigator.clipboard.write([new ClipboardItem({'image/png':Promise.resolve(pb).then(M.png)})])
      .then(function(){ bao('📋 Đã chép ảnh — dán vào Zalo bằng Ctrl+V.', 3); }, function(er){ baoLoi('Không chép được: '+(er && er.message || er)); }); }
    catch(er){ baoLoi('Không chép được: '+(er && er.message || er)); return Promise.resolve(); }
  };
  return M;
})();
