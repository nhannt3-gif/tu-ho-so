/* ===== 3.596 A9a (anh 03/12/2026: "phần KQGD và CLT em nên rút ra không gắn chỗ Nạp và KT, coi như đây là 1 chức năng lưu văn bản PDF" ·
   "em cứ lưu trong ma trận PDF, mỗi loại là 1 nút chip" · "ma trận PDF đang ở Tủ tài liệu như hiện tại" · "em cứ phát triển hoàn chỉnh ma trận KQGD trước"):
   🗄 KPDF — KHO RIÊNG CỦA 🗂 MA TRẬN PDF (bước 1: KQGD) =====
   - Lý do: KQGD lưu chung kho Số liệu (SLM) → dính Nạp & KT (cột ngày thừa, "Xóa bản theo ngày cũ" — DS 10C bị xóa nhầm 3.594). Kho riêng: không vào sổ kho Số liệu,
     DANH_MUC_NAP, Dọn kho, xóa bản theo ngày cũ, đồng bộ số liệu.
   - Drive: <Tủ hồ sơ>/Ma trận PDF/so_ma_tran_pdf.json (sổ: danh mục + bảng đọc từ PDF, nén như kho) · <Tủ hồ sơ>/Ma trận PDF/KQGD/<năm>/<tên chuẩn>.pdf.
     Máy: khóa IDB kpdf_so (sổ) + kpdf_g_<loại>_<kỳ> (bản PDF) — xem được khi chưa nối Drive.
   - Đồng bộ: sổ gộp theo luc (mới hơn thắng) + xoa; PDF chưa đẩy (choDay) đẩy khi nối Drive.
   - Chuyển 1 lần: ô KQGD đang ở kho Số liệu → sổ này (bảng đọc lại từ kho), file PDF trên Drive DỜI sang thư mục mới (không tải lại, không xóa),
     rồi bỏ ô khỏi kho Số liệu (dấu SLM.xoa — máy khác chỉ bỏ bản trong máy, js/22-so-lieu slGopMeta). Cần nối Drive; chưa nối thì để nguyên chờ lần sau.
   - Cửa: KPDF.ds(fn) · KPDF.bang(loai, ky) · KPDF.docBang(loai, ky) → {v, n, cot} (slMoBang đọc) · KPDF.layGoc(e) → Blob · KPDF.ghi(kq) · KPDF.dongBo() · KPDF.la(loai).
   ES5, 1 không gian tên (QUY_CHUAN mục 13). Cắm rút: bỏ dòng <script> → KQGD quay về kho Số liệu như 3.595 (dữ liệu đã chuyển nằm ở sổ riêng, không mất). */
