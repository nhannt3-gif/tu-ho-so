// t444 (3.629 — TĐ1 THAM_DINH_0512, anh 05/12 "chỉ sửa lỗi"): bộ đệm chạy không mạng bản máy tính (dt-sw.js, kho 'tuhoso-may') KHÔNG phình theo bản.
//   Máy chủ tạm localhost đổi số bản (?v= trong index.html + tên kho dt-sw.js) 3 lần → mở app mỗi bản → kho chỉ giữ 1 bản / tệp; mất mạng vẫn mở được. Không dữ liệu thật.
const { chromium } = require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
const path = require('path'), http = require('http'), fs = require('fs');
const GOC = path.resolve(__dirname, '..'), BAN0 = (fs.readFileSync(path.join(GOC, 'js/02-nen.js'), 'utf8').match(/APP_BAN\s*=\s*'([^']+)'/) || [])[1];
let BAN = BAN0;
const sv = http.createServer((q, r)=>{ let f = decodeURIComponent(q.url.split('?')[0]); if(f.endsWith('/')) f += 'index.html'; const p = path.join(GOC, f);
  if(!p.startsWith(GOC) || !fs.existsSync(p) || fs.statSync(p).isDirectory()){ r.writeHead(404); return r.end(); }
  const t = {'.html':'text/html', '.js':'application/javascript', '.css':'text/css', '.json':'application/json'}[path.extname(p)] || 'application/octet-stream';
  r.writeHead(200, {'Content-Type':t+'; charset=utf-8', 'Cache-Control':'no-store'});
  if(/index\.html$|dt-sw\.js$/.test(p)) return r.end(fs.readFileSync(p, 'utf8').split('?v='+BAN0).join('?v='+BAN).split('tuhoso-dt-'+BAN0).join('tuhoso-dt-'+BAN));
  fs.createReadStream(p).pipe(r); });
(async()=>{ await new Promise(r=>sv.listen(0, '127.0.0.1', r)); const url = 'http://127.0.0.1:'+sv.address().port+'/index.html';
 const b = await chromium.launch(); const ctx = await b.newContext(); const p = await ctx.newPage(); const o = [], ok = (t, d, c)=>o.push((d ? '✓ ' : '✗ ')+t+(c!==undefined && !d ? ' — '+c : ''));
 await p.route(/accounts\.google|apis\.google|cdnjs/, r=>r.abort());
 const dem = ()=>p.evaluate(async()=>{ const c = await caches.open('tuhoso-may'), ks = await c.keys(), v = {}; ks.forEach(q=>{ const x = new URL(q.url).searchParams.get('v'); if(x) v[x] = (v[x]||0)+1; }); return {n:ks.length, v}; });
 const mo = async()=>{ for(let i=0;i<3;i++){ await p.goto(url); await p.waitForTimeout(2000); } };
 if(!BAN0) ok('đọc được số bản', false, 'không thấy APP_BAN');
 await mo(); const n1 = await dem();
 BAN = BAN0+'.91'; await mo(); BAN = BAN0+'.92'; await mo(); const n3 = await dem();
 ok('mở 3 bản liên tiếp → kho bộ đệm không phình (bản 1: '+n1.n+' mục · bản 3: '+n3.n+' mục)', n1.n>50 && n3.n<=n1.n+3, JSON.stringify({n1, n3}));
 ok('kho chỉ còn tệp của bản đang chạy (không còn ?v= bản cũ)', Object.keys(n3.v).length===1 && n3.v[BAN], JSON.stringify(n3.v));
 await ctx.setOffline(true); await p.reload(); await p.waitForTimeout(2500);
 const r = await p.evaluate(()=>({ban:typeof APP_BAN!=='undefined' ? APP_BAN : '', menu:!!document.querySelector('#tr0, #tr7')}));
 ok('MẤT MẠNG → vẫn mở được app', !!r.ban && r.menu, JSON.stringify(r));
 await ctx.setOffline(false);
 o.forEach(x=>console.log(x)); const sai = o.filter(x=>x[0]==='✗').length; console.log(sai ? '✗ '+sai+' sai' : '✓ t444 đạt hết'); await b.close(); sv.close(); process.exit(sai ? 1 : 0);
})();
