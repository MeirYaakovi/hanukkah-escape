addWing('r15_basement',function(C){
  /* ריצה 15: מרתף. שני משחקי חדר חדשים (מתחלפים 50/50 עם הקיים; CASTLE.r15force=true כופה) וחמישה חפצים. */
  try{
  var T=C.THREE,FY=-3.6,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];
  function F(k,room){C.feat['basement_r15_'+k]=room;C.feats&&C.feats.push('r15:basement-'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6),gT=new T.TorusGeometry(1,.4,6,12);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,FY+y,z);g.rotation.y=ry||0;g.userData.keep=true;g.userData.r15=1;scene.add(g);return g;}
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  function ihit(it,x,y,z,r){var h;C.atY(FY,function(){h=C.mkHit(it,x,y,z,r);});h.material.visible=false;return h;}
  function item(key,x,y,z,r,msgs,fn){C.items[key]=function(){say(key,msgs);C.sfx('pick');if(fn)fn();};ihit(key,x,y,z,r);}
  function blip(a,b,d){try{if(typeof tone==='function'){tone(a,d||.12,'sine',.05,0);if(b)tone(b,d||.12,'sine',.04,.08);}}catch(e){}}
  function inRoom(id){try{return curRoom&&curRoom.id===id;}catch(e){return true;}}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
  var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';
  function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
  function variant(id,slug,fn){var old=null,last=null,cur=null;
    var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(clearTimeout);}last=g;
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
      g.later=function(f,ms){var t=setTimeout(function(){if(!g.dead)f();},ms);g.tm.push(t);return t;};
      if(old&&!old.isR15&&!C.r15force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR15=true;
    nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    function inst(){var c=C.roomGames[id];if(c!==nf){old=c&&!c.isR15?c:old;C.roomGames[id]=nf;}}
    inst();F('game_'+slug,id);
    function re(){setTimeout(inst,80);}
    if(document.readyState==='complete')re();else window.addEventListener('load',re);}
  var anims=[];C.winAnim.push(function(t){for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* היקב: "משקל החביות" - בוחרים חביות שסכום המשקל שלהן שווה ליעד */
  variant('b_cellar','barrels',function(box,g){
    head(box,'🛢️ משקל החביות','על כל חבית רשום משקל בק"ג. סמנו חביות כך שסכומן יהיה בדיוק היעד. חריגה מהיעד מאפסת את הבחירה.');
    var w=[],i,t=0;for(i=0;i<6;i++)w.push(2+Math.floor(Math.random()*8));
    var idx=shuf([0,1,2,3,4,5]).slice(0,3);idx.forEach(function(k){t+=w[k];});
    var sel={},sum=0,info=el('div','text-align:center;font-size:17px;margin:6px 0;color:#bfe3ff',null,box);
    var grid=el('div','display:grid;grid-template-columns:repeat(3,92px);gap:10px;justify-content:center',null,box),bs=[];
    function draw(){info.textContent='יעד: '+t+' ק"ג | נבחר: '+sum;}
    function reset(){sel={};sum=0;bs.forEach(function(b){b.style.background='rgba(255,255,255,.1)';});draw();}
    function tap(k){if(g.dead)return;if(sel[k]){delete sel[k];sum-=w[k];bs[k].style.background='rgba(255,255,255,.1)';}
      else{sel[k]=1;sum+=w[k];bs[k].style.background='rgba(200,140,60,.55)';C.sfx('pick');}
      draw();
      if(sum===t)g.later(function(){g.win('המשקל מדויק: '+t+' ק"ג.');},250);
      else if(sum>t){C.sfx('bad');bs[k].style.background='rgba(220,70,70,.6)';g.later(reset,450);}}
    w.forEach(function(v,k){var b=el('button',BTN+'height:84px;font-size:22px','🛢️ '+v,grid);b.onclick=function(){tap(k);};bs.push(b);});
    draw();
    g.solve=function(){reset();idx.forEach(function(k){bs[k].click();});};
  });
  /* המעבר הסודי: "זוגות החותמות" - משחק זיכרון של זוגות */
  variant('b_secret','sealpairs',function(box,g){
    head(box,'🔑 זוגות החותמות','הפכו שני קלפים. אם הסמלים זהים הם נשארים גלויים. מצאו את כל ששת הזוגות.');
    var S=['🕎','🍩','🪙','🔑','🕯️','🎲'],deck=shuf(S.concat(S)),open=[],found=0,busy=false,tries=0;
    var info=el('div','text-align:center;font-size:16px;margin:6px 0;color:#bfe3ff',null,box);
    var grid=el('div','display:grid;grid-template-columns:repeat(4,68px);gap:8px;justify-content:center',null,box),bs=[];
    function draw(){info.textContent='זוגות: '+found+'/6 | ניסיונות: '+tries;}
    function show(k,on){bs[k].textContent=on?deck[k]:'❓';bs[k].style.background=on?'rgba(230,190,90,.35)':'rgba(255,255,255,.1)';}
    function tap(k){if(g.dead||busy||bs[k].dataset.ok||open.indexOf(k)>=0)return;
      open.push(k);show(k,true);C.sfx('pick');
      if(open.length===2){tries++;var a=open[0],b=open[1];
        if(deck[a]===deck[b]){bs[a].dataset.ok=bs[b].dataset.ok=1;bs[a].style.background=bs[b].style.background='rgba(80,180,110,.45)';open=[];found++;draw();
          if(found>=6)g.later(function(){g.win('כל הזוגות נמצאו ב-'+tries+' ניסיונות.');},300);}
        else{busy=true;draw();g.later(function(){show(a,false);show(b,false);open=[];busy=false;},700);}}}
    deck.forEach(function(s,k){var b=el('button',BTN+'height:68px;font-size:28px','❓',grid);b.onclick=function(){tap(k);};bs.push(b);});
    draw();
    g.solve=function(){g.tm.forEach(clearTimeout);busy=false;open.forEach(function(k){show(k,false);});open=[];
      S.forEach(function(s){var ks=[];deck.forEach(function(d,k){if(d===s)ks.push(k);});bs[ks[0]].click();bs[ks[1]].click();});};
  });

  /* ===== חפצים ===== */
  /* מסדרון: כד חרס עם עכביש שיורד ועולה על חוט */
  try{var a1=gp(2.2,0,18.55,0),sp=new T.Group(),th;
    ad(a1,gC,sm(0x9a5a34,.9),.17,.3,.17,0,.15,0);ad(a1,gT,sm(0x9a5a34,.9),.17,.17,.17,0,.3,0).rotation.x=PI/2;
    th=ad(a1,gB,sm(0xdddddd,.5),.004,1,.004,0,2.2,0);
    sp.position.set(0,1.95,0);a1.add(sp);ad(sp,gS,sm(0x111111,.7),.05,.045,.06,0,0,0);ad(sp,gS,sm(0x111111,.7),.03,.03,.03,0,.01,.06);
    for(var l=0;l<4;l++){var s=l<2?-1:1;ad(sp,gB,sm(0x111111,.7),.1,.006,.006,s*.07,0,(l%2?.03:-.03)).rotation.z=s*.4;}
    var dr=0;anims.push(function(t){if(!inRoom('basement_hall'))return;dr=Math.max(0,dr-.012);var y=1.95+Math.sin(t*.7)*.15-dr*.2;sp.position.y=y;th.scale.y=2.45-y;th.position.y=(2.45+y)/2;sp.rotation.y=Math.sin(t*1.3)*.5;});
    item('b15_spider',2.2,.9,18.8,.7,['כד חרס ישן ועכביש שיורד על חוט 🕷️. הוא עושה כאן את שלו.','העכביש קופץ למעלה. אין לו שום עניין בחנוכה.','קורים בפינה. מישהו לא ניקה פה מאז המכבים.'],function(){dr=1.5;blip(1200,900,.06);});
    F('spider','basement_hall');}catch(e){}

  /* חדר הדוודים: צינור מטפטף עם שלולית */
  try{var a2=gp(-3.4,0,29.5,PI),dp=[],pu;
    ad(a2,gC,sm(0x6a5a50,.6,.6),.05,1.0,.05,0,1.0,0).scale.y=1.0;ad(a2,gC,sm(0x6a5a50,.6,.6),.05,.25,.05,0,2.0,.25).rotation.x=PI/2;
    ad(a2,gT,sm(0x8a7a60,.5,.7),.06,.06,.06,0,1.5,0);
    var dm=new T.MeshStandardMaterial({color:0x7ab8e8,roughness:.1,transparent:true,opacity:.85});
    for(var i=0;i<2;i++){var d=ad(a2,gS,dm,.015,.025,.015,0,1.95,.45);d.userData.p=i/2;dp.push(d);}
    pu=ad(a2,gC,new T.MeshStandardMaterial({color:0x5a98c8,roughness:.1,transparent:true,opacity:.7}),.05,.004,.05,0,.01,.45);
    var bs2=0;anims.push(function(t){if(!inRoom('b_boiler'))return;bs2=Math.max(0,bs2-.01);for(var i=0;i<2;i++){var u=(t*(.9+bs2*2)+dp[i].userData.p)%1;dp[i].position.set(0,1.95-u*u*1.93,.45);}
      var r=((t*.9+.0)%1);pu.scale.set(.05+r*.1,.004,.05+r*.1);});
    item('b15_drip',-3.4,1.1,29.3,.6,['צינור מטפטף 💧. טיפה אחרי טיפה, בלי הפסקה.','מישהו שם דלי מתחת. הדלי כבר עלה על גדותיו.','טפטוף קצבי. אפשר לכוון לפיו שעון.'],function(){bs2=1.2;blip(1400,800,.05);});
    F('drip','b_boiler');}catch(e){}

  /* מחסן: מדף חנוכיות קטנות עם נרות מהבהבים */
  try{var a3=gp(7.6,0,29.55,PI),fls=[];
    ad(a3,gB,sm(0x5a3a1c,.9),1.5,.05,.3,0,1.2,0);ad(a3,gB,sm(0x5a3a1c,.9),1.5,.05,.3,0,1.8,0);
    ad(a3,gB,sm(0x4a2c14,.9),.05,.7,.25,-.7,1.5,0);ad(a3,gB,sm(0x4a2c14,.9),.05,.7,.25,.7,1.5,0);
    var gm=sm(0xc8a040,.35,.8),fm=new T.MeshBasicMaterial({color:0xffc040});
    for(var n=0;n<3;n++){var cx=-.45+n*.45,cy=n===1?1.83:1.23;
      ad(a3,gB,gm,.3,.025,.08,cx,cy+.02,0);for(var c=0;c<4;c++){var px=cx-.12+c*.08;ad(a3,gB,sm(0xf0e8d0,.9),.012,.05,.012,px,cy+.06,0);fls.push(ad(a3,gS,fm,.009,.016,.009,px,cy+.1,0));}}
    anims.push(function(t){if(!inRoom('b_storage'))return;for(var i=0;i<fls.length;i++){fls[i].scale.set(.009+Math.sin(t*14+i*1.9)*.002,.016+Math.sin(t*9+i*2.3)*.004,.009);}});
    item('b15_shelf',7.6,1.5,29.3,.8,['מדף חנוכיות קטנות 🕎. כל אחת מהן הייתה של דור אחר.','שלוש חנוכיות ושתים עשרה להבות קטנות. הן לא נגמרות.','מישהו סידר אותן לפי גובה. כנראה אותו מישהו שאכל את הסופגניות.'],function(){blip(900,1200,.08);});
    F('shelf','b_storage');}catch(e){}

  /* חדר הכביסה: חבל כביסה עם גרביים מתנדנדות */
  try{var a4=gp(-11.4,0,36.9,0),sk=[];
    ad(a4,gB,sm(0x6a5a40,.9),1.9,.012,.012,0,2.0,0);
    var cols=[0xc04040,0x4a7ad0,0xe0b030,0x4aa86a,0x9a4ac0];
    for(var q=0;q<5;q++){var sg=new T.Group();sg.position.set(-.75+q*.37,2.0,.02);a4.add(sg);
      ad(sg,gB,sm(cols[q],.9),.07,.2,.02,0,-.1,0);ad(sg,gB,sm(cols[q],.9),.1,.07,.02,.015,-.22,0);ad(sg,gB,sm(0x8a6a48,.8),.015,.04,.025,0,0,0);sk.push(sg);}
    var sw=0;anims.push(function(t){if(!inRoom('b_laundry'))return;sw=Math.max(0,sw-.008);for(var i=0;i<5;i++)sk[i].rotation.z=Math.sin(t*1.4+i*.9)*(.05+sw*.35);});
    item('b15_socks',-11.4,1.7,36.7,.9,['חבל כביסה עם גרביים צבעוניות 🧦. אף אחת מהן לא מצאה את הזוג שלה.','הגרביים מתנדנדות מרוח קלה. גם בלי כביסה הן מתייבשות לנצח.','כתוב על אחת: "גרב סגולה אחת זה לא זוג".'],function(){sw=1;blip(500,650,.08);});
    F('socks','b_laundry');}catch(e){}

  /* כספת: מצלמת אבטחה מסתובבת עם נורית אדומה */
  try{var a5=gp(-3.4,0,37.62,PI),cam=new T.Group(),led;
    ad(a5,gB,sm(0x303036,.6,.5),.14,.14,.1,0,2.5,0);
    cam.position.set(0,2.35,.05);a5.add(cam);
    ad(cam,gB,sm(0x24242a,.5,.6),.12,.1,.22,0,0,.12);ad(cam,gC,sm(0x0a0a10,.4,.2),.035,.02,.035,0,0,.24).rotation.x=PI/2;
    led=ad(cam,gS,new T.MeshBasicMaterial({color:0xff2020}),.012,.012,.012,.04,.05,.2);
    var al=0;anims.push(function(t){if(!inRoom('b_vault'))return;al=Math.max(0,al-.01);cam.rotation.y=Math.sin(t*.6)*(.7+al*.3)+al*Math.sin(t*12)*.15;var k=Math.sin(t*(3+al*8))>0?1:.15;led.scale.setScalar(.012*k+.002);});
    item('b15_cam',-3.4,2.4,37.3,.8,['מצלמת אבטחה 📹. היא סורקת את הכספת מצד לצד.','הנורית האדומה מהבהבת. מישהו אולי צופה בכם.','המצלמה לא מקליטה. היא הותקנה רק כדי להלחיץ.'],function(){al=1.4;blip(1800,1300,.06);});
    F('cam','b_vault');}catch(e){}
  }catch(e){console.error('r15_basement',e);}
});
