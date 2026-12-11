/* wing_r61_attic: ריצה 61 - עליית הגג. 2 משחקי חדר (attic_genizah מגילת הרצף, attic_hall עכברים מתחת לשטיח) + 4 עצמים. */
addWing('r61_attic', function(C){
try{
var T=C.THREE,FY=7.2;
C.feat=C.feat||[];
function reg(k,room){C.feat['attic_r61_'+k]=room;}
var G=new T.Group();G.position.set(0,FY,0);C.scene.add(G);G.visible=false;G.userData.g14=1;G.userData.r61=1;G.userData.keep=true;
var HITS=[],ANI=[];
function hit(item,x,y,z,r){var h;C.atY(FY,function(){h=C.mkHit(item,x,y,z,r);});h.visible=false;HITS.push(h);return h;}
var MC={};function M(c,r){var k=c+'_'+r;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:c,roughness:r==null?.85:r}));}
function mesh(g,geo,m,x,y,z,p){var o=new T.Mesh(geo,m);o.position.set(x,y,z);if(p)o.rotation.set(p[0]||0,p[1]||0,p[2]||0);g.add(o);return o;}
function grp(x,y,z,ry,par){var g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry||0;(par||G).add(g);return g;}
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
function game(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var f=function(box,done){if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}
    var g=last={dead:false,won:false,tm:[]};
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r61force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  f.roomId=id;f.isR61=true;f.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=f;(C.r61games=C.r61games||{})[id]=f;C.feats=C.feats||[];C.feats.push('r61:attic:'+key);reg(key,id);
}
function feat(k,room){C.feats=C.feats||[];C.feats.push('r61:attic:'+k);reg(k,room);}

/* 1. הגניזה: "מגילת הרצף" - משלימים את המספר הבא; 3 הצלחות ברצף, טעות מאפסת */
game('attic_genizah','sequence',function(box,g){
  head(box,'📜 מגילת הרצף','על הקלף כתובה שורת מספרים וחסר בה האחרון. בחרו את המספר שממשיך את החוק. צריך 3 הצלחות ברצף, ושגיאה מאפסת.');
  var stat=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:22px',null,box);
  var scroll=el('div','direction:ltr;max-width:320px;margin:8px auto;padding:14px 8px;border-radius:12px;background:#e8d6a0;color:#3a2410;font-size:24px;font-weight:bold;text-align:center;letter-spacing:1px',null,box);
  var opts=el('div','direction:ltr;display:grid;grid-template-columns:repeat(2,1fr);gap:8px;max-width:320px;margin:10px auto',null,box);
  var streak=0,ans=0;
  function ri(a,b){return a+Math.floor(Math.random()*(b-a+1));}
  function make(){var t=ri(0,3),s=[],i,a,d,d2;
    if(t===0){a=ri(2,15);d=ri(2,9);for(i=0;i<5;i++)s.push(a+d*i);}
    else if(t===1){a=ri(1,4);d=ri(2,3);s.push(a);for(i=1;i<5;i++)s.push(s[i-1]*d);}
    else if(t===2){a=ri(1,10);d=ri(2,6);d2=ri(7,12);s.push(a);for(i=1;i<5;i++)s.push(s[i-1]+(i%2?d:d2));}
    else{a=ri(1,6);d=ri(1,3);s.push(a);for(i=1;i<5;i++)s.push(s[i-1]+d*i);}
    return s;}
  function round(){var s=make(),k=s.pop(),o=[k],cand=[k+1,k-1,k+2,k-2,k+10,k-10,k*2],i;ans=k;
    for(i=cand.length-1;i>0;i--){var j=ri(0,i),x=cand[i];cand[i]=cand[j];cand[j]=x;}
    for(i=0;i<cand.length&&o.length<4;i++)if(cand[i]>0&&o.indexOf(cand[i])<0)o.push(cand[i]);
    for(i=o.length-1;i>0;i--){var j2=ri(0,i),y=o[i];o[i]=o[j2];o[j2]=y;}
    scroll.textContent=s.join('  ,  ')+'  ,  ❓';opts.textContent='';
    o.forEach(function(v){var b=el('button',BT+'min-height:56px;font-size:24px;background:#2a3f7a',String(v),opts);b.onclick=function(){pick(v);};});
    stat.textContent='רצף '+streak+'/3';}
  function pick(v){if(g.won)return;
    if(v===ans){streak++;C.sfx('ok');tone(440+streak*120,.12,'triangle',.05);if(streak>=3){g.win('הקלף נקרא עד הסוף! הגניזה פותחת את הדלת.');return;}}
    else{streak=0;C.sfx('bad');}
    round();}
  round();
  g.solve=function(){if(g.won)return;streak=2;ans=ans;pick(ans);};
});

