// t429 (3.598 A11 — anh 03/12 "dữ liệu load bị chậm và đơ màn hình, trong cùng 1 ngày mà cứ đọc lại dữ liệu khi đóng trình duyệt và mở lại" → "code và gộp"):
//   mở app chỉ DỰNG SẴN kỳ đang dùng + tháng liền trước (trước: tới 12 tháng); ⚡ Giữ sẵn 12 tháng → như cũ; tháng khác mở tới vẫn dựng được.
//   Dữ liệu GIẢ gianho31 (T8) chép ra 11 tháng.
const { chromium } = require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
const fs=require('fs'), path=require('path'), G=path.resolve(__dirname,'..');
(async()=>{ const b=await chromium.launch(); const o=[], loi=[]; const ok=(t,d,c)=>o.push((d?'✓ ':'✗ ')+t+(c!==undefined&&!d?' — '+c:''));
 const dir = path.join(__dirname,'gianho31'); const files = fs.readdirSync(dir).filter(n=>!/31-07/.test(n)).map(n=>({n, b:fs.readFileSync(path.join(dir,n)).toString('base64')}));
 const ctx = await b.newContext({viewport:{width:1366, height:800}});
 const mo = async ()=>{ const p = await ctx.newPage(); p.on('pageerror', e=>loi.push(e.message)); await p.route(/accounts\.google|apis\.google/, r=>r.abort()); await require('./tv.js')(p);
   await p.goto('file://'+G+'/index.html'); await p.waitForTimeout(1500); await p.evaluate(async()=>{ await xongTV; try{dongHop()}catch(e){} }); return p; };
 const p = await mo();
 const n = await p.evaluate(async(files)=>{ window.SL_KHONG_TU_KIEM = 1; let n = 0;
   for(const f of files){ const bin=atob(f.b), u=new Uint8Array(bin.length); for(let i=0;i<bin.length;i++) u[i]=bin.charCodeAt(i); const kq0 = await slDocFile(new File([u], f.n)); if(kq0.loi || !kq0.ky) continue;
     for(let m=1;m<=11;m++){ const kq = Object.assign({}, kq0), ky = '2026-'+String(m).padStart(2,'0'); kq.ky = ky; kq.ngay = tdnCuoiKy(ky); try{ await slGhi(kq); n++; }catch(e){} } }
   return KHO.dsBang('hstd').length; }, files);
 await p.close();
 const doi = async (p)=>p.evaluate(async()=>{ for(let i=0;i<300 && !(slNapSan.da && !SL_SAN_NAP.chay && SL_SAN_NAP.tong);i++){ if(!slNapSan.da){ D.cauHinh.slTab = 'nap'; doiNgan(7); } await new Promise(z=>setTimeout(z, 100)); }
   return {tong:SL_SAN_NAP.tong, ks:Object.keys(TO_KS).sort(), sel:(document.querySelector('[data-lenh="nkt.giu"]') || {}).value || null}; });
 /* mở lại (mặc định) */
 const p2 = await mo(); const r1 = await doi(p2);
 const kyMoi = await p2.evaluate(()=>KHO.dsKyHS()[0]);
 ok('mở lại app: chỉ dựng sẵn 2 kỳ (kỳ đang dùng + tháng liền trước), không dựng 11 tháng', n===11 && r1.tong===2 && r1.ks.length===2 && r1.ks.join()==='2026-10,2026-11', JSON.stringify({n, r1}));
 const r2 = await p2.evaluate(async()=>{ const t = performance.now(); const K = await toNap('2026-03'); return {to:K && K.to ? Object.keys(K.to).length : 0, ks:Object.keys(TO_KS).length, ms:Math.round(performance.now()-t)}; });
 ok('tháng khác (T3) mở tới vẫn dựng được, có tổ; sau đó giữ trong phiên', r2.to>0 && r2.ks===3, JSON.stringify(r2));
 const r3 = await p2.evaluate(()=>{ slNapThem(SL_KY || '2026-11'); const s = document.querySelector('[data-lenh="nkt.giu"]'); const v = s ? [...s.options].map(x=>x.value+(x.selected?'*':'')).join() : ''; dongHop(); return v; });
 ok('⋯ ⚡ Giữ sẵn có lựa chọn "2 tháng (mở app nhanh)" mặc định + 12 tháng + tất cả', r3==='nhanh*,12,all', r3);
 await p2.evaluate(()=>{ D.cauHinh.slGiu = '12'; luu(); }); await p2.waitForTimeout(500); await p2.close();
 const p3 = await mo(); const r4 = await doi(p3);
 ok('chọn ⚡ Giữ sẵn 12 tháng → mở lại dựng sẵn như cũ (11 tháng)', r4.tong===11, JSON.stringify(r4));
 await p3.close();
 o.forEach(x=>console.log(x)); if(loi.length) console.log('LỖI TRANG:', loi.slice(0,3).join(' | '));
 const sai = o.filter(x=>x.startsWith('✗')).length + (loi.length ? 1 : 0); console.log(sai ? '✗ '+sai+' sai' : '✓ t429 đạt hết');
 await b.close(); process.exit(sai ? 1 : 0);
})();
