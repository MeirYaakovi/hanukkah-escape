#!/usr/bin/env python3
"""בדיקות רשת, חלק ז (צייד #3, סבב שמיני): אחרי שחבר נפל לשרת חלופי (נפילת שרת הבית) והבית חזר, הוא חוזר אליו לבד
ולא נשאר מפוצל מהקבוצה. משתמש במעטפת של regress_multi.py. שימוש: python3 tools/regress_net6.py"""
import os
REPO=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
_s=open(os.path.join(REPO,'tools','regress_multi.py'),encoding='utf8').read()
_head=_s[:_s.index('        # ---- 1)')]
_tail=_s[_s.index("        check('אין שגיאות JS'"):]
_body='''
        A=await mk('A','#host');await login(A,'אמא','pw-a',True,3)
        B=await mk('B');await login(B,'נועה','pw-b',False,5)
        idA=await E(A,"__dbg.me().id");idB=await E(B,"__dbg.me().id")
        check('שני השחקנים בשרת הבית (0)',await E(A,"__dbg.bi()")==0 and await E(B,"__dbg.bi()")==0 and await E(B,"__dbg.home()")==0)
        # נועה נופלת לשרת החלופי (כמו אחרי הפסקה ארוכה של שרת הבית) ונשארת בו אחרי ניתוק יציב
        await E(B,"__dbg.setBi(1)");await E(B,"window.__mockDrop()")
        check('נועה עברה לשרת החלופי',await until(B,"__dbg.net()&&__dbg.bi()===1",15000),await E(B,"__dbg.bi()"))
        await B.wait_for_timeout(5000)
        await E(B,"__dbg.move(1.0,1.0)");await E(A,"__dbg.move(1.0,1.5)")
        await A.wait_for_timeout(2500)
        check('בשרת החלופי נועה לא רואה את אמא (מפוצלות)',idA not in await E(B,"__dbg.pos()"),await E(B,"__dbg.pos()"))
        # שרת הבית בריא: תוך כחצי דקה נועה חוזרת אליו מעצמה
        back=await until(B,"__dbg.net()&&__dbg.bi()===0",60000)
        check('נועה חזרה לשרת הבית לבד',back,await E(B,"__dbg.bi()"))
        await E(B,"__dbg.move(1.1,1.1)");await E(A,"__dbg.move(1.0,1.6)")
        check('אחרי החזרה הביתה נועה רואה את אמא שוב',await until(B,f"__dbg.pos().indexOf('{idA}')>=0",15000),await E(B,"__dbg.pos()"))
        # שרת הבית עדיין נופל: לא חוזרים אליו (בלי ניתוקים מיותרים)
        await B.wait_for_timeout(5000)
        await E(B,"__dbg.setBi(1)");await E(B,"window.__mockDownUrls=[%s];window.__mockDrop()"%repr(URLS[0]))
        await E(A,"window.__mockDownUrls=[%s]"%repr(URLS[0]))
        check('כשהבית מושבת נועה נשארת בשרת החלופי',await until(B,"__dbg.net()&&__dbg.bi()===1",15000))
        await B.wait_for_timeout(40000)
        check('בית מושבת: אחרי 40 שניות עדיין מחוברת לחלופי',await E(B,"__dbg.net()") and await E(B,"__dbg.bi()")==1,(await E(B,"__dbg.net()"),await E(B,"__dbg.bi()")))
'''
_src=_head+_body+_tail
_src=_src.replace('HOOK=("window.__dbg={','HOOK=("window.__dbg={setBi:function(v){bi=v;},',1)
_g={'__file__':os.path.join(REPO,'tools','regress_net6.py'),'__name__':'__main__'}
exec(compile(_src,'regress_net6_exec','exec'),_g)
