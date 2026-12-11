// t451 (3.642 — anh 11/12 "ghi chú tự gom và sắp theo xã, điểm GD, tổ" → "bật dòng xã, tổ là đủ … nút sắp xếp tự động nếu chắc chắn"): GCDB (js/04b5) trên bộ GIẢ gianho31.
//   ① dò tổ: mã KH 10 số · mã tổ 7 số · "Tổ <tên tổ trưởng>" (bỏ dấu, hoa thường) · trùng tên → không chắc · không thấy → null
//   ② nhãn "📍 Xã › Tổ" trên dòng TO-DO, "📍 ?" khi trùng tên; nút ⇅ chỉ hiện khi ≥ 2 dòng
//   ③ ⇅ Sắp theo địa bàn: dòng chắc chắn theo Xã › Điểm GD › Tổ (trong tổ giữ thứ tự), dòng chưa rõ xuống cuối giữ thứ tự; chữ không đổi; ↶ hoàn tác về thứ tự cũ
const { chromium } = require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
const fs=require('fs'), path=require('path'), G=path.resolve(__dirname,'..');
const o=[]; const ok=(t,d,c)=>o.push((d?'✓ ':'✗ ')+t+(c!==undefined&&!d?' — '+c:''));
(async()=>{ const b=await chromium.launch(); const loi=[]; const p = await (await b.newContext({viewport:{width:1366, height:800}})).newPage(); p.on('pageerror', e=>loi.push(e.message));
 await p.route(/accounts\.google|apis\.google/, r=>r.abort()); await require('./tv.js')(p); await p.goto('file://'+G+'/index.html'); await p.waitForTimeout(1500);
 const dir = path.join(__dirname,'gianho31'); const files = fs.readdirSync(dir).map(n=>({n, b:fs.readFileSync(path.join(dir,n)).toString('base64')}));
 const r1 = await p.evaluate(async(files)=>{ await xongTV; try{dongHop()}catch(e){} window.SL_KHONG_TU_KIEM = 1;
   for(const f of files){ const s=atob(f.b), u=new Uint8Array(s.length); for(let i=0;i<s.length;i++) u[i]=s.charCodeAt(i); const kq = await slDocFile(new File([u], f.n)); if(!kq.loi && kq.ky) try{ await slGhi(kq); }catch(e){} }
   const e31 = KHO.dsBang('hstd').filter(e=>String(e.ky).length===7).sort((a, c)=>a.ky<c.ky ? 1 : -1)[0]; const K = await KHO.nap(String(e31.ky)); KHO.datKy(K);
   const tos = KHO.maTo().map(m=>KHO.to(m)).filter(t=>t && !toLaTT(t) && t.ten && t.xa && slChuan(t.ten).split(' ').length>=2);
   const dem = {}; tos.forEach(t=>{ const n = slChuan(t.ten); dem[n] = (dem[n] || 0)+1; }); const don = tos.filter(t=>dem[slChuan(t.ten)]===1);
   const xa = {}; don.forEach(t=>{ (xa[t.xa] = xa[t.xa] || []).push(t); }); const dsXa = Object.keys(xa);
   const tA = xa[dsXa[0]][0], tB = (xa[dsXa[1]] || xa[dsXa[0]])[dsXa[1] ? 0 : 1];
   const dk = KHO.dsKhach(), khB = Object.keys(dk).find(k=>dk[k].to===tB.ma), tC = don.find(t=>t.ma!==tA.ma && t.ma!==tB.ma);
   const khongDau = 'to '+boDau(tA.ten).toUpperCase()+' ho X can bo sung so';
   /* trùng tên giả: đổi tên tổ trưởng 1 tổ khác thành tên tA (chỉ trong bộ nhớ) */
   const tD = don.find(t=>![tA.ma, tB.ma, tC.ma].includes(t.ma)), tenD = tD.ten; tD.ten = tA.ten; GCDB.ten = null;
   const trung = GCDB.do('Tổ '+tA.ten+' hộ Y'); tD.ten = tenD; GCDB.ten = null;
   const a = GCDB.do('Tổ '+tA.ten+', hộ Nguyễn Văn Z thiếu sổ'), bb = GCDB.do('hộ Lê Văn Q '+khB+' làm lại Mẫu 03'), c = GCDB.do('kiểm tra tổ mã '+tC.ma+' ngày 15'), d = GCDB.do(khongDau), e = GCDB.do('đi họp giao ban chiều');
   return {tA:{ma:tA.ma, xa:tA.xa, tenXa:tA.tenXa, diem:tA.tenDiem, ten:tA.ten}, tB:{ma:tB.ma, xa:tB.xa, tenXa:tB.tenXa, ten:tB.ten}, tC:{ma:tC.ma, ten:tC.ten, xa:tC.xa}, khB,
     a:a && [a.chac, a.ma, a.theo], b:bb && [bb.chac, bb.ma, bb.theo], c:c && [c.chac, c.ma, c.theo], d:d && [d.chac, d.ma], e, trung:trung && [trung.chac, /trùng tên/.test(trung.ly || '')]}; }, files);
 ok('① dò tổ: "Tổ <tên tổ trưởng>" · mã KH 10 số · mã tổ 7 số · tên viết không dấu / hoa · chữ không có tổ → null', r1.a && r1.a.join()==='true,'+r1.tA.ma+',ten' && r1.b && r1.b.join()==='true,'+r1.tB.ma+',kh' && r1.c && r1.c.join()==='true,'+r1.tC.ma+',to' && r1.d && r1.d.join()==='true,'+r1.tA.ma && r1.e===null, JSON.stringify(r1));
 ok('① trùng tên tổ trưởng (2 tổ) → không chắc, ghi lý do', r1.trung && r1.trung.join()==='false,true', JSON.stringify(r1.trung));
 /* ② ③ trên TO-DO LIST thật */
 const r2 = await p.evaluate(async(x)=>{ const iso = ngayISO(nay()); ntDatChe('don'); dsDong(iso).forEach(m=>{ m.ngay = '1999-01-01'; });
   const chu = ['đi họp giao ban chiều', 'Tổ '+x.tB.ten+' hộ A kiểm 10C', 'hộ B '+x.khB+' làm lại Mẫu 03', 'Tổ '+x.tA.ten+' hộ C thiếu sổ', 'gọi điện xã', 'Tổ '+x.tA.ten+' hộ D thẻ lưu'];
   chu.forEach(c=>dongThem(iso, c)); veLich(); await new Promise(z=>setTimeout(z, 200));
   const nhan = Array.from(document.querySelectorAll('.dong-o')).map(o=>{ const n = o.querySelector('.dong-db'); return n ? n.textContent : ''; });
   const nut = document.querySelector('[data-lenh="gcdb.sap"]'); const cu = dsDong(iso).map(m=>m.nd); nut.click(); await new Promise(z=>setTimeout(z, 200));
   const moi = dsDong(iso).map(m=>m.nd), dom = Array.from(document.querySelectorAll('.dong-o textarea')).map(t=>t.value);
   hoanTac(); await new Promise(z=>setTimeout(z, 100)); const sauHT = dsDong(iso).map(m=>m.nd);
   return {nhan, coNut:!!nut, cu, moi, dom, sauHT, xaQL:(D.cauHinh.xaQuanLy || [])}; }, r1);
 const ngXa = s=>String(s || '').replace(/^(xã|phường|thị trấn)\s+/i, '');
 ok('② nhãn "📍 Xã › Tổ" trên dòng nhận ra được, dòng không có tổ thì nút 📍＋ (3.644); nút ⇅ hiện', r2.coNut && r2.nhan[0]==='📍＋' && r2.nhan[1]==='📍 '+ngXa(r1.tB.tenXa)+' › Tổ '+r1.tB.ten && r2.nhan[3]==='📍 '+ngXa(r1.tA.tenXa)+' › Tổ '+r1.tA.ten && r2.nhan[4]==='📍＋' && r2.nhan[2]===r2.nhan[1], JSON.stringify(r2.nhan));
 const nhomA = ['Tổ '+r1.tA.ten+' hộ C thiếu sổ', 'Tổ '+r1.tA.ten+' hộ D thẻ lưu'], nhomB = ['Tổ '+r1.tB.ten+' hộ A kiểm 10C', 'hộ B '+r1.khB+' làm lại Mẫu 03'], cuoi = ['đi họp giao ban chiều', 'gọi điện xã'];
 const ql = r2.xaQL, kx = t=>{ const i = ql.indexOf(t.tenXa); return [i<0 ? 999 : i, t.tenXa]; }, A1 = kx(r1.tA), B1 = kx(r1.tB);
 const AtruocB = A1[0]!==B1[0] ? A1[0]<B1[0] : (A1[1]===B1[1] ? r1.tA.diem<=r1.tB.diem || r1.tA.ten.localeCompare(r1.tB.ten, 'vi')<0 : A1[1].localeCompare(B1[1], 'vi')<0);
 const mong = (AtruocB ? nhomA.concat(nhomB) : nhomB.concat(nhomA)).concat(cuoi);
 ok('③ ⇅ sắp: dòng chắc chắn theo Xã › Điểm GD › Tổ (trong tổ giữ thứ tự), 2 dòng chưa rõ xuống cuối giữ thứ tự; màn hình vẽ lại đúng', r2.moi.join('|')===mong.join('|') && r2.dom.join('|')===mong.join('|'), JSON.stringify({moi:r2.moi, mong}));
 ok('③ ↶ hoàn tác → về đúng thứ tự cũ; chữ từng dòng không đổi', r2.sauHT.join('|')===r2.cu.join('|') && r2.moi.slice().sort().join('|')===r2.cu.slice().sort().join('|'), JSON.stringify(r2.sauHT));
 /* ④ 3.643 (anh 11/12 "chưa chạy được sắp xếp"): mở Hôm nay khi CHƯA dựng kỳ (TO_K trống) + danh bạ khách chưa nạp → tự dựng kỳ chung rồi vẽ lại có nhãn; mã KH tra qua món Mẫu 31 */
 const r4 = await p.evaluate(async(x)=>{ const iso = ngayISO(nay()), K0 = KHO.kyDung(); D.cauHinh.kyChung = K0.thang || D.cauHinh.kyChung; KHO.datKy(null); GCDB.daThu = false; GCDB.ten = null;
   const dk0 = KHO.dsKhach; KHO.dsKhach = ()=>({}); veLich(); const truoc = document.querySelectorAll('.dong-db').length;
   await (GCDB.dangNap || Promise.resolve()); await new Promise(z=>setTimeout(z, 300));
   const sau = Array.from(document.querySelectorAll('.dong-o')).map(o=>{ const n = o.querySelector('.dong-db'); return n ? n.textContent : ''; }); const coKy = KHO.coKy(); KHO.dsKhach = dk0;
   return {truoc, sau, coKy, kh:sau.find(t=>t && t===sau[1]) ? 1 : 0}; }, r1);
 ok('④ Hôm nay chưa dựng kỳ → tự dựng kỳ chung, vẽ lại có nhãn; danh bạ khách trống thì mã KH tra qua món Mẫu 31', r4.coKy && r4.truoc===0 && r4.sau.filter(Boolean).length>=4 && r4.sau.some(t=>t==='📍 '+ngXa(r1.tB.tenXa)+' › Tổ '+r1.tB.ten), JSON.stringify(r4));
 /* ⑤ 3.643: tên ngắn (2 chữ cuối tên tổ trưởng) — khớp đúng 1 tổ thì chắc; đủ họ tên ưu tiên */
 const r5 = await p.evaluate((x)=>{ GCDB.ten = null; const w = slChuan(x.tA.ten).split(' '), ngan = x.tA.ten.split(/\s+/).slice(-2).join(' ');
   const tos = KHO.maTo().map(m=>KHO.to(m)).filter(t=>t && !toLaTT(t) && t.ten), dung = tos.filter(t=>(' '+slChuan(t.ten)).endsWith(' '+slChuan(ngan))).length;
   const r = GCDB.do('Tổ '+ngan+' hộ Z thiếu sổ'); return {ngan, dung, r:r && [r.chac, r.ma]}; }, r1);
 ok('⑤ "Tổ <2 chữ cuối tên tổ trưởng>": đúng 1 tổ → chắc; nhiều tổ → không chắc', r5.dung===1 ? (r5.r && r5.r.join()==='true,'+r1.tA.ma) : (r5.r && r5.r[0]===false), JSON.stringify(r5));
 /* ⑥ 3.644 (anh 11/12 "mỗi dòng nên có chỗ thêm chỉnh xã, tổ"): mã KH ↔ chữ "Tổ" lệch → "?"; bấm nhãn / 📍＋ → hộp Xã › Điểm GD › Tổ; chọn → 📍✓ (chọn tay thắng); ↺ để app tự nhận; ⇅ dùng tổ chọn tay */
 const r6 = await p.evaluate(async(x)=>{ const iso = ngayISO(nay()); dsDong(iso).forEach(m=>{ m.ngay = '1999-01-02'; });
   const lech = GCDB.do('Tổ '+x.tA.ten+' hộ Q '+x.khB+' kiểm sổ'); const m1 = dongThem(iso, 'đi xã ký giấy'), m2 = dongThem(iso, 'Tổ '+x.tA.ten+' hộ Q '+x.khB+' kiểm sổ'), m3 = dongThem(iso, 'Tổ '+x.tB.ten+' hộ R');
   veLich(); await new Promise(z=>setTimeout(z, 150)); const nhan0 = Array.from(document.querySelectorAll('.dong-o .dong-db')).map(n=>n.textContent);
   document.querySelector('.dong-db[data-a1="'+m1.id+'"]').click(); await new Promise(z=>setTimeout(z, 150));
   const xaO = document.querySelector('#gcdb-hop select.pv-xa'); xaO.value = x.tC.xa; xaO.dispatchEvent(new Event('change', {bubbles:true})); await new Promise(z=>setTimeout(z, 100));
   const nutC = document.querySelector('#gcdb-hop [data-lenh="gcdb.dat"][data-a1="'+x.tC.ma+'"]'); const coNut = !!nutC; if(nutC) nutC.click(); await new Promise(z=>setTimeout(z, 150));
   const dbTo = ntTim(m1.id).dbTo, nhan1 = (document.querySelector('.dong-db[data-a1="'+m1.id+'"]') || {}).textContent || '';
   /* tìm theo tên trong hộp */
   document.querySelector('.dong-db[data-a1="'+m2.id+'"]').click(); await new Promise(z=>setTimeout(z, 150));
   const tim = document.querySelector('#gcdb-hop .gcdb-tim'); tim.value = x.tB.ten.split(' ').slice(-2).join(' '); tim.dispatchEvent(new Event('input', {bubbles:true})); await new Promise(z=>setTimeout(z, 100));
   const timThay = !!document.querySelector('#gcdb-hop [data-a1="'+x.tB.ma+'"]'); document.querySelector('#gcdb-hop [data-a1="'+x.tB.ma+'"]').click(); await new Promise(z=>setTimeout(z, 150));
   const sap = GCDB.sap(dsDong(iso)); const r2 = GCDB.do(ntTim(m2.id));
   document.querySelector('.dong-db[data-a1="'+m1.id+'"]').click(); await new Promise(z=>setTimeout(z, 150)); document.querySelector('[data-lenh="gcdb.boTay"]').click(); await new Promise(z=>setTimeout(z, 150));
   const sauBo = ntTim(m1.id).dbTo, nhan2 = (document.querySelector('.dong-db[data-a1="'+m1.id+'"]') || {}).textContent || '';
   hoanTac(); const sauHT = ntTim(m1.id).dbTo;
   return {lech:lech && [lech.chac, /thuộc Tổ/.test(lech.ly)], nhan0, coNut, dbTo, nhan1, timThay, r2:r2 && [r2.chac, r2.ma, r2.theo], sap:[sap.chac, sap.chua], sauBo:sauBo || '', nhan2, sauHT}; }, r1);
 ok('⑥ mã KH thuộc tổ khác chữ "Tổ <tên>" → "📍 ?" (lý do); dòng không nhận ra → "📍＋"', r6.lech && r6.lech.join()==='true,true'.replace('true,', 'false,') && r6.nhan0[0]==='📍＋' && r6.nhan0[1]==='📍 ?', JSON.stringify({lech:r6.lech, nhan0:r6.nhan0}));
 ok('⑥ bấm nhãn → hộp chọn Xã › Tổ; chọn tổ → lưu dbTo, nhãn 📍✓; tìm theo tên tổ trưởng; tổ chọn tay thắng cả dòng lệch; ⇅ coi là chắc', r6.coNut && r6.dbTo===r1.tC.ma && r6.nhan1.indexOf('📍✓')===0 && r6.timThay && r6.r2 && r6.r2.join()==='true,'+r1.tB.ma+',tay' && r6.sap.join()==='3,0', JSON.stringify(r6));
 ok('⑥ ↺ Để app tự nhận → bỏ dbTo, về 📍＋; ↶ hoàn tác lấy lại tổ chọn tay', r6.sauBo==='' && r6.nhan2==='📍＋' && r6.sauHT===r1.tC.ma, JSON.stringify({sauBo:r6.sauBo, nhan2:r6.nhan2, sauHT:r6.sauHT}));
 /* ⑦ 3.645 (anh 11/12 "lấy phần lọc này làm cho ghi chú … cách tối ưu thuận tiện"): dòng chọn Xã › Điểm GD › Hội › Tổ trên ô "Gõ việc…" — gõ tên tổ → gợi ý, ↓/Enter chọn;
    ghi liên tiếp các dòng đều gắn tổ (📍✓), tổ giữ lại; ✕ bỏ → dòng sau để app tự nhận; chọn Xã → Điểm GD / Hội lọc theo */
 const r7 = await p.evaluate(async(x)=>{ const iso = ngayISO(nay()); dsDong(iso).forEach(m=>{ m.ngay = '1999-01-03'; }); veLich(); await new Promise(z=>setTimeout(z, 150));
   const hang = document.getElementById('gcdb-ghi'), coHang = !!hang && !!hang.querySelector('select.pv-xa') && !!hang.querySelector('select.pv-hoi');
   const tim = hang.querySelector('.gcdb-tim'); tim.focus(); tim.value = x.tC.ten.split(' ').slice(-2).join(' '); tim.dispatchEvent(new Event('input', {bubbles:true}));
   const goi = Array.from(document.querySelectorAll('#gcdb-goi .gcdb-goi-o')).map(o=>o.getAttribute('data-a2')); const vt = goi.indexOf(x.tC.ma);
   for(let i=0;i<vt;i++) tim.dispatchEvent(new KeyboardEvent('keydown', {key:'ArrowDown', bubbles:true}));
   tim.dispatchEvent(new KeyboardEvent('keydown', {key:'Enter', bubbles:true})); await new Promise(z=>setTimeout(z, 50));
   const chip = (document.querySelector('#gcdb-ghi .gcdb-chon') || {}).textContent || '', o = document.getElementById('nk-dong-moi'), ph = o.placeholder, focus = document.activeElement===o;
   o.value = 'kiểm 10C hộ A'; dongGoThem(o, iso, {key:'Enter'}); const o2 = document.getElementById('nk-dong-moi'); o2.value = 'nhắc trả lãi hộ B'; dongGoThem(o2, iso, {key:'Enter'});
   const ds1 = dsDong(iso).map(m=>m.dbTo || ''); const nhan = Array.from(document.querySelectorAll('.dong-o .dong-db')).map(n=>n.textContent);
   document.querySelector('#gcdb-ghi [data-lenh="gcdb.bo"]').click(); const o3 = document.getElementById('nk-dong-moi'); o3.value = 'gọi xã'; dongGoThem(o3, iso, {key:'Enter'});
   const ds2 = dsDong(iso).map(m=>m.dbTo || '');
   const xaO = document.querySelector('#gcdb-ghi select.pv-xa'); xaO.value = x.tB.xa; xaO.dispatchEvent(new Event('change', {bubbles:true}));
   const diemDs = Array.from(document.querySelectorAll('#gcdb-ghi select.pv-diem option')).map(z=>z.value).filter(Boolean), diemDung = diemDs.every(d=>GCDB.dsToMoi().some(t=>t.khoaDiem===d && t.xa===x.tB.xa));
   return {coHang, vt, chip, ph, focus, ds1, nhan, ds2, diemDs:diemDs.length, diemDung}; }, r1);
 ok('⑦ dòng chọn trên ô Gõ việc: gõ tên tổ → gợi ý, ↓ / Enter chọn → chip ✓ Tổ, con trỏ về ô Gõ việc', r7.coHang && r7.vt>=0 && r7.chip.indexOf('Tổ '+r1.tC.ten)>=0 && /Gõ việc cho Tổ/.test(r7.ph) && r7.focus, JSON.stringify(r7));
 ok('⑦ ghi liên tiếp 2 dòng đều gắn tổ (📍✓); ✕ bỏ chọn → dòng sau không gắn; chọn Xã → Điểm GD chỉ của xã đó', r7.ds1.join()===[r1.tC.ma, r1.tC.ma].join() && r7.nhan.every(t=>t.indexOf('📍✓')===0) && r7.ds2.join()===[r1.tC.ma, r1.tC.ma, ''].join() && r7.diemDs>0 && r7.diemDung, JSON.stringify(r7));
 /* ⑧ 3.646 (anh 11/12 "anh luôn ghi tên tổ / mã tổ / mã KH, CCCD … làm chức năng tự lọc"): CCCD 12 số · số KU · tên hộ sau chữ "hộ" (đúng 1 khách / trong tổ ghi kèm) · lệch → ?; xem trước khi gõ */
 const r8 = await p.evaluate(async(x)=>{ GCDB.IDX = null; const dk = KHO.dsKhach(), I = GCDB.chiMuc();
   const ma1 = Object.keys(dk).find(m=>dk[m].to && String(dk[m].cccd || '').replace(/\D/g, '').length===12), c1 = dk[ma1];
   const ma2 = Object.keys(dk).find(m=>dk[m].to && (dk[m].ku || []).length), c2 = dk[ma2];
   const tenDon = Object.keys(I.ten).find(t=>I.ten[t].length===1 && dk[I.ten[t][0]].to), ma3 = tenDon ? I.ten[tenDon][0] : '', c3 = dk[ma3] || {};
   const a = GCDB.do('hộ ông Z, CCCD '+c1.cccd+' bổ sung hồ sơ'), b = GCDB.do('món KU '+c2.ku[0]+' đến hạn'), c = GCDB.do('hộ '+c3.ten+' thiếu thẻ lưu');
   const toKhac = GCDB.dsToMoi().find(t=>t.ma!==c3.to && slChuan(t.ten).split(' ').length>=2 && GCDB.dsToMoi().filter(z=>slChuan(z.ten)===slChuan(t.ten)).length===1);
   const d = GCDB.do('Tổ '+toKhac.ten+' hộ '+c3.ten+' thiếu sổ');
   /* xem trước */
   const iso = ngayISO(nay()); GCDB.G = {xa:'', diem:'', hoi:'', ma:'', q:'', i:0}; veLich(); await new Promise(z=>setTimeout(z, 100));
   const o = document.getElementById('nk-dong-moi'); o.value = 'hộ '+c3.ten+' hẹn ký'; o.dispatchEvent(new Event('input', {bubbles:true})); await new Promise(z=>setTimeout(z, 300));
   const xem = (document.getElementById('gcdb-xem') || {}).textContent || '';
   return {a:a && [a.chac, a.ma===c1.to, a.goc], b:b && [b.chac, b.ma===c2.to, b.goc], c:c && [c.chac, c.ma===c3.to, c.goc], d:d && [d.chac, /thuộc/.test(d.ly || '')], xem, ten:!!tenDon, mot:I.cc[String(c1.cccd).replace(/\D/g, '')]===ma1}; }, r1);
 ok('⑧ tự nhận theo CCCD 12 số · số KU · tên hộ (đúng 1 khách); nhãn ghi "theo …"', r8.mot && r8.a && r8.a[0] && r8.a[1] && /^CCCD …\d{4}$/.test(r8.a[2]) && r8.b && r8.b[0] && r8.b[1] && /^số KU/.test(r8.b[2]) && r8.ten && r8.c && r8.c[0] && r8.c[1] && /^hộ /.test(r8.c[2]), JSON.stringify(r8));
 ok('⑧ tên hộ thuộc tổ khác tổ ghi chữ → "?"; đang gõ dòng mới → xem trước "📍 sẽ gắn: Tổ … (theo hộ …)"', r8.d && r8.d.join()==='false,true' && /^📍 sẽ gắn: Tổ .+\(theo hộ .+\)$/.test(r8.xem), JSON.stringify({d:r8.d, xem:r8.xem}));
 o.forEach(x=>console.log(x)); if(loi.length) console.log('LỖI TRANG:', loi.slice(0,3).join(' | '));
 const sai = o.filter(x=>x.startsWith('✗')).length + (loi.length ? 1 : 0); console.log(sai ? '✗ '+sai+' sai' : '✓ t451 đạt hết');
 await b.close(); process.exit(sai ? 1 : 0); })();
