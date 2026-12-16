/* 3.135 — anh Nhân: mọi ô chọn ngày ghi rõ kiểu ngày/tháng/năm (trình duyệt tiếng Anh hiện tháng/ngày → dễ nhầm, gán sai kỳ) */
function ngayGY(iso){ return iso && /^\d{4}-\d{2}-\d{2}$/.test(iso) ? iso.slice(8,10)+'/'+iso.slice(5,7)+'/'+iso.slice(0,4) : ''; }
function ngayGYCapNhat(i){
  var g = i._gy; if(!g) return;
  var la = i.type==='date', h = la ? (i.value ? '= <b>'+ngayGY(i.value)+'</b> (ngày/tháng/năm)' : 'ngày/tháng/năm') : '';
  if(g.innerHTML!==h) g.innerHTML = h;
  g.style.display = la ? '' : 'none';
}
function ngayGYQuet(){
  var ds = document.querySelectorAll('input[type=date]'), k;
  for(k=0;k<ds.length;k++){
    var i = ds[k];
    if(!i._gy || !i._gy.parentNode){
      var g = document.createElement('small'); g.className = 'ngay-gy';
      i.parentNode.insertBefore(g, i.nextSibling); i._gy = g;
    }
    ngayGYCapNhat(i);
  }
  ds = document.querySelectorAll('small.ngay-gy');   /* ô đổi sang kiểu tháng thì ẩn dòng gợi ý */
  for(k=0;k<ds.length;k++){ var t = ds[k].previousSibling; if(t && t._gy===ds[k]) ngayGYCapNhat(t); }
}
(function(){
  var hen = 0;
  function henQuet(){ if(hen) return; hen = setTimeout(function(){ hen = 0; ngayGYQuet(); }, 30); }
  function suKien(e){ var i = e.target; if(i && i._gy) ngayGYCapNhat(i); }
  function chay(){
    document.addEventListener('input', suKien, true); document.addEventListener('change', suKien, true);
    ngayGYQuet();
    if(typeof MutationObserver!=='undefined')
      new MutationObserver(henQuet).observe(document.body, {childList:true, subtree:true, attributes:true, attributeFilter:['type']});
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', chay); else chay();
})();
/* 3.660 (anh 16/12 "biên bản họp chỗ chọn ngày chưa thực hiện" → chọn "hiện kiểu Việt"): Ô NGÀY / GIỜ KIỂU VIỆT dùng chung — chỗ nào cần cứ gọi.
   Ô date / time của trình duyệt tiếng Anh hiện 12/16/2026 và 08:33 AM → NGVN.ngay: ô gõ "16/12/2026" (nhận 16/12, 16-12-26, 16122026) + nút 📅 mở lịch của máy
   (ô date ẩn mang data-lenh của nơi gọi — giá trị ISO y như cũ, nơi gọi không phải đổi cách đọc); NGVN.gio: ô gõ giờ 24 giờ "08:33" (nhận 8h30, 830, 14g). Gõ sai → báo, giữ giá trị cũ. */
var NGVN = (function(){
  var M = {}, hai = function(n){ return ('0'+n).slice(-2); };
  M.doc = function(t){ t = String(t || '').trim(); if(!t) return '';
    var m = t.match(/^(\d{1,2})[\/\-. ](\d{1,2})(?:[\/\-. ](\d{2}|\d{4}))?$/) || t.match(/^(\d{2})(\d{2})(\d{4}|\d{2})?$/); if(!m) return null;
    var d = +m[1], th = +m[2], n = m[3] ? +m[3] : new Date().getFullYear(); if(n<100) n += 2000;
    var x = new Date(n, th-1, d); if(x.getFullYear()!==n || x.getMonth()!==th-1 || x.getDate()!==d) return null;
    return n+'-'+hai(th)+'-'+hai(d); };
  M.gioDoc = function(t){ t = String(t || '').trim().toLowerCase(); if(!t) return '';
    var m = t.match(/^(\d{1,2})\s*(?:[:hg.]\s*(\d{1,2})?\s*(?:p|ph|phút)?)?$/) || t.match(/^(\d{1,2})(\d{2})$/); if(!m) return null;
    var h = +m[1], p = +(m[2] || 0); if(h>23 || p>59) return null; return hai(h)+':'+hai(p); };
  M.ngay = function(iso, thuocTinh){ iso = /^\d{4}-\d{2}-\d{2}$/.test(iso || '') ? iso : '';
    return '<span class="ngvn"><input type="text" class="ngvn-chu" data-ngvn="1" inputmode="numeric" maxlength="10" placeholder="dd/mm/yyyy" title="Ngày/tháng/năm — gõ 16/12/2026, 16/12 hoặc bấm 📅" value="'+ngayGY(iso)+'">'+
      '<button type="button" class="ngvn-lich" data-ngvn-lich="1" title="Chọn trên lịch" tabindex="-1">📅</button>'+
      '<input type="date" class="ngvn-an" tabindex="-1" aria-hidden="true" value="'+iso+'" '+(thuocTinh || '')+'></span>'; };
  M.gio = function(v, thuocTinh){ v = M.gioDoc(v) || '';
    return '<input type="text" class="ngvn-gio" data-giovn="1" inputmode="numeric" maxlength="5" placeholder="giờ:phút" value="'+v+'" data-cu="'+v+'" '+(thuocTinh || '')+'>'; };
  M.bao = function(t){ if(typeof bao==='function') bao(t, 4); };
  if(typeof document!=='undefined'){
    document.addEventListener('change', function(ev){ var el = ev.target; if(!el || !el.getAttribute) return;
      if(el.getAttribute('data-ngvn')){ var an = el.parentNode.querySelector('.ngvn-an'), iso = M.doc(el.value); if(!an) return;
        if(iso===null){ M.bao('Ngày chưa đúng — gõ ngày/tháng/năm, ví dụ 16/12/2026'); el.value = ngayGY(an.value); return; }
        el.value = ngayGY(iso); if(an.value!==iso){ an.value = iso; an.dispatchEvent(new Event('change', {bubbles:true})); } return; }
      if(el.classList && el.classList.contains('ngvn-an')){ var o = el.parentNode.querySelector('.ngvn-chu'); if(o) o.value = ngayGY(el.value); return; }
      if(el.getAttribute('data-giovn')){ var g = M.gioDoc(el.value);
        if(g===null){ M.bao('Giờ chưa đúng — gõ giờ:phút kiểu 24 giờ, ví dụ 14:30'); el.value = el.getAttribute('data-cu') || ''; ev.stopImmediatePropagation(); return; }
        el.value = g; el.setAttribute('data-cu', g); } }, true);
    document.addEventListener('click', function(ev){ var b = ev.target && ev.target.closest && ev.target.closest('[data-ngvn-lich]'); if(!b) return;
      var an = b.parentNode.querySelector('.ngvn-an'); if(!an) return; try{ an.showPicker(); }catch(e){ try{ an.focus(); an.click(); }catch(e2){} } }, true);
  }
  return M;
})();
/* 3.136 (anh chốt): mở app là dựng sẵn số liệu (tháng + ngày mới nhất) chạy ngầm — vào tab nào cũng dùng ngay */
setTimeout(function(){
  if(slNapSan.da) return;
  (SL_SAN ? Promise.resolve() : slNap()).then(function(){ if(slNapSan.da || !KHO.soBang()) return;   /* 3.341 K1: qua KHO */ slNapSan.da = 1; slNapSan(); }).catch(function(){});
}, 6000);
