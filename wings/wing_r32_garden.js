/* wing_r32_garden: ריצה 29 - הגן. 2 משחקי חדר חדשים (g_veg מגדל הדלעות, g_green מאזני החממה; 50/50 מול הקיים, CASTLE.r32force=true כופה) + 4 עצמים (מד גשם, פרפרים, עז, סירת נייר). */
addWing('r32_garden', function(C){
try{
var T=C.THREE,PI=Math.PI,inG=false,hits=[],gt=0;
var grp=new T.Group();grp.visible=false;C.scene.add(grp);grp.userData.r32=1;
var MC={};function M(c,r,m){var k=c+'_'+r+'_'+(m||0);return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:c,roughness:r==null?.85:r,metalness:m||0}));}
function mesh(par,geo,mat,x,y,z){var m=new T.Mesh(geo,mat);m.position.set(x,y,z);par.add(m);return m;}
var GB=new T.BoxGeometry(1,1,1),GS=new T.SphereGeometry(1,8,6),GC8=new T.CylinderGeometry(1,1,1,8),GCN=new T.ConeGeometry(1,1,8);
function Bx(par,w,h,d,mat,x,y,z){var m=mesh(par,GB,mat,x,y,z);m.scale.set(w,h,d);return m;}
function El(par,rx,ry,rz,mat,x,y,z){var m=mesh(par,GS,mat,x,y,z);m.scale.set(rx,ry,rz);return m;}
function Cy(par,rt,h,mat,x,y,z){var m=mesh(par,GC8,mat,x,y,z);m.scale.set(rt,h,rt);return m;}
function Cn(par,r,h,mat,x,y,z){var m=mesh(par,GCN,mat,x,y,z);m.scale.set(r,h,r);return m;}
function G(x,y,z,ry){var g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry||0;grp.add(g);return g;}
function hit(name,x,y,z,r){var h=C.mkHit(name,x,y,z,r);h.visible=false;hits.push(h);return h;}
function anim(f){C.winAnim.push(function(t){gt=t;if(inG)f(t);});}
var AC=null;
function tone(f,d,type,v,delay){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),n=AC.createGain(),t0=AC.currentTime+(delay||0);o.type=type||'sine';o.frequency.value=f;n.gain.setValueAtTime(v||.06,t0);n.gain.exponentialRampToValueAtTime(.0005,t0+d);o.connect(n);n.connect(AC.destination);o.start(t0);o.stop(t0+d+.02);}catch(e){}}
var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
trk.onBeforeRender=function(rd,sc,cam){var on=cam.position.x>12.8&&cam.position.z>-12&&cam.position.z<37;if(on!==inG){inG=on;grp.visible=on;hits.forEach(function(h){h.visible=on;});}};
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function head(box,title,sub){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;text-align:center;margin:4px 0',title,box);el('div','font-size:14px;opacity:.85;text-align:center;margin-bottom:8px;line-height:1.4',sub,box);return el('div','text-align:center;font-size:15px;min-height:22px;margin:6px 0',null,box);}
var BT='border-radius:14px;border:2px solid rgba(255,255,255,.3);color:#fff;cursor:pointer;touch-action:manipulation;padding:0;';
function F32(key,room){C.feat=C.feat||{};C.feat['garden_r32_'+key]=room;C.feats=C.feats||[];C.feats.push('r32:garden-'+key);}
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}last=g;
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r32force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  nf.roomId=id;nf.isR24=true;nf.isR32=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=nf;F32('game_'+key,id);
}

