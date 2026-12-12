/* wing_r106_garden: ריצה 106 - הגן. 2 משחקים (g_veg ערוגות הפאזל, g_rose החלקת הפרפר; 50/50, CASTLE.r106force) + 3 עצמים (g106_gramophone, g106_otter, g106_wagon). */
addWing('r106_garden', function(C){
try{
var T=C.THREE,PI=Math.PI,inG=false,hits=[],gt=0;
var grp=new T.Group();grp.visible=false;C.scene.add(grp);grp.userData.r106=1;
var MC={};function M(c,r,m){var k=c+'_'+r+'_'+(m||0);return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:c,roughness:r==null?.85:r,metalness:m||0}));}
function mesh(par,geo,mat,x,y,z){var m=new T.Mesh(geo,mat);m.position.set(x,y,z);par.add(m);return m;}
var GB=new T.BoxGeometry(1,1,1),GS=new T.SphereGeometry(1,8,6),GC8=new T.CylinderGeometry(1,1,1,8),GCN=new T.ConeGeometry(1,1,8);
function Bx(par,w,h,d,mat,x,y,z){var m=mesh(par,GB,mat,x,y,z);m.scale.set(w,h,d);return m;}
function El(par,rx,ry,rz,mat,x,y,z){var m=mesh(par,GS,mat,x,y,z);m.scale.set(rx,ry,rz);return m;}
function Cy(par,rt,h,mat,x,y,z){var m=mesh(par,GC8,mat,x,y,z);m.scale.set(rt,h,rt);return m;}
function Cn(par,r,h,mat,x,y,z){var m=mesh(par,GCN,mat,x,y,z);m.scale.set(r,h,r);return m;}
function G(x,y,z,ry){var g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry||0;grp.add(g);return g;}
function hit(name,x,y,z,r){var h=C.mkHit(name,x,y,z,r);h.visible=false;hits.push(h);return h;}
var cp={x:0,z:0};function anim(x,z,f){C.winAnim.push(function(t){gt=t;if(inG&&Math.abs(cp.x-x)<10&&Math.abs(cp.z-z)<10)f(t);});}
var AC=null;
function tone(f,d,type,v,delay){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),n=AC.createGain(),t0=AC.currentTime+(delay||0);o.type=type||'sine';o.frequency.value=f;n.gain.setValueAtTime(v||.06,t0);n.gain.exponentialRampToValueAtTime(.0005,t0+d);o.connect(n);n.connect(AC.destination);o.start(t0);o.stop(t0+d+.02);}catch(e){}}
var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;trk.userData.noCull=true;C.scene.add(trk);
trk.onBeforeRender=function(rd,sc,cam){cp.x=cam.position.x;cp.z=cam.position.z;var on=cam.position.x>12.8&&cam.position.z>-12&&cam.position.z<37;if(on!==inG){inG=on;grp.visible=on;hits.forEach(function(h){h.visible=on;});}};
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function head(box,title,sub){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;text-align:center;margin:4px 0',title,box);el('div','font-size:14px;opacity:.85;text-align:center;margin-bottom:8px;line-height:1.4',sub,box);return el('div','text-align:center;font-size:15px;min-height:22px;margin:6px 0',null,box);}
var BT='border-radius:14px;border:2px solid rgba(255,255,255,.3);color:#fff;cursor:pointer;touch-action:manipulation;padding:0;';
function F106(key,room){C.feat=C.feat||{};C.feat['garden_r106_'+key]=room;C.feats=C.feats||[];C.feats.push('r106:garden-'+key);}
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}last=g;
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r106force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  nf.roomId=id;nf.isR24=true;nf.isR106=true;C.r106games=C.r106games||{};C.r106games[id]=nf;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=nf;F106('game_'+key,id);
}


