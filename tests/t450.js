// t450 (3.638 — anh 08/12 "theo dõi 1 hộ vay trong năm: diễn biến dư nợ theo tháng, TK 105 vào ra, CK trả gốc hay trả lãi, thu lãi từ tiền mặt hay từ TK 105"): HNAM (js/99l) + MTT.lichSu (js/99k).
//   ① tính (dữ liệu GIẢ nhiều tháng): chuyển vào / ra 105, suy luận trả bằng gì, thu lãi < phải thu, tháng thiếu, dư nợ tăng giảm, ma trận từng món, tổng năm
//   ② thật trên bộ GIẢ gianho31: chốt tháng → lịch sử 1 khách khớp báo cáo 1 tháng (KHO.hoVayKH): dư nợ, trả lãi, trả gốc, lãi phải thu, số dư 105 Mẫu 31
//   ③ hộp: 3 bảng + ngày vay ở đầu + tháng chưa có số liệu · In (khuôn chung) · Excel 3 sheet · nút ở thẻ khách.
const { chromium } = require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
const fs=require('fs'), path=require('path'), G=path.resolve(__dirname,'..');
const o=[]; const ok=(t,d,c)=>o.push((d?'✓ ':'✗ ')+t+(c!==undefined&&!d?' — '+c:''));
(async()=>{ const b=await chromium.launch(); const loi=[]; const p = await (await b.newContext({viewport:{width:1366, height:800}})).newPage(); p.on('pageerror', e=>loi.push(e.message));
 await p.route(/accounts\.google|apis\.google/, r=>r.abort()); await require('./tv.js')(p); await p.goto('file://'+G+'/index.html'); await p.waitForTimeout(1500);
 const r1 = await p.evaluate(async()=>{ await xongTV; try{dongHop()}catch(e){}
   const m = (th, rows)=>({thang:th, co:true, mon:rows}), r = (o)=>Object.assign({kh:'K1', ku:'KU1', ct:'HN', dn:10e6, th:10e6, qh:0, kn:0, tnTH:0, tnQH:0, tnK:0, c_thu_lai_th_thang:0, c_thu_lai_qh_thang:0, c_lai_dt_trong_thang:0, nv:'2024-03-15', dhg:'2027-03-15', mucVay:10e6, gnT:0, mc_t105:0}, o);
   const ds = [m('2025-12', [r({mc_t105:1e6})]),
     m('2026-01', [r({mc_t105:7e5, c_thu_lai_th_thang:3e5, c_lai_dt_trong_thang:3e5})]),          /* trích từ số dư: 1tr → 0,7tr, trả lãi 0,3tr */
     m('2026-02', [r({mc_t105:7e5, c_thu_lai_th_thang:2e5, c_lai_dt_trong_thang:3e5})]),          /* chuyển vào 0,2tr rồi trích; thu < phải thu */
     m('2026-03', [r({mc_t105:2e5, dn:9e6, th:9e6, tnTH:1e6, c_thu_lai_th_thang:0})]),               /* số dư giảm 0,5tr, trả gốc 1tr → chuyển vào 0,5tr */
     {thang:'2026-04', co:false, mon:[]},                                                          /* chưa có số liệu */
     m('2026-05', [r({mc_t105:0, dn:9e6, th:9e6, c_thu_lai_th_thang:1e5})]),                       /* thiếu số dư đầu tháng */
     m('2026-06', [r({mc_t105:0, dn:9e6, th:9e6, c_thu_lai_th_thang:1e5})]),                       /* 105 trống → tiền mặt */
     m('2026-07', [r({mc_t105:1e6, dn:9e6, th:9e6}), r({ku:'KU2', ct:'GQVL', dn:5e6, th:5e6, gnT:5e6, nv:'2026-07-10', mucVay:5e6})]),   /* vay món 2 */
     m('2026-08', [r({mc_t105:2e5, dn:9e6, th:9e6}), r({ku:'KU2', ct:'GQVL', dn:5e6, th:5e6, nv:'2026-07-10'})]),   /* rút 0,8tr ra ngoài */
     m('2026-09', [r({mc_t105:2e5, dn:0, th:0, tnTH:9e6}), r({ku:'KU2', ct:'GQVL', dn:5e6, th:0, qh:5e6, nv:'2026-07-10'})]),
     m('2026-10', [r({ku:'KU2', ct:'GQVL', dn:5e6, th:0, qh:5e6, nv:'2026-07-10', mc_t105:2e5})]),
     m('2026-11', []), m('2026-12', [])].map(x=>Object.assign({}, x, {mon:x.mon.map(y=>Object.assign({}, y))}));
   const X = HNAM.tinh(ds), t = X.thang;
   return {t1:[t[0].vao, t[0].nguon], t2:[t[1].vao, t[1].nguon, t[1].thieu], t3:[t[2].vao, t[2].tangDN], t4:t[3].co, t5:t[4].nguon, t6:t[5].nguon, t7:[t[6].gn, t[6].dn, t[6].tangDN], t8:[t[7].ra], t9:[t[8].qh, t[8].thuGoc],
     t11:[t[10].co, t[10].dn, t[10].t105], mon:X.mon.map(m=>m.ku+':'+m.nv+':'+Object.keys(m.dn).join('/')), tong:X.tong, html:/chưa có số liệu/.test(HNAM.html(X)) && /vay 15\/03\/2024/.test(HNAM.html(X)) }; });
 ok('① tháng 1: số dư đủ, giảm đúng số trả lãi → "🏦 trích từ số dư 105", chuyển vào 0', r1.t1[0]===0 && /trích từ số dư/.test(r1.t1[1]), JSON.stringify(r1.t1));
 ok('① tháng 2: số dư không giảm mà vẫn trả lãi → chuyển vào 0,2 tr "chuyển vào rồi trích (hoặc tiền mặt)" + 🟠 thu lãi < phải thu', r1.t2[0]===2e5 && /chuyển vào rồi trích/.test(r1.t2[1]) && r1.t2[2]===true, JSON.stringify(r1.t2));
 ok('① tháng 3: trả gốc 1 tr, số dư giảm 0,5 tr → chuyển vào 0,5 tr; dư nợ giảm 1 tr', r1.t3[0]===5e5 && r1.t3[1]===-1e6, JSON.stringify(r1.t3));
 ok('① tháng chưa nạp → "chưa có số liệu"; tháng sau đó "thiếu số dư đầu tháng"; TK 105 trống → "💵? tiền mặt"', r1.t4===false && /thiếu số dư đầu tháng/.test(r1.t5) && /tiền mặt/.test(r1.t6), JSON.stringify([r1.t4, r1.t5, r1.t6]));
 ok('① tháng 7 vay món mới (giải ngân 5 tr, dư nợ +5 tr) · tháng 8 rút 0,8 tr ra ngoài · tháng 9 quá hạn 5 tr, thu gốc 9 tr · tháng 11 không còn món → dư nợ 0', r1.t7.join()==='5000000,14000000,5000000' && r1.t8[0]===8e5 && r1.t9.join()==='5000000,9000000' && r1.t11.join()==='true,0,0', JSON.stringify([r1.t7, r1.t8, r1.t9, r1.t11]));
 ok('① từng món: ngày vay, các tháng có dư nợ; đầu bảng ghi "vay 15/03/2024"; tổng năm trả lãi / gốc / giải ngân', r1.mon.join('|')==='KU1:2024-03-15:0/1/2/4/5/6/7/8|KU2:2026-07-10:6/7/8/9' && r1.html && r1.tong.thuLai===7e5 && r1.tong.thuGoc===10e6 && r1.tong.gn===5e6, JSON.stringify({mon:r1.mon, tong:r1.tong}));
 /* ② thật trên bộ giả gianho31 */
 const dir = path.join(__dirname,'gianho31'); const files = fs.readdirSync(dir).map(n=>({n, b:fs.readFileSync(path.join(dir,n)).toString('base64')}));
 const r2 = await p.evaluate(async(files)=>{ window.SL_KHONG_TU_KIEM = 1;
   for(const f of files){ const s=atob(f.b), u=new Uint8Array(s.length); for(let i=0;i<s.length;i++) u[i]=s.charCodeAt(i); const kq = await slDocFile(new File([u], f.n)); if(!kq.loi && kq.ky) try{ await slGhi(kq); }catch(e){} }
   const e31 = KHO.dsBang('hstd').filter(e=>String(e.ky).length===7).sort((a, c)=>a.ky<c.ky ? 1 : -1)[0]; const th = String(e31.ky); const K = await KHO.nap(th); KHO.datKy(K);
   const goc = kcGoc(K.B).filter(o=>o.ku && o.kh && o.dn>0 && slSo(o.c_thu_lai_th_thang)>0); const kh = (goc[0] || kcGoc(K.B).find(o=>o.ku && o.kh && o.dn>0)).kh;
   const x = KHO.hoVayKH(kh); MTT.coTheChot = z=>z===th;   /* chỉ tháng có Mẫu 31 giả (bộ giả chưa Đạt kiểm tra kỳ) */
   const ls = await MTT.lichSu(th.slice(0, 4), kh), X = HNAM.tinh(ls), t = X.thang.find(z=>z.thang===th);
   return {th, kh, co:t && t.co, dn:[t && t.dn, x.dn], lai:[t && t.thuLai, x.tinh.traLai], goc:[t && t.thuGoc, x.tinh.traGoc], ldt:[t && t.laiDT, x.laiDT], t105:[t && t.t105, x.t31], soThang:X.coThang}; }, files);
 ok('② bộ giả gianho31: chốt tháng → lịch sử 1 khách khớp báo cáo 1 tháng (dư nợ, trả lãi, trả gốc, lãi phải thu, số dư 105 Mẫu 31)', r2.co && r2.dn[0]===r2.dn[1] && r2.lai[0]===r2.lai[1] && r2.goc[0]===r2.goc[1] && r2.ldt[0]===r2.ldt[1] && r2.t105[0]===r2.t105[1] && r2.soThang>=1, JSON.stringify(r2));
 /* ③ hộp + in + excel + nút thẻ khách */
 const r3 = await p.evaluate(async(kh)=>{ await HNAM.mo(kh); await new Promise(z=>setTimeout(z, 300)); const h = document.getElementById('hop-in'); const bang = h.querySelectorAll('table.hn-bang').length;
   const inH = HNAM.inHTML(), A = HNAM.aoa(HNAM.X); dongHop();
   return {bang, thieu:/chưa có số liệu/.test(h.textContent), tit:/Theo dõi hộ vay cả năm/.test(h.textContent), in:/THEO DÕI HỘ VAY NĂM/.test(inH) && /<\/body>/.test(inH), xl:[A.tk105.length, A.duNo.length, A.mon[0].length]}; }, r2.kh);
 ok('③ hộp 3 bảng (TK 105 · dư nợ · từng món), tháng chưa nạp ghi "chưa có số liệu"; In khuôn chung; Excel 3 sheet (13 + 13 dòng)', r3.bang===3 && r3.thieu && r3.tit && r3.in && r3.xl[0]===14 && r3.xl[1]===13 && r3.xl[2]===17, JSON.stringify(r3));
 /* ④ báo cáo Sao kê TK 105 trong khung xem: gạch chân ô Mã KH, bấm → mở (mã báo cáo không đổi — t276) */
 const r4 = await p.evaluate(async()=>{ let mo = ''; const g = HNAM.mo; HNAM.mo = kh=>{ mo = kh; };
   const f = document.createElement('iframe'); document.body.appendChild(f); await new Promise(z=>{ f.onload = z; f.srcdoc = '<h2>SAO KÊ BIẾN ĐỘNG TK 105 — KHÁCH CHUYỂN VÀO</h2><table><tbody><tr><td>1</td><td>4800000099</td><td>Giả</td></tr></tbody></table>'; });
   await new Promise(z=>setTimeout(z, 50)); const td = f.contentDocument.querySelector('td[data-hnam]'); if(td) td.click(); HNAM.mo = g; f.remove(); return {gach:!!td && td.style.textDecoration==='underline', mo}; });
 ok('④ báo cáo Sao kê TK 105 (khung xem): ô Mã KH gạch chân, bấm → mở theo dõi cả năm', r4.gach && r4.mo==='4800000099', JSON.stringify(r4));
 /* ⑤ 3.640 (anh 11/12 "chưa ra số liệu"): máy này mất bản chốt + sổ thiếu tháng → nhận mã file từ sổ Drive, tải về; tháng thiếu ghi rõ lý do */
 const r5 = await p.evaluate(async(a)=>{ const th = a.th, kh = a.kh, nam = th.slice(0, 4), obj = await docFile('mtt_'+th), z = await slGZ(JSON.stringify(obj, slJsonThay));   /* 3.657: như MTT.day (bản máy dạng gọn) */
   await xoaFile('mtt_'+th); delete MTT.SO[th]; MTT.coTheChot = ()=>false; const t0 = nam+'-01';
   window.coTheNoiDrive = ()=>true; DR.sanSang = true; window.baoDamDuong = ()=>Promise.resolve('tm'); window.timFileTrong = ()=>Promise.resolve({id:'so'});
   window.goiDrive = ()=>Promise.resolve({[th]:{id:'fid', dau:'khac'}, [t0]:{id:'hong', dau:'x'}, _id:'so'});
   window.slTaiBlob = id=>id==='fid' ? Promise.resolve(z.blob) : Promise.reject(new Error('HTTP 404'));
   const ls = await MTT.lichSu(nam, kh), X = HNAM.tinh(ls), t = X.thang.find(x=>x.thang===th), t1 = X.thang.find(x=>x.thang===t0), khac = X.thang.find(x=>!x.co && x.thang!==t0);
   await HNAM.mo(kh); await new Promise(z=>setTimeout(z, 300)); const txt = document.getElementById('hop-in').textContent; dongHop();
   return {lyTh:t && t.ly, co:t && t.co, dn:t && t.dn, lyHong:t1 && t1.ly, lyKhac:khac && khac.ly, hien:/không tải được bản chốt/.test(txt) && /chưa nạp Mẫu 31 chốt tháng này/.test(txt)}; }, r2);
 ok('⑤ máy mất bản chốt, sổ thiếu tháng → nhận mã file từ sổ Drive, tải về có số liệu; tháng tải lỗi / chưa nạp ghi rõ lý do trong bảng', r5.co && r5.dn===r2.dn[0] && /không tải được bản chốt.*404/.test(r5.lyHong) && /chưa nạp Mẫu 31/.test(r5.lyKhac) && r5.hien, JSON.stringify(r5));
 /* ⑥ 3.641 (anh 11/12 "em nên tự chạy"): tháng có Mẫu 31 chưa Kiểm tra kỳ → tự chạy Kiểm tra (hàm Nạp & KT, chế độ ngầm) trước khi xét chốt; đã kiểm thì không kiểm lại; chưa Đạt ghi lý do */
 const r6 = await p.evaluate(async(a)=>{ const th = a.th, nam = th.slice(0, 4), goi = [], g0 = slKiemTra; window.slKiemTra = (k, im)=>{ goi.push(k+':'+im); return g0(k, im); };
   delete SLM.kt[th]; const truoc = !!slDanhGia(th).daKiem; await MTT.lichSu(nam, a.kh); const sau = !!slDanhGia(th).daKiem, lan1 = goi.slice();
   await MTT.lichSu(nam, a.kh); const lan2 = goi.length - lan1.length; window.slKiemTra = g0;
   const cu = MTT.coTheChot; MTT.coTheChot = ()=>false; const ly = MTT.lyDo(th, ''); MTT.coTheChot = cu;
   return {truoc, sau, lan1, lan2, ly}; }, r2);
 ok('⑥ tháng có Mẫu 31 chưa kiểm → tự Kiểm tra kỳ (ngầm) rồi mới xét chốt; lần sau không kiểm lại; tháng chưa Đạt ghi "Kiểm tra kỳ chưa Đạt: …"', !r6.truoc && r6.sau && r6.lan1.join()===r2.th+':true' && r6.lan2===0 && /^Kiểm tra kỳ chưa Đạt: .+ — chưa chốt ma trận$/.test(r6.ly), JSON.stringify(r6));
 o.forEach(x=>console.log(x)); if(loi.length) console.log('LỖI TRANG:', loi.slice(0,3).join(' | '));
 const sai = o.filter(x=>x.startsWith('✗')).length + (loi.length ? 1 : 0); console.log(sai ? '✗ '+sai+' sai' : '✓ t450 đạt hết');
 await b.close(); process.exit(sai ? 1 : 0); })();
