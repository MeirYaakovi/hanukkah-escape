/* wing_r52_garden: ריצה 51 - הגן. 2 משחקי חדר (g_pond ציד הברווזים, g_orchard אי-השוויונות; 50/50 מול הקיים, CASTLE.r52force כופה, CASTLE.r52games[id]) + 4 עצמים (מצלמה על חצובה, גולות, בלון פורח, תנור פיתות). */
addWing('r52_garden', function(C){
try{
var T=C.THREE,PI=Math.PI,inG=false,hits=[],gt=0;
var grp=new T.Group();grp.visible=false;C.scene.add(grp);grp.userData.r52=1;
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
function F51(key,room){C.feat=C.feat||{};C.feat['garden_r52_'+key]=room;C.feats=C.feats||[];C.feats.push('r52:garden-'+key);}
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}last=g;
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r52force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  nf.roomId=id;nf.isR24=true;nf.isR52=true;C.r52games=C.r52games||{};C.r52games[id]=nf;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=nf;F51('game_'+key,id);
}

/* משחק 1. g_pond: "ציד הברווזים" - ספינות קרב קטנות: שלושה ברווזים מוסתרים בקנים של הלוח */
variant('g_pond','duck-hunt',function(box,g){
  var N=5,LEN=[3,2,2],MAXS=15,ducks,grid,shots,hitsN,sunk,used;
  function layout(){var ok=false;while(!ok){grid=[];for(var i=0;i<N*N;i++)grid.push(-1);ducks=[];ok=true;
    for(var d=0;d<LEN.length&&ok;d++){var placed=false;for(var t=0;t<60&&!placed;t++){var h=Math.random()<.5,x=Math.floor(Math.random()*(h?N-LEN[d]+1:N)),y=Math.floor(Math.random()*(h?N:N-LEN[d]+1)),cs=[];
      for(var k=0;k<LEN[d];k++)cs.push((y+(h?0:k))*N+x+(h?k:0));
      if(cs.every(function(c){return grid[c]<0;})){cs.forEach(function(c){grid[c]=d;});ducks.push(cs);placed=true;}}
      if(!placed)ok=false;}}
    shots=0;hitsN=0;sunk=0;used=[];}
  layout();
  head(box,'🦆 ציד הברווזים','שלושה ברווזים (באורך 3, 2 ו-2) מסתתרים בקני הקנים של האגם, בשורה או בטור. לחצו על משבצת כדי לבדוק. יש '+MAXS+' בדיקות בלבד. אם נגמרו, הברווזים עוברים מקום.');
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:22px;direction:rtl',null,box);
  var gr=el('div','display:grid;grid-template-columns:repeat('+N+',48px);gap:3px;justify-content:center;direction:ltr;margin:8px 0',null,box),cs=[];
  for(var i=0;i<N*N;i++)(function(i){var c=el('button',BT+'width:48px;height:48px;font-size:24px;background:#2a6a8a',null,gr);c.onclick=function(){shoot(i);};cs.push(c);})(i);
  function paint(){for(var i=0;i<N*N;i++){var u=used.indexOf(i)>=0;cs[i].textContent=u?(grid[i]>=0?'🦆':'💧'):'';cs[i].style.background=u?(grid[i]>=0?'#8a6a1a':'#1a3a5a'):'#2a6a8a';}
    st.textContent='בדיקות שנותרו: '+(MAXS-shots)+' | ברווזים שנמצאו: '+sunk+' מתוך 3';}
  function shoot(i){if(g.won||used.indexOf(i)>=0)return;used.push(i);shots++;
    if(grid[i]>=0){hitsN++;C.sfx('good');var d=grid[i];if(ducks[d].every(function(c){return used.indexOf(c)>=0;})){sunk++;st.textContent='';}}else C.sfx('bad');
    paint();
    if(sunk>=3){g.win('כל שלושת הברווזים נמצאו ב-'+shots+' בדיקות. הם מעמידים פנים שזה היה מכוון.');return;}
    if(shots>=MAXS){st.textContent='נגמרו הבדיקות. הברווזים שחו למקום חדש.';g.tm.push(setTimeout(function(){if(g.won)return;layout();paint();},900));}}
  paint();
  g.solve=function(){var all=[];ducks.forEach(function(d){d.forEach(function(c){all.push(c);});});all.forEach(function(c){if(!g.won)shoot(c);});};
});

/* משחק 2. g_orchard: "אי-השוויונות" - פוטושיקי 4x4: ספרות 1-4 בכל שורה ועמודה פעם אחת, וסימני גדול/קטן בין משבצות */
variant('g_orchard','fruit-ineq',function(box,g){
  var N=4,sol=[],val=[],lock=[],hz=[],vt=[];
  function sh(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
  var rp=sh([0,1,2,3]),cp=sh([0,1,2,3]),sp=sh([1,2,3,4]);
  for(var r=0;r<N;r++){sol.push([]);for(var c=0;c<N;c++)sol[r].push(sp[(rp[r]+cp[c])%N]);}
  for(var r=0;r<N;r++){val.push([0,0,0,0]);lock.push([0,0,0,0]);hz.push([0,0,0,0]);vt.push([0,0,0,0]);}
  sh([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15]).slice(0,3).forEach(function(k){var r=Math.floor(k/N),c=k%N;val[r][c]=sol[r][c];lock[r][c]=1;});
  var pairs=[];for(var r=0;r<N;r++)for(var c=0;c<N;c++){if(c<N-1)pairs.push([0,r,c]);if(r<N-1)pairs.push([1,r,c]);}
  sh(pairs).slice(0,10).forEach(function(p){if(p[0]===0)hz[p[1]][p[2]]=sol[p[1]][p[2]]<sol[p[1]][p[2]+1]?1:2;else vt[p[1]][p[2]]=sol[p[1]][p[2]]<sol[p[1]+1][p[2]]?1:2;});
  head(box,'🍎 אי-השוויונות','מלאו כל משבצת בספרה 1 עד 4 כך שבכל שורה ובכל עמודה כל ספרה מופיעה פעם אחת. הסימנים בין המשבצות מראים מי הקטנה: הקצה החד מצביע אל הספרה הקטנה. לחיצה על משבצת מחליפה ספרה. הספרות המוכנות נעולות.');
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:22px;direction:rtl',null,box);
  var gr=el('div','display:grid;grid-template-columns:42px 20px 42px 20px 42px 20px 42px;grid-auto-rows:auto;gap:2px;justify-content:center;align-items:center;direction:ltr;margin:8px 0',null,box),cells=[];
  for(var r=0;r<N;r++){cells.push([]);for(var c=0;c<N;c++){(function(r,c){var b=el('button',BT+'width:42px;height:42px;font-size:22px;font-weight:bold;background:'+(lock[r][c]?'#5a4a2a':'#2a5a3a'),null,gr);b.onclick=function(){tap(r,c);};cells[r].push(b);})(r,c);
      if(c<N-1)el('div','text-align:center;font-size:20px;color:#ffe9b0',hz[r][c]===1?'<':hz[r][c]===2?'>':'',gr);}
    if(r<N-1)for(var c=0;c<N;c++){el('div','text-align:center;font-size:18px;color:#ffe9b0;line-height:16px',vt[r][c]===1?'∧':vt[r][c]===2?'∨':'',gr);if(c<N-1)el('div','',null,gr);}}
  function ok(){for(var r=0;r<N;r++)for(var c=0;c<N;c++)if(!val[r][c])return false;
    for(var i=0;i<N;i++){var a={},b={};for(var j=0;j<N;j++){a[val[i][j]]=1;b[val[j][i]]=1;}if(Object.keys(a).length<N||Object.keys(b).length<N)return false;}
    for(var r=0;r<N;r++)for(var c=0;c<N;c++){if(c<N-1&&hz[r][c]&&(hz[r][c]===1?val[r][c]>=val[r][c+1]:val[r][c]<=val[r][c+1]))return false;if(r<N-1&&vt[r][c]&&(vt[r][c]===1?val[r][c]>=val[r+1][c]:val[r][c]<=val[r+1][c]))return false;}
    return true;}
  function paint(){for(var r=0;r<N;r++)for(var c=0;c<N;c++)cells[r][c].textContent=val[r][c]||'';}
  function tap(r,c){if(g.won||lock[r][c])return;val[r][c]=(val[r][c]+1)%(N+1);paint();C.sfx('chat');
    var full=val.every(function(row){return row.every(function(v){return v;});});
    if(ok())g.tm.push(setTimeout(function(){g.win('הפרדס מסודר: כל ספרה במקומה וכל סימן מכובד. התפוחים מוחאים כף.');},400));else st.textContent=full?'כמעט. משהו עדיין לא מסתדר.':'';}
  paint();
  g.solve=function(){for(var r=0;r<N;r++)for(var c=0;c<N;c++)val[r][c]=sol[r][c];paint();if(ok())g.win('הפרדס מסודר.');};
});

/* 3. g_rose: מצלמה על חצובה - לחיצה מבזיקה פלאש ומשמיעה קליק */
(function(){
  var X=19.8,Z=-7.2,g=G(X,0,Z,.9),wd=M(0x5a3a1e,.8),bk=M(0x1c1c20,.5,.3),sl=M(0xb8b8c0,.3,.8),fl=new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0,depthWrite:false});
  for(var i=0;i<3;i++){var a=i*2*PI/3,l=Cy(g,.015,1.15,wd,Math.cos(a)*.16,.55,Math.sin(a)*.16);l.rotation.z=-Math.cos(a)*.28;l.rotation.x=Math.sin(a)*.28;}
  Cy(g,.03,.08,sl,0,1.12,0);
  var cm=new T.Group();cm.position.set(0,1.28,0);g.add(cm);
  Bx(cm,.26,.17,.14,bk,0,0,0);Bx(cm,.28,.05,.15,sl,0,.1,0);var ln=Cy(cm,.055,.1,sl,.2,0,0);ln.rotation.z=PI/2;Cy(cm,.04,.02,M(0x2a4a8a,.2,.5),.26,0,0).rotation.z=PI/2;
  var fs=El(cm,.03,.03,.03,fl,-.08,.15,0);var fb=El(cm,.3,.3,.3,fl,.3,0,0);
  var k0=0;
  C.items.g52_camera=function(){k0=gt+1.4;C.sfx('chat');C.toast('📷 קליק! הבזק לבן ותמונה אחת של הגן. בתמונה כולם מחייכים חוץ מהרוזה שמסרבת להסתכל.');tone(1800,.04,'square',.03);tone(900,.06,'square',.03,.06);};
  hit('g52_camera',X,1.2,Z,.6);
  anim(function(t){var q=Math.max(0,(k0-t)/1.4),f=q>.85?(q-.85)/.15:0;fl.opacity=f*.9;fs.scale.setScalar(.03*(1+f*3));fb.scale.setScalar(.3*(.2+f*2));cm.rotation.y=Math.sin(t*.3)*.15;});
  F51('camera','g_rose');
})();

