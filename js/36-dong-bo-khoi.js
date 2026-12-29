/* ===== 3.225 (anh chốt 17/10/2026 — docs/KE_HOACH_3225_LUU.md): ĐỒNG BỘ DRIVE THEO KHỐI =====
   Khối (danh sách): vanban · lich (ghi chú) · scan (+ chữ ký · CCCD) · solieu (dữ liệu tháng) · hoso (bộ hồ sơ) · gdx (biểu mẫu) · chung (dấu xóa). Cài đặt: từ 3.226 theo khối (_Hệ thống/caidat/<khối>.json — xem cuối file). Trên Drive: _Hệ thống/khoi/<khối>__<lô>.json (thư mục phẳng).
   - Văn bản chia lô theo NĂM, Scan (+ chữ ký · CCCD) theo THÁNG, thùng rác theo khối gốc.
   - Kéo: mỗi phút 1 lệnh liệt kê thư mục (tên + giờ sửa) → file nào giờ sửa khác lần trước mới tải về, gộp.
   - Đẩy: chỉ file có nội dung đổi (so dấu băm lần đẩy trước); file trên Drive vừa bị máy khác sửa → tải về gộp trước rồi mới ghi.
   - KHÔNG có mục lục chung (2 máy ghi cùng lúc không đè nhau). Luật gộp GIỮ NGUYÊN: danh sách theo mục (bản sửa sau thắng, dấu xóa) — gopTuRemote;
     cài đặt theo khóa — chApDrive (mốc chBam chỉ đánh dấu đúng các khóa của file vừa đồng bộ).
   - Chuyển tiếp: vẫn đọc / ghi chimuc.json + cauhinh.json cho máy chưa cập nhật (chimuc.json ghi tối đa 1 lần / giờ);
     anh bật "Máy cũ đã cập nhật hết" (D.cauHinh.kdBoCu, đồng bộ) → thôi ghi chimuc.json. Tắt hẳn trên 1 máy: localStorage 'tuhoso_dbk' = 'tat'.
   - Lịch (lich.json), Số liệu (meta / khach_hang) giữ đường riêng như cũ. */
var KD_TM = '_Hệ thống/khoi', KD_DANG = null, KD_HEN = null, KD_BAO = false;
CH_RIENG.push('kdBam', 'kdKeo');   /* mốc đồng bộ riêng từng máy — không lên Drive */
var KD_KHOI_DS = {vanBan:'vanban', ghiChu:'lich', scan:'scan', kyAnh:'scan', duLieu:'solieu', boHS:'hoso', bieuMau:'gdx'};
function kdBat(){ var t = ''; try { t = localStorage.getItem('tuhoso_dbk'); } catch(e){} return t!=='tat'; }
function kdLo(ngan, m){
  var k = KD_KHOI_DS[ngan], t = String(m.ngay || m.taoLuc || m.luc || m.suaLuc || '');
  if(k==='vanban') return k+'__'+(/^\d{4}/.test(t) ? t.slice(0, 4) : 'khac');
  if(k==='scan') return k+'__'+(/^\d{4}-\d{2}/.test(t) ? t.slice(0, 7) : 'khac');
  return k+'__ds';
}
/* gói toàn bộ phần đồng bộ của máy này thành các file theo khối / lô — thứ tự khóa cố định để so dấu băm */
function kdGoi(){
  var F = {}, them = function(ten, ngan, m){ var f = F[ten] = F[ten] || {loai:'tuhoso-khoi', ngan:{}}; (f.ngan[ngan] = f.ngan[ngan] || []).push(m); };
  Object.keys(KD_KHOI_DS).forEach(function(ng){ (D[ng] || []).forEach(function(m){ if(m && !(typeof laFileHeThong==='function' && laFileHeThong(m))) them(kdLo(ng, m), ng, m); }); });
  (D.rac || []).forEach(function(m){ if(!m) return; var ten = (KD_KHOI_DS[m.khoCu] || 'chung')+'__rac'; them(ten, 'rac', m);
    if(Date.now()-new Date(m.xoaLuc || 0).getTime() < 60*864e5) (F[ten].daXoa = F[ten].daXoa || []).push({id:m.id, xoaLuc:m.xoaLuc}); });   /* như chimuc.json: máy khác chuyển mục vào thùng rác theo dấu này */
  /* cài đặt: GIỮ đường cauhinh.json (gộp theo khóa, chFileId — đã thử kỹ sự cố 09/10); chạy song song 2 đường làm lẫn mốc chBam (t117, t136) → tách cài đặt theo khối để bước sau */
  F['chung__xoa'] = {loai:'tuhoso-khoi', xoa:(D.daXoaHan || []).filter(function(t){ return Date.now()-new Date(t.luc).getTime() < 366*864e5; })};
  return F;
}
function kdBam(o){ return chBamChu(JSON.stringify(o)); }
/* gộp 1 file khối từ Drive vào máy này — trả true nếu máy này có đổi */
function kdGop(j){
  if(!j || j.loai!=='tuhoso-khoi') return false;
  var doi = 0;
  if(j.ngan || j.xoa){ var r = {}; Object.keys(j.ngan || {}).forEach(function(k){ r[k] = j.ngan[k]; }); if(j.xoa) r.daXoaHan = j.xoa; if(j.daXoa) r.daXoa = j.daXoa;
    CM_DANG_KEO = true; try { var kq = gopTuRemote(r); doi += kq.them + kq.xoa; } finally { CM_DANG_KEO = false; } }
  return doi > 0;
}
function kdThuMuc(){ return baoDamDuong(D.cauHinh.thumuc+'/'+KD_TM); }
function kdDanhSach(id){ return goiDrive('https://www.googleapis.com/drive/v3/files?q='+encodeURIComponent("'"+id+"' in parents and trashed=false")+'&fields=files(id,name,modifiedTime)&orderBy=createdTime&pageSize=1000')
  .then(function(kq){ var R = {}; (kq.files || []).forEach(function(f){ var n = f.name.replace(/\.json$/, ''); if(/\.json$/.test(f.name) && !/^td_/.test(f.name) && !R[n]) R[n] = f; }); return R; }); }   /* td_* = file nhật ký DBN (js/36b), không phải khối */   /* 3.628 (Đ5): trùng tên → bản tạo sớm nhất */
