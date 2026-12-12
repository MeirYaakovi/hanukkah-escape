#!/usr/bin/env python3
"""בדיקות רשת, חלק לז (צייד #3, סבב מאה ושבע): הודעה שמורה ישנה של שחקן (חותמת seen קטנה ופחות נקודות), שמגיעה מהשרת באיחור אחרי הרשומה החדשה שלו
(למשל אחרי חזרה לשרת הבית), לא דורסת את הרשומה החדשה אצל המכשירים האחרים. רשומה חדשה יותר, ורשומה עם סיסמה אחרת (התחזות), כן עוברות.
שימוש: python3 tools/regress_net37.py"""
import os
REPO=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
_s=open(os.path.join(REPO,'tools','regress_multi.py'),encoding='utf8').read()
_head=_s[:_s.index('        # ---- 1)')]
_tail=_s[_s.index("        check('אין שגיאות JS'"):]
_body='''
        import json
        A=await mk('A','#host');await login(A,'אמא','pw-a',True,3)
        B=await mk('B');await login(B,'נועה','pw-b',False,5)
        idB=await E(B,"__dbg.me().id")
        await A.wait_for_timeout(2500)
        await E(B,"(function(m){m.pts+=30;m.inv=m.inv||{};m.inv.fp=(m.inv.fp||0)+30;m.fr=15000;__dbg.save();})(__dbg.me());1")
        q=await E(B,"__dbg.me().pts")
        check('אמא רואה את הנקודות החדשות של נועה',await until(A,"__dbg.playerPts('%s')==%d"%(idB,q),20000),await E(A,"__dbg.playerPts('%s')"%idB))
        rec=await E(A,"__dbg.rec('%s')"%idB)
        P=await E(A,"__dbg.P()")
        async def deliver(o):
            await E(A,"window.__deliver(%s,%s);1"%(json.dumps(P+'/s/p/'+idB),json.dumps(json.dumps(o))))
        old=dict(rec);old['seen']=rec['seen']-60000;old['pts']=rec['pts']-30;old['fr']=None
        await deliver(old);await A.wait_for_timeout(500)
        check('רשומה שמורה ישנה (seen ו-pts קטנים) לא דורסת',await E(A,"__dbg.playerPts('%s')"%idB)==q,await E(A,"__dbg.playerPts('%s')"%idB))
        new=dict(rec);new['seen']=rec['seen']+5000;new['pts']=rec['pts']+10
        await deliver(new);await A.wait_for_timeout(500)
        check('רשומה חדשה יותר מתקבלת',await E(A,"__dbg.playerPts('%s')"%idB)==q+10)
        imp=dict(rec);imp['seen']=rec['seen']-60000;imp['pts']=0;imp['ph']='other-hash'
        await deliver(imp);await A.wait_for_timeout(500)
        check('רשומה עם סיסמה אחרת (התחזות) עוברת',await E(A,"__dbg.playerPts('%s')"%idB)==0)
'''
_src=_head+_body+_tail
_g={'__file__':os.path.join(REPO,'tools','regress_net37.py'),'__name__':'__main__'}
exec(compile(_src,'regress_net37_exec','exec'),_g)
