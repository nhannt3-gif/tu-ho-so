// t439 (3.625 — đồng bộ nhật ký thay đổi DBN, js/36b; anh 05/12 "máy nào ghi trước và được xác nhận thì máy mở sau đó phải đồng bộ tuần tự theo thứ tự thời gian",
//   DONG_BO_CHUAN_0512 mục 5–6): sổ số liệu (meta.json) — 3 máy giả + Drive giả (giờ tạo do "Drive" cấp), dữ liệu GIẢ gianho31.
const { chromium } = require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
const fs=require('fs'), path=require('path');
const o=[]; const ok=(t,d,c)=>o.push((d?'✓ ':'✗ ')+t+(c!==undefined&&!d?' — '+c:''));
const moMay = (b, drive, loi, lech)=>async()=>{ const ctx = await b.newContext(); await ctx.route(/googleapis\.com\/(upload\/)?drive/, drive.xuLy);
   const p = await ctx.newPage(); p.on('pageerror',e=>loi.push(e.message)); await p.route(/accounts\.google|apis\.google/, r=>r.abort()); await require('./tv.js')(p);
   if(lech) await p.addInitScript(ms=>{ const D0 = Date, n0 = D0.now; const L = function(...a){ return a.length ? new D0(...a) : new D0(n0()+ms); }; L.now = ()=>n0()+ms; L.UTC = D0.UTC; L.parse = D0.parse; L.prototype = D0.prototype; window.Date = L; }, lech);
   await p.goto('file://'+path.resolve(__dirname,'..','index.html')); await p.waitForTimeout(1500);
   await p.evaluate(async()=>{ await xongTV; try{dongHop()}catch(e){} window.coTheNoiDrive=()=>true; DR.sanSang=true; DR.online=true; DR.token='x'; DR.hetHan=Date.now()+36e5; D.cauHinh.thumuc='Tủ hồ sơ'; window.SL_KHONG_TU_KIEM=1; }); return p; };
const nap = (p, ten)=>p.evaluate(async(f)=>{ const bin=atob(f.b),u=new Uint8Array(bin.length); for(let i=0;i<bin.length;i++) u[i]=bin.charCodeAt(i); const kq=await slDocFile(new File([u],f.n)); await slGhi(kq);
   for(let i=0;i<100 && (SL_DANG_DAY || Object.values(SLM.bang).some(e=>e.choDay));i++) await new Promise(z=>setTimeout(z,100)); await slDay(); },
   {n:ten, b:fs.readFileSync(path.join(__dirname,'gianho31',ten)).toString('base64')});
