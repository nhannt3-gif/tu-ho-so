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
  /* 3.654 (anh 12/12 ảnh: "khi mới mở cập nhật còn chậm" — cột Xã · Tổ trống tới khi dựng xong kỳ): NGUỒN TỔ = DANH BẠ (đọc sẵn lúc mở app, nhẹ) —
     tổ của khách có mặt trong Mẫu 31 mới nhất của danh bạ (KHO.dsKhach: xa, tenXa, toTen, dv) + danh bạ tổ (KHO.toDanhBa: tên tổ trưởng, điểm GD, ấp).
     Không còn dựng kỳ chỉ vì ghi chú; danh bạ trống (máy mới) → như cũ (dựng kỳ khi rảnh). */
  M.danhBa = function(){ var dk = typeof KHO!=='undefined' && KHO.dsKhach ? KHO.dsKhach() : {}, luc = (typeof SLM!=='undefined' && SLM.dbLuc) || '';
    if(M.DB && M.DB.dk===dk && M.DB.luc===luc) return M.DB.ds;
    var ks = Object.keys(dk), max = '', T = {}, ds = [];
    ks.forEach(function(k){ var c = dk[k]; if(c && c.to && String(c.ky || '') > max) max = String(c.ky || ''); });
    ks.forEach(function(k){ var c = dk[k]; if(!c || !c.to || String(c.ky || '')!==max || (typeof TO_GIA!=='undefined' && c.to===TO_GIA)) return;
      var t = T[c.to]; if(!t){ t = T[c.to] = {ma:String(c.to), ten:c.toTen || '', xa:c.xa || '', tenXa:c.tenXa || '', dv:c.dv || '', thon:c.thon || '', tenThon:c.tenThon || '', khoaDiem:'', tenDiem:''}; ds.push(t); }
      if(!t.xa && c.xa){ t.xa = c.xa; t.tenXa = c.tenXa || ''; } if(!t.ten && c.toTen) t.ten = c.toTen; if(!t.dv && c.dv) t.dv = c.dv; });
    ds.forEach(function(t){ var d = KHO.toDanhBa ? KHO.toDanhBa(t.ma) : null; if(d){ if(d.ten) t.ten = d.ten; if(d.diem){ t.tenDiem = String(d.diem); t.khoaDiem = String(d.diem); } if(!t.dv && d.dv) t.dv = d.dv; if(d.tenThon) t.tenThon = d.tenThon; } });
    ds = ds.filter(function(t){ return !/tr[ựu]c ti[ếe]p/i.test(t.ten+' '+t.tenXa); });
    M.DB = {dk:dk, luc:luc, ds:ds}; M.MAP = null; M.ten = null; return ds; };
  M.coNguon = function(){ return M.danhBa().length>0 || coKho(); };
  /* danh bạ đọc xong sau lần vẽ đầu → chờ tối đa 15 giây rồi vẽ lại; vẫn không có (máy mới, chưa danh bạ) → dựng kỳ như cũ */
  M.choDB = function(){ if(M.hDB) return; var n = 0; M.hDB = setInterval(function(){
      if(M.danhBa().length){ clearInterval(M.hDB); M.hDB = null; if(typeof veNhatKy==='function' && document.querySelector('.nk-trang')) veNhatKy(); return; }
      if(++n>15){ clearInterval(M.hDB); M.hDB = null; M.choKy(); } }, 1000); };
  /* 3.643 (anh 11/12 ảnh "chưa chạy được sắp xếp"): trang Hôm nay mở đầu thì chưa dựng kỳ (TO_K chỉ dựng khi vào tab Tổ / Sao kê…) → không nhãn nào.
     Chưa có kỳ → dựng kỳ chung 1 lần (như Địa bàn / Scan / Tra Mẫu 31: KHO.nap + toGanNeuTrong), xong vẽ lại Hôm nay (đang gõ trong dòng thì để lần vẽ sau). */
  M.choKy = function(){ if(coKho()) return Promise.resolve(true); if(M.dangNap) return M.dangNap; if(M.daThu || typeof kyChungLay!=='function' || typeof KHO==='undefined' || !KHO.nap) return Promise.resolve(false);
    M.daThu = true;   /* dựng kỳ nặng (vài giây) → đợi máy rảnh, không chen lúc vừa mở app */
    var ranh = new Promise(function(r){ if(typeof requestIdleCallback==='function') requestIdleCallback(function(){ r(); }, {timeout:4000}); else setTimeout(r, 1500); });
    var kc = '';
    return M.dangNap = ranh.then(function(){ if(coKho()) return null; if(!KHO.soBang || !KHO.soBang()) return null;   /* 3.646: danh mục số liệu chưa nạp → KHO.nap dựng kỳ RỖNG và giữ trong bộ đệm (tab Tổ dùng nhầm — t241) → chờ lần thử sau */
        var ky = kc = kyChungLay(); if(!ky && typeof kyChungDs==='function'){ var d = kyChungDs()[0]; ky = d ? d.ky : ''; }   /* 3.644: chưa chọn kỳ chung → kỳ mới nhất */
        return ky ? KHO.nap(ky) : null; }).then(function(K){ if(K && K.to && Object.keys(K.to).length && kyChungLay()===kc && typeof toGanNeuTrong==='function') toGanNeuTrong(K); })   /* 3.646: kỳ chung đổi trong lúc dựng → bỏ (không gán kỳ cũ cho tab khác — t241) */   /* kỳ rỗng thì không gán (tab khác tưởng đã dựng) */.catch(function(e){ console.warn('GCDB choKy', e); })
      .then(function(){ M.dangNap = null; M.ten = null; var ok = coKho(); if(!ok) setTimeout(function(){ M.daThu = false; if(document.querySelector('.dong-ds')) M.choKy(); }, 15000);   /* 3.645: chưa nạp xong danh mục số liệu → thử lại sau 15 giây */ var a = document.activeElement;
        if(ok && typeof veLich==='function' && document.querySelector('.dong-ds') && !(a && a.classList && a.classList.contains('dong-chu'))) veLich();
        return ok; }); };
  /* danh sách tổ theo tên tổ trưởng chuẩn hóa — dựng lại khi đổi kỳ */
  M.dsTen = function(){ var ds = M.dsToMoi(); if(M.ten && M.tenNguon===ds) return M.ten; M.tenNguon = ds; M.ten = [];   /* 3.654: theo nguồn tổ (danh bạ / kỳ) */
    ds.forEach(function(t){ var m = t.ma; if(!t.ten) return; var n = chuan(t.ten), w = n.split(' '); if(w.length<2) return;
      M.ten.push({n:n, ma:m, du:1}); for(var k = Math.min(3, w.length-1); k>=2; k--) M.ten.push({n:w.slice(-k).join(' '), ma:m, du:0}); });   /* 3.643: tên ngắn (2–3 chữ cuối) — anh hay ghi "Tổ Hồng Nhung" */
    return M.ten; };
  M.thongTin = function(ma, kh){ var t = M.moiMap()[ma] || (coKho() ? KHO.to(ma) : null) || (M.KM && M.KM.to ? M.KM.to[ma] : null), d = !t && KHO.toDanhBa ? KHO.toDanhBa(ma) : null;   /* 3.645: + Mẫu 31 mới nhất */
    var x = t || d || {}; return {ma:ma, ten:x.ten || (kh && kh.toTen) || '', xa:x.xa || (kh && kh.xa) || '', tenXa:x.tenXa || (kh && kh.tenXa) || '', diem:x.khoaDiem || x.diem || '', tenDiem:x.tenDiem || ''}; };
  /* → {chac:true, ma, ten, xa, tenXa, diem, tenDiem, theo:'tay'|'kh'|'to'|'ten'} | {chac:false, ly} | null
     3.644 (anh 11/12 "mỗi dòng nên có chỗ thêm chỉnh xã, tổ"): m = mẩu (hoặc chữ) — m.dbTo (anh chọn tay) thắng hết;
     mã KH và chữ "Tổ <tên>" chỉ ra 2 tổ khác nhau → không chắc (anh chọn tay). */
  M.doKH = function(nd){ var dk = KHO.dsKhach ? KHO.dsKhach() : {}, m, re = /(^|\D)(\d{10})(?!\d)/g;
    while((m = re.exec(nd))){ var k = dk[m[2]], to = k && k.to;
      if(!to && KHO.monKy){ (KHO.monKy(KHO.kyDung(), m[2]) || []).some(function(o){ var x = typeof toMaCua==='function' ? toMaCua(o) : o.to; if(x) to = x; return !!to; }); }   /* 3.643: danh bạ khách chưa nạp → món Mẫu 31 kỳ dựng */
      if(to) return {ma:to, k:k, kh:m[2]}; }
    return null; };
  M.doTen = function(nd){ var t = ' '+chuan(nd)+' '; if(t.indexOf(' to ')<0) return null;
    var ds0 = M.dsTen(), thay = ds0.filter(function(x){ return x.du && t.indexOf(' to '+x.n+' ')>=0; });   /* đủ họ tên trước */
    if(!thay.length) thay = ds0.filter(function(x){ return !x.du && t.indexOf(' to '+x.n+' ')>=0; });   /* rồi tên ngắn — chỉ chắc khi đúng 1 tổ */
    if(!thay.length) return null;
    var ma = {}; thay.forEach(function(x){ ma[x.ma] = 1; }); var ds = Object.keys(ma);
    return ds.length>1 ? {trung:ds.length} : {ma:ds[0]}; };
  /* 3.646 (anh 11/12 "trong ghi chú anh luôn ghi tên tổ hoặc mã tổ nếu có hoặc vài thông tin về hộ như mã KH, CCCD → làm chức năng tự lọc" → "code và gộp"):
     thêm CCCD 12 số / CMND 9 số, số khế ước (KU 12–16 số), tên hộ sau chữ "hộ" — chỉ đọc danh bạ khách (KHO.dsKhach), không ghi / không đưa đi đâu. */
  M.chiMuc = function(){ var dk = KHO.dsKhach ? KHO.dsKhach() : {}, n = (typeof SLM!=='undefined' && SLM.dbLuc) || ''; if(M.IDX && M.IDX.dk===dk && M.IDX.n===n) return M.IDX;   /* dựng 1 lần / bản danh bạ */
    var I = {dk:dk, n:n, cc:{}, ku:{}, ten:{}};
    Object.keys(dk).forEach(function(ma){ var c = dk[ma]; if(!c) return; var cc = String(c.cccd || '').replace(/\D/g, ''); if(cc.length>=9) I.cc[cc] = ma;
      (c.ku || []).forEach(function(k){ k = String(k).replace(/\D/g, ''); if(k) I.ku[k] = ma; });
      var t = chuan(c.ten); if(t.split(' ').length>=2) (I.ten[t] = I.ten[t] || []).push(ma); });
    return M.IDX = I; };
  M.toKH = function(ma){ var k = (KHO.dsKhach ? KHO.dsKhach() : {})[ma], to = k && k.to;
    if(!to && KHO.monKy){ (KHO.monKy(KHO.kyDung(), ma) || []).some(function(o){ var x = typeof toMaCua==='function' ? toMaCua(o) : o.to; if(x) to = x; return !!to; }); }
    return to ? {ma:to, k:k} : null; };
  /* mã KH → CCCD / CMND → KU: nguồn "hồ sơ" mạnh nhất (gắn thẳng 1 hộ) */
  M.doHS = function(nd){ var a = M.doKH(nd); if(a) return {ma:a.ma, k:a.k, goc:'mã KH '+a.kh};
    var I = M.chiMuc(), m, re = /(^|\D)(\d{9}|\d{12})(?!\d)/g;
    while((m = re.exec(nd))){ var kh = I.cc[m[2]]; if(kh){ var x = M.toKH(kh); if(x) return {ma:x.ma, k:x.k, goc:'CCCD …'+m[2].slice(-4)}; } }
    re = /(^|\D)(\d{12,16})(?!\d)/g;
    while((m = re.exec(nd))){ var kh2 = I.ku[m[2]], to = kh2 ? M.toKH(kh2) : null;
      if(!to && typeof kcKU==='function' && KHO.kyDung){ var u = kcKU(KHO.kyDung(), m[2]), d = u && u.dong; if(d){ var mt = typeof toMaCua==='function' ? toMaCua(d) : d.to; if(mt) to = {ma:mt}; } }
      if(to) return {ma:to.ma, k:to.k, goc:'số KU …'+m[2].slice(-6)}; }
    return null; };
  /* tên hộ sau chữ "hộ": thử 5 → 2 chữ liền sau; trong tổ ghi ở dòng (nếu có) để chọn khi trùng tên */
  M.doHo = function(nd, maTo){ var w = chuan(nd).split(' '), I = M.chiMuc(), ra = null;
    for(var i = 0; i < w.length && !ra; i++){ if(w[i]!=='ho') continue;
      for(var n = 5; n>=2 && !ra; n--){ if(i+1+n>w.length) continue; var ten = w.slice(i+1, i+1+n).join(' '), ds = I.ten[ten]; if(!ds || !ds.length) continue;
        var dsTo = ds.map(function(ma){ var x = M.toKH(ma); return x ? x.ma : ''; }).filter(Boolean), uniq = {}; dsTo.forEach(function(x){ uniq[x] = 1; });
        var tos = Object.keys(uniq); if(maTo && tos.indexOf(maTo)>=0) ra = {ma:maTo, goc:'hộ '+ten, khop:1};
        else ra = tos.length===1 ? {ma:tos[0], goc:'hộ '+ten} : (tos.length ? {trung:tos.length, goc:'hộ '+ten} : null); } }
    return ra; };
  M.do = function(m){ var mau = m && typeof m==='object' ? m : null, nd = String(mau ? mau.nd : m || '');
    if(!M.coNguon()){ M.choDB(); return null; }
    if(mau && mau.dbTo){ var y = M.thongTin(mau.dbTo); y.chac = true; y.theo = 'tay'; y.goc = 'anh chọn tay'; return y; }
    if(!nd.trim()) return null;
    var tenTo = function(ma, k){ var t = M.thongTin(ma, k); return 'Tổ '+(t.ten || ma); };
    var a = M.doHS(nd), tn = M.doTen(nd);
    if(a && tn && tn.ma && tn.ma!==a.ma) return {chac:false, ly:a.goc+' thuộc '+tenTo(a.ma, a.k)+', chữ ghi '+tenTo(tn.ma)+' — bấm để chọn tổ đúng'};
    if(a){ var r = M.thongTin(a.ma, a.k); r.chac = true; r.theo = 'kh'; r.goc = a.goc; return r; }
    var mm, re = /(^|\D)(\d{7})(?!\d)/g; while((mm = re.exec(nd))){ if(M.moiMap()[mm[2]] || (coKho() && KHO.to(mm[2]))){ var b = M.thongTin(mm[2]); b.chac = true; b.theo = 'to'; b.goc = 'mã tổ '+mm[2]; return b; } }
    var ho = M.doHo(nd, tn && tn.ma);
    if(tn && tn.ma){ if(ho && ho.ma && !ho.khop && ho.ma!==tn.ma) return {chac:false, ly:ho.goc+' thuộc '+tenTo(ho.ma)+', chữ ghi '+tenTo(tn.ma)+' — bấm để chọn tổ đúng'};
      var c = M.thongTin(tn.ma); c.chac = true; c.theo = 'ten'; c.goc = 'tên tổ trưởng'+(ho && ho.khop ? ' + '+ho.goc : ''); return c; }
    if(ho && ho.ma){ var h = M.thongTin(ho.ma); h.chac = true; h.theo = 'ho'; h.goc = ho.goc; return h; }
    if(tn && tn.trung) return {chac:false, ly:'trùng tên tổ trưởng ('+tn.trung+' tổ) — bấm để chọn tổ đúng'};
    if(ho && ho.trung) return {chac:false, ly:ho.goc+' trùng tên ở '+ho.trung+' tổ — ghi thêm tên tổ / mã KH, hoặc bấm để chọn'};
    return null; };
  M.ngan = function(s){ return String(s || '').replace(/^(xã|phường|thị trấn)\s+/i, ''); };
  M.nhan = function(m){ var r = null; try{ r = M.do(m); }catch(e){ return ''; } var id = m && typeof m==='object' ? m.id : '';
    var bam = id ? ' data-lenh="gcdb.chon" data-a1="'+id+'"' : '';
    if(!r) return id && coKho() ? '<span class="dong-db dong-db-them"'+bam+' title="Chọn xã / tổ cho dòng này">📍＋</span>' : '';
    if(!r.chac) return '<span class="dong-db dong-db-hoi"'+bam+' title="'+coChuHTML(r.ly)+'">📍 ?</span>';
    var chu = [M.ngan(r.tenXa), 'Tổ '+(r.ten || r.ma)].filter(function(x){ return x && x!=='Tổ '; }).join(' › ');
    return '<span class="dong-db'+(r.theo==='tay' ? ' dong-db-tay' : '')+'"'+bam+' title="'+coChuHTML([r.tenXa, r.tenDiem ? 'Điểm GD '+r.tenDiem : '', 'Tổ '+(r.ten || '')+' ('+r.ma+')'].filter(Boolean).join(' › ')+(r.goc ? ' · theo '+r.goc : '')+(id ? ' — bấm để chỉnh' : ''))+'">📍'+(r.theo==='tay' ? '✓' : '')+' '+coChuHTML(chu)+'</span>'; };
  /* ---------- 3.645 (anh 11/12 ảnh lọc 10C: "1 dòng lọc chung thêm 1 ô tổ … lấy phần lọc này làm cho ghi chú … em nghĩ cách tối ưu thuận tiện"):
     DÒNG CHỌN Xã › Điểm GD › Hội › Tổ — dùng chung cho ① ghi mới (trên ô "Gõ việc…": chọn tổ rồi gõ, Enter → dòng gắn tổ, tổ giữ lại để ghi tiếp)
     và ② hộp 📍 chỉnh dòng đã ghi (thay hộp 3.644). Danh sách tổ: Mẫu 31 mới nhất (KHO.dsKyHS()[0]); chưa nạp xong thì kỳ đang dựng. ---------- */
  M.G = {xa:'', diem:'', hoi:'', ma:'', q:'', i:0}; M.C = null;
  M.napMoi = function(){ var ds = KHO.dsKyHS ? KHO.dsKyHS() : []; if(!ds.length || M.kyMoi===ds[0] || !KHO.soBang || !KHO.soBang()) return; M.kyMoi = ds[0];
    KHO.nap(ds[0]).then(function(K){ if(K && K.to && Object.keys(K.to).length){ M.KM = K; M.MAP = null; M.veGhi(); M.veHop(); } }, function(){ M.kyMoi = ''; }); };
  M.dsToMoi = function(){ var db = M.danhBa(); if(db.length) return db;   /* 3.654: danh bạ trước */
    var ds = M.KM ? KHO.dsToKy(M.KM) : (coKho() ? KHO.maTo().map(function(x){ return KHO.to(x); }) : []);
    return ds.filter(function(t){ return t && t.ma && !(typeof toLaTT==='function' && toLaTT(t)); }); };
  M.moiMap = function(){ var ds0 = M.dsToMoi(); if(M.MAP && M.MAP.ds===ds0) return M.MAP.m; var m = {}; ds0.forEach(function(t){ m[t.ma] = t; }); M.MAP = {ds:ds0, m:m}; return m; };
  M.hoiTen = function(dv){ return dv ? (typeof tdnHoi==='function' && tdnHoi(dv)) || 'Hội '+dv : ''; };
  M.loc = function(S, coQ){ var q = coQ && S.q ? chuan(S.q) : '', ql = (typeof D!=='undefined' && D.cauHinh && D.cauHinh.xaQuanLy) || [];
    return M.dsToMoi().filter(function(t){ return (!S.xa || t.xa===S.xa) && (!S.diem || t.khoaDiem===S.diem) && (!S.hoi || String(t.dv || '')===S.hoi) &&
        (!q || chuan((t.ten || '')+' '+t.ma+' '+(t.tenThon || '')).indexOf(q)>=0); })
      .sort(function(a, b){ var x = ql.indexOf(a.tenXa), y = ql.indexOf(b.tenXa); return ((x<0 ? 999 : x)-(y<0 ? 999 : y)) || vi(a.tenXa, b.tenXa) || vi(a.tenDiem, b.tenDiem) || vi(a.ten, b.ten); }); };
  M.dsO = function(S, cap){ var r = {}, tos = M.dsToMoi();
    tos.forEach(function(t){ if(cap==='xa'){ if(t.xa) r[t.xa] = t.tenXa || t.xa; }
      else if(cap==='diem'){ if((!S.xa || t.xa===S.xa) && t.khoaDiem) r[t.khoaDiem] = t.tenDiem || t.khoaDiem; }
      else if((!S.xa || t.xa===S.xa) && (!S.diem || t.khoaDiem===S.diem) && t.dv) r[t.dv] = M.hoiTen(t.dv); });
    var ql = (typeof D!=='undefined' && D.cauHinh && D.cauHinh.xaQuanLy) || [];
    return Object.keys(r).map(function(k){ return [k, r[k]]; }).sort(function(a, b){ if(cap==='xa'){ var x = ql.indexOf(a[1]), y = ql.indexOf(b[1]); if((x<0)!==(y<0)) return x<0 ? 1 : -1; } return vi(a[1], b[1]); }); };
  M.chuTo = function(t){ return 'Tổ '+(t.ten || t.ma); };
  M.phu = function(t){ return [M.ngan(t.tenXa), t.tenDiem, t.tenThon ? (typeof pvApNgan==='function' ? pvApNgan(t.tenThon) : t.tenThon) : '', M.hoiTen(t.dv), t.ma].filter(Boolean).join(' · '); };
  /* 1 dòng chọn (k = 'ghi' | 'hop') */
  M.hang = function(S, k){ if(typeof CAY==='undefined') return ''; var tt = function(f){ return 'data-lenh="gcdb.l" data-su="change" data-a1="'+k+'" data-a2="'+f+'"'; };
    var o = '<span class="gcdb-hang">📍 '+CAY.o('xa', S.xa, 'Xã', M.dsO(S, 'xa'), tt('xa'))+'<span class="pv-sep">›</span>'+CAY.o('diem', S.diem, 'Điểm GD', M.dsO(S, 'diem'), tt('diem'))+
      '<span class="pv-sep">›</span>'+CAY.o('hoi', S.hoi, 'Hội', M.dsO(S, 'hoi'), tt('hoi'))+'<span class="pv-sep">›</span>';
    var t = k!=='hop' && S.ma ? M.moiMap()[S.ma] || M.thongTin(S.ma) : null;
    if(t) o += '<span class="gcdb-chon" title="'+coChuHTML(M.phu(t))+' — dòng ghi mới sẽ gắn tổ này">✓ '+coChuHTML(M.chuTo(t))+'<b data-lenh="gcdb.bo" data-a1="'+k+'" title="Bỏ chọn tổ (dòng ghi sau để app tự nhận)">✕</b></span>';
    else o += '<span class="gcdb-timo"><input class="gcdb-tim" data-k="'+k+'" autocomplete="off" placeholder="Tổ: gõ tên / mã…" value="'+coChuHTML(S.q || '')+'" data-lenh="gcdb.tim" data-su="input" data-a1="'+k+'">'+
      (k!=='hop' ? '<span class="gcdb-goi" id="'+M.idGoi(k)+'">'+M.goiHTML(S, k)+'</span>' : '')+'</span>';
    if(k==='ghi' && !S.ma) o += '<span class="gcdb-xem" id="gcdb-xem"></span>';   /* 3.646: xem trước tổ tự nhận khi đang gõ */
    if(S.xa || S.diem || S.hoi || S.q || (k!=='hop' && S.ma)) o += '<button class="gcdb-xoa" data-lenh="gcdb.xoa" data-a1="'+k+'" title="Bỏ chọn hết">✕</button>';
    return o+'</span>'; };
  M.idGoi = function(k){ return k==='ghi' ? 'gcdb-goi' : 'gcdb-goi-'+k; };
  M.goiHTML = function(S, k){ k = k || 'ghi'; if(!S.q) return ''; var ds = M.loc(S, true).slice(0, 8); if(!ds.length) return '<span class="gcdb-goi-rong">Không có tổ khớp</span>';
    S.i = Math.max(0, Math.min(S.i || 0, ds.length-1));
    return ds.map(function(t, i){ return '<span class="gcdb-goi-o'+(i===S.i ? ' bat' : '')+'" data-lenh="gcdb.goi" data-a1="'+k+'" data-a2="'+t.ma+'"><b>'+coChuHTML(M.chuTo(t))+'</b><small>'+coChuHTML(M.phu(t))+'</small></span>'; }).join(''); };
  /* ① ghi mới */
  M.oGhi = function(){ if(!M.coNguon()){ M.choDB(); return ''; } if(!M.danhBa().length) M.napMoi();   /* 3.654: có danh bạ thì khỏi dựng kỳ */ return '<div class="gcdb-ghi" id="gcdb-ghi">'+M.hang(M.G, 'ghi')+'</div>'; };
  M.veGhi = function(){ var e = document.getElementById('gcdb-ghi'); if(e) e.innerHTML = M.hang(M.G, 'ghi'); var n = document.getElementById('nk-dong-moi'), t = M.G.ma ? M.moiMap()[M.G.ma] || M.thongTin(M.G.ma) : null;
    if(n) n.placeholder = t ? 'Gõ việc cho '+M.chuTo(t)+' rồi bấm Enter…' : 'Gõ việc rồi bấm Enter…'; };
  M.chonTo = function(k, ma){ var t = M.moiMap()[ma] || M.thongTin(ma);
    if(k==='hop') return M.ghi(ma);
    if(M.NGOAI[k]){ var S = M.NGOAI[k].S(); S.xa = t.xa || ''; S.diem = t.khoaDiem || t.diem || ''; S.hoi = String(t.dv || ''); S.ma = ma; S.q = ''; S.i = 0; M.NGOAI[k].chon(ma); M.NGOAI[k].ve(); return; }   /* 3.650: gói khác (Nhật ký họp) */
    M.G = {xa:t.xa || '', diem:t.khoaDiem || t.diem || '', hoi:String(t.dv || ''), ma:ma, q:'', i:0}; M.veGhi(); var n = document.getElementById('nk-dong-moi'); if(n) n.focus(); };
  M.NGOAI = {};   /* 3.650: gói khác dùng dòng chọn — {S:()=>trạng thái, ve:()=>vẽ lại, chon:(ma)=>…} */
  M.dangKyNgoai = function(k, o){ M.NGOAI[k] = o; };
  M.veK = function(k){ if(k==='hop') M.veHop(); else if(M.NGOAI[k]) M.NGOAI[k].ve(); else M.veGhi(); };
  M.S = function(k){ return k==='hop' ? M.C : M.NGOAI[k] ? M.NGOAI[k].S() : M.G; };
  /* ② hộp 📍 chỉnh dòng đã ghi */
  M.chon = function(id){ var m = typeof ntTim==='function' ? ntTim(id) : null; if(!m) return;
    var go = function(){ var r = null; try{ r = M.do(m); }catch(e){} var t = r && r.chac ? M.moiMap()[r.ma] : null;
      M.C = {id:id, xa:r && r.chac ? r.xa : '', diem:r && r.chac ? (t ? t.khoaDiem : r.diem) : '', hoi:'', q:''}; if(!M.danhBa().length) M.napMoi();
      moHop('<div class="hop-tit">📍 Xã › Tổ của dòng ghi chú</div><div class="gcdb-nd">'+coChuHTML(m.nd || '')+'</div><div id="gcdb-hop"></div>'+
        '<div class="hop-nut">'+(m.dbTo ? '<button data-lenh="gcdb.boTay">↺ Để app tự nhận</button>' : '')+'<button class="chinh" data-lenh="gcdb.dong">Đóng</button></div>');
      M.veHop(); var n = document.querySelector('#gcdb-hop .gcdb-tim'); if(n) n.focus(); };
    if(M.coNguon()) return go(); M.daThu = false; M.choKy().then(function(ok){ if(ok) go(); else bao('Chưa có số liệu tổ (Mẫu 31) — nạp Mẫu 31 ở Số liệu.', 5); }); };
  M.dsChon = function(C){ return C.xa || C.diem || C.hoi || C.q ? M.loc(C, true).slice(0, 80) : []; };
  M.veHop = function(){ var e = document.getElementById('gcdb-hop'), C = M.C; if(!e || !C) return; var m = ntTim(C.id), ds = M.dsChon(C);
    e.innerHTML = '<div class="gcdb-loc">'+M.hang(C, 'hop')+'</div>'+
      '<div class="gcdb-ds">'+(ds.length ? ds.map(function(t){ return '<button class="gcdb-to'+(m && m.dbTo===t.ma ? ' bat' : '')+'" data-lenh="gcdb.dat" data-a1="'+t.ma+'"><b>'+coChuHTML(M.chuTo(t))+'</b><small>'+coChuHTML(M.phu(t))+'</small></button>'; }).join('')
        : '<div class="rong">'+(C.xa || C.q ? 'Không có tổ phù hợp.' : 'Chọn xã hoặc gõ tên tổ trưởng / mã tổ (Enter chọn tổ đầu).')+'</div>')+'</div>'; };
  M.ghi = function(ma){ var m = ntTim(M.C && M.C.id); if(!m) return; var cu = m.dbTo || '', t = new Date().toISOString();
    if(ma) m.dbTo = ma; else delete m.dbTo; m.suaLuc = t;
    if(typeof ghiHoanTac==='function') ghiHoanTac(ma ? 'chọn tổ cho dòng' : 'bỏ tổ chọn tay', function(){ if(cu) m.dbTo = cu; else delete m.dbTo; m.suaLuc = new Date().toISOString(); });
    luu(); if(typeof henDongBoLich==='function') henDongBoLich(); dongHop(); if(typeof veNhatKy==='function') veNhatKy(); };
  /* gõ ô Tổ: chỉ vẽ lại phần gợi ý (ghi) / danh sách (hộp) — giữ chữ đang gõ */
  M.go = function(k, el){ var S = M.S(k); if(!S) return; S.q = el.value; S.i = 0;
    if(k!=='hop'){ var g = document.getElementById(M.idGoi(k)); if(g) g.innerHTML = M.goiHTML(S, k); return; }
    var pos = el.selectionStart; M.veHop(); var n = document.querySelector('#gcdb-hop .gcdb-tim'); if(n){ n.focus(); try{ n.setSelectionRange(pos, pos); }catch(e){} } };
  M.phim = function(ev){ var el = ev.target; if(!el || !el.classList || !el.classList.contains('gcdb-tim')) return; var k = el.getAttribute('data-k'), S = M.S(k); if(!S) return;
    var ds = k!=='hop' ? (S.q ? M.loc(S, true).slice(0, 8) : []) : M.dsChon(S);
    if(ev.key==='ArrowDown' || ev.key==='ArrowUp'){ if(k==='hop') return; ev.preventDefault(); S.i = Math.max(0, Math.min(ds.length-1, (S.i || 0)+(ev.key==='ArrowDown' ? 1 : -1))); var g = document.getElementById(M.idGoi(k)); if(g) g.innerHTML = M.goiHTML(S, k); }
    else if(ev.key==='Enter'){ ev.preventDefault(); var t = ds[k!=='hop' ? S.i || 0 : 0]; if(t) M.chonTo(k, t.ma); }
    else if(ev.key==='Escape' && S.q){ ev.preventDefault(); ev.stopPropagation(); el.value = ''; M.go(k, el); } };
  if(typeof document!=='undefined') document.addEventListener('keydown', M.phim, true);
  /* 3.646: đang gõ ô "Gõ việc…" (chưa chọn tổ) → xem trước tổ app sẽ nhận */
  M.xem = function(chu){ var e = document.getElementById('gcdb-xem'); if(!e) return; var r = null; try{ r = chu.trim() ? M.do(chu) : null; }catch(er){}
    e.innerHTML = !r ? '' : !r.chac ? '<span class="dong-db dong-db-hoi" title="'+coChuHTML(r.ly)+'">📍 ? chưa chắc</span>'
      : '<span class="dong-db" title="'+coChuHTML([r.tenXa, r.tenDiem, r.ma].filter(Boolean).join(' · '))+'">📍 sẽ gắn: Tổ '+coChuHTML(r.ten || r.ma)+' <small>(theo '+coChuHTML(r.goc || '')+')</small></span>'; };
  if(typeof document!=='undefined') document.addEventListener('input', function(ev){ var el = ev.target; if(!el || el.id!=='nk-dong-moi' || M.G.ma) return;
    clearTimeout(M.henXem); M.henXem = setTimeout(function(){ M.xem(el.value || ''); }, 150); }, true);
  /* dòng ghi từ ô "Gõ việc…" → gắn tổ đang chọn (bọc hàm cũ, không đổi cách ghi) */
  if(typeof dongGoThem==='function' && typeof dongThem==='function'){ var goCu = dongGoThem, themCu = dongThem;
    dongGoThem = function(el){ M.dangGo = !!(el && el.id==='nk-dong-moi'); try{ return goCu.apply(this, arguments); } finally{ M.dangGo = false; } };
    dongThem = function(){ var m = themCu.apply(this, arguments); if(m && M.dangGo && M.G.ma){ m.dbTo = M.G.ma; luu(); } return m; }; }
  if(typeof nkTaoDongAnh==='function'){ var anhCu = nkTaoDongAnh;   /* 3.647: 📷 cạnh ô Gõ việc → dòng "📷 Ảnh …" gắn tổ đang chọn */
    nkTaoDongAnh = function(){ M.dangGo = true; try{ return anhCu.apply(this, arguments); } finally{ M.dangGo = false; } }; }
  /* ---------- 3.647 (anh 11/12 "các dòng sắp xếp theo như 1 bảng ẩn, có thể sắp xếp khi nhấp vào" · "nếu chưa có xã tổ của dòng coi như trống" → "code và gộp"):
     BẢNG ẨN — mỗi dòng có cột Xã · Tổ (chưa rõ → trống, rê chuột thấy 📍＋); dòng tiêu đề bấm để sắp ▲ → ▼ → thứ tự ghi. Chỉ là CÁCH XEM (không đổi thuTu),
     nhớ ở D.cauHinh.nkSx; dòng trống luôn cuối. ---------- */
  M.oCot = function(m){ var r = null; try{ r = M.do(m); }catch(e){} var bam = ' data-lenh="gcdb.chon" data-a1="'+m.id+'"';
    if(!r) return '<span class="dong-cxa"></span><span class="dong-cto dong-db-them"'+bam+' title="Chọn xã / tổ cho dòng này">📍＋</span>';
    if(!r.chac) return '<span class="dong-cxa"></span><span class="dong-cto dong-db-hoi"'+bam+' title="'+coChuHTML(r.ly)+'">📍 ?</span>';
    var tt = coChuHTML([r.tenXa, r.tenDiem ? 'Điểm GD '+r.tenDiem : '', 'Tổ '+(r.ten || '')+' ('+r.ma+')'].filter(Boolean).join(' › ')+(r.goc ? ' · theo '+r.goc : '')+' — bấm để chỉnh');
    return '<span class="dong-cxa" title="'+tt+'">'+coChuHTML(M.ngan(r.tenXa))+'</span><span class="dong-cto'+(r.theo==='tay' ? ' dong-db-tay' : '')+'"'+bam+' title="'+tt+'">'+(r.theo==='tay' ? '✓ ' : '')+coChuHTML(r.ten || r.ma)+'</span>'; };
  M.SX = [['xong', '☐', 'Việc chưa xong lên trước'], ['xa', 'Xã', 'Theo xã (xã quản lý trước) › tổ › giờ ghi'], ['to', 'Tổ', 'Theo tên tổ trưởng › giờ ghi'], ['nd', 'Nội dung', 'Theo chữ A→Z'], ['gio', 'Giờ', 'Theo giờ ghi']];
  M.sxCua = function(){ var x = typeof D!=='undefined' && D.cauHinh && D.cauHinh.nkSx; return x && x.cot ? x : {cot:'', giam:0}; };
  M.dangSx = function(){ return !!M.sxCua().cot; };
  M.dauBang = function(dd, iso){ var x = M.sxCua(), o = function(k){ var c = M.SX.filter(function(z){ return z[0]===k; })[0], dang = x.cot===k;
      return '<span class="dong-th dong-th-'+k+(dang ? ' bat' : '')+'" data-lenh="gcdb.sx" data-a1="'+k+'" title="'+c[2]+' — bấm: ▲ → ▼ → thứ tự ghi">'+c[1]+(dang ? (x.giam ? ' ▼' : ' ▲') : '')+'</span>'; };
    return '<div class="dong-dau">'+o('xong')+o('xa')+o('to')+o('nd')+o('gio')+'<span class="dong-th-cuoi">'+(x.cot ? '<span class="dong-th-ghi" data-lenh="gcdb.sx" data-a1="'+x.cot+'" data-a2="ve" title="Về thứ tự ghi">↺ thứ tự ghi</span>' : '')+'</span></div>'; };
  /* 3.649 (anh 12/12 "app tự nhận sau khi xác nhận sẽ giống nhau hết cho dễ xem"): ✓ Xác nhận — dòng app tự nhận CHẮC → dbTo (như chọn tay) */
  M.demTuNhan = function(dd){ var n = 0; dd.forEach(function(m){ if(m.dbTo) return; var r = null; try{ r = M.do(m); }catch(e){} if(r && r.chac) n++; }); return n; };
  M.xacNhan = function(iso){ if(typeof dsDong!=='function') return; var doi = [], t = new Date().toISOString();
    dsDong(iso).forEach(function(m){ if(m.dbTo) return; var r = null; try{ r = M.do(m); }catch(e){} if(r && r.chac && r.ma){ m.dbTo = r.ma; m.suaLuc = t; doi.push(m); } });
    if(!doi.length) return bao('Không còn dòng nào app tự nhận để xác nhận.', 3);
    if(typeof ghiHoanTac==='function') ghiHoanTac('xác nhận tổ '+doi.length+' dòng', function(){ var t2 = new Date().toISOString(); doi.forEach(function(m){ delete m.dbTo; m.suaLuc = t2; }); });
    luu(); if(typeof henDongBoLich==='function') henDongBoLich(); if(typeof veNhatKy==='function') veNhatKy();
    bao('✓ Đã xác nhận tổ cho '+doi.length+' dòng — ↶ để hoàn tác', 4); };
  M.khoaSx = function(m, cot){ var r = null; if(cot==='xa' || cot==='to'){ try{ r = M.do(m); }catch(e){} if(!r || !r.chac) return null; }
    if(cot==='xong') return m.xong ? 1 : 0;
    if(cot==='xa'){ var kx = M.khoaXa(r); return [kx[0], kx[1], chuan(r.ten), m.taoLuc || '']; }
    if(cot==='to') return [chuan(r.ten || r.ma), m.taoLuc || ''];
    if(cot==='nd'){ var t = chuan(m.nd); return t || null; }
    return m.taoLuc || null; };
  M.ss = function(a, b){ if(typeof a==='number' && typeof b==='number') return a-b; if(Array.isArray(a)){ for(var i = 0; i < a.length; i++){ var c = M.ss(a[i], b[i]); if(c) return c; } return 0; } return vi(a, b); };
  M.sapXem = function(dd){ var x = M.sxCua(); if(!x.cot) return dd; var dau = x.giam ? -1 : 1;
    var co = [], trong = []; dd.forEach(function(m, i){ var k = M.khoaSx(m, x.cot); (k===null ? trong : co).push({m:m, k:k, i:i}); });
    co.sort(function(p, q){ return dau*M.ss(p.k, q.k) || (p.i-q.i); });
    return co.concat(trong).map(function(z){ return z.m; }); };   /* trống luôn cuối, giữ thứ tự ghi */
  M.doiSx = function(cot, ve){ var x = M.sxCua(); if(ve){ D.cauHinh.nkSx = {cot:'', giam:0}; luu(); if(typeof veNhatKy==='function') veNhatKy(); return; } D.cauHinh.nkSx = x.cot!==cot ? {cot:cot, giam:0} : (!x.giam ? {cot:cot, giam:1} : {cot:'', giam:0}); luu(); if(typeof veNhatKy==='function') veNhatKy(); };
  /* thứ tự xã: xã quản lý (Cài đặt) trước, rồi theo tên */
  M.khoaXa = function(r){ var ql = (typeof D!=='undefined' && D.cauHinh && D.cauHinh.xaQuanLy) || [], i = ql.indexOf(r.tenXa); return [i<0 ? 999 : i, chuan(r.tenXa)]; };
  /* thứ tự mới (hàm thuần trên mảng mẩu đã theo thứ tự cũ) → {ds:[mẩu], chac:n, chua:n} */
  M.sap = function(ds){ var a = [], b = [];
    ds.forEach(function(x, i){ var r = null; try{ r = M.do(x); }catch(e){} if(r && r.chac) a.push({x:x, r:r, i:i}); else b.push(x); });
    a.sort(function(p, q){ var xp = M.khoaXa(p.r), xq = M.khoaXa(q.r); return (xp[0]-xq[0]) || vi(xp[1], xq[1]) || vi(p.r.tenDiem, q.r.tenDiem) || vi(p.r.ten, q.r.ten) || vi(p.r.ma, q.r.ma) || (p.i-q.i); });
    return {ds:a.map(function(z){ return z.x; }).concat(b), chac:a.length, chua:b.length}; };
  M.sapNgay = function(iso){ if(typeof dsDong!=='function') return; var ds = dsDong(iso); if(!ds.length) return bao('Chưa có dòng nào để sắp.', 3);
    if(!M.coNguon()){ bao('Đang dựng số liệu tổ (Mẫu 31) để nhận ra địa bàn…', 3); M.daThu = false; return M.choKy().then(function(ok){ if(ok) M.sapNgay(iso); else bao('Chưa có số liệu tổ (Mẫu 31) để nhận ra địa bàn — nạp Mẫu 31 ở Số liệu.', 5); }); }
    var kq = M.sap(ds); if(!kq.chac) return bao('Chưa dòng nào nhận ra chắc chắn tổ — ghi thêm mã KH / mã tổ / "Tổ <tên tổ trưởng>" rồi sắp lại.', 5);
    var cu = {}; ds.forEach(function(x){ cu[x.id] = x.thuTu; }); var t = new Date().toISOString();
    kq.ds.forEach(function(x, i){ if(x.thuTu!==i){ x.thuTu = i; x.suaLuc = t; } });
    if(typeof ghiHoanTac==='function') ghiHoanTac('sắp theo địa bàn', function(){ var t2 = new Date().toISOString(); ds.forEach(function(x){ x.thuTu = cu[x.id]; x.suaLuc = t2; }); });
    luu(); if(typeof henDongBoLich==='function') henDongBoLich(); if(typeof veLich==='function') veLich();
    bao('⇅ Đã sắp '+kq.chac+' dòng theo Xã › Điểm GD › Tổ'+(kq.chua ? ' · '+kq.chua+' dòng chưa rõ tổ để cuối' : '')+' — ↶ để hoàn tác', 5); };
  M.nut = function(iso){ var n = typeof dsDong==='function' ? M.demTuNhan(dsDong(iso)) : 0;   /* 3.649: + ✓ Xác nhận */
    return (n ? '<button class="nt-che dong-xn" data-lenh="gcdb.xacNhan" data-a1="'+iso+'" title="Chốt '+n+' dòng app tự nhận thành tổ chọn tay (✓) — sửa chữ sau này không đổi tổ; ↶ hoàn tác được">✓ Xác nhận '+n+'</button>' : '')+'<button class="nt-che dong-sap" data-lenh="gcdb.sap" data-a1="'+iso+'" title="Sắp các dòng nhận ra chắc chắn tổ theo Xã › Điểm GD › Tổ (dòng chưa rõ để cuối) — ↶ hoàn tác được">⇅ Sắp theo địa bàn</button>'; };
  if(typeof gdDangKy==='function') gdDangKy('gcdb', gdLenh({ sap:function(el){ M.sapNgay(gdA(el, 1)); }, sx:function(el){ M.doiSx(gdA(el, 1), gdA(el, 2)==='ve'); }, xacNhan:function(el){ M.xacNhan(gdA(el, 1)); },
    chon:function(el){ M.chon(gdA(el, 1)); }, dat:function(el){ M.ghi(gdA(el, 1)); }, boTay:function(){ M.ghi(''); }, dong:function(){ dongHop(); },
    l:function(el){ var S = M.S(gdA(el, 1)), f = gdA(el, 2); if(!S) return; S[f] = el.value; if(f==='xa'){ S.diem = ''; S.hoi = ''; } if(f==='diem') S.hoi = ''; if(M.NGOAI[gdA(el, 1)] && M.NGOAI[gdA(el, 1)].doi) M.NGOAI[gdA(el, 1)].doi(); M.veK(gdA(el, 1)); },
    tim:function(el){ M.go(gdA(el, 1), el); }, goi:function(el){ M.chonTo(gdA(el, 1), gdA(el, 2)); },
    bo:function(el){ var k = gdA(el, 1), S = M.S(k); if(S){ S.ma = ''; S.q = ''; } if(M.NGOAI[k] && M.NGOAI[k].chon) M.NGOAI[k].chon(''); M.veK(k); },
    xoa:function(el){ var k = gdA(el, 1); if(M.NGOAI[k]){ var S = M.NGOAI[k].S(); S.xa = S.diem = S.hoi = S.q = S.ma = ''; S.i = 0; M.NGOAI[k].chon(''); M.NGOAI[k].ve(); return; } if(k==='hop'){ M.C.xa = M.C.diem = M.C.hoi = M.C.q = ''; M.veHop(); } else { M.G = {xa:'', diem:'', hoi:'', ma:'', q:'', i:0}; M.veGhi(); } } }));
  return M;
})();