/* 2. אולם הכניסה: "עכברים מתחת לשטיח" - משחק ספינות עם רמזי שורות ועמודות */
game('attic_hall','mice',function(box,g){
  head(box,'🐭 עכברים מתחת לשטיח','שני עכברים מסתתרים מתחת לשטיח, אחד באורך 3 ואחד באורך 2, ישר ולא באלכסון. המספרים בצדדים אומרים כמה משבצות של עכבר יש בשורה ובעמודה. מרימים משבצות כדי למצוא את כולן, ויש רק 13 הרמות.');
  var stat=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:22px',null,box);
  var N=5,mice,rowc,colc,shots,found,state,cells=[];
  var wrap=el('div','direction:ltr;display:grid;grid-template-columns:repeat(6,minmax(0,48px));gap:3px;justify-content:center;margin:8px auto;max-width:100%',null,box);
  function place(len){for(;;){var h=Math.random()<.5,r=Math.floor(Math.random()*N),c=Math.floor(Math.random()*N),ps=[],i,ok=true;
    for(i=0;i<len;i++){var rr=r+(h?0:i),cc=c+(h?i:0);if(rr>=N||cc>=N||mice[rr*N+cc]){ok=false;break;}ps.push(rr*N+cc);}
    if(ok){ps.forEach(function(p){mice[p]=1;});return;}}}
  function init(){mice=[];state=[];shots=0;found=0;for(var i=0;i<N*N;i++){mice.push(0);state.push(0);}
    place(3);place(2);rowc=[];colc=[];for(var a=0;a<N;a++){var rs=0,cs=0;for(var b=0;b<N;b++){rs+=mice[a*N+b];cs+=mice[b*N+a];}rowc.push(rs);colc.push(cs);}
    wrap.textContent='';cells=[];
    el('div','',null,wrap);colc.forEach(function(v){el('div','text-align:center;font-size:20px;color:#9fd0ff;font-weight:bold;line-height:26px',String(v),wrap);});
    for(var r=0;r<N;r++){el('div','text-align:center;font-size:20px;color:#9fd0ff;font-weight:bold;line-height:48px',String(rowc[r]),wrap);
      for(var c=0;c<N;c++)(function(k){var b=el('button',BT+'width:100%;height:48px;font-size:24px;background:#6a4a2a',null,wrap);b.onclick=function(){tap(k);};cells.push(b);})(r*N+c);}
    paint();}
  function paint(){cells.forEach(function(b,k){b.textContent=state[k]===0?'':(mice[k]?'🐭':'·');b.style.background=state[k]===0?'#6a4a2a':(mice[k]?'#2f6a3a':'#2a3150');});
    stat.textContent='עכברים: '+found+'/5 · הרמות שנותרו: '+(13-shots);}
  function tap(k){if(g.won||g.dead||state[k]||shots>=13)return;state[k]=1;shots++;if(mice[k]){found++;C.sfx('ok');tone(700,.08,'square',.04);}else{tone(200,.06,'sine',.04);}
    paint();if(found>=5){g.win('שני העכברים נמצאו! השטיח מתקפל והדרך פנויה.');return;}
    if(shots>=13){C.sfx('bad');stat.textContent='נגמרו ההרמות, העכברים התחבאו במקום אחר...';g.tm.push(setTimeout(function(){if(!g.dead)init();},1200));}}
  init();
  g.solve=function(){if(g.won)return;for(var k=0;k<N*N;k++)if(mice[k])tap(k);};
});