/* משחק 1. g_veg: "מגדל הדלעות" - מעבירים ארבע דלעות מגדלים לפי גודל מערוגה לערוגה, גדולה לא על קטנה */
variant('g_veg','pumpkin-tower',function(box,g){
  head(box,'🎃 מגדל הדלעות','ארבע דלעות ערומות בערוגה הראשונה, הקטנה למעלה. העבירו את כולן לערוגה השלישית. מזיזים דלעת אחת בכל פעם, רק את העליונה, ואסור להניח דלעת גדולה על קטנה ממנה. לחצו על ערוגה כדי לבחור מאיפה, ואז על ערוגה כדי להניח.');
  var P=[[4,3,2,1],[],[]],sel=-1,mv=0,st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:22px;direction:rtl',null,box);
  var row=el('div','display:flex;gap:8px;justify-content:center;direction:ltr;margin:8px 0',null,box),cols=[];
  for(var i=0;i<3;i++)(function(i){var c=el('button',BT+'width:96px;height:170px;background:#3a2a14;display:flex;flex-direction:column-reverse;align-items:center;padding:4px;gap:2px',null,row);cols.push(c);c.onclick=function(){tap(i);};})(i);
  function paint(sync){cols.forEach(function(c,i){c.textContent='';c.style.borderColor=sel===i?'#ffe9b0':'rgba(255,255,255,.3)';P[i].forEach(function(d){el('div','width:'+(18+d*17)+'px;height:30px;border-radius:15px;background:#e8802a;font-size:11px;line-height:30px;color:#3a1a00',null,c).textContent='🎃';});});
    st.textContent='מהלכים: '+mv+(sel>=0?' (נבחרה ערוגה '+(sel+1)+')':'');}
  function tap(i,sync){if(g.won)return;
    if(sel<0){if(P[i].length){sel=i;C.sfx('pick');}paint();return;}
    if(sel===i){sel=-1;paint();return;}
    var a=P[sel],b=P[i],d=a[a.length-1];
    if(b.length&&b[b.length-1]<d){C.sfx('bad');sel=-1;paint();return;}
    b.push(a.pop());mv++;sel=-1;C.sfx('pick');paint();
    if(P[2].length===4){var m='כל הדלעות עברו, מהגדולה ועד הקטנה. הגנן מניד בראשו בהערכה.';if(sync)g.win(m);else g.tm.push(setTimeout(function(){g.win(m);},350));}}
  paint();
  g.solve=function(){P=[[4,3,2,1],[],[]];sel=-1;mv=0;paint();
    (function h(n,a,b,c){if(n===0)return;h(n-1,a,c,b);tap(a,true);tap(c,true);h(n-1,b,a,c);})(4,0,1,2);};
});

/* משחק 2. g_green: "מאזני החממה" - תשעה עציצים, אחד כבד יותר. שני שקילות בלבד, ואז בוחרים */
variant('g_green','pot-scale',function(box,g){
  var N=9,H=Math.floor(Math.random()*N),L=[],R=[],used=0,res='';
  head(box,'⚖️ מאזני החממה','בין תשעה עציצים זהים אחד כבד יותר, כי מישהו הסתיר בו אבן. יש לכם מאזניים ושתי שקילות בלבד. הניחו עציצים בכל כף (אותו מספר בכל צד) ולחצו "שקלו", ואז בחרו את העציץ הכבד.');
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:22px;direction:rtl',null,box);
  var sc=el('div','display:flex;gap:6px;justify-content:center;direction:ltr;margin:6px 0',null,box);
  var pl=el('div','flex:1;min-height:50px;background:#2a3a4a;border-radius:10px;padding:4px;text-align:center;font-size:18px',null,sc),pr=el('div','flex:1;min-height:50px;background:#2a3a4a;border-radius:10px;padding:4px;text-align:center;font-size:18px',null,sc);
  var grid=el('div','display:grid;grid-template-columns:repeat(3,64px);gap:6px;justify-content:center;direction:ltr;margin:8px auto',null,box),btn=[];
  var go=el('button',BT+'display:block;margin:6px auto;width:150px;height:42px;font-size:16px;background:#8a5a20','שקלו',box),fin=false;
  function paint(){pl.textContent=L.map(function(i){return '🪴'+(i+1);}).join(' ');pr.textContent=R.map(function(i){return '🪴'+(i+1);}).join(' ');
    btn.forEach(function(b,i){b.style.background=L.indexOf(i)>=0?'#2a6a8a':R.indexOf(i)>=0?'#8a5a2a':'#2a3a22';});
    st.textContent='שקילות שנותרו: '+(2-used)+(res?' | '+res:'');}
  for(var i=0;i<N;i++)(function(i){var b=el('button',BT+'height:46px;font-size:18px;background:#2a3a22','🪴'+(i+1),grid);btn.push(b);
    b.onclick=function(){if(g.won)return;if(used>=2||fin){pick(i);return;}
      if(L.indexOf(i)>=0){L.splice(L.indexOf(i),1);R.push(i);}else if(R.indexOf(i)>=0)R.splice(R.indexOf(i),1);else L.push(i);C.sfx('pick');paint();};})(i);
  function pick(i,sync){if(g.won)return;
    if(i===H){var m='העציץ עם האבן נמצא! הגנן מבטיח לנקות אותו ולשתול בו תבלין.';if(sync)g.win(m);else g.tm.push(setTimeout(function(){g.win(m);},300));}
    else{C.sfx('bad');used=0;L=[];R=[];res='טעות. הגנן מערבב את העציצים, מתחילים מחדש.';H=Math.floor(Math.random()*N);fin=false;paint();}}
  function weigh(){if(g.won||used>=2)return;if(!L.length||L.length!==R.length){C.sfx('bad');res='שמו אותו מספר עציצים בכל כף';paint();return;}
    used++;var w=L.indexOf(H)>=0?'הכף השמאלית כבדה יותר':R.indexOf(H)>=0?'הכף הימנית כבדה יותר':'שתי הכפות שוות';res=w;L=[];R=[];C.sfx('pick');if(used>=2)res+=' | עכשיו בחרו עציץ';paint();}
  go.onclick=weigh;paint();
  g.solve=function(){used=0;L=[0,1,2];R=[3,4,5];var grp=-1;
    weigh();grp=L.length===0&&res.indexOf('שמאלית')>=0?0:res.indexOf('ימנית')>=0?1:2;
    var base=grp*3;L=[base];R=[base+1];weigh();var pk=res.indexOf('שמאלית')>=0?base:res.indexOf('ימנית')>=0?base+1:base+2;
    used=2;pick(pk,true);};
});