function kdTai(f){ return goiDrive('https://www.googleapis.com/drive/v3/files/'+f.id+'?alt=media'); }
function kdMoc(){ var c = D.cauHinh; if(!chLaDT(c.kdBam)) c.kdBam = {}; if(!chLaDT(c.kdKeo)) c.kdKeo = {}; return c; }
/* ⬇ kéo các file khối máy khác vừa sửa */
function kdKeoVe(){
  if(!kdBat() || !coTheNoiDrive() || !DR.sanSang) return Promise.resolve(0);
  var c = kdMoc(), doi = 0, idTM = '';
  return (kdDbnBat() ? DBN.nap('kd') : Promise.resolve()).then(kdThuMuc).then(function(id){ idTM = id; return kdDbnBat() ? DBN.ganTM('kd', id) : null; }).then(function(){ return kdDanhSach(idTM); }).then(function(R){
    var keo = Object.keys(R).filter(function(n){ return R[n].modifiedTime!==c.kdKeo[n]; }), daK = 0; if(keo.length && typeof TIEN!=='undefined') TIEN.bat('kdkeo', 'Nhận danh sách từ máy khác', keo.length);   /* 3.634 tiến độ */
    return keo.reduce(function(p, n){
      return p.then(function(){ if(typeof TIEN!=='undefined') TIEN.toi('kdkeo', ++daK); return kdTai(R[n]); }).then(function(j){
        if(kdGop(j)) doi++;
        c.kdKeo[n] = R[n].modifiedTime;
        var moi = kdGoi()[n]; if(moi && kdBam(moi)===kdBam(j)) c.kdBam[n] = kdBam(moi);   /* máy này không có gì riêng → khỏi đẩy lại */
      });
    }, Promise.resolve());
  }).then(function(){ if(typeof TIEN!=='undefined') TIEN.xong('kdkeo'); if(doi){ luu(); try { capNhatDau(); ve(); } catch(e){} } return doi; }, function(e){ if(typeof TIEN!=='undefined') TIEN.xong('kdkeo', e); throw e; });
}
/* ⬆ đẩy file khối có đổi (Drive vừa đổi thì gộp trước) */
function kdDay(){
  if(!kdBat() || !coTheNoiDrive() || !DR.sanSang) return Promise.resolve(0);
  if(KD_DANG) return KD_DANG;
  var c = kdMoc(), F = kdGoi(), doi = Object.keys(F).filter(function(n){ return kdBam(F[n])!==c.kdBam[n]; }), so = 0, idTM = '';
  if(!doi.length) return Promise.resolve(0);
  KD_DANG = (kdDbnBat() ? DBN.nap('kd') : Promise.resolve()).then(kdThuMuc).then(function(id){ idTM = id; return kdDbnBat() ? DBN.ganTM('kd', id) : null; }).then(function(){ return kdDanhSach(idTM); }).then(function(R){
    var dem = demChiMuc(goiChiMuc()), conTren = Object.keys(R).length, daD = 0;
    if(typeof TIEN!=='undefined') TIEN.bat('kdday', 'Đẩy danh sách lên Drive', doi.length);   /* 3.634 tiến độ */
    return doi.reduce(function(p, n){
      return p.then(function(){ if(typeof TIEN!=='undefined') TIEN.toi('kdday', ++daD);
        var f = R[n];
        return (f && f.modifiedTime!==c.kdKeo[n] ? kdTai(f).then(function(j){ kdGop(j); c.kdKeo[n] = f.modifiedTime; }) : Promise.resolve()).then(function(){
          var o = kdGoi()[n]; if(!o) return;
          if(dem===0 && conTren >= 3 && o.ngan){ if(!KD_BAO){ KD_BAO = true; baoLoi('Không ghi khối trống lên Drive (máy này đang trống, Drive còn dữ liệu). Vào 💾 Sao lưu để kiểm tra.'); } return; }   /* chặn ghi trống */
          return ghiJSONLenDrive(n+'.json', idTM, o, f ? {id:f.id} : null).then(function(r){ c.kdBam[n] = kdBam(o); if(r && r.modifiedTime) c.kdKeo[n] = r.modifiedTime; so++; });
        });
      });
    }, Promise.resolve());
  }).then(function(){ KD_DANG = null; if(typeof TIEN!=='undefined') TIEN.xong('kdday'); if(so) luu(); return kdDbn().then(function(){ return so; }); }, function(e){ KD_DANG = null; if(typeof TIEN!=='undefined') TIEN.xong('kdday', e); console.warn('Chưa đẩy được khối:', e); return 0; });
  return KD_DANG;
}
/* ---------- 3.627: đồng bộ nhật ký thay đổi (js/36b DBN) — sổ 'kd': <ngăn>|<id> = 1 mục danh sách (rac = thùng rác), xh|<id> = dấu xóa hẳn ---------- */
function kdDbnBat(){ return typeof DBN!=='undefined' && DBN.bat() && kdBat(); }
function kdDbnNgan(){ return Object.keys(KD_KHOI_DS).concat(['rac']); }
function kdDbnChup(){ var c = {};
  kdDbnNgan().forEach(function(ng){ (D[ng] || []).forEach(function(m){ if(m && m.id && !(typeof laFileHeThong==='function' && laFileHeThong(m))) c[ng+'|'+m.id] = m; }); });
  (D.daXoaHan || []).forEach(function(t){ if(t && t.id) c['xh|'+t.id] = t; }); return c; }
