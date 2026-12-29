// t443 (3.628 — DONG_BO_CHUAN_0512 Đ4 Đ5 Đ6 Đ7 + nhật ký đồng bộ): 3 máy giả + Drive giả, dữ liệu GIẢ.
//   Đ4 ma trận chốt: 2 máy chốt cùng dấu nguồn → 1 file MT_ + 1 sổ trên Drive · Đ5 trùng tên → mọi máy chọn bản tạo sớm nhất ·
//   Đ6 mất mạng: ghi đè sổ chung không xếp hàng (tạo file mới vẫn xếp) · Đ7 lỗi lặp → giãn · nhật ký đồng bộ ở 💾 Sao lưu.
const { chromium } = require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
const path=require('path');
const o=[]; const ok=(t,d,c)=>o.push((d?'✓ ':'✗ ')+t+(c!==undefined&&!d?' — '+c:''));
const moMay = (b, drive, loi)=>async()=>{ const ctx = await b.newContext(); await ctx.route(/googleapis\.com\/(upload\/)?drive/, drive.xuLy);
   const p = await ctx.newPage(); p.on('pageerror',e=>loi.push(e.message)); await p.route(/accounts\.google|apis\.google/, r=>r.abort()); await require('./tv.js')(p);
   await p.goto('file://'+path.resolve(__dirname,'..','index.html')); await p.waitForTimeout(1500);
   await p.evaluate(async()=>{ await xongTV; try{dongHop()}catch(e){} window.coTheNoiDrive=()=>true; DR.sanSang=true; DR.online=true; DR.token='x'; DR.hetHan=Date.now()+36e5; D.cauHinh.thumuc='Tủ hồ sơ'; window.SL_KHONG_TU_KIEM=1; window.canToken=()=>Promise.resolve(true); }); return p; };
const chot = (p, dau)=>p.evaluate(async(dau)=>{ await MTT.napSo(); const th = '2026-08'; await luuFile('mtt_'+th, {v:1, thang:th, luc:new Date().toISOString(), dau:dau, tong:{dn:1}, mon:{n:0, cot:{}}, to:{n:0, cot:{}}, diem:{n:0, cot:{}}});
   MTT.SO[th] = {luc:new Date().toISOString(), dau:dau, tong:{dn:1}, n:{mon:0, to:0, diem:0}, id:''}; await MTT.day(th); return MTT.SO[th].id; }, dau);
