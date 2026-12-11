/* wing_r52_attic: ריצה 51. 2 משחקים (ריצוף הרעפים attic_secret, מראות הכוכבים attic_obs) + 4 עצמים (אקורדיון בגניזה, דומינו ויויו במחסן, מפת אוצר במחבוא). 50/50 מול הקיים, CASTLE.r52force כופה, CASTLE.r52games[id]. */
addWing('r52_attic', function(C){
try{
var T=C.THREE,FY=7.2,PI=Math.PI;
C.feat=C.feat||[];
function reg(k,room){C.feat['attic_r52_'+k]=room;}
var G=new T.Group();G.position.set(0,FY,0);C.scene.add(G);G.visible=false;G.userData.r52=1;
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
function feat(k,room){reg(k,room);C.feats=C.feats||[];C.feats.push('r52:attic-'+k);}
function game(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var f=function(box,done){if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}
    var g=last={dead:false,won:false,tm:[]};
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r52force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  f.roomId=id;f.isR24=true;f.isR52=true;f.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=f;(C.r52games=C.r52games||{})[id]=f;C.feats=C.feats||[];C.feats.push('r52:attic:'+key);reg(key,id);
}


/* משחק 1. המחבוא: "ריצוף הרעפים" - בינארו 6x6: שלושה רעפים כחולים ושלושה אדומים בכל שורה ועמודה, ואף פעם לא שלושה רצופים */
game('attic_secret','game_tile-binary',function(box,g){
  var N=6,sol,val=[],lock=[];
  function gen(){var a=[];for(var i=0;i<N;i++)a.push([-1,-1,-1,-1,-1,-1]);
    function okAt(r,c,v){a[r][c]=v;var ok=true,cnt=0,cc=0,k;
      for(k=0;k<=c;k++)if(a[r][k]===v)cnt++;for(k=0;k<=r;k++)if(a[k][c]===v)cc++;if(cnt>3||cc>3)ok=false;
      if(ok&&c>=2&&a[r][c-1]===v&&a[r][c-2]===v)ok=false;if(ok&&r>=2&&a[r-1][c]===v&&a[r-2][c]===v)ok=false;a[r][c]=-1;return ok;}
    var steps=0;function go(p){if(p===N*N)return true;if(++steps>20000)return false;var r=Math.floor(p/N),c=p%N,o=Math.random()<.5?[0,1]:[1,0];
      for(var i=0;i<2;i++)if(okAt(r,c,o[i])){a[r][c]=o[i];if(go(p+1))return true;a[r][c]=-1;}return false;}
    return go(0)?a:null;}
  while(!(sol=gen())){}
  for(var r=0;r<N;r++){val.push([-1,-1,-1,-1,-1,-1]);lock.push([0,0,0,0,0,0]);}
  var ks=[];for(var i=0;i<N*N;i++)ks.push(i);ks.sort(function(){return Math.random()-.5;});
  ks.slice(0,11).forEach(function(k){var r=Math.floor(k/N),c=k%N;val[r][c]=sol[r][c];lock[r][c]=1;});
  head(box,'🧱 ריצוף הרעפים','ריצפו את הגג: בכל שורה ובכל עמודה בדיוק שלושה רעפים אדומים ושלושה כחולים, ואף פעם לא שלושה רצופים מאותו צבע. לחיצה על משבצת מחליפה: ריק, אדום, כחול. המשבצות הכהות נעולות.');
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:22px;direction:rtl',null,box);
  var gr=el('div','display:grid;grid-template-columns:repeat('+N+',44px);gap:3px;justify-content:center;direction:ltr;margin:8px 0',null,box),cs=[];
  var CL=['#c0392b','#2e6db4'];
  for(var r=0;r<N;r++){cs.push([]);for(var c=0;c<N;c++)(function(r,c){var b=el('button',BT+'width:44px;height:44px;font-size:18px;border-width:'+(lock[r][c]?'4px':'2px'),null,gr);b.onclick=function(){tap(r,c);};cs[r].push(b);})(r,c);}
  function paint(){for(var r=0;r<N;r++)for(var c=0;c<N;c++){var v=val[r][c],b=cs[r][c];b.style.background=v<0?'#3a2e22':CL[v];b.textContent=lock[r][c]?'🔒':'';b.style.borderColor=lock[r][c]?'#222':'rgba(255,255,255,.25)';}}
  function ok(){var r,c,k;for(r=0;r<N;r++)for(c=0;c<N;c++)if(val[r][c]<0)return false;
    for(k=0;k<N;k++){var rs=0,cl=0;for(c=0;c<N;c++){rs+=val[k][c];cl+=val[c][k];}if(rs!==3||cl!==3)return false;}
    for(r=0;r<N;r++)for(c=0;c<N;c++){if(c>=2&&val[r][c]===val[r][c-1]&&val[r][c]===val[r][c-2])return false;if(r>=2&&val[r][c]===val[r-1][c]&&val[r][c]===val[r-2][c])return false;}return true;}
  function tap(r,c){if(g.won||lock[r][c])return;val[r][c]=val[r][c]>=1?-1:val[r][c]+1;paint();C.sfx('pick');
    if(ok())g.win('הגג מרוצף בלי פינה אחת פגומה. כל הרעפים מסודרים בשורות ישרות.');else st.textContent='';}
  g.solve=function(){for(var r=0;r<N;r++)for(var c=0;c<N;c++)val[r][c]=sol[r][c];paint();if(ok())g.win('הגג מרוצף.');};
  paint();
});

/* משחק 2. המצפה: "מראות הכוכבים" - קרן אור נכנסת משמאל; מסובבים ארבע מראות עד שהקרן פוגעת בכוכב */
game('attic_obs','game_star-mirrors',function(box,g){
  var N=5,mir,sol,row,target,path;
  function trace(o){var x=0,y=row,dx=1,dy=0,p=[],n=0;while(x>=0&&x<N&&y>=0&&y<N&&n++<40){p.push(y*N+x);var m=o[y*N+x];if(m){var t;if(m===1){t=dx;dx=-dy;dy=-t;}else{t=dx;dx=dy;dy=t;}}x+=dx;y+=dy;}return p;}
  var tries=0,ok=false;
  while(!ok&&tries++<400){row=Math.floor(Math.random()*N);sol={};var cells=[];
    while(cells.length<4){var c=Math.floor(Math.random()*N*N);if(cells.indexOf(c)<0&&c!==row*N)cells.push(c);}
    var o={};cells.forEach(function(c){o[c]=1+Math.floor(Math.random()*2);});
    var p=trace(o),hitM=cells.filter(function(c){return p.indexOf(c)>=0;}).length,last=p[p.length-1];
    if(p.length>=7&&hitM>=3&&!o[last]){ok=true;sol=o;target=last;mir=cells;}}
  if(!ok){row=2;mir=[7,11,13,17];sol={7:1,11:2,13:2,17:1};var q=trace({7:1,11:2,13:2,17:1});target=q[q.length-1];}
  var cur={};mir.forEach(function(c){cur[c]=sol[c]===1?2:1;});
  head(box,'🔭 מראות הכוכבים','קרן אור נכנסת מהפנס בצד שמאל. לחצו על המראות (╱ ╲) כדי להפוך אותן, עד שהקרן תגיע אל הכוכב ⭐. רק ארבע המראות זזות.');
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:22px;direction:rtl',null,box);
  var gr=el('div','display:grid;grid-template-columns:36px repeat('+N+',46px);gap:3px;justify-content:center;align-items:center;direction:ltr;margin:8px 0',null,box),cs=[];
  for(var r=0;r<N;r++){el('div','font-size:24px;text-align:center',r===row?'🔦':'',gr);for(var c=0;c<N;c++)(function(i){var b=el('button',BT+'width:46px;height:46px;font-size:28px;font-weight:bold;border-radius:8px',null,gr);b.onclick=function(){if(cur[i]!==undefined)flip(i);};cs[i]=b;})(r*N+c);}
  function paint(){var pa=trace(cur);for(var i=0;i<N*N;i++){var b=cs[i],lit=pa.indexOf(i)>=0;b.style.background=lit?'#8a7a1a':'#25304a';b.textContent=i===target?(lit?'🌟':'⭐'):(cur[i]===1?'╱':cur[i]===2?'╲':(lit?'·':''));b.style.color=cur[i]!==undefined?'#9fd8ff':'#ffe9b0';b.style.borderColor=cur[i]!==undefined?'#9fd8ff':'rgba(255,255,255,.2)';}
    return pa.indexOf(target)>=0;}
  function flip(i){if(g.won)return;cur[i]=cur[i]===1?2:1;C.sfx('pick');if(paint())g.tm.push(setTimeout(function(){g.win('האור פגע בכוכב והוא נדלק. בטלסקופ מישהו אמר "וואו" בשקט.');},500));else st.textContent='';}
  g.solve=function(){mir.forEach(function(c){cur[c]=sol[c];});if(paint())g.win('הכוכב נדלק.');};
  paint();
});

/* 1. הגניזה: אקורדיון ישן על שרפרף, נפתח ונסגר בנשימה ובלחיצה מנגן */
(function(){
  var g=grp(9.45,0,-39.9,-PI/2);
  mesh(g,new T.CylinderGeometry(.22,.22,.04,8),M(0x5a3a1e,.8),0,.45,0);
  [[-.15,-.15],[.15,-.15],[-.15,.15],[.15,.15]].forEach(function(p){mesh(g,new T.CylinderGeometry(.02,.02,.45,5),M(0x4a2a10,.8),p[0],.22,p[1]);});
  var ac=new T.Group();ac.position.set(0,.7,0);ac.scale.setScalar(1.25);g.add(ac);
  var rd=M(0x9a2a2a,.5),bl=M(0xf2e8d0,.7),dk=M(0x1c1c1c,.5);
  mesh(ac,new T.BoxGeometry(.06,.3,.24),rd,-.17,0,0);var rt=new T.Group();ac.add(rt);mesh(rt,new T.BoxGeometry(.06,.3,.24),rd,.17,0,0);mesh(rt,new T.BoxGeometry(.01,.2,.02),bl,.2,0,0);
  var bw=[];for(var i=0;i<6;i++){var b=mesh(ac,new T.BoxGeometry(.04,.26,.22),i%2?dk:M(0x7a2020,.7),0,0,0);bw.push(b);}
  var k0=0;
  C.items.a52_accordion=function(){k0=now()+2600;C.sfx('chat');C.toast('🪗 האקורדיון נפתח בנשיפה ארוכה ומנגן שני צלילים ואז מתנצל. מישהו אמר שהוא מעדיף את הגרסה השקטה, וגם זה נשמע לו קצת פוגעני.');[392,494,392,440].forEach(function(f,i){tone(f,.35,'sawtooth',.02,i*.3);});};
  hit('a52_accordion',9.45,.8,-39.9,.5);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/2600),ex=.03+(.05+q*.1)*(Math.sin(t*(1.2+q*3))+1)/2;rt.position.x=ex;
    for(var i=0;i<6;i++)bw[i].position.x=-.14+(i+.5)*(.28+ex)/6;});
  feat('accordion','attic_genizah');
})();

