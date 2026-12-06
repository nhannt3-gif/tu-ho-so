// t446 (3.634 — anh 06/12 "khi chạy ngầm hay gì cũng có thanh chạy để biết chạy tới đâu"): TIEN (js/36c) — tiến độ việc chạy ngầm ở ô trạng thái.
//   ① chữ "🔄 <việc> n/tổng · %" + thanh đúng % · nhiều việc "(+n việc)" · bấm ô → mục Đang chạy · xong → "✓ Xong" ở Tin gần đây · lỗi đỏ · việc < 0,7 giây không hiện
//   ② việc ngầm thật gắn TIEN (Drive giả): đẩy danh sách, đồng bộ cài đặt, hàng chờ Drive · ③ điện thoại (390 px): ô trạng thái thấy được. Dữ liệu GIẢ.
const { chromium } = require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
const path=require('path'), G=path.resolve(__dirname,'..');
const o=[]; const ok=(t,d,c)=>o.push((d?'✓ ':'✗ ')+t+(c!==undefined&&!d?' — '+c:''));
(async()=>{ const b=await chromium.launch(); const loi=[]; const drive=require('./fakedrive.js')();
 const mo = async(vp)=>{ const ctx = await b.newContext({viewport:vp || {width:1366, height:800}}); await ctx.route(/googleapis\.com\/(upload\/)?drive/, drive.xuLy); const p = await ctx.newPage(); p.on('pageerror', e=>loi.push(e.message));
   await p.route(/accounts\.google|apis\.google/, r=>r.abort()); await require('./tv.js')(p); await p.goto('file://'+G+'/index.html'); await p.waitForTimeout(1500);
   await p.evaluate(async()=>{ await xongTV; try{dongHop()}catch(e){} window.coTheNoiDrive=()=>true; DR.sanSang=true; DR.online=true; DR.token='x'; DR.hetHan=Date.now()+36e5; D.cauHinh.thumuc='Tủ hồ sơ'; window.SL_KHONG_TU_KIEM=1; window.canToken=()=>Promise.resolve(true); }); return p; };
 const p = await mo();
 const r1 = await p.evaluate(async()=>{ const chu = ()=>document.querySelector('#tt-khoi .tt-chu').textContent, rong = ()=>document.querySelector('#tt-khoi .tt-thanh i').style.width;
   TIEN.bat('gia', 'Việc giả', 10); const ngay = chu(); await new Promise(z=>setTimeout(z, 900)); TIEN.toi('gia', 3); const a = {chu:chu(), rong:rong(), den:document.querySelector('#tt-khoi .tt-den').className};
   TIEN.bat('gia2', 'Việc thứ hai', 0); await new Promise(z=>setTimeout(z, 1300)); const b2 = chu();
   ttDs(); const hop = document.getElementById('hop-in').textContent, dong = document.querySelectorAll('#hop-in .tien-dong').length; dongHop();
   TIEN.xong('gia'); TIEN.xong('gia2', new Error('Drive giả lỗi')); const tin = TTB.ds.slice(0, 2).map(x=>(x.loi ? 'ĐỎ ' : '')+x.t);
   TIEN.bat('nhanh', 'Việc nhanh', 5); TIEN.toi('nhanh', 5); const nhanh = chu(); TIEN.xong('nhanh'); const tin2 = TTB.ds[0].t;
   return {ngay, a, b2, hop:/Đang chạy/.test(hop), dong, tin, nhanh, tin2}; });
 ok('việc ngầm > 0,7 giây → ô trạng thái "🔄 Việc giả 3/10 · 30%", thanh 30%, đèn vàng', /🔄 Việc giả 3\/10 · 30%/.test(r1.a.chu) && r1.a.rong==='30%' && /vang/.test(r1.a.den) && !/Việc giả/.test(r1.ngay), JSON.stringify(r1.a));
 ok('2 việc cùng lúc → "(+1 việc)"; bấm ô trạng thái → mục Đang chạy 2 dòng có thanh', /\(\+1 việc\)/.test(r1.b2) && r1.hop && r1.dong===2, JSON.stringify({b2:r1.b2, dong:r1.dong}));
 ok('xong → "✓ Xong Việc giả (3/10)" ở Tin gần đây; lỗi → tin đỏ', r1.tin.some(t=>/^✓ Xong Việc giả \(3\/10\)/.test(t)) && r1.tin.some(t=>/^ĐỎ ⚠ Việc thứ hai lỗi: Drive giả lỗi/.test(t)), JSON.stringify(r1.tin));
 ok('việc < 0,7 giây không hiện, không báo xong (khỏi nhấp nháy)', !/Việc nhanh/.test(r1.nhanh) && !/Việc nhanh/.test(r1.tin2), JSON.stringify({nhanh:r1.nhanh, tin2:r1.tin2}));
 /* ② việc ngầm thật */
 const r2 = await p.evaluate(async()=>{ const ghi = []; const g = TIEN.bat; TIEN.bat = function(ma, ten, tong){ ghi.push(ma+':'+tong); return g.apply(TIEN, arguments); };
   D.ghiChu.push({id:'gx', nhom:'ghiChu', tieuDe:'giả', suaLuc:new Date().toISOString()}); luuNgay(); await kdDay(); await kdKeoVe();
   D.cauHinh.tagGiaT = 'x'; luu(); await dongBoCauHinh('tu');
   DR.online = false; const q = goiDrive('https://www.googleapis.com/drive/v3/files?q='+encodeURIComponent("name='khong_co.json'")); DR.online = true; chayHangCho(); await q.catch(()=>{});
   TIEN.bat = g; return {ghi, con:Object.keys(TIEN.DS)}; });
 ok('việc ngầm thật báo tiến độ: đẩy danh sách (kdday), đồng bộ cài đặt (ch), gửi hàng chờ Drive (hangcho 1) — xong thì hết', ['kdday:', 'ch:0', 'hangcho:1'].every(k=>r2.ghi.some(x=>x.indexOf(k)===0)) && !r2.con.length, JSON.stringify(r2));
 /* ③ điện thoại */
 const ph = await mo({width:390, height:844});
 const r3 = await ph.evaluate(async()=>{ TIEN.bat('gia', 'Việc giả điện thoại', 4); await new Promise(z=>setTimeout(z, 900)); TIEN.toi('gia', 1); const e = document.querySelector('#tt-khoi'), q = e ? e.getBoundingClientRect() : {};
   return {thay:!!e && !!e.offsetParent && q.width>50 && q.bottom<=innerHeight+1 && q.top>=0, chu:e ? e.querySelector('.tt-chu').textContent : ''}; });
 ok('điện thoại 390 px: ô trạng thái thấy được, hiện "Việc giả điện thoại 1/4 · 25%"', r3.thay && /1\/4 · 25%/.test(r3.chu), JSON.stringify(r3));
 o.forEach(x=>console.log(x)); if(loi.length) console.log('LỖI TRANG:', loi.slice(0,3).join(' | '));
 const sai = o.filter(x=>x.startsWith('✗')).length + (loi.length ? 1 : 0); console.log(sai ? '✗ '+sai+' sai' : '✓ t446 đạt hết');
 await b.close(); process.exit(sai ? 1 : 0); })();
