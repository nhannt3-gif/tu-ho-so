// t485 (3.685 — anh duyệt rà soát Scan cũ ↔ Scan CCCD, "code và gộp theo đề xuất"): 🪪 Quét CCCD ở form lưu ảnh như bản Scan CCCD — dữ liệu GIẢ.
//   ① chưa có mã KH, đọc được số → khóa theo số CCCD, tên thật (không "cccd-"), dấu scc, vào danh sách Scan CCCD, tên Drive "số - Họ tên - CCCD"
//   ② có mã KH → như cũ (mã KH, tên Mẫu 31) + dấu scc · ③ dòng nhắc trong hộp ghi đúng nơi lưu
const { chromium } = require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
const path=require('path'), G=path.resolve(__dirname,'..');
const o=[]; const ok=(t,d,c)=>o.push((d?'✓ ':'✗ ')+t+(c!==undefined&&!d?' — '+c:''));
(async()=>{ const b=await chromium.launch(); const loi=[]; const p = await (await b.newContext({viewport:{width:1366, height:800}})).newPage(); p.on('pageerror', e=>loi.push(e.message));
 await p.route(/accounts\.google|apis\.google/, r=>r.abort()); await require('./tv.js')(p); await p.goto('file://'+G+'/index.html'); await p.waitForTimeout(1500);
 const r = await p.evaluate(async()=>{ await xongTV; try{dongHop()}catch(e){}
   const out = {};
   SL_DB = {luc:'', kh:{'4800000921':{ten:'Giả Hai Mốt', cccd:'072000000921', to:'T01', tenThon:'Ấp Một', tenXa:'Xã Một', mon:1, ky:'2026-11'}}, to:{}};
   KHO.kyDung = ()=>({ky:'2026-11', to:{}, kh:{}}); window.dsTTDs = ()=>Promise.resolve([]);
   D.scan = []; HS.ds = D.scan; D.rac = []; window.henDongBoScan = ()=>{}; window.sxAnhTuCCCD = ()=>Promise.resolve();
   const bl = new Blob(['x'], {type:'image/jpeg'});
   QC = {r:{cccd:'072000000920', ten:'GIẢ HAI MƯƠI', nguon:'QR'}, G:{ma:'', ten:'GIẢ HAI MƯƠI', cccd:'072000000920'}, tu:'anh', cat:[bl, bl], anh:[], luuTu:true}; BTC.qc = 'thay';
   const k1 = await qcLuuTu();
   out.k1 = [k1.khoaCCCD, k1.ten, k1.scc, SCC.laKhoaSo(k1), tenScanDrive(k1), SCC.ds().indexOf(k1)>=0].join('|');
   QC = {r:{cccd:'072000000921', ten:'GIẢ HAI MỐT', nguon:'QR'}, G:{ma:'4800000921', ten:'Giả Hai Mốt', cccd:'072000000921'}, tu:'anh', cat:[bl], anh:[], luuTu:true};
   const k2 = await qcLuuTu();
   out.k2 = [k2.maKH, k2.ten, k2.scc, !!k2.khoaCCCD].join('|');
   /* ③ dòng nhắc */
   document.body.insertAdjacentHTML('beforeend', '<div id="qc-kq"></div>');
   QC = Object.assign(QC, {dich:{loai:'tra'}, G:null, r:{cccd:'072000000920', ten:'GIẢ HAI MƯƠI', nguon:'QR'}}); try{ qcVeKQ(); }catch(e){ out.e = e.message; }
   out.nhac = (document.getElementById('qc-kq') || {}).textContent || '';
   return out; });
 ok('① chưa có mã KH → khóa theo số, tên thật, vào Scan CCCD, tên Drive "số - Họ tên - CCCD"', /^072000000920\|Giả Hai Mươi\|1\|true\|072000000920 - Giả Hai Mươi - CCCD\.pdf\|true$/.test(r.k1), r.k1);
 ok('② có mã KH → mã KH, tên Mẫu 31, dấu scc, không khóa số', r.k2==='4800000921|Giả Hai Mốt|1|false', r.k2);
 ok('③ hộp Quét CCCD ghi nơi lưu: Scan CCCD', /Scan CCCD/.test(r.nhac) && !/Scan chờ sắp xếp/.test(r.nhac), (r.e || '')+' '+r.nhac.slice(-160));
 o.forEach(x=>console.log(x)); if(loi.length) console.log('LỖI TRANG:', loi.slice(0,3).join(' | '));
 const sai = o.filter(x=>x.startsWith('✗')).length + (loi.length ? 1 : 0); console.log(sai ? '✗ '+sai+' sai' : '✓ t485 đạt hết');
 await b.close(); process.exit(sai ? 1 : 0); })();
