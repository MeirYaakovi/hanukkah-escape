addWing('r54_basement',function(C){
  /* ריצה 54: מרתף. שני משחקים חדשים (50/50; CASTLE.r54force=true כופה) וארבעה חפצים. */
  try{
  var T=C.THREE,FY=-3.6,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['basement_r54_'+k]=room;C.feats.push('r54:basement-'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6),gK=new T.ConeGeometry(1,1,5);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,FY+y,z);g.rotation.y=ry||0;g.userData.keep=true;g.userData.r54=1;scene.add(g);return g;}
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  function ihit(it,x,y,z,r){var h;C.atY(FY,function(){h=C.mkHit(it,x,y,z,r);});h.material.visible=false;return h;}
  function item(key,x,y,z,r,msgs,fn){C.items[key]=function(){say(key,msgs);C.sfx('pick');if(fn)fn();};ihit(key,x,y,z,r);}
  function blip(a,b,d){try{if(typeof tone==='function'){tone(a,d||.12,'sine',.05,0);if(b)tone(b,d||.12,'sine',.04,.08);}}catch(e){}}
  function inRoom(id){try{return curRoom&&curRoom.id===id;}catch(e){return true;}}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';
  function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
  function variant(id,slug,fn){var old=null,last=null,cur=null;
    var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(clearTimeout);}last=g;
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
      g.later=function(f,ms){var t=setTimeout(function(){if(!g.dead)f();},ms);g.tm.push(t);return t;};
      if(old&&!C.r54force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    C.r54games=C.r54games||{};C.r54games[id]=nf;nf.roomId=id;nf.isR24=true;nf.isR54=true;
    nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    function inst(){var c=C.roomGames[id];if(c!==nf){old=c||old;C.roomGames[id]=nf;}}
    inst();F('game_'+slug,id);
    function re(){setTimeout(inst,120);}
    if(document.readyState==='complete')re();else window.addEventListener('load',re);}
  var anims=[];C.winAnim.push(function(t){for(var i=0;i<anims.length;i++)anims[i](t);});

  var STILL=[-12.3,25.0,PI/2],FUSE=[-2.5,29.66,PI],GARG=[-6.2,18.75,0],CROWN=[1.6,32.3,0];

  /* ===== משחקים ===== */
  /* חדר הדוודים: "סותמים דליפות" - צינורות מטפטפים, לוחצים לפני שהלחץ עולה; 10 סתימות */
  variant('b_boiler','leaks',function(box,g){
    head(box,'💧 סותמים דליפות','צינורות הדוד מתחילים לדלוף! לחצו על כל צינור מטפטף לפני שהלחץ עולה. סתמו 10 דליפות. שלוש דליפות שהוחמצו מאפסות את הספירה.');
    var N=9,leak,sealed,press,over=false,tok=0;
    var info=el('div','text-align:center;font-size:16px;min-height:24px;color:#bfe3ff;margin:4px 0','',box);
    var grid=el('div','display:grid;grid-template-columns:repeat(3,84px);gap:8px;justify-content:center;margin:8px 0',null,box),bt=[];
    function ref(){info.textContent='נסתמו: '+sealed+' מתוך 10  ·  לחץ: '+'▮'.repeat(press)+'▯'.repeat(3-press);
      for(var i=0;i<N;i++){var L=!!leak[i];bt[i].textContent=L?'💧':'🔧';bt[i].style.background=L?'rgba(255,90,60,.55)':'rgba(255,255,255,.1)';}}
    function fresh(){leak=[];for(var i=0;i<N;i++)leak[i]=0;sealed=0;press=0;over=false;ref();}
    function spawn(i){if(i==null){var f=[];for(var k=0;k<N;k++)if(!leak[k])f.push(k);if(!f.length||f.length<N-3)return -1;i=f[Math.floor(Math.random()*f.length)];}
      var t=++tok;leak[i]=t;ref();
      g.later(function(){if(leak[i]!==t||over)return;leak[i]=0;press++;C.sfx('bad');blip(180,120,.12);
        if(press>=3){info.textContent='הלחץ התפוצץ! מתחילים מחדש.';over=true;g.later(function(){fresh();tick();},900);}else ref();},1900);return i;}
    function tick(){if(g.dead||over)return;spawn();g.later(tick,650+Math.random()*450);}
    for(var i=0;i<N;i++){(function(i){var b=el('button',BTN+'width:84px;height:68px;font-size:28px',null,grid);bt.push(b);
      b.onclick=function(){if(g.dead||over)return;if(!leak[i]){C.sfx('bad');return;}leak[i]=0;sealed++;C.sfx('pick');blip(500+sealed*40,0,.05);ref();
        if(sealed>=10){over=true;info.textContent='כל הצינורות אטומים!';blip(600,900,.15);g.later(function(){g.win('הדליפות נסתמו.');},400);}};})(i);}
    fresh();g.later(tick,700);
    g.solve=function(){over=false;sealed=9;var i=0;leak[i]=0;spawn(i);bt[i].click();};
  });
  /* חדר הכביסה: "שלוש בשורה" - חולצות נגד גרביים, מנצחים את הדוד */
  variant('b_laundry','tictac',function(box,g){
    head(box,'👕 שלוש בשורה','אתם החולצות 👕 והמחשב הוא הגרביים 🧦. הרכיבו שלוש בשורה (שורה, עמודה או אלכסון) לפני שהוא מצליח. בתיקו או בהפסד הלוח מתאפס.');
    var B,over=false,W=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
    var info=el('div','text-align:center;font-size:16px;min-height:24px;color:#bfe3ff;margin:4px 0','',box);
    var grid=el('div','display:grid;grid-template-columns:repeat(3,80px);gap:8px;justify-content:center;margin:8px 0;direction:ltr',null,box),bt=[];
    function win(p){for(var i=0;i<8;i++){var w=W[i];if(B[w[0]]===p&&B[w[1]]===p&&B[w[2]]===p)return true;}return false;}
    function full(){for(var i=0;i<9;i++)if(!B[i])return false;return true;}
    function ref(){for(var i=0;i<9;i++)bt[i].textContent=B[i]==='P'?'👕':B[i]==='C'?'🧦':'';}
    function fresh(){B=[];for(var i=0;i<9;i++)B[i]='';over=false;info.textContent='תורכם';ref();}
    function find(p){for(var k=0;k<8;k++){var w=W[k],c=0,e=-1;for(var j=0;j<3;j++){if(B[w[j]]===p)c++;else if(!B[w[j]])e=w[j];}if(c===2&&e>=0)return e;}return -1;}
    function cpu(){if(over)return;var m=find('C');if(m<0&&Math.random()<.65)m=find('P');
      if(m<0&&!B[4]&&Math.random()<.6)m=4;
      if(m<0){var f=[];for(var i=0;i<9;i++)if(!B[i])f.push(i);m=f[Math.floor(Math.random()*f.length)];}
      B[m]='C';ref();blip(300,0,.05);
      if(win('C')){over=true;info.textContent='הגרביים ניצחו! מתחילים מחדש.';C.sfx('bad');g.later(fresh,1000);}
      else if(full()){over=true;info.textContent='תיקו. מתחילים מחדש.';g.later(fresh,1000);}else info.textContent='תורכם';}
    function play(i){if(g.dead||over||B[i])return;B[i]='P';C.sfx('pick');ref();
      if(win('P')){over=true;info.textContent='שלוש חולצות בשורה!';blip(600,900,.15);g.later(function(){g.win('הכביסה נוצחה.');},400);return;}
      if(full()){over=true;info.textContent='תיקו. מתחילים מחדש.';g.later(fresh,1000);return;}
      over=true;g.later(function(){over=false;cpu();},450);}
    for(var i=0;i<9;i++){(function(i){var b=el('button',BTN+'width:80px;height:80px;font-size:34px',null,grid);bt.push(b);b.onclick=function(){play(i);};})(i);}
    fresh();
    g.solve=function(){fresh();B[0]='P';B[1]='P';B[3]='C';B[4]='C';ref();bt[2].click();};
  });

  /* ===== חפצים ===== */
  var COPPER=sm(0xb8683a,.4,.7,0),BRASS=sm(0xc9a24a,.35,.7,0),WOOD=sm(0x7a5230,.85),DKWOOD=sm(0x4a2f18,.9),STONE=sm(0x6b6760,.95),GLASS=new T.MeshStandardMaterial({color:0xcfe8f0,roughness:.1,transparent:true,opacity:.35,depthWrite:false});
  /* יקב: מזקק נחושת קטן עם טיפות שנוטפות לבקבוק */
  try{var q1=gp(STILL[0],0,STILL[1],STILL[2]),fire=new T.MeshBasicMaterial({color:0xff8a2a}),liq=new T.MeshStandardMaterial({color:0x8a1030,roughness:.3,transparent:true,opacity:.85}),dropM=new T.MeshBasicMaterial({color:0xd8506a});
    ad(q1,gB,STONE,.62,.42,.5,0,.21,0);ad(q1,gB,fire,.22,.14,.02,0,.17,.255);
    ad(q1,gC,COPPER,.24,.3,.24,0,.57,0);var dome=ad(q1,gS,COPPER,.22,.2,.22,0,.86,0);ad(q1,gC,COPPER,.05,.08,.05,0,1.06,0);
    var neck=ad(q1,gC,COPPER,.035,.34,.035,.2,1.05,0);neck.rotation.z=-1.15;
    ad(q1,gC,COPPER,.035,.55,.035,.36,.75,0);
    ad(q1,gC,GLASS,.09,.2,.09,.36,.12,0);var lq=ad(q1,gC,liq,.075,.02,.075,.36,.03,0);
    var dr=ad(q1,gS,dropM,.02,.03,.02,.36,.45,0);
    anims.push(function(t){if(!inRoom('b_cellar'))return;fire.color.setHex(Math.sin(t*9)+Math.sin(t*5.3)>0?0xff8a2a:0xffb040);
      var u=(t*.8)%1;dr.position.y=.45-u*.3;dr.visible=u<.85;var L=((t*.05)%1);lq.scale.y=.02+L*.15;lq.position.y=.03+L*.075;});
    var sc1=0;item('b54_still',STILL[0],.7,STILL[1],.6,['מזקק נחושת קטן 🍇. הוא מטפטף משהו אדום לבקבוק. אל תשאלו מה זה, וממש אל תטעמו.','מי הניח מזקק במרתף יין? ככה לא עושים יין, ככה עושים בעיות.','הדוד מבעבע, הצינור מטפטף. הבקבוק מתמלא לאט, ואז מתחיל מחדש. לולאה שלווה.'],function(){blip(300+(sc1++%4)*80,0,.08);});
    F('still','b_cellar');}catch(e){console.error(e);}
  /* חדר הדוודים: לוח מפסקים חשמלי עם ארבע ידיות ונורות חיווי */
  try{var q2=gp(FUSE[0],0,FUSE[1],FUSE[2]),lv=[],bu=[],bon=[0,0,0,0],bcol=[0x3aff6a,0xffd24a,0x4aa0ff,0xff6a4a],bm2=bcol.map(function(c){return new T.MeshBasicMaterial({color:0x222222});}),fz=0;
    ad(q2,gB,sm(0x3a4048,.6,.5),.52,.7,.07,0,1.45,0);ad(q2,gB,sm(0x252a30,.7,.4),.46,.62,.02,0,1.45,.045);
    ad(q2,gB,BRASS,.3,.07,.01,0,1.72,.06);
    for(var k=0;k<4;k++){var xx=-.15+k*.1;ad(q2,gB,sm(0x111111,.9),.045,.2,.012,xx,1.4,.058);
      var lp=new T.Group();lp.position.set(xx,1.4,.066);q2.add(lp);ad(lp,gB,sm(0xd8d8d8,.4,.5),.028,.1,.02,0,.045,0);lp.rotation.x=.6;lv.push(lp);
      bu.push(ad(q2,gS,bm2[k],.026,.026,.02,xx,1.6,.06));}
    anims.push(function(t){if(!inRoom('b_boiler'))return;for(var i=0;i<4;i++){bm2[i].color.setHex(bon[i]?(Math.sin(t*20+i*2)>-.9?bcol[i]:0x555555):0x222222);}});
    item('b54_fuse',FUSE[0],1.45,FUSE[1],.6,['לוח מפסקים ישן ⚡. ארבע ידיות, ארבע נורות. הדוד אוהב כשהכול דלוק.','קליק. הנורה נדלקת בהבהוב קל. החשמל כאן עובד על רצון טוב וקצת על מזל.','כל הנורות דולקות! הדוד נאנח בהקלה. לחצו שוב והלוח יכבה מחדש.'],function(){
      var f=-1;for(var i=0;i<4;i++)if(!bon[i]){f=i;break;}
      if(f<0){for(var j=0;j<4;j++){bon[j]=0;lv[j].rotation.x=.6;}blip(200,150,.12);return;}
      bon[f]=1;lv[f].rotation.x=-.6;blip(500+f*120,0,.08);});
    F('fusebox','b_boiler');}catch(e){console.error(e);}
  /* מסדרון הקטקומבות: גרגויל אבן על כן עם עיניים אדומות מהבהבות */
  try{var q3=gp(GARG[0],0,GARG[1],GARG[2]),eye=new T.MeshBasicMaterial({color:0xff2a1a}),GS=sm(0x7a7770,.95),gz=0;
    ad(q3,gB,STONE,.5,.55,.5,0,.275,0);ad(q3,gB,sm(0x5a5750,.95),.58,.06,.58,0,.58,0);
    ad(q3,gS,GS,.2,.22,.17,0,.82,0);ad(q3,gS,GS,.13,.12,.12,0,1.12,.04);
    ad(q3,gK,GS,.03,.1,.03,-.08,1.28,0);ad(q3,gK,GS,.03,.1,.03,.08,1.28,0);
    ad(q3,gB,GS,.3,.18,.03,-.24,.9,-.1).rotation.z=.5;ad(q3,gB,GS,.3,.18,.03,.24,.9,-.1).rotation.z=-.5;
    ad(q3,gB,sm(0x3a3835,.9),.07,.03,.06,0,1.07,.12);
    var e1=ad(q3,gS,eye,.02,.02,.015,-.045,1.15,.12),e2=ad(q3,gS,eye,.02,.02,.015,.045,1.15,.12);
    anims.push(function(t){if(!inRoom('basement_hall'))return;gz=Math.max(0,gz-.016);var b=(t%4.3)<.15;var on=!b&&(gz>0||Math.sin(t*1.7)>-.3);eye.color.setHex(on?(gz>0?0xffd0a0:0xff2a1a):0x2a0a08);});
    item('b54_gargoyle',GARG[0],1.0,GARG[1],.6,['גרגויל אבן 😈 על כן. עיניו האדומות מבזיקות... או שזה רק משחק אור.','הוא מביט אליכם בחשדנות. כנראה כי ראה כבר יותר מדי מנסי בריחה.','"אל תיגעו בפסל", אמרה האבן. אבל אבנים לא מדברות, נכון?'],function(){gz=1.2;blip(150,120,.15);});
    F('gargoyle','basement_hall');}catch(e){console.error(e);}
  /* כספת: כתר זהב על כרית קטיפה בכן אבן */
  try{var q4=gp(CROWN[0],0,CROWN[1],CROWN[2]),gem=[sm(0xdd2244,.2,.2,0x550011),sm(0x2266dd,.2,.2,0x001155),sm(0x22bb55,.2,.2,0x004418)],cr=new T.Group();cr.position.y=1.02;q4.add(cr);
    ad(q4,gC,STONE,.24,.8,.24,0,.4,0);ad(q4,gC,STONE,.3,.06,.3,0,.83,0);ad(q4,gC,sm(0x8a1428,.9),.26,.05,.26,0,.89,0);
    ad(cr,gC,BRASS,.17,.09,.17,0,0,0);
    for(var k=0;k<5;k++){var a=k/5*PI*2;ad(cr,gK,BRASS,.04,.1,.04,Math.cos(a)*.15,.09,Math.sin(a)*.15);ad(cr,gS,gem[k%3],.022,.022,.022,Math.cos(a)*.17,.01,Math.sin(a)*.17);}
    var glow=new T.MeshBasicMaterial({color:0xfff0a0,transparent:true,opacity:.0,depthWrite:false}),gl=ad(q4,gS,glow,.2,.14,.2,0,1.05,0);
    anims.push(function(t){if(!inRoom('b_vault'))return;cr.rotation.y=t*.5;glow.opacity=.08+.07*Math.sin(t*2.4);});
    item('b54_crown',CROWN[0],1.05,CROWN[1],.6,['כתר זהב עתיק 👑 על כרית קטיפה. הוא מסתובב לאט, כדי שכולם יראו אותו מכל הצדדים.','חמש נקודות, שלוש אבנים, וכמעט אפס אחריות על אבדן. אל תנסו אותו, הוא קטן עליכם.','עליו חרות: "למי שעוד מחזיק מעמד". מישהו כאן מאוד אוהב להגזים.'],function(){blip(660,990,.1);});
    F('crown','b_vault');}catch(e){console.error(e);}
  }catch(e){console.error('r54_basement',e);}
});