/* 2. המחסן: שורת דומינו שנופלת בגלים, ולחיצה מפילה מחדש */
(function(){
  var g=grp(-9.75,0,-40.8,PI/2),N=9,ds=[],mt=M(0xf2ede0,.5),pt=M(0x222222,.5);
  mesh(g,new T.BoxGeometry(1.5,.04,.4),M(0x6a4a2a,.85),0,.4,0);
  [[-.65,-.15],[.65,-.15],[-.65,.15],[.65,.15]].forEach(function(p){mesh(g,new T.BoxGeometry(.05,.4,.05),M(0x4a2a10,.8),p[0],.2,p[1]);});
  var dg=new T.BoxGeometry(.05,.18,.1);
  for(var i=0;i<N;i++){var pv=new T.Group();pv.position.set(-.64+i*.16,.42,0);g.add(pv);var d=mesh(pv,dg,mt,0,.09,0);mesh(pv,new T.BoxGeometry(.055,.02,.02),pt,0,.12,0);mesh(pv,new T.BoxGeometry(.055,.02,.02),pt,0,.06,0);ds.push(pv);}
  var k0=0,TOT=N*260+1500;
  C.items.a52_dominoes=function(){k0=now();C.sfx('chat');C.toast('🁢 אבן אחרי אבן, כל השורה נופלת בנקישות עד הסוף. האחרונה נשארת עומדת, כי היא ראתה מה קרה לשאר.');for(var i=0;i<N-1;i++)tone(500+i*40,.04,'square',.02,i*.26);};
  hit('a52_dominoes',-9.75,.6,-40.8,.7);
  ANI.push(function(t){var e=k0?(now()-k0)/1000:-1;if(k0&&e*1000>TOT+1500)k0=0;
    for(var i=0;i<N;i++){var a=0;if(e>=0&&i<N-1){var u=(e-i*.26)/.35;a=(u<=0?0:u>=1?1:u)*1.35;if(e*1000>TOT){a*=Math.max(0,1-(e*1000-TOT)/1000);}}ds[i].rotation.z=-a;}});
  feat('dominoes','attic_store');
})();

