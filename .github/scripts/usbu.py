# تجميع أعمال الأسبوع والنواقص
# الاستخدام python3 usbu.py [yyyy-mm-dd] [ملف الكشوف json] [ملف التواقيع json] [ملف المنسوبات json]
import re,json,sys,os,glob,html,subprocess,collections
from datetime import date,timedelta,datetime,timezone
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
A=sys.argv[1:];T=date.fromisoformat(A[0]) if A else (datetime.now(timezone.utc)+timedelta(hours=3)).date()
S=T+timedelta((6-T.weekday())%7);E=S+timedelta(6)   # من الأحد إلى السبت
DN=['الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت','الأحد']
js='const o={};for(let i=-150;i<60;i++){const d=new Date(Date.UTC(%d,%d,%d+i,9));const p={};new Intl.DateTimeFormat("en-u-ca-islamic-umalqura",{day:"numeric",month:"numeric",year:"numeric",timeZone:"Asia/Riyadh"}).formatToParts(d).forEach(x=>p[x.type]=parseInt(x.value));o[d.toISOString().slice(0,10)]=[p.day,p.month,p.year]}console.log(JSON.stringify(o))'%(T.year,T.month-1,T.day)
H=json.loads(subprocess.run(['node','-e',js],capture_output=True,text=True).stdout);G={tuple(v):k for k,v in H.items()}
def hj(d): v=H.get(str(d));return '%d - %d - %dهـ'%tuple(v) if v else str(d)
def g(day,m):
    for dd in (day,day-1):
        for y in (H[str(T)][2],):
            if (dd,m,y) in G: return date.fromisoformat(G[(dd,m,y)])
def load(k):
    s=open(R+'/d/s67progs.js',encoding='utf8').read();i=s.index(k+'=')+len(k)+1;return json.JSONDecoder().raw_decode(s[i:])[0]
print('الأسبوع من',hj(S),'إلى',hj(E),S,E)
b=open(R+'/f/اللوحة اليومية للمدرسة.html',encoding='utf8').read()
def obj(k):
    m=re.search(r'\b'+k+r'\s*=\s*(?=[\[{])',b)
    try: return json.JSONDecoder().raw_decode(b[m.end():])[0] if m else {}
    except Exception: return {}
D=obj('DAYTYPE');KT={'remote':'عن بعد','onsite':'حضوري','holiday':'إجازة'};du={}
for m in re.finditer(r'"(20\d\d-\d\d-\d\d)": (\[\[.*?\]\])',b):
    try: du[m.group(1)]=json.loads(m.group(2))
    except Exception: pass
print('\n## أيام الأسبوع')
J=json.load(open(R+'/barid/jadwal.json',encoding='utf8'))
for i in range(5):
    d=S+timedelta(i);print(DN[d.weekday()],hj(d),'اختبارات' if J['D'].get(str(d))=='exam' else KT.get(D.get(str(d)),'نوع اليوم غير محدد في اللوحة'),'| المناوبة:',' و '.join(' في '.join(x) for x in du.get(str(d),[])) or '—')
print('\n## مواعيد الفصل الثاني هذا الأسبوع والذي يليه')
for x in J['E']:
    d=date.fromisoformat(x['d'])
    if S<=d<=E+timedelta(7): print('-',DN[d.weekday()],hj(d),'|',x['t'],'|',x['b'])
for m in re.finditer(r'<td class=q>\d+</td><td>([^<]+)</td><td>([^<]+)</td><td>[^<\d]*(\d+) - (\d+) - (\d+)هـ</td><td>([^<]*)</td>',open(R+'/f/سجل اجتماعات اللجان والفرق المدرسية — الفصل الدراسي الثاني 1448هـ.html',encoding='utf8').read()):
    k=G.get((int(m[3]),int(m[4]),int(m[5])))
    if k and D.get(k)!='holiday' and S<=date.fromisoformat(k)<=E+timedelta(7): print('-',DN[date.fromisoformat(k).weekday()],hj(k),'| اجتماع',m[1],'|',m[2],m[6])
