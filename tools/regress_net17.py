#!/usr/bin/env python3
"""בדיקות רשת, חלק יח (צייד #3, סבב שמונה-עשר): שחקן שיחק במכשיר אחד בזמן ניתוק, ובינתיים אותו שחקן התקדם במכשיר שני;
כשהמכשיר הראשון נפתח מחדש וההתקדמות שבשרת גדולה יותר (או קטנה יותר) מהמקומית, כל חידה שנפתרה באחד מהם חייבת להישמר (איחוד, לא דריסה).
שימוש: python3 tools/regress_net17.py"""
import os
REPO=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
_s=open(os.path.join(REPO,'tools','regress_multi.py'),encoding='utf8').read()
_head=_s[:_s.index('        # ---- 1)')]
_tail=_s[_s.index("        check('אין שגיאות JS'"):]
_body='''
        A=await mk('A','#host');await login(A,'אמא','pw-a',True,3)
        B=await mk('B');await login(B,'נועה','pw-b',False,5)
        await E(B,"__dbg.solveN(1)");await B.wait_for_timeout(1500)
        await E(B,"window.__mockDown=true;window.__mockDrop()")
        check('מכשיר 1 מנותק',await until(B,"!__dbg.net()",8000))
        await E(B,"__dbg.solveN(2)");await E(B,"__dbg.solveN(3)")
        check('מכשיר 1 פתר מקומית 1,2,3',await E(B,"__dbg.solved().join()")=='1,2,3',await E(B,"__dbg.solved().join()"))
        B2=await mk('B2');await login(B2,'נועה','pw-b',False,5);await B2.wait_for_timeout(2000)
        for n in (4,5,6,7):await E(B2,"__dbg.solveN(%d)"%n)
        await B2.wait_for_timeout(1500)
        ptsB2=await E(B2,"__dbg.me().pts")
        await B.reload(wait_until='commit',timeout=120000)
        ok=await until(B,"window.__dbg&&__dbg.started()",90000);check('מכשיר 1 נכנס מחדש',ok)
        await B.wait_for_timeout(4000)
        want='1,2,3,4,5,6,7'
        s1=await E(B,"__dbg.solved().join()");check('מכשיר 1 אחרי כניסה מחדש: כל החידות משני המכשירים',s1==want,s1)
        ok=await until(B2,"__dbg.solved().join()==='%s'"%want,15000);check('מכשיר 2 קיבל גם את 2,3',ok,await E(B2,"__dbg.solved().join()"))
        p1=await E(B,"__dbg.me().pts");p2=await E(B2,"__dbg.me().pts")
        check('שני המכשירים מסכימים על הנקודות והן לא קטנות ממה שהיה במכשיר 2',p1==p2 and p1>=ptsB2,(p1,p2,ptsB2))
        # והכיוון ההפוך: המקומי גדול מהשרת
        Cc=await mk('C1');await login(Cc,'דניאל','pw-c',False,2)
        await E(Cc,"__dbg.solveN(1)");await Cc.wait_for_timeout(1500)
        await E(Cc,"window.__mockDown=true;window.__mockDrop()");await until(Cc,"!__dbg.net()",8000)
        for n in (2,3,4,5):await E(Cc,"__dbg.solveN(%d)"%n)
        C2=await mk('C2');await login(C2,'דניאל','pw-c',False,2);await C2.wait_for_timeout(2000)
        await E(C2,"__dbg.solveN(6)");await C2.wait_for_timeout(1500)
        await Cc.reload(wait_until='commit',timeout=120000)
        ok=await until(Cc,"window.__dbg&&__dbg.started()",90000);await Cc.wait_for_timeout(4000)
        s1=await E(Cc,"__dbg.solved().join()");check('מכשיר ראשון עם יותר התקדמות מקומית: גם החידה של המכשיר השני נשמרת',s1=='1,2,3,4,5,6',s1)
        ok=await until(C2,"__dbg.solved().join()==='1,2,3,4,5,6'",15000);check('המכשיר השני קיבל את כל החידות',ok,await E(C2,"__dbg.solved().join()"))
'''
_src=_head+_body+_tail
_g={'__file__':os.path.join(REPO,'tools','regress_net17.py'),'__name__':'__main__'}
exec(compile(_src,'regress_net17_exec','exec'),_g)