function kdDbnAp(k, v){ var i = k.indexOf('|'), ng = k.slice(0, i), id = k.slice(i+1), arr, j;
  if(ng==='xh'){ arr = D.daXoaHan = D.daXoaHan || []; j = arr.findIndex(function(x){ return x && x.id===id; });
    if(v===null){ if(j>=0) arr.splice(j, 1); return; } if(j>=0) arr[j] = v; else arr.push(v);
    (D.scan || []).forEach(function(x){ if(x && x.id===id && typeof xoaScanIm==='function') xoaScanIm(id); });   /* như gopTuRemote: xóa hẳn → bỏ ảnh trong máy */
    ['scan', 'kyAnh'].forEach(function(n){ var a = D[n] || [], q = a.findIndex(function(x){ return x && x.id===id; }); if(q>=0){ a.splice(q, 1); if(n==='kyAnh') xoaFile('hs_'+id); } });
    /* 3.671 (sửa gốc "bản scan khôi phục trống tên"): máy kia xóa hẳn bản đang ở Thùng rác (bấm tay / tự xóa 30 ngày) → máy này cũng bỏ ảnh trong máy;
       trước chỉ dò D.scan, ảnh của bản trong Thùng rác thành ảnh mồ côi → ♻ Khôi phục dựng lại bản trống tên */
    var r = D.rac || [], qr = r.findIndex(function(x){ return x && x.id===id; });
    if(qr>=0) kdXoaAnhScan(r.splice(qr, 1)[0]);
    if(KD_RAC_BO[id]){ kdXoaAnhScan(KD_RAC_BO[id]); delete KD_RAC_BO[id]; }
    return; }
  if(kdDbnNgan().indexOf(ng)<0) return;
  arr = D[ng] = D[ng] || []; j = arr.findIndex(function(x){ return x && x.id===id; });   /* sửa tại chỗ — HS.ds trỏ cùng mảng D.scan */
  if(v===null){ if(j>=0){ var bo = arr.splice(j, 1)[0];
      if(ng==='rac' && bo){ if((D.daXoaHan || []).some(function(t){ return t && t.id===id; })) kdXoaAnhScan(bo); else KD_RAC_BO[id] = bo; } }   /* 3.671: bỏ khỏi Thùng rác — xóa hẳn (có dấu xh) thì bỏ ảnh; chưa rõ (dấu xh tới sau / khôi phục) thì nhớ tạm */
    return; }
  if(j>=0) arr[j] = v; else arr.push(v); }
