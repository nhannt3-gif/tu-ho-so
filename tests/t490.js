// t490 (3.692 — anh 23/12 "Code 3.692") — dữ liệu GIẢ. Nhật ký đồng bộ (DBN) chặn mất hàng loạt THEO TỪNG NGĂN:
//   ① 1 ngăn (vanBan 40 mục) biến mất 30 mục không rác / không dấu xóa, sổ có 2000 mục scan → KHÔNG đẩy (rào tổng cũ lọt), báo đỏ
//   ② 30 mục chuyển vào Thùng rác → đẩy bình thường · ③ 30 mục có dấu xóa hẳn (xh|) → đẩy · ④ mất 5 mục → đẩy · ⑤ ngăn nhỏ (10 mục mất hết) → đẩy
const { chromium } = require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
const path=require('path'), G=path.resolve(__dirname,'..');
const o=[]; const ok=(t,d,c)=>o.push((d?'✓ ':'✗ ')+t+(c!==undefined&&!d?' — '+c:''));
(async()=>{ const b=await chromium.launch(); const loi=[]; const p = await (await b.newContext()).newPage(); p.on('pageerror', e=>loi.push(e.message));
 await p.route(/accounts\.google|apis\.google/, r=>r.abort()); await require('./tv.js')(p); await p.goto('file://'+G+'/index.html'); await p.waitForTimeout(1500);
 const r = await p.evaluate(async()=>{ await xongTV; try{dongHop()}catch(e){}
   let goi = 0, loiDo = ''; const gd0 = window.goiDrive, bl0 = window.baoLoi;
   window.goiDrive = function(u){ goi++; return Promise.resolve({id:'f'+goi, createdTime:new Date().toISOString()}); };
   window.baoLoi = function(s){ loiDo = s; };
   const chay = async (dungChup)=>{
     const S = {}; for(let i=0;i<2000;i++) S['scan|s'+i] = {id:'s'+i}; for(let i=0;i<40;i++) S['vanBan|v'+i] = {id:'v'+i}; for(let i=0;i<10;i++) S['bieuMau|b'+i] = {id:'b'+i};
     const goc = {}; Object.keys(S).forEach(k=>goc[k] = DBN.bam(S[k]));
     const c = dungChup(Object.assign({}, S));
     DBN.dangKy('t490', {chup:()=>c, ap:()=>{}}); DBN.TT.t490 = {v:1, tem:{}, goc:goc, da:{}, moc:''}; DBN.luu = ()=>Promise.resolve(); DBN.daBaoXoa = 0;
     goi = 0; loiDo = ''; let n = null, er = '';
     try { n = await DBN.day('t490', 'tm'); } catch(e){ er = e.message; }
     return {n, er, goi, loiDo};
   };
   const out = {};
   out.mat = await chay(c=>{ for(let i=0;i<30;i++) delete c['vanBan|v'+i]; return c; });
   out.rac = await chay(c=>{ for(let i=0;i<30;i++){ delete c['vanBan|v'+i]; c['rac|v'+i] = {id:'v'+i, khoCu:'vanBan'}; } return c; });
   out.xh  = await chay(c=>{ for(let i=0;i<30;i++){ delete c['vanBan|v'+i]; c['xh|v'+i] = {id:'v'+i, driveId:'', luc:'x'}; } return c; });
   out.it  = await chay(c=>{ for(let i=0;i<5;i++) delete c['vanBan|v'+i]; return c; });
   out.nho = await chay(c=>{ for(let i=0;i<10;i++) delete c['bieuMau|b'+i]; return c; });
   window.goiDrive = gd0; window.baoLoi = bl0;
   return out; });
 ok('① ngăn Văn bản mất 30/40 (sổ 2050 mục) → không đẩy, báo đỏ nêu ngăn', /Chặn mất ngăn/.test(r.mat.er) && r.mat.goi===0 && /vanBan.*30\/40/.test(r.mat.loiDo), JSON.stringify(r.mat));
 ok('② 30 văn bản chuyển vào Thùng rác → đẩy bình thường', r.rac.n>0 && !r.rac.er, JSON.stringify(r.rac));
 ok('③ 30 văn bản có dấu xóa hẳn (gỡ / xóa hẳn) → đẩy bình thường', r.xh.n>0 && !r.xh.er, JSON.stringify(r.xh));
 ok('④ mất 5 văn bản (dưới ngưỡng 20) → đẩy', r.it.n>0 && !r.it.er, JSON.stringify(r.it));
 ok('⑤ ngăn nhỏ mất hết 10 mục (dưới ngưỡng 20) → đẩy', r.nho.n>0 && !r.nho.er, JSON.stringify(r.nho));
 o.forEach(x=>console.log(x)); if(loi.length) console.log('LỖI TRANG:', loi.slice(0,3).join(' | '));
 const sai = o.filter(x=>x.startsWith('✗')).length + (loi.length ? 1 : 0); console.log(sai ? '✗ '+sai+' sai' : '✓ t490 đạt hết');
 await b.close(); process.exit(sai ? 1 : 0); })();
