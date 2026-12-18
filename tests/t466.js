// t466 (3.667 — anh 18/12 "Tab gdxa mẫu 12 em cho xuất ra word được luôn" → "code và gộp"): 📝 Word Mẫu 12/GDX (gdxHTML12Word → hsoDocx). Dữ liệu GIẢ.
//   ① nút 📝 Word chỉ hiện ở Mẫu 12 (không ở 04/TD) · ② bấm → tải Mau12GDX_<Điểm>_<ngày>.docx · ③ file Word đủ: đơn vị, "Mẫu số 12/GDX", tiêu đề, ngày, điểm / mã / xã,
//   giao dịch viên, bảng đầu cột gộp ô (3 cột "trả lại", 4 ô gộp dọc), đủ số dòng + Tổng cộng, tên tổ trưởng, Phần II, 3 ô ký + tên
//   ④ số dòng 30 → 30 hàng, hàng thân bảng cao cố định nhỏ hơn (vừa 1 trang như bản in) · ⑤ bộ chuyển Word chung: bảng KHÔNG khai data-cao-than → như cũ (không cao cố định)
//   ⑥ bản in Mẫu 12 không đổi (gdxHTML12 giữ nguyên)
const { chromium } = require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
const path=require('path'), G=path.resolve(__dirname,'..'), fs=require('fs'), cp=require('child_process'), os=require('os');
const o=[]; const ok=(t,d,c)=>o.push((d?'✓ ':'✗ ')+t+(c!==undefined&&!d?' — '+c:''));
const xmlTu = buf=>{ const f = path.join(os.tmpdir(), 't466_'+process.pid+'.docx'); fs.writeFileSync(f, buf);
  const x = cp.execSync('python3 -c "import zipfile,sys;print(zipfile.ZipFile(sys.argv[1]).read(\'word/document.xml\').decode())" '+f).toString(); fs.unlinkSync(f); return x; };