/* 3. g_veg: מד גשם עם מים ומצוף */
(function(){
  var X=28.7,Z=-8.3,g=G(X,0,Z,0),wd=M(0x8a5a30,.85),gl=new T.MeshStandardMaterial({color:0xcfe8ff,transparent:true,opacity:.35,roughness:.1,depthWrite:false}),bl=M(0x2a7ac8,.4),rd=M(0xc82020,.6);
  Bx(g,.05,1.1,.05,wd,0,.55,0);Cy(g,.07,.5,gl,.12,.95,0);var wt=Cy(g,.055,.3,bl,.12,.8,0);
  Bx(g,.1,.03,.03,wd,.06,.95,0);var fl=Bx(g,.1,.02,.02,rd,.12,1.0,0);
  var k0=0;
  C.items.g32_gauge=function(){k0=gt+2.5;C.sfx('chat');C.toast('🌧️ מד הגשם מראה שירד רבע כוס. הדחליל טוען שזה לא מספיק, והעגבניות שמחות לחלוטין לפי מה שאפשר להבין.');tone(500,.08,'sine',.04);tone(700,.1,'sine',.04,.12);};
  hit('g32_gauge',X+.1,.9,Z,.5);
  anim(function(t){var q=(k0-t)/2.5,u=q>0?Math.sin((1-q)*PI*4)*.03:0;wt.scale.y=.3+(q>0?.05*Math.sin((1-q)*PI):0);wt.position.y=.8;fl.position.y=1.0+u;fl.rotation.z=Math.sin(t*.7)*.04;});
  F32('raingauge','g_veg');
})();

