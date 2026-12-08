// t448 (3.636 T1 — KY_THUAT_MOI_0512 mục 4, anh 05/12 "chép file vào repo" + 08/12 mở host cdn.sheetjs.com): SheetJS 0.20.3 trong js/thu_vien (js/01 bộ nạp).
//   ① nạp bản 0.20.3, cất theo khóa số bản · ② máy cũ đã cất 0.18.5 → tải bản mới (không dùng mãi bản cũ) · ③ mất mạng ngay sau cập nhật → tạm dùng bản cũ, app vẫn chạy ·
//   ④ file bị sửa (sai dấu SHA-384) → không nạp, dùng bản cũ · ⑤ luồng phụ đọc Excel dùng bản mới · ⑥ xuất + đọc lại Excel. (So 26 file mẫu cũ / mới: công cụ ngoài, kết quả ghi CHANGELOG.)
const { chromium } = require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
const fs=require('fs'), path=require('path'), G=path.resolve(__dirname,'..');
const o=[]; const ok=(t,d,c)=>o.push((d?'✓ ':'✗ ')+t+(c!==undefined&&!d?' — '+c:''));
const CU = fs.readFileSync(path.join(__dirname,'lib/xlsx-0.18.5/package/dist/xlsx.full.min.js'), 'utf8');
(async()=>{ const b=await chromium.launch(); const loi=[]; const ctx = await b.newContext(); const p = await ctx.newPage(); p.on('pageerror', e=>loi.push(e.message));
 await p.route(/accounts\.google|apis\.google/, r=>r.abort()); await require('./tv.js')(p);
 const mo = async()=>{ await p.goto('file://'+G+'/index.html'); await p.waitForTimeout(1500); return p.evaluate(async()=>{ await xongTV; return {v:window.XLSX && XLSX.version, loi:TV.loi.slice(), moi:!!(await tvDoc('xlsx@0.20.3'))}; }); };
 const r1 = await mo();
 ok('① nạp SheetJS 0.20.3 từ repo, cất theo khóa số bản xlsx@0.20.3', r1.v==='0.20.3' && r1.moi && !r1.loi.length, JSON.stringify(r1));
 await p.evaluate(async(cu)=>{ await tvGhi('xlsx', cu); const db = await khoTV(); await new Promise(z=>{ const t = db.transaction('t','readwrite'); t.objectStore('t').delete('xlsx@0.20.3'); t.oncomplete = z; }); }, CU);
 const r2 = await mo();
 ok('② máy cũ đã cất 0.18.5 → tự tải bản mới 0.20.3', r2.v==='0.20.3' && r2.moi, JSON.stringify(r2));
 await p.evaluate(async()=>{ const db = await khoTV(); await new Promise(z=>{ const t = db.transaction('t','readwrite'); t.objectStore('t').delete('xlsx@0.20.3'); t.oncomplete = z; }); });
 await p.route(/tv\.repo\.test\/js\/thu_vien\/xlsx/, r=>r.abort());
 const r3 = await mo();
 ok('③ chưa tải được bản mới (mất mạng) → tạm dùng bản cũ đã cất, app vẫn đọc được Excel', r3.v==='0.18.5' && !r3.loi.length, JSON.stringify(r3));
 await p.unroute(/tv\.repo\.test\/js\/thu_vien\/xlsx/); await p.route(/tv\.repo\.test\/js\/thu_vien\/xlsx/, r=>r.fulfill({body:'window.XLSX_GIA=1;', contentType:'text/javascript'}));
 const r4 = await mo(); const gia = await p.evaluate(()=>!!window.XLSX_GIA);
 ok('④ file thư viện bị sửa (sai dấu SHA-384) → không chạy, dùng bản cũ', r4.v==='0.18.5' && !gia && !r4.moi, JSON.stringify({r4, gia}));
 await p.unroute(/tv\.repo\.test\/js\/thu_vien\/xlsx/); await require('./tv.js')(p);
 const r5 = await mo();
 const r6 = await p.evaluate(async()=>{ const src = await tvMa('xlsx'); const wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet([['Mã tổ', 'Dư nợ'], ['0000001', 1234567]]), 'Thu');
   const u = XLSX.write(wb, {type:'array', bookType:'xlsx'}); const s = await slDocSheet(u); return {worker:/0\.20\.3/.test(String(src).slice(0, 400000)) && String(src).indexOf('version="0.20.3"')>=0, doc:JSON.stringify(s[0].rows)}; });
 ok('⑤ luồng phụ đọc Excel dùng mã bản mới · ⑥ xuất rồi đọc lại Excel đúng', r5.v==='0.20.3' && r6.worker && r6.doc==='[["Mã tổ","Dư nợ"],["0000001",1234567]]', JSON.stringify(r6));
 o.forEach(x=>console.log(x)); if(loi.length) console.log('LỖI TRANG:', loi.slice(0,3).join(' | '));
 const sai = o.filter(x=>x.startsWith('✗')).length + (loi.length ? 1 : 0); console.log(sai ? '✗ '+sai+' sai' : '✓ t448 đạt hết');
 await b.close(); process.exit(sai ? 1 : 0); })();
