#!/usr/bin/env python3
"""בדיקות רשת, חלק י (צייד #3, סבב אחד-עשר): נוכחות כשהלשונית ברקע (נעילת מסך), יציאה מהדף מוחקת את האווטאר מיד,
וניתוק אינטרנט שהדפדפן מדווח עליו (אירוע offline/online): פרסומים שמורים ממתינים בתור ונשלחים מיד כשהרשת חוזרת.
שימוש: python3 tools/regress_net9.py"""
import os
REPO=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
_s=open(os.path.join(REPO,'tools','regress_multi.py'),encoding='utf8').read()
_head=_s[:_s.index('        # ---- 1)')]
_tail=_s[_s.index("        check('אין שגיאות JS'"):]
_body='''
        A=await mk('A','#host');await login(A,'אמא','pw-a',True,3)
        B=await mk('B');await login(B,'נועה','pw-b',False,5)
        idA=await E(A,"__dbg.me().id")
        await A.wait_for_timeout(2500)
        check('נועה רואה את אמא בנוכחות',idA in await E(B,"__dbg.pos()"),await E(B,"__dbg.pos()"))
        # לשונית ברקע: הלולאה הראשית נעצרת (כמו requestAnimationFrame בדפדפן אמיתי) ו-document.hidden אמת
        await E(A,"window.requestAnimationFrame=function(){return 0;};Object.defineProperty(document,'hidden',{get:function(){return true;},configurable:true});0")
        await A.wait_for_timeout(13000)
        check('שחקן עם לשונית ברקע (נעילת מסך) לא נעלם לאחרים אחרי 7 שניות',idA in await E(B,"__dbg.pos()"),await E(B,"__dbg.pos()"))
        # יציאה מהדף: האווטאר נעלם מיד, לא אחרי 7 שניות
        await E(A,"window.dispatchEvent(new Event('pagehide'));0")
        ok=await until(B,"__dbg.pos().length===0",3000)
        check('סגירת הדף מסירה את האווטאר מיד אצל החבר',ok,await E(B,"__dbg.pos()"))
        await A.wait_for_timeout(7000)
        check('אחרי סגירת הדף טיימר הרקע לא מחייה את האווטאר (רפאים)',await E(B,"__dbg.pos().length")==0,await E(B,"__dbg.pos()"))
        await E(A,"window.dispatchEvent(new Event('pageshow'));0")
        ok=await until(B,"__dbg.pos().length===1",6000)
        check('חזרה מ-bfcache (pageshow) מחזירה את הנוכחות',ok,await E(B,"__dbg.pos()"))
        # ניתוק אינטרנט: המארח משדר שלב בזמן ניתוק, והוא נשלח מיד כשהרשת חוזרת
        await E(A,"Object.defineProperty(document,'hidden',{get:function(){return false;},configurable:true});0")
        await E(A,"window.dispatchEvent(new Event('offline'));0")
        check('אירוע offline מסמן ניתוק מיד',await E(A,"__dbg.net()")==False,await E(A,"__dbg.net()"))
        await E(A,"__dbg.setPhase('vote')")
        await A.wait_for_timeout(1500)
        check('שלב שהוגדר בזמן ניתוק לא הגיע לאחרים עדיין',await E(B,"__dbg.phase()")!='vote',await E(B,"__dbg.phase()"))
        await E(A,"window.dispatchEvent(new Event('online'));0")
        ok=await until(A,"__dbg.net()",8000);check('אירוע online מחבר מחדש מיד',ok)
        ok=await until(B,"__dbg.phase()==='vote'",10000);check('השלב שנשמר בתור הגיע לחבר אחרי החזרה',ok,await E(B,"__dbg.phase()"))
'''
_src=_head+_body+_tail
_g={'__file__':os.path.join(REPO,'tools','regress_net9.py'),'__name__':'__main__'}
exec(compile(_src,'regress_net9_exec','exec'),_g)
