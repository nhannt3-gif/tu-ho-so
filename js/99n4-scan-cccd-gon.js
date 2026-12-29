/* ===== 3.693 (anh 24/12 "cách hiện của scan cũ thấy gọn hơn… tinh chỉnh scan cccd mới để tiến tới bỏ cũ" — duyệt "Code 3.693 đủ 5 việc") =====
   Chỉ đổi CÁCH HIỆN của tab Scan CCCD (js/99n), không sửa dữ liệu:
   ① bản chưa xác định người (chưa gắn khách) ra khỏi "Tất cả" → dải "⏳ N bản chờ khai ›" (bấm = lọc chờ khai) — như "bản chờ sắp xếp" của Scan cũ
   ② cột Bảng theo Scan cũ: Mã KH · Họ tên · Ấp · Tổ trưởng · Ngày · Trạng thái (✓ / ⚠) · Lưu
   ③ Tổ trưởng trống (TT cũ / hết vay — không còn ở Danh sách tổ mới nhất) → tổ gần nhất + tổ trưởng hiện tại (3.694), hết dữ liệu mới lấy tổ lưu lúc quét; chữ xám
   ④ hàng chip gọn: Tất cả · Tổ trưởng · Hộ vay; Chưa xác định gộp vào ⚠ Cần khai; Cần khai / TT còn thiếu CCCD / Trùng / Cần rà sau ô tìm, chỉ hiện khi có số
   ⑤ nhãn gọn: TT / TP giữ; TT cũ · Khác · • vay · hết vay → 1 dấu ⓘ (rê chuột xem); ⚠ / 🔎 ở Bảng chuyển sang cột Trạng thái. ES5. */
