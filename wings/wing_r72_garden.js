/* wing_r72_garden: 2 משחקי חדר (g_orchard ארגזי התפוחים - סוקובן; g_stable שבילי האורווה - חיבור זוגות; CASTLE.r72force=true כופה) + 4 עצמים (תה על שולחן בגן הוורדים, ראש אריה מזרקה בחממה, תחנת קן סנוניות באורווה, ברווזה עם ברווזונים באגם). */
addWing('r72_garden', function(C){
try{
var T=C.THREE,PI=Math.PI,inG=false,hits=[],gt=0;
var grp=new T.Group();grp.visible=false;C.scene.add(grp);
function feat(id){(C.feats=C.feats||[]).push('r72:garden:'+id);}
var MC={};function M(c,r){var k=c+'_'+r;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:c,roughness:r==null?.85:r}));}
function mesh(par,geo,mat,x,y,z){var m=new T.Mesh(geo,mat);m.position.set(x,y,z);par.add(m);return m;}
var GB=new T.BoxGeometry(1,1,1),GS=new T.SphereGeometry(1,8,6),GC8=new T.CylinderGeometry(1,1,1,8),GCN=new T.ConeGeometry(1,1,8),GT=new T.TorusGeometry(1,.2,6,10);
function Bx(par,w,h,d,mat,x,y,z){var m=mesh(par,GB,mat,x,y,z);m.scale.set(w,h,d);return m;}
function El(par,rx,ry,rz,mat,x,y,z){var m=mesh(par,GS,mat,x,y,z);m.scale.set(rx,ry,rz);return m;}
function Cy(par,rt,h,mat,x,y,z){var m=mesh(par,GC8,mat,x,y,z);m.scale.set(rt,h,rt);return m;}
function Cn(par,r,h,mat,x,y,z){var m=mesh(par,GCN,mat,x,y,z);m.scale.set(r,h,r);return m;}
function Tr(par,r,mat,x,y,z){var m=mesh(par,GT,mat,x,y,z);m.scale.set(r,r,r);return m;}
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
function F72(key,room){C.feat=C.feat||{};C.feat['garden_r72_'+key]=room;feat(key);}
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);});}last=g;
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);});done(why);};
    if(old&&!old.isR72&&!C.r72force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  nf.roomId=id;nf.isR72=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=nf;(C.r72games=C.r72games||{})[id]=nf;F72('game_'+key,id);
}
grp.userData.r72=true;
function R(n){return Math.floor(Math.random()*n);}
function shuf(a){for(var i=a.length-1;i>0;i--){var j=R(i+1),t=a[i];a[i]=a[j];a[j]=t;}return a;}

/*CORE*/
/* סוקובן: לוח 6x6, שני ארגזים, נבנה בהליכה הפוכה (משיכות) ולכן תמיד פתיר */
var SW=6,SH=6,SD=[[0,-1],[0,1],[-1,0],[1,0]];
function sokoStep(L,st,d){var x=st.p%SW,y=(st.p-x)/SW,nx=x+SD[d][0],ny=y+SD[d][1];
  if(nx<0||ny<0||nx>=SW||ny>=SH)return null;var ni=ny*SW+nx;if(L.walls[ni])return null;
  var bi=st.b.indexOf(ni),nb=st.b;
  if(bi>=0){var bx=nx+SD[d][0],by=ny+SD[d][1];if(bx<0||by<0||bx>=SW||by>=SH)return null;var bj=by*SW+bx;
    if(L.walls[bj]||st.b.indexOf(bj)>=0)return null;nb=st.b.slice();nb[bi]=bj;}
  return {p:ni,b:nb};}
function sokoWon(L,st){return st.b.every(function(i){return L.goals.indexOf(i)>=0;});}
function sokoKey(st){return st.p+'|'+st.b.slice().sort(function(a,b){return a-b;}).join(',');}
function sokoSolve(L,st0){var seen={},q=[{s:st0,m:[]}],qi=0;seen[sokoKey(st0)]=1;
  while(qi<q.length&&qi<120000){var c=q[qi++];if(sokoWon(L,c.s))return c.m;
    for(var d=0;d<4;d++){var n=sokoStep(L,c.s,d);if(!n)continue;var k=sokoKey(n);if(seen[k])continue;seen[k]=1;q.push({s:n,m:c.m.concat(d)});}}
  return null;}
