#!/usr/bin/env python3
"""בדיקות רשת, חלק כ״ב (צייד #3, סבב עשרים ושש): פיצול רשת וחזרה. ארבעה שחקנים, שניים מתנתקים, כל צד מתקדם בנפרד
והמארח משנה שלב; אחרי החזרה כל הדפים מסכימים על נרות, נקודות ושלב, בלי כפל נקודות, וגם אחרי רענון. שימוש: python3 tools/regress_net22.py"""
import os
REPO=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
_s=open(os.path.join(REPO,'tools','regress_multi.py'),encoding='utf8').read()
_head=_s[:_s.index('        # ---- 1)')]
_tail=_s[_s.index("        check('אין שגיאות JS'"):]
_body='''
        A=await mk('A','#host');await login(A,'אמא','pw-a',True,3)
        B=await mk('B');await login(B,'נועה','pw-b',False,5)
        C=await mk('C');await login(C,'דניאל','pw-c',False,2)
        D=await mk('D');await login(D,'סבתא','pw-d',False,4)
        pgs={'A':A,'B':B,'C':C,'D':D}
        ids={k:await E(v,"__dbg.me().id") for k,v in pgs.items()}
        await A.wait_for_timeout(2500)
        # פיצול: נועה ודניאל מתנתקות
        for pg in (B,C):await E(pg,"window.__mockDown=true;window.__mockDrop()")
        check('נועה ודניאל מנותקות',await until(B,"!__dbg.net()",8000) and await until(C,"!__dbg.net()",8000))
        await E(B,"__dbg.solveN(3)");await E(C,"__dbg.solveN(4)");await E(A,"__dbg.solveN(5)");await E(D,"__dbg.solveN(6)")
        await E(A,"__dbg.setPhase('donut')")
        await A.wait_for_timeout(2500)
        pts={k:await E(v,"__dbg.me().pts") for k,v in pgs.items()}
        check('כל אחד צבר נקודות בצד שלו',all(p>0 for p in pts.values()),pts)
        # החזרה מדורגת: בשרת אמיתי הודעה שמורה מגיעה לפני הודעות חדשות; השרת המדומה לא מבטיח סדר כשיש שני חיבורים בו-זמנית
        await E(B,"window.__mockDown=false");okB=await until(B,"__dbg.net()",40000);await A.wait_for_timeout(3000)
        await E(C,"window.__mockDown=false");okC=await until(C,"__dbg.net()",40000)
        check('נועה ודניאל חזרו לרשת',okB and okC)
        await A.wait_for_timeout(7000)
        async def snap(pg):
            return await E(pg,"JSON.stringify([Object.values(__dbg.candles()).map(function(x){return x||'-'}).join(''),__dbg.phase(),['%s','%s','%s','%s'].map(function(i){return __dbg.eff(i)})])"%(ids['A'],ids['B'],ids['C'],ids['D']))
        sn={k:await snap(v) for k,v in pgs.items()}
        check('אחרי החזרה כל הדפים מסכימים על נרות, שלב ונקודות',len(set(sn.values()))==1,sn)
        now_pts={k:await E(v,"__dbg.me().pts") for k,v in pgs.items()}
        check('הנקודות לא הוכפלו ולא אבדו',now_pts==pts,(now_pts,pts))
        phs=[await E(v,"__dbg.phase()") for v in pgs.values()]
        check('כולם בשלב הסופגניות',all(x=='donut' for x in phs),phs)
        # רענון של נועה בשלב הסופגניות
        await B.reload(timeout=180000);await B.wait_for_function("window.__dbg&&__dbg.started()",timeout=90000);await B.wait_for_timeout(5000)
        check('אחרי רענון: נועה שומרת נקודות וחידה',await E(B,"__dbg.me().pts")==pts['B'] and await E(B,"__dbg.solved().join()")=='3',(await E(B,"__dbg.me().pts"),pts['B']))
        check('אחרי רענון: נועה בשלב הנכון ורואה את הנרות של כולם',await E(B,"__dbg.phase()")=='donut' and await E(B,"Object.values(__dbg.candles()).filter(Boolean).length")==4,(await E(B,"__dbg.phase()"),await E(B,"JSON.stringify(__dbg.candles())")))
        # דניאל סוגרת את הדף: האווטאר שלה נעלם
        await C.context.close();await A.wait_for_timeout(1500)
        check('אחרי סגירת דף האווטאר של דניאל נעלם מהמארח',await until(A,"__dbg.pos().indexOf('%s')<0"%ids['C'],12000),await E(A,"__dbg.pos()"))
'''
_src=_head+_body+_tail
_g={'__file__':os.path.join(REPO,'tools','regress_net22.py'),'__name__':'__main__'}
exec(compile(_src,'regress_net22_exec','exec'),_g)
