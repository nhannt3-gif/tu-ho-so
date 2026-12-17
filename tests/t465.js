// t465 (3.666 — anh 17/12 "tiếp tối ưu"; đo Sao kê toàn PGD: định dạng tiền 1,5–1,7 s / báo cáo): tdnTien dùng 1 bộ định dạng dựng sẵn, coChuHTML đổi chuỗi trực tiếp — KẾT QUẢ Y HỆT.
//   ① tdnTien = cách cũ trên > 20.000 số (âm, lẻ, 0, -0, rỗng, chuỗi số, NaN, rất lớn) · ② coChuHTML = cách cũ trên > 5.000 chuỗi (& < > " nbsp, tiếng Việt, ký tự lạ, số, null)
//   ③ báo cáo Sao kê theo chương trình + TK 105 toàn PGD (bộ GIẢ gia31): HTML ra giống TỪNG KÝ TỰ hàm cũ, và nhanh hơn
const { chromium } = require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
const fs=require('fs'), path=require('path'), G=path.resolve(__dirname,'..');
const o=[]; const ok=(t,d,c)=>o.push((d?'✓ ':'✗ ')+t+(c!==undefined&&!d?' — '+c:''));
(async()=>{ const b=await chromium.launch(); const loi=[]; const p = await (await b.newContext({viewport:{width:1366, height:800}})).newPage(); p.on('pageerror', e=>loi.push(e.message));
 await p.route(/accounts\.google|apis\.google/, r=>r.abort()); await require('./tv.js')(p); await p.goto('file://'+G+'/index.html'); await p.waitForTimeout(1500);
 const r12 = await p.evaluate(async()=>{ await xongTV; try{dongHop()}catch(e){}
   window.cuT = n=>Math.round(n||0).toLocaleString('vi-VN').replace(/,/g,'.'); window.cuC = s=>{ const d=document.createElement('div'); d.textContent=s||''; return d.innerHTML.replace(/"/g,'&quot;'); };
   const so = [0, -0, 0.4, -0.4, 0.5, -0.5, 1, -1, 999, 1000, -1000, 1234567.5, -1234567.49, 1e15, -9876543210, null, undefined, '', '12345', NaN, 2.5, -2.5];
   for(let i=0;i<20000;i++) so.push((Math.random()-0.3)*Math.pow(10, Math.floor(Math.random()*13)));
   const chu = [null, undefined, 0, 1, '', 'a&b<c>"d\'e', 'x\u00a0y', 'Nguyễn Thị Giả', '<b>', '&amp;', 'a\nb\tc', '🖼 2', 12.5, true, false];
   for(let i=0;i<5000;i++) chu.push(Array.from({length:12}, ()=>String.fromCharCode(32+Math.floor(Math.random()*400))).join('')+'&<>"\u00a0'.charAt(i%5));
   return {nT:so.length, lT:so.filter(v=>cuT(v)!==tdnTien(v)).map(String).slice(0, 5), nC:chu.length, lC:chu.filter(v=>cuC(v)!==coChuHTML(v)).map(String).slice(0, 5)}; });
 ok('① tdnTien y hệt cách cũ trên '+r12.nT+' số', r12.lT.length===0, JSON.stringify(r12.lT));
 ok('② coChuHTML y hệt cách cũ trên '+r12.nC+' chuỗi', r12.lC.length===0, JSON.stringify(r12.lC));
 const dir = path.join(__dirname, 'gia31'); const files = fs.readdirSync(dir).map(n=>({n, b:fs.readFileSync(path.join(dir,n)).toString('base64')}));
 await p.evaluate(async(files)=>{ D.cauHinh.daXemMoi = CO_GI_MOI.ban; window.SL_KHONG_TU_KIEM = 1; let ky = '';
   for(const f of files){ const s=atob(f.b), u=new Uint8Array(s.length); for(let i=0;i<s.length;i++) u[i]=s.charCodeAt(i); const kq = await slDocFile(new File([u], f.n)); if(!kq.loi && kq.ky){ try{ await slGhi(kq); }catch(e){} if(kq.loai==='hstd') ky = kq.ky; } }
   D.cauHinh.slTab = 'sk'; doiNgan(7); const C = skCH(); C.ky = ky; C.xa = ''; C.diem = ''; C.hoi = ''; C.to = ''; veSaoKe();
   for(let i=0;i<120 && !(SK_K && SK_K.ky===ky);i++) await new Promise(z=>setTimeout(z, 250)); }, files);
 const lam = k=>p.evaluate(async k=>{ const C = skCH(); C.bc = {}; C.bc[k] = 1; C.man = 'xem'; veSaoKe(); await new Promise(z=>setTimeout(z, 300));
   const f = document.getElementById('sk-xem-khung'), t0 = performance.now(); await skXem(); for(let i=0;i<600 && !(f.contentWindow && f.contentWindow.TR_XONG);i++) await new Promise(z=>setTimeout(z, 50));
   return {ms:Math.round(performance.now()-t0), html:f.trGoc || ''}; }, k);
 for(const k of ['ct', 'b105']){
   const moi = await lam(k); await p.evaluate(()=>{ window.__T = tdnTien; window.__C = coChuHTML; window.tdnTien = cuT; window.coChuHTML = cuC; });
   const cu = await lam(k); await p.evaluate(()=>{ window.tdnTien = window.__T; window.coChuHTML = window.__C; });
   const bo = h=>h.replace(/\d{1,2}\/\d{1,2}\/\d{4},? \d{1,2}:\d{2}(:\d{2})?|\d{2}:\d{2} \d{2}\/\d{2}\/\d{4}/g, '');   /* giờ lập báo cáo */
   ok('③ Sao kê '+k+' toàn PGD: HTML giống từng ký tự hàm cũ ('+moi.html.length+' ký tự), '+cu.ms+' → '+moi.ms+' ms', moi.html.length>10000 && bo(moi.html)===bo(cu.html), 'dài '+moi.html.length+'/'+cu.html.length); }
 o.forEach(x=>console.log(x)); if(loi.length) console.log('LỖI TRANG:', loi.slice(0,3).join(' | '));
 const sai = o.filter(x=>x.startsWith('✗')).length + (loi.length ? 1 : 0); console.log(sai ? '✗ '+sai+' sai' : '✓ t465 đạt hết');
 await b.close(); process.exit(sai ? 1 : 0); })();
