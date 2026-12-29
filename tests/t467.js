// t467 (3.668 — anh 18/12 "do ds có 15 tổ, 30 nên phải in 2 ds cần chọn" · "đánh lại từ 1" · "ý 2 không cần nhớ" · "không cần ghi 1/2" → "code và gộp"):
//   Mẫu 12/GDX in sẵn tên tổ trưởng — chọn tổ + tự chia tờ. Điểm GIẢ 30 tổ.
//   ① 30 tổ, 15 dòng / tờ → 2 tờ Mẫu 12 trọn vẹn, tờ 2 STT lại từ 1 (tổ 16 ở dòng 1), không ghi "1/2" · ② bỏ chọn 12 tổ → 18 tổ → 2 tờ, tên tổ bỏ không in, tờ 2 có 3 tổ + dòng trống
//   ③ "Theo số tổ" = số tổ đã chọn → 1 tờ · ④ không nhớ: đổi điểm → chọn hết lại · ⑤ để trống ghi tay → 1 tờ như cũ · ⑥ Word: mỗi tờ 1 trang (2 section), tờ 2 có tổ 16 · ⑦ bỏ hết → cảnh báo
const { chromium } = require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
const path=require('path'), G=path.resolve(__dirname,'..'), fs=require('fs'), cp=require('child_process'), os=require('os');
const o=[]; const ok=(t,d,c)=>o.push((d?'✓ ':'✗ ')+t+(c!==undefined&&!d?' — '+c:''));
const xmlTu = buf=>{ const f = path.join(os.tmpdir(), 't467_'+process.pid+'.docx'); fs.writeFileSync(f, buf);
  const x = cp.execSync('python3 -c "import zipfile,sys;print(zipfile.ZipFile(sys.argv[1]).read(\'word/document.xml\').decode())" '+f).toString(); fs.unlinkSync(f); return x; };
