// t460 (3.660 — anh 16/12 "biên bản họp chỗ chọn ngày chưa thực hiện" → "hiện kiểu Việt"; "ok gộp và tối ưu" — rà soát Scan):
//   ① NGVN (js/21) đọc ngày / giờ kiểu Việt · ② hộp họp: ô Ngày hiện 16/12/2026, gõ ngày → lưu ISO, gõ sai → báo + giữ ngày cũ, không còn ô date / time hiện kiểu Mỹ
//   ③ Giờ 24 giờ: 8h30 → 08:30, 25:00 → báo + giữ · ④ Hạn việc giao gõ "18/12" → năm nay · ⑤ 📅 lịch máy (ô date ẩn) chọn → ô chữ + dữ liệu theo
//   ⑥ lọc Giấy trắng nhanh: ảnh ra TRÙNG KHỚP cách cũ (0 điểm lệch) và nhanh hơn ≥ 3 lần · ⑦ camera nút ⚡ Tự động qua lệnh chung (không onclick viết thẳng)
const { chromium } = require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
const path=require('path'), G=path.resolve(__dirname,'..');
const o=[]; const ok=(t,d,c)=>o.push((d?'✓ ':'✗ ')+t+(c!==undefined&&!d?' — '+c:''));
const CU = `function locGiayTrangCu(c){ var W=c.width, H=c.height, x=c.getContext('2d'), im=x.getImageData(0,0,W,H), p=im.data;
  var nen=[nenSang(p,W,H,0,40,0.92), nenSang(p,W,H,1,40,0.92), nenSang(p,W,H,2,40,0.92)];
  for(var i=0;i<p.length;i+=4) for(var k=0;k<3;k++){ var v=p[i+k]/Math.max(40,nen[k][i]); v = v>=0.9 ? 1 : Math.pow(v/0.9, 1.6); p[i+k]=Math.round(255*v); }
  x.putImageData(im,0,0); return c; }`;
