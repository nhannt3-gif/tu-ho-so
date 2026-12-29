/* ===== 3.224 (anh chốt 17/10/2026 — docs/KE_HOACH_3224_SCAN.md): QUY TRÌNH SCAN MỚI — 1 luồng chuẩn, cắm / rút =====
   ① chọn LOẠI + nguồn (loại quyết định số mặt: chỉ 🪪 CCCD ghép mặt trước | mặt sau; 📄 Tài liệu, ✍ Chữ ký, 🧑 Ảnh khách = 1 mặt CCCD luôn 1 mặt)
   ② chỉnh (bộ chỉnh chung của CCCD: bắt viền, nắn, kéo góc, xoay, lọc) → ③ ✓ chốt đạt → ④ xem thử bản in
   ⑤ bộ nút chuẩn: 🖨 In · 💾 Lưu vào máy (chỉ ra file) · 🗂 Lưu vào app (⏳ Chờ khai báo — khai cây địa bàn xong mới lên Drive) · 📤 Gửi Zalo · ✕ Bỏ.
   Bỏ: tự đưa lên Drive bản chưa khai. Chữ ký: giữ nguyên mẫu chụp (JPG), chỉ khử bóng mờ nhẹ + nén ≤ 200 KB. Tài liệu: lọc "Văn bản rõ".
   Mã cũ js/12 giữ nguyên (chỉ thay các hàm dưới đây) — rút file này là app về luồng 3.223. */
/* 3.686 (anh 22/12 "Gỡ theo danh sách" — rà soát Scan cũ ↔ Scan CCCD): tab Scan không quét CCCD nữa — 🪪 CCCD / 🗎 Bản photo quét ở tab 🪪 Scan CCCD (nút trong hộp Quét gì?). */
var SC_LOAI = {tailieu:{ic:'📄', ten:'Tài liệu', mo:'văn bản, giấy A4 — mỗi trang 1 mặt'},
  ky:{ic:'✍', ten:'Chữ ký', mo:'1 ảnh, JPG dưới 200 KB'}, anhkh:{ic:'🧑', ten:'Ảnh khách', mo:'1 mặt CCCD, JPG dưới 200 KB'}};
function scLoaiNho(){ var l = D.cauHinh.scanLoai; return SC_LOAI[l] ? l : 'tailieu'; }
/* ① chọn loại + nguồn — 1 hộp, loại lần trước sáng sẵn */
batDauScan = function(loai){
  if(!HS.mo) return moHoSo();
  loai = SC_LOAI[loai] ? loai : scLoaiNho(); SC.loai = loai;
  var n = D.cauHinh.scanNguon || 'camera', nut = function(k, ic, tn, mt){ return '<button class="'+(n===k ? 'bat' : '')+'" data-lenh="f35.scChonNguon" data-a1="'+k+'"><span class="ic">'+ic+'</span><span class="tn">'+tn+'</span><span class="mo-ta">'+mt+'</span></button>'; };
  moHop('<div class="hop-tit">Quét gì?</div><div class="sc-loai">'+Object.keys(SC_LOAI).map(function(k){ var x = SC_LOAI[k];
      return '<button class="'+(k===loai ? 'bat' : '')+'" data-lenh="f35.batDauScan" data-a1="'+k+'"><b>'+x.ic+' '+x.ten+'</b><small>'+x.mo+'</small></button>'; }).join('')+
      (typeof SCC!=='undefined' ? '<button class="sc-sang-scc" data-lenh="f35.sangSCC" data-dong="1"><b>🪪 CCCD · 🗎 Bản photo ›</b><small>quét ở tab Scan CCCD</small></button>' : '')+'</div>'+
    '<div class="hop-tit" style="margin-top:10px">Lấy từ đâu?</div><div class="nguon">'+nut('camera', '📷', 'Camera / máy quét', 'Chụp trực tiếp')+nut('photo', '🖼', 'Ảnh có sẵn', 'Ảnh trong máy')+
      (loai==='tailieu' ? nut('file', '📄', 'File', 'PDF hoặc Word') : '')+'</div>'+
    '<div class="hang-nut" style="margin-top:12px"><button class="nho" data-lenh="hop.dong">Thôi</button></div>');
};
function scChonNguon(n){
  var l = SC.loai || scLoaiNho(); D.cauHinh.scanLoai = l; D.cauHinh.scanNguon = n;
  if(l==='ky' || l==='anhkh'){ luu(); dongHop(); return chupKA(l==='ky' ? 'ky' : 'anh', n==='file' ? 'photo' : n); }
  SC.che = 'tailieu'; D.cauHinh.scanChe = SC.che;   /* 3.686: tab Scan chỉ còn Tài liệu (CCCD ở Scan CCCD) */
  chonNguon(n);
}
quetNhanh = function(nguon){ if(!HS.mo) return moHoSo(); if(nguon==='photo'){ SC.loai = scLoaiNho(); return scChonNguon('photo'); } batDauScan(); };