(async()=>{ const b=await chromium.launch(); const loi=[]; const p = await (await b.newContext({viewport:{width:1366, height:800}})).newPage(); p.on('pageerror', e=>loi.push(e.message));
 await p.route(/accounts\.google|apis\.google/, r=>r.abort()); await require('./tv.js')(p); await p.goto('file://'+G+'/index.html'); await p.waitForTimeout(1500);
 const r = await p.evaluate(async()=>{ await xongTV; try{dongHop()}catch(e){}
   const lap = (k, n)=>{ const to = []; for(let i=1;i<=n;i++) to.push({maTo:k+'T'+String(i).padStart(2,'0'), tenTo:'Tổ trưởng Giả '+k+i, tenAp:'Ấp '+(1+(i%4))}); return {k, tenDiem:'Điểm Giả '+k, maDiem:'99'+k, tenXa:'Xã Thử', to}; };
   const DS = {D1:lap('D1', 30), D2:lap('D2', 8)}; window.gdxDiem = ma=>DS[ma] ? JSON.parse(JSON.stringify(DS[ma])) : null;
   const c = gdxC(); c.form = 'm12'; c.m12SelectedDiem = 'D1'; c.m12TenToOption = 'fill'; c.m12NumRows = 15; c.m12NgayGD = '2026-12-18';
   D.cauHinh.slTab = 'gdx'; doiNgan(7); await new Promise(z=>setTimeout(z, 400)); gdxVe(); await new Promise(z=>setTimeout(z, 200));
   const to = ()=>{ const B = gdxDung(gdxChup()), d = new DOMParser().parseFromString(B.than, 'text/html');
     return [...d.querySelectorAll('.sheet-m12')].map(s=>[...s.querySelectorAll('.m12-table tbody tr')].filter(t=>!/Tổng cộng/.test(t.textContent)).map(t=>[t.cells[0].textContent.trim(), t.cells[1].textContent.trim()])); };
   const out = {};
   const a = to(); out.r1 = {so:a.length, d1:a[0] && a[0][0], d16:a[1] && a[1][0], n:a.map(x=>x.length), co12:/1\/2|Tờ 1/.test(gdxDung(gdxChup()).than), ui:/30\/30/.test((document.querySelector('.gdx-m12to')||{}).textContent||'')};
   for(let i=19;i<=30;i++) gdxM12To('D1T'+i); const b2 = to(); const tat = b2.flat().map(x=>x[1]).filter(Boolean);
   out.r2 = {so:b2.length, ten:tat.length, co19:tat.indexOf('Tổ trưởng Giả D119')>=0, to2:b2[1].slice(0, 4), ui:/18\/30/.test((document.querySelector('.gdx-m12to')||{}).textContent||'')};
   const nut = [...document.querySelectorAll('.gdx-c')].find(x=>/Theo số tổ \(18\)/.test(x.textContent)); out.r3 = {nut:!!nut}; if(nut){ nut.click(); await new Promise(z=>setTimeout(z, 100)); }
   out.r3.so = to().length; out.r3.rows = c.m12NumRows;
   c.m12NumRows = 15; const X = gdxChup(), bl = await hsoDocx({ds:gdxM12Phan(X.C, X.d).map(x=>({M:{k:'gdx12', mg:[10, 12, 10, 15]}, h:gdxHTML12Word(X.C, x)}))}); out.docx = Array.from(new Uint8Array(await bl.arrayBuffer()));
   c.m12SelectedDiem = 'D2'; gdxVe(); c.m12SelectedDiem = 'D1'; gdxVe(); out.r4 = {chon:gdxM12Chon(gdxDiem('D1')).length};
   c.m12TenToOption = 'blank'; out.r5 = {so:to().length}; c.m12TenToOption = 'fill';
   gdxM12Het(0); const T = gdxTom(); out.r7 = {canh:T.canh.map(x=>x.chu).join('|')}; gdxM12Het(1);
   return out; });
 ok('① 30 tổ, 15 dòng / tờ → 2 tờ Mẫu 12; tờ 2 STT lại từ 1 (tổ 16 ở dòng 1); không ghi "1/2"; ô chọn ghi 30/30', r.r1.so===2 && r.r1.d1[0]==='1' && r.r1.d1[1]==='Tổ trưởng Giả D11' && r.r1.d16[0]==='1' && r.r1.d16[1]==='Tổ trưởng Giả D116' &&
   r.r1.n.join()==='15,15' && !r.r1.co12 && r.r1.ui, JSON.stringify(r.r1));
 ok('② bỏ 12 tổ → 18 tổ, 2 tờ; tổ bỏ không in; tờ 2 có 3 tổ rồi dòng trống; ô chọn ghi 18/30', r.r2.so===2 && r.r2.ten===18 && !r.r2.co19 && r.r2.to2[0][1]==='Tổ trưởng Giả D116' && r.r2.to2[3][1]==='' && r.r2.ui, JSON.stringify(r.r2));
 ok('③ "Theo số tổ (18)" = số tổ đã chọn → 18 dòng, 1 tờ', r.r3.nut && r.r3.so===1 && +r.r3.rows===18, JSON.stringify(r.r3));
 ok('④ không nhớ: đổi điểm rồi quay lại → chọn hết lại (30 tổ)', r.r4.chon===30, JSON.stringify(r.r4));
 ok('⑤ để trống ghi tay → 1 tờ như cũ', r.r5.so===1, JSON.stringify(r.r5));
 const x = xmlTu(Buffer.from(r.docx)); const sec = (x.match(/<w:sectPr>/g)||[]).length;
 ok('⑥ Word: mỗi tờ 1 trang (2 section), tờ 2 có tổ 16; tổ bỏ không có', sec===2 && /Tổ trưởng Giả D116/.test(x) && !/Tổ trưởng Giả D119</.test(x), JSON.stringify({sec}));
 ok('⑦ bỏ hết tổ → cảnh báo "Chưa chọn tổ nào"', /Chưa chọn tổ nào/.test(r.r7.canh), r.r7.canh);
 o.forEach(x=>console.log(x)); if(loi.length) console.log('LỖI TRANG:', loi.slice(0,3).join(' | '));
 const sai = o.filter(x=>x.startsWith('✗')).length + (loi.length ? 1 : 0); console.log(sai ? '✗ '+sai+' sai' : '✓ t467 đạt hết');
 await b.close(); process.exit(sai ? 1 : 0); })();
