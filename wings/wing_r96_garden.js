/* wing_r96_garden: ריצה 96 - הגן. 2 משחקים (g_pond אבני הליכה, g_rose גדרות ורדים; 50/50, CASTLE.r96force) + 4 עצמים. */
addWing('r96_garden', function(C){
try{
var T=C.THREE,PI=Math.PI,inG=false,hits=[],gt=0;
var grp=new T.Group();grp.visible=false;C.scene.add(grp);grp.userData.r96=1;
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
var BT='border-radius:14px;border:2px solid rgba(255,255,255,.3);color:#fff;cursor:pointer;touch-action:manipulation;padding:0;';
function F74(key,room){C.feat=C.feat||{};C.feat['garden_r96_'+key]=room;C.feats=C.feats||[];C.feats.push('r96:garden-'+key);}
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}last=g;
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r96force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  nf.roomId=id;nf.isR24=true;nf.isR96=true;C.r96games=C.r96games||{};C.r96games[id]=nf;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=nf;F74('game_'+key,id);
}

/* משחק 1. g_pond: "אבני הליכה" - נתיב המילטוני 4x4. עוברים על כל האבנים פעם אחת, בצעד לאבן סמוכה, ופוגעים במספרים הנתונים בדיוק בצעד שלהם */
variant('g_pond','stepstones',function(box,g){
  var N=4,TOT=16,sol=[],clues={},path=[],vis;
  function rnd(n){return Math.floor(Math.random()*n);}
  var D=[[0,1],[0,-1],[1,0],[-1,0]];
  function build(p,seen){if(p.length===TOT)return true;var l=p[p.length-1],o=D.slice().sort(function(){return Math.random()-.5;});
    for(var i=0;i<4;i++){var r=l[0]+o[i][0],c=l[1]+o[i][1];if(r<0||c<0||r>=N||c>=N||seen[r*N+c])continue;seen[r*N+c]=1;p.push([r,c]);if(build(p,seen))return true;p.pop();seen[r*N+c]=0;}return false;}
  do{sol=[[rnd(N),rnd(N)]];var sn={};sn[sol[0][0]*N+sol[0][1]]=1;}while(!build(sol,sn));
  var picks=[0,TOT-1];while(picks.length<7){var q=rnd(TOT);if(picks.indexOf(q)<0)picks.push(q);}
  picks.forEach(function(i){clues[sol[i][0]*N+sol[i][1]]=i+1;});
  var byStep={};Object.keys(clues).forEach(function(k){byStep[clues[k]]=+k;});
  head(box,'🪨 אבני הליכה','הברווז רוצה לחצות את האגם ולדרוך על כל אבן בדיוק פעם אחת. מתחילים באבן שמסומנת 1, וכל צעד הוא לאבן שנמצאת ישר מעל, מתחת או לצד האבן הנוכחית. המספרים הנתונים מראים באיזה צעד צריך לדרוך על האבן. לחיצה על האבן האחרונה מבטלת את הצעד.');
  var info=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:22px;direction:rtl',null,box);
  var gr=el('div','display:grid;grid-template-columns:repeat(4,62px);gap:5px;justify-content:center;direction:ltr;margin:8px 0',null,box),cells=[];
  for(var r=0;r<N;r++)for(var c=0;c<N;c++)(function(r,c){var b=el('button',BT+'width:62px;height:62px;font-size:22px;line-height:1;border-radius:30px',null,gr);b.onclick=function(){tap(r,c);};cells.push(b);})(r,c);
  var ub=el('button',BT+'display:inline-block;margin:6px 6px;width:120px;height:40px;font-size:16px;background:#2a4a6a','בטל צעד',el('div','text-align:center',null,box));
  ub.onclick=function(){if(g.won||!path.length)return;path.pop();paint();};
  function idx(p){return p[0]*N+p[1];}
  function tap(r,c){if(g.won)return;var k=r*N+c,n=path.length+1;
    if(path.length&&idx(path[path.length-1])===k){path.pop();paint();C.sfx('chat');return;}
    var used=path.some(function(p){return idx(p)===k;}),ok=!used;
    if(ok&&path.length){var l=path[path.length-1];ok=Math.abs(l[0]-r)+Math.abs(l[1]-c)===1;}
    if(ok&&clues[k]&&clues[k]!==n)ok=false;
    if(ok&&byStep[n]!=null&&byStep[n]!==k)ok=false;
    if(!ok){C.sfx('bad');return;}
    path.push([r,c]);C.sfx('chat');paint();
    if(path.length===TOT)g.tm.push(setTimeout(function(){g.win('הברווז חצה את כל האגם בלי להירטב. האבנים קרצו לו.');},400));}
  function paint(){var pos={};path.forEach(function(p,i){pos[idx(p)]=i+1;});
    for(var k=0;k<TOT;k++){var e=cells[k],v=pos[k];e.textContent=v?String(v):clues[k]?String(clues[k]):'';
      var last=path.length&&idx(path[path.length-1])===k;
      e.style.background=last?'#c8962a':v?'#4a7a5a':clues[k]?'#4a4a62':'#3a4a52';e.style.textDecoration=(clues[k]&&!v)?'underline':'none';}
    info.textContent=path.length?('צעד '+path.length+' מתוך '+TOT):'מתחילים באבן שמסומנת 1';}
  paint();
  g.solve=function(){path=sol.map(function(p){return p.slice();});paint();g.win('האגם נחצה.');};
});

/* משחק 2. g_rose: "גדרות ורדים" - ריבוע לטיני 4x4 עם גדרות. בכל שורה ובכל עמודה 1-4 פעם אחת, וסכום הספרות בכל גדר שווה למספר שעליה. פתרון יחיד, נבדק */
variant('g_rose','rose-cages',function(box,g){
  var N=4,sol,cage,cs=[],sums=[],sel=[];
  function rnd(n){return Math.floor(Math.random()*n);}
  function shuf(a){return a.slice().sort(function(){return Math.random()-.5;});}
  function latin(){var s=[];for(var r=0;r<N;r++)s.push([]);
    function f(i){if(i===N*N)return true;var r=Math.floor(i/N),c=i%N;
      var vs=shuf([1,2,3,4]);for(var q=0;q<N;q++){var v=vs[q];
        var okv=true;for(var j=0;j<c;j++)if(s[r][j]===v)okv=false;for(var j=0;j<r;j++)if(s[j][c]===v)okv=false;
        if(okv){s[r][c]=v;if(f(i+1))return true;s[r][c]=0;}}return false;}
    f(0);return s;}
  var all=[];(function(){var s=[];for(var r=0;r<N;r++)s.push([]);
    function f(i){if(i===N*N){all.push(s.map(function(x){return x.slice();}));return;}var r=Math.floor(i/N),c=i%N;
      for(var v=1;v<=N;v++){var ok=true;for(var j=0;j<c;j++)if(s[r][j]===v)ok=false;for(var j=0;j<r;j++)if(s[j][c]===v)ok=false;if(ok){s[r][c]=v;f(i+1);}}s[r][c]=0;}f(0);})();
  function mkCages(){var id=[];for(var i=0;i<N*N;i++)id.push(-1);var n=0,order=shuf([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15]);
    order.forEach(function(st){if(id[st]>=0)return;id[st]=n;var want=1+rnd(3),cur=[st];
      while(cur.length<want){var nb=[];cur.forEach(function(k){var r=Math.floor(k/N),c=k%N;[[r,c+1],[r,c-1],[r+1,c],[r-1,c]].forEach(function(p){if(p[0]>=0&&p[1]>=0&&p[0]<N&&p[1]<N&&id[p[0]*N+p[1]]<0)nb.push(p[0]*N+p[1]);});});
        if(!nb.length)break;var k2=nb[rnd(nb.length)];id[k2]=n;cur.push(k2);}n++;});return id;}
  function count(id,sm){var n=0;for(var a=0;a<all.length&&n<2;a++){var t=sm.map(function(){return 0;});for(var k=0;k<N*N;k++)t[id[k]]+=all[a][Math.floor(k/N)][k%N];if(t.every(function(v,i){return v===sm[i];}))n++;}return n;}
  sol=latin();cage=mkCages();
  function sumsOf(){var m=0;cage.forEach(function(v){if(v+1>m)m=v+1;});var t=[];for(var i=0;i<m;i++)t.push(0);for(var k=0;k<N*N;k++)t[cage[k]]+=sol[Math.floor(k/N)][k%N];return t;}
  sums=sumsOf();
  while(count(cage,sums)>1){var mx=0;cage.forEach(function(v){if(v>mx)mx=v;});var sz={};cage.forEach(function(v){sz[v]=(sz[v]||0)+1;});
    var big=[];for(var k=0;k<N*N;k++)if(sz[cage[k]]>1)big.push(k);if(!big.length)break;cage[big[rnd(big.length)]]=++mx;sums=sumsOf();}
  /* צבעים: חמישה גוונים, צביעה חמדנית כך ששכנות שונות */
  var PAL=['#4a6a3a','#6a4a5a','#3a5a7a','#7a6a30','#5a4a7a','#3a6a64'],cc={};
  for(var i=0;i<sums.length;i++){var bad={};for(var k=0;k<N*N;k++)if(cage[k]===i){var r=Math.floor(k/N),c=k%N;[[r,c+1],[r,c-1],[r+1,c],[r-1,c]].forEach(function(p){if(p[0]>=0&&p[1]>=0&&p[0]<N&&p[1]<N){var o=cage[p[0]*N+p[1]];if(cc[o]!=null)bad[cc[o]]=1;}});}
    var pick=0;while(bad[pick])pick++;cc[i]=pick%PAL.length;}
  for(var r=0;r<N;r++){sel.push([0,0,0,0]);}
  head(box,'🌹 גדרות ורדים','בכל שורה ובכל עמודה צריכות להופיע הספרות 1 עד 4, כל אחת פעם אחת. הגדרות צבועות בצבעים שונים, והמספר הקטן בפינה הוא סכום הספרות שבתוך הגדר. לחיצה על משבצת מחליפה ספרה.');
  var gr=el('div','display:grid;grid-template-columns:repeat(4,64px);gap:4px;justify-content:center;direction:ltr;margin:10px 0',null,box),cells=[],digs=[];
  for(var k=0;k<N*N;k++)(function(k){var r=Math.floor(k/N),c=k%N,b=el('button',BT+'position:relative;width:64px;height:64px;font-size:28px;line-height:1;border-radius:10px;background:'+PAL[cc[cage[k]]],null,gr);
    var first=true;for(var j=0;j<k;j++)if(cage[j]===cage[k])first=false;
    if(first)el('span','position:absolute;top:3px;left:5px;font-size:13px;color:#ffe9b0;font-weight:bold',String(sums[cage[k]]),b);
    var d=el('span','',null,b);digs.push(d);
    b.onclick=function(){if(g.won)return;sel[r][c]=(sel[r][c]+1)%(N+1);paint();C.sfx('chat');chk();};cells.push(b);})(k);
  function wrong(){var b=[];for(var k=0;k<N*N;k++)b.push(0);
    for(var r=0;r<N;r++)for(var c=0;c<N;c++){var v=sel[r][c];if(!v)continue;for(var j=0;j<N;j++){if(j!==c&&sel[r][j]===v)b[r*N+c]=b[r*N+j]=1;if(j!==r&&sel[j][c]===v)b[r*N+c]=b[j*N+c]=1;}}
    var t=sums.map(function(){return 0;}),f=sums.map(function(){return 0;}),sz=sums.map(function(){return 0;});
    for(var k=0;k<N*N;k++){var v=sel[Math.floor(k/N)][k%N];sz[cage[k]]++;if(v){t[cage[k]]+=v;f[cage[k]]++;}}
    for(var k=0;k<N*N;k++){var q=cage[k];if(t[q]>sums[q]||(f[q]===sz[q]&&t[q]!==sums[q]))b[k]=1;}return b;}
  function paint(){var b=wrong();for(var k=0;k<N*N;k++){var v=sel[Math.floor(k/N)][k%N];digs[k].textContent=v?String(v):'';cells[k].style.outline=b[k]?'3px solid #e05a5a':'none';}}
  function ok(){for(var r=0;r<N;r++)for(var c=0;c<N;c++)if(!sel[r][c])return false;return wrong().every(function(x){return !x;});}
  function chk(){if(ok())g.tm.push(setTimeout(function(){g.win('כל הגדרות מחוברות והוורדים פורחים בשורה ישרה. הגנן מחייך.');},400));}
  paint();
  g.solve=function(){for(var r=0;r<N;r++)for(var c=0;c<N;c++)sel[r][c]=sol[r][c];paint();if(ok())g.win('הגדרות מחוברות.');};
});

/* 3. g_rose: סבכה עם גפן מטפסת; בלחיצה הגפן צומחת והפרחים נפתחים */
(function(){
  var X=14.3,Z=-8.95,g=G(X,0,Z,0),wd=M(0xe8e0d0,.9),gn=M(0x3f8a3a,.85),k0=-9,lv=[],fl=[];
  Bx(g,.07,2.2,.07,wd,-.8,1.1,0);Bx(g,.07,2.2,.07,wd,.8,1.1,0);Bx(g,1.7,.07,.07,wd,0,2.2,0);
  for(var i=0;i<4;i++)Bx(g,1.6,.03,.03,wd,0,.5+i*.5,.03);for(var i=0;i<5;i++)Bx(g,.03,2,.03,wd,-.64+i*.32,1.1,.05);
  var pk=M(0xe0508a,.7),yl=M(0xf0d040,.6);
  for(var i=0;i<12;i++){var y=.15+i*.17,x=Math.sin(i*.9)*.45,l=El(g,.1,.045,.07,gn,x,y,.1);l.rotation.z=(i%2?1:-1)*.5;lv.push(l);}
  for(var i=0;i<5;i++){var f=new T.Group();f.position.set(Math.sin(i*1.9)*.5,.45+i*.38,.14);g.add(f);El(f,.08,.08,.04,pk,0,0,0);El(f,.035,.035,.03,yl,0,0,.03);fl.push(f);}
  C.items.g96_trellis=function(){k0=gt;C.sfx('chat');C.toast('🌸 הגפן מטפסת, הפרחים נפתחים אחד אחרי השני. הגנן טוען שהיא מתקדמת מהר יותר ממנו בקריירה.');[660,784,988,1175,1319].forEach(function(f,i){tone(f,.35,'sine',.025,i*.14);});};
  hit('g96_trellis',X,1.2,Z+.2,.9);
  anim(X,Z,function(t){var u=t-k0,q=u>=0&&u<2.2;for(var i=0;i<12;i++){lv[i].scale.set(.1,.045,.07).multiplyScalar(q?1+.5*Math.sin(Math.min(1,Math.max(0,(u-i*.08)/.5))*PI):1);}
    for(var i=0;i<5;i++){var s=q?.6+.8*Math.sin(Math.min(1,Math.max(0,(u-.2-i*.25)/.8))*PI):1;fl[i].scale.setScalar(s);fl[i].rotation.z=Math.sin(t*1.2+i)*.12;}});
  F74('trellis','g_rose');
})();

/* 4. g_green: מעמד שקיות זרעים מסתובב */
(function(){
  var X=14.7,Z=25.4,g=G(X,0,Z,PI/2),wd=M(0x8a6234,.9),k0=-9,v=0,ang=0,rk=new T.Group(),cols=[0xd84a3a,0xe8c030,0x4a9a48,0x3a7ad0,0xd87a28,0x9a4ab0];
  Cy(g,.2,.06,M(0x6a4a2a,.95),0,.03,0);Cy(g,.03,1.6,wd,0,.8,0);rk.position.y=0;g.add(rk);
  for(var t=0;t<3;t++)for(var i=0;i<4;i++){var a=i*PI/2+t*.4,pk=Bx(rk,.17,.22,.02,M(cols[(i+t*2)%6],.7),Math.cos(a)*.17,.65+t*.3,Math.sin(a)*.17);pk.rotation.y=-a+PI/2;
    Bx(rk,.12,.07,.005,M(0xf4f0e0,.8),Math.cos(a)*.17+Math.cos(a)*.012,.67+t*.3,Math.sin(a)*.17+Math.sin(a)*.012).rotation.y=-a+PI/2;}
  Cn(rk,.22,.18,M(0x9a2a2a,.8),0,1.7,0);
  C.items.g96_seeds=function(){v=7;k0=gt;C.sfx('chat');C.toast('🌱 מעמד הזרעים מסתובב. כל שקית מבטיחה יבול מושלם, וככה גם אשתקד.');for(var i=0;i<8;i++)tone(900+i%3*120,.05,'square',.012,i*.12);};
  hit('g96_seeds',X,1,Z,.6);
  var lt=0;anim(X,Z,function(t){var dt=Math.min(.1,t-lt);lt=t;if(v>.02){ang+=v*dt;v*=Math.pow(.5,dt/1.3);rk.rotation.y=ang;}});
  F74('seeds','g_green');
})();

/* 5. g_court: גליל צינור עם התזה וקשת בענן */
(function(){
  var X=15.0,Z=2.2,g=G(X,0,Z,PI),k0=-9,rd=M(0xc03a2a,.6),wt=new T.MeshBasicMaterial({color:0xaee0ff,transparent:true,opacity:.8,depthWrite:false});
  var dr=[],arcs=[],rc=[0xff4a4a,0xffa040,0xf8e050,0x50c860,0x4a90e0,0x8a5ad0];
  Cy(g,.25,.05,M(0x7a7a78,.9),0,.025,0);Cy(g,.04,.9,M(0x7a7a78,.9),0,.5,.0);
  var w=Cy(g,.24,.1,rd,0,.8,0);w.rotation.x=PI/2;var w2=Cy(g,.14,.14,M(0x8a2a22,.8),0,.8,0);w2.rotation.x=PI/2;Bx(g,.05,.4,.05,M(0x7a7a78,.9),.18,.75,.0);
  var nz=Cy(g,.03,.2,M(0xd8b030,.5,.6),-.28,.7,.1);nz.rotation.z=PI/2;
  for(var i=0;i<14;i++){var d=El(g,.025,.025,.025,wt,0,-5,0);d.visible=false;dr.push(d);}
  var gA=new T.Group();gA.position.set(-.3,.7,.1);g.add(gA);gA.visible=false;
  rc.forEach(function(c,i){var a=new T.Mesh(new T.TorusGeometry(1.2+i*.06,.03,5,22,PI),new T.MeshBasicMaterial({color:c,transparent:true,opacity:.0,depthWrite:false}));a.position.set(-1.5,0,.0);gA.add(a);arcs.push(a);});
  C.items.g96_hose=function(){k0=gt;C.sfx('chat');C.toast('🌈 הצינור מתיז והשמש מציצה דרך הטיפות. הגנן אמר "וואו" והחביא מיד את הכתם הרטוב על המכנסיים.');for(var i=0;i<6;i++)tone(1400+i*80,.12,'sine',.012,i*.1);tone(784,.6,'triangle',.025,.5);};
  hit('g96_hose',X,.8,Z,.6);
  anim(X,Z,function(t){var u=t-k0,q=u>=0&&u<3;gA.visible=q;
    for(var i=0;i<14;i++){var d=dr[i];if(!q){d.visible=false;continue;}var p=((u*1.6+i/14)%1);d.visible=true;d.position.set(-.3-p*1.5,.7+p*.9-p*p*1.5*1.0,.1);}
    if(q){var o=Math.sin(Math.min(1,u/3)*PI)*.55;arcs.forEach(function(a){a.material.opacity=o;});}});
  F74('hose','g_court');
})();

/* 6. g_orchard: בית עטלפים על עמוד; בלחיצה עטלף יוצא ומרפרף */
(function(){
  var X=26.0,Z=10.2,g=G(X,0,Z,0),wd=M(0x6a4a2a,.9),k0=-9,bt=new T.Group(),bm=M(0x2a2228,.9),wL,wR;
  Cy(g,.05,2.4,wd,0,1.2,0);Bx(g,.5,.6,.3,M(0x8a5a30,.9),0,2.25,0);Bx(g,.6,.06,.4,M(0x5a3a22,.9),0,2.6,0).rotation.z=.12;Bx(g,.12,.3,.01,M(0x120c10,.95),0,2.15,.155);
  bt.position.set(0,2.15,.2);bt.visible=false;g.add(bt);El(bt,.05,.04,.07,bm,0,0,0);El(bt,.03,.03,.03,bm,0,.02,.07);
  wL=Bx(bt,.22,.01,.1,bm,-.12,0,0);wR=Bx(bt,.22,.01,.1,bm,.12,0,0);
  C.items.g96_batbox=function(){k0=gt;C.sfx('chat');C.toast('🦇 עטלף יוצא מהבית, עושה סיבוב ומחזיר את עצמו פנימה. הוא ביקש שלא יצלמו אותו לפני הקפה של הערב.');tone(3200,.06,'sine',.02);tone(3600,.06,'sine',.02,.18);tone(3000,.06,'sine',.02,.42);};
  hit('g96_batbox',X,2.1,Z+.1,.8);
  anim(X,Z,function(t){var u=t-k0,q=u>=0&&u<3.2;bt.visible=q;if(!q)return;var a=u*2.6;bt.position.set(Math.sin(a)*.9,2.2+Math.sin(u*3)*.25+Math.min(1,u)*.2,.2+(1-Math.cos(a))*.35);
    bt.rotation.y=-Math.cos(a)*.6;var f=Math.sin(u*28)*.7;wL.rotation.z=f;wR.rotation.z=-f;var e=Math.min(1,(3.2-u)*1.5);bt.scale.setScalar(e);});
  F74('batbox','g_orchard');
})();
}catch(e){console.warn('r96_garden',e);}
});
