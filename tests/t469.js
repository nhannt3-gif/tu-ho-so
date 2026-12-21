// t469 (3.670 — anh 21/12 "dòng tại ngân hàng cũng điền tên PGD Gò Dầu 'Chính sách xã hội Gò Dầu'"): Giấy lĩnh dòng "Tại Ngân hàng" — Ghi sẵn (mặc định) / Để chấm.
//   ① máy cũ ô trống → tự ghi 1 lần "Chính sách xã hội Gò Dầu" (theo tên PGD) · ② ⚙ Ghi sẵn / Để chấm + ô tên · ③ Để chấm → dòng chấm · ④ Ghi sẵn → in tên
//   ⑤ đã tự ghi 1 lần: xóa trống → không tự điền lại · ⑥ phiếu trắng vẫn chấm
const { chromium } = require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
const path=require('path'), G=path.resolve(__dirname,'..');
const o=[]; const ok=(t,d,c)=>o.push((d?'✓ ':'✗ ')+t+(c!==undefined&&!d?' — '+c:''));
(async()=>{ const b=await chromium.launch(); const loi=[]; const p = await (await b.newContext({viewport:{width:1366, height:800}})).newPage(); p.on('pageerror', e=>loi.push(e.message));
 await p.route(/accounts\.google|apis\.google/, r=>r.abort()); await require('./tv.js')(p); await p.goto('file://'+G+'/index.html'); await p.waitForTimeout(1500);
 const r = await p.evaluate(async()=>{ await xongTV; try{dongHop()}catch(e){}
   const c0 = gdxC(); delete c0.gl670; c0.glTaiNH = ''; delete c0.glTaiNHCach; c0.glPGD = 'Gò Dầu'; const c = gdxC();
   const tai = cc=>{ const d = new DOMParser().parseFromString(gdxGLTrang({}, cc), 'text/html'); const r = [...d.querySelectorAll('.gl-r')].find(x=>/Tại Ngân hàng/.test(x.textContent)); const v = r && r.querySelector('.gl-v'); return v ? v.textContent : (r && r.querySelector('.gl-c') ? 'CHAM' : '?'); };
   const out = {r1:{v:c.glTaiNH, cach:c.glTaiNHCach, in:tai(c)}};
   const h = gdxMucHTML('gl', 'gltai', true); out.r2 = {san:/gdx-c bat[^>]*>Ghi sẵn/.test(h), cham:/Để chấm/.test(h), o:/glTaiNH(?!Cach)/.test(h)};
   gdxDat('glTaiNHCach', 'cham', 1); out.r3 = {in:tai(gdxC()), o:/glTaiNH(?!Cach)/.test(gdxMucHTML('gl', 'gltai', true))};
   gdxDat('glTaiNHCach', 'san', 1); out.r4 = {in:tai(gdxC())};
   gdxC().glTaiNH = ''; out.r5 = {v:gdxC().glTaiNH, in:tai(gdxC())}; gdxC().glTaiNH = 'Chính sách xã hội Gò Dầu';
   const d = new DOMParser().parseFromString(gdxGLTrang({}, gdxC(), true), 'text/html'); const rr = [...d.querySelectorAll('.gl-r')].find(x=>/Tại Ngân hàng/.test(x.textContent)); out.r6 = !!(rr && !rr.querySelector('.gl-v'));
   return out; });
 ok('① máy cũ ô trống → tự ghi "Chính sách xã hội Gò Dầu", giấy lĩnh in đúng', r.r1.v==='Chính sách xã hội Gò Dầu' && r.r1.cach==='san' && r.r1.in==='Chính sách xã hội Gò Dầu', JSON.stringify(r.r1));
 ok('② ⚙ Tại Ngân hàng: Ghi sẵn (đang chọn) / Để chấm + ô tên', r.r2.san && r.r2.cham && r.r2.o, JSON.stringify(r.r2));
 ok('③ Để chấm → dòng chấm ghi tay, ẩn ô tên', r.r3.in==='CHAM' && !r.r3.o, JSON.stringify(r.r3));
 ok('④ Ghi sẵn → in tên', r.r4.in==='Chính sách xã hội Gò Dầu', JSON.stringify(r.r4));
 ok('⑤ xóa trống ô → không tự điền lại (in chấm)', r.r5.v==='' && r.r5.in==='CHAM', JSON.stringify(r.r5));
 ok('⑥ phiếu trắng vẫn chấm', r.r6);
 o.forEach(x=>console.log(x)); if(loi.length) console.log('LỖI TRANG:', loi.slice(0,3).join(' | '));
 const sai = o.filter(x=>x.startsWith('✗')).length + (loi.length ? 1 : 0); console.log(sai ? '✗ '+sai+' sai' : '✓ t469 đạt hết');
 await b.close(); process.exit(sai ? 1 : 0); })();
