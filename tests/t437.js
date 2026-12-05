// t437 (3.623 — TK 1 rà mã SOPDF 05/12 ý (1), anh 06/12 "nhận các góp ý từ TK 1 … nếu đúng thì sửa lỗi"): KQPDF.toCua (js/99b) chuẩn hóa tên tổ 1 lần / điểm.
//   Dữ liệu GIẢ: so từng dòng cách mới (toCua) với cách cũ (toCuaCu) → cùng tổ (hoặc cùng trống); đệm không lộ ra Object.keys; thêm tổ → dựng lại đệm; nhanh hơn.
const { chromium } = require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
const path=require('path'), G=path.resolve(__dirname,'..');
(async()=>{ const b=await chromium.launch(); const o=[], loi=[]; const ok=(t,d,c)=>o.push((d?'✓ ':'✗ ')+t+(c!==undefined&&!d?' — '+c:''));
 const p = await (await b.newContext()).newPage(); p.on('pageerror', e=>loi.push(e.message));
 await p.route(/accounts\.google|apis\.google/, r=>r.abort()); await require('./tv.js')(p); await p.goto('file://'+G+'/index.html'); await p.waitForTimeout(1500);
 const r = await p.evaluate(async()=>{ await xongTV; try{dongHop()}catch(e){}
   const ho = ['Nguyễn','Trần','Lê','Phạm','Võ'], dem = ['Văn','Thị','Hữu','Minh'], ten = ['An','Bình','Cường','Dũng','Hoa','Lan','Mai','Nam','Phúc','Quý','Sơn'];
   const dv = ['11','12','13','14'], hoi = ['HND','HPN','HCCB','DTN'];
   let s = 7; const rd = n => { s = (s*1103515245+12345) % 2147483648; return s % n; };
   const ATo = {}, ten1 = [];
   for(let i=0;i<70;i++){ const t = ho[rd(5)]+' '+dem[rd(4)]+' '+ten[rd(11)]+(i%9===0 ? ' Nhỏ' : ''); const ma = String(9900000+i); ATo[ma] = {t:{ma:ma, ten:t, dv:dv[i%4]}, dn:0}; ten1.push(t); }
   ATo['9900099'] = {t:{ma:'9900099', ten:ten1[3], dv:dv[3%4]}, dn:0};   /* trùng tên + cùng Hội → phải trống */
   const rows = [];
   for(let i=0;i<4000;i++){ const t = ten1[rd(70)], k = rd(6);
     const v = k===0 ? t : k===1 ? t.toUpperCase() : k===2 ? t.split(' ').slice(0,2).join(' ') : k===3 ? t+' A' : k===4 ? 'Không Có Tên '+i : '  '+t.toLowerCase()+' ';
     rows.push({ten:v, hoi:hoi[rd(4)]}); }
   let khac = 0, co = 0, mau = '';
   rows.forEach(x=>{ const a = KQPDF.toCua(x, x.hoi, ATo), c = KQPDF.toCuaCu(x, x.hoi, ATo); if(a!==c){ khac++; if(!mau) mau = x.ten+'|'+x.hoi; } if(a) co++; });
   const an = Object.keys(ATo).indexOf('__chuan')<0 && Object.keys(ATo).length===71;
   const moi = {t:{ma:'9900200', ten:'Đặng Văn Tổ Mới', dv:'11'}, dn:0}; ATo['9900200'] = moi;
   const themOK = KQPDF.toCua({ten:'Đặng Văn Tổ Mới'}, 'HND', ATo)===moi;
   const do1 = f=>{ const t0 = performance.now(); for(let l=0;l<3;l++) rows.forEach(x=>f(x, x.hoi, ATo)); return performance.now()-t0; };
   const cu = do1(KQPDF.toCuaCu), nh = do1(KQPDF.toCua);
   return {khac, co, n:rows.length, mau, an, themOK, cu:Math.round(cu), nh:Math.round(nh)}; });
 ok('4.000 dòng giả: cách mới ra đúng tổ như cách cũ (kể cả trùng tên → trống, tên cụt, khác Hội)', r.khac===0 && r.co>300 && r.co<r.n, JSON.stringify(r));
 ok('đệm ẩn: Object.keys(bảng tổ) không thấy __chuan', r.an, JSON.stringify(r));
 ok('thêm tổ vào bảng sau khi đã đệm → dựng lại, ghép được tổ mới', r.themOK, JSON.stringify(r));
 ok('nhanh hơn cách cũ (cũ '+r.cu+' ms / mới '+r.nh+' ms)', r.nh*3<r.cu, JSON.stringify(r));
 o.forEach(x=>console.log(x)); if(loi.length) console.log('LỖI TRANG:', loi.slice(0,3).join(' | '));
 const sai = o.filter(x=>x.startsWith('✗')).length + (loi.length ? 1 : 0); console.log(sai ? '✗ '+sai+' sai' : '✓ t437 đạt hết');
 await b.close(); process.exit(sai ? 1 : 0);
})();