/* 4. g_green: להקת פרפרים מעל הערוגות; לחיצה: מתפזרים */
(function(){
  var X=21.0,Z=29.5,g=G(X,0,Z,0),cs=[0xff8a30,0x60a0ff,0xf0e040,0xff60a0,0xa070ff],bs=[],MW=[];
  cs.forEach(function(c){MW.push(new T.MeshBasicMaterial({color:c,side:T.DoubleSide}));});
  var PG=new T.PlaneGeometry(.24,.2);
  for(var i=0;i<5;i++){var b=new T.Group();g.add(b);var w1=mesh(b,PG,MW[i],.12,0,0),w2=mesh(b,PG,MW[i],-.12,0,0);w1.rotation.x=w2.rotation.x=-PI/2;bs.push([b,w1,w2]);}
  var k0=0;
  C.items.g32_butterflies=function(){k0=gt+3;C.sfx('chat');C.toast('🦋 הפרפרים מתפזרים לכל עבר ומתכנסים חזרה. אחד מהם מתעקש לעבור דרך הכובע של מישהו.');for(var i=0;i<4;i++)tone(900+i*140,.06,'sine',.02,i*.12);};
  hit('g32_butterflies',X,1.4,Z,.8);
  anim(function(t){var q=Math.max(0,(k0-t)/3),R=.5+q*1.1;bs.forEach(function(e,i){var a=t*(.6+q*1.2)+i*1.26;e[0].position.set(Math.cos(a)*R,1.2+Math.sin(t*1.3+i*2)*.25+q*.3,Math.sin(a*1.2)*R);e[0].rotation.y=-a;var f=Math.sin(t*18+i)*.9;e[1].rotation.z=f;e[2].rotation.z=-f;});});
  F32('butterflies','g_green');
})();

/* 5. g_stable: פעמון על עמוד; לחיצה: מצלצל ומתנדנד */
(function(){
  var X=42.6,Z=19.0,g=G(X,0,Z,-.6),wd=M(0x8a5a30,.85),br=M(0xc89a30,.4,.6),rp=M(0xb09060,.9);
  Cy(g,.05,1.8,wd,0,.9,0);Bx(g,.8,.06,.06,wd,.35,1.75,0);Bx(g,.04,.2,.04,wd,.7,1.65,0);
  var bp=new T.Group();bp.position.set(.4,1.72,0);g.add(bp);Cn(bp,.14,.24,br,0,-.16,0).scale.y=1;El(bp,.03,.03,.03,br,0,-.01,0);var cl=El(bp,.025,.025,.025,wd,0,-.3,0);
  var k0=0;
  C.items.g32_bell=function(){k0=gt+3;C.sfx('chat');C.toast('🔔 דינג-דונג! פעמון האורווה קורא לכולם לארוחה. הסוסים כבר בתור, והחמור טוען שהוא הגיע ראשון.');tone(880,.6,'sine',.05);tone(1320,.5,'sine',.03,.02);tone(880,.6,'sine',.04,.7);};
  hit('g32_bell',X+.2,1.6,Z-.25,.5);
  anim(function(t){var q=(k0-t)/3,a=q>0?Math.sin((3-q*3)*7)*.5*q:Math.sin(t*.6)*.02;bp.rotation.z=a;cl.position.x=-a*.2;});
  F32('bell','g_stable');
})();

/* 6. g_pond: סירת נייר צפה שמתנדנדת; לחיצה: מפליגה עיגול */
(function(){
  var X=42.2,Z=-5.6,g=G(X,0,Z,0),pw=M(0xf8f4e8,.9),rd=M(0xc83a2a,.8);
  var bt=new T.Group();bt.position.set(0,.1,0);g.add(bt);
  Bx(bt,.34,.05,.12,pw,0,0,0);var sl=Bx(bt,.3,.17,.015,pw,0,.11,0);sl.rotation.z=0;Bx(bt,.12,.03,.1,rd,0,.19,0);
  var k0=0;
  C.items.g32_boat=function(){k0=gt+3;C.sfx('chat');C.toast('⛵ סירת הנייר מפליגה סיבוב קטן באגם. הברווזים עוקבים אחריה בחשדנות, ברור שהם רוצים רכבת.');tone(400,.1,'sine',.03);tone(500,.1,'sine',.03,.15);};
  hit('g32_boat',X,.2,Z,.45);
  anim(function(t){var q=(k0-t)/3,u=q>0?(1-q):0,a=u*PI*2;bt.position.set(Math.sin(a)*.3*(u>0?1:0)*Math.min(1,u*4),.1+Math.sin(t*2)*.012,(1-Math.cos(a))*.25*Math.min(1,u*4));bt.rotation.y=-a*.6;bt.rotation.z=Math.sin(t*1.8)*.08;});
  F32('boat','g_pond');
})();
}catch(e){console.warn('r32_garden',e);}
});