const chu = x=>x.replace(/<w:br\/>/g, ' ').replace(/<[^>]+>/g, '');
(async()=>{ const b=await chromium.launch(); const loi=[]; const p = await (await b.newContext({viewport:{width:1366, height:800}, acceptDownloads:true})).newPage(); p.on('pageerror', e=>loi.push(e.message));
 await p.route(/accounts\.google|apis\.google/, r=>r.abort()); await require('./tv.js')(p); await p.goto('file://'+G+'/index.html'); await p.waitForTimeout(1500);
 const r1 = await p.evaluate(async()=>{ await xongTV; try{dongHop()}catch(e){}
   window.gdxDiem = ()=>({tenDiem:'Điểm Giả Một', maDiem:'9901', tenXa:'Xã Thử Nghiệm', to:[{tenTo:'Lê Văn Tổ A'}, {tenTo:'Phạm Thị Tổ B'}]});
   const c = gdxC(); c.m12GDV = 'Nguyễn Văn Giả'; c.m12KSV = 'Trần Thị Thử'; c.m12NgayGD = '2026-12-18'; c.m12TenToOption = 'fill'; c.m12NumRows = 12;
   window.__in0 = gdxHTML12(c, gdxDiem());
   const nut = ()=>!!document.querySelector('[data-lenh="f26.gdxWord12"]');
   D.cauHinh.slTab = 'gdx'; doiNgan(7); await new Promise(z=>setTimeout(z, 400)); c.form = 'm04'; gdxVe(); await new Promise(z=>setTimeout(z, 200)); const a = nut();
   c.form = 'm12'; gdxVe(); await new Promise(z=>setTimeout(z, 200)); return {m04:a, m12:nut()}; });
 ok('① nút 📝 Word chỉ hiện ở Mẫu 12/GDX (không ở 04/TD)', r1.m12 && !r1.m04, JSON.stringify(r1));
 const [dl] = await Promise.all([p.waitForEvent('download', {timeout:15000}).catch(()=>null), p.evaluate(()=>document.querySelector('[data-lenh="f26.gdxWord12"]').click())]);
 const ten = dl ? dl.suggestedFilename() : ''; const buf = dl ? fs.readFileSync(await dl.path()) : null;
 ok('② bấm 📝 Word → tải Mau12GDX_<Điểm>_<ngày>.docx', /^Mau12GDX_DiemGiaMot_2026-12-18\.docx$/.test(ten), ten);
 const x = buf ? xmlTu(buf) : '', t = chu(x);
 const can = ['NGÂN HÀNG CHÍNH SÁCH XÃ HỘI', 'Mẫu số 12/GDX', 'BẢNG KÊ GIAO, NHẬN, TIÊU HỦY BIÊN LAI', 'Ngày 18 tháng 12 năm 2026', 'Điểm Giả Một', '9901', 'Thử Nghiệm', 'Nguyễn Văn Giả', 'Lê Văn Tổ A', 'Phạm Thị Tổ B',
   'Tổng cộng', 'PHẦN II. TIÊU HỦY BIÊN LAI', 'Hình thức tiêu hủy: cắt nhỏ', 'GIAO DỊCH VIÊN', 'KIỂM SOÁT VIÊN/', 'TỔ TRƯỞNG', 'Trần Thị Thử'];
 const thieu = can.filter(s=>t.indexOf(s)<0), soHang = (x.match(/<w:tr>/g)||[]).length, gop3 = (x.match(/<w:gridSpan w:val="3"\/>/g)||[]).length, gopDoc = (x.match(/<w:vMerge w:val="restart"\/>/g)||[]).length;
 ok('③ Word đủ nội dung (đơn vị, mẫu số, tiêu đề, ngày, điểm / mã / xã, GDV, tổ trưởng, Tổng cộng, Phần II, 3 ô ký + tên); bảng gộp ô như bản in; 12 dòng + đầu + Tổng cộng',
   !thieu.length && gop3===1 && gopDoc===4 && soHang===1+2+12+1+2, JSON.stringify({thieu, soHang, gop3, gopDoc}));
 const r4 = await p.evaluate(async()=>{ const c = gdxC(); const bl = async n=>{ c.m12NumRows = n; const X = gdxChup(); const b = await hsoDocx({ds:[{M:{k:'gdx12', mg:[10, 12, 10, 15]}, h:gdxHTML12Word(X.C, X.d)}]}); return Array.from(new Uint8Array(await b.arrayBuffer())); };
   return {a:await bl(30), b:await bl(12)}; });
 const x30 = xmlTu(Buffer.from(r4.a)), x12 = xmlTu(Buffer.from(r4.b)), cao = s=>+((s.match(/<w:trHeight w:val="(\d+)" w:hRule="exact"\/>/)||[])[1]||0);
 ok('④ 30 dòng → 30 hàng; hàng thân bảng cao cố định, 30 dòng thấp hơn 12 dòng (vừa 1 trang như bản in)', (x30.match(/<w:tr>/g)||[]).length===1+2+30+1+2 && cao(x30)>0 && cao(x30)<cao(x12), JSON.stringify({c30:cao(x30), c12:cao(x12)}));
 const r5 = await p.evaluate(async()=>{ const b = await hsoDocx({ds:[{M:{k:'thu'}, h:'<table class="luoi" data-w="1,1"><thead><tr><td>a</td><td>b</td></tr></thead><tr><td>1</td><td>2</td></tr></table>'}]}); return Array.from(new Uint8Array(await b.arrayBuffer())); });
 ok('⑤ bộ chuyển Word chung: bảng không khai data-cao-than → không cao cố định (mẫu khác như cũ)', !/w:trHeight/.test(xmlTu(Buffer.from(r5))));
 const r6 = await p.evaluate(()=>{ const c = JSON.parse(JSON.stringify(gdxC())); c.m12NumRows = 12; return gdxHTML12(c, gdxDiem())===window.__in0; });
 ok('⑥ bản in Mẫu 12 không đổi (gdxHTML12 cùng đầu vào ra y hệt)', r6);
 o.forEach(x=>console.log(x)); if(loi.length) console.log('LỖI TRANG:', loi.slice(0,3).join(' | '));
 const sai = o.filter(x=>x.startsWith('✗')).length + (loi.length ? 1 : 0); console.log(sai ? '✗ '+sai+' sai' : '✓ t466 đạt hết');
 await b.close(); process.exit(sai ? 1 : 0); })();
