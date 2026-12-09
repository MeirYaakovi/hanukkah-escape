#!/usr/bin/env python3
"""בדיקות רשת, חלק יב (צייד #3, סבב ארבעה-עשר): המארח מאפס את המשחק בזמן ששחקן מנותק מהרשת; כשהשחקן חוזר
ההתקדמות הישנה שלו לא מחייה נרות/נקודות אצל החברים. שימוש: python3 tools/regress_net11.py"""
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
        idB=await E(B,"__dbg.me().id")
        await E(B,"__dbg.solveN(3)");await B.wait_for_timeout(2500)
        check('אמא רואה את הנר של נועה',await until(A,"__dbg.candles()[3]!==null",8000),await E(A,"__dbg.candles()"))
        await E(B,"window.__mockDown=true;window.__mockDrop()")
        check('נועה מנותקת',await until(B,"!__dbg.net()",8000))
        await E(A,"document.getElementById('hostWipe').click()");await A.wait_for_timeout(2500)
        check('אחרי האיפוס אין נרות אצל אמא',await E(A,"Object.values(__dbg.candles()).every(function(v){return v===null;})"),await E(A,"__dbg.candles()"))
        await E(B,"window.__mockDown=false")
        check('נועה חזרה',await until(B,"__dbg.net()",40000))
        await B.wait_for_timeout(5000)
        check('נועה אופסה אחרי החזרה',await E(B,"__dbg.solved().length")==0,await E(B,"__dbg.solved().join()"))
        check('אצל אמא אין נרות ישנים אחרי חזרת נועה',await E(A,"Object.values(__dbg.candles()).every(function(v){return v===null;})"),await E(A,"__dbg.candles()"))
        check('אצל דניאל אין נרות ישנים',await E(C,"Object.values(__dbg.candles()).every(function(v){return v===null;})"),await E(C,"__dbg.candles()"))
        st=json.loads(ret[URLS[0]].get(await E(B,"__dbg.P()")+'/s/p/'+idB,'{}') or '{}')
        check('הרשומה בשרת של נועה נקייה',not (st.get('solved') or {}) and not st.get('pts'),st)
'''
_src=_head+_body+_tail
_g={'__file__':os.path.join(REPO,'tools','regress_net11.py'),'__name__':'__main__'}
exec(compile(_src,'regress_net11_exec','exec'),_g)
