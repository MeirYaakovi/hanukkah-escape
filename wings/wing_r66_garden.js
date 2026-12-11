/* wing_r66_garden: 2 משחקי חדר (g_orchard מראות הגחליליות - קרן אור ומראות הפיכות; g_court אבני השביל - היידאטו 4x4; CASTLE.r66force=true כופה) + 4 עצמים (מגדלור קטן באגם, אדום-חזה בערוגת תותים, נבט בצנצנת בחממה, סנונית וגוזליה באורווה). */
addWing('r66_garden', function(C){
try{
var T=C.THREE,PI=Math.PI,inG=false,hits=[],gt=0;
var grp=new T.Group();grp.visible=false;C.scene.add(grp);
function feat(id){(C.feats=C.feats||[]).push('r66:garden:'+id);}
var MC={};function M(c,r){var k=c+'_'+r;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:c,roughness:r==null?.85:r}));}
function mesh(par,geo,mat,x,y,z){var m=new T.Mesh(geo,mat);m.position.set(x,y,z);par.add(m);return m;}
var GB=new T.BoxGeometry(1,1,1),GS=new T.SphereGeometry(1,8,6),GC8=new T.CylinderGeometry(1,1,1,8),GCN=new T.ConeGeometry(1,1,8);
function Bx(par,w,h,d,mat,x,y,z){var m=mesh(par,GB,mat,x,y,z);m.scale.set(w,h,d);return m;}
function El(par,rx,ry,rz,mat,x,y,z){var m=mesh(par,GS,mat,x,y,z);m.scale.set(rx,ry,rz);return m;}
function Cy(par,rt,h,mat,x,y,z){var m=mesh(par,GC8,mat,x,y,z);m.scale.set(rt,h,rt);return m;}
function Cn(par,r,h,mat,x,y,z){var m=mesh(par,GCN,mat,x,y,z);m.scale.set(r,h,r);return m;}
function G(x,y,z,ry,par){var g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry||0;(par||grp).add(g);return g;}
function hit(name,x,y,z,r){var h=C.mkHit(name,x,y,z,r);h.visible=false;hits.push(h);return h;}
function anim(f){C.winAnim.push(function(t){gt=t;if(inG)f(t);});}
var AC=null;
function tone(f,d,type,v,delay){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),n=AC.createGain(),t0=AC.currentTime+(delay||0);o.type=type||'sine';o.frequency.value=f;n.gain.setValueAtTime(v||.06,t0);n.gain.exponentialRampToValueAtTime(.0005,t0+d);o.connect(n);n.connect(AC.destination);o.start(t0);o.stop(t0+d+.02);}catch(e){}}
var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
trk.onBeforeRender=function(rd,sc,cam){var on=cam.position.x>12.8&&cam.position.z>-12&&cam.position.z<37;if(on!==inG){inG=on;grp.visible=on;hits.forEach(function(h){h.visible=on;});}};
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function head(box,title,sub){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;text-align:center;margin:4px 0',title,box);el('div','font-size:14px;opacity:.85;text-align:center;margin-bottom:8px;line-height:1.4',sub,box);return el('div','text-align:center;font-size:15px;min-height:22px;margin:6px 0',null,box);}
var BT='border-radius:14px;border:2px solid rgba(255,255,255,.3);color:#fff;cursor:pointer;touch-action:manipulation;padding:0;';
function F66(key,room){C.feat=C.feat||{};C.feat['garden_r66_'+key]=room;feat(key);}
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);});}last=g;
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);});done(why);};
    if(old&&!old.isR66&&!C.r66force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  nf.roomId=id;nf.isR66=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=nf;(C.r66games=C.r66games||{})[id]=nf;F66('game_'+key,id);
}
grp.userData.r66=true;
function R(n){return Math.floor(Math.random()*n);}
function shuf(a){for(var i=a.length-1;i>0;i--){var j=R(i+1),t=a[i];a[i]=a[j];a[j]=t;}return a;}

