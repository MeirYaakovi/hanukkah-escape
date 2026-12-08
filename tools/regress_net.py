#!/usr/bin/env python3
"""בדיקות רגרסיה לרשת ולרב-משתתפים (מדמה שרת MQTT ציבורי שנופל, מאבד הודעות שמורות, שחקן שמצטרף באמצע הפינאלה וכו׳).
שימוש: python3 tools/regress_net.py   (קוד יציאה 0 = הכול עבר)"""
import asyncio,os,sys,re
from playwright.async_api import async_playwright
REPO=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MOCK=open(os.path.join(REPO,'tools','mock_mqtt.js'),encoding='utf8').read()
_src=open(os.path.join(REPO,'tools','regress.py'),encoding='utf8').read()
_ns={};exec(_src[_src.index('HOOK=('):_src.index('def build')],_ns);HOOK=_ns['HOOK']+"window.__dbg.fin=function(){return fin;};"
def build():
    s=open(os.path.join(REPO,'index.html'),encoding='utf8').read()
    k=s.index('</script>',s.index('function frame(now)'));e=s.rindex('})();',0,k)
    s=s[:e]+HOOK+"\n"+s[e:]
    s=re.sub(r'<script src="wings/[^"]+"></script>','',s)
    p=os.path.join(REPO,'.regress_net_%d.html'%os.getpid());open(p,'w',encoding='utf8').write(s);return p
RES=[]
def check(name,ok,info=''):
    RES.append((name,bool(ok)));print(('PASS ' if ok else 'FAIL ')+name+((' | '+str(info)) if (info!='' and not ok) else ''),flush=True)
