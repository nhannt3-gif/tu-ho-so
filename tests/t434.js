// t434 (3.618 A9c — anh 05/12 "nạp bản sao qua app, 2 bên vẫn giữ ban đầu" · "lưu 10C qua ma trận của app" · "chưa rõ tổ không nạp qua app" ·
//   "dùng tên điểm GD đầy đủ trong tên 10C cho dễ đọc"): 📄 biên bản 10C từng tổ ở Ma trận PDF (js/99ib P10C). Dữ liệu GIẢ gianho31 + PDF giả, tên GIẢ theo quy tắc
//   10C_<Điểm>_<Ấp>_<Hội>_<Mã tổ>-<Tổ trưởng>[_2].pdf (docs/DANH_GIA_0512.md mục 7). Ý: nhận tổ theo mã tổ, tên lưu có điểm đầy đủ theo Mẫu 31, chọn mẫu cũ / mới,
//   ChuaRoTo / sai tên không nạp, mã tổ ngoài Mẫu 31 vẫn lưu + cảnh báo, nạp lại → trùng, kho KPDF thư mục 10C/Mau 10C moi|cu, bảng tổ + đối chiếu DS giao ban,
//   hàng DS 10C giao ban giữ nguyên, Tra cứu KH mở bản app, rút js/99ib → như 3.617.
//   3.619 (anh 05/12 "đồng bộ tự động cũng được"): tự lấy từ thư mục giao ban Mau 10C moi | cu (Drive giả, chỉ đọc), bảng tổ lọc theo DS giao ban.
const { chromium } = require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
const fs=require('fs'), path=require('path'), G=path.resolve(__dirname,'..');
(async()=>{ const b=await chromium.launch(); const o=[], loi=[]; const ok=(t,d,c)=>o.push((d?'✓ ':'✗ ')+t+(c!==undefined&&!d?' — '+c:''));
 const dir = path.join(__dirname,'gianho31'); const files = fs.readdirSync(dir).map(n=>({n, b:fs.readFileSync(path.join(dir,n)).toString('base64')}));
 const mo = async (rut)=>{ const p = await (await b.newContext({viewport:{width:1366, height:800}})).newPage(); p.on('pageerror', e=>loi.push(e.message));
   await p.route(/accounts\.google|apis\.google/, r=>r.abort()); if(rut) await p.route(/99ib-10c-pdf\.js/, r=>r.fulfill({status:200, contentType:'text/javascript', body:''}));
   await require('./tv.js')(p); await p.goto('file://'+G+'/index.html'); await p.waitForTimeout(1500);
   await p.evaluate(async(files)=>{ await xongTV; try{dongHop()}catch(e){} window.SL_KHONG_TU_KIEM = 1;
     for(const f of files){ const s=atob(f.b), u=new Uint8Array(s.length); for(let i=0;i<s.length;i++) u[i]=s.charCodeAt(i); const kq = await slDocFile(new File([u], f.n)); if(!kq.loi && kq.ky) try{ await slGhi(kq); }catch(e){} }
     D.cauHinh.slTab = 'mtp'; doiNgan(7); MTP.lk = '10c'; MTP.mo1(); for(let i=0;i<60 && !MTP.to31;i++) await new Promise(z=>setTimeout(z, 100)); }, files);
   return p; };
 const p = await mo(false);
 let r = await p.evaluate(async()=>{ const tos = MTP.dsTo31().filter(t=>t && !t.trucTiep && /^\d{7}$/.test(t.ma)), A = tos[0], B = tos[1], C = tos[2], D = tos[3];
   const pdf = s=>new File([new Uint8Array([37,80,68,70,45,49,46,52,10].concat([...s].map(c=>c.charCodeAt(0))))], s);
   const ten = (ma, so)=>'10C_GL_Ap1_HND_'+ma+'-NguyenVanA'+(so ? '_'+so : '')+'.pdf';
   const F = [pdf(ten(A.ma)), pdf(ten(A.ma, 2)), pdf('10C_TM1_Ap2_HPN_'+B.ma+'-TranThiB.pdf'), pdf('10C_GL_Ap1_HND_ChuaRoTo.pdf'), pdf('10C_ten_sai.pdf'), pdf('10C_TM2_Ap9_HCCB_9999999-LeVanC.pdf'), pdf('10C_GL_Ap3_HND_'+D.ma+'-PhamD.pdf')];
   MTP.doc(F); for(let i=0;i<80 && !document.querySelector('.mtp-xt tbody tr');i++) await new Promise(z=>setTimeout(z, 100));
   const sel = [...document.querySelectorAll('.p10c-mau')].find(s=>MTP.NAP[+s.dataset.i].ten.indexOf(B.ma)>=0); sel.value = 'cu'; P10C.doiMau(sel); await new Promise(z=>setTimeout(z, 100));
   const hang = [...document.querySelectorAll('.mtp-xt tbody tr')].map(tr=>[...tr.cells].map(td=>td.textContent.trim()));
   const tich = document.querySelectorAll('.mtp-tich:checked').length;
   document.querySelector('[data-lenh="mtp.ghi"]').click(); for(let i=0;i<80 && (KPDF.ds(e=>e.loai==='10c').length<5 || MTP.NAP.length);i++) await new Promise(z=>setTimeout(z, 100));
   const ds = KPDF.ds(e=>e.loai==='10c'), eA = KPDF.bang('10c', A.ma+'_moi'), eB = KPDF.bang('10c', B.ma+'_cu');
   return {A:A.ma, B:B.ma, C:C.ma, D:D.ma, diemA:KQPDF.tenKD(MTP.tenDiem(A)), hang, tich, ky:ds.map(e=>e.ky).sort().join(), tenA:KPDF.ten(eA || {loai:'x'}), tmA:eA ? KPDF.thuMucLoai(eA) : '', tmB:eB ? KPDF.thuMucLoai(eB) : '', la:KPDF.la('10c')}; });
 const h = k=>r.hang.find(x=>x[1].indexOf(k)>=0) || [];
 const ID = {A:r.A, B:r.B, C:r.C, D:r.D};
 ok('nạp: nhận tổ theo mã tổ 7 số; tên lưu dùng TÊN ĐIỂM ĐẦY ĐỦ theo Mẫu 31 (GL → '+r.diemA+'), giữ ấp / hội / tổ trưởng, bản _2 giữ số bản', h(r.A+'-NguyenVanA.pdf')[2]==='10C_'+r.diemA+'_Ap1_HND_'+r.A+'-NguyenVanA.pdf' && /_2\.pdf$/.test(h(r.A+'-NguyenVanA_2')[2]) && !/_GL_/.test(h(r.A+'-NguyenVanA.pdf')[2]), JSON.stringify(r.hang.slice(0, 3)));
 ok('chưa rõ tổ (ChuaRoTo) và tên sai quy tắc → KHÔNG nạp, báo lý do; mã tổ ngoài Mẫu 31 → vẫn nạp + cảnh báo', /Chưa rõ tổ — không nạp qua app/.test(h('ChuaRoTo')[5]) && /chưa đúng quy tắc/.test(h('ten_sai')[5]) && /không có trong Mẫu 31/.test(h('9999999')[5]) && r.tich===5, JSON.stringify({c:h('ChuaRoTo'), s:h('ten_sai'), n:h('9999999'), tich:r.tich}));
 ok('ghi vào kho Ma trận PDF (KPDF) loại 10c, khóa <mã tổ>_<moi|cu>[_2]; chọn mẫu cũ ở xem trước → Mau 10C cu; Drive Ma trận PDF/10C/Mau 10C moi|cu; tên Drive = tên chuẩn', r.la && r.ky===[r.A+'_moi', r.A+'_moi_2', r.B+'_cu', '9999999_moi', r.D+'_moi'].sort().join() && /\/Ma trận PDF\/10C\/Mau 10C moi$/.test(r.tmA) && /\/10C\/Mau 10C cu$/.test(r.tmB) && r.tenA==='10C_'+r.diemA+'_Ap1_HND_'+r.A+'-NguyenVanA.pdf', JSON.stringify(r));
 /* nạp lại cùng file → trùng; DS giao ban → đối chiếu */
 r = await p.evaluate(async(R)=>{ const pdf = s=>new File([new Uint8Array([37,80,68,70,45,49,46,52,10].concat([...s].map(c=>c.charCodeAt(0))))], s);
   const cho = async(t)=>{ for(let i=0;i<80 && !(MTP.NAP.length && [...document.querySelectorAll('.mtp-xt tbody tr')].some(tr=>tr.offsetParent && tr.textContent.indexOf(t)>=0));i++) await new Promise(z=>setTimeout(z, 100)); };
   try{ dongHop(); }catch(e){} MTP.doc([pdf('10C_GL_Ap1_HND_'+R.A+'-NguyenVanA.pdf')]); await cho(R.A+'-NguyenVanA');
   const trung = [...document.querySelectorAll('.mtp-xt tbody tr')].find(tr=>tr.offsetParent && tr.textContent.indexOf(R.A+'-NguyenVanA')>=0).cells[5].textContent; dongHop();
   const wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet([['DANH SÁCH KIỂM TRA MẪU 10C ĐÃ SCAN – GIẢ'], ['Cập nhật: 21/11/2026.'], ['Điểm GD', 'Tổng số tổ'], ['GL', 3]]), 'Tong hop');
   XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet([['STT', 'Điểm GD', 'Mã tổ', 'Tổ trưởng', '10C cũ đã scan', 'File 10C cũ', '10C mới đã scan', 'File 10C mới'],
     [1, 'GL', R.A, 'A', 'Chưa', '', 'Có', 'x.pdf'], [2, 'GL', R.C, 'C', 'Chưa', '', 'Có', 'y.pdf'], [3, 'GL', R.D, 'D', 'Chưa', '', 'Chưa', '']]), 'Danh sach kiem tra');
   MTP.doc([new File([new Uint8Array(XLSX.write(wb, {type:'array', bookType:'xlsx'}))], 'Danh_sach_kiem_tra_10C_da_scan.xlsx')]); await cho('Danh_sach_kiem_tra');
   document.querySelector('[data-lenh="mtp.ghi"]').click(); for(let i=0;i<60 && (!M10C.co() || MTP.NAP.length);i++) await new Promise(z=>setTimeout(z, 100));
   await M10C.nap(); D.cauHinh.p10c = {xem:'tat'}; MTP.lk = '10c'; MTP.mo1(); await new Promise(z=>setTimeout(z, 400));   /* 3.619: Toàn PGD (mặc định lọc DS giao ban) */
   const tr = ma=>[...document.querySelectorAll('.p10c-bang tbody tr')].find(t=>t.dataset.ma===ma), txt = ma=>{ const t = tr(ma); return t ? [...t.cells].map(c=>c.textContent.trim()).join('|') : ''; };
   const dsRow = [...document.querySelectorAll('.mtp-bang tbody tr')].find(t=>t.dataset.ma==='ds10c'), chip = (document.querySelector('[data-lenh="mtp.loai"].bat')||{}).textContent;
   return {trung, A:txt(R.A), B:txt(R.B), C:txt(R.C), D:txt(R.D), ngoai:/Tổ không còn trong Mẫu 31/.test(document.querySelector('.p10c-bang').textContent) && !!tr('9999999'),
     dc:(document.querySelector('.p10c-bang').closest('.mtp-trang').textContent.match(/Đối chiếu 10C mới[^.]*?giao ban thiếu/)||[''])[0], dsRow:!!dsRow, chip}; }, ID);
 ok('nạp lại cùng file → "Trùng nội dung bản đã lưu — bỏ qua"', /Trùng nội dung/.test(r.trung), r.trung);
 ok('chip 10C: 3.631 bỏ bảng theo tháng (anh 06/12) — chỉ bảng tổ: tổ A "Mới · Mới 2", tổ B "Cũ", tổ ngoài Mẫu 31 ở nhóm riêng', !r.dsRow && /^10C/.test(r.chip) && /Mới\s*Mới 2/.test(r.A) && /\|Cũ\|/.test(r.B) && r.ngoai, JSON.stringify(r));
 ok('đối chiếu app ↔ DS giao ban: A khớp, C app thiếu (giao ban đã scan), D giao ban thiếu (app có) → 1 · 1 · 1', /1 tổ khớp · 1 app thiếu · 1 giao ban thiếu/.test(r.dc.replace(/\s+/g, ' ')) && /Đã scan$/.test(r.C) && /Thiếu$/.test(r.D), r.dc+' | C '+r.C+' | D '+r.D);
 /* Tra cứu KH: cột 10C mới mở bản app; xem / tải tên chuẩn */
 r = await p.evaluate(async(R)=>{ const td = M10C.td(R.D); M10C.mo(R.A); await new Promise(z=>setTimeout(z, 300)); const hop = (document.getElementById('hop-in')||{}).textContent || ''; dongHop();
   const tai = []; const cu = window.taiXuongBlob; window.taiXuongBlob = (bl, t)=>tai.push(t); MTP.taiFile('10c', R.B+'_cu'); await new Promise(z=>setTimeout(z, 300)); window.taiXuongBlob = cu;
   return {td, hop:hop.slice(0, 300), tai:tai.join()}; }, ID);
 ok('Tra cứu KH cột "10C mới": có bản app → "Có (app)" / bấm mở bản app (2 bản → chọn bản); ⬇ Tải đúng tên chuẩn', /Có \(app\)/.test(r.td) && /2 bản \(lưu ở app\)/.test(r.hop) && /^10C_.*-TranThiB\.pdf$/.test(r.tai), JSON.stringify(r));
 /* 3.619 tự đồng bộ từ thư mục 10C giao ban (Drive giả — chỉ đọc, mẫu theo thư mục) */
 r = await p.evaluate(async(R)=>{ const goi = [], md5 = {f1:'a', f2:'c'}; let thayTM = true;
   window.coTheNoiDrive = ()=>true; DR.sanSang = true; const cuBat = TUQ.bat; TUQ.bat = ()=>false; D.cauHinh.p10c = {}; const nQ = await P10C.dongBo(false), ttQ = P10C.tinhTrang, chuQ = P10C.dongTM(); TUQ.bat = ()=>true; P10C.tinhTrang = ''; window.slTaiBlob = id=>Promise.resolve(new Blob(['%PDF-1.4 '+id+md5[id]], {type:'application/pdf'}));
   window.goiDrive = (u, o)=>{ goi.push([(o && o.method) || 'GET', decodeURIComponent(u)]); const q = decodeURIComponent((u.match(/[?&]q=([^&]*)/)||[])[1]||'');
     if(/name='01 Mau 10C da scan'/.test(q)) return Promise.resolve({files:thayTM ? [{id:'TM', name:'01 Mau 10C da scan'}] : []});
     if(/'TM' in parents/.test(q)) return Promise.resolve({files:[{id:'FM', name:'Mau 10C moi'}, {id:'FC', name:'Mau 10C cu'}, {id:'FX', name:'00_CHO_XU_LY'}]});
     if(/'FM' in parents/.test(q)) return Promise.resolve({files:[{id:'f1', name:'10C_TM1_Ap5_HPN_'+R.C+'-TranThiC.pdf', md5Checksum:md5.f1}, {id:'f3', name:'10C_GL_Ap1_HND_'+R.A+'-NguyenVanA.pdf', md5Checksum:'zz'},
       {id:'f4', name:'10C_X_X_HND_ChuaRoTo.pdf', md5Checksum:'q'}, {id:'f5', name:'_Huong_dan_dat_ten.txt', md5Checksum:'t'}]});
     if(/'FC' in parents/.test(q)) return Promise.resolve({files:[{id:'f2', name:'10C_TM1_Ap5_HPN_'+R.C+'-TranThiC.pdf', md5Checksum:md5.f2}]});
     return Promise.resolve({files:[]}); };
   const tin = [], cuT = window.ttTin; window.ttTin = t=>tin.push(t);
   D.cauHinh.p10c = {}; const n1 = await P10C.dongBo(false), tm = D.cauHinh.p10c.tm, eC = KPDF.bang('10c', R.C+'_moi'), eCc = KPDF.bang('10c', R.C+'_cu'), eA = KPDF.bang('10c', R.A+'_moi');
   const n2 = await P10C.dongBo(false); md5.f1 = 'b'; const n3 = await P10C.dongBo(false), eC2 = KPDF.bang('10c', R.C+'_moi');
   const ghi = goi.filter(g=>g[0]!=='GET' && /drive\/v3\/files\/(?!.*upload)/.test(g[1]) && !/upload/.test(g[1]) && /(f1|f2|f3|f4|FM|FC|TM)/.test(g[1]));
   { const k0 = window.SL_KHONG_TU_KIEM; window.SL_KHONG_TU_KIEM = 0; const q10 = ()=>goi.filter(g=>/01 Mau 10C da scan|'(TM|FM|FC)' in parents/.test(g[1])).length;
     P10C.sau = 0; P10C.luc = Date.now()-61000; P10C.ranh(); for(let j=0;j<40 && P10C.dang;j++) await new Promise(z=>setTimeout(z, 50));
     const g0 = q10(); for(let i=0;i<3;i++){ P10C.luc = Date.now()-61000; P10C.ranh(); await new Promise(z=>setTimeout(z, 100)); } var lap = q10()-g0;
     P10C.sau = 0; const g1 = q10(); Object.defineProperty(document, 'hidden', {value:true, configurable:true}); P10C.ranh(); await new Promise(z=>setTimeout(z, 200)); var an = q10()-g1; delete document.hidden; window.SL_KHONG_TU_KIEM = k0; }
   D.cauHinh.p10c = {}; thayTM = false; P10C.tinhTrang = ''; const n4 = await P10C.dongBo(false), tt = P10C.tinhTrang;
   D.cauHinh.p10c = {tm:'TM'}; P10C.tinhTrang = ''; let goiRanh = 0; const cuDB = P10C.dongBo; P10C.dongBo = ()=>{ goiRanh++; return Promise.resolve(0); };
   const k = window.SL_KHONG_TU_KIEM; window.SL_KHONG_TU_KIEM = 0; P10C.luc = Date.now(); P10C.ranh(); const banDau = goiRanh; P10C.luc = Date.now()-61000; P10C.ranh(); window.SL_KHONG_TU_KIEM = k; P10C.dongBo = cuDB; window.ttTin = cuT;
   TUQ.bat = cuBat; return {lap, an, nQ, ttQ, quyen:/quyền CHỈ ĐỌC Drive/.test(chuQ), n1, n2, n3, n4, tm, tt, mauC:eC && eC.tong.mau, nguon:eC && eC.tong.nguon, cu:eCc && eCc.tong.mau, aNguon:eA && eA.tong.nguon || '', thay:eC2 && eC2.tong.md5, tin:tin.join('|'), ghi:ghi.length, banDau, goiRanh}; }, ID);
 ok('3.619 tự đồng bộ: tìm thư mục "01 Mau 10C da scan" (1 kết quả → nhớ), chép bản sao file mới — mẫu THEO THƯ MỤC (moi / cu), bỏ ChuaRoTo / file không phải 10C, bản nạp tay giữ nguyên; báo ở thanh trạng thái', r.n1===2 && r.tm==='TM' && r.mauC==='moi' && r.cu==='cu' && r.nguon==='f1' && r.aNguon==='' && /Đã lấy 2 biên bản 10C/.test(r.tin), JSON.stringify(r));
 ok('3.619 lần sau chỉ lấy file mới (0); giao ban ghi đè file (md5 đổi) → app thay bản sao (1); không gửi lệnh sửa / dời / xóa nào tới file giao ban', r.n2===0 && r.n3===1 && r.thay==='b' && r.ghi===0, JSON.stringify(r));
 ok('3.620 chưa bật quyền chỉ đọc Drive (tự quét hộp đến) → không tìm, báo đúng cách bật (không báo nhầm "không thấy thư mục")', r.nQ===-2 && r.ttQ==='quyen' && r.quyen, JSON.stringify({nQ:r.nQ, ttQ:r.ttQ, quyen:r.quyen}));
 ok('3.621 (TK 1 rà mã): đồng bộ xong, rảnh 3 lượt liên tiếp → không gọi Drive lại (chờ 30 phút); tab ẩn → bỏ', r.lap===0 && r.an===0, JSON.stringify({lap:r.lap, an:r.an}));
 ok('3.619 không thấy thư mục → báo, không lấy; máy rảnh ≥ 60 giây mới tự chạy, đang thao tác thì không', r.n4===0 && r.tt==='khong' && r.banDau===0 && r.goiRanh===1, JSON.stringify(r));
 r = await p.evaluate(async(R)=>{ D.cauHinh.p10c = {tm:'TM', xem:'ds'}; D.cauHinh.tqBat = true;   /* đã bật quyền chỉ đọc Drive */ MTP.lk = '10c'; MTP.mo1(); await new Promise(z=>setTimeout(z, 300));
   const ma = ()=>[...document.querySelectorAll('.p10c-bang tbody tr[data-ma]')].map(t=>t.dataset.ma); const ds = ma(), dsTo = Object.keys(M10C.ds);
   D.cauHinh.p10c.xem = 'tat'; MTP.mo1(); await new Promise(z=>setTimeout(z, 300)); const tat = ma();
   return {ds:ds.join(), dsTo:dsTo.join(), ok:ds.filter(m=>dsTo.indexOf(m)<0 && m!=='9999999').length, nTat:tat.length, nDs:ds.length, chip:!!document.querySelector('[data-lenh="p10c.xem"]'), lay:!!document.querySelector('[data-lenh="p10c.dongBo"]')}; }, ID);
 ok('3.619 bảng tổ mặc định chỉ tổ trong DS 10C giao ban (+ nhóm tổ không còn trong Mẫu 31), chip Toàn PGD hiện mọi tổ; có nút 🔄 Lấy ngay', r.ok===0 && r.nDs>=3 && r.nTat>r.nDs && r.chip && r.lay, JSON.stringify(r));
 await p.close();
 /* rút js/99ib */
 const p2 = await mo(true);
 r = await p2.evaluate(async()=>{ const f = new File([new Uint8Array([37,80,68,70])], '10C_GL_Ap1_HND_0000001-A.pdf'); MTP.doc([f]); for(let i=0;i<50 && !document.querySelector('.mtp-xt tbody tr');i++) await new Promise(z=>setTimeout(z, 100));
   const kq = (document.querySelector('.mtp-xt tbody tr')||{}).textContent || ''; dongHop(); MTP.lk = '10c'; MTP.mo1(); await new Promise(z=>setTimeout(z, 200));
   return {p:typeof P10C, bang:!!document.querySelector('.p10c-bang'), ds:!![...document.querySelectorAll('.mtp-bang tbody tr')].find(t=>t.dataset.ma==='ds10c'), kq:kq.slice(0, 200), la:KPDF.la('10c')}; });
 ok('rút js/99ib: chip 10C như 3.617 (hàng DS giao ban, không bảng tổ), PDF 10C không nạp được (báo lỗi), kho không nhận loại 10c', r.p==='undefined' && !r.bang && r.ds && !r.la && r.kq.length>0, JSON.stringify(r));
 o.forEach(x=>console.log(x)); if(loi.length) console.log('LỖI TRANG:', loi.slice(0,3).join(' | '));
 const sai = o.filter(x=>x.startsWith('✗')).length + (loi.length ? 1 : 0); console.log(sai ? '✗ '+sai+' sai' : '✓ t434 đạt hết');
 await b.close(); process.exit(sai ? 1 : 0);
})();
