// t470 (3.671 — anh 21/12 "lỗi bị mất thông tin tài liệu scan" → "sửa từ gốc"): bản scan ♻ Khôi phục trống tên.
//   ① đồng bộ nhật ký: máy kia xóa hẳn bản ở Thùng rác (xh trước, rac=null sau) → ảnh trong máy này bị xóa, không còn ảnh mồ côi
//   ② thứ tự ngược (rac=null trước, xh sau) → cũng xóa ảnh · ③ khôi phục từ Thùng rác ở máy kia (scan có lại, rac=null, không xh) → ảnh GIỮ
//   ④ Bảng: tên trống → "♻ Khôi phục · ngày" / "(chưa đặt tên)"; bản có tên giữ nguyên · ⑤ lọc ♻ Bản khôi phục chỉ còn bản khôi phục chưa gắn khách
//   ⑥ trùng số CCCD với bản đã có → ⧉ ở Trạng thái; 🧹 Sắp xếp không tự xếp (khối kpTrung) · ⑦ thanh tab Scan có nút ♻ Bản khôi phục (n · ⧉ trùng)
// Dữ liệu giả.
const { chromium } = require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
const path=require('path'), G=path.resolve(__dirname,'..');
const o=[]; const ok=(t,d,c)=>o.push((d?'✓ ':'✗ ')+t+(c!==undefined&&!d?' — '+c:''));
(async()=>{ const b=await chromium.launch(); const loi=[]; const p = await (await b.newContext({viewport:{width:1366, height:800}})).newPage(); p.on('pageerror', e=>loi.push(e.message));
 await p.route(/accounts\.google|apis\.google/, r=>r.abort()); await require('./tv.js')(p); await p.goto('file://'+G+'/index.html'); await p.waitForTimeout(1500);
 const r = await p.evaluate(async()=>{ await xongTV; try{dongHop()}catch(e){}
   const ngu = ms=>new Promise(k=>setTimeout(k, ms)), anh = ()=>new Blob(['gia'], {type:'image/jpeg'});
   const co = async id=>{ const x = await docFile('hs_'+id); return !!(x && (x.size || x.length)); };
   const out = {};
   /* ① xh trước, rac=null sau */
   D.scan = []; D.rac = [{id:'s1', che:'the', khoCu:'scan', matTruoc:true, matSau:true, ten:'Gia 1'}]; D.daXoaHan = [];
   await luuFile('hs_s1_matTruoc', anh()); await luuFile('hs_s1_matSau', anh());
   kdDbnAp('xh|s1', {id:'s1', driveId:'', luc:new Date().toISOString()}); kdDbnAp('rac|s1', null); await ngu(300);
   out.r1 = {truoc:await co('s1_matTruoc'), sau:await co('s1_matSau'), rac:D.rac.length};
   /* ② rac=null trước, xh sau (tài liệu nhiều trang) */
   D.rac = [{id:'s2', che:'tailieu', khoCu:'scan', trang:['s2_t1_ab', 's2_t2_cd'], ten:'Gia 2'}];
   await luuFile('hs_s2_t1_ab', anh()); await luuFile('hs_s2_t2_cd', anh());
   kdDbnAp('rac|s2', null); await ngu(100); const giua = await co('s2_t1_ab');
   kdDbnAp('xh|s2', {id:'s2', driveId:'', luc:new Date().toISOString()}); await ngu(300);
   out.r2 = {giua:giua, t1:await co('s2_t1_ab'), t2:await co('s2_t2_cd')};
   /* ③ khôi phục ở máy kia: scan|s3 có lại, rac|s3 = null, không xh → giữ ảnh */
   D.rac = [{id:'s3', che:'the', khoCu:'scan', matTruoc:true, ten:'Gia 3'}]; await luuFile('hs_s3_matTruoc', anh());
   kdDbnAp('scan|s3', {id:'s3', che:'the', matTruoc:true, ten:'Gia 3'}); kdDbnAp('rac|s3', null); await ngu(300);
   out.r3 = {anh:await co('s3_matTruoc'), scan:D.scan.length, mc:(await timAnhScanMoCoi()).length};
   /* ④–⑥ */
   const bay = new Date().toISOString();
   D.scan = [
     {id:'a1', che:'the', tag:['CCCD'], ten:'00001 - Nguyen Van Gia - CCCD', maKH:'00001', cccd:'072000000001', ngay:'2026-11-01', taoLuc:bay, matTruoc:true},
     {id:'kp1', che:'the', tag:['CCCD'], ten:'', ngay:'2026-11-07', taoLuc:'2026-11-07T03:00:00.000Z', chuaKhai:true, khoiPhuc:true, matTruoc:true},
     {id:'kp2', che:'the', tag:['CCCD'], ten:'cccd-NGUYEN VAN GIA - 072000000001', cccd:'072000000001', ngay:'2026-11-07', taoLuc:'2026-11-07T04:00:00.000Z', chuaKhai:true, khoiPhuc:true, matTruoc:true},
     {id:'b1', che:'tailieu', tag:['Tài liệu'], ten:'', ngay:'2026-12-01', taoLuc:bay, trang:[]}];
   HS.ds = D.scan;
   const h = bangTabHTML('scan', D.scan), dv = new DOMParser().parseFromString(h, 'text/html');
   const ten = id=>{ const tr = dv.querySelector('tr[data-id="'+id+'"]'); return tr ? tr.querySelector('td.bt-ten').textContent : '?'; };
   out.r4 = {kp1:ten('kp1'), b1:ten('b1'), a1:ten('a1')};
   SKP.bat = true; out.r5 = locChuan('scan', D.scan.slice()).map(x=>x.id).join(','); SKP.bat = false; out.r5b = locChuan('scan', D.scan.slice()).length;
   const trTT = id=>{ const tr = dv.querySelector('tr[data-id="'+id+'"]'); return tr ? !!tr.querySelector('.skp-trung') : null; };
   const R = sxKeHoach();
   out.r6 = {kp2:trTT('kp2'), kp1:trTT('kp1'), a1:trTT('a1'), kpTrung:(R.kpTrung||[]).map(x=>x.k.id).join(','), khop:R.khop.some(x=>x.k.id==='kp2')};
   /* ⑦ thanh tab Scan */
   try{ doiNgan(4); }catch(e){} await ngu(500); try{ veScan(); }catch(e){}
   const nut = document.querySelector('#tr4 .sx-thanh [data-lenh="skp.loc"]'); out.r7 = nut ? nut.textContent : '';
   if(nut){ nut.click(); await ngu(300); out.r7b = SKP.bat; }
   return out; });
 ok('① xóa hẳn ở máy kia (xh trước) → ảnh trong máy bỏ theo', !r.r1.truoc && !r.r1.sau && r.r1.rac===0, JSON.stringify(r.r1));
 ok('② thứ tự ngược (rac=null trước, xh sau) → chờ, rồi bỏ ảnh tài liệu', r.r2.giua && !r.r2.t1 && !r.r2.t2, JSON.stringify(r.r2));
 ok('③ khôi phục ở máy kia → ảnh giữ, không thành ảnh mồ côi', r.r3.anh && r.r3.scan===1 && r.r3.mc===0, JSON.stringify(r.r3));
 ok('④ Bảng: tên tạm cho bản trống tên, bản có tên giữ nguyên', r.r4.kp1==='♻ Khôi phục · 07/11/2026' && r.r4.b1==='(chưa đặt tên)' && /Nguyen Van Gia/.test(r.r4.a1), JSON.stringify(r.r4));
 ok('⑤ lọc ♻ Bản khôi phục: chỉ kp1, kp2; tắt lọc đủ 4', r.r5==='kp1,kp2' && r.r5b===4, JSON.stringify([r.r5, r.r5b]));
 ok('⑥ trùng CCCD bản đã có → ⧉ + Sắp xếp không tự xếp', r.r6.kp2 && !r.r6.kp1 && !r.r6.a1 && r.r6.kpTrung==='kp2' && !r.r6.khop, JSON.stringify(r.r6));
 ok('⑦ thanh tab Scan: nút ♻ Bản khôi phục (2 · ⧉ 1 trùng), bấm bật lọc', /Bản khôi phục \(2\)/.test(r.r7) && /1 trùng/.test(r.r7) && r.r7b===true, JSON.stringify([r.r7, r.r7b]));
 o.forEach(x=>console.log(x)); if(loi.length) console.log('LỖI TRANG:', loi.slice(0,3).join(' | '));
 const sai = o.filter(x=>x.startsWith('✗')).length + (loi.length ? 1 : 0); console.log(sai ? '✗ '+sai+' sai' : '✓ t470 đạt hết');
 await b.close(); process.exit(sai ? 1 : 0); })();
