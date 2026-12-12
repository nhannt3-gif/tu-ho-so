# 3 phép kiểm mục 0.5 (bản mở rộng): cú pháp, trùng tên hàm, thiếu hàm (onclick + mọi lời gọi)
import re,subprocess,sys,os,tempfile
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import ghep
MO_COI='--mo-coi' in sys.argv   # 3.227: in đủ danh sách hàm mồ côi
if MO_COI: sys.argv.remove('--mo-coi')
MOC='--moc' in sys.argv   # 3.230: ghi số đo hiện tại làm mốc mới (sau khi dọn bớt / anh duyệt tăng)
if MOC: sys.argv.remove('--moc')
# 3.142: app tách nhiều file → ghép lại (index.html + css/ + js/) rồi kiểm như một file; có đối số = kiểm 1 file HTML đã ghép
s=open(sys.argv[1],encoding='utf-8').read() if len(sys.argv)>1 else ghep.ghep()
ban=re.search(r"var APP_BAN = '([^']+)'",s)
lech=sorted({v for v in re.findall(r'\?v=([^"]+)"',open(os.path.join(ghep.GOC,'index.html'),encoding='utf-8').read())}-{ban.group(1) if ban else ''}) if len(sys.argv)<2 else []
blocks=re.findall(r'<script>(.*?)</script>',s,re.S)
loi=[]
for i,bk in enumerate(blocks):
    t=tempfile.NamedTemporaryFile('w',suffix='.js',delete=False,encoding='utf-8'); t.write(bk); t.close()
    r=subprocess.run(['node','--check',t.name],capture_output=True,text=True)
    if r.returncode: loi.append('khối %d: %s'%(i,r.stderr.strip().splitlines()[-1] if r.stderr else '?'))
    os.unlink(t.name)
js='\n'.join(blocks)
top=re.findall(r'^function\s+([\w$]+)',js,re.M)
dup=sorted({x for x in top if top.count(x)>1})
defs=set(re.findall(r'function\s+([\w$]+)',js))|set(re.findall(r'(?:var|let|const)\s+([\w$]+)',js))|set(re.findall(r'\bwindow\.([\w$]+)\s*=',js))
defs|=set(re.findall(r'(?:var|let|const)\s+[^;]*?,\s*([\w$]+)\s*=',js))
# 3.462 (KE_HOACH_DON_NEN D1): bớt báo nhầm "thiếu hàm" — hàm gán biến (x = function…), tên trong danh sách var a = …, b = null (gán lại ở js/mau)
defs|=set(re.findall(r'([\w$]+)\s*=\s*function\b',js))|set(re.findall(r',\s*([\w$]+)\s*=\s*(?:null|function)\b',js))
# tham số hàm
for ps in re.findall(r'function\s*[\w$]*\s*\(([^)]*)\)',js): defs|=set(x.strip() for x in ps.split(',') if x.strip())
toan_cuc=set('''CompressionStream DecompressionStream Response _ThungRac chimuc lý alert prompt confirm setTimeout clearTimeout setInterval clearInterval parseInt parseFloat isNaN isFinite String Number Array Object JSON Math Date Promise Blob File FileReader URL Uint8Array Float32Array Float64Array Int32Array Uint32Array TextEncoder Error RegExp encodeURIComponent decodeURIComponent unescape escape fetch getComputedStyle requestAnimationFrame Boolean Symbol Map Set structuredClone indexedDB atob btoa Image DataTransfer event IntersectionObserver MutationObserver ClipboardItem createImageBitmap TextDecoder Worker ArrayBuffer DataView DOMParser XMLSerializer Event matchMedia'''.split())
kw=set('if for while switch catch function return typeof new delete in of do else case void throw'.split())
def boChuoi(t):
    out=[];i=0;n=len(t)
    while i<n:
        c=t[i]
        if t.startswith('/*',i): j=t.find('*/',i+2); i=n if j<0 else j+2; continue
        if t.startswith('//',i) and (i==0 or t[i-1] not in ':\\'): j=t.find('\n',i); i=n if j<0 else j; continue
        if c in '"\'`':
            j=i+1
            while j<n and t[j]!=c:
                if t[j]=='\\': j+=1
                elif t[j]=='\n' and c!='`': break
                j+=1
            out.append('""'); i=j+1; continue
        out.append(c); i+=1
    return ''.join(out)
