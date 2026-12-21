// t427 (3.579 — anh 01/12 "khôi phục chức năng ma trận … nạp sẵn file PDF … mở coi và đối chiếu luôn cho nhanh, ban đầu lưu KQGD làm chuẩn" · "đưa vào các file với tên do máy xuất ra,
//   app nạp vào và đổi tên lưu logic" → "code ma trận"): 🗂 Ma trận PDF (js/99i MTP). Dữ liệu GIẢ gianho31 + PDF KQGD dựng bằng pdf-lib (như t418).
//   Ý: mục 🗂 Ma trận PDF ở nhóm Tủ tài liệu · Nạp nhiều file: xem trước "tên máy xuất → tên chuẩn KQGD_<tên điểm Mẫu 31>_<ngày>.pdf (3.584 bỏ mã) · điểm · ngày · Mới", PDF lạ báo lỗi ·
//   Ghi → kho; ô tháng 8 của điểm có 2 ngày (2 file theo ngày GD) · nạp lại cùng file → "Trùng" · bấm ngày → xem PDF trong app (blob), hiện tên máy xuất ·
//   📊 Đối chiếu → Sao kê báo cáo kqgd31 kỳ tháng 8 · 3.581 CLT02 (xã × tháng, ô T / ĐK) · rút js/99i → mất mục, app chạy như cũ.
const { chromium } = require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
const fs=require('fs'), path=require('path'), G=path.resolve(__dirname,'..');
(async()=>{ const b=await chromium.launch(); const o=[], loi=[]; const ok=(t,d,c)=>o.push((d?'✓ ':'✗ ')+t+(c!==undefined&&!d?' — '+c:''));
 const dir = path.join(__dirname,'gianho31'); const files = fs.readdirSync(dir).map(n=>({n, b:fs.readFileSync(path.join(dir,n)).toString('base64')}));
 const mo = async (rut)=>{ const p = await (await b.newContext({viewport:{width:1366, height:800}})).newPage(); p.on('pageerror', e=>loi.push(e.message));
   await p.route(/accounts\.google|apis\.google/, r=>r.abort()); if(rut) await p.route(/99i-ma-tran-pdf\.js/, r=>r.fulfill({status:200, contentType:'text/javascript', body:''}));
   await require('./tv.js')(p); await p.goto('file://'+G+'/index.html'); await p.waitForTimeout(1500);
   await p.evaluate(async(files)=>{ await xongTV; D.cauHinh.daXemMoi = CO_GI_MOI.ban; try{dongHop()}catch(e){} window.SL_KHONG_TU_KIEM = 1;
     for(const f of files){ const s=atob(f.b), u=new Uint8Array(s.length); for(let i=0;i<s.length;i++) u[i]=s.charCodeAt(i); const kq = await slDocFile(new File([u], f.n)); if(!kq.loi && kq.ky) try{ await slGhi(kq); }catch(e){} }
     const ky = '2026-08'; kyChungDoi(ky); D.cauHinh.slTab = 'sk'; doiNgan(7); const C = skCH(); C.ky = ky; C.xa = ''; C.diem = ''; C.hoi = ''; C.to = ''; veSaoKe();
     for(let i=0;i<80 && !(SK_K && SK_K.ky===ky);i++) await new Promise(z=>setTimeout(z, 250));
     window.taoPDF = async (dong)=>{ const pdf = await PDFLib.PDFDocument.create(), f = await pdf.embedFont(PDFLib.StandardFonts.Helvetica), pg = pdf.addPage([1000, 600]);
       dong.forEach(d=>{ const sz = d.sz || 7, x = d.r!=null ? d.r-f.widthOfTextAtSize(d.s, sz) : d.x; pg.drawText(d.s, {x, y:600-d.y, size:sz, font:f}); }); return new Uint8Array(await pdf.save()); };
     /* KQGD giả điểm Gia Lộc: 1 dòng Hội + dòng Cộng, ngày giao dịch tháng/ngày/năm */
     window.kqgd = async (ngay)=>taoPDF([{s:'KET QUA GIAO DICH TAI DIEM GIAO DICH GIA LOC XA GIA LOC', x:300, y:40, sz:11}, {s:'Mau so: 13/GDX', x:850, y:20}, {s:'Ngay giao dich :'+ngay, x:420, y:60}, {s:'Don vi: nghin dong', x:850, y:60},
       {s:'0', x:20, y:120}, {s:'HOI NONG DAN', x:40, y:120}, {s:'12', r:185, y:120}, {s:'500.000', r:370, y:120}, {s:'100', x:20, y:140}, {s:'Cong', x:40, y:140}, {s:'12', r:185, y:140}, {s:'500.000', r:370, y:140}]);
   }, files);
   return p; };
 const p = await mo(false);
 /* 1. lối vào */
 let r = await p.evaluate(()=>{ const g = DH_NHOM.find(n=>n.g==='tu'); return {co:typeof MTP==='object' && !!MTP.mo1, nhom:g && g.con.indexOf('mtp')>=0, muc:!!dhMuc('mtp')}; });
 ok('mục 🗂 Ma trận PDF ở nhóm Tủ tài liệu (thanh bên)', r.co && r.nhom && r.muc, JSON.stringify(r));
 /* 2. nạp nhiều file — tên máy xuất */
 r = await p.evaluate(async()=>{ const a = await kqgd('08/31/2026'), c = await kqgd('08/15/2026'), la = await taoPDF([{s:'BANG KE GI DO', x:100, y:50}]);
   window.F1 = new File([a], 'rptKQGD_20260901_093512.pdf'); MTP.mo1(); MTP.doc([F1, new File([c], 'KQGD_Gia_Loc_2026_08_15.pdf'), new File([la], 'abc.pdf')]);
   for(let i=0;i<100 && !document.querySelector('.mtp-xt tbody tr');i++) await new Promise(z=>setTimeout(z, 100));
   return [...document.querySelectorAll('.mtp-xt tbody tr')].map(tr=>[...tr.cells].map(td=>td.textContent.trim())); });
 ok('xem trước: tên máy xuất → tên chuẩn KQGD_<tên điểm Mẫu 31>_<ngày>.pdf (3.584 bỏ mã) · điểm · ngày · Mới', r.length===3 && r[0][1]==='rptKQGD_20260901_093512.pdf' && r[0][2]==='KQGD_GiaLoc_2026-08-31.pdf' && /Gia L[oộ]c/i.test(r[0][3]) && r[0][4]==='31/08/2026' && /^Mới/.test(r[0][5]) && r[1][2]==='KQGD_GiaLoc_2026-08-15.pdf' && r[1][1]==='KQGD_Gia_Loc_2026_08_15.pdf', JSON.stringify(r));
 ok('3.583 tên máy xuất ghi ngày khác ngày trong file → ⚠ báo (lưu theo ngày trong file); tên cùng ngày → không báo', /Tên file ghi ngày 01\/09\/2026, trong file là ngày giao dịch 31\/08\/2026/.test(r[0][5]) && !/Tên file ghi ngày/.test(r[1][5]), JSON.stringify([r[0][5], r[1][5]]));
 { const k = await p.evaluate(()=>['Phường Gò Dầu','Xã Truông Mít','Thị trấn Gò Dầu','Gia Lộc 2','Điểm giao dịch xã Phước Trạch'].map(x=>KQPDF.tenKD(x)).join()); ok('3.585 tên điểm trong tên file bỏ Xã / Phường / Thị trấn / Điểm giao dịch đầu tên', k==='GoDau,TruongMit,GoDau,GiaLoc2,PhuocTrach', k); }
 { const x = await p.evaluate(()=>[slNgayXuat('MAU31_31-04-2026.xlsx', '2026-04-30'), slNgayXuat('Mau31_xuat_08-05-2026.xlsx', '2026-04-30'), MTP.ngayTen('KQGD_31_04_2026.pdf'), MTP.ngayTen('KQGD_2026_02_28.pdf')].join('|'));
   ok('3.591 ngày trong tên file chỉ nhận ngày có thật (31/04 bỏ qua; 08/05 vẫn là ngày xuất)', x==='|2026-05-08||2026-02-28', x); }
 ok('PDF không phải KQGD → báo lỗi, không có ô tích', r[2] && r[2][2]==='—' && /không phải KQGD/i.test(r[2][5]), JSON.stringify(r[2]));
 /* 3. ghi → ma trận */
 r = await p.evaluate(async()=>{ document.querySelector('[data-lenh="mtp.ghi"]').click(); for(let i=0;i<100 && !document.querySelector('.mtp-bang tbody tr');i++) await new Promise(z=>setTimeout(z, 100)); await new Promise(z=>setTimeout(z, 200));
   const kho = KQPDF.dsBang('kqgd_TXN0543405').map(e=>e.ky).sort(), soLieu = KHO.dsBang('kqgd_TXN0543405').length, tr = [...document.querySelectorAll('.mtp-bang tbody tr')].find(t=>t.dataset.ma==='TXN0543405');
   return {kho, ngay:tr ? [...tr.cells[9].querySelectorAll('.mtp-ngay')].map(x=>x.textContent) : null, ten:KQPDF.dsBang('kqgd_TXN0543405').map(e=>e.tenFile), soLieu, kp:KPDF.ds(e=>e.loai==='kqgd_TXN0543405').length}; });
 ok('Ghi → kho 2 file (3.596: kho riêng Ma trận PDF, KHÔNG vào kho Số liệu); ô T8 của điểm Gia Lộc có 2 ngày giao dịch (15, 31)', r.kho.join()==='2026-08-15,2026-08-31' && r.kp===2 && r.soLieu===0 && r.ngay && r.ngay.join()==='15,31', JSON.stringify(r));
 /* 3.596 chuyển 1 lần: ô KQGD cũ ở kho Số liệu → kho riêng, PDF trên Drive dời thư mục + đổi tên chuẩn, ô bỏ khỏi kho Số liệu */
 r = await p.evaluate(async()=>{ const kq = await slDocFile(new File([F1], 'rptKQGD_cu.pdf')); kq.ky = '2026-07-20'; kq.ngay = '2026-07-20'; await slGhi(kq);
   const k = slKhoa(kq.loai, kq.ky); SLM.bang[k].goc = 'GOC1'; SLM.bang[k].dl = 'DL1'; const truoc = !!SLM.bang[k];
   const goi = [], xoa = [], cu = {c:window.coTheNoiDrive, g:window.goiDrive, b:window.baoDamDuong, x:window.xoaFileDrive, s:DR.sanSang};
   window.coTheNoiDrive = ()=>true; DR.sanSang = true; window.baoDamDuong = d=>Promise.resolve('TM_MOI');
   window.goiDrive = (u, o)=>{ goi.push([u, o && o.body || '']); return Promise.resolve(/fields=parents/.test(u) ? {parents:['TM_CU']} : {id:'GOC1'}); };
   window.xoaFileDrive = id=>{ xoa.push(id); return Promise.resolve(); };
   const n = await KPDF.chuyen();
   Object.assign(window, {coTheNoiDrive:cu.c, goiDrive:cu.g, baoDamDuong:cu.b, xoaFileDrive:cu.x}); DR.sanSang = cu.s;
   const e = KPDF.bang(kq.loai, kq.ky), b = await KPDF.docBang(kq.loai, kq.ky), patch = goi.find(x=>/addParents=TM_MOI&removeParents=TM_CU/.test(x[0]));
   const mtp = !!MTP.bang(kq.loai, kq.ky); delete KPDF.S.muc[KPDF.khoa(kq.loai, kq.ky)];   /* dọn để các phép sau đếm như cũ */
   return {truoc, n, conSL:!!SLM.bang[k], xoaDau:!!SLM.xoa[k], id:e && e.id, dong:b ? slMoBang(b).length : 0, soDong:e && e.soDong, ten:patch ? JSON.parse(patch[1]).name : '', xoa, mtp}; });
 ok('3.596 chuyển 1 lần: ô KQGD ở kho Số liệu → kho riêng (đủ bảng), PDF dời thư mục Ma trận PDF + tên chuẩn, bỏ khỏi kho Số liệu (dấu xóa), bảng đọc nhanh cũ vào Thùng rác Drive; ma trận vẫn thấy', r.truoc && r.n===1 && !r.conSL && r.xoaDau && r.id==='GOC1' && r.dong>0 && r.dong===r.soDong && /^KQGD_.*_2026-07-20\.pdf$/.test(r.ten) && r.xoa.join()==='DL1' && r.mtp, JSON.stringify(r));
 r = await p.evaluate(async()=>{ document.querySelectorAll('.mtp-xt').forEach(x=>x.remove());   /* 3.605: ma trận là tab — hộp xem trước cũ đã đóng còn nằm ẩn trong DOM */
   MTP.doc([F1]); for(let i=0;i<100 && !document.querySelector('.mtp-xt tbody tr');i++) await new Promise(z=>setTimeout(z, 100));
   const c = [...document.querySelector('.mtp-xt tbody tr').cells].map(td=>td.textContent.trim()); return {c, tich:document.querySelectorAll('.mtp-tich').length}; });
 ok('nạp lại cùng file → "Trùng nội dung", không ghi', /Trùng/.test(r.c[5]) && r.tich===0, JSON.stringify(r));
 /* 4. xem PDF + đối chiếu */
 r = await p.evaluate(async()=>{ MTP.mo1(); await new Promise(z=>setTimeout(z, 200)); [...document.querySelectorAll('.mtp-ngay')].find(x=>x.textContent==='31').click();
   for(let i=0;i<50 && !document.querySelector('#mtp-xem iframe');i++) await new Promise(z=>setTimeout(z, 100));
   const f = document.querySelector('#mtp-xem iframe'); const d = document.querySelector('.mtp-dau-ten'); return {src:f ? f.src.slice(0, 5) : '', tit:d ? d.textContent : '', phu:d ? d.getAttribute('title') : ''}; });   /* 3.631: đầu khung 1 hàng — tên máy xuất ở chữ rê chuột */
 ok('bấm ngày 31 → xem PDF ngay trong app (bản gốc trong máy), hiện tên chuẩn + tên máy xuất', r.src==='blob:' && /KQGD_GiaLoc_2026-08-31\.pdf/.test(r.tit) && /rptKQGD_20260901_093512\.pdf/.test(r.phu), JSON.stringify(r));
 r = await p.evaluate(async()=>{ document.querySelector('[data-lenh="mtp.dc"]').click(); await new Promise(z=>setTimeout(z, 800)); const C = skCH(); return {bc:Object.keys(C.bc).join(), ky:C.ky, tab:D.cauHinh.slTab, ngan:nganHienTai}; });
 ok('📊 Đối chiếu → Sao kê, báo cáo kqgd31, kỳ Mẫu 31 tháng 8', r.bc==='kqgd31' && r.ky==='2026-08' && r.tab==='sk' && r.ngan===7, JSON.stringify(r));
 /* 5. 3.581 CLT02: hàng = xã, ô T / ĐK theo tháng của kỳ */
 r = await p.evaluate(async()=>{ const ky = '2026-08', K = SK_K, ds = KHO.dsToKy(K).filter(t=>t && !t.trucTiep && t.tenXa && t.ten), xa = ds[0].tenXa, cua = ds.filter(t=>t.tenXa===xa).slice(0, 3);
   const dung = (loai)=>{ const A = [], dong = (cells)=>{ const r = []; Object.keys(cells).forEach(i=>{ r[+i] = cells[i]; }); A.push(r); };
     dong({22:'Mẫu số 02/CLT'}); dong({0:'BIỂU TỔNG HỢP KẾT QUẢ ĐÁNH GIÁ CHẤT LƯỢNG HOẠT ĐỘNG UỶ NHIỆM CỦA TỔ TK&VV  TẠI XÃ/PHƯỜNG '+xa.toUpperCase()});
     dong({3:loai==='T' ? 'Tháng 08/2026' : 'Từ 01/01/2026 đến 31/08/2026'}); dong({0:'STT'}); dong({5:'Tốt', 6:'Khá', 7:'TB', 8:'Yếu', 11:'Tiêu chí'});
     const so = {}; [[0,1],[2,2],[5,3],[6,4],[7,5],[8,6],[11,7],[12,8],[14,9],[15,10],[16,11],[19,12],[21,13],[23,14],[24,15],[27,16]].forEach(([c, n])=>{ so[c] = String(n); }); dong(so);
     dong({0:'I', 2:'Hội nông dân', 5:'1'}); cua.forEach((t, i)=>dong({0:String(i+1), 2:t.ten, 5:'x', 11:'92,00', 12:'20,00', 14:'15,00', 15:'12,57', 16:'1,00', 19:'30,00'})); dong({2:'Tổng cộng', 5:String(cua.length), 11:'276,00'});
     const ws = XLSX.utils.aoa_to_sheet(A), wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, ws, 'CLT02_VB3986'); return new Uint8Array(XLSX.write(wb, {type:'array', bookType:'xlsx'})); };
   MTP.doc([new File([dung('T')], 'CLT02_xuat_may_01.xlsx'), new File([dung('DK')], 'CLT02_xuat_may_02.xlsx')]);
   for(let i=0;i<100 && !document.querySelector('.mtp-xt tbody tr');i++) await new Promise(z=>setTimeout(z, 100));
   const xt = [...document.querySelectorAll('.mtp-xt tbody tr')].map(tr=>[...tr.cells].map(td=>td.textContent.trim()));
   document.querySelector('[data-lenh="mtp.ghi"]').click(); for(let i=0;i<100 && !document.querySelector('.mtp-bang tbody tr');i++) await new Promise(z=>setTimeout(z, 100)); await new Promise(z=>setTimeout(z, 300));
   const bat = (document.querySelector('[data-lenh="mtp.loai"].bat')||{}).textContent, ma = CLT.ma(xa), tr = [...document.querySelectorAll('.mtp-bang tbody tr')].find(t=>t.dataset.ma===ma);
   const nut = tr ? [...tr.cells[9].querySelectorAll('.mtp-doi button.co')].map(x=>x.textContent) : null;   /* 3.608: viên đôi T │ ĐK */
   if(tr) tr.cells[9].querySelector('.mtp-doi button.co').click(); for(let i=0;i<50 && !/Excel|iframe/.test((document.getElementById('mtp-xem')||{}).innerHTML||'');i++) await new Promise(z=>setTimeout(z, 100));
   return {xt, bat, nut, ma, xem:(document.getElementById('mtp-xem')||{}).textContent, dc:!!document.querySelector('[data-lenh="mtp.dc"]')}; });
 ok('3.581 CLT02: xem trước tên chuẩn CLT02T_<xã>_<ngày> / CLT02DK_<xã>_<ngày>, Mới', r.xt.length===2 && r.xt[0][2]==='CLT02T_'+r.ma+'_2026-08-31.xlsx' && r.xt[1][2]==='CLT02DK_'+r.ma+'_2026-08-31.xlsx' && /^Mới/.test(r.xt[0][5]), JSON.stringify(r.xt));
 ok('3.581 CLT02: sau ghi ma trận chuyển loại CLT02, hàng xã, ô T8 có T + ĐK; file Excel → báo tải, không có nút đối chiếu', /^CLT02/.test(r.bat) && r.nut && r.nut.join()==='T,ĐK' && /File Excel/.test(r.xem) && !r.dc, JSON.stringify(r));
 /* 3.610 📋 Bảng số liệu CLT02 */
 r = await p.evaluate(async()=>{ const rows = SOPDF.clt(MTP.dsTo31(), ''), n = KPDF.ds(e=>/^clt(T|DK)_/.test(e.loai)).reduce((s, e)=>s+KPDF.dong(e).length, 0);
   MTP.lk = 'clt'; MTP.nam = '2026'; MTP.xem = 'bang'; MTP.mo1(); await new Promise(z=>setTimeout(z, 300));
   MTP.bangTh = 'all'; MTP.mo1(); await new Promise(z=>setTimeout(z, 300)); const tr = document.querySelectorAll('#tr7 .mtp-sl tbody tr:not(.mtp-file)').length, th = [...document.querySelectorAll('#tr7 .mtp-sl thead th')].map(x=>x.textContent).join('|'), loai = [...new Set(rows.map(x=>x.loai))].join(), fd = [...document.querySelectorAll('#tr7 .mtp-sl tr.mtp-file')].map(x=>x.textContent).join('|'); MTP.bangTh = undefined;
   MTP.xem = 'mt'; MTP.lk = 'kqgd'; return {rows:rows.length, n, tr, th, loai, khop:rows.filter(x=>x.mato).length, fd}; });
 ok('3.610 Ma trận PDF › CLT02 › 📋 Bảng số liệu: mọi dòng tổ của các file (tháng + định kỳ), cột Tháng · Loại · Xã · Hội · Tổ trưởng · Mã tổ · Điểm GD · Xếp loại · Điểm', r.rows===r.n && r.tr===r.n && r.n>0 && /STT\|Hội\|Tổ trưởng\|Mã tổ \(Mẫu 31\)\|Điểm GD\|Tốt\|Khá/.test(r.th) && /CLT02 THÁNG \d\d\/\d{4} — /.test(r.fd) && /CLT02 ĐỊNH KỲ \d\d\/\d\d\/\d{4} – \d\d\/\d\d\/\d{4} — /.test(r.fd), JSON.stringify(r).slice(0, 900));   /* 3.611: nhóm theo file + tiêu đề cột theo mẫu */
 /* 3.612 nút vừa bấm đổi màu (anh 04/12 "khi chọn phải có đổi màu để biết") */
 r = await p.evaluate(async()=>{ MTP.lk = 'clt'; MTP.xem = 'mt'; MTP.mo1(); await new Promise(z=>setTimeout(z, 200)); const b = document.querySelector('.mtp-bang .mtp-doi button.co'); b.click(); await new Promise(z=>setTimeout(z, 200));
   const dangNgay = b.classList.contains('dang'); dongHop(); MTP.mo1(); await new Promise(z=>setTimeout(z, 200)); const sau = document.querySelectorAll('.mtp-bang .mtp-doi .dang').length; MTP.lk = 'kqgd'; return {dangNgay, sau}; });
 ok('3.612 viên T │ ĐK: nửa vừa bấm đổi màu ngay, vẽ lại tab vẫn giữ (1 nút)', r.dangNgay && r.sau===1, JSON.stringify(r));
 /* 3.611 đọc lại 1 lần file nạp trước (chưa có tiêu đề cột / đủ cột) — từ bản gốc trong máy */
 r = await p.evaluate(async()=>{ const e = KPDF.ds(x=>/^cltT_/.test(x.loai))[0], cu = JSON.stringify(e.tong.cot || null); delete e.tong.cot; const b0 = e.b;
   const n = await KPDF.docLai(), e2 = KPDF.bang(e.loai, e.ky), dong = KPDF.dong(e2)[0] || {};
   return {n, cot:!!(e2.tong && e2.tong.cot), cu, giu:e2.b!==b0, c7:dong.c7!==undefined, lan2:await KPDF.docLai()}; });
 ok('3.611 file nạp trước chưa có tiêu đề cột → app tự đọc lại 1 lần từ bản gốc (đủ cột c3…c16 + tiêu đề), lần sau không đọc nữa', r.n>=1 && r.cot && r.c7 && r.lan2===0, JSON.stringify(r));
 /* 3.608 viên đôi: thứ tự T │ ĐK cố định dù file ĐK ghi trước; thiếu 1 nửa → nửa mờ bấm để nạp */
 r = await p.evaluate(async()=>{ const ma = MTP.LOAI.find(x=>x.k==='clt'); MTP.lk = 'clt'; MTP.mo1(); await new Promise(z=>setTimeout(z, 200));
   const o = [...document.querySelectorAll('.mtp-bang .mtp-doi')].map(sp=>[...sp.querySelectorAll('button')].map(b=>b.className.replace(' dang', '')+':'+b.textContent).join('|'));
   const dsT = KPDF.ds(e=>/^cltT_/.test(e.loai))[0]; const tam = dsT; delete KPDF.S.muc[KPDF.khoa(tam.loai, tam.ky)]; MTP.mo1(); await new Promise(z=>setTimeout(z, 200));
   const thieu = [...document.querySelectorAll('.mtp-bang .mtp-doi')].map(sp=>[...sp.querySelectorAll('button')].map(b=>b.className.replace(' dang', '')+':'+b.textContent+':'+(b.dataset.lenh||'')).join('|'));
   KPDF.S.muc[KPDF.khoa(tam.loai, tam.ky)] = tam; MTP.mo1(); MTP.lk = 'kqgd'; return {o, thieu, hang:document.querySelectorAll('.mtp-bang .mtp-o .mtp-ngay').length}; });
 ok('3.608 CLT02 ô = viên đôi T │ ĐK, T luôn trái; thiếu T → nửa T mờ bấm để nạp (mtp.chon), ĐK vẫn xem được', r.o.length && r.o.every(x=>x==='co:T|co:ĐK') && r.thieu.some(x=>x==='thieu:T:mtp.chon|co:ĐK:mtp.mo'), JSON.stringify(r));
 /* 3.607 A9b: CLT02 ở kho riêng, không vào kho Số liệu; vẫn vào bộ số liệu kỳ (thẻ tổ / phiếu phiên / CT180 đọc qua CLT.cua) */
 r = await p.evaluate(async()=>{ const kp = KPDF.ds(e=>/^clt(T|DK)_/.test(e.loai)), sl = KHO.dsBang().filter(e=>/^clt(T|DK)_/.test(e.loai)).length;
   const e = kp.find(x=>/^cltT_/.test(x.loai)); if(!e) return {kp:kp.length, sl};
   KHO.boXoa('2026-08'); const B = await slBo('2026-08'); const rows = kcBang(B, e.loai) || [];
   const K = await KHO.nap('2026-08'), to = KHO.dsToKy(K).find(t=>t && !t.trucTiep && CLT.cua(t, K.B));
   return {kp:kp.length, sl, dong:rows.length, nguon:B.nguon[e.loai], thu:MTP.trangThai ? 1 : 0, cua:!!to, thuMuc:KPDF.thuMucLoai(e).replace(/^.*\/Ma trận PDF\//, '')}; });
 ok('3.607 CLT02 lưu ở kho riêng Ma trận PDF (không vào kho Số liệu), thư mục CLT02/<năm>; bộ số liệu T8 vẫn có bảng CLT02 → thẻ tổ ghép được xếp loại', r.kp===2 && r.sl===0 && r.dong>0 && r.nguon==='2026-08' && r.cua && r.thuMuc==='CLT02/2026', JSON.stringify(r));
 r = await p.evaluate(async()=>{ MTP.lk = 'kqgd'; MTP.mo1(); await new Promise(z=>setTimeout(z, 200)); const tab = document.querySelector('#tr7 .mtp-trang'), tr = tab ? [...tab.querySelectorAll('.mtp-bang tbody tr')].find(t=>t.dataset.ma==='TXN0543405') : null;
   const chip = [...document.querySelectorAll('#tr7 [data-lenh="mtp.loai"]')].map(b=>b.textContent.replace(/\s+/g, ' ').trim()), cong = tr ? tr.cells[2].querySelector('.mtp-them') : null;
   return {tab:!!tab, chip, x:!!(tab && tab.querySelector('[data-lenh="hop.dong"]')), cong:!!cong, hop:document.getElementById('hop').classList.contains('hien'), dang:dhDang(), nhom:dhNhomCua('mtp'), ngan:nganHienTai,
     ben:!!document.querySelector('#thanh-ben [data-a2="mtp"].bat, #thanh-ben .bat[data-a2="mtp"], #thanh-ben [data-k="mtp"].bat')}; });
 ok('3.605 Ma trận PDF là TAB của Tủ tài liệu (không hộp nổi, không ✕): chip có số file (KQGD 2 · CLT02 2), ô tháng chưa có file có dấu +, điều hướng ở mục mtp nhóm Tủ tài liệu', r.tab && !r.x && !r.hop && r.chip.slice(0, 2).join('|')==='KQGD 2|CLT02 2' && r.cong && r.dang==='mtp' && r.nhom==='tu' && r.ngan===7, JSON.stringify(r));
 r = await p.evaluate(async()=>{ const e = KQPDF.dsBang('kqgd_TXN0543405')[0]; MTP.moFile(e.loai, e.ky); await new Promise(z=>setTimeout(z, 300)); const mo = document.getElementById('hop').classList.contains('hien');
   document.querySelector('#hop-in [data-lenh="mtp.ve"]').click(); await new Promise(z=>setTimeout(z, 300));
   return {mo, dong:!document.getElementById('hop').classList.contains('hien'), tab:!!document.querySelector('#tr7 .mtp-trang .mtp-bang')}; });
 ok('3.605 bấm ngày → hộp xem PDF; "← Ma trận" đóng hộp, về tab', r.mo && r.dong && r.tab, JSON.stringify(r));
 r = await p.evaluate(async()=>{ const u = await taoPDF([{s:'KET QUA GIAO DICH TAI DIEM GIAO DICH DIEM CU XA GIA LOC', x:300, y:40, sz:11}, {s:'Mau so: 13/GDX', x:850, y:20}, {s:'Ngay giao dich :03/12/2026', x:420, y:60},
     {s:'0', x:20, y:120}, {s:'HOI NONG DAN', x:40, y:120}, {s:'12', r:185, y:120}, {s:'500.000', r:370, y:120}, {s:'100', x:20, y:140}, {s:'Cong', x:40, y:140}, {s:'500.000', r:370, y:140}]);
   const k = await slDocFile(new File([u], 'cu.pdf')); await slGhi(k); MTP.lk = 'kqgd'; MTP.nam = '2026'; MTP.mo1(); await new Promise(z=>setTimeout(z, 200));
   const rows = [...document.querySelectorAll('.mtp-bang tbody tr')], i = rows.findIndex(t=>t.dataset.ma===k.loai.slice(5)), tr = rows[i]; let g = ''; for(let j=i;j>=0;j--) if(rows[j].classList.contains('mtp-xa')){ g = rows[j].textContent; break; }
   const ket = {nhom:g, nhan:tr ? (tr.querySelector('.nh-xam')||{}).textContent : null, cong4:tr ? !!tr.cells[5].querySelector('.mtp-them') : null, cong2:tr ? !!tr.cells[3].querySelector('.mtp-them') : null};
   MTP.nam = '2027'; MTP.mo1(); await new Promise(z=>setTimeout(z, 200)); ket.nam27 = !![...document.querySelectorAll('.mtp-bang tbody tr')].find(t=>t.dataset.ma===k.loai.slice(5)); MTP.nam = '2026'; dongHop(); return ket; });
 ok('3.587 điểm GD cũ (không còn trong Mẫu 31): năm 2026 nằm đúng nhóm xã, nhãn "đến T3", sau T3 không còn +; năm 2027 không hiện', /Gia L/i.test(r.nhom) && r.nhan==='đến T3' && r.cong4===false && r.cong2===true && r.nam27===false, JSON.stringify(r));
 /* 3.589 ưu tiên PDF: 1 ô = 1 file, CLT02 máy xuất cả PDF lẫn Excel cùng số liệu */
 r = await p.evaluate(async()=>{ const e = KQPDF.dsBang().find(x=>/^cltT_/.test(x.loai));   /* 3.607: CLT02 ở kho riêng Ma trận PDF */ const ky = e.ky, L = e.loai, cu = e.tenFile;
   const a = MTP.trangThai({loai:L, ky, ten:'CLT_T.pdf', hash:'khac1'}); e.tenFile = 'CLT_T.pdf'; const b = MTP.trangThai({loai:L, ky, ten:'CLT_T.xlsx', hash:'khac2'}); e.tenFile = cu;
   MTP.NAP = [{loai:L, ky, ngay:e.ngay, ten:'CLT_T.xlsx', hash:'k3', rows:[1], tong:{}}, {loai:L, ky, ngay:e.ngay, ten:'CLT_T.pdf', hash:'k4', rows:[1], tong:{}}]; MTP.xemTruoc();
   const c = [...document.querySelectorAll('.mtp-xt tbody tr')].map(tr=>tr.cells[5].textContent.trim()); MTP.NAP = []; dongHop(); return {a:a.chu, b:b.chu, c}; });
 ok('3.589 ưu tiên PDF: ô có Excel + nạp PDF → thay bằng PDF; ô có PDF + nạp Excel → bỏ qua; cùng lần nạp có cả 2 → giữ PDF', /Thay bản Excel bằng bản PDF/.test(r.a) && /đã có bản PDF/.test(r.b) && /có bản PDF cùng ô/.test(r.c[0]) && /Thay bản Excel bằng bản PDF/.test(r.c[1]), JSON.stringify(r));
 /* 3.588: loại phụ (KQGD / CLT02 / 10C) loại hẳn khỏi Nạp & KT; DS 10C nạp ở ma trận (chip 10C) */
 r = await p.evaluate(async()=>{ const wb = XLSX.utils.book_new();
   XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet([['DANH SÁCH KIỂM TRA MẪU 10C ĐÃ SCAN – TỔ TK&VV GIẢ'], ['Cập nhật: 21/11/2026. Nhận diện file scan theo mã tổ 7 số trong tên file.'], ['Điểm GD', 'Tổng số tổ', '10C cũ đã scan', '10C cũ còn thiếu', '10C mới đã scan', '10C mới còn thiếu'], ['GL', 1, 0, 1, 1, 0]]), 'Tong hop');
   XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet([['STT', 'Xã/phường', 'Điểm GD', 'Ấp/khu phố', 'Hội (sau sắp xếp)', 'Mã tổ', 'Tổ trưởng', 'Số TV 30/09', 'Sắp xếp QĐ 70', 'Tên file chuẩn (gợi ý)', '10C cũ đã scan', 'File 10C cũ', '10C mới đã scan', 'File 10C mới', 'Trang 2 ký sẵn', 'Ghi chú', 'Cần lưu ý'],
     [1, 'Xã giả', 'GL', 'Ấp giả', 'HND', '9999991', 'TỔ GIẢ', 40, 'Giữ nguyên', '10C_x.pdf', 'Chưa', '', 'Có', '10C_x.pdf', '', '', '']]), 'Danh sach kiem tra');
   const u = new Uint8Array(XLSX.write(wb, {type:'array', bookType:'xlsx'})), f10 = new File([u], 'Danh_sach_kiem_tra_10C_da_scan.xlsx');
   const luoi = (moNapSL(), await new Promise(z=>setTimeout(z, 1200)), document.querySelector('.sl-luoi')), coDong = !!luoi && /KQGD|CLT02|10C/.test(luoi.textContent);
   slDocNhieu([F1, f10]); for(let i=0;i<100 && !document.querySelector('.sl-xt-ten');i++) await new Promise(z=>setTimeout(z, 100)); await new Promise(z=>setTimeout(z, 200));
   const nap = SL_NAP.map(k=>({ten:k.ten, loi:k.loi||''})); dongHop();
   MTP.doc([f10]); for(let i=0;i<100 && !document.querySelector('.mtp-xt tbody tr');i++) await new Promise(z=>setTimeout(z, 100));
   const xt = [...document.querySelector('.mtp-xt tbody tr').cells].map(td=>td.textContent.trim()); document.querySelector('[data-lenh="mtp.ghi"]').click();
   for(let i=0;i<100 && !document.querySelector('.mtp-bang tbody tr');i++) await new Promise(z=>setTimeout(z, 100)); await new Promise(z=>setTimeout(z, 300));
   const bat = (document.querySelector('[data-lenh="mtp.loai"].bat')||{}).textContent, tr = [...document.querySelectorAll('.mtp-bang tbody tr')].find(t=>t.dataset.ma==='ds10c');
   const o = typeof M10C!=='undefined' ? M10C.ngay() : ''; dongHop(); return {coDong, nap, xt, bat, o}; });   /* 3.631 (anh bỏ bảng theo tháng ở 10C): DS đã ghi = bản mới nhất ngày 21/11 */
 ok('3.588 Nạp & KT: không còn dòng KQGD / CLT02 / 10C; nạp KQGD, DS 10C ở Nạp & KT → báo "nạp ở 🗂 Ma trận PDF", không ghi', !r.coDong && r.nap.length===2 && r.nap.every(x=>/không nạp ở Nạp & KT; nạp ở Tủ tài liệu › 🗂 Ma trận PDF/.test(x.loi)), JSON.stringify(r.nap));
 ok('3.588 chip 10C: nạp DS 10C ở ma trận (tên chuẩn DS10C_<ngày>), DS mới nhất ngày 21/11 (3.631 bỏ bảng tháng)', /^DS10C_2026-11-21/.test(r.xt[2]) && /^10C/.test(r.bat) && /21\/11\/2026/.test(r.o), JSON.stringify(r));
 /* 3.592 hộp đến → Ma trận PDF */
 r = await p.evaluate(async()=>{ const P = {Response:{ACTION:'action', DOCUMENTS:'docs'}, Action:{PICKED:'picked'}, Document:{ID:'id', NAME:'name', MIME_TYPE:'mimeType', PARENT_ID:'parentId'}};
   window.google = {picker:P}; const cuTok = window.canToken, cuF = window.fetch; window.canToken = ()=>Promise.resolve(true); DR.token = 'gia';
   window.fetch = (u)=>Promise.resolve(new Response(new Blob([F1], {type:'application/pdf'})));
   let nhan = null; KQPDF.dich = f=>{ nhan = f; }; KQPDF.daChon({action:'picked', docs:[{id:'X1', name:'KQGD_hopden.pdf', mimeType:'application/pdf', parentId:'HOP'}]});
   for(let i=0;i<50 && !nhan;i++) await new Promise(z=>setTimeout(z, 100));
   const conDich = KQPDF.dich; window.fetch = cuF; window.canToken = cuTok; delete window.google;
   MTP.mo1(); await new Promise(z=>setTimeout(z, 100)); const nut = !!document.querySelector('[data-lenh="mtp.hopDen"]'); dongHop();
   return {n:nhan ? nhan.length : 0, ten:nhan && nhan[0] ? nhan[0].name : '', conDich:conDich===null, nut}; });
 ok('3.592 ☁ Lấy từ hộp đến trong ma trận: file chọn trên Drive đi vào xem trước ma trận (không sang Nạp & KT), xong trả nơi nhận mặc định', r.n===1 && r.ten==='KQGD_hopden.pdf' && r.conDich && r.nut, JSON.stringify(r));
 /* 5. rút js/99i */
 const q = await mo(true); r = await q.evaluate(()=>({k:typeof MTP, muc:!!dhMuc('mtp'), nhom:DH_NHOM.find(n=>n.g==='tu').con.join(), kq:typeof KQPDF}));
 ok('rút js/99i: mất mục Ma trận PDF, nhóm Tủ tài liệu như cũ (3.673: có scc), KQGD PDF vẫn chạy', r.k==='undefined' && !r.muc && r.nhom==='1,5,4,scc,3' && r.kq==='object', JSON.stringify(r));
 o.forEach(x=>console.log(x)); if(loi.length) console.log('LỖI TRANG:', loi.slice(0,3).join(' | '));
 const sai = o.filter(x=>x.startsWith('✗')).length + (loi.length ? 1 : 0); console.log(sai ? '✗ '+sai+' sai' : '✓ t427 đạt hết');
 await b.close(); process.exit(sai ? 1 : 0);
})();