/* 1. g_orchard: "מראות הגחליליות" - מסובבים מראות (/ או \) כדי שהקרן תגיע לנר בצד השני */
variant('g_orchard','mirrors',function(box,g){
  var N=5,m,sr,tr,sol,cells=[],msg;
  head(box,'🪞 מראות הגחליליות','גחלילית זורחת בצד שמאל. לחצו על מראה כדי להפוך את הטיה שלה, כך שהאור יגיע בדיוק לנר בצד ימין.');
  function trace(a){var x=0,y=sr,dx=1,dy=0,path=[],t;
    for(var s=0;s<60;s++){if(x<0||x>=N||y<0||y>=N)break;var i=y*N+x;path.push(i);
      if(a[i]===1){t=dx;dx=-dy;dy=-t;}else if(a[i]===2){t=dx;dx=dy;dy=t;}
      x+=dx;y+=dy;}
    return {path:path,win:x>=N&&dx===1&&y===tr,ex:x,ey:y};}
  function mk(){var tries=0,a,r;
    do{tries++;a=[];for(var i=0;i<N*N;i++)a.push(0);
      shuf(a.map(function(_,k){return k;})).slice(0,9).forEach(function(k){a[k]=1+R(2);});
      sr=R(N);tr=-1;r=trace(a);
      var mc=r.path.filter(function(k,idx){return a[k]&&r.path.indexOf(k)===idx;}).length;
      if(r.ex>=N&&mc>=4){tr=r.ey;break;}}while(tries<2000);
    if(tr<0){a=[0,0,0,0,0, 0,0,0,0,0, 0,0,0,0,0, 0,0,0,0,0, 0,0,0,0,0];sr=1;a[11]=1;a[6]=2;a[16]=2;a[18]=1;a[23]=1;tr=0;a[13]=0;r=trace(a);tr=r.ey;}
    sol=a.slice();m=a.slice();var on=r.path.filter(function(k){return m[k];});
    var n=0;do{on.forEach(function(k){if(Math.random()<.5)m[k]=3-m[k];});n++;}while(trace(m).win&&n<50);
    if(trace(m).win)m[on[0]]=3-m[on[0]];}
  mk();
  var grid=el('div','display:grid;grid-template-columns:repeat(7,34px);gap:2px;justify-content:center;direction:ltr;margin:8px auto',null,box);
  var side=[];
  function lab(t){return el('div','width:34px;height:34px;display:flex;align-items:center;justify-content:center;font-size:22px',t,grid);}
  for(var y=0;y<N;y++){side.push(lab(y===sr?'🔦':''));
    for(var x=0;x<N;x++)(function(i){var b=el('button',BT+'width:34px;height:34px;font-size:24px;font-weight:bold;border-radius:6px;background:#243018;color:#ffe9b0;line-height:1',null,grid);cells.push(b);
      b.onclick=function(){if(g.won||!m[i])return;m[i]=3-m[i];C.sfx('pick');tone(m[i]===1?520:440,.07,'triangle',.03);msg.textContent='';draw();};})(y*N+x);
    side.push(lab(y===tr?'🕯️':''));}
  msg=el('div','text-align:center;font-size:14px;min-height:20px;margin:4px 0',null,box);
  function draw(){var r=trace(m),lit={};r.path.forEach(function(k){lit[k]=1;});
    cells.forEach(function(b,i){b.textContent=m[i]===1?'╱':m[i]===2?'╲':'';b.style.background=lit[i]?(m[i]?'#8a6a1c':'#4a4018'):(m[i]?'#2f4a26':'#1c2614');b.style.cursor=m[i]?'pointer':'default';});}
  var ck=el('button',BT+'display:block;margin:8px auto;min-width:140px;height:48px;font-size:17px;font-weight:bold;background:#2a6a4a','🔍 בדקו',box);
  ck.onclick=function(){if(g.won)return;var r=trace(m);if(r.win)g.win('הנר נדלק! האור עבר בין כל המראות.');else{msg.textContent='האור לא מגיע לנר.';tone(200,.2,'square',.03);}};
  draw();
  g.solve=function(){m=sol.slice();draw();ck.onclick();};
});