/* 3.671: ảnh trong máy của 1 bản scan đã xóa hẳn — chỉ ảnh trong máy (Drive máy kia đã lo); bản đang có trong danh sách Scan (đã khôi phục) thì không đụng */
var KD_RAC_BO = {};
function kdXoaAnhScan(m){
  if(!m || !(m.khoCu==='scan' || m.che) || (D.scan || []).some(function(x){ return x && x.id===m.id; })) return;
  (m.trang || []).forEach(function(t){ xoaFile('hs_'+(laTrangPDF(t) ? tachTrangPDF(t).nguon : t)); });
  xoaFile('hs_'+m.id+'_matTruoc'); xoaFile('hs_'+m.id+'_matSau');
}
function kdDbnDangKy(){ if(typeof DBN==='undefined' || DBN.SO.kd) return; DBN.dangKy('kd', {chup:kdDbnChup, ap:kdDbnAp}); }
/* lọc bản từ nơi khác (khối, chimuc.json máy cũ) trước khi gộp kiểu cũ (giờ máy): mục đã theo nhật ký (có tem) → bỏ, để không đè bản Drive xác nhận sau */
function kdDbnLoc(r){ if(!r || !kdDbnBat() || !DBN.TT.kd || !DBN.TT.kd.goc) return r; var co = function(k){ return DBN.laTem('kd', k); };
  var ra = {}; Object.keys(r).forEach(function(k){ ra[k] = r[k]; });
  kdDbnNgan().forEach(function(ng){ if(Array.isArray(ra[ng])) ra[ng] = ra[ng].filter(function(m){ return !(m && m.id && co(ng+'|'+m.id)); }); });
  if(Array.isArray(ra.daXoa)) ra.daXoa = ra.daXoa.filter(function(x){ return !(x && (co('rac|'+x.id) || Object.keys(KD_KHOI_DS).some(function(ng){ return co(ng+'|'+x.id); }))); });
  if(Array.isArray(ra.daXoaHan)) ra.daXoaHan = ra.daXoaHan.filter(function(x){ return !(x && co('xh|'+x.id)); });
  return ra; }
var KD_GOP_CU = gopTuRemote;
gopTuRemote = function(r){ return KD_GOP_CU(kdDbnLoc(r)); };   /* 3.627 cắm rút: tắt DBN → kdDbnLoc trả nguyên r */
setTimeout(function(){ if(typeof DBN!=='undefined'){ kdDbnDangKy(); DBN.nap('kd'); } }, 0);   /* js/36b nạp sau file này */
/* kéo nhật ký xong mới đẩy phần mình; có mục mới từ máy khác → lưu + vẽ lại */
function kdDbn(){ if(!kdDbnBat() || !coTheNoiDrive() || !DR.sanSang) return Promise.resolve(null); kdDbnDangKy();
  var idTM = ''; return DBN.nap('kd').then(kdThuMuc).then(function(id){ idTM = id; return DBN.ganTM('kd', id); }).then(function(){ return DBN.TT.kd.goc ? null : DBN.khoiDau('kd', kdDbnChup()); })
    .then(function(){ return DBN.dong('kd', idTM); }).then(function(x){
      if(x && x.keo){ CM_DANG_KEO = true; try { donFileHeThong(); if(typeof HS!=='undefined') HS.ds = D.scan; } catch(e){} finally { CM_DANG_KEO = false; } luu(); try { capNhatDau(); ve(); } catch(e){} }
      if(x) DBN.don('kd', idTM); return x; })
    .catch(function(e){ console.warn('Nhật ký khối chưa đồng bộ được', e); return null; }); }
function kdHen(){ if(!kdBat() || !coTheNoiDrive() || !DR.sanSang || CM_DANG_KEO) return; clearTimeout(KD_HEN); KD_HEN = setTimeout(function(){ kdDay(); }, 5000); }

