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
  M.nhom = function(){ var X = {}, co = {};
    (MTP.dsTo31() || []).forEach(function(t){ if(!t || t.trucTiep || !/^\d{7}$/.test(String(t.ma))) return; co[t.ma] = 1;
      var xa = t.tenXa || 'Chưa rõ xã', d = MTP.tenDiem(t) || '—', k = xa+'|'+d; (X[k] = X[k] || {xa:xa, diem:d, to:[]}).to.push({ma:String(t.ma), ten:t.ten || '', ap:t.tenThon || '', hoi:typeof tdnHoi==='function' ? tdnHoi(t.dv) : ''}); });
    var ngoai = {}; M.ds().forEach(function(e){ var ma = e.tong.ma; if(!co[ma] && !ngoai[ma]) ngoai[ma] = {ma:ma, ten:e.tong.tt || '', ap:e.tong.ap || '', hoi:e.tong.hoi || ''}; });
    var ds = Object.keys(X).sort(function(a, b){ return a.localeCompare(b, 'vi', {numeric:true}); }).map(function(k){ X[k].to.sort(function(a, b){ return a.ma<b.ma ? -1 : 1; }); return X[k]; });
    if(Object.keys(ngoai).length) ds.push({xa:'Tổ không còn trong Mẫu 31', diem:'', to:Object.keys(ngoai).map(function(m){ return ngoai[m]; }), ngoai:1});
    return ds; };
  M.gb = function(ma){ if(typeof M10C==='undefined' || !M10C.co()) return null; var x = M10C.cua(ma); return x ? !!x.co : false; };   /* DS giao ban: true đã scan · false thiếu · null không có DS */
  M.o = function(ma, mau){ var ds = M.cua(ma, mau); if(!ds.length) return '<span class="mtp-phu">—</span>';
    return ds.map(function(e){ return '<button type="button" class="nh nh-luc mtp-ngay'+(MTP.chon===e.loai+'|'+e.ky ? ' dang' : '')+'" data-lenh="mtp.mo" data-a1="'+M.L+'" data-a2="'+coChuHTML(e.ky)+'" title="'+coChuHTML((e.tenChuan || e.tong.tenChuan)+(e.tenFile && e.tenFile!==(e.tenChuan || e.tong.tenChuan) ? ' · tên gốc: '+e.tenFile : ''))+'">'+(mau==='moi' ? 'Mới' : 'Cũ')+((e.tong.so||1)>1 ? ' '+e.tong.so : '')+'</button>'; }).join(' '); };
  M.doiChieu = function(nh){ var r = {khop:0, appThieu:0, gbThieu:0, coDS:typeof M10C!=='undefined' && M10C.co()};
    nh.forEach(function(g){ if(g.ngoai) return; g.to.forEach(function(t){ var a = M.cua(t.ma, 'moi').length>0, b = M.gb(t.ma); if(b===null) return; if(a && b) r.khop++; else if(b && !a) r.appThieu++; else if(a && !b) r.gbThieu++; }); });
    return r; };
  M.bang = function(){ if(typeof M10C!=='undefined' && M10C.co() && !M10C.ds && !M.bang.dang){ M.bang.dang = 1; M10C.nap().then(function(){ M.bang.dang = 0; MTP.veLai(); }, function(){ M.bang.dang = 0; }); }
    var nh = M.nhom(), dc = M.doiChieu(nh), tong = 0, moi = 0, cu = 0;
    var body = nh.map(function(g){ return '<tr class="mtp-xa"><td class="mtp-diem" colspan="7">'+coChuHTML(g.xa)+(g.diem ? ' › '+coChuHTML(g.diem) : '')+' <small>('+g.to.length+' tổ)</small></td></tr>'+
      g.to.map(function(t){ var b = M.gb(t.ma), m = M.cua(t.ma, 'moi').length, c = M.cua(t.ma, 'cu').length; tong++; if(m) moi++; if(c) cu++;
        return '<tr data-ma="'+coChuHTML(t.ma)+'"><td class="mtp-diem">'+coChuHTML(t.ten)+'</td><td>'+coChuHTML(t.ma)+'</td><td>'+coChuHTML(t.ap)+'</td><td>'+coChuHTML(t.hoi)+'</td><td>'+M.o(t.ma, 'moi')+'</td><td>'+M.o(t.ma, 'cu')+'</td>'+
          '<td>'+(b===null ? '' : b ? '<span class="nh '+(m ? 'nh-luc' : 'nh-cam')+'" title="'+(m ? 'Giao ban đã scan · app có bản' : 'Giao ban đã scan · app CHƯA có bản')+'">Đã scan</span>' : '<span class="nh '+(m ? 'nh-cam' : 'nh-xam')+'" title="'+(m ? 'App có bản · DS giao ban ghi chưa scan' : 'Cả 2 bên chưa có')+'">Thiếu</span>')+'</td></tr>'; }).join(''); }).join('');
    var dcChu = dc.coDS ? 'Đối chiếu 10C mới với DS giao ban'+(typeof M10C!=='undefined' && M10C.ngay() ? ' (cập nhật '+coChuHTML(M10C.ngay())+')' : '')+': <b>'+dc.khop+'</b> tổ khớp · <b class="'+(dc.appThieu ? 'do' : '')+'">'+dc.appThieu+'</b> app thiếu · <b>'+dc.gbThieu+'</b> giao ban thiếu'
      : 'Chưa nạp DS 10C giao ban — chưa đối chiếu được (nạp file Excel DS kiểm tra 10C ở 📥 Nạp nhiều file)';
    return '<div class="mtp-trang-tit" style="margin-top:12px">📄 Biên bản 10C từng tổ <small>— bản sao lưu ở app · '+moi+'/'+tong+' tổ có 10C mới · '+cu+' tổ có 10C cũ</small></div>'+
      '<div class="mtp-chu" style="margin:0 0 6px">'+dcChu+'</div>'+
      (nh.length ? '<div class="cuon mtp-khung"><table class="mtp-bang p10c-bang"><thead><tr><th class="mtp-diem">Tổ trưởng</th><th>Mã tổ</th><th>Ấp</th><th>Hội</th><th>10C mới</th><th>10C cũ</th><th>DS giao ban</th></tr></thead><tbody>'+body+'</tbody></table></div>'
        : '<div class="rong">Chưa có danh sách tổ (Mẫu 31) — nạp Mẫu 31 ở Nạp &amp; KT.</div>')+
      '<div class="mtp-chu"><span class="nh nh-luc">Mới</span> có bản (bấm xem PDF) · số 2 = bản thứ 2 · DS giao ban: <span class="nh nh-cam">Đã scan</span> giao ban có mà app chưa có. Nạp: 📥 Nạp nhiều file — tên 10C_&lt;Điểm&gt;_&lt;Ấp&gt;_&lt;Hội&gt;_&lt;Mã tổ&gt;-&lt;Tổ trưởng&gt;[_2].pdf (chưa rõ tổ không nạp); lưu Tủ hồ sơ/Ma trận PDF/10C/Mau 10C moi | cu/ (tên điểm đầy đủ). Thư mục 10C gốc bên giao ban giữ nguyên.</div>'; };
  M.tt = function(e){ var t = e.tong || {}; return 'Tổ <b>'+coChuHTML(t.tt || '')+'</b> (mã '+coChuHTML(t.ma || '')+') · '+coChuHTML(t.diem || '')+(t.xa ? ' · '+coChuHTML(t.xa) : '')+' · <b>Mẫu '+(t.mau==='cu' ? 'cũ' : 'mới')+'</b>'+((t.so||1)>1 ? ' · bản '+t.so : ''); };
  /* ---------- 5. Tra cứu KH › cột "10C mới": có bản app thì mở bản app ---------- */
  M.coTo = function(ma){ return M.cua(ma, 'moi').length>0; };
  M.moTo = function(ma){ var ds = M.cua(ma, 'moi'); if(!ds.length) return false; if(ds.length===1){ MTP.moFile(M.L, ds[0].ky); return true; }
    moHop('<div class="hop-tit">10C mới — tổ '+coChuHTML(ma)+' · '+ds.length+' bản (lưu ở app)</div>'+ds.map(function(e){ return '<p>'+GD.nut({chu:'📄 Bản '+(e.tong.so||1)+' · '+coChuHTML(e.tenChuan || e.tong.tenChuan), lenh:'mtp.mo', du:{a1:M.L, a2:e.ky}})+'</p>'; }).join('')+
      '<div class="hang-nut"><button class="nho" data-lenh="hop.dong">Đóng</button></div>'); return true; };
  if(typeof gdDangKy==='function') gdDangKy('p10c', {mau:function(el){ M.doiMau(el); }});
  return M;
})();
