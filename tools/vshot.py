#!/usr/bin/env python3
"""צילומי מסך של חדרים בטירה. שימוש:
  python3 tools/vshot.py OUTDIR "NAME:x,z,yaw[,pitch[,y]]" ... [--room ROOMID] [--esc]
  --room: טלפורט לחדר לפני הצילומים. NAME:x,z,yaw = עמדה (yaw: 0 מביט צפונה/-z, π/2 מערבה/-x, π דרומה/+z, -π/2 מזרחה/+x)
  --esc: מסמן שהשחקן יצא מהטירה (פותח את מרפסות הבריכה).
מדפיס שגיאות JS של הדף. הדף נטען מהריפו עצמו (כולל wings/*.js)."""
import asyncio,sys,os,json
from playwright.async_api import async_playwright
REPO=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MOCK=open(os.path.join(REPO,'tools','mock_mqtt.js'),encoding='utf8').read()
def build():
    s=open(os.path.join(REPO,'index.html'),encoding='utf8').read()
    hook=("window.__v=function(x,z,y,p,h){camera.position.x=x;camera.position.z=z;camera.position.y=(h!=null?h:1.55+groundY(x,z));yaw=y;pitch=p||0;};"
          "window.__goto=function(id){var r=roomById(id);curRoom=r;camera.position.x=r.spawn[0];camera.position.z=r.spawn[1];camera.position.y=1.55+(r.y||0);yaw=r.spawn[2];if(id==='archive')drawArchive();};"
          "window.__esc=function(){me.inv=me.inv||{};me.inv.esc=1;updateLocks();};window.__walk=function(x,z){return walkOK(x,z);};"
          "window.__map=function(l){if(l!=null)mapLevel=l;renderMap();openM(\"map\");};window.__perf=function(){var n=0,l=0;scene.traverse(function(o){if(o.isMesh)n++;if(o.isLight)l++;});return {meshes:n,lights:l,lightsOn:(function(){var c=0;scene.traverse(function(o){if(o.isLight&&o.visible)c++;});return c;})(),calls:renderer.info.render.calls,tris:renderer.info.render.triangles,geo:renderer.info.memory.geometries,tex:renderer.info.memory.textures};};window.__ghost=function(){return ghost.active.length+'/'+ghost.list.length;};window.__rb=function(){return ROOMS.map(function(r){return {id:r.id,b:r.b,y:r.y||0,s:r.spawn};});};window.__rooms=function(){return ROOMS.map(function(r){return r.id;});};")
    s=s.replace("window.addEventListener('resize',resize);resize();","window.addEventListener('resize',resize);resize();"+hook,1)
    p=os.path.join(REPO,'.vshot_tmp_%d.html'%os.getpid());open(p,'w',encoding='utf8').write(s);return p
async def main():
    a=sys.argv[1:];out=a[0];os.makedirs(out,exist_ok=True)
    room=None;esc=False;views=[]
    i=1
    while i<len(a):
        if a[i]=='--room':room=a[i+1];i+=2
        elif a[i]=='--esc':esc=True;i+=1
        else:views.append(a[i]);i+=1
    p0=build();errs=[]
    async with async_playwright() as p:
        b=await p.chromium.launch(args=["--use-gl=swiftshader","--enable-webgl","--ignore-gpu-blocklist"])
        pg=await (await b.new_context(viewport={'width':390,'height':780})).new_page()
        pg.on('pageerror',lambda e:errs.append('PAGEERROR '+str(e)))
        pg.on('console',lambda m:errs.append('CONSOLE '+m.text) if m.type=='error' and 'Fetch API' not in m.text else None)
        await pg.route('**/mqtt.min.js',lambda r:r.fulfill(body=MOCK,content_type='application/javascript'))
        await pg.goto('file://'+p0,timeout=180000);await pg.wait_for_timeout(4000)
        await pg.evaluate("document.getElementById('intro').style.display='none'")
        if esc:await pg.evaluate('__esc()')
        if room:await pg.evaluate(f"__goto('{room}')")
        for v in views:
            n,c=v.split(':');f=[float(x) for x in c.split(',')]
            args=','.join(str(x) for x in f)
            await pg.evaluate(f"__v({args})");await pg.wait_for_timeout(900)
            await pg.screenshot(path=os.path.join(out,n+'.png'));print('shot',n)
        await pg.evaluate('__map()');await pg.wait_for_timeout(500);await pg.screenshot(path=os.path.join(out,'map.png'))
        print('ghost:',await pg.evaluate('__ghost()'))
        print('perf-here:',await pg.evaluate('JSON.stringify(__perf())'))
        print('rooms:',await pg.evaluate('__rooms().join(",")'))
        await b.close()
    os.remove(p0)
    print('ERRORS:',errs if errs else 'none')
asyncio.run(main())
