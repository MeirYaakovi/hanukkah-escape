/* wing_r34_attic: ריצה 34 - עליית הגג. 2 משחקי חדר (attic_hall, attic_genizah) + 5 עצמים. */
addWing('r34_attic', function(C){
try{
var T=C.THREE,FY=7.2;
C.feat=C.feat||[];
function reg(k,room){C.feat['attic_r34_'+k]=room;}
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
function game(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var f=function(box,done){if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}
    var g=last={dead:false,won:false,tm:[]};
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r34force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  f.roomId=id;f.isR34=true;f.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=f;(C.r34games=C.r34games||{})[id]=f;C.feats=C.feats||[];C.feats.push('r34:attic:'+key);reg(key,id);
}
function feat(k,room){C.feats=C.feats||[];C.feats.push('r34:attic:'+k);reg(k,room);}
function bx(g,w,h,d,m,x,y,z){return mesh(g,new T.BoxGeometry(w,h,d),m,x,y,z);}



/* 1. המחסן: מגדלי ארגזים (מגדלי האנוי, 3 ארגזים) */
game('attic_store','store-crates',function(box,g){
  head(box,'📦 מגדלי הארגזים','העבירו את שלושת הארגזים מהערימה השמאלית לערימה הימנית. מזיזים ארגז אחד בכל פעם, ואסור להניח ארגז גדול על קטן. לחצו על ערימה כדי לבחור ועל ערימה אחרת כדי להניח.');
  var stat=el('div','text-align:center;font-size:14px;color:#bfe3ff;min-height:20px',null,box),P=[[3,2,1],[],[]],sel=-1,mv=0,cols=['#c0502a','#d8a030','#6aa04a'];
  var wrap=el('div','display:grid;grid-template-columns:repeat(3,1fr);gap:8px;direction:ltr;max-width:300px;margin:8px auto',null,box),pb=[];
  function paint(){pb.forEach(function(b,i){b.textContent='';b.style.outline=sel===i?'3px solid #ffe9b0':'none';
    P[i].forEach(function(s,k){var d=el('div','position:absolute;bottom:'+(6+k*26)+'px;left:50%;transform:translateX(-50%);height:22px;border-radius:4px;border:2px solid #3a2410;background:'+cols[s-1]+';width:'+(24+s*22)+'px',null,b);});});
    stat.textContent='מהלכים: '+mv;}
  function press(i){if(g.won)return;
    if(sel<0){if(!P[i].length)return;sel=i;C.sfx('pick');paint();return;}
    if(sel===i){sel=-1;paint();return;}
    var s=P[sel][P[sel].length-1],t=P[i][P[i].length-1];
    if(t&&t<s){C.sfx('bad');stat.textContent='אי אפשר להניח ארגז גדול על קטן.';sel=-1;g.tm.push(setTimeout(paint,700));return;}
    P[sel].pop();P[i].push(s);sel=-1;mv++;C.sfx('pick');paint();
    if(P[2].length===3)g.tm.push(setTimeout(function(){g.win('הארגזים סודרו במגדל אחד מסודר, ומאחוריהם נחשף מעבר.');},300));}
  for(var i=0;i<3;i++)(function(k){var b=el('button',BT+'position:relative;height:120px;background:#3a2c1a',null,wrap);pb.push(b);b.onclick=function(){press(k);};})(i);
  paint();
  g.solve=function(){P=[[],[],[3,2,1]];paint();g.win('הארגזים סודרו במגדל אחד מסודר, ומאחוריהם נחשף מעבר.');};
});

/* 2. הגג: תפיסת כוכבים נופלים */
game('attic_roof','roof-stars',function(box,g){
  head(box,'🌠 כוכבים נופלים','כוכב מבזיק לרגע בשמי הגג. לחצו עליו לפני שיעלם. תפסו 7 כוכבים. כוכב שברח לוקח לכם כוכב אחד בחזרה.');
  var stat=el('div','text-align:center;font-size:14px;color:#bfe3ff;min-height:20px',null,box),n=0,cur=-1,bt=[],wrap=el('div','display:grid;grid-template-columns:repeat(3,1fr);gap:8px;direction:ltr;max-width:260px;margin:8px auto;background:#0e1830;padding:10px;border-radius:14px',null,box),iv;
  function paint(){bt.forEach(function(b,k){b.textContent=k===cur?'⭐':'';b.style.background=k===cur?'#2a3f7a':'#16244a';});stat.textContent='נתפסו '+n+'/7';}
  function next(){if(g.won)return;if(cur>=0&&n>0)n--;var k;do{k=Math.floor(Math.random()*9);}while(k===cur);cur=k;paint();}
  function press(k){if(g.won||k!==cur)return;n++;cur=-1;C.sfx('pick');paint();
    if(n>=7){g.tm.push(setTimeout(function(){g.win('שבעה כוכבים נתפסו. השמיים מאירים לכם את הדרך.');},250));return;}
    clearInterval(iv);g.tm.push(iv=setInterval(next,1100));next();}
  for(var i=0;i<9;i++)(function(k){var b=el('button',BT+'height:64px;font-size:30px',null,wrap);bt.push(b);b.onclick=function(){press(k);};})(i);
  g.tm.push(iv=setInterval(next,1100));next();
  g.solve=function(){n=7;cur=-1;paint();g.win('שבעה כוכבים נתפסו. השמיים מאירים לכם את הדרך.');};
});

/* 3. אולם החנוכה: עכביש יורד על חוט */
(function(){
  var g=grp(2.2,0,-45.3,0),bl=M(0x1a1a1e,.6),th=B(0xdddddd);
  var sp=new T.Group();sp.position.y=3.9;g.add(sp);
  var th1=mesh(sp,new T.CylinderGeometry(.004,.004,1,3),th,0,-.5,0);
  var bd=new T.Group();sp.add(bd);bd.position.y=-1;
  mesh(bd,new T.SphereGeometry(.07,6,5),bl,0,0,0);mesh(bd,new T.SphereGeometry(.045,6,5),bl,0,0,.08);
  var lg=new T.CylinderGeometry(.004,.004,.14,3);
  for(var i=0;i<4;i++){mesh(bd,lg,bl,-.1,0,-.03+i*.04,[0,0,1.0]);mesh(bd,lg,bl,.1,0,-.03+i*.04,[0,0,-1.0]);}
  var k0=0;
  C.items.a34_spider=function(){k0=now()+2000;C.sfx('chat');C.toast('🕷️ עכביש קטן על חוט משי. הוא טוען שהוא שומר הנרות הרשמי של האולם.');tone(1200,.06,'sine',.03);tone(900,.08,'sine',.03,.1);};
  hit('a34_spider',2.2,2.8,-45.3,.5);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/2000),d=1.0+Math.sin(t*.6)*.35+(q>0?Math.sin((1-q)*Math.PI)*.5:0);
    th1.scale.y=d;th1.position.y=-d/2;bd.position.y=-d;bd.rotation.y=t*.8;});
  feat('spider','attic_main');
})();