/* 4. g_court: מגש גולות - גולות מתגלגלות במסלול עגול בתוך מסגרת עץ */
(function(){
  var X=16.2,Z=3.2,g=G(X,0,Z,0),wd=M(0x6a4a2a,.85),bs=M(0xa8824a,.85),cols=[0xd23a3a,0x3a7ad2,0x3ad27a,0xe8c83a],ms=[],k0=0;
  Bx(g,.8,.12,.8,wd,0,.06,0);Bx(g,.7,.03,.7,bs,0,.125,0);
  Bx(g,.8,.06,.05,wd,0,.15,.375);Bx(g,.8,.06,.05,wd,0,.15,-.375);Bx(g,.05,.06,.8,wd,.375,.15,0);Bx(g,.05,.06,.8,wd,-.375,.15,0);
  var rg=new T.Mesh(new T.RingGeometry(.2,.24,24),new T.MeshBasicMaterial({color:0x3a2a14,side:T.DoubleSide}));rg.rotation.x=-PI/2;rg.position.y=.145;g.add(rg);
  cols.forEach(function(c,i){ms.push(El(g,.03,.03,.03,M(c,.15,.3),0,.17,0));});
  C.items.g52_marbles=function(){k0=gt+3;C.sfx('chat');C.toast('🔴 הגולות מתגלגלות בסחרור, מתנגשות בנקישות זכוכית וחוזרות לנוח. הצהובה טוענת שהיא ניצחה, ואף אחד לא שאל אותה.');for(var i=0;i<5;i++)tone(1400+(i%3)*200,.04,'sine',.02,i*.08);};
  hit('g52_marbles',X,.2,Z,.5);
  anim(function(t){var q=Math.max(0,(k0-t)/3),sp=.5+q*5;ms.forEach(function(m,i){var a=t*sp*(1+i*.07)+i*1.57;m.position.set(Math.cos(a)*.22,.17,Math.sin(a)*.22);});});
  F51('marbles','g_court');
})();