/* nối vào đường cũ: mỗi lần lưu → hẹn đẩy khối; chimuc.json (máy cũ) tối đa 1 lần / giờ, thôi hẳn khi anh bật "Máy cũ đã cập nhật hết" */
var KD_HEN_CM_CU = henDongBoChiMuc;
henDongBoChiMuc = function(){
  if(!kdBat()) return KD_HEN_CM_CU();
  kdHen(); if(D.cauHinh.kdBoCu) return;
  var t = Date.parse(D.cauHinh.chiMucThoi || 0) || 0; if(Date.now()-t > 36e5) KD_HEN_CM_CU();
};
/* kéo về (mỗi phút / quay lại app / mở app): đẩy phần máy này đang chờ → kéo khối → rồi đọc chimuc.json (máy cũ có thể vừa ghi) */
var KD_TAI_CM_CU = taiChiMucTuDrive;
taiChiMucTuDrive = function(imLang){
  if(!kdBat()) return KD_TAI_CM_CU(imLang);
  return kdDay().then(kdKeoVe).then(kdDbn).then(function(){ return KD_TAI_CM_CU(imLang); }, function(){ return KD_TAI_CM_CU(imLang); });
};
/* giao diện: thêm vào nhóm 🗄 Nơi lưu (💾 Sao lưu) */
var KD_SL = kbSaoLuuHTML;
kbSaoLuuHTML = function(){
  var bat = kdBat(), n = Object.keys(kdMoc().kdKeo).length;
  return '<div class="hso-kb-nhom"><b>☁ Đồng bộ Drive theo khối</b> <small>(3.225: văn bản theo năm, scan theo tháng, cài đặt theo khối — chỉ gửi / tải phần đổi)</small>'+
    '<div class="sl-phu">'+(bat ? 'Đang bật'+(n ? ' · '+n+' file khối đã đồng bộ' : '') : 'Đã tắt trên máy này (chỉ dùng chimuc.json / cauhinh.json như cũ)')+
      ' · Máy cũ (chưa cập nhật): '+(D.cauHinh.kdBoCu ? '<b>đã cập nhật hết</b> — thôi ghi chimuc.json' : 'vẫn ghi chimuc.json mỗi giờ để máy cũ đọc')+'</div>'+
    '<div class="hang-nut"><button class="nho" data-lenh="f36.kdDoi">'+(bat ? 'Tắt trên máy này' : 'Bật trên máy này')+'</button>'+
      '<button class="nho" onclick="D.cauHinh.kdBoCu=!D.cauHinh.kdBoCu;luu();hsoKBHop(\'sl\')">'+(D.cauHinh.kdBoCu ? 'Ghi lại chimuc.json cho máy cũ' : 'Máy cũ đã cập nhật hết')+'</button>'+
      (bat && coTheNoiDrive() ? '<button class="nho" onclick="batChay(true);kdDay().then(kdKeoVe).then(function(){tatChay();bao(\'Đã đồng bộ khối.\',3);hsoKBHop(\'sl\')},function(e){tatChay();baoLoi(String(e))})">☁ Đồng bộ ngay</button>' : '')+'</div></div>'+KD_SL();
};
function kdDoi(){ try { if(kdBat()) localStorage.setItem('tuhoso_dbk', 'tat'); else localStorage.removeItem('tuhoso_dbk'); } catch(e){} bao(kdBat() ? 'Đã bật đồng bộ theo khối.' : 'Đã tắt đồng bộ theo khối trên máy này.', 4); try { hsoKBHop('sl'); } catch(e){} }

/* ===== 3.226 (bàn giao 3.225 mục "Việc tiếp" a): CÀI ĐẶT THEO KHỐI — chia CHÍNH cơ chế cauhinh.json thành file theo khối =====
   _Hệ thống/caidat/<khối>.json: mỗi file chỉ chứa khóa của khối đó; luật gộp GIỮ NGUYÊN (chApDrive theo khóa, chBam là dấu từng khóa — mỗi khóa thuộc đúng 1 file
   nên chỉ đánh dấu khóa của file vừa đồng bộ); mốc riêng từng file D.cauHinh.chKhoi[khối] = {keo: giờ sửa, id: mã file} (giống chKeoLuc / chFileId).
   cauhinh.json (máy cũ) KHÔNG còn là đường thứ 2 cùng luật: chỉ để máy cũ đọc / ghi — mốc riêng chCuBam (dấu từng khóa của bản cauhinh.json máy này thấy / ghi gần nhất):
   khóa nào trong cauhinh.json khác chCuBam = máy cũ vừa sửa → áp vào (theo luật chApDrive); máy này ghi lại cauhinh.json đầy đủ khi nội dung đổi — đến khi anh bật "Máy cũ đã cập nhật hết". */
CH_RIENG.push('chKhoi', 'chCuBam', 'chCuKeo', 'chCuNoi');
var CH_KHOI_LUAT = [[/^kt/, 'ktgs'], [/^(hoMoi|hso[A-Z]|loaiBoHS|boMau)$/, 'hoso'], [/^gdx/, 'gdx'],
  [/^(ccNho|kyChot|kyChung|pvChung|pvGon|pvGhim|pvKieu|sl[A-Z]|slgb|tk104Tay|tkChon|toCot|toNguong|mauBaoCao|maDaBo)/, 'solieu'],
  [/^(scan[A-Z]|ka[A-Z]|hsDS|hsKhoa|hsTuDrive)/, 'scan'], [/^(nhanGhiChu|nhanGCDaGop|nkChe|taNhacKhac)$/, 'lich'],
  [/^(loaiVB|tag[A-Z]|tuKhoa|kieuTen|vtLoai|nghiepVu|chuongTrinh|ctTen|phongSo|phongGanDay|tenCauTruc|soTrangDoc)/, 'vanban']];
