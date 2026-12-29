/* ============================================================
   99l. THEO DÕI 1 HỘ VAY CẢ NĂM (HNAM) — 3.638 (anh 08/12: "theo dõi của 1 hộ vay trong năm, số tiền CK vào và số tiền CK trả lãi qua từng tháng" ·
   "cũng cần xem diễn biến dư nợ qua các tháng" · "đầu có ghi ngày vay" · mục tiêu: "diễn biến dư nợ theo tháng, TK 105 vào ra, CK trả gốc hay trả lãi,
   thu lãi từ tiền mặt hay từ TK 105 CK qua").
   - Nguồn: ma trận chốt từng tháng (③ — LƯU VẾT, QUY_CHUAN 15 L1) qua MTT.lichSu (js/99k): món Mẫu 31 của khách + số dư 105 cuối tháng (mc_t105, cộng các sổ).
     Tháng có Mẫu 31 chưa chốt → chốt trước. Tháng 12 năm trước = số dư đầu tháng 1.
   - Khách chuyển vào 105 = (số dư cuối − số dư cuối tháng trước) + trả lãi + trả gốc (công thức báo cáo Sao kê TK 105, js/72); âm = tiền ra khỏi 105 ngoài trả nợ.
   - Trả bằng gì: Mẫu 31 KHÔNG ghi → app SUY LUẬN từ số dư đầu / cuối tháng (ghi rõ trên bảng).
   - Mở: thẻ khách (Tra cứu) nút 📈 · báo cáo Sao kê TK 105 bấm Mã KH (khung xem báo cáo — dấu data-hnam). In khuôn chung · Excel 3 sheet.
   Cắm rút: bỏ dòng <script> → nút / link không hiện, app như cũ. ES5, 1 không gian tên.
   ============================================================ */
