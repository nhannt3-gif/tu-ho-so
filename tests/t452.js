// t452 (3.650 — anh 12/12 "trong ghi chú cần thêm chức năng ghi nhật ký, kiểu có 1 cuộc họp sẽ ghi lại nội dung cuộc họp" → "loại họp chỉnh sửa trong cài đặt kế bên,
//   ngày giờ như đề xuất, địa bàn cho chọn, có thể có tại PGD, còn lại theo em"): NKH (js/04b6) trên bộ GIẢ gianho31.
//   ① chế độ 📓 Họp · ② ghi cuộc họp: loại / giờ mặc định / nội dung tự lưu / Tại PGD / chọn tổ (dòng chọn GCDB) · ③ kết luận → TO-DO (gắn tổ)
//   ④ danh sách + 📚 tất cả (tìm, lọc loại) · ⑤ ⚙ sửa loại họp · ⑥ in biên bản · ⑦ không lẫn vào Note màu; xóa → thùng rác
const { chromium } = require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
const fs=require('fs'), path=require('path'), G=path.resolve(__dirname,'..');
const o=[]; const ok=(t,d,c)=>o.push((d?'✓ ':'✗ ')+t+(c!==undefined&&!d?' — '+c:''));
(async()=>{ const b=await chromium.launch(); const loi=[]; const p = await (await b.newContext({viewport:{width:1366, height:800}})).newPage(); p.on('pageerror', e=>loi.push(e.message));
 await p.route(/accounts\.google|apis\.google/, r=>r.abort()); await require('./tv.js')(p); await p.goto('file://'+G+'/index.html'); await p.waitForTimeout(1500);
 const dir = path.join(__dirname,'gianho31'); const files = fs.readdirSync(dir).map(n=>({n, b:fs.readFileSync(path.join(dir,n)).toString('base64')}));
 const w = t=>p.waitForTimeout(t);
 const r1 = await p.evaluate(async(files)=>{ await xongTV; try{dongHop()}catch(e){} window.SL_KHONG_TU_KIEM = 1;
   for(const f of files){ const s=atob(f.b), u=new Uint8Array(s.length); for(let i=0;i<s.length;i++) u[i]=s.charCodeAt(i); const kq = await slDocFile(new File([u], f.n)); if(!kq.loi && kq.ky) try{ await slGhi(kq); }catch(e){} }
   const e31 = KHO.dsBang('hstd').filter(e=>String(e.ky).length===7).sort((a, c)=>a.ky<c.ky ? 1 : -1)[0]; const K = await KHO.nap(String(e31.ky)); KHO.datKy(K);
   const tos = GCDB.dsToMoi().filter(t=>t.ten && t.xa && slChuan(t.ten).split(' ').length>=2), dem = {}; tos.forEach(t=>{ const n = slChuan(t.ten); dem[n] = (dem[n] || 0)+1; });
   const tA = tos.find(t=>dem[slChuan(t.ten)]===1);
   doiNgan(0); veLich(); await new Promise(z=>setTimeout(z, 100));
   const nut = document.querySelector('[data-lenh="f04b3.ntDatChe"][data-a1="hop"]'); nut.click(); await new Promise(z=>setTimeout(z, 100));
   const tit = Array.from(document.querySelectorAll('.nk-muc')).map(x=>x.textContent).join(' / '), rong = /Chưa có cuộc họp nào/.test(document.getElementById('nhat-ky').textContent);
   return {coNut:!!nut, tit, rong, che:ntCheDo(), tA:{ma:tA.ma, ten:tA.ten, tenXa:tA.tenXa}}; }, files);
 ok('① nút 📓 Họp cạnh Dòng / Note màu → chế độ NHẬT KÝ HỌP, ngày chưa có cuộc họp ghi rõ', r1.coNut && r1.che==='hop' && /NHẬT KÝ HỌP/.test(r1.tit) && r1.rong, JSON.stringify(r1));
 /* ② ghi cuộc họp */
 const r2 = await p.evaluate(async(x)=>{ const iso = LICH.chon; document.querySelector('[data-lenh="nkh.moi"]').click(); await new Promise(z=>setTimeout(z, 150));
   const id = NKH.id, m = ntTim(id), gio0 = m.hop.gio, loai0 = m.hop.loai, coHop = !!document.getElementById('nkh-hop');
   const sel = document.querySelector('#nkh-hop select[data-a1="loai"]'); sel.value = 'Họp tổ TK&VV'; sel.dispatchEvent(new Event('change', {bubbles:true})); await new Promise(z=>setTimeout(z, 80));
   const nd = document.querySelector('#nkh-hop .nkh-noi'); nd.value = 'Kiểm tra sổ sách tổ\nNhắc 2 hộ trả lãi'; nd.dispatchEvent(new Event('input', {bubbles:true}));
   const ct = document.querySelector('#nkh-hop input[data-a1="chuTri"]'); ct.value = 'CBTD'; ct.dispatchEvent(new Event('input', {bubbles:true})); await new Promise(z=>setTimeout(z, 800));
   const luuNd = ntTim(id).nd, luuCt = ntTim(id).hop.chuTri, chuLuu = (document.getElementById('nkh-luu') || {}).textContent || '';
   document.querySelector('[data-lenh="nkh.pgd"]').click(); await new Promise(z=>setTimeout(z, 80)); const pgd = ntTim(id).hop.pgd, anDB = !document.getElementById('nkh-db');
   document.querySelector('[data-lenh="nkh.pgd"]').click(); await new Promise(z=>setTimeout(z, 80));
   const tim = document.querySelector('#nkh-db .gcdb-tim'); tim.focus(); tim.value = x.tA.ten; tim.dispatchEvent(new Event('input', {bubbles:true})); await new Promise(z=>setTimeout(z, 50));
   const goi = document.querySelectorAll('#gcdb-goi-nkh .gcdb-goi-o').length; tim.dispatchEvent(new KeyboardEvent('keydown', {key:'Enter', bubbles:true})); await new Promise(z=>setTimeout(z, 100));
   const h = ntTim(id).hop, chip = (document.querySelector('#nkh-db .gcdb-chon') || {}).textContent || '', db = NKH.diaBan(ntTim(id));
   return {iso, id, gio0, loai0, coHop, loai:h.loai, luuNd, luuCt, chuLuu, pgd, anDB, pgd2:h.pgd, goi, to:h.to, xa:h.xa, chip, db}; }, r1);
 ok('② ＋ Ghi cuộc họp → hộp ghi; giờ mặc định lúc bấm, loại đầu danh sách; đổi loại; nội dung + chủ trì tự lưu', r2.coHop && /^\d\d:\d\d$/.test(r2.gio0) && r2.loai0==='Giao ban PGD' && r2.loai==='Họp tổ TK&VV' && r2.luuNd==='Kiểm tra sổ sách tổ\nNhắc 2 hộ trả lãi' && r2.luuCt==='CBTD' && /đã lưu/.test(r2.chuLuu), JSON.stringify(r2));
 ok('② địa bàn: 🏢 Tại PGD (ẩn dòng chọn) bật / tắt; dòng chọn Xã › Điểm GD › Hội › Tổ — gõ tên tổ trưởng, Enter → gắn tổ, hiện chip', r2.pgd===true && r2.anDB && r2.pgd2===false && r2.goi>0 && r2.to===r1.tA.ma && r2.chip.indexOf('Tổ '+r1.tA.ten)>=0 && r2.db.indexOf('Tổ '+r1.tA.ten)>=0, JSON.stringify(r2));
 /* ③ kết luận → TO-DO */
 const r3 = await p.evaluate(async(a)=>{ document.querySelector('[data-lenh="nkh.themKL"]').click(); await new Promise(z=>setTimeout(z, 80));
   const i = document.querySelector('#nkh-hop .nkh-kl-nd'); i.value = 'Thu lãi tồn hộ A'; i.dispatchEvent(new Event('input', {bubbles:true}));
   const han = document.querySelector('#nkh-hop .nkh-kl-o input[type=date]'); han.value = '2026-12-20'; han.dispatchEvent(new Event('change', {bubbles:true})); await new Promise(z=>setTimeout(z, 600));
   document.querySelector('[data-lenh="nkh.todo"]').click(); await new Promise(z=>setTimeout(z, 100));
   const k = ntTim(a.id).hop.kl[0], d = ntTim(k.todo), daDua = !!document.querySelector('#nkh-hop .nkh-todo');
   return {kl:k.nd, han:k.han, todo:d && [d.ngay, d.kieu, d.dbTo, d.tuHop===a.id, /Thu lãi tồn hộ A \(Họp tổ TK&VV/.test(d.nd)], daDua}; }, r2);
 ok('③ kết luận / việc giao có hạn → "→ TO-DO" tạo dòng TO-DO ngày hạn, gắn tổ của cuộc họp; nút đổi thành ✓ TO-DO', r3.kl==='Thu lãi tồn hộ A' && r3.han==='2026-12-20' && r3.todo && r3.todo.join()==='2026-12-20,dong,'+r1.tA.ma+',true,true' && r3.daDua, JSON.stringify(r3));
 /* ④ danh sách ngày + tất cả */
 const r4 = await p.evaluate(async(a)=>{ document.querySelector('[data-lenh="nkh.dong"]').click(); await new Promise(z=>setTimeout(z, 100));
   const o = document.querySelector('.nkh-o'), chu = o ? o.textContent : '';
   NKH.moi(a.iso); const id2 = NKH.id; ntTim(id2).nd = 'Giao ban tuần'; ntTim(id2).hop.loai = 'Giao ban PGD'; dongHop(); veNhatKy(); await new Promise(z=>setTimeout(z, 50));
   const soNgay = document.querySelectorAll('.nkh-o').length;
   document.querySelector('[data-lenh="nkh.tatCa"]').click(); await new Promise(z=>setTimeout(z, 80)); const tat0 = document.querySelectorAll('#nkh-tat .nkh-o').length;
   const t = document.getElementById('nkh-tim'); t.value = 'so sach'; t.dispatchEvent(new Event('input', {bubbles:true})); const tim = document.querySelectorAll('#nkh-tat .nkh-o').length;
   t.value = ''; t.dispatchEvent(new Event('input', {bubbles:true})); const s = document.querySelector('#nkh-tat').parentNode.querySelector('select[data-a1="loai"]'); s.value = 'Giao ban PGD'; s.dispatchEvent(new Event('change', {bubbles:true}));
   const loc = Array.from(document.querySelectorAll('#nkh-tat .nkh-o')).map(x=>x.querySelector('.nkh-loai').textContent); NKH.L = {q:'', loai:''}; dongHop();
   return {chu, soNgay, tat0, tim, loc, id2}; }, r2);
 ok('④ danh sách ngày: giờ · loại · dòng đầu nội dung · 📍 địa bàn · ☑ số việc; 📚 Tất cả: tìm chữ không dấu, lọc loại', /Họp tổ TK&VV/.test(r4.chu) && /Kiểm tra sổ sách tổ/.test(r4.chu) && /📍/.test(r4.chu) && /☑ 0\/1/.test(r4.chu) && r4.soNgay===2 && r4.tat0===2 && r4.tim===1 && r4.loc.join()==='Giao ban PGD', JSON.stringify(r4));
 /* ⑤ ⚙ sửa loại họp */
 const r5 = await p.evaluate(async(a)=>{ NKH.mo(a.id); await new Promise(z=>setTimeout(z, 50)); document.querySelector('[data-lenh="nkh.suaLoai"]').click(); await new Promise(z=>setTimeout(z, 50));
   document.getElementById('nkh-loai').value = 'Họp tổ TK&VV\nHọp chi bộ\nHọp tổ TK&VV\n\nKhác'; document.querySelector('[data-lenh="nkh.luuLoai"]').click(); await new Promise(z=>setTimeout(z, 80));
   const opt = Array.from(document.querySelectorAll('#nkh-hop select[data-a1="loai"] option')).map(x=>x.textContent), luu = JSON.stringify(D.cauHinh.hopLoai), coLai = ntTim(a.id).hop.loai;
   D.cauHinh.hopLoai = null; dongHop(); return {opt, luu, coLai, mac:NKH.loai().join('|')}; }, r2);
 ok('⑤ ⚙ cạnh ô Loại → sửa danh sách (mỗi dòng 1 loại, bỏ trùng / dòng trống) → lưu D.cauHinh.hopLoai, ô chọn đổi ngay; trống → mặc định', r5.luu==='["Họp tổ TK&VV","Họp chi bộ","Khác"]' && r5.opt.join('|')==='Họp tổ TK&VV|Họp chi bộ|Khác' && r5.coLai==='Họp tổ TK&VV' && r5.mac==='Giao ban PGD|Họp tổ TK&VV|Làm việc với xã|Làm việc với Hội|Khác', JSON.stringify(r5));
 /* ⑥ in · ⑦ Note màu / xóa */
 const r6 = await p.evaluate(async(a)=>{ const h = NKH.inHTML(ntTim(a.id));
   ntDatChe('note'); await new Promise(z=>setTimeout(z, 50)); const luoi = (document.getElementById('nt-luoi') || {}).textContent || '';
   ntDatChe('hop'); NKH.mo(a.id); await new Promise(z=>setTimeout(z, 50)); document.querySelector('[data-lenh="nkh.xoa"]').click(); await new Promise(z=>setTimeout(z, 100));
   const conLai = !!ntTim(a.id), rac = ntData().noteXoa.some(x=>x.id===a.id); ntDatChe('don');
   return {inOk:/NHẬT KÝ CUỘC HỌP/.test(h) && /Kiểm tra sổ sách tổ/.test(h) && /Chủ trì:<\/b> CBTD/.test(h) && /Thu lãi tồn hộ A — hạn 20\/12\/2026/.test(h) && /<\/body>/.test(h), luoiCoHop:/Kiểm tra sổ sách tổ/.test(luoi), conLai, rac}; }, r2);
 ok('⑥ 🖨 In biên bản: tiêu đề, thời gian, địa điểm, chủ trì, nội dung, kết luận kèm hạn (khuôn in chung)', r6.inOk, JSON.stringify(r6));
 ok('⑦ cuộc họp không lẫn vào lưới Note màu; 🗑 Xóa → vào thùng rác (noteXoa)', !r6.luoiCoHop && !r6.conLai && r6.rac, JSON.stringify(r6));
 /* ⑧ 3.652 (anh 12/12 "hoàn chỉnh chức năng họp" → "code và làm theo em"): theo dõi việc giao · Cần xử lý · mẫu theo loại · thành phần gợi ý · lịch 📓 · in kèm ảnh + chỗ ký · lọc Tất cả theo tổ / quá hạn */
 const r8 = await p.evaluate(async(x)=>{ const iso = LICH.chon; ntDatChe('hop');
   NKH.moi(iso); const id = NKH.id, m = ntTim(id); m.hop.loai = 'Họp tổ TK&VV'; m.hop.thanhPhan = ''; m.hop.to = x.tA.ma; m.hop.xa = x.tA.xa || '';
   m.hop.kl = [{id:'k1', nd:'Việc quá hạn', han:'2020-01-01', todo:''}, {id:'k2', nd:'Việc sẽ xong', han:'2099-01-01', todo:''}, {id:'k3', nd:'Việc đang làm', han:'2099-02-01', todo:''}];
   NKH.mo(id); await new Promise(z=>setTimeout(z, 50)); document.querySelector('[data-lenh="nkh.todo"][data-a1="k2"]').click(); await new Promise(z=>setTimeout(z, 50));
   const d2 = ntTim(ntTim(id).hop.kl[1].todo); d2.xong = new Date().toISOString(); NKH.mo(id); await new Promise(z=>setTimeout(z, 50));
   const tt = Array.from(document.querySelectorAll('#nkh-hop .nkh-tt')).map(e=>e.textContent);
   /* mẫu */ const coMau = !!document.querySelector('[data-lenh="nkh.chenMau"]'); ntTim(id).nd = 'Ghi trước'; document.querySelector('[data-lenh="nkh.chenMau"]').click(); await new Promise(z=>setTimeout(z, 50)); const nd = ntTim(id).nd;
   /* thành phần gợi ý từ cuộc họp khác */ NKH.moi(iso); const id2 = NKH.id; ntTim(id2).hop.thanhPhan = 'Tổ trưởng, Hội ND xã'; NKH.mo(id);
   const chip = Array.from(document.querySelectorAll('#nkh-hop .nkh-chip')).map(e=>e.getAttribute('data-a1')); document.querySelector('#nkh-hop .nkh-chip[data-a1="Hội ND xã"]').click(); await new Promise(z=>setTimeout(z, 50)); const tp = ntTim(id).hop.thanhPhan;
   dongHop(); veLich(); await new Promise(z=>setTimeout(z, 50));
   const dong = Array.from(document.querySelectorAll('.nkh-o')).map(e=>e.textContent).find(t=>/Ghi trước/.test(t)) || '', lich = !!document.querySelector('.lc-o[data-iso="'+iso+'"] .lc-hop');
   ve(); await new Promise(z=>setTimeout(z, 100)); const cxl = Array.from(document.querySelectorAll('.gon-chip')).map(e=>e.textContent).join('|');
   /* in */ ntTim(id).dinh = [{k:'rieng', id:'a1', ten:'a.jpg', anh:true, co:10}]; const lnd = window.layNoiDung; window.layNoiDung = ()=>Promise.resolve(new Blob(['xx'], {type:'image/jpeg'}));
   const ib = window.inBlob; let inH = ''; window.inBlob = (b)=>b.text().then(t=>{ inH = t; }); NKH.id = id; await NKH.in(); await new Promise(z=>setTimeout(z, 100)); window.inBlob = ib; window.layNoiDung = lnd; ntTim(id).dinh = [];
   /* lọc Tất cả */ NKH.L = {q:'', loai:'', qh:''}; NKH.LS = {xa:'', diem:'', hoi:'', ma:'', q:'', i:0}; NKH.tatCa(); await new Promise(z=>setTimeout(z, 50));
   const tat0 = document.querySelectorAll('#nkh-tat .nkh-o').length; document.querySelector('[data-lenh="nkh.locQH"]').click(); const tatQH = document.querySelectorAll('#nkh-tat .nkh-o').length; document.querySelector('[data-lenh="nkh.locQH"]').click();
   GCDB.chonTo('nkhl', x.tA.ma); await new Promise(z=>setTimeout(z, 50)); const tatTo = document.querySelectorAll('#nkh-tat .nkh-o').length; dongHop(); NKH.LS = {xa:'', diem:'', hoi:'', ma:'', q:'', i:0};
   return {tt, coMau, nd, chip, tp, dong, lich, cxl, inAnh:/<img src="data:image\/jpeg/.test(inH), inKy:/CHỦ TRÌ/.test(inH) && /THƯ KÝ/.test(inH), tat0, tatQH, tatTo}; }, r1);
 ok('⑧ việc giao: ✓ xong (tick ở TO-DO) · ⏰ quá hạn · đang làm; danh sách ghi ☑ xong/tổng và ⏰; Cần xử lý ở Hôm nay có "📓 … việc giao quá hạn"', r8.tt.join()==='⏰ quá hạn,✓ xong,đang làm' && /☑ 1\/3/.test(r8.dong) && /⏰ 1/.test(r8.dong) && /📓 \d+ việc giao quá hạn/.test(r8.cxl), JSON.stringify(r8));
 ok('⑧ 📋 Chèn mẫu theo loại (nối sau phần đã ghi); thành phần gợi ý từ cuộc họp trước, bấm để thêm; lịch có dấu 📓', r8.coMau && /^Ghi trước\n\n1\. Tình hình hoạt động của tổ:/.test(r8.nd) && r8.chip.indexOf('Hội ND xã')>=0 && r8.tp==='Hội ND xã' && r8.lich, JSON.stringify({nd:r8.nd, chip:r8.chip, tp:r8.tp, lich:r8.lich}));
 ok('⑧ In biên bản kèm ảnh + chỗ ký Thư ký / Chủ trì; 📚 Tất cả lọc ⏰ có việc quá hạn và theo tổ', r8.inAnh && r8.inKy && r8.tatQH>=1 && r8.tatQH<r8.tat0 && r8.tatTo>=1 && r8.tatTo<r8.tat0, JSON.stringify(r8));
 o.forEach(x=>console.log(x)); if(loi.length) console.log('LỖI TRANG:', loi.slice(0,3).join(' | '));
 const sai = o.filter(x=>x.startsWith('✗')).length + (loi.length ? 1 : 0); console.log(sai ? '✗ '+sai+' sai' : '✓ t452 đạt hết');
 await b.close(); process.exit(sai ? 1 : 0); })();
