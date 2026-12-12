// t453 (3.651 — anh 12/12 "chỗ ghi chú kiểu em đang vẽ lại giao diện nên gây ra hiện tượng lag chỗ ghi chú"): veNhatKy (js/04b3)
//   ① nội dung không đổi → không thay khung (cùng phần tử DOM, ảnh không nạp lại) · ② dữ liệu đổi → vẽ lại đúng
//   ③ đang gõ dở (chưa lưu) mà phải vẽ lại → giữ ô đang gõ: chữ chưa lưu + vị trí con trỏ + focus · ④ ô "Gõ việc…" đang gõ cũng giữ
const { chromium } = require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
const path=require('path'), G=path.resolve(__dirname,'..');
const o=[]; const ok=(t,d,c)=>o.push((d?'✓ ':'✗ ')+t+(c!==undefined&&!d?' — '+c:''));
(async()=>{ const b=await chromium.launch(); const loi=[]; const p = await (await b.newContext({viewport:{width:1366, height:800}})).newPage(); p.on('pageerror', e=>loi.push(e.message));
 await p.route(/accounts\.google|apis\.google/, r=>r.abort()); await require('./tv.js')(p); await p.goto('file://'+G+'/index.html'); await p.waitForTimeout(1500);
 const r = await p.evaluate(async()=>{ await xongTV; try{dongHop()}catch(e){} doiNgan(0); const iso = LICH.chon || ngayISO(nay()); ntDatChe('don');
   const m1 = dongThem(iso, 'việc một'), m2 = dongThem(iso, 'việc hai'); veNhatKy();
   const e = document.getElementById('nhat-ky'), o1 = e.querySelector('.dong-o'); let nap = 0; const g = nkNapAnhNho; window.nkNapAnhNho = function(){ nap++; return g.apply(this, arguments); };
   veNhatKy(); veNhatKy(); const giu = e.querySelector('.dong-o')===o1, nap0 = nap;
   m2.nd = 'việc hai đã sửa'; veNhatKy(); const doi = Array.from(e.querySelectorAll('.dong-chu')).map(t=>t.value).join('|'), nap1 = nap;
   /* ③ đang gõ dở ở dòng 1 */
   const t1 = e.querySelector('.dong-chu[data-a1="'+m1.id+'"]'); t1.focus(); t1.value = 'việc một đang gõ dở'; t1.setSelectionRange(5, 8);
   dongThem(iso, 'việc ba từ chỗ khác'); veNhatKy();
   const t1b = e.querySelector('.dong-chu[data-a1="'+m1.id+'"]'), giuGo = {moi:t1b!==t1, v:t1b.value, f:document.activeElement===t1b, s:[t1b.selectionStart, t1b.selectionEnd]};
   /* ④ ô Gõ việc */
   const g1 = document.getElementById('nk-dong-moi'); g1.focus(); g1.value = 'đang gõ việc mới'; g1.setSelectionRange(3, 3); m2.nd = 'đổi lần nữa'; veNhatKy();
   const g2 = document.getElementById('nk-dong-moi'), giuMoi = {v:g2.value, f:document.activeElement===g2, s:g2.selectionStart};
   window.nkNapAnhNho = g; return {giu, nap0, doi, nap1, giuGo, giuMoi}; });
 ok('① gọi vẽ lại mà nội dung không đổi → giữ nguyên khung (cùng phần tử), không nạp lại ảnh', r.giu && r.nap0===0, JSON.stringify(r));
 ok('② dữ liệu đổi → vẽ lại đúng chữ mới', /việc hai đã sửa/.test(r.doi) && r.nap1===1, JSON.stringify(r));
 ok('③ đang gõ dở 1 dòng mà phải vẽ lại → giữ chữ chưa lưu, focus, vị trí con trỏ', r.giuGo.moi && r.giuGo.v==='việc một đang gõ dở' && r.giuGo.f && r.giuGo.s.join()==='5,8', JSON.stringify(r.giuGo));
 ok('④ đang gõ ô "Gõ việc…" mà phải vẽ lại → giữ chữ, focus, con trỏ', r.giuMoi.v==='đang gõ việc mới' && r.giuMoi.f && r.giuMoi.s===3, JSON.stringify(r.giuMoi));
 o.forEach(x=>console.log(x)); if(loi.length) console.log('LỖI TRANG:', loi.slice(0,3).join(' | '));
 const sai = o.filter(x=>x.startsWith('✗')).length + (loi.length ? 1 : 0); console.log(sai ? '✗ '+sai+' sai' : '✓ t453 đạt hết');
 await b.close(); process.exit(sai ? 1 : 0); })();
