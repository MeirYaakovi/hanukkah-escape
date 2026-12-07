import json,glob
pool=[]
for f in sorted(glob.glob("stages/pack_*.json")): pool+=json.load(open(f,encoding="utf8"))
open("stages.js","w",encoding="utf8").write("var POOL="+json.dumps(pool,ensure_ascii=False,separators=(",",":"))+";\n")
from collections import Counter
print(len(pool),Counter(s["type"] for s in pool),Counter(s["cat"] for s in pool),Counter(s["lvl"] for s in pool))
