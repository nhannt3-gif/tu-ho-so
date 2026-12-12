// t455 (3.655 — anh 12/12 "phần ghi chú làm đầu tiên nên còn kiểu cũ nên đồng bộ theo chuẩn mới … tất cả nên đồng bộ trong app"): Lịch · ghi chú qua nhật ký đồng bộ
//   (js/36e DBL, sổ DBN 'lc') — 3 máy giả + Drive giả (tests/fakedrive.js), dữ liệu GIẢ.
//   ① 2 máy cùng ghi TO-DO gần như cùng lúc → không máy nào mất ghi chú của máy kia (trước 3.655: đẩy ghi đè cả lich.json)
//   ② sửa cùng 1 dòng ở 2 máy → bản Drive xác nhận sau thắng trên mọi máy · ③ xóa dòng lan sang máy khác · ④ cuộc họp + việc lịch đi cùng
//   ⑤ máy mới mở sau vẫn đủ · ⑥ lich.json vẫn ghi cho máy cũ · ⑦ tắt nhật ký đồng bộ → về đường cũ (lich.json)
const { chromium } = require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
const path=require('path');
const o=[]; const ok=(t,d,c)=>o.push((d?'✓ ':'✗ ')+t+(c!==undefined&&!d?' — '+c:''));
const moMay = (b, drive, loi)=>async()=>{ const ctx = await b.newContext(); await ctx.route(/googleapis\.com\/(upload\/)?drive/, drive.xuLy);
   const p = await ctx.newPage(); p.on('pageerror',e=>loi.push(e.message)); await p.route(/accounts\.google|apis\.google/, r=>r.abort()); await require('./tv.js')(p);
   await p.goto('file://'+path.resolve(__dirname,'..','index.html')); await p.waitForTimeout(1500);
   await p.evaluate(async()=>{ await xongTV; try{dongHop()}catch(e){} window.coTheNoiDrive=()=>true; DR.sanSang=true; DR.online=true; DR.token='x'; DR.hetHan=Date.now()+36e5; D.cauHinh.thumuc='Tủ hồ sơ'; window.SL_KHONG_TU_KIEM=1; }); return p; };
