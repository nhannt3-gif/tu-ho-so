/* ===== 3.579 (anh 01/12/2026 "khôi phục lại chức năng ma trận như lúc xưa để nạp sẵn các file PDF của chương trình TW khi cần mở coi và đối chiếu luôn cho nhanh,
   ban đầu anh cần lưu KQGD trước làm chuẩn" · "anh có thể đưa vào các file với tên do máy xuất ra, app nạp vào và đổi tên lưu logic" → "code ma trận"): 🗂 MA TRẬN PDF =====
   - KHÔNG dựng lại tab Tháng cũ (3.144 anh chốt bỏ, dữ liệu đã dọn) — ma trận mới là MÀN XEM trên kho Số liệu sẵn có: file PDF KQGD nạp qua app đã được
     đổi tên chuẩn Số liệu/<YYYY-MM>/KQGD_<MÃ ĐIỂM>_<YYYY-MM-DD>.pdf (3.400 + 3.566; tên máy xuất giữ ở mô tả Drive + sổ DANH_MUC_NAP). Không lập kho thứ hai.
   - Bảng: hàng = điểm GD (theo xã), cột = 12 tháng năm chọn; ô = các ngày giao dịch đã có file (thường 1; hiếm 2 → 2 nút, mỗi file theo ngày của nó).
     Bấm ngày → 👁 Xem PDF ngay trong app (bản gốc trong máy / trên Drive) · 📊 Đối chiếu Mẫu 31 (báo cáo kqgd31, js/99b) · ⬇ Tải.
   - 📥 Nạp nhiều file: chọn cả loạt PDF tên máy xuất → bảng xem trước "tên máy xuất → tên chuẩn · điểm · ngày · mới / thay / trùng" → Ghi (cửa kho slGhi như Nạp & KT).
   - 3.581 (anh 01/12 "tiếp theo kế hoạch"): thêm loại CLT02 (chấm điểm chất lượng tổ — js/95, PDF đọc ở js/99b): hàng = xã, ô = T (tháng) / ĐK (định kỳ) theo tháng của kỳ;
     chọn loại ở nút KQGD | CLT02. Thêm loại khác = thêm 1 dòng M.LOAI (khung hàng · khoa · nhãn ô).
   Chỉ đọc kho qua KHO / slLayGoc; ghi qua slGhi (không đổi cách nạp / lưu của Kho). Cắm rút: bỏ dòng <script> là mất mục, phần khác không đổi. Cần js/99b. ES5. */
