/* ===== 3.618 A9c (anh 05/12/2026: "Nên nạp bản sao qua app, 2 bên vẫn giữ ban đầu, khi nào ổn sẽ bỏ bên giao ban và lấy trên app" ·
   "Nên lưu 10C qua ma trận của app cho dễ quản lý" · "chưa rõ tổ không nạp qua app" · "có thể dùng tên điểm GD đầy đủ trong tên 10C cho dễ đọc"
   — quy tắc tên anh chốt 06/11, 08/11: docs/DANH_GIA_0512.md mục 7): 📄 P10C — BIÊN BẢN 10C TỪNG TỔ Ở MA TRẬN PDF =====
   - Nạp BẢN SAO PDF 10C (📥 Nạp nhiều file / ☁ Hộp đến của Ma trận PDF) vào kho riêng Ma trận PDF (js/99ia KPDF, ngăn ② — QUY_CHUAN 15 luật L3: lưu để xem / đối chiếu).
     KHÔNG dời / sửa thư mục 10C gốc bên giao ban; DS 10C giao ban (ds10c, js/99-10c M10C) chạy song song như cũ.
   - Nhận tổ theo MÃ TỔ 7 SỐ trong tên: 10C_<Điểm>_<Ấp>_<Hội>_<Mã tổ>-<Tổ trưởng>[_2].pdf (không ngày; _2 = bản thứ 2).
     Tên ChuaRoTo / sai quy tắc → KHÔNG nạp (báo lý do). Không đoán tổ theo tên tổ trưởng.
   - Tên lưu: điểm GD viết ĐẦY ĐỦ theo Mẫu 31 mới nhất (GL → GiaLoc …); ấp / hội / tổ trưởng giữ như tên file. Mẫu cũ / mới anh chọn ở xem trước (mặc định Mới)
     → Drive <Tủ hồ sơ>/Ma trận PDF/10C/<Mau 10C moi | Mau 10C cu>/<tên>. Khóa kho: loại '10c', kỳ '<mã tổ>_<moi|cu>[_<bản>]' (10C không có kỳ số liệu).
   - Ma trận PDF › chip 10C: dưới hàng DS 10C giao ban (giữ nguyên) là bảng TỔ (Mẫu 31 mới nhất, theo xã › điểm): 10C mới · 10C cũ · DS giao ban + dòng đối chiếu
     app ↔ DS giao ban (khớp / app thiếu / giao ban thiếu) để anh biết lúc nào ổn mà bỏ bên giao ban. Tra cứu KH cột "10C mới": có bản app thì mở bản app.
   - 3.619 (anh 05/12 "mẫu 10C bên giao ban là do anh scan vào 1 thư mục tạm rồi giao ban đọc và đặt tên phân loại cũ mới" · "nếu lấy được bằng cách đồng bộ tự động
     cũng được" → "code và gộp"): TỰ ĐỒNG BỘ khi nối Drive + máy rảnh ≥ 60 giây — đọc (CHỈ ĐỌC) <…>/01 Mau 10C da scan/Mau 10C moi | Mau 10C cu (giao ban đã nhận tổ,
     đặt tên, phân loại) → chép bản sao file app chưa có, MẪU THEO THƯ MỤC; nhớ mã file Drive + md5 (giao ban ghi đè → app thay bản của app). Mỗi lượt ≤ 5 file. Xong báo ở thanh
     trạng thái. Thư mục tự tìm theo tên (1 kết quả → nhớ ở D.cauHinh.p10c.tm; 0 / nhiều → báo, anh chọn). Bảng tổ mặc định chỉ tổ trong DS 10C giao ban (nút Toàn PGD).
   Chỉ đọc kho qua KPDF / KHO / MTP / M10C. ES5, 1 không gian tên. Cắm rút: bỏ dòng <script> → chip 10C như 3.617, file 10C đã lưu nằm yên trong sổ. */
