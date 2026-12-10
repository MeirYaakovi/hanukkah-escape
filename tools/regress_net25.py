#!/usr/bin/env python3
"""בדיקות רשת, חלק כה (צייד #3, סבב ארבעים ושבע): כפתורי אירועי המארח של האגפים (זיקוקים) בזמן ניתוק לא נשלחים לריק ולא מציגים "נשלח ✓".
משתמש במעטפת של regress_multi.py. שימוש: python3 tools/regress_net25.py"""
import os,sys,json
REPO=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
_s=open(os.path.join(REPO,'tools','regress_multi.py'),encoding='utf8').read()
_head=_s[:_s.index('        # ---- 1)')]
_head=_head.replace("s=re.sub(r'<script src=\"wings/[^\"]+\"></script>','',s)","s=re.sub(r'<script src=\"wings/(?!wing_r3[358]_roles)[^\"]+\"></script>','',s)",1)
assert 'wing_r3[358]' in _head
_tail=_s[_s.index("        check('אין שגיאות JS'"):]
_body='''
        A=await mk('A','#host');await login(A,'אמא','pw-a',True,3)
        B=await mk('B');await login(B,'נועה','pw-b',False,5)
        await A.wait_for_timeout(2000)
        await E(A,"document.getElementById('bHost').click()")
        await A.wait_for_timeout(500)
        fw=lambda:E(A,"(function(){var b=[].slice.call(document.querySelectorAll('#hostRoles38 button')).filter(function(x){return x.textContent.indexOf('זיקוקי')>=0;})[0];if(!b)return -1;b.click();return 1;})()")
        nfw=lambda pg:E(pg,"document.querySelectorAll('div[style*=\\"z-index: 62\\"]').length")
        await E(A,"__dbg.netSet(false)")
        check('כפתור זיקוקים קיים אצל המארח',await fw()==1)
        await A.wait_for_timeout(300)
        check('בניתוק אין זיקוקים אצל המארח (לא נשלחו לאחרים)',await nfw(A)==0,await nfw(A))
        check('בניתוק מוצגת הודעת אין חיבור ולא נשלח ✓',('אין חיבור' in await E(A,"document.getElementById('hostMsg').textContent")) and ('✓' not in await E(A,"document.getElementById('hostRoles38').textContent")),await E(A,"document.getElementById('hostMsg').textContent"))
        await E(A,"__dbg.netSet(true)")
        await fw();await A.wait_for_timeout(400)
        check('אחרי חזרת החיבור הזיקוקים משוגרים',await nfw(A)==1,await nfw(A))
        await B.wait_for_timeout(1500)
        check('נועה רואה את הזיקוקים אחרי שהחיבור חזר',await nfw(B)==1,await nfw(B))
'''
_src=_head+_body+_tail
_g={'__file__':os.path.join(REPO,'tools','regress_net25.py'),'__name__':'__main__'}
_src=_src.replace('HOOK=("window.__dbg={me:function(){return me;},','HOOK=("window.__dbg={me:function(){return me;},mkTraitor:function(){var s=\'tsalt\',o={salt:s};o[\'th\'+teamOf(me.id)]=h32(me.id+s);cfg=Object.assign({},cfg,o);dirty=true;return iAmTraitor();},netSet:function(v){netOK=v;},tk:function(){return me.tk;},',1)
exec(compile(_src,'regress_net25_exec','exec'),_g)
