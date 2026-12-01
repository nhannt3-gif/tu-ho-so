/* ===== 3.579 (anh 01/12/2026 "khôi phục lại chức năng ma trận như lúc xưa để nạp sẵn các file PDF của chương trình TW khi cần mở coi và đối chiếu luôn cho nhanh,
   ban đầu anh cần lưu KQGD trước làm chuẩn" · "anh có thể đưa vào các file với tên do máy xuất ra, app nạp vào và đổi tên lưu logic" → "code ma trận"): 🗂 MA TRẬN PDF =====
   - KHÔNG dựng lại tab Tháng cũ (3.144 anh chốt bỏ, dữ liệu đã dọn) — ma trận mới là MÀN XEM trên kho Số liệu sẵn có: file PDF KQGD nạp qua app đã được
     đổi tên chuẩn Số liệu/<YYYY-MM>/KQGD_<MÃ ĐIỂM>_<YYYY-MM-DD>.pdf (3.400 + 3.566; tên máy xuất giữ ở mô tả Drive + sổ DANH_MUC_NAP). Không lập kho thứ hai.
   - Bảng: hàng = điểm GD (theo xã), cột = 12 tháng năm chọn; ô = các ngày giao dịch đã có file (thường 1; hiếm 2 → 2 nút, mỗi file theo ngày của nó).
     Bấm ngày → 👁 Xem PDF ngay trong app (bản gốc trong máy / trên Drive) · 📊 Đối chiếu Mẫu 31 (báo cáo kqgd31, js/99b) · ⬇ Tải.
   - 📥 Nạp nhiều file: chọn cả loạt PDF tên máy xuất → bảng xem trước "tên máy xuất → tên chuẩn · điểm · ngày · mới / thay / trùng" → Ghi (cửa kho slGhi như Nạp & KT).
   - Bước sau (khi anh duyệt): thêm hàng các PDF khác của chương trình TW (CLT02, …) — khai ở M.LOAI.
   Chỉ đọc kho qua KHO / slLayGoc; ghi qua slGhi (không đổi cách nạp / lưu của Kho). Cắm rút: bỏ dòng <script> là mất mục, phần khác không đổi. Cần js/99b. ES5. */