function sokoGen(){
  for(var at=0;at<60;at++){
    var walls=[],i;for(i=0;i<SW*SH;i++)walls.push(0);
    var nw=3+R(3);while(nw>0){var w=R(SW*SH);if(!walls[w]){walls[w]=1;nw--;}}
    var free=[];for(i=0;i<SW*SH;i++)if(!walls[i])free.push(i);shuf(free);
    var goals=[free[0],free[1]],b=goals.slice(),p=free[2];
    for(var s=0;s<90;s++){var d=R(4),x=p%SW,y=(p-x)/SW,nx=x+SD[d][0],ny=y+SD[d][1];
      if(nx<0||ny<0||nx>=SW||ny>=SH)continue;var ni=ny*SW+nx;if(walls[ni]||b.indexOf(ni)>=0)continue;
      var bx=x-SD[d][0],by=y-SD[d][1],bi=-1;
      if(bx>=0&&by>=0&&bx<SW&&by<SH)bi=b.indexOf(by*SW+bx);
      if(bi>=0&&Math.random()<.7)b[bi]=p;
      p=ni;}
    var L={walls:walls,goals:goals},st={p:p,b:b};
    if(b.every(function(k){return goals.indexOf(k)>=0;})||b.indexOf(p)>=0)continue;
    var sol=sokoSolve(L,st);
    if(sol&&sol.length>=14&&sol.length<=70)return {L:L,st:st,sol:sol};
  }
  /* גיבוי קבוע */
  var wl=[];for(var k=0;k<SW*SH;k++)wl.push(0);
  var L2={walls:wl,goals:[10,16]},st2={p:7,b:[8,14]};
  return {L:L2,st:st2,sol:sokoSolve(L2,st2)||[]};}
/* חיבור זוגות: לוח 5x5 מחולק לשבילים, מציגים רק את הקצוות */
var NN=5;
function nlNb(i){var x=i%NN,y=(i-x)/NN,r=[];if(x>0)r.push(i-1);if(x<NN-1)r.push(i+1);if(y>0)r.push(i-NN);if(y<NN-1)r.push(i+NN);return r;}
function nlGen(){
  for(var at=0;at<800;at++){
    var used=[],paths=[],i,ok=true;for(i=0;i<NN*NN;i++)used.push(0);
    var order=shuf(used.map(function(_,k){return k;}));
    for(var oi=0;oi<order.length&&ok;oi++){var s=order[oi];if(used[s])continue;
      var path=[s];used[s]=1;var len=3+R(4);
      while(path.length<len){var c=path[path.length-1],opts=nlNb(c).filter(function(k){return !used[k];});if(!opts.length)break;var n=opts[R(opts.length)];used[n]=1;path.push(n);}
      if(path.length<3){ok=false;}else paths.push(path);}
    if(ok&&paths.length>=4&&paths.length<=6)return paths;
  }
  return [[0,1,2,3,4],[5,6,7,8,9],[10,11,12,13,14],[15,16,17,18,19],[20,21,22,23,24]];}
function nlCheck(P,ends,cnt){var cov=0;for(var c=0;c<P.length;c++){var p=P[c];if(p.length<2)return false;
  if(!((p[0]===ends[c][0]&&p[p.length-1]===ends[c][1])||(p[0]===ends[c][1]&&p[p.length-1]===ends[c][0])))return false;cov+=p.length;}
  return cov===NN*NN;}
/*ENDCORE*/

