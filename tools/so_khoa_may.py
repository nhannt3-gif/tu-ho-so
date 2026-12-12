#!/usr/bin/env python3
"""3.657 (anh 12/12/2026 "các chỗ lưu có thống nhất với nhau hay mỗi tab lưu 1 kiểu" → "code hết và gộp", bước 3): SỔ KHÓA LƯU NHỎ LẺ TRÊN MÁY
(localStorage / sessionStorage — trạng thái vặt riêng từng máy, KHÔNG phải dữ liệu chính: dữ liệu chính ở kho chung D + kho file IndexedDB).

  python3 tools/so_khoa_may.py          → ghi docs/SO_KHOA_MAY.md (khóa · loại · file dùng · mô tả)
  python3 tools/so_khoa_may.py --them   → thêm khóa mới vào tests/khoa_may.json (mô tả trống — ghi tay 1 dòng)
  python3 tools/so_khoa_may.py --la     → in khóa trong code chưa có trong sổ (tests/kiem.py dùng; mốc 0)

Quét `localStorage|sessionStorage .setItem / getItem / removeItem (khóa, …)`: khóa chữ '…' hoặc hằng (var TEN = '…' / M.TEN = '…' cùng file);
khóa động (biến không tra được) ghi dạng `(động: TEN @ file)` — ghi tay vào sổ nếu cần. Luật đặt tên khóa MỚI: tiền tố `tuhoso_` (QUY_CHUAN mục 19).
"""
import re, os, sys, json
G = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
GOI = re.compile(r"\b(localStorage|sessionStorage)\.(?:setItem|getItem|removeItem)\(\s*([^,)]+)")
BOC = re.compile(r"(?:var\s+(\w+)\s*=\s*function|function\s+(\w+))\s*\(\s*(\w+)[^)]*\)\s*\{[^}]*?\b(localStorage|sessionStorage)\.\w+Item\(\s*\3\b")   # hàm bọc doc(k) / lsDoc(k)
HANG = re.compile(r"(?:\bvar\s+|\b[A-Z][A-Za-z_]*\.|[{,]\s*|^\s+)([A-Za-z_$][\w$]*)\s*[:=]\s*'([^'\\]+)'", re.M)

def tep():
    h = open(os.path.join(G, 'index.html'), encoding='utf-8').read()
    return re.findall(r'<script src="(js/[^"?]+)', h)

def quet():
    ra = {}; chung = {}
    for f in tep():   # hằng khai ở file khác (vd KHOA_HANG)
        p = os.path.join(G, f)
        if os.path.exists(p):
            for m in HANG.finditer(open(p, encoding='utf-8').read()): chung.setdefault(m.group(1), m.group(2))
    for f in tep():
        p = os.path.join(G, f)
        if not os.path.exists(p): continue
        t = open(p, encoding='utf-8').read()
        hang = {}
        for m in HANG.finditer(t): hang.setdefault(m.group(1), m.group(2))
        goi = [(m.group(1), m.group(2)) for m in GOI.finditer(t)]
        boc = {}
        for m in BOC.finditer(t): boc[m.group(1) or m.group(2)] = (m.group(4), m.group(3))
        for ten, (loai, bien) in boc.items():
            goi = [g for g in goi if g[1].strip() != bien]   # bỏ chỗ trong thân hàm bọc
            goi += [(loai, m.group(1)) for m in re.finditer(r"(?<![\w.$])" + re.escape(ten) + r"\(\s*([^,)]+)", t) if m.group(1).strip() != bien]
        for loai, x in goi:
            x = x.strip()
            mm = re.match(r"^\\?'([^'\\]+)\\?'$", x)
            if mm: k = mm.group(1)
            else:
                ten = x.split('.')[-1]
                k = hang.get(ten) or (chung.get(ten) if re.match(r'^[A-Z][A-Z0-9_]+$', ten) else None) or '(động: %s @ %s)' % (x, f.replace('js/', ''))
            r = ra.setdefault(k, {'loai':set(), 'tep':[], 'n':0})
            r['loai'].add('local' if loai=='localStorage' else 'phiên'); r['n'] += 1
            if f not in r['tep']: r['tep'].append(f)
    return ra

def doc_so():
    p = os.path.join(G, 'tests', 'khoa_may.json')
    return json.load(open(p, encoding='utf-8')) if os.path.exists(p) else {'khoa':{}}

def main():
    ra = quet(); so = doc_so(); kh = so.setdefault('khoa', {})
    if '--la' in sys.argv:
        for k in sorted(set(ra) - set(kh)): print(k)
        return
    if '--them' in sys.argv:
        for k in sorted(set(ra) - set(kh)): kh.setdefault(k, '')
        so['ghi'] = 'Sổ khóa lưu nhỏ lẻ trên máy (3.657): {khóa: mô tả 1 dòng}. Khóa mới trong code → python3 tools/so_khoa_may.py --them rồi ghi mô tả. Bảng: docs/SO_KHOA_MAY.md (tự sinh).'
        json.dump({'ghi':so['ghi'], 'khoa':dict(sorted(kh.items()))}, open(os.path.join(G, 'tests', 'khoa_may.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
    L = ['# Sổ khóa lưu nhỏ lẻ trên máy (tự sinh — `python3 tools/so_khoa_may.py`)', '',
         '> Trạng thái vặt riêng từng máy (localStorage / sessionStorage): đang thu gọn / mở, hàng chờ, khóa Drive, công tắc cứu 1 máy… **Không** chứa dữ liệu chính',
         '> (dữ liệu chính: kho chung D + kho file IndexedDB `luuFile` / `docFile`, đồng bộ Drive qua nhật ký đồng bộ). Mô tả ghi ở `tests/khoa_may.json`.',
         '> Luật: khóa MỚI đặt tiền tố `tuhoso_`; khóa cũ giữ tên (đổi tên = mất trạng thái đã lưu trên máy anh). `tests/kiem.py` chặn khóa chưa ghi sổ (mốc 0).', '',
         '| Khóa | Loại | Số chỗ | File dùng | Mô tả |', '|---|---|---|---|---|']
    for k in sorted(ra, key=lambda x: (x.startswith('('), x)):
        r = ra[k]
        L.append('| `%s` | %s | %d | %s | %s |' % (k, ' · '.join(sorted(r['loai'])), r['n'], ' · '.join(x.replace('js/', '') for x in r['tep'][:5]), kh.get(k, '')))
    open(os.path.join(G, 'docs', 'SO_KHOA_MAY.md'), 'w', encoding='utf-8').write('\n'.join(L) + '\n')
    print('Đã ghi docs/SO_KHOA_MAY.md (%d khóa) · khóa chưa ghi sổ: %d' % (len(ra), len(set(ra) - set(kh))))

if __name__ == '__main__':
    main()
