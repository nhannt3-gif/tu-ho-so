// t456 (3.656 — anh 12/12 "phần ghi chú làm đầu tiên nên còn kiểu cũ nên đồng bộ theo chuẩn mới"): ghi chú không còn on…="" viết thẳng — sự kiện qua bộ nghe chung, hành vi như cũ.
//   ① Enter trong 1 dòng → thêm dòng dưới; Backspace dòng rỗng → xóa dòng · ② Enter ở ô "Gõ việc…" → thêm dòng · ③ vào ô tự cao, rời ô thu lại + hẹn đồng bộ
//   ④ Note màu: kéo thả đổi chỗ · ⑤ 📎: xem ảnh / gỡ file / chụp / chọn file qua data-lenh · ⑥ chấm màu giữ focus · ⑦ không còn on…="" trong khung ghi chú
const { chromium } = require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
const path=require('path'), G=path.resolve(__dirname,'..');
const o=[]; const ok=(t,d,c)=>o.push((d?'✓ ':'✗ ')+t+(c!==undefined&&!d?' — '+c:''));
(async()=>{ const b=await chromium.launch(); const loi=[]; const p = await (await b.newContext({viewport:{width:1366, height:800}})).newPage(); p.on('pageerror', e=>loi.push(e.message));
 await p.route(/accounts\.google|apis\.google/, r=>r.abort()); await require('./tv.js')(p); await p.goto('file://'+G+'/index.html'); await p.waitForTimeout(1500);
 await p.evaluate(async()=>{ await xongTV; try{dongHop()}catch(e){} doiNgan(0); ntDatChe('don'); const iso = LICH.chon; dongThem(iso, 'dòng một'); dongThem(iso, 'dòng hai'); veNhatKy(); });
 /* ① Enter giữa danh sách */
 const t1 = await p.$('.dong-chu'); await t1.click(); await p.keyboard.press('End'); await p.keyboard.press('Enter'); await p.waitForTimeout(150);
 const r1 = await p.evaluate(()=>dsDong(LICH.chon).map(m=>m.nd));
 await p.keyboard.press('Backspace'); await p.waitForTimeout(150); const r1b = await p.evaluate(()=>dsDong(LICH.chon).map(m=>m.nd));
 ok('① Enter trong dòng → thêm dòng trống ngay dưới; Backspace ở dòng rỗng → xóa dòng', r1.length===3 && r1[1]==='' && r1b.length===2, JSON.stringify([r1, r1b]));
 /* ② ô Gõ việc */
 await p.click('#nk-dong-moi'); await p.keyboard.type('việc mới gõ'); await p.keyboard.press('Enter'); await p.waitForTimeout(150);
 const r2 = await p.evaluate(()=>[dsDong(LICH.chon).map(m=>m.nd).join('|'), document.getElementById('nk-dong-moi').value]);
 ok('② Enter ở ô "Gõ việc…" → thêm dòng, ô trống lại', /việc mới gõ$/.test(r2[0]) && r2[1]==='', JSON.stringify(r2));
 /* ③ vào / rời ô */
 const r3 = await p.evaluate(async()=>{ let hen = 0; const g = henDongBoLich; window.henDongBoLich = function(){ hen++; }; const t = document.querySelector('.dong-chu'); t.value = 'a\nb\nc\nd'; t.focus();
   await new Promise(z=>setTimeout(z, 50)); const cao = t.style.height; t.blur(); await new Promise(z=>setTimeout(z, 50)); const sau = t.style.height; window.henDongBoLich = g; return {cao, sau, hen}; });
 ok('③ vào ô dòng → tự cao theo chữ; rời ô → thu lại + hẹn đồng bộ', !!r3.cao && r3.sau==='' && r3.hen>=1, JSON.stringify(r3));
 /* ④ Note màu kéo thả */
 const r4 = await p.evaluate(async()=>{ ntDatChe('note'); const iso = LICH.chon, t = new Date().toISOString(); ntData().note.push({id:'nA', ngay:iso, nd:'mẩu A', mau:'vang', taoLuc:t, suaLuc:t}, {id:'nB', ngay:iso, nd:'mẩu B', mau:'vang', taoLuc:t, suaLuc:t}); veNhatKy();
   const thu = ()=>Array.from(document.querySelectorAll('.nt-luoi .nt-o')).map(x=>x.getAttribute('data-keo')).filter(x=>x==='nA' || x==='nB').join(',');
   const truoc = thu(), a = document.querySelector('[data-keo="nA"]'), bb = document.querySelector('[data-keo="nB"]'), dt = new DataTransfer();
   a.dispatchEvent(new DragEvent('dragstart', {bubbles:true, dataTransfer:dt})); bb.dispatchEvent(new DragEvent('dragover', {bubbles:true, cancelable:true, dataTransfer:dt})); bb.dispatchEvent(new DragEvent('drop', {bubbles:true, cancelable:true, dataTransfer:dt}));
   await new Promise(z=>setTimeout(z, 100)); return {truoc, sau:thu()}; });
 ok('④ Note màu: kéo mẩu A thả lên mẩu B → đổi chỗ', r4.truoc==='nA,nB' && r4.sau==='nB,nA', JSON.stringify(r4));
 /* ⑤ 📎 */
 const r5 = await p.evaluate(async()=>{ const m = ntTim('nA'); m.dinh = [{k:'rieng', id:'f1', ten:'a.pdf', loai:'application/pdf', co:5}, {k:'rieng', id:'f2', ten:'b.pdf', loai:'application/pdf', co:5}]; veNhatKy();
   let xem = '', chon = ''; const gx = nkXem, gc = nkChonFile; window.nkXem = (id, i)=>{ xem = id+':'+i; }; window.nkChonFile = (chup)=>{ chon += chup ? 'chup,' : 'tep,'; };
   document.querySelector('.nt-o[data-keo="nA"] .nk-tep').click(); const goN = document.querySelector('.nt-o[data-keo="nA"] [data-lenh="f04b2.nkGo"]'); const coGo = !!goN;
   nkMenuDinh('nA'); await new Promise(z=>setTimeout(z, 50)); document.querySelector('[data-lenh="f04b2.nkChupVao"]').click(); nkMenuDinh('nA'); await new Promise(z=>setTimeout(z, 50)); document.querySelector('[data-lenh="f04b2.nkTepVao"]').click();
   window.nkXem = gx; window.nkChonFile = gc; return {xem, coGo, chon}; });
 ok('⑤ 📎: bấm file → xem đúng file; nút gỡ file qua data-lenh; menu 📎 → 📷 chụp / 📁 chọn file', r5.xem==='nA:0' && r5.coGo && r5.chon==='chup,tep,', JSON.stringify(r5));
 /* ⑥ chấm màu không cướp focus · ⑦ không còn on… */
 const r6 = await p.evaluate(async()=>{ ntDatChe('don'); veNhatKy(); const t = document.querySelector('.dong-chu'); t.focus(); const c = document.querySelector('.dcham');
   const ev = new MouseEvent('mousedown', {bubbles:true, cancelable:true}); c.dispatchEvent(ev);
   const htmlKhung = document.getElementById('nhat-ky').innerHTML; ntDatChe('note'); const htmlNote = document.getElementById('nhat-ky').innerHTML; ntDatChe('don');
   return {chan:ev.defaultPrevented, on:(htmlKhung+htmlNote).match(/\son(click|keydown|blur|focus|input|change|touchstart|touchend|dragstart|dragover|drop|mousedown)=/g) || []}; });
 ok('⑥ nhấn chấm màu không làm mất focus ô đang gõ', r6.chan, JSON.stringify(r6));
 ok('⑦ khung ghi chú (Dòng + Note màu) không còn on…="" viết thẳng', r6.on.length===0, JSON.stringify(r6.on));
 o.forEach(x=>console.log(x)); if(loi.length) console.log('LỖI TRANG:', loi.slice(0,3).join(' | '));
 const sai = o.filter(x=>x.startsWith('✗')).length + (loi.length ? 1 : 0); console.log(sai ? '✗ '+sai+' sai' : '✓ t456 đạt hết');
 await b.close(); process.exit(sai ? 1 : 0); })();