/* 1. g_orchard: "ארגזי התפוחים" - סוקובן */
variant('g_orchard','crates',function(box,g){
  var gm=sokoGen(),L=gm.L,st,hist=[],cells=[],mv=0,msg;
  head(box,'🍎 ארגזי התפוחים','דחפו את ארגזי התפוחים אל שני המקומות המסומנים בעיגול. אפשר רק לדחוף, לא למשוך, אז שימו לב לא להיתקע בפינה.');
  var grid=el('div','display:grid;grid-template-columns:repeat('+SW+',46px);gap:2px;justify-content:center;direction:ltr;margin:8px auto',null,box);
  for(var i=0;i<SW*SH;i++)cells.push(el('div','width:46px;height:46px;display:flex;align-items:center;justify-content:center;font-size:26px;border-radius:6px',null,grid));
  msg=el('div','text-align:center;font-size:14px;min-height:20px;margin:4px 0',null,box);
  function draw(){for(var i=0;i<SW*SH;i++){var c=cells[i],isG=L.goals.indexOf(i)>=0,isB=st.b.indexOf(i)>=0;
    c.style.background=L.walls[i]?'#5a4a3a':(isB&&isG?'#3a7a3a':'#2a3a22');c.textContent=L.walls[i]?'🧱':i===st.p?'🧑‍🌾':isB?'🍎':isG?'⭕':'';
    if(i===st.p&&isG)c.style.outline='2px solid #ffe9b0';else c.style.outline='none';}}
  function reset(){st={p:gm.st.p,b:gm.st.b.slice()};hist=[];mv=0;msg.textContent='';draw();}
  function move(d){if(g.won)return;var n=sokoStep(L,st,d);if(!n){tone(160,.08,'square',.03);return;}hist.push(st);st=n;mv++;C.sfx('pick');draw();
    if(sokoWon(L,st))g.win('כל הארגזים במקום! אספתם את הקציר.');}
  var pad=el('div','display:grid;grid-template-columns:repeat(3,60px);gap:4px;justify-content:center;direction:ltr;margin:8px auto',null,box);
  [['',-1],['⬆️',0],['',-1],['⬅️',2],['⬇️',1],['➡️',3]].forEach(function(a){
    if(a[1]<0){el('div','',null,pad);return;}
    var b=el('button',BT+'height:52px;font-size:24px;background:#3a4a2a',a[0],pad);b.onclick=function(){move(a[1]);};});
  var rb=el('button',BT+'display:block;margin:6px auto;min-width:120px;height:46px;font-size:15px;background:#5a4a30','↺ מההתחלה',box);
  rb.onclick=function(){if(g.won)return;reset();};
  var ub=el('button',BT+'display:block;margin:4px auto;min-width:120px;height:46px;font-size:15px;background:#4a4a5a','↩ צעד אחורה',box);
  ub.onclick=function(){if(g.won||!hist.length)return;st=hist.pop();mv--;draw();};
  reset();
  g.solve=function(){reset();gm.sol.forEach(function(d){var n=sokoStep(L,st,d);if(n){st=n;}});draw();if(sokoWon(L,st))g.win('כל הארגזים במקום! אספתם את הקציר.');};
});

/* 2. g_stable: "שבילי האורווה" - חיבור זוגות בצבע זהה */
variant('g_stable','trails',function(box,g){
  var sol=nlGen(),ends=sol.map(function(p){return [p[0],p[p.length-1]];}),P=sol.map(function(){return [];}),act=-1,cells=[],msg;
  var COL=['#e0504a','#4a90e0','#e0c040','#4ac070','#b060d0','#e08a30'],dim=['#5a2a28','#26405a','#5a5026','#245a38','#40285a','#5a3a1a'];
  head(box,'🐴 שבילי האורווה','חברו כל שני עיגולים בצבע זהה בשביל אחד: לחצו על עיגול והמשיכו בלחיצה על משבצות סמוכות. שבילים לא חוצים זה את זה, וכל משבצת בלוח צריכה להיות מכוסה.');
  var grid=el('div','display:grid;grid-template-columns:repeat('+NN+',52px);gap:3px;justify-content:center;direction:ltr;margin:8px auto',null,box);
  msg=el('div','text-align:center;font-size:14px;min-height:20px;margin:4px 0',null,box);
  function endOf(i){for(var c=0;c<ends.length;c++)if(ends[c][0]===i||ends[c][1]===i)return c;return -1;}
  function owner(i){for(var c=0;c<P.length;c++){var k=P[c].indexOf(i);if(k>=0)return [c,k];}return null;}
  for(var i=0;i<NN*NN;i++)(function(i){var b=el('button',BT+'width:52px;height:52px;font-size:28px;border-radius:8px;background:#1d1a14;line-height:1',null,grid);cells.push(b);
    b.onclick=function(){if(g.won)return;tap(i);};})(i);
  function draw(){cells.forEach(function(b,i){var o=owner(i),e=endOf(i);
    b.style.background=o?dim[o[0]]:'#1d1a14';b.textContent=e>=0?'●':'';b.style.color=e>=0?COL[e]:'#fff';
    b.style.outline=(act>=0&&P[act].length&&P[act][P[act].length-1]===i)?'2px solid #ffe9b0':'none';});}
  function tap(i){var e=endOf(i),o=owner(i),pa=act>=0?P[act]:null,end=pa&&pa.length?pa[pa.length-1]:-1;msg.textContent='';
    if(e>=0&&!(pa&&end>=0&&nlNb(end).indexOf(i)>=0&&e===act&&P[act][0]!==i)){P[e]=[i];act=e;C.sfx('pick');draw();return;}
    if(pa&&end>=0&&nlNb(end).indexOf(i)>=0){
      if(o&&endOf(i)>=0&&endOf(i)!==act){msg.textContent='אי אפשר לעבור דרך עיגול של צבע אחר.';return;}
      if(o&&o[0]!==act){P[o[0]]=P[o[0]].slice(0,o[1]);}
      else if(o&&o[0]===act){return;}
      pa.push(i);C.sfx('pick');if(endOf(i)===act)act=-1;draw();
      if(nlCheck(P,ends)){g.win('כל השבילים מחוברים והאורווה מסודרת!');}
      return;}
    if(o&&o[1]>0&&e<0){act=o[0];P[act]=P[act].slice(0,o[1]+1);draw();return;}
    msg.textContent='התחילו מעיגול, והמשיכו למשבצת סמוכה.';tone(200,.15,'square',.03);}
  var rb=el('button',BT+'display:block;margin:8px auto;min-width:120px;height:48px;font-size:15px;background:#5a4a30','↺ ניקוי',box);
  rb.onclick=function(){if(g.won)return;P=sol.map(function(){return [];});act=-1;msg.textContent='';draw();};
  draw();
  g.solve=function(){P=sol.map(function(p){return p.slice();});act=-1;draw();if(nlCheck(P,ends))g.win('כל השבילים מחוברים והאורווה מסודרת!');};
});

