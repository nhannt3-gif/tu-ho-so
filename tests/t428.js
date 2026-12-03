// t428 (3.593 — VIEC_CHUNG A8, anh 03/12 "điểm giao dịch cũng nên theo Mẫu 31 hết" · "lấy Mẫu 31 là chuẩn, các mẫu khác cụ thể dùng đối chiếu"):
//   toDiem31 (js/22g): điểm của tổ còn dư nợ = xã + Ngày GDXA đa số món còn dư nợ; tên / mã điểm theo File Tổ trưởng (đa số tổ cùng xã + ngày);
//   tổ file ghi lệch (1 tổ lạc) → theo Mẫu 31 + t.diemFile + dòng Kiểm tra kỳ; cùng xã + ngày có 2 điểm thật → giữ file; tổ hết dư nợ giữ cách cũ;
//   Ma trận PDF lấy hàng theo Mẫu 31 kỳ mới nhất (MTP.dsTo31), không lấy danh mục ⚙ Cài đặt. Dữ liệu GIẢ dựng tay.
const { chromium } = require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
const path=require('path'), G=path.resolve(__dirname,'..');
(async()=>{ const b=await chromium.launch(); const o=[], loi=[]; const ok=(t,d,c)=>o.push((d?'✓ ':'✗ ')+t+(c!==undefined&&!d?' — '+c:''));
 const p = await (await b.newContext({viewport:{width:1366, height:800}})).newPage(); p.on('pageerror', e=>loi.push(e.message));
 await p.route(/accounts\.google|apis\.google/, r=>r.abort()); await require('./tv.js')(p); await p.goto('file://'+G+'/index.html'); await p.waitForTimeout(1500);
 const r = await p.evaluate(()=>{
   const T = {}, KH = {}, to = (ma, xa, diem, ten, mon, them)=>{ T[ma] = Object.assign({ma, xa, diem, tenDiem:ten}, them||{}); KH[ma] = mon; };
   const m = (n, dn)=>({ngayGD:n, dn:dn==null ? 1000 : dn});
   /* xã 1: ngày 05 = điểm A (3 tổ), ngày 10 = điểm B (2 tổ); tổ L lạc: file ghi A nhưng món ngày 10 */
   to('1000001', 'X1', 'A', 'Điểm A', [m('2026-11-05'), m('2026-11-05')]);
   to('1000002', 'X1', 'A', 'Điểm A', [m('05')]);
   to('1000003', 'X1', 'A', 'Điểm A', [m('05/11/2026')]);
   to('1000004', 'X1', 'B', 'Điểm B', [m('10')]);
   to('1000005', 'X1', 'B', 'Điểm B', [m('10'), m('05', 0)]);
   to('1000006', 'X1', 'A', 'Điểm A', [m('10'), m('10'), m('05')]);   /* lạc */
   to('1000007', 'X1', '', '', [m('10')]);   /* chưa có điểm trên file */
   to('1000008', 'X1', '', '', [m('21')]);   /* ngày chưa có điểm nào */
   to('1000009', 'X1', 'A', 'Điểm A', [m('07', 0)]);   /* hết dư nợ — tổ cũ */
   to('1000010', 'X1', 'B', 'Điểm B', [m('05')], {diemSuy:'tổ khác cùng ấp'});   /* điểm suy → theo Mẫu 31 */
   /* xã 2: ngày 19 có 2 điểm thật (C 3 tổ, D 2 tổ) → giữ file */
   ['2000001','2000002','2000003'].forEach(x=>to(x, 'X2', 'C', 'Điểm C', [m('19')]));
   ['2000004','2000005'].forEach(x=>to(x, 'X2', 'D', 'Điểm D', [m('19')]));
   T['TTX1_A'] = {ma:'TTX1_A', trucTiep:true, xa:'X1', diem:'A'}; KH['TTX1_A'] = [m('21')];
   const K = {to:T, kh:KH}; toDiem31(K);
   const d = x=>T[x].diem;
   return {lac:[d('1000006'), T['1000006'].diemFile && T['1000006'].diemFile.diem, T['1000006'].ngayGD, T['1000006'].diemTu],
     dung:[d('1000001'), d('1000002'), d('1000003'), d('1000004'), d('1000005'), !!T['1000001'].diemFile, T['1000003'].ngayGD],
     moi:[d('1000007'), T['1000007'].tenDiem], la:[d('1000008'), T['1000008'].tenDiem, T['1000008'].ngayGD],
     cu:[d('1000009'), T['1000009'].ngayGD===undefined, !T['1000009'].diemFile], suy:[d('1000010'), !!T['1000010'].diemFile, T['1000010'].diemSuy===undefined],
     hai:['2000001','2000004','2000005'].map(d).concat([!!T['2000004'].diemFile]), tt:[d('TTX1_A'), T['TTX1_A'].ngayGD===undefined],
     nd:[toNgayGDXA('2026-11-05'), toNgayGDXA('05/11/2026'), toNgayGDXA('5'), toNgayGDXA(''), toNgayGDXA('0')] };
 });
 ok('tổ lạc (File Tổ trưởng ghi A, món còn dư nợ ngày 10) → điểm B theo Mẫu 31, giữ điểm file để báo, ngày GD 10', r.lac.join()==='B,A,10,Mẫu 31 (ngày GDXA 10)', JSON.stringify(r.lac));
 ok('tổ đúng giữ nguyên điểm + ngày (ngày điểm tính sau theo đa số — QT-C-12), không báo lệch; món hết dư nợ không tính', r.dung.join()==='A,A,A,B,B,false,', JSON.stringify(r.dung));
 ok('tổ chưa có điểm trên file → điểm của xã + ngày (tên theo file)', r.moi.join()==='B,Điểm B', JSON.stringify(r.moi));
 ok('ngày chưa có điểm nào → điểm "Điểm GD ngày 21"', r.la.join()==='NX1_21,Điểm GD ngày 21,21', JSON.stringify(r.la));
 ok('tổ hết dư nợ (tổ cũ) giữ cách cũ, không đổi ngày', r.cu.join()==='A,true,true', JSON.stringify(r.cu));
 ok('điểm suy (không có trên file) → theo Mẫu 31, không báo "file ghi khác"', r.suy.join()==='A,false,true', JSON.stringify(r.suy));
 ok('cùng xã + ngày có 2 điểm thật → giữ điểm theo file (Mẫu 31 không phân biệt được)', r.hai.join()==='C,D,D,false', JSON.stringify(r.hai));
 ok('món trực tiếp không đụng (QT-C-11)', r.tt.join()==='A,true', JSON.stringify(r.tt));
 ok('đọc Ngày GDXA: ngày đủ / dd/mm/yyyy / số; rỗng, 0 → không có', r.nd.join()==='5,5,5,,', JSON.stringify(r.nd));
 /* Kiểm tra kỳ: tổ lạc có dòng lý do */
 const q = await p.evaluate(()=>{ const T = {'1':{ma:'1', xa:'X', diem:'B', tenDiem:'Điểm B', thon:'01', ngay31:'10', diemFile:{diem:'A', tenDiem:'Điểm A'}}, '2':{ma:'2', xa:'X', diem:'B', tenDiem:'Điểm B', thon:'01'}};
   const K = {to:T, kh:{'1':[{dn:5}], '2':[{dn:5}]}, hs:[]}; const r = toKiemAp(K); return (r.toLech||[]).map(x=>x[0]+':'+x[6]).join(' | '); });
 ok('Kiểm tra kỳ: tổ lạc ghi "File Tổ trưởng ghi điểm Điểm A — Mẫu 31 (ngày GDXA 10) thuộc điểm Điểm B"; tổ đúng không báo', /^1:.*File Tổ trưởng ghi điểm Điểm A — Mẫu 31 \(ngày GDXA 10\) thuộc điểm Điểm B/.test(q) && !/(^| )2:/.test(q), q);
 /* Ma trận PDF: hàng theo Mẫu 31 kỳ mới nhất, không lấy ⚙ Cài đặt */
 const mt = await p.evaluate(()=>{ D.cauHinh.diaBan = [{xa:'Xã Thử', ma:'999999', diem:[{ten:'Điểm Chỉ Có Trong Cài Đặt', ma:'TXN9999999', ngay:'07'}]}];
   MTP.to31 = [{diem:'TXN0001', tenDiem:'Điểm Mẫu Ba Mốt', tenXa:'Xã Một', xa:'111', ngayGD:'05'}];
   const L = MTP.LOAI.find(x=>x.k==='kqgd'), C = MTP.LOAI.find(x=>x.k==='clt'), h = L.khung(), c = C.khung(); MTP.to31 = null;
   return {kq:h.map(x=>x.ten).join('|'), clt:c.map(x=>x.ten).join('|'), ham:typeof MTP.nap31}; });
 ok('Ma trận PDF: hàng KQGD / CLT02 theo Mẫu 31 kỳ mới nhất, không còn điểm chỉ có ở ⚙ Cài đặt', mt.kq==='Điểm Mẫu Ba Mốt' && mt.clt==='Xã Một' && mt.ham==='function', JSON.stringify(mt));
 /* 3.594: loại phụ không vào "Xóa bản theo ngày cũ" / cột ngày Nạp & KT (anh 03/12 "đã nạp rồi nhưng bị mất dữ liệu") */
 const xn = await p.evaluate(()=>{ KQPDF.dangKy('kqgd_THU9', 'Điểm Thử');
   const lk = SL_LOAI.find(L=>/^kqgd_/.test(L.k)) || {}, them = [['ds10c','2026-11-21'], ['hstd','2026-11-19'], ['hstd','2026-11-25'], [lk.k,'2026-10-23'], [lk.k,'2026-11-23']], k = [];
   them.forEach(([l, ky])=>{ const kk = slKhoa(l, ky); k.push(kk); SLM.bang[kk] = {loai:l, ky, soDong:1}; });
   const ds = slDsXoaNgay().map(e=>e.loai+' '+e.ky), cot = slCotNap('2026-11').map(c=>c.ky);
   k.forEach(kk=>delete SLM.bang[kk]);
   return {ds:ds.join(','), cot:cot.join(','), kq:lk.k||'', nhom:[slLoai('ds10c').nhom, lk.nhom]}; });
 ok('3.594 Xóa bản theo ngày cũ: chỉ Mẫu 31 19/11 (không DS 10C 21/11, không KQGD tháng trước); cột ngày Nạp & KT không có ngày của DS 10C / KQGD', xn.ds==='hstd 2026-11-19' && !/21|23/.test(xn.cot) && /19/.test(xn.cot) && xn.kq && xn.nhom.join()==='P,P', JSON.stringify(xn));
 o.forEach(x=>console.log(x)); if(loi.length) console.log('LỖI TRANG:', loi.slice(0,3).join(' | '));
 const sai = o.filter(x=>x.startsWith('✗')).length + (loi.length ? 1 : 0); console.log(sai ? '✗ '+sai+' sai' : '✓ t428 đạt hết');
 await b.close(); process.exit(sai ? 1 : 0);
})();
