#!/usr/bin/env python3
"""בדיקות רשת, חלק יא (צייד #3, סבב שלושה-עשר): שחקן שפותר חידה בזמן ניתוק רשת, ואז רענון בזמן הניתוק, ואז חזרת הרשת:
ההתקדמות מגיעה לשרת ולחברים (בלי כפל נקודות). שימוש: python3 tools/regress_net10.py"""
import os
REPO=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
_s=open(os.path.join(REPO,'tools','regress_multi.py'),encoding='utf8').read()
_head=_s[:_s.index('        # ---- 1)')]
_tail=_s[_s.index("        check('אין שגיאות JS'"):]
_body='''
        A=await mk('A','#host');await login(A,'אמא','pw-a',True,3)
        B=await mk('B');await login(B,'נועה','pw-b',False,5)
        idB=await E(B,"__dbg.me().id");await B.wait_for_timeout(2000)
        await E(B,"window.__mockDown=true;window.__mockDrop()")
        check('נועה מנותקת',await until(B,"!__dbg.net()",8000))
        await E(B,"__dbg.solveN(3)");pb=await E(B,"__dbg.me().pts")
        check('נועה צברה נקודות בניתוק',pb>0,pb)
        await B.wait_for_timeout(1500)
        await E(B,"window.__mockDown=false")
        check('החיבור חזר',await until(B,"__dbg.net()",40000))
        await B.wait_for_timeout(4000)
        st=json.loads(ret[URLS[0]].get(await E(B,"__dbg.P()")+'/s/p/'+idB,'{}') or '{}')
        check('הנקודות והחידה הגיעו לשרת אחרי חזרת הרשת',st.get('pts')==pb and '3' in (st.get('solved') or {}),st)
        check('הנקודות לא הוכפלו',await E(B,"__dbg.me().pts")==pb,(pb,await E(B,"__dbg.me().pts")))
'''
_src=_head+_body+_tail
_g={'__file__':os.path.join(REPO,'tools','regress_net10.py'),'__name__':'__main__'}
exec(compile(_src,'regress_net10_exec','exec'),_g)
