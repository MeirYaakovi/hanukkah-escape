/* wing_r40_attic: ריצה 36 - עליית הגג. 2 משחקי חדר (גלגלי הלול, חפשו את הפנס) + 4 עצמים. נראה ומונפש רק בעליית הגג. */
addWing('r40_attic', function(C){
try{
var T=C.THREE,FY=7.2,PI=Math.PI;
C.feat=C.feat||[];
function reg(k,room){C.feat['attic_r40_'+k]=room;}
var G=new T.Group();G.position.set(0,FY,0);C.scene.add(G);G.visible=false;G.userData.r40=1;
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
function feat(k,room){reg(k,room);C.feats=C.feats||[];C.feats.push('r40:attic-'+k);}
function game(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var f=function(box,done){if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}
    var g=last={dead:false,won:false,tm:[]};
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r40force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  f.roomId=id;f.isR24=true;f.isR33=true;f.isR40=true;f.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=f;(C.r40games=C.r40games||{})[id]=f;C.feats=C.feats||[];C.feats.push('r40:attic:'+key);reg(key,id);
}


/* משחק 1. המחבוא: גחליליות - לוחצים על הגחלילית הזוהרת, חמש תפיסות לפני שהזמן אוזל */
game('attic_secret','game_firefly-catch',function(box,g){
  head(box,'✨ תפסו גחליליות','גחליליות מהבהבות במחבוא. לחצו על הדולקת לפני שהיא נכבית. צריך לתפוס חמש. לחיצה על חשוכה מאפסת חצי מהתפיסות.');
  var N=9,got=0,on=-1,tmo=null;
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:24px;direction:rtl',null,box);
  var grid=el('div','display:grid;grid-template-columns:repeat(3,72px);gap:8px;justify-content:center;direction:ltr;margin:8px auto',null,box);
  var cs=[];
  function paint(){cs.forEach(function(c,i){c.textContent=i===on?'✨':'';c.style.background=i===on?'#6a5a10':'#1c1a2e';});st.textContent='נתפסו '+got+' מתוך 5';}
  function next(){if(g.dead)return;var n;do{n=Math.floor(Math.random()*N);}while(n===on);on=n;paint();clearTimeout(tmo);tmo=setTimeout(next,1100);g.tm.push(tmo);}
  function tap(i){if(g.won)return;if(i===on){got++;C.sfx('pick');if(got>=5){on=-1;paint();g.win('חמש גחליליות נתפסו בכוס והמחבוא מתמלא באור חמים.');return;}next();}else{C.sfx('bad');got=Math.floor(got/2);paint();}}
  for(var i=0;i<N;i++)(function(k){var c=el('button',BT+'width:72px;height:72px;font-size:30px;background:#1c1a2e',null,grid);c.onclick=function(){tap(k);};cs.push(c);})(i);
  g.solve=function(){got=4;on=0;tap(0);};
  next();
});

/* משחק 2. הגג: סדר הארובות - מחליפים שתי ארובות שכנות עד שהגבהים עולים משמאל לימין */
game('attic_roof','game_chimney-sort',function(box,g){
  head(box,'🏠 סדר הארובות','חמש ארובות בגבהים שונים. לחצו על ארובה ואחר כך על שכנה שלה כדי להחליף ביניהן. סדרו מהנמוכה לגבוהה, משמאל לימין.');
  var A=[1,2,3,4,5],sel=-1,mv=0;
  do{for(var k=4;k>0;k--){var j=Math.floor(Math.random()*(k+1)),t=A[k];A[k]=A[j];A[j]=t;}}while(sorted());
  function sorted(){for(var i=1;i<5;i++)if(A[i]<A[i-1])return false;return true;}
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:24px;direction:rtl',null,box);
  var row=el('div','display:flex;gap:8px;justify-content:center;align-items:flex-end;direction:ltr;height:140px;margin:10px 0',null,box);
  var bs=[];
  function paint(){bs.forEach(function(b,i){b.style.height=(30+A[i]*20)+'px';b.style.borderColor=i===sel?'#ffd060':'#555';b.textContent='🧱';});st.textContent='החלפות: '+mv;}
  function press(i){if(g.won)return;if(sel<0){sel=i;paint();return;}
    if(Math.abs(sel-i)===1){var t=A[sel];A[sel]=A[i];A[i]=t;mv++;C.sfx('pick');sel=-1;paint();if(sorted())g.win('הארובות מסודרות כמדרגות והעשן עולה בשורה ישרה.');}else{sel=i===sel?-1:i;paint();}}
  for(var q=0;q<5;q++)(function(i){var b=el('button',BT+'width:52px;background:#7a3a2a;font-size:22px;border-width:3px',null,row);b.onclick=function(){press(i);};bs.push(b);})(q);
  g.solve=function(){A.sort(function(a,b){return a-b;});sel=-1;paint();g.win('הארובות מסודרות כמדרגות והעשן עולה בשורה ישרה.');};
  paint();
});

/* 1. אולם החנוכה: פרפר נייר מרחף במעגל; לחיצה מנפנפת */
(function(){
  var g=grp(1.1,0,-42.4,0);
  var bf=new T.Group();bf.position.set(0,1.9,0);g.add(bf);
  var wm=M(0xe8703a,.7),wm2=M(0xf0c040,.7),W=[];
  [-1,1].forEach(function(s){var w=new T.Group();bf.add(w);var a=mesh(w,new T.BoxGeometry(.16,.01,.14),wm,s*.09,0,-.04);var b=mesh(w,new T.BoxGeometry(.11,.01,.1),wm2,s*.07,0,.08);w.userData.s=s;W.push(w);});
  mesh(bf,new T.CylinderGeometry(.012,.012,.2,5),M(0x2a2a2a,.6),0,0,0,[PI/2,0,0]);
  var k0=0;
  C.items.a40_butterfly=function(){k0=now()+2500;C.sfx('chat');C.toast('🦋 פרפר הנייר מנופף בכנפיים כתומות. מישהו קיפל אותו מדף ישן ושכח לכתוב עליו משאלה.');tone(1200,.04,'sine',.03);tone(1500,.05,'sine',.03,.08);};
  hit('a40_butterfly',1.1,1.9,-42.4,.6);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/2500),f=3+q*12;W.forEach(function(w){w.rotation.z=w.userData.s*(.25+.55*Math.abs(Math.sin(t*f)));});var a=t*(.5+q*1.5);bf.position.set(Math.cos(a)*.4,1.9+Math.sin(t*1.5)*.08,Math.sin(a)*.4);bf.rotation.y=-a;});
  feat('butterfly','attic_main');
})();

