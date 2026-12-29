/* ===== 3.655 (anh 12/12/2026: "do phần ghi chú làm đầu tiên nên còn kiểu cũ nên đồng bộ theo chuẩn mới, nền màu vàng hay gì đó chỉ là giao diện còn tất cả nên đồng bộ trong app"
   · trước đó "code hết và gộp" bước thống nhất lưu trữ): ĐỒNG BỘ LỊCH THEO KHUÔN CHUNG (DBL) =====
   - Lịch việc · TO-DO · Note màu · cuộc họp · ghi chép ngày đi qua NHẬT KÝ ĐỒNG BỘ (js/36b DBN, sổ 'lc') như danh sách hồ sơ / số liệu / kho PDF / cài đặt:
     mỗi mục 1 khóa (v|id việc · n|id mẩu ghi chú · k|ngày ghi chép), đẩy = file thay đổi nhỏ, bản Drive xác nhận sau thắng, kéo xong mới đẩy.
   - Trước 3.655: đẩy GHI ĐÈ cả _Hệ thống/lich.json mà không kéo về gộp trước (máy chỉ kéo 1 lần lúc nối Drive) → 2 máy cùng ghi có thể mất ghi chú của nhau.
   - lich.json vẫn ghi cho máy chưa cập nhật (thôi khi anh bật "Máy cũ đã cập nhật hết" — D.cauHinh.kdBoCu); đọc lich.json: mục đã theo nhật ký (có tem) bỏ qua.
   - Kéo: mỗi phút (tab đang mở, đã nối Drive) + khi quay lại app. Cắm rút: tắt nhật ký đồng bộ (công tắc chung / riêng của DBN) → về đường cũ. ES5, 1 không gian tên. */
