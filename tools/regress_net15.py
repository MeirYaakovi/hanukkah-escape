#!/usr/bin/env python3
"""בדיקות רשת, חלק ט״ז (צייד #3, סבב תשעה-עשר): שני אנשים עם אותו שם וסיסמאות שונות כשהרשומה השמורה של בעל השם מגיעה באיחור (שרת איטי).
המתחזה לא דורס את הסיסמה של בעל החשבון: הרשומה המקורית משוחזרת, והוא מנותק עם הודעה. שימוש: python3 tools/regress_net15.py"""
import os
REPO=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
_s=open(os.path.join(REPO,'tools','regress_multi.py'),encoding='utf8').read()
_head=_s[:_s.index('        # ---- 1)')]
_tail=_s[_s.index("        check('אין שגיאות JS'"):]
_body='''
        A=await mk('A','#host');await login(A,'אמא','pw-a',True,3)
        idA=await E(A,"__dbg.me().id");PA=await E(A,"__dbg.P()");bix=await E(A,"__dbg.bi()")
        top=PA+'/s/p/'+idA
        await A.wait_for_timeout(1500)
        orig=ret[URLS[bix]].get(top);check('רשומת בעל השם נשמרה בשרת',bool(orig))
        phA=json.loads(orig)['ph']
        B=await mk('B')
        await B.click('#g1') if False else None
        await B.fill('#gn','משפחה');await B.fill('#gp','test-pass-1');await B.click('#g1')
        await B.wait_for_function("document.getElementById('step2').style.display===''",timeout=90000)
        await B.wait_for_timeout(3000)
        await B.fill('#nm','אמא');await B.fill('#up','zzz-wrong')
        await E(B,"(()=>{window.__deliver(%s,'');document.getElementById('go').click();})()"%json.dumps(top))
        await B.wait_for_function("document.getElementById('step2').style.display===''&&document.getElementById('umsg').textContent.indexOf('תפוס')>=0",timeout=30000)
        check('אחרי הניתוק מוצגת הודעה בעברית במסך הכניסה',not await E(B,"__dbg.started()"))
        await A.wait_for_timeout(1500)
        cur=json.loads(ret[URLS[bix]].get(top))
        check('הסיסמה של בעל השם שוחזרה בשרת',cur['ph']==phA,cur['ph'])
        check('בעל השם נשאר מחובר',await E(A,"__dbg.started()"))
        await B.fill('#nm','אמא');await B.fill('#up','pw-a');await B.click('#go')
        ok=await until(B,"__dbg.started()",15000);check('בעל השם נכנס מהמכשיר השני עם הסיסמה הנכונה',ok)
'''
_src=_head+_body+_tail
_g={'__file__':os.path.join(REPO,'tools','regress_net15.py'),'__name__':'__main__'}
exec(compile(_src,'regress_net15_exec','exec'),_g)
