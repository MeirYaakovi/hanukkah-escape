#!/usr/bin/env python3
"""בדיקות רשת, חלק מא (צייד #3, סבב מאה עשרים ושמונה): שלב הריצה עם 8 מכשירים (4 מול 4) וטלוויזיה. שרת הבית נופל כשחצי מהשחקנים באמצע הריצה, ושני מכשירים מתרעננים בזמן הנפילה;
כולם מסיימים בשרת החלופי. כל תוצאה נרשמת פעם אחת בלבד, והניקוד זהה בכל המכשירים ובטלוויזיה, גם אחרי שהבית חוזר.
שימוש: python3 tools/regress_net41.py"""
import os,sys,json,time
REPO=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
_s=open(os.path.join(REPO,'tools','regress_multi.py'),encoding='utf8').read()
_head=_s[:_s.index('        # ---- 1)')]
_tail=_s[_s.index("        check('אין שגיאות JS'"):]
_body='''
        NM=[('אמא','pw-a'),('נועה','pw-b'),('דניאל','pw-c'),('יעל','pw-d'),('רן','pw-e'),('שירה','pw-f'),('גיל','pw-g'),('מור','pw-h')]
        PG=[]
        for i,(nm,pw) in enumerate(NM):
            pg=await mk('P%d'%i,'#host' if i==0 else '');await login(pg,nm,pw,i==0,i%6);PG.append(pg)
        A=PG[0]
        S=await mk('S','#stage');await S.fill('#gn','משפחה');await S.fill('#gp','test-pass-1');await S.click('#g1')
        await S.wait_for_function("document.getElementById('intro').style.display==='none'",timeout=90000)
        await A.wait_for_timeout(2500)
        ids=[await E(pg,"__dbg.me().id") for pg in PG]
        await E(A,"__dbg.setPhase('run')")
        check('כולם בשלב הריצה והחלון נפתח',all([await until(pg,"__dbg.phase()==='run'&&document.getElementById('fgame').classList.contains('open')",30000) for pg in PG]))
        check('הטלוויזיה בשלב הריצה',await until(S,"__dbg.phase()==='run'",20000))
        for pg in PG:await E(pg,"document.getElementById('howto').classList.remove('open')")
        async def start(pg):
            await pg.click('#fgb button.go')
            await pg.wait_for_function("document.querySelectorAll('#fgb button.go').length===2",timeout=15000)
        async def run(pg):
            for k in range(80):
                await pg.keyboard.press('ArrowLeft');await pg.keyboard.press('ArrowRight')
        for i in range(8):await start(PG[i])
        # 3 הראשונים מסיימים לפני הנפילה
        for i in range(4):await run(PG[i])
        await A.wait_for_timeout(2500)
        fr0=[await E(pg,"__dbg.me().fr") for pg in PG]
        check('ארבעה סיימו, ארבעה באמצע הריצה',all(x is not None for x in fr0[:4]) and all(x is None for x in fr0[4:]),fr0)
        # הבית נופל
        home=await E(A,"__dbg.home()")
        for pg in PG+[S]:await E(pg,"window.__mockDownUrls=[%s];window.__mockDrop()"%json.dumps(URLS[home]))
        ok=all([await until(pg,"__dbg.net()&&__dbg.bi()!==%d"%home,120000) for pg in PG])
        check('כל 8 המכשירים בשרת חלופי',ok,[await E(pg,"[__dbg.net(),__dbg.bi()]") for pg in PG])
        for i in (5,6):
            await PG[i].add_init_script('window.__mockDownUrls=[%s];'%json.dumps(URLS[home]))
            await PG[i].reload(wait_until='commit',timeout=120000)
            ok=await until(PG[i],"window.__dbg&&__dbg.started()&&document.getElementById('fgame').classList.contains('open')",120000);check('רענון בזמן הנפילה: חלון הריצה נפתח שוב (%d)'%i,ok)
            await E(PG[i],"document.getElementById('howto').classList.remove('open')")
            await start(PG[i])
        ok=all([await until(PG[i],"__dbg.net()&&__dbg.bi()!==%d"%home,150000) for i in (5,6)]);check('המכשירים שרועננו בנפילה עברו לשרת החלופי (אחרי כמה ניסיונות לבית)',ok,[await E(PG[i],"[__dbg.net(),__dbg.bi()]") for i in (5,6)])
        # השלושה האחרים מסיימים בשרת החלופי (המשחק נשאר פתוח)
        for i in range(4,8):await run(PG[i])
        await A.wait_for_timeout(5000)
        fr1=[await E(pg,"__dbg.me().fr") for pg in PG]
        check('כל 8 סיימו, התוצאות הראשונות לא השתנו',all(x is not None for x in fr1) and fr1[:4]==fr0[:4],fr1)
        pts=[await E(pg,"__dbg.me().pts") for pg in PG]
        fps=[await E(pg,"(__dbg.me().inv||{}).fp") for pg in PG]
        check('כל שחקן קיבל נקודות ריצה פעם אחת (inv.fp בין 30 ל-240)',all(30<=x<=240 for x in fps),fps)
        sc=[await E(pg,"[__dbg.score('r'),__dbg.score('b')]") for pg in PG+[S]]
        check('ניקוד זהה בכל המכשירים ובטלוויזיה (בשרת חלופי)',all(x==sc[0] for x in sc),sc)
        for pg in PG+[S]:await E(pg,"window.__mockDownUrls=[]")
        ok=all([await until(pg,"__dbg.net()&&__dbg.bi()===%d"%home,120000) for pg in PG])
        check('הבית חזר וכולם בו',ok)
        await A.wait_for_timeout(8000)
        async def same():
            return all(x==sc[0] for x in [await E(pg,"[__dbg.score('r'),__dbg.score('b')]") for pg in PG+[S]])
        for _ in range(20):
            if await same():break
            await A.wait_for_timeout(3000)
        sc2=[await E(pg,"[__dbg.score('r'),__dbg.score('b')]") for pg in PG+[S]]
        check('ניקוד זהה ושלם אחרי חזרת הבית',all(x==sc2[0] for x in sc2) and sc2[0]==sc[0],(sc,sc2))
        pts2=[await E(pg,"__dbg.me().pts") for pg in PG]
        check('הנקודות האישיות לא הוכפלו אחרי חזרה',pts2==pts,(pts,pts2))
        check('בטלוויזיה אין רפאים',await E(S,"__dbg.members('r').length+__dbg.members('b').length")==8)
'''
_src=_head+_body+_tail
_g={'__file__':os.path.join(REPO,'tools','regress_net41.py'),'__name__':'__main__'}
exec(compile(_src,'regress_net41_exec','exec'),_g)
