// t486 (3.686 — anh 22/12 "Gỡ theo danh sách", bước 1): tab Scan cũ không quét CCCD nữa (CCCD ở 🪪 Scan CCCD) — dữ liệu GIẢ.
//   ① hộp Quét gì? tab Scan: không còn 🪪 CCCD / 🗎 Bản photo, có nút "CCCD · Bản photo › quét ở tab Scan CCCD" → mở Scan CCCD + hộp quét
//   ② máy từng nhớ loại CCCD / chế độ Thẻ → mặc định Tài liệu · ③ dán ảnh ở tab Scan → chuyển sang Scan CCCD (nhanFile)
//   (🔎 Rà CCCD cũ js/42 giữ lại — chờ anh quyết phần Rà Drive)
const { chromium } = require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
const path=require('path'), G=path.resolve(__dirname,'..');
const o=[]; const ok=(t,d,c)=>o.push((d?'✓ ':'✗ ')+t+(c!==undefined&&!d?' — '+c:''));
(async()=>{ const b=await chromium.launch(); const loi=[]; const p = await (await b.newContext({viewport:{width:1366, height:800}})).newPage(); p.on('pageerror', e=>loi.push(e.message));
 await p.route(/accounts\.google|apis\.google/, r=>r.abort()); await require('./tv.js')(p); await p.goto('file://'+G+'/index.html'); await p.waitForTimeout(1500);
 const r = await p.evaluate(async()=>{ await xongTV; try{dongHop()}catch(e){}
   const ngu = ms=>new Promise(k=>setTimeout(k, ms)), out = {}, H = ()=>document.getElementById('hop-in');
   SL_DB = {luc:'', kh:{}, to:{}}; KHO.kyDung = ()=>({ky:'2026-11', to:{}, kh:{}}); window.dsTTDs = ()=>Promise.resolve([]);
   D.scan = [];
   HS.ds = D.scan; D.rac = []; window.henDongBoScan = ()=>{};
   /* ① */
   D.cauHinh.scanLoai = 'cccd'; D.cauHinh.scanChe = 'the'; napCheScan();
   out.che = SC.che+'|'+scLoaiNho();
   HS.mo = true; batDauScan(); await ngu(50);
   out.loai = [...H().querySelectorAll('.sc-loai [data-lenh="f35.batDauScan"]')].map(x=>x.getAttribute('data-a1')).join(',')+'|'+!!H().querySelector('[data-lenh="f35.sangSCC"]');
   let goi = []; const quet0 = SCC.quet; SCC.quet = ()=>goi.push('quet');
   H().querySelector('[data-lenh="f35.sangSCC"]').click(); await ngu(300);
   out.sang = goi.join()+'|'+D.cauHinh.slTab+'|'+!document.getElementById('hop').classList.contains('hien');
   SCC.quet = quet0;
   /* ③ dán ảnh ở tab Scan */
   goi = []; const nf = SCC.nhanFile; SCC.nhanFile = fs=>goi.push('nhan:'+fs.length);
   doiNgan(4); await ngu(200);
   const c = document.createElement('canvas'); c.width = 50; c.height = 30; const bl = await new Promise(k=>c.toBlob(k, 'image/jpeg'));
   await danFile([new File([bl], 'a.jpg', {type:'image/jpeg'})]); await ngu(100);
   out.dan = goi.join(); SCC.nhanFile = nf;
   return out; });
 ok('② máy nhớ loại CCCD / chế độ Thẻ → Tài liệu', r.che==='tailieu|tailieu', r.che);
 ok('① Quét gì? tab Scan: không còn CCCD / Bản photo, có nút sang Scan CCCD', !/cccd|photo/.test(r.loai.split('|')[0]) && /\|true$/.test(r.loai), r.loai);
 ok('① bấm nút → mở tab Scan CCCD + hộp quét', r.sang==='quet|scc|true', r.sang);
 ok('③ dán ảnh ở tab Scan → Scan CCCD nhận file', r.dan==='nhan:1', r.dan);
 o.forEach(x=>console.log(x)); if(loi.length) console.log('LỖI TRANG:', loi.slice(0,3).join(' | '));
 const sai = o.filter(x=>x.startsWith('✗')).length + (loi.length ? 1 : 0); console.log(sai ? '✗ '+sai+' sai' : '✓ t486 đạt hết');
 await b.close(); process.exit(sai ? 1 : 0); })();
