// t461 (3.661 + 3.662 — anh 16/12 "tiếp tối ưu" — rà soát Scan mục 2): XLN (js/13) cắt nắn ở LUỒNG NỀN, lọc màu trên trang như cũ. Ảnh GIẢ máy vẽ.
//   ① tài liệu: luồng nền chạy thật (không rơi về cách cũ), ảnh ra TRÙNG KHỚP cách cũ (0 điểm lệch), khung / xoay / làm thẳng y hệt
//   ② thẻ (che 'the', lọc Magic / Photo của js/52): trùng khớp + mặt / độ tin hướng y hệt · ③ máy không có luồng nền vẽ ảnh → tự làm như cũ, kết quả đúng
//   ④ luồng nền lỗi → tắt cả phiên, làm lại cách cũ (không mất ảnh) · ⑤ đường quét thật (xuLyAnhScan, QTL ghi chú) đi qua XLN · ⑥ trang đỡ đứng: tổng đoạn đứng giảm
const { chromium } = require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
const path=require('path'), G=path.resolve(__dirname,'..');
const o=[]; const ok=(t,d,c)=>o.push((d?'✓ ':'✗ ')+t+(c!==undefined&&!d?' — '+c:''));
(async()=>{ const b=await chromium.launch(); const loi=[]; const p = await (await b.newContext({viewport:{width:1366, height:800}})).newPage(); p.on('pageerror', e=>loi.push(e.message));
 await p.addInitScript(()=>{ window.__lt=[]; new PerformanceObserver(l=>l.getEntries().forEach(e=>window.__lt.push(Math.round(e.duration)))).observe({type:'longtask', buffered:true}); });
 await p.route(/accounts\.google|apis\.google/, r=>r.abort()); await require('./tv.js')(p); await p.goto('file://'+G+'/index.html'); await p.waitForTimeout(1500);
 await p.evaluate(async()=>{ await xongTV; try{dongHop()}catch(e){}
   window.giay = s=>{ const c = document.createElement('canvas'); c.width = 2000; c.height = 1500; const g = c.getContext('2d'); g.fillStyle = '#3a2a20'; g.fillRect(0,0,2000,1500);
     g.save(); g.translate(1000, 750); g.rotate((5+s)*Math.PI/180); g.fillStyle = '#f1ece2'; g.fillRect(-480, -700, 960, 1360); g.fillStyle = '#222'; g.font = '26px serif';
     for(let i=0;i<26;i++) g.fillText('Dòng chữ giả '+(i+s)+' — nội dung thử', -420, -620+i*50); g.fillStyle = 'rgba(200,30,30,.7)'; g.beginPath(); g.arc(250, 500, 90, 0, 7); g.fill(); g.restore(); return c; };
   window.the = ()=>{ const c = document.createElement('canvas'); c.width = 1600; c.height = 1200; const g = c.getContext('2d'); g.fillStyle = '#5b4a3a'; g.fillRect(0,0,1600,1200);
     g.save(); g.translate(800, 600); g.rotate(4*Math.PI/180); g.fillStyle = '#bfe3df'; g.fillRect(-428, -270, 856, 540); g.fillStyle = '#c0392b'; g.beginPath(); g.arc(-300, -150, 60, 0, 7); g.fill();
     g.fillStyle = '#1b2a3a'; g.font = '28px sans-serif'; for(let i=0;i<6;i++) g.fillText('THẺ GIẢ — DÒNG '+i, -150, -150+i*60); g.restore(); return c; };
   window.px = async b=>{ const im = await createImageBitmap(b); const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; c.getContext('2d').drawImage(im,0,0); return c.getContext('2d').getImageData(0,0,c.width,c.height).data; };
   window.so = async (ve, che)=>{ const x1 = {che}, x2 = {che}; const b1 = await XLN.trang(ve(), x1, true, 0.9), b2 = await XLN.lam(ve(), x2, true, 0.9);
     const d1 = await px(b1), d2 = await px(b2); let lech = 0; if(d1.length===d2.length) for(let i=0;i<d1.length;i++) if(d1[i]!==d2[i]) lech++;
     const bo = x=>JSON.stringify(Object.keys(x).sort().map(k=>[k, x[k]])); return {cung:d1.length===d2.length, lech, x:bo(x1)===bo(x2), x1:bo(x1), x2:bo(x2), w:!!XLN.w, hong:XLN.hong}; }; });
 const r1 = await p.evaluate(()=>so(()=>giay(0), 'tailieu'));
 ok('① tài liệu: luồng nền chạy thật, ảnh ra trùng khớp cách cũ (0 điểm lệch), khung / xoay / làm thẳng / lọc y hệt', r1.w && !r1.hong && r1.cung && r1.lech===0 && r1.x, JSON.stringify(r1));
 const r2 = await p.evaluate(()=>so(the, 'the'));
 ok('② thẻ: trùng khớp cách cũ, mặt / độ tin hướng / lọc y hệt (cả lọc của gói js/52)', r2.w && !r2.hong && r2.cung && r2.lech===0 && r2.x, JSON.stringify(r2));
 const r3 = await p.evaluate(async()=>{ const OC = window.OffscreenCanvas; window.OffscreenCanvas = undefined; const co = XLN.co(); const x = {che:'tailieu'}; const bl = await XLN.lam(giay(1), x, true, 0.9);
   window.OffscreenCanvas = OC; return {co, ok:bl && bl.size>1000 && !!x.khung}; });
 ok('③ máy không có luồng nền vẽ ảnh → tự làm trên trang như cũ, vẫn ra ảnh', r3.co===false && r3.ok, JSON.stringify(r3));
 const r4 = await p.evaluate(async()=>{ const g = XLN.nguon; XLN.tat('thử'); XLN.hong = ''; XLN.w = null; XLN.nguon = ()=>'onmessage = function(e){ postMessage({id:e.data.id, loi:"hỏng giả"}); };';
   const x = {che:'tailieu'}; const bl = await XLN.lam(giay(2), x, true, 0.9); const kq = {hong:XLN.hong, ok:bl && bl.size>1000 && !!x.khung};
   XLN.nguon = g; XLN.hong = ''; return kq; });
 ok('④ luồng nền báo lỗi → tắt cả phiên, làm lại cách cũ, ảnh vẫn ra', /hỏng giả/.test(r4.hong) && r4.ok, JSON.stringify(r4));
 const r5 = await p.evaluate(async()=>{ let goi = 0; const g = XLN.lam; XLN.lam = function(){ goi++; return g.apply(this, arguments); };
   const id = 'q'+idMoi(); const bl = await new Promise(z=>giay(3).toBlob(z, 'image/jpeg', 0.9)); await luuAnhHS(id+'_goc', bl); const x = {id, kieu:'anh', che:'tailieu', xoay:0};
   await xuLyAnhScan(x, true); const sc = goi; await QTL.chuan([new File([bl], 'a.jpg', {type:'image/jpeg'})]); XLN.lam = g; return {sc, qtl:goi-sc, co:x.co>1000, w:!!XLN.w}; });
 ok('⑤ đường quét thật đi qua luồng nền: tab Scan (xuLyAnhScan) và quét ghi chú (QTL)', r5.sc===1 && r5.qtl===1 && r5.co, JSON.stringify(r5));
 const r6 = await p.evaluate(async()=>{ const anh = []; for(let s=0;s<4;s++) anh.push(await new Promise(z=>giay(s).toBlob(z, 'image/jpeg', 0.9)));
   const lam = async nen=>{ const ims = []; for(const b of anh) ims.push(await createImageBitmap(b)); await new Promise(z=>setTimeout(z, 300)); window.__lt = [];
     for(const im of ims){ const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; c.getContext('2d').drawImage(im, 0, 0); const x = {che:'tailieu'}; await (nen ? XLN.lam(c, x, true, 0.9) : XLN.trang(c, x, true, 0.9)); }
     await new Promise(z=>setTimeout(z, 300)); return {tong:window.__lt.reduce((a, v)=>a+v, 0), max:Math.max(0, ...window.__lt)}; };
   const cu = await lam(false), nen = await lam(true); return {cu, nen}; });
 ok('⑥ 4 trang: tổng thời gian trang đứng giảm ≥ 30% so với làm trên trang', r6.nen.tong <= r6.cu.tong*0.7, JSON.stringify(r6)); console.log('   đo:', JSON.stringify(r6));
 /* 3.662: bước lọc màu cũng ở luồng nền — mọi kiểu lọc (js/13 + js/35 Văn bản rõ + js/52 Photo rõ / Xám / Giấy trắng / Đen trắng / Magic) trùng khớp cách cũ */
 const r7 = await p.evaluate(async()=>{ const kq = {}; for(const [loc, che, ve] of [['vanban', 'tailieu', ()=>giay(4)], ['giay', 'tailieu', ()=>giay(4)], ['xam', 'tailieu', ()=>giay(4)], ['dentrang', 'tailieu', ()=>giay(4)],
     ['goc', 'tailieu', ()=>giay(4)], ['magic', 'the', the], ['photo', 'the', the]]){
     const x1 = {che, loc}, x2 = {che, loc}; const d1 = await px(await XLN.trang(ve(), x1, true, 0.9)), d2 = await px(await XLN.lam(ve(), x2, true, 0.9)); let lech = 0;
     if(d1.length!==d2.length) lech = -1; else for(let i=0;i<d1.length;i++) if(d1[i]!==d2[i]) lech++; kq[loc] = lech; }
   return {kq, hong:XLN.hong, w:!!XLN.w}; });
 ok('⑦ 3.662: bước lọc màu ở luồng nền — 7 kiểu lọc (Văn bản rõ, Giấy trắng, Xám, Đen trắng, Gốc, Magic, Photo rõ) trùng khớp cách cũ, không rơi về cách cũ', !r7.hong && r7.w && Object.values(r7.kq).every(v=>v===0), JSON.stringify(r7));
 o.forEach(x=>console.log(x)); if(loi.length) console.log('LỖI TRANG:', loi.slice(0,3).join(' | '));
 const sai = o.filter(x=>x.startsWith('✗')).length + (loi.length ? 1 : 0); console.log(sai ? '✗ '+sai+' sai' : '✓ t461 đạt hết');
 await b.close(); process.exit(sai ? 1 : 0); })();