var DBL = (function(){
  var M = {TM:'_Hệ thống/lich', dang:null, luc:0};
  M.bat = function(){ return typeof DBN!=='undefined' && DBN.bat() && typeof lcData==='function'; };
  M.chup = function(){ var L = lcData(), c = {};
    (L.viec || []).forEach(function(v){ if(v && v.id) c['v|'+v.id] = v; });
    (L.note || []).forEach(function(m){ if(m && m.id) c['n|'+m.id] = m; });
    Object.keys(L.nhatKy || {}).forEach(function(ng){ if(L.nhatKy[ng]) c['k|'+ng] = L.nhatKy[ng]; });
    return c; };
  M.ap = function(k, v){ var L = lcData(), i = k.indexOf('|'), lo = k.slice(0, i), id = k.slice(i+1), luc = new Date().toISOString(), arr, j;
    M.doi = true;
    if(lo==='k'){ L.nhatKy = L.nhatKy || {}; if(v===null) delete L.nhatKy[id]; else L.nhatKy[id] = v; return; }
    if(lo==='v'){ arr = L.viec = L.viec || []; } else if(lo==='n'){ arr = L.note = L.note || []; } else return;
    j = arr.findIndex(function(x){ return x && x.id===id; });
    if(v===null){ if(j>=0) arr.splice(j, 1);   /* dấu xóa cho đường cũ (lich.json) — máy chưa cập nhật cũng bỏ */
      if(lo==='v'){ L.daXoa = L.daXoa || []; if(!L.daXoa.some(function(x){ return x.id===id; })) L.daXoa.push({id:id, luc:luc}); }
      else { L.noteXoa = L.noteXoa || []; if(!L.noteXoa.some(function(x){ return x.id===id; })) L.noteXoa.push({id:id, luc:luc}); }
      return; }
    if(j>=0) arr[j] = v; else arr.push(v); };
  /* mục đã theo nhật ký (có tem) → bỏ khỏi bản lich.json trước khi gộp kiểu cũ (không để file cũ đè bản Drive xác nhận sau) */
  M.loc = function(r){ if(!r || !M.bat() || !DBN.TT.lc || !DBN.TT.lc.goc) return r; var co = function(k){ return DBN.laTem('lc', k); }, ra = {};
    Object.keys(r).forEach(function(k){ ra[k] = r[k]; });
    if(Array.isArray(ra.viec)) ra.viec = ra.viec.filter(function(v){ return !(v && v.id && co('v|'+v.id)); });
    if(Array.isArray(ra.note)) ra.note = ra.note.filter(function(m){ return !(m && m.id && co('n|'+m.id)); });
    if(ra.nhatKy){ var nk = {}; Object.keys(ra.nhatKy).forEach(function(ng){ if(!co('k|'+ng)) nk[ng] = ra.nhatKy[ng]; }); ra.nhatKy = nk; }
    if(Array.isArray(ra.daXoa)) ra.daXoa = ra.daXoa.filter(function(x){ return !(x && co('v|'+x.id)); });
    if(Array.isArray(ra.noteXoa)) ra.noteXoa = ra.noteXoa.filter(function(x){ return !(x && co('n|'+x.id)); });
    return ra; };
  M.dangKy = function(){ if(typeof DBN==='undefined' || DBN.SO.lc) return; DBN.dangKy('lc', {chup:M.chup, ap:M.ap}); if(DBN.TEN_SO) DBN.TEN_SO.lc = 'Lịch · ghi chú'; };
  /* 1 lượt: kéo xong mới đẩy; có mục mới từ máy khác → lưu + vẽ lại Hôm nay */
  M.dong = function(){ if(!M.bat() || typeof coTheNoiDrive!=='function' || !coTheNoiDrive() || typeof DR==='undefined' || !DR.sanSang) return Promise.resolve(null);
    if(M.dang) return M.dang; M.dangKy(); var idTM = ''; M.doi = false;
    return M.dang = DBN.nap('lc').then(function(){ return baoDamDuong(D.cauHinh.thumuc+'/'+M.TM); }).then(function(id){ idTM = id; return DBN.ganTM('lc', id); })
      .then(function(){ return DBN.TT.lc.goc ? null : DBN.khoiDau('lc', M.chup()); })   /* lần đầu: mục đang có coi như đã đồng bộ (đã qua lich.json) */
      .then(function(){ return DBN.dong('lc', idTM); })
      .then(function(x){ M.dang = null; M.luc = Date.now();
        if(M.doi){ luu(); if(typeof veLich==='function') try{ veLich(); }catch(e){} }
        if(x) DBN.don('lc', idTM); return x; },
        function(e){ M.dang = null; console.warn('Nhật ký lịch chưa đồng bộ được', e); return null; }); };
  /* nối vào đường cũ */
  if(typeof dayLichLenDrive==='function'){ var dayCu = dayLichLenDrive;
    dayLichLenDrive = function(){ if(!M.bat()) return dayCu.apply(this, arguments);
      return M.dong().then(function(){ return D.cauHinh && D.cauHinh.kdBoCu ? null : dayCu(); }); }; }   /* máy cũ còn dùng → vẫn ghi lich.json */
  if(typeof gopLich==='function'){ var gopCu = gopLich; gopLich = function(r){ return gopCu(M.loc(r)); }; }
  if(typeof taiLichTuDrive==='function'){ var taiCu = taiLichTuDrive;
    taiLichTuDrive = function(){ return taiCu.apply(this, arguments).then(function(n){ return M.dong().then(function(){ return n; }); }); }; }
  /* kéo mỗi phút + khi quay lại app */
  if(typeof setInterval!=='undefined') setInterval(function(){ if(typeof document!=='undefined' && document.hidden) return; if(Date.now()-M.luc < 55000) return; M.dong(); }, 60000);
  if(typeof document!=='undefined') document.addEventListener('visibilitychange', function(){ if(document.visibilityState==='visible' && Date.now()-M.luc > 20000) M.dong(); });
  setTimeout(function(){ M.dangKy(); if(typeof DBN!=='undefined') DBN.nap('lc'); }, 0);
  return M;
})();
