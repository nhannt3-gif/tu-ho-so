// t442 (3.627 — DBN cho cài đặt theo khối _Hệ thống/caidat/<khối>.json, js/36 chDbn; DONG_BO_CHUAN_0512 mục 5–6): 4 máy giả + Drive giả, khóa GIẢ (tagGiaA…).
//   ghi chen cùng file khối cài đặt (B đã đóng app → máy mới C vẫn đủ) · máy chậm 10 phút sửa sau thắng · "Lấy từ Drive" vẫn chạy · cắm rút.
const { chromium } = require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
const path=require('path');
const o=[]; const ok=(t,d,c)=>o.push((d?'✓ ':'✗ ')+t+(c!==undefined&&!d?' — '+c:''));
const moMay = (b, drive, loi, lech)=>async()=>{ const ctx = await b.newContext(); await ctx.route(/googleapis\.com\/(upload\/)?drive/, drive.xuLy);
   const p = await ctx.newPage(); p.on('pageerror',e=>loi.push(e.message)); await p.route(/accounts\.google|apis\.google/, r=>r.abort()); await require('./tv.js')(p);
   if(lech) await p.addInitScript(ms=>{ const D0 = Date, n0 = D0.now; const L = function(...a){ return a.length ? new D0(...a) : new D0(n0()+ms); }; L.now = ()=>n0()+ms; L.UTC = D0.UTC; L.parse = D0.parse; L.prototype = D0.prototype; window.Date = L; }, lech);
   await p.goto('file://'+path.resolve(__dirname,'..','index.html')); await p.waitForTimeout(1500);
   await p.evaluate(async()=>{ await xongTV; try{dongHop()}catch(e){} window.coTheNoiDrive=()=>true; DR.sanSang=true; DR.online=true; DR.token='x'; DR.hetHan=Date.now()+36e5; D.cauHinh.thumuc='Tủ hồ sơ'; window.SL_KHONG_TU_KIEM=1; window.canToken=()=>Promise.resolve(true); }); return p; };
const db = p=>p.evaluate(()=>dongBoCauHinh('tu'));
const xem = (p, k)=>p.evaluate(k=>String(D.cauHinh[k]), k);
(async()=>{ const b=await chromium.launch(); const loi=[];
 const drive=require('./fakedrive.js')(), mo=moMay(b, drive, loi);
 const td = ()=>Object.values(drive.F).filter(f=>!f.trashed && /^td_ch_/.test(f.name));
 const A = await mo(), B = await mo();
 await A.evaluate(()=>{ D.cauHinh.tagGiaA = 'A0'; luu(); }); await db(A); await db(B); await db(A);
 ok('bật lần đầu: B nhận khóa của A', (await xem(B, 'tagGiaA'))==='A0', await xem(B, 'tagGiaA'));
 /* ghi chen: A đọc khối xong thì chậm ghi; B ghi khóa khác cùng khối; A ghi đè file khối */
 await A.evaluate(()=>{ window.__cho = new Promise(r=>window.__tha=r); window.__toi=0; window.__g = window.ghiJSONLenDrive; window.ghiJSONLenDrive = function(){ const a=arguments, t=this; if(/^vanban\.json$/.test(a[0])){ __toi=1; return __cho.then(()=>__g.apply(t,a)); } return __g.apply(t,a); };
   D.cauHinh.tagGiaA = 'A1'; luu(); window.__xong = dongBoCauHinh('tu'); });
 await A.waitForFunction(()=>__toi===1);
 await B.evaluate(async()=>{ D.cauHinh.tagGiaB = 'B1'; luu(); await dongBoCauHinh('tu'); }); await B.close();
 await A.evaluate(async()=>{ __tha(); await __xong; window.ghiJSONLenDrive = __g; });
 const C = await mo(); await db(C); const c1 = (await xem(C, 'tagGiaA'))+'|'+(await xem(C, 'tagGiaB'));
 ok('ghi chen + B đã đóng app → máy mới C vẫn đủ 2 khóa', c1==='A1|B1', c1);
 ok('có file thay đổi td_ch_… trên Drive', td().length>=2, String(td().length));
 /* lệch giờ */
 const Dm = await moMay(b, drive, loi, -10*60000)(); await db(Dm); await db(A);
 await A.evaluate(async()=>{ D.cauHinh.tagGiaA = 'A2'; luu(); await dongBoCauHinh('tu'); });
 await new Promise(z=>setTimeout(z, 300));
 await Dm.evaluate(async()=>{ D.cauHinh.tagGiaA = 'D giờ chậm'; luu(); await dongBoCauHinh('tu'); });
 const vs = []; for(const p of [A, C, Dm]){ await db(p); vs.push(await xem(p, 'tagGiaA')); }
 ok('máy chậm 10 phút sửa sau → bản của nó thắng trên cả 3 máy', vs.every(v=>v==='D giờ chậm'), vs.join(' | '));
 /* 2 máy sửa KHÁC Ô của cùng 1 dòng (cài đặt gộp sâu 3 tầng như chGop) → giữ cả hai */
 await A.evaluate(async()=>{ D.cauHinh.ktHoiKB = {'X9|11':{ct:'Giả CT'}}; luu(); await dongBoCauHinh('tu'); }); await db(C); await db(Dm);
 await C.evaluate(async()=>{ ktHoiKBSua('X9|11', 'hd', '01/HĐ giả'); await dongBoCauHinh('tu'); });
 await Dm.evaluate(async()=>{ ktHoiKBSua('X9|11', 'nk', '2025 – 2030'); await dongBoCauHinh('tu'); });
 const o3 = []; for(const p of [A, C, Dm]){ await db(p); o3.push(await p.evaluate(()=>JSON.stringify(D.cauHinh.ktHoiKB['X9|11']))); }
 ok('2 máy sửa khác ô cùng dòng khai báo → cả 3 máy có đủ 2 ô', o3.every(x=>/01\/HĐ giả/.test(x) && /2025/.test(x) && /Giả CT/.test(x)), o3.join(' | '));
 /* Lấy từ Drive vẫn chạy */
 const lay = await C.evaluate(async()=>{ D.cauHinh.tagGiaB = 'C tạm'; const r = await dongBoCauHinh('lay'); return String(D.cauHinh.tagGiaB)+'|'+(r && r.loi || ''); });
 ok('"Lấy từ Drive" vẫn lấy bản Drive (không lỗi)', /^B1\|$/.test(lay), lay);
 /* cắm rút: tắt trên mọi máy */
 for(const p of [A, C]) await p.evaluate(()=>localStorage.setItem('tuhoso_dbn', 'tat'));
 const n0 = td().length; await A.evaluate(async()=>{ D.cauHinh.tagGiaB = 'đường cũ'; luu(); await dongBoCauHinh('tu'); });
 await db(C); const c2 = await xem(C, 'tagGiaB');
 ok('tắt (tuhoso_dbn = tat) trên mọi máy → không tạo file thay đổi, đồng bộ qua file khối như cũ', td().length===n0 && c2==='đường cũ', td().length+'/'+n0+' '+c2);
 o.forEach(x=>console.log(x)); if(loi.length) console.log('LỖI TRANG:', loi.slice(0,3).join(' | '));
 const sai = o.filter(x=>x.startsWith('✗')).length + (loi.length ? 1 : 0); console.log(sai ? '✗ '+sai+' sai' : '✓ t442 đạt hết');
 await b.close(); process.exit(sai ? 1 : 0); })();
