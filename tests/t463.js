// t463 (3.663 — anh 16/12 "thêm vào bảng đó các cột tuổi của tổ trưởng, tổ phó, sđt tổ phó, dư nợ tổ" · "dọc không đủ thì in giấy ngang"):
//   Tra cứu KH › danh sách tổ › 🖨 In DS tổ: A4 NGANG, 12 cột (+ Tuổi TT · Tuổi TP · SĐT tổ phó · Dư nợ tổ), dòng Cộng có dư nợ.
//   Dữ liệu GIẢ: bộ gianho31 + File Tổ trưởng (DSTO) giả dựng trong phép thử (NGAYSINHTT, MATP = mã khách giả có ngày sinh, MOBILETP).
const { chromium } = require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
const fs=require('fs'), path=require('path'), G=path.resolve(__dirname,'..');
(async()=>{ const b=await chromium.launch(); const o=[], loi=[]; const ok=(t,d,c)=>o.push((d?'✓ ':'✗ ')+t+(c!==undefined&&!d?' — '+c:''));
 const dir = path.join(__dirname,'gianho31'); const files = fs.readdirSync(dir).map(n=>({n, b:fs.readFileSync(path.join(dir,n)).toString('base64')}));
 const p = await (await b.newContext({viewport:{width:1366, height:800}})).newPage(); p.on('pageerror', e=>loi.push(e.message));
 await p.route(/accounts\.google|apis\.google/, r=>r.abort()); await require('./tv.js')(p);
 await p.goto('file://'+G+'/index.html'); await p.waitForTimeout(1500);
 /* hàm tuổi (đơn vị) */
 let r = await p.evaluate(()=>[TCIN.tuoi('1970-12-15', '2026-08-31'), TCIN.tuoi('1970-08-31', '2026-08-31'), TCIN.tuoi('1970-09-01', '2026-08-31'), TCIN.tuoi('1980', '2026-08-31'), TCIN.tuoi('', '2026-08-31'), TCIN.tuoi('abc', '2026-08-31')]);
 ok('tuổi tròn đến ngày số liệu: chưa tới sinh nhật −1, đúng ngày sinh nhật đủ tuổi, chỉ có năm → hiệu năm, trống / sai → ""', JSON.stringify(r)==='[55,56,55,46,"",""]', JSON.stringify(r));
 await p.evaluate(async(files)=>{ await xongTV; D.cauHinh.daXemMoi = CO_GI_MOI.ban; try{dongHop()}catch(e){} window.SL_KHONG_TU_KIEM = 1;
   for(const f of files){ const s=atob(f.b), u=new Uint8Array(s.length); for(let i=0;i<s.length;i++) u[i]=s.charCodeAt(i); const kq = await slDocFile(new File([u], f.n)); if(!kq.loi && kq.ky) try{ await slGhi(kq); }catch(e){} } }, files);
 /* File Tổ trưởng giả: tổ A (ngày sinh TT, tổ phó là khách có ngày sinh, SĐT tổ phó) · tổ B (tổ phó không phải khách → tuổi TP trống) */
 const gia = await p.evaluate(async()=>{ SL_BO = {}; TO_KS = {}; const K = await toNap('2026-08');
   const ma = Object.keys(K.to).filter(m=>!K.to[m].trucTiep && (K.kh[m]||[]).length).slice(0, 2);
   const kh = Object.keys(SL_DB.kh).find(k=>SL_DB.kh[k].ns && /^\d{4}-\d{2}-\d{2}$/.test(SL_DB.kh[k].ns)), nsP = SL_DB.kh[kh].ns;
   const C = ['NGAYBC','MADGD','TENDGD','MADP','TENXA','TENTHON','DVUT','TENDVUT','MATO','MATT','TENTT','CMT','NGAYCAP','MOBILE','NGAYSINHTT','SOTV','DUNO','TK104','MATP','TENTP','MOBILETP'];
   const dong = (t, ns, matp, tentp, sdtp)=>['31/08/2026', t.diem||'D1', t.tenDiem||'Điểm Giả', t.thon||'', t.tenXa||'Xã Giả', t.tenThon||'', String(t.dv||'11'), 'Hội Giả', t.ma, '', 'Tổ Trưởng Giả '+t.ma, '', '', '0900000000', ns, 10, 0, '', matp, tentp, sdtp];
   const wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet([['DANH SÁCH TỔ TIẾT KIỆM VÀ VAY VỐN'], [''], C,
     dong(K.to[ma[0]], '15/12/1970', kh, 'Tổ Phó Giả A', '0911111111'), dong(K.to[ma[1]], '01/01/1980', '', 'Tổ Phó Giả B', '0922222222')]), 'BCQUERY');
   const k = await slDocFile(new File([XLSX.write(wb, {type:'array', bookType:'xlsx'})], 'baocao_20260831_000000.xlsx')); if(!k.loi && k.ky) await slGhi(k);
   return {ma, kh, nsP, loai:k.loai, ky:k.ky, loi:k.loi||''}; });
 ok('File Tổ trưởng giả nạp được (loại dsto, kỳ 08/2026)', gia.loai==='dsto' && /^2026-08/.test(gia.ky), JSON.stringify(gia));
 await p.evaluate(async()=>{ SL_BO = {}; TO_KS = {}; kyChungDoi('2026-08'); dhSL('tra'); const w = t=>new Promise(r=>setTimeout(r, t)); for(let i=0;i<60 && !TC_K;i++) await w(200);
   const c = [...document.querySelectorAll('.tc-theo [data-lenh], .tc-theo button, .tc-theo .chip')].find(x=>/Tổ trưởng/.test(x.textContent) && x.offsetParent); c && c.click(); await w(800); });
 r = await p.evaluate((gia)=>{ const ds = TCIN.dsHien(), d = TCIN.dl(ds, TC_K), dong = {}; d.xa.forEach(X=>X.diem.forEach(Dm=>Dm.dsHoi.forEach(H=>H.dong.forEach(x=>{ dong[x.ma] = x; }))));
   const den = TC_K.ngay || tdnCuoiKy(TC_K.thang), dn = m=>(TC_K.kh[m]||[]).filter(x=>!x.raTo).reduce((a, x)=>a+(x.dn>0 ? x.dn : 0), 0);
   const h = TCIN.html({d, pv:'giả', ky:'31/08/2026'}), div = document.createElement('div'); div.innerHTML = h;
   const th = [...div.querySelectorAll('thead td')].map(x=>x.textContent.trim()), col = div.querySelectorAll('colgroup col').length;
   const tr = [...div.querySelectorAll('tbody tr')].filter(x=>x.cells.length===12), tA = tr.find(x=>x.cells[7].textContent.trim()===gia.ma[0]);
   const cong = [...div.querySelectorAll('tr.tcin-cong')].map(x=>[...x.cells].map(c=>c.textContent.trim()));
   const tongDn = d.tong.dn, tongDong = Object.keys(dong).reduce((a, m)=>a+dong[m].dn, 0);
   return {n:ds.length, th, col, A:dong[gia.ma[0]], B:dong[gia.ma[1]], den, tpA:TCIN.tuoi(gia.nsP, den), dnA:dn(gia.ma[0]), dnB:dn(gia.ma[1]),
     tAo:tA ? [...tA.cells].map(c=>c.textContent.trim()) : null, cong, tongDn, tongDong, tvOk:ds.every(t=>{ const R = KHO.tvChuan(t, TC_K) || {tong:0, coNo:0}; return dong[t.ma].tv===(R.tong||0) && dong[t.ma].no===(R.coNo||0); }),
     ngang:MAU_IN.so.tcto.ngang===true, chu:/Tuổi: tuổi tròn đến ngày số liệu/.test(h)}; }, gia);
 ok('bản in 12 cột đúng thứ tự (+ Tuổi TT · Tuổi TP · SĐT tổ phó · Dư nợ tổ), colgroup 12', JSON.stringify(r.th)===JSON.stringify(['STT','Tổ trưởng','Tuổi TT','SĐT tổ trưởng','Tổ phó','Tuổi TP','SĐT tổ phó','Mã tổ','Ấp / Khu phố','TV','Có DN','Dư nợ tổ (đồng)']) && r.col===12, JSON.stringify(r.th)+' '+r.col);
 ok('mẫu in "Danh sách tổ" = A4 NGANG', r.ngang);
 ok('tổ A: tuổi TT theo NGAYSINHTT 15/12/1970 đến 31/08/2026 = 55; tuổi TP theo ngày sinh khách MATP; SĐT tổ phó theo MOBILETP', r.A && r.A.tuoiTT===55 && r.A.tuoiTP===r.tpA && r.tpA!=='' && r.A.sdtPho==='0911111111', JSON.stringify({A:r.A, tpA:r.tpA, den:r.den}));
 ok('tổ B: tuổi TT 46; tổ phó không có mã khách → tuổi TP trống; SĐT tổ phó vẫn có', r.B && r.B.tuoiTT===46 && r.B.tuoiTP==='' && r.B.sdtPho==='0922222222', JSON.stringify(r.B));
 ok('dư nợ tổ = tổng dư nợ gốc thành viên Mẫu 31 cùng kỳ (tổ A, tổ B), > 0', r.A && r.A.dn===r.dnA && r.B.dn===r.dnB && r.dnA>0, JSON.stringify({a:[r.A && r.A.dn, r.dnA], b:[r.B && r.B.dn, r.dnB]}));
 ok('dòng in tổ A: ô tuổi / SĐT / dư nợ (dấu chấm ngăn cách) đúng chỗ', r.tAo && r.tAo[2]==='55' && r.tAo[6]==='0911111111' && r.tAo[11]===r.dnA.toLocaleString('vi-VN').replace(/,/g, '.'), JSON.stringify(r.tAo));
 ok('Cộng điểm có cột dư nợ; tổng dư nợ = tổng các dòng', r.cong.length>0 && r.cong.every(c=>c.length===5 && /^[\d.]+$/.test(c[4])) && r.tongDn===r.tongDong && r.tongDn>0, JSON.stringify({c:r.cong.slice(0, 2), t:r.tongDn, d:r.tongDong}));
 ok('TV / Có DN giữ cách đếm cũ (KHO.tvChuan)', r.tvOk);
 ok('chú thích cuối bảng ghi cách tính tuổi + dư nợ', r.chu);
 /* mở hộp in thật */
 r = await p.evaluate(async()=>{ TCIN.mo(); await new Promise(z=>setTimeout(z, 800)); const h = document.getElementById('hop'); const kq = {mo:!!h && h.classList.contains('hien'), tit:h ? (h.querySelector('.hop-tit')||{}).textContent : ''}; try{dongHop()}catch(e){} return kq; });
 ok('🖨 In DS tổ mở hộp xem trước không lỗi', r.mo && /Danh sách tổ/.test(r.tit||''), JSON.stringify(r));
 o.forEach(x=>console.log(x)); if(loi.length) console.log('LỖI TRANG:', loi.slice(0,3).join(' | '));
 const sai = o.filter(x=>x.startsWith('✗')).length + (loi.length ? 1 : 0); console.log(sai ? '✗ '+sai+' sai' : '✓ t463 đạt hết');
 await b.close(); process.exit(sai ? 1 : 0);
})();