/* משחק 1. g_veg: "ערוגות הפאזל" - ארבע ערוגות בצורות שונות (ארבעה ריבועים כל אחת) צריכות למלא בדיוק גינה של 4x4. בוחרים ערוגה, מסובבים ומניחים */
variant('g_veg','plot-puzzle',function(box,g){
  var N=4,sol,pieces,pl,sel=0,rot=[0,0,0,0],COL=['#d9663a','#4a9a3a','#c9a030','#8a5ac0'],COLN=['כתומה','ירוקה','צהובה','סגולה'];
  function norm(cs){cs=cs.slice().sort(function(a,b){return a[0]-b[0]||a[1]-b[1];});return cs;}
  function rotate(cs){var m=cs.map(function(c){return [c[1],-c[0]];});var mr=Math.min.apply(null,m.map(function(c){return c[0];})),mc=Math.min.apply(null,m.map(function(c){return c[1];}));return norm(m.map(function(c){return [c[0]-mr,c[1]-mc];}));}
  function gen(){for(var t=0;t<500;t++){var gr=[],i,j,ps=[],ok=true;for(i=0;i<N;i++){gr.push([-1,-1,-1,-1]);}
    for(var p=0;p<4&&ok;p++){var f=null;for(i=0;i<N&&!f;i++)for(j=0;j<N;j++)if(gr[i][j]<0){f=[i,j];break;}
      var cs=[f];gr[f[0]][f[1]]=p;
      while(cs.length<4){var op=[];cs.forEach(function(c){[[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){var r=c[0]+d[0],q=c[1]+d[1];if(r>=0&&r<N&&q>=0&&q<N&&gr[r][q]<0)op.push([r,q]);});});
        if(!op.length){ok=false;break;}var c2=op[Math.floor(Math.random()*op.length)];gr[c2[0]][c2[1]]=p;cs.push(c2);}
      ps.push(cs);}
    if(!ok)continue;var kinds={};ps.forEach(function(cs){var m=norm(cs),r0=m[0][0],c0=m[0][1];kinds[m.map(function(c){return (c[0]-r0)+','+(c[1]-c0);}).join(';')]=1;});
    if(Object.keys(kinds).length<3)continue;
    return {gr:gr,ps:ps};}
    return {gr:[[0,1,1,1],[0,0,2,1],[0,3,2,2],[3,3,3,2]].map(function(r){return r.slice();}),ps:[]};}
  var G0=gen();sol=G0.gr;
  pieces=G0.ps.map(function(cs){return norm(cs.map(function(c){return [c[0],c[1]];}));});
  if(pieces.length<4){pieces=[];for(var q=0;q<4;q++){var cs=[];for(var a=0;a<N;a++)for(var b=0;b<N;b++)if(sol[a][b]===q)cs.push([a,b]);pieces.push(norm(cs));}}
  var base=pieces.map(function(cs){return cs.slice();}),shape=pieces.map(function(cs){return cs.slice();});
  var board=[];for(var r0=0;r0<N;r0++)board.push([-1,-1,-1,-1]);
  head(box,'🥕 ערוגות הפאזל','ארבע ערוגות בצורות שונות צריכות למלא את כל הגינה בלי רווחים ובלי חפיפה. לחצו על ערוגה בצד כדי לבחור, על "סובבו" כדי לסובב, ואז על משבצת בגינה כדי להניח, והמשבצת שתלחצו היא השמאלית ביותר בשורה העליונה של הערוגה. לחיצה על ערוגה שהונחה מרימה אותה.');
  var info=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:22px;direction:rtl',null,box);
  var gr=el('div','display:grid;grid-template-columns:repeat(4,52px);gap:3px;justify-content:center;direction:ltr;margin:8px auto',null,box),cells=[];
  for(var r=0;r<N;r++){cells.push([]);for(var c=0;c<N;c++)(function(r,c){var b=el('button',BT+'width:52px;height:52px;font-size:18px;line-height:1;background:#2b2f38',null,gr);b.onclick=function(){tap(r,c);};cells[r].push(b);})(r,c);}
  var tray=el('div','display:flex;gap:8px;justify-content:center;flex-wrap:wrap;direction:ltr;margin:8px 0',null,box),tb=[];
  for(var p=0;p<4;p++)(function(p){var w=el('button',BT+'width:68px;height:68px;padding:4px;background:#1f2430',null,tray);w.onclick=function(){if(g.won)return;if(placed(p)){lift(p);}sel=p;paint();};tb.push(w);})(p);
  var rb=el('button',BT+'display:block;margin:6px auto;width:140px;height:46px;font-size:16px;background:#5a3a1e','סובבו 🔄',box);
  rb.onclick=function(){if(g.won)return;if(placed(sel))lift(sel);shape[sel]=rotate(shape[sel]);paint();};
  function placed(p){for(var r=0;r<N;r++)for(var c=0;c<N;c++)if(board[r][c]===p)return true;return false;}
  function lift(p){for(var r=0;r<N;r++)for(var c=0;c<N;c++)if(board[r][c]===p)board[r][c]=-1;}
  function tap(r,c){if(g.won)return;var o=board[r][c];if(o>=0){lift(o);sel=o;paint();C.sfx('chat');return;}
    if(placed(sel)){C.sfx('bad');return;}
    var cs=shape[sel],a=cs[0],ok=true,tg=cs.map(function(x){return [r+x[0]-a[0],c+x[1]-a[1]];});
    tg.forEach(function(t){if(t[0]<0||t[0]>=N||t[1]<0||t[1]>=N||board[t[0]][t[1]]>=0)ok=false;});
    if(!ok){C.sfx('bad');return;}
    tg.forEach(function(t){board[t[0]][t[1]]=sel;});C.sfx('chat');
    for(var k=0;k<4;k++)if(!placed(k)){sel=k;break;}
    paint();chk();}
  function chk(){for(var p=0;p<4;p++)if(!placed(p))return;g.tm.push(setTimeout(function(){g.win('הערוגות מילאו את הגינה עד הפינה האחרונה. הדחליל מסמן וי בעפרון.');},400));}
  function mini(w,cs,col,on){w.textContent='';var mx=0,my=0;cs.forEach(function(c){mx=Math.max(mx,c[1]);my=Math.max(my,c[0]);});
    var d=el('div','display:grid;grid-template-columns:repeat('+(mx+1)+',12px);gap:1px;justify-content:center;opacity:'+(on?.35:1),null,w);
    for(var i=0;i<=my;i++)for(var j=0;j<=mx;j++){var h=cs.some(function(c){return c[0]===i&&c[1]===j;});el('div','width:12px;height:12px;border-radius:2px;background:'+(h?col:'transparent'),null,d);}}
  function paint(){for(var r=0;r<N;r++)for(var c=0;c<N;c++){var v=board[r][c];cells[r][c].style.background=v>=0?COL[v]:'#2b2f38';}
    for(var p=0;p<4;p++){mini(tb[p],shape[p],COL[p],placed(p));tb[p].style.borderColor=p===sel?'#ffe9b0':'rgba(255,255,255,.3)';}
    var n=0;for(var q=0;q<4;q++)if(placed(q))n++;info.textContent='ערוגות שהונחו: '+n+' מתוך 4. נבחרה: '+COLN[sel];}
  paint();
  g.solve=function(){for(var r=0;r<N;r++)for(var c=0;c<N;c++)board[r][c]=sol[r][c];paint();chk();};
});

