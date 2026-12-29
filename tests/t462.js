// t462 (3.663 — anh 16/12 "Làm Scan JPG Zalo" — rà soát Scan mục 4): hộp "làm gì với bản này?" của Scan thêm 🖼 Gửi ảnh JPG + 📋 Chép ảnh (máy tính). Ảnh GIẢ máy vẽ.
//   ① tài liệu 3 trang: nút mới có, nút cũ (In · Lưu vào tủ · Lưu vào máy · Gửi Zalo) giữ nguyên · ② JPG mỗi trang 1 ảnh, tên <Tên file>_1..3.jpg, đúng ảnh hàng chờ (không xử lý lại)
//   ③ máy tính: tải về từng ảnh, nút có ✓ · ④ điện thoại: bảng chia sẻ nhận đủ 3 ảnh 1 lần · ⑤ CCCD 2 người: mỗi người 1 ảnh (mặt trước trên, sau dưới)
//   ⑥ 📋 Chép ảnh → chép 1 ảnh ghép, nút có ✓ · ⑦ không thêm onclick viết thẳng
const { chromium } = require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
const path=require('path'), G=path.resolve(__dirname,'..');
const o=[]; const ok=(t,d,c)=>o.push((d?'✓ ':'✗ ')+t+(c!==undefined&&!d?' — '+c:''));
(async()=>{ const b=await chromium.launch(); const loi=[]; const ctx = await b.newContext({viewport:{width:1366, height:800}, permissions:['clipboard-read', 'clipboard-write']}); const p = await ctx.newPage(); p.on('pageerror', e=>loi.push(e.message));
 await p.route(/accounts\.google|apis\.google/, r=>r.abort()); await require('./tv.js')(p); await p.goto('file://'+G+'/index.html'); await p.waitForTimeout(1500);
 await p.evaluate(async()=>{ await xongTV; try{dongHop()}catch(e){}
   window.anhGia = async (id, W, H, mau)=>{ const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'); g.fillStyle = mau; g.fillRect(0, 0, W, H); g.fillStyle = '#000'; g.font = '30px serif'; g.fillText('TRANG GIẢ '+id, 40, 60);
     await luuAnhHS(id, await new Promise(r=>c.toBlob(r, 'image/jpeg', 0.9))); };
   window.moHop5 = async (che, ds)=>{ doiNgan(4); await new Promise(z=>setTimeout(z, 200)); D.scan = []; HS.ds = D.scan; SC.che = che; SX = null; HANG = ds; ghiHang();
     XH = {bl:new Blob(['%PDF-1.4 giả'], {type:'application/pdf'})}; tiepHang(); await new Promise(z=>setTimeout(z, 250)); }; });
 const r1 = await p.evaluate(async()=>{ for(const [id, m] of [['tA', '#fff'], ['tB', '#eee'], ['tC', '#ddd']]) await anhGia(id, 620, 877, m);
   await moHop5('tailieu', ['tA', 'tB', 'tC'].map(id=>({id, kieu:'anh', ten:id+'.jpg', che:'tailieu', xoay:0})));
   const h = document.getElementById('hop-in'), t = h.textContent;
   return {cu:/In/.test(t) && /Lưu vào tủ/.test(t) && /Lưu vào máy/.test(t) && /Gửi Zalo/.test(t), jpg:!!h.querySelector('[data-lenh="f35.scanGuiJPG"]'), chep:!!h.querySelector('[data-lenh="f35.scanChepAnh"]'), mo:/mỗi trang 1 ảnh/.test(t)}; });
 ok('① tài liệu: có 🖼 Gửi ảnh JPG (mỗi trang 1 ảnh) + 📋 Chép ảnh; nút cũ In · Lưu vào tủ · Lưu vào máy · Gửi Zalo giữ nguyên', r1.cu && r1.jpg && r1.chep && r1.mo, JSON.stringify(r1));
 const r2 = await p.evaluate(async()=>{ const ds = await scanDsJPG(); const goc = await docAnhHS('tB'); const t = SX.ten;
   return {n:ds.length, ten:ds.map(f=>f.name), loai:ds.map(f=>f.type).join(), giong:ds[1].size===goc.size, t}; });
 ok('② JPG: mỗi trang 1 ảnh, tên <Tên file>_1..3.jpg, đúng ảnh đã cắt lọc trong hàng chờ', r2.n===3 && r2.ten.every((x, i)=>x.endsWith('_'+(i+1)+'.jpg')) && r2.loai==='image/jpeg,image/jpeg,image/jpeg' && r2.giong, JSON.stringify(r2));
 const r3 = await p.evaluate(async()=>{ const tai = []; const g = window.taiXuongBlob; window.taiXuongBlob = (bl, ten)=>tai.push(ten); scanGuiJPG(); await new Promise(z=>setTimeout(z, 1600)); window.taiXuongBlob = g;
   const nut = document.querySelector('[data-lenh="f35.scanGuiJPG"]'); return {tai, da:!!(nut && nut.classList.contains('da') && /✓/.test(nut.textContent)), sx:!!SX.da.jpg}; });
 ok('③ máy tính: 🖼 Gửi ảnh JPG → tải về đủ 3 ảnh, nút có ✓', r3.tai.length===3 && r3.da && r3.sx, JSON.stringify(r3));
 const r4 = await p.evaluate(async()=>{ let chia = null; const g1 = window.laMayBan, g2 = navigator.share, g3 = navigator.canShare; window.laMayBan = ()=>false;
   navigator.canShare = ()=>true; navigator.share = d=>{ chia = d.files.map(f=>f.name); return Promise.resolve(); };
   scanGuiJPG(); await new Promise(z=>setTimeout(z, 600)); window.laMayBan = g1; navigator.share = g2; navigator.canShare = g3; return {chia}; });
 ok('④ điện thoại: bảng chia sẻ nhận đủ 3 ảnh trong 1 lần (chọn Zalo)', r4.chia && r4.chia.length===3, JSON.stringify(r4));
 const r5 = await p.evaluate(async()=>{ dongHop(); for(const [id, m] of [['c1t', '#bfe3df'], ['c1s', '#cde'], ['c2t', '#bfe3df'], ['c2s', '#cde']]) await anhGia(id, 1012, 638, m);
   await moHop5('the', [['c1t', 'truoc'], ['c1s', 'sau'], ['c2t', 'truoc'], ['c2s', 'sau']].map(([id, mat])=>({id, kieu:'anh', ten:id+'.jpg', che:'the', xoay:0, mat})));
   const t = document.getElementById('hop-in').textContent; const ds = await scanDsJPG(); const im = await createImageBitmap(ds[0]);
   return {mo:/mỗi người 1 ảnh/.test(t), n:ds.length, w:im.width, h:im.height}; });
 ok('⑤ CCCD 2 người: mỗi người 1 ảnh JPG (mặt trước trên, mặt sau dưới)', r5.mo && r5.n===2 && r5.h > r5.w, JSON.stringify(r5));
 const r6 = await p.evaluate(async()=>{ let goi = null; const g = QTL.chep; QTL.chep = pb=>{ goi = pb; return Promise.resolve(pb).then(()=>{}); };
   document.querySelector('[data-lenh="f35.scanChepAnh"]').click(); await new Promise(z=>setTimeout(z, 600)); QTL.chep = g; const b = goi && await goi;
   const nut = document.querySelector('[data-lenh="f35.scanChepAnh"]'); return {anh:!!b && b.size>1000, da:!!(nut && nut.classList.contains('da'))}; });
 ok('⑥ 📋 Chép ảnh → chép 1 ảnh ghép (dán Zalo PC), nút có ✓', r6.anh && r6.da, JSON.stringify(r6));
 const r7 = await p.evaluate(()=>[...document.querySelectorAll('#hop-in [data-sx]')].every(x=>!x.hasAttribute('onclick')));
 ok('⑦ nút mới qua lệnh chung (không onclick viết thẳng)', r7);
 o.forEach(x=>console.log(x)); if(loi.length) console.log('LỖI TRANG:', loi.slice(0,3).join(' | '));
 const sai = o.filter(x=>x.startsWith('✗')).length + (loi.length ? 1 : 0); console.log(sai ? '✗ '+sai+' sai' : '✓ t462 đạt hết');
 await b.close(); process.exit(sai ? 1 : 0); })();