/* 3. לול היונים: יויו מתנדנד על חוט מעל שפת הקורה */
(function(){
  var g=grp(-5.9,0,-42.3,0);
  mesh(g,new T.CylinderGeometry(.025,.025,1.2,5),M(0x4a2a10,.8),0,.6,0);
  mesh(g,new T.BoxGeometry(.4,.03,.03),M(0x4a2a10,.8),-.17,1.2,0);
  var th=mesh(g,new T.CylinderGeometry(.004,.004,1,3),new T.MeshBasicMaterial({color:0xeeeeee}),-.3,.8,0);
  var yo=new T.Group();g.add(yo);var yc=M(0xd23a8a,.4,.2);
  var d1=mesh(yo,new T.CylinderGeometry(.09,.09,.02,12),yc,0,0,0.035);d1.rotation.x=PI/2;var d2=mesh(yo,new T.CylinderGeometry(.09,.09,.02,12),yc,0,0,-.035);d2.rotation.x=PI/2;
  var ax=mesh(yo,new T.CylinderGeometry(.02,.02,.06,6),M(0xcccccc,.3,.7),0,0,0);ax.rotation.x=PI/2;
  var k0=0;
  C.items.a52_yoyo=function(){k0=now()+2800;C.sfx('chat');C.toast('🪀 היויו יורד, עולה, יורד, עולה. אחרי עשר פעמים הוא התחיל להרגיש שהוא עושה בדיוק את מה שהחוט רוצה.');tone(500,.1,'sine',.02);tone(400,.1,'sine',.02,.4);tone(500,.1,'sine',.02,.8);};
  hit('a52_yoyo',-6.2,.7,-42.3,.55);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/2800),p=(Math.sin(t*(q>0?5:1.4))+1)/2,y=1.15-p*(q>0?.9:.35);yo.position.set(-.3,y,0);yo.rotation.z=-t*(q>0?9:2.5)*(1);
    th.scale.y=Math.max(.05,1.15-y);th.position.set(-.3,1.15-(1.15-y)/2,0);});
  feat('yoyo','attic_store');
})();

