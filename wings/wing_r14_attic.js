/* wing_r14_attic: ריצה 8 - עליית הגג. 2 משחקי חדר (אולם הכניסה, לול היונים) + 5 עצמים. קבוצה אחת מוסתרת כשהשחקן לא למעלה; אנימציה רק למעלה. */
addWing('r14_attic', function(C){
try{
var T=C.THREE,FY=7.2;
C.feat=C.feat||[];
function reg(k,room){C.feat['attic_r14_'+k]=room;}
var G=new T.Group();G.position.set(0,FY,0);C.scene.add(G);G.visible=false;
var HITS=[],ANI=[];
function hit(item,x,y,z,r){var h;C.atY(FY,function(){h=C.mkHit(item,x,y,z,r);});h.visible=false;HITS.push(h);return h;}
var MC={};function M(c,r){var k=c+'_'+r;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:c,roughness:r==null?.85:r}));}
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

function feat(k,room){reg(k,room);C.feats=C.feats||[];C.feats.push('r14:attic-'+k);}
var SK=M(0xd8b090,.7);

/* 1. אולם הכניסה: מעמד מטריות עם מטריה שמתנדנדת */
(function(){
  var g=grp(-1.2,0,-39.35,0),br=M(0x2a2a2e,.4);
  mesh(g,new T.CylinderGeometry(.14,.12,.55,10,1,true),br,0,.28,0);mesh(g,new T.CylinderGeometry(.12,.12,.02,10),br,0,.01,0);
  var um=new T.Group();um.position.y=.5;g.add(um);
  mesh(um,new T.CylinderGeometry(.012,.012,.9,5),M(0x5a3a1c),0,.35,0);
  mesh(um,new T.ConeGeometry(.14,.28,8),M(0x7a1f2a,.8),0,.85,0);
  mesh(um,new T.TorusGeometry(.04,.01,5,8,Math.PI),M(0x5a3a1c),.04,-.1,0,[0,0,Math.PI]);
  mesh(g,new T.CylinderGeometry(.01,.01,.8,5),M(0x5a3a1c),.07,.8,.03,[0,0,-.1]);
  var k0=0;
  C.items.a14_umbrella=function(){k0=now()+2400;C.sfx('chat');C.toast('☂️ מטריה ישנה מתנדנדת במעמד. בעליית הגג יורד גשם רק דרך הגג, ובכל זאת מישהו שומר אחת מוכנה.');tone(300,.12,'triangle',.05);tone(250,.15,'triangle',.04,.12);};
  hit('a14_umbrella',-1.2,.8,-39.35,.5);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/2400);um.rotation.z=Math.sin(t*9)*q*.18;});
  feat('umbrella','attic_hall');
})();

/* 2. אולם החנוכה: קערת גלט עם מטבעות נוצצים */
(function(){
  var g=grp(2.2,0,-44.2,0),dk=M(0x4a2c14,.8),go=M(0xe8c030,.3);
  mesh(g,new T.CylinderGeometry(.18,.18,.7,10),dk,0,.35,0);
  mesh(g,new T.CylinderGeometry(.26,.12,.12,12),M(0xb87333,.35),0,.76,0);
  var cs=[];for(var i=0;i<6;i++){var c=mesh(g,new T.CylinderGeometry(.05,.05,.01,8),go,Math.cos(i*1.05)*.12,.84,Math.sin(i*1.05)*.12,[.2*i%1,0,.15]);cs.push(c);}
  var sp=mesh(g,new T.SphereGeometry(.025,5,4),B(0xfff4b0),0,.95,0);
  var k0=0;
  C.items.a14_gelt=function(){k0=now()+2500;C.sfx('chat');C.toast('🪙 מטבעות גלט מצלצלים בקערת נחושת. כולם שוקולד, ובכל זאת מישהו כבר ספר אותם פעמיים.');tone(2000,.1,'triangle',.04);tone(2400,.1,'triangle',.04,.08);tone(1800,.12,'triangle',.04,.18);};
  hit('a14_gelt',2.2,.9,-44.2,.5);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/2500);for(var i=0;i<6;i++)cs[i].position.y=.84+q*Math.abs(Math.sin(t*14+i))*.1;sp.visible=((t*2)%1)<.5||q>0;sp.position.x=Math.sin(t)*.1;});
  feat('gelt','attic_main');
})();

