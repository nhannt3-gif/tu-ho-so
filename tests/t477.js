// t477 (3.678 — anh 22/12 "nếu còn vay thì nhận tổ theo mẫu 31, còn ko còn thì nhận đến ấp, nếu là tổ trưởng mặc định đưa vào tổ đó" ·
//   "phần sửa nên đưa cây địa bàn vào để chọn luôn, app tự nhận còn thiếu anh sẽ chọn do máy gợi ý"): LUẬT GÁN TỔ + CÂY ĐỊA BÀN trong ✏ Sửa — dữ liệu GIẢ.
//   ① tổ trưởng → tổ của mình (kể cả đang vay ở tổ khác) · ② còn vay → tổ Mẫu 31 · ③ hết vay → chỉ ấp, ④ không phải "Chưa rõ tổ" · ⑤ có trong danh bạ nhưng vắng ở Mẫu 31 mới nhất → hết vay
//   ⑥ TT cũ không vay → chỉ ấp · ⑦ hộp Sửa có cây (không đụng lọc của tab), tự chọn sẵn tới ấp · ⑧ 💡 gợi ý tổ cũ + ấp theo địa chỉ trên thẻ → bấm nhảy cây
//   ⑨ chọn tổ trên cây → lưu (anh khai) · ⑩ chỉ chọn tới ấp → lưu xã / ấp · ⑪ Bỏ — theo số liệu
const { chromium } = require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
const path=require('path'), G=path.resolve(__dirname,'..');
const o=[]; const ok=(t,d,c)=>o.push((d?'✓ ':'✗ ')+t+(c!==undefined&&!d?' — '+c:''));
(async()=>{ const b=await chromium.launch(); const loi=[]; const p = await (await b.newContext({viewport:{width:1366, height:800}})).newPage(); p.on('pageerror', e=>loi.push(e.message));
 await p.route(/accounts\.google|apis\.google/, r=>r.abort()); await require('./tv.js')(p); await p.goto('file://'+G+'/index.html'); await p.waitForTimeout(1500);
 const r = await p.evaluate(async()=>{ await xongTV; try{dongHop()}catch(e){}
   const ngu = ms=>new Promise(k=>setTimeout(k, ms)), out = {};
   SL_DB = {luc:'', kh:{
     '4800000501':{ten:'Tổ Trưởng Một', cccd:'072000000501', to:'T02', tenThon:'Ấp Hai', tenXa:'Xã Một', mon:1, ky:'2026-11'},
     '4800000502':{ten:'Hộ Vay Hai', cccd:'072000000502', to:'T02', tenThon:'Ấp Hai', tenXa:'Xã Một', mon:2, ky:'2026-11'},
     '4800000503':{ten:'Hết Vay Ba', cccd:'072000000503', to:'T01', tenThon:'Ấp Một', tenXa:'Xã Một', mon:0, ky:'2026-11'},
     '4800000504':{ten:'Vắng Bốn', cccd:'072000000504', to:'T01', tenThon:'Ấp Một', tenXa:'Xã Một', mon:1, ky:'2026-05'}}, to:{}};
   SLM.bang = Object.assign({}, SLM.bang, {gia31:{loai:'hstd', ky:'2026-11'}});
   const T = {}; [['T01','Ấp Một','A1'],['T02','Ấp Hai','A2'],['T03','Ấp Gia Tân','A3']].forEach((x, i)=>{ T[x[0]] = {ma:x[0], ten:'TỔ '+x[0], xa:'X1', tenXa:'Xã Một', khoaDiem:'D1', tenDiemDu:'Điểm Một', dv:'01', thon:x[2], tenThon:x[1]}; });
   KHO.kyDung = ()=>({ky:'2026-11', to:T, kh:{}});
   window.dsTTDs = ()=>Promise.resolve([{ky:'2026-12', rows:[{to:'T01', ttKH:'4800000501', cccd:'072000000501', toTen:'TỔ TRƯỞNG MỘT', tenThon:'Ấp Một', tenXa:'Xã Một'}]},
     {ky:'2026-06', rows:[{to:'T03', ttKH:'', cccd:'072000000506', toTen:'TT CŨ SÁU', tenThon:'Ấp Gia Tân', tenXa:'Xã Một'}]}]);
   ['xa', 'diem', 'hoi', 'ap', 'to'].forEach(f=>{ SCC.PV[f] = ''; }); SCC.PV.xa = 'X1';
   const g = (id, x)=>Object.assign({id, che:'the', tag:['CCCD'], gioQuet:'2026-12-01T08:00:00Z', matTruoc:true}, x);
   D.scan = [g('a', {ten:'Tổ Trưởng Một', maKH:'4800000501', cccd:'072000000501'}), g('b', {ten:'Hộ Vay Hai', maKH:'4800000502', cccd:'072000000502'}),
     g('c', {ten:'Hết Vay Ba', maKH:'4800000503', cccd:'072000000503', maTo:'T01', to:'T01 — TỔ T01', cccdDoc:{cccd:'072000000503', dc:'Kp. Gia Tân, Xã Một, Tây Ninh', nguon:'QR'}}),
     g('d', {ten:'Vắng Bốn', maKH:'4800000504', cccd:'072000000504'}), g('e', {ten:'TT Cũ Sáu', cccd:'072000000506', khoaCCCD:'072000000506', scc:1})];
   HS.ds = D.scan; D.rac = []; window.henDongBoScan = ()=>{};
   localStorage.removeItem('tuhoso_scc_xem'); SCC.V.xem = 'bang'; SCC.V.kx = false; SCC.V.chon = {}; SCC.V.id = ''; SCC.loc = 'tat'; SCC.tim = ''; SCC.HANG = [];
   await SCC.napSo(true); SCC.CM = null;
   const tt = id=>{ const x = SCC.thongTin(D.scan.find(k=>k.id===id)); return [x.vai, x.maTo, x.ap, x.toTheo, x.coVay ? 'vay' : '', /Chưa rõ tổ/.test(x.khai.join()) ? 'chuaRo' : ''].join('|'); };
   ['a', 'b', 'c', 'd', 'e'].forEach(i=>{ out[i] = tt(i); });
   dhSL('scc'); await ngu(300);
   /* ⑦ hộp Sửa bản c (hết vay) */
   SCC.sua('c'); await ngu(300);
   out.cay = [!!document.querySelector('#sccs-cay .loc-khoi'), (document.getElementById('sccs-ap') || {}).value || '', (document.getElementById('sccs-to') || {}).value || '', SCC.PV.xa, SCC.PV.ap, /chỉ đến ấp/.test(document.getElementById('scc-s-to').textContent)].join('|');
   out.gy = [...document.querySelectorAll('#scc-s-gyy [data-lenh="scc.sGoiY"]')].map(x=>x.textContent.trim()).join(';');
   const nut = re=>[...document.querySelectorAll('#scc-s-gyy [data-lenh="scc.sGoiY"]')].find(x=>re.test(x.textContent));
   nut(/Gia Tân/).click(); await ngu(50);
   out.gyAp = [(document.getElementById('sccs-ap') || {}).value, [...document.getElementById('sccs-to').options].map(x=>x.value).filter(Boolean).join(',')].join('|');
   nut(/T01/).click(); await ngu(50); out.gyTo = (document.getElementById('sccs-to') || {}).value + '|' + SCC.S.maTo;
   /* ⑨ chọn tổ trên cây → lưu */
   pvChon('sccs', 'to', 'T03'); await ngu(30); out.chon = SCC.S.maTo+'|'+/Đã chọn: Tổ/.test(document.getElementById('scc-s-to').textContent.replace(/\s+/g, ' '));
   SCC.luuSua(); await ngu(50); const kc = D.scan.find(k=>k.id==='c'); out.luu = [kc.maTo, !!(kc.tay && kc.tay.to), SCC.PV.xa, SCC.PV.to].join('|') + '|' + tt('c');
   /* ⑩ bản d: chỉ chọn tới ấp (Ấp Hai) */
   SCC.sua('d'); await ngu(300); const apHai = [...document.getElementById('sccs-ap').options].find(x=>/Ấp Hai/.test(x.textContent)).value;
   pvChon('sccs', 'ap', apHai); await ngu(30); out.ap1 = /Ấp Hai/.test(document.getElementById('scc-s-to').textContent);
   SCC.luuSua(); await ngu(50); const kd = D.scan.find(k=>k.id==='d'); out.ap = [kd.maTo, kd.ap, !!(kd.tay && kd.tay.to)].join('|');
   /* ⑪ Bỏ — theo số liệu */
   SCC.sua('c'); await ngu(300); document.querySelector('[data-lenh="scc.sBoTo"]').click(); await ngu(50); SCC.luuSua(); await ngu(50);
   const kc2 = D.scan.find(k=>k.id==='c'); out.bo = [!!(kc2.tay && kc2.tay.to), tt('c')].join('|');
   /* ⑦b: hộp không đổi lọc tab */
   out.pv = SCC.PV.xa+'|'+SCC.PV.ap+'|'+SCC.PV.to;
   return out; });
 ok('① tổ trưởng (DS tổ mới nhất) → vào tổ của mình, dù đang vay ở tổ khác', r.a==='tt|T01|Ấp Một|tt|vay|', r.a);
 ok('② còn vay (Mẫu 31 mới nhất) → tổ theo Mẫu 31', r.b==='vay|T02|Ấp Hai|vay|vay|', r.b);
 ok('③④ hết vay → chỉ đến ấp (bỏ tổ đã lưu cũ), không báo "Chưa rõ tổ"', r.c==='vay||Ấp Một|ap||', r.c);
 ok('⑤ có món ở kỳ cũ nhưng vắng ở Mẫu 31 mới nhất → hết vay, chỉ ấp', r.d==='vay||Ấp Một|ap||', r.d);
 ok('⑥ tổ trưởng cũ không vay → chỉ ấp', r.e==='ttCu||Ấp Gia Tân|ap||', r.e);
 ok('⑦ ✏ Sửa có cây LỌC ĐỊA BÀN, tự chọn sẵn tới ấp (chưa có tổ), ghi luật "chỉ đến ấp"; không đổi lọc của tab', /^true\|X1\|A1\|\|X1\|\|true$/.test(r.cay) && r.pv==='X1||', r.cay+' pv='+r.pv);
 ok('⑧ 💡 gợi ý: tổ cũ (Mẫu 31) + ấp theo địa chỉ trên thẻ → bấm: cây nhảy tới ấp (hiện tổ của ấp) / tới tổ', /T01/.test(r.gy) && /Gia Tân/.test(r.gy) && r.gyAp==='X1|A3|T03' && r.gyTo==='T01|T01', JSON.stringify([r.gy, r.gyAp, r.gyTo]));
 ok('⑨ chọn tổ trên cây → Đã chọn → lưu: anh khai tổ, lọc tab không đổi', r.chon==='T03|true' && /^T03\|true\|X1\|\|vay\|T03\|Ấp Gia Tân\|tay/.test(r.luu), r.chon+' '+r.luu);
 ok('⑩ chỉ chọn tới ấp → lưu xã / ấp (không tổ)', r.ap1===true && r.ap==='|Ấp Hai|true', r.ap1+' '+r.ap);
 ok('⑪ Bỏ — theo số liệu → về luật gán tổ', /^false\|vay\|\|Ấp Một\|ap/.test(r.bo), r.bo);
 o.forEach(x=>console.log(x)); if(loi.length) console.log('LỖI TRANG:', loi.slice(0,3).join(' | '));
 const sai = o.filter(x=>x.startsWith('✗')).length + (loi.length ? 1 : 0); console.log(sai ? '✗ '+sai+' sai' : '✓ t477 đạt hết');
 await b.close(); process.exit(sai ? 1 : 0); })();
