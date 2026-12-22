// t478 (3.679 — anh 22/12 "1 số tổ trưởng bị lưu trùng 2 lần, khi đã đọc ra dc số cccd rồi thì sẽ chọn dc 1 KH thôi ko còn theo tên hay thứ khác nữa"): BẢN TRÙNG — dữ liệu GIẢ.
//   ① bản chỉ có mã KH + bản chỉ có số CCCD (Mẫu 31 quy đổi) → 1 nhóm trùng · ② số chỉ có ở DS tổ (Mã TT) → cùng nhóm với bản mã KH · ③ người khác không gộp
//   ④ chip ⧉ Trùng + huy hiệu ⧉ · ⑤ hộp Gộp: giữ bản có ảnh, bổ sung tên / mã KH / file Drive từ bản kia, bản kia vào Thùng rác (không kéo file Drive), hết trùng
//   ⑥ lúc quét: số trên thẻ nhận ra bản đang có theo mã KH (Giữ cũ / Dùng mới) · ⑦ Dựng lại từ Drive: file đặt theo mã KH khớp bản chỉ có số → không thêm bản mới
const { chromium } = require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
const path=require('path'), G=path.resolve(__dirname,'..');
const o=[]; const ok=(t,d,c)=>o.push((d?'✓ ':'✗ ')+t+(c!==undefined&&!d?' — '+c:''));
(async()=>{ const b=await chromium.launch(); const loi=[]; const p = await (await b.newContext({viewport:{width:1366, height:800}})).newPage(); p.on('pageerror', e=>loi.push(e.message));
 await p.route(/accounts\.google|apis\.google/, r=>r.abort()); await require('./tv.js')(p); await p.goto('file://'+G+'/index.html'); await p.waitForTimeout(1500);
 const r = await p.evaluate(async()=>{ await xongTV; try{dongHop()}catch(e){}
   const ngu = ms=>new Promise(k=>setTimeout(k, ms)), out = {};
   SL_DB = {luc:'', kh:{
     '4800000601':{ten:'Phan Văn Giáp', cccd:'072000000601', to:'T01', tenThon:'Ấp Một', tenXa:'Xã Một', mon:1, ky:'2026-11'},
     '4800000603':{ten:'Đinh Thị Bính', cccd:'072000000603', to:'T01', tenThon:'Ấp Một', tenXa:'Xã Một', mon:1, ky:'2026-11'}}, to:{}};
   const T = {T01:{ma:'T01', ten:'TỔ T01', xa:'X1', tenXa:'Xã Một', khoaDiem:'D1', dv:'01', thon:'A1', tenThon:'Ấp Một'}, T02:{ma:'T02', ten:'TỔ T02', xa:'X1', tenXa:'Xã Một', khoaDiem:'D1', dv:'01', thon:'A2', tenThon:'Ấp Hai'}};
   KHO.kyDung = ()=>({ky:'2026-11', to:T, kh:{}});
   window.dsTTDs = ()=>Promise.resolve([{ky:'2026-12', rows:[{to:'T02', ttKH:'4800000602', cccd:'072000000602', toTen:'VÕ VĂN ẤT', tenThon:'Ấp Hai', tenXa:'Xã Một'}]}]);
   ['xa', 'diem', 'hoi', 'ap', 'to'].forEach(f=>{ SCC.PV[f] = ''; });
   const bl = await new Promise(k=>{ const c = document.createElement('canvas'); c.width = 40; c.height = 25; c.toBlob(k, 'image/jpeg'); });
   const g = (id, x)=>Object.assign({id, che:'the', tag:['CCCD'], gioQuet:'2026-11-0'+id.slice(-1)+'T08:00:00Z'}, x);
   D.scan = [g('a1', {ten:'Phan Văn Giáp', maKH:'4800000601', driveId:'fA', driveCha:'tm', anhDrive:{truoc:{id:'aT'}}}),
     g('a2', {ten:'cccd-072000000601', cccd:'072000000601', khoaCCCD:'072000000601', scc:1, matTruoc:true, matSau:true, khoiPhuc:true}),
     g('b1', {ten:'Võ Văn Ất', maKH:'4800000602', driveId:'fB'}), g('b2', {ten:'VÕ VĂN ẤT', cccd:'072000000602', khoaCCCD:'072000000602', scc:1, driveId:'fB2'}),
     g('c1', {ten:'Đinh Thị Bính', maKH:'4800000603', cccd:'072000000603', driveId:'fC'})];
   await luuAnhHS('a2_matTruoc', bl); await luuAnhHS('a2_matSau', bl);
   HS.ds = D.scan; D.rac = []; window.henDongBoScan = ()=>{};
   localStorage.removeItem('tuhoso_scc_xem'); SCC.V.xem = 'bang'; SCC.V.kx = false; SCC.V.chon = {}; SCC.V.id = ''; SCC.loc = 'tat'; SCC.tim = ''; SCC.HANG = [];
   await SCC.napSo(true); SCC.CM = null; SCC.TR = null;
   const TR = SCC.trung(); out.nhom = Object.keys(TR.nhom).map(k=>TR.nhom[k].map(x=>x.id).sort().join('+')).sort().join(' / ');
   /* ⑥ lúc quét */
   const d = SCC.traDong({so:'072000000601', the:{cccd:'072000000601'}, tenThe:'Phan Văn Giáp'}); out.cu = d.cu.map(k=>k.id).sort().join(',');
   /* ⑦ Drive */
   D.scan.push(g('e1', {ten:'cccd-072000000603x', cccd:'', khoaCCCD:'072000000609', scc:1}));
   const R = SCC.keHoach([{id:'dF', name:'4800000603 - Đinh Thị Bính - CCCD.pdf', mimeType:'application/pdf', __loai:'cccd', __tm:'tm'}]); out.drive = (R.them || []).length+'|'+(R.trung || []).length+'|'+R.khop+'|'+(R.bosung || []).length;
   D.scan.pop(); SCC.TR = null; SCC.CM = null;
   dhSL('scc'); await ngu(400);
   out.chip = [...document.querySelectorAll('.scc-loc .gd-chip')].map(x=>x.textContent.trim()).filter(t=>/Trùng/.test(t)).join(',');
   out.badge = document.querySelectorAll('.scc-ds [data-lenh="scc.gop"]').length;
   SCC.loc = 'trung'; SCC.veDs(); await ngu(100); out.locDs = [...document.querySelectorAll('.scc-ds tbody tr')].map(t=>t.getAttribute('data-id')).join(',');
   /* ⑤ gộp nhóm a */
   document.querySelector('.scc-ds [data-lenh="scc.gop"][data-v="a1"]').click(); await ngu(200);
   out.hop = document.querySelectorAll('#hop-in .scc-gop-o').length;
   document.querySelector('#hop-in [data-lenh="scc.gopGiu"][data-v="a2"]').click(); await ngu(400);
   const a2 = D.scan.find(k=>k.id==='a2'), a1r = (D.rac || []).find(k=>k.id==='a1');
   out.gop = [a2.ten, a2.maKH, a2.driveId, !!a2.khoiPhuc, !D.scan.some(k=>k.id==='a1'), !!a1r, a1r && a1r.driveId || '', a1r && a1r.choDB ? 'choDB' : ''].join('|');
   SCC.TR = null; out.con = Object.keys(SCC.trung().nhom).length;
   return out; });
 ok('①②③ nhóm trùng: mã KH ⇄ số CCCD (Mẫu 31) · số ⇄ Mã TT (DS tổ) · người khác không gộp', r.nhom==='a1+a2 / b1+b2', r.nhom);
 ok('④ chip ⧉ Trùng (4) + huy hiệu ⧉ ở 4 dòng, lọc ⧉ đưa bản trùng đứng cạnh nhau', /Trùng \(4\)/.test(r.chip) && r.badge===4 && /^(a\d,a\d,b\d,b\d|b\d,b\d,a\d,a\d)$/.test(r.locDs), JSON.stringify([r.chip, r.badge, r.locDs]));
 ok('⑤ Gộp: giữ bản có ảnh, nhận tên + mã KH + file Drive, bỏ ♻; bản kia vào Thùng rác không kéo file Drive; còn 1 nhóm', r.hop===2 && r.gop==='Phan Văn Giáp|4800000601|fA|false|true|true||' && r.con===1, r.hop+' '+r.gop+' '+r.con);
 ok('⑥ lúc quét: số CCCD trên thẻ nhận ra cả bản chỉ có mã KH', r.cu==='a1,a2', r.cu);
 ok('⑦ Dựng lại từ Drive: file theo mã KH khớp bản đang có → không thêm bản mới', /^0\|/.test(r.drive), r.drive);
 o.forEach(x=>console.log(x)); if(loi.length) console.log('LỖI TRANG:', loi.slice(0,3).join(' | '));
 const sai = o.filter(x=>x.startsWith('✗')).length + (loi.length ? 1 : 0); console.log(sai ? '✗ '+sai+' sai' : '✓ t478 đạt hết');
 await b.close(); process.exit(sai ? 1 : 0); })();
