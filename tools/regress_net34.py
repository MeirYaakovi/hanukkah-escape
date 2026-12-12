#!/usr/bin/env python3
"""בדיקות רשת, חלק לד (צייד #3, סבב מאה ואחד): אותו שחקן בשני מכשירים בפינאלה. מכשיר אחד סיים את הסופגניות/הריצה בזמן שהמשחק במכשיר השני עוד רץ:
כשהמשחק במכשיר השני מסתיים הוא לא מוסיף שוב נקודות ולא דורס את התוצאה שנרשמה (קודם: נקודות כפולות ותוצאה שונה בין המכשירים).
שימוש: python3 tools/regress_net34.py"""
import os
REPO=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
_s=open(os.path.join(REPO,'tools','regress_multi.py'),encoding='utf8').read()
_head=_s[:_s.index('        # ---- 1)')]
_head=_head.replace('window.__dbg={','''window.__dbg={save:function(){saveMe();},addFin:function(n){addFinPts(n);},''',1)
_tail=_s[_s.index("        check('אין שגיאות JS'"):]
_body='''
        A=await mk('A','#host');await login(A,'אמא','pw-a',True,3)
        B=await mk('B');await login(B,'נועה','pw-b',False,5)
        B2=await mk('B2');await login(B2,'נועה','pw-b',False,5);await B2.wait_for_timeout(2500)
        base=await E(B,"__dbg.me().pts")
        # ---- סופגניות
        await E(A,"__dbg.setPhase('donut')")
        ok=await until(B2,"document.getElementById('fgame').classList.contains('open')&&document.querySelector('#fgb .go')",15000)
        check('מכשיר שני פתח את משחק הסופגניות',ok)
        await E(B2,"document.querySelector('#fgb .go').click()")
        await E(B,"(function(){var m=__dbg.me();m.fd=30;__dbg.addFin(60);__dbg.save();})()")
        ok=await until(B2,"__dbg.me().fd===30",15000)
        check('התוצאה ממכשיר אחד הגיעה לשני',ok,await E(B2,"[__dbg.me().fd,__dbg.me().pts]"))
        await E(B2,"(function(){var d=document.querySelector('#fgb button.go');for(var i=0;i<50;i++)d.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,cancelable:true}));})()")
        ok=await until(B2,"/כבר נרשמה/.test(document.getElementById('fgb').textContent)",40000)
        check('בסיום המשחק במכשיר השני מוצגת התוצאה שנרשמה קודם',ok,await E(B2,"document.getElementById('fgb').textContent"))
        await B2.wait_for_timeout(1500)
        p2=await E(B2,"__dbg.me().pts");f2=await E(B2,"__dbg.me().fd");p1=await E(B,"__dbg.me().pts");f1=await E(B,"__dbg.me().fd")
        check('סופגניות: אין נקודות כפולות ואין דריסת תוצאה בשני המכשירים',p2==base+60 and p1==base+60 and f1==30 and f2==30,(base,p1,p2,f1,f2))
        # ---- ריצה
        await E(A,"__dbg.setPhase('run')")
        ok=await until(B2,"document.getElementById('fgame').classList.contains('open')&&document.querySelector('#fgb .go')",15000)
        await E(B2,"document.querySelector('#fgb .go').click()")
        ok=await until(B2,"document.querySelectorAll('#fgb button.go').length>=2&&/מ׳/.test(document.getElementById('fgb').textContent)",15000)
        check('מכשיר שני התחיל לרוץ',ok,await E(B2,"document.getElementById('fgb').textContent"))
        await E(B,"(function(){var m=__dbg.me();m.fr=9000;__dbg.addFin(100);__dbg.save();})()")
        ok=await until(B2,"__dbg.me().fr===9000",15000)
        check('זמן הריצה ממכשיר אחד הגיע לשני',ok)
        await E(B2,"(function(){var b=document.querySelectorAll('#fgb button.go');for(var i=0;i<90;i++)b[i%2].dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,cancelable:true}));})()")
        await B2.wait_for_timeout(2000)
        p2=await E(B2,"__dbg.me().pts");r2=await E(B2,"__dbg.me().fr");p1=await E(B,"__dbg.me().pts");r1=await E(B,"__dbg.me().fr")
        check('ריצה: אין נקודות כפולות ואין דריסת זמן בשני המכשירים',p2==base+160 and p1==base+160 and r1==9000 and r2==9000,(base,p1,p2,r1,r2))
'''
_src=_head+_body+_tail
_g={'__file__':os.path.join(REPO,'tools','regress_net34.py'),'__name__':'__main__'}
exec(compile(_src,'regress_net34_exec','exec'),_g)
