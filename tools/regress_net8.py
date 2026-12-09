#!/usr/bin/env python3
"""בדיקות רשת, חלק ט (צייד #3, סבב אחד-עשר): השרת הציבורי מחק את ההודעה השמורה של הקבוצה, ומכשיר חדש (בלי עידן מקומי)
מקים אותה מחדש. שחקנים קיימים לא מאבדים התקדמות בגלל עידן שונה (קודם: עידן 1 מול העידן המקורי איפס את כולם). שימוש: python3 tools/regress_net8.py"""
import os
REPO=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
_s=open(os.path.join(REPO,'tools','regress_multi.py'),encoding='utf8').read()
_head=_s[:_s.index('        # ---- 1)')]
_tail=_s[_s.index("        check('אין שגיאות JS'"):]
_body='''
        dn=[URLS[0],URLS[1]]
        A=await mk('A','#host',down=dn);await login(A,'אמא','pw-a',True,3)
        B=await mk('B',down=dn);await login(B,'נועה','pw-b',False,5)
        await E(B,"__dbg.solveN(3)");await B.wait_for_timeout(2500)
        pb=await E(B,"__dbg.me().pts");check('לנועה יש נקודות לפני הנפילה',pb>0,pb)
        await A.context.close();pages.remove(A)
        ret[URLS[2]].clear()
        N=await mk('N',down=dn)
        N.on('dialog',lambda d:asyncio.ensure_future(d.accept()))
        await N.fill('#gn','משפחה');await N.fill('#gp','test-pass-1');await N.click('#g1')
        await N.wait_for_function("document.getElementById('step2').style.display===''",timeout=90000)
        check('מכשיר חדש הקים מחדש את הקבוצה',any(t.endswith('/s/cfg') for t in ret[URLS[2]]),list(ret[URLS[2]]))
        await B.reload(wait_until='commit',timeout=120000)
        ok=await until(B,"window.__dbg&&__dbg.started()",90000);check('נועה נכנסה אחרי ההקמה מחדש',ok)
        await B.wait_for_timeout(3000)
        check('הנקודות של נועה לא אופסו בגלל עידן ההקמה מחדש',await E(B,"__dbg.me().pts")==pb,(pb,await E(B,"__dbg.me().pts")))
        check('החידה של נועה נשמרה',await E(B,"__dbg.solved().join()")=='3',await E(B,"__dbg.solved().join()"))
'''
_src=_head+_body+_tail
_g={'__file__':os.path.join(REPO,'tools','regress_net8.py'),'__name__':'__main__'}
exec(compile(_src,'regress_net8_exec','exec'),_g)
