#!/usr/bin/env python3
"""בדיקות רשת, חלק ד (צייד #3, סבב רביעי): כלי מתייוון בזמן ניתוק לא נצרכים, שרת קבוצה איטי בחזרה מרענון לא מפצל מהקבוצה, אווטאר רפאים נעלם.
משתמש במעטפת של regress_multi.py. שימוש: python3 tools/regress_net3.py"""
import os,sys,json
REPO=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
_s=open(os.path.join(REPO,'tools','regress_multi.py'),encoding='utf8').read()
_head=_s[:_s.index('        # ---- 1)')]
_tail=_s[_s.index("        check('אין שגיאות JS'"):]
_head=_head.replace("pgx=src['page'];conn[pgx]=url","pgx=src['page'];conn[pgx]=url\n                await asyncio.sleep(SLOW.get(url,0))",1)
_body='''
        A=await mk('A','#host');await login(A,'אמא','pw-a',True,3)
        B=await mk('B');await login(B,'נועה','pw-b',False,5)
        idA=await E(A,"__dbg.me().id");idB=await E(B,"__dbg.me().id");Pk=await E(A,"__dbg.P()")
        await A.wait_for_timeout(2000)
        # ---- 1) כלי המתייוון בזמן ניתוק: לא נצרכים ולא מדווחים הצלחה
        check('הפכנו למתייוון לצורך הבדיקה',await E(A,"__dbg.mkTraitor()"))
        await E(A,"document.getElementById('tkb').click()")
        tkb=lambda txt:E(A,"(function(t){var b=[].slice.call(document.querySelectorAll('#tkList button')).filter(function(x){return x.textContent.indexOf(t)>=0;})[0];b.click();return 1;})(%s)"%json.dumps(txt))
        await E(A,"__dbg.netSet(false)")
        await tkb('הבהוב')
        check('הבהוב בזמן ניתוק לא נצרך',await E(A,"__dbg.tk().flick")==2,await E(A,"__dbg.tk().flick"))
        check('הודעה על חוסר חיבור במקום הצלחה',('אין חיבור' in await E(A,"document.getElementById('tkMsg').textContent")),await E(A,"document.getElementById('tkMsg').textContent"))
        await tkb('צעדי רפאים');await tkb('התראת שווא')
        check('צעדי רפאים והתראת שווא בזמן ניתוק לא נצרכים',await E(A,"[__dbg.tk().steps,__dbg.tk().fake]")==[2,2],await E(A,"[__dbg.tk().steps,__dbg.tk().fake]"))
        await E(A,"document.getElementById('sab').click()")
        check('חבלה בחשמל בזמן ניתוק לא נצרכת',await E(A,"__dbg.me().sab")==2,await E(A,"__dbg.me().sab"))
        await E(A,"__dbg.netSet(true)")
        await tkb('הבהוב')
        check('אחרי חזרת החיבור אותה פעולה עובדת (ולא נחסמה בקירור)',await E(A,"__dbg.tk().flick")==1,await E(A,"__dbg.tk().flick"))
        await E(A,"document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'))")
        await E(A,"document.getElementById('sab').click()")
        check('חבלה בחשמל בחיבור תקין נצרכת',await E(A,"__dbg.me().sab")==1,await E(A,"__dbg.me().sab"))
        # ---- 2) חזרה מרענון כשהשרת של הקבוצה איטי (ההודעות השמורות מגיעות אחרי 3.5 שניות): נשארים בשרת הקבוצה
        await E(A,"__dbg.solveN(3)");await A.wait_for_timeout(1200)
        SLOW[URLS[0]]=3.5
        check('לפני הרענון: שרת הקבוצה הוא הראשון',await E(A,"__dbg.home()")==0,await E(A,"__dbg.home()"))
        await A.reload(wait_until='commit',timeout=120000);ok=await until(A,"window.__dbg&&__dbg.started()",120000)
        check('רענון עם שרת איטי: נכנסים לקבוצה',ok)
        check('רענון עם שרת איטי: נשארים בשרת הקבוצה ולא קופצים לשרת ריק',await E(A,"__dbg.home()")==0,await E(A,"__dbg.home()"))
        check('רענון עם שרת איטי: ההתקדמות נשמרה',await E(A,"__dbg.solved().join()")=='3',await E(A,"__dbg.solved().join()"))
        await A.wait_for_timeout(5000)
        check('רענון עם שרת איטי: רואים את נועה בקבוצה',idB in await E(A,"__dbg.members('r').concat(__dbg.members('b'))"),await E(A,"__dbg.members('r').concat(__dbg.members('b'))"))
        SLOW.clear()
        # ---- 3) אווטאר רפאים: שחקן שסוגר את הדף נעלם אצל האחרים
        await E(A,"__dbg.move(0.5,0.5)");await E(B,"__dbg.move(1.0,1.0)");await A.wait_for_timeout(3000)
        check('נועה נראית בחדר לפני שסגרה',idB in await E(A,"__dbg.av()"),await E(A,"__dbg.av()"))
        await B.context.close();pages.remove(B)
        check('אחרי סגירת הדף האווטאר נעלם תוך 12 שניות',await until(A,"__dbg.av().indexOf('%s')<0&&__dbg.pos().indexOf('%s')<0"%(idB,idB),12000),(await E(A,"__dbg.av()"),await E(A,"__dbg.pos()")))
'''
_src="SLOW={}\n"+_head+_body+_tail
_g={'__file__':os.path.join(REPO,'tools','regress_net3.py'),'__name__':'__main__'}
_src=_src.replace('HOOK=("window.__dbg={me:function(){return me;},','HOOK=("window.__dbg={me:function(){return me;},mkTraitor:function(){var s=\'tsalt\',o={salt:s};o[\'th\'+teamOf(me.id)]=h32(me.id+s);cfg=Object.assign({},cfg,o);dirty=true;return iAmTraitor();},netSet:function(v){netOK=v;},tk:function(){return me.tk;},',1)
exec(compile(_src,'regress_net3_exec','exec'),_g)
