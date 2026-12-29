// t481 (3.681 — anh 22/12 "mục scan cccd thường dựng chậm sau các mục khác" → "em cho vẽ 1 lần đồng bộ"): thanh bên vẽ 1 lần, đủ mục ngay từ đầu.
//   ① chưa lần nào thanh bên hiện nhóm Tủ tài liệu mà thiếu 🪪 Scan CCCD / 🗂 Ma trận PDF · ② mở app xong có đủ 2 mục, đúng nhóm, đúng chỗ (Scan CCCD ngay sau Scan) · ③ bấm Scan CCCD mở tab
const { chromium } = require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
const path=require('path'), G=path.resolve(__dirname,'..');
const o=[]; const ok=(t,d,c)=>o.push((d?'✓ ':'✗ ')+t+(c!==undefined&&!d?' — '+c:''));
(async()=>{ const b=await chromium.launch(); const loi=[]; const p = await (await b.newContext({viewport:{width:1366, height:800}})).newPage(); p.on('pageerror', e=>loi.push(e.message));
 await p.route(/accounts\.google|apis\.google/, r=>r.abort());
 await p.addInitScript(()=>{ window.__ve = []; const theo = ()=>{ const n = document.getElementById('thanh-ben'); if(!n){ return setTimeout(theo, 0); }
   new MutationObserver(()=>{ const t = n.textContent; if(/Tủ tài liệu/.test(t)) window.__ve.push((/Scan CCCD/.test(t) ? 'S' : '-')+(/Ma trận PDF/.test(t) ? 'M' : '-')); }).observe(n, {childList:true, subtree:true}); };
   document.addEventListener('readystatechange', theo, {once:true}); });
 await require('./tv.js')(p); await p.goto('file://'+G+'/index.html'); await p.waitForTimeout(2500);
 const r = await p.evaluate(async()=>{ await xongTV; const out = {};
   out.ve = window.__ve.join(',');
   const ds = [...document.querySelectorAll('#thanh-ben .tb-ds *')].filter(e=>!e.children.length || e.tagName==='BUTTON').map(e=>e.textContent.trim()).filter(Boolean);
   const tx = document.getElementById('thanh-ben').textContent; out.co = /Scan CCCD/.test(tx)+'|'+/Ma trận PDF/.test(tx);
   const muc = [...document.querySelectorAll('#thanh-ben [data-k], #thanh-ben [onclick], #thanh-ben button, #thanh-ben a')].map(e=>e.textContent.replace(/\s+/g, ' ').trim()).filter(t=>/^(🗂|📄|📋|🪪|🖼|Ma trận|Văn bản|Biểu mẫu|Scan|Thư viện)/.test(t) || /Scan|Ma trận|Thư viện/.test(t));
   const iScan = muc.findIndex(t=>/Scan$/.test(t) || /^\S*\s*Scan$/.test(t)), iScc = muc.findIndex(t=>/Scan CCCD/.test(t));
   out.thu = iScc>iScan && iScan>=0 ? 'sau' : JSON.stringify(muc);
   const n = [...document.querySelectorAll('#thanh-ben *')].find(e=>e.children.length===0 && /Scan CCCD/.test(e.textContent)); const nut = n && n.closest('[data-lenh],[onclick],button,a');
   if(nut) nut.click(); await new Promise(k=>setTimeout(k, 500)); out.mo = !!document.querySelector('.scc-trang');
   return out; });
 ok('① chưa lần nào thanh bên hiện Tủ tài liệu mà thiếu Scan CCCD / Ma trận PDF', r.ve.length && !/-/.test(r.ve), r.ve);
 ok('② mở xong: đủ 🪪 Scan CCCD + 🗂 Ma trận PDF, Scan CCCD ngay sau Scan', r.co==='true|true' && r.thu==='sau', r.co+' '+r.thu);
 ok('③ bấm Scan CCCD ở thanh bên → mở tab', r.mo===true, r.mo);
 o.forEach(x=>console.log(x)); if(loi.length) console.log('LỖI TRANG:', loi.slice(0,3).join(' | '));
 const sai = o.filter(x=>x.startsWith('✗')).length + (loi.length ? 1 : 0); console.log(sai ? '✗ '+sai+' sai' : '✓ t481 đạt hết');
 await b.close(); process.exit(sai ? 1 : 0); })();
