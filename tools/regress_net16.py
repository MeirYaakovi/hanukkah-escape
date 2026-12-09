#!/usr/bin/env python3
"""בדיקות רשת, חלק י״ז (צייד #3, סבב תשעה-עשר): המסך המשותף (טלוויזיה) היה מנותק כשהמארח אפס את המשחק; כשהוא חוזר הוא לא מציג שחקנים,
נרות וצבעים ישנים של מי שנמחקו מהשרת באיפוס (הודעת מחיקה שמורה לא נשלחת מחדש בחיבור מחדש). שימוש: python3 tools/regress_net16.py"""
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
        S=await mk('S','#stage');await S.fill('#gn','משפחה');await S.fill('#gp','test-pass-1');await S.click('#g1')
        await S.wait_for_function("document.getElementById('intro').style.display==='none'",timeout=90000);await S.wait_for_timeout(2000)
        await E(C,"__dbg.solveN(5)");await C.wait_for_timeout(2000)
        check('הטלוויזיה רואה 3 שחקנים ונר של דניאל',await until(S,"__dbg.members('r').length+__dbg.members('b').length===3&&__dbg.candles()[5]!==null",8000),await E(S,"__dbg.candles()"))
        await C.context.close();pages.remove(C)
        await E(S,"window.__mockDown=true;window.__mockDrop()")
        check('הטלוויזיה מנותקת',await until(S,"!__dbg.net()",8000))
        await E(A,"document.getElementById('hostWipe').click()");await A.wait_for_timeout(3000)
        await E(S,"window.__mockDown=false")
        check('הטלוויזיה חזרה',await until(S,"__dbg.net()",40000))
        await S.wait_for_timeout(5000)
        n=await E(S,"__dbg.members('r').length+__dbg.members('b').length")
        check('בטלוויזיה אין שחקנים ישנים שנמחקו באיפוס',n<=2,n)
        check('בטלוויזיה אין נר ישן של דניאל',await E(S,"__dbg.candles()[5]") is None,await E(S,"__dbg.candles()"))
'''
_src=_head+_body+_tail
_g={'__file__':os.path.join(REPO,'tools','regress_net16.py'),'__name__':'__main__'}
exec(compile(_src,'regress_net16_exec','exec'),_g)