function chKhoiCua(k){ for(var i=0;i<CH_KHOI_LUAT.length;i++) if(CH_KHOI_LUAT[i][0].test(k)) return CH_KHOI_LUAT[i][1]; return 'chung'; }   /* khóa chưa có trong bảng → Chung (không mất) */
function chKhoaCua(kh){ return chKhoa().filter(function(k){ return chKhoiCua(k)===kh; }); }
function chGoiKhoi(kh){ var o = {loai:'cau-hinh-khoi', khoi:kh, ban:1, ghiLuc:new Date().toISOString()}; chKhoaCua(kh).forEach(function(k){ o[k] = D.cauHinh[k]; }); return o; }
function chLoc(j, ds){ var r = {}; ds.forEach(function(k){ if(j && j[k]!==undefined) r[k] = j[k]; }); return r; }
function chDanhDauKhoa(ds){ var b = chLaDT(D.cauHinh.chBam) ? D.cauHinh.chBam : {}; ds.forEach(function(k){ if(D.cauHinh[k]!==undefined) b[k] = chBamKhoa(k); }); D.cauHinh.chBam = b; }
function chMayDoiKhoa(j, ds){ var b = D.cauHinh.chBam;
  return ds.some(function(k){ return j ? (j[k]===undefined || chBamChu(JSON.stringify(j[k]))!==chBamKhoa(k)) : (!chLaDT(b) || b[k]!==chBamKhoa(k)); }); }
function chNoiDungCu(o){ var r = {}; Object.keys(o).forEach(function(k){ if(k!=='ghiLuc') r[k] = o[k]; }); return chBamChu(JSON.stringify(r)); }
function chTaiJ(f){ return canToken().then(function(){ return fetch('https://www.googleapis.com/drive/v3/files/'+f.id+'?alt=media', {headers:{'Authorization':'Bearer '+DR.token}}); })
  .then(function(r){ if(!r.ok) throw new Error('Drive báo lỗi: '+r.status); return r.json(); }); }
