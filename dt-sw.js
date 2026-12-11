/* 3.233 — bản điện thoại chạy không mạng: chỉ giữ tệp của dt.html (không đụng bản máy tính). Mạng có → lấy bản mới, cất lại; mất mạng → dùng bản đã cất. */
var KHO = 'tuhoso-dt-3.641';
var TEP = ['dt.html', 'css/dt.css', 'js/01-thu-vien.js', 'js/dt/dt-lich.js', 'js/dt/dt-nen.js', 'js/dt/dt-giao-dien.js'];
self.addEventListener('install', function(e){ self.skipWaiting(); e.waitUntil(caches.open(KHO).then(function(c){ return c.addAll(TEP).catch(function(){}); })); });
/* 3.629 (TĐ1 — THAM_DINH_0512, anh "chỉ sửa lỗi"): kho bản máy tính 'tuhoso-may' trước giữ MỌI bản (?v= khác nhau) không bao giờ xóa → +5 MB / bản.
   Nay: cất 1 tệp thì xóa các bản khác ?v= của CHÍNH tệp đó (giữ đúng 1 bản / tệp) + lúc kích hoạt dọn mục ?v= khác bản này (dọn phần đã phình ở máy cũ). */
var BAN = KHO.replace(/^tuhoso-dt-/, '');
self.addEventListener('activate', function(e){ e.waitUntil(caches.keys().then(function(ds){ return Promise.all(ds.filter(function(k){ return /^tuhoso-dt-/.test(k) && k!==KHO; }).map(function(k){ return caches.delete(k); })); })
  .then(function(){ return caches.open('tuhoso-may'); }).then(function(c){ return c.keys().then(function(ks){ return Promise.all(ks.filter(function(q){ var v = new URL(q.url).searchParams.get('v'); return v && v!==BAN; }).map(function(q){ return c.delete(q); })); }); }).catch(function(){})); });
self.addEventListener('fetch', function(e){
  var u = new URL(e.request.url); if(e.request.method!=='GET' || u.origin!==location.origin) return;
  var ten = u.pathname.split('/').slice(-2).join('/'), co = TEP.some(function(t){ return u.pathname.slice(-t.length)===t || ten===t; });
  if(!co){   /* 3.419 P1 (KE_HOACH_NANG_CAP_0111): bản máy tính — index.html + js/** + css/** : có mạng lấy bản mới rồi cất (kho cố định 'tuhoso-may', khóa = URL đủ ?v=), mất mạng → bản đã cất đúng ?v=, không có thì bản gần nhất */
    var may = /\/(index\.html)?$/.test(u.pathname) || /\/(js|css)\/.+\.(js|css)$/.test(u.pathname);
    if(!may) return;
    e.respondWith(fetch(e.request).then(function(r){ if(r.ok && r.type==='basic'){ var b = r.clone(); caches.open('tuhoso-may').then(function(c){ return c.delete(e.request, {ignoreSearch:true}).then(function(){ return c.put(e.request, b); }); }); } return r; })   /* 3.629: 1 bản / tệp */
      .catch(function(){ return caches.open('tuhoso-may').then(function(c){ return c.match(e.request).then(function(x){ return x || c.match(e.request, {ignoreSearch:true}); }); }); }));
    return;
  }
  e.respondWith(fetch(e.request).then(function(r){ if(r.ok){ var b = r.clone(); caches.open(KHO).then(function(c){ c.put(e.request, b); }); } return r; })
    .catch(function(){ return caches.match(e.request, {ignoreSearch:true}); }));
});
