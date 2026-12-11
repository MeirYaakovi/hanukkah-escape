#!/usr/bin/env python3
"""בדיקות רשת, חלק כו (צייד #3, סבב חמישים וארבע): שלב הריצה בפינאלה עם 6 שחקנים: תוצאה שנרשמה בניתוק מגיעה לכולם אחרי חזרת החיבור,
מעבר שלב באמצע ריצה לא מוסיף נקודות ולא משאיר מקלדת פעילה, ורענון אחרי ריצה שומר זמן ונקודות. משתמש במעטפת של regress_multi.py.
שימוש: python3 tools/regress_net26.py"""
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
        async def addf(fid,fn,k):
            t=Pk+'/s/p/'+fid;m=json.dumps({'name':fn,'emoji':'🦊','tier':'kid','look':{'sk':0,'co':1,'h':1},'pts':50*k,'solved':{},'w':0,'h':0,'bonus':False,'jt':now_ms+60000*k,'seen':now_ms,'lg':[now_ms],'ep':None,'fr':9000+k*700})
            ret[URLS[0]][t]=m
            for q in pages:
                if conn.get(q)==URLS[0]:await q.evaluate("([t,m])=>window.__deliver(t,m)",[t,m])
        for k,(fid,fn) in enumerate([('ufake1','תמר'),('ufake2','יוסי'),('ufake3','רונית')],1):await addf(fid,fn,k)
        await A.wait_for_timeout(3000)
        idB=await E(B,"__dbg.me().id");idC=await E(C,"__dbg.me().id")
        RUN="""(async function(){var b=[].slice.call(document.querySelectorAll('#fgb button.go')).filter(function(x){return x.textContent.indexOf('לעמדות')>=0;})[0];if(!b)return 'nobtn';b.click();
          await new Promise(function(r){setTimeout(r,3800);});
          var L=[].slice.call(document.querySelectorAll('#fgb button.go')).filter(function(x){return x.textContent.indexOf('שמאל')>=0;})[0],R=[].slice.call(document.querySelectorAll('#fgb button.go')).filter(function(x){return x.textContent.indexOf('ימין')>=0;})[0];
          if(!L||!R)return 'noleg';
          for(var i=0;i<90;i++){(i%2?R:L).dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));}
          return 'done';})()"""
        await E(A,"__dbg.setPhase('run')")
        ok=await until(B,"document.getElementById('fgame').classList.contains('open')",20000)
        check('שלב הריצה נפתח אצל נועה',ok)
        # נועה מנותקת בזמן הריצה
        await E(B,"__dbg.netSet(false)")
        r=await E(B,RUN);check('נועה סיימה ריצה בניתוק',r=='done' and await E(B,"__dbg.me().fr")>0,r)
        pB=await E(B,"__dbg.me().pts");frB=await E(B,"__dbg.me().fr")
        check('לנועה נקודות ריצה',pB>=30+50*0,pB)
        await A.wait_for_timeout(1500)
        check('בזמן הניתוק אמא לא רואה את התוצאה',await E(A,"__dbg.fr('%s')"%idB)in(None,0) or await E(A,"__dbg.fr('%s')"%idB)==None,await E(A,"__dbg.fr('%s')"%idB))
        await E(B,"__dbg.netSet(true)");await B.evaluate("window.dispatchEvent(new Event('online'))")
        ok=await until(A,"__dbg.fr('%s')==%d"%(idB,frB),25000)
        check('אחרי חזרת החיבור אמא רואה את זמן הריצה של נועה',ok,await E(A,"__dbg.fr('%s')"%idB))
        # דניאל באמצע ריצה והמארח מעביר להצבעה
        await until(C,"document.getElementById('fgame').classList.contains('open')",20000)
        pC0=await E(C,"__dbg.me().pts")
        t=asyncio.ensure_future(E(C,RUN))
        await C.wait_for_timeout(1500)
        await E(A,"__dbg.setPhase('vote')")
        r=await t
        await C.wait_for_timeout(1500)
        check('דניאל: מעבר להצבעה באמצע ריצה לא נותן נקודות',await E(C,"__dbg.me().pts")==pC0 and await E(C,"__dbg.me().fr")==None,(pC0,await E(C,"__dbg.me().pts"),await E(C,"__dbg.me().fr"),r))
        check('דניאל: חלון המשחק נסגר',not await E(C,"document.getElementById('fgame').classList.contains('open')"))
        # רענון של נועה אחרי ריצה: הזמן והנקודות נשמרים ולא מוכפלים
        await B.reload(timeout=180000);await B.wait_for_function("window.__dbg&&__dbg.started()",timeout=90000);await B.wait_for_timeout(4000)
        check('אחרי רענון נועה שומרת זמן ריצה',await E(B,"__dbg.me().fr")==frB,await E(B,"__dbg.me().fr"))
        check('אחרי רענון הנקודות של נועה לא הוכפלו',await E(B,"__dbg.me().pts")==pB,(pB,await E(B,"__dbg.me().pts")))
        check('כל הדפים מסכימים על הנקודות של נועה',len({await E(pg,"__dbg.eff('%s')"%idB) for pg in (A,B,C)})==1,[await E(pg,"__dbg.eff('%s')"%idB) for pg in (A,B,C)])
'''
_src=_head+_body+_tail
_g={'__file__':os.path.join(REPO,'tools','regress_net26.py'),'__name__':'__main__'}
_src=_src.replace('HOOK=("window.__dbg={me:function(){return me;},','HOOK=("window.__dbg={me:function(){return me;},fr:function(id){var r=roster()[id];return r?r.fr:null;},netSet:function(v){netOK=v;},',1)
exec(compile(_src,'regress_net26_exec','exec'),_g)
