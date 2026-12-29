// t440 (3.626 — đồng bộ nhật ký thay đổi DBN cho sổ Ma trận PDF so_ma_tran_pdf.json, js/99ia KPDF.dongBo; DONG_BO_CHUAN_0512 mục 5–6):
//   4 máy giả + Drive giả (giờ tạo do "Drive" cấp), mục giả (không PDF thật): ghi chen · máy chậm 10 phút ghi sau thắng · máy mới · dấu xóa · cắm rút.
const { chromium } = require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
const path=require('path');
const o=[]; const ok=(t,d,c)=>o.push((d?'✓ ':'✗ ')+t+(c!==undefined&&!d?' — '+c:''));
const moMay = (b, drive, loi, lech)=>async()=>{ const ctx = await b.newContext(); await ctx.route(/googleapis\.com\/(upload\/)?drive/, drive.xuLy);
   const p = await ctx.newPage(); p.on('pageerror',e=>loi.push(e.message)); await p.route(/accounts\.google|apis\.google/, r=>r.abort()); await require('./tv.js')(p);
   if(lech) await p.addInitScript(ms=>{ const D0 = Date, n0 = D0.now; const L = function(...a){ return a.length ? new D0(...a) : new D0(n0()+ms); }; L.now = ()=>n0()+ms; L.UTC = D0.UTC; L.parse = D0.parse; L.prototype = D0.prototype; window.Date = L; }, lech);
   await p.goto('file://'+path.resolve(__dirname,'..','index.html')); await p.waitForTimeout(1500);
   await p.evaluate(async()=>{ await xongTV; try{dongHop()}catch(e){} window.coTheNoiDrive=()=>true; DR.sanSang=true; DR.online=true; DR.token='x'; DR.hetHan=Date.now()+36e5; D.cauHinh.thumuc='Tủ hồ sơ'; await KPDF.nap(); }); return p; };
