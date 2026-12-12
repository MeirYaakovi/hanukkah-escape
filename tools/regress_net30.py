#!/usr/bin/env python3
"""בדיקות רשת, חלק ל (צייד #3, סבב שמונים וחמש (ב)): גמר עם 8 שחקנים (4 מול 4): תיקו בהצבעה לא תופס מתייוון, קול של מי שאינו ברשימה (רפאים) או קול לקבוצה השנייה לא נספרים, ורוב אמיתי תופס. משתמש במעטפת של regress_multi.py.
שימוש: python3 tools/regress_net30.py"""
import os,sys,json,time
REPO=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
_s=open(os.path.join(REPO,'tools','regress_multi.py'),encoding='utf8').read()
_head=_s[:_s.index('        # ---- 1)')]
_tail=_s[_s.index("        check('אין שגיאות JS'"):]
_body='''
        A=await mk('A','#host');await login(A,'אמא','pw-a',True,3)
        B=await mk('B');await login(B,'נועה','pw-b',False,5)
        C=await mk('C');await login(C,'דניאל','pw-c',False,2)
        U=URLS[0];Pk=await E(A,"__dbg.P()")
        now_ms=int(time.time()*1000)
        async def inject(t,m):
            ret[U][t]=m
            for q in pages:
                if conn.get(q)==U:await q.evaluate("([t,m])=>window.__deliver&&window.__deliver(t,m)",[t,m])
        for i in range(5):
            st={'name':'דמות%d'%(i+1),'emoji':'🦊','tier':'kid','look':{'sk':0,'co':1,'h':1},'pts':100*(i+1),'solved':{},'w':0,'h':0,'bonus':False,'jt':now_ms+60000*(i+1),'seen':now_ms,'lg':[now_ms],'ep':None}
            await inject(Pk+'/s/p/ufk%d'%(i+1),json.dumps(st))
        await A.wait_for_timeout(1500)
        check('8 שחקנים: 4 מול 4',await E(A,"[__dbg.members('r').length,__dbg.members('b').length]")==[4,4],await E(A,"[__dbg.members('r').length,__dbg.members('b').length]"))
        ok=await until(A,"__dbg.th()[0]&&__dbg.th()[1]",45000);check('מתייוון הוגרל לשתי הקבוצות',ok,await E(A,"__dbg.th()"))
        await A.wait_for_timeout(2500)
        tr=await E(A,"[__dbg.traitor('r'),__dbg.traitor('b')]")
        mr=await E(A,"__dbg.members('r')");mb=await E(A,"__dbg.members('b')")
        check('המתייוונים בתוך הקבוצות שלהם',tr[0] in mr and tr[1] in mb,(tr,mr,mb))
        await E(A,"__dbg.setPhase('vote')")
        check('כולם בשלב ההצבעה',await until(B,"__dbg.phase()==='vote'",20000) and await until(C,"__dbg.phase()==='vote'",20000))
        rs=await E(A,"__dbg.cfg().rs||0") or 0
        async def vote(v,t):await inject(Pk+'/s/v/'+v,json.dumps({'t':t,'ts':int(time.time()*1000),'rs':0}))
        # אדומים: תיקו 2:2 בין המתייוון לאחר
        other_r=[x for x in mr if x!=tr[0]]
        v_r=[x for x in mr]
        # כל חבר מצביע; מתייוון לא מצביע על עצמו. נבנה 2 קולות למתייוון ו-2 לאחר
        voters=[x for x in v_r]
        a=other_r[0]
        plan={}
        for k,v in enumerate(voters):
            if v==tr[0]:plan[v]=a
            elif v==a:plan[v]=tr[0]
            else:plan[v]=tr[0] if k%2==0 else a
        # נוודא תיקו 2:2
        cnt={}
        for v,t in plan.items():cnt[t]=cnt.get(t,0)+1
        if cnt.get(tr[0],0)!=cnt.get(a,0):
            # התאמה: מי שאינו הנבחרים מצביע לפי הצורך
            rest=[v for v in voters if v not in (tr[0],a)]
            plan[rest[0]]=tr[0];plan[rest[1]]=a
        for v,t in plan.items():await vote(v,t)
        # כחולים: רוב ברור על המתייוון (3 קולות), הרביעי מצביע על אחר
        vb=[x for x in mb if x!=tr[1]]
        for x in vb[:2]:await vote(x,tr[1])
        await vote(tr[1],vb[0])
        await vote(vb[2],vb[0])
        await A.wait_for_timeout(2500)
        cr=await E(A,"__dbg.caught('r')");cb=await E(A,"__dbg.caught('b')")
        check('אדומים: תיקו 2:2 לא תופס את המתייוון',cr is False,(plan,cr))
        check('כחולים: רוב של 2 מול 2 תיקו? (2 למתייוון, 2 לאחר) לא נתפס',cb is False,cb)
        # קול נוסף על המתייוון הכחול מחבר כחול: רוב 3:2? נשלים ל-3 קולות
        await vote(vb[2],tr[1]);await A.wait_for_timeout(1500)
        check('כחולים: 3 קולות מול 1 תופס',await E(A,"__dbg.caught('b')") is True,await E(A,"__dbg.caught('b')"))
        # קול של רפאים (מזהה שאינו ברשימה) על המתייוון האדום לא שובר תיקו
        await vote('ughostvoter',tr[0]);await A.wait_for_timeout(1500)
        check('קול של מי שאינו ברשימה לא שובר תיקו אצל האדומים',await E(A,"__dbg.caught('r')") is False,await E(A,"__dbg.caught('r')"))
        # קול של חבר כחול על המתייוון האדום לא נספר
        await vote(vb[1],tr[0]);await A.wait_for_timeout(1500)
        check('קול של הקבוצה השנייה לא נספר',await E(A,"__dbg.caught('r')") is False,await E(A,"__dbg.caught('r')"))
        # חשיפה: אותו ניקוד בכל המכשירים
        await E(A,"__dbg.setPhase('reveal')")
        await until(B,"__dbg.phase()==='reveal'",20000);await until(C,"__dbg.phase()==='reveal'",20000);await A.wait_for_timeout(3000)
        sc=[await E(pg,"[__dbg.score('r'),__dbg.score('b')]") for pg in (A,B,C)]
        check('חשיפה: אותו ניקוד בכל המכשירים עם 8 שחקנים',sc[0]==sc[1]==sc[2],sc)
'''
_src=_head+_body+_tail
_g={'__file__':os.path.join(REPO,'tools','regress_net30.py'),'__name__':'__main__'}
exec(compile(_src,'regress_net30_exec','exec'),_g)