function chKhoiDongBo(cheDo){
  if(!coTheNoiDrive()) return Promise.resolve({loi:'Chưa nối Drive.'});
  if(CH_DANG) return CH_DANG.then(function(){ return dongBoCauHinh(cheDo); });
  var c = D.cauHinh, idHT = '', idCD = '', fCu = null, R = {}, doi = 0, day = false, daChup = false;
  if(!chLaDT(c.chKhoi)) c.chKhoi = {};
  if(!chLaDT(c.chCuBam)) c.chCuBam = chLaDT(c.chBam) ? JSON.parse(JSON.stringify(c.chBam)) : null;   /* nâng cấp: chBam cũ = dấu bản cauhinh.json lần đồng bộ trước */
  var chup = function(){ if(!daChup && typeof KHO1!=='undefined'){ daChup = true; KHO1.chup('trước khi nhận cài đặt từ Drive'); } };
  if(typeof TIEN!=='undefined') TIEN.bat('ch', 'Đồng bộ cài đặt', 0);   /* 3.634 tiến độ */
  CH_DANG = baoDamDuong(c.thumuc+'/_Hệ thống').then(function(id){ idHT = id;
    return goiDrive('https://www.googleapis.com/drive/v3/files?q='+encodeURIComponent("name='"+TEN_CH+"' and trashed=false and '"+idHT+"' in parents")+'&fields=files(id,modifiedTime)&pageSize=1');
  }).then(function(kq){ fCu = kq && kq.files && kq.files[0] || null;
    return baoDamDuong(c.thumuc+'/_Hệ thống/caidat');
  }).then(function(id){ idCD = id; return chDbnBat() ? DBN.ganTM('ch', id) : null; }).then(function(){ return kdDanhSach(idCD); }).then(function(ds){ R = ds;
    /* ① cauhinh.json: chỉ nhận khóa máy cũ vừa sửa (khác chCuBam); lần đầu trên máy trống / bấm Lấy từ Drive → áp cả bản */
    var keo = !!fCu && (cheDo!=='tu' || fCu.modifiedTime!==c.chCuKeo || c.chFileId!==fCu.id);
    if(!keo) return null;
    return chTaiJ(fCu).then(function(j){ if(!j || j.loai!=='cau-hinh-tu-ho-so') return;
      var cu = c.chCuBam, lay = {};
      Object.keys(j).forEach(function(k){ if(k==='loai' || k==='ban' || k==='ghiLuc' || chRieng(k) || j[k]===undefined || j[k]===null) return;
        if(cheDo==='lay' || !chLaDT(cu) || cu[k]!==chBamChu(JSON.stringify(j[k]))) lay[k] = j[k]; });
      lay = chDbnLoc(lay, cheDo); if(Object.keys(lay).length){ chup(); doi += chApDrive(lay, cheDo==='lay'); }
      var b = {}; Object.keys(j).forEach(function(k){ if(!chRieng(k) && k!=='loai' && k!=='ban' && k!=='ghiLuc' && j[k]!==undefined && j[k]!==null) b[k] = chBamChu(JSON.stringify(j[k])); });
      c.chCuBam = b; c.chCuKeo = fCu.modifiedTime; c.chFileId = fCu.id; c.chCuNoi = chNoiDungCu(j);
    });
  }).then(function(){ return chDbn(idCD).then(function(n){ doi += n; }); }).then(function(){   /* 3.627/3.628: nhật ký cài đặt trước khối + cauhinh.json (kéo xong mới đẩy; khối / máy cũ ghi bản đã gồm nhật ký) */
    /* ② từng khối: kéo nếu Drive mới hơn / khác file → áp (luật cũ) → đẩy nếu máy này có khóa khác */
    var ten = {}; Object.keys(R).forEach(function(n){ ten[n] = 1; }); chKhoa().forEach(function(k){ ten[chKhoiCua(k)] = 1; });
    return Object.keys(ten).sort().reduce(function(p, kh){ return p.then(function(){
      var f = R[kh], m = c.chKhoi[kh] || {}, j = null;
      var keo = !!f && (cheDo!=='tu' || f.modifiedTime!==m.keo || m.id!==f.id);
      return (keo ? chTaiJ(f) : Promise.resolve(null)).then(function(x){
        if(x && x.loai==='cau-hinh-khoi'){ j = x; var lay = chLoc(j, Object.keys(j).filter(function(k){ return !chRieng(k) && k!=='loai' && k!=='ban' && k!=='ghiLuc' && k!=='khoi'; }));
          lay = chDbnLoc(lay, cheDo); if(Object.keys(lay).length){ chup(); doi += chApDrive(lay, cheDo==='lay'); } c.chKhoi[kh] = {keo:f.modifiedTime, id:f.id}; }
        var ds = chKhoaCua(kh);
        if(!ds.length && !f) return;
        if(!(!f || cheDo==='day' || chMayDoiKhoa(j, ds))){ chDanhDauKhoa(ds); return; }
        return ghiJSONLenDrive(kh+'.json', idCD, chGoiKhoi(kh), f ? {id:f.id} : null).then(function(r){ chDanhDauKhoa(ds); day = true;
          c.chKhoi[kh] = {keo:r && r.modifiedTime || '', id:r && r.id || (f && f.id) || ''}; });
      });
    }); }, Promise.resolve());
  }).then(function(){
    /* ③ cauhinh.json cho máy cũ: ghi lại khi nội dung đổi (đến khi anh bật "Máy cũ đã cập nhật hết") */
    if(c.kdBoCu) return;
    var o = goiCauHinh(), nd = chNoiDungCu(o);
    if(fCu && nd===c.chCuNoi && cheDo!=='day') return;
    return ghiJSONLenDrive(TEN_CH, idHT, o, fCu ? {id:fCu.id} : null).then(function(r){ day = true; c.chCuNoi = nd;
      var b = {}; chKhoa().forEach(function(k){ b[k] = chBamKhoa(k); }); c.chCuBam = b;
      if(r && r.modifiedTime) c.chCuKeo = r.modifiedTime; if(r && r.id) c.chFileId = r.id; c.chKeoLuc = c.chCuKeo; });
  }).then(function(){
    if(day) c.chGhiLuc = new Date().toISOString(); CH_CHU = chChuHienTai(); luu(); CH_DANG = null;
    if(doi){ try{ capNhatDau(); ve(); if(c.slTab==='kt' && typeof ktVeThe==='function' && KT_K) ktVeThe(); }catch(e){} }
    if(typeof TIEN!=='undefined') TIEN.xong('ch');
    return {doi:doi, day:day};
  }, function(e){ CH_DANG = null; if(typeof TIEN!=='undefined') TIEN.xong('ch', e); return {loi:(e && e.message) || String(e)}; });
  return CH_DANG;
}
/* ---------- 3.627: đồng bộ nhật ký thay đổi (js/36b DBN) — sổ 'ch': mỗi khóa cài đặt (không gồm khóa riêng từng máy CH_RIENG) = 1 mục ---------- */
function chDbnBat(){ return typeof DBN!=='undefined' && DBN.bat() && kdBat(); }
/* 3.628 (t188): cài đặt gộp SÂU tới 3 tầng (chGop) → mỗi ô tới tầng 3 = 1 mục nhật ký (khóa␟con␟ô), không coi cả khóa là 1 mục (2 máy sửa khác ô cùng dòng phải giữ cả hai) */
var CH_DBN_TACH = '\u001f';
function chDbnLaDT(v){ return !!v && typeof v==='object' && !Array.isArray(v); }
function chDbnPhang(c, duong, v, tang){ if(chDbnLaDT(v) && tang<3 && Object.keys(v).length){ Object.keys(v).forEach(function(k){ if(v[k]!==undefined) chDbnPhang(c, duong+CH_DBN_TACH+k, v[k], tang+1); }); return; } c[duong] = v; }
function chDbnChup(){ var c = {}; chKhoa().forEach(function(k){ if(k!=='dbnTat') chDbnPhang(c, k, D.cauHinh[k], 1); }); return c; }   /* 3.630: công tắc chung dbnTat luôn đi đường kiểu cũ */
function chDbnLay(o, ps){ for(var i=0;i<ps.length;i++){ if(!chDbnLaDT(o) || !(ps[i] in o)) return undefined; o = o[ps[i]]; } return o; }
function chDbnDat(goc, ps, v){ var o = goc; for(var i=0;i<ps.length-1;i++){ if(!chDbnLaDT(o[ps[i]])){ if(v===null) return goc; o[ps[i]] = {}; } o = o[ps[i]]; }
  var cuoi = ps[ps.length-1]; if(v===null){ delete o[cuoi];
    for(var n=ps.length-1;n>0;n--){ var cha = chDbnLay(goc, ps.slice(0, n)); if(chDbnLaDT(cha) && !Object.keys(cha).length){ var ong = n>1 ? chDbnLay(goc, ps.slice(0, n-1)) : goc; delete ong[ps[n-1]]; } else break; } }   /* bỏ nhánh rỗng do xóa */
  else o[cuoi] = v; return goc; }
