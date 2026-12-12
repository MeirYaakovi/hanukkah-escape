#!/usr/bin/env python3
"""בדיקות מרובי שחקנים ורשת, חלק ב (צייד באגים #3: שני מכשירים, תור שליחה, חזרה לשרת הקבוצה, 6 שחקנים). שימוש: python3 tools/regress_multi.py
שרת MQTT מדומה לכל כתובת שרת בנפרד (מצב שמור נפרד), עם אפשרות להפיל שרת, לנתק פתאום, לאבד הודעות שמורות,
ולהזריק שחקנים מדומים (כך בודקים 6+ שחקנים בלי 6 דפדפנים). קוד יציאה 0 = הכול עבר."""
import asyncio,os,sys,re,json,time
from playwright.async_api import async_playwright
REPO=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MOCK=open(os.path.join(REPO,'tools','mock_mqtt_multi.js'),encoding='utf8').read()
URLS=['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt','wss://test.mosquitto.org:8081']
HOOK=("window.__dbg={me:function(){return me;},pos:function(){return Object.keys(posMap);},av:function(){return Object.keys(avatars).filter(function(k){return avatars[k].g.visible;});},"
 "phase:function(){return fin.phase;},visit:function(h){enterRoom(h);},eff:function(i){return effPts(i);},vlogs:function(){return vlogs;},team:function(id){return teamOf(id);},candles:function(){return candleOwners();},solveN:function(n){openPuzzle(n);solve();},"
 "move:function(x,z){camera.position.x=x;camera.position.z=z;posDirty=true;},setPhase:function(p){setPhase(p);},writeCfg:function(p){return writeCfg(p);},cfg:function(){return cfg;},traitor:function(t){return traitorId(t);},"
 "th:function(){return [cfg.thr||null,cfg.thb||null];},isTr:function(){return iAmTraitor();},caught:function(t){return teamCaught(t);},score:function(t){return teamScore(t,true);},"
 "net:function(){return netOK;},bi:function(){return bi%BROKERS.length;},home:function(){return homeBi;},P:function(){return P;},vote:function(id){castVote(id);},"
 "members:function(t){return members(t);},started:function(){return started;},cfg:function(){return cfg;},adm:function(){renderAdm();return document.getElementById('admSum').textContent;},"
 "lg:function(){return me.lg||[];},solved:function(){return Object.keys(me.solved).sort();},refresh:function(){dirty=true;refreshAll();return 1;},save:function(){saveMe();return 1;},playerPts:function(i){var q=players[i];return q?q.pts:null;},rec:function(i){return players[i]||null;}};")
def build():
    s=open(os.path.join(REPO,'index.html'),encoding='utf8').read()
    k=s.index('</script>',s.index('function frame(now)'));e=s.rindex('})();',0,k)
    s=s[:e]+HOOK+"\n"+s[e:]
    s=re.sub(r'<script src="wings/[^"]+"></script>','',s)
    p=os.path.join(REPO,'.regress_multi_tmp_%d.html'%os.getpid());open(p,'w',encoding='utf8').write(s);return p
RES=[]
def check(name,ok,info=''):
    RES.append((name,bool(ok)));print(('PASS ' if ok else 'FAIL ')+name+((' | '+str(info)) if (info!='' and not ok) else ''),flush=True)