/* ⑤ bộ nút chuẩn */
scanXongHop = function(bl){
  SX = SX && SX.bl===bl ? SX : {bl:bl, da:{}, ten:scanTen()};
  var laThe = SC.che==='the', so = laThe ? Math.ceil(HANG.filter(function(x){ return x.kieu==='anh'; }).length/2)+' người' : HANG.filter(function(x){ return x.kieu==='anh' || x.kieu==='trang'; }).length+' trang';
  var o = function(k, ico, chu, phu, js){ return '<button class="sx-o'+(SX.da[k] ? ' da' : '')+'" onclick="'+js+'"><b>'+ico+'</b><span>'+chu+(SX.da[k] ? ' ✓' : '')+'<small>'+phu+'</small></span></button>'; };
  moHop(buocHTML(3, {lui:'xemTruocHang()', b1:'moHangCho()', b2:'xemTruocHang()'})+'<div class="hop-tit">Đạt · '+so+' — làm gì với bản này?</div>'+
    '<label class="xp-ten">Tên file <input id="sx-ten" value="'+coChuHTML(SX.ten)+'" onfocus="this.select()" onchange="SX.ten=this.value"></label>'+
    '<div class="sx-luoi">'+
      o('in', '🖨', 'In', laThe ? 'đúng khổ thẻ' : 'A4', 'scanIn()')+
      o('luu', '🗄', 'Lưu vào tủ', 'tự nhận khách (đọc CCCD / 🔎 Tra Mẫu 31 ở ô Tên file) — chưa rõ thì vào ⏳ Chờ sắp xếp', 'qlLuuTu()')+   /* 3.278: gộp "Lưu vào app" + "Lưu vào app + khai ngay" */
      o('may', '💾', 'Lưu vào máy', 'chỉ ra file PDF, không lưu vào app', 'scanLuuMay()')+
      o('gui', '📤', 'Gửi Zalo', laMayBan() ? 'tải file, kéo vào Zalo' : 'bảng chia sẻ', 'scanGui()')+
      scanNutJPG(laThe)+   /* 3.663: ảnh JPG — tổ trưởng mở xem ngay trên điện thoại */
    '</div>'+
    '<div class="hop-phu">Chưa lưu gì cho tới khi anh bấm Lưu. Rõ khách → tên chuẩn <i>MãKH - Họ tên - Loại</i>, đúng thư mục; chưa rõ → <i>Scan chờ sắp xếp</i>. <a href="#" data-lenh="ql.chonKH">Chọn khách từng người…</a></div>'+
    '<div class="hang-nut"><button class="nho" data-lenh="f35.xemTruocHang">‹ Xem lại</button><button class="nho xau" data-lenh="f35.scanXongBo">✕ Bỏ</button><button class="nho chinh" data-lenh="f35.scanXongBo">✓ Xong</button></div>', true);
};
function scanTenFile(){ var e = document.getElementById('sx-ten'); if(e && e.value.trim()) SX.ten = e.value.trim(); return sachTen(SX.ten)+'.pdf'; }
function scanIn(){ if(!SX) return; inBlob(SX.bl, scanTenFile()); scanDa('in'); }
scanLuuMay = function(){ if(!SX) return; var ten = scanTenFile(), bl = SX.bl;
  if(laMayBan() && window.showSaveFilePicker){   /* hộp "Lưu thành" — chọn thư mục */
    window.showSaveFilePicker({suggestedName:ten, types:[{description:'PDF', accept:{'application/pdf':['.pdf']}}]}).then(function(h){ return h.createWritable(); })
      .then(function(w){ return w.write(bl).then(function(){ return w.close(); }); }).then(function(){ bao('Đã lưu vào máy: '+ten, 5); scanDa('may'); }, function(e){ if(e && e.name==='AbortError') return; taiXuongBlob(bl, ten); scanDa('may'); });
    return; }
  if(laMayBan()){ taiXuongBlob(bl, ten); bao('Đã lưu vào máy: '+ten+' (thư mục Tải xuống).', 5); } else chiaSePDF(bl, ten);
  scanDa('may'); };
