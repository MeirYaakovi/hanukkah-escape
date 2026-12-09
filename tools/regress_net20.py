#!/usr/bin/env python3
"""בדיקות רשת, חלק כ (צייד #3, סבב עשרים ואחד): אותו שחקן בשני מכשירים בפינאלה. תוצאת סופגניות ובונוס הצבעה שנרשמו במכשיר אחד
חייבות להגיע גם למונה נקודות הפינאלה (inv.fp) במכשיר השני, אחרת "אפס פינאלה" של המארח מוריד שם רק חלק מהנקודות ונשארות נקודות רפאים.
שימוש: python3 tools/regress_net20.py"""
import os
REPO=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
_s=open(os.path.join(REPO,'tools','regress_multi.py'),encoding='utf8').read()
_head=_s[:_s.index('        # ---- 1)')]
_head=_head.replace('window.__dbg={','''window.__dbg={save:function(){saveMe();},addFin:function(n){addFinPts(n);},resetFin:function(){setPhase('idle',Date.now());},''',1)
_tail=_s[_s.index("        check('אין שגיאות JS'"):]
_body='''
        A=await mk('A','#host');await login(A,'אמא','pw-a',True,3)
        B=await mk('B');await login(B,'נועה','pw-b',False,5)
        await E(B,"__dbg.solveN(1)");await B.wait_for_timeout(1500)
        B2=await mk('B2');await login(B2,'נועה','pw-b',False,5);await B2.wait_for_timeout(2500)
        base=await E(B,"__dbg.me().pts")
        check('שני המכשירים מתחילים עם אותן נקודות',await E(B2,"__dbg.me().pts")==base,(base,await E(B2,"__dbg.me().pts")))
        await E(A,"__dbg.setPhase('donut')");await B.wait_for_timeout(1500)
        await E(B,"(function(){var m=__dbg.me();m.fd=30;__dbg.addFin(60);__dbg.save();})()")
        ok=await until(B2,"__dbg.me().fd===30 && (__dbg.me().inv.fp||0)===60",15000)
        check('תוצאת סופגניות הגיעה למכשיר השני כולל מונה נקודות הפינאלה',ok,await E(B2,"[__dbg.me().fd,__dbg.me().inv.fp,__dbg.me().pts]"))
        await E(B,"(function(){var m=__dbg.me();m.bonus=true;__dbg.addFin(150);__dbg.save();})()")
        ok=await until(B2,"__dbg.me().bonus===true && __dbg.me().pts===%d"%(base+210),15000)
        check('בונוס ההצבעה הגיע למכשיר השני בנקודות',ok,await E(B2,"[__dbg.me().bonus,__dbg.me().inv.fp,__dbg.me().pts]"))
        fp2=await E(B2,"__dbg.me().inv.fp||0")
        check('מונה נקודות הפינאלה במכשיר השני כולל גם את הבונוס (210)',fp2==210,fp2)
        await E(A,"__dbg.resetFin()")
        ok=await until(B,"__dbg.me().pts===%d && __dbg.me().fd===null"%base,15000) and await until(B2,"__dbg.me().pts===%d && __dbg.me().fd===null"%base,15000)
        await B.wait_for_timeout(3000)
        p1=await E(B,"__dbg.me().pts");p2=await E(B2,"__dbg.me().pts")
        check('אחרי "אפס פינאלה" שני המכשירים חוזרים לנקודות המקור בלי נקודות רפאים',ok and p1==base and p2==base,(base,p1,p2))
'''
_src=_head+_body+_tail
_g={'__file__':os.path.join(REPO,'tools','regress_net20.py'),'__name__':'__main__'}
exec(compile(_src,'regress_net20_exec','exec'),_g)