/* משחק 2. g_rose: "החלקת הפרפר" - פרפר מחליק על עלי כותרת מצופים בטל. הוא עוצר רק כשהוא פוגע באבן או בקצה הגינה (או בפרח היעד). מגיעים לפרח */
variant('g_rose','petal-glide',function(box,g){
  var N=6,rocks,start,goal,pos,moves=0,path=[];
  function slide(rk,gl,p,d){var r=p[0],c=p[1];for(;;){var nr=r+d[0],nc=c+d[1];if(nr<0||nr>=N||nc<0||nc>=N||rk[nr][nc])break;r=nr;c=nc;if(gl&&r===gl[0]&&c===gl[1])break;}return [r,c];}
  var D=[[-1,0],[1,0],[0,1],[0,-1]];
  function bfs(rk,s,gl){var dist={},q=[s],pr={};dist[s]=0;while(q.length){var c=q.shift();D.forEach(function(d,di){var n=slide(rk,gl,c,d),k=n.join();if(dist[k]==null){dist[k]=dist[c.join()]+1;pr[k]=[c,di];q.push(n);}});}return {dist:dist,pr:pr};}
  for(var tr=0;tr<400;tr++){rocks=[];for(var i=0;i<N;i++)rocks.push([0,0,0,0,0,0]);var k=0;while(k<8){var a=Math.floor(Math.random()*N),b=Math.floor(Math.random()*N);if(!rocks[a][b]){rocks[a][b]=1;k++;}}
    start=[Math.floor(Math.random()*N),Math.floor(Math.random()*N)];if(rocks[start[0]][start[1]])continue;
    var B=bfs(rocks,start,null),cand=[];Object.keys(B.dist).forEach(function(kk){if(B.dist[kk]>=4&&B.dist[kk]<=8)cand.push(kk.split(',').map(Number));});
    if(!cand.length)continue;goal=cand[Math.floor(Math.random()*cand.length)];
    var B2=bfs(rocks,start,goal);if(B2.dist[goal.join()]>=4)break;goal=null;}
  if(!goal){rocks=[[0,0,0,0,0,0],[0,0,1,0,0,0],[0,0,0,0,0,1],[0,1,0,0,0,0],[0,0,0,0,1,0],[0,0,0,1,0,0]];start=[0,0];var BB=bfs(rocks,start,null),best=null;Object.keys(BB.dist).forEach(function(kk){if(!best||BB.dist[kk]>BB.dist[best])best=kk;});goal=best.split(',').map(Number);}
  pos=start.slice();
  head(box,'🦋 החלקת הפרפר','עלי הכותרת מצופים בטל, והפרפר מחליק בקו ישר ולא יכול לעצור באמצע. הוא נעצר רק כשהוא פוגע באבן, בקצה הגינה או בפרח. כוונו אותו אל הפרח הוורוד. נתקעתם? לחצו התחלה מחדש.');
  var info=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:22px;direction:rtl',null,box);
  var gr=el('div','display:grid;grid-template-columns:repeat(6,44px);gap:2px;justify-content:center;direction:ltr;margin:8px auto',null,box),cells=[];
  for(var r=0;r<N;r++){cells.push([]);for(var c=0;c<N;c++)cells[r].push(el('div','width:44px;height:44px;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:24px;line-height:1',null,gr));}
  var pad=el('div','display:grid;grid-template-columns:repeat(3,64px);gap:6px;justify-content:center;direction:ltr;margin:6px auto',null,box);
  [['',-1],['⬆️',0],['',-1],['⬅️',3],['⬇️',1],['➡️',2]].forEach(function(a){if(a[1]<0){el('div','',null,pad);return;}var b=el('button',BT+'width:64px;height:48px;font-size:22px;background:#2f4a6a',a[0],pad);b.onclick=function(){go(a[1]);};});
  var rb=el('button',BT+'display:block;margin:6px auto;width:150px;height:44px;font-size:16px;background:#5a3a1e','התחלה מחדש',box);
  rb.onclick=function(){if(g.won)return;pos=start.slice();moves=0;paint();};
  function go(di){if(g.won)return;var n=slide(rocks,goal,pos,D[di]);if(n[0]===pos[0]&&n[1]===pos[1]){C.sfx('bad');return;}pos=n;moves++;C.sfx('chat');paint();
    if(pos[0]===goal[0]&&pos[1]===goal[1])g.tm.push(setTimeout(function(){g.win('הפרפר נחת על הפרח ואסף טל לכל הדרך. הדבורים מוחות דמעה קטנה.');},400));}
  function paint(){for(var r=0;r<N;r++)for(var c=0;c<N;c++){var e=cells[r][c],isG=goal[0]===r&&goal[1]===c,isP=pos[0]===r&&pos[1]===c;e.style.background=rocks[r][c]?'#59606a':((r+c)%2?'#3a6a4a':'#42784f');e.textContent=isP?'🦋':rocks[r][c]?'🪨':isG?'🌸':'';}
    info.textContent='החלקות: '+moves;}
  paint();
  g.solve=function(){var B=bfs(rocks,start,goal),k=goal.join(),seq=[];while(k!==start.join()){var p=B.pr[k];seq.unshift(p[1]);k=p[0].join();}
    pos=start.slice();seq.forEach(function(di){pos=slide(rocks,goal,pos,D[di]);});moves=seq.length;paint();g.win('הפרפר הגיע לפרח.');};
});