scanGui = function(){ if(!SX) return; chiaSePDF(SX.bl, scanTenFile()); scanDa('gui'); };
/* ---- 3.663 (anh 16/12 "Làm Scan JPG Zalo" — rà soát Scan mục 4): gửi bản quét dạng ẢNH JPG (dễ xem trên Zalo hơn PDF) ----
   🖼 Gửi ảnh JPG: tài liệu mỗi trang 1 ảnh; CCCD mỗi người 1 ảnh (mặt trước trên, mặt sau dưới). Điện thoại → bảng chia sẻ (Zalo nhận nhiều ảnh); máy tính → tải về từng ảnh.
   📋 Chép ảnh (máy tính): 1 ảnh ghép (scanAnhGhep có sẵn) → dán thẳng vào Zalo PC bằng Ctrl+V. Ảnh lấy từ hàng chờ đã cắt lọc — không xử lý lại. */
function scanNutJPG(laThe){
  var o = function(k, ico, chu, phu){ return '<button class="sx-o'+(SX.da[k] ? ' da' : '')+'" data-lenh="f35.'+(k==='jpg' ? 'scanGuiJPG' : 'scanChepAnh')+'" data-sx="'+k+'"><b>'+ico+'</b><span>'+chu+(SX.da[k] ? ' ✓' : '')+'<small>'+phu+'</small></span></button>'; };
  return o('jpg', '🖼', 'Gửi ảnh JPG', (laThe ? 'mỗi người 1 ảnh (2 mặt)' : 'mỗi trang 1 ảnh')+(laMayBan() ? ' — tải về, kéo vào Zalo' : ' — bảng chia sẻ'))+
    (laMayBan() && typeof QTL!=='undefined' && QTL.coChep() ? o('chep', '📋', 'Chép ảnh', 'dán thẳng vào Zalo máy tính (Ctrl+V)') : '');
}
function scanDaNut(k){ if(!SX) return; SX.da[k] = 1; var b = document.querySelector('.sx-luoi .sx-o[data-sx="'+k+'"]'); if(b && !b.classList.contains('da')){ b.classList.add('da'); b.querySelector('span').firstChild.textContent += ' ✓'; } }
function scanBlobAnh(x){ return x.kieu==='trang' ? anhTrangPDF(hangRaTrang(x), 1240).then(function(u){ return fetch(u).then(function(r){ return r.blob(); }); }) : docAnhHS(x.id); }
/* thẻ: mặt trước trên, mặt sau dưới, nền trắng, JPG 0,9 */
function scanGhepDoc(ds){
  return Promise.all(ds.map(function(b){ return b ? createImageBitmap(b) : null; })).then(function(bm){ bm = bm.filter(Boolean); if(!bm.length) throw new Error('Không đọc được ảnh');
    var W = Math.max.apply(null, bm.map(function(x){ return x.width; })), khe = 24, c = document.createElement('canvas');
    c.width = W+2*khe; c.height = bm.reduce(function(a, x){ return a+Math.round(x.height*W/x.width)+khe; }, khe);
    var g = c.getContext('2d'), y = khe; g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height);
    bm.forEach(function(x){ var h = Math.round(x.height*W/x.width); g.drawImage(x, khe, y, W, h); y += h+khe; if(x.close) x.close(); });
    return canvasRaBlob(c, 0.9); });
}
function scanDsJPG(){
  var ten = scanTenFile().replace(/\.pdf$/i, ''), nhom = scanNhom(), laThe = SC.che==='the';
  var phan = laThe ? nhom : nhom[0].map(function(x){ return [x]; });
  return Promise.all(phan.map(function(ds){ return Promise.all(ds.map(scanBlobAnh)).then(function(bl){ return bl.length===1 && bl[0] ? bl[0] : scanGhepDoc(bl); }); }))
    .then(function(ra){ return ra.map(function(b, i){ return new File([b], ten+(ra.length>1 ? '_'+(i+1) : '')+'.jpg', {type:'image/jpeg'}); }); });
}
function scanGuiJPG(){ if(!SX || typeof QTL==='undefined') return;
  scanDsJPG().then(function(ds){ return QTL.guiNhieu(ds, SX.ten).then(function(kq){ if(!kq) return; scanDaNut('jpg');
      bao(kq==='tai' ? 'Đã tải '+ds.length+' ảnh JPG về máy — kéo vào Zalo để gửi.' : 'Đã mở bảng chia sẻ '+ds.length+' ảnh.', 4); }); })
    .catch(function(er){ baoLoi('Không gửi được ảnh: '+(er && er.message || er)); }); }
