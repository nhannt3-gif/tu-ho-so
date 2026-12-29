// t482 (3.682 — anh 22/12 "vừa vay, vừa tt cũ chỉ cần hiện 1 dòng"): 🔎 Tra trong hộp Sửa — người có ở Mẫu 31 và Danh sách tổ trưởng hiện 1 dòng — dữ liệu GIẢ.
//   ① vay + TT cũ (cùng số) → 1 dòng "M31 • vay TT cũ", Kỳ có cả kỳ TT · ② Chọn → tổ theo Mẫu 31, vai không thành Tổ trưởng
//   ③ vay + TT hiện tại (cùng mã KH) → 1 dòng có "TT", Chọn → vai Tổ trưởng, tổ của mình · ④ TT không có trong Mẫu 31 → vẫn dòng riêng
const { chromium } = require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
const path=require('path'), G=path.resolve(__dirname,'..');
const o=[]; const ok=(t,d,c)=>o.push((d?'✓ ':'✗ ')+t+(c!==undefined&&!d?' — '+c:''));
(async()=>{ const b=await chromium.launch(); const loi=[]; const p = await (await b.newContext({viewport:{width:1366, height:800}})).newPage(); p.on('pageerror', e=>loi.push(e.message));
 await p.route(/accounts\.google|apis\.google/, r=>r.abort()); await require('./tv.js')(p); await p.goto('file://'+G+'/index.html'); await p.waitForTimeout(1500);
 const r = await p.evaluate(async()=>{ await xongTV; try{dongHop()}catch(e){}
   const ngu = ms=>new Promise(k=>setTimeout(k, ms)), out = {};
   SL_DB = {luc:'', kh:{
     '4800000801':{ten:'Hồ Văn Tám', cccd:'072000000801', to:'T01', toTen:'Tổ Một', tenThon:'Ấp Một', tenXa:'Xã Một', mon:1, ky:'2026-11'},
     '4800000802':{ten:'Hồ Văn Chín', cccd:'072000000802', to:'T01', toTen:'Tổ Một', tenThon:'Ấp Một', tenXa:'Xã Một', mon:1, ky:'2026-11'}}, to:{}};
   const T = {T01:{ma:'T01', ten:'TỔ MỘT', xa:'X1', tenXa:'Xã Một', khoaDiem:'D1', dv:'01', thon:'A1', tenThon:'Ấp Một'},
     T02:{ma:'T02', ten:'HỒ VĂN CHÍN', xa:'X1', tenXa:'Xã Một', khoaDiem:'D1', dv:'02', thon:'A2', tenThon:'Ấp Hai'},
     T09:{ma:'T09', ten:'TỔ CHÍN', xa:'X1', tenXa:'Xã Một', khoaDiem:'D1', dv:'03', thon:'A2', tenThon:'Ấp Hai'}};
   KHO.kyDung = ()=>({ky:'2026-11', to:T, kh:{}});
   window.dsTTDs = ()=>Promise.resolve([{ky:'2026-12', rows:[{to:'T02', ttKH:'4800000802', cccd:'072000000802', toTen:'HỒ VĂN CHÍN', tenThon:'Ấp Hai', tenXa:'Xã Một'},
       {to:'T09', ttKH:'4800000899', cccd:'072000000899', toTen:'HỒ VĂN MƯỜI', tenThon:'Ấp Hai', tenXa:'Xã Một'}]},
     {ky:'2026-09', rows:[{to:'T09', ttKH:'', cccd:'072000000801', toTen:'HỒ VĂN TÁM', tenThon:'Ấp Hai', tenXa:'Xã Một'}]}]);
   D.scan = [{id:'q1', che:'the', tag:['CCCD'], ten:'(chưa có tên)', gioQuet:'2026-12-01T08:00:00Z', matTruoc:true}]; HS.ds = D.scan; D.rac = []; window.henDongBoScan = ()=>{};
   SCC.HANG = []; await SCC.napSo(true); dhSL('scc'); await ngu(400);
   const hq = s=>document.querySelector('#hop-in '+s), go = (id, v)=>{ const e = document.getElementById(id); e.value = v; e.dispatchEvent(new Event('input', {bubbles:true})); };
   const dong = ()=>[...document.querySelectorAll('#scc-s-kq tbody tr')].map(t=>t.children[0].textContent.replace(/\s+/g, ' ').trim()+'|'+t.children[2].textContent.trim()+'|'+t.children[5].textContent.trim());
   SCC.sua('q1'); await ngu(400);
   go('scc-s-ten', ''); go('scc-s-ma', ''); go('scc-s-so', '072000000801'); await ngu(500);
   out.d1 = dong();
   document.querySelector('#scc-s-kq [data-lenh="scc.sChon"]').click(); await ngu(50);
   out.c1 = [SCC.S.maTo, document.getElementById('scc-s-vai').value, document.getElementById('scc-s-ma').value].join('|');
   go('scc-s-ten', ''); go('scc-s-so', ''); go('scc-s-ma', '4800000802'); await ngu(500);
   out.d2 = dong();
   document.querySelector('#scc-s-kq [data-lenh="scc.sChon"]').click(); await ngu(50);
   out.c2 = [SCC.S.maTo, document.getElementById('scc-s-vai').value].join('|');
   go('scc-s-ma', ''); go('scc-s-ten', 'Hồ Văn'); hq('[data-lenh="scc.sTraTT"]').click(); await ngu(300);
   out.d3 = dong();
   return out; });
 ok('① vay + TT cũ cùng số → 1 dòng "M31 • vay TT cũ", Kỳ có cả kỳ TT', r.d1.length===1 && /M31 • vay TT cũ/.test(r.d1[0]) && /TT /.test(r.d1[0].split('|')[2]), JSON.stringify(r.d1));
 ok('② Chọn → tổ theo Mẫu 31 (T01), không đặt vai Tổ trưởng, điền mã KH', /^T01\|(?!tt)[^|]*\|4800000801$/.test(r.c1), r.c1);
 ok('③ vay + TT hiện tại cùng mã KH → 1 dòng có TT; Chọn → vai Tổ trưởng, tổ của mình (T02)', r.d2.length===1 && /M31 • vay TT\b/.test(r.d2[0]) && !/TT cũ/.test(r.d2[0]) && r.c2==='T02|tt', JSON.stringify(r.d2)+' '+r.c2);
 ok('④ TT không có trong Mẫu 31 → vẫn dòng riêng; người đã gộp không lặp', r.d3.filter(x=>/^TT\b/.test(x) && /4800000899/.test(x)).length===1 && r.d3.filter(x=>/4800000802/.test(x)).length===1, JSON.stringify(r.d3));
 o.forEach(x=>console.log(x)); if(loi.length) console.log('LỖI TRANG:', loi.slice(0,3).join(' | '));
 const sai = o.filter(x=>x.startsWith('✗')).length + (loi.length ? 1 : 0); console.log(sai ? '✗ '+sai+' sai' : '✓ t482 đạt hết');
 await b.close(); process.exit(sai ? 1 : 0); })();
