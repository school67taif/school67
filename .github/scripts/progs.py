# تحديث بيانات برامج الخطة التشغيلية للوحة اليومية
import re,json,glob,os,html
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
tr={ord(a):str(i) for i,a in enumerate('٠١٢٣٤٥٦٧٨٩')}
def norm(s):
    s=html.unescape(re.sub(r'<[^>]+>',' ',s));s=re.sub(r'[\u064B-\u0652\u0640]','',s)
    s=s.replace('أ','ا').replace('إ','ا').replace('آ','ا').replace('ة','ه').replace('ى','ي')
    return re.sub(r'\s+',' ',re.sub(r'[«»"()\[\]—–\-·،:.]',' ',s)).strip()
plan=R+'/f/الخطة التشغيلية ١٤٤٨هـ.html'
if not os.path.exists(plan): plan=max([f for f in glob.glob(R+'/f/*.html') if os.path.basename(f).startswith('الخطة التشغيلية')],key=os.path.getsize)
t=open(plan,encoding='utf8').read()
ev_text=''
se=R+'/f/e01/ملف التقويم الذاتي.html'
if os.path.exists(se):
    s=open(se,encoding='utf8').read()
    ev_text=' | '.join(norm(l) for l in re.findall(r'"[a-zA-Z_0-9-]+": *\["([^"]{5,300})", *"https?://[^"]+", *"f"\]',s) if '1447' not in l)
parts=re.split(r'<div class="prog-name">',t);out=[]
for seg in parts[1:]:
    name=html.unescape(re.sub(r'<[^>]+>','',seg.split('</div>',1)[0])).strip()
    m=re.search(r'<div class="prog-meta">(.*?)</div>',seg,re.S)
    if not m: continue
    spans=[html.unescape(re.sub(r'<[^>]+>','',x)).strip() for x in re.findall(r'<span>(.*?)</span>(?=<span|\s*$|<)',m.group(1),re.S)]
    meta=html.unescape(re.sub(r'<[^>]+>',' ',m.group(1))).translate(tr)
    d=re.search(r'(\d{1,2})\s*/\s*(\d{1,2})\s*/\s*1448',meta)
    if not d: continue
    mm=re.sub(r'<span class="target-pill">.*?</span>','',m.group(1),flags=re.S)
    own=re.search(r'👤\s*(.*?)(?:📎|$)',html.unescape(re.sub(r'<[^>]+>','\x01',mm)).replace('\n',' '))
    owner=re.sub(r'\x01+',' ',own.group(1)).strip()[:60] if own else ''
    body=seg[:seg.find('<div class="prog-top">')] if '<div class="prog-top">' in seg else seg
    ev=any(re.search(r'value="[^"]+"',x) for x in re.findall(r'<input[^>]*class="evidence-input[^>]*>',body))
    if not ev:
        n=norm(name)
        if len(n)>=12 and n in ev_text: ev=True
    stm=re.search(r'الحالة:\s*(?:<b>)?\s*([^<]{0,40})',body);st=stm.group(1) if stm else ''
    out.append({'n':name,'d':int(d.group(1)),'m':int(d.group(2)),'o':owner,'ev':ev,'st':'defer' if ('مؤجل' in st or '⏳' in st) else ('done' if '✅' in st else '')})
imp=[]
try:
    ip=R+'/f/ملف خطة التحسين والتطوير 1448هـ.html';x=open(ip,encoding='utf8').read()
    k='<script type="application/json" id="data">';j=x.find(k)+len(k);D=json.loads(x[j:x.find('</script>',j)])
    def walk(o):
        if isinstance(o,dict):
            if isinstance(o.get('steps'),list) and o['steps'] and isinstance(o['steps'][0],dict) and 'st' in o['steps'][0]: yield o
            for v in o.values(): yield from walk(v)
        elif isinstance(o,list):
            for v in o: yield from walk(v)
    for it in walk(D):
        for q in it['steps']:
            imp.append({'c':it.get('c',''),'t':q.get('t',''),'st':q.get('st',''),'p':q.get('p',''),'r':(it.get('f') or {}).get('resp','')})
except Exception as e: print('imp',e)
os.makedirs(R+'/d',exist_ok=True)
new='window.S67PROGS='+json.dumps(out,ensure_ascii=False)+';window.S67IMP='+json.dumps(imp,ensure_ascii=False)+';'
p=R+'/d/s67progs.js';old=open(p,encoding='utf8').read() if os.path.exists(p) else ''
if new!=old and out: open(p,'w',encoding='utf8').write(new)
print(len(out),'no evidence:',[o['n'][:28] for o in out if not o['ev']])