function scanChepAnh(){ if(!SX || typeof QTL==='undefined') return;
  QTL.chep(scanAnhGhep()).then(function(){ scanDaNut('chep'); }); }
/* lưu tạm (Chờ khai báo): KHÔNG tự đưa lên Drive */
ghiLuuTam = function(ds, loiBao){
  var bay = new Date().toISOString();
  D.scan = D.scan || []; ds.forEach(function(k){ k.may = maMayCua(); k.suaLuc = bay; D.scan.push(k); }); HS.ds = D.scan;
  donGocHang(); HANG = []; luu(); dongHop(); veScan();
  if(SAU_LUU_TAM){ var f = SAU_LUU_TAM; SAU_LUU_TAM = null; return f(ds); }
  bao(loiBao, 7);
};
/* Drive chỉ nhận bản đã khai (bản chưa khai đã từng lên thư mục "Chưa khai" thì vẫn cập nhật như cũ) */
var SC_CAN_DAY_CU = scanCanDay;
scanCanDay = function(){ return SC_CAN_DAY_CU().filter(function(k){ return !k.chuaKhai || k.driveId; }); };

/* 📄 Tài liệu: lọc "Văn bản rõ" = Giấy trắng (khử bóng, nền trắng, dấu đỏ giữ màu) + lấy nét chữ */
TEN_LOC.vanban = 'Văn bản rõ';
TEN_LOC_NGAN = {vanban:'Văn bản rõ', magic:'Magic', giay:'Giấy trắng', xam:'Xám', dentrang:'Đen trắng', goc:'Gốc'};
var SC_AP_LOC_CU = apLoc;
apLoc = function(c, kieu, che){ if(kieu==='vanban'){ locGiayTrang(c); lamNet(c, 0.5); return c; } return SC_AP_LOC_CU(c, kieu, che); };
var SC_LOC_MD_CU = locMacDinh;
locMacDinh = function(che){ var r = (D.cauHinh.scanLoc||{})[che]; return (r && TEN_LOC[r]) ? r : (che==='the' ? 'magic' : 'vanban'); };

