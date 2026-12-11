/* wing_r66_attic: ריצה 66 - עליית הגג. 2 משחקים (attic_store חוטי הצבע, attic_roof שביל על הגג) + 5 עצמים: סנאי עם אגוז (attic_loft), צוהר גג עם שלג (attic_genizah), בובות מטריושקה (attic_store), דלת מכסה לגג חבוטה ברוח (attic_roof), קרש רצפה חורק (attic_main). */
addWing('r66_attic', function(C){
try{
var T=C.THREE,FY=7.2;
C.feat=C.feat||[];
function reg(k,room){C.feat['attic_r66_'+k]=room;}
var G=new T.Group();G.position.set(0,FY,0);C.scene.add(G);G.visible=false;G.userData.r66=1;
var HITS=[],ANI=[];
function hit(item,x,y,z,r){var h;C.atY(FY,function(){h=C.mkHit(item,x,y,z,r);});h.visible=false;HITS.push(h);return h;}
var MC={};function M(c,r,m){var k=c+'_'+r+'_'+(m||0);return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:c,roughness:r==null?.85:r,metalness:m||0}));}
function B(c){return new T.MeshBasicMaterial({color:c});}
function mesh(g,geo,m,x,y,z,p){var o=new T.Mesh(geo,m);o.position.set(x,y,z);if(p)o.rotation.set(p[0]||0,p[1]||0,p[2]||0);g.add(o);return o;}
function grp(x,y,z,ry,par){var g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry||0;(par||G).add(g);return g;}
var AC=null;
function tone(f,d,type,v,delay){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),n=AC.createGain(),t0=AC.currentTime+(delay||0);o.type=type||'sine';o.frequency.value=f;n.gain.setValueAtTime(v||.08,t0);n.gain.exponentialRampToValueAtTime(.0005,t0+d);o.connect(n);n.connect(AC.destination);o.start(t0);o.stop(t0+d+.02);}catch(e){}}
function sweep(f0,f1,d,type,v,delay){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),n=AC.createGain(),t0=AC.currentTime+(delay||0);o.type=type||'sawtooth';o.frequency.setValueAtTime(f0,t0);o.frequency.linearRampToValueAtTime(f1,t0+d);n.gain.setValueAtTime(v||.03,t0);n.gain.exponentialRampToValueAtTime(.0005,t0+d);o.connect(n);n.connect(AC.destination);o.start(t0);o.stop(t0+d+.02);}catch(e){}}
var NB=null;
function whoosh(d,v,fc,delay){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(!NB){NB=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);var a=NB.getChannelData(0);for(var i=0;i<a.length;i++)a[i]=Math.random()*2-1;}
  var s=AC.createBufferSource(),f=AC.createBiquadFilter(),n=AC.createGain(),t0=AC.currentTime+(delay||0);s.buffer=NB;s.loop=true;f.type='bandpass';f.frequency.setValueAtTime(fc||500,t0);f.frequency.linearRampToValueAtTime((fc||500)*1.8,t0+d*.5);f.frequency.linearRampToValueAtTime((fc||500)*.8,t0+d);f.Q.value=1.2;
  n.gain.setValueAtTime(.0001,t0);n.gain.linearRampToValueAtTime(v||.05,t0+d*.4);n.gain.exponentialRampToValueAtTime(.0005,t0+d);s.connect(f);f.connect(n);n.connect(AC.destination);s.start(t0);s.stop(t0+d+.05);}catch(e){}}
