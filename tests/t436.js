// t436 (3.622 — TK 1 rà mã kho Ma trận PDF 05/12, anh 06/12 "nhận các góp ý từ TK 1 để xem lại nếu đúng thì sửa lỗi"): KPDF.dongBo (js/99ia), Drive GIẢ.
//   ① đọc sổ so_ma_tran_pdf.json trên Drive lỗi → KHÔNG ghi đè sổ Drive bằng sổ máy này (mất mục máy khác) · ② gọi dongBo lúc đang chạy → xong lượt chạy bù 1 lượt.
const { chromium } = require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
const path=require('path'), G=path.resolve(__dirname,'..');
(async()=>{ const b=await chromium.launch(); const o=[], loi=[]; const ok=(t,d,c)=>o.push((d?'✓ ':'✗ ')+t+(c!==undefined&&!d?' — '+c:''));
 const p = await (await b.newContext()).newPage(); p.on('pageerror', e=>loi.push(e.message));
 await p.route(/accounts\.google|apis\.google/, r=>r.abort()); await require('./tv.js')(p); await p.goto('file://'+G+'/index.html'); await p.waitForTimeout(1500);
 const r = await p.evaluate(async()=>{ await xongTV; try{dongHop()}catch(e){}
   const goi = []; let hong = true;
   window.coTheNoiDrive = ()=>true; DR.sanSang = true; window.baoDamDuong = ()=>Promise.resolve('TM');
   window.goiDrive = (u, op)=>{ const d = decodeURIComponent(u); goi.push((op && op.method || 'GET')+' '+d);
     if(/name='so_ma_tran_pdf\.json'/.test(d)) return Promise.resolve({files:[{id:'SO1', modifiedTime:'2026-12-05T00:00:00Z'}]});
     if(/files\/SO1\?alt=media/.test(d)) return hong ? Promise.reject(new Error('mạng chập chờn')) : Promise.resolve({v:1, muc:{}, xoa:{}});
     return Promise.resolve({id:'X'}); };
   await KPDF.nap(); goi.length = 0; await KPDF.dongBo();
   const ghiSo1 = goi.filter(g=>/upload/.test(g) && /SO1/.test(g)).length;
   hong = false; goi.length = 0; await KPDF.dongBo(); const ghiSo2 = goi.filter(g=>/upload/.test(g) && /SO1/.test(g)).length;
   goi.length = 0; const a = KPDF.dongBo(), c = KPDF.dongBo(); await a; await c; for(let i=0;i<30 && KPDF.dongDang;i++) await new Promise(z=>setTimeout(z, 50));
   const tim = goi.filter(g=>/name='so_ma_tran_pdf\.json'/.test(g)).length;
   return {ghiSo1, ghiSo2, tim}; });
 ok('① đọc sổ Drive lỗi → không ghi đè sổ Drive (lượt sau đọc được thì ghi bình thường)', r.ghiSo1===0 && r.ghiSo2===1, JSON.stringify(r));
 ok('② gọi đồng bộ lúc đang chạy → xong lượt chạy bù đúng 1 lượt', r.tim===2, JSON.stringify(r));
 o.forEach(x=>console.log(x)); if(loi.length) console.log('LỖI TRANG:', loi.slice(0,3).join(' | '));
 const sai = o.filter(x=>x.startsWith('✗')).length + (loi.length ? 1 : 0); console.log(sai ? '✗ '+sai+' sai' : '✓ t436 đạt hết');
 await b.close(); process.exit(sai ? 1 : 0);
})();
