#!/usr/bin/env python3
<<<<<<< HEAD
"""בדיקות רשת, חלק כ״א (צייד #3, סבב תשעה-עשר): המסך המשותף (טלוויזיה) היה מנותק כשהמארח אפס את המשחק; כשהוא חוזר הוא לא מציג שחקנים,
נרות וצבעים ישנים של מי שנמחקו מהשרת באיפוס (הודעת מחיקה שמורה לא נשלחת מחדש בחיבור מחדש). שימוש: python3 tools/regress_net19.py"""
import os
=======
"""בדיקות רשת, חלק כ״א (צייד #3, סבב תשעה-עשר): "יצירת קבוצה" בשם וסיסמה של קבוצה קיימת כששרת ציבורי איטי (ההודעה השמורה מגיעה אחרי 3.5 שניות)
לא מקימה קבוצה חדשה על הישנה ולא מאפסת את ההתקדמות של כולם. משתמש במעטפת של regress_multi.py. שימוש: python3 tools/regress_net19.py"""
import os,sys,json
>>>>>>> b1f4dc5 (יצירת קבוצה בשם קיים בשרת איטי לא מחליפה את הקבוצה ולא מאפסת חברים (צייד #3 סבב 19))
REPO=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
_s=open(os.path.join(REPO,'tools','regress_multi.py'),encoding='utf8').read()
_head=_s[:_s.index('        # ---- 1)')]
_tail=_s[_s.index("        check('אין שגיאות JS'"):]
<<<<<<< HEAD
_body='''
        A=await mk('A','#host');await login(A,'אמא','pw-a',True,3)
        B=await mk('B');await login(B,'נועה','pw-b',False,5)
        C=await mk('C');await login(C,'דניאל','pw-c',False,1)
        A.on('dialog',lambda d:asyncio.ensure_future(d.accept()))
        S=await mk('S','#stage');await S.fill('#gn','משפחה');await S.fill('#gp','test-pass-1');await S.click('#g1')
        await S.wait_for_function("document.getElementById('intro').style.display==='none'",timeout=90000);await S.wait_for_timeout(2000)
        await E(C,"__dbg.solveN(5)");await C.wait_for_timeout(2000)
        check('הטלוויזיה רואה 3 שחקנים ונר של דניאל',await until(S,"__dbg.members('r').length+__dbg.members('b').length===3&&__dbg.candles()[5]!==null",8000),await E(S,"__dbg.candles()"))
        await C.context.close();pages.remove(C)
        await E(S,"window.__mockDown=true;window.__mockDrop()")
        check('הטלוויזיה מנותקת',await until(S,"!__dbg.net()",8000))
        await E(A,"document.getElementById('hostWipe').click()");await A.wait_for_timeout(3000)
        await E(S,"window.__mockDown=false")
        check('הטלוויזיה חזרה',await until(S,"__dbg.net()",40000))
        await S.wait_for_timeout(5000)
        n=await E(S,"__dbg.members('r').length+__dbg.members('b').length")
        check('בטלוויזיה אין שחקנים ישנים שנמחקו באיפוס',n<=2,n)
        check('בטלוויזיה אין נר ישן של דניאל',await E(S,"__dbg.candles()[5]") is None,await E(S,"__dbg.candles()"))
'''
_src=_head+_body+_tail
_g={'__file__':os.path.join(REPO,'tools','regress_net19.py'),'__name__':'__main__'}
=======
_head=_head.replace("pgx=src['page'];conn[pgx]=url","pgx=src['page'];conn[pgx]=url\n                await asyncio.sleep(SLOW.get(url,0))",1)
_body='''
        A=await mk('A','#host');await login(A,'אמא','pw-a',True,3)
        await E(A,"__dbg.solveN(3)");await A.wait_for_timeout(1500)
        ep0=await E(A,"__dbg.cfg().epoch");Pk=await E(A,"__dbg.P()")
        orig=ret[URLS[0]].get(Pk+'/s/cfg');check('הגדרות הקבוצה נשמרו בשרת',bool(orig))
        SLOW[URLS[0]]=3.5
        C=await mk('C')
        await C.click('#tNew');await C.fill('#gn','משפחה');await C.fill('#gp','test-pass-1');await C.click('#g1')
        await C.wait_for_timeout(9000)
        msg=await E(C,"document.getElementById('gmsg').textContent")
        check('יצירה בשם קבוצה קיים בשרת איטי: מוצגת הודעה שהקבוצה כבר קיימת',('כבר קיימת' in msg),msg)
        check('לא עברנו למסך הכניסה של קבוצה חדשה',await E(C,"document.getElementById('step2').style.display")=='none',await E(C,"document.getElementById('step2').style.display"))
        cur=ret[URLS[0]].get(Pk+'/s/cfg')
        check('הגדרות הקבוצה בשרת לא הוחלפו',json.loads(cur).get('epoch')==ep0,cur)
        check('ההתקדמות של אמא לא אופסה',await E(A,"__dbg.solved().join()")=='3' and await E(A,"__dbg.cfg().epoch")==ep0,(await E(A,"__dbg.solved().join()"),await E(A,"__dbg.cfg().epoch")))
'''
_src="SLOW={}\n"+_head+_body+_tail
_g={'__file__':os.path.join(REPO,'tools','regress_net19.py'),'__name__':'__main__','SLOW':{}}
>>>>>>> b1f4dc5 (יצירת קבוצה בשם קיים בשרת איטי לא מחליפה את הקבוצה ולא מאפסת חברים (צייד #3 סבב 19))
exec(compile(_src,'regress_net19_exec','exec'),_g)
