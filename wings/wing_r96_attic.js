/* wing_r96_attic: ריצה 96. 2 משחקים (ינשופים בלול attic_loft, חוט המגילה attic_genizah) + 4 עצמים (גלגל ענק באולם החנוכה, מראה מתנדנדת במחסן, שרשרת נורות במדרגות, דקל בגניזה). 50/50 מול הקיים, CASTLE.r96force כופה, CASTLE.r96games[id]. */
addWing('r96_attic', function(C){
try{
var T=C.THREE,FY=7.2,PI=Math.PI;
C.feat=C.feat||[];
function reg(k,room){C.feat['attic_r96_'+k]=room;}
var G=new T.Group();G.position.set(0,FY,0);C.scene.add(G);G.visible=false;G.userData.r96=1;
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
function feat(k,room){reg(k,room);C.feats=C.feats||[];C.feats.push('r96:attic-'+k);}
function game(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var f=function(box,done){if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}
    var g=last={dead:false,won:false,tm:[]};
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r96force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  f.roomId=id;f.isR24=true;f.isR96=true;f.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=f;(C.r96games=C.r96games||{})[id]=f;C.feats=C.feats||[];C.feats.push('r96:attic:'+key);reg(key,id);
}
/* משחק 1. לול היונים: "ינשופים בלול" (קורומסו) - מספר = כמה משבצות רואים ממנו בשורה ובעמודה עד ינשוף או קצה, כולל עצמו */
game('attic_loft','game_owl-shade',function(box,g){
  var N=5,bl,clue,sol,cs=[],i;
  head(box,'🦉 ינשופים בלול','כל מספר אומר כמה משבצות רואים ממנו, כולל אותו עצמו, שמאלה, ימינה, למעלה ולמטה, עד שפוגשים ינשוף או קצה הלוח. הניחו ינשופים (🦉) על משבצות ריקות: שני ינשופים לא נוגעים זה בזה בצד, וכל המשבצות הפנויות חייבות להישאר מחוברות.');
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:40px;direction:rtl;line-height:1.4',null,box);
  var gr=el('div','display:grid;grid-template-columns:repeat(5,52px);gap:3px;justify-content:center;direction:ltr;margin:8px 0',null,box);
  for(i=0;i<N*N;i++)(function(k){var c=el('button',BT+'width:52px;height:52px;font-size:26px',null,gr);c.onclick=function(){tap(k);};cs.push(c);})(i);
  function nbs(k){var r=Math.floor(k/N),c=k%N,o=[];if(c>0)o.push(k-1);if(c<N-1)o.push(k+1);if(r>0)o.push(k-N);if(r<N-1)o.push(k+N);return o;}
  function vis(k,b){var r=Math.floor(k/N),c=k%N,n=1,d=[[0,1],[0,-1],[1,0],[-1,0]];d.forEach(function(v){var y=r+v[0],x=c+v[1];while(y>=0&&x>=0&&y<N&&x<N&&!b[y*N+x]){n++;y+=v[0];x+=v[1];}});return n;}
  function connected(b){var s=-1,tot=0,k;for(k=0;k<N*N;k++)if(!b[k]){tot++;if(s<0)s=k;}if(s<0)return true;var seen={},q=[s],n=0;seen[s]=1;
    while(q.length){var a=q.pop();n++;nbs(a).forEach(function(z){if(!b[z]&&!seen[z]){seen[z]=1;q.push(z);}});}return n===tot;}
  function adjBad(b){for(var k=0;k<N*N;k++)if(b[k]&&nbs(k).some(function(z){return b[z];}))return true;return false;}
  function gen(){var tries=0;
    for(;;){var b=[],n=5+Math.floor(Math.random()*3),a=0,k;for(k=0;k<N*N;k++)b.push(false);
      while(n>0&&a++<200){k=Math.floor(Math.random()*N*N);if(b[k]||nbs(k).some(function(z){return b[z];}))continue;b[k]=true;n--;}
      if(n>0||!connected(b))continue;
      var wh=[],e=[];for(k=0;k<N*N;k++)if(!b[k])wh.push(k);
      wh.sort(function(){return Math.random()-.5;});var cl=[];for(k=0;k<N*N;k++)cl.push(0);
      var emp=[];for(k=0;k<N*N;k++)emp.push(false);
      wh.slice(0,9).forEach(function(z){cl[z]=vis(z,b);});
      var diff=0;for(k=0;k<N*N;k++)if(cl[k]&&cl[k]!==vis(k,emp))diff++;
      if(diff<4&&tries++<200)continue;
      sol=b;clue=cl;break;}
    bl=[];for(var q=0;q<N*N;q++)bl.push(false);paint('הניחו ינשופים לפי הכללים.');}
  function state(){var ok=0,tot=0,k;for(k=0;k<N*N;k++)if(clue[k]){tot++;if(!bl[k]&&vis(k,bl)===clue[k])ok++;}return {ok:ok,tot:tot,adj:adjBad(bl),con:connected(bl)};}
  function paint(msg){for(var k=0;k<N*N;k++){var c=cs[k],b=bl[k];c.style.background=clue[k]?(!b&&vis(k,bl)===clue[k]?'#2f6a4a':'#3a3a5a'):(b?'#5a3a2a':'#2a2a3a');c.textContent=clue[k]?clue[k]:(b?'🦉':'');c.style.color='#ffe9b0';}
    st.textContent=msg;}
  function tap(k){if(g.won||clue[k])return;bl[k]=!bl[k];C.sfx('pick');var s=state();
    if(!s.adj&&s.con&&s.ok===s.tot&&s.tot>0){paint('');g.win('כל הינשופים במקומם והלול שקט. רק נוצה אחת נשארה על הרצפה.');return;}
    paint(s.adj?'שני ינשופים נוגעים זה בזה.':!s.con?'המשבצות הפנויות התנתקו זו מזו.':'מספרים שמתאימים: '+s.ok+' מתוך '+s.tot+'.');}
  g.solve=function(){for(var k=0;k<N*N;k++)bl[k]=sol[k];var s=state();if(!s.adj&&s.con&&s.ok===s.tot){paint('');g.win('כל הינשופים במקומם.');}};
  gen();
});

/* משחק 2. הגניזה: "חוט המגילה" (סליתרלינק) - מחברים נקודות בקו אחד סגור, כך שכל מספר מראה כמה קצוות של המשבצת שלו בשימוש */
game('attic_genizah','game_scroll-thread',function(box,g){
  var R=4,Cc=4,S=56,O=22,on,clue,sol,ls={},i,j;
  head(box,'🧵 חוט המגילה','חברו נקודות סמוכות בקו אחד סגור, בלי הסתעפויות ובלי קצוות חופשיים. כל מספר מראה כמה מארבעת צלעות המשבצת שלו הקו עובר בהן. משבצת בלי מספר חופשית. לחיצה על צלע מוסיפה או מסירה אותה.');
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:40px;direction:rtl;line-height:1.4',null,box);
  var NS='http://www.w3.org/2000/svg',W=Cc*S+O*2,H=R*S+O*2;
  var sv=document.createElementNS(NS,'svg');sv.setAttribute('width',W);sv.setAttribute('height',H);sv.setAttribute('viewBox','0 0 '+W+' '+H);sv.style.cssText='display:block;margin:8px auto;background:#2a2a3a;border-radius:10px;touch-action:manipulation;direction:ltr';box.appendChild(sv);
  function mk(tag,at){var e=document.createElementNS(NS,tag);for(var k in at)e.setAttribute(k,at[k]);sv.appendChild(e);return e;}
  var clEls=[];
  function ek(t,r,c){return t+r+'_'+c;}
  function edgesOf(r,c){return [ek('h',r,c),ek('h',r+1,c),ek('v',r,c),ek('v',r,c+1)];}
  function ends(k){var t=k.charAt(0),p=k.slice(1).split('_'),r=+p[0],c=+p[1];return t==='h'?[[r,c],[r,c+1]]:[[r,c],[r+1,c]];}
  function gen(){var ok=false,t=0,ins,k,r,c;
    while(!ok&&t++<400){ins={};var n=6+Math.floor(Math.random()*6),a=0;ins[Math.floor(Math.random()*R)+'_'+Math.floor(Math.random()*Cc)]=1;var cnt=1;
      while(cnt<n&&a++<200){var ks=Object.keys(ins),b=ks[Math.floor(Math.random()*ks.length)].split('_'),d=[[0,1],[0,-1],[1,0],[-1,0]][Math.floor(Math.random()*4)],y=+b[0]+d[0],x=+b[1]+d[1];
        if(y<0||x<0||y>=R||x>=Cc||ins[y+'_'+x])continue;ins[y+'_'+x]=1;cnt++;}
      ok=true;
      function I(y,x){return y>=0&&x>=0&&y<R&&x<Cc&&!!ins[y+'_'+x];}
      for(r=-1;r<R&&ok;r++)for(c=-1;c<Cc;c++){var A=I(r,c),B=I(r,c+1),Cd=I(r+1,c),D=I(r+1,c+1);if(((A&&D)&&!B&&!Cd)||((B&&Cd)&&!A&&!D)){ok=false;break;}}
      if(ok){var out={},q=[[-1,-1]],seen={'-1_-1':1};
        while(q.length){var p=q.pop();[[0,1],[0,-1],[1,0],[-1,0]].forEach(function(d2){var y2=p[0]+d2[0],x2=p[1]+d2[1],kk=y2+'_'+x2;if(y2<-1||x2<-1||y2>R||x2>Cc||seen[kk]||I(y2,x2))return;seen[kk]=1;q.push([y2,x2]);});}
        for(r=0;r<R&&ok;r++)for(c=0;c<Cc;c++)if(!I(r,c)&&!seen[r+'_'+c]){ok=false;break;}}}
    sol={};for(r=0;r<R;r++)for(c=0;c<Cc;c++)if(ins[r+'_'+c])edgesOf(r,c).forEach(function(e){sol[e]=(sol[e]||0)+1;});
    for(k in sol)if(sol[k]!==1)delete sol[k];
    clue=[];for(r=0;r<R;r++)for(c=0;c<Cc;c++){var m=0;edgesOf(r,c).forEach(function(e){if(sol[e])m++;});clue.push(Math.random()<.68?m:-1);}
    var shown=clue.filter(function(v){return v>=0;}).length;for(k=0;k<R*Cc&&shown<9;k++)if(clue[k]<0){var m2=0;edgesOf(Math.floor(k/Cc),k%Cc).forEach(function(e){if(sol[e])m2++;});clue[k]=m2;shown++;}
    on={};redraw('חברו את הנקודות לקו סגור אחד.');}
  function build(){
    for(i=0;i<R*Cc;i++){var r=Math.floor(i/Cc),c=i%Cc;clEls.push(mk('text',{x:O+c*S+S/2,y:O+r*S+S/2+8,'text-anchor':'middle','font-size':24,fill:'#ffe9b0','pointer-events':'none'}));}
    var e;for(i=0;i<=R;i++)for(j=0;j<=Cc;j++)mk('circle',{cx:O+j*S,cy:O+i*S,r:4,fill:'#c8c8e0','pointer-events':'none'});
    function edge(t,r,c){var x1=O+c*S,y1=O+r*S,x2=t==='h'?x1+S:x1,y2=t==='h'?y1:y1+S,k=ek(t,r,c);
      ls[k]=mk('line',{x1:x1,y1:y1,x2:x2,y2:y2,stroke:'#4a4a6a','stroke-width':2,'stroke-linecap':'round','pointer-events':'none'});
      var h=mk('line',{x1:x1,y1:y1,x2:x2,y2:y2,stroke:'transparent','stroke-width':28,'stroke-linecap':'round',style:'cursor:pointer'});h.addEventListener('click',function(){tap(k);});}
    for(i=0;i<=R;i++)for(j=0;j<Cc;j++)edge('h',i,j);for(i=0;i<R;i++)for(j=0;j<=Cc;j++)edge('v',i,j);
    var ps=sv.querySelectorAll('circle');for(i=0;i<ps.length;i++)sv.appendChild(ps[i]);}
  function check(){var deg={},ks=Object.keys(on).filter(function(k){return on[k];}),bad=null;
    ks.forEach(function(k){ends(k).forEach(function(p){var q=p[0]+'_'+p[1];deg[q]=(deg[q]||0)+1;});});
    var open=false,fork=false;for(var q in deg){if(deg[q]===1)open=true;if(deg[q]>2)fork=true;}
    var okc=0,tot=0,over=false,r,c;for(r=0;r<R;r++)for(c=0;c<Cc;c++){var v=clue[r*Cc+c];if(v<0)continue;tot++;var m=0;edgesOf(r,c).forEach(function(e){if(on[e])m++;});if(m===v)okc++;if(m>v)over=true;}
    var one=false;if(ks.length&&!open&&!fork){var adj={};ks.forEach(function(k){var e=ends(k),a=e[0][0]+'_'+e[0][1],b=e[1][0]+'_'+e[1][1];(adj[a]=adj[a]||[]).push(b);(adj[b]=adj[b]||[]).push(a);});
      var s0=Object.keys(adj)[0],seen={},st2=[s0],n=0;seen[s0]=1;while(st2.length){var p=st2.pop();n++;adj[p].forEach(function(z){if(!seen[z]){seen[z]=1;st2.push(z);}});}one=n===Object.keys(adj).length;}
    return {n:ks.length,open:open,fork:fork,one:one,okc:okc,tot:tot,over:over};}
  function redraw(msg){var k;for(k in ls){var o=on[k];ls[k].setAttribute('stroke',o?'#ffd860':'#4a4a6a');ls[k].setAttribute('stroke-width',o?7:2);}
    var s=check();for(i=0;i<R*Cc;i++){var v=clue[i];clEls[i].textContent=v<0?'':v;var m=0;edgesOf(Math.floor(i/Cc),i%Cc).forEach(function(e){if(on[e])m++;});clEls[i].setAttribute('fill',v<0?'#ffe9b0':m>v?'#ff8a7a':m===v?'#8adf9a':'#ffe9b0');}
    st.textContent=msg||('צלעות בקו: '+s.n+(s.fork?'. יש הסתעפות.':s.open?'. יש קצה חופשי.':'.'));}
  function tap(k){if(g.won)return;on[k]=!on[k];C.sfx('pick');var s=check();
    if(s.n&&!s.open&&!s.fork&&s.one&&s.okc===s.tot){redraw('');g.win('החוט נסגר סביב המגילה. כל המספרים מסתדרים.');return;}
    redraw();}
  g.solve=function(){on={};for(var k in sol)on[k]=true;var s=check();if(s.n&&!s.open&&!s.fork&&s.one&&s.okc===s.tot){redraw('');g.win('החוט נסגר.');}};
  build();gen();
});

/* 1. אולם החנוכה: גלגל ענק צעצוע עם גונדולות; לחיצה מאיצה אותו לכמה שניות */
(function(){
  var g=grp(1.0,0,-42.8,-PI/2);
  var wd=M(0x8a5a2e,.8),br=M(0xb08a3a,.4,.6),cl=[M(0xc0392b,.7),M(0x2e86c1,.7),M(0xd4ac0d,.7),M(0x27ae60,.7)];
  mesh(g,new T.BoxGeometry(.5,.04,.6),wd,0,.02,0);
  [-.12,.12].forEach(function(z){[-1,1].forEach(function(s){var l=mesh(g,new T.BoxGeometry(.035,.8,.035),wd,s*.17,.4,z);l.rotation.z=-s*.2;});});
  mesh(g,new T.CylinderGeometry(.02,.02,.4,6),br,0,.72,0).rotation.x=PI/2;
  var wh=new T.Group();wh.position.set(0,.72,0);g.add(wh);
  [-.1,.1].forEach(function(z){mesh(wh,new T.TorusGeometry(.42,.012,4,28),br,0,0,z);});
  var i;for(i=0;i<4;i++)[-.1,.1].forEach(function(z){var s=mesh(wh,new T.BoxGeometry(.84,.01,.01),br,0,0,z);s.rotation.z=i*PI/4;});
  var gd=[];var gb=new T.BoxGeometry(.1,.08,.1),gr=new T.CylinderGeometry(.003,.003,.04,3);
  for(i=0;i<8;i++){var a=i*PI/4,p=new T.Group();p.position.set(Math.cos(a)*.42,Math.sin(a)*.42,0);wh.add(p);mesh(p,gr,br,0,-.02,0);mesh(p,gb,cl[i%4],0,-.08,0);gd.push(p);}
  var k0=0,sp=.25,lt=0;
  C.items.a96_ferris=function(){k0=now()+5000;C.sfx('chat');C.toast('🎡 הגלגל הענק הקטן מסתובב, והגונדולות מתנדנדות עם הנוסעים הדמיוניים. על הכרטיס כתוב: "הכניסה רק לילדים בני עשרה סנטימטר".');[523,659,784,1047].forEach(function(f,n){tone(f,.18,'triangle',.02,n*.15);});};
  hit('a96_ferris',1.0,.8,-42.8,.5);
  ANI.push(function(t){var q=k0>now(),dt=Math.min(.1,t-lt);lt=t;sp+=((q?1.6:.25)-sp)*.05;wh.rotation.z-=dt*sp;for(var j=0;j<8;j++)gd[j].rotation.z=-wh.rotation.z;});
  feat('ferris','attic_main');
})();

/* 2. המחסן: מראה מתנדנדת על שני עמודים; לחיצה מטה אותה וניצוץ אור חולף עליה */
(function(){
  var g=grp(-5.2,0,-45.2,0);
  var wd=M(0x6a3e1e,.8),br=M(0xb08a3a,.4,.6);
  var gl=new T.MeshStandardMaterial({color:0xbcd2de,roughness:.12,metalness:.35,emissive:0x1c2c3a});
  [-.36,.36].forEach(function(x){mesh(g,new T.BoxGeometry(.05,1.45,.05),wd,x,.73,0);mesh(g,new T.BoxGeometry(.05,.05,.55),wd,x,.03,0);mesh(g,new T.SphereGeometry(.04,6,5),br,x,1.48,0);});
  mesh(g,new T.BoxGeometry(.72,.04,.04),wd,0,1.38,0);
  var pv=new T.Group();pv.position.set(0,.85,0);g.add(pv);
  var fr=mesh(pv,new T.TorusGeometry(.3,.025,5,24),br,0,0,0);fr.scale.y=1.5;
  var mr=mesh(pv,new T.CircleGeometry(.3,24),gl,0,0,.004);mr.scale.y=1.5;
  var gt=mesh(pv,new T.PlaneGeometry(.05,.5),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.0,depthWrite:false}),0,0,.012);gt.rotation.z=.5;
  [-.36,.36].forEach(function(x){mesh(pv,new T.CylinderGeometry(.012,.012,.06,6),br,x,0,0).rotation.z=PI/2;});
  var k0=0;
  C.items.a96_cheval=function(){k0=now()+3600;C.sfx('chat');C.toast('🪞 המראה מתנדנדת על צירה ומחזירה אור מהחלון. בפינה של הזכוכית רשום באצבע בתוך האבק: "אני נראית טוב יותר מבפנים".');tone(1320,.5,'sine',.02);tone(1760,.4,'sine',.015,.12);};
  hit('a96_cheval',-5.2,.9,-45.2,.55);
  ANI.push(function(t){var q=k0>now(),e=q?(k0-now())/3600:0;pv.rotation.x=q?Math.sin((1-e)*18)*.3*e:Math.sin(t*.5)*.01;
    gt.material.opacity=q?Math.max(0,Math.sin((1-e)*PI*3))*.55*e:0;gt.position.x=q?-.2+((1-e)*2.4%1)*.4:0;});
  feat('cheval','attic_store');
})();

/* 3. גרם המדרגות: שרשרת נורות צבעוניות תלויה על הקיר; לחיצה מחליפה את תבנית ההבהוב */
(function(){
  var g=grp(-9.75,2.3,-35.68,0);
  var wire=M(0x222222,.6),N=8,i,bu=[],ms=[],cols=[0xff5a4a,0xffc83a,0x5ad06a,0x4aa8ff,0xc86aff];
  for(i=0;i<N;i++){var x=-1.3+i*(2.6/(N-1)),y=-.16*(1-Math.pow(x/1.4,2));
    var m=new T.MeshBasicMaterial({color:cols[i%5]});ms.push(m);var b=mesh(g,new T.SphereGeometry(.05,8,6),m,x,y-.08,0);b.scale.y=1.25;bu.push(b);
    mesh(g,new T.CylinderGeometry(.015,.015,.04,5),wire,x,y-.015,0);
    if(i<N-1){var x2=-1.3+(i+1)*(2.6/(N-1)),y2=-.16*(1-Math.pow(x2/1.4,2)),dx=x2-x,dy=y2-y,L=Math.sqrt(dx*dx+dy*dy);var s=mesh(g,new T.BoxGeometry(L,.006,.006),wire,(x+x2)/2,(y+y2)/2,0);s.rotation.z=Math.atan2(dy,dx);}}
  mesh(g,new T.SphereGeometry(.03,6,5),wire,-1.4,0,0);mesh(g,new T.SphereGeometry(.03,6,5),wire,1.4,0,0);
  var mode=0,k0=0,fx=0;
  C.items.a96_bulbs=function(){mode=(mode+1)%4;k0=now()+900;C.sfx('chat');C.toast(['💡 שרשרת הנורות רצה בשורה. מישהו תלה אותה ב-1987 ואף אחד לא העז להוריד.','💡 הנורות מהבהבות לסירוגין, כמו מועדון קטן לעכברים.','💡 כל הנורות דולקות ביחד בצבע חם של חנוכה.','💡 הצבעים זורמים לאורך החוט כמו קשת קטנה.'][mode]);tone(440+mode*110,.15,'square',.012);tone(660+mode*110,.2,'square',.012,.12);};
  hit('a96_bulbs',-9.75,2.1,-35.6,.7);
  ANI.push(function(t){var j,c=new T.Color();for(j=0;j<N;j++){var h;
      if(mode===0){h=((Math.floor(t*6)%N)===j)?1:.18;}
      else if(mode===1){h=((Math.floor(t*2.5)+j)%2)?1:.15;}
      else if(mode===2){h=.85+Math.sin(t*3+j)*.08;}
      else h=.9;
      var col=mode===2?0xffb04a:cols[(mode===3?j+Math.floor(t*3):j)%5];c.setHex(col).multiplyScalar(h);ms[j].color.copy(c);}});
  feat('bulbs','attic_stairs');
})();

/* 4. הגניזה: דקל בעציץ חרס; לחיצה מטלטלת את העלים */
(function(){
  var g=grp(11.0,0,-36.65,0);
  var tc=M(0xb5603a,.9),tr=M(0x7a5a3a,.9),lf=M(0x2f8a3a,.8),lf2=M(0x3fa04a,.8),co=M(0x5a3a1a,.8);
  mesh(g,new T.CylinderGeometry(.2,.15,.3,10),tc,0,.15,0);mesh(g,new T.CylinderGeometry(.21,.21,.04,10),tc,0,.31,0);
  mesh(g,new T.CylinderGeometry(.18,.18,.01,10),M(0x3a2a1a,1),0,.325,0);
  var i;for(i=0;i<6;i++){var y=.34+i*.19,lean=i*.025;mesh(g,new T.CylinderGeometry(.04-i*.002,.045-i*.002,.2,6),tr,lean,y+.08,0).rotation.z=-.07;}
  var top=new T.Group();top.position.set(.15,1.5,0);g.add(top);
  var fr=[],leafG=new T.ConeGeometry(.07,.8,4);
  for(i=0;i<7;i++){var a=new T.Group();a.rotation.y=i*PI*2/7;top.add(a);var p=new T.Group();a.add(p);p.rotation.x=1.15+(i%2)*.15;
    var l=mesh(p,leafG,i%2?lf:lf2,0,.4,0);l.scale.z=.25;fr.push(p);}
  mesh(top,new T.SphereGeometry(.07,6,5),co,.05,-.06,.04);mesh(top,new T.SphereGeometry(.07,6,5),co,-.05,-.07,-.03);
  var k0=0;
  C.items.a96_palm=function(){k0=now()+3500;C.sfx('chat');C.toast('🌴 הדקל הקטן מתנועע כאילו הרוח של איי הקאריביים הגיעה לעליית הגג. בעציץ תקוע שלט: "מים פעם בחודש, חופשה פעם בשנה".');tone(300,.4,'sine',.015);tone(250,.5,'sine',.015,.3);};
  hit('a96_palm',11.0,1.0,-36.65,.55);
  ANI.push(function(t){var q=k0>now(),e=q?(k0-now())/3500:0;for(var j=0;j<7;j++)fr[j].rotation.x=1.15+(j%2)*.15+Math.sin(t*(q?5:.9)+j)*(q?.18*e+.03:.04);top.rotation.z=q?Math.sin(t*4)*.07*e:Math.sin(t*.6)*.01;});
  feat('palm','attic_genizah');
})();
}catch(e){console.warn('r96_attic',e);}
});