async def main():
    p0=build();retained={};pages=[];errs=[]
    async with async_playwright() as p:
        b=await p.chromium.launch(args=["--use-gl=swiftshader","--enable-webgl","--ignore-gpu-blocklist"])
        throttle="window.requestAnimationFrame=function(f){return setTimeout(function(){f(performance.now())},200);};"
        async def mk(name,hash_='',skew=0,ctx=None):
            if ctx is None:ctx=await b.new_context(viewport={'width':390,'height':780},has_touch=True)
            pg=await ctx.new_page()
            pg.on('pageerror',lambda e,n=name:errs.append(n+' PAGEERR '+str(e)))
            await pg.add_init_script(throttle)
            if skew:await pg.add_init_script("(function(){var o=Date.now;Date.now=function(){return o()-(%d);};})();"%skew)
            await pg.add_init_script("window.confirm=function(){return true;};")
            await pg.route('**/mqtt.min.js',lambda r:r.fulfill(body=MOCK,content_type='application/javascript'))
            async def brokerPub(src,t,m,retain):
                if retain:
                    if m=='':retained.pop(t,None)
                    else:retained[t]=m
                for q in pages:
                    if q is not pg:
                        try:await q.evaluate("([t,m])=>window.__deliver&&window.__deliver(t,m)",[t,m])
                        except Exception:pass
            async def brokerSub(src,rs):
                for t,m in list(retained.items()):
                    try:await pg.evaluate("([t,m])=>window.__deliver&&window.__deliver(t,m)",[t,m])
                    except Exception:pass
            await pg.expose_binding('__brokerPub',brokerPub);await pg.expose_binding('__brokerSub',brokerSub)
            pages.append(pg);await pg.goto('file://'+p0+hash_,timeout=400000);return pg
        async def login(pg,nm,pw,new,hat,close=True):
            if new:await pg.click('#tNew')
            await pg.fill('#gn','משפחה');await pg.fill('#gp','test-pass-1');await pg.click('#g1');await pg.wait_for_timeout(3200)
            await pg.fill('#nm',nm);await pg.fill('#up',pw)
            await pg.locator('#chHat button').nth(hat).click();await pg.locator('#chCo button').nth(hat%8).click()
            await pg.click('#go');await pg.wait_for_timeout(1200)
            if close:await pg.evaluate("document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'))")
        E=lambda pg,x:pg.evaluate(x)
        closeAll="document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'))"
        A=await mk('A');await login(A,'אמא','pw-a',True,3)
        B=await mk('B');await login(B,'נועה','pw-b',False,5)
        C=await mk('C');await login(C,'דניאל','pw-c',False,2)
        await A.wait_for_timeout(2500)
        idB=await E(B,"__dbg.me().id");idA=await E(A,"__dbg.me().id")
        # ---- שעון מוטה: שחקן שהטלפון שלו מאחר בשעה לא מסיט קבוצות של אחרים
        teamsBefore={i:await E(A,f"__dbg.team('{i}')") for i in [idA,idB]}
        F=await mk('F',skew=3600000);await login(F,'יעל','pw-f',False,1);await A.wait_for_timeout(2500)
        jts=await E(F,"[__dbg.me().jt,Math.max.apply(null,Object.keys(__dbg.roster()).filter(function(i){return i!==__dbg.me().id;}).map(function(i){return __dbg.roster()[i].jt;}))]")
        check('שעון מוטה: זמן ההצטרפות של שחקן חדש אחרי כל הקיימים',jts[0]>jts[1],jts)
        teamsAfter={i:await E(A,f"__dbg.team('{i}')") for i in [idA,idB]}
        check('שעון מוטה: הקבוצות של שחקנים קיימים לא השתנו',teamsBefore==teamsAfter,(teamsBefore,teamsAfter))
        # ---- שחקן שמצטרף באמצע הפינאלה מקבל את החלון
        await E(A,"__dbg.setPhase('donut')");await B.wait_for_timeout(1200)
        D=await mk('D');await login(D,'רון','pw-d',False,4,False);await D.wait_for_timeout(500)
        check('הצטרפות באמצע סופגניות: חלון המשחק נפתח למצטרף',await E(D,"document.getElementById('fgame').classList.contains('open')"))
        await E(A,"__dbg.setPhase('vote')");await D.wait_for_timeout(1500)
        await E(D,closeAll)
        D2=await mk('D2',ctx=D.context);await D2.wait_for_timeout(5000);await D2.wait_for_timeout(2500)
        check('טעינה מחדש בזמן הצבעה: חלון ההצבעה נפתח אוטומטית',await E(D2,"document.getElementById('vote').classList.contains('open')"),await E(D2,"__dbg.me&&__dbg.me().name"))
        # ---- איפוס מלא: הקבוצה נשארת קיימת וכל שלב בפינאלה נפתח שוב אצל המארח
        await E(A,"__dbg.setPhase('reveal')");await A.wait_for_timeout(800)
        await A.evaluate("document.getElementById('hostWipe').click()");await A.wait_for_timeout(1500)
        check('אחרי איפוס מלא שם הקבוצה נשמר בהגדרות',any('s/cfg' in k and '"gname"' in v for k,v in retained.items()),[ (k,v[:80]) for k,v in retained.items() if k.endswith('s/cfg')])
        check('אחרי איפוס המארח נשאר מארח',any('s/cfg' in k and '"admin"' in v for k,v in retained.items()))
        await E(A,"__dbg.setPhase('donut')");await A.wait_for_timeout(800)
        check('אחרי איפוס מלא: שלב הסופגניות נפתח שוב אצל המארח',await E(A,"document.getElementById('fgame').classList.contains('open')"))
        await E(A,closeAll)
        G=await mk('G');await login(G,'שירה','pw-g',False,0)
        check('אחרי איפוס מלא אפשר להצטרף לקבוצה חדשה',await E(G,"__dbg.me().name")=='שירה',await E(G,"__dbg.me().name"))
        # ---- ניתוק רשת: הודעת צ׳אט לא נבלעת בשקט
        await B.evaluate("window.__drop()");await B.wait_for_timeout(300)
        await B.evaluate("document.getElementById('bChat').click()");await B.fill('#chatIn','הודעה בזמן ניתוק')
        await B.evaluate("document.getElementById('chatSend').click()")
        check('בניתוק: טקסט הצ׳אט נשמר בתיבה ולא נבלע',await E(B,"document.getElementById('chatIn').value")=='הודעה בזמן ניתוק',await E(B,"document.getElementById('chatIn').value"))
        await E(B,closeAll)
        await B.evaluate("window.__offline=false");await B.wait_for_timeout(4500)
        # ---- נפילת השרת: הודעות שמורות אבדו, מחזירים אותן מהעותק המקומי
        retained.clear()
        for pg in (A,B,C):
            await pg.evaluate("window.__drop()")
        await A.wait_for_timeout(300)
        for pg in (A,B,C):
            await pg.evaluate("window.__offline=false")
        await A.wait_for_timeout(9000)
        check('אחרי נפילת השרת ההגדרות הוחזרו לשרת',any(k.endswith('s/cfg') for k in retained),list(retained)[:5])
        check('אחרי נפילת השרת רשומות השחקנים הוחזרו',sum(1 for k in retained if '/s/p/' in k)>=3,len(retained))
        # ---- איפוס פינאלה: כל שחקן (גם מי שהיה מנותק) מאבד תוצאות סופגניות והנקודות שלהן
        await E(A,"__dbg.setPhase('idle')");await A.wait_for_timeout(500)
        pts0={}
        for nm,pg in (('B',B),('C',C)):
            pts0[nm]=await E(pg,"__dbg.me().pts");await E(pg,closeAll);await E(pg,"__dbg.donut()")
            await pg.evaluate("document.querySelector('#fgb .go').click()")
            await pg.evaluate("(function(){var d=document.querySelector('#fgb .go');for(var i=0;i<8;i++)d.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,cancelable:true}));})()")
        await B.wait_for_timeout(31500)
        fdB=await E(B,"[__dbg.me().fd,__dbg.me().pts,(__dbg.me().inv||{}).fp]")
        check('סופגניות: התוצאה והנקודות נרשמו',fdB[0]==8 and fdB[1]==pts0['B']+16 and fdB[2]==16,(fdB,pts0))
        await C.evaluate("window.__drop()");await A.wait_for_timeout(300)
        await A.evaluate("document.getElementById('hostReset').click()");await A.wait_for_timeout(1500)
        rB=await E(B,"[__dbg.me().fd,__dbg.me().pts,(__dbg.me().inv||{}).fp]")
        check('איפוס פינאלה: שחקן מחובר מאבד סופגניות ונקודות',rB[0] is None and rB[1]==pts0['B'] and rB[2]==0,(rB,pts0))
        await C.evaluate("window.__offline=false");await A.wait_for_timeout(13000)
        rC=await E(C,"[__dbg.me().fd,__dbg.me().pts,(__dbg.me().inv||{}).fp]")
        check('איפוס פינאלה: שחקן שהיה מנותק באיפוס מתאפס כשחוזר',rC[0] is None and rC[1]==pts0['C'] and rC[2]==0,(rC,pts0))
        await E(A,"__dbg.setPhase('donut')");await A.wait_for_timeout(800)
        await E(B,closeAll);await E(B,"__dbg.donut()")
        check('אחרי איפוס פינאלה אפשר לשחק שוב סופגניות',await E(B,"!!document.querySelector('#fgb .go')"))
        await E(B,closeAll);await E(A,closeAll)
        # ---- פעולות מארח בניתוק: לא הולכות לאיבוד
        await E(A,"__dbg.setPhase('idle')");await A.wait_for_timeout(500)
        await A.evaluate("window.__drop()");await A.wait_for_timeout(300)
        await E(A,"__dbg.setPhase('vote')")
        await A.evaluate("document.getElementById('hostShuffle').click()")
        hm=await E(A,"document.getElementById('hostMsg').textContent")
        check('מארח בניתוק: שינוי הגדרות לא מדווח "נשמר" בטעות',('אין חיבור' in hm),hm)
        await A.evaluate("window.__offline=false");await A.wait_for_timeout(9000)
        check('מארח בניתוק: שינוי שלב נשלח לשרת אחרי החיבור מחדש',any(k.endswith('s/fin') and '"vote"' in v for k,v in retained.items()),[(k,v[:60]) for k,v in retained.items() if k.endswith('s/fin')])
        await E(A,"__dbg.setPhase('idle')");await A.wait_for_timeout(500);await E(A,closeAll)
        # ---- שחזור סשן אחרי טעינה כשהשרת איבד הכול
        retained.clear()
        sid=await E(B,"__dbg.me().id")
        for x in (D,D2,F,G):
            pages.remove(x);await x.close()
        await B.reload(timeout=400000)
        try:await B.wait_for_function("window.__dbg&&__dbg.me().name",timeout=60000)
        except Exception:pass
        await B.wait_for_timeout(1500)
        nm=await E(B,"__dbg.me().name")
        check('טעינה מחדש כשהשרת ריק: נכנסים אוטומטית עם העותק המקומי',nm=='נועה',nm)
        lgn=await E(B,"__dbg.me().lg.length")
        check('היסטוריית כניסות לא נמחקת כשהשרת איבד הכול',lgn>=2,lgn)
        check('וההגדרות חזרו לשרת',any(k.endswith('s/cfg') for k in retained),list(retained)[:3])
        check('אין שגיאות JS',len(errs)==0,errs)
        await b.close()
    os.remove(p0)
    bad=[n for n,o in RES if not o];print(f'\n{len(RES)-len(bad)}/{len(RES)} עברו');sys.exit(1 if bad else 0)
asyncio.run(main())