function chDbnDangKy(){ if(typeof DBN==='undefined' || DBN.SO.ch) return;
  DBN.dangKy('ch', {chup:chDbnChup,
    ap:function(duong, v){ var ps = duong.split(CH_DBN_TACH), k = ps[0]; if(chRieng(k)) return;
      if(ps.length===1){ if(v===null) delete D.cauHinh[k]; else D.cauHinh[k] = v; }
      else { var g = {}; g[k] = chDbnLaDT(D.cauHinh[k]) ? D.cauHinh[k] : {}; chDbnDat(g, ps, v); if(g[k]===undefined) delete D.cauHinh[k]; else D.cauHinh[k] = g[k]; }
      chDanhDauKhoa([k]); }}); }   /* nhận qua nhật ký = đã đồng bộ (khối khỏi đẩy lại) */
/* ô đã theo nhật ký (có tem) → trong bản Drive gộp kiểu cũ, ô đó lấy GIÁ TRỊ MÁY NÀY (gộp cũ không đổi được ô đó, ô khác gộp như cũ); "Lấy từ Drive" thì lấy hết như cũ */
function chDbnLoc(lay, cheDo){ if(cheDo==='lay' || !chDbnBat() || !DBN.TT.ch || !DBN.TT.ch.goc) return lay; var r = JSON.parse(JSON.stringify(lay)), tem = DBN.TT.ch.tem;
  Object.keys(tem).forEach(function(duong){ var ps = duong.split(CH_DBN_TACH), k = ps[0]; if(!(k in r) || k==='dbnTat') return;
    if(ps.length===1){ delete r[k]; return; }
    var g = {}; g[k] = chDbnLaDT(r[k]) ? r[k] : {}; var v = chDbnLay(D.cauHinh, ps); chDbnDat(g, ps, v===undefined ? null : v);
    if(g[k]===undefined || (chDbnLaDT(g[k]) && !Object.keys(g[k]).length && !chDbnLaDT(D.cauHinh[k]))) delete r[k]; else r[k] = g[k]; });
  return r; }
function chDbn(idCD){ if(!chDbnBat() || !idCD) return Promise.resolve(0); chDbnDangKy();
  return DBN.nap('ch').then(function(){ return DBN.TT.ch.goc ? null : DBN.khoiDau('ch', DBN.SO.ch.chup()); })
    .then(function(){ return DBN.dong('ch', idCD); }).then(function(x){ if(x) DBN.don('ch', idCD); return x && x.keo || 0; })
    .catch(function(e){ console.warn('Nhật ký cài đặt chưa đồng bộ được', e); return 0; }); }
setTimeout(function(){ if(typeof DBN!=='undefined'){ chDbnDangKy(); DBN.nap('ch'); } }, 0);
var CH_DB_CU = dongBoCauHinh;
dongBoCauHinh = function(cheDo){ return kdBat() ? chKhoiDongBo(cheDo) : CH_DB_CU(cheDo); };

/* ---------- 3.476 (Đ4 kế hoạch dọn): LỆNH data-lenh="f36.*" — tools/doi_onclick.py chuyển từ onclick viết thẳng; mỗi lệnh gọi đúng hàm cũ, tham số ở data-a1…, data-dong="1" = đóng hộp trước ---------- */
gdDangKy('f36', gdLenh({
  kdDoi:function(el, ev){ kdDoi(); }
}));
