/* ===== 3.695 (anh 26/12 "em rà lại xem tất cả ghi chú cũ ghi ở đâu cho hiện ra lại" — duyệt "Code 3.695 đủ 3 việc"): GHI CHÚ HÔM NAY — TẤT CẢ · TÌM LẠI · SAO LƯU =====
   ① 📜 Tất cả ghi chú: mọi mẩu (▤ dòng, Note màu, 📓 họp, ghi chép cũ chưa tách) của mọi ngày — nhóm theo ngày (mới trước), ô tìm, bấm → về đúng ngày đó.
   ② ♻ Tìm ghi chú đã mất: quét các nguồn còn giữ — bản sao lưu đầu ngày (máy + Drive, có ghi chú từ 3.695), _Hệ thống/lich.json + các phiên bản cũ Google Drive giữ,
      file thay đổi của đồng bộ lịch (_Hệ thống/lich, ~30 ngày), bản cũ lúc chuyển lưu IndexedDB → mẩu không còn trong máy → anh tích → đưa về đúng ngày, bỏ dấu xóa.
      Chỉ THÊM, không đè mẩu đang có.
   ③ Sao lưu đầu ngày (js/17) mang theo ghi chú (goiSL); 🛟 Lấy lại thêm mẩu thiếu (không lấy mẩu anh đã xóa). ES5, 1 không gian tên GCTC. */