var KPDF = (function(){
  var M = {S:{v:1, muc:{}, xoa:{}}, da:false, dang:null, dongDang:null, THU:'Ma trận PDF', SO:'so_ma_tran_pdf.json'};
  M.THEM = [];   /* 3.618 A9c: gói khác đăng ký loại của mình {la(loai), thuMuc(e), ten(e)} — vd 10C (js/99ib P10C) */
  M.them = function(loai){ return M.THEM.find(function(x){ return x.la(loai); }) || null; };
  M.la = function(loai){ return (typeof KQPDF!=='undefined' && KQPDF.laLoai(loai)) || M.laCLT(loai) || !!M.them(loai); };   /* 3.596 KQGD · 3.607 A9b CLT02 · 3.618 gói đăng ký */
  M.laCLT = function(loai){ return typeof CLT!=='undefined' && CLT.laLoai(loai) && loai!=='cltT_X'; };
  M.khoa = function(loai, ky){ return loai+'|'+ky; };
  M.thuMuc = function(){ return D.cauHinh.thumuc+'/'+M.THU; };
  M.thuMucLoai = function(e){ var x = M.them(e.loai); if(x) return x.thuMuc(e); return M.thuMuc()+'/'+(M.laCLT(e.loai) ? 'CLT02' : 'KQGD')+'/'+String(e.ngay || e.ky).slice(0, 4); };
  M.ten = function(e){ var x = M.them(e.loai); return x ? x.ten(e) : slTenGoc(e); };   /* tên chuẩn KQGD_<TênĐiểm>_<ngày>.pdf (SL_MA từ js/99b) */
  M.nap = function(){ if(M.da) return Promise.resolve(M.S); if(M.dang) return M.dang;
    return M.dang = docFile('kpdf_so').then(function(s){ if(s && s.muc) M.S = s; M.S.xoa = M.S.xoa || {}; M.da = true; M.dang = null; return M.S; }, function(){ M.da = true; M.dang = null; return M.S; }); };
  M.luu = function(){ return luuFile('kpdf_so', M.S); };
  M.ds = function(fn){ return Object.keys(M.S.muc).map(function(k){ return M.S.muc[k]; }).filter(function(e){ return e && (!fn || fn(e)); }); };
  M.bang = function(loai, ky){ return M.S.muc[M.khoa(loai, ky)] || null; };
  M.docBang = function(loai, ky){ var e = M.bang(loai, ky); return Promise.resolve(e && e.b ? {v:1, loai:loai, ky:ky, ngay:e.ngay, n:e.b.n, cot:e.b.cot} : null); };
  M.layGoc = function(e){ return docFile('kpdf_g_'+e.loai+'_'+e.ky).then(function(b){ if(b) return b; if(e.id && coTheNoiDrive()) return slTaiBlob(e.id); return null; }).catch(function(){ return null; }); };
  /* ghi 1 file đã đọc (kq của slDocFile) — thay bản cũ cùng ô: bản PDF cũ trên Drive vào Thùng rác Drive (lấy lại được) */
  M.ghi = function(kq){
    if(!kq || kq.loi || !M.la(kq.loai) || !kq.ky || !kq.rows) return Promise.reject(new Error('File chưa đọc được hoặc chưa có kỳ'));
    return M.nap().then(function(){
      var k = M.khoa(kq.loai, kq.ky), cu = M.S.muc[k];
      slNen.them = kq.them || {}; var b = {n:kq.rows.length, cot:slNen(kq.rows, kq.truong)}; slNen.them = null;
      var e = {loai:kq.loai, ky:kq.ky, ngay:kq.ngay || kq.ky, tenFile:kq.ten, kich:kq.kich, hash:kq.hash, soDong:kq.rows.length, tong:kq.tong, b:b,
        luc:new Date().toISOString(), may:maMayCua(), ban:APP_BAN, choDay:true, id:''};
      if(cu && cu.id) e.cuId = [cu.id, cu.cuId].filter(Boolean).join(',');
      M.S.muc[k] = e; delete M.S.xoa[k]; M.RAM = {}; if(M.laCLT(kq.loai)) KHO.boXoa(kq.ky);   /* CLT02 đổi → bộ kỳ dựng lại để thẻ tổ / phiếu phiên / CT180 thấy số mới */
      return luuFile('kpdf_g_'+kq.loai+'_'+kq.ky, kq.file).then(M.luu).then(function(){ setTimeout(function(){ M.dongBo().catch(function(){}); }, 50); return e; });
    });
  };
  /* ---------- Drive ---------- */
  M.timSo = function(idTM){ return goiDrive('https://www.googleapis.com/drive/v3/files?q='+encodeURIComponent("'"+idTM+"' in parents and name='"+M.SO+"' and trashed=false")+'&fields=files(id,modifiedTime)&orderBy=createdTime')   /* 3.628 (Đ5): bản tạo sớm nhất */
    .then(function(r){ return (r && r.files || [])[0] || null; }); };
  M.gop = function(r){ var doi = false; if(!r || !r.muc) return false;
    Object.keys(r.xoa || {}).forEach(function(k){ if(!M.S.xoa[k] || r.xoa[k]>M.S.xoa[k]){ M.S.xoa[k] = r.xoa[k]; doi = true; } });
    Object.keys(r.muc).forEach(function(k){ var a = M.S.muc[k], b = r.muc[k]; if(b && (!a || (b.luc||'')>(a.luc||''))){ M.S.muc[k] = b; doi = true; } });
    Object.keys(M.S.xoa).forEach(function(k){ var a = M.S.muc[k]; if(a && (a.luc||'')<M.S.xoa[k]){ delete M.S.muc[k]; xoaFile('kpdf_g_'+a.loai+'_'+a.ky); doi = true; } });
    return doi; };
  M.day1 = function(e){ return M.layGoc(e).then(function(blob){ if(!blob) return;
    return baoDamDuong(M.thuMucLoai(e)).then(function(idTM){ return slGhiBlob(M.ten(e), idTM, blob, '', {description:'Tên gốc: '+(e.tenFile||'')}); })
      .then(function(r){ e.id = r.id; delete e.choDay; (e.cuId ? String(e.cuId).split(',') : []).forEach(function(id){ if(id) xoaFileDrive(id).catch(function(){}); }); delete e.cuId; }); }); };
  /* ---------- 3.626: đồng bộ nhật ký thay đổi (js/36b DBN) — sổ 'kp' (m|ô = 1 file PDF đã đọc, x|ô = dấu xóa) ---------- */
  M.DBN_BO = {m:'muc', x:'xoa'};
  M.dbnChuan = function(l, v, goc){ if(l!=='m' || !v) return v; if(v.choDay && !goc) return {__cho:1};   /* PDF chưa đẩy xong → giữ chỗ */
    var b = {}; Object.keys(v).forEach(function(k){ if(['choDay', 'cuId'].indexOf(k)<0) b[k] = v[k]; }); return b; };
  M.dbnDangKy = function(){ if(typeof DBN==='undefined' || DBN.SO.kp) return; DBN.dangKy('kp', {
    chup:function(){ return DBN.chupTu(M.S, M.DBN_BO, M.dbnChuan); },
    ap:function(k, v){ var i = k.indexOf('|'), l = k.slice(0, i), o = k.slice(i+1), a = M.S.muc[o];
      if(l==='x'){ if(v===null) delete M.S.xoa[o]; else M.S.xoa[o] = v; return; }
      if(l!=='m') return; M.RAM = {};
      if(v===null){ if(a){ delete M.S.muc[o]; xoaFile('kpdf_g_'+a.loai+'_'+a.ky); } return; }
      M.S.muc[o] = JSON.parse(JSON.stringify(v)); if(a && a.hash!==v.hash) xoaFile('kpdf_g_'+a.loai+'_'+a.ky); } }); };
  M.dongBo = function(){
    if(!coTheNoiDrive() || !DR.sanSang) return M.nap();
    if(M.dongDang){ M.canLai = 1; return M.dongDang; }   /* 3.622 (TK 1 rà mã): gọi lúc đang chạy → xong lượt chạy bù 1 lượt (file vừa ghi được đẩy + có id) */
    M.dbnDangKy(); var dbn = typeof DBN!=='undefined' && DBN.bat();   /* 3.626: tắt ('tuhoso_dbn'='tat') thì như 3.622 */
    var idTM = '', so = null, loiSo = false, gocDr = null;
    return M.dongDang = M.nap().then(function(){ return dbn ? DBN.nap('kp') : null; }).then(function(){ return baoDamDuong(M.thuMuc()); }).then(function(id){ idTM = id; return dbn ? DBN.ganTM('kp', idTM) : null; }).then(function(){ return M.timSo(idTM); }).then(function(f){ so = f;
      return f ? goiDrive('https://www.googleapis.com/drive/v3/files/'+f.id+'?alt=media').then(function(r){ if(!r || !r.muc) loiSo = true; else { gocDr = r; M.gop(dbn ? DBN.locGoc('kp', r, M.DBN_BO, M.dbnChuan) : r); } }).catch(function(){ loiSo = true; }) : null; })   /* 3.622 (TK 1 rà mã): đọc sổ Drive lỗi → KHÔNG ghi đè sổ Drive lượt này */
      .then(M.chuyen)
      .then(function(){ var cho = M.ds(function(e){ return e.choDay; }), da = 0; if(cho.length && typeof TIEN!=='undefined' && 1) TIEN.bat('kpdf', 'Đẩy PDF Ma trận lên Drive', cho.length);   /* 3.634 tiến độ */
        return cho.reduce(function(p, e){ return p.then(function(){ return M.day1(e).catch(function(){}).then(function(){ da++; if(typeof TIEN!=='undefined' && 1) TIEN.toi('kpdf', da); }); }); }, Promise.resolve()).then(function(){ if(typeof TIEN!=='undefined' && 1) TIEN.xong('kpdf'); }); })
      .then(function(){ if(!dbn || loiSo) return;   /* 3.626: kéo nhật ký xong mới đẩy phần mình; lỗi → không ghi sổ gốc */
        return DBN.khoiDau('kp', DBN.chupTu(gocDr, M.DBN_BO, M.dbnChuan, 1)).then(function(){ return DBN.dong('kp', idTM); }).catch(function(e){ console.warn('Nhật ký Ma trận PDF chưa đồng bộ được', e); loiSo = true; }); })
      .then(function(){ M.S.luc = new Date().toISOString(); return M.luu(); })
      .then(function(){ if(loiSo) return; var ban = M.S; if(dbn){ ban = JSON.parse(JSON.stringify(M.S)); ban.dbn = {tem:DBN.temGhi('kp')}; }
        return slGhiBlob(M.SO, idTM, new Blob([JSON.stringify(ban)], {type:'application/json'}), so ? so.id : '', null, 1).then(function(){ if(dbn) DBN.don('kp', idTM); }); })
      .then(function(){ M.dongDang = null; if(M.canLai){ M.canLai = 0; return M.dongBo(); } return M.S; }, function(er){ M.dongDang = null; M.canLai = 0; throw er; });
  };
  /* ---------- chuyển 1 lần từ kho Số liệu ---------- */
  M.cu = function(){ return typeof KHO==='undefined' ? [] : KHO.dsBang().filter(function(e){ return e && M.la(e.loai); }); };
  M.doi = function(id, cha, ten){ return goiDrive('https://www.googleapis.com/drive/v3/files/'+id+'?fields=parents').then(function(r){
      var bo = (r && r.parents || []).filter(function(p){ return p!==cha; }).join(',');
      return goiDrive('https://www.googleapis.com/drive/v3/files/'+id+'?addParents='+cha+(bo ? '&removeParents='+bo : '')+'&fields=id', {method:'PATCH', headers:{'Content-Type':'application/json'}, body:JSON.stringify({name:ten})}); }); };
  M.chuyen = function(){
    var ds = M.cu(); if(!ds.length || !coTheNoiDrive() || !DR.sanSang) return Promise.resolve(0);
    var n = 0, luc = new Date().toISOString();
    return ds.reduce(function(p, e){ return p.then(function(){
      var k = M.khoa(e.loai, e.ky), co = M.S.muc[k], dich = null;
      return KHO.docBang(e.loai, e.ky).then(function(b){
        if(!b || !b.cot) throw new Error('chưa đọc được bảng');
        dich = {loai:e.loai, ky:e.ky, ngay:e.ngay || e.ky, tenFile:e.tenFile, kich:e.kich, hash:e.hash, soDong:e.soDong, tong:e.tong, b:{n:b.n, cot:(typeof slJsonThay==='function' ? JSON.parse(JSON.stringify(b.cot, slJsonThay)) : b.cot)},   /* 3.653: bảng máy dạng gọn → mảng thường (sổ KPDF lên Drive bằng JSON) */
          luc:e.luc || luc, may:e.may, ban:e.ban, id:e.goc || '', tuKho:luc};
        return docFile('sl_g_'+e.loai+'_'+e.ky).then(function(g){ return g ? luuFile('kpdf_g_'+e.loai+'_'+e.ky, g) : null; });
      }).then(function(){ if(!e.goc){ dich.choDay = true; return; } return baoDamDuong(M.thuMucLoai(dich)).then(function(cha){ return M.doi(e.goc, cha, M.ten(dich)); }); })
      .then(function(){ if(!co || (co.luc||'')<=(dich.luc||'')) M.S.muc[k] = dich;
        KHO.boO(e.loai, e.ky, luc);
        if(e.dl) xoaFileDrive(e.dl).catch(function(){});   /* bảng đọc nhanh của kho Số liệu — đã chép vào sổ riêng; vào Thùng rác Drive (lấy lại được) */
        n++; }).catch(function(er){ console.warn('KPDF chuyển '+k+' chưa được', er); });   /* lỗi 1 ô: để nguyên ô ở kho Số liệu, lần sau chuyển tiếp */
    }); }, Promise.resolve()).then(function(){ if(!n) return 0; return M.luu().then(KHO.luuSo).then(function(){ bao('🗂 Ma trận PDF: đã chuyển '+n+' file KQGD sang kho riêng của ma trận (Tủ hồ sơ › Ma trận PDF) — không còn trong kho Số liệu / Nạp & KT.', 8); return n; }); });
  };
  /* ---------- 3.607 A9b: CLT02 vào bộ số liệu kỳ (cùng luật chọn kỳ như kho Số liệu slKyDung: đúng kỳ; kỳ ngày → ngày gần nhất trước đó trong tháng → cuối tháng trước) ---------- */
  M.RAM = {};
  M.dong = function(e){ var k = M.khoa(e.loai, e.ky); if(!M.RAM[k]) M.RAM[k] = slMoBang({v:1, loai:e.loai, ky:e.ky, n:e.b.n, cot:e.b.cot}); return M.RAM[k]; };
  M.kyDung = function(loai, ky){ ky = String(ky||''); if(M.bang(loai, ky)) return ky; if(ky.length<=7) return '';
    var th = ky.slice(0, 7), ng = M.ds(function(e){ return e.loai===loai && String(e.ky).length>7 && String(e.ky).slice(0, 7)===th && e.ky<ky; }).map(function(e){ return e.ky; }).sort();
    if(ng.length) return ng[ng.length-1]; var tr = kyLui(th, -1); return M.bang(loai, tr) ? tr : ''; };
  M.bom = function(B){ if(!B || !B.co) return; var loai = {}; M.ds(function(e){ return M.laCLT(e.loai) && e.b; }).forEach(function(e){ loai[e.loai] = 1; });
    Object.keys(loai).forEach(function(l){ if(B.co[l]) return; var kd = M.kyDung(l, B.ky); if(!kd) return; var e = M.bang(l, kd); if(!e || !e.b) return; B.co[l] = M.dong(e); B.nguon[l] = kd; }); };
  if(typeof KHO!=='undefined' && KHO.boThem) KHO.boThem(M.bom);
  /* 3.611: đọc lại 1 lần file đã lưu chưa có tiêu đề cột / đủ cột (nạp trước 3.611) — từ bản gốc trong máy / Drive, không cần anh nạp lại */
  M.docLai = function(){ if(M.dangDocLai) return M.dangDocLai; var ds = M.ds(function(e){ return e.b && !(e.tong && e.tong.cot) && !e.khongDocLai; }), n = 0;
    if(!ds.length || typeof slDocFile!=='function') return Promise.resolve(0);
    return M.dangDocLai = ds.reduce(function(p, e){ return p.then(function(){ return M.layGoc(e).then(function(blob){ if(!blob){ e.khongDocLai = 1; return; }
        return slDocFile(new File([blob], e.tenFile || M.ten(e))).then(function(kq){ if(!kq || kq.loi || kq.loai!==e.loai || !kq.rows){ e.khongDocLai = 1; return; }
          slNen.them = kq.them || {}; e.b = {n:kq.rows.length, cot:slNen(kq.rows, kq.truong)}; slNen.them = null; e.tong = kq.tong; e.soDong = kq.rows.length; e.luc = new Date().toISOString(); e.docLai = APP_BAN; n++;
          if(M.laCLT(e.loai)) KHO.boXoa(e.ky); }); }).catch(function(){ e.khongDocLai = 1; }); }); }, Promise.resolve())
      .then(function(){ M.RAM = {}; M.dangDocLai = null; return n ? M.luu().then(function(){ setTimeout(function(){ M.dongBo().catch(function(){}); }, 50); return n; }) : n; }); };
  /* mở app: đọc sổ trong máy; nối Drive xong thì đồng bộ (+ chuyển 1 lần) */
  M.batDau = function(){ M.nap().then(function(){ M.ds().forEach(function(e){ if(typeof KQPDF!=='undefined' && KQPDF.laLoai(e.loai)) KQPDF.dangKy(e.loai, e.tong && e.tong.diem); else if(M.laCLT(e.loai) && CLT.dangKy) CLT.dangKy(e.loai, e.tong && e.tong.xa); }); });
    var lan = 0, thu = function(){ if(coTheNoiDrive() && DR.sanSang && typeof KHO!=='undefined') return M.dongBo().catch(function(er){ console.warn('KPDF đồng bộ', er); }); if(++lan<40) setTimeout(thu, 15000); };
    setTimeout(thu, 8000); };
  if(typeof document!=='undefined') setTimeout(M.batDau, 0);
  return M;
})();