/* 3. אולם הכניסה: רוח רפאים משוטטת מסדין */
(function(){
  var g=grp(-1.9,0,-39.0,.6),sh=M(0xf2f2ee,.95),dk=M(0x111118,.5);
  var gh=new T.Group();gh.position.set(0,.55,0);g.add(gh);
  var body=mesh(gh,new T.ConeGeometry(.24,.62,10,1,true),new T.MeshStandardMaterial({color:0xf2f2ee,roughness:.95,side:T.DoubleSide}),0,0,0);
  mesh(gh,new T.SphereGeometry(.15,10,8),sh,0,.34,0);
  mesh(gh,new T.SphereGeometry(.028,6,5),dk,-.055,.37,.13);mesh(gh,new T.SphereGeometry(.028,6,5),dk,.055,.37,.13);
  mesh(gh,new T.SphereGeometry(.03,6,5),dk,0,.28,.14).scale.set(1,1.4,.7);
  mesh(g,new T.CylinderGeometry(.006,.006,1.5,3),M(0xcccccc,.9),0,1.6,0);
  var k0=0;
  C.items.a61_ghost=function(){k0=now()+3000;C.sfx('chat');C.toast('👻 רוח רפאים מסדין ישן. היא צועקת "בוּ!", אבל בקול כל כך נחמד שזה יצא כמו "שלום".');tone(330,.25,'sine',.04);tone(262,.35,'sine',.04,.25);};
  hit('a61_ghost',-1.9,.7,-39.0,.5);
  ANI.push(function(t){var on=k0>now();gh.position.y=.55+Math.sin(t*(on?6:1.4))*(on?.1:.04);gh.rotation.y=Math.sin(t*(on?5:.8))*(on?.7:.15);gh.rotation.z=Math.sin(t*(on?7:1.1))*(on?.18:.04);var s=on?1.2:1;gh.scale.set(s,s,s);});
  feat('ghost','attic_hall');
})();

/* 4. המחסן: רכבת צעצוע על פסים עגולים */
(function(){
  var g=grp(-10.4,0,-43.6,0),tr=M(0x5a3a22,.8);
  mesh(g,new T.CylinderGeometry(.5,.5,.03,20),M(0x3a5a3a,.9),0,.015,0);
  var rg=new T.TorusGeometry(.38,.012,4,24);
  var r1=mesh(g,rg,M(0x888890,.4),0,.04,0,[Math.PI/2,0,0]);
  var cols=[0xb03030,0x2f6a9a,0xe0b030,0x3a8a4a],cars=[],i;
  var cg=new T.BoxGeometry(.14,.07,.07);
  for(i=0;i<4;i++){var p=new T.Group();g.add(p);mesh(p,cg,M(cols[i],.7),0,.09,0);
    if(i===0){mesh(p,new T.CylinderGeometry(.03,.035,.07,6),M(0x222222,.6),.03,.17,0);mesh(p,new T.BoxGeometry(.05,.05,.07),M(0xc8a040,.4),-.05,.15,0);}
    cars.push(p);}
  var k0=0,ph=0,lt=0;
  C.items.a61_train=function(){k0=now()+4500;C.sfx('chat');C.toast('🚂 רכבת צעצוע על פסים עגולים. היא נוסעת סביב סביב, ואף פעם לא מגיעה לשום מקום.');tone(500,.1,'square',.03);tone(500,.1,'square',.03,.18);tone(700,.3,'triangle',.04,.4);};
  hit('a61_train',-10.4,.25,-43.6,.5);
  ANI.push(function(t){var dt=Math.min(.1,Math.abs(t-lt));lt=t;var on=k0>now();ph+=dt*(on?2.6:.15);
    for(i=0;i<4;i++){var a=ph-i*.42;cars[i].position.set(Math.cos(a)*.38,0,Math.sin(a)*.38);cars[i].rotation.y=-a+Math.PI/2+Math.PI;}});
  feat('train','attic_store');
})();

