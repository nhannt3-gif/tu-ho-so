// T2 (KY_THUAT_MOI_0512, anh 05/12 "lên kế hoạch và làm luôn"): BỐ CỤC BẢN IN CHUẨN — bổ sung cho t179.
//   t179 so TỪNG KÝ TỰ phần thân bản in, nhưng mẫu Hồ sơ Tổ / Hồ sơ vay lấy CSS ở khung ngoài (hsoLap().trang) + TR_CSS (trDan)
//   → sửa CSS chung làm chữ dời / nhảy trang thì t179 không thấy. Phép này dựng ĐỦ trang in (inChuan, như khi bấm In),
//   đo vị trí + cỡ mọi dòng chữ (px, lệch ≤ 1 px bỏ qua) + chiều cao trang, so với tests/chuan/bocuc.json.
//   Dữ liệu GIẢ (tests/gianho31, qua chuan_lay.js). Chỉ ghi lại chuẩn mẫu anh đã duyệt đổi:
//     node tests/t435.js --ghi            → ghi mẫu CHƯA có chuẩn bố cục
//     node tests/t435.js --ghi tên1 tên2  → ghi đè đúng các mẫu đó
const { chromium } = require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
const fs = require('fs'), path = require('path');
const F = path.join(__dirname, 'chuan', 'bocuc.json'), LECH = 1;
(async()=>{ const b = await chromium.launch(); const p = await b.newPage({viewport:{width:1440, height:900}}); const loiTrang = []; p.on('pageerror', e=>loiTrang.push(e.message));
  await p.route(/accounts\.google|apis\.google/, r=>r.abort()); await require('./tv.js')(p);
  await p.goto('file://'+path.resolve(__dirname, '..', 'index.html')); await p.waitForTimeout(1500);
  const {trang, loi} = await require('./chuan_lay.js')(p);
  const q = await b.newPage({viewport:{width:1200, height:900}}); q.on('pageerror', e=>loiTrang.push('trang in: '+e.message));
  const DO = {};
  for(const k of Object.keys(trang)){
    const h = await p.evaluate(h=>inChuan(h, 0), trang[k]);
    await q.setContent(h, {waitUntil:'load'}); await q.waitForTimeout(300);
    DO[k] = await q.evaluate(()=>{ const o = [], t = [], tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n;
      while((n = tw.nextNode())){ const s = n.nodeValue.trim(); if(!s) continue; const r = document.createRange(); r.selectNodeContents(n); const c = r.getBoundingClientRect(); if(!c.width) continue;
        o.push([Math.round(c.left), Math.round(c.top+scrollY), Math.round(c.width), Math.round(c.height)]); t.push(s.slice(0, 30)); }
      return {cao:document.body.scrollHeight, o, t}; });
  }
  await b.close();
  const chuan = fs.existsSync(F) ? JSON.parse(fs.readFileSync(F, 'utf8')) : {};
  const arg = process.argv.slice(2);
  if(arg[0]==='--ghi'){ const ds = arg.slice(1); let g = 0;
    Object.keys(DO).sort().forEach(k=>{ if(ds.length ? ds.indexOf(k)>=0 : !chuan[k]){ chuan[k] = {cao:DO[k].cao, o:DO[k].o}; g++; console.log('ghi '+k); } });
    const o = {}; Object.keys(chuan).sort().forEach(k=>{ o[k] = chuan[k]; });
    fs.writeFileSync(F, '{\n'+Object.keys(o).map(k=>JSON.stringify(k)+':'+JSON.stringify(o[k])).join(',\n')+'\n}\n'); console.log('đã ghi '+g+' mẫu'); return; }
  const R = [], ok = (ten, dk, chi) => R.push((dk ? '✓ ' : '✗ ')+ten+(chi ? ' — '+chi : ''));
  Object.keys(DO).sort().forEach(k=>{ const a = chuan[k], c = DO[k];
    if(!a) return ok('bố cục '+k, false, 'chưa có chuẩn (node tests/t435.js --ghi)');
    if(Math.abs(a.cao-c.cao)>LECH) return ok('bố cục '+k, false, 'chiều cao trang in '+a.cao+' → '+c.cao+' px (nhảy trang / thêm bớt dòng?)');
    if(a.o.length!==c.o.length) return ok('bố cục '+k, false, 'số dòng chữ '+a.o.length+' → '+c.o.length);
    const i = a.o.findIndex((x, j)=>x.some((v, m)=>Math.abs(v-c.o[j][m])>LECH));
    ok('bố cục '+k, i<0, i<0 ? '' : 'dời ở «'+c.t[i]+'»: [x,y,rộng,cao] '+JSON.stringify(a.o[i])+' → '+JSON.stringify(c.o[i]));
  });
  Object.keys(chuan).filter(k=>!(k in DO)).forEach(k=>ok('bố cục '+k, false, 'có chuẩn nhưng không lấy được bản in (mẫu bị bỏ / đổi tên?)'));
  ok('lấy đủ bản in, không lỗi trang', !loi.length && !loiTrang.length, loi.concat(loiTrang.slice(0, 3)).join(' · '));
  R.forEach(x=>console.log(x)); const dat = R.filter(x=>x[0]==='✓').length;
  console.log(dat+'/'+R.length+' đạt'); process.exit(dat===R.length ? 0 : 1); })();
