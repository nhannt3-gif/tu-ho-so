// t475 (3.676 — anh 22/12 ảnh hộp "Sửa bản quét CCCD" cũ: "làm như vậy và cải tiến thêm" · "hiện những gì app tự đọc 1 khung, nút tra Mẫu 31 các kỳ, DS tổ trưởng các kỳ,
//   hiện kết quả để chọn, ô điền tay họ tên / CCCD, khung kèm hình CCCD" · "cccd chưa có tổ thì hiện theo xã, ấp" · ảnh khách = mặt trước CCCD): dữ liệu GIẢ.
const { chromium } = require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
const path=require('path'), G=path.resolve(__dirname,'..');
const o=[]; const ok=(t,d,c)=>o.push((d?'✓ ':'✗ ')+t+(c!==undefined&&!d?' — '+c:''));
(async()=>{ const b=await chromium.launch(); const loi=[]; const p = await (await b.newContext({viewport:{width:1366, height:800}})).newPage(); p.on('pageerror', e=>loi.push(e.message));
 await p.route(/accounts\.google|apis\.google/, r=>r.abort()); await require('./tv.js')(p); await p.goto('file://'+G+'/index.html'); await p.waitForTimeout(1500);
 const r = await p.evaluate(async()=>{ await xongTV; try{dongHop()}catch(e){}
   const ngu = ms=>new Promise(k=>setTimeout(k, ms)), out = {};
   SL_DB = {luc:'', kh:{
     '4800000001':{ten:'NGUYỄN VĂN AN', cccd:'072000000101', to:'T01', tenThon:'Ấp Một', tenXa:'Xã Một', mon:1},
     '4800000002':{ten:'Trần Thị Bình', cccd:'072000000102', to:'T01', tenThon:'Ấp Một', tenXa:'Xã Một', mon:0},
     '4800000003':{ten:'Lê Văn Cường', cccd:'072000000103', to:'T02', tenThon:'Ấp Hai', tenXa:'Xã Hai', mon:2, ky:'2026-11'},
     '4800000009':{ten:'Lê Văn Cường', cccd:'072000000109', ns:'01/01/1970', to:'T03', toTen:'Ngô Văn Ba', tenThon:'Ấp Ba', tenXa:'Xã Một', mon:0, ky:'2025-12'}},
     to:{T01:{ten:'Võ Thị Tổ', diem:'Điểm 1', tenThon:'Ấp Một'}, T02:{ten:'Lê Văn Cường', diem:'Điểm 2', tenThon:'Ấp Hai'}, T03:{ten:'Ngô Văn Ba', diem:'Điểm 1', tenThon:'Ấp Ba'}}};
   const T = {T01:{ma:'T01', ten:'VÕ THỊ TỔ', xa:'X1', tenXa:'Xã Một', khoaDiem:'D1', tenDiemDu:'Điểm Một', dv:'01', thon:'A1', tenThon:'Ấp Một'},
     T02:{ma:'T02', ten:'LÊ VĂN CƯỜNG', xa:'X2', tenXa:'Xã Hai', khoaDiem:'D2', tenDiemDu:'Điểm Hai', dv:'02', thon:'A2', tenThon:'Ấp Hai'},
     T03:{ma:'T03', ten:'NGÔ VĂN BA', xa:'X1', tenXa:'Xã Một', khoaDiem:'D1', tenDiemDu:'Điểm Một', dv:'02', thon:'A3', tenThon:'Ấp Ba'}};
   KHO.kyDung = ()=>({ky:'2026-11', to:T, kh:{}});
   window.dsTTDs = ()=>Promise.resolve([{ky:'2026-12', rows:[
     {to:'T03', ttKH:'', cccd:'072000000301', toTen:'PHAN VĂN MỚI', tenThon:'Ấp Ba', tenXa:'Xã Một'},
     {to:'T01', ttKH:'', cccd:'072000000201', toTen:'VÕ THỊ TỔ', tenThon:'Ấp Một', tenXa:'Xã Một'},
     {to:'T02', ttKH:'4800000003', cccd:'072000000103', toTen:'LÊ VĂN CƯỜNG', tenThon:'Ấp Hai', tenXa:'Xã Hai'},
     ]}, {ky:'2026-06', rows:[{to:'T03', ttKH:'4800000007', cccd:'072000000207', toTen:'NGÔ VĂN BA', tenThon:'Ấp Ba', tenXa:'Xã Một'},{to:'T02', ttKH:'4800000003', cccd:'072000000103', toTen:'LÊ VĂN CƯỜNG', tenThon:'Ấp Hai', tenXa:'Xã Hai'}]}]);
   ['xa', 'diem', 'hoi', 'ap', 'to'].forEach(f=>{ SCC.PV[f] = ''; });
   D.scan = [
     {id:'s1', che:'the', tag:['CCCD'], ten:'Nguyễn Văn An', maKH:'4800000001', cccd:'072000000101', gioQuet:'2026-12-05T08:00:00Z', matTruoc:true, matSau:true, driveId:'d1', cccdDoc:{cccd:'072000000101', ten:'NGUYỄN VĂN AN', ns:'02/02/1980', nguon:'QR'}},
     {id:'s5', che:'the', tag:['CCCD'], ten:'(chưa có tên)', gioQuet:'2026-12-01T08:00:00Z', matTruoc:true, matSau:true, cccdDoc:{cccd:'072000000103', nguon:'mã máy đọc'}},
     {id:'s6', che:'the', tag:['CCCD'], ten:'Đinh Văn Sáu', cccd:'072000000666', khoaCCCD:'072000000666', scc:1, xa:'Xã Một', ap:'Ấp Bảy', toTen:'Tổ Tay', tay:{to:1}, gioQuet:'2026-11-01T08:00:00Z', matTruoc:true}];
   HS.ds = D.scan; D.rac = []; window.henDongBoScan = ()=>{};
   const c = document.createElement('canvas'); c.width = 400; c.height = 252; c.getContext('2d').fillRect(0, 0, 400, 252); const bl = await new Promise(k=>c.toBlob(k, 'image/jpeg'));
   for(const id of ['s1', 's5']){ await luuAnhHS(id+'_matTruoc', bl); await luuAnhHS(id+'_matSau', bl); }
   localStorage.removeItem('tuhoso_scc_xem'); SCC.V.xem = 'bang'; SCC.V.kx = false; SCC.V.sap = null; SCC.V.chon = {}; SCC.V.id = ''; SCC.loc = 'tat'; SCC.tim = ''; SCC.HANG = [];
   await SCC.napSo(true); SCC.CM = null; dhSL('scc'); await ngu(500);
   const tr = document.getElementById('tr7'), H = ()=>document.getElementById('hop-in'), hq = s=>H().querySelector(s), hang = ()=>[...tr.querySelectorAll('.scc-ds tbody tr')].map(t=>t.getAttribute('data-id'));
   const go = (id, v)=>{ const e = document.getElementById(id); e.value = v; e.dispatchEvent(new Event('input', {bubbles:true})); };
   /* ① hộp ✏: 2 cột, ảnh 2 mặt, khung app đọc */
   tr.querySelector('.scc-ds tr[data-id="s1"] [data-lenh="scc.sua"]').click(); await ngu(600);
   out.r1 = [!!hq('.scc-s-chia .scc-s-trai') && !!hq('.scc-s-phai'), !!(document.getElementById('scc-s-t').src && document.getElementById('scc-s-s').src), /072000000101/.test(hq('#scc-s-doc').textContent) && /02\/02\/1980/.test(hq('#scc-s-doc').textContent) && /mã QR/.test(hq('#scc-s-doc').textContent),
     ['scc-s-ten', 'scc-s-so', 'scc-s-ma'].map(i=>document.getElementById(i).value).join('|'), H().getBoundingClientRect().width>1000].join(';');
   /* ② tự tra khi mở (có số) → Mẫu 31 + DS tổ trưởng */
   out.r2 = [...hq('#scc-s-kq').querySelectorAll('tbody tr')].map(t=>t.children[0].textContent.trim()+':'+t.children[2].textContent.trim()).join(',');
   /* ③ tra theo họ tên — Mẫu 31 các kỳ (kỳ cũ) + DS tổ trưởng các kỳ (TT cũ, gom kỳ) */
   go('scc-s-ten', 'Lê Văn Cường'); go('scc-s-so', ''); go('scc-s-ma', ''); hq('[data-lenh="scc.sTraM31"]').click(); await ngu(50);
   out.r3a = [...hq('#scc-s-kq').querySelectorAll('tbody tr')].map(t=>t.children[2].textContent.trim()+'@'+t.children[5].textContent.trim()).join(',');
   hq('[data-lenh="scc.sTraTT"]').click(); await ngu(200);
   out.r3b = [...hq('#scc-s-kq').querySelectorAll('tbody tr')].map(t=>t.children[0].textContent.trim()+':'+t.children[1].textContent.trim()+'@'+t.children[5].textContent.trim()).join(';');
   document.querySelector('#scc-s-kq [data-lenh="scc.sChon"]').click(); await ngu(50);
   out.r3c = [['scc-s-ten', 'scc-s-so', 'scc-s-ma'].map(i=>document.getElementById(i).value).join('|'), SCC.S.maTo, /Tổ LÊ VĂN CƯỜNG|Tổ Lê Văn Cường/i.test(hq('#scc-s-to').textContent)].join(';');
   document.querySelector('[data-lenh="scc.dongDung"]').click(); await ngu(50);
   /* ④ bản chưa đọc tên: khung app đọc → ↓ Dùng số → tự tra → Chọn; địa bàn Xã › Điểm › Ấp → nút tổ; Ctrl+Enter lưu */
   SCC.sua('s5'); await ngu(400);
   out.r4a = [document.getElementById('scc-s-ten').value, /072000000103/.test(hq('#scc-s-doc').textContent), !!hq('[data-lenh="scc.sDung"]')].join('|');
   hq('[data-lenh="scc.sDung"]').click(); await ngu(300);
   out.r4b = [document.getElementById('scc-s-so').value, hq('#scc-s-kq tbody tr') ? hq('#scc-s-kq tbody tr').children[1].textContent.trim() : ''].join('|');
   const sel = cap=>hq('select[data-lenh="scc.sDB"][data-v="'+cap+'"]');
   sel('xa').value = 'X1'; sel('xa').dispatchEvent(new Event('change', {bubbles:true})); await ngu(30);
   sel('diem').value = 'D1'; sel('diem').dispatchEvent(new Event('change', {bubbles:true})); await ngu(30);
   out.r4c = [...sel('ap').options].map(x=>x.textContent).join(',')+'|'+[...hq('.scc-s-tods').querySelectorAll('button')].map(x=>x.getAttribute('data-v')).join(',');
   sel('ap').value = [...sel('ap').options].find(x=>/Ba/.test(x.textContent)).value; sel('ap').dispatchEvent(new Event('change', {bubbles:true})); await ngu(30);
   hq('.scc-s-tods [data-v="T03"]').click(); await ngu(30);
   go('scc-s-ten', 'Lê Văn Cường'); document.getElementById('scc-s-ten').dispatchEvent(new KeyboardEvent('keydown', {key:'Enter', ctrlKey:true, bubbles:true})); await ngu(100);
   const k5 = D.scan.find(k=>k.id==='s5');
   out.r4d = [k5.ten, k5.cccd, k5.maTo, !!(k5.tay && k5.tay.to), document.getElementById('hop').classList.contains('hien')].join('|');
   /* ⑤ thay mặt thẻ (camera giả) → lưu ngay, giữ ô đang gõ, đọc lại */
   SCC.sua('s1'); await ngu(300); go('scc-s-ghi', 'đang gõ dở');
   window.coCamera = ()=>true; window.moCamera = o=>{ dongHop(); setTimeout(()=>o.cb([new File([bl], 'a.jpg', {type:'image/jpeg'})]), 10); };
   window.chuanAnhCT = ()=>Promise.resolve({blob:bl, mat:'sau'}); window.docCCCD = ()=>Promise.resolve({cccd:'072000000101', ten:'NGUYỄN VĂN AN', nguon:'QR'});
   hq('[data-lenh="scc.sThay"][data-mat="sau"][data-v="cam"]').click(); await ngu(500);
   const k1 = D.scan.find(k=>k.id==='s1');
   out.r5 = [document.getElementById('scc-s-ghi') && document.getElementById('scc-s-ghi').value, k1.matSau, k1.canDay, !!(k1.cccdDoc && k1.cccdDoc.cccd)].join('|');
   document.querySelector('[data-lenh="scc.dongDung"]').click(); await ngu(50);
   /* ⑥ lọc xã / ấp cho bản chưa có tổ ở Danh sách tổ (s6 khai tay Xã Một · Ấp Bảy) */
   SCC.PV.xa = 'X1'; SCC.veDs(); await ngu(50); const a6 = hang().join(',');
   SCC.PV.xa = 'X2'; SCC.veDs(); await ngu(50); const b6 = hang().join(',');
   SCC.PV.xa = 'X1'; SCC.PV.to = 'T01'; SCC.veDs(); await ngu(50); const c6 = hang().join(',');
   SCC.PV.to = ''; SCC.PV.hoi = '01'; SCC.veDs(); await ngu(50); const d6 = hang().join(',');
   ['xa', 'diem', 'hoi', 'ap', 'to'].forEach(f=>{ SCC.PV[f] = ''; }); SCC.veDs(); await ngu(50);
   out.r6 = [a6, b6, c6, d6].join(' / ');
   /* ⑦ 💾 Xuất file ở khung xem / hộp xem */
   let xk = ''; window.xkMo = id=>{ xk = id; };
   SCC.V.kx = true; SCC.veDs(); SCC.chonDong('s1'); await ngu(100);
   const nx = document.querySelector('#scc-kx [data-lenh="scc.xuat"]'); if(nx) nx.click();
   SCC.xem('s1'); await ngu(50); const nx2 = document.querySelector('#hop-in [data-lenh="scc.xuat"]');
   out.r7 = [xk, !!nx2].join('|'); dongHop();
   return out; });
 ok('① ✏ Sửa bản quét: trái ô nhập · phải ảnh 2 mặt thẻ · khung "App đọc từ thẻ" (số, họ tên, ngày sinh, nguồn) · hộp rộng',
   r.r1==='true;true;true;Nguyễn Văn An|072000000101|4800000001;true', r.r1);
 ok('② mở hộp có số → tự tra Mẫu 31 + DS tổ trưởng, bảng kết quả để chọn', /M31/.test(r.r2) && /4800000001/.test(r.r2), r.r2);
 ok('③ tra họ tên: Mẫu 31 các kỳ (ghi kỳ) · DS tổ trưởng các kỳ (TT / TT cũ, gom kỳ) · Chọn → điền tên, CCCD, mã KH + tổ',
   /4800000003@/.test(r.r3a) && /4800000009@.*2025/.test(r.r3a) && /^TT:Lê Văn Cường@.*2026/.test(r.r3b) && r.r3b.split(';').length===1 && /,/.test(r.r3b.split('@')[1]) && r.r3c==='Lê Văn Cường|072000000103|4800000003;T02;true', JSON.stringify([r.r3a, r.r3b, r.r3c]));
 ok('④ bản chưa tên: ↓ Dùng số đọc từ thẻ → tự tra · Xã › Điểm › Ấp → nút tổ → chọn · Ctrl+Enter lưu (giữ ô khai tay)',
   r.r4a==='|true|true' && /^072000000103\|/.test(r.r4b) && /Ấp Ba/.test(r.r4c) && /T01,T03/.test(r.r4c) && r.r4d==='Lê Văn Cường|072000000103|T03|true|false', JSON.stringify([r.r4a, r.r4b, r.r4c, r.r4d]));
 ok('⑤ 📷 thay mặt thẻ → lưu ảnh ngay, cần đồng bộ lại Drive, giữ ô đang gõ, tự đọc lại số', r.r5==='đang gõ dở|true|true|true', r.r5);
 ok('⑥ lọc địa bàn: bản chưa có tổ hiện theo TÊN xã / ấp; lọc Tổ / Hội thì ẩn', /s6/.test(r.r6.split(' / ')[0]) && !/s6/.test(r.r6.split(' / ')[1]) && !/s6/.test(r.r6.split(' / ')[2]) && !/s6/.test(r.r6.split(' / ')[3]), r.r6);
 ok('⑦ 💾 Xuất file (CCCD 2 mặt · Ảnh khách = mặt trước · Chữ ký) ở khung xem và hộp xem', r.r7==='s1|true', r.r7);
 o.forEach(x=>console.log(x)); if(loi.length) console.log('LỖI TRANG:', loi.slice(0,3).join(' | '));
 const sai = o.filter(x=>x.startsWith('✗')).length + (loi.length ? 1 : 0); console.log(sai ? '✗ '+sai+' sai' : '✓ t475 đạt hết');
 await b.close(); process.exit(sai ? 1 : 0); })();
