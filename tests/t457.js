// t457 (3.657 — anh 12/12 "các chỗ lưu có thống nhất với nhau hay mỗi tab lưu 1 kiểu" → "code hết và gộp"): MA TRẬN CHỐT THÁNG lưu máy dạng bảng GỌN như kho số liệu (js/99k MTT.gon).
//   ① chốt T8 → mtt_2026-08 dạng gọn (đa số cột mảng số liền khối); KHO.maTran đọc ra y hệt dạng cũ (cả mở cột cần)
//   ② bản cũ (mảng thường) vẫn đọc được, máy rảnh tự đổi dạng gọn, số liệu không đổi · ③ đẩy Drive (JSON) → mảng thường, không khóa "gon"
//   ④ sổ khóa máy: tools/so_khoa_may.py --la rỗng (mọi khóa localStorage / sessionStorage đã ghi sổ). Dữ liệu GIẢ gianho31.
const { chromium } = require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
const fs=require('fs'), path=require('path'), G=path.resolve(__dirname,'..');
const o=[]; const ok=(t,d,c)=>o.push((d?'✓ ':'✗ ')+t+(c!==undefined&&!d?' — '+c:''));
(async()=>{ const b=await chromium.launch(); const loi=[]; const p = await (await b.newContext({viewport:{width:1366, height:800}})).newPage(); p.on('pageerror', e=>loi.push(e.message));
 await p.route(/accounts\.google|apis\.google/, r=>r.abort()); await require('./tv.js')(p); await p.goto('file://'+G+'/index.html'); await p.waitForTimeout(1500);
 const dir = path.join(__dirname,'gianho31'); const files = fs.readdirSync(dir).map(n=>({n, b:fs.readFileSync(path.join(dir,n)).toString('base64')}));
 const r = await p.evaluate(async(files)=>{ await xongTV; try{dongHop()}catch(e){} window.SL_KHONG_TU_KIEM = 1;
   for(const f of files){ const s=atob(f.b), u=new Uint8Array(s.length); for(let i=0;i<s.length;i++) u[i]=s.charCodeAt(i); const kq = await slDocFile(new File([u], f.n)); if(!kq.loi && kq.ky) try{ await slGhi(kq); }catch(e){} }
   const th = '2026-08', id = 'mtt_'+th; await MTT.chot(th);
   const g = await docFile(id), dem = {gon:0, mang:0};
   ['mon', 'to', 'diem'].forEach(k=>Object.keys(g[k].cot).forEach(f=>{ const c = g[k].cot[f]; if(ArrayBuffer.isView(c) || (c && c.i && ArrayBuffer.isView(c.i))) dem.gon++; else dem.mang++; }));
   const cu = JSON.parse(JSON.stringify(g, slJsonThay)), chu = x=>JSON.stringify(x);
   const m1 = await KHO.maTran(th), m1c = await KHO.maTran(th, {bang:['mon'], cot:{mon:['ku', 'dn']}});
   const js = JSON.stringify(g, slJsonThay), jsOk = !/"gon"/.test(js) && Array.isArray(JSON.parse(js).mon.cot.dn || JSON.parse(js).mon.cot[Object.keys(g.mon.cot)[0]].i || []);
   /* ② ghi lại dạng cũ → đọc được → tự đổi */
   await luuFile(id, cu); const m2 = await KHO.maTran(th), m2c = await KHO.maTran(th, {bang:['mon'], cot:{mon:['ku', 'dn']}}); const laCu = !(await docFile(id)).gon;
   for(let i=0;i<40;i++){ const x = await docFile(id); if(x && x.gon) break; await new Promise(z=>setTimeout(z, 300)); }
   const sau = await docFile(id), m3 = await KHO.maTran(th);
   const tom = m=>chu({mon:m.mon, to:m.to, diem:m.diem, tong:m.tong});
   return {gon:!!g.gon, dem, n:g.mon.n, giong:tom(m1)===tom(m2), giongCot:chu(m1c.mon)===chu(m2c.mon), jsOk, laCu, daDoi:!!(sau && sau.gon), giongSau:tom(m3)===tom(m2), nMon:m1.mon.length}; }, files);
 ok('① chốt ma trận → lưu máy dạng gọn (đa số cột mảng số liền khối); KHO.maTran đọc ra y hệt dạng cũ (cả mở cột cần)', r.gon && r.dem.gon>r.dem.mang && r.giong && r.giongCot && r.nMon>0, JSON.stringify(r));
 ok('② bản cũ (mảng thường) vẫn đọc được, máy rảnh tự đổi dạng gọn, số liệu không đổi', r.laCu && r.daDoi && r.giongSau, JSON.stringify(r));
 ok('③ đẩy Drive (JSON): mảng thường, không có khóa "gon"', r.jsOk, JSON.stringify(r));
 const la = require('child_process').execSync('python3 '+path.join(G, 'tools', 'so_khoa_may.py')+' --la').toString().trim();
 const so = JSON.parse(fs.readFileSync(path.join(G, 'tests', 'khoa_may.json'), 'utf8')).khoa, trong = Object.keys(so).filter(k=>!so[k]);
 ok('④ sổ khóa máy: mọi khóa localStorage / sessionStorage trong code đã ghi sổ, đủ mô tả', !la && !trong.length, la+' | '+trong.join());
 o.forEach(x=>console.log(x)); if(loi.length) console.log('LỖI TRANG:', loi.slice(0,3).join(' | '));
 const sai = o.filter(x=>x.startsWith('✗')).length + (loi.length ? 1 : 0); console.log(sai ? '✗ '+sai+' sai' : '✓ t457 đạt hết');
 await b.close(); process.exit(sai ? 1 : 0); })();
