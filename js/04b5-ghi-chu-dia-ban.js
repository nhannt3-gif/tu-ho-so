/* ===== 3.642 (anh 11/12/2026: "phần ghi chú anh muốn có thể tự động gom và sắp xếp theo xã, điểm GD, tổ" → "bật dòng xã, tổ là đủ, lúc ghi anh ghi nhanh,
   rảnh ghi cụ thể lại và sắp xếp; app hỗ trợ nút sắp xếp tự động nếu chắc chắn" → "code và gộp"): 📍 GHI CHÚ THEO ĐỊA BÀN (GCDB) =====
   - Dò tổ của 1 dòng TO-DO (chỉ đọc chữ, không sửa): ① mã KH 10 số (danh bạ khách KHO.dsKhach) → ② mã tổ 7 số (KHO.to) → ③ tên tổ trưởng sau chữ "Tổ" (khớp đúng 1 tổ, bỏ dấu).
     Trùng tên tổ trưởng / nhắc 2 tổ khác nhau → "?" (không chắc). Không thấy gì → không nhãn.
   - Nhãn "📍 Xã › Tổ …" trên mỗi dòng (js/04b3 gọi GCDB.nhan nếu có). Nút "⇅ Sắp theo địa bàn": chỉ dời dòng chắc chắn theo Xã (xã quản lý trước) › Điểm GD › Tổ,
     trong 1 tổ giữ thứ tự cũ; dòng chưa chắc xuống cuối, giữ thứ tự. Đổi thuTu (dữ liệu cũ đọc được), có ↶ hoàn tác. Cắm rút: bỏ dòng <script>. ES5. */