/* 2. g_court: "אבני השביל" - היידאטו 4x4: חיבור 1 עד 16 דרך משבצות שכנות (גם באלכסון) */
variant('g_court','stones',function(box,g){
  var N=4,sol=[],given={},path,cells=[],msg;
  head(box,'🪨 אבני השביל','התחילו באבן 1 ולחצו על אבנים שכנות (גם באלכסון) לפי הסדר עד 16. מספרים מודגשים כבר במקומם. לחיצה על האבן האחרונה מחזירה צעד.');
  function nbs(i){var x=i%N,y=(i-x)/N,r=[];for(var dy=-1;dy<=1;dy++)for(var dx=-1;dx<=1;dx++){if(!dx&&!dy)continue;var a=x+dx,b=y+dy;if(a>=0&&a<N&&b>=0&&b<N)r.push(b*N+a);}return r;}
  function dfs(p,used){if(p.length===N*N)return true;var last=p[p.length-1];
    var o=shuf(nbs(last).filter(function(k){return !used[k];}));
    for(var j=0;j<o.length;j++){used[o[j]]=1;p.push(o[j]);if(dfs(p,used))return true;p.pop();used[o[j]]=0;}return false;}
  function mk(){var s=R(N*N),u={};u[s]=1;sol=[s];dfs(sol,u);
    given={};given[sol[0]]=1;given[sol[N*N-1]]=N*N;
    shuf([2,3,4,5,6,7,8,9,10,11,12,13,14,15]).slice(0,5).forEach(function(n){given[sol[n-1]]=n;});
    path=[sol[0]];}
  mk();
  var grid=el('div','display:grid;grid-template-columns:repeat(4,62px);gap:4px;justify-content:center;direction:ltr;margin:8px auto',null,box);
  msg=el('div','text-align:center;font-size:14px;min-height:20px;margin:4px 0',null,box);
  function numAt(i){return path.indexOf(i)+1;}
  for(var i=0;i<N*N;i++)(function(i){var b=el('button',BT+'width:62px;height:62px;font-size:26px;font-weight:bold;border-radius:10px;',null,grid);cells.push(b);
    b.onclick=function(){if(g.won)return;var last=path[path.length-1];
      if(i===last){if(path.length>1){path.pop();C.sfx('pick');msg.textContent='';draw();}return;}
      if(path.indexOf(i)>=0){msg.textContent='האבן הזו כבר בשביל.';return;}
      if(nbs(last).indexOf(i)<0){msg.textContent='אפשר ללכת רק לאבן שכנה.';tone(200,.15,'square',.03);return;}
      var n=path.length+1,fixed=-1;for(var k in given)if(given[k]===n)fixed=+k;
      if(given[i]&&given[i]!==n){msg.textContent='באבן הזו כבר קבוע המספר '+given[i]+'.';tone(200,.15,'square',.03);return;}
      if(fixed>=0&&fixed!==i){msg.textContent='המספר '+n+' כבר קבוע באבן אחרת.';tone(200,.15,'square',.03);return;}
      path.push(i);C.sfx('pick');tone(300+n*28,.08,'triangle',.03);msg.textContent='';draw();
      if(path.length===N*N)g.win('השביל שלם! אפשר לעבור מהשער עד המזרקה.');};})(i);
  function draw(){var last=path[path.length-1];cells.forEach(function(b,i){var n=numAt(i),gv=given[i];
    b.textContent=n?String(n):(gv?String(gv):'');
    b.style.background=n?(i===last?'#b8892a':'#6a5a40'):(gv?'#3a3a3a':'#4a4a48');
    b.style.color=n?'#fff':'#ffe9b0';b.style.outline=gv?'3px solid #ffe9b0':'none';b.style.opacity=(!n&&gv)?'.75':'1';});}
  var rb=el('button',BT+'display:block;margin:8px auto;min-width:120px;height:48px;font-size:15px;background:#5a4a30','↺ התחלה מחדש',box);
  rb.onclick=function(){if(g.won)return;path=[sol[0]];msg.textContent='';draw();};
  draw();
  g.solve=function(){path=sol.slice(0,N*N-1);draw();var i=sol[N*N-1];cells[i].onclick();};
});

