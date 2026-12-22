// t480 (3.680 — anh 22/12 "em hiện phần chỉnh để có thể chỉnh khi cần, có các bước có thể chọn in hay lưu" · "em đọc lại nguyên quy trình scan cũ" ·
//   "bản mới này tự nhận viền cccd tốt hơn bản cũ"): Scan CCCD quét theo luồng tab Scan cũ ① Chỉnh › ② Xem › ③ Lưu & gửi, ảnh vẫn do QUET cắt — dữ liệu GIẢ.
//   ① quét xong mở ① Chỉnh: thanh bước, mỗi người Mặt trước | Mặt sau, ảnh kết quả + ảnh gốc có khung · ② chạm 2 ảnh đổi chỗ giữa 2 người → đọc / tra lại người
//   ③ ▲▼ dời người · ⇄ đổi mặt · ✕ bỏ ảnh · ④ ② Xem dựng PDF thẻ, Tiếp mở được · ⑤ ③ có 5 việc: In / Lưu vào máy / Gửi / JPG / Lưu vào Scan CCCD
//   ⑥ 🗄 Lưu: đủ người rõ → lưu luôn vào danh sách, dọn ảnh tạm · ⑦ còn người chưa rõ → đóng hộp, giữ hàng quét để anh kiểm
const { chromium } = require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
const path=require('path'), G=path.resolve(__dirname,'..');
const o=[]; const ok=(t,d,c)=>o.push((d?'✓ ':'✗ ')+t+(c!==undefined&&!d?' — '+c:''));
(async()=>{ const b=await chromium.launch(); const loi=[]; const p = await (await b.newContext({viewport:{width:1366, height:800}})).newPage(); p.on('pageerror', e=>loi.push(e.message));
 await p.route(/accounts\.google|apis\.google/, r=>r.abort()); await require('./tv.js')(p); await p.goto('file://'+G+'/index.html'); await p.waitForTimeout(1500);
 const r = await p.evaluate(async()=>{ await xongTV; try{dongHop()}catch(e){}
   const ngu = ms=>new Promise(k=>setTimeout(k, ms)), out = {}, hq = s=>document.querySelector(s), hqa = s=>[...document.querySelectorAll(s)];
   SL_DB = {luc:'', kh:{'4800000701':{ten:'Mai Văn Một', cccd:'072000000701', to:'T01', tenThon:'Ấp Một', tenXa:'Xã Một', mon:1, ky:'2026-11'},
     '4800000702':{ten:'Mai Văn Hai', cccd:'072000000702', to:'T01', tenThon:'Ấp Một', tenXa:'Xã Một', mon:1, ky:'2026-11'}}, to:{}};
   KHO.kyDung = ()=>({ky:'2026-11', to:{T01:{ma:'T01', ten:'TỔ T01', xa:'X1', tenXa:'Xã Một', khoaDiem:'D1', dv:'01', thon:'A1', tenThon:'Ấp Một'}}, kh:{}});
   window.dsTTDs = ()=>Promise.resolve([]);
   const anh = (mau)=>new Promise(k=>{ const c = document.createElement('canvas'); c.width = 86; c.height = 54; const g = c.getContext('2d'); g.fillStyle = mau; g.fillRect(0, 0, 86, 54); c.toBlob(k, 'image/jpeg'); });
   const R = new Map(), it = async(mau, mat, so)=>{ const bl = await anh(mau); const x = {id:idMoi(), ten:mau+'.jpg', loai:'cccd', goc:bl, b:bl, q:{khung:[[4,4],[82,4],[82,50],[4,50]], xoay:0}, mat}; R.set(bl, so ? {cccd:so, nguon:'QR'} : {}); return x; };
   window.docCCCD = b=>Promise.resolve(Object.assign({}, R.get(b) || {}));
   D.scan = []; HS.ds = D.scan; D.rac = []; window.henDongBoScan = ()=>{};
   SCC.HANG = []; await SCC.napSo(true); dhSL('scc'); await ngu(300);
   const ds = [await it('red', 'truoc', '072000000701'), await it('blue', 'sau', '072000000701'), await it('green', 'truoc', '072000000702'), await it('gray', 'sau', '072000000702')];
   await SCC.nhanQuet(ds, 4); await ngu(400);
   out.b1 = [!!hq('#hop-in .buoc .dang'), (hq('#hop-in .buoc .dang') || {}).textContent, hqa('#scc-b1 .hc-cap').length, hqa('#scc-b1 .hc-o').length, hqa('#scc-b1 .hc-goc canvas').filter(c=>c.width>1).length, /Mai Văn Một/.test(hq('#scc-b1').textContent)].join('|');
   /* ② chạm mặt sau người 1 rồi mặt trước người 2 */
   hq('#scc-b1 [data-lenh="scc.bCham"][data-v="1"]').click(); await ngu(30); out.chon = !!hq('#scc-b1 .hc-chon');
   hq('#scc-b1 .hc-kq[data-v="2"]').click(); await ngu(100);
   out.doi = SCC.HANG.map(d=>[d.truoc && d.truoc.ten, d.sau && d.sau.ten, d.tra && d.tra.ma].join(',')).join(' / ');
   hq('#scc-b1 [data-lenh="scc.bCham"][data-v="1"]').click(); await ngu(20); hq('#scc-b1 .hc-kq[data-v="2"]').click(); await ngu(100);   /* đổi lại */
   /* ③ dời người, đổi mặt, bỏ */
   hq('#scc-b1 [data-lenh="scc.bNguoi"][data-v="0"][data-d="1"]').click(); await ngu(50); out.nguoi = SCC.HANG.map(d=>d.tra && d.tra.ma).join(',');
   hq('#scc-b1 [data-lenh="scc.bNguoi"][data-v="0"][data-d="1"]').click(); await ngu(50);
   hq('#scc-b1 [data-lenh="scc.bDoiMat"][data-v="0"]').click(); await ngu(50); out.mat = [SCC.HANG[0].truoc.ten, SCC.HANG[0].sau.ten].join(',');
   hq('#scc-b1 [data-lenh="scc.bDoiMat"][data-v="0"]').click(); await ngu(50);
   /* ④ ② Xem */
   hq('#hop-in [data-lenh="scc.buoc2"]').click(); await ngu(1500);
   out.b2 = [(hq('#hop-in .buoc .dang') || {}).textContent, !!(SCC.B && SCC.B.bl && SCC.B.bl.size>500), SCC.B && SCC.B.bl && SCC.B.bl.type, hq('#scc-b2-tiep') && !hq('#scc-b2-tiep').disabled].join('|');
   /* ⑤ ③ */
   const goi = []; window.inBlob = (bl, ten)=>goi.push('in:'+ten); window.taiXuongBlob = (bl, ten)=>goi.push('may:'+ten); window.chiaSePDF = (bl, ten)=>goi.push('gui:'+ten); window.showSaveFilePicker = undefined;
   hq('#scc-b2-tiep').click(); await ngu(100);
   out.b3 = [(hq('#hop-in .buoc .dang') || {}).textContent, hqa('#hop-in .sx-o').map(x=>x.getAttribute('data-v')).join(',')].join('|');
   hq('#hop-in [data-v="in"]').click(); await ngu(50); hq('#hop-in [data-v="may"]').click(); await ngu(50); hq('#hop-in [data-v="gui"]').click(); await ngu(50);
   out.goi = goi.join(';') + '|' + hqa('#hop-in .sx-o.da').length;
   /* ⑥ Lưu */
   const tam = (SCC.TAM || []).slice();
   hq('#hop-in [data-v="luu"]').click(); await ngu(1200);
   const con = await Promise.all(tam.map(id=>docAnhHS(id)));
   out.luu = [D.scan.length, D.scan.map(k=>k.maKH).sort().join(','), SCC.HANG.length, !document.getElementById('hop').classList.contains('hien'), con.filter(Boolean).length].join('|');
   /* ⑦ người chưa rõ */
   const ds2 = [await it('pink', 'truoc', '072000000799'), await it('teal', 'sau', '072000000799')];
   await SCC.nhanQuet(ds2, 2); await ngu(300); hq('#hop-in [data-lenh="scc.buoc2"]').click(); await ngu(1200); hq('#scc-b2-tiep').click(); await ngu(100);
   hq('#hop-in [data-v="luu"]').click(); await ngu(300);
   out.chuaRo = [D.scan.length, SCC.HANG.length, !document.getElementById('hop').classList.contains('hien')].join('|');
   return out; });
 ok('① quét xong mở ① Chỉnh: thanh bước, 2 người × Mặt trước | Mặt sau, ảnh gốc có khung, ghi người app nhận', r.b1==='true|1Chỉnh|2|4|4|true', r.b1);
 ok('② chạm 2 ảnh đổi chỗ giữa 2 người → đọc / tra lại người theo ảnh mới', r.chon===true && /^red\.jpg,green\.jpg,/.test(r.doi) && /blue\.jpg,gray\.jpg/.test(r.doi), r.chon+' '+r.doi);
 ok('③ ▲▼ dời cả người · ⇄ đổi mặt', r.nguoi==='4800000702,4800000701' && r.mat==='blue.jpg,red.jpg', r.nguoi+' '+r.mat);
 ok('④ ② Xem: dựng PDF thẻ, nút Tiếp mở', r.b2==='2Xem|true|application/pdf|true', r.b2);
 ok('⑤ ③ Lưu & gửi: 5 việc; In / Lưu vào máy / Gửi Zalo chạy, đánh dấu ✓', /^3Lưu & gửi\|luu,in,may,gui,jpg$/.test(r.b3) && /^in:CCCD .*\.pdf;may:CCCD .*\.pdf;gui:CCCD .*\.pdf\|3$/.test(r.goi), r.b3+' '+r.goi);
 ok('⑥ 🗄 Lưu vào Scan CCCD: đủ người rõ → lưu 2 bản đúng mã KH, hàng quét trống, đóng hộp, dọn ảnh tạm', r.luu==='2|4800000701,4800000702|0|true|0', r.luu);
 ok('⑦ còn người chưa rõ → không lưu, đóng hộp, giữ hàng quét để anh kiểm', r.chuaRo==='2|1|true', r.chuaRo);
 o.forEach(x=>console.log(x)); if(loi.length) console.log('LỖI TRANG:', loi.slice(0,3).join(' | '));
 const sai = o.filter(x=>x.startsWith('✗')).length + (loi.length ? 1 : 0); console.log(sai ? '✗ '+sai+' sai' : '✓ t480 đạt hết');
 await b.close(); process.exit(sai ? 1 : 0); })();