/* 4. המחסן: עטלף תלוי על קורה */
(function(){
  var g=grp(-8,0,-41.4,0),bl=M(0x2a2024,.8);
  var bt=new T.Group();bt.position.set(0,3.45,0);g.add(bt);
  mesh(bt,new T.SphereGeometry(.07,6,5),bl,0,-.12,0).scale.set(1,1.4,1);
  mesh(bt,new T.SphereGeometry(.05,6,5),bl,0,-.24,0);
  var ec=new T.ConeGeometry(.02,.06,3);mesh(bt,ec,bl,-.03,-.29,0);mesh(bt,ec,bl,.03,-.29,0);
  var wg=new T.BoxGeometry(.1,.1,.01),w1=mesh(bt,wg,bl,-.09,-.12,0),w2=mesh(bt,wg,bl,.09,-.12,0);
  var k0=0;
  C.items.a34_bat=function(){k0=now()+1800;C.sfx('chat');C.toast('🦇 עטלף ישן הפוך על הקורה. הוא פותח עין אחת, מסתכל עליכם ושוב נרדם.');tone(1500,.05,'sine',.03);tone(1800,.05,'sine',.03,.08);};
  hit('a34_bat',-8,3.2,-41.4,.45);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/1800);bt.rotation.z=Math.sin(t*.9)*.04;
    var f=q>0?Math.sin(t*30)*.6*q:0;w1.rotation.z=f;w2.rotation.z=-f;});
  feat('bat','attic_store');
})();