/* 3. g_pond: מגדלור קטן על סלעים באגם עם קרן מסתובבת */
(function(){
  var X=43.2,Z=-3.9,g=G(X,0,Z,0);g.scale.set(.7,.7,.7);var rk=M(0x7a7a78,.95),rk2=M(0x5a5a58,.95),rd=M(0xc83a2a,.7),wh=M(0xf2eee4,.7),dk=M(0x2a2a2a,.6),
    gl=new T.MeshBasicMaterial({color:0xffe48a}),bm=new T.MeshBasicMaterial({color:0xfff0b0,transparent:true,opacity:.1,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending});
  El(g,.55,.22,.5,rk,0,.04,0);El(g,.3,.2,.3,rk2,.38,.05,.2);El(g,.25,.16,.25,rk2,-.35,.02,.3);El(g,.2,.14,.22,rk,.2,.0,-.4);
  Cy(g,.2,.3,rk,0,.36,0);var TG=new T.CylinderGeometry(.62,1,1,12);
  [[.2,.34,rd],[.54,.34,wh],[.88,.34,rd],[1.22,.34,wh]].forEach(function(p,i){var m=mesh(g,TG,p[2],0,.3+p[0]+.17,0);var r0=.2-i*.034,r1=.2-(i+1)*.034;m.geometry=i<4?new T.CylinderGeometry(r1,r0,p[1],12):TG;m.position.y=.3+p[0]+.17;});
  Cy(g,.17,.05,dk,0,1.9-.04+.0,0).scale.set(.17,.04,.17);
  var gal=Cy(g,.19,.03,dk,0,1.78,0);
  var lamp=Cy(g,.075,.22,gl,0,1.9,0);
  Cn(g,.14,.18,rd,0,2.1,0);El(g,.03,.03,.03,dk,0,2.21,0);
  Bx(g,.05,.1,.02,dk,0,.48,.2);
  var arm=new T.Group();arm.position.set(0,1.9,0);g.add(arm);
  var bc=new T.Mesh(new T.ConeGeometry(.2,1.2,10,1,true),bm);bc.rotation.z=PI/2;bc.position.x=.65;arm.add(bc);
  var bc2=bc.clone();bc2.position.x=-.65;bc2.rotation.z=-PI/2;arm.add(bc2);
  var bz=0;
  C.items.g66_lighthouse=function(){bz=gt+3;C.sfx('chat');C.toast('🗼 מגדלור קטן על סלעים. הקרן מסתובבת, ובלחיצה נשמע צופר ערפל.');
    tone(110,.9,'sawtooth',.03);tone(112,.9,'sine',.04,.02);};
  hit('g66_lighthouse',X,1.0,Z,.7);
  anim(function(t){var a=bz>t;arm.rotation.y=t*(a?4:.9);lamp.scale.set(.075,.22*(a?1.1:1),.075);});
  F66('pond-lighthouse','g_pond');
})();