/* 2. המצפה: קערה עם נרות צפים; לחיצה מטלטלת את המים */
(function(){
  var g=grp(10.9,0,-43.9,0),wd=M(0x5a3a1c,.85);
  mesh(g,new T.CylinderGeometry(.22,.25,.4,8),wd,0,.2,0);
  mesh(g,new T.CylinderGeometry(.3,.2,.16,12),M(0xb8903a,.4,.6),0,.48,0);
  mesh(g,new T.CylinderGeometry(.27,.27,.01,12),new T.MeshStandardMaterial({color:0x3a6a9a,roughness:.1,transparent:true,opacity:.8}),0,.55,0);
  var cm=M(0xf4efdc,.8),fm=B(0xffcc50),C3=[];
  for(var i=0;i<3;i++){var c=new T.Group();g.add(c);mesh(c,new T.CylinderGeometry(.03,.03,.07,6),cm,0,.035,0);var fl=mesh(c,new T.SphereGeometry(.02,5,4),fm,0,.09,0);fl.scale.set(.8,1.5,.8);c.userData={i:i,fl:fl};C3.push(c);}
  var k0=0;
  C.items.a40_floatcandles=function(){k0=now()+2500;C.sfx('chat');C.toast('🕯️ הנרות הצפים מתנדנדים במים ומשרטטים עיגולים של אור. הצופים בכוכבים מבקשים משאלה על כל להבה.');tone(660,.08,'sine',.03);tone(880,.1,'sine',.03,.1);};
  hit('a40_floatcandles',10.9,.6,-43.9,.5);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/2500);C3.forEach(function(c,i){var a=t*(.4+q*1.2)+i*2.1,r=.12+q*.05;c.position.set(Math.cos(a)*r,.55+Math.sin(t*3+i)*.01*(1+q*3),Math.sin(a)*r);c.rotation.z=Math.sin(t*2+i)*.05*(1+q*3);c.userData.fl.scale.y=1.5+Math.sin(t*14+i*2)*.3;});});
  feat('floatcandles','attic_obs');
})();

