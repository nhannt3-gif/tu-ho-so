/* Tủ hồ sơ — tab 📥 Nạp & KT (tách khỏi 22f-tra-cuu.js ở 3.346, nguyên văn): tóm tắt kỳ, ma trận file, kiểm tra kỳ, đối chiếu chéo, nạp / đổi ngày / xóa file.
   Là CỬA GHI vào kho số liệu (SLM.bang, slBo) — thuộc lõi dữ liệu như 22-so-lieu; tab đọc số liệu đi qua KHO (js/29). ES5. */
function slBBE(k, ky){   /* 3.202: file bắt buộc của tháng — Danh sách tổ hệ thống tính bản gần nhất (danh sách, không chốt cuối tháng) */
  var e = SLM.bang[slKhoa(k, ky)]; if(e || k!=='dsto' || typeof dsChonKy!=='function') return e || null;
  var kd = dsChonKy(ky), g = kd && SLM.bang[slKhoa('dsto', kd)]; return g ? Object.assign({}, g, {ngay:'', ngayXuat:'', ganNhat:kd}) : null;
}
var SL_BAT_BUOC = ['hstd','dnct','dsto','bx','bc','lx','lh','lc','lt'];   /* 3.145 (Q16): 9 file cần cho ✓ Đạt */   /* 3.90: Ⓐ 7 file chuẩn TW + Ⓑ Mẫu 31, Thông tin tổ trưởng, KHĐ mẫu 14 (anh chốt) */
function slChonThang(d, v){
  var cu = SL_KY || slKyMoi() || ngayISO(nay()).slice(0,7);
  setTimeout(function(){ if(typeof kyChungDs==='function' && kyChungDs().some(function(x){ return x.ky===SL_KY; }) && D.cauHinh.kyChung!==SL_KY){ D.cauHinh.kyChung = SL_KY; KY_PHIEN.chung = SL_KY; [toCH(), skCH(), ktCH(), thCH()].forEach(function(C){ C.ky = SL_KY; }); luu(); kyChungVe(); } }, 0);   /* 3.150: tháng ma trận = kỳ chung (khi tháng có số liệu) */
  SL_KY = v ? v : kyLui(cu, d); if(!/^\d{4}-\d{2}$/.test(SL_KY)) SL_KY = cu;
  KT_KY_KT = SL_KY;   /* 3.156: kiểm tra KTGS theo tháng đang chọn */
  veSoLieu();
}
/* 3.91: hộp chọn tháng bằng chữ Việt (ô tháng của trình duyệt hiện tiếng Anh) — ✓ có file */
function slChonThangHop(nam){
  var cur = SL_KY || slKyMoi() || ngayISO(nay()).slice(0,7); nam = nam || +cur.slice(0,4);
  var h = '<div class="hop-tit">Chọn tháng số liệu</div><div class="sl-nam"><button class="nho" data-lenh="nkt.thangHop" data-a="'+(nam-1)+'" title="Năm trước">‹</button><b>Năm '+nam+'</b><button class="nho" data-lenh="nkt.thangHop" data-a="'+(nam+1)+'" title="Năm sau">›</button></div><div class="sl-luoi-thang">';
  for(var m=1;m<=12;m++){ var k = nam+'-'+hai(m), co = Object.keys(SLM.bang).some(function(x){ return slThang(SLM.bang[x].ky)===k; });
    h += '<button class="'+(k===cur ? 'bat' : (co ? 'co' : ''))+'" data-lenh="nkt.chonThang" data-dong="1" data-a="'+k+'">Tháng '+m+(co ? ' ✓' : '')+'</button>'; }
  moHop(h+'</div><div class="hang-nut"><button class="nho chinh" data-lenh="hop.dong">Đóng</button></div>');
}
/* 3.599 A10a (anh 03/12 "Nạp và KT gọn lại… cơ bản không nên bỏ dòng nào chỉ thu gọn"): mở / gập nhóm chỉ nhớ TRONG PHIÊN — mở app lại luôn gọn (Ⓑ mở, Ⓐ Ⓓ Ⓚ gập thành 1 dòng tóm tắt).
   Trước: nhớ mãi trong cấu hình (D.cauHinh.slMo — nay bỏ qua) nên nhóm anh mở 1 lần cứ mở mãi. */
var SL_MO = {};
function slMoNhom(n){ SL_MO[n] = !slNhomMo(n); veSoLieu(); }
function slNhomMo(n){ return SL_MO[n]!==undefined ? !!SL_MO[n] : n==='B'; }   /* Ⓚ KTGS mặc định gập */   /* mặc định: Ⓑ sổ ra, nhóm khác thu gọn */
/* chip tóm tắt của 1 nhóm trong 1 tháng (dòng nhóm thu gọn) */
function slChipNhom(N, dsL, k){
  var coThang = Object.keys(SLM.bang).some(function(x){ return slThang(SLM.bang[x].ky)===k; });
  if(N==='C'){ var nd = 0; dsL.forEach(function(L){ nd += slCacNgay(L.k, k).length; }); return nd ? '<span class="sl-chipn du">'+nd+' ngày</span>' : '<span class="sl-chipn">—</span>'; }
  var bb = dsL.filter(function(L){ return N==='A' || N==='B' ? SL_BAT_BUOC.indexOf(L.k)>=0 : true; }), co = bb.filter(function(L){ return slBBE(L.k, k) || (L.ngay && slCacNgay(L.k, k).length); }), n = bb.length;   /* 3.91: loại phụ theo ngày (phân kỳ) */
  if(!co.length && !coThang) return '<span class="sl-chipn">—</span>';
  if(N==='A' || N==='B'){ var thieu = bb.filter(function(L){ return !SLM.bang[slKhoa(L.k, k)]; }).map(function(L){ return L.ten.split(' · ')[0]; });
    return '<span class="sl-chipn '+(thieu.length ? 'thieu' : 'du')+'" title="'+coChuHTML(thieu.length ? 'thiếu: '+thieu.join(', ') : 'đủ')+'">'+co.length+'/'+n+(thieu.length ? '' : ' ✓')+'</span>'; }
  return co.length ? '<span class="sl-chipn co">'+co.length+'/'+n+'</span>' : '<span class="sl-chipn">—</span>';
}
function veSoLieu(){
  var e = document.getElementById('tr7'); if(!e) return;
  if(D.cauHinh.slTab==='gdx') return veGDX();   /* 3.172: 🏢 Giao dịch xã — in nhanh, không cần số liệu (js/26-giao-dich-xa.js) */
  if(!SL_SAN){ e.innerHTML = '<div class="rong">Đang mở số liệu…</div>'; slNap().then(veSoLieu); return; }
  if(!slNapSan.da){ slNapSan.da = 1; setTimeout(slNapSan, 2500); }   /* 3.125: lần đầu vào tab Số liệu → nạp ngầm các tháng */
  slChuyenTruoc();   /* 3.153: bản trước lần thay (3.145) → Thùng rác */
  if(D.cauHinh.slTab==='tra'){ e.innerHTML = slTabConHTML()+slTraHTML(); slTraTim(); tcNap(); return; }   /* 3.89: nạp cây phạm vi + chỉ mục vợ/chồng, HSSV */
  if(D.cauHinh.slTab==='to') return veToTK();   /* 3.88 */
  if(D.cauHinh.slTab==='sk') return veSaoKe();   /* 3.89 */
  if(D.cauHinh.slTab==='th') return veTongHop();   /* 3.90 */
  if(D.cauHinh.slTab==='kt') return veKTGS();   /* 3.93 */
  if(D.cauHinh.slTab==='hst' || D.cauHinh.slTab==='hsv') return veHoSo();   /* 3.170: 📝 Hồ sơ Tổ · 📄 Hồ sơ vay (js/25-ho-so.js) */
  if(D.cauHinh.slTab==='pb' && typeof pbVe==='function') return pbVe();
  if(D.cauHinh.slTab==='mtp' && typeof MTP!=='undefined') return MTP.veTab(e);   /* 3.605: 🗂 Ma trận PDF — tab của Tủ tài liệu (js/99i) */   /* 3.288 P2: 🎯 Phân bổ KH (js/48-phan-bo-gd.js) */
  var ky = slDsKy(), kyXem = SL_KY || slKyMoi() || ngayISO(nay()).slice(0,7), soBang = Object.keys(SLM.bang).length;
  SL_KY = kyXem;
  /* 3.156 (anh chốt): 1 hàng công cụ (1 nút Nạp file cho mọi file kể cả BC0437 / 0438, chuyển tháng 1 chỗ, 🔍 Kiểm tra lại, kiểu ma trận) · 1 dòng trạng thái ·
     ma trận kẻ ô rõ, cột tháng chọn sáng, mặc định tháng chọn + tháng trước + Theo ngày, ⇔ Tổng quan 12 tháng, ▾ thu gọn 1 dòng; ô ✓ khớp / ⚠ chênh sau kiểm tra (tự kiểm ngầm) ·
     kết quả kiểm tra (cả KTGS) 1 dòng bấm mở */
  KT_KY_KT = kyXem;
  var h = slNapThanhHTML(kyXem), mt = slMtKieu(), cots = slCotNap(kyXem, mt);   /* 3.163: bỏ dòng trạng thái vàng — trạng thái ở dấu dải lịch + rê chuột */
  SL_KT_O = {}; cots.forEach(function(c){ if(c.chot) SL_KT_O[c.ky] = slKTO(c.ky); });
  if(mt==='thu') h += slMtThuHTML(kyXem);
  else {
    var lop = function(c){ return (c.chot ? 'sl-cot-chot' : 'sl-cot-ngay')+(c.ky===kyXem || (!c.chot && slThang(c.ky)===kyXem && mt!=='tq') ? ' sl-cot' : ''); };
    var oCot = function(c, html){ return html.replace('<td class="', '<td class="'+lop(c)+' '); };
    h += '<div class="bdc-cuon sl-mt-cuon'+(mt==='tq' ? ' tq' : '')+'"><table class="bdc-bang sl-bang sl-luoi"><thead><tr><th class="bdc-goc">Loại file</th>'+
      cots.map(function(c){
        if(!c.chot) return '<th class="'+lop(c)+'" title="Số liệu ngày '+ngayVNsl(c.ky)+'">'+ngayVNsl(c.ky)+(slDsXoaNgay('', c.ky).length ? ' <button class="sl-xoa-cot" data-lenh="nkt.xoaCot" data-a="'+c.ky+'" title="Xóa bản thừa của ngày '+ngayVNsl(c.ky)+' (đã có bản mới hơn — vào 🗑 Thùng rác, khôi phục được)">🗑</button>' : '')+'</th>';   /* 3.555 anh 16/11 "cho dễ nhìn" */
        var g = slDanhGia(c.ky);
        return '<th class="'+lop(c)+(c.ky===kyXem ? ' sl-chon' : '')+(g.dat ? ' dat' : '')+'" data-lenh="nkt.chonThang" data-a="'+c.ky+'" title="Chốt tháng '+kyVN(c.ky)+' — bấm để chọn tháng'+coChuHTML(slDuThieu(g))+(typeof MTT!=='undefined' ? coChuHTML(MTT.titCot(c.ky)) : '')+'"><b>'+ngayVNsl(tdnCuoiKy(c.ky))+
          '</b><small>T'+(+c.ky.slice(5))+(c.ky.slice(0, 4)!==String(nay().getFullYear()) ? '/'+c.ky.slice(2, 4) : '')+' · chốt'+(g.thieu.length ? ' · <b class="sl-thieu">thiếu '+g.thieu.length+'</b>' : SLM.kt[c.ky] ? (slKTCu(c.ky) ? ' ⟳' : (g.dat ? ' · đủ ✓' : '')) : '')+(typeof MTT!=='undefined' ? MTT.dauCot(c.ky) : '')+'</small></th>'; }).join('')   /* 3.612: 🔒 / ⟳ ma trận chốt tháng */+'</tr></thead><tbody>';
    SL_NHOM.forEach(function(N){   /* 3.91: mỗi nhóm 1 dòng đầu bấm sổ / gọn; thu gọn thì ô là chip tóm tắt; loại đã bỏ chỉ hiện khi còn dữ liệu */
      var dsL = SL_LOAI.filter(function(L){ return L.nhom===N.k && !L.an && (!L.bo || slCoDL(L.k)); }), mo = slNhomMo(N.k);   /* 3.202: ma trận chỉ còn 1 dòng về tổ (Danh sách tổ) */ if(!dsL.length) return;
      h += '<tr class="sl-nh-dong'+(mo ? ' mo' : '')+'" data-lenh="nkt.moNhom" data-a="'+N.k+'" title="Bấm để '+(mo ? 'thu gọn' : 'sổ ra')+'"><td class="bdc-ten"><span class="sl-nh '+N.k+'">'+(N.k==='X' ? '×' : N.k)+'</span>'+coChuHTML(N.ten.split(' · ')[0].replace(/^[ⒶⒷⒸⒹⓀ] /, ''))+'</td>'+
        cots.map(function(c){ return oCot(c, '<td class="sl-nh-o">'+(mo ? '' : c.chot ? slChipNhom(N.k, dsL, c.ky) : slChipNgayO(dsL, c.ky))+'</td>'); }).join('')+'</tr>';
      if(mo) dsL.forEach(function(L){ var ten = slTenNgan(L);
        h += '<tr><td class="bdc-ten sl-con-ten'+(ten.length>22 ? ' dai' : '')+'" title="'+coChuHTML(L.ten+' — '+N.ten)+'">'+coChuHTML(ten)+'</td>'+cots.map(function(c){ return oCot(c, c.chot ? slOMT(L, c.ky) : slONgayO(L, c.ky)); }).join('')+'</tr>'; });
    });
    h += '</tbody></table></div>';
  }
  var kt = slCoFileChinh(kyXem) ? SLM.kt[kyXem] : null, kg = SLM.ktg && SLM.ktg[kyXem], coKT = !!(SLM.bang[slKhoa('k37', kyXem)] || SLM.bang[slKhoa('k38', kyXem)]);
  var tom = !slCoFileChinh(kyXem) ? 'chưa có file để kiểm' : !kt ? 'đang chờ kiểm…' : slKTCu(kyXem) ? '⟳ đang kiểm lại…' :
    (slDanhGia(kyXem).dat ? '✅ Đạt' : 'chưa Đạt')+(kt.dem.lech ? ' · ⚠ '+kt.dem.lech+' chênh lệch' : ' · khớp hết');   /* 3.601: tóm tắt ngắn */
  if(coKT) tom += ' · KTGS: '+(!kg ? 'đang chờ kiểm…' : ktKTCu(kyXem) ? '⟳ đang kiểm lại…' : (kg.dem.k ? kg.dem.k+' mục lệch' : '✓ khớp'));
  h += '<details class="sl-kq" id="sl-kq"'+(SL_KQ_MO ? ' open' : '')+' ontoggle="SL_KQ_MO=this.open"><summary>🔍 Kết quả kiểm tra '+kyVN(kyXem)+': <small>'+tom+'</small></summary><div id="sl-kt">'+slKTHTML(kyXem)+'</div>'+
    (coKT ? '<div class="nhan-nhom">Ⓚ KTGS · BC0437 / BC0438</div><div class="kt-kt">'+ktKTHTML(kyXem)+'</div>' : '')+'</details>';
  if(typeof tkKhoiHTML==='function') h += tkKhoiHTML();   /* 3.201: bỏ 📚 danh mục tổ — nguồn TK 104 / 105 + nút TK cần đóng */
  if(!soBang) h += '<div class="rong">Chưa có số liệu. Bấm <b>📥 Nạp file</b> (chọn nhiều file Excel cùng lúc, kể cả BC0437 / BC0438) hoặc bấm ô trống trên ma trận · xem <b>📋 File cần xuất</b>.</div>';
  e.innerHTML = h;
  slHenKiem(kyXem); slBaoThieu(kyXem);   /* 3.613 */
  var cuon = e.querySelector('.bdc-cuon'); if(cuon) cuon.scrollLeft = cuon.scrollWidth;   /* điện thoại: thấy ngay kỳ mới nhất */
}

/* ---------- 3.150: tab Nạp & KT gọn ---------- */
function slNapThanhHTML(kyXem){   /* 3.156: ‹ T7 · T8/2026 ▾ · T9 › · 📥 Nạp file · 🔍 Kiểm tra lại · 📋 File cần xuất · [▾ Thu gọn][2 tháng][⇔ Tổng quan] · ☁ · ⋯ · ❓ */
  var cho = Object.keys(SLM.bang).filter(function(k){ return SLM.bang[k].choDay; }).length, tr = kyLui(kyXem, -1), sau = kyLui(kyXem, 1), mt = slMtKieu();
  var ngan = function(k){ return 'T'+(+k.slice(5, 7)); };
  return '<div class="sl-con-nap sl-thanh-nap">'+
    slDaiLich(kyXem)+
    '<button class="nho chinh" data-lenh="nkt.napBo" title="Chọn nhiều file Excel một lần (Mẫu 31, Danh sách tổ, file TW, KHĐ… và BC0437 / BC0438 của KTGS; 1 hay nhiều tháng) — app tự nhận loại và kỳ, xem trước rồi mới ghi nhận">📥 Nạp file</button>'+
    (typeof KQPDF!=='undefined' ? '<button class="nho" data-lenh="kqpdf.hopDen" title="Lấy file từ hộp đến trên Drive (chỉ chép, file gốc giữ nguyên)">☁ Hộp đến</button>' : '')+   /* 3.602 A10d: cạnh 📥 Nạp file */
    (slCoFileChinh(kyXem) ? '<button class="nho sl-kt-nut" data-lenh="nkt.kiem" data-a="'+kyXem+'" title="App tự kiểm sau mỗi lần nạp / xóa / thay file — bấm để kiểm lại cho chắc">🔍 Kiểm tra lại</button>' : '')+
    (mt==='tq' ? '<button class="nho sl-mt-dang" data-lenh="nkt.tongQuan" title="Đang xem Tổng quan — bấm để về kiểu xem theo ngày">⇔ Tổng quan ✕</button>' : mt==='thu' ? '<button class="nho sl-mt-dang" data-lenh="nkt.thuGon" title="Đang thu gọn — bấm để mở lại ma trận">▴ Bung ra</button>' : '')+   /* 3.602: Tổng quan / Thu gọn / File cần xuất vào ⋯; đang bật thì hiện 1 nút để về */
    '<span class="sl-gian"></span>'+(cho ? '<span class="sl-db" title="Ô số liệu chưa lên Drive">☁ '+cho+' chờ</span>' : '')+
    '<button class="nho" data-lenh="nkt.napThem" data-a="'+kyXem+'" title="Kiểu xem (Tổng quan · Thu gọn) · File cần xuất · Tải / xuất · Dọn · Nâng cao">⋯</button>'+
    '<button class="nho" data-lenh="nkt.napHoi" title="Giải thích tab Nạp & KT">❓</button></div>';
}
/* ma trận thu gọn: 1 dòng tóm tắt tháng đang chọn — bấm để mở */
function slMtThuHTML(k){
  var dsN = SL_NHOM.filter(function(N){ return N.k!=='X'; }).map(function(N){ var dsL = SL_LOAI.filter(function(L){ return L.nhom===N.k && !L.bo && !L.an; }); return dsL.length ? '<span class="sl-nh '+N.k+'">'+N.k+'</span>'+slChipNhom(N.k, dsL, k) : ''; }).filter(Boolean);
  return '<div class="sl-mt-thu" data-lenh="nkt.thuGon" title="Bấm để mở ma trận"><b>'+kyVN(k)+'</b> '+dsN.join(' ')+' <span class="sl-phu">▸ mở ma trận</span></div>';
}
/* 3.156: dấu trên ô sau kiểm tra — mỗi mục kiểm tra gắn với file có tên trong mục; mọi mục liên quan khớp → ✓, có chênh → ⚠ */
var SL_KT_O = {};
var SL_KT_KHOP = {hstd:['mau 31'], dnct:['du no chi tiet'], dsto:['dsto', 'danh sach to'], bx:['01 1'], bc:['01 2'], lx:['xapuong'], lh:['donviut'], lc:['chtrinh'], lt:['len 31 to truong'],
  tt:['thong tin to truong'], khd:['khd', 'khong hoat dong', 'mau 14'], nqh:['qua han'], nk:['khoanh'], tdn:['tong du no'], pk:['phan ky']};
function slKTO(ky){
  var k = SLM.kt[ky], r = {}; if(!k || slKTCu(ky)) return r;
  (k.kq||[]).forEach(function(x){ if(x.nhom===1 || x.nhom===2 || x.kq==='bo' || x.kq==='canh') return; var t = ' '+slChuan(x.ten+' '+(x.chu||''))+' ';
    Object.keys(SL_KT_KHOP).forEach(function(l){ if(!SL_KT_KHOP[l].some(function(w){ return t.indexOf(' '+w+' ')>=0; })) return;
      var o = r[l] = r[l] || {ok:0, lech:[]}; if(x.kq==='lech') o.lech.push(x.ten+(x.chu ? ': '+x.chu : '')); else o.ok++; }); });
  var g = SLM.ktg && SLM.ktg[ky];
  if(g && !ktKTCu(ky)) ['k37', 'k38'].forEach(function(l){ var o = r[l] = {ok:0, lech:[]}; (g.muc||[]).forEach(function(m){ if(m.tt==='k') o.lech.push(m.ten+(m.ghi ? ': '+m.ghi : '')); else if(m.tt==='c') o.ok++; }); });
  return r;
}
function slDauO(l, ky){
  var o = (SL_KT_O[ky]||{})[l]; if(!o || (!o.ok && !o.lech.length)) return '';
  return o.lech.length ? '<i class="sl-dau lech" data-lenh="nkt.ktToi" data-a="'+l+'" title="'+coChuHTML('⚠ Chênh lệch (chỉ ghi nhận):\n'+o.lech.slice(0, 6).join('\n')+'\n— bấm để xem ở Kết quả kiểm tra')+'">⚠</i>' : '<i class="sl-dau ok" title="✓ Khớp với các file khác ('+o.ok+' mục)">✓</i>';   /* 3.165: bấm ⚠ → nhảy tới dòng file */
}
/* 3.156 (anh chốt): tự kiểm ngầm — tháng vừa đổi số liệu (nạp / xóa / thay / khôi phục / kéo từ Drive) + tháng đang xem chưa kiểm hoặc đã đổi */
var SL_KT_CHO = {}, SL_KT_HEN = null, SL_KT_DANG = false;
function slHenKiem(ky){
  if(ky) SL_KT_CHO[slThang(ky)] = 1;
  clearTimeout(SL_KT_HEN); SL_KT_HEN = setTimeout(slTuKiem, 1500);
}
function slTuKiem(){
  if(SL_KT_DANG || window.SL_KHONG_TU_KIEM) return;
  var ds = Object.keys(SL_KT_CHO).sort(); SL_KT_CHO = {};
  var can = ds.filter(function(k){ return (slCoFileChinh(k) && (!SLM.kt[k] || slKTCu(k))) || ((SLM.bang[slKhoa('k37', k)] || SLM.bang[slKhoa('k38', k)]) && (!(SLM.ktg && SLM.ktg[k]) || ktKTCu(k))); });
  if(!can.length) return;
  SL_KT_DANG = true;
  can.reduce(function(p, k){ return p.then(function(){
    if(slCoFileChinh(k) && (!SLM.kt[k] || slKTCu(k))) return slKiemTra(k, true);
    return ktKiemTra(k, true); }); }, Promise.resolve())
    .catch(function(){}).then(function(){ SL_KT_DANG = false; if(Object.keys(SL_KT_CHO).length) slHenKiem(); });
}
/* 3.601 A10c (anh 04/12 "các phần hiển thị kiểm tra nên gọn hoặc ẩn bớt đi, vì lúc này các chức năng đã chạy ổn"): khối Kết quả kiểm tra mặc định GẬP, mở chỉ nhớ trong phiên;
   mặc định chỉ hiện mục ⚠ chênh lệch (chip ⓘ Lưu ý / Tất cả vẫn còn); bảng đối chiếu chéo gập; tóm tắt 1 dòng ngắn. App vẫn tự kiểm như cũ. */
