// 3.697 — Nạp 1 file "Mẫu 31 mới" (1 truy vấn: Mẫu 31 + điểm GD + TK 105) thay bộ 3 file.
//   Tự dựng file trong trang bằng XLSX của app (không cần fixture ngoài):
//   ① Nhận diện: Mẫu 31 mới (có Lãi suất + điểm GD) → hstd · Mẫu 18 cũ (điểm GD + 105 + cả Ngày vay, KHÔNG Lãi suất) → dnct · Mẫu 31 cũ (Lãi suất, không điểm GD) → hstd
//   ② Nạp 1 file: 105 gắn khách, điểm GD của tổ lấy từ Mẫu 31 (diemTu='Mẫu 31'), số tổ viên + có dư nợ đúng
const { chromium } = require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
const path=require('path');
(async()=>{ const b=await chromium.launch(); const loi=[], kq=[], ok=(ten, dk, chi)=>kq.push((dk ? '✓ ' : '✗ ')+ten+(chi!==undefined ? ' — '+chi : ''));
 const p=await b.newPage({viewport:{width:1366,height:900}}); p.on('pageerror',e=>loi.push(e.message));
 await p.route(/accounts\.google|apis\.google/, r=>r.abort()); await require('./tv.js')(p);
 await p.goto('file://'+path.resolve(__dirname,'..','index.html')); await p.waitForTimeout(1500);
 const r = await p.evaluate(async()=>{ await xongTV; try{dongHop()}catch(e){} const o={}, w=t=>new Promise(r=>setTimeout(r,t));
   // dựng 1 file xlsx từ (tiêu đề, header, các dòng) — header ở dòng 5, dữ liệu từ dòng 6 (như file hệ thống)
   const mkFile=(ten, header, rows)=>{ const aoa=[['BÁO CÁO GIẢ'],[],[],[],header].concat(rows);
     const ws=XLSX.utils.aoa_to_sheet(aoa), wb=XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, ws, 'BCQUERY');
     const buf=XLSX.write(wb, {type:'array', bookType:'xlsx'}); return new File([new Uint8Array(buf)], ten); };
   const loai=async(ten, header, rows)=>{ const k=await slDocFile(mkFile(ten, header, rows)); return {loai:k.loai||'', loi:k.loi||'', moi:!!k.mau31Moi}; };   /* 3.698: moi = cờ Mẫu 31 mới (có điểm GD + TK 105) */

   // ---- ① NHẬN DIỆN ----
   const HKH=['Mã PGD','Mã xã','Mã thôn','Mã tổ','Mã KH','Tên KH','Số khế ước','Tổng dư nợ','Dư nợ trong hạn'];
   const dongKH=['004820','540034','54003401','540034001','710000001','KHÁCH GIẢ','6600000000000001',50000000,50000000];
   // Mẫu 31 mới: + Tình trạng + Lãi suất + điểm GD + 105 (Lãi suất là dấu tách khỏi Mẫu 18)
   o.nhanM31Moi = await loai('baocao_m31moi.xlsx',
     HKH.concat(['Tình trạng món vay','Lãi suất','Mã điểm giao dịch','Tên điểm giao dịch','Sổ tiết kiệm 105','Số dư tiền gửi 105','Ngày số liệu']),
     [dongKH.concat(['OPEN',8.4,'DGD001','Điểm GD A','4800000001',2000000,'31/08/2026'])]);
   // Mẫu 18 cũ: điểm GD + 105 + CẢ Ngày vay (như t129/t130), KHÔNG Lãi suất → vẫn dnct
   o.nhanM18 = await loai('baocao_duno.xlsx',
     HKH.concat(['Tình trạng món vay','Ngày vay','Mã điểm giao dịch','Tên điểm giao dịch','Sổ tiết kiệm 105','Số dư tiền gửi 105','Ngày số liệu']),
     [dongKH.concat(['OPEN','20/03/2024','DGD001','Điểm GD A','4800000001',2000000,'31/08/2026'])]);
   // Mẫu 31 cũ: Lãi suất + Tình trạng, KHÔNG điểm GD
   o.nhanM31Cu = await loai('baocao_m31cu.xlsx',
     HKH.concat(['Tình trạng món vay','Lãi suất','Sổ tiết kiệm 105','Số dư tiền gửi 105','Ngày số liệu']),
     [dongKH.concat(['OPEN',8.4,'4800000001',2000000,'31/08/2026'])]);

   // ---- ② NẠP 1 FILE Mẫu 31 mới (2 tổ, có khách tất toán) ----
   const H=['Mã CN','Mã PGD','Tên PGD','Mã xã','Tên xã','Mã thôn','Tên thôn','Mã tổ','Loại tổ','Tên tổ','Mã ĐVUT',
     'Mã KH','Tên KH','Số khế ước','Tình trạng món vay','Lãi suất','Ngày vay','Mã chương trình','Tên chương trình','Mức vay','Tổng giải ngân',
     'Tổng dư nợ','Dư nợ trong hạn','Dư nợ quá hạn','Dư nợ khoanh','Lãi tồn TH','Lãi tồn QH',
     'Mã điểm giao dịch','Tên điểm giao dịch','Ngày GDXA','Sổ tiết kiệm 105','Số dư tiền gửi 105','Ngày số liệu'];
   const d=(to,tento,kh,tenkh,ku,tt,dn,mv,diem,tendiem,ng,stk,sdu)=>
     ['005420','004820','PGD GIẢ','540034','Xã Thử','54003401','Thôn 01',to,'01',tento,'01',
      kh,tenkh,ku,tt,8.4,'20/03/2024','03','Giải quyết việc làm',mv,mv, dn,dn,0,0,0,0, diem,tendiem,ng,stk,sdu,'31/08/2026'];
   // Tổ A (điểm DGD001, ngày GDXA 19): A1 + A2 (A2 có 2 khế ước, 1 đã tất toán) · Tổ B (điểm DGD002, ngày GDXA 20): B1
   const rows=[
     d('540034001','Tổ A','7100000001','KH A1','6600000000000001','OPEN',50000000,50000000,'DGD001','Điểm GD A','19','4800000001',2000000),
     d('540034001','Tổ A','7100000002','KH A2','6600000000000002','OPEN',30000000,30000000,'DGD001','Điểm GD A','19','',0),
     d('540034001','Tổ A','7100000002','KH A2','6600000000000003','CLOSE',0,20000000,'DGD001','Điểm GD A','19','',0),
     d('540034002','Tổ B','7100000003','KH B1','6600000000000004','OPEN',20000000,20000000,'DGD002','Điểm GD B','20','',0)
   ];
   const k=await slDocFile(mkFile('baocao_20260831.xlsx', H, rows)); await slGhi(k);
   o.nap = {loai:k.loai||'', loi:k.loi||'', ky:k.ky||''};
   o.n105 = {moi:!!k.mau31Moi, so105:k.so105||0, soTo:k.soTo||0};   /* 3.698: xem trước báo đọc được bao nhiêu khách có sổ 105 + bao nhiêu tổ */
   // 105 gắn khách A1 (từ chính Mẫu 31, không cần Mẫu 18)
   if(typeof slDungDanhBa==='function'){ try{ await slDungDanhBa(); }catch(e){} }
   const a1 = (SL_DB && SL_DB.kh && SL_DB.kh['7100000001']) || null;
   o.stk = a1 ? (a1.stk||'') : '(không có KH)';
   o.t105 = a1 ? (a1.t105||0) : 0;
   // dựng tổ
   SL_KY='2026-08'; veSoLieu(); await w(300); slDoiTab('to');
   for(let i=0;i<60 && !document.getElementById('to-cay');i++) await w(250); await w(300);
   const TA=TO_K.to['540034001'], TB=TO_K.to['540034002'];
   o.diemA = TA ? (TA.diem+'|'+(TA.tenDiem||'')+'|'+(TA.diemTu||'')) : '(không có tổ A)';
   o.diemB = TB ? (TB.diem+'|'+(TB.diemTu||'')) : '(không có tổ B)';
   const sA = TA ? toSoTo(TA) : {}, sB = TB ? toSoTo(TB) : {};
   o.toA = TA ? ('tv='+sA.tv+' co='+sA.co+' dn='+sA.dn) : '-';
   o.toB = TB ? ('tv='+sB.tv+' co='+sB.co+' ra='+sB.ra) : '-';
   o.tongDn = (sA.dn||0)+(sB.dn||0);
   return o; }, );
 console.log('=== t493'); for(const kk in r) console.log(kk.padEnd(10), typeof r[kk]==='object' ? JSON.stringify(r[kk]) : r[kk]);
 ok('nhận diện: Mẫu 31 mới (có Lãi suất + điểm GD) → hstd', r.nhanM31Moi.loai==='hstd', JSON.stringify(r.nhanM31Moi));
 ok('nhận diện: Mẫu 18 cũ (điểm GD + 105 + Ngày vay, KHÔNG Lãi suất) → dnct', r.nhanM18.loai==='dnct', JSON.stringify(r.nhanM18));
 ok('nhận diện: Mẫu 31 cũ (Lãi suất, không điểm GD) → hstd', r.nhanM31Cu.loai==='hstd', JSON.stringify(r.nhanM31Cu));
 ok('nạp 1 file Mẫu 31 mới → loại hstd, kỳ 2026-08', r.nap.loai==='hstd' && r.nap.ky==='2026-08', JSON.stringify(r.nap));
 ok('3.698 cờ Mẫu 31 mới: file mới = true, Mẫu 31 cũ = false', r.nhanM31Moi.moi===true && r.nhanM31Cu.moi===false, 'mới='+r.nhanM31Moi.moi+' cũ='+r.nhanM31Cu.moi);
 ok('3.698 xem trước báo đọc đủ: 1 khách có sổ 105, 2 tổ', r.n105.moi===true && r.n105.so105===1 && r.n105.soTo===2, JSON.stringify(r.n105));
 ok('TK 105 gắn khách từ chính Mẫu 31 (không cần Mẫu 18)', /4800000001/.test(r.stk) && r.t105===2000000, r.stk+' · '+r.t105);
 ok('điểm GD của tổ lấy từ Mẫu 31 (diemTu=Mẫu 31)', r.diemA==='DGD001|Điểm GD A|Mẫu 31' && /^DGD002\|Mẫu 31/.test(r.diemB), r.diemA+' / '+r.diemB);
 ok('số tổ viên tổ A: tv=2 (2 khách, 1 khách 2 khế ước) · có dư nợ co=2', r.toA==='tv=2 co=2 dn=80000000', r.toA);
 ok('tổ B: tv=1 · có dư nợ co=1', /tv=1 co=1/.test(r.toB), r.toB);
 ok('không lỗi trang', loi.length===0, loi.slice(0,3).join(' | '));
 await b.close();
 console.log(kq.join('\n'));
 const rot = kq.filter(x=>x[0]==='✗').length;
 console.log((kq.length-rot)+'/'+kq.length+' đạt');
 process.exit(rot?1:0);
})();
