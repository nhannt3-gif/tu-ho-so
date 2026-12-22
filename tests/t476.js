// t476 (3.677 — anh 22/12 "có t/h cccd của tổ trưởng luôn nhưng app ko tự nhận dc" · "1 số tổ đã tất nợ hoặc ko vay sẽ sót em làm kỹ chỗ này"): NHẬN TỔ TRƯỞNG — dữ liệu GIẢ.
//   ① có mã KH (đã tất toán) mà Danh sách tổ bỏ trống Mã TT → nhận theo số CCCD · ② file mất số 0 đầu · ③ file còn CMND cũ 9 số (đọc từ QR thẻ) · ④ họ tên + ngày sinh (không vay, file không có số)
//   ⑤ chỉ trùng họ tên + cùng tổ → KHÔNG tự gán, ⚠ Cần khai · ⑥ Mã TT khác mã KH → không tự gán · ⑦ tổ trưởng cũ đã tất toán · ⑧ chip TT còn thiếu CCCD đếm đúng
//   ⑨ lúc quét: CMND cũ trên thẻ nhận ra tổ trưởng · ⑩ ✏ › 👑 Chọn dòng tổ trưởng: không đè số CCCD đã có, đặt vai Tổ trưởng → lưu giữ
const { chromium } = require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
const path=require('path'), G=path.resolve(__dirname,'..');
const o=[]; const ok=(t,d,c)=>o.push((d?'✓ ':'✗ ')+t+(c!==undefined&&!d?' — '+c:''));
(async()=>{ const b=await chromium.launch(); const loi=[]; const p = await (await b.newContext({viewport:{width:1366, height:800}})).newPage(); p.on('pageerror', e=>loi.push(e.message));
 await p.route(/accounts\.google|apis\.google/, r=>r.abort()); await require('./tv.js')(p); await p.goto('file://'+G+'/index.html'); await p.waitForTimeout(1500);
 const r = await p.evaluate(async()=>{ await xongTV; try{dongHop()}catch(e){}
   const ngu = ms=>new Promise(k=>setTimeout(k, ms)), out = {};
   SL_DB = {luc:'', kh:{
     '4800000301':{ten:'Phạm Văn Một', cccd:'072000000301', to:'T01', tenThon:'Ấp Một', tenXa:'Xã Một', mon:0, ky:'2025-12'},
     '4800000305':{ten:'Đỗ Văn Năm', cccd:'072000000305', to:'T05', tenThon:'Ấp Năm', tenXa:'Xã Một', mon:0, ky:'2026-11'},
     '4800000999':{ten:'Người Khác', cccd:'072000000999', to:'T06', tenThon:'Ấp Sáu', tenXa:'Xã Một', mon:1, ky:'2026-11'},
     '4800000307':{ten:'Hồ Văn Bảy', cccd:'072000000307', to:'T07', tenThon:'Ấp Bảy', tenXa:'Xã Một', mon:0, ky:'2025-06'}}, to:{}};
   const T = {}; ['T01','T02','T03','T04','T05','T06','T07'].forEach((m, i)=>{ T[m] = {ma:m, ten:'TỔ '+m, xa:'X1', tenXa:'Xã Một', khoaDiem:'D1', tenDiemDu:'Điểm Một', dv:'01', thon:'A'+i, tenThon:'Ấp '+m}; });
   KHO.kyDung = ()=>({ky:'2026-11', to:T, kh:{}});
   window.dsTTDs = ()=>Promise.resolve([{ky:'2026-12', rows:[
     {to:'T01', ttKH:'', cccd:'072000000301', toTen:'PHẠM VĂN MỘT', tenThon:'Ấp Một', tenXa:'Xã Một'},
     {to:'T02', ttKH:'4800000302', cccd:'72000000302', toTen:'TRẦN VĂN HAI', tenThon:'Ấp Hai', tenXa:'Xã Một'},
     {to:'T03', ttKH:'', cccd:'123456789', toTen:'LÊ THỊ BA', tenThon:'Ấp Ba', tenXa:'Xã Một'},
     {to:'T04', ttKH:'', cccd:'', toTen:'NGÔ VĂN BỐN', ns:'1965-05-04', tenThon:'Ấp Bốn', tenXa:'Xã Một'},
     {to:'T05', ttKH:'', cccd:'', toTen:'ĐỖ VĂN NĂM', tenThon:'Ấp Năm', tenXa:'Xã Một'},
     {to:'T06', ttKH:'4800000306', cccd:'072000000306', toTen:'VŨ VĂN SÁU', tenThon:'Ấp Sáu', tenXa:'Xã Một'}]},
     {ky:'2026-06', rows:[{to:'T07', ttKH:'', cccd:'072000000307', toTen:'HỒ VĂN BẢY', tenThon:'Ấp Bảy', tenXa:'Xã Một'}]}]);
   ['xa', 'diem', 'hoi', 'ap', 'to'].forEach(f=>{ SCC.PV[f] = ''; });
   const g = (id, x)=>Object.assign({id, che:'the', tag:['CCCD'], gioQuet:'2026-12-0'+(id.length)+'T08:00:00Z', matTruoc:true}, x);
   D.scan = [g('a', {ten:'Phạm Văn Một', maKH:'4800000301', cccd:'072000000301'}),
     g('b', {ten:'Trần Văn Hai', cccd:'072000000302', khoaCCCD:'072000000302', scc:1}),
     g('c', {ten:'Lê Thị Ba', cccd:'072000000303', khoaCCCD:'072000000303', scc:1, cccdDoc:{cccd:'072000000303', cmnd:'123456789', nguon:'QR'}}),
     g('d', {ten:'Ngô Văn Bốn', cccd:'072000000304', khoaCCCD:'072000000304', scc:1, cccdDoc:{cccd:'072000000304', ten:'NGÔ VĂN BỐN', ns:'1965-05-04', nguon:'QR'}}),
     g('e', {ten:'Đỗ Văn Năm', maKH:'4800000305', cccd:'072000000305'}),
     g('f', {ten:'Người Khác', maKH:'4800000999', cccd:'072000000306'}),
     g('g', {ten:'Hồ Văn Bảy', maKH:'4800000307', cccd:'072000000307'})];
   HS.ds = D.scan; D.rac = []; window.henDongBoScan = ()=>{};
   localStorage.removeItem('tuhoso_scc_xem'); SCC.V.xem = 'bang'; SCC.V.kx = false; SCC.V.sap = null; SCC.V.chon = {}; SCC.V.id = ''; SCC.loc = 'tat'; SCC.tim = ''; SCC.HANG = [];
   await SCC.napSo(true); SCC.CM = null;
   const tt = id=>{ const x = SCC.thongTin(D.scan.find(k=>k.id===id)); return x.vai+'|'+(x.ttTheo || '')+'|'+(x.khai.join(' ; ')); };
   out.a = tt('a'); out.b = tt('b'); out.c = tt('c'); out.d = tt('d'); out.e = tt('e'); out.f = tt('f'); out.g = tt('g');
   dhSL('scc'); await ngu(400);
   const R = SCC.tinh(); out.thieu = R.dem.thieu+'|'+R.coTT+'/'+R.nTT;
   SCC.loc = 'thieu'; out.thieuDs = SCC.tinh().ds.map(x=>x.maTo).join(','); SCC.loc = 'tat';
   /* ⑨ lúc quét */
   const d1 = SCC.traDong({so:'072000000303', the:{cccd:'072000000303', cmnd:'123456789'}, tenThe:'Lê Thị Ba'}); out.quet = (d1.tra.vai || '')+'|'+(d1.tra.maTo || '');
   const d2 = SCC.traDong({so:'072000000304', the:{cccd:'072000000304', ns:'1965-05-04', ten:'NGÔ VĂN BỐN'}, tenThe:'Ngô Văn Bốn'}); out.quet2 = (d2.tra.vai || '')+'|'+(d2.tra.maTo || '');
   /* ⑩ ✏ › 👑 chọn dòng tổ trưởng cho bản e (trùng tên cùng tổ) */
   SCC.sua('e'); await ngu(300);
   document.getElementById('scc-s-ten').value = 'Đỗ Văn Năm'; document.querySelector('[data-lenh="scc.sTraTT"]').click(); await ngu(200);
   document.querySelector('#scc-s-kq [data-lenh="scc.sChon"]').click(); await ngu(50);
   out.chon = [document.getElementById('scc-s-so').value, document.getElementById('scc-s-ma').value, document.getElementById('scc-s-vai').value, SCC.S.maTo].join('|');
   SCC.luuSua(); await ngu(50); out.e2 = tt('e'); out.thieu2 = SCC.tinh().dem.thieu;
   return out; });
 ok('① tổ trưởng đã tất toán (có mã KH) — Danh sách tổ bỏ trống Mã TT → nhận theo số CCCD', /^tt\|số CCCD\|$/.test(r.a), r.a);
 ok('② Danh sách tổ ghi số mất số 0 đầu (Excel) → vẫn nhận', /^tt\|.*mất số 0/.test(r.b), r.b);
 ok('③ Danh sách tổ còn ghi CMND cũ 9 số → nhận theo CMND đọc từ QR thẻ', /^tt\|số CMND cũ/.test(r.c), r.c);
 ok('④ (3.679 anh: đã đọc ra số thì chỉ theo số) bản có số CCCD, DS tổ không ghi số → trùng họ tên + ngày sinh chỉ ⚠ gợi ý, không tự gán', /^\|\|.*Có thể là tổ trưởng Ngô Văn Bốn.*ngày sinh/.test(r.d), r.d);
 ok('⑤ chỉ trùng họ tên + cùng tổ → không tự gán, ⚠ "Có thể là tổ trưởng …"', /^vay\|\|.*Có thể là tổ trưởng/.test(r.e), r.e);
 ok('⑥ số CCCD trùng tổ trưởng nhưng Mã TT khác mã KH của bản → không tự gán, ⚠', /^vay\|\|.*khác mã KH/.test(r.f), r.f);
 ok('⑦ tổ trưởng cũ đã tất toán, Mã TT trống → TT cũ', /^ttCu\|số CCCD/.test(r.g), r.g);
 ok('⑧ chip TT còn thiếu CCCD: còn tổ chưa xác nhận (T04 gợi ý, T05)', r.thieu==='2|4/6' && r.thieuDs==='T04,T05', r.thieu+' '+r.thieuDs);
 ok('⑨ lúc quét: CMND cũ trên thẻ → nhận tổ trưởng; đã có số mà chỉ trùng họ tên + ngày sinh → không tự gán', r.quet==='tt|T03' && r.quet2==='|', r.quet+' '+r.quet2);
 ok('⑩ ✏ › 👑 Chọn dòng tổ trưởng: giữ số CCCD / mã KH đã có, đặt vai Tổ trưởng + tổ → lưu → hết ⚠, chip thiếu còn T04',
   r.chon==='072000000305|4800000305|tt|T05' && /^tt\|/.test(r.e2) && !/Có thể/.test(r.e2) && r.thieu2===1, JSON.stringify([r.chon, r.e2, r.thieu2]));
 o.forEach(x=>console.log(x)); if(loi.length) console.log('LỖI TRANG:', loi.slice(0,3).join(' | '));
 const sai = o.filter(x=>x.startsWith('✗')).length + (loi.length ? 1 : 0); console.log(sai ? '✗ '+sai+' sai' : '✓ t476 đạt hết');
 await b.close(); process.exit(sai ? 1 : 0); })();