var SL_KQ_MO = false;
function slKqMo(){ var d = document.getElementById('sl-kq'); if(d){ d.open = true; d.scrollIntoView({behavior:'smooth', block:'start'}); } }
function slNapThem(ky){   /* ⋯ việc phụ của tab Nạp & KT — 3.602 A10d (anh 04/12 "gọn", không bỏ nút): 4 phần Xem · Tải & xuất · Dọn · Nâng cao */
  var coFile = Object.keys(SLM.bang).some(function(k){ return slThang(SLM.bang[k].ky)===ky; }), soBang = Object.keys(SLM.bang).length, mt = slMtKieu();
  var phan = function(ten, nut){ nut = nut.filter(Boolean).join(''); return nut ? '<div class="sl-them-phan"><div class="sl-them-tit">'+ten+'</div><div class="sl-them-nut">'+nut+'</div></div>' : ''; };
  moHop('<div class="hop-tit">⋯ Nạp &amp; KT · '+kyVN(ky)+'</div><div class="sl-them-ds">'+
    phan('Kiểu xem', ['<button class="nho'+(mt==='tq' ? ' chinh' : '')+'" data-lenh="nkt.tongQuan" data-dong="1" title="Chỉ cột chốt tháng của mọi tháng có số liệu">⇔ Tổng quan'+(mt==='tq' ? ' (đang xem — bấm để về)' : '')+'</button>',
      '<button class="nho'+(mt==='thu' ? ' chinh' : '')+'" data-lenh="nkt.thuGon" data-dong="1" title="Thu ma trận còn 1 dòng tóm tắt">'+(mt==='thu' ? '▴ Bung ra' : '▾ Thu gọn')+'</button>']).replace('class="sl-them-nut"', 'class="sl-them-nut ngang"')+
    phan('Tải &amp; xuất', ['<button class="nho" data-lenh="nkt.fileXuat" data-dong="1" data-a="'+ky+'" title="Danh sách file cần xuất hằng tháng, mẫu cần chọn khi xuất, ✓ file tháng đang xem đã có">📋 File cần xuất</button>',
      typeof KQPDF!=='undefined' ? KQPDF.nut() : '',
      coFile ? '<button class="nho" data-lenh="nkt.taiGocThang" data-dong="1" data-a="'+ky+'">⬇ Tải file gốc cả tháng</button>' : '',
      coFile ? slDCNut(ky) : '',
      typeof MTT!=='undefined' ? MTT.nut(ky) : '',   /* 3.614 b2 */
      soBang ? '<button class="nho" data-lenh="nkt.tomTat" data-dong="1" data-a="'+ky+'">📄 Tóm tắt chi tiết các file '+kyVN(ky)+'</button>' : ''])+
    phan('Dọn', [slDsNgay().length>1 || slDsSkCu().length ? '<button class="nho" data-lenh="nkt.xoaNgayCu" data-dong="1">🗑 Xóa bản theo ngày cũ (giữ ngày mới nhất)</button>' : '',
      coFile ? '<button class="nho" data-lenh="nkt.xoaThang" data-dong="1" data-a="'+ky+'">🗑 Xóa cả bộ tháng '+kyVN(ky)+'</button>' : '',
      '<button class="nho" data-lenh="nkt.timRac" data-dong="1">🧹 Tìm file rác của Số liệu</button>',
      soBang ? slTenNut() : ''])+
    phan('Nâng cao', ['<button class="nho" data-lenh="nkt.napLai" data-dong="1">🧹 Làm sạch &amp; nạp lại (dựng lại từ file đã lưu)</button>',
      laDT() ? '' : '<label class="sl-giu">⚡ Giữ sẵn <select data-lenh="nkt.giu" data-su="change"><option value="nhanh"'+(!D.cauHinh.slGiu || D.cauHinh.slGiu==='nhanh' ? ' selected' : '')+'>2 tháng (mở app nhanh)</option><option value="12"'+(D.cauHinh.slGiu==='12' ? ' selected' : '')+'>12 tháng</option><option value="all"'+(D.cauHinh.slGiu==='all' ? ' selected' : '')+'>tất cả</option></select> <small id="sl-giu-ds">'+coChuHTML(slGiuChu())+'</small></label>',
      soBang ? '<button class="nho xau" data-lenh="nkt.lamMoi" data-dong="1">♻ Làm mới toàn bộ số liệu</button>' : ''])+
    '</div><div class="hang-nut"><button class="nho" data-lenh="hop.dong">Đóng (Esc)</button></div>');
}
function slTomTatXem(ky){ batChay(true, 'Đang mở tóm tắt '+kyVN(ky)+'…'); slBo(ky).then(function(B){ tatChay(); moHop('<div class="hop-tit">📄 Tóm tắt các file '+kyVN(ky)+'</div><div class="sl-ky">'+slKyHTML(B)+
  '</div><div class="hang-nut"><button class="nho" data-lenh="hop.dong">Đóng (Esc)</button></div>', true); }).catch(function(er){ tatChay(); baoLoi('Chưa mở được: '+(er && er.message || er)); }); }
function slNapHoi(){
  moHop('<div class="hop-tit">❓ Nạp &amp; Kiểm tra dữ liệu</div><div class="hd-chu">'+
    '<p>Nơi duy nhất nạp file Excel hệ thống (Mẫu 31, Dư nợ chi tiết, Danh sách tổ, file TW, KHĐ, quá hạn, khoanh… và BC0437 / BC0438 của KTGS) — các tab khác chỉ đọc. Excel chỉ đọc 1 lần lúc nạp.</p>'+
    '<p><b>Ma trận:</b> mỗi ô = số chính + mũi tên so tháng trước (dư nợ tăng ▲ xanh; quá hạn / khoanh / KHĐ tăng ▲ đỏ; tổ chỉ số tổ). Bấm ô trống: nạp đúng ô; ô có file: hỏi thay (file cũ vào 🗑 Thùng rác, khôi phục được). Ⓑ bắt buộc · Ⓐ chuẩn TW · Ⓓ phụ. Cột 📅 Theo ngày: bản số liệu giữa tháng.</p>'+
    '<p><b>Kiểm tra kỳ:</b> ✓ Đạt khi đủ '+SL_BAT_BUOC.length+' file (Ⓑ 3 + Ⓐ 6), đúng kỳ, đúng cấu trúc. Chênh lệch giữa các file chỉ ghi nhận để biết — không ảnh hưởng Đạt, không sửa số. Rê chuột lên dòng trạng thái: báo cáo nào dùng được, thiếu file gì.</p>'+
    '<p><b>3.156:</b> app <b>tự kiểm tra ngầm</b> sau mỗi lần nạp / xóa / thay / khôi phục file (cả BC0437 / BC0438); muốn chắc thì bấm <b>🔍 Kiểm tra lại</b>. Ô có dấu <b style="color:#1b7f3b">✓</b> = khớp với các file khác, <b style="color:var(--vang)">⚠</b> = có chênh lệch (rê chuột xem). Kết quả chi tiết: dòng 🔍 dưới ma trận, bấm mở.</p>'+
    '<p><b>Kiểu ma trận:</b> ▾ Thu gọn (1 dòng) · 2 tháng (tháng chọn + tháng trước + Theo ngày) · ⇔ Tổng quan (12 tháng). Chuyển tháng: ‹ T7 · T8/2026 ▾ · T9 › trên hàng nút hoặc bấm tên cột tháng — cột đang chọn sáng lên. Ⓚ KTGS: BC0437 / BC0438, nạp chung nút 📥 Nạp file.</p>'+
    '<p>Báo cáo ở tab <b>Số liệu</b>: Tổng hợp, Sao kê, Tổ TK&amp;VV, KTGS Hội, Tra cứu KH.</p></div>'+
    '<div class="hang-nut"><button class="nho" data-lenh="hop.dong">Đóng (Esc)</button></div>');
}
/* 3.136 (anh chốt): cột 📅 Theo ngày — mọi bản theo ngày (loại tùy kỳ), xóa ngày cũ cho nhẹ máy */
function slDsNgay(loai){ return Object.keys(SLM.bang).map(function(k){ return SLM.bang[k]; }).filter(function(e){ var L = slLoai(e.loai); return L && L.tuy && !L.ngay && !slPhu(L) && String(e.ky).length>7 && (!loai || e.loai===loai); })   /* 3.594: bỏ loại phụ (DS 10C kỳ 21/11 bị coi là bản theo ngày cũ → xóa) */
  .sort(function(a, b){ return a.ky<b.ky ? -1 : a.ky>b.ky ? 1 : 0; }); }
function slNgayMoi(){ var ds = slDsNgay(); return ds.length ? ds[ds.length-1].ky : ''; }
/* 3.554 (anh 16/11 "xóa dữ liệu cũ không phải cuối tháng và có sao kê mới"): sao kê lưu theo ngày (TK 104, TK 105, phân kỳ) — bản KHÔNG phải cuối tháng mà đã có bản mới hơn cùng loại
   → thừa (app luôn dùng bản mới nhất) → vào danh sách "Xóa bản theo ngày cũ". Bản cuối tháng giữ nguyên. Trước đây nút này bỏ qua loại theo ngày → cột ngày cũ (vd 25/10) còn mãi "2 file". */
function slDsSkCu(){
  var ds = Object.keys(SLM.bang).map(function(k){ return SLM.bang[k]; }).filter(function(e){ var L = slLoai(e.loai); return L && L.ngay && !L.bo && !slPhu(L) && String(e.ky).length>7; });   /* 3.594: KQGD (ngay) các tháng trước không phải sao kê cũ */
  return ds.filter(function(e){ return e.ky!==tdnCuoiKy(slThang(e.ky)) && ds.some(function(x){ return x.loai===e.loai && x.ky>e.ky; }); })
    .sort(function(a, b){ return a.ky<b.ky ? -1 : a.ky>b.ky ? 1 : 0; });
}
function slDsXoaNgay(giu, chiNgay){   /* 3.555: bản thừa theo ngày (chiNgay: chỉ 1 cột ngày — nút 🗑 trên tiêu đề cột) */
  var moi = giu || slNgayMoi(); return slDsNgay().filter(function(e){ return e.ky!==moi ; }).concat(slDsSkCu()).filter(function(e){ return !chiNgay || e.ky===chiNgay; });
}
function slXoaNgayCu(giu, chiNgay){
  var moi = giu || slNgayMoi(), ds = slDsXoaNgay(giu, chiNgay);   /* 3.554: + sao kê theo ngày cũ đã có bản mới */
  if(!ds.length) return bao('Không còn bản theo ngày cũ.', 3);
  hoi('Xóa '+ds.length+' bản theo ngày cũ'+(moi ? ', giữ ngày '+ngayVNsl(moi) : '')+'?', ds.map(function(e){ return slLoai(e.loai).ten.split(' · ')[0]+' '+ngayVNsl(e.ky); }).join(' · ')+'. Bản cuối tháng không bị đụng. Các bản xóa vào 🗑 Thùng rác (ngăn Số liệu) — khôi phục được trong 30 ngày.', 'Xóa', function(){
    batChay(true, 'Đang xóa '+ds.length+' bản theo ngày cũ…'); var ids = [];
    slXoaVaoRac(ds.map(function(e){ return slKhoa(e.loai, e.ky); }), 'Xóa bản theo ngày cũ').then(function(r){ ids = r; return slDungDanhBa(); }).then(slLuuMeta).then(function(){
      tatChay(); if(coTheNoiDrive() && DR.sanSang) ids.forEach(function(id){ xoaFileDrive(id).catch(function(){}); });
      bao('Đã xóa '+ds.length+' bản theo ngày cũ'+(moi ? ' — còn ngày '+ngayVNsl(moi) : '')+'.', 4); if(nganHienTai===7) veSoLieu();
    }).catch(function(er){ tatChay(); baoLoi('Xóa lỗi: '+(er && er.message || er)); });
  });
}
function slSauNap(ds){   /* sau khi ghi nhận: nạp ngày mới mà còn ngày cũ → hỏi xóa; dựng sẵn bộ số liệu mới nhất */
  var moiNgay = ds.filter(function(kq){ return String(kq.ky).length>7 && slTuy(kq.loai) && !slLoai(kq.loai).ngay; }).map(function(kq){ return kq.ky; }).sort().pop();
  if(moiNgay && moiNgay===slNgayMoi() && slDsNgay().some(function(e){ return e.ky<moiNgay; })) setTimeout(function(){ slXoaNgayCu(moiNgay); }, 300);
  else if(!moiNgay && ds.some(function(kq){ return slLaNgay(kq.loai); }) && slDsSkCu().length) setTimeout(function(){ slXoaNgayCu(); }, 300);   /* 3.554: nạp sao kê ngày mới → hỏi xóa sao kê cũ (không phải cuối tháng) */
  setTimeout(function(){ slNapSan(true); }, 600);
}
/* 3.163: ô / chip của cột ngày */
function slONgayO(L, d){
  var x = SLM.bang[slKhoa(L.k, d)];
  if(!x) return L.bo ? '<td class="bdc-o sl-o"></td>' : '<td class="bdc-o sl-o sl-o-nt" data-lenh="nkt.napMot" data-a="'+L.k+'" data-b="'+d+'" title="Nạp '+coChuHTML(L.ten)+' ngày '+ngayVNsl(d)+'">+</td>';
  if(L.ngay) return '<td class="bdc-o sl-o du" data-lenh="nkt.moO" data-a="'+L.k+'" data-b="'+d+'" title="'+coChuHTML(L.ten+' · ngày '+ngayVNsl(d)+' · '+slTenGoc(x))+'">✓</td>';
  return slOMT(L, d);
}
function slChipNgayO(dsL, d){ var co = dsL.filter(function(L){ return SLM.bang[slKhoa(L.k, d)]; }).length; return co ? '<span class="sl-chipn du">'+co+' file</span>' : '<span class="sl-chipn">—</span>'; }
/* 3.90: 1 ô của ma trận nhiều tháng */
function slOMT(L, k){
  if(L.ngay){   /* 3.87: loại theo ngày — ô tháng gom các ngày đã nạp */
    var ngs = slCacNgay(L.k, k), m = ngs[ngs.length-1];
    if(m) return '<td class="bdc-o sl-o du'+(ngs.some(function(e){ return e.choDay; })?' cho':'')+'" data-lenh="nkt.moNgay" data-a="'+L.k+'" data-b="'+k+'" title="'+ngs.length+' ngày đã nạp · mới nhất '+ngayVNsl(m.ky)+'">'+(ngs.some(function(e){ return e.kiemNgay; }) ? '⚠' : '✓')+
      '<small>'+ngs.length+' ngày · '+m.ky.slice(8)+'/'+m.ky.slice(5,7)+'</small></td>';
  } else {
    var x = SLM.bang[slKhoa(L.k, k)], nd = [], them = '';   /* 3.136: bản theo ngày → cột 📅 Theo ngày */
    if(x){ var c = slChinh(L, x.tong), mt = slMuiTen(L, k, c);   /* 3.145 (anh chốt): ô = số chính + mũi tên so kỳ trước; bấm ô = nạp / hỏi thay */
      return '<td class="bdc-o sl-o du'+(x.choDay?' cho':'')+(L.nhom==='A' ? ' gon' : '')+'" data-lenh="nkt.oBam" data-a="'+L.k+'" data-b="'+k+'" title="'+coChuHTML((slTomTat(L.k, x.tong).indexOf(c.chu)<0 ? c.chu+' · ' : '')+slTomTat(L.k, x.tong)+(mt.chu ? ' · '+mt.chu : '')+slSoDauNam(L, k, c)+' · '+slTenGoc(x)+' · kỳ theo '+(x.nguonKy||'')+(x.choDay?' · chờ lên Drive':'')+' — bấm để thay file / xem')+'">'+
        slDauO(L.k, k)+(k.length===7 && x.ngay && x.ngay!==tdnCuoiKy(k) ? '<i class="sl-dau lech" title="Ngày số liệu trong file '+ngayVNsl(x.ngay)+' — không phải cuối tháng">⚠</i>' : '')+(L.nhom==='A' ? (slDauO(L.k, k) ? '' : '<i class="sl-dau co" title="Đã có file">✓</i>')+(x.tong && x.tong.dn!==undefined ? '<small class="sl-o-phu">'+coChuHTML(tdnTr(x.tong.dn))+'</small>' : '')
         : '<span class="sl-o-so">'+coChuHTML(c.chu)+'</span>'+(mt.html ? '<small>'+mt.html+'</small>' : '')+(slODong2(L, x.tong) ? '<small class="sl-o-phu">'+coChuHTML(slODong2(L, x.tong))+'</small>' : ''))+'</td>'; }
      /* 3.609 (anh 04/12 "bổ sung lại các chỉ tiêu cơ bản của các mẫu … có so sánh đầu tháng, đầu năm — lúc trước đã có nhưng chưa đầy đủ" → "code và gộp"; thay 3.600 chỉ ✓):
         dòng 1 chỉ tiêu chính + ▲▼ so đầu tháng; dòng 2 chỉ tiêu phụ; rê chuột thêm so đầu năm. Nhóm Ⓐ (đối chiếu TW) giữ ✓ / ⚠ + dư nợ TW. */
    if(nd.length) return '<td class="bdc-o sl-o du" data-lenh="nkt.moNgay" data-a="'+L.k+'" data-b="'+k+'" title="Chưa có bản cuối tháng · '+nd.length+' bản theo ngày">◐<small>'+nd.length+' ngày</small></td>';
  }
  if(L.bo) return '<td class="bdc-o sl-o"></td>';
  var cu = slMucCu(L.k, k);
  return cu ? '<td class="bdc-o sl-o cu" data-lenh="nkt.docMucCu" data-a="'+cu.id+'" data-b="'+L.k+'" data-c="'+k+'" title="Có file nạp ở tab Tháng trước đây — bấm để đọc vào Số liệu">📄<small>đọc file cũ</small></td>'
            : '<td class="bdc-o sl-o" data-lenh="nkt.napMot" data-a="'+L.k+'" data-b="'+k+'" title="Nạp '+coChuHTML(L.ten)+' '+kyVN(k)+'">+</td>';
}
function slKyHTML(B){
  var ky = B.ky, h = '<div class="nhan-nhom">Tóm tắt các file tháng '+kyVN(ky)+'</div><div class="sl-tom">';
  SL_LOAI.forEach(function(L){
    var e = !L.ngay && SLM.bang[slKhoa(L.k, ky)]; if(e) h += slTomDong(L, e);
    if(L.ngay || L.tuy) slCacNgay(L.k, ky).forEach(function(x){ h += slTomDong(L, x); });   /* 3.87 / 3.90: bản theo ngày — mỗi ngày một dòng */
  });
  h += '</div>';
  h += slDanhMucHTML(B);   /* 3.88: đối chiếu chuyển vào ② Kiểm tra (bấm nút, kết quả lưu) */
  return h;
}
var SL_BO_CHU = {trong:'trống', tieuDe:'tiêu đề lặp', tong:'dòng tổng', ky:'phần ký', sai:'sai mã', trung:'dòng lặp khế ước (nhiều sổ 105, giữ riêng)'};
function slTomDong(L, e){
    var t = e.tong||{}, ct = [];
    if(L.k==='dsto' || L.k==='tt') ct.push((e.soDong||0)+' tổ');   /* 3.122: danh sách tổ báo số tổ */
    if(t.dn!==undefined) ct.push('dư nợ '+tdnTien(t.dn));
    if(t.qh) ct.push('quá hạn '+tdnTien(t.qh));
    if(t.kn) ct.push('khoanh '+tdnTien(t.kn));
    if(t.kh) ct.push(t.kh+' KH');
    if(t.skh) ct.push('Số KH (cộng theo CT) '+tdnTien(t.skh));
    if(t.moi) ct.push(t.moi+' món mới chuyển QH ('+tdnTien(t.cqh)+')');
    if(t.stv) ct.push(t.stv+' tổ viên');
    if(t.t105) ct.push('TK 105 '+tdnTien(t.t105));
    if(t.khNhieuSo) ct.push(t.khNhieuSo+' KH có từ 2 sổ 105');
    if(t.tw){   /* 3.90: file chuẩn TW */
      if(t.cvT!==undefined) ct.push('cho vay tháng '+tdnTien(t.cvT)+' · thu nợ tháng '+tdnTien(t.tnT)+' · '+tdnTien(t.khDn)+' KH dư nợ');
      else if(t.cv!==undefined) ct.push('cho vay '+tdnTien(t.cv)+' · thu nợ '+tdnTien(t.tn)+(t.ho ? ' · '+tdnTien(t.ho)+' hộ' : '')+(t.tg ? ' · tiền gửi '+tdnTien(t.tg) : ''));
    }
    if(L.bo) ct.unshift('⛔ loại đã bỏ — chỉ còn để xem / xóa');
    if(slLaHS(L.k) && e.bo && e.bo.trung && !e.ban) ct.push('⚠ nạp ở bản cũ: dòng lặp đã bị gộp, số dư 105 của các khách nhiều sổ có thể cộng thừa — nạp lại file để tính đúng');
    if(t.mon!==undefined && (slLaHS(L.k) || L.k==='dnct')) ct.unshift((t.mon-(t.tatToan||0))+' món đang vay'+(t.tatToan ? ' · '+t.tatToan+' món đã tất toán' : '')+(t.chiTK ? ' · '+t.chiTK+' KH chỉ gửi tiết kiệm' : ''));
    if(t.gnT!==undefined) ct.push('giải ngân tháng '+tdnTien(t.gnT)+' ('+(t.monGN||0)+' món) · thu nợ tháng '+tdnTien((t.tnTH||0)+(t.tnQH||0)+(t.tnK||0)));
    var bo = e.bo||{}, boChu = ['trong','tieuDe','tong','ky','sai'].filter(function(k){ return bo[k]; }).map(function(k){ return bo[k]+' '+SL_BO_CHU[k]; }).join(', ');
    var lapChu = bo.trung ? bo.trung+' '+(e.ban ? SL_BO_CHU.trung : 'dòng lặp khế ước (bản cũ đã gộp)') : '';
    return '<div class="sl-tom-dong"><b>'+coChuHTML(L.ten)+'</b> <span>'+e.soDong+' dòng'+(boChu ? ' · bỏ '+boChu : '')+(lapChu ? ' · '+lapChu : '')+'</span><small>'+ct.join(' · ')+' · '+(L.ngay || String(e.ky).length>7 ? '<b>số liệu ngày '+ngayVNsl(e.ngay)+'</b>' : 'ngày '+ngayVNsl(e.ngay))+' (theo '+coChuHTML(e.nguonKy||'')+')'+
      (e.ngayXuat ? ' · xuất '+ngayVNsl(e.ngayXuat)+' (sau ngày số liệu)' : '')+(e.ngayLap ? ' · lập biểu '+ngayVNsl(e.ngayLap) : '')+(e.donVi==='triệu đồng' ? ' · biểu tính triệu đồng (app lưu ra đồng)' : '')+(e.kiemNgay ? ' · ⚠ ngày cần anh kiểm' : '')+'</small></div>';
}
/* ---------- 3.88: ① FILE THÁNG · ② KIỂM TRA (kết quả lưu theo tháng, dữ liệu đổi thì báo kiểm lại) ---------- */
/* 3.90.1: ① tình trạng tháng gọn 1 dòng — Ⓐ x/7 · Ⓑ y/3 · tên file thiếu (bấm để nạp) · tình trạng kiểm tra · tải file gốc / xóa cả tháng */
/* 3.145 (anh yêu cầu ghi nhớ): file cần xuất hằng tháng — như docs/FILE_XUAT_HANG_THANG.md */
var SL_FILE_XUAT = [
  ['B', 'hstd', 'Mẫu 31', '31 – Tạo hồ sơ tín dụng chi tiết theo kỳ số liệu (175 cột)', 'Ho_so_tin_dung_chi_tiet_…'],
  ['B', 'dnct', 'Dư nợ chi tiết', 'Dư nợ chi tiết (169 cột, có cột Ngày số liệu)', '004820_DU_NO__CHI_tiet_DEN_dd-mm-yyyy_'],
  ['B', 'dsto', 'Danh sách tổ', 'Danh sách tổ TK&VV (hệ thống) — có Ngày báo cáo, tổ trưởng, CCCD, ngày cấp, TK 104, điểm GD · thay DSTO cũ và Thông tin tổ trưởng', 'baocao_yyyymmdd_hhmmss'],
  ['A', 'bx', 'BCDHTD 01.1', '01.1/BCTD — theo xã', '4820_BCDHTD_01.1_ddmmyyyy_…'],
  ['A', 'bc', 'BCDHTD 01.2', '01.2/BCTD — theo chương trình', '4820_BCDHTD_01.2_ddmmyyyy_…'],
  ['A', 'lx', 'LEN_31 XAPUONG', 'Tổng hợp số liệu tín dụng — theo xã', '4820_LEN_31_XAPUONG_…'],
  ['A', 'lh', 'LEN_31 DONVIUT', '— theo Hội', '4820_LEN_31_DONVIUT_…'],
  ['A', 'lc', 'LEN_31 CHTRINH', '— theo chương trình', '4820_LEN_31_CHTRINH_…'],
  ['A', 'lt', 'LEN_31 TO_TRUONG', '— theo tổ trưởng', '4820_LEN_31_TO_TRUONG_…'],
  ['D', 'khd', 'Món vay 3 tháng KHĐ', 'MẪU 14 – Sao kê món vay N tháng không hoạt động (DL Tháng) · không dùng mẫu 08/KTNB', 'app tự tính từ Mẫu 31; file để đối chiếu'],
  ['D', 'nqh', 'Nợ quá hạn', 'sao kê theo PGD', ''],
  ['D', 'nk', 'Nợ khoanh', 'sao kê theo PGD (có ngày hết hạn khoanh)', ''],
  ['D', 'tdn', 'Tổng dư nợ theo CT', '', ''],
  ['D', 'tt', 'Thông tin tổ trưởng', '12. Thông tin tổ trưởng', 'không cần xuất nữa (Danh sách tổ hệ thống thay) — giữ để tra soát tháng cũ'],
  ['K', 'k37', 'BC0437', 'Thông tin tổ TK&VV do HĐT quản lý', 'chỉ khi làm KTGS'],
  ['K', 'k38', 'BC0438', 'Thông tin ủy thác theo xã · hội', 'chỉ khi làm KTGS']];
