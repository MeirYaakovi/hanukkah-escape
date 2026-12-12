#!/usr/bin/env python3
"""בדיקות רשת, חלק לג (צייד #3, סבב תשעים וארבע): גמר עם 6 מכשירים אמיתיים (3 מול 3). שרת הבית נופל באמצע ההצבעה: כולם עוברים לשרת החלופי, השלב, המתייוונים והקולות נשמרים, וכשהבית חוזר כולם חוזרים אליו והניקוד זהה בכל המכשירים.
שימוש: python3 tools/regress_net33.py"""
import os,sys,json,time
REPO=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
_s=open(os.path.join(REPO,'tools','regress_multi.py'),encoding='utf8').read()
_head=_s[:_s.index('        # ---- 1)')]
_tail=_s[_s.index("        check('אין שגיאות JS'"):]
_body='''
        NM=[('אמא','pw-a'),('נועה','pw-b'),('דניאל','pw-c'),('יעל','pw-d'),('רן','pw-e'),('שירה','pw-f')]
        PG=[]
        for i,(nm,pw) in enumerate(NM):
            pg=await mk('P%d'%i,'#host' if i==0 else '');await login(pg,nm,pw,i==0,i%6);PG.append(pg)
        A=PG[0]
        S=await mk('S','#stage');await S.fill('#gn','משפחה');await S.fill('#gp','test-pass-1');await S.click('#g1')
        await S.wait_for_function("document.getElementById('intro').style.display==='none'",timeout=90000)
        await A.wait_for_timeout(2500)
        ids=[await E(pg,"__dbg.me().id") for pg in PG]
        check('6 מכשירים: 3 מול 3 בכל המכשירים',all([await E(pg,"[__dbg.members('r').length,__dbg.members('b').length]")==[3,3] for pg in PG]),[await E(pg,"[__dbg.members('r').length,__dbg.members('b').length]") for pg in PG])
        ok=await until(A,"__dbg.th()[0]&&__dbg.th()[1]",60000);check('מתייוונים הוגרלו',ok,await E(A,"__dbg.th()"))
        await A.wait_for_timeout(4000)
        trs=[await E(pg,"[__dbg.traitor('r'),__dbg.traitor('b')]") for pg in PG]
        check('כל המכשירים מסכימים על המתייוונים',all(x==trs[0] for x in trs) and trs[0][0] and trs[0][1],trs)
        tr=trs[0];mr=await E(A,"__dbg.members('r')");mb=await E(A,"__dbg.members('b')")
        await E(A,"__dbg.setPhase('vote')")
        check('כולם בשלב ההצבעה',all([await until(pg,"__dbg.phase()==='vote'",20000) for pg in PG]))
        check('הטלוויזיה בשלב ההצבעה',await until(S,"__dbg.phase()==='vote'",20000),await E(S,'__dbg.phase()'))
        byid={ids[i]:PG[i] for i in range(6)}
        # כל חבר מצביע על המתייוון של קבוצתו (המתייוון על חבר אחר)
        for t,mem in (('r',mr),('b',mb)):
            for v in mem:
                tgt=tr[0 if t=='r' else 1]
                if v==tgt:tgt=[x for x in mem if x!=v][0]
                await E(byid[v],"__dbg.vote('%s')"%tgt)
        await A.wait_for_timeout(3000)
        c0=[await E(pg,"[__dbg.caught('r'),__dbg.caught('b')]") for pg in PG]
        check('לפני הנפילה: שתי הקבוצות תפסו מתייוון בכל המכשירים',all(x==[True,True] for x in c0),c0)
        # ---- הבית נופל לצמיתות באמצע ההצבעה
        home=await E(A,"__dbg.home()")
        for pg in PG+[S]:await E(pg,"window.__mockDownUrls=[%s];window.__mockDrop()"%json.dumps(URLS[home]))
        ok=all([await until(pg,"__dbg.net()&&__dbg.bi()!==%d"%home,120000) for pg in PG])
        check('כל 6 המכשירים עברו לשרת חלופי',ok,[await E(pg,"[__dbg.net(),__dbg.bi()]") for pg in PG])
        bis=[await E(pg,"__dbg.bi()") for pg in PG]
        check('כולם באותו שרת חלופי (בלי פיצול)',len(set(bis))==1,bis)
        await A.wait_for_timeout(8000)
        ph=[await E(pg,"__dbg.phase()") for pg in PG]
        check('שלב ההצבעה שוחזר בשרת החלופי בכל המכשירים',all(x=='vote' for x in ph),ph)
        trs2=[await E(pg,"[__dbg.traitor('r'),__dbg.traitor('b')]") for pg in PG]
        check('המתייוונים נשמרו אחרי המעבר',all(x==tr for x in trs2),(tr,trs2))
        n2=[await E(pg,"[__dbg.members('r').length,__dbg.members('b').length]") for pg in PG]
        check('הקבוצות נשארו 3 מול 3 אחרי המעבר',all(x==[3,3] for x in n2),n2)
        c1=[await E(pg,"[__dbg.caught('r'),__dbg.caught('b')]") for pg in PG]
        check('הקולות שוחזרו: שתי הקבוצות עדיין תפסו מתייוון בכל המכשירים',all(x==[True,True] for x in c1),c1)
        await S.wait_for_timeout(2000)
        check('הטלוויזיה אחרי המעבר: שלב הצבעה, 6 שחקנים בלי רפאים',await E(S,"__dbg.phase()")=='vote' and await E(S,"__dbg.members('r').length+__dbg.members('b').length")==6,[await E(S,'__dbg.phase()'),await E(S,"__dbg.members('r').length+__dbg.members('b').length")])
        # ---- הבית חוזר
        for pg in PG+[S]:await E(pg,"window.__mockDownUrls=[]")
        ok=all([await until(pg,"__dbg.net()&&__dbg.bi()===%d"%home,120000) for pg in PG])
        check('כשהבית חוזר כולם חוזרים אליו',ok,[await E(pg,"[__dbg.net(),__dbg.bi()]") for pg in PG])
        await A.wait_for_timeout(6000)
        await E(A,"__dbg.setPhase('reveal')")
        check('חשיפה אחרי החזרה',all([await until(pg,"__dbg.phase()==='reveal'",30000) for pg in PG]),[await E(pg,"__dbg.phase()") for pg in PG])
        await A.wait_for_timeout(3000)
        check('הטלוויזיה בחשיפה אחרי חזרת הבית',await until(S,"__dbg.phase()==='reveal'",30000),await E(S,'__dbg.phase()'))
        check('הטלוויזיה: 6 שחקנים בדיוק',await E(S,"__dbg.members('r').length+__dbg.members('b').length")==6,await E(S,"__dbg.members('r').length+__dbg.members('b').length"))
        sc=[await E(pg,"[__dbg.score('r'),__dbg.score('b'),__dbg.caught('r'),__dbg.caught('b')]") for pg in PG]
        check('ניקוד וחשיפה זהים ב-6 המכשירים אחרי נפילה וחזרה של השרת',all(x==sc[0] for x in sc) and sc[0][2] and sc[0][3],sc)
'''
_src=_head+_body+_tail
_g={'__file__':os.path.join(REPO,'tools','regress_net33.py'),'__name__':'__main__'}
exec(compile(_src,'regress_net33_exec','exec'),_g)