/* 3. g_orchard: גרמופון עם דוושת קפיץ על כן עץ. בלחיצה התקליט מסתובב, הפעמון רוטט ותווים מתנגנים ועולים */
(function(){
  var X=35.7,Z=6.2,g=G(X,0,Z,1.3),k0=-9,wd=M(0x6a3a1e,.75),br=M(0xd0a840,.3,.85),bk=M(0x151515,.4,.2);
  Cy(g,.2,.05,wd,0,.025,0);Cy(g,.05,.55,wd,0,.3,0);Cy(g,.2,.04,wd,0,.58,0);
  Bx(g,.4,.18,.34,wd,0,.69,0);Bx(g,.42,.02,.36,M(0x8a5a30,.7),0,.79,0);
  var dk=Cy(g,.15,.012,bk,0,.8,0);El(dk,.4,.5,.4,M(0xc03020,.6),0,.6,0).scale.y=.5;
  var arm=new T.Group();arm.position.set(.16,.82,-.1);g.add(arm);Bx(arm,.015,.015,.2,br,-.03,0,.08).rotation.y=.3;
  var hn=new T.Group();hn.position.set(-.1,.78,-.08);g.add(hn);var pp=Cy(hn,.012,.3,br,0,.15,0);pp.rotation.z=-.6;
  var cn=new T.Mesh(new T.CylinderGeometry(.19,.03,.36,14,1,true),new T.MeshStandardMaterial({color:0xd0a840,roughness:.3,metalness:.85,side:2}));cn.position.set(-.12,.33,0);cn.rotation.z=1.0;hn.add(cn);
  Cy(g,.006,.18,br,.22,.88,.14).rotation.z=PI/2.4;
  var nt=C.canvasTex(64,64,function(c,w,h){c.fillStyle='#ffe9a0';c.font='bold 52px serif';c.textAlign='center';c.textBaseline='middle';c.fillText('♪',32,34);});
  var nm=new T.SpriteMaterial({map:nt,transparent:true,depthWrite:false}),ns=[];
  for(var i=0;i<3;i++){var sp=new T.Sprite(nm);sp.scale.set(.2,.2,.2);sp.visible=false;g.add(sp);ns.push(sp);}
  C.items.g106_gramophone=function(){k0=gt;C.sfx('chat');C.toast('🎶 הגרמופון מנגן לחן ישן על קצה הפרדס. התקליט מסתובב, הפעמון רוטט, והסנאים מנענעים ראש בקצב.');[392,494,587,494,659].forEach(function(f,i){tone(f,.28,'triangle',.03,i*.3);});};
  hit('g106_gramophone',X,.8,Z,.7);
  anim(X,Z,function(t){var u=t-k0,q=u>=0&&u<4.5;dk.rotation.y=q?u*5*(u<4?1:Math.max(0,1-(u-4)*2)):dk.rotation.y;hn.rotation.y=q?Math.sin(u*22)*.02:0;arm.rotation.y=q?Math.sin(u*.9)*.05:0;
    for(var i=0;i<3;i++){var sp=ns[i],w=u-i*.8;if(q&&w>0&&w<2.4){sp.visible=true;var f=w/2.4;sp.position.set(-.2+Math.sin(w*2+i*2)*.2-f*.2,.95+f*1.1,-.1+i*.08);sp.material.opacity=1;}else sp.visible=false;}});
  F106('gramophone','g_orchard');
})();

