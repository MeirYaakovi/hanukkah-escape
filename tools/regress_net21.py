#!/usr/bin/env python3
"""בדיקות רשת, חלק כ״ב (צייד #3, סבב עשרים ושלוש): שחקן שנכנס (או מתרענן) בשלב החשיפה לפני שההצבעה השמורה שלו הגיעה מהשרת
לא מקבל "אין בונוס" קבוע; החשיפה ממתינה ומחשבת מחדש כשההצבעה מגיעה. שימוש: python3 tools/regress_net21.py"""
import os
REPO=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
_s=open(os.path.join(REPO,'tools','regress_multi.py'),encoding='utf8').read()
_head=_s[:_s.index('        # ---- 1)')]
_head=_head.replace('window.__dbg={','''window.__dbg={votes:function(){return votes;},setCA:function(){connectedAt=Date.now();},rev:function(){revealBody();},fp:function(i,s){writeCfg({salt:s,thr:h32(i+s),thb:h32(i+s)});},''',1)
_tail=_s[_s.index("        check('אין שגיאות JS'"):]
_body='''
        A=await mk('A','#host');await login(A,'אמא','pw-a',True,3)
        B=await mk('B');await login(B,'נועה','pw-b',False,5)
        idB=await E(B,"__dbg.me().id");await B.wait_for_timeout(2000)
        await E(A,"__dbg.fp('%s','slt')"%idB);await B.wait_for_timeout(1500)
        check('נועה היא המתייוון של הקבוצה שלה',await E(B,"__dbg.traitor(__dbg.team('%s'))"%idB)==idB,await E(B,"__dbg.th()"))
        await E(B,"__dbg.vote('%s')"%idB);await B.wait_for_timeout(1000)
        base=await E(B,"__dbg.me().pts")
        await E(A,"__dbg.setPhase('reveal')");await until(B,"__dbg.phase()==='reveal'",15000);await B.wait_for_timeout(5500)
        await E(B,"(function(){var m=__dbg.me();m.bonus=false;m.pts=%d;m.inv.fp=0;})()"%base)
        # מדמים רענון בשלב החשיפה: החיבור טרי וההצבעה השמורה עוד לא הגיעה
        await E(B,"(function(){var v=__dbg.votes();window.__sv=v[%s];delete v[%s];__dbg.setCA();})()"%(repr(idB),repr(idB)))
        await E(B,"__dbg.me().bonus=false;document.getElementById('reveal').classList.add('open');__dbg.rev()")
        check('חשיפה לפני שההצבעה הגיעה: לא נקבע "אין בונוס" קבוע',await E(B,"__dbg.me().bonus")==False,await E(B,"__dbg.me().bonus"))
        await E(B,"__dbg.votes()[%s]=window.__sv"%repr(idB))
        ok=await until(B,"__dbg.me().bonus===true",9000)
        check('אחרי שההצבעה הגיעה החשיפה מחושבת מחדש וניתן בונוס',ok and await E(B,"__dbg.me().pts")==base+150,(await E(B,"__dbg.me().bonus"),await E(B,"__dbg.me().pts"),base))
        # מי שלא הצביע כלל מקבל "אין בונוס" רק אחרי ההמתנה
        await E(B,"(function(){delete __dbg.votes()[%s];var m=__dbg.me();m.bonus=false;m.pts-=150;m.inv.fp=0;__dbg.setCA();__dbg.rev();})()"%repr(idB))
        ok=await until(B,"__dbg.me().bonus===true",9000)
        check('מי שלא הצביע: אחרי ההמתנה נסגר בלי בונוס',ok and await E(B,"__dbg.me().pts")==base,(await E(B,"__dbg.me().pts"),base))
'''
_src=_head+_body+_tail
_g={'__file__':os.path.join(REPO,'tools','regress_net21.py'),'__name__':'__main__'}
exec(compile(_src,'regress_net21_exec','exec'),_g)