/* 5. g_orchard: בלון פורח (צעצוע) קשור לכלונס, מתנדנד באוויר ובלחיצה עולה ומבעיר להבה */
(function(){
  var X=33.2,Z=6.0,g=G(X,0,Z,0),wd=M(0x5a3a1e,.9),rope=M(0x8a7a5a,.9),r1=M(0xc83a3a,.6),r2=M(0xf0d86a,.6),k0=0;
  Cy(g,.03,1.2,wd,0,.6,0);
  var bl=new T.Group();bl.position.set(.45,1.5,0);g.add(bl);
  var e1=El(bl,.3,.36,.3,r1,0,.45,0),e2=El(bl,.305,.12,.305,r2,0,.45,0),e3=El(bl,.22,.1,.22,r2,0,.15,0);
  Bx(bl,.12,.09,.12,wd,0,-.18,0);[[-.05,-.05],[.05,-.05],[-.05,.05],[.05,.05]].forEach(function(p){var c=Cy(bl,.004,.3,rope,p[0]*1.5,-.02,p[1]*1.5);c.rotation.z=-p[0]*1.2;c.rotation.x=p[1]*1.2;});
  var fa=new T.MeshBasicMaterial({color:0xffa030,transparent:true,opacity:.9,depthWrite:false}),fl=Cn(bl,.04,.16,fa,0,-.05,0);
  var tt=Cy(g,.004,.7,rope,.22,1.35,0);tt.rotation.z=1.2;
  C.items.g52_balloon=function(){k0=gt+3;C.sfx('chat');C.toast('🎈 הלהבה בוערת, והבלון הקטן מטפס לגובה כמה מטרים ומושך בחבל. הנוסע היחיד, חיפושית, מחזיק חזק.');tone(150,.5,'sawtooth',.02);tone(190,.5,'sawtooth',.015,.2);};
  hit('g52_balloon',X+.45,1.9,Z,.55);
  anim(function(t){var q=Math.max(0,(k0-t)/3);bl.position.set(.45+Math.sin(t*.8)*.05,1.5+Math.sin(t*1.1)*.05+q*.5,Math.cos(t*.6)*.04);bl.rotation.z=Math.sin(t*.8)*.04;fl.scale.set(.04,.16*(.6+q*1.2+Math.sin(t*20)*.2*q),.04);fa.opacity=q>0?.9:.25;});
  F51('balloon','g_orchard');
})();