var MTP = (function(){
  var M = {nam:'', NAP:[], url:''};
  if(typeof KQPDF==='undefined' || typeof KHO==='undefined') return M;
  M.LOAI = [{k:'kqgd', ten:'Kết quả giao dịch (KQGD)', la:function(e){ return KQPDF.laLoai(e.loai); }}];
  M.ngay = function(e){ return String(e.ngay || e.ky || '').slice(0, 10); };
  /* ---------- 1. số liệu ma trận ---------- */
  M.ds = function(){ return KHO.dsBang().filter(function(e){ return e && M.LOAI[0].la(e) && M.ngay(e).length===10; }); };
  M.namCo = function(){ var n = {}; M.ds().forEach(function(e){ n[M.ngay(e).slice(0, 4)] = 1; }); var ds = Object.keys(n).sort(); if(!ds.length) ds = [String(new Date().getFullYear())]; return ds; };
  M.hang = function(nam){   /* → [{xa, tenXa, diem:[{ma, ten, o:{'MM':[e…]}}]}] — điểm của app (Mẫu 31 / File Tổ trưởng) + điểm chỉ có trong file KQGD */
    var X = {}, them = function(xa, tenXa, ma, ten){ var x = X[xa] = X[xa] || {xa:xa, tenXa:tenXa || xa, d:{}}; if(!x.d[ma]) x.d[ma] = {ma:ma, ten:ten || ma, o:{}}; return x.d[ma]; };
    (KQPDF.dsTo() || []).forEach(function(t){ if(t && t.diem && !t.trucTiep) them(t.xa || '', t.tenXa || '', String(t.diem), String(t.tenDiemDu || t.tenDiem || t.diem).replace(/\s*·?\s*ngày\s*\d+.*$/i, '')); });
    M.ds().forEach(function(e){ var d = M.ngay(e); if(d.slice(0, 4)!==String(nam)) return; var ma = e.loai.slice(5), co = null;
      Object.keys(X).some(function(k){ return (co = X[k].d[ma]) ? true : false; });
      if(!co){ var t = e.tong || {}; co = them('?'+(t.xa || ''), t.xa ? 'Xã '+t.xa : 'Chưa ghép điểm', ma, t.diem || ma); }
      var th = d.slice(5, 7); (co.o[th] = co.o[th] || []).push(e); });
    return Object.keys(X).sort(function(a, b){ return (a.charAt(0)==='?')-(b.charAt(0)==='?') || String(X[a].tenXa).localeCompare(String(X[b].tenXa), 'vi'); }).map(function(k){
      var x = X[k]; return {xa:x.xa, tenXa:x.tenXa, diem:Object.keys(x.d).map(function(m){ var d = x.d[m]; Object.keys(d.o).forEach(function(t){ d.o[t].sort(function(a, b){ return M.ngay(a)<M.ngay(b) ? -1 : 1; }); }); return d; })
        .sort(function(a, b){ return String(a.ten).localeCompare(String(b.ten), 'vi'); })}; }); };
  /* ---------- 2. màn ma trận (hộp lớn) ---------- */
  M.html = function(){ var nam = M.nam || M.namCo().slice(-1)[0], H = M.hang(nam), n = 0, th = '';
    for(var m = 1; m <= 12; m++) th += '<th>T'+m+'</th>';
    var body = H.map(function(x){ return '<tr class="mtp-xa"><td colspan="13">'+coChuHTML(x.tenXa)+'</td></tr>'+x.diem.map(function(d){ var o = '';
        for(var m = 1; m <= 12; m++){ var k = hai(m), ds = d.o[k] || []; n += ds.length;
          o += '<td class="mtp-o'+(ds.length ? ' co' : '')+'">'+(ds.length ? ds.map(function(e){ return '<button class="mtp-ngay" data-lenh="mtp.mo" data-a1="'+coChuHTML(e.loai)+'" data-a2="'+coChuHTML(e.ky)+'" title="'+coChuHTML(slTenGoc(e)+(e.tenFile && e.tenFile!==slTenGoc(e) ? ' · máy xuất: '+e.tenFile : ''))+'">'+M.ngay(e).slice(8, 10)+'</button>'; }).join('')
            : '<button class="mtp-them" data-lenh="mtp.chon" title="Nạp file PDF (app tự đọc điểm, ngày giao dịch và đặt vào đúng ô)">＋</button>')+'</td>'; }
        return '<tr><td class="mtp-diem">'+coChuHTML(d.ten)+' <small>'+coChuHTML(d.ma)+'</small></td>'+o+'</tr>'; }).join(''); }).join('');
    var chonNam = M.namCo(); if(chonNam.indexOf(nam)<0) chonNam.push(nam);
    return '<div class="hop-tit">🗂 Ma trận PDF — Kết quả giao dịch (KQGD)</div>'+
      '<div class="hop-phu">Mỗi ô = file PDF KQGD của điểm trong tháng (số = ngày giao dịch). Bấm số để xem PDF / đối chiếu Mẫu 31. File lưu tên chuẩn <b>Số liệu/&lt;tháng&gt;/KQGD_&lt;mã điểm&gt;_&lt;ngày&gt;.pdf</b>, tên máy xuất giữ ở mô tả file + sổ nạp.</div>'+
      '<div class="mtp-thanh">Năm <select data-lenh="mtp.nam" data-su="change">'+chonNam.map(function(y){ return '<option'+(y===nam ? ' selected' : '')+'>'+y+'</option>'; }).join('')+'</select>'+
      ' <button class="nho chinh" data-lenh="mtp.chon">📥 Nạp nhiều file PDF</button> <small>'+n+' file năm '+nam+'</small></div>'+
      (H.length ? '<div class="cuon"><table class="mtp-bang"><thead><tr><th>Điểm giao dịch</th>'+th+'</tr></thead><tbody>'+body+'</tbody></table></div>'
        : '<div class="rong">Chưa có điểm giao dịch / file KQGD nào. Bấm <b>📥 Nạp nhiều file PDF</b>.</div>')+
      '<input type="file" id="mtp-file" accept=".pdf,application/pdf" multiple hidden>'; };
  M.CSS = '.mtp-thanh{margin:6px 0}.mtp-bang{border-collapse:collapse;font-size:13px;width:100%}.mtp-bang th,.mtp-bang td{border:1px solid var(--vien,#d0d5dd);padding:3px 4px;text-align:center}'+
    '.mtp-bang .mtp-diem{text-align:left;white-space:nowrap}.mtp-bang .mtp-xa td{text-align:left;font-weight:600;background:var(--nen2,#f2f4f7)}.mtp-o.co{background:rgba(18,183,106,.10)}'+
    '.mtp-ngay{min-width:30px;margin:1px;padding:2px 4px;border:1px solid #12b76a;border-radius:4px;background:transparent;color:inherit;cursor:pointer;font-weight:600}.mtp-them{border:0;background:transparent;color:#98a2b3;cursor:pointer}'+
    '.mtp-xt td,.mtp-xt th{border:1px solid var(--vien,#d0d5dd);padding:3px 6px;font-size:13px}.mtp-xt{border-collapse:collapse;width:100%}.mtp-pdf{width:100%;height:70vh;border:1px solid var(--vien,#d0d5dd)}';
  M.mo1 = function(){ if(!document.getElementById('mtp-css')){ var s = document.createElement('style'); s.id = 'mtp-css'; s.textContent = M.CSS; document.head.appendChild(s); }
    KQPDF.dongBo(); moHop(M.html(), true); var hi = document.getElementById('hop-in'); if(hi) hi.classList.add('xem-rong'); M.ganFile(); };
  M.ganFile = function(){ var f = document.getElementById('mtp-file'); if(f) f.onchange = function(){ var ds = [].slice.call(this.files || []); this.value = ''; if(ds.length) M.doc(ds); }; };
  /* ---------- 3. 1 file: xem PDF · đối chiếu · tải ---------- */
  M.bang = function(loai, ky){ return KHO.dsBang(loai).find(function(e){ return e.ky===ky; }); };
  M.moFile = function(loai, ky){ var e = M.bang(loai, ky); if(!e) return; var t = e.tong || {}, ten = slTenGoc(e);
    moHop('<div class="hop-tit">📄 '+coChuHTML(ten)+'</div><div class="hop-phu">Điểm <b>'+coChuHTML(t.diem || loai.slice(5))+'</b>'+(t.xa ? ' · xã '+coChuHTML(t.xa) : '')+' · ngày giao dịch <b>'+ngayVNsl(M.ngay(e))+'</b>'+
      (t.to!=null ? ' · '+t.to+' tổ · '+(t.hoi||0)+' Hội · dư nợ '+tdnTr(t.dn||0) : '')+(e.tenFile && e.tenFile!==ten ? '<br>Tên máy xuất: '+coChuHTML(e.tenFile) : '')+'</div>'+
      '<div class="mtp-thanh"><button class="nho chinh" data-lenh="mtp.dc" data-a1="'+coChuHTML(loai)+'" data-a2="'+coChuHTML(ky)+'">📊 Đối chiếu Mẫu 31</button> <button class="nho" data-lenh="mtp.tai" data-a1="'+coChuHTML(loai)+'" data-a2="'+coChuHTML(ky)+'">⬇ Tải</button>'+
      ' <button class="nho" data-lenh="mtp.tab" title="Mở PDF ở thẻ mới (iPhone xem đủ trang)">↗ Thẻ mới</button> <button class="nho" data-lenh="mtp.ve">← Ma trận</button></div>'+
      '<div id="mtp-xem"><div class="rong">Đang lấy file…</div></div>', true);
    var hi = document.getElementById('hop-in'); if(hi) hi.classList.add('xem-rong');
    slLayGoc(e).then(function(b){ var x = document.getElementById('mtp-xem'); if(!x) return;
      if(!b){ x.innerHTML = '<div class="rong">Chưa lấy được file gốc — file nằm trên Drive, anh nối Drive rồi thử lại.</div>'; return; }
      if(M.url) try{ URL.revokeObjectURL(M.url); }catch(er){}
      M.url = URL.createObjectURL(b.type==='application/pdf' ? b : new Blob([b], {type:'application/pdf'}));
      x.innerHTML = '<iframe class="mtp-pdf" title="'+coChuHTML(ten)+'" src="'+M.url+'"></iframe>'; }); };
  M.taiFile = function(loai, ky){ var e = M.bang(loai, ky); if(!e) return; slLayGoc(e).then(function(b){ if(!b) return baoLoi('Chưa lấy được file gốc “'+slTenGoc(e)+'” — anh nối Drive rồi thử lại.'); taiXuongBlob(b, slTenGoc(e)); }); };
  M.doiChieu = function(loai, ky){ var e = M.bang(loai, ky); if(!e) return; var d = M.ngay(e), C = skCH();
    C.ky = KHO.bang('hstd', d) ? d : d.slice(0, 7); C.xa = ''; C.diem = ''; C.hoi = ''; C.to = ''; C.bc = {kqgd31:1}; C.man = 'xem'; luu();
    dongHop(); dhSL('sk'); bao('Đối chiếu KQGD ngày '+ngayVNsl(d)+' với Mẫu 31 '+(C.ky.length>7 ? 'cùng ngày' : 'tháng '+kyVN(C.ky))+' (mỗi điểm 1 trang).', 5); };
  /* ---------- 4. nạp nhiều file: đọc → xem trước tên chuẩn → ghi ---------- */
  M.doc = function(files){ batChay(true, 'Đang đọc '+files.length+' file PDF…'); M.NAP = [];
    files.reduce(function(p, f){ return p.then(function(){ return slDocFile(f).then(function(kq){ M.NAP.push(kq); }, function(er){ M.NAP.push({ten:f.name, loi:String(er && er.message || er)}); }); }); }, Promise.resolve())
      .then(function(){ tatChay(); M.xemTruoc(); }, function(er){ tatChay(); baoLoi('Không đọc được file: '+(er && er.message || er)); }); };
  M.trangThai = function(kq){ if(kq.loi) return {k:'loi', chu:kq.loi}; if(!M.LOAI[0].la({loai:kq.loai})) return {k:'loi', chu:'Không phải KQGD (ma trận này chỉ nhận KQGD) — nạp ở 📥 Nạp & KT.'};
    var g = KHO.dsBang(kq.loai).find(function(e){ return e.ky===kq.ky || M.ngay(e)===String(kq.ngay||kq.ky).slice(0, 10); });
    if(g && g.hash && g.hash===kq.hash) return {k:'trung', chu:'Trùng nội dung file đã lưu — bỏ qua'};
    return g ? {k:'thay', chu:'Thay file cũ cùng ô (bản cũ vào 🗑 Thùng rác)'} : {k:'moi', chu:'Mới'}; };
  M.xemTruoc = function(){ var co = 0, gap = {};
    var r = M.NAP.map(function(kq, i){ var s = M.trangThai(kq), o = kq.loai && kq.ky ? kq.loai+'|'+kq.ky : '';
      if(o && gap[o] && s.k!=='loi' && s.k!=='trung') s = {k:'loi', chu:'Trùng ô với file khác trong lần nạp này'}; if(o) gap[o] = 1; if(s.k==='moi' || s.k==='thay') co++;
      var e = {loai:kq.loai, ky:kq.ky, ngay:kq.ngay, tenFile:kq.ten}, t = kq.tong || {};
      return '<tr><td>'+(s.k==='moi' || s.k==='thay' ? '<input type="checkbox" class="mtp-tich" data-i="'+i+'" checked>' : '')+'</td><td>'+coChuHTML(kq.ten||'')+'</td><td>'+(s.k==='loi' ? '—' : '<b>'+coChuHTML(slTenGoc(e))+'</b>')+'</td>'+
        '<td>'+coChuHTML(t.diem || '')+(t.xa ? ' <small>('+coChuHTML(t.xa)+')</small>' : '')+'</td><td>'+(kq.ngay || kq.ky ? ngayVNsl(String(kq.ngay || kq.ky).slice(0, 10)) : '')+'</td>'+
        '<td'+(s.k==='loi' ? ' style="color:#b42318"' : (s.k==='thay' ? ' style="color:#b54708"' : ''))+'>'+coChuHTML(s.chu)+((kq.canhBao||[]).length ? '<br><small>⚠ '+coChuHTML(kq.canhBao.join(' · '))+'</small>' : '')+'</td></tr>'; }).join('');
    moHop('<div class="hop-tit">📥 Nạp file PDF vào ma trận — xem trước</div><div class="hop-phu">App đọc <b>điểm GD và ngày giao dịch trong file</b>, đặt tên chuẩn và lưu vào Số liệu/&lt;tháng&gt;/ (tên máy xuất giữ ở mô tả file + sổ nạp).</div>'+
      '<div class="cuon"><table class="mtp-xt"><thead><tr><th></th><th>Tên máy xuất</th><th>Tên chuẩn lưu</th><th>Điểm GD</th><th>Ngày GD</th><th>Kết quả</th></tr></thead><tbody>'+r+'</tbody></table></div>'+
      '<div class="mtp-thanh"><button class="nho chinh" data-lenh="mtp.ghi"'+(co ? '' : ' disabled')+'>💾 Ghi '+co+' file</button> <button class="nho" data-lenh="mtp.ve">← Ma trận</button></div>', true);
    var hi = document.getElementById('hop-in'); if(hi) hi.classList.add('xem-rong'); };
  M.ghi = function(){ var ds = [].map.call(document.querySelectorAll('.mtp-tich:checked'), function(c){ return M.NAP[+c.getAttribute('data-i')]; }).filter(function(kq){ return kq && !kq.loi && kq.ky && kq.rows; });
    if(!ds.length) return bao('Chưa tích file nào.', 3); batChay(true, 'Đang ghi '+ds.length+' file…'); var xong = 0;
    ds.reduce(function(p, kq){ return p.then(function(){ return slGhi(kq).then(function(){ xong++; }); }); }, Promise.resolve()).then(function(){ tatChay(); M.NAP = [];
      if(typeof slSauNap==='function') try{ slSauNap(ds); }catch(er){}
      bao('Đã ghi '+xong+' file KQGD vào kho (tên chuẩn, lên Drive khi đồng bộ).', 5); M.mo1(); }, function(er){ tatChay(); baoLoi('Ghi lỗi: '+(er && er.message || er)); M.mo1(); }); };
  /* ---------- 5. lối vào: thanh bên (nhóm Tủ tài liệu) ---------- */
  if(typeof DH_MUC!=='undefined' && !DH_MUC.some(function(m){ return m.k==='mtp'; })){
    DH_MUC.push({k:'mtp', bt:'🗂', ten:'Ma trận PDF', nhom:'tu', mo:function(){ M.mo1(); }});
    var g = (typeof DH_NHOM!=='undefined' ? DH_NHOM : []).find(function(n){ return n.g==='tu'; }); if(g && g.con.indexOf('mtp')<0) g.con.unshift('mtp'); }
  if(typeof gdDangKy==='function') gdDangKy('mtp', {mo:function(el){ M.moFile(gdA(el, 1), gdA(el, 2)); }, dc:function(el){ M.doiChieu(gdA(el, 1), gdA(el, 2)); }, tai:function(el){ M.taiFile(gdA(el, 1), gdA(el, 2)); },
    tab:function(){ if(M.url) window.open(M.url, '_blank'); }, ve:function(){ M.mo1(); }, chon:function(){ var f = document.getElementById('mtp-file'); if(f) f.click(); }, ghi:function(){ M.ghi(); },
    nam:function(el){ M.nam = el.value; M.mo1(); }});
  return M;
})();
