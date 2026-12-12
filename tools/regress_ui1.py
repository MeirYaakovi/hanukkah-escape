#!/usr/bin/env python3
"""בדיקות ממשק בטלפון (צייד #4, ממשק/נייד/RTL): מגע אמיתי ב-360x640 וב-390x780.
מכסה: כל החלונות נסגרים ב-ESC, בהקשה מחוץ לחלון ובכפתור ה-X; המפה נפתחת ממורכזת על מיקום השחקן
(ולא צמודה לשמאל וחותכת חדרים); יעדי מגע של בחירת הדמות לא קטנים מדי; בטלפון אופקי ההודעה הקופצת לא מכסה את הג'ויסטיק.
שימוש: python3 tools/regress_ui1.py  (קוד יציאה 0 = הכול עבר)"""
import asyncio,os,sys
from playwright.async_api import async_playwright
REPO=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MOCK=open(os.path.join(REPO,'tools','mock_mqtt.js'),encoding='utf8').read()
RES=[];PRE=[]
def check(name,ok,info=''):
    RES.append((name,bool(ok)));print(('PASS ' if ok else 'FAIL ')+name+((' | '+str(info)) if (info!='' and not ok) else ''),flush=True)
async def mk(b,w,h):
    ctx=await b.new_context(viewport={'width':w,'height':h},has_touch=True,is_mobile=True)
    pg=await ctx.new_page();pg.set_default_timeout(120000);errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.add_init_script("window.requestAnimationFrame=function(f){return setTimeout(function(){f(performance.now())},200);};")
    await pg.route('**/mqtt.min.js',lambda r:r.fulfill(body=MOCK,content_type='application/javascript'))
    async def pub(src,t,m,retain):
        if not PRE and t.startswith('hnk26/g'):PRE.append('/'.join(t.split('/')[:2]))
    async def sub(src,rs):pass
    await pg.expose_binding('__brokerPub',pub);await pg.expose_binding('__brokerSub',sub)
    await pg.goto('file://'+os.path.join(REPO,'index.html')+'#host',timeout=400000)
    return pg,errs
async def login(pg):
    await pg.click('#tNew');await pg.fill('#gn','משפחה');await pg.fill('#gp','test-pass-1');await pg.click('#g1');await pg.wait_for_timeout(600)
    await pg.fill('#nm','אמא');await pg.fill('#up','pw-a')
    sm=await pg.evaluate("""()=>{var o=[];document.querySelectorAll('#intro .chips button').forEach(e=>{var r=e.getBoundingClientRect();if(r.width&&(r.height<38||r.width<38))o.push(e.textContent.slice(0,6)+' '+Math.round(r.width)+'x'+Math.round(r.height))});return o}""")
    check('בחירת הדמות: אין יעד מגע קטן מ-38 פיקסלים',len(sm)==0,sm[:6])
    rw=await pg.evaluate("(()=>{var ys={};document.querySelectorAll('#chCo button').forEach(b=>{var y=Math.round(b.getBoundingClientRect().top);ys[y]=(ys[y]||0)+1});return Object.values(ys)})()")
    check('בחירת צבע בגדים: אין עיגול בודד בשורה נפרדת',len(rw)==1 or min(rw)>=2,rw)
    await pg.locator('#chHat button').nth(3).tap();await pg.locator('#chCo button').nth(3).tap()
    await pg.click('#go');await pg.wait_for_timeout(2500)
    await pg.evaluate("document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'))")
