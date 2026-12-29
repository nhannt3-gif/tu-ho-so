// 3.268 — hạn CCCD theo tuổi (sxHanCCCD) + ngày hết hạn trong mã máy đọc (cccdMRZ). 3.687: gỡ 🔎 Rà CCCD cũ (js/42) — bỏ các ý thử Rà;
// cảnh báo thẻ (hết hạn, lệch số, số của khách khác, CMND cũ) nay ở Scan CCCD › 🔎 Cần rà (t484).
// Dữ liệu GIẢ: bộ tests/gianho31 + khách / số CCCD tự đặt — không ảnh CCCD thật.
const { chromium } = require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
const fs=require('fs'), path=require('path');
(async()=>{ const b=await chromium.launch(); const loi=[];
 const p=await b.newPage({viewport:{width:1366,height:900}}); p.on('pageerror',e=>loi.push(e.message));
 await p.route(/accounts\.google|apis\.google/, r=>r.abort()); await require('./tv.js')(p);
 await p.goto('file://'+path.resolve(__dirname,'..','index.html')); await p.waitForTimeout(1500);
 const dir = path.join(__dirname,'gianho31'); const files = fs.readdirSync(dir).map(n=>({n, b:fs.readFileSync(path.join(dir,n)).toString('base64')}));
 const qrLib = fs.readFileSync(path.join(__dirname,'lib','qrcode-generator-1.4.4','package','qrcode.js'),'utf8');
 const R = await p.evaluate(async([files, qrLib])=>{ await xongTV; try{dongHop()}catch(e){} const o=[], w=t=>new Promise(r=>setTimeout(r,t));
   const ok = (ten, dk, chi) => o.push((dk ? '✓ ' : '✗ ')+ten+(chi!==undefined ? ' — '+chi : ''));
   for(const f of files){ const bin=atob(f.b), u=new Uint8Array(bin.length); for(let i=0;i<bin.length;i++) u[i]=bin.charCodeAt(i); const kq = await slDocFile(new File([u], f.n)); if(!kq.loi && kq.ky){ try{ await slGhi(kq); }catch(e){} } }
   await slNap(); await w(200);
   const DB = KHO.dsKhach(), mas = Object.keys(DB).filter(m=>DB[m].ten), coSo = mas.filter(m=>/^\d{12}$/.test(String(DB[m].cccd||'')));
   const kA = coSo[0], kHan = coSo[1], kTr = coSo[2], kTS = coSo[3], khac = mas.filter(m=>coSo.slice(0, 4).indexOf(m)<0), kSai = khac[0], kLech = khac[1], kChu = khac[2], kKhong = khac[3], kHai = khac[4];
   /* số hạn theo tuổi + hạn trong mã máy đọc */
   ok('hạn CCCD theo tuổi: cấp lúc 20 tuổi → hạn 25 tuổi; cấp lúc 30 → 40; cấp lúc 60 → không hạn', sxHanCCCD('1990-05-10', '2010-01-01')==='2015-05-10' && sxHanCCCD('1980-05-10', '2010-06-01')==='2020-05-10' && sxHanCCCD('1950-01-01', '2015-01-01')==='', [sxHanCCCD('1990-05-10', '2010-01-01'), sxHanCCCD('1980-05-10', '2010-06-01')].join(' · '));
   const sd = '000000123', mrz = 'IDVNM'+sd+icaoSo(sd)+'079000000123<<9\n800101'+icaoSo('800101')+'M360101'+icaoSo('360101')+'VNM<<<<<<<<<<<4\nNGUYEN<<VAN<GIA<<<<<<<<<<<<<<<<<';
   ok('mã máy đọc: đọc thêm ngày hết hạn thẻ', (cccdMRZ(mrz)||{}).han==='2036-01-01', JSON.stringify(cccdMRZ(mrz)));
   return o;
 }, [files, qrLib]);
 R.forEach(x=>console.log(x)); if(loi.length) console.log('LỖI TRANG:', loi.slice(0,5).join(' | '));
 console.log(R.filter(x=>x[0]==='✓').length+'/'+R.length+' đạt'); await b.close(); process.exit(R.some(x=>x[0]!=='✓') || loi.length ? 1 : 0);
})();
