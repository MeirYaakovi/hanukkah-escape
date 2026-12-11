addWing('r52_basement',function(C){
  /* ריצה 51: מרתף. שני משחקים חדשים (50/50; CASTLE.r52force=true כופה) וארבעה חפצים. */
  try{
  var T=C.THREE,FY=-3.6,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['basement_r52_'+k]=room;C.feats.push('r52:basement-'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6),gK=new T.ConeGeometry(1,1,8),gBell=new T.CylinderGeometry(.4,1,1,10,1,true);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  var root=new T.Group();root.userData.keep=true;root.userData.r52=1;scene.add(root);
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,FY+y,z);g.rotation.y=ry||0;root.add(g);return g;}
  var on2=false,anims=[];
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){var on=cam.position.y<-1&&cam.position.z>17&&cam.position.z<39;if(on!==on2){on2=on;root.visible=on;}};
  C.winAnim.push(function(t){if(!on2)return;for(var i=0;i<anims.length;i++)anims[i](t);});
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  function ihit(it,x,y,z,r){var h;C.atY(FY,function(){h=C.mkHit(it,x,y,z,r);});h.material.visible=false;return h;}
  function item(key,x,y,z,r,msgs,fn){C.items[key]=function(){say(key,msgs);C.sfx('pick');if(fn)fn();};ihit(key,x,y,z,r);}
  function blip(a,b,d){try{if(typeof tone==='function'){tone(a,d||.12,'sine',.05,0);if(b)tone(b,d||.12,'sine',.04,.08);}}catch(e){}}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function ri(a,b){return a+Math.floor(Math.random()*(b-a+1));}
  var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';
  function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
  function variant(id,slug,fn){var old=null,last=null,cur=null;
    var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(clearTimeout);}last=g;
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
      g.later=function(f,ms){var t=setTimeout(function(){if(!g.dead)f();},ms);g.tm.push(t);return t;};
      if(old&&!C.r52force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    C.r52games=C.r52games||{};C.r52games[id]=nf;nf.roomId=id;nf.isR24=true;nf.isR52=true;
    nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    function inst(){var c=C.roomGames[id];if(c!==nf){old=c||old;C.roomGames[id]=nf;}}
    inst();F('game_'+slug,id);
    function re(){setTimeout(inst,160);}
    if(document.readyState==='complete')re();else window.addEventListener('load',re);}

  /* ===== משחקים ===== */
  /* מחסן: "קוביות הסוחר" - דחיפת מזל: מגיעים ל-30 נקודות תוך 6 תורות; הטלת 1 מאבדת את הצבירה */
  variant('b_storage','pigdice',function(box,g){
    head(box,'🎲 קוביות הסוחר','בכל תור מטילים קובייה ומצטברים נקודות. "שמרו" מעביר אותן לקופה. אבל אם יוצא 1, כל מה שנצבר בתור הולך לאיבוד. הגיעו ל-30 נקודות תוך 6 תורות.');
    var GOAL=30,TURNS=6,tot,pot,turn,over,force=0;
    var info=el('div','text-align:center;font-size:16px;min-height:44px;color:#bfe3ff;margin:4px 0;line-height:1.4','',box);
    var sc=el('div','text-align:center;font-size:18px;font-weight:bold;margin:6px 0;line-height:1.5','',box);
    var die=el('div','text-align:center;font-size:54px;min-height:64px;margin:4px 0','🎲',box);
    var row=el('div','display:flex;gap:10px;justify-content:center;margin:8px 0',null,box);
    var br=el('button',BTN+'min-width:120px;height:56px',"🎲 הטילו",row),bb=el('button',BTN+'min-width:120px;height:56px','💰 שמרו',row);
    var FACE=['','⚀','⚁','⚂','⚃','⚄','⚅'];
    function show(){sc.textContent='קופה '+tot+' מתוך '+GOAL+'  |  בתור: '+pot+'  |  תור '+Math.min(turn,TURNS)+' מתוך '+TURNS;}
    function fresh(){tot=0;pot=0;turn=1;over=false;force=0;die.textContent='🎲';info.textContent='הטילו את הקובייה.';show();}
    function next(){turn++;pot=0;if(tot>=GOAL){over=true;info.textContent='הקופה מלאה!';blip(600,900,.15);g.later(function(){g.win('הסוחר שילם.');},450);return;}
      if(turn>TURNS){over=true;info.textContent='נגמרו התורות עם '+tot+' נקודות. מתחילים מחדש...';C.sfx('bad');g.later(fresh,1300);return;}show();}
    function roll(){if(g.dead||over)return;var v=force||ri(1,6);force=0;die.textContent=FACE[v];
      if(v===1){info.textContent='יצא 1! הצבירה ('+pot+') אבדה.';C.sfx('bad');next();}
      else{pot+=v;info.textContent='יצא '+v+'. בתור: '+pot+'. להמשיך או לשמור?';C.sfx('pick');show();}}
    function bank(){if(g.dead||over||pot<=0)return;tot+=pot;info.textContent='נשמרו '+pot+' נקודות.';blip(500,700,.08);next();}
    br.onclick=roll;bb.onclick=bank;fresh();
    g.solve=function(){tot=GOAL-6;pot=0;over=false;force=6;roll();bank();};
  });
  /* חדר סודי: "ספינת האוצר" - ספינה באורך 3 מוסתרת על רשת 5x5, 12 יריות */
  variant('b_secret','treasureship',function(box,g){
    head(box,'⚓ ספינת האוצר','ספינה באורך 3 משבצות מוסתרת בים, אופקית או אנכית. לחצו על משבצות כדי לירות. פגעו בכל שלוש המשבצות תוך 12 יריות.');
    var N=5,SHOTS=12,ship,shot,hits,left,over;
    var info=el('div','text-align:center;font-size:16px;min-height:44px;color:#bfe3ff;margin:4px 0;line-height:1.4','',box);
    var grid=el('div','display:grid;grid-template-columns:repeat(5,52px);gap:4px;justify-content:center;margin:8px 0;direction:ltr',null,box),cells=[];
    function place(){var h=Math.random()<.5,x=ri(0,h?N-3:N-1),y=ri(0,h?N-1:N-3);ship=[];for(var k=0;k<3;k++)ship.push(h?y*N+x+k:(y+k)*N+x);}
    function fresh(){place();shot=[];hits=0;left=SHOTS;over=false;for(var i=0;i<N*N;i++){cells[i].textContent='';cells[i].style.background='rgba(60,120,200,.28)';}info.textContent='נותרו '+left+' יריות.';}
    for(var i=0;i<N*N;i++)(function(i){var b=el('button',BTN+'width:52px;height:52px;font-size:24px',null,grid);cells.push(b);b.onclick=function(){fire(i);};})(i);
    function fire(i){if(g.dead||over||shot[i])return;shot[i]=1;left--;
      if(ship.indexOf(i)>=0){hits++;cells[i].textContent='💥';cells[i].style.background='rgba(220,80,40,.45)';C.sfx('pick');blip(300,200,.1);}
      else{cells[i].textContent='🌊';cells[i].style.background='rgba(255,255,255,.08)';}
      if(hits>=3){over=true;info.textContent='הספינה טבעה!';blip(600,900,.15);g.later(function(){g.win('הספינה הושמדה.');},450);return;}
      if(left<=0){over=true;info.textContent='נגמרו היריות. הספינה הייתה מסומנת. מתחילים מחדש...';C.sfx('bad');ship.forEach(function(s){cells[s].textContent='⛵';});g.later(fresh,1700);return;}
      info.textContent=(ship.indexOf(i)>=0?'פגיעה! ':'החטאה. ')+'נותרו '+left+' יריות.';}
    fresh();
    g.solve=function(){ship.forEach(function(s){fire(s);});};
  });

  /* ===== חפצים ===== */
  /* מחסן: ציפור שותה על כן */
  try{var q1=gp(9.6,0,23.2,0),bd=new T.Group(),bdv=0;
    ad(q1,gC,sm(0x5a3a22,.8),.12,.5,.12,0,.25,0);ad(q1,gC,sm(0x6a8aa0,.3,.2),.07,.03,.07,.12,.52,0);ad(q1,gC,sm(0x15202a,.3),.055,.012,.055,.12,.545,0);
    ad(q1,gC,sm(0x7a7a7a,.5,.5),.012,.1,.012,-.0,.58,-.08);ad(q1,gC,sm(0x7a7a7a,.5,.5),.012,.1,.012,0,.58,.08);
    q1.add(bd);bd.position.set(0,.65,0);
    ad(bd,gS,sm(0xcc2a2a,.2,.1,0x330808),.07,.07,.07,0,-.2,0);ad(bd,gC,sm(0xdde8f0,.2),.014,.2,.014,0,-.06,0);ad(bd,gS,sm(0xdde8f0,.2),.045,.045,.045,0,.08,0);
    ad(bd,gK,sm(0x1a1a1a,.6),.06,.1,.06,0,.15,0);ad(bd,gK,sm(0xc8a040,.4,.6),.012,.05,.012,.045,.075,0).rotation.z=-PI/2;
    var sp=1;anims.push(function(t){bdv=Math.max(0,bdv-.008);var k=Math.pow(Math.max(0,Math.sin(t*(.9+bdv*1.5))),3);bd.rotation.x=-(.08+k*1.1);});
    item('b52_bird',9.6,.9,23.2,.7,['ציפור שותה 🐦 מתכופפת אל הכוס, מתרוממת וחוזרת חלילה.','היא שותה כבר שעות. הכוס עדיין מלאה, כמובן.','ציפור שלא מפסיקה לשתות. מישהו צריך להסביר לה שיש גבול.'],function(){bdv=1;blip(700,500,.08);});
    F('bird','b_storage');}catch(e){}
  /* מסדרון המרתף: לוח פעמוני משרתים */
  try{var q2=gp(4.2,0,21.2,PI),bl=[],bv=0;
    ad(q2,gB,sm(0x4a2c18,.8),1.3,.5,.04,0,2.15,0);
    for(var i2=0;i2<5;i2++){var pv=new T.Group();pv.position.set(-.5+i2*.25,2.3,.06);q2.add(pv);
      ad(pv,gC,sm(0x555555,.5,.5),.006,.1,.006,0,-.05,0);ad(pv,gBell,sm(0xc89a40,.35,.6),.05,.07,.05,0,-.14,.0).material.side=T.DoubleSide;ad(pv,gS,sm(0x6a4a20,.5),.012,.012,.012,0,-.2,0);
      ad(q2,gB,sm(0xe8dcc0,.8),.18,.05,.01,-.5+i2*.25,1.97,.03);bl.push(pv);}
    anims.push(function(t){bv=Math.max(0,bv-.008);for(var k=0;k<5;k++){var ph=(t*.35+k*.37)%3;var a=ph<.5?Math.sin(ph*28)*(.35-ph*.6):0;bl[k].rotation.z=a+Math.sin(t*5+k)*bv*.4;}});
    item('b52_bells',4.2,2.1,21.0,.9,['לוח פעמוני משרתים 🔔 חמישה פעמונים קטנים מצלצלים בתורם.','פעם הקימו בעזרתו משרתים. עכשיו הוא מזמין רק רוחות.','כל פעמון מסומן בשם חדר. בלי חדר המשרתים אף אחד לא יבוא.'],function(){bv=1;blip(1200,1500,.1);});
    F('bells','basement_hall');}catch(e){}
  /* כספת: חוגה גדולה עם ידית */
  try{var q3=gp(4.68,0,35.6,-PI/2),dl=new T.Group(),dq=0;
    ad(q3,gC,sm(0x3a3d42,.4,.6),.4,.04,.4,0,1.3,0).rotation.x=PI/2;
    q3.add(dl);dl.position.set(0,1.3,.04);
    ad(dl,gC,sm(0xb8b8c0,.3,.8),.25,.03,.25,0,0,0).rotation.x=PI/2;
    for(var i3=0;i3<12;i3++){var tk=ad(dl,gB,sm(0x111111,.5),.012,i3%3?.03:.05,.01,Math.sin(i3*PI/6)*.21,Math.cos(i3*PI/6)*.21,.02);tk.rotation.z=-i3*PI/6;}
    ad(dl,gB,sm(0xc8302a,.4),.015,.1,.015,0,.08,.03);
    ad(q3,gC,sm(0xc8a030,.3,.7),.05,.1,.05,0,1.3,.1).rotation.x=PI/2;
    ad(q3,gB,sm(0xc8a030,.3,.7),.5,.03,.03,0,1.3,.17);ad(q3,gB,sm(0xc8a030,.3,.7),.03,.5,.03,0,1.3,.17);
    anims.push(function(t){dq=Math.max(0,dq-.01);dl.rotation.z=Math.sin(t*(.5+dq*3))*(1.5+dq);});
    item('b52_safedial',4.5,1.3,35.6,.8,['חוגת כספת ענקית 🔐 מסתובבת ימינה ושמאלה כאילו מישהו מחפש את הצירוף.','קליק, קליק, קליק. הצירוף הנכון לא ייחשף כאן.','הידית כבדה. אולי יש מאחוריה משהו. אולי רק קיר.'],function(){dq=1;blip(500,800,.05);});
    F('safedial','b_vault');}catch(e){}
  /* כביסה: נורת ניאון מהבהבת תלויה */
  try{var q4=gp(-11.4,0,33.5,0),nO=new T.MeshBasicMaterial({color:0xe8fff0}),nF=new T.MeshBasicMaterial({color:0x6a7a70}),tube,nq=0,nl=-1;
    tube=ad(q4,gC,nO,.03,.6,.03,0,2.95,0);tube.rotation.z=PI/2;
    ad(q4,gB,sm(0x4a4a4a,.6),.7,.03,.08,0,3.02,0);ad(q4,gB,sm(0x333333,.6),.01,.2,.01,-.3,3.1,0);ad(q4,gB,sm(0x333333,.6),.01,.2,.01,.3,3.1,0);
    anims.push(function(t){nq=Math.max(0,nq-.01);var ph=(t*(1+nq*3))%4;var st=(ph>3.0&&ph<3.1)||(ph>3.2&&ph<3.25)||(ph>3.55&&ph<3.6)?1:0;if(st!==nl){nl=st;tube.material=st?nF:nO;}});
    item('b52_neon',-11.4,2.9,33.5,.9,['נורת ניאון ישנה 💡 מהבהבת מדי פעם וזמזמת בשקט.','היא כמעט כבתה. ואז הצליחה שוב. דרמטית.','הזמזום נשמע כמו גנבים שמדברים בלחש.'],function(){nq=1;blip(200,150,.08);});
    F('neon','b_laundry');}catch(e){}
  }catch(e){console.error('r52_basement',e);}
});
