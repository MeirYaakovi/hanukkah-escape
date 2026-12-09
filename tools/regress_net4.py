#!/usr/bin/env python3
"""בדיקות רשת, חלק ה (צייד #3, סבב חמישי): כניסה ממכשיר חדש כשהרשומה הישנה של השחקן מגיעה מהשרת באיחור לא משנה את זמן ההצטרפות (ולכן לא מחליפה קבוצות).
משתמש במעטפת של regress_multi.py. שימוש: python3 tools/regress_net4.py"""
import os,sys,json
REPO=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
_s=open(os.path.join(REPO,'tools','regress_multi.py'),encoding='utf8').read()
_head=_s[:_s.index('        # ---- 1)')]
_tail=_s[_s.index("        check('אין שגיאות JS'"):]
# הודעות שמורות של שחקנים (s/p) מגיעות באיחור למכשיר שסומן ב-DELAYP, אחרי שאר ההודעות השמורות
_head=_head.replace("for t,m in list(ret[url].items()):","async for t,m in _seq(pgx,url):",1)
_head=_head.replace("if conn.get(q)==url:","if conn.get(q)==url and not (DELAYP.get(q) and not DELAYP[q].is_set() and '/s/p/' in t):",1)
_body='''
        A=await mk('A','#host');await login(A,'אמא','pw-a',True,3)
        B=await mk('B');await login(B,'נועה','pw-b',False,5)
        C=await mk('C');await login(C,'דניאל','pw-c',False,7)
        D=await mk('D');await login(D,'סבתא','pw-d',False,2)
        idB=await E(B,"__dbg.me().id");jtB=await E(B,"__dbg.me().jt")
        await A.wait_for_timeout(2500)
        tB=await E(A,"__dbg.team('%s')"%idB);idD=await E(D,"__dbg.me().id");tD=await E(A,"__dbg.team('%s')"%idD)
        # ---- 1) נועה נכנסת ממכשיר חדש, והרשומות של השחקנים מגיעות באיחור: זמן ההצטרפות והקבוצות לא משתנים
        B2=await mk('B2')
        import asyncio as _b;DELAYP[B2]=_b.Event()
        await login(B2,'נועה','pw-b',False,5)
        check('מכשיר חדש לפני שהרשומה הישנה הגיעה: זמן הצטרפות חדש (תנאי הבדיקה)',await E(B2,"__dbg.me().jt")>jtB,(await E(B2,"__dbg.me().jt"),jtB))
        DELAYP[B2].set()
        ok=await until(B2,"__dbg.me().jt==%d"%jtB,30000)
        check('אחרי שהרשומה הישנה הגיעה זמן ההצטרפות המקורי חוזר',ok,(await E(B2,"__dbg.me().jt"),jtB))
        await A.wait_for_timeout(3000)
        check('הקבוצה של נועה לא השתנתה אצל אמא',await E(A,"__dbg.team('%s')"%idB)==tB,(await E(A,"__dbg.team('%s')"%idB),tB))
        check('הקבוצה של סבתא לא השתנתה אצל אמא',await E(A,"__dbg.team('%s')"%idD)==tD,(await E(A,"__dbg.team('%s')"%idD),tD))
        check('נועה והמכשיר החדש שלה מסכימים על קבוצת סבתא',await E(B2,"__dbg.team('%s')"%idD)==tD)
'''
_pre='''DELAYP={}
async def _seq(pgx,url):
    items=list(ret_[0][url].items())
    d=DELAYP.get(pgx)
    if d:
        for t,m in [x for x in items if '/s/p/' not in x[0]]:yield t,m
        await d.wait()
        items=[x for x in items if '/s/p/' in x[0]]
    for t,m in items:yield t,m
'''
_src=_pre+_head.replace("p0=build();ret={u:{} for u in URLS};","p0=build();ret={u:{} for u in URLS};ret_[0]=ret;",1)+_body+_tail
_src="ret_=[None]\n"+_src
_g={'__file__':os.path.join(REPO,'tools','regress_net4.py'),'__name__':'__main__'}
exec(compile(_src,'regress_net4_exec','exec'),_g)
