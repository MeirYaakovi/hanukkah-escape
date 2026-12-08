import json,sys,glob,re
CATS={"hanukkah","general","logic","math","words","observe","minigame"}
REQ={"text":["q","ans"],"num":["q","ans"],"choice":["q","opts","ans"],"order":["q","items"],"pairs":["q","pairs"],"memory":["q","pool","len","show_ms"],"tap":["q","target","secs","icon"],"timing":["q","zone","rounds","speed","icon"],"reaction":["q","rounds","max_ms","icon_wait","icon_go"],"lights":["q","size","shuffle","icon_on","icon_off"],"odd":["q","base","odd","size","rounds"],"rush":["q","ops","max","count","secs"]}
def check(s,seen,errs):
    i=s.get("id","?")
    for k in ["id","cat","lvl","title","type","hint","why"]:
        if k not in s or s[k] in ("",None): errs.append(f"{i}: missing {k}")
    if s.get("cat") not in CATS: errs.append(f"{i}: bad cat")
    if s.get("lvl") not in (1,2,3): errs.append(f"{i}: bad lvl")
    if i in seen: errs.append(f"{i}: duplicate id")
    seen.add(i)
    t=s.get("type")
    if t not in REQ: errs.append(f"{i}: bad type {t}"); return
    for k in REQ[t]:
        if k not in s: errs.append(f"{i}: type {t} missing {k}")
    if t=="text" and (not isinstance(s.get("ans"),list) or not s["ans"]): errs.append(f"{i}: text ans must be list")
    if t=="num" and not isinstance(s.get("ans"),int): errs.append(f"{i}: num ans must be int")
    if t=="choice":
        o=s.get("opts",[]);a=s.get("ans")
        if not(3<=len(o)<=5) or not isinstance(a,int) or not(0<=a<len(o)): errs.append(f"{i}: choice invalid")
    if t=="order" and not(4<=len(s.get("items",[]))<=6): errs.append(f"{i}: order needs 4-6 items")
    if t=="pairs" and not(4<=len(s.get("pairs",[]))<=5): errs.append(f"{i}: pairs needs 4-5")
    if t=="memory" and not(4<=s.get("len",0)<=8 and 4<=len(s.get("pool",[]))<=6): errs.append(f"{i}: memory params")
    if t=="rush":
        if not set(s.get("ops","")) <= set("+-*") or not s.get("ops"): errs.append(f"{i}: rush ops")
def check_playable(s,errs):
    """חידות מיני-משחק חייבות להיות אנושיות: קצב הקשות, אזור תזמון וזמן תגובה"""
    t=s.get("type");i=s.get("id")
    if t=="text" and "האות החסרה" in s.get("q","") and not any(len(a.replace(" ",""))==1 for a in s["ans"]): errs.append(f"{i}: missing-letter puzzle must accept the single letter")
    def _n(x): return re.sub(r'[\s"\'׳״.,!?\-]','',re.sub('[\u0591-\u05c7]','',str(x))).translate(str.maketrans('ךםןףץ','כמנפצ'))
    ans=[]
    if t=="text": ans=s.get("ans",[])
    for a in ans:
        if len(_n(a))>2 and _n(a) in _n(s.get("hint","")): errs.append(f"{i}: hint gives the answer away")
    if t=="tap" and s["target"]/s["secs"]>6.5: errs.append(f"{i}: tap needs {s['target']/s['secs']:.1f} taps/s (max 6.5)")
    if t=="timing" and s["zone"]<0.1: errs.append(f"{i}: timing zone too small")
    if t=="reaction" and s["max_ms"]<400: errs.append(f"{i}: reaction max_ms too tight")
    if t=="rush" and s["secs"]/s["count"]<5: errs.append(f"{i}: rush under 5s per question")
    if t=="memory" and s["show_ms"]<400: errs.append(f"{i}: memory show_ms too short")
def main():
    errs=[];seen=set();total=0
    files=sorted(glob.glob("stages/pack_*.json"))
    for f in files:
        try: d=json.load(open(f,encoding="utf8"))
        except Exception as e: errs.append(f"{f}: invalid json {e}"); continue
        if len(d)!=20: errs.append(f"{f}: has {len(d)} stages, need 20")
        for s in d: check(s,seen,errs); check_playable(s,errs); total+=1
    print("files",len(files),"stages",total)
    print("\n".join(errs) if errs else "ALL OK")
    sys.exit(1 if errs else 0)
main()
