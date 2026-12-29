/* ==========================================================
   3.671 (anh 21/12 "lỗi bị mất thông tin tài liệu scan" → "sửa từ gốc" · "các file đã lưu tên đúng chuẩn"):
   BẢN SCAN KHÔI PHỤC — dễ nhận, dễ dọn (cắm rút: bỏ file + dòng <script> là như cũ)
   - Bản ♻ Khôi phục (js/07 lapScanKhoiPhuc) = ảnh còn trong máy mà không bản nào trỏ tới → bản tạm trống tên, chưa gắn khách.
     Bản gốc tên chuẩn (MãKH - Họ tên) vẫn còn trong tủ / Drive; bản khôi phục thường là bản THỪA.
   - Nút lọc ♻ Bản khôi phục (n) trên thanh Chờ sắp xếp — chỉ lọc để xem, xóa vẫn bằng tích ☐ → 🗑 Xóa (vào Thùng rác).
   - Bản khôi phục cùng số CCCD với 1 bản đã có (tên chuẩn / đã gắn khách) → ⧉ "Trùng bản đã có" ở cột Trạng thái;
     🧹 Sắp xếp KHÔNG tự xếp các bản này (tránh lưu thêm bản "(2)" + đẩy trùng lên Drive) — hiện riêng 1 khối để anh xem, xóa.
   - Không tự xóa, không sửa dữ liệu.
   ========================================================== */
var SKP = {
  bat:false,   /* đang lọc ♻ Bản khôi phục */
  bd:null,     /* bảng số CCCD → bản đã có (dựng lại mỗi lần vẽ) */
  cho:function(k){ return !!(k && k.khoiPhuc && !k.maKH && !k.khoaCCCD); },
  so:function(k){ var c = k.cccd || k.khoaCCCD || (k.cccdDoc || {}).cccd || '';
    if(!c && k.maKH && typeof KHO!=='undefined' && KHO.dsKhach){ try{ c = (KHO.dsKhach()[k.maKH] || {}).cccd || ''; }catch(e){} }
    return String(c).replace(/\D/g, ''); },
  dung:function(){ var bd = {};
    (D.scan || []).forEach(function(x){ if(!x || x.che==='tailieu' || SKP.cho(x)) return; var s = SKP.so(x); if(s && !bd[s]) bd[s] = x; });
    SKP.bd = bd; return bd; },
  /* bản đã có trùng số CCCD với bản khôi phục k (chưa gắn khách) — không có thì null */
  trung:function(k){ if(!SKP.cho(k) || k.che==='tailieu') return null; var s = SKP.so(k); if(!s) return null;
    var x = (SKP.bd || SKP.dung())[s]; return x && x.id!==k.id ? x : null; },
  dem:function(){ return (D.scan || []).filter(SKP.cho).length; },
  doi:function(){ SKP.bat = !SKP.bat; veScan(); }
};

/* lọc danh sách tab Scan (mọi kiểu xem: Bảng / Danh sách / Cây) */
var SKP_LOC_CU = locChuan;
locChuan = function(tab, ds){ var r = SKP_LOC_CU.apply(this, arguments);
  if(tab!=='scan' || !SKP.bat) return r;
  if(!SKP.dem()){ SKP.bat = false; return r; }
  return r.filter(SKP.cho); };

/* cột Trạng thái của Bảng: ⧉ trùng bản đã có */
var SKP_COT_CU = bangCot;
bangCot = function(tab){ var cot = SKP_COT_CU.apply(this, arguments); if(tab!=='scan') return cot;
  cot.forEach(function(c){ if(c.ma!=='tt' || !c.o) return; var o = c.o;
    c.o = function(k){ var x = SKP.trung(k); return o(k)+(x ? '<span class="bt-tt skp-trung" title="Trùng số CCCD với bản đã có: '+coChuHTML(x.ten || '')+' — bản khôi phục này là bản thừa">⧉</span>' : ''); }; });
  return cot; };

