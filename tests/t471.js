// t471 (3.672 — anh 21/12 "em chỉ cần đọc chỉ mục lại thư mục chứa"): ☁ Nối lại bản ♻ khôi phục từ thư mục "Scan chờ sắp xếp" trên Drive (Drive giả, dữ liệu giả).
//   ① đọc tên file: "cccd-<số> - Mặt trước (1).jpg" / "cccd-<số> (2).pdf" / "<số> - Mặt sau.jpg" · ② kế hoạch: 1 bộ + 1 bản cùng số → nối; nhiều bộ cùng số → giữ;
//   không có file → giữ; không đọc ra số → giữ; file đã thuộc bản khác → bỏ qua; bản Tài liệu không ghép · ③ hộp xem trước + Nối: tên theo Drive, driveId, anhDrive, bỏ ♻, không tự đẩy lại
//   ④ chỉ ĐỌC Drive (không PATCH / POST / DELETE) · ⑤ nút ☁ trên thanh Chờ sắp xếp
const { chromium } = require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
const path=require('path'), G=path.resolve(__dirname,'..');
const o=[]; const ok=(t,d,c)=>o.push((d?'✓ ':'✗ ')+t+(c!==undefined&&!d?' — '+c:''));
(async()=>{ const b=await chromium.launch(); const loi=[]; const p = await (await b.newContext({viewport:{width:1366, height:800}})).newPage(); p.on('pageerror', e=>loi.push(e.message));
 await p.route(/accounts\.google|apis\.google/, r=>r.abort()); await require('./tv.js')(p); await p.goto('file://'+G+'/index.html'); await p.waitForTimeout(1500);
 const r = await p.evaluate(async()=>{ await xongTV; try{dongHop()}catch(e){}
   const ngu = ms=>new Promise(k=>setTimeout(k, ms)), out = {};
   const b1 = SKP.boc('cccd-072000000002 - Mặt trước (1).jpg'), b2 = SKP.boc('cccd-072000000002 (2).pdf'), b3 = SKP.boc('072000000009 - Mặt sau.jpg'), b4 = SKP.boc('cccd-072000000001.pdf');
   out.r1 = {b1:[b1.khoa, b1.so, b1.mat, b1.anh].join('|'), b2:[b2.khoa, b2.pdf].join('|'), b3:[b3.khoa, b3.mat].join('|'), b4:[b4.khoa, b4.pdf].join('|')};
   /* Drive giả */
   const files = [
     {id:'p1', name:'cccd-072000000001.pdf', mimeType:'application/pdf'}, {id:'t1', name:'cccd-072000000001 - Mặt trước.jpg', mimeType:'image/jpeg'}, {id:'s1', name:'cccd-072000000001 - Mặt sau.jpg', mimeType:'image/jpeg'},
     {id:'p2', name:'cccd-072000000002.pdf', mimeType:'application/pdf'}, {id:'p2b', name:'cccd-072000000002 (1).pdf', mimeType:'application/pdf'},
     {id:'p5', name:'cccd-072000000005.pdf', mimeType:'application/pdf'},
     {id:'p6', name:'cccd-072000000006.pdf', mimeType:'application/pdf'},
     {id:'d1', name:'Thư mục con', mimeType:'application/vnd.google-apps.folder'}];
   const goi = []; window.goiDrive = function(u, t){ goi.push((t && t.method) || 'GET'); return Promise.resolve(/files\?q=/.test(u) ? {files:files} : {}); };
   window.baoDamDuong = ()=>Promise.resolve('idCho'); window.coTheNoiDrive = ()=>true; DR.sanSang = true; DR.online = true;
   const bay = new Date().toISOString();
   D.scan = [
     {id:'kA', che:'the', tag:['CCCD'], ten:'cccd-NGUYEN VAN GIA KLLL - 072000000001', cccd:'072000000001', ngay:'2026-11-07', taoLuc:bay, chuaKhai:true, khoiPhuc:true, matTruoc:true, matSau:true},
     {id:'kB', che:'the', tag:['CCCD'], ten:'cccd-072000000002', cccd:'072000000002', ngay:'2026-11-07', taoLuc:bay, chuaKhai:true, khoiPhuc:true, matTruoc:true},
     {id:'kC', che:'the', tag:['CCCD'], ten:'', ngay:'2026-11-07', taoLuc:bay, chuaKhai:true, khoiPhuc:true, matTruoc:true},
     {id:'kD', che:'the', tag:['CCCD'], ten:'cccd-072000000003', cccd:'072000000003', ngay:'2026-11-07', taoLuc:bay, chuaKhai:true, khoiPhuc:true, matTruoc:true},
     {id:'kE', che:'tailieu', tag:['Tài liệu'], ten:'', ngay:'2026-12-21', taoLuc:bay, chuaKhai:true, khoiPhuc:true, trang:[]},
     {id:'x6', che:'the', tag:['CCCD'], ten:'cccd-072000000006', cccd:'072000000006', driveId:'p6', ngay:'2026-10-01', taoLuc:bay, matTruoc:true}];
   HS.ds = D.scan;
   SKP.moNoi(); await ngu(400);
   const R = SKP.NOI || {};
   out.r2 = {noi:(R.noi||[]).map(x=>x.k.id+'>'+x.g.khoa).join(','), nhieu:(R.nhieu||[]).map(x=>x.k.id).join(','), khongFile:(R.khongFile||[]).map(k=>k.id).join(','), khongSo:(R.khongSo||[]).map(k=>k.id).join(','), tl:R.tl, fileLe:R.fileLe, tong:R.tong};
   const hop = document.getElementById('hop-in'); out.r3a = !!(hop && /Nối được: 1/.test(hop.textContent) && hop.querySelector('[data-lenh="skp.apNoi"]'));
   const nut = hop && hop.querySelector('[data-lenh="skp.apNoi"]'); if(nut) nut.click(); await ngu(300);
   const kA = D.scan.find(k=>k.id==='kA'), kB = D.scan.find(k=>k.id==='kB');
   out.r3 = {ten:kA.ten, driveId:kA.driveId, truoc:(kA.anhDrive||{}).truoc && kA.anhDrive.truoc.id, sau:(kA.anhDrive||{}).sau && kA.anhDrive.sau.id, kp:!!kA.khoiPhuc, ck:!!kA.chuaKhai, canDay:scanCanDay().some(k=>k.id==='kA'), kB:!!kB.khoiPhuc && !kB.driveId};
   out.r4 = goi.filter(m=>m!=='GET').length;
   /* ⑤ nút */
   try{ doiNgan(4); }catch(e){} await ngu(400); try{ veScan(); }catch(e){}
   out.r5 = !!document.querySelector('#tr4 .sx-thanh [data-lenh="skp.noi"]');
   return out; });
 ok('① đọc tên file Drive (mặt, (n), PDF, không tiền tố cccd-)', r.r1.b1==='cccd-072000000002 (1)|072000000002|truoc|true' && r.r1.b2==='cccd-072000000002 (2)|true' && r.r1.b3==='072000000009|sau' && r.r1.b4==='cccd-072000000001|true', JSON.stringify(r.r1));
 ok('② kế hoạch: nối kA; kB nhiều bộ giữ; kC không số; kD không file; Tài liệu 1; file lẻ p5; p6 đã thuộc bản khác', r.r2.noi==='kA>cccd-072000000001' && r.r2.nhieu==='kB' && r.r2.khongSo==='kC' && r.r2.khongFile==='kD' && r.r2.tl===1 && r.r2.fileLe===1 && r.r2.tong===8, JSON.stringify(r.r2));
 ok('③ xem trước + Nối: tên theo Drive, PDF + 2 mặt, bỏ ♻ / chưa khai, không tự đẩy lại; bản không chắc giữ nguyên', r.r3a && r.r3.ten==='cccd-072000000001' && r.r3.driveId==='p1' && r.r3.truoc==='t1' && r.r3.sau==='s1' && !r.r3.kp && !r.r3.ck && !r.r3.canDay && r.r3.kB, JSON.stringify(r.r3));
 ok('④ chỉ đọc Drive (không lệnh ghi)', r.r4===0, r.r4);
 ok('⑤ thanh Chờ sắp xếp có nút ☁ Nối lại từ Drive', r.r5);
 o.forEach(x=>console.log(x)); if(loi.length) console.log('LỖI TRANG:', loi.slice(0,3).join(' | '));
 const sai = o.filter(x=>x.startsWith('✗')).length + (loi.length ? 1 : 0); console.log(sai ? '✗ '+sai+' sai' : '✓ t471 đạt hết');
 await b.close(); process.exit(sai ? 1 : 0); })();