(async()=>{ const b=await chromium.launch(); const loi=[]; const p = await (await b.newContext({viewport:{width:1366, height:800}})).newPage(); p.on('pageerror', e=>loi.push(e.message));
 await p.route(/accounts\.google|apis\.google/, r=>r.abort()); await require('./tv.js')(p); await p.goto('file://'+G+'/index.html'); await p.waitForTimeout(1500);
 const r1 = await p.evaluate(async()=>{ await xongTV; try{dongHop()}catch(e){} const n = new Date().getFullYear();
   return {d:[NGVN.doc('16/12/2026'), NGVN.doc('5-1-26'), NGVN.doc('16122026'), NGVN.doc('18/12'), NGVN.doc('31/02/2026'), NGVN.doc('abc'), NGVN.doc('')].join('|'), n,
     g:[NGVN.gioDoc('8h30'), NGVN.gioDoc('830'), NGVN.gioDoc('14g'), NGVN.gioDoc('08:33'), NGVN.gioDoc('25:00'), NGVN.gioDoc('')].join('|')}; });
 ok('① NGVN đọc ngày (16/12/2026, 5-1-26, 16122026, 18/12 = năm nay; 31/02 sai) và giờ 24 giờ (8h30, 830, 14g; 25:00 sai)', r1.d===['2026-12-16', '2026-01-05', '2026-12-16', r1.n+'-12-18', '', '', ''].join('|') && r1.g==='08:30|08:30|14:00|08:33||', JSON.stringify(r1));
 const r2 = await p.evaluate(async()=>{ doiNgan(0); ntDatChe('hop'); veNhatKy(); NKH.moi('2026-12-16'); await new Promise(z=>setTimeout(z, 300));
   const hop = document.getElementById('nkh-hop'), o = hop.querySelector('[data-ngvn]'), m = NKH.tim(NKH.id), v0 = o.value;
   const hien = [...hop.querySelectorAll('input[type=date], input[type=time]')].filter(x=>!x.classList.contains('ngvn-an')).length;
   o.value = '20/12/2026'; o.dispatchEvent(new Event('change', {bubbles:true})); await new Promise(z=>setTimeout(z, 100)); const ng1 = m.ngay, v1 = o.value;
   let bao1 = ''; const gb = window.bao; window.bao = t=>{ bao1 = t; }; o.value = '31/02/2026'; o.dispatchEvent(new Event('change', {bubbles:true})); window.bao = gb;
   await new Promise(z=>setTimeout(z, 100)); return {v0, ng1, v1, ng2:m.ngay, v2:o.value, bao1, hien}; });
 ok('② hộp họp: ô Ngày hiện "16/12/2026"; gõ 20/12/2026 → lưu 2026-12-20; gõ 31/02 → báo, giữ ngày cũ; không còn ô ngày / giờ kiểu Mỹ hiện ra', r2.v0==='16/12/2026' && r2.ng1==='2026-12-20' && r2.v1==='20/12/2026' &&
   r2.ng2==='2026-12-20' && r2.v2==='20/12/2026' && /Ngày chưa đúng/.test(r2.bao1) && r2.hien===0, JSON.stringify(r2));
 const r3 = await p.evaluate(async()=>{ const g = document.querySelector('#nkh-hop [data-giovn]'), m = NKH.tim(NKH.id);
   g.value = '8h30'; g.dispatchEvent(new Event('change', {bubbles:true})); await new Promise(z=>setTimeout(z, 100)); const a = [g.value, m.hop.gio];
   let bao1 = ''; const gb = window.bao; window.bao = t=>{ bao1 = t; }; g.value = '25:00'; g.dispatchEvent(new Event('change', {bubbles:true})); window.bao = gb; await new Promise(z=>setTimeout(z, 100));
   return {a, b:[g.value, m.hop.gio], bao1}; });
 ok('③ Giờ 24 giờ: gõ 8h30 → 08:30 lưu đúng; 25:00 → báo, giữ 08:30', r3.a.join()==='08:30,08:30' && r3.b.join()==='08:30,08:30' && /Giờ chưa đúng/.test(r3.bao1), JSON.stringify(r3));
 const r4 = await p.evaluate(async()=>{ NKH.themKL(); await new Promise(z=>setTimeout(z, 100)); const m = NKH.tim(NKH.id), k = m.hop.kl[0];
   const o = document.querySelector('#nkh-hop .nkh-kl-o [data-ngvn]'); o.value = '18/12'; o.dispatchEvent(new Event('change', {bubbles:true})); await new Promise(z=>setTimeout(z, 100));
   return {han:k.han, v:o.value, n:new Date().getFullYear()}; });
 ok('④ Hạn việc giao gõ "18/12" → 18/12 năm nay, lưu ISO', r4.han===r4.n+'-12-18' && r4.v==='18/12/'+r4.n, JSON.stringify(r4));
 const r5 = await p.evaluate(async()=>{ const an = document.querySelector('#nkh-hop .nkh-hang .ngvn-an'), m = NKH.tim(NKH.id), nut = an.parentNode.querySelector('[data-ngvn-lich]');
   an.value = '2026-12-25'; an.dispatchEvent(new Event('change', {bubbles:true})); await new Promise(z=>setTimeout(z, 100));
   return {nut:!!nut, chu:an.parentNode.querySelector('.ngvn-chu').value, ngay:m.ngay, lenh:an.getAttribute('data-lenh')}; });
 ok('⑤ nút 📅 + ô lịch của máy (ẩn, giữ lệnh cũ): chọn 25/12 → ô chữ "25/12/2026", ngày họp lưu theo', r5.nut && r5.chu==='25/12/2026' && r5.ngay==='2026-12-25' && r5.lenh==='nkh.go', JSON.stringify(r5));
 const r6 = await p.evaluate(async(cu)=>{ eval(cu+';window.locGiayTrangCu=locGiayTrangCu;'); const ve = (W, H)=>{ const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
     const gr = g.createLinearGradient(0,0,W,H); gr.addColorStop(0,'#e9dfc8'); gr.addColorStop(1,'#b0a288'); g.fillStyle = gr; g.fillRect(0,0,W,H); g.fillStyle='#1d2430'; g.font = Math.round(H/45)+'px serif';
     for(let i=0;i<30;i++) g.fillText('Dòng chữ giả '+i+' — CỘNG HÒA', W*0.06, H*0.05+i*H/32); g.fillStyle='rgba(200,30,30,.7)'; g.beginPath(); g.arc(W*0.7, H*0.8, H*0.08, 0, 7); g.fill(); return c; };
   const kq = []; for(const [W, H] of [[1240, 1754], [1012, 638]]){ const a = ve(W, H), c = ve(W, H); let t = performance.now(); locGiayTrangCu(a); const tc = performance.now()-t;
     t = performance.now(); locGiayTrang(c); const tm = performance.now()-t; const da = a.getContext('2d').getImageData(0,0,W,H).data, db = c.getContext('2d').getImageData(0,0,W,H).data; let lech = 0;
     for(let i=0;i<da.length;i++) if(da[i]!==db[i]) lech++; kq.push({W, H, cu:Math.round(tc), moi:Math.round(tm), lech}); }
   return kq; }, CU);
 ok('⑥ lọc Giấy trắng: ảnh ra trùng khớp cách cũ (0 điểm lệch), nhanh hơn ≥ 3 lần', r6.every(x=>x.lech===0 && x.cu>=3*x.moi), JSON.stringify(r6));
 const r7 = await p.evaluate(async()=>{ CAM.on = true; CAM.cb = null; CAM.anh = []; CAM.tuDong = false; CAM.muc = 'scan'; const e = document.createElement('div'); e.id = 'cam';
   e.innerHTML = '<span id="cam-tieu"></span><div id="cam-kieu"></div><div id="cam-goi"></div><button id="cam-xong"></button>'; document.body.appendChild(e); veThanhCam();
   const nut = document.querySelector('#cam-kieu [data-lenh="f12c.tuDongCam"]'), coOn = /onclick=/.test(document.getElementById('cam-kieu').innerHTML); if(nut) nut.click();
   const kq = {nut:!!nut, coOn, td:CAM.tuDong, cai:D.cauHinh.camTuDong}; e.remove(); CAM.on = false; return kq; });
 ok('⑦ camera: nút ⚡ Tự động qua lệnh chung, bấm → bật tự chụp và nhớ', r7.nut && !r7.coOn && r7.td===true && r7.cai===true, JSON.stringify(r7));
 o.forEach(x=>console.log(x)); if(loi.length) console.log('LỖI TRANG:', loi.slice(0,3).join(' | '));
 const sai = o.filter(x=>x.startsWith('✗')).length + (loi.length ? 1 : 0); console.log(sai ? '✗ '+sai+' sai' : '✓ t460 đạt hết');
 await b.close(); process.exit(sai ? 1 : 0); })();