/* 4. g_veg: אדום-חזה על ידית קלשון נעוץ בערוגה */
(function(){
  var X=27.6,Z=-1.3,g=G(X,0,Z,-.6),wd=M(0x8a6a3c,.9),mt=M(0x6a6a6a,.5,.8),
    br=M(0x7a5a3c,.8),ob=M(0xd8651e,.7),dk=M(0x111111,.4),bk=M(0x2a2a20,.6),lf=M(0x3a8a34,.9),rd=M(0xd02a2a,.5);
  Cy(g,.02,1.0,wd,0,.7,0);Bx(g,.1,.03,.03,wd,0,1.2,0);
  Bx(g,.2,.03,.03,mt,0,.15,0);[-.08,-.03,.03,.08].forEach(function(x){Bx(g,.012,.22,.012,mt,x,.04,0);});
  El(g,.1,.04,.08,lf,.25,.27,.1);El(g,.04,.045,.04,rd,.28,.29,.14);El(g,.09,.04,.07,lf,-.2,.26,-.12);
  var bd=new T.Group();bd.position.set(0,1.24,0);g.add(bd);
  El(bd,.07,.065,.055,br,0,.06,0);El(bd,.04,.045,.045,ob,.035,.055,0);
  var hd=new T.Group();hd.position.set(.055,.12,0);bd.add(hd);El(hd,.04,.04,.038,br,0,0,0);El(hd,.025,.025,.03,ob,.02,-.01,0);Cn(hd,.008,.03,bk,.06,0,0).rotation.z=-PI/2;El(hd,.007,.007,.007,dk,.03,.015,.03);El(hd,.007,.007,.007,dk,.03,.015,-.03);
  Cn(bd,.015,.1,br,-.1,.065,0).rotation.z=PI/2+.3;Cy(bd,.006,.1,bk,-.02,-.02,.02);Cy(bd,.006,.1,bk,-.02,-.02,-.02);
  var bz=0,t0=0;
  C.items.g66_robin=function(){bz=gt+2.4;t0=gt;C.sfx('chat');C.toast('🐦 אדום-חזה על ידית קלשון. הוא מנקר, מסובב ראש ושר.');
    [[2400,0],[2900,.1],[2600,.2],[3100,.34],[2500,.5]].forEach(function(n){tone(n[0],.07,'sine',.02,n[1]);});};
  hit('g66_robin',X,1.2,Z,.6);
  anim(function(t){var a=bz>t,ph=t%3.2,pk=(!a&&ph>2.2&&ph<2.9)||(a&&Math.sin(t*14)>0);
    hd.rotation.z=pk?-.9:Math.sin(t*.8)*.1;hd.rotation.y=a?Math.sin(t*6)*.8:Math.sin(t*.5)>.6?.9:0;
    bd.position.y=1.24+(a?Math.abs(Math.sin((t-t0)*8))*.04:0);bd.rotation.z=a?Math.sin((t-t0)*8)*.12:0;});
  F66('veg-robin','g_veg');
})();

/* 5. g_green: נבט שעועית בצנצנת זכוכית על דלי הפוך */
(function(){
  var X=15.2,Z=29.5,g=G(X,0,Z,PI/2),gl=new T.MeshStandardMaterial({color:0xcfe8f0,roughness:.1,transparent:true,opacity:.25,depthWrite:false}),
    sd=M(0x3a2414,1),gr=M(0x5aa83c,.8),gr2=M(0x7ac04a,.8),wd=M(0x6a4a2c,.95),mt=M(0x9a9a9a,.5,0.8);
  Cy(g,.26,.5,wd,0,.25,0);Cy(g,.3,.04,M(0x7a5a38,.9),0,.52,0);
  var jr=Cy(g,.13,.32,gl,0,.7,0);Cy(g,.136,.03,mt,0,.87,0);Cy(g,.115,.12,sd,0,.58,0);
  var st=new T.Group();st.position.set(0,.64,0);g.add(st);
  var stem=Cy(st,.008,1,gr,0,.5,0);
  var lf=[0,1].map(function(i){var l=El(st,.06,.008,.035,gr2,0,0,0);return l;});
  var cot=El(st,.02,.01,.016,M(0xe8d8a0,.8),0,0,.015);
  var gv=0.4,bz=0;
  C.items.g66_sprout=function(){bz=gt+3;C.sfx('chat');C.toast('🌱 נבט שעועית בצנצנת. לחיצה והוא גדל לשמש, ואז מתכווץ ומתחיל מחדש.');
    [[400,0],[500,.12],[630,.24],[800,.36]].forEach(function(n){tone(n[0],.1,'sine',.02,n[1]);});};
  hit('g66_sprout',X,.8,Z,.55);
  anim(function(t){var a=bz>t;gv+=(a?.012:.0012);if(gv>1)gv=.2;var h=.05+gv*.2;
    stem.scale.set(.008,h,.008);stem.position.y=h/2;
    for(var i=0;i<2;i++){var l=lf[i];l.position.set((i?-1:1)*.05*gv,h*(.85-i*.2),0);l.rotation.z=(i?1:-1)*(.5-gv*.35)+Math.sin(t*1.2+i)*.03;l.scale.set(.06*gv+.01,.008,.03*gv+.01);}
    cot.position.set(.01,h,0);});
  F66('green-sprout','g_green');
})();

