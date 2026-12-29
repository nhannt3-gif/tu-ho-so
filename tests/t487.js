// t487 (3.687 — anh 22/12 "Gỡ Rà cũ luôn"): gỡ 🔎 Rà CCCD cũ (js/42) — dữ liệu GIẢ.
//   ① không nạp js/42, moRaSoat hết; rsSo / sxHanCCCD (dùng chung) còn · ② 🗂 Quản lý hồ sơ scan / thanh Sắp xếp không còn nút 🔎 Rà
//   ③ ⋯ Scan CCCD có 🧹 Dọn ảnh tải về (chuyển từ Rà cũ) khi có ảnh tải về
const { chromium } = require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
const path=require('path'), G=path.resolve(__dirname,'..');
const o=[]; const ok=(t,d,c)=>o.push((d?'✓ ':'✗ ')+t+(c!==undefined&&!d?' — '+c:''));
(async()=>{ const b=await chromium.launch(); const loi=[]; const p = await (await b.newContext({viewport:{width:1366, height:800}})).newPage(); p.on('pageerror', e=>loi.push(e.message));
 await p.route(/accounts\.google|apis\.google/, r=>r.abort()); await require('./tv.js')(p); await p.goto('file://'+G+'/index.html'); await p.waitForTimeout(1500);
 const r = await p.evaluate(async()=>{ await xongTV; try{dongHop()}catch(e){}
   const ngu = ms=>new Promise(k=>setTimeout(k, ms)), out = {}, H = ()=>document.getElementById('hop-in');
   D.scan = [{id:'a1', che:'the', tag:['CCCD'], ten:'Giả Một', khoaCCCD:'072000000931', scc:1, gioQuet:'2026-12-01T08:00:00Z', anhTai:1, anhDrive:{truoc:{id:'x'}}},
             {id:'c1', che:'tailieu', tag:['Tài liệu'], ten:'cho', taoLuc:'2026-12-01T08:00:00Z'}];
   HS.ds = D.scan; window.henDongBoScan = ()=>{};
   out.rs = [typeof moRaSoat, typeof rsSo, typeof sxHanCCCD, !!document.querySelector('script[src*="42-scan-ra-soat"]')].join('|');
   try{ moKiemScan(); await ngu(200); out.the = !!(H() && H().querySelector('[data-lenh="rs.mo"]')) || /Rà CCCD đã lưu/.test(H().textContent); }catch(e){ out.the = 'loi:'+e.message; }
   try{ dongHop(); }catch(e){}
   out.menu = /Dọn ảnh tải về \(1\)/.test(SCC.menuRa());
   let goi = 0; const g = sxDonAnhTai; sxDonAnhTai = ()=>goi++;
   const el = document.createElement('button'); el.setAttribute('data-lenh', 'scc.donAnh'); document.body.appendChild(el); el.click(); await ngu(50); el.remove(); sxDonAnhTai = g;
   out.goi = goi;
   return out; });
 ok('① không nạp js/42, moRaSoat hết; rsSo / sxHanCCCD còn', r.rs==='undefined|function|function|false', r.rs);
 ok('② Quản lý hồ sơ scan không còn 🔎 Rà CCCD đã lưu', r.the===false, r.the);
 ok('③ ⋯ Scan CCCD có 🧹 Dọn ảnh tải về, bấm thì dọn', r.menu===true && r.goi===1, JSON.stringify(r));
 o.forEach(x=>console.log(x)); if(loi.length) console.log('LỖI TRANG:', loi.slice(0,3).join(' | '));
 const sai = o.filter(x=>x.startsWith('✗')).length + (loi.length ? 1 : 0); console.log(sai ? '✗ '+sai+' sai' : '✓ t487 đạt hết');
 await b.close(); process.exit(sai ? 1 : 0); })();