/* 4. המחבוא: מגילת מפת אוצר על שולחן קטן, נפרשת ו-X אדום מהבהב */
(function(){
  var g=grp(-6.6,0,-47.1,0);
  mesh(g,new T.BoxGeometry(.7,.04,.5),M(0x5a3a1e,.85),0,.5,0);
  [[-.3,-.2],[.3,-.2],[-.3,.2],[.3,.2]].forEach(function(p){mesh(g,new T.BoxGeometry(.04,.5,.04),M(0x3a2410,.85),p[0],.25,p[1]);});
  var sc=new T.Group();sc.position.set(0,.53,0);g.add(sc);var pa=M(0xe4d0a0,.9);
  var pp=mesh(sc,new T.BoxGeometry(.5,.01,.34),pa,0,0,0);
  var r1=mesh(sc,new T.CylinderGeometry(.025,.025,.38,8),M(0xc4aa70,.8),-.26,.015,0);r1.rotation.x=PI/2;var r2=mesh(sc,new T.CylinderGeometry(.025,.025,.38,8),M(0xc4aa70,.8),.26,.015,0);r2.rotation.x=PI/2;
  var xm=new T.MeshBasicMaterial({color:0xcc2020,transparent:true,opacity:.9});
  var x1=mesh(sc,new T.BoxGeometry(.1,.005,.02),xm,.1,.01,.05);x1.rotation.y=.8;var x2=mesh(sc,new T.BoxGeometry(.1,.005,.02),xm,.1,.01,.05);x2.rotation.y=-.8;
  var pl=mesh(sc,new T.BoxGeometry(.3,.004,.01),new T.MeshBasicMaterial({color:0x5a3a1e}),-.05,.008,-.02);pl.rotation.y=.3;
  var k0=0;
  C.items.a52_treasuremap=function(){k0=now()+2800;C.sfx('chat');C.toast('🗺️ המפה מתגלגלת פתוחה: מהמחבוא דרך שלוש מדרגות ועד ל-X אדום. מתחת ל-X כתוב, בכתב קטן, "כאן היה האוצר, תודה שבאתם".');tone(300,.12,'triangle',.02);tone(450,.12,'triangle',.02,.14);tone(600,.2,'triangle',.02,.3);};
  hit('a52_treasuremap',-6.6,.65,-47.1,.5);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/2800);xm.opacity=.6+Math.sin(t*(q>0?10:2))*.35;pp.scale.x=q>0?1+Math.sin(t*8)*.03:1;});
  feat('treasuremap','attic_secret');
})();
}catch(e){console.warn('r52_attic',e);}
});
