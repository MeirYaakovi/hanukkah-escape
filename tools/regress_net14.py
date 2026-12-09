#!/usr/bin/env python3
"""בדיקות רשת, חלק טו (צייד #3, סבב שבעה-עשר): המארח מאפס את המשחק בזמן ששחקן מנותק; כשהשחקן חוזר הוא לא רואה אצלו
שחקנים/נרות ישנים של מי שנמחקו מהשרת באיפוס (הודעת מחיקה שמורה לא נשלחת מחדש בחיבור מחדש). שימוש: python3 tools/regress_net14.py"""
import os
REPO=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
_s=open(os.path.join(REPO,'tools','regress_multi.py'),encoding='utf8').read()
_head=_s[:_s.index('        # ---- 1)')]
_tail=_s[_s.index("        check('אין שגיאות JS'"):]
_body='''
        A=await mk('A','#host');await login(A,'אמא','pw-a',True,3)
        B=await mk('B');await login(B,'נועה','pw-b',False,5)
        C=await mk('C');await login(C,'דניאל','pw-c',False,1)
        A.on('dialog',lambda d:asyncio.ensure_future(d.accept()))
        await E(C,"__dbg.solveN(5)");await C.wait_for_timeout(2000)
        check('נועה רואה את הנר של דניאל',await until(B,"__dbg.candles()[5]!==null",8000),await E(B,"__dbg.candles()"))
        await C.context.close();pages.remove(C)
        await E(A,"__dbg.setPhase('vote')");check('נועה רואה שלב הצבעה',await until(B,"__dbg.phase()==='vote'",8000))
        await E(B,"window.__mockDown=true;window.__mockDrop()")
        check('נועה מנותקת',await until(B,"!__dbg.net()",8000))
        await E(A,"document.getElementById('hostWipe').click()");await A.wait_for_timeout(2500)
        await E(B,"window.__mockDown=false")
        check('נועה חזרה',await until(B,"__dbg.net()",40000))
        await B.wait_for_timeout(5000)
        check('אצל נועה אין נר ישן של דניאל שנמחק באיפוס',await E(B,"__dbg.candles()[5]") is None,await E(B,"__dbg.candles()"))
        check('אצל נועה השלב הישן אופס',await E(B,"__dbg.phase()")=='idle',await E(B,"__dbg.phase()"))
        check('אצל נועה בטבלה רק המחוברים מחדש',await E(B,"__dbg.members('r').length+__dbg.members('b').length")==2,await E(B,"__dbg.members('r').length+__dbg.members('b').length"))
'''
_src=_head+_body+_tail
_g={'__file__':os.path.join(REPO,'tools','regress_net14.py'),'__name__':'__main__'}
exec(compile(_src,'regress_net14_exec','exec'),_g)
