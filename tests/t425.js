// t425 (K5 — docs/VIEC_CHUNG.md, anh 28/11 "Tối ưu app, dọn rác, kiểm logic" → "code đi"): KIỂM LOGIC "KHỚP TỔNG" giữa các báo cáo Sao kê.
//   Dữ liệu GIẢ tests/gianho31 (taogia.py 300 … m31). Không sửa taogia.py (nhiều phép thử dựa vào nó) — bổ sung ngay trong trình duyệt trước khi ghi kho:
//   Mẫu 31 chốt T8: 12 món chuyển hết sang quá hạn, ~28 món có lãi tồn TH 150.000 đ.
//   Ý: mọi báo cáo chạy không lỗi ở toàn PGD và 1 xã · dư nợ / QH / khoanh / lãi tồn ở THHD, Bảng món chuẩn, theo chương trình, KQGD theo Hội = tổng Mẫu 31 ·
//   QH: ô tổng quan = so sánh tổ = sao kê Thông tin tổ = danh sách · khoanh tương tự · KHĐ: 5 báo cáo cùng số món / dư nợ · CT180 cùng tỷ lệ QH với THHD.
const { chromium } = require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
const fs=require('fs'), path=require('path'), G=path.resolve(__dirname,'..');
(async()=>{ const b=await chromium.launch(); const o=[], loi=[]; const ok=(t,d,c)=>o.push((d?'✓ ':'✗ ')+t+(c!==undefined&&!d?' — '+c:''));
 const dir = path.join(__dirname,'gianho31'); const files = fs.readdirSync(dir).map(n=>({n, b:fs.readFileSync(path.join(dir,n)).toString('base64')}));
 const p = await (await b.newContext({viewport:{width:1366, height:800}})).newPage(); p.on('pageerror', e=>loi.push(e.message));
 await p.route(/accounts\.google|apis\.google/, r=>r.abort()); await require('./tv.js')(p); await p.goto('file://'+G+'/index.html'); await p.waitForTimeout(1500);
 const r = await p.evaluate(async(files)=>{ await xongTV; D.cauHinh.daXemMoi = CO_GI_MOI.ban; try{dongHop()}catch(e){} window.SL_KHONG_TU_KIEM = 1;
   for(const f of files){ const s=atob(f.b), u=new Uint8Array(s.length); for(let i=0;i<s.length;i++) u[i]=s.charCodeAt(i); const kq = await slDocFile(new File([u], f.n));
     if(kq.loi || !kq.ky) continue;
     if(kq.loai==='hstd' && kq.ky==='2026-08'){ let n = 0; kq.rows.forEach((x, i)=>{ if(x.ku && x.dn>0 && !x.kn && i%17===3 && n<12){ n++; x.qh = x.dn; x.th = 0; } if(x.ku && i%11===2){ x.ltTH = 150000; x.ltQH = 0; } }); }
     try{ await slGhi(kq); }catch(e){} }
   const ky = '2026-08', w = t=>new Promise(z=>setTimeout(z, t)); D.cauHinh.slTab = 'sk'; doiNgan(7); const C = skCH(); C.ky = ky; C.xa = ''; C.diem = ''; C.hoi = ''; C.to = ''; veSaoKe();
   for(let i=0;i<80 && !(SK_K && SK_K.ky===ky);i++) await w(250);
   const B = await KHO.bo(ky), goc = []; const da = {}; kcGoc(B).forEach(x=>{ if(!x.ku || da[x.ku]) return; da[x.ku] = 1; goc.push(x); });
   const mong = function(loc){ const m = {dn:0, qh:0, kn:0, lt:0, monQH:0, monKN:0}; goc.filter(loc||function(){ return true; }).forEach(x=>{ m.dn += x.dn||0; m.qh += x.qh||0; m.kn += x.kn||0; m.lt += laiTon(x); if(x.qh>0) m.monQH++; if(x.kn>0) m.monKN++; }); return m; };
   C.tu = kyLui(ky, 1)+'-01'; C.den = tdnCuoiKy(kyLui(ky, 1));
   const chay = async function(){ const out = {}; for(const bc of SK_BC.slice()){ C.bc = {}; C.bc[bc.k] = 1; C.man = 'xem'; SK_XEM = [];
       try{ await skXem(); await w(120); const x = [].concat(SK_XEM||[]); out[bc.k] = {trang:x.length, aoa:(x[0] && x[0].aoa)||[]}; }catch(e){ out[bc.k] = {loi:String(e && e.message || e)}; } }
     return out; };
   const pgd = await chay();
   const xa = goc.map(x=>x.xa).filter(Boolean)[0] || ''; C.xa = xa; pvGan(C); const motXa = await chay(); C.xa = '';
   return {mong:mong(), mongXa:mong(x=>x.xa===xa), xa, pgd, motXa, soBC:SK_BC.length}; }, files);
 const v = c=>(c && typeof c==='object') ? (c.v!==undefined ? c.v : c.t) : c, so = c=>{ const x = v(c); return typeof x==='number' ? x : +String(x||'').replace(/[^\d.-]/g, '')||0; };
 const cot = (a, ten)=>{ const h = a.find(d=>d.some(c=>String(v(c))===ten)); return h ? h.findIndex(c=>String(v(c))===ten) : -1; };
 const dongSTT = a=>a.filter(d=>/^\d+$/.test(String(v(d[0])).trim()));   /* dòng món: cột STT là số */
 const tongCot = (a, ten)=>{ const j = cot(a, ten); return j<0 ? null : dongSTT(a).reduce((s, d)=>s+so(d[j]), 0); };
 const dongTen = (a, re)=>a.filter(d=>re.test(String(v(d[0])).trim()) || re.test(String(v(d[1])).trim())).pop();
 const kiem = (R, m, cap)=>{
   const loiBC = Object.keys(R).filter(k=>R[k].loi); ok(cap+': '+Object.keys(R).length+' báo cáo chạy không lỗi', !loiBC.length, loiBC.map(k=>k+': '+R[k].loi).join(' | '));
   const a = k=>(R[k] && R[k].aoa)||[];
   /* THHD: dòng Cộng = Mẫu 31 */
   const th = dongTen(a('thhd'), /^Cộng/), jTh = n=>cot(a('thhd'), n);
   ok(cap+' THHD dư nợ / QH / khoanh = Mẫu 31', th && Math.abs(so(th[4])-m.dn)<2 && Math.abs(so(th[6])-m.qh)<2 && Math.abs(so(th[8])-m.kn)<2, JSON.stringify({th:th && th.map(v), m}));
   /* Bảng món chuẩn: cộng cột = Mẫu 31 */
   const mc = ['Dư nợ', 'Quá hạn', 'Khoanh', 'Lãi tồn'].map(n=>tongCot(a('mch'), n));
   ok(cap+' Bảng món chuẩn: cộng dư nợ / QH / khoanh / lãi tồn = Mẫu 31', Math.abs(mc[0]-m.dn)<2 && Math.abs(mc[1]-m.qh)<2 && Math.abs(mc[2]-m.kn)<2 && Math.abs(mc[3]-m.lt)<2, JSON.stringify({mc, m}));
   /* Theo chương trình: cộng dư nợ / QH / khoanh các món = Mẫu 31 */
   const ct = ['Dư nợ', 'Quá hạn', 'Khoanh'].map(n=>tongCot(a('ct'), n));
   ok(cap+' Sao kê theo chương trình: cộng dư nợ / QH / khoanh = Mẫu 31', Math.abs(ct[0]-m.dn)<2 && Math.abs(ct[1]-m.qh)<2 && Math.abs(ct[2]-m.kn)<2, JSON.stringify({ct, m}));
   /* KQGD theo Hội: cộng các dòng "Cộng Xã" = Mẫu 31; biến động: lãi tồn kỳ này cộng = Mẫu 31 */
   const cx = (k, n)=>{ const A = a(k), j = cot(A, n); return j<0 ? null : A.filter(d=>/^Cộng (Xã|Phường) /i.test(String(v(d[1])))).reduce((s, d)=>s+so(d[j]), 0); };
   ok(cap+' KQGD theo Hội: cộng dư nợ / QH / khoanh các xã / phường = Mẫu 31', Math.abs(cx('kq_hoi', 'Tổng dư nợ')-m.dn)<2 && Math.abs(cx('kq_hoi', 'Nợ quá hạn')-m.qh)<2 && Math.abs(cx('kq_hoi', 'Nợ khoanh')-m.kn)<2,
     JSON.stringify({dn:cx('kq_hoi', 'Tổng dư nợ'), qh:cx('kq_hoi', 'Nợ quá hạn'), kn:cx('kq_hoi', 'Nợ khoanh'), m}));
   ok(cap+' Biến động theo Hội: cộng lãi tồn kỳ này = Mẫu 31', Math.abs(cx('kq_bd', 'Lãi tồn kỳ này')-m.lt)<2, JSON.stringify({lt:cx('kq_bd', 'Lãi tồn kỳ này'), m:m.lt}));
   /* QH: ô tổng quan (Toàn PGD / dòng cuối) = so sánh tổ (Tổng cộng) = Thông tin tổ (TỔNG CỘNG n khoản) = danh sách ô QH */
   const tq = dongTen(a('qh_tq'), /TOÀN PGD|^Cộng|Toàn/i) || a('qh_tq').slice(-1)[0], ss = dongTen(a('qh_ss'), /^Tổng cộng/), tqh = dongTen(a('tqh'), /TỔNG CỘNG/);
   const nTqh = tqh ? +((String(v(tqh[1])).match(/\((\d+) khoản\)/)||[])[1]||0) : -1, dsQH = tongCot(a('qh'), 'Dư nợ QH');
   ok(cap+' QH khớp 4 báo cáo (tổng quan · so sánh tổ · Thông tin tổ · danh sách) và Mẫu 31',
     tq && ss && so(tq[8])===m.monQH && Math.abs(so(tq[9])-m.qh)<2 && so(ss[6])===m.monQH && Math.abs(so(ss[7])-m.qh)<2 && nTqh===m.monQH && Math.abs(dsQH-m.qh)<2,
     JSON.stringify({tq:tq && [v(tq[8]), v(tq[9])], ss:ss && [v(ss[6]), v(ss[7])], nTqh, dsQH, m:[m.monQH, m.qh]}));
   const ktq = dongTen(a('kn_tq'), /TOÀN PGD|^Cộng|Toàn/i) || a('kn_tq').slice(-1)[0], kss = dongTen(a('kn_ss'), /^Tổng cộng/), tkn = dongTen(a('tkn'), /TỔNG CỘNG/);
   const nTkn = tkn ? +((String(v(tkn[1])).match(/\((\d+) khoản\)/)||[])[1]||0) : -1, dsKN = tongCot(a('kh'), 'Dư nợ khoanh');
   ok(cap+' Khoanh khớp 4 báo cáo và Mẫu 31', ktq && kss && so(ktq[6])===m.monKN && Math.abs(so(ktq[7])-m.kn)<2 && so(kss[6])===m.monKN && Math.abs(so(kss[7])-m.kn)<2 && nTkn===m.monKN && Math.abs(dsKN-m.kn)<2,
     JSON.stringify({ktq:ktq && [v(ktq[6]), v(ktq[7])], kss:kss && [v(kss[6]), v(kss[7])], nTkn, dsKN, m:[m.monKN, m.kn]}));
   /* KHĐ: tổng quan · so sánh tổ · nhóm A/B/C · Thông tin tổ · danh sách — cùng số món / dư nợ; THHD cột KHĐ = cùng dư nợ */
   const htq = dongTen(a('khd_tq'), /TOÀN PGD|^Cộng|Toàn/i) || a('khd_tq').slice(-1)[0], hss = dongTen(a('khd_ss'), /^Tổng cộng/), habc = dongTen(a('khd_abc'), /^Tổng cộng/), tkhd = dongTen(a('tkhd'), /TỔNG CỘNG/);
   const nAbc = habc ? +((String(v(habc[1])).match(/(\d+) món/)||[])[1]||0) : -1, nTk = tkhd ? +((String(v(tkhd[1])).match(/\((\d+) khoản\)/)||[])[1]||0) : -1, dsK = dongSTT(a('khd')).length, dsKdn = tongCot(a('khd'), 'Dư nợ');
   const mon = htq ? so(htq[6]) : -1, dn = htq ? so(htq[7]) : -1;
   ok(cap+' KHĐ khớp 5 báo cáo + THHD (số món, dư nợ)', mon>0 && hss && so(hss[6])===mon && Math.abs(so(hss[7])-dn)<2 && nAbc===mon && habc && Math.abs(so(habc[6])-dn)<2 && nTk===mon && dsK===mon && Math.abs(dsKdn-dn)<2 && th && Math.abs(so(th[9])-dn)<2,
     JSON.stringify({tq:[mon, dn], ss:hss && [v(hss[6]), v(hss[7])], abc:[nAbc, habc && v(habc[6])], nTk, ds:[dsK, dsKdn], thhd:th && v(th[9])}));
   /* CT180: tỷ lệ QH = QH / dư nợ (cùng THHD) */
   const c18 = dongTen(a('ct180'), /^TOÀN PGD$/) || dongTen(a('ct180'), /^(Xã|Phường) /), tl = c18 ? String(v(c18[2])) : '', mTl = (m.qh/m.dn*100).toFixed(2).replace('.', ',')+'%';
   ok(cap+' CT180: tỷ lệ QH = QH / dư nợ Mẫu 31', tl===mTl, JSON.stringify({tl, mTl}));
 };
 kiem(r.pgd, r.mong, 'Toàn PGD');
 kiem(r.motXa, r.mongXa, 'Xã '+r.xa);
 o.forEach(x=>console.log(x)); if(loi.length) console.log('LỖI TRANG:', loi.slice(0,3).join(' | '));
 const sai = o.filter(x=>x.startsWith('✗')).length + (loi.length ? 1 : 0); console.log(sai ? '✗ '+sai+' sai' : '✓ t425 đạt hết');
 await b.close(); process.exit(sai ? 1 : 0);
})();
