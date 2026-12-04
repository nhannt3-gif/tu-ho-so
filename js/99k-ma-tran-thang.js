/* ===== 3.612 b1 (anh 04/12/2026: "cuối mỗi tháng sẽ chốt 1 ma trận số liệu đầy đủ như Mẫu 31 dạng dễ đọc, app có thể truy vấn dễ dàng tất cả số liệu" ·
   "ý tưởng của anh là vậy, còn kỹ thuật lưu trữ là của em đề xuất" → cách làm b1 → "code và gộp"): 🔒 MA TRẬN SỐ LIỆU CHỐT THÁNG (MTT) =====
   - 1 tháng = 3 bảng nối bằng mã: MÓN (mỗi món Mẫu 31 cuối tháng, bỏ món hủy — đủ cột Mẫu 31 + trường bổ sung ma trận món chuẩn MCH) ·
     TỔ (mã, địa bàn, điểm GD theo Mẫu 31, tổ viên tvChuan, dư nợ / QH / khoanh / lãi tồn, CLT02 T + ĐK, KQGD từng phiên) · ĐIỂM (KQGD dòng Hội từng phiên).
     Kèm DẤU NGUỒN (file chốt tháng của kho Số liệu + file KQGD / CLT02 của tháng ở Ma trận PDF, mỗi file kỳ + lúc nạp) và TỔNG KIỂM (dư nợ, món, KH, tổ).
   - Lưu nén cột như kho (slNen): máy `mtt_<YYYY-MM>` (+ `_truoc` = bản chốt trước) · Drive `_Hệ thống/ma_tran/MT_<YYYY-MM>.json.gz` · sổ mục lục `mtt_so` / `ma_tran_so.json`.
   - Tự chốt (ngầm, từng tháng 1, khi rảnh) khi tháng có Mẫu 31 chốt tháng + Kiểm tra kỳ Đạt; dấu nguồn đổi (nạp / thay / xóa file, nạp KQGD / CLT02) → ⟳ tự chốt lại.
     Nạp & KT: tiêu đề cột ⟳ khi cần chốt lại (3.613 bỏ 🔒 + nút — tự động hết, xong báo ở thanh trạng thái).
   - Cửa: KHO.maTran(tháng) → {thang, luc, tong, nguon, mon:[…], to:[…], diem:[…]} | null. Chỉ đọc kho qua KHO / SOPDF / MCH. ES5, 1 không gian tên. Cắm rút: bỏ dòng <script>. */