var P10C = (function(){
  var M = {L:'10c', MAU:{moi:'Mau 10C moi', cu:'Mau 10C cu'}};
  if(typeof KPDF==='undefined' || typeof MTP==='undefined' || !MTP.LOAI) return M;
  /* ---------- 1. tên file ---------- */
  M.RE = /^10C_([^_]+)_([^_]+)_([^_]+)_(\d{7})-([^_.]+?)(?:_(\d{1,2}))?\.pdf$/i;
  M.laTen = function(ten){ return /^10C_/i.test(String(ten||'').trim()); };
  M.tach = function(ten){ var m = M.RE.exec(String(ten||'').trim()); return m ? {diem:m[1], ap:m[2], hoi:m[3], ma:m[4], tt:m[5], so:m[6] ? +m[6] : 1} : null; };
  M.to = function(ma){ return (MTP.dsTo31() || []).find(function(t){ return t && String(t.ma)===String(ma); }) || null; };
  M.diemDu = function(t){ return t ? KQPDF.tenKD(MTP.tenDiem(t)) : ''; };
  M.ky = function(ma, mau, so){ return ma+'_'+mau+(so>1 ? '_'+so : ''); };
  M.tenChuan = function(x, t, so){ return '10C_'+(M.diemDu(t) || x.diem)+'_'+x.ap+'_'+x.hoi+'_'+x.ma+'-'+x.tt+(so>1 ? '_'+so : '')+'.pdf'; };
  /* ---------- 2. kho (đăng ký với KPDF) ---------- */
  M.la = function(loai){ return loai===M.L; };
  M.ds = function(fn){ return KPDF.ds(function(e){ return e.loai===M.L && (!fn || fn(e)); }); };
  M.cua = function(ma, mau){ return M.ds(function(e){ return e.tong && e.tong.ma===String(ma) && (!mau || e.tong.mau===mau); }).sort(function(a, b){ return (a.tong.so||1)-(b.tong.so||1); }); };
  if(KPDF.THEM) KPDF.THEM.push({la:M.la, thuMuc:function(e){ return KPDF.thuMuc()+'/10C/'+(M.MAU[(e.tong || {}).mau] || M.MAU.moi); }, ten:function(e){ return e.tenChuan || (e.tong || {}).tenChuan || e.tenFile; }});
  /* ---------- 3. đọc 1 file (thay slDocFile cho PDF 10C — bản scan, không đọc nội dung) ---------- */
  M.doc = function(f, mau){ var kq = {file:f, ten:f.name, kich:f.size, loi:'', canhBao:[], loai:M.L, rows:[], truong:[], laP10C:1};
    var x = M.tach(f.name);
    if(/ChuaRoTo/i.test(f.name)) kq.loi = 'Chưa rõ tổ — không nạp qua app (anh 05/12). Xác nhận tổ, đặt lại tên đúng quy tắc rồi nạp.';
    else if(!x) kq.loi = 'Tên chưa đúng quy tắc 10C_<Điểm>_<Ấp>_<Hội>_<Mã tổ 7 số>-<Tổ trưởng>[_2].pdf — không nạp.';
    if(kq.loi) return Promise.resolve(kq);
    return f.arrayBuffer().then(function(ab){ return slBam(ab); }).then(function(h){ kq.hash = h; kq.x = x; M.dat(kq, mau || 'moi'); return kq; }); };
  M.dat = function(kq, mau){ var x = kq.x, t = M.to(x.ma); kq.mau = mau; kq.ky = M.ky(x.ma, mau, x.so); kq.ngay = '';
    kq.tenChuan = M.tenChuan(x, t, x.so);
    kq.tong = {ma:x.ma, mau:mau, so:x.so, ap:x.ap, hoi:x.hoi, tt:x.tt, diem:t ? MTP.tenDiem(t) : x.diem, xa:t ? t.tenXa || '' : '', tenChuan:kq.tenChuan, cot:[]};   /* cot:[] — KPDF.docLai bỏ qua (không có bảng) */
    kq.canhBao = t ? [] : ['Mã tổ '+x.ma+' không có trong Mẫu 31 mới nhất — vẫn lưu, hiện ở nhóm "Tổ không còn trong Mẫu 31"']; };
  M.trangThai = function(kq){ var g = KPDF.bang(M.L, kq.ky);
    if(g && g.hash && g.hash===kq.hash) return {k:'trung', chu:'Trùng nội dung bản đã lưu — bỏ qua'};
    return g ? {k:'thay', chu:'Thay bản cũ cùng tổ · cùng mẫu (bản cũ vào 🗑 Thùng rác Drive)'} : {k:'moi', chu:'Mới'}; };
  /* xem trước: chọn mẫu cũ / mới từng file */
  M.chonMau = function(i, kq){ return '<select class="p10c-mau" data-i="'+i+'" data-lenh="p10c.mau" data-su="change" title="Biên bản theo mẫu nào (tên file không ghi — giao ban lưu tách thư mục Mau 10C cu / moi)">'+
    ['moi', 'cu'].map(function(m){ return '<option value="'+m+'"'+(kq.mau===m ? ' selected' : '')+'>Mẫu '+(m==='moi' ? 'mới (VB 4336)' : 'cũ')+'</option>'; }).join('')+'</select>'; };
  M.doiMau = function(el){ var kq = MTP.NAP[+el.getAttribute('data-i')]; if(!kq || !kq.laP10C || kq.loi) return; M.dat(kq, el.value); MTP.xemTruoc(); };
  /* ---------- 4. bảng tổ (chip 10C) ---------- */
  M.dem = function(){ return M.ds().length; };
  M.locDS = function(){ return typeof M10C!=='undefined' && M10C.co() && M10C.ds && M.ch().xem!=='tat'; };   /* 3.619: mặc định chỉ tổ trong DS 10C giao ban */
  M.nhom = function(){ var X = {}, co = {}, loc = M.locDS() ? M10C.ds : null;
    (MTP.dsTo31() || []).forEach(function(t){ if(!t || t.trucTiep || !/^\d{7}$/.test(String(t.ma)) || (loc && !loc[t.ma])) return; co[t.ma] = 1;
      var xa = t.tenXa || 'Chưa rõ xã', d = MTP.tenDiem(t) || '—', k = xa+'|'+d; (X[k] = X[k] || {xa:xa, diem:d, to:[]}).to.push({ma:String(t.ma), ten:t.ten || '', ap:t.tenThon || '', hoi:typeof tdnHoi==='function' ? tdnHoi(t.dv) : ''}); });
    var to31 = {}; (MTP.dsTo31() || []).forEach(function(t){ if(t) to31[String(t.ma)] = 1; });   /* nhóm riêng = KHÔNG có trong Mẫu 31 (không phải tổ bị lọc khỏi DS giao ban) */
    var ngoai = {}; M.ds().forEach(function(e){ var ma = e.tong.ma; if(!co[ma] && !to31[ma] && !ngoai[ma]) ngoai[ma] = {ma:ma, ten:e.tong.tt || '', ap:e.tong.ap || '', hoi:e.tong.hoi || ''}; });
    if(loc){ Object.keys(loc).forEach(function(ma){ if(!to31[ma] && !ngoai[ma]) ngoai[ma] = {ma:ma, ten:'', ap:'', hoi:''}; }); }   /* tổ giải thể: có trong DS giao ban, không còn trong Mẫu 31 */
    var ds = Object.keys(X).sort(function(a, b){ return a.localeCompare(b, 'vi', {numeric:true}); }).map(function(k){ X[k].to.sort(function(a, b){ return a.ma<b.ma ? -1 : 1; }); return X[k]; });
    if(Object.keys(ngoai).length) ds.push({xa:'Tổ không còn trong Mẫu 31 (giải thể / đổi mã)', diem:'', to:Object.keys(ngoai).sort().map(function(m){ return ngoai[m]; }), ngoai:1});
    return ds; };
  M.gb = function(ma){ if(typeof M10C==='undefined' || !M10C.co()) return null; var x = M10C.cua(ma); return x ? !!x.co : false; };   /* DS giao ban: true đã scan · false thiếu · null không có DS */
  M.o = function(ma, mau){ var ds = M.cua(ma, mau); if(!ds.length) return '<span class="mtp-phu">—</span>';
    return ds.map(function(e){ return '<button type="button" class="nh nh-luc mtp-ngay'+(MTP.chon===e.loai+'|'+e.ky ? ' dang' : '')+'" data-lenh="mtp.mo" data-a1="'+M.L+'" data-a2="'+coChuHTML(e.ky)+'" title="'+coChuHTML((e.tenChuan || e.tong.tenChuan)+(e.tenFile && e.tenFile!==(e.tenChuan || e.tong.tenChuan) ? ' · tên gốc: '+e.tenFile : ''))+'">'+(mau==='moi' ? 'Mới' : 'Cũ')+((e.tong.so||1)>1 ? ' '+e.tong.so : '')+'</button>'; }).join(' '); };
  M.doiChieu = function(nh){ var r = {khop:0, appThieu:0, gbThieu:0, coDS:typeof M10C!=='undefined' && M10C.co()};
    nh.forEach(function(g){ if(g.ngoai) return; g.to.forEach(function(t){ var a = M.cua(t.ma, 'moi').length>0, b = M.gb(t.ma); if(b===null) return; if(a && b) r.khop++; else if(b && !a) r.appThieu++; else if(a && !b) r.gbThieu++; }); });
    return r; };
  /* 3.630 (anh 06/12 "thêm bộ lọc đơn giản Xã, điểm GD, Hội" · "các cột có thể sắp theo A-Z"): lọc + sắp trong phiên (không lưu cài đặt) */
  M.LOC = {xa:'', diem:'', hoi:''}; M.SX = {cot:'', giam:0};
  M.chon = function(ten, k, ds){ return '<label class="mtp-phu">'+ten+' <select data-lenh="p10c.loc" data-su="change" data-a1="'+k+'"><option value="">Tất cả</option>'+
    ds.map(function(v){ return '<option'+(v===M.LOC[k] ? ' selected' : '')+'>'+coChuHTML(v)+'</option>'; }).join('')+'</select></label> '; };
  M.locNhom = function(nh){ var L = M.LOC, cot = M.SX.cot, dau = M.SX.giam ? -1 : 1;
    var khoa = function(t){ if(cot==='moi') return M.cua(t.ma, 'moi').length; if(cot==='cu') return M.cua(t.ma, 'cu').length; if(cot==='gb'){ var b = M.gb(t.ma); return b===null ? -1 : b ? 1 : 0; } return String(t[cot] || ''); };
    return nh.filter(function(g){ return (!L.xa || g.xa===L.xa) && (!L.diem || g.diem===L.diem) && (!(L.xa || L.diem) || !g.ngoai); }).map(function(g){
      var to = g.to.filter(function(t){ return !L.hoi || t.hoi===L.hoi; });
      if(cot) to = to.slice().sort(function(a, b){ var x = khoa(a), y = khoa(b); return dau*(typeof x==='number' ? x-y : x.localeCompare(y, 'vi', {numeric:true})); });
      return {xa:g.xa, diem:g.diem, ngoai:g.ngoai, to:to}; }).filter(function(g){ return g.to.length; }); };
  M.thSx = function(cot, chu, lop){ var dang = M.SX.cot===cot; return '<th'+(lop ? ' class="'+lop+'"' : '')+' data-lenh="p10c.sx" data-a1="'+cot+'" style="cursor:pointer" title="Bấm để sắp A→Z / Z→A">'+chu+(dang ? (M.SX.giam ? ' ▼' : ' ▲') : ' <small class="mtp-phu">⇅</small>')+'</th>'; };
  M.bang = function(){ if(typeof M10C!=='undefined' && M10C.co() && !M10C.ds && !M.bang.dang){ M.bang.dang = 1; M10C.nap().then(function(){ M.bang.dang = 0; MTP.veLai(); }, function(){ M.bang.dang = 0; }); }
    var nh0 = M.nhom(), nh = M.locNhom(nh0), dc = M.doiChieu(nh), tong = 0, moi = 0, cu = 0;
    var dsXa = [], dsDiem = [], dsHoi = []; nh0.forEach(function(g){ if(g.ngoai) return; if(dsXa.indexOf(g.xa)<0) dsXa.push(g.xa); if((!M.LOC.xa || g.xa===M.LOC.xa) && g.diem && dsDiem.indexOf(g.diem)<0) dsDiem.push(g.diem);
      g.to.forEach(function(t){ if(t.hoi && dsHoi.indexOf(t.hoi)<0) dsHoi.push(t.hoi); }); });
    var so = function(a){ return a.sort(function(x, y){ return x.localeCompare(y, 'vi'); }); };
    var loc = '<div class="mtp-thanh">'+M.chon('Xã', 'xa', so(dsXa))+M.chon('Điểm GD', 'diem', so(dsDiem))+M.chon('Hội', 'hoi', so(dsHoi))+
      ((M.LOC.xa || M.LOC.diem || M.LOC.hoi || M.SX.cot) ? GD.nut({chu:'✕ Bỏ lọc / sắp', lenh:'p10c.boLoc'}) : '')+'</div>';
    var body = nh.map(function(g){ return '<tr class="mtp-xa"><td class="mtp-diem" colspan="7">'+coChuHTML(g.xa)+(g.diem ? ' › '+coChuHTML(g.diem) : '')+' <small>('+g.to.length+' tổ)</small></td></tr>'+
      g.to.map(function(t){ var b = M.gb(t.ma), m = M.cua(t.ma, 'moi').length, c = M.cua(t.ma, 'cu').length; tong++; if(m) moi++; if(c) cu++;
        return '<tr data-ma="'+coChuHTML(t.ma)+'"><td class="mtp-diem">'+coChuHTML(t.ten)+'</td><td>'+coChuHTML(t.ma)+'</td><td>'+coChuHTML(t.ap)+'</td><td>'+coChuHTML(t.hoi)+'</td><td>'+M.o(t.ma, 'moi')+'</td><td>'+M.o(t.ma, 'cu')+'</td>'+
          '<td>'+(b===null ? '' : b ? '<span class="nh '+(m ? 'nh-luc' : 'nh-cam')+'" title="'+(m ? 'Giao ban đã scan · app có bản' : 'Giao ban đã scan · app CHƯA có bản')+'">Đã scan</span>' : '<span class="nh '+(m ? 'nh-cam' : 'nh-xam')+'" title="'+(m ? 'App có bản · DS giao ban ghi chưa scan' : 'Cả 2 bên chưa có')+'">Thiếu</span>')+'</td></tr>'; }).join(''); }).join('');
    var dcChu = dc.coDS ? 'Đối chiếu 10C mới với DS giao ban'+(typeof M10C!=='undefined' && M10C.ngay() ? ' (cập nhật '+coChuHTML(M10C.ngay())+')' : '')+': <b>'+dc.khop+'</b> tổ khớp · <b class="'+(dc.appThieu ? 'do' : '')+'">'+dc.appThieu+'</b> app thiếu · <b>'+dc.gbThieu+'</b> giao ban thiếu'
      : 'Chưa nạp DS 10C giao ban — chưa đối chiếu được (nạp file Excel DS kiểm tra 10C ở 📥 Nạp nhiều file)';
    return '<div class="mtp-trang-tit" style="margin-top:12px">📄 Biên bản 10C từng tổ <small>— bản sao lưu ở app · '+moi+'/'+tong+' tổ có 10C mới · '+cu+' tổ có 10C cũ</small></div>'+
      '<div class="mtp-chu" style="margin:0 0 6px">'+dcChu+'</div>'+loc+
      '<div class="mtp-thanh">'+(typeof M10C!=='undefined' && M10C.co() ? GD.chip('Tổ trong DS giao ban', M.ch().xem!=='tat', 'p10c.xem', {a1:'ds'}, 'Chỉ tổ có trong DS kiểm tra 10C của giao ban (địa bàn anh phụ trách)')+GD.chip('Toàn PGD', M.ch().xem==='tat', 'p10c.xem', {a1:'tat'}, 'Mọi tổ trong Mẫu 31 mới nhất') : '')+'<span class="mtp-phu">'+M.dongTM()+'</span></div>'+
      (nh.length ? '<div class="cuon mtp-khung"><table class="mtp-bang p10c-bang"><thead><tr>'+M.thSx('ten', 'Tổ trưởng', 'mtp-diem')+M.thSx('ma', 'Mã tổ')+M.thSx('ap', 'Ấp')+M.thSx('hoi', 'Hội')+M.thSx('moi', '10C mới')+M.thSx('cu', '10C cũ')+M.thSx('gb', 'DS giao ban')+'</tr></thead><tbody>'+body+'</tbody></table></div>'
        : '<div class="rong">Chưa có danh sách tổ (Mẫu 31) — nạp Mẫu 31 ở Nạp &amp; KT.</div>')+
      '<div class="mtp-chu"><span class="nh nh-luc">Mới</span> có bản (bấm xem PDF) · số 2 = bản thứ 2 · DS giao ban: <span class="nh nh-cam">Đã scan</span> giao ban có mà app chưa có. Nạp: 📥 Nạp nhiều file — tên 10C_&lt;Điểm&gt;_&lt;Ấp&gt;_&lt;Hội&gt;_&lt;Mã tổ&gt;-&lt;Tổ trưởng&gt;[_2].pdf (chưa rõ tổ không nạp); lưu Tủ hồ sơ/Ma trận PDF/10C/Mau 10C moi | cu/ (tên điểm đầy đủ). Thư mục 10C gốc bên giao ban giữ nguyên.</div>'; };
  M.tt = function(e){ var t = e.tong || {}; return 'Tổ <b>'+coChuHTML(t.tt || '')+'</b> (mã '+coChuHTML(t.ma || '')+') · '+coChuHTML(t.diem || '')+(t.xa ? ' · '+coChuHTML(t.xa) : '')+' · <b>Mẫu '+(t.mau==='cu' ? 'cũ' : 'mới')+'</b>'+((t.so||1)>1 ? ' · bản '+t.so : ''); };
  /* ---------- 5. Tra cứu KH › cột "10C mới": có bản app thì mở bản app ---------- */
  M.coTo = function(ma){ return M.cua(ma, 'moi').length>0; };
  M.moTo = function(ma){ var ds = M.cua(ma, 'moi'); if(!ds.length) return false; if(ds.length===1){ MTP.moFile(M.L, ds[0].ky); return true; }
    moHop('<div class="hop-tit">10C mới — tổ '+coChuHTML(ma)+' · '+ds.length+' bản (lưu ở app)</div>'+ds.map(function(e){ return '<p>'+GD.nut({chu:'📄 Bản '+(e.tong.so||1)+' · '+coChuHTML(e.tenChuan || e.tong.tenChuan), lenh:'mtp.mo', du:{a1:M.L, a2:e.ky}})+'</p>'; }).join('')+
      '<div class="hang-nut"><button class="nho" data-lenh="hop.dong">Đóng</button></div>'); return true; };
  /* ---------- 6. 3.619 tự đồng bộ từ thư mục 10C giao ban (chỉ đọc) ---------- */
  M.TEN_TM = '01 Mau 10C da scan'; M.LO = 5; M.RANH = 60000; M.luc = Date.now(); M.dang = null; M.tinhTrang = '';
  M.ch = function(){ var c = D.cauHinh.p10c = D.cauHinh.p10c || {}; return c; };
  if(typeof document!=='undefined') ['pointerdown', 'keydown', 'wheel', 'touchstart'].forEach(function(ev){ document.addEventListener(ev, function(){ M.luc = Date.now(); }, {passive:true, capture:true}); });
  M.q = function(q, f){ var ds = [], trang = function(tok){ return goiDrive('https://www.googleapis.com/drive/v3/files?q='+encodeURIComponent(q)+'&pageSize=1000&fields=nextPageToken,files('+(f || 'id,name')+')'+(tok ? '&pageToken='+tok : ''))
      .then(function(r){ ds = ds.concat((r && r.files) || []); return r && r.nextPageToken ? trang(r.nextPageToken) : ds; }); }; return trang(''); };
  M.timTM = function(){ var c = M.ch(); if(c.tm) return Promise.resolve(c.tm);
    return M.q("name='"+M.TEN_TM+"' and mimeType='application/vnd.google-apps.folder' and trashed=false", 'id,name,parents').then(function(ds){
      if(ds.length===1){ c.tm = ds[0].id; luu(); return c.tm; }
      M.tinhTrang = ds.length ? 'nhieu' : 'khong'; M.ungVien = ds; return null; }); };
  M.chonTM = function(id){ M.ch().tm = id; M.tinhTrang = ''; luu(); M.dongBo(true).catch(function(){}); MTP.veLai(); };
  M.dsNguon = function(tm){ return M.q("'"+tm+"' in parents and mimeType='application/vnd.google-apps.folder' and trashed=false").then(function(con){
      var mau = {}; con.forEach(function(x){ if(x.name===M.MAU.moi) mau.moi = x.id; else if(x.name===M.MAU.cu) mau.cu = x.id; });
      var ra = []; return ['moi', 'cu'].reduce(function(p, m){ return p.then(function(){ if(!mau[m]) return;
        return M.q("'"+mau[m]+"' in parents and trashed=false", 'id,name,md5Checksum,size').then(function(ds){ ds.forEach(function(f){ f.mau = m; ra.push(f); }); }); }); }, Promise.resolve()).then(function(){ return ra; }); }); };
  M.can = function(f){ var x = M.tach(f.name); if(!x || /ChuaRoTo/i.test(f.name)) return false; var e = KPDF.bang(M.L, M.ky(x.ma, f.mau, x.so)), t = e && e.tong || {};
    return !e || (t.nguon===f.id ? (f.md5Checksum && t.md5!==f.md5Checksum) : (!!f.md5Checksum && t.md5!==f.md5Checksum && !!t.nguon)); };   /* chưa có · cùng file giao ban đổi nội dung · bản nạp tay (không nguồn) giữ nguyên */
  M.lay1 = function(f){ return slTaiBlob(f.id).then(function(b){ if(!b) throw new Error('không tải được');
      return M.doc(new File([b], f.name, {type:'application/pdf'}), f.mau); }).then(function(kq){ if(kq.loi) throw new Error(kq.loi);
      kq.tong.nguon = f.id; kq.tong.md5 = f.md5Checksum || ''; return KPDF.ghi(kq); }); };
  /* 3.620: file 10C do giao ban tạo — app chỉ thấy khi có quyền CHỈ ĐỌC Drive (drive.readonly, bật ở ⋯ Nạp & KT › 🔄 Bật tự quét hộp đến — js/99h TUQ, 3.574);
     quyền thường (drive.file) chỉ thấy file app tạo → chưa bật thì báo, không tìm (tránh báo nhầm "không thấy thư mục") */
  M.coQuyen = function(){ return typeof TUQ!=='undefined' && TUQ.bat ? TUQ.bat() : true; };
  M.dongBo = function(ngay){ if(M.dang) return M.dang; if(typeof coTheNoiDrive!=='function' || !coTheNoiDrive() || typeof DR==='undefined' || !DR.sanSang) return Promise.resolve(-1);
    if(!M.coQuyen()){ M.tinhTrang = 'quyen'; return Promise.resolve(-2); }
    var n = 0, con = 0; M.conLai = 0;
    return M.dang = KPDF.nap().then(M.timTM).then(function(tm){ if(!tm) return []; return M.dsNguon(tm); }).then(function(ds){ var can = ds.filter(M.can); con = Math.max(0, can.length-M.LO); M.conLai = ngay ? 0 : con;
        var lay = can.slice(0, ngay ? can.length : M.LO), da = 0; if(lay.length && typeof TIEN!=='undefined' && 1) TIEN.bat('p10c', 'Lấy 10C từ giao ban', lay.length);   /* 3.634 tiến độ */
        return lay.reduce(function(p, f){ return p.then(function(){ return M.lay1(f).then(function(){ n++; }, function(er){ console.warn('P10C lấy', f.name, er); }).then(function(){ da++; if(typeof TIEN!=='undefined' && 1) TIEN.toi('p10c', da); }); }); }, Promise.resolve()); })
      .then(function(){ if(typeof TIEN!=='undefined' && 1) TIEN.xong('p10c'); M.dang = null; M.lan = new Date().toISOString(); if(n){ var t = '📄 Đã lấy '+n+' biên bản 10C từ thư mục giao ban vào Ma trận PDF'+(con && !ngay ? ' (còn '+con+', lấy tiếp khi máy rảnh)' : '');
          if(typeof ttTin==='function') ttTin(t); else bao(t, 5); if(MTP.dangTab && MTP.dangTab()) MTP.veLai(); } return n; }, function(er){ M.dang = null; if(typeof TIEN!=='undefined' && 1) TIEN.xong('p10c', er); console.warn('P10C đồng bộ', er); return 0; }); };
  /* 3.621 (TK 1 rà mã 05/12): giãn khi rảnh — tab ẩn thì bỏ; lượt trước không còn file mới / lỗi → chờ 30 phút mới quét lại (trước: cứ 30 s gọi Drive 3–4 lần) */
  M.GIAN = 30*60000; M.sau = 0;
  M.ranh = function(){ if(window.SL_KHONG_TU_KIEM || M.dang || Date.now()-M.luc < M.RANH || (typeof document!=='undefined' && document.hidden) || Date.now()<M.sau) return;
    M.dongBo(false).then(function(n){ if(!(n>0) || !M.conLai) M.sau = Date.now()+M.GIAN; }, function(){ M.sau = Date.now()+M.GIAN; }); };
  if(typeof setInterval!=='undefined') setInterval(M.ranh, 30000);
  M.dongTM = function(){ var c = M.ch();
    if(M.tinhTrang==='quyen' || !M.coQuyen()) return 'Để app tự lấy 10C từ thư mục giao ban cần quyền CHỈ ĐỌC Drive — bật 1 lần ở ⋯ Nạp &amp; KT › 🔄 Bật tự quét hộp đến (file giao ban không do app tạo nên quyền thường không thấy).';
    if(M.tinhTrang==='khong') return 'Chưa tìm thấy thư mục "'+M.TEN_TM+'" trên Drive — chưa tự lấy 10C từ giao ban (nạp tay vẫn được).';
    if(M.tinhTrang==='nhieu') return 'Có '+M.ungVien.length+' thư mục "'+M.TEN_TM+'" — anh chọn 1: '+M.ungVien.map(function(x, i){ return GD.nut({chu:'Thư mục '+(i+1), lenh:'p10c.chonTM', du:{a1:x.id}, tit:'Mã thư mục '+x.id}); }).join(' ');
    return c.tm ? '🔄 Tự lấy từ thư mục giao ban "'+M.TEN_TM+'" (Mau 10C moi / cu) khi máy rảnh'+(M.lan ? ' · lần cuối '+M.lan.slice(11, 16) : '')+' '+GD.nut({chu:'🔄 Lấy ngay', lenh:'p10c.dongBo', tit:'Đọc 2 thư mục giao ban, chép bản sao file mới (không dời / sửa file gốc)'})
      : 'Nối Drive để app tự lấy 10C từ thư mục giao ban.'; };
  if(typeof gdDangKy==='function') gdDangKy('p10c', {mau:function(el){ M.doiMau(el); }, chonTM:function(el){ M.chonTM(gdA(el, 1)); },
    dongBo:function(){ bao('Đang lấy 10C từ thư mục giao ban…', 3); M.dongBo(true).then(function(n){ if(n===0) bao('Không có biên bản 10C mới ở thư mục giao ban.', 4); if(n===-1) baoLoi('Chưa nối Drive.'); if(n===-2) baoLoi('Cần bật quyền chỉ đọc Drive: ⋯ Nạp & KT › 🔄 Bật tự quét hộp đến.'); MTP.veLai(); }); },
    xem:function(el){ M.ch().xem = gdA(el, 1); luu(); MTP.veLai(); },
    loc:function(el){ var k = gdA(el, 1); M.LOC[k] = el.value; if(k==='xa') M.LOC.diem = ''; MTP.veLai(); },   /* 3.630 */
    sx:function(el){ var c = gdA(el, 1); if(M.SX.cot===c) M.SX.giam = M.SX.giam ? 0 : 1; else { M.SX.cot = c; M.SX.giam = 0; } MTP.veLai(); },
    boLoc:function(){ M.LOC = {xa:'', diem:'', hoi:''}; M.SX = {cot:'', giam:0}; MTP.veLai(); }});
  return M;

})();