function slFileXuat(ky){
  var ten = {B:'Ⓑ Bắt buộc — nguồn dữ liệu', A:'Ⓐ Đối chiếu chuẩn TW', D:'Ⓓ Phụ — có thì đối chiếu thêm', K:'Riêng KTGS'}, nhom = '', h = '';
  SL_FILE_XUAT.forEach(function(r){
    if(r[0]!==nhom){ nhom = r[0]; h += '<tr class="sl-fx-nhom"><td colspan="4">'+ten[nhom]+'</td></tr>'; }
    var co = !!SLM.bang[slKhoa(r[1], ky)] || (slLoai(r[1]) && slLoai(r[1]).ngay && slCacNgay(r[1], ky).length);
    h += '<tr><td class="c">'+(co ? '<b class="xanh">✓</b>' : '<span class="sl-phu">—</span>')+'</td><td><b>'+coChuHTML(r[2])+'</b></td><td>'+coChuHTML(r[3])+'</td><td class="sl-phu">'+coChuHTML(r[4])+'</td></tr>';
  });
  var du = SL_BAT_BUOC.filter(function(k){ return slBBE(k, ky); }).length;
  moHop('<div class="hop-tit">📋 File cần xuất hằng tháng</div><div class="hop-phu">Xuất <b>ngày cuối tháng</b>. ✓ = tháng '+kyVN(ky)+' đã có · đủ <b>'+du+'/'+SL_BAT_BUOC.length+'</b> file Ⓑ + Ⓐ (đủ 9 file thì Kiểm tra kỳ báo Đạt). Không cần xuất nữa: B32 · Mẫu 10 · Mẫu 7 · Sao kê khách hàng · KHĐ mẫu 08/KTNB.</div>'+
    '<div class="bdc-cuon"><table class="sl-fx"><thead><tr><th></th><th>File</th><th>Chọn mẫu khi xuất</th><th>Ghi chú / tên file thường gặp</th></tr></thead><tbody>'+h+'</tbody></table></div>'+
    '<div class="hang-nut"><button class="nho chinh" data-lenh="hop.dong">Đóng (Esc)</button></div>', true);
}
/* 3.145: số chính của ô ma trận — nguoc: tăng là xấu (quá hạn, khoanh, KHĐ); khongMui: số tổ không cần mũi tên */
function slChinh(L, t){ t = t||{}; var k = L.k;
  if(k==='dsto') return {chu:(t.n||0)+' tổ', so:t.n||0, dv:'tổ'};   /* 3.609: số tổ có so sánh */
  if(k==='lt' || k==='tt') return {chu:slNgan(L, t), khongMui:true};
  if(k==='khd') return {chu:(t.n||0)+' món', so:t.n||0, nguoc:true, mon:true};
  if(k==='nqh') return {chu:tdnTr(t.qh||0), so:t.qh||0, nguoc:true};   /* 3.609: dòng 1 số tiền, số món ở dòng 2 */
  if(k==='nk') return {chu:tdnTr(t.kn||0), so:t.kn||0, nguoc:true};
  if(t.dn!==undefined) return {chu:tdnTr(t.dn), so:t.dn};
  return {chu:slNgan(L, t), khongMui:true};
}
/* 3.609: dòng 2 của ô (chỉ tiêu phụ) */
function slODong2(L, t){ t = t||{}; var k = L.k, p = [], tr = function(v){ return tdnTr(v||0); };
  if(k==='hstd'){ if(t.mon!==undefined) p.push(t.mon+' món'); if(t.kh) p.push(t.kh+' KH'); if(t.to) p.push(t.to+' tổ'); if(t.qh) p.push('QH '+tr(t.qh)); if(t.kn) p.push('KN '+tr(t.kn)); }
  else if(k==='dnct'){ if(t.mon!==undefined) p.push(t.mon+' món'); if(t.kh) p.push(t.kh+' KH'); }
  else if(k==='dsto'){ if(t.stv) p.push(t.stv+' tổ viên'); }
  else if(k==='khd'){ if(t.kh) p.push(t.kh+' KH'); if(t.dn) p.push(tr(t.dn)); }
  else if(k==='nqh'){ p.push((t.n||0)+' món'); if(t.kh) p.push(t.kh+' KH'); if(t.moi) p.push(t.moi+' món QH mới'); }
  else if(k==='nk'){ p.push((t.n||0)+' món'); if(t.kh) p.push(t.kh+' KH'); }
  else if(k==='tdn'){ p.push((t.n||0)+' chương trình'); }
  return p.join(' · '); }
/* 3.609: so đầu năm (31/12 năm trước; chưa có → chốt T1 cùng năm, ghi rõ) — chỉ ô chốt tháng, ở rê chuột */
function slSoDauNam(L, k, c){ if(String(k).length!==7 || c.so===undefined || c.khongMui) return '';
  var y = +k.slice(0, 4), moc = (y-1)+'-12', e = SLM.bang[slKhoa(L.k, moc)], nhan = '31/12/'+(y-1);
  if(!e){ moc = y+'-01'; e = moc!==k ? SLM.bang[slKhoa(L.k, moc)] : null; nhan = 'T1/'+y+' (chưa có số 31/12/'+(y-1)+')'; }
  if(!e || !e.tong) return ''; var p = slChinh(L, e.tong); if(p.so===undefined) return '';
  var d = c.so-p.so, ma = c.dv ? Math.abs(d)+' '+c.dv : c.mon ? Math.abs(d)+' món' : tdnTr(Math.abs(d));
  return ' · so đầu năm ('+nhan+'): '+(Math.abs(d)<0.5 ? 'bằng' : (d>0 ? 'tăng ' : 'giảm ')+ma); }
function slMuiTen(L, k, c){   /* 3.163: so với bản liền trước cùng loại (ngày hoặc chốt tháng) — ghi rõ "so với dd/mm/yyyy" */
  if(c.khongMui || c.so===undefined) return {};
  var tr = null, mk = slThuTu(k); Object.keys(SLM.bang).forEach(function(x){ var e = SLM.bang[x]; if(e.loai!==L.k || !e.tong || slThuTu(e.ky)>=mk) return; if(!tr || slThuTu(e.ky)>slThuTu(tr.ky)) tr = e; });
  if(!tr || (String(k).length===7 && slThang(tr.ky)<kyLui(k, -1))) return {};   /* tháng: chỉ so trong tháng này hoặc tháng liền trước */
  var p = slChinh(L, tr.tong); if(p.so===undefined) return {};
  var ngTr = ngayVNsl(tr.ngay || (String(tr.ky).length>7 ? tr.ky : tdnCuoiKy(tr.ky)));
  var d = c.so-p.so, ma = c.dv ? Math.abs(d)+' '+c.dv : c.mon ? Math.abs(d)+' món' : tdnTr(Math.abs(d)), tot = (d>0)!==!!c.nguoc;
  if(Math.abs(d)<0.5) return {html:'<span class="sl-mt bang">= '+ngTr.slice(0, 5)+'</span>', chu:'bằng số so với '+ngTr};
  return {html:'<span class="sl-mt '+(tot ? 'xanh' : 'do')+'">'+(d>0 ? '▲' : '▼')+' '+ma+'</span>', chu:(d>0 ? 'tăng ' : 'giảm ')+ma+' so với '+ngTr};
}
/* 3.145 (anh chốt): bấm ô đã có file → hỏi thay trước; nút nhỏ xem / tải / xóa / hoàn tác */
function slOBam(loai, ky){
  var e = SLM.bang[slKhoa(loai, ky)]; if(!e) return slNapMot(loai, ky);
  var L = slLoai(loai); if(L.bo) return slMoO(loai, ky);
  var a = '\''+loai+'\',\''+ky+'\'';
  moHop('<div class="hop-tit">'+coChuHTML(L.ten)+' · '+slKyChu(ky)+'</div>'+
    '<div class="hop-phu">Ô này đã có file '+slTenHTML(e)+' · '+coChuHTML(slTomTat(loai, e.tong))+' · nạp '+ngayVNsl(String(e.luc||'').slice(0, 10))+(e.khoiPhuc ? ' (khôi phục từ Thùng rác)' : '')+'</div>'+
    '<div class="sl-bao vang"><b>Thay bằng file mới?</b> File cũ vào 🗑 Thùng rác (ngăn Số liệu) — cần thì khôi phục ở đó.</div>'+
    '<div class="hang-nut"><button class="nho" data-lenh="hop.dong">Thôi</button><button class="nho chinh" data-lenh="nkt.thayO" data-dong="1" data-a="'+loai+'" data-b="'+ky+'">🔁 Thay bằng file mới</button></div>'+
    '<div class="hang-nut sl-o-phu"><button class="nho" data-lenh="nkt.moO" data-dong="1" data-a="'+loai+'" data-b="'+ky+'">👁 Xem chi tiết</button><button class="nho" data-lenh="nkt.taiGoc" data-a="'+loai+'" data-b="'+ky+'">⬇ Tải file gốc</button><button class="nho" data-lenh="nkt.xoa" data-dong="1" data-a="'+loai+'" data-b="'+ky+'">🗑 Xóa</button></div>', true);
}
function slNgan(L, t){ t = t||{}; if(L.k==='lt' || L.k==='tt' || L.k==='dsto') return (t.dong!==undefined ? t.dong : t.n||0)+' tổ'; if(t.dn!==undefined) return tdnTr(t.dn); if(t.qh!==undefined) return tdnTr(t.qh); if(t.kn!==undefined) return tdnTr(t.kn); return (t.n||0)+' dòng'; }
/* dấu vân tay dữ liệu dùng để kiểm 1 tháng: đổi file (nạp / thay / xóa) → khác dấu → kết quả cũ cần kiểm lại */
function slDauKy(ky){
  var ds = SL_LOAI.filter(function(L){ return !L.ngay && !L.kt; }).map(function(L){ var e = SLM.bang[slKhoa(L.k, ky)]; return L.k+':'+(e ? e.luc||'' : ''); });   /* 3.93: BC0437/0438 có kiểm tra riêng ở tab KTGS */
  var t = SLM.bang[slKhoa('hstd', kyLui(ky, -1))];
  ds.push('truoc:'+(t ? t.luc||'' : ''));
  return ds.join('|');
}
function slKTCu(ky){ var k = SLM.kt[ky]; return !!k && k.dau!==slDauKy(ky); }
function slCoFileChinh(ky){ return SL_LOAI.some(function(L){ return (L.nhom==='A' || L.nhom==='B') && SLM.bang[slKhoa(L.k, ky)]; }); }   /* 3.91: tháng có ít nhất 1 file nhóm Ⓐ / Ⓑ mới kiểm (chỉ file phụ / theo ngày thì chưa) */
var SL_KT_NHOM = ['', 'Đủ file', 'Toàn vẹn từng file', 'Khớp giữa các file chi tiết cùng tháng', 'Khớp với tháng trước', 'Mẫu 31 ↔ Dư nợ chi tiết', 'Bất thường dữ liệu',
  'Số chuẩn TW khớp nhau (BCDHTD · LEN_31)', 'Mẫu 31 ↔ số chuẩn TW'];   /* 3.90: thêm nhóm 7, 8 (giữ số nhóm cũ để kết quả đã lưu vẫn đọc đúng) */
var SL_KT_THU = [1, 2, 7, 8, 3, 4, 5, 6];   /* thứ tự hiện */
var SL_KT_TOI_DA = 200;   /* mỗi mục giữ tối đa 200 dòng chi tiết (đủ để xem, chỉ mục không nặng) */
function slKTHTML(ky){
  var k = SLM.kt[ky];
  if(!slCoFileChinh(ky)) return '<div class="sl-kt-dau"><span class="sl-phu">Tháng '+kyVN(ky)+' chưa có file Ⓐ chuẩn TW / Ⓑ chi tiết nào — chưa kiểm. Nạp file rồi bấm Kiểm tra.</span></div>'+
    (k ? '<div class="sl-bao vang">Kết quả kiểm cũ ('+ngayVNsl(k.luc.slice(0,10))+' '+k.luc.slice(11,16)+') không còn file tương ứng — đã ẩn.</div>' : '');   /* 3.91: không hiện kết quả cũ của tháng trống */
  if(!k) return '<div class="sl-kt-dau"><button class="nho chinh" data-lenh="nkt.kiem" data-a="'+ky+'">🔍 Kiểm tra kỳ '+kyVN(ky)+'</button>'+
    '<span class="sl-phu" title="App đánh giá Đạt (đủ file · đúng kỳ · đúng cấu trúc) và ghi nhận chênh lệch: so các file chuẩn TW với nhau, Mẫu 31 với số chuẩn TW (từng xã, nguồn vốn, từng tổ), KHĐ, tổ trưởng, DSTO, tháng trước — chỉ báo, không sửa số.">Chưa kiểm.</span></div>';   /* 3.547 anh 15/11 "báo nhưng đơn giản lại": giải thích vào chữ rê chuột */
  var cu = slKTCu(ky), h = '<div class="sl-kt-dau"><span title="Chênh lệch chỉ ghi nhận để biết — không ảnh hưởng Đạt, không sửa số">Đã kiểm '+ngayVNsl(k.luc.slice(0,10))+' '+k.luc.slice(11,16)+' · ✅ '+k.dem.ok+' khớp · ⚠ '+k.dem.lech+' chênh lệch · ⓘ '+k.dem.canh+' lưu ý</span>'+
    '<button class="nho'+(cu ? ' chinh' : '')+'" data-lenh="nkt.kiem" data-a="'+ky+'">🔍 Kiểm lại</button></div>';
  if(cu) h += '<div class="sl-bao vang">⟳ Dữ liệu tháng đã đổi sau lần kiểm (nạp / thay / xóa file) — kết quả dưới là của lần kiểm trước, bấm <b>Kiểm lại</b>.</div>';
  var dc = slDCHTML(ky); if(dc) h += '<details class="sl-dc-gon"><summary>📊 Bảng đối chiếu chéo (bấm để mở)</summary>'+dc+'</details>';   /* 3.90.1 · 3.601: gập */
  /* 3.165 (anh chốt, BAN_GIAO_3161.md §2.4): kết quả gom theo từng file — cùng thứ tự dòng với ma trận (Ⓑ Ⓐ Ⓓ); mỗi file 1 dòng "✓ n · ⚠ n · ⓘ n", bấm mở các mục;
     mục so 2 file hiện ở file đứng trước, file kia ghi "↗ xem ở …"; chip lọc (mặc định ⚠ + ⓘ), ⊞ Mở hết / ⊟ Gập hết, 🔎 tìm mục */
  var kq = k.kq.filter(function(x){ return x.kq!=='bo'; }), dem = {ok:0, lech:0, canh:0}; kq.forEach(function(x){ if(dem[x.kq]!==undefined) dem[x.kq]++; });
  var loc = slKTLoc(dem), hop = function(x){ return loc==='all' || (loc==='lc' ? x.kq==='lech' || x.kq==='canh' : x.kq===loc); };
  var chip = function(v, chu, n){ return '<button class="to-chip'+(loc===v ? ' bat' : '')+'" data-lenh="nkt.ktLoc" data-a="'+v+'" data-b="'+ky+'">'+chu+(n!==undefined ? ' <small>'+n+'</small>' : '')+'</button>'; };
  h += '<div class="sl-kt-loc">'+chip('lc', '⚠ + ⓘ', dem.lech+dem.canh)+chip('all', 'Tất cả', kq.length)+chip('ok', '✓ Khớp', dem.ok)+chip('lech', '⚠ Chênh lệch', dem.lech)+chip('canh', 'ⓘ Lưu ý', dem.canh)+
    '<button class="nho" data-lenh="nkt.ktMo" data-a="1" title="Mở hết các file">⊞ Mở hết</button><button class="nho" data-lenh="nkt.ktMo" data-a="0" title="Gập hết">⊟ Gập hết</button>'+
    '<span class="sl-kt-tim">🔎 <input id="sl-kt-tim" placeholder="Tìm mục kiểm tra…" data-lenh="nkt.ktTim" data-su="input"></span></div>';
  var nhom = {}, thu = ['_'], tenF = function(l){ var L = l==='_' ? null : slLoai(l); return l==='_' ? 'Chung — đủ file, toàn vẹn từng file' : L ? slTenNgan(L) : l; };
  var thuL = []; SL_NHOM.forEach(function(n){ SL_LOAI.forEach(function(L){ if(L.nhom===n.k) thuL.push(L.k); }); });   /* thứ tự dòng ma trận: nhóm Ⓑ Ⓐ Ⓓ Ⓚ */
  kq.forEach(function(x){ var f = slKTFile(x).sort(function(a, b){ return thuL.indexOf(a)-thuL.indexOf(b); }); if(!f.length) f = ['_'];
    f.forEach(function(l, i){ if(!nhom[l]){ nhom[l] = []; if(thu.indexOf(l)<0) thu.push(l); } nhom[l].push({x:x, o:i ? f[0] : ''}); }); });
  thu.sort(function(a, b){ return a==='_' ? -1 : b==='_' ? 1 : thuL.indexOf(a)-thuL.indexOf(b); });
  var coDong = 0;
  thu.forEach(function(l){ var ds = nhom[l]; if(!ds) return; var d = {ok:0, lech:0, canh:0}; ds.forEach(function(r){ if(!r.o && d[r.x.kq]!==undefined) d[r.x.kq]++; });
    var hien = ds.filter(function(r){ return !r.o && hop(r.x); }); if(!hien.length) return; coDong++;   /* 3.547 anh 15/11: mục so 2 file chỉ hiện 1 lần (ở file trước), bỏ dòng "↗ xem ở …" lặp */
    h += '<details class="sl-kt-file" id="sl-kt-f-'+l+'"'+(d.lech && loc!=='ok' ? ' open' : '')+'><summary><b>'+coChuHTML(tenF(l))+'</b> <span class="sl-kt-dem">'+(d.ok ? '<span class="ok">✓ '+d.ok+'</span>' : '')+(d.lech ? '<span class="lech">⚠ '+d.lech+'</span>' : '')+(d.canh ? '<span class="canh">ⓘ '+d.canh+'</span>' : '')+'</span></summary>'+
      hien.map(function(r){ return r.o ? '<div class="sl-kt-muc '+r.x.kq+' sl-kt-ref"><span class="ic">↗</span>'+coChuHTML(r.x.ten)+' — <a href="#" data-lenh="nkt.ktToi" data-a="'+r.o+'">xem ở '+coChuHTML(tenF(r.o))+'</a></div>' : slKTMuc(r.x); }).join('')+'</details>'; });
  if(!coDong) h += '<div class="rong">Không có mục nào trong bộ lọc này'+(loc==='lc' ? ' — các file khớp nhau ✓' : '')+'.</div>';
  return h;
}
/* ---------- 3.146 (anh chốt 10/10): KIỂM TRA KỲ — không chốt / khóa tháng; Đạt = đủ 9 file · đúng kỳ · đúng cấu trúc (đã bấm kiểm, sau lần đổi file cuối)
   chênh lệch giữa các file chỉ GHI NHẬN để biết — không ảnh hưởng Đạt, không sửa số ---------- */
var SL_BC_CAN = [['Tổ TK&VV · Sao kê · Tra cứu KH', ['hstd','dnct','dsto']], ['Tổng hợp tổng quan (PGD · xã · Hội · CT)', ['hstd','bx','bc','lx','lh','lc','lt']], ['KTGS Hội', ['hstd','dsto','k37','k38']]];
/* 3.613 (anh 04/12 "tháng nào đã ổn, đủ số liệu thì báo đã đủ, còn thiếu thì báo anh bổ sung"): tiêu đề cột chốt tháng "đủ ✓" / "thiếu n" (rê chuột: tên file thiếu);
   mở Nạp & KT → tháng đang xem còn thiếu thì báo ở thanh trạng thái (1 lần / tháng / phiên) */
function slDuThieu(g){ return g.thieu.length ? ' · Còn thiếu '+g.thieu.length+' file bắt buộc: '+g.thieu.join(', ')+' — anh bổ sung' : (g.ky.length ? ' · Sai ngày số liệu: '+g.ky.join(', ') : g.dat ? ' · Đủ số liệu, Kiểm tra Đạt' : ''); }
var SL_BAO_THIEU = {};
function slBaoThieu(ky){ if(!ky || String(ky).length!==7 || SL_BAO_THIEU[ky] || !slCoFileChinh(ky)) return; var g = slDanhGia(ky); if(!g.thieu.length) return; SL_BAO_THIEU[ky] = 1;
  if(typeof ttTin==='function') ttTin('📋 '+kyVN(ky)+' còn thiếu '+g.thieu.length+' file: '+g.thieu.join(', ')+' — anh bổ sung', 1); }
function slDanhGia(ky){
  var cuoi = tdnCuoiKy(ky), r = {thieu:[], ky:[], ct:[], luuY:[]}, ten = function(k){ return slLoai(k).ten.split(' · ')[0]; };
  SL_BAT_BUOC.forEach(function(k){ var e = slBBE(k, ky);
    if(!e){ r.thieu.push(ten(k)); return; }
    if(e.ngay && e.ngay!==cuoi) r.ky.push(ten(k)+' (ngày số liệu '+ngayVNsl(e.ngay)+')');
    if(!e.soDong) r.ct.push(ten(k)+': 0 dòng dữ liệu');
    if(e.bo && e.bo.sai) r.luuY.push(ten(k)+': '+e.bo.sai+' dòng sai mã khóa (bỏ qua)');
    if(e.nguonKy==='anh chọn') r.luuY.push(ten(k)+': ngày số liệu do anh khai');
  });
  r.daKiem = !!SLM.kt[ky] && !slKTCu(ky);
  r.dat = r.daKiem && !r.thieu.length && !r.ky.length && !r.ct.length;
  r.bc = SL_BC_CAN.map(function(b){ return {ten:b[0], thieu:b[1].filter(function(k){ return !SLM.bang[slKhoa(k, ky)]; }).map(ten)}; });
  return r;
}
/* điện thoại: 2 khung vuốt ngang */
/* 1 mục kiểm tra (có bảng chi tiết thì bấm mở); loc = chỉ lấy dòng có chữ này ở cột đầu (lọc theo xã) */
function slKTFile(x){ var t = ' '+slChuan(x.ten+' '+(x.chu||''))+' '; return Object.keys(SL_KT_KHOP).filter(function(l){ return SL_KT_KHOP[l].some(function(w){ return t.indexOf(' '+w+' ')>=0; }); }); }   /* 3.165: mục kiểm tra → các file liên quan */
function slKTLoc(dem){ var v = D.cauHinh.slKtLoc; return v && ['lc','all','ok','lech','canh'].indexOf(v)>=0 ? v : 'lech'; }   /* 3.601: mặc định chỉ ⚠ chênh lệch */
function slKTVe(ky){ var e = document.getElementById('sl-kt'); if(e) e.innerHTML = slKTHTML(ky); }
function slKTMo(mo){ Array.prototype.forEach.call(document.querySelectorAll('#sl-kt details.sl-kt-file'), function(d){ d.open = !!mo; }); }
function slKTTim(q){ q = slChuan(q||'');
  Array.prototype.forEach.call(document.querySelectorAll('#sl-kt details.sl-kt-file'), function(d){ var n = 0;
    Array.prototype.forEach.call(d.querySelectorAll('.sl-kt-muc'), function(m){ var ok = !q || slChuan(m.textContent).indexOf(q)>=0; m.style.display = ok ? '' : 'none'; if(ok) n++; });
    d.style.display = n || (!q) ? '' : 'none'; if(q && n) d.open = true; }); }
