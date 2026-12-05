// dongbo_2may.js — TK 1 (05/12, rà đồng bộ Drive 2 máy — docs/DONG_BO_CHUAN_0512.md). KHÔNG nằm trong hồi quy (không tên tNNN): bản CHỨNG MINH LỖI,
//   in ✓ = hành vi đúng mong muốn, ✗ = lỗi hiện tại. TK 2 sửa xong → đổi thành tNNN (fetch main lấy số) để giữ lâu dài. Drive giả (fakedrive.js), dữ liệu GIẢ gianho31.
//   Chạy: node tests/dongbo_2may.js
const { chromium } = require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
const fs=require('fs'), path=require('path');
const ok=(t,d,c)=>console.log((d?'✓ ':'✗ ')+t+(c!==undefined&&!d?' — '+c:''));
const moMay = (b, drive, loi)=>async()=>{ const ctx = await b.newContext(); await ctx.route(/googleapis\.com\/(upload\/)?drive/, drive.xuLy);
   const p = await ctx.newPage(); p.on('pageerror',e=>loi.push(e.message)); await p.route(/accounts\.google|apis\.google/, r=>r.abort()); await require('./tv.js')(p);
   await p.goto('file://'+path.resolve(__dirname,'..','index.html')); await p.waitForTimeout(1500);
   await p.evaluate(async()=>{ await xongTV; try{dongHop()}catch(e){} window.coTheNoiDrive=()=>true; DR.sanSang=true; DR.online=true; DR.token='x'; DR.hetHan=Date.now()+36e5; D.cauHinh.thumuc='Tủ hồ sơ'; window.SL_KHONG_TU_KIEM=1; }); return p; };
(async()=>{ const b=await chromium.launch(); const loi=[];
 /* KB1: sổ số liệu meta.json — máy A tải lỗi 1 lần rồi đẩy (js/22 slDayMeta) */
 { const drive=require('./fakedrive.js')(), mo=moMay(b, drive, loi);
 const nap = (p, ten)=>p.evaluate(async(f)=>{ const bin=atob(f.b),u=new Uint8Array(bin.length); for(let i=0;i<bin.length;i++) u[i]=bin.charCodeAt(i); const kq=await slDocFile(new File([u],f.n)); await slGhi(kq); for(let i=0;i<100 && (SL_DANG_DAY || Object.values(SLM.bang).some(e=>e.choDay));i++) await new Promise(z=>setTimeout(z,100)); await slDay(); },
   {n:ten, b:fs.readFileSync(path.join(__dirname,'gianho31',ten)).toString('base64')});
 const tren = ()=>{ const f = Object.values(drive.F).filter(f=>!f.trashed && f.name==='meta.json'); return f.map(x=>Object.keys(JSON.parse(x.body.toString()).slm.bang).sort().join('+')).join(' | '); };
 const A = await mo(), B = await mo();
 await nap(A, 'Khoanh No_2026-08-31.xlsx'); await B.evaluate(()=>slTaiTuDrive()); await nap(B, 'No qua han  31-08-2026.xlsx');
 await A.evaluate(async()=>{ const g = window.goiDrive; let lan = 0; window.goiDrive = function(u){ if(/alt=media/.test(u) && !lan++) return Promise.reject(new Error('mạng chập chờn (giả)')); return g.apply(this, arguments); }; try{ await slDayMeta(); }catch(e){} window.goiDrive = g; });
 const sau = tren(); const C = await mo(); const c = await C.evaluate(async()=>{ await slTaiTuDrive(); return Object.keys(SLM.bang).sort().join('+'); });
 await B.evaluate(async()=>{ await slTaiTuDrive(); await new Promise(z=>setTimeout(z,4000)); }); const sauB = tren();
 ok('KB1 meta.json: A tải sổ lỗi → KHÔNG ghi đè, sổ Drive còn bảng B vừa nạp (nqh)', /nqh/.test(sau), sau);
 ok('KB1 máy thứ 3 mở sau đó thấy đủ 2 bảng', /nk/.test(c) && /nqh/.test(c), c);
 ok('KB1 B mở lại (không nạp gì) → sổ Drive tự bù', /nqh/.test(sauB), sauB); }
 /* KB2: khối dữ liệu (js/36 kdDay) — A tải xong, B ghi chen vào, A ghi */
 { const drive=require('./fakedrive.js')(), mo=moMay(b, drive, loi); const A = await mo(), B = await mo();
 const tren = ()=>{ const f = Object.values(drive.F).find(f=>!f.trashed && f.name==='lich__ds.json'); return f ? JSON.parse(f.body.toString()).ngan.ghiChu.map(x=>x.id).sort().join() : ''; };
 await A.evaluate(async()=>{ D.ghiChu.push({id:'g0', nhom:'ghiChu', tieuDe:'gia', suaLuc:new Date().toISOString()}); luuNgay(); await kdDay(); });
 await B.evaluate(async()=>{ await kdKeoVe(); });
 await A.evaluate(()=>{ window.__cho = new Promise(r=>window.__tha=r); window.__toi=0; const g = window.ghiJSONLenDrive; window.ghiJSONLenDrive = function(){ const a=arguments, t=this; __toi=1; return __cho.then(()=>g.apply(t,a)); };
   D.ghiChu.push({id:'g1', nhom:'ghiChu', tieuDe:'A', suaLuc:new Date().toISOString()}); luuNgay(); window.__xong = kdDay(); });
 await A.waitForFunction(()=>__toi===1);
 await B.evaluate(async()=>{ D.ghiChu.push({id:'g2', nhom:'ghiChu', tieuDe:'B', suaLuc:new Date().toISOString()}); luuNgay(); await kdDay(); });
 await A.evaluate(async()=>{ __tha(); await __xong; }); const sauDua = tren();
 for(let i=0;i<2;i++){ await B.evaluate(async()=>{ await kdKeoVe(); await kdDay(); }); await A.evaluate(async()=>{ await kdKeoVe(); await kdDay(); }); }
 const cuoi = tren();
 ok('KB2 khối: 2 máy ghi chen nhau → ngay sau lượt ghi Drive vẫn đủ g0,g1,g2', sauDua==='g0,g1,g2', sauDua);
 ok('KB2 khối: sau 2 vòng đồng bộ thường → đủ (tự bù khi máy B còn mở)', cuoi==='g0,g1,g2', cuoi); }
 if(loi.length) console.log('lỗi trang:', loi.slice(0,3)); await b.close(); })();
