// t449 (3.637 — anh 08/12 "dạo này anh thấy Drive hay hỏi đăng nhập lại" → "em cứ tối ưu cách tốt nhất", ưu tiên bản web máy tính): xin lại quyền Drive theo cú bấm.
//   Google giả (initTokenClient đếm số lần mở cửa sổ). ① việc ngầm lúc quyền hết → KHÔNG mở cửa sổ, hoãn vào hàng chờ, chip "chờ cấp lại quyền" ·
//   ② cú bấm kế tiếp của anh → xin lại 1 lần, hàng chờ tự chạy, việc hoãn xong · ③ quyền còn < 5 phút + bấm → xin lại trước khi hết · ④ quyền còn dài → bấm không hỏi ·
//   ⑤ chưa từng nối → bấm không hỏi · ⑥ việc ngầm hỏi trùng → 1 chỗ trong hàng chờ.
const { chromium } = require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
const path=require('path'), G=path.resolve(__dirname,'..');
const o=[]; const ok=(t,d,c)=>o.push((d?'✓ ':'✗ ')+t+(c!==undefined&&!d?' — '+c:''));
(async()=>{ const b=await chromium.launch(); const loi=[]; const ctx = await b.newContext(); const p = await ctx.newPage(); p.on('pageerror', e=>loi.push(e.message));
 await p.route(/accounts\.google|apis\.google/, r=>r.abort()); await require('./tv.js')(p);
 let goi = 0; await p.route(/googleapis\.com\//, r=>{ goi++; r.fulfill({status:200, contentType:'application/json', body:'{"files":[]}'}); });
 await p.goto('file://'+G+'/index.html'); await p.waitForTimeout(1500);
 await p.evaluate(async()=>{ await xongTV; try{dongHop()}catch(e){} window.SL_KHONG_TU_KIEM = 1; window.coTheNoiDrive = ()=>true; DR.online = true;
   window.MO_GG = 0; window.napGIS = ()=>Promise.resolve(true);
   window.google = {accounts:{oauth2:{initTokenClient:o=>({requestAccessToken:()=>{ MO_GG++; setTimeout(()=>o.callback({access_token:'moi'+MO_GG, expires_in:3600}), 20); }})}}};
   DR.token = 'cu'; DR.hetHan = Date.now()-1000; DR.sanSang = true; drCatQuyen(); });
 const r1 = await p.evaluate(async()=>{ window.__p = goiDrive('https://www.googleapis.com/drive/v3/files?q=thu'); window.__p2 = goiDrive('https://www.googleapis.com/drive/v3/files?q=thu'); await new Promise(z=>setTimeout(z, 200));
   return {mo:MO_GG, cho:DR.choQuyen, hang:DR.hangCho.length, chip:(document.getElementById('chip-drive')||{}).textContent||''}; });
 ok('① việc ngầm lúc quyền hết → không mở cửa sổ Google, hoãn vào hàng chờ, chip "chờ cấp lại quyền"', r1.mo===0 && r1.cho && r1.hang===1 && /chờ cấp lại quyền/.test(r1.chip), JSON.stringify(r1));
 ok('⑥ việc ngầm hỏi trùng 1 địa chỉ → 1 chỗ trong hàng chờ', r1.hang===1, String(r1.hang));
 const g0 = goi; await p.mouse.click(600, 400); await p.waitForTimeout(500);
 const r2 = await p.evaluate(async()=>{ const x = await Promise.race([Promise.all([__p, __p2]).then(()=>'xong'), new Promise(z=>setTimeout(()=>z('treo'), 2000))]); return {mo:MO_GG, tok:DR.token, cho:!!DR.choQuyen, hang:DR.hangCho.length, x}; });
 ok('② cú bấm kế tiếp → xin lại quyền 1 lần (cửa sổ tự đóng), hàng chờ tự chạy, 2 việc hoãn đều xong', r2.mo===1 && r2.tok==='moi1' && !r2.cho && r2.hang===0 && r2.x==='xong' && goi>g0, JSON.stringify(r2));
 await p.evaluate(()=>{ DR.hetHan = Date.now()+3*60000; DR.bamThu = 0; }); await p.mouse.click(600, 420); await p.waitForTimeout(300);
 const r3 = await p.evaluate(()=>({mo:MO_GG, tok:DR.token}));
 ok('③ quyền còn < 5 phút + anh bấm → xin lại trước khi hết', r3.mo===2 && r3.tok==='moi2', JSON.stringify(r3));
 await p.evaluate(()=>{ DR.bamThu = 0; }); await p.mouse.click(600, 440); await p.waitForTimeout(300);
 const r4 = await p.evaluate(()=>MO_GG);
 ok('④ quyền còn dài → bấm không hỏi Google', r4===2, String(r4));
 await p.waitForTimeout(5000); await p.evaluate(()=>{ DR.token = null; DR.sanSang = false; drCatQuyen(); DR.bamThu = 0; DR.choQuyen = false; window.MO_GG = 0; DB_BAM_DAU = true; }); await p.mouse.click(600, 460);   /* lần bấm đầu sau mở app (3.48) đã dùng */ await p.waitForTimeout(300);
 const r5 = await p.evaluate(()=>MO_GG);
 ok('⑤ chưa từng nối trên máy (lần bấm đầu 3.48 đã dùng) → bấm không tự hỏi Google', r5===0, String(r5));
 o.forEach(x=>console.log(x)); if(loi.length) console.log('LỖI TRANG:', loi.slice(0,3).join(' | '));
 const sai = o.filter(x=>x.startsWith('✗')).length + (loi.length ? 1 : 0); console.log(sai ? '✗ '+sai+' sai' : '✓ t449 đạt hết');
 await b.close(); process.exit(sai ? 1 : 0); })();
