// t473 (3.673 — anh 21/12 "làm mới tab Scan … đổi tên là Scan CCCD" → "em gom code 1 lần"): 🪪 Scan CCCD (js/99n SCC) — dữ liệu GIẢ, Drive giả.
//   ① sổ tra: số CCCD (Mẫu 31) → Hộ vay · CCCD tổ trưởng không vay (Danh sách tổ) → Tổ trưởng, tổ / ấp theo Danh sách tổ · CIF tổ trưởng có vay → Tổ trưởng + có vay ·
//     Danh sách tổ kỳ trước → Tổ trưởng cũ · gõ mã KH 10 số · họ tên trùng → chọn · không có → Chưa xác định · tổ phó chưa bật
//   ② ghép 2 mặt: cùng số → 1 người (mặt sau lên đúng chỗ) · ảnh không ra số gắn người kề thiếu mặt · còn lại ghép theo thứ tự (có dấu)
//   ③ lưu: tên theo Mẫu 31 / Danh sách tổ, vai trò, khóa số CCCD khi chưa có mã KH → thư mục CCCD "Số - Tên - CCCD"; người đã có bản: Dùng mới → bản cũ vào Thùng rác, Giữ cũ → không lưu
//   ④ ☁ Dựng lại từ Drive: thêm / bổ sung (bản ♻) / khớp / trùng / đang ở Thùng rác bỏ qua; chỉ đọc Drive · ⑤ chốt chặn nhận: lệnh xóa không lý do bị bỏ, có Thùng rác / xóa hẳn vẫn áp
//   ⑥ chốt chặn gửi: > 10 lệnh xóa không lý do → dừng · ⑦ kiểm khi mở · ⑧ ✓ CCCD ở Tra cứu KH · ⑨ tab + thanh bên + bộ cắt ảnh (che 'the')
const { chromium } = require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
const path=require('path'), G=path.resolve(__dirname,'..');
const o=[]; const ok=(t,d,c)=>o.push((d?'✓ ':'✗ ')+t+(c!==undefined&&!d?' — '+c:''));
(async()=>{ const b=await chromium.launch(); const loi=[]; const p = await (await b.newContext({viewport:{width:1366, height:800}})).newPage(); p.on('pageerror', e=>loi.push(e.message));
 await p.route(/accounts\.google|apis\.google/, r=>r.abort()); await require('./tv.js')(p); await p.goto('file://'+G+'/index.html'); await p.waitForTimeout(1500);
 const r = await p.evaluate(async()=>{ await xongTV; try{dongHop()}catch(e){}
   const ngu = ms=>new Promise(k=>setTimeout(k, ms)), out = {};
   /* dữ liệu giả: Mẫu 31 (danh bạ) + Danh sách tổ 2 kỳ */
   SL_DB = {luc:'', kh:{
     '4800000001':{ten:'NGUYỄN VĂN AN', cccd:'072000000101', to:'T01', tenThon:'Ấp Một', tenXa:'Xã Giả', mon:1},
     '4800000002':{ten:'Trần Thị Bình', cccd:'072000000102', to:'T01', tenThon:'Ấp Một', tenXa:'Xã Giả', mon:0},
     '4800000003':{ten:'Lê Văn Cường', cccd:'072000000103', to:'T02', tenThon:'Ấp Hai', tenXa:'Xã Giả', mon:2},
     '4800000004':{ten:'Phạm Văn Dũng', cccd:'072000000104', to:'T02', tenThon:'Ấp Hai', tenXa:'Xã Giả', mon:1},
     '4800000005':{ten:'Phạm Văn Dũng', cccd:'072000000105', to:'T01', tenThon:'Ấp Một', tenXa:'Xã Giả', mon:1}},
     to:{T01:{ten:'Võ Thị Tổ', diem:'Điểm 1', tenThon:'Ấp Một'}, T02:{ten:'Lê Văn Cường', diem:'Điểm 2', tenThon:'Ấp Hai'}}};
   window.dsTTDs = ()=>Promise.resolve([
     {ky:'2026-12', rows:[{to:'T01', ttKH:'', cccd:'072000000201', toTen:'VÕ THỊ TỔ', tenThon:'Ấp Một', tenXa:'Xã Giả', phoKH:'4800000002', phoTen:'Trần Thị Bình'},
                         {to:'T02', ttKH:'4800000003', cccd:'072000000103', toTen:'LÊ VĂN CƯỜNG', tenThon:'Ấp Hai', tenXa:'Xã Giả'}]},
     {ky:'2026-06', rows:[{to:'T01', ttKH:'4800000009', cccd:'072000000209', toTen:'Đặng Văn Cũ', tenThon:'Ấp Một', tenXa:'Xã Giả'}]}]);
   await SCC.napSo(true);
   const t1 = SCC.tra({so:'072000000101'}), t2 = SCC.tra({so:'072000000201'}), t3 = SCC.tra({so:'072000000103'}), t4 = SCC.tra({so:'072000000209'}),
     t5 = SCC.tra({so:'4800000002'}), t6 = SCC.tra({ten:'pham van dung'}), t7 = SCC.tra({so:'072000000999'}), t8 = SCC.tra({ten:'Võ Thị Tổ'});
   out.r1 = {t1:[t1.vai, t1.ma, t1.coVay, t1.ap, t1.maTo].join('|'), t2:[t2.vai, t2.ma, t2.so, t2.ten, t2.ap, t2.maTo, t2.coKH].join('|'), t3:[t3.vai, t3.ma, t3.coVay].join('|'),
     t4:[t4.vai, t4.ma].join('|'), t5:[t5.vai, t5.ma, t5.coVay].join('|'), t6:(t6.ds||[]).length, t7:!!t7.khong, t8:[t8.vai, t8.so].join('|'), tp:SCC.TP};
   /* ② ghép */
   const it = (i, so, mat)=>({id:'i'+i, b:new Blob(['x'], {type:'image/jpeg'}), mat:mat, r:so ? {cccd:so, ten:'NGUYEN VAN AN', nguon:'QR'} : null, q:{tin:1}});
   const g = SCC.ghep([it(0, '072000000101', 'sau'), it(1, '072000000101', 'truoc'), it(2, '072000000201', 'truoc'), it(3, '', 'sau'), it(4, '', 'truoc'), it(5, '', 'sau')]);
   out.r2 = g.map(d=>[(d.truoc||{}).id, (d.sau||{}).id, d.so, d.thuTu ? 'tt' : ''].join(',')).join(' | ');
   /* ③ lưu */
   const bay = new Date().toISOString();
   D.scan = [{id:'cu1', che:'the', tag:['CCCD'], ten:'Nguyễn Văn An', maKH:'4800000001', cccd:'072000000101', ngay:'2026-01-01', taoLuc:'2026-01-01T00:00:00Z', matTruoc:true, driveId:'dc1'},
             {id:'cu2', che:'the', tag:['CCCD'], ten:'Lê Văn Cường', maKH:'4800000003', cccd:'072000000103', ngay:'2026-01-01', taoLuc:'2026-01-01T00:00:00Z', matTruoc:true, driveId:'dc2'}];
   HS.ds = D.scan; D.rac = [];
   window.henDongBoScan = ()=>{};
   const dong = (id, so)=>{ const d = {id:id, truoc:it(id, so, 'truoc'), sau:it(id+'s', so, 'sau'), so:so, the:{cccd:so, ten:'X', nguon:'QR'}, tenThe:'', tenGo:'', chon:true, giu:'moi'}; SCC.traDong(d); return d; };
   SCC.HANG = [dong('a', '072000000101'), dong('b', '072000000201'), dong('c', '072000000103'), dong('d', '072000000888')];
   SCC.HANG[2].giu = 'cu';
   out.r3cu = SCC.HANG.map(d=>(d.cu||[]).length).join(',');
   await SCC.luu(); await ngu(200);
   const moi = D.scan.filter(k=>k.scc || k.gioQuet===undefined ? k.scc : true);
   const kA = D.scan.find(k=>k.maKH==='4800000001' && k.id!=='cu1'), kB = D.scan.find(k=>k.cccd==='072000000201'), kD = D.scan.find(k=>k.cccd==='072000000888');
   out.r3 = {n:D.scan.length, cu1:D.scan.some(k=>k.id==='cu1'), racCu1:(D.rac||[]).some(k=>k.id==='cu1'), cu2:D.scan.some(k=>k.id==='cu2'), kA:kA && [kA.ten, kA.ap, kA.matTruoc, kA.matSau, kA.scc].join('|'),
     kB:kB && [kB.ten, kB.maKH, kB.khoaCCCD, kB.vaiTro, kB.maTo, kB.ap].join('|'), kD:kD && [kD.khoaCCCD, !!kD.chuaKhai].join('|'),
     tenB:kB && tenScanDrive(kB), dgB:kB && duongScan(kB), anhB:kB && sxTenAnh(kB, 'sau'), tenA:kA && tenScanDrive(kA), dgA:kA && duongScan(kA), hang:SCC.HANG.length,
     anh:kB ? !!(await docAnhHS(kB.id+'_matTruoc')) : false};
   /* ④ dựng lại từ Drive */
   D.scan.push({id:'kp1', che:'the', tag:['CCCD'], ten:'', ngay:'2026-11-07', taoLuc:bay, chuaKhai:true, khoiPhuc:true, matTruoc:true, cccd:'072000000301'});
   D.rac = [{id:'r1', che:'the', khoCu:'scan', driveId:'pRac', xoaLuc:bay}];
   const thuMuc = {cccd:[
       {id:'pA', name:'4800000004 - Phạm Văn Dũng - CCCD.pdf', mimeType:'application/pdf', createdTime:'2026-05-01T00:00:00Z'},
       {id:'tA', name:'4800000004 - Phạm Văn Dũng - Mặt trước.jpg', mimeType:'image/jpeg'}, {id:'sA', name:'4800000004 - Phạm Văn Dũng - Mặt sau.jpg', mimeType:'image/jpeg'},
       {id:'pB', name:'4800000004 - Phạm Văn Dũng - CCCD (2).pdf', mimeType:'application/pdf'},
       {id:'dc2', name:'4800000003 - Lê Văn Cường - CCCD.pdf', mimeType:'application/pdf'},
       {id:'pRac', name:'4800000005 - Phạm Văn Dũng - CCCD.pdf', mimeType:'application/pdf'},
       {id:'x1', name:'4800000001 - Ghi chú.docx', mimeType:'application/msword'}],
     cho:[{id:'pK', name:'cccd-Nguyen Thi Khoi - 072000000301.pdf', mimeType:'application/pdf'}, {id:'tK', name:'cccd-Nguyen Thi Khoi - 072000000301 - Mặt trước.jpg', mimeType:'image/jpeg'},
       {id:'pL', name:'cccd-072000000401.pdf', mimeType:'application/pdf'}, {id:'tl', name:'Hop dong cua ai do.pdf', mimeType:'application/pdf'}]};
   const goi = []; window.goiDrive = function(u, t){ goi.push((t && t.method) || 'GET'); const m = /in%20parents|in\+parents|%27(\w+)%27/.exec(u); const id = decodeURIComponent(u).match(/'(\w+)' in parents/);
     return Promise.resolve(id ? {files:thuMuc[id[1]] || []} : {}); };
   window.baoDamDuong = (d)=>Promise.resolve(/Scan chờ/.test(d) ? 'cho' : 'cccd'); window.coTheNoiDrive = ()=>true; DR.sanSang = true; DR.online = true;
   await SCC.dung(); await ngu(200);
   const R = SCC.KH || {};
   out.r4a = {them:(R.them||[]).map(g=>g.khoa).join(','), bosung:(R.bosung||[]).map(x=>x.k.id).join(','), khop:R.khop, trung:(R.trung||[]).length, daXoa:R.daXoa, tong:R.tong};
   const nut = document.querySelector('#hop-in [data-lenh="scc.apDung"]'); if(nut) nut.click(); await ngu(200);
   const kDung = D.scan.filter(k=>k.maKH==='4800000004'), kL = D.scan.find(k=>k.cccd==='072000000401'), kp = D.scan.find(k=>k.id==='kp1');
   out.r4 = {dung:kDung.length, dungK:kDung[0] && [kDung[0].ten, kDung[0].driveId, (kDung[0].anhDrive||{}).truoc && kDung[0].anhDrive.truoc.id, kDung[0].ap, !!kDung[0].matTruoc, kDung[0].ngay].join('|'),
     kL:kL && [kL.ten, !!kL.chuaKhai].join('|'), kp:kp && [kp.ten, kp.driveId, !!kp.khoiPhuc, (kp.anhDrive||{}).truoc && kp.anhDrive.truoc.id].join('|'), ghi:goi.filter(m=>m!=='GET').length,
     canDay:scanCanDay().filter(k=>k.tuDrive).length};
   /* ⑤ chốt chặn nhận */
   D.scan.push({id:'z1', che:'the', ten:'Z1'}, {id:'z2', che:'the', ten:'Z2'}, {id:'z3', che:'the', ten:'Z3'}); D.kyAnh = [{id:'ka1', loai:'ky'}];
   const ap = DBN.SO.kd.ap;
   ap('scan|z1', null); ap('kyAnh|ka1', null); await ngu(20);
   const giuZ1 = D.scan.some(k=>k.id==='z1'), giuKa = D.kyAnh.some(k=>k.id==='ka1');
   ap('scan|z2', null); ap('rac|z2', {id:'z2', che:'the', khoCu:'scan', xoaLuc:bay}); await ngu(20);
   ap('xh|z3', {id:'z3', luc:bay}); await ngu(20);
   out.r5 = {giuZ1:giuZ1, giuKa:giuKa, boZ2:!D.scan.some(k=>k.id==='z2') && D.rac.some(k=>k.id==='z2'), boZ3:!D.scan.some(k=>k.id==='z3'), nk:SCC.NK.length && SCC.NK[0].n};
   /* ⑥ chốt chặn gửi */
   const goc = {}; for(let i=0;i<12;i++) goc['scan|mat'+i] = 'h'+i;
   const T0 = DBN.TT.kd; DBN.TT.kd = {goc:goc, tem:{}, da:{}, moc:''};
   let chan = ''; await DBN.day('kd', 'tm').catch(e=>{ chan = e.message; });
   D.rac = D.rac.concat(Object.keys(goc).map(k=>({id:k.slice(5), khoCu:'scan', xoaLuc:bay})));
   let chan2 = ''; window.goiDrive = ()=>Promise.resolve({id:'f1', createdTime:bay}); await DBN.day('kd', 'tm').catch(e=>{ chan2 = e.message; });
   DBN.TT.kd = T0;
   out.r6 = {chan:chan, chan2:chan2};
   /* ⑦ kiểm khi mở */
   localStorage.setItem('tuhoso_scc_dem', JSON.stringify({n:SCC.dem()+30, luc:bay})); SCC.kiemMo(false);
   out.r7 = !!SCC.canhBao && SCC.canhBao.cu - SCC.canhBao.nay===30;
   /* ⑧ Tra cứu KH */
   const h1 = tcDongHTML(SL_DB.kh['4800000001'], '4800000001', 0), h2 = tcDongHTML(SL_DB.kh['4800000002'], '4800000002', 1);
   const kAn = D.scan.find(k=>k.maKH==='4800000001'); const h3 = (()=>{ const dr = kAn.driveId; delete kAn.driveId; SCC.CM = null; const s = tcDongHTML(SL_DB.kh['4800000001'], '4800000001', 0); kAn.driveId = dr; SCC.CM = null; return s; })();
   out.r8 = {co:/scc-dau/.test(h1) && /✓ CCCD/.test(h1), khong:!/scc-dau/.test(h2), vang:/nh-vang scc-dau/.test(h3)};
   /* ⑨ tab + thanh bên + cắt ảnh */
   SCC.HANG = []; dhSL('scc'); await ngu(500);
   const tr = document.getElementById('tr7');
   out.r9 = {tab:!!(tr && tr.querySelector('.scc-trang [data-lenh="scc.quet"]') && tr.querySelector('[data-lenh="scc.them"]') && typeof SCC.dung==='function'),   /* 3.674: Quét bản mới (QUET) · ⋯ › Dựng lại */
     ds:!!(tr && tr.querySelector('.scc-bang')), nhom:DH_NHOM.find(n=>n.g==='tu').con.join(','), ben:!!document.querySelector('#thanh-ben [data-k="scc"], #thanh-ben [data-lenh*="scc"], #thanh-ben')};
   const c = document.createElement('canvas'); c.width = 900; c.height = 600; const x = c.getContext('2d'); x.fillStyle = '#334'; x.fillRect(0, 0, 900, 600); x.fillStyle = '#e8eef4'; x.fillRect(150, 120, 600, 378);
   const bl = await new Promise(k=>c.toBlob(k, 'image/jpeg', 0.9)); window.docCCCD = ()=>Promise.resolve(null);
   const itm = (await QUET.mot(new File([bl], 'the.jpg', {type:'image/jpeg'}), 'cccd', 0))[0];   /* 3.674: cắt ảnh ở dịch vụ quét chung */
   const im = await new Promise(k=>{ const i = new Image(); i.onload = ()=>k(i); i.onerror = ()=>k(null); i.src = URL.createObjectURL(itm.b); });
   out.r9b = {co:!!itm.b, mat:itm.mat, ti:im ? Math.round(im.width/im.height*100)/100 : 0};
   return out; });
 ok('① sổ tra: Mẫu 31 → Hộ vay · CCCD tổ trưởng không vay → Tổ trưởng (tổ / ấp Danh sách tổ) · CIF tổ trưởng có vay · tổ trưởng cũ · mã KH · trùng tên · không có · tổ phó chưa bật',
   r.r1.t1==='vay|4800000001|true|Ấp Một|T01' && r.r1.t2==='tt||072000000201|Võ Thị Tổ|Ấp Một|T01|false' && r.r1.t3==='tt|4800000003|true' && r.r1.t4==='ttCu|4800000009' && r.r1.t5==='vay|4800000002|false' && r.r1.t6===2 && r.r1.t7 && r.r1.t8==='tt|072000000201' && r.r1.tp===false, JSON.stringify(r.r1));
 ok('② ghép 2 mặt: cùng số (mặt sau về đúng chỗ) · ảnh không số gắn người kề · còn lại theo thứ tự', r.r2==='i1,i0,072000000101, | i2,i3,072000000201,tt | i4,i5,,tt', r.r2);
 ok('③ lưu: Dùng mới → bản cũ vào Thùng rác · Giữ cũ → không lưu · tổ trưởng không mã KH → khóa số CCCD, thư mục CCCD, tên "Số - Tên - CCCD" · có mã KH → tên chuẩn cũ',
   r.r3cu==='1,0,1,0' && r.r3.n===4 && !r.r3.cu1 && r.r3.racCu1 && r.r3.cu2 && r.r3.kA==='Nguyễn Văn An|Ấp Một|true|true|1' && r.r3.kB==='Võ Thị Tổ||072000000201|tt|T01|Ấp Một' && r.r3.kD==='072000000888|false' &&
   r.r3.tenB==='072000000201 - Võ Thị Tổ - CCCD.pdf' && /\/ CCCD$/.test(r.r3.dgB) && r.r3.anhB==='072000000201 - Võ Thị Tổ - Mặt sau.jpg' && r.r3.tenA==='4800000001 - Nguyễn Văn An - CCCD.pdf' && /\/ CCCD$/.test(r.r3.dgA) && r.r3.hang===0 && r.r3.anh, JSON.stringify([r.r3cu, r.r3]));
 ok('④ ☁ Dựng lại từ Drive: thêm (bỏ qua bộ trùng, bản đang ở Thùng rác) · bổ sung bản ♻ · khớp sẵn · chỉ đọc Drive · không đẩy lại',
   r.r4a.them==='4800000004 - Phạm Văn Dũng,cccd-072000000401' && r.r4a.bosung==='kp1' && r.r4a.khop===1 && r.r4a.trung===1 && r.r4a.daXoa===1 && r.r4a.tong===11 &&
   r.r4.dung===1 && r.r4.dungK==='Phạm Văn Dũng|pA|tA|Ấp Hai|false|2026-05-01' && r.r4.kL==='cccd-072000000401|true' && r.r4.kp==='Nguyen Thi Khoi|pK|false|tK' && r.r4.ghi===0 && r.r4.canDay===0, JSON.stringify([r.r4a, r.r4]));
 ok('⑤ chốt chặn nhận: xóa trơn (scan, Chữ ký · CCCD) bị giữ + ghi nhật ký · vào Thùng rác / xóa hẳn vẫn áp', r.r5.giuZ1 && r.r5.giuKa && r.r5.boZ2 && r.r5.boZ3 && r.r5.nk===2, JSON.stringify(r.r5));
 ok('⑥ chốt chặn gửi: 12 lệnh xóa không lý do → dừng; có Thùng rác → cho gửi', /Chặn xóa bản scan/.test(r.r6.chan) && !/Chặn xóa bản scan/.test(r.r6.chan2), JSON.stringify(r.r6));
 ok('⑦ kiểm khi mở: số bản CCCD giảm > 10 → báo', r.r7);
 ok('⑧ Tra cứu KH: ✓ CCCD khi có bản (xanh lên Drive, vàng trong máy) · không có thì không hiện', r.r8.co && r.r8.khong && r.r8.vang, JSON.stringify(r.r8));
 ok('⑨ tab Scan CCCD (Quét bản mới · ⋯ · danh sách) · thanh bên sau Scan · bộ cắt thẻ của Scan (khổ thẻ)', r.r9.tab && r.r9.ds && r.r9.nhom==='mtp,1,5,4,scc,3' && r.r9b.co && /truoc|sau/.test(r.r9b.mat) && Math.abs(r.r9b.ti-1.59)<0.05, JSON.stringify([r.r9, r.r9b]));
 o.forEach(x=>console.log(x)); if(loi.length) console.log('LỖI TRANG:', loi.slice(0,3).join(' | '));
 const sai = o.filter(x=>x.startsWith('✗')).length + (loi.length ? 1 : 0); console.log(sai ? '✗ '+sai+' sai' : '✓ t473 đạt hết');
 await b.close(); process.exit(sai ? 1 : 0); })();
