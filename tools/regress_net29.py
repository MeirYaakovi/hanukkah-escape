#!/usr/bin/env python3
"""בדיקות רשת, חלק כט (צייד #3, סבב שמונים וארבע): יציבות קבוצות ומתייוונים. שחקן עם זמן הצטרפות מוקדם שהרשומה שלו הגיעה באיחור (שרת ציבורי שאיבד הודעה שמורה ושחזר אותה) לא מחליף קבוצות לכל השאר ולא מעלים את המתייוונים. משתמש במעטפת של regress_multi.py.
שימוש: python3 tools/regress_net29.py"""
import os,sys,json,time
REPO=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
_s=open(os.path.join(REPO,'tools','regress_multi.py'),encoding='utf8').read()
_head=_s[:_s.index('        # ---- 1)')]
_tail=_s[_s.index("        check('אין שגיאות JS'"):]
_body='''
        A=await mk('A','#host');await login(A,'אמא','pw-a',True,3)
        B=await mk('B');await login(B,'נועה','pw-b',False,5)
        C=await mk('C');await login(C,'דניאל','pw-c',False,2)
        Pk=await E(A,"__dbg.P()")
        now_ms=int(time.time()*1000)
        async def inject(fid,fn,jt):
            st={'name':fn,'emoji':'🦊','tier':'kid','look':{'sk':0,'co':1,'h':1},'pts':50,'solved':{},'w':0,'h':0,'bonus':False,'jt':jt,'seen':now_ms,'lg':[now_ms],'ep':None}
            t=Pk+'/s/p/'+fid;m=json.dumps(st);ret[URLS[0]][t]=m
            for q in pages:
                if conn.get(q)==URLS[0]:await q.evaluate("([t,m])=>window.__deliver(t,m)",[t,m])
        for i in range(5):await inject('ufake%d'%i,'שחקן%d'%i,now_ms+60000*(i+1))
        await A.wait_for_timeout(1500)
        check('8 שחקנים בשתי קבוצות של 4',await E(A,"__dbg.members('r').length")==4 and await E(A,"__dbg.members('b').length")==4,(await E(A,"__dbg.members('r').length"),await E(A,"__dbg.members('b').length")))
        ok=await until(A,"__dbg.th()[0]&&__dbg.th()[1]",45000);check('מתייוונים הוגרלו עם 8 שחקנים',ok,await E(A,"__dbg.th()"))
        await A.wait_for_timeout(2500)
        trs=[await E(pg,"[__dbg.traitor('r'),__dbg.traitor('b')]") for pg in (A,B,C)]
        check('כל הדפים מסכימים מי המתייוונים (לפני האיחור)',all(x==trs[0] for x in trs) and trs[0][0] and trs[0][1],trs)
        idA=await E(A,"__dbg.me().id");idB=await E(B,"__dbg.me().id");idC=await E(C,"__dbg.me().id")
        tm0=[await E(A,"__dbg.team('%s')"%i) for i in (idA,idB,idC,'ufake0','ufake3')]
        # שחקן מוקדם שהרשומה שלו חזרה באיחור
        await inject('uearly','ותיק',1000)
        await A.wait_for_timeout(2500)
        tm1=[await E(A,"__dbg.team('%s')"%i) for i in (idA,idB,idC,'ufake0','ufake3')]
        check('שחקן מוקדם שחזר באיחור לא מחליף קבוצות לשאר',tm0==tm1,(tm0,tm1))
        trs2=[await E(pg,"[__dbg.traitor('r'),__dbg.traitor('b')]") for pg in (A,B,C)]
        check('המתייוונים לא נעלמו ולא התחלפו אחרי האיחור',all(x==trs[0] for x in trs2),(trs,trs2))
'''
_src=_head+_body+_tail
_g={'__file__':os.path.join(REPO,'tools','regress_net29.py'),'__name__':'__main__'}
exec(compile(_src,'regress_net29_exec','exec'),_g)
