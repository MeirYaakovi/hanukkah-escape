#!/usr/bin/env python3
"""בדיקות רשת, חלק מב (צייד #3, סבב מאה עשרים ותשע): המארח מנותק ולוחץ על שלב בפינאלה. ההודעה אצלו חייבת לומר שאין חיבור והשלב יישלח כשהחיבור יחזור (ולא "שלב: ..." כאילו נשלח), והשלב באמת מגיע לשחקן אחרי החזרה.
שימוש: python3 tools/regress_net42.py"""
import os,sys,json,time
REPO=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
_s=open(os.path.join(REPO,'tools','regress_multi.py'),encoding='utf8').read()
_head=_s[:_s.index('        # ---- 1)')]
_tail=_s[_s.index("        check('אין שגיאות JS'"):]
_body='''
        NM=[('אמא','pw-a'),('נועה','pw-b')]
        PG=[]
        for i,(nm,pw) in enumerate(NM):
            pg=await mk('P%d'%i,'#host' if i==0 else '');await login(pg,nm,pw,i==0,i%6);PG.append(pg)
        A,B=PG
        await A.wait_for_timeout(3000)
        await E(A,"__dbg.setPhase('donut')")
        check('מחובר: ההודעה רגילה',await E(A,"document.getElementById('hostMsg').textContent")=='שלב: donut')
        check('השחקן השני קיבל',await until(B,"__dbg.phase()==='donut'",20000))
        await E(A,"window.__mockDownUrls=%s;window.__mockDrop()"%json.dumps(URLS))
        check('המארח מנותק',await until(A,"!__dbg.net()",30000))
        await E(A,"__dbg.setPhase('vote')")
        m=await E(A,"document.getElementById('hostMsg').textContent")
        check('מנותק: ההודעה אומרת שאין חיבור והשלב יישלח אחרי החזרה',('אין חיבור' in m) and ('vote' in m),m)
        await A.wait_for_timeout(1500)
        check('השחקן השני עוד לא קיבל (המארח מנותק)',await E(B,"__dbg.phase()")=='donut')
        await E(A,"window.__mockDownUrls=[]")
        check('המארח חזר',await until(A,"__dbg.net()",90000))
        check('אחרי החזרה השלב הגיע לשחקן השני',await until(B,"__dbg.phase()==='vote'",60000))
'''
_src=_head+_body+_tail
_g={'__file__':os.path.join(REPO,'tools','regress_net42.py'),'__name__':'__main__'}
exec(compile(_src,'regress_net42_exec','exec'),_g)
