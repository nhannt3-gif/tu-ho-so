// t484 (3.684 — anh duyệt rà soát Scan cũ ↔ Scan CCCD, mục A2): 🔎 Rà đọc lại hàng loạt + cảnh báo từ thẻ — dữ liệu GIẢ.
//   ① thẻ hết hạn theo mốc tuổi → ⏰ · ② số đọc khác số đã lưu · ③ Mẫu 31 còn CMND cũ · ④ bản khớp → không báo · ⑤ chip 🔎 Cần rà đếm + lọc đúng
//   ⑥ ⋯ Rà đọc lại bản chưa đọc → chỉ đọc bản chưa có số, ghi cccdDoc, bản thẻ hết hạn vào chip · ⑦ nút Dừng dừng giữa chừng
const { chromium } = require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
const path=require('path'), G=path.resolve(__dirname,'..');
const o=[]; const ok=(t,d,c)=>o.push((d?'✓ ':'✗ ')+t+(c!==undefined&&!d?' — '+c:''));
(async()=>{ const b=await chromium.launch(); const loi=[]; const p = await (await b.newContext({viewport:{width:1366, height:800}})).newPage(); p.on('pageerror', e=>loi.push(e.message));
 await p.route(/accounts\.google|apis\.google/, r=>r.abort()); await require('./tv.js')(p); await p.goto('file://'+G+'/index.html'); await p.waitForTimeout(1500);
 const r = await p.evaluate(async()=>{ await xongTV; try{dongHop()}catch(e){}
   const ngu = ms=>new Promise(k=>setTimeout(k, ms)), out = {};
   SL_DB = {luc:'', kh:{'4800000911':{ten:'Giả Một', cccd:'072000000911', to:'T01', tenThon:'Ấp Một', tenXa:'Xã Một', mon:1, ky:'2026-11'},
     '4800000912':{ten:'Giả Hai', cccd:'072000000912', to:'T01', tenThon:'Ấp Một', tenXa:'Xã Một', mon:1, ky:'2026-11'},
     '4800000913':{ten:'Giả Ba', cccd:'123456789', to:'T01', tenThon:'Ấp Một', tenXa:'Xã Một', mon:1, ky:'2026-11'},
     '4800000914':{ten:'Giả Bốn', cccd:'072000000914', to:'T01', tenThon:'Ấp Một', tenXa:'Xã Một', mon:1, ky:'2026-11'},
     '4800000915':{ten:'Giả Năm', cccd:'072000000915', to:'T01', tenThon:'Ấp Một', tenXa:'Xã Một', mon:1, ky:'2026-11'}}, to:{}};
   KHO.kyDung = ()=>({ky:'2026-11', to:{T01:{ma:'T01', ten:'TỔ MỘT', xa:'X1', tenXa:'Xã Một', khoaDiem:'D1', dv:'01', thon:'A1', tenThon:'Ấp Một'}}, kh:{}});
   window.dsTTDs = ()=>Promise.resolve([]);
   const ban = (id, ma, so, doc)=>({id, che:'the', tag:['CCCD'], ten:'Giả', maKH:ma, cccd:so, khoaCCCD:so, scc:1, gioQuet:'2026-12-01T08:00:00Z', matTruoc:true, matSau:true, cccdDoc:doc});
   D.scan = [ban('h1', '4800000911', '072000000911', {cccd:'072000000911', ns:'1985-03-03', ncap:'2015-01-01'}),
     ban('h2', '4800000912', '072000000912', {cccd:'072000000999'}),
     ban('h3', '4800000913', '072000000913', {cccd:'072000000913', cmnd:'123456789'}),
     ban('h4', '4800000914', '072000000914', {cccd:'072000000914', ns:'1990-05-05', ncap:'2016-01-01'}),
     ban('h5', '4800000915', '072000000915', null)];
   HS.ds = D.scan; D.rac = []; window.henDongBoScan = ()=>{};
   SCC.V.xem = 'bang'; SCC.loc = 'tat'; SCC.tim = ''; SCC.HANG = []; await SCC.napSo(true); dhSL('scc'); await ngu(400);
   const tt = id=>SCC.thongTin(D.scan.find(k=>k.id===id));
   out.h1 = tt('h1').raHet+'|'+tt('h1').ra.join(';'); out.h2 = tt('h2').ra.join(';'); out.h3 = tt('h3').ra.join(';'); out.h4 = tt('h4').ra.length;
   const tr = document.getElementById('tr7'), chip = ()=>{ const c = tr.querySelector('[data-lenh="scc.loc"][data-v="ra"]'); return c ? c.textContent.trim() : ''; };
   out.chip = chip(); out.badge = !!tr.querySelector('.scc-ds tr[data-id="h1"] .scc-b-canh, .scc-ds tr[data-id="h1"] .scc-tt-canh');   /* 3.693: ở Bảng dấu cảnh báo nằm cột Trạng thái */
   tr.querySelector('[data-lenh="scc.loc"][data-v="ra"]').click(); await ngu(100);
   out.loc = [...tr.querySelectorAll('.scc-ds tbody tr')].map(t=>t.getAttribute('data-id')).sort().join(',');
   SCC.loc = 'tat';
   /* ⑥ rà bản chưa đọc */
   const doc = []; window.sxAnhDoc = k=>Promise.resolve([new Blob(['a']), new Blob(['b'])]);
   window.docCCCD = (a, b)=>{ doc.push(1); return Promise.resolve({cccd:'072000000915', ten:'GIẢ NĂM', ns:'03031980', ncap:'01012012', nguon:'QR'}); };
   out.menu = SCC.menuRa();
   await SCC.raChay(false); await ngu(100);
   const h5 = D.scan.find(k=>k.id==='h5');
   out.ra = [doc.length, h5.cccdDoc && h5.cccdDoc.cccd, tt('h5').raHet, SCC.loc, chip()].join('|');
   /* ⑦ Dừng */
   let n = 0; window.docCCCD = ()=>{ n++; if(n===2) QUET.dung = true; return Promise.resolve({cccd:'072000000911', nguon:'QR'}); };
   await SCC.raChay(true); out.dung = n;
   return out; });
 ok('① thẻ hết hạn theo mốc tuổi → ⏰ (hết hạn từ 03/03/2025)', /^true\|⏰ thẻ hết hạn từ 03\/03\/2025$/.test(r.h1), r.h1);
 ok('② số đọc trên thẻ khác số đã lưu', /khác số đã lưu 072000000912/.test(r.h2), r.h2);
 ok('③ Mẫu 31 còn CMND cũ → nhắc cập nhật', /Mẫu 31 còn số CMND cũ 123456789/.test(r.h3), r.h3);
 ok('④ bản khớp, còn hạn → không báo', r.h4===0, r.h4);
 ok('⑤ chip 🔎 Cần rà (3), huy hiệu ở dòng, lọc ra đúng 3 bản', /Cần rà \(3\)/.test(r.chip) && r.badge && r.loc==='h1,h2,h3', r.chip+' '+r.badge+' '+r.loc);
 ok('⑥ ⋯ Rà bản chưa đọc (1): chỉ đọc h5, ghi số, thẻ hết hạn → chip lên 4, tự lọc Cần rà', /chưa đọc \(1\)/.test(r.menu) && r.ra==='1|072000000915|true|ra|🔎 Cần rà (4)', r.ra+' '+r.menu);
 ok('⑦ bấm Dừng → ngừng giữa chừng', r.dung===2, r.dung);
 o.forEach(x=>console.log(x)); if(loi.length) console.log('LỖI TRANG:', loi.slice(0,3).join(' | '));
 const sai = o.filter(x=>x.startsWith('✗')).length + (loi.length ? 1 : 0); console.log(sai ? '✗ '+sai+' sai' : '✓ t484 đạt hết');
 await b.close(); process.exit(sai ? 1 : 0); })();
