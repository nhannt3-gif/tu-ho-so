// t426 (3.578 — K1 bảng chia việc VIEC_CHUNG, anh 28/11 "code đi"): nạp cả bộ đọc SONG SONG (tối đa 2 file / lúc, mỗi file 1 luồng nền) + mã luồng nền dựng 1 lần.
//   Dữ liệu GIẢ tests/gianho31 + 1 file hỏng. Ý: bảng xem trước đủ file, ĐÚNG THỨ TỰ file chọn · file hỏng báo lỗi riêng, các file khác vẫn đọc · số luồng ≤ 2 ·
//   blob mã luồng nền dùng lại (cùng URL qua các file) · đọc lại cùng bộ ra cùng số dòng.
const { chromium } = require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
const fs=require('fs'), path=require('path'), G=path.resolve(__dirname,'..');
(async()=>{ const b=await chromium.launch(); const o=[], loi=[]; const ok=(t,d,c)=>o.push((d?'✓ ':'✗ ')+t+(c!==undefined&&!d?' — '+c:''));
 const p = await (await b.newContext({viewport:{width:1366, height:800}})).newPage(); p.on('pageerror', e=>loi.push(e.message));
 await p.route(/accounts\.google|apis\.google/, r=>r.abort()); await require('./tv.js')(p); await p.goto('file://'+G+'/index.html'); await p.waitForTimeout(1500);
 const dir = path.join(__dirname, 'gianho31'), ten = fs.readdirSync(dir).sort(), hong = path.join(require('os').tmpdir(), 't426_hong.xlsx');
 fs.writeFileSync(hong, 'khong phai excel');
 const ds = ten.slice(0, 3).map(n=>path.join(dir, n)).concat([hong], ten.slice(3).map(n=>path.join(dir, n)));
 await p.evaluate(()=>{ const i=document.createElement('input'); i.type='file'; i.multiple=true; i.id='xx'; document.body.appendChild(i); });
 await p.setInputFiles('#xx', ds);
 const doc = ()=>p.evaluate(async()=>{ await xongTV; try{dongHop()}catch(e){}
   let dang = 0, max = 0; const g = slDocSheet, urls = {}; const gU = slWorkerURL;
   window.slDocSheet = function(ab){ dang++; max = Math.max(max, dang); return g(ab).then(r=>{ dang--; return r; }, e=>{ dang--; throw e; }); };
   window.slWorkerURL = function(s){ const u = gU(s); urls[u] = 1; return u; };
   slDocNhieu(Array.from(document.getElementById('xx').files));
   for(let i=0;i<240 && !document.querySelector('.sl-xt');i++) await new Promise(z=>setTimeout(z, 250));
   window.slDocSheet = g; window.slWorkerURL = gU;
   return {ten:SL_NAP.map(k=>k.ten), loi:SL_NAP.map(k=>!!k.loi), dong:SL_NAP.map(k=>k.rows ? k.rows.length : 0), max, soUrl:Object.keys(urls).length,
     hang:document.querySelectorAll('.sl-xt tbody tr').length, n:slSoLuong(9)}; });
 const r1 = await doc(), ky = ds.map(x=>path.basename(x));
 ok('xem trước đủ '+ds.length+' file, đúng thứ tự file chọn', r1.hang===ds.length && JSON.stringify(r1.ten)===JSON.stringify(ky), JSON.stringify(r1.ten));
 ok('file hỏng báo lỗi riêng, file khác đọc được', r1.loi[3]===true && r1.loi.filter(Boolean).length===1 && r1.dong[0]>300 && r1.dong[1]>300 && r1.dong[7]>100, JSON.stringify(r1));
 ok('đọc song song: tối đa 2 file cùng lúc (máy ≥ 3 lõi) — không quá 2', r1.max<=2 && r1.n<=2 && (r1.n<2 || r1.max===2), JSON.stringify({max:r1.max, n:r1.n}));
 ok('mã luồng nền dựng 1 lần (1 blob cho mọi file)', r1.soUrl===1, r1.soUrl);
 await p.evaluate(()=>{ try{dongHop()}catch(e){} });
 const r2 = await doc();
 ok('đọc lại cùng bộ: cùng số dòng, vẫn 1 blob', JSON.stringify(r2.dong)===JSON.stringify(r1.dong) && r2.soUrl===1, JSON.stringify({a:r1.dong, b:r2.dong}));
 o.forEach(x=>console.log(x)); if(loi.length) console.log('LỖI TRANG:', loi.slice(0,3).join(' | '));
 const sai = o.filter(x=>x.startsWith('✗')).length + (loi.length ? 1 : 0); console.log(sai ? '✗ '+sai+' sai' : '✓ t426 đạt hết');
 await b.close(); process.exit(sai ? 1 : 0);
})();
