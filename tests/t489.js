// t489 (3.690 — anh 23/12 "Code 3.690") — dữ liệu GIẢ.
//   ① tab Văn bản: văn bản KQGD (13/GDX "Kết quả giao dịch tại điểm giao dịch…", hoặc file trùng kho Ma trận PDF) → dải vàng + 🧹 Gỡ; văn bản thường giữ; không gọi Drive
//   ② Scan CCCD: dòng Lập chỉ mục tạo từ file Drive, chưa có mã KH → dải vàng + 🧹 Gỡ N dòng; bản thật (có mã KH / lưu theo số CCCD) giữ; dấu xóa không driveId
const { chromium } = require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
const path=require('path'), G=path.resolve(__dirname,'..');
const o=[]; const ok=(t,d,c)=>o.push((d?'✓ ':'✗ ')+t+(c!==undefined&&!d?' — '+c:''));
(async()=>{ const b=await chromium.launch(); const loi=[]; const p = await (await b.newContext({viewport:{width:1366, height:800}})).newPage(); p.on('pageerror', e=>loi.push(e.message));
 await p.route(/accounts\.google|apis\.google/, r=>r.abort()); await require('./tv.js')(p); await p.goto('file://'+G+'/index.html'); await p.waitForTimeout(1500);
 const r = await p.evaluate(async()=>{ await xongTV; try{dongHop()}catch(e){}
   const w = ms=>new Promise(k=>setTimeout(k, ms)), out = {}, ok = ()=>document.querySelector('#hop [data-lenh="f06.hoiOK"]').click();
   let goiDr = 0; const gd0 = window.goiDrive; window.goiDrive = function(){ goiDr++; return gd0.apply(this, arguments); };
   /* ① */
   if(typeof KPDF!=='undefined'){ KPDF.S = KPDF.S || {v:1, muc:{}, xoa:{}}; KPDF.S.muc['kqgd|2026-11'] = {loai:'kqgd', ky:'2026-11', id:'dKP1'}; }
   D.daXoaHan = [];
   D.vanBan = [
     {id:'q1', nhom:'vanBan', soHieu:'13/GDX', ngay:'2026-11-25', trichYeu:'KẾT QUẢ GIAO DỊCH TẠI ĐIỂM GIAO DỊCH XÃ GIẢ A', mang:'Tín dụng', driveId:'dQ1', tenMoi:'q1.pdf'},
     {id:'q2', nhom:'vanBan', soHieu:'', ngay:'2026-11-20', trichYeu:'Bảng giả', driveId:'dKP1', tenMoi:'q2.pdf'},
     {id:'q3', nhom:'vanBan', soHieu:'', ngay:'2026-10-13', trichYeu:'KẾT QUẢ GIAO DỊCH TẠI ĐIỂM GIAO DỊCH: XÃ GIẢ B', mang:'Tín dụng', driveId:'dQ3', tenMoi:'q3.pdf'},
     {id:'v1', nhom:'vanBan', soHieu:'12/GIA', ngay:'2026-12-01', trichYeu:'Công văn giả về kết quả giao dịch tháng', driveId:'dV1', tenMoi:'v1.pdf'},
     {id:'v2', nhom:'vanBan', soHieu:'13/GDX', ngay:'2026-12-02', trichYeu:'Thông báo giả', driveId:'dV2', tenMoi:'v2.pdf'}];
   doiNgan(1); await w(250);
   const bn = document.querySelector('#ds-vb [data-lenh="f06c.goVbKhoRieng"]'); out.vb = {nut:bn && bn.textContent};
   if(bn){ bn.click(); await w(150); ok(); await w(250); }
   out.vb.con = D.vanBan.map(m=>m.id).join(','); out.vb.tomb = ['q1','q2','q3'].every(id=>D.daXoaHan.some(t=>t.id===id && !t.driveId));
   out.vb.het = !document.querySelector('#ds-vb [data-lenh="f06c.goVbKhoRieng"]');
   /* ② */
   const that = {id:'s1', che:'the', tag:['CCCD'], ten:'Giả Một', maKH:'9990000001', scc:1, driveId:'dS1', gioQuet:'2026-12-01T08:00:00Z'};
   const theoSo = {id:'s2', che:'the', tag:['CCCD'], ten:'Giả Hai', khoaCCCD:'072000000932', scc:1, driveId:'dS2', gioQuet:'2026-12-01T08:00:00Z'};
   const lcm = (id, ten)=>({id, che:'the', ten, driveId:'d'+id, may:'drive', tuDrive:true, tag:[], canCu:'Lập chỉ mục — nằm trong Tủ hồ sơ / CCCD', matTruoc:true, matSau:true, ngay:'2026-10-29'});
   const daKhai = Object.assign(lcm('t9', '9990000009 - Giả Chín - CCCD'), {maKH:'9990000009'});
   D.scan = [that, theoSo, lcm('t1', '9990000001 - Giả Một - Mặt trước'), lcm('t2', '9990000001 - Giả Một - Mặt sau'), lcm('t3', '9990000003 - Giả Ba - CCCD'), daKhai]; HS.ds = D.scan;
   SCC.mo(); await w(400);
   const bs = document.querySelector('[data-lenh="scc.goThua"]'); out.sc = {nut:bs && bs.textContent};
   if(bs){ bs.click(); await w(150); ok(); await w(300); }
   out.sc.con = D.scan.map(k=>k.id).join(','); out.sc.tomb = ['t1','t2','t3'].every(id=>D.daXoaHan.some(t=>t.id===id && !t.driveId));
   out.sc.het = !document.querySelector('[data-lenh="scc.goThua"]');
   window.goiDrive = gd0; out.dr = goiDr;
   return out; });
 ok('① tab Văn bản: dải vàng 🧹 Gỡ 3 mục (KQGD 13/GDX + KQGD trống số hiệu (3.691) + file trùng kho Ma trận PDF)', /Gỡ 3 mục/.test(r.vb.nut||''), JSON.stringify(r.vb));
 ok('① gỡ đúng 3 mục KQGD; văn bản thường giữ (cả văn bản 13/GDX khác tên, văn bản có chữ "kết quả giao dịch"); có dấu xóa; dải vàng hết', r.vb.con==='v1,v2' && r.vb.tomb && r.vb.het, JSON.stringify(r.vb));
 ok('② Scan CCCD: dải vàng 🧹 Gỡ 3 dòng (Lập chỉ mục tạo, chưa có mã KH)', /Gỡ 3 dòng/.test(r.sc.nut||''), JSON.stringify(r.sc));
 ok('② gỡ đúng 3 dòng; bản thật (mã KH / theo số CCCD) và dòng đã có mã KH giữ; có dấu xóa; dải vàng hết', r.sc.con==='s1,s2,t9' && r.sc.tomb && r.sc.het, JSON.stringify(r.sc));
 ok('không gọi Drive (file trên Drive giữ nguyên)', r.dr===0, r.dr);
 o.forEach(x=>console.log(x)); if(loi.length) console.log('LỖI TRANG:', loi.slice(0,3).join(' | '));
 const sai = o.filter(x=>x.startsWith('✗')).length + (loi.length ? 1 : 0); console.log(sai ? '✗ '+sai+' sai' : '✓ t489 đạt hết');
 await b.close(); process.exit(sai ? 1 : 0); })();
