// t458 (3.658 — anh 14/12 "chụp bằng cam laptop add vào ghi chú … cắt viền" → "dùng tính năng của bên scan" → "lưu định dạng … cắt lọc chuẩn" → "làm chức năng quét riêng, chỗ nào cần cứ gọi"):
//   QTL (js/13b) quét tài liệu dùng chung + NKQ (js/04b7) ảnh tài liệu trong ghi chú. Ảnh GIẢ: tờ giấy trắng nghiêng có dòng chữ đen trên nền tối (máy vẽ).
//   ① QTL.chuan: tìm mép giấy, nắn về khổ A4 (cạnh dài 1754), JPG, kèm gốc + thông số · ② camera ghi chú (camera giả): nút 📄 Tài liệu / 🖼 Ảnh thường, nhớ lựa chọn, Xong trả cờ taiLieu
//   ③ lưu kèm ghi chú: ảnh đã cắt + ảnh gốc trong máy · ④ ảnh gắn trước → ✂ Cắt viền (gốc giữ) · ⑤ ⟳ Xoay / lọc → file mới, bản cắt cũ chưa lên Drive xóa, đã lên Drive → thùng rác
//   ⑥ ⌗ Kéo 4 góc = màn của Scan, Xong → cắt theo khung kéo · ⑦ ↺ Ảnh gốc · ⑧ tải về tên GhiChu_<ngày giờ>_<dòng ghi chú>.jpg; Drive giữ mã ảnh gốc (không bị coi là rác)
const { chromium } = require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
const path=require('path'), G=path.resolve(__dirname,'..');
const o=[]; const ok=(t,d,c)=>o.push((d?'✓ ':'✗ ')+t+(c!==undefined&&!d?' — '+c:''));
(async()=>{ const b=await chromium.launch({args:['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream']}); const loi=[];
 const ctx = await b.newContext({viewport:{width:1366, height:800}, acceptDownloads:true}); const p = await ctx.newPage(); p.on('pageerror', e=>loi.push(e.message));
 await p.route(/accounts\.google|apis\.google/, r=>r.abort()); await require('./tv.js')(p); await p.goto('file://'+G+'/index.html'); await p.waitForTimeout(1500);
 await p.evaluate(async()=>{ await xongTV; try{dongHop()}catch(e){} doiNgan(0); ntDatChe('don');
   /* ảnh giả 1600×1200: nền tối, tờ giấy trắng nghiêng ~8°, 20 dòng chữ */
   window.giayGia = function(){ const c = document.createElement('canvas'); c.width = 1600; c.height = 1200; const g = c.getContext('2d');
     g.fillStyle = '#3a2a20'; g.fillRect(0, 0, 1600, 1200); g.save(); g.translate(800, 600); g.rotate(8*Math.PI/180);
     g.fillStyle = '#f4f2ee'; g.fillRect(-380, -530, 760, 1060); g.fillStyle = '#222'; g.font = '22px serif';
     for(let i=0;i<20;i++) g.fillText('Dòng chữ giả số '+(i+1)+' — nội dung văn bản thử nghiệm', -330, -460+i*48); g.restore();
     return new Promise(r=>c.toBlob(b=>r(new File([b], 'cam_gia.jpg', {type:'image/jpeg'})), 'image/jpeg', 0.92)); };
   window.coKho = async b=>{ const im = await createImageBitmap(b); return [im.width, im.height]; }; });
 /* ① */
 const r1 = await p.evaluate(async()=>{ const f = await giayGia(); const ds = await QTL.chuan([f]); const x = ds[0];
   const k = x._qtl && x._qtl.q.khung, kho = await coKho(x);
   const tam = k ? [k.reduce((a, q)=>a+q[0], 0)/4, k.reduce((a, q)=>a+q[1], 0)/4] : null;
   return {co:!!x._qtl, loai:x.type, kho, goc:x._qtl && x._qtl.goc===f, loc:x._qtl && x._qtl.q.loc, tam, nho:x.size < f.size*3}; });
 ok('① QTL.chuan: tìm được mép tờ giấy (tâm khung giữa ảnh), nắn về khổ A4 cạnh dài 1754 px, JPG, kèm ảnh gốc + thông số lọc', r1.co && r1.loai==='image/jpeg' && Math.max(...r1.kho)===1754 &&
   r1.goc && !!r1.loc && r1.tam && Math.abs(r1.tam[0]-800)<80 && Math.abs(r1.tam[1]-600)<80, JSON.stringify(r1));
 /* ② camera ghi chú — camera giả của trình duyệt */
 const r2 = await p.evaluate(async()=>{ let nhan = null; D.cauHinh.camTaiLieu = true; QTL.chup({muc:'ghichu'}, ds=>{ nhan = ds; }); await new Promise(z=>setTimeout(z, 600));
   const k = document.getElementById('cam-kieu'), co = !!k && /📄 Tài liệu/.test(k.textContent) && /🖼 Ảnh thường/.test(k.textContent), che1 = CAM.che;
   document.querySelector('[data-lenh="f12c.nkKieuCam"][data-a1=""]').click(); const che2 = CAM.che, luuCai = D.cauHinh.camTaiLieu;
   document.querySelector('[data-lenh="f12c.nkKieuCam"][data-a1="1"]').click(); const che3 = CAM.che;
   CAM.anh = [await giayGia()]; xongCam(); for(let i=0;i<40 && !nhan;i++) await new Promise(z=>setTimeout(z, 200));
   return {co, che1, che2, luuCai, che3, coCam:!document.getElementById('cam'), nhan:nhan ? nhan.length : 0, catLoc:!!(nhan && nhan[0]._qtl)}; });
 ok('② camera ghi chú: nút 📄 Tài liệu / 🖼 Ảnh thường, đổi kiểu → dò khung giấy / chụp thường, nhớ lựa chọn; Xong ở chế độ Tài liệu → ảnh đã cắt lọc', r2.co && r2.che1==='tailieu' && r2.che2==='ky' && r2.luuCai===false && r2.che3==='tailieu' && r2.coCam && r2.nhan===1 && r2.catLoc, JSON.stringify(r2));
 /* ③ lưu kèm */
 const r3 = await p.evaluate(async()=>{ const iso = LICH.chon; dongThem(iso, 'Giấy ủy quyền tổ giả'); const m = dsDong(iso).find(x=>x.nd==='Giấy ủy quyền tổ giả'); window.MID = m.id;
   const ds = await QTL.chuan([await giayGia()]); await nkThemVao(m.id, ds, true); const f = m.dinh[0];
   const b = await docFile(f.id), g = await docFile(f.goc.id), n = await docFile(f.id+'_nho');
   return {n:m.dinh.length, quet:!!f.quet, goc:!!g, anh:!!b && b.size===f.co, nho:!!n, ten:f.ten, gocTen:f.goc.ten}; });
 ok('③ lưu kèm ghi chú: ảnh JPG đã cắt + ảnh nhỏ + ẢNH GỐC trong máy (tên "… (gốc).jpg")', r3.n===1 && r3.quet && r3.goc && r3.anh && r3.nho && /\(gốc\)\.jpg$/.test(r3.gocTen), JSON.stringify(r3));
 /* ④ ảnh gắn trước (thường) → ✂ Cắt viền */
 const r4 = await p.evaluate(async()=>{ const m = ntTim(MID); await nkThemVao(MID, [await giayGia()], true); const i = m.dinh.length-1, f = m.dinh[i], cu = f.id;
   nkXem(MID, i); await new Promise(z=>setTimeout(z, 300)); const nut = document.getElementById('nk-lb-nut').textContent;
   document.querySelector('[data-lenh="nkq.cat"]').click(); for(let k=0;k<40 && !f.quet;k++) await new Promise(z=>setTimeout(z, 200));
   const kho = f.quet ? await coKho(await docFile(f.id)) : null;
   return {nut, quet:!!f.quet, goc:f.goc && f.goc.id===cu, moi:f.id!==cu, conGoc:!!(await docFile(cu)), kho, nut2:document.getElementById('nk-lb-nut').textContent}; });
 ok('④ ảnh đã gắn → khung xem có ✂ Cắt viền / ⌗ Kéo 4 góc / ⬇ Tải về; bấm ✂ → ảnh cắt khổ A4, ảnh cũ thành ảnh gốc (vẫn còn); sau cắt có ⟳ Xoay, ↺ Ảnh gốc', /✂ Cắt viền/.test(r4.nut) && /⌗ Kéo 4 góc/.test(r4.nut) && /Tải về/.test(r4.nut) &&
   r4.quet && r4.goc && r4.moi && r4.conGoc && r4.kho && Math.max(...r4.kho)===1754 && /⟳ Xoay/.test(r4.nut2) && /↺ Ảnh gốc/.test(r4.nut2) && !/✂ Cắt viền/.test(r4.nut2), JSON.stringify(r4));
 /* ⑤ xoay / lọc */
 const r5 = await p.evaluate(async()=>{ const m = ntTim(MID), f = NK_XEM.ds[NK_XEM.i], id1 = f.id, x1 = f.quet.xoay, k1 = await coKho(await docFile(id1));
   document.querySelector('[data-lenh="nkq.xoay"]').click(); for(let k=0;k<40 && f.id===id1;k++) await new Promise(z=>setTimeout(z, 200));
   const k2 = await coKho(await docFile(f.id)), xoa = !(await docFile(id1)), id2 = f.id;
   f.driveId = 'drive_gia'; const rac0 = (D.rac||[]).length; const s = document.querySelector('[data-lenh="nkq.loc"]'); s.value = 'xam'; s.dispatchEvent(new Event('change', {bubbles:true}));
   for(let k=0;k<40 && f.id===id2;k++) await new Promise(z=>setTimeout(z, 200));
   const r = (D.rac||[]).slice(rac0); return {x1, x2:f.quet.xoay, k1, k2, xoa, loc:f.quet.loc, rac:r.length, racTen:r[0] && r[0].tenMoi, racId:r[0] && r[0].nkFile.driveId, chuaLen:!f.driveId}; });
 ok('⑤ ⟳ Xoay 90° → file mới đổi chiều, bản cắt cũ (chưa lên Drive) xóa khỏi máy; đổi lọc → bản cắt cũ đã lên Drive vào thùng rác Hôm nay, bản mới chờ đẩy Drive', r5.x2===(r5.x1+90)%360 && r5.k2[0]===r5.k1[1] && r5.xoa &&
   r5.loc==='xam' && r5.rac===1 && /bản cắt cũ/.test(r5.racTen) && r5.racId==='drive_gia' && r5.chuaLen, JSON.stringify(r5));
 /* ⑥ kéo 4 góc */
 const r6 = await p.evaluate(async()=>{ const f = NK_XEM.ds[NK_XEM.i], id1 = f.id; document.querySelector('[data-lenh="nkq.goc4"]').click();
   for(let k=0;k<30 && !(document.getElementById('cg') && document.getElementById('cg').classList.contains('hien'));k++) await new Promise(z=>setTimeout(z, 100));
   const hien = !!document.querySelector('#cg.hien'), W = CG.im.width, H = CG.im.height; CG.goc = [[100, 100], [W-100, 100], [W-100, H-100], [100, H-100]];
   document.querySelector('[data-lenh="f12.xongChinhGoc"]').click(); for(let k=0;k<40 && f.id===id1;k++) await new Promise(z=>setTimeout(z, 200));
   return {hien, moi:f.id!==id1, khung:f.quet.khung[0], tin:f.quet.tin, dong:!document.querySelector('#cg.hien')}; });
 ok('⑥ ⌗ Kéo 4 góc → mở màn chỉnh khung của Scan; Xong → cắt lại theo khung anh kéo', r6.hien && r6.moi && r6.khung[0]===100 && r6.khung[1]===100 && r6.tin===1 && r6.dong, JSON.stringify(r6));
 /* ⑦ ↺ ảnh gốc */
 const r7 = await p.evaluate(async()=>{ const f = NK_XEM.ds[NK_XEM.i], g = f.goc.id, id1 = f.id; document.querySelector('[data-lenh="nkq.veGoc"]').click();
   for(let k=0;k<30 && f.id===id1;k++) await new Promise(z=>setTimeout(z, 100));
   return {ve:f.id===g, sach:!f.goc && !f.quet, ten:f.ten, nut:/✂ Cắt viền/.test(document.getElementById('nk-lb-nut').textContent)}; });
 ok('⑦ ↺ Ảnh gốc → dùng lại ảnh gốc, có lại nút ✂ Cắt viền', r7.ve && r7.sach && !/gốc/.test(r7.ten) && r7.nut, JSON.stringify(r7));
 /* ⑧ tải về + mã Drive ảnh gốc */
 const [dl] = await Promise.all([p.waitForEvent('download', {timeout:8000}).catch(()=>null), p.evaluate(()=>{ document.querySelector('[data-lenh="f04b2.nkTaiVe"]').click(); })]);
 const r8 = await p.evaluate(()=>{ const m = ntTim(MID); m.dinh[0].goc.driveId = 'drive_goc_gia'; return {ids:nkDriveIds().indexOf('drive_goc_gia')>=0}; });
 const ten = dl ? dl.suggestedFilename() : '';
 ok('⑧ ⬇ Tải về tên GhiChu_<ngày giờ>_<dòng ghi chú>.jpg; mã Drive ảnh gốc tính là file của app (không bị quét rác)', /^GhiChu_\d\d-\d\d-\d{4}_\d\dh\d\dm\d\d_giay_uy_quyen_to_gia\.jpg$/i.test(ten) && r8.ids, ten+' '+JSON.stringify(r8));
 o.forEach(x=>console.log(x)); if(loi.length) console.log('LỖI TRANG:', loi.slice(0,3).join(' | '));
 const sai = o.filter(x=>x.startsWith('✗')).length + (loi.length ? 1 : 0); console.log(sai ? '✗ '+sai+' sai' : '✓ t458 đạt hết');
 await b.close(); process.exit(sai ? 1 : 0); })();