/* 5. הגג: כיסא נוח עם שמיכה וספל תה מהביל */
(function(){
  var g=grp(6.7,3,-48.0,Math.PI/2),wd=M(0x8a5a2c,.85),cl=M(0x3a6a9a,.9),mg=M(0xe8e0cc,.6);
  bx(g,.5,.04,.9,cl,0,.28,0).rotation.x=-.12;
  var bk=bx(g,.5,.04,.6,cl,0,.5,-.5);bk.rotation.x=.9;
  [[-.27,.3],[.27,.3],[-.27,-.5],[.27,-.5]].forEach(function(p){bx(g,.04,.3,.04,wd,p[0],.15,p[1]);});
  bx(g,.04,.04,.9,wd,-.27,.3,0);bx(g,.04,.04,.9,wd,.27,.3,0);
  bx(g,.3,.05,.5,M(0xc05050,.95),0,.33,.1);
  mesh(g,new T.CylinderGeometry(.05,.04,.08,8),mg,.5,.04,.2);
  var sg=new T.SphereGeometry(.03,5,4),sm=new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.5,depthWrite:false}),st=[];
  for(var i=0;i<3;i++)st.push(mesh(g,sg,sm,.5,.1,.2));
  var k0=0;
  C.items.a34_deckchair=function(){k0=now()+2500;C.sfx('chat');C.toast('☕ כיסא נוח עם שמיכה וספל תה חם. מי שישב כאן לספור כוכבים הלך להביא סופגנייה.');tone(600,.2,'sine',.03);tone(760,.25,'sine',.03,.15);};
  hit('a34_deckchair',6.7,3.5,-48.0,.55);
  ANI.push(function(t){var q=k0>now()?2.5:1;for(var i=0;i<3;i++){var ph=(t*.5*q+i/3)%1;st[i].position.y=.1+ph*.4;st[i].position.x=.5+Math.sin(ph*6+i)*.03;st[i].scale.setScalar(.6+ph*.8);}
    sm.opacity=.5;});
  feat('deckchair','attic_roof');
})();

/* 6. האולם: מכסה אבק על המדף - חלון עגול עם גשם בלילה (קישוט) */
(function(){
  var g=grp(2.62,0,-39.15,-Math.PI/2),fr=M(0x5a3a1c,.8),gl=new T.MeshBasicMaterial({color:0x1a2a55});g.position.y=1.1;g.scale.setScalar(.7);
  mesh(g,new T.CylinderGeometry(.34,.34,.04,14),fr,0,2.0,0,[Math.PI/2,0,0]);
  mesh(g,new T.CircleGeometry(.28,14),gl,0,2.0,.021);
  mesh(g,new T.BoxGeometry(.58,.025,.03),fr,0,2.0,.03);mesh(g,new T.BoxGeometry(.025,.58,.03),fr,0,2.0,.03);
  var mo=mesh(g,new T.CircleGeometry(.06,8),B(0xfff2b0),.08,2.1,.025),mst=[];
  var sg=new T.CircleGeometry(.012,4),sm=B(0xffffff);
  [[-.12,1.92],[.05,1.85],[-.05,2.15],[-.15,2.05]].forEach(function(p){mst.push(mesh(g,sg,sm,p[0],p[1],.026));});
  var k0=0;
  C.items.a34_moonwin=function(){k0=now()+2000;C.sfx('chat');C.toast('🌙 חלון עגול קטן. דרכו רואים ירח וכוכבים מנצנצים, ומאחורי הזכוכית משהו מהבהב כמו נר.');tone(880,.3,'sine',.03);tone(1175,.4,'sine',.03,.2);};
  hit('a34_moonwin',2.5,2.5,-39.15,.35);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/2000);mst.forEach(function(s,i){s.visible=Math.sin(t*(2+q*6)+i*2)>-.3;});mo.position.y=2.1+Math.sin(t*.3)*.01;});
  feat('moonwin','attic_hall');
})();
}catch(e){console.warn('r34_attic',e);}
});
