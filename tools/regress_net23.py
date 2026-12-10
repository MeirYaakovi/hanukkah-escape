#!/usr/bin/env python3
"""בדיקות רשת, חלק כג (צייד #3, סבב ארבעים): כפתורי כלי המתייוון של האגפים (עטלפים) בזמן ניתוק לא נצרכים ולא נשלחים לריק.
משתמש במעטפת של regress_multi.py. שימוש: python3 tools/regress_net23.py"""
import os,sys,json
REPO=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
_s=open(os.path.join(REPO,'tools','regress_multi.py'),encoding='utf8').read()
_head=_s[:_s.index('        # ---- 1)')]
_head=_head.replace("s=re.sub(r'<script src=\"wings/[^\"]+\"></script>','',s)","s=re.sub(r'<script src=\"wings/(?!wing_r3[35]_roles)[^\"]+\"></script>','',s)",1)
assert 'wing_r3[35]' in _head
_tail=_s[_s.index("        check('אין שגיאות JS'"):]
_body='''
        A=await mk('A','#host');await login(A,'אמא','pw-a',True,3)
        B=await mk('B');await login(B,'נועה','pw-b',False,5)
        await A.wait_for_timeout(2000)
        check('הפכנו למתייוון לצורך הבדיקה',await E(A,"__dbg.mkTraitor()"))
        await E(A,"document.getElementById('tkb').click()")
        await A.wait_for_timeout(300)
        bat=lambda:E(A,"(function(){var b=[].slice.call(document.querySelectorAll('#tkRoles35 button')).filter(function(x){return x.textContent.indexOf('עטלפים')>=0;})[0];if(!b)return -1;b.click();return 1;})()")
        n0=await E(A,"__dbg.tk().r35bats")
        check('כפתורי עטלפים של ריצה 33 ו-35 מוצגים שניהם (אין התנגשות מזהים)',await E(A,"document.querySelectorAll('#tkRoles33 button').length")>=1 and await E(A,"document.querySelectorAll('#tkRoles35 button').length")>=1)
        await E(A,"__dbg.netSet(false)")
        check('כפתור עטלפים קיים',await bat()==1)
        check('עטלפים בזמן ניתוק לא נצרכים (אחרת האירוע אבד והכלי נשרף)',await E(A,"__dbg.tk().r35bats")==n0,await E(A,"__dbg.tk().r35bats"))
        await E(A,"__dbg.netSet(true)")
        await bat()
        check('אחרי חזרת החיבור עטלפים נשלחים ונצרכים',await E(A,"__dbg.tk().r35bats")==n0-1,await E(A,"__dbg.tk().r35bats"))
'''
_src=_head+_body+_tail
_g={'__file__':os.path.join(REPO,'tools','regress_net23.py'),'__name__':'__main__'}
_src=_src.replace('HOOK=("window.__dbg={me:function(){return me;},','HOOK=("window.__dbg={me:function(){return me;},mkTraitor:function(){var s=\'tsalt\',o={salt:s};o[\'th\'+teamOf(me.id)]=h32(me.id+s);cfg=Object.assign({},cfg,o);dirty=true;return iAmTraitor();},netSet:function(v){netOK=v;},tk:function(){return me.tk;},',1)
exec(compile(_src,'regress_net23_exec','exec'),_g)
