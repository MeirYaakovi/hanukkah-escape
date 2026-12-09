#!/usr/bin/env python3
"""חותם את תשובות החידות: מקור התשובות (חבילות JSON עם תשובות גלויות) נמצא מחוץ לריפו הציבורי.
שימוש: python3 tools/seal_stages.py [תיקיית_מקור]   ברירת מחדל: /home/claude/private_stages
פלט: stages.js עם גיבוב SHA-256 של התשובות והסבר (why) מוצפן שנפתח רק עם התשובה הנכונה."""
import json,glob,hashlib,secrets,sys,base64,random,re
SRC=sys.argv[1] if len(sys.argv)>1 else '/home/claude/private_stages'
def norm(s):
    s=re.sub(r'[֑-ׇ]','',str(s).lower());s=re.sub(r'[\s"\'`´’‘”“׳״.,;:!?()\[\]\-–—_]','',s)
    return s.replace('ך','כ').replace('ם','מ').replace('ן','נ').replace('ף','פ').replace('ץ','צ')
def H(x):return hashlib.sha256(x.encode('utf8')).hexdigest()
def ks(key,n):
    out=b'';i=0
    while len(out)<n:out+=bytes.fromhex(H(key+':'+str(i)));i+=1
    return out[:n]
def enc(txt,key):
    b=txt.encode('utf8');k=ks(key,len(b));return base64.b64encode(bytes(x^y for x,y in zip(b,k))).decode()
pool=[]
for f in sorted(glob.glob(SRC+'/pack_*.json')):pool+=json.load(open(f,encoding='utf8'))
rnd=random.Random(secrets.token_hex(8))
out=[]
for p in pool:
    s=secrets.token_hex(4);t=p['type'];why=p.get('why','');canons=None
    q=dict(p)
    if t=='text':canons=[norm(a) for a in p['ans']];del q['ans']
    elif t=='num':canons=[str(p['ans'])];del q['ans']
    elif t=='choice':canons=[str(p['ans'])];del q['ans']
    elif t=='order':
        canons=['|'.join(p['items'])];it=list(p['items']);rnd.shuffle(it);q['items']=it
    elif t=='pairs':
        pr=p['pairs'];canons=['|'.join(sorted(l+'='+r for l,r in pr))]
        q['ph']=[H(s+'|p|'+l+'='+r) for l,r in pr]
        L=[l for l,r in pr];R=[r for l,r in pr];rnd.shuffle(L);rnd.shuffle(R);q['pl']=L;q['pr']=R;del q['pairs']
    if canons is not None:
        q['s']=s;q['ah']=[H(s+'|'+c) for c in canons]
        if why:q['wk']=[enc(why,s+'|'+c) for c in canons];del q['why']
    out.append(q)
open('stages.sealed.js','w',encoding='utf8').write('var POOL='+json.dumps(out,ensure_ascii=False,separators=(',',':'))+';\n')
print(len(out),'sealed')