/* thanh Chờ sắp xếp: nút lọc */
var SKP_VE_CU = veScan;
veScan = function(){ SKP.bd = null; SKP_VE_CU.apply(this, arguments);
  var t = document.querySelector('#tr4 .sx-thanh'), n = SKP.dem(); if(!t || !n) return;
  var tr = (D.scan || []).filter(function(k){ return SKP.trung(k); }).length;
  t.insertAdjacentHTML('beforeend', '<button data-lenh="skp.loc" class="'+(SKP.bat ? 'bat' : '')+'" title="Bản dựng lại từ ảnh còn trong máy (chưa gắn khách)'+(tr ? ' — '+tr+' bản trùng bản đã có (⧉)' : '')+'. Bấm lại để bỏ lọc.">♻ Bản khôi phục ('+n+')'+(tr ? ' · ⧉ '+tr+' trùng' : '')+'</button>'+
    (typeof coTheNoiDrive==='function' && coTheNoiDrive() ? '<button data-lenh="skp.noi" title="Đọc thư mục '+SXT.cho+' trên Drive (chỉ đọc), ghép bản khôi phục với file cùng số CCCD — xem trước rồi mới nối">☁ Nối lại từ Drive</button>' : ''));
};

/* 🧹 Sắp xếp: bản khôi phục trùng bản đã có → không tự xếp, khối riêng */
var SKP_KH_CU = sxKeHoach;
sxKeHoach = function(){ SKP.bd = null; var R = SKP_KH_CU.apply(this, arguments); R.kpTrung = [];
  ['khop', 'goiY', 'trung', 'chua'].forEach(function(n){ R[n] = (R[n] || []).filter(function(x){ var y = !x.ka && SKP.trung(x.k);
    if(y) R.kpTrung.push({k:x.k, x:y, tu:x.tu}); return !y; }); });
  return R; };
var SKP_SX_VE_CU = sxVeSapXep;
sxVeSapXep = function(){ SKP_SX_VE_CU.apply(this, arguments);
  var R = SXP, ch = document.querySelector('#hop-in .sx-chan'); if(!R || !ch || !(R.kpTrung || []).length) return;
  ch.insertAdjacentHTML('beforebegin', '<details class="sx-khoi"><summary class="vang"><b>⧉ Bản khôi phục trùng bản đã có — không tự xếp</b> — '+R.kpTrung.length+' bản</summary>'+
    '<div class="sx-hd">Cùng số CCCD với bản đã lưu tên chuẩn → bản thừa. Xem ở tab Scan › ♻ Bản khôi phục (dấu ⧉), tích ☐ rồi 🗑 Xóa (vào Thùng rác).</div>'+
    '<table class="to-bang luoi sx-bang"><thead><tr><th class="sx-c2">Bản khôi phục</th><th class="sx-c3">Bản đã có</th></tr></thead><tbody>'+
    R.kpTrung.map(function(y){ return '<tr><td class="sx-c2">'+coChuHTML(y.tu || '')+'</td><td class="sx-c3">'+coChuHTML(y.x.ten || '')+'</td></tr>'; }).join('')+
    '</tbody></table></details>');
};

/* ---------- 3.672 (anh 21/12: ảnh thư mục Drive "Scan chờ sắp xếp" còn đủ PDF + 2 mặt → "em chỉ cần đọc chỉ mục lại thư mục chứa" → "code"):
   ☁ NỐI LẠI TỪ DRIVE — chỉ ĐỌC thư mục chờ trên Drive (không sửa / dời / xóa gì trên Drive), ghép bản ♻ khôi phục với bộ file cùng số CCCD
   (PDF "cccd-<số>[ (n)]" + "… - Mặt trước / Mặt sau[ (n)]"); xem trước → anh bấm Nối mới ghi: bản lấy lại tên file Drive + mã PDF + 2 ảnh, bỏ dấu ♻.
   Không chắc (nhiều bộ cùng số, nhiều bản cùng số, không đọc ra số, bản Tài liệu) → giữ nguyên. ---------- */
