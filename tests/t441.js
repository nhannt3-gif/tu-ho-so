// t441 (3.627 — đồng bộ nhật ký thay đổi DBN cho khối danh sách, js/36 kdDbn; DONG_BO_CHUAN_0512 Đ3 + mục 5–6): 4 máy giả + Drive giả, dữ liệu GIẢ.
//   KB2 theo cách anh thấy: A kéo xong → B ghi chen → A ghi đè file khối; B đóng app → máy mới C vẫn thấy đủ g0,g1,g2 (qua nhật ký) ·
//   máy chậm 10 phút sửa sau thắng · đưa vào thùng rác lan sang máy khác · chặn xóa hàng loạt · cắm rút.
const { chromium } = require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
const path=require('path');
const o=[]; const ok=(t,d,c)=>o.push((d?'✓ ':'✗ ')+t+(c!==undefined&&!d?' — '+c:''));
const moMay = (b, drive, loi, lech)=>async()=>{ const ctx = await b.newContext(); await ctx.route(/googleapis\.com\/(upload\/)?drive/, drive.xuLy);
   const p = await ctx.newPage(); p.on('pageerror',e=>loi.push(e.message)); await p.route(/accounts\.google|apis\.google/, r=>r.abort()); await require('./tv.js')(p);
   if(lech) await p.addInitScript(ms=>{ const D0 = Date, n0 = D0.now; const L = function(...a){ return a.length ? new D0(...a) : new D0(n0()+ms); }; L.now = ()=>n0()+ms; L.UTC = D0.UTC; L.parse = D0.parse; L.prototype = D0.prototype; window.Date = L; }, lech);
   await p.goto('file://'+path.resolve(__dirname,'..','index.html')); await p.waitForTimeout(1500);
   await p.evaluate(async()=>{ await xongTV; try{dongHop()}catch(e){} window.coTheNoiDrive=()=>true; DR.sanSang=true; DR.online=true; DR.token='x'; DR.hetHan=Date.now()+36e5; D.cauHinh.thumuc='Tủ hồ sơ'; window.SL_KHONG_TU_KIEM=1; }); return p; };
