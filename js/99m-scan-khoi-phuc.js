/* ==========================================================
   3.671 (anh 21/12 "lỗi bị mất thông tin tài liệu scan" → "sửa từ gốc" · "các file đã lưu tên đúng chuẩn"):
   BẢN SCAN KHÔI PHỤC — dễ nhận, dễ dọn (cắm rút: bỏ file + dòng <script> là như cũ)
   - Bản ♻ Khôi phục (js/07 lapScanKhoiPhuc) = ảnh còn trong máy mà không bản nào trỏ tới → bản tạm trống tên, chưa gắn khách.
     Bản gốc tên chuẩn (MãKH - Họ tên) vẫn còn trong tủ / Drive; bản khôi phục thường là bản THỪA.
   - Nút lọc ♻ Bản khôi phục (n) trên thanh Chờ sắp xếp — chỉ lọc để xem, xóa vẫn bằng tích ☐ → 🗑 Xóa (vào Thùng rác).
   - Bản khôi phục cùng số CCCD với 1 bản đã có (tên chuẩn / đã gắn khách) → ⧉ "Trùng bản đã có" ở cột Trạng thái;
     🧹 Sắp xếp KHÔNG tự xếp các bản này (tránh lưu thêm bản "(2)" + đẩy trùng lên Drive) — hiện riêng 1 khối để anh xem, xóa.
   - Không tự xóa, không sửa dữ liệu.
   ========================================================== */
var SKP = {
  bat:false,   /* đang lọc ♻ Bản khôi phục */
  bd:null,     /* bảng số CCCD → bản đã có (dựng lại mỗi lần vẽ) */
  cho:function(k){ return !!(k && k.khoiPhuc && !k.maKH && !k.khoaCCCD); },
  so:function(k){ var c = k.cccd || k.khoaCCCD || (k.cccdDoc || {}).cccd || '';
    if(!c && k.maKH && typeof KHO!=='undefined' && KHO.dsKhach){ try{ c = (KHO.dsKhach()[k.maKH] || {}).cccd || ''; }catch(e){} }
    return String(c).replace(/\D/g, ''); },
  dung:function(){ var bd = {};
    (D.scan || []).forEach(function(x){ if(!x || x.che==='tailieu' || SKP.cho(x)) return; var s = SKP.so(x); if(s && !bd[s]) bd[s] = x; });
    SKP.bd = bd; return bd; },
  /* bản đã có trùng số CCCD với bản khôi phục k (chưa gắn khách) — không có thì null */
  trung:function(k){ if(!SKP.cho(k) || k.che==='tailieu') return null; var s = SKP.so(k); if(!s) return null;
    var x = (SKP.bd || SKP.dung())[s]; return x && x.id!==k.id ? x : null; },
  dem:function(){ return (D.scan || []).filter(SKP.cho).length; },
  doi:function(){ SKP.bat = !SKP.bat; veScan(); }
};
GD.dangKy('skp', {loc:function(){ SKP.doi(); }});

/* lọc danh sách tab Scan (mọi kiểu xem: Bảng / Danh sách / Cây) */
var SKP_LOC_CU = locChuan;
locChuan = function(tab, ds){ var r = SKP_LOC_CU.apply(this, arguments);
  if(tab!=='scan' || !SKP.bat) return r;
  if(!SKP.dem()){ SKP.bat = false; return r; }
  return r.filter(SKP.cho); };

/* cột Trạng thái của Bảng: ⧉ trùng bản đã có */
var SKP_COT_CU = bangCot;
bangCot = function(tab){ var cot = SKP_COT_CU.apply(this, arguments); if(tab!=='scan') return cot;
  cot.forEach(function(c){ if(c.ma!=='tt' || !c.o) return; var o = c.o;
    c.o = function(k){ var x = SKP.trung(k); return o(k)+(x ? '<span class="bt-tt skp-trung" title="Trùng số CCCD với bản đã có: '+coChuHTML(x.ten || '')+' — bản khôi phục này là bản thừa">⧉</span>' : ''); }; });
  return cot; };

/* thanh Chờ sắp xếp: nút lọc */
var SKP_VE_CU = veScan;
veScan = function(){ SKP.bd = null; SKP_VE_CU.apply(this, arguments);
  var t = document.querySelector('#tr4 .sx-thanh'), n = SKP.dem(); if(!t || !n) return;
  var tr = (D.scan || []).filter(function(k){ return SKP.trung(k); }).length;
  t.insertAdjacentHTML('beforeend', '<button data-lenh="skp.loc" class="'+(SKP.bat ? 'bat' : '')+'" title="Bản dựng lại từ ảnh còn trong máy (chưa gắn khách)'+(tr ? ' — '+tr+' bản trùng bản đã có (⧉)' : '')+'. Bấm lại để bỏ lọc.">♻ Bản khôi phục ('+n+')'+(tr ? ' · ⧉ '+tr+' trùng' : '')+'</button>');
};

/* 🧹 Sắp xếp: bản khôi phục trùng bản đã có → không tự xếp, khối riêng */
var SKP_KH_CU = sxKeHoach;
sxKeHoach = function(){ SKP.bd = null; var R = SKP_KH_CU.apply(this, arguments); R.kpTrung = [];
  ['khop', 'goiY', 'trung', 'chua'].forEach(function(n){ R[n] = (R[n] || []).filter(function(x){ var y = !x.ka && SKP.trung(x.k);
    if(y) R.kpTrung.push({k:x.k, x:y, tu:x.tu}); return !y; }); });
  return R; };
var SKP_SX_VE_CU = sxVeSapXep;
sxVeSapXep = function(){ SKP_SX_VE_CU.apply(this, arguments);
  var R = SXP, ch = document.querySelector('#hop-in .sx-chan'); if(!R || !ch || !(R.kpTrung || []).length) return;
  ch.insertAdjacentHTML('beforebegin', '<details class="sx-khoi"><summary class="vang"><b>⧉ Bản khôi phục trùng bản đã có — không tự xếp</b> — '+R.kpTrung.length+' bản</summary>'+
    '<div class="sx-hd">Cùng số CCCD với bản đã lưu tên chuẩn → bản thừa. Xem ở tab Scan › ♻ Bản khôi phục (dấu ⧉), tích ☐ rồi 🗑 Xóa (vào Thùng rác).</div>'+
    '<table class="to-bang luoi sx-bang"><thead><tr><th class="sx-c2">Bản khôi phục</th><th class="sx-c3">Bản đã có</th></tr></thead><tbody>'+
    R.kpTrung.map(function(y){ return '<tr><td class="sx-c2">'+coChuHTML(y.tu || '')+'</td><td class="sx-c3">'+coChuHTML(y.x.ten || '')+'</td></tr>'; }).join('')+
    '</tbody></table></details>');
};