SKP.NOI = null;   /* kế hoạch nối đang xem */
SKP.boc = function(ten){   /* tên file Drive → {khoa, so, mat, pdf, anh} */
  var t = String(ten || ''), duoi = (/\.(\w+)$/.exec(t) || ['', ''])[1].toLowerCase(), g = t.replace(/\.\w+$/, '');
  var n = (/\s*\((\d+)\)\s*$/.exec(g) || ['', ''])[1]; g = g.replace(/\s*\(\d+\)\s*$/, '');
  var mat = /\s-\s*M[ặa]t\s+tr[ưu][ớo]c\s*$/i.test(g) ? 'truoc' : /\s-\s*M[ặa]t\s+sau\s*$/i.test(g) ? 'sau' : '';
  g = g.replace(/\s-\s*M[ặa]t\s+(tr[ưu][ớo]c|sau)\s*$/i, '').trim();
  var so = (String(g).match(/\d{9,12}/g) || []).pop() || '';
  return {khoa:g+(n ? ' ('+n+')' : ''), ten:g+(n ? ' ('+n+')' : ''), so:so, mat:mat, pdf:duoi==='pdf', anh:/^(jpe?g|png|webp)$/.test(duoi)};
};
SKP.keHoach = function(fs, idCho){
  var biet = {}; (D.scan || []).concat(D.kyAnh || []).forEach(function(k){ if(k.driveId) biet[k.driveId] = 1; Object.keys(k.anhDrive || {}).forEach(function(m){ var a = k.anhDrive[m]; if(a && a.id) biet[a.id] = 1; }); });
  var bo = {}, ds = [];
  fs.forEach(function(f){ if(biet[f.id] || f.mimeType==='application/vnd.google-apps.folder') return; var b = SKP.boc(f.name); if(!b.so || !(b.pdf || b.anh)) return;
    var g = bo[b.khoa]; if(!g){ g = bo[b.khoa] = {khoa:b.khoa, ten:b.ten, so:b.so}; ds.push(g); }
    f.__idTM = idCho; if(b.pdf){ if(!g.pdf) g.pdf = f; } else if(b.mat){ if(!g[b.mat]) g[b.mat] = f; } });
  var theoSo = {}; ds.forEach(function(g){ (theoSo[g.so] = theoSo[g.so] || []).push(g); });
  var kp = (D.scan || []).filter(function(k){ return SKP.cho(k) && k.che!=='tailieu'; }), kpSo = {};
  var soCua = function(k){ return SKP.so(k) || (String(k.ten || '').match(/\d{9,12}/g) || []).pop() || ''; };
  kp.forEach(function(k){ var s = soCua(k); if(s) (kpSo[s] = kpSo[s] || []).push(k); });
  var R = {noi:[], nhieu:[], khongFile:[], khongSo:[], tl:(D.scan || []).filter(function(k){ return SKP.cho(k) && k.che==='tailieu'; }).length, fileLe:0, idCho:idCho};
  kp.forEach(function(k){ var s = soCua(k); if(!s) return R.khongSo.push(k);
    var gs = theoSo[s] || [], ks = kpSo[s] || [];
    if(!gs.length) return R.khongFile.push(k);
    if(gs.length===1 && ks.length===1 && (gs[0].pdf || gs[0].truoc)) return R.noi.push({k:k, g:gs[0]});
    R.nhieu.push({k:k, so:s, nf:gs.length, nb:ks.length}); });
  var dung = {}; R.noi.forEach(function(x){ dung[x.g.khoa] = 1; }); R.fileLe = ds.filter(function(g){ return !dung[g.khoa] && !kpSo[g.so]; }).length;
  return R;
};
SKP.moNoi = function(){
  if(!coTheNoiDrive() || !(DR.sanSang && DR.online)) return baoLoi(drChuaNoi());
  batChay(false, 'Đang đọc thư mục '+SXT.cho+' trên Drive…');
  baoDamDuong([D.cauHinh.thumuc, SXT.cho].join(' / ')).then(function(idCho){
    var fs = [], q = encodeURIComponent("'"+idCho+"' in parents and trashed=false");
    var trang = function(tk){ return goiDrive('https://www.googleapis.com/drive/v3/files?q='+q+'&fields=nextPageToken,files(id,name,mimeType)&pageSize=1000'+(tk ? '&pageToken='+encodeURIComponent(tk) : ''))
      .then(function(r){ fs = fs.concat((r && r.files) || []); return r && r.nextPageToken ? trang(r.nextPageToken) : fs; }); };
    return trang('').then(function(){ tatChay(); SKP.NOI = SKP.keHoach(fs, idCho); SKP.NOI.tong = fs.length; SKP.veNoi(); });
  }).catch(function(e){ tatChay(); baoLoi('Chưa đọc được thư mục chờ: '+(e && e.message || e)); });
};
SKP.veNoi = function(){ var R = SKP.NOI; if(!R) return;
  var dong = function(x){ var g = x.g, ta = [g.pdf ? 'PDF' : '', g.truoc ? 'mặt trước' : '', g.sau ? 'mặt sau' : ''].filter(Boolean).join(' + ');
    return '<tr><td>'+coChuHTML(x.k.ten || '♻ '+ngayVN(mocScan(x.k).slice(0, 10)))+'</td><td><b>'+coChuHTML(g.ten)+'</b> <small>('+ta+')</small></td></tr>'; };
  moHop('<div class="hop-tit">☁ Nối lại bản khôi phục từ Drive</div>'+
    '<div class="hop-phu">Đã đọc thư mục <i>'+coChuHTML(SXT.cho)+'</i>: '+R.tong+' file. Chỉ đọc — không sửa, dời hay xóa gì trên Drive. Bản nối được lấy lại tên file Drive + file PDF + 2 mặt ảnh, bỏ dấu ♻ (vẫn ở Chờ sắp xếp).</div>'+
    '<div class="hop-phu">✓ <b>Nối được: '+R.noi.length+'</b> · ⚠ nhiều bộ / nhiều bản cùng số: '+R.nhieu.length+' · không thấy file: '+R.khongFile.length+' · chưa đọc ra số CCCD: '+R.khongSo.length+(R.tl ? ' · bản Tài liệu (không ghép): '+R.tl : '')+(R.fileLe ? ' · bộ file Drive không có bản khôi phục: '+R.fileLe : '')+'</div>'+
    (R.noi.length ? '<details open class="sx-khoi"><summary class="xanh"><b>✓ Nối được</b> — '+R.noi.length+' bản</summary><table class="to-bang luoi sx-bang"><thead><tr><th>Bản khôi phục</th><th>File trên Drive</th></tr></thead><tbody>'+R.noi.map(dong).join('')+'</tbody></table></details>' : '')+
    (R.nhieu.length ? '<details class="sx-khoi"><summary class="vang"><b>⚠ Nhiều bộ / nhiều bản cùng số — giữ nguyên</b> — '+R.nhieu.length+' bản</summary><div class="sx-hd">'+R.nhieu.map(function(x){ return coChuHTML(x.so)+' ('+x.nf+' bộ file · '+x.nb+' bản)'; }).join(' · ')+'</div></details>' : '')+
    '<div class="sx-chan">'+GD.hang([GD.nut({chu:'Đóng', lenh:'skp.dong'}), GD.nut({chu:'☁ Nối '+R.noi.length+' bản', lenh:'skp.apNoi', chinh:1})], true)+'</div>', true);
  var h = document.getElementById('hop-in'); if(h) h.classList.add('xem-rong', 'sx-hop');
};
SKP.apNoi = function(){ var R = SKP.NOI; if(!R || !R.noi.length) return bao('Không có bản nào để nối.', 3);
  var bay = new Date().toISOString(), n = 0;
  R.noi.forEach(function(x){ var k = x.k, g = x.g; if(!SKP.cho(k)) return;
    k.ten = g.ten; if(g.pdf){ k.driveId = g.pdf.id; k.driveCha = R.idCho; k.daLenDrive = true; k.driveLuc = bay; }
    if(g.truoc || g.sau){ k.anhDrive = k.anhDrive || {}; ['truoc', 'sau'].forEach(function(m){ var f = g[m]; if(f) k.anhDrive[m] = {id:f.id, ten:f.name, cha:R.idCho}; }); }
    k.duongDrive = typeof duongScan==='function' ? duongScan(k) : k.duongDrive;
    k.noiDriveLuc = bay; delete k.khoiPhuc; delete k.chuaKhai; delete k.canDay; k.suaLuc = bay; n++; });
  SKP.NOI = null; luu(); dongHop(); veScan();
  bao('☁ Đã nối '+n+' bản khôi phục với file trên Drive (tên theo file Drive, bỏ dấu ♻).', 7);
};
GD.dangKy('skp', {loc:function(){ SKP.doi(); }, noi:function(){ SKP.moNoi(); }, apNoi:function(){ SKP.apNoi(); }, dong:function(){ SKP.NOI = null; dongHop(); }});
