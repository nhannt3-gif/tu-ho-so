/* ============================================================
   36d. SỔ THAY ĐỔI CỦA DRIVE (DDOI) — 3.635 T3 (KY_THUAT_MOI_0512 mục 4; anh 08/12 "code tiếp").
   - Trước: mỗi phút app hỏi Drive liệt kê lại các thư mục (khối, nhật ký, chimuc…) dù không máy nào sửa gì.
   - Nay: lượt mỗi phút hỏi "sổ thay đổi" của Drive (changes.list từ mã đánh dấu lần trước) — không có file nào đổi → BỎ QUA lượt liệt kê
     (vẫn đẩy phần máy này nếu có). Quyền drive.file → sổ chỉ gồm file của app (mọi máy cùng tài khoản).
   - An toàn: chưa có mã / lỗi / mất mạng / quá 10 phút từ lần quét đủ → quét đủ như cũ. Mở app, quay lại app, bấm tay: luôn quét đủ (không qua cửa này).
   - Cắm rút: localStorage 'tuhoso_ddoi' = 'tat' hoặc bỏ dòng <script> → như cũ. ES5, 1 không gian tên.
   ============================================================ */
var DDOI = (function(){
  var M = {tok:'', du:0, GIAN:10*60000, boQua:0, hoi:0, dang:null};
  M.bat = function(){ try{ return localStorage.getItem('tuhoso_ddoi')!=='tat'; } catch(e){ return true; } };
  M.docTok = function(){ if(M.tok) return M.tok; try{ M.tok = localStorage.getItem('tuhoso_ddoi_tok') || ''; } catch(e){} return M.tok; };
  M.ghiTok = function(t){ M.tok = t || ''; try{ if(t) localStorage.setItem('tuhoso_ddoi_tok', t); else localStorage.removeItem('tuhoso_ddoi_tok'); } catch(e){} };
  M.layTok = function(){ return goiDrive('https://www.googleapis.com/drive/v3/changes/startPageToken').then(function(r){ if(!r || !r.startPageToken) throw new Error('Drive chưa trả mã sổ thay đổi'); M.ghiTok(r.startPageToken); return r.startPageToken; }); };
  /* đếm thay đổi từ mã cũ (đi hết các trang), ghi mã mới */
  M.dem = function(tok){ var n = 0;
    var trang = function(t){ return goiDrive('https://www.googleapis.com/drive/v3/changes?pageToken='+encodeURIComponent(t)+'&pageSize=1000&fields=nextPageToken,newStartPageToken,changes(fileId)').then(function(r){
      if(!r) throw new Error('Sổ thay đổi rỗng'); n += (r.changes || []).length;
      if(r.nextPageToken) return trang(r.nextPageToken);
      if(!r.newStartPageToken) throw new Error('Thiếu mã mới'); M.ghiTok(r.newStartPageToken); return n; }); };
    return trang(tok); };
  /* → Promise(true = cần quét đủ, false = không có gì đổi, bỏ qua) */
  M.coDoi = function(){
    if(!M.bat() || typeof goiDrive!=='function' || typeof DR==='undefined' || !DR.online) return Promise.resolve(true);
    if(M.dang) return M.dang;
    var day = Date.now()-M.du >= M.GIAN, tok = M.docTok();
    /* quét đủ: lấy mã MỚI trước rồi mới quét → thay đổi xảy ra trong lúc quét vẫn nằm sau mã, lượt sau thấy */
    if(day || !tok) return M.dang = M.layTok().then(function(){ M.du = Date.now(); M.dang = null; return true; }, function(){ M.dang = null; M.du = Date.now(); return true; });
    M.hoi++;
    return M.dang = M.dem(tok).then(function(n){ M.dang = null; if(n) return true; M.boQua++; return false; },
      function(){ M.dang = null; M.ghiTok(''); return true; });   /* mã hỏng / lỗi → bỏ mã, quét đủ (lần sau lấy mã mới) */
  };
  return M;
})();
