#!/usr/bin/env python3
"""בדיקות רשת, חלק יג (צייד #3, סבב חמישה-עשר): (1) יומן ביקורים (עזרה/גניבה) שרד שרת שאיבד הודעות שמורות;
(2) שלב פינאלה שהמארח קבע לא נדרס בהודעה שמורה ישנה מהשרת אחרי חיבור מחדש. שימוש: python3 tools/regress_net12.py"""
import os
REPO=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
_s=open(os.path.join(REPO,'tools','regress_multi.py'),encoding='utf8').read()
_head=_s[:_s.index('        # ---- 1)')]
_tail=_s[_s.index("        check('אין שגיאות JS'"):]
_body='''
        A=await mk('A','#host');await login(A,'אמא','pw-a',True,3)
        B=await mk('B');await login(B,'נועה','pw-b',False,5)
        C=await mk('C');await login(C,'דניאל','pw-c',False,1)
        idA=await E(A,"__dbg.me().id");idC=await E(C,"__dbg.me().id");Pk=await E(A,"__dbg.P()")
        check('אמא ודניאל באותה קבוצה',await E(A,"__dbg.team('%s')"%idA)==await E(A,"__dbg.team('%s')"%idC))
        # ---- 1) ביקור עזרה, ואז השרת מאבד את כל ההודעות השמורות
        await E(C,"__dbg.visit('%s')"%idA);await E(C,"document.getElementById('vHelp').click()");await C.wait_for_timeout(1500)
        e0=await E(A,"__dbg.eff('%s')"%idA)
        check('אמא קיבלה +10 מהעזרה של דניאל',e0>=10,e0)
        vt=Pk+'/s/vl/'+idA+'/'+idC
        check('יומן הביקור נשמר בשרת',vt in ret[URLS[0]],list(ret[URLS[0]].keys())[:6])
        ret[URLS[0]].pop(vt,None)
        await E(C,"window.__mockDrop()")
        ok=False
        for _ in range(30):
            if vt in ret[URLS[0]]:ok=True;break
            await C.wait_for_timeout(1000)
        check('אחרי חיבור מחדש מול שרת שאיבד הודעות: יומן הביקור מתפרסם מחדש',ok,list(ret[URLS[0]].keys())[:8])
        await A.wait_for_timeout(1500)
        check('אצל אמא העזרה עדיין נספרת',await E(A,"__dbg.eff('%s')"%idA)==e0,(e0,await E(A,"__dbg.eff('%s')"%idA)))
        # ---- 2) המארח קבע שלב, והשרת מחזיר הודעה שמורה ישנה אחרי חיבור מחדש
        await E(A,"__dbg.setPhase('run')");await A.wait_for_timeout(1500)
        ft=Pk+'/s/fin';cur=json.loads(ret[URLS[0]][ft])
        old=dict(cur);old['phase']='donut';old['ts']=cur['ts']-60000
        ret[URLS[0]][ft]=json.dumps(old)
        await E(A,"window.__mockDrop()")
        check('אמא חזרה לרשת',await until(A,"__dbg.net()",40000))
        await A.wait_for_timeout(5000)
        check('השלב שהמארח קבע לא נדרס בהודעה ישנה',await E(A,"__dbg.phase()")=='run',await E(A,"__dbg.phase()"))
        check('השלב מפורסם מחדש בשרת',json.loads(ret[URLS[0]][ft]).get('phase')=='run',ret[URLS[0]][ft])
        check('נועה רואה את השלב הנכון',await E(B,"__dbg.phase()")=='run',await E(B,"__dbg.phase()"))
'''
_src=_head+_body+_tail
_g={'__file__':os.path.join(REPO,'tools','regress_net12.py'),'__name__':'__main__'}
exec(compile(_src,'regress_net12_exec','exec'),_g)