var MTP = (function(){
  var M = {nam:'', lk:'kqgd', NAP:[], url:''};
  if(typeof KQPDF==='undefined' || typeof KHO==='undefined') return M;
  M.tenDiem = function(t){ return String(t.tenDiemDu || t.tenDiem || t.diem).replace(/\s*·?\s*ngày\s*\d+.*$/i, ''); };
  M.LOAI = [   /* khung(): hàng của app [{nhom, nhomTen, ma, ten}] · khoa(e): {ma, ten, nhomTen} của file · nhan(e): chữ trên nút ô */
    {k:'kqgd', ten:'KQGD', dai:'Kết quả giao dịch (KQGD)', cot:'Điểm giao dịch', dc:1, la:function(e){ return KQPDF.laLoai(e.loai); },
      khung:function(){ var ds = [], co = {}, ghi = function(h){ var b = KQPDF.tenKD(h.ten); if(co[h.ma] || co[b]) return; co[h.ma] = co[b] = 1; ds.push(h); };
        /* 3.588 (anh 01/12 ảnh "Chưa rõ xã" + điểm đang chạy mang "đến T11": "em xem lại đưa các điểm giao dịch vào đúng xã"): hàng lấy theo CÂY ĐỊA BÀN đã khai
           (⚙ Địa bàn: xã › điểm GD › ngày GD — luôn có, không phụ thuộc kỳ Mẫu 31 đang mở), bổ sung điểm của Mẫu 31 nếu cây chưa có */
        /* 3.593 A8 (anh 03/12 "lấy Mẫu 31 là chuẩn"): hàng = điểm của Mẫu 31 KỲ MỚI NHẤT (M.to31 — không phụ thuộc kỳ đang mở, không lấy danh mục ⚙ Cài đặt); điểm cũ chỉ hiện khi năm có file */
        M.dsTo31().forEach(function(t){ if(t && t.diem && !t.trucTiep) ghi({nhom:String(t.xa || ''), nhomTen:t.tenXa || '', ma:String(t.diem), ten:M.tenDiem(t), ngay:t.ngayGD ? hai(+t.ngayGD) : ''}); });
        return ds; },
      khoa:function(e){ var t = e.tong || {}; return {ma:e.loai.slice(5), ten:t.diem || e.loai.slice(5), nhomTen:t.xa ? 'Xã '+t.xa : ''}; }, nhan:function(e){ return M.ngay(e).slice(8, 10); }},
    {k:'clt', ten:'CLT02', dai:'Chấm điểm chất lượng tổ (CLT02)', cot:'Xã', la:function(e){ return typeof CLT!=='undefined' && CLT.laLoai(e.loai); },
      khung:function(){ if(typeof CLT==='undefined') return []; var g = {};   /* 3.593: xã theo Mẫu 31 kỳ mới nhất */
        M.dsTo31().forEach(function(t){ if(t && t.tenXa && !t.trucTiep && !g[CLT.ma(t.tenXa)]) g[CLT.ma(t.tenXa)] = t.tenXa; });
        return Object.keys(g).map(function(m){ return {nhom:'*', nhomTen:'Các xã', ma:m, ten:g[m]}; }); },
      khoa:function(e){ return {ma:String(e.loai).replace(/^clt(T|DK)_/, ''), ten:(e.tong && e.tong.xa) || String(e.loai).replace(/^clt(T|DK)_/, ''), nhomTen:'Các xã'}; },
      nhan:function(e){ return /^cltT_/.test(e.loai) ? 'T' : 'ĐK'; }},
    /* 3.588 (anh 01/12 "KQGD, CLT, mẫu 10C là phụ… loại hẳn không liên quan đến Nạp và KT" · "sau này các chỗ theo dõi PDF sẽ thêm vào chỗ này, chỉ lưu để xem và xuất file khi cần"):
       DS 10C đã scan (js/99-10c) nạp ở đây — 1 hàng Toàn PGD, ô = ngày số liệu */
    {k:'10c', ten:'10C', dai:'DS kiểm tra 10C đã scan (giao ban)'+(typeof P10C!=='undefined' ? ' + biên bản 10C từng tổ' : ''), cot:'Danh sách', la:function(e){ return e.loai==='ds10c' || e.loai==='10c'; },   /* 3.618: + PDF 10C từng tổ (js/99ib) */
      khung:function(){ return SL_LOAI.some(function(L){ return L.k==='ds10c'; }) ? [{nhom:'*', nhomTen:'Toàn PGD', ma:'ds10c', ten:'DS 10C đã scan'}] : []; },
      khoa:function(){ return {ma:'ds10c', ten:'DS 10C đã scan', nhomTen:'Toàn PGD'}; }, nhan:function(e){ return M.ngay(e).slice(8, 10); }}];
  M.PHU = function(loai){ return !!M.loaiCua({loai:loai}); };   /* loại phụ: chỉ nạp / xem ở ma trận */
  M.x = GD.nut({chu:'✕', lenh:'hop.dong', lop:'mtp-x', tit:'Đóng (Esc)'});   /* 3.586: nút / chip / nhãn dùng thành phần chung (GD.nut, GD.chip, .nh 7 màu — QUY_CHUAN mục 14; anh 01/12 "đồng bộ các chức năng có thể dùng chung") */   /* 3.586 (anh 01/12 "chưa có nút thoát, đóng") */
  M.loai = function(){ return M.LOAI.find(function(L){ return L.k===M.lk; }) || M.LOAI[0]; };
  M.loaiCua = function(e){ return M.LOAI.find(function(L){ return L.la(e); }) || null; };
  M.ngay = function(e){ var n = String(e.ngay || e.ky || '').slice(0, 10); if(!/^\d{4}-\d{2}(-\d{2})?$/.test(n)) return '';   /* 3.630: khóa 10C <mã tổ>_moi không phải ngày (trước ra năm "0365") */
    return n.length===7 ? tdnCuoiKy(n) : n; };
  /* ---------- 1. số liệu ma trận ---------- */
  M.ds = function(L){ L = L || M.loai(); return KQPDF.dsBang().filter(function(e){ return e && L.la(e) && M.ngay(e).length===10; }); };
  M.namCo = function(){ var n = {}; M.ds().forEach(function(e){ n[M.ngay(e).slice(0, 4)] = 1; }); var ds = Object.keys(n).sort(); if(!ds.length) ds = [String(new Date().getFullYear())]; return ds; };
  M.hang = function(nam){   /* → [{xa, tenXa, cu, diem:[{ma, ten, ngay, ten2:{}, o:{'MM':[e…]}}]}] — hàng theo Mẫu 31 hiện tại + hàng chỉ có trong file
       3.586 (anh 01/12 "bố trí ma trận còn thô… có thay đổi ngày GD, tháng cũ vẫn như cũ, từ tháng 11 bỏ 2 điểm ngày 7 và 12"): file của điểm ĐỔI TÊN (bỏ Xã / Phường —
       "Phường Gò Dầu" = "Gò Dầu", cùng quy tắc tên file KQPDF.tenKD) gộp vào hàng hiện tại.
       3.587 (anh 01/12 "tạm trong năm 2026 vẫn để các điểm GD cũ, sang năm 2027 sẽ bỏ hẳn"): điểm không còn trong Mẫu 31 hiện tại nằm ĐÚNG NHÓM XÃ (so tên xã bỏ Xã / Phường),
       nhãn xám "đến Tn", tháng sau đó để trống (không +). Năm không có file của điểm cũ → điểm cũ không hiện (2027 tự bỏ). */
    var L = M.loai(), X = {}, ban = function(s){ return L.k==='kqgd' ? KQPDF.tenKD(s) : String(s||''); }, tim = {};
    var them = function(xa, tenXa, ma, ten, ngay){ var x = X[xa] = X[xa] || {xa:xa, tenXa:tenXa || xa, cu:xa==='~', d:{}}; if(!x.d[ma]){ x.d[ma] = {ma:ma, ten:ten || ma, ngay:ngay || '', ten2:{}, o:{}}; tim[ban(ten || ma)] = tim[ban(ten || ma)] || x.d[ma]; } return x.d[ma]; };
    L.khung().forEach(function(h){ var d = them(h.nhom, h.nhomTen, h.ma, h.ten, h.ngay); if(h.ngay && !d.ngay) d.ngay = h.ngay; });
    M.ds(L).forEach(function(e){ var d = M.ngay(e); if(d.slice(0, 4)!==String(nam)) return; var q = L.khoa(e), co = null;
      Object.keys(X).some(function(k){ return (co = X[k].d[q.ma]) ? true : false; });
      if(!co) co = tim[ban(q.ten)] || null;
      if(!co){ var xk = Object.keys(X).find(function(k){ return q.nhomTen && ban(String(X[k].tenXa))===ban(q.nhomTen); });
        co = xk ? them(xk, X[xk].tenXa, q.ma, q.ten) : them('~'+(q.nhomTen || ''), q.nhomTen || 'Chưa có trong cây địa bàn', q.ma, q.ten); }
      if(q.ten && ban(q.ten)!==ban(co.ten)) co.ten2[q.ten] = 1;   /* chỉ ghi tên cũ khi khác thật (không tính dấu / hoa thường / Xã-Phường) */
      var th = d.slice(5, 7); (co.o[th] = co.o[th] || []).push(e); });
    return Object.keys(X).sort(function(a, b){ return (a.charAt(0)==='~')-(b.charAt(0)==='~') || String(X[a].tenXa).localeCompare(String(X[b].tenXa), 'vi'); }).map(function(k){
      var x = X[k]; return {xa:x.xa, tenXa:x.tenXa, cu:x.cu, diem:Object.keys(x.d).map(function(m){ var d = x.d[m], dem = {};
          Object.keys(d.o).forEach(function(t){ d.o[t].sort(function(a, b){ return M.ngay(a)<M.ngay(b) ? -1 : 1; }); d.o[t].forEach(function(e){ var n = M.ngay(e).slice(8, 10); dem[n] = (dem[n]||0)+1; }); });
          if(!d.ngay && L.k==='kqgd') d.ngay = Object.keys(dem).sort(function(a, b){ return dem[b]-dem[a]; })[0] || '';   /* điểm cũ: ngày GD hay gặp nhất */
          d.het = Math.max.apply(null, Object.keys(d.o).map(Number).concat([0]));   /* tháng cuối có file */
          return d; }).sort(function(a, b){ return String(a.ten).localeCompare(String(b.ten), 'vi', {numeric:true}); })}; }); };
  /* ---------- 2. màn ma trận (hộp lớn) ---------- */
  M.html = function(){ var L = M.loai(), nam = M.nam || M.namCo().slice(-1)[0], H = M.hang(nam), n = 0, th = '', nay = new Date(), thNay = String(nam)===String(nay.getFullYear()) ? nay.getMonth()+1 : (+nam<nay.getFullYear() ? 13 : 0), dem = {};
    var lop = function(m){ return m===thNay ? ' nay' : ''; }, cuoi = 0;
    H.forEach(function(x){ x.diem.forEach(function(d){ if(d.het>cuoi) cuoi = d.het; }); });   /* 3.588: tháng cuối có file của cả bảng — điểm dừng trước đó mang nhãn "đến Tn" (theo số liệu, không theo kỳ Mẫu 31 đang mở) */
    H.forEach(function(x){ x.diem.forEach(function(d){ d.dung = d.het && d.het<cuoi; }); });
    for(var m = 1; m <= 12; m++) th += '<th class="mtp-th'+lop(m)+'">T'+m+'</th>';
    var body = H.map(function(x){ return '<tr class="mtp-xa'+(x.cu ? ' mtp-cu' : '')+'"><td class="mtp-diem" colspan="2">'+coChuHTML(x.tenXa)+'</td><td colspan="12"></td></tr>'+x.diem.map(function(d){ var o = '';
        for(var m = 1; m <= 12; m++){ var k = hai(m), ds = d.o[k] || []; n += ds.length; dem[m] = (dem[m]||0)+ds.length;
          if(L.k==='clt' && ds.length){ o += '<td class="mtp-o'+lop(m)+'">'+M.doi(ds, m)+'</td>'; continue; }   /* 3.608: CLT02 1 viên đôi T │ ĐK, thứ tự cố định */
          o += '<td class="mtp-o'+lop(m)+'">'+(ds.length ? ds.map(function(e){ var lech = L.k==='kqgd' && d.ngay && M.ngay(e).slice(8, 10)!==d.ngay;
              return '<button type="button" class="nh '+(lech ? 'nh-cam' : 'nh-luc')+' mtp-ngay'+(M.chon===e.loai+'|'+e.ky ? ' dang' : '')+'" data-lenh="mtp.mo" data-a1="'+coChuHTML(e.loai)+'" data-a2="'+coChuHTML(e.ky)+'" title="'+coChuHTML(slTenGoc(e)+(e.tenFile && e.tenFile!==slTenGoc(e) ? ' · máy xuất: '+e.tenFile : '')+(lech ? ' · khác ngày GD thường lệ ('+d.ngay+')' : ''))+'">'+L.nhan(e)+'</button>'; }).join('')
            : (m<=thNay && !(d.dung && m>d.het) ? '<button class="mtp-them" data-lenh="mtp.chon" title="Chưa có file — bấm để nạp (app tự đọc điểm, ngày trong file)">+</button>' : ''))+'</td>'; }   /* 3.586 (anh 01/12 "kỳ nào chưa có thì để dấu + để thêm vào") */
        var cu = Object.keys(d.ten2); return '<tr data-ma="'+coChuHTML(d.ma)+'"><td class="mtp-diem" title="'+coChuHTML('Mã '+d.ma+(cu.length ? ' · tên trong file cũ: '+cu.join(', ') : ''))+'">'+coChuHTML(d.ten)+(cu.length ? ' <span class="mtp-phu">↺</span>' : '')+(d.dung ? ' <span class="nh nh-xam" title="Từ tháng sau không còn file (điểm đã bỏ / đổi lịch) — năm sau không có file thì tự bỏ">đến T'+d.het+'</span>' : '')+'</td>'+
          '<td class="mtp-gd">'+(d.ngay ? coChuHTML(d.ngay) : '')+'</td>'+o+'</tr>'; }).join(''); }).join('');
    var tong = '<tr class="mtp-tong"><td class="mtp-diem" colspan="2">Số file</td>'; for(var t = 1; t <= 12; t++) tong += '<td class="'+lop(t).trim()+'">'+(dem[t] || '')+'</td>'; tong += '</tr>';
    var chonNam = M.namCo(); if(chonNam.indexOf(nam)<0) chonNam.push(nam);
    return '<div class="mtp-trang-tit">🗂 Ma trận PDF <small>— '+coChuHTML(L.dai)+'</small></div>'+   /* 3.605: tab của Tủ tài liệu — bỏ nút ✕ */
      GD.hang(M.LOAI.map(function(x){ var c = x.k==='10c' && typeof P10C!=='undefined' ? P10C.dem() : M.ds(x).filter(function(e){ return M.ngay(e).slice(0, 4)===String(nam); }).length;   /* 3.630: chip 10C = số bản 10C (không theo năm) */   /* 3.586 (anh 01/12 "mỗi mẫu như KQGD hay CLT làm 1 nút chip") */
          return GD.chip(x.ten+' <small>'+c+'</small>', x.k===L.k, 'mtp.loai', {a1:x.k}, x.dai); }).concat([
        L.k==='10c' ? '' : '<label class="mtp-phu">Năm <select data-lenh="mtp.nam" data-su="change">'+chonNam.map(function(y){ return '<option'+(y===nam ? ' selected' : '')+'>'+y+'</option>'; }).join('')+'</select></label>',   /* 3.630 (anh 06/12 "10C thì không cần có năm") */
        GD.nut({chu:'📥 Nạp nhiều file', lenh:'mtp.chon', chinh:1}), GD.nut({chu:'☁ Lấy từ hộp đến', lenh:'mtp.hopDen', tit:'Chọn file trên Drive (thư mục hộp đến) — app chỉ tải về đọc, không dời / xóa file gốc'}),   /* 3.592 */ '<span class="mtp-phu">'+(L.k==='10c' ? (typeof P10C!=='undefined' ? P10C.dem()+' bản 10C' : '') : n+' file '+L.ten+' năm '+nam)+'</span>']))+
      (L.k!=='10c' && typeof SOPDF!=='undefined' ? '<div class="mtp-thanh">'+GD.chip('🗂 Ma trận', M.xem!=='bang', 'mtp.xem', {a1:'mt'}, 'Ô theo tháng — bấm ô xem PDF')+GD.chip('📋 Bảng số liệu', M.xem==='bang', 'mtp.xem', {a1:'bang'}, 'Mọi dòng số liệu đọc từ file — theo dõi qua các phiên / tháng, xuất Excel')+'</div>' : '')+   /* 3.610 */
      (L.k==='10c' && typeof P10C!=='undefined' ? '' :   /* 3.631 (anh 06/12 "bỏ phần theo tháng"): 10C chỉ còn bảng tổ — DS giao ban vẫn nạp qua 📥 Nạp nhiều file */
      M.xem==='bang' && typeof SOPDF!=='undefined' ? M.bangHTML(L, nam) :
      (H.length ? '<div class="cuon mtp-khung"><table class="mtp-bang"><thead><tr><th class="mtp-diem">'+L.cot+'</th><th class="mtp-gd">'+(L.k==='kqgd' ? 'Ngày GD' : '')+'</th>'+th+'</tr></thead><tbody>'+body+tong+'</tbody></table></div>'
        : '<div class="rong">Chưa có địa bàn / file '+L.ten+' nào. Bấm <b>📥 Nạp nhiều file</b>.</div>'))+
      (L.k==='10c' && typeof P10C!=='undefined' ? P10C.bang() : '')+   /* 3.618 A9c: bảng tổ 10C dưới hàng DS giao ban */
      '<div class="mtp-chu">'+(L.k==='kqgd' ? '<span class="nh nh-luc">23</span> có file (số = ngày giao dịch, bấm để xem PDF / đối chiếu) · <span class="nh nh-cam">16</span> khác ngày GD thường lệ · <span class="mtp-them">+</span> chưa có file, bấm để nạp · ↺ điểm đổi tên (gộp file tên cũ). Lưu ở Tủ hồ sơ/Ma trận PDF/KQGD/&lt;năm&gt;/KQGD_&lt;tên điểm&gt;_&lt;ngày&gt;.pdf (3.596). Tên máy xuất giữ ở mô tả file.'
        : L.k==='10c' ? 'DS kiểm tra 10C của giao ban (Excel): nạp qua 📥 Nạp nhiều file — lưu Số liệu/&lt;tháng&gt;/DS10C_&lt;ngày&gt;.xlsx, app dùng bản mới nhất để đối chiếu.'
        : '<span class="mtp-doi"><span class="co" style="padding:0 8px;border-radius:999px">T</span><span class="co" style="padding:0 8px;border-radius:999px">ĐK</span></span> T = CLT02 tháng, ĐK = định kỳ (theo tháng cuối kỳ) · <span class="mtp-them">+</span> chưa có file, bấm để nạp. Lưu ở Tủ hồ sơ/Ma trận PDF/CLT02/&lt;năm&gt;/CLT02T_&lt;xã&gt;_&lt;ngày&gt; · CLT02DK_&lt;xã&gt;_&lt;ngày&gt; (3.607). Nút vừa bấm đổi màu xanh.')+' Tên máy xuất giữ ở mô tả file + sổ nạp.</div>'+
      '<input type="file" id="mtp-file" accept=".pdf,application/pdf,.xlsx,.xls" multiple hidden>'; };
  M.CSS = '.mtp-dau{display:flex;align-items:center;gap:6px;margin:-4px 0 6px}.mtp-dau .mtp-dau-ten{flex:1;text-align:left;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:13px;color:var(--chu-phu,#475467)}.mtp-dau .mtp-dau-ten b{color:var(--chu,#101828)}#mtp-xem .mtp-pdf{height:calc(94vh - 70px)}@media (max-width:600px){.mtp-dau{flex-wrap:wrap}.mtp-dau .mtp-dau-ten{order:9;flex-basis:100%}}.mtp-trang{max-width:1000px;padding:4px 2px}.mtp-trang-tit{font-size:calc(17px*var(--co,1));font-weight:700;margin:2px 0 8px}.mtp-trang-tit small{font-weight:500;color:var(--chu-phu,#667085)}.mtp-sl td,.mtp-sl th{white-space:nowrap;font-size:12.5px}.mtp-sl th{white-space:normal;min-width:64px;max-width:150px;vertical-align:bottom}.mtp-sl tr.mtp-file td{font-weight:700;background:var(--xam-nen,#f2f4f7);color:var(--xanh,#1570ef);text-align:left;white-space:normal}.mtp-sl tr.mtp-hoi td{font-weight:700;background:var(--xam-nen,#f2f4f7)}.mtp-thanh{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:6px 0 8px}.mtp-tit{position:relative;padding-right:40px}.mtp-tit .mtp-x{position:absolute;right:0;top:50%;transform:translateY(-50%);min-width:32px;font-size:16px}.mtp-phu{color:var(--chu-phu,#667085);font-size:12px}'+
    '.mtp-khung{max-height:68vh;overflow:auto;border:1px solid var(--vien,#d0d5dd);border-radius:8px}'+
    '.mtp-bang{border-collapse:separate;border-spacing:0;font-size:13px;width:100%;min-width:720px}.mtp-bang th,.mtp-bang td{border-bottom:1px solid var(--vien,#d0d5dd);padding:3px 4px;text-align:center;height:28px}'+
    '.mtp-bang thead th{position:sticky;top:0;z-index:2;background:var(--the,#fff);color:var(--chu-phu,#667085);font-weight:600;font-size:12px}.mtp-bang th.mtp-th{width:6.2%}'+
    '.mtp-bang .mtp-diem{position:sticky;left:0;z-index:1;background:var(--the,#fff);text-align:left;white-space:nowrap;padding-left:10px;min-width:120px}.mtp-bang thead .mtp-diem{z-index:3}'+
    '.mtp-bang .mtp-gd{color:var(--chu-phu,#667085);font-size:12px;width:64px;white-space:nowrap}.mtp-bang td.nay{box-shadow:inset 1px 0 0 var(--xanh,#1570ef),inset -1px 0 0 var(--xanh,#1570ef)}.mtp-bang th.nay{color:var(--xanh,#1570ef);box-shadow:inset 0 -2px 0 var(--xanh,#1570ef)}'+
    '.mtp-bang .mtp-xa td{background:var(--xam-nen,#f2f4f7);color:var(--chu-phu,#475467);font-weight:700;font-size:12px;height:24px}.mtp-bang .mtp-xa .mtp-diem{background:var(--xam-nen,#f2f4f7)}'+
    '.mtp-bang .mtp-cu td{color:var(--cam,#b54708)}.mtp-bang .mtp-tong td{font-weight:700;color:var(--chu-phu,#475467);border-top:2px solid var(--vien,#d0d5dd);border-bottom:0}'+
    '.mtp-ngay{min-width:28px;justify-content:center;margin:1px;cursor:pointer;font-weight:700}.mtp-them{display:inline-block;width:24px;height:20px;border:1px dashed transparent;border-radius:6px;background:transparent;color:var(--chu-phu,#98a2b3);opacity:.45;cursor:pointer;font-size:14px;line-height:16px}.mtp-them:hover{opacity:1;border-color:var(--xanh,#185FA5);color:var(--xanh,#185FA5)}.mtp-chu{margin-top:6px;font-size:12px;color:var(--chu-phu,#667085);line-height:1.8}'+
    '.mtp-doi{display:inline-flex;gap:2px;padding:2px;border-radius:999px;background:var(--xam-nen,#eef0f3);vertical-align:middle}'+
    '.mtp-doi button{min-width:26px;height:20px;padding:0 8px;margin:0;border:0;border-radius:999px;font:inherit;font-size:11.5px;font-weight:700;line-height:20px;cursor:pointer;background:transparent;transition:background .15s,color .15s,box-shadow .15s,transform .08s}'+
    '.mtp-doi .co{background:var(--luc-nen,#E6F4EC);color:var(--luc,#1A6E3F)}.mtp-doi .co:hover{background:var(--luc,#1A6E3F);color:#fff}.mtp-doi button:active{transform:scale(.92)}'+
    '.mtp-doi .thieu{color:var(--chu-phu,#98a2b3);opacity:.45}.mtp-doi .thieu:hover{opacity:1;background:var(--the,#fff)}'+
    '.mtp-doi .dang,.mtp-doi .dang:hover{background:var(--xanh,#1570ef);color:#fff;box-shadow:0 1px 4px rgba(21,112,239,.45)}.mtp-ngay.dang{background:var(--xanh,#1570ef) !important;color:#fff !important;border-color:var(--xanh,#1570ef) !important;box-shadow:0 1px 4px rgba(21,112,239,.45)}'+
    '.mtp-ngay{transition:background .15s,color .15s,transform .08s}.mtp-ngay:active{transform:scale(.92)}'+
    '.mtp-xt td,.mtp-xt th{border:1px solid var(--vien,#d0d5dd);padding:3px 6px;font-size:13px}.mtp-xt{border-collapse:collapse;width:100%}.mtp-pdf{width:100%;height:70vh;border:1px solid var(--vien,#d0d5dd)}';
  /* 3.593 A8: tổ của Mẫu 31 kỳ mới nhất (nạp 1 lần, xong vẽ lại); chưa nạp xong / không có → tổ kỳ đang mở như cũ */
  M.dsTo31 = function(){ return M.to31 || KQPDF.dsTo() || []; };
  M.nap31 = function(){ var ds = typeof KHO!=='undefined' && KHO.dsKyHS ? KHO.dsKyHS() : []; if(!ds.length || M.ky31===ds[0]) return; M.ky31 = ds[0];
    KHO.nap(ds[0]).then(function(K){ M.to31 = KHO.dsToKy(K) || []; M.veLai(); }, function(){ M.ky31 = ''; }); };
  /* 3.605 (anh 04/12 "em nên cho ma trận PDF thành 1 tab chức năng như tab Văn bản cho đồng bộ" → "code và gộp"): ma trận là TAB của Tủ tài liệu (ngăn 7, slTab 'mtp' — cùng cách
     Giao dịch xã / Phân bổ KH), bề rộng gọn ≤ 1000 px (anh 01/12 "không cần full hết màn hình"); hộp nổi chỉ còn xem 1 file PDF + xem trước khi nạp. Trước: cả ma trận là hộp nổi. */
  /* 3.608 (anh 04/12 ảnh CLT02 "ĐK và T sắp lộn xộn quá, có phương án nào gọn hiện đại hơn" → chọn A "code và gộp"): ô CLT02 = 1 viên đôi T │ ĐK —
     T luôn bên trái, ĐK bên phải (trước: xếp theo ngày, T và ĐK cùng ngày cuối tháng nên thứ tự ngẫu nhiên, 2 nút chồng 2 hàng); nửa có file xanh, bấm xem;
     nửa chưa có mờ, bấm để nạp. */
  M.doi = function(ds, m){ var nua = function(re, chu, ten){ var e = ds.filter(function(x){ return re.test(x.loai); }).pop();
      return e ? '<button type="button" class="co'+(M.chon===e.loai+'|'+e.ky ? ' dang' : '')+'" data-lenh="mtp.mo" data-a1="'+coChuHTML(e.loai)+'" data-a2="'+coChuHTML(e.ky)+'" title="'+coChuHTML(ten+' · '+ngayVNsl(M.ngay(e))+' · '+slTenGoc(e)+(e.tenFile && e.tenFile!==slTenGoc(e) ? ' · máy xuất: '+e.tenFile : ''))+'">'+chu+'</button>'
        : '<button type="button" class="thieu" data-lenh="mtp.chon" title="Chưa có '+ten+' T'+m+' — bấm để nạp">'+chu+'</button>'; };
    return '<span class="mtp-doi">'+nua(/^cltT_/, 'T', 'CLT02 tháng')+nua(/^cltDK_/, 'ĐK', 'CLT02 định kỳ')+'</span>'; };
  /* 3.610 (anh 04/12 "theo dõi KQGD riêng 1 bảng, CLT cũng vậy"): 📋 Bảng số liệu — mọi dòng đọc từ file (KQGD: phiên · điểm · Hội / tổ; CLT02: tháng · loại · xã · tổ),
     lọc tháng, tổ ghép mã theo Mẫu 31 mới nhất (SOPDF js/99j), màn hình 300 dòng, 📊 Excel đủ dòng */
  M.bangDu = function(L, nam){ var tos = M.dsTo31(), het = L.k==='kqgd' ? SOPDF.kqgd(tos, String(nam)) : SOPDF.clt(tos, String(nam));   /* 3.622 (TK 1 rà mã): chỉ đọc file của năm đang xem */
    het = het.filter(function(r){ return String(r.ngay || r.thang).slice(0, 4)===String(nam); });
    var thang = {}; het.forEach(function(r){ thang[String(r.ngay || r.thang).slice(0, 7)] = 1; }); thang = Object.keys(thang).sort();
    var th = M.bangTh==='all' ? '' : (M.bangTh && thang.indexOf(M.bangTh)>=0 ? M.bangTh : (thang[thang.length-1] || ''));   /* 3.611: mặc định tháng mới nhất */
    var ds = th ? het.filter(function(r){ return String(r.ngay || r.thang).slice(0, 7)===th; }) : het;
    var files = (L.k==='kqgd' ? KPDF.ds(function(e){ return KQPDF.laLoai(e.loai); }) : KPDF.ds(function(e){ return CLT.laLoai(e.loai); }));
    var dau = L.k==='kqgd' ? [['Hội', 'hoi'], ['Tổ trưởng', 'ten'], ['Mã tổ (Mẫu 31)', 'mato']] : [['Hội', 'hoi'], ['Tổ trưởng', function(r){ return (r.c2 || r.ten || ''); }], ['Mã tổ (Mẫu 31)', 'mato'], ['Điểm GD', 'diemGD']];
    if(L.k==='clt') dau.unshift(['STT', function(r){ return r.c1 || ''; }]);
    var cot = dau.concat(SOPDF.cotBang(L.k, ds, files).filter(function(c){ return !(L.k==='clt' && /^c[12]$/.test(c[1])); }));
    return {ds:ds, cot:cot, th:th, thang:thang}; };
  M.giaTri = function(c, r){ return typeof c[1]==='function' ? c[1](r) : r[c[1]]; };
  M.nhom = function(ds){ var g = [], cua = {}; ds.forEach(function(r){ if(!cua[r.file]){ cua[r.file] = {tieu:r.tieuFile, ds:[]}; g.push(cua[r.file]); } cua[r.file].ds.push(r); }); return g; };
  M.oSo = function(c, v){ if(v==null || v==='') return ''; if(typeof v==='number') return c[2] ? tdnTien(v) : String(v).replace('.', ','); return coChuHTML(String(v)); };
  M.bangHTML = function(L, nam){ var x = M.bangDu(L, nam), MAX = 400, n = 0;
    var loc = '<div class="mtp-thanh"><label class="mtp-phu">Tháng <select data-lenh="mtp.thang" data-su="change"><option value="all"'+(!x.th ? ' selected' : '')+'>Cả năm</option>'+x.thang.map(function(t){ return '<option value="'+t+'"'+(t===x.th ? ' selected' : '')+'>'+kyVN(t)+'</option>'; }).join('')+'</select></label>'+
      GD.nut({chu:'📊 Excel', lenh:'mtp.excel', tit:'Xuất đủ '+x.ds.length+' dòng'})+'<span class="mtp-phu">'+M.nhom(x.ds).length+' file · '+x.ds.length+' dòng · '+x.ds.filter(function(r){ return (L.k==='clt' || r.cap==='to') && !r.mato; }).length+' dòng tổ chưa ghép mã tổ</span></div>';
    if(!x.ds.length) return loc+'<div class="rong">Chưa có số liệu '+L.ten+' '+(x.th ? kyVN(x.th) : 'năm '+nam)+'.</div>';
    var h = M.nhom(x.ds).map(function(g){ if(n>=MAX) return ''; return '<tr class="mtp-file"><td colspan="'+x.cot.length+'">'+coChuHTML(g.tieu)+' <small>('+g.ds.length+' dòng)</small></td></tr>'+
      g.ds.map(function(r){ if(n++>=MAX) return ''; return '<tr'+(r.cap==='hoi' ? ' class="mtp-hoi"' : '')+'>'+x.cot.map(function(c){ var v = M.giaTri(c, r); return '<td'+(typeof v==='number' ? ' class="s"' : '')+'>'+M.oSo(c, v)+'</td>'; }).join('')+'</tr>'; }).join(''); }).join('');
    return loc+'<div class="cuon mtp-khung"><table class="bc-bang mtp-sl"><thead><tr>'+x.cot.map(function(c){ return '<th title="'+coChuHTML(c[0])+'">'+coChuHTML(c[0])+'</th>'; }).join('')+'</tr></thead><tbody>'+h+'</tbody></table></div>'+
      (x.ds.length>MAX ? '<div class="mtp-chu">Màn hình hiện '+MAX+' dòng đầu — chọn 1 tháng hoặc <b>📊 Excel</b> đủ '+x.ds.length+' dòng.</div>' : ''); };
  M.excel = function(){ var L = M.loai(), nam = M.nam || String(new Date().getFullYear()), x = M.bangDu(L, nam), aoa = [x.cot.map(function(c){ return c[0]; })];
    M.nhom(x.ds).forEach(function(g){ aoa.push([g.tieu]); g.ds.forEach(function(r){ aoa.push(x.cot.map(function(c){ var v = M.giaTri(c, r); return v==null ? '' : v; })); }); });
    var wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(aoa), L.ten); XLSX.writeFile(wb, (L.k==='kqgd' ? 'KQGD' : 'CLT02')+'_bang_so_lieu_'+(x.th || nam)+'.xlsx'); };
  M.dangTab = function(){ return typeof nganHienTai!=='undefined' && nganHienTai===7 && D.cauHinh.slTab==='mtp'; };
  M.chuanBi = function(){ M.nap31(); if(typeof KPDF!=='undefined' && !M.mo1.kp){ M.mo1.kp = 1; KPDF.nap().then(function(){ return KPDF.dongBo(); }).then(M.veLai, function(){}); }
    if(!document.getElementById('mtp-css')){ var s = document.createElement('style'); s.id = 'mtp-css'; s.textContent = M.CSS; document.head.appendChild(s); }
    KQPDF.dongBo(); if(typeof CLT!=='undefined' && CLT.dongBo) CLT.dongBo();
    if(typeof KPDF!=='undefined' && KPDF.docLai && !M.chuanBi.dl){ M.chuanBi.dl = 1; KPDF.nap().then(KPDF.docLai).then(function(n){ if(n) M.veLai(); }, function(){}); } };   /* 3.611: đọc lại 1 lần file nạp trước (đủ cột + tiêu đề) */
  M.veTab = function(e){ M.chuanBi(); e.innerHTML = '<div class="mtp-trang">'+M.html()+'</div>'; M.ganFile(); };
  M.veLai = function(){ var e = document.getElementById('tr7'); if(e && M.dangTab()) M.veTab(e); };   /* vẽ lại tab khi dữ liệu nạp xong — không đóng hộp đang mở */
  M.mo1 = function(){ try{ dongHop(); }catch(er){} var e = document.getElementById('tr7'); if(e && M.dangTab()) return M.veTab(e); dhSL('mtp'); };
  M.ganFile = function(){ var f = document.getElementById('mtp-file'); if(f) f.onchange = function(){ var ds = [].slice.call(this.files || []); this.value = ''; if(ds.length) M.doc(ds); }; };
  /* ---------- 3. 1 file: xem PDF · đối chiếu · tải ---------- */
  M.bang = function(loai, ky){ return KQPDF.dsBang(loai).find(function(e){ return e.ky===ky; }); };   /* 3.596: KQGD ở kho riêng (KPDF) + ô chưa chuyển */
  M.moFile = function(loai, ky){ var e = M.bang(loai, ky); if(!e) return; M.chon = loai+'|'+ky; [].forEach.call(document.querySelectorAll('.mtp-bang .dang'), function(x){ x.classList.remove('dang'); }); [].forEach.call(document.querySelectorAll('.mtp-bang [data-lenh="mtp.mo"]'), function(x){ if(x.getAttribute('data-a1')===loai && x.getAttribute('data-a2')===ky) x.classList.add('dang'); });   /* 3.612: nút vừa bấm đổi màu (anh 04/12 "khi chọn phải có đổi màu để biết") */ var t = e.tong || {}, ten = e.loai==='10c' ? (t.tenChuan || e.tenFile) : slTenGoc(e), L = M.loaiCua(e) || M.LOAI[0], pdf = /\.pdf$/i.test(e.tenFile || ten);
    var tt = L.k==='kqgd' ? 'Điểm <b>'+coChuHTML(t.diem || loai.slice(5))+'</b>'+(t.xa ? ' · xã '+coChuHTML(t.xa) : '')+' · ngày giao dịch <b>'+ngayVNsl(M.ngay(e))+'</b>'+(t.to!=null ? ' · '+t.to+' tổ · '+(t.hoi||0)+' Hội · dư nợ '+tdnTr(t.dn||0) : '')
      : e.loai==='10c' && typeof P10C!=='undefined' ? P10C.tt(e)
      : coChuHTML(slLoai(loai).ten || loai)+' · ngày số liệu <b>'+ngayVNsl(M.ngay(e))+'</b>'+(e.soDong ? ' · '+e.soDong+' dòng' : '');
    /* 3.631 (anh 06/12 "tốn chỗ chiều dọc quá, tối ưu chỗ này"): đầu khung xem gom 1 hàng — nút · tên + thông tin 1 dòng (dài thì cắt, rê chuột xem đủ) · ✕; PDF cao hơn */
    var tit = ten+' — '+String(tt).replace(/<[^>]+>/g, '')+(e.tenFile && e.tenFile!==ten ? ' · Tên máy xuất: '+e.tenFile : '');
    moHop('<div class="mtp-dau">'+(L.dc ? GD.nut({chu:'📊 Đối chiếu Mẫu 31', lenh:'mtp.dc', chinh:1, du:{a1:loai, a2:ky}}) : '')+GD.nut({chu:'← Ma trận', lenh:'mtp.ve'})+GD.nut({chu:'⬇ Tải', lenh:'mtp.tai', du:{a1:loai, a2:ky}})+
        GD.nut({chu:'↗ Thẻ mới', lenh:'mtp.tab', tit:'Mở PDF ở thẻ mới (iPhone xem đủ trang)'})+
        '<span class="mtp-dau-ten" title="'+coChuHTML(tit)+'"><b>📄 '+coChuHTML(ten)+'</b> · '+tt+'</span>'+M.x+'</div>'+
      '<div id="mtp-xem"><div class="rong">Đang lấy file…</div></div>', true);
    var hi = document.getElementById('hop-in'); if(hi) hi.classList.add('xem-rong');
    KQPDF.layGoc(e).then(function(b){ var x = document.getElementById('mtp-xem'); if(!x) return;
      if(!b){ x.innerHTML = '<div class="rong">Chưa lấy được file gốc — file nằm trên Drive, anh nối Drive rồi thử lại.</div>'; return; }
      if(!pdf){ x.innerHTML = '<div class="rong">File Excel — bấm <b>⬇ Tải</b> để mở bằng Excel.</div>'; return; }
      if(M.url) try{ URL.revokeObjectURL(M.url); }catch(er){}
      M.url = URL.createObjectURL(b.type==='application/pdf' ? b : new Blob([b], {type:'application/pdf'}));
      x.innerHTML = '<iframe class="mtp-pdf" title="'+coChuHTML(ten)+'" src="'+M.url+'"></iframe>'; }); };
  M.taiFile = function(loai, ky){ var e = M.bang(loai, ky); if(!e) return; KQPDF.layGoc(e).then(function(b){ if(!b) return baoLoi('Chưa lấy được file gốc “'+slTenGoc(e)+'” — anh nối Drive rồi thử lại.'); taiXuongBlob(b, e.loai==='10c' ? ((e.tong || {}).tenChuan || e.tenFile) : slTenGoc(e)); }); };
  M.doiChieu = function(loai, ky){ var e = M.bang(loai, ky); if(!e) return; var d = M.ngay(e), C = skCH();
    C.ky = KHO.bang('hstd', d) ? d : d.slice(0, 7); C.xa = ''; C.diem = ''; C.hoi = ''; C.to = ''; C.bc = {kqgd31:1}; C.man = 'xem'; luu();
    dongHop(); dhSL('sk'); bao('Đối chiếu KQGD ngày '+ngayVNsl(d)+' với Mẫu 31 '+(C.ky.length>7 ? 'cùng ngày' : 'tháng '+kyVN(C.ky))+' (mỗi điểm 1 trang).', 5); };
  /* ---------- 4. nạp nhiều file: đọc → xem trước tên chuẩn → ghi ---------- */
  M.doc = function(files){ batChay(true, 'Đang đọc '+files.length+' file PDF…'); M.NAP = [];
    files.reduce(function(p, f){ return p.then(function(){ return (typeof P10C!=='undefined' && P10C.laTen(f.name) ? P10C.doc(f) : slDocFile(f)).then(   /* 3.618: PDF 10C (bản scan) — nhận theo tên */function(kq){ M.NAP.push(kq); }, function(er){ M.NAP.push({ten:f.name, loi:String(er && er.message || er)}); }); }); }, Promise.resolve())
      .then(function(){ tatChay(); M.xemTruoc(); }, function(er){ tatChay(); baoLoi('Không đọc được file: '+(er && er.message || er)); }); };
  M.trangThai = function(kq){ if(kq.loi) return {k:'loi', chu:kq.loi}; if(kq.laP10C && typeof P10C!=='undefined') return P10C.trangThai(kq); if(!M.loaiCua({loai:kq.loai})) return {k:'loi', chu:'Không phải KQGD / CLT02 / DS 10C (ma trận chỉ nhận các loại này) — nạp ở 📥 Nạp & KT.'};
    var g = KQPDF.dsBang(kq.loai).find(function(e){ return e.ky===kq.ky || M.ngay(e)===String(kq.ngay||kq.ky).slice(0, 10); });
    if(g && g.hash && g.hash===kq.hash) return {k:'trung', chu:'Trùng nội dung file đã lưu — bỏ qua'};
    /* 3.589 (anh 01/12 "code ưu tiên PDF"): 1 ô = 1 file; máy xuất CLT02 cả PDF lẫn Excel cùng số liệu (file thật T10: cùng 48 tổ, cùng xếp loại) → giữ PDF để xem */
    if(g && M.laPDF(g.tenFile) && !M.laPDF(kq.ten)) return {k:'trung', chu:'Ô đã có bản PDF cùng kỳ (cùng số liệu) — bỏ qua bản Excel'};
    return g ? {k:'thay', chu:!M.laPDF(g.tenFile) && M.laPDF(kq.ten) ? 'Thay bản Excel bằng bản PDF (cùng số liệu, xem được; bản cũ vào 🗑 Thùng rác)' : 'Thay file cũ cùng ô (bản cũ vào 🗑 Thùng rác)'} : {k:'moi', chu:'Mới'}; };
  M.laPDF = function(ten){ return /\.pdf$/i.test(String(ten||'')); };
  /* 3.583 (luật nạp PHOI_HOP_CHUNG mục 4 "ngày trong file khác ngày trong tên → báo, không tự sửa"; file thật 01/12: tên ghi 23/11, trong file 25/11): ngày trong tên máy xuất */
  M.ngayTen = function(ten){ var t = String(ten||''), m, d = null, ok = function(y, mo, n){ y = +y; mo = +mo; n = +n; return y>2000 && y<2100 && mo>=1 && mo<=12 && n>=1 && n<=new Date(y, mo, 0).getDate() ? y+'-'+hai(mo)+'-'+hai(n) : null; };
    if((m = /(20\d{2})[_\-. ](\d{1,2})[_\-. ](\d{1,2})(?!\d)/.exec(t))) d = ok(m[1], m[2], m[3]);
    if(!d && (m = /(?:^|\D)(\d{1,2})[_\-. ](\d{1,2})[_\-. ](20\d{2})(?!\d)/.exec(t))) d = ok(m[3], m[2], m[1]);
    if(!d && (m = /(?:^|\D)(20\d{2})(\d{2})(\d{2})(?!\d)/.exec(t))) d = ok(m[1], m[2], m[3]);
    return d || ''; };
  M.lechNgay = function(kq){ var L = M.loaiCua({loai:kq.loai}); if(!L || L.k!=='kqgd') return ''; var a = M.ngayTen(kq.ten), b = String(kq.ngay || kq.ky || '').slice(0, 10);
    return a && b.length===10 && a!==b ? 'Tên file ghi ngày '+ngayVNsl(a)+', trong file là ngày giao dịch '+ngayVNsl(b)+' — app lưu theo ngày trong file; anh kiểm lại file xuất có đúng phiên không.' : ''; };
  M.xemTruoc = function(){ var co = 0, gap = {}, coPDF = {};
    M.NAP.forEach(function(kq){ if(kq && !kq.loi && kq.loai && kq.ky && M.laPDF(kq.ten)) coPDF[kq.loai+'|'+kq.ky] = 1; });   /* 3.589: cùng lần nạp có cả PDF lẫn Excel 1 ô → giữ PDF */
    var r = M.NAP.map(function(kq, i){ var s = M.trangThai(kq), o = kq.loai && kq.ky ? kq.loai+'|'+kq.ky : '';
      if(o && coPDF[o] && !M.laPDF(kq.ten) && s.k!=='loi' && s.k!=='trung') s = {k:'trung', chu:'Lần nạp này có bản PDF cùng ô (cùng số liệu) — bỏ qua bản Excel'};
      if(o && gap[o] && s.k!=='loi' && s.k!=='trung') s = {k:'loi', chu:'Trùng ô với file khác trong lần nạp này'}; if(o && s.k!=='loi' && s.k!=='trung') gap[o] = 1; if(s.k==='moi' || s.k==='thay') co++;
      var e = {loai:kq.loai, ky:kq.ky, ngay:kq.ngay, tenFile:kq.ten}, t = kq.tong || {}, ln = s.k==='loi' ? '' : M.lechNgay(kq); if(s.k!=='loi'){ var Lk = M.loaiCua(e); if(Lk && Lk.k==='clt') t = {diem:(t.xa || '')+' · '+Lk.nhan(e)}; }
      return '<tr><td>'+(s.k==='moi' || s.k==='thay' ? '<input type="checkbox" class="mtp-tich" data-i="'+i+'" checked>' : '')+'</td><td>'+coChuHTML(kq.ten||'')+'</td><td>'+(s.k==='loi' ? '—' : '<b>'+coChuHTML(kq.tenChuan || slTenGoc(e))+'</b>')+'</td>'+
        '<td>'+coChuHTML(t.diem || '')+(t.xa ? ' <small>('+coChuHTML(t.xa)+')</small>' : '')+'</td><td>'+(kq.laP10C && !kq.loi && typeof P10C!=='undefined' ? P10C.chonMau(i, kq) : (kq.ngay || kq.ky ? ngayVNsl(String(kq.ngay || kq.ky).slice(0, 10)) : ''))+'</td>'+
        '<td'+(s.k==='loi' ? ' style="color:#b42318"' : (s.k==='thay' ? ' style="color:#b54708"' : ''))+'>'+coChuHTML(s.chu)+(ln ? '<br><b class="mtp-lech" style="color:#b54708">⚠ '+coChuHTML(ln)+'</b>' : '')+((kq.canhBao||[]).length ? '<br><small>⚠ '+coChuHTML(kq.canhBao.join(' · '))+'</small>' : '')+'</td></tr>'; }).join('');
    moHop('<div class="hop-tit mtp-tit">📥 Nạp file vào ma trận — xem trước'+M.x+'</div><div class="hop-phu">App đọc <b>loại, địa bàn và ngày trong file</b> (KQGD: điểm + ngày giao dịch · CLT02: xã + kỳ), đặt tên chuẩn và lưu vào Số liệu/&lt;tháng&gt;/ (tên máy xuất giữ ở mô tả file + sổ nạp).</div>'+
      '<div class="cuon"><table class="mtp-xt"><thead><tr><th></th><th>Tên máy xuất</th><th>Tên chuẩn lưu</th><th>Điểm GD / xã</th><th>Ngày</th><th>Kết quả</th></tr></thead><tbody>'+r+'</tbody></table></div>'+
      GD.hang([GD.nut({chu:'💾 Ghi '+co+' file', lenh:'mtp.ghi', chinh:1, tat:!co}), GD.nut({chu:'← Ma trận', lenh:'mtp.ve'})]), true);
  };
  M.ghi = function(){ var ds = [].map.call(document.querySelectorAll('.mtp-tich:checked'), function(c){ return M.NAP[+c.getAttribute('data-i')]; }).filter(function(kq){ return kq && !kq.loi && kq.ky && kq.rows; });
    if(!ds.length) return bao('Chưa tích file nào.', 3); batChay(true, 'Đang ghi '+ds.length+' file…'); var xong = 0;
    ds.reduce(function(p, kq){ return p.then(function(){ return (typeof KPDF!=='undefined' && KPDF.la(kq.loai) ? KPDF.ghi(kq) : slGhi(kq)).then(function(){ xong++; });   /* 3.596: KQGD → kho riêng Ma trận PDF */ }); }, Promise.resolve()).then(function(){ tatChay(); M.NAP = [];
      /* 3.581: không gọi slSauNap — bước đó hỏi xóa sao kê ngày cũ / dựng bộ số liệu (việc của Nạp & KT), hộp hỏi đè lên ma trận; KQGD / CLT02 không cần */
      var c = ds.map(function(kq){ return M.loaiCua({loai:kq.loai}); }).filter(Boolean); if(c.length) M.lk = c[c.length-1].k;
      bao('Đã ghi '+xong+' file vào kho (tên chuẩn, lên Drive khi đồng bộ).', 5); M.mo1(); }, function(er){ tatChay(); baoLoi('Ghi lỗi: '+(er && er.message || er)); M.mo1(); }); };
  /* ---------- 5. lối vào: thanh bên (nhóm Tủ tài liệu) ---------- */
  if(typeof DH_MUC!=='undefined' && !DH_MUC.some(function(m){ return m.k==='mtp'; })){
    DH_MUC.push({k:'mtp', bt:'🗂', ten:'Ma trận PDF', nhom:'tu', mo:function(){ dhSL('mtp'); }});   /* 3.605: mở tab */
    var g = (typeof DH_NHOM!=='undefined' ? DH_NHOM : []).find(function(n){ return n.g==='tu'; }); if(g && g.con.indexOf('mtp')<0) g.con.unshift('mtp'); }
  /* 3.588: Nạp & KT (Nạp file · hộp đến · tự quét đều qua slXemTruoc) không nhận loại phụ — báo nạp ở ma trận, không ghi */
  if(typeof slXemTruoc==='function'){ var cuXT = slXemTruoc; slXemTruoc = function(){
      if(typeof SL_NAP!=='undefined') SL_NAP.forEach(function(kq){ if(kq && !kq.loi && kq.loai && M.PHU(kq.loai)) kq.loi = 'File phụ ('+(M.loaiCua({loai:kq.loai}) || {}).dai+') — không nạp ở Nạp & KT; nạp ở Tủ tài liệu › 🗂 Ma trận PDF.'; });
      return cuXT.apply(this, arguments); }; }
  if(typeof gdDangKy==='function') gdDangKy('mtp', {mo:function(el){ M.moFile(gdA(el, 1), gdA(el, 2)); }, dc:function(el){ M.doiChieu(gdA(el, 1), gdA(el, 2)); }, tai:function(el){ M.taiFile(gdA(el, 1), gdA(el, 2)); },
    tab:function(){ if(M.url) window.open(M.url, '_blank'); }, ve:function(){ M.mo1(); }, chon:function(){ var f = document.getElementById('mtp-file'); if(f) f.click(); }, ghi:function(){ M.ghi(); }, hopDen:function(){ KQPDF.hopDenVao(function(f){ M.mo1(); M.doc(f); }); },
    nam:function(el){ M.nam = el.value; M.mo1(); }, xem:function(el){ M.xem = gdA(el, 1); M.mo1(); }, thang:function(el){ M.bangTh = el.value; M.mo1(); }, excel:function(){ M.excel(); },   /* 3.610 */ loai:function(el){ M.lk = gdA(el, 1); M.mo1(); }});
  return M;
})();
