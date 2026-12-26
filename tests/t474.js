// t474 (3.674 — anh 21/12 "bố cục lại như tab cũ" · "chip lọc như vậy cũng hay" · lọc "tổ, xã, điểm, hội" · "họ tên rồi đến mã KH, số cccd ẩn" · "vai trò cách gọn" ·
//   "ghi tên tổ trưởng, ghi ấp thôi" · "duy trì nút sửa / khai báo cuối mỗi dòng" · "scan cccd sẽ gọi tab scan khi cần scan"): 🪪 Scan CCCD giao diện mới + QUET — dữ liệu GIẢ.
//   ① thanh nút đúng bố cục · ② Bảng 6 cột, huy hiệu gọn (TT · • vay · hết vay · ⚠), tên tổ trưởng, chỉ ấp · ③ chip đếm + lọc · ④ LỌC ĐỊA BÀN dùng chung (xã → chỉ tổ của xã; chip đếm theo)
//   ⑤ TT còn thiếu CCCD → 📷 Quét mở QUET "Quét CCCD cho …", ảnh không ra số gán đúng người · ⑥ QUET: hộp Quét gì? (Chữ ký mờ), tờ photo 2 thẻ → 1 người
//   ⑦ ✏ Sửa / khai báo: giữ ô khai tay (k.tay), báo khác số liệu, đổi tên → canDay · ⑧ Khai chung tổ nhiều bản · ⑨ Khung xem + ↑ ↓ · ⑩ Danh sách / Cây (bấm tổ → lọc) · ⑪ Xóa → Thùng rác · ⑫ sắp cột + nhớ kiểu xem
const { chromium } = require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
const path=require('path'), G=path.resolve(__dirname,'..');
const o=[]; const ok=(t,d,c)=>o.push((d?'✓ ':'✗ ')+t+(c!==undefined&&!d?' — '+c:''));
(async()=>{ const b=await chromium.launch(); const loi=[]; const p = await (await b.newContext({viewport:{width:1366, height:800}})).newPage(); p.on('pageerror', e=>loi.push(e.message));
 await p.route(/accounts\.google|apis\.google/, r=>r.abort()); await require('./tv.js')(p); await p.goto('file://'+G+'/index.html'); await p.waitForTimeout(1500);
 const r = await p.evaluate(async()=>{ await xongTV; try{dongHop()}catch(e){}
   const ngu = ms=>new Promise(k=>setTimeout(k, ms)), out = {};
   SL_DB = {luc:'', kh:{
     '4800000001':{ten:'NGUYỄN VĂN AN', cccd:'072000000101', to:'T01', tenThon:'Ấp Một', tenXa:'Xã Một', mon:1},
     '4800000002':{ten:'Trần Thị Bình', cccd:'072000000102', to:'T01', tenThon:'Ấp Một', tenXa:'Xã Một', mon:0},
     '4800000003':{ten:'Lê Văn Cường', cccd:'072000000103', to:'T02', tenThon:'Ấp Hai', tenXa:'Xã Hai', mon:2}},
     to:{T01:{ten:'Võ Thị Tổ', diem:'Điểm 1', tenThon:'Ấp Một'}, T02:{ten:'Lê Văn Cường', diem:'Điểm 2', tenThon:'Ấp Hai'}, T03:{ten:'Ngô Văn Ba', diem:'Điểm 1', tenThon:'Ấp Ba'}}};
   const T = {T01:{ma:'T01', ten:'VÕ THỊ TỔ', xa:'X1', tenXa:'Xã Một', khoaDiem:'D1', tenDiemDu:'Điểm Một', dv:'01', thon:'A1', tenThon:'Ấp Một'},
     T02:{ma:'T02', ten:'LÊ VĂN CƯỜNG', xa:'X2', tenXa:'Xã Hai', khoaDiem:'D2', tenDiemDu:'Điểm Hai', dv:'02', thon:'A2', tenThon:'Ấp Hai'},
     T03:{ma:'T03', ten:'NGÔ VĂN BA', xa:'X1', tenXa:'Xã Một', khoaDiem:'D1', tenDiemDu:'Điểm Một', dv:'02', thon:'A3', tenThon:'Ấp Ba'}};
   KHO.kyDung = ()=>({ky:'2026-11', to:T, kh:{}});
   window.dsTTDs = ()=>Promise.resolve([{ky:'2026-12', rows:[
     {to:'T01', ttKH:'', cccd:'072000000201', toTen:'VÕ THỊ TỔ', tenThon:'Ấp Một', tenXa:'Xã Một'},
     {to:'T02', ttKH:'4800000003', cccd:'072000000103', toTen:'LÊ VĂN CƯỜNG', tenThon:'Ấp Hai', tenXa:'Xã Hai'},
     {to:'T03', ttKH:'4800000007', cccd:'072000000207', toTen:'NGÔ VĂN BA', tenThon:'Ấp Ba', tenXa:'Xã Một'}]}]);
   ['xa', 'diem', 'hoi', 'ap', 'to'].forEach(f=>{ SCC.PV[f] = ''; });
   D.scan = [
     {id:'s1', che:'the', tag:['CCCD'], ten:'Nguyễn Văn An', maKH:'4800000001', cccd:'072000000101', gioQuet:'2026-12-05T08:00:00Z', matTruoc:true, driveId:'d1'},
     {id:'s2', che:'the', tag:['CCCD'], ten:'Võ Thị Tổ', khoaCCCD:'072000000201', cccd:'072000000201', scc:1, vaiTro:'tt', maTo:'T01', gioQuet:'2026-12-04T08:00:00Z', matTruoc:true},
     {id:'s3', che:'the', tag:['CCCD'], ten:'Lê Văn Cường', maKH:'4800000003', cccd:'072000000103', gioQuet:'2026-12-03T08:00:00Z', matTruoc:true, driveId:'d3'},
     {id:'s4', che:'the', tag:['CCCD'], ten:'Trần Thị Bình', maKH:'4800000002', cccd:'072000000102', gioQuet:'2026-12-02T08:00:00Z', matTruoc:true, to:'T09 — Tổ Trưởng Cũ'},
     {id:'s5', che:'the', tag:['CCCD'], ten:'cccd-Người Lạ', cccd:'072000000999', gioQuet:'2026-12-01T08:00:00Z', matTruoc:true},
     {id:'v1', che:'tailieu', tag:['Hợp đồng'], ten:'Tài liệu', gioQuet:'2026-12-06T08:00:00Z', trang:[]}];
   HS.ds = D.scan; D.rac = []; window.henDongBoScan = ()=>{};
   localStorage.removeItem('tuhoso_scc_xem'); SCC.V.xem = 'bang'; SCC.V.kx = true; SCC.V.sap = null; SCC.V.chon = {}; SCC.V.id = ''; SCC.loc = 'tat'; SCC.tim = ''; SCC.HANG = [];
   await SCC.napSo(true); SCC.CM = null;
   dhSL('scc'); await ngu(500);
   const tr = document.getElementById('tr7'), q = s=>tr.querySelector(s), qa = s=>[...tr.querySelectorAll(s)];
   /* ① thanh nút */
   out.r1 = qa('.scc-thanh [data-lenh]').map(e=>e.getAttribute('data-lenh').replace('scc.', '')+(e.getAttribute('data-v') ? ':'+e.getAttribute('data-v') : '')).join(',');
   out.r1b = (q('.scc-dem') || {}).textContent;
   /* ② bảng */
   const hang = ()=>qa('.scc-ds tbody tr').map(t=>t.getAttribute('data-id'));
   const o2 = id=>{ const t = q('.scc-ds tr[data-id="'+id+'"]'); return t ? [...t.children].slice(1, 6).map(c=>c.textContent.trim()).join('|') : ''; };
   out.r2 = {th:qa('.scc-ds thead th').map(e=>e.textContent.replace(/[▲▼]/g, '').trim()).filter(Boolean).join(','), hang:hang().join(','),
     s1:o2('s1'), s2:o2('s2'), s3:o2('s3'), s4:o2('s4'), s4luu:!!q('.scc-ds tr[data-id="s4"] td.scc-mo'), s5:o2('s5'), xa:/Xã Một|Xã Hai/.test((q('.scc-ds tbody') || {}).textContent), soAn:/072000000101/.test((q('.scc-ds tbody') || {}).textContent)};
   /* ③ chip */
   const chip = ()=>qa('.scc-loc .gd-chip').map(e=>e.textContent.trim()).join(',');
   out.r3 = chip(); out.r3cho = (q('.scc-cho') || {}).textContent || '';
   q('.scc-loc [data-v="tt"]').click(); await ngu(50); out.r3tt = hang().join(',');
   tr.querySelector('.scc-loc [data-v="khai"]').click(); await ngu(50); out.r3khai = hang().join(',');
   tr.querySelector('.scc-loc [data-v="tat"]').click(); await ngu(50);
   /* ④ lọc địa bàn */
   tr.querySelector('[data-lenh="scc.locMo"]').click(); await ngu(100);
   out.r4mo = !!(document.querySelector('#scc-cay .loc-khoi') && !document.getElementById('scc-cay').hidden);
   SCC.PV.xa = 'X2'; pvVeCay('scc'); SCC.veDs(); await ngu(50);
   out.r4 = {hang:hang().join(','), chip:chip(), pv:!!tr.querySelector('.scc-pv'), loc:(tr.querySelector('[data-lenh="scc.locMo"]') || {}).textContent};
   SCC.PV.xa = 'X1'; SCC.PV.diem = ''; SCC.PV.hoi = '01'; SCC.veDs(); await ngu(50); out.r4hoi = hang().join(',');
   tr.querySelector('[data-lenh="scc.boPV"]').click(); await ngu(50); out.r4bo = hang().length;
   /* ⑤ TT còn thiếu CCCD → 📷 Quét */
   tr.querySelector('.scc-loc [data-v="thieu"]').click(); await ngu(50);
   out.r5 = {hang:hang().join(','), mo:(tr.querySelector('.scc-ds tr.thieu') || {}).textContent || ''};
   tr.querySelector('.scc-ds tr.thieu [data-lenh="scc.quetCho"]').click(); await ngu(100);
   const hop = document.getElementById('hop-in');
   out.r5h = {tit:(hop.querySelector('.hop-tit') || {}).textContent, loai:[...hop.querySelectorAll('.sc-loai button')].map(x=>x.textContent.trim().slice(0, 14)+(x.disabled ? '(mờ)' : '')).join(','),
     nguon:[...hop.querySelectorAll('.nguon button')].length};
   dongHop();
   window.docCCCD = ()=>Promise.resolve(null);
   await SCC.nhanQuet([{id:'q1', b:new Blob(['x'], {type:'image/jpeg'}), mat:'truoc', loai:'cccd', q:{tin:1}}]); await ngu(50);
   const dq = SCC.HANG[0] || {};
   out.r5q = [SCC.HANG.length, dq.tra && dq.tra.vai, dq.tra && dq.tra.ma, dq.tra && dq.tra.ten].join('|');
   SCC.boHet(); SCC.loc = 'tat';
   /* ⑥ QUET: tờ photo 2 thẻ → 1 người */
   const itp = (i, so, mat)=>({id:'p'+i, b:new Blob(['x']), loai:'photo', to:0, mat:mat, r:so ? {cccd:so, nguon:'QR'} : null});
   const gp = SCC.ghep([itp(0, '', 'truoc'), itp(1, '072000000103', 'sau'), {id:'c9', b:new Blob(['x']), loai:'cccd', to:1, mat:'truoc', r:null}]);
   out.r6 = gp.map(d=>[(d.truoc || {}).id, (d.sau || {}).id, d.so, d.photo ? 'photo' : ''].join(',')).join(' | ');
   const c = document.createElement('canvas'); c.width = 1200; c.height = 1600; const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, 1200, 1600); x.fillStyle = '#8899aa'; x.fillRect(250, 150, 700, 441); x.fillRect(250, 900, 700, 441);
   const bl = await new Promise(k=>c.toBlob(k, 'image/jpeg', 0.9));
   const dsp = await QUET.mot(new File([bl], 'photo.jpg', {type:'image/jpeg'}), 'photo', 0);
   out.r6b = {n:dsp.length, to:dsp.map(i=>i.to).join(','), loai:dsp.map(i=>i.loai).join(','), mat:dsp.map(i=>i.mat).join(','), loc:dsp.map(i=>i.q && i.q.loc).join(',')};
   localStorage.setItem('tuhoso_quet_chon', JSON.stringify({loai:'photo', nguon:'cam'})); QUET.mo({loai:['cccd', 'photo', 'ky']}); await ngu(50);
   out.r6c = [document.querySelector('#hop-in .sc-loai button.bat') && document.querySelector('#hop-in .sc-loai button.bat').textContent.trim().slice(0, 6), document.querySelector('#hop-in .nguon button.bat') && document.querySelector('#hop-in .nguon button.bat').getAttribute('data-v')].join('|');
   dongHop();
   /* ⑦ ✏ Sửa / khai báo */
   SCC.loc = 'cho'; SCC.veLai(); await ngu(50);   /* 3.693: bản chưa xác định nằm ở dải ⏳ chờ khai */
   out.r7cho = [...document.querySelectorAll('#tr7 .scc-ds tbody tr')].map(t=>t.getAttribute('data-id')).join(',');
   document.querySelector('#tr7 .scc-ds tr[data-id="s5"] [data-lenh="scc.sua"]').click(); await ngu(100);
   document.getElementById('scc-s-ten').value = 'Đỗ Văn Lạ'; document.getElementById('scc-s-vai').value = 'vay';
   const tim = document.getElementById('scc-s-tim'); tim.value = 'ngo van'; tim.dispatchEvent(new Event('input', {bubbles:true})); await ngu(50);
   const gy = document.querySelector('#scc-s-gy [data-lenh="scc.sChonTo"]'); out.r7gy = gy ? gy.getAttribute('data-v') : '';
   if(gy) gy.click(); await ngu(30);
   document.querySelector('#hop-in [data-lenh="scc.luuSua"]').click(); await ngu(100);
   const k5 = D.scan.find(k=>k.id==='s5'), o5 = SCC.thongTin(k5);
   out.r7 = {k:[k5.ten, k5.maTo, k5.ap, k5.xa, k5.vaiTay, Object.keys(k5.tay || {}).sort().join('+')].join('|'), o:[o5.vai, o5.tenTT, o5.ap, o5.khai.length].join('|')};
   /* số liệu khác ô khai tay → giữ ô anh, báo ⚠ */
   const k1 = D.scan.find(k=>k.id==='s1'); k1.tay = {to:1}; k1.maTo = 'T02'; k1.ap = 'Ấp Hai'; k1.xa = 'Xã Hai';
   const o1 = SCC.thongTin(k1); out.r7b = [o1.maTo, o1.tenTT, o1.ap, o1.khac.length, o1.khai.some(s=>/Khác số liệu/.test(s))].join('|');
   delete k1.tay; delete k1.maTo; k1.ap = ''; k1.xa = '';
   /* đổi họ tên bản đã lên Drive → canDay (đổi tên file ở lần đồng bộ) */
   SCC.sua('s3'); await ngu(50); document.getElementById('scc-s-ten').value = 'Lê Văn Cường Mới'; SCC.luuSua(); await ngu(50);
   const k3 = D.scan.find(k=>k.id==='s3'); out.r7c = [k3.ten, !!k3.canDay, !!(k3.tay && k3.tay.ten)].join('|');
   /* ⑧ Khai chung tổ */
   SCC.V.chon = {s1:1, s4:1}; SCC.veDs(); await ngu(30);
   out.r8bar = !!document.querySelector('#tr7 .scc-chon [data-lenh="scc.khaiChung"]');
   document.querySelector('#tr7 .scc-chon [data-lenh="scc.khaiChung"]').click(); await ngu(50);
   out.r8hop = !document.getElementById('scc-s-ten') && !!document.getElementById('scc-s-tim');
   document.getElementById('scc-s-ap').value = 'Ấp Tay'; document.getElementById('scc-s-tt').value = 'Tổ Trưởng Tay'; document.getElementById('scc-s-xa').value = 'Xã Tay';
   SCC.luuSua(); await ngu(50);
   out.r8 = ['s1', 's4'].map(id=>{ const k = D.scan.find(x=>x.id===id), o = SCC.thongTin(k); return [o.tenTT, o.ap, k.maTo === '' ? 'rong' : k.maTo].join(','); }).join(' | ');
   SCC.V.chon = {};
   /* ⑨ khung xem + ↑ ↓ */
   SCC.loc = 'tat'; SCC.V.sap = null; SCC.veLai(); await ngu(100);
   out.r9 = {kx:!!document.querySelector('#tr7 aside#scc-kx'), dang:SCC.V.id};
   document.querySelector('#tr7 .scc-ds tr[data-id="s3"]').click(); await ngu(50); const id1 = SCC.V.id, kx1 = document.getElementById('scc-kx').textContent;
   document.body.dispatchEvent(new KeyboardEvent('keydown', {key:'ArrowDown', bubbles:true})); await ngu(50); const id2 = SCC.V.id;
   out.r9b = [id1, id2, /Hội/.test(kx1) && /Điểm GD/.test(kx1) && /072000000103/.test(kx1), !!document.querySelector('#scc-kx [data-lenh="scc.sua"]'), !!document.querySelector('#scc-kx [data-lenh="scc.thay"]'),
     /072000000/.test(document.getElementById('scc-kx').textContent)].join('|');
   /* ⑩ Danh sách / Cây */
   document.querySelector('#tr7 [data-lenh="scc.kieu"][data-v="ds"]').click(); await ngu(50);
   out.r10ds = document.querySelectorAll('#tr7 .scc-dr').length+'|'+document.querySelectorAll('#tr7 .nhan-nhom').length;
   document.querySelector('#tr7 [data-lenh="scc.kieu"][data-v="cay"]').click(); await ngu(50);
   out.r10cay = [...document.querySelectorAll('#tr7 .scc-cay summary b')].map(e=>e.textContent).join(',')+'|'+[...document.querySelectorAll('#tr7 .scc-cay [data-lenh="scc.cayTo"]')].map(e=>e.getAttribute('data-v')+(e.querySelector('.scc-ok') ? '✓' : e.querySelector('.scc-thieu') ? '○' : '')).join(',');
   document.querySelector('#tr7 .scc-cay [data-lenh="scc.cayTo"][data-v="T02"]').click(); await ngu(100);
   out.r10to = [SCC.V.xem, SCC.PV.xa, SCC.PV.to, [...document.querySelectorAll('#tr7 .scc-ds tbody tr')].map(t=>t.getAttribute('data-id')).join(',')].join('|');
   ['xa', 'diem', 'hoi', 'ap', 'to'].forEach(f=>{ SCC.PV[f] = ''; }); SCC.veLai(); await ngu(50);
   /* ⑪ xóa → Thùng rác */
   SCC.V.chon = {s4:1}; SCC.veDs(); document.querySelector('#tr7 [data-lenh="scc.xoa"]').click(); await ngu(150);
   out.r11 = [!D.scan.some(k=>k.id==='s4'), (D.rac || []).some(k=>k.id==='s4'), Object.keys(SCC.V.chon).length].join('|');
   /* ⑫ sắp cột + nhớ kiểu xem */
   SCC.veLai(); await ngu(50);
   document.querySelector('#tr7 .scc-ds th[data-v="ten"]').click(); await ngu(50);
   const ten = [...document.querySelectorAll('#tr7 .scc-ds tbody tr')].map(t=>t.children[2].textContent.trim().split(' ')[0]).join(',');
   out.r12 = [ten, JSON.parse(localStorage.getItem('tuhoso_scc_xem') || '{}').sap && JSON.parse(localStorage.getItem('tuhoso_scc_xem')).sap.cot, JSON.parse(localStorage.getItem('tuhoso_scc_xem') || '{}').xem].join('|');
   return out; });
 ok('① thanh nút: Quét bản mới · Xóa · Chép · Lọc · Ngày · Danh sách · Cây địa bàn · Bảng · Khung xem · ⋯ · ❓ · đếm "n bản · TT a/b"',
   r.r1==='quet,xoa,chep,inGhep,locMo,ngay,kieu:ds,kieu:cay,kieu:bang,kx,them,hd' && /^4 bản · TT 2\/3$/.test(r.r1b), r.r1+' · '+r.r1b);
 ok('② Bảng (3.693 theo Scan cũ): Mã KH · Họ tên · Ấp · Tổ trưởng · Ngày · Trạng thái · Lưu — nhãn gọn (TT giữ; TT cũ / • vay / hết vay → ⓘ), tên tổ trưởng kể cả chính mình, hết vay → tổ gần nhất (Mẫu 31) + tổ trưởng hiện tại, không lấy tổ lưu lúc quét (3.694, xám), chỉ ấp, ẩn số CCCD, mới quét lên trước; bản chưa xác định không nằm trong Tất cả',
   r.r2.th==='Mã KH,Họ tên,Ấp,Tổ trưởng,Ngày,Trạng thái,Lưu' && r.r2.hang==='s1,s2,s3,s4' && r.r2.s1==='4800000001|Nguyễn Văn An|Ấp Một|Võ Thị Tổ|05/12/2026' &&
   r.r2.s2==='chưa có|Võ Thị Tổ TT|Ấp Một|Võ Thị Tổ|04/12/2026' && r.r2.s3==='4800000003|Lê Văn Cường TTⓘ|Ấp Hai|Lê Văn Cường|03/12/2026' && r.r2.s4==='4800000002|Trần Thị Bình ⓘ|Ấp Một|Võ Thị Tổ|02/12/2026' && r.r2.s4luu &&
   r.r2.s5==='' && !r.r2.xa && !r.r2.soAn, JSON.stringify(r.r2));
 ok('③ chip (3.693 gọn): Tất cả 4 · Tổ trưởng 2 · Hộ vay 2 · ⚠ Cần khai 1 · TT còn thiếu CCCD 1 (Chưa xác định gộp vào Cần khai) + dải ⏳ 1 bản chờ khai — bấm chip lọc đúng',
   r.r3==='Tất cả (4),Tổ trưởng (2),Hộ vay (2),⚠ Cần khai (1),TT còn thiếu CCCD (1)' && /1 bản chờ khai/.test(r.r3cho) && r.r3tt==='s2,s3' && r.r3khai==='s5', JSON.stringify([r.r3, r.r3cho, r.r3tt, r.r3khai]));
 ok('④ ⚲ Lọc → khối LỌC ĐỊA BÀN dùng chung; xã → chỉ người thuộc tổ của xã, chip đếm theo, 📍 + ✕ bỏ lọc; Hội lọc đúng',
   r.r4mo && r.r4.hang==='s3' && /^Tất cả \(1\),Tổ trưởng \(1\),Hộ vay \(0\)/.test(r.r4.chip) && r.r4.pv && /Lọc \([12]\)/.test(r.r4.loc) && r.r4hoi==='s1,s2' && r.r4bo===4, JSON.stringify([r.r4mo, r.r4, r.r4hoi, r.r4bo]));
 ok('⑤ TT còn thiếu CCCD: dòng mờ + 📷 Quét → hộp "Quét CCCD cho …" (QUET) → ảnh không đọc ra số gán đúng tổ trưởng',
   r.r5.hang==='tt-4800000007' && /Ngô Văn Ba/.test(r.r5.mo) && /Quét CCCD cho Ngô Văn Ba/.test(r.r5h.tit) && /CCCD.*Bản photo.*Chữ ký.*\(mờ\)/.test(r.r5h.loai) && r.r5h.nguon===2 &&
   r.r5q==='1|tt|4800000007|Ngô Văn Ba', JSON.stringify([r.r5, r.r5h, r.r5q]));
 ok('⑥ QUET: 2 thẻ cùng tờ photo → 1 người (đủ 2 mặt, số của thẻ đọc được) · tách tờ photo ra 2 thẻ, lọc Photo rõ · hộp nhớ loại + nguồn lần trước',
   r.r6==='p0,p1,072000000103,photo | c9,,,' && r.r6b.n===2 && r.r6b.to==='0,0' && r.r6b.loai==='photo,photo' && /photo/.test(r.r6b.loc) && r.r6c==='🗎 Bản|cam', JSON.stringify([r.r6, r.r6b, r.r6c]));
 ok('⑦ ✏ Sửa / khai báo: tìm tổ → chọn, vai trò, họ tên → ô khai tay được giữ (k.tay), hết ⚠ · số liệu khác ô khai tay → giữ ô anh + báo ⚠ · đổi tên bản đã lên Drive → đổi tên file khi đồng bộ',
   r.r7cho==='s5' && r.r7gy==='T03' && r.r7.k==='Đỗ Văn Lạ|T03|Ấp Ba|Xã Một|vay|ten+to+vai' && r.r7.o==='vay|Ngô Văn Ba|Ấp Ba|0' && r.r7b==='T02|Lê Văn Cường|Ấp Hai|1|true' && r.r7c==='Lê Văn Cường Mới|true|true',
   JSON.stringify([r.r7cho, r.r7gy, r.r7, r.r7b, r.r7c]));
 ok('⑧ tích nhiều dòng → thanh chọn ✏ Khai chung tổ (chỉ ô tổ / ấp) → gõ tay tổ ngoài Danh sách tổ cho cả 2 bản',
   r.r8bar && r.r8hop && r.r8==='Tổ Trưởng Tay,Ấp Tay,rong | Tổ Trưởng Tay,Ấp Tay,rong', JSON.stringify([r.r8bar, r.r8hop, r.r8]));
 ok('⑨ ▣ Khung xem bên phải: tự chọn dòng đầu, bấm dòng / phím ↓ chuyển người, hiện số CCCD, Hội / Điểm GD, nút Sửa · Thay bản mới',
   r.r9.kx && r.r9.dang==='s1' && r.r9b==='s3|s4|true|true|true|true', JSON.stringify([r.r9, r.r9b]));
 ok('⑩ ☰ Danh sách 2 dòng nhóm ngày · 🌳 Cây Xã › Ấp › Tổ (✓ / ○ tổ trưởng có CCCD) → bấm tổ lọc tổ đó, về Bảng',
   r.r10ds==='5|5' && /Xã Hai/.test(r.r10cay) && /T02✓/.test(r.r10cay) && r.r10to==='bang|X2|T02|s3', JSON.stringify([r.r10ds, r.r10cay, r.r10to]));
 ok('⑪ 🗑 Xóa bản đã tích → vào Thùng rác, bỏ tích', r.r11==='true|true|0', r.r11);
 ok('⑫ bấm tiêu đề cột sắp ▲ (Họ tên A→Z) · nhớ kiểu xem / cột sắp trên máy', /^Đỗ,Lê,Nguyễn,Võ\|ten\|bang$/.test(r.r12), r.r12);
 await p.setViewportSize({width:390, height:844}); await p.waitForTimeout(300);
 const r13 = await p.evaluate(()=>{ const tb=document.querySelector('#tr7 .scc-ds'), td=tb && tb.querySelector('tbody tr td:nth-child(6)'), dp=document.querySelector('#tr7 .scc-thanh .dau-phai'), dem=document.querySelector('#tr7 .scc-dem');
   return [td ? getComputedStyle(td).display : 'x', dp ? getComputedStyle(dp).position : 'x', dem ? getComputedStyle(dem).display : 'x'].join('|'); });
 ok('⑬ màn hẹp (điện thoại): ẩn cột Ngày / Lưu, ⋯ ❓ dính phải không bị cắt, ẩn đếm bản', r13==='none|sticky|none', r13);
 o.forEach(x=>console.log(x)); if(loi.length) console.log('LỖI TRANG:', loi.slice(0,3).join(' | '));
 const sai = o.filter(x=>x.startsWith('✗')).length + (loi.length ? 1 : 0); console.log(sai ? '✗ '+sai+' sai' : '✓ t474 đạt hết');
 await b.close(); process.exit(sai ? 1 : 0); })();