/* 3. g_rose: תה על שולחן קטן עם אדים */
(function(){
  var X=13.78,Z=-3.6,g=G(X,0,Z,PI/2),wd=M(0x6a4a2c,.9),cr=M(0xf0ece0,.4),tp=M(0x2f6f9f,.35),sf=M(0xb0763a,.8),sg=M(0xf7f3ea,.9),stm=new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.32,depthWrite:false}),pl=M(0xd9cfa8,.6),st=[];
  Cy(g,.3,.03,wd,0,.72,0);Cy(g,.03,.7,wd,0,.36,0);Cy(g,.15,.03,wd,0,.02,0);
  Cy(g,.15,.012,pl,.0,.745,.12);
  [[-.05,.2],[.05,.19],[0,.1]].forEach(function(p){El(g,.045,.03,.045,sf,p[0],.775,p[1]*.6+.0);El(g,.03,.01,.03,sg,p[0],.8,p[1]*.6);});
  var tpot=new T.Group();tpot.position.set(0,.745,-.08);g.add(tpot);
  El(tpot,.085,.075,.085,tp,0,.075,0);El(tpot,.05,.025,.05,tp,0,.16,0);El(tpot,.014,.014,.014,cr,0,.19,0);
  var sp=Cn(tpot,.018,.1,tp,.1,.12,0);sp.rotation.z=-1.0;Tr(tpot,.045,tp,-.1,.08,0).rotation.y=PI/2;
  [-.17,.17].forEach(function(x,i){Cy(g,.07,.01,cr,x,.74,.0);Cy(g,.04,.05,cr,x,.77,.0);});
  for(var i=0;i<3;i++){var s=El(g,.03,.03,.03,stm,.12,.95,-.08);st.push(s);}
  var bz=0;
  C.items.g72_teapot=function(){bz=gt+3;C.sfx('chat');C.toast('🫖 תה צמחים חם על שולחן קטן בגן. הקיטור עולה, והסופגניות לצידו כבר מחכות.');tone(520,.1,'sine',.02);tone(660,.1,'sine',.02,.12);tone(780,.2,'sine',.02,.24);};
  hit('g72_teapot',X+.1,.95,Z,.55);
  anim(function(t){var a=bz>t;for(var i=0;i<3;i++){var u=(t*(a?.6:.25)+i/3)%1;st[i].position.set(.1+Math.sin(u*6+i)*.03,.9+u*(a?.6:.4),-.08);var k=.03+u*.05;st[i].scale.set(k,k,k);}
    tpot.rotation.z=a?-.35*Math.sin(Math.min(1,(bz-t)*2)*PI):0;});
  F72('rose-tea','g_rose');
})();

