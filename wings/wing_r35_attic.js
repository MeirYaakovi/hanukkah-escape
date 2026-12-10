/* wing_r35_attic: ריצה 33 - עליית הגג. 2 משחקי חדר (גלגלי הלול, חפשו את הפנס) + 4 עצמים. נראה ומונפש רק בעליית הגג. */
addWing('r35_attic', function(C){
try{
var T=C.THREE,FY=7.2,PI=Math.PI;
C.feat=C.feat||[];
function reg(k,room){C.feat['attic_r35_'+k]=room;}
var G=new T.Group();G.position.set(0,FY,0);C.scene.add(G);G.visible=false;G.userData.r35=1;
var HITS=[],ANI=[];
function hit(item,x,y,z,r){var h;C.atY(FY,function(){h=C.mkHit(item,x,y,z,r);});h.visible=false;HITS.push(h);return h;}
var MC={};function M(c,r,m){var k=c+'_'+r+'_'+(m||0);return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:c,roughness:r==null?.85:r,metalness:m||0}));}
function B(c){return new T.MeshBasicMaterial({color:c});}
function mesh(g,geo,m,x,y,z,p){var o=new T.Mesh(geo,m);o.position.set(x,y,z);if(p)o.rotation.set(p[0]||0,p[1]||0,p[2]||0);g.add(o);return o;}
function grp(x,y,z,ry){var g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry||0;G.add(g);return g;}
var AC=null;
function tone(f,d,type,v,delay){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),n=AC.createGain(),t0=AC.currentTime+(delay||0);o.type=type||'sine';o.frequency.value=f;n.gain.setValueAtTime(v||.08,t0);n.gain.exponentialRampToValueAtTime(.0005,t0+d);o.connect(n);n.connect(AC.destination);o.start(t0);o.stop(t0+d+.02);}catch(e){}}
var CAM=null,spy=new T.Mesh(new T.PlaneGeometry(.01,.01),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));spy.frustumCulled=false;spy.onBeforeRender=function(r,s,cam){CAM=cam;};C.scene.add(spy);spy.position.set(0,-50,0);
C.winAnim.push(function(t){
  if(!CAM)return;var up=CAM.position.y>4.5&&CAM.position.y<15&&CAM.position.z<-34.05;
  if(G.visible!==up){G.visible=up;HITS.forEach(function(h){h.visible=up;});}
  if(up)for(var i=0;i<ANI.length;i++)ANI[i](t);
});
function now(){return performance.now();}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function head(box,title,sub){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;text-align:center;margin:4px 0',title,box);el('div','font-size:14px;opacity:.85;text-align:center;margin-bottom:8px;line-height:1.4',sub,box);return el('div','text-align:center;font-size:15px;min-height:22px;margin:6px 0',null,box);}
var BT='border-radius:12px;border:2px solid rgba(255,255,255,.25);color:#fff;cursor:pointer;touch-action:manipulation;padding:0;';
function feat(k,room){reg(k,room);C.feats=C.feats||[];C.feats.push('r35:attic-'+k);}
function game(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var f=function(box,done){if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}
    var g=last={dead:false,won:false,tm:[]};
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r35force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  f.roomId=id;f.isR24=true;f.isR33=true;f.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=f;(C.r35games=C.r35games||{})[id]=f;C.feats=C.feats||[];C.feats.push('r35:attic:'+key);reg(key,id);
}


/* משחק 1. הלול: גלגלי הלול - ארבעה גלגלים מעגליים, כל כפתור מקדם את הגלגל שלו ואת שכנו */
game('attic_loft','game_coop-dials',function(box,g){
  head(box,'🕊️ גלגלי הלול','ארבעה גלגלים מסתובבים בלול. כל כפתור מקדם את הגלגל שמעליו ואת הגלגל שמשמאלו בצעד אחד (הרביעי מקדם גם את הראשון). יישרו את כולם על 🕯️.');
  var SY=['🕯️','🕊️','🦉','🌙','⭐','🪶'],V=[0,0,0,0],P=[0,0,0,0];
  for(var k=0;k<4;k++)P[k]=Math.floor(Math.random()*6);
  if(!P.some(function(x){return x%6;}))P[0]=1;
  function press(i,quiet){V[i]=(V[i]+1)%6;V[(i+1)%4]=(V[(i+1)%4]+1)%6;if(!quiet)C.sfx('pick');}
  for(var a=0;a<4;a++)for(var b=0;b<P[a];b++)press(a,true);
  var st=el('div','text-align:center;font-size:14px;color:#ffe9b0;min-height:20px',null,box);
  var row=el('div','display:flex;gap:8px;justify-content:center;direction:ltr;margin:8px 0',null,box);
  var bar=el('div','display:flex;gap:8px;justify-content:center;direction:ltr;margin:8px 0',null,box);
  var cells=[];
  for(var d=0;d<4;d++)cells.push(el('div','width:64px;height:64px;border-radius:50%;background:#2a2146;border:3px solid #8a7ac0;font-size:32px;line-height:58px;text-align:center',null,row));
  function paint(){cells.forEach(function(c,i){c.textContent=SY[V[i]];c.style.borderColor=V[i]===0?'#ffd060':'#8a7ac0';});}
  function check(){if(g.won)return;if(V.every(function(v){return v===0;}))g.win('כל הגלגלים נעצרים על נר והיונים מוחאות כפיים בכנפיים.');else st.textContent='נעשו '+V.filter(function(v){return v===0;}).length+' מתוך 4 על נר';}
  for(var q=0;q<4;q++)(function(i){var bt=el('button',BT+'width:64px;height:44px;font-size:20px;background:#5a4a9a','↻',bar);bt.onclick=function(){if(g.won)return;press(i);paint();check();};})(q);
  g.solve=function(){for(var i=0;i<4;i++){var n=(6-P[i])%6;for(var j=0;j<n;j++)press(i,true);}paint();check();};
  paint();st.textContent='מסובבים עד שכולם על 🕯️';
});

/* משחק 2. המחסן: חפשו את הפנס - חיפוש בינארי בשורת תיבות עם חמישה ניסיונות */
game('attic_store','game_lantern-hunt',function(box,g){
  head(box,'🏮 חפשו את הפנס','פנס אחד אבד בין 31 תיבות ממוספרות. פותחים תיבה והמחסן לוחש אם הפנס במספר גבוה או נמוך יותר. יש לכם חמישה ניסיונות, ואז הכול מתערבב מחדש.');
  var N=31,sec,tries,lo,hi;
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:24px;direction:rtl',null,box);
  var grid=el('div','display:flex;flex-wrap:wrap;gap:4px;justify-content:center;direction:ltr;max-width:330px;margin:8px auto',null,box);
  var bts=[];
  function reset(){sec=1+Math.floor(Math.random()*N);tries=5;lo=1;hi=N;bts.forEach(function(b,i){b.disabled=false;b.style.opacity=1;b.textContent=i+1;});st.textContent='נותרו 5 ניסיונות. הפנס בין 1 ל-31';}
  function open(n){if(g.won)return;var b=bts[n-1];if(b.disabled)return;b.disabled=true;b.style.opacity=.4;C.sfx('pick');
    if(n===sec){b.textContent='🏮';g.win('הפנס נמצא בתיבה '+n+'. הוא נדלק מעצמו ומאיר את כל המחסן.');return;}
    tries--;if(n<sec)lo=Math.max(lo,n+1);else hi=Math.min(hi,n-1);
    if(tries<=0){C.sfx('bad');st.textContent='נגמרו הניסיונות. התיבות מתערבבות.';g.tm.push(setTimeout(function(){if(!g.dead)reset();},1000));return;}
    st.textContent=(n<sec?'הפנס במספר גבוה יותר. ':'הפנס במספר נמוך יותר. ')+'נותרו '+tries+' ניסיונות';}
  for(var i=1;i<=N;i++)(function(n){var b=el('button',BT+'width:36px;height:36px;font-size:13px;background:#6a4a20',String(n),grid);b.onclick=function(){open(n);};bts.push(b);})(i);
  g.solve=function(){open(sec);};
  reset();
});

/* 1. אולם החנוכה: קרוסלת סביבונים; לחיצה מאיצה */
(function(){
  var g=grp(-1.9,0,-44.8,0),wd=M(0x4a2c14,.8),br=M(0xb8903a,.4,.6);
  mesh(g,new T.CylinderGeometry(.3,.34,.08,10),wd,0,.04,0);
  mesh(g,new T.CylinderGeometry(.03,.03,.9,6),br,0,.5,0);
  var cr=new T.Group();cr.position.set(0,.95,0);g.add(cr);
  mesh(cr,new T.CylinderGeometry(.34,.34,.02,10),br,0,-.02,0);
  var tg=new T.BoxGeometry(.1,.1,.1),cols=[0x3a6ac0,0xc03a3a,0x3aa05a,0xd4ac0d],tp=[];
  for(var i=0;i<4;i++){var a=i/4*PI*2,t=new T.Group();t.position.set(Math.cos(a)*.26,.06,Math.sin(a)*.26);cr.add(t);
    mesh(t,tg,M(cols[i],.6),0,.03,0);mesh(t,new T.ConeGeometry(.05,.07,5),M(cols[i],.6),0,-.04,0,[PI,0,0]);tp.push(t);}
  var sp=0,k0=0,lt=0;
  C.items.a35_dreidel=function(){k0=now()+3000;C.sfx('chat');C.toast('🎠 קרוסלת הסביבונים מסתובבת מהר ושרה חרוז ישן: נס גדול היה שם, פה אפשר לעצור מתי שרוצים.');tone(520,.06,'triangle',.04);tone(660,.06,'triangle',.04,.08);tone(780,.1,'triangle',.04,.18);};
  hit('a35_dreidel',-1.9,.95,-44.8,.55);
  ANI.push(function(t){var dt=Math.min(.1,Math.abs(t-lt));lt=t;var q=Math.max(0,(k0-now())/3000);sp+=dt*(.5+q*q*7);cr.rotation.y=sp;for(var i=0;i<4;i++)tp[i].rotation.y=sp*-3;});
  feat('dreidel-carousel','attic_main');
})();

/* 2. החדר הסודי: אקווריום עם דגי זהב; לחיצה מבהילה אותם */
(function(){
  var g=grp(-5.4,0,-51.0,0),wd=M(0x3a2410,.85);
  [[-.3,-.2],[.3,-.2],[-.3,.2],[.3,.2]].forEach(function(p){mesh(g,new T.BoxGeometry(.06,.6,.06),wd,p[0],.3,p[1]);});
  mesh(g,new T.BoxGeometry(.8,.04,.5),wd,0,.6,0);
  var gl=new T.MeshStandardMaterial({color:0x7ac0e0,transparent:true,opacity:.28,roughness:.1,depthWrite:false});
  mesh(g,new T.BoxGeometry(.64,.36,.4),gl,0,.8,0);
  mesh(g,new T.BoxGeometry(.62,.04,.38),M(0xc8b080,.9),0,.64,0);
  var fm=B(0xff8a20),F=[];
  for(var i=0;i<3;i++){var f=new T.Group();g.add(f);mesh(f,new T.SphereGeometry(.035,6,5),fm,0,0,0).scale.set(1.4,1,.7);var tl=mesh(f,new T.ConeGeometry(.02,.05,3),fm,-.06,0,0,[0,0,PI/2]);f.userData={i:i,tl:tl};F.push(f);}
  var k0=0;
  C.items.a35_fish=function(){k0=now()+2200;C.sfx('chat');C.toast('🐠 דגי הזהב נבהלים, מסתובבים שלוש פעמים ומציצים החוצה בבקשה לאוכל. אף אחד כאן לא יודע מי האכיל אותם עד עכשיו.');tone(900,.04,'sine',.03);tone(1100,.05,'sine',.03,.07);tone(800,.05,'sine',.03,.15);};
  hit('a35_fish',-5.4,.8,-51.0,.5);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/2200),sp=1+q*4;F.forEach(function(f,i){var a=t*sp*.6+i*2.1;f.position.set(Math.cos(a)*.22,.78+Math.sin(t*1.3+i)*.06,Math.sin(a)*.12);f.rotation.y=-a+PI/2*(Math.cos(a)>0?0:0)+PI/2;f.userData.tl.rotation.z=PI/2+Math.sin(t*10)*.4;});});
  feat('goldfish','attic_secret');
})();