/* 4. g_pond: לוטרה שוכבת על אבן שטוחה בגדת האגם. נושמת לאט, מזיזה זנב ואוזן, ובלחיצה מתגלגלת סביב עצמה ומרימה צדף */
(function(){
  var X=41.45,Z=-6.9,g=G(X,0,Z,0),k0=-9,fur=M(0x7a5232,.95),bel=M(0xc8a47a,.95),dk=M(0x2a1a10,.6);
  Cy(g,.38,.07,M(0x8a8a86,.95),0,.035,0);
  var ot=new T.Group();ot.position.set(0,.2,0);g.add(ot);
  var bd=El(ot,.26,.11,.1,fur,0,0,0);El(ot,.2,.06,.07,bel,.02,-.03,.02);
  var hd=new T.Group();hd.position.set(.27,.03,0);ot.add(hd);El(hd,.1,.08,.08,fur,0,0,0);El(hd,.04,.03,.06,bel,.06,-.02,0);El(hd,.015,.012,.012,dk,.1,.0,0);
  El(hd,.012,.012,.012,dk,.05,.04,.04);El(hd,.012,.012,.012,dk,.05,.04,-.04);
  var ea=El(hd,.02,.025,.02,fur,-.02,.075,.05);El(hd,.02,.025,.02,fur,-.02,.075,-.05);
  var tl=new T.Group();tl.position.set(-.24,-.01,0);ot.add(tl);var tb=El(tl,.2,.045,.05,fur,-.16,0,0);
  El(ot,.045,.025,.03,fur,.14,-.08,.08);El(ot,.045,.025,.03,fur,.14,-.08,-.08);El(ot,.045,.025,.03,fur,-.12,-.08,.08);El(ot,.045,.025,.03,fur,-.12,-.08,-.08);
  var sh=El(ot,.05,.03,.05,M(0xf0d8c0,.5),.34,-.07,0);sh.visible=false;
  var rg=new T.Mesh(new T.RingGeometry(.9,1,20),new T.MeshBasicMaterial({color:0xcfefff,transparent:true,opacity:0,side:2,depthWrite:false}));rg.rotation.x=-PI/2;rg.position.set(0,.09,.8);rg.visible=false;g.add(rg);
  C.items.g106_otter=function(){k0=gt;C.sfx('chat');C.toast('🦦 הלוטרה מתגלגלת סביב עצמה, מרימה צדף ומתעלמת מכם בנימוס. מישהו שרק, והיא שוב מתעלמת.');tone(900,.06,'sine',.02);tone(1300,.08,'sine',.02,.12);tone(1100,.1,'sine',.02,.3);};
  hit('g106_otter',X,.4,Z,.6);
  anim(X,Z,function(t){var u=t-k0,q=u>=0&&u<2.4,br=Math.sin(t*1.5);bd.scale.y=.11*(1+br*.06);
    ot.rotation.x=q?Math.min(1,u/1.4)*PI*2:0;if(!q)ot.rotation.x=0;ot.position.y=.2+(q?Math.sin(Math.min(1,u/1.4)*PI)*.18:0);
    tl.rotation.y=Math.sin(t*.9)*.25+(q?Math.sin(u*9)*.5:0);hd.rotation.z=q?0:Math.sin(t*.6)*.12;ea.rotation.z=Math.sin(t*2.1)*.15;
    sh.visible=q&&u>1.2;var w=u-1.2;if(q&&w>0&&w<1.2){rg.visible=true;var sc=.1+w*.5;rg.scale.set(sc,sc,sc);rg.material.opacity=.6*(1-w/1.2);}else rg.visible=false;});
  F106('otter','g_pond');
})();

