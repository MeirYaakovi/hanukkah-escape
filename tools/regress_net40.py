#!/usr/bin/env python3
"""בדיקות רשת, חלק מ (צייד #3, סבב מאה שלושים וארבע): פיצול שרתים (split-brain). ארבעה שחקנים; שרת הבית נופל רק אצל שניים מהם,
והם עוברים לשרת החלופי בזמן ששניים נשארים בבית. כל צד מתקדם בנפרד; כשהבית חוזר אצל השניים כולם מסכימים על נרות,
נקודות ושלב, בלי כפל או אובדן נקודות, וגם אחרי רענון. שימוש: python3 tools/regress_net40.py"""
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
        home0=await E(A,"__dbg.home()")
        # פיצול: שרת הבית נופל רק אצל C ו-D (הם עוברים לשרת החלופי); A ו-B נשארים בבית
        for pg in (C,D):await E(pg,"window.__mockDownUrls=%s;window.__mockDrop()"%__import__('json').dumps([URLS[home0]]))
        okf=await until(C,"__dbg.net()&&__dbg.bi()!==%d"%home0,60000) and await until(D,"__dbg.net()&&__dbg.bi()!==%d"%home0,60000)
        check('דניאל וסבתא עברו לשרת חלופי ומחוברים',okf,(await E(C,"[__dbg.net(),__dbg.bi()]"),await E(D,"[__dbg.net(),__dbg.bi()]")))
        check('אמא ונועה נשארו בשרת הבית',await E(A,"__dbg.bi()")==home0 and await E(B,"__dbg.bi()")==home0)
        await E(A,"__dbg.solveN(1)");await E(B,"__dbg.solveN(2)");await E(C,"__dbg.solveN(3)");await E(D,"__dbg.solveN(4)")
        await A.wait_for_timeout(4000)
        pts={k:await E(v,"__dbg.me().pts") for k,v in pgs.items()}
        check('כל אחד צבר נקודות בצד שלו',all(p>0 for p in pts.values()),pts)
        await E(A,"__dbg.setPhase('donut')")
        await A.wait_for_timeout(3000)
        # החזרה: הבית חוזר אצל C ו-D
        for pg in (C,D):await E(pg,"window.__mockDownUrls=[]")
        await A.wait_for_timeout(30000)
        async def snap(pg):
            return await E(pg,"JSON.stringify([Object.values(__dbg.candles()).map(function(x){return x||'-'}).join(''),__dbg.phase(),['%s','%s','%s','%s'].map(function(i){return __dbg.eff(i)})])"%(ids['A'],ids['B'],ids['C'],ids['D']))
        ok=False
        for _ in range(12):
            sn={k:await snap(v) for k,v in pgs.items()}
            if len(set(sn.values()))==1:ok=True;break
            await A.wait_for_timeout(5000)
        check('אחרי חזרת הבית כל הדפים מסכימים על נרות, שלב ונקודות',ok,sn)
        now_pts={k:await E(v,"__dbg.me().pts") for k,v in pgs.items()}
        check('הנקודות לא הוכפלו ולא אבדו',now_pts==pts,(now_pts,pts))
        check('כל ארבעת הנרות דולקים אצל כולם',all([await E(v,"Object.values(__dbg.candles()).filter(Boolean).length")==4 for v in pgs.values()]))
        check('כולם רואים 4 חברים',all([await E(v,"__dbg.members('r').length+__dbg.members('b').length")==4 for v in pgs.values()]))
        await C.reload(timeout=180000);await C.wait_for_function("window.__dbg&&__dbg.started()",timeout=90000);await C.wait_for_timeout(5000)
        check('אחרי רענון: דניאל שומר נקודות וחידה',await E(C,"__dbg.me().pts")==pts['C'] and await E(C,"__dbg.solved().join()")=='3',(await E(C,"__dbg.me().pts"),pts['C']))
        check('אחרי רענון: דניאל רואה את הנרות של כולם והשלב',await E(C,"Object.values(__dbg.candles()).filter(Boolean).length")==4 and await E(C,"__dbg.phase()")=='donut')
'''
_src=_head+_body+_tail
_g={'__file__':os.path.join(REPO,'tools','regress_net40.py'),'__name__':'__main__'}
exec(compile(_src,'regress_net40_exec','exec'),_g)
