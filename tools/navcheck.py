#!/usr/bin/env python3
"""בדיקת ניווט והתקדמות: מסלולים בין חדרים, גובה רצפה רציף, התקדמות לפי NEED, ומנעולים.
שימוש: python3 tools/navcheck.py   (קוד יציאה 0 = הכול תקין)"""
import asyncio,os,sys,re,json
from playwright.async_api import async_playwright
REPO=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MOCK=open(os.path.join(REPO,'tools','mock_mqtt.js'),encoding='utf8').read()
HOOK="window.__n={ev:function(s){return eval(s);}};"
def build():
    s=open(os.path.join(REPO,'index.html'),encoding='utf8').read()
    k=s.index('</script>',s.index('function frame(now)'));e=s.rindex('})();',0,k)
    s=s[:e]+HOOK+"\n"+s[e:]
    p=os.path.join(REPO,'.nav_tmp_%d.html'%os.getpid());open(p,'w',encoding='utf8').write(s);return p
JS=open(os.path.join(REPO,'tools','navcheck.js'),encoding='utf8').read()
async def main():
    p0=build();errs=[]
    async with async_playwright() as p:
        b=await p.chromium.launch(args=["--use-gl=swiftshader","--enable-webgl","--ignore-gpu-blocklist"])
        pg=await (await b.new_context(viewport={'width':390,'height':780})).new_page()
        pg.on('pageerror',lambda e:errs.append('PAGEERROR '+str(e)))
        await pg.route('**/mqtt.min.js',lambda r:r.fulfill(body=MOCK,content_type='application/javascript'))
        await pg.goto('file://'+p0,timeout=180000);await pg.wait_for_timeout(5000)
        res=await pg.evaluate("__n.ev("+json.dumps("(function(){"+JS+"})()")+")")
        await b.close()
    os.remove(p0)
    bad=0
    for r in res['report']:
        print(r);bad+=r.startswith('FAIL')
    print('JSERRORS:',errs or 'none');print('FAILS:',bad)
    sys.exit(1 if bad or errs else 0)
asyncio.run(main())