/* 3. הגג: שבשבת תרנגול על עמוד; לחיצה מסובבת */
(function(){
  var g=grp(9.2,3,-51.1,0),br=M(0x2a2a30,.5,.6);
  mesh(g,new T.CylinderGeometry(.03,.04,1.3,6),br,0,.65,0);
  var vn=new T.Group();vn.position.set(0,1.3,0);g.add(vn);
  mesh(vn,new T.BoxGeometry(.5,.015,.015),br,0,0,0);
  var bd=mesh(vn,new T.SphereGeometry(.07,7,6),M(0x8a2a1a,.6),.1,.09,0);bd.scale.set(1.3,1,.6);
  mesh(vn,new T.SphereGeometry(.04,6,5),M(0x8a2a1a,.6),.18,.16,0);
  mesh(vn,new T.ConeGeometry(.02,.05,4),M(0xe0a020,.6),.23,.16,0,[0,0,-PI/2]);
  mesh(vn,new T.BoxGeometry(.2,.015,.1),br,-.24,0,0,[0,0,0]);
  mesh(g,new T.SphereGeometry(.04,6,5),M(0xb8903a,.4,.6),0,1.3,0);
  var sp=0,k0=0,lt=0;
  C.items.a35_vane=function(){k0=now()+2800;C.sfx('chat');C.toast('🐓 השבשבת מסתובבת בחריקה ועוצרת לכיוון הפנימה. התרנגול מעדיף כנראה להיות בתוך הטירה, כמו כולנו.');tone(300,.1,'sawtooth',.02);tone(340,.12,'sawtooth',.02,.12);};
  hit('a35_vane',9.2,4.3,-51.1,.5);
  ANI.push(function(t){var dt=Math.min(.1,Math.abs(t-lt));lt=t;var q=Math.max(0,(k0-now())/2800);sp+=dt*(.3*Math.sin(t*.4)+q*q*9);vn.rotation.y=sp;});
  feat('weathervane','attic_roof');
})();

