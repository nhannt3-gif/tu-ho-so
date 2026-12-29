// t492 (3.695 — anh 26/12 "rà lại xem tất cả ghi chú cũ ghi ở đâu cho hiện ra lại") — dữ liệu GIẢ. Hôm nay › GCTC (js/04b8):
//   ① 📜 Tất cả ghi chú: mọi mẩu mọi ngày (dòng, Note, họp, ghi chép cũ), nhóm ngày mới trước, tìm chữ (bỏ dấu), bấm → mở đúng ngày
//   ② ♻ Tìm ghi chú đã mất: mẩu có ở nguồn còn giữ mà máy không còn → liệt kê (mẩu anh đã xóa bỏ tích sẵn), Lấy lại → về đúng ngày, bỏ dấu xóa, không trùng
//   ③ Sao lưu đầu ngày mang ghi chú; 🛟 so sánh đếm ghi chú thiếu (không tính mẩu đã xóa) → Lấy lại thêm mẩu thiếu
const { chromium } = require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
const path=require('path'), G=path.resolve(__dirname,'..');
const o=[]; const ok=(t,d,c)=>o.push((d?'✓ ':'✗ ')+t+(c!==undefined&&!d?' — '+c:''));
(async()=>{ const b=await chromium.launch(); const loi=[]; const p = await (await b.newContext({viewport:{width:1366, height:800}})).newPage(); p.on('pageerror', e=>loi.push(e.message));
 await p.route(/accounts\.google|apis\.google/, r=>r.abort()); await require('./tv.js')(p); await p.goto('file://'+G+'/index.html'); await p.waitForTimeout(1500);
 const r = await p.evaluate(async()=>{ await xongTV; try{dongHop()}catch(e){}
   const w = ms=>new Promise(k=>setTimeout(k, ms)), out = {}, hn = lcISO(nay()), t = new Date().toISOString(), d = n=>lcCong(hn, -n);
   const L = ntData(); L.note = []; L.noteXoa = []; L.nhatKy = {}; ntDatChe('don');
   L.note.push({id:'g1', ngay:d(100), nd:'Đi xã Giả Một kiểm sổ', mau:'trang', kieu:'dong', xong:'', taoLuc:t, suaLuc:t},
     {id:'g2', ngay:d(5), nd:'Gọi tổ trưởng giả', mau:'vang', ghim:false, taoLuc:t, suaLuc:t},
     {id:'g3', ngay:d(5), kieu:'hop', nd:'Giao ban giả', mau:'trang', hop:{loai:'Giao ban', chuTri:'Giám đốc giả', kl:[{id:'k', nd:'kết luận giả'}]}, taoLuc:t, suaLuc:t});
   L.nhatKy[d(200)] = {text:'ghi chép kiểu cũ giả', suaLuc:t};
   doiNgan(0); await w(200); LICH.chon = hn; veLich(); await w(150);
   const nut = document.querySelector('#nhat-ky [data-lenh="gctc.mo"]'); out.nut = !!nut; if(nut) nut.click(); await w(150);
   const dsNgay = ()=>[...document.querySelectorAll('#gctc-ds .gctc-ngay')].map(e=>e.getAttribute('data-v'));
   out.ngay = dsNgay().join(',') === [d(5), d(100), d(200)].join(',');
   out.dem = (document.querySelector('#gctc-ds .gctc-dem') || {}).textContent;
   out.hop = /Giám đốc giả.*kết luận giả/.test(document.getElementById('gctc-ds').textContent);
   const tim = document.getElementById('gctc-tim'); tim.value = 'di xa gia'; tim.dispatchEvent(new Event('input', {bubbles:true})); await w(50);
   out.tim = dsNgay().join(',')===d(100);
   document.querySelector('#gctc-ds .gctc-dong').click(); await w(150);
   out.mo = [LICH.chon===d(100), !document.getElementById('hop').classList.contains('hien')].join('|');
   /* ② */
   L.noteXoa.push({id:'m2', luc:t});
   const SL = {lich:{note:[{id:'m1', ngay:d(20), nd:'mẩu mất giả', kieu:'dong', xong:'', taoLuc:t, suaLuc:t}, {id:'m2', ngay:d(21), nd:'mẩu anh đã xóa', kieu:'dong', taoLuc:t, suaLuc:t},
     {id:'g2', ngay:d(5), nd:'Gọi tổ trưởng giả', taoLuc:t, suaLuc:t}, {id:'m3', ngay:d(22), nd:'   ', taoLuc:t, suaLuc:t}]}};
   const s0 = [window.dsSaoLuuMay, window.docSaoLuu, window.dsSaoLuuDrive];
   window.dsSaoLuuMay = ()=>Promise.resolve([{khoa:'saoluu_gia', ngay:d(1), noi:'may'}]); window.docSaoLuu = ()=>Promise.resolve(SL);
   GCTC.mo(); await w(100); await GCTC.timMat(); await w(100);
   const lb = [...document.querySelectorAll('#gctc-ds label.gctc-dong input')].map(i=>i.getAttribute('data-v')+(i.checked ? '+' : '-'));
   out.mat = lb.join(',');
   out.nguon = /Bản sao lưu trong máy — 4 mẩu, 2 không còn/.test((document.querySelector('#gctc-ds .gctc-nguon') || {}).textContent);
   document.querySelector('#gctc-ds [data-lenh="gctc.layLai"]').click(); await w(150);
   const m1 = L.note.find(m=>m.id==='m1');
   out.lay = [!!m1 && m1.ngay===d(20), !L.note.find(m=>m.id==='m2'), L.note.filter(m=>m.id==='g2').length, L.noteXoa.some(x=>x.id==='m2')].join('|');
   dongHop();
   /* ③ */
   const ghi = {}; const lf0 = window.luuFile; window.luuFile = (k, v)=>{ ghi[k] = v; return Promise.resolve(); };
   D.cauHinh.saoLuuNgay = ''; window.dsSaoLuuMay = s0[0]; D.vanBan = [{id:'vb1', nhom:'vanBan', soHieu:'1/GIA', tenMoi:'gia.pdf'}]; await saoLuuTrongMay(); window.luuFile = lf0;
   const kh = Object.keys(ghi).find(k=>/^saoluu_/.test(k)), j = kh ? JSON.parse(ghi[kh]) : null;
   out.sl = !!(j && j.lich && j.lich.note && j.lich.note.some(m=>m.id==='m1'));
   const j2 = {vanBan:[], lich:{note:[{id:'s1', ngay:d(9), nd:'mẩu trong bản sao lưu', kieu:'dong', taoLuc:t, suaLuc:t}, {id:'m2', ngay:d(21), nd:'mẩu anh đã xóa', taoLuc:t, suaLuc:t}]}};
   const th = mucThieuTuSaoLuu(j2); out.th = th.ghiHN.map(m=>m.id).join(',');
   SL_CHON = {j:j2, ngay:d(1), noi:'may'}; layLaiSaoLuu(); await w(100);
   out.layLaiSL = [!!L.note.find(m=>m.id==='s1' && m.ngay===d(9)), !L.note.find(m=>m.id==='m2')].join('|');
   /* ⑤ 3.696 📥 Gom về hôm nay: mọi mẩu ngày trước (cả việc đã xong, họp, ghi chép chung) → hôm nay, tuNgay; ghi chép chung tách dòng giữ mẩu gốc; ↶ hoàn tác; ↩ trả về */
   L.note = [{id:'a1', ngay:d(3), nd:'việc đã xong giả', kieu:'dong', xong:t, taoLuc:t, suaLuc:t}, {id:'a2', ngay:d(400), nd:'note giả', mau:'vang', taoLuc:t, suaLuc:t},
     {id:'a3', ngay:d(9), kieu:'hop', nd:'họp giả', hop:{loai:'Giao ban', kl:[]}, taoLuc:t, suaLuc:t}, {id:'a4', ngay:d(12), nd:'dòng một\ndòng hai', chung:true, mau:'trang', taoLuc:t, suaLuc:t},
     {id:'a5', ngay:hn, nd:'việc hôm nay', kieu:'dong', xong:'', thuTu:0, taoLuc:t, suaLuc:t}]; L.noteXoa = []; L.nhatKy = {};
   GCTC.mo(); await w(80); document.querySelector('#hop [data-lenh="gctc.hoiGom"]').click(); await w(100); document.querySelector('#hop [data-lenh="f06.hoiOK"]').click(); await w(200);
   const a4 = L.note.find(m=>m.id==='a4');
   out.gom = [L.note.every(m=>m.ngay===hn), L.note.length, ['a1','a2','a3'].map(id=>L.note.find(m=>m.id===id).tuNgay).join(',')===[d(3), d(400), d(9)].join(','),
     a4.kieu==='dong' && a4.nd==='dòng một' && !a4.chung && a4.tuNgay===d(12), L.note.some(m=>m.nd==='dòng hai' && m.tuNgay===d(12)), L.noteXoa.length, !L.note.find(m=>m.id==='a5').tuNgay].join('|');
   out.chuTu = [...document.querySelectorAll('#nhat-ky .dong-tu, #nhat-ky .nt-ngay')].length>0;
   hoanTac(); await w(100);
   out.ht = [L.note.find(m=>m.id==='a2').ngay===d(400), L.note.find(m=>m.id==='a4').chung===true && L.note.find(m=>m.id==='a4').nd==='dòng một\ndòng hai', L.note.length].join('|');
   GCTC.gom(); GCTC.mo(); await w(80); const tv = document.querySelector('#hop [data-lenh="gctc.traVe"]'); out.coTv = !!tv; if(tv){ tv.click(); await w(100); document.querySelector('#hop [data-lenh="f06.hoiOK"]').click(); await w(150); }
   out.tv = [L.note.find(m=>m.id==='a3').ngay===d(9), L.note.find(m=>m.id==='a1').ngay===d(3), !L.note.find(m=>m.id==='a1').gom].join('|');
   /* ④ nguồn trên Drive (giả): lich.json + phiên bản cũ · file thay đổi đồng bộ lịch */
   const g0 = [window.coTheNoiDrive, window.baoDamDuong, window.timFileTrong, window.goiDrive, window.dsSaoLuuDrive, DR.sanSang];
   window.coTheNoiDrive = ()=>true; DR.sanSang = true; window.baoDamDuong = d0=>Promise.resolve(/lich$/.test(d0) ? 'tmLich' : 'tmHe'); window.timFileTrong = ()=>Promise.resolve({id:'fL'});
   window.dsSaoLuuDrive = ()=>Promise.resolve([]); window.docSaoLuu = ()=>Promise.resolve(null); window.dsSaoLuuMay = ()=>Promise.resolve([]);
   window.goiDrive = u=>Promise.resolve(/fL\/revisions\?/.test(u) ? {revisions:[{id:'r1'}]} : /fL\/revisions\/r1/.test(u) ? {note:[{id:'d1', ngay:d(40), nd:'mẩu ở phiên bản cũ lich.json', taoLuc:t, suaLuc:t}]}
     : /fL\?alt/.test(u) ? {note:[]} : /in%20parents|in parents/.test(decodeURIComponent(u)) ? {files:[{id:'td1', name:'td_lc_gia.json'}]}
     : /td1/.test(u) ? {muc:{'n|d2':{id:'d2', ngay:d(41), nd:'mẩu ở file thay đổi', taoLuc:t, suaLuc:t}, 'v|x':{id:'x'}}} : {});
   GCTC.mo(); await w(50); const K = await GCTC.timMat(); dongHop();
   out.dr = K.ds.map(x=>x.m.id).sort().join(',')+'|'+K.drive;
   [window.coTheNoiDrive, window.baoDamDuong, window.timFileTrong, window.goiDrive, window.dsSaoLuuDrive] = g0; DR.sanSang = g0[5];
   window.docSaoLuu = s0[1]; window.dsSaoLuuMay = s0[0];
   return out; });
 ok('① nút 📜 ở tiêu đề sổ ghi chép · mở danh sách mọi ngày (mới trước) gồm Note, họp (chủ trì, kết luận), ghi chép cũ', r.nut && r.ngay && r.hop && /4 ghi chú · 3 ngày/.test(r.dem||''), JSON.stringify(r));
 ok('① tìm chữ không dấu → đúng ngày · bấm dòng → đóng hộp, mở đúng ngày đó', r.tim && r.mo==='true|true', r.tim+' '+r.mo);
 ok('② ♻ Tìm ghi chú đã mất: liệt kê mẩu không còn (mẩu anh đã xóa bỏ tích sẵn, mẩu trống / đang có bỏ qua), ghi nguồn đã quét', r.mat==='m1+,m2-' && r.nguon, r.mat+' '+r.nguon);
 ok('② Lấy lại → mẩu về đúng ngày cũ; mẩu không tích không lấy (dấu xóa giữ); không trùng mẩu đang có', r.lay==='true|true|1|true', r.lay);
 ok('③ bản sao lưu đầu ngày trong máy mang theo ghi chú Hôm nay', r.sl, r.sl);
 ok('③ 🛟 so sánh: đếm ghi chú thiếu (không tính mẩu anh đã xóa) · Lấy lại thêm về đúng ngày', r.th==='s1' && r.layLaiSL==='true|true', r.th+' '+r.layLaiSL);
 ok('⑤ 3.696 📥 Gom về hôm nay: mọi mẩu ngày trước (việc đã xong, Note quá 1 năm, họp, ghi chép chung tách dòng) → hôm nay, giữ ngày gốc, không xóa mẩu nào', r.gom==='true|6|true|true|true|0|true', r.gom);
 ok('⑤ ↶ hoàn tác về đúng ngày cũ (ghi chép chung về nguyên khối) · 📜 › ↩ Trả về ngày cũ', r.ht==='true|true|5' && r.coTv && r.tv==='true|true|true', r.ht+' '+r.coTv+' '+r.tv);
 ok('④ quét Drive: phiên bản cũ của lich.json + file thay đổi đồng bộ lịch (chỉ mẩu ghi chú)', r.dr==='d1,d2|true', r.dr);
 o.forEach(x=>console.log(x)); if(loi.length) console.log('LỖI TRANG:', loi.slice(0,3).join(' | '));
 const sai = o.filter(x=>x.startsWith('✗')).length + (loi.length ? 1 : 0); console.log(sai ? '✗ '+sai+' sai' : '✓ t492 đạt hết');
 await b.close(); process.exit(sai ? 1 : 0); })();
