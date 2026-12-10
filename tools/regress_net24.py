#!/usr/bin/env python3
"""בדיקות רשת, חלק כד (צייד #3, סבב ארבעים ושניים): מתייוון שמוגרל אוטומטית (3+3) נשאר אותו אדם כשהוא מתרענן
(שחזור הפעלה), כששחקן שביעי מצטרף באמצע, ואחרי רענון של מארח; כל הדפים מסכימים. משתמש במעטפת של regress_multi.py. שימוש: python3 tools/regress_net24.py"""
import os,sys,json,time
REPO=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
_s=open(os.path.join(REPO,'tools','regress_multi.py'),encoding='utf8').read()
_head=_s[:_s.index('        # ---- 1)')]
_head=_head.replace("s=re.sub(r'<script src=\"wings/[^\"]+\"></script>','',s)","s=re.sub(r'<script src=\"wings/(?!wing_r3[35]_roles)[^\"]+\"></script>','',s)",1)
assert 'wing_r3[35]' in _head
_tail=_s[_s.index("        check('אין שגיאות JS'"):]
_body='''
        A=await mk('A','#host');await login(A,'אמא','pw-a',True,3)
        B=await mk('B');await login(B,'נועה','pw-b',False,5)
        C=await mk('C');await login(C,'דניאל','pw-c',False,2)
        Pk=await E(A,"__dbg.P()")
        now_ms=int(time.time()*1000)
        def inject(fid,fn,k):
            return (Pk+'/s/p/'+fid,json.dumps({'name':fn,'emoji':'🦊','tier':'kid','look':{'sk':0,'co':1,'h':1},'pts':50*k,'solved':{},'w':0,'h':0,'bonus':False,'jt':now_ms+60000*k,'seen':now_ms,'lg':[now_ms],'ep':None}))
        async def addf(fid,fn,k):
            t,m=inject(fid,fn,k);ret[URLS[0]][t]=m
            for q in pages:
                if conn.get(q)==URLS[0]:await q.evaluate("([t,m])=>window.__deliver(t,m)",[t,m])
        for k,(fid,fn) in enumerate([('ufake1','תמר'),('ufake2','יוסי'),('ufake3','רונית')],1):await addf(fid,fn,k)
        ok=await until(A,"__dbg.th()[0]&&__dbg.th()[1]",45000);check('מתייוון הוגרל לשתי הקבוצות',ok,await E(A,"__dbg.th()"))
        await A.wait_for_timeout(2500)
        trs0=await E(A,"[__dbg.traitor('r'),__dbg.traitor('b')]")
        isT0=[await E(pg,"__dbg.isTr()") for pg in (A,B,C)]
        # רענון של שחקן: אותו מתייוון
        await B.reload(timeout=180000);await B.wait_for_function("window.__dbg&&__dbg.started()",timeout=90000);await B.wait_for_timeout(4000)
        check('אחרי רענון של נועה אותם מתייוונים',await E(B,"[__dbg.traitor('r'),__dbg.traitor('b')]")==trs0,(await E(B,"[__dbg.traitor('r'),__dbg.traitor('b')]"),trs0))
        check('אחרי רענון נועה נשארה מתייוונת או לא כמו קודם',await E(B,"__dbg.isTr()")==isT0[1],(await E(B,"__dbg.isTr()"),isT0))
        # שחקן שביעי מצטרף: המתייוונים לא משתנים ולא מוגרלים מחדש
        await addf('ufake4','אבי',4);await A.wait_for_timeout(9000)
        cfgs=[await E(pg,"[__dbg.cfg().salt,__dbg.cfg().thr,__dbg.cfg().thb]") for pg in (A,B,C)]
        check('שחקן שביעי לא מגריל מחדש (כל הדפים עם אותו salt ומתייוונים)',all(c==cfgs[0] for c in cfgs),cfgs)
        check('המתייוונים לא השתנו אחרי הצטרפות השביעי',await E(A,"[__dbg.traitor('r'),__dbg.traitor('b')]")==trs0,(await E(A,"[__dbg.traitor('r'),__dbg.traitor('b')]"),trs0))
        # רענון של המארח
        await A.reload(timeout=180000);await A.wait_for_function("window.__dbg&&__dbg.started()",timeout=90000);await A.wait_for_timeout(9000)
        check('אחרי רענון המארח אותם מתייוונים',await E(A,"[__dbg.traitor('r'),__dbg.traitor('b')]")==trs0,(await E(A,"[__dbg.traitor('r'),__dbg.traitor('b')]"),trs0))
        check('אחרי רענון המארח מתייוון ממשיך להיות מתייוון (אם היה)',await E(A,"__dbg.isTr()")==isT0[0],(await E(A,"__dbg.isTr()"),isT0))
        cnt=[await E(pg,"__dbg.isTr()") for pg in (A,B,C)]
        check('בכל קבוצה לא יותר ממתייוון אחד בין האמיתיים',sum(1 for x in cnt if x)<=2)
'''
_src=_head+_body+_tail
_g={'__file__':os.path.join(REPO,'tools','regress_net24.py'),'__name__':'__main__'}
_src=_src.replace('HOOK=("window.__dbg={me:function(){return me;},','HOOK=("window.__dbg={me:function(){return me;},mkTraitor:function(){var s=\'tsalt\',o={salt:s};o[\'th\'+teamOf(me.id)]=h32(me.id+s);cfg=Object.assign({},cfg,o);dirty=true;return iAmTraitor();},netSet:function(v){netOK=v;},tk:function(){return me.tk;},',1)
exec(compile(_src,'regress_net24_exec','exec'),_g)