/* 4. g_green: מזרקת קיר עם ראש אריה */
(function(){
  var X=17.0,Z=15.5,g=G(X,0,Z,0),sn=M(0xb8ad98,.9),sd=M(0x8f8672,.95),dk=M(0x1b1712,.6),wtm=new T.MeshStandardMaterial({color:0x6fb8e6,roughness:.2,transparent:true,opacity:.75}),wp=new T.MeshBasicMaterial({color:0xcfeeff,transparent:true,opacity:.7,depthWrite:false}),dr=[];
  Bx(g,1.0,1.0,.1,sd,0,1.3,.05);Bx(g,1.1,.08,.16,sn,0,1.84,.08);
  var hd=new T.Group();hd.position.set(0,1.3,.1);g.add(hd);
  El(hd,.2,.2,.1,sn,0,0,.1);
  for(var i=0;i<10;i++){var a=i/10*PI*2;El(hd,.07,.07,.05,sd,Math.cos(a)*.22,Math.sin(a)*.22,.07);}
  Bx(hd,.13,.1,.13,sn,0,-.06,.22);Cy(hd,.03,.1,dk,0,-.1,.27).rotation.x=PI/2;
  El(hd,.028,.028,.02,dk,-.07,.06,.2);El(hd,.028,.028,.02,dk,.07,.06,.2);
  El(hd,.05,.05,.03,sd,-.17,.17,.08);El(hd,.05,.05,.03,sd,.17,.17,.08);
  Cy(g,.1,.4,sn,0,.2,.55);Cy(g,.42,.12,sn,0,.46,.55);Cy(g,.36,.03,wtm,0,.53,.55);
  var rp=Tr(g,.25,wp,0,.555,.55);rp.rotation.x=PI/2;
  for(i=0;i<6;i++){var d=El(g,.014,.025,.014,wp,0,1.2,.3);dr.push(d);}
  var bz=0;
  C.items.g72_lionfountain=function(){bz=gt+3;C.sfx('chat');C.toast('🦁 ראש אריה מאבן, והמים נשפכים מהפה אל האגן. כשנוגעים בו הזרם מתחזק.');tone(900,.06,'sine',.015);tone(1100,.06,'sine',.015,.1);tone(900,.06,'sine',.015,.2);};
  hit('g72_lionfountain',X,1.0,Z+.4,.6);
  anim(function(t){var a=bz>t,sp=a?2.2:1;for(var i=0;i<6;i++){var u=(t*sp*.9+i/6)%1;dr[i].position.set(Math.sin(i*2.1)*.01*(a?3:1),1.2-u*u*.62,.3+u*(a?.34:.25));}
    var q=(t*sp*.7)%1,s=.08+q*.3;rp.scale.set(s,s,s);rp.position.set(0,.555,.55+(a?.2:.17));wp.opacity=.7*(1-q);});
  F72('green-lion','g_green');
})();

/* 5. g_stable: תחנת קן סנוניות על עמוד */
(function(){
  var X=27.3,Z=24.0,g=G(X,0,Z,PI/2),wd=M(0x7a4a28,.9),dkw=M(0x4a2c18,.9),mud=M(0x8a6a48,1),nb=M(0x1f3a7a,.4),rd=M(0xb8442a,.6),wh=M(0xf0ece0,.8),or=M(0xe8a838,.6),yl=M(0xd8b070,.8),dk=M(0x111111,.4),ch=[],wings=[];
  Cy(g,.05,2.1,wd,0,1.05,0);Bx(g,.9,.05,.18,dkw,0,1.7,0);
  var r1=Bx(g,.65,.03,.4,dkw,-.3,2.14,0),r2=Bx(g,.65,.03,.4,dkw,.3,2.14,0);r1.rotation.z=.4;r2.rotation.z=-.4;
  El(g,.17,.09,.14,mud,-.2,1.78,0);Cy(g,.14,.03,M(0x5a4430,1),-.2,1.82,0);
  for(var i=0;i<3;i++){var c=new T.Group();c.position.set(-.2+(i-1)*.07,1.83,(i%2?.03:-.03));g.add(c);El(c,.04,.04,.04,yl,0,.04,0);Cn(c,.022,.05,or,0,.1,0);El(c,.008,.008,.008,dk,.025,.05,.025);ch.push(c);}
  var par=new T.Group();par.position.set(.28,1.78,0);g.add(par);
  El(par,.06,.04,.1,nb,0,0,0);El(par,.04,.04,.04,nb,0,.04,.08);El(par,.03,.025,.025,rd,0,.02,.11);El(par,.025,.02,.03,wh,0,-.02,.03);
  var tl=Cn(par,.012,.14,nb,.015,-.01,-.12);tl.rotation.x=-PI/2;var tl2=Cn(par,.012,.14,nb,-.015,-.01,-.12);tl2.rotation.x=-PI/2;
  [-1,1].forEach(function(s){var w=Bx(par,.14,.012,.06,nb,s*.1,.02,0);w.userData.s=s;wings.push(w);});
  Bx(g,.02,.1,.02,dkw,-.6,1.9,0);
  var bz=0;
  C.items.g72_swallownest=function(){bz=gt+3;C.sfx('chat');C.toast('🐦 קן סנוניות על עמוד באורווה. שלושה גוזלים צוהלים, ואמא מביאה להם אוכל כל כמה דקות.');tone(2400,.05,'square',.01);tone(2900,.05,'square',.01,.08);tone(2400,.05,'square',.01,.16);};
  hit('g72_swallownest',X,1.85,Z,.55);
  anim(function(t){var a=bz>t;for(var i=0;i<3;i++){var u=Math.sin(t*(a?9:1.6)+i*2.1);ch[i].position.y=1.83+(a?.07:.03)*Math.max(0,u);ch[i].rotation.z=Math.sin(t*(a?6:.8)+i)*.1;}
    par.position.y=1.78+(a?Math.abs(Math.sin(t*9))*.06:0);par.rotation.y=a?Math.sin(t*5)*.7:Math.sin(t*.5)*.15;
    for(var k=0;k<2;k++)wings[k].rotation.z=wings[k].userData.s*(a?Math.sin(t*28)*.9:.05);});
  F72('stable-nest','g_stable');
})();

