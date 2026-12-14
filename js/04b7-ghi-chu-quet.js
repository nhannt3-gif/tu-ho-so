/* ===== 3.658 (anh 14/12/2026: "anh chụp bằng cam của laptop và add vào ghi chú, nên có thêm chức năng đọc nhận dạng cắt viền" → "em dùng tính năng của bên scan"
   → "anh cũng cần lưu định dạng vì ảnh sẽ dễ gửi cho tổ trưởng xem hơn, anh phải cắt lọc chuẩn" → "làm chức năng quét riêng, chỗ nào cần cứ gọi"): NKQ — ẢNH TÀI LIỆU TRONG GHI CHÚ.
   Chỉ là phần GHI CHÚ gọi gói quét dùng chung QTL (js/13b): lưu ảnh đã cắt + giữ ảnh gốc, nút trong khung xem ảnh, tên file gửi tổ trưởng.
   - Mục đính kèm (m.dinh[i]): id = ảnh JPG đã cắt lọc; goc = {id, driveId, co, ten, may} ảnh gốc; quet = thông số QTL (cắt lại không giảm chất lượng).
   - Khung xem ảnh: ✂ Cắt viền (ảnh đã gắn trước) · ⌗ Kéo 4 góc · ⟳ Xoay · kiểu lọc · ↺ Ảnh gốc · 📤 Gửi (điện thoại → Zalo) · 📋 Chép ảnh (máy tính → dán Zalo) · ⬇ Tải về.
   - Cắt lại = file MỚI (id mới, đẩy Drive như file ghi chú thường); bản cắt cũ đã lên Drive → thùng rác ngăn Hôm nay (khôi phục được), chưa lên → xóa trong máy.
   ES5, 1 không gian tên; cắm rút: bỏ dòng <script> → ghi chú như 3.657. */