(async()=>{ const b=await chromium.launch(); const loi=[];
 const drive=require('./fakedrive.js')(), mo=moMay(b, drive, loi);
 const dem = re=>Object.values(drive.F).filter(f=>!f.trashed && re.test(f.name));
 const A = await mo(), B = await mo();
 /* Đ4 */
 const idA = await chot(A, 'NGUON1'); const idB = await chot(B, 'NGUON1');
 ok('Đ4: 2 máy chốt cùng tháng cùng dấu nguồn → 1 file MT_ + 1 ma_tran_so.json, máy sau dùng bản máy trước', dem(/^MT_2026-08/).length===1 && dem(/^ma_tran_so\.json$/).length===1 && idA && idA===idB, dem(/^MT_/).length+' '+dem(/^ma_tran_so/).length+' '+idA+'/'+idB);
 const C = await mo(); const idC = await chot(C, 'NGUON2');
 ok('Đ4: máy chốt từ nguồn khác → ghi đè đúng file đó (không tạo bản thứ 2)', dem(/^MT_2026-08/).length===1 && idC===idA, dem(/^MT_/).length+' '+idC);
 /* Đ5 */
 const d5 = await A.evaluate(async()=>{ const id = await baoDamDuong(D.cauHinh.thumuc+'/_Hệ thống/thu_d5'); const a = await ghiJSONLenDrive('trung.json', id, {n:1}, null); await new Promise(z=>setTimeout(z, 20)); const b2 = await ghiJSONLenDrive('trung.json', id, {n:2}, null);
   const f = await timFileTrong('trung.json', id); return {a:a.id, b:b2.id, chon:f && f.id}; });
 const d5b = await B.evaluate(async()=>{ const id = await baoDamDuong(D.cauHinh.thumuc+'/_Hệ thống/thu_d5'); const f = await timFileTrong('trung.json', id); return f && f.id; });
 ok('Đ5: 2 file trùng tên → cả 2 máy cùng chọn bản tạo sớm nhất', d5.chon===d5.a && d5b===d5.a, JSON.stringify(d5)+' '+d5b);
 /* Đ6 */
 const d6 = await A.evaluate(async()=>{ const id = await baoDamDuong(D.cauHinh.thumuc+'/_Hệ thống/thu_d5'); const f = await timFileTrong('trung.json', id);
   DR.online = false; let loiGhi = ''; try{ await ghiJSONLenDrive('trung.json', id, {n:3}, {id:f.id}); }catch(e){ loiGhi = String(e.message); }
   const n1 = DR.hangCho.length; const p = ghiJSONLenDrive('moi.json', id, {n:4}, null); const n2 = DR.hangCho.length; DR.hangCho.length = 0; DR.online = true; return {loiGhi, n1, n2}; });
 ok('Đ6: mất mạng — ghi đè sổ chung báo lỗi (không xếp hàng), tạo file mới vẫn xếp hàng', /Mất mạng/.test(d6.loiGhi) && d6.n1===0 && d6.n2===1, JSON.stringify(d6));
 /* Đ7 */
 const d7 = await A.evaluate(async()=>{ const g = [DBN.gian(1), DBN.gian(2), DBN.gian(3), DBN.gian(12)];
   DBN.dangKy('thu', {chup:()=>({}), ap:()=>{}}); const goc = window.goiDrive; window.goiDrive = ()=>Promise.reject(new Error('Drive giả lỗi'));
   const r = []; for(let i=0;i<3;i++){ try{ await DBN.dong('thu', 'TM'); r.push('ok'); }catch(e){ r.push(/giãn/.test(e.message) ? 'gian' : 'loi'); } }
   window.goiDrive = goc; return {g, r}; });
 ok('Đ7: lỗi lặp → giãn 0 / 30 s / 1 phút … tối đa 30 phút; lỗi lần 2 trở đi chặn lượt kế', d7.g.join()==='0,30000,60000,1800000' && d7.r.join()==='loi,loi,gian', JSON.stringify(d7));
 /* đổi thư mục Drive → trạng thái nhật ký khởi đầu lại (sự cố 09/10: chạy với thư mục khác rồi quay về) */
 const tm = await A.evaluate(async()=>{ DBN.dangKy('tm', {chup:()=>({x:1}), ap:()=>{}}); let t = await DBN.ganTM('tm', 'TM1'); await DBN.khoiDau('tm', {x:1}); t.tem.x = 'a|b';
   const t2 = await DBN.ganTM('tm', 'TM1'); const giu = !!t2.goc && t2.tem.x==='a|b'; const t3 = await DBN.ganTM('tm', 'TM2'); return {giu, moi:!t3.goc && !Object.keys(t3.tem).length && t3.tm==='TM2'}; });
 ok('đổi thư mục Drive → trạng thái nhật ký khởi đầu lại; cùng thư mục thì giữ', tm.giu && tm.moi, JSON.stringify(tm));
 /* nhật ký đồng bộ */
 const nk = await A.evaluate(()=>{ const a = DBN.nk(); return {n:a.length, coLoi:a.some(x=>/Drive giả lỗi/.test(x.e)), html:/Nhật ký đồng bộ theo thứ tự/.test(kbSaoLuuHTML())}; });
 ok('nhật ký đồng bộ ghi lượt lỗi + hiện ở 💾 Sao lưu', nk.n>=1 && nk.coLoi && nk.html, JSON.stringify(nk));
 o.forEach(x=>console.log(x)); if(loi.length) console.log('LỖI TRANG:', loi.slice(0,3).join(' | '));
 const sai = o.filter(x=>x.startsWith('✗')).length + (loi.length ? 1 : 0); console.log(sai ? '✗ '+sai+' sai' : '✓ t443 đạt hết');
 await b.close(); process.exit(sai ? 1 : 0); })();
