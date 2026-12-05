// t433 (K5 phần 2 — docs/VIEC_CHUNG.md, anh 05/12 "code và gộp các việc chưa xong"): KIỂM LOGIC 5 báo cáo Sao kê trước ra RỖNG trên bộ giả (t425):
//   cgn (KU nhập máy chưa giải ngân) · m105 (giải ngân cần mở TK 105) · tk0 (TK 105 khách vay trong tổ — 3 trường hợp) · noxh / pkto (nợ đến hạn phân kỳ).
//   Dữ liệu GIẢ gianho31; bổ sung ngay trong trình duyệt trước khi ghi kho (không sửa taogia.py): Mẫu 31 T8 thêm 3 KU chưa giải ngân, 2 khách giải ngân chưa có sổ 105,
//   2 khách vay trong tổ (TK 105 ở tổ khác / có số dư 105 chưa gán), 2 món NOXH (CT 12). Đáp án tính độc lập từ dòng bổ sung + dòng Mẫu 31 — không gọi hàm của báo cáo.
//   (3 báo cáo còn lại của K5: kn_hh, dh_kq — t420 đã kiểm đúng số trên bộ giả 3 kỳ; kqgd31 — t418 đã kiểm ô lệch trên PDF giả.)
const { chromium } = require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
const fs=require('fs'), path=require('path'), G=path.resolve(__dirname,'..');
(async()=>{ const b=await chromium.launch(); const o=[], loi=[]; const ok=(t,d,c)=>o.push((d?'✓ ':'✗ ')+t+(c!==undefined&&!d?' — '+c:''));
 const dir = path.join(__dirname,'gianho31'); const files = fs.readdirSync(dir).map(n=>({n, b:fs.readFileSync(path.join(dir,n)).toString('base64')}));
 const p = await (await b.newContext({viewport:{width:1366, height:800}})).newPage(); p.on('pageerror', e=>loi.push(e.message));
 await p.route(/accounts\.google|apis\.google/, r=>r.abort()); await require('./tv.js')(p); await p.goto('file://'+G+'/index.html'); await p.waitForTimeout(1500);
 const r = await p.evaluate(async(files)=>{ await xongTV; D.cauHinh.daXemMoi = CO_GI_MOI.ban; try{dongHop()}catch(e){} window.SL_KHONG_TU_KIEM = 1; const G = {};
   for(const f of files){ const s=atob(f.b), u=new Uint8Array(s.length); for(let i=0;i<s.length;i++) u[i]=s.charCodeAt(i); const kq = await slDocFile(new File([u], f.n));
     if(kq.loi || !kq.ky) continue;
     if(kq.loai==='hstd' && kq.ky==='2026-08'){ const goc = kq.rows.filter(x=>x.ku && x.to && x.dn>0 && !x.qh && !x.kn), R0 = goc[0], R1 = goc.find(x=>x.to!==R0.to);
       const sach = {gn:0, dn:0, th:0, qh:0, kn:0, ltTH:0, ltQH:0, gnT:0, stk:'', t105:0, tnTH:0, tnQH:0, tnK:0, dkT:0, xoaT:0, cqh:0};
       const moi = (z)=>{ const x = Object.assign({}, R0, sach, z); Object.keys(x).forEach(k=>{ if(/^_/.test(k)) delete x[k]; }); kq.rows.push(x); return x; };
       G.cgn = [['9100000000000001', '2026-06-10'], ['9100000000000002', '2026-06-20'], ['9100000000000003', '2026-08-25']].map((v, i)=>moi({ku:v[0], kh:'910000000'+(i+1), ten:'KHACH CHUA GN '+(i+1), ttMon:'OPEN', nv:v[1], mucVay:10000000*(i+1)}).ku);
       G.m105 = [1, 2].map(i=>moi({ku:'920000000000000'+i, kh:'920000000'+i, ten:'KHACH GN MOI '+i, ttMon:'OPEN', nv:'2026-08-1'+i, gn:20000000, gnT:20000000, dn:20000000, th:20000000}).kh);
       const kA = moi({ku:'9300000000000001', kh:'9300000001', ten:'KHACH TO KHAC', ttMon:'OPEN', nv:'2026-05-05', gn:15000000, dn:15000000, th:15000000});
       moi({ku:'9300000000000009', kh:'9300000001', ten:'KHACH TO KHAC', ttMon:'CLOSE', nv:'2024-05-05', gn:8000000, to:R1.to, stk:'10500000000091', t105:300000});   /* 3.620: như file thật — Mẫu 31 chỉ có số TK hệ thống 13–14 số; sổ 10 số ở Mẫu 18 (dựng dưới) · món đã tất (có giải ngân — không phải KU hủy) ở tổ khác mang sổ 105 */
       const kB = moi({ku:'9300000000000002', kh:'9300000002', ten:'KHACH CHUA GAN', ttMon:'OPEN', nv:'2026-05-06', gn:12000000, dn:12000000, th:12000000, t105:500000});
       G.tk0 = {khac:kA.kh, toKhac:R1.to, toA:R0.to, gan:kB.kh, mo:G.m105.slice()};
       const nx = goc.filter(x=>x!==R0 && x.to!==R1.to).slice(1, 3); nx.forEach(x=>{ x.ct = '12'; x.c_ngay_b_dau_tra_goc = '15/03/2026'; x.dhg = '2031-03-15'; x.dhgh = ''; x.c_goc_den_han_lk = 0; x.c_goc_da_tra = 0; x.gn = x.dn; });   /* NOXH trả gốc 6 tháng / kỳ từ 15/03/2026 → kỳ tới tháng 9 */ G.noxh = nx.map(x=>({ku:x.ku, to:x.to, dn:x.dn}));
     }
     try{ await slGhi(kq); }catch(e){} }
   /* 3.620: Mẫu 18 (Dư nợ chi tiết) GIẢ T8 từ Mẫu 31 T8 — sổ 105 (10 số) + mã tổ trên dòng món; khách thử: kA sổ chỉ ở dòng tổ khác (③), kB / khách giải ngân mới không có sổ (②, ①) */
   { KHO.lamMoiBo(); const B8 = await slBo('2026-08'), hs = B8.co.hstd.filter(x=>x.ku && x.kh), soTK = kh=>'70'+String(kh).slice(-8);
     const H = ['Mã xã','Tên xã','Mã thôn','Tên thôn','Ngày GDXA','Mã điểm giao dịch','Tên điểm giao dịch','Mã tổ','Mã KH','Tên KH','Số khế ước','Tình trạng món vay','Tổng dư nợ','Sổ tiết kiệm 105','Số dư tiền gửi 105','Ngày số liệu'];
     const khong = [G.tk0.gan].concat(G.tk0.mo).concat(G.cgn.map(ku=>hs.find(x=>x.ku===ku)).filter(Boolean).map(x=>x.kh));
     const aoa = [H].concat(hs.map(x=>{ let so = soTK(x.kh); if(khong.indexOf(x.kh)>=0) so = ''; if(x.kh===G.tk0.khac) so = x.ku==='9300000000000009' ? '7093000001' : '';
       return [x.xa, x.tenXa, x.thon, x.tenThon, '09', 'TXNGIA0001', 'Điểm Giả', x.to, x.kh, x.ten, x.ku, x.ttMon || 'OPEN', x.dn || 0, so, so ? 100000 : 0, '31/08/2026']; }));
     const wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(aoa), 'Sheet 1');
     const kq = await slDocFile(new File([XLSX.write(wb, {type:'array', bookType:'xlsx'})], '004820_DU_NO_CHI_tiet_DEN_31-08-2026.xlsx')); G.dnct = kq.loai+' '+kq.ky+' '+(kq.loi||''); if(!kq.loi) await slGhi(kq); KHO.lamMoiBo(); }
   const ky = '2026-08', w = t=>new Promise(z=>setTimeout(z, t)); D.cauHinh.slTab = 'sk'; doiNgan(7); const C = skCH(); C.ky = ky; C.xa = ''; C.diem = ''; C.hoi = ''; C.to = ''; veSaoKe();
   for(let i=0;i<80 && !(SK_K && SK_K.ky===ky);i++) await w(250);
   C.tu = kyLui(ky, 1)+'-01'; C.den = tdnCuoiKy(kyLui(ky, 1));
   const out = {}; for(const k of ['cgn', 'm105', 'tk0', 'noxh', 'pkto']){ C.bc = {}; C.bc[k] = 1; C.man = 'xem'; SK_XEM = [];
     try{ await skXem(); await w(150); const x = [].concat(SK_XEM||[]); out[k] = {aoa:(x[0] && x[0].aoa)||[], chu:x.map(t=>(t.html||'').replace(/<[^>]+>/g, ' ')).join(' ').slice(0, 4000)}; }catch(e){ out[k] = {loi:String(e && e.message || e)}; } }
   const B = await KHO.bo(ky), mon = {}; kcGoc(B).forEach(x=>{ if(x.ku && !mon[x.ku]) mon[x.ku] = {dn:x.dn||0, ct:String(x.ct||''), to:x.to||'', nv:x.nv||'', kh:x.kh, gnT:x.gnT||0, stk:x.stk||'', t105:x.t105||0}; });
   const B9 = await KHO.bo('2026-08'), d = kcGoc(B9).find(o=>o.ku && /\d{13,14}/.test(String(o.stk||'')) && slStk(o.stk).length), dA = kcGoc(B9).find(o=>o.ku==='9300000000000009');
   const gan = {so:!!d, tu:!!(d && /Mẫu 18/.test(d._stkTu||'')), giu:!!(d && /\d{13,14}/.test(d.stk)), kA:!!(dA && slStk(dA.stk)[0]==='7093000001')};
   return {G, out, mon, gan}; }, files);
 const v = c=>(c && typeof c==='object') ? (c.v!==undefined ? c.v : c.t) : c, so = c=>{ const x = v(c); return typeof x==='number' ? x : +String(x||'').replace(/[^\d.-]/g, '')||0; };
 const cot = (a, ten)=>{ const h = a.find(d=>d.some(c=>String(v(c)).trim()===ten)); return h ? h.findIndex(c=>String(v(c)).trim()===ten) : -1; };
 const dongSTT = a=>a.filter(d=>/^\d+$/.test(String(v(d[0])).trim()));
 const lay = (k, ten)=>{ const a = (r.out[k] || {}).aoa || [], j = cot(a, ten); return j<0 ? [] : dongSTT(a).map(d=>String(v(d[j])).trim()); };
 const loi5 = Object.keys(r.out).filter(k=>r.out[k].loi); ok('5 báo cáo chạy không lỗi, không còn rỗng', !loi5.length && Object.keys(r.out).every(k=>dongSTT(r.out[k].aoa).length>0), loi5.map(k=>k+': '+r.out[k].loi).join(' | ')+' '+Object.keys(r.out).map(k=>k+':'+dongSTT((r.out[k].aoa)||[]).length).join(','));
 /* cgn */
 const kuC = lay('cgn', 'Số KU'), daGN = Object.keys(r.mon).filter(ku=>kuC.indexOf(ku)>=0 && (r.mon[ku].dn>0));
 const aC = r.out.cgn.aoa || [], jG = cot(aC, 'Ghi chú'), qua = dongSTT(aC).filter(d=>/Quá 1 tháng/.test(String(v(d[jG])))).map(d=>String(v(d[cot(aC, 'Số KU')])).trim());
 ok('cgn: đủ 3 KU nhập máy chưa giải ngân, không lẫn món đã có dư nợ; 2 KU nhập máy trước 31/07 ghi "Quá 1 tháng — cần đóng KU", KU 25/08 không', r.G.cgn.every(k=>kuC.indexOf(k)>=0) && !daGN.length && qua.length===2 && qua.indexOf(r.G.cgn[2])<0, JSON.stringify({kuC, qua, daGN}));
 /* m105 */
 const khM = lay('m105', 'Mã KH'), saiM = khM.filter(kh=>Object.values(r.mon).some(m=>m.kh===kh && (m.stk || m.t105>0)) || !Object.values(r.mon).some(m=>m.kh===kh && m.gnT>0));
 const aM = r.out.m105.aoa || [], jT = cot(aM, 'Số tiền giải ngân'), tongM = dongSTT(aM).filter(d=>r.G.m105.indexOf(String(v(d[cot(aM, 'Mã KH')])).trim())>=0).reduce((s, d)=>s+so(d[jT]), 0);
 ok('m105: 2 khách giải ngân mới chưa có sổ 105 có trong danh sách, số tiền giải ngân khớp (40 tr); mọi khách trong danh sách đều có giải ngân tháng và không có sổ / số dư 105 trên Mẫu 31', r.G.m105.every(k=>khM.indexOf(k)>=0) && tongM===40000000 && !saiM.length, JSON.stringify({khM, tongM, saiM}));
 /* tk0 */
 const chuT = r.out.tk0.chu || '', aT = r.out.tk0.aoa || [], txt = aT.map(d=>d.map(v).join(' ')).join('\n');
 const dongKH = kh=>aT.filter(d=>d.some(c=>String(v(c)).trim()===kh)).map(d=>d.map(v).join(' | ')).join(' // ');
 ok('tk0 (3.620 theo Mẫu 18): sổ 105 chỉ ở dòng Mẫu 18 tổ khác → ③ (ghi tổ khác); có số dư 105, không sổ → ②; chưa có sổ ở đâu → ①; khách có sổ đúng tổ không báo', /tổ khác|TỔ KHÁC/i.test(dongKH(r.G.tk0.khac)+txt) && dongKH(r.G.tk0.khac).indexOf(r.G.tk0.toKhac)>=0 && /số dư 105/.test(dongKH(r.G.tk0.gan)) && r.G.tk0.mo.every(k=>/Không thấy TK 105/.test(dongKH(k))),
   JSON.stringify({khac:dongKH(r.G.tk0.khac).slice(0, 300), gan:dongKH(r.G.tk0.gan).slice(0, 300), mo:dongKH(r.G.tk0.mo[0]).slice(0, 300)}));
 ok('3.620 lõi kho: số TK 105 (10 số) từ Mẫu 18 gán vào dòng Mẫu 31 theo số khế ước (giữ số hệ thống 13–14 số); báo cáo tk0 giữ cách lấy cũ', r.gan.so && r.gan.tu && r.gan.giu && r.gan.kA, JSON.stringify(r.gan));
 const sk = await p.evaluate(async()=>{ const B = {co:{hstd:[{ku:'1', kh:'K1', stk:'10500000000011', t105:500}, {ku:'2', kh:'K2', stk:'10500000000022', t105:700}, {ku:'3', kh:'K3', stk:'10500000000033', t105:900}, {ku:'4', kh:'K4', stk:'7000000004', t105:100}]}, lap:[], nguon:{}};
   const S = {ky:'2026-08-31', rows:[{kh:'K1', stk:'7100000001', t105:500}, {kh:'K2', stk:'7200000002', t105:300}, {kh:'K2', stk:'7200000022', t105:700}, {kh:'K3', stk:'7300000003', t105:1}, {kh:'K3', stk:'7300000033', t105:2}, {kh:'K4', stk:'7400000004', t105:100}]};
   const n = await slGanTK105(B, '2026-08', S), h = B.co.hstd; return {n, k1:slStk(h[0].stk).join(), k2:slStk(h[1].stk).join(), k3:slStk(h[2].stk).join(), k4:slStk(h[3].stk).join(), tu:h[0]._stkTu||'', giu:/10500000000011/.test(h[0].stk)}; });
 ok('3.620 Mẫu 31 còn thiếu số TK → bù từ Sao kê TK 105: khách 1 sổ → sổ đó; nhiều sổ → sổ cùng số dư; không chắc → để trống (không đoán); dòng đã có số 10 số giữ nguyên', sk.k1==='7100000001' && sk.k2==='7200000022' && sk.k3==='' && sk.k4==='7000000004' && sk.n===2 && /Sao kê TK 105/.test(sk.tu) && sk.giu, JSON.stringify(sk));
 /* noxh / pkto */
 const kuN = lay('noxh', 'Số KU'), laPK = ku=>{ const m = r.mon[ku]; return m && m.dn>0 && (m.ct==='12' || !m.to || m.nv>='2026-03-01'); };
 const aN = r.out.noxh.aoa || [], jD = cot(aN, 'Dư nợ'), dnN = jD<0 ? null : dongSTT(aN).reduce((s, d)=>s+so(d[jD]), 0), dnM = kuN.reduce((s, ku)=>s+((r.mon[ku] || {}).dn||0), 0);
 ok('noxh: 2 món NOXH (CT 12) có trong danh sách; mọi món đều thuộc diện phân kỳ (NOXH / vay trực tiếp / vay từ 01/03/2026) và còn dư nợ; cộng dư nợ = Mẫu 31 các món đó', r.G.noxh.every(x=>kuN.indexOf(x.ku)>=0) && kuN.every(laPK) && (dnN===null || dnN===dnM), JSON.stringify({kuN, dnN, dnM, cot:jD}));
 const aP = r.out.pkto.aoa || [], jK = cot(aP, 'Số KU'), jN = cot(aP, 'Ngày đến hạn kỳ'), jS = cot(aP, 'Số tiền gốc kỳ');
 const dP = r.G.noxh.map(x=>{ const d = dongSTT(aP).find(z=>String(v(z[jK])).trim()===x.ku); return d ? {ku:x.ku, ngay:String(v(d[jN])), tien:so(d[jS]), mong:Math.floor(x.dn/10/100000)*100000} : {ku:x.ku}; });
 ok('pkto (CV 597): 2 món NOXH có kỳ tới tháng 9/2026; số tiền gốc kỳ = dư nợ / 10 kỳ còn lại (9/2026 → 3/2031, 6 tháng / kỳ), làm tròn trăm nghìn', dP.every(x=>/\/09\/2026$/.test(x.ngay||'') && x.tien===x.mong), JSON.stringify(dP));
 o.forEach(x=>console.log(x)); if(loi.length) console.log('LỖI TRANG:', loi.slice(0,3).join(' | '));
 const sai = o.filter(x=>x.startsWith('✗')).length + (loi.length ? 1 : 0); console.log(sai ? '✗ '+sai+' sai' : '✓ t433 đạt hết');
 await b.close(); process.exit(sai ? 1 : 0);
})();
