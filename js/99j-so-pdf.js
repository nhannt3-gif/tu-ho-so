/* ===== 3.610 (anh 04/12/2026: bước a "đưa KQGD vào ma trận món chuẩn" → "code và gộp và ghi lại để khi truy vấn có thể biết được KQGD của các phiên,
   nếu có thể có thể theo dõi KQGD riêng 1 bảng, CLT cũng vậy"): 📋 SỐ LIỆU TỪ FILE PDF (KQGD · CLT02) =====
   - Nguồn: bảng đã đọc của các file trong kho riêng Ma trận PDF (KPDF, js/99ia). Mỗi file KQGD = 1 phiên của 1 điểm (dòng Hội + dòng tổ); CLT02 = 1 xã × tháng / định kỳ.
   - Ghép tổ: cách ghép của đối chiếu KQGD ↔ Mẫu 31 (KQPDF.toCua: Hội + tên tổ trưởng trong điểm); CLT02 như CLT.ghep. Không ghép được → mã tổ trống (không đoán).
   - SOPDF.kqgd(tos, thang) → dòng mọi phiên · SOPDF.clt(tos, thang) → dòng CLT02 · SOPDF.phienTo(tos, thang) → {mã tổ: [phiên]} (bộ đệm theo lần gọi).
   - Ma trận món chuẩn (js/98 MCH.TRUONG): 9 trường KQGD cấp tổ — số phiên, từng phiên (ngày · dư nợ · thu nợ · lãi tồn · tiền gửi), phiên cuối, cộng thu nợ / thu lãi trong tháng.
   - 🗂 Ma trận PDF (js/99i) dùng SOPDF cho "📋 Bảng số liệu" (chip KQGD / CLT02). Chỉ đọc. ES5, 1 không gian tên. Cắm rút: bỏ dòng <script>. */
