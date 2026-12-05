// t431 (3.612 b1 · 3.614 b2 Excel dễ đọc · 3.615 cửa KHO + tên file · 3.617 A13 mở cột cần — anh 04/12 "cuối mỗi tháng chốt 1 ma trận số liệu đầy đủ như Mẫu 31 … truy vấn dễ dàng tất cả số liệu" → cách làm b1 → "code và gộp"):
//   🔒 ma trận số liệu chốt tháng (js/99k MTT): chốt T8 → 3 bảng món · tổ · điểm + dấu nguồn + tổng kiểm; KHO.maTran đọc lại; dấu nguồn đổi → ⟳ cần chốt lại, chốt lại giữ bản trước;
//   tự chốt chỉ tháng có Mẫu 31 chốt tháng + Kiểm tra Đạt; Nạp & KT tiêu đề cột 🔒 / ⟳, ⋯ có nút chốt lại. Dữ liệu GIẢ gianho31.
const { chromium } = require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
const fs=require('fs'), path=require('path'), G=path.resolve(__dirname,'..');
(async()=>{ const b=await chromium.launch(); const o=[], loi=[]; const ok=(t,d,c)=>o.push((d?'✓ ':'✗ ')+t+(c!==undefined&&!d?' — '+c:''));
 const dir = path.join(__dirname,'gianho31'); const files = fs.readdirSync(dir).map(n=>({n, b:fs.readFileSync(path.join(dir,n)).toString('base64')}));
 const p = await (await b.newContext({viewport:{width:1366, height:800}})).newPage(); p.on('pageerror', e=>loi.push(e.message));
 await p.route(/accounts\.google|apis\.google/, r=>r.abort()); await require('./tv.js')(p); await p.goto('file://'+G+'/index.html'); await p.waitForTimeout(1500);
 await p.evaluate(async(files)=>{ await xongTV; try{dongHop()}catch(e){} window.SL_KHONG_TU_KIEM = 1;
   for(const f of files){ const bin=atob(f.b), u=new Uint8Array(bin.length); for(let i=0;i<bin.length;i++) u[i]=bin.charCodeAt(i); const kq = await slDocFile(new File([u], f.n)); if(!kq.loi && kq.ky){ try{ await slGhi(kq); }catch(e){} } } }, files);
 let r = await p.evaluate(async()=>{ const s = await MTT.chot('2026-08'), m = await KHO.maTran('2026-08'), K = await KHO.nap('2026-08');
   const goc = kcGoc(K.B).filter(x=>x.ku), dn = goc.reduce((a, x)=>a+(x.dn||0), 0), toN = KHO.dsToKy(K).filter(t=>t && !t.trucTiep).length;
   const m0 = m.mon[0] || {}, t0 = m.to.find(t=>t.tvTong!=='' && t.tvTong!=null) || {};
   return {tt:MTT.trangThai('2026-08'), n:s.n, tong:s.tong, dn, mon:goc.length, toN, nMon:m.mon.length, nTo:m.to.length, coKU:!!m0.ku, coDn:m0.dn!==undefined, mch:Object.keys(m0).filter(k=>/^mc_/.test(k)).length,
     toCot:Object.keys(t0).join(), nguon:m.nguon.map(x=>x.loai).join(), ms:s.ms, chua:MTT.trangThai('2026-07')}; });
 ok('chốt T8: 3 bảng — món = món Mẫu 31 (bỏ hủy) đủ cột + trường ma trận món chuẩn; tổ = mọi tổ (tổ viên, dư nợ, CLT02, KQGD); tổng kiểm khớp dư nợ / số món', r.tt==='chot' && r.nMon===r.mon && r.tong.dn===r.dn && r.nTo===r.toN && r.coKU && r.coDn && /tvTong.*cltT.*kqgdSoPhien/.test(r.toCot) && r.chua==='chua', JSON.stringify(r).slice(0, 600));
 ok('dấu nguồn ghi các file chốt tháng của T8 (Mẫu 31 …); đo thời gian chốt '+r.ms+' ms (bộ giả)', /hstd/.test(r.nguon) && r.ms>0, r.nguon);
 r = await p.evaluate(async()=>{ const e = KHO.bang('hstd', '2026-08'), cu = e.luc; e.luc = new Date(Date.now()+1000).toISOString(); const tt1 = MTT.trangThai('2026-08');
   const s0 = MTT.SO['2026-08'].luc; await new Promise(z=>setTimeout(z, 20)); await MTT.chot('2026-08'); const truoc = await docFile('mtt_2026-08_truoc');
   return {tt1, tt2:MTT.trangThai('2026-08'), truoc:!!truoc && truoc.luc===s0, truocGhi:MTT.SO['2026-08'].truoc===s0}; });
 ok('nạp lại / thay file T8 → ⟳ cần chốt lại; chốt lại → 🔒, giữ 1 bản trước để so', r.tt1==='cu' && r.tt2==='chot' && r.truoc && r.truocGhi, JSON.stringify(r));
 r = await p.evaluate(async()=>{ const g = slDanhGia; const dat = slDanhGia('2026-08').dat; window.slDanhGia = ky=>({dat:ky==='2026-07'}); await toNap('2026-07'); const can = MTT.canChot(); window.slDanhGia = g;
   delete MTT.SO['2026-07']; return {dat, can:can.join()}; });
 ok('tự chốt chỉ tháng có Mẫu 31 chốt tháng + Kiểm tra Đạt, chưa chốt / cần chốt lại (T7 Đạt giả → có; T8 đã chốt → không)', r.can==='2026-07', JSON.stringify(r));
 r = await p.evaluate(async()=>{ D.cauHinh.slTab = 'nap'; doiNgan(7); SL_KY = '2026-08'; veSoLieu(); await new Promise(z=>setTimeout(z, 300));
   const th = [...document.querySelectorAll('#tr7 .sl-bang thead th')].find(x=>/31\/08\/2026/.test(x.textContent)); slNapThem('2026-08'); const nut = !!document.querySelector('#hop-in [data-lenh="mtt.chot"]') || /Chốt lại ma trận/.test((document.getElementById('hop-in')||{}).textContent||''); dongHop();
   return {dau:th ? th.textContent : '', tit:th ? th.title : '', nut}; });
 ok('3.613 Nạp & KT: không dấu 🔒 / không nút chốt (tự động hết), rê chuột tiêu đề cột ghi đã chốt + tổng kiểm', !/🔒/.test(r.dau) && /Ma trận số liệu: 🔒 đã chốt/.test(r.tit) && !r.nut, JSON.stringify(r));
 r = await p.evaluate(async()=>{ delete MTT.SO['2026-07']; const g = slDanhGia; window.slDanhGia = ky=>({dat:true}); const k = window.SL_KHONG_TU_KIEM; window.SL_KHONG_TU_KIEM = 0;
   MTT.luc = Date.now(); MTT.ranh(); await new Promise(z=>setTimeout(z, 300)); const banDau = MTT.trangThai('2026-07');
   const tin = []; const cuT = window.ttTin; window.ttTin = t=>tin.push(t); MTT.luc = Date.now()-61000; MTT.ranh(); for(let i=0;i<50 && MTT.trangThai('2026-07')!=='chot';i++) await new Promise(z=>setTimeout(z, 100));
   window.ttTin = cuT; window.slDanhGia = g; window.SL_KHONG_TU_KIEM = k; return {banDau, sau:MTT.trangThai('2026-07'), tin:tin.join('|')}; });
 ok('3.613 máy rảnh ≥ 60 giây → tự chốt tháng cũ (T7), báo ở thanh trạng thái; đang thao tác → không chốt', r.banDau==='chua' && r.sau==='chot' && /Đã chốt ma trận số liệu T7\/2026/.test(r.tin), JSON.stringify(r));
 r = await p.evaluate(async()=>({khong:await KHO.maTran('2026-01'), so:Object.keys(await MTT.napSo()).filter(k=>/^\d/.test(k)).join()}));
 ok('KHO.maTran tháng chưa chốt → null; sổ mục lục có tháng đã chốt', r.khong===null && r.so.split(',').sort().join()==='2026-07,2026-08', JSON.stringify(r));
 /* 3.614 b2: Excel dễ đọc */
 r = await p.evaluate(async()=>{ const b = await MTT.xlsx('2026-08'), wb = XLSX.read(new Uint8Array(await b.arrayBuffer()), {type:'array'}), m = await KHO.maTran('2026-08');
   const aoa = n=>XLSX.utils.sheet_to_json(wb.Sheets[n], {header:1, defval:''}); const mon = aoa('Món'), to = aoa('Tổ'), tt = aoa('Thông tin'), dm = aoa('Điểm KQGD');
   const iDn = mon[0].indexOf('Dư nợ'), dn = mon.slice(2).reduce((a, r)=>a+(+r[iDn]||0), 0), iTo = mon[0].indexOf('Tổ');
   slNapThem('2026-08'); const nut = !!document.querySelector('#hop-in [data-lenh="mtt.tai"]'); dongHop();
   const rac = KHO.laGiuTen('MA_TRAN_2026-08-31.xlsx') && !KHO.laGiuTen('MA_TRAN_2026-08.xlsx') && /DOI_CHIEU_\(MON_\)\?APP_/.test(slTimRac.toString()) && /KHO\.laGiuTen/.test(slTimRac.toString());
   return {sheet:wb.SheetNames.join(), nMon:mon.length-2, mMon:m.mon.length, nCot:mon[0].length, nguon:mon[1][1], dn, tdn:m.tong.dn, toCo:mon.slice(2).filter(r=>/^Tổ /.test(r[iTo])).length,
     nTo:to.length-1, mTo:m.to.length, toDau:to[0].slice(0, 4).join(), tt:tt.map(r=>r[0]).join('|').slice(0, 300), dmDau:dm[0].join(), nut, rac, cho:MTT.choXL().join()}; });
 ok('3.614 b2 Excel ma trận: 4 sheet Thông tin · Món · Tổ · Điểm KQGD; Món = số món bản chốt, dòng 2 nguồn, cộng dư nợ khớp tổng kiểm, có tên tổ; Tổ đủ tổ', r.sheet==='Thông tin,Món,Tổ,Điểm KQGD' && r.nMon===r.mMon && r.nguon==='Mẫu 31' && r.dn===r.tdn && r.toCo>0 && r.nTo===r.mTo && /TỔNG KIỂM/.test(r.tt) && /FILE NGUỒN/.test(r.tt) && r.nCot>=25 && r.nCot<=50 && /^Ngày phiên,Xã,Điểm GD,Hội/.test(r.dmDau), JSON.stringify(r));
 ok('3.614 b2 ⋯ › Tải & xuất có 📊 Tải Excel ma trận; Tìm file rác bỏ qua MA_TRAN_<tháng>.xlsx; tháng đã chốt chờ lưu Excel lên Drive khi rảnh', r.nut && r.rac && /2026-08/.test(r.cho), JSON.stringify({nut:r.nut, rac:r.rac, cho:r.cho}));
 /* 3.615 tuân thủ: cửa KHO cho gói mới */
 r = await p.evaluate(()=>{ const K = {ky:'x'}, cu = KHO.kyDung(); const dk = KHO.datKy(K)===K && KHO.kyDung()===K; KHO.datKy(cu);
   return {ten:MTT.tenXL('2026-08'), dk, daDung:KHO.daDung('2026-08')===!!TO_KS['2026-08'], kyDat:KHO.kyDat('2026-08')===!!slDanhGia('2026-08').dat, pdf:Array.isArray(KHO.pdf.ds()) && Array.isArray(KHO.pdf.dong(null)),
     nguon:!/KPDF|TO_KS|slDanhGia/.test(MTT.canChot.toString()+MTT.nguon.toString()+MTT.coTheChot.toString()+SOPDF.file.toString()+SOPDF.kqgd.toString()+SOPDF.clt.toString())}; });
 ok('3.615 Excel tên theo quy tắc kho Số liệu MA_TRAN_<ngày cuối tháng>.xlsx; gói ma trận / số liệu PDF đọc qua cửa KHO (daDung · kyDat · pdf), không đọc thẳng TO_KS / KPDF / hàm tab; KHO.datKy (đặt kỳ) giữ nguyên', r.ten==='MA_TRAN_2026-08-31.xlsx' && r.dk && r.daDung && r.kyDat && r.pdf && r.nguon, JSON.stringify(r));
 /* 3.617 A13: mở ma trận chỉ bảng / cột cần — sheet Món giống hệt bản đọc đủ; chỉ giữ 1 bản _truoc trên máy */
 r = await p.evaluate(async()=>{ const du = await KHO.maTran('2026-08'), gon = await KHO.maTran('2026-08', {cot:{mon:MTT.cotMon()}}), chiTo = await KHO.maTran('2026-08', {bang:['to']});
   const a1 = MTT.aoa(du), a2 = MTT.aoa(gon), sv = x=>JSON.stringify(x);
   await MTT.chot('2026-07'); const t7 = !!(await docFile('mtt_2026-07_truoc')); await MTT.chot('2026-08'); const t8 = !!(await docFile('mtt_2026-08_truoc')), t7b = !!(await docFile('mtt_2026-07_truoc'));
   return {giong:sv(a1['Món'])===sv(a2['Món']) && sv(a1['Tổ'])===sv(a2['Tổ']) && sv(a1['Điểm KQGD'])===sv(a2['Điểm KQGD']), cotDu:Object.keys(du.mon[0]).length, cotGon:Object.keys(gon.mon[0]).length,
     chiTo:chiTo.mon.length===0 && chiTo.to.length===du.to.length && chiTo.diem.length===0, t7, t8, t7b}; });
 ok('3.617 A13: KHO.maTran {cot} chỉ giải nén cột cần — Excel 4 sheet giống hệt đọc đủ; {bang:[\'to\']} chỉ mở bảng tổ; trên máy chỉ giữ 1 bản _truoc (tháng vừa chốt lại)', r.giong && r.cotGon<r.cotDu && r.chiTo && r.t7 && r.t8 && !r.t7b, JSON.stringify(r));
 /* 3.621 (TK 1 rà mã): chốt lỗi lặp lại → giãn 30 phút, 3 lần thì dừng + báo 1 dòng */
 r = await p.evaluate(async()=>{ const tin = [], cuT = window.ttTin; window.ttTin = (t)=>tin.push(t); MTT.loi = {}; ['2026-07','2026-07','2026-07'].forEach(k=>MTT.ghiLoi(k, 'giả')); window.ttTin = cuT;
   const dung = MTT.choLoi('2026-07'); MTT.loi = {}; MTT.ghiLoi('2026-07', 'giả'); const gian = MTT.choLoi('2026-07'); MTT.loi['2026-07'].luc -= 31*60000; const het = !MTT.choLoi('2026-07'); MTT.loi = {};
   return {dung, gian, het, tin:tin.join('|')}; });
 ok('3.621 chốt / lưu Excel lỗi → thử lại sau 30 phút; lỗi 3 lần → dừng tới lần mở app sau, báo 1 dòng ở thanh trạng thái', r.dung && r.gian && r.het && /lỗi 3 lần/.test(r.tin), JSON.stringify(r));
 o.forEach(x=>console.log(x)); if(loi.length) console.log('LỖI TRANG:', loi.slice(0,3).join(' | '));
 const sai = o.filter(x=>x.startsWith('✗')).length + (loi.length ? 1 : 0); console.log(sai ? '✗ '+sai+' sai' : '✓ t431 đạt hết');
 await b.close(); process.exit(sai ? 1 : 0);
})();