/* 3. לול היונים: ספל מים לציפורים עם טבעות */
(function(){
  var g=grp(-1.9,0,-50.9,0);
  mesh(g,new T.CylinderGeometry(.06,.1,.4,8),M(0x8a8a90,.8),0,.2,0);
  mesh(g,new T.CylinderGeometry(.28,.2,.08,12),M(0x8a8a90,.7),0,.44,0);
  mesh(g,new T.CircleGeometry(.24,12),new T.MeshBasicMaterial({color:0x6a9acc,transparent:true,opacity:.8}),0,.485,0,[-Math.PI/2,0,0]);
  var rm=new T.MeshBasicMaterial({color:0xe0f0ff,transparent:true,opacity:0,side:T.DoubleSide,depthWrite:false});
  var rg=mesh(g,new T.RingGeometry(.85,1,14),rm,0,.49,0,[-Math.PI/2,0,0]);rg.scale.setScalar(.01);
  var k0=0;
  C.items.a14_birdbath=function(){k0=now()+2200;C.sfx('chat');C.toast('💧 הציפורים שותות ומתיזות. כאן המים נקיים יותר מאשר בכל מקום אחר בעליית הגג.');tone(1500,.06,'sine',.04);tone(1700,.06,'sine',.04,.12);tone(1400,.06,'sine',.04,.26);};
  hit('a14_birdbath',-1.9,.5,-50.9,.5);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/2200),p=(t*.6)%1;if(q>0)p=1-q;rg.scale.setScalar(.01+p*.25);rm.opacity=q>0?(1-p)*.7:(1-p)*.2;});
  feat('birdbath','attic_loft');
})();

/* 4. המצפה: מודל מערכת שמש קטן עם כוכבי לכת מסתובבים */
(function(){
  var g=grp(9.2,0,-45.2,0),dk=M(0x4a2c14,.8);
  mesh(g,new T.BoxGeometry(.7,.05,.5),dk,0,.72,0);mesh(g,new T.BoxGeometry(.6,.7,.04),dk,0,.35,0);
  var sun=mesh(g,new T.SphereGeometry(.06,8,6),B(0xffc830),0,.95,0),pl=[];
  [[.14,0x6a9acc,.025],[.22,0xd06040,.03],[.32,0xc8a060,.04]].forEach(function(d,i){
    mesh(g,new T.RingGeometry(d[0]-.002,d[0]+.002,18),B(0x887755),0,.95,0,[-Math.PI/2,0,0]);
    var p=mesh(g,new T.SphereGeometry(d[2],6,5),M(d[1],.6),d[0],.95,0);pl.push([p,d[0],i]);});
  var k0=0;
  C.items.a14_orrery=function(){k0=now()+3000;C.sfx('chat');C.toast('🪐 מודל מערכת השמש מסתובב. כוכבי הלכת מסודרים יפה, אבל הירח של מישהו נעלם מהמגירה.');tone(523,.25,'sine',.04);tone(659,.25,'sine',.04,.12);tone(784,.3,'sine',.04,.24);};
  hit('a14_orrery',9.2,.95,-45.2,.5);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/3000),s=.3+q*3;for(var i=0;i<3;i++){var d=pl[i],a=t*s/(1+d[2]);d[0].position.set(Math.cos(a)*d[1],.95,Math.sin(a)*d[1]);}});
  feat('orrery','attic_obs');
})();

