// t445 (3.630 — anh 06/12): ① công tắc đồng bộ theo thứ tự CHUNG (bấm 1 máy, máy kia tự theo; công tắc riêng máy vẫn có) — 2 máy giả + Drive giả ·
//   ② 10C không có Năm (trước khóa <mã tổ>_moi bị đọc thành năm "0365") · ③ bảng 10C từng tổ: lọc Xã / Điểm GD / Hội + bấm cột sắp A→Z / Z→A. Dữ liệu GIẢ gianho31.
const { chromium } = require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
const fs=require('fs'), path=require('path'), G=path.resolve(__dirname,'..');
const o=[]; const ok=(t,d,c)=>o.push((d?'✓ ':'✗ ')+t+(c!==undefined&&!d?' — '+c:''));
(async()=>{ const b=await chromium.launch(); const loi=[];
 /* ① công tắc chung */
 const drive=require('./fakedrive.js')();
 const may = async()=>{ const ctx = await b.newContext(); await ctx.route(/googleapis\.com\/(upload\/)?drive/, drive.xuLy); const p = await ctx.newPage(); p.on('pageerror', e=>loi.push(e.message));
   await p.route(/accounts\.google|apis\.google/, r=>r.abort()); await require('./tv.js')(p); await p.goto('file://'+G+'/index.html'); await p.waitForTimeout(1500);
   await p.evaluate(async()=>{ await xongTV; try{dongHop()}catch(e){} window.coTheNoiDrive=()=>true; DR.sanSang=true; DR.online=true; DR.token='x'; DR.hetHan=Date.now()+36e5; D.cauHinh.thumuc='Tủ hồ sơ'; window.SL_KHONG_TU_KIEM=1; window.canToken=()=>Promise.resolve(true); }); return p; };
 const A = await may(), B = await may();
 await A.evaluate(()=>dongBoCauHinh('tu')); await B.evaluate(()=>dongBoCauHinh('tu')); await A.evaluate(()=>dongBoCauHinh('tu')); await B.evaluate(()=>dongBoCauHinh('tu'));
 const t1 = await A.evaluate(async()=>{ const truoc = DBN.bat(); DBN.doiChung(); await new Promise(z=>setTimeout(z, 50)); await dongBoCauHinh('tu'); return {truoc, sau:DBN.bat(), chung:DBN.chung()}; });
 const b1 = await B.evaluate(async()=>{ await dongBoCauHinh('tu'); return {bat:DBN.bat(), chung:DBN.chung()}; });
 ok('tắt ở máy A ("Tắt cho mọi máy") → máy B tự tắt sau 1 lượt đồng bộ cài đặt', t1.truoc && !t1.sau && t1.chung && !b1.bat && b1.chung, JSON.stringify({t1, b1}));
 const b2 = await B.evaluate(async()=>{ DBN.doiChung(); await dongBoCauHinh('tu'); return DBN.bat(); }); const a2 = await A.evaluate(async()=>{ await dongBoCauHinh('tu'); return DBN.bat(); });
 ok('bật lại ở máy B → máy A tự bật lại', b2 && a2, JSON.stringify({b2, a2}));
 const r1 = await A.evaluate(()=>{ DBN.doi(); const tat = !DBN.bat() && DBN.rieng() && !DBN.chung(); DBN.doi(); return {tat, lai:DBN.bat(), html:/Tắt cho mọi máy/.test(DBN.nkHTML()) && /Chỉ tắt máy này/.test(DBN.nkHTML())}; });
 ok('"Chỉ tắt máy này" vẫn có (không đổi máy khác); 💾 Sao lưu có 2 nút', r1.tat && r1.lai && r1.html, JSON.stringify(r1));
 /* ② ③ 10C */
 const dir = path.join(__dirname,'gianho31'); const files = fs.readdirSync(dir).map(n=>({n, b:fs.readFileSync(path.join(dir,n)).toString('base64')}));
 const p = await (await b.newContext({viewport:{width:1366, height:800}})).newPage(); p.on('pageerror', e=>loi.push(e.message));
 await p.route(/accounts\.google|apis\.google/, r=>r.abort()); await require('./tv.js')(p); await p.goto('file://'+G+'/index.html'); await p.waitForTimeout(1500);
 await p.evaluate(async(files)=>{ await xongTV; try{dongHop()}catch(e){} window.SL_KHONG_TU_KIEM = 1;
   for(const f of files){ const s=atob(f.b), u=new Uint8Array(s.length); for(let i=0;i<s.length;i++) u[i]=s.charCodeAt(i); const kq = await slDocFile(new File([u], f.n)); if(!kq.loi && kq.ky) try{ await slGhi(kq); }catch(e){} }
   D.cauHinh.slTab = 'mtp'; doiNgan(7); MTP.lk = '10c'; MTP.mo1(); for(let i=0;i<60 && !MTP.to31;i++) await new Promise(z=>setTimeout(z, 100));
   await KPDF.nap(); const tos = MTP.dsTo31().filter(t=>t && !t.trucTiep && /^\d{7}$/.test(t.ma)).slice(0, 3);
   tos.forEach((t, i)=>{ const k = '10c|'+t.ma+'_moi'; KPDF.S.muc[k] = {loai:'10c', ky:t.ma+'_moi', ngay:'', tong:{ma:t.ma, mau:'moi', so:1, tenChuan:'gia'+i+'.pdf'}, b:{n:0, cot:{}}, luc:new Date().toISOString(), id:'x'+i}; });
   MTP.veLai(); }, files);
 const r2 = await p.evaluate(()=>({nam:!!document.querySelector('[data-lenh="mtp.nam"]'), lo:MTP.namCo().filter(y=>!/^20\d\d$/.test(y)), chip:(document.querySelector('[data-lenh="mtp.loai"][data-a1="10c"]')||{}).textContent||''}));
 ok('10C: không có ô Năm, không còn năm lạ (như "0365"), chip = số bản 10C', !r2.nam && !r2.lo.length && /3/.test(r2.chip), JSON.stringify(r2));
 const dong = ()=>p.evaluate(()=>[...document.querySelectorAll('.p10c-bang tbody tr[data-ma]')].map(x=>x.dataset.ma));
 const tat = await dong(); const xa = await p.evaluate(()=>{ const s = document.querySelector('select[data-lenh="p10c.loc"][data-a1="xa"]'); return [...s.options].map(x=>x.value).filter(Boolean); });
 await p.evaluate(v=>{ const s = document.querySelector('select[data-lenh="p10c.loc"][data-a1="xa"]'); s.value = v; s.dispatchEvent(new Event('change', {bubbles:true})); }, xa[0]);
 await p.waitForTimeout(200); const loc = await dong();
 const nhom = await p.evaluate(()=>[...document.querySelectorAll('.p10c-bang tr.mtp-xa')].map(x=>x.textContent));
 ok('lọc Xã → chỉ còn tổ của xã đó (ít hơn toàn bộ), có lọc Điểm GD + Hội', xa.length>=1 && loc.length>0 && loc.length<=tat.length && nhom.every(t=>t.indexOf(xa[0])===0) && await p.evaluate(()=>!!document.querySelector('select[data-a1="diem"]') && !!document.querySelector('select[data-a1="hoi"]')), JSON.stringify({xa:xa.length, tat:tat.length, loc:loc.length, nhom:nhom.slice(0,2)}));
 const nhomMa = ()=>p.evaluate(()=>{ const g = []; let cur = null; document.querySelectorAll('.p10c-bang tbody tr').forEach(x=>{ if(x.classList.contains('mtp-xa')){ cur = []; g.push(cur); } else if(x.dataset.ma && cur) cur.push(x.dataset.ma); }); return g; });
 await p.click('th[data-lenh="p10c.sx"][data-a1="ma"]'); await p.waitForTimeout(150); const g1 = await nhomMa();
 const dungTang = g1.every(g=>g.every((m, i)=>!i || g[i-1]<=m));
 await p.click('th[data-lenh="p10c.sx"][data-a1="ma"]'); await p.waitForTimeout(150); const g2 = await nhomMa();
 const dungGiam = g2.every(g=>g.every((m, i)=>!i || g[i-1]>=m)) && g2.some(g=>g.length>1);
 ok('bấm cột Mã tổ → sắp A→Z, bấm lại → Z→A (trong từng nhóm điểm)', dungTang && dungGiam, JSON.stringify({g1:g1.slice(0,1), g2:g2.slice(0,1)}));
 await p.click('[data-lenh="p10c.boLoc"]'); await p.waitForTimeout(150); const bo = await dong();
 ok('✕ Bỏ lọc / sắp → về đủ như ban đầu', bo.length===tat.length, bo.length+'/'+tat.length);
 /* 3.633: thanh bên không kẹt chữ "Đang tải…" (anh 06/12) */
 const r5 = await p.evaluate(()=>({tb:(document.getElementById('tb-donvi')||{}).textContent, dv:document.getElementById('donvi').textContent}));
 ok('thanh bên hiện tên đơn vị (không kẹt "Đang tải…")', r5.tb===r5.dv && !/Đang tải/.test(r5.tb), JSON.stringify(r5));
 /* 3.631: bỏ bảng theo tháng ở 10C; đầu khung xem PDF gom 1 hàng */
 const r4 = await p.evaluate(async()=>{ MTP.veLai(); const thang = !!document.querySelector('.mtp-bang:not(.p10c-bang)'); const k = Object.keys(KPDF.S.muc).find(x=>/^10c\|/.test(x)), e = KPDF.S.muc[k];
   await luuFile('kpdf_g_10c_'+e.ky, new Blob(['%PDF-1.4'], {type:'application/pdf'})); MTP.moFile('10c', e.ky); await new Promise(z=>setTimeout(z, 400));
   const d = document.querySelector('#hop-in .mtp-dau'); return {thang, dau:d ? Math.round(d.getBoundingClientRect().height) : -1, phu:!!document.querySelector('#hop-in .hop-phu'), nut:d ? d.querySelectorAll('button').length : 0}; });
 ok('10C không còn bảng theo tháng; đầu khung xem PDF 1 hàng (≤ 48 px, nút + tên + ✕)', !r4.thang && r4.dau>0 && r4.dau<=48 && !r4.phu && r4.nut>=4, JSON.stringify(r4));
 o.forEach(x=>console.log(x)); if(loi.length) console.log('LỖI TRANG:', loi.slice(0,3).join(' | '));
 const sai = o.filter(x=>x.startsWith('✗')).length + (loi.length ? 1 : 0); console.log(sai ? '✗ '+sai+' sai' : '✓ t445 đạt hết');
 await b.close(); process.exit(sai ? 1 : 0); })();