var SOPDF = (function(){
  var M = {};
  M.KQ = [['sokh', 'Số KH'], ['cv', 'Cho vay', 1], ['tn', 'Thu nợ', 1], ['dn', 'Dư nợ', 1], ['qh', 'Quá hạn', 1], ['kn', 'Nợ khoanh', 1], ['tl', 'Thu lãi', 1], ['lt', 'Lãi tồn', 1], ['tg', 'Tiền gửi', 1]];
  M.kd = function(s){ return typeof KQPDF!=='undefined' ? KQPDF.tenKD(s||'') : slChuan(s||''); };
  M.file = function(la){ return typeof KPDF==='undefined' ? [] : KPDF.ds(function(e){ return e && e.b && la(e.loai); }); };
  M.ngay = function(e){ return String(e.ngay || e.ky).slice(0, 10); };
  /* tổ của 1 điểm (theo tên điểm trên file) → {mã: {t}} cho KQPDF.toCua */
  M.toDiem = function(tos, diem){ var k = M.kd(diem), ds = (tos||[]).filter(function(t){ return t && !t.trucTiep && M.kd(t.tenDiem || '')===k; }), A = {};
    (ds.length ? ds : (tos||[]).filter(function(t){ return t && !t.trucTiep; })).forEach(function(t){ A[t.ma] = {t:t}; }); return A; };
  M.kqgd = function(tos, thang){
    var ra = [];
    M.file(function(l){ return typeof KQPDF!=='undefined' && KQPDF.laLoai(l); }).forEach(function(e){ var d = M.ngay(e); if(thang && d.slice(0, 7)!==thang) return;
      var t = e.tong || {}, A = M.toDiem(tos, t.diem || ''), rows = KPDF.dong(e);
      rows.forEach(function(o){ if(!o || (o.cap!=='to' && o.cap!=='hoi')) return; var b = o.cap==='to' ? KQPDF.toCua(o, o.hoi, A) : null;
        var r = {ngay:d, xa:t.xa || '', diem:t.diem || '', loai:e.loai, cap:o.cap, hoi:o.hoi || '', ten:o.cap==='to' ? (o.ten || '') : '', mato:b ? b.t.ma : ''};
        M.KQ.forEach(function(c){ r[c[0]] = o[c[0]] || 0; }); ra.push(r); }); });
    return ra.sort(function(a, b){ return a.ngay<b.ngay ? -1 : a.ngay>b.ngay ? 1 : (a.diem<b.diem ? -1 : a.diem>b.diem ? 1 : (a.cap===b.cap ? 0 : a.cap==='hoi' ? -1 : 1)); });
  };
  M.clt = function(tos, thang){
    var ra = [], theoXa = {};
    (tos||[]).forEach(function(t){ if(t && !t.trucTiep && t.tenXa) (theoXa[CLT.ma(t.tenXa)] = theoXa[CLT.ma(t.tenXa)] || []).push(t); });
    M.file(function(l){ return typeof CLT!=='undefined' && CLT.laLoai(l) && l!=='cltT_X'; }).forEach(function(e){ var th = String(e.ky).slice(0, 7); if(thang && th!==thang) return;
      var m = String(e.loai).match(/^clt(T|DK)_(.+)$/), ds = theoXa[m[2]] || [], t0 = e.tong || {};
      KPDF.dong(e).forEach(function(o){ var t = ds.filter(function(x){ return CLT.ghep(x, [o]); }); t = t.length===1 ? t[0] : null;
        ra.push({thang:th, loai:m[1]==='T' ? 'Tháng' : 'Định kỳ', xa:t0.xa || m[2], hoi:o.hoi || '', ten:o.ten || '', mato:t ? t.ma : '', diemGD:t ? (t.tenDiem || '') : '', xl:o.xl || '', diem:o.diem}); }); });
    return ra.sort(function(a, b){ return a.thang<b.thang ? -1 : a.thang>b.thang ? 1 : (a.xa<b.xa ? -1 : a.xa>b.xa ? 1 : (a.loai<b.loai ? 1 : a.loai>b.loai ? -1 : 0)); });
  };
  M.phienTo = function(tos, thang){ var g = {}; M.kqgd(tos, thang).forEach(function(r){ if(r.cap==='to' && r.mato) (g[r.mato] = g[r.mato] || []).push(r); }); return g; };
  /* ---------- ma trận món chuẩn: trường KQGD cấp tổ ---------- */
  var tien = function(v){ return typeof tdnTr==='function' ? tdnTr(v||0) : String(v||0); };
  var maTo = function(c, x){ if(x.mato) return x.mato; var o = x._o || (x.ku && typeof kcKU==='function' ? (kcKU(c.K, x.ku) || {}).dong : null) || ((typeof kcKH==='function' ? (kcKH(c.K, x.kh) || {}).dong : null) || [])[0] || {}; return toMaCua(o) || ''; };
  var phien = function(c, x){ if(!c._kqgd){ var th = String((c.B && c.B.ky) || (c.K && c.K.thang) || '').slice(0, 7); c._kqgd = M.phienTo(c.K ? KHO.dsToKy(c.K) : [], th); } return c._kqgd[maTo(c, x)] || []; };
  var cuoi = function(c, x){ var p = phien(c, x); return p[p.length-1] || null; };
  var cong = function(c, x, f){ return phien(c, x).reduce(function(s, r){ return s+(r[f]||0); }, 0); };
  M.TRUONG = [
    {k:'mc_kqgdN', ten:'KQGD số phiên trong tháng (tổ)', lay:function(c, x){ var n = phien(c, x).length; return n || ''; }},
    {k:'mc_kqgdPhien', ten:'KQGD từng phiên (tổ)', lay:function(c, x){ return phien(c, x).map(function(r){ return ngayVNsl(r.ngay).slice(0, 5)+': dư nợ '+tien(r.dn)+' · thu nợ '+tien(r.tn)+' · lãi tồn '+tien(r.lt)+' · tiền gửi '+tien(r.tg); }).join(' | '); }},
    {k:'mc_kqgdNgay', ten:'KQGD ngày phiên cuối (tổ)', lay:function(c, x){ var r = cuoi(c, x); return r ? ngayVNsl(r.ngay) : ''; }},
    {k:'mc_kqgdKH', ten:'KQGD số KH phiên cuối (tổ)', lay:function(c, x){ var r = cuoi(c, x); return r ? r.sokh || 0 : ''; }},
    {k:'mc_kqgdDn', ten:'KQGD dư nợ phiên cuối (tổ)', tien:1, lay:function(c, x){ var r = cuoi(c, x); return r ? r.dn || 0 : ''; }},
    {k:'mc_kqgdLt', ten:'KQGD lãi tồn phiên cuối (tổ)', tien:1, lay:function(c, x){ var r = cuoi(c, x); return r ? r.lt || 0 : ''; }},
    {k:'mc_kqgdTg', ten:'KQGD tiền gửi phiên cuối (tổ)', tien:1, lay:function(c, x){ var r = cuoi(c, x); return r ? r.tg || 0 : ''; }},
    {k:'mc_kqgdTn', ten:'KQGD thu nợ cộng các phiên trong tháng (tổ)', tien:1, lay:function(c, x){ return phien(c, x).length ? cong(c, x, 'tn') : ''; }},
    {k:'mc_kqgdTl', ten:'KQGD thu lãi cộng các phiên trong tháng (tổ)', tien:1, lay:function(c, x){ return phien(c, x).length ? cong(c, x, 'tl') : ''; }}
  ];
  if(typeof MCH!=='undefined' && MCH.TRUONG) M.TRUONG.forEach(function(f){ f.nguon = 'KQGD (PDF phiên — Ma trận PDF)'; f.khoa = 'Mã tổ (Hội + tên tổ trưởng trong điểm)'; f.gop = ['mon', 'kh', 'to'];
    if(!MCH.TRUONG.some(function(g){ return g.k===f.k; })) MCH.TRUONG.push(f);
    if(typeof BT_COT!=='undefined') f.gop.forEach(function(g){ var d = BT_COT[g]; if(d && !d.some(function(x){ return x.k===f.k; })) d.push({k:f.k, ten:f.ten, tien:f.tien, nguon:f.nguon}); }); });
  return M;
})();
