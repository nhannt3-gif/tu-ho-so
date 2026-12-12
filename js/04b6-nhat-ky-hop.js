/* ===== 3.650 (anh 12/12/2026: "trong ghi chú anh cần thêm 1 chức năng ghi nhật ký, kiểu có 1 cuộc họp sẽ ghi lại nội dung cuộc họp" →
   "loại họp có thể chỉnh sửa trong cài đặt kế bên cho linh hoạt, ngày giờ như em đề xuất, địa bàn cho chọn, có thể có tại PGD, còn lại theo em"): 📓 NHẬT KÝ HỌP (NKH) =====
   - Chế độ thứ 3 của ghi chú Hôm nay (D.cauHinh.nkChe = 'hop'): danh sách cuộc họp của ngày + ＋ Ghi cuộc họp + 📚 Tất cả cuộc họp.
   - 1 cuộc họp = 1 mẩu ghi chú kieu:'hop' (dùng chung kho + đồng bộ lịch, thùng rác như mẩu): nd = nội dung; hop = {loai, gio, pgd, to, xa, diem, hoi, chuTri, thanhPhan, kl:[{id, nd, han, todo}]}; dinh = ảnh / file kèm.
   - Loại họp: D.cauHinh.hopLoai (sửa ở ⚙ cạnh ô chọn). Địa bàn: 🏢 Tại PGD hoặc dòng chọn Xã › Điểm GD › Hội › Tổ (GCDB). Kết luận → TO-DO (gắn tổ của cuộc họp).
   - 🖨 In biên bản (khuôn in chung). ES5, 1 không gian tên; cắm rút: bỏ dòng <script>. */