/* 5. המחסן: כן ציור עם ציור לא גמור; לחיצה מוסיפה משיכת מכחול */
(function(){
  var g=grp(-6.4,0,-45.2,0),wd=M(0x6a4a2a,.8);
  [-.28,.28].forEach(function(x){mesh(g,new T.CylinderGeometry(.018,.018,1.7,5),wd,x,.85,.1,[.12,0,x*.4]);});
  mesh(g,new T.CylinderGeometry(.018,.018,1.6,5),wd,0,.8,-.2,[-.2,0,0]);
  mesh(g,new T.BoxGeometry(.62,.04,.06),wd,0,.55,.1);
  var cv=mesh(g,new T.BoxGeometry(.56,.7,.03),M(0xf2ecd8,.9),0,.95,.08,[-.1,0,0]);
  var cols=[0xd04030,0xf0c040,0x3a78d8],sts=[];
  cols.forEach(function(c,i){var s=mesh(g,new T.PlaneGeometry(.2,.04),new T.MeshBasicMaterial({color:c,side:T.DoubleSide}),-.1+i*.1,1.1-i*.12,.1,[-.1,0,i*.4-.3]);s.visible=i===0;sts.push(s);});
  var n=1;
  C.items.a14_easel=function(){n=Math.min(3,n+1);if(n===3&&sts[2].visible){n=1;}sts.forEach(function(s,i){s.visible=i<n;});C.sfx('chat');C.toast('🎨 כן ציור עם ציור לא גמור: חגיגת צבעים, ועוד קצת ושמיים. מישהו התחיל ואז נרדם.');tone(440+n*110,.2,'sine',.04);};
  hit('a14_easel',-6.4,1.0,-45.2,.5);
  feat('easel','attic_store');
})();

/* 6. הגניזה: ערימת ספרים עם סימנייה מתנפנפת וערפל אבק */
(function(){
  var g=grp(9.3,0,-37.0,-.4),cs=[0x6a2a2a,0x2a4a6a,0x4a5a2a,0x6a4a2a];
  cs.forEach(function(c,i){mesh(g,new T.BoxGeometry(.45-i*.04,.09,.32-i*.02),M(c,.9),0,.045+i*.09,0,[0,i*.25,0]);});
  var rb=mesh(g,new T.PlaneGeometry(.04,.25),new T.MeshBasicMaterial({color:0xd03030,side:T.DoubleSide}),.14,.3,.15);
  var dust=[];for(var i=0;i<5;i++)dust.push(mesh(g,new T.SphereGeometry(.012,4,3),B(0xe8dcc0),0,.5,0));
  var k0=0;
  C.items.a14_bookstack=function(){k0=now()+2600;C.sfx('chat');C.toast('📚 ערימת ספרים ישנים פולטת ענן אבק. הסימנייה האדומה סימנה עמוד שאף אחד לא זוכר.');tone(200,.2,'triangle',.05);tone(160,.25,'triangle',.04,.15);};
  hit('a14_bookstack',9.3,.3,-37.0,.5);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/2600);rb.rotation.z=Math.sin(t*3)*.15+q*Math.sin(t*20)*.5;for(var i=0;i<5;i++){var d=dust[i];d.visible=q>0;if(q>0){var u=(1-q)*1.2+i*.1;d.position.set(Math.sin(i*2+t*3)*.2*u,.4+u*.5,Math.cos(i*3)*.15*u);}}});
  feat('bookstack','attic_genizah');
})();

/* 7. הגג: חבל כביסה עם גרביים מתנופפים */
(function(){
  var g=grp(8.5,3,-47.1,0),wd=M(0x6a4a2a,.8);
  [-1.1,1.1].forEach(function(x){mesh(g,new T.CylinderGeometry(.025,.025,1.5,5),wd,x,.75,0);});
  mesh(g,new T.CylinderGeometry(.005,.005,2.2,3),M(0xcccccc),0,1.4,0,[0,0,Math.PI/2]);
  var cl=[0xe85a5a,0x3a78d8,0xf0c040,0x40b070],sx=[];
  cl.forEach(function(c,i){var s=new T.Group();s.position.set(-.75+i*.5,1.4,0);g.add(s);mesh(s,new T.BoxGeometry(.1,.3,.02),new T.MeshBasicMaterial({color:c}),0,-.15,0);mesh(s,new T.BoxGeometry(.18,.08,.02),new T.MeshBasicMaterial({color:c}),.04,-.3,0);sx.push(s);});
  var k0=0;
  C.items.a14_clothesline=function(){k0=now()+2800;C.sfx('chat');C.toast('🧦 גרביים צבעוניות מתנופפות על חבל על הגג. מישהו תלה כביסה בחג, וכנראה שכח לאסוף אותה.');tone(600,.15,'triangle',.04);tone(800,.15,'triangle',.04,.12);};
  hit('a14_clothesline',8.5,4.2,-47.1,.8);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/2800);for(var i=0;i<4;i++)sx[i].rotation.z=Math.sin(t*2+i)*(.08+q*.5);});
  feat('clothesline','attic_roof');
})();
}catch(e){console.warn('r14_attic',e);}
});
