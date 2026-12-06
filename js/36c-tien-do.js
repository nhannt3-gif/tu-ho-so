/* ============================================================
   36c. TIẾN ĐỘ VIỆC CHẠY NGẦM (TIEN) — 3.634 (anh 06/12 "khi chạy ngầm hay gì cũng có thanh chạy để biết chạy tới đâu").
   - Hiện ở ô trạng thái sẵn có (js/23 TTB — thanh bên / thanh đáy điện thoại): "🔄 <việc> 3/12 · 25%" + thanh chạy; nhiều việc → "(+n việc)".
   - Bấm ô trạng thái → hộp Tin gần đây có thêm mục "Đang chạy" (mỗi việc 1 dòng + thanh riêng).
   - Việc < 0,7 giây không hiện (khỏi nhấp nháy); việc có hiện → xong báo "✓ …" ở Tin gần đây; lỗi → đỏ.
   - Việc anh bấm tay (batChay, che màn hình) vẫn ưu tiên hiện trước.
   Cửa: TIEN.bat(ma, ten, tong) · TIEN.toi(ma, n, tong?) · TIEN.them(ma, k) · TIEN.xong(ma, loi?) · TIEN.boc(ma, ten, promise).
   Cắm rút: bỏ dòng <script> → các chỗ gọi có `typeof TIEN` nên chạy như cũ. ES5, 1 không gian tên.
   ============================================================ */
var TIEN = (function(){
  var M = {DS:{}, CHO:700, hen:null};
  M.bat = function(ma, ten, tong){ var cu = M.DS[ma]; M.DS[ma] = {ma:ma, ten:ten || ma, n:0, tong:tong || 0, bd:cu ? cu.bd : Date.now(), hien:cu ? cu.hien : false}; M.chay(); return ma; };
  M.toi = function(ma, n, tong){ var x = M.DS[ma]; if(!x) return; x.n = n; if(tong!==undefined) x.tong = tong; M.ve(); };
  M.them = function(ma, k){ var x = M.DS[ma]; if(x) M.toi(ma, x.n+(k || 1)); };
  M.xong = function(ma, loi){ var x = M.DS[ma]; if(!x) return; delete M.DS[ma];
    if(x.hien || loi){ var t = (loi ? '⚠ '+x.ten+' lỗi: '+String(loi && loi.message || loi).slice(0, 120) : '✓ Xong '+x.ten+(x.tong ? ' ('+x.n+'/'+x.tong+')' : ''));
      if(typeof ttTin==='function') ttTin(t, !!loi); }
    M.ve(); };
  /* bọc 1 Promise: bat → xong khi xong / lỗi (trả lại đúng kết quả / lỗi) */
  M.boc = function(ma, ten, p){ M.bat(ma, ten, 0); return Promise.resolve(p).then(function(r){ M.xong(ma); return r; }, function(e){ M.xong(ma, e); throw e; }); };
  M.ds = function(){ var bay = Date.now(); return Object.keys(M.DS).map(function(k){ return M.DS[k]; }).filter(function(x){ if(!x.hien && bay-x.bd>=M.CHO) x.hien = true; return x.hien; })
    .sort(function(a, b){ return b.bd-a.bd; }); };
  M.pt1 = function(x){ return x.tong ? Math.max(0, Math.min(100, Math.round(x.n*100/x.tong))) : 101; };   /* 101 = chưa biết tổng (thanh chạy qua lại) */
  M.chu1 = function(x){ return '🔄 '+x.ten+(x.tong ? ' '+x.n+'/'+x.tong+' · '+M.pt1(x)+'%' : '…'); };
  /* cho ô trạng thái (js/23 ttVe / ttDen) */
  M.chu = function(){ var d = M.ds(); return d.length ? M.chu1(d[0])+(d.length>1 ? ' (+'+(d.length-1)+' việc)' : '') : ''; };
  M.pt = function(){ var d = M.ds(); return d.length ? M.pt1(d[0]) : -1; };
  M.dsHTML = function(){ var d = M.ds(); if(!d.length) return '';
    return '<div class="tien-ds"><b>Đang chạy</b>'+d.map(function(x){ var p = M.pt1(x);
      return '<div class="tien-dong"><span>'+coChuHTML(M.chu1(x))+'</span><span class="tt-thanh chay'+(p===101 ? ' lap' : '')+'"><i style="width:'+(p===101 ? 100 : Math.max(4, p))+'%"></i></span></div>'; }).join('')+'</div>'; };
  M.ve = function(){ if(typeof ttVe==='function' && typeof TTB!=='undefined' && TTB.o) ttVe(); };
  /* còn việc → vẽ lại mỗi 0,5 giây (để việc kéo dài > 0,7 giây hiện lên, thanh chạy đều) */
  M.chay = function(){ M.ve(); if(M.hen) return; M.hen = setInterval(function(){ M.ve(); if(!Object.keys(M.DS).length){ clearInterval(M.hen); M.hen = null; } }, 500); };
  return M;
})();
