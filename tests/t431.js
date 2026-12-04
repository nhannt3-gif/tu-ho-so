// t431 (3.612 b1 — anh 04/12 "cuối mỗi tháng chốt 1 ma trận số liệu đầy đủ như Mẫu 31 … truy vấn dễ dàng tất cả số liệu" → cách làm b1 → "code và gộp"):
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
   const th = [...document.querySelectorAll('#tr7 .sl-bang thead th')].find(x=>/31\/08\/2026/.test(x.textContent)); slNapThem('2026-08'); const nut = !!document.querySelector('#hop-in [data-lenh="mtt.chot"]'); dongHop();
   return {dau:th ? th.textContent : '', tit:th ? th.title : '', nut}; });
 ok('Nạp & KT: tiêu đề cột T8 có 🔒 + rê chuột ghi lúc chốt, tổng kiểm; ⋯ có 🔒 Chốt lại ma trận', /🔒/.test(r.dau) && /Ma trận số liệu: 🔒 đã chốt/.test(r.tit) && r.nut, JSON.stringify(r));
 r = await p.evaluate(async()=>({khong:await KHO.maTran('2026-01'), so:Object.keys(await MTT.napSo()).filter(k=>/^\d/.test(k)).join()}));
 ok('KHO.maTran tháng chưa chốt → null; sổ mục lục có tháng đã chốt', r.khong===null && r.so==='2026-08', JSON.stringify(r));
 o.forEach(x=>console.log(x)); if(loi.length) console.log('LỖI TRANG:', loi.slice(0,3).join(' | '));
 const sai = o.filter(x=>x.startsWith('✗')).length + (loi.length ? 1 : 0); console.log(sai ? '✗ '+sai+' sai' : '✓ t431 đạt hết');
 await b.close(); process.exit(sai ? 1 : 0);
})();