/* 6. g_stable: תנור פיתות מחימר עם זוהר גחלים ועשן עולה */
(function(){
  var X=43.3,Z=29.6,g=G(X,0,Z,-PI/2),cl=M(0xb0784a,.95),dk=new T.MeshBasicMaterial({color:0x120a06}),gl=new T.MeshBasicMaterial({color:0xff6a1a,transparent:true,opacity:.7,depthWrite:false}),sm=new T.MeshBasicMaterial({color:0xcccccc,transparent:true,opacity:.35,depthWrite:false}),k0=0;
  Bx(g,.9,.3,.9,M(0x7a766e,.95),0,.15,0);
  var dm=new T.Mesh(new T.SphereGeometry(1,12,6,0,PI*2,0,PI/2),cl);dm.scale.set(.42,.5,.42);dm.position.y=.3;g.add(dm);
  var op=new T.Mesh(new T.CircleGeometry(.14,12),dk);op.position.set(0,.5,.395);g.add(op);
  var gw=new T.Mesh(new T.CircleGeometry(.11,12),gl);gw.position.set(0,.48,.4);g.add(gw);
  Cy(g,.06,.35,cl,-.12,.78,-.1);
  var ps=[];for(var i=0;i<3;i++){ps.push(El(g,.05,.05,.05,sm,-.12,1,-.1));}
  C.items.g52_oven=function(){k0=gt+3;C.sfx('chat');C.toast('🫓 מהתנור עולה ריח של פיתה חמה. מישהו אמר שחסר רק חומוס, וכל האורווה הסכימה בנחירה אחת.');tone(300,.1,'triangle',.02);tone(380,.1,'triangle',.02,.12);};
  hit('g52_oven',X,.5,Z,.6);
  anim(function(t){var q=Math.max(0,(k0-t)/3);gw.material.opacity=.55+Math.sin(t*7)*.12+q*.3;ps.forEach(function(s,i){var u=(t*(.3+q*.4)+i/3)%1;s.position.set(-.12+Math.sin(u*5+i)*.05,.98+u*.7,-.1);s.scale.setScalar(.04+u*.1);});});
  F51('oven','g_stable');
})();
}catch(e){console.warn('r52_garden',e);}
});