js2=boChuoi(js)
# 3.557: hàm bị thay hẳn (xem thước đo thay_han) — bỏ qua tên làm khóa trong bảng lệnh ({ten:function…})
def khoa_may_la():
    try:
        import importlib.util
        sp = importlib.util.spec_from_file_location('so_khoa_may', os.path.join(G,'tools','so_khoa_may.py')); m = importlib.util.module_from_spec(sp); sp.loader.exec_module(m)
        return len(set(m.quet()) - set(m.doc_so().get('khoa', {})))
    except Exception: return 0

def thay_han(t):
    ra=[]
    for m in re.finditer(r'^function ([\w$]+)\s*\(',t,re.M):
        n=m.group(1); o=re.search(r'^'+re.escape(n)+r'\s*=\s*function\b',t[m.end():],re.M)
        if not o: continue
        doan=t[m.end():m.end()+o.start()]
        if not [x for x in re.finditer(r'(?<![\w$.])'+re.escape(n)+r'(?![\w$])(?!\s*\()',doan) if not (re.search(r'[{,]\s*$',doan[:x.start()]) and re.match(r'\s*:',doan[x.end():]))]: ra.append(n)
    return ra
goi=set(re.findall(r'(?<![\w$.\\])([A-Za-z_$][\w$]*)\s*\(',js2))
thieu=sorted(x for x in goi if x not in defs and x not in toan_cuc and x not in kw)
onc=set(re.findall(r'on(?:click|change|input|keydown|blur|drop|dragstart|dragover)=\\?["\'](?:[^"\']*?;)?\s*([A-Za-z_$][\w$]*)\(',s))
thieu_onc=sorted(x for x in onc if x not in defs and x not in toan_cuc and x not in kw)
if lech: loi.append('?v= trong index.html (%s) khác APP_BAN' % ', '.join(lech))
# 3.231: bản điện thoại dt.html + js/dt/*.js — cú pháp từng file, ?v= cùng APP_BAN
if len(sys.argv)<2 and os.path.exists(os.path.join(ghep.GOC,'dt.html')):
    import glob as _g
    for p in sorted(_g.glob(os.path.join(ghep.GOC,'js','dt','*.js'))+_g.glob(os.path.join(ghep.GOC,'js','khuon','*.js'))):   # 3.236: + khuôn nạp khi dùng
        r=subprocess.run(['node','--check',p],capture_output=True,text=True)
        if r.returncode: loi.append(os.path.basename(p)+': '+(r.stderr.strip().splitlines()[-1] if r.stderr else '?'))
    lv=sorted({v for v in re.findall(r'\?v=([^"]+)"',open(os.path.join(ghep.GOC,'dt.html'),encoding='utf-8').read())}-{ban.group(1) if ban else ''})
    if lv: loi.append('?v= trong dt.html (%s) khác APP_BAN' % ', '.join(lv))
    sw=os.path.join(ghep.GOC,'dt-sw.js')
    if os.path.exists(sw):
        r=subprocess.run(['node','--check',sw],capture_output=True,text=True)
        if r.returncode: loi.append('dt-sw.js: lỗi cú pháp')
        if ban and ("'tuhoso-dt-%s'" % ban.group(1)) not in open(sw,encoding='utf-8').read(): loi.append('dt-sw.js: tên bộ đệm khác APP_BAN')
# 3.237 (R4): phép thử nhanh lớp Nghiệp vụ (node, < 1 giây) — trượt là lỗi
if len(sys.argv)<2 or '--nhanh' in sys.argv:
    _r=subprocess.run(['node',os.path.join(ghep.GOC,'tests','nhanh','thu.js')],capture_output=True,text=True)
    _d=(_r.stdout.strip().splitlines() or ['?'])[-1]
    if _r.returncode: loi.append('phép thử nhanh: '+_d+' — '+'; '.join(x[2:] for x in _r.stdout.splitlines() if x.startswith('✗'))[:300])
    NHANH=_d
else: NHANH=''
# 3.234 (anh 17/10: dòng trắng ở chế độ tối): biến màu chưa khai mà dự phòng là màu sáng cố định → chế độ tối ra mảng trắng
_cs=open(os.path.join(ghep.GOC,'css','app.css'),encoding='utf-8').read(); _khai=set(re.findall(r'(--[\w-]+)\s*:',_cs+s))
for v,du in re.findall(r'var\((--[\w-]+)\s*,\s*(#[0-9a-fA-F]{3,6}|white)\)',_cs):
    if v not in _khai and (du=='white' or int(du[1:2],16)>=12): loi.append('css: var(%s,%s) — biến chưa khai, chế độ tối ra màu sáng'%(v,du))