(function(M){
  if(!M) return;
  /* ③ */
  var cuTT = M.thongTin;
  M.thongTin = function(k){ var o = cuTT.apply(this, arguments);
    if(o && k && !o.tenTT){
      /* 3.694 (anh 26/12 "còn lấy tổ cũ nên lấy tổ mới nhất"): tổ GẦN NHẤT của người đó (Mẫu 31 / Danh sách tổ kỳ gần nhất có tên — o.toCu)
         + tổ trưởng HIỆN TẠI của tổ đó (Danh sách tổ mới nhất, hoặc danh bạ tổ); chỉ khi không còn dữ liệu mới lấy tổ lưu lúc quét */
      var tc = o.toCu, t = tc ? (M.T() || {})[tc] : null, d = tc && !t && KHO.toDanhBa ? KHO.toDanhBa(tc) || {} : {}, ten = t ? M.ten(t.ten || '') : M.ten(d.ten || '');
      if(ten){ o.tenTT = ten; o.ttLuu = 1; o.ttGhi = 'Tổ gần nhất '+tc+' theo '+(o.vai==='ttCu' || o.vai==='tt' ? 'Danh sách tổ' : 'Mẫu 31')+(o.toCuKy ? ' '+(typeof slKyChu==='function' ? slKyChu(o.toCuKy) : o.toCuKy) : '')+' — tổ trưởng hiện tại; người này đã hết vay / không còn ở Danh sách tổ mới nhất'; }
      else { var luu = k.toTen || String(k.to || '').replace(/^[\d\s]+[—–-]\s*/, '').replace(/^\S+\s+[—–]\s+/, '').replace(/^\d+$/, ''); if(luu){ o.tenTT = luu; o.ttLuu = 1; o.ttGhi = 'Tổ trưởng lưu lúc quét — không còn dữ liệu tổ mới hơn'; } } }
    return o; };
  /* ① ④ */
  var cuTinh = M.tinh;
  M.tinh = function(){
    if(M.loc==='cxd') M.loc = 'khai';
    var loc = M.loc, laCho = function(o){ return !o.thieu && o.nhom==='cxd'; };   /* chờ khai = chưa xác định người (không có trong Mẫu 31 / Danh sách tổ) — tổ trưởng chưa có mã KH vẫn ở Tất cả */
    if(loc==='cho') M.loc = 'tat';
    var R; try { R = cuTinh.apply(this, arguments); } finally { M.loc = loc; }
    R.dem.cho = R.dem.cxd || 0; R.dem.tat0 = R.dem.tat; R.dem.tat -= R.dem.cho;
    if(loc==='cho') R.ds = R.ds.filter(laCho); else if(loc==='tat') R.ds = R.ds.filter(function(o){ return !laCho(o); });
    return R; };
  M.baoCho = function(R){ var n = R.dem.cho || 0; if(!n && M.loc!=='cho') return '';
    return M.loc==='cho' ? '<div class="scc-cho bat">⏳ Đang xem <b>'+n+'</b> bản chờ khai (chưa gắn khách) — bấm ✏ ở dòng để khai. '+GD.nut({chu:'✕ Về Tất cả', lenh:'scc.loc', du:{v:'tat'}})+'</div>'
      : '<div class="scc-cho" data-lenh="scc.loc" data-v="cho" title="Bản chưa xác định người (chưa gắn khách) — không nằm trong Tất cả">⏳ <b>'+n+'</b> bản chờ khai (chưa gắn khách) ›</div>'; };
  M.chipHTML = function(R){ var d = R.dem, c = function(v, chu, n, lop, tit){ return '<span class="scc-chip '+(lop || '')+'">'+GD.chip(chu+' ('+n+')', M.loc===v, 'scc.loc', {v:v}, tit)+'</span>'; };
    var K = M.K();
    return (M.baoThua ? M.baoThua() : '')+M.baoCho(R)+'<div class="scc-loc">'+c('tat', 'Tất cả', d.tat, '', 'Bản đã gắn khách (bản chờ khai ở dải ⏳ phía trên)')+c('tt', 'Tổ trưởng', d.tt)+c('vay', 'Hộ vay', d.vay)+
      GD.o({loai:'tim', gt:M.tim, ph:'Tìm tên, mã KH, CCCD, tổ trưởng, ấp…', lenh:'scc.tim', su:'input', id:'scc-tim'})+
      (d.khai || M.loc==='khai' ? c('khai', '⚠ Cần khai', d.khai, 'vang', 'Bản app chưa gán đủ (gồm cả bản chưa xác định người) — bấm ✏ để khai') : '')+
      (R.nTT && (d.thieu || M.loc==='thieu') ? c('thieu', 'TT còn thiếu CCCD', d.thieu, 'cam', 'Tổ trưởng trong Danh sách tổ mới nhất chưa có bản CCCD') : '')+
      (d.trung || M.loc==='trung' ? c('trung', '⧉ Trùng', d.trung, 'cam', 'Cùng 1 người có từ 2 bản (cùng mã KH / số CCCD) — bấm ⧉ ở dòng để gộp, giữ bản đẹp') : '')+(M.chipRa ? M.chipRa(c, d) : '')+
      (M.coPV() && typeof pvChu==='function' ? '<span class="nh nh-lam scc-pv">📍 '+M.h(pvChu(M.PV, K))+' '+GD.nut({chu:'✕', lenh:'scc.boPV', tit:'Bỏ lọc địa bàn'})+'</span>' : '')+'</div>'; };
  /* ⑤ */
  M.vaiGon = function(o, bang){ var h = '', phu = [];
    if(o.vai==='tt') h += '<span class="scc-b scc-b-tt" title="Tổ trưởng (Danh sách tổ mới nhất)">TT</span>';
    else if(o.vai==='tp') h += '<span class="scc-b scc-b-tt">TP</span>';
    else if(o.vai==='ttCu') phu.push('Tổ trưởng ở Danh sách tổ kỳ trước (TT cũ)');
    else if(o.vai==='khac') phu.push('Anh khai: không phải tổ trưởng / hộ vay');
    if(o.coKH && o.coVay && o.nhom==='tt') phu.push('Có món vay ở Mẫu 31');
    if(o.coKH && !o.coVay) phu.push('Không còn dư nợ ở Mẫu 31 (hết vay)');
    if(phu.length) h += '<span class="scc-i" title="'+M.h(phu.join(' · '))+'">ⓘ</span>';
    if(!bang){ if(o.ra && o.ra.length) h += '<span class="scc-b scc-b-canh" title="'+M.h(o.ra.join(' · '))+'">'+(o.raHet ? '⏰' : '🔎')+'</span>';
      if(o.khai && o.khai.length) h += '<span class="scc-b scc-b-canh" title="'+M.h(o.khai.join(' · '))+'">⚠</span>'; }
    if(o.trung && o.k) h += '<span class="scc-b scc-b-trung" data-lenh="scc.gop" data-v="'+M.h(o.id)+'" title="Người này có '+((M.trung().nhom[o.trung] || []).length)+' bản — bấm để gộp, giữ bản đẹp">⧉</span>';
    return h; };
  M.trangThai = function(o){ if(o.thieu) return '<i class="scc-mo">chưa có CCCD</i>';
    var v = [].concat(o.khai || [], o.ra || []);
    if(!v.length) return '<span class="scc-ok" title="Đủ thông tin">✓</span>';
    return '<span class="scc-tt-canh" title="'+M.h(v.join(' · '))+'">'+(o.raHet ? '⏰' : '⚠')+'</span>'; };
  /* ② */
  M.bangHTML = function(ds){
    var s = M.V.sap || {cot:'ngay', xuoi:false}, th = function(c, chu){ return '<th data-lenh="scc.sap" data-v="'+c+'" class="scc-th'+(s.cot===c ? ' dang' : '')+'">'+chu+(s.cot===c ? (s.xuoi ? ' ▲' : ' ▼') : '')+'</th>'; };
    var thuc = ds.filter(function(o){ return !o.thieu; }), het = thuc.length && thuc.every(function(o){ return M.V.chon[o.id]; });
    return '<table class="scc-bang scc-ds"><thead><tr><th class="scc-c">'+(thuc.length ? '<input type="checkbox" data-lenh="scc.chonHet" data-su="change" title="Chọn hết đang hiện"'+(het ? ' checked' : '')+'>' : '')+'</th>'+
      th('ma', 'Mã KH')+th('ten', 'Họ tên')+th('ap', 'Ấp')+th('tt', 'Tổ trưởng')+th('ngay', 'Ngày')+'<th class="scc-th">Trạng thái</th>'+th('luu', 'Lưu')+'<th></th></tr></thead><tbody>'+
      ds.map(function(o){ return '<tr class="scc-r'+(o.thieu ? ' thieu' : '')+(o.id===M.V.id ? ' dang' : '')+'" data-lenh="scc.dong" data-id="'+M.h(o.id)+'">'+
        '<td class="scc-c">'+M.tich(o)+'</td><td>'+(o.ma ? M.h(o.ma) : '<i class="scc-mo">chưa có</i>')+'</td>'+
        '<td title="'+M.h(o.so ? 'CCCD '+o.so : '')+'"><b>'+M.h(M.tenHien(o))+'</b> '+M.vaiGon(o, true)+'</td><td>'+M.h(o.ap || '')+'</td>'+
        '<td'+(o.ttLuu ? ' class="scc-mo" title="'+M.h(o.ttGhi || '')+'"' : ' title="'+M.h(o.maTo ? 'Tổ '+o.maTo : '')+'"')+'>'+M.h(o.tenTT || '')+'</td>'+
        '<td>'+(o.thieu ? '' : M.h(M.ngayHien(o)))+'</td><td class="scc-tth">'+M.trangThai(o)+'</td><td class="scc-luu">'+M.luuHien(o)+'</td><td class="scc-nut">'+M.nutDong(o)+'</td></tr>'; }).join('')+'</tbody></table>'; };
  var cuCss = M.css;
  M.css = function(){ cuCss.apply(this, arguments); if(document.getElementById('scc-css-gon')) return; var s = document.createElement('style'); s.id = 'scc-css-gon';
    s.textContent = '.scc-cho{margin:6px 0;padding:6px 10px;border-radius:8px;border:1px solid var(--vang);background:var(--vang-nen);cursor:pointer}.scc-cho.bat{cursor:default}'+
      '.scc-i{display:inline-block;margin-left:4px;color:var(--chu-phu,#888);font-size:calc(11px*var(--co));cursor:help}.scc-tth{text-align:center}.scc-tt-canh{color:var(--vang);cursor:help}'+
      '@media (max-width:599px){.scc-ds th:nth-child(7),.scc-ds td:nth-child(7){display:table-cell}.scc-ds th:nth-child(8),.scc-ds td:nth-child(8){display:none}}';   /* màn hẹp: ẩn Ngày · Lưu, giữ Trạng thái */
    document.head.appendChild(s); };
})(typeof SCC!=='undefined' ? SCC : null);