/* 4. הגניזה: מגדלור צעצוע עם אלומה מסתובבת; לחיצה מאיצה */
(function(){
  var g=grp(4.4,0,-41.1,0);
  mesh(g,new T.CylinderGeometry(.16,.2,.08,8),M(0x5a5a62,.9),0,.04,0);
  mesh(g,new T.CylinderGeometry(.08,.13,.7,8),M(0xe8e0d0,.8),0,.43,0);
  mesh(g,new T.CylinderGeometry(.085,.1,.08,8),M(0xc03a3a,.8),0,.3,0);
  mesh(g,new T.CylinderGeometry(.095,.085,.07,8),M(0xc03a3a,.8),0,.55,0);
  mesh(g,new T.CylinderGeometry(.1,.1,.03,8),M(0x2a2a30,.6),0,.8,0);
  var bm=new T.Group();bm.position.set(0,.88,0);g.add(bm);
  mesh(bm,new T.SphereGeometry(.06,7,6),B(0xfff0a0),0,0,0);
  var beam=mesh(bm,new T.ConeGeometry(.05,.5,6,1,true),new T.MeshBasicMaterial({color:0xfff0a0,transparent:true,opacity:.35,depthWrite:false,side:T.DoubleSide}),.27,0,0,[0,0,-PI/2]);
  mesh(g,new T.ConeGeometry(.1,.1,8),M(0x2a2a30,.6),0,.96,0);
  var sp=0,k0=0,lt=0;
  C.items.a35_lighthouse=function(){k0=now()+3000;C.sfx('chat');C.toast('🗼 מגדלור הצעצוע מאיץ ומטאטא את הגניזה באלומה זהובה. אפילו הכוכבים מעבר לחלון מצמצמים עיניים.');tone(700,.06,'sine',.03);tone(880,.06,'sine',.03,.09);tone(1100,.1,'sine',.03,.18);};
  hit('a35_lighthouse',4.4,.6,-41.1,.5);
  ANI.push(function(t){var dt=Math.min(.1,Math.abs(t-lt));lt=t;var q=Math.max(0,(k0-now())/3000);sp+=dt*(1.6+q*9);bm.rotation.y=sp;beam.material.opacity=.25+.15*Math.sin(t*3)+q*.2;});
  feat('lighthouse','attic_genizah');
})();
}catch(e){console.warn('r35_attic',e);}
});
