#!/usr/bin/env python3
"""בדיקות רשת, חלק מד (צייד #3, סבב מאה שלושים ושבע): אירועי התפקידים של ריצות 106 ו-108 עם 6 שחקנים (3 מול 3): היפוך מסך, יתושים וכפור מגיעים רק לצוות היריב ולא לשולח או לחבר צוות; זיקוקי חנוכה ונרות של המארח מגיעים לכולם, פעם אחת בכל מכשיר (בלי הד כפול לשולח), והפעלה חוזרת לא מצטברת. שימוש: python3 tools/regress_net44.py"""
import os,sys,json,time
REPO=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
_s=open(os.path.join(REPO,'tools','regress_multi.py'),encoding='utf8').read()
_head=_s[:_s.index('        # ---- 1)')]
_head=_head.replace("s=re.sub(r'<script src=\"wings/[^\"]+\"></script>','',s)","s=re.sub(r'<script src=\"wings/(?!wing_r10[68]_roles)[^\"]+\"></script>','',s)",1)
assert 'wing_r10[68]' in _head
_tail=_s[_s.index("        check('אין שגיאות JS'"):]
_body='''
        A=await mk('A','#host');await login(A,'אמא','pw-a',True,3)
        B=await mk('B');await login(B,'נועה','pw-b',False,5)
        C=await mk('C');await login(C,'דניאל','pw-c',False,2)
        Pk=await E(A,"__dbg.P()")
        now_ms=int(time.time()*1000)
        for k,(fid,fn) in enumerate([('ufake1','תמר'),('ufake2','יוסי'),('ufake3','רונית')],1):
            t=Pk+'/s/p/'+fid;m=json.dumps({'name':fn,'emoji':'🦊','tier':'kid','look':{'sk':0,'co':1,'h':1},'pts':50*k,'solved':{},'w':0,'h':0,'bonus':False,'jt':now_ms+60000*k,'seen':now_ms,'lg':[now_ms],'ep':None})
            ret[URLS[0]][t]=m
            for q in pages:
                if conn.get(q)==URLS[0]:await q.evaluate("([t,m])=>window.__deliver(t,m)",[t,m])
        await A.wait_for_timeout(3000)
        idA=await E(A,"__dbg.me().id");idB=await E(B,"__dbg.me().id");idC=await E(C,"__dbg.me().id")
        tA=await E(A,"__dbg.team('%s')"%idA);tB=await E(A,"__dbg.team('%s')"%idB);tC=await E(A,"__dbg.team('%s')"%idC)
        check('שני צוותים של 3',await E(A,"__dbg.members('r').length")==3 and await E(A,"__dbg.members('b').length")==3)
        # בוחרים שולח ושני יריבים/חבר: שולח=נועה
        # השולח הוא מי שיש לו חבר צוות אמיתי: A או C מול B
        if tA==tC:B,A=A,B;idB,idA=idA,idB;tB,tA=tA,tB
        mate=[p for p,t in ((A,tA),(C,tC)) if t==tB];riv=[p for p,t in ((A,tA),(C,tC)) if t!=tB]
        check('יש חבר צוות ויריב אמיתיים לנועה',len(mate)>=1 and len(riv)>=1,(tA,tB,tC))
        PROBE="(function(){var cv=document.querySelector('canvas');var f=cv&&cv.style.transform.indexOf('180')>=0;var n=0,fw=0,cd=0,fr=0;[].slice.call(document.body.children).forEach(function(e){var t=e.textContent||'';if(t.indexOf('יתושים')>=0&&e.style.position=='fixed')n++;if(t.indexOf('חנוכה שמח')>=0)fw++;if(t.indexOf('נר חנוכה לכולם')>=0)cd++;if(t.indexOf('קר כאן')>=0)fr++;});return {flip:!!f,gnat:n,fw:fw,cd:cd,fr:fr};})()"
        async def probe(p):return await E(p,PROBE)
        async def clear(p):
            await E(p,"(function(){var A=CASTLE.roles108,Z=CASTLE.roles106;A.aUndo&&A.aUndo();return 1;})()");await p.wait_for_timeout(100)
        # מתייוון: היפוך מסך משולח B
        await B.evaluate("CASTLE.roles108.sendA()");await A.wait_for_timeout(1500)
        for p in riv:
            r=await probe(p);check('היפוך מסך (r108a) מגיע ליריב',r['flip'],r)
        for p in mate+[B]:
            r=await probe(p);check('היפוך מסך (r108a) לא מגיע לחבר צוות או לשולח',not r['flip'],r)
        # נחיל יתושים (r108b) ויתושים (r106a), כפור (r106b)
        await B.evaluate("CASTLE.roles108.sendB();CASTLE.roles106.sendA();CASTLE.roles106.sendB()");await A.wait_for_timeout(1500)
        for p in riv:
            r=await probe(p);check('יתושים וכפור מגיעים ליריב',r['gnat']>=1 and r['fr']==1,r)
        for p in mate+[B]:
            r=await probe(p);check('יתושים וכפור לא מגיעים לחבר צוות או לשולח',r['gnat']==0 and r['fr']==0,r)
        # הפעלה חוזרת לא מצטברת אצל היריב
        n0=await E(riv[0],"document.body.children.length")
        for i in range(3):await B.evaluate("CASTLE.roles108.sendB();CASTLE.roles106.sendA();CASTLE.roles106.sendB();CASTLE.roles108.sendA()");await A.wait_for_timeout(300)
        await A.wait_for_timeout(1200)
        n1=await E(riv[0],"document.body.children.length")
        check('הפעלה חוזרת של אירועי תפקידים לא מצטברת אלמנטים',n1-n0<=4,(n0,n1))
        # אירועי מארח (A): זיקוקים ונרות מגיעים לכולם, פעם אחת בכל מכשיר
        await A.evaluate("CASTLE.roles108.hostC();CASTLE.roles106.hostC()");await A.wait_for_timeout(1800)
        for nm,p in (('A',A),('B',B),('C',C)):
            r=await probe(p);check('אירוע מארח מופיע פעם אחת במכשיר '+nm,r['fw']==1 and r['cd']==1,r)
        # שולח שאינו בצוות (מסך טלוויזיה/ללא שם) לא נופל: אירועים עם צוות חסר
        await E(B,"CASTLE.evh.r108a({ts:0});CASTLE.evh.r106b({ts:0});1")
        check('אירוע בלי צוות לא מפיל את הדף',True)
        # רענון של יריב באמצע האפקט: אין הדהוד ישן אחרי חזרה
        await riv[0].reload(timeout=180000);await riv[0].wait_for_function("window.__dbg&&__dbg.started()",timeout=90000);await riv[0].wait_for_timeout(3500)
        r=await probe(riv[0]);check('אחרי רענון אין הדהוד ישן של אירועי תפקידים',not r['flip'] and r['gnat']==0 and r['fw']==0 and r['cd']==0 and r['fr']==0,r)
'''
_src=_head+_body+_tail
_g={'__file__':os.path.join(REPO,'tools','regress_net44.py'),'__name__':'__main__'}
_src=_src.replace('HOOK=("window.__dbg={me:function(){return me;},','HOOK=("window.__dbg={me:function(){return me;},chatN:function(){return chatLog.length;},fr:function(id){var r=roster()[id];return r?r.fr:null;},netSet:function(v){netOK=v;},',1)
exec(compile(_src,'regress_net44_exec','exec'),_g)
