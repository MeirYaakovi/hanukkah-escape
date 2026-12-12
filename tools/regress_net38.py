#!/usr/bin/env python3
"""בדיקות רשת, חלק לח (צייד #3, סבב מאה ושלוש): גמר עם 6 מכשירים בשלב הסופגניות. שרת הבית נופל באמצע השלב: תוצאות שנרשמו לפני הנפילה ואחריה מתכנסות בכל המכשירים, ושחקן שמרענן בשרת החלופי לא מאבד ולא מכפיל נקודות.
שימוש: python3 tools/regress_net38.py"""
import os,sys,json,time
REPO=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
_s=open(os.path.join(REPO,'tools','regress_multi.py'),encoding='utf8').read()
_head=_s[:_s.index('        # ---- 1)')]
_head=_head.replace('window.__dbg={','''window.__dbg={save:function(){saveMe();},addFin:function(n){addFinPts(n);},''',1)
_tail=_s[_s.index("        check('אין שגיאות JS'"):]
_body='''
        NM=[('אמא','pw-a'),('נועה','pw-b'),('דניאל','pw-c'),('יעל','pw-d'),('רן','pw-e'),('שירה','pw-f')]
        PG=[]
        for i,(nm,pw) in enumerate(NM):
            pg=await mk('P%d'%i,'#host' if i==0 else '');await login(pg,nm,pw,i==0,i%6);PG.append(pg)
        A=PG[0]
        await A.wait_for_timeout(2500)
        ok=await until(A,"__dbg.th()[0]&&__dbg.th()[1]",60000);check('מתייוונים הוגרלו',ok)
        await A.wait_for_timeout(3000)
        await E(A,"__dbg.setPhase('donut')")
        check('כולם בשלב הסופגניות',all([await until(pg,"__dbg.phase()==='donut'",20000) for pg in PG]))
        base=[await E(pg,"__dbg.me().pts") for pg in PG]
        # שלושה שחקנים מסיימים לפני הנפילה
        for i in (0,1,2):await E(PG[i],"(function(){var m=__dbg.me();m.fd=%d;__dbg.addFin(%d);__dbg.save();})()"%(20+i,40+i))
        await A.wait_for_timeout(3000)
        home=await E(A,"__dbg.home()")
        for pg in PG:await E(pg,"window.__mockDownUrls=[%s];window.__mockDrop()"%json.dumps(URLS[home]))
        ok=all([await until(pg,"__dbg.net()&&__dbg.bi()!==%d"%home,120000) for pg in PG])
        check('כל 6 המכשירים עברו לשרת חלופי',ok,[await E(pg,"[__dbg.net(),__dbg.bi()]") for pg in PG])
        check('כולם באותו שרת חלופי',len(set([await E(pg,"__dbg.bi()") for pg in PG]))==1)
        await A.wait_for_timeout(5000)
        # שלושה אחרים מסיימים בשרת החלופי
        for i in (3,4,5):await E(PG[i],"(function(){var m=__dbg.me();m.fd=%d;__dbg.addFin(%d);__dbg.save();})()"%(20+i,40+i))
        await A.wait_for_timeout(6000)
        # שחקן שסיים לפני הנפילה מרענן בשרת החלופי
        await PG[1].add_init_script("window.__mockDownUrls=[%s];"%json.dumps(URLS[home]))
        await PG[1].reload(wait_until='commit',timeout=120000)
        ok=await until(PG[1],"window.__dbg&&__dbg.started()",120000);check('הרענון חזר למשחק',ok)
        await A.wait_for_timeout(8000)
        fds=[await E(pg,"__dbg.me().fd") for pg in PG]
        check('לשחקן שרענן נשארה תוצאת הסופגניות',fds[1]==21,fds)
        pts=[await E(pg,"__dbg.me().pts") for pg in PG]
        check('הנקודות של כל שחקן נשמרו בלי כפל ובלי אובדן (גם אחרי רענון)',all(pts[i]==base[i]+40+i for i in range(6)),(base,pts))
        sc=[await E(pg,"[__dbg.score('r'),__dbg.score('b')]") for pg in PG]
        check('הניקוד הקבוצתי זהה בכל 6 המכשירים',all(x==sc[0] for x in sc),sc)
        for pg in PG:await E(pg,"window.__mockDownUrls=[]")
        ok=all([await until(pg,"__dbg.net()&&__dbg.bi()===%d"%home,120000) for pg in PG])
        check('כשהבית חוזר כל 6 המכשירים חוזרים אליו',ok,[await E(pg,"[__dbg.net(),__dbg.bi()]") for pg in PG])
        ok=False
        for _ in range(30):
            await A.wait_for_timeout(2000)
            sc2=[await E(pg,"[__dbg.score('r'),__dbg.score('b')]") for pg in PG]
            if all(x==sc[0] for x in sc2):ok=True;break
        check('הניקוד זהה בכל המכשירים גם אחרי חזרת הבית (הרשומות חזרו לשרת הבית)',ok,(sc[0],sc2))
'''
_src=_head+_body+_tail
_g={'__file__':os.path.join(REPO,'tools','regress_net38.py'),'__name__':'__main__'}
exec(compile(_src,'regress_net38_exec','exec'),_g)
