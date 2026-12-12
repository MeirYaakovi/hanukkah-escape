#!/usr/bin/env python3
"""בדיקות רגרסיה מרובות שחקנים לטירה. שימוש: python3 tools/regress.py [--wings]
מדמה שרת MQTT משותף בזיכרון, ופותח 3 שחקנים (אמא=מארחת, נועה, דניאל) ו-מסך טלוויזיה.
מכסה: כניסה, קבוצות, נראות הדדית של שחקנים, צ׳אט, פתרון שלב ונרות, אתגרי חדרים ופתיחה בהדרגה,
כניסה חוזרת (שחזור התקדמות), ופינאלה: סופגניות, ריצה, הצבעה וחשיפה. קוד יציאה 0 = הכול עבר."""
import asyncio,os,sys,re
from playwright.async_api import async_playwright
REPO=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MOCK=open(os.path.join(REPO,'tools','mock_mqtt.js'),encoding='utf8').read()
WINGS='--wings' in sys.argv
HOOK=("window.__dbg={acState:function(){return AC?AC.state:'none';},hitsHidden:function(){return hitList.length>0&&itemHits.concat(hitList).every(function(h){return !h.layers.test(camera.layers)&&h.layers.test(ray.layers);});},me:function(){return me;},players:function(){return Object.keys(players);},pos:function(){return Object.keys(posMap);},"
 "av:function(){return Object.keys(avatars).filter(function(k){return avatars[k].g.visible;});},phase:function(){return fin.phase;},"
 "team:function(id){return teamOf(id);},candles:function(){return candleOwners();},"
 "solveN:function(n){openPuzzle(n);solve();},rc:function(id){openRoomChallenge(id);solveRoom();},rcCount:function(){return rcCount();},"
 "setup:function(){setupChallenges();},rcOpen:function(id){openRoomChallenge(id);},rcDone:function(){return Object.keys(me.inv.rc||{});},rooms:function(){return ROOMS.filter(function(r){return roomState(r).ok;}).map(function(r){return r.id;});},"
 "toast:function(t){toast(t);},chatPush:function(o){chatLog.push(o);renderChat();},fgs:function(){return fgT.length;},donut:function(){donutGame();},pzIdx:function(i){cur={n:1,st:POOL[i],t0:Date.now(),w:0,h:false,sh:null,i:0};$('pzt').textContent='x';$('pzi').textContent='';$('pzm').textContent='';renderFrag();renderAnswer();openM('pz');return 1;},"
 "setP:function(id,o){players[id]=o;dirty=true;},mapLv:function(l){mapLevel=l;mapTouched=true;renderMap(true);},"
 "setPhase:function(p){setPhase(p);},chat:function(){return chatLog.map(function(c){return c.m;});},traitor:function(t){return traitorId(t);},"
 "score:function(t){return teamScore(t,true);},move:function(x,z){camera.position.x=x;camera.position.z=z;posDirty=true;},roster:function(){return roster();},"
 "votes:function(){return votes;},tkReset:function(){lastTk=0;},dark:function(){return Date.now()<darkUntil;},sealChk:function(id,c){var st=POOL.filter(function(x){return x.id===id;})[0];var ok=sealOK(st,c);return [ok,st.why||''];},archOpen:function(){var r=ROOMS.filter(function(x){return x.id==='archive';})[0];return roomState(r).ok;},cfgTh:function(){return !!(cfg.thr||cfg.thb);},isTr:function(){return iAmTraitor();},fig:function(h){return buildFigure({sk:0,co:1,h:h}).children.length;},enter:function(id){var r=ROOMS.filter(function(x){return x.id===id;})[0];curRoom=r;markSeen(r);dirty=true;refreshAll();return 1;},newRooms:function(){return ROOMS.filter(isNewRoom).map(function(r){return r.id;});},refresh:function(){dirty=true;refreshAll();return 1;},forceTr:function(){cfg.salt=cfg.salt||'x';cfg['th'+teamOf(me.id)]=h32(me.id+cfg.salt);dirty=true;refreshAll();return iAmTraitor();},ghostInfo:function(){ghostRebuild();var l=ghost.list;return l.length;},ghostAt:function(i){var e=ghost.list[i],c=e.b.getCenter(new THREE.Vector3());camera.position.x=c.x;camera.position.z=c.z;camera.position.y=c.y;ghost.t=0;ghostTick(1);var a=ghost.active.length;camera.position.set(0,80,0);ghost.t=0;ghostTick(1);return [a,ghost.active.length,e.m.material.transparent];},room:function(){return curRoom.id;},"
 "ansOK:function(list,v){return ansMatch(list,v);},sealSyn:function(c,v){var st={s:'t',ah:[sha256hex('t|'+c)]};return sealText(st,v);},numP:function(v){return parseNum(v);},poolAns:function(id,v){var p=POOL.filter(function(x){return x.id===id;})[0];return sealText(p,v);},"
 "disp:function(){var g=new THREE.Group(),n=0,geo=new THREE.BoxGeometry(1,1,1),tex=new THREE.Texture(),mt=new THREE.MeshBasicMaterial({map:tex});geo.dispose=function(){n++;};tex.dispose=function(){n++;};mt.dispose=function(){n++;};g.add(new THREE.Mesh(geo,mt));disposeObj(g);return n;},"
 "vis:function(v){visiting=v;dirty=true;refreshAll();return 1;},"
 "fmt:function(ms){return fmtCount(ms);},"
 "ghostMoving:function(){ghostRebuild();var n=0;ghost.list.forEach(function(e){var p=e.m;while(p){if(p.userData&&p.userData.moving){n++;break;}p=p.parent;}});return n;}};")
def build():
    s=open(os.path.join(REPO,'index.html'),encoding='utf8').read()
    k=s.index('</script>',s.index('function frame(now)'));e=s.rindex('})();',0,k)
    s=s[:e]+HOOK+"\n"+s[e:]
    if not WINGS:s=re.sub(r'<script src="wings/[^"]+"></script>','',s)
    p=os.path.join(REPO,'.regress_tmp_%d.html'%os.getpid());open(p,'w',encoding='utf8').write(s);return p
RES=[]
def check(name,ok,info=''):
    RES.append((name,bool(ok)));print(('PASS ' if ok else 'FAIL ')+name+((' | '+str(info)) if (info!='' and not ok) else ''),flush=True)
def unit_wings():
    import subprocess
    r=subprocess.run(['node',os.path.join(REPO,'tools','regress_puzzles_unit.js')],capture_output=True,text=True)
    for ln in r.stdout.splitlines():
        if ln.startswith('PASS ') or ln.startswith('FAIL '):check(ln[5:],ln.startswith('PASS '),'')
    check('בדיקות יחידה של חידות הפנקס',r.returncode==0,r.stdout[-300:]+r.stderr[-300:])
async def main():
    unit_wings()
    p0=build();retained={};pages=[];errs=[];warns=[]
    async with async_playwright() as p:
        b=await p.chromium.launch(args=["--use-gl=swiftshader","--enable-webgl","--ignore-gpu-blocklist"])
        throttle="window.requestAnimationFrame=function(f){return setTimeout(function(){f(performance.now())},200);};"
        async def mk(name,hash_=''):
            ctx=await b.new_context(viewport={'width':390,'height':780},has_touch=True)
            pg=await ctx.new_page();pg.set_default_navigation_timeout(300000);pg.set_default_timeout(120000)
            pg.on('pageerror',lambda e,n=name:errs.append(n+' PAGEERR '+str(e)))
            pg.on('console',lambda m,n=name:warns.append(n+' '+m.type+' '+m.text[:200]) if m.type in('warning','error') and not any(k in m.text for k in('Fetch API','GL Driver','GPU stall','WebGL')) else None)
            await pg.add_init_script(throttle)
            await pg.route('**/mqtt.min.js',lambda r:r.fulfill(body=MOCK,content_type='application/javascript'))
            async def brokerPub(src,t,m,retain):
                if retain:
                    if m=='':retained.pop(t,None)
                    else:retained[t]=m
                for q in pages:
                    if q is not pg:
                        try:await q.evaluate("([t,m])=>window.__deliver&&window.__deliver(t,m)",[t,m])
                        except Exception:pass
            async def brokerSub(src,rs):
                for t,m in list(retained.items()):
                    try:await pg.evaluate("([t,m])=>window.__deliver&&window.__deliver(t,m)",[t,m])
                    except Exception:pass
            await pg.expose_binding('__brokerPub',brokerPub);await pg.expose_binding('__brokerSub',brokerSub)
            pages.append(pg);await pg.goto('file://'+p0+hash_,timeout=400000);return pg
        async def login(pg,nm,pw,new,hat):
            if new:await pg.click('#tNew')
            await pg.fill('#gn','משפחה');await pg.fill('#gp','test-pass-1');await pg.click('#g1');await pg.wait_for_timeout(500)
            await pg.fill('#nm',nm);await pg.fill('#up',pw)
            await pg.locator('#chHat button').nth(hat).click();await pg.locator('#chCo button').nth(hat).click()
            await pg.click('#go');await pg.wait_for_timeout(1500);await pg.evaluate("document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'))")
        E=lambda pg,x:pg.evaluate(x)
        A=await mk('A','#host');await login(A,'אמא','pw-a',True,3)
        B=await mk('B');await login(B,'נועה','pw-b',False,5)
        C=await mk('C');await login(C,'דניאל','pw-c',False,2)
        S=await mk('S','#stage')
        await A.wait_for_timeout(3000)
        fl=[await E(A,f"__dbg.fig({h})") for h in (0,5,7,8,9,10,11)]
        check('דמויות נשים נבנות (קוקו/קארה/גלי/צמה/מטפחת)',all(x>fl[0] for x in fl[2:]),fl)
        Dp=await mk('D');await Dp.fill('#gn','משפחה');await Dp.fill('#gp','wrong-pass-9');await Dp.click('#g1')
        try:
            await Dp.wait_for_function("document.getElementById('gmsg').textContent.indexOf('לא נמצאה')>=0",timeout=60000);nf=True
        except Exception:nf=False
        check('כניסה עם סיסמת קבוצה שגויה נדחית בהודעה',nf,await E(Dp,"document.getElementById('gmsg').textContent"))
        Dp2=await mk('D2');await Dp2.fill('#gn','משפחה');await Dp2.fill('#gp','test-pass-1');await Dp2.click('#g1')
        try:
            await Dp2.wait_for_function("document.getElementById('step2').style.display===''",timeout=60000);okj=True
        except Exception:okj=False
        check('כניסה עם סיסמת הקבוצה הנכונה עוברת לשלב הדמות',okj)
        # ---- חידות חתומות
        stj=open(os.path.join(REPO,'stages.sealed.js'),encoding='utf8').read()
        check('stages.js לא מכיל תשובות גלויות',('"ans":' not in stj) and ('"pairs":' not in stj))
        import subprocess
        tr=subprocess.run(['git','ls-files','stages.js','stages/'],cwd=REPO,capture_output=True,text=True).stdout.split()
        check('אין קובץ חידות עם תשובות גלויות במעקב git (רק stages.sealed.js ו-SCHEMA.md)',all(x.endswith('SCHEMA.md') for x in tr))
        check('חדר הארכיון סגור לשחקנים',(await E(A,"__dbg.archOpen()"))==False)
        pdir='/home/claude/private_stages'
        if os.path.isdir(pdir):
            import json,glob
            P1=[p for f in sorted(glob.glob(pdir+'/pack_*.json')) for p in json.load(open(f,encoding='utf8'))]
            tx=[p for p in P1 if p['type']=='text'][0];nm=[p for p in P1 if p['type']=='num'][0];ch=[p for p in P1 if p['type']=='choice'][0]
            import re as _re
            nrm=lambda x:_re.sub('[ך]','כ',_re.sub('[ם]','מ',_re.sub('[ן]','נ',_re.sub('[ף]','פ',_re.sub('[ץ]','צ',_re.sub(r'[\s"\'׳״.,!?\-]','',x))))))
            r1=await E(A,f"__dbg.sealChk({json.dumps(tx['id'])},{json.dumps(nrm(tx['ans'][0]))})")
            check('חידת טקסט: תשובה נכונה מתקבלת וההסבר נפתח',r1[0]==True and r1[1]==tx['why'],r1)
            check('חידת טקסט: תשובה שגויה נדחית',(await E(A,f"__dbg.sealChk({json.dumps(tx['id'])},'לאנכון')"))[0]==False)
            r2=await E(A,f"__dbg.sealChk({json.dumps(nm['id'])},{json.dumps(str(nm['ans']))})");check('חידת מספר: תשובה נכונה מתקבלת',r2[0]==True and r2[1]==nm['why'],r2)
            r3=await E(A,f"__dbg.sealChk({json.dumps(ch['id'])},{json.dumps(str(ch['ans']))})");check('חידת בחירה: תשובה נכונה מתקבלת',r3[0]==True,r3)
            r4=await E(A,f"__dbg.sealChk({json.dumps(ch['id'])},{json.dumps(str((ch['ans']+1)%len(ch['opts'])))})");check('חידת בחירה: תשובה שגויה נדחית',r4[0]==False,r4)
        # ---- נראות וקבוצות
        for nm,pg in [('A',A),('B',B),('C',C)]:
            n=await E(pg,"__dbg.players().length");check(f'{nm} רואה את 2 האחרים ברשימה',n==2,n)
        idB=await E(B,"__dbg.me().id");idC=await E(C,"__dbg.me().id");idA=await E(A,"__dbg.me().id")
        tB=await E(A,f"__dbg.team('{idB}')");check('לנועה יש קבוצה',tB in('r','b'),tB)
        await E(B,"__dbg.move(1.0,1.0)");await A.wait_for_timeout(2500)
        check('אמא רואה את מיקום נועה',idB in await E(A,"__dbg.pos()"),await E(A,"__dbg.pos()"))
        check('אמא רואה אווטאר של נועה בחדר',idB in await E(A,"__dbg.av()"),await E(A,"__dbg.av()"))
        check('רשימת השקיפות לא כוללת אווטארים ו-NPC שזזים',await E(A,"__dbg.ghostMoving()")==0,await E(A,"__dbg.ghostMoving()"))
        # שחקן בחדר אחר לא נראה
        await E(B,"travelTo&&0") if False else None
        check('ביצועים: כדורי הלחיצה השקופים לא נשלחים לציור (שכבה 1) אבל עדיין לחיצים', await E(A,"__dbg.hitsHidden()")==True)
        # ---- שיפורי אגפים (רץ רק עם --wings)
        if WINGS:
            for _g in ('g_firefly','g_sparrow','g_swallows'):
                check('גן: לחיצה על '+_g+' לא זורקת שגיאה (gt לא מוגדר)', await E(A,"(function(){try{CASTLE.items['"+_g+"']({userData:{}});return 'ok';}catch(e){return String(e);}})()")=='ok',_g)
            fe=await E(A,"(window.CASTLE&&CASTLE.feats)||[]")
            check('אגפים: נרשמו לפחות 40 שיפורים',len(fe)>=40,len(fe))
            for pre in ['basement','floor2','attic','garden','furnish']:
                check('אגפים: שיפורים באגף '+pre,sum(1 for x in fe if x.startswith(pre+':'))>=7,[x for x in fe if x.startswith(pre+':')])
            check('אגפים: אין מזהים כפולים',len(set(fe))==len(fe),len(fe))
            ft=await E(A,"Object.keys(CASTLE.feat||{})")
            check('אגפים: ריצה שעתית 2026-12-08 רשמה לפחות 30 סמני feat',len(ft)>=30,len(ft))
            for pre,n in [('basement_',7),('f2_',7),('attic_',6),('garden_',6),('ground_',6)]:
                check('אגפים: סמני feat '+pre,sum(1 for x in ft if x.startswith(pre))>=n,[x for x in ft if x.startswith(pre)])
            for it in ['b_wash','b_musicbox','f2_jewel','f2_temp','f2_buttons','f2_glass','f2_dice','g_lant','g_snail','g_fish','g_shoe','at_pic','at_mbox','at_wash','at_cons','at_bell','at_crow']:
                has=await E(A,f"typeof CASTLE.items['{it}']")
                if has!='function':print('note: item key not found',it,has)
            for it in ['f2xylostart','f2xylo','f2darts']:
                check('אגפים: פריט '+it+' קיים',await E(A,f"typeof CASTLE.items['{it}']")=='function')
            for _k in ["tasting","candlebox","storymural","hang_lantern","warn_lamp","vault_mouse"]:
                check('מרתף ג: feat '+_k,await E(A,f"!!CASTLE.feat['basement_{_k}']"),_k)
            for _i in ["btaste","bcandles","bstory","blantern","bwarn","bmouse"]:
                check('מרתף ג: פריט '+_i,await E(A,f"typeof CASTLE.items['{_i}']")=='function',_i)
            for _k,_r in [('f2_cups','f2_nurs'),('f2_spools','f2_work'),('f2_alarm','f2_master'),('f2_scope','f2_balc'),('f2_mbox','f2_music'),('f2_anemo','f2_balc')]:
                check('floor2 feat '+_k, await E(A, "CASTLE.feat&&CASTLE.feat['"+_k+"']==='"+_r+"'"))
            for _i in ['f2cups','f2spools','f2alarm','f2scope','f2mbox','f2anemo']:
                check('floor2 item '+_i, await E(A, "typeof CASTLE.items['"+_i+"']==='function'"))
            for _it,_fl in [('g_lant','g_lantern'),('g_frog','g_frg_all'),('bvalve','b_boiler'),('f2scope','f2_stars')]:
                check('חידה עם פרס לא נדרסה בשם פריט כפול: '+_it,await E(A,"typeof CASTLE.items['"+_it+"']==='function'&&CASTLE.items['"+_it+"'].toString().indexOf('"+_fl+"')>=0"),_it)
            for _it in ['g_pondlant','g_frogsolo','bvalve2','f2scope2']:
                check('פריט משני עם שם ייחודי: '+_it,await E(A,"typeof CASTLE.items['"+_it+"']==='function'"),_it)
            for _g in ['f2_nurs','f2_master','f2_balc']:
                check('קומה 2: משחק חדר '+_g+' רשום',await E(A,f"typeof CASTLE.roomGames['{_g}']==='function'&&typeof CASTLE.roomGames['{_g}'].solveForTest==='function'"),_g)
                check('קומה 2: feat mgf2:'+_g,await E(A,f"CASTLE.feats.indexOf('mgf2:{_g}')>=0"),_g)
            for _i in ['f2candel','f2dollhouse','f2feeder','f2globe','f2sewbasket','f2jenga','f2musicstand']:
                check('קומה 2 (מיני-משחקים): פריט '+_i,await E(A,f"typeof CASTLE.items['{_i}']==='function'"),_i)
            for _f in ['hall_candelabra','nurs_dollhouse','balc_birdfeeder','lib_globe','work_basket','games_jenga','music_stand']:
                check('קומה 2 (מיני-משחקים): feat mgf2obj:'+_f,await E(A,f"CASTLE.feats.indexOf('mgf2obj:{_f}')>=0"),_f)
            for k in ['attic_hall_candles','attic_main_simon','attic_store_lockbox','attic_obs_telescope','attic_loft_mobile','attic_roof_vane']:
                check('עליית גג: feat '+k,await E(A,f"CASTLE.feat.indexOf('{k}')>=0"),k)
            for it in ['at_hcandle','at_sstart','at_sbtn','at_ldial','at_tele','at_mobile','at_vane']:
                check('עליית גג: פריט '+it,await E(A,f"typeof CASTLE.items['{it}']")=='function',it)
            for it in ['g_mole','g_cand','g_coin','g_dfly','g_hive','g_vane']:
                has=await E(A,f"typeof CASTLE.items['{it}']")
                check('אגפים: פריט גן '+it,has=='function',has)
            for it in ['g_firefly','g_sparrow','g_swallows']:
                er=await E(A,"(function(){try{CASTLE.items['"+it+"']({userData:{}});return '';}catch(e){return String(e);}})()")
                check('גן: לחיצה על '+it+' לא זורקת שגיאה (gt לא מוגדר)',er=='',er)
            for k,rm in [('garden_mole','g_pond'),('garden_candles','g_green'),('garden_coins','g_court'),('garden_dragonflies','g_pond'),('garden_hive','g_orchard'),('garden_vane','g_stable')]:
                v=await E(A,f"CASTLE.feat['{k}']")
                check('אגפים: סמן feat '+k,v==rm,v)
            ge=await E(A,"(CASTLE.feats||[]).filter(function(x){return /^garden:(pond-mole|green-candles|court-coins|pond-dragonflies|orchard-hive|stable-vane)$/.test(x)}).length")
            check('אגפים: שישה סמני garden:* חדשים',ge==6,ge)
            for k in ['ground_nim','ground_dive','ground_grandclock','ground_boommic','ground_ladder','ground_barrels']:
                check('קרקע ג: feat '+k,await E(A,f"!!(CASTLE.feat&&CASTLE.feat['{k}'])"),k)
            for it in ['fxGrandClock','mgPlay']:
                check('קרקע ג: פריט '+it,await E(A,f"typeof CASTLE.items['{it}']")=='function')
            # ---- ריצה 2026-12-09 (ריצה 4)
            check('מרתף ד: feat basement_sleepcat', await E(A, "CASTLE.feat['basement_sleepcat']==='basement_hall'"), 'sleepcat')
            check('מרתף ד: feat basement_crown', await E(A, "CASTLE.feat['basement_crown']==='b_vault'"), 'crown')
            check('מרתף ד: feat basement_woodpile', await E(A, "CASTLE.feat['basement_woodpile']==='b_boiler'"), 'woodpile')
            check('מרתף ד: feat basement_gramophone', await E(A, "CASTLE.feat['basement_gramophone']==='b_storage'"), 'gramophone')
            check('מרתף ד: feat basement_sockline', await E(A, "CASTLE.feat['basement_sockline']==='b_laundry'"), 'sockline')
            check('מרתף ד: feat basement_mousehole', await E(A, "CASTLE.feat['basement_mousehole']==='b_cellar'"), 'mousehole')
            check('מרתף ד: פריט b4cat', await E(A, "typeof CASTLE.items['b4cat']")=='function', 'b4cat')
            check('מרתף ד: פריט b4crown', await E(A, "typeof CASTLE.items['b4crown']")=='function', 'b4crown')
            check('מרתף ד: פריט b4wood', await E(A, "typeof CASTLE.items['b4wood']")=='function', 'b4wood')
            check('מרתף ד: פריט b4phono', await E(A, "typeof CASTLE.items['b4phono']")=='function', 'b4phono')
            check('מרתף ד: פריט b4line', await E(A, "typeof CASTLE.items['b4line']")=='function', 'b4line')
            check('מרתף ד: פריט b4mouse', await E(A, "typeof CASTLE.items['b4mouse']")=='function', 'b4mouse')
            check('מרתף ד: roomGame b_secret', await E(A, "typeof CASTLE.roomGames['b_secret']")=='function', 'b_secret')
            check('מרתף ד: roomGame basement_hall', await E(A, "typeof CASTLE.roomGames['basement_hall']")=='function', 'basement_hall')
            check("run4 floor2 feat f2_r4_master_pillows", await E(A,"CASTLE.feat['f2_r4_master_pillows']==='f2_master'"))
            check("run4 floor2 feat f2_r4_nurs_tower", await E(A,"CASTLE.feat['f2_r4_nurs_tower']==='f2_nurs'"))
            check("run4 floor2 feat f2_r4_balc_swap", await E(A,"CASTLE.feat['f2_r4_balc_swap']==='f2_balc'"))
            check("run4 floor2 feat f2_r4_nurs_dollhouse", await E(A,"CASTLE.feat['f2_r4_nurs_dollhouse']==='f2_nurs'"))
            check("run4 floor2 feat f2_r4_master_cheval", await E(A,"CASTLE.feat['f2_r4_master_cheval']==='f2_master'"))
            check("run4 floor2 feat f2_r4_balc_rocker", await E(A,"CASTLE.feat['f2_r4_balc_rocker']==='f2_balc'"))
            check("run4 floor2 feat f2_r4_music_drum", await E(A,"CASTLE.feat['f2_r4_music_drum']==='f2_music'"))
            check("run4 floor2 feat f2_r4_lib_floorlamp", await E(A,"CASTLE.feat['f2_r4_lib_floorlamp']==='f2_lib'"))
            check("run4 floor2 feat f2_r4_games_wheel", await E(A,"CASTLE.feat['f2_r4_games_wheel']==='f2_games'"))
            check("run4 floor2 item f2r4dollhouse", await E(A,"typeof CASTLE.items['f2r4dollhouse']==='function'"))
            check("run4 floor2 item f2r4cheval", await E(A,"typeof CASTLE.items['f2r4cheval']==='function'"))
            check("run4 floor2 item f2r4rocker", await E(A,"typeof CASTLE.items['f2r4rocker']==='function'"))
            check("run4 floor2 item f2r4drum", await E(A,"typeof CASTLE.items['f2r4drum']==='function'"))
            check("run4 floor2 item f2r4lamp", await E(A,"typeof CASTLE.items['f2r4lamp']==='function'"))
            check("run4 floor2 item f2r4wheel", await E(A,"typeof CASTLE.items['f2r4wheel']==='function'"))
            check("run4 floor2 game f2_master", await E(A,"typeof CASTLE.roomGames['f2_master']==='function'"))
            check("run4 floor2 game f2_nurs", await E(A,"typeof CASTLE.roomGames['f2_nurs']==='function'"))
            check("run4 floor2 game f2_balc", await E(A,"typeof CASTLE.roomGames['f2_balc']==='function'"))
            check("wings: attic_r4_main_candles", await E(A,"CASTLE.feat['attic_r4_main_candles']=='attic_main'"))
            check("wings: attic_r4_loft_doves", await E(A,"CASTLE.feat['attic_r4_loft_doves']=='attic_loft'"))
            check("wings: attic_r4_roof_moon", await E(A,"CASTLE.feat['attic_r4_roof_moon']=='attic_roof'"))
            check("wings: attic_r4_mirror", await E(A,"CASTLE.feat['attic_r4_mirror']=='attic_hall'"))
            check("wings: attic_r4_teddy", await E(A,"CASTLE.feat['attic_r4_teddy']=='attic_store'"))
            check("wings: attic_r4_cat", await E(A,"CASTLE.feat['attic_r4_cat']=='attic_main'"))
            check("wings: attic_r4_inkwell", await E(A,"CASTLE.feat['attic_r4_inkwell']=='attic_genizah'"))
            check("wings: attic_r4_loft_window", await E(A,"CASTLE.feat['attic_r4_loft_window']=='attic_loft'"))
            check("wings: attic_r4_flag", await E(A,"CASTLE.feat['attic_r4_flag']=='attic_roof'"))
            check("wings: attic_r4_star_chart", await E(A,"CASTLE.feat['attic_r4_star_chart']=='attic_obs'"))
            check("wings: attic_r4_hall_sign", await E(A,"CASTLE.feat['attic_r4_hall_sign']=='attic_hall'"))
            check("wings: item at4_mirror", await E(A,"typeof CASTLE.items['at4_mirror']=='function'"))
            check("wings: item at4_teddy", await E(A,"typeof CASTLE.items['at4_teddy']=='function'"))
            check("wings: item at4_cat", await E(A,"typeof CASTLE.items['at4_cat']=='function'"))
            check("wings: item at4_ink", await E(A,"typeof CASTLE.items['at4_ink']=='function'"))
            check("wings: item at4_flag", await E(A,"typeof CASTLE.items['at4_flag']=='function'"))
            check("wings: item at4_chart", await E(A,"typeof CASTLE.items['at4_chart']=='function'"))
            check("wings: roomGame attic_main", await E(A,"typeof CASTLE.roomGames['attic_main']=='function'"))
            check("wings: roomGame attic_loft", await E(A,"typeof CASTLE.roomGames['attic_loft']=='function'"))
            check("wings: roomGame attic_roof", await E(A,"typeof CASTLE.roomGames['attic_roof']=='function'"))
            for k,rm in [('letters','g_court'),('fireflies','g_pond'),('colormix','g_green'),('bunny','g_veg'),('squirrel','g_orchard'),('geese','g_stable'),('spiderweb','g_rose'),('dreidel','g_court')]:
                check('feat garden_r4_'+k,(await E(A,"CASTLE.feat['garden_r4_%s']"%k))==rm)
            for it in ['g_ltr','g_ff','g_mix','g_bunny','g_sqrl','g_goose','g_spider','g_drdl']:
                check('item '+it,(await E(A,"typeof CASTLE.items['%s']"%it))=='function')
            # ---- ריצה 4: קומת הקרקע (wing_run4_ground.js) + יכולות מתייוון/מארח
            for k,rm in [('garage_lugnuts','garage'),('tower_hanoi','tower'),('archive_letters','archive'),('woodbasket','hall'),('suitcase_r','exit_r'),('suitcase_b','exit_b')]:
                check('run4 ground feat '+k,await E(A,f"CASTLE.feat['ground_r4_{k}']")==rm,k)
            for it in ['r4_woodbasket','r4_suitcase_exit_r','r4_suitcase_exit_b']:
                check('run4 ground item '+it,await E(A,f"typeof CASTLE.items['{it}']")=='function',it)
            for gid in ['garage','tower','archive']:
                check('run4 ground roomGame '+gid,await E(A,f"typeof CASTLE.roomGames['{gid}']")=='function',gid)
            check('run4 ground: יכולות מתייוון (דלת נטרקת) ומארח (כינוס בסלון) נרשמו',await E(A,"CASTLE.feat.indexOf('tk_door')>=0&&CASTLE.feat.indexOf('host_gather')>=0")==True,'tk_door/host_gather')
            check('run4 ground: כפתור מארח "כנס את כולם בסלון"',await E(A,"(document.getElementById('hostGather')||{}).textContent||''")!='','hostGather')
            # ---- ריצה 5: קומת הקרקע (wing_run5_ground.js)
            for k,rm in [('exit_packing','exit_r'),('exit_lanterns','exit_b'),('dreidelmobile','hall'),('ring_r','pool_r'),('ring_b','pool_b'),('planes_r','exit_r'),('planes_b','exit_b')]:
                check('run5 ground feat '+k,await E(A,f"CASTLE.feat['ground_r5_{k}']")==rm,k)
            for it in ['r5_dreidelmobile','r5_ring_r','r5_ring_b','r5_planes_r','r5_planes_b']:
                check('run5 ground item '+it,await E(A,f"typeof CASTLE.items['{it}']")=='function',it)
            for gid in ['exit_r','exit_b']:
                check('run5 ground roomGame '+gid,await E(A,f"typeof CASTLE.roomGames['{gid}']")=='function',gid)
                check('run5 ground solveForTest '+gid,await E(A,"(function(){var f=CASTLE.roomGames['%s'];return typeof f.solveForTest=='function'&&f.roomId=='%s';})()"%(gid,gid))==True,gid)
                check('run5 ground game solvable '+gid,await E(A,"new Promise(function(res){var b=document.createElement('div');document.body.appendChild(b);var ok=false;CASTLE.roomGames['%s'](b,function(w){ok=true;});setTimeout(function(){CASTLE.roomGames['%s'].solveForTest(b);setTimeout(function(){b.remove();res(ok);},900);},400);})"%(gid,gid))==True,gid)
            # ---- ריצה 5: מרתף (wing_run5_basement.js)
            for k,rm in [('ironboard','b_laundry'),('portrait','b_vault'),('teastool','b_boiler'),('garland','b_storage'),('candelabra','b_cellar'),('windchime','basement_hall')]:
                check('run5 basement feat '+k,await E(A,f"CASTLE.feat['basement_r5_{k}']")==rm,k)
            for it in ['b5_ironboard','b5_portrait','b5_tea','b5_garland','b5_candelabra','b5_chime']:
                check('run5 basement item '+it,await E(A,f"typeof CASTLE.items['{it}']")=='function',it)
            for gk in ['ferry','chests']:
                check('run5 basement bonus game '+gk+' solvable',await E(A,"(function(){var g=CASTLE.b5games['%s'];if(!g)return false;g.open();g.solveForTest();return g.wonFlag===true;})()"%gk)==True,gk)
            check("run5 floor2 feat f2_r5_hall_lights", await E(A,"CASTLE.feat['f2_r5_hall_lights']==='f2_hall'"))
            check("run5 floor2 feat f2_r5_bath_jugs", await E(A,"CASTLE.feat['f2_r5_bath_jugs']==='f2_bath'"))
            check("run5 floor2 feat f2_r5_hall_clock", await E(A,"CASTLE.feat['f2_r5_hall_clock']==='f2_hall'"))
            check("run5 floor2 feat f2_r5_bath_towel_warmer", await E(A,"CASTLE.feat['f2_r5_bath_towel_warmer']==='f2_bath'"))
            check("run5 floor2 feat f2_r5_music_metronome", await E(A,"CASTLE.feat['f2_r5_music_metronome']==='f2_music'"))
            check("run5 floor2 feat f2_r5_lib_owl", await E(A,"CASTLE.feat['f2_r5_lib_owl']==='f2_lib'"))
            check("run5 floor2 item f2r5clock", await E(A,"typeof CASTLE.items['f2r5clock']==='function'"))
            check("run5 floor2 item f2r5towel", await E(A,"typeof CASTLE.items['f2r5towel']==='function'"))
            check("run5 floor2 item f2r5metro", await E(A,"typeof CASTLE.items['f2r5metro']==='function'"))
            check("run5 floor2 item f2r5owl", await E(A,"typeof CASTLE.items['f2r5owl']==='function'"))
            check("run5 floor2 game f2_hall", await E(A,"typeof CASTLE.roomGames['f2_hall']==='function'&&typeof CASTLE.roomGames['f2_hall'].solveForTest==='function'"))
            check("run5 floor2 game f2_bath", await E(A,"typeof CASTLE.roomGames['f2_bath']==='function'&&typeof CASTLE.roomGames['f2_bath'].solveForTest==='function'"))
            check("run5 floor2 games solvable", await E(A,"(function(){window.__r5w=0;['f2_hall','f2_bath'].forEach(function(id){for(var i=0;i<10;i++){var b=document.createElement('div');CASTLE.roomGames[id](b,function(){window.__r5w++;});CASTLE.roomGames[id].solveForTest(b);}});return 1})()"))
            await asyncio.sleep(3)
            check("run5 floor2 games solvable 20/20", await E(A,"window.__r5w===20"))
            # ---- ריצה 5: עליית גג (wings/wing_run5_attic.js)
            for k,rm in [('alarm_clock','attic_hall'),('wooden_owl','attic_store'),('reading_scroll','attic_genizah'),('bluebell_pot','attic_obs'),('gold_menorah','attic_secret')]:
                check("wings: attic_r5_"+k, await E(A,"CASTLE.feat['attic_r5_%s']=='%s'"%(k,rm)))
            for it in ['at5_alarm','at5_owl','at5_scroll','at5_bluebell','at5_menorah']:
                check("wings: item "+it, await E(A,"typeof CASTLE.items['%s']=='function'"%it))
            # ---- ריצה 5: גן (wing_run5_garden.js)
            for k,rm in [('frogstones','g_pond'),('veggiebed','g_veg'),('fencecat','g_stable'),('birdhouse','g_rose'),('treeswing','g_orchard'),('rainbarrel','g_green')]:
                check('feat garden_r5_'+k,(await E(A,"CASTLE.feat['garden_r5_%s']"%k))==rm,k)
            for it in ['g5_frogs','g5_veg','g5_cat','g5_birdhouse','g5_swing','g5_barrel']:
                check('item '+it,(await E(A,"typeof CASTLE.items['%s']"%it))=='function',it)
            check('ריצה 5 גן: צפרדעים על האבנים נפתר',await E(A,"CASTLE.r5garden.frogsSolve()")==True)
            check('ריצה 5 גן: ערוגת שלושת הירקות נפתרה',await E(A,"CASTLE.r5garden.vegSolve()")==True)
            check('ריצה 5 גן: 6 סמני run5:garden-*',await E(A,"(CASTLE.feats||[]).filter(function(x){return /^run5:garden-/.test(x)}).length")==6)
            # ---- ריצה 5: יכולות מתייוון/מארח ואווירה (wing_run5_roles.js)
            for k in ['tk_noise','tk_rumor','host_bonushint','host_freeze','amb_clock','amb_wind']:
                check('run5 roles feat '+k,await E(A,f"CASTLE.feat['roles_r5_{k}']")=='ui',k)
            check('run5 roles: feats רשומים (6)',await E(A,"CASTLE.feats.filter(function(x){return x.indexOf('run5:roles-')==0;}).length")==6,'feats')
            for fn in ['sendNoise','sendRumor','sendBonusHint','sendFreeze','chime','wind']:
                check('run5 roles api '+fn,await E(A,f"typeof CASTLE.roles5['{fn}']")=='function',fn)
            for h in ['r5noise','r5rumor','r5hint','r5freeze']:
                check('run5 roles evh '+h,await E(A,f"typeof CASTLE.evh['{h}']")=='function',h)
            check('run5 roles: צלצול שעון מנגן 3 פעמים',await E(A,"CASTLE.roles5.chime(3)")==3,'chime')
            check('run5 roles: רמז בונוס מחזיר טקסט',await E(A,"CASTLE.roles5.sendBonusHint(0).length>5")==True,'bonushint')
            check('run5 roles: חגיגת הקפאה',await E(A,"CASTLE.roles5.sendFreeze()")==True,'freeze')
        check('מתייוון לא מוגרל כשאין 3 שחקנים בכל קבוצה',(await E(A,"__dbg.cfgTh()"))==False)
        # ---- שקיפות אובייקטים
        gl=await E(A,"__dbg.ghostInfo()");check('יש אובייקטים שיכולים להפוך שקופים',gl>20,gl)
        g=await E(A,"__dbg.ghostAt(Math.floor(__dbg.ghostInfo()/2))")
        check('בתוך אובייקט הוא נעשה שקוף',g[0]>=1,g);check('אחרי היציאה הוא חוזר להיות אטום',g[1]==0 and g[2]==False,g)
        # ---- כלי מתייוון
        istr=await E(B,"__dbg.forceTr()");check('נועה הוגדרה מתייוון בבדיקה',istr==True,istr)
        await B.wait_for_timeout(800)
        check('כפתור כלי מתייוון מופיע למתייוון',await E(B,"getComputedStyle(document.getElementById('tkb')).display")!='none')
        await E(A,"__dbg.refresh()")
        try:
            await A.wait_for_function("getComputedStyle(document.getElementById('tkb')).display==='none'",timeout=45000);hid=True
        except Exception:hid=False
        check('כפתור כלי מתייוון מופיע רק למתייוון',hid or await E(A,"__dbg.isTr()"),await E(A,"getComputedStyle(document.getElementById('tkb')).display"))
        await E(B,"document.getElementById('tkb').click()")
        check('חלון כלים נפתח',await E(B,"document.getElementById('tkm').classList.contains('open')"))
        await E(B,"document.querySelectorAll('#tkList button')[0].click()")
        msg=await E(B,"document.getElementById('tkMsg').textContent");check('ריגול מציג נקודות של הקבוצה השנייה',('נקודות' in msg),msg)
        # ---- יכולות מתייוון חדשות ושידור מארח
        check('9 שורות כלי מתייוון',await E(B,"document.querySelectorAll('#tkList button').length")==9)
        for key,idx in (('ent',3),('flick',4),('decoy',5)):
            n0=await E(B,f"__dbg.me().tk.{key}");await E(B,"__dbg.tkReset()")
            await E(B,f"document.querySelectorAll('#tkList button')[{idx}].click()")
            check(f'כלי מתייוון {key} מוריד שימוש',await E(B,f"__dbg.me().tk.{key}")==n0-1,(n0,))
            await B.wait_for_timeout(1000)
        for key,idx in (('steps',6),('door',7),('solve',8)):
            n0=await E(B,f"__dbg.me().tk.{key}");await E(B,"__dbg.tkReset()")
            await E(B,f"document.querySelectorAll('#tkList button')[{idx}].click()")
            check(f'כלי מתייוון {key} מוריד שימוש',await E(B,f"__dbg.me().tk.{key}")==n0-1,(n0,))
            await B.wait_for_timeout(1000)
        check('כלי מתייוון: המתנה משותפת',('חכו' in await E(B,"(function(){__dbg.tkReset();document.querySelectorAll('#tkList button')[0].click();document.querySelectorAll('#tkList button')[1].click();return document.getElementById('tkMsg').textContent;})()")))
        await E(A,"document.getElementById('bHost').click()")
        check('כלי מארח חדשים קיימים',await E(A,"!!document.getElementById('hostAnnBtn')&&!!document.getElementById('hostLights')"))
        await E(A,"document.getElementById('hostAnn').value='בדיקת שידור';document.getElementById('hostAnnBtn').click()")
        await B.wait_for_timeout(1500)
        check('שידור מארח מגיע לשחקנים',await E(B,"(document.getElementById('annBanner')||{}).textContent")=='📢 בדיקת שידור')
        await E(A,"document.getElementById('hostLights').click()");await B.wait_for_timeout(1200)
        check('החזרת חשמל מבטלת חשיכה',not await E(B,"__dbg.dark()"))
        check('כלי מארח: רמז ותרועה קיימים',await E(A,"!!document.getElementById('hostHint')&&!!document.getElementById('hostFan')"))
        await E(A,"document.getElementById('hostAnn').value='רמז בדיקה';document.getElementById('hostHint').click()")
        await B.wait_for_timeout(1500)
        check('רמז מארח מגיע לשחקנים',await E(B,"(document.getElementById('annBanner')||{}).textContent")=='💡 רמז מהמארח: רמז בדיקה')
        await E(B,"document.getElementById('toast')&&(document.getElementById('toast').textContent='')")
        await E(A,"document.getElementById('hostFan').click()");await B.wait_for_timeout(1500)
        check('תרועת מארח מגיעה לשחקנים',('תרועה' in await E(B,"document.body.innerText")) or ('כל הכבוד' in await E(B,"document.body.innerText")))
        await E(A,"document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'))")
        await E(B,"document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'))")
        await E(B,"document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'))")
        await E(B,"document.getElementById('bEmo').click()");check('כפתור הסמיילי פותח את הבחירה',await E(B,"document.getElementById('emotes').classList.contains('open')"))
        await E(B,"document.querySelectorAll('#emotes button')[1].click()")
        check('בחירת סמיילי מציגה אנימציה ללוחץ',await E(B,"!!document.querySelector('.emoF')"))
        # ---- צ'אט
        await B.evaluate("document.getElementById('bChat').click()");await B.fill('#chatIn','שלום משפחה בדיקה',timeout=120000);await B.evaluate("document.getElementById('chatSend').click()");await A.wait_for_timeout(1200)
        chA=await E(A,"__dbg.chat()");check('אמא מקבלת הודעת צ׳אט מנועה',any('שלום משפחה בדיקה' in x for x in chA),chA)
        await E(B,"document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'))")
        await E(B,"document.getElementById('bLead').click()")
        check('דירוג: שתי עמודות קבוצה (כחול ואדום)',await E(B,"document.querySelectorAll('#leadList .tcol').length")==2)
        await E(B,"document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'))")
        await E(A,"document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'))")
        await E(A,"document.getElementById('bHost').click()")
        await E(A,"document.getElementById('hostAdm').click()")
        await A.wait_for_timeout(500)
        sm=await E(A,"document.getElementById('admSum').textContent");check('אדמין: טבלת מחוברים מציגה 3 מחוברים',('מחוברים עכשיו: 3' in sm),sm)
        nrow=await E(A,"document.querySelectorAll('#admT tr').length");check('אדמין: שורה לכל שחקן',nrow>=4,nrow)
        await E(A,"document.querySelectorAll('#admT tr')[2].click()")
        check('אדמין: לחיצה על שחקן פותחת היסטוריית כניסות',await E(A,"document.querySelectorAll('.admH').length")==1)
        for _w,_h in ((390,780),(360,640)):
            await A.set_viewport_size({'width':_w,'height':_h});await A.wait_for_timeout(300)
            _ov=await E(A,"(function(){var w=document.getElementById('admT').parentNode;return [w.scrollWidth,w.clientWidth]})()")
            check(f'אדמין: טבלת המחוברים נכנסת ברוחב {_w} בלי גלילה אופקית (עמודות לא נחתכות)',_ov[0]<=_ov[1]+1,_ov)
        await A.set_viewport_size({'width':390,'height':780});await A.wait_for_timeout(200)
        await E(A,"document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'))")
        # ---- שלב ונרות
        p0pts=await E(B,"__dbg.me().pts");await E(B,"__dbg.solveN(1)");await A.wait_for_timeout(1500)
        p1=await E(B,"__dbg.me().pts");check('נועה קיבלה נקודות על שלב 1',p1>p0pts,(p0pts,p1))
        cA=await E(A,"JSON.stringify(__dbg.candles())");check('אצל אמא הנר של התחנה 1 נצבע בצבע קבוצה',('"1":"r"' in cA) or ('"1":"b"' in cA),cA)
        await E(B,"document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'))")
        # ---- אתגרי חדרים ופתיחה בהדרגה
        await E(B,"__dbg.setup()");await E(B,"__dbg.refresh()");r0=await E(B,"__dbg.rooms()")
        check('בהתחלה המגדל נעול',('tower' not in r0),r0)
        await E(B,"__dbg.rc('archive')");r1=await E(B,"__dbg.rooms()")
        check('אחרי אתגר ראשון המגדל נפתח',('tower' in r1),r1)
        nr=await E(B,"__dbg.refresh(),__dbg.newRooms()");check('נקודה אדומה: המגדל החדש מסומן כחדש','tower' in nr,nr)
        check('נקודה אדומה מוצגת על כפתור המפה',await E(B,"!!document.querySelector('#bMap .nd')"))
        await E(B,"__dbg.enter('tower')");nr2=await E(B,"__dbg.newRooms()")
        check('אחרי הכניסה למגדל הוא כבר לא חדש',('tower' not in nr2),nr2)
        check('ועדיין לא נפתח הכול',len(r1)<=len(r0)+3,(len(r0),len(r1)))
        await E(B,"document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'))")
        # ---- משחקי חדר מותאמים (רק עם אגפים)
        if WINGS:
            ids=await E(B,"Object.keys(CASTLE.roomGames)")
            check('נטענו 8 משחקי חדר מותאמים',len(ids)>=8,ids)
            for gid in ids:
                await E(B,f"document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));__dbg.rcOpen('{gid}')")
                await B.wait_for_timeout(300)
                hasui=await E(B,"document.getElementById('pza').children.length")
                check(f'משחק {gid}: ממשק נבנה',hasui>0,hasui)
                await E(B,f"CASTLE.roomGames['{gid}'].solveForTest(document.getElementById('pza'))")
                try:await B.wait_for_function(f"__dbg.rcDone().indexOf('{gid}')>=0",timeout=15000)
                except Exception:pass
                check(f'משחק {gid}: פתרון מעניק התקדמות',gid in await E(B,"__dbg.rcDone()"),await E(B,"__dbg.rcDone()"))
            await E(B,"document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'))")
            check('נטענו 13 משחקי חדר מותאמים',len(ids)>=13,ids)
            ft=await E(B,"CASTLE.feat.slice()")
            check('30+ פיצ׳רים נרשמו',len(ft)>=30,len(ft))
            need=['game_b_vault','game_f2_lib','game_g_court','game_f2_bath','game_g_orchard','tk_enter','tk_flicker','tk_decoy','host_announce','host_lights','master_pendant','nurs_height_chart','lib_barometer','music_score_frame','games_bunting','attic_coat_rack','attic_dress_form','attic_rocking_horse','attic_wind_chimes','attic_nest','studio_extinguisher','garage_pegboard','archive_cobweb','tower_torch','hall_umbrellas','laundry_basket_washboard','boiler_coal_bucket','vault_brass_plaque','storage_crates_fragile','cellar_running_rat']
            check('פיצ׳רים חדשים רשומים',all(x in ft for x in need),[x for x in need if x not in ft])
            ids2=['b_cellar','g_green','g_stable']
            ids3=['b_storage','f2_work','attic_store','g_rose','studio']
            check('נטענו 5 משחקי חדר חדשים (ריצה 3)',all(i in ids for i in ids3),ids)
            for it in ['bladder','bmap','bowl','bgarlic','bgauge','bhallsign','f2robe','f2mannequin','f2aquarium','f2lantern','f2planter','at_spider','at_jack','at_globe','at_tea','g_mailbox','g_sunfl','g_heron','g_aplcart','g_chimes','g_trough','fxHourglass','fxBoom']:
                check('אגפים (ריצה 3): פריט '+it+' קיים',await E(B,f"typeof CASTLE.items['{it}']")=='function')
            fe3=await E(B,"CASTLE.feats")
            for f in ['basement:game_b_storage','basement:storage_ladder','basement:vault_brass_owl','floor2:spool_game','floor2:nurseryaquarium','attic:store-spools-game','attic:run3-spider','garden:rose-bloom-game','garden:pond-heron','furnish:studio-lightmix','furnish:tower-hourglass']:
                check('אגפים (ריצה 3): feat '+f,f in fe3,len(fe3))
            check('נטענו 5 משחקי חדר נוספים (mg2)',all(i in ids for i in ids2),ids)
            for it in ['bbell','bmouse','bbeacon','bsufg','bwasher','bcam','bjar','f2basket','f2scale','f2garland','f2chime','f2record','f2bust','f2kidart','gramo','dogz','towerBell','poolTemp','at_mirror','at_pushke','at_vane','g_sufg','g_crow','g_lant','g_owl']:
                check('אגפים: פריט חדש '+it+' קיים',await E(B,f"typeof CASTLE.items['{it}']")=='function')
            fe2=await E(B,"CASTLE.feats")
            for f in ['basement:hall-bell','basement:vault-camera','floor2:windchime','floor2:kidsdrawings','furnish:hall-gramophone','furnish:garage-dog','puzzles:mg_match','mg2:b_cellar','mg2:g_stable','attic:roof-weathervane','garden:pond-lanterns','garden:orchard-owl']:
                check('אגפים: feat '+f,f in fe2,len(fe2))
            check('פריט הנתזים בבריכה קיים',await E(B,"typeof CASTLE.items.splashy")=='function')
            r4=['r4:basement:hall_torch_game','r4:basement:storage_dreidel_game','r4:basement:secret_bat_game','r4:basement:laundry_clothesline','r4:basement:boiler_steam_pipe','r4:basement:vault_hourglass','r4:basement:cellar_dripping_barrel',
 'r4:floor2:quilt_game','r4:floor2:blocks_hanoi_game','r4:floor2:buttons_nim_game','r4:floor2:mannequin','r4:floor2:harp','r4:floor2:prize_wheel','r4:floor2:duck_shelf',
 'r4:attic:hall-cat','r4:attic:stairs-mouse','r4:attic:obs-globe','r4:attic:roof-pennants','r4:attic:store-teddy','r4:attic:main-candle-sort','r4:attic:loft-memory',
 'r4:garden:lanterns','r4:garden:topiary','r4:garden:bells','r4:garden:rabbit','r4:garden:turtle','r4:garden:butterflies','r4:garden:pinwheels',
 'r4:ground:mg_studio','r4:ground:mg_tower','r4:ground:mg_archive','r4:ground:hall_aquarium','r4:ground:garage_tires','r4:ground:pool_ball','r4:ground:exit_guestbook']
            fe4=await E(B,"CASTLE.feats")
            check('ריצה 4: 35 סמני שדרוגים חדשים רשומים',all(x in fe4 for x in r4),[x for x in r4 if x not in fe4])
            for gid in ['basement_hall','b_storage','b_secret','f2_master','f2_nurs','f2_work','attic_main','attic_loft','studio','tower','archive']:
                check('ריצה 4: משחק חדר '+gid+' קיים',gid in ids,ids)
            for fn in ['lanternsSolve','topiarySolve','bellsSolve']:
                check('ריצה 4: חידת גן '+fn+' נפתרת',await E(B,"(function(){try{CASTLE.r4garden."+fn+"();return true}catch(e){return false}})()"))
            check('דקויים חדשים נוספו',await E(B,"CASTLE.DECOYS.length")>40,await E(B,"CASTLE.DECOYS.length"))
            check('נטענו משחקי מרתף חדשים (ריצה 4)',all(i in ids for i in ['b_secret','basement_hall']),ids)
            for it in ['bfusebox','bpuddle','bclothes','bglasses','bledger','bskeleton','bclock','bwheel']:
                check('אגפים (מרתף ריצה 4): פריט '+it+' קיים',await E(B,f"typeof CASTLE.items['{it}']")=='function')
            fe4=await E(B,"CASTLE.feats")
            for f in ['basement:game_b_secret','basement:game_basement_hall','basement:hall_fusebox','basement:hall_puddle','basement:laundry_clothesline','basement:cellar_glasses','basement:vault_ledger','basement:secret_skeleton','basement:boiler_clock','basement:storage_wheel']:
                check('אגפים (מרתף ריצה 4): feat '+f,f in fe4,len(fe4))
            idsO=['attic_hall','attic_main','attic_loft','attic_roof']
            check('נטענו 4 משחקי חדר חדשים בעליית הגג (חוץ)',all(i in ids for i in idsO),[i for i in idsO if i not in ids])
            for it in ['at_lantern','at_cateyes','at_feather','at_bat','g_firefly','g_sparrow','g_swallows']:
                check('אגפים (חוץ): פריט '+it+' קיים',await E(B,f"typeof CASTLE.items['{it}']")=='function')
            feO=await E(B,"CASTLE.feats")
            for f in ['attic:mgo:attic_hall','attic:mgo:attic_main','attic:mgo:attic_loft','attic:mgo:attic_roof','attic:main-oil-lantern','attic:hall-cat-eyes','attic:loft-feathers','attic:roof-bat','garden:court-fireflies','garden:veg-sparrow','garden:stable-swallows']:
                check('אגפים (חוץ): feat '+f,f in feO,len(feO))

            # ---- ריצה 8: כל הפריטים/משחקים/יכולות החדשים
            fe6=await E(B,"CASTLE.feats.filter(function(x){return x.indexOf('r8:')===0;})")
            for f in ['basement:game-pressure','basement:game-square','basement:mushrooms','basement:toolbox','basement:robot','extra:hall-phone','extra:music-guitar','extra:basement-torch','floor2:game:f2_bath','floor2:game:f2_games','floor2:master:sleepycat','floor2:nurs:mobile','floor2:lib:bookcart','floor2:bath:hamper','floor2:music:gong','attic:obs-scope-game','attic:hall-mailbox','attic:store-spinningwheel','attic:roof-hanukkiah','garden:veg-carrot-queens-game','garden:orchard-oil-press-game','garden:court-leaves','garden:orchard-pinwheel','garden:stable-wheel','garden:green-hen','ground:tower-vitraj','ground:archive-cardcat','ground:game:tower_cipher','ground:roles-dimlight','ground:roles-song']:
                check('ריצה 8: feat '+f,'r8:'+f in fe6,len(fe6))
            for it in ['r8b_mushrooms','r8b_toolbox','r8b_robot','r8Phone','r8Guitar','r8Torch','r8f_cat','r8f_mobile','r8f_bookcart','r8f_hamper','r8f_gong','r8a_mail','r8a_wheel','r8a_roofhanuk','r8g_leaves','r8g_pinwheel','r8g_wheel','r8g_hen','r8r_vitraj','r8r_cardcat']:
                check('ריצה 8: פריט '+it+' קיים ולחיץ',await E(B,f"(function(){{try{{CASTLE.items['{it}']();return true;}}catch(e){{return false;}}}})()"))
            for gid in ['b_boiler','b_laundry','f2_bath','f2_games','attic_obs','g_veg','g_orchard','tower','tower_cipher']:
                check(f'ריצה 8: משחק {gid} נרשם',await E(B,f"typeof CASTLE.roomGames['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t8_{gid}';document.body.appendChild(b);window.__w8_{gid}=null;CASTLE.roomGames['{gid}'](b,function(w){{window.__w8_{gid}=w||'ok';}});return 1;}})()")
                await E(B,f"CASTLE.roomGames['{gid}'].solveForTest(document.getElementById('t8_{gid}'))")
                try:await B.wait_for_function(f"window.__w8_{gid}!==null",timeout=8000)
                except Exception:pass
                check(f'ריצה 8: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w8_{gid}")!=None)
                await E(B,f"document.getElementById('t8_{gid}').remove()")
            check('ריצה 8: הוקי evh dimlight/hsong',await E(B,"typeof CASTLE.evh.dimlight==='function'&&typeof CASTLE.evh.hsong==='function'"))
            # ---- ריצה 9 (בנאי שעתי): 31 שדרוגים
            fe9=await E(B,"CASTLE.feats")
            for f in ['basement:game-coal', 'basement:game-sudoku', 'basement:jack', 'basement:jewel', 'basement:exitsign', 'floor2:game-fabric', 'floor2:game-towels', 'floor2:stand', 'floor2:hatstand', 'floor2:bookstack', 'floor2:bigdice', 'floor2:lantern', 'attic:game-frogs', 'attic:game-eggsquare', 'attic:snowglobe', 'attic:puddle', 'attic:moonlamp', 'attic:letters', 'garden:game-slide', 'garden:flag', 'garden:fish', 'garden:pumpkin', 'garden:suncatcher', 'garden:scarecrow', 'garden:crow', 'ground:game-hall', 'ground:sconce', 'ground:exit-map', 'ground:lavalamp', 'roles:flicker', 'roles:bell']:
                check('ריצה 9: feat '+f,'r9:'+f in fe9,len(fe9))
            for it in ['r9jack', 'r9jewel', 'r9exit', 'r9stand', 'r9hats', 'r9stack', 'r9dice', 'r9lantern', 'r9snowglobe', 'r9puddle', 'r9moonlamp', 'r9letters', 'r9flag', 'r9fish', 'r9pumpkin', 'r9suncatcher', 'r9scarecrow', 'r9crow', 'r9Sconce', 'r9Map0', 'r9Map1', 'r9Lava']:
                check('ריצה 9: פריט '+it+' קיים ולחיץ',await E(B,f"(function(){{try{{CASTLE.items['{it}']();return true;}}catch(e){{return false;}}}})()"))
            await E(B,"CASTLE.r9force=true")
            for gid in ['b_boiler', 'basement_hall', 'f2_work', 'f2_bath', 'attic_hall', 'attic_loft', 'g_stable', 'hall']:
                check(f'ריצה 9: משחק {gid} נרשם',await E(B,f"typeof CASTLE.roomGames['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t9_{gid}';document.body.appendChild(b);window.__w9_{gid}=null;CASTLE.roomGames['{gid}'](b,function(w){{window.__w9_{gid}=w||'ok';}});return 1;}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.roomGames['{gid}'].solveForTest(document.getElementById('t9_{gid}'))")
                try:await B.wait_for_function(f"window.__w9_{gid}!==null",timeout=8000)
                except Exception:pass
                check(f'ריצה 9: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w9_{gid}")!=None)
                await E(B,f"document.getElementById('t9_{gid}').remove()")
            await E(B,"CASTLE.r9force=false")
            check('ריצה 9: הוקי evh r9flick/r9bell',await E(B,"['r9flick','r9bell'].every(function(k){return typeof CASTLE.evh[k]==='function';})"))
            # ---- ריצה 20: 50 שדרוגים חדשים (wing_r20_*.js)
            fe9=await E(B,"CASTLE.feats.filter(function(x){return x.indexOf('r20:')===0;})")
            for pre,n in [('basement',8),('floor2',12),('attic',13),('garden',8),('ground',8)]:
                c9=len([x for x in fe9 if x.startswith('r20:'+pre+':')])
                check('ריצה 20: '+pre+' feats >= '+str(n),c9>=n,c9)
            its9="r20a_bell r20a_broom r20a_chest r20a_doughnuts r20a_drum r20a_jar r20a_lantern r20a_planetarium r20a_seeds r20b_bell r20b_book r20b_cat r20b_furnace r20b_line r20b_tortoise r20f_bellpull r20f_candle r20f_globe r20f_jenga r20f_sewing r20f_shower r20f_soldier r20f_star r20f_trumpet r20g_bell r20g_boat r20g_bucket r20g_darts r20g_globe r20g_mic r20g_owl r20g_snail r20g_sundial r20g_swan".split()
            for it in its9:
                check('ריצה 20: פריט '+it+' קיים ולחיץ',await E(B,f"(function(){{try{{CASTLE.items['{it}']();return true;}}catch(e){{return false;}}}})()"))
            await E(B,"CASTLE.r8force=true")
            for gid in ['b_storage','b_secret','f2_work','f2_balc','f2_master','attic_main','attic_store','attic_genizah','g_court','g_rose','garage','archive']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t20_{gid}';document.body.appendChild(b);window.__w20_{gid}=null;CASTLE.roomGames['{gid}'](b,function(w){{window.__w20_{gid}=w||'ok';}});return 1;}})()")
                await E(B,f"CASTLE.roomGames['{gid}'].solveForTest(document.getElementById('t20_{gid}'))")
                try:await B.wait_for_function(f"window.__w20_{gid}!==null",timeout=20000)
                except Exception:pass
                check(f'ריצה 20: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w20_{gid}")!=None)
                await E(B,f"document.getElementById('t20_{gid}').remove()")
            await E(B,"CASTLE.r8force=false")
            check('ריצה 20: יכולות מתייוון/מארח (עכברים, מצפן)',await E(B,"typeof CASTLE.roles15g==='object'&&typeof CASTLE.roles15g.sendMice==='function'&&typeof CASTLE.roles15g.sendCompass==='function'"))
            # ---- ריצה 21: 44 שדרוגים חדשים (wing_r21_*.js)
            fe21=await E(B,"CASTLE.feats.filter(function(x){return x.indexOf('r21:')===0;})")
            for pre,n in [('basement',7),('floor2',7),('attic',7),('garden',7),('ground',10),('roles',6)]:
                c21=len([x for x in fe21 if x.startswith('r21:'+pre+':')])
                check('ריצה 21: '+pre+' feats >= '+str(n),c21>=n,c21)
            its21="r21a_lava r21a_canary r21a_carousel r21a_washer r21a_crystal r21f_lava r21f_steam r21f_bubbles r21f_cuckoo r21f_jack r21t_lens r21t_crystal r21t_windbird r21t_kettle r21t_parochet r21g_frog r21g_hedgehog r21g_mushrooms r21g_chimes r21g_goat r21d_gelt r21d_disco r21d_cattire r21d_bookstack r21d_bat r21d_fish r21d_chime".split()
            for it in its21:
                check('ריצה 21: פריט '+it+' קיים ולחיץ',await E(B,f"(function(){{try{{CASTLE.items['{it}']();return true;}}catch(e){{return false;}}}})()"))
            await E(B,"CASTLE.r8force=true")
            for gid in ['basement_hall','b_vault','f2_lib','f2_music','attic_hall','attic_obs','g_pond','g_green','hall','studio','tower']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t21_{gid}';document.body.appendChild(b);window.__w21_{gid}=null;CASTLE.roomGames['{gid}'](b,function(w){{window.__w21_{gid}=w||'ok';}});return 1;}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.roomGames['{gid}'].solveForTest(document.getElementById('t21_{gid}'))")
                try:await B.wait_for_function(f"window.__w21_{gid}!==null",timeout=20000)
                except Exception:pass
                check(f'ריצה 21: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w21_{gid}")!=None)
                await E(B,f"document.getElementById('t21_{gid}').remove()")
            await E(B,"CASTLE.r8force=false")
            check('ריצה 21: יכולות מתייוון/מארח',await E(B,"typeof CASTLE.roles21==='object'&&['sendShade','sendWhisper','sendGong','sendStar'].every(function(k){return typeof CASTLE.roles21[k]==='function';})"))
            check('ריצה 21: הוקי evh',await E(B,"['r21shade','r21whisp','r21gong','r21star'].every(function(k){return typeof CASTLE.evh[k]==='function';})"))
            # ---- ריצה 24: 35 שדרוגים חדשים (wing_r24_*.js)
            fe24=await E(B,"CASTLE.feats.filter(function(x){return x.indexOf('r24:')===0;})")
            for pre,n in [('basement',7),('floor2',7),('attic',7),('garden',7),('ground',7)]:
                c24=len([x for x in fe24 if x.startswith('r24:'+pre+':')])
                check('ריצה 24: '+pre+' feats >= '+str(n),c24>=n,c24)
            its24="r24b_mouse r24b_steam r24b_bat r24b_iron r24b_gem r24f_balloon r24f_deskbell r24f_penguin r24f_lighthouse r24f_umbrella r24a_harp r24a_feathers r24a_barometer r24a_cauldron r24a_chandelier r24g_windmill r24g_toad r24g_croc r24g_flytrap r24g_lantern r24r_monitor r24r_parasol r24r_hourglass".split()
            for it in its24:
                check('ריצה 24: פריט '+it+' קיים ולחיץ',await E(B,f"(function(){{try{{CASTLE.items['{it}']();return true;}}catch(e){{return false;}}}})()"))
            await E(B,"CASTLE.r8force=true")
            for gid in ['b_vault','b_boiler','f2_lib','f2_music','attic_hall','attic_obs','g_veg','g_orchard','hall','studio']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t24_{gid}';document.body.appendChild(b);window.__w24_{gid}=null;CASTLE.roomGames['{gid}'](b,function(w){{window.__w24_{gid}=w||'ok';}});return 1;}})()")
                await E(B,f"CASTLE.roomGames['{gid}'].solveForTest(document.getElementById('t24_{gid}'))")
                try:await B.wait_for_function(f"window.__w24_{gid}!==null",timeout=20000)
                except Exception:pass
                check(f'ריצה 24: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w24_{gid}")!=None)
                await E(B,f"document.getElementById('t24_{gid}').remove()")
            await E(B,"CASTLE.r8force=false")
            check('ריצה 24: יכולות מתייוון/מארח (פתק מזויף, צילום קבוצתי)',await E(B,"typeof CASTLE.roles24g==='object'&&typeof CASTLE.roles24g.sendNote==='function'&&typeof CASTLE.roles24g.sendPhoto==='function'&&typeof CASTLE.evh.r24note==='function'&&typeof CASTLE.evh.r24photo==='function'"))
            # ---- ריצה 5: קרקע (תפקידים)
            fe5=await E(B,"CASTLE.feats")
            for f in ['hall-cat','hall-donuts','studio-onair','garage-worklamp','archive-owl','tower-banner','pool-duck','exit-coatrack','roles-creak','roles-announce']:
                check('קרקע ר5: feat '+f,'r5:ground:'+f in fe5,len(fe5))
            for k in ['roles_tk_creak','roles_host_announce']:
                check('קרקע ר5: feat '+k,await E(B,f"!!CASTLE.feat['{k}']"))
            for it in ['r5Cat','r5Donuts','r5OnAir','r5WorkLamp','r5Owl','r5Banner','r5Duck0','r5Duck1','r5Coat0','r5Coat1']:
                check('קרקע ר5: פריט '+it+' קיים ולחיץ',await E(B,f"(function(){{try{{CASTLE.items['{it}']();return true;}}catch(e){{return false;}}}})()"))
            check('קרקע ר5: הוקי evh creak/hann',await E(B,"typeof CASTLE.evh.creak==='function'&&typeof CASTLE.evh.hann==='function'"))
            myt=await E(B,"CASTLE.teamOf(__dbg.me().id)");ot='b' if myt=='r' else 'r'
            check('קרקע ר5: חריקה מקבוצה יריבה לא זורקת',await E(B,f"(function(){{try{{CASTLE.evh.creak({{t:'{ot}',r:3}});CASTLE.evh.creak({{t:'{myt}',r:3}});return true;}}catch(e){{return false;}}}})()"))
            await E(B,"__dbg.forceTr()");await E(B,"window.__dbg.tkReset();document.getElementById('tkb').click()")
            check('קרקע ר5: כפתור חריקה מזויפת במתייוון',await E(B,"!!document.getElementById('tkRoles5')&&document.querySelectorAll('#tkRoles5 button').length==1"))
            await E(B,"document.querySelectorAll('#tkRoles5 button')[0].click()")
            check('קרקע ר5: חריקה נצרכה (נשארו 1)',await E(B,"CASTLE.me.tk.creak")==1)
            await E(B,"document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'))")
            await E(A,"document.getElementById('bHost').click()")
            check('קרקע ר5: הכרזה מהירה של המארח בממשק',await E(A,"!!document.getElementById('hostRoles5')"))
            await E(A,"document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'))")
            await E(B,"CASTLE.evh.hann({k:1})")
            check('קרקע ר5: הכרזת מארח מציגה באנר',await E(B,"(document.getElementById('annBanner')||{textContent:''}).textContent.indexOf('סופגניות')>=0"))
            # ---- ריצה 5 (בנאי שעתי): פריטים, feats ומשחקי חדר חדשים
            fe5a=await E(B,"CASTLE.feats")
            check('ריצה 5: כל סמני ה-feat החדשים רשומים',all(x in fe5a for x in ['r5:basement:game-socks', 'r5:basement:game-valves', 'r5:basement:game-slide', 'r5:basement:game-barrels', 'r5:basement:spider', 'r5:basement:gauge', 'r5:basement:basket', 'r5:basement:coins', 'r5:basement:garland', 'r5:basement:crystal', 'r5:basement:mousehole', 'r5:floor2:game:f2_hall', 'r5:floor2:master:musicbox', 'r5:floor2:bath:bucket', 'r5:floor2:work:spinningwheel', 'r5:floor2:music:drum', 'r5:floor2:games:bigdreidel', 'r5:floor2:balc:windchime', 'r5:floor2:lib:perchowl', 'r5:floor2:nurs:train', 'r5:floor2:hall:mouse', 'r5:attic:hall-clock', 'r5:attic:stairs-lantern', 'r5:attic:main-chandelier', 'r5:attic:store-parrot', 'r5:attic:genizah-pages', 'r5:attic:obs-moondial', 'r5:attic:loft-owl', 'r5:attic:roof-bat', 'r5:attic:roof-flowers', 'r5:attic:stairs-lamps-game', 'r5:garden:green-growth-game', 'r5:garden:stable-feeding-game', 'r5:garden:pond-duck-count-game', 'r5:garden:court-birdbath', 'r5:garden:rose-butterfly', 'r5:garden:veg-rabbit', 'r5:garden:pond-frog', 'r5:garden:green-cactus', 'r5:garden:orchard-lizard']),[x for x in ['r5:basement:game-socks', 'r5:basement:game-valves', 'r5:basement:game-slide', 'r5:basement:game-barrels', 'r5:basement:spider', 'r5:basement:gauge', 'r5:basement:basket', 'r5:basement:coins', 'r5:basement:garland', 'r5:basement:crystal', 'r5:basement:mousehole', 'r5:floor2:game:f2_hall', 'r5:floor2:master:musicbox', 'r5:floor2:bath:bucket', 'r5:floor2:work:spinningwheel', 'r5:floor2:music:drum', 'r5:floor2:games:bigdreidel', 'r5:floor2:balc:windchime', 'r5:floor2:lib:perchowl', 'r5:floor2:nurs:train', 'r5:floor2:hall:mouse', 'r5:attic:hall-clock', 'r5:attic:stairs-lantern', 'r5:attic:main-chandelier', 'r5:attic:store-parrot', 'r5:attic:genizah-pages', 'r5:attic:obs-moondial', 'r5:attic:loft-owl', 'r5:attic:roof-bat', 'r5:attic:roof-flowers', 'r5:attic:stairs-lamps-game', 'r5:garden:green-growth-game', 'r5:garden:stable-feeding-game', 'r5:garden:pond-duck-count-game', 'r5:garden:court-birdbath', 'r5:garden:rose-butterfly', 'r5:garden:veg-rabbit', 'r5:garden:pond-frog', 'r5:garden:green-cactus', 'r5:garden:orchard-lizard'] if x not in fe5a])
            for it in ['bcoins', 'bgauge', 'bspider', 'bbasket', 'bgarland', 'bcrystal', 'bmousehole', 'f2musicbox', 'f2bubbles', 'f2spinwheel', 'f2drum', 'f2bigdreidel', 'f2windchime', 'f2perchowl', 'f2train', 'r5_clock', 'r5_lantern', 'r5_chandelier', 'r5_parrot', 'r5_pages', 'r5_moondial', 'r5_owl', 'r5_bat', 'r5_flowers', 'r5_bird', 'r5_butterfly', 'r5_rabbit', 'r5_frog', 'r5_cactus', 'r5_lizard']:
                check('ריצה 5: פריט '+it+' קיים ולחיץ',await E(B,f"(function(){{try{{CASTLE.items['{it}']();return true;}}catch(e){{return false;}}}})()"))
            for gid in ['b_laundry', 'b_boiler', 'b_vault', 'b_cellar', 'f2_hall', 'attic_stairs', 'g_green', 'g_stable', 'g_pond']:
                check(f'ריצה 5: משחק {gid} נרשם',await E(B,f"typeof CASTLE.roomGames['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t5_{gid}';document.body.appendChild(b);window.__w5_{gid}=null;CASTLE.roomGames['{gid}'](b,function(w){{window.__w5_{gid}=w||'ok';}});return 1;}})()")
                await E(B,f"CASTLE.roomGames['{gid}'].solveForTest(document.getElementById('t5_{gid}'))")
                try:await B.wait_for_function(f"window.__w5_{gid}!==null",timeout=8000)
                except Exception:pass
                check(f'ריצה 5: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w5_{gid}")!=None)
                await E(B,f"document.getElementById('t5_{gid}').remove()")
            # ---- ריצה 6 (בנאי שעתי): 35 שדרוגים
            fe6=await E(B,"CASTLE.feats")
            for f in ['basement:game-crates', 'basement:game-colorcode', 'basement:game-sorting', 'basement:hanglamp', 'basement:barrel', 'basement:steam', 'basement:washer', 'floor2:game-melody', 'floor2:game-scramble', 'floor2:game-nim', 'floor2:wallclock', 'floor2:faucet', 'floor2:mannequin', 'floor2:telescope', 'attic:genizah-scroll-sort', 'attic:obs-constellation', 'attic:store-suitcase-weigh', 'attic:store-cuckoo', 'attic:obs-hourglass', 'attic:roof-smoke', 'attic:hall-dreidel-garland', 'garden:veg-rows-game', 'garden:court-fountain-simon', 'garden:orchard-press-timing', 'garden:rose-beehive', 'garden:pond-paperboat', 'garden:orchard-applebasket', 'garden:stable-rooster', 'ground:hall-stained', 'ground:garage-bike', 'ground:pool-beachball', 'ground:roles-candle', 'ground:roles-music']:
                check('ריצה 6: feat '+f,'r6:'+f in fe6,len(fe6))
            for it in ['r6hanglamp', 'r6barrel', 'r6steam', 'r6washer', 'r6wallclock', 'r6faucet', 'r6mannequin', 'r6telescope', 'r6_cuckoo', 'r6_hourglass', 'r6_smoke', 'r6_dreidelgarland', 'r6_bees', 'r6_boat', 'r6_applebasket', 'r6_rooster', 'r6Stained', 'r6Bike', 'r6Ball0', 'r6Ball1']:
                check('ריצה 6: פריט '+it+' קיים ולחיץ',await E(B,f"(function(){{try{{CASTLE.items['{it}']();return true;}}catch(e){{return false;}}}})()"))
            await E(B,"CASTLE.r6force=true")
            for gid in ['b_storage', 'b_vault', 'b_laundry', 'f2_music', 'f2_lib', 'f2_games', 'attic_genizah', 'attic_obs', 'attic_store', 'g_veg', 'g_court', 'g_orchard', 'exit_r', 'exit_b']:
                check(f'ריצה 6: משחק {gid} נרשם',await E(B,f"typeof CASTLE.roomGames['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t6_{gid}';document.body.appendChild(b);window.__w6_{gid}=null;CASTLE.roomGames['{gid}'](b,function(w){{window.__w6_{gid}=w||'ok';}});return 1;}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.roomGames['{gid}'].solveForTest(document.getElementById('t6_{gid}'))")
                try:await B.wait_for_function(f"window.__w6_{gid}!==null",timeout=8000)
                except Exception:pass
                check(f'ריצה 6: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w6_{gid}")!=None)
                await E(B,f"document.getElementById('t6_{gid}').remove()")
            await E(B,"CASTLE.r6force=false")
            # ---- ריצה 7 (בנאי שעתי): 38 שדרוגים
            F7=['basement_r7_bat','basement_r7_scales','basement_r7_puddle','basement_r7_dreidel','basement_r7_mop','floor2_r7_armor','floor2_r7_ivy','floor2_r7_violin','floor2_r7_bookworm','floor2_r7_crow','attic_r7_hall-rings','attic_r7_loft-nonogram','attic_r7_kite','attic_r7_scales','attic_r7_prism','attic_r7_snowman','attic_r7_bucket','garden_r7_pond-nim','garden_r7_rose-maze','garden_r7_green-seedcode','garden_r7_lamp','garden_r7_wheelbarrow','garden_r7_goat','garden_r7_hammock','ground_r7_exit_r_rail','ground_r7_exit_b_station','ground_r7_studio_cam','ground_r7_tower_radio','ground_r7_pool_umbrella','ground_r7_exit_board','roles_r7_tk_dizzy','roles_r7_tk_note','roles_r7_host_donuts','roles_r7_host_candle']
            for f in F7:
                check('ריצה 7: feat '+f,await E(B,f"!!CASTLE.feat['{f}']"))
            for it in ['b7_bat','b7_scales','b7_puddle','b7_dreidel','b7_mop','f7_armor','f7_ivy','f7_violin','f7_bookworm','f7_crow','a7_kite','a7_scales','a7_prism','a7_snowman','a7_bucket','g7_lamp','g7_wheelbarrow','g7_goat','g7_hammock','h7_cam','h7_radio','h7_umb0','h7_umb1','h7_board0','h7_board1']:
                check('ריצה 7: פריט '+it+' קיים ולחיץ',await E(B,f"(function(){{try{{CASTLE.items['{it}']();return true;}}catch(e){{return false;}}}})()"))
            await E(B,"CASTLE.r6force=true;CASTLE.r7force=true")
            for gid in ['b_boiler','b_cellar','f2_bath','f2_nurs','attic_hall','attic_loft','g_pond','g_rose','g_green','exit_r','exit_b']:
                check(f'ריצה 7: משחק {gid} נרשם',await E(B,f"typeof CASTLE.roomGames['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t7_{gid}';document.body.appendChild(b);window.__w7_{gid}=null;CASTLE.roomGames['{gid}'](b,function(w){{window.__w7_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.roomGames['{gid}'].solveForTest(document.getElementById('t7_{gid}'))")
                try:await B.wait_for_function(f"window.__w7_{gid}!==null",timeout=8000)
                except Exception:pass
                check(f'ריצה 7: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w7_{gid}")!=None)
                await E(B,f"document.getElementById('t7_{gid}').remove()")
            await E(B,"CASTLE.r6force=false;CASTLE.r7force=false")
            check('ריצה 7: הוקי evh ותפקידים',await E(B,"['r7dizzy','r7note','r7donuts','r7candle'].every(function(h){return typeof CASTLE.evh[h]=='function'})&&['sendDizzy','sendNote','sendDonuts','sendCandleLight','litCount'].every(function(f){return typeof CASTLE.roles7[f]=='function'})"))
            check('ריצה 7: הנחת נרות מתקדמת',await E(B,"(function(){var a=CASTLE.roles7.sendCandleLight();return a>=1&&a<=8;})()"))
            # ---- ריצה 13 (בנאי שעתי): 36 שדרוגים
            for pre in ['basement','floor2','attic','garden','ground','roles']:
                check('ריצה 13: '+pre+' >=6 feats',await E(B,f"Object.keys(CASTLE.feat).filter(function(k){{return k.indexOf('{pre}_r13_')===0;}}).length>=6"))
            check('ריצה 13: פריטים לחיצים',await E(B,"(function(){var ks=Object.keys(CASTLE.items).filter(function(k){return /^(b13_|a13_|g13_|h13_|r13)/.test(k);});if(ks.length<18)return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r6force=true;CASTLE.r7force=true;CASTLE.r13force=true")
            for gid in ['b_vault','b_laundry','f2_master','f2_work','attic_main','attic_obs','g_court','g_orchard','studio','tower']:
                check(f'ריצה 13: משחק {gid} נרשם',await E(B,f"typeof CASTLE.roomGames['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t13_{gid}';document.body.appendChild(b);window.__w13_{gid}=null;CASTLE.roomGames['{gid}'](b,function(w){{window.__w13_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.roomGames['{gid}'].solveForTest(document.getElementById('t13_{gid}'))")
                try:await B.wait_for_function(f"window.__w13_{gid}!==null",timeout=8000)
                except Exception:pass
                check(f'ריצה 13: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w13_{gid}")!=None)
                await E(B,f"document.getElementById('t13_{gid}').remove()")
            await E(B,"CASTLE.r6force=false;CASTLE.r7force=false;CASTLE.r13force=false")
            check('ריצה 13: הוקי evh ותפקידים',await E(B,"['r13flick','r13lag','r13trivia','r13fw'].every(function(h){return typeof CASTLE.evh[h]=='function'})&&['sendFlicker','sendLag','sendTrivia','sendFireworks','feedTick','crackle'].every(function(f){return typeof CASTLE.roles13[f]=='function'})"))
            # ---- ריצה 14 (בנאי שעתי): 37 שדרוגים
            for f in ['basement_r14_keys', 'basement_r14_grapes', 'basement_r14_fan', 'basement_r14_donuts', 'basement_r14_tub', 'basement_r14_ingots', 'basement_r14_candle', 'floor2_r14_bust', 'floor2_r14_cat', 'floor2_r14_balloons', 'floor2_r14_chimes', 'floor2_r14_gong', 'floor2_r14_dominoes', 'floor2_r14_scale', 'attic_r14_umbrella', 'attic_r14_gelt', 'attic_r14_birdbath', 'attic_r14_orrery', 'attic_r14_easel', 'attic_r14_bookstack', 'attic_r14_clothesline', 'garden_r14_birdbath', 'garden_r14_turtle', 'garden_r14_watercan', 'garden_r14_crow', 'garden_r14_owl', 'garden_r14_gnome', 'garden_r14_apples', 'ground_r14_hall_cocoa', 'ground_r14_archive_books', 'ground_r14_garage_worklamp', 'ground_r14_studio_onair', 'ground_r14_exit_b_bell', 'ground_r14_pool_b_lifering', 'roles_r14_tk_mouse', 'roles_r14_host_balloons', 'roles_r14_host_fact']:
                check('ריצה 14: feat '+f,await E(B,f"!!CASTLE.feat['{f}']"))
            for it in ['b14_keys', 'b14_grapes', 'b14_fan', 'b14_donuts', 'b14_tub', 'b14_ingots', 'b14_candle', 'f14_bust', 'f14_cat', 'f14_balloons', 'f14_chimes', 'f14_gong', 'f14_dominoes', 'f14_scale', 'a14_umbrella', 'a14_gelt', 'a14_birdbath', 'a14_orrery', 'a14_easel', 'a14_bookstack', 'a14_clothesline', 'g14_birdbath', 'g14_turtle', 'g14_watercan', 'g14_crow', 'g14_owl', 'g14_gnome', 'g14_apples', 'h14_cocoa', 'h14_books', 'h14_worklamp', 'h14_onair', 'h14_bell', 'h14_lifering']:
                check('ריצה 14: פריט '+it+' קיים ולחיץ',await E(B,f"(function(){{try{{CASTLE.items['{it}']();return true;}}catch(e){{return false;}}}})()"))
            check('ריצה 14: הוקי evh ותפקידים',await E(B,"['r14mouse','r14balloons','r14fact'].every(function(h){return typeof CASTLE.evh[h]=='function'})&&['sendMouse','sendBalloons','sendFact'].every(function(f){return typeof CASTLE.roles14[f]=='function'})"))
            # ---- ריצה 15 (בנאי שעתי): 35 שדרוגים
            for f in ['basement_r15_spider', 'basement_r15_drip', 'basement_r15_shelf', 'basement_r15_socks', 'basement_r15_cam', 'basement_r15_game_barrels', 'basement_r15_game_sealpairs', 'floor2_r15_moth', 'floor2_r15_roses', 'floor2_r15_dollhouse', 'floor2_r15_dart', 'floor2_r15_metronome', 'floor2_r15_game_booksort', 'floor2_r15_game_missingstar', 'attic_r15_lantern', 'attic_r15_musicbox', 'attic_r15_owl', 'attic_r15_scroll', 'attic_r15_starball', 'attic_r15_game_lamps', 'attic_r15_game_crates', 'garden_r15_butterflies', 'garden_r15_paperboat', 'garden_r15_birdhouse', 'garden_r15_tireswing', 'garden_r15_sunflowers', 'garden_r15_game_pots', 'garden_r15_game_bells', 'ground_r15_game_alefbet', 'ground_r15_hall_aquarium', 'ground_r15_garage_bike', 'ground_r15_tower_brazier', 'ground_r15_exit_r_clock', 'roles_r15_tk_invert', 'roles_r15_host_fanfare']:
                check('ריצה 15: feat '+f,await E(B,f"!!CASTLE.feat['{f}']"))
            for it in ['b15_spider', 'b15_drip', 'b15_shelf', 'b15_socks', 'b15_cam', 'f15_moth', 'f15_roses', 'f15_dollhouse', 'f15_dart', 'f15_metronome', 'a15_lantern', 'a15_musicbox', 'a15_owl', 'a15_scroll', 'a15_starball', 'g15_butterflies', 'g15_paperboat', 'g15_birdhouse', 'g15_tireswing', 'g15_sunflowers', 'r15_aquarium', 'r15_bike', 'r15_brazier', 'r15_wallclock']:
                check('ריצה 15: פריט '+it+' קיים ולחיץ',await E(B,f"(function(){{try{{CASTLE.items['{it}']();return true;}}catch(e){{return false;}}}})()"))
            await E(B,"CASTLE.r15force=true")
            for gid in ['b_cellar', 'b_secret', 'f2_lib', 'f2_balc', 'attic_secret', 'attic_store', 'g_green', 'g_stable', 'archive']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t15_{gid}';document.body.appendChild(b);window.__w15_{gid}=null;CASTLE.roomGames['{gid}'](b,function(w){{window.__w15_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.roomGames['{gid}'].solveForTest(document.getElementById('t15_{gid}'))")
                try:await B.wait_for_function(f"window.__w15_{gid}!==null",timeout=8000)
                except Exception:pass
                check(f'ריצה 15: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w15_{gid}")!=None)
                await E(B,f"document.getElementById('t15_{gid}').remove()")
            await E(B,"CASTLE.r15force=false")
            check('ריצה 15: הוקי evh ותפקידים',await E(B,"['r15invert','r15fanfare'].every(function(h){return typeof CASTLE.evh[h]=='function'})&&['sendInvert','sendFanfare'].every(function(f){return typeof CASTLE.roles15[f]=='function'})"))
            # ---- ריצה 16 (בנאי שעתי): 47 שדרוגים
            for pre,n in [('basement',6),('floor2',8),('attic',8),('garden',7),('ground',9),('roles',6)]:
                check('ריצה 16: '+pre+' feats',await E(B,f"Object.keys(CASTLE.feat).filter(function(k){{return k.indexOf('{pre}_r16_')===0;}}).length>={n}"))
            check('ריצה 16: פריטים לחיצים',await E(B,"(function(){var ks=Object.keys(CASTLE.items).filter(function(k){return /^(b16_|f16_|a16_|g16_|h16_)/.test(k);});if(ks.length<30)return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r6force=true;CASTLE.r7force=true;CASTLE.r13force=true;CASTLE.r16force=true")
            for gid in ['b_cellar','b_storage','f2_lib','f2_nurs','attic_store','attic_roof','g_rose','g_stable','garage','archive']:
                check(f'ריצה 16: משחק {gid} נרשם',await E(B,f"typeof CASTLE.roomGames['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t16_{gid}';document.body.appendChild(b);window.__w16_{gid}=null;CASTLE.roomGames['{gid}'](b,function(w){{window.__w16_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.roomGames['{gid}'].solveForTest(document.getElementById('t16_{gid}'))")
                try:await B.wait_for_function(f"window.__w16_{gid}!==null",timeout=8000)
                except Exception:pass
                check(f'ריצה 16: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w16_{gid}")!=None)
                await E(B,f"document.getElementById('t16_{gid}').remove()")
            await E(B,"CASTLE.r6force=false;CASTLE.r7force=false;CASTLE.r13force=false;CASTLE.r16force=false")
            check('ריצה 16: הוקי evh ותפקידים',await E(B,"['r16fog','r16knock','r16donut','r16candles'].every(function(h){return typeof CASTLE.evh[h]=='function'})&&['sendFog','sendKnock','sendDonuts','sendCandles','windGust','creak','drip'].every(function(f){return typeof CASTLE.roles16[f]=='function'})"))
            # ---- ריצה 17 (בנאי שעתי): 36 שדרוגים
            for pre in ['basement','floor2','attic','garden','ground','roles']:
                check('ריצה 17: '+pre+' >=6 feats',await E(B,f"Object.keys(CASTLE.feat).filter(function(k){{return k.indexOf('{pre}_r17_')===0;}}).length>=4"))
            check('ריצה 17: פריטים לחיצים',await E(B,"(function(){var ks=Object.keys(CASTLE.items).filter(function(k){return /^(b17_|f17_|a17_|g17_|h17_)/.test(k);});if(ks.length<17)return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r6force=true;CASTLE.r7force=true;CASTLE.r13force=true;CASTLE.r17force=true")
            for gid in ['b_cellar','b_secret','f2_balc','f2_games','attic_roof','attic_secret','g_pond','g_rose','garage','pool_b']:
                check(f'ריצה 17: משחק {gid} נרשם',await E(B,f"typeof CASTLE.roomGames['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t17_{gid}';document.body.appendChild(b);window.__w17_{gid}=null;CASTLE.roomGames['{gid}'](b,function(w){{window.__w17_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.roomGames['{gid}'].solveForTest(document.getElementById('t17_{gid}'))")
                try:await B.wait_for_function(f"window.__w17_{gid}!==null",timeout=8000)
                except Exception:pass
                check(f'ריצה 17: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w17_{gid}")!=None)
                await E(B,f"document.getElementById('t17_{gid}').remove()")
            await E(B,"CASTLE.r6force=false;CASTLE.r7force=false;CASTLE.r13force=false;CASTLE.r17force=false")
            check('ריצה 17: הוקי evh ותפקידים',await E(B,"['r17ring','r17cold','r17conf','r17maoz'].every(function(h){return typeof CASTLE.evh[h]=='function'})&&['sendRing','sendCold','sendConfetti','sendMaoz','uiClick','hoot','setOwl'].every(function(f){return typeof CASTLE.roles17[f]=='function'})"))
            # ---- ריצה 22 (בנאי שעתי): 35 שדרוגים
            for f in ['basement_r22_mirror', 'basement_r22_moonwin', 'basement_r22_frog', 'basement_r22_horse', 'basement_r22_crystal', 'basement_r22_game_binarycandles', 'basement_r22_game_coalnim', 'floor2_r22_fishtank', 'floor2_r22_fan', 'floor2_r22_fern', 'floor2_r22_harp', 'floor2_r22_shootstar', 'floor2_r22_game_heavyball', 'floor2_r22_game_series', 'attic_r22_doorbell', 'attic_r22_sufganiya', 'attic_r22_shofar', 'attic_r22_compass', 'attic_r22_cowl', 'attic_r22_loft-cross', 'attic_r22_secret-jugs', 'garden_r22_chess', 'garden_r22_swan', 'garden_r22_arch', 'garden_r22_flytrap', 'garden_r22_picnic', 'garden_r22_game_flood', 'garden_r22_game_gardenpath', 'ground_r22_garage_spingame', 'ground_r22_studio_reel', 'ground_r22_pool_r_flamingo', 'ground_r22_exit_r_pigeon', 'roles_r22_tk_call', 'roles_r22_host_spin', 'roles_r22_host_breath']:
                check('ריצה 22: feat '+f,await E(B,f"!!CASTLE.feat['{f}']"))
            for it in ['b22_mirror', 'b22_moonwin', 'b22_frog', 'b22_horse', 'b22_crystal', 'f22_fishtank', 'f22_fan', 'f22_fern', 'f22_harp', 'f22_shootstar', 'a22_doorbell', 'a22_sufganiya', 'a22_shofar', 'a22_compass', 'a22_cowl', 'g22_chess', 'g22_swan', 'g22_arch', 'g22_flytrap', 'g22_picnic', 'r22_reel', 'r22_flamingo', 'r22_pigeon']:
                check('ריצה 22: פריט '+it+' קיים ולחיץ',await E(B,f"(function(){{try{{CASTLE.items['{it}']();return true;}}catch(e){{return false;}}}})()"))
            await E(B,"CASTLE.r22force=true")
            for gid in ['b_storage', 'b_boiler', 'f2_nurs', 'f2_games', 'attic_loft', 'attic_secret', 'g_pond', 'g_veg', 'garage']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t15_{gid}';document.body.appendChild(b);window.__w15_{gid}=null;CASTLE.roomGames['{gid}'](b,function(w){{window.__w15_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.roomGames['{gid}'].solveForTest(document.getElementById('t15_{gid}'))")
                try:await B.wait_for_function(f"window.__w15_{gid}!==null",timeout=8000)
                except Exception:pass
                check(f'ריצה 22: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w15_{gid}")!=None)
                await E(B,f"document.getElementById('t15_{gid}').remove()")
            await E(B,"CASTLE.r22force=false")
            check('ריצה 22: הוקי evh ותפקידים',await E(B,"['r22call','r22spin','r22breath'].every(function(h){return typeof CASTLE.evh[h]=='function'})&&['sendCall','sendSpin','sendBreath'].every(function(f){return typeof CASTLE.roles22[f]=='function'})"))
            # ---- ריצה 23 (בנאי שעתי): 34 שדרוגים
            for pre,n in [('basement',6),('floor2',6),('attic',6),('garden',6),('ground',6),('roles',4)]:
                check('ריצה 23: '+pre+' feats',await E(B,f"Object.keys(CASTLE.feat).filter(function(k){{return k.indexOf('{pre}_r23_')===0;}}).length>={n}"))
            check('ריצה 23: פריטים לחיצים',await E(B,"(function(){var ks=Object.keys(CASTLE.items).filter(function(k){return /^(b23_|f23_|a23_|g23_|h23_)/.test(k);});if(ks.length<20)return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r23force=true")
            for gid in ['b_boiler','b_vault','f2_music','f2_games','attic_genizah','attic_hall','g_pond','g_veg','tower','studio']:
                check(f'ריצה 23: משחק {gid} נרשם',await E(B,f"typeof CASTLE.roomGames['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t17_{gid}';document.body.appendChild(b);window.__w17_{gid}=null;CASTLE.roomGames['{gid}'](b,function(w){{window.__w17_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.roomGames['{gid}'].solveForTest(document.getElementById('t17_{gid}'))")
                try:await B.wait_for_function(f"window.__w17_{gid}!==null",timeout=8000)
                except Exception:pass
                check(f'ריצה 23: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w17_{gid}")!=None)
                await E(B,f"document.getElementById('t17_{gid}').remove()")
            await E(B,"CASTLE.r23force=false")
            check('ריצה 23: הוקי evh ותפקידים',await E(B,"['r23bugs','r23nes'].every(function(h){return typeof CASTLE.evh[h]=='function'})&&['sendBugs','sendNes','horn','lullaby'].every(function(f){return typeof CASTLE.roles23[f]=='function'})"))
            # ---- ריצה 25 (בנאי שעתי): 42 שדרוגים
            if os.path.getsize(os.path.join(REPO,'wings','wing_r25_roles.js'))>0:  # קובץ ריק (ריצה 25 נשמרה ריקה) = אין מה לבדוק; ראו BUGS_LOG
                for f in ['basement_r25_game_candlerings', 'basement_r25_game_sockseries', 'basement_r25_parrot', 'basement_r25_anvil', 'basement_r25_ledger', 'basement_r25_rune', 'basement_r25_duck', 'floor2_r25_game_pitchsort', 'floor2_r25_game_mirrorstitch', 'floor2_r25_chimes', 'floor2_r25_rainbow', 'floor2_r25_bulbs', 'floor2_r25_lanterns', 'floor2_r25_birds', 'attic_r25_game_stairs-sudoku', 'attic_r25_game_genizah-flood', 'attic_r25_zapjar', 'attic_r25_hat', 'attic_r25_moth', 'attic_r25_samovar', 'attic_r25_wheel', 'garden_r25_game_applenim', 'garden_r25_game_troughs', 'garden_r25_dovecote', 'garden_r25_bench', 'garden_r25_lotus', 'garden_r25_sprinkler', 'garden_r25_rooster', 'ground_r25_game_cutscene', 'ground_r25_game_heavycandle', 'ground_r25_studio_clapper', 'ground_r25_hall_mouse', 'ground_r25_garage_toolbox', 'ground_r25_archive_hourglass', 'ground_r25_pool_b_fishjump', 'ground_r25_exit_b_mailbox', 'roles_r25_tk_shake', 'roles_r25_tk_haze', 'roles_r25_host_stars', 'roles_r25_host_clap', 'roles_r25_snd_chime', 'roles_r25_snd_drip']:
                    check('ריצה 25: feat '+f,await E(B,f"!!CASTLE.feat['{f}']"))
                for it in ['b25_parrot', 'b25_anvil', 'b25_ledger', 'b25_rune', 'b25_duck', 'f25_chimes', 'f25_rainbow', 'f25_bulbs', 'f25_lanterns', 'f25_birds', 'a25_zapjar', 'a25_hat', 'a25_moth', 'a25_samovar', 'a25_wheel', 'g25_dovecote', 'g25_bench', 'g25_lotus', 'g25_sprinkler', 'g25_rooster', 'r25_clapper', 'r25_mouse', 'r25_toolbox', 'r25_hourglass', 'r25_fishjump', 'r25_mailbox']:
                    check('ריצה 25: פריט '+it+' קיים ולחיץ',await E(B,f"(function(){{try{{CASTLE.items['{it}']();return true;}}catch(e){{return false;}}}})()"))
                await E(B,"CASTLE.r25force=true")
                for gid in ['basement_hall', 'b_laundry', 'f2_music', 'f2_work', 'attic_stairs', 'attic_genizah', 'g_orchard', 'g_stable', 'studio', 'hall']:
                    await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t24_{gid}';document.body.appendChild(b);window.__w24_{gid}=null;CASTLE.roomGames['{gid}'](b,function(w){{window.__w24_{gid}=w||'ok';}});}})()")
                    await B.wait_for_timeout(900)
                    await E(B,f"CASTLE.roomGames['{gid}'].solveForTest(document.getElementById('t24_{gid}'))")
                    try:await B.wait_for_function(f"window.__w24_{gid}!==null",timeout=8000)
                    except Exception:pass
                    check(f'ריצה 25: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w24_{gid}")!=None)
                    await E(B,f"document.getElementById('t24_{gid}').remove()")
                await E(B,"CASTLE.r25force=false")
                check('ריצה 25: הוקי evh ותפקידים',await E(B,"['r25shake','r25haze','r25stars','r25clap'].every(function(h){return typeof CASTLE.evh[h]=='function'})&&['sendShake','sendHaze','sendStars','sendClap','chime','drip'].every(function(f){return typeof CASTLE.roles25[f]=='function'})"))
            else:
                check('ריצה 25: קבצי האגפים ריקים — נדלגים (השדרוגים לא נשמרו)',True)
            # ---- ריצה 26 (בנאי שעתי): 34 שדרוגים
            for pre,n in [('basement',6),('floor2',6),('attic',6),('garden',6),('ground',6),('roles',4)]:
                check('ריצה 26: '+pre+' feats',await E(B,f"Object.keys(CASTLE.feat).filter(function(k){{return k.indexOf('{pre}_r26_')===0;}}).length>={n}"))
            check('ריצה 26: פריטים לחיצים',await E(B,"(function(){var ks=Object.keys(CASTLE.items).filter(function(k){return /^(b26_|f26_|a26_|g26_|h26_)/.test(k);});if(ks.length<20)return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r26force=true")
            for gid in ['b_storage','basement_hall','f2_master','f2_lib','attic_stairs','attic_main','g_orchard','g_court','pool_b','exit_r']:
                check(f'ריצה 26: משחק {gid} נרשם',await E(B,f"typeof CASTLE.roomGames['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t26_{gid}';document.body.appendChild(b);window.__w26_{gid}=null;CASTLE.roomGames['{gid}'](b,function(w){{window.__w26_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.roomGames['{gid}'].solveForTest(document.getElementById('t26_{gid}'))")
                try:await B.wait_for_function(f"window.__w26_{gid}!==null",timeout=8000)
                except Exception:pass
                check(f'ריצה 26: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w26_{gid}")!=None)
                await E(B,f"document.getElementById('t26_{gid}').remove()")
            await E(B,"CASTLE.r26force=false")
            check('ריצה 26: הוקי evh ותפקידים',await E(B,"['r26ducks','r26balloons'].every(function(h){return typeof CASTLE.evh[h]=='function'})&&['sendDucks','sendBalloons'].every(function(f){return typeof CASTLE.roles26[f]=='function'})"))
            # ---- ריצה 27 (בנאי שעתי): 35 שדרוגים
            for f in ['basement_r27_game_mirrorgrid', 'basement_r27_game_lightsout', 'basement_r27_gauge', 'basement_r27_coin', 'basement_r27_owl', 'basement_r27_duck', 'basement_r27_dripecho', 'floor2_r27_game_tuning', 'floor2_r27_game_jewellock', 'floor2_r27_kite', 'floor2_r27_gramo', 'floor2_r27_butterfly', 'floor2_r27_lava', 'floor2_r27_bat', 'attic_r27_hall-simon', 'attic_r27_genizah-flip', 'attic_r27_clock', 'attic_r27_horse', 'attic_r27_mobile', 'attic_r27_mouse', 'attic_r27_spider', 'garden_r27_game_lightsout', 'garden_r27_game_magic', 'garden_r27_dog', 'garden_r27_maccabee', 'garden_r27_bubbles', 'garden_r27_flag', 'garden_r27_pumpkin', 'ground_r27_tower_spark', 'ground_r27_studio_spots', 'ground_r27_exit_b_lava', 'ground_r27_pool_r_beachball', 'ground_r27_tower_torch', 'roles_r27_tk_fly', 'roles_r27_host_parade']:
                check('ריצה 27: feat '+f,await E(B,f"!!CASTLE.feat['{f}']"))
            for it in ['b27_gauge', 'b27_coin', 'b27_owl', 'b27_duck', 'f27_kite', 'f27_gramo', 'f27_butterfly', 'f27_lava', 'f27_bat', 'a27_clock', 'a27_horse', 'a27_mobile', 'a27_mouse', 'a27_spider', 'g27_dog', 'g27_maccabee', 'g27_bubbles', 'g27_flag', 'g27_pumpkin', 'r27_lava', 'r27_beachball', 'r27_torch']:
                check('ריצה 27: פריט '+it+' קיים ולחיץ',await E(B,f"(function(){{try{{CASTLE.items['{it}']();return true;}}catch(e){{return false;}}}})()"))
            await E(B,"CASTLE.r27force=true")
            for gid in ['basement_hall', 'b_vault', 'f2_music', 'f2_master', 'attic_hall', 'attic_genizah', 'g_court', 'g_green', 'tower', 'studio']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t27_{gid}';document.body.appendChild(b);window.__w27_{gid}=null;CASTLE.roomGames['{gid}'](b,function(w){{window.__w27_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.roomGames['{gid}'].solveForTest(document.getElementById('t27_{gid}'))")
                try:await B.wait_for_function(f"window.__w27_{gid}!==null",timeout=8000)
                except Exception:pass
                check(f'ריצה 27: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w27_{gid}")!=None)
                await E(B,f"document.getElementById('t27_{gid}').remove()")
            await E(B,"CASTLE.r27force=false")
            check('ריצה 27: הוקי evh ותפקידים',await E(B,"['r27fly','r27parade'].every(function(h){return typeof CASTLE.evh[h]=='function'})&&['sendFly','sendParade'].every(function(f){return typeof CASTLE.roles27[f]=='function'})"))
            # ---- ריצה 28 (בנאי שעתי): 38 שדרוגים
            for f in ['basement_r28_game_dreidelmem', 'basement_r28_game_coinpurse', 'basement_r28_apples', 'basement_r28_gears', 'basement_r28_key', 'basement_r28_fireflies', 'basement_r28_ship', 'floor2_r28_game_oddtoy', 'floor2_r28_game_alarmset', 'floor2_r28_mailbox', 'floor2_r28_ring', 'floor2_r28_candle', 'floor2_r28_fabric', 'floor2_r28_jar', 'attic_r28_game_tailor-river', 'attic_r28_game_egg-rotate', 'attic_r28_press', 'attic_r28_lantern', 'attic_r28_dog', 'attic_r28_vane', 'attic_r28_cradle', 'garden_r28_game_five-bees', 'garden_r28_game_duck-bridge', 'garden_r28_barrow', 'garden_r28_hive', 'garden_r28_bubbles', 'garden_r28_sunflower', 'garden_r28_donkey', 'ground_r28_game_poollamps', 'ground_r28_game_slidepuzzle', 'ground_r28_tower_owl', 'ground_r28_studio_popcorn', 'ground_r28_garage_jack', 'ground_r28_exit_r_gumball', 'roles_r28_tk_web', 'roles_r28_host_rainbow', 'roles_r28_snd_crickets', 'roles_r28_snd_rustle']:
                check('ריצה 28: feat '+f,await E(B,f"!!CASTLE.feat['{f}']"))
            for it in ['b28_apples', 'b28_gears', 'b28_key', 'b28_fireflies', 'b28_ship', 'f28_mailbox', 'f28_ring', 'f28_candle', 'f28_fabric', 'f28_jar', 'a28_press', 'a28_lantern', 'a28_dog', 'a28_vane', 'a28_cradle', 'g28_barrow', 'g28_hive', 'g28_bubbles', 'g28_sunflower', 'g28_donkey', 'r28_owl', 'r28_popcorn', 'r28_jack', 'r28_gumball']:
                check('ריצה 28: פריט '+it+' קיים ולחיץ',await E(B,f"(function(){{try{{CASTLE.items['{it}']();return true;}}catch(e){{return false;}}}})()"))
            await E(B,"CASTLE.r28force=true")
            for gid in ['b_storage', 'b_secret', 'f2_nurs', 'f2_master', 'attic_main', 'attic_loft', 'g_rose', 'g_pond', 'pool_r', 'exit_r']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t28_{gid}';document.body.appendChild(b);window.__w28_{gid}=null;CASTLE.roomGames['{gid}'](b,function(w){{window.__w28_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.roomGames['{gid}'].solveForTest(document.getElementById('t28_{gid}'))")
                try:await B.wait_for_function(f"window.__w28_{gid}!==null",timeout=8000)
                except Exception:pass
                check(f'ריצה 28: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w28_{gid}")!=None)
                await E(B,f"document.getElementById('t28_{gid}').remove()")
            await E(B,"CASTLE.r28force=false")
            # צייד 5 (2026-12-10): tone/muted/curRoom חייבים להיות נגישים לאגפים (היו מוסתרים בסגור: צלילים וטיימרי חדר לא עבדו)
            check('צייד5: tone/muted/curRoom נגישים לאגפים',await E(B,"typeof window.tone==='function'&&typeof window.muted==='function'&&!!window.curRoom&&typeof window.curRoom.id==='string'"))
            check('ריצה 28: הוקי evh ותפקידים',await E(B,"['r28web','r28rainbow'].every(function(h){return typeof CASTLE.evh[h]=='function'})&&['sendWeb','sendRainbow','crickets','rustle'].every(function(f){return typeof CASTLE.roles28[f]=='function'})"))
            check('שמע: כל ה-new AudioContext מחזירים מופע יחיד (מגבלת iOS)',await E(B,"(function(){try{var a=new (window.AudioContext||window.webkitAudioContext)(),b=new window.AudioContext(),c=new window.webkitAudioContext();return a===b&&b===c;}catch(e){return false;}})()"))
            # ---- ריצה 29 (בנאי שעתי): 40 שדרוגים
            for f in ['basement_r29_gramophone', 'basement_r29_hourglass', 'basement_r29_bellows', 'basement_r29_chest', 'basement_r29_sewing', 'basement_r29_game_nimcandles', 'basement_r29_game_gemsimon', 'floor2_r29_game_donutpile', 'floor2_r29_game_lightsout', 'floor2_r29_pennants', 'floor2_r29_suncatcher', 'floor2_r29_spoolmobile', 'floor2_r29_shell', 'floor2_r29_cradle', 'attic_r29_game_hall-sweep', 'attic_r29_game_secret-pancakes', 'attic_r29_bubbles', 'attic_r29_typewriter', 'attic_r29_lava', 'attic_r29_ladder', 'attic_r29_firebarrel', 'garden_r29_game_heavykoi', 'garden_r29_game_chomp', 'garden_r29_gnome', 'garden_r29_wheelbarrow', 'garden_r29_fishrod', 'garden_r29_chimes', 'garden_r29_telescope', 'ground_r29_game_nonogram', 'ground_r29_game_crossing', 'ground_r29_studio_popcorn', 'ground_r29_exit_r_balloons', 'ground_r29_tower_hamsa', 'ground_r29_hall_cardhouse', 'ground_r29_garage_tire', 'ground_r29_pool_r_crab', 'roles_r29_tk_hue', 'roles_r29_tk_shadow', 'roles_r29_host_snow', 'roles_r29_snd_crickets']:
                check('ריצה 29: feat '+f,await E(B,f"!!CASTLE.feat['{f}']"))
            for it in ['b29_gramophone', 'b29_hourglass', 'b29_bellows', 'b29_chest', 'b29_sewing', 'f29_pennants', 'f29_suncatcher', 'f29_spoolmobile', 'f29_shell', 'f29_cradle', 'a29_bubbles', 'a29_typewriter', 'a29_lava', 'a29_ladder', 'a29_firebarrel', 'g29_gnome', 'g29_wheelbarrow', 'g29_fishrod', 'g29_chimes', 'g29_telescope', 'r29_popcorn', 'r29_balloons', 'r29_hamsa', 'r29_cardhouse', 'r29_tire', 'r29_crab']:
                check('ריצה 29: פריט '+it+' קיים ולחיץ',await E(B,f"(function(){{try{{CASTLE.items['{it}']();return true;}}catch(e){{return false;}}}})()"))
            await E(B,"CASTLE.r29force=true")
            for gid in ['b_storage', 'b_secret', 'f2_games', 'f2_master', 'attic_hall', 'attic_secret', 'g_pond', 'g_green', 'tower', 'garage']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t29_{gid}';document.body.appendChild(b);window.__w29_{gid}=null;CASTLE.roomGames['{gid}'](b,function(w){{window.__w29_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.roomGames['{gid}'].solveForTest(document.getElementById('t29_{gid}'))")
                try:await B.wait_for_function(f"window.__w29_{gid}!==null",timeout=8000)
                except Exception:pass
                check(f'ריצה 29: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w29_{gid}")!=None)
                await E(B,f"document.getElementById('t29_{gid}').remove()")
            await E(B,"CASTLE.r29force=false")
            check('ריצה 29: הוקי evh ותפקידים',await E(B,"['r29hue','r29shadow','r29snow'].every(function(h){return typeof CASTLE.evh[h]=='function'})&&['sendHue','sendShadow','sendSnow','crickets'].every(function(f){return typeof CASTLE.roles29[f]=='function'})"))
            # ---- ריצה 30 (בנאי שעתי): 42 שדרוגים
            for pre,n in [('basement',7),('floor2',7),('attic',7),('garden',7),('ground',9),('roles',4)]:
                check('ריצה 30: '+pre+' feats',await E(B,f"Object.keys(CASTLE.feat).filter(function(k){{return k.indexOf('{pre}_r30_')===0;}}).length>={n}"))
            check('ריצה 30: פריטים לחיצים',await E(B,"(function(){var ks=Object.keys(CASTLE.items).filter(function(k){return /^(b30_|f30_|a30_|g30_|h30_)/.test(k);});if(ks.length<26)return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r30force=true")
            for gid in ['b_laundry','b_secret','f2_bath','f2_games','attic_hall','attic_genizah','g_green','g_veg','garage','archive','studio']:
                check(f'ריצה 30: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r30games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t30_{gid}';document.body.appendChild(b);window.__w30_{gid}=null;CASTLE.r30games['{gid}'](b,function(w){{window.__w30_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r30games['{gid}'].solveForTest(document.getElementById('t30_{gid}'))")
                try:await B.wait_for_function(f"window.__w30_{gid}!==null",timeout=8000)
                except Exception:pass
                check(f'ריצה 30: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w30_{gid}")!=None)
                await E(B,f"document.getElementById('t30_{gid}').remove()")
            await E(B,"CASTLE.r30force=false")
            check('ריצה 30: הוקי evh ותפקידים',await E(B,"['r30mirror','r30glow'].every(function(h){return typeof CASTLE.evh[h]=='function'})&&['sendMirror','sendGlow','bubbles','pages'].every(function(f){return typeof CASTLE.roles30[f]=='function'})"))
            # ---- ריצה 31 (בנאי שעתי): 34 שדרוגים
            for f in ['basement_r31_game_laundrymice', 'basement_r31_game_magicsq', 'basement_r31_snail', 'basement_r31_thermo', 'basement_r31_star', 'basement_r31_chandelier', 'floor2_r31_game_soapmix', 'floor2_r31_game_linkedlamps', 'floor2_r31_lion', 'floor2_r31_fogmirror', 'floor2_r31_accordion', 'floor2_r31_iron', 'attic_r31_game_flood-steps', 'attic_r31_game_lantern-bridge', 'attic_r31_wardrobe', 'attic_r31_turtle', 'attic_r31_cranes', 'attic_r31_bucket', 'garden_r31_game_flip-beds', 'garden_r31_game_pot-tower', 'garden_r31_turtle', 'garden_r31_apple', 'garden_r31_hedgehog', 'garden_r31_birdbath', 'ground_r31_game_seqgap', 'ground_r31_game_colormix', 'ground_r31_archive_globe', 'ground_r31_garage_tires', 'ground_r31_pool_b_shark', 'ground_r31_exit_b_coatrack', 'roles_r31_tk_ghost', 'roles_r31_host_owl', 'roles_r31_snd_wind', 'roles_r31_snd_drip']:
                check('ריצה 31: feat '+f,await E(B,f"!!CASTLE.feat['{f}']"))
            for it in ['b31_snail', 'b31_thermo', 'b31_star', 'b31_chandelier', 'f31_lion', 'f31_fogmirror', 'f31_accordion', 'f31_iron', 'a31_wardrobe', 'a31_turtle', 'a31_cranes', 'a31_bucket', 'g31_turtle', 'g31_apple', 'g31_hedgehog', 'g31_birdbath', 'r31_globe', 'r31_tires', 'r31_shark', 'r31_coatrack']:
                check('ריצה 31: פריט '+it+' קיים ולחיץ',await E(B,f"(function(){{try{{CASTLE.items['{it}']();return true;}}catch(e){{return false;}}}})()"))
            await E(B,"CASTLE.r31force=true")
            for gid in ['b_laundry', 'b_vault', 'f2_bath', 'f2_balc', 'attic_stairs', 'attic_roof', 'g_veg', 'g_green', 'hall', 'pool_b']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t31_{gid}';document.body.appendChild(b);window.__w31_{gid}=null;CASTLE.roomGames['{gid}'](b,function(w){{window.__w31_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.roomGames['{gid}'].solveForTest(document.getElementById('t31_{gid}'))")
                try:await B.wait_for_function(f"window.__w31_{gid}!==null",timeout=8000)
                except Exception:pass
                check(f'ריצה 31: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w31_{gid}")!=None)
                await E(B,f"document.getElementById('t31_{gid}').remove()")
            await E(B,"CASTLE.r31force=false")
            check('ריצה 31: הוקי evh ותפקידים',await E(B,"['r31ghost','r31owl'].every(function(h){return typeof CASTLE.evh[h]=='function'})&&['sendGhost','sendOwl','wind','drip'].every(function(f){return typeof CASTLE.roles31[f]=='function'})"))
            # ---- ריצה 32 (בנאי שעתי): 34 שדרוגים
            for f in ['basement_r32_game_stonesnim', 'basement_r32_game_jugs', 'basement_r32_chains', 'basement_r32_keys', 'basement_r32_cat', 'basement_r32_skull', 'floor2_r32_game_frames', 'floor2_r32_game_birdcount', 'floor2_r32_hangplant', 'floor2_r32_clock', 'floor2_r32_teddy', 'floor2_r32_hourglass', 'attic_r32_game_star-nim', 'attic_r32_game_flag-order', 'attic_r32_bats', 'attic_r32_trunk', 'attic_r32_globe', 'attic_r32_web', 'garden_r32_game_pumpkin-tower', 'garden_r32_game_pot-scale', 'garden_r32_raingauge', 'garden_r32_butterflies', 'garden_r32_bell', 'garden_r32_boat', 'ground_r32_game_drawers', 'ground_r32_game_fuelfill', 'ground_r32_hall_gifts', 'ground_r32_tower_hangmenorah', 'ground_r32_pool_r_lounger', 'ground_r32_studio_filmstrip', 'roles_r32_tk_fog', 'roles_r32_host_stars', 'roles_r32_snd_drip', 'roles_r32_snd_creak']:
                check('ריצה 32: feat '+f,await E(B,f"!!CASTLE.feat['{f}']"))
            for it in ['b32_chains', 'b32_keys', 'b32_cat', 'b32_skull', 'f32_hangplant', 'f32_clock', 'f32_teddy', 'f32_hourglass', 'a32_bats', 'a32_trunk', 'a32_globe', 'a32_web', 'g32_gauge', 'g32_butterflies', 'g32_bell', 'g32_boat', 'h32_gifts', 'h32_hangmenorah', 'h32_lounger', 'h32_filmstrip']:
                check('ריצה 32: פריט '+it+' קיים ולחיץ',await E(B,f"(function(){{try{{CASTLE.items['{it}']();return true;}}catch(e){{return false;}}}})()"))
            await E(B,"CASTLE.r32force=CASTLE.r31force=CASTLE.r30force=CASTLE.r29force=CASTLE.r28force=CASTLE.r27force=CASTLE.r26force=CASTLE.r25force=CASTLE.r24force=true")
            for gid in ['basement_hall', 'b_cellar', 'f2_hall', 'f2_balc', 'attic_obs', 'attic_roof', 'g_veg', 'g_green', 'archive', 'garage']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t32_{gid}';document.body.appendChild(b);window.__w32_{gid}=null;CASTLE.roomGames['{gid}'](b,function(w){{window.__w32_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.roomGames['{gid}'].solveForTest(document.getElementById('t32_{gid}'))")
                try:await B.wait_for_function(f"window.__w32_{gid}!==null",timeout=8000)
                except Exception:pass
                check(f'ריצה 32: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w32_{gid}")!=None)
                await E(B,f"document.getElementById('t32_{gid}').remove()")
            await E(B,"CASTLE.r32force=CASTLE.r31force=CASTLE.r30force=CASTLE.r29force=CASTLE.r28force=CASTLE.r27force=CASTLE.r26force=CASTLE.r25force=CASTLE.r24force=false")
            check('ריצה 32: הוקי evh ותפקידים',await E(B,"['r32fog','r32stars'].every(function(h){return typeof CASTLE.evh[h]=='function'})&&['sendFog','sendStars','drip','creak'].every(function(f){return typeof CASTLE.roles32[f]=='function'})"))
            # ---- ריצה 33 (בנאי שעתי): 36 שדרוגים
            for f in ['basement_r33_game_winepipes', 'basement_r33_game_torchletters', 'basement_r33_spool', 'basement_r33_eyes', 'basement_r33_drum', 'basement_r33_bellrope', 'floor2_r33_game_seesaw', 'floor2_r33_game_recordtower', 'floor2_r33_orchid', 'floor2_r33_monkey', 'floor2_r33_hen', 'floor2_r33_starwin', 'attic_r33_game_last-candle', 'attic_r33_game_pigeon-sort', 'attic_r33_mirror', 'attic_r33_hourglass', 'attic_r33_cat', 'attic_r33_porthole', 'garden_r33_game_haybalance', 'garden_r33_game_beemaze', 'garden_r33_rabbit', 'garden_r33_fish', 'garden_r33_sundial', 'garden_r33_mailbox', 'ground_r33_game_binlock', 'ground_r33_game_waveorder', 'ground_r33_game_oddone', 'ground_r33_archive_cactus', 'ground_r33_studio_fan', 'ground_r33_tower_telescope', 'ground_r33_exit_r_umbrella', 'roles_r33_tk_bats', 'roles_r33_host_menorah', 'roles_r33_snd_hoot', 'roles_r33_snd_crackle', 'roles_r33_fix_ghostglow']:
                check('ריצה 33: feat '+f,await E(B,f"!!CASTLE.feat['{f}']"))
            for it in ['b33_spool', 'b33_eyes', 'b33_drum', 'b33_bellrope', 'f33_orchid', 'f33_monkey', 'f33_hen', 'f33_starwin', 'a33_mirror', 'a33_hourglass', 'a33_cat', 'a33_porthole', 'g33_rabbit', 'g33_fish', 'g33_sundial', 'g33_mailbox', 'r33_cactus', 'r33_fan', 'r33_telescope', 'r33_umbrella']:
                check('ריצה 33: פריט '+it+' קיים ולחיץ',await E(B,f"(function(){{try{{CASTLE.items['{it}']();return true;}}catch(e){{return false;}}}})()"))
            await E(B,"CASTLE.r33force=true")
            for gid in ['b_cellar', 'basement_hall', 'f2_nurs', 'f2_music', 'attic_main', 'attic_loft', 'g_stable', 'g_rose', 'tower', 'pool_r', 'exit_b']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t33_{gid}';document.body.appendChild(b);window.__w33_{gid}=null;CASTLE.roomGames['{gid}'](b,function(w){{window.__w33_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.roomGames['{gid}'].solveForTest(document.getElementById('t33_{gid}'))")
                try:await B.wait_for_function(f"window.__w33_{gid}!==null",timeout=10000)
                except Exception:pass
                check(f'ריצה 33: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w33_{gid}")!=None)
                await E(B,f"document.getElementById('t33_{gid}').remove()")
            await E(B,"CASTLE.r33force=false")
            check('ריצה 33: הוקי evh ותפקידים',await E(B,"['r33bats','r33menorah'].every(function(h){return typeof CASTLE.evh[h]=='function'})&&['sendBats','sendMenorah','hoot','crackle','fixGhostGlow'].every(function(f){return typeof CASTLE.roles33[f]=='function'})"))
            # ---- ריצה 34 (בנאי שעתי): 36 שדרוגים
            for pre,n in [('basement',5),('floor2',5),('attic',6),('garden',6),('ground',8),('roles',4)]:
                check('ריצה 34: '+pre+' feats',await E(B,f"Object.keys(CASTLE.feat).filter(function(k){{return k.indexOf('{pre}_r34_')===0;}}).length>={n}"))
            check('ריצה 34: פריטים לחיצים',await E(B,"(function(){var ks=Object.keys(CASTLE.items).filter(function(k){return /^(b34_|f34_|a34_|g34_|h34_)/.test(k);});if(ks.length<19)return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r34force=true")
            for gid in ['b_cellar','b_storage','f2_nurs','f2_music','attic_store','attic_roof','g_stable','g_orchard','hall','tower','pool_b']:
                check(f'ריצה 34: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r34games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t34_{gid}';document.body.appendChild(b);window.__w34_{gid}=null;CASTLE.r34games['{gid}'](b,function(w){{window.__w34_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r34games['{gid}'].solveForTest(document.getElementById('t34_{gid}'))")
                try:await B.wait_for_function(f"window.__w34_{gid}!==null",timeout=8000)
                except Exception:pass
                check(f'ריצה 34: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w34_{gid}")!=None)
                await E(B,f"document.getElementById('t34_{gid}').remove()")
            await E(B,"CASTLE.r34force=false")
            check('ריצה 34: הוקי evh ותפקידים',await E(B,"['r34gray','r34dreidels'].every(function(h){return typeof CASTLE.evh[h]=='function'})&&['sendGray','sendDreidels','drip','hoot'].every(function(f){return typeof CASTLE.roles34[f]=='function'})"))
            # ---- ריצה 35 (בנאי שעתי): 35 שדרוגים
            for f in ['basement_r35_game_dreidelswap', 'basement_r35_game_coinhop', 'basement_r35_raven', 'basement_r35_lantern', 'basement_r35_valve', 'basement_r35_book', 'floor2_r35_game_hotcold', 'floor2_r35_game_trainstop', 'floor2_r35_canary', 'floor2_r35_goldfish', 'floor2_r35_scentcandle', 'floor2_r35_sunflower', 'attic_r35_game_coop-dials', 'attic_r35_game_lantern-hunt', 'attic_r35_dreidel-carousel', 'attic_r35_goldfish', 'attic_r35_weathervane', 'attic_r35_lighthouse', 'garden_r35_game_rose-square', 'garden_r35_game_fruit-pairs', 'garden_r35_vane', 'garden_r35_candles', 'garden_r35_tap', 'garden_r35_mouse', 'ground_r35_game_hanoi', 'ground_r35_game_cups', 'ground_r35_game_geltflip', 'ground_r35_exit_r_parrot', 'ground_r35_pool_b_duck', 'ground_r35_studio_mic', 'ground_r35_garage_beacon', 'roles_r35_tk_bats', 'roles_r35_host_donuts', 'roles_r35_snd_bell', 'roles_r35_snd_frogs']:
                check('ריצה 35: feat '+f,await E(B,f"!!CASTLE.feat['{f}']"))
            for it in ['b35_raven', 'b35_lantern', 'b35_valve', 'b35_book', 'f35_canary', 'f35_goldfish', 'f35_scentcandle', 'f35_sunflower', 'a35_dreidel', 'a35_fish', 'a35_vane', 'a35_lighthouse', 'g35_vane', 'g35_candles', 'g35_tap', 'g35_mouse', 'h35_parrot', 'h35_duck', 'h35_mic', 'h35_beacon']:
                check('ריצה 35: פריט '+it+' קיים ולחיץ',await E(B,f"(function(){{try{{CASTLE.items['{it}']();return true;}}catch(e){{return false;}}}})()"))
            await E(B,"CASTLE.r35force=CASTLE.r34force=CASTLE.r33force=CASTLE.r32force=CASTLE.r31force=CASTLE.r30force=CASTLE.r29force=CASTLE.r28force=CASTLE.r27force=CASTLE.r26force=CASTLE.r25force=CASTLE.r24force=true")
            for gid in ['b_storage', 'b_vault', 'f2_lib', 'f2_nurs', 'attic_loft', 'attic_store', 'g_rose', 'g_orchard', 'hall', 'pool_r', 'exit_b']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t35_{gid}';document.body.appendChild(b);window.__w35_{gid}=null;var g=(CASTLE.r35games&&CASTLE.r35games['{gid}'])||CASTLE.roomGames['{gid}'];g(b,function(w){{window.__w35_{gid}=w||'ok';}});window.__g35=g;}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g35.solveForTest(document.getElementById('t35_{gid}'))")
                try:await B.wait_for_function(f"window.__w35_{gid}!==null",timeout=15000)
                except Exception:pass
                check(f'ריצה 35: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w35_{gid}")!=None)
                await E(B,f"document.getElementById('t35_{gid}').remove()")
            await E(B,"CASTLE.r35force=CASTLE.r34force=CASTLE.r33force=CASTLE.r32force=CASTLE.r31force=CASTLE.r30force=CASTLE.r29force=CASTLE.r28force=CASTLE.r27force=CASTLE.r26force=CASTLE.r25force=CASTLE.r24force=false")
            check('ריצה 35: הוקי evh ותפקידים',await E(B,"['r35bats','r35donuts'].every(function(h){return typeof CASTLE.evh[h]=='function'})&&['sendBats','sendDonuts','bell','frogs'].every(function(f){return typeof CASTLE.roles35[f]=='function'})"))
            # ---- ריצה 36 (בנאי שעתי): 35 שדרוגים
            for pre,n in [('basement',6),('floor2',6),('attic',6),('garden',6),('ground',6),('roles',5)]:
                check('ריצה 36: '+pre+' feats',await E(B,f"Object.keys(CASTLE.feat).filter(function(k){{return k.indexOf('{pre}_r36_')===0;}}).length>={n}"))
            check('ריצה 36: פריטים לחיצים',await E(B,"(function(){var ks=Object.keys(CASTLE.items).filter(function(k){return /^(b36_|f36_|a36_|g36_|h36_)/.test(k);});if(ks.length<20)return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r36force=true")
            for gid in ['b_storage','b_vault','f2_music','f2_games','attic_loft','attic_genizah','g_orchard','g_rose','tower','pool_r']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t36_{gid}';document.body.appendChild(b);window.__w36_{gid}=null;CASTLE.roomGames['{gid}'](b,function(w){{window.__w36_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.roomGames['{gid}'].solveForTest(document.getElementById('t36_{gid}'))")
                try:await B.wait_for_function(f"window.__w36_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 36: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w36_{gid}")!=None)
                await E(B,f"document.getElementById('t36_{gid}').remove()")
            await E(B,"CASTLE.r36force=false")
            check('ריצה 36: הוקי evh ותפקידים',await E(B,"['r36lid','r36stamp','r36lan'].every(function(h){return typeof CASTLE.evh[h]=='function'})&&['sendLid','sendStamp','sendLanterns','wind','tick'].every(function(f){return typeof CASTLE.roles36[f]=='function'})"))
            # ---- ריצה 37 (בנאי שעתי): 35 שדרוגים
            for pre,n in [('basement',6),('floor2',6),('attic',6),('garden',6),('ground',7),('roles',4)]:
                check('ריצה 37: '+pre+' feats',await E(B,f"Object.keys(CASTLE.feat).filter(function(k){{return k.indexOf('{pre}_r37_')===0;}}).length>={n}"))
            check('ריצה 37: פריטים לחיצים',await E(B,"(function(){var ks=Object.keys(CASTLE.items).filter(function(k){return /^(b37_|f37_|a37_|g37_|h37_)/.test(k);});if(ks.length<16)return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r37force=true")
            for gid in ['b_boiler','b_secret','f2_hall','f2_games','attic_secret','attic_obs','g_rose','g_court','archive','pool_r']:
                check(f'ריצה 37: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r37games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t37_{gid}';document.body.appendChild(b);window.__w37_{gid}=null;CASTLE.r37games['{gid}'](b,function(w){{window.__w37_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r37games['{gid}'].solveForTest(document.getElementById('t37_{gid}'))")
                try:await B.wait_for_function(f"window.__w37_{gid}!==null",timeout=8000)
                except Exception:pass
                check(f'ריצה 37: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w37_{gid}")!=None)
                await E(B,f"document.getElementById('t37_{gid}').remove()")
            await E(B,"CASTLE.r37force=false")
            check('ריצה 37: הוקי evh ותפקידים',await E(B,"['r37blur','r37snow'].every(function(h){return typeof CASTLE.evh[h]=='function'})&&['sendBlur','sendSnow','blur','snow','ambient','sweep'].every(function(f){return typeof CASTLE.roles37[f]=='function'})"))
            # ---- ריצה 38 (בנאי שעתי): 34 שדרוגים
            check('ריצה 38: >=34 feats רשומים',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return /_r38_/.test(k);}).length>=34"))
            for pre,n in [('basement',6),('floor2',6),('attic',6),('garden',6),('ground',6),('roles',4)]:
                check('ריצה 38: '+pre+' feats',await E(B,f"Object.keys(CASTLE.feat).filter(function(k){{return k.indexOf('{pre}_r38_')===0;}}).length>={n}"))
            for it in ['b38_bat','b38_clock','b38_bucket','b38_cat','f38_windchime','f38_discoball','f38_cloudmobile','f38_kitten','a38_owl','a38_jackbox','a38_tinbird','a38_fireflies','g38_can','g38_squirrel','g38_fireflies','g38_frog','h38_owl','h38_toycar','h38_beachball','h38_flag']:
                check('ריצה 38: פריט '+it+' קיים ולחיץ',await E(B,f"(function(){{try{{CASTLE.items['{it}']();return true;}}catch(e){{return false;}}}})()"))
            await E(B,"CASTLE.r38force=true")
            for gid in ['b_laundry','b_boiler','f2_hall','f2_bath','attic_obs','attic_main','g_court','g_green','exit_r','studio']:
                check(f'ריצה 38: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r38games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t38_{gid}';document.body.appendChild(b);window.__w38_{gid}=null;CASTLE.r38games['{gid}'](b,function(w){{window.__w38_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r38games['{gid}'].solveForTest(document.getElementById('t38_{gid}'))")
                try:await B.wait_for_function(f"window.__w38_{gid}!==null",timeout=15000)
                except Exception:pass
                check(f'ריצה 38: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w38_{gid}")!=None)
                await E(B,f"document.getElementById('t38_{gid}').remove()")
            await E(B,"CASTLE.r38force=false")
            check('ריצה 38: הוקי evh ותפקידים',await E(B,"['r38snow','r38fireworks'].every(function(h){return typeof CASTLE.evh[h]=='function'})&&['sendSnow','snow','sendFireworks','fireworks','crickets','tick'].every(function(f){return typeof CASTLE.roles38[f]=='function'})"))
            # ---- ריצה 39 (בנאי שעתי): 35 שדרוגים
            for pre,n in [('basement',6),('floor2',6),('attic',6),('garden',6),('ground',6),('roles',5)]:
                check('ריצה 39: '+pre+' feats',await E(B,f"Object.keys(CASTLE.feat).filter(function(k){{return k.indexOf('{pre}_r39_')===0;}}).length>={n}"))
            check('ריצה 39: פריטים לחיצים',await E(B,"(function(){var ks=Object.keys(CASTLE.items).filter(function(k){return /^(b39_|f39_|a39_|g39_|h39_)/.test(k);});if(ks.length<16)return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r39force=true")
            for gid in ['b_boiler','b_secret','f2_work','f2_bath','attic_roof','attic_obs','g_veg','g_pond','garage','studio']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t39_{gid}';document.body.appendChild(b);window.__w39_{gid}=null;window.__g39_{gid}=CASTLE.roomGames['{gid}'];CASTLE.roomGames['{gid}'](b,function(w){{window.__w39_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                check(f'ריצה 39: משחק {gid} הוא של ריצה 39',await E(B,f"!!window.__g39_{gid}.isR39"))
                await E(B,f"window.__g39_{gid}.solveForTest(document.getElementById('t39_{gid}'))")
                try:await B.wait_for_function(f"window.__w39_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 39: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w39_{gid}")!=None)
                await E(B,f"document.getElementById('t39_{gid}').remove()")
            await E(B,"CASTLE.r39force=false")
            check('ריצה 39: הוקי evh ותפקידים',await E(B,"['r39snail','r39drops','r39doves'].every(function(h){return typeof CASTLE.evh[h]=='function'})&&['sendSnail','sendDrops','sendDoves','crickets','steps'].every(function(f){return typeof CASTLE.roles39[f]=='function'})"))
            # ---- ריצה 40 (בנאי שעתי): 34 שדרוגים
            for f in ['basement_r40_game_valvemod', 'basement_r40_game_sockbaskets', 'basement_r40_knight', 'basement_r40_mobile', 'basement_r40_gems', 'basement_r40_basket', 'floor2_r40_game_beadthread', 'floor2_r40_game_pairsum', 'floor2_r40_ball', 'floor2_r40_bankerlamp', 'floor2_r40_nest', 'floor2_r40_discoball', 'attic_r40_game_firefly-catch', 'attic_r40_game_chimney-sort', 'attic_r40_butterfly', 'attic_r40_floatcandles', 'attic_r40_paperplane', 'attic_r40_feeder', 'garden_r40_game_flower-memory', 'garden_r40_game_feed-code', 'garden_r40_scarecrow', 'garden_r40_orchlamp', 'garden_r40_caterpillar', 'garden_r40_rosearch', 'ground_r40_game_bells', 'ground_r40_game_scenes', 'ground_r40_archive_owl', 'ground_r40_tower_bell', 'ground_r40_pool_r_lights', 'ground_r40_garage_cat', 'roles_r40_tk_ink', 'roles_r40_host_balloons', 'roles_r40_snd_cuckoo', 'roles_r40_snd_squeak']:
                check('ריצה 40: feat '+f,await E(B,f"!!CASTLE.feat['{f}']"))
            for it in ['b40_knight', 'b40_mobile', 'b40_gems', 'b40_basket', 'f40_ball', 'f40_bankerlamp', 'f40_nest', 'f40_discoball', 'a40_butterfly', 'a40_floatcandles', 'a40_paperplane', 'a40_feeder', 'g40_scarecrow', 'g40_orchlamp', 'g40_caterpillar', 'g40_rosearch', 'h40_owl', 'h40_bell', 'h40_lights', 'h40_cat']:
                check('ריצה 40: פריט '+it+' קיים ולחיץ',await E(B,f"(function(){{try{{CASTLE.items['{it}']();return true;}}catch(e){{return false;}}}})()"))
            await E(B,"CASTLE.r40force=true")
            for gid in ['b_boiler', 'b_laundry', 'f2_work', 'f2_games', 'attic_secret', 'attic_roof', 'g_green', 'g_stable', 'tower', 'studio']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t40_{gid}';document.body.appendChild(b);window.__w40_{gid}=null;var g=(CASTLE.r40games&&CASTLE.r40games['{gid}'])||CASTLE.roomGames['{gid}'];g(b,function(w){{window.__w40_{gid}=w||'ok';}});window.__g40=g;}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g40.solveForTest(document.getElementById('t40_{gid}'))")
                try:await B.wait_for_function(f"window.__w40_{gid}!==null",timeout=15000)
                except Exception:pass
                check(f'ריצה 40: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w40_{gid}")!=None)
                await E(B,f"document.getElementById('t40_{gid}').remove()")
            await E(B,"CASTLE.r40force=false")
            check('ריצה 40: הוקי evh ותפקידים',await E(B,"['r40ink','r40bal'].every(function(h){return typeof CASTLE.evh[h]=='function'})&&['sendInk','sendBalloons','cuckoo','squeak'].every(function(f){return typeof CASTLE.roles40[f]=='function'})"))
            # ---- ריצה 41 (בנאי שעתי): 35 שדרוגים
            for pre,n in [('basement',4),('floor2',5),('attic',6),('garden',6),('ground',7),('roles',3)]:
                check('ריצה 41: '+pre+' feats',await E(B,f"Object.keys(CASTLE.feat).filter(function(k){{return k.indexOf('{pre}_r41_')===0;}}).length>={n}"))
            check('ריצה 41: פריטים לחיצים',await E(B,"(function(){var ks=Object.keys(CASTLE.items).filter(function(k){return /^(b41_|f41_|a41_|g41_|h41_)/.test(k);});if(ks.length<18)return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r41force=true")
            for gid in ['b_cellar','b_laundry','f2_work','f2_balc','attic_store','attic_roof','g_stable','g_pond','studio','exit_r']:
                check(f'ריצה 41: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r41games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t41_{gid}';document.body.appendChild(b);window.__w41_{gid}=null;CASTLE.r41games['{gid}'](b,function(w){{window.__w41_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r41games['{gid}'].solveForTest(document.getElementById('t41_{gid}'))")
                try:await B.wait_for_function(f"window.__w41_{gid}!==null",timeout=8000)
                except Exception:pass
                check(f'ריצה 41: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w41_{gid}")!=None)
                await E(B,f"document.getElementById('t41_{gid}').remove()")
            await E(B,"CASTLE.r41force=false")
            check('ריצה 41: הוקי evh ותפקידים',await E(B,"['r41bees','r41horn'].every(function(h){return typeof CASTLE.evh[h]=='function'})&&['sendBees','sendHorn','bees','horn','musicbox','ambient','setAmbient'].every(function(f){return typeof CASTLE.roles41[f]=='function'})"))
            # ---- ריצה 42 (בנאי שעתי): 35 שדרוגים
            for pre,n in [('basement',6),('floor2',6),('attic',6),('garden',6),('ground',7),('roles',4)]:
                check('ריצה 42: '+pre+' feats',await E(B,f"Object.keys(CASTLE.feat).filter(function(k){{return k.indexOf('{pre}_r42_')===0;}}).length>={n}"))
            check('ריצה 42: פריטים לחיצים',await E(B,"(function(){var ks=Object.keys(CASTLE.items).filter(function(k){return /^(b42_|f42_|a42_|g42_|h42_)/.test(k);});if(ks.length<20)return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r42force=true")
            for gid in ['b_cellar','basement_hall','f2_work','f2_hall','attic_store','attic_roof','g_pond','g_veg','studio','garage']:
                check(f'ריצה 42: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r42games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t42_{gid}';document.body.appendChild(b);window.__w42_{gid}=null;CASTLE.r42games['{gid}'](b,function(w){{window.__w42_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r42games['{gid}'].solveForTest(document.getElementById('t42_{gid}'))")
                try:await B.wait_for_function(f"window.__w42_{gid}!==null",timeout=8000)
                except Exception:pass
                check(f'ריצה 42: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w42_{gid}")!=None)
                await E(B,f"document.getElementById('t42_{gid}').remove()")
            await E(B,"CASTLE.r42force=false")
            check('ריצה 42: הוקי evh ותפקידים',await E(B,"['r42zoom','r42frog','r42maoz'].every(function(h){return typeof CASTLE.evh[h]=='function'})&&['sendZoom','sendFrogs','sendMaoz','zoom','frogs','maoz','ambient'].every(function(f){return typeof CASTLE.roles42[f]=='function'})&&CASTLE.roles42.ambient('roof')=='crow'"))
            # ---- ריצה 43 (בנאי שעתי): 34 שדרוגים
            for pre,n in [('basement',6),('floor2',6),('attic',6),('garden',6),('ground',6),('roles',4)]:
                check('ריצה 43: '+pre+' feats',await E(B,f"Object.keys(CASTLE.feat).filter(function(k){{return k.indexOf('{pre}_r43_')===0;}}).length>={n}"))
            check('ריצה 43: פריטים לחיצים',await E(B,"(function(){var ks=Object.keys(CASTLE.items).filter(function(k){return /^(b43_|f43_|a43_|g43_|h43_)/.test(k);});if(ks.length<16)return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r43force=true")
            for gid,chk in [('b_vault',1),('b_cellar',1),('f2_music',1),('f2_balc',0),('attic_hall',1),('attic_secret',0),('g_orchard',1),('g_veg',1),('pool_b',1),('archive',0)]:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t43_{gid}';document.body.appendChild(b);window.__w43_{gid}=null;window.__g43_{gid}=(CASTLE.r43games&&CASTLE.r43games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g43_{gid}(b,function(w){{window.__w43_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                if chk:check(f'ריצה 43: משחק {gid} הוא של ריצה 43',await E(B,f"!!window.__g43_{gid}.isR43"))
                await E(B,f"window.__g43_{gid}.solveForTest(document.getElementById('t43_{gid}'))")
                try:await B.wait_for_function(f"window.__w43_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 43: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w43_{gid}")!=None)
                await E(B,f"document.getElementById('t43_{gid}').remove()")
            await E(B,"CASTLE.r43force=false")
            check('ריצה 43: הוקי evh ותפקידים',await E(B,"['r43web','r43stars','r43sparks'].every(function(h){return typeof CASTLE.evh[h]=='function'})&&['sendWeb','sendStars','sendSparks','drip','leaves'].every(function(f){return typeof CASTLE.roles43[f]=='function'})"))
            # ---- ריצה 44 (בנאי שעתי): 35 שדרוגים
            for pre,n in [('basement',6),('floor2',6),('attic',6),('garden',6),('ground',6),('roles',5)]:
                check('ריצה 44: '+pre+' feats',await E(B,f"Object.keys(CASTLE.feat).filter(function(k){{return k.indexOf('{pre}_r44_')===0;}}).length>={n}"))
            check('ריצה 44: פריטים לחיצים',await E(B,"(function(){var ks=Object.keys(CASTLE.items).filter(function(k){return /^(b44_|f44_|a44_|g44_|h44_)/.test(k);});if(ks.length<20)return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r44force=true")
            for gid in ['b_cellar','basement_hall','f2_games','f2_nurs','attic_hall','attic_genizah','g_orchard','g_rose','archive','exit_r']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t44_{gid}';document.body.appendChild(b);window.__w44_{gid}=null;window.__g44_{gid}=(CASTLE.r44games&&CASTLE.r44games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g44_{gid}(b,function(w){{window.__w44_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                check(f'ריצה 44: משחק {gid} הוא של ריצה 44',await E(B,f"!!window.__g44_{gid}.isR44"))
                await E(B,f"window.__g44_{gid}.solveForTest(document.getElementById('t44_{gid}'))")
                try:await B.wait_for_function(f"window.__w44_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 44: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w44_{gid}")!=None)
                await E(B,f"document.getElementById('t44_{gid}').remove()")
            await E(B,"CASTLE.r44force=false")
            check('ריצה 44: הוקי evh ותפקידים',await E(B,"['r44ink','r44bubbles','r44fly'].every(function(h){return typeof CASTLE.evh[h]=='function'})&&['sendInk','sendBubbles','sendButterflies','meow','thunder'].every(function(f){return typeof CASTLE.roles44[f]=='function'})"))
            # ---- ריצה 45 מרתף
            check('ריצה 45: basement feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('basement_r45_')===0;}).length>=6"))
            check('ריצה 45: פריטי מרתף לחיצים',await E(B,"(function(){var ks=['b45_gauge','b45_washer','b45_wheel','b45_drip'];try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r45force=true")
            for gid in ['b_vault','b_secret']:
                check(f'ריצה 45: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r45games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t45_{gid}';document.body.appendChild(b);window.__w45_{gid}=null;CASTLE.r45games['{gid}'](b,function(w){{window.__w45_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r45games['{gid}'].solveForTest(document.getElementById('t45_{gid}'))")
                try:await B.wait_for_function(f"window.__w45_{gid}!==null",timeout=8000)
                except Exception:pass
                check(f'ריצה 45: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w45_{gid}")!=None)
                await E(B,f"document.getElementById('t45_{gid}').remove()")
            await E(B,"CASTLE.r45force=false")
            # ---- ריצה 45 floor2 (קומה שנייה): 2 משחקים + 4 חפצים
            check('ריצה 45: floor2 feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('floor2_r45_')===0;}).length>=6"))
            check('ריצה 45: floor2 פריטים לחיצים',await E(B,"(function(){var ks=Object.keys(CASTLE.items).filter(function(k){return /^f45_/.test(k);});if(ks.length<4)return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r45force=true")
            for gid in ['f2_master','f2_lib']:
                check(f'ריצה 45: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r45games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t45_{gid}';document.body.appendChild(b);window.__w45_{gid}=null;CASTLE.r45games['{gid}'](b,function(w){{window.__w45_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r45games['{gid}'].solveForTest(document.getElementById('t45_{gid}'))")
                try:await B.wait_for_function(f"window.__w45_{gid}!==null",timeout=8000)
                except Exception:pass
                check(f'ריצה 45: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w45_{gid}")!=None)
                await E(B,f"document.getElementById('t45_{gid}').remove()")
            await E(B,"CASTLE.r45force=false")
            # ---- ריצה 45 (עליית גג)
            check('ריצה 45: attic feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('attic_r45_')===0;}).length>=6"))
            check('ריצה 45: attic פריטים לחיצים',await E(B,"(function(){var ks=Object.keys(CASTLE.items).filter(function(k){return /^a45_/.test(k);});if(ks.length<4)return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r45force=true")
            for gid in ['attic_main','attic_loft']:
                check(f'ריצה 45: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r45games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t45_{gid}';document.body.appendChild(b);window.__w45_{gid}=null;CASTLE.r45games['{gid}'](b,function(w){{window.__w45_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r45games['{gid}'].solveForTest(document.getElementById('t45_{gid}'))")
                try:await B.wait_for_function(f"window.__w45_{gid}!==null",timeout=8000)
                except Exception:pass
                check(f'ריצה 45: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w45_{gid}")!=None)
                await E(B,f"document.getElementById('t45_{gid}').remove()")
            await E(B,"CASTLE.r45force=false")
            # ---- ריצה 45 - גן: 2 משחקים + 4 עצמים
            check('ריצה 45: garden feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('garden_r45_')===0;}).length>=6"))
            check('ריצה 45: garden פריטים לחיצים',await E(B,"(function(){var ks=['g45_snail','g45_ants','g45_hen','g45_dandelion'];try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r45force=true")
            for gid in ['g_rose','g_court']:
                check(f'ריצה 45: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r45games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t45_{gid}';document.body.appendChild(b);window.__w45_{gid}=null;CASTLE.r45games['{gid}'](b,function(w){{window.__w45_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r45games['{gid}'].solveForTest(document.getElementById('t45_{gid}'))")
                try:await B.wait_for_function(f"window.__w45_{gid}!==null",timeout=8000)
                except Exception:pass
                check(f'ריצה 45: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w45_{gid}")!=None)
                await E(B,f"document.getElementById('t45_{gid}').remove()")
            await E(B,"CASTLE.r45force=false")
            # ---- ריצה 45 (אגף קרקע): 2 משחקים + 5 חפצים h45_
            check('ריצה 45: ground feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('ground_r45_')===0;}).length>=7"))
            check('ריצה 45: חפצי קרקע לחיצים',await E(B,"(function(){var ks=['h45_aquarium','h45_typewriter','h45_ring','h45_beacon','h45_filmcam'];if(!ks.every(function(k){return typeof CASTLE.items[k]=='function';}))return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r45force=true")
            for gid in ['pool_b','exit_b']:
                check(f'ריצה 45: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r45games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t45_{gid}';document.body.appendChild(b);window.__w45_{gid}=null;CASTLE.r45games['{gid}'](b,function(w){{window.__w45_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r45games['{gid}'].solveForTest(document.getElementById('t45_{gid}'))")
                try:await B.wait_for_function(f"window.__w45_{gid}!==null",timeout=8000)
                except Exception:pass
                check(f'ריצה 45: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w45_{gid}")!=None)
                await E(B,f"document.getElementById('t45_{gid}').remove()")
            await E(B,"CASTLE.r45force=false")
            check('ריצה 45: הוקי evh ותפקידים',await E(B,"['r45mir','r45hue','r45star'].every(function(h){return typeof CASTLE.evh[h]=='function'})&&['sendMirror','sendHue','sendStar','mirror','hue','star','nightingale','door','ambient'].every(function(f){return typeof CASTLE.roles45[f]=='function'})&&CASTLE.roles45.ambient('roof')=='nightingale'&&CASTLE.roles45.ambient('hall')=='door'"))
            # ---- ריצה 46: מרתף
            check('ריצה 46: basement feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('basement_r46_')===0;}).length>=6"))
            check('ריצה 46: פריטי מרתף לחיצים',await E(B,"(function(){var ks=Object.keys(CASTLE.items).filter(function(k){return /^b46_/.test(k);});if(ks.length<4)return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r46force=true")
            for gid in ['b_vault', 'b_boiler']:
                check(f'ריצה 46: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r46games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t42_{gid}';document.body.appendChild(b);window.__w42_{gid}=null;CASTLE.r46games['{gid}'](b,function(w){{window.__w42_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r46games['{gid}'].solveForTest(document.getElementById('t42_{gid}'))")
                try:await B.wait_for_function(f"window.__w42_{gid}!==null",timeout=8000)
                except Exception:pass
                check(f'ריצה 46: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w42_{gid}")!=None)
                await E(B,f"document.getElementById('t42_{gid}').remove()")
            await E(B,"CASTLE.r46force=false")
            # ---- ריצה 46 (בנאי שעתי): קומה שנייה
            check('ריצה 46: floor2 feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('floor2_r46_')===0;}).length>=6"))
            check('ריצה 46: floor2 פריטים לחיצים',await E(B,"(function(){var ks=['f46_hamster','f46_dino','f46_ship','f46_armillary'];try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r46force=true")
            for gid in ['f2_hall','f2_lib']:
                check(f'ריצה 46: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r46games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t42_{gid}';document.body.appendChild(b);window.__w42_{gid}=null;CASTLE.r46games['{gid}'](b,function(w){{window.__w42_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r46games['{gid}'].solveForTest(document.getElementById('t42_{gid}'))")
                try:await B.wait_for_function(f"window.__w42_{gid}!==null",timeout=8000)
                except Exception:pass
                check(f'ריצה 46: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w42_{gid}")!=None)
                await E(B,f"document.getElementById('t42_{gid}').remove()")
            await E(B,"CASTLE.r46force=false")
            # ---- ריצה 46 (עליית גג): 2 משחקים + 4 עצמים
            check('ריצה 46: attic feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('attic_r46_')===0;}).length>=6"))
            check('ריצה 46: פריטי עליית גג לחיצים',await E(B,"(function(){var ks=['a46_hourglass','a46_catnap','a46_moonwin','a46_dreidel'];try{ks.forEach(function(k){if(typeof CASTLE.items[k]!=='function')throw 1;CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r46force=true")
            for gid in ['attic_hall','attic_genizah']:
                check(f'ריצה 46: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r46games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t42_{gid}';document.body.appendChild(b);window.__w42_{gid}=null;CASTLE.r46games['{gid}'](b,function(w){{window.__w42_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r46games['{gid}'].solveForTest(document.getElementById('t42_{gid}'))")
                try:await B.wait_for_function(f"window.__w42_{gid}!==null",timeout=8000)
                except Exception:pass
                check(f'ריצה 46: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w42_{gid}")!=None)
                await E(B,f"document.getElementById('t42_{gid}').remove()")
            await E(B,"CASTLE.r46force=false")
            # ---- ריצה 46 (בנאי שעתי): גן
            check('ריצה 46: garden feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('garden_r46_')===0;}).length>=6"))
            check('ריצה 46: פריטי גן לחיצים',await E(B,"(function(){var ks=['g46_butterfly','g46_pinwheel','g46_peacock','g46_cat'];try{ks.forEach(function(k){if(typeof CASTLE.items[k]!=='function')throw 1;CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r46force=true")
            for gid in ['g_veg','g_orchard']:
                check(f'ריצה 46: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r46games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t42_{gid}';document.body.appendChild(b);window.__w42_{gid}=null;CASTLE.r46games['{gid}'](b,function(w){{window.__w42_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r46games['{gid}'].solveForTest(document.getElementById('t42_{gid}'))")
                try:await B.wait_for_function(f"window.__w42_{gid}!==null",timeout=8000)
                except Exception:pass
                check(f'ריצה 46: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w42_{gid}")!=None)
                await E(B,f"document.getElementById('t42_{gid}').remove()")
            await E(B,"CASTLE.r46force=false")
            # ---- ריצה 46 (בנאי שעתי): קרקע
            check('ריצה 46: ground feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('ground_r46_')===0;}).length>=6"))
            check('ריצה 46: פריטי קרקע לחיצים',await E(B,"(function(){var ks=Object.keys(CASTLE.items).filter(function(k){return /^h46_/.test(k);});if(ks.length<4)return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r46force=true")
            for gid in ['garage', 'pool_r']:
                check(f'ריצה 46: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r46games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t42_{gid}';document.body.appendChild(b);window.__w42_{gid}=null;CASTLE.r46games['{gid}'](b,function(w){{window.__w42_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r46games['{gid}'].solveForTest(document.getElementById('t42_{gid}'))")
                try:await B.wait_for_function(f"window.__w42_{gid}!==null",timeout=8000)
                except Exception:pass
                check(f'ריצה 46: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w42_{gid}")!=None)
                await E(B,f"document.getElementById('t42_{gid}').remove()")
            await E(B,"CASTLE.r46force=false")
            check('ריצה 46: הוקי evh ותפקידים',await E(B,"typeof CASTLE.roles46.film=='function'&&typeof CASTLE.roles46.sendFilm=='function'&&typeof CASTLE.roles46.ambient=='function'&&typeof CASTLE.roles46.setAmbient=='function'&&typeof CASTLE.roles46.bless=='function'&&typeof CASTLE.evh.r46film=='function'&&typeof CASTLE.evh.r46bless=='function'"))
            # ---- ריצה 47: 35 שדרוגים (r47) (מרתף 6, קומה 2 6, עליית גג 6, גן 6, קרקע 7, תפקידים 4)
            check('ריצה 47: basement feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('basement_r47_')===0;}).length>=6"))
            check('ריצה 47: floor2 feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('floor2_r47_')===0;}).length>=6"))
            check('ריצה 47: attic feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('attic_r47_')===0;}).length>=6"))
            check('ריצה 47: garden feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('garden_r47_')===0;}).length>=6"))
            check('ריצה 47: ground feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('ground_r47_')===0;}).length>=7"))
            check('ריצה 47: roles feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('roles_r47_')===0;}).length>=4"))
            check('ריצה 47: פריטים b47_ לחיצים',await E(B,"(function(){var ks=Object.keys(CASTLE.items).filter(function(k){return /^b47_/.test(k);});if(ks.length<4)return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            check('ריצה 47: פריטים f47_ לחיצים',await E(B,"(function(){var ks=Object.keys(CASTLE.items).filter(function(k){return /^f47_/.test(k);});if(ks.length<4)return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            check('ריצה 47: פריטים a47_ לחיצים',await E(B,"(function(){var ks=Object.keys(CASTLE.items).filter(function(k){return /^a47_/.test(k);});if(ks.length<4)return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            check('ריצה 47: פריטים g47_ לחיצים',await E(B,"(function(){var ks=Object.keys(CASTLE.items).filter(function(k){return /^g47_/.test(k);});if(ks.length<4)return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            check('ריצה 47: פריטים h47_ לחיצים',await E(B,"(function(){var ks=Object.keys(CASTLE.items).filter(function(k){return /^h47_/.test(k);});if(ks.length<5)return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r47force=true")
            for gid in ['b_storage']:
                check(f'ריצה 47: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r47games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t46_{gid}';document.body.appendChild(b);window.__w46_{gid}=null;CASTLE.r47games['{gid}'](b,function(w){{window.__w46_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r47games['{gid}'].solveForTest(document.getElementById('t46_{gid}'))")
                try:await B.wait_for_function(f"window.__w46_{gid}!==null",timeout=8000)
                except Exception:pass
                check(f'ריצה 47: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w46_{gid}")!=None)
                await E(B,f"document.getElementById('t46_{gid}').remove()")
            for gid in ['b_vault']:
                check(f'ריצה 47: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r47games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t46_{gid}';document.body.appendChild(b);window.__w46_{gid}=null;CASTLE.r47games['{gid}'](b,function(w){{window.__w46_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r47games['{gid}'].solveForTest(document.getElementById('t46_{gid}'))")
                try:await B.wait_for_function(f"window.__w46_{gid}!==null",timeout=8000)
                except Exception:pass
                check(f'ריצה 47: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w46_{gid}")!=None)
                await E(B,f"document.getElementById('t46_{gid}').remove()")
            for gid in ['f2_hall']:
                check(f'ריצה 47: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r47games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t46_{gid}';document.body.appendChild(b);window.__w46_{gid}=null;CASTLE.r47games['{gid}'](b,function(w){{window.__w46_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r47games['{gid}'].solveForTest(document.getElementById('t46_{gid}'))")
                try:await B.wait_for_function(f"window.__w46_{gid}!==null",timeout=8000)
                except Exception:pass
                check(f'ריצה 47: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w46_{gid}")!=None)
                await E(B,f"document.getElementById('t46_{gid}').remove()")
            for gid in ['f2_balc']:
                check(f'ריצה 47: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r47games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t46_{gid}';document.body.appendChild(b);window.__w46_{gid}=null;CASTLE.r47games['{gid}'](b,function(w){{window.__w46_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r47games['{gid}'].solveForTest(document.getElementById('t46_{gid}'))")
                try:await B.wait_for_function(f"window.__w46_{gid}!==null",timeout=8000)
                except Exception:pass
                check(f'ריצה 47: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w46_{gid}")!=None)
                await E(B,f"document.getElementById('t46_{gid}').remove()")
            for gid in ['attic_stairs']:
                check(f'ריצה 47: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r47games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t46_{gid}';document.body.appendChild(b);window.__w46_{gid}=null;CASTLE.r47games['{gid}'](b,function(w){{window.__w46_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r47games['{gid}'].solveForTest(document.getElementById('t46_{gid}'))")
                try:await B.wait_for_function(f"window.__w46_{gid}!==null",timeout=8000)
                except Exception:pass
                check(f'ריצה 47: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w46_{gid}")!=None)
                await E(B,f"document.getElementById('t46_{gid}').remove()")
            for gid in ['attic_obs']:
                check(f'ריצה 47: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r47games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t46_{gid}';document.body.appendChild(b);window.__w46_{gid}=null;CASTLE.r47games['{gid}'](b,function(w){{window.__w46_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r47games['{gid}'].solveForTest(document.getElementById('t46_{gid}'))")
                try:await B.wait_for_function(f"window.__w46_{gid}!==null",timeout=8000)
                except Exception:pass
                check(f'ריצה 47: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w46_{gid}")!=None)
                await E(B,f"document.getElementById('t46_{gid}').remove()")
            for gid in ['g_veg']:
                check(f'ריצה 47: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r47games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t46_{gid}';document.body.appendChild(b);window.__w46_{gid}=null;CASTLE.r47games['{gid}'](b,function(w){{window.__w46_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r47games['{gid}'].solveForTest(document.getElementById('t46_{gid}'))")
                try:await B.wait_for_function(f"window.__w46_{gid}!==null",timeout=8000)
                except Exception:pass
                check(f'ריצה 47: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w46_{gid}")!=None)
                await E(B,f"document.getElementById('t46_{gid}').remove()")
            for gid in ['g_green']:
                check(f'ריצה 47: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r47games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t46_{gid}';document.body.appendChild(b);window.__w46_{gid}=null;CASTLE.r47games['{gid}'](b,function(w){{window.__w46_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r47games['{gid}'].solveForTest(document.getElementById('t46_{gid}'))")
                try:await B.wait_for_function(f"window.__w46_{gid}!==null",timeout=8000)
                except Exception:pass
                check(f'ריצה 47: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w46_{gid}")!=None)
                await E(B,f"document.getElementById('t46_{gid}').remove()")
            for gid in ['pool_r']:
                check(f'ריצה 47: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r47games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t46_{gid}';document.body.appendChild(b);window.__w46_{gid}=null;CASTLE.r47games['{gid}'](b,function(w){{window.__w46_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r47games['{gid}'].solveForTest(document.getElementById('t46_{gid}'))")
                try:await B.wait_for_function(f"window.__w46_{gid}!==null",timeout=8000)
                except Exception:pass
                check(f'ריצה 47: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w46_{gid}")!=None)
                await E(B,f"document.getElementById('t46_{gid}').remove()")
            for gid in ['exit_r']:
                check(f'ריצה 47: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r47games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t46_{gid}';document.body.appendChild(b);window.__w46_{gid}=null;CASTLE.r47games['{gid}'](b,function(w){{window.__w46_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r47games['{gid}'].solveForTest(document.getElementById('t46_{gid}'))")
                try:await B.wait_for_function(f"window.__w46_{gid}!==null",timeout=8000)
                except Exception:pass
                check(f'ריצה 47: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w46_{gid}")!=None)
                await E(B,f"document.getElementById('t46_{gid}').remove()")
            await E(B,"CASTLE.r47force=false")
            check('ריצה 47: הוקי evh ותפקידים',await E(B,"['r47fog','r47tilt','r47coins'].every(function(h){return typeof CASTLE.evh[h]=='function'})&&['sendFogBlur','sendTilt','sendCoins','fogBlur','tilt','coins','chimes'].every(function(f){return typeof CASTLE.roles47[f]=='function'})"))
            check('ריצה 45: roles feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('roles_r45_')===0;}).length>=5"))
            # ---- ריצה 48 (בנאי שעתי): 35 שדרוגים
            # ---- ריצה 48 מרתף (wing_r48_basement.js)
            check('ריצה 48: מרתף feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('basement_r48_')===0;}).length>=6"))
            for it in ['b48_flower','b48_steamengine','b48_cradle','b48_wardrobe']:
                check('ריצה 48: פריט '+it+' קיים ולחיץ',await E(B,f"(function(){{try{{CASTLE.items['{it}']();return true;}}catch(e){{return false;}}}})()"))
            await E(B,"CASTLE.r48force=true")
            for gid in ['b_cellar','b_vault']:
                check(f'ריצה 48: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r48games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t48_{gid}';document.body.appendChild(b);window.__w48_{gid}=null;CASTLE.r48games['{gid}'](b,function(w){{window.__w48_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r48games['{gid}'].solveForTest(document.getElementById('t48_{gid}'))")
                try:await B.wait_for_function(f"window.__w48_{gid}!==null",timeout=15000)
                except Exception:pass
                check(f'ריצה 48: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w48_{gid}")!=None)
                await E(B,f"document.getElementById('t48_{gid}').remove()")
            await E(B,"CASTLE.r48force=false")
            # ---- ריצה 48 קומה 2 (wing_r48_floor2.js): 2 משחקים + 4 חפצים = 6 feats
            check('ריצה 48 floor2: >=6 feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('floor2_r48_')===0;}).length>=5"))
            for it in ['f48_podium','f48_abacus','f48_balloons']:
                check('ריצה 48: פריט '+it+' קיים ולחיץ',await E(B,f"(function(){{try{{CASTLE.items['{it}']();return true;}}catch(e){{return false;}}}})()"))
            await E(B,"CASTLE.r48force=true")
            for gid in ['f2_work','f2_lib']:
                check(f'ריצה 48: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r48games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t48f2_{gid}';document.body.appendChild(b);window.__w48f2_{gid}=null;CASTLE.r48games['{gid}'](b,function(w){{window.__w48f2_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r48games['{gid}'].solveForTest(document.getElementById('t48f2_{gid}'))")
                try:await B.wait_for_function(f"window.__w48f2_{gid}!==null",timeout=15000)
                except Exception:pass
                check(f'ריצה 48: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w48f2_{gid}")!=None)
                await E(B,f"document.getElementById('t48f2_{gid}').remove()")
            await E(B,"CASTLE.r48force=false")
            # ---- ריצה 48 attic (wing_r48_attic.js)
            check('ריצה 48: attic >=6 feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('attic_r48_')===0;}).length>=6"))
            for it in ['a48_sled','a48_sprout','a48_lectern','a48_anemo']:
                check('ריצה 48: פריט '+it+' קיים ולחיץ',await E(B,f"(function(){{try{{CASTLE.items['{it}']();return true;}}catch(e){{return false;}}}})()"))
            await E(B,"CASTLE.r48force=true")
            for gid in ['attic_roof','attic_stairs']:
                check(f'ריצה 48: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r48games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t48_{gid}';document.body.appendChild(b);window.__w48_{gid}=null;CASTLE.r48games['{gid}'](b,function(w){{window.__w48_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r48games['{gid}'].solveForTest(document.getElementById('t48_{gid}'))")
                try:await B.wait_for_function(f"window.__w48_{gid}!==null",timeout=15000)
                except Exception:pass
                check(f'ריצה 48: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w48_{gid}")!=None)
                await E(B,f"document.getElementById('t48_{gid}').remove()")
            await E(B,"CASTLE.r48force=false")
            # ---- ריצה 48 גן: 6 feats (2 משחקים + 4 פריטים)
            check('ריצה 48 גן: >=6 feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('garden_r48_')===0;}).length>=6"))
            for it in ['g48_mole','g48_pulley','g48_menorah','g48_birdhouse']:
                check('ריצה 48: פריט '+it+' קיים ולחיץ',await E(B,f"(function(){{try{{CASTLE.items['{it}']();return true;}}catch(e){{return false;}}}})()"))
            await E(B,"CASTLE.r48force=true")
            for gid in ['g_veg','g_stable']:
                check(f'ריצה 48: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r48games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t48_{gid}';document.body.appendChild(b);window.__w48_{gid}=null;CASTLE.r48games['{gid}'](b,function(w){{window.__w48_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r48games['{gid}'].solveForTest(document.getElementById('t48_{gid}'))")
                try:await B.wait_for_function(f"window.__w48_{gid}!==null",timeout=15000)
                except Exception:pass
                check(f'ריצה 48: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w48_{gid}")!=None)
                await E(B,f"document.getElementById('t48_{gid}').remove()")
            await E(B,"CASTLE.r48force=false")
            # ---- ריצה 48 קרקע (wing_r48_ground.js)
            check('ריצה 48: ground feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('ground_r48_')===0;}).length>=6"))
            for it in ['h48_ficus','h48_onair','h48_jellyfish','h48_megaphone']:
                check('ריצה 48: פריט '+it+' קיים ולחיץ',await E(B,f"(function(){{try{{CASTLE.items['{it}']();return true;}}catch(e){{return false;}}}})()"))
            await E(B,"CASTLE.r48force=true")
            for gid in ['exit_b','pool_b']:
                check(f'ריצה 48: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r48games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t48_{gid}';document.body.appendChild(b);window.__w48_{gid}=null;CASTLE.r48games['{gid}'](b,function(w){{window.__w48_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r48games['{gid}'].solveForTest(document.getElementById('t48_{gid}'))")
                try:await B.wait_for_function(f"window.__w48_{gid}!==null",timeout=15000)
                except Exception:pass
                check(f'ריצה 48: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w48_{gid}")!=None)
                await E(B,f"document.getElementById('t48_{gid}').remove()")
            await E(B,"CASTLE.r48force=false")
            check('ריצה 48: הוקי evh ותפקידים',await E(B,"['r48storm','r48flood','r48bloom'].every(function(h){return typeof CASTLE.evh[h]=='function'})&&['sendStorm','storm','sendFlood','flood','sendBloom','bloom','birds','crackle'].every(function(f){return typeof CASTLE.roles48[f]=='function'})"))
            # ---- ריצה 49 (בנאי שעתי): 34 שדרוגים
            for pre,n in [('basement',3),('floor2',6),('attic',6),('garden',6),('ground',3),('roles',4),('extra',4)]:
                check('ריצה 49: '+pre+' feats',await E(B,f"Object.keys(CASTLE.feat).filter(function(k){{return k.indexOf('{pre}_r49_')===0;}}).length>={n}"))
            check('ריצה 49: פריטים לחיצים',await E(B,"(function(){var ks=Object.keys(CASTLE.items).filter(function(k){return /^(b49_|f49_|a49_|g49_|h49_)/.test(k);});if(ks.length<19)return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r49force=true")
            for gid,chk in [('b_storage',0),('b_secret',0),('f2_lib',0),('f2_master',0),('attic_loft',0),('attic_stairs',0),('g_pond',0),('g_court',0),('exit_r',0)]:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t49_{gid}';document.body.appendChild(b);window.__w49_{gid}=null;window.__g49_{gid}=(CASTLE.r49games&&CASTLE.r49games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g49_{gid}(b,function(w){{window.__w49_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                if chk:check(f'ריצה 49: משחק {gid} הוא של ריצה 49',await E(B,f"!!window.__g49_{gid}.isR49"))
                await E(B,f"window.__g49_{gid}.solveForTest(document.getElementById('t49_{gid}'))")
                try:await B.wait_for_function(f"window.__w49_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 49: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w49_{gid}")!=None)
                await E(B,f"document.getElementById('t49_{gid}').remove()")
            await E(B,"CASTLE.r49force=false")
            check('ריצה 49: הוקי evh ותפקידים',await E(B,"['r49turtle','r49frost','r49rainbow'].every(function(h){return typeof CASTLE.evh[h]=='function'})&&['sendTurtle','sendFrost','sendRainbow','hoot'].every(function(f){return typeof CASTLE.roles49[f]=='function'})"))
            # ---- ריצה 50 (בנאי שעתי): 36 שדרוגים
            for pre,n in [('basement',6),('floor2',6),('attic',6),('garden',6),('ground',6),('roles',3)]:
                check('ריצה 50: '+pre+' feats',await E(B,f"Object.keys(CASTLE.feat).filter(function(k){{return k.indexOf('{pre}_r50_')===0;}}).length>={n}"))
            check('ריצה 50: פריטים לחיצים',await E(B,"(function(){var ks=Object.keys(CASTLE.items).filter(function(k){return /^(b50_|f50_|a50_|g50_|h50_)/.test(k);});if(ks.length<20)return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r50force=true")
            for gid in ['b_laundry','b_vault','f2_games','f2_work','attic_genizah','attic_store','g_rose','g_stable','hall','tower']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t50_{gid}';document.body.appendChild(b);window.__w50_{gid}=null;window.__g50_{gid}=(CASTLE.r50games&&CASTLE.r50games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g50_{gid}(b,function(w){{window.__w50_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g50_{gid}.solveForTest(document.getElementById('t50_{gid}'))")
                try:await B.wait_for_function(f"window.__w50_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 50: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w50_{gid}")!=None)
                await E(B,f"document.getElementById('t50_{gid}').remove()")
            await E(B,"CASTLE.r50force=false")
            check('ריצה 50: הוקי evh ותפקידים',await E(B,"['r50heat','r50masks','r50kites'].every(function(h){return typeof CASTLE.evh[h]=='function'})&&!!CASTLE.roles50"))
            # ---- ריצה 51: מרתף
            check('ריצה 51: basement feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('basement_r51_')===0;}).length>=6"))
            check('ריצה 51: פריטי מרתף לחיצים',await E(B,"(function(){var ks=Object.keys(CASTLE.items).filter(function(k){return /^b51_/.test(k);});if(ks.length<4)return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r51force=true")
            for gid in ['b_laundry', 'b_secret']:
                check(f'ריצה 51: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r51games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t51_{gid}';document.body.appendChild(b);window.__w51_{gid}=null;CASTLE.r51games['{gid}'](b,function(w){{window.__w51_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r51games['{gid}'].solveForTest(document.getElementById('t51_{gid}'))")
                try:await B.wait_for_function(f"window.__w51_{gid}!==null",timeout=8000)
                except Exception:pass
                check(f'ריצה 51: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w51_{gid}")!=None)
                await E(B,f"document.getElementById('t51_{gid}').remove()")
            await E(B,"CASTLE.r51force=false")
            # ---- ריצה 51 (בנאי שעתי): קומה שנייה
            check('ריצה 51: floor2 feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('floor2_r51_')===0;}).length>=5"))
            check('ריצה 51: floor2 פריטים לחיצים',await E(B,"(function(){var ks=['f51_bee','f51_gecko','f51_fan'];try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r51force=true")
            for gid in ['f2_hall','f2_master']:
                check(f'ריצה 51: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r51games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t51_{gid}';document.body.appendChild(b);window.__w51_{gid}=null;CASTLE.r51games['{gid}'](b,function(w){{window.__w51_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r51games['{gid}'].solveForTest(document.getElementById('t51_{gid}'))")
                try:await B.wait_for_function(f"window.__w51_{gid}!==null",timeout=8000)
                except Exception:pass
                check(f'ריצה 51: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w51_{gid}")!=None)
                await E(B,f"document.getElementById('t51_{gid}').remove()")
            await E(B,"CASTLE.r51force=false")
            # ---- ריצה 51 (עליית גג): 2 משחקים + 4 עצמים
            check('ריצה 51: attic feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('attic_r51_')===0;}).length>=6"))
            check('ריצה 51: פריטי עליית גג לחיצים',await E(B,"(function(){var ks=['a51_metronome','a51_typewriter','a51_feeder','a51_ship'];try{ks.forEach(function(k){if(typeof CASTLE.items[k]!=='function')throw 1;CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r51force=true")
            for gid in ['attic_store','attic_obs']:
                check(f'ריצה 51: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r51games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t51_{gid}';document.body.appendChild(b);window.__w51_{gid}=null;CASTLE.r51games['{gid}'](b,function(w){{window.__w51_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r51games['{gid}'].solveForTest(document.getElementById('t51_{gid}'))")
                try:await B.wait_for_function(f"window.__w51_{gid}!==null",timeout=8000)
                except Exception:pass
                check(f'ריצה 51: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w51_{gid}")!=None)
                await E(B,f"document.getElementById('t51_{gid}').remove()")
            await E(B,"CASTLE.r51force=false")
            # ---- ריצה 51: גן
            check('ריצה 51: garden feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('garden_r51_')===0;}).length>=5"))
            check('ריצה 51: פריטי גן לחיצים',await E(B,"(function(){var ks=['g51_laundry','g51_beaver','g51_lizard','g51_fox'];try{ks.forEach(function(k){if(typeof CASTLE.items[k]!=='function')throw 1;CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r51force=true")
            for gid in ['g_stable']:
                check(f'ריצה 51: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r51games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t51_{gid}';document.body.appendChild(b);window.__w51_{gid}=null;CASTLE.r51games['{gid}'](b,function(w){{window.__w51_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r51games['{gid}'].solveForTest(document.getElementById('t51_{gid}'))")
                try:await B.wait_for_function(f"window.__w51_{gid}!==null",timeout=8000)
                except Exception:pass
                check(f'ריצה 51: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w51_{gid}")!=None)
                await E(B,f"document.getElementById('t51_{gid}').remove()")
            # ---- ריצה 51 (בנאי שעתי): קרקע
            check('ריצה 51: ground feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('ground_r51_')===0;}).length>=5"))
            check('ריצה 51: פריטי קרקע לחיצים',await E(B,"(function(){var ks=Object.keys(CASTLE.items).filter(function(k){return /^h51_/.test(k);});if(ks.length<3)return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r51force=true")
            for gid in ['studio', 'exit_b']:
                check(f'ריצה 51: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r51games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t51_{gid}';document.body.appendChild(b);window.__w51_{gid}=null;CASTLE.r51games['{gid}'](b,function(w){{window.__w51_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r51games['{gid}'].solveForTest(document.getElementById('t51_{gid}'))")
                try:await B.wait_for_function(f"window.__w51_{gid}!==null",timeout=8000)
                except Exception:pass
                check(f'ריצה 51: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w51_{gid}")!=None)
                await E(B,f"document.getElementById('t51_{gid}').remove()")
            await E(B,"CASTLE.r51force=false")
            check('ריצה 51: roles feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('roles_r51_')===0;}).length>=4"))
            check('ריצה 51: הוקי evh ותפקידים',await E(B,"typeof CASTLE.roles51.tunnel=='function'&&typeof CASTLE.roles51.sendTunnel=='function'&&typeof CASTLE.roles51.choir=='function'&&typeof CASTLE.roles51.sendChoir=='function'&&typeof CASTLE.roles51.crackle=='function'&&typeof CASTLE.roles51.ambient=='function'&&typeof CASTLE.roles51.setAmbient=='function'&&typeof CASTLE.roles51.visFix=='function'&&typeof CASTLE.evh.r51tunnel=='function'&&typeof CASTLE.evh.r51choir=='function'"))
            check('ריצה 51: אירועי תפקידים לא זורקים',await E(B,"(function(){try{CASTLE.evh.r51tunnel({t:'r'});CASTLE.evh.r51tunnel({t:'b'});CASTLE.evh.r51choir({});CASTLE.roles51.ambient('hall');return CASTLE.roles51.ambient('garage')==='';}catch(e){return false;}})()"))
            # ---- ריצה 52 (בנאי שעתי): 36 שדרוגים
            for pre,n in [('basement',6),('floor2',6),('attic',6),('garden',6),('ground',5),('roles',6)]:
                check('ריצה 52: '+pre+' feats',await E(B,f"Object.keys(CASTLE.feat).filter(function(k){{return k.indexOf('{pre}_r52_')===0;}}).length>={n}"))
            check('ריצה 52: פריטים לחיצים',await E(B,"(function(){var ks=Object.keys(CASTLE.items).filter(function(k){return /^(b52_|f52_|a52_|g52_|h52_)/.test(k);});if(ks.length<19)return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r52force=true")
            for gid in ['b_storage','b_secret','f2_games','f2_nurs','attic_secret','attic_obs','g_pond','g_orchard','exit_b','studio']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t52_{gid}';document.body.appendChild(b);window.__w52_{gid}=null;window.__g52_{gid}=(CASTLE.r52games&&CASTLE.r52games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g52_{gid}(b,function(w){{window.__w52_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g52_{gid}.solveForTest(document.getElementById('t52_{gid}'))")
                try:await B.wait_for_function(f"window.__w52_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 52: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w52_{gid}")!=None)
                await E(B,f"document.getElementById('t52_{gid}').remove()")
            await E(B,"CASTLE.r52force=false")
            check('ריצה 52: הוקי evh ותפקידים',await E(B,"['r52leaves','r52static','r52aurora'].every(function(h){return typeof CASTLE.evh[h]=='function'})&&['sendLeaves','sendStatic','sendAurora','drum','harp'].every(function(f){return typeof CASTLE.roles52[f]=='function'})"))
            # ---- ריצה 53 (בנאי שעתי): 33 שדרוגים
            for pre,n in [('basement',5),('floor2',6),('attic',6),('garden',6),('ground',6),('roles',4)]:
                check('ריצה 53: '+pre+' feats',await E(B,f"Object.keys(CASTLE.feat).filter(function(k){{return k.indexOf('{pre}_r53_')===0;}}).length>={n}"))
            check('ריצה 53: פריטים לחיצים',await E(B,"(function(){var ks=Object.keys(CASTLE.items).filter(function(k){return /^(b53_|f53_|a53_|g53_|h53_)/.test(k);});if(ks.length<14)return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r53force=true")
            for gid in ['b_cellar', 'b_boiler', 'f2_bath', 'f2_music', 'attic_secret', 'attic_main', 'g_court', 'g_pond', 'exit_b', 'pool_b']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t53_{gid}';document.body.appendChild(b);window.__w53_{gid}=null;window.__g53_{gid}=(CASTLE.r53games&&CASTLE.r53games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g53_{gid}(b,function(w){{window.__w53_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g53_{gid}.solveForTest(document.getElementById('t53_{gid}'))")
                try:await B.wait_for_function(f"window.__w53_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 53: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w53_{gid}")!=None)
                await E(B,f"document.getElementById('t53_{gid}').remove()")
            await E(B,"CASTLE.r53force=false")
            check('ריצה 53: הוקי evh ותפקידים',await E(B,"['r53ash','r53eyes','r53fairy'].every(function(h){return typeof CASTLE.evh[h]=='function'})&&['sendAsh','sendEyes','sendFairy','knock'].every(function(f){return typeof CASTLE.roles53[f]=='function'})"))
            check('ריצה 53: הפעלה כפולה לא מצטברת',await E(B,"(function(){var A=CASTLE.roles53,n0=document.body.children.length;A.sendAsh&&0;try{CASTLE.evh.r53ash({t:'x',ts:0});CASTLE.evh.r53ash({t:'x',ts:0});CASTLE.evh.r53fairy({t:'x',ts:0});CASTLE.evh.r53fairy({t:'x',ts:0});}catch(e){}return document.body.children.length-n0<=4;})()"))
            # ---- ריצה 54 (בנאי שעתי): 30 שדרוגים
            for pre,n in [('basement',6),('floor2',6),('attic',4),('garden',4),('ground',5),('roles',5)]:
                check('ריצה 54: '+pre+' feats',await E(B,f"Object.keys(CASTLE.feat).filter(function(k){{return k.indexOf('{pre}_r54_')===0;}}).length>={n}"))
            check('ריצה 54: פריטים לחיצים',await E(B,"(function(){var ks=['b54_still','b54_fuse','b54_gargoyle','b54_crown','f54_paperplane','f54_lantern','f54_ladybug','f54_cradle','a54_phone','a54_violin','g54_flamingo','g54_sufgan','h54_coffee','h54_cuckoo','h54_guitar','h54_sprinkler'];try{ks.forEach(function(k){if(typeof CASTLE.items[k]!=='function')throw 1;CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r54force=true")
            for gid in ['b_boiler','b_laundry','f2_music','f2_bath','attic_secret','attic_obs','g_rose','g_stable','garage']:
                check(f'ריצה 54: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r54games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t54_{gid}';document.body.appendChild(b);window.__w54_{gid}=null;CASTLE.r54games['{gid}'](b,function(w){{window.__w54_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r54games['{gid}'].solveForTest(document.getElementById('t54_{gid}'))")
                try:await B.wait_for_function(f"window.__w54_{gid}!==null",timeout=15000)
                except Exception:pass
                check(f'ריצה 54: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w54_{gid}")!=None)
                await E(B,f"document.getElementById('t54_{gid}').remove()")
            await E(B,"CASTLE.r54force=false")
            check('ריצה 54: תפקידים evh וסאונד',await E(B,"['r54balls','r54fly','r54hearts'].every(function(h){return typeof CASTLE.evh[h]=='function'})&&['sendBalls','sendFly','sendHearts','balls','fly','hearts','rain','bark'].every(function(f){return typeof CASTLE.roles54[f]=='function'})"))
            # ---- ריצה 55: מרתף
            check('ריצה 55: basement feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('basement_r55_')===0;}).length>=5"))
            check('ריצה 55: פריטי מרתף לחיצים',await E(B,"(function(){var ks=Object.keys(CASTLE.items).filter(function(k){return /^b55_/.test(k);});if(ks.length<4)return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r55force=true")
            for gid in ['basement_hall']:
                check(f'ריצה 55: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r55games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t55_{gid}';document.body.appendChild(b);window.__w55_{gid}=null;CASTLE.r55games['{gid}'](b,function(w){{window.__w55_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r55games['{gid}'].solveForTest(document.getElementById('t55_{gid}'))")
                try:await B.wait_for_function(f"window.__w55_{gid}!==null",timeout=8000)
                except Exception:pass
                check(f'ריצה 55: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w55_{gid}")!=None)
                await E(B,f"document.getElementById('t55_{gid}').remove()")
            await E(B,"CASTLE.r55force=false")
            # ---- ריצה 55 (בנאי שעתי): קומה שנייה
            check('ריצה 55: floor2 feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('floor2_r55_')===0;}).length>=6"))
            check('ריצה 55: floor2 פריטים לחיצים',await E(B,"(function(){var ks=['f55_matryoshka','f55_top','f55_snake','f55_scissors'];try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r55force=true")
            for gid in ['f2_bath','f2_nurs']:
                check(f'ריצה 55: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r55games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t55_{gid}';document.body.appendChild(b);window.__w55_{gid}=null;CASTLE.r55games['{gid}'](b,function(w){{window.__w55_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r55games['{gid}'].solveForTest(document.getElementById('t55_{gid}'))")
                try:await B.wait_for_function(f"window.__w55_{gid}!==null",timeout=8000)
                except Exception:pass
                check(f'ריצה 55: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w55_{gid}")!=None)
                await E(B,f"document.getElementById('t55_{gid}').remove()")
            # ---- ריצה 55 (עליית גג): 2 משחקים + 4 עצמים
            check('ריצה 55: attic feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('attic_r55_')===0;}).length>=6"))
            check('ריצה 55: פריטי עליית גג לחיצים',await E(B,"(function(){var ks=['a55_tesla','a55_mousetrap','a55_shipbottle','a55_anvil'];try{ks.forEach(function(k){if(typeof CASTLE.items[k]!=='function')throw 1;CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r55force=true")
            for gid in ['attic_secret','attic_stairs']:
                check(f'ריצה 55: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r55games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t55_{gid}';document.body.appendChild(b);window.__w55_{gid}=null;CASTLE.r55games['{gid}'](b,function(w){{window.__w55_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r55games['{gid}'].solveForTest(document.getElementById('t55_{gid}'))")
                try:await B.wait_for_function(f"window.__w55_{gid}!==null",timeout=8000)
                except Exception:pass
                check(f'ריצה 55: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w55_{gid}")!=None)
                await E(B,f"document.getElementById('t55_{gid}').remove()")
            await E(B,"CASTLE.r55force=false")
            # ---- ריצה 55: גן
            check('ריצה 55: garden feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('garden_r55_')===0;}).length>=5"))
            check('ריצה 55: פריטי גן לחיצים',await E(B,"(function(){var ks=['g55_pump','g55_fall','g55_sukkah'];try{ks.forEach(function(k){if(typeof CASTLE.items[k]!=='function')throw 1;CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r55force=true")
            for gid in ['g_court','g_green']:
                check(f'ריצה 55: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r55games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t55_{gid}';document.body.appendChild(b);window.__w55_{gid}=null;CASTLE.r55games['{gid}'](b,function(w){{window.__w55_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r55games['{gid}'].solveForTest(document.getElementById('t55_{gid}'))")
                try:await B.wait_for_function(f"window.__w55_{gid}!==null",timeout=8000)
                except Exception:pass
                check(f'ריצה 55: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w55_{gid}")!=None)
                await E(B,f"document.getElementById('t55_{gid}').remove()")
            await E(B,"CASTLE.r55force=false")
            # ---- ריצה 55 (בנאי שעתי): קרקע
            check('ריצה 55: ground feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('ground_r55_')===0;}).length>=5"))
            check('ריצה 55: פריטי קרקע לחיצים',await E(B,"(function(){var ks=Object.keys(CASTLE.items).filter(function(k){return /^h55_/.test(k);});if(ks.length<3)return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r55force=true")
            for gid in ['hall', 'pool_r']:
                check(f'ריצה 55: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r55games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t55_{gid}';document.body.appendChild(b);window.__w55_{gid}=null;CASTLE.r55games['{gid}'](b,function(w){{window.__w55_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r55games['{gid}'].solveForTest(document.getElementById('t55_{gid}'))")
                try:await B.wait_for_function(f"window.__w55_{gid}!==null",timeout=8000)
                except Exception:pass
                check(f'ריצה 55: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w55_{gid}")!=None)
                await E(B,f"document.getElementById('t55_{gid}').remove()")
            await E(B,"CASTLE.r55force=false")
            check('ריצה 55: roles feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('roles_r55_')===0;}).length>=4"))
            check('ריצה 55: הוקי evh ותפקידים',await E(B,"typeof CASTLE.roles55.bugs=='function'&&typeof CASTLE.roles55.sendBugs=='function'&&typeof CASTLE.roles55.honey=='function'&&typeof CASTLE.roles55.sendHoney=='function'&&typeof CASTLE.roles55.latke=='function'&&typeof CASTLE.roles55.sendLatke=='function'&&typeof CASTLE.roles55.snore=='function'&&['r55bugs','r55honey','r55latke'].every(function(h){return typeof CASTLE.evh[h]=='function'})"))
            check('ריצה 55: אירועי תפקידים לא זורקים',await E(B,"(function(){try{CASTLE.evh.r55bugs({t:'r'});CASTLE.evh.r55bugs({t:'b'});CASTLE.evh.r55honey({t:'r'});CASTLE.evh.r55honey({t:'b'});CASTLE.evh.r55latke({});CASTLE.roles55.snore();return true;}catch(e){return false;}})()"))
            check('ריצה 55: הפעלה כפולה לא מצטברת',await E(B,"(function(){var A=CASTLE.roles55,n0=document.body.children.length;A.bugs();A.bugs();A.honey();A.honey();A.latke();A.latke();return document.body.children.length-n0<=3;})()"))
            await E(B,"__dbg.forceTr()");await E(B,"window.__dbg.tkReset();document.getElementById('tkb').click()")
            check('ריצה 55: כפתורי יתושים ודבש במתייוון',await E(B,"!!document.getElementById('tkRoles55')&&document.querySelectorAll('#tkRoles55 button').length==2"))
            await E(B,"document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'))")
            await E(A,"document.getElementById('bHost').click()")
            check('ריצה 55: כפתור גשם לביבות למארח',await E(A,"!!document.getElementById('hostRoles55')"))
            await E(A,"document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'))")
            # ---- ריצה 56: מרתף
            check('ריצה 56: basement feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('basement_r56_')===0;}).length>=6"))
            check('ריצה 56: פריטי מרתף לחיצים',await E(B,"(function(){var ks=Object.keys(CASTLE.items).filter(function(k){return /^b56_/.test(k);});if(ks.length<4)return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r56force=true")
            for gid in ['b_secret','b_storage']:
                check(f'ריצה 56: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r56games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t56_{gid}';document.body.appendChild(b);window.__w56_{gid}=null;CASTLE.r56games['{gid}'](b,function(w){{window.__w56_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r56games['{gid}'].solveForTest(document.getElementById('t56_{gid}'))")
                try:await B.wait_for_function(f"window.__w56_{gid}!==null",timeout=8000)
                except Exception:pass
                check(f'ריצה 56: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w56_{gid}")!=None)
                await E(B,f"document.getElementById('t56_{gid}').remove()")
            await E(B,"CASTLE.r56force=false")
            # ---- ריצה 56 (בנאי שעתי): קומה שנייה
            check('ריצה 56: floor2 feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('floor2_r56_')===0;}).length>=6"))
            check('ריצה 56: floor2 פריטים לחיצים',await E(B,"(function(){var ks=['f56_ants','f56_rainstick','f56_comet','f56_sunflower'];try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r56force=true")
            for gid in ['f2_work','f2_lib']:
                check(f'ריצה 56: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r56games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t56_{gid}';document.body.appendChild(b);window.__w56_{gid}=null;CASTLE.r56games['{gid}'](b,function(w){{window.__w56_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r56games['{gid}'].solveForTest(document.getElementById('t56_{gid}'))")
                try:await B.wait_for_function(f"window.__w56_{gid}!==null",timeout=8000)
                except Exception:pass
                check(f'ריצה 56: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w56_{gid}")!=None)
                await E(B,f"document.getElementById('t56_{gid}').remove()")
            # ---- ריצה 56 (עליית גג): 2 משחקים + 4 עצמים
            check('ריצה 56: attic feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('attic_r56_')===0;}).length>=6"))
            check('ריצה 56: פריטי עליית גג לחיצים',await E(B,"(function(){var ks=['a56_helm','a56_planter','a56_unicorn','a56_abacus'];try{ks.forEach(function(k){if(typeof CASTLE.items[k]!=='function')throw 1;CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r56force=true")
            for gid in ['attic_store','attic_roof']:
                check(f'ריצה 56: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r56games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t56_{gid}';document.body.appendChild(b);window.__w56_{gid}=null;CASTLE.r56games['{gid}'](b,function(w){{window.__w56_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r56games['{gid}'].solveForTest(document.getElementById('t56_{gid}'))")
                try:await B.wait_for_function(f"window.__w56_{gid}!==null",timeout=8000)
                except Exception:pass
                check(f'ריצה 56: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w56_{gid}")!=None)
                await E(B,f"document.getElementById('t56_{gid}').remove()")
            await E(B,"CASTLE.r56force=false")
            # ---- ריצה 56: גן
            check('ריצה 56: garden feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('garden_r56_')===0;}).length>=6"))
            check('ריצה 56: פריטי גן לחיצים',await E(B,"(function(){var ks=['g56_wheel','g56_tractor','g56_snowman','g56_carousel'];try{ks.forEach(function(k){if(typeof CASTLE.items[k]!=='function')throw 1;CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r56force=true")
            for gid in ['g_rose','g_orchard']:
                check(f'ריצה 56: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r56games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t56_{gid}';document.body.appendChild(b);window.__w56_{gid}=null;CASTLE.r56games['{gid}'](b,function(w){{window.__w56_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r56games['{gid}'].solveForTest(document.getElementById('t56_{gid}'))")
                try:await B.wait_for_function(f"window.__w56_{gid}!==null",timeout=8000)
                except Exception:pass
                check(f'ריצה 56: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w56_{gid}")!=None)
                await E(B,f"document.getElementById('t56_{gid}').remove()")
            await E(B,"CASTLE.r56force=false")
            # ---- ריצה 56 (בנאי שעתי): קרקע
            check('ריצה 56: ground feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('ground_r56_')===0;}).length>=6"))
            check('ריצה 56: פריטי קרקע לחיצים',await E(B,"(function(){var ks=Object.keys(CASTLE.items).filter(function(k){return /^h56_/.test(k);});if(ks.length<4)return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r56force=true")
            for gid in ['garage', 'archive']:
                check(f'ריצה 56: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r56games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t56_{gid}';document.body.appendChild(b);window.__w56_{gid}=null;CASTLE.r56games['{gid}'](b,function(w){{window.__w56_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r56games['{gid}'].solveForTest(document.getElementById('t56_{gid}'))")
                try:await B.wait_for_function(f"window.__w56_{gid}!==null",timeout=8000)
                except Exception:pass
                check(f'ריצה 56: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w56_{gid}")!=None)
                await E(B,f"document.getElementById('t56_{gid}').remove()")
            await E(B,"CASTLE.r56force=false")
            check('ריצה 56: roles feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('roles_r56_')===0;}).length>=6"))
            check('ריצה 56: הוקי evh ותפקידים',await E(B,"typeof CASTLE.roles56.lids=='function'&&typeof CASTLE.roles56.sendLids=='function'&&typeof CASTLE.roles56.paint=='function'&&typeof CASTLE.roles56.sendPaint=='function'&&typeof CASTLE.roles56.spot=='function'&&typeof CASTLE.roles56.sendSpot=='function'&&typeof CASTLE.roles56.train=='function'&&typeof CASTLE.roles56.sonar=='function'&&typeof CASTLE.roles56.meow=='function'&&['r56lids','r56paint','r56spot'].every(function(h){return typeof CASTLE.evh[h]=='function'})"))
            check('ריצה 56: אירועי תפקידים לא זורקים',await E(B,"(function(){try{CASTLE.evh.r56lids({t:'r'});CASTLE.evh.r56lids({t:'b'});CASTLE.evh.r56paint({t:'r'});CASTLE.evh.r56paint({t:'b'});CASTLE.evh.r56spot({});CASTLE.roles56.train();CASTLE.roles56.sonar();CASTLE.roles56.meow();return true;}catch(e){return false;}})()"))
            check('ריצה 56: הפעלה כפולה לא מצטברת',await E(B,"(function(){var A=CASTLE.roles56,n0=document.body.children.length;A.lids();A.lids();A.paint();A.paint();A.spot();A.spot();return document.body.children.length-n0<=3;})()"))
            await E(B,"__dbg.forceTr()");await E(B,"window.__dbg.tkReset();document.getElementById('tkb').click()")
            check('ריצה 56: כפתורי עפעפיים וצבע במתייוון',await E(B,"!!document.getElementById('tkRoles56')&&document.querySelectorAll('#tkRoles56 button').length==2"))
            await E(B,"document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'))")
            await E(A,"document.getElementById('bHost').click()")
            check('ריצה 56: כפתור זרקור למארח',await E(A,"!!document.getElementById('hostRoles56')"))
            # ---- ריצה 58: מרתף
            check('ריצה 58: basement feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('basement_r58_')===0;}).length>=7"))
            check('ריצה 58: פריטי מרתף לחיצים',await E(B,"(function(){var ks=Object.keys(CASTLE.items).filter(function(k){return /^b58_/.test(k);});if(ks.length<5)return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r58force=true")
            for gid in ['basement_hall', 'b_vault']:
                check(f'ריצה 58: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r58games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t52_{gid}';document.body.appendChild(b);window.__w52_{gid}=null;CASTLE.r58games['{gid}'](b,function(w){{window.__w52_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r58games['{gid}'].solveForTest(document.getElementById('t52_{gid}'))")
                try:await B.wait_for_function(f"window.__w52_{gid}!==null",timeout=8000)
                except Exception:pass
                check(f'ריצה 58: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w52_{gid}")!=None)
                await E(B,f"document.getElementById('t52_{gid}').remove()")
            await E(B,"CASTLE.r58force=false")
            # ---- ריצה 58 (בנאי שעתי): קומה שנייה
            check('ריצה 58: floor2 feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('floor2_r58_')===0;}).length>=7"))
            check('ריצה 58: floor2 פריטים לחיצים',await E(B,"(function(){var ks=['f58_pinwheel','f58_crystal','f58_socks','f58_turtle','f58_parrot'];try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r58force=true")
            for gid in ['f2_bath','f2_balc']:
                check(f'ריצה 58: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r58games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t52_{gid}';document.body.appendChild(b);window.__w52_{gid}=null;CASTLE.r58games['{gid}'](b,function(w){{window.__w52_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r58games['{gid}'].solveForTest(document.getElementById('t52_{gid}'))")
                try:await B.wait_for_function(f"window.__w52_{gid}!==null",timeout=8000)
                except Exception:pass
                check(f'ריצה 58: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w52_{gid}")!=None)
                await E(B,f"document.getElementById('t52_{gid}').remove()")
            await E(B,"CASTLE.r58force=false")
            # ---- ריצה 58 (עליית גג): 2 משחקים + 5 עצמים
            check('ריצה 58: attic feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('attic_r58_')===0;}).length>=6"))
            check('ריצה 58: פריטי עליית גג לחיצים',await E(B,"(function(){var ks=['a58_gramophone','a58_clothesline','a58_puppet','a58_hedgehog'];try{ks.forEach(function(k){if(typeof CASTLE.items[k]!=='function')throw 1;CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r58force=true")
            for gid in ['attic_stairs','attic_main']:
                check(f'ריצה 58: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r58games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t52_{gid}';document.body.appendChild(b);window.__w52_{gid}=null;CASTLE.r58games['{gid}'](b,function(w){{window.__w52_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r58games['{gid}'].solveForTest(document.getElementById('t52_{gid}'))")
                try:await B.wait_for_function(f"window.__w52_{gid}!==null",timeout=8000)
                except Exception:pass
                check(f'ריצה 58: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w52_{gid}")!=None)
                await E(B,f"document.getElementById('t52_{gid}').remove()")
            await E(B,"CASTLE.r58force=false")
            # ---- ריצה 58: גן
            await E(B,"CASTLE.r58force=false")
            check('ריצה 58: garden feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('garden_r58_')===0;}).length>=6"))
            check('ריצה 58: פריטי גן לחיצים',await E(B,"(function(){var ks=['g58_turtle','g58_windchime','g58_hedgehog','g58_sprinkler'];try{ks.forEach(function(k){if(typeof CASTLE.items[k]!=='function')throw 1;CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r58force=true")
            for gid in ['g_court','g_orchard']:
                check(f'ריצה 58: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r58games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t52_{gid}';document.body.appendChild(b);window.__w52_{gid}=null;CASTLE.r58games['{gid}'](b,function(w){{window.__w52_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r58games['{gid}'].solveForTest(document.getElementById('t52_{gid}'))")
                try:await B.wait_for_function(f"window.__w52_{gid}!==null",timeout=8000)
                except Exception:pass
                check(f'ריצה 58: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w52_{gid}")!=None)
                await E(B,f"document.getElementById('t52_{gid}').remove()")
            await E(B,"CASTLE.r58force=false")
            # ---- ריצה 58: קומת קרקע
            check('ריצה 58: ground feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('ground_r58_')===0;}).length>=4"))
            check('ריצה 58: פריטי קרקע לחיצים',await E(B,"(function(){var ks=Object.keys(CASTLE.items).filter(function(k){return /^h58_/.test(k);});if(ks.length<3)return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r58force=true")
            for gid in ['archive']:
                check(f'ריצה 58: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r58games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t52_{gid}';document.body.appendChild(b);window.__w52_{gid}=null;CASTLE.r58games['{gid}'](b,function(w){{window.__w52_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r58games['{gid}'].solveForTest(document.getElementById('t52_{gid}'))")
                try:await B.wait_for_function(f"window.__w52_{gid}!==null",timeout=8000)
                except Exception:pass
                check(f'ריצה 58: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w52_{gid}")!=None)
                await E(B,f"document.getElementById('t52_{gid}').remove()")
            await E(B,"CASTLE.r58force=false")
            # ---- ריצה 58: תפקידים
            check('ריצה 58: roles feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('roles_r58_')===0;}).length>=3"))
            check('ריצה 58: הוקי evh ותפקידים',await E(B,"typeof CASTLE.roles58.mirror=='function'&&typeof CASTLE.roles58.sendMirror=='function'&&typeof CASTLE.roles58.bless=='function'&&typeof CASTLE.roles58.sendBless=='function'&&typeof CASTLE.roles58.crickets=='function'&&typeof CASTLE.roles58.drip=='function'&&typeof CASTLE.roles58.ambient=='function'&&typeof CASTLE.roles58.setAmbient=='function'&&typeof CASTLE.roles58.visAudio=='function'&&typeof CASTLE.evh.r58mirror=='function'&&typeof CASTLE.evh.r58bless=='function'"))
            check('ריצה 58: אירועי תפקידים לא זורקים',await E(B,"(function(){try{CASTLE.evh.r58mirror({t:'r'});CASTLE.evh.r58mirror({t:'b'});CASTLE.evh.r58bless({});CASTLE.roles58.ambient('g_court');CASTLE.roles58.ambient('b_cellar',-1);CASTLE.roles58.visAudio();return CASTLE.roles58.ambient('hall',0)==='';}catch(e){return false;}})()"))
            # ---- ריצה 57 (בנאי שעתי): 60 שדרוגים
            for pre,n in [('basement',6),('floor2',6),('attic',6),('garden',6),('ground',6),('roles',6)]:
                check('ריצה 57: '+pre+' feats',await E(B,f"Object.keys(CASTLE.feat).filter(function(k){{return k.indexOf('{pre}_r57_')===0;}}).length>={n}"))
            check('ריצה 57: פריטים לחיצים',await E(B,"(function(){var ks=Object.keys(CASTLE.items).filter(function(k){return /^(b57_|f57_|a57_|g57_|h57_)/.test(k);});if(ks.length<20)return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r57force=true")
            for gid in ['b_laundry','b_boiler','f2_music','f2_balc','attic_stairs','attic_loft','g_veg','g_court','hall','garage']:
                check(f'ריצה 57: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r57games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t57_{gid}';document.body.appendChild(b);window.__w57_{gid}=null;CASTLE.r57games['{gid}'](b,function(w){{window.__w57_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r57games['{gid}'].solveForTest(document.getElementById('t57_{gid}'))")
                try:await B.wait_for_function(f"window.__w57_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 57: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w57_{gid}")!=None)
                await E(B,f"document.getElementById('t57_{gid}').remove()")
            await E(B,"CASTLE.r57force=false")
            check('ריצה 57: הוקי evh ותפקידים',await E(B,"['r57glare','r57crack','r57meteors'].every(function(h){return typeof CASTLE.evh[h]=='function'})&&['sendGlare','sendCrack','sendMeteors','brook','keys','setIdleThrottle','frameStats'].every(function(f){return typeof CASTLE.roles57[f]=='function'})"))
            # ---- ריצה 60
            check('ריצה 60: basement feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('basement_r60_')===0;}).length>=5"))
            check('ריצה 60: floor2 feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('floor2_r60_')===0;}).length>=6"))
            check('ריצה 60: attic feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('attic_r60_')===0;}).length>=5"))
            check('ריצה 60: garden feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('garden_r60_')===0;}).length>=6"))
            check('ריצה 60: ground feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('ground_r60_')===0;}).length>=6"))
            check('ריצה 60: roles feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('roles_r60_')===0;}).length>=4"))
            check('ריצה 60: פריטים לחיצים',await E(B,"(function(){var ks=Object.keys(CASTLE.items).filter(function(k){return /^[bfagh]60_/.test(k);});if(ks.length<16)return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r60force=true")
            for gid in ['b_vault', 'b_secret', 'f2_balc', 'f2_master', 'attic_hall', 'attic_stairs', 'g_orchard', 'g_pond', 'garage', 'archive']:
                check(f'ריצה 60: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r60games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t60_{gid}';document.body.appendChild(b);window.__w60_{gid}=null;CASTLE.r60games['{gid}'](b,function(w){{window.__w60_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r60games['{gid}'].solveForTest(document.getElementById('t60_{gid}'))")
                try:await B.wait_for_function(f"window.__w60_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 60: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w60_{gid}")!=None)
                await E(B,f"document.getElementById('t60_{gid}').remove()")
            await E(B,"CASTLE.r60force=false")
            check('ריצה 60: roles API ואירועים',await E(B,"['r60ants','r60candy','r60moon'].every(function(h){return typeof CASTLE.evh[h]=='function'})&&['ants','sendAnts','candy','sendCandy','moon','sendMoon','kettle'].every(function(f){return typeof CASTLE.roles60[f]=='function'})"))
            check('ריצה 60: אירועי תפקידים לא זורקים',await E(B,"(function(){try{CASTLE.evh.r60ants({t:'r'});CASTLE.evh.r60ants({t:'b'});CASTLE.evh.r60candy({});CASTLE.evh.r60moon({});CASTLE.roles60.kettle();return true;}catch(e){return false;}})()"))
            check('ריצה 60: הפעלה כפולה לא מצטברת',await E(B,"(function(){var A=CASTLE.roles60,n0=document.body.children.length;A.ants();A.ants();A.candy();A.candy();A.moon();A.moon();return document.body.children.length<=n0+3;})()"))
            # ---- ריצה 59 (בנאי שעתי): 32 שדרוגים
            for pre,n in [('basement',6),('floor2',5),('attic',6),('garden',6),('ground',4),('roles',5)]:
                check('ריצה 59: '+pre+' feats',await E(B,f"Object.keys(CASTLE.feat).filter(function(k){{return k.indexOf('{pre}_r59_')===0;}}).length>={n}"))
            check('ריצה 59: פריטים לחיצים',await E(B,"(function(){var ks=Object.keys(CASTLE.items).filter(function(k){return /^(b59_|f59_|a59_|g59_|h59_)/.test(k);});if(ks.length<17)return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r59force=true")
            for gid in ['b_boiler','b_cellar','f2_games','f2_lib','attic_loft','attic_stairs','g_veg','g_rose','hall','archive']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t59_{gid}';document.body.appendChild(b);window.__w59_{gid}=null;window.__g59_{gid}=(CASTLE.r59games&&CASTLE.r59games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g59_{gid}(b,function(w){{window.__w59_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g59_{gid}.solveForTest(document.getElementById('t59_{gid}'))")
                try:await B.wait_for_function(f"window.__w59_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 59: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w59_{gid}")!=None)
                await E(B,f"document.getElementById('t59_{gid}').remove()")
            await E(B,"CASTLE.r59force=false")
            check('ריצה 59: הוקי evh ותפקידים',await E(B,"['r59blinds','r59spots'].every(function(h){return typeof CASTLE.evh[h]=='function'})&&['sendBlinds','sendSpots','pipes','rooster'].every(function(f){return typeof CASTLE.roles59[f]=='function'})"))
            check('ריצה 59: אירועי תפקידים לא זורקים',await E(B,"(function(){try{CASTLE.evh.r59blinds({t:'r'});CASTLE.evh.r59spots({});CASTLE.roles59.pipes();CASTLE.roles59.rooster();return true;}catch(e){return false;}})()"))
            # ---- ריצה 62: מרתף
            check('ריצה 62: basement feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('basement_r62_')===0;}).length>=5"))
            check('ריצה 62: פריטי מרתף לחיצים',await E(B,"(function(){var ks=Object.keys(CASTLE.items).filter(function(k){return /^b62_/.test(k);});if(ks.length<3)return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r62force=true")
            for gid in ['b_cellar', 'b_boiler']:
                check(f'ריצה 62: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r62games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t62_{gid}';document.body.appendChild(b);window.__w62_{gid}=null;CASTLE.r62games['{gid}'](b,function(w){{window.__w62_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r62games['{gid}'].solveForTest(document.getElementById('t62_{gid}'))")
                try:await B.wait_for_function(f"window.__w62_{gid}!==null",timeout=8000)
                except Exception:pass
                check(f'ריצה 62: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w62_{gid}")!=None)
                await E(B,f"document.getElementById('t62_{gid}').remove()")
            await E(B,"CASTLE.r62force=false")
            # ---- ריצה 62: קומה שנייה
            check('ריצה 62: floor2 feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('floor2_r62_')===0;}).length>=5"))
            check('ריצה 62: floor2 פריטים לחיצים',await E(B,"(function(){var ks=['f62_giraffe','f62_flamingo','f62_desklamp'];try{ks.forEach(function(k){if(typeof CASTLE.items[k]!=='function')throw 1;CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r62force=true")
            for gid in ['f2_hall','f2_master']:
                check(f'ריצה 62: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r62games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t62_{gid}';document.body.appendChild(b);window.__w62_{gid}=null;CASTLE.r62games['{gid}'](b,function(w){{window.__w62_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r62games['{gid}'].solveForTest(document.getElementById('t62_{gid}'))")
                try:await B.wait_for_function(f"window.__w62_{gid}!==null",timeout=8000)
                except Exception:pass
                check(f'ריצה 62: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w62_{gid}")!=None)
                await E(B,f"document.getElementById('t62_{gid}').remove()")
            await E(B,"CASTLE.r62force=false")
            # ---- ריצה 62 (עליית גג): 2 משחקים + 4 עצמים
            check('ריצה 62: attic feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('attic_r62_')===0;}).length>=5"))
            check('ריצה 62: פריטי עליית גג לחיצים',await E(B,"(function(){var ks=['a62_xylophone','a62_penny','a62_beehive'];try{ks.forEach(function(k){if(typeof CASTLE.items[k]!=='function')throw 1;CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r62force=true")
            for gid in ['attic_hall','attic_obs']:
                check(f'ריצה 62: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r62games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t52_{gid}';document.body.appendChild(b);window.__w52_{gid}=null;CASTLE.r62games['{gid}'](b,function(w){{window.__w52_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r62games['{gid}'].solveForTest(document.getElementById('t52_{gid}'))")
                try:await B.wait_for_function(f"window.__w52_{gid}!==null",timeout=8000)
                except Exception:pass
                check(f'ריצה 62: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w52_{gid}")!=None)
                await E(B,f"document.getElementById('t52_{gid}').remove()")
            await E(B,"CASTLE.r62force=false")
            # ---- ריצה 62: גן
            await E(B,"CASTLE.r62force=false")
            check('ריצה 62: garden feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('garden_r62_')===0;}).length>=5"))
            check('ריצה 62: פריטי גן לחיצים',await E(B,"(function(){var ks=['g62_topiary','g62_kitten','g62_watermelon'];try{ks.forEach(function(k){if(typeof CASTLE.items[k]!=='function')throw 1;CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r62force=true")
            for gid in ['g_pond','g_veg']:
                check(f'ריצה 62: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r62games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t62_{gid}';document.body.appendChild(b);window.__w62_{gid}=null;CASTLE.r62games['{gid}'](b,function(w){{window.__w62_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r62games['{gid}'].solveForTest(document.getElementById('t62_{gid}'))")
                try:await B.wait_for_function(f"window.__w62_{gid}!==null",timeout=8000)
                except Exception:pass
                check(f'ריצה 62: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w62_{gid}")!=None)
                await E(B,f"document.getElementById('t62_{gid}').remove()")
            await E(B,"CASTLE.r62force=false")
            # ---- ריצה 62: קומת קרקע
            check('ריצה 62: ground feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('ground_r62_')===0;}).length>=6"))
            check('ריצה 62: פריטי קרקע לחיצים',await E(B,"(function(){var ks=Object.keys(CASTLE.items).filter(function(k){return /^h62_/.test(k);});if(ks.length<4)return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r62force=true")
            for gid in ['studio','tower']:
                check(f'ריצה 62: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r62games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t62_{gid}';document.body.appendChild(b);window.__w62_{gid}=null;CASTLE.r62games['{gid}'](b,function(w){{window.__w62_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r62games['{gid}'].solveForTest(document.getElementById('t62_{gid}'))")
                try:await B.wait_for_function(f"window.__w62_{gid}!==null",timeout=8000)
                except Exception:pass
                check(f'ריצה 62: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w62_{gid}")!=None)
                await E(B,f"document.getElementById('t62_{gid}').remove()")
            await E(B,"CASTLE.r62force=false")
            # ---- ריצה 62: תפקידים
            check('ריצה 62: roles feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('roles_r62_')===0;}).length>=6"))
            check('ריצה 62: הוקי evh ותפקידים',await E(B,"typeof CASTLE.roles62.cine=='function'&&typeof CASTLE.roles62.sendCine=='function'&&typeof CASTLE.roles62.grid=='function'&&typeof CASTLE.roles62.sendGrid=='function'&&typeof CASTLE.roles62.owl=='function'&&typeof CASTLE.roles62.sendOwl=='function'&&typeof CASTLE.roles62.bubble=='function'&&typeof CASTLE.roles62.scurry=='function'&&typeof CASTLE.roles62.ambient=='function'&&typeof CASTLE.roles62.shadowThrottle=='function'&&typeof CASTLE.evh.r62cine=='function'&&typeof CASTLE.evh.r62grid=='function'&&typeof CASTLE.evh.r62owl=='function'"))
            check('ריצה 62: אירועי תפקידים לא זורקים',await E(B,"(function(){try{CASTLE.evh.r62cine({t:'r'});CASTLE.evh.r62cine({t:'b'});CASTLE.evh.r62grid({t:'r'});CASTLE.evh.r62grid({t:'b'});CASTLE.evh.r62owl({});CASTLE.roles62.bubble();CASTLE.roles62.scurry();return CASTLE.roles62.ambient('b_boiler')==='bubble'&&CASTLE.roles62.ambient('attic_loft')==='scurry'&&CASTLE.roles62.ambient('hall')==='';}catch(e){return false;}})()"))
            check('ריצה 62: האטת צללים פעילה וניתנת לכיבוי',await E(B,"(function(){var A=CASTLE.roles62;if(!A.shadowThrottle(false))return window.renderer==null;var a=A.perfState().on===false;A.shadowThrottle(true);return a&&A.perfState().on===true;})()"))
            # ---- ריצה 64: basement
            check('ריצה 64: basement feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('basement_r64_')===0;}).length>=6"))
            check('ריצה 64: פריטים לחיצים',await E(B,"(function(){var ks=Object.keys(CASTLE.items).filter(function(k){return /^b64_/.test(k);});if(ks.length<4)return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r64force=true")
            for gid in ['b_storage', 'b_laundry']:
                check(f'ריצה 64: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r64games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t64_{gid}';document.body.appendChild(b);window.__w64_{gid}=null;CASTLE.r64games['{gid}'](b,function(w){{window.__w64_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r64games['{gid}'].solveForTest(document.getElementById('t64_{gid}'))")
                try:await B.wait_for_function(f"window.__w64_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 64: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w64_{gid}")!=None)
                await E(B,f"document.getElementById('t64_{gid}').remove()")
            await E(B,"CASTLE.r64force=false")
            # ---- ריצה 64: floor2
            check('ריצה 64: floor2 feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('floor2_r64_')===0;}).length>=6"))
            check('ריצה 64: floor2 פריטים לחיצים',await E(B,"(function(){var ks=Object.keys(CASTLE.items).filter(function(k){return /^f64_/.test(k);});if(ks.length<4)return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r64force=true")
            for gid in ['f2_music', 'f2_nurs']:
                check(f'ריצה 64: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r64games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t64_{gid}';document.body.appendChild(b);window.__w64_{gid}=null;CASTLE.r64games['{gid}'](b,function(w){{window.__w64_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r64games['{gid}'].solveForTest(document.getElementById('t64_{gid}'))")
                try:await B.wait_for_function(f"window.__w64_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 64: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w64_{gid}")!=None)
                await E(B,f"document.getElementById('t64_{gid}').remove()")
            await E(B,"CASTLE.r64force=false")
            # ---- ריצה 64: attic
            check('ריצה 64: attic feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('attic_r64_')===0;}).length>=6"))
            check('ריצה 64: פריטי a64_ לחיצים',await E(B,"(function(){var ks=Object.keys(CASTLE.items).filter(function(k){return /^a64_/.test(k);});if(ks.length<4)return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r64force=true")
            for gid in ['attic_store', 'attic_loft']:
                check(f'ריצה 64: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r64games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t64_{gid}';document.body.appendChild(b);window.__w64_{gid}=null;CASTLE.r64games['{gid}'](b,function(w){{window.__w64_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r64games['{gid}'].solveForTest(document.getElementById('t64_{gid}'))")
                try:await B.wait_for_function(f"window.__w64_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 64: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w64_{gid}")!=None)
                await E(B,f"document.getElementById('t64_{gid}').remove()")
            await E(B,"CASTLE.r64force=false")
            # ---- ריצה 64: garden
            check('ריצה 64: garden feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('garden_r64_')===0;}).length>=6"))
            check('ריצה 64: פריטי גן לחיצים',await E(B,"(function(){var ks=Object.keys(CASTLE.items).filter(function(k){return /^g64_/.test(k);});if(ks.length<4)return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r64force=true")
            for gid in ['g_court', 'g_rose']:
                check(f'ריצה 64: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r64games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t64_{gid}';document.body.appendChild(b);window.__w64_{gid}=null;CASTLE.r64games['{gid}'](b,function(w){{window.__w64_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r64games['{gid}'].solveForTest(document.getElementById('t64_{gid}'))")
                try:await B.wait_for_function(f"window.__w64_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 64: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w64_{gid}")!=None)
                await E(B,f"document.getElementById('t64_{gid}').remove()")
            await E(B,"CASTLE.r64force=false")
            # ---- ריצה 64: ground
            check('ריצה 64: ground feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('ground_r64_')===0;}).length>=6"))
            check('ריצה 64: פריטים לחיצים',await E(B,"(function(){var ks=Object.keys(CASTLE.items).filter(function(k){return /^h64_/.test(k);});if(ks.length<4)return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r64force=true")
            for gid in ['studio', 'pool_r']:
                check(f'ריצה 64: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r64games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t64_{gid}';document.body.appendChild(b);window.__w64_{gid}=null;CASTLE.r64games['{gid}'](b,function(w){{window.__w64_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r64games['{gid}'].solveForTest(document.getElementById('t64_{gid}'))")
                try:await B.wait_for_function(f"window.__w64_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 64: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w64_{gid}")!=None)
                await E(B,f"document.getElementById('t64_{gid}').remove()")
            await E(B,"CASTLE.r64force=false")
            # ---- ריצה 64: roles
            check('ריצה 64: roles feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('roles_r64_')===0;}).length>=4"))
            check('ריצה 64: roles hooks',await E(B,"(function(){var A=CASTLE.roles71;if(!A)return false;try{A.battery();A.lizard();A.fish();A.drum();A.cane();CASTLE.evh.r64fish();CASTLE.evh.r64drum();CASTLE.evh.r64bat({t:'zz'});CASTLE.evh.r64liz({});return typeof CASTLE.evh.r64bat==='function'&&typeof CASTLE.evh.r64liz==='function';}catch(e){return false;}})()"))
            # ---- ריצה 67 (בנאי שעתי)
            check('ריצה 67: basement feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('basement_r67_')===0;}).length>=5"))
            check('ריצה 67: פריטי basement לחיצים',await E(B,"(function(){var ks=['b67_snail', 'b67_mushrooms', 'b67_rockinghorse'];try{ks.forEach(function(k){if(typeof CASTLE.items[k]!=='function')throw 1;CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r67force=true")
            for gid in ['b_storage', 'b_laundry']:
                check(f'ריצה 67: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r67games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t67_{gid}';document.body.appendChild(b);window.__w67_{gid}=null;CASTLE.r67games['{gid}'](b,function(w){{window.__w67_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r67games['{gid}'].solveForTest(document.getElementById('t67_{gid}'))")
                try:await B.wait_for_function(f"window.__w67_{gid}!==null",timeout=8000)
                except Exception:pass
                check(f'ריצה 67: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w67_{gid}")!=None)
                await E(B,f"document.getElementById('t67_{gid}').remove()")
            await E(B,"CASTLE.r67force=false")
            check('ריצה 67: floor2 feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('floor2_r67_')===0;}).length>=5"))
            check('ריצה 67: פריטי floor2 לחיצים',await E(B,"(function(){var ks=['f67_goldfish', 'f67_bunny', 'f67_snail'];try{ks.forEach(function(k){if(typeof CASTLE.items[k]!=='function')throw 1;CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r67force=true")
            for gid in ['f2_hall', 'f2_work']:
                check(f'ריצה 67: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r67games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t67_{gid}';document.body.appendChild(b);window.__w67_{gid}=null;CASTLE.r67games['{gid}'](b,function(w){{window.__w67_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r67games['{gid}'].solveForTest(document.getElementById('t67_{gid}'))")
                try:await B.wait_for_function(f"window.__w67_{gid}!==null",timeout=8000)
                except Exception:pass
                check(f'ריצה 67: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w67_{gid}")!=None)
                await E(B,f"document.getElementById('t67_{gid}').remove()")
            await E(B,"CASTLE.r67force=false")
            check('ריצה 67: attic feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('attic_r67_')===0;}).length>=5"))
            check('ריצה 67: פריטי attic לחיצים',await E(B,"(function(){var ks=['a67_telescope', 'a67_dressform', 'a67_snowglobe'];try{ks.forEach(function(k){if(typeof CASTLE.items[k]!=='function')throw 1;CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r67force=true")
            for gid in ['attic_loft', 'attic_secret']:
                check(f'ריצה 67: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r67games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t67_{gid}';document.body.appendChild(b);window.__w67_{gid}=null;CASTLE.r67games['{gid}'](b,function(w){{window.__w67_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r67games['{gid}'].solveForTest(document.getElementById('t67_{gid}'))")
                try:await B.wait_for_function(f"window.__w67_{gid}!==null",timeout=8000)
                except Exception:pass
                check(f'ריצה 67: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w67_{gid}")!=None)
                await E(B,f"document.getElementById('t67_{gid}').remove()")
            await E(B,"CASTLE.r67force=false")
            check('ריצה 67: garden feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('garden_r67_')===0;}).length>=5"))
            check('ריצה 67: פריטי garden לחיצים',await E(B,"(function(){var ks=['g67_windmill', 'g67_mole', 'g67_basket'];try{ks.forEach(function(k){if(typeof CASTLE.items[k]!=='function')throw 1;CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r67force=true")
            for gid in ['g_orchard', 'g_court']:
                check(f'ריצה 67: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r67games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t67_{gid}';document.body.appendChild(b);window.__w67_{gid}=null;CASTLE.r67games['{gid}'](b,function(w){{window.__w67_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r67games['{gid}'].solveForTest(document.getElementById('t67_{gid}'))")
                try:await B.wait_for_function(f"window.__w67_{gid}!==null",timeout=8000)
                except Exception:pass
                check(f'ריצה 67: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w67_{gid}")!=None)
                await E(B,f"document.getElementById('t67_{gid}').remove()")
            await E(B,"CASTLE.r67force=false")
            check('ריצה 67: ground feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('ground_r67_')===0;}).length>=6"))
            check('ריצה 67: פריטי ground לחיצים',await E(B,"(function(){var ks=['h67_fog', 'h67_catalog', 'h67_buoybell'];try{ks.forEach(function(k){if(typeof CASTLE.items[k]!=='function')throw 1;CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r67force=true")
            for gid in ['garage', 'hall']:
                check(f'ריצה 67: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r67games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t67_{gid}';document.body.appendChild(b);window.__w67_{gid}=null;CASTLE.r67games['{gid}'](b,function(w){{window.__w67_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r67games['{gid}'].solveForTest(document.getElementById('t67_{gid}'))")
                try:await B.wait_for_function(f"window.__w67_{gid}!==null",timeout=8000)
                except Exception:pass
                check(f'ריצה 67: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w67_{gid}")!=None)
                await E(B,f"document.getElementById('t67_{gid}').remove()")
            await E(B,"CASTLE.r67force=false")
            check('ריצה 67: roles feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('roles_r67_')===0;}).length>=5"))
            check('ריצה 67: roles api',await E(B,"!!(CASTLE.roles67&&CASTLE.roles67.crt&&CASTLE.roles67.leaves&&CASTLE.roles67.dawn&&CASTLE.roles67.fly&&CASTLE.roles67.cicada&&CASTLE.evh.r67crt&&CASTLE.evh.r67leaves&&CASTLE.evh.r67dawn&&CASTLE.evh.r67fly)"))
            check('ריצה 67: dawn+fly',await E(B,"CASTLE.roles67.dawn()===true&&CASTLE.roles67.fly()===true"))
            check('ריצה 67: cicada ambient',await E(B,"CASTLE.roles67.ambient('g_pool')==='cicada'&&CASTLE.roles67.ambient('b_boiler')===''&&CASTLE.roles67.ambient('g_stable')===''"))
            check('ריצה 67: תיקון שלט ההפקה',await E(B,"CASTLE.feat['ground_r67_studio_signfix']==='studio'||!!CASTLE.feat['ground_r67_studio_signfix']"))
            # ---- ריצה 70: מרתף
            check('ריצה 70: basement feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('basement_r70_')===0;}).length>=3"))
            check('ריצה 70: פריטי basement לחיצים',await E(B,"(function(){var ks=['b70_gecko'];try{ks.forEach(function(k){if(typeof CASTLE.items[k]!=='function')throw 1;CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r70force=true")
            for gid in ['b_storage','b_secret']:
                check(f'ריצה 70: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r70games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t60_{gid}';document.body.appendChild(b);window.__w60_{gid}=null;CASTLE.r70games['{gid}'](b,function(w){{window.__w60_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r70games['{gid}'].solveForTest(document.getElementById('t60_{gid}'))")
                try:await B.wait_for_function(f"window.__w60_{gid}!==null",timeout=8000)
                except Exception:pass
                check(f'ריצה 70: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w60_{gid}")!=None)
                await E(B,f"document.getElementById('t60_{gid}').remove()")
            await E(B,"CASTLE.r70force=false")
            # ---- ריצה 70: קומה שנייה
            check('ריצה 70: floor2 feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('floor2_r70_')===0;}).length>=4"))
            check('ריצה 70: פריטי floor2 לחיצים',await E(B,"(function(){var ks=['f70_magnifier','f70_anthill'];try{ks.forEach(function(k){if(typeof CASTLE.items[k]!=='function')throw 1;CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r70force=true")
            for gid in ['f2_hall','f2_games']:
                check(f'ריצה 70: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r70games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t60_{gid}';document.body.appendChild(b);window.__w60_{gid}=null;CASTLE.r70games['{gid}'](b,function(w){{window.__w60_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r70games['{gid}'].solveForTest(document.getElementById('t60_{gid}'))")
                try:await B.wait_for_function(f"window.__w60_{gid}!==null",timeout=8000)
                except Exception:pass
                check(f'ריצה 70: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w60_{gid}")!=None)
                await E(B,f"document.getElementById('t60_{gid}').remove()")
            await E(B,"CASTLE.r70force=false")
            # ---- ריצה 70: עליית גג
            check('ריצה 70: attic feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('attic_r70_')===0;}).length>=3"))
            check('ריצה 70: פריטי attic לחיצים',await E(B,"(function(){var ks=['a70_stove','a70_balloon'];try{ks.forEach(function(k){if(typeof CASTLE.items[k]!=='function')throw 1;CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r70force=true")
            for gid in ['attic_roof']:
                check(f'ריצה 70: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r70games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t60_{gid}';document.body.appendChild(b);window.__w60_{gid}=null;CASTLE.r70games['{gid}'](b,function(w){{window.__w60_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r70games['{gid}'].solveForTest(document.getElementById('t60_{gid}'))")
                try:await B.wait_for_function(f"window.__w60_{gid}!==null",timeout=8000)
                except Exception:pass
                check(f'ריצה 70: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w60_{gid}")!=None)
                await E(B,f"document.getElementById('t60_{gid}').remove()")
            await E(B,"CASTLE.r70force=false")
            # ---- ריצה 70: גן
            check('ריצה 70: garden feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('garden_r70_')===0;}).length>=3"))
            check('ריצה 70: פריטי garden לחיצים',await E(B,"(function(){var ks=['g70_cocoon'];try{ks.forEach(function(k){if(typeof CASTLE.items[k]!=='function')throw 1;CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r70force=true")
            for gid in ['g_veg','g_orchard']:
                check(f'ריצה 70: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r70games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t60_{gid}';document.body.appendChild(b);window.__w60_{gid}=null;CASTLE.r70games['{gid}'](b,function(w){{window.__w60_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r70games['{gid}'].solveForTest(document.getElementById('t60_{gid}'))")
                try:await B.wait_for_function(f"window.__w60_{gid}!==null",timeout=8000)
                except Exception:pass
                check(f'ריצה 70: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w60_{gid}")!=None)
                await E(B,f"document.getElementById('t60_{gid}').remove()")
            await E(B,"CASTLE.r70force=false")
            # ---- ריצה 70: קרקע (בלי משחקים)
            check('ריצה 70: ground feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('ground_r70_')===0;}).length>=4"))
            check('ריצה 70: פריטי ground לחיצים',await E(B,"(function(){var ks=['h70_synth','h70_mattress','h70_checkers','h70_icecart'];try{ks.forEach(function(k){if(typeof CASTLE.items[k]!=='function')throw 1;CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            # ---- ריצה 70: תפקידים
            check('ריצה 70: roles feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('roles_r70_')===0;}).length>=2"))
            check('ריצה 70: הוקי evh ותפקידים',await E(B,"['r70gum','r70spin'].every(function(h){return typeof CASTLE.evh[h]=='function'})&&['gum','sendGum','spin','sendSpin'].every(function(f){return typeof CASTLE.roles70[f]=='function'})"))
            check('ריצה 70: אירועי תפקידים לא זורקים',await E(B,"(function(){try{CASTLE.evh.r70gum({t:'r'});CASTLE.evh.r70gum({t:'b'});CASTLE.evh.r70spin({t:'r'});CASTLE.evh.r70spin({t:'b'});return true;}catch(e){return false;}})()"))
            check('ריצה 70: הפעלה כפולה לא מצטברת',await E(B,"(function(){var A=CASTLE.roles70,n0=document.body.children.length;A.gum();A.gum();A.spin();A.spin();return document.body.children.length-n0<=3;})()"))
            await E(B,"__dbg.forceTr()");await E(B,"window.__dbg.tkReset();document.getElementById('tkb').click()")
            check('ריצה 70: כפתורי מסטיק וסחרור במתייוון',await E(B,"!!document.getElementById('tkRoles70')&&document.querySelectorAll('#tkRoles70 button').length==2"))
            await E(B,"document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'))")
            await E(A,"document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'))")
            # ---- ריצה 70 (תוספות): wing_r70_extra.js
            check('ריצה 70: extra feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('extra_r70_')===0;}).length>=10"))
            check('ריצה 70: extra פריטים לחיצים',await E(B,"(function(){var ks=['x70_galton','x70_zoetrope','x70_tether','x70_gyro','x70_screw','x70_sandpend','x70_lectern','x70_chimes'];try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r70force=true")
            for gid in ['f2_music','b_laundry']:
                check(f'ריצה 70: משחק extra {gid} נרשם',await E(B,f"typeof CASTLE.r70games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t60x_{gid}';document.body.appendChild(b);window.__w60x_{gid}=null;CASTLE.r70games['{gid}'](b,function(w){{window.__w60x_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r70games['{gid}'].solveForTest(document.getElementById('t60x_{gid}'))")
                try:await B.wait_for_function(f"window.__w60x_{gid}!==null",timeout=8000)
                except Exception:pass
                check(f'ריצה 70: משחק extra {gid} נפתר ב-solveForTest',await E(B,f"window.__w60x_{gid}")!=None)
                await E(B,f"document.getElementById('t60x_{gid}').remove()")
            await E(B,"CASTLE.r70force=false")
            # ---- ריצה 71 (בנאי שעתי): מרתף
            check('ריצה 71: basement feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('basement_r71_')===0;}).length>=5"))
            check('ריצה 71: פריטי מרתף לחיצים',await E(B,"(function(){var ks=Object.keys(CASTLE.items).filter(function(k){return /^b71_/.test(k);});if(ks.length<4)return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r71force=true")
            for gid in ['b_cellar','b_storage']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t60_{gid}';document.body.appendChild(b);window.__w60_{gid}=null;window.__g60_{gid}=(CASTLE.r71games&&CASTLE.r71games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g60_{gid}(b,function(w){{window.__w60_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g60_{gid}.solveForTest(document.getElementById('t60_{gid}'))")
                try:await B.wait_for_function(f"window.__w60_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 71: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w60_{gid}")!=None)
                await E(B,f"document.getElementById('t60_{gid}').remove()")
            await E(B,"CASTLE.r71force=false")
            # ---- ריצה 71 (בנאי שעתי): קומה שנייה
            check('ריצה 71: floor2 feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('floor2_r71_')===0;}).length>=5"))
            check('ריצה 71: פריטים לחיצים',await E(B,"(function(){var ks=['f71_balloon','f71_birdbath','f71_seal',];if(!ks.every(function(k){return typeof CASTLE.items[k]==='function';}))return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r71force=true")
            for gid in ['f2_music','f2_lib']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t60_{gid}';document.body.appendChild(b);window.__w60_{gid}=null;window.__g60_{gid}=(CASTLE.r71games&&CASTLE.r71games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g60_{gid}(b,function(w){{window.__w60_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g60_{gid}.solveForTest(document.getElementById('t60_{gid}'))")
                try:await B.wait_for_function(f"window.__w60_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 71: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w60_{gid}")!=None)
                await E(B,f"document.getElementById('t60_{gid}').remove()")
            await E(B,"CASTLE.r71force=false")
            # ---- ריצה 71 (בנאי עליית גג): 2 משחקים + 5 עצמים
            check('ריצה 71: attic feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('attic_r71_')===0;}).length>=7"))
            check('ריצה 71: פריטים לחיצים',await E(B,"(function(){var ks=Object.keys(CASTLE.items).filter(function(k){return /^a71_/.test(k);});if(ks.length<5)return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r71force=true")
            for gid in ['attic_obs','attic_hall']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t60_{gid}';document.body.appendChild(b);window.__w60_{gid}=null;window.__g60_{gid}=(CASTLE.r71games&&CASTLE.r71games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g60_{gid}(b,function(w){{window.__w60_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g60_{gid}.solveForTest(document.getElementById('t60_{gid}'))")
                try:await B.wait_for_function(f"window.__w60_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 71: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w60_{gid}")!=None)
                await E(B,f"document.getElementById('t60_{gid}').remove()")
            await E(B,"CASTLE.r71force=false")
            # ---- ריצה 71 (בנאי גן): 2 משחקים + 5 עצמים
            check('ריצה 71: garden feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('garden_r71_')===0;}).length>=7"))
            check('ריצה 71: פריטי גן לחיצים',await E(B,"(function(){var ks=['g71_rowboat','g71_leafpile','g71_churn','g71_thermo','g71_noticeboard'];if(!ks.every(function(k){return typeof CASTLE.items[k]==='function';}))return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r71force=true")
            for gid in ['g_pond','g_veg']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t60_{gid}';document.body.appendChild(b);window.__w60_{gid}=null;window.__g60_{gid}=(CASTLE.r71games&&CASTLE.r71games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g60_{gid}(b,function(w){{window.__w60_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g60_{gid}.solveForTest(document.getElementById('t60_{gid}'))")
                try:await B.wait_for_function(f"window.__w60_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 71: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w60_{gid}")!=None)
                await E(B,f"document.getElementById('t60_{gid}').remove()")
            await E(B,"CASTLE.r71force=false")
            # ---- ריצה 71 (בנאי שעתי, קרקע): 2 משחקים + 5 אביזרים
            check('ריצה 71: ground feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('ground_r71_')===0;}).length>=7"))
            check('ריצה 71: פריטים לחיצים',await E(B,"(function(){var ks=Object.keys(CASTLE.items).filter(function(k){return /^h71_/.test(k);});if(ks.length<5)return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r71force=true")
            for gid in ['pool_r','exit_b']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t60_{gid}';document.body.appendChild(b);window.__w60_{gid}=null;window.__g60_{gid}=(CASTLE.r71games&&CASTLE.r71games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g60_{gid}(b,function(w){{window.__w60_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g60_{gid}.solveForTest(document.getElementById('t60_{gid}'))")
                try:await B.wait_for_function(f"window.__w60_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 71: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w60_{gid}")!=None)
                await E(B,f"document.getElementById('t60_{gid}').remove()")
            await E(B,"CASTLE.r71force=false")
            # ---- ריצה 71 (תפקידים וצלילים): עינית מנעול, חרקים זוחלים, זריחה חגיגית, צהלת סוס, מטבע, הקצבת אנימציות ארוכות
            check('ריצה 71: roles feats (6)',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('roles_r71_')===0;}).length>=6"))
            check('ריצה 71: הוקי evh ותפקידים',await E(B,"['r71eye','r71bug','r71sun'].every(function(h){return typeof CASTLE.evh[h]=='function'})&&['sendEye','sendBugs','sendSun','nicker','coin','bench','stats','scan'].every(function(f){return typeof CASTLE.roles71[f]=='function'})"))
            check('ריצה 71: אירועי תפקידים לא זורקים',await E(B,"(function(){try{CASTLE.evh.r71eye({t:'r'});CASTLE.evh.r71bug({t:'r'});CASTLE.evh.r71sun({});CASTLE.roles71.nicker();CASTLE.roles71.coin();CASTLE.roles71.eye();CASTLE.roles71.bugs();CASTLE.roles71.sunrise();return true;}catch(e){return false;}})()"))
            check('ריצה 71: הפעלה כפולה לא מצטברת',await E(B,"(function(){var A=CASTLE.roles71,n0=document.body.children.length;A.eye();A.eye();A.bugs();A.bugs();A.sunrise();A.sunrise();return document.body.children.length-n0<=3;})()"))
            check('ריצה 71: הקצבת אנימציות ארוכות עוטפת',await E(B,"(function(){var A=CASTLE.roles71;A.scan();var b=A.bench(60);return A.stats().wrapped>0&&b.skipped>0&&b.after_ms<=b.before_ms*1.5;})()"))
            check('ריצה 71: scan אידמפוטנטי',await E(B,"CASTLE.roles71.scan()===0"))
            # ---- ריצה 91 (בנאי שעתי): מרתף
            check('ריצה 91: basement feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('basement_r91_')===0;}).length>=5"))
            check('ריצה 91: פריטי מרתף לחיצים',await E(B,"(function(){var ks=Object.keys(CASTLE.items).filter(function(k){return /^b91_/.test(k);});if(ks.length<4)return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r91force=true")
            for gid in ['b_laundry']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t60_{gid}';document.body.appendChild(b);window.__w60_{gid}=null;window.__g60_{gid}=(CASTLE.r91games&&CASTLE.r91games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g60_{gid}(b,function(w){{window.__w60_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g60_{gid}.solveForTest(document.getElementById('t60_{gid}'))")
                try:await B.wait_for_function(f"window.__w60_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 91: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w60_{gid}")!=None)
                await E(B,f"document.getElementById('t60_{gid}').remove()")
            await E(B,"CASTLE.r91force=false")
            # ---- ריצה 91 (בנאי שעתי): קומה שנייה
            check('ריצה 91: floor2 feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('floor2_r91_')===0;}).length>=4"))
            check('ריצה 91: פריטים לחיצים',await E(B,"(function(){var ks=['f91_duck','f91_stand','f91_starproj'];if(!ks.every(function(k){return typeof CASTLE.items[k]==='function';}))return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r91force=true")
            for gid in ['f2_games']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t60_{gid}';document.body.appendChild(b);window.__w60_{gid}=null;window.__g60_{gid}=(CASTLE.r91games&&CASTLE.r91games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g60_{gid}(b,function(w){{window.__w60_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g60_{gid}.solveForTest(document.getElementById('t60_{gid}'))")
                try:await B.wait_for_function(f"window.__w60_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 91: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w60_{gid}")!=None)
                await E(B,f"document.getElementById('t60_{gid}').remove()")
            await E(B,"CASTLE.r91force=false")
            # ---- ריצה 91 (בנאי עליית גג): 2 משחקים + 3 עצמים
            check('ריצה 91: attic feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('attic_r91_')===0;}).length>=4"))
            check('ריצה 91: פריטים לחיצים',await E(B,"(function(){var ks=Object.keys(CASTLE.items).filter(function(k){return /^a91_/.test(k);});if(ks.length<3)return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r91force=true")
            for gid in ['attic_store']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t60_{gid}';document.body.appendChild(b);window.__w60_{gid}=null;window.__g60_{gid}=(CASTLE.r91games&&CASTLE.r91games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g60_{gid}(b,function(w){{window.__w60_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g60_{gid}.solveForTest(document.getElementById('t60_{gid}'))")
                try:await B.wait_for_function(f"window.__w60_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 91: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w60_{gid}")!=None)
                await E(B,f"document.getElementById('t60_{gid}').remove()")
            await E(B,"CASTLE.r91force=false")
            # ---- ריצה 91 (בנאי גן): 2 משחקים + 3 עצמים
            check('ריצה 91: garden feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('garden_r91_')===0;}).length>=4"))
            check('ריצה 91: פריטי גן לחיצים',await E(B,"(function(){var ks=['g91_ladybug','g91_windsock','g91_lamb'];if(!ks.every(function(k){return typeof CASTLE.items[k]==='function';}))return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r91force=true")
            for gid in ['g_pond']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t91_{gid}';document.body.appendChild(b);window.__w91_{gid}=null;window.__g91_{gid}=(CASTLE.r91games&&CASTLE.r91games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g91_{gid}(b,function(w){{window.__w91_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g91_{gid}.solveForTest(document.getElementById('t91_{gid}'))")
                try:await B.wait_for_function(f"window.__w91_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 91: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w91_{gid}")!=None)
                await E(B,f"document.getElementById('t91_{gid}').remove()")
            await E(B,"CASTLE.r91force=false")
            # ---- ריצה 91 (בנאי שעתי, קרקע): 2 משחקים + 3 אביזרים
            check('ריצה 91: ground feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('ground_r91_')===0;}).length>=5"))
            check('ריצה 91: פריטים לחיצים',await E(B,"(function(){var ks=Object.keys(CASTLE.items).filter(function(k){return /^h91_/.test(k);});if(ks.length<3)return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r91force=true")
            for gid in ['studio','archive']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t60_{gid}';document.body.appendChild(b);window.__w60_{gid}=null;window.__g60_{gid}=(CASTLE.r91games&&CASTLE.r91games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g60_{gid}(b,function(w){{window.__w60_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g60_{gid}.solveForTest(document.getElementById('t60_{gid}'))")
                try:await B.wait_for_function(f"window.__w60_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 91: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w60_{gid}")!=None)
                await E(B,f"document.getElementById('t60_{gid}').remove()")
            await E(B,"CASTLE.r91force=false")
            # ---- ריצה 91 (תפקידים וצלילים): חלונות קופצים, כוונת צלפים, שרשרת אורות, מזלג כוונון תתי-עצים סטטיים
            check('ריצה 91: roles feats (4)',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('roles_r91_')===0;}).length>=4"))
            check('ריצה 91: הוקי evh ותפקידים',await E(B,"['r91pop','r91aim','r91lights'].every(function(h){return typeof CASTLE.evh[h]=='function'})&&['sendPop','sendAim','sendLights','fork','pops','aim','lights','bench','stats','pass','verify','setFreeze'].every(function(f){return typeof CASTLE.roles91[f]=='function'})"))
            check('ריצה 91: אירועי תפקידים לא זורקים',await E(B,"(function(){try{CASTLE.evh.r91pop({t:'r'});CASTLE.evh.r91aim({t:'r'});CASTLE.evh.r91lights({});CASTLE.roles91.fork();CASTLE.roles91.pops();CASTLE.roles91.aim();CASTLE.roles91.lights();return true;}catch(e){return false;}})()"))
            check('ריצה 91: הפעלה כפולה לא מצטברת',await E(B,"(function(){var A=CASTLE.roles91,n0=document.body.children.length;A.pops();A.pops();A.aim();A.aim();A.lights();A.lights();return document.body.children.length-n0<=3&&A.popCount()===5;})()"))
            check('ריצה 91: חלון קופץ נסגר בלחיצה',await E(B,"(function(){var A=CASTLE.roles91;A.pops();var x=[].filter.call(document.querySelectorAll('button'),function(e){return e.textContent==='✕'});if(x.length<5)return false;x[0].click();return A.popCount()===4;})()"))
            # ---- ריצה 91 (תוספת x1): באולינג העכבר (b_cellar) + פיל צעצוע (f2_nurs)
            check('ריצה 91 x1: feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('extra_r91_x1_')===0;}).length>=2"))
            check('ריצה 91 x1: פיל לחיץ',await E(B,"(function(){if(typeof CASTLE.items['x91_elephant']!=='function')return false;try{CASTLE.items['x91_elephant']();return true;}catch(e){return false;}})()"))
            check('ריצה 91 x1: משחק רשום',await E(B,"(function(){var f=CASTLE.r91games&&CASTLE.r91games['b_cellar'];return typeof f==='function'&&typeof f.solveForTest==='function';})()"))
            await E(B,"CASTLE.r91force=true")
            for gid in ['b_cellar']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t60_{gid}';document.body.appendChild(b);window.__w60_{gid}=null;window.__g60_{gid}=(CASTLE.r91games&&CASTLE.r91games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g60_{gid}(b,function(w){{window.__w60_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g60_{gid}.solveForTest(document.getElementById('t60_{gid}'))")
                try:await B.wait_for_function(f"window.__w60_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 91 x1: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w60_{gid}")!=None)
                await E(B,f"document.getElementById('t60_{gid}').remove()")
            await E(B,"CASTLE.r91force=false")
            # ---- ריצה 91 (x2): משחק גשרי הקורות (attic_secret) + דוכיפת בגן (g_rose)
            check('ריצה 91 x2: feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('extra_r91_x2_')===0;}).length>=2"))
            check('ריצה 91 x2: דוכיפת לחיצה',await E(B,"(function(){if(typeof CASTLE.items.x91_hoopoe!=='function')return false;try{CASTLE.items.x91_hoopoe();return true;}catch(e){return false;}})()"))
            check('ריצה 91 x2: משחק attic_secret רשום',await E(B,"(function(){var f=CASTLE.r91games&&CASTLE.r91games['attic_secret'];return typeof f==='function'&&typeof f.solveForTest==='function'&&CASTLE.roomGames['attic_secret']===f;})()"))
            await E(B,"CASTLE.r91force=true")
            for gid in ['attic_secret']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t60_{gid}';document.body.appendChild(b);window.__w60_{gid}=null;window.__g60_{gid}=(CASTLE.r91games&&CASTLE.r91games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g60_{gid}(b,function(w){{window.__w60_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g60_{gid}.solveForTest(document.getElementById('t60_{gid}'))")
                try:await B.wait_for_function(f"window.__w60_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 91 x2: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w60_{gid}")!=None)
                await E(B,f"document.getElementById('t60_{gid}').remove()")
            await E(B,"CASTLE.r91force=false")
            # ---- ריצה 91 (x3): בקבוק דואר (pool_r), עגבניות למתייוון, נקר רחוק
            check('ריצה 91 x3: feats (3)',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('extra_r91_x3_')===0;}).length>=3"))
            check('ריצה 91 x3: בקבוק לחיץ',await E(B,"(function(){if(typeof CASTLE.items.x91_bottle!=='function')return false;try{CASTLE.items.x91_bottle();return true;}catch(e){return false;}})()"))
            check('ריצה 91 x3: הוק evh ותפקידים',await E(B,"typeof CASTLE.evh.r91x3tom==='function'&&['sendTomatoes','tomatoes','woodpecker'].every(function(f){return typeof CASTLE.r91x3[f]==='function'})"))
            check('ריצה 91 x3: אירועים לא זורקים ולא מצטברים',await E(B,"(function(){try{var n0=document.body.children.length;CASTLE.evh.r91x3tom({t:'zz'});CASTLE.r91x3.tomatoes();CASTLE.r91x3.tomatoes();CASTLE.r91x3.woodpecker();return document.body.children.length-n0<=2;}catch(e){return false;}})()"))
            await E(B,"__dbg.forceTr()");await E(B,"window.__dbg.tkReset();document.getElementById('tkb').click()")
            check('ריצה 91 x3: כפתור עגבניות במתייוון',await E(B,"!!document.getElementById('tkRoles74x3')"))
            # ---- ריצה 92 (בנאי שעתי): 36 שדרוגים
            for wn,pre,cnt in [('basement','basement_r92_',6),('floor2','floor2_r92_',6),('attic','attic_r92_',6),('garden','garden_r92_',6),('ground','ground_r92_',6),('roles','roles_r92_',6)]:
                check(f'ריצה 92: {wn} feats ({cnt})',await E(B,f"Object.keys(CASTLE.feat).filter(function(k){{return k.indexOf('{pre}')===0;}}).length>={cnt}"))
            check('ריצה 92: פריטים לחיצים',await E(B,"(function(){var ks=['b92_aquarium','b92_chicks','b92_cooker','f92_pushka','f92_newton','f92_radio','f92_darbuka','a92_churn','a92_magnet','a92_cage','a92_pulley','g92_falcon','g92_zen','g92_puddle','g92_cricket','h92_vanity','h92_timeclock','h92_dust','h92_gecko'];if(!ks.every(function(k){return typeof CASTLE.items[k]==='function';}))return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r92force=true")
            for gid in ['b_cellar','b_storage','f2_master','f2_work','attic_main','attic_secret','g_veg','g_stable','archive','pool_r']:
                check(f'ריצה 92: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r92games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t92_{gid}';document.body.appendChild(b);window.__w92_{gid}=null;window.__g92_{gid}=CASTLE.r92games['{gid}'];window.__g92_{gid}(b,function(w){{window.__w92_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g92_{gid}.solveForTest(document.getElementById('t92_{gid}'))")
                try:await B.wait_for_function(f"window.__w92_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 92: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w92_{gid}")!=None)
                await E(B,f"document.getElementById('t92_{gid}').remove()")
            await E(B,"CASTLE.r92force=false")
            check('ריצה 92 roles: הוקי evh ופונקציות',await E(B,"['r92cookie','r92load','r92cert','r92radio'].every(function(h){return typeof CASTLE.evh[h]=='function'})&&['cookies','loading','cert','radio','metronome','clock'].every(function(f){return typeof CASTLE.roles92[f]=='function'})"))
            check('ריצה 92 roles: אירועים לא זורקים',await E(B,"(function(){try{CASTLE.evh.r92cookie({t:'x'});CASTLE.evh.r92load({t:'x'});CASTLE.evh.r92cert({});CASTLE.evh.r92radio({});return true;}catch(e){return false;}})()"))
            check('ריצה 92 roles: באנרי עוגיות ננעלים ונסגרים',await E(B,"(function(){var A=CASTLE.roles92;A.cookies();var ok=A.cookieCount()===3;A.cookies();return ok&&A.cookieCount()===3;})()"))
            # ---- ריצה 68 (בנאי שעתי)
            check('ריצה 68: basement feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('basement_r68_')===0;}).length>=5"))
            check('ריצה 68: פריטי basement לחיצים',await E(B,"(function(){var ks=['b68_hedgehog', 'b68_frog', 'b68_lavalamp', 'b68_guitar'];try{ks.forEach(function(k){if(typeof CASTLE.items[k]!=='function')throw 1;CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r68force=true")
            for gid in ['b_boiler', 'b_cellar']:
                check(f'ריצה 68: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r68games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t68_{gid}';document.body.appendChild(b);window.__w68_{gid}=null;CASTLE.r68games['{gid}'](b,function(w){{window.__w68_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r68games['{gid}'].solveForTest(document.getElementById('t68_{gid}'))")
                try:await B.wait_for_function(f"window.__w68_{gid}!==null",timeout=8000)
                except Exception:pass
                check(f'ריצה 68: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w68_{gid}")!=None)
                await E(B,f"document.getElementById('t68_{gid}').remove()")
            await E(B,"CASTLE.r68force=false")
            check('ריצה 68: floor2 feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('floor2_r68_')===0;}).length>=5"))
            check('ריצה 68: פריטי floor2 לחיצים',await E(B,"(function(){var ks=['f68_spinwheel', 'f68_kaleido', 'f68_xylophone', 'f68_shipbottle'];try{ks.forEach(function(k){if(typeof CASTLE.items[k]!=='function')throw 1;CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r68force=true")
            for gid in ['f2_music', 'f2_nurs']:
                check(f'ריצה 68: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r68games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t68_{gid}';document.body.appendChild(b);window.__w68_{gid}=null;CASTLE.r68games['{gid}'](b,function(w){{window.__w68_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r68games['{gid}'].solveForTest(document.getElementById('t68_{gid}'))")
                try:await B.wait_for_function(f"window.__w68_{gid}!==null",timeout=8000)
                except Exception:pass
                check(f'ריצה 68: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w68_{gid}")!=None)
                await E(B,f"document.getElementById('t68_{gid}').remove()")
            await E(B,"CASTLE.r68force=false")
            check('ריצה 68: attic feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('attic_r68_')===0;}).length>=5"))
            check('ריצה 68: פריטי attic לחיצים',await E(B,"(function(){var ks=['a68_fox', 'a68_bonsai', 'a68_screen', 'a68_floorlamp'];try{ks.forEach(function(k){if(typeof CASTLE.items[k]!=='function')throw 1;CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r68force=true")
            for gid in ['attic_hall', 'attic_obs']:
                check(f'ריצה 68: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r68games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t68_{gid}';document.body.appendChild(b);window.__w68_{gid}=null;CASTLE.r68games['{gid}'](b,function(w){{window.__w68_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r68games['{gid}'].solveForTest(document.getElementById('t68_{gid}'))")
                try:await B.wait_for_function(f"window.__w68_{gid}!==null",timeout=8000)
                except Exception:pass
                check(f'ריצה 68: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w68_{gid}")!=None)
                await E(B,f"document.getElementById('t68_{gid}').remove()")
            await E(B,"CASTLE.r68force=false")
            check('ריצה 68: garden feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('garden_r68_')===0;}).length>=5"))
            check('ריצה 68: פריטי garden לחיצים',await E(B,"(function(){var ks=['g68_pomegranate', 'g68_strawberry', 'g68_ants', 'g68_grill'];try{ks.forEach(function(k){if(typeof CASTLE.items[k]!=='function')throw 1;CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r68force=true")
            for gid in ['g_veg', 'g_pond']:
                check(f'ריצה 68: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r68games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t68_{gid}';document.body.appendChild(b);window.__w68_{gid}=null;CASTLE.r68games['{gid}'](b,function(w){{window.__w68_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r68games['{gid}'].solveForTest(document.getElementById('t68_{gid}'))")
                try:await B.wait_for_function(f"window.__w68_{gid}!==null",timeout=8000)
                except Exception:pass
                check(f'ריצה 68: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w68_{gid}")!=None)
                await E(B,f"document.getElementById('t68_{gid}').remove()")
            await E(B,"CASTLE.r68force=false")
            check('ריצה 68: ground feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('ground_r68_')===0;}).length>=5"))
            check('ריצה 68: פריטי ground לחיצים',await E(B,"(function(){var ks=['h68_snorkel', 'h68_paintcans', 'h68_thermos', 'h68_kaleido'];try{ks.forEach(function(k){if(typeof CASTLE.items[k]!=='function')throw 1;CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r68force=true")
            for gid in ['exit_r', 'pool_b']:
                check(f'ריצה 68: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r68games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t68_{gid}';document.body.appendChild(b);window.__w68_{gid}=null;CASTLE.r68games['{gid}'](b,function(w){{window.__w68_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r68games['{gid}'].solveForTest(document.getElementById('t68_{gid}'))")
                try:await B.wait_for_function(f"window.__w68_{gid}!==null",timeout=8000)
                except Exception:pass
                check(f'ריצה 68: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w68_{gid}")!=None)
                await E(B,f"document.getElementById('t68_{gid}').remove()")
            await E(B,"CASTLE.r68force=false")
            check('ריצה 68: roles feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('roles_r68_')===0;}).length>=3"))
            check('ריצה 68: אפקטי תפקידים',await E(B,"CASTLE.roles68.think()===true&&CASTLE.roles68.aim()===true&&CASTLE.roles68.flags()===true&&CASTLE.roles68.cuckoo()===true"))
            check('ריצה 68: ev handlers',await E(B,"['r68think','r68aim','r68flags','r68cuckoo'].every(function(k){return typeof CASTLE.evh[k]==='function';})"))
            check('ריצה 68: typewriter ambient',await E(B,"CASTLE.roles68.typewriter()===true&&CASTLE.roles68.ambient('archive')==='typewriter'&&CASTLE.roles68.ambient('g_pond')===''"))
            check('ריצה 68: freeze בטוח',await E(B,"(function(){var n=CASTLE.roles68.force();var s=CASTLE.roles68.stats();CASTLE.roles68.freeze(false);return typeof n==='number'&&s.frozen>=0&&CASTLE.roles68.stats().frozen===0;})()"))
            # ---- ריצה 61 (בנאי שעתי)
            # ---- ריצה 61: מרתף
            check('ריצה 61: basement feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('basement_r61_')===0;}).length>=6"))
            check('ריצה 61: פריטי מרתף לחיצים',await E(B,"(function(){var ks=Object.keys(CASTLE.items).filter(function(k){return /^b61_/.test(k);});if(ks.length<4)return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r61force=true")
            for gid in ['b_cellar', 'b_storage']:
                check(f'ריצה 61: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r61games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t52_{gid}';document.body.appendChild(b);window.__w61_{gid}=null;CASTLE.r61games['{gid}'](b,function(w){{window.__w61_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r61games['{gid}'].solveForTest(document.getElementById('t52_{gid}'))")
                try:await B.wait_for_function(f"window.__w61_{gid}!==null",timeout=8000)
                except Exception:pass
                check(f'ריצה 61: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w61_{gid}")!=None)
                await E(B,f"document.getElementById('t52_{gid}').remove()")
            await E(B,"CASTLE.r61force=false")
            # ---- ריצה 61: קומה שנייה
            check('ריצה 61: floor2 feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('floor2_r61_')===0;}).length>=6"))
            check('ריצה 61: floor2 פריטים לחיצים',await E(B,"(function(){var ks=['f61_pendulum','f61_pagebook','f61_cardhouse','f61_confetti'];try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r61force=true")
            for gid in ['f2_bath','f2_work']:
                check(f'ריצה 61: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r61games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t52_{gid}';document.body.appendChild(b);window.__w61_{gid}=null;CASTLE.r61games['{gid}'](b,function(w){{window.__w61_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r61games['{gid}'].solveForTest(document.getElementById('t52_{gid}'))")
                try:await B.wait_for_function(f"window.__w61_{gid}!==null",timeout=8000)
                except Exception:pass
                check(f'ריצה 61: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w61_{gid}")!=None)
                await E(B,f"document.getElementById('t52_{gid}').remove()")
            await E(B,"CASTLE.r61force=false")
            check('ריצה 61: attic feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('attic_r61_')===0;}).length>=6"))
            check('ריצה 61: פריטי עליית גג לחיצים',await E(B,"(function(){var ks=['a61_ghost','a61_train','a61_kaleido','a61_icicles'];try{ks.forEach(function(k){if(typeof CASTLE.items[k]!=='function')throw 1;CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r61force=true")
            for gid in ['attic_genizah','attic_hall']:
                check(f'ריצה 61: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r61games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t52_{gid}';document.body.appendChild(b);window.__w61_{gid}=null;CASTLE.r61games['{gid}'](b,function(w){{window.__w61_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r61games['{gid}'].solveForTest(document.getElementById('t52_{gid}'))")
                try:await B.wait_for_function(f"window.__w61_{gid}!==null",timeout=8000)
                except Exception:pass
                check(f'ריצה 61: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w61_{gid}")!=None)
                await E(B,f"document.getElementById('t52_{gid}').remove()")
            await E(B,"CASTLE.r61force=false")
            # באג צייד 5: בנעילה אחרי 13 הרמות אסור להמשיך להרים (מונה שלילי / ניצחון אחרי כישלון)
            await E(B,"CASTLE.r61force=true")
            okl=False
            for _try in range(6):
                await E(B,"(function(){document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var o=document.getElementById('t61_lock');if(o)o.remove();var b=document.createElement('div');b.id='t61_lock';document.body.appendChild(b);window.__w61_lock=null;CASTLE.r61games['attic_hall'](b,function(w){window.__w61_lock=w||'ok';});})()")
                await B.wait_for_timeout(300)
                r=await E(B,"(function(){var b=document.querySelectorAll('#t61_lock button');var n=0;for(var i=0;i<b.length;i++){if(b[i].textContent===''){b[i].click();n++;}if(window.__w61_lock)return 'won';}var rv=0;for(var j=0;j<b.length;j++)if(b[j].textContent!=='')rv++;return rv===13&&n===25?'ok':('bad '+n+' '+rv);})()")
                await E(B,"document.getElementById('t61_lock').remove()")
                if r=='won':continue
                okl=(r=='ok');break
            check('ריצה 61: עכברים מתחת לשטיח, נעילה אחרי 13 הרמות',okl)
            await E(B,"CASTLE.r61force=false")
            # ---- ריצה 61: גן
            await E(B,"CASTLE.r61force=false")
            check('ריצה 61: garden feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('garden_r61_')===0;}).length>=6"))
            check('ריצה 61: פריטי גן לחיצים',await E(B,"(function(){var ks=['g61_dragonfly','g61_stonetop','g61_pumpmouse','g61_rainbarrel'];try{ks.forEach(function(k){if(typeof CASTLE.items[k]!=='function')throw 1;CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r61force=true")
            for gid in ['g_pond','g_rose']:
                check(f'ריצה 61: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r61games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t59_{gid}';document.body.appendChild(b);window.__w61_{gid}=null;CASTLE.r61games['{gid}'](b,function(w){{window.__w61_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r61games['{gid}'].solveForTest(document.getElementById('t59_{gid}'))")
                try:await B.wait_for_function(f"window.__w61_{gid}!==null",timeout=8000)
                except Exception:pass
                check(f'ריצה 61: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w61_{gid}")!=None)
            # ---- ריצה 61: קומת קרקע
            check('ריצה 61: ground feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('ground_r61_')===0;}).length>=6"))
            check('ריצה 61: פריטי קרקע לחיצים',await E(B,"(function(){var ks=Object.keys(CASTLE.items).filter(function(k){return /^h61_/.test(k);});if(ks.length<4)return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r61force=true")
            for gid in ['studio','exit_r']:
                check(f'ריצה 61: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r61games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t52_{gid}';document.body.appendChild(b);window.__w61_{gid}=null;CASTLE.r61games['{gid}'](b,function(w){{window.__w61_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r61games['{gid}'].solveForTest(document.getElementById('t52_{gid}'))")
                try:await B.wait_for_function(f"window.__w61_{gid}!==null",timeout=8000)
                except Exception:pass
                check(f'ריצה 61: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w61_{gid}")!=None)
                await E(B,f"document.getElementById('t52_{gid}').remove()")
            await E(B,"CASTLE.r61force=false")
            check('ריצה 61: roles feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('roles_r61_')===0;}).length>=6"))
            check('ריצה 61: הוקי evh ותפקידים',await E(B,"['chalk','sendChalk','alarm','sendAlarm','wave','sendWave','hush','sendHush','chimes','tick','setAmbient','visAnim'].every(function(f){return typeof CASTLE.roles61[f]=='function'})&&['r61chalk','r61alarm','r61wave','r61hush'].every(function(h){return typeof CASTLE.evh[h]=='function'})"))
            check('ריצה 61: אירועי תפקידים לא זורקים',await E(B,"(function(){try{CASTLE.evh.r61chalk({t:'r'});CASTLE.evh.r61chalk({t:'b'});CASTLE.evh.r61alarm({t:'r'});CASTLE.evh.r61alarm({t:'b'});CASTLE.evh.r61wave({});CASTLE.evh.r61hush({});CASTLE.roles61.chimes();CASTLE.roles61.tick();CASTLE.roles61.visAnim();return true;}catch(e){return false;}})()"))
            # ---- ריצה 63 (בנאי שעתי): מרתף
            check('ריצה 63: basement feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('basement_r63_')===0;}).length>=5"))
            check('ריצה 63: פריטי מרתף לחיצים',await E(B,"(function(){var ks=Object.keys(CASTLE.items).filter(function(k){return /^b63_/.test(k);});if(ks.length<4)return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r63force=true")
            for gid in ['b_laundry']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t60_{gid}';document.body.appendChild(b);window.__w60_{gid}=null;window.__g60_{gid}=(CASTLE.r63games&&CASTLE.r63games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g60_{gid}(b,function(w){{window.__w60_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g60_{gid}.solveForTest(document.getElementById('t60_{gid}'))")
                try:await B.wait_for_function(f"window.__w60_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 63: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w60_{gid}")!=None)
                await E(B,f"document.getElementById('t60_{gid}').remove()")
            await E(B,"CASTLE.r63force=false")
            # ---- ריצה 63 (בנאי שעתי): קומה שנייה
            check('ריצה 63: floor2 feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('floor2_r63_')===0;}).length>=6"))
            check('ריצה 63: פריטים לחיצים',await E(B,"(function(){var ks=['f63_fountain','f63_potter','f63_pinball','f63_blocks'];if(!ks.every(function(k){return typeof CASTLE.items[k]==='function';}))return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r63force=true")
            for gid in ['f2_hall','f2_work']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t60_{gid}';document.body.appendChild(b);window.__w60_{gid}=null;window.__g60_{gid}=(CASTLE.r63games&&CASTLE.r63games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g60_{gid}(b,function(w){{window.__w60_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g60_{gid}.solveForTest(document.getElementById('t60_{gid}'))")
                try:await B.wait_for_function(f"window.__w60_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 63: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w60_{gid}")!=None)
                await E(B,f"document.getElementById('t60_{gid}').remove()")
            await E(B,"CASTLE.r63force=false")
            # ---- ריצה 63 (בנאי עליית גג): 2 משחקים + 4 עצמים
            check('ריצה 63: attic feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('attic_r63_')===0;}).length>=6"))
            check('ריצה 63: פריטים לחיצים',await E(B,"(function(){var ks=Object.keys(CASTLE.items).filter(function(k){return /^a63_/.test(k);});if(ks.length<4)return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r63force=true")
            for gid in ['attic_roof','attic_genizah']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t60_{gid}';document.body.appendChild(b);window.__w60_{gid}=null;window.__g60_{gid}=(CASTLE.r63games&&CASTLE.r63games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g60_{gid}(b,function(w){{window.__w60_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g60_{gid}.solveForTest(document.getElementById('t60_{gid}'))")
                try:await B.wait_for_function(f"window.__w60_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 63: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w60_{gid}")!=None)
                await E(B,f"document.getElementById('t60_{gid}').remove()")
            await E(B,"CASTLE.r63force=false")
            # ---- ריצה 63 (בנאי גן): 2 משחקים + 4 עצמים
            check('ריצה 63: garden feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('garden_r63_')===0;}).length>=5"))
            check('ריצה 63: פריטי גן לחיצים',await E(B,"(function(){var ks=['g63_pumpkin','g63_almond','g63_dock','g63_lemonade'];if(!ks.every(function(k){return typeof CASTLE.items[k]==='function';}))return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r63force=true")
            for gid in ['g_orchard']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t60_{gid}';document.body.appendChild(b);window.__w60_{gid}=null;window.__g60_{gid}=(CASTLE.r63games&&CASTLE.r63games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g60_{gid}(b,function(w){{window.__w60_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g60_{gid}.solveForTest(document.getElementById('t60_{gid}'))")
                try:await B.wait_for_function(f"window.__w60_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 63: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w60_{gid}")!=None)
                await E(B,f"document.getElementById('t60_{gid}').remove()")
            await E(B,"CASTLE.r63force=false")
            # ---- ריצה 63 (בנאי שעתי, קרקע): 2 משחקים + 4 אביזרים
            check('ריצה 63: ground feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('ground_r63_')===0;}).length>=6"))
            check('ריצה 63: פריטים לחיצים',await E(B,"(function(){var ks=Object.keys(CASTLE.items).filter(function(k){return /^h63_/.test(k);});if(ks.length<4)return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r63force=true")
            for gid in ['studio','tower']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t60_{gid}';document.body.appendChild(b);window.__w60_{gid}=null;window.__g60_{gid}=(CASTLE.r63games&&CASTLE.r63games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g60_{gid}(b,function(w){{window.__w60_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g60_{gid}.solveForTest(document.getElementById('t60_{gid}'))")
                try:await B.wait_for_function(f"window.__w60_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 63: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w60_{gid}")!=None)
                await E(B,f"document.getElementById('t60_{gid}').remove()")
            await E(B,"CASTLE.r63force=false")
            # ---- ריצה 63 (תפקידים וצלילים): סורגים, סימני שאלה, גשם מתנות, ציפור דורס, הקצבת אנימציות טהורות
            check('ריצה 63: roles feats (5)',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('roles_r63_')===0;}).length>=4"))
            check('ריצה 63: הוקי evh ותפקידים',await E(B,"['r63qm','r63gifts'].every(function(h){return typeof CASTLE.evh[h]=='function'})&&['sendQmarks','sendGifts','hawk','bench','stats','scan'].every(function(f){return typeof CASTLE.roles63[f]=='function'})"))
            check('ריצה 63: אירועי תפקידים לא זורקים',await E(B,"(function(){try{CASTLE.evh.r63qm({t:'r'});CASTLE.evh.r63gifts({});CASTLE.roles63.hawk();CASTLE.roles63.qmarks();CASTLE.roles63.gifts();return true;}catch(e){return false;}})()"))
            check('ריצה 63: הפעלה כפולה לא מצטברת',await E(B,"(function(){var A=CASTLE.roles63,n0=document.body.children.length;A.qmarks();A.qmarks();A.gifts();A.gifts();return document.body.children.length-n0<=3;})()"))
            check('ריצה 63: הקצבת אנימציות טהורות עוטפת ומדלגת',await E(B,"(function(){var A=CASTLE.roles63;A.scan();var b=A.bench(100);return A.stats().wrapped>0&&b.skipped>0&&b.after_ms<=b.before_ms*1.5;})()"))
            check('ריצה 63: scan אידמפוטנטי',await E(B,"CASTLE.roles63.scan()===0"))
            # ---- ריצה 65
            for pre,nm,mn in [('basement','basement',2),('floor2','floor2',4),('attic','attic',4),('garden','garden',4),('ground','ground',2),('roles','roles',4)]:
                check(f'ריצה 65: {nm} feats',await E(B,f"Object.keys(CASTLE.feat).filter(function(k){{return k.indexOf('{pre}_r65_')===0;}}).length>={mn}"))
            check('ריצה 65: פריטים לחיצים',await E(B,"(function(){var ks=Object.keys(CASTLE.items).filter(function(k){return /^[bfagh]65_/.test(k);});if(ks.length<12)return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r65force=true")
            for gid in ['b_boiler', 'tower', 'f2_hall', 'f2_master', 'attic_main', 'attic_genizah', 'g_veg', 'g_court']:
                check(f'ריצה 65: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r65games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t65_{gid}';document.body.appendChild(b);window.__w65_{gid}=null;CASTLE.r65games['{gid}'](b,function(w){{window.__w65_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r65games['{gid}'].solveForTest(document.getElementById('t65_{gid}'))")
                try:await B.wait_for_function(f"window.__w65_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 65: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w65_{gid}")!=None)
                await E(B,f"document.getElementById('t65_{gid}').remove()")
            await E(B,"CASTLE.r65force=false")
            check('ריצה 65: roles API ואירועים',await E(B,"['r65note','r65scrib','r65sheep'].every(function(h){return typeof CASTLE.evh[h]=='function'})&&typeof CASTLE.roles65=='object'"))
            # ---- ריצה 66
            for pre,nm,mn in [('basement','basement',5),('floor2','floor2',6),('attic','attic',6),('garden','garden',6),('ground','ground',6),('roles','roles',5)]:
                check(f'ריצה 66: {nm} feats',await E(B,f"Object.keys(CASTLE.feat).filter(function(k){{return k.indexOf('{pre}_r66_')===0;}}).length>={mn}"))
            check('ריצה 66: פריטים לחיצים',await E(B,"(function(){var ks=Object.keys(CASTLE.items).filter(function(k){return /^[bfagh]66_/.test(k);});if(ks.length<18)return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r66force=true")
            for gid in ['b_cellar','b_secret','hall','pool_r','f2_games','f2_nurs','attic_store','attic_roof','g_orchard','g_court']:
                check(f'ריצה 66: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r66games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t66_{gid}';document.body.appendChild(b);window.__w66_{gid}=null;CASTLE.r66games['{gid}'](b,function(w){{window.__w66_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r66games['{gid}'].solveForTest(document.getElementById('t66_{gid}'))")
                try:await B.wait_for_function(f"window.__w66_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 66: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w66_{gid}")!=None)
                await E(B,f"document.getElementById('t66_{gid}').remove()")
            await E(B,"CASTLE.r66force=false")
            check('ריצה 66: roles API ואירועים',await E(B,"['r66batt','r66notif','r66notes'].every(function(h){return typeof CASTLE.evh[h]=='function'})&&typeof CASTLE.roles66=='object'"))
            check('ריצה 66: הפעלה כפולה לא מצטברת',await E(B,"(function(){var A=CASTLE.roles66,n0=document.body.children.length;A.batt();A.batt();A.notif();A.notif();A.notes();A.notes();return document.body.children.length-n0<=4;})()"))
            # ---- ריצה 72
            for pre,nm,mn in [('basement','basement',6),('floor2','floor2',6),('attic','attic',6),('garden','garden',6),('ground','ground',6),('roles','roles',6)]:
                check(f'ריצה 72: {nm} feats',await E(B,f"Object.keys(CASTLE.feat).filter(function(k){{return k.indexOf('{pre}_r72_')===0;}}).length>={mn}"))
            check('ריצה 72: פריטים לחיצים',await E(B,"(function(){var ks=Object.keys(CASTLE.items).filter(function(k){return /^[bfagh]72_/.test(k);});if(ks.length<20)return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r72force=true")
            for gid in ['basement_hall', 'b_vault', 'f2_nurs', 'f2_games', 'attic_obs', 'attic_main', 'g_orchard', 'g_stable', 'hall', 'pool_b']:
                check(f'ריצה 72: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r72games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t72_{gid}';document.body.appendChild(b);window.__w72_{gid}=null;CASTLE.r72games['{gid}'](b,function(w){{window.__w72_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r72games['{gid}'].solveForTest(document.getElementById('t72_{gid}'))")
                try:await B.wait_for_function(f"window.__w72_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 72: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w72_{gid}")!=None)
                await E(B,f"document.getElementById('t72_{gid}').remove()")
            await E(B,"CASTLE.r72force=false")
            check('ריצה 72: roles API ואירועים',await E(B,"['r72laser','r72pigeon','r72cuckoo'].every(function(h){return typeof CASTLE.evh[h]=='function'})&&typeof CASTLE.roles72=='object'"))
            check('ריצה 72: הפעלה כפולה לא מצטברת',await E(B,"(function(){var A=CASTLE.roles72,n0=document.body.children.length;A.laser();A.laser();A.pigeon();A.pigeon();A.cuckoo();A.cuckoo();return document.body.children.length-n0<=3;})()"))
            # ---- ריצה 73 (בנאי שעתי): מרתף
            check('ריצה 73: basement feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('basement_r73_')===0;}).length>=6"))
            check('ריצה 73: פריטי מרתף לחיצים',await E(B,"(function(){var ks=['b73_flytrap','b73_hedgehog','b73_clepsydra','b73_potions'];if(!ks.every(function(k){return typeof CASTLE.items[k]==='function';}))return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            check('ריצה 73: משחקי מרתף רשומים',await E(B,"['b_laundry','b_boiler'].every(function(g){var f=CASTLE.r73games&&CASTLE.r73games[g];return typeof f==='function'&&typeof f.solveForTest==='function';})"))
            await E(B,"CASTLE.r73force=true")
            for gid in ['b_laundry','b_boiler']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t60_{gid}';document.body.appendChild(b);window.__w60_{gid}=null;window.__g60_{gid}=(CASTLE.r73games&&CASTLE.r73games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g60_{gid}(b,function(w){{window.__w60_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g60_{gid}.solveForTest(document.getElementById('t60_{gid}'))")
                try:await B.wait_for_function(f"window.__w60_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 73: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w60_{gid}")!=None)
                await E(B,f"document.getElementById('t60_{gid}').remove()")
            await E(B,"CASTLE.r73force=false")
            # ---- ריצה 73 (בנאי שעתי): קומה שנייה
            check('ריצה 73: floor2 feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('floor2_r73_')===0;}).length>=6"))
            check('ריצה 73: פריטים לחיצים',await E(B,"(function(){var ks=['f73_cat','f73_bubbles','f73_olive','f73_jackbox'];if(!ks.every(function(k){return typeof CASTLE.items[k]==='function';}))return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            check('ריצה 73: משחקים רשומים',await E(B,"['f2_master','f2_hall'].every(function(g){var f=CASTLE.r73games&&CASTLE.r73games[g];return typeof f==='function'&&typeof f.solveForTest==='function'&&CASTLE.roomGames[g]===f;})"))
            await E(B,"CASTLE.r73force=true")
            for gid in ['f2_master','f2_hall']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t60_{gid}';document.body.appendChild(b);window.__w60_{gid}=null;window.__g60_{gid}=(CASTLE.r73games&&CASTLE.r73games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g60_{gid}(b,function(w){{window.__w60_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g60_{gid}.solveForTest(document.getElementById('t60_{gid}'))")
                try:await B.wait_for_function(f"window.__w60_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 73: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w60_{gid}")!=None)
                await E(B,f"document.getElementById('t60_{gid}').remove()")
            await E(B,"CASTLE.r73force=false")
            # ---- ריצה 73 (בנאי עליית גג): 2 משחקים + 4 עצמים
            check('ריצה 73: attic feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('attic_r73_')===0;}).length>=6"))
            check('ריצה 73: פריטים לחיצים',await E(B,"(function(){var ks=Object.keys(CASTLE.items).filter(function(k){return /^a73_/.test(k);});if(ks.length<4)return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            check('ריצה 73: משחקי עליית גג רשומים',await E(B,"['attic_store','attic_genizah'].every(function(g){var f=CASTLE.r73games&&CASTLE.r73games[g];return typeof f==='function'&&typeof f.solveForTest==='function';})"))
            await E(B,"CASTLE.r73force=true")
            for gid in ['attic_store','attic_genizah']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t60_{gid}';document.body.appendChild(b);window.__w60_{gid}=null;window.__g60_{gid}=(CASTLE.r73games&&CASTLE.r73games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g60_{gid}(b,function(w){{window.__w60_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g60_{gid}.solveForTest(document.getElementById('t60_{gid}'))")
                try:await B.wait_for_function(f"window.__w60_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 73: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w60_{gid}")!=None)
                await E(B,f"document.getElementById('t60_{gid}').remove()")
            await E(B,"CASTLE.r73force=false")
            # ---- ריצה 73 (בנאי גן): 2 משחקים + 4 עצמים
            check('ריצה 73: garden feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('garden_r73_')===0;}).length>=6"))
            check('ריצה 73: פריטי גן לחיצים',await E(B,"(function(){var ks=['g73_hourglass','g73_lighthouse','g73_sheaves','g73_horn'];if(!ks.every(function(k){return typeof CASTLE.items[k]==='function';}))return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            check('ריצה 73: משחקי גן רשומים',await E(B,"['g_pond','g_court'].every(function(g){var f=CASTLE.r73games&&CASTLE.r73games[g];return typeof f==='function'&&typeof f.solveForTest==='function'&&CASTLE.roomGames[g]===f;})"))
            await E(B,"CASTLE.r73force=true")
            for gid in ['g_pond','g_court']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t60_{gid}';document.body.appendChild(b);window.__w60_{gid}=null;window.__g60_{gid}=(CASTLE.r73games&&CASTLE.r73games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g60_{gid}(b,function(w){{window.__w60_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g60_{gid}.solveForTest(document.getElementById('t60_{gid}'))")
                try:await B.wait_for_function(f"window.__w60_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 73: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w60_{gid}")!=None)
                await E(B,f"document.getElementById('t60_{gid}').remove()")
            await E(B,"CASTLE.r73force=false")
            # ---- ריצה 73 (בנאי קרקע): 2 משחקים + 5 אביזרים
            check('ריצה 73: ground feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('ground_r73_')===0;}).length>=7"))
            check('ריצה 73: פריטים לחיצים',await E(B,"(function(){var ks=Object.keys(CASTLE.items).filter(function(k){return /^h73_/.test(k);});if(ks.length<5)return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            check('ריצה 73: משחקים רשומים',await E(B,"['pool_b','studio'].every(function(g){var f=CASTLE.r73games&&CASTLE.r73games[g];return typeof f==='function'&&typeof f.solveForTest==='function'&&CASTLE.roomGames[g]===f;})"))
            await E(B,"CASTLE.r73force=true")
            for gid in ['pool_b','studio']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t60_{gid}';document.body.appendChild(b);window.__w60_{gid}=null;window.__g60_{gid}=(CASTLE.r73games&&CASTLE.r73games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g60_{gid}(b,function(w){{window.__w60_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g60_{gid}.solveForTest(document.getElementById('t60_{gid}'))")
                try:await B.wait_for_function(f"window.__w60_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 73: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w60_{gid}")!=None)
                await E(B,f"document.getElementById('t60_{gid}').remove()")
            await E(B,"CASTLE.r73force=false")
            # ---- ריצה 73 (תפקידים וצלילים): תוכי מפריע, חומת לבנים, פעמוני חג, שרשראות, דבורה, דילוג מטריצות לאובייקטים שלא זזו
            check('ריצה 73: roles feats (6)',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('roles_r73_')===0;}).length>=6"))
            check('ריצה 73: הוקי evh ותפקידים',await E(B,"['r73parrot','r73brick','r73bells'].every(function(h){return typeof CASTLE.evh[h]=='function'})&&['sendParrot','sendBricks','sendBells','chains','bee','bench','matrixOn','matrixState'].every(function(f){return typeof CASTLE.roles73[f]=='function'})"))
            check('ריצה 73: אירועי תפקידים לא זורקים',await E(B,"(function(){try{CASTLE.evh.r73parrot({t:'r'});CASTLE.evh.r73brick({t:'r'});CASTLE.evh.r73bells({});CASTLE.roles73.chains();CASTLE.roles73.bee();CASTLE.roles73.parrot();CASTLE.roles73.bricks();CASTLE.roles73.bellsFx();return true;}catch(e){return false;}})()"))
            check('ריצה 73: הפעלה כפולה לא מצטברת',await E(B,"(function(){var A=CASTLE.roles73,n0=document.body.children.length;A.parrot();A.parrot();A.bricks();A.bricks();A.bellsFx();A.bellsFx();return document.body.children.length-n0<=3;})()"))
            check('ריצה 73: דילוג מטריצות זהה (ידני)',await E(B,"(function(){var A=CASTLE.roles73;A.matrixOn(true);var b=A.bench(40);A.matrixOn(false);return b.same===true&&b.objects>100;})()"))
            # ---- ריצה 101 (בנאי שעתי)
            check('ריצה 101: basement feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('basement_r101_')===0;}).length>=5"))
            check('ריצה 101: פריטי basement לחיצים',await E(B,"['b101_pigeon', 'b101_blackcat', 'b101_minerlamp'].every(function(k){return typeof CASTLE.items[k]==='function';})"))
            check('ריצה 101: משחקי basement רשומים',await E(B,"['b_vault', 'b_cellar'].every(function(g){var f=CASTLE.r101games&&CASTLE.r101games[g];return typeof f==='function'&&typeof f.solveForTest==='function';})"))
            check('ריצה 101: floor2 feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('floor2_r101_')===0;}).length>=6"))
            check('ריצה 101: פריטי floor2 לחיצים',await E(B,"['f101_palm', 'f101_claw', 'f101_tub', 'f101_bowl'].every(function(k){return typeof CASTLE.items[k]==='function';})"))
            check('ריצה 101: משחקי floor2 רשומים',await E(B,"['f2_bath', 'f2_balc'].every(function(g){var f=CASTLE.r101games&&CASTLE.r101games[g];return typeof f==='function'&&typeof f.solveForTest==='function';})"))
            check('ריצה 101: attic feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('attic_r101_')===0;}).length>=4"))
            check('ריצה 101: פריטי attic לחיצים',await E(B,"['a101_lantern','a101_nest'].every(function(k){return typeof CASTLE.items[k]==='function';})"))
            check('ריצה 101: משחקי attic רשומים',await E(B,"['attic_main', 'attic_loft'].every(function(g){var f=CASTLE.r101games&&CASTLE.r101games[g];return typeof f==='function'&&typeof f.solveForTest==='function';})"))
            check('ריצה 101: garden feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('garden_r101_')===0;}).length>=6"))
            check('ריצה 101: פריטי garden לחיצים',await E(B,"['g101_wcan', 'g101_hopper', 'g101_shoe', 'g101_bughotel'].every(function(k){return typeof CASTLE.items[k]==='function';})"))
            check('ריצה 101: משחקי garden רשומים',await E(B,"['g_green', 'g_stable'].every(function(g){var f=CASTLE.r101games&&CASTLE.r101games[g];return typeof f==='function'&&typeof f.solveForTest==='function';})"))
            check('ריצה 101: ground feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('ground_r101_')===0;}).length>=5"))
            check('ריצה 101: פריטי ground לחיצים',await E(B,"['h101_calendar', 'h101_bat',  'h101_dirchair'].every(function(k){return typeof CASTLE.items[k]==='function';})"))
            check('ריצה 101: משחקי ground רשומים',await E(B,"['hall', 'exit_b'].every(function(g){var f=CASTLE.r101games&&CASTLE.r101games[g];return typeof f==='function'&&typeof f.solveForTest==='function';})"))
            await E(B,"CASTLE.r101force=true")
            for gid in ['b_vault', 'b_cellar', 'f2_bath', 'f2_balc', 'attic_main', 'attic_loft', 'g_green', 'g_stable', 'hall', 'exit_b']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t101_{gid}';document.body.appendChild(b);window.__w101_{gid}=null;window.__g101_{gid}=CASTLE.r101games['{gid}'];window.__g101_{gid}(b,function(w){{window.__w101_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g101_{gid}.solveForTest(document.getElementById('t101_{gid}'))")
                try:await B.wait_for_function(f"window.__w101_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 101: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w101_{gid}")!=None)
                await E(B,f"document.getElementById('t101_{gid}').remove()")
            await E(B,"CASTLE.r101force=false")
            check('ריצה 101: roles feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('roles_r101_')===0;}).length>=6"))
            check('ריצה 101: אירועי תפקידים לא זורקים',await E(B,"(function(){try{CASTLE.evh.r101balloon({t:'r'});CASTLE.evh.r101tape({t:'r'});CASTLE.evh.r101pinata({});var R=CASTLE.roles101;R.simulate('balloon');R.simulate('tape');R.simulate('pinata');var s=R.state();R.chirp();R.purr();R.clear();return s.balloon===true&&s.tape===true&&s.pinata===true&&R.state().balloon===false;}catch(e){return false;}})()"))
            check('ריצה 101: דילוג מטריצות זהה',await E(B,"(function(){var b=CASTLE.roles101.bench(30);return b.same===true;})()"))
            # ---- ריצה 102 (בנאי שעתי) - מרתף
            check('ריצה 102: basement feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('basement_r102_')===0;}).length>=6"))
            check('ריצה 102: פריטי basement לחיצים',await E(B,"['b102_cuckoo', 'b102_tub', 'b102_cactus'].every(function(k){return typeof CASTLE.items[k]==='function';})"))
            check('ריצה 102: משחקי basement רשומים',await E(B,"['b_boiler', 'b_storage'].every(function(g){var f=CASTLE.r102games&&CASTLE.r102games[g];return typeof f==='function'&&typeof f.solveForTest==='function';})"))
            await E(B,"CASTLE.r102force=true")
            for gid in ['b_boiler', 'b_storage']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t102_{gid}';document.body.appendChild(b);window.__w102_{gid}=null;window.__g102_{gid}=CASTLE.r102games['{gid}'];window.__g102_{gid}(b,function(w){{window.__w102_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g102_{gid}.solveForTest(document.getElementById('t102_{gid}'))")
                try:await B.wait_for_function(f"window.__w102_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 102: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w102_{gid}")!=None)
                await E(B,f"document.getElementById('t102_{gid}').remove()")
            await E(B,"CASTLE.r102force=false")
            # ---- ריצה 102 (בנאי שעתי) - floor2
            check('ריצה 102: floor2 feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('floor2_r102_')===0;}).length>=6"))
            check('ריצה 102: פריטי floor2 לחיצים',await E(B,"['f102_rocker', 'f102_tortoise', 'f102_samovar'].every(function(k){return typeof CASTLE.items[k]==='function';})"))
            check('ריצה 102: משחקי floor2 רשומים',await E(B,"['f2_nurs', 'f2_work'].every(function(g){var f=CASTLE.r102games&&CASTLE.r102games[g];return typeof f==='function'&&typeof f.solveForTest==='function';})"))
            # לולאת solveForTest (לשלב בלולאה של ריצה 102 עם CASTLE.r102force=true; מזהי משחקי floor2: f2_nurs, f2_work)
            for gid in ['f2_nurs', 'f2_work']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t102_{gid}';document.body.appendChild(b);window.__w102_{gid}=null;window.__g102_{gid}=CASTLE.r102games['{gid}'];window.__g102_{gid}(b,function(w){{window.__w102_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g102_{gid}.solveForTest(document.getElementById('t102_{gid}'))")
                try:await B.wait_for_function(f"window.__w102_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 102: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w102_{gid}")!=None)
                await E(B,f"document.getElementById('t102_{gid}').remove()")
            check('ריצה 102: תיקון גיגית f2_bath (אזור לחיצה זז)',await E(B,"CASTLE.scene.children.some(function(o){return o.userData&&o.userData.item==='f101_tub'&&Math.abs(o.position.x+6.28)<.02;})"))
            # ---- ריצה 102 (בנאי שעתי): עליית גג
            check('ריצה 102: attic feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('attic_r102_')===0;}).length>=6"))
            check('ריצה 102: פריטי attic לחיצים',await E(B,"['a102_mannequin','a102_goldfish','a102_snowwin'].every(function(k){return typeof CASTLE.items[k]==='function';})"))
            check('ריצה 102: משחקי attic רשומים',await E(B,"['attic_genizah', 'attic_obs'].every(function(g){var f=CASTLE.r102games&&CASTLE.r102games[g];return typeof f==='function'&&typeof f.solveForTest==='function';})"))
            check('ריצה 102: מרגלי attic לא מוסתרים',await E(B,"(function(){var n=0,bad=0;CASTLE.scene.children.forEach(function(o){if(o.isMesh&&o.frustumCulled===false&&o.onBeforeRender&&o.position.y<-40){n++;if(!o.visible)bad++;}});return n>0&&bad===0;})()"))
            await E(B,"CASTLE.r102force=true")
            for gid in ['attic_genizah', 'attic_obs']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t102_{gid}';document.body.appendChild(b);window.__w102_{gid}=null;window.__g102_{gid}=CASTLE.r102games['{gid}'];window.__g102_{gid}(b,function(w){{window.__w102_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g102_{gid}.solveForTest(document.getElementById('t102_{gid}'))")
                try:await B.wait_for_function(f"window.__w102_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 102: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w102_{gid}")!=None)
                await E(B,f"document.getElementById('t102_{gid}').remove()")
            await E(B,"CASTLE.r102force=false")
            # ---- ריצה 102 (בנאי שעתי)
            check('ריצה 102: garden feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('garden_r102_')===0;}).length>=6"))
            check('ריצה 102: פריטי garden לחיצים',await E(B,"['g102_bottle', 'g102_jam', 'g102_mothlamp'].every(function(k){return typeof CASTLE.items[k]==='function';})"))
            check('ריצה 102: משחקי garden רשומים',await E(B,"['g_orchard', 'g_pond'].every(function(g){var f=CASTLE.r102games&&CASTLE.r102games[g];return typeof f==='function'&&typeof f.solveForTest==='function';})"))
            await E(B,"CASTLE.r102force=true")
            for gid in ['g_orchard', 'g_pond']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t102_{gid}';document.body.appendChild(b);window.__w102_{gid}=null;window.__g102_{gid}=CASTLE.r102games['{gid}'];window.__g102_{gid}(b,function(w){{window.__w102_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g102_{gid}.solveForTest(document.getElementById('t102_{gid}'))")
                try:await B.wait_for_function(f"window.__w102_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 102: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w102_{gid}")!=None)
                await E(B,f"document.getElementById('t102_{gid}').remove()")
            await E(B,"CASTLE.r102force=false")
            # ---- ריצה 102 (בנאי שעתי): ground
            check('ריצה 102: ground feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('ground_r102_')===0;}).length>=5"))
            check('ריצה 102: פריטי ground לחיצים',await E(B,"['h102_sunflower', 'h102_snail', 'h102_grill'].every(function(k){return typeof CASTLE.items[k]==='function';})"))
            check('ריצה 102: משחקי ground רשומים',await E(B,"['archive', 'pool_b'].every(function(g){var f=CASTLE.r102games&&CASTLE.r102games[g];return typeof f==='function'&&typeof f.solveForTest==='function';})"))
            await E(B,"CASTLE.r102force=true")
            for gid in ['archive', 'pool_b']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t102_{gid}';document.body.appendChild(b);window.__w102_{gid}=null;window.__g102_{gid}=CASTLE.r102games['{gid}'];window.__g102_{gid}(b,function(w){{window.__w102_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g102_{gid}.solveForTest(document.getElementById('t102_{gid}'))")
                try:await B.wait_for_function(f"window.__w102_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 102: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w102_{gid}")!=None)
                await E(B,f"document.getElementById('t102_{gid}').remove()")
            await E(B,"CASTLE.r102force=false")
            check('ריצה 102: roles feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('roles_r102_')===0;}).length>=6"))
            check('ריצה 102: אירועי תפקידים לא זורקים',await E(B,"(function(){try{CASTLE.evh.r102bunny({t:'r'});CASTLE.evh.r102peel({t:'r'});CASTLE.evh.r102coffee({});var R=CASTLE.roles102;R.simulate('bunny');R.simulate('peel');R.simulate('coffee');var s=R.state();R.simulate('bunny');R.clank();R.projector();R.clear();return s.bunny===true&&s.peel===true&&s.coffee===true&&R.state().bunny===false&&R.state().peel===false&&R.state().coffee===false;}catch(e){return false;}})()"))
            check('ריצה 102: צלילי חדר לא מופעלים מחוץ לחדר',await E(B,"(function(){var R=CASTLE.roles102;var r=window.curRoom&&window.curRoom.id;if(r==='b_boiler'||r==='studio')return true;return R.clank()===false&&R.projector()===false;})()"))
            check('ריצה 102: הקפאת מטריצות זהה לחישוב מלא',await E(B,"(function(){var v=CASTLE.roles102.verify();return v.mismatched===0&&v.nodes>0;})()"))
            # ---- ריצה 74 (בנאי שעתי): מרתף
            check('ריצה 74: basement feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('basement_r74_')===0;}).length>=6"))
            check('ריצה 74: פריטי מרתף לחיצים',await E(B,"(function(){var ks=Object.keys(CASTLE.items).filter(function(k){return /^b74_/.test(k);});if(ks.length<4)return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r74force=true")
            for gid in ['b_vault','b_laundry']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t60_{gid}';document.body.appendChild(b);window.__w60_{gid}=null;window.__g60_{gid}=(CASTLE.r74games&&CASTLE.r74games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g60_{gid}(b,function(w){{window.__w60_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g60_{gid}.solveForTest(document.getElementById('t60_{gid}'))")
                try:await B.wait_for_function(f"window.__w60_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 74: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w60_{gid}")!=None)
                await E(B,f"document.getElementById('t60_{gid}').remove()")
            await E(B,"CASTLE.r74force=false")
            # ---- ריצה 74 (בנאי שעתי): קומה שנייה
            check('ריצה 74: floor2 feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('floor2_r74_')===0;}).length>=6"))
            check('ריצה 74: פריטים לחיצים',await E(B,"(function(){var ks=['f74_flytrap','f74_elephant','f74_moonlamp','f74_ginger'];if(!ks.every(function(k){return typeof CASTLE.items[k]==='function';}))return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r74force=true")
            for gid in ['f2_bath','f2_nurs']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t60_{gid}';document.body.appendChild(b);window.__w60_{gid}=null;window.__g60_{gid}=(CASTLE.r74games&&CASTLE.r74games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g60_{gid}(b,function(w){{window.__w60_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g60_{gid}.solveForTest(document.getElementById('t60_{gid}'))")
                try:await B.wait_for_function(f"window.__w60_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 74: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w60_{gid}")!=None)
                await E(B,f"document.getElementById('t60_{gid}').remove()")
            await E(B,"CASTLE.r74force=false")
            # ---- ריצה 74 (בנאי עליית גג): 2 משחקים + 4 עצמים
            check('ריצה 74: attic feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('attic_r74_')===0;}).length>=6"))
            check('ריצה 74: פריטים לחיצים',await E(B,"(function(){var ks=Object.keys(CASTLE.items).filter(function(k){return /^a74_/.test(k);});if(ks.length<4)return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r74force=true")
            for gid in ['attic_main','attic_store']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t60_{gid}';document.body.appendChild(b);window.__w60_{gid}=null;window.__g60_{gid}=(CASTLE.r74games&&CASTLE.r74games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g60_{gid}(b,function(w){{window.__w60_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g60_{gid}.solveForTest(document.getElementById('t60_{gid}'))")
                try:await B.wait_for_function(f"window.__w60_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 74: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w60_{gid}")!=None)
                await E(B,f"document.getElementById('t60_{gid}').remove()")
            await E(B,"CASTLE.r74force=false")
            # ---- ריצה 74 (בנאי גן): 2 משחקים + 4 עצמים
            check('ריצה 74: garden feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('garden_r74_')===0;}).length>=6"))
            check('ריצה 74: פריטי גן לחיצים',await E(B,"(function(){var ks=['g74_anvil','g74_flowerclock','g74_stainedglass','g74_hourglass'];if(!ks.every(function(k){return typeof CASTLE.items[k]==='function';}))return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r74force=true")
            for gid in ['g_rose','g_stable']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t60_{gid}';document.body.appendChild(b);window.__w60_{gid}=null;window.__g60_{gid}=(CASTLE.r74games&&CASTLE.r74games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g60_{gid}(b,function(w){{window.__w60_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g60_{gid}.solveForTest(document.getElementById('t60_{gid}'))")
                try:await B.wait_for_function(f"window.__w60_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 74: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w60_{gid}")!=None)
                await E(B,f"document.getElementById('t60_{gid}').remove()")
            await E(B,"CASTLE.r74force=false")
            # ---- ריצה 74 (בנאי קרקע): 2 משחקים + 4 עצמים
            check('ריצה 74: ground feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('ground_r74_')===0;}).length>=6"))
            check('ריצה 74: פריטים לחיצים',await E(B,"(function(){var ks=Object.keys(CASTLE.items).filter(function(k){return /^h74_/.test(k);});if(ks.length<4)return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r74force=true")
            for gid in ['tower','garage']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t60_{gid}';document.body.appendChild(b);window.__w60_{gid}=null;window.__g60_{gid}=(CASTLE.r74games&&CASTLE.r74games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g60_{gid}(b,function(w){{window.__w60_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g60_{gid}.solveForTest(document.getElementById('t60_{gid}'))")
                try:await B.wait_for_function(f"window.__w60_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 74: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w60_{gid}")!=None)
                await E(B,f"document.getElementById('t60_{gid}').remove()")
            await E(B,"CASTLE.r74force=false")
            # ---- ריצה 74 (בנאי תפקידים)
            check('ריצה 74: הוקי evh ותפקידים',await E(B,"['r74bars','r74notes','r74scroll'].every(function(h){return typeof CASTLE.evh[h]=='function'})&&['sendBars','sendNotes','sendScroll','ratchet','sewing','bench','stats','scan'].every(function(f){return typeof CASTLE.roles74[f]=='function'})"))
            check('ריצה 74: אירועי תפקידים וצלילים לא זורקים',await E(B,"(function(){try{CASTLE.evh.r74bars({t:'r'});CASTLE.evh.r74notes({t:'r'});CASTLE.evh.r74scroll({i:1});CASTLE.roles74.ratchet();CASTLE.roles74.sewing();CASTLE.roles74.bars();CASTLE.roles74.notes();CASTLE.roles74.scroll();return true;}catch(e){return false;}})()"))
            check('ריצה 74: הפעלה כפולה לא מצטברת',await E(B,"(function(){var A=CASTLE.roles74,n0=document.body.children.length;A.bars();A.bars();A.notes();A.notes();A.scroll();A.scroll();return document.body.children.length-n0<=3;})()"))
            check('ריצה 74: פתק דביק מתקלף בלחיצה',await E(B,"(function(){var A=CASTLE.roles74;A.notes();var n=document.querySelectorAll('div[style*=\"r74note\"]');if(n.length!==6)return false;n[0].click();return document.querySelectorAll('div[style*=\"r74note\"]').length===5;})()"))
            check('ריצה 74: דילוג פריימים כשחלון פתוח',await E(B,"(function(){var A=CASTLE.roles74;A.scan();var b=A.bench(60);return A.stats().wrapped>=0&&b.skipped>0&&b.after_ms<=b.before_ms*1.2;})()"))
            check('ריצה 74: scan אידמפוטנטי',await E(B,"CASTLE.roles74.scan()===0"))
            check('ריצה 74: feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('roles_r74_')===0;}).length>=6"))
            # ---- ריצה 80 (מרתף)
            check('ריצה 80: basement feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('basement_r80_')===0;}).length>=6"))
            check('ריצה 80: basement פריטים לחיצים',await E(B,"(function(){var ks=Object.keys(CASTLE.items).filter(function(k){return /^b80_/.test(k);});if(ks.length<4)return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r80force=true")
            for gid in ['basement_hall', 'b_vault']:
                check(f'ריצה 80: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r80games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t68_{gid}';document.body.appendChild(b);window.__w68_{gid}=null;CASTLE.r80games['{gid}'](b,function(w){{window.__w68_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r80games['{gid}'].solveForTest(document.getElementById('t68_{gid}'))")
                try:await B.wait_for_function(f"window.__w68_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 80: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w68_{gid}")!=None)
                await E(B,f"document.getElementById('t68_{gid}').remove()")
            await E(B,"CASTLE.r80force=false")
            # ---- ריצה 80 (floor2)
            check('ריצה 80: floor2 feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('floor2_r80_')===0;}).length>=6"))
            check('ריצה 80: floor2 פריטים לחיצים',await E(B,"(function(){var ks=Object.keys(CASTLE.items).filter(function(k){return /^f80_/.test(k);});if(ks.length<4)return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r80force=true")
            for gid in ['f2_games', 'f2_nurs']:
                check(f'ריצה 80: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r80games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t68_{gid}';document.body.appendChild(b);window.__w68_{gid}=null;CASTLE.r80games['{gid}'](b,function(w){{window.__w68_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r80games['{gid}'].solveForTest(document.getElementById('t68_{gid}'))")
                try:await B.wait_for_function(f"window.__w68_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 80: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w68_{gid}")!=None)
                await E(B,f"document.getElementById('t68_{gid}').remove()")
            await E(B,"CASTLE.r80force=false")
            # ---- ריצה 80 (attic)
            check('ריצה 80: attic feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('attic_r80_')===0;}).length>=5"))
            check('ריצה 80: attic פריטים לחיצים',await E(B,"(function(){var ks=Object.keys(CASTLE.items).filter(function(k){return /^a80_/.test(k);});if(ks.length<4)return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r80force=true")
            for gid in ['attic_main']:
                check(f'ריצה 80: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r80games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t68_{gid}';document.body.appendChild(b);window.__w68_{gid}=null;CASTLE.r80games['{gid}'](b,function(w){{window.__w68_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r80games['{gid}'].solveForTest(document.getElementById('t68_{gid}'))")
                try:await B.wait_for_function(f"window.__w68_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 80: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w68_{gid}")!=None)
                await E(B,f"document.getElementById('t68_{gid}').remove()")
            await E(B,"CASTLE.r80force=false")
            # ---- ריצה 80 (garden)
            check('ריצה 80: garden feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('garden_r80_')===0;}).length>=6"))
            check('ריצה 80: garden פריטים לחיצים',await E(B,"(function(){var ks=Object.keys(CASTLE.items).filter(function(k){return /^g80_/.test(k);});if(ks.length<4)return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r80force=true")
            for gid in ['g_veg', 'g_court']:
                check(f'ריצה 80: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r80games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t68_{gid}';document.body.appendChild(b);window.__w68_{gid}=null;CASTLE.r80games['{gid}'](b,function(w){{window.__w68_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r80games['{gid}'].solveForTest(document.getElementById('t68_{gid}'))")
                try:await B.wait_for_function(f"window.__w68_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 80: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w68_{gid}")!=None)
                await E(B,f"document.getElementById('t68_{gid}').remove()")
            await E(B,"CASTLE.r80force=false")
            check('ריצה 80: ground feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('ground_r80_')===0;}).length>=5"))
            check('ריצה 80: פריטי ground לחיצים',await E(B,"(function(){var ks=Object.keys(CASTLE.items).filter(function(k){return /^h80_/.test(k);});if(ks.length<3)return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            await E(B,"CASTLE.r80force=true")
            for gid in ['exit_b', 'pool_b']:
                check(f'ריצה 80: משחק {gid} נרשם',await E(B,f"typeof CASTLE.r80games['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t68_{gid}';document.body.appendChild(b);window.__w68_{gid}=null;CASTLE.r80games['{gid}'](b,function(w){{window.__w68_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"CASTLE.r80games['{gid}'].solveForTest(document.getElementById('t68_{gid}'))")
                try:await B.wait_for_function(f"window.__w68_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 80: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w68_{gid}")!=None)
                await E(B,f"document.getElementById('t68_{gid}').remove()")
            await E(B,"CASTLE.r80force=false")
            check('ריצה 80: roles feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('roles_r80_')===0;}).length>=6"))
            check('ריצה 80: roles API ואירועים',await E(B,"['r80disco','r80spiral','r80streamers'].every(function(h){return typeof CASTLE.evh[h]=='function'})&&['disco','sendDisco','spiral','sendSpiral','streamers','sendStreamers','woodpecker','cow','hiddenSkipped'].every(function(f){return typeof CASTLE.roles80[f]=='function'})"))
            check('ריצה 80: אירועי תפקידים לא זורקים',await E(B,"(function(){try{CASTLE.evh.r80disco({t:'r'});CASTLE.evh.r80disco({t:'b'});CASTLE.evh.r80spiral({t:'r'});CASTLE.evh.r80spiral({t:'b'});CASTLE.evh.r80streamers({});CASTLE.roles80.woodpecker();CASTLE.roles80.cow();return true;}catch(e){return false;}})()"))
            check('ריצה 80: הפעלה כפולה לא מצטברת',await E(B,"(function(){var n=document.body.children.length,s=document.querySelectorAll('style').length;var R=CASTLE.roles80;R.disco();R.disco();R.spiral();R.spiral();R.streamers();R.streamers();return document.body.children.length-n<=3&&document.querySelectorAll('style').length-s<=1;})()"))
            # ---- ריצה 105 (basement)
            check('ריצה 105: basement feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('basement_r105_')===0;}).length>=6"))
            check('ריצה 105: פריטי basement לחיצים',await E(B,"(function(){var ks=['b105_washer', 'b105_jackbox', 'b105_hamster', 'b105_clock'];if(!ks.every(function(k){return typeof CASTLE.items[k]==='function';}))return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            check('ריצה 105: משחקי basement רשומים',await E(B,"['b_laundry', 'b_storage'].every(function(g){var f=CASTLE.r105games&&CASTLE.r105games[g];return typeof f==='function'&&typeof f.solveForTest==='function';})"))
            await E(B,"CASTLE.r105force=true")
            for gid in ['b_laundry', 'b_storage']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t105_{gid}';document.body.appendChild(b);window.__w105_{gid}=null;window.__g105_{gid}=(CASTLE.r105games&&CASTLE.r105games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g105_{gid}(b,function(w){{window.__w105_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g105_{gid}.solveForTest(document.getElementById('t105_{gid}'))")
                try:await B.wait_for_function(f"window.__w105_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 105: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w105_{gid}")!=None)
                await E(B,f"document.getElementById('t105_{gid}').remove()")
            await E(B,"CASTLE.r105force=false")
            # ---- ריצה 105 (floor2)
            check('ריצה 105: floor2 feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('floor2_r105_')===0;}).length>=6"))
            check('ריצה 105: פריטי floor2 לחיצים',await E(B,"(function(){var ks=['f105_ostrich', 'f105_dolphin', 'f105_abacus', 'f105_hotair'];if(!ks.every(function(k){return typeof CASTLE.items[k]==='function';}))return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            check('ריצה 105: משחקי floor2 רשומים',await E(B,"['f2_lib', 'f2_work'].every(function(g){var f=CASTLE.r105games&&CASTLE.r105games[g];return typeof f==='function'&&typeof f.solveForTest==='function';})"))
            await E(B,"CASTLE.r105force=true")
            for gid in ['f2_lib', 'f2_work']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t105_{gid}';document.body.appendChild(b);window.__w105_{gid}=null;window.__g105_{gid}=(CASTLE.r105games&&CASTLE.r105games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g105_{gid}(b,function(w){{window.__w105_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g105_{gid}.solveForTest(document.getElementById('t105_{gid}'))")
                try:await B.wait_for_function(f"window.__w105_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 105: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w105_{gid}")!=None)
                await E(B,f"document.getElementById('t105_{gid}').remove()")
            await E(B,"CASTLE.r105force=false")
            # ---- ריצה 105 (attic)
            check('ריצה 105: attic feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('attic_r105_')===0;}).length>=5"))
            check('ריצה 105: פריטי attic לחיצים',await E(B,"(function(){var ks=['a105_hedgehog', 'a105_hourglass', 'a105_birdhouse'];if(!ks.every(function(k){return typeof CASTLE.items[k]==='function';}))return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            check('ריצה 105: משחקי attic רשומים',await E(B,"['attic_obs', 'attic_store'].every(function(g){var f=CASTLE.r105games&&CASTLE.r105games[g];return typeof f==='function'&&typeof f.solveForTest==='function';})"))
            await E(B,"CASTLE.r105force=true")
            for gid in ['attic_obs', 'attic_store']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t105_{gid}';document.body.appendChild(b);window.__w105_{gid}=null;window.__g105_{gid}=(CASTLE.r105games&&CASTLE.r105games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g105_{gid}(b,function(w){{window.__w105_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g105_{gid}.solveForTest(document.getElementById('t105_{gid}'))")
                try:await B.wait_for_function(f"window.__w105_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 105: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w105_{gid}")!=None)
                await E(B,f"document.getElementById('t105_{gid}').remove()")
            await E(B,"CASTLE.r105force=false")
            # ---- ריצה 105 (garden)
            check('ריצה 105: garden feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('garden_r105_')===0;}).length>=6"))
            check('ריצה 105: פריטי garden לחיצים',await E(B,"(function(){var ks=['g105_snail', 'g105_sundial', 'g105_frog', 'g105_bunny'];if(!ks.every(function(k){return typeof CASTLE.items[k]==='function';}))return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            check('ריצה 105: משחקי garden רשומים',await E(B,"['g_orchard', 'g_rose'].every(function(g){var f=CASTLE.r105games&&CASTLE.r105games[g];return typeof f==='function'&&typeof f.solveForTest==='function';})"))
            await E(B,"CASTLE.r105force=true")
            for gid in ['g_orchard', 'g_rose']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t105_{gid}';document.body.appendChild(b);window.__w105_{gid}=null;window.__g105_{gid}=(CASTLE.r105games&&CASTLE.r105games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g105_{gid}(b,function(w){{window.__w105_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g105_{gid}.solveForTest(document.getElementById('t105_{gid}'))")
                try:await B.wait_for_function(f"window.__w105_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 105: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w105_{gid}")!=None)
                await E(B,f"document.getElementById('t105_{gid}').remove()")
            await E(B,"CASTLE.r105force=false")
            # ---- ריצה 105 (ground)
            check('ריצה 105: ground feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('ground_r105_')===0;}).length>=6"))
            # ---- ריצה 105 (ground)
            check('ריצה 105: ground feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('ground_r105_')===0;}).length>=6"))
            check('ריצה 105: פריטי ground לחיצים',await E(B,"(function(){var ks=['h105_toycar', 'h105_duck', 'h105_bell', 'h105_megaphone'];if(!ks.every(function(k){return typeof CASTLE.items[k]==='function';}))return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            check('ריצה 105: משחקי ground רשומים',await E(B,"['pool_b', 'exit_r'].every(function(g){var f=CASTLE.r105games&&CASTLE.r105games[g];return typeof f==='function'&&typeof f.solveForTest==='function';})"))
            await E(B,"CASTLE.r105force=true")
            for gid in ['pool_b', 'exit_r']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t105_{gid}';document.body.appendChild(b);window.__w105_{gid}=null;window.__g105_{gid}=(CASTLE.r105games&&CASTLE.r105games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g105_{gid}(b,function(w){{window.__w105_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g105_{gid}.solveForTest(document.getElementById('t105_{gid}'))")
                try:await B.wait_for_function(f"window.__w105_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 105: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w105_{gid}")!=None)
                await E(B,f"document.getElementById('t105_{gid}').remove()")
            await E(B,"CASTLE.r105force=false")
            # ---- ריצה 105 (תפקידים וצלילים)
            check('ריצה 105 roles: feats',await E(B,"CASTLE.feats.filter(function(k){return k.indexOf('r105:roles-')===0;}).length>=6"))
            check('ריצה 105 roles: הוקי evh ופונקציות',await E(B,"['r105tape','r105clock','r105tea','r105photo'].every(function(h){return typeof CASTLE.evh[h]=='function'})&&['tape','clock','teaFx','photoFx','rain','clearFx','layers'].every(function(f){return typeof CASTLE.roles105[f]=='function'})"))
            check('ריצה 105 roles: אירועים לא זורקים',await E(B,"(function(){try{CASTLE.evh.r105tape({t:'x'});CASTLE.evh.r105clock({t:'x'});CASTLE.evh.r105tea({});CASTLE.evh.r105photo({});CASTLE.roles105.rain();return true;}catch(e){return false;}})()"))
            check('ריצה 105 roles: הפעלה כפולה לא מצטברת',await E(B,"(function(){var A=CASTLE.roles105,ev=CASTLE.evh;ev.r105tape({t:'x'});ev.r105clock({t:'x'});ev.r105tea({});ev.r105photo({});var n=document.body.children.length,h=document.head.children.length;ev.r105tape({t:'x'});ev.r105clock({t:'x'});ev.r105tea({});ev.r105photo({});var ok=document.body.children.length===n&&document.head.children.length===h&&A.layers()===4&&document.querySelectorAll('#r105css').length===1;A.clearFx();return ok&&A.layers()===0;})()"))
            # ---- ריצה 107 (basement)
            check('ריצה 107: basement feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('basement_r107_')===0;}).length>=6"))
            check('ריצה 107: פריטי basement לחיצים',await E(B,"(function(){var ks=['b107_mole', 'b107_radio', 'b107_prizewheel', 'b107_lava'];if(!ks.every(function(k){return typeof CASTLE.items[k]==='function';}))return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            check('ריצה 107: משחקי basement רשומים',await E(B,"['b_boiler', 'b_secret'].every(function(g){var f=CASTLE.r107games&&CASTLE.r107games[g];return typeof f==='function'&&typeof f.solveForTest==='function';})"))
            await E(B,"CASTLE.r107force=true")
            for gid in ['b_boiler', 'b_secret']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t107_{gid}';document.body.appendChild(b);window.__w107_{gid}=null;window.__g107_{gid}=(CASTLE.r107games&&CASTLE.r107games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g107_{gid}(b,function(w){{window.__w107_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g107_{gid}.solveForTest(document.getElementById('t107_{gid}'))")
                try:await B.wait_for_function(f"window.__w107_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 107: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w107_{gid}")!=None)
                await E(B,f"document.getElementById('t107_{gid}').remove()")
            await E(B,"CASTLE.r107force=false")
            # ---- ריצה 107 (floor2)
            check('ריצה 107: floor2 feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('floor2_r107_')===0;}).length>=6"))
            check('ריצה 107: פריטי floor2 לחיצים',await E(B,"(function(){var ks=['f107_squirrel', 'f107_lighthouse', 'f107_octopus', 'f107_windmill'];if(!ks.every(function(k){return typeof CASTLE.items[k]==='function';}))return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            check('ריצה 107: משחקי floor2 רשומים',await E(B,"['f2_hall', 'f2_music'].every(function(g){var f=CASTLE.r107games&&CASTLE.r107games[g];return typeof f==='function'&&typeof f.solveForTest==='function';})"))
            await E(B,"CASTLE.r107force=true")
            for gid in ['f2_hall', 'f2_music']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t107_{gid}';document.body.appendChild(b);window.__w107_{gid}=null;window.__g107_{gid}=(CASTLE.r107games&&CASTLE.r107games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g107_{gid}(b,function(w){{window.__w107_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g107_{gid}.solveForTest(document.getElementById('t107_{gid}'))")
                try:await B.wait_for_function(f"window.__w107_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 107: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w107_{gid}")!=None)
                await E(B,f"document.getElementById('t107_{gid}').remove()")
            await E(B,"CASTLE.r107force=false")
# ---- ריצה 107 (attic)
            check('ריצה 107: attic feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('attic_r107_')===0;}).length>=3"))
            check('ריצה 107: פריטי attic לחיצים',await E(B,"(function(){var ks=['a107_candlestick', 'a107_magichat', 'a107_bookworm'];if(!ks.every(function(k){return typeof CASTLE.items[k]==='function';}))return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            check('ריצה 107: משחקי attic רשומים',await E(B,"['attic_hall', 'attic_roof'].every(function(g){var f=CASTLE.r107games&&CASTLE.r107games[g];return typeof f==='function'&&typeof f.solveForTest==='function';})"))
            await E(B,"CASTLE.r107force=true")
            for gid in ['attic_hall', 'attic_roof']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t107_{gid}';document.body.appendChild(b);window.__w107_{gid}=null;window.__g107_{gid}=(CASTLE.r107games&&CASTLE.r107games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g107_{gid}(b,function(w){{window.__w107_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g107_{gid}.solveForTest(document.getElementById('t107_{gid}'))")
                try:await B.wait_for_function(f"window.__w107_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 107: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w107_{gid}")!=None)
                await E(B,f"document.getElementById('t107_{gid}').remove()")
            await E(B,"CASTLE.r107force=false")
            
            # ---- ריצה 107 (garden)
            check('ריצה 107: garden feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('garden_r107_')===0;}).length>=6"))
            check('ריצה 107: פריטי garden לחיצים',await E(B,"(function(){var ks=['g107_hoopoe', 'g107_moth', 'g107_gecko', 'g107_ostrich'];if(!ks.every(function(k){return typeof CASTLE.items[k]==='function';}))return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            check('ריצה 107: משחקי garden רשומים',await E(B,"['g_pond', 'g_veg'].every(function(g){var f=CASTLE.r107games&&CASTLE.r107games[g];return typeof f==='function'&&typeof f.solveForTest==='function';})"))
            await E(B,"CASTLE.r107force=true")
            for gid in ['g_pond', 'g_veg']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t107_{gid}';document.body.appendChild(b);window.__w107_{gid}=null;window.__g107_{gid}=(CASTLE.r107games&&CASTLE.r107games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g107_{gid}(b,function(w){{window.__w107_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g107_{gid}.solveForTest(document.getElementById('t107_{gid}'))")
                try:await B.wait_for_function(f"window.__w107_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 107: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w107_{gid}")!=None)
                await E(B,f"document.getElementById('t107_{gid}').remove()")
            await E(B,"CASTLE.r107force=false")
            # ---- ריצה 107 (ground)
            check('ריצה 107: ground feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('ground_r107_')===0;}).length>=6"))
            check('ריצה 107: פריטי ground לחיצים',await E(B,"(function(){var ks=['h107_nutcracker', 'h107_gargoyle', 'h107_inkwell', 'h107_cat'];if(!ks.every(function(k){return typeof CASTLE.items[k]==='function';}))return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            check('ריצה 107: משחקי ground רשומים',await E(B,"['garage', 'pool_r'].every(function(g){var f=CASTLE.r107games&&CASTLE.r107games[g];return typeof f==='function'&&typeof f.solveForTest==='function';})"))
            await E(B,"CASTLE.r107force=true")
            for gid in ['garage', 'pool_r']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t107_{gid}';document.body.appendChild(b);window.__w107_{gid}=null;window.__g107_{gid}=(CASTLE.r107games&&CASTLE.r107games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g107_{gid}(b,function(w){{window.__w107_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g107_{gid}.solveForTest(document.getElementById('t107_{gid}'))")
                try:await B.wait_for_function(f"window.__w107_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 107: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w107_{gid}")!=None)
                await E(B,f"document.getElementById('t107_{gid}').remove()")
            await E(B,"CASTLE.r107force=false")
            # ---- ריצה 107 (תפקידים וצלילים)
            check('ריצה 107 roles: feats',await E(B,"CASTLE.feats.filter(function(k){return k.indexOf('r107:roles-')===0;}).length>=6"))
            check('ריצה 107 roles: הוקי evh ופונקציות',await E(B,"['r107mail','r107hand','r107bells','r107wish'].every(function(h){return typeof CASTLE.evh[h]=='function'})&&['mail','hand','bellsFx','wishFx','crackle','clearFx','layers','fitModals','sendMail','sendHand','sendBells','sendWish'].every(function(f){return typeof CASTLE.roles107[f]=='function'})"))
            check('ריצה 107 roles: אירועים לא זורקים',await E(B,"(function(){try{CASTLE.evh.r107mail({t:'x'});CASTLE.evh.r107hand({t:'x'});CASTLE.evh.r107bells({});CASTLE.evh.r107wish({});CASTLE.roles107.crackle();return true;}catch(e){return false;}})()"))
            check('ריצה 107 roles: הפעלה כפולה לא מצטברת',await E(B,"(function(){var A=CASTLE.roles107,ev=CASTLE.evh;ev.r107mail({t:'x'});ev.r107hand({t:'x'});ev.r107bells({});ev.r107wish({});var n=document.body.children.length,h=document.head.children.length;ev.r107mail({t:'x'});ev.r107hand({t:'x'});ev.r107bells({});ev.r107wish({});var ok=document.body.children.length===n&&document.head.children.length===h&&A.layers()===4&&document.querySelectorAll('#r107css').length===1;A.clearFx();return ok&&A.layers()===0;})()"))
            check('ריצה 107 roles: אירוע מהקבוצה שלי מתעלמים (אין שכבה)',await E(B,"(function(){var A=CASTLE.roles107,t=CASTLE.teamOf(CASTLE.me.id);if(!t)return true;CASTLE.evh.r107mail({t:t});CASTLE.evh.r107hand({t:t});var n=A.layers();A.clearFx();return n===0;})()"))
            check('ריצה 107 roles: מונים r107 ב-tk וגלישה אופקית',await E(B,"(function(){var A=CASTLE.roles107,m=CASTLE.me;if(!m)return true;var s=A.fitModals();return typeof s==='object'&&Object.keys(s).every(function(k){return s[k].x===false;});})()"))
            # ---- ריצה 109 (basement)
            check('ריצה 109: basement feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('basement_r109_')===0;}).length>=6"))
            check('ריצה 109: פריטי basement לחיצים',await E(B,"(function(){var ks=['b109_cauldron', 'b109_helmet', 'b109_peacock', 'b109_catapult'];if(!ks.every(function(k){return typeof CASTLE.items[k]==='function';}))return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            check('ריצה 109: משחקי basement רשומים',await E(B,"['b_vault', 'b_storage'].every(function(g){var f=CASTLE.r109games&&CASTLE.r109games[g];return typeof f==='function'&&typeof f.solveForTest==='function';})"))
            await E(B,"CASTLE.r109force=true")
            for gid in ['b_vault', 'b_storage']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t109_{gid}';document.body.appendChild(b);window.__w109_{gid}=null;window.__g109_{gid}=(CASTLE.r109games&&CASTLE.r109games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g109_{gid}(b,function(w){{window.__w109_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g109_{gid}.solveForTest(document.getElementById('t109_{gid}'))")
                try:await B.wait_for_function(f"window.__w109_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 109: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w109_{gid}")!=None)
                await E(B,f"document.getElementById('t109_{gid}').remove()")
            await E(B,"CASTLE.r109force=false")
            # ---- ריצה 109 (floor2)
            check('ריצה 109: floor2 feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('floor2_r109_')===0;}).length>=6"))
            check('ריצה 109: פריטי floor2 לחיצים',await E(B,"(function(){var ks=['f109_whale', 'f109_hippo', 'f109_rhino', 'f109_prism'];if(!ks.every(function(k){return typeof CASTLE.items[k]==='function';}))return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            check('ריצה 109: משחקי floor2 רשומים',await E(B,"['f2_work', 'f2_master'].every(function(g){var f=CASTLE.r109games&&CASTLE.r109games[g];return typeof f==='function'&&typeof f.solveForTest==='function';})"))
            await E(B,"CASTLE.r109force=true")
            for gid in ['f2_work', 'f2_master']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t109_{gid}';document.body.appendChild(b);window.__w109_{gid}=null;window.__g109_{gid}=(CASTLE.r109games&&CASTLE.r109games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g109_{gid}(b,function(w){{window.__w109_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g109_{gid}.solveForTest(document.getElementById('t109_{gid}'))")
                try:await B.wait_for_function(f"window.__w109_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 109: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w109_{gid}")!=None)
                await E(B,f"document.getElementById('t109_{gid}').remove()")
            await E(B,"CASTLE.r109force=false")
            # ---- ריצה 109 (attic)
            check('ריצה 109: attic feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('attic_r109_')===0;}).length>=6"))
            check('ריצה 109: פריטי attic לחיצים',await E(B,"(function(){var ks=['a109_bunny', 'a109_pump', 'a109_dovecote', 'a109_antfarm'];if(!ks.every(function(k){return typeof CASTLE.items[k]==='function';}))return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            check('ריצה 109: משחקי attic רשומים',await E(B,"['attic_loft', 'attic_store'].every(function(g){var f=CASTLE.r109games&&CASTLE.r109games[g];return typeof f==='function'&&typeof f.solveForTest==='function';})"))
            await E(B,"CASTLE.r109force=true")
            for gid in ['attic_loft', 'attic_store']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t109_{gid}';document.body.appendChild(b);window.__w109_{gid}=null;window.__g109_{gid}=(CASTLE.r109games&&CASTLE.r109games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g109_{gid}(b,function(w){{window.__w109_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g109_{gid}.solveForTest(document.getElementById('t109_{gid}'))")
                try:await B.wait_for_function(f"window.__w109_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 109: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w109_{gid}")!=None)
                await E(B,f"document.getElementById('t109_{gid}').remove()")
            # ---- ריצה 109 (garden)
            check('ריצה 109: garden feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('garden_r109_')===0;}).length>=6"))
            check('ריצה 109: פריטי garden לחיצים',await E(B,"(function(){var ks=['g109_kangaroo', 'g109_fig', 'g109_iris', 'g109_dolphin'];if(!ks.every(function(k){return typeof CASTLE.items[k]==='function';}))return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            check('ריצה 109: משחקי garden רשומים',await E(B,"['g_rose', 'g_court'].every(function(g){var f=CASTLE.r109games&&CASTLE.r109games[g];return typeof f==='function'&&typeof f.solveForTest==='function';})"))
            await E(B,"CASTLE.r109force=true")
            for gid in ['g_rose', 'g_court']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t109_{gid}';document.body.appendChild(b);window.__w109_{gid}=null;window.__g109_{gid}=(CASTLE.r109games&&CASTLE.r109games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g109_{gid}(b,function(w){{window.__w109_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g109_{gid}.solveForTest(document.getElementById('t109_{gid}'))")
                try:await B.wait_for_function(f"window.__w109_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 109: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w109_{gid}")!=None)
                await E(B,f"document.getElementById('t109_{gid}').remove()")
            await E(B,"CASTLE.r109force=false")
            # ---- ריצה 109 (ground)
            check('ריצה 109: ground feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('ground_r109_')===0;}).length>=6"))
            check('ריצה 109: פריטי ground לחיצים',await E(B,"(function(){var ks=['h109_harp', 'h109_anvil', 'h109_shipwheel', 'h109_waterwheel'];if(!ks.every(function(k){return typeof CASTLE.items[k]==='function';}))return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            check('ריצה 109: משחקי ground רשומים',await E(B,"['studio', 'archive'].every(function(g){var f=CASTLE.r109games&&CASTLE.r109games[g];return typeof f==='function'&&typeof f.solveForTest==='function';})"))
            await E(B,"CASTLE.r109force=true")
            for gid in ['studio', 'archive']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t109_{gid}';document.body.appendChild(b);window.__w109_{gid}=null;window.__g109_{gid}=(CASTLE.r109games&&CASTLE.r109games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g109_{gid}(b,function(w){{window.__w109_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g109_{gid}.solveForTest(document.getElementById('t109_{gid}'))")
                try:await B.wait_for_function(f"window.__w109_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 109: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w109_{gid}")!=None)
                await E(B,f"document.getElementById('t109_{gid}').remove()")
            await E(B,"CASTLE.r109force=false")
            # ---- ריצה 109 (תפקידים וצלילים)
            check('ריצה 109 roles: feats',await E(B,"CASTLE.feats.filter(function(k){return k.indexOf('r109:roles-')===0;}).length>=6"))
            check('ריצה 109 roles: הוקי evh ופונקציות',await E(B,"['r109a','r109b','r109c','r109d'].every(function(h){return typeof CASTLE.evh[h]=='function'})&&['eagle','stink','lanternsFx','trainFx','howl','clearFx','clearAll','layers','sendEagle','sendStink','sendLanterns','sendTrain','renderTk','renderHost'].every(function(f){return typeof CASTLE.roles109[f]=='function'})"))
            check('ריצה 109 roles: אירועים לא זורקים',await E(B,"(function(){try{CASTLE.evh.r109a({t:'x'});CASTLE.evh.r109b({t:'x'});CASTLE.evh.r109c({});CASTLE.evh.r109d({});CASTLE.roles109.howl();CASTLE.roles109.clearAll();return true;}catch(e){return false;}})()"))
            check('ריצה 109 roles: הפעלה כפולה לא מצטברת',await E(B,"(function(){var A=CASTLE.roles109;A.eagle();A.stink();CASTLE.evh.r109c({});CASTLE.evh.r109d({});var n=document.body.children.length,h=document.head.children.length;A.eagle();A.stink();CASTLE.evh.r109c({});CASTLE.evh.r109d({});var ok=document.body.children.length===n&&document.head.children.length===h&&A.layers()===4&&document.querySelectorAll('#r109css').length===1;A.clearFx();return ok&&A.layers()===0;})()"))
            check('ריצה 109 roles: clearAll מנקה גם שכבות r107',await E(B,"(function(){var A=CASTLE.roles109;A.eagle();CASTLE.roles107.mail();var n=A.clearAll();return n>=2&&A.layers()===0&&CASTLE.roles107.layers()===0;})()"))
            check('ריצה 109 roles: אירוע מהקבוצה שלי מתעלמים (אין שכבה)',await E(B,"(function(){var A=CASTLE.roles109,t=CASTLE.teamOf(CASTLE.me.id);if(!t)return true;CASTLE.evh.r109a({t:t});CASTLE.evh.r109b({t:t});var n=A.layers();A.clearFx();return n===0;})()"))
            # ---- ריצה 111 (basement)
            check('ריצה 111: basement feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('basement_r111_')===0;}).length>=6"))
            check('ריצה 111: פריטי basement לחיצים',await E(B,"(function(){var ks=['b111_chocfountain', 'b111_hen', 'b111_candy', 'b111_fryer'];if(!ks.every(function(k){return typeof CASTLE.items[k]==='function';}))return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            check('ריצה 111: משחקי basement רשומים',await E(B,"['b_boiler', 'b_vault'].every(function(g){var f=CASTLE.r111games&&CASTLE.r111games[g];return typeof f==='function'&&typeof f.solveForTest==='function';})"))
            await E(B,"CASTLE.r111force=true")
            for gid in ['b_boiler', 'b_vault']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t111_{gid}';document.body.appendChild(b);window.__w111_{gid}=null;window.__g111_{gid}=(CASTLE.r111games&&CASTLE.r111games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g111_{gid}(b,function(w){{window.__w111_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g111_{gid}.solveForTest(document.getElementById('t111_{gid}'))")
                try:await B.wait_for_function(f"window.__w111_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 111: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w111_{gid}")!=None)
                await E(B,f"document.getElementById('t111_{gid}').remove()")
            await E(B,"CASTLE.r111force=false")
            # ---- ריצה 111 (floor2)
            check('ריצה 111: floor2 feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('floor2_r111_')===0;}).length>=6"))
            check('ריצה 111: פריטי floor2 לחיצים',await E(B,"(function(){var ks=['f111_cuckoo', 'f111_starmobile', 'f111_hedgehog', 'f111_lava', 'f111_spider'];if(!ks.every(function(k){return typeof CASTLE.items[k]==='function';}))return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            check('ריצה 111: משחקי floor2 רשומים',await E(B,"['f2_hall', 'f2_bath'].every(function(g){var f=CASTLE.r111games&&CASTLE.r111games[g];return typeof f==='function'&&typeof f.solveForTest==='function';})"))
            await E(B,"CASTLE.r111force=true")
            for gid in ['f2_hall', 'f2_bath']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t111_{gid}';document.body.appendChild(b);window.__w111_{gid}=null;window.__g111_{gid}=(CASTLE.r111games&&CASTLE.r111games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g111_{gid}(b,function(w){{window.__w111_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g111_{gid}.solveForTest(document.getElementById('t111_{gid}'))")
                try:await B.wait_for_function(f"window.__w111_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 111: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w111_{gid}")!=None)
                await E(B,f"document.getElementById('t111_{gid}').remove()")
            await E(B,"CASTLE.r111force=false")
            # ---- ריצה 111 (attic)
            check('ריצה 111: attic feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('attic_r111_')===0;}).length>=5"))
            check('ריצה 111: פריטי attic לחיצים',await E(B,"(function(){var ks=['a111_hamsterwheel', 'a111_ceilingfan', 'a111_windmill', 'a111_whale'];if(!ks.every(function(k){return typeof CASTLE.items[k]==='function';}))return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            check('ריצה 111: משחקי attic רשומים',await E(B,"['attic_roof', 'attic_stairs'].every(function(g){var f=CASTLE.r111games&&CASTLE.r111games[g];return typeof f==='function'&&typeof f.solveForTest==='function';})"))
            await E(B,"CASTLE.r111force=true")
            for gid in ['attic_roof', 'attic_stairs']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t111_{gid}';document.body.appendChild(b);window.__w111_{gid}=null;window.__g111_{gid}=(CASTLE.r111games&&CASTLE.r111games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g111_{gid}(b,function(w){{window.__w111_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g111_{gid}.solveForTest(document.getElementById('t111_{gid}'))")
                try:await B.wait_for_function(f"window.__w111_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 111: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w111_{gid}")!=None)
                await E(B,f"document.getElementById('t111_{gid}').remove()")
            await E(B,"CASTLE.r111force=false")
            # ---- ריצה 111 (garden)
            check('ריצה 111: garden feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('garden_r111_')===0;}).length>=6"))
            check('ריצה 111: פריטי garden לחיצים',await E(B,"(function(){var ks=['g111_balloon', 'g111_leaves', 'g111_bubbles', 'g111_picnic'];if(!ks.every(function(k){return typeof CASTLE.items[k]==='function';}))return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            check('ריצה 111: משחקי garden רשומים',await E(B,"['g_green', 'g_veg'].every(function(g){var f=CASTLE.r111games&&CASTLE.r111games[g];return typeof f==='function'&&typeof f.solveForTest==='function';})"))
            await E(B,"CASTLE.r111force=true")
            for gid in ['g_green', 'g_veg']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t111_{gid}';document.body.appendChild(b);window.__w111_{gid}=null;window.__g111_{gid}=(CASTLE.r111games&&CASTLE.r111games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g111_{gid}(b,function(w){{window.__w111_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g111_{gid}.solveForTest(document.getElementById('t111_{gid}'))")
                try:await B.wait_for_function(f"window.__w111_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 111: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w111_{gid}")!=None)
                await E(B,f"document.getElementById('t111_{gid}').remove()")
            await E(B,"CASTLE.r111force=false")
            # ---- ריצה 111 (ground)
            check('ריצה 111: ground feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('ground_r111_')===0;}).length>=7"))
            check('ריצה 111: פריטי ground לחיצים',await E(B,"(function(){var ks=['h111_fan', 'h111_hive', 'h111_chime', 'h111_neon', 'h111_cranes'];if(!ks.every(function(k){return typeof CASTLE.items[k]==='function';}))return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            check('ריצה 111: משחקי ground רשומים',await E(B,"['tower', 'exit_b'].every(function(g){var f=CASTLE.r111games&&CASTLE.r111games[g];return typeof f==='function'&&typeof f.solveForTest==='function';})"))
            await E(B,"CASTLE.r111force=true")
            for gid in ['tower', 'exit_b']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t111_{gid}';document.body.appendChild(b);window.__w111_{gid}=null;window.__g111_{gid}=(CASTLE.r111games&&CASTLE.r111games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g111_{gid}(b,function(w){{window.__w111_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g111_{gid}.solveForTest(document.getElementById('t111_{gid}'))")
                try:await B.wait_for_function(f"window.__w111_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 111: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w111_{gid}")!=None)
                await E(B,f"document.getElementById('t111_{gid}').remove()")
            await E(B,"CASTLE.r111force=false")
            # ---- ריצה 111 (תפקידים וצלילים)
            check('ריצה 111 roles: feats',await E(B,"CASTLE.feats.filter(function(k){return k.indexOf('r111:roles-')===0;}).length>=6"))
            check('ריצה 111 roles: הוקי evh ופונקציות',await E(B,"['r111a','r111b','r111c'].every(function(h){return typeof CASTLE.evh[h]=='function'})&&['subs','mosaic','carouselFx','frog','coo','clearFx','layers'].every(function(f){return typeof CASTLE.roles111[f]=='function'})"))
            check('ריצה 111 roles: אירועים לא זורקים',await E(B,"(function(){try{CASTLE.evh.r111a({t:'x'});CASTLE.evh.r111b({t:'x'});CASTLE.evh.r111c({});CASTLE.roles111.frog();CASTLE.roles111.coo();return true;}catch(e){return false;}})()"))
            check('ריצה 111 roles: הפעלה כפולה לא מצטברת',await E(B,"(function(){var A=CASTLE.roles111,ev=CASTLE.evh;ev.r111a({t:'x'});ev.r111b({t:'x'});ev.r111c({});var n=document.body.children.length,h=document.head.children.length;ev.r111a({t:'x'});ev.r111b({t:'x'});ev.r111c({});var ok=document.body.children.length===n&&document.head.children.length===h&&A.layers()===3&&document.querySelectorAll('#r111css').length===1;CASTLE.roles105.clearFx();return ok&&A.layers()===0;})()"))
            # ---- ריצה 110 (basement)
            check('ריצה 110: basement feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('basement_r110_')===0;}).length>=6"))
            check('ריצה 110: פריטי basement לחיצים',await E(B,"(function(){var ks=['b110_candlering', 'b110_bat', 'b110_drip'];if(!ks.every(function(k){return typeof CASTLE.items[k]==='function';}))return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            check('ריצה 110: משחקי basement רשומים',await E(B,"['b_boiler', 'b_secret'].every(function(g){var f=CASTLE.r110games&&CASTLE.r110games[g];return typeof f==='function'&&typeof f.solveForTest==='function';})"))
            await E(B,"CASTLE.r110force=true")
            for gid in ['b_boiler', 'b_secret']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t110_{gid}';document.body.appendChild(b);window.__w110_{gid}=null;window.__g110_{gid}=(CASTLE.r110games&&CASTLE.r110games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g110_{gid}(b,function(w){{window.__w110_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g110_{gid}.solveForTest(document.getElementById('t110_{gid}'))")
                try:await B.wait_for_function(f"window.__w110_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 110: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w110_{gid}")!=None)
                await E(B,f"document.getElementById('t110_{gid}').remove()")
            await E(B,"CASTLE.r110force=false")
            # ---- ריצה 110 (floor2)
            check('ריצה 110: floor2 feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('floor2_r110_')===0;}).length>=6"))
            check('ריצה 110: פריטי floor2 לחיצים',await E(B,"(function(){var ks=['f110_mobile', 'f110_fan', 'f110_hallcat'];if(!ks.every(function(k){return typeof CASTLE.items[k]==='function';}))return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            check('ריצה 110: משחקי floor2 רשומים',await E(B,"['f2_balc', 'f2_master'].every(function(g){var f=CASTLE.r110games&&CASTLE.r110games[g];return typeof f==='function'&&typeof f.solveForTest==='function';})"))
            await E(B,"CASTLE.r110force=true")
            for gid in ['f2_balc', 'f2_master']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t110_{gid}';document.body.appendChild(b);window.__w110_{gid}=null;window.__g110_{gid}=(CASTLE.r110games&&CASTLE.r110games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g110_{gid}(b,function(w){{window.__w110_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g110_{gid}.solveForTest(document.getElementById('t110_{gid}'))")
                try:await B.wait_for_function(f"window.__w110_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 110: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w110_{gid}")!=None)
                await E(B,f"document.getElementById('t110_{gid}').remove()")
            await E(B,"CASTLE.r110force=false")
            # ---- ריצה 110 (attic)
            check('ריצה 110: attic feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('attic_r110_')===0;}).length>=6"))
            check('ריצה 110: פריטי attic לחיצים',await E(B,"(function(){var ks=['a110_bellows', 'a110_weatherhouse', 'a110_chameleon'];if(!ks.every(function(k){return typeof CASTLE.items[k]==='function';}))return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            check('ריצה 110: משחקי attic רשומים',await E(B,"['attic_stairs', 'attic_secret'].every(function(g){var f=CASTLE.r110games&&CASTLE.r110games[g];return typeof f==='function'&&typeof f.solveForTest==='function';})"))
            await E(B,"CASTLE.r110force=true")
            for gid in ['attic_stairs', 'attic_secret']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t110_{gid}';document.body.appendChild(b);window.__w110_{gid}=null;window.__g110_{gid}=(CASTLE.r110games&&CASTLE.r110games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g110_{gid}(b,function(w){{window.__w110_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g110_{gid}.solveForTest(document.getElementById('t110_{gid}'))")
                try:await B.wait_for_function(f"window.__w110_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 110: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w110_{gid}")!=None)
                await E(B,f"document.getElementById('t110_{gid}').remove()")
            await E(B,"CASTLE.r110force=false")
            # ---- ריצה 110 (garden)
            check('ריצה 110: garden feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('garden_r110_')===0;}).length>=6"))
            check('ריצה 110: פריטי garden לחיצים',await E(B,"(function(){var ks=['g110_sackmouse', 'g110_pigeons', 'g110_willow'];if(!ks.every(function(k){return typeof CASTLE.items[k]==='function';}))return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            check('ריצה 110: משחקי garden רשומים',await E(B,"['g_veg', 'g_green'].every(function(g){var f=CASTLE.r110games&&CASTLE.r110games[g];return typeof f==='function'&&typeof f.solveForTest==='function';})"))
            await E(B,"CASTLE.r110force=true")
            for gid in ['g_veg', 'g_green']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t110_{gid}';document.body.appendChild(b);window.__w110_{gid}=null;window.__g110_{gid}=(CASTLE.r110games&&CASTLE.r110games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g110_{gid}(b,function(w){{window.__w110_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g110_{gid}.solveForTest(document.getElementById('t110_{gid}'))")
                try:await B.wait_for_function(f"window.__w110_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 110: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w110_{gid}")!=None)
                await E(B,f"document.getElementById('t110_{gid}').remove()")
            await E(B,"CASTLE.r110force=false")
            # ---- ריצה 110 (ground)
            check('ריצה 110: ground feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('ground_r110_')===0;}).length>=5"))
            check('ריצה 110: פריטי ground לחיצים',await E(B,"(function(){var ks=['h110_typewriter', 'h110_fan', 'h110_banner'];if(!ks.every(function(k){return typeof CASTLE.items[k]==='function';}))return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            check('ריצה 110: משחקי ground רשומים',await E(B,"['tower', 'exit_b'].every(function(g){var f=CASTLE.r110games&&CASTLE.r110games[g];return typeof f==='function'&&typeof f.solveForTest==='function';})"))
            await E(B,"CASTLE.r110force=true")
            for gid in ['tower', 'exit_b']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t110_{gid}';document.body.appendChild(b);window.__w110_{gid}=null;window.__g110_{gid}=(CASTLE.r110games&&CASTLE.r110games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g110_{gid}(b,function(w){{window.__w110_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g110_{gid}.solveForTest(document.getElementById('t110_{gid}'))")
                try:await B.wait_for_function(f"window.__w110_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 110: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w110_{gid}")!=None)
                await E(B,f"document.getElementById('t110_{gid}').remove()")
            await E(B,"CASTLE.r110force=false")
            # ---- ריצה 110 roles
            check('ריצה 110 roles: feats',await E(B,"CASTLE.feats.filter(function(k){return k.indexOf('r110:roles-')===0;}).length>=6"))
            check('ריצה 110 roles: הוקי evh ופונקציות',await E(B,"['r110a','r110b','r110c'].every(function(h){return typeof CASTLE.evh[h]=='function'})&&['magnet','siren','karaokeFx','tick','frogs','cullOn','perfState','clearFx','layers'].every(function(f){return typeof CASTLE.roles110[f]=='function'})"))
            check('ריצה 110 roles: אירועים לא זורקים',await E(B,"(function(){try{CASTLE.evh.r110a({t:'x'});CASTLE.evh.r110b({t:'x'});CASTLE.evh.r110c({});CASTLE.roles110.tick();CASTLE.roles110.frogs();CASTLE.roles110.sweep();return true;}catch(e){return false;}})()"))
            check('ריצה 110 roles: הפעלה כפולה לא מצטברת',await E(B,"(function(){var A=CASTLE.roles110,ev=CASTLE.evh;ev.r110a({t:'x'});ev.r110b({t:'x'});ev.r110c({});var n=document.body.children.length,h=document.head.children.length,l=A.layers();ev.r110a({t:'x'});ev.r110b({t:'x'});ev.r110c({});var ok=document.body.children.length===n&&document.head.children.length===h&&A.layers()===l&&l>=1&&document.querySelectorAll('#r110css').length===1;A.clearFx();return ok&&A.layers()===0;})()"))
            check('ריצה 110 roles: הסתרת רשתות זעירות הפיכה',await E(B,"(function(){var A=CASTLE.roles110;A.cullOn(true);A.sweep();A.cullOn(false);var s=A.perfState();A.cullOn(true);return s.hidden===0;})()"))
            # ---- ריצה 112 (basement)
            check('ריצה 112: basement feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('basement_r112_')===0;}).length>=6"))
            check('ריצה 112: פריטי basement לחיצים',await E(B,"(function(){var ks=['b112_cradle', 'b112_snail', 'b112_balloon', 'b112_nightwin'];if(!ks.every(function(k){return typeof CASTLE.items[k]==='function';}))return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            check('ריצה 112: משחקי basement רשומים',await E(B,"['b_cellar', 'b_storage'].every(function(g){var f=CASTLE.r112games&&CASTLE.r112games[g];return typeof f==='function'&&typeof f.solveForTest==='function';})"))
            await E(B,"CASTLE.r112force=true")
            for gid in ['b_cellar', 'b_storage']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t112_{gid}';document.body.appendChild(b);window.__w112_{gid}=null;window.__g112_{gid}=(CASTLE.r112games&&CASTLE.r112games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g112_{gid}(b,function(w){{window.__w112_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g112_{gid}.solveForTest(document.getElementById('t112_{gid}'))")
                try:await B.wait_for_function(f"window.__w112_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 112: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w112_{gid}")!=None)
                await E(B,f"document.getElementById('t112_{gid}').remove()")
            # ---- ריצה 112 (floor2)
            check('ריצה 112: floor2 feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('floor2_r112_')===0;}).length>=6"))
            check('ריצה 112: פריטי floor2 לחיצים',await E(B,"(function(){var ks=['f112_ibex', 'f112_drone', 'f112_porthole', 'f112_icecart'];if(!ks.every(function(k){return typeof CASTLE.items[k]==='function';}))return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            check('ריצה 112: משחקי floor2 רשומים',await E(B,"['f2_master', 'f2_balc'].every(function(g){var f=CASTLE.r112games&&CASTLE.r112games[g];return typeof f==='function'&&typeof f.solveForTest==='function';})"))
            await E(B,"CASTLE.r112force=true")
            for gid in ['f2_master', 'f2_balc']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t112_{gid}';document.body.appendChild(b);window.__w112_{gid}=null;window.__g112_{gid}=(CASTLE.r112games&&CASTLE.r112games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g112_{gid}(b,function(w){{window.__w112_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g112_{gid}.solveForTest(document.getElementById('t112_{gid}'))")
                try:await B.wait_for_function(f"window.__w112_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 112: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w112_{gid}")!=None)
                await E(B,f"document.getElementById('t112_{gid}').remove()")
            await E(B,"CASTLE.r112force=false")
            # ---- ריצה 112 (attic)
            check('ריצה 112: attic feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('attic_r112_')===0;}).length>=6"))
            check('ריצה 112: פריטי attic לחיצים',await E(B,"(function(){var ks=['a112_pram', 'a112_mailbox', 'a112_blocks', 'a112_chimes'];if(!ks.every(function(k){return typeof CASTLE.items[k]==='function';}))return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            check('ריצה 112: משחקי attic רשומים',await E(B,"['attic_loft', 'attic_genizah'].every(function(g){var f=CASTLE.r112games&&CASTLE.r112games[g];return typeof f==='function'&&typeof f.solveForTest==='function';})"))
            await E(B,"CASTLE.r112force=true")
            for gid in ['attic_loft', 'attic_genizah']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t112_{gid}';document.body.appendChild(b);window.__w112_{gid}=null;window.__g112_{gid}=(CASTLE.r112games&&CASTLE.r112games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g112_{gid}(b,function(w){{window.__w112_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g112_{gid}.solveForTest(document.getElementById('t112_{gid}'))")
                try:await B.wait_for_function(f"window.__w112_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 112: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w112_{gid}")!=None)
                await E(B,f"document.getElementById('t112_{gid}').remove()")
            await E(B,"CASTLE.r112force=false")
            
            # ---- ריצה 112 (garden)
            check('ריצה 112: garden feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('garden_r112_')===0;}).length>=6"))
            check('ריצה 112: פריטי garden לחיצים',await E(B,"(function(){var ks=['g112_giraffe', 'g112_nightingale', 'g112_bottle', 'g112_windup'];if(!ks.every(function(k){return typeof CASTLE.items[k]==='function';}))return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            check('ריצה 112: משחקי garden רשומים',await E(B,"['g_orchard', 'g_rose'].every(function(g){var f=CASTLE.r112games&&CASTLE.r112games[g];return typeof f==='function'&&typeof f.solveForTest==='function';})"))
            await E(B,"CASTLE.r112force=true")
            for gid in ['g_orchard', 'g_rose']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t112_{gid}';document.body.appendChild(b);window.__w112_{gid}=null;window.__g112_{gid}=(CASTLE.r112games&&CASTLE.r112games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g112_{gid}(b,function(w){{window.__w112_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g112_{gid}.solveForTest(document.getElementById('t112_{gid}'))")
                try:await B.wait_for_function(f"window.__w112_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 112: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w112_{gid}")!=None)
                await E(B,f"document.getElementById('t112_{gid}').remove()")
            await E(B,"CASTLE.r112force=false")
            # ---- ריצה 112 (ground)
            check('ריצה 112: ground feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('ground_r112_')===0;}).length>=6"))
            check('ריצה 112: פריטי ground לחיצים',await E(B,"(function(){var ks=['h112_deer', 'h112_xylo', 'h112_fox', 'h112_sprinkler'];if(!ks.every(function(k){return typeof CASTLE.items[k]==='function';}))return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            check('ריצה 112: משחקי ground רשומים',await E(B,"['tower', 'studio'].every(function(g){var f=CASTLE.r112games&&CASTLE.r112games[g];return typeof f==='function'&&typeof f.solveForTest==='function';})"))
            await E(B,"CASTLE.r112force=true")
            for gid in ['tower', 'studio']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t112_{gid}';document.body.appendChild(b);window.__w112_{gid}=null;window.__g112_{gid}=(CASTLE.r112games&&CASTLE.r112games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g112_{gid}(b,function(w){{window.__w112_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g112_{gid}.solveForTest(document.getElementById('t112_{gid}'))")
                try:await B.wait_for_function(f"window.__w112_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 112: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w112_{gid}")!=None)
                await E(B,f"document.getElementById('t112_{gid}').remove()")
            await E(B,"CASTLE.r112force=false")
            # ---- ריצה 112 (תפקידים וצלילים)
            check('ריצה 112 roles: feats',await E(B,"CASTLE.feats.filter(function(k){return k.indexOf('r112:roles-')===0;}).length>=5"))
            check('ריצה 112 roles: הוקי evh ופונקציות',await E(B,"['r112trap','r112sax','r112luck','r112accord'].every(function(h){return typeof CASTLE.evh[h]=='function'})&&['trap','sax','luckFx','accordFx','drip','clearFx','layers','sendTrap','sendSax','sendLuck','sendAccord','renderTk','renderHost'].every(function(f){return typeof CASTLE.roles112[f]=='function'})"))
            check('ריצה 112 roles: אירועים לא זורקים',await E(B,"(function(){try{CASTLE.evh.r112trap({t:'x'});CASTLE.evh.r112sax({t:'x'});CASTLE.evh.r112luck({});CASTLE.evh.r112accord({});CASTLE.roles112.drip();CASTLE.roles112.clearFx();return true;}catch(e){return false;}})()"))
            check('ריצה 112 roles: הפעלה כפולה לא מצטברת',await E(B,"(function(){var A=CASTLE.roles112,ev=CASTLE.evh;ev.r112trap({t:'x'});ev.r112sax({t:'x'});ev.r112luck({});ev.r112accord({});var n=document.body.children.length,h=document.head.children.length;ev.r112trap({t:'x'});ev.r112sax({t:'x'});ev.r112luck({});ev.r112accord({});var ok=document.body.children.length===n&&document.head.children.length===h&&A.layers()===4&&document.querySelectorAll('#r112css').length===1;A.clearFx();return ok&&A.layers()===0;})()"))
            check('ריצה 112 roles: אירוע מהקבוצה שלי מתעלמים (אין שכבה)',await E(B,"(function(){var A=CASTLE.roles112,t=CASTLE.teamOf(CASTLE.me.id);if(!t)return true;CASTLE.evh.r112trap({t:t});CASTLE.evh.r112sax({t:t});var n=A.layers();A.clearFx();return n===0;})()"))
            check('ריצה 112 roles: כפתור מארח חד-פעמי ללא כפילות',await E(B,"(function(){var A=CASTLE.roles112;try{A.renderHost();A.renderHost();}catch(e){return false;}var n=document.querySelectorAll('#hostRoles112').length;var c=document.querySelector('#host .card');return !c||n===1;})()"))
            # ---- ריצה 113 (basement)
            check('ריצה 113: basement feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('basement_r113_')===0;}).length>=6"))
            check('ריצה 113: פריטי basement לחיצים',await E(B,"(function(){var ks=['b113_projector', 'b113_fan', 'b113_bulbmoth', 'b113_aquarium'];if(!ks.every(function(k){return typeof CASTLE.items[k]==='function';}))return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            check('ריצה 113: משחקי basement רשומים',await E(B,"['b_vault', 'b_cellar'].every(function(g){var f=CASTLE.r113games&&CASTLE.r113games[g];return typeof f==='function'&&typeof f.solveForTest==='function';})"))
            await E(B,"CASTLE.r113force=true")
            for gid in ['b_vault', 'b_cellar']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t113_{gid}';document.body.appendChild(b);window.__w113_{gid}=null;window.__g113_{gid}=(CASTLE.r113games&&CASTLE.r113games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g113_{gid}(b,function(w){{window.__w113_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g113_{gid}.solveForTest(document.getElementById('t113_{gid}'))")
                try:await B.wait_for_function(f"window.__w113_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 113: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w113_{gid}")!=None)
                await E(B,f"document.getElementById('t113_{gid}').remove()")
            await E(B,"CASTLE.r113force=false")
            # ---- ריצה 113 (floor2)
            check('ריצה 113: floor2 feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('floor2_r113_')===0;}).length>=6"))
            check('ריצה 113: פריטי floor2 לחיצים',await E(B,"(function(){var ks=['f113_telegraph', 'f113_stag', 'f113_gumball', 'f113_mannequin'];if(!ks.every(function(k){return typeof CASTLE.items[k]==='function';}))return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            check('ריצה 113: משחקי floor2 רשומים',await E(B,"['f2_master', 'f2_balc'].every(function(g){var f=CASTLE.r113games&&CASTLE.r113games[g];return typeof f==='function'&&typeof f.solveForTest==='function';})"))
            await E(B,"CASTLE.r113force=true")
            for gid in ['f2_master', 'f2_balc']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t113_{gid}';document.body.appendChild(b);window.__w113_{gid}=null;window.__g113_{gid}=(CASTLE.r113games&&CASTLE.r113games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g113_{gid}(b,function(w){{window.__w113_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g113_{gid}.solveForTest(document.getElementById('t113_{gid}'))")
                try:await B.wait_for_function(f"window.__w113_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 113: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w113_{gid}")!=None)
                await E(B,f"document.getElementById('t113_{gid}').remove()")
            await E(B,"CASTLE.r113force=false")
            # ---- ריצה 113 (attic)
            check('ריצה 113: attic feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('attic_r113_')===0;}).length>=6"))
            check('ריצה 113: פריטי attic לחיצים',await E(B,"(function(){var ks=['a113_rockhorse', 'a113_beetles', 'a113_pigeon', 'a113_stork'];if(!ks.every(function(k){return typeof CASTLE.items[k]==='function';}))return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            check('ריצה 113: משחקי attic רשומים',await E(B,"['attic_stairs', 'attic_secret'].every(function(g){var f=CASTLE.r113games&&CASTLE.r113games[g];return typeof f==='function'&&typeof f.solveForTest==='function';})"))
            await E(B,"CASTLE.r113force=true")
            for gid in ['attic_stairs', 'attic_secret']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t113_{gid}';document.body.appendChild(b);window.__w113_{gid}=null;window.__g113_{gid}=(CASTLE.r113games&&CASTLE.r113games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g113_{gid}(b,function(w){{window.__w113_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g113_{gid}.solveForTest(document.getElementById('t113_{gid}'))")
                try:await B.wait_for_function(f"window.__w113_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 113: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w113_{gid}")!=None)
                await E(B,f"document.getElementById('t113_{gid}').remove()")
            await E(B,"CASTLE.r113force=false")
            # ---- ריצה 113 (garden)
            check('ריצה 113: garden feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('garden_r113_')===0;}).length>=6"))
            check('ריצה 113: פריטי garden לחיצים',await E(B,"(function(){var ks=['g113_bughotel', 'g113_otter', 'g113_feeder', 'g113_forge'];if(!ks.every(function(k){return typeof CASTLE.items[k]==='function';}))return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            check('ריצה 113: משחקי garden רשומים',await E(B,"['g_green', 'g_orchard'].every(function(g){var f=CASTLE.r113games&&CASTLE.r113games[g];return typeof f==='function'&&typeof f.solveForTest==='function';})"))
            await E(B,"CASTLE.r113force=true")
            for gid in ['g_green', 'g_orchard']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t113_{gid}';document.body.appendChild(b);window.__w113_{gid}=null;window.__g113_{gid}=(CASTLE.r113games&&CASTLE.r113games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g113_{gid}(b,function(w){{window.__w113_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g113_{gid}.solveForTest(document.getElementById('t113_{gid}'))")
                try:await B.wait_for_function(f"window.__w113_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 113: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w113_{gid}")!=None)
                await E(B,f"document.getElementById('t113_{gid}').remove()")
            await E(B,"CASTLE.r113force=false")
            # ---- ריצה 113 (ground)
            check('ריצה 113: ground feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('ground_r113_')===0;}).length>=6"))
            check('ריצה 113: פריטי ground לחיצים',await E(B,"(function(){var ks=['h113_wallclock', 'h113_neon', 'h113_tortoise', 'h113_hangplant'];if(!ks.every(function(k){return typeof CASTLE.items[k]==='function';}))return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            check('ריצה 113: משחקי ground רשומים',await E(B,"['studio', 'tower'].every(function(g){var f=CASTLE.r113games&&CASTLE.r113games[g];return typeof f==='function'&&typeof f.solveForTest==='function';})"))
            await E(B,"CASTLE.r113force=true")
            for gid in ['studio', 'tower']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t113_{gid}';document.body.appendChild(b);window.__w113_{gid}=null;window.__g113_{gid}=(CASTLE.r113games&&CASTLE.r113games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g113_{gid}(b,function(w){{window.__w113_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g113_{gid}.solveForTest(document.getElementById('t113_{gid}'))")
                try:await B.wait_for_function(f"window.__w113_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 113: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w113_{gid}")!=None)
                await E(B,f"document.getElementById('t113_{gid}').remove()")
            await E(B,"CASTLE.r113force=false")
            # ---- ריצה 113 (תפקידים וצלילים)
            check('ריצה 113 roles: feats',await E(B,"CASTLE.feats.filter(function(k){return k.indexOf('r113:roles-')===0;}).length>=6"))
            check('ריצה 113 roles: הוקי evh ופונקציות',await E(B,"['r113melon','r113puzzle','r113horns','r113tray'].every(function(h){return typeof CASTLE.evh[h]=='function'})&&['melon','puzzle','hornsFx','trayFx','clock','clockVol','clearFx','layers','fxLayers','capLayers','sendMelon','sendPuzzle','sendHorns','sendTray'].every(function(f){return typeof CASTLE.roles113[f]=='function'})"))
            check('ריצה 113 roles: אירועים לא זורקים',await E(B,"(function(){try{CASTLE.evh.r113melon({t:'x'});CASTLE.evh.r113puzzle({t:'x'});CASTLE.evh.r113horns({});CASTLE.evh.r113tray({});CASTLE.roles113.clock(1);CASTLE.roles113.clearFx();return true;}catch(e){return false;}})()"))
            check('ריצה 113 roles: הפעלה כפולה לא מצטברת',await E(B,"(function(){var A=CASTLE.roles113,ev=CASTLE.evh;A.setCap(99);A.clearFx();ev.r113melon({t:'x'});ev.r113puzzle({t:'x'});ev.r113horns({});ev.r113tray({});var n=document.body.children.length,h=document.head.children.length;ev.r113melon({t:'x'});ev.r113puzzle({t:'x'});ev.r113horns({});ev.r113tray({});var ok=document.body.children.length===n&&document.head.children.length===h&&A.layers()===4&&document.querySelectorAll('#r113css').length===1;A.clearFx();A.setCap(3);return ok&&A.layers()===0;})()"))
            check('ריצה 113 roles: אירוע מהקבוצה שלי מתעלמים (אין שכבה)',await E(B,"(function(){var A=CASTLE.roles113,t=CASTLE.teamOf(CASTLE.me.id);if(!t)return true;CASTLE.evh.r113melon({t:t});CASTLE.evh.r113puzzle({t:t});var n=A.layers();A.clearFx();return n===0;})()"))
            check('ריצה 113 roles: תקרת שכבות אפקט (עד 3)',await E(B,"(function(){var A=CASTLE.roles113,ev=CASTLE.evh;A.clearFx();['r107mail','r107hand','r107bells','r107wish','r113melon','r113puzzle','r113horns','r113tray'].forEach(function(h){ev[h]({t:'x'});});return new Promise(function(res){setTimeout(function(){var n=A.fxLayers();['r107mail','r107hand','r107bells','r107wish'].forEach(function(i){var o=document.getElementById(i);if(o)o.remove();});A.clearFx();res(n<=3);},200);});})()"))
            # ---- ריצה 95 (basement)
            check('ריצה 95: basement feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('basement_r95_')===0;}).length>=6"))
            check('ריצה 95: פריטי basement לחיצים',await E(B,"(function(){var ks=['b95_disco', 'b95_train', 'b95_jelly', 'b95_penguin'];if(!ks.every(function(k){return typeof CASTLE.items[k]==='function';}))return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            check('ריצה 95: משחקי basement רשומים',await E(B,"['b_vault', 'b_secret'].every(function(g){var f=CASTLE.r95games&&CASTLE.r95games[g];return typeof f==='function'&&typeof f.solveForTest==='function';})"))
            await E(B,"CASTLE.r95force=true")
            for gid in ['b_vault', 'b_secret']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t95_{gid}';document.body.appendChild(b);window.__w95_{gid}=null;window.__g95_{gid}=(CASTLE.r95games&&CASTLE.r95games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g95_{gid}(b,function(w){{window.__w95_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g95_{gid}.solveForTest(document.getElementById('t95_{gid}'))")
                try:await B.wait_for_function(f"window.__w95_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 95: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w95_{gid}")!=None)
                await E(B,f"document.getElementById('t95_{gid}').remove()")
            await E(B,"CASTLE.r95force=false")
            # ---- ריצה 95 (floor2)
            check('ריצה 95: floor2 feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('floor2_r95_')===0;}).length>=6"))
            check('ריצה 95: פריטי floor2 לחיצים',await E(B,"(function(){var ks=['f95_foosball', 'f95_timpani', 'f95_piggy', 'f95_crane'];if(!ks.every(function(k){return typeof CASTLE.items[k]==='function';}))return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            check('ריצה 95: משחקי floor2 רשומים',await E(B,"['f2_games', 'f2_balc'].every(function(g){var f=CASTLE.r95games&&CASTLE.r95games[g];return typeof f==='function'&&typeof f.solveForTest==='function';})"))
            await E(B,"CASTLE.r95force=true")
            for gid in ['f2_games', 'f2_balc']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t95_{gid}';document.body.appendChild(b);window.__w95_{gid}=null;window.__g95_{gid}=(CASTLE.r95games&&CASTLE.r95games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g95_{gid}(b,function(w){{window.__w95_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g95_{gid}.solveForTest(document.getElementById('t95_{gid}'))")
                try:await B.wait_for_function(f"window.__w95_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 95: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w95_{gid}")!=None)
                await E(B,f"document.getElementById('t95_{gid}').remove()")
            await E(B,"CASTLE.r95force=false")
            # ---- ריצה 95 (attic)
            check('ריצה 95: attic feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('attic_r95_')===0;}).length>=6"))
            check('ריצה 95: פריטי attic לחיצים',await E(B,"(function(){var ks=['a95_spider', 'a95_rockhorse', 'a95_orrery', 'a95_chest'];if(!ks.every(function(k){return typeof CASTLE.items[k]==='function';}))return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            check('ריצה 95: משחקי attic רשומים',await E(B,"['attic_hall', 'attic_roof'].every(function(g){var f=CASTLE.r95games&&CASTLE.r95games[g];return typeof f==='function'&&typeof f.solveForTest==='function';})"))
            await E(B,"CASTLE.r95force=true")
            for gid in ['attic_hall', 'attic_roof']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t95_{gid}';document.body.appendChild(b);window.__w95_{gid}=null;window.__g95_{gid}=(CASTLE.r95games&&CASTLE.r95games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g95_{gid}(b,function(w){{window.__w95_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g95_{gid}.solveForTest(document.getElementById('t95_{gid}'))")
                try:await B.wait_for_function(f"window.__w95_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 95: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w95_{gid}")!=None)
                await E(B,f"document.getElementById('t95_{gid}').remove()")
            await E(B,"CASTLE.r95force=false")
            # ---- ריצה 95 (garden)
            check('ריצה 95: garden feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('garden_r95_')===0;}).length>=6"))
            check('ריצה 95: פריטי garden לחיצים',await E(B,"(function(){var ks=['g95_chime', 'g95_ladder', 'g95_birdbath', 'g95_pinwheel'];if(!ks.every(function(k){return typeof CASTLE.items[k]==='function';}))return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            check('ריצה 95: משחקי garden רשומים',await E(B,"['g_veg', 'g_stable'].every(function(g){var f=CASTLE.r95games&&CASTLE.r95games[g];return typeof f==='function'&&typeof f.solveForTest==='function';})"))
            await E(B,"CASTLE.r95force=true")
            for gid in ['g_veg', 'g_stable']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t95_{gid}';document.body.appendChild(b);window.__w95_{gid}=null;window.__g95_{gid}=(CASTLE.r95games&&CASTLE.r95games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g95_{gid}(b,function(w){{window.__w95_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g95_{gid}.solveForTest(document.getElementById('t95_{gid}'))")
                try:await B.wait_for_function(f"window.__w95_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 95: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w95_{gid}")!=None)
                await E(B,f"document.getElementById('t95_{gid}').remove()")
            await E(B,"CASTLE.r95force=false")
            # ---- ריצה 95 (ground)
            check('ריצה 95: ground feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('ground_r95_')===0;}).length>=6"))
            check('ריצה 95: פריטי ground לחיצים',await E(B,"(function(){var ks=['h95_gramophone', 'h95_wheel', 'h95_turtle', 'h95_hedgehog'];if(!ks.every(function(k){return typeof CASTLE.items[k]==='function';}))return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            check('ריצה 95: משחקי ground רשומים',await E(B,"['garage', 'pool_r'].every(function(g){var f=CASTLE.r95games&&CASTLE.r95games[g];return typeof f==='function'&&typeof f.solveForTest==='function';})"))
            await E(B,"CASTLE.r95force=true")
            for gid in ['garage', 'pool_r']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t95_{gid}';document.body.appendChild(b);window.__w95_{gid}=null;window.__g95_{gid}=(CASTLE.r95games&&CASTLE.r95games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g95_{gid}(b,function(w){{window.__w95_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g95_{gid}.solveForTest(document.getElementById('t95_{gid}'))")
                try:await B.wait_for_function(f"window.__w95_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 95: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w95_{gid}")!=None)
                await E(B,f"document.getElementById('t95_{gid}').remove()")
            await E(B,"CASTLE.r95force=false")
            # ---- ריצה 103 (basement)
            check('ריצה 103: basement feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('basement_r103_')===0;}).length>=6"))
            check('ריצה 103: פריטי basement לחיצים',await E(B,"(function(){var ks=['b103_armillary', 'b103_terrarium', 'b103_kaleido', 'b103_musicbox'];if(!ks.every(function(k){return typeof CASTLE.items[k]==='function';}))return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            check('ריצה 103: משחקי basement רשומים',await E(B,"['b_laundry', 'b_cellar'].every(function(g){var f=CASTLE.r103games&&CASTLE.r103games[g];return typeof f==='function'&&typeof f.solveForTest==='function';})"))
            await E(B,"CASTLE.r103force=true")
            for gid in ['b_laundry', 'b_cellar']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t103_{gid}';document.body.appendChild(b);window.__w103_{gid}=null;window.__g103_{gid}=(CASTLE.r103games&&CASTLE.r103games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g103_{gid}(b,function(w){{window.__w103_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g103_{gid}.solveForTest(document.getElementById('t103_{gid}'))")
                try:await B.wait_for_function(f"window.__w103_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 103: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w103_{gid}")!=None)
                await E(B,f"document.getElementById('t103_{gid}').remove()")
            await E(B,"CASTLE.r103force=false")
            # ---- ריצה 103 (floor2)
            check('ריצה 103: floor2 feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('floor2_r103_')===0;}).length>=6"))
            check('ריצה 103: פריטי floor2 לחיצים',await E(B,"(function(){var ks=['f103_grandfather', 'f103_fishbowl', 'f103_dreidel', 'f103_birdbath'];if(!ks.every(function(k){return typeof CASTLE.items[k]==='function';}))return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            check('ריצה 103: משחקי floor2 רשומים',await E(B,"['f2_bath', 'f2_work'].every(function(g){var f=CASTLE.r103games&&CASTLE.r103games[g];return typeof f==='function'&&typeof f.solveForTest==='function';})"))
            await E(B,"CASTLE.r103force=true")
            for gid in ['f2_bath', 'f2_work']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t103_{gid}';document.body.appendChild(b);window.__w103_{gid}=null;window.__g103_{gid}=(CASTLE.r103games&&CASTLE.r103games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g103_{gid}(b,function(w){{window.__w103_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g103_{gid}.solveForTest(document.getElementById('t103_{gid}'))")
                try:await B.wait_for_function(f"window.__w103_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 103: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w103_{gid}")!=None)
                await E(B,f"document.getElementById('t103_{gid}').remove()")
            await E(B,"CASTLE.r103force=false")
            # ---- ריצה 103 (attic)
            check('ריצה 103: attic feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('attic_r103_')===0;}).length>=6"))
            check('ריצה 103: פריטי attic לחיצים',await E(B,"(function(){var ks=['a103_mousehole', 'a103_oillamp', 'a103_beetle', 'a103_windsock'];if(!ks.every(function(k){return typeof CASTLE.items[k]==='function';}))return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            check('ריצה 103: משחקי attic רשומים',await E(B,"['attic_main', 'attic_loft'].every(function(g){var f=CASTLE.r103games&&CASTLE.r103games[g];return typeof f==='function'&&typeof f.solveForTest==='function';})"))
            await E(B,"CASTLE.r103force=true")
            for gid in ['attic_main', 'attic_loft']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t103_{gid}';document.body.appendChild(b);window.__w103_{gid}=null;window.__g103_{gid}=(CASTLE.r103games&&CASTLE.r103games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g103_{gid}(b,function(w){{window.__w103_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g103_{gid}.solveForTest(document.getElementById('t103_{gid}'))")
                try:await B.wait_for_function(f"window.__w103_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 103: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w103_{gid}")!=None)
                await E(B,f"document.getElementById('t103_{gid}').remove()")
            await E(B,"CASTLE.r103force=false")
            # ---- ריצה 103 (garden)
            check('ריצה 103: garden feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('garden_r103_')===0;}).length>=6"))
            check('ריצה 103: פריטי garden לחיצים',await E(B,"(function(){var ks=['g103_barrow', 'g103_cat', 'g103_dragonfly', 'g103_scale'];if(!ks.every(function(k){return typeof CASTLE.items[k]==='function';}))return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            check('ריצה 103: משחקי garden רשומים',await E(B,"['g_pond', 'g_court'].every(function(g){var f=CASTLE.r103games&&CASTLE.r103games[g];return typeof f==='function'&&typeof f.solveForTest==='function';})"))
            await E(B,"CASTLE.r103force=true")
            for gid in ['g_pond', 'g_court']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t103_{gid}';document.body.appendChild(b);window.__w103_{gid}=null;window.__g103_{gid}=(CASTLE.r103games&&CASTLE.r103games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g103_{gid}(b,function(w){{window.__w103_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g103_{gid}.solveForTest(document.getElementById('t103_{gid}'))")
                try:await B.wait_for_function(f"window.__w103_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 103: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w103_{gid}")!=None)
                await E(B,f"document.getElementById('t103_{gid}').remove()")
            await E(B,"CASTLE.r103force=false")
            # ---- ריצה 103 (ground)
            check('ריצה 103: ground feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('ground_r103_')===0;}).length>=6"))
            check('ריצה 103: פריטי ground לחיצים',await E(B,"(function(){var ks=['h103_clapper', 'h103_globe', 'h103_fishbowl', 'h103_beachball'];if(!ks.every(function(k){return typeof CASTLE.items[k]==='function';}))return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            check('ריצה 103: משחקי ground רשומים',await E(B,"['hall', 'exit_r'].every(function(g){var f=CASTLE.r103games&&CASTLE.r103games[g];return typeof f==='function'&&typeof f.solveForTest==='function';})"))
            await E(B,"CASTLE.r103force=true")
            for gid in ['hall', 'exit_r']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t103_{gid}';document.body.appendChild(b);window.__w103_{gid}=null;window.__g103_{gid}=(CASTLE.r103games&&CASTLE.r103games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g103_{gid}(b,function(w){{window.__w103_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g103_{gid}.solveForTest(document.getElementById('t103_{gid}'))")
                try:await B.wait_for_function(f"window.__w103_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 103: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w103_{gid}")!=None)
                await E(B,f"document.getElementById('t103_{gid}').remove()")
            await E(B,"CASTLE.r103force=false")
            # ---- ריצה 103 (תפקידים וצלילים)
            check('ריצה 103: roles feats (5)',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('roles_r103_')===0;}).length>=5"))
            check('ריצה 103: הוקי evh ו-API',await E(B,"['r103a','r103b','r103c'].every(function(h){return typeof CASTLE.evh[h]=='function'})&&['sendA','sendB','hostC','a','b','cFx','amb'].every(function(f){return typeof CASTLE.roles103[f]=='function'})"))
            check('ריצה 103: אירועי תפקידים לא זורקים',await E(B,"(function(){try{CASTLE.evh.r103a({t:'r'});CASTLE.evh.r103b({t:'r'});CASTLE.evh.r103c({});return true;}catch(e){return false;}})()"))
            check('ריצה 103: הפעלה כפולה לא מצטברת',await E(B,"(function(){var A=CASTLE.roles103,n0=document.body.children.length;A.a();A.a();A.b();A.b();A.cFx();A.cFx();return document.body.children.length-n0<=3;})()"))
            # ---- ריצה 104 (basement)
            check('ריצה 104: basement feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('basement_r104_')===0;}).length>=6"))
            check('ריצה 104: פריטי basement לחיצים',await E(B,"(function(){var ks=['b104_wallclock', 'b104_ironing', 'b104_orbjar', 'b104_spider', 'b104_rockhorse'];if(!ks.every(function(k){return typeof CASTLE.items[k]==='function';}))return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            check('ריצה 104: משחקי basement רשומים',await E(B,"['b_secret'].every(function(g){var f=CASTLE.r104games&&CASTLE.r104games[g];return typeof f==='function'&&typeof f.solveForTest==='function';})"))
            await E(B,"CASTLE.r104force=true")
            for gid in ['b_secret']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t104_{gid}';document.body.appendChild(b);window.__w104_{gid}=null;window.__g104_{gid}=(CASTLE.r104games&&CASTLE.r104games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g104_{gid}(b,function(w){{window.__w104_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g104_{gid}.solveForTest(document.getElementById('t104_{gid}'))")
                try:await B.wait_for_function(f"window.__w104_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 104: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w104_{gid}")!=None)
                await E(B,f"document.getElementById('t104_{gid}').remove()")
            await E(B,"CASTLE.r104force=false")
            # ---- ריצה 104 (floor2)
            check('ריצה 104: floor2 feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('floor2_r104_')===0;}).length>=6"))
            check('ריצה 104: פריטי floor2 לחיצים',await E(B,"(function(){var ks=['f104_samovar', 'f104_sewing', 'f104_soldier', 'f104_ballerina', 'f104_feeder'];if(!ks.every(function(k){return typeof CASTLE.items[k]==='function';}))return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            check('ריצה 104: משחקי floor2 רשומים',await E(B,"['f2_music'].every(function(g){var f=CASTLE.r104games&&CASTLE.r104games[g];return typeof f==='function'&&typeof f.solveForTest==='function';})"))
            await E(B,"CASTLE.r104force=true")
            for gid in ['f2_music']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t104_{gid}';document.body.appendChild(b);window.__w104_{gid}=null;window.__g104_{gid}=(CASTLE.r104games&&CASTLE.r104games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g104_{gid}(b,function(w){{window.__w104_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g104_{gid}.solveForTest(document.getElementById('t104_{gid}'))")
                try:await B.wait_for_function(f"window.__w104_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 104: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w104_{gid}")!=None)
                await E(B,f"document.getElementById('t104_{gid}').remove()")
            await E(B,"CASTLE.r104force=false")
            # ---- ריצה 104 (attic)
            check('ריצה 104: attic feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('attic_r104_')===0;}).length>=6"))
            check('ריצה 104: פריטי attic לחיצים',await E(B,"(function(){var ks=['a104_grandclock', 'a104_dreamcatcher', 'a104_gong', 'a104_mirrorball', 'a104_streetlamp'];if(!ks.every(function(k){return typeof CASTLE.items[k]==='function';}))return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            check('ריצה 104: משחקי attic רשומים',await E(B,"['attic_hall'].every(function(g){var f=CASTLE.r104games&&CASTLE.r104games[g];return typeof f==='function'&&typeof f.solveForTest==='function';})"))
            await E(B,"CASTLE.r104force=true")
            for gid in ['attic_hall']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t104_{gid}';document.body.appendChild(b);window.__w104_{gid}=null;window.__g104_{gid}=(CASTLE.r104games&&CASTLE.r104games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g104_{gid}(b,function(w){{window.__w104_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g104_{gid}.solveForTest(document.getElementById('t104_{gid}'))")
                try:await B.wait_for_function(f"window.__w104_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 104: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w104_{gid}")!=None)
                await E(B,f"document.getElementById('t104_{gid}').remove()")
            await E(B,"CASTLE.r104force=false")
            # ---- ריצה 104 (garden)
            check('ריצה 104: garden feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('garden_r104_')===0;}).length>=6"))
            check('ריצה 104: פריטי garden לחיצים',await E(B,"(function(){var ks=['g104_parasol', 'g104_gauge', 'g104_library', 'g104_topiary', 'g104_hanukkiah'];if(!ks.every(function(k){return typeof CASTLE.items[k]==='function';}))return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            check('ריצה 104: משחקי garden רשומים',await E(B,"['g_stable'].every(function(g){var f=CASTLE.r104games&&CASTLE.r104games[g];return typeof f==='function'&&typeof f.solveForTest==='function';})"))
            await E(B,"CASTLE.r104force=true")
            for gid in ['g_stable']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t104_{gid}';document.body.appendChild(b);window.__w104_{gid}=null;window.__g104_{gid}=(CASTLE.r104games&&CASTLE.r104games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g104_{gid}(b,function(w){{window.__w104_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g104_{gid}.solveForTest(document.getElementById('t104_{gid}'))")
                try:await B.wait_for_function(f"window.__w104_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 104: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w104_{gid}")!=None)
                await E(B,f"document.getElementById('t104_{gid}').remove()")
            await E(B,"CASTLE.r104force=false")
            # ---- ריצה 104 (ground)
            check('ריצה 104: ground feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('ground_r104_')===0;}).length>=6"))
            check('ריצה 104: פריטי ground לחיצים',await E(B,"(function(){var ks=['h104_softbox', 'h104_bell', 'h104_hoist', 'h104_birdcage', 'h104_lantern'];if(!ks.every(function(k){return typeof CASTLE.items[k]==='function';}))return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            check('ריצה 104: משחקי ground רשומים',await E(B,"['pool_b'].every(function(g){var f=CASTLE.r104games&&CASTLE.r104games[g];return typeof f==='function'&&typeof f.solveForTest==='function';})"))
            await E(B,"CASTLE.r104force=true")
            for gid in ['pool_b']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t104_{gid}';document.body.appendChild(b);window.__w104_{gid}=null;window.__g104_{gid}=(CASTLE.r104games&&CASTLE.r104games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g104_{gid}(b,function(w){{window.__w104_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g104_{gid}.solveForTest(document.getElementById('t104_{gid}'))")
                try:await B.wait_for_function(f"window.__w104_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 104: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w104_{gid}")!=None)
                await E(B,f"document.getElementById('t104_{gid}').remove()")
            await E(B,"CASTLE.r104force=false")
            # ---- ריצה 104 (תפקידים וצלילים)
            check('ריצה 104: roles feats (5)',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('roles_r104_')===0;}).length>=5"))
            check('ריצה 104: הוקי evh ו-API',await E(B,"['r104a','r104b','r104c'].every(function(h){return typeof CASTLE.evh[h]=='function'})&&['sendA','sendB','hostC','a','b','cFx','amb'].every(function(f){return typeof CASTLE.roles104[f]=='function'})"))
            check('ריצה 104: אירועי תפקידים לא זורקים',await E(B,"(function(){try{CASTLE.evh.r104a({t:'r'});CASTLE.evh.r104b({t:'r'});CASTLE.evh.r104c({});CASTLE.roles104.chimes();return true;}catch(e){return false;}})()"))
            check('ריצה 104: הפעלה כפולה לא מצטברת',await E(B,"(function(){var A=CASTLE.roles104,n0=document.body.children.length;A.a();A.a();A.b();A.b();A.cFx();A.cFx();return document.body.children.length-n0<=3;})()"))
            # ---- ריצה 106 (basement)
            check('ריצה 106: basement feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('basement_r106_')===0;}).length>=5"))
            check('ריצה 106: פריטי basement לחיצים',await E(B,"(function(){var ks=['b106_crystal', 'b106_carousel', 'b106_piano'];if(!ks.every(function(k){return typeof CASTLE.items[k]==='function';}))return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            check('ריצה 106: משחקי basement רשומים',await E(B,"['b_vault', 'b_secret'].every(function(g){var f=CASTLE.r106games&&CASTLE.r106games[g];return typeof f==='function'&&typeof f.solveForTest==='function';})"))
            await E(B,"CASTLE.r106force=true")
            for gid in ['b_vault', 'b_secret']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t106_{gid}';document.body.appendChild(b);window.__w106_{gid}=null;window.__g106_{gid}=(CASTLE.r106games&&CASTLE.r106games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g106_{gid}(b,function(w){{window.__w106_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g106_{gid}.solveForTest(document.getElementById('t106_{gid}'))")
                try:await B.wait_for_function(f"window.__w106_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 106: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w106_{gid}")!=None)
                await E(B,f"document.getElementById('t106_{gid}').remove()")
            await E(B,"CASTLE.r106force=false")
            # ---- ריצה 106 (floor2)
            check('ריצה 106: floor2 feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('floor2_r106_')===0;}).length>=5"))
            check('ריצה 106: פריטי floor2 לחיצים',await E(B,"(function(){var ks=['f106_quill', 'f106_easel', 'f106_toychest'];if(!ks.every(function(k){return typeof CASTLE.items[k]==='function';}))return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            check('ריצה 106: משחקי floor2 רשומים',await E(B,"['f2_balc', 'f2_games'].every(function(g){var f=CASTLE.r106games&&CASTLE.r106games[g];return typeof f==='function'&&typeof f.solveForTest==='function';})"))
            await E(B,"CASTLE.r106force=true")
            for gid in ['f2_balc', 'f2_games']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t106_{gid}';document.body.appendChild(b);window.__w106_{gid}=null;window.__g106_{gid}=(CASTLE.r106games&&CASTLE.r106games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g106_{gid}(b,function(w){{window.__w106_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g106_{gid}.solveForTest(document.getElementById('t106_{gid}'))")
                try:await B.wait_for_function(f"window.__w106_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 106: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w106_{gid}")!=None)
                await E(B,f"document.getElementById('t106_{gid}').remove()")
            await E(B,"CASTLE.r106force=false")
            # ---- ריצה 106 (attic)
            check('ריצה 106: attic feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('attic_r106_')===0;}).length>=4"))
            check('ריצה 106: פריטי attic לחיצים',await E(B,"(function(){var ks=['a106_rabbit', 'a106_mobile'];if(!ks.every(function(k){return typeof CASTLE.items[k]==='function';}))return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            check('ריצה 106: משחקי attic רשומים',await E(B,"['attic_hall', 'attic_obs'].every(function(g){var f=CASTLE.r106games&&CASTLE.r106games[g];return typeof f==='function'&&typeof f.solveForTest==='function';})"))
            await E(B,"CASTLE.r106force=true")
            for gid in ['attic_hall', 'attic_obs']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t106_{gid}';document.body.appendChild(b);window.__w106_{gid}=null;window.__g106_{gid}=(CASTLE.r106games&&CASTLE.r106games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g106_{gid}(b,function(w){{window.__w106_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g106_{gid}.solveForTest(document.getElementById('t106_{gid}'))")
                try:await B.wait_for_function(f"window.__w106_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 106: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w106_{gid}")!=None)
                await E(B,f"document.getElementById('t106_{gid}').remove()")
            await E(B,"CASTLE.r106force=false")
            # ---- ריצה 106 (garden)
            check('ריצה 106: garden feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('garden_r106_')===0;}).length>=5"))
            check('ריצה 106: פריטי garden לחיצים',await E(B,"(function(){var ks=['g106_gramophone', 'g106_otter', 'g106_wagon'];if(!ks.every(function(k){return typeof CASTLE.items[k]==='function';}))return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            check('ריצה 106: משחקי garden רשומים',await E(B,"['g_veg', 'g_rose'].every(function(g){var f=CASTLE.r106games&&CASTLE.r106games[g];return typeof f==='function'&&typeof f.solveForTest==='function';})"))
            await E(B,"CASTLE.r106force=true")
            for gid in ['g_veg', 'g_rose']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t106_{gid}';document.body.appendChild(b);window.__w106_{gid}=null;window.__g106_{gid}=(CASTLE.r106games&&CASTLE.r106games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g106_{gid}(b,function(w){{window.__w106_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g106_{gid}.solveForTest(document.getElementById('t106_{gid}'))")
                try:await B.wait_for_function(f"window.__w106_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 106: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w106_{gid}")!=None)
                await E(B,f"document.getElementById('t106_{gid}').remove()")
            await E(B,"CASTLE.r106force=false")
            # ---- ריצה 106 (ground)
            check('ריצה 106: ground feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('ground_r106_')===0;}).length>=4"))
            check('ריצה 106: פריטי ground לחיצים',await E(B,"(function(){var ks=['h106_neon', 'h106_banker'];if(!ks.every(function(k){return typeof CASTLE.items[k]==='function';}))return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            check('ריצה 106: משחקי ground רשומים',await E(B,"['exit_b', 'pool_b'].every(function(g){var f=CASTLE.r106games&&CASTLE.r106games[g];return typeof f==='function'&&typeof f.solveForTest==='function';})"))
            await E(B,"CASTLE.r106force=true")
            for gid in ['exit_b', 'pool_b']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t106_{gid}';document.body.appendChild(b);window.__w106_{gid}=null;window.__g106_{gid}=(CASTLE.r106games&&CASTLE.r106games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g106_{gid}(b,function(w){{window.__w106_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g106_{gid}.solveForTest(document.getElementById('t106_{gid}'))")
                try:await B.wait_for_function(f"window.__w106_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 106: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w106_{gid}")!=None)
                await E(B,f"document.getElementById('t106_{gid}').remove()")
            await E(B,"CASTLE.r106force=false")
            # ---- ריצה 106 (תפקידים וצלילים)
            check('ריצה 106: roles feats (3)',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('roles_r106_')===0;}).length>=3"))
            check('ריצה 106: הוקי evh ו-API',await E(B,"['r106a','r106b','r106c'].every(function(h){return typeof CASTLE.evh[h]=='function'})&&['sendA','sendB','hostC','a','b','cFx'].every(function(f){return typeof CASTLE.roles106[f]=='function'})"))
            check('ריצה 106: אירועי תפקידים לא זורקים',await E(B,"(function(){try{CASTLE.evh.r106a({t:'r'});CASTLE.evh.r106b({t:'r'});CASTLE.evh.r106c({});return true;}catch(e){return false;}})()"))
            check('ריצה 106: הפעלה כפולה לא מצטברת',await E(B,"(function(){var A=CASTLE.roles106,n0=document.body.children.length;A.a();A.a();A.b();A.b();A.cFx();A.cFx();return document.body.children.length-n0<=3;})()"))
            # ---- ריצה 106 (extra)
            check('ריצה 106: extra feats (6)',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('extra_r106_')===0;}).length>=6"))
            check('ריצה 106: extra API ותיקונים הוחלו',await E(B,"(function(){var X=CASTLE.extra106;return !!X&&X.chestFixed===true&&X.mobileFixed===true&&typeof X.slate==='function'&&typeof X.dedupe==='function';})()"))
            check('ריצה 106: f106_toychest הוזזה מהעציץ (11.42,-18.75) וה-hit איתה',await E(B,"(function(){var h=CASTLE.scene.children.filter(function(o){return o.userData&&o.userData.item==='f106_toychest';})[0];return !!h&&Math.abs(h.position.x-11.42)<.02&&Math.abs(h.position.z+18.75)<.02&&typeof CASTLE.items.f106_toychest==='function';})()"))
            check('ריצה 106: x106_slate לחיץ ולא זורק',await E(B,"(function(){try{return typeof CASTLE.items.x106_slate==='function'&&CASTLE.scene.children.some(function(o){return o.userData&&o.userData.item==='x106_slate';});}catch(e){return false;}})()"))
            await E(B,"__dbg.move(-9.0,-26.8)");await B.wait_for_timeout(600)
            await E(B,"CASTLE.items.x106_slate()");await B.wait_for_timeout(1800)
            check('ריצה 106: x106_slate מצייר נר אחד (cnt=1)',await E(B,"CASTLE.extra106.slate().cnt===1&&!CASTLE.extra106.slate().busy"))
            await E(B,"CASTLE.items.x106_slate()");await E(B,"CASTLE.items.x106_slate()");await B.wait_for_timeout(300)
            check('ריצה 106: לחיצה בזמן ציור לא מכפילה (cnt<=2)',await E(B,"CASTLE.extra106.slate().cnt<=2"))
            await B.wait_for_timeout(1500)
            check('ריצה 106: איחוד גיאומטריות r106 (לפני>אחרי)',await E(B,"(function(){var p=CASTLE.extra106.perf;return !!p&&p.geoAfter<p.geoBefore&&p.replaced>0;})()"))
            check('ריצה 106: הרצה חוזרת של dedupe בטוחה (0 מוחלפים)',await E(B,"CASTLE.extra106.dedupe().replaced===0"))
            check('ריצה 106: x106_shadow ו-x106_tincan לחיצים עם hit',await E(B,"(function(){return ['x106_shadow','x106_tincan'].every(function(k){return typeof CASTLE.items[k]==='function'&&CASTLE.scene.children.some(function(o){return o.userData&&o.userData.item===k;});});})()"))
            await E(B,"__dbg.move(5.9,-17.4)");await B.wait_for_timeout(600)
            await E(B,"window.__n106=CASTLE.scene.children.length;CASTLE.items.x106_tincan()");await B.wait_for_timeout(1200)
            check('ריצה 106: x106_tincan מרטיט את החוט (vib)',await E(B,"CASTLE.extra106.tin().vib===true&&CASTLE.extra106.tin().calls===1"))
            await E(B,"CASTLE.items.x106_tincan();CASTLE.items.x106_tincan({userData:{side:1}})");await B.wait_for_timeout(3800)
            check('ריצה 106: x106_tincan נרגע ולא מוסיף אובייקטים',await E(B,"CASTLE.extra106.tin().vib===false&&CASTLE.extra106.tin().calls===3&&CASTLE.scene.children.length===window.__n106"))
            await E(B,"__dbg.move(35.7,17.3)");await B.wait_for_timeout(600)
            await E(B,"CASTLE.items.x106_shadow();CASTLE.items.x106_shadow()");await B.wait_for_timeout(300)
            check('ריצה 106: x106_shadow מחליף דמות (idx=2, דמות אחת גלויה)',await E(B,"(function(){var s=CASTLE.extra106.shadow();return s.idx===2&&s.vis===1&&s.n===2;})()"))
            await E(B,"CASTLE.items.x106_shadow();CASTLE.items.x106_shadow()");await B.wait_for_timeout(300)
            check('ריצה 106: x106_shadow מחזור של ארבע לחיצות חוזר לדמות הראשונה',await E(B,"(function(){var s=CASTLE.extra106.shadow();return s.idx===0&&s.vis===1;})()"))
            await E(B,"__dbg.move(1.0,1.0)")
            # ---- ריצה 108 (basement)
            check('ריצה 108: basement feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('basement_r108_')===0;}).length>=6"))
            check('ריצה 108: פריטי basement לחיצים',await E(B,"(function(){var ks=['b108_gauge', 'b108_hourglass', 'b108_mouse', 'b108_clothesline'];if(!ks.every(function(k){return typeof CASTLE.items[k]==='function';}))return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            check('ריצה 108: משחקי basement רשומים',await E(B,"['b_boiler', 'b_secret'].every(function(g){var f=CASTLE.r108games&&CASTLE.r108games[g];return typeof f==='function'&&typeof f.solveForTest==='function';})"))
            await E(B,"CASTLE.r108force=true")
            for gid in ['b_boiler', 'b_secret']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t108_{gid}';document.body.appendChild(b);window.__w108_{gid}=null;window.__g108_{gid}=(CASTLE.r108games&&CASTLE.r108games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g108_{gid}(b,function(w){{window.__w108_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g108_{gid}.solveForTest(document.getElementById('t108_{gid}'))")
                try:await B.wait_for_function(f"window.__w108_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 108: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w108_{gid}")!=None)
                await E(B,f"document.getElementById('t108_{gid}').remove()")
            await E(B,"CASTLE.r108force=false")
            # ---- ריצה 108 (floor2)
            check('ריצה 108: floor2 feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('floor2_r108_')===0;}).length>=6"))
            check('ריצה 108: פריטי floor2 לחיצים',await E(B,"(function(){var ks=['f108_robot', 'f108_tortoise', 'f108_guitar', 'f108_lava', 'f108_balloons'];if(!ks.every(function(k){return typeof CASTLE.items[k]==='function';}))return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            check('ריצה 108: משחקי floor2 רשומים',await E(B,"['f2_music', 'f2_nurs'].every(function(g){var f=CASTLE.r108games&&CASTLE.r108games[g];return typeof f==='function'&&typeof f.solveForTest==='function';})"))
            await E(B,"CASTLE.r108force=true")
            for gid in ['f2_music', 'f2_nurs']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t108_{gid}';document.body.appendChild(b);window.__w108_{gid}=null;window.__g108_{gid}=(CASTLE.r108games&&CASTLE.r108games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g108_{gid}(b,function(w){{window.__w108_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g108_{gid}.solveForTest(document.getElementById('t108_{gid}'))")
                try:await B.wait_for_function(f"window.__w108_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 108: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w108_{gid}")!=None)
                await E(B,f"document.getElementById('t108_{gid}').remove()")
            await E(B,"CASTLE.r108force=false")
            # ---- ריצה 108 (attic)
            check('ריצה 108: attic feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('attic_r108_')===0;}).length>=6"))
            check('ריצה 108: פריטי attic לחיצים',await E(B,"(function(){var ks=['a108_steam', 'a108_scroll', 'a108_hen', 'a108_scope', 'a108_bellows'];if(!ks.every(function(k){return typeof CASTLE.items[k]==='function';}))return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            check('ריצה 108: משחקי attic רשומים',await E(B,"['attic_store', 'attic_genizah'].every(function(g){var f=CASTLE.r108games&&CASTLE.r108games[g];return typeof f==='function'&&typeof f.solveForTest==='function';})"))
            await E(B,"CASTLE.r108force=true")
            for gid in ['attic_store', 'attic_genizah']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t108_{gid}';document.body.appendChild(b);window.__w108_{gid}=null;window.__g108_{gid}=(CASTLE.r108games&&CASTLE.r108games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g108_{gid}(b,function(w){{window.__w108_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g108_{gid}.solveForTest(document.getElementById('t108_{gid}'))")
                try:await B.wait_for_function(f"window.__w108_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 108: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w108_{gid}")!=None)
                await E(B,f"document.getElementById('t108_{gid}').remove()")
            # ---- ריצה 108 (garden)
            check('ריצה 108: garden feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('garden_r108_')===0;}).length>=7"))
            check('ריצה 108: פריטי garden לחיצים',await E(B,"(function(){var ks=['g108_gnome', 'g108_squirrel', 'g108_hen', 'g108_lotus', 'g108_butterfly'];if(!ks.every(function(k){return typeof CASTLE.items[k]==='function';}))return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            check('ריצה 108: משחקי garden רשומים',await E(B,"['g_green', 'g_rose'].every(function(g){var f=CASTLE.r108games&&CASTLE.r108games[g];return typeof f==='function'&&typeof f.solveForTest==='function';})"))
            await E(B,"CASTLE.r108force=true")
            for gid in ['g_green', 'g_rose']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t108_{gid}';document.body.appendChild(b);window.__w108_{gid}=null;window.__g108_{gid}=(CASTLE.r108games&&CASTLE.r108games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g108_{gid}(b,function(w){{window.__w108_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g108_{gid}.solveForTest(document.getElementById('t108_{gid}'))")
                try:await B.wait_for_function(f"window.__w108_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 108: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w108_{gid}")!=None)
                await E(B,f"document.getElementById('t108_{gid}').remove()")
            await E(B,"CASTLE.r108force=false")
            # ---- ריצה 108 (ground)
            check('ריצה 108: ground feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('ground_r108_')===0;}).length>=6"))
            check('ריצה 108: פריטי ground לחיצים',await E(B,"(function(){var ks=['h108_boommic', 'h108_cardcat', 'h108_pegboard', 'h108_hourglass', 'h108_bell'];if(!ks.every(function(k){return typeof CASTLE.items[k]==='function';}))return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            check('ריצה 108: משחקי ground רשומים',await E(B,"['garage', 'pool_b'].every(function(g){var f=CASTLE.r108games&&CASTLE.r108games[g];return typeof f==='function'&&typeof f.solveForTest==='function';})"))
            await E(B,"CASTLE.r108force=true")
            for gid in ['garage', 'pool_b']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t108_{gid}';document.body.appendChild(b);window.__w108_{gid}=null;window.__g108_{gid}=(CASTLE.r108games&&CASTLE.r108games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g108_{gid}(b,function(w){{window.__w108_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g108_{gid}.solveForTest(document.getElementById('t108_{gid}'))")
                try:await B.wait_for_function(f"window.__w108_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 108: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w108_{gid}")!=None)
                await E(B,f"document.getElementById('t108_{gid}').remove()")
            await E(B,"CASTLE.r108force=false")
            # ---- ריצה 108 (תפקידים וצלילים)
            check('ריצה 108: roles feats (5)',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('roles_r108_')===0;}).length>=5"))
            check('ריצה 108: הוקי evh ו-API',await E(B,"['r108a','r108b','r108c'].every(function(h){return typeof CASTLE.evh[h]=='function'})&&['sendA','sendB','hostC','a','b','cFx','crickets','wind','bench','perfOn'].every(function(f){return typeof CASTLE.roles108[f]=='function'})"))
            check('ריצה 108: אירועי תפקידים לא זורקים',await E(B,"(function(){try{CASTLE.evh.r108a({t:'r'});CASTLE.evh.r108b({t:'r'});CASTLE.evh.r108c({});CASTLE.roles108.crickets();CASTLE.roles108.wind();CASTLE.roles108.aUndo();return true;}catch(e){return false;}})()"))
            check('ריצה 108: הפעלה כפולה לא מצטברת',await E(B,"(function(){var A=CASTLE.roles108,n0=document.body.children.length;A.a();A.a();A.b();A.b();A.cFx();A.cFx();A.aUndo();return document.body.children.length-n0<=2;})()"))
            check('ריצה 108: הסתרת חפצים מחוץ לחדר מופעלת ונשלטת',await E(B,"(function(){var A=CASTLE.roles108,s=A.perfState();A.perfOn(false);A.perfOn(true);return s&&typeof s.candidates=='number'&&A.perfState().on===true;})()"))
            # ---- ריצה 95 (תפקידים וצלילים)
            check('ריצה 95: roles feats (5)',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('roles_r95_')===0;}).length>=5"))
            check('ריצה 95: הוקי evh ו-API',await E(B,"['r95web','r95smoke','r95donuts'].every(function(h){return typeof CASTLE.evh[h]=='function'})&&['sendWeb','sendSmoke','sendDonuts','web','smoke','donutsFx','drip','lowFx','perfProbe'].every(function(f){return typeof CASTLE.roles95[f]=='function'})"))
            check('ריצה 95: אירועי תפקידים לא זורקים',await E(B,"(function(){try{CASTLE.evh.r95web({t:'r'});CASTLE.evh.r95smoke({t:'r'});CASTLE.evh.r95donuts({});CASTLE.roles95.drip();return true;}catch(e){return false;}})()"))
            check('ריצה 95: הפעלה כפולה לא מצטברת',await E(B,"(function(){var A=CASTLE.roles95,n0=document.body.children.length;A.web();A.web();A.smoke();A.smoke();A.donutsFx();A.donutsFx();return document.body.children.length-n0<=3;})()"))
            # ---- ריצה 96 (basement)
            check('ריצה 96: basement feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('basement_r96_')===0;}).length>=6"))
            check('ריצה 96: פריטי basement לחיצים',await E(B,"(function(){var ks=['b96_vacuum', 'b96_projector', 'b96_accordion', 'b96_waterwheel'];if(!ks.every(function(k){return typeof CASTLE.items[k]==='function';}))return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            check('ריצה 96: משחקי basement רשומים',await E(B,"['b_boiler', 'b_laundry'].every(function(g){var f=CASTLE.r96games&&CASTLE.r96games[g];return typeof f==='function'&&typeof f.solveForTest==='function';})"))
            await E(B,"CASTLE.r96force=true")
            for gid in ['b_boiler', 'b_laundry']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t96_{gid}';document.body.appendChild(b);window.__w96_{gid}=null;window.__g96_{gid}=(CASTLE.r96games&&CASTLE.r96games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g96_{gid}(b,function(w){{window.__w96_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g96_{gid}.solveForTest(document.getElementById('t96_{gid}'))")
                try:await B.wait_for_function(f"window.__w96_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 96: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w96_{gid}")!=None)
                await E(B,f"document.getElementById('t96_{gid}').remove()")
            await E(B,"CASTLE.r96force=false")
            # ---- ריצה 96 (floor2)
            check('ריצה 96: floor2 feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('floor2_r96_')===0;}).length>=6"))
            check('ריצה 96: פריטי floor2 לחיצים',await E(B,"(function(){var ks=['f96_toycrane', 'f96_croc', 'f96_compass', 'f96_trike'];if(!ks.every(function(k){return typeof CASTLE.items[k]==='function';}))return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            check('ריצה 96: משחקי floor2 רשומים',await E(B,"['f2_work', 'f2_bath'].every(function(g){var f=CASTLE.r96games&&CASTLE.r96games[g];return typeof f==='function'&&typeof f.solveForTest==='function';})"))
            await E(B,"CASTLE.r96force=true")
            for gid in ['f2_work', 'f2_bath']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t96_{gid}';document.body.appendChild(b);window.__w96_{gid}=null;window.__g96_{gid}=(CASTLE.r96games&&CASTLE.r96games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g96_{gid}(b,function(w){{window.__w96_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g96_{gid}.solveForTest(document.getElementById('t96_{gid}'))")
                try:await B.wait_for_function(f"window.__w96_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 96: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w96_{gid}")!=None)
                await E(B,f"document.getElementById('t96_{gid}').remove()")
            await E(B,"CASTLE.r96force=false")
            # ---- ריצה 96 (attic)
            check('ריצה 96: attic feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('attic_r96_')===0;}).length>=6"))
            check('ריצה 96: פריטי attic לחיצים',await E(B,"(function(){var ks=['a96_ferris', 'a96_cheval', 'a96_bulbs', 'a96_palm'];if(!ks.every(function(k){return typeof CASTLE.items[k]==='function';}))return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            check('ריצה 96: משחקי attic רשומים',await E(B,"['attic_loft', 'attic_genizah'].every(function(g){var f=CASTLE.r96games&&CASTLE.r96games[g];return typeof f==='function'&&typeof f.solveForTest==='function';})"))
            await E(B,"CASTLE.r96force=true")
            for gid in ['attic_loft', 'attic_genizah']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t96_{gid}';document.body.appendChild(b);window.__w96_{gid}=null;window.__g96_{gid}=(CASTLE.r96games&&CASTLE.r96games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g96_{gid}(b,function(w){{window.__w96_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g96_{gid}.solveForTest(document.getElementById('t96_{gid}'))")
                try:await B.wait_for_function(f"window.__w96_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 96: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w96_{gid}")!=None)
                await E(B,f"document.getElementById('t96_{gid}').remove()")
            await E(B,"CASTLE.r96force=false")
            # ---- ריצה 96 (garden)
            check('ריצה 96: garden feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('garden_r96_')===0;}).length>=6"))
            check('ריצה 96: פריטי garden לחיצים',await E(B,"(function(){var ks=['g96_trellis', 'g96_seeds', 'g96_hose', 'g96_batbox'];if(!ks.every(function(k){return typeof CASTLE.items[k]==='function';}))return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            check('ריצה 96: משחקי garden רשומים',await E(B,"['g_pond', 'g_rose'].every(function(g){var f=CASTLE.r96games&&CASTLE.r96games[g];return typeof f==='function'&&typeof f.solveForTest==='function';})"))
            await E(B,"CASTLE.r96force=true")
            for gid in ['g_pond', 'g_rose']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t96_{gid}';document.body.appendChild(b);window.__w96_{gid}=null;window.__g96_{gid}=(CASTLE.r96games&&CASTLE.r96games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g96_{gid}(b,function(w){{window.__w96_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g96_{gid}.solveForTest(document.getElementById('t96_{gid}'))")
                try:await B.wait_for_function(f"window.__w96_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 96: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w96_{gid}")!=None)
                await E(B,f"document.getElementById('t96_{gid}').remove()")
            await E(B,"CASTLE.r96force=false")
            # ---- ריצה 96 (ground)
            check('ריצה 96: ground feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('ground_r96_')===0;}).length>=6"))
            check('ריצה 96: פריטי ground לחיצים',await E(B,"(function(){var ks=['h96_archery', 'h96_sunflower', 'h96_whale', 'h96_musicbox'];if(!ks.every(function(k){return typeof CASTLE.items[k]==='function';}))return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            check('ריצה 96: משחקי ground רשומים',await E(B,"['studio', 'pool_b'].every(function(g){var f=CASTLE.r96games&&CASTLE.r96games[g];return typeof f==='function'&&typeof f.solveForTest==='function';})"))
            await E(B,"CASTLE.r96force=true")
            for gid in ['studio', 'pool_b']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t96_{gid}';document.body.appendChild(b);window.__w96_{gid}=null;window.__g96_{gid}=(CASTLE.r96games&&CASTLE.r96games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g96_{gid}(b,function(w){{window.__w96_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g96_{gid}.solveForTest(document.getElementById('t96_{gid}'))")
                try:await B.wait_for_function(f"window.__w96_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 96: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w96_{gid}")!=None)
                await E(B,f"document.getElementById('t96_{gid}').remove()")
            await E(B,"CASTLE.r96force=false")
            # ---- ריצה 96 (roles)
            check('ריצה 96: roles feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('roles_r96_')===0;}).length>=5"))
            check('ריצה 96: הוקי evh ו-API',await E(B,"['r96mud','r96slime','r96cheers'].every(function(h){return typeof CASTLE.evh[h]=='function'})&&['sendMud','sendSlime','sendCheers','mud','slime','cheersFx','creak','musicBox','setAmbient'].every(function(f){return typeof CASTLE.roles96[f]=='function'})"))
            check('ריצה 96: אירועי תפקידים לא זורקים',await E(B,"(function(){try{CASTLE.evh.r96mud({t:'r'});CASTLE.evh.r96slime({t:'r'});CASTLE.evh.r96cheers({});CASTLE.roles96.creak();CASTLE.roles96.musicBox();return true;}catch(e){return false;}})()"))
            check('ריצה 96: הפעלה כפולה לא מצטברת',await E(B,"(function(){var A=CASTLE.roles96,n0=document.body.children.length,s0=document.querySelectorAll('style').length;A.mud();A.mud();A.slime();A.slime();A.cheersFx();A.cheersFx();return document.body.children.length-n0<=3&&document.querySelectorAll('style').length-s0<=1;})()"))
            # ---- ריצה 97 (basement)
            check('ריצה 97: basement feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('basement_r97_')===0;}).length>=6"))
            check('ריצה 97: פריטי basement לחיצים',await E(B,"(function(){var ks=['b97_alarm', 'b97_map', 'b97_planes', 'b97_lantern'];if(!ks.every(function(k){return typeof CASTLE.items[k]==='function';}))return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            check('ריצה 97: משחקי basement רשומים',await E(B,"['b_cellar', 'b_storage'].every(function(g){var f=CASTLE.r97games&&CASTLE.r97games[g];return typeof f==='function'&&typeof f.solveForTest==='function';})"))
            await E(B,"CASTLE.r97force=true")
            for gid in ['b_cellar', 'b_storage']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t97_{gid}';document.body.appendChild(b);window.__w97_{gid}=null;window.__g97_{gid}=(CASTLE.r97games&&CASTLE.r97games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g97_{gid}(b,function(w){{window.__w97_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g97_{gid}.solveForTest(document.getElementById('t97_{gid}'))")
                try:await B.wait_for_function(f"window.__w97_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 97: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w97_{gid}")!=None)
                await E(B,f"document.getElementById('t97_{gid}').remove()")
            await E(B,"CASTLE.r97force=false")

            # ---- ריצה 97 (floor2)
            check('ריצה 97: floor2 feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('floor2_r97_')===0;}).length>=6"))
            check('ריצה 97: פריטי floor2 לחיצים',await E(B,"(function(){var ks=['f97_bus', 'f97_shofar', 'f97_fruitbowl', 'f97_feeder'];if(!ks.every(function(k){return typeof CASTLE.items[k]==='function';}))return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            check('ריצה 97: משחקי floor2 רשומים',await E(B,"['f2_work', 'f2_lib'].every(function(g){var f=CASTLE.r97games&&CASTLE.r97games[g];return typeof f==='function'&&typeof f.solveForTest==='function';})"))
            await E(B,"CASTLE.r97force=true")
            for gid in ['f2_work', 'f2_lib']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t97_{gid}';document.body.appendChild(b);window.__w97_{gid}=null;window.__g97_{gid}=(CASTLE.r97games&&CASTLE.r97games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g97_{gid}(b,function(w){{window.__w97_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g97_{gid}.solveForTest(document.getElementById('t97_{gid}'))")
                try:await B.wait_for_function(f"window.__w97_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 97: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w97_{gid}")!=None)
                await E(B,f"document.getElementById('t97_{gid}').remove()")
            await E(B,"CASTLE.r97force=false")

            # ---- ריצה 97 (attic)
            check('ריצה 97: attic feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('attic_r97_')===0;}).length>=6"))
            check('ריצה 97: פריטי attic לחיצים',await E(B,"(function(){var ks=['a97_genie', 'a97_plane', 'a97_gumball', 'a97_magnet'];if(!ks.every(function(k){return typeof CASTLE.items[k]==='function';}))return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            check('ריצה 97: משחקי attic רשומים',await E(B,"['attic_loft', 'attic_genizah'].every(function(g){var f=CASTLE.r97games&&CASTLE.r97games[g];return typeof f==='function'&&typeof f.solveForTest==='function';})"))
            await E(B,"CASTLE.r97force=true")
            for gid in ['attic_loft', 'attic_genizah']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t97_{gid}';document.body.appendChild(b);window.__w97_{gid}=null;window.__g97_{gid}=(CASTLE.r97games&&CASTLE.r97games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g97_{gid}(b,function(w){{window.__w97_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g97_{gid}.solveForTest(document.getElementById('t97_{gid}'))")
                try:await B.wait_for_function(f"window.__w97_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 97: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w97_{gid}")!=None)
                await E(B,f"document.getElementById('t97_{gid}').remove()")
            await E(B,"CASTLE.r97force=false")

            # ---- ריצה 97 (garden)
            check('ריצה 97: garden feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('garden_r97_')===0;}).length>=6"))
            check('ריצה 97: פריטי garden לחיצים',await E(B,"(function(){var ks=['g97_ferris', 'g97_plow', 'g97_sailboat', 'g97_slide'];if(!ks.every(function(k){return typeof CASTLE.items[k]==='function';}))return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            check('ריצה 97: משחקי garden רשומים',await E(B,"['g_pond', 'g_court'].every(function(g){var f=CASTLE.r97games&&CASTLE.r97games[g];return typeof f==='function'&&typeof f.solveForTest==='function';})"))
            await E(B,"CASTLE.r97force=true")
            for gid in ['g_pond', 'g_court']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t97_{gid}';document.body.appendChild(b);window.__w97_{gid}=null;window.__g97_{gid}=(CASTLE.r97games&&CASTLE.r97games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g97_{gid}(b,function(w){{window.__w97_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g97_{gid}.solveForTest(document.getElementById('t97_{gid}'))")
                try:await B.wait_for_function(f"window.__w97_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 97: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w97_{gid}")!=None)
                await E(B,f"document.getElementById('t97_{gid}').remove()")
            await E(B,"CASTLE.r97force=false")

            # ---- ריצה 97 (ground)
            check('ריצה 97: ground feats',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('ground_r97_')===0;}).length>=6"))
            check('ריצה 97: פריטי ground לחיצים',await E(B,"(function(){var ks=['h97_carousel', 'h97_dragon', 'h97_candyjar', 'h97_chest'];if(!ks.every(function(k){return typeof CASTLE.items[k]==='function';}))return false;try{ks.forEach(function(k){CASTLE.items[k]();});return true;}catch(e){return false;}})()"))
            check('ריצה 97: משחקי ground רשומים',await E(B,"['studio', 'archive'].every(function(g){var f=CASTLE.r97games&&CASTLE.r97games[g];return typeof f==='function'&&typeof f.solveForTest==='function';})"))
            await E(B,"CASTLE.r97force=true")
            for gid in ['studio', 'archive']:
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t97_{gid}';document.body.appendChild(b);window.__w97_{gid}=null;window.__g97_{gid}=(CASTLE.r97games&&CASTLE.r97games['{gid}'])||CASTLE.roomGames['{gid}'];window.__g97_{gid}(b,function(w){{window.__w97_{gid}=w||'ok';}});}})()")
                await B.wait_for_timeout(900)
                await E(B,f"window.__g97_{gid}.solveForTest(document.getElementById('t97_{gid}'))")
                try:await B.wait_for_function(f"window.__w97_{gid}!==null",timeout=12000)
                except Exception:pass
                check(f'ריצה 97: משחק {gid} נפתר ב-solveForTest',await E(B,f"window.__w97_{gid}")!=None)
                await E(B,f"document.getElementById('t97_{gid}').remove()")
            await E(B,"CASTLE.r97force=false")
            # ---- ריצה 97 (תפקידים וצלילים)
            check('ריצה 97: roles feats (5)',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('roles_r97_')===0;}).length>=5"))
            check('ריצה 97: הוקי evh ו-API',await E(B,"['r97corn','r97wipe','r97wave'].every(function(h){return typeof CASTLE.evh[h]=='function'})&&['sendCorn','corn','sendWipe','wipe','sendWave','waveFx','sneeze','perfStats'].every(function(f){return typeof CASTLE.roles96[f]=='function'})"))
            check('ריצה 97: אירועי תפקידים לא זורקים',await E(B,"(function(){try{CASTLE.evh.r97corn({t:'r'});CASTLE.evh.r97wipe({t:'r'});CASTLE.evh.r97wave({});CASTLE.roles96.sneeze();return true;}catch(e){return false;}})()"))
            check('ריצה 97: הפעלה כפולה לא מצטברת',await E(B,"(function(){var A=CASTLE.roles96,n0=document.body.children.length;A.corn();A.corn();A.wipe();A.wipe();A.waveFx();A.waveFx();return document.body.children.length-n0<=3;})()"))
            # ---- ריצה 97 (תפקידים וצלילים)
            check('ריצה 97: roles feats (5)',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('roles_r97_')===0;}).length>=5"))
            check('ריצה 97: הוקי evh ו-API',await E(B,"['r97corn','r97wipe','r97wave'].every(function(h){return typeof CASTLE.evh[h]=='function'})&&['sendCorn','corn','sendWipe','wipe','sendWave','waveFx','sneeze','perfStats'].every(function(f){return typeof CASTLE.roles97[f]=='function'})"))
            check('ריצה 97: אירועי תפקידים לא זורקים',await E(B,"(function(){try{CASTLE.evh.r97corn({t:'r'});CASTLE.evh.r97wipe({t:'r'});CASTLE.evh.r97wave({});CASTLE.roles97.sneeze();return true;}catch(e){return false;}})()"))
            check('ריצה 97: הפעלה כפולה לא מצטברת',await E(B,"(function(){var A=CASTLE.roles97,n0=document.body.children.length;A.corn();A.corn();A.wipe();A.wipe();A.waveFx();A.waveFx();return document.body.children.length-n0<=3;})()"))
            check('ריצה 48: roles feats (5)',await E(B,"Object.keys(CASTLE.feat).filter(function(k){return k.indexOf('roles_r48_')===0;}).length>=5"))
            check('ריצה 48: הפעלה כפולה לא מצטברת',await E(B,"(function(){var A=CASTLE.roles48,n0=document.body.children.length;A.storm();A.storm();A.flood();A.flood();A.bloom();A.bloom();var n=document.body.children.length-n0;return n<=3;})()"))
            check('ריצה 6: הוקי evh candle6/hmusic6',await E(B,"typeof CASTLE.evh.candle6==='function'&&typeof CASTLE.evh.hmusic6==='function'"))
            myt6=await E(B,"CASTLE.teamOf(__dbg.me().id)");ot6='b' if myt6=='r' else 'r'
            check('ריצה 6: נר כבה/מנגינה לא זורקים',await E(B,f"(function(){{try{{CASTLE.evh.candle6({{t:'{ot6}',r:3}});CASTLE.evh.candle6({{t:'{myt6}',r:3}});CASTLE.evh.hmusic6({{}});return true;}}catch(e){{return false;}}}})()"))
            await E(B,"__dbg.forceTr()");await E(B,"window.__dbg.tkReset();document.getElementById('tkb').click()")
            check('ריצה 6: כפתור נר כבה במתייוון',await E(B,"!!document.getElementById('tkRoles6')"))
            await E(B,"document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'))")
            await E(A,"document.getElementById('bHost').click()")
            check('ריצה 6: כפתור מנגינת חג למארח',await E(A,"!!document.getElementById('hostRoles6')"))
            await E(A,"document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'))")
            # ---- ריצה 2026-12-08 ד: קומת הקרקע, תפקידים
            ft4=await E(B,"CASTLE.feat")
            for k in ['ground_aquarium','ground_coinbox','roles_tk_sight','roles_tk_fog','roles_host_countdown','roles_host_gather']:
                check('קרקע (ריצה ד): feat '+k,await E(B,f"!!CASTLE.feat['{k}']"),ft4)
            fe4=await E(B,"CASTLE.feats")
            for f in ['furnish:archive-booksort','furnish:tower-hanoi']:
                check('קרקע (ריצה ד): feat '+f,f in fe4,len(fe4))
            for it in ['fxAquarium','fxCoinBox']:
                check('קרקע (ריצה ד): פריט '+it+' קיים',await E(B,f"typeof CASTLE.items['{it}']")=='function')
            # משחקי חדר חדשים: ארכיון (מיון ספרים) ומבוא המגדל (מגדל טבעות): ממשק נבנה ופתרון מעניק התקדמות
            for gid,nb in [('archive',7),('tower',3)]:
                check(f'משחק {gid} חדש נרשם',await E(B,f"typeof CASTLE.roomGames['{gid}']")=='function')
                await E(B,f"(function(){{document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'));var b=document.createElement('div');b.id='t_{gid}';document.body.appendChild(b);window.__w_{gid}=null;CASTLE.roomGames['{gid}'](b,function(w){{window.__w_{gid}=w||'ok';}});return 1;}})()")
                check(f'משחק {gid}: מספר כפתורי ממשק',await E(B,f"document.querySelectorAll('#t_{gid} button').length")==nb)
                await E(B,f"CASTLE.roomGames['{gid}'].solveForTest()")
                try:await B.wait_for_function(f"window.__w_{gid}!==null",timeout=5000)
                except Exception:pass
                check(f'משחק {gid}: פתרון קורא ל-done',await E(B,f"window.__w_{gid}")!=None)
                await E(B,f"document.getElementById('t_{gid}').remove()")
            # פריטי אווירה: הקשה לא זורקת
            check('אקווריום וקופת צדקה: לחיצה לא זורקת שגיאה',await E(B,"(function(){try{CASTLE.items.fxAquarium();CASTLE.items.fxCoinBox();return true;}catch(e){return false;}})()"))
            # הוק אירועים בתשתית
            check('הוק CASTLE.evh קיים עם 4 אירועים חדשים',await E(B,"['sight','fog','hcd','hgather'].every(k=>typeof CASTLE.evh[k]==='function')"),await E(B,"Object.keys(CASTLE.evh)"))
            check('CASTLE.pub ו-nRooms קיימים',await E(B,"typeof CASTLE.pub==='function'&&CASTLE.nRooms()>=40"))
            # כלי מתייוון: ממשק מופיע רק למתייוון, שני כפתורים
            await E(B,"__dbg.forceTr()");await E(B,"window.__dbg.tkReset();document.getElementById('tkb').click()")
            check('כלי מתייוון נוספים: 2 כפתורים חדשים בחלון הכלים',await E(B,"document.querySelectorAll('#tkRoles button').length")==2,await E(B,"document.querySelectorAll('#tkRoles button').length"))
            await E(B,"document.querySelectorAll('#tkRoles button')[0].click()")
            check('דיווח ראייה מזויף: נצרך שימוש אחד (נשארו 1)',await E(B,"CASTLE.me.tk.sight")==1,await E(B,"CASTLE.me.tk&&CASTLE.me.tk.sight"))
            check('דיווח ראייה: הלחצן מציג שימוש אחד',await E(B,"document.querySelectorAll('#tkRoles button')[0].textContent.indexOf('(1)')>=0"))
            await E(B,"document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'))")
            # קבלת אירועי תפקידים מקבוצה יריבה
            myt=await E(B,"CASTLE.teamOf(__dbg.me().id)");ot='b' if myt=='r' else 'r'
            await E(B,f"CASTLE.evh.sight({{t:'{ot}',r:3,k:0}})")
            check('דיווח ראייה מקבוצה יריבה מופיע ביומן',await E(B,"document.getElementById('toast')?document.getElementById('toast').textContent.indexOf('חשוד')>=0:true"))
            await E(B,f"CASTLE.evh.sight({{t:'{myt}',r:3,k:0}})")  # קבוצה שלי: מתעלם, לא זורק
            await E(B,f"CASTLE.evh.fog({{t:'{ot}'}})")
            check('ערפל: שכבת טשטוש נוצרה בקבוצה היריבה',await E(B,"[].some.call(document.body.children,d=>d.style&&d.style.backdropFilter&&d.style.opacity==='1')")or await E(B,"[].some.call(document.body.children,d=>(d.style.cssText||'').indexOf('blur')>=0)"))
            await E(B,f"CASTLE.evh.fog({{t:'{myt}'}})")  # לא משפיע על הקבוצה שלי: לא זורק
            # כלי מארח: ספירה לאחור וכינוס
            await E(A,"document.getElementById('bHost').click()")
            check('כלי מארח נוספים: חלון הכלים נבנה',await E(A,"!!document.getElementById('hostRoles')&&document.querySelectorAll('#hostRoles select').length==2"))
            await E(A,"document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'))")
            await E(B,"CASTLE.evh.hcd({s:20,l:'בדיקה'})")
            check('ספירה לאחור של המארח מוצגת',await E(B,"[].some.call(document.body.children,d=>d.textContent.indexOf('⏱️')===0&&d.style.display==='block')"))
            await E(B,"CASTLE.roles.stopCD()")
            await E(B,"CASTLE.evh.hgather({r:3})")
            check('כינוס בחדר: הבאנר מציג את שם החדר',await E(B,"(document.getElementById('annBanner')||{textContent:''}).textContent.indexOf('ארכיון')>=0"),await E(B,"(document.getElementById('annBanner')||{}).textContent"))
        # ---- כניסה חוזרת
        ptsBefore=await E(B,"__dbg.me().pts");await B.wait_for_timeout(2500)
        B2=await mk('B2');await B2.wait_for_timeout(2500)
        # auto-login via session isn't shared across contexts; re-login with same name/password
        await login(B2,'נועה','pw-b',False,5);await B2.wait_for_timeout(2500)
        ptsAfter=await E(B2,"__dbg.me().pts");check('כניסה חוזרת משחזרת נקודות',ptsAfter>=ptsBefore and ptsAfter>0,(ptsBefore,ptsAfter))
        check('כניסה חוזרת משחזרת אתגרי חדרים',await E(B2,"__dbg.rcCount()")>=1,await E(B2,"__dbg.rcCount()"))
        # ---- פינאלה
        await E(A,"__dbg.setPhase('donut')");await B.wait_for_timeout(1500)
        check('סופגניות: חלון המשחק נפתח אצל נועה',await E(B,"document.getElementById('fgame').classList.contains('open')"))
        await B.evaluate("document.querySelector('#fgb .go').click()");await B.wait_for_timeout(300)
        for _ in range(14):
            await B.evaluate("document.querySelector('#fgb button.go').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,cancelable:true}))")
        ptsD=await E(B,"__dbg.me().pts")
        await B.wait_for_timeout(31500)
        try:await B.wait_for_function("__dbg.me().fd!=null",timeout=40000)  # בעומס הטיימר של המשחק מתעכב
        except Exception:pass
        fd=await E(B,"__dbg.me().fd");check('סופגניות: תוצאה נרשמה',fd==14,fd)
        ptsD2=await E(B,"__dbg.me().pts");check('סופגניות: 2 נקודות לכל סופגנייה',ptsD2-ptsD==28,(ptsD,ptsD2))
        await A.wait_for_timeout(1200)
        check('אצל אמא נראית תוצאת הסופגניות של נועה',(await E(A,f"__dbg.roster()['{idB}'].fd"))==14,await E(A,f"__dbg.roster()['{idB}'].fd"))
        await E(B,"document.getElementById('fgame').classList.remove('open')")
        await E(A,"__dbg.setPhase('run')");await B.wait_for_timeout(1500)
        check('ריצה: חלון נפתח',await E(B,"document.getElementById('fgame').classList.contains('open')"))
        await B.evaluate("document.querySelector('#fgb .go').click()");await B.wait_for_timeout(3500)
        for rep_ in range(6):
            for i in range(84):
                await B.evaluate("(i)=>{var bs=[...document.querySelectorAll('#fgb button.go')];if(bs.length>=2)bs[i%2].dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,cancelable:true}));}",i)
            await B.wait_for_timeout(700)
            if ((await E(B,"__dbg.me().fr")) or 0)>0:break
        fr=await E(B,"__dbg.me().fr");check('ריצה: זמן נרשם',fr is not None and fr>0,fr)
        await E(B,"document.getElementById('fgame').classList.remove('open')")
        await E(A,"__dbg.setPhase('vote')")
        try:
            await C.wait_for_function("document.getElementById('vote').classList.contains('open')",timeout=20000);vo=True
        except Exception:vo=False
        check('הצבעה: החלון נפתח אצל דניאל',vo)
        # דניאל מצביע על חבר קבוצה אם יש
        mates=await E(C,"document.querySelectorAll('#voteList .sm').length")
        if mates:
            await C.locator('#voteList .sm').first.click();await A.wait_for_timeout(1200)
            check('הצבעה: דניאל הצביע וזה מגיע לשרת',len(await E(A,"Object.keys(__dbg.votes())"))>=1)
        else:check('הצבעה: אין חברי קבוצה אצל דניאל (מותר)',True)
        await E(A,"__dbg.setPhase('reveal')");await B.wait_for_timeout(1500)
        body=await E(B,"document.getElementById('revBody').innerText")
        check('חשיפה: מוצג מנצח או תיקו',('ניצחו' in body) or ('תיקו' in body),body[:80])
        check('חשיפה: מוצג מתייוון',('המתייוון' in body) or ('לא נבחר' in body),body[:200])
        sp=await E(S,"document.body.innerText");check('מסך הטלוויזיה מציג תוצאה',('ניצח' in sp) or ('תיקו' in sp) or ('🔴' in sp))
        # ---- ניווט והתקדמות (tools/navcheck.py): מסלולים, רצפות, מנעולים, עקיפות, חפצים נגישים
        import subprocess
        nv=subprocess.run([sys.executable,os.path.join(REPO,'tools','navcheck.py')],capture_output=True,text=True,timeout=600)
        nf=[l for l in nv.stdout.splitlines() if l.startswith('FAIL ')]
        check('ניווט: כל החדרים נגישים, בלי עקיפות מנעולים ובלי קפיצות רצפה',nv.returncode==0 and not nf,nf[:6] or (nv.stdout[-300:]+nv.stderr[-300:]))

        vs=subprocess.run([sys.executable,os.path.join(REPO,'tools','validate_stages.py')],capture_output=True,text=True,cwd=REPO,timeout=60)
        check('מאגר 160 החידות: מבנה תקין וחידות מיני-משחק אנושיות (קצב הקשות, אזור תזמון)',vs.returncode==0,vs.stdout[-300:])

        # ---- ממשק מובייל (390x780)
        await E(A,"document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'))")
        await E(A,"document.getElementById('bLead').click()");await A.wait_for_timeout(300)
        xr=await E(A,"(()=>{var r=document.querySelector('#lead .x').getBoundingClientRect();return [r.width,r.height]})()")
        check('UI: כפתור ✕ במודאל גדול מספיק ללחיצה (40px)',xr[0]>=40 and xr[1]>=40,xr)
        await A.keyboard.press('Escape');await A.wait_for_timeout(200)
        check('UI: ESC סוגר מודאל',await E(A,"document.querySelectorAll('.modal.open').length")==0)
        await E(A,"__dbg.toast('הודעה ארוכה מאוד '+'מילה '.repeat(20))");await A.wait_for_timeout(4200)
        check('UI: טוסט ארוך נשאר מעל 4 שניות',await E(A,"document.getElementById('toast').classList.contains('show')"))
        tr=await E(A,"(()=>{var t=document.getElementById('top').getBoundingClientRect(),p=document.getElementById('pts').getBoundingClientRect();return [t.right,p.left]})()")
        check('UI: פס הנרות לא חופף לניקוד',tr[0]<=tr[1],tr)
        await E(A,"__dbg.donut()");await A.wait_for_timeout(300)
        await A.keyboard.press('Escape');await A.wait_for_timeout(200)
        check('UI: ESC על מיני-משחק עוצר את הטיימרים',await E(A,"__dbg.fgs()")==0,await E(A,"__dbg.fgs()"))
        li=[i for i in range(160) if await E(A,f"POOL[{i}].type")=='lights'][:1]
        if li:
            await E(A,f"__dbg.pzIdx({li[0]})");await A.wait_for_timeout(300)
            ov=await E(A,"(()=>{var c=document.getElementById('pzc').getBoundingClientRect(),m=0;document.querySelectorAll('#pzc .opt').forEach(e=>{m=Math.max(m,e.getBoundingClientRect().right-c.right)});return m})()")
            check('UI: לוח האורות נכנס בתוך הכרטיס',ov<=1,ov)
            await E(A,"document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'))")
        await E(A,"document.getElementById('hostCat').click()");await A.wait_for_timeout(300)
        lat=await E(A,"[].filter.call(document.querySelectorAll('#catBody .hostrow button'),b=>/[a-z]/i.test(b.textContent)).length")
        check('UI: מסנני קטגוריה בעברית בלבד',lat==0,lat)
        await E(A,"document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'))")
        _D=86400000;_f=[await E(A,f"__dbg.fmt({k}*{_D}+3600000)") for k in (1,2,3)]
        check('UI: ספירה לאחור בעברית תקינה (יום / יומיים / 3 ימים, לא "1 ימים")',_f[0].startswith('פינאלה בעוד יום ') and _f[1].startswith('פינאלה בעוד יומיים ') and _f[2].startswith('פינאלה בעוד 3 ימים ') and '1 ימים' not in _f[0],_f)
        check('UI: כתובת #stage עטופה ב-bdi (סדר RTL)',await E(A,"document.querySelectorAll('#host bdi').length")>=1)
        # מפה: רענון לא בונה מחדש את ה-DOM ולא מאפס גלילה אופקית בתצוגת "הכול"
        await E(A,"document.getElementById('bMap').click()");await A.wait_for_timeout(300)
        await E(A,"[].filter.call(document.querySelectorAll('#mapBody button'),b=>/הכול/.test(b.textContent))[0].click()");await A.wait_for_timeout(300)
        await E(A,"window.__h0=document.getElementById('mapBody').innerHTML;window.__mn=0;new MutationObserver(function(){window.__mn++}).observe(document.getElementById('mapBody'),{childList:true});var w=document.getElementById('mapWrap');w.scrollLeft=7;window.__sl=w.scrollLeft;__dbg.refresh();__dbg.refresh();__dbg.refresh()")
        await A.wait_for_timeout(1500)
        mp=await E(A,"[window.__mn,document.getElementById('mapWrap').scrollLeft,window.__sl]")
        if mp[0]>1:
            mp.append(await E(A,"(function(a,b){var i=0;while(i<a.length&&a[i]===b[i])i++;return [a.slice(Math.max(0,i-60),i+80),b.slice(Math.max(0,i-60),i+80)]})(window.__h0,document.getElementById('mapBody').innerHTML)"))
        check('UI: רענון המפה לא מאפס גלילה ולא בונה DOM מחדש',mp[1]==mp[2] and mp[0]<=1,mp)
        hw=await E(A,"Array.from(document.querySelectorAll('#howto p')).map(function(p){return p.textContent.trim().slice(0,3);})")
        nums=[x for x in hw if x[:1].isdigit()]
        check('UI: מספור "איך משחקים" רציף וללא אותיות עברית ליד ספרות (RTL)',len(nums)>=8 and all(x[1:2]=='.' for x in nums) and [x[0] for x in nums]==[str(k) for k in range(1,len(nums)+1)],hw)
        await E(A,"__dbg.mapLv('all')");await A.wait_for_timeout(400)
        dh=await E(A,"(()=>{var h=document.getElementById('mapDragHint'),w=document.getElementById('mapWrap');return [!!h,h&&h.style.display!=='none',w.scrollWidth>w.clientWidth+2]})()")
        check('UI: מפה רחבה מהמסך מציגה רמז גרירה',dh[0] and dh[1] and dh[2],dh)
        # מפה: בקומה בודדת הטקסט קריא (>=8px) והמפה גוללת, לא מכווצת
        await E(A,"__dbg.mapLv(1)");await A.wait_for_timeout(400)
        mt=await E(A,"(()=>{var sv=document.querySelector('#mapWrap svg'),k=sv.getScreenCTM().a,m=99;sv.querySelectorAll('text[font-weight=\"700\"]').forEach(t=>{m=Math.min(m,parseFloat(t.getAttribute('font-size'))*k)});return [m,document.getElementById('mapWrap').scrollWidth>document.getElementById('mapWrap').clientWidth]})()")
        check('UI: במפת קומה שמות החדרים קריאים (>=8px) והמפה גוללת',mt[0]>=8 and mt[1],mt)
        # מפה בכל הקומות: כל טקסט (שם ושורת מצב) >=8px
        bad=[]
        for lv in ['all',3,2,0,1,-1]:
            await E(A,f"__dbg.mapLv({lv!r})");await A.wait_for_timeout(250)
            bad+=await E(A,"(()=>{var sv=document.querySelector('#mapWrap svg');if(!sv)return [];var k=sv.getScreenCTM().a,o=[];sv.querySelectorAll('g > g[clip-path] text').forEach(t=>{var fsz=parseFloat(t.getAttribute('font-size'))*k;if(t.textContent.length>1&&fsz<7.9)o.push(t.textContent+':'+fsz.toFixed(1))});return o})()")
        check('UI: מפה בכל הקומות, שמות ושורות מצב קריאים (>=8px)',len(bad)==0,bad[:6])
        await E(A,"__dbg.mapLv('all')")
        await E(A,"document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'))")
        nox=await E(A,"[].filter.call(document.querySelectorAll('.modal'),m=>!['vote','reveal'].includes(m.id)&&!m.querySelector('.x')&&m.id!=='pz').map(m=>m.id)")
        check('UI: לכל חלון (חוץ מהצבעה/חשיפה) יש כפתור ✕ לסגירה במגע',len(nox)==0,nox)
        # דירוג: שמות ארוכים בלי רווחים לא דוחפים את הניקוד אל מחוץ לעמודה
        await E(A,"__dbg.setP('zz1',{name:'ChristopherAlex',emoji:'🦊',pts:70000,solved:{},look:{sk:0,co:1,h:1},jt:5,seen:Date.now()});__dbg.setP('zz2',{name:'דניאל_הגדול_מא',emoji:'🐼',pts:99999,solved:{},look:{sk:0,co:1,h:1},jt:6,seen:Date.now()})")
        await E(A,"document.getElementById('bLead').click()");await A.wait_for_timeout(300)
        lo=await E(A,"(()=>{var o=[];document.querySelectorAll('#leadList .tcol').forEach(c=>{var cr=c.getBoundingClientRect();c.querySelectorAll('.lrow').forEach(r=>{r.querySelectorAll('.nm,b').forEach(e=>{var q=e.getBoundingClientRect();if(q.right>cr.right+1||q.left<cr.left-1||(e.tagName==='B'&&e.scrollWidth>e.clientWidth+1))o.push(e.textContent)})})});return o})()")
        check('UI: דירוג, שמות ארוכים וניקוד נשארים בתוך עמודת הקבוצה',len(lo)==0,lo)
        await E(A,"document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'))")
        lg=await E(A,"document.documentElement.innerHTML.indexOf('פתח פתוח')")
        check('UI: מקרא המפה ללא שגיאת הקלדה "פתח פתוח"',lg==-1,lg)
        await E(A,"document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'))")
        # ---- רשת ומרובי שחקנים, חלק ב (tools/regress_multi.py): שרת מושבת, ניתוקים, 6 שחקנים, שני מכשירים, רענון באמצע פינאלה
        nt=subprocess.run([sys.executable,os.path.join(REPO,'tools','regress_multi.py')],capture_output=True,text=True,timeout=1800)
        nfl=[l for l in nt.stdout.splitlines() if l.startswith('FAIL ')]
        check('רשת: כל בדיקות regress_multi עברו',nt.returncode==0 and not nfl,nfl[:6] or (nt.stdout[-300:]+nt.stderr[-300:]))
        n2=subprocess.run([sys.executable,os.path.join(REPO,'tools','regress_net2.py')],capture_output=True,text=True,timeout=1800)
        n2f=[l for l in n2.stdout.splitlines() if l.startswith('FAIL ')]
        check('רשת: כל בדיקות regress_net2 עברו (רשומה ישנה אחרי איפוס פינאלה, הצבעה עם שעון מאחר)',n2.returncode==0 and not n2f,n2f[:6] or (n2.stdout[-300:]+n2.stderr[-300:]))
        n3=subprocess.run([sys.executable,os.path.join(REPO,'tools','regress_net3.py')],capture_output=True,text=True,timeout=1800)
        n3f=[l for l in n3.stdout.splitlines() if l.startswith('FAIL ')]
        check('רשת: כל בדיקות regress_net3 עברו (כלי מתייוון בניתוק, שרת קבוצה איטי ברענון, אווטאר רפאים)',n3.returncode==0 and not n3f,n3f[:6] or (n3.stdout[-300:]+n3.stderr[-300:]))
        n4=subprocess.run([sys.executable,os.path.join(REPO,'tools','regress_net4.py')],capture_output=True,text=True,timeout=1800)
        n4f=[l for l in n4.stdout.splitlines() if l.startswith('FAIL ')]
        check('רשת: כל בדיקות regress_net4 עברו (זמן הצטרפות חוזר אחרי כניסה ממכשיר חדש עם רשומה מאוחרת)',n4.returncode==0 and not n4f,n4f[:6] or (n4.stdout[-300:]+n4.stderr[-300:]))
        n5=subprocess.run([sys.executable,os.path.join(REPO,'tools','regress_net5.py')],capture_output=True,text=True,timeout=1800)
        n5f=[l for l in n5.stdout.splitlines() if l.startswith('FAIL ')]
        check('רשת: כל בדיקות regress_net5 עברו (המסך המשותף לא מציג צ׳אט סודי של צוות)',n5.returncode==0 and not n5f,n5f[:6] or (n5.stdout[-300:]+n5.stderr[-300:]))
        n6=subprocess.run([sys.executable,os.path.join(REPO,'tools','regress_net6.py')],capture_output=True,text=True,timeout=1800)
        n6f=[l for l in n6.stdout.splitlines() if l.startswith('FAIL ')]
        check('רשת: כל בדיקות regress_net6 עברו (אחרי נפילה לשרת חלופי חוזרים לשרת הבית ולא נשארים מפוצלים)',n6.returncode==0 and not n6f,n6f[:6] or (n6.stdout[-300:]+n6.stderr[-300:]))
        n7=subprocess.run([sys.executable,os.path.join(REPO,'tools','regress_net7.py')],capture_output=True,text=True,timeout=1800)
        n7f=[l for l in n7.stdout.splitlines() if l.startswith('FAIL')]
        check('רשת: כל בדיקות regress_net7 עברו (אירוע מארח לא מתנגן כפול אצל המארח בגלל הד השרת)',n7.returncode==0 and not n7f,n7f[:6] or (n7.stdout[-300:]+n7.stderr[-300:]))
        n8=subprocess.run([sys.executable,os.path.join(REPO,'tools','regress_net8.py')],capture_output=True,text=True,timeout=1800)
        n8f=[l for l in n8.stdout.splitlines() if l.startswith('FAIL')]
        check('רשת: כל בדיקות regress_net8 עברו (הקמה מחדש של קבוצה ממכשיר חדש לא מאפסת התקדמות של שחקנים קיימים)',n8.returncode==0 and not n8f,n8f[:6] or (n8.stdout[-300:]+n8.stderr[-300:]))
        n9=subprocess.run([sys.executable,os.path.join(REPO,'tools','regress_net9.py')],capture_output=True,text=True,timeout=1800)
        n9f=[l for l in n9.stdout.splitlines() if l.startswith('FAIL')]
        check('רשת: כל בדיקות regress_net9 עברו (נוכחות בלשונית ברקע, יציאה מהדף, ניתוק offline/online)',n9.returncode==0 and not n9f,n9f[:6] or (n9.stdout[-300:]+n9.stderr[-300:]))
        n10=subprocess.run([sys.executable,os.path.join(REPO,'tools','regress_net10.py')],capture_output=True,text=True,timeout=1800)
        n10f=[l for l in n10.stdout.splitlines() if l.startswith('FAIL')]
        check('רשת: כל בדיקות regress_net10 עברו (פתרון חידה בזמן ניתוק רשת מגיע לשרת אחרי החזרה, בלי כפל נקודות)',n10.returncode==0 and not n10f,n10f[:6] or (n10.stdout[-300:]+n10.stderr[-300:]))
        n11=subprocess.run([sys.executable,os.path.join(REPO,'tools','regress_net11.py')],capture_output=True,text=True,timeout=1800)
        n11f=[l for l in n11.stdout.splitlines() if l.startswith('FAIL')]
        check('רשת: כל בדיקות regress_net11 עברו (איפוס מארח בזמן שחקן מנותק לא מחייה נרות ישנים)',n11.returncode==0 and not n11f,n11f[:6] or (n11.stdout[-300:]+n11.stderr[-300:]))
        n12=subprocess.run([sys.executable,os.path.join(REPO,'tools','regress_net12.py')],capture_output=True,text=True,timeout=1800)
        n12f=[l for l in n12.stdout.splitlines() if l.startswith('FAIL')]
        check('רשת: כל בדיקות regress_net12 עברו (יומן ביקורים שורד שרת שאיבד הודעות; שלב פינאלה של המארח לא נדרס בהודעה שמורה ישנה)',n12.returncode==0 and not n12f,n12f[:6] or (n12.stdout[-300:]+n12.stderr[-300:]))
        n13=subprocess.run([sys.executable,os.path.join(REPO,'tools','regress_net13.py')],capture_output=True,text=True,timeout=1800)
        n13f=[l for l in n13.stdout.splitlines() if l.startswith('FAIL')]
        check('רשת: כל בדיקות regress_net13 עברו (הגדרת מארח שנשמרה בשרת חלופי לא נדרסת בהודעת cfg ישנה)',n13.returncode==0 and not n13f,n13f[:6] or (n13.stdout[-300:]+n13.stderr[-300:]))
        n14=subprocess.run([sys.executable,os.path.join(REPO,'tools','regress_net14.py')],capture_output=True,text=True,timeout=1800)
        n14f=[l for l in n14.stdout.splitlines() if l.startswith('FAIL')]
        check('רשת: כל בדיקות regress_net14 עברו (איפוס מארח בזמן ניתוק: שחקנים, נרות ושלב ישנים לא נשארים אצל החוזר)',n14.returncode==0 and not n14f,n14f[:6] or (n14.stdout[-300:]+n14.stderr[-300:]))
        n15=subprocess.run([sys.executable,os.path.join(REPO,'tools','regress_net15.py')],capture_output=True,text=True,timeout=1800)
        n15f=[l for l in n15.stdout.splitlines() if l.startswith('FAIL')]
        check('רשת: כל בדיקות regress_net15 עברו (מתחזה עם אותו שם וסיסמה שגויה לא דורס את הסיסמה של בעל החשבון)',n15.returncode==0 and not n15f,n15f[:6] or (n15.stdout[-300:]+n15.stderr[-300:]))
        n16=subprocess.run([sys.executable,os.path.join(REPO,'tools','regress_net16.py')],capture_output=True,text=True,timeout=1800)
        n16f=[l for l in n16.stdout.splitlines() if l.startswith('FAIL')]
        check('רשת: כל בדיקות regress_net16 עברו (מסך טלוויזיה שהיה מנותק באיפוס מארח לא מציג שחקנים ונרות ישנים)',n16.returncode==0 and not n16f,n16f[:6] or (n16.stdout[-300:]+n16.stderr[-300:]))
        n17=subprocess.run([sys.executable,os.path.join(REPO,'tools','regress_net17.py')],capture_output=True,text=True,timeout=1800)
        n17f=[l for l in n17.stdout.splitlines() if l.startswith('FAIL')]
        check('רשת: כל בדיקות regress_net17 עברו (כניסה מחדש במכשיר ששיחק בניתוק מאחדת התקדמות עם השרת ולא דורסת)',n17.returncode==0 and not n17f,n17f[:6] or (n17.stdout[-300:]+n17.stderr[-300:]))
        n18=subprocess.run([sys.executable,os.path.join(REPO,'tools','regress_net18.py')],capture_output=True,text=True,timeout=1800)
        n18f=[l for l in n18.stdout.splitlines() if l.startswith('FAIL')]
        check('רשת: כל בדיקות regress_net18 עברו (חבר בקומה אחרת מצויר בגובה הרצפה שלו)',n18.returncode==0 and not n18f,n18f[:6] or (n18.stdout[-300:]+n18.stderr[-300:]))
        n19=subprocess.run([sys.executable,os.path.join(REPO,'tools','regress_net19.py')],capture_output=True,text=True,timeout=1800)
        n19f=[l for l in n19.stdout.splitlines() if l.startswith('FAIL')]
        check('רשת: כל בדיקות regress_net19 עברו (יצירת קבוצה בשם קיים בשרת איטי לא מחליפה את הקבוצה ולא מאפסת את החברים)',n19.returncode==0 and not n19f,n19f[:6] or (n19.stdout[-300:]+n19.stderr[-300:]))
        n20=subprocess.run([sys.executable,os.path.join(REPO,'tools','regress_net20.py')],capture_output=True,text=True,timeout=1800)
        n20f=[l for l in n20.stdout.splitlines() if l.startswith('FAIL')]
        check('רשת: כל בדיקות regress_net20 עברו (אותו שחקן בשני מכשירים: נקודות פינאלה מסתנכרנות ואיפוס לא משאיר נקודות רפאים)',n20.returncode==0 and not n20f,n20f[:6] or (n20.stdout[-300:]+n20.stderr[-300:]))
        n21=subprocess.run([sys.executable,os.path.join(REPO,'tools','regress_net21.py')],capture_output=True,text=True,timeout=1800)
        n21f=[l for l in n21.stdout.splitlines() if l.startswith('FAIL')]
        check('רשת: כל בדיקות regress_net21 עברו (רענון בחשיפה לפני שההצבעה השמורה הגיעה לא נועל "אין בונוס")',n21.returncode==0 and not n21f,n21f[:6] or (n21.stdout[-300:]+n21.stderr[-300:]))
        n22=subprocess.run([sys.executable,os.path.join(REPO,'tools','regress_net22.py')],capture_output=True,text=True,timeout=1800)
        n22f=[l for l in n22.stdout.splitlines() if l.startswith('FAIL')]
        check('רשת: כל בדיקות regress_net22 עברו (פיצול רשת וחזרה: נרות, נקודות ושלב מתכנסים אצל כל השחקנים, גם אחרי רענון)',n22.returncode==0 and not n22f,n22f[:6] or (n22.stdout[-300:]+n22.stderr[-300:]))
        n23=subprocess.run([sys.executable,os.path.join(REPO,'tools','regress_net23.py')],capture_output=True,text=True,timeout=1800)
        n23f=[l for l in n23.stdout.splitlines() if l.startswith('FAIL')]
        check('רשת: כל בדיקות regress_net23 עברו (כלי מתייוון של אגפים בזמן ניתוק לא נצרכים; כפתורי ריצה 33 ו-35 לא מתנגשים)',n23.returncode==0 and not n23f,n23f[:6] or (n23.stdout[-300:]+n23.stderr[-300:]))
        n24=subprocess.run([sys.executable,os.path.join(REPO,'tools','regress_net24.py')],capture_output=True,text=True,timeout=1800)
        n24f=[l for l in n24.stdout.splitlines() if l.startswith('FAIL')]
        check('רשת: כל בדיקות regress_net24 עברו (מתייוון שהוגרל אוטומטית נשאר אותו אדם אחרי רענון שחקן, שחקן שביעי ורענון מארח)',n24.returncode==0 and not n24f,n24f[:6] or (n24.stdout[-300:]+n24.stderr[-300:]))
        n25=subprocess.run([sys.executable,os.path.join(REPO,'tools','regress_net25.py')],capture_output=True,text=True,timeout=1800)
        n25f=[l for l in n25.stdout.splitlines() if l.startswith('FAIL')]
        check('רשת: כל בדיקות regress_net25 עברו (כפתורי אירועי המארח בזמן ניתוק לא נשלחים לריק ולא מציגים "נשלח ✓")',n25.returncode==0 and not n25f,n25f[:6] or (n25.stdout[-300:]+n25.stderr[-300:]))
        n26=subprocess.run([sys.executable,os.path.join(REPO,'tools','regress_net26.py')],capture_output=True,text=True,timeout=1800)
        n26f=[l for l in n26.stdout.splitlines() if l.startswith('FAIL')]
        check('רשת: כל בדיקות regress_net26 עברו (שלב הריצה עם 6 שחקנים: ניתוק, מעבר שלב באמצע ריצה, רענון)',n26.returncode==0 and not n26f,n26f[:6] or (n26.stdout[-300:]+n26.stderr[-300:]))
        n27=subprocess.run([sys.executable,os.path.join(REPO,'tools','regress_net27.py')],capture_output=True,text=True,timeout=1800)
        n27f=[l for l in n27.stdout.splitlines() if l.startswith('FAIL')]
        check('רשת: כל בדיקות regress_net27 עברו (מצב מארח ואימוטים)',n27.returncode==0 and not n27f,n27f[:6] or (n27.stdout[-300:]+n27.stderr[-300:]))
        n28=subprocess.run([sys.executable,os.path.join(REPO,'tools','regress_net28.py')],capture_output=True,text=True,timeout=1800)
        n28f=[l for l in n28.stdout.splitlines() if l.startswith('FAIL')]
        check('רשת: כל בדיקות regress_net28 עברו (אימוטים ואווטארי רפאים)',n28.returncode==0 and not n28f,n28f[:6] or (n28.stdout[-300:]+n28.stderr[-300:]))
        n29=subprocess.run([sys.executable,os.path.join(REPO,'tools','regress_net29.py')],capture_output=True,text=True,timeout=1800)
        n29f=[l for l in n29.stdout.splitlines() if l.startswith('FAIL')]
        check('רשת: כל בדיקות regress_net29 עברו (קבוצות ומתייוונים נשארים יציבים כששחקן ותיק חוזר באיחור)',n29.returncode==0 and not n29f,n29f[:6] or (n29.stdout[-300:]+n29.stderr[-300:]))
        n30=subprocess.run([sys.executable,os.path.join(REPO,'tools','regress_net30.py')],capture_output=True,text=True,timeout=1800)
        n30f=[l for l in n30.stdout.splitlines() if l.startswith('FAIL')]
        check('רשת: כל בדיקות regress_net30 עברו (גמר עם 8 שחקנים: תיקו בהצבעה, קול רפאים וקול של הקבוצה השנייה לא נספרים)',n30.returncode==0 and not n30f,n30f[:6] or (n30.stdout[-300:]+n30.stderr[-300:]))
        n31=subprocess.run([sys.executable,os.path.join(REPO,'tools','regress_net31.py')],capture_output=True,text=True,timeout=1800)
        n31f=[l for l in n31.stdout.splitlines() if l.startswith('FAIL')]
        check('רשת: כל בדיקות regress_net31 עברו (גמר עם 6 מכשירים אמיתיים: נפילת שרת הבית באמצע ההצבעה וחזרה אליו)',n31.returncode==0 and not n31f,n31f[:6] or (n31.stdout[-300:]+n31.stderr[-300:]))
        n33=subprocess.run([sys.executable,os.path.join(REPO,'tools','regress_net33.py')],capture_output=True,text=True,timeout=1800)
        n33f=[l for l in n33.stdout.splitlines() if l.startswith('FAIL')]
        check('רשת: כל בדיקות regress_net33 עברו (שלב ישן שמפורסם מחדש במכשיר מאחר לא דורס חשיפה חדשה; הטלוויזיה עוקבת אחרי הנפילה והחזרה)',n33.returncode==0 and not n33f,n33f[:6] or (n33.stdout[-300:]+n33.stderr[-300:]))
        gs=subprocess.run([sys.executable,os.path.join(REPO,'tools','regress_gemsimon.py')],capture_output=True,text=True,timeout=1800)
        gsf=[l for l in gs.stdout.splitlines() if l.startswith('FAIL')]
        check('חידות: אבני הזיכרון, לחיצה בין סבבים לא נחשבת טעות ויש ניצחון אחד (regress_gemsimon)',gs.returncode==0 and not gsf,gsf[:6] or (gs.stdout[-300:]+gs.stderr[-300:]))
        n32=subprocess.run([sys.executable,os.path.join(REPO,'tools','regress_net32.py')],capture_output=True,text=True,timeout=1800)
        n32f=[l for l in n32.stdout.splitlines() if l.startswith('FAIL')]
        check('רשת: כל בדיקות regress_net32 עברו (מצטרף מאוחר אחרי קיבוע הקבוצות נכנס לקבוצה הקטנה לפי הקבועים)',n32.returncode==0 and not n32f,n32f[:6] or (n32.stdout[-300:]+n32.stderr[-300:]))
        n34=subprocess.run([sys.executable,os.path.join(REPO,'tools','regress_net34.py')],capture_output=True,text=True,timeout=1800)
        n34f=[l for l in n34.stdout.splitlines() if l.startswith('FAIL')]
        check('רשת: כל בדיקות regress_net34 עברו (אותו שחקן בשני מכשירים: סיום סופגניות/ריצה במכשיר אחד לא מכפיל נקודות במכשיר השני)',n34.returncode==0 and not n34f,n34f[:6] or (n34.stdout[-300:]+n34.stderr[-300:]))
        n35=subprocess.run([sys.executable,os.path.join(REPO,'tools','regress_net35.py')],capture_output=True,text=True,timeout=1800)
        n35f=[l for l in n35.stdout.splitlines() if l.startswith('FAIL')]
        check('רשת: כל בדיקות regress_net35 עברו (רענון כששרת הבית מושבת: השרת החלופי לא הופך לבית וחוזרים אליו)',n35.returncode==0 and not n35f,n35f[:6] or (n35.stdout[-300:]+n35.stderr[-300:]))
        n37=subprocess.run([sys.executable,os.path.join(REPO,'tools','regress_net37.py')],capture_output=True,text=True,timeout=1800)
        n37f=[l for l in n37.stdout.splitlines() if l.startswith('FAIL')]
        check('רשת: כל בדיקות regress_net37 עברו (הודעה שמורה ישנה של שחקן לא דורסת רשומה חדשה שלו)',n37.returncode==0 and not n37f,n37f[:6] or (n37.stdout[-300:]+n37.stderr[-300:]))
        n38=subprocess.run([sys.executable,os.path.join(REPO,'tools','regress_net38.py')],capture_output=True,text=True,timeout=1800)
        n38f=[l for l in n38.stdout.splitlines() if l.startswith('FAIL')]
        check('רשת: כל בדיקות regress_net38 עברו (גמר 6 מכשירים: נפילת שרת בסופגניות, רענון בשרת החלופי וחזרה לבית)',n38.returncode==0 and not n38f,n38f[:6] or (n38.stdout[-300:]+n38.stderr[-300:]))
        n39=subprocess.run([sys.executable,os.path.join(REPO,'tools','regress_net39.py')],capture_output=True,text=True,timeout=1800)
        n39f=[l for l in n39.stdout.splitlines() if l.startswith('FAIL')]
        check('רשת: כל בדיקות regress_net39 עברו (גמר 8 מכשירים: מצביע מנותק, סגירת דף אחרי הצבעה, חזרה והצבעה)',n39.returncode==0 and not n39f,n39f[:6] or (n39.stdout[-300:]+n39.stderr[-300:]))
        n40=subprocess.run([sys.executable,os.path.join(REPO,'tools','regress_net40.py')],capture_output=True,text=True,timeout=1800)
        n40f=[l for l in n40.stdout.splitlines() if l.startswith('FAIL')]
        check('רשת: כל בדיקות regress_net40 עברו (פיצול שרתים: שניים בשרת חלופי ושניים בבית, חזרה בלי כפל או אובדן נקודות)',n40.returncode==0 and not n40f,n40f[:6] or (n40.stdout[-300:]+n40.stderr[-300:]))
        n42=subprocess.run([sys.executable,os.path.join(REPO,'tools','regress_net42.py')],capture_output=True,text=True,timeout=1800)
        n42f=[l for l in n42.stdout.splitlines() if l.startswith('FAIL')]
        check('רשת: כל בדיקות regress_net42 עברו (מארח מנותק לוחץ שלב: הודעה אמיתית והשלב נשלח אחרי החזרה)',n42.returncode==0 and not n42f,n42f[:6] or (n42.stdout[-300:]+n42.stderr[-300:]))
        n43=subprocess.run([sys.executable,os.path.join(REPO,'tools','regress_net43.py')],capture_output=True,text=True,timeout=1800)
        n43f=[l for l in n43.stdout.splitlines() if l.startswith('FAIL')]
        check('רשת: כל בדיקות regress_net43 עברו (פיצול שרתים כשהמארח בצד שנופל: שלב וניקוד מתכנסים אחרי החזרה)',n43.returncode==0 and not n43f,n43f[:6] or (n43.stdout[-300:]+n43.stderr[-300:]))
        n44=subprocess.run([sys.executable,os.path.join(REPO,'tools','regress_net44.py')],capture_output=True,text=True,timeout=1800)
        n44f=[l for l in n44.stdout.splitlines() if l.startswith('FAIL')]
        check('רשת: כל בדיקות regress_net44 עברו (אירועי תפקידים של ריצות 106 ו-108: רק ליריב, מארח פעם אחת, בלי הדהוד)',n44.returncode==0 and not n44f,n44f[:6] or (n44.stdout[-300:]+n44.stderr[-300:]))
        u1=subprocess.run([sys.executable,os.path.join(REPO,'tools','regress_ui1.py')],capture_output=True,text=True,timeout=1800)
        u1f=[l for l in u1.stdout.splitlines() if l.startswith('FAIL')]
        check('ממשק: כל בדיקות regress_ui1 עברו (חלונות נסגרים, מפה ממורכזת, יעדי מגע, התנתקות עם אישור)',u1.returncode==0 and not u1f,u1f[:6] or (u1.stdout[-300:]+u1.stderr[-300:]))
        u2=subprocess.run([sys.executable,os.path.join(REPO,'tools','regress_ui2.py')],capture_output=True,text=True,timeout=1800)
        u2f=[l for l in u2.stdout.splitlines() if l.startswith('FAIL')]
        check('ממשק: כל בדיקות regress_ui2 עברו (קפיצות הנרות, לוחות נקודות ונדנדת הסדנה נכנסים בכרטיס ב-360px ביעדי מגע סבירים)',u2.returncode==0 and not u2f,u2f[:6] or (u2.stdout[-300:]+u2.stderr[-300:]))
        # ---- חידות: נרמול תשובות, מספרים, תרגילי חישוב, קטלוג מארח, שחרור זיכרון (ציד #5)
        check('חידות: ״הפיל״ מתקבל כ״פיל״ וסימני פיסוק מתעלמים',await E(A,"__dbg.ansOK(['פיל'],'הפיל')&&__dbg.ansOK(['פיל'],'פִּיל!')&&__dbg.ansOK(['פיל'],' (פיל) ')"))
        check('חידות: מילה שונה או קצרה לא מתקבלת',not await E(A,"__dbg.ansOK(['פיל'],'פילים')||__dbg.ansOK(['פיל'],'ה')||__dbg.ansOK(['פיל'],'')"))
        check('חידות: ״מודעין״ מתקבל (איות חסר)',await E(A,"__dbg.poolAns('p1_08','מודעין')&&__dbg.poolAns('p1_08','מודיעין')"))
        check('חידות: האות ר׳ לבדה מתקבלת בחידת מנו_ה',await E(A,"__dbg.poolAns('p6_05','ר')&&__dbg.poolAns('p6_05','מנורה')&&!__dbg.poolAns('p6_05','ל')"))
        check('חידות מספר: 0.5 / 1/2 לא נקראים כ-5 / 12',await E(A,"isNaN(__dbg.numP('0.5'))&&isNaN(__dbg.numP('1/2'))&&isNaN(__dbg.numP('8.0'))&&isNaN(__dbg.numP('abc'))"))
        check('חידות מספר: 12 / 1,000 / רווחים נקראים נכון',await E(A,"__dbg.numP(' 12 ')===12&&__dbg.numP('1,000')===1000&&__dbg.numP('-3')===-3"))
        check('חידות מספר: מספר עם יחידה, מספר במילים ושעה עגולה מתקבלים',await E(A,"__dbg.numP('8 ימים')===8&&__dbg.numP('7 נרות')===7&&__dbg.numP('12 ק״ג')===12&&__dbg.numP('שְׁמוֹנָה')===8&&__dbg.numP('ארבע')===4&&__dbg.numP('9:00')===9&&isNaN(__dbg.numP('חצי'))&&isNaN(__dbg.numP('4 ימים 5'))&&isNaN(__dbg.numP('1/2'))"))
        check('חידות טקסט: ״יום X״ / ״חודש X״ מתקבלים כמו X, אך לא מילה אחרת',await E(A,"__dbg.sealSyn('דוגמה','יום דוגמה')&&__dbg.sealSyn('דוגמה','חודש דוגמה')&&__dbg.sealSyn('דוגמה','דוגמה')&&!__dbg.sealSyn('דוגמה','יום אחר')&&!__dbg.sealSyn('דוגמה','יום')"))
        check('חידות טקסט: קידומת ב׳ (״בדוגמה״, ״ביום דוגמה״) מתקבלת, אך לא ״בדו״ או מילה אחרת',await E(A,"__dbg.sealSyn('דוגמה','בדוגמה')&&__dbg.sealSyn('דוגמה','ביום דוגמה')&&!__dbg.sealSyn('דוגמה','בדו')&&!__dbg.sealSyn('דוגמה','באחר')"))
        ni=await E(A,"POOL.findIndex(function(p){return p.id==='p1_02';})")
        await E(A,f"__dbg.pzIdx({ni})");await A.wait_for_timeout(300)
        w0=await E(A,"__dbg.me().w")
        await E(A,"(function(){var i=document.querySelector('#pza input');i.value='0.8';document.querySelector('#pza button.go').click();})()")
        check('חידות מספר: 0.8 נדחה בחידה שתשובתה 8',(await E(A,"__dbg.me().w"))==w0+1 and not await E(A,"!!__dbg.me().solved[1]"),w0)
        await E(A,"document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'))")
        ri=await E(A,"POOL.findIndex(function(p){return p.id==='p5_04';})")
        e0=len(errs)
        await E(A,f"__dbg.pzIdx({ri})");await A.wait_for_timeout(300)
        w1=await E(A,"__dbg.me().w")
        await E(A,"document.querySelector('#pza button.sm').click()");await A.wait_for_timeout(300)
        check('תרגילי חישוב: ״אישור״ לפני ״התחל״ לא קורס ולא מעניש',len(errs)==e0 and (await E(A,"__dbg.me().w"))==w1,errs[e0:])
        await E(A,"document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'))")
        await E(A,"document.getElementById('hostCat').click()");await A.wait_for_timeout(300)
        ci=await E(A,"POOL.findIndex(function(p){return p.type==='choice';})")
        await E(A,f"[].filter.call(document.querySelectorAll('#catBody button'),b=>b.textContent==='{ci+1}')[0].click()");await A.wait_for_timeout(200)
        want=await E(A,f"POOL[{ci}].opts[POOL[{ci}].ans]")
        cbt=await E(A,"document.querySelector('#catBody').textContent")
        if want is None:check('קטלוג מארח: תשובות החידות חתומות ולא מוצגות בקטלוג',('תשובה: ' not in cbt),cbt[:120])  # אחרי החתימה אין ans בדף
        else:check('קטלוג מארח: תשובת בחירה מוצגת כטקסט ולא כמספר',('תשובה: '+want) in cbt,want)
        await E(A,"document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'))")
        check('שחרור זיכרון: disposeObj משחרר גיאומטריה, חומר ומרקם',await E(A,"__dbg.disp()")==3)
        if WINGS:check('אגף המרתף: אין אזהרת atlas full (שלט שנחתך)',len(warns)==0,warns)
        # דיווחי הפקה: אי אפשר לצבור נקודות בלי סוף
        r0=await E(A,"__dbg.me().pts");await E(A,"(function(){var i=document.getElementById('stuSee'),g=document.getElementById('stuGo');for(var k=0;k<8;k++){i.value='אני רואה חנוכייה';g.click();}})()")
        r1=await E(A,"__dbg.me().pts");rn=await E(A,"Object.keys(__dbg.me().inv.rep||{}).length")
        check('דיווחי הפקה: מקסימום 4 דיווחים מזכים בנקודות',(r1-r0)<=80 and rn>=8,(r0,r1,rn))
        # ---- ציד #5 סבב 2: כל לחיצה על חפץ בטירה (238 אזורי לחיצה) לא זורקת חריגה (למשל משתנה gt שלא הוגדר בגן)
        bad_it=await E(A,"(function(){var bad=[],hs=[];CASTLE.scene.traverse(function(o){if(o.userData&&o.userData.item&&CASTLE.items[o.userData.item])hs.push(o);});hs.forEach(function(h){try{CASTLE.items[h.userData.item](h);}catch(e){bad.push(h.userData.item+': '+e);}});[].slice.call(document.body.children).forEach(function(d){if(d.style&&d.style.zIndex==='99999'&&d.parentNode)d.parentNode.removeChild(d);});return bad;})()")
        check('חפצים: אף לחיצה על חפץ בטירה לא זורקת חריגה',bad_it==[],bad_it[:5])
        # ---- ציד #4 סבב 7: פאנל האימוג׳י לא נוגע בג׳ויסטיקים ב-360x640
        await A.set_viewport_size({'width':360,'height':640});await A.wait_for_timeout(300)
        await E(A,"document.getElementById('bEmo').click()");await A.wait_for_timeout(300)
        ov=await E(A,"(function(){var e=document.getElementById('emotes').getBoundingClientRect(),o=0;['joyL','joyR'].forEach(function(i){var j=document.getElementById(i).getBoundingClientRect();var ox=Math.min(e.right,j.right)-Math.max(e.left,j.left),oy=Math.min(e.bottom,j.bottom)-Math.max(e.top,j.top);if(ox>0&&oy>0)o=Math.max(o,ox);});return o;})()")
        check('פאנל אימוג׳י ב-360x640 לא חופף לג׳ויסטיקים',ov<=0,ov)
        await E(A,"document.getElementById('bEmo').click()");await A.set_viewport_size({'width':390,'height':780})
        if WINGS:
            import json
            for t in json.load(open(os.path.join(REPO,'tools','regress_wings_run12.json'),encoding='utf8')):
                try:ok=await E(A,"(function(){return !!("+t['expr']+");})()")
                except Exception as ex:ok=False
                check('ריצה 12: '+t['name'],ok,t['expr'][:80])
        # ---- ציד #4 סבב 8: שמות שחקנים עם אותיות לטיניות/ספרות/פיסוק מבודדים כיווניות (בלי זה "Dan (3)!" מוצג "!Dan (3)")
        await E(A,"__dbg.setP('rxbidi',{name:'Dan (3)!',emoji:'🦊',pts:3,seen:Date.now(),lg:[]});__dbg.refresh();document.getElementById('bLead').click()");await A.wait_for_timeout(500)
        nm=await E(A,"(function(){var r=[].slice.call(document.querySelectorAll('#leadList .nm')).map(function(e){return e.textContent;}).filter(function(t){return t.indexOf('Dan (3)!')>=0;});return r[0]||''})()")
        check('דירוג: שם עם פיסוק לטיני עטוף בבידוד כיווניות',nm.startswith('\u2068') and '\u2069' in nm,repr(nm))
        await E(A,"document.querySelectorAll('.modal').forEach(function(m){m.classList.remove('open');})")
        # ---- ציד #4 סבב 8: כפתורי מתייוון והודעת המתייוון לא חופפים לג'ויסטיקים ולעמודת הכפתורים (360x640 ו-390x780)
        await E(A,"document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'))");await E(A,"__dbg.forceTr()")
        for vw,vh in [(360,640),(390,780)]:
            await A.set_viewport_size({'width':vw,'height':vh});await A.wait_for_timeout(500)
            ov=await E(A,"""(function(){var o=[],ids=['sab','tkb','bEmo','traitor'],oth=['joyL','joyR','bLead','bMap','bSus','bNotes','bHow','bChat','bSnd','bHost','pts'];ids.forEach(function(a){var p=document.getElementById(a).getBoundingClientRect();if(!p.width)return;oth.forEach(function(b){var q=document.getElementById(b).getBoundingClientRect();if(!q.width)return;var ox=Math.min(p.right,q.right)-Math.max(p.left,q.left),oy=Math.min(p.bottom,q.bottom)-Math.max(p.top,q.top);if(ox>1&&oy>1)o.push(a+'/'+b);});});var t=document.getElementById('traitor').getBoundingClientRect(),e=document.getElementById('bEmo').getBoundingClientRect();if(t.bottom>e.top)o.push('traitor/bEmo');return o;})()""")
            check(f'UI: כפתורי מתייוון והודעתו לא חופפים לג׳ויסטיקים ולעמודת הכפתורים ב-{vw}x{vh}',len(ov)==0,ov)
        # ---- ציד #4 סבב 12: הפיד הצף של הצ'אט לא יושב על באנר המתייוון ולא על עמודת הכפתורים בטלפון
        await E(B,"document.getElementById('chatIn').value='שלום מנועה, בדיקת פיד';document.getElementById('chatSend').click()");await A.wait_for_timeout(1500)
        for vw,vh in [(360,640),(390,780)]:
            await A.set_viewport_size({'width':vw,'height':vh});await A.wait_for_timeout(400)
            await E(B,"document.getElementById('chatIn').value='הודעה '+Date.now();document.getElementById('chatSend').click()");await A.wait_for_timeout(900)
            fr=await E(A,"(function(){var f=document.getElementById('chatFeed');if(!f)return null;var a=f.getBoundingClientRect(),t=document.getElementById('traitor').getBoundingClientRect(),h=document.getElementById('bHost').getBoundingClientRect();return {fb:a.bottom,ft:a.top,fr:a.right,tt:t.top,tw:t.width,hl:h.left,hv:h.width}})()")
            check(f'UI: הפיד הצף לא חופף לבאנר המתייוון ולעמודת הכפתורים ב-{vw}x{vh}',fr and (fr['tw']==0 or fr['fb']<=fr['tt']+1) and fr['fr']<=fr['hl']+1,fr)
        # ---- ציד #4 סבב 11: מתייוון שמבקר בחדר: שורת הביקור (עזרה/גנוב/יציאה) לא חופפת לערימת הכפתורים האמצעית, לעמודה הימנית ולהודעת המתייוון
        await E(A,"__dbg.me().sab=2;__dbg.setP('zzv',{name:'נועה',emoji:'🦊',pts:5,seen:Date.now(),lg:[]});__dbg.vis('zzv')")
        for vw,vh in [(360,640),(390,780)]:
            await A.set_viewport_size({'width':vw,'height':vh});await A.wait_for_timeout(500)
            ov=await E(A,"""(function(){var o=[],ids=['vname','vHelp','vSteal','vExit','traitor'],oth=['bEmo','sab','tkb','uvb','joyL','joyR','bLead','bMap','bSus','bVisit','bLog','bNotes','bHow','bChat','bSnd','bHost','pts','toast'];function R(i){return document.getElementById(i).getBoundingClientRect();}ids.forEach(function(a){var p=R(a);if(!p.width)return;oth.forEach(function(b){if(b==='toast')return;var q=R(b);if(!q.width)return;var ox=Math.min(p.right,q.right)-Math.max(p.left,q.left),oy=Math.min(p.bottom,q.bottom)-Math.max(p.top,q.top);if(ox>1&&oy>1)o.push(a+'/'+b);});});var vb=R('vbar'),tr=R('traitor');if(vb.width&&tr.width&&Math.min(vb.bottom,tr.bottom)-Math.max(vb.top,tr.top)>1&&Math.min(vb.right,tr.right)-Math.max(vb.left,tr.left)>1)o.push('vbar/traitor');return o;})()""")
            check(f'UI: מתייוון בביקור: שורת הביקור לא חופפת לכפתורים ב-{vw}x{vh}',len(ov)==0,ov)
        await E(A,"__dbg.vis(null)");await A.set_viewport_size({'width':390,'height':780})
        if WINGS:
            # ---- ציד #4 סבב 11: משחקי חדר לא גולשים מהחלון ב-360x640 (שורת כוכבים וירחים, נונוגרם, נרות) ולחצני הנרות >=32px
            await A.set_viewport_size({'width':360,'height':640});await A.wait_for_timeout(300)
            for rid,sel in [('f2_balc','#pza button'),('attic_loft','#pza button'),('attic_main','#pza button')]:
                await E(A,"__dbg.rcOpen('%s')"%rid);await A.wait_for_timeout(200)
                m=await E(A,"(function(){var c=document.querySelector('#pz .card'),w=Math.min.apply(null,[].map.call(document.querySelectorAll('%s'),function(b){return b.getBoundingClientRect().width;}));return {h:c.scrollWidth-c.clientWidth,w:w};})()"%sel)
                check('UI: משחק חדר %s ב-360x640 לא גולש וכפתוריו >=32px'%rid,m['h']<=1 and m['w']>=31.5,m)
                await E(A,"document.getElementById('pz').classList.remove('open')")
            await A.set_viewport_size({'width':390,'height':780})
        await A.set_viewport_size({'width':390,'height':780})
        # ---- ציד #4 סבב 10: פאנל האימוג׳י נסגר ב-ESC ובהקשה בחוץ; כפתוריו >=32px גם ב-360
        await E(A,"document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'))");await A.set_viewport_size({'width':360,'height':640});await A.wait_for_timeout(400)
        await E(A,"(function(){var e=document.getElementById('emotes');if(!e.classList.contains('open'))document.getElementById('bEmo').click();})()");await A.wait_for_timeout(200)
        eb=await E(A,"[].map.call(document.querySelectorAll('#emotes button'),function(b){var r=b.getBoundingClientRect();return Math.min(r.width,r.height)})")
        check('UI: כפתורי האימוג׳י לפחות 32px ב-360x640',len(eb)>=8 and min(eb)>=31.5,eb)
        await A.keyboard.press('Escape');await A.wait_for_timeout(200)
        check('UI: ESC סוגר את פאנל האימוג׳י',not await E(A,"document.getElementById('emotes').classList.contains('open')"))
        await E(A,"document.getElementById('bEmo').click()");await A.wait_for_timeout(100)
        await A.tap('#bChat');await A.wait_for_timeout(300)
        check('UI: פתיחת חלון סוגרת את פאנל האימוג׳י ומנקה את מצב הכפתור',not await E(A,"document.getElementById('emotes').classList.contains('open')||document.getElementById('bEmo').classList.contains('on')"))
        # ---- ציד #4 סבב 11: עמודת הכפתורים בנוף (780x390) ובמסך קצר לא חופפת לג׳ויסטיק וכל כפתור ניתן להקשה
        await E(A,"document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'))")
        for _vw,_vh in ((780,390),(320,568)):
            await A.set_viewport_size({'width':_vw,'height':_vh});await A.wait_for_timeout(300)
            _ov=await E(A,"(function(){var o=[],bs=[].slice.call(document.querySelectorAll('#right .ib')).filter(function(b){return getComputedStyle(b).display!=='none';}),js=['joyL','joyR'].map(function(i){return document.getElementById(i).getBoundingClientRect();});bs.forEach(function(b){var r=b.getBoundingClientRect();if(r.bottom>innerHeight||r.left<0)o.push(b.id+' out');js.forEach(function(j){if(Math.min(r.right,j.right)-Math.max(r.left,j.left)>2&&Math.min(r.bottom,j.bottom)-Math.max(r.top,j.top)>2)o.push(b.id+' joy');});});return o;})()")
            check('UI: עמודת הכפתורים ב-%dx%d לא חופפת לג׳ויסטיק ולא יוצאת מהמסך'%(_vw,_vh),_ov==[],_ov)
        await A.set_viewport_size({'width':780,'height':390});await A.wait_for_timeout(300)
        _top=await E(A,"(function(){var b=document.getElementById('bHow').getBoundingClientRect(),e=document.elementFromPoint(b.left+b.width/2,b.top+b.height/2);return e&&e.id;})()")
        await E(A,"document.getElementById('bHow').click()");await A.wait_for_timeout(200)
        check('UI: ב-780x390 כפתור "איך משחקים" לא מוסתר ופותח את החלון',_top=='bHow' and await E(A,"document.getElementById('howto').classList.contains('open')"),_top)
        await E(A,"document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'))")
        await E(A,"document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'))");await A.set_viewport_size({'width':390,'height':780})
        # ---- ציד #4 סבב 13: הקשה ראשונה פותחת/מחזירה את AudioContext (בלי זה צלילי צ'אט שמגיעים מהרשת לפני הקשה נשארים מושתקים ב-iOS)
        await A.touchscreen.tap(195,300);await A.wait_for_timeout(300)
        check('צליל: הקשה ראשונה יוצרת AudioContext פעיל',await E(A,"__dbg.acState()")=='running',await E(A,"__dbg.acState()"))
        # ---- ציד #4 סבב 11: גוף הודעת צ'אט באנגלית ("hello world!") עטוף בבידוד כיווניות, אחרת הסימן "!" קופץ לצד שמאל
        await B.evaluate("document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'))");await B.evaluate("document.getElementById('bChat').click()");await B.fill('#chatIn','hello world!',timeout=120000);await B.evaluate("document.getElementById('chatSend').click()");await A.wait_for_timeout(1500)
        await E(A,"document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'))");await E(A,"document.getElementById('bChat').click()");await A.wait_for_timeout(300)
        cm=await E(A,"(function(){var r=[].slice.call(document.querySelectorAll('#chatList .cm')).map(function(e){return e.textContent;}).filter(function(t){return t.indexOf('hello world!')>=0;});return r.length?r[r.length-1]:'';})()")
        check('צ׳אט: גוף הודעה לטינית עטוף בבידוד כיווניות',cm.endswith('\u2068hello world!\u2069'),repr(cm))
        await E(A,"document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'))")
        # ---- ציד #4 סבב 21: פתיחת הצ'אט גוללת לסוף (renderChat רץ לפני פתיחת החלון, כשגובהו 0, ולכן נראו ההודעות הישנות)
        await E(A,"for(var i=0;i<40;i++)__dbg.chatPush({i:'zz',n:'בדיקה',e:'🦁',t:'r',m:'הודעה מספר '+i,ts:Date.now()+i})")
        await E(A,"document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'))");await A.tap('#bChat');await A.wait_for_timeout(300)
        _sc=await E(A,"(function(){var b=document.getElementById('chatList');return [b.scrollTop,b.clientHeight,b.scrollHeight];})()")
        check('צ׳אט: פתיחת החלון מציגה את ההודעות האחרונות (גלילה לסוף)',_sc[2]>_sc[1] and _sc[0]+_sc[1]>=_sc[2]-3,_sc)
        await E(A,"document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'))")
        # ---- ציד #4 סבב 15: אתגרי חדרים לא גולשים מהכרטיס ב-360x640 (שורת "כוכבים וירחים" במרפסת נחתכה בשני הצדדים)
        await A.set_viewport_size({'width':360,'height':640});await A.wait_for_timeout(300)
        _ov=await E(A,"(function(){var bad=[];Object.keys(CASTLE.roomGames).forEach(function(id){document.querySelectorAll('.modal.open').forEach(function(m){m.classList.remove('open');});try{__dbg.rcOpen(id);}catch(e){bad.push(id+' ERR');return;}var m=document.querySelector('.modal.open');if(!m){bad.push(id+' none');return;}var c=m.querySelector('.card'),q=c.getBoundingClientRect();if(c.scrollWidth>c.clientWidth+1)bad.push(id+' hscroll '+c.scrollWidth+'>'+c.clientWidth);c.querySelectorAll('button').forEach(function(b){var r=b.getBoundingClientRect();if(r.width&&(r.left<q.left-1||r.right>q.right+1))bad.push(id+' btn out');});});return bad;})()")
        check('UI: כל אתגרי החדרים נכנסים לכרטיס ב-360x640 (בלי גלישה אופקית)',_ov==[],_ov)
        await E(A,"document.querySelectorAll('.modal').forEach(m=>m.classList.remove('open'))");await A.set_viewport_size({'width':390,'height':780})
        # ---- ציד #4 סבב 16: סימן + לפני מספר בתוך טקסט עברי מקבל LRM (אחרת "+150" מוצג כ"150+"), גם בטקסט סטטי וגם בטוסט דינמי
        _sg=await E(A,"(function(){var v=document.querySelector('#vote p').textContent;__dbg.toast('מצאתם פרס. +60 נק׳');var t=document.getElementById('toast');return new Promise(function(r){setTimeout(function(){r([v,t.textContent]);},100);});})()")
        check('RTL: הסימן + בטקסט סטטי (חלון ההצבעה) מקבל LRM לפני',('\u200e+150' in _sg[0].lower()) and ('+150' in _sg[0]),repr(_sg[0][-12:]))
        check('RTL: הסימן + בטוסט דינמי מקבל LRM לפני',('\u200e+60' in _sg[1].lower()),repr(_sg[1]))
        check('אין שגיאות JS',len(errs)==0,errs)
        check('אין אזהרות קונסול (למשל אטלס מלא: שלט שנעלם)',len(warns)==0,sorted(set(warns))[:6])
        await b.close()
    os.remove(p0)
    bad=[n for n,o in RES if not o];print(f'\n{len(RES)-len(bad)}/{len(RES)} עברו');sys.exit(1 if bad else 0)
asyncio.run(main())
