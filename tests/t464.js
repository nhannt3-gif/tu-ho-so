// t464 (3.665 — anh 16/12 "dùng mẫu này thay cho mẫu 3 cột ghi tên trong phần mẫu 10A" + 2 mẫu PDF anh gửi · "tổ tối đa 100, em phải lưu ý" · "chuyển sang mẫu 5 trang"):
//   Mẫu 10A mục I = khung 100 ô 2 cột (số · tên), đánh số theo trang (trang 1: 1–15 | 16–30, trang 2: 31–65 | 66–100), ô trống = dòng chấm, "Tổng số: N tổ viên." dưới khung;
//   cả mẫu 5 trang: trang 3 "II.", trang 4 "5.", trang 5 "III." — tổ 0 (khung chấm) / 30 / 90 / 100 / 105 người. Bộ GIẢ tests/gianho31 + danh sách tổ viên giả.
const { chromium } = require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
const fs=require('fs'), path=require('path'), os=require('os'), cp=require('child_process');
(async()=>{ const b=await chromium.launch(); const loi=[];
 const p=await b.newPage({viewport:{width:1536,height:860}}); p.on('pageerror',e=>loi.push(e.message));
 await p.route(/accounts\.google|apis\.google/, r=>r.abort()); await require('./tv.js')(p);
 await p.goto('file://'+path.resolve(__dirname,'..','index.html')); await p.waitForTimeout(1500);
 const dir = path.join(__dirname,'gianho31'); const files = fs.readdirSync(dir).map(n=>({n, b:fs.readFileSync(path.join(dir,n)).toString('base64')}));
 const R = await p.evaluate(async(files)=>{ await xongTV; try{dongHop()}catch(e){} const o=[], w=t=>new Promise(r=>setTimeout(r,t));
   const ok = (ten, dk, chi) => o.push((dk ? '✓ ' : '✗ ')+ten+(chi!==undefined && !dk ? ' — '+chi : ''));
   window.SL_KHONG_TU_KIEM = 1;
   for(const f of files){ const bin=atob(f.b), u=new Uint8Array(bin.length); for(let i=0;i<bin.length;i++) u[i]=bin.charCodeAt(i); const kq = await slDocFile(new File([u], f.n)); if(!kq.loi && kq.ky){ try{ await slGhi(kq); }catch(e){} } }
   kyChungDoi('2026-08'); slDoiTab('hst'); doiNgan(7); for(let i=0;i<50 && !document.querySelector('#hst-cay .loc-khoi');i++) await w(200); await w(400);
   const C = hsoCH(); pvChon('hst','xa', pvLuaChon(TO_K.to, C, 'xa', true)[0].k); await w(300); pvChon('hst','diem', pvLuaChon(TO_K.to, C, 'diem', true)[0].k); await w(300); pvChon('hst','to', pvLuaChon(TO_K.to, C, 'to', true)[0].k); await w(1200);
   hsoChonMau('10a'); await w(400);
   const goc = window.hso10aDs, gia = n=>{ const a = []; for(let i=0;i<n;i++) a.push({kh:'GIA'+(10000+i), ten:'Tổ Viên Giả '+(i+1), dn:1000000, vay:1}); return a; };
   const trang = async()=>{ hsoXem(); await w(2500); const kd = document.getElementById('hso-xem-khung').contentDocument, nd = [...kd.querySelectorAll('.tr-nd')];
     const r = nd.map(x=>x.innerText.replace(/\s+/g, ' ').trim()); r.con = nd.map(x=>{ const bt = [...x.querySelectorAll('p,td')].reduce((m,e)=>Math.max(m, e.getBoundingClientRect().bottom), 0); return (x.getBoundingClientRect().bottom-bt)/(96/25.4); });
     try{ dongHop(); }catch(e){} return r; };
   const khung = ()=>{ const d = new DOMParser().parseFromString(HSO.x.h, 'text/html'), t = [...d.querySelectorAll('table.tv100')];
     const o = []; t.forEach(tb=>{ const n = tb.rows.length; for(let c=0;c<2;c++) for(let i=0;i<n;i++){ const r = tb.rows[i]; o.push([r.cells[2*c].textContent.trim(), r.cells[2*c+1].textContent.trim()]); } });
     return {t, o, tong:(d.body.textContent.match(/Tổng số: ?([^t]*)tổ viên\./)||[])[1]}; };
   for(const n of [0, 30, 90, 100, 105]){
     if(n) window.hso10aDs = tt=>gia(n); else { window.hso10aDs = goc; omDatCach('10a', 'tv', 'cham'); }
     HSO.tv = {}; hsoVe(); await w(500);
     const k = khung(), so = k.o.map(x=>x[0]), m = Math.min(n, 100), ten = k.o.slice(0, m).every((x, i)=>x[1]==='Tổ Viên Giả '+(i+1)), cham = k.o.slice(m).every(x=>/^[.…]{10,}$/.test(x[1]));
     ok(n+' người: 100 số theo trang (1…100 liên tục khi đọc trang 1 trái → phải, trang 2 trái → phải), '+m+' ô có tên đúng thứ tự, ô còn lại chấm', k.t.length===2 && so.join(',')===Array.from({length:100}, (_, i)=>String(i+1)).join(',') && (n ? ten : true) && cham, JSON.stringify(k.o.slice(m-1, m+1)));
     ok(n+' người: Tổng số '+(n ? m : 'để chấm'), n ? String(k.tong||'').trim()===String(m) : /^[.…\s]+$/.test(k.tong||''), k.tong);
     const tr = await trang();
     ok(n+' người: đúng 5 trang — trang 1 có 1–30, trang 2 bắt đầu "31" có đến 100 + Tổng số, trang 3 "II.", trang 4 "5.", trang 5 "III."', tr.length===5 && /(^| )30( |$)/.test(tr[0]) && !/(^| )31( |$)/.test(tr[0].replace(/\d+\/\d+\/\d+/g, '')) && /^31 /.test(tr[1]) && /(^| )100( |$)/.test(tr[1]) && /Tổng số/.test(tr[1]) && /^II\. QUY/.test(tr[2]) && /^5\. Các tổ viên/.test(tr[3]) && /^III\. BẦU/.test(tr[4]), tr.length+' trang · '+tr.map(x=>x.slice(0, 14)).join(' | '));
     ok(n+' người: không trang nào tràn (khoảng trống cuối mỗi trang ≥ 3 mm)', tr.con.every(x=>x>=3), tr.con.map(x=>x.toFixed(1)).join(' · '));
     if(!n){ omDatCach('10a', 'tv', 'tu'); }
   }
   window.hso10aDs = tt=>gia(90); HSO.tv = {}; hsoVe(); await w(400);
   const h = HSO.x.h;
   ok('Tổng số canh phải, "tổ viên." có dấu chấm (như mẫu)', /<p[^>]*text-align:right[^>]*><b>Tổng số:<\/b>.*<b>tổ viên\.<\/b><\/p>/.test(h));
   ok('khung trang 2 có lớp tr-sang-in (bản in + Word ngắt trang trước khung)', /class="khung0 tv100 tr-sang-in"/.test(h));
   const x = hsoLap(); let b64 = ''; try { const bl = await hsoDocx(x); b64 = await new Promise(r=>{ const fr=new FileReader(); fr.onload=()=>r(fr.result.split(',')[1]); fr.readAsDataURL(bl); }); } catch(e){ b64 = ''; }
   window.__W = b64; window.hso10aDs = goc; HSO.tv = {}; hsoVe(); await w(300);
   /* mẫu khác không bị ảnh hưởng */
   hsoChonMau('10b'); await w(300); ok('10B không đổi (không tr-sang-in, không khung tv100)', !/tr-sang-in/.test(HSO.x.h) && !/tv100/.test(HSO.x.h));
   return o; }, files);
 const b64 = await p.evaluate(()=>window.__W||''); let xml = '';
 if(b64){ const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 't464-')), f = path.join(tmp, '10a.docx'); fs.writeFileSync(f, Buffer.from(b64, 'base64')); xml = cp.execSync('unzip -p '+f+' word/document.xml').toString(); }
 const okN = (ten, dk, chi) => R.push((dk ? '✓ ' : '✗ ')+ten+(chi!==undefined && !dk ? ' — '+chi : ''));
 okN('Word mở được (document.xml), 2 bảng khung 4 cột', !!xml && (xml.match(/<w:tblGrid>(<w:gridCol w:w="\d+"\/>){4}<\/w:tblGrid>/g)||[]).length===2, xml.length);
 okN('Word: đoạn ngắt trang cao 1 pt ngay trước khung trang 2 (không thêm dòng trống)', /<w:p><w:pPr><w:pageBreakBefore\/><w:spacing w:before="0" w:after="0" w:line="20" w:lineRule="exact"\/><\/w:pPr><\/w:p><w:tbl>/.test(xml));
 okN('Word: 4 chỗ ngắt trang (khung trang 2, II, 5., III) → 5 trang', (xml.match(/<w:pageBreakBefore\/>/g)||[]).length===4, (xml.match(/<w:pageBreakBefore\/>/g)||[]).length);
 R.forEach(x=>console.log(x)); if(loi.length) console.log('LỖI TRANG:', loi.slice(0,3).join(' | '));
 const sai = R.filter(x=>x[0]==='✗').length+(loi.length ? 1 : 0); console.log(sai ? '✗ '+sai+' sai' : '✓ t464 đạt'); await b.close(); process.exit(sai?1:0);
})();
