#!/usr/bin/env python3
"""בדיקות רשת, חלק כז (צייד #3, סבב שבעים ושלוש): צ׳אט סודי לצוות עם 6 שחקנים: ההודעה מגיעה רק לצוות השולח (רשימה ופיד), הצפה לא מנפחת את הרשימה, ורענון לא מחזיר הודעות סודיות של הצוות השני. משתמש במעטפת של regress_multi.py.
שימוש: python3 tools/regress_net27.py"""
import os,sys,json,time
REPO=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
_s=open(os.path.join(REPO,'tools','regress_multi.py'),encoding='utf8').read()
_head=_s[:_s.index('        # ---- 1)')]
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
        LIST="(function(){return [].slice.call(document.querySelectorAll('#chatList .cm')).map(function(e){return e.textContent;});})()"
        FEED="(function(){return [].slice.call(document.querySelectorAll('#chatFeed .fl')).map(function(e){return e.textContent;});})()"
        await B.evaluate("document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'))")
        await B.evaluate("document.getElementById('bChat').click()");await B.evaluate("document.getElementById('chatMode').click()")
        await B.fill('#chatIn','סוד-הצוות-123');await B.evaluate("document.getElementById('chatSend').click()")
        await A.wait_for_timeout(2000)
        for p in (A,C):
            await p.evaluate("document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'))");await p.evaluate("document.getElementById('bChat').click()")
        await A.wait_for_timeout(500)
        for p in mate:
            l=await E(p,LIST);check('חבר צוות רואה את ההודעה הסודית',any('סוד-הצוות-123' in x for x in l),l)
        for p in riv:
            l=await E(p,LIST);f=await E(p,FEED)
            check('יריב לא רואה את ההודעה הסודית ברשימה',not any('סוד-הצוות-123' in x for x in l),l)
            check('יריב לא רואה את ההודעה הסודית בפיד הצף',not any('סוד-הצוות-123' in x for x in f),f)
        # הצפה: 120 הודעות מיריב מדומה
        for i in range(120):await A.evaluate("([t,m])=>window.__deliver(t,m)",[Pk+'/ev/chat',json.dumps({'i':'zz','n':'מציף','e':'🦁','t':tB,'m':'הצפה %d'%i,'ts':int(time.time()*1000)+i})])
        check('הצפה: chatLog מוגבל ל-80',await E(A,"__dbg.chatN()")<=80,await E(A,"__dbg.chatN()"))
        await E(A,"document.getElementById('chatFeed')&&1");check('הצפה: הפיד הצף מוגבל ל-7',len(await E(A,FEED))<=7,len(await E(A,FEED)))
        l=await E(A,LIST);check('הצפה: הרשימה מוגבלת ל-60',len(l)<=60,len(l))
        # רענון של השולח: אין שחזור של הודעות סודיות של הצוות השני אצל היריב
        await B.reload(timeout=180000);await B.wait_for_function("window.__dbg&&__dbg.started()",timeout=90000);await B.wait_for_timeout(3000)
        check('אחרי רענון נועה עדיין באותו צוות',await E(B,"__dbg.team('%s')"%idB)==tB)
        await B.evaluate("document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'))");await B.evaluate("document.getElementById('bChat').click()")
        await B.fill('#chatIn','אחרי-רענון');await B.evaluate("document.getElementById('chatSend').click()");await A.wait_for_timeout(2000)
        for p in mate:
            l=await E(p,LIST);check('הודעה אחרי רענון מגיעה לחבר צוות (פעם אחת)',sum('אחרי-רענון' in x for x in l)==1,l)
'''
_src=_head+_body+_tail
_g={'__file__':os.path.join(REPO,'tools','regress_net27.py'),'__name__':'__main__'}
_src=_src.replace('HOOK=("window.__dbg={me:function(){return me;},','HOOK=("window.__dbg={me:function(){return me;},chatN:function(){return chatLog.length;},fr:function(id){var r=roster()[id];return r?r.fr:null;},netSet:function(v){netOK=v;},',1)
exec(compile(_src,'regress_net27_exec','exec'),_g)
