/* ============================================================
   36b. ĐỒNG BỘ NHẬT KÝ THAY ĐỔI (DBN) — 3.625 (anh 05/12 "máy nào ghi trước và được xác nhận thì máy mở sau đó phải đồng bộ
   tuần tự theo thứ tự thời gian" · "góp lên toàn bộ cho TK 2 làm 1 lần" — docs/DONG_BO_CHUAN_0512.md mục 5–6).
   - Ghi = THÊM: mỗi lần đẩy, máy tạo 1 file thay đổi nhỏ mới `td_<sổ>_<giờ>_<máy>_<ngẫu nhiên>.json` (chỉ mục vừa đổi), không sửa file máy khác.
   - Xác nhận = Drive nhận: tem của mỗi mục = giờ tạo do Drive cấp (createdTime) + id file → thứ tự theo giờ Drive, KHÔNG theo giờ máy.
     Cùng 1 mục sửa ở 2 máy → bản Drive xác nhận SAU thắng.
   - Máy đẩy phải KÉO xong trước (M.dong = kéo → đẩy); kéo lỗi thì không đẩy (lượt sau làm lại); vẫn lưu trong máy bình thường.
   - Sổ gốc (vd meta.json) giữ định dạng cũ + `dbn.tem` (tem từng mục) → máy chưa cập nhật vẫn đọc được; máy mới đọc sổ gốc rồi áp nhật ký.
   - Cắm rút: localStorage 'tuhoso_dbn' = 'tat' → về đường cũ (ghi đè sổ gốc như trước), không mất dữ liệu.
   Một sổ đăng ký: DBN.dangKy(ten, {thuMuc:fn→Promise<id>, chup:fn→{khóa: giá trị}, ap:fn(khóa, giá trị|null)}).
   ============================================================ */