/* 6. g_stable: קן סנונית מבוץ מתחת לקורה עם שלושה גוזלים */
(function(){
  var X=44.1,Z=24,g=G(X,0,Z,-PI/2),wd=M(0x5a3a20,.95),mud=M(0x8a6a48,1),dk=M(0x1a2a4a,.5),or=M(0xc87a3a,.7),wh=M(0xf0e8d8,.7),yl=M(0xf0b820,.6),bk=M(0x0a0a0a,.9),fz=M(0xb0a080,.9);
  Bx(g,1.6,.14,.2,wd,0,2.3,-.04);Bx(g,.12,2.3,.12,wd,-.75,1.15,-.04);Bx(g,.12,2.3,.12,wd,.75,1.15,-.04);Bx(g,1.5,.08,.1,wd,0,2.0,-.08);
  El(g,.2,.15,.15,mud,0,1.82,0);El(g,.2,.05,.12,mud,0,1.95,0);
  El(g,.12,.05,.04,bk,0,1.88,.11);
  var ch=[-.07,0,.07].map(function(x,i){var c=new T.Group();c.position.set(x*1.3,1.9,.13);g.add(c);El(c,.04,.042,.04,fz,0,0,0);var m=Cn(c,.028,.05,yl,0,.0,.04);m.rotation.x=PI/2;return c;});
  var sw=new T.Group();sw.position.set(-.5,2.43,.0);g.add(sw);
  El(sw,.1,.04,.035,dk,0,0,0);El(sw,.05,.03,.03,or,.07,.01,0);El(sw,.035,.028,.028,dk,.1,.03,0);El(sw,.04,.025,.025,wh,-.0,-.025,0);
  var wg=[1,-1].map(function(s){return El(sw,.1,.008,.04,dk,0,.02,s*.04);});
  Cn(sw,.01,.14,dk,-.15,0,0).rotation.z=PI/2;
  var bz=0,t0=0;
  C.items.g66_swallow=function(){bz=gt+3;t0=gt;C.sfx('chat');C.toast('🐦 סנונית מביאה אוכל לגוזלים בקן. כולם פותחים מקור וצייצנים.');
    for(var k=0;k<7;k++)tone(3200+(k%3)*300,.05,'square',.01,k*.12);};
  hit('g66_swallow',X-.3,1.9,Z,.7);
  anim(function(t){var a=bz>t,u=a?(t-t0)/3:0;
    ch.forEach(function(c,i){c.position.y=1.9+(a?Math.abs(Math.sin(t*8+i*2))*.05:Math.sin(t*1.3+i)*.004);});
    if(a){var ang=u*PI*2;sw.position.set(-.5+.9*Math.sin(ang)*(1-u*.3),2.3-.25*Math.sin(ang*.5)+.0,.3+.3*(1-Math.cos(ang)));sw.rotation.y=Math.cos(ang)>0?0:PI;sw.rotation.z=Math.sin(ang)*.2;wg[0].rotation.x=wg[1].rotation.x=Math.sin(t*30)*.7;}
    else{sw.position.set(-.5,2.43,0);sw.rotation.set(0,0,0);wg[0].rotation.x=wg[1].rotation.x=0;}});
  F66('stable-swallow','g_stable');
})();
}catch(e){console.warn('r66_garden',e);}
});