for x in J['W']:
    if x['f']==str(S): print('\n## أعمال طوال الأسبوع',x['n'],'من الفصل الثاني');[print('-',*y[1:]) for y in x['w']]
P=load('S67PROGS');w=[];l=[];n=[];df=[]
if not P: print('!! قائمة برامج الخطة فاضية راجعي progs.py')
for p in P:
    d=g(p['d'],p['m'])
    if p['st']=='defer': df.append((d,p))
    elif d and S<=d<=E: w.append((d,p))
    elif d and E<d<=E+timedelta(14): n.append((d,p))
    elif (d is None or d<S) and not p['ev'] and p['st']!='done' and p['m']<=H[str(T)][1]: l.append((d,p))
def show(t,L):
    print('\n##',t,len(L))
    for d,p in sorted(L,key=lambda x:str(x[0])): print('-',(DN[d.weekday()]+' '+hj(d)) if d else '%d - %d'%(p['d'],p['m']),'|',p['n'],'|',p['o'],'|','له شاهد' if p['ev'] else 'بدون شاهد')
show('برامج الخطة هذا الأسبوع',w);show('برامج متأخرة بدون شاهد',l);show('برامج الأسبوعين التاليين',n);show('برامج مؤجلة',df)
I=[x for x in load('S67IMP') if x['p'] and not re.search('منف|مكتمل|منجز',x['st'])]
def imp(t,f):
    L=[x for x in I if f(date.fromisoformat(x['p']))];print('\n##',t,len(L))
    for x in sorted(L,key=lambda x:x['p']): print('-',hj(x['p']),'|',x['c'],'|',x['t'],'|',x['st'],'|',x['r'])
imp('خطة التحسين متأخر',lambda d:d<S);imp('خطة التحسين هذا الأسبوع',lambda d:S<=d<=E);imp('خطة التحسين الأسبوع التالي',lambda d:E<d<=E+timedelta(7))
if len(A)>3:
    K,V,N=[json.load(open(x,encoding='utf8'))['values'][1:] for x in A[1:4]]
    nm={r[0]:r[1] for r in N if len(r)>1 and re.match(r's\d\d$',r[0])};jb={r[0]:(r[2] if len(r)>2 else '') for r in N}
    dn=collections.defaultdict(set)
    for r in V:
        if len(r)>1: dn[r[0]].add(r[1])
    per=collections.defaultdict(list);print('\n## التواقيع الناقصة في الكشوف المفتوحة')
    for r in K:
        r=r+['']*5
        if r[4].strip()!='نعم': continue
        x=r[3].strip();ks=list(nm) if x=='all' else [k for k in nm if 'معلمة' in jb[k]] if x=='teachers' else [k.strip() for k in x.split(',')]
        ks=[k for k in ks if k in nm]
        for k in ks:
            if k not in dn[r[0]]: per[nm[k]].append(r[1])
    for k,v in sorted(per.items(),key=lambda x:-len(x[1])): print('-',k,'|',len(v),'|',' ؛ '.join(v))
    print('\n## عدد إجابات الاستبيانات')
    for r in K:
        if re.match(r'(rida|baramij|tawasul-istibana|tawasul-khibrat|khitta-taqyim|khitta-taswit|suluk|tawthiq)',r[0]): print('-',r[1],'|',len(dn[r[0]]))
print('\n## خانات ناقصة في الملفات المفتوحة')
for f in sorted(glob.glob(R+'/f/*.html')):
    t=open(f,encoding='utf8',errors='ignore').read();t=re.sub(r'(?s)<(script|style)\b.*?</\1>',' ',t);t=re.sub(r'\s+',' ',html.unescape(re.sub(r'<[^>]+>',' ',t)))
    L=[t[max(0,m.start()-60):m.end()+50].strip() for m in re.finditer(r'يُ?ستكمل من|بانتظار رفع|لم يُ?رفع|لا يوجد شاهد|بدون شاهد|غير مكتمل|لم يُ?نفذ',t)]
    if L: print('-',os.path.basename(f)[:-5],'|',len(L),'|',' … '.join(L[:3]))