var NKQ = (function(){
  var M = {};
  M.co = function(){ return typeof QTL!=='undefined' && QTL.co(); };
  M.tenGoc = function(t){ return String(t || 'anh.jpg').replace(/(\.[a-z0-9]{2,5})?$/i, ' (gốc)$1'); };
  M.luuNho = function(id, b){ return typeof nkAnhRa==='function' ? nkAnhRa(b, NK_NHO, 0.6).then(function(n){ return luuFile(id+'_nho', n); }).catch(function(){}) : Promise.resolve(); };
  /* lưu 1 ảnh đã cắt (file._qtl) vào mục m — gọi từ nkLuuFile, trả cỡ file như nkLuuFile */
  M.luu = function(m, file, k, id){
    var gid = 'nf'+idMoi(), ten = tenAnhNK();
    return Promise.all([luuFile(id, file), luuFile(gid, k.goc), M.luuNho(id, file)]).then(function(){
      m.dinh = m.dinh || [];
      m.dinh.push({k:'rieng', id:id, ten:ten, co:file.size, loai:'image/jpeg', anh:true, may:maMayCua(), themLuc:new Date().toISOString(),
        goc:{id:gid, co:k.goc.size, ten:M.tenGoc(ten), may:maMayCua()}, quet:k.q});
      return file.size; });
  };
  /* ---- khung xem ảnh ghi chú (NK_XEM, js/04b2) ---- */
  M.f = function(){ return (typeof NK_XEM!=='undefined' && NK_XEM.ds[NK_XEM.i]) || null; };
  M.goc = function(f){ var g = f.goc || f;
    return layNoiDung({id:g.id, driveId:g.driveId, co:g.co}).then(function(b){ if(!b) throw new Error(f.goc && !f.goc.driveId ? 'ảnh gốc chỉ có ở máy đã chụp' : 'chưa lấy được ảnh'); return {b:b, khoa:g.id}; }); };
  /* bản cắt cũ: đã lên Drive → thùng rác ngăn Hôm nay; chưa lên → xóa trong máy */
  M.bo = function(m, cu){
    if(cu.driveId && typeof nkBanRac==='function'){ D.rac = D.rac || [];
      D.rac.push(nkBanRac({id:cu.id, ngay:m.ngay, nd:m.nd, nkNote:m.id, nkFile:{k:'rieng', id:cu.id, ten:cu.ten, co:cu.co, loai:'image/jpeg', anh:true, driveId:cu.driveId, driveCha:cu.driveCha},
        tenMoi:cu.ten+' (bản cắt cũ)', co:cu.co}, new Date().toISOString()));
      if(typeof capNhatDemRac==='function') capNhatDemRac(); }
    else { xoaFile(cu.id); xoaFile(cu.id+'_nho'); }
    if(typeof NK_URL!=='undefined' && NK_URL[cu.id]){ try{ URL.revokeObjectURL(NK_URL[cu.id]); }catch(e){} delete NK_URL[cu.id]; }
  };
  M.xong = function(m, txt){ m.suaLuc = new Date().toISOString(); luu(); if(typeof henDongBoLich==='function') henDongBoLich();
    if(typeof dayFileNKCho==='function') dayFileNKCho(); if(typeof veLich==='function') veLich(); if(typeof nkVeLB==='function') nkVeLB(); bao(txt, 3); };
  /* thay ảnh đang xem bằng bản cắt r = {b, q} */
  M.dat = function(f, m, r){
    var id = 'nf'+idMoi();
    return Promise.all([luuFile(id, r.b), M.luuNho(id, r.b)]).then(function(){
      var cu = {id:f.id, driveId:f.driveId, driveCha:f.driveCha, co:f.co, ten:f.ten};
      if(!f.goc) f.goc = {id:f.id, driveId:f.driveId, driveCha:f.driveCha, co:f.co, ten:M.tenGoc(f.ten), may:f.may};
      else M.bo(m, cu);
      f.id = id; delete f.driveId; delete f.driveCha; f.co = r.b.size; f.loai = 'image/jpeg'; f.may = maMayCua(); f.quet = r.q;
      f.ten = String(f.goc.ten || f.ten).replace(' (gốc)', '').replace(/\.[a-z0-9]{2,5}$/i, '')+'.jpg';
      M.xong(m, '✂ Đã cắt viền, nắn thẳng, lọc ('+kichCo(r.b.size)+') — ảnh gốc vẫn giữ (↺).'); });
  };
  M.lam = function(doi){
    var f = M.f(), m = f && ntTim(NK_XEM.nid); if(!f || !m || !M.co()) return Promise.resolve();
    return M.goc(f).then(function(g){ return QTL.lam(g.b, f.quet, doi, g.khoa); }).then(function(r){ return M.dat(f, m, r); })
      .catch(function(er){ baoLoi('Không cắt được: '+(er && er.message || er)); });
  };
  M.cat = function(){ return M.lam(function(q){ delete q.khung; }); };
  M.xoay = function(){ return M.lam(function(q){ q.xoay = ((+q.xoay || 0)+90)%360; q.xoayTay = true; }); };
  M.loc = function(v){ if(typeof TEN_LOC!=='undefined' && TEN_LOC[v]) return M.lam(function(q){ q.loc = v; }); };
  M.goc4 = function(){
    var f = M.f(), m = f && ntTim(NK_XEM.nid); if(!f || !m || !M.co()) return;
    M.goc(f).then(function(g){ return QTL.chinh(g.b, f.quet, function(q){
        QTL.lam(g.b, q, null, g.khoa).then(function(r){ return M.dat(f, m, r); }).catch(function(er){ baoLoi('Không cắt được: '+(er && er.message || er)); }); }, g.khoa); })
      .catch(function(er){ baoLoi('Không mở được màn chỉnh khung: '+(er && er.message || er)); });
  };
  /* ↺ về ảnh gốc (bỏ bản cắt) */
  M.veGoc = function(){
    var f = M.f(), m = f && ntTim(NK_XEM.nid); if(!f || !f.goc || !m) return;
    var g = f.goc; (g.driveId ? Promise.resolve(true) : docFile(g.id).then(function(b){ return !!b; })).then(function(co){
      if(!co) return baoLoi('Ảnh gốc chỉ có ở máy đã chụp — mở ở máy đó để về ảnh gốc.');
      M.bo(m, {id:f.id, driveId:f.driveId, driveCha:f.driveCha, co:f.co, ten:f.ten});
      f.id = g.id; f.co = g.co; f.ten = String(g.ten || f.ten).replace(' (gốc)', ''); f.may = g.may || maMayCua();
      if(g.driveId){ f.driveId = g.driveId; f.driveCha = g.driveCha; } else { delete f.driveId; delete f.driveCha; }
      delete f.goc; delete f.quet;
      M.xong(m, '↺ Đã về ảnh gốc.'); });
  };
  /* ---- gửi tổ trưởng: tên file GhiChu_<ngày giờ>_<dòng đầu ghi chú>.jpg ---- */
  M.tenTai = function(f){
    var m = typeof NK_XEM!=='undefined' && ntTim(NK_XEM.nid), duoi = (String(f.ten || '').match(/\.[a-z0-9]{2,5}$/i) || ['.jpg'])[0];
    var ten = String(f.ten || 'anh').replace(/\.[a-z0-9]{2,5}$/i, '').replace(/\s+/g, '_');
    var nd = m && m.nd ? String(m.nd).split('\n')[0] : '', t = nd ? (typeof boDau==='function' ? boDau(nd) : nd).replace(/[^A-Za-z0-9]+/g, '_').replace(/^_+|_+$/g, '').slice(0, 40) : '';
    return 'GhiChu_'+ten+(t ? '_'+t : '')+duoi;
  };
  M.blob = function(){ var f = M.f(); if(!f) return Promise.reject(new Error('không có ảnh'));
    return layNoiDung({id:f.id, driveId:f.driveId, co:f.co}).then(function(b){ if(!b) throw new Error('chưa lấy được ảnh'); return b; }); };
  M.nutXem = function(f){
    var h = '', q = typeof QTL!=='undefined';
    if(f && M.co()){
      if(!f.quet) h += '<button class="nho" data-lenh="nkq.cat" title="Tự tìm mép tờ giấy, nắn thẳng, lọc giấy trắng như Quét tài liệu bên Scan — ảnh gốc vẫn giữ">✂ Cắt viền</button>';
      h += '<button class="nho" data-lenh="nkq.goc4" title="Kéo 4 góc tờ giấy bằng tay (màn của Scan)">⌗ Kéo 4 góc</button>';
      if(f.quet){ h += '<button class="nho" data-lenh="nkq.xoay" title="Xoay 90°">⟳ Xoay</button>';
        if(typeof TEN_LOC!=='undefined') h += '<select class="nho" data-lenh="nkq.loc" data-su="change" title="Kiểu lọc">'+Object.keys(TEN_LOC).map(function(k){
          return '<option value="'+k+'"'+(f.quet.loc===k ? ' selected' : '')+'>'+TEN_LOC[k]+'</option>'; }).join('')+'</select>';
        h += '<button class="nho" data-lenh="nkq.veGoc" title="Bỏ bản cắt, dùng lại ảnh gốc">↺ Ảnh gốc</button>'; }
    }
    if(q && QTL.coGui()) h += '<button class="nho" data-lenh="nkq.gui" title="Gửi qua Zalo / ứng dụng khác">📤 Gửi</button>';
    if(q && QTL.coChep()) h += '<button class="nho" data-lenh="nkq.chep" title="Chép ảnh — dán thẳng vào Zalo máy tính (Ctrl+V)">📋 Chép ảnh</button>';
    return h+'<button class="nho" data-lenh="f04b2.nkGoXem" title="Bỏ ảnh này (vào thùng rác)">🗑 Gỡ ảnh</button><button class="nho" data-lenh="f04b2.nkTaiVe">⬇ Tải về</button><button class="nho chinh" data-lenh="hop.dong">Đóng (Esc)</button>';
  };
  if(typeof gdDangKy==='function') gdDangKy('nkq', gdLenh({ cat:function(){ M.cat(); }, goc4:function(){ M.goc4(); }, xoay:function(){ M.xoay(); },
    loc:function(el){ M.loc(el.value); }, veGoc:function(){ M.veGoc(); },
    gui:function(){ var f = M.f(); if(f) QTL.gui(M.blob(), M.tenTai(f)); }, chep:function(){ QTL.chep(M.blob()); } }));
  return M;
})();
