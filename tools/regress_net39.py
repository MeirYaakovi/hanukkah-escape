#!/usr/bin/env python3
"""בדיקות רשת, חלק לט (צייד #3, סבב מאה עשרים ושלוש): גמר עם 8 מכשירים (4 מול 4). מצביע מנותק לגמרי לא יכול להצביע (ולא מזייף קול), אחרי החזרה קולו נספר ותופס את המתייוון בכל המכשירים, ומצביע שסוגר את הדף אחרי שהצביע לא מבטל את הקול שלו.
שימוש: python3 tools/regress_net39.py"""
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
        await A.wait_for_timeout(3000)
        ids=[await E(pg,"__dbg.me().id") for pg in PG]
        cnt=[await E(pg,"[__dbg.members('r').length,__dbg.members('b').length]") for pg in PG]
        check('8 מכשירים: 4 מול 4 בכל המכשירים',all(x==[4,4] for x in cnt),cnt)
        ok=await until(A,"__dbg.th()[0]&&__dbg.th()[1]",60000);check('מתייוונים הוגרלו',ok,await E(A,"__dbg.th()"))
        await A.wait_for_timeout(4000)
        trs=[await E(pg,"[__dbg.traitor('r'),__dbg.traitor('b')]") for pg in PG]
        check('כל המכשירים מסכימים על המתייוונים',all(x==trs[0] for x in trs) and trs[0][0] and trs[0][1],trs)
        tr=trs[0];mr=await E(A,"__dbg.members('r')");mb=await E(A,"__dbg.members('b')")
        byid={ids[i]:PG[i] for i in range(8)}
        await E(A,"__dbg.setPhase('vote')")
        check('כולם בשלב ההצבעה',all([await until(pg,"__dbg.phase()==='vote'",20000) for pg in PG]))
        # קבוצה אדומה: T מתייוון; v1,v2,v3 שאר החברים
        T=tr[0];oth=[x for x in mr if x!=T];v1,v2,v3=oth
        if v1==ids[0]:v1,v3=v3,v1
        if v2==ids[0]:v2,v3=v3,v2
        if T==ids[0]:pass
        # v2 מנותק לגמרי
        for u in URLS:pass
        await E(byid[v2],"window.__mockDownUrls=%s;window.__mockDrop()"%json.dumps(URLS))
        ok=await until(byid[v2],"!__dbg.net()",30000);check('v2 מנותק',ok)
        await E(byid[v2],"__dbg.vote('%s')"%T)
        await A.wait_for_timeout(1500)
        check('מצביע מנותק לא רשם קול (אין קול מזויף)',await E(byid[v2],"JSON.stringify(__dbg.caught('r'))")=='false')
        # v1 -> T ; T -> v1 : תיקו
        await E(byid[v1],"__dbg.vote('%s')"%T);await E(byid[T],"__dbg.vote('%s')"%v1);await E(byid[v3],"__dbg.vote('%s')"%v2)
        await A.wait_for_timeout(3500)
        live=[byid[x] for x in ids if x!=v2]
        c=[await E(pg,"__dbg.caught('r')") for pg in live]
        check('בלי הקול של המנותק: ההצבעה (תיקו שלישי) לא תופסת',all(x==False for x in c),c)
        # קבוצה כחולה מצביעה כולה על המתייוון
        Tb=tr[1]
        for v in mb:
            tgt=Tb if v!=Tb else [x for x in mb if x!=v][0]
            await E(byid[v],"__dbg.vote('%s')"%tgt)
        await A.wait_for_timeout(2500)
        # v1 סוגר את הדף אחרי שהצביע (קולו נשמר בשרת)
        await PG[ids.index(v1)].close()
        await A.wait_for_timeout(3000)
        live=[byid[x] for x in ids if x not in (v2,v1)]
        cb=[await E(pg,"__dbg.caught('b')") for pg in live]
        check('קול של מצביע שסגר את הדף לא נעלם (כחולים עדיין תפסו)',all(x==True for x in cb),cb)
        # v2 חוזר לרשת ומצביע
        await E(byid[v2],"window.__mockDownUrls=[]")
        ok=await until(byid[v2],"__dbg.net()",90000);check('v2 חזר לרשת',ok)
        await A.wait_for_timeout(4000)
        await E(byid[v2],"__dbg.vote('%s')"%T)
        await A.wait_for_timeout(4000)
        live=[byid[x] for x in ids if x!=v1]
        c2=[await E(pg,"[__dbg.caught('r'),__dbg.caught('b')]") for pg in live]
        check('אחרי החזרה קולו של v2 נספר: שתי הקבוצות תפסו בכל המכשירים',all(x==[True,True] for x in c2),c2)
        await E(A,"__dbg.setPhase('reveal')")
        check('חשיפה בכל המכשירים',all([await until(pg,"__dbg.phase()==='reveal'",30000) for pg in live]))
        await A.wait_for_timeout(3000)
        sc=[await E(pg,"[__dbg.score('r'),__dbg.score('b'),__dbg.caught('r'),__dbg.caught('b')]") for pg in live]
        check('ניקוד וחשיפה זהים בכל 7 המכשירים החיים',all(x==sc[0] for x in sc),sc)
'''
_src=_head+_body+_tail
_g={'__file__':os.path.join(REPO,'tools','regress_net39.py'),'__name__':'__main__'}
exec(compile(_src,'regress_net39_exec','exec'),_g)
