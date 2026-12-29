// t468 (3.669 — anh 21/12 "Giấy lĩnh không hiện tên PGD Gò Dầu" → "để chức năng ghi sẵn, và có thể để chấm" · "chỗ khai báo riêng mặc định ghi, cho chọn chấm chấm khi cần"):
//   ① máy cũ (glPGD trống) mở app → tự ghi sẵn tên PGD theo Bảng kê (Gò Dầu), Giấy lĩnh in "PHÒNG GIAO DỊCH GÒ DẦU" · ② ⚙ dòng dưới tên chi nhánh: Ghi sẵn (mặc định) / Để chấm
//   ③ Để chấm → dòng chấm ghi tay, không in tên · ④ quay lại Ghi sẵn → in tên · ⑤ đã tự ghi 1 lần: anh xóa trống ô tên → không tự điền lại · ⑥ phiếu trắng vẫn chấm
const { chromium } = require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
const path=require('path'), G=path.resolve(__dirname,'..');
const o=[]; const ok=(t,d,c)=>o.push((d?'✓ ':'✗ ')+t+(c!==undefined&&!d?' — '+c:''));
(async()=>{ const b=await chromium.launch(); const loi=[]; const p = await (await b.newContext({viewport:{width:1366, height:800}})).newPage(); p.on('pageerror', e=>loi.push(e.message));
 await p.route(/accounts\.google|apis\.google/, r=>r.abort()); await require('./tv.js')(p); await p.goto('file://'+G+'/index.html'); await p.waitForTimeout(1500);
 const r = await p.evaluate(async()=>{ await xongTV; try{dongHop()}catch(e){}
   const c0 = gdxC(); delete c0.gl669; c0.glPGD = ''; delete c0.glPGDCach; c0.bkPGD = 'Gò Dầu'; const c = gdxC();
   const ten = cc=>{ const h = gdxGLTrang({}, cc); const d = new DOMParser().parseFromString(h, 'text/html'); const v = d.querySelector('.gl-pgdv'); return v ? v.textContent : (d.querySelector('.gl-pgd') ? 'CHAM' : ''); };
   const out = {r1:{glPGD:c.glPGD, cach:c.glPGDCach, ten:ten(c)}};
   c.form = 'gl'; D.cauHinh.slTab = 'gdx'; doiNgan(7); await new Promise(z=>setTimeout(z, 300)); const h = gdxMucHTML('gl', 'gldau', true);
   out.r2 = {san:/bat[^>]*>Ghi sẵn/.test(h) || /class="gdx-c bat"[^>]*>Ghi sẵn/.test(h), cham:/Để chấm/.test(h), o:/glPGD/.test(h)};
   gdxDat('glPGDCach', 'cham', 1); out.r3 = {ten:ten(gdxC()), o:/glPGD'/.test(gdxMucHTML('gl', 'gldau', true))};
   gdxDat('glPGDCach', 'san', 1); out.r4 = {ten:ten(gdxC())};
   gdxC().glPGD = ''; const c2 = gdxC(); out.r5 = {glPGD:c2.glPGD, ten:ten(c2)};
   gdxC().glPGD = 'Gò Dầu'; out.r6 = {trang:(()=>{ const d = new DOMParser().parseFromString(gdxGLTrang({}, gdxC(), true), 'text/html'); return !d.querySelector('.gl-pgdv') && !!d.querySelector('.gl-pgd'); })()};
   return out; });
 ok('① máy cũ ô tên PGD trống → tự ghi sẵn "Gò Dầu" (theo Bảng kê), Giấy lĩnh in PHÒNG GIAO DỊCH GÒ DẦU', r.r1.glPGD==='Gò Dầu' && r.r1.cach==='san' && r.r1.ten==='PHÒNG GIAO DỊCH GÒ DẦU', JSON.stringify(r.r1));
 ok('② ⚙ dòng dưới tên chi nhánh: nút Ghi sẵn (đang chọn) / Để chấm + ô tên', r.r2.san && r.r2.cham && r.r2.o, JSON.stringify(r.r2));
 ok('③ Để chấm → dòng chấm ghi tay, không in tên; ẩn ô tên', r.r3.ten==='CHAM' && !r.r3.o, JSON.stringify(r.r3));
 ok('④ quay lại Ghi sẵn → in tên PGD', r.r4.ten==='PHÒNG GIAO DỊCH GÒ DẦU', JSON.stringify(r.r4));
 ok('⑤ đã tự ghi 1 lần: xóa trống ô tên → không tự điền lại (in chấm)', r.r5.glPGD==='' && r.r5.ten==='CHAM', JSON.stringify(r.r5));
 ok('⑥ phiếu trắng (đúng form) vẫn để chấm', r.r6.trang);
 o.forEach(x=>console.log(x)); if(loi.length) console.log('LỖI TRANG:', loi.slice(0,3).join(' | '));
 const sai = o.filter(x=>x.startsWith('✗')).length + (loi.length ? 1 : 0); console.log(sai ? '✗ '+sai+' sai' : '✓ t468 đạt hết');
 await b.close(); process.exit(sai ? 1 : 0); })();
