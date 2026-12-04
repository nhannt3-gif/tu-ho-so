// t430 (3.599+ A10 — anh 03/12 "em tinh chỉnh cho bên Nạp và KT gọn lại hiện đang hơi rối" · 04/12 "cơ bản không nên bỏ dòng nào chỉ thu gọn …
//   các phần hiển thị kiểm tra nên gọn hoặc ẩn bớt đi" → "code và gộp"): Nạp & KT gọn. Dữ liệu GIẢ gianho31.
//   A10a: mở app → Ⓑ mở, Ⓐ Ⓓ Ⓚ gập thành 1 dòng; mở nhóm chỉ nhớ trong phiên (mở lại app về gọn); không mất dòng nào khi mở nhóm.
const { chromium } = require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
const fs=require('fs'), path=require('path'), G=path.resolve(__dirname,'..');
(async()=>{ const b=await chromium.launch(); const o=[], loi=[]; const ok=(t,d,c)=>o.push((d?'✓ ':'✗ ')+t+(c!==undefined&&!d?' — '+c:''));
 const dir = path.join(__dirname,'gianho31'); const files = fs.readdirSync(dir).map(n=>({n, b:fs.readFileSync(path.join(dir,n)).toString('base64')}));
 const ctx = await b.newContext({viewport:{width:1366, height:800}});
 const mo = async ()=>{ const p = await ctx.newPage(); p.on('pageerror', e=>loi.push(e.message)); await p.route(/accounts\.google|apis\.google/, r=>r.abort()); await require('./tv.js')(p);
   await p.goto('file://'+G+'/index.html'); await p.waitForTimeout(1500); await p.evaluate(async()=>{ await xongTV; try{dongHop()}catch(e){} window.SL_KHONG_TU_KIEM = 1; }); return p; };
 const ve = (p)=>p.evaluate(async()=>{ D.cauHinh.slTab = 'nap'; doiNgan(7); veSoLieu(); await new Promise(z=>setTimeout(z, 300));
   const nh = [...document.querySelectorAll('#tr7 .sl-nh-dong')].map(t=>t.dataset.a+(t.classList.contains('mo') ? '+' : '-')), dong = document.querySelectorAll('#tr7 .sl-bang tbody tr:not(.sl-nh-dong)').length;
   return {nh:nh.join(','), dong}; });
 const p = await mo();
 await p.evaluate(async(files)=>{ for(const f of files){ const bin=atob(f.b), u=new Uint8Array(bin.length); for(let i=0;i<bin.length;i++) u[i]=bin.charCodeAt(i); const kq = await slDocFile(new File([u], f.n)); if(!kq.loi && kq.ky){ try{ await slGhi(kq); }catch(e){} } }
   D.cauHinh.slMo = {A:true, D:true};   /* cấu hình cũ (trước 3.599) nhớ mở nhóm → nay bỏ qua */ luu(); }, files);
 const r1 = await ve(p);
 ok('A10a mở Nạp & KT: Ⓑ mở, Ⓐ Ⓓ Ⓚ gập (cấu hình cũ nhớ mở không còn tác dụng)', /B\+/.test(r1.nh) && /A-/.test(r1.nh) && /D-/.test(r1.nh) && /K-/.test(r1.nh), JSON.stringify(r1));
 const r2 = await p.evaluate(async()=>{ slMoNhom('A'); slMoNhom('D'); slMoNhom('K'); slMoNhom('X'); await new Promise(z=>setTimeout(z, 200));
   return {nh:[...document.querySelectorAll('#tr7 .sl-nh-dong')].map(t=>t.dataset.a+(t.classList.contains('mo') ? '+' : '-')).join(), dong:document.querySelectorAll('#tr7 .sl-bang tbody tr:not(.sl-nh-dong)').length,
     loai:SL_LOAI.filter(L=>['B','A','D','K'].indexOf(L.nhom)>=0 && !L.an && !L.bo).length}; });
 ok('bấm mở nhóm → đủ mọi dòng file (không bỏ dòng nào)', /A\+/.test(r2.nh) && r2.dong>=r2.loai, JSON.stringify(r2));
 /* A10b: ô gọn */
 const r4 = await p.evaluate(()=>{ const hs = [...document.querySelectorAll('#tr7 td.sl-o.du')].filter(td=>/hstd/.test(td.dataset.a||'') || td.dataset.a==='hstd'), gon = [...document.querySelectorAll('#tr7 td.sl-o.gon')];
   return {hs:hs.length, hsSo:hs.filter(td=>td.querySelector('.sl-o-so')).length, gon:gon.length, gonSo:gon.filter(td=>td.querySelector('.sl-o-so')).length, gonDau:gon.filter(td=>/[✓⚠]/.test(td.textContent)).length, tit:gon.filter(td=>/\d/.test(td.title)).length}; });
 ok('3.609 ô Nạp & KT: dòng có số (Mẫu 31 + chỉ tiêu phụ); nhóm Ⓐ đối chiếu TW gọn ✓ / ⚠', r4.hs>0 && r4.hsSo===r4.hs && r4.gonSo===0 && r4.gonDau===r4.gon, JSON.stringify(r4));
 const r4b = await p.evaluate(()=>{ const td = k=>document.querySelector('#tr7 td.sl-o[data-a="'+k+'"][data-b="2026-08"]'); const f = k=>{ const t = td(k); return t ? {so:(t.querySelector('.sl-o-so')||{}).textContent||'', phu:(t.querySelector('.sl-o-phu')||{}).textContent||'', tit:t.title} : null; };
   return {hstd:f('hstd'), nqh:f('nqh'), khd:f('khd'), nk:f('nk'), dsto:f('dsto')}; });
 ok('3.609 chỉ tiêu cơ bản: Mẫu 31 dư nợ + món · KH · tổ; QH số tiền + món; KHĐ số món + KH; khoanh số tiền + món; Danh sách tổ số tổ; rê chuột có so đầu năm khi có mốc', /tỷ|tr/.test(r4b.hstd.so) && /món/.test(r4b.hstd.phu) && /KH/.test(r4b.hstd.phu) && /tổ/.test(r4b.hstd.phu) && /món/.test(r4b.nqh.phu) && /món$/.test(r4b.khd.so) && /món/.test(r4b.nk.phu) && (!r4b.dsto.tit || /^Nạp/.test(r4b.dsto.tit) || /tổ$/.test(r4b.dsto.so)), JSON.stringify(r4b));   /* bộ giả T8 không có Danh sách tổ (chỉ Thông tin tổ trưởng) */
 /* A10c: kết quả kiểm tra gọn */
 const r5 = await p.evaluate(()=>{ const kq = document.getElementById('sl-kq'); return {mo:kq && kq.open, tom:kq ? kq.querySelector('summary').textContent : '', ham:typeof SL_KQ_MO, loc:slKTLoc({lech:1, canh:1})}; });
 ok('A10c kết quả kiểm tra: gập sẵn, tóm tắt ngắn (không đếm khớp / lưu ý), mặc định lọc chỉ ⚠ chênh lệch', r5.mo===false && !/lưu ý|\d+ khớp/.test(r5.tom) && r5.ham==='boolean' && r5.loc==='lech', JSON.stringify(r5));
 /* A10d: thanh công cụ 1 hàng gọn + ⋯ 4 phần, không mất nút */
 const r6 = await p.evaluate(async()=>{ D.cauHinh.slMt = 'gon'; veSoLieu(); await new Promise(z=>setTimeout(z, 200));
   const thanh = [...document.querySelectorAll('#tr7 .sl-thanh-nap [data-lenh]')].map(x=>x.dataset.lenh);
   slNapThem(SL_KY); const hop = [...document.querySelectorAll('#hop-in [data-lenh]')].map(x=>x.dataset.lenh), phan = [...document.querySelectorAll('#hop-in .sl-them-tit')].map(x=>x.textContent); dongHop();
   slTongQuan(); await new Promise(z=>setTimeout(z, 150)); const tq = !!document.querySelector('#tr7 .sl-thanh-nap .sl-mt-dang'); slTongQuan();
   return {thanh:thanh.join(), hop:hop.join(), phan:phan.join('|'), tq}; });
 ok('A10d thanh công cụ: 📥 Nạp file · ☁ Hộp đến · ⋯ · ❓ — Tổng quan / Thu gọn / File cần xuất không trên thanh (đang Tổng quan thì có 1 nút về)', /nkt\.napBo/.test(r6.thanh) && /kqpdf\.hopDen/.test(r6.thanh) && /nkt\.napThem/.test(r6.thanh) && !/nkt\.(tongQuan|thuGon|fileXuat)/.test(r6.thanh) && r6.tq, JSON.stringify(r6));
 ok('A10d ⋯ chia 4 phần Kiểu xem · Tải & xuất · Dọn · Nâng cao, đủ nút cũ (Tổng quan, Thu gọn, File cần xuất, hộp đến, Tìm rác, Chuẩn hóa tên, Làm sạch, Giữ sẵn, Làm mới)', r6.phan==='Kiểu xem|Tải & xuất|Dọn|Nâng cao' && ['nkt.tongQuan','nkt.thuGon','nkt.fileXuat','kqpdf.hopDen','nkt.timRac','slten.xem','nkt.napLai','nkt.giu','nkt.lamMoi'].every(k=>r6.hop.indexOf(k)>=0), JSON.stringify(r6));
 /* 3.613 báo đủ / thiếu từng tháng */
 const r7 = await p.evaluate(async()=>{ const tin = [], cu = window.ttTin; window.ttTin = (t)=>tin.push(t); SL_BAO_THIEU = {}; D.cauHinh.slMt = 'gon'; SL_KY = '2026-08'; veSoLieu(); veSoLieu(); await new Promise(z=>setTimeout(z, 200)); window.ttTin = cu;
   const th = [...document.querySelectorAll('#tr7 .sl-bang thead th')].find(x=>/31\/08\/2026/.test(x.textContent)), g = slDanhGia('2026-08');
   return {chu:th ? th.textContent : '', tit:th ? th.title : '', n:g.thieu.length, tin:tin.join('|')}; });
 ok('3.613 tiêu đề cột tháng: "thiếu n" + rê chuột tên file thiếu "— anh bổ sung"; mở Nạp & KT báo 1 lần ở thanh trạng thái', r7.n>0 && new RegExp('thiếu '+r7.n).test(r7.chu) && /Còn thiếu .*anh bổ sung/.test(r7.tit) && (r7.tin.match(/còn thiếu/g)||[]).length===1, JSON.stringify(r7));
 await p.waitForTimeout(400); await p.close();
 const p2 = await mo(); const r3 = await ve(p2);
 ok('mở lại app → về gọn (nhóm mở chỉ nhớ trong phiên)', /B\+/.test(r3.nh) && /A-/.test(r3.nh) && /D-/.test(r3.nh), JSON.stringify(r3));
 o.forEach(x=>console.log(x)); if(loi.length) console.log('LỖI TRANG:', loi.slice(0,3).join(' | '));
 const sai = o.filter(x=>x.startsWith('✗')).length + (loi.length ? 1 : 0); console.log(sai ? '✗ '+sai+' sai' : '✓ t430 đạt hết');
 await b.close(); process.exit(sai ? 1 : 0);
})();
