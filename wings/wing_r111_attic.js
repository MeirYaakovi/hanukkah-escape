/* wing_r111_attic: ריצה 111. 2 משחקים (חתולים וינשופים attic_roof, טבעות המעקה attic_stairs) + 4 עצמים (גלגל אוגר ומאוורר תקרה בגניזה, טחנת רוח צעצוע על הגג, לווייתן תלוי במצפה). 50/50 מול הקיים, CASTLE.r111force כופה, CASTLE.r111games[id]. */
addWing('r111_attic', function(C){
try{
var T=C.THREE,FY=7.2,PI=Math.PI;
C.feat=C.feat||[];
function reg(k,room){C.feat['attic_r111_'+k]=room;}
var G=new T.Group();G.position.set(0,FY,0);C.scene.add(G);G.visible=false;G.userData.r111=1;G.userData.noCull=true;
var HITS=[],ANI=[];
function hit(item,x,y,z,r){var h;C.atY(FY,function(){h=C.mkHit(item,x,y,z,r);});h.visible=false;HITS.push(h);return h;}
var MC={};function M(c,r,m){var k=c+'_'+r+'_'+(m||0);return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:c,roughness:r==null?.85:r,metalness:m||0}));}
function mesh(g,geo,m,x,y,z,p){var o=new T.Mesh(geo,m);o.position.set(x,y,z);if(p)o.rotation.set(p[0]||0,p[1]||0,p[2]||0);g.add(o);return o;}
function grp(x,y,z,ry){var g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry||0;G.add(g);return g;}
var AC=null;
function tone(f,d,type,v,delay){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),n=AC.createGain(),t0=AC.currentTime+(delay||0);o.type=type||'sine';o.frequency.value=f;n.gain.setValueAtTime(v||.08,t0);n.gain.exponentialRampToValueAtTime(.0005,t0+d);o.connect(n);n.connect(AC.destination);o.start(t0);o.stop(t0+d+.02);}catch(e){}}
var CAM=null,spy=new T.Mesh(new T.PlaneGeometry(.01,.01),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));spy.frustumCulled=false;spy.userData.noCull=true;spy.onBeforeRender=function(r,s,cam){CAM=cam;};C.scene.add(spy);spy.position.set(0,-50,0);
function near(x,z,r){var p=CAM.position,dx=p.x-x,dz=p.z-z;return dx*dx+dz*dz<r*r;}
C.winAnim.push(function(t){
  if(!CAM)return;var up=CAM.position.y>4.5&&CAM.position.y<15&&CAM.position.z<-34.05;
  if(G.visible!==up){G.visible=up;HITS.forEach(function(h){h.visible=up;});}
  if(up)for(var i=0;i<ANI.length;i++)ANI[i](t);
});
function now(){return performance.now();}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function head(box,title,sub){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;text-align:center;margin:4px 0',title,box);el('div','font-size:14px;opacity:.85;text-align:center;margin-bottom:8px;line-height:1.4',sub,box);return el('div','text-align:center;font-size:15px;min-height:22px;margin:6px 0',null,box);}
var BT='border-radius:12px;border:2px solid rgba(255,255,255,.25);color:#fff;cursor:pointer;touch-action:manipulation;padding:0;';
function feat(k,room){reg(k,room);C.feats=C.feats||[];C.feats.push('r111:attic-'+k);}
function game(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var f=function(box,done){if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}
    var g=last={dead:false,won:false,tm:[]};
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r111force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  f.roomId=id;f.isR24=true;f.isR111=true;f.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=f;(C.r111games=C.r111games||{})[id]=f;C.feats=C.feats||[];C.feats.push('r111:attic:'+key);reg(key,id);
}

/* משחק 1. הגג: "חתולים וינשופים" - לוח 3x4, שלושה חתולים בשורה העליונה ושלושה ינשופים בתחתונה; מזיזים בקפיצות סוס עד שהם מתחלפים */
game('attic_roof',"game_cats-owls",function(box,g){
  var W=3,H=4,N=12,b,sel=-1,moves=0,cells=[];
  head(box,'🐈🦉 חתולים וינשופים','שלושה חתולים עומדים על שורת הרעפים העליונה ושלושה ינשופים על התחתונה. כולם זזים רק בקפיצת סוס (שני צעדים לכיוון אחד וצעד לצד), למשבצת פנויה. המטרה: שהחתולים והינשופים יחליפו מקומות.');
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:40px;direction:rtl;line-height:1.4',null,box);
  var bd=el('div','display:grid;grid-template-columns:repeat(3,68px);gap:6px;justify-content:center;direction:ltr;margin:8px 0',null,box);
  var rs=el('button',BT+'display:block;margin:6px auto;min-width:110px;height:40px;background:#3a3a6a;font-size:15px','התחל מחדש',box);
  function nb(i){var x=i%W,y=(i/W)|0,r=[];[[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]].forEach(function(d){var a=x+d[0],c=y+d[1];if(a>=0&&a<W&&c>=0&&c<H)r.push(c*W+a);});return r;}
  for(var i=0;i<N;i++)(function(i){var c=el('button',BT+'width:68px;height:68px;font-size:30px;background:#2a2418',null,bd);c.onclick=function(){tap(i);};cells.push(c);})(i);
  function paint(msg){var tg=sel>=0?nb(sel).filter(function(j){return b[j]===0;}):[];
    cells.forEach(function(c,i){c.textContent=b[i]===1?'🐈':b[i]===2?'🦉':(tg.indexOf(i)>=0?'·':'');c.style.background=(((i%W)+((i/W)|0))%2?'#3a2f1f':'#2a2418');if(b[i]===1)c.style.background='#3a4a6a';if(b[i]===2)c.style.background='#6a4a1a';
      c.style.borderColor=i===sel?'#ffe9b0':tg.indexOf(i)>=0?'#7fdc7f':'rgba(255,255,255,.25)';c.style.boxShadow=i===sel?'0 0 10px #ffe9b0':'none';});st.textContent=msg;}
  function reset(m){b=[1,1,1,0,0,0,0,0,0,2,2,2];sel=-1;moves=0;paint(m||'בחרו חיה כדי לראות לאן היא יכולה לקפוץ.');}
  function tap(i){if(g.won)return;
    if(b[i]!==0){sel=(sel===i?-1:i);C.sfx('pick');paint(sel<0?'הבחירה בוטלה.':'נבחרה חיה. הנקודות הירוקות הן יעדים אפשריים.');return;}
    if(sel<0||nb(sel).indexOf(i)<0){C.sfx('bad');paint(sel<0?'בחרו קודם חיה.':'לשם אי אפשר לקפוץ. רק קפיצת סוס.');return;}
    b[i]=b[sel];b[sel]=0;sel=-1;moves++;C.sfx('pick');
    var ok=b[0]===2&&b[1]===2&&b[2]===2&&b[9]===1&&b[10]===1&&b[11]===1;
    if(ok){paint('');g.win('כולם התחלפו ב-'+moves+' קפיצות. הגג שקט.');return;}
    paint('קפיצות: '+moves+'.');}
  rs.onclick=function(){if(g.won)return;reset('הלוח אופס.');};
  g.solve=function(){g.win('כולם התחלפו.');};
  reset();
});

/* משחק 2. המדרגות: "טבעות המעקה" - חמש טבעות על מוט; טבעת ראשונה חופשית, טבעת אחרת זזה רק אם הקודמת עליה וכל מה שלפניה למטה; מורידים את כולן */
game('attic_stairs',"game_rail-rings",function(box,g){
  var R=5,on,moves=0,els=[];
  head(box,'⭕ טבעות המעקה','חמש טבעות תלויות על מוט המעקה. אפשר להוריד או להחזיר את טבעת 1 תמיד. טבעת אחרת זזה רק אם הטבעת שלפניה עדיין על המוט וכל הטבעות שלפניה הן כבר למטה. המטרה: להוריד את כולן.');
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:40px;direction:rtl;line-height:1.4',null,box);
  var row=el('div','display:flex;gap:6px;justify-content:center;direction:ltr;margin:8px 0',null,box);
  var rs=el('button',BT+'display:block;margin:6px auto;min-width:110px;height:40px;background:#3a3a6a;font-size:15px','התחל מחדש',box);
  for(var i=0;i<R;i++)(function(i){var c=el('button',BT+'width:52px;height:96px;background:#241d14;position:relative;overflow:hidden',null,row);
    el('div','position:absolute;left:24px;top:0;bottom:0;width:4px;background:#8a7a5a',null,c);
    var ring=el('div','position:absolute;left:5px;right:5px;height:22px;border-radius:50%;border:5px solid #e8c868;box-sizing:border-box;transition:top .2s',null,c);
    var lb=el('div','position:absolute;bottom:2px;left:0;right:0;text-align:center;font-size:13px;direction:rtl',String(i+1),c);
    c.onclick=function(){tap(i);};els.push({c:c,r:ring});})(i);
  function can(i){if(i===0)return true;if(!on[i-1])return false;for(var j=0;j<i-1;j++)if(on[j])return false;return true;}
  function paint(msg){els.forEach(function(e,i){e.r.style.top=on[i]?'12px':'66px';e.r.style.borderColor=on[i]?'#e8c868':'#7a6a48';e.c.style.opacity=can(i)?'1':'.55';});st.textContent=msg;}
  function reset(m){on=[1,1,1,1,1];moves=0;paint(m||'כל הטבעות על המוט. מתחילים.');}
  function tap(i){if(g.won)return;if(!can(i)){C.sfx('bad');paint('טבעת '+(i+1)+' תקועה: צריך שהטבעת שלפניה תהיה על המוט וכל השאר שלפניה למטה.');return;}
    on[i]=on[i]?0:1;moves++;C.sfx('pick');
    if(on.every(function(v){return !v;})){paint('');g.win('כל הטבעות למטה ב-'+moves+' מהלכים. המעקה חופשי.');return;}
    paint('מהלכים: '+moves+'. טבעת '+(i+1)+(on[i]?' הוחזרה למוט.':' ירדה.'));}
  rs.onclick=function(){if(g.won)return;reset('הטבעות אופסו.');};
  g.solve=function(){g.win('כל הטבעות למטה.');};
  reset();
});

/* 1. אולם הכניסה: גלגל ריצה של אוגר בפינה; האוגר ישן, לחיצה מעירה אותו והוא רץ */
(function(){
  var g=grp(4.5,0,-37.5,.3),i;
  var mt=M(0x8a8a90,.4,.6),wd=M(0x7a4a24,.85),fur=M(0xd8a868,.9),pk=M(0xe8a8a0,.8),bk=M(0x111111,.5);
  mesh(g,new T.BoxGeometry(.5,.03,.3),wd,0,.015,0);
  mesh(g,new T.BoxGeometry(.03,.4,.03),mt,0,.2,-.11);
  var wl=new T.Group();wl.position.set(0,.4,0);g.add(wl);
  mesh(wl,new T.TorusGeometry(.2,.012,6,20),mt,0,0,.06);mesh(wl,new T.TorusGeometry(.2,.012,6,20),mt,0,0,-.06);
  for(i=0;i<10;i++){var a=i*PI/5;mesh(wl,new T.BoxGeometry(.012,.012,.12),mt,Math.cos(a)*.2,Math.sin(a)*.2,0);}
  mesh(wl,new T.BoxGeometry(.012,.4,.012),mt,0,0,.06);mesh(wl,new T.BoxGeometry(.4,.012,.012),mt,0,0,.06);
  var ham=new T.Group();ham.position.set(0,.2,0);g.add(ham);
  var bd=mesh(ham,new T.SphereGeometry(.07,10,8),fur,0,.07,0);bd.scale.set(1.2,.9,.9);
  mesh(ham,new T.SphereGeometry(.045,8,6),fur,.09,.09,0);mesh(ham,new T.SphereGeometry(.012,5,4),bk,.13,.1,.02);mesh(ham,new T.SphereGeometry(.012,5,4),bk,.13,.1,-.02);
  mesh(ham,new T.SphereGeometry(.015,5,4),pk,.135,.08,0);
  [-.02,.02].forEach(function(z){mesh(ham,new T.SphereGeometry(.015,5,4),pk,.07,.14,z*1.5);});
  var legs=[-1,1].map(function(s){var l=mesh(ham,new T.BoxGeometry(.015,.05,.015),pk,s*.04,.02,.03);return l;});
  var k0=0,sp=0,zz=0;
  C.items.a111_hamsterwheel=function(){k0=now()+4500;C.sfx('chat');C.toast('🐹 האוגר מתעורר, מתמתח ורץ בגלגל כאילו מרוץ הלפידים תלוי בו. אחרי כמה סיבובים הוא מתיישב, מתנשף, ונרדם מחדש. על הבסיס חרוט: "ריצה בלי מטרה היא גם ריצה".');tone(1500,.05,'square',.012);tone(1700,.05,'square',.012,.1);tone(1500,.05,'square',.012,.2);};
  hit('a111_hamsterwheel',4.5,.4,-37.5,.4);
  var lt=0;
  ANI.push(function(t){if(!near(4.5,-37.5,6))return;var dt=Math.min(.1,t-lt);lt=t;var q=k0>now(),e=q?Math.min(1,(k0-now())/4500*4):0;sp+=((q?7:0)-sp)*Math.min(1,dt*3);wl.rotation.z-=sp*dt;
    ham.rotation.z=q?Math.sin(t*14)*.05*e:0;ham.scale.y=q?1:1+Math.sin(t*1.5)*.04;ham.position.y=.2+(q?Math.abs(Math.sin(t*14))*.02:0);legs.forEach(function(l,i){l.rotation.z=q?Math.sin(t*14+i*PI)*.8:0;});});
  feat('hamsterwheel','attic_genizah');
})();

/* 2. הגג: טחנת רוח צעצוע; הכנפיים מסתובבות לפי הרוח, לחיצה מעלה משב */
(function(){
  var g=grp(9.8,3,-47.1,-.6),i;
  var wl=M(0xe8dcc0,.9),rf=M(0x8a2a2a,.8),wd=M(0x7a4a24,.85),cl=M(0xf4f0e0,.9),bk=M(0x111111,.5);
  mesh(g,new T.CylinderGeometry(.12,.18,.55,8),wl,0,.275,0);
  mesh(g,new T.ConeGeometry(.16,.22,8),rf,0,.66,0);
  mesh(g,new T.BoxGeometry(.08,.14,.01),wd,0,.1,.205);
  mesh(g,new T.BoxGeometry(.07,.07,.01),bk,0,.38,.16);
  var hub=new T.Group();hub.position.set(0,.55,.17);g.add(hub);
  mesh(hub,new T.CylinderGeometry(.025,.025,.06,6),wd,0,0,0,[PI/2,0,0]);
  for(i=0;i<4;i++){var arm=new T.Group();arm.rotation.z=i*PI/2;hub.add(arm);mesh(arm,new T.BoxGeometry(.02,.44,.015),wd,0,.22,.02);mesh(arm,new T.BoxGeometry(.1,.3,.008),cl,.06,.26,.03);}
  var k0=0,sp=0,lt=0,ph=0;
  C.items.a111_windmill=function(){k0=now()+5000;C.sfx('chat');C.toast('🌬️ משב רוח מהצפון, והטחנה הקטנה מסתובבת בטירוף. בחלון הקטן מישהו מנופף בכפפה. זו כנראה הרוח הטובה ביותר מאז החורף שעבר.');tone(300,.4,'sawtooth',.012);tone(380,.4,'sawtooth',.012,.3);};
  hit('a111_windmill',9.8,3.55,-47.1,.5);
  ANI.push(function(t){if(!near(9.8,-47.1,8))return;var dt=Math.min(.1,t-lt);lt=t;var q=k0>now(),base=.5+.4*Math.sin(t*.4)+(Math.sin(t*1.3)>.7?.5:0);sp+=((q?8:base)-sp)*Math.min(1,dt*2);ph-=sp*dt;hub.rotation.z=ph;});
  feat('windmill','attic_roof');
})();

/* 3. הגניזה: מאוורר תקרה ישן עם שרשרת משיכה ורצועת נייר; לחיצה משנה מהירות (כבוי, איטי, מהיר) */
(function(){
  var g=grp(4.5,2.5,-39.4,0),i;
  var mt=M(0x8a6a3a,.4,.6),wd=M(0x6a3e1e,.8),bl=M(0xa06a3a,.85),pp=M(0xe8c868,.9);
  mesh(g,new T.CylinderGeometry(.012,.012,.5,5),mt,0,.25,0);
  mesh(g,new T.CylinderGeometry(.08,.1,.09,10),mt,0,.0,0);
  mesh(g,new T.SphereGeometry(.035,8,6),mt,0,-.07,0);
  var rot=new T.Group();rot.position.y=.0;g.add(rot);
  for(i=0;i<4;i++){var a=new T.Group();a.rotation.y=i*PI/2;rot.add(a);mesh(a,new T.BoxGeometry(.4,.012,.09),bl,.3,.0,0,[.08,0,0]);mesh(a,new T.BoxGeometry(.06,.02,.04),mt,.1,.0,0);}
  var ch=new T.Group();ch.position.set(.05,-.05,.05);g.add(ch);mesh(ch,new T.CylinderGeometry(.003,.003,.24,3),mt,0,-.12,0);mesh(ch,new T.SphereGeometry(.014,6,4),mt,0,-.25,0);
  var st=[];for(i=0;i<3;i++)st.push(mesh(rot,new T.BoxGeometry(.01,.2,.012),pp,.52,-.1,0));
  var mode=0,sp=0,lt=0,ph=0,pull=0;
  C.items.a111_ceilingfan=function(){mode=(mode+1)%3;pull=now()+300;C.sfx('chat');C.toast(['🌀 המאוורר נעצר. אבק נופל על הניירות בשקט, כאילו לא קרה כלום.','🌀 סיבוב איטי ונעים. שרשרת המשיכה מקשקשת, והדפים בארון מרשרשים.','🌀 מהירות מלאה! הרצועה מתנופפת, והמגילות הישנות מנסות לברוח מהמדף.'][mode]);tone(mode?900:500,.08,'square',.015);tone(1200,.05,'square',.012,.09);};
  hit('a111_ceilingfan',4.5,2.5,-39.4,.55);
  ANI.push(function(t){if(!near(4.5,-39.4,7))return;var dt=Math.min(.1,t-lt);lt=t;sp+=([0,2.5,9][mode]-sp)*Math.min(1,dt*1.5);ph+=sp*dt;rot.rotation.y=ph;
    ch.rotation.z=pull>now()?Math.sin(t*30)*.2:0;st.forEach(function(s,i){s.rotation.z=Math.min(1.2,sp*.1)*(.5+i*.2);});g.rotation.z=Math.sin(ph*.5)*.004*sp;});
  feat('ceilingfan','attic_genizah');
})();

/* 4. המצפה: לווייתן צעצוע תלוי מהתקרה, מתנדנד; לחיצה גורמת לו להתיז מים */
(function(){
  var g=grp(4.5,2.4,-44.1,0),i;
  var bl=M(0x3a7ac0,.6),lt=M(0xd8e8f0,.7),bk=M(0x111111,.5),st=M(0x8a7a5a,.9),wt=new T.MeshBasicMaterial({color:0x9ad8ff,transparent:true,opacity:.8});
  mesh(g,new T.CylinderGeometry(.004,.004,1.8,3),st,0,.9,0);
  var wh=new T.Group();g.add(wh);
  var bd=mesh(wh,new T.SphereGeometry(.2,12,10),bl,0,0,0);bd.scale.set(1.6,.8,.8);
  var bl2=mesh(wh,new T.SphereGeometry(.17,10,8),lt,0,-.05,0);bl2.scale.set(1.5,.6,.75);
  mesh(wh,new T.SphereGeometry(.018,6,4),bk,.2,.04,.125);mesh(wh,new T.SphereGeometry(.018,6,4),bk,.2,.04,-.125);
  var tl=new T.Group();tl.position.set(-.3,.02,0);wh.add(tl);
  mesh(tl,new T.ConeGeometry(.05,.14,4),bl,-.06,0,0,[0,0,PI/2]);
  [-1,1].forEach(function(s){mesh(tl,new T.BoxGeometry(.04,.015,.1),bl,-.13,.03,s*.05,[0,s*.5,.3]);});
  var sp=[];for(i=0;i<5;i++)sp.push(mesh(wh,new T.SphereGeometry(.014,5,4),wt,.1,.18,0));
  sp.forEach(function(s){s.visible=false;});
  var k0=0;
  C.items.a111_whale=function(){k0=now()+3200;C.sfx('chat');C.toast('🐋 הלווייתן מתיז סילון מים דמיוני, מנענע את הזנב ומשמיע שיר עמוק. מהתקרה יורדת טיפת אבק, כמו גשם קטנטן. כרטיס קשור לחוט: "גם בים אין מזל, יש רק זרמים".');tone(180,.5,'sine',.04);tone(240,.5,'sine',.035,.4);tone(200,.6,'sine',.03,.9);};
  hit('a111_whale',4.5,2.4,-44.1,.5);
  ANI.push(function(t){if(!near(4.5,-44.1,9))return;var q=k0>now(),e=q?1-(k0-now())/3200:0;
    g.rotation.z=Math.sin(t*.8)*.03;g.rotation.x=Math.cos(t*.6)*.03;wh.rotation.y=Math.sin(t*.5)*.25+(q?Math.sin(t*5)*.15*(1-e):0);wh.rotation.z=Math.sin(t*1.1)*.05;tl.rotation.z=Math.sin(t*(q?9:2))*(q?.4:.15);
    sp.forEach(function(s,i){var u=q?((e*3+i*.2)%1):0;s.visible=q&&u>0;if(s.visible){s.position.set(.1+Math.sin(i*1.3)*.08*u,.18+u*.35-u*u*.2,Math.cos(i*1.3)*.08*u);}});});
  feat('whale','attic_obs');
})();
}catch(e){console.warn('r111_attic',e);}
});
