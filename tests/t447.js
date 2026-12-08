// t447 (3.635 T3 — KY_THUAT_MOI_0512, anh 08/12 "code tiếp"): DDOI (js/36d) — sổ thay đổi Drive làm cửa chặn lượt quét mỗi phút. 2 máy giả + Drive giả (có sổ thay đổi), dữ liệu GIẢ.
//   lần đầu → quét đủ (lấy mã) · không ai sửa → bỏ qua · máy kia sửa → quét, nhận đúng · quá 10 phút → quét đủ · lỗi sổ → quét đủ + bỏ mã · tắt → như cũ.
const { chromium } = require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
const path=require('path'), G=path.resolve(__dirname,'..');
const o=[]; const ok=(t,d,c)=>o.push((d?'✓ ':'✗ ')+t+(c!==undefined&&!d?' — '+c:''));
(async()=>{ const b=await chromium.launch(); const loi=[]; const drive=require('./fakedrive.js')();
 const mo = async()=>{ const ctx = await b.newContext(); await ctx.route(/googleapis\.com\/(upload\/)?drive/, drive.xuLy); const p = await ctx.newPage(); p.on('pageerror', e=>loi.push(e.message));
   await p.route(/accounts\.google|apis\.google/, r=>r.abort()); await require('./tv.js')(p); await p.goto('file://'+G+'/index.html'); await p.waitForTimeout(1500);
   await p.evaluate(async()=>{ await xongTV; try{dongHop()}catch(e){} window.coTheNoiDrive=()=>true; DR.sanSang=true; DR.online=true; DR.token='x'; DR.hetHan=Date.now()+36e5; D.cauHinh.thumuc='Tủ hồ sơ'; window.SL_KHONG_TU_KIEM=1; window.canToken=()=>Promise.resolve(true); }); return p; };
 const A = await mo(), B = await mo();
 await A.evaluate(async()=>{ await kdDay(); await kdKeoVe(); }); await B.evaluate(async()=>{ await kdDay(); await kdKeoVe(); });
 const r1 = await A.evaluate(async()=>{ const a = await DDOI.coDoi(), tok = DDOI.docTok(), b2 = await DDOI.coDoi(), c = await DDOI.coDoi(); return {a, tok:!!tok, b2, c, boQua:DDOI.boQua}; });
 ok('lần đầu → quét đủ (lấy mã sổ thay đổi); không ai sửa → bỏ qua lượt quét', r1.a===true && r1.tok && r1.b2===false && r1.c===false && r1.boQua===2, JSON.stringify(r1));
 await B.evaluate(async()=>{ D.ghiChu.push({id:'gB', nhom:'ghiChu', tieuDe:'B viết', suaLuc:new Date().toISOString()}); luuNgay(); await kdDay(); });
 const r2 = await A.evaluate(async()=>{ const co = await DDOI.coDoi(); if(co) await taiChiMucTuDrive(true); const du1 = await DDOI.coDoi(); if(du1) await taiChiMucTuDrive(true); const sau = await DDOI.coDoi(); return {co, du1, sau, nhan:(D.ghiChu||[]).some(x=>x.id==='gB')}; });   /* du1: thay đổi do chính máy A vừa ghi (sổ gồm cả máy mình) → tối đa 1 lượt dư */
 ok('máy B sửa → máy A thấy có đổi, quét và nhận ghi chú của B; sau tối đa 1 lượt dư (máy A tự ghi) lại bỏ qua', r2.co && r2.nhan && r2.sau===false, JSON.stringify(r2));
 const r3 = await A.evaluate(async()=>{ DDOI.du = Date.now()-11*60000; const het = await DDOI.coDoi();
   const g = window.goiDrive; window.goiDrive = function(u){ if(/\/changes\?/.test(u)) return Promise.reject(new Error('sổ lỗi')); return g.apply(this, arguments); };
   const loiSo = await DDOI.coDoi(), tok = DDOI.docTok(); window.goiDrive = g;
   localStorage.setItem('tuhoso_ddoi', 'tat'); const tat = await DDOI.coDoi(); localStorage.removeItem('tuhoso_ddoi');
   DR.online = false; const mat = await DDOI.coDoi(); DR.online = true; return {het, loiSo, tok, tat, mat}; });
 ok('quá 10 phút → quét đủ; sổ lỗi → quét đủ + bỏ mã; tắt (tuhoso_ddoi) / mất mạng → như cũ (quét)', r3.het && r3.loiSo && !r3.tok && r3.tat && r3.mat, JSON.stringify(r3));
 o.forEach(x=>console.log(x)); if(loi.length) console.log('LỖI TRANG:', loi.slice(0,3).join(' | '));
 const sai = o.filter(x=>x.startsWith('✗')).length + (loi.length ? 1 : 0); console.log(sai ? '✗ '+sai+' sai' : '✓ t447 đạt hết');
 await b.close(); process.exit(sai ? 1 : 0); })();
