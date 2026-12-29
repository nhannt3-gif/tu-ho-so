/* ===== 3.682 (tách từ js/99n-scan-cccd.js cho file dưới 150 KB — không đổi chức năng): SCAN CCCD — 3 BƯỚC QUÉT ① Chỉnh › ② Xem › ③ Lưu & gửi (bản 3.680).
   Gắn vào SCC (js/99n, nạp trước); lệnh data-lenh scc.buoc* / scc.b* đăng ký thêm vào khối 'scc'. ES5. Cắm rút: bỏ dòng <script> → quét xong về thẳng danh sách kiểm (M.buoc1 không có). ===== */
(function(M){
  if(!M) return;
  /* ---- 3.680 (anh 22/12 "em hiện phần chỉnh để có thể chỉnh khi cần, có các bước có thể chọn in hay lưu" · "em đọc lại nguyên quy trình scan cũ" ·
     "bản mới này tự nhận viền cccd tốt hơn bản cũ"): QUÉT THEO LUỒNG TAB SCAN CŨ — ① Chỉnh › ② Xem › ③ Lưu & gửi (thanh bước buocHTML, ô ảnh .hc-* của tab Scan).
     Ảnh vẫn do dịch vụ quét chung QUET cắt / nhận viền (bộ mới); chỉnh viền = màn kéo 4 góc QUET.chinh; lật = QUET.xoay.
     ① mỗi người 1 hàng Mặt trước | Mặt sau: ảnh kết quả (chạm 1 ảnh rồi chạm ảnh khác = đổi chỗ, kể cả giữa 2 người) + ảnh gốc có khung xanh (bấm = kéo viền),
        ◀ ▶ ▲ ▼ dời 4 chiều, ⇄ đổi mặt, 🔄 lật, ✕ bỏ, ▲▼ cạnh "Người n" dời cả người · + Quét thêm · 🗑 Bỏ hết
     ② PDF thẻ đúng như in (dungPDFThe — 4 người / A4) · ③ 🗄 Lưu vào Scan CCCD · 🖨 In · 💾 Lưu vào máy · 📤 Gửi Zalo · 🖼 Ảnh JPG. Đổi chỗ ảnh → đọc / tra lại người. ---- */
  /* 3.686: ảnh / PDF CCCD từ tab Scan cũ (dán ảnh, "Quét ở Scan CCCD để cắt") → mở Scan CCCD, xử lý như 🖼 Ảnh có sẵn */
  M.nhanFile = function(fs){ fs = [].slice.call(fs || []); if(!fs.length || typeof QUET==='undefined') return; M.mo();
    return QUET.xuLy(fs, 'cccd', M.tienDo).then(function(ds){ return M.nhanQuet(ds, fs.length); }); };
  M.B = null;
  M.oList = function(){ var L = []; M.HANG.forEach(function(d){ L.push(d.truoc || null, d.sau || null); }); return L; };
  M.oDat = function(L){ M.HANG.forEach(function(d, i){ var a = L[2*i] || null, b = L[2*i+1] || null; if(a!==d.truoc || b!==d.sau){ d.truoc = a; d.sau = b; d.doiO = 1; } });
    M.HANG = M.HANG.filter(function(d){ if(d.truoc || d.sau) return true; return false; });
    M.HANG.forEach(function(d){ if(!d.doiO) return; delete d.doiO; var r = (d.truoc && d.truoc.r && d.truoc.r.cccd ? d.truoc.r : null) || (d.sau && d.sau.r && d.sau.r.cccd ? d.sau.r : null);
      d.so = r ? r.cccd : ''; d.the = r; d.tenThe = r && r.ten ? M.ten(String(r.ten).toLowerCase()) : ''; d.doan = false; d.thuTu = false; M.traDong(d); }); };
  M.buoc1 = function(){ if(!M.HANG.length){ M.B = null; dongHop(); return M.veLai(); } M.B = {buoc:1, chon:-1, bl:null};
    moHop(buocHTML(1, {lui:'SCC.buocDong()', tiep:'SCC.buoc2()', b2:'SCC.buoc2()'})+'<div class="hop-tit">Bản vừa quét ('+M.HANG.length+' người)</div>'+
      '<div class="hop-phu">App đã tự cắt, nắn và xếp <b>mặt trước | mặt sau</b> theo từng người — máy không chắc đúng 100%, anh duyệt qua. <b>Chạm 1 ảnh rồi chạm ảnh khác</b> để đổi chỗ (kể cả giữa 2 người)'+
        ' · mỗi mặt ◀ ▶ ▲ ▼ dời 4 chiều · ▲▼ cạnh "Người n" dời cả người · ⇄ đổi mặt · 🔄 Lật ảnh ngược đầu · ảnh gốc bên phải: bấm để kéo viền.</div>'+
      '<div id="scc-b1" class="hc-luoi the"></div>'+
      '<div class="hang-nut" style="margin-top:10px">'+GD.nut({chu:'+ Quét thêm', lenh:'scc.bThem'})+GD.nut({chu:'🗑 Bỏ hết', lenh:'scc.bBoHet', lop:'xau'})+'</div>'+
      '<div class="hang-nut sc-xong-hang">'+GD.nut({chu:'Xem trước ›', lenh:'scc.buoc2', chinh:1, lop:'sc-xong'})+'</div>', true);
    var h = document.getElementById('hop-in'); if(h) h.classList.add('xem-rong');
    M.veB1(); };
  M.veB1 = function(){ var e = document.getElementById('scc-b1'); if(!e || !M.B) return; var L = M.oList(), n = L.length, h = '';
    M.HANG.forEach(function(d, p){ var t = d.tra || {}, ai = t.khong || t.ds ? (d.so ? 'Số '+d.so+' — chưa có trong số liệu' : 'Chưa đọc được số') : [t.ten || d.tenThe, t.ma ? 'mã '+t.ma : (d.so ? 'số '+d.so : '')].filter(Boolean).join(' · ');
      h += '<div class="hc-cap">Người '+(p+1)+' <small>'+M.h(ai)+'</small><span class="hc-cap-nut">'+
        '<button data-lenh="scc.bNguoi" data-v="'+p+'" data-d="-1" title="Dời cả người lên"'+(p===0 ? ' disabled' : '')+'>▲</button>'+
        '<button data-lenh="scc.bNguoi" data-v="'+p+'" data-d="1" title="Dời cả người xuống"'+(p>=M.HANG.length-1 ? ' disabled' : '')+'>▼</button></span></div>';
      [0, 1].forEach(function(m){ var i = 2*p+m, it = L[i], nhan = m ? 'Mặt sau' : 'Mặt trước';
        if(it && it.mat && it.mat!==(m ? 'sau' : 'truoc')) nhan += ' · <span class="hc-lech">⚠ ảnh này giống mặt '+(it.mat==='truoc' ? 'trước' : 'sau')+'</span>';
        var dn = function(dd, ky, tit, tat){ return '<button data-lenh="scc.bDich" data-v="'+i+'" data-d="'+dd+'" title="'+tit+'"'+(tat ? ' disabled' : '')+'>'+ky+'</button>'; };
        var cu = dn(-1, '◀', 'Dời sang trái', i===0)+dn(1, '▶', 'Dời sang phải', i>=n-1)+dn(-2, '▲', 'Dời lên người trên (cùng cột)', i<2)+dn(2, '▼', 'Dời xuống người dưới (cùng cột)', i+2>n-1);
        if(it) cu += '<button data-lenh="scc.bVien" data-v="'+i+'" title="Kéo viền cắt trên ảnh gốc">✂ Chỉnh viền</button><button data-lenh="scc.bDoiMat" data-v="'+i+'" title="Đổi mặt trước ↔ mặt sau">⇄</button>'+
          '<button data-lenh="scc.bLat" data-v="'+i+'" title="Lật ngược 180°">🔄 Lật</button><button class="xau" data-lenh="scc.bBo" data-v="'+i+'" title="Bỏ ảnh này">✕</button>';
        var than = it ? '<div class="hc-hai"><div class="hc-kq" data-lenh="scc.bCham" data-v="'+i+'" title="Chạm để chọn, chạm ảnh khác để đổi chỗ"><img id="scc-b1-i'+i+'" alt=""><small>Kết quả · chạm để đổi chỗ</small></div>'+
            '<div class="hc-goc" data-lenh="scc.bVien" data-v="'+i+'" title="Bấm để kéo viền cắt"><canvas id="scc-b1-g'+i+'"></canvas><small>Ảnh gốc · bấm để kéo viền</small></div></div>'
          : '<div class="hc-trong" data-lenh="scc.bCham" data-v="'+i+'">(trống — chạm ảnh khác rồi chạm đây để dời vào)</div>';
        h += '<div class="hc-o'+(M.B.chon===i ? ' hc-chon' : '')+'"><div class="hc-nhan" data-lenh="scc.bCham" data-v="'+i+'">'+nhan+(M.B.chon===i ? ' <b class="hc-chon-chu">· chạm ảnh cần đổi</b>' : '')+'</div>'+than+'<div class="hc-cu">'+cu+'</div></div>'; }); });
    e.innerHTML = h;
    L.forEach(function(it, i){ if(!it) return; var im = document.getElementById('scc-b1-i'+i); if(im) im.src = M.uAnh(it); M.veGoc(it, i); }); };
  /* ảnh gốc quanh khung cắt (chừa 40% mỗi phía) + tứ giác xanh — như veGocNho của tab Scan */
  M.veGoc = function(it, i){ if(typeof QUET==='undefined' || !it.goc) return;
    (it.cvG ? Promise.resolve(it.cvG) : QUET.cv(it).then(function(cv){ return it.cvG = cv; })).then(function(g){
      var cv = document.getElementById('scc-b1-g'+i); if(!g || !cv) return;
      var k = (it.q && it.q.khung) || [[0, 0], [g.width, 0], [g.width, g.height], [0, g.height]], q0 = typeof xepGoc4==='function' ? xepGoc4(k) : k;
      var xs = q0.map(function(p){ return p[0]; }), ys = q0.map(function(p){ return p[1]; }), x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys);
      var dw = (x1-x0)*0.4, dh = (y1-y0)*0.4; x0 = Math.max(0, x0-dw); y0 = Math.max(0, y0-dh); x1 = Math.min(g.width, x1+dw); y1 = Math.min(g.height, y1+dh);
      var s = Math.min(1, 480/Math.max(x1-x0, y1-y0, 1)); cv.width = Math.max(1, Math.round((x1-x0)*s)); cv.height = Math.max(1, Math.round((y1-y0)*s));
      var t = cv.getContext('2d'); t.drawImage(g, x0, y0, x1-x0, y1-y0, 0, 0, cv.width, cv.height);
      var q = q0.map(function(p){ return [(p[0]-x0)*s, (p[1]-y0)*s]; }), duong = function(){ t.beginPath(); q.forEach(function(p, j){ if(j) t.lineTo(p[0], p[1]); else t.moveTo(p[0], p[1]); }); t.closePath(); };
      t.fillStyle = 'rgba(0,0,0,.4)'; t.beginPath(); t.rect(0, 0, cv.width, cv.height); q.forEach(function(p, j){ if(j) t.lineTo(p[0], p[1]); else t.moveTo(p[0], p[1]); }); t.closePath(); t.fill('evenodd');
      t.strokeStyle = '#3B9BFF'; t.lineWidth = Math.max(2, cv.width/160); duong(); t.stroke();
      q.forEach(function(p){ t.beginPath(); t.arc(p[0], p[1], Math.max(4, cv.width/70), 0, Math.PI*2); t.fillStyle = '#fff'; t.fill(); t.strokeStyle = '#3B9BFF'; t.stroke(); });
    }).catch(function(){}); };
  M.bCham = function(i){ var B = M.B; if(!B) return; if(B.chon<0 || B.chon===i){ B.chon = B.chon===i ? -1 : i; return M.veB1(); }
    var L = M.oList(), t = L[B.chon]; L[B.chon] = L[i]; L[i] = t; B.chon = -1; M.oDat(L); M.veB1(); };
  M.bDich = function(i, d){ var L = M.oList(), j = i+d; if(j<0 || j>=L.length) return; var t = L[i]; L[i] = L[j]; L[j] = t; if(M.B) M.B.chon = -1; M.oDat(L); M.veB1(); };
  M.bDoiMat = function(i){ M.bDich(i%2 ? i : i, i%2 ? -1 : 1); };
  M.bBo = function(i){ var L = M.oList(); M.boU(L[i]); L[i] = null; M.oDat(L); if(!M.HANG.length) return M.buocDong(); M.veB1(); };
  M.bNguoi = function(p, d){ var q = p+d; if(q<0 || q>=M.HANG.length) return; var t = M.HANG[p]; M.HANG[p] = M.HANG[q]; M.HANG[q] = t; M.veB1(); };
  M.bVien = function(i){ var L = M.oList(), it = L[i], d = M.HANG[Math.floor(i/2)]; if(!it || typeof QUET==='undefined') return;
    QUET.chinh(it, function(){ delete it.cvG; M.boU(it); M.sauChinh(d, it).then(function(){ if(M.B) M.buoc1(); }); }); };
  M.bLat = function(i){ var L = M.oList(), it = L[i], d = M.HANG[Math.floor(i/2)]; if(!it || typeof QUET==='undefined') return;
    batChay(true, 'Đang lật…'); QUET.xoay(it).then(function(){ tatChay(); M.boU(it); return M.sauChinh(d, it); }).then(function(){ M.veB1(); }, function(er){ tatChay(); baoLoi('Không lật được: '+(er && er.message || er)); }); };
  M.buocDong = function(){ M.B = null; dongHop(); M.veLai(); };
  /* ② Xem — PDF thẻ đúng như in */
  M.buoc2 = function(){ if(!M.HANG.length) return M.buocDong(); if(!window.PDFLib || typeof dungPDFThe!=='function') return baoLoi('Chưa tải được bộ tạo PDF.');
    M.B = M.B || {buoc:2, chon:-1}; M.B.buoc = 2; M.B.bl = null;
    moHop(buocHTML(2, {lui:'SCC.buoc1()', b1:'SCC.buoc1()', tiep:'SCC.buoc3()'})+'<div class="hop-tit">Xem trước · '+M.HANG.length+' người</div>'+
      '<div class="hop-phu">Đúng bản sẽ in, lưu, gửi (thẻ đúng khổ, 4 người / trang A4). Chưa vừa ý thì bấm <b>‹ Chỉnh tiếp</b>; đạt thì bấm <b>Tiếp</b>.</div>'+
      '<div id="xp-trang" class="xp-trang"><div class="huong-dan">Đang dựng PDF…</div></div>'+
      '<div class="xp-nut"><div class="hang-nut">'+GD.nut({chu:'‹ Chỉnh tiếp', lenh:'scc.buoc1'})+'<button class="nho chinh sc-xong" id="scc-b2-tiep" data-lenh="scc.buoc3" disabled>Đạt — Tiếp ›</button></div></div>', true);
    var h = document.getElementById('hop-in'); if(h) h.classList.add('xem-rong');
    M.pdf().then(function(bl){ if(!M.B) return; M.B.bl = bl; var t = document.getElementById('scc-b2-tiep'); if(t) t.disabled = false; if(typeof veTrangXP==='function') veTrangXP(bl); },
      function(er){ baoLoi('Không dựng được PDF: '+(er && er.message || er)); }); };
  /* ảnh hàng quét → kho ảnh tạm (khóa sccq_…) → dungPDFThe như tab Scan */
  M.pdf = function(){ batChay(false, 'Đang dựng PDF…'); var cap = [], tam = [];
    return M.HANG.reduce(function(p, d){ return p.then(function(){ var c = {truoc:'', sau:'', nhan:''};
      return [['truoc', d.truoc], ['sau', d.sau]].reduce(function(p2, x){ return p2.then(function(){ if(!x[1] || !x[1].b) return; var id = 'sccq_'+x[1].id; tam.push(id); c[x[0]] = id; return luuAnhHS(id, x[1].b); }); }, Promise.resolve())
        .then(function(){ if(c.truoc || c.sau){ if(!c.truoc){ c.truoc = c.sau; c.sau = ''; } cap.push(c); } }); }); }, Promise.resolve())
      .then(function(){ return dungPDFThe(cap, ''); }).then(function(bytes){ tatChay(); M.TAM = tam; return new Blob([bytes], {type:'application/pdf'}); }, function(er){ tatChay(); throw er; }); };
  M.boTam = function(){ (M.TAM || []).forEach(function(id){ try{ xoaFile('hs_'+id); }catch(e){} }); M.TAM = null; };
  /* ③ Lưu & gửi */
  M.tenFile = function(){ var e = document.getElementById('scc-b3-ten'); if(e && e.value.trim()) M.B.ten = e.value.trim(); return (typeof sachTen==='function' ? sachTen(M.B.ten) : M.B.ten); };
  M.buoc3 = function(){ var B = M.B; if(!B || !B.bl) return bao('PDF đang dựng, chờ chút…', 2); B.buoc = 3; B.da = B.da || {};
    if(!B.ten){ var d = new Date(), hai2 = function(x){ return ('0'+x).slice(-2); }; B.ten = 'CCCD '+hai2(d.getDate())+'-'+hai2(d.getMonth()+1)+'-'+String(d.getFullYear()).slice(2)+' '+hai2(d.getHours())+'h'+hai2(d.getMinutes()); }
    var o = function(k, ico, chu, phu){ return '<button class="sx-o'+(B.da[k] ? ' da' : '')+'" data-lenh="scc.b3" data-v="'+k+'"><b>'+ico+'</b><span>'+chu+(B.da[k] ? ' ✓' : '')+'<small>'+phu+'</small></span></button>'; };
    var may = typeof laMayBan==='function' ? laMayBan() : true;
    moHop(buocHTML(3, {lui:'SCC.buoc2()', b1:'SCC.buoc1()', b2:'SCC.buoc2()'})+'<div class="hop-tit">Đạt · '+M.HANG.length+' người — làm gì với bản này?</div>'+
      '<label class="xp-ten">Tên file <input id="scc-b3-ten" value="'+M.h(B.ten)+'" onfocus="this.select()"></label>'+
      '<div class="sx-luoi">'+o('luu', '🗄', 'Lưu vào Scan CCCD', 'đọc số, tra Mẫu 31 / Danh sách tổ — mỗi người 1 bản, tên chuẩn MãKH - Họ tên - CCCD')+
        o('in', '🖨', 'In', 'đúng khổ thẻ, 4 người / A4')+o('may', '💾', 'Lưu vào máy', 'chỉ ra file PDF, không lưu vào app')+
        o('gui', '📤', 'Gửi Zalo', may ? 'tải file, kéo vào Zalo' : 'bảng chia sẻ')+o('jpg', '🖼', 'Gửi ảnh JPG', 'mỗi người 1 ảnh (2 mặt)')+'</div>'+
      '<div class="hop-phu">Chưa lưu gì vào app cho tới khi anh bấm 🗄 Lưu. Người chưa rõ (chưa đọc được số / đã có bản) → app mở danh sách để anh kiểm rồi bấm 💾 Lưu.</div>'+
      '<div class="hang-nut">'+GD.nut({chu:'‹ Xem lại', lenh:'scc.buoc2'})+GD.nut({chu:'✓ Xong', lenh:'scc.bXong', chinh:1})+'</div>', true); };
  M.b3 = function(k){ var B = M.B; if(!B || !B.bl) return; var ten = M.tenFile(), bl = B.bl, xong = function(){ B.da[k] = 1; if(M.B && M.B.buoc===3) M.buoc3(); };
    if(k==='in'){ if(typeof inBlob==='function') inBlob(bl, ten+'.pdf'); return xong(); }
    if(k==='gui'){ if(typeof chiaSePDF==='function') chiaSePDF(bl, ten+'.pdf'); return xong(); }
    if(k==='may'){ var may = typeof laMayBan==='function' ? laMayBan() : true;
      if(may && window.showSaveFilePicker) return window.showSaveFilePicker({suggestedName:ten+'.pdf', types:[{description:'PDF', accept:{'application/pdf':['.pdf']}}]}).then(function(h){ return h.createWritable(); })
        .then(function(w){ return w.write(bl).then(function(){ return w.close(); }); }).then(function(){ bao('Đã lưu vào máy: '+ten+'.pdf', 5); xong(); }, function(e){ if(e && e.name==='AbortError') return; taiXuongBlob(bl, ten+'.pdf'); xong(); });
      if(may) taiXuongBlob(bl, ten+'.pdf'); else if(typeof chiaSePDF==='function') chiaSePDF(bl, ten+'.pdf'); return xong(); }
    if(k==='jpg'){ if(typeof scanGhepDoc!=='function' || typeof QTL==='undefined') return baoLoi('Thiếu bộ ghép ảnh.');
      return Promise.all(M.HANG.map(function(d, i){ var ds = [d.truoc && d.truoc.b, d.sau && d.sau.b].filter(Boolean);
          return (ds.length===1 ? Promise.resolve(ds[0]) : scanGhepDoc(ds)).then(function(b){ return new File([b], ten+(M.HANG.length>1 ? '_'+(i+1) : '')+'.jpg', {type:'image/jpeg'}); }); }))
        .then(function(fs){ return QTL.guiNhieu(fs, ten); }).then(function(kq){ if(kq) xong(); }).catch(function(er){ baoLoi('Không gửi được ảnh: '+(er && er.message || er)); }); }
    if(k==='luu'){ var can = M.HANG.filter(function(d){ var t = d.tra || {}; return t.khong || t.ds || !d.so && !t.ma || (d.cu && d.cu.length) || d.doan; });
      M.boTam(); M.B = null; dongHop();
      if(can.length){ M.veLai(); return bao('Còn '+can.length+' người cần anh xem (chưa đọc được số / chưa có trong số liệu / đã có bản cũ) — kiểm ở danh sách rồi bấm 💾 Lưu.', 8); }
      M.HANG.forEach(function(d){ d.chon = true; }); return M.luu(); } };
  M.bXong = function(){ M.boTam(); M.B = null; dongHop(); M.veLai(); if(M.HANG.length) bao('Bản quét còn ở danh sách phía trên — bấm 💾 Lưu khi cần, hoặc ✕ Bỏ.', 5); };
  GD.dangKy('scc', {
    buoc1:function(){ M.buoc1(); }, buoc2:function(){ M.buoc2(); }, buoc3:function(){ M.buoc3(); }, bXong:function(){ M.bXong(); },
    b3:function(el){ M.b3(el.getAttribute('data-v')); }, bThem:function(){ M.B = null; dongHop(); M.quet(); }, bBoHet:function(){ hoi('Bỏ hết bản vừa quét?', 'Chưa lưu gì — bỏ là mất.', 'Bỏ hết', function(){ M.boHet(); M.B = null; dongHop(); }); },
    bCham:function(el){ M.bCham(+el.getAttribute('data-v')); }, bDich:function(el){ M.bDich(+el.getAttribute('data-v'), +el.getAttribute('data-d')); }, bNguoi:function(el){ M.bNguoi(+el.getAttribute('data-v'), +el.getAttribute('data-d')); },
    bDoiMat:function(el){ M.bDoiMat(+el.getAttribute('data-v')); }, bBo:function(el){ M.bBo(+el.getAttribute('data-v')); }, bVien:function(el){ M.bVien(+el.getAttribute('data-v')); }, bLat:function(el){ M.bLat(+el.getAttribute('data-v')); }
  });
})(typeof SCC!=='undefined' ? SCC : null);