/* 3. הגג: מטוס נייר מרחף במעגל; לחיצה מזנקת */
(function(){
  var g=grp(8.8,3,-49.0,0);
  var pl=new T.Group();g.add(pl);
  var pm=new T.MeshStandardMaterial({color:0xf4efdc,roughness:.8,side:T.DoubleSide});
  var sh=new T.Shape();sh.moveTo(.18,0);sh.lineTo(-.12,.1);sh.lineTo(-.06,0);sh.lineTo(-.12,-.1);sh.lineTo(.18,0);
  mesh(pl,new T.ShapeGeometry(sh),pm,0,0,0,[-PI/2,0,0]);
  mesh(pl,new T.BoxGeometry(.2,.015,.012),M(0xd0c8b0,.9),0,-.01,0);
  var k0=0,ph=0,lt=0;
  C.items.a40_paperplane=function(){k0=now()+2500;C.sfx('chat');C.toast('✈️ מטוס הנייר מזנק מעל הגג ועושה סיבוב מלא. מישהו קיפל אותו מדף חנוכה ושלח אותו אל הכוכבים.');tone(500,.1,'triangle',.03);tone(800,.15,'triangle',.03,.1);};
  hit('a40_paperplane',8.8,3+1.8,-49.0,.9);
  ANI.push(function(t){var dt=Math.min(.1,Math.abs(t-lt));lt=t;var q=Math.max(0,(k0-now())/2500);ph+=dt*(.5+q*2.5);var r=.9+q*.3;pl.position.set(Math.cos(ph)*r,1.8+Math.sin(ph*2)*.15,Math.sin(ph)*r);pl.rotation.y=-ph-PI/2;pl.rotation.x=Math.sin(ph*2)*.2;});
  feat('paperplane','attic_roof');
})();

/* 4. הלול: מזין ציפורים תלוי עם דרור; לחיצה מנדנדת */
(function(){
  var g=grp(-2.25,0,-49.4,0),wd=M(0x6a4a22,.85);
  mesh(g,new T.CylinderGeometry(.015,.015,.6,5),M(0x5a5a62,.6,.5),0,2.2,0);
  var sw=new T.Group();sw.position.set(0,2.5,0);g.add(sw);
  mesh(sw,new T.BoxGeometry(.3,.02,.2),wd,0,-.9,0);
  mesh(sw,new T.BoxGeometry(.3,.1,.02),wd,0,-.85,.1);mesh(sw,new T.BoxGeometry(.3,.1,.02),wd,0,-.85,-.1);
  mesh(sw,new T.BoxGeometry(.02,.1,.2),wd,.15,-.85,0);mesh(sw,new T.BoxGeometry(.02,.1,.2),wd,-.15,-.85,0);
  mesh(sw,new T.CylinderGeometry(.01,.01,.9,4),M(0x5a5a62,.6,.5),0,-.45,0);
  mesh(sw,new T.SphereGeometry(.07,7,6),M(0xc8a050,.9),0,-.82,0);
  var bd=new T.Group();bd.position.set(.18,-.78,0);sw.add(bd);
  var bm=M(0x8a6a3a,.9);mesh(bd,new T.SphereGeometry(.04,6,5),bm,0,0,0).scale.set(1.3,1,.8);mesh(bd,new T.SphereGeometry(.025,6,5),bm,.04,.03,0);mesh(bd,new T.ConeGeometry(.01,.02,4),M(0xe0a020,.6),.07,.03,0,[0,0,-PI/2]);
  var k0=0;
  C.items.a40_feeder=function(){k0=now()+2600;C.sfx('chat');C.toast('🐦 מזין הציפורים מתנדנד והדרור מנקר גרגרים. הינשוף מעמיד פנים שהוא ישן ולא שם לב.');tone(1800,.03,'square',.02);tone(2000,.03,'square',.02,.1);tone(1700,.03,'square',.02,.2);};
  hit('a40_feeder',-2.25,1.6,-49.4,.5);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/2600);sw.rotation.z=Math.sin(t*1.3)*.04+Math.sin(t*5)*q*.18;bd.rotation.z=Math.max(0,Math.sin(t*(4+q*10)))*-.5*(.3+q);});
  feat('feeder','attic_loft');
})();
}catch(e){console.warn('r40_attic',e);}
});