function slKTToi(l){   /* 3.165: bấm ⚠ trên ô ma trận / "↗ xem ở" → mở đúng dòng file trong Kết quả kiểm tra */
  var kq = document.getElementById('sl-kq'); if(kq) kq.open = true;
  var d = document.getElementById('sl-kt-f-'+l); if(!d && D.cauHinh.slKtLoc!=='all'){ D.cauHinh.slKtLoc = 'all'; slKTVe(SL_KY || slKyMoi()); d = document.getElementById('sl-kt-f-'+l); }
  if(d){ d.open = true; d.classList.add('sl-kt-nhay'); setTimeout(function(){ d.classList.remove('sl-kt-nhay'); }, 1600); d.scrollIntoView({behavior:'smooth', block:'center'}); }
}
function slKTMuc(x, loc, mo){
  var ic = {ok:'✅', lech:'⚠', canh:'ⓘ', bo:'—'}[x.kq]||'', dau = '<span class="ic">'+ic+'</span><b>'+coChuHTML(x.ten)+'</b> — '+coChuHTML(x.chu);
  var ds = (x.ds||[]).filter(function(r){ return !loc || slChuan(String(r[0])).indexOf(loc)>=0; });
  var than = (x.chi ? '<div class="sl-kt-chi">'+coChuHTML(x.chi)+'</div>' : '')+
    (ds.length ? '<div class="sl-kt-bang"><table><thead><tr>'+x.cot.map(function(c){ return '<th>'+coChuHTML(c)+'</th>'; }).join('')+'</tr></thead><tbody>'+
      ds.map(function(r){ return '<tr>'+r.map(function(v){ return '<td'+(typeof v==='number' ? ' class="so"' : '')+'>'+coChuHTML(typeof v==='number' ? tdnTien(v) : String(v==null ? '' : v))+'</td>'; }).join('')+'</tr>'; }).join('')+
      '</tbody></table>'+(x.n > ds.length && !loc ? '<div class="sl-phu">… hiện '+ds.length+'/'+x.n+' dòng</div>' : '')+'</div>' : '');
  return than ? '<details class="sl-kt-muc '+x.kq+'"'+(mo ? ' open' : '')+'><summary>'+dau+'</summary>'+than+'</details>' : '<div class="sl-kt-muc '+x.kq+'">'+dau+'</div>';
}
/* ---------- 3.90.1: BẢNG ĐỐI CHIẾU CHÉO — chỉ tiêu × nguồn (BCDHTD chuẩn · LEN_31 · Mẫu 31 · Dư nợ chi tiết), toàn PGD và từng xã ----------
   ô: c = số chuẩn · k = khớp · l = lệch · v = lưu ý đã biết · không có = — ; bấm ô lệch / lưu ý → mục kiểm tra tương ứng (lọc theo xã) */
