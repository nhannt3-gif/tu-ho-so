// t454 (3.653 — anh 12/12 duyệt "đổi cách lưu bảng" để hết giật lúc mở app): BẢNG GỌN trong máy (js/22-so-lieu slBangGon) trên bộ GIẢ gianho31.
//   ① nạp file → bảng lưu dạng gọn (cột mã Uint16/Int32Array, cột số Float64Array) · đọc ra từng dòng Y HỆT dạng cũ
//   ② bảng cũ (mảng thường) vẫn đọc được, tự chuyển dạng gọn khi máy rảnh, số liệu không đổi
//   ③ đẩy Drive (JSON) → mảng thường, không có khóa 'gon' · ④ bộ kỳ dựng từ bảng gọn = từ bảng cũ (số món, dư nợ, lãi tồn, tổ, khách)
const { chromium } = require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
const fs=require('fs'), path=require('path'), G=path.resolve(__dirname,'..');
const o=[]; const ok=(t,d,c)=>o.push((d?'✓ ':'✗ ')+t+(c!==undefined&&!d?' — '+c:''));
(async()=>{ const b=await chromium.launch(); const loi=[]; const p = await (await b.newContext({viewport:{width:1366, height:800}})).newPage(); p.on('pageerror', e=>loi.push(e.message));
 await p.route(/accounts\.google|apis\.google/, r=>r.abort()); await require('./tv.js')(p); await p.goto('file://'+G+'/index.html'); await p.waitForTimeout(1500);
 const dir = path.join(__dirname,'gianho31'); const files = fs.readdirSync(dir).map(n=>({n, b:fs.readFileSync(path.join(dir,n)).toString('base64')}));
 const r = await p.evaluate(async(files)=>{ await xongTV; try{dongHop()}catch(e){} window.SL_KHONG_TU_KIEM = 1;
   for(const f of files){ const s=atob(f.b), u=new Uint8Array(s.length); for(let i=0;i<s.length;i++) u[i]=s.charCodeAt(i); const kq = await slDocFile(new File([u], f.n)); if(!kq.loi && kq.ky) try{ await slGhi(kq); }catch(e){} }
   const e31 = KHO.dsBang('hstd').filter(e=>String(e.ky).length===7).sort((a, c)=>a.ky<c.ky ? 1 : -1)[0], ky = String(e31.ky), id = slIDB('hstd', ky);
   const g = await docFile(id), ks = Object.keys(g.cot), loaiCot = {typed:0, dict:0, mang:0};
   ks.forEach(f=>{ const c = g.cot[f]; if(ArrayBuffer.isView(c)) loaiCot.typed++; else if(c && c.i && ArrayBuffer.isView(c.i)) loaiCot.dict++; else loaiCot.mang++; });
   /* dạng cũ = đổi ngược về mảng thường */
   const cu = JSON.parse(JSON.stringify(g, slJsonThay)); const rowsMoi = slMoBang({n:g.n, cot:g.cot}), rowsCu = slMoBang({n:cu.n, cot:cu.cot});
   const giong = JSON.stringify(rowsMoi)===JSON.stringify(rowsCu), lapGiong = JSON.stringify(slMoLap(g))===JSON.stringify(slMoLap(cu));
   const dan = await slMoBangDan({n:g.n, cot:g.cot}), giongDan = JSON.stringify(dan)===JSON.stringify(rowsCu);
   /* ③ JSON lên Drive */
   const js = JSON.stringify(g, slJsonThay), jsOk = !/"gon"/.test(js) && JSON.parse(js).cot[ks.find(f=>ArrayBuffer.isView(g.cot[f]))].length===g.n;
   /* ④ bộ kỳ: từ bảng gọn */
   const tom = K=>{ const goc = kcGoc(K.B) || []; return JSON.stringify({mon:goc.filter(x=>x.ku).length, dn:goc.reduce((a, x)=>a+(x.dn||0), 0), lt:goc.reduce((a, x)=>a+laiTon(x), 0), to:KHO.dsToKy(K).length, kh:Object.keys(K.B.theoKH||{}).length}); };
   TO_KS = {}; SL_BO = {}; const tMoi = tom(await KHO.nap(ky));
   /* ② ghi lại dạng cũ, đọc, chờ tự chuyển */
   await luuFile(id, cu); TO_KS = {}; SL_BO = {}; const tCu = tom(await KHO.nap(ky)); const docCu = await docFile(id), laCu = !docCu.gon;
   for(let i=0;i<40;i++){ const x = await docFile(id); if(x && x.gon) break; await new Promise(z=>setTimeout(z, 300)); }
   const sau = await docFile(id), daChuyen = !!(sau && sau.gon), giongSau = JSON.stringify(slMoBang({n:sau.n, cot:sau.cot}))===JSON.stringify(rowsCu);
   return {loaiCot, n:g.n, gon:!!g.gon, giong, lapGiong, giongDan, jsOk, tMoi, tCu, laCu, daChuyen, giongSau}; }, files);
 ok('① nạp file → bảng lưu dạng gọn (đa số cột là mảng số liền khối); đọc ra từng dòng (cả dòng lặp, cả giải nén từng phần) y hệt dạng cũ', r.gon && r.loaiCot.typed+r.loaiCot.dict>r.loaiCot.mang && r.giong && r.lapGiong && r.giongDan, JSON.stringify(r));
 ok('② bảng cũ (mảng thường) vẫn đọc được, máy rảnh tự chuyển dạng gọn, số liệu không đổi', r.laCu && r.daChuyen && r.giongSau, JSON.stringify(r));
 ok('③ đẩy Drive (JSON): mảng thường, không có khóa "gon"', r.jsOk, JSON.stringify(r));
 ok('④ bộ kỳ dựng từ bảng gọn = từ bảng cũ (số món, dư nợ, lãi tồn, số tổ, số khách)', r.tMoi===r.tCu, r.tMoi+' / '+r.tCu);
 o.forEach(x=>console.log(x)); if(loi.length) console.log('LỖI TRANG:', loi.slice(0,3).join(' | '));
 const sai = o.filter(x=>x.startsWith('✗')).length + (loi.length ? 1 : 0); console.log(sai ? '✗ '+sai+' sai' : '✓ t454 đạt hết');
 await b.close(); process.exit(sai ? 1 : 0); })();
