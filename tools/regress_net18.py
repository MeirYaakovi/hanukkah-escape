#!/usr/bin/env python3
"""בדיקות רשת, חלק יט (צייד #3, סבב שמונה-עשר): אווטאר של חבר שנמצא בקומה אחרת (מרתף, קומה שנייה) מצויר בגובה הרצפה שלו
ולא בגובה 0 (אחרת הוא צף מעל התקרה / שקוע ברצפה ולא נראה). רץ עם כל האגפים. שימוש: python3 tools/regress_net18.py"""
import os
REPO=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
_s=open(os.path.join(REPO,'tools','regress_multi.py'),encoding='utf8').read()
_head=_s[:_s.index('        # ---- 1)')]
_head=_head.replace("s=re.sub(r'<script src=\"wings/[^\"]+\"></script>','',s)",'pass')  # עם האגפים: צריך חדרים בקומות אחרות
_head=_head.replace('window.__dbg={','window.__dbg={avy:function(id){return avatars[id]?avatars[id].g.position.y:null;},gy:function(x,z){return groundY(x,z);},',1)
_tail=_s[_s.index("        check('אין שגיאות JS'"):]
_body='''
        A=await mk('A','#host');await login(A,'אמא','pw-a',True,3)
        B=await mk('B');await login(B,'נועה','pw-b',False,5)
        idB=await E(B,"__dbg.me().id")
        for (x,z,nm,lo,hi) in ((0.0,19.5,'מרתף',-3.8,-3.4),(-7.0,-19.0,'קומה שנייה',3.4,3.8)):
            await E(A,"__dbg.move(%s,%s)"%(x,z));await E(B,"__dbg.move(%s,%s)"%(x+1,z+1))
            ok=await until(A,"__dbg.av().indexOf('%s')>=0"%idB,20000);await until(A,"Math.abs(__dbg.avy('%s')-__dbg.gy(%s,%s))<0.1"%(idB,x+1,z+1),20000)
            y=await E(A,"__dbg.avy('%s')"%idB);gy=await E(A,"__dbg.gy(%s,%s)"%(x+1,z+1))
            check('חבר ב'+nm+' נראה ומצויר בגובה הרצפה',ok and y is not None and lo<=y<=hi,(ok,y,gy))
'''
_src=_head+_body+_tail
_g={'__file__':os.path.join(REPO,'tools','regress_net18.py'),'__name__':'__main__'}
exec(compile(_src,'regress_net18_exec','exec'),_g)
