/* wing_r101_garden: ריצה 74 - הגן. 2 משחקים (g_green גן הבינארי, g_stable יתרון הסוסים; 50/50, CASTLE.r101force) + 4 עצמים. */
addWing('r101_garden', function(C){
try{
var T=C.THREE,PI=Math.PI,inG=false,hits=[],gt=0;
var grp=new T.Group();grp.visible=false;C.scene.add(grp);grp.userData.r101=1;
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
function F74(key,room){C.feat=C.feat||{};C.feat['garden_r101_'+key]=room;C.feats=C.feats||[];C.feats.push('r101:garden-'+key);}
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}last=g;
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r101force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  nf.roomId=id;nf.isR24=true;nf.isR101=true;C.r101games=C.r101games||{};C.r101games[id]=nf;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=nf;F74('game_'+key,id);
}





/* משחק 1. g_green: "גן הבינארי" - טקוזו 6x6: שתילים ופרחים. לא שלושה זהים ברצף, ובכל שורה ועמודה שלושה מכל סוג */
variant('g_green','binary-garden',function(box,g){
  var N=6,sol,fix,sel;
  function rnd(n){return Math.floor(Math.random()*n);}
  function okAt(m,r,c,v){
    if(c>=2&&m[r][c-1]===v&&m[r][c-2]===v)return false;
    if(r>=2&&m[r-1][c]===v&&m[r-2][c]===v)return false;
    var a=0,b=0;for(var i=0;i<c;i++)if(m[r][i]===v)a++;for(var j=0;j<r;j++)if(m[j][c]===v)b++;
    return a<3&&b<3;}
  function fill(m,k){if(k===N*N)return true;var r=Math.floor(k/N),c=k%N,o=Math.random()<.5?[0,1]:[1,0];
    for(var i=0;i<2;i++){if(okAt(m,r,c,o[i])){m[r][c]=o[i];if(fill(m,k+1))return true;m[r][c]=-1;}}return false;}
  function gen(){for(;;){sol=[];for(var r=0;r<N;r++)sol.push([-1,-1,-1,-1,-1,-1]);if(fill(sol,0))break;}
    fix=[];sel=[];for(var r=0;r<N;r++){fix.push([0,0,0,0,0,0]);sel.push([-1,-1,-1,-1,-1,-1]);}
    var n=0;while(n<15){var r=rnd(N),c=rnd(N);if(!fix[r][c]){fix[r][c]=1;sel[r][c]=sol[r][c];n++;}}}
  gen();
  head(box,'🌱 גן הבינארי','ערוגה של שישה על שישה, ובה שתילים 🌱 ופרחים 🌸. בכל שורה ובכל עמודה בדיוק שלושה שתילים ושלושה פרחים, ואסור שלושה זהים ברצף. הריבועים הכהים כבר נטועים. לחיצה: שתיל, לחיצה נוספת: פרח, ועוד אחת: ריק.');
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:22px;direction:rtl',null,box);
  var gr=el('div','display:grid;grid-template-columns:repeat(6,40px);gap:3px;justify-content:center;direction:ltr;margin:8px 0',null,box),cells=[];
  for(var r=0;r<N;r++){cells.push([]);for(var c=0;c<N;c++)(function(r,c){var b=el('button',BT+'width:40px;height:40px;min-height:40px;min-width:40px;font-size:22px;background:#3d6a30',null,gr);
    b.onclick=function(){if(g.won||fix[r][c])return;sel[r][c]=sel[r][c]>=1?-1:sel[r][c]+1;paint();C.sfx('chat');chk();};cells[r].push(b);})(r,c);}
  function bad(){var e=false;
    for(var r=0;r<N;r++){var a=0,b=0,a2=0,b2=0;for(var c=0;c<N;c++){var v=sel[r][c],w=sel[c][r];if(v===0)a++;if(v===1)b++;if(w===0)a2++;if(w===1)b2++;
      if(c>=2){if(v>=0&&v===sel[r][c-1]&&v===sel[r][c-2])e=true;if(w>=0&&w===sel[c-1][r]&&w===sel[c-2][r])e=true;}}
      if(a>3||b>3||a2>3||b2>3)e=true;}return e;}
  function full(){for(var r=0;r<N;r++)for(var c=0;c<N;c++)if(sel[r][c]<0)return false;return true;}
  function paint(){for(var r=0;r<N;r++)for(var c=0;c<N;c++){var v=sel[r][c],b=cells[r][c];b.textContent=v===0?'🌱':v===1?'🌸':'';b.style.background=fix[r][c]?'#223a1a':'#3d6a30';}
    st.textContent=bad()?'משהו צפוף מדי בערוגה. בדקו שלושה ברצף או יותר משלושה מסוג אחד.':'';}
  function chk(){if(full()&&!bad())g.tm.push(setTimeout(function(){g.win('הערוגה מאוזנת: שתילים ופרחים בסדר מופתי. הגנן מהנהן בגאווה.');},400));}
  paint();
  g.solve=function(){for(var r=0;r<N;r++)for(var c=0;c<N;c++)sel[r][c]=sol[r][c];paint();if(full()&&!bad())g.win('הערוגה במקומה.');};
});

/* משחק 2. g_stable: "יתרון הסוסים" - פוטושיקי 4x4: סוסים בגבהים 1 עד 4, כל גובה פעם אחת בכל שורה ועמודה, וסימני גדול/קטן בין שכנים */
variant('g_stable','horse-heights',function(box,g){
  var N=4,sol,fix,sel,hs=[],vs=[];
  function rnd(n){return Math.floor(Math.random()*n);}
  function shuf(a){for(var i=a.length-1;i>0;i--){var j=rnd(i+1),t=a[i];a[i]=a[j];a[j]=t;}return a;}
  function gen(){var pr=shuf([0,1,2,3]),pc=shuf([0,1,2,3]);sol=[];
    for(var r=0;r<N;r++){sol.push([]);for(var c=0;c<N;c++)sol[r].push(((pr[r]+pc[c])%N)+1);}
    fix=[];sel=[];for(var r=0;r<N;r++){fix.push([0,0,0,0]);sel.push([0,0,0,0]);}
    var n=0;while(n<3){var r=rnd(N),c=rnd(N);if(!fix[r][c]){fix[r][c]=1;sel[r][c]=sol[r][c];n++;}}
    hs=[];vs=[];for(var r=0;r<N;r++){hs.push([0,0,0]);vs.push([0,0,0,0]);}
    var k=0;while(k<8){var r=rnd(N),c=rnd(N);if(Math.random()<.5){if(c<N-1&&!hs[r][c]){hs[r][c]=1;k++;}}else{if(r<N-1&&!vs[r][c]){vs[r][c]=1;k++;}}}}
  gen();
  head(box,'🐴 יתרון הסוסים','בדוכנים ארבע שורות וארבע עמודות, וסוסים בארבעה גבהים, מ-1 (הנמוך) עד 4 (הגבוה). כל גובה מופיע פעם אחת בכל שורה ובכל עמודה. הסימנים בין הדוכנים מראים מי גבוה יותר מהשכן שלו, והפה של הסימן פונה אל הגבוה. הדוכנים הכהים כבר מאוישים. לחיצה מעלה את הגובה.');
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:22px;direction:rtl',null,box);
  var gr=el('div','display:grid;grid-template-columns:repeat(7,38px);grid-auto-rows:38px;gap:2px;justify-content:center;direction:ltr;margin:8px 0;align-items:center',null,box),cells=[],sg=[];
  for(var r=0;r<7;r++)for(var c=0;c<7;c++){var rr=r/2,cc=c/2;
    if(r%2===0&&c%2===0){(function(r,c){var b=el('button',BT+'width:38px;height:38px;min-height:38px;min-width:38px;font-size:20px;background:#6a4a2a',null,gr);
      b.onclick=function(){if(g.won||fix[r][c])return;sel[r][c]=(sel[r][c]+1)%5;paint();C.sfx('chat');chk();};cells[r*N+c]=b;})(rr,cc);}
    else if(r%2===0&&hs[rr][Math.floor(cc)]){var d=el('div','text-align:center;font-size:20px;color:#ffe9b0;font-weight:bold',null,gr);sg.push({e:d,h:1,r:rr,c:Math.floor(cc)});}
    else if(c%2===0&&vs[Math.floor(rr)][cc]){var d=el('div','text-align:center;font-size:20px;color:#ffe9b0;font-weight:bold',null,gr);sg.push({e:d,h:0,r:Math.floor(rr),c:cc});}
    else el('div','',null,gr);}
  function bad(){for(var i=0;i<N;i++){var a=[0,0,0,0,0],b=[0,0,0,0,0];for(var j=0;j<N;j++){if(sel[i][j]&&++a[sel[i][j]]>1)return true;if(sel[j][i]&&++b[sel[j][i]]>1)return true;}}
    for(var k=0;k<sg.length;k++){var s=sg[k],a=sel[s.r][s.c],b=s.h?sel[s.r][s.c+1]:sel[s.r+1][s.c];if(a&&b&&((a>b)!==(sol[s.r][s.c]>(s.h?sol[s.r][s.c+1]:sol[s.r+1][s.c]))))return true;}return false;}
  function full(){for(var r=0;r<N;r++)for(var c=0;c<N;c++)if(!sel[r][c])return false;return true;}
  function paint(){for(var r=0;r<N;r++)for(var c=0;c<N;c++){var b=cells[r*N+c],v=sel[r][c];b.textContent=v?v:'';b.style.background=fix[r][c]?'#3a2814':'#6a4a2a';}
    for(var k=0;k<sg.length;k++){var s=sg[k],a=sol[s.r][s.c],b=s.h?sol[s.r][s.c+1]:sol[s.r+1][s.c];s.e.textContent=s.h?(a>b?'>':'<'):(a>b?'∨':'∧');}
    st.textContent=bad()?'יש סוס שלא במקומו: גובה כפול או סימן שלא מסתדר.':'';}
  function chk(){if(full()&&!bad())g.tm.push(setTimeout(function(){g.win('כל הסוסים עומדים לפי הגובה והסימנים מסתדרים. הסייס מסדר להם את הרעמה.');},400));}
  paint();
  g.solve=function(){for(var r=0;r<N;r++)for(var c=0;c<N;c++)sel[r][c]=sol[r][c];paint();if(full()&&!bad())g.win('הדוכנים מסודרים.');};
});

/* 3. g_green: מזלף פח ירוק; בלחיצה מתכופף ומזליף טיפות, ושלולית קטנה מתרחבת */
(function(){
  var X=20.9,Z=18.0,g=G(X,0,Z,.5),gm=M(0x3f7a52,.45,.45),dk=M(0x2a5a3a,.5,.4),wt=new T.MeshBasicMaterial({color:0x9fd0f0,transparent:true,opacity:.75,depthWrite:false}),k0=-9,dr=[];
  var pv=new T.Group();pv.position.set(0,.02,0);g.add(pv);
  Cy(pv,.13,.26,gm,0,.14,0);Cy(pv,.135,.02,dk,0,.02,0);Cy(pv,.135,.02,dk,0,.27,0);
  var sp=Cy(pv,.018,.34,gm,.2,.27,0);sp.rotation.z=-.9;
  var hd=Cn(pv,.06,.08,dk,.34,.4,0);hd.rotation.z=-PI/2-.35;
  var hl=new T.Mesh(new T.TorusGeometry(.1,.012,6,12,PI),dk);hl.position.set(-.13,.27,0);hl.rotation.z=-PI/2;pv.add(hl);
  var pd=new T.Mesh(new T.CircleGeometry(1,16),new T.MeshStandardMaterial({color:0x3a3a30,roughness:.15,transparent:true,opacity:.6,depthWrite:false}));pd.rotation.x=-PI/2;pd.position.set(.5,.012,0);g.add(pd);pd.visible=false;
  var DG=new T.SphereGeometry(1,5,4);
  for(var i=0;i<6;i++){var d=new T.Mesh(DG,wt);d.scale.setScalar(.012);d.visible=false;g.add(d);dr.push(d);}
  C.items.g101_wcan=function(){k0=gt+3.2;C.sfx('chat');C.toast('🚿 המזלף נוטה ושופך מים על העפר היבש. בדרך כלל הוא מעדיף להזיל דמעה על הצמחים שמחוץ לחממה.');tone(700,.35,'sine',.015);tone(820,.3,'sine',.015,.2);};
  hit('g101_wcan',X,.3,Z,.5);
  anim(X,Z,function(t){var q=Math.max(0,(k0-t)/3.2),e=q>0?Math.min(1,(3.2-q)*3,q*3):0;pv.rotation.z=-.7*e;
    pd.visible=q>0||k0-t>-5;var pu=Math.min(1,Math.max(0,(t-k0+3.2)/6));pd.scale.setScalar(.04+.2*pu*(q>0?1:Math.max(0,1-(t-k0)/5)));
    for(var i=0;i<6;i++){var d=dr[i];if(e<.5){d.visible=false;continue;}d.visible=true;var u=((t*1.6+i/6)%1);d.position.set(.46+u*.1,.44-u*u*.43,0);}});
  F74('wcan','g_green');
})();

/* 4. g_veg: כרוב עם חרגול ירוק; בלחיצה קופץ קדימה וחוזר, מצרצר */
(function(){
  var X=29.1,Z=-1.1,g=G(X,0,Z,-.4),cb=M(0x5f9a4a,.85),cl=M(0x8ab864,.85),gr=M(0x9ac43a,.7),dk=M(0x2a3a14,.8),k0=-9;
  El(g,.17,.15,.17,cb,0,.15,0);El(g,.22,.1,.22,cl,0,.12,0);El(g,.28,.05,.28,cb,0,.06,0);
  [0,1.26,2.5,3.8,5.0].forEach(function(a){var l=El(g,.15,.015,.1,cl,Math.cos(a)*.24,.1,Math.sin(a)*.24);l.rotation.set(0,-a,.25);});
  var hp=new T.Group();hp.position.set(.08,.31,.04);g.add(hp);
  El(hp,.07,.022,.022,gr,0,0,0);El(hp,.022,.022,.022,gr,.075,.012,0);
  El(hp,.015,.015,.015,dk,.092,.018,.012);El(hp,.015,.015,.015,dk,.092,.018,-.012);
  var l1=Cy(hp,.005,.1,gr,-.04,.012,.02),l2=Cy(hp,.005,.1,gr,-.04,.012,-.02);l1.rotation.set(1.3,0,.9);l2.rotation.set(-1.3,0,.9);
  Cy(hp,.002,.09,dk,.1,.05,.01).rotation.z=-.9;Cy(hp,.002,.09,dk,.1,.05,-.01).rotation.z=-.9;
  C.items.g101_hopper=function(){k0=gt+2;C.sfx('chat');C.toast('🦗 החרגול קופץ מהכרוב, מביט סביב ומחזיר את עצמו. הוא טוען שנולד לטפס, ולא לשמש כקישוט ארוחה.');tone(3200,.05,'square',.012);tone(3300,.05,'square',.012,.09);tone(3200,.05,'square',.012,.18);};
  hit('g101_hopper',X,.3,Z,.45);
  anim(X,Z,function(t){var s=k0-t,u=s>0?2-s:9;hp.position.set(.08,.31,.04);hp.rotation.z=0;
    if(u>=0&&u<2){var p=u<.6?Math.sin(u/.6*PI):u>1.1&&u<1.7?Math.sin((u-1.1)/.6*PI):0;
      hp.position.x=.08+.5*(u<.6?u/.6:u<1.1?1:u<1.7?1-(u-1.1)/.6:0);hp.position.y=.31+.18*p;hp.rotation.z=.4*p;}
    else hp.rotation.z=Math.sin(t*3)*.01;});
  F74('hopper','g_veg');
})();

/* 5. g_stable: עמוד עץ עם פרסה תלויה על מסמר; בלחיצה מתנדנדת ומצלצלת */
(function(){
  var X=36.5,Z=27.3,g=G(X,0,Z,-PI/2),wd=M(0x6a4a2a,.9),ir=M(0x3a3c40,.45,.8),k0=-9;
  Cy(g,.08,.04,M(0x8a8a86,.95),0,.02,0);Bx(g,.1,1.4,.1,wd,0,.72,0);Bx(g,.5,.07,.08,wd,.2,1.3,0);
  var pv=new T.Group();pv.position.set(.35,1.28,.045);g.add(pv);
  Cy(g,.006,.07,ir,.35,1.28,.07).rotation.x=PI/2;
  var sh=new T.Mesh(new T.TorusGeometry(.09,.017,6,14,PI*1.55),ir);sh.rotation.z=-PI/2-PI*.775;sh.position.y=-.1;pv.add(sh);
  C.items.g101_shoe=function(){k0=gt;C.sfx('chat');C.toast('🧲 הפרסה מתנדנדת וצולצלת על המסמר. מי שתלה אותה הפוך מבטיח לכם מזל, ומי שתלה אותה ישר מבטיח לכם לעבוד על הכיוון.');tone(1900,.5,'triangle',.03);tone(2400,.3,'triangle',.02,.12);};
  hit('g101_shoe',X,1.2,Z+.35,.45);
  anim(X,Z,function(t){var s=t-k0;pv.rotation.z=s>0&&s<5?.5*Math.exp(-s*.9)*Math.sin(s*7.5):0;});
  F74('shoe','g_stable');
})();

/* 6. g_rose: מלון חרקים מעץ עם צינורות במבוק; בלחיצה דבורת בר יוצאת וחוזרת */
(function(){
  var X=16.7,Z=-2.0,g=G(X,0,Z,PI/2),wd=M(0x8a5a30,.9),dk=M(0x1a1008,.95),bm=M(0xc8a860,.8),st=M(0xd8c070,.95),br=M(0xa04a30,.9),pc=M(0x6a4a2a,.9),bee=M(0xe8b020,.6),bk=M(0x2a2a2a,.8),k0=-9;
  Bx(g,.05,.3,.05,wd,-.26,.15,.12);Bx(g,.05,.3,.05,wd,.26,.15,.12);
  Bx(g,.64,.04,.2,wd,0,.32,0);Bx(g,.64,.04,.2,wd,0,1.04,0);Bx(g,.04,.72,.2,wd,-.3,.68,0);Bx(g,.04,.72,.2,wd,.3,.68,0);
  Bx(g,.58,.03,.18,wd,0,.68,0);Bx(g,.56,.7,.04,M(0x5a3a1e,.9),0,.68,-.08);
  Bx(g,.7,.04,.28,M(0x4a5a3a,.9),0,1.1,.0).rotation.x=-.12;
  /* תא תחתון שמאלי: צינורות במבוק */
  for(var i=0;i<5;i++)for(var j=0;j<2;j++){var t=Cy(g,.035,.15,bm,-.23+i*.058+.0,.4+j*.1,.01);t.rotation.x=PI/2;var h=Cy(g,.026,.01,dk,-.23+i*.058,.4+j*.1,.088);h.rotation.x=PI/2;}
  /* תא תחתון ימני: אבן לבנה מחוררת */
  Bx(g,.26,.3,.14,br,.15,.5,0);for(var i=0;i<3;i++)for(var j=0;j<2;j++)Cy(g,.02,.01,dk,.08+i*.07,.42+j*.15,.072).rotation.x=PI/2;
  /* עליון שמאלי: אצטרובלים */
  for(var i=0;i<4;i++)El(g,.04,.06,.04,pc,-.2+i*.055,.85,.04);for(var i=0;i<3;i++)El(g,.04,.06,.04,pc,-.17+i*.055,.95,.03);
  /* עליון ימני: קש */
  Bx(g,.26,.3,.12,st,.15,.86,0);for(var i=0;i<4;i++)Bx(g,.24,.01,.01,M(0xb89a40,.95),.15,.74+i*.07,.065);
  var b=new T.Group();b.position.set(0,.4,.1);g.add(b);b.visible=false;
  El(b,.022,.018,.018,bee,0,0,0);El(b,.012,.019,.019,bk,-.012,0,0);El(b,.016,.003,.01,M(0xd8e8f0,.2),.0,.02,.015);El(b,.016,.003,.01,M(0xd8e8f0,.2),.0,.02,-.015);
  C.items.g101_bughotel=function(){k0=gt+4;C.sfx('chat');C.toast('🐝 דבורת בר מציצה מצינור במבוק, מזמזמת על שיפוצים בשכונה וחוזרת בחשש. ככה זה כשהשכנים רועשים.');tone(220,.5,'sawtooth',.012);tone(240,.5,'sawtooth',.012,.5);};
  hit('g101_bughotel',X+.2,.7,Z,.5);
  anim(X,Z,function(t){var s=k0-t;if(s<=0){b.visible=false;return;}var u=4-s;b.visible=true;var a=u*3.2,rr=u<3.4?.05+.12*Math.sin(u/3.4*PI):0;b.position.set(Math.cos(a)*rr,.4+.25*Math.sin(u/3.4*PI)+Math.sin(a*2)*.02,.1+Math.sin(a)*rr+.12*Math.sin(u/3.4*PI));b.rotation.y=-a;});
  F74('bughotel','g_rose');
})();
}catch(e){console.warn('r101_garden',e);}
});
