// t488 (3.688 — anh 22/12: tab Văn bản trống → chạy Lập chỉ mục → khay chờ đầy file Ma trận PDF, "anh muốn bỏ nhanh") — Drive giả, dữ liệu GIẢ.
//   ① Lập chỉ mục bỏ qua thư mục kho riêng (Ma trận PDF; Số liệu, _Hệ thống như cũ) — văn bản vẫn dựng lại, khay không thêm file kho riêng
//   ② khay chờ: nút 🗑 Bỏ file kho riêng (N) → chỉ bỏ file kho riêng · ③ 🗑 Bỏ các file đang hiện (theo ô tìm) · file Drive giữ nguyên
//   ④ 🛟 Sao lưu: văn bản Lập chỉ mục dựng lại (cùng file Drive) → nhận lại đủ thông tin từ bản sao lưu, không thành 2 dòng; mục dựng lại ghi dấu xóa
const { chromium } = require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
const path=require('path'); const drive=require('./fakedrive.js')();
const o=[]; const ok=(t,d,c)=>o.push((d?'✓ ':'✗ ')+t+(c!==undefined&&!d?' — '+c:''));
(async()=>{ const b=await chromium.launch(); const loi=[];
 const ctx = await b.newContext({viewport:{width:1366,height:850}}); await ctx.route(/googleapis\.com\/(upload\/)?drive/, drive.xuLy);
 const p = await ctx.newPage(); p.on('pageerror',e=>loi.push(e.message)); await p.route(/accounts\.google|apis\.google\.com\/js/, r=>r.abort()); await require('./tv.js')(p);
 await p.goto('file://'+path.resolve(__dirname,'..','index.html')); await p.waitForTimeout(1500);
 const r = await p.evaluate(async()=>{ await xongTV; try{dongHop()}catch(e){} const w=t=>new Promise(k=>setTimeout(k,t)), out = {};
   window.coTheNoiDrive=()=>true; DR.sanSang=true; DR.online=true; DR.token='x'; DR.hetHan=Date.now()+36e5; D.cauHinh.thumuc='Tủ hồ sơ'; window.henDongBoChiMuc = ()=>{};
   const pdf = new Blob(['%PDF-1.4 gia'], {type:'application/pdf'});
   const idVB = await baoDamDuong('Tủ hồ sơ / Văn bản'), idMT = await baoDamDuong('Tủ hồ sơ / Ma trận PDF / 10C / Mau gia'), idSL = await baoDamDuong('Tủ hồ sơ / Số liệu');
   const v1 = await sxTaiLen(pdf, '2026-11-02_CV_12-GIA_Ve viec gia.pdf', idVB, 'application/pdf');
   await sxTaiLen(pdf, '10C_GiaXa_HPN_0000001-NguyenVanGia.pdf', idMT, 'application/pdf');
   await sxTaiLen(pdf, '10C_GiaXa_HND_0000002-TranThiGia.pdf', idMT, 'application/pdf');
   await sxTaiLen(pdf, 'so lieu gia.pdf', idSL, 'application/pdf');
   /* 3.689: ảnh ở Scan chờ sắp xếp (thư mục Scan) + ảnh mặt thẻ Scan đã đưa lên Drive (thư mục CCCD) */
   const idCho = await baoDamDuong('Tủ hồ sơ / Scan chờ sắp xếp'), idCC = await baoDamDuong('Tủ hồ sơ / CCCD');
   const jpg = new Blob(['jpg gia'], {type:'image/jpeg'});
   await sxTaiLen(jpg, 'anh cho gia.jpg', idCho, 'image/jpeg');
   const idMat = await sxTaiLen(jpg, '079000000999 - Khach Gia - Mặt trước.jpg', idCC, 'image/jpeg');
   const idPdfCC = await sxTaiLen(pdf, '079000000999 - Khach Gia - CCCD.pdf', idCC, 'application/pdf');
   await sxTaiLen(pdf, '9990000077 - Khach La - CCCD.pdf', idCC, 'application/pdf');   /* 3.690: PDF CCCD app không biết → không dựng thành bản Scan (Scan CCCD có đồng bộ Drive riêng) */
   await sxTaiLen(pdf, 'Ho so la.pdf', await baoDamDuong('Tủ hồ sơ / Hồ sơ scan / Xa Gia'), 'application/pdf');
   /* 3.689: KQGD từng là văn bản — mang dấu app nhom=vanBan nhưng nằm ở thư mục khác (Linh tinh) và ở Ma trận PDF; văn bản thật có dấu ở thư mục Văn bản */
   const idLT = await baoDamDuong('Tủ hồ sơ / Linh tinh');
   await sxTaiLen(pdf, 'KQGD dau cu.pdf', idLT, 'application/pdf');
   await sxTaiLen(pdf, 'KQGD dau cu MT.pdf', idMT, 'application/pdf');
   await sxTaiLen(pdf, 'VB co dau.pdf', idVB, 'application/pdf');
   const dau = {th:'3', nhom:'vanBan', so:'13/GDX', ngay:'2026-11-25', loai:'Báo cáo', ten:'Kết quả giao dịch giả'};
   const gom0 = gomTatCaDon; window.gomTatCaDon = id=>gom0(id).then(g=>{ g.files.forEach(f=>{ if(/^KQGD dau cu|^VB co dau/.test(f.name)) f.appProperties = Object.assign({}, dau, /^VB/.test(f.name) ? {so:'9/GIA'} : {}); }); return g; });
   D.scan = [{id:'scGia', che:'the', ten:'Khach Gia', khoaCCCD:'079000000999', driveId:idPdfCC, anhDrive:{truoc:{id:idMat}}}]; HS.ds = D.scan; const nScan0 = D.scan.length;
   /* bản sao lưu "trước khi mất": văn bản v1 đủ thông tin */
   const vbCu = {id:'vbCu1', nhom:'vanBan', driveId:v1, ngay:'2026-11-02', soHieu:'12/GIA', loai:'Công văn', trichYeu:'Về việc giả', ghiChu:'ghi chú giả', tenMoi:'2026-11-02_CV_12-GIA_Ve viec gia.pdf', the:['Giả']};
   const saoLuu = {vanBan:[vbCu], duLieu:[], ghiChu:[], bieuMau:[], scan:[], kyAnh:[], boHS:[]};
   /* máy mất ngăn Văn bản */
   D.vanBan = []; D.cho = []; D.daXoaHan = [];
   /* ① */
   window.lapChiMucQD = (ds)=>{ out.khayLCM = ds.map(f=>f.name); };
   lapChiMuc(); for(let i=0;i<60 && QUET.chay;i++) await w(200); await w(300);
   const vb = D.vanBan.find(m=>m.driveId===v1);
   out.lcm = {vb:!!vb, dung:!!(vb && vb.chiMucThoi), khay:out.khayLCM||[], kr:DK.lcm && DK.lcm.khoRieng, scan:D.scan.length-nScan0, dauCu:DK.lcm && DK.lcm.dauCu};
   out.kqgd = {vb:D.vanBan.filter(m=>/KQGD/.test(m.tenCu||m.tenMoi||'')).length, that:D.vanBan.some(m=>m.soHieu==='9/GIA')}; window.gomTatCaDon = gom0;
   try{ dongDonKho(); }catch(e){}
   /* ② ③ khay: file kho riêng còn lại từ bản trước (đã lỡ vào khay) + 2 file thường */
   const c = (id, ten, duong)=>({id, nhom:'vanBan', tenCu:ten, tenMoi:ten, chac:false, tuKhay:'d'+id, tuKhayDuong:duong, canCu:'Lập chỉ mục · chưa rõ phần — nằm ở Tủ hồ sơ / '+duong});
   D.cho = [c('k1', '10C a.pdf', 'Ma trận PDF / 10C / Mau gia'), c('k2', '10C b.pdf', 'Ma trận PDF / 10C'), c('n1', 'Quyet dinh gia.pdf', 'Linh tinh'), c('n2', 'Thong bao gia.pdf', 'Linh tinh')];
   D.cho.push({id:'k3', nhom:'vanBan', tenCu:'10C c.pdf', tenMoi:'10C c.pdf', canCu:'Lập chỉ mục · chưa rõ phần — nằm ở Tủ hồ sơ / Ma trận PDF / 10C'});   /* bản cũ không có tuKhayDuong */
   D.cho.push(c('k4', '2026-12-22 Ghi chú Ghi chú.jpg', 'Scan chờ sắp xếp'));   /* 3.689: ảnh Scan chờ sắp xếp */
   /* 3.689: màn 📥 Chờ khai (chip chờ khai) cũng có nút bỏ nhanh */
   moChoKhai(); await w(200); const ckh = document.querySelector('[data-lenh="f05.boKhoRieng"]'); out.ck = {kr:ckh && ckh.textContent, ca:!!document.querySelector('[data-lenh="f05.boTatCa"]')};
   dongChoKhai(); await w(100);
   doiNgan(6); await w(200);
   out.thanh = !!document.querySelector('#nut-phu-cho [data-lenh="f05.boKhoRieng"]') && !!document.querySelector('#nut-phu-cho [data-lenh="f05.boDangHien"]');   /* 3.689 */
   const nk = document.querySelector('#tt-them [data-lenh="f05.boKhoRieng"]'); out.nutKR = nk && nk.textContent;
   nk.click(); await w(150); document.querySelector('#hop [data-lenh="f06.hoiOK"]').click(); await w(300);
   out.sauKR = D.cho.map(x=>x.id).join(',');
   document.getElementById('otim').value = 'quyet'; tuKhoa = boDau('quyet'); ve(); await w(150);
   const nh = document.querySelector('#tt-them [data-lenh="f05.boDangHien"]'); out.nutDH = nh && nh.textContent;
   nh.click(); await w(150); document.querySelector('#hop [data-lenh="f06.hoiOK"]').click(); await w(300);
   out.sauDH = D.cho.map(x=>x.id).join(',');
   tuKhoa = ''; document.getElementById('otim').value = '';
   /* ④ sao lưu */
   const th = mucThieuTuSaoLuu(saoLuu); out.th = {them:th.vanBan.length, thay:th.thay.length, trung:th.trung};
   const idDung = vb && vb.id;
   SL_CHON = {j:saoLuu, ngay:'2026-12-20', noi:'may'}; layLaiSaoLuu(); await w(100);
   const hai = D.vanBan.filter(m=>m.driveId===v1);
   out.ll = {n:hai.length, id:hai[0] && hai[0].id, so:hai[0] && hai[0].soHieu, gc:hai[0] && hai[0].ghiChu, ck:hai[0] && !!hai[0].choKhai, tomb:D.daXoaHan.some(t=>t.id===idDung && !t.driveId)};
   /* mục thường cùng file (không phải dựng lại) → bỏ qua, không trùng */
   const sl2 = {vanBan:[Object.assign({}, vbCu, {id:'vbKhac'})], duLieu:[], ghiChu:[], bieuMau:[], scan:[], kyAnh:[], boHS:[]};
   const th2 = mucThieuTuSaoLuu(sl2); out.th2 = {them:th2.vanBan.length, thay:th2.thay.length, trung:th2.trung};
   /* 3.689: văn bản Lập chỉ mục (trước 3.688) dựng nhầm từ Ma trận PDF (KQGD) → banner + gỡ khỏi tủ, Drive không đụng */
   D.vanBan.push({id:'kq1', nhom:'vanBan', driveId:'dKQ', chiMucThoi:true, soHieu:'13/GDX', tenMoi:'KQGD gia.pdf', canCu:'Khôi phục từ dấu app trên file · Lập chỉ mục — nằm trong Tủ hồ sơ / Ma trận PDF / KQGD / T11'},
                 {id:'lt1', nhom:'vanBan', driveId:'dLT', chiMucThoi:true, soHieu:'13/GDX', tenMoi:'KQGD cu.pdf', canCu:'Khôi phục từ dấu app trên file · Lập chỉ mục — nằm trong Tủ hồ sơ / Linh tinh'},
                 {id:'vt1', nhom:'vanBan', driveId:'dVT', chiMucThoi:true, soHieu:'1/GIA', tenMoi:'VB gia.pdf', canCu:'Lập chỉ mục — nằm trong Tủ hồ sơ / Văn bản'});
   doiNgan(1); await w(200); const bn = document.querySelector('#ds-vb [data-lenh="f06c.goVbKhoRieng"]'); out.kq = {nut:bn && bn.textContent};
   let goiDr = 0; const gd0 = window.goiDrive; window.goiDrive = function(){ goiDr++; return gd0.apply(this, arguments); };
   bn.click(); await w(150); document.querySelector('#hop [data-lenh="f06.hoiOK"]').click(); await w(300); window.goiDrive = gd0;
   out.kq.con = D.vanBan.map(m=>m.id).filter(x=>x==='kq1'||x==='lt1'||x==='vt1').join(','); out.kq.tomb = D.daXoaHan.some(t=>t.id==='kq1' && !t.driveId); out.kq.dr = goiDr;
   out.kq.het = !document.querySelector('#ds-vb [data-lenh="f06c.goVbKhoRieng"]');
   return out; });
 ok('① Lập chỉ mục: văn bản dựng lại từ Drive (đánh dấu dựng lại)', r.lcm.vb && r.lcm.dung, JSON.stringify(r.lcm));
 ok('① file trong Ma trận PDF / Số liệu không vào khay chờ', !r.lcm.khay.some(n=>/10C|so lieu/.test(n)), JSON.stringify(r.lcm));
 ok('3.689 file KQGD mang dấu văn bản cũ ngoài thư mục Văn bản (Linh tinh, Ma trận PDF) → không thành văn bản, không vào khay; văn bản có dấu trong thư mục Văn bản vẫn khôi phục', r.kqgd.vb===0 && r.kqgd.that && !r.lcm.khay.some(n=>/KQGD/.test(n)) && r.lcm.dauCu===1, JSON.stringify([r.kqgd, r.lcm.dauCu]));
 ok('3.689 ảnh ở Scan chờ sắp xếp không vào khay; ảnh mặt thẻ Scan đã đưa lên Drive không thành bản Scan mới; 3.690: PDF lạ ở CCCD / Hồ sơ scan cũng không thành bản Scan, không vào khay', !r.lcm.khay.some(n=>/anh cho gia|Khach La|Ho so la/.test(n)) && r.lcm.scan===0, JSON.stringify(r.lcm));
 ok('3.689 màn Chờ khai có 🗑 Bỏ file kho riêng (4) + 🗑 Bỏ cả khay', /\(4\)/.test(r.ck.kr||'') && r.ck.ca, JSON.stringify(r.ck));
 ok('② nút 🗑 Bỏ file kho riêng (4) → bỏ đúng 4 file kho riêng (cả bản cũ không ghi đường, ảnh Scan chờ sắp xếp), còn file thường', /\(4\)/.test(r.nutKR||'') && r.sauKR==='n1,n2', r.nutKR+' → '+r.sauKR);
 ok('3.689 thanh dưới khay chờ cũng có 2 nút bỏ nhanh (không phải cuộn lên đầu)', r.thanh===true, r.thanh);
 ok('③ gõ ô tìm "quyet" → 🗑 Bỏ các file đang hiện (1) → chỉ bỏ file đang hiện', /đang hiện \(1\)/.test(r.nutDH||'') && r.sauDH==='n2', r.nutDH+' → '+r.sauDH);
 ok('④ so với sao lưu: văn bản dựng lại cùng file → "nhận lại thông tin", không tính là thiếu', r.th.them===0 && r.th.thay===1, JSON.stringify(r.th));
 ok('④ Lấy lại → 1 dòng (không trùng), đủ số hiệu + ghi chú cũ, hết chờ khai; mục dựng lại ghi dấu xóa', r.ll.n===1 && r.ll.id==='vbCu1' && r.ll.so==='12/GIA' && r.ll.gc==='ghi chú giả' && !r.ll.ck && r.ll.tomb, JSON.stringify(r.ll));
 ok('④ mục thường (không phải dựng lại) cùng file → bỏ qua, không thêm dòng trùng', r.th2.them===0 && r.th2.thay===0 && r.th2.trung===1, JSON.stringify(r.th2));
 ok('3.689 văn bản dựng nhầm (KQGD ở Ma trận PDF / ngoài thư mục Văn bản): tab Văn bản báo + 🧹 Gỡ 2 mục; gỡ đúng 2 mục, văn bản thường giữ, có dấu xóa, không gọi Drive', /Gỡ 2 mục/.test(r.kq.nut||'') && r.kq.con==='vt1' && r.kq.tomb && r.kq.dr===0 && r.kq.het, JSON.stringify(r.kq));
 o.forEach(x=>console.log(x)); if(loi.length) console.log('LỖI TRANG:', loi.slice(0,3).join(' | '));
 const sai = o.filter(x=>x.startsWith('✗')).length + (loi.length ? 1 : 0); console.log(sai ? '✗ '+sai+' sai' : '✓ t488 đạt hết');
 await b.close(); process.exit(sai ? 1 : 0); })();