var GCDB = (function(){
  var M = {K:null, ten:null};
  var chuan = function(s){ return typeof slChuan==='function' ? slChuan(s) : String(s || '').toLowerCase(); };
  var vi = function(a, b){ return String(a || '').localeCompare(String(b || ''), 'vi', {numeric:true}); };
  var coKho = function(){ return typeof KHO!=='undefined' && KHO.coKy && KHO.coKy(); };
  /* danh sách tổ theo tên tổ trưởng chuẩn hóa — dựng lại khi đổi kỳ */
  M.dsTen = function(){ var K = KHO.kyDung ? KHO.kyDung() : null; if(M.ten && M.K===K) return M.ten; M.K = K; M.ten = [];
    KHO.maTo().forEach(function(m){ var t = KHO.to(m); if(!t || (typeof toLaTT==='function' && toLaTT(t)) || !t.ten) return; var n = chuan(t.ten); if(n.split(' ').length>=2) M.ten.push({n:n, ma:m}); });
    return M.ten; };
  M.thongTin = function(ma, kh){ var t = coKho() ? KHO.to(ma) : null, d = !t && KHO.toDanhBa ? KHO.toDanhBa(ma) : null;
    var x = t || d || {}; return {ma:ma, ten:x.ten || (kh && kh.toTen) || '', xa:x.xa || (kh && kh.xa) || '', tenXa:x.tenXa || (kh && kh.tenXa) || '', diem:x.khoaDiem || x.diem || '', tenDiem:x.tenDiem || ''}; };
  /* → {chac:true, ma, ten, xa, tenXa, diem, tenDiem, theo:'kh'|'to'|'ten'} | {chac:false, ly} | null */
  M.do = function(nd){ nd = String(nd || ''); if(!nd.trim() || !coKho()) return null;
    var dk = KHO.dsKhach ? KHO.dsKhach() : {}, m, re = /(^|\D)(\d{10})(?!\d)/g;
    while((m = re.exec(nd))){ var k = dk[m[2]]; if(k && k.to){ var a = M.thongTin(k.to, k); a.chac = true; a.theo = 'kh'; return a; } }
    re = /(^|\D)(\d{7})(?!\d)/g; while((m = re.exec(nd))){ if(KHO.to(m[2])){ var b = M.thongTin(m[2]); b.chac = true; b.theo = 'to'; return b; } }
    var t = ' '+chuan(nd)+' '; if(t.indexOf(' to ')<0) return null;
    var thay = M.dsTen().filter(function(x){ return t.indexOf(' to '+x.n+' ')>=0; });
    if(!thay.length) return null;
    var ma = {}; thay.forEach(function(x){ ma[x.ma] = 1; }); var ds = Object.keys(ma);
    if(ds.length>1) return {chac:false, ly:'trùng tên tổ trưởng ('+ds.length+' tổ) — ghi thêm mã KH / mã tổ'};
    var c = M.thongTin(ds[0]); c.chac = true; c.theo = 'ten'; return c; };
  M.ngan = function(s){ return String(s || '').replace(/^(xã|phường|thị trấn)\s+/i, ''); };
  M.nhan = function(nd){ var r = null; try{ r = M.do(nd); }catch(e){ return ''; } if(!r) return '';
    if(!r.chac) return '<span class="dong-db dong-db-hoi" title="'+coChuHTML(r.ly)+'">📍 ?</span>';
    var chu = [M.ngan(r.tenXa), 'Tổ '+(r.ten || r.ma)].filter(function(x){ return x && x!=='Tổ '; }).join(' › ');
    return '<span class="dong-db" title="'+coChuHTML([r.tenXa, r.tenDiem ? 'Điểm GD '+r.tenDiem : '', 'Tổ '+(r.ten || '')+' ('+r.ma+')'].filter(Boolean).join(' › '))+'">📍 '+coChuHTML(chu)+'</span>'; };
  /* thứ tự xã: xã quản lý (Cài đặt) trước, rồi theo tên */
  M.khoaXa = function(r){ var ql = (typeof D!=='undefined' && D.cauHinh && D.cauHinh.xaQuanLy) || [], i = ql.indexOf(r.tenXa); return [i<0 ? 999 : i, chuan(r.tenXa)]; };
  /* thứ tự mới (hàm thuần trên mảng mẩu đã theo thứ tự cũ) → {ds:[mẩu], chac:n, chua:n} */
  M.sap = function(ds){ var a = [], b = [];
    ds.forEach(function(x, i){ var r = null; try{ r = M.do(x.nd); }catch(e){} if(r && r.chac) a.push({x:x, r:r, i:i}); else b.push(x); });
    a.sort(function(p, q){ var xp = M.khoaXa(p.r), xq = M.khoaXa(q.r); return (xp[0]-xq[0]) || vi(xp[1], xq[1]) || vi(p.r.tenDiem, q.r.tenDiem) || vi(p.r.ten, q.r.ten) || vi(p.r.ma, q.r.ma) || (p.i-q.i); });
    return {ds:a.map(function(z){ return z.x; }).concat(b), chac:a.length, chua:b.length}; };
  M.sapNgay = function(iso){ if(typeof dsDong!=='function') return; var ds = dsDong(iso); if(!ds.length) return bao('Chưa có dòng nào để sắp.', 3);
    if(!coKho()) return bao('Chưa có số liệu tổ (Mẫu 31) để nhận ra địa bàn.', 4);
    var kq = M.sap(ds); if(!kq.chac) return bao('Chưa dòng nào nhận ra chắc chắn tổ — ghi thêm mã KH / mã tổ / "Tổ <tên tổ trưởng>" rồi sắp lại.', 5);
    var cu = {}; ds.forEach(function(x){ cu[x.id] = x.thuTu; }); var t = new Date().toISOString();
    kq.ds.forEach(function(x, i){ if(x.thuTu!==i){ x.thuTu = i; x.suaLuc = t; } });
    if(typeof ghiHoanTac==='function') ghiHoanTac('sắp theo địa bàn', function(){ var t2 = new Date().toISOString(); ds.forEach(function(x){ x.thuTu = cu[x.id]; x.suaLuc = t2; }); });
    luu(); if(typeof henDongBoLich==='function') henDongBoLich(); if(typeof veLich==='function') veLich();
    bao('⇅ Đã sắp '+kq.chac+' dòng theo Xã › Điểm GD › Tổ'+(kq.chua ? ' · '+kq.chua+' dòng chưa rõ tổ để cuối' : '')+' — ↶ để hoàn tác', 5); };
  M.nut = function(iso){ return '<button class="nt-che dong-sap" data-lenh="gcdb.sap" data-a1="'+iso+'" title="Sắp các dòng nhận ra chắc chắn tổ theo Xã › Điểm GD › Tổ (dòng chưa rõ để cuối) — ↶ hoàn tác được">⇅ Sắp theo địa bàn</button>'; };
  if(typeof gdDangKy==='function') gdDangKy('gcdb', gdLenh({ sap:function(el){ M.sapNgay(gdA(el, 1)); } }));
  return M;
})();
