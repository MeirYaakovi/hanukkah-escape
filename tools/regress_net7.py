#!/usr/bin/env python3
"""בדיקות רשת, חלק ח (צייד #3, סבב תשיעי): אירוע שמארח משדר (סערה, מנגינה, הכרזה...) מתנגן פעם אחת אצל המארח עצמו
(השרת מחזיר הד של ההודעה, ובעבר ההד הפעיל את המטפל פעם שנייה) ופעם אחת אצל כל חבר אחר. שימוש: python3 tools/regress_net7.py"""
import os
REPO=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
_s=open(os.path.join(REPO,'tools','regress_multi.py'),encoding='utf8').read()
_head=_s[:_s.index('        # ---- 1)')]
_tail=_s[_s.index("        check('אין שגיאות JS'"):]
_body='''
        A=await mk('A','#host');await login(A,'אמא','pw-a',True,3)
        B=await mk('B');await login(B,'נועה','pw-b',False,5)
        for pg in (A,B):
            await E(pg,"window.__evN=0;CASTLE.evh.t7=function(o){window.__evN++;(window.__evL=window.__evL||[]).push(JSON.stringify(o));};0")
        await A.wait_for_timeout(1500)
        await E(A,"CASTLE.evh.t7({});CASTLE.pub('ev/t7',{x:1})")
        await A.wait_for_timeout(2500)
        check('המארח שומע את האירוע של עצמו פעם אחת בלבד (בלי הד)',await E(A,"window.__evN")==1,await E(A,"window.__evN"))
        check('חבר אחר שומע את האירוע פעם אחת',await E(B,"window.__evN")==1,await E(B,"window.__evN"))
        await E(B,"CASTLE.pub('ev/t7',{x:2})");await A.wait_for_timeout(2500)
        check('אירוע מחבר אחר מגיע למארח',await E(A,"window.__evN")==2,await E(A,"window.__evN"))
        check('השולח לא מקבל הד של האירוע שלו',await E(B,"window.__evN")==1,await E(B,"window.__evN"))
'''
_src=_head+_body+_tail
_g={'__file__':os.path.join(REPO,'tools','regress_net7.py'),'__name__':'__main__'}
exec(compile(_src,'regress_net7_exec','exec'),_g)