# 3.260 (R4 phần 2): khóa cài đặt dùng thẳng trong mã (D.cauHinh.<khóa> hoặc D.cauHinh["<khóa>"]) phải có trong sổ js/17b-so-cai-dat.js
_so=open(os.path.join(ghep.GOC,'js','17b-so-cai-dat.js'),encoding='utf-8').read().split('var CH_SO = {')[1].split('\n};')[0]
_dk=set(re.findall(r"([A-Za-z_]\w*):'",_so))
_dung=set(a or b for a,b in re.findall(r"D\.cauHinh(?:\.([A-Za-z_]\w*)|\[['\"]([A-Za-z_]\w*)['\"]\])",s))
_chua=sorted(_dung-_dk)
if _chua: loi.append('khóa cài đặt chưa ghi vào sổ js/17b-so-cai-dat.js: '+', '.join(_chua))
# 3.227 (anh 17/10: dọn rác, kiểm toàn vẹn): hàm mồ côi = khai báo nhưng tên không xuất hiện ở chỗ nào khác (kể cả onclick trong chuỗi) — chỉ báo, không làm trượt
dem={}
for w in re.findall(r'[A-Za-z_$][\w$]*',s): dem[w]=dem.get(w,0)+1
mo_coi=sorted({x for x in top if dem.get(x,0)<=1})
# 3.260 (phần C): hàm chỉ phép thử gọi (giữ có chủ ý — vd thXem đối chiếu 9 báo cáo 1 lượt) tách riêng, không tính là mồ côi
_thu=''.join(open(os.path.join(ghep.GOC,'tests',f),encoding='utf-8').read() for f in os.listdir(os.path.join(ghep.GOC,'tests')) if f.endswith('.js'))
chi_thu=[x for x in mo_coi if re.search(r'\b'+re.escape(x)+r'\b',_thu)]
mo_coi=[x for x in mo_coi if x not in chi_thu]
print('Cú pháp', 'OK' if not loi else 'LỖI '+'; '.join(loi), '· Trùng tên:', ', '.join(dup) or 'không', '· Thiếu hàm:', ', '.join(sorted(set(thieu)|set(thieu_onc))) or 'không')
if NHANH: print('Phép thử nhanh (tests/nhanh):', NHANH)
print('Hàm mồ côi (chỉ báo, dọn dần):', len(mo_coi), ('— '+', '.join(mo_coi)) if MO_COI else '— xem danh sách: python3 tests/kiem.py --mo-coi', '· chỉ phép thử gọi: %d%s'%(len(chi_thu), (' ('+', '.join(chi_thu)+')') if MO_COI else ''))
# 3.230 (R1 — KE_HOACH_CHUAN_HOA mục 2.7): THƯỚC ĐO chống lệch hướng — so với mốc tests/do_moc.json; tăng → ⚠ (giải thích trong CHANGELOG hoặc dọn bớt), giảm → hạ mốc bằng --moc
if len(sys.argv)<2:
    import json, glob
    G=ghep.GOC; tepjs=[p for l,p in ghep.tep() if l=='js']
    nd={p:open(os.path.join(G,p),encoding='utf-8').read() for p in tepjs}
    css=sum(os.path.getsize(os.path.join(G,p)) for l,p in ghep.tep() if l=='css')
    # 3.341 (RA_SOAT_KHO_2410): đếm MỌI chỗ đọc thẳng kho số liệu (biến + hàm tầng dưới) ở mọi file trừ LÕI (22-so-lieu đọc/nạp file, 22g dựng kỳ, 22k Nạp & KT = cửa ghi kho (3.346), 28 thành viên/TK, 29 cửa KHO) — trước chỉ 4 biến và bỏ qua cả nhóm 22*
    kho=sum(len(re.findall(r'\b(?:TO_K|TO_KS|SL_DB|SL_KHMON|SL_PHU|SL_TIM)\b|\bSLM\.bang\b|\b(?:slBo|slDocBang|toNap|tkBang)\(', boChuoi(t))) for p,t in nd.items() if not re.search(r'js/(22-so-lieu|22g-to|22k-nap-kt|28-tv-tk|29-kho)\.js$', p))
    # 3.384 (anh 26/10 "tất cả đều đọc từ kho chung" — QUY_CHUAN mục 15): đọc thẳng BẢNG GỐC (B.co.hstd / tv01 / nqh…, B.theoKH, B.mon) ngoài lõi nạp + kho → phải qua kcGoc / kcBang / kcKH / kcTK (js/73)
    bang=sum(len(re.findall(r'\.co\.(?:hstd|tv01|dsto|tt|nqh|nk|khd|lt|dnct)\b|\.theoKH\b|\bB\.mon\b', re.sub(r'/\*.*?\*/', '', boChuoi(t), flags=re.S))) for p,t in nd.items() if not re.search(r'js/(22-so-lieu|22g-to|22k-nap-kt|29-kho|73-kho-chuan)\.js$', p))
    # 3.464: hàm không tới được / trùng (tests/rac.js — acorn; không có acorn thì bỏ qua) · lớp CSS chết (tên lớp / id trong css/app.css không còn ở js / html / phép thử; trừ lớp thư viện tự sinh, lớp ghép tên động 'tiền-tố-'+…)
    try: RAC=json.loads(subprocess.run(['node',os.path.join(G,'tests','rac.js'),G],capture_output=True,text=True,timeout=120).stdout or '{}')
    except Exception: RAC={}
    if RAC.get('bo'): RAC={}
    def css_chet():
        c=re.sub(r'/\*.*?\*/','',open(os.path.join(G,'css','app.css'),encoding='utf-8').read(),flags=re.S)
        src=''.join(open(q,encoding='utf-8').read() for q in glob.glob(os.path.join(G,'js','**','*.js'),recursive=True)+glob.glob(os.path.join(G,'*.html'))+glob.glob(os.path.join(G,'tests','*.js')))
        tk=set(re.findall(r'[\w-]+',src)); pre=set(re.findall(r'''['"\s]([a-z][\w]*(?:-[\w]+)*-)['"]\s*\+''',src))|{x for x in re.findall(r'''([a-z][\w]*(?:-[\w]+)*-)['"]?\s*\+\s*\w''',src) if len(x)>2}
        TV={'markedContent','endOfContent','active','textLayer','highlight','selected'}   # lớp do pdf.js / thư viện tự sinh
        song=lambda n: n in tk or n in TV or bool(re.match(r'gl-c\d+$',n)) or any(n.startswith(x) for x in pre)   # gl-c+số: ghép tên (Giấy lĩnh, js/26)
        bad=set()
        for sel in re.findall(r'([^{}]+)\{[^{}]*\}',c):
            if sel.strip().startswith('@'): continue
            ps=[x.strip() for x in sel.split(',') if x.strip()]
            xau=[x for x in ps if [n for n in re.findall(r'[.#]([A-Za-z][\w-]*)',re.sub(r':not\([^)]*\)','',x)) if not song(n)]]
            if ps and len(xau)==len(ps):
                for x in xau: bad|={n for n in re.findall(r'[.#]([A-Za-z][\w-]*)',x) if not song(n)}
        return sorted(bad)
    do={'js_kb':sum(len(t.encode()) for t in nd.values())//1024, 'css_kb':css//1024, 'ham':len(top), 'bien':len(set(re.findall(r'^var\s+([\w$]+)',js,re.M))),
        'mo_coi':len(mo_coi), 'dong_dai':sum(1 for t in nd.values() for l in t.split('\n') if len(l)>400), 'onclick':len(re.findall(r'on(?:click|change|input)=\\?"',js)),
        'file_lon':sum(1 for t in nd.values() if len(t.encode())>150*1024), 'kho_thang':kho, 'bang_goc':bang,
        # 3.617 A12 (QUY_CHUAN 15 luật L1, anh 05/12): ma trận chốt tháng (ngăn ③) chỉ để xuất / lưu vết — màn hình đọc bộ kỳ KHO.nap; gọi KHO.maTran / MTT.doc ngoài js/99k (gói ma trận) + js/29-kho (cửa) → ⚠
        'ma_tran_ngoai':sum(len(re.findall(r'\b(?:KHO\.maTran|MTT\.doc)\s*\(', boChuoi(t))) for p,t in nd.items() if not re.search(r'js/(99k-ma-tran-thang|29-kho)\.js$', p)),
        # 3.462 (KE_HOACH_DON_NEN D2): nhánh riêng theo mẫu ở khung Hồ sơ (js/25, 25b, 25c) — mẫu mới gắn qua hsoMauGan, con số này chỉ được giảm
        'nhanh_mau':sum(len(re.findall(r"\bM\.k\s*[!=]==|\.test\(M\.k\)", boChuoi(t))) for p,t in nd.items() if re.search(r'js/25[bc]?-', p)),
        # 3.464 (anh 04/11 "hạn chế code rác" — KE_HOACH_DON_NEN 7.2): mã rác — không được tăng (mốc sau bản dọn: hàm chết 0 · lớp CSS chết 0; hàm trùng 2 = có lý do, xem KE_HOACH_DON_NEN 7.5)
        'ham_chet':RAC.get('ham_chet', 0), 'ham_trung':RAC.get('ham_trung', 0), 'css_chet':len(css_chet()),
        # 3.502 (rà soát 08/11 — Đợt 1, QUY_CHUAN mục 13): file JS MỚI (không có trong tests/js_cu.json) không khai hàm rời toàn cục — gói mới = 1 đối tượng (tên gói); mốc 0
        'goi_moi':sum(len(re.findall(r'^function\s', t, re.M)) for p,t in nd.items() if os.path.exists(os.path.join(G,'tests','js_cu.json')) and p.replace('\\','/') not in set(json.load(open(os.path.join(G,'tests','js_cu.json'),encoding='utf-8'))['cu'])),
        # 3.502: khóa D.cauHinh dùng trong code mà chưa ghi sổ tests/cau_hinh.json (tools/so_cau_hinh.py --them) — mốc 0
        # 3.557 (anh 20/11 "rà soát chuẩn hóa code cho gọn"): hàm bị THAY HẲN — `function x(){…}` rồi file sau gán `x = function…` mà không giữ bản cũ (bọc) → thân cũ là mã chết; mốc 0
        'thay_han':len(thay_han(js2)),
        'cau_hinh_la':len(set(k for t in nd.values() for k in re.findall(r'\bcauHinh\.([A-Za-z_$][\w$]*)', t)) - set(json.load(open(os.path.join(G,'tests','cau_hinh.json'),encoding='utf-8'))['khoa']) if os.path.exists(os.path.join(G,'tests','cau_hinh.json')) else set()),
        # 3.657 (anh 12/12 "lưu trữ thống nhất" → sổ khóa máy): khóa localStorage / sessionStorage trong code chưa ghi sổ tests/khoa_may.json (tools/so_khoa_may.py --them) — mốc 0
        'khoa_may_la':khoa_may_la()}
    ten={'js_kb':'JS KB','css_kb':'CSS KB','ham':'hàm chung','bien':'biến chung','mo_coi':'mồ côi','dong_dai':'dòng >400','onclick':'onclick','file_lon':'file >150 KB','kho_thang':'đọc thẳng biến kho','ma_tran_ngoai':'đọc ma trận chốt ngoài gói','bang_goc':'đọc thẳng bảng gốc','nhanh_mau':'nhánh mẫu riêng (js/25*)','ham_chet':'hàm không tới được','ham_trung':'hàm trùng','css_chet':'lớp CSS chết','goi_moi':'hàm rời ở gói mới','cau_hinh_la':'khóa cấu hình chưa ghi sổ','thay_han':'hàm bị thay hẳn','khoa_may_la':'khóa máy chưa ghi sổ'}
    pm=os.path.join(G,'tests','do_moc.json'); moc=json.load(open(pm,encoding='utf-8')) if os.path.exists(pm) else {}
    if MOC or not moc: json.dump(do,open(pm,'w',encoding='utf-8'),ensure_ascii=False,indent=1); moc=do
    vuot=[k for k in do if k in moc and do[k]>moc[k] and k not in ('js_kb','css_kb','ham','bien')]
    # 3.463 (anh 04/11 "hạn chế code rác, tối ưu chương trình, ko phải gò ép trong khoảng nào"): bỏ ngân sách KB (3.462) — số KB chỉ in để theo dõi; chống rác bằng các thước đo không được tăng
    print('Thước đo:', ' · '.join('%s %d%s'%(ten[k],do[k],('' if k not in moc or do[k]==moc[k] else ' (%+d)'%(do[k]-moc[k]))) for k in do), ('— ⚠ VƯỢT MỐC: '+', '.join(ten[k] for k in vuot)) if vuot else '— trong mốc')