const dong = p=>p.evaluate(async()=>{ await kdDay(); await kdKeoVe(); await kdDbn(); });
const gc = p=>p.evaluate(()=>(D.ghiChu||[]).filter(x=>/^g/.test(x.id)).map(x=>x.id+':'+x.tieuDe).sort().join(','));
(async()=>{ const b=await chromium.launch(); const loi=[];
 const drive=require('./fakedrive.js')(), mo=moMay(b, drive, loi);
 const td = ()=>Object.values(drive.F).filter(f=>!f.trashed && /^td_kd_/.test(f.name));
 const A = await mo(), B = await mo();
 await A.evaluate(async()=>{ D.ghiChu.push({id:'g0', nhom:'ghiChu', tieuDe:'gia', suaLuc:new Date().toISOString()}); luuNgay(); });
 await dong(A); await dong(B); await dong(A);
 ok('bật lần đầu: 2 máy cùng thấy g0', (await gc(B))==='g0:gia', await gc(B));
 /* KB2: A tải khối xong rồi chậm ghi; B ghi chen; A ghi đè file khối */
 await A.evaluate(()=>{ window.__cho = new Promise(r=>window.__tha=r); window.__toi=0; window.__g = window.ghiJSONLenDrive; window.ghiJSONLenDrive = function(){ const a=arguments, t=this; __toi=1; return __cho.then(()=>__g.apply(t,a)); };
   D.ghiChu.push({id:'g1', nhom:'ghiChu', tieuDe:'A', suaLuc:new Date().toISOString()}); luuNgay(); window.__xong = kdDay(); });
 await A.waitForFunction(()=>__toi===1);
 await B.evaluate(async()=>{ D.ghiChu.push({id:'g2', nhom:'ghiChu', tieuDe:'B', suaLuc:new Date().toISOString()}); luuNgay(); await kdDay(); });
 await B.close();
 await A.evaluate(async()=>{ __tha(); await __xong; window.ghiJSONLenDrive = __g; });
 const C = await mo(); await dong(C); const c1 = await gc(C);
 ok('KB2: ghi chen + B đã đóng app → máy mới C vẫn đủ g0,g1,g2 (nhật ký thay đổi)', c1==='g0:gia,g1:A,g2:B', c1);
 ok('có file thay đổi td_kd_… trên Drive', td().length>=2, String(td().length));
 /* lệch giờ: D chậm 10 phút sửa g1 sau A → D thắng */
 const Dm = await moMay(b, drive, loi, -10*60000)(); await dong(Dm); await dong(A);
 await A.evaluate(async()=>{ const g = D.ghiChu.find(x=>x.id==='g1'); g.tieuDe = 'A lần 2'; g.suaLuc = new Date().toISOString(); luuNgay(); await kdDay(); await kdDbn(); });
 await new Promise(z=>setTimeout(z, 300));
 await Dm.evaluate(async()=>{ await kdDbn(); const g = D.ghiChu.find(x=>x.id==='g1'); g.tieuDe = 'D giờ chậm'; g.suaLuc = new Date().toISOString(); luuNgay(); await kdDay(); await kdDbn(); });
 const vs = []; for(const p of [A, C, Dm]){ await dong(p); vs.push((await gc(p)).split(',').find(x=>/^g1/.test(x))); }
 ok('máy chậm 10 phút sửa sau → bản của nó thắng trên cả 3 máy', vs.every(v=>v==='g1:D giờ chậm'), vs.join(' | '));
 /* thùng rác lan */
 await C.evaluate(async()=>{ await kdDbn(); const i = D.ghiChu.findIndex(x=>x.id==='g2'); const m = D.ghiChu.splice(i, 1)[0]; m.xoaLuc = new Date().toISOString(); m.khoCu = 'ghiChu'; D.rac.push(m); luuNgay(); await kdDay(); await kdDbn(); });
 await dong(A); const ra = await A.evaluate(()=>[(D.ghiChu||[]).some(x=>x.id==='g2'), (D.rac||[]).some(x=>x.id==='g2')].join('|'));
 ok('C đưa g2 vào thùng rác → A cũng chuyển g2 vào thùng rác', ra==='false|true', ra);
 /* chặn xóa hàng loạt: máy mất dữ liệu trong máy mà sổ trạng thái còn */
 const ch = await A.evaluate(async()=>{ for(let i=0;i<30;i++) D.ghiChu.push({id:'h'+i, nhom:'ghiChu', tieuDe:'h', suaLuc:new Date().toISOString()}); luuNgay(); await kdDay(); await kdDbn();
   const n0 = Object.keys((DBN.TT.kd && DBN.TT.kd.goc) || {}).length; const giu = D.ghiChu.slice(); D.ghiChu.length = 0; let loi = ''; try{ await DBN.dong('kd', await kdThuMuc()); }catch(e){ loi = String(e.message||e); }
   D.ghiChu.push(...giu); return {n0, loi}; });
 ok('máy mất dữ liệu (định xóa > nửa sổ) → chặn, không đẩy xóa hàng loạt', /Chặn xóa hàng loạt/.test(ch.loi), JSON.stringify(ch));
 /* cắm rút: tắt trên MỌI máy → về đường file khối như cũ */
 await C.evaluate(()=>localStorage.setItem('tuhoso_dbn', 'tat'));
 const n0 = td().length; await A.evaluate(async()=>{ localStorage.setItem('tuhoso_dbn', 'tat'); const g = D.ghiChu.find(x=>x.id==='g0'); g.tieuDe = 'đường cũ'; g.suaLuc = new Date().toISOString(); luuNgay(); await kdDay(); await kdDbn(); });
 await dong(C); const c2 = (await gc(C)).split(',').find(x=>/^g0/.test(x));
 ok('tắt (tuhoso_dbn = tat) trên mọi máy → không tạo file thay đổi, đồng bộ qua file khối như cũ', td().length===n0 && c2==='g0:đường cũ', td().length+'/'+n0+' '+c2);
 o.forEach(x=>console.log(x)); if(loi.length) console.log('LỖI TRANG:', loi.slice(0,3).join(' | '));
 const sai = o.filter(x=>x.startsWith('✗')).length + (loi.length ? 1 : 0); console.log(sai ? '✗ '+sai+' sai' : '✓ t441 đạt hết');
 await b.close(); process.exit(sai ? 1 : 0); })();
