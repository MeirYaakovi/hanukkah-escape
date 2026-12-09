#!/usr/bin/env python3
"""בדיקות רשת, חלק כ״א (צייד #3, סבב תשעה-עשר): "יצירת קבוצה" בשם וסיסמה של קבוצה קיימת כששרת ציבורי איטי (ההודעה השמורה מגיעה אחרי 3.5 שניות)
לא מקימה קבוצה חדשה על הישנה ולא מאפסת את ההתקדמות של כולם. משתמש במעטפת של regress_multi.py. שימוש: python3 tools/regress_net19.py"""
import os,sys,json
REPO=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
_s=open(os.path.join(REPO,'tools','regress_multi.py'),encoding='utf8').read()
_head=_s[:_s.index('        # ---- 1)')]
_tail=_s[_s.index("        check('אין שגיאות JS'"):]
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
exec(compile(_src,'regress_net19_exec','exec'),_g)