var DC_CT = [['dn','Dư nợ'],['qh','Quá hạn'],['kn','Khoanh'],['cvT','Cho vay tháng'],['tnT','Thu nợ tháng'],['tg','Tiền gửi'],['khDn','Số KH dư nợ']];
var DC_NG = [['bx','BCDHTD','số chuẩn'],['lx','LEN_31',''],['m31','Mẫu 31',''],['dnct','Dư nợ CT','đối chiếu']];   /* 3.145: bỏ cột B32 */   /* 3.120: bỏ cột Mẫu 10 · 3.121: + Dư nợ chi tiết */
var SL_DC_PV = '';
function slDCTinh(B){
  var co = B.co, hs = B.hsTen==='Mẫu 31' ? co.hstd : null, V = {}, nhan = {'':'Toàn PGD'}, thu = [''];
  var dat = function(pv, f, ng, v){ if(pv===null || pv===undefined) return; if(!V[pv]){ V[pv] = {}; if(thu.indexOf(pv)<0) thu.push(pv); } var x = V[pv][f] = V[pv][f] || {}; x[ng] = (x[ng]||0)+(v||0); };
  var pvTW = function(o, capXa){ return o.cap==='tong' || o.cap==='pgd' ? '' : (o.cap===capXa ? slChuan(o.ten) : null); };
  (co.bx||[]).forEach(function(o){ var pv = pvTW(o, 'xa'); if(pv) nhan[pv] = o.ten; ['dn','qh','kn','cvT','tnT','khDn'].forEach(function(f){ dat(pv, f, 'bx', o[f]); }); });
  (co.lx||[]).forEach(function(o){ var pv = pvTW(o, 'xa'); if(pv) nhan[pv] = nhan[pv]||o.ten; [['dn','dn'],['qh','qh'],['kn','kn'],['cvT','cv'],['tnT','tn'],['tg','tg']].forEach(function(f){ dat(pv, f[0], 'lx', o[f[1]]); }); });
  var DK = {};
  [[hs, 'm31', B.lap], [co.dnct && co.dnct.length && co.dnct[0].dn!==undefined ? co.dnct : null, 'dnct', B.lapDn]].forEach(function(n){   /* 3.121: Dư nợ chi tiết (bản nạp ở 3.120 chưa có số tiền → bỏ qua) */
    if(!n[0]) return;
    var tinh = function(khoa){ return twTinh31(n[0], n[2], khoa); }, X = tinh(function(o){ return o.tenXa ? slChuan(o.tenXa) : null; }), T = tinh(function(){ return ''; });
    Object.keys(X).forEach(function(x){ if(X[x].mon) T[x] = X[x]; });
    Object.keys(T).forEach(function(pv){ var r = T[pv]; if(pv) nhan[pv] = nhan[pv]||pv;
      ['dn','qh','kn','cvT','tnT','tg','khDn'].forEach(function(f){ dat(pv, f, n[1], r[f]); });
      if(n[1]==='m31') DK[pv] = (r.gnT||0)-(r.cvT||0); });
  });
  /* trạng thái từng ô so với số chuẩn: BCDHTD (tiền gửi: LEN_31) */
  var tt = {};
  Object.keys(V).forEach(function(pv){ tt[pv] = {}; Object.keys(V[pv]).forEach(function(f){
    var x = V[pv][f], chuan = f==='tg' ? 'lx' : 'bx', c = x[chuan], r = tt[pv][f] = {};
    Object.keys(x).forEach(function(ng){
      if(ng===chuan){ r[ng] = ['c', '']; return; }
      if(c===undefined){ r[ng] = ['', '']; return; }
      var muc = c, tol = 1, ghi = '';
      if(f==='cvT' && ng==='lx' && DK[pv]){ muc = c + DK[pv]; ghi = 'gồm '+tdnTr(DK[pv])+' đảo khoản'; }
      var ch = x[ng] - muc;
      if(Math.abs(ch)<=tol){ r[ng] = ['k', ghi]; return; }
      var biet = (f==='tnT' && ng==='lx') || (f==='tg' && (ng==='m31' || ng==='dnct')) || (f==='cvT' && ng==='lx' && !hs);
      r[ng] = [biet ? 'v' : 'l', (ch>0 ? '+' : '−')+tdnTr(Math.abs(ch))];
    });
  }); });
  return {thu:thu, nhan:nhan, v:V, tt:tt};
}
/* ô lệch / lưu ý → mục kiểm tra chứa chi tiết */
var DC_MUC = {'lx':/01\.1 ↔ LEN_31 XAPUONG/, 'lx|cvT':/Cho vay tháng: LEN_31/, 'lx|tnT':/Thu nợ tháng: BCDHTD ↔ LEN_31/, 'm31':/Mẫu 31 ↔ BCDHTD/, 'm31|tg':/Tiền gửi: LEN_31/, 'dnct':/Mẫu 31 ↔ Dư nợ chi tiết/};
function slDCHTML(ky){
  var k = SLM.kt[ky], d = k && k.dc; if(!d || !d.thu.length) return '';
  if(d.thu.indexOf(SL_DC_PV)<0) SL_DC_PV = '';
  var pv = SL_DC_PV, V = d.v[pv] || {}, T = d.tt[pv] || {};
  var ng = DC_NG.filter(function(n){ return DC_CT.some(function(c){ return V[c[0]] && V[c[0]][n[0]]!==undefined; }); });
  var coL = DC_CT.some(function(c){ var t = T[c[0]] || {}; return Object.keys(t).some(function(n){ return t[n] && t[n][0]==='l'; }); });   /* 3.547: gập, có ô lệch thì mở */
  var h = '<details class="sl-dc"'+(coL ? ' open' : '')+'><summary>📊 Bảng số đối chiếu '+(coL ? '⚠ có ô lệch' : '✓')+'</summary><div class="sl-dc-pv">'+d.thu.map(function(x){ return '<button class="to-chip'+(x===pv ? ' bat' : '')+'" data-lenh="nkt.dcPV" data-a="'+coChuHTML(x).replace(/"/g, '&quot;')+'" data-b="'+ky+'">'+coChuHTML(d.nhan[x]||x)+'</button>'; }).join('')+'</div>';
  h += '<div class="bdc-cuon"><table class="sl-dc-bang"><thead><tr><th>Chỉ tiêu</th>'+ng.map(function(n){ return '<th>'+n[1]+(n[2] ? '<small>'+n[2]+'</small>' : '')+'</th>'; }).join('')+'</tr></thead><tbody>';
  DC_CT.forEach(function(c){
    var x = V[c[0]]; if(!x) return;
    h += '<tr><td class="ct">'+c[1]+'</td>'+ng.map(function(n){
      var v = x[n[0]]; if(v===undefined) return '<td class="x">—</td>';
      var t = (T[c[0]]||{})[n[0]] || ['', ''], so = c[0]==='khDn' ? tdnTien(v) : thTr(v, 3);
      var bam = t[0]==='l' || t[0]==='v' ? ' tabindex="0" data-lenh="nkt.dcChi" data-a="'+ky+'" data-b="'+c[0]+'" data-c="'+n[0]+'" onkeydown="if(event.key===\'Enter\')this.click()" title="Bấm xem chi tiết"' : '';
      return '<td class="o '+t[0]+'"'+bam+'>'+so+'<em>'+(t[0]==='k' ? '✓'+(t[1] ? ' '+coChuHTML(t[1]) : '') : t[0]==='c' ? 'chuẩn' : coChuHTML(t[1]))+'</em></td>'; }).join('')+'</tr>';
  });
  h += '</tbody></table></div><div class="sl-dc-chu" title="Xanh: khớp số chuẩn · Đỏ: lệch — bấm xem · Vàng: lưu ý đã biết — bấm xem. Chuẩn: BCDHTD; tiền gửi: LEN_31."><span>Đơn vị: triệu đồng (số KH: khách)</span></div><div id="sl-dc-chi"></div></details>';   /* 3.547: chú giải vào chữ rê chuột */
  return h;
}
function slDCChi(ky, f, ng){
  var k = SLM.kt[ky], o = document.getElementById('sl-dc-chi'); if(!k || !o) return;
  var re = DC_MUC[ng+'|'+f] || DC_MUC[ng], x = re && k.kq.find(function(m){ return re.test(m.ten); });
  o.innerHTML = x ? slKTMuc(x, ng==='dnct' ? '' : SL_DC_PV, true) : '<div class="sl-bao vang">Chưa có mục kiểm tra chi tiết cho ô này — bấm 🔍 Kiểm lại.</div>';
  o.scrollIntoView({block:'nearest'});
}
/* chạy kiểm tra 1 tháng — chỉ đọc, không sửa dữ liệu; lưu kết quả vào SLM.kt[ky] (lên Drive cùng chỉ mục) */
function slKTDsTo(B, them){   /* 3.108 (anh chốt): nạp cả 2 danh sách tổ để rà soát lẫn nhau — chỉ báo, không sửa nguồn. Không so dư nợ / số tổ viên (DSTO không cùng thời điểm với Mẫu 31: số thật T9 lệch 139 tổ) */
  var co = B.co, ds = co.dsto, tt = co.tt, hs = B.hsTen || 'Mẫu 31'; if(!ds) return;
  var mon = {}, dvMon = {}, D = {}, TT = {}, tenKH = {}, thanh = {};
  (co.hstd||[]).forEach(function(o){ if(o.kh && o.ten && !tenKH[o.kh]) tenKH[o.kh] = o.ten; if(!o.to || o.to===TO_GIA) return;
    if((o.dn||0)>0) mon[o.to] = (mon[o.to]||0)+1; if(o.dv && !dvMon[o.to]) dvMon[o.to] = String(o.dv); (thanh[o.to] = thanh[o.to] || []).push(o.ten||''); });
  ds.forEach(function(o){ D[o.to] = o; }); (tt||[]).forEach(function(o){ TT[o.to] = o; });
  var tenTo = function(m){ return tenHoaDau(String((D[m] && D[m].toTen) || (TT[m] && TT[m].toTen) || '').replace(/^(ông|bà|ong|ba)\.?\s+/i, '')); };
  var bo = function(x){ return slChuan(String(x||'').replace(/^(ông|bà|ong|ba)\.?\s+/i, '')); };
  var dk = function(L){ return L.length ? 'canh' : ''; };
  if(tt){ var a = []; Object.keys(mon).forEach(function(m){ if(!TT[m]) a.push([m, tenTo(m), D[m] ? String(D[m].tenDiem||'').trim() : '', mon[m]]); });
    them(6, 'Tổ có món ('+hs+') có trong Thông tin tổ trưởng', !a.length, a.length ? a.length+' tổ thiếu — app lấy điểm GD theo Danh sách tổ' : 'đủ', a.length ? 'File hệ thống xuất thiếu; tổ vẫn lên đúng điểm GD theo Danh sách tổ.' : '', ['Mã tổ', 'Tổ trưởng', 'Điểm GD (Danh sách tổ)', 'Món còn dư nợ'], a, dk(a)); }
  var b = []; Object.keys(mon).forEach(function(m){ if(!D[m]) b.push([m, tenTo(m), TT[m] ? String(TT[m].tenDiem||'').trim() : '', mon[m]]); });
  if(ds.some(function(o){ return o.cccd!==undefined; })){   /* 3.202: Danh sách tổ hệ thống — nguồn thống nhất CCCD, TK 104 tổ trưởng → so với Mã CIF TT (Mẫu 31) */
    var cif = {}; (co.hstd||[]).forEach(function(o){ if(o.to && o.ttKH && !cif[o.to]) cif[o.to] = o.ttKH; });
    var l = [], f = []; Object.keys(mon).forEach(function(m){ var x = D[m]; if(!x) return;
      if(cif[m] && x.ttKH && cif[m]!==x.ttKH) l.push([m, tenTo(m), x.ttKH, cif[m]]);
      var k = [String(x.cccd||'').length<9 && 'CCCD', !x.ncap && 'ngày cấp', !/^\d{10}$/.test(x.tk104||'') && 'TK 104'].filter(Boolean); if(k.length) f.push([m, tenTo(m), x.ttKH||'', k.join(', ')]); });
    them(6, 'Tổ trưởng trên Danh sách tổ khớp Mã CIF TT ('+hs+')', !l.length, l.length ? l.length+' tổ lệch' : 'khớp', l.length ? 'App lấy CCCD, TK 104 theo Mẫu 31 cho tổ lệch — kiểm lại tổ trưởng trên hệ thống.' : '', ['Mã tổ', 'Tổ trưởng', 'Mã KH (Danh sách tổ)', 'Mã CIF TT ('+hs+')'], l, dk(l));
    them(6, 'Danh sách tổ đủ CCCD · ngày cấp · TK 104 tổ trưởng', !f.length, f.length ? f.length+' tổ chưa đủ' : 'đủ', '', ['Mã tổ', 'Tổ trưởng', 'Mã KH', 'Còn thiếu'], f, dk(f)); }
  them(6, 'Tổ có món ('+hs+') có trong Danh sách tổ', !b.length, b.length ? b.length+' tổ thiếu' : 'đủ', '', ['Mã tổ', 'Tổ trưởng', 'Điểm GD (Thông tin tổ trưởng)', 'Món còn dư nợ'], b, dk(b));
  var c = []; Object.keys(D).forEach(function(m){ if(!mon[m]) c.push([m, tenTo(m), 'Danh sách tổ']); }); Object.keys(TT).forEach(function(m){ if(!mon[m]) c.push([m, tenTo(m), 'Thông tin tổ trưởng']); });
  them(6, 'Tổ trong danh sách còn món dư nợ ('+hs+')', !c.length, c.length ? c.length+' tổ không còn món dư nợ' : 'khớp', c.length ? 'Thường là tổ đã giải thể / sáp nhập, hoặc tổ chỉ còn tiết kiệm.' : '', ['Mã tổ', 'Tổ trưởng', 'Có trong'], c, dk(c));
  if(tt){
    var d = [], e = [];
    Object.keys(D).forEach(function(m){ var x = D[m], y = TT[m]; if(!y) return;
      if(x.diem && y.diem && x.diem!==y.diem) d.push([m, tenTo(m), String(y.tenDiem||y.diem).trim(), String(x.tenDiem||x.diem).trim()]);
      var lt = bo(x.toTen)!==bo(y.toTen), ls = String(x.sdt||'').replace(/\D/g, '')!==String(y.sdt||'').replace(/\D/g, '') && x.sdt && y.sdt;
      if(lt || ls) e.push([m, tenHoaDau(y.toTen), tenHoaDau(x.toTen), y.sdt||'', x.sdt||'']); });
    them(6, 'Điểm GD: Thông tin tổ trưởng = Danh sách tổ', !d.length, d.length ? d.length+' tổ lệch' : 'khớp', '', ['Mã tổ', 'Tổ trưởng', 'Thông tin tổ trưởng', 'Danh sách tổ'], d);
    them(6, 'Tổ trưởng / SĐT: Thông tin tổ trưởng = Danh sách tổ', !e.length, e.length ? e.length+' tổ lệch' : 'khớp (so không phân biệt hoa thường, bỏ "Ông / Bà")', '', ['Mã tổ', 'Tên (TT tổ trưởng)', 'Tên (Danh sách tổ)', 'SĐT (TT)', 'SĐT (Danh sách tổ)'], e);
  }
  var f = [];
  Object.keys(D).forEach(function(m){ var h = dvMon[m]; if(!h) return; var a1 = toDvTuTen(D[m].dvTen), a2 = TT[m] ? String(TT[m].dv||'') : '';
    if((a1 && a1!==h) || (a2 && a2!==h)) f.push([m, tenTo(m), tdnHoi(h), a1 ? tdnHoi(a1) : '', a2 ? tdnHoi(a2) : '']); });
  them(6, 'Hội của tổ: '+hs+' (ĐVUT món) = Danh sách tổ'+(tt ? ' = Thông tin tổ trưởng' : ''), !f.length, f.length ? f.length+' tổ lệch — app theo '+hs : 'khớp', '', ['Mã tổ', 'Tổ trưởng', hs, 'Danh sách tổ', 'Thông tin tổ trưởng'], f);
  var g = [];
  Object.keys(D).forEach(function(m){ var x = String(D[m].toTen||'').replace(/^(ông|bà|ong|ba)\.?\s+/i, ''); if(!x || /[^\x00-\x7f]/.test(x)) return;
    var k = D[m].ttKH && tenKH[D[m].ttKH] && slChuan(tenKH[D[m].ttKH])===slChuan(x);
    if(!k && !(thanh[m]||[]).some(function(n){ return /[^\x00-\x7f]/.test(n) && slChuan(n)===slChuan(x); })) g.push([m, tenHoaDau(x), D[m].ttKH||'']); });
  them(6, 'Tên tổ trưởng không dấu tìm được tên có dấu ('+hs+')', !g.length, g.length ? g.length+' tổ chưa tìm được — app giữ tên không dấu, viết hoa đầu từ' : 'đủ', '', ['Mã tổ', 'Tên (không dấu)', 'Mã KH tổ trưởng'], g, dk(g));
}
function slKiemTra(ky, im){   /* im = tự kiểm ngầm (3.156): không khung chờ, lỗi không bật hộp */
  if(!slCoFileChinh(ky)) return im ? Promise.resolve() : bao('Tháng '+kyVN(ky)+' chưa có file Ⓐ chuẩn TW / Ⓑ chi tiết nào — nạp file trước rồi kiểm.', 5);   /* 3.90.1 · 3.91: file phụ / theo ngày chưa đủ để kiểm */
  batChay(!im, (im ? 'Đang tự kiểm tra ' : 'Đang kiểm tra tháng ')+kyVN(ky)+'…');
  if(!im) slBoXoa(ky);   /* 3.156: tự kiểm ngầm dùng bộ đã dựng (dữ liệu đổi thì bộ đã bị bỏ sẵn) — không xóa phần dựng sẵn */
  var kq = [], them = function(nhom, ten, ok, chu, chi, cot, ds, muc){
    var d = ds||[]; kq.push({nhom:nhom, ten:ten, kq:muc || (ok ? 'ok' : 'lech'), chu:chu||'', chi:chi||'', cot:cot||[], ds:d.slice(0, SL_KT_TOI_DA), n:d.length});
  };
  var truoc = kyLui(ky, -1), cuoi = tdnCuoiKy(ky), B, Bt = null;
  return slBo(ky).then(function(b){ B = b;
    return SLM.bang[slKhoa('hstd', truoc)] ? slBo(truoc).then(function(x){ Bt = x; }) : null;
  }).then(function(){
    var co = B.co, hs = B.hsTen;
    /* 1. đủ file */
    var thieu = SL_BAT_BUOC.filter(function(k){ return !slBBE(k, ky); });
    them(1, 'Đủ file bộ tháng ('+SL_BAT_BUOC.length+' loại: Mẫu 31, Dư nợ chi tiết, Danh sách tổ + BCDHTD 01.1, 01.2 + 4 LEN_31)', !thieu.length, thieu.length ? 'thiếu '+thieu.length+': '+thieu.map(function(k){ return slLoai(k).ten; }).join(', ') : 'đủ',
      (thieu.indexOf('hstd')>=0 && co.hstd) ? 'Chưa có Mẫu 31 — các phép so dùng tạm '+hs+'.' : '');
    /* 2. toàn vẹn từng file */
    var vd = [];
    SL_LOAI.forEach(function(L){
      if(L.ngay) return; var e = SLM.bang[slKhoa(L.k, ky)]; if(!e) return;
      if(e.bo && e.bo.sai) vd.push([L.ten, e.bo.sai+' dòng sai mã khóa — không lấy']);
      if(!e.soDong) vd.push([L.ten, 'file đúng mẫu nhưng 0 dòng']);
      if(e.ngay && e.ngay!==cuoi) vd.push([L.ten, 'ngày số liệu '+ngayVNsl(e.ngay)+' không phải cuối tháng']);
      if(e.ngayXuat) vd.push([L.ten, 'xuất ngày '+ngayVNsl(e.ngayXuat)+', sau ngày số liệu — có thể lẫn phát sinh sau chốt']);
      if(e.nguonKy==='anh chọn') vd.push([L.ten, 'kỳ do anh chọn (trong file và tên file không có ngày)']);
      if(slLaHS(L.k) && e.bo && e.bo.trung && !e.ban) vd.push([L.ten, 'nạp ở bản cũ (dòng lặp đã gộp) — nạp lại file']);
    });
    them(2, 'Toàn vẹn các file', !vd.length, vd.length ? vd.length+' lưu ý' : 'không có dòng sai mã, đủ dòng, ngày số liệu đúng cuối tháng', '', ['File', 'Lưu ý'], vd, vd.length ? 'canh' : '');
    /* 3, 4, 6: các phép đối chiếu sẵn có */
    slDoiChieu(B).forEach(function(x){
      var nhom = /tháng trước/.test(x.ten) ? 4 : /Mã thôn|danh sách tổ trưởng|thiếu tên/.test(x.ten) ? 6 : 3;
      them(nhom, x.ten, x.ok, x.chu, x.chi);
    });
    return nhuongMay().then(function(){   /* 3.648: nhường máy sau phép đối chiếu sẵn có */
    /* 3.90: Mẫu 7 bỏ khỏi tham chiếu (anh chốt). Số chuẩn TW khớp nhau (7) · Mẫu 31 ↔ số chuẩn TW (8) · KHĐ, tổ trưởng (3) */
    slKTTW(ky, B, them);
    slKTDsTo(B, them);   /* 3.108: Thông tin tổ trưởng ↔ Danh sách tổ (DSTO) ↔ Mẫu 31 */
    tvKiem(B, them);   /* 3.201: thành viên tổ ↔ Mẫu 01/TV (TƯ) — cần cho ra khỏi tổ */
    return nhuongMay().then(function(){   /* 3.648: nhường máy giữa 2 nửa phép kiểm (bộ cỡ thật khóa máy ~1 s liền) */
    /* 4b. món đang vay tháng trước nhưng tháng này không còn dòng nào (Mẫu 31 giữ cả món tất toán trong năm) */
    if(Bt && Bt.hsTen==='Mẫu 31' && hs==='Mẫu 31'){
      var mat = [];
      Bt.co.hstd.forEach(function(o){ if(o.ku && (o.dn||0)>0 && !B.mon[o.ku]) mat.push([o.ku, o.kh||'', o.ten||'', o.dn||0]); });
      them(4, 'Món đang vay '+kyVN(truoc)+' còn có ở '+kyVN(ky), !mat.length, mat.length ? mat.length+' món không còn dòng nào (không có dòng tất toán)' : 'đủ', mat.length ? 'Mẫu 31 giữ cả món tất toán trong năm — món biến mất cần kiểm trên hệ thống (sang năm mới thì bình thường).' : '',
        ['Số KU', 'Mã KH', 'Họ tên', 'Dư nợ '+kyVN(truoc)], mat, mat.length ? 'canh' : '');
    } else if(SLM.bang[slKhoa('hstd', ky)]) them(4, 'So với tháng trước', true, 'chưa có Mẫu 31 '+kyVN(truoc)+' — bỏ qua', '', null, null, 'bo');
    /* 5. 3.121: Mẫu 31 ↔ Dư nợ chi tiết cùng kỳ — số món, khách, dư nợ, số dư 105; danh sách món lệch (chỉ báo, không sửa) */
    if(co.dnct && co.hstd && hs==='Mẫu 31'){
      var DN = co.dnct;
      if(!DN.length || DN[0].dn===undefined) them(5, 'Mẫu 31 ↔ Dư nợ chi tiết', true, 'file Dư nợ chi tiết nạp ở bản 3.120 chưa lưu số tiền — nạp lại file để đối chiếu', '', null, null, 'bo');
      else {
        var coMon = function(rows, lap){ var kh = {}; rows.forEach(function(o){ if(o.ku && o.kh) kh[o.kh] = 1; }); var r = rows.filter(function(o){ return kh[o.kh]; }), l = (lap||[]).filter(function(o){ return kh[o.kh]; }); return [r, l]; };   /* chỉ khách có món vay — Dư nợ chi tiết không có khách chỉ gửi tiết kiệm */
        var xA = coMon(co.hstd, B.lap), xB = coMon(DN, B.lapDn), tA = slTong('hstd', xA[0], xA[1]), tB = slTong('dnct', xB[0], xB[1]), mA = {}, mB = {}, ds6 = [];
        co.hstd.forEach(function(o){ if(o.ku) mA[o.ku] = o; }); DN.forEach(function(o){ if(o.ku) mB[o.ku] = o; });
        Object.keys(mA).forEach(function(k){ var a = mA[k], x = mB[k]; if(!x){ if((a.dn||0)>0) ds6.push([k, a.kh||'', a.ten||'', a.dn||0, '(không có)', a.dn||0]); return; }
          if(Math.abs((a.dn||0)-(x.dn||0))>0.5) ds6.push([k, a.kh||'', a.ten||'', a.dn||0, x.dn||0, (a.dn||0)-(x.dn||0)]); });
        Object.keys(mB).forEach(function(k){ var x = mB[k]; if(!mA[k] && (x.dn||0)>0) ds6.push([k, x.kh||'', x.ten||'', '(không có)', x.dn||0, -(x.dn||0)]); });
        var cs = [['món', tA.mon, tB.mon], ['khách có món', tA.kh, tB.kh], ['dư nợ', tA.dn, tB.dn], ['số dư 105 (khách có món)', tA.t105, tB.t105]], lch = cs.filter(function(c){ return Math.abs((c[1]||0)-(c[2]||0))>0.5; });
        them(5, 'Mẫu 31 ↔ Dư nợ chi tiết '+kyVN(ky), !lch.length && !ds6.length,
          cs.map(function(c){ var f = c[0]==='món' || c[0]==='khách có món' ? function(v){ return String(v||0); } : tdnTien; return c[0]+' '+f(c[1])+(Math.abs((c[1]||0)-(c[2]||0))>0.5 ? ' ≠ '+f(c[2]) : ' ✓'); }).join(' · ')+(ds6.length ? ' · '+ds6.length+' món lệch' : ''),
          ds6.length || lch.length ? 'Số liệu chính là Mẫu 31; Dư nợ chi tiết chỉ tham chiếu số TK 105 + điểm GD — lệch thì xem lại 2 file có cùng ngày số liệu không.' : '', ['Số KU', 'Mã KH', 'Họ tên', 'Mẫu 31', 'Dư nợ CT', 'Chênh'], ds6);
      }
    }
  var xg = {}, xd = []; (co.hstd || []).forEach(function(o){ if(o.tenXaGoc===undefined) return; var k = o.xa+'|'+o.tenXaGoc; if(!xg[k]){ xg[k] = [o.xa, o.tenXa, o.tenXaGoc || '(trống)', 0]; xd.push(xg[k]); } xg[k][3]++; });
  them(6, 'Tên xã trên Mẫu 31 = tên chuẩn theo mã xã', !xd.length, xd.length ? xd.length+' cặp mã xã · tên khác chuẩn ('+xd.reduce(function(a, x){ return a+x[3]; }, 0)+' dòng) — app đã dùng tên chuẩn' : 'khớp',
    xd.length ? 'Trong lúc hệ thống gộp điểm GD, cột Tên xã có thể ghi "… Vay trực tiếp". App lấy tên theo mã xã: File Tổ trưởng → Mẫu 31 (đa số) → danh mục ⚙ Cài đặt. Hết chênh = Mẫu 31 đã chuẩn lại.' : '',
    ['Mã xã', 'Tên chuẩn (app dùng)', 'Tên trên Mẫu 31', 'Số dòng'], xd, xd.length ? 'canh' : '');   /* 3.470 */
    return (co.hstd && co.dsto ? toNap(ky).then(function(K){ slKTAp(K, them); }).catch(function(er){ console.warn('Chưa kiểm được ấp / điểm GD', er); }) : null);   /* 3.401 QT-C-10 / 11 */
    }); });
  }).then(nhuongMay).then(function(){   /* 3.648: nhường trước bảng đối chiếu chéo (slDCTinh) */
    var dem = {ok:0, lech:0, canh:0};
    kq.forEach(function(x){ if(dem[x.kq]!==undefined) dem[x.kq]++; });
    SLM.kt[ky] = {luc:new Date().toISOString(), ban:APP_BAN, dau:slDauKy(ky), kq:kq, dem:dem, dc:slDCTinh(B)};   /* 3.90.1: bảng đối chiếu chéo */
    return slLuuMeta();
  }).then(function(){ tatChay(); var g = slDanhGia(ky); if(!im) bao('Kiểm tra kỳ '+kyVN(ky)+': '+(g.dat ? '✅ Đạt' : 'chưa Đạt')+'.', 3); if(nganHienTai===7 && (!im || D.cauHinh.slTab==='nap')) veSoLieu();   /* tự kiểm ngầm: chỉ vẽ lại khi đang ở tab Nạp & KT (không làm mất thẻ đang xem ở tab khác) */
    if(SLM.bang[slKhoa('k37', ky)] || SLM.bang[slKhoa('k38', ky)]) return ktKiemTra(ky, im);   /* 3.146: 1 nút kiểm cả file KTGS cùng kỳ */ })
    .catch(function(er){ tatChay(); if(im){ console.warn('Tự kiểm lỗi', ky, er); bao('Chưa tự kiểm được '+kyVN(ky)+' — bấm 🔍 Kiểm tra lại.', 4); } else baoLoi('Kiểm tra lỗi: '+(er && er.message || er)); });
}

/* danh mục mã rút từ bộ kỳ: địa bàn, ĐVUT, chương trình, nguồn vốn → Mã NĐT (anh đặt tên NĐT) */
function slDanhMucHTML(B){
  var co = B.co, nguon = {}, ct = {}, dv = {}, diem = {};
  (co.tdn||co.hstd||[]).forEach(function(o){
    var n = SL_NGUON[o.nguon] || (o.nguon ? 'Nguồn '+o.nguon : '?'), d = o.ndt||'';
    nguon[n] = nguon[n]||{}; nguon[n][d] = (nguon[n][d]||0)+(o.dn||0);
    if(o.ct){ ct[o.ct] = ct[o.ct] || {ten:o.ctVT||o.ctTen||'', dn:0}; ct[o.ct].dn += (o.dn||0); }
  });
  (co.tt||[]).forEach(function(o){ dv[o.dv] = (dv[o.dv]||0)+1; var k = (o.tenDiem||'')+(o.ngayGD ? ' (ngày '+o.ngayGD+')' : ''); diem[k] = (diem[k]||0)+1; });
  var h = '<details class="sl-dm"><summary>Danh mục mã của kỳ (nguồn vốn, chương trình, hội, điểm giao dịch)</summary>';
  h += '<div class="sl-dm-khoi"><b>Nguồn vốn → Mã NĐT</b>'+Object.keys(nguon).map(function(n){
    return '<div>'+coChuHTML(n)+': '+Object.keys(nguon[n]).map(function(d){
      return (d ? '<span class="sl-ndt">'+coChuHTML(d)+' <input value="'+coChuHTML(SLM.ndt[d]||'')+'" placeholder="tên gọi…" data-lenh="nkt.ndt" data-su="change" data-a="'+d+'"></span>' : 'không mã')+' '+tdnTr(nguon[n][d]); }).join(' · ')+'</div>'; }).join('')+'</div>';
  h += '<div class="sl-dm-khoi"><b>Chương trình</b>'+Object.keys(ct).sort().map(function(k){ return '<span class="sl-chip">'+k+' '+coChuHTML(ct[k].ten.trim())+' · '+tdnTr(ct[k].dn)+'</span>'; }).join('')+'</div>';
  if(Object.keys(dv).length) h += '<div class="sl-dm-khoi"><b>Tổ theo hội</b>'+Object.keys(dv).sort().map(function(k){ return '<span class="sl-chip">'+coChuHTML(tdnHoi(k))+' '+dv[k]+' tổ</span>'; }).join('')+'</div>';
  if(Object.keys(diem).length) h += '<div class="sl-dm-khoi"><b>Điểm giao dịch</b>'+Object.keys(diem).sort().map(function(k){ return '<span class="sl-chip">'+coChuHTML(k)+' · '+diem[k]+' tổ</span>'; }).join('')+'</div>';
  return h+'</details>';
}
function slMoO(loai, ky){
  var e = SLM.bang[slKhoa(loai, ky)]; if(!e) return;
  var L = slLoai(loai), t = e.tong||{};
  moHop('<div class="hop-tit">'+coChuHTML(L.ten)+' · '+slKyChu(ky)+'</div>'+
    '<div class="hop-phu">File: '+slTenHTML(e)+' · ngày số liệu '+ngayVNsl(e.ngay)+' (theo '+coChuHTML(e.nguonKy||'')+')'+(e.ngayXuat ? ' · xuất ngày '+ngayVNsl(e.ngayXuat) : '')+' · sheet '+coChuHTML(e.sheet||'')+', tên cột ở dòng '+(e.hang||'')+
    ' · nạp '+(e.luc ? ngayVNsl(e.luc.slice(0,10)) : '')+(e.choDay ? ' · ☁ chờ lên Drive' : ' · ☁ đã lên Drive')+'</div>'+
    (L.bo ? '<div class="sl-bao vang">⛔ '+coChuHTML(L.bo)+'</div>' : '')+
    (e.kiemNgay ? '<div class="sl-bao vang">⚠ Bản này chuyển từ bản cũ, ngày số liệu tạm lấy cuối tháng — anh kiểm, sai thì bấm 📅 Đổi ngày.</div>' : '')+
    '<div class="sl-tom">'+slTomDong(L, e)+'</div>'+
    (function(){ if(!L.tuy || String(ky).length!==7) return ''; var nd = slCacNgay(loai, ky); if(!nd.length) return '';   /* 3.135: ô tháng còn bản theo ngày → mở / xóa từng bản riêng, không đụng bản cuối tháng */
      return '<div class="nhan-nhom">Bản theo ngày trong tháng ('+nd.length+') — bấm để xem / xóa riêng</div><div class="sl-tom">'+nd.map(function(x){ return '<div class="sl-ngay-dong" data-lenh="nkt.moO" data-dong="1" data-a="'+loai+'" data-b="'+x.ky+'">'+slTomDong(L, x)+'</div>'; }).join('')+'</div>'; })()+
    '<div class="hang-nut">'+(e.goc ? '<button class="nho" data-lenh="nkt.moGoc" data-a="'+e.goc+'">☁ Mở file gốc trên Drive</button>' : '')+
    '<button class="nho" data-lenh="nkt.taiGoc" data-a="'+loai+'" data-b="'+ky+'" title="Tải về máy bản sao file Excel gốc (để dùng việc khác)">⬇ Tải file gốc</button>'+   /* 3.90.1 */
    (L.ngay ? '<button class="nho" data-lenh="nkt.doiNgay" data-dong="1" data-a="'+loai+'" data-b="'+ky+'">📅 Đổi ngày</button>' : '')+
    (L.bo ? '' : '<button class="nho" data-lenh="nkt.thayO" data-dong="1" data-a="'+loai+'" data-b="'+ky+'" title="Chọn file mới — phải đúng loại, đúng kỳ của ô này">🔁 Thay file</button>')+   /* 3.90 · 3.91: tháng chốt thì ẩn */
    '<button class="nho" data-lenh="nkt.xoa" data-dong="1" data-a="'+loai+'" data-b="'+ky+'">🗑 Xóa '+(String(ky).length>7 ? 'bản ngày '+ngayVNsl(ky) : 'ô này')+'</button>'+
    '<button class="nho chinh" data-lenh="hop.dong">Đóng (Esc)</button></div>', true);
}
function slMoGoc(id){ window.open('https://drive.google.com/file/d/'+id+'/view', '_blank'); }
/* 3.87: ô tháng của loại theo ngày → danh sách các ngày đã nạp */
function slMoNgay(loai, thang){
  var L = slLoai(loai), ds = slCacNgay(loai, thang).reverse();
  moHop('<div class="hop-tit">'+coChuHTML(L.ten)+' · '+kyVN(thang)+'</div>'+
    '<div class="hop-phu">Mỗi ngày nạp là một bản riêng, giữ nguyên như file. Muốn biết số hiện tại thì xem ngày mới nhất; số chốt tháng xem Mẫu 31.</div>'+
    '<div class="sl-tom">'+ds.map(function(e){ return '<div class="sl-ngay-dong" data-lenh="nkt.moO" data-dong="1" data-a="'+loai+'" data-b="'+e.ky+'">'+slTomDong(L, e)+'</div>'; }).join('')+'</div>'+
    '<div class="hang-nut"><button class="nho" data-lenh="nkt.napMot" data-dong="1" data-a="'+loai+'" data-b="'+thang+'">+ Nạp ngày khác</button><button class="nho chinh" data-lenh="hop.dong">Đóng (Esc)</button></div>', true);
}
function slDoiNgay(loai, ky){
  var e = SLM.bang[slKhoa(loai, ky)]; if(!e) return;
  moHop('<div class="hop-tit">📅 Đổi ngày số liệu</div><div class="hop-phu">'+coChuHTML(slLoai(loai).ten)+' · file '+slTenHTML(e)+'. Chỉ đổi ngày ghi nhận, dữ liệu giữ nguyên.</div>'+
    '<div class="o"><label>Ngày số liệu</label><input id="sl-dn" type="date" value="'+ky+'"></div>'+
    '<div class="hang-nut"><button class="nho" data-lenh="hop.dong">Thôi</button><button class="nho chinh" data-lenh="nkt.doiNgayGhi" data-a="'+loai+'" data-b="'+ky+'">✓ Ghi</button></div>');
}
function slDoiNgayGhi(loai, ky){
  var moi = (document.getElementById('sl-dn')||{}).value || '', e = SLM.bang[slKhoa(loai, ky)];
  if(!/^\d{4}-\d{2}-\d{2}$/.test(moi)) return bao('Anh chọn ngày.', 3);
  if(!e) return dongHop();
  if(moi===ky){ delete e.kiemNgay; e.nguonKy = 'anh chọn'; e.luc = new Date().toISOString(); dongHop(); slLuuMeta(); bao('Đã xác nhận ngày '+ngayVNsl(moi)+'.', 3); return veSoLieu(); }
  if(SLM.bang[slKhoa(loai, moi)]) return bao('Ngày '+ngayVNsl(moi)+' đã có bản khác — xóa bản đó trước.', 5);
  dongHop(); batChay(true, 'Đang đổi ngày…');
  slDoiKhoa(loai, ky, loai, moi, {nguonKy:'anh chọn', kiemNgay:false}).then(function(){ tatChay(); var m = SLM.bang[slKhoa(loai, moi)]; if(m) delete m.kiemNgay; slLuuMeta(); bao('Đã đổi sang ngày '+ngayVNsl(moi)+'.', 4); veSoLieu(); })
    .catch(function(er){ tatChay(); baoLoi('Đổi ngày lỗi: '+(er && er.message || er)); });
}

/* ---------- 12. NẠP: cả bộ / từng file ---------- */
var SL_NAP = [];
function slChonFile(ham){
  var i = document.createElement('input'); i.type = 'file'; i.accept = '.xlsx,.xls,.xlsm,.csv'+(typeof KQPDF!=='undefined' ? ',.pdf' : '');   /* 3.566: + PDF hệ thống (KQGD, CLT02 — js/99b) */ i.multiple = !!ham.nhieu;
  i.onchange = function(){ var f = Array.prototype.slice.call(i.files||[]); if(f.length) ham(f); };
  i.click();
}
function slNapBo(){
  var ham = function(files){ slDocNhieu(files); };
  ham.nhieu = true; slChonFile(ham);
}
var SL_SONG_SONG = 2;   /* K1: số file đọc cùng lúc (2 — Mẫu 31 ~6 MB mỗi file tốn vài trăm MB bộ nhớ khi đọc) */
function slSoLuong(n){ var c = (navigator.hardwareConcurrency||2)-1; return Math.max(1, Math.min(SL_SONG_SONG, c, n)); }
function slDocNhieu(files){
  (function(){
    SL_NAP = []; batChay(true, 'Đang đọc '+files.length+' file Excel…');
    moHop('<div class="hop-tit">📥 Nạp cả bộ — đang đọc</div><div class="hop-phu" id="sl-tien">0/'+files.length+' file…</div>', true);
    /* 3.201: bỏ nhận file danh mục tổ — Sao kê TK 104 / 105, Mẫu 01/TV đọc như các file số liệu khác
       K1 (28/11): đọc song song tối đa SL_SONG_SONG file (mỗi file 1 luồng nền); thứ tự kết quả giữ đúng thứ tự file chọn */
    var kq = new Array(files.length), xong = 0, ke = 0, n = slSoLuong(files.length);
    var mot = function(){ if(ke>=files.length) return Promise.resolve(); var i = ke++, f = files[i];
      return slDocFile(f).then(function(r){ kq[i] = r; }, function(er){ kq[i] = {file:f, ten:f.name, kich:f.size, canhBao:[], loi:'Không đọc được: '+(er && er.message || er)}; }).then(function(){
        xong++; var e = document.getElementById('sl-tien'); if(e) e.textContent = xong+'/'+files.length+' file — vừa đọc '+f.name; return mot(); }); };
    var luong = []; for(var j = 0; j<n; j++) luong.push(mot());
    Promise.all(luong).then(function(){ SL_NAP = kq.filter(Boolean); tatChay();
      if(SL_NAP.length) slXemTruoc(); else dongHop(); });
  })();
}
/* trạng thái 1 file trong bảng xem trước */
function slTrangThai(kq){
  if(kq.loi) return {lop:'loi', chu:kq.loi, ghi:false};
  if(!kq.ky) return {lop:'vang', chu:kq.canKhai ? '⚠ Cần khai ngày: trong file không ghi ngày số liệu — anh chọn '+(slChonNgay(kq.loai) ? 'ngày' : 'kỳ')+' ở ô Kỳ'+(kq.goiYTen ? ' (tên file gợi ý '+ngayVNsl(kq.goiYTen)+')' : '')+'.'
    : 'Không thấy ngày trong file — anh chọn '+(slLaNgay(kq.loai) ? 'ngày' : 'kỳ')+'.', ghi:false};   /* 3.143 */
  var cu = SLM.bang[slKhoa(kq.loai, kq.ky)];
  var trung = Object.keys(SLM.bang).map(function(k){ return SLM.bang[k]; }).find(function(e){ return e.hash && e.hash===kq.hash; });
  if(trung) return {lop:'vang', chu:trung.ky!==kq.ky && trung.loai===kq.loai ? 'File này đã nạp trước đây vào ô KHÁC: '+slKyChu(trung.ky)+' (có thể vào nhầm do đọc sai ngày). Lần này đọc là '+slKyChu(kq.ky)+' — tích để nạp vào ô đúng, rồi xóa bản ở '+slKyChu(trung.ky)+'.'
    : 'File này đã nạp ('+slLoai(trung.loai).ten+' '+slKyChu(trung.ky)+') — tích nếu vẫn muốn nạp lại.', ghi:false};   /* 3.135 */
  if(cu) return {lop:'vang', chu:'Ô '+slKyChu(kq.ky)+' đã có (nạp '+ngayVNsl((cu.luc||'').slice(0,10))+', '+cu.soDong+' dòng) — tích để THAY, bản cũ vào thùng rác Drive.', ghi:false};
  var cb = kq.canhBao.concat(kq.canKhai ? ['Ngày số liệu do anh khai (trong file không ghi).'] : []);   /* 3.143 */
  var cap = slCapLech(kq.loai, slNgaySo({ky:kq.ky, ngay:kq.ngay})); if(cap) cb = cb.concat([cap]);   /* 3.400 */
  if(kq.loai==='hstd') cb = [(kq.mau31Moi ? '✓ Mẫu 31 mới — ' : '⚠ Mẫu 31 cũ (thiếu TK 105 / điểm GD) — ')+'đọc được '+(kq.so105||0)+' khách có sổ 105, '+(kq.soTo||0)+' tổ.'].concat(cb);   /* 3.698: báo đọc đủ 105 + tổ */
  return {lop:'ok', chu:cb.length ? cb.join(' ') : 'Đọc đúng.', ghi:true};
}
function slXemTruoc(){
  var dong = SL_NAP.map(function(kq, i){
    var tt = slTrangThai(kq), coDL = !kq.loi && !!kq.rows;
    var bo = kq.bo ? ['trong','tieuDe','tong','ky','sai'].filter(function(k){ return kq.bo[k]; }).map(function(k){ return kq.bo[k]+' '+SL_BO_CHU[k]; }).join(', ') : '';
    var lap = kq.bo && kq.bo.trung ? '+ '+kq.bo.trung+' dòng lặp giữ riêng' : '';
    return '<tr class="sl-xt-'+tt.lop+'"><td><input type="checkbox" class="sl-tich" data-i="'+i+'"'+(tt.ghi?' checked':'')+(coDL && kq.ky ? '' : ' disabled')+'></td>'+
      '<td class="sl-xt-ten" title="'+coChuHTML(kq.ten)+'">'+coChuHTML(kq.ten)+'<small>'+(kq.kich ? kichCo(kq.kich) : '')+(kq.sheet ? ' · sheet '+coChuHTML(kq.sheet)+', cột ở dòng '+kq.hang : '')+'</small>'+(coDL && kq.loai && kq.ky ? '<small class="sl-ten-moi">→ lưu tên '+coChuHTML(slTenGoc({loai:kq.loai, ky:kq.ky, ngay:kq.ngay, tenFile:kq.ten}))+'</small>' : '')+'</td>'+
      '<td><select data-lenh="nkt.doiLoai" data-su="change" data-a="'+i+'"><option value="">— chọn —</option>'+SL_LOAI.filter(function(L){ return !L.bo && !L.an; }).map(function(L){ return '<option value="'+L.k+'"'+(kq.loai===L.k?' selected':'')+'>'+coChuHTML(L.ten)+'</option>'; }).join('')+'</select></td>'+
      '<td><input type="'+(slChonNgay(kq.loai) ? 'date' : 'month')+'" value="'+((slTuy(kq.loai) ? kq.ngay : kq.ky)||'')+'" data-lenh="nkt.doiKy" data-su="change" data-a="'+i+'"><small>'+(kq.nguonKy ? 'theo '+coChuHTML(kq.nguonKy==='anh chọn' && kq.canKhai ? 'anh khai' : kq.nguonKy) : '')+'</small>'+
        (kq.canKhai && !kq.ky && kq.goiYTen ? '<button class="sl-goi-y" data-lenh="nkt.goiYKy" data-a="'+i+'" data-b="'+slGoiYKy(kq)+'" title="Ngày trên tên file (thường là ngày xuất) — chỉ dùng khi anh chắc đúng là ngày số liệu">Tên file: '+ngayVNsl(kq.goiYTen)+' — dùng</button>' : '')+'</td>'+
      '<td>'+(coDL ? kq.rows.length+' dòng'+(bo ? '<small>bỏ '+bo+'</small>' : '')+(lap ? '<small>'+lap+'</small>' : '') : '')+'</td>'+
      '<td>'+(coDL ? coChuHTML(slTomTat(kq.loai, kq.tong)) : '')+'</td>'+
      '<td class="sl-xt-tt">'+coChuHTML(tt.chu)+'</td></tr>';
  }).join('');
  moHop('<div class="hop-tit">📥 Nạp cả bộ — xem trước</div>'+
    '<div class="hop-phu">App đọc từng file: nhận loại theo nội dung (biểu TW theo tiêu đề + hàng mốc cột, file khác theo các cột), kỳ theo ngày <b>trong file</b>; file không ghi ngày → anh khai ở ô Kỳ (tên file chỉ gợi ý). Ngày cuối tháng vào ô tháng; Mẫu 31 / file TW xuất giữa tháng vào ô theo ngày; Mẫu 10 luôn theo ngày. Nạp 1 bộ của 1 tháng hay 1 loại nhiều tháng đều được. Anh sửa loại / kỳ nếu cần, tích file muốn ghi nhận.</div>'+
    '<div class="sl-xt-cuon"><table class="sl-xt"><thead><tr><th></th><th>File</th><th>Loại</th><th>Kỳ</th><th>Dòng lấy</th><th>Tổng</th><th>Kiểm tra</th></tr></thead><tbody>'+dong+'</tbody></table></div>'+
    '<div class="hang-nut"><button class="nho" data-lenh="hop.dong">Thôi</button><button class="nho chinh" data-lenh="nkt.ghiDaTich">✓ Ghi nhận các file đã tích</button></div>', true);
}
function slDoiLoai(i, k){ var kq = SL_NAP[i]; if(!kq || !kq.sheets) return; slPhanTich(kq, k||''); slXemTruoc(); }
function slDoiKy(i, v){
  var kq = SL_NAP[i]; if(!kq) return;
  if(slTuy(kq.loai)){ if(!/^\d{4}-\d{2}-\d{2}$/.test(v||'')) return; if(kq.ngay!==v){ kq.ngay = v; kq.nguonKy = 'anh chọn'; } kq.ky = slKyTu(slLoai(kq.loai), v); return slXemTruoc(); }   /* 3.90 */
  if(slLaNgay(kq.loai)){ if(!/^\d{4}-\d{2}-\d{2}$/.test(v||'')) return; kq.ky = v; if(kq.ngay!==v){ kq.ngay = v; kq.nguonKy = 'anh chọn'; } return slXemTruoc(); }   /* 3.87 */
  if(!/^\d{4}-\d{2}$/.test(v||'')) return;
  kq.ky = v; if(!kq.ngay || kq.ngay.slice(0,7)!==v){ kq.ngay = tdnCuoiKy(v); kq.nguonKy = 'anh chọn'; }
  slXemTruoc();
}
function slGhiDaTich(){
  var ds = Array.prototype.map.call(document.querySelectorAll('.sl-tich:checked'), function(c){ return SL_NAP[+c.getAttribute('data-i')]; })
    .filter(function(kq){ return kq && !kq.loi && kq.ky && kq.rows; });
  if(!ds.length) return bao('Chưa tích file nào đọc được.', 3);
  /* một ô chỉ một file */
  var ga = {}; for(var i=0;i<ds.length;i++){ var k = slKhoa(ds[i].loai, ds[i].ky); if(ga[k]) return bao('Có 2 file cùng ô '+slLoai(ds[i].loai).ten+' '+slKyChu(ds[i].ky)+' — bỏ tích một file.', 5); ga[k] = 1; }
  dongHop(); batChay(true, 'Đang ghi nhận '+ds.length+' file…');
  var xong = [];
  ds.reduce(function(p, kq, i){ return p.then(function(){ dangLam('Đang ghi nhận '+(i+1)+'/'+ds.length+': '+slLoai(kq.loai).ten.split(' · ')[0]+' '+slKyChu(kq.ky)+' (lưu máy → chờ lên Drive)…'); return slGhi(kq).then(function(t){ xong.push(t); }); }); }, Promise.resolve())   /* 3.136: tiến độ từng file */
  .then(function(){
    tatChay(); SL_NAP = []; SL_KY = ds.map(function(x){ return slThang(x.ky); }).sort().pop(); SL_LECH = 0;   /* 3.86: mở kỳ mới nhất vừa nạp */
    bao('Đã ghi nhận '+xong.length+' file: '+xong.join(' · ')+'.', 6);
    if(nganHienTai!==7) doiNgan(7); else veSoLieu(); slSauNap(ds);
  }).catch(function(e){ tatChay(); baoLoi('Ghi nhận lỗi: '+(e && e.message || e)); });
}
/* nạp từng file: anh chọn loại + kỳ trước, app đọc nội dung kiểm lần cuối */
function slNapMot(loai, ky){
  if(loai && slLoai(loai).bo) loai = '';
  var kyMd = ky || SL_KY || slKyMoi() || ngayISO(nay()).slice(0,7), laNgay = slChonNgay(loai || SL_LOAI[0].k);
  kyMd = laNgay ? (slTuy(loai || SL_LOAI[0].k) && kyMd.length===7 ? tdnCuoiKy(kyMd) : slNgayMacDinh(kyMd)) : slThang(kyMd);   /* 3.90: file TW / Mẫu 31 mặc định ngày cuối tháng */
  moHop('<div class="hop-tit">📄 Nạp từng file</div>'+
    '<div class="hop-phu">Anh chọn loại và ngày số liệu (file TW / Mẫu 31: ngày cuối tháng = số chốt tháng; Mẫu 10: ngày nạp), rồi chọn file. App vẫn đọc nội dung để kiểm: sai loại thì chặn, ngày trong file khác thì báo.</div>'+
    '<div class="o"><label>Loại file</label><select id="sl-m-loai" data-lenh="nkt.napMotLoai" data-su="change">'+SL_LOAI.filter(function(L){ return !L.bo && !L.an; }).map(function(L){ return '<option value="'+L.k+'"'+(L.k===loai?' selected':'')+'>'+coChuHTML(L.ten)+'</option>'; }).join('')+'</select></div>'+
    '<div class="o"><label id="sl-m-ky-nhan">'+(laNgay ? 'Ngày số liệu' : 'Kỳ')+'</label><input id="sl-m-ky" type="'+(laNgay ? 'date' : 'month')+'" value="'+kyMd+'"></div>'+
    '<div class="hang-nut"><button class="nho" data-lenh="hop.dong">Thôi</button><button class="nho chinh" data-lenh="nkt.napMotChon">Chọn file…</button></div>');
}
function slNapMotLoai(loai){   /* 3.87: đổi loại → ô kỳ đổi tháng ↔ ngày */
  var i = document.getElementById('sl-m-ky'), n = document.getElementById('sl-m-ky-nhan'); if(!i) return;
  var v = i.value, ngay = slChonNgay(loai);
  if(ngay && i.type!=='date'){ i.type = 'date'; i.value = slTuy(loai) ? tdnCuoiKy(slThang(v)) : slNgayMacDinh(v); }
  else if(!ngay && i.type==='date'){ i.type = 'month'; i.value = slThang(v); }
  if(n) n.textContent = ngay ? 'Ngày số liệu' : 'Kỳ';
}
function slNapMotChon(){
  var loai = document.getElementById('sl-m-loai').value, ky = document.getElementById('sl-m-ky').value;
  if(!slKyHopLe(loai, ky)) return bao(slChonNgay(loai) ? 'Anh chọn ngày số liệu.' : 'Anh chọn kỳ (tháng/năm).', 3);
  slChonFile(function(files){ slNapMotDoc(files[0], loai, ky); });
}
function slNapMotDoc(file, loai, ky){
  dongHop(); batChay(true, 'Đang đọc '+file.name+'…');
  slDocFile(file, loai).then(function(kq){ tatChay(); slKiemMot(kq, loai, ky); });
}
function slKiemMot(kq, loai, ky){
  SL_NAP = [kq];
  if(slChonNgay(loai) && String(ky||'').length===7) ky = kq.ngay || (slTuy(loai) ? tdnCuoiKy(ky) : slNgayMacDinh(ky));   /* 3.87: từ nút "đổi loại" (kỳ tháng) sang loại theo ngày */
  var L = slLoai(loai), h = '<div class="hop-tit">📄 '+coChuHTML(L.ten)+' · '+slKyChu(ky)+' — kiểm lần cuối</div><div class="hop-phu">'+coChuHTML(kq.ten)+'</div>';
  if(kq.loi){
    h += '<div class="sl-bao do">✕ '+coChuHTML(kq.loi)+'</div>'+
      '<div class="hang-nut"><button class="nho" data-lenh="hop.dong">Đóng</button>'+(kq.goiY ? '<button class="nho" data-lenh="nkt.docLai" data-a="'+kq.goiY+'" data-b="'+ky+'">Đổi sang “'+coChuHTML(slLoai(kq.goiY).ten)+'”</button>' : '')+'</div>';
    return moHop(h, true);
  }
  var trongFile = kq.trongFile ? kq.trongFile.slice(0,7) : '';
  if(slChonNgay(loai)){   /* 3.87: loại theo ngày — so NGÀY theo file (trong file / tên file) với ngày anh chọn · 3.90: cả file TW / Mẫu 31 */
    trongFile = kq.ngay || '';
    if(trongFile && trongFile!==ky){
      h += '<div class="sl-bao vang">⚠ Theo file ('+coChuHTML(kq.nguonKy||'')+') là ngày <b>'+ngayVNsl(trongFile)+'</b>, anh đang chọn <b>'+ngayVNsl(ky)+'</b>.</div>'+
        '<label class="nk-tich"><input type="radio" name="sl-ky-chon" value="'+trongFile+'" checked> Theo file: '+ngayVNsl(trongFile)+'</label>'+
        '<label class="nk-tich"><input type="radio" name="sl-ky-chon" value="'+ky+'"> Giữ ngày anh chọn: '+ngayVNsl(ky)+'</label>';
    } else { kq.ky = ky; if(kq.ngay!==ky){ kq.ngay = ky; kq.nguonKy = 'anh chọn'; } }
  } else if(trongFile && trongFile!==ky){
    h += '<div class="sl-bao vang">⚠ Trong file ghi ngày <b>'+ngayVNsl(kq.trongFile)+'</b> (kỳ '+kyVN(trongFile)+'), anh đang chọn kỳ <b>'+kyVN(ky)+'</b>.</div>'+
      '<label class="nk-tich"><input type="radio" name="sl-ky-chon" value="'+trongFile+'" checked> Theo file: '+kyVN(trongFile)+'</label>'+
      '<label class="nk-tich"><input type="radio" name="sl-ky-chon" value="'+ky+'"> Giữ kỳ anh chọn: '+kyVN(ky)+'</label>';
  } else {
    kq.ky = ky;
    if(!trongFile){ kq.ngay = (kq.ngay && kq.ngay.slice(0,7)===ky) ? kq.ngay : tdnCuoiKy(ky); kq.nguonKy = kq.nguonKy==='tên file' && kq.ngay.slice(0,7)===ky ? 'tên file' : 'anh chọn'; }
  }
  var cu = SLM.bang[slKhoa(loai, slTuy(loai) ? slKyTu(L, trongFile || ky) : (trongFile || ky))];
  h += '<div class="sl-tom"><div class="sl-tom-dong"><b>'+kq.rows.length+' dòng dữ liệu</b><small>'+coChuHTML(slTomTat(loai, kq.tong))+
    (kq.sheet ? ' · sheet '+coChuHTML(kq.sheet)+', tên cột ở dòng '+kq.hang : '')+'</small></div></div>'+
    (kq.canhBao.length ? '<div class="sl-bao vang">'+coChuHTML(kq.canhBao.join(' '))+'</div>' : '')+
    (cu ? '<div class="sl-bao vang">Ô này đã có (nạp '+ngayVNsl((cu.luc||'').slice(0,10))+', '+cu.soDong+' dòng) — ghi nhận sẽ THAY, bản cũ vào thùng rác Drive.</div>' : '')+
    '<div class="hang-nut"><button class="nho" data-lenh="hop.dong">Thôi</button><button class="nho chinh" data-lenh="nkt.ghiMot">✓ Ghi nhận</button></div>';
  moHop(h, true);
}
function slGhiMot(){
  var kq = SL_NAP[0]; if(!kq || kq.loi) return;
  var r = document.querySelector('input[name="sl-ky-chon"]:checked');
  if(r){ kq.ky = r.value;
    if(slChonNgay(kq.loai)){ if(kq.ngay!==kq.ky){ kq.ngay = kq.ky; kq.nguonKy = 'anh chọn'; } }
    else if(!kq.ngay || kq.ngay.slice(0,7)!==kq.ky){ kq.ngay = tdnCuoiKy(kq.ky); kq.nguonKy = 'anh chọn'; } }
  dongHop(); batChay(true, 'Đang ghi nhận…');
  slGhi(kq).then(function(t){ tatChay(); SL_NAP = []; SL_KY = slThang(kq.ky); bao('Đã ghi nhận '+t+'.', 4); if(nganHienTai!==7) doiNgan(7); else veSoLieu(); slSauNap([kq]); })
    .catch(function(e){ tatChay(); baoLoi('Ghi nhận lỗi: '+(e && e.message || e)); });
}
/* file sao kê đã nạp ở tab Tháng trước đây → đọc vào Số liệu (file cũ giữ nguyên) */
function slDocMucCu(id, loai, ky){
  var m = (D.duLieu||[]).find(function(x){ return x.id===id; }); if(!m) return;
  batChay(true, 'Đang lấy file '+(m.tenMoi||'')+'…');
  layNoiDung(m).then(function(b){
    if(!b){ tatChay(); return baoLoi('Không lấy được file (chưa nối Drive?).'); }
    var f = new File([b], m.tenMoi||m.tenCu||'file.xlsx', {type:b.type||''});
    tatChay(); slNapMotDoc(f, loai, ky);
  });
}
/* 3.346 (K3): xóa / làm mới / thay ô / tải gốc / tìm rác số liệu — chuyển nguyên văn từ 22i-tong-hop.js (thao tác ghi kho) */
/* ---------- 3.90: XÓA cả bộ tháng / LÀM MỚI toàn bộ số liệu (chỉ phần Số liệu; Drive vào thùng rác, lấy lại được 30 ngày) ---------- */
function slXoaCacO(khoa){
  var ids = [], luc = new Date().toISOString();
  khoa.forEach(function(k){
    var e = SLM.bang[k]; if(!e) return;
    ids = ids.concat([e.goc, e.dl], String(e.cuGoc||'').split(','), String(e.cuDl||'').split(','));
    SLM.xoa[k] = luc; delete SLM.bang[k]; slBoXoa(e.ky);
    xoaFile(slIDB(e.loai, e.ky)); xoaFile('sl_g_'+e.loai+'_'+e.ky);
  });
  TO_KS = {}; TO_K = null; TH_K = null; SL_BO = {}; TH_KS = {};
  return ids.filter(Boolean);
}
function slXoaThang(thang){
  var ks = Object.keys(SLM.bang).filter(function(k){ return slThang(SLM.bang[k].ky)===thang; });
  if(!ks.length) return bao('Tháng '+kyVN(thang)+' chưa có file nào.', 3);
  var chot12 = /-12$/.test(thang) ? '⚠ Tháng 12 là số liệu chốt sổ tổ viên 31/12 (Mẫu 31 + 01/TV) — năm sau app dùng để đối chiếu. ' : '';   /* 3.357 */
  hoi('Xóa cả bộ tháng '+kyVN(thang)+' ('+ks.length+' ô)?', chot12+ks.map(function(k){ var e = SLM.bang[k]; return slLoai(e.loai).ten+' '+slKyChu(e.ky); }).join(' · ')+'. Các ô vào 🗑 Thùng rác (ngăn Số liệu) — khôi phục được trong 30 ngày. Kết quả kiểm tra của tháng cũng bỏ.', 'Xóa cả tháng', function(){
    batChay(true, 'Đang xóa tháng '+kyVN(thang)+'…'); var ids = [];
    slXoaVaoRac(ks, 'Xóa cả bộ tháng '+kyVN(thang)).then(function(r){ ids = r; delete SLM.kt[thang]; return slDungDanhBa(); }).then(slLuuMeta).then(function(){
      tatChay(); if(coTheNoiDrive() && DR.sanSang) ids.forEach(function(id){ xoaFileDrive(id).catch(function(){}); });
      bao('Đã xóa '+ks.length+' ô của tháng '+kyVN(thang)+'.', 4); if(nganHienTai===7) veSoLieu();
    }).catch(function(er){ tatChay(); baoLoi('Xóa lỗi: '+(er && er.message || er)); });
  });
}
function slLamMoi(){
  var n = Object.keys(SLM.bang).length;
  moHop('<div class="hop-tit">♻ Làm mới toàn bộ số liệu</div>'+
    '<div class="sl-bao do">Xóa <b>toàn bộ '+n+' ô số liệu</b> (mọi loại file, mọi kỳ), danh bạ khách hàng của Số liệu và kết quả kiểm tra — trên máy này, trên Drive và các máy khác nối Drive. File trên Drive vào Thùng rác (lấy lại được 30 ngày).<br><b>Không đụng</b> hồ sơ, tủ, văn bản, theo dõi nợ và các phần khác của app.</div>'+
    '<div class="o"><label>Gõ chữ <b>XOA</b> để xác nhận</label><input id="sl-lm" autocomplete="off" placeholder="XOA"></div>'+
    '<div class="hang-nut"><button class="nho" data-lenh="hop.dong">Thôi</button><button class="nho chinh" data-lenh="nkt.lamMoiGhi">♻ Xóa và làm mới</button></div>');
  setTimeout(function(){ var i = document.getElementById('sl-lm'); if(i) i.focus(); }, 30);
}
function slLamMoiGhi(){
  var v = ((document.getElementById('sl-lm')||{}).value||'').trim().toUpperCase();
  if(v!=='XOA') return bao('Gõ đúng chữ XOA để xác nhận.', 3);
  dongHop();
  hoi('Chắc chắn xóa toàn bộ số liệu?', 'Lần xác nhận cuối. Sau đó anh nạp lại các bộ tháng.', 'Xóa toàn bộ', function(){
    batChay(true, 'Đang làm mới số liệu…');
    var ids = slXoaCacO(Object.keys(SLM.bang)); SLM.kt = {};
    SL_DB = {luc:'', kh:{}, to:{}}; SL_PHU = []; SL_PHU_KY = '';
    slLuuDanhBa().then(slLuuMeta).then(function(){
      tatChay(); if(coTheNoiDrive() && DR.sanSang) ids.forEach(function(id){ xoaFileDrive(id).catch(function(){}); });
      SL_KY = ''; SL_LECH = 0; bao('Đã làm mới toàn bộ số liệu. Anh nạp lại các bộ tháng ở 📥 Nạp nhiều file.', 6); if(nganHienTai===7) veSoLieu();
    }).catch(function(er){ tatChay(); baoLoi('Làm mới lỗi: '+(er && er.message || er)); });
  });
}
/* ---------- 3.90: THAY FILE 1 ô — file mới phải đúng loại, đúng kỳ của ô; khác thì báo, không thay ---------- */
function slThayO(loai, ky){
  slChonFile(function(files){
    var f = files[0]; batChay(true, 'Đang đọc '+f.name+'…');
    slDocFile(f, loai).then(function(kq){
      tatChay(); SL_NAP = [kq];
      var L = slLoai(loai), h = '<div class="hop-tit">🔁 Thay file · '+coChuHTML(L.ten)+' · '+slKyChu(ky)+'</div><div class="hop-phu">'+coChuHTML(kq.ten)+'</div>';
      if(kq.loi) return moHop(h+'<div class="sl-bao do">✕ '+coChuHTML(kq.loi)+' — không thay.</div><div class="hang-nut"><button class="nho chinh" data-lenh="hop.dong">Đóng</button></div>', true);
      if(!kq.ky){ kq.ky = ky; if(!kq.ngay || slKyTu(L, kq.ngay)!==ky){ kq.ngay = ky.length>7 ? ky : tdnCuoiKy(ky); kq.nguonKy = 'theo ô thay'; } }
      if(kq.ky!==ky) return moHop(h+'<div class="sl-bao do">✕ File này là số liệu <b>'+coChuHTML(slKyChu(kq.ky))+'</b> (theo '+coChuHTML(kq.nguonKy||'')+'), không phải ô <b>'+coChuHTML(slKyChu(ky))+'</b> — không thay. Muốn nạp vào kỳ của file thì dùng 📥 Nạp nhiều file.</div><div class="hang-nut"><button class="nho chinh" data-lenh="hop.dong">Đóng</button></div>', true);
      moHop(h+'<div class="sl-tom"><div class="sl-tom-dong"><b>'+kq.rows.length+' dòng dữ liệu</b><small>'+coChuHTML(slTomTat(loai, kq.tong))+'</small></div></div>'+
        (kq.canhBao.length ? '<div class="sl-bao vang">'+coChuHTML(kq.canhBao.join(' '))+'</div>' : '')+
        '<div class="sl-bao vang">Thay bản đang có của ô này; bản cũ vào Thùng rác Drive. Kết quả kiểm tra tháng sẽ báo cần kiểm lại.</div>'+
        '<div class="hang-nut"><button class="nho" data-lenh="hop.dong">Thôi</button><button class="nho chinh" data-lenh="nkt.ghiMot">✓ Thay file</button></div>', true);
    });
  });
}

/* ---------- 3.90.1: TẢI FILE GỐC (bản sao để dùng việc khác) — trong máy nếu còn, không thì tải từ Drive ---------- */
function slLayGoc(e){
  return docFile('sl_g_'+e.loai+'_'+e.ky).then(function(b){ if(b) return b; if(e.goc && coTheNoiDrive()) return slTaiBlob(e.goc); return null; }).catch(function(){ return null; });
}
function slTaiGoc(loai, ky){
  var e = SLM.bang[slKhoa(loai, ky)]; if(!e) return;
  batChay(true, 'Đang lấy file gốc…');
  slLayGoc(e).then(function(b){ tatChay();
    if(!b) return baoLoi('Chưa lấy được file gốc “'+slTenGoc(e)+'” — file nằm trên Drive, anh nối Drive rồi thử lại.');
    taiXuongBlob(b, slTenGoc(e)); bao('Đã tải bản sao “'+slTenGoc(e)+'”.', 4); });
}
function slTaiGocThang(thang){
  var ds = Object.keys(SLM.bang).map(function(k){ return SLM.bang[k]; }).filter(function(e){ return slThang(e.ky)===thang; }), n = 0, hong = [];
  if(!ds.length) return bao('Tháng '+kyVN(thang)+' chưa có file nào.', 3);
  batChay(true, 'Đang tải '+ds.length+' file gốc tháng '+kyVN(thang)+'…');
  ds.reduce(function(p, e){ return p.then(function(){ return slLayGoc(e).then(function(b){ if(!b){ hong.push(slTenGoc(e)); return; } taiXuongBlob(b, slTenGoc(e)); n++; return new Promise(function(r){ setTimeout(r, 700); }); }); }); }, Promise.resolve())
  .then(function(){ tatChay(); bao('Đã tải '+n+'/'+ds.length+' file gốc tháng '+kyVN(thang)+(hong.length ? ' — chưa lấy được: '+hong.join(', ')+' (nối Drive rồi thử lại)' : '')+'. Trình duyệt hỏi “cho tải nhiều file” thì anh bấm Cho phép.', 8); });
}
/* ---------- 3.90.1: TÌM FILE RÁC CỦA SỐ LIỆU (riêng phần Số liệu: trong máy sl_… + Drive Số liệu/ và _Hệ thống/so_lieu/; không đụng văn bản, hồ sơ, scan) ---------- */
var SL_RAC = [];
function slKhoaIDB(){
  return moKho().then(function(db){ return new Promise(function(ok){ try{ var q = db.transaction('f','readonly').objectStore('f').getAllKeys(); q.onsuccess = function(){ ok((q.result||[]).map(String)); }; q.onerror = function(){ ok([]); }; }catch(e){ ok([]); } }); })
    .catch(function(){ return []; }).then(function(ds){ Object.keys(khoTam).forEach(function(k){ if(ds.indexOf(k)<0) ds.push(k); }); return ds; });
}
function slDSDrive(idTM, goc){
  var ra = [], hang = [{id:idTM, duong:goc}];
  var tiep = function(){
    if(!hang.length) return Promise.resolve(ra);
    var t = hang.shift();
    return layHetTrang('https://www.googleapis.com/drive/v3/files?q='+encodeURIComponent("'"+t.id+"' in parents and trashed=false")+'&fields=nextPageToken,files(id,name,mimeType,size)&pageSize=200').then(function(kq){
      (kq.files||[]).forEach(function(f){ if(f.mimeType==='application/vnd.google-apps.folder') hang.push({id:f.id, duong:t.duong+f.name+'/'}); else ra.push({id:f.id, ten:f.name, duong:t.duong, kich:+f.size||0}); });
      return tiep();
    });
  };
  return tiep();
}
function slTimRac(){
  batChay(true, 'Đang tìm file rác của Số liệu…');
  var ra = [], dung = {};
  Object.keys(SLM.bang).forEach(function(k){ var e = SLM.bang[k], L = slLoai(e.loai);
    [e.goc, e.dl].forEach(function(id){ if(id) dung[id] = 1; });
    if(!L || L.bo || L.an) ra.push({loai:'o', khoa:k, ten:(L ? L.ten : e.loai)+' · '+slKyChu(e.ky), noi:'Ô dữ liệu của loại đã bỏ (trong máy + Drive)', kich:e.kich||0}); });
  slKhoaIDB().then(function(ks){
    return ks.filter(function(id){ return /^sl_[bg]_/.test(id); }).reduce(function(p, id){ return p.then(function(){
      var m = id.match(/^sl[_]([bg])[_]([a-z0-9]+)[_](.+)$/); if(!m) return;
      var e = SLM.bang[slKhoa(m[2], m[3])], L = slLoai(m[2]);
      if(e && (L && L.bo)) return;   /* đã liệt kê theo ô */
      if(e && !(m[1]==='g' && e.goc)) return;   /* đang dùng (file gốc chưa lên Drive thì giữ) */
      return docFile(id).then(function(b){ ra.push({loai:'idb', id:id, ten:(m[1]==='g' ? 'File gốc ' : 'Bảng đã đọc ')+(L ? L.ten : m[2])+' · '+slKyChu(m[3]), noi:'Trong máy · '+(!e ? 'không còn ô nào dùng' : 'file gốc đã lên Drive, bản trong máy thừa'), kich:b && b.size || 0}); });
    }); }, Promise.resolve());
  }).then(function(){
    if(!(coTheNoiDrive() && DR.sanSang)) return 'khongDrive';
    var giu = /^(meta\.json|khach_hang\.json(\.gz)?|td_[a-z0-9]+_.+\.json)$/i, soNap = new RegExp('^('+SL_DMN_TEN.replace('.', '\\.')+'|DOI_CHIEU_(MON_)?APP_\\d{4}-\\d{2}-\\d{2}\\.csv)$');   /* 3.615: + File 2 DOI_CHIEU_MON_APP; file gói khác lập → KHO.laGiuTen */   /* 3.405: + file đối chiếu Tèo */   /* 3.400: sổ nạp không phải rác */
    return Promise.all([baoDamDuong(slThuMuc()), baoDamDuong(D.cauHinh.thumuc+'/Số liệu')]).then(function(id){
      return Promise.all([slDSDrive(id[0], '_Hệ thống/so_lieu/'), slDSDrive(id[1], 'Số liệu/')]);
    }).then(function(r){ r[0].concat(r[1]).forEach(function(f){ if(dung[f.id] || (f.duong==='_Hệ thống/so_lieu/' && giu.test(f.ten)) || soNap.test(f.ten) || (typeof KHO!=='undefined' && KHO.laGiuTen && KHO.laGiuTen(f.ten))) return;
      ra.push({loai:'drive', id:f.id, ten:f.ten, noi:'Drive · '+f.duong+' — app không còn dùng (bản cũ, ô đã xóa)', kich:f.kich}); }); });
  }).then(function(x){
    tatChay(); SL_RAC = ra;
    var tong = ra.reduce(function(a, r){ return a+(r.kich||0); }, 0);
    moHop('<div class="hop-tit">🧹 File rác của Số liệu</div><div class="hop-phu">Chỉ quét phần Số liệu (trong máy và Drive: Số liệu/, _Hệ thống/so_lieu/) — không đụng văn bản, hồ sơ, scan. App chỉ liệt kê; anh tích mục muốn xóa. File trên Drive vào Thùng rác (lấy lại được 30 ngày).'+(x==='khongDrive' ? ' <b>Chưa nối Drive — mới quét trong máy.</b>' : '')+'</div>'+
      (ra.length ? '<div class="sl-rac">'+ra.map(function(r, i){ return '<label><input type="checkbox" class="sl-rac-tich" data-i="'+i+'"><span>'+coChuHTML(r.ten)+'<small>'+coChuHTML(r.noi)+'</small></span><span class="sl-phu">'+(r.kich ? kichCo(r.kich) : '')+'</span></label>'; }).join('')+'</div>'+
        '<div class="sl-phu">'+ra.length+' mục'+(tong ? ' · '+kichCo(tong) : '')+'</div>' : '<div class="sl-bao xanh">✅ Không có file rác.</div>')+
      '<div class="hang-nut"><button class="nho" data-lenh="hop.dong">Đóng</button>'+(ra.length ? '<button class="nho" data-lenh="nkt.racTichHet">Tích hết</button><button class="nho chinh" data-lenh="nkt.xoaRac">🗑 Xóa mục đã tích</button>' : '')+'</div>', true);
  }).catch(function(er){ tatChay(); baoLoi('Tìm file rác lỗi: '+(er && er.message || er)); });
}
function slXoaRac(){
  var ds = Array.prototype.map.call(document.querySelectorAll('.sl-rac-tich:checked'), function(c){ return SL_RAC[+c.getAttribute('data-i')]; }).filter(Boolean);
  if(!ds.length) return bao('Chưa tích mục nào.', 3);
  dongHop(); batChay(true, 'Đang xóa '+ds.length+' mục…');
  var drive = [], o = ds.filter(function(r){ return r.loai==='o'; }).map(function(r){ return r.khoa; });
  ds.forEach(function(r){ if(r.loai==='idb') xoaFile(r.id); if(r.loai==='drive') drive.push(r.id); });
  if(o.length) drive = drive.concat(slXoaCacO(o));
  (o.length ? slDungDanhBa().then(slLuuMeta) : Promise.resolve()).then(function(){
    tatChay(); if(coTheNoiDrive() && DR.sanSang) drive.forEach(function(id){ xoaFileDrive(id).catch(function(){}); });
    bao('Đã xóa '+ds.length+' mục rác của Số liệu'+(drive.length ? ' ('+drive.length+' file trên Drive vào Thùng rác)' : '')+'.', 5); if(nganHienTai===7) veSoLieu();
  }).catch(function(er){ tatChay(); baoLoi('Xóa lỗi: '+(er && er.message || er)); });
}

/* ---------- 3.400 (anh chốt 28/10 — Tèo, docs/PHOI_HOP_CHUNG.md mục 4): TÊN CHUẨN file gốc + SỔ NẠP + CHUẨN HÓA TÊN THÁNG CŨ ----------
   - Tên chuẩn: slTenGoc (js/22) = <MÃ>_<YYYY-MM-DD>.<đuôi> — mọi chỗ hiện tên file của Số liệu dùng tên này, tên anh đặt hiện kèm (anh đặt: …).
   - Sổ nạp: Số liệu/<YYYY-MM>/DANH_MUC_NAP.csv (UTF-8, mở bằng Excel; giao ban đọc sổ này) — viết lại sau mỗi lần đồng bộ nếu nội dung đổi.
   - Mẫu 31 và File Tổ trưởng phải cùng ngày số liệu: lệch → chỉ BÁO (xem trước khi nạp + cột Kiểm của sổ), không tự ghép, không chặn số liệu cũ.
   - Tháng cũ: ⋯ → 🏷 Chuẩn hóa tên — app liệt kê tên cũ → tên mới, anh bấm đồng ý mới đổi tên trên Drive (nội dung file không đổi). */
var SL_DMN_TEN = 'DANH_MUC_NAP.csv', SL_TEN_CU = [];
function slTenHTML(e){ var c = slTenGoc(e), g = e.tenFile||''; return '<b>'+coChuHTML(c)+'</b>'+(g && g!==c ? ' <small>(anh đặt: '+coChuHTML(g)+')</small>' : ''); }
function slCapLech(loai, ngay, chiKho){
  if((loai!=='hstd' && loai!=='dsto') || !ngay) return '';
  var ban = loai==='hstd' ? 'dsto' : 'hstd', cung = function(x){ return x && x.loai===ban && slNgaySo(x)===ngay; };
  if(Object.keys(SLM.bang).some(function(k){ return cung(SLM.bang[k]); }) || (!chiKho && (SL_NAP||[]).some(cung))) return '';
  return 'Chưa có '+(ban==='dsto' ? 'File Tổ trưởng' : 'Mẫu 31')+' cùng ngày '+ngayVNsl(ngay)+' — Mẫu 31 và File Tổ trưởng phải cùng ngày số liệu.';
}
function slDmnKiem(e){
  var r = [];
  if(e.nguonKy==='anh chọn') r.push('ngày do anh khai');
  if(e.kiemNgay) r.push('ngày tạm cuối tháng, cần anh kiểm');
  if(e.ngayXuat) r.push('xuất '+ngayVNsl(e.ngayXuat)+' sau ngày số liệu');
  if(e.bo && e.bo.sai) r.push(e.bo.sai+' dòng sai mã khóa');
  var cap = slCapLech(e.loai, slNgaySo(e), true); if(cap) r.push(cap.split(' — ')[0]);   /* sổ chỉ tính file đã ghi nhận */
  return r.length ? r.join('; ') : '✓';
}
function slCsvO(v){ v = String(v==null ? '' : v); return /[",\r\n]/.test(v) ? '"'+v.replace(/"/g, '""')+'"' : v; }
function slDmnCsv(thang){
  var ds = Object.keys(SLM.bang).map(function(k){ return SLM.bang[k]; }).filter(function(e){ var L = slLoai(e.loai); return L && !L.bo && slThang(e.ky)===thang; })
    .sort(function(a, b){ var x = slTenGoc(a), y = slTenGoc(b); return x<y ? -1 : x>y ? 1 : 0; });
  if(!ds.length) return '';
  var dau = ['Tên chuẩn', 'Tên anh đặt', 'Mã', 'Loại', 'Kỳ', 'Ngày số liệu', 'Ngày lấy từ', 'Số dòng', 'Ngày nạp', 'Kiểm', 'Lần thay', 'Tên trước khi thay'];
  return '﻿'+[dau].concat(ds.map(function(e){
    return [slTenGoc(e), e.tenFile||'', slMaTen(e.loai), slLoai(e.loai).ten, String(e.ky).length>7 ? 'Theo ngày' : 'Cuối tháng', ngayVNsl(slNgaySo(e)), e.nguonKy||'', e.soDong||0,
            ngayVNsl(String(e.luc||'').slice(0, 10)), slDmnKiem(e), e.lanThay||0, e.tenTruoc||''];
  })).map(function(h){ return h.map(slCsvO).join(','); }).join('\r\n')+'\r\n';
}
function slDmnSo(t){ var h = 5381; for(var i = 0; i<t.length; i++) h = ((h*33) ^ t.charCodeAt(i)) >>> 0; return t.length+'.'+h; }
function slDmnDay(){   /* gọi cuối slDay (js/22) — chỉ ghi tháng có sổ đổi; lỗi không làm hỏng đồng bộ */
  if(!(coTheNoiDrive() && DR.sanSang)) return Promise.resolve();
  return docFile('sl_dmn').then(function(so){
    so = so || {}; var doi = false, thang = {};
    Object.keys(SLM.bang).forEach(function(k){ thang[slThang(SLM.bang[k].ky)] = 1; });
    return Object.keys(thang).sort().reduce(function(p, t){ return p.then(function(){
      var csv = slDmnCsv(t), ky = slDmnSo(csv); if(!csv || so[t]===ky) return;
      return baoDamDuong(D.cauHinh.thumuc+'/Số liệu/'+t).then(function(idTM){
        return timFileTrong(SL_DMN_TEN, idTM).then(function(cu){ return slGhiBlob(SL_DMN_TEN, idTM, new Blob([csv], {type:'text/csv'}), cu ? cu.id : null); });
      }).then(function(x){ if(x && x.id){ so[t] = ky; doi = true; } });
    }); }, Promise.resolve()).then(function(){ if(doi) return luuFile('sl_dmn', so); });
  }).catch(function(er){ console.warn('Chưa ghi được sổ nạp', er); });
}
function slTenDK(){ if(slTenDK.dk || typeof GD==='undefined') return; slTenDK.dk = 1; GD.dangKy('slten', {xem:function(){ dongHop(); slTenCuXem(); }, doi:function(){ slTenCuDoi(); }}); }
function slTenNut(){ slTenDK(); return '<button class="nho" data-lenh="slten.xem">🏷 Chuẩn hóa tên file gốc trên Drive</button>'; }
function slTenCuXem(){
  if(!(coTheNoiDrive() && DR.sanSang)) return baoLoi('Cần nối Drive để chuẩn hóa tên file gốc.');
  batChay(true, 'Đang đọc tên file gốc trên Drive…');
  baoDamDuong(D.cauHinh.thumuc+'/Số liệu').then(function(id){ return slDSDrive(id, 'Số liệu/'); }).then(function(ds){
    var tim = {}; ds.forEach(function(f){ tim[f.id] = f; });
    SL_TEN_CU = [];
    Object.keys(SLM.bang).forEach(function(k){ var e = SLM.bang[k], L = slLoai(e.loai), f = e.goc && tim[e.goc];
      if(!L || L.bo || !f) return; var moi = slTenGoc(e); if(f.ten!==moi) SL_TEN_CU.push({id:e.goc, cu:f.ten, moi:moi, goc:e.tenFile||''}); });
    SL_TEN_CU.sort(function(a, b){ return a.moi<b.moi ? -1 : a.moi>b.moi ? 1 : 0; });
    tatChay(); slTenDK();
    moHop('<div class="hop-tit">🏷 Chuẩn hóa tên file gốc trên Drive</div><div class="hop-phu">Quy tắc: <b>&lt;MÃ&gt;_&lt;ngày số liệu&gt;</b> (vd MAU31_2026-10-31.xlsx · MAU31_2026-10-19.xlsx). Chỉ đổi <b>tên</b> file gốc trong Số liệu/&lt;tháng&gt;/ — nội dung giữ nguyên, tên anh đặt ghi vào mô tả file và sổ '+SL_DMN_TEN+'.</div>'+
      (SL_TEN_CU.length ? '<div class="sl-xt-cuon"><table class="sl-xt"><thead><tr><th>Tên hiện tại</th><th>→ Tên chuẩn</th></tr></thead><tbody>'+
        SL_TEN_CU.map(function(r){ return '<tr><td>'+coChuHTML(r.cu)+'</td><td><b>'+coChuHTML(r.moi)+'</b></td></tr>'; }).join('')+'</tbody></table></div><div class="sl-phu">'+SL_TEN_CU.length+' file cần đổi tên.</div>'
        : '<div class="sl-bao xanh">✅ Tên file gốc đã chuẩn hết.</div>')+
      '<div class="hang-nut"><button class="nho" data-lenh="hop.dong">Đóng</button>'+(SL_TEN_CU.length ? '<button class="nho chinh" data-lenh="slten.doi">🏷 Đổi tên '+SL_TEN_CU.length+' file</button>' : '')+'</div>');
  }).catch(function(er){ tatChay(); baoLoi('Đọc tên file lỗi: '+(er && er.message || er)); });
}
function slTenCuDoi(){
  var ds = SL_TEN_CU.slice(); if(!ds.length) return;
  dongHop(); batChay(true, 'Đang đổi tên '+ds.length+' file…');
  var n = 0, hong = 0;
  ds.reduce(function(p, r){ return p.then(function(){
    return goiDrive('https://www.googleapis.com/drive/v3/files/'+r.id+'?fields=id', {method:'PATCH', headers:{'Content-Type':'application/json'}, body:JSON.stringify({name:r.moi, description:'Tên gốc: '+(r.goc||r.cu)})})
      .then(function(){ n++; }, function(){ hong++; });
  }); }, Promise.resolve()).then(function(){
    SL_TEN_CU = []; tatChay();
    bao('Đã đổi tên '+n+' file gốc'+(hong ? ' · '+hong+' file chưa đổi được (thử lại sau)' : '')+'.', 5);
    return luuFile('sl_dmn', {}).then(slDmnDay);   /* ghi lại sổ nạp các tháng */
  });
}
/* ---------- 3.401 (anh chốt 28/10 — Tèo QT-C-10 / 11): KIỂM ẤP / ĐIỂM GD — nhóm 6 Bất thường dữ liệu, chỉ báo để anh sửa trên hệ thống (không sửa số, món tính theo tổ) ---------- */
function slKTAp(K, them){
  var q = K && (K.qtc || (typeof toKiemAp==='function' ? toKiemAp(K) : null)); if(!q) return;
  if(K.dsLech) them(6, 'QT-C-09 · File Tổ trưởng khác ngày Mẫu 31 — Mẫu 31 là chính', false, 'File Tổ trưởng ngày '+ngayVNsl(K.dsLech.ds)+' ≠ Mẫu 31 ngày '+ngayVNsl(K.dsLech.m31)+' — vẫn dùng File Tổ trưởng gần nhất, chỉ bù chỗ Mẫu 31 trống (ấp theo Mẫu 31)',
    'Nạp File Tổ trưởng cùng ngày với Mẫu 31 để khớp đủ (anh 30/10: lấy như cũ, Mẫu 31 là chính).', null, null, 'canh');   /* 3.409 */
  them(6, 'QT-C-10 · Ấp của tổ: Mẫu 31 khác File Tổ trưởng (Mẫu 31 là chuẩn — anh 05/12)', !(q.apDS||[]).length, (q.apDS||[]).length ? q.apDS.length+' tổ — kiểm lại File Tổ trưởng / hệ thống' : 'khớp',
    '', ['Mã tổ', 'Tổ trưởng', 'Xã', 'Ấp theo Mẫu 31', 'Ấp theo File Tổ trưởng'], q.apDS || [], (q.apDS||[]).length ? 'canh' : '');
  them(6, 'QT-C-10 · Món vay ở ấp khác ấp của tổ (ấp tổ theo Mẫu 31 — đa số món)', !q.lechAp.length, q.lechAp.length ? q.lechAp.length+' món — cần sửa ấp trên hệ thống, app tạm tính theo tổ' : 'không có',
    q.lechAp.length ? 'Luật chung: món vay → mã tổ → ấp của tổ → điểm GD (1 ấp 1 điểm).' : '', ['Số KU', 'Mã KH', 'Họ tên', 'Mã tổ', 'Ấp của món', 'Ấp của tổ', 'Dư nợ'], q.lechAp, q.lechAp.length ? 'canh' : '');
  them(6, 'QT-C-10 · Ấp có tổ thuộc nhiều điểm GD (1 ấp chỉ thuộc 1 điểm)', !q.apNhieu.length, q.apNhieu.length ? q.apNhieu.length+' ấp — món trực tiếp ở các ấp này tạm theo điểm nhiều tổ hơn' : 'không có',
    '', ['Xã', 'Mã ấp', 'Tên ấp', 'Các điểm GD (số tổ)'], q.apNhieu, q.apNhieu.length ? 'canh' : '');
  if(q.toLech) them(6, 'QT-C-10 · Tổ còn dư nợ không chuẩn địa bàn (xã → điểm GD → ấp)', !q.toLech.length, q.toLech.length ? q.toLech.length+' / '+q.toDuNo+' tổ có dư nợ — xem lý do từng tổ' : 'cả '+q.toDuNo+' tổ có dư nợ đều đúng xã · điểm GD · ấp',
    '', ['Mã tổ', 'Tổ trưởng', 'Xã', 'Điểm GD', 'Ấp', 'Dư nợ', 'Lý do'], q.toLech, q.toLech.length ? 'canh' : '');   /* 3.406 */
  them(6, 'QT-C-11 · Món vay trực tiếp chưa gán được điểm theo ấp', !q.ttTam.length, q.ttTam.length ? q.ttTam.length+' món — gán tạm, xem cột Cách gán' : 'mọi món trực tiếp gán theo ấp',
    '', ['Số KU', 'Mã KH', 'Họ tên', 'Xã', 'Mã ấp', 'Điểm GD tạm', 'Cách gán'], q.ttTam, q.ttTam.length ? 'canh' : '');
}
/* ---------- 3.405 (Tèo — docs/KE_HOACH_KY_DOI_CHIEU.md mục 3, bước 2): FILE ĐỐI CHIẾU APP DOI_CHIEU_APP_<YYYY-MM-DD>.csv ----------
   1 dòng 1 tổ + dòng "TT|<mã thôn>" cho món vay trực tiếp; đúng hợp đồng cột với giao ban (DOI_CHIEU_GB_…). UTF-8 BOM, dòng 1 "#" ghi chú (bên, bản, luật K1/K5/K7, ngày),
   dòng 2 tiêu đề, tiền đồng nguyên. Lưu kho Drive Số liệu/<tháng>/ (chưa nối Drive → tải về máy). Chỉ đọc số app đang tính (toSoTo, tvChuan QT-18, slKHD, K.qtc), không tính lại. */
var SL_DC_COT = ['khoa', 'ma_xa', 'ma_ap', 'ma_diem', 'hoi', 'so_tv', 'so_tv_du_no', 'du_no', 'nqh', 'khoanh', 'lai_ton', 'tien_gui', 'cho_vay', 'thu_no', 'so_mon_khd', 'so_mon_lech_ap', 'so_mon_den_han_thang_toi'];
var SL_DC_HOI = {'11':'HND', '12':'HPN', '13':'HCCB', '14':'ĐTN'};
/* 3.538 → 3.540: anh chốt 15/11 "mã điểm phải ghi đầy đủ TXN" (khuôn chung 1.1 mục 5.1, thay quyết định 4 số cuối) — ghi đủ mã hệ thống như trước 3.538, chỉ bỏ khoảng trắng thừa */
function slDCDiem(d){ var x = String(d||'').trim(); return /^\d{4}$/.test(x) ? 'TXN054'+x : x; }   /* 3.590 (so chéo App ↔ GB 30/09, 01/12: 1 tổ ghi "3501"): mã điểm 4 số → ghi đủ TXN054 + 4 số (khuôn chung 1.0 mục 5.1, anh chốt 15/11) */
function slDCNut(ky){ slDCDK(); return '<button class="nho" data-lenh="sldc.xuat" data-ky="'+coChuHTML(ky)+'" title="File đối chiếu số liệu với giao ban (kỳ đối chiếu): 1 dòng 1 tổ + món vay trực tiếp theo ấp, lưu vào Số liệu/'+coChuHTML(ky)+'/">📤 File đối chiếu giao ban (DOI_CHIEU_APP)</button>'; }
function slDCDK(){ if(slDCDK.xong || typeof GD==='undefined') return; slDCDK.xong = 1; GD.dangKy('sldc', {xuat:function(el){ dongHop(); slDCXuat(el.getAttribute('data-ky')); }}); }
function slDCGBTinh(K){   /* → {ngay, dong:[[…17 cột]]} */
  var sau = kyLui(K.thang, 1), tu = sau+'-01', den = tdnCuoiKy(sau), khd = {}, lech = {}, dong = [], T = K.to;
  slKHD(K.B).forEach(function(o){ if(o.ku) khd[o.ku] = 1; });
  ((K.qtc || (typeof toKiemAp==='function' ? toKiemAp(K) : {lechAp:[]})).lechAp||[]).forEach(function(r){ lech[r[3]] = (lech[r[3]]||0)+1; });
  var dh = function(m){ var hl = skHL(m); return (m.dn||0)>0 && !(m.qh>0) && hl>=tu && hl<=den; };
  var tn = function(m){ return (m.tnTH||0)+(m.tnQH||0)+(m.tnK||0); }, cv = function(m){ return (m.gnT||0)-(m.dkT||0); }, R = function(v){ return Math.round(v||0); };
  /* 3.423 (TK 1 thử đối chiếu kỳ 29/10 — hộp thư 31/10): thu nợ = Thu nợ TH + QH + khoanh tháng của MỌI khế ước trên Mẫu 31 (QT-C-02, 1 lần / khế ước, kể cả món đã
     tất nợ trong tháng), gắn theo tổ trên Mẫu 31 — trước cộng qua toKhach (bỏ món tất nợ) → thiếu 1.195 triệu; tổ đã đóng còn thu nợ / lãi tồn vẫn xuất dòng có số */
  var hsT = {}; (K.hs||[]).forEach(function(o){ if(!o.to || !o.ku) return; var g = hsT[o.to] = hsT[o.to] || {tn:0, lt:0, dn:0, qh:0, kn:0, cv:0, khd:0, dh:0, kh:{}, khNo:{}, o:o};
    g.tn += tn(o); g.lt += laiTon(o); g.dn += o.dn||0; g.qh += o.qh||0; g.kn += o.kn||0; g.cv += cv(o); if(khd[o.ku]) g.khd++; if(dh(o)) g.dh++; g.kh[o.kh] = 1; if((o.dn||0)>0) g.khNo[o.kh] = 1; });
  var maXa = function(xa, thon){ return String(xa||'') || String(thon||'').slice(0, 6); };   /* 3.423: thiếu mã xã → 6 số đầu mã ấp */
  var daRa = {}, giu = TO_K; TO_K = K;
  try {
    Object.keys(T).forEach(function(ma){ var t = T[ma]; if(t.trucTiep || toLaTT(t)) return; daRa[ma] = 1;
      var s = toSoTo(t, null), r = tvChuan(t, K), mon = (K.kh[ma]||[]).filter(function(o){ return o.ku; });
      dong.push([ma, maXa(t.xa, t.thon), t.thon||'', slDCDiem(t.diem), SL_DC_HOI[String(t.dv)] || String(t.dv||''), r ? r.tong : s.tv, r ? r.coNo : s.co, R(s.dn), R(s.qh), R(s.kn), R(s.lt), R(s.t105),
        R(mon.reduce(function(a, m){ return a+cv(m); }, 0)), R(hsT[ma] ? hsT[ma].tn : 0), mon.filter(function(m){ return khd[m.ku]; }).length, lech[ma]||0, mon.filter(dh).length]); });
  } finally { TO_K = giu; }
  Object.keys(hsT).sort().forEach(function(ma){ var g = hsT[ma], t = (K.toAn && K.toAn[ma]) || {}, o = g.o, so = function(x){ return Object.keys(x).length; };   /* tổ đã đóng (bỏ khỏi cây) còn thu nợ / lãi tồn / dư nợ — tổ viên: chỉ đếm khách còn dư nợ (tổ đóng không còn tổ viên; K1 chờ chốt) */
    if(daRa[ma] || (T[ma] && (T[ma].trucTiep || toLaTT(T[ma]))) || !(g.tn || g.lt || g.dn)) return;
    dong.push([ma, maXa(t.xa || o.xa, t.thon || o.thon), String(t.thon || o.thon || ''), slDCDiem(t.diem), SL_DC_HOI[String(t.dv)] || String(t.dv||''), so(g.khNo), so(g.khNo), R(g.dn), R(g.qh), R(g.kn), R(g.lt), 0, R(g.cv), R(g.tn), g.khd, 0, g.dh]); });
  var tt = {};
  (K.hs||[]).forEach(function(o){ if(o.to || !o.ku) return; var k = 'TT|'+String(o.thon||''), g = tt[k];
    if(!g){ var d = T[o._tt]; g = tt[k] = {xa:o.xa||'', ap:String(o.thon||''), diem:d && (o._ttCach==='ap' || o._ttCach==='danhMuc') ? d.diem || '' : '',   /* QT-C-11: chỉ ghi mã điểm xác định theo ấp (tạm GDXA / xã 1 điểm → để trống, như giao ban) */ kh:{}, khNo:{}, t105:{}, dn:0, qh:0, kn:0, lt:0, cv:0, tn:0, khd:0, dh:0}; }
    g.kh[o.kh] = 1; if((o.dn||0)>0) g.khNo[o.kh] = 1; g.t105[o.kh] = slT105Them(g.t105, o, o.kh);
    g.dn += o.dn||0; g.qh += o.qh||0; g.kn += o.kn||0; g.lt += laiTon(o); g.cv += cv(o); g.tn += tn(o); if(khd[o.ku]) g.khd++; if(dh(o)) g.dh++; });
  Object.keys(tt).sort().forEach(function(k){ var g = tt[k], so = function(x){ return Object.keys(x).length; };
    if(!R(g.dn) && !R(g.lt) && !R(g.tn) && !R(g.qh) && !R(g.kn)) return;   /* 3.423: như giao ban — không xuất nhóm vay trực tiếp không còn dư nợ / lãi tồn / thu nợ */
    dong.push([k, maXa(g.xa, g.ap), g.ap, slDCDiem(g.diem), 'TT', so(g.khNo), so(g.khNo),   /* 3.538 (khuôn 1.0 mục 5.2): nhóm vay trực tiếp — so_tv chỉ đếm khách còn dư nợ (TW không có tổ viên vay trực tiếp) */
       R(g.dn), R(g.qh), R(g.kn), R(g.lt), R(Object.keys(g.t105).reduce(function(a, m){ return a+g.t105[m]; }, 0)), R(g.cv), R(g.tn), g.khd, 0, g.dh]); });
  return {ngay:K.ngay, dong:dong};
}
function slDCCsv(K, f1){
  var r = f1 || slDCGBTinh(K), ghi = '# bên=APP Tủ hồ sơ · bản='+APP_BAN+' · xuất lúc='+slDCLuc()+' · File Tổ trưởng='+slDCTT(K)+' · lãi tồn='+slDCLT(K)+' · ngày số liệu='+r.ngay+' · K1=QT-18 (Mẫu 31 + bù Mẫu 01/TV khi chốt tháng) · K5=file KHĐ mẫu 14 nếu có — không thì slKHDTinh'+
    ' · K7=ĐH gia hạn có thì gia hạn, không thì HĐ (chưa gồm kỳ con phân kỳ) · điểm GD QT-C-10/11 · tiền: đồng';
  return '﻿'+ghi.replace(/[,\r\n]/g, ' ')+'\r\n'+[SL_DC_COT].concat(r.dong).map(function(h){ return h.map(slCsvO).join(','); }).join('\r\n')+'\r\n';   /* dòng 1 '#' ghi nguyên văn (hợp đồng: dòng bắt đầu '#' là ghi chú) */
}
/* 3.539 (khuôn số liệu chung 1.1 mục 3, TK 1 nhờ 15/11, anh "gộp và tiếp"): FILE 2 — DANH SÁCH MÓN DOI_CHIEU_MON_APP_<ngày>.csv, cùng thư mục File 1.
   Mỗi khế ước (1 lần, dòng đầu theo số KU) thuộc ≥ 1 nhóm: quá hạn · khoanh · 3 tháng KHĐ (như so_mon_khd) · đến hạn tháng tới (như so_mon_den_han_thang_toi). 19 cột đúng thứ tự, KHÔNG họ tên.
   hoi / ma_ap / ma_diem lấy theo dòng tổ ở File 1 (vay trực tiếp: dòng TT|<mã ấp>). ngay_chuyen_qh = QT-C-12 (skCQH) cho món quá hạn; ngay_den_han = ĐH gia hạn / HĐ (skHL) cho món đến hạn;
   ngay_het_khoanh = Sao kê nợ khoanh (nếu có); so_thang_lai = QT-C-23: lãi tồn ÷ (dư nợ × lãi suất năm ÷ 12) — lãi suất / dư nợ 0 → số tháng từ ngày GD gần nhất đến ngày số liệu (÷ 30). */
var SL_DCM_COT = ['so_ku', 'ma_kh', 'khoa', 'hoi', 'ma_ap', 'ma_diem', 'chuong_trinh', 'du_no', 'nqh', 'khoanh', 'lai_ton', 'la_nqh', 'la_khoanh', 'la_khd', 'la_den_han', 'ngay_chuyen_qh', 'ngay_den_han', 'ngay_het_khoanh', 'so_thang_lai', 'ngay_khoanh'];
/* 3.543 (anh 15/11 "ngày khoanh và hết hạn khoanh, ngày chuyển nợ quá hạn nếu có thống nhất 2 bên"): 3 cột ngày lấy theo FILE HỆ THỐNG khi có — ngay_chuyen_qh = Sao kê nợ quá hạn
   "Ngày chuyển quá hạn" (không có → QT-C-12 như cũ); ngay_het_khoanh / ngay_khoanh (cột 20 thêm cuối, ngày hiệu lực khoanh) = Sao kê nợ khoanh. So 31/10 App ↔ GB: 3 món lệch ngày chuyển QH (app tính theo Mẫu 31, cũ hơn). */
function slDCMonThangLai(o, nd){   /* 3.540 (TK 1 chốt 15/11, khuôn 1.1 mục 3 — như bang_so_lieu.py): lãi tồn (sau bỏ lãi dồn) ≤ 0 → 0; dư nợ & lãi suất > 0 → lãi tồn ÷ (dư nợ × lãi suất ÷ 1200), 1 chữ số;
     còn lại → số THÁNG LỊCH từ ngày GD gần nhất đến ngày số liệu (hiệu tháng, trừ 1 nếu ngày-trong-tháng ngày số liệu < ngày GD; không âm), dạng n.0; không ngày GD → trống */
  var lt = laiTon(o), dn = +o.dn || 0, ls = +o.ls || 0; if(!(lt>0)) return 0; if(ls>0 && ls<=2) ls *= 12;
  if(dn>0 && ls>0) return (Math.round(lt/(dn*ls/1200)*10)/10).toFixed(1);
  var x = String(o.ngdg||'').match(/^(\d{4})-(\d{2})-(\d{2})/), y = String(nd||'').match(/^(\d{4})-(\d{2})-(\d{2})/); if(!x || !y) return '';
  var t = (+y[1] - +x[1])*12 + (+y[2] - +x[2]) - (+y[3] < +x[3] ? 1 : 0); return Math.max(0, t).toFixed(1); }
/* 3.544 (TK 1 hộp thư 15/11, PR #565 — trọng tài TW): ngày chuyển QH = Sao kê nợ quá hạn "Ngày chuyển quá hạn" → Mẫu 31 "Ngày CNQH gần nhất" (cột c_ngay_cnqh_gan_nhat, kỳ giữa tháng
   không có sao kê) → QT-C-12 (skCQH) khi cả hai trống. Món chuyển QH lại khi hết khoanh / sau điều chỉnh: ngày hệ thống đúng, ngày tính theo đến hạn sai. */
function slDCNgayCQH(o, nqhB){ var a = nqhB && nqhB[o.ku] && nqhB[o.ku].ncqh; if(a) return a; var b = typeof tdnNgay==='function' ? tdnNgay(o.c_ngay_cnqh_gan_nhat) : ''; return b || skCQH(o).d; }
function slDCMonTinh(K, f1){   /* f1 = slDCGBTinh(K) — lấy hoi / ma_ap / ma_diem theo khoa */
  f1 = f1 || slDCGBTinh(K); var theo = {}, khd = {}, nk = (K.B && K.B.nk) || {}, nqhB = (K.B && K.B.nqh) || {}, da = {}, dong = [], R = function(v){ return Math.round(v||0); }, nd = String(K.ngay||'');
  f1.dong.forEach(function(r){ theo[r[0]] = r; });
  slKHD(K.B).forEach(function(o){ if(o.ku) khd[o.ku] = 1; });
  var sau = kyLui(K.thang, 1), tu = sau+'-01', den = tdnCuoiKy(sau), vn = function(d){ return d ? ngayVNsl(d) : ''; };
  var dh = function(m){ var hl = skHL(m); return (m.dn||0)>0 && !(m.qh>0) && hl>=tu && hl<=den; };
  (K.hs||[]).forEach(function(o){ if(!o.ku || da[o.ku]) return; da[o.ku] = 1;
    var q = (o.qh||0)>0 ? 1 : 0, k = (o.kn||0)>0 ? 1 : 0, h = khd[o.ku] ? 1 : 0, d = dh(o) ? 1 : 0; if(!(q || k || h || d)) return;
    var khoa = o.to ? o.to : 'TT|'+String(o.thon||''), f = theo[khoa] || [];
    dong.push([o.ku, o.kh||'', khoa, f[4]||'', f[2] || String(o.thon||''), f[3]||'', o.ct||'', R(o.dn), R(o.qh), R(o.kn), R(laiTon(o)), q, k, h, d,
      q ? vn(slDCNgayCQH(o, nqhB)) : '', d ? vn(skHL(o)) : '', k && nk[o.ku] && nk[o.ku].nhh ? vn(nk[o.ku].nhh) : '', slDCMonThangLai(o, nd), k && nk[o.ku] && nk[o.ku].nhl ? vn(nk[o.ku].nhl) : '']); });
  return {ngay:K.ngay, dong:dong};
}
function slDCMonCsv(K, f1){
  var r = slDCMonTinh(K, f1), dem = function(c){ return r.dong.filter(function(x){ return x[c]===1; }).length; };
  var ghi = '# bên=APP Tủ hồ sơ · khuôn=1.1 File 2 danh sách món · bản='+APP_BAN+' · xuất lúc='+slDCLuc()+' · ngày số liệu='+r.ngay+' · '+r.dong.length+' món (quá hạn '+dem(11)+' · khoanh '+dem(12)+' · 3T KHĐ '+dem(13)+' · đến hạn tháng tới '+dem(14)+')'+
    ' · lãi tồn='+slDCLT(K)+' · ngày chuyển QH=Sao kê NQH → Mẫu 31 Ngày CNQH gần nhất → QT-C-12 · ngày khoanh / hết khoanh=Sao kê nợ khoanh · cột 20 ngay_khoanh · số tháng lãi=QT-C-23 · không ghi họ tên · tiền: đồng';
  return '\ufeff'+ghi.replace(/[,\r\n]/g, ' ')+'\r\n'+[SL_DCM_COT].concat(r.dong).map(function(h){ return h.map(slCsvO).join(','); }).join('\r\n')+'\r\n';
}
/* 3.525 (TK 1 nhờ 14/11, anh "làm thêm ý này"): dòng đầu file đối chiếu ghi giờ xuất + File Tổ trưởng đã dùng (tên file, ngày) — để so 2 mốc biết nguồn tổ */
function slDCLT(K){ var d = K && K.ltDon; if(!d) return 'thô'; return (d.coDon ? 'file có lãi dồn' : 'chốt tháng thật')+' ('+d.khop+'/'+d.coLS+' món đã GD ở phiên có TH khớp lãi dồn) — bỏ lãi dồn '+d.bo+' món, giữ '+d.giu+' món'; }   /* 3.530 */
function slDCLuc(){ var d = new Date(); return ngayVNsl(ngayISO(d))+' '+hai(d.getHours())+':'+hai(d.getMinutes()); }
function slDCTT(K){ var k = K && K.B && K.B.nguon && K.B.nguon.dsto, e = k ? SLM.bang[slKhoa('dsto', k)] : null;
  return e ? (e.tenFile || 'File Tổ trưởng')+' (ngày '+ngayVNsl(slNgaySo(e))+')'+(K.dsLech ? ' KHÁC NGÀY Mẫu 31' : '') : 'không có (điểm GD theo dự phòng)'; }
function slDCXuat(ky){
  if(!ky || !KHO.coBang('hstd', ky)) return bao('Tháng '+kyVN(ky)+' chưa có Mẫu 31 — nạp trước rồi xuất.', 5);
  batChay(true, 'Đang lập file đối chiếu '+kyVN(ky)+'…');
  var ten = '';
  toNap(ky).then(function(K){
    if(K.dsLech) return 'lech:'+ngayVNsl(K.dsLech.ds)+' ≠ Mẫu 31 '+ngayVNsl(K.dsLech.m31);   /* 3.409 QT-C-09 (anh chốt 30/10): chốt / so sánh phải cùng ngày — lệch thì chặn */
    var f1 = slDCGBTinh(K), csv = slDCCsv(K, f1); ten = 'DOI_CHIEU_APP_'+K.ngay+'.csv'; var bl = new Blob([csv], {type:'text/csv'});
    var ten2 = 'DOI_CHIEU_MON_APP_'+K.ngay+'.csv', bl2 = new Blob([slDCMonCsv(K, f1)], {type:'text/csv'});   /* 3.539: File 2 danh sách món, cùng chỗ File 1 */
    if(!(coTheNoiDrive() && DR.sanSang)){ taiXuongBlob(bl, ten); setTimeout(function(){ taiXuongBlob(bl2, ten2); }, 600); ten += ' + '+ten2; return 'may'; }
    return baoDamDuong(D.cauHinh.thumuc+'/Số liệu/'+slThang(K.ngay)).then(function(idTM){
      var ghi = function(t, b){ return timFileTrong(t, idTM).then(function(cu){ return slGhiBlob(t, idTM, b, cu ? cu.id : null); }); };
      return ghi(ten, bl).then(function(){ return ghi(ten2, bl2); }); }).then(function(){ ten += ' + '+ten2; return 'drive'; });
  }).then(function(noi){ tatChay(); if(/^lech:/.test(noi)) return bao('Chưa lập file đối chiếu: File Tổ trưởng '+noi.slice(5)+' — chốt / so sánh phải cùng ngày (QT-C-09). Nạp File Tổ trưởng cùng ngày Mẫu 31 rồi xuất lại.', 8); bao(noi==='drive' ? 'Đã lưu '+ten+' vào Số liệu/'+slThang(ky)+'/ trên Drive — giao ban đọc file này để so.' : 'Chưa nối Drive — đã tải '+ten+' về máy.', 6); })
    .catch(function(er){ tatChay(); baoLoi('Lập file đối chiếu lỗi: '+(er && er.message || er)); });
}

/* ---------- 3.474 (Đ4 kế hoạch dọn — bỏ onclick viết thẳng): LỆNH NẠP & KT — data-lenh="nkt.*", tham số ở data-a / data-b / data-c, data-dong="1" = đóng hộp trước ---------- */
gdDangKy('nkt', (function(){
  var a = function(el, k){ return el.getAttribute('data-'+(k || 'a')) || ''; }, lenh = function(f){ return function(el, ev){ if(el.hasAttribute('data-dong')) dongHop(); f(el, ev); }; }, L = {};
  var ds = {thangHop:function(el){ var n = a(el); slChonThangHop(n ? +n : undefined); }, dai:function(el){ SL_DAI = Math.max(0, SL_DAI+(+a(el))); veSoLieu(); }, ganNhat:function(){ slGanNhat(); },   /* dải tháng (js/22) */
    chonThang:function(el){ slChonThang(0, a(el)); }, moNhom:function(el){ slMoNhom(a(el)); }, datMt:function(el){ slDatMt(a(el)); },
    napBo:function(){ slNapBo(); }, kiem:function(el){ slKiemTra(a(el)); }, fileXuat:function(el){ slFileXuat(a(el)); }, tongQuan:function(){ slTongQuan(); }, thuGon:function(){ slThuGon(); },
    napThem:function(el){ slNapThem(a(el)); }, napHoi:function(){ slNapHoi(); }, ktToi:function(el){ slKTToi(a(el)); },
    taiGocThang:function(el){ slTaiGocThang(a(el)); }, xoaThang:function(el){ slXoaThang(a(el)); }, xoaNgayCu:function(){ slXoaNgayCu(); }, xoaCot:function(el){ slXoaNgayCu('', a(el)); }, tomTat:function(el){ slTomTatXem(a(el)); },
    napLai:function(){ slNapLai(); }, giu:function(el){ D.cauHinh.slGiu = el.value; luu(); slNapSan(); }, timRac:function(){ slTimRac(); }, lamMoi:function(){ slLamMoi(); },
    napMot:function(el){ slNapMot(a(el), a(el, 'b')); }, moO:function(el){ slMoO(a(el), a(el, 'b')); }, moNgay:function(el){ slMoNgay(a(el), a(el, 'b')); }, oBam:function(el){ slOBam(a(el), a(el, 'b')); },
    docMucCu:function(el){ slDocMucCu(a(el), a(el, 'b'), a(el, 'c')); }, thayO:function(el){ slThayO(a(el), a(el, 'b')); }, taiGoc:function(el){ slTaiGoc(a(el), a(el, 'b')); }, xoa:function(el){ slXoa(a(el), a(el, 'b')); },
    ktLoc:function(el){ D.cauHinh.slKtLoc = a(el); luu(); slKTVe(a(el, 'b')); }, ktMo:function(el){ slKTMo(+a(el)); }, ktTim:function(el){ slKTTim(el.value); },
    dcPV:function(el){ SL_DC_PV = a(el); var o = document.getElementById('sl-kt'); if(o) o.innerHTML = slKTHTML(a(el, 'b')); }, dcChi:function(el){ slDCChi(a(el), a(el, 'b'), a(el, 'c')); },
    ndt:function(el){ SLM.ndt[a(el)] = el.value.trim(); slLuuMeta(); }, moGoc:function(el){ slMoGoc(a(el)); }, doiNgay:function(el){ slDoiNgay(a(el), a(el, 'b')); }, doiNgayGhi:function(el){ slDoiNgayGhi(a(el), a(el, 'b')); },
    doiLoai:function(el){ slDoiLoai(+a(el), el.value); }, doiKy:function(el){ slDoiKy(+a(el), el.value); }, goiYKy:function(el){ slDoiKy(+a(el), a(el, 'b')); }, ghiDaTich:function(){ slGhiDaTich(); },
    napMotLoai:function(el){ slNapMotLoai(el.value); }, napMotChon:function(){ slNapMotChon(); }, docLai:function(el){ slPhanTich(SL_NAP[0], a(el)); slKiemMot(SL_NAP[0], a(el), a(el, 'b')); },
    ghiMot:function(){ slGhiMot(); }, lamMoiGhi:function(){ slLamMoiGhi(); }, racTichHet:function(){ Array.prototype.forEach.call(document.querySelectorAll('.sl-rac-tich'), function(c){ c.checked = true; }); }, xoaRac:function(){ slXoaRac(); }};
  Object.keys(ds).forEach(function(k){ L[k] = lenh(ds[k]); }); return L;
})());