/* 6. g_pond: ברווזה עם שלושה ברווזונים שוחים בשורה */
(function(){
  var CX=40.2,CZ=-2.6,RR=.75,WY=.06,dk=[],gm=M(0x2f6f3a,.7),br=M(0x7a5a3a,.9),yl=M(0xf2d24a,.8),or=M(0xe8883a,.6),bk=M(0x111111,.4),wt=new T.MeshBasicMaterial({color:0xcfeeff,transparent:true,opacity:.5,depthWrite:false});
  function duck(sz,mom){var d=new T.Group();grp.add(d);var bm=mom?br:yl,hm=mom?gm:yl;
    El(d,.11*sz,.07*sz,.07*sz,bm,0,.05*sz,0);El(d,.04*sz,.035*sz,.035*sz,hm,.09*sz,.12*sz,0);
    Cn(d,.016*sz,.05*sz,or,.14*sz,.115*sz,0).rotation.z=-PI/2;
    El(d,.007*sz,.007*sz,.007*sz,bk,.105*sz,.135*sz,.028*sz);El(d,.007*sz,.007*sz,.007*sz,bk,.105*sz,.135*sz,-.028*sz);
    Cn(d,.025*sz,.06*sz,bm,-.12*sz,.07*sz,0).rotation.z=PI/2+.5;d.position.set(CX,WY,CZ);return d;}
  dk.push(duck(1.5,true));for(var i=0;i<3;i++)dk.push(duck(.8,false));
  var rg=new T.Mesh(new T.TorusGeometry(1,.05,6,16),wt);rg.rotation.x=PI/2;rg.position.set(CX,WY+.01,CZ);rg.visible=false;grp.add(rg);
  var bz=0,t0=0;
  C.items.g72_ducklings=function(){bz=gt+2.5;t0=gt;C.sfx('chat');C.toast('🦆 ברווזה ושלושה ברווזונים שוחים בשורה. כשצוחקים להם, כולם עונים בקווק.');tone(520,.08,'square',.015);tone(480,.08,'square',.015,.12);tone(900,.05,'square',.01,.26);tone(950,.05,'square',.01,.34);};
  hit('g72_ducklings',CX,.35,CZ,.6);
  anim(function(t){var a=bz>t,sp=a?.9:.35;
    for(var i=0;i<4;i++){var an=t*sp-i*(i?.55:0)-(i?.4:0),d=dk[i];d.position.set(CX+Math.cos(an)*RR,WY+Math.sin(t*2+i)*.008+(a?Math.abs(Math.sin(t*10+i))*.03:0),CZ+Math.sin(an)*RR);d.rotation.y=-an-PI/2;d.rotation.z=a?Math.sin(t*10+i)*.1:0;}
    rg.visible=a;if(a){var u=(t-t0)/2.5,s=.1+u*.6;rg.scale.set(s,s,s);}});
  F72('pond-ducklings','g_pond');
})();
}catch(e){console.warn('r72_garden',e);}
});