var HNAM = (function(){
  var M = {kh:'', nam:'', X:null, LECH:1000};
  var so = function(v){ return typeof slSo==='function' ? slSo(v) : (+v || 0); };
  var tien = function(v){ return v===null || v===undefined || v==='' ? '' : (typeof tdnTien==='function' ? tdnTien(v) : String(v)); };
  var ngay = function(v){ var s = String(v || '').slice(0, 10); return s ? (typeof ngayVNsl==='function' ? ngayVNsl(s) : s) : ''; };
  M.CT = function(r){ return typeof ctNgan==='function' ? ctNgan(r.ct, r) : String(r.ct || ''); };
  /* tính từ [{thang, co, mon}] (13 phần tử: T12 năm trước + 12 tháng) — hàm thuần (phép thử gọi thẳng) */
  M.tinh = function(ds){
    var thang = ds.map(function(x){ var t = {thang:x.thang, co:!!x.co, ly:x.ly || '', coMon:x.mon.length>0, dn:0, th:0, qh:0, kn:0, gn:0, thuGoc:0, thuLai:0, laiDT:0, t105:null};
      x.mon.forEach(function(r){ t.dn += so(r.dn); t.th += so(r.th); t.qh += so(r.qh); t.kn += so(r.kn); t.gn += so(r.gnT); t.thuGoc += so(r.tnTH)+so(r.tnQH)+so(r.tnK);
        t.thuLai += so(r.c_thu_lai_th_thang)+so(r.c_thu_lai_qh_thang); t.laiDT += so(r.c_lai_dt_trong_thang); if(r.mc_t105!==undefined && r.mc_t105!=='') t.t105 = Math.max(t.t105 || 0, so(r.mc_t105)); });
      if(x.co && t.t105===null) t.t105 = 0;   /* tháng có số liệu, khách không có số dư 105 → 0 */
      return t; });
    thang.forEach(function(t, i){ var p = i ? thang[i-1] : null, P = t.thuLai+t.thuGoc;
      t.dau = p && p.co ? p.t105 : null; t.dnTruoc = p && p.co ? p.dn : null;
      t.vaoRa = t.co && t.dau!==null ? (t.t105-t.dau)+P : null;
      t.vao = t.vaoRa===null ? null : Math.max(0, t.vaoRa); t.ra = t.vaoRa===null ? null : Math.max(0, -t.vaoRa);
      t.tangDN = t.co && t.dnTruoc!==null ? t.dn-t.dnTruoc : null;
      t.nguon = !t.co || P<=0 ? '' : t.dau===null ? '— thiếu số dư đầu tháng' :
        (t.dau<=M.LECH && t.t105<=M.LECH ? '💵? tiền mặt (TK 105 trống)' :
        (t.dau>=P-M.LECH && t.dau-t.t105>=P-M.LECH ? '🏦 trích từ số dư 105' : '🏦 KH chuyển vào rồi trích (hoặc 💵 tiền mặt)'));
      t.thieu = t.co && t.laiDT>M.LECH && t.thuLai < t.laiDT-M.LECH; });
    var nam = thang.slice(1), cong = function(k){ return nam.reduce(function(a, t){ return a+(t[k] || 0); }, 0); };
    var mon = {}; ds.slice(1).forEach(function(x, i){ x.mon.forEach(function(r){ var m = mon[r.ku] = mon[r.ku] || {ku:r.ku, ct:M.CT(r), nv:r.nv, dhg:r.dhg, muc:so(r.mucVay), dn:{}}; m.dn[i] = so(r.dn); if(!m.nv && r.nv) m.nv = r.nv; }); });
    var cuoi = ds.slice().reverse().find(function(x){ return x.mon.length; }), r0 = cuoi ? cuoi.mon[0] : {};
    return {thang:nam, truoc:thang[0], tong:{vao:cong('vao'), ra:cong('ra'), laiDT:cong('laiDT'), thuLai:cong('thuLai'), thuGoc:cong('thuGoc'), gn:cong('gn')},
      mon:Object.keys(mon).map(function(k){ return mon[k]; }).sort(function(a, b){ return String(a.nv || '').localeCompare(String(b.nv || '')) || String(a.ku).localeCompare(String(b.ku)); }),
      ten:r0.ten || '', to:r0.to || '', coThang:nam.filter(function(t){ return t.co; }).length}; };
  M.TH = function(t){ return 'T'+(+String(t.thang).slice(5, 7)); };
  M.ttKH = function(){ var h = typeof KHO!=='undefined' && KHO.hoVayKH ? KHO.hoVayKH(M.kh) : null; return h && h.tk && h.tk.ds ? h.tk.ds.join(', ') : ''; };
  /* ---------- 3 bảng ---------- */
  M.bang105 = function(X){ var tr = X.thang.map(function(t){ if(!t.co) return '<tr class="hn-thieu"><td>'+M.TH(t)+'</td><td colspan="8">chưa có số liệu ('+coChuHTML(t.ly || 'chưa nạp Mẫu 31 tháng này')+')</td></tr>';
      return '<tr><td>'+M.TH(t)+'</td><td class="s">'+tien(t.dau)+'</td><td class="s">'+tien(t.vao)+'</td><td class="s">'+tien(t.ra || '')+'</td><td class="s">'+tien(t.laiDT)+'</td><td class="s'+(t.thieu ? ' do' : '')+'">'+tien(t.thuLai)+'</td><td class="s">'+tien(t.thuGoc)+'</td><td class="s">'+tien(t.t105)+'</td><td class="gc">'+coChuHTML([t.nguon, t.thieu ? '🟠 thu lãi < phải thu' : ''].filter(Boolean).join(' · '))+'</td></tr>'; }).join('');
    return '<table class="bc-bang hn-bang"><thead><tr><th>Tháng</th><th>Số dư 105 đầu tháng</th><th>Khách chuyển vào 105</th><th>Ra khỏi 105 (ngoài trả nợ)</th><th>Lãi phải thu</th><th>Trả lãi</th><th>Trả gốc</th><th>Số dư 105 cuối tháng</th><th>Trả bằng (suy luận)</th></tr></thead><tbody>'+tr+
      '<tr class="nhom"><td>Cả năm</td><td></td><td class="s">'+tien(X.tong.vao)+'</td><td class="s">'+tien(X.tong.ra || '')+'</td><td class="s">'+tien(X.tong.laiDT)+'</td><td class="s">'+tien(X.tong.thuLai)+'</td><td class="s">'+tien(X.tong.thuGoc)+'</td><td></td><td></td></tr></tbody></table>'; };
  M.bangDN = function(X){ var tr = X.thang.map(function(t){ if(!t.co) return '<tr class="hn-thieu"><td>'+M.TH(t)+'</td><td colspan="7">chưa có số liệu'+(t.ly ? ' ('+coChuHTML(t.ly)+')' : '')+'</td></tr>';
      return '<tr'+(t.qh>0 || t.kn>0 ? ' class="nb"' : '')+'><td>'+M.TH(t)+'</td><td class="s"><b>'+tien(t.dn)+'</b></td><td class="s">'+tien(t.th)+'</td><td class="s'+(t.qh>0 ? ' do' : '')+'">'+tien(t.qh)+'</td><td class="s'+(t.kn>0 ? ' do' : '')+'">'+tien(t.kn)+'</td><td class="s">'+tien(t.gn || '')+'</td><td class="s">'+tien(t.thuGoc || '')+'</td><td class="s">'+(t.tangDN===null ? '' : (t.tangDN>0 ? '+' : '')+tien(t.tangDN))+'</td></tr>'; }).join('');
    return '<table class="bc-bang hn-bang"><thead><tr><th>Tháng</th><th>Dư nợ cuối tháng</th><th>Trong hạn</th><th>Quá hạn</th><th>Khoanh</th><th>Giải ngân trong tháng</th><th>Thu nợ gốc</th><th>Tăng / giảm so tháng trước</th></tr></thead><tbody>'+tr+
      '<tr class="nhom"><td>Cả năm</td><td></td><td></td><td></td><td></td><td class="s">'+tien(X.tong.gn || '')+'</td><td class="s">'+tien(X.tong.thuGoc || '')+'</td><td></td></tr></tbody></table>'; };
  M.bangMon = function(X){ if(!X.mon.length) return '<div class="rong">Không có món vay trong năm.</div>';
    var th = X.thang.map(function(t){ return '<th>'+M.TH(t)+'</th>'; }).join('');
    return '<div class="cuon"><table class="bc-bang hn-bang hn-mon"><thead><tr><th>Chương trình</th><th>Số KU</th><th>Ngày vay</th><th>Hạn trả</th><th>Mức vay</th>'+th+'</tr></thead><tbody>'+X.mon.map(function(m){
      return '<tr><td>'+coChuHTML(m.ct)+'</td><td>'+coChuHTML(m.ku)+'</td><td>'+ngay(m.nv)+'</td><td>'+ngay(m.dhg)+'</td><td class="s">'+tien(m.muc || '')+'</td>'+X.thang.map(function(t, i){
        return '<td class="s">'+(!t.co ? '' : m.dn[i]!==undefined ? tien(m.dn[i]) : '<small class="mtp-phu">—</small>')+'</td>'; }).join('')+'</tr>'; }).join('')+'</tbody></table></div>'; };
  M.dau = function(X){ var mon = X.mon.map(function(m){ return coChuHTML(m.ct)+' · KU '+coChuHTML(m.ku)+' · vay '+ngay(m.nv)+(m.dhg ? ' · hạn '+ngay(m.dhg) : '')+(m.muc ? ' · '+tien(m.muc) : ''); });
    var tk = M.ttKH();
    return '<div class="hn-dau"><b>'+coChuHTML(X.ten || '')+'</b> · mã KH '+coChuHTML(M.kh)+(X.to ? ' · tổ '+coChuHTML(X.to) : '')+(tk ? ' · TK 105 '+coChuHTML(tk) : '')+
      (mon.length ? '<div class="hn-mon-dau">Món vay: '+mon.join('<br>')+'</div>' : '')+'</div>'; };
  M.ghi = '<div class="bc-ghi">Nguồn: ma trận số liệu chốt từng tháng (Mẫu 31; số dư 105 theo Mẫu 31 cuối tháng, cộng các sổ). Khách chuyển vào 105 = (số dư cuối − số dư đầu tháng) + trả lãi + trả gốc, giả định trả qua 105; số âm = tiền ra khỏi 105 ngoài trả nợ. '+
    '<b>Trả bằng gì là SUY LUẬN</b> (Mẫu 31 không ghi): 🏦 trích từ số dư 105 = số dư đầu tháng đủ và giảm đúng bằng số trả · 🏦 chuyển vào rồi trích (hoặc 💵 tiền mặt) = số dư không giảm đủ — không phân biệt được nếu không có sao kê giao dịch · 💵? tiền mặt = TK 105 trống cả đầu và cuối tháng.</div>';
  M.html = function(X){ return M.dau(X)+'<h3 class="hn-tit">💳 TK 105 vào / ra · trả lãi, trả gốc</h3>'+M.bang105(X)+'<h3 class="hn-tit">📉 Diễn biến dư nợ</h3>'+M.bangDN(X)+'<h3 class="hn-tit">📋 Từng món vay — dư nợ cuối tháng</h3>'+M.bangMon(X)+M.ghi; };
  M.CSS = '<style>.hn-bang td,.hn-bang th{font-size:12px;padding:2px 5px}.hn-bang td.s{text-align:right;white-space:nowrap}.hn-bang td.gc{font-size:11px;white-space:normal;max-width:240px}.hn-bang tr.hn-thieu td{color:#98a2b3;font-style:italic}'+
    '.hn-tit{font-size:14px;margin:12px 0 4px}.hn-dau{font-size:13px;margin:2px 0 6px}.hn-mon-dau{font-size:12px;color:var(--chu-phu,#475467);margin-top:3px}.hn-bang .do{color:#b42318;font-weight:600}</style>';
  M.namCo = function(){ var n = {}, y = String(new Date().getFullYear()); n[y] = 1; if(typeof KHO!=='undefined' && KHO.dsBang) KHO.dsBang('hstd').forEach(function(e){ n[String(e.ky).slice(0, 4)] = 1; }); return Object.keys(n).filter(function(x){ return /^\d{4}$/.test(x); }).sort().reverse(); };
  M.ve = function(){ var X = M.X, nam = M.nam;
    var chon = '<select data-lenh="hnam.nam" data-su="change">'+M.namCo().map(function(y){ return '<option'+(y===nam ? ' selected' : '')+'>'+y+'</option>'; }).join('')+'</select>';
    moHop(M.CSS+'<div class="hop-tit">📈 Theo dõi hộ vay cả năm '+chon+'</div>'+(X ? (X.coThang ? '' : '<div class="rong">Năm '+coChuHTML(nam)+' chưa có tháng nào có số liệu (chưa nạp Mẫu 31).</div>')+M.html(X) : '<div class="rong">Đang đọc số liệu từng tháng… (xem thanh tiến độ ở ô trạng thái)</div>')+
      '<div class="hang-nut">'+(X ? '<button class="nho" data-lenh="hnam.in">🖨 In</button><button class="nho" data-lenh="hnam.excel">📊 Excel</button>' : '')+'<button class="nho chinh" data-lenh="hop.dong">Đóng (Esc)</button></div>', true);
    var hi = document.getElementById('hop-in'); if(hi) hi.classList.add('xem-rong'); };
  M.mo = function(kh, nam){ M.kh = String(kh || ''); if(!M.kh) return; M.nam = String(nam || M.nam || (typeof KHO!=='undefined' && KHO.kyDung && KHO.kyDung() ? String(KHO.kyDung().thang || '').slice(0, 4) : '') || new Date().getFullYear());
    if(typeof MTT==='undefined' || !MTT.lichSu) return baoLoi('Chưa có gói ma trận số liệu chốt tháng.');
    M.X = null; M.ve(); var kh0 = M.kh, nam0 = M.nam;
    return MTT.lichSu(M.nam, M.kh).then(function(ds){ if(kh0!==M.kh || nam0!==M.nam) return; M.X = M.tinh(ds); M.ve(); }, function(e){ baoLoi('Chưa đọc được số liệu cả năm: '+(e && e.message || e)); }); };
  M.tieuDe = function(){ return 'THEO DÕI HỘ VAY NĂM '+M.nam+' — '+String(M.X && M.X.ten || '').toUpperCase()+' (MÃ KH '+M.kh+')'; };
  M.inHTML = function(){ var X = M.X;
    return '<!doctype html><html><head><meta charset="utf-8"><title>Theo doi ho vay</title><style>'+(typeof bcCSS==='function' ? bcCSS(true) : '')+'body{font-size:9.5pt}</style>'+M.CSS+'</head><body><div class="trang ngang">'+
      (typeof bcDauTrang==='function' ? bcDauTrang('Năm '+M.nam, coChuHTML(M.tieuDe()), 'Mã KH <b>'+coChuHTML(M.kh)+'</b>') : '<h2>'+coChuHTML(M.tieuDe())+'</h2>')+M.html(X)+(typeof bcKy==='function' ? bcKy() : '')+'</div>'+
      (typeof SK_IN_NGANG!=='undefined' ? SK_IN_NGANG : '')+(typeof skInTu==='function' ? skInTu('7mm') : '')+'</body></html>'; };
  M.in = function(){ if(!M.X) return; inBlob(new Blob([M.inHTML()], {type:'text/html'}), 'Theo doi ho vay '+M.kh+' '+M.nam+'.html'); };
  M.aoa = function(X){
    var a = [['Tháng', 'Số dư 105 đầu tháng', 'Khách chuyển vào 105', 'Ra khỏi 105 (ngoài trả nợ)', 'Lãi phải thu', 'Trả lãi', 'Trả gốc', 'Số dư 105 cuối tháng', 'Trả bằng (suy luận)']].concat(X.thang.map(function(t){
      return t.co ? [M.TH(t), t.dau, t.vao, t.ra, t.laiDT, t.thuLai, t.thuGoc, t.t105, [t.nguon, t.thieu ? 'thu lãi < phải thu' : ''].filter(Boolean).join(' · ')] : [M.TH(t), 'chưa có số liệu']; }));
    a.push(['Cả năm', '', X.tong.vao, X.tong.ra, X.tong.laiDT, X.tong.thuLai, X.tong.thuGoc, '', '']);
    var b = [['Tháng', 'Dư nợ cuối tháng', 'Trong hạn', 'Quá hạn', 'Khoanh', 'Giải ngân trong tháng', 'Thu nợ gốc', 'Tăng / giảm']].concat(X.thang.map(function(t){ return t.co ? [M.TH(t), t.dn, t.th, t.qh, t.kn, t.gn, t.thuGoc, t.tangDN] : [M.TH(t), 'chưa có số liệu']; }));
    var c = [['Chương trình', 'Số KU', 'Ngày vay', 'Hạn trả', 'Mức vay'].concat(X.thang.map(M.TH))].concat(X.mon.map(function(m){ return [m.ct, m.ku, ngay(m.nv), ngay(m.dhg), m.muc || ''].concat(X.thang.map(function(t, i){ return m.dn[i]!==undefined ? m.dn[i] : ''; })); }));
    return {tk105:a, duNo:b, mon:c}; };
  M.excel = function(){ if(!M.X) return; xongTV.then(function(){ if(!window.XLSX) return baoLoi('Chưa tải được bộ ghi Excel.');
    var A = M.aoa(M.X), wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(A.tk105), 'TK 105'); XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(A.duNo), 'Du no'); XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(A.mon), 'Tung mon');
    taiXuongBlob(new Blob([XLSX.write(wb, {type:'array', bookType:'xlsx'})], {type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'}), 'THEO_DOI_HO_VAY_'+M.kh+'_'+M.nam+'.xlsx'); }); };
  if(typeof gdDangKy==='function') gdDangKy('hnam', {mo:function(el){ M.mo(gdA(el, 1)); }, nam:function(el){ M.mo(M.kh, el.value); }, 'in':function(){ M.in(); }, excel:function(){ M.excel(); }});
  /* báo cáo Sao kê TK 105 trong khung xem (iframe): KHÔNG đổi mã báo cáo (t276 bản chụp) — khung nạp xong thì gạch chân ô Mã KH (cột 2, 10 số) + bấm → mở (không thêm onclick) */
  M.ganKhung = function(d){ if(!d || !d.body || d.__hnam || !/BIẾN ĐỘNG TK 105/.test(d.body.textContent || '')) return 0; d.__hnam = 1; var n = 0;
    [].forEach.call(d.querySelectorAll('table tbody tr'), function(tr){ var td = tr.cells && tr.cells[1]; if(td && /^\d{10}$/.test((td.textContent || '').trim())){ td.setAttribute('data-hnam', td.textContent.trim()); td.style.cursor = 'pointer'; td.style.textDecoration = 'underline'; td.title = 'Theo dõi cả năm'; n++; } });
    d.addEventListener('click', function(ev){ var a = ev.target && ev.target.closest && ev.target.closest('[data-hnam]'); if(a){ ev.preventDefault(); M.mo(a.getAttribute('data-hnam')); } }); return n; };
  if(typeof document!=='undefined') document.addEventListener('load', function(e){ var f = e.target; if(!f || f.tagName!=='IFRAME') return; try { M.ganKhung(f.contentDocument); } catch(x){} }, true);
  return M;
})();