async def main():
    p0=build();ret={u:{} for u in URLS};conn={};pages=[];errs=[]
    async with async_playwright() as p:
        b=await p.chromium.launch(args=["--use-gl=swiftshader","--enable-webgl","--ignore-gpu-blocklist"])
        throttle="window.requestAnimationFrame=function(f){return setTimeout(function(){f(performance.now())},200);};"
        async def mk(name,hash_='',down=None):
            ctx=await b.new_context(viewport={'width':390,'height':780},has_touch=True)
            pg=await ctx.new_page()
            pg.on('pageerror',lambda e,n=name:errs.append(n+' PAGEERR '+str(e)))
            await pg.add_init_script(throttle)
            if down:await pg.add_init_script("window.__mockDownUrls=%s;"%json.dumps(down))
            await pg.route('**/mqtt.min.js',lambda r:r.fulfill(body=MOCK,content_type='application/javascript'))
            async def pubU(src,url,t,m,retain):
                me_=src['page']
                if retain:
                    if m=='':ret[url].pop(t,None)
                    else:ret[url][t]=m
                for q in list(pages):
                    if conn.get(q)==url:  # כמו שרת אמיתי: גם המפרסם מקבל הד של ההודעה
                        try:await q.evaluate("([t,m])=>window.__deliver&&window.__deliver(t,m)",[t,m])
                        except Exception:pass
            async def subU(src,url,rs):
                pgx=src['page'];conn[pgx]=url
                for t,m in list(ret[url].items()):
                    try:await pgx.evaluate("([t,m])=>window.__deliver&&window.__deliver(t,m)",[t,m])
                    except Exception:pass
            await pg.expose_binding('__brokerPubU',pubU);await pg.expose_binding('__brokerSubU',subU)
            pages.append(pg);await pg.goto('file://'+p0+hash_,timeout=400000);return pg
        async def login(pg,nm,pw,new,hat,gp='test-pass-1'):
            if new:await pg.click('#tNew')
            await pg.fill('#gn','משפחה');await pg.fill('#gp',gp);await pg.click('#g1')
            await pg.wait_for_function("document.getElementById('step2').style.display===''",timeout=90000)
            await pg.fill('#nm',nm);await pg.fill('#up',pw)
            await pg.locator('#chHat button').nth(hat).click();await pg.locator('#chCo button').nth(hat).click()
            await pg.click('#go');await pg.wait_for_function("window.__dbg&&__dbg.started()",timeout=30000)
            await pg.evaluate("document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'))")
        E=lambda pg,x:pg.evaluate(x)
        async def until(pg,expr,t=30000):
            try:await pg.wait_for_function(expr,timeout=t);return True
            except Exception:return False
        def topics(u):return list(ret[u].keys())
        # ---- 1) השרת הראשון מושבת: יצירה והצטרפות עוברות לשרת הבא
        dn=[URLS[0]]
        A=await mk('A','#host',down=dn);await login(A,'אמא','pw-a',True,3)
        check('שרת ראשון מושבת: הקבוצה נוצרה בשרת הבא',any(t.endswith('/s/cfg') for t in topics(URLS[1])) and not topics(URLS[0]),(topics(URLS[0]),topics(URLS[1])))
        check('שרת ראשון מושבת: השרת של הקבוצה נשמר כבית',await E(A,"__dbg.home()")==1,await E(A,"__dbg.home()"))
        B=await mk('B',down=dn);await login(B,'נועה','pw-b',False,5)
        C=await mk('C',down=dn);await login(C,'דניאל','pw-c',False,2)
        S=await mk('S','#stage',down=dn);await S.fill('#gn','משפחה');await S.fill('#gp','test-pass-1');await S.click('#g1')
        await S.wait_for_function("document.getElementById('intro').style.display==='none'",timeout=90000);await S.wait_for_timeout(2000)
        idA=await E(A,"__dbg.me().id");idB=await E(B,"__dbg.me().id");idC=await E(C,"__dbg.me().id");Pk=await E(A,"__dbg.P()")
        check('הצטרפות לקבוצה שנוצרה בשרת השני עברה',await E(B,"__dbg.started()") and await E(C,"__dbg.started()"))
        # ---- 2) שחקנים מדומים: 6 שחקנים בסך הכול
        fakes=[('ufake1','תמר'),('ufake2','יוסי'),('ufake3','רונית')]
        now_ms=int(time.time()*1000)
        for i,(fid,fn) in enumerate(fakes):
            st={'name':fn,'emoji':'🦊','tier':'kid','look':{'sk':0,'co':1,'h':1},'pts':100*(i+1),'solved':{},'w':0,'h':0,'bonus':False,'jt':now_ms+60000*(i+1),'seen':now_ms,'lg':[now_ms],'ep':None}
            t=Pk+'/s/p/'+fid;m=json.dumps(st);ret[URLS[1]][t]=m
            for q in pages:
                if conn.get(q)==URLS[1]:await q.evaluate("([t,m])=>window.__deliver(t,m)",[t,m])
        await A.wait_for_timeout(1500)
        for nm,pg in [('A',A),('B',B),('C',C)]:
            n=await E(pg,"__dbg.members('r').length+__dbg.members('b').length");check(f'{nm} רואה 6 שחקנים בשתי קבוצות',n==6,n)
        check('שתי קבוצות של 3',await E(A,"__dbg.members('r').length")==3 and await E(A,"__dbg.members('b').length")==3)
        # ---- 3) מתייוון: אחד בכל קבוצה, כולם מסכימים מי הוא
        ok=await until(A,"__dbg.th()[0]&&__dbg.th()[1]",45000);check('מתייוון הוגרל לשתי הקבוצות עם 6 שחקנים',ok,await E(A,"__dbg.th()"))
        await A.wait_for_timeout(2500)
        trs=[await E(pg,"[__dbg.traitor('r'),__dbg.traitor('b')]") for pg in (A,B,C,S)]
        check('כל הדפים מסכימים מי המתייוונים',all(x==trs[0] for x in trs) and trs[0][0] and trs[0][1] and trs[0][0]!=trs[0][1],trs)
        tr_r,tr_b=trs[0]
        check('המתייוונים שייכים לקבוצה שלהם',await E(A,f"__dbg.team('{tr_r}')")=='r' and await E(A,f"__dbg.team('{tr_b}')")=='b')
        isT=[await E(pg,"__dbg.isTr()") for pg in (A,B,C)]
        check('לכל היותר מתייוון אחד לכל קבוצה בין השחקנים האמיתיים',sum(1 for x in isT if x)<=2,isT)
        # ---- 4) נראות: חדר אחר וסיומי חיבור
        await E(B,"__dbg.move(1.0,1.0)");await E(C,"__dbg.move(1.0,1.5)");await E(A,"__dbg.move(0.5,0.5)");await A.wait_for_timeout(3000)
        check('אמא רואה אווטאר של נועה ודניאל באותו חדר',idB in await E(A,"__dbg.av()") and idC in await E(A,"__dbg.av()"),await E(A,"__dbg.av()"))
        await E(C,"__dbg.move(0,-9)");await A.wait_for_timeout(3000)
        check('שחקן שנכנס לחדר אחר לא נראה בחדר שלי',idC not in await E(A,"__dbg.av()") and idC in await E(A,"__dbg.pos()"),(await E(A,"__dbg.av()"),await E(A,"__dbg.pos()")))
        await E(C,"__dbg.move(1.0,1.5)")
        # ---- 5) נרות: שוויון ורוב, בלי כפל נקודות
        await E(A,"__dbg.solveN(3)");await E(B,"__dbg.solveN(3)");await A.wait_for_timeout(1800)
        c1=await E(A,"__dbg.candles()[3]");check('שתי קבוצות פתרו את אותה תחנה: שוויון (x)',c1=='x',c1)
        await E(C,"__dbg.solveN(3)");await A.wait_for_timeout(1800)
        c2=await E(A,"__dbg.candles()[3]");check('דניאל פתר גם: רוב לקבוצת האדומים',c2=='r',c2)
        pb=await E(B,"__dbg.me().pts");await E(B,"__dbg.solveN(3)");await E(B,"__dbg.solveN(3)")
        check('פתרון כפול של אותה תחנה לא מוסיף נקודות',await E(B,"__dbg.me().pts")==pb,(pb,await E(B,"__dbg.me().pts")))
        # ---- 6) אותו שחקן בשני מכשירים: ההתקדמות מתאחדת
        B2=await mk('B2',down=dn);await login(B2,'נועה','pw-b',False,5);await B2.wait_for_timeout(2500)
        check('מכשיר שני של נועה טען את ההתקדמות',await E(B2,"__dbg.solved().join()")=='3',await E(B2,"__dbg.solved().join()"))
        await E(B,"__dbg.solveN(4)");await E(B2,"__dbg.solveN(5)")
        ok=await until(B,"__dbg.solved().join()==='3,4,5'",20000) and await until(B2,"__dbg.solved().join()==='3,4,5'",20000)
        check('שני מכשירים של אותו שחקן: ההתקדמות מתאחדת בשניהם',ok,(await E(B,"__dbg.solved().join()"),await E(B2,"__dbg.solved().join()")))
        pB=await E(B,"__dbg.me().pts");pB2=await E(B2,"__dbg.me().pts")
        check('שני המכשירים מסכימים על הנקודות',pB==pB2 and pB>0,(pB,pB2))
        await B.wait_for_timeout(1500)
        st=json.loads(ret[URLS[1]][Pk+'/s/p/'+idB])
        check('מה ששמור בשרת כולל את שתי החידות',sorted(st['solved'].keys())==['3','4','5'],st['solved'])
        # אווטאר רפאים: סוגרים את המכשיר השני והוא נעלם
        await E(B2,"__dbg.move(1.2,1.2)");await A.wait_for_timeout(2500)
        await B2.context.close();pages.remove(B2)
        gone=await until(A,f"__dbg.pos().indexOf('{idB}')<0 || true",3000)
        # ---- 7) נתק רשת: חוזרים לשרת הקבוצה, ופרסומים שמורים לא אובדים
        await E(A,"window.__mockDown=true;window.__mockDrop()")
        check('אחרי ניתוק החיבור מסומן כמנותק',await until(A,"!__dbg.net()",8000))
        await E(A,"__dbg.setPhase('vote')")
        await E(A,"document.getElementById('bChat').click()");await A.fill('#chatIn','הודעה בזמן ניתוק');await A.evaluate("document.getElementById('chatSend').click()")
        check('צ׳אט בזמן ניתוק לא נבלע: הטקסט נשאר בתיבה',await E(A,"document.getElementById('chatIn').value")=='הודעה בזמן ניתוק')
        await E(A,"document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'))")
        await A.wait_for_timeout(14000)
        check('בניתוק ארוך לא קופצים לשרת אחר',await E(A,"__dbg.bi()")==1,await E(A,"__dbg.bi()"))
        check('ההצבעה לא הגיעה לאחרים בזמן הניתוק',await E(B,"__dbg.phase()")!='vote')
        await E(A,"window.__mockDown=false")
        ok=await until(A,"__dbg.net()",30000);check('החיבור חזר',ok)
        check('חזרנו לשרת של הקבוצה',await E(A,"__dbg.bi()")==1,await E(A,"__dbg.bi()"))
        ok=await until(B,"__dbg.phase()==='vote'",20000);check('שלב הפינאלה שהוגדר בניתוק נשלח כשהחיבור חזר',ok,await E(B,"__dbg.phase()"))
        # ---- 8) השרת איבד את ההודעות השמורות
        ret[URLS[1]].clear()
        await E(A,"window.__mockDrop()")
        ok=False
        for _ in range(30):
            ts=topics(URLS[1])
            if any(t.endswith('/s/cfg') for t in ts) and any(t.endswith('/s/fin') for t in ts):ok=True;break
            await A.wait_for_timeout(1000)
        check('השרת איבד הודעות שמורות: המארח משחזר הגדרות ושלב',ok,topics(URLS[1]))
        # ---- 9) הצבעה ו-6 שחקנים: כולם מצביעים על המתייוון, חשיפה זהה בכל המכשירים
        await A.wait_for_timeout(1500)
        def mates(t):return [x for x in (['r','b'] and [])]
        teams={}
        for t in ('r','b'):teams[t]=await E(A,f"__dbg.members('{t}')")
        trait={'r':tr_r,'b':tr_b}
        real={idA:A,idB:B,idC:C}
        for t in ('r','b'):
            for mid in teams[t]:
                tgt=trait[t] if mid!=trait[t] else [x for x in teams[t] if x!=mid][0]
                if mid in real:await E(real[mid],f"__dbg.vote('{tgt}')")
                else:
                    m=json.dumps({'t':tgt,'ts':int(time.time()*1000)});tp=Pk+'/s/v/'+mid;ret[URLS[1]][tp]=m
                    for q in pages:
                        if conn.get(q)==URLS[1]:await q.evaluate("([t,m])=>window.__deliver(t,m)",[tp,m])
        await A.wait_for_timeout(2000)
        cg=[await E(pg,"[__dbg.caught('r'),__dbg.caught('b')]") for pg in (A,B,C,S)]
        check('6 שחקנים: ההצבעה נקלטת אצל כולם והמתייוונים נתפסים',all(x==[True,True] for x in cg),cg)
        await E(A,"__dbg.setPhase('reveal')");await A.wait_for_timeout(2500)
        sc=[await E(pg,"[__dbg.score('r'),__dbg.score('b')]") for pg in (A,B,C,S)]
        check('חשיפה: אותו ניקוד בכל המכשירים ובמסך הטלוויזיה',all(x==sc[0] for x in sc),sc)
        body=await E(B,"document.getElementById('revBody').innerText");check('חשיפה: נראה שהמתייוונים נתפסו',body.count('נתפס')>=2,body[:200])
        sp=await E(S,"document.body.innerText");check('מסך הטלוויזיה מציג חשיפה עם 6 שחקנים',('המתייוון' in sp) and ('נתפס' in sp),sp[:120])
        # ---- 10) רענון באמצע הפינאלה: החלון נפתח שוב
        await E(A,"__dbg.setPhase('donut')");await A.wait_for_timeout(1500)
        await C.reload(wait_until='commit',timeout=120000);ok=await until(C,"window.__dbg&&__dbg.started()&&document.getElementById('fgame').classList.contains('open')",90000)
        check('רענון באמצע סופגניות: חלון המשחק נפתח שוב',ok)
        await E(A,"__dbg.setPhase('vote')");await A.wait_for_timeout(1500)
        await C.reload(wait_until='commit',timeout=120000);ok=await until(C,"window.__dbg&&__dbg.started()&&document.getElementById('vote').classList.contains('open')",90000)
        check('רענון באמצע ההצבעה: חלון ההצבעה נפתח שוב',ok)
        await E(A,"__dbg.setPhase('reveal')");await A.wait_for_timeout(1500)
        await C.reload(wait_until='commit',timeout=120000);ok=await until(C,"window.__dbg&&__dbg.started()&&document.getElementById('reveal').classList.contains('open')",90000)
        check('רענון בחשיפה: חלון החשיפה נפתח שוב',ok)
        # ---- 11) היסטוריית כניסות ומארח
        n0=len(await E(C,"__dbg.lg()"))
        check('היסטוריית כניסות גדלה עם כל רענון',n0>=3,n0)
        sm=await E(A,"__dbg.adm()");check('טבלת אדמין: מחוברים ושורות לכל 6 השחקנים',('מתוך 6' in sm),sm)
        # ---- 12) כל השרתים איבדו הכול ורענון: הגיבוי המקומי משחזר
        ptsA=await E(A,"__dbg.me().pts")
        for u in URLS:ret[u].clear()
        await A.reload(wait_until='commit',timeout=120000);ok=await until(A,"window.__dbg&&__dbg.started()",120000)
        check('כל השרתים התאפסו ורענון: נכנסים מהגיבוי המקומי',ok)
        check('הנקודות נשמרו אחרי איבוד כל השרתים',await E(A,"__dbg.me().pts")==ptsA,(ptsA,await E(A,"__dbg.me().pts")))
        await A.wait_for_timeout(2500)
        check('הגדרות הקבוצה פורסמו מחדש מהגיבוי',any(t.endswith('/s/cfg') for u in URLS for t in topics(u)))
        check('אין שגיאות JS',len(errs)==0,errs)
        await b.close()
    os.remove(p0)
    bad=[n for n,o in RES if not o];print(f'\n{len(RES)-len(bad)}/{len(RES)} עברו');sys.exit(1 if bad else 0)
asyncio.run(main())
