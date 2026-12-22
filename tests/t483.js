// t483 (3.683 — anh duyệt rà soát Scan cũ ↔ Scan CCCD, mục A1 · A4): dữ liệu GIẢ.
//   ① QUET.xuLy PDF 2 trang, mỗi trang 2 thẻ trên nền trắng (🪪 CCCD) → 4 ảnh thẻ (trước chỉ trang 1) · ② 🗎 Bản photo PDF 2 trang → mỗi trang 1 tờ (to khác nhau)
//   ③ ảnh thường vẫn 1 ảnh · ④ thanh chọn Scan CCCD có 💾 Lưu PDF · ☁ Lên Drive → gọi luuTheRaMay / lenDriveThe đúng các bản đã tích
const { chromium } = require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
const path=require('path'), G=path.resolve(__dirname,'..');
const o=[]; const ok=(t,d,c)=>o.push((d?'✓ ':'✗ ')+t+(c!==undefined&&!d?' — '+c:''));
(async()=>{ const b=await chromium.launch(); const loi=[]; const p = await (await b.newContext({viewport:{width:1366, height:800}})).newPage(); p.on('pageerror', e=>loi.push(e.message));
 await p.route(/accounts\.google|apis\.google/, r=>r.abort()); await require('./tv.js')(p); await p.goto('file://'+G+'/index.html'); await p.waitForTimeout(1500);
 const r = await p.evaluate(async()=>{ await xongTV; try{dongHop()}catch(e){}
   const ngu = ms=>new Promise(k=>setTimeout(k, ms)), out = {};
   const { PDFDocument, rgb } = PDFLib;
   const taoPDF = async(soTrang, the)=>{ const d = await PDFDocument.create();
     for(let i=0;i<soTrang;i++){ const pg = d.addPage([595, 842]);
       if(the){ pg.drawRectangle({x:150, y:560, width:243, height:153, color:rgb(0.2, 0.3, 0.6)}); pg.drawRectangle({x:150, y:250, width:243, height:153, color:rgb(0.5, 0.2, 0.2)}); }
       else { pg.drawRectangle({x:0, y:0, width:595, height:842, color:rgb(0.6, 0.6, 0.6)}); pg.drawRectangle({x:60, y:480, width:470, height:300, color:rgb(0.2, 0.3, 0.6)}); pg.drawRectangle({x:60, y:60, width:470, height:300, color:rgb(0.5, 0.2, 0.2)}); } }
     return new File([await d.save()], soTrang+'trang.pdf', {type:'application/pdf'}); };
   const ds1 = await QUET.xuLy([await taoPDF(2, true)], 'cccd');
   out.the = ds1.length+'|'+ds1.every(x=>x.b && x.b.size>0);
   const ds2 = await QUET.xuLy([await taoPDF(2, false)], 'photo');
   out.photo = ds2.length+'|'+[...new Set(ds2.map(x=>x.to))].length;
   const c = document.createElement('canvas'); c.width = 860; c.height = 540; c.getContext('2d').fillRect(0, 0, 860, 540); const bl = await new Promise(k=>c.toBlob(k, 'image/jpeg'));
   const ds3 = await QUET.xuLy([new File([bl], 'a.jpg', {type:'image/jpeg'})], 'cccd'); out.anh = ds3.length;
   /* ④ thanh chọn */
   SL_DB = {luc:'', kh:{}, to:{}}; KHO.kyDung = ()=>({ky:'2026-11', to:{}, kh:{}}); window.dsTTDs = ()=>Promise.resolve([]);
   D.scan = [{id:'p1', che:'the', tag:['CCCD'], ten:'Giả Một', khoaCCCD:'072000000901', cccd:'072000000901', scc:1, gioQuet:'2026-12-01T08:00:00Z', matTruoc:true},
     {id:'p2', che:'the', tag:['CCCD'], ten:'Giả Hai', khoaCCCD:'072000000902', cccd:'072000000902', scc:1, gioQuet:'2026-12-02T08:00:00Z', matTruoc:true}];
   HS.ds = []; D.rac = []; window.henDongBoScan = ()=>{};
   const goi = []; window.luuTheRaMay = ids=>{ goi.push('luu:'+ids.join(',')+':'+HS.ds.length); }; window.lenDriveThe = ids=>{ goi.push('drive:'+ids.join(',')); };
   SCC.V.chon = {p1:1, p2:1}; SCC.HANG = []; await SCC.napSo(true); dhSL('scc'); await ngu(400);
   const tr = document.getElementById('tr7');
   out.nut = [!!tr.querySelector('.scc-chon [data-lenh="scc.luuPDF"]'), !!tr.querySelector('.scc-chon [data-lenh="scc.lenDrive"]')].join('|');
   tr.querySelector('[data-lenh="scc.luuPDF"]').click(); await ngu(30); tr.querySelector('[data-lenh="scc.lenDrive"]').click(); await ngu(30);
   out.goi = goi.map(x=>x.replace('p2,p1', 'p1,p2')).join(';');
   return out; });
 ok('① PDF 2 trang × 2 thẻ trên nền trắng → 4 ảnh thẻ', r.the==='4|true', r.the);
 ok('② Bản photo PDF 2 trang → mỗi trang 1 tờ, tách 2 thẻ / tờ', r.photo==='4|2', r.photo);
 ok('③ ảnh thường vẫn 1 ảnh', r.anh===1, r.anh);
 ok('④ thanh chọn có 💾 Lưu PDF · ☁ Lên Drive → gọi đúng các bản đã tích (HS.ds nạp sẵn)', r.nut==='true|true' && r.goi==='luu:p1,p2:2;drive:p1,p2', r.nut+' '+r.goi);
 o.forEach(x=>console.log(x)); if(loi.length) console.log('LỖI TRANG:', loi.slice(0,3).join(' | '));
 const sai = o.filter(x=>x.startsWith('✗')).length + (loi.length ? 1 : 0); console.log(sai ? '✗ '+sai+' sai' : '✓ t483 đạt hết');
 await b.close(); process.exit(sai ? 1 : 0); })();