var NKH = (function(){
  var M = {id:'', S:{xa:'', diem:'', hoi:'', ma:'', q:'', i:0}, hen:null};
  M.LOAI0 = ['Giao ban PGD', 'Họp tổ TK&VV', 'Làm việc với xã', 'Làm việc với Hội', 'Khác'];
  M.loai = function(){ var x = typeof D!=='undefined' && D.cauHinh && D.cauHinh.hopLoai; return Array.isArray(x) && x.length ? x : M.LOAI0; };
  M.ds = function(iso){ return (typeof ntData==='function' ? ntData().note : []).filter(function(x){ return x.kieu==='hop' && (!iso || x.ngay===iso); })
    .sort(function(a, b){ return String(b.ngay).localeCompare(String(a.ngay)) || String((a.hop || {}).gio || '').localeCompare(String((b.hop || {}).gio || '')); }); };
  M.tim = function(id){ return typeof ntTim==='function' ? ntTim(id) : null; };
  M.gioNay = function(){ var d = new Date(); return ('0'+d.getHours()).slice(-2)+':'+('0'+d.getMinutes()).slice(-2); };
  M.ngayVN = function(iso){ return typeof lcDMY==='function' ? lcDMY(iso) : iso; };
  M.diaBan = function(m){ var h = m.hop || {}; if(h.pgd) return 'Tại PGD';
    if(h.to && typeof GCDB!=='undefined'){ var t = GCDB.moiMap()[h.to] || GCDB.thongTin(h.to); return [GCDB.ngan(t.tenXa), t.tenDiem, 'Tổ '+(t.ten || h.to)].filter(Boolean).join(' › '); }
    var b = []; if(h.xa && typeof GCDB!=='undefined'){ var x = GCDB.dsO({}, 'xa').filter(function(z){ return z[0]===h.xa; })[0]; b.push(x ? GCDB.ngan(x[1]) : h.xa); }
    if(h.diem && typeof GCDB!=='undefined'){ var d = GCDB.dsO({xa:h.xa}, 'diem').filter(function(z){ return z[0]===h.diem; })[0]; b.push(d ? d[1] : h.diem); }
    if(h.hoi) b.push(typeof GCDB!=='undefined' ? GCDB.hoiTen(h.hoi) : h.hoi);
    return b.join(' › '); };
  M.dau = function(m){ return String(m.nd || '').split('\n').filter(function(x){ return x.trim(); })[0] || '(chưa ghi nội dung)'; };
  /* ---------- thân chế độ 📓 Họp ---------- */
  M.ve = function(iso){ var ds = M.ds(iso);
    return '<div class="nkh-thanh"><button class="nho chinh" data-lenh="nkh.moi" data-a1="'+iso+'">＋ Ghi cuộc họp</button><button class="nho" data-lenh="nkh.tatCa">📚 Tất cả cuộc họp ('+M.ds().length+')</button></div>'+
      '<div class="nkh-ds">'+(ds.length ? ds.map(M.dong).join('') : '<div class="lc-rong">Chưa có cuộc họp nào ngày này — bấm ＋ Ghi cuộc họp</div>')+'</div>'; };
  M.dong = function(m, coNgay){ var h = m.hop || {}, db = M.diaBan(m), n = (h.kl || []).length, a = (m.dinh || []).length;
    return '<div class="nkh-o" data-lenh="nkh.mo" data-a1="'+m.id+'"><span class="nkh-gio">'+(coNgay ? coChuHTML(M.ngayVN(m.ngay))+' ' : '')+coChuHTML(h.gio || '')+'</span>'+
      '<span class="nkh-loai">'+coChuHTML(h.loai || 'Họp')+'</span><span class="nkh-nd">'+coChuHTML(M.dau(m))+'</span>'+
      (db ? '<span class="nkh-db">📍 '+coChuHTML(db)+'</span>' : '')+(n ? '<span class="nkh-dem" title="Việc giao đã xong / tổng">☑ '+M.demXong(m)+'/'+n+'</span>' : '')+(M.demQH(m) ? '<span class="nkh-qh" title="Việc giao quá hạn">⏰ '+M.demQH(m)+'</span>' : '')+(a ? '<span class="nkh-dem" title="Ảnh / file kèm">📎 '+a+'</span>' : '')+'</div>'; };
  /* ---------- 3.652 (anh 12/12 "hoàn chỉnh chức năng họp" → "code và làm theo em"): theo dõi việc giao · mẫu theo loại · thành phần gợi ý · lịch 📓 · in đủ · lọc địa bàn ---------- */
  M.homNay = function(){ return typeof ngayISO==='function' ? ngayISO(nay()) : new Date().toISOString().slice(0, 10); };
  M.tt = function(k){ var d = k.todo ? M.tim(k.todo) : null; if(d && d.xong) return 'xong'; var han = k.han || (d && d.ngay) || ''; return han && han < M.homNay() ? 'qh' : 'dang'; };
  M.coKL = function(k){ return !!String(k.nd || '').trim(); };
  M.demXong = function(m){ return ((m.hop || {}).kl || []).filter(function(k){ return M.coKL(k) && M.tt(k)==='xong'; }).length; };
  M.demQH = function(m){ return ((m.hop || {}).kl || []).filter(function(k){ return M.coKL(k) && M.tt(k)==='qh'; }).length; };
  M.ttHTML = function(k){ if(!M.coKL(k)) return ''; var t = M.tt(k); return t==='xong' ? '<span class="nkh-tt xong" title="Dòng TO-DO đã tick xong">✓ xong</span>' : t==='qh' ? '<span class="nkh-tt qh" title="Quá hạn, chưa xong">⏰ quá hạn</span>' : '<span class="nkh-tt dang">đang làm</span>'; };
  M.quaHan = function(){ var r = []; M.ds().forEach(function(m){ ((m.hop || {}).kl || []).forEach(function(k){ if(M.coKL(k) && M.tt(k)==='qh') r.push({m:m, k:k}); }); }); return r; };
  M.coNgay = function(iso){ return (typeof ntData==='function' ? ntData().note : []).some(function(x){ return x.kieu==='hop' && x.ngay===iso; }); };
  M.MAU0 = {'Giao ban PGD':'1. Kết quả thực hiện kỳ trước:\n2. Tồn tại, hạn chế:\n3. Nhiệm vụ kỳ tới:\n4. Ý kiến thành viên:', 'Họp tổ TK&VV':'1. Tình hình hoạt động của tổ:\n2. Thu lãi, tiết kiệm:\n3. Nợ quá hạn, nợ đến hạn:\n4. Bình xét cho vay:\n5. Ý kiến tổ viên:',
    'Làm việc với xã':'1. Nội dung làm việc:\n2. Ý kiến của xã:\n3. Thống nhất:', 'Làm việc với Hội':'1. Nội dung làm việc:\n2. Ý kiến của Hội:\n3. Thống nhất:'};
  M.mau = function(loai){ var L = typeof D!=='undefined' && D.cauHinh && D.cauHinh.hopMau; if(L && typeof L==='object' && Object.prototype.hasOwnProperty.call(L, loai || '')) return String(L[loai || ''] || ''); return M.MAU0[loai] || ''; };
  M.chenMau = function(){ var m = M.tim(M.id); if(!m) return; var t = M.mau(m.hop.loai); if(!t) return; m.nd = String(m.nd || '').trim() ? m.nd.replace(/\s+$/, '')+'\n\n'+t : t; M.luu(m, true); M.veHop();
    var o = document.querySelector('#nkh-hop .nkh-noi'); if(o){ o.focus(); o.setSelectionRange(o.value.length, o.value.length); } };
  M.tachTP = function(s){ return String(s || '').split(/[,;\n]/).map(function(x){ return x.trim(); }).filter(Boolean); };
  M.goiTP = function(m){ var dem = {}, co = {}; M.tachTP(m.hop.thanhPhan).forEach(function(x){ co[boDau(x)] = 1; });
    M.ds().forEach(function(x){ if(x.id===m.id) return; M.tachTP((x.hop || {}).thanhPhan).forEach(function(t){ var k = boDau(t); if(co[k]) return; dem[t] = (dem[t] || 0)+1; }); });
    return Object.keys(dem).sort(function(a, b){ return dem[b]-dem[a] || a.localeCompare(b, 'vi'); }).slice(0, 10); };
  M.goiTPHTML = function(m){ var ds = M.goiTP(m); return ds.length ? '<div class="nkh-hang nkh-goitp"><small>Thêm nhanh:</small>'+ds.map(function(t){ return '<span class="nkh-chip" data-lenh="nkh.themTP" data-a1="'+coChuHTML(t)+'" title="Thêm vào thành phần">＋ '+coChuHTML(t)+'</span>'; }).join('')+'</div>' : ''; };
  M.themTP = function(t){ var m = M.tim(M.id); if(!m || !t) return; var ds = M.tachTP(m.hop.thanhPhan); ds.push(t); m.hop.thanhPhan = ds.join(', '); M.luu(m, true); M.veHop(); };
  M.hopDB = function(m, S){ if(!S || !(S.xa || S.diem || S.hoi || S.ma)) return true; var h = m.hop || {}; if(h.pgd) return false;
    var t = h.to && typeof GCDB!=='undefined' ? (GCDB.moiMap()[h.to] || GCDB.thongTin(h.to)) : null, xa = h.xa || (t && t.xa) || '', diem = h.diem || (t && (t.khoaDiem || t.diem)) || '', hoi = h.hoi || (t && String(t.dv || '')) || '';
    if(S.ma) return h.to===S.ma; return (!S.xa || xa===S.xa) && (!S.diem || diem===S.diem) && (!S.hoi || hoi===S.hoi); };
  if(typeof GCDB!=='undefined' && GCDB.dangKyNgoai) GCDB.dangKyNgoai('nkhl', {S:function(){ return M.LS; },
    ve:function(){ var e = document.getElementById('nkh-tat-db'); if(e) e.innerHTML = GCDB.hang(M.LS, 'nkhl'); M.veTatCa(); }, chon:function(){}, doi:function(){}});
  /* ---------- tạo / mở ---------- */
  M.moi = function(iso){ iso = iso || (typeof LICH!=='undefined' && LICH.chon) || ngayISO(nay()); var t = new Date().toISOString();
    var m = {id:idMoi(), ngay:iso, kieu:'hop', nd:'', mau:'trang', ghim:false, taoLuc:t, suaLuc:t, hop:{loai:M.loai()[0], gio:M.gioNay(), pgd:false, to:'', xa:'', diem:'', hoi:'', chuTri:'', thanhPhan:'', kl:[]}};
    ntData().note.push(m); luu(); if(typeof henDongBoLich==='function') henDongBoLich(); if(typeof veLich==='function') veLich(); M.mo(m.id); };   /* veLich: dấu 📓 trên lịch */
  M.mo = function(id){ var m = M.tim(id); if(!m) return; M.id = id; var h = m.hop = m.hop || {};
    M.S = {xa:h.xa || '', diem:h.diem || '', hoi:h.hoi || '', ma:h.to || '', q:'', i:0};
    moHop('<div class="hop-tit">📓 Nhật ký cuộc họp</div><div id="nkh-hop" class="nkh-hop"></div>', true); M.veHop();
    var o = document.querySelector('#nkh-hop .nkh-noi'); if(o && !m.nd) o.focus(); };
  M.veHop = function(){ var e = document.getElementById('nkh-hop'), m = M.tim(M.id); if(!e || !m) return; var h = m.hop, ls = M.loai(), loai = ls.indexOf(h.loai)<0 && h.loai ? ls.concat([h.loai]) : ls;
    var o = function(f, gt, ph, lop){ return '<input class="nkh-i '+(lop || '')+'" data-lenh="nkh.go" data-su="input" data-a1="'+f+'" value="'+coChuHTML(gt || '')+'" placeholder="'+ph+'">'; };
    e.innerHTML =
      '<div class="nkh-hang"><label>Loại <select data-lenh="nkh.go" data-su="change" data-a1="loai">'+loai.map(function(x){ return '<option'+(x===h.loai ? ' selected' : '')+'>'+coChuHTML(x)+'</option>'; }).join('')+'</select></label>'+
        '<button class="nho nkh-cd" data-lenh="nkh.suaLoai" title="Sửa danh sách loại họp">⚙</button>'+
        '<label>Ngày <input type="date" data-lenh="nkh.go" data-su="change" data-a1="ngay" value="'+coChuHTML(m.ngay)+'"></label>'+
        '<label>Giờ <input type="time" data-lenh="nkh.go" data-su="change" data-a1="gio" value="'+coChuHTML(h.gio || '')+'"></label></div>'+
      '<div class="nkh-hang"><span class="nkh-nhan">Địa bàn</span><button class="nho nkh-pgd'+(h.pgd ? ' bat' : '')+'" data-lenh="nkh.pgd" title="Họp tại PGD">🏢 Tại PGD</button>'+
        (h.pgd ? '' : '<span id="nkh-db" class="nkh-db-o">'+(typeof GCDB!=='undefined' ? GCDB.hang(M.S, 'nkh') : '')+'</span>')+'</div>'+
      '<div class="nkh-hang"><label class="nkh-ngan">Chủ trì '+o('chuTri', h.chuTri, 'Người chủ trì', '')+'</label><label class="nkh-dai">Thành phần '+o('thanhPhan', h.thanhPhan, 'Thành phần tham dự', '')+'</label></div>'+
      M.goiTPHTML(m)+
      (M.mau(h.loai) ? '<div class="nkh-hang"><button class="nho" data-lenh="nkh.chenMau" title="Chèn khung đề mục của loại '+coChuHTML(h.loai || '')+' (sửa ở ⚙)">📋 Chèn mẫu</button></div>' : '')+
      '<textarea class="nkh-noi" rows="9" data-lenh="nkh.go" data-su="input" data-a1="nd" placeholder="Nội dung cuộc họp — gõ thoải mái, tự lưu">'+coChuHTML(m.nd || '')+'</textarea>'+
      '<div class="nkh-kl-tit">Kết luận / việc giao <button class="nho" data-lenh="nkh.themKL">＋ thêm việc</button></div>'+
      '<div class="nkh-kl">'+(h.kl || []).map(function(k){ return '<div class="nkh-kl-o"><input class="nkh-kl-nd" data-lenh="nkh.kl" data-su="input" data-a1="'+k.id+'" data-a2="nd" value="'+coChuHTML(k.nd || '')+'" placeholder="Việc giao / kết luận">'+
          '<label>Hạn <input type="date" data-lenh="nkh.kl" data-su="change" data-a1="'+k.id+'" data-a2="han" value="'+coChuHTML(k.han || '')+'"></label>'+
          (k.todo && M.tim(k.todo) ? '<span class="nkh-todo" title="Đã đưa vào TO-DO ngày '+coChuHTML(M.ngayVN(M.tim(k.todo).ngay))+'">✓ TO-DO</span>' : '<button class="nho" data-lenh="nkh.todo" data-a1="'+k.id+'" title="Đưa việc này vào TO-DO ngày hạn (không có hạn → ngày họp), gắn tổ của cuộc họp">→ TO-DO</button>')+
          M.ttHTML(k, m)+'<button class="nho xau" data-lenh="nkh.boKL" data-a1="'+k.id+'" title="Bỏ dòng này">✕</button></div>'; }).join('')+'</div>'+
      '<div class="nkh-kem">'+((m.dinh || []).length && typeof nkDinhHTML==='function' ? nkDinhHTML(m) : '')+'</div>'+
      '<div class="hang-nut"><button class="nho" data-lenh="nkh.anh">📷 Chụp ảnh</button><button class="nho" data-lenh="nkh.file">📁 File</button>'+
        '<button class="nho" data-lenh="nkh.in">🖨 In biên bản</button><button class="nho xau" data-lenh="nkh.xoa">🗑 Xóa</button><span class="nkh-luu" id="nkh-luu"></span>'+
        '<button class="nho chinh" data-lenh="nkh.dong">Xong</button></div>';
    if(typeof nkNapAnhNho==='function') nkNapAnhNho(); };
  /* ---------- lưu (tự lưu khi gõ) ---------- */
  M.luu = function(m, im){ m.suaLuc = new Date().toISOString(); luu(); if(typeof henDongBoLich==='function') henDongBoLich();
    var l = document.getElementById('nkh-luu'); if(l) l.textContent = 'đã lưu '+M.gioNay(); if(!im && typeof veNhatKy==='function') veNhatKy(); };
  M.go = function(el){ var m = M.tim(M.id); if(!m) return; var f = gdA(el, 1), v = el.value;
    if(f==='nd') m.nd = v; else if(f==='ngay'){ if(v) m.ngay = v; } else m.hop[f] = v;
    clearTimeout(M.hen); M.hen = setTimeout(function(){ M.luu(m); }, f==='nd' || f==='chuTri' || f==='thanhPhan' ? 600 : 0); };
  /* địa bàn: dòng chọn GCDB (k = 'nkh') */
  if(typeof GCDB!=='undefined' && GCDB.dangKyNgoai) GCDB.dangKyNgoai('nkh', {S:function(){ return M.S; },
    ve:function(){ var e = document.getElementById('nkh-db'); if(e) e.innerHTML = GCDB.hang(M.S, 'nkh'); },
    chon:function(ma){ var m = M.tim(M.id); if(!m) return; m.hop.to = ma || ''; m.hop.xa = M.S.xa; m.hop.diem = M.S.diem; m.hop.hoi = M.S.hoi; M.luu(m, true); },
    doi:function(){ var m = M.tim(M.id); if(!m) return; m.hop.xa = M.S.xa; m.hop.diem = M.S.diem; m.hop.hoi = M.S.hoi; if(M.S.ma && m.hop.to!==M.S.ma) m.hop.to = M.S.ma; M.luu(m, true); }});
  M.pgd = function(){ var m = M.tim(M.id); if(!m) return; m.hop.pgd = !m.hop.pgd; M.luu(m, true); M.veHop(); };
  /* ---------- kết luận / việc giao ---------- */
  M.themKL = function(){ var m = M.tim(M.id); if(!m) return; (m.hop.kl = m.hop.kl || []).push({id:idMoi(), nd:'', han:'', todo:''}); M.luu(m, true); M.veHop();
    var ds = document.querySelectorAll('#nkh-hop .nkh-kl-nd'); if(ds.length) ds[ds.length-1].focus(); };
  M.kl = function(el){ var m = M.tim(M.id); if(!m) return; var k = (m.hop.kl || []).filter(function(x){ return x.id===gdA(el, 1); })[0]; if(!k) return;
    k[gdA(el, 2)] = el.value; clearTimeout(M.hen); M.hen = setTimeout(function(){ M.luu(m, true); }, 500); };
  M.boKL = function(id){ var m = M.tim(M.id); if(!m) return; m.hop.kl = (m.hop.kl || []).filter(function(x){ return x.id!==id; }); M.luu(m, true); M.veHop(); };
  M.todo = function(id){ var m = M.tim(M.id); if(!m) return; var k = (m.hop.kl || []).filter(function(x){ return x.id===id; })[0]; if(!k) return;
    if(!String(k.nd || '').trim()) return bao('Ghi nội dung việc trước khi đưa vào TO-DO.', 3);
    var ngay = k.han || m.ngay, d = dongThem(ngay, k.nd.trim()+' ('+(m.hop.loai || 'họp')+' '+M.ngayVN(m.ngay).slice(0, 5)+')'); if(!d) return;
    if(m.hop.to) d.dbTo = m.hop.to; d.tuHop = m.id; k.todo = d.id; M.luu(m, true); M.veHop();
    bao('→ Đã đưa vào TO-DO ngày '+M.ngayVN(ngay)+'.', 3); };
  /* ---------- ảnh / file kèm (dùng cách gắn của ghi chú) ---------- */
  M.kem = function(chup){ var id = M.id; if(typeof nkChonFile!=='function' || typeof nkThemVao!=='function') return;
    nkChonFile(chup, function(ds){ Promise.resolve(nkThemVao(id, ds, chup)).then(function(){ setTimeout(function(){ if(document.getElementById('nkh-hop')) M.veHop(); else M.mo(id); }, 300); }); }); };
  /* ---------- loại họp: sửa danh sách (D.cauHinh.hopLoai) ---------- */
  M.suaLoai = function(){ var cu = M.id;
    moHop('<div class="hop-tit">⚙ Loại cuộc họp</div><div class="hop-phu">Mỗi dòng 1 loại — thứ tự như ô chọn. Cuộc họp đã ghi giữ nguyên loại cũ.</div>'+
      '<textarea id="nkh-loai" rows="7" style="width:100%">'+coChuHTML(M.loai().join('\n'))+'</textarea>'+
      (M.tim(cu) ? '<div class="hop-phu" style="margin-top:8px">📋 Mẫu nội dung cho loại <b>'+coChuHTML(M.tim(cu).hop.loai || '')+'</b> (bấm 📋 Chèn mẫu khi ghi — để trống = không có mẫu)</div><textarea id="nkh-mau" rows="7" style="width:100%">'+coChuHTML(M.mau(M.tim(cu).hop.loai))+'</textarea>' : '')+
      '<div class="hang-nut"><button class="nho" data-lenh="nkh.loaiMacDinh">↺ Mặc định</button><button class="nho" data-lenh="nkh.mo" data-a1="'+cu+'">Thôi</button><button class="nho chinh" data-lenh="nkh.luuLoai" data-a1="'+cu+'">Lưu</button></div>'); };
  M.luuLoai = function(cu, ds){ ds = (ds || String((document.getElementById('nkh-loai') || {}).value || '').split('\n')).map(function(x){ return x.trim(); }).filter(Boolean);
    var gap = {}; ds = ds.filter(function(x){ if(gap[x]) return false; gap[x] = 1; return true; });
    D.cauHinh.hopLoai = ds.length ? ds : null;
    var tm = document.getElementById('nkh-mau'), mc = M.tim(cu); if(tm && mc){ var L = D.cauHinh.hopMau = (D.cauHinh.hopMau && typeof D.cauHinh.hopMau==='object') ? D.cauHinh.hopMau : {}; L[mc.hop.loai || ''] = tm.value; }   /* 3.652: mẫu theo loại */
    luu(); bao('Đã lưu '+M.loai().length+' loại cuộc họp.', 3); if(cu) M.mo(cu); };
  /* ---------- 📚 tất cả cuộc họp: tìm chữ + lọc loại ---------- */
  M.L = {q:'', loai:'', qh:''}; M.LS = {xa:'', diem:'', hoi:'', ma:'', q:'', i:0};
  M.tatCa = function(){ moHop('<div class="hop-tit">📚 Tất cả cuộc họp</div><div class="nkh-hang"><input id="nkh-tim" class="nkh-i nkh-dai" placeholder="Tìm chữ (nội dung, thành phần, địa bàn…)" data-lenh="nkh.loc" data-su="input" data-a1="q" value="'+coChuHTML(M.L.q)+'">'+
      '<select data-lenh="nkh.loc" data-su="change" data-a1="loai"><option value="">Mọi loại</option>'+M.loai().map(function(x){ return '<option'+(x===M.L.loai ? ' selected' : '')+'>'+coChuHTML(x)+'</option>'; }).join('')+'</select><button class="nho nkh-qhc'+(M.L.qh ? ' bat' : '')+'" data-lenh="nkh.locQH" title="Chỉ cuộc họp còn việc giao quá hạn">⏰ Có việc quá hạn</button></div>'+
      '<div class="nkh-hang"><span id="nkh-tat-db">'+(typeof GCDB!=='undefined' ? GCDB.hang(M.LS, 'nkhl') : '')+'</span></div><div id="nkh-tat" class="nkh-ds"></div>', true); M.veTatCa(); };
  M.veTatCa = function(){ var e = document.getElementById('nkh-tat'); if(!e) return; var q = boDau(M.L.q || '');
    var ds = M.ds().filter(function(m){ var h = m.hop || {}; return (!M.L.loai || h.loai===M.L.loai) && (!M.L.qh || M.demQH(m)>0) && M.hopDB(m, M.LS) && (!q || boDau([m.nd, h.loai, h.chuTri, h.thanhPhan, M.diaBan(m), (h.kl || []).map(function(k){ return k.nd; }).join(' ')].join(' ')).indexOf(q)>=0); });
    e.innerHTML = ds.length ? ds.map(function(m){ return M.dong(m, true); }).join('') : '<div class="lc-rong">Không có cuộc họp phù hợp.</div>'; };
  /* ---------- 🖨 in biên bản ---------- */
  M.inHTML = function(m, anh){ var h = m.hop || {}, d = function(ten, v){ return v ? '<p><b>'+ten+':</b> '+coChuHTML(v)+'</p>' : ''; };
    return '<!doctype html><html><head><meta charset="utf-8"><title>Nhat ky cuoc hop</title><style>'+(typeof bcCSS==='function' ? bcCSS(true) : '')+'body{font-size:12pt}.nd{white-space:pre-wrap;line-height:1.45}ol li{margin:3px 0}.anh img{max-width:48%;max-height:70mm;margin:2px;object-fit:contain}.ky{width:100%;margin-top:14mm;text-align:center;border:0}.ky td{border:0;width:50%;vertical-align:top}</style></head><body><div class="trang">'+
      (typeof bcDauTrang==='function' ? bcDauTrang(M.ngayVN(m.ngay), 'NHẬT KÝ CUỘC HỌP', coChuHTML(h.loai || '')) : '<h2>NHẬT KÝ CUỘC HỌP</h2>')+
      d('Thời gian', (h.gio ? h.gio+', ' : '')+'ngày '+M.ngayVN(m.ngay))+d('Địa điểm', M.diaBan(m))+d('Chủ trì', h.chuTri)+d('Thành phần', h.thanhPhan)+
      '<p><b>Nội dung:</b></p><div class="nd">'+coChuHTML(m.nd || '')+'</div>'+
      ((h.kl || []).filter(function(k){ return String(k.nd || '').trim(); }).length ? '<p><b>Kết luận / việc giao:</b></p><ol>'+h.kl.filter(function(k){ return String(k.nd || '').trim(); }).map(function(k){ return '<li>'+coChuHTML(k.nd)+(k.han ? ' — hạn '+coChuHTML(M.ngayVN(k.han)) : '')+'</li>'; }).join('')+'</ol>' : '')+
      ((anh || []).length ? '<p><b>Ảnh kèm:</b></p><div class="anh">'+anh.map(function(u){ return '<img src="'+u+'">'; }).join('')+'</div>' : '')+
      '<table class="ky"><tr><td><b>THƯ KÝ</b><br><i>(Ký, ghi rõ họ tên)</i></td><td><b>CHỦ TRÌ</b><br><i>(Ký, ghi rõ họ tên)</i><br><br><br><br>'+coChuHTML(h.chuTri || '')+'</td></tr></table>'+
      '</div>'+(typeof skInTu==='function' ? skInTu('15mm') : '')+'</body></html>'; };
  M.anhIn = function(m){ var ds = (m.dinh || []).filter(function(f){ return f.k==='rieng' && f.anh; }).slice(0, 6);   /* 3.652: in kèm tối đa 6 ảnh */
    return Promise.all(ds.map(function(f){ return (typeof layNoiDung==='function' ? layNoiDung({id:f.id, driveId:f.driveId, co:f.co}) : Promise.resolve(null)).then(function(b){
      return b ? new Promise(function(r){ var fr = new FileReader(); fr.onload = function(){ r(fr.result); }; fr.onerror = function(){ r(null); }; fr.readAsDataURL(b); }) : null; }, function(){ return null; }); }))
      .then(function(a){ return a.filter(Boolean); }); };
  M.in = function(){ var m = M.tim(M.id); if(!m) return; return M.anhIn(m).then(function(anh){ inBlob(new Blob([M.inHTML(m, anh)], {type:'text/html'}), 'Nhat ky hop '+m.ngay+'.html'); }); };
  M.xoa = function(){ var m = M.tim(M.id); if(!m) return; dongHop(); if(typeof ntXoa==='function') ntXoa(m.id); };
  if(typeof gdDangKy==='function') gdDangKy('nkh', gdLenh({ moi:function(el){ M.moi(gdA(el, 1)); }, mo:function(el){ M.mo(gdA(el, 1)); }, tatCa:function(){ M.tatCa(); },
    go:function(el){ M.go(el); }, pgd:function(){ M.pgd(); }, themKL:function(){ M.themKL(); }, kl:function(el){ M.kl(el); }, boKL:function(el){ M.boKL(gdA(el, 1)); }, todo:function(el){ M.todo(gdA(el, 1)); },
    anh:function(){ M.kem(true); }, file:function(){ M.kem(false); }, in:function(){ M.in(); }, xoa:function(){ M.xoa(); }, dong:function(){ dongHop(); if(typeof veNhatKy==='function') veNhatKy(); },
    suaLoai:function(){ M.suaLoai(); }, luuLoai:function(el){ M.luuLoai(gdA(el, 1)); }, loaiMacDinh:function(){ var t = document.getElementById('nkh-loai'); if(t) t.value = M.LOAI0.join('\n'); },
    loc:function(el){ M.L[gdA(el, 1)] = el.value; M.veTatCa(); }, locQH:function(el){ M.L.qh = M.L.qh ? '' : '1'; el.classList.toggle('bat', !!M.L.qh); M.veTatCa(); },
    chenMau:function(){ M.chenMau(); }, themTP:function(el){ M.themTP(gdA(el, 1)); } }));
  return M;
})();
