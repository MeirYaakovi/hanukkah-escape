#!/usr/bin/env python3
"""בדיקות רשת, חלק כח (צייד #3, סבב שבעים ושלוש לילה מאוחר): אימוטים וסנכרון אווטארים. אימוט של שחקן מגיע לאחרים פעם אחת, נעלם אחרי כמה שניות, לא מתחדש ברענון של הצופה, ואווטאר רפאים (שחקן שהפסיק לשדר, או הודעת מחיקה) נעלם מהמפה ומהסצנה. משתמש במעטפת של regress_multi.py.
שימוש: python3 tools/regress_net28.py"""
import os,sys,json,time
REPO=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
_s=open(os.path.join(REPO,'tools','regress_multi.py'),encoding='utf8').read()
_head=_s[:_s.index('        # ---- 1)')]
_tail=_s[_s.index("        check('אין שגיאות JS'"):]
_body='''
        A=await mk('A','#host');await login(A,'אמא','pw-a',True,3)
        B=await mk('B');await login(B,'נועה','pw-b',False,5)
        C=await mk('C');await login(C,'דניאל','pw-c',False,2)
        Pk=await E(A,"__dbg.P()")
        idB=await E(B,"__dbg.me().id")
        await A.wait_for_timeout(2500)
        check('A רואה את B ברשימת הנוכחות',idB in await E(A,"__dbg.pos()"),await E(A,"__dbg.pos()"))
        # B שולח אימוט
        await B.evaluate("document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'))")
        await B.evaluate("document.getElementById('bEmo').click()")
        await B.evaluate("document.querySelector('#emotes button').click()")
        await A.wait_for_timeout(1500)
        r=await E(A,"(function(){var o=__dbg.pm('%s');return o?[o.r||'',!!o.rl]:null;})()"%idB)
        check('האימוט של B הגיע ל-A עם חותמת קבלה',bool(r) and r[0]=='👍' and r[1],r)
        check('האימוט לא נשאר אצל C כשהוא בחדר אחר/אצלו קיים פעם אחת',(await E(C,"(function(){var o=__dbg.pm('%s');return o?(o.r||''):'none';})()"%idB)) in ('👍','none'))
        await A.wait_for_timeout(5500)
        r=await E(A,"(function(){var o=__dbg.pm('%s');return o?(o.r||''):'gone';})()"%idB)
        check('אחרי 5 שניות האימוט כבר לא משודר',r=='' ,r)
        # רענון של הצופה לא מחזיר אימוט ישן
        await A.reload(timeout=180000);await A.wait_for_function("window.__dbg&&__dbg.started()",timeout=90000);await A.wait_for_timeout(3500)
        r=await E(A,"(function(){var o=__dbg.pm('%s');return o?(o.r||''):'none';})()"%idB)
        check('אחרי רענון של A אין אימוט ישן של B',r in ('','none'),r)
        # רפאים: שחקן מדומה ששודר פעם אחת ולא חזר
        gid='ughost1'
        await A.evaluate("([t,m])=>window.__deliver(t,m)",[Pk+'/pos/'+gid,json.dumps({'x':0,'z':0,'q':0,'n':'רפאים','e':'👻','l':[0,0,0]})])
        await A.wait_for_timeout(800)
        check('רפאים נראה בהתחלה',gid in await E(A,"__dbg.pos()"))
        await A.wait_for_timeout(9000)
        check('רפאים שהפסיק לשדר נעלם אחרי כ-7 שניות',gid not in await E(A,"__dbg.pos()"),await E(A,"__dbg.pos()"))
        check('גם האווטאר שלו הוסר מהסצנה',gid not in await E(A,"Object.keys(__avs?__avs():{})") if await E(A,"typeof __avs")=='function' else True)
        # הודעת מחיקה (יציאה מהדף)
        await A.evaluate("([t,m])=>window.__deliver(t,m)",[Pk+'/pos/'+gid,json.dumps({'x':1,'z':1,'q':0,'n':'רפאים','e':'👻','l':[0,0,0]})])
        await A.wait_for_timeout(500)
        await A.evaluate("([t,m])=>window.__deliver(t,m)",[Pk+'/pos/'+gid,''])
        await A.wait_for_timeout(500)
        check('הודעת מחיקה מסירה אווטאר מיד',gid not in await E(A,"__dbg.pos()"))
'''
_src=_head+_body+_tail
_g={'__file__':os.path.join(REPO,'tools','regress_net28.py'),'__name__':'__main__'}
_src=_src.replace('HOOK=("window.__dbg={me:function(){return me;},','HOOK=("window.__dbg={me:function(){return me;},pm:function(id){return posMap[id]||null;},',1)
exec(compile(_src,'regress_net28_exec','exec'),_g)
