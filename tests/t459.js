// t459 (3.659 — anh 14/12 "em làm ảnh nhỏ lại chỉ có ký hiệu để biết, nhấp vào mới mở ra, cho gọn"): ảnh kèm ghi chú = 1 chip nhỏ, không vẽ ảnh nhỏ trong danh sách.
//   ① kiểu Dòng: chip 🖼 <số ảnh> cùng hàng chữ, file khác (📎 PDF) vẫn chip tên file dưới dòng · ② ảnh tài liệu đã cắt → 📄 · ③ Note màu: chip trong mẩu
//   ④ bấm chip → khung xem ảnh đầu, ‹ › lật · ⑤ 🗑 Gỡ ảnh trong khung xem → thùng rác + Hoàn tác, chip còn đúng số ảnh. Dữ liệu GIẢ.
const { chromium } = require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
const path=require('path'), G=path.resolve(__dirname,'..');
const o=[]; const ok=(t,d,c)=>o.push((d?'✓ ':'✗ ')+t+(c!==undefined&&!d?' — '+c:''));
(async()=>{ const b=await chromium.launch(); const loi=[]; const p = await (await b.newContext({viewport:{width:1366, height:800}})).newPage(); p.on('pageerror', e=>loi.push(e.message));
 await p.route(/accounts\.google|apis\.google/, r=>r.abort()); await require('./tv.js')(p); await p.goto('file://'+G+'/index.html'); await p.waitForTimeout(1500);
 const r = await p.evaluate(async()=>{ await xongTV; try{dongHop()}catch(e){} doiNgan(0); ntDatChe('don'); const iso = LICH.chon; dongThem(iso, 'dòng có ảnh giả');
   const m = dsDong(iso).find(x=>x.nd==='dòng có ảnh giả'); const anh = n=>new Promise(z=>{ const c = document.createElement('canvas'); c.width = 40; c.height = 30; c.getContext('2d').fillRect(0,0,n,n); c.toBlob(b=>z(b), 'image/jpeg'); });
   for(const [id, ten] of [['fa1', 'anh1.jpg'], ['fa2', 'anh2.jpg']]) await luuFile(id, await anh(10));
   m.dinh = [{k:'rieng', id:'fa1', ten:'anh1.jpg', co:100, loai:'image/jpeg', anh:true}, {k:'rieng', id:'fp', ten:'giay.pdf', co:5, loai:'application/pdf'}, {k:'rieng', id:'fa2', ten:'anh2.jpg', co:100, loai:'image/jpeg', anh:true}];
   veNhatKy(); await new Promise(z=>setTimeout(z, 100));
   const hang = [...document.querySelectorAll('.dong-o')].find(x=>x.querySelector('textarea').value==='dòng có ảnh giả'), chip = hang && hang.querySelector('.nk-chip-anh');
   const duoi = hang && hang.nextElementSibling, out = {};
   out.r1 = {chip:chip && chip.textContent, coTep:!!(duoi && duoi.classList.contains('nk-dinh') && /giay\.pdf/.test(duoi.textContent)), chipDuoi:!!(duoi && duoi.querySelector('.nk-chip-anh')), img:document.querySelectorAll('img[data-nk]').length};
   m.dinh[0].quet = {loc:'giay'}; veNhatKy(); await new Promise(z=>setTimeout(z, 50));
   out.r2 = ([...document.querySelectorAll('.dong-o')].find(x=>x.querySelector('textarea').value==='dòng có ảnh giả').querySelector('.nk-chip-anh') || {}).textContent;
   ntDatChe('note'); const t = new Date().toISOString(); ntData().note.push({id:'nN', ngay:iso, nd:'mẩu ảnh', mau:'vang', taoLuc:t, suaLuc:t, dinh:[{k:'rieng', id:'fa1', ten:'anh1.jpg', co:100, loai:'image/jpeg', anh:true}]}); veNhatKy();
   await new Promise(z=>setTimeout(z, 50)); out.r3 = (document.querySelector('[data-keo="nN"] .nk-chip-anh') || {}).textContent; ntDatChe('don'); veNhatKy(); await new Promise(z=>setTimeout(z, 50));
   [...document.querySelectorAll('.dong-o')].find(x=>x.querySelector('textarea').value==='dòng có ảnh giả').querySelector('.nk-chip-anh').click(); await new Promise(z=>setTimeout(z, 200));
   const ten1 = document.getElementById('nk-lb-ten').textContent; document.querySelector('[data-lenh="f04b2.nkLat"][data-a1="1"]').click(); await new Promise(z=>setTimeout(z, 100));
   out.r4 = {mo:!!document.getElementById('nk-lb-anh'), ten1, ten2:document.getElementById('nk-lb-ten').textContent};
   const rac0 = (D.rac||[]).length; document.querySelector('[data-lenh="f04b2.nkGoXem"]').click(); await new Promise(z=>setTimeout(z, 150));
   const chip5 = ([...document.querySelectorAll('.dong-o')].find(x=>x.querySelector('textarea').value==='dòng có ảnh giả').querySelector('.nk-chip-anh') || {}).textContent;
   out.r5 = {rac:(D.rac||[]).length-rac0, con:m.dinh.map(f=>f.id).join(','), chip5, dong:!document.getElementById('hop').classList.contains('hien')};
   return out; });
 ok('① kiểu Dòng: ảnh kèm = 1 chip "🖼 2" cùng hàng chữ, PDF vẫn chip tên file dưới dòng, không còn ảnh nhỏ trong danh sách', r.r1.chip==='🖼 2' && r.r1.coTep && !r.r1.chipDuoi && r.r1.img===0, JSON.stringify(r.r1));
 ok('② có ảnh tài liệu đã cắt → chip 📄', r.r2==='📄 2', r.r2);
 ok('③ Note màu: chip ảnh trong mẩu (1 ảnh → chỉ ký hiệu)', r.r3==='🖼', r.r3);
 ok('④ bấm chip → khung xem ảnh đầu, ‹ › lật sang ảnh sau', r.r4.mo && /1\/2 · anh1\.jpg/.test(r.r4.ten1) && /2\/2 · anh2\.jpg/.test(r.r4.ten2), JSON.stringify(r.r4));
 ok('⑤ 🗑 Gỡ ảnh trong khung xem → đúng ảnh đang xem vào thùng rác, đóng khung, chip còn 1 ảnh', r.r5.rac===1 && r.r5.con==='fa1,fp' && r.r5.chip5==='📄' && r.r5.dong, JSON.stringify(r.r5));
 o.forEach(x=>console.log(x)); if(loi.length) console.log('LỖI TRANG:', loi.slice(0,3).join(' | '));
 const sai = o.filter(x=>x.startsWith('✗')).length + (loi.length ? 1 : 0); console.log(sai ? '✗ '+sai+' sai' : '✓ t459 đạt hết');
 await b.close(); process.exit(sai ? 1 : 0); })();