/* ✍ Chữ ký: GIỮ NGUYÊN MẪU CHỤP — chỉ cân sáng nền (khử bóng mờ / tối góc) + tương phản rất nhẹ; màu mực, độ đậm nhạt, mép giữ như ảnh */
function kyKhuBong(c){
  var W = c.width, H = c.height, x = c.getContext('2d'), im = x.getImageData(0, 0, W, H), p = im.data;
  var bg = nenSang(p, W, H, -1, 16, 0.85), dich = 242;
  for(var i=0;i<p.length;i+=4){ var f = dich/Math.max(80, bg[i]); f = Math.min(f, 1.6);
    for(var k=0;k<3;k++){ var v = p[i+k]*f; v = v>dich ? dich+(v-dich)*0.6 : v; p[i+k] = Math.max(0, Math.min(255, Math.round((v-128)*1.08+128))); } }
  x.putImageData(im, 0, 0); return c;
}
var SC_DUNG_KA_CU = dungKA;
dungKA = function(){
  if(KA.loai!=='ky') return SC_DUNG_KA_CU();
  var r = KA.r, k = Math.min(1, 900/r.w), c = document.createElement('canvas'); c.width = Math.max(1, Math.round(r.w*k)); c.height = Math.max(1, Math.round(r.h*k));
  var g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(KA.im, r.x, r.y, r.w, r.h, 0, 0, c.width, c.height);
  if(KA.kyLoc!=='goc') kyKhuBong(c);
  var tran = 190*1024;
  var thu = function(cc, q){ return canvasRaBlob(cc, q).then(function(b){
    if(b.size <= tran) return b;
    if(q > 0.6) return thu(cc, Math.round((q-0.08)*100)/100);
    var c2 = document.createElement('canvas'); c2.width = Math.round(cc.width*0.85); c2.height = Math.round(cc.height*0.85); c2.getContext('2d').drawImage(cc, 0, 0, c2.width, c2.height);
    return thu(c2, 0.85); }); };
  return thu(c, 0.92);
};
/* ✍ / 🧑 xem: bộ nút chuẩn (Lưu vào máy · Lưu vào app · Gửi Zalo · Bỏ) */
var SC_XEM_KA_CU = xemKA2;
xemKA2 = function(){
  var ky = KA.loai==='ky', ten = tenKhachKA();
  batChay(false, 'Đang nén ảnh…');
  dungKA().then(function(b){
    tatChay(); KA.bl = b;
    if(KA_URL) URL.revokeObjectURL(KA_URL); KA_URL = URL.createObjectURL(b);
    moHop(buocHTML(2, {lui:'veCatKA()', b1:'veCatKA()', tiep:'luuKA()'})+'<div class="hop-tit">Xem '+(ky ? 'chữ ký' : 'ảnh khách (mặt trước CCCD)')+'</div>'+
      '<div class="ka-lon"><img src="'+KA_URL+'" alt=""></div>'+
      '<div class="ka-co"><b>'+Math.round(b.size/1024)+' KB</b> · JPG '+(b.size<=200*1024 ? '<span class="ka-dat">✓ dưới 200 KB</span>' : '<span class="ka-qua">quá 200 KB</span>')+
        (ky ? ' · <label><input type="checkbox"'+(KA.kyLoc==='goc' ? ' checked' : '')+' onchange="KA.kyLoc=this.checked?\'goc\':\'\';KA.bl=null;xemKA2()"> Gốc (không khử bóng)</label>' : '')+'</div>'+
      '<div class="ka-ten-o"><input id="ka-ten2" value="'+coChuHTML(ten)+'" placeholder="Tên khách (đặt tên file)" '+
        'oninput="KA.ten=this.value;KA.tenLuc=Date.now();document.getElementById(\'ka-tf\').textContent=\'→ \'+tenFileKA(KA.loai,this.value)">'+
        '<span id="ka-tf">→ '+coChuHTML(tenFileKA(KA.loai, ten))+'</span></div>'+
      '<div class="xp-nut"><div class="hang-nut">'+
        '<button class="nho xau" data-lenh="hop.dong">✕ Bỏ</button>'+   /* 3.234: Bỏ trái … Lưu vào app · Lưu vào máy · Gửi */
        '<button class="nho" data-lenh="f35.veCatKA">‹ Cắt lại</button>'+
        '<button class="nho chinh sc-xong" data-lenh="f35.luuKA">🗂 Lưu vào app</button>'+
        '<button class="nho" data-lenh="f35.kaLuuMay">💾 Lưu vào máy</button>'+
        '<button class="nho" data-lenh="f35.kaGuiMoi">📤 Gửi Zalo</button></div></div>', true);
    var e = document.getElementById('ka-ten2'); if(e && !e.value) e.focus();
  }).catch(function(e){ tatChay(); baoLoi('Không nén được ảnh: '+(e&&e.message||e)); });
};
function kaTenMoi(){ var t = (document.getElementById('ka-ten2')||{}).value || KA.ten; return tenFileKA(KA.loai, t); }
function kaLuuMay(){ if(!KA.bl) return; var ten = kaTenMoi();
  if(laMayBan() && window.showSaveFilePicker) return window.showSaveFilePicker({suggestedName:ten, types:[{description:'JPG', accept:{'image/jpeg':['.jpg']}}]}).then(function(h){ return h.createWritable(); })
    .then(function(w){ return w.write(KA.bl).then(function(){ return w.close(); }); }).then(function(){ bao('Đã lưu vào máy: '+ten, 5); }, function(e){ if(!e || e.name!=='AbortError') taiXuongBlob(KA.bl, ten); });
  if(laMayBan()){ taiXuongBlob(KA.bl, ten); return bao('Đã lưu vào máy: '+ten+' (thư mục Tải xuống).', 5); }
  var f = new File([KA.bl], ten, {type:'image/jpeg'}); if(navigator.canShare && navigator.canShare({files:[f]})) return navigator.share({files:[f], title:ten}).catch(function(){});
  taiXuongBlob(KA.bl, ten); }
