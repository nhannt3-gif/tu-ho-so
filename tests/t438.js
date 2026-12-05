// t438 (3.624 — Đ1 DONG_BO_CHUAN_0512, TK 1 rà 05/12, anh duyệt "đợt 1 ngay"): sổ số liệu meta.json (js/22 slDayMeta), 2–3 máy giả + Drive giả, dữ liệu GIẢ gianho31.
//   Tải sổ Drive lỗi → không ghi đè (bảng máy khác còn) · máy thứ 3 thấy đủ · lượt sau tự ghi lại. (Bản gốc chứng minh lỗi: tests/dongbo_2may.js KB1.)
const { chromium } = require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
const fs=require('fs'), path=require('path');
const o=[]; const ok=(t,d,c)=>o.push((d?'✓ ':'✗ ')+t+(c!==undefined&&!d?' — '+c:''));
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
 ok('t438 KB1 meta.json: A tải sổ lỗi → KHÔNG ghi đè, sổ Drive còn bảng B vừa nạp (nqh)', /nqh/.test(sau), sau);
 ok('t438 KB1 máy thứ 3 mở sau đó thấy đủ 2 bảng', /nk/.test(c) && /nqh/.test(c), c);
 ok('t438 KB1 B mở lại (không nạp gì) → sổ Drive tự bù', /nqh/.test(sauB), sauB);
 const lai = await A.evaluate(async()=>{ const co = !!SLM.choDayMeta; await slDayMeta(); return {co, sau:!!SLM.choDayMeta}; }); const sauA = tren();
 ok('A lỗi lượt trước → giữ dấu choDayMeta; lượt sau ghi sổ (đủ 2 bảng) và bỏ dấu', lai.co && !lai.sau && /nk/.test(sauA) && /nqh/.test(sauA), JSON.stringify(lai)+' '+sauA); }

 o.forEach(x=>console.log(x)); if(loi.length) console.log('LỖI TRANG:', loi.slice(0,3).join(' | '));
 const sai = o.filter(x=>x.startsWith('✗')).length + (loi.length ? 1 : 0); console.log(sai ? '✗ '+sai+' sai' : '✓ t438 đạt hết');
 await b.close(); process.exit(sai ? 1 : 0); })();
