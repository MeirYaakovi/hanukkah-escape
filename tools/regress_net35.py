#!/usr/bin/env python3
"""בדיקות רשת, חלק לו (צייד #3, סבב מאה ושניים): רענון בזמן ששרת הבית מושבת. המכשיר נכנס מהעותק המקומי דרך שרת חלופי,
ואסור שהשרת החלופי יהפוך לשרת ה"בית" שלו (אחרת כשהבית חוזר הוא נשאר מפוצל מהקבוצה לתמיד). שימוש: python3 tools/regress_net35.py"""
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
        await B.wait_for_timeout(3000)
        # שרת הבית נופל אצל נועה, והיא מרעננת את הדף
        await B.add_init_script("window.__mockDownUrls=[%s];"%repr(URLS[0]))
        await B.reload(wait_until='commit',timeout=120000)
        ok=await until(B,"window.__dbg&&__dbg.started()",120000)
        check('רענון כששרת הבית מושבת: נכנסת מהעותק המקומי',ok)
        check('נועה בשרת חלופי',await E(B,"__dbg.bi()")!=0,await E(B,"__dbg.bi()"))
        check('שרת הבית נשאר "הבית" של נועה גם כשהיא בחלופי',await E(B,"__dbg.home()")==0,await E(B,"__dbg.home()"))
        # שרת הבית חוזר
        await E(B,"window.__mockDownUrls=[]")
        back=await until(B,"__dbg.net()&&__dbg.bi()===0",80000)
        check('אחרי שהבית חזר נועה חוזרת אליו לבד',back,(await E(B,"__dbg.bi()"),await E(B,"__dbg.home()")))
        await E(B,"__dbg.move(1.1,1.1)");await E(A,"__dbg.move(1.0,1.6)")
        check('אחרי החזרה נועה רואה את אמא',await until(B,f"__dbg.pos().indexOf('{idA}')>=0",20000),await E(B,"__dbg.pos()"))
'''
_src=_head+_body+_tail
_g={'__file__':os.path.join(REPO,'tools','regress_net35.py'),'__name__':'__main__'}
exec(compile(_src,'regress_net35_exec','exec'),_g)