/* 5. המצפה: קליידוסקופ על חצובה */
(function(){
  var g=grp(10.5,0,-45.0,Math.PI,G);
  var br=M(0xc8a040,.35);
  [[-.25,-.2],[.25,-.2],[0,.3]].forEach(function(l){mesh(g,new T.CylinderGeometry(.015,.02,.7,5),M(0x5a3a22,.8),l[0]*.6,.35,l[1]*.6,[l[1]*.3,0,-l[0]*.3]);});
  var tube=new T.Group();tube.position.set(0,.74,0);tube.rotation.x=.25;g.add(tube);
  mesh(tube,new T.CylinderGeometry(.06,.07,.42,10),M(0x7a2a2a,.5),0,0,0,[Math.PI/2,0,0]);
  mesh(tube,new T.TorusGeometry(.065,.012,4,10),br,0,0,.22);
  var cg=new T.OctahedronGeometry(.03,0),cm=[],i;
  var cs=[0xff5a5a,0x5ac8ff,0xffd24a,0x7aff8a,0xc07aff],lens=new T.Group();lens.position.set(0,0,-.215);tube.add(lens);
  for(i=0;i<5;i++){var m=new T.MeshBasicMaterial({color:cs[i]});var o=mesh(lens,cg,m,0,0,0);o.position.set(Math.cos(i*1.26)*.035,Math.sin(i*1.26)*.035,0);cm.push(o);}
  var k0=0;
  C.items.a61_kaleido=function(){k0=now()+3200;C.sfx('chat');C.toast('🔮 קליידוסקופ על חצובה. כל סיבוב יוצר צורה שלא תחזור לעולם, ואף אחד לא מספיק לצייר אותה.');tone(880,.12,'sine',.03);tone(1100,.12,'sine',.03,.12);tone(1320,.2,'sine',.03,.24);};
  hit('a61_kaleido',10.5,.8,-45.0,.45);
  ANI.push(function(t){var on=k0>now();lens.rotation.z=t*(on?4:.4);for(i=0;i<5;i++){var s=1+Math.sin(t*(on?8:1.5)+i)*.4;cm[i].scale.set(s,s,s);}});
  feat('kaleido','attic_obs');
})();

/* 6. הגג: קרחונים תלויים מקורת עץ, נוטפים */
(function(){
  var g=grp(8.8,3,-51.3,0),wd=M(0x5a3a22,.85);
  mesh(g,new T.CylinderGeometry(.05,.05,1.9,6),wd,-.75,.95,0);mesh(g,new T.CylinderGeometry(.05,.05,1.9,6),wd,.75,.95,0);
  mesh(g,new T.BoxGeometry(1.7,.1,.14),wd,0,1.9,0);
  var im=new T.MeshStandardMaterial({color:0xcfeaff,roughness:.15,metalness:.1,transparent:true,opacity:.75});
  var ig=new T.ConeGeometry(.04,1,5);ig.rotateX(Math.PI);ig.translate(0,-.5,0);
  var ic=[],i,lens=[.3,.5,.22,.42,.35,.55,.25];
  for(i=0;i<7;i++){var o=mesh(g,ig,im,-.66+i*.22,1.85,.03);o.scale.set(1,lens[i],1);o.scale.x=1+lens[i]*.5;ic.push(o);}
  var dr=mesh(g,new T.SphereGeometry(.025,6,5),im,.0,1.4,.03);
  var k0=0;
  C.items.a61_icicles=function(){k0=now()+3000;C.sfx('chat');C.toast('🧊 קרחונים תלויים על קורת הגג. הם נוטפים בקצב של שעון עתיק ומנצנצים כל פעם שמישהו עובר.');tone(1500,.05,'sine',.04);tone(1900,.05,'sine',.04,.12);tone(1700,.06,'sine',.04,.3);};
  hit('a61_icicles',8.8,4.6,-51.3,.6);
  ANI.push(function(t){var on=k0>now(),ph=(t*(on?2.2:.7))%1,ic0=ic[3];dr.position.set(-.66+3*.22,1.85-lens[3]*1-ph*ph*1.0,.03);dr.visible=ph>.02;dr.scale.setScalar(on?1.3:1);
    for(i=0;i<7;i++)ic[i].rotation.z=on?Math.sin(t*14+i)*.06:0;});
  feat('icicles','attic_roof');
})();

}catch(e){console.warn('r61_attic',e);}
});