const bang = p=>p.evaluate(()=>Object.keys(SLM.bang).sort().join('+'));
(async()=>{ const b=await chromium.launch(); const loi=[];
 const drive=require('./fakedrive.js')(), mo=moMay(b, drive, loi);
 const td = ()=>Object.values(drive.F).filter(f=>!f.trashed && /^td_sl_/.test(f.name));
 const meta = ()=>{ const f = Object.values(drive.F).filter(f=>!f.trashed && f.name==='meta.json'); return f.length===1 ? JSON.parse(f[0].body.toString()).slm : null; };
 const A = await mo(), B = await mo();
 await nap(A, 'Khoanh No_2026-08-31.xlsx'); await B.evaluate(()=>slTaiTuDrive()); await nap(B, 'No qua han  31-08-2026.xlsx');
 await A.evaluate(()=>slTaiTuDrive());
 const a1 = await bang(A), b1 = await bang(B);
 ok('2 máy nạp 2 bảng khác nhau → cả 2 máy thấy đủ 2 bảng', /nk/.test(a1) && /nqh/.test(a1) && a1===b1, a1+' / '+b1);
 ok('đẩy = thêm file thay đổi td_sl_… (không chỉ ghi đè sổ), sổ gốc meta.json có tem (dbn.tem)', td().length>=2 && meta() && meta().dbn && Object.keys(meta().dbn.tem).length>=2, td().length+' '+String(JSON.stringify(meta() && meta().dbn)).slice(0,120));
 /* ghi chen: A kéo xong thì B ghi, rồi A ghi — không mất phần B */
 const kNk = (await bang(A)).split('+').find(k=>/nk/.test(k)), kNqh = (await bang(A)).split('+').find(k=>/nqh/.test(k));
 await A.evaluate(async(k)=>{ window.__cho = new Promise(r=>window.__tha=r); const g = DBN.day; DBN.day = function(){ const a=arguments; return __cho.then(()=>g.apply(DBN, a)); };
   SLM.bang[k].ghiChu = 'A sửa'; window.__xong = slDayMeta(); window.__g = g; }, kNk);
 await new Promise(z=>setTimeout(z, 800));
 await B.evaluate(async(k)=>{ SLM.bang[k].ghiChu = 'B sửa'; await slDayMeta(); }, kNqh);
 await A.evaluate(async()=>{ __tha(); await __xong; DBN.day = __g; });
 const C = await mo(); await C.evaluate(()=>slTaiTuDrive());
 const c1 = await C.evaluate(([x,y])=>[(SLM.bang[x]||{}).ghiChu, (SLM.bang[y]||{}).ghiChu].join('|'), [kNk, kNqh]);
 ok('ghi chen (A kéo xong, B ghi, A ghi) → máy mới thứ 3 thấy cả sửa của A và của B', c1==='A sửa|B sửa', c1);
 /* lệch giờ: máy D chậm 10 phút, ghi SAU A cùng 1 bảng → D thắng (theo giờ Drive), máy cũ theo giờ máy sẽ chọn A */
 const Dm = await moMay(b, drive, loi, -10*60000)(); await Dm.evaluate(()=>slTaiTuDrive());
 await A.evaluate(async(k)=>{ await slTaiTuDrive(); SLM.bang[k].ghiChu = 'A lần 2'; SLM.bang[k].luc = new Date().toISOString(); await slDayMeta(); }, kNk);
 await new Promise(z=>setTimeout(z, 300));
 await Dm.evaluate(async(k)=>{ SLM.bang[k].ghiChu = 'D giờ chậm'; SLM.bang[k].luc = new Date().toISOString(); await slDayMeta(); }, kNk);
 const vs = []; for(const p of [A, B, C, Dm]) vs.push(await p.evaluate(async(k)=>{ await slTaiTuDrive(); return (SLM.bang[k]||{}).ghiChu; }, kNk));
 ok('máy lệch giờ (chậm 10 phút) ghi sau → bản của nó thắng trên cả 4 máy (thứ tự theo giờ Drive xác nhận)', vs.every(v=>v==='D giờ chậm'), vs.join(' | '));
 /* máy mới trống */
 const E = await mo(); const e1 = await E.evaluate(async(k)=>{ await slTaiTuDrive(); return Object.keys(SLM.bang).length+'|'+(SLM.bang[k]||{}).ghiChu; }, kNk);
 ok('máy mới trống mở lên → đủ 2 bảng, bản mới nhất', e1==='2|D giờ chậm', e1);
 /* xóa bảng lan sang máy khác */
 await B.evaluate(async(k)=>{ await slTaiTuDrive(); const e = SLM.bang[k]; SLM.xoa[k] = new Date().toISOString(); delete SLM.bang[k]; await slDayMeta(); }, kNqh);
 const xa = await A.evaluate(async(k)=>{ await slTaiTuDrive(); return !SLM.bang[k] && !!SLM.xoa[k]; }, kNqh);
 ok('B xóa 1 bảng → A kéo về cũng mất bảng đó (có dấu xóa)', xa, String(xa));
 /* tải nhật ký lỗi → không ghi gì, lượt sau ghi */
 const lo = await A.evaluate(async(k)=>{ const g = window.goiDrive; let n0 = 0; window.goiDrive = function(u){ if(/name%20contains|name\+contains|contains/.test(decodeURIComponent(u)) && !n0++) return Promise.reject(new Error('mạng chập chờn (giả)')); return g.apply(this, arguments); };
   SLM.bang[k].ghiChu = 'A sau lỗi'; await slDayMeta(); const co = !!SLM.choDayMeta; window.goiDrive = g; await slDayMeta(); return {co, sau:!!SLM.choDayMeta}; }, kNk);
 const e2 = await E.evaluate(async(k)=>{ await slTaiTuDrive(); return (SLM.bang[k]||{}).ghiChu; }, kNk);
 ok('liệt kê nhật ký lỗi → không đẩy, giữ dấu chờ; lượt sau đẩy, máy khác nhận', lo.co && !lo.sau && e2==='A sau lỗi', JSON.stringify(lo)+' '+e2);
 /* cắm rút */
 const n0 = td().length; const tat = await A.evaluate(async(k)=>{ localStorage.setItem('tuhoso_dbn', 'tat'); SLM.bang[k].ghiChu = 'đường cũ'; await slDayMeta(); localStorage.removeItem('tuhoso_dbn'); return 1; }, kNk);
 ok('tắt (tuhoso_dbn = tat) → về đường cũ: không tạo file thay đổi, vẫn ghi sổ gốc', td().length===n0 && meta() && (meta().bang[kNk]||{}).ghiChu==='đường cũ', td().length+'/'+n0);
 ok('dọn rác Số liệu giữ file nhật ký td_*', await A.evaluate(()=>DBN.laTen('td_sl_2026-12-06T01-00-00-000Z_may_ab12cd.json') && !DBN.laTen('meta.json')));
 o.forEach(x=>console.log(x)); if(loi.length) console.log('LỖI TRANG:', loi.slice(0,3).join(' | '));
 const sai = o.filter(x=>x.startsWith('✗')).length + (loi.length ? 1 : 0); console.log(sai ? '✗ '+sai+' sai' : '✓ t439 đạt hết');
 await b.close(); process.exit(sai ? 1 : 0); })();
