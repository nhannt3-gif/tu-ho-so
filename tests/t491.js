// t491 (3.694 — anh 26/12 "nếu chưa thực hiện xong cứ mang sang ngày tiếp theo") — dữ liệu GIẢ. Tab Hôm nay › ▤ Dòng:
//   ① mở hôm nay → việc chưa xong của các ngày trước (≤ 60 ngày, kể cả cách nhiều ngày) tự sang hôm nay, ngày cũ trước, giữ ngày gốc (tuNgay) + chữ "từ dd/mm"
//   ② việc đã xong ở lại ngày cũ · việc quá 60 ngày, dòng trống không mang · ③ báo "Đã mang N việc" · ④ xem ngày cũ trên lịch không chuyển gì · ⑤ mở lại không mang trùng
const { chromium } = require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
const path=require('path'), G=path.resolve(__dirname,'..');
const o=[]; const ok=(t,d,c)=>o.push((d?'✓ ':'✗ ')+t+(c!==undefined&&!d?' — '+c:''));
(async()=>{ const b=await chromium.launch(); const loi=[]; const p = await (await b.newContext({viewport:{width:1366, height:800}})).newPage(); p.on('pageerror', e=>loi.push(e.message));
 await p.route(/accounts\.google|apis\.google/, r=>r.abort()); await require('./tv.js')(p); await p.goto('file://'+G+'/index.html'); await p.waitForTimeout(1500);
 const r = await p.evaluate(async()=>{ await xongTV; try{dongHop()}catch(e){}
   const w = ms=>new Promise(k=>setTimeout(k, ms)), out = {}, hn = lcISO(nay()), t = new Date().toISOString();
   ntDatChe('don'); const L = ntData(); L.note = []; DONG_MANG = {ngay:'', n:0};
   const d = n=>lcCong(hn, -n), mk = (id, ngay, nd, xong, thuTu)=>({id, ngay, nd, mau:'trang', kieu:'dong', xong:xong || '', thuTu, taoLuc:t, suaLuc:t});
   L.note.push(mk('a1', d(1), 'việc hôm qua A', '', 0), mk('a2', d(1), 'việc hôm qua đã xong', t, 1), mk('b1', d(4), 'việc 4 ngày trước', '', 0),
     mk('c1', d(90), 'việc quá 60 ngày', '', 0), mk('e1', d(2), '   ', '', 0), mk('h1', hn, 'việc hôm nay', '', 0));
   LICH.chon = d(4); veLich(); await w(150);
   out.cu = L.note.filter(m=>m.ngay===hn).map(m=>m.id).join(',');
   LICH.chon = hn; veLich(); await w(200);
   out.hn = dsDong(hn).map(m=>m.id).join(',');
   out.tu = [L.note.find(m=>m.id==='b1').tuNgay===d(4), L.note.find(m=>m.id==='a1').tuNgay===d(1), !L.note.find(m=>m.id==='h1').tuNgay].join('|');
   out.cuLai = ['a2','c1','e1'].map(id=>L.note.find(m=>m.id===id).ngay===({a2:d(1), c1:d(90), e1:d(2)})[id]).join('|');
   out.bao = (document.querySelector('#nhat-ky .nk-nhac') || {}).textContent || '';
   out.chu = [...document.querySelectorAll('#nhat-ky .dong-tu')].map(e=>e.textContent).join(',');
   veLich(); await w(100); out.lan2 = [DONG_MANG.n, dsDong(hn).length].join('|');
   return out; });
 ok('④ xem ngày cũ trên lịch → không chuyển gì', r.cu==='h1', r.cu);
 ok('① mở hôm nay → việc chưa xong 1 và 4 ngày trước sang hôm nay (sau việc hôm nay, ngày cũ trước)', r.hn==='h1,b1,a1', r.hn);
 ok('① giữ ngày gốc (tuNgay) + chữ "từ dd/mm" trên dòng', r.tu==='true|true|true' && r.chu.split(',').length===2 && /^từ \d\d\/\d\d$/.test(r.chu.split(',')[0]), r.tu+' · '+r.chu);
 ok('② việc đã xong, việc quá 60 ngày, dòng trống ở lại ngày cũ', r.cuLai==='true|true|true', r.cuLai);
 ok('③ báo "Đã mang 2 việc chưa xong từ các ngày trước sang hôm nay"', /Đã mang 2 việc chưa xong/.test(r.bao), r.bao);
 ok('⑤ vẽ lại không mang trùng', r.lan2==='2|3', r.lan2);
 o.forEach(x=>console.log(x)); if(loi.length) console.log('LỖI TRANG:', loi.slice(0,3).join(' | '));
 const sai = o.filter(x=>x.startsWith('✗')).length + (loi.length ? 1 : 0); console.log(sai ? '✗ '+sai+' sai' : '✓ t491 đạt hết');
 await b.close(); process.exit(sai ? 1 : 0); })();
