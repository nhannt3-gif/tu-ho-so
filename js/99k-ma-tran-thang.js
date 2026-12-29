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
    KHO.pdf.ds(function(e){ return e && (String(e.ngay || e.ky).slice(0, 7)===thang || String(e.ky).slice(0, 7)===thang); }).forEach(function(e){ ds.push({loai:e.loai, ky:e.ky, luc:e.luc || '', pdf:1}); });
    return ds.sort(function(a, b){ var x = a.loai+'|'+a.ky, y = b.loai+'|'+b.ky; return x<y ? -1 : x>y ? 1 : 0; }); };
  M.dau = function(thang){ return M.nguon(thang).map(function(x){ return x.loai+'|'+x.ky+'|'+x.luc; }).join(';'); };
  M.napSo = function(){ if(M.SO) return Promise.resolve(M.SO); return docFile('mtt_so').then(function(s){ M.SO = s && typeof s==='object' ? s : {}; return M.SO; }, function(){ M.SO = {}; return M.SO; }); };
  M.trangThai = function(thang){ var s = M.SO && M.SO[thang]; return !s ? 'chua' : (s.dau===M.dau(thang) ? 'chot' : 'cu'); };
  M.coTheChot = function(thang){ return !!KHO.bang('hstd', thang) && KHO.kyDat(thang); };   /* 3.615: qua cửa KHO */
  /* ---------- dựng 3 bảng ---------- */
  M.khoa = function(rows){ var k = {}; rows.forEach(function(r){ for(var f in r) if(Object.prototype.hasOwnProperty.call(r, f) && f.charAt(0)!=='_') k[f] = 1; }); return Object.keys(k); };
  M.nghi = function(){ return typeof nhuongMay==='function' ? nhuongMay() : new Promise(function(r){ setTimeout(r, 0); }); };   /* 3.620 T5 */   /* nhường máy vẽ / nhận bấm giữa các phần (bộ thật ~28.800 món) */
  M.nen = function(rows){ var ks = M.khoa(rows), cot = {}, i = 0;   /* nén từng nhóm 15 cột, nghỉ giữa nhóm */
    var mot = function(){ if(i>=ks.length) return Promise.resolve({n:rows.length, cot:cot}); var c = slNen(rows, ks.slice(i, i+15)); for(var k in c) cot[k] = c[k]; i += 15; return M.nghi().then(mot); };
    return mot(); };
  /* 3.657 (anh 12/12 "lưu trữ thống nhất" → "code hết và gộp"): lưu máy dạng bảng GỌN như kho số liệu (cột số → Float64Array, chỉ mục từ điển → Uint16/Int32Array)
     — đọc IndexedDB nhanh hơn nhiều (Mẫu 31: 330–400 ms → ~50 ms); Drive vẫn JSON mảng thường (slJsonThay); bản cũ đọc ra → tự đổi khi máy rảnh (slHenGon). Đang chốt thì không đổi (khỏi ghi đè bản mới). */
  M.gon = function(o){ if(!o || o.gon || typeof slBangGonCot!=='function' || M.dangChot) return o; var x = {}; for(var k in o) if(Object.prototype.hasOwnProperty.call(o, k)) x[k] = o[k];
    ['mon', 'to', 'diem'].forEach(function(k){ if(x[k] && x[k].cot) x[k] = slBangGonCot(x[k]); }); x.gon = 1; return x; };
  M.dung = function(K, thang){
    var B = K.B || {}, goc = kcGoc(B) || [], c = typeof MCH!=='undefined' ? MCH.ctx(K) : null;
    var trM = c ? MCH.TRUONG.filter(function(f){ return f.gop.indexOf('mon')>=0; }) : [];
    var nguon = goc.filter(function(o){ return o && o.ku; }), mon = [], i = 0;
    var phan = function(){ var het = Math.min(nguon.length, i+1500); for(; i < het; i++){ var o = nguon[i], r = {}; for(var f in o) if(Object.prototype.hasOwnProperty.call(o, f) && f.charAt(0)!=='_') r[f] = o[f];
        var x = {ku:o.ku, kh:o.kh, _o:o}; trM.forEach(function(t){ var v = t.lay(c, x); if(v!=='' && v!=null) r[t.k] = v; }); mon.push(r); }
      return i<nguon.length ? M.nghi().then(phan) : null; };   /* từng phần 1.500 món */
    return Promise.resolve(phan()).then(function(){
    var tos = KHO.dsToKy(K) || [], kqT = typeof SOPDF!=='undefined' ? SOPDF.kqgd(tos, thang) : [], phien = typeof SOPDF!=='undefined' ? (SOPDF.phienTu ? SOPDF.phienTu(kqT) : SOPDF.phienTo(tos, thang)) : {};   /* 3.622: dựng KQGD tháng 1 lần */
    var to = tos.filter(function(t){ return t && !t.trucTiep; }).map(function(t){ var ds = (K.kh || {})[t.ma] || [], kh = {}, s = {dn:0, qh:0, kn:0, lt:0, mon:0};
      ds.forEach(function(o){ if(o.kh) kh[o.kh] = 1; if(o.ku) s.mon++; s.dn += o.dn||0; s.qh += o.qh||0; s.kn += o.kn||0; s.lt += (typeof laiTon==='function' ? laiTon(o) : 0); });
      var tv = typeof tvChuan==='function' ? tvChuan(t, K) : null, cl = typeof CLT!=='undefined' ? CLT.cua(t, B) : null, p = phien[t.ma] || [];
      return {ma:t.ma, ten:t.ten || '', xa:t.xa || '', tenXa:t.tenXa || '', diem:t.diem || '', tenDiem:t.tenDiem || '', ngayGD:t.ngayGD || '', thon:t.thon || '', tenThon:t.tenThon || '', dv:t.dv || '',
        soMon:s.mon, soKH:Object.keys(kh).length, dn:s.dn, qh:s.qh, kn:s.kn, lt:s.lt,
        tvTong:tv ? tv.tong : '', tvCoNo:tv ? tv.coNo : '', tvTK105:tv ? tv.ds.filter(function(x){ return x.loai==='105'; }).length : '', tvLaiTon:tv ? tv.laiTon : '', tvChoRa:tv ? tv.choRa : '',
        cltT:cl && cl.T ? cl.T.xl || '' : '', cltTDiem:cl && cl.T ? cl.T.diem : '', cltDK:cl && cl.DK ? cl.DK.xl || '' : '', cltDKDiem:cl && cl.DK ? cl.DK.diem : '',
        kqgdSoPhien:p.length, kqgdPhien:p.map(function(r){ return [r.ngay, r.sokh, r.dn, r.tn, r.tl, r.lt, r.tg].join(','); }).join(';') }; });
    var diem = typeof SOPDF!=='undefined' ? kqT.filter(function(r){ return r.cap==='hoi'; }).map(function(r){ var o = {}; for(var f in r) if(f!=='file' && f!=='tieuFile') o[f] = r[f]; return o; }) : [];
    var kh = {}; mon.forEach(function(r){ if(r.kh) kh[r.kh] = 1; });
    return {mon:mon, to:to, diem:diem, tong:{dn:mon.reduce(function(a, r){ return a+(r.dn||0); }, 0), mon:mon.length, kh:Object.keys(kh).length, to:to.length, diem:diem.length}};
    }); };
  /* ---------- chốt + lưu ---------- */
  M.chot = function(thang){
    if(M.dangChot) return M.dangChot.then(function(){ return M.chot(thang); });
    var t0 = Date.now(), obj = null;
    return M.dangChot = M.napSo().then(function(){ return KHO.nap(thang); }).then(function(K){ if(!K || !K.B) throw new Error('Chưa dựng được số liệu '+kyVN(thang));
      var x = null, n = {}; return M.dung(K, thang).then(function(d){ x = d; return M.nen(x.mon); }).then(function(a){ n.mon = a; return M.nen(x.to); }).then(function(a){ n.to = a; return M.nen(x.diem); })
        .then(function(a){ obj = {v:1, thang:thang, luc:new Date().toISOString(), ban:APP_BAN, dau:M.dau(thang), nguon:M.nguon(thang), tong:x.tong, mon:n.mon, to:n.to, diem:a}; return docFile('mtt_'+thang); }); }).then(function(cu){ return cu ? luuFile('mtt_'+thang+'_truoc', cu).then(function(){ Object.keys(M.SO || {}).forEach(function(k){ if(k!==thang && /^\d{4}-\d{2}$/.test(k)) xoaFile('mtt_'+k+'_truoc'); }); }) : null; })   /* 3.617 A13: trên máy chỉ giữ 1 bản trước (tháng vừa chốt lại) — mỗi bản ~11 MB ở cỡ 25 nghìn món; bản cũ hơn có lịch sử phiên bản file Drive */
      .then(function(){ obj.mon = slBangGonCot(obj.mon); obj.to = slBangGonCot(obj.to); obj.diem = slBangGonCot(obj.diem); obj.gon = 1; return luuFile('mtt_'+thang, obj); })   /* 3.657: dạng gọn */
      .then(function(){ var s = M.SO[thang] || {}; M.SO[thang] = {luc:obj.luc, dau:obj.dau, tong:obj.tong, n:{mon:obj.mon.n, to:obj.to.n, diem:obj.diem.n}, ban:APP_BAN, ms:Date.now()-t0, id:s.id || '', truoc:s.luc || ''}; return luuFile('mtt_so', M.SO); })
      .then(function(){ M.dangChot = null; setTimeout(function(){ M.day(thang).catch(function(){}); }, 50); return M.SO[thang]; }, function(er){ M.dangChot = null; throw er; });
  };
  /* 3.628 (Đ4 — DONG_BO_CHUAN_0512, cách (b) anh để mặc định): đọc sổ ma_tran_so.json trên Drive TRƯỚC — tháng máy khác đã chốt cùng dấu nguồn → dùng bản đó, không tải lên lại;
     file MT_<tháng> tìm theo tên để ghi đè (không tạo bản thứ 2); tháng chỉ Drive có → nhận vào sổ máy này (mở bản Drive khi cần). Đọc sổ lỗi → dừng lượt, không ghi đè. */
  M.day = function(thang){ if(!coTheNoiDrive() || !DR.sanSang || typeof slGZ!=='function') return Promise.resolve();
    var idTM = '', soF = null, soDr = null;
    return baoDamDuong(M.thuMuc()).then(function(id){ idTM = id; return timFileTrong(M.SO_TEN, idTM); }).then(function(f){ soF = f; if(!f) return;
        return goiDrive('https://www.googleapis.com/drive/v3/files/'+f.id+'?alt=media').then(function(j){ if(!j || typeof j!=='object') throw new Error('Sổ ma trận trên Drive hỏng'); soDr = j; }); })
      .then(function(){ Object.keys(soDr || {}).forEach(function(k){ if(/^\d{4}-\d{2}$/.test(k) && !M.SO[k] && soDr[k] && soDr[k].id) M.SO[k] = soDr[k]; });
        var s = M.SO[thang], d = soDr && soDr[thang];
        if(s && d && d.id && d.dau && d.dau===s.dau){ s.id = d.id; return; }   /* máy khác đã chốt cùng nguồn → bỏ qua */
        return docFile('mtt_'+thang).then(function(obj){ if(!obj) return; return slGZ(JSON.stringify(obj, slJsonThay)).then(function(z){ var ten = M.TEN+thang+z.duoi, idCu = (s || {}).id || (d && d.id) || '';
          return (idCu ? Promise.resolve(idCu) : timFileTrong(ten, idTM).then(function(f){ return f ? f.id : ''; })).then(function(cu){ return slGhiBlob(ten, idTM, z.blob, cu, null, 1); }); })
          .then(function(r){ if(r && r.id && M.SO[thang]) M.SO[thang].id = r.id; }); }); })
      .then(function(){ var id = soF ? soF.id : (M.SO._id || ''); return slGhiBlob(M.SO_TEN, idTM, new Blob([JSON.stringify(M.SO)], {type:'application/json'}), id, null, 1); })
      .then(function(r){ if(r && r.id) M.SO._id = r.id; return luuFile('mtt_so', M.SO); }); };
  /* ---------- 3.638 (anh 08/12 "theo dõi 1 hộ vay trong năm: diễn biến dư nợ, TK 105 vào ra, CK trả gốc / lãi, tiền mặt hay 105"): LƯU VẾT 1 KHÁCH QUA CÁC THÁNG ----------
     QUY_CHUAN 15 L1: ③ dùng cho lưu vết — đọc ở trong gói này. Tháng có Mẫu 31 mà chưa chốt → chốt trước (thanh tiến độ). Chỉ mở cột cần.
     → Promise([{thang, co, mon:[dòng món của khách]}]) cho tháng 12 năm trước + 12 tháng của năm (tháng 12 năm trước = số dư đầu tháng 1). */
  M.COT_KH = ['kh', 'ku', 'ten', 'to', 'ct', 'dn', 'th', 'qh', 'kn', 'tnTH', 'tnQH', 'tnK', 'c_thu_lai_th_thang', 'c_thu_lai_qh_thang', 'c_lai_dt_trong_thang', 'nv', 'dhg', 'mucVay', 'gnT', 'ngdg', 'mc_t105'];
  M.lichSu = function(nam, kh){ nam = String(nam); kh = String(kh || '');
    var ds = [String(+nam-1)+'-12'].concat([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(function(i){ return nam+'-'+(i<10 ? '0' : '')+i; })), da = 0, tien = typeof TIEN!=='undefined';
    if(tien) TIEN.bat('hnam', 'Đọc số liệu cả năm '+nam, ds.length);
    return M.napSo().then(M.dongSo).then(function(){ return ds.reduce(function(p, th){ return p.then(function(kq){
        var loi = '', ten = function(t){ if(tien && TIEN.DS && TIEN.DS.hnam){ TIEN.DS.hnam.ten = t; TIEN.ve(); } };
        var chot = M.kiemKy(th, ten).then(function(){ if(M.trangThai(th)==='chot' || !M.coTheChot(th)) return; ten('Chốt ma trận '+kyVN(th)+' (năm '+nam+')'); return M.chot(th).catch(function(e){ loi = 'chốt lỗi: '+(e && e.message || e); }); });
        return chot.then(function(){ ten('Đọc số liệu cả năm '+nam); return M.doc(th, {bang:['mon'], cot:{mon:M.COT_KH}}); }).then(function(o){
          if(tien) TIEN.toi('hnam', ++da);
          kq.push({thang:th, co:!!o, ly:o ? '' : M.lyDo(th, loi), mon:o ? o.mon.filter(function(r){ return String(r.kh)===kh; }) : []}); return kq; }); }); }, Promise.resolve([])); })
      .then(function(kq){ if(tien) TIEN.xong('hnam'); return kq; }, function(e){ if(tien) TIEN.xong('hnam', e); throw e; }); };
  /* 3.640 (anh 11/12 "chưa ra số liệu" — chỉ ra T11 dù Drive có MT_2026-09/10): sổ máy này có thể thiếu tháng máy khác đã chốt / thiếu mã file Drive
     → trước khi đọc lưu vết, nhận mã file từ sổ ma_tran_so.json trên Drive (chỉ thêm, không ghi đè dấu nguồn máy này). Lỗi / chưa nối Drive → bỏ qua. */
  M.dongSo = function(){ if(typeof coTheNoiDrive!=='function' || !coTheNoiDrive() || typeof DR==='undefined' || !DR.sanSang) return Promise.resolve();
    return baoDamDuong(M.thuMuc()).then(function(id){ return timFileTrong(M.SO_TEN, id); }).then(function(f){ return f ? goiDrive('https://www.googleapis.com/drive/v3/files/'+f.id+'?alt=media') : null; })
      .then(function(j){ if(!j || typeof j!=='object') return; Object.keys(j).forEach(function(k){ var d = j[k]; if(!/^\d{4}-\d{2}$/.test(k) || !d || !d.id) return;
        if(!M.SO[k]) M.SO[k] = d; else if(!M.SO[k].id) M.SO[k].id = d.id; }); }).catch(function(e){ console.warn('MTT dongSo', e); }); };
  /* 3.641 (anh 11/12 "em nên tự chạy, nếu có thể" → "code và gộp"): tháng có Mẫu 31 chốt tháng mà chưa Kiểm tra kỳ (hoặc kết quả cũ) → tự chạy Kiểm tra kỳ
     (đúng hàm tab Nạp & KT, chế độ ngầm) trước khi xét chốt — tháng cũ nạp xong không mở lại thì app chưa từng kiểm. Luật Đạt / chốt không đổi. */
  M.kiemKy = function(th, ten){ if(typeof slKiemTra!=='function' || typeof slDanhGia!=='function' || typeof KHO==='undefined' || !KHO.bang('hstd', th)) return Promise.resolve();
    var g; try{ g = slDanhGia(th); }catch(e){ return Promise.resolve(); } if(g.daKiem) return Promise.resolve();
    if(ten) ten('Kiểm tra kỳ '+kyVN(th));
    return Promise.resolve().then(function(){ return slKiemTra(th, true); }).catch(function(e){ console.warn('MTT kiemKy', th, e); }); };
  /* lý do tháng không có số liệu — hiện cho anh biết cần làm gì */
  M.loiDoc = {};
  M.lyDo = function(th, loi){ if(loi) return loi; if(M.loiDoc[th]) return 'không tải được bản chốt trên Drive ('+M.loiDoc[th]+')';
    if(typeof KHO==='undefined' || !KHO.bang('hstd', th)) return 'chưa nạp Mẫu 31 chốt tháng này';
    if(!M.coTheChot(th)){ var g = null; try{ g = typeof slDanhGia==='function' ? slDanhGia(th) : null; }catch(e){}   /* 3.641: nói rõ vì sao chưa Đạt */
      var v = g ? [g.thieu.length ? 'thiếu file '+g.thieu.join(', ') : '', g.ky.length ? 'sai ngày số liệu: '+g.ky.join(', ') : '', g.ct.length ? g.ct.join(', ') : '', !g.daKiem ? 'chưa kiểm được' : ''].filter(Boolean).join(' · ') : '';
      return 'Kiểm tra kỳ chưa Đạt'+(v ? ': '+v : '')+' — chưa chốt ma trận'; }
    return 'chưa chốt ma trận tháng này'; };
  /* ---------- đọc (cửa KHO.maTran) ---------- */
  /* 3.617 A13 (anh 05/12 "code vấn đề kho em tối ưu"): opt (tùy chọn, không có = đủ như cũ) — {bang:['mon','to','diem'] chỉ mở bảng cần, cot:{mon:[trường]} chỉ giải nén cột cần}; bảng không mở → [] */
  M.mo = function(b, cot){ if(!b) return []; if(!cot) return slMoBang(b); var c = {}; cot.forEach(function(f){ if(b.cot[f]) c[f] = b.cot[f]; }); return slMoBang({n:b.n, cot:c}); };
  M.doc = function(thang, opt){ opt = opt || {}; var co = function(k){ return !opt.bang || opt.bang.indexOf(k)>=0; }, cot = opt.cot || {}; return M.napSo().then(function(){ return docFile('mtt_'+thang); }).then(function(obj){
      if(obj){ if(!obj.gon && typeof slHenGon==='function') slHenGon('mtt_'+thang, M.gon); return obj; } var s = M.SO[thang]; if(!s || !s.id || !coTheNoiDrive()) return null;
      delete M.loiDoc[thang]; return slTaiBlob(s.id).then(slMoGZ).then(function(chu){ var o = typeof chu==='string' ? JSON.parse(chu) : chu;   /* 3.640: slMoGZ đã trả đối tượng — trước đây JSON.parse lần 2 → luôn lỗi, máy khác không mở được bản chốt Drive */ o = M.gon(o); return luuFile('mtt_'+thang, o).then(function(){ return o; }); }).catch(function(e){ M.loiDoc[thang] = String(e && e.message || e); console.warn('MTT doc', thang, e); return null; }); })
    .then(function(obj){ if(!obj) return null; return {thang:obj.thang, luc:obj.luc, ban:obj.ban, tong:obj.tong, nguon:obj.nguon, dau:obj.dau, mon:co('mon') ? M.mo(obj.mon, cot.mon) : [], to:co('to') ? M.mo(obj.to, cot.to) : [], diem:co('diem') ? M.mo(obj.diem, cot.diem) : []}; }); };
  /* ---------- tự chốt ngầm (từng tháng 1, khi rảnh) ---------- */
  /* 3.613 (anh 04/12 "cái gì làm tự động thì nên làm và chỉ báo, không cần anh bấm chốt"): tự chốt mọi tháng Đạt —
     tháng đã dựng sẵn: chốt ngay (6 giây sau khi vẽ Nạp & KT); tháng cũ (phải dựng lại): chỉ khi máy RẢNH ≥ 60 giây không thao tác, mỗi lần 1 tháng, mới → cũ. Xong báo ở thanh trạng thái. */
  /* 3.621 (TK 1 rà mã 05/12): lỗi lặp lại → giãn — M.loi[tháng] = {lan, luc}: thử lại sau 30 phút, 3 lần lỗi thì dừng tới lần mở app sau (báo 1 dòng) */
  M.loi = {}; M.GIAN = 30*60000;
  M.ghiLoi = function(k, er){ var x = M.loi[k] = M.loi[k] || {lan:0, luc:0}; x.lan++; x.luc = Date.now(); console.warn('MTT', k, er);
    if(x.lan===3 && typeof ttTin==='function') ttTin('⚠ Ma trận số liệu '+k.replace(/^xl\|/, 'Excel ')+' lỗi 3 lần — tạm dừng tự làm, mở lại app để thử lại', true); };
  M.choLoi = function(k){ var x = M.loi[k]; return !!x && (x.lan>=3 || Date.now()-x.luc < M.GIAN); };
  M.canChot = function(caCu){ return KHO.dsBang('hstd').filter(function(e){ return String(e.ky).length===7; }).map(function(e){ return e.ky; }).sort().reverse()
    .filter(function(th){ return M.trangThai(th)!=='chot' && !M.choLoi(th) && M.coTheChot(th) && (caCu || KHO.daDung(th)); }); };
  M.bao = function(s, th){ var t = '🔒 Đã chốt ma trận số liệu '+kyVN(th)+' ('+s.n.mon+' món · '+s.n.to+' tổ · dư nợ '+tdnTr(s.tong.dn)+')'; if(typeof ttTin==='function') ttTin(t); else bao(t, 4); };
  M.chot1 = function(th){ var p = M.chot(th); if(typeof TIEN!=='undefined') p = TIEN.boc('mtt', 'Chốt ma trận số liệu '+kyVN(th), p);   /* 3.634 tiến độ */
    return p.then(function(s){ M.bao(s, th); if(typeof nganHienTai!=='undefined' && nganHienTai===7 && D.cauHinh.slTab==='nap') veSoLieu(); return s; }); };
  M.henChot = function(){ clearTimeout(M.hen); M.hen = setTimeout(function(){ M.napSo().then(function(){ var ds = M.canChot(false); if(!ds.length || M.dangChot) return;
      M.chot1(ds[0]).then(function(){ M.henChot(); }, function(er){ M.ghiLoi(ds[0], er); }); }); }, 6000); };
  M.luc = Date.now(); M.RANH = 60000;
  if(typeof document!=='undefined') ['pointerdown', 'keydown', 'wheel', 'touchstart', 'mousemove'].forEach(function(ev){ document.addEventListener(ev, function(){ M.luc = Date.now(); }, {passive:true, capture:true}); });
  M.ranh = function(){ if(M.dangChot || window.SL_KHONG_TU_KIEM || typeof KHO==='undefined' || !KHO.soBang || !KHO.soBang()) return; if(Date.now()-M.luc < M.RANH || (typeof document!=='undefined' && document.hidden)) return;   /* 3.621: tab ẩn thì bỏ */
    M.napSo().then(function(){ var ds = M.canChot(true); if(M.dangChot || Date.now()-M.luc < M.RANH) return;
      if(ds.length) return M.chot1(ds[0]).catch(function(er){ M.ghiLoi(ds[0], er); });
      var xl = M.choXL ? M.choXL().filter(function(th){ return !M.choLoi('xl|'+th); }) : []; if(xl.length && !M.dangXL){ M.dangXL = 1; (typeof TIEN!=='undefined' ? TIEN.boc('mttxl', 'Lưu Excel ma trận '+kyVN(xl[0]), M.dayXL(xl[0])) : M.dayXL(xl[0])).then(function(ok){ M.dangXL = 0; if(ok===false) M.ghiLoi('xl|'+xl[0], 'chưa nối Drive'); }, function(er){ M.dangXL = 0; M.ghiLoi('xl|'+xl[0], er); }); } }); };   /* 3.614 b2: hết tháng cần chốt → lập Excel dễ đọc (rảnh) */
  if(typeof setInterval!=='undefined') setInterval(M.ranh, 30000);
  /* ---------- 3.614 b2 (anh 04/12 "code và gộp"): 📊 BẢN EXCEL DỄ ĐỌC Số liệu/<tháng>/MA_TRAN_<tháng>.xlsx ----------
     4 sheet: Thông tin (tháng, lúc chốt, tổng kiểm, file nguồn) · Món (cột chính ~40, dòng 2 = nguồn) · Tổ · Điểm KQGD. Dựng từ bản đã chốt (KHO.maTran),
     không dựng lại số. Tự lưu Drive khi máy RẢNH (ghi Excel cả tháng nặng — không làm lúc anh đang thao tác); ⋯ › Tải & xuất có nút tải về máy. */
  M.XL = 'MA_TRAN_';
  /* 3.615: tên theo quy tắc kho Số liệu <MÃ>_<ngày số liệu> (PHOI_HOP mục 4) — MA_TRAN_<ngày cuối tháng>.xlsx; mã file Drive ghi sổ SO[tháng].xlId (quy chuẩn mục 12) */
  M.tenXL = function(thang){ return M.XL+tdnCuoiKy(thang)+'.xlsx'; };
  if(typeof KHO!=='undefined' && KHO.giuTen) KHO.giuTen(/^MA_TRAN_\d{4}-\d{2}-\d{2}\.xlsx$/);
  var ngX = function(v){ v = String(v || ''); return /^\d{4}-\d{2}-\d{2}/.test(v) ? ngayVNsl(v.slice(0, 10)) : v; };
  M.tenLoai = function(x){ var L = typeof slLoai==='function' ? slLoai(x.loai) : null; if(L) return L.ten;
    return /^cltT/.test(x.loai) ? 'CLT02 tháng' : /^cltDK/.test(x.loai) ? 'CLT02 định kỳ' : /kq/i.test(x.loai) ? 'KQGD' : String(x.loai); };
  M.TO_COT = [['ma', 'Mã tổ'], ['ten', 'Tổ trưởng / tên tổ'], ['tenXa', 'Xã / phường'], ['tenDiem', 'Điểm GD'], ['ngayGD', 'Ngày GDXA'], ['tenThon', 'Ấp / khu phố'], ['hoi', 'Hội'],
    ['soMon', 'Số món'], ['soKH', 'Số KH'], ['dn', 'Dư nợ', 1], ['qh', 'Quá hạn', 1], ['kn', 'Khoanh', 1], ['lt', 'Lãi tồn', 1],
    ['tvTong', 'Tổ viên (tổng)'], ['tvCoNo', 'Tổ viên còn dư nợ'], ['tvTK105', 'Tất nợ còn TK 105'], ['tvLaiTon', 'Tổ viên còn lãi tồn'], ['tvChoRa', 'Cần cho ra'],
    ['cltT', 'CLT02 tháng — xếp loại'], ['cltTDiem', 'CLT02 tháng — điểm'], ['cltDK', 'CLT02 định kỳ — xếp loại'], ['cltDKDiem', 'CLT02 định kỳ — điểm'],
    ['kqgdSoPhien', 'Số phiên KQGD'], ['kqgdPhien', 'Từng phiên KQGD (ngày: số KH · dư nợ · thu nợ · thu lãi · lãi tồn · tiền gửi)']];
  M.phienChu = function(s){ return String(s || '').split(';').filter(Boolean).map(function(p){ var v = p.split(',');
      return ngX(v[0])+': '+[v[1]+' KH'].concat(v.slice(2).map(function(n){ return (+n || 0).toLocaleString('vi-VN'); })).join(' · '); }).join(' | '); };
  M.aoa = function(m){
    var theoMa = {}; (m.to || []).forEach(function(t){ theoMa[t.ma] = t; });
    var tt = [['MA TRẬN SỐ LIỆU CHỐT THÁNG '+kyVN(m.thang)], [], ['Tháng', kyVN(m.thang)], ['Lúc chốt', ngX(m.luc)+' '+String(m.luc || '').slice(11, 16)], ['Bản app', m.ban || ''],
      [], ['TỔNG KIỂM'], ['Dư nợ (đồng)', m.tong.dn], ['Số món', m.tong.mon], ['Số KH', m.tong.kh], ['Số tổ', m.tong.to], ['Dòng KQGD (Hội × phiên)', m.tong.diem || 0],
      [], ['FILE NGUỒN ĐÃ DÙNG'], ['Loại', 'Kỳ', 'Lúc nạp', 'Kho']].concat((m.nguon || []).map(function(x){ return [M.tenLoai(x), ngX(x.ky), x.luc ? ngX(x.luc)+' '+String(x.luc).slice(11, 16) : '', x.pdf ? 'Ma trận PDF' : 'Số liệu']; }))
      .concat([[], ['CÁC SHEET'], ['Món', 'Mỗi món vay Mẫu 31 cuối tháng (bỏ món hủy) 1 dòng — cột chính + trường bổ sung; dòng 2 ghi nguồn từng cột. Đủ ~175 cột Mẫu 31 ở bản app (_Hệ thống/ma_tran).'],
        ['Tổ', 'Mỗi tổ 1 dòng: địa bàn, số món / KH, dư nợ, tổ viên, CLT02, KQGD từng phiên'], ['Điểm KQGD', 'Mỗi điểm × phiên × Hội 1 dòng, số theo file KQGD'],
        [], ['Ghi chú', 'File do app tự lập sau khi chốt ma trận — không sửa tay; số liệu đổi thì app chốt lại và ghi đè file này.']]);
    var cot = MCH.COT.map(function(x){ return {ten:x[0], nguon:'Mẫu 31', lay:x[1]}; }), co = {};
    (m.mon || []).forEach(function(r){ for(var k in r) if(/^mc_/.test(k)) co[k] = 1; });
    MCH.TRUONG.forEach(function(f){ if(co[f.k]) cot.push({ten:f.ten, nguon:f.nguon, k:f.k}); });
    var mon = [['STT'].concat(cot.map(function(x){ return x.ten; })), ['Nguồn'].concat(cot.map(function(x){ return x.nguon; }))];
    (m.mon || []).forEach(function(o, i){ var t = theoMa[toMaCua(o)], d = t ? {xa:String(t.tenXa || '').replace(/^(Xã|Phường|Thị trấn)\s+/i, ''), diem:t.tenDiem ? 'Điểm '+String(t.tenDiem).replace(/\s*·?\s*ngày\s*\d+.*$/i, '') : '',
        hoi:typeof tdnHoi==='function' ? tdnHoi(t.dv) : '', to:'Tổ '+String(t.ten || '').replace(/^Tổ\s+/i, '')+' ('+t.ma+')'} : {xa:'', diem:'', hoi:'', to:toMaCua(o) || ''};
      mon.push([i+1].concat(cot.map(function(c){ var v = c.k ? o[c.k] : c.lay(null, o, d); return v==null ? '' : v; }))); });
    var to = [M.TO_COT.map(function(c){ return c[1]; })].concat((m.to || []).map(function(t){ return M.TO_COT.map(function(c){ var v = t[c[0]];
      if(c[0]==='hoi') return typeof tdnHoi==='function' ? tdnHoi(t.dv) : (t.dv || ''); if(c[0]==='kqgdPhien') return M.phienChu(v); if(c[0]==='ngayGD') return ngX(v); return v==null ? '' : v; }); }));
    var kq = typeof SOPDF!=='undefined' ? SOPDF.THU_KQ.filter(function(k){ return (m.diem || []).some(function(r){ return r[k]!==undefined; }); }) : [];
    var diem = [['Ngày phiên', 'Xã', 'Điểm GD', 'Hội'].concat(kq.map(function(k){ return SOPDF.TEN_KQ[k] || k; }))].concat((m.diem || []).map(function(r){
      return [ngX(r.ngay), r.xa || '', r.diem || '', r.hoi || ''].concat(kq.map(function(k){ return r[k]==null ? '' : r[k]; })); }));
    return {'Thông tin':tt, 'Món':mon, 'Tổ':to, 'Điểm KQGD':diem}; };
  /* 3.617 A13: sheet Món chỉ cần cột Bảng món chuẩn + trường bổ sung — đọc tên trường từ chính hàm cột (MCH.COT, ctNgan, laiTon, toMaCua), không giải nén cả ~180 cột */
  M.cotMon = function(){ var k = {to:1, kh:1, ku:1}, nguon = MCH.COT.map(function(x){ return String(x[1]); }).concat([ctNgan, laiTon, toMaCua].map(String)).join('\n');
    (nguon.match(/\bo\.([A-Za-z_]\w*)/g) || []).forEach(function(x){ k[x.slice(2)] = 1; }); MCH.TRUONG.forEach(function(f){ k[f.k] = 1; }); return Object.keys(k); };
  M.xlsx = function(thang){ return Promise.all([KHO.maTran(thang, {cot:{mon:M.cotMon()}}), xongTV]).then(function(a){ var m = a[0]; if(!m) throw new Error('Tháng '+kyVN(thang)+' chưa chốt ma trận số liệu');
      if(!window.XLSX) throw new Error('Chưa tải được bộ ghi Excel — có mạng một lần rồi thử lại'); var A = M.aoa(m), wb = XLSX.utils.book_new();
      Object.keys(A).forEach(function(k){ var ws = XLSX.utils.aoa_to_sheet(A[k]); if(k==='Thông tin') ws['!cols'] = [{wch:26}, {wch:60}, {wch:18}, {wch:14}]; XLSX.utils.book_append_sheet(wb, ws, k); });
      return new Blob([XLSX.write(wb, {type:'array', bookType:'xlsx', compression:true})], {type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'}); }); };
  M.tai = function(thang){ batChay(true, 'Đang lập Excel ma trận '+kyVN(thang)+'…'); return M.xlsx(thang).then(function(b){ tatChay(); taiXuongBlob(b, M.tenXL(thang)); },
      function(er){ tatChay(); baoLoi('Lập Excel ma trận lỗi: '+(er && er.message || er)); }); };
  /* lưu Drive Số liệu/<tháng>/ — ghi đè bản cũ; SO[tháng].xl = lúc chốt đã có Excel */
  M.choXL = function(){ return Object.keys(M.SO || {}).filter(function(th){ return /^\d{4}-\d{2}$/.test(th) && M.SO[th].xl!==M.SO[th].luc && M.trangThai(th)==='chot'; }).sort().reverse(); };
  M.dayXL = function(thang){ if(!coTheNoiDrive() || !DR.sanSang) return Promise.resolve(false); var s = M.SO[thang], luc = s.luc, ten = M.tenXL(thang), idTM = '';
    return baoDamDuong(D.cauHinh.thumuc+'/Số liệu/'+thang).then(function(id){ idTM = id; return M.xlsx(thang); }).then(function(b){ return (s.xlId ? Promise.resolve({id:s.xlId}) : timFileTrong(ten, idTM)).then(function(cu){ return slGhiBlob(ten, idTM, b, cu ? cu.id : null, cu ? null : {description:'Ma trận số liệu chốt tháng '+kyVN(thang)+' — app Tủ hồ sơ tự lập, không sửa tay'}); }); })
      .then(function(r){ if(M.SO[thang] && M.SO[thang].luc===luc){ M.SO[thang].xl = luc; if(r && r.id) M.SO[thang].xlId = r.id; } return luuFile('mtt_so', M.SO); }).then(function(){ return true; }); };
  /* ---------- hiển thị ở Nạp & KT ---------- */
  M.dauCot = function(ky){ if(!M.SO || String(ky).length!==7) return ''; return M.trangThai(ky)==='cu' ? ' ⟳' : ''; };   /* 3.613: chỉ ⟳ (đã chốt, số liệu vừa đổi — app tự chốt lại); trạng thái ở rê chuột */
  M.titCot = function(ky){ var s = M.SO && M.SO[ky]; if(!s) return ''; var t = M.trangThai(ky);
    return ' · Ma trận số liệu: '+(t==='chot' ? '🔒 đã chốt' : '⟳ số liệu đổi sau lần chốt — app tự chốt lại')+' '+ngayVNsl(s.luc.slice(0, 10))+' '+s.luc.slice(11, 16)+' (dư nợ '+tdnTr(s.tong.dn)+' · '+s.tong.mon+' món · '+s.tong.kh+' KH · '+s.tong.to+' tổ)'; };
  /* 3.613: bỏ nút 🔒 Chốt lại ở ⋯ (anh: không cần anh bấm) */
  M.nut = function(ky){ return M.SO && M.SO[ky] ? '<button class="nho" data-lenh="mtt.tai" data-dong="1" data-a="'+ky+'" title="4 sheet Thông tin · Món · Tổ · Điểm KQGD từ ma trận đã chốt; bản trên Drive Số liệu/'+ky+'/ app tự lưu khi máy rảnh">📊 Tải Excel ma trận '+kyVN(ky)+'</button>' : ''; };   /* 3.614 b2 */
  if(typeof gdDangKy==='function') gdDangKy('mtt', {tai:function(el){ M.tai(el.getAttribute('data-a')); }});
  if(typeof veSoLieu==='function'){ var cuVe = veSoLieu; veSoLieu = function(){ var r = cuVe.apply(this, arguments); if(D.cauHinh.slTab==='nap' && !window.SL_KHONG_TU_KIEM){ if(!M.SO) M.napSo().then(function(){ var e = document.getElementById('tr7'); if(e && D.cauHinh.slTab==='nap') cuVe(); }); M.henChot(); } return r; }; }
  return M;
})();