const them = (p, k, ghi)=>p.evaluate(async([k, ghi])=>{ await KPDF.nap(); const [loai, ky] = k.split('|'); KPDF.S.muc[k] = {loai, ky, ngay:ky, tenFile:'gia.pdf', hash:ghi, ghiChu:ghi, luc:new Date().toISOString(), b:{n:1, cot:{}}, id:'pdf_'+ghi}; delete KPDF.S.xoa[k]; await KPDF.dongBo(); }, [k, ghi]);
const xem = (p, k)=>p.evaluate(async(k)=>{ await KPDF.dongBo(); const e = KPDF.S.muc[k]; return e ? e.ghiChu : '(không có)'; }, k);
(async()=>{ const b=await chromium.launch(); const loi=[];
 const drive=require('./fakedrive.js')(), mo=moMay(b, drive, loi);
 const td = ()=>Object.values(drive.F).filter(f=>!f.trashed && /^td_kp_/.test(f.name));
 const so = ()=>{ const f = Object.values(drive.F).filter(f=>!f.trashed && f.name==='so_ma_tran_pdf.json'); return f.length===1 ? JSON.parse(f[0].body.toString()) : null; };
 const A = await mo(), B = await mo();
 await them(A, 'kqgd_gia|2026-11-03', 'A1'); await them(B, 'kqgd_gia|2026-11-04', 'B1');
 const a1 = [await xem(A, 'kqgd_gia|2026-11-04'), await xem(B, 'kqgd_gia|2026-11-03')].join('|');
 ok('2 máy lưu 2 file khác nhau → mỗi máy thấy file của máy kia', a1==='B1|A1', a1);
 ok('đẩy = thêm file td_kp_…, sổ gốc có dbn.tem', td().length>=2 && so() && so().dbn && Object.keys(so().dbn.tem).length>=2, td().length+' '+String(JSON.stringify(so() && so().dbn)).slice(0, 100));
 /* ghi chen */
 await A.evaluate(()=>{ window.__cho = new Promise(r=>window.__tha=r); window.__g = DBN.day; DBN.day = function(){ const a=arguments; return __cho.then(()=>__g.apply(DBN, a)); }; });
 const pa = A.evaluate(async()=>{ const e = KPDF.S.muc['kqgd_gia|2026-11-03']; e.ghiChu = 'A sửa'; e.luc = new Date().toISOString(); await KPDF.dongBo(); });
 await new Promise(z=>setTimeout(z, 800));
 await B.evaluate(async()=>{ const e = KPDF.S.muc['kqgd_gia|2026-11-04']; e.ghiChu = 'B sửa'; e.luc = new Date().toISOString(); await KPDF.dongBo(); });
 await A.evaluate(()=>__tha()); await pa; await A.evaluate(()=>{ DBN.day = __g; });
 const C = await mo(); const c1 = [await xem(C, 'kqgd_gia|2026-11-03'), await xem(C, 'kqgd_gia|2026-11-04')].join('|');
 ok('ghi chen (A kéo xong, B ghi, A ghi) → máy mới thứ 3 thấy cả 2 sửa', c1==='A sửa|B sửa', c1);
 /* lệch giờ */
 const Dm = await moMay(b, drive, loi, -10*60000)(); await xem(Dm, 'x');
 await A.evaluate(async()=>{ await KPDF.dongBo(); const e = KPDF.S.muc['kqgd_gia|2026-11-03']; e.ghiChu = 'A lần 2'; e.luc = new Date().toISOString(); await KPDF.dongBo(); });
 await new Promise(z=>setTimeout(z, 300));
 await Dm.evaluate(async()=>{ const e = KPDF.S.muc['kqgd_gia|2026-11-03']; e.ghiChu = 'D giờ chậm'; e.luc = new Date().toISOString(); await KPDF.dongBo(); });
 const vs = []; for(const p of [A, B, C, Dm]) vs.push(await xem(p, 'kqgd_gia|2026-11-03'));
 ok('máy chậm 10 phút ghi sau → bản của nó thắng trên cả 4 máy', vs.every(v=>v==='D giờ chậm'), vs.join(' | '));
 /* xóa */
 await B.evaluate(async()=>{ await KPDF.dongBo(); const k = 'kqgd_gia|2026-11-04'; KPDF.S.xoa[k] = new Date().toISOString(); delete KPDF.S.muc[k]; await KPDF.dongBo(); });
 const x1 = await xem(A, 'kqgd_gia|2026-11-04');
 ok('B xóa 1 mục → A mất mục đó', x1==='(không có)', x1);
 const E = await mo(); const e1 = await E.evaluate(async()=>{ await KPDF.dongBo(); return Object.keys(KPDF.S.muc).sort().join(',')+'|'+(KPDF.S.muc['kqgd_gia|2026-11-03']||{}).ghiChu; });
 ok('máy mới trống → đúng 1 mục còn lại, bản mới nhất', e1==='kqgd_gia|2026-11-03|D giờ chậm', e1);
 /* cắm rút */
 const n0 = td().length; await A.evaluate(async()=>{ localStorage.setItem('tuhoso_dbn', 'tat'); const e = KPDF.S.muc['kqgd_gia|2026-11-03']; e.ghiChu = 'đường cũ'; e.luc = new Date().toISOString(); await KPDF.dongBo(); localStorage.removeItem('tuhoso_dbn'); });
 ok('tắt (tuhoso_dbn = tat) → không tạo file thay đổi, vẫn ghi sổ gốc', td().length===n0 && so() && (so().muc['kqgd_gia|2026-11-03']||{}).ghiChu==='đường cũ', td().length+'/'+n0);
 o.forEach(x=>console.log(x)); if(loi.length) console.log('LỖI TRANG:', loi.slice(0,3).join(' | '));
 const sai = o.filter(x=>x.startsWith('✗')).length + (loi.length ? 1 : 0); console.log(sai ? '✗ '+sai+' sai' : '✓ t440 đạt hết');
 await b.close(); process.exit(sai ? 1 : 0); })();
