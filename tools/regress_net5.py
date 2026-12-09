#!/usr/bin/env python3
"""בדיקות רשת, חלק ו (צייד #3, סבב שביעי): המסך המשותף (טלוויזיה) לא מציג הודעות צ'אט סודיות של צוות (גם לא הודעה מזויפת/רמז מטעה), אבל מציג הודעות פומביות.
משתמש במעטפת של regress_multi.py. שימוש: python3 tools/regress_net5.py"""
import os
REPO=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
_s=open(os.path.join(REPO,'tools','regress_multi.py'),encoding='utf8').read()
_head=_s[:_s.index('        # ---- 1)')]
_tail=_s[_s.index("        check('אין שגיאות JS'"):]
_body='''
        A=await mk('A','#host');await login(A,'אמא','pw-a',True,3)
        B=await mk('B');await login(B,'נועה','pw-b',False,5)
        S=await mk('S','#stage');await S.fill('#gn','משפחה');await S.fill('#gp','test-pass-1');await S.click('#g1')
        await S.wait_for_function("document.getElementById('intro').style.display==='none'",timeout=90000);await S.wait_for_timeout(2500)
        await E(A,"__dbg.sendChat('סוד-צוות-xyz',true)")
        await A.wait_for_timeout(1000)
        await E(A,"__dbg.sendChat('פומבי-abc',false)")
        await until(S,"document.body.innerText.indexOf('פומבי-abc')>=0",15000);await S.wait_for_timeout(1000)
        txt=await E(S,"document.body.innerText+' '+document.body.textContent")
        check('המסך המשותף מציג הודעה פומבית',('פומבי-abc' in txt),txt[-200:])
        check('המסך המשותף לא מציג הודעה סודית לצוות',('סוד-צוות-xyz' not in txt))
'''
_src=_head+_body+_tail
_src=_src.replace('HOOK=("window.__dbg={','HOOK=("window.__dbg={sendChat:function(m,tm){chatTeam=!!tm;$(\'chatIn\').value=m;lastChat=0;sendChat();chatTeam=false;},',1)
_g={'__file__':os.path.join(REPO,'tools','regress_net5.py'),'__name__':'__main__'}
exec(compile(_src,'regress_net5_exec','exec'),_g)