function kaGuiMoi(){ if(!KA.bl) return; var ten = kaTenMoi(), f = new File([KA.bl], ten, {type:'image/jpeg'});
  if(!laMayBan() && navigator.canShare && navigator.canShare({files:[f]})) return navigator.share({files:[f], title:ten}).catch(function(){});
  if(navigator.clipboard && window.ClipboardItem){ var c = document.createElement('canvas'), im = new Image(), u = URL.createObjectURL(KA.bl);
    im.onload = function(){ c.width = im.width; c.height = im.height; c.getContext('2d').drawImage(im, 0, 0); URL.revokeObjectURL(u);
      c.toBlob(function(p){ navigator.clipboard.write([new ClipboardItem({'image/png':p})]).then(function(){ bao('📋 Đã chép ảnh — Ctrl+V vào Zalo.', 5); }, function(){ taiXuongBlob(KA.bl, ten); }); }, 'image/png'); };
    im.src = u; return; }
  taiXuongBlob(KA.bl, ten); bao('Đã tải về: '+ten+' — kéo vào Zalo.', 5); }

/* ---------- 3.476 (Đ4 kế hoạch dọn): LỆNH data-lenh="f35.*" — tools/doi_onclick.py chuyển từ onclick viết thẳng; mỗi lệnh gọi đúng hàm cũ, tham số ở data-a1…, data-dong="1" = đóng hộp trước ---------- */
gdDangKy('f35', gdLenh({
  batDauScan:function(el, ev){ batDauScan(gdA(el, 1)); },
  sangSCC:function(){ if(typeof SCC!=='undefined'){ SCC.mo(); SCC.quet(); } },   /* 3.686 */
  scanGuiJPG:function(){ scanGuiJPG(); }, scanChepAnh:function(){ scanChepAnh(); },   /* 3.663 */
  kaGuiMoi:function(el, ev){ kaGuiMoi(); },
  kaLuuMay:function(el, ev){ kaLuuMay(); },
  luuKA:function(el, ev){ luuKA(); },
  scanXongBo:function(el, ev){ scanXongBo(); },
  scChonNguon:function(el, ev){ scChonNguon(gdA(el, 1)); },
  veCatKA:function(el, ev){ veCatKA(); },
  xemTruocHang:function(el, ev){ xemTruocHang(); }
}));
