#!/usr/bin/env python3
"""בדיקות רשת, חלק לב (צייד #3, סבב שמונים ותשע): מצטרף מאוחר אחרי קיבוע הקבוצות נכנס לקבוצה הקטנה לפי הקבועים, גם כשרשומה של קבוע חסרה (שרת ציבורי איבד הודעה שמורה).\nשימוש: python3 tools/regress_net32.py"""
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
        async def inject(fid,fn,jt,gone=False):
            st={'name':fn,'emoji':'🦊','tier':'kid','look':{'sk':0,'co':1,'h':1},'pts':50,'solved':{},'w':0,'h':0,'bonus':False,'jt':jt,'seen':now_ms,'lg':[now_ms],'ep':None}
            t=Pk+'/s/p/'+fid;m='' if gone else json.dumps(st)
            if gone:ret[URLS[0]].pop(t,None)
            else:ret[URLS[0]][t]=m
            for q in pages:
                if conn.get(q)==URLS[0]:await q.evaluate("([t,m])=>window.__deliver(t,m)",[t,m])
        for i in range(5):await inject('ufake%d'%i,'שחקן%d'%i,now_ms+60000*(i+1))
        await A.wait_for_timeout(1500)
        ok=await until(A,"__dbg.th()[0]&&__dbg.th()[1]&&Object.keys(__dbg.cfg().tov||{}).length>=6",45000)
        check('הקבוצות קובעו והמתייוונים הוגרלו',ok,await E(A,"Object.keys(__dbg.cfg().tov||{}).length"))
        await A.wait_for_timeout(2000)
        # רשומה של שחקן קבוע נעלמת (שרת ציבורי שאיבד הודעה שמורה), ואז שניים מצטרפים באיחור
        tvb=await E(A,"__dbg.cfg().tov")
        gone_id=[k for k in ('ufake0','ufake1','ufake2','ufake3','ufake4') if tvb.get(k)=='b'][0]
        await inject(gone_id,'x',0,gone=True)
        await inject('ulate1','מאחר1',now_ms+900000)
        await inject('ulate2','מאחר2',now_ms+960000)
        await A.wait_for_timeout(2000)
        # הציפייה: המצטרפים שלא קבועים (כולל מי שהגיע אחרי הקיבוע) נכנסים לפי הקבוצה הקטנה מבין הקבועים, בסדר הצטרפות
        cn={'r':sum(1 for v in tvb.values() if v=='r'),'b':sum(1 for v in tvb.values() if v=='b')}
        ros=await E(A,"(function(){var o={};__dbg.members('r').concat(__dbg.members('b')).forEach(function(i){o[i]=1;});return Object.keys(o);})()")
        jts=await E(A,"(function(){var o={};__dbg.members('r').concat(__dbg.members('b')).forEach(function(i){o[i]=1;});return o;})()")
        un=[k for k in ros if k not in tvb]
        exp={}
        jtmap={'ulate1':now_ms+900000,'ulate2':now_ms+960000}
        for i in range(5):jtmap['ufake%d'%i]=now_ms+60000*(i+1)
        for k in sorted(un,key=lambda k:(jtmap.get(k,0),k)):
            t='r' if cn['r']<=cn['b'] else 'b';exp[k]=t;cn[t]+=1
        for k in un:
            got=await E(A,"__dbg.team('%s')"%k)
            check('מצטרף לא קבוע %s נכנס לקבוצה הקטנה לפי הקבועים'%k,got==exp[k],(got,exp[k],tvb))
        t1=await E(A,"__dbg.team('ulate1')");t2=await E(A,"__dbg.team('ulate2')")
        check('שני המצטרפים המאוחרים נמצאים ברשימת הלא קבועים',('ulate1' in un) and ('ulate2' in un),un)
        for pg in (B,C):
            check('כל המכשירים מסכימים על קבוצות המצטרפים המאוחרים',await E(pg,"[__dbg.team('ulate1'),__dbg.team('ulate2')]")==[t1,t2],await E(pg,"[__dbg.team('ulate1'),__dbg.team('ulate2')]"))
        idB=await E(B,"__dbg.me().id");check('קבוע לא עבר קבוצה',await E(A,"__dbg.team('%s')"%idB)==tvb[idB],idB)
'''
_src=_head+_body+_tail
_g={'__file__':os.path.join(REPO,'tools','regress_net32.py'),'__name__':'__main__'}
exec(compile(_src,'regress_net32_exec','exec'),_g)