var MTT = (function(){
  var M = {SO:null, dangChot:null, hen:null, TEN:'MT_', SO_TEN:'ma_tran_so.json'};
  M.thuMuc = function(){ return D.cauHinh.thumuc+'/_Hệ thống/ma_tran'; };
  /* ---------- dấu nguồn ---------- */
  M.nguon = function(thang){
    var ds = KHO.dsBang().filter(function(e){ return e && String(e.ky)===thang; }).map(function(e){ return {loai:e.loai, ky:e.ky, luc:e.luc || ''}; });
    if(typeof KPDF!=='undefined') KPDF.ds(function(e){ return e && (String(e.ngay || e.ky).slice(0, 7)===thang || String(e.ky).slice(0, 7)===thang); }).forEach(function(e){ ds.push({loai:e.loai, ky:e.ky, luc:e.luc || '', pdf:1}); });
    return ds.sort(function(a, b){ var x = a.loai+'|'+a.ky, y = b.loai+'|'+b.ky; return x<y ? -1 : x>y ? 1 : 0; }); };
  M.dau = function(thang){ return M.nguon(thang).map(function(x){ return x.loai+'|'+x.ky+'|'+x.luc; }).join(';'); };
  M.napSo = function(){ if(M.SO) return Promise.resolve(M.SO); return docFile('mtt_so').then(function(s){ M.SO = s && typeof s==='object' ? s : {}; return M.SO; }, function(){ M.SO = {}; return M.SO; }); };
  M.trangThai = function(thang){ var s = M.SO && M.SO[thang]; return !s ? 'chua' : (s.dau===M.dau(thang) ? 'chot' : 'cu'); };
  M.coTheChot = function(thang){ return !!KHO.bang('hstd', thang) && typeof slDanhGia==='function' && !!slDanhGia(thang).dat; };
  /* ---------- dựng 3 bảng ---------- */
  M.khoa = function(rows){ var k = {}; rows.forEach(function(r){ for(var f in r) if(Object.prototype.hasOwnProperty.call(r, f) && f.charAt(0)!=='_') k[f] = 1; }); return Object.keys(k); };
  M.nghi = function(){ return new Promise(function(r){ setTimeout(r, 0); }); };   /* nhường máy vẽ / nhận bấm giữa các phần (bộ thật ~28.800 món) */
  M.nen = function(rows){ var ks = M.khoa(rows), cot = {}, i = 0;   /* nén từng nhóm 15 cột, nghỉ giữa nhóm */
    var mot = function(){ if(i>=ks.length) return Promise.resolve({n:rows.length, cot:cot}); var c = slNen(rows, ks.slice(i, i+15)); for(var k in c) cot[k] = c[k]; i += 15; return M.nghi().then(mot); };
    return mot(); };
  M.dung = function(K, thang){
    var B = K.B || {}, goc = kcGoc(B) || [], c = typeof MCH!=='undefined' ? MCH.ctx(K) : null;
    var trM = c ? MCH.TRUONG.filter(function(f){ return f.gop.indexOf('mon')>=0; }) : [];
    var nguon = goc.filter(function(o){ return o && o.ku; }), mon = [], i = 0;
    var phan = function(){ var het = Math.min(nguon.length, i+1500); for(; i < het; i++){ var o = nguon[i], r = {}; for(var f in o) if(Object.prototype.hasOwnProperty.call(o, f) && f.charAt(0)!=='_') r[f] = o[f];
        var x = {ku:o.ku, kh:o.kh, _o:o}; trM.forEach(function(t){ var v = t.lay(c, x); if(v!=='' && v!=null) r[t.k] = v; }); mon.push(r); }
      return i<nguon.length ? M.nghi().then(phan) : null; };   /* từng phần 1.500 món */
    return Promise.resolve(phan()).then(function(){
    var tos = KHO.dsToKy(K) || [], phien = typeof SOPDF!=='undefined' ? SOPDF.phienTo(tos, thang) : {};
    var to = tos.filter(function(t){ return t && !t.trucTiep; }).map(function(t){ var ds = (K.kh || {})[t.ma] || [], kh = {}, s = {dn:0, qh:0, kn:0, lt:0, mon:0};
      ds.forEach(function(o){ if(o.kh) kh[o.kh] = 1; if(o.ku) s.mon++; s.dn += o.dn||0; s.qh += o.qh||0; s.kn += o.kn||0; s.lt += (typeof laiTon==='function' ? laiTon(o) : 0); });
      var tv = typeof tvChuan==='function' ? tvChuan(t, K) : null, cl = typeof CLT!=='undefined' ? CLT.cua(t, B) : null, p = phien[t.ma] || [];
      return {ma:t.ma, ten:t.ten || '', xa:t.xa || '', tenXa:t.tenXa || '', diem:t.diem || '', tenDiem:t.tenDiem || '', ngayGD:t.ngayGD || '', thon:t.thon || '', tenThon:t.tenThon || '', dv:t.dv || '',
        soMon:s.mon, soKH:Object.keys(kh).length, dn:s.dn, qh:s.qh, kn:s.kn, lt:s.lt,
        tvTong:tv ? tv.tong : '', tvCoNo:tv ? tv.coNo : '', tvTK105:tv ? tv.ds.filter(function(x){ return x.loai==='105'; }).length : '', tvLaiTon:tv ? tv.laiTon : '', tvChoRa:tv ? tv.choRa : '',
        cltT:cl && cl.T ? cl.T.xl || '' : '', cltTDiem:cl && cl.T ? cl.T.diem : '', cltDK:cl && cl.DK ? cl.DK.xl || '' : '', cltDKDiem:cl && cl.DK ? cl.DK.diem : '',
        kqgdSoPhien:p.length, kqgdPhien:p.map(function(r){ return [r.ngay, r.sokh, r.dn, r.tn, r.tl, r.lt, r.tg].join(','); }).join(';') }; });
    var diem = typeof SOPDF!=='undefined' ? SOPDF.kqgd(tos, thang).filter(function(r){ return r.cap==='hoi'; }).map(function(r){ var o = {}; for(var f in r) if(f!=='file' && f!=='tieuFile') o[f] = r[f]; return o; }) : [];
    var kh = {}; mon.forEach(function(r){ if(r.kh) kh[r.kh] = 1; });
    return {mon:mon, to:to, diem:diem, tong:{dn:mon.reduce(function(a, r){ return a+(r.dn||0); }, 0), mon:mon.length, kh:Object.keys(kh).length, to:to.length, diem:diem.length}};
    }); };
  /* ---------- chốt + lưu ---------- */
  M.chot = function(thang){
    if(M.dangChot) return M.dangChot.then(function(){ return M.chot(thang); });
    var t0 = Date.now(), obj = null;
    return M.dangChot = M.napSo().then(function(){ return KHO.nap(thang); }).then(function(K){ if(!K || !K.B) throw new Error('Chưa dựng được số liệu '+kyVN(thang));
      var x = null, n = {}; return M.dung(K, thang).then(function(d){ x = d; return M.nen(x.mon); }).then(function(a){ n.mon = a; return M.nen(x.to); }).then(function(a){ n.to = a; return M.nen(x.diem); })
        .then(function(a){ obj = {v:1, thang:thang, luc:new Date().toISOString(), ban:APP_BAN, dau:M.dau(thang), nguon:M.nguon(thang), tong:x.tong, mon:n.mon, to:n.to, diem:a}; return docFile('mtt_'+thang); }); }).then(function(cu){ return cu ? luuFile('mtt_'+thang+'_truoc', cu) : null; })
      .then(function(){ return luuFile('mtt_'+thang, obj); })
      .then(function(){ var s = M.SO[thang] || {}; M.SO[thang] = {luc:obj.luc, dau:obj.dau, tong:obj.tong, n:{mon:obj.mon.n, to:obj.to.n, diem:obj.diem.n}, ban:APP_BAN, ms:Date.now()-t0, id:s.id || '', truoc:s.luc || ''}; return luuFile('mtt_so', M.SO); })
      .then(function(){ M.dangChot = null; setTimeout(function(){ M.day(thang).catch(function(){}); }, 50); return M.SO[thang]; }, function(er){ M.dangChot = null; throw er; });
  };
  M.day = function(thang){ if(!coTheNoiDrive() || !DR.sanSang || typeof slGZ!=='function') return Promise.resolve();
    var idTM = ''; return baoDamDuong(M.thuMuc()).then(function(id){ idTM = id; return docFile('mtt_'+thang); }).then(function(obj){ if(!obj) return; return slGZ(JSON.stringify(obj)).then(function(z){
        return slGhiBlob(M.TEN+thang+z.duoi, idTM, z.blob, (M.SO[thang] || {}).id || ''); }).then(function(r){ if(r && r.id && M.SO[thang]) M.SO[thang].id = r.id; }); })
      .then(function(){ return slGhiBlob(M.SO_TEN, idTM, new Blob([JSON.stringify(M.SO)], {type:'application/json'}), M.SO._id || ''); }).then(function(r){ if(r && r.id) M.SO._id = r.id; return luuFile('mtt_so', M.SO); }); };
  /* ---------- đọc (cửa KHO.maTran) ---------- */
  M.doc = function(thang){ return M.napSo().then(function(){ return docFile('mtt_'+thang); }).then(function(obj){
      if(obj) return obj; var s = M.SO[thang]; if(!s || !s.id || !coTheNoiDrive()) return null;
      return slTaiBlob(s.id).then(slMoGZ).then(function(chu){ var o = JSON.parse(chu); return luuFile('mtt_'+thang, o).then(function(){ return o; }); }).catch(function(){ return null; }); })
    .then(function(obj){ if(!obj) return null; return {thang:obj.thang, luc:obj.luc, ban:obj.ban, tong:obj.tong, nguon:obj.nguon, dau:obj.dau, mon:slMoBang(obj.mon), to:slMoBang(obj.to), diem:slMoBang(obj.diem)}; }); };
  /* ---------- tự chốt ngầm (từng tháng 1, khi rảnh) ---------- */
  /* 3.613 (anh 04/12 "cái gì làm tự động thì nên làm và chỉ báo, không cần anh bấm chốt"): tự chốt mọi tháng Đạt —
     tháng đã dựng sẵn: chốt ngay (6 giây sau khi vẽ Nạp & KT); tháng cũ (phải dựng lại): chỉ khi máy RẢNH ≥ 60 giây không thao tác, mỗi lần 1 tháng, mới → cũ. Xong báo ở thanh trạng thái. */
  M.canChot = function(caCu){ return KHO.dsBang('hstd').filter(function(e){ return String(e.ky).length===7; }).map(function(e){ return e.ky; }).sort().reverse()
    .filter(function(th){ return M.trangThai(th)!=='chot' && M.coTheChot(th) && (caCu || (typeof TO_KS!=='undefined' && !!TO_KS[th])); }); };
  M.bao = function(s, th){ var t = '🔒 Đã chốt ma trận số liệu '+kyVN(th)+' ('+s.n.mon+' món · '+s.n.to+' tổ · dư nợ '+tdnTr(s.tong.dn)+')'; if(typeof ttTin==='function') ttTin(t); else bao(t, 4); };
  M.chot1 = function(th){ return M.chot(th).then(function(s){ M.bao(s, th); if(typeof nganHienTai!=='undefined' && nganHienTai===7 && D.cauHinh.slTab==='nap') veSoLieu(); return s; }); };
  M.henChot = function(){ clearTimeout(M.hen); M.hen = setTimeout(function(){ M.napSo().then(function(){ var ds = M.canChot(false); if(!ds.length || M.dangChot) return;
      M.chot1(ds[0]).then(function(){ M.henChot(); }, function(er){ console.warn('MTT chốt', ds[0], er); }); }); }, 6000); };
  M.luc = Date.now(); M.RANH = 60000;
  if(typeof document!=='undefined') ['pointerdown', 'keydown', 'wheel', 'touchstart', 'mousemove'].forEach(function(ev){ document.addEventListener(ev, function(){ M.luc = Date.now(); }, {passive:true, capture:true}); });
  M.ranh = function(){ if(M.dangChot || window.SL_KHONG_TU_KIEM || typeof KHO==='undefined' || !KHO.soBang || !KHO.soBang()) return; if(Date.now()-M.luc < M.RANH) return;
    M.napSo().then(function(){ var ds = M.canChot(true); if(!ds.length || M.dangChot || Date.now()-M.luc < M.RANH) return; M.chot1(ds[0]).catch(function(er){ console.warn('MTT chốt rảnh', ds[0], er); }); }); };
  if(typeof setInterval!=='undefined') setInterval(M.ranh, 30000);
  /* ---------- hiển thị ở Nạp & KT ---------- */
  M.dauCot = function(ky){ if(!M.SO || String(ky).length!==7) return ''; return M.trangThai(ky)==='cu' ? ' ⟳' : ''; };   /* 3.613: chỉ ⟳ (đã chốt, số liệu vừa đổi — app tự chốt lại); trạng thái ở rê chuột */
  M.titCot = function(ky){ var s = M.SO && M.SO[ky]; if(!s) return ''; var t = M.trangThai(ky);
    return ' · Ma trận số liệu: '+(t==='chot' ? '🔒 đã chốt' : '⟳ số liệu đổi sau lần chốt — app tự chốt lại')+' '+ngayVNsl(s.luc.slice(0, 10))+' '+s.luc.slice(11, 16)+' (dư nợ '+tdnTr(s.tong.dn)+' · '+s.tong.mon+' món · '+s.tong.kh+' KH · '+s.tong.to+' tổ)'; };
  /* 3.613: bỏ nút 🔒 Chốt lại ở ⋯ (anh: không cần anh bấm) */
  if(typeof veSoLieu==='function'){ var cuVe = veSoLieu; veSoLieu = function(){ var r = cuVe.apply(this, arguments); if(D.cauHinh.slTab==='nap' && !window.SL_KHONG_TU_KIEM){ if(!M.SO) M.napSo().then(function(){ var e = document.getElementById('tr7'); if(e && D.cauHinh.slTab==='nap') cuVe(); }); M.henChot(); } return r; }; }
  return M;
})();
