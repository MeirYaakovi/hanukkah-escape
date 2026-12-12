#!/usr/bin/env python3
"""בדיקות ממשק בטלפון 360x640 (צייד #4, סבב 102): משחקי חדר לא גולשים מהכרטיס ויעדי המגע של קווי לוחות הנקודות לא קטנים מ-26 פיקסלים.
מכסה: קפיצות הנרות (exit_b, עשרה כפתורים), לוח הנקודות מול ינשוף (attic_genizah, ריצה 97), נקודות וקופסאות (attic_secret, ריצה 92), נדנדת הסדנה (f2_work, ריצה 92).
שימוש: python3 tools/regress_ui2.py  (קוד יציאה 0 = הכול עבר)"""
import asyncio,os,sys
from playwright.async_api import async_playwright
REPO=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MOCK=open(os.path.join(REPO,'tools','mock_mqtt.js'),encoding='utf8').read()
RES=[]
def check(name,ok,info=''):
    RES.append((name,bool(ok)));print(('PASS ' if ok else 'FAIL ')+name+((' | '+str(info)) if (info!='' and not ok) else ''),flush=True)
JS="""([k,gid])=>{var bx=document.getElementById('pza');bx.textContent='';try{CASTLE[k][gid](bx,function(){});}catch(e){return ['ERR '+e]}document.getElementById('pz').classList.add('open');
 var q=document.getElementById('pza').getBoundingClientRect(),o=[],W=innerWidth;
 document.querySelectorAll('#pza *').forEach(function(e){var r=e.getBoundingClientRect();if(!r.width||!r.height)return;
  if(r.right>q.right+1||r.left<q.left-1||r.right>W+1||r.left<-1)o.push('out '+e.tagName+':'+(e.textContent||'').slice(0,8)+':'+Math.round(r.left)+'-'+Math.round(r.right));
  if(e.tagName=='BUTTON'&&(r.height<26||r.width<26))o.push('tiny '+e.tagName+':'+(e.textContent||'').slice(0,6)+' '+Math.round(r.width)+'x'+Math.round(r.height))});
 return o}"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=["--use-gl=swiftshader","--enable-webgl","--ignore-gpu-blocklist"])
        ctx=await b.new_context(viewport={'width':360,'height':640},has_touch=True,is_mobile=True)
        pg=await ctx.new_page();pg.set_default_timeout(120000);errs=[]
        pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.add_init_script("window.requestAnimationFrame=function(f){return setTimeout(function(){f(performance.now())},200);};")
        await pg.route('**/mqtt.min.js',lambda r:r.fulfill(body=MOCK,content_type='application/javascript'))
        async def pub(src,t,m,retain):pass
        async def sub(src,rs):pass
        await pg.expose_binding('__brokerPub',pub);await pg.expose_binding('__brokerSub',sub)
        await pg.goto('file://'+os.path.join(REPO,'index.html')+'#host',timeout=400000)
        await pg.click('#tNew');await pg.fill('#gn','משפחה');await pg.fill('#gp','test-pass-1');await pg.click('#g1');await pg.wait_for_timeout(600)
        await pg.fill('#nm','אמא');await pg.fill('#up','pw-a');await pg.click('#go');await pg.wait_for_timeout(2500)
        # צייד 4 סבב 104: בכניסה ראשונה ההודעה הקופצת לא מכסה את כפתור "הבנתי" של "איך משחקים"
        st=await pg.evaluate("(()=>{var t=document.getElementById('toast');return [document.getElementById('howto').classList.contains('open'),t.classList.contains('show')]})()")
        check('כניסה ראשונה: "איך משחקים" פתוח ואין הודעה קופצת שמכסה את תחתיתו',st[0] and not st[1],st)
        await pg.evaluate("document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'))")
        for (k,gid,nm) in (('r101games','exit_b','קפיצות הנרות'),('r97games','attic_genizah','לוח הנקודות מול ינשוף'),('r92games','attic_secret','נקודות וקופסאות'),('r92games','f2_work','נדנדת הסדנה')):
            bad=[]
            for _ in range(4):
                await pg.evaluate("for(var i=1;i<=120;i++)CASTLE['r'+i+'force']=true;document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'))")
                o=await pg.evaluate(JS,[k,gid]);await pg.wait_for_timeout(150)
                if o:bad=o[:3];break
            check(nm+': נכנס בכרטיס ב-360px וכל כפתור לפחות 26 פיקסלים',not bad,bad)
        check('אין שגיאות JS',not errs,errs[:2])
        await b.close()
    bad=[n for n,o in RES if not o];print('\nסה״כ %d בדיקות, נכשלו %d'%(len(RES),len(bad)));sys.exit(1 if bad else 0)
asyncio.run(main())
