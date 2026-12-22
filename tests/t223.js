// 3.293 (bước 0) — tải ảnh từ Drive tối đa 2 cùng lúc · 🧹 dọn ảnh tải về (nay ở Scan CCCD › ⋯). 3.687: gỡ 🔎 Rà cũ — bỏ ý Rà Drive (file thả tay).
// Drive giả, dữ liệu GIẢ.
const { chromium } = require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
const fs=require('fs'), path=require('path'); const drive=require('./fakedrive.js')();
(async()=>{ const b=await chromium.launch(); const loi=[], o=[];
 const ok = (ten, dk, chi) => o.push((dk ? '✓ ' : '✗ ')+ten+(chi!==undefined ? ' — '+chi : ''));
 const dir = path.join(__dirname,'gianho31'); const files = fs.readdirSync(dir).map(n=>({n, b:fs.readFileSync(path.join(dir,n)).toString('base64')}));
 const ctx = await b.newContext({viewport:{width:1366,height:850}}); await ctx.route(/googleapis\.com\/(upload\/)?drive/, drive.xuLy);
 const p = await ctx.newPage(); p.on('pageerror',e=>loi.push(e.message)); await p.route(/accounts\.google|apis\.google\.com\/js/, r=>r.abort()); await require('./tv.js')(p);
 await p.goto('file://'+path.resolve(__dirname,'..','index.html')); await p.waitForTimeout(1500);
 await p.evaluate(async(files)=>{ await xongTV; try{dongHop()}catch(e){} window.coTheNoiDrive=()=>true; DR.sanSang=true; DR.online=true; DR.token='x'; DR.hetHan=Date.now()+36e5; D.cauHinh.thumuc='Tủ hồ sơ';
   for(const f of files){ const bin=atob(f.b), u=new Uint8Array(bin.length); for(let i=0;i<bin.length;i++) u[i]=bin.charCodeAt(i); const kq = await slDocFile(new File([u], f.n)); if(!kq.loi && kq.ky){ try{ await slGhi(kq); }catch(e){} } }
   await slNap(); }, files);
 const ten = id => (drive.F[id]||{}).name, cha = id => drive.duong(((drive.F[id]||{}).parents||[])[0]||'');
 /* 3.687: gỡ 🔎 Rà cũ (Rà Drive nhận file thả tay) — giữ phần tải ảnh / dọn ảnh: 1 bản CCCD giả có ảnh mặt trước trên Drive */
 const k2 = await p.evaluate(async()=>{
   const the = mau => new Promise(r=>{ const c=document.createElement('canvas'); c.width=856; c.height=540; const g=c.getContext('2d'); g.fillStyle=mau; g.fillRect(0,0,856,540); c.toBlob(r,'image/jpeg',0.92); });
   const idTM = await baoDamDuong('Tủ hồ sơ / CCCD');
   const id = await sxTaiLen(await the('#c33'), '079000000999 - Khach Gia - Mặt trước.jpg', idTM);
   const k = {id:'t223k', che:'the', tag:['CCCD'], ten:'Khach Gia', khoaCCCD:'079000000999', anhDrive:{truoc:{id}}, taoLuc:'2026-10-20T00:00:00Z', may:maMayCua()};
   D.scan.push(k); HS.ds = D.scan; return {id:k.id}; });
 /* ảnh tải về: tải tối đa 2 cùng lúc + dọn */
 const r2 = await p.evaluate(async(id)=>{ const w=t=>new Promise(r=>setTimeout(r,t)); const k = D.scan.find(x=>x.id===id);
   xoaFile('hs_'+k.id+'_matTruoc'); xoaFile('hs_'+k.id+'_matSau'); delete k.anhTai; await w(100);
   let max = 0; const goc = sxTaiVe1; sxTaiVe1 = function(x){ max = Math.max(max, SX_TAI_DANG); return new Promise(r=>setTimeout(r, 150)).then(()=>goc(x)); };
   const ids = ['a','b','c','d','e'].map(()=>k.anhDrive.truoc.id); await Promise.all(ids.map(x=>sxTaiVe(x))); sxTaiVe1 = goc;
   const b = await docAnhHS(k.id+'_matTruoc'), tai = !!k.anhTai, n = sxDsAnhTai().length;
   sxDonAnhTai(); const con = await SX_DOC_ANH_CU(k.id+'_matTruoc');
   const lai = await docAnhHS(k.id+'_matTruoc');
   return {max, b:!!b, tai, n, con:!!con, conCo:!!k.anhTai===false, lai:!!lai}; }, k2 && k2.id);
 ok('tải ảnh từ Drive: tối đa 2 file cùng lúc', r2.max<=2 && r2.max>=1, r2.max);
 ok('🧹 Dọn ảnh tải về: xóa bản trong máy (Drive giữ), xem lại thì tự tải lại', r2.b && r2.tai && r2.n>=1 && !r2.con && r2.lai, JSON.stringify(r2));
 o.forEach(x=>console.log(x)); if(loi.length) console.log('LỖI TRANG:', loi.slice(0,5).join(' | '));
 console.log(o.filter(x=>x[0]==='✓').length+'/'+o.length+' đạt'); await b.close(); process.exit(o.some(x=>x[0]!=='✓') || loi.length ? 1 : 0);
})();
