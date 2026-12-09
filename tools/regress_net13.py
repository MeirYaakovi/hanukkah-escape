#!/usr/bin/env python3
"""בדיקות רשת, חלק יד (צייד #3, סבב שישה-עשר): הגדרת מארח (מועד הפינאלה) שנשמרה בשרת חלופי לא נדרסת בהודעת cfg שמורה ישנה
מהשרת הבית אחרי חיבור מחדש. שימוש: python3 tools/regress_net13.py"""
import os
REPO=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
_s=open(os.path.join(REPO,'tools','regress_multi.py'),encoding='utf8').read()
_head=_s[:_s.index('        # ---- 1)')]
_tail=_s[_s.index("        check('אין שגיאות JS'"):]
_body='''
        A=await mk('A','#host');await login(A,'אמא','pw-a',True,3)
        B=await mk('B');await login(B,'נועה','pw-b',False,5)
        Pk=await E(A,"__dbg.P()")
        ct=Pk+'/s/cfg'
        check('אמא רשמה הגדרות בשרת',ct in ret[URLS[0]],list(ret[URLS[0]].keys())[:6])
        await E(A,"__dbg.writeCfg({finaleAt:1893456000000})");await A.wait_for_timeout(1500)
        cur=json.loads(ret[URLS[0]][ct])
        check('מועד הפינאלה נשמר',cur.get('finaleAt')==1893456000000,cur)
        old=dict(cur);old.pop('finaleAt',None);old['cts']=cur['cts']-60000
        ret[URLS[0]][ct]=json.dumps(old)
        await E(A,"window.__mockDrop()")
        check('אמא חזרה לרשת',await until(A,"__dbg.net()",40000))
        await A.wait_for_timeout(4000)
        check('מועד הפינאלה לא נדרס בהודעה ישנה',await E(A,"__dbg.cfg().finaleAt")==1893456000000,await E(A,"__dbg.cfg().finaleAt"))
        check('ההגדרה מפורסמת מחדש בשרת',json.loads(ret[URLS[0]][ct]).get('finaleAt')==1893456000000,ret[URLS[0]][ct])
        await B.wait_for_timeout(2000)
        check('נועה רואה את מועד הפינאלה',await E(B,"__dbg.cfg().finaleAt")==1893456000000,await E(B,"__dbg.cfg().finaleAt"))
'''
_src=_head+_body+_tail
_g={'__file__':os.path.join(REPO,'tools','regress_net13.py'),'__name__':'__main__'}
exec(compile(_src,'regress_net13_exec','exec'),_g)