/* 5. g_green: עגלת ילדים אדומה עם דובי. בלחיצה היא מתגלגלת קדימה ואחורה, הגלגלים מסתובבים, הדובי מקפץ והידית מתנדנדת */
(function(){
  var X=22.4,Z=28.2,g=G(X,0,Z,1.5708),k0=-9,rd=M(0xc83a2a,.5),wd=M(0x6a4a2a,.85),bk=M(0x222222,.8),bn=M(0x9a6a3a,.9);
  var w=new T.Group();g.add(w);
  Bx(w,.4,.03,.7,rd,0,.16,0);Bx(w,.02,.12,.7,rd,.2,.22,0);Bx(w,.02,.12,.7,rd,-.2,.22,0);Bx(w,.4,.12,.02,rd,0,.22,.35);Bx(w,.4,.12,.02,rd,0,.22,-.35);
  var wh=[];[[.22,.22],[-.22,.22],[.22,-.22],[-.22,-.22]].forEach(function(p){var c=Cy(w,.08,.04,bk,p[0],.08,p[1]*1.3);c.rotation.z=PI/2;wh.push(c);Cy(w,.025,.05,M(0xd0d0d0,.4,.6),p[0]*1.02,.08,p[1]*1.3).rotation.z=PI/2;});
  var hp=new T.Group();hp.position.set(0,.18,.34);w.add(hp);var hd=Cy(hp,.012,.7,wd,0,.0,.3);hd.rotation.x=PI/2-.5;Cy(hp,.012,.22,wd,0,.2,.62).rotation.z=PI/2;
  var bear=new T.Group();bear.position.set(0,.3,-.02);w.add(bear);
  El(bear,.1,.11,.09,bn,0,0,0);El(bear,.075,.075,.075,bn,0,.15,0);El(bear,.03,.03,.03,bn,.06,.21,0);El(bear,.03,.03,.03,bn,-.06,.21,0);El(bear,.03,.025,.025,M(0xd8b88a,.9),0,.14,.07);
  El(bear,.035,.05,.035,bn,.1,.02,.05);El(bear,.035,.05,.035,bn,-.1,.02,.05);
  C.items.g106_wagon=function(){k0=gt;C.sfx('chat');C.toast('🛺 העגלה האדומה מתגלגלת קדימה ואחורה בחריקה קלה. הדובי מחזיק חזק ולא מוכן לרדת.');tone(220,.1,'square',.012);tone(260,.1,'square',.012,.25);tone(220,.1,'square',.012,.5);};
  hit('g106_wagon',X,.3,Z,.7);
  anim(X,Z,function(t){var u=t-k0,q=u>=0&&u<3,f=q?Math.sin(u/3*PI*2)*.28*Math.min(1,(3-u)):0;w.position.z=f;wh.forEach(function(c){c.rotation.x=f/.08;});
    bear.position.y=.3+(q?Math.abs(Math.sin(u*7))*.025:0);bear.rotation.z=q?Math.sin(u*7)*.05:0;hp.rotation.y=q?Math.sin(u*5)*.1:0;});
  F106('wagon','g_green');
})();
}catch(e){console.warn('r106_garden',e);}
});