var CAM=null,spy=new T.Mesh(new T.PlaneGeometry(.01,.01),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));spy.frustumCulled=false;spy.onBeforeRender=function(r,s,cam){CAM=cam;};C.scene.add(spy);spy.position.set(0,-50,0);
var AMB=[];
C.winAnim.push(function(t){
  if(!CAM)return;var up=CAM.position.y>4.5&&CAM.position.y<15&&CAM.position.z<-34.05;
  if(G.visible!==up){G.visible=up;HITS.forEach(function(h){h.visible=up;});}
  if(up){for(var i=0;i<ANI.length;i++)ANI[i](t);for(var j=0;j<AMB.length;j++)AMB[j](t);}
});
function now(){return performance.now();}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function head(box,title,sub){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;text-align:center;margin:4px 0',title,box);el('div','font-size:14px;opacity:.85;text-align:center;margin-bottom:8px;line-height:1.4',sub,box);return el('div','text-align:center;font-size:15px;min-height:22px;margin:6px 0',null,box);}
var BT='border-radius:12px;border:2px solid rgba(255,255,255,.25);color:#fff;cursor:pointer;touch-action:manipulation;padding:0;';
function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
function game(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var f=function(box,done){if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}
    var g=last={dead:false,won:false,tm:[]};
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r66force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  f.roomId=id;f.isR66=true;f.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=f;(C.r66games=C.r66games||{})[id]=f;C.feats=C.feats||[];C.feats.push('r66:attic:'+key);reg(key,id);
}
function feat(k,room){C.feats=C.feats||[];C.feats.push('r66:attic:'+k);reg(k,room);}
function sayN(k,a){sayN.c=sayN.c||{};sayN.c[k]=(sayN.c[k]||0)+1;C.toast(a[(sayN.c[k]-1)%a.length]);}
function signTex(w,h,lines,bg,fg){return C.canvasTex(w,h,function(c,W,Hh){c.fillStyle=bg;c.fillRect(0,0,W,Hh);c.strokeStyle=fg;c.lineWidth=3;c.strokeRect(3,3,W-6,Hh-6);c.fillStyle=fg;c.textAlign='center';c.direction='rtl';var fs=Math.floor(Hh/(lines.length+.8));lines.forEach(function(t,i){var s=fs;c.font='bold '+s+'px sans-serif';while(c.measureText(t).width>W-16&&s>8){s-=2;c.font='bold '+s+'px sans-serif';}c.fillText(t,W/2,Hh*(i+.95)/(lines.length+.2));});});}

/* 1. המחסן: "חוטי הצבע" - חיבור זוגות נקודות בצבע זהה בחוט רציף על רשת 5x5 */
game('attic_store','wires',function(box,g){var ID='attic_store';
  head(box,'🧶 חוטי הצבע','חברו כל זוג נקודות באותו צבע בחוט אחד. הקישו על נקודה ואז על משבצות סמוכות כדי למתוח חוט. חוט שעובר דרך חוט אחר חותך אותו. הקישו על חוט כדי לקצר אותו. אפשר לאפס בכל רגע.');
  var stat=el('div','text-align:center;font-size:14px;color:#bfe3ff;min-height:20px',null,box);
  var N=5,NN=25,K=4,COLS=['#d6453d','#3a7bd5','#e8b023','#3fae5b'],sol=[],E=[],P=[],sel=-1,cells=[];
  function nbr(c){var r=Math.floor(c/N),q=c%N,o=[];if(r>0)o.push(c-N);if(r<N-1)o.push(c+N);if(q>0)o.push(c-1);if(q<N-1)o.push(c+1);return o;}
  function adj(a,b){return nbr(a).indexOf(b)>=0;}
  function ham(){for(var tr=0;tr<400;tr++){var vis=[],path=[(Math.random()*NN)|0],cnt=0;vis[path[0]]=1;
      var ok=(function dfs(){if(path.length===NN)return true;if(++cnt>4000)return false;var l=path[path.length-1],o=shuf(nbr(l).filter(function(x){return !vis[x];}));
        for(var i=0;i<o.length;i++){var x=o[i];vis[x]=1;path.push(x);if(dfs())return true;path.pop();vis[x]=0;}return false;})();
      if(ok)return path;}
    var p=[];for(var r=0;r<N;r++)for(var q=0;q<N;q++)p.push(r*N+(r%2?N-1-q:q));return p;}
  function gen(){var p=ham();for(var tr=0;tr<200;tr++){var cuts=[];while(cuts.length<K-1){var c=3+((Math.random()*(NN-5))|0);if(cuts.indexOf(c)<0)cuts.push(c);}cuts.sort(function(a,b){return a-b;});
      var b=[0].concat(cuts).concat([NN]),ok=true;for(var i=0;i<K;i++)if(b[i+1]-b[i]<3||b[i+1]-b[i]>10)ok=false;
      if(ok){sol=[];for(i=0;i<K;i++)sol.push(p.slice(b[i],b[i+1]));break;}}
    if(!sol.length){sol=[p.slice(0,6),p.slice(6,12),p.slice(12,18),p.slice(18)];}
    E=sol.map(function(s){return [s[0],s[s.length-1]];});}
  gen();for(var q0=0;q0<K;q0++)P.push([]);
  var wrap=el('div','direction:ltr;display:grid;grid-template-columns:repeat(5,52px);gap:4px;justify-content:center;margin:8px auto;touch-action:manipulation',null,box);
  for(var i=0;i<NN;i++){(function(i){var b=el('button',BT+'width:52px;height:52px;font-size:26px;background:#1b2440;line-height:1',null,wrap);cells[i]=b;b.onclick=function(){if(g.dead)return;tap(i);};})(i);}
  var rs=el('button',BT+'display:block;margin:6px auto;min-height:44px;padding:0 20px;background:rgba(255,255,255,.1);font-size:15px','איפוס',box);
  rs.onclick=function(){if(g.dead)return;for(var c=0;c<K;c++)P[c]=[];sel=-1;paint();};
  function owner(i){for(var c=0;c<K;c++)if(P[c].indexOf(i)>=0)return c;return -1;}
  function epOf(i){for(var c=0;c<K;c++)if(E[c][0]===i||E[c][1]===i)return c;return -1;}
  function complete(c){var p=P[c];return p.length>1&&p[0]!==p[p.length-1]&&epOf(p[0])===c&&epOf(p[p.length-1])===c;}
  function nDone(){var n=0;for(var c=0;c<K;c++)if(complete(c))n++;return n;}
  function paint(){for(var i=0;i<NN;i++){var b=cells[i],o=owner(i),e=epOf(i);b.textContent=e>=0?'●':'';b.style.color=e>=0?'#fff':'';b.style.background=o>=0?COLS[o]:e>=0?COLS[e]:'#1b2440';b.style.opacity=o>=0&&e<0?'.8':'1';
      var last=sel>=0&&P[sel][P[sel].length-1]===i;b.style.outline=last?'3px solid #ffe9b0':'none';if(e>=0&&o<0)b.style.opacity='.9';}
    stat.textContent='חוטים שחוברו: '+nDone()+' מתוך '+K;}
  function tap(i){if(g.won)return;var o=owner(i),e=epOf(i),done0=nDone();
    if(e>=0&&(sel<0||e!==sel||i===P[sel][0]||!adj(i,P[sel][P[sel].length-1])||complete(sel))){P[e]=[i];sel=e;tone(380+e*60,.05,'triangle',.04);paint();return;}
    if(sel<0||complete(sel)){if(o>=0){P[o]=P[o].slice(0,P[o].indexOf(i)+1);sel=o;tone(300,.04,'triangle',.03);}else tone(160,.08,'sawtooth',.03);paint();return;}
    var p=P[sel],l=p[p.length-1];
    if(!adj(i,l)){if(o>=0){P[o]=P[o].slice(0,P[o].indexOf(i)+1);sel=o;tone(300,.04,'triangle',.03);}else tone(160,.08,'sawtooth',.03);paint();return;}
    if(o===sel){var k=p.indexOf(i);if(k>=0)P[sel]=p.slice(0,k+1);}
    else{if(o>=0){P[o]=P[o].slice(0,P[o].indexOf(i));}p.push(i);}
    tone(440+p.length*25,.05,'sine',.04);
    if(complete(sel)){tone(700,.1,'sine',.05);sel=-1;}
    paint();
    if(nDone()===K){C.sfx('ok');g.tm.push(setTimeout(function(){g.win('כל החוטים מתוחים. הסל נפתח.');},400));}}
  (window.__dbg=window.__dbg||{})[ID]=sol;
  g.solve=function(){for(var c=0;c<K;c++)P[c]=sol[c].slice();sel=-1;paint();g.win('כל החוטים מתוחים. הסל נפתח.');};
  paint();
});

/* 2. גג הטירה: "שביל על הגג" - מסלול שעובר בכל הרעפים השלמים בדיוק פעם אחת, מנקודת החתול */
game('attic_roof','tiletrail',function(box,g){var ID='attic_roof';
  head(box,'🐈 שביל על הגג','החתול מתחיל מהרעף המסומן וצריך לעבור בכל הרעפים השלמים בדיוק פעם אחת, צעד אחד ישר בכל פעם. רעפים שבורים (כהים) אסורים. הקישו על רעף סמוך כדי להתקדם, או על רעף שכבר עברתם כדי לחזור אליו.');
  var stat=el('div','text-align:center;font-size:14px;color:#bfe3ff;min-height:20px',null,box);
  var N=5,NN=25,L=17,sol=[],free=[],path=[],cells=[];
  function nbr(c){var r=Math.floor(c/N),q=c%N,o=[];if(r>0)o.push(c-N);if(r<N-1)o.push(c+N);if(q>0)o.push(c-1);if(q<N-1)o.push(c+1);return o;}
  function gen(){for(var tr=0;tr<300;tr++){var vis=[],p=[(Math.random()*NN)|0],cnt=0;vis[p[0]]=1;
      var ok=(function dfs(){if(p.length===L)return true;if(++cnt>3000)return false;var o=shuf(nbr(p[p.length-1]).filter(function(x){return !vis[x];}));
        for(var i=0;i<o.length;i++){vis[o[i]]=1;p.push(o[i]);if(dfs())return true;p.pop();vis[o[i]]=0;}return false;})();
      if(ok){sol=p;return;}}
    sol=[0,1,2,3,4,9,8,7,6,5,10,11,12,13,14,19,24];}
  gen();for(var i0=0;i0<NN;i0++)free[i0]=sol.indexOf(i0)>=0;path=[sol[0]];
  var wrap=el('div','direction:ltr;display:grid;grid-template-columns:repeat(5,52px);gap:4px;justify-content:center;margin:8px auto;touch-action:manipulation',null,box);
  for(var i=0;i<NN;i++){(function(i){var b=el('button',BT+'width:52px;height:52px;font-size:24px;line-height:1',null,wrap);cells[i]=b;b.onclick=function(){if(g.dead)return;tap(i);};})(i);}
  var rs=el('button',BT+'display:block;margin:6px auto;min-height:44px;padding:0 20px;background:rgba(255,255,255,.1);font-size:15px','איפוס',box);
  rs.onclick=function(){if(g.dead)return;path=[sol[0]];paint();};
  function paint(){var last=path[path.length-1];for(var i=0;i<NN;i++){var b=cells[i],k=path.indexOf(i);
      b.textContent=i===last?'🐈':free[i]?(k>=0?'·':''):'✕';b.style.background=!free[i]?'#14110f':k>=0?'#6b4a8e':'#8a5a3a';b.style.opacity=free[i]?'1':'.55';b.style.outline=i===last?'3px solid #ffe9b0':i===sol[0]?'2px dashed #ffe9b0':'none';b.style.color=free[i]?'#fff':'#6a5a4a';}
    stat.textContent='רעפים שנחצו: '+path.length+' מתוך '+L;}
  function tap(i){if(g.won)return;var l=path[path.length-1],k=path.indexOf(i);
    if(k>=0){if(k<path.length-1){path=path.slice(0,k+1);tone(300,.05,'triangle',.03);paint();}return;}
    if(!free[i]||nbr(l).indexOf(i)<0){tone(160,.1,'sawtooth',.04);return;}
    path.push(i);tone(420+path.length*20,.06,'triangle',.05);paint();
    if(path.length===L){C.sfx('ok');g.tm.push(setTimeout(function(){g.win('החתול עבר על כל הרעפים. הפתח בגג נפתח.');},400));}
    else{var moves=nbr(i).filter(function(x){return free[x]&&path.indexOf(x)<0;});if(!moves.length)stat.textContent='נתקעתם. הקישו על רעף קודם כדי לחזור אליו.';}}
  (window.__dbg=window.__dbg||{})[ID]=sol;
  g.solve=function(){path=sol.slice();paint();g.win('החתול עבר על כל הרעפים. הפתח בגג נפתח.');};
  paint();
});

var SPH=new T.SphereGeometry(1,12,9);
function ell(g,m,rx,ry,rz,x,y,z,p){var o=mesh(g,SPH,m,x,y,z,p);o.scale.set(rx,ry,rz);return o;}
var P_SQ=[-.15,-47.1,Math.PI],P_SKY=[8.6,-40.0],P_DOLL=[-3.7,-39.9,-Math.PI/2],P_HATCH=[6.85,-49.5,0],P_BOARD=[1.72,-40.62,0];

/* 3. לול היונים: סנאי על גדם עם אגוז. לחיצה: מכרסם, האוזניים זזות ונשמע פיצוח */
(function(){
  var g=grp(P_SQ[0],0,P_SQ[1],P_SQ[2]),fur=M(0x9a5a2a,.95),bel=M(0xe8d0a8,.95),dk=M(0x1a1008,.4),wd=M(0x6a4a2a,.95),i;
  mesh(g,new T.CylinderGeometry(.24,.28,.4,12),wd,0,.2,0);mesh(g,new T.CylinderGeometry(.235,.235,.012,12),M(0xb08a58,.9),0,.402,0);
  for(i=0;i<3;i++)mesh(g,new T.TorusGeometry(.07+i*.07,.004,4,16),M(0x7a5a38,.9),0,.409,0,[Math.PI/2,0,0]);
  var sq=new T.Group();sq.position.set(0,.4,0);g.add(sq);
  var body=ell(sq,fur,.09,.14,.085,0,.15,0,[-.25,0,0]);ell(sq,bel,.06,.1,.03,0,.15,.055,[-.25,0,0]);
  var head=new T.Group();head.position.set(0,.3,.05);sq.add(head);
  ell(head,fur,.06,.058,.065,0,0,0);ell(head,fur,.03,.025,.035,0,-.02,.055);mesh(head,new T.SphereGeometry(.009,6,5),dk,0,-.005,.088);
  [-1,1].forEach(function(s){mesh(head,new T.SphereGeometry(.009,6,5),dk,s*.032,.015,.045);var e=mesh(head,new T.ConeGeometry(.02,.06,6),fur,s*.04,.07,-.01,[0,0,-s*.2]);mesh(e,new T.ConeGeometry(.01,.03,5),M(0xd8a080,.9),0,-.005,.012);});
  var tail=new T.Group();tail.position.set(0,.1,-.08);sq.add(tail);
  ell(tail,fur,.07,.2,.085,0,.17,-.06,[.35,0,0]);ell(tail,M(0xb87040,.95),.045,.17,.06,0,.2,-.07,[.35,0,0]);
  var arms=[];[-1,1].forEach(function(s){var a=ell(sq,fur,.02,.055,.022,s*.045,.2,.095,[-.9,0,s*.15]);arms.push(a);});
  var nut=ell(sq,M(0x6a4018,.7),.035,.045,.035,0,.235,.12);mesh(sq,new T.SphereGeometry(.012,6,5),M(0x4a2a10,.8),0,.275,.12);
  [-1,1].forEach(function(s){ell(sq,fur,.025,.03,.07,s*.05,.045,.05);});
  var k0=0;
  C.items.a66_squirrel=function(){k0=now()+2600;C.sfx('chat');sayN('sq',['🐿️ סנאי עם אגוז! הוא מכרסם בקדחתנות ומפזר פירורים.','🐿️ הוא מסתכל עליכם, ואז חוזר לאגוז. הוא לא מתכוון לחלוק.','🐿️ מישהו כנראה האכיל אותו בחנוכה. האגוז הזה הוא כבר השלישי.']);for(var q=0;q<10;q++)tone(1800+Math.random()*600,.025,'square',.018,q*.12);};
  hit('a66_squirrel',P_SQ[0],.7,P_SQ[1],.5);
  ANI.push(function(t){var r=k0-now(),on=r>0;var ch=on?Math.sin(t*28)*.04:0;head.rotation.x=.08+ch+(on?.1:Math.sin(t*.7)*.03);head.rotation.y=on?0:Math.sin(t*.35)*.35;
    tail.rotation.z=Math.sin(t*(on?4:1.2))*(on?.25:.12);tail.rotation.x=Math.sin(t*.8)*.05;sq.position.y=.4+Math.sin(t*1.6)*.002;nut.rotation.y=on?Math.sin(t*28)*.2:0;arms[0].rotation.x=-.9+(on?Math.sin(t*28)*.1:0);arms[1].rotation.x=-.9+(on?Math.cos(t*28)*.1:0);});
  feat('squirrel','attic_loft');
})();

/* 4. הגניזה: צוהר בגג המשופע עם שלג שיורד בחוץ, ירח וכוכבים */
(function(){
  var s0=.275,al=Math.atan(s0),cx=P_SKY[0],cz=P_SKY[1],yy=2.1+s0*(-36-cz)-.06,i;
  var g=new T.Group();g.position.set(cx,yy,cz);g.rotation.x=Math.PI/2+al;G.add(g);
  var cv=document.createElement('canvas');cv.width=96;cv.height=96;var cx2=cv.getContext('2d'),tex=new T.CanvasTexture(cv);
  var NF=26,fx=[],fy=[],fs=[],fp=[];for(i=0;i<NF;i++){fx.push(Math.random()*96);fy.push(Math.random()*96);fs.push(8+Math.random()*14);fp.push(Math.random()*6);}
  var stars=[];for(i=0;i<14;i++)stars.push([Math.random()*96,Math.random()*96]);
  function draw(t,gust){var gr=cx2.createLinearGradient(0,0,0,96);gr.addColorStop(0,'#0b1432');gr.addColorStop(1,'#2a4276');cx2.fillStyle=gr;cx2.fillRect(0,0,96,96);
    cx2.fillStyle='#cfdcff';stars.forEach(function(p){cx2.fillRect(p[0],p[1],1,1);});cx2.fillStyle='#f4f0d8';cx2.beginPath();cx2.arc(70,22,7,0,7);cx2.fill();cx2.fillStyle='#16224a';cx2.beginPath();cx2.arc(74,19,6.5,0,7);cx2.fill();
    cx2.fillStyle='#fff';for(var j=0;j<NF;j++){fy[j]+=fs[j]*.1;fx[j]+=Math.sin(t+fp[j])*.5+gust*2;if(fy[j]>97){fy[j]=-2;fx[j]=Math.random()*96;}if(fx[j]>98)fx[j]=-2;cx2.fillRect(fx[j],fy[j],j%3?2:3,j%3?2:3);}
    tex.needsUpdate=true;}
  draw(0,0);
  mesh(g,new T.PlaneGeometry(.9,.9),new T.MeshBasicMaterial({map:tex}),0,0,0);
  var fr=M(0x4a2e14,.8);
  mesh(g,new T.BoxGeometry(1.04,.07,.06),fr,0,.485,.02);mesh(g,new T.BoxGeometry(1.04,.07,.06),fr,0,-.485,.02);
  mesh(g,new T.BoxGeometry(.07,.9,.06),fr,-.485,0,.02);mesh(g,new T.BoxGeometry(.07,.9,.06),fr,.485,0,.02);
  mesh(g,new T.BoxGeometry(.04,.9,.04),fr,0,0,.015);mesh(g,new T.BoxGeometry(.9,.04,.04),fr,0,0,.015);
  [.35,.45].forEach(function(u,k){ell(g,M(0xf4f8ff,.9),.1+k*.06,.02,.04,-.3+k*.5,.47-k*.01,.05);});
  var wind=0,lt=0;
  C.items.a66_skylight=function(){wind=now()+3500;C.sfx('chat');sayN('sn',['❄️ צוהר בגג. בחוץ יורד שלג, והזכוכית קרה מאוד.','❄️ שלג שקט על גגות הטירה. בפנים חם מהנרות.','❄️ ערב חנוכה בחוץ: כל המגדלים לבנים.']);whoosh(1.8,.04,700);tone(1568,.5,'sine',.015,.2);};
  hit('a66_skylight',cx,yy-.7,cz,.9);
  ANI.push(function(t){if(CAM.position.x<3.3||CAM.position.z<-41.9||CAM.position.z>-36.2)return;if(t-lt<.1)return;lt=t;draw(t,wind>now()?1:0);});
  feat('skylight','attic_genizah');
})();

/* 5. המחסן: בובות מטריושקה על ארגז. לחיצה: כל בובה נפתחת בתור ומראה את הבאה */
(function(){
  var g=grp(P_DOLL[0],0,P_DOLL[1],P_DOLL[2]),wd=M(0x6a4524,.85),i;
  mesh(g,new T.BoxGeometry(.9,.42,.4),wd,0,.21,0);mesh(g,new T.BoxGeometry(.94,.03,.44),M(0x4a3018,.85),0,.435,0);
  mesh(g,new T.BoxGeometry(.9,.04,.01),M(0x3a2410,.8),0,.28,.205);
  var face=C.canvasTex(64,64,function(c,w,h){c.fillStyle='#f0d4b0';c.fillRect(0,0,w,h);c.fillStyle='#2a1a10';c.fillRect(20,26,5,5);c.fillRect(40,26,5,5);c.fillStyle='#d86a60';c.beginPath();c.arc(14,40,5,0,7);c.arc(51,40,5,0,7);c.fill();c.fillStyle='#b02a2a';c.beginPath();c.arc(32,46,4,0,3.14);c.fill();});
  var fm=new T.MeshBasicMaterial({map:face}),cols=[0xb82a2a,0x2a5aa8,0x2a8a4a,0xd8a020],sz=[.3,.25,.2,.15],xs=[-.3,-.1,.07,.2],dl=[];
  for(i=0;i<4;i++){var s=sz[i],d=new T.Group();d.position.set(xs[i],.45,0);g.add(d);
    var pr=[[0,0],[.5,0],[.62,.2],[.58,.5],[.45,.72],[.38,.8],[0,.8]].map(function(p){return new T.Vector2(p[0]*s*.55,p[1]*s);});
    var low=mesh(d,new T.LatheGeometry(pr,14),M(cols[i],.45),0,0,0);
    var top=new T.Group();top.position.set(0,s*.78,0);d.add(top);
    ell(top,M(0xf0d4b0,.6),s*.2,s*.22,s*.2,0,s*.18,0);var sc=mesh(top,new T.SphereGeometry(s*.22,12,8,0,Math.PI*2,0,Math.PI*.55),M(cols[(i+1)%4],.5),0,s*.2,0);
    var fc=mesh(top,new T.CircleGeometry(s*.14,14),fm,0,s*.16,s*.19);
    mesh(low,new T.TorusGeometry(s*.31,s*.015,5,16),M(0xe8c060,.4,.3),0,s*.4,0,[Math.PI/2,0,0]);
    dl.push(top);}
  var k0=0;
  C.items.a66_dolls=function(){k0=now()+3200;C.sfx('chat');sayN('dl',['🪆 ארבע בובות מטריושקה. כל אחת נפתחת וחושפת קטנה ממנה.','🪆 הקטנה ביותר היא מוצקה. אין בה כלום, וגם זה משהו.','🪆 מישהו צייר לכל אחת חיוך אחר. אחת נראית חשדנית.']);for(var q=0;q<4;q++){tone(300+q*120,.12,'triangle',.04,q*.3);tone(120+q*40,.08,'square',.02,q*.3+.02);}};
  hit('a66_dolls',P_DOLL[0],.7,P_DOLL[1],.55);
  ANI.push(function(t){var r=k0-now(),ph=r>0?(3200-r)/3200:-1;for(var j=0;j<4;j++){var top=dl[j],o=0;if(ph>=0){var u=Math.max(0,Math.min(1,(ph-j*.14)*2.4)),v=u<.5?u*2:(1-u)*2;o=v;if(ph>.6+j*.0)o=Math.max(0,Math.min(1,(ph-j*.14)*2.4))>=1?0:o;}
      top.position.y=sz[j]*.78+o*.12;top.rotation.z=o*.5*(j%2?-1:1);top.rotation.x=o*.2;}});
  feat('dolls','attic_store');
})();

/* 6. גג הטירה: דלת מכסה לגג עם סולם. הרוח מרימה אותה וטורקת, ולחיצה פותחת אותה לרווחה */
(function(){
  var g=grp(P_HATCH[0],3,P_HATCH[1],P_HATCH[2]),wd=M(0x5a4228,.85),st=M(0x7a7a78,.9),i;
  mesh(g,new T.BoxGeometry(.8,.14,.8),st,0,.07,0);mesh(g,new T.BoxGeometry(.62,.145,.62),new T.MeshBasicMaterial({color:0x040303}),0,.072,0);
  var rm=M(0x6a4a28,.8);[-.2,.2].forEach(function(x){mesh(g,new T.BoxGeometry(.04,.145,.04),rm,x,.072,.2);});
  for(i=0;i<3;i++)mesh(g,new T.BoxGeometry(.4,.025,.025),rm,0,.08,-.05+i*.14);
  var pv=new T.Group();pv.position.set(0,.14,-.4);g.add(pv);
  mesh(pv,new T.BoxGeometry(.84,.045,.8),wd,0,.02,.4);
  [-.28,0,.28].forEach(function(x){mesh(pv,new T.BoxGeometry(.04,.02,.78),M(0x3a2814,.9),x,.052,.4);});
  mesh(pv,new T.BoxGeometry(.84,.02,.05),M(0x3a2814,.9),0,.052,.1);mesh(pv,new T.BoxGeometry(.84,.02,.05),M(0x3a2814,.9),0,.052,.7);
  mesh(pv,new T.TorusGeometry(.05,.01,5,10),M(0x222222,.5,.6),0,.065,.68,[Math.PI/2,0,0]);
  [-.3,.3].forEach(function(x){mesh(pv,new T.BoxGeometry(.12,.02,.04),M(0x1a1a1a,.5,.6),x,.05,.02);});
  var k0=0,lb=0,ang=0;
  C.items.a66_hatch=function(){k0=now()+4200;C.sfx('chat');sayN('ht',['🪜 דלת מכסה לגג. מתחתיה סולם עץ שיורד אל החשכה.','🪜 הרוח רוצה להיכנס, ואתם מפריעים לה.','🪜 הסולם יורד אל חדר שאף אחד לא זוכר.']);whoosh(2.4,.05,520);sweep(110,70,.5,'sawtooth',.04);tone(100,.15,'square',.05,3.6);};
  hit('a66_hatch',P_HATCH[0],3+.3,P_HATCH[1],.6);
  ANI.push(function(t){var r=k0-now(),want;
    if(r>0){var e=(4200-r)/4200;want=e<.2?e/.2*1.75:e>.85?(1-(e-.85)/.15)*1.75:1.75;}
    else{var gu=Math.sin(t*.8)+Math.sin(t*2.1)*.6;want=gu>1.05?(gu-1.05)*.9:0;}
    ang+=(want-ang)*(r>0?.2:.35);pv.rotation.x=-ang;
    if(r<=0){if(ang>.12)lb=1;else if(lb&&ang<.02){lb=0;tone(95,.09,'square',.03);}}});
  var nextW=15;
  AMB.push(function(t){if(CAM.position.y<9.5||t<nextW)return;nextW=t+25+Math.random()*30;whoosh(3.5,.03,420);});
  feat('hatch','attic_roof');feat('wind','attic_roof');
})();

/* 7. אולם החנוכה: קרש רצפה רופף שחורק. לחיצה: מתנדנד ונשמע חריקה. חריקות ספונטניות נדירות בעליית הגג */
(function(){
  var g=grp(P_BOARD[0],0,P_BOARD[1],P_BOARD[2]),pl=new T.Group();g.add(pl);
  mesh(g,new T.BoxGeometry(.8,.01,.15),new T.MeshBasicMaterial({color:0x080604}),0,.006,0);
  var bd=mesh(pl,new T.BoxGeometry(.76,.03,.12),M(0x9a7040,.9),0,.02,0);pl.rotation.z=.0;
  [-.33,.33].forEach(function(x){mesh(pl,new T.CylinderGeometry(.012,.012,.012,6),M(0x2a2a2a,.5,.5),x,.037,0);});
  var k0=0;
  function creak(v){sweep(90,170,.5,'sawtooth',v||.03);sweep(170,100,.4,'sawtooth',(v||.03)*.8,.45);}
  C.items.a66_board=function(){k0=now()+1800;C.sfx('chat');sayN('bd',['🪵 קרש רופף. כל צעד עליו נשמע בכל הבית.','🪵 הקרש חורק. אולי מישהו מתחתיו, ואולי סתם עץ ישן.','🪵 מתחת לקרש חשוך מאוד. עדיף לא להסתכל.']);creak(.05);};
  hit('a66_board',P_BOARD[0],.1,P_BOARD[1],.5);
  ANI.push(function(t){var r=k0-now();pl.rotation.z=r>0?Math.sin(r*.012)*.05*(r/1800):0;pl.position.y=r>0?Math.abs(Math.sin(r*.012))*.015*(r/1800):0;});
  var nx=40;AMB.push(function(t){if(t<nx)return;nx=t+40+Math.random()*60;creak(.012);});
  feat('creak','attic_main');
})();

}catch(e){console.warn('r66_attic',e);}
});