var GCTC = (function(){
  var M = {tim:'', KQ:null, CHON:{}};
  var h = function(s){ return typeof coChuHTML==='function' ? coChuHTML(String(s == null ? '' : s)) : String(s == null ? '' : s); };
  M.L = function(){ return typeof ntData==='function' ? ntData() : lcData(); };
  M.chu = function(m){ if(!m) return ''; var s = String(m.nd || '');
    if(m.kieu==='hop' && m.hop){ var p = m.hop; s = [p.loai, p.chuTri ? 'chủ trì '+p.chuTri : '', s].concat((p.kl || []).map(function(k){ return k && k.nd; })).filter(function(x){ return x && String(x).trim(); }).join(' · '); }
    return s.trim(); };
  M.loai = function(m){ return m.kieu==='hop' ? '📓 Họp' : m.kieu==='dong' ? (m.xong ? '✓ Việc' : '▤ Việc') : m.chung ? '✎ Ghi chép' : '⬚ Note'; };
  /* ---------- ① Tất cả ---------- */
  M.tatCa = function(){ var L = M.L(), ra = [], co = {};
    (L.note || []).forEach(function(m){ var c = M.chu(m); if(!c || !m.ngay) return; ra.push({ngay:m.ngay, chu:c, loai:M.loai(m), xong:!!m.xong, ghim:!!m.ghim, id:m.id}); co[m.ngay] = 1; });
    Object.keys(L.nhatKy || {}).forEach(function(ng){ var t = String((L.nhatKy[ng] || {}).text || '').trim();   /* ghi chép cũ chưa chuyển thành mẩu (ntData thường đã chuyển — không hiện 2 lần) */
      if(t && !(L.note || []).some(function(m){ return m.ngay===ng && m.chung; })) ra.push({ngay:ng, chu:t, loai:'✎ Ghi chép cũ', id:'nk_'+ng}); });
    return ra.sort(function(a, b){ return b.ngay.localeCompare(a.ngay); }); };
  M.mo = function(){ M.tim = ''; moHop('<div class="hop-tit">📜 Tất cả ghi chú</div><div class="gctc-dau"><input id="gctc-tim" placeholder="Tìm chữ trong ghi chú…" data-lenh="gctc.go" data-su="input">'+
      '<button class="nho" data-lenh="gctc.timMat" title="Quét các nguồn còn giữ (sao lưu, Drive) tìm mẩu đã mất">♻ Tìm ghi chú đã mất</button></div><div id="gctc-ds"></div>'+
      '<div class="hang-nut"><button class="nho" data-lenh="hop.dong">Đóng</button></div>', true); M.css(); M.ve(); setTimeout(function(){ var e = document.getElementById('gctc-tim'); if(e) e.focus(); }, 30); };
  M.ve = function(){ var e = document.getElementById('gctc-ds'); if(!e) return;
    var t = typeof boDau==='function' ? boDau(M.tim) : M.tim.toLowerCase(), ds = M.tatCa().filter(function(x){ return !t || (typeof boDau==='function' ? boDau(x.chu) : x.chu.toLowerCase()).indexOf(t)>=0; });
    if(!ds.length){ e.innerHTML = '<div class="rong">'+(M.tim ? 'Không có ghi chú nào chứa "'+h(M.tim)+'".' : 'Chưa có ghi chú nào.')+'</div>'; return; }
    var nh = [], theo = {}; ds.forEach(function(x){ if(!theo[x.ngay]){ theo[x.ngay] = []; nh.push(x.ngay); } theo[x.ngay].push(x); });
    var MAX = 120;
    e.innerHTML = '<div class="gctc-dem">'+ds.length+' ghi chú · '+nh.length+' ngày</div>'+nh.slice(0, MAX).map(function(ng){
      return '<div class="gctc-ngay" data-lenh="gctc.ve1" data-v="'+ng+'" title="Mở ngày này"><b>'+lcDMY(ng)+'</b> <small>'+theo[ng].length+' · bấm để mở ngày</small></div>'+
        theo[ng].map(function(x){ return '<div class="gctc-dong'+(x.xong ? ' xong' : '')+'" data-lenh="gctc.ve1" data-v="'+ng+'"><span class="gctc-loai">'+h(x.loai)+(x.ghim ? ' 📌' : '')+'</span> '+h(x.chu.length>220 ? x.chu.slice(0, 220)+'…' : x.chu)+'</div>'; }).join(''); }).join('')+
      (nh.length>MAX ? '<div class="rong">… còn '+(nh.length-MAX)+' ngày — gõ chữ để tìm.</div>' : ''); };
  M.ve1 = function(ng){ if(!ng) return; dongHop(); var d = lcNgay(ng); LICH.chon = ng; LICH.nam = d.getFullYear(); LICH.thang = d.getMonth(); if(typeof veLich==='function') veLich(); };
  /* ---------- ③ sao lưu ---------- */
  M.goiSL = function(){ var L = lcData(); return {note:L.note || [], nhatKy:L.nhatKy || {}, viec:L.viec || []}; };
  /* mẩu trong 1 nguồn mà máy đang thiếu; boXoa: bỏ mẩu anh đã xóa (có dấu noteXoa) */
  M.thieu = function(lich, boXoa){ if(!lich || !Array.isArray(lich.note)) return [];
    var L = M.L(), co = {}, xoa = {}; (L.note || []).forEach(function(m){ co[m.id] = 1; }); (L.noteXoa || []).forEach(function(x){ xoa[x.id] = x.luc; });
    return lich.note.filter(function(m){ return m && m.id && m.ngay && !co[m.id] && M.chu(m) && !(boXoa && xoa[m.id]); }); };
  M.them = function(ds){ var L = M.L(), co = {}, bay = new Date().toISOString(), n = 0, bo = {};
    (L.note || []).forEach(function(m){ co[m.id] = 1; });
    ds.forEach(function(m){ if(!m || co[m.id]) return; var x = JSON.parse(JSON.stringify(m)); x.suaLuc = bay; L.note.push(x); co[m.id] = 1; bo[m.id] = 1; n++; });
    L.noteXoa = (L.noteXoa || []).filter(function(x){ return !bo[x.id]; });
    if(n){ luu(); if(typeof henDongBoLich==='function') henDongBoLich(); if(typeof veLich==='function') veLich(); }
    return n; };
  /* ---------- ② tìm ghi chú đã mất ---------- */
  M.nguon = function(){ var nguon = [], gom = function(ten, p){ nguon.push(p.then(function(ds){ return {ten:ten, ds:ds || []}; }, function(e){ return {ten:ten, ds:[], loi:String(e && e.message || e)}; })); };
    var lay = function(j){ return j && j.lich ? j.lich.note || [] : []; };
    if(typeof dsSaoLuuMay==='function') gom('Bản sao lưu trong máy', dsSaoLuuMay().then(function(ds){ return Promise.all(ds.map(function(x){ return docSaoLuu(x).then(lay, function(){ return []; }); })); }).then(M.phang));
    if(typeof docFile==='function') gom('Bản cũ lúc chuyển lưu IndexedDB', docFile('ln:banCu').then(function(b){ return b && b.text ? b.text() : typeof b==='string' ? b : null; }).then(function(s){ var j = s ? JSON.parse(s) : null; return j && j.lich ? j.lich.note || [] : []; }));
    var dr = typeof coTheNoiDrive==='function' && coTheNoiDrive() && typeof DR!=='undefined' && DR.sanSang;
    if(dr){
      if(typeof dsSaoLuuDrive==='function') gom('Bản sao lưu trên Drive', dsSaoLuuDrive().then(function(ds){ return Promise.all(ds.map(function(x){ return docSaoLuu(x).then(lay, function(){ return []; }); })); }).then(M.phang));
      var he = D.cauHinh.thumuc+'/_Hệ thống';
      gom('lich.json + phiên bản cũ trên Drive', baoDamDuong(he).then(function(id){ return timFileTrong('lich.json', id); }).then(function(f){ if(!f) return [];
        return goiDrive('https://www.googleapis.com/drive/v3/files/'+f.id+'/revisions?fields=revisions(id,modifiedTime)&pageSize=200').then(function(r){ return (r && r.revisions) || []; }, function(){ return []; })
          .then(function(rv){ var ds = [goiDrive('https://www.googleapis.com/drive/v3/files/'+f.id+'?alt=media')].concat(rv.slice(-60).map(function(x){ return goiDrive('https://www.googleapis.com/drive/v3/files/'+f.id+'/revisions/'+x.id+'?alt=media'); }));
            return Promise.all(ds.map(function(p){ return p.then(function(j){ return j && Array.isArray(j.note) ? j.note : []; }, function(){ return []; }); })); }).then(M.phang); }));
      gom('File thay đổi đồng bộ lịch (~30 ngày)', baoDamDuong(he+'/lich').then(function(id){
        return goiDrive('https://www.googleapis.com/drive/v3/files?q='+encodeURIComponent("'"+id+"' in parents and trashed=false")+'&fields=files(id,name)&pageSize=1000'); })
        .then(function(kq){ var fs = ((kq && kq.files) || []).filter(function(f){ return /\.json$/.test(f.name); });
          return Promise.all(fs.map(function(f){ return goiDrive('https://www.googleapis.com/drive/v3/files/'+f.id+'?alt=media').then(function(j){ var ra = [];
            if(j && j.muc) Object.keys(j.muc).forEach(function(k){ if(/^n\|/.test(k) && j.muc[k] && typeof j.muc[k]==='object') ra.push(j.muc[k]); });
            if(j && Array.isArray(j.note)) ra = ra.concat(j.note);
            return ra; }, function(){ return []; }); })); }).then(M.phang));
    }
    return Promise.all(nguon).then(function(kq){ return {kq:kq, drive:dr}; }); };
  M.phang = function(a){ return [].concat.apply([], a || []); };
  M.timMat = function(){ var e = document.getElementById('gctc-ds'); if(e) e.innerHTML = '<div class="rong">♻ Đang quét các nguồn còn giữ…</div>';
    return M.nguon().then(function(r){ var L = M.L(), xoa = {}, theo = {}; (L.noteXoa || []).forEach(function(x){ xoa[x.id] = x.luc; });
      r.kq.forEach(function(n){ n.thay = 0; M.thieu({note:n.ds}).forEach(function(m){ var c = theo[m.id]; n.thay++; if(!c || (m.suaLuc || '') > (c.m.suaLuc || '')) theo[m.id] = {m:m, nguon:n.ten}; }); });
      var ds = Object.keys(theo).map(function(k){ return theo[k]; }).sort(function(a, b){ return b.m.ngay.localeCompare(a.m.ngay); });
      M.KQ = {ds:ds, kq:r.kq, drive:r.drive, xoa:xoa}; M.CHON = {}; ds.forEach(function(x){ if(!xoa[x.m.id]) M.CHON[x.m.id] = 1; });
      M.veMat(); return M.KQ; }); };
  M.veMat = function(){ var e = document.getElementById('gctc-ds'), K = M.KQ; if(!e || !K) return;
    var nguon = '<div class="gctc-nguon"><b>Đã quét:</b> '+K.kq.map(function(n){ return h(n.ten)+' — '+(n.loi ? 'không đọc được' : n.ds.length+' mẩu, '+n.thay+' không còn trong máy'); }).join(' · ')+
      (K.drive ? '' : ' · <i>chưa nối Drive — chưa quét được các nguồn trên Drive</i>')+'</div>';
    if(!K.ds.length){ e.innerHTML = nguon+'<div class="rong">Không tìm thấy ghi chú nào đã mất trong các nguồn trên.</div><div class="hang-nut"><button class="nho" data-lenh="gctc.veTat">← Tất cả ghi chú</button></div>'; return; }
    var n = Object.keys(M.CHON).length;
    e.innerHTML = nguon+'<div class="gctc-dem">Tìm thấy <b>'+K.ds.length+'</b> mẩu không còn trong máy — tích mẩu muốn lấy lại (mẩu anh đã xóa để bỏ tích sẵn).</div>'+
      K.ds.map(function(x){ var m = x.m, xo = K.xoa[m.id];
        return '<label class="gctc-dong"><input type="checkbox" data-lenh="gctc.chon" data-su="change" data-v="'+h(m.id)+'"'+(M.CHON[m.id] ? ' checked' : '')+'> <b>'+lcDMY(m.ngay)+'</b> <span class="gctc-loai">'+h(M.loai(m))+'</span> '+
          h(M.chu(m).slice(0, 220))+' <small class="gctc-mo">'+h(x.nguon)+(xo ? ' · đã xóa '+String(xo).slice(0, 10) : '')+'</small></label>'; }).join('')+
      '<div class="hang-nut"><button class="nho" data-lenh="gctc.veTat">← Tất cả ghi chú</button><button class="nho chinh" data-lenh="gctc.layLai"'+(n ? '' : ' disabled')+'>♻ Lấy lại '+n+' mẩu</button></div>'; };
  M.layLai = function(){ var K = M.KQ; if(!K) return; var ds = K.ds.filter(function(x){ return M.CHON[x.m.id]; }).map(function(x){ return x.m; });
    var n = M.them(ds); bao('Đã lấy lại '+n+' ghi chú về đúng ngày cũ.', 5); M.KQ = null; M.ve(); };
  M.css = function(){ if(document.getElementById('gctc-css')) return; var s = document.createElement('style'); s.id = 'gctc-css';
    s.textContent = '.gctc-dau{display:flex;gap:6px;margin:6px 0}.gctc-dau input{flex:1}#gctc-ds{max-height:62vh;overflow:auto}.gctc-dem,.gctc-nguon{margin:4px 0;font-size:calc(12px*var(--co))}'+
      '.gctc-ngay{margin:8px 0 2px;cursor:pointer;border-bottom:1px solid var(--vien)}.gctc-dong{display:block;padding:3px 6px;cursor:pointer;border-radius:6px}.gctc-dong:hover{background:var(--nen-phu,rgba(0,0,0,.05))}'+
      '.gctc-dong.xong{opacity:.6;text-decoration:line-through}.gctc-loai{font-size:calc(11px*var(--co));color:var(--chu-phu,#888)}.gctc-mo{color:var(--chu-phu,#888)}';
    document.head.appendChild(s); };
  M.nut = function(){ return '<button class="nk-ht gctc-nut" data-lenh="gctc.mo" title="📜 Tất cả ghi chú mọi ngày · ♻ tìm ghi chú đã mất">📜</button>'; };
  gdDangKy('gctc', {   /* GD (js/39) nạp sau — gdDangKy xếp chờ */mo:function(){ M.mo(); }, go:function(el){ M.tim = el.value || ''; M.ve(); }, ve1:function(el){ M.ve1(el.getAttribute('data-v')); },
    timMat:function(){ M.timMat(); }, veTat:function(){ M.KQ = null; M.ve(); }, layLai:function(){ M.layLai(); },
    chon:function(el){ var id = el.getAttribute('data-v'); if(el.checked) M.CHON[id] = 1; else delete M.CHON[id]; M.veMat(); }});
  return M;
})();