const dong = p=>p.evaluate(async()=>{ await DBL.dong(); });
const ds = p=>p.evaluate(()=>(lcData().note||[]).filter(m=>/^t\d/.test(m.id)).map(m=>m.id+':'+m.nd).sort().join(','));
const them = (p, id, nd)=>p.evaluate(a=>{ const t = new Date().toISOString(); lcData().note = lcData().note || []; lcData().note.push({id:a.id, ngay:'2026-12-12', nd:a.nd, mau:'trang', kieu:'dong', xong:'', taoLuc:t, suaLuc:t}); luuNgay(); }, {id, nd});
(async()=>{ const b=await chromium.launch(); const loi=[];
 const drive=require('./fakedrive.js')(), mo=moMay(b, drive, loi);
 const A = await mo(), B = await mo();
 await them(A, 't0', 'việc đầu'); await dong(A); await A.evaluate(()=>dayLichLenDrive()); await B.evaluate(()=>taiLichTuDrive());   /* B nối Drive: đọc lich.json như thật */
 /* ① cùng ghi */
 await them(A, 't1', 'A ghi'); await them(B, 't2', 'B ghi');
 await A.evaluate(()=>dayLichLenDrive()); await B.evaluate(()=>dayLichLenDrive()); await dong(A); await dong(B);
 const a1 = await ds(A), b1 = await ds(B);
 ok('① 2 máy cùng ghi TO-DO → cả 2 máy đủ t0, t1, t2 (không ghi đè mất)', a1==='t0:việc đầu,t1:A ghi,t2:B ghi' && b1===a1, a1+' | '+b1);
 ok('có file thay đổi td_lc_… trên Drive', Object.values(drive.F).some(f=>!f.trashed && /^td_lc_/.test(f.name)));
 /* ② sửa cùng dòng: A rồi B (B sau) */
 await A.evaluate(async()=>{ const m = lcData().note.find(x=>x.id==='t1'); m.nd = 'A sửa'; m.suaLuc = new Date().toISOString(); luuNgay(); await DBL.dong(); });
 await new Promise(z=>setTimeout(z, 300));
 await B.evaluate(async()=>{ await DBL.dong(); const m = lcData().note.find(x=>x.id==='t1'); m.nd = 'B sửa sau'; m.suaLuc = new Date().toISOString(); luuNgay(); await DBL.dong(); });
 await dong(A); const a2 = (await ds(A)).split(',').find(x=>/^t1/.test(x)), b2 = (await ds(B)).split(',').find(x=>/^t1/.test(x));
 ok('② sửa cùng dòng ở 2 máy → bản đẩy sau thắng trên cả 2', a2==='t1:B sửa sau' && b2===a2, a2+' | '+b2);
 /* ③ xóa lan */
 await B.evaluate(async()=>{ lcData().note = lcData().note.filter(x=>x.id!=='t0'); luuNgay(); await DBL.dong(); }); await dong(A);
 ok('③ xóa dòng ở máy B → máy A cũng mất dòng đó', !(await ds(A)).includes('t0:'), await ds(A));
 /* ④ cuộc họp + việc lịch */
 await A.evaluate(async()=>{ const t = new Date().toISOString(); lcData().note.push({id:'h1', ngay:'2026-12-12', kieu:'hop', nd:'họp tổ', mau:'trang', taoLuc:t, suaLuc:t, hop:{loai:'Họp tổ TK&VV', kl:[]}});
   lcData().viec.push({id:'v1', ten:'Giao ban', ngay:'2026-12-15', lap:'mot', suaLuc:t}); lcData().nhatKy = lcData().nhatKy || {}; lcData().nhatKy['2026-12-12'] = {text:'ghi chép', suaLuc:t}; luuNgay(); await DBL.dong(); });
 await dong(B); const b4 = await B.evaluate(()=>[!!lcData().note.find(x=>x.id==='h1' && x.hop && x.hop.loai==='Họp tổ TK&VV'), !!lcData().viec.find(x=>x.id==='v1'), (((lcData().nhatKy||{})['2026-12-12']||{}).text || ((lcData().note||[]).find(x=>x.nd==='ghi chép')||{}).nd || '')].join('|'));   /* app tách ghi chép ngày cũ thành dòng TO-DO (3.18) */   /* ghi chép ngày cũ có thể đã thành mẩu nk_ */
 ok('④ cuộc họp, việc lịch, ghi chép ngày cùng đồng bộ', b4==='true|true|ghi chép', b4);
 /* ⑤ máy mới */
 const C = await mo(); await C.evaluate(async()=>{ await taiLichTuDrive(); }); const c5 = await ds(C);
 ok('⑤ máy mới mở sau → đủ ghi chú (sổ gốc + nhật ký)', c5==='t1:B sửa sau,t2:B ghi', c5);
 /* ⑥ lich.json vẫn có cho máy cũ */
 const lj = Object.values(drive.F).find(f=>!f.trashed && f.name==='lich.json'); const lc = lj ? JSON.parse(lj.noi || lj.body || '{}') : null;
 ok('⑥ lich.json vẫn ghi (máy chưa cập nhật đọc được)', !!lj && (!lc || Array.isArray(lc.note)), lj ? 'co' : 'khong');
 /* ⑦ tắt nhật ký → đường cũ */
 const t7 = await A.evaluate(async()=>{ DBN.doi(); const bat = DBL.bat(); let goi = 0; const g = DBN.dong; DBN.dong = function(){ goi++; return g.apply(this, arguments); }; await dayLichLenDrive(); DBN.dong = g; DBN.doi(); return {bat, goi}; });
 ok('⑦ tắt nhật ký đồng bộ (máy này) → đẩy theo đường cũ, không gọi nhật ký', t7.bat===false && t7.goi===0, JSON.stringify(t7));
 o.forEach(x=>console.log(x)); if(loi.length) console.log('LỖI TRANG:', loi.slice(0,3).join(' | '));
 const sai = o.filter(x=>x.startsWith('✗')).length + (loi.length ? 1 : 0); console.log(sai ? '✗ '+sai+' sai' : '✓ t455 đạt hết');
 await b.close(); process.exit(sai ? 1 : 0); })();