OPEN=lambda:"[...document.querySelectorAll('.modal.open')].map(m=>m.id)"
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=["--use-gl=swiftshader","--enable-webgl","--ignore-gpu-blocklist"])
        for (w,h) in (((360,640),) if os.environ.get('UI1_FAST') else ((360,640),(390,780))):
            pg,errs=await mk(b,w,h);await login(pg);tag=f' ({w}x{h})'
            for bid in ([] if os.environ.get('UI1_FAST') else ['bLead','bMap','bSus','bNotes','bHow','bChat','bHost','bLog']):
                bad=[]
                await pg.tap('#'+bid);await pg.wait_for_timeout(300)
                if not await pg.evaluate(OPEN()):bad.append('לא נפתח');check('חלון '+bid+' נפתח ונסגר בשלוש דרכים'+tag,False,bad);continue
                await pg.keyboard.press('Escape');await pg.wait_for_timeout(150)
                if await pg.evaluate(OPEN()):bad.append('ESC')
                await pg.tap('#'+bid);await pg.wait_for_timeout(300)
                await pg.touchscreen.tap(2,h-2);await pg.wait_for_timeout(250)
                if await pg.evaluate(OPEN()):bad.append('הקשה מבחוץ')
                await pg.tap('#'+bid);await pg.wait_for_timeout(300)
                await pg.locator('.modal.open .x').first.tap();await pg.wait_for_timeout(250)
                if await pg.evaluate(OPEN()):bad.append('X')
                await pg.wait_for_timeout(1500)
                await pg.tap('#'+bid);await pg.wait_for_timeout(2500)
                if not await pg.evaluate(OPEN()):bad.append('נסגר לבד')
                await pg.keyboard.press('Escape')
                check('חלון '+bid+' נפתח ונסגר ב-ESC, בהקשה מבחוץ וב-X ולא נסגר לבד'+tag,not bad,bad)
            # מפה: נקודת השחקן בתוך אזור הגלילה בכל הקומות
            for lv in (None,0,1,2,3,-1):
                await pg.evaluate("document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'))")
                await pg.tap('#bMap');await pg.wait_for_timeout(500)
                if lv is not None:
                    tabs=pg.locator('#mapBody .hostrow button');n=await tabs.count();lab={3:'גג',2:'קומה 2',0:'קרקע',1:'חוץ',-1:'מרתף'}[lv]
                    found=False
                    for i in range(n):
                        if lab in (await tabs.nth(i).text_content()):await tabs.nth(i).tap();found=True;break
                    if not found:check('טאב קומה '+str(lv)+' קיים במפה'+tag,False,n)
                    await pg.wait_for_timeout(500)
                    await pg.evaluate("document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'))")
                    await pg.tap('#bMap');await pg.wait_for_timeout(500)
                r=await pg.evaluate("""()=>{var mw=document.getElementById('mapWrap');if(!mw)return null;var wr=mw.getBoundingClientRect();var svg=mw.firstChild;var cs=[...svg.querySelectorAll('circle')].filter(c=>c.getAttribute('fill')==='#ffb347'&&c.getAttribute('r')==='0.45');var me=cs.length?cs[cs.length-1].getBoundingClientRect():null;return {sl:mw.scrollLeft,sw:mw.scrollWidth,cw:mw.clientWidth,me:me&&[Math.round(me.left-wr.left),Math.round(me.right-wr.left),Math.round(me.top-wr.top),Math.round(me.bottom-wr.top)],wr:[Math.round(wr.width),Math.round(wr.height)]}}""")
                if lv is None or lv==0:
                    ok=r and r['me'] and r['me'][0]>=0 and r['me'][1]<=r['wr'][0] and r['me'][2]>=0 and r['me'][3]<=r['wr'][1]
                    check('המפה נפתחת עם השחקן במרכז התצוגה ('+('הכול' if lv is None else 'קרקע')+')'+tag,ok,r)
                else:
                    check('המפה בקומה '+str(lv)+' (שהשחקן לא בה) נפתחת ממורכזת ולא צמודה לשמאל'+tag,r is not None and (r['sw']<=r['cw']+4 or abs(r['sl']-(r['sw']-r['cw'])/2)<=3),r)
            await pg.evaluate("document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'))")
            # דירוג בשתי עמודות: שם ארוך/מעורב נחתך עם שלוש נקודות ולא נשבר לשתי שורות (ספרה בודדת בשורה שנייה)
            await pg.tap('#bLead');await pg.wait_for_timeout(400)
            hh=await pg.evaluate("""()=>{var r=document.querySelector('#leadList .tcol .lrow');if(!r)return null;var n=r.querySelector('.nm');n.textContent='\u05e0\u05d5\u05e2\u05d4 \U0001F600 Dana 12 Abcdefghij';var h=n.getBoundingClientRect().height,cs=getComputedStyle(n);return [Math.round(h),cs.whiteSpace,cs.textOverflow]}""")
            check('דירוג: שם ארוך בעמודת קבוצה נשאר בשורה אחת'+tag,hh is not None and hh[0]<=22 and hh[1]=='nowrap',hh)
            # דירוג: שם לטיני ארוך מתקצר בסופו (תחילת השם נראית), לא בתחילתו
            import json
            await pg.evaluate("([t,m])=>window.__deliver(t,m)",[PRE[0]+'/s/p/idlong',json.dumps({'name':'Dana Levi-Cohen 12345','emoji':'🦄','pts':77,'solved':{},'look':{'sk':0,'co':1,'h':1},'jt':5,'ep':0})])
            await pg.evaluate("document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'))")
            await pg.tap('#bLead');await pg.wait_for_timeout(500)
            lv=await pg.evaluate("""()=>{var n=[...document.querySelectorAll('#leadList .nm')].filter(e=>e.textContent.indexOf('Dana')>=0)[0];if(!n)return null;var t=n.firstChild,r=document.createRange();r.setStart(t,1);r.setEnd(t,2);var a=r.getBoundingClientRect(),b=n.getBoundingClientRect();return {dir:n.dir,cut:n.scrollWidth>n.clientWidth,firstVisible:a.left>=b.left-1&&a.right<=b.right+1}}""")
            check('דירוג: שם לטיני ארוך נחתך בסופו ותחילת השם נראית'+tag,lv is not None and lv['dir']=='ltr' and lv['firstVisible'],lv)
            # דירוג: שם מעורב עברית+לטינית/ספרות שארוך מדי מקוצר בסוף השם הלוגי (באג: קיצור CSS חתך את האמצע והשאיר "12 …" או "6…")
            for i_,nm_ in enumerate(['\u05e9\u05d9\u05e8\u05d4 Shira Abcdefghijk 12','\u05ea\u05de\u05e8 \u2721 2026 \u05d0\u05e8\u05d5\u05da \u05de\u05d0\u05d5\u05d3 \u05d1\u05d9\u05d5\u05ea\u05e8']):
                await pg.evaluate("([t,m])=>window.__deliver(t,m)",[PRE[0]+'/s/p/idmix%d'%i_,json.dumps({'name':nm_,'emoji':'\U0001F984','pts':50+i_,'solved':{},'look':{'sk':0,'co':1,'h':1},'jt':5,'ep':0})])
            await pg.evaluate("document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'))")
            await pg.tap('#bLead');await pg.wait_for_timeout(500)
            mv=await pg.evaluate("""()=>[...document.querySelectorAll('#leadList .nm[data-full]')].filter(e=>/Shira|2026/.test(e.getAttribute('data-full'))).map(e=>{var t=e.textContent.replace(/[\u2066-\u2069\u200e]/g,'');return {full:e.getAttribute('data-full').slice(0,6),t:t,fits:e.scrollWidth<=e.clientWidth+1,title:e.title===e.getAttribute('data-full')}})""")
            check('דירוג: שם מעורב ארוך מתקצר בסופו הלוגי עם … ונכנס בשורה'+tag,len(mv)==2 and all(m['fits'] and m['t'].endswith('\u2026') and m['t'].startswith(m['full'][:3]) and m['title'] for m in mv),mv)
            await pg.keyboard.press('Escape');await pg.wait_for_timeout(200)
            # הודעות פעולה בחלונות ארוכים (כלי מתייוון, מארח) נשארות גלויות כשהחלון נגלל לכפתורים רחוקים מהן
            for mid,msgid in (('tkm','tkMsg'),('host','hostMsg')):
                await pg.evaluate("document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'))")
                vv=await pg.evaluate("""([mid,msgid])=>{var m=document.getElementById(mid),c=m.querySelector('.card');m.classList.add('open');var f=document.createElement('div');f.style.cssText='height:1800px';c.appendChild(f);var g=document.getElementById(msgid);g.textContent='חכו 20 שניות.';c.scrollTop=c.scrollHeight;var r=g.getBoundingClientRect(),cr=c.getBoundingClientRect();var o=r.height>0&&r.top>=cr.top-1&&r.bottom<=cr.bottom+1;f.remove();m.classList.remove('open');g.textContent='';return [o,Math.round(r.top-cr.top),Math.round(r.height)]}""",[mid,msgid])
                check('הודעת פעולה ב-'+mid+' נראית גם כשהחלון נגלל מטה'+tag,vv[0],vv)
            # התנתקות בפנקס דורשת אישור בלחיצה שנייה (טעות אגודל לא מוציאה מהמשחק)
            await pg.evaluate("document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'))")
            await pg.tap('#bNotes');await pg.wait_for_timeout(400)
            await pg.tap('#logout');await pg.wait_for_timeout(300)
            st=await pg.evaluate("({url:location.href,open:document.getElementById('notes').classList.contains('open'),t:document.getElementById('logout').textContent})")
            check('התנתקות: לחיצה אחת מבקשת אישור ולא מתנתקת'+tag,st['open'] and 'שוב' in st['t'],st)
            await pg.wait_for_timeout(4400)
            t2=await pg.evaluate("document.getElementById('logout').textContent")
            check('התנתקות: בקשת האישור פגה אחרי כמה שניות'+tag,t2=='התנתקות',t2)
            await pg.evaluate("document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'))")
            # משחקי חדר: אף משחק לא גולש אופקית מחוץ לכרטיס (באג: שורת המטבעות בכספת נחתכה בשני הצדדים)
            ids=await pg.evaluate("Object.keys(CASTLE.roomGames)")
            await pg.evaluate("['r44','r43','r42','r41','r40','r39','r38','r37','r36','r35','r34','r33','r32','r31','r30','r29','r28','r27','r26','r25','r24','r23','r22','r21','r20','r17','r16','r15'].forEach(function(k){CASTLE[k+'force']=true})")
            ov=[]
            for gid in ids*5:
                await pg.evaluate("document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'))")
                m=await pg.evaluate("""(gid)=>{var bx=document.getElementById('pza');bx.textContent='';var g=(CASTLE.r44games&&CASTLE.r44games[gid])||(CASTLE.r35games&&CASTLE.r35games[gid])||CASTLE.roomGames[gid];try{g(bx,function(){});}catch(e){return 'ERR'}
                  document.getElementById('pz').classList.add('open');return ''}""",gid)
                await pg.wait_for_timeout(250)
                o=await pg.evaluate("""()=>{var q=document.getElementById('pza').getBoundingClientRect(),o=[];document.querySelectorAll('#pza *').forEach(e=>{var r=e.getBoundingClientRect();if(r.width&&e.textContent!=='🚂'&&(r.right>q.right+1||r.left<q.left-1))o.push((e.textContent||e.tagName).slice(0,8))});return o}""")
                if o or m:ov.append(gid+':'+str(o[:2] or m))
            await pg.evaluate("['r44','r43','r42','r41','r40','r39','r38','r37','r36','r35','r34','r33','r32','r31','r30','r29','r28','r27','r26','r25','r24','r23','r22','r21','r20','r17','r16','r15'].forEach(function(k){CASTLE[k+'force']=false});document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'))")
            check('משחקי חדר (כולל ריצות 15-40 בכוח, מיון הספרים): אף משחק לא גולש מחוץ למסך'+tag,not ov,ov[:5])
            # משחקי ריצות 45-55 (כל וריאנט במפת ה-rNNgames שלו, 3 הגרלות): אף כפתור/מספר לא גולש מחוץ לכרטיס (באג: נונוגרם הערוגה, סידור הנרות וחשבון הקטקומבות גלשו ב-360px)
            await pg.evaluate("for(var i=45;i<=60;i++)CASTLE['r'+i+'force']=true")
            ov2=[]
            for mk_ in await pg.evaluate("Object.keys(CASTLE).filter(k=>/^r\\d+games$/.test(k)&&+k.slice(1,-5)>=45)"):
                for gid in await pg.evaluate("k=>Object.keys(CASTLE[k])",mk_):
                    for _ in range(3):
                        await pg.evaluate("document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'))")
                        m=await pg.evaluate("""([k,gid])=>{var bx=document.getElementById('pza');bx.textContent='';try{CASTLE[k][gid](bx,function(){});}catch(e){return 'ERR'}document.getElementById('pz').classList.add('open');return ''}""",[mk_,gid])
                        await pg.wait_for_timeout(120)
                        o=await pg.evaluate("""()=>{var q=document.getElementById('pza').getBoundingClientRect(),o=[];document.querySelectorAll('#pza *').forEach(e=>{var r=e.getBoundingClientRect();if(r.width&&(r.right>q.right+1||r.left<q.left-1))o.push((e.textContent||e.tagName).slice(0,8))});return o}""")
                        if o or m:ov2.append(mk_+':'+gid+':'+str(o[:2] or m));break
            await pg.evaluate("for(var i=45;i<=60;i++)CASTLE['r'+i+'force']=false;document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'))")
            check('משחקי ריצות 45-60: אף משחק לא גולש מחוץ לכרטיס'+tag,not ov2,ov2[:5])
            # קערות האגוזים (ריצה 67, עליית הגג): לוח המנקלה כולו בתוך הכרטיס, גם ב-360px (באג: רשת ברוחב קבוע של 340px גלשה)
            await pg.evaluate("CASTLE.r67force=true;document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'))")
            nv=await pg.evaluate("""()=>{var bx=document.getElementById('pza');bx.textContent='';CASTLE.r67games.attic_loft(bx,function(){});document.getElementById('pz').classList.add('open');var q=bx.getBoundingClientRect(),bs=[...bx.querySelectorAll('button')].filter(e=>/\\d/.test(e.textContent)),bad=bs.filter(e=>{var r=e.getBoundingClientRect();return r.right>q.right+1||r.left<q.left-1||r.width<28}).length;CASTLE.r67force=false;return [bs.length,bad]}""")
            check('קערות האגוזים: 14 קערות בתוך הכרטיס וביעד מגע של 28 פיקסלים לפחות'+tag,nv[0]==14 and nv[1]==0,nv)
            await pg.evaluate("document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'))")
            # הודעה קופצת מעל חלון פתוח: הקשה על חדר נעול במפה, ושליחת צ'אט בלי חיבור, חייבות להראות הודעה שנראית לעין
            await pg.evaluate("document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'))")
            await pg.tap('#bMap');await pg.wait_for_timeout(500)
            await pg.evaluate("""(()=>{var g=[...document.querySelectorAll('#mapWrap svg g')].filter(x=>/🔒/.test(x.textContent)&&x.querySelector('rect'))[0];g.dispatchEvent(new MouseEvent('click',{bubbles:true}))})()""")
            await pg.wait_for_timeout(500)
            tv=await pg.evaluate("""(()=>{var t=document.getElementById('toast'),m=document.querySelector('.modal.open'),r=t.getBoundingClientRect(),cs=getComputedStyle(t);return {txt:t.textContent.slice(0,12),show:t.classList.contains('show'),op:cs.opacity,parent:t.parentNode.tagName,zt:+cs.zIndex,zm:m?+getComputedStyle(m).zIndex:0,inView:r.left>=0&&r.right<=innerWidth&&r.bottom<=innerHeight&&r.top>=0,open:!!m}})()""")
            check('הודעה קופצת מעל חלון פתוח (מפה, חדר נעול): בראש הערימה ובתוך המסך'+tag,tv['open'] and tv['show'] and tv['txt'] and tv['parent']=='BODY' and tv['zt']>tv['zm'] and tv['inView'],tv)
            await pg.evaluate("document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'))")
            # RTL: סימן + או - לפני מספר בטקסט עברי מוצג משמאל למספר ("+150" ולא "150+"), גם בטקסט סטטי וגם בטקסט שנכתב אחר כך
            await pg.evaluate("var d=document.createElement('p');d.id='bidiT';d.style.cssText='position:fixed;top:5px;right:5px';document.body.appendChild(d);document.getElementById('bidiT').textContent='הפסד -30 נקודות וגם (+20)'")
            await pg.wait_for_timeout(300)
            await pg.evaluate("document.getElementById('vote').classList.add('open')");await pg.wait_for_timeout(200)
            bd=await pg.evaluate("""()=>{function chk(t){var s=t.data,o=[];for(var i=0;i<s.length;i++){if(s[i]!=='+'&&s[i]!=='-')continue;if(!/\\d/.test(s[i+1]||''))continue;var a=document.createRange();a.setStart(t,i);a.setEnd(t,i+1);var b=document.createRange();b.setStart(t,i+1);b.setEnd(t,i+2);o.push(a.getBoundingClientRect().left<b.getBoundingClientRect().left)}return o}
              var r=[],w=document.createTreeWalker(document.getElementById('bidiT'),4,null),n;while(n=w.nextNode())r=r.concat(chk(n));
              var ps=document.querySelector('#vote p').firstChild;var sv=chk(ps);document.getElementById('vote').classList.remove('open');return {dyn:r,stat:sv}}""")
            check('RTL: סימן + או - מוצג משמאל למספר (טקסט דינמי וסטטי)'+tag,len(bd['dyn'])==2 and all(bd['dyn']) and len(bd['stat'])==1 and all(bd['stat']),bd)
            # פאנל המחוברים (מארח): שורת היסטוריית כניסות שנפתחה נשארת פתוחה בריענון הטבלה כל 5 שניות (באג: הטבלה נבנתה מחדש והשורה נסגרה לבד)
            await pg.evaluate("document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'))")
            await pg.evaluate("document.getElementById('bHost').click()");await pg.wait_for_timeout(300)
            await pg.evaluate("document.getElementById('hostAdm').click()");await pg.wait_for_timeout(600)
            await pg.locator('#admT tr').nth(1).tap();await pg.wait_for_timeout(300)
            a0=await pg.evaluate("document.querySelectorAll('#admT .admH').length")
            await pg.wait_for_timeout(5800)
            a1=await pg.evaluate("document.querySelectorAll('#admT .admH').length")
            await pg.locator('#admT tr').nth(1).tap();await pg.wait_for_timeout(200)
            a2=await pg.evaluate("document.querySelectorAll('#admT .admH').length")
            check('פאנל המחוברים: שורת היסטוריה פתוחה נשארת אחרי ריענון, ונסגרת בהקשה שנייה'+tag,a0==1 and a1==1 and a2==0,[a0,a1,a2])
            await pg.evaluate("document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'))")
            check('אין שגיאות JS'+tag,not errs,errs[:2])
            await pg.context.close()
        # טלפון אופקי: ההודעה הקופצת לא מכסה את הג'ויסטיק השמאלי
        pg,errs=await mk(b,740,360);await login(pg)
        await pg.evaluate("""(()=>{var t=document.getElementById('toast');t.textContent='הודעה ארוכה מאוד מאוד שצריכה לגלוש לכמה שורות כדי לבדוק חפיפה עם הג׳ויסטיק בטלפון אופקי';t.classList.add('show');})()""")
        await pg.wait_for_timeout(300)
        ov=await pg.evaluate("""(()=>{var a=document.getElementById('toast').getBoundingClientRect(),j=document.getElementById('joyL').getBoundingClientRect(),r=document.getElementById('right').getBoundingClientRect();var ox=Math.min(a.right,j.right)-Math.max(a.left,j.left),oy=Math.min(a.bottom,j.bottom)-Math.max(a.top,j.top);var rx=Math.min(a.right,r.right)-Math.max(a.left,r.left);return [ox>0&&oy>0,rx>0]})()""")
        check('טלפון אופקי: ההודעה הקופצת לא מכסה את הג׳ויסטיק',ov[0]==False,ov)
        # טלפון אופקי: שדה ההקלדה וכפתור השליחה בצ'אט נראים בלי גלילה
        await pg.tap('#bChat');await pg.wait_for_timeout(500)
        cv=await pg.evaluate("(()=>{var c=document.querySelector('#chat .card').getBoundingClientRect(),s=document.getElementById('chatSend').getBoundingClientRect(),i=document.getElementById('chatIn').getBoundingClientRect();return [s.bottom<=c.bottom+1,i.bottom<=c.bottom+1,i.top>=c.top,Math.round(c.bottom),Math.round(s.bottom)]})()")
        check('טלפון אופקי: שדה הצ׳אט וכפתור שלח נראים בלי גלילה',cv[0] and cv[1] and cv[2],cv)
        await pg.keyboard.press('Escape')
        # טלפון קטן לאורך (360x640): כל כרטיס הצ'אט, כולל ההערה התחתונה, נכנס בלי גלילה
        pg,errs=await mk(b,360,640);await login(pg)
        await pg.tap('#bChat');await pg.wait_for_timeout(500)
        cv=await pg.evaluate("(()=>{var c=document.querySelector('#chat .card');return [c.scrollHeight,c.clientHeight]})()")
        check('טלפון 360x640: כרטיס הצ׳אט נכנס כולו בלי גלילה',cv[0]<=cv[1]+1,cv)
        await b.close()
    bad=[n for n,o in RES if not o];print('\nסה״כ %d בדיקות, נכשלו %d'%(len(RES),len(bad)));sys.exit(1 if bad else 0)
asyncio.run(main())
