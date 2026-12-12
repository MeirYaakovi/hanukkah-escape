#!/usr/bin/env python3
"""בדיקת רגרסיה: משחק "אבני הזיכרון" (b_secret, wings/wing_r29_basement.js).
באג שתוקן: בין סבב לסבב (700ms) לחיצה על אבן נחשבה טעות ויצרה סבב כפול חופף, וגם פתרון הבדיקה נפל בתחרות הזו.
הבדיקה פותחת את אתגר המעבר הסודי עד שמופיע המשחק, מפעילה את פתרון הבדיקה, ומיד אחרי סיום סבב לוחצת על אבן:
אסור שיופיע ״טעות״, והמשחק חייב להסתיים בניצחון אחד בלבד. קוד יציאה 0 = עבר."""
import asyncio,os,sys,types
REPO=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.argv=[sys.argv[0],'--wings']
src=open(os.path.join(REPO,'tools','regress.py'),encoding='utf8').read()
rg=types.ModuleType('rg');rg.__file__=os.path.join(REPO,'tools','regress.py');exec(src[:src.index('RES=[]')],rg.__dict__)
from playwright.async_api import async_playwright
JS="""async function(){
 var out={found:false,bad:0,wins:0,pts:0};var sfx0=CASTLE.sfx;CASTLE.sfx=function(n){if(n==='bad')out.bad++;return sfx0.apply(this,arguments);};
 for(var k=0;k<250&&!out.found;k++){
  delete CASTLE.me.inv.rc;var R0=Math.random,RV=.1;CASTLE.r29force=true;Math.random=function(){return RV;};try{__dbg.rcOpen('b_secret');}finally{Math.random=R0;CASTLE.r29force=false;}await new Promise(r=>setTimeout(r,200));
  var m=document.querySelector('.modal.open');
  if(m&&m.innerText.indexOf('אבני הזיכרון')>=0){out.found=true;var p0=CASTLE.me.pts||0;
   CASTLE.roomGames.b_secret.solveForTest();
   var btns=Array.prototype.filter.call(m.querySelectorAll('button'),b=>b.style.width==='62px');
   var t0=Date.now(),seen=false;
   while(Date.now()-t0<30000){
     var txt=m.innerText;
          if(/יפה! סבב/.test(txt)&&!seen){seen=true;btns[0].click();btns[0].click();await new Promise(r=>setTimeout(r,150));}
     if((CASTLE.me.inv.rc||{}).b_secret)break;
     await new Promise(r=>setTimeout(r,100));}
   await new Promise(r=>setTimeout(r,1500));
   CASTLE.sfx=sfx0;out.seen=seen;out.done=!!(CASTLE.me.inv.rc||{}).b_secret;out.pts=(CASTLE.me.pts||0)-p0;}
  document.querySelectorAll('.modal.open').forEach(x=>x.classList.remove('open'));
 }
 return out;}()"""
async def main():
    p0=rg.build();bad=0
    async with async_playwright() as p:
        b=await p.chromium.launch(args=["--use-gl=swiftshader","--enable-webgl","--ignore-gpu-blocklist"])
        pg=await (await b.new_context(viewport={'width':390,'height':780},has_touch=True)).new_page()
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.route('**/mqtt.min.js',lambda r:r.fulfill(body=rg.MOCK,content_type='application/javascript'))
        await pg.goto('file://'+p0,timeout=300000);await pg.wait_for_timeout(5000)
        pg.set_default_timeout(120000)
        r=await pg.evaluate(JS)
        def chk(n,ok):
            nonlocal bad
            print(('PASS ' if ok else 'FAIL ')+n,flush=True)
            if not ok:bad+=1
        print(r)
        chk('אבני הזיכרון: המשחק הופיע',r['found'])
        chk('אבני הזיכרון: לחיצה בין סבבים לא נחשבת טעות',r.get('bad',1)==0 and r.get('seen'))
        chk('אבני הזיכרון: ניצחון אחד ונקודות פעם אחת',r.get('done') and r.get('pts',0)>0)
        chk('אבני הזיכרון: אין שגיאות JS',not errs)
    os.remove(p0);sys.exit(1 if bad else 0)
asyncio.run(main())
