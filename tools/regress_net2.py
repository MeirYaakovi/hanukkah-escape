#!/usr/bin/env python3
"""בדיקות רשת, חלק ג (צייד #3, סבב שלישי): הודעה שמורה ישנה שמגיעה באיחור אחרי "אפס פינאלה", והצבעה של טלפון שהשעון בו מאחר.
משתמש במעטפת של regress_multi.py (שרת מדומה שמחזיר הד גם למפרסם). שימוש: python3 tools/regress_net2.py"""
import os,sys,json
REPO=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
_s=open(os.path.join(REPO,'tools','regress_multi.py'),encoding='utf8').read()
_head=_s[:_s.index('        # ---- 1)')]
_tail=_s[_s.index("        check('אין שגיאות JS'"):]
_body='''
        A=await mk('A','#host');await login(A,'אמא','pw-a',True,3)
        B=await mk('B');await login(B,'נועה','pw-b',False,5)
        C=await mk('C');await login(C,'דניאל','pw-c',False,2)
        idA=await E(A,"__dbg.me().id");idB=await E(B,"__dbg.me().id");idC=await E(C,"__dbg.me().id");Pk=await E(A,"__dbg.P()")
        await A.wait_for_timeout(2000)
        # ---- 1) שחקן שמסיים סופגניות, ואז המארח מאפס פינאלה, ואז הרשומה הישנה שלו מגיעה שוב (הודעה שמורה באיחור)
        pts0=await E(B,"__dbg.me().pts")
        await E(B,"(function(){var m=__dbg.me();m.fd=8;m.bonus=true;m.inv.fp=16;m.pts+=16;__dbg.save();})()");await B.wait_for_timeout(800)
        stale=ret[URLS[0]].get(Pk+'/s/p/'+idB)
        check('הרשומה הישנה נשמרה בשרת עם תוצאת סופגניות',bool(stale) and '"fd":8' in stale,(stale or '')[:80])
        await A.evaluate("document.getElementById('hostReset').click()");await B.wait_for_timeout(1500)
        r1=await E(B,"[__dbg.me().fd,__dbg.me().pts,__dbg.me().bonus]")
        check('אחרי איפוס פינאלה: השחקן מאבד תוצאה ונקודות',r1[0] is None and r1[1]==pts0 and not r1[2],(r1,pts0))
        await B.evaluate("([t,m])=>window.__deliver(t,m)",[Pk+'/s/p/'+idB,stale]);await B.wait_for_timeout(600)
        r2=await E(B,"[__dbg.me().fd,__dbg.me().pts,__dbg.me().bonus,__dbg.me().inv.fp]")
        check('רשומה ישנה שהגיעה באיחור לא מחיה תוצאה, נקודות ובונוס',r2[0] is None and r2[1]==pts0 and not r2[2] and r2[3]==0,(r2,pts0))
        # התקדמות רגילה ברשומה ישנה כן נקלטת (מכשיר שני)
        other=json.loads(stale);other['solved']={'6':50};other['pts']=pts0+50+16
        await B.evaluate("([t,m])=>window.__deliver(t,m)",[Pk+'/s/p/'+idB,json.dumps(other)]);await B.wait_for_timeout(300)
        # (מפתח ההצפנה של sec ישן ולכן הניקוד מהרשומה הזו כולל 16 מהפינאלה: אסור שיחזור)
        r3=await E(B,"[__dbg.me().pts,!!__dbg.me().solved[6]]")
        check('מכשיר ישן: חידה שנפתרה נקלטת אבל נקודות הפינאלה לא חוזרות',r3[1] and r3[0]==pts0+50,(r3,pts0))
        # ---- 2) הצבעה מטלפון שהשעון בו מאחר בשתי דקות לא נמחקת בחשיפה
        await E(A,"__dbg.setPhase('vote')");await C.wait_for_timeout(800)
        await C.evaluate("(function(){var o=Date.now;Date.now=function(){return o()-120000;};})()")
        await E(C,"__dbg.vote('%s')"%idA);await A.wait_for_timeout(800)
        await E(A,"__dbg.setPhase('reveal')");await A.wait_for_timeout(1200)
        va=await E(A,"Object.keys(__dbg.votes())");vc=await E(C,"Object.keys(__dbg.votes())")
        check('הצבעה מטלפון עם שעון מאחר שורדת מעבר לחשיפה (אצל המארח)',idC in va,va)
        check('הצבעה מטלפון עם שעון מאחר שורדת מעבר לחשיפה (אצל המצביע)',idC in vc,vc)
        # ---- 3) הצבעה שנעשתה לפני האיפוס נמחקת אצל כולם, גם אם השעון של המצביע מקדים
        await E(A,"__dbg.setPhase('vote')");await C.wait_for_timeout(500)
        await C.evaluate("(function(){var o=Date.now;Date.now=function(){return o()+3600000;};})()")
        await E(C,"__dbg.vote('%s')"%idA);await A.wait_for_timeout(800)
        vb=await E(B,"Object.keys(__dbg.votes())");check('הצבעה אצל כולם לפני האיפוס',idC in vb,vb)
        await A.evaluate("document.getElementById('hostReset').click()");await A.wait_for_timeout(1500)
        await E(A,"__dbg.setPhase('vote')");await B.wait_for_timeout(1000)
        stale_v=json.dumps({'t':idA,'ts':10**13,'rs':1})
        await B.evaluate("([t,m])=>window.__deliver(t,m)",[Pk+'/s/v/'+idC,stale_v]);await B.wait_for_timeout(300)
        check('הצבעה ישנה (סימן איפוס קודם, שעון מקדים) לא נקלטת אחרי האיפוס',idC not in await E(B,"Object.keys(__dbg.votes())"),await E(B,"Object.keys(__dbg.votes())"))
        await E(C,"__dbg.vote('%s')"%idA);await A.wait_for_timeout(800)
        check('הצבעה חדשה אחרי האיפוס נקלטת',idC in await E(A,"Object.keys(__dbg.votes())"))
        # ---- 4) סגירת חלון הפינאלה בטעות (✕ / ESC): אפשר לפתוח אותו שוב בלי רענון
        await E(A,"__dbg.setPhase('donut')");await B.wait_for_timeout(1000)
        op=lambda pg:E(pg,"document.getElementById('fgame').classList.contains('open')")
        check('סופגניות: החלון נפתח אצל השחקן',await op(B))
        await E(B,"document.getElementById('fgx').click()")
        check('אחרי סגירה: כפתור חזרה לפינאלה מוצג',await until(B,"document.getElementById('bFin').style.display!=='none'",4000),await E(B,"document.getElementById('bFin').style.display"))
        await E(B,"document.getElementById('bFin').click()");await B.wait_for_timeout(300)
        check('לחיצה על הכפתור פותחת שוב את המשחק',await op(B))
        check('כשהחלון פתוח הכפתור מוסתר',await E(B,"document.getElementById('bFin').style.display")=='none')
        await E(A,"__dbg.setPhase('vote')");await B.wait_for_timeout(800)
        await E(B,"document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape'}))")
        check('הצבעה: אחרי ESC אפשר לחזור לחלון ההצבעה',await until(B,"document.getElementById('bFin').style.display!=='none'",4000) and (await E(B,"document.getElementById('bFin').click(),document.getElementById('vote').classList.contains('open')")))
        await E(A,"__dbg.setPhase('idle')");await B.wait_for_timeout(800)
        check('בלי שלב פינאלה הכפתור מוסתר',await until(B,"document.getElementById('bFin').style.display==='none'",4000))
'''
_src=_head+_body+_tail
_g={'__file__':os.path.join(REPO,'tools','regress_net2.py'),'__name__':'__main__'}
_src=_src.replace('HOOK=("window.__dbg={me:function(){return me;},','HOOK=("window.__dbg={me:function(){return me;},save:function(){saveMe();},votes:function(){return votes;},',1)
exec(compile(_src,'regress_net2_exec','exec'),_g)
