/* wing_r110_garden: ריצה 110 - הגן. 2 משחקים (g_veg תצפית הדחליל, g_green מסלול הגנן; 50/50, CASTLE.r110force) + 3 עצמים (שק עם עכבר, יונים, ערבה בוכייה) */
addWing('r110_garden', function(C){
try{
var T=C.THREE,PI=Math.PI,inG=false,hits=[],gt=0;
var grp=new T.Group();grp.visible=false;C.scene.add(grp);grp.userData.r110=1;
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
var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
trk.onBeforeRender=function(rd,sc,cam){cp.x=cam.position.x;cp.z=cam.position.z;var on=cam.position.x>12.8&&cam.position.z>-12&&cam.position.z<37;if(on!==inG){inG=on;grp.visible=on;hits.forEach(function(h){h.visible=on;});}};
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function head(box,title,sub){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;text-align:center;margin:4px 0',title,box);el('div','font-size:14px;opacity:.85;text-align:center;margin-bottom:8px;line-height:1.4',sub,box);return el('div','text-align:center;font-size:15px;min-height:22px;margin:6px 0',null,box);}
var BT='border-radius:12px;border:2px solid rgba(255,255,255,.3);color:#fff;cursor:pointer;touch-action:manipulation;padding:0;';
function F110(key,room){C.feat=C.feat||{};C.feat['garden_r110_'+key]=room;C.feats=C.feats||[];C.feats.push('r110:garden-'+key);}
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}last=g;
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r110force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  nf.roomId=id;nf.isR24=true;nf.isR110=true;C.r110games=C.r110games||{};C.r110games[id]=nf;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=nf;F110('game_'+key,id);
}
function shuf(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}

/* משחק 1. g_veg: "תצפית הדחליל" - גורדי שחקים 4x4. בכל משבצת צמח בגובה 1-4, בלי חזרות בשורה ובעמודה; המספרים בשוליים אומרים כמה צמחים רואים מהצד */
variant('g_veg','scarecrow-view',function(box,g){
  var N=4,base=[],sol=[],i,r,c;
  var pr=shuf([0,1,2,3]),pc=shuf([0,1,2,3]),pv=shuf([1,2,3,4]);
  for(r=0;r<N;r++){sol.push([]);for(c=0;c<N;c++)sol[r].push(pv[(pr[r]+pc[c])%N]-0);}
  function vis(a){var m=0,n=0;a.forEach(function(v){if(v>m){m=v;n++;}});return n;}
  var L=[],R=[],U=[],D=[];
  for(r=0;r<N;r++){var row=sol[r];L.push(vis(row));R.push(vis(row.slice().reverse()));}
  for(c=0;c<N;c++){var col=sol.map(function(x){return x[c];});U.push(vis(col));D.push(vis(col.slice().reverse()));}
  var sel=[];for(r=0;r<N;r++){sel.push([0,0,0,0]);}
  head(box,'🧑‍🌾 תצפית הדחליל','בכל משבצת צומח צמח בגובה 1 עד 4, ואותו גובה לא חוזר בשורה או בעמודה. המספר בשוליים אומר כמה צמחים הדחליל רואה כשהוא מביט מאותו צד אל תוך השורה: צמח גבוה מסתיר את הנמוכים שמאחוריו. לוחצים על משבצת כדי להחליף את הגובה.');
  var info=el('div','text-align:center;font-size:14px;color:#ffe9b0;min-height:20px;direction:rtl',null,box);
  var gr=el('div','display:grid;grid-template-columns:repeat(6,46px);gap:3px;justify-content:center;direction:ltr;margin:8px 0',null,box),cells=[];
  function lab(t){return el('div','width:46px;height:46px;display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:bold;color:#ffe9b0',t,gr);}
  lab('');for(c=0;c<N;c++)lab('▼'+U[c]);lab('');
  for(r=0;r<N;r++){lab('►'+L[r]);cells.push([]);for(c=0;c<N;c++)(function(r,c){var b=el('button',BT+'width:46px;height:46px;font-size:22px;font-weight:bold;line-height:1',null,gr);
    b.onclick=function(){if(g.won)return;sel[r][c]=(sel[r][c]+1)%5;C.sfx('chat');paint();chk();};cells[r].push(b);})(r,c);lab('◄'+R[r]);}
  lab('');for(c=0;c<N;c++)lab('▲'+D[c]);lab('');
  var GL=['','🌱','🌿','🌷','🌻'];
  function okAll(){for(r=0;r<N;r++)for(c=0;c<N;c++)if(!sel[r][c])return false;
    for(r=0;r<N;r++){var s={},t={};for(c=0;c<N;c++){s[sel[r][c]]=1;t[sel[c][r]]=1;}if(Object.keys(s).length<N||Object.keys(t).length<N)return false;}
    for(r=0;r<N;r++){var row=sel[r];if(vis(row)!==L[r]||vis(row.slice().reverse())!==R[r])return false;}
    for(c=0;c<N;c++){var col=sel.map(function(x){return x[c];});if(vis(col)!==U[c]||vis(col.slice().reverse())!==D[c])return false;}
    return true;}
  function dup(r,c){var v=sel[r][c];if(!v)return false;for(var k=0;k<N;k++){if(k!==c&&sel[r][k]===v)return true;if(k!==r&&sel[k][c]===v)return true;}return false;}
  function paint(){var n=0;for(r=0;r<N;r++)for(c=0;c<N;c++){var v=sel[r][c],e=cells[r][c];if(v)n++;e.textContent=v?GL[v]+v:'';e.style.background=dup(r,c)?'#7a2a2a':(v?'#3f6a2a':'#2e3a1c');}
    info.textContent='משבצות מלאות: '+n+' מתוך 16';}
  function chk(){if(okAll())g.tm.push(setTimeout(function(){g.win('כל הגבהים מסתדרים מכל הצדדים. הדחליל סופר בקול ולא מפסיק לחייך.');},400));}
  paint();
  g.solve=function(){for(r=0;r<N;r++)for(c=0;c<N;c++)sel[r][c]=sol[r][c];paint();chk();};
});

/* משחק 2. g_green: "מסלול הגנן" - עוברים בכל משבצת פנויה בדיוק פעם, בלי לחזור, מנקודת ההתחלה */
variant('g_green','gardener-path',function(box,g){
  var N=5,path=null,tries=0;
  function gen(){var sr=Math.floor(Math.random()*N),sc=Math.floor(Math.random()*N),L=16+Math.floor(Math.random()*4),vis={},p=[[sr,sc]],cnt=0;vis[sr+','+sc]=1;
    function dfs(){if(p.length>=L)return true;if(++cnt>4000)return false;var h=p[p.length-1],d=shuf([[1,0],[-1,0],[0,1],[0,-1]]);
      for(var i=0;i<4;i++){var y=h[0]+d[i][0],x=h[1]+d[i][1],k=y+','+x;if(y<0||x<0||y>=N||x>=N||vis[k])continue;vis[k]=1;p.push([y,x]);if(dfs())return true;p.pop();delete vis[k];}
      return false;}
    return dfs()?p:null;}
  while(!path&&tries++<50)path=gen();
  if(!path)path=[[0,0],[0,1],[0,2],[0,3],[0,4],[1,4],[1,3],[1,2],[1,1],[1,0],[2,0],[2,1],[2,2],[2,3],[2,4],[3,4]];
  var free={};path.forEach(function(p){free[p[0]+','+p[1]]=1;});var total=path.length;
  var cur=[path[0].slice()];
  head(box,'👨‍🌾 מסלול הגנן','הגנן מתחיל מהמשבצת המסומנת בכובע ורוצה להשקות כל ערוגה ירוקה בדיוק פעם אחת. לוחצים על משבצת שצמודה לסוף המסלול כדי להאריך אותו, ועל המשבצת האחרונה כדי לבטל צעד. האבנים חוסמות.');
  var info=el('div','text-align:center;font-size:14px;color:#ffe9b0;min-height:20px;direction:rtl',null,box);
  var gr=el('div','display:grid;grid-template-columns:repeat(5,56px);gap:4px;justify-content:center;direction:ltr;margin:8px 0',null,box),cells=[];
  for(var r=0;r<N;r++){cells.push([]);for(var c=0;c<N;c++)(function(r,c){var b=el('button',BT+'width:56px;height:56px;font-size:20px;font-weight:bold;line-height:1',null,gr);b.onclick=function(){tap(r,c);};cells[r].push(b);})(r,c);}
  var rs=el('button',BT+'display:block;margin:6px auto;padding:8px 18px;background:#5a3a1a;font-size:15px','התחלה מחדש',box);rs.onclick=function(){if(g.won)return;cur=[path[0].slice()];paint();};
  function idx(r,c){for(var i=0;i<cur.length;i++)if(cur[i][0]===r&&cur[i][1]===c)return i;return -1;}
  function tap(r,c){if(g.won)return;var h=cur[cur.length-1],k=idx(r,c);
    if(k>=0){if(k===cur.length-1&&cur.length>1){cur.pop();C.sfx('chat');paint();}else C.sfx('bad');return;}
    if(!free[r+','+c]||Math.abs(h[0]-r)+Math.abs(h[1]-c)!==1){C.sfx('bad');return;}
    cur.push([r,c]);C.sfx('chat');paint();
    if(cur.length===total)g.tm.push(setTimeout(function(){g.win('כל הערוגות הושקו, ואף אחת לא פעמיים. הגנן מנגב את המצח ומסמן וי.');},400));}
  function paint(){for(var r=0;r<N;r++)for(var c=0;c<N;c++){var e=cells[r][c],k=idx(r,c),f=free[r+','+c];
    e.textContent=!f?'🪨':(k>=0?(k===cur.length-1?'💧':String(k+1)):(r===path[0][0]&&c===path[0][1]?'🧢':'🌱'));
    if(!f&&false){}
    if(r===path[0][0]&&c===path[0][1]&&k>=0&&k<cur.length-1)e.textContent='🧢';
    e.style.background=!f?'#3a3a36':(k>=0?'#2a6a8a':'#3f6a2a');e.style.opacity=f?'1':'.8';}
    info.textContent='הושקו '+cur.length+' מתוך '+total;}
  paint();
  g.solve=function(){cur=path.map(function(p){return p.slice();});paint();g.win('המסלול הושלם.');};
});

/* 1. g_veg: שק תפוחי אדמה עם עכבר שמציץ; בלחיצה מתחבא ומצייץ */
(function(){
  var X=27.3,Z=-4.0,g=G(X,0,Z,.4),k0=-9,sk=M(0xb89a68,.95),mo=M(0x9a9a9a,.9),pk=M(0xe8a8a8,.8);
  var s1=El(g,.24,.3,.2,sk,0,.28,0);Cy(g,.17,.05,M(0x7a5a30,.9),0,.55,0);
  Bx(g,.5,.02,.03,M(0x8a2a2a,.9),0,.35,.19);
  var ms=new T.Group();ms.position.set(0,.5,.02);g.add(ms);
  El(ms,.06,.055,.07,mo,0,0,0);El(ms,.025,.025,.025,pk,0,-.01,.07);
  var e1=El(ms,.03,.03,.01,pk,-.05,.05,-.01),e2=El(ms,.03,.03,.01,pk,.05,.05,-.01);
  [-1,1].forEach(function(s){El(ms,.008,.008,.008,M(0x111111,.3),s*.025,.02,.055);});
  C.items.g110_sackmouse=function(){k0=gt;C.sfx('chat');C.toast('🐭 העכבר צוללת לתוך השק ומצייץ משם. הוא טוען שזה לא הוא שאכל את תפוחי האדמה, כמובן.');tone(1500,.06,'square',.025);tone(1800,.06,'square',.025,.09);};
  hit('g110_sackmouse',X,.5,Z,.5);
  anim(X,Z,function(t){var u=t-k0,q=u>=0&&u<2.2,ph=(t%7)/7,up=q?(u<.3?1-u/.3:u>1.8?(u-1.8)/.4:0):(ph>.55&&ph<.8?Math.sin((ph-.55)/.25*PI):.15);
    ms.position.y=.4+up*.13;ms.rotation.y=q?0:Math.sin(t*.8)*.5*(up>.5?1:0);e1.rotation.z=Math.sin(t*3)*.1*up;e2.rotation.z=-Math.sin(t*3)*.1*up;});
  F110('sackmouse','g_veg');
})();

/* 2. g_court: ארבע יונים מנקרות חיטה על האבנים; בלחיצה מתעופפות וחוזרות */
(function(){
  var X=19.3,Z=3.3,g=G(X,0,Z,0),k0=-9,gy=M(0x8a8f98,.9),nk=M(0x4a6a8a,.6),bk=M(0xd0a060,.7),gr=M(0xd8c070,.9);
  var P=[[-.35,-.1,.4],[.1,.25,-.8],[.4,-.2,2.2],[-.05,.4,3.5]].map(function(a,i){var b=new T.Group();b.position.set(a[0],0,a[1]);b.rotation.y=a[2];g.add(b);
    var body=new T.Group();b.add(body);El(body,.06,.055,.1,gy,0,.12,0);El(body,.04,.04,.04,nk,0,.19,.07);Cn(body,.01,.04,bk,0,.19,.12).rotation.x=PI/2;
    El(body,.035,.03,.06,gy,0,.12,-.11);var w1=El(body,.015,.04,.08,gy,-.06,.14,0),w2=El(body,.015,.04,.08,gy,.06,.14,0);
    Cy(b,.008,.08,bk,-.02,.04,0);Cy(b,.008,.08,bk,.02,.04,0);return {b:b,body:body,w1:w1,w2:w2,x:a[0],z:a[1],ph:i*1.7};});
  for(var i=0;i<7;i++)El(g,.012,.008,.012,gr,Math.cos(i*2.1)*.35,.01,Math.sin(i*2.1)*.35);
  C.items.g110_pigeons=function(){k0=gt;C.sfx('chat');C.toast('🕊️ היונים מתפזרות בקול מחיאות כנפיים, מסתובבות באוויר וחוזרות לנקר. החיטה, בינתיים, ממשיכה להיעלם.');tone(300,.08,'triangle',.03);tone(380,.08,'triangle',.03,.1);tone(320,.08,'triangle',.03,.2);};
  hit('g110_pigeons',X,.2,Z,.7);
  anim(X,Z,function(t){var u=t-k0,q=u>=0&&u<3;
    P.forEach(function(p,i){var pk=Math.max(0,Math.sin(t*3+p.ph))>.6;p.body.rotation.x=q?0:(pk?.5:0);
      if(q){var a=u/3,fl=Math.sin(a*PI);p.b.position.y=fl*1.3+Math.sin(u*14+i)*.04;p.b.position.x=p.x+Math.cos(i*1.6)*fl*.8;p.b.position.z=p.z+Math.sin(i*1.6)*fl*.8;p.w1.rotation.z=-Math.sin(u*28)*.9;p.w2.rotation.z=Math.sin(u*28)*.9;}
      else{p.b.position.y=0;p.b.position.x=p.x;p.b.position.z=p.z;p.w1.rotation.z=p.w2.rotation.z=0;}});});
  F110('pigeons','g_court');
})();

/* 3. g_pond: ערבה בוכייה, הענפים מתנדנדים ברוח; בלחיצה מגיעה משב חזק */
(function(){
  var X=41.4,Z=-8.9,g=G(X,0,Z,0),k0=-9,tr=M(0x5a4a38,.95),lf=M(0x7aa84a,.8),lf2=M(0x8ab85a,.8);
  Cy(g,.1,1.3,tr,0,.65,0);Cy(g,.07,.4,tr,.05,1.4,0);
  El(g,.6,.28,.6,lf,0,1.65,0);
  var fr=[];for(var i=0;i<12;i++){var a=i/12*PI*2,r=.42+(i%2)*.08,pv=new T.Group();pv.position.set(Math.cos(a)*r,1.65,Math.sin(a)*r);g.add(pv);
    var m=Bx(pv,.045,.8+(i%3)*.12,.02,i%2?lf:lf2,0,-.4-(i%3)*.06,0);m.rotation.y=-a;fr.push(pv);pv.userData.a=a;}
  C.items.g110_willow=function(){k0=gt;C.sfx('chat');C.toast('🌳 משב רוח עובר בערבה וכל הענפים מתנופפים לצד אחד. מי שעומד מתחתיה מקבל קצת גשם של עלים, בלי להזמין.');tone(220,.5,'sine',.02);tone(260,.5,'sine',.02,.2);};
  hit('g110_willow',X,1,Z,.7);
  anim(X,Z,function(t){var u=t-k0,gu=u>=0&&u<3?Math.sin(u/3*PI)*.6:0;
    fr.forEach(function(p,i){var a=p.userData.a;p.rotation.z=Math.sin(t*.9+i)*.05+gu*Math.cos(a)*.5;p.rotation.x=Math.cos(t*.7+i*1.3)*.05+gu*Math.sin(a)*.5;});});
  F110('willow','g_pond');
})();

/* 6. תיקון: חנוכיית העציצים של ריצה 104 (g_veg) עמדה בדיוק על הדחליל של ריצה 40, והעמוד שלו בלט מתוך הקרש. הועברה לשולי הערוגה הצפון-מזרחית (גם אזור הלחיצה). */
(function(){
  var NX=32.2,NZ=-6.3,fixDone=false,tries=0;
  function tryFix(){var done=false;
    C.scene.children.forEach(function(r4){if(!(r4.userData&&r4.userData.r104))return;
      r4.children.forEach(function(o){if(o.isGroup&&Math.abs(o.position.x-29.8)<.02&&Math.abs(o.position.z+2.4)<.02){o.position.set(NX,0,NZ);o.rotation.y=0;o.updateMatrix();o.updateMatrixWorld(true);done=true;}});});
    if(done)C.scene.traverse(function(o){if(o.userData&&o.userData.item==='g104_hanukkiah'){o.position.x=NX;o.position.z=NZ;o.updateMatrix();o.updateMatrixWorld(true);}});
    return done;}
  var prev=trk.onBeforeRender;
  trk.onBeforeRender=function(rd,sc,cam){prev(rd,sc,cam);if(!fixDone&&++tries<900){fixDone=tryFix();}};
  F110('fix-hanukkiah-scarecrow','g_veg');
})();
}catch(e){console.warn('r110_garden',e);}
});