var DBN = (function(){
  var M = {SO:{}, TT:{}, GIU:30, LE:15};   /* GIU: ngày giữ file thay đổi đã gộp vào sổ gốc · LE: phút lùi mốc khi liệt kê (Drive hiện file chậm) */
  /* 3.630 (anh 06/12 "phải không phụ thuộc vào máy"): công tắc CHUNG = cài đặt đồng bộ D.cauHinh.dbnTat (bấm 1 máy, máy kia tự theo — luôn đi đường file cài đặt kiểu cũ,
     nên máy đang bật hay đang tắt đều nhận); công tắc RIÊNG máy (localStorage) chỉ để cứu 1 máy hỏng */
  M.rieng = function(){ try{ return localStorage.getItem('tuhoso_dbn')==='tat'; } catch(e){ return false; } };
  M.chung = function(){ return !!(typeof D!=='undefined' && D.cauHinh && D.cauHinh.dbnTat); };
  M.bat = function(){ return !M.rieng() && !M.chung(); };
  M.doi = function(){ try{ if(M.rieng()) localStorage.removeItem('tuhoso_dbn'); else localStorage.setItem('tuhoso_dbn', 'tat'); } catch(e){} return M.bat(); };
  M.doiChung = function(){ D.cauHinh.dbnTat = !M.chung(); if(typeof luu==='function') luu();   /* ghi rõ false khi bật lại (xóa khóa thì gộp kiểu cũ không lan) */
    if(typeof dongBoCauHinh==='function' && typeof DR!=='undefined' && DR.sanSang) dongBoCauHinh('tu'); return !M.chung(); };
  M.dangKy = function(ten, cfg){ M.SO[ten] = cfg; };
  /* chuỗi ổn định (khóa sắp xếp) → so 2 máy không lệch vì thứ tự khóa */
  M.on = function(v){ if(v===null || v===undefined) return 'null'; if(typeof v!=='object') return JSON.stringify(v);
    if(Array.isArray(v)) return '['+v.map(M.on).join(',')+']';
    return '{'+Object.keys(v).sort().filter(function(k){ return v[k]!==undefined; }).map(function(k){ return JSON.stringify(k)+':'+M.on(v[k]); }).join(',')+'}'; };
  M.bam = function(v){ return v===null || v===undefined ? '' : chBamChu(M.on(v)); };
  M.tem = function(f){ return String(f.createdTime||'')+'|'+f.id; };
  /* trạng thái 1 sổ trong máy: tem từng mục, dấu băm bản đã đồng bộ (goc), file đã áp (da), mốc giờ Drive đã kéo tới */
  M.nap = function(ten){ if(M.TT[ten]) return Promise.resolve(M.TT[ten]);
    return docFile('dbn_'+ten).then(function(s){ var t = null; try{ t = typeof s==='string' ? JSON.parse(s) : s; } catch(e){}
      t = t && t.v===1 ? t : {v:1, tem:{}, goc:null, da:{}, moc:''}; M.TT[ten] = t; return t; }); };
  /* trạng thái gắn với thư mục Drive: đổi thư mục (vd cài đặt bị trống → chạy với thư mục khác, sự cố 09/10) → khởi đầu lại, không mang tem / dấu đã đồng bộ sang */
  M.ganTM = function(ten, idTM){ return M.nap(ten).then(function(t){ if(!idTM) return t; if(t.tm && t.tm!==idTM){ t = M.TT[ten] = {v:1, tem:{}, goc:null, da:{}, moc:'', tm:idTM}; return M.luu(ten).then(function(){ return t; }); }
    if(!t.tm){ t.tm = idTM; } return t; }); };
  M.luu = function(ten){ var t = M.TT[ten]; return t ? luuFile('dbn_'+ten, JSON.stringify(t)) : Promise.resolve(); };
  /* lần đầu bật trên máy: mọi mục hiện có coi như đã đồng bộ (đã đi qua sổ gốc) + chụp sao lưu sổ trong máy */
  /* cGoc = mục của sổ gốc trên Drive (cùng khuôn chup): chỉ mục TRÙNG sổ gốc mới coi là đã đồng bộ; mục chỉ máy này có → đẩy qua nhật ký */
  M.khoiDau = function(ten, cGoc){ var t = M.TT[ten], C = M.SO[ten]; if(!t || t.goc) return Promise.resolve();
    var c = C.chup(), g = {}; cGoc = cGoc || {}; Object.keys(c).forEach(function(k){ var b = M.bam(c[k]); if(!M.dang(c[k]) && b===M.bam(cGoc[k])) g[k] = b; }); t.goc = g;
    return luuFile('dbn_'+ten+'_truoc', JSON.stringify({luc:new Date().toISOString(), c:c})).then(function(){ return M.luu(ten); }); };
  M.choDay = function(ten){ var t = M.TT[ten], C = M.SO[ten], c = C.chup(), d = {}; if(!t || !t.goc) return d;
    Object.keys(c).forEach(function(k){ if(M.bam(c[k])!==(t.goc[k]||'')) d[k] = c[k]; });
    Object.keys(t.goc).forEach(function(k){ if(!(k in c) && t.goc[k]) d[k] = null; });
    return d; };
  /* áp 1 mục từ nơi khác nếu tem mới hơn và máy này không có sửa chưa đẩy ở mục đó */
  M.ap1 = function(ten, k, v, tem, cho){ var t = M.TT[ten], C = M.SO[ten];
    if(cho && (k in cho)) return 0; if(tem <= (t.tem[k]||'')) return 0;
    t.tem[k] = tem; var b = M.bam(v); if(b===(t.goc[k]||'')) return 0;
    C.ap(k, v===undefined ? null : v); if(b) t.goc[k] = b; else delete t.goc[k]; return 1; };
  /* sổ gốc (đọc được bởi máy cũ): các mục có tem → theo tem; trả lại phần còn lại để gộp kiểu cũ */
  M.goc = function(ten, giaTri, tem){ var t = M.TT[ten]; if(!t || !t.goc) return 0; var cho = M.choDay(ten), n = 0;
    Object.keys(tem||{}).forEach(function(k){ n += M.ap1(ten, k, giaTri(k), tem[k], cho); }); return n; };
  M.laTem = function(ten, k){ var t = M.TT[ten]; return !!(t && t.tem[k]); };
  M.temGhi = function(ten){ var t = M.TT[ten]; return t ? JSON.parse(JSON.stringify(t.tem)) : {}; };
  M.ds = function(ten, idTM, sau, truoc){ var ra = [];
    var q = "'"+idTM+"' in parents and trashed=false and name contains 'td_"+ten+"_'"+(sau ? " and createdTime > '"+sau+"'" : '')+(truoc ? " and createdTime < '"+truoc+"'" : '');
    var trang = function(tk){ return goiDrive('https://www.googleapis.com/drive/v3/files?q='+encodeURIComponent(q)+'&orderBy=createdTime&fields=nextPageToken,files(id,name,createdTime)&pageSize=1000'+(tk ? '&pageToken='+encodeURIComponent(tk) : ''))
      .then(function(r){ ra = ra.concat((r && r.files)||[]); return r && r.nextPageToken ? trang(r.nextPageToken) : ra; }); };
    return trang('').then(function(f){ return f.filter(function(x){ return String(x.name).indexOf('td_'+ten+'_')===0; })
      .sort(function(a, b){ var x = M.tem(a), y = M.tem(b); return x<y ? -1 : x>y ? 1 : 0; }); }); };
  M.lui = function(iso, phut){ var d = new Date(iso); return isNaN(d) ? '' : new Date(d.getTime()-phut*60000).toISOString(); };
  /* KÉO: áp lần lượt mọi file thay đổi mới (theo giờ Drive) */
  M.keo = function(ten, idTM){ var t = M.TT[ten], n = 0;
    return M.ds(ten, idTM, t.moc ? M.lui(t.moc, M.LE) : '').then(function(fs){ var cho = M.choDay(ten), moi = fs.filter(function(f){ return !t.da[f.id]; }), daK = 0, ma = 'dbn_'+ten;
      if(moi.length && typeof TIEN!=='undefined') TIEN.bat(ma, 'Nhận thay đổi · '+(M.TEN_SO[ten] || ten), moi.length);   /* 3.634 tiến độ */
      return fs.reduce(function(p, f){ return p.then(function(){ if(t.da[f.id]) return; if(typeof TIEN!=='undefined') TIEN.toi(ma, ++daK);
        return goiDrive('https://www.googleapis.com/drive/v3/files/'+f.id+'?alt=media').then(function(j){
          if(!j || !j.muc) throw new Error('File thay đổi hỏng: '+f.name);
          var tem = M.tem(f); Object.keys(j.muc).forEach(function(k){ n += M.ap1(ten, k, j.muc[k], tem, cho); });
          t.da[f.id] = f.createdTime; if(String(f.createdTime) > t.moc) t.moc = String(f.createdTime); }); }); }, Promise.resolve());
    }).then(function(){ if(typeof TIEN!=='undefined') TIEN.xong('dbn_'+ten); var lui = M.lui(t.moc, 24*60); Object.keys(t.da).forEach(function(id){ if(t.da[id] < lui) delete t.da[id]; }); return M.luu(ten); })
      .then(function(){ return n; }); };
  /* ĐẨY: ghi 1 file thay đổi mới; Drive trả createdTime → tem các mục */
  M.matNgan = function(ten, d){ var t = M.TT[ten], C = M.SO[ten], c = C.chup(), con = {}, mat = {}, tong = {}, ng = function(k){ var i = k.indexOf('|'); return i<0 ? '' : k.slice(0, i); }, id = function(k){ return k.slice(k.indexOf('|')+1); };
    Object.keys(c).forEach(function(k){ con[id(k)] = 1; });
    Object.keys(t.goc || {}).forEach(function(k){ var n = ng(k); tong[n] = (tong[n]||0)+1; });
    Object.keys(d).forEach(function(k){ if(d[k]===null && !con[id(k)]){ var n = ng(k); mat[n] = (mat[n]||0)+1; } });
    var ra = null; Object.keys(mat).forEach(function(n){ if(!ra && n && mat[n]>20 && mat[n]*2>(tong[n]||0)) ra = {ng:n, mat:mat[n], tong:tong[n]||0}; }); return ra; };
  M.dang = function(v){ return !!(v && typeof v==='object' && v.__cho); };
  M.day = function(ten, idTM){ var t = M.TT[ten], d0 = M.choDay(ten), d = {}; Object.keys(d0).forEach(function(k){ if(!M.dang(d0[k])) d[k] = d0[k]; });
    var ks = Object.keys(d); if(!ks.length) return Promise.resolve(0);
    /* chặn xóa hàng loạt (máy bị mất dữ liệu trong máy mà sổ trạng thái còn) — như "chặn ghi trống" của khối */
    var xoa = ks.filter(function(k){ return d[k]===null; }).length, tong = Object.keys(t.goc).length;
    if(xoa>20 && xoa*2>tong){ if(!M.daBaoXoa && typeof baoLoi==='function'){ M.daBaoXoa = 1; baoLoi('Không đồng bộ: máy này định xóa '+xoa+'/'+tong+' mục ('+ten+') — có thể dữ liệu trong máy bị mất. Vào 💾 Sao lưu để kiểm tra.'); }
      return Promise.reject(new Error('Chặn xóa hàng loạt '+ten+': '+xoa+'/'+tong)); }
    /* 3.692 (anh 23/12 — tab Văn bản mất sạch ở mọi máy, không qua thùng rác): chặn THEO TỪNG NGĂN. Rào trên tính trên tổng cả sổ (Scan ~850 mục)
       nên riêng ngăn Văn bản (134) biến mất vẫn lọt. "Mất không rõ lý do" = mục bỏ mà id không còn ở ngăn khác của máy này
       (không vào Thùng rác, không có dấu xóa hẳn xh|) → một ngăn mất >20 mục và quá nửa ngăn → không đẩy. Xóa / gỡ bình thường đều có rác hoặc dấu xóa nên không bị chặn. */
    var ngLoi = M.matNgan(ten, d);
    if(ngLoi){ if(!M.daBaoXoa && typeof baoLoi==='function'){ M.daBaoXoa = 1; baoLoi('Không đồng bộ: ngăn '+ngLoi.ng+' trên máy này mất '+ngLoi.mat+'/'+ngLoi.tong+' mục không qua thùng rác — có thể dữ liệu trong máy bị mất. Máy khác giữ nguyên. Vào 🧰 Dọn kho › 🛟 Sao lưu để lấy lại.'); }
      return Promise.reject(new Error('Chặn mất ngăn '+ten+'/'+ngLoi.ng+': '+ngLoi.mat+'/'+ngLoi.tong)); }
    var may = String(typeof maMayCua==='function' ? maMayCua() : 'may').replace(/[^\w-]/g, '').slice(0, 24) || 'may';
    var ten1 = 'td_'+ten+'_'+new Date().toISOString().replace(/[:.]/g, '-')+'_'+may+'_'+Math.random().toString(36).slice(2, 8)+'.json';
    var noi = JSON.stringify({v:1, so:ten, may:may, luc:new Date().toISOString(), muc:d}), bien = '----tuhosodbn'+Date.now();
    var body = new Blob(['--'+bien+'\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n'+JSON.stringify({name:ten1, parents:[idTM]})+'\r\n--'+bien+'\r\nContent-Type: application/json\r\n\r\n', noi, '\r\n--'+bien+'--'], {type:'multipart/related; boundary='+bien});
    return goiDrive('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,createdTime', {method:'POST', headers:{'Content-Type':'multipart/related; boundary='+bien}, body:body})
      .then(function(f){ if(!f || !f.id) throw new Error('Drive chưa xác nhận file thay đổi');
        var go = f.createdTime ? Promise.resolve(f) : goiDrive('https://www.googleapis.com/drive/v3/files/'+f.id+'?fields=id,createdTime');
        return go.then(function(f2){ var tem = M.tem({id:f.id, createdTime:f2.createdTime || new Date().toISOString()});
          ks.forEach(function(k){ t.tem[k] = tem; var b = M.bam(d[k]); if(b) t.goc[k] = b; else delete t.goc[k]; });
          t.da[f.id] = f2.createdTime || ''; return M.luu(ten); }).then(function(){ return ks.length; }); }); };
  /* 1 lượt: kéo xong mới đẩy (máy mở sau đồng bộ đến hiện tại rồi mới ghi phần mình) */
  M.CHAY = {}; M.LOI = {};
  /* 3.628 (Đ7): lỗi lặp lại → giãn 30 giây → 1 → 2 → … tối đa 30 phút (lỗi đầu thử lại ngay lượt sau); thành công thì xóa */
  M.gian = function(lan){ return lan<=1 ? 0 : Math.min(30*60000, 30000*Math.pow(2, lan-2)); };
  M.dong = function(ten, idTM){ if(!M.bat() || !M.SO[ten]) return Promise.resolve(null);
    var L = M.LOI[ten]; if(L && Date.now()<L.sau) return Promise.reject(new Error('Nhật ký '+ten+' đang giãn sau lỗi (thử lại sau '+Math.ceil((L.sau-Date.now())/1000)+' giây)'));
    var truoc = M.CHAY[ten] || Promise.resolve(), p = truoc.catch(function(){}).then(function(){ return M.dong1(ten, idTM); })   /* 1 lượt / sổ một lúc (tránh đẩy trùng) */
      .then(function(x){ delete M.LOI[ten]; if(x && (x.keo || x.day)) M.ghiNK(ten, x.keo, x.day, ''); return x; },
        function(e){ if(typeof TIEN!=='undefined') TIEN.xong('dbn_'+ten, e); var l = M.LOI[ten] = {lan:((M.LOI[ten] || {}).lan || 0)+1}; l.sau = Date.now()+M.gian(l.lan); M.ghiNK(ten, 0, 0, String(e && e.message || e)); throw e; });
    M.CHAY[ten] = p.then(function(){ return null; }, function(){ return null; }); return p; };
  /* nhật ký đồng bộ (50 dòng gần nhất, chỉ trong máy) — xem ở 💾 Sao lưu khi "2 máy lệch" */
  M.nk = function(){ try{ var a = JSON.parse(localStorage.getItem('tuhoso_dbn_nk') || '[]'); return Array.isArray(a) ? a : []; } catch(e){ return []; } };
  M.ghiNK = function(ten, keo, day, loi){ var a = M.nk(); a.unshift({l:new Date().toISOString(), s:ten, k:keo || 0, d:day || 0, e:loi || ''}); try{ localStorage.setItem('tuhoso_dbn_nk', JSON.stringify(a.slice(0, 50))); } catch(e){} };
  M.TEN_SO = {sl:'Số liệu', kp:'Ma trận PDF', kd:'Danh sách', ch:'Cài đặt'};
  M.nkHTML = function(){ var a = M.nk();
    return '<div class="hso-kb-nhom"><b>🔄 Nhật ký đồng bộ theo thứ tự</b> <small>(3.625–3.628: mỗi lần lưu ghi thêm file thay đổi nhỏ; bản Drive xác nhận sau thắng)</small>'+
      '<div class="sl-phu">'+(M.bat() ? 'Đang bật' : M.chung() ? 'Đã tắt cho MỌI máy (về cách cũ)' : 'Đã tắt RIÊNG máy này')+(a.length ? ' · '+a.length+' lượt gần nhất' : ' · chưa có lượt nào')+'</div>'+
      (a.length ? '<div class="cuon"><table class="bc-bang"><thead><tr><th>Lúc</th><th>Sổ</th><th>Nhận về</th><th>Gửi đi</th><th>Lỗi</th></tr></thead><tbody>'+a.slice(0, 20).map(function(x){
        return '<tr><td>'+String(x.l).slice(5, 16).replace('T', ' ')+'</td><td>'+(M.TEN_SO[x.s] || x.s)+'</td><td class="s">'+x.k+'</td><td class="s">'+x.d+'</td><td>'+(typeof coChuHTML==='function' ? coChuHTML(x.e) : '')+'</td></tr>'; }).join('')+'</tbody></table></div>' : '')+
      '<div class="hang-nut"><button class="nho" data-lenh="dbn.doiChung" title="Bấm ở 1 máy — các máy khác tự theo ở lần đồng bộ cài đặt sau">'+(M.chung() ? 'Bật lại cho mọi máy' : 'Tắt cho mọi máy (về cách cũ)')+'</button>'+
        '<button class="nho" data-lenh="dbn.doi" title="Chỉ dùng khi 1 máy bị lỗi riêng">'+(M.rieng() ? 'Bật lại máy này' : 'Chỉ tắt máy này')+'</button></div></div>'; };
  M.dong1 = function(ten, idTM){
    return M.ganTM(ten, idTM).then(function(){ return M.khoiDau(ten); }).then(function(){ return M.keo(ten, idTM); })
      .then(function(n){ return M.day(ten, idTM).then(function(m){ return {keo:n, day:m}; }); }); };
  /* dọn file thay đổi đã gộp vào sổ gốc, cũ hơn GIU ngày (1 lần / ngày / máy) → Thùng rác Drive */
  M.don = function(ten, idTM){ var t = M.TT[ten]; if(!t) return Promise.resolve(0); var hom = new Date().toISOString().slice(0, 10);
    if(t.don===hom) return Promise.resolve(0); t.don = hom;
    var truoc = new Date(Date.now()-M.GIU*864e5).toISOString();
    return M.ds(ten, idTM, '', truoc).then(function(fs){ return fs.reduce(function(p, f){ return p.then(function(){ return typeof xoaFileDrive==='function' ? xoaFileDrive(f.id).catch(function(){}) : null; }); }, Promise.resolve()).then(function(){ return M.luu(ten); }).then(function(){ return fs.length; }); })
      .catch(function(){ return 0; }); };
  /* khuôn chung cho sổ dạng {nhóm: {ô: giá trị}}: bo = {chữ khóa: tên nhóm} · chuan(l, v, goc) chuẩn hóa giá trị (bỏ trường chỉ máy này dùng) */
  M.chupTu = function(S, bo, chuan, goc){ var c = {}; if(!S) return c;
    Object.keys(bo).forEach(function(l){ var m = S[bo[l]] || {}; Object.keys(m).forEach(function(o){ var v = chuan ? chuan(l, m[o], goc) : m[o]; if(v!==undefined) c[l+'|'+o] = v; }); }); return c; };
  /* đọc sổ gốc: mục có tem → theo tem (M.goc), trả bản sao r đã bỏ các mục có tem để gộp kiểu cũ không đè */
  M.locGoc = function(ten, r, bo, chuan){ M.nGoc = 0; if(!M.bat() || !r || !M.TT[ten] || !M.TT[ten].goc) return r;
    M.nGoc = M.goc(ten, function(k){ var i = k.indexOf('|'), v = (r[bo[k.slice(0, i)]] || {})[k.slice(i+1)]; if(v===undefined) return null; v = chuan ? chuan(k.slice(0, i), v, 1) : v; return v===undefined ? null : v; }, (r.dbn && r.dbn.tem) || {});
    var ra = JSON.parse(JSON.stringify(r)); delete ra.dbn;
    Object.keys(bo).forEach(function(l){ var m = ra[bo[l]] || {}; Object.keys(m).forEach(function(o){ if(M.laTem(ten, l+'|'+o)) delete m[o]; }); });
    return ra; };
  M.laTen = function(s){ return /^td_[a-z0-9]+_.+\.json$/i.test(String(s||'')); };
  return M;
})();
/* Sổ dùng DBN tự đăng ký ở gói sở hữu sổ (vd sổ số liệu: js/22 slDbnDangKy) — gói này không đọc biến kho. */
/* giao diện: thêm vào 💾 Sao lưu (cắm rút — bỏ file này là mất mục, không ảnh hưởng chỗ khác) */
if(typeof kbSaoLuuHTML==='function'){ var DBN_SL = kbSaoLuuHTML; kbSaoLuuHTML = function(){ return DBN.nkHTML()+DBN_SL.apply(this, arguments); }; }
if(typeof gdDangKy==='function' && typeof gdLenh==='function') gdDangKy('dbn', gdLenh({
  doi:function(){ DBN.doi(); bao(DBN.rieng() ? 'Đã tắt riêng máy này (máy khác vẫn chạy).' : 'Đã bật lại máy này.', 4); try{ hsoKBHop('sl'); } catch(e){} },
  doiChung:function(){ var b = DBN.doiChung(); bao(b ? 'Đã bật lại đồng bộ theo thứ tự cho mọi máy.' : 'Đã tắt đồng bộ theo thứ tự cho MỌI máy — máy khác tự theo ở lần đồng bộ cài đặt sau.', 5); try{ hsoKBHop('sl'); } catch(e){} } }));
