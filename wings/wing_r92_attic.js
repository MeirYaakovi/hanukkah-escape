/* wing_r92_attic: ריצה 92. 2 משחקים (היטורי attic_main, נקודות וקופסאות attic_secret) + 4 עצמים (מחבצה, מגנט פרסה, כלוב קנרית, גלגלת עם ארגז). 50/50 מול הקיים, CASTLE.r92force כופה, CASTLE.r92games[id]. */
addWing('r92_attic', function(C){
try{
var T=C.THREE,FY=7.2,PI=Math.PI;
C.feat=C.feat||[];
function reg(k,room){C.feat['attic_r92_'+k]=room;}
var G=new T.Group();G.position.set(0,FY,0);C.scene.add(G);G.visible=false;G.userData.r92=1;G.userData.noCull=true;
var HITS=[],ANI=[];
function hit(item,x,y,z,r){var h;C.atY(FY,function(){h=C.mkHit(item,x,y,z,r);});h.visible=false;HITS.push(h);return h;}
var MC={};function M(c,r,m){var k=c+'_'+r+'_'+(m||0);return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:c,roughness:r==null?.85:r,metalness:m||0}));}
function B(c){return new T.MeshBasicMaterial({color:c});}
function mesh(g,geo,m,x,y,z,p){var o=new T.Mesh(geo,m);o.position.set(x,y,z);if(p)o.rotation.set(p[0]||0,p[1]||0,p[2]||0);g.add(o);return o;}
function grp(x,y,z,ry){var g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry||0;G.add(g);return g;}
var AC=null;
function tone(f,d,type,v,delay){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),n=AC.createGain(),t0=AC.currentTime+(delay||0);o.type=type||'sine';o.frequency.value=f;n.gain.setValueAtTime(v||.08,t0);n.gain.exponentialRampToValueAtTime(.0005,t0+d);o.connect(n);n.connect(AC.destination);o.start(t0);o.stop(t0+d+.02);}catch(e){}}
var CAM=null,spy=new T.Mesh(new T.PlaneGeometry(.01,.01),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));spy.frustumCulled=false;spy.userData.noCull=true;spy.onBeforeRender=function(r,s,cam){CAM=cam;};C.scene.add(spy);spy.position.set(0,-50,0);
C.winAnim.push(function(t){
  if(!CAM)return;var up=CAM.position.y>4.5&&CAM.position.y<15&&CAM.position.z<-34.05;
  if(G.visible!==up){G.visible=up;HITS.forEach(function(h){h.visible=up;});}
  if(up)for(var i=0;i<ANI.length;i++)ANI[i](t);
});
function now(){return performance.now();}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function head(box,title,sub){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;text-align:center;margin:4px 0',title,box);el('div','font-size:14px;opacity:.85;text-align:center;margin-bottom:8px;line-height:1.4',sub,box);return el('div','text-align:center;font-size:15px;min-height:22px;margin:6px 0',null,box);}
var BT='border-radius:12px;border:2px solid rgba(255,255,255,.25);color:#fff;cursor:pointer;touch-action:manipulation;padding:0;';
function feat(k,room){reg(k,room);C.feats=C.feats||[];C.feats.push('r92:attic-'+k);}
function game(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var f=function(box,done){if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}
    var g=last={dead:false,won:false,tm:[]};
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r92force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  f.roomId=id;f.isR24=true;f.isR92=true;f.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=f;(C.r92games=C.r92games||{})[id]=f;C.feats=C.feats||[];C.feats.push('r92:attic:'+key);reg(key,id);
}





/* משחק 1. אולם החנוכה: "היטורי" 5x5 - מכסים (מכבים) ריבועים כך שאף מספר לא חוזר בשורה או בעמודה */
game('attic_main','game_hitori',function(box,g){
  var N=5,v,sh,sol,cells=[],i,j;
  head(box,'🕯️ כיבוי כפילויות','בכל שורה ובכל עמודה אסור שיישאר מספר שחוזר פעמיים. לחצו על ריבוע כדי לכבות אותו (לחיצה נוספת מחזירה). כללים: שני ריבועים כבויים לא נוגעים זה בזה, וכל הריבועים הדולקים מחוברים ברצף אחד.');
  var st=el('div','text-align:center;font-size:15px;min-height:40px;direction:rtl;line-height:1.4;color:#ffe9b0',null,box);
  var gr=el('div','display:grid;grid-template-columns:repeat(5,54px);gap:6px;justify-content:center;direction:ltr;margin:8px 0',null,box);
  function nb(a,b){return [[a-1,b],[a+1,b],[a,b-1],[a,b+1]].filter(function(p){return p[0]>=0&&p[0]<N&&p[1]>=0&&p[1]<N;});}
  function connected(S){var a,b,t=0,s=null;for(a=0;a<N;a++)for(b=0;b<N;b++)if(!S[a][b]){t++;if(!s)s=[a,b];}
    if(!s)return false;var seen={},q=[s],c=0;seen[s[0]+','+s[1]]=1;
    while(q.length){var p=q.pop();c++;nb(p[0],p[1]).forEach(function(n){var k=n[0]+','+n[1];if(!S[n[0]][n[1]]&&!seen[k]){seen[k]=1;q.push(n);}});}
    return c===t;}
  function gen(){
    var perm=[0,1,2,3,4].sort(function(){return Math.random()-.5;}),sym=[1,2,3,4,5].sort(function(){return Math.random()-.5;}),cp=[0,1,2,3,4].sort(function(){return Math.random()-.5;});
    var L=[];for(i=0;i<N;i++){L.push([]);for(j=0;j<N;j++)L[i].push(sym[(perm[i]+cp[j])%N]);}
    var tries=0,S;
    do{tries++;S=[];for(i=0;i<N;i++)S.push([0,0,0,0,0]);var n=0,k=0;
      while(n<5&&k++<60){var a=Math.floor(Math.random()*N),b=Math.floor(Math.random()*N);if(S[a][b])continue;
        if(nb(a,b).some(function(p){return S[p[0]][p[1]];}))continue;S[a][b]=1;if(!connected(S)){S[a][b]=0;continue;}n++;}
      if(n<4)continue;
      var ok=true;
      for(i=0;i<N&&ok;i++)for(j=0;j<N;j++)if(S[i][j]){var opts=[];for(var q=0;q<N;q++){if(q!==j&&!S[i][q])opts.push(L[i][q]);if(q!==i&&!S[q][j])opts.push(L[q][j]);}
        if(!opts.length){ok=false;break;}L[i][j]=opts[Math.floor(Math.random()*opts.length)];}
      if(ok)break;}while(tries<80);
    return {L:L,S:S};}
  function check(){var bad=0,a,b,c,seenR,seenC;
    for(a=0;a<N;a++){seenR={};seenC={};for(b=0;b<N;b++){if(!sh[a][b]){var k=v[a][b];if(seenR[k])bad++;seenR[k]=1;}if(!sh[b][a]){var k2=v[b][a];if(seenC[k2])bad++;seenC[k2]=1;}}}
    var adj=0;for(a=0;a<N;a++)for(b=0;b<N;b++)if(sh[a][b]&&nb(a,b).some(function(p){return sh[p[0]][p[1]];}))adj++;
    var con=connected(sh);
    return {bad:bad,adj:adj,con:con,ok:bad===0&&adj===0&&con};}
  function paint(){var r=check();
    for(i=0;i<N;i++)for(j=0;j<N;j++){var b=cells[i*N+j];b.textContent=sh[i][j]?'':String(v[i][j]);b.style.background=sh[i][j]?'#15110a':'#7a5a22';b.style.color=sh[i][j]?'#555':'#fff';b.style.boxShadow=sh[i][j]?'inset 0 0 8px #000':'inset 0 0 6px rgba(255,220,140,.35)';}
    st.textContent=r.ok?'':(r.bad?'עדיין יש מספרים שחוזרים בשורה או בעמודה: '+r.bad+'.':'')+(r.adj?' יש ריבועים כבויים שנוגעים.':'')+(!r.con?' הריבועים הדולקים לא מחוברים.':'');
    if(r.ok&&!g.won){C.sfx('pick');g.win('כל הכפילויות כובו. נשארו בולטים רק הנרות היחידים.');}}
  for(i=0;i<N;i++)for(j=0;j<N;j++)(function(a,b){var e=el('button',BT+'height:54px;font-size:22px;font-weight:bold;transition:background .15s',null,gr);e.onclick=function(){if(g.won)return;sh[a][b]=sh[a][b]?0:1;C.sfx('pick');paint();};cells.push(e);})(i,j);
  var nbtn=el('button',BT+'display:block;margin:6px auto;padding:8px 18px;background:#444;font-size:14px','לוח חדש',box);
  function fresh(){var p=gen();v=p.L;sol=p.S;sh=[];for(i=0;i<N;i++)sh.push([0,0,0,0,0]);st.textContent='';paint();}
  nbtn.onclick=function(){if(!g.won)fresh();};
  g.solve=function(){sh=sol.map(function(r){return r.slice();});paint();if(!g.won)g.win('כל הכפילויות כובו.');};
  fresh();
});

/* משחק 2. החדר הסודי: "נקודות וקופסאות" 3x3 מול העכבר. הפותח קו שמשלים קופסה משחק שוב. הרוב מנצח */
game('attic_secret','game_dots',function(box,g){
  var H,V,own,turn,sc,busy,i,j,hb=[],vb=[],bx=[];
  head(box,'🐭 נקודות וקופסאות','לחצו על קו בין שתי נקודות. מי שסוגר קופסה (ארבעה קווים) לוקח אותה ומשחק שוב. מי שסגר יותר קופסאות מתוך תשע מנצח את העכבר.');
  var st=el('div','text-align:center;font-size:15px;min-height:24px;direction:rtl;color:#ffe9b0',null,box);
  var gr=el('div','display:grid;grid-template-columns:22px 60px 22px 60px 22px 60px 22px;grid-auto-rows:auto;justify-content:center;direction:ltr;margin:8px 0',null,box);
  function rowH(r){for(var c=0;c<4;c++){if(c===0||true){}}}
  for(i=0;i<7;i++)for(j=0;j<7;j++){
    var ri=i>>1,cj=j>>1,e;
    if(i%2===0&&j%2===0){e=el('div','width:22px;height:22px;border-radius:50%;background:#ffe9b0;transform:scale(.45)',null,gr);}
    else if(i%2===0){e=el('button','height:22px;border:none;background:rgba(255,255,255,.12);border-radius:6px;margin:0 1px;cursor:pointer;touch-action:manipulation',null,gr);(function(r,c,b){b.onclick=function(){mv(0,r,c);};hb[r*3+c]=b;})(ri,cj,e);}
    else if(j%2===0){e=el('button','width:22px;border:none;background:rgba(255,255,255,.12);border-radius:6px;margin:1px 0;cursor:pointer;touch-action:manipulation',null,gr);(function(r,c,b){b.onclick=function(){mv(1,r,c);};vb[r*4+c]=b;})(ri,cj,e);}
    else{e=el('div','height:60px;display:flex;align-items:center;justify-content:center;font-size:26px',null,gr);bx[ri*3+cj]=e;}
  }
  var nb2=el('button',BT+'display:block;margin:6px auto;padding:8px 18px;background:#444;font-size:14px','משחק חדש',box);
  nb2.onclick=function(){if(!g.won)reset();};
  function sides(r,c){return (H[r*3+c]?1:0)+(H[(r+1)*3+c]?1:0)+(V[r*4+c]?1:0)+(V[r*4+c+1]?1:0);}
  function paint(){var k;for(k=0;k<12;k++){hb[k].style.background=H[k]?(H[k]===1?'#3a9ae0':'#e0803a'):'rgba(255,255,255,.12)';}
    for(k=0;k<12;k++){vb[k].style.background=V[k]?(V[k]===1?'#3a9ae0':'#e0803a'):'rgba(255,255,255,.12)';}
    for(k=0;k<9;k++)bx[k].textContent=own[k]===1?'🕯️':own[k]===2?'🐭':'';
    st.textContent=(turn===0?'התור שלכם. ':'העכבר חושב... ')+'אתם '+sc[0]+' | עכבר '+sc[1];}
  function mark(t,r,c){if(t===0)H[r*3+c]=turn+1;else V[r*4+c]=turn+1;var got=0;
    [[r-1,c],[r,c]].forEach(function(p){if(t===0&&p[0]>=0&&p[0]<3&&p[1]>=0&&p[1]<3&&!own[p[0]*3+p[1]]&&sides(p[0],p[1])===4){own[p[0]*3+p[1]]=turn+1;sc[turn]++;got++;}});
    if(t===1)[[r,c-1],[r,c]].forEach(function(p){if(p[1]>=0&&p[1]<3&&!own[p[0]*3+p[1]]&&sides(p[0],p[1])===4){own[p[0]*3+p[1]]=turn+1;sc[turn]++;got++;}});
    return got;}
  function mv(t,r,c){if(g.won||busy||turn!==0)return;if((t===0?H[r*3+c]:V[r*4+c]))return;
    var got=mark(t,r,c);C.sfx(got?'ok':'pick');paint();if(end())return;if(!got){turn=1;paint();ai();}}
  function end(){if(sc[0]+sc[1]<9)return false;
    if(sc[0]>sc[1]){g.win('הקופסאות שלכן: '+sc[0]+' מול '+sc[1]+'. העכבר מוסר לכם גרגר גבינה ומתכופף.');}
    else{C.sfx('bad');st.textContent='העכבר ניצח '+sc[1]+' מול '+sc[0]+'. מתחילים משחק חדש.';busy=true;g.tm.push(setTimeout(function(){busy=false;reset();},1800));}
    return true;}
  function moves(){var o=[],k;for(k=0;k<12;k++){if(!H[k])o.push([0,Math.floor(k/3),k%3]);if(!V[k])o.push([1,Math.floor(k/4),k%4]);}return o;}
  function afterSides(m){var r=m[1],c=m[2],cnt=0,ps=m[0]===0?[[r-1,c],[r,c]]:[[r,c-1],[r,c]];
    ps.forEach(function(p){if(p[0]>=0&&p[0]<3&&p[1]>=0&&p[1]<3&&!own[p[0]*3+p[1]]){var s=sides(p[0],p[1]);cnt=Math.max(cnt,s+1);}});return cnt;}
  function ai(){busy=true;g.tm.push(setTimeout(function(){if(g.won)return;busy=false;
    var ms=moves(),take=ms.filter(function(m){return afterSides(m)===4;}),safe=ms.filter(function(m){return afterSides(m)<3;}),pick;
    if(take.length&&Math.random()<.85)pick=take[Math.floor(Math.random()*take.length)];
    else if(safe.length&&Math.random()<.85)pick=safe[Math.floor(Math.random()*safe.length)];
    else{var best=9,pool=[];ms.forEach(function(m){var a=afterSides(m);var w=a===4?0:a===3?1:0;if(w<best){best=w;pool=[m];}else if(w===best)pool.push(m);});pick=pool[Math.floor(Math.random()*pool.length)];}
    turn=1;var got=mark(pick[0],pick[1],pick[2]);C.sfx('pick');paint();if(end())return;
    if(got){ai();}else{turn=0;paint();}},650));}
  function reset(){H=[];V=[];own=[];for(i=0;i<12;i++){H.push(0);V.push(0);}sc=[0,0];turn=0;busy=false;paint();}
  g.solve=function(){g.win('הקופסאות שלכן.');};
  reset();
});

function inRoomPos(x,z){return true;}

/* 1. המחסן: מחבצה (מכתש חמאה) מעץ עם חישוקי ברזל ומקבת; לחיצה מזיזה את המקבת מעלה ומטה */
(function(){
  var g=grp(-10.75,0,-39.6,0);
  var wd=M(0x8a5a2e,.88),fe=M(0x333333,.5,.6),i;
  var bd=mesh(g,new T.CylinderGeometry(.16,.21,.62,16),wd,0,.31,0);
  for(i=0;i<16;i++){var a=i/16*PI*2;mesh(g,new T.BoxGeometry(.004,.62,.012),M(0x5a3a1e,.9),Math.cos(a)*(.185+.025*(0)),.31,Math.sin(a)*.185).rotation.y=-a;}
  [.08,.31,.55].forEach(function(y){var r=.21-(.05*(y/.62));var h=mesh(g,new T.TorusGeometry(r-.005+.004,.008,5,22),fe,0,y,0);h.rotation.x=PI/2;});
  mesh(g,new T.CylinderGeometry(.165,.165,.025,16),M(0x7a4a22,.88),0,.635,0);
  var ds=new T.Group();ds.position.set(0,.64,0);g.add(ds);
  mesh(ds,new T.CylinderGeometry(.014,.014,.8,8),M(0xa97a44,.8),0,.18,0);
  mesh(ds,new T.CylinderGeometry(.007,.007,.1,6),M(0xa97a44,.8),0,.58,0).rotation.z=PI/2;
  mesh(ds,new T.CylinderGeometry(.07,.07,.02,12),M(0xa97a44,.8),0,-.18,0);
  var k0=0;
  C.items.a92_churn=function(){k0=now()+3600;C.sfx('chat');C.toast('🧈 המקבת עולה ויורדת בתוך החבית. על המכסה חרוט: "חמאה לסופגניות, לא לפני שמנות מצטברת על פני החלב".');tone(150,.12,'triangle',.05);tone(150,.12,'triangle',.05,.5);tone(150,.12,'triangle',.05,1);tone(150,.12,'triangle',.05,1.5);};
  hit('a92_churn',-10.75,.5,-39.6,.4);
  ANI.push(function(t){var q=k0>now(),e=q?1-(k0-now())/3600:0;ds.position.y=q?.64+Math.abs(Math.sin(e*PI*3.6))*.22-.06:.64;});
  feat('churn','attic_store');
})();

/* 2. הגניזה: מגנט פרסה על מנוף קטן מעל שולחנון עם מסמרים; לחיצה מורידה את המגנט, המסמרים קופצים אליו ונופלים בחזרה */
(function(){
  var g=grp(5.45,0,-37.7,0);
  var wd=M(0x6a4528,.88),i;
  mesh(g,new T.BoxGeometry(.5,.04,.4),wd,0,.72,0);
  [[-.22,-.17],[.22,-.17],[-.22,.17],[.22,.17]].forEach(function(p){mesh(g,new T.BoxGeometry(.04,.72,.04),wd,p[0],.36,p[1]);});
  mesh(g,new T.CylinderGeometry(.015,.015,.62,6),M(0x333333,.5,.6),-.2,1.05,-.15);
  mesh(g,new T.BoxGeometry(.36,.015,.02),M(0x333333,.5,.6),-.02,1.36,-.15);
  var mg=new T.Group();mg.position.set(0,1.0,-.0);g.add(mg);
  var str=mesh(g,new T.CylinderGeometry(.003,.003,1,4),M(0x222222,.6),0,1.2,-.15);
  var arc=mesh(mg,new T.TorusGeometry(.05,.017,8,16,PI),M(0xaa2222,.4,.3),0,.05,0);arc.rotation.z=0;
  mesh(mg,new T.BoxGeometry(.034,.06,.034),M(0xc0c0c8,.3,.8),-.05,-.008,0);mesh(mg,new T.BoxGeometry(.034,.06,.034),M(0xc0c0c8,.3,.8),.05,-.008,0);
  mesh(mg,new T.TorusGeometry(.008,.003,4,8),M(0x333333,.5,.6),0,.11,0);
  var nails=[],ng=new T.CylinderGeometry(.0025,.0025,.07,5),nm=M(0x55565a,.4,.8),ox=[];
  for(i=0;i<8;i++){var n=new T.Mesh(ng,nm);var px=-.11+i*.03+Math.sin(i*3)*.01,pz=Math.cos(i*5)*.07;n.position.set(px,.74,pz);n.rotation.set(PI/2,0,i*.9);g.add(n);ox.push([px,pz,i*.9]);nails.push(n);}
  var k0=0,D=4200;
  function sm(x){x=Math.max(0,Math.min(1,x));return x*x*(3-2*x);}
  C.items.a92_magnet=function(){k0=now()+D;C.sfx('chat');C.toast('🧲 המגנט יורד, המסמרים קופצים אליו ונצמדים, ואז הוא עולה והם נופלים חזרה. מתחת לשולחנון מודבק פתק: "פעם דיברו על כוח שאין לו שם. עכשיו קוראים לו מגנטיות".');tone(300,.06,'square',.02);tone(900,.05,'square',.02,1.1);tone(900,.05,'square',.02,1.2);tone(300,.1,'triangle',.03,3.1);};
  hit('a92_magnet',5.45,.95,-37.7,.4);
  ANI.push(function(t){var q=k0>now(),e=q?1-(k0-now())/D:0,my=1.0,s=0,j;
    if(q){my=1.0-.2*sm(e/.25)+.2*sm((e-.45)/.2);s=e<.28?0:e<.4?sm((e-.28)/.12):e<.85?1:1-((e-.85)/.15)*((e-.85)/.15)*1;if(e>.85)s=Math.max(0,1-(e-.85)/.15);}
    mg.position.y=my;str.scale.y=1.36-my-.08;str.position.y=my+.08+(1.36-my-.08)/2+0;
    for(j=0;j<8;j++){var n=nails[j],tx=(j-3.5)*.012,ty=my-.045+(j%2)*.03-.01+.0;
      if(s>0){var f=s;n.position.set(ox[j][0]*(1-f)+tx*f,.74*(1-f)+(ty)*f,ox[j][1]*(1-f));n.rotation.set(PI/2*(1-f)+.05*f,0,ox[j][2]*(1-f));if(f>.5)n.rotation.x=PI/2*(1-f)*2+0;}
      else{n.position.set(ox[j][0],.74,ox[j][1]);n.rotation.set(PI/2,0,ox[j][2]);}}});
  feat('magnet','attic_genizah');
})();

/* 3. אולם הכניסה: כלוב קנרית מפליז תלוי מהתקרה בשרשרת; לחיצה מקפיצה את הקנרית בין המוטות והיא שרה */
(function(){
  var g=grp(1.9,0,-36.95,0);
  var br=M(0xb8923a,.35,.8),i;
  var cg=new T.Group();cg.position.set(0,1.95,0);g.add(cg);
  var chain=mesh(g,new T.CylinderGeometry(.004,.004,.8,4),M(0x6a5a2a,.5,.6),0,2.8,0);
  mesh(cg,new T.CylinderGeometry(.14,.14,.02,20),br,0,0,0);
  for(i=0;i<22;i++){var a=i/22*PI*2;mesh(cg,new T.CylinderGeometry(.0022,.0022,.3,3),br,Math.cos(a)*.135,.16,Math.sin(a)*.135);}
  var tr=mesh(cg,new T.TorusGeometry(.135,.004,4,22),br,0,.31,0);tr.rotation.x=PI/2;
  var dome=mesh(cg,new T.SphereGeometry(.14,16,5,0,PI*2,0,PI/2),new T.MeshStandardMaterial({color:0xb8923a,roughness:.35,metalness:.8,wireframe:true}),0,.31,0);
  mesh(cg,new T.SphereGeometry(.016,8,6),br,0,.46,0);
  mesh(cg,new T.CylinderGeometry(.003,.003,.27,4),br,0,.46,0).position.y=.6;
  var pr=mesh(cg,new T.CylinderGeometry(.005,.005,.24,5),M(0x8a5a2e,.8),0,.1,0);pr.rotation.z=PI/2;
  var bird=new T.Group();bird.position.set(.04,.145,0);cg.add(bird);
  var yl=M(0xf0c820,.8);
  var bd=mesh(bird,new T.SphereGeometry(.036,10,8),yl,0,.02,0);bd.scale.set(1.3,1,.9);
  mesh(bird,new T.SphereGeometry(.024,8,6),yl,.03,.06,0);
  mesh(bird,new T.ConeGeometry(.007,.02,5),M(0xd07a20,.6),.055,.06,0).rotation.z=-PI/2;
  mesh(bird,new T.BoxGeometry(.06,.006,.03),M(0xd8aa10,.8),-.06,.0,0).rotation.z=.25;
  mesh(bird,new T.SphereGeometry(.004,5,4),M(0x111111,.3),.045,.07,.014);
  mesh(cg,new T.BoxGeometry(.04,.025,.03),M(0xe8e0c8,.7),-.1,.05,0);
  var k0=0,D=3800;
  C.items.a92_cage=function(){k0=now()+D;C.sfx('chat');C.toast('🐤 הקנרית קופצת בין המוטות ושרה, והכלוב מתנדנד קלות. על שרשרת הכלוב תלוי תג קטן: "שרה רק כשיש אור".');for(var q=0;q<10;q++)tone(2200+(q%3)*350+Math.random()*200,.07,'sine',.02,q*.17);};
  hit('a92_cage',1.9,2.15,-36.95,.45);
  ANI.push(function(t){var q=k0>now(),e=q?1-(k0-now())/D:0;
    var sw=q?Math.sin(e*PI*5)*.06*(1-e):Math.sin(t*.7)*.01;cg.rotation.z=sw;cg.rotation.x=q?Math.cos(e*PI*4)*.03*(1-e):0;
    bird.position.x=q?Math.sin(e*PI*6)*.07:.04;bird.position.y=.145+(q?Math.abs(Math.sin(e*PI*12))*.045:0);bird.rotation.y=q&&Math.cos(e*PI*6)<0?PI:0;bird.rotation.z=q?Math.sin(e*PI*24)*.12:0;});
  feat('cage','attic_hall');
})();

/* 4. המחסן: גלגלת מתקרה עם חבל, ארגז עץ בצד אחד ושק חול בצד שני; לחיצה מושכת את הארגז למעלה ובחזרה */
(function(){
  var g=grp(-8.5,0,-39.1,0),i;
  var rp=M(0xb8a070,.95),wd=M(0x8a6a3a,.88),HY=2.75,R=.2;
  mesh(g,new T.BoxGeometry(.28,.04,.1),M(0x2a2a2a,.5,.6),0,3.18,0);
  mesh(g,new T.BoxGeometry(.03,.4,.08),M(0x2a2a2a,.5,.6),0,2.99,0);
  var wl=new T.Group();wl.position.set(0,HY+.04,0);g.add(wl);
  var wc=mesh(wl,new T.TorusGeometry(R-.012,.014,6,28),M(0x333333,.45,.7),0,0,0);for(i=0;i<4;i++)mesh(wl,new T.BoxGeometry(.012,R*2-.02,.02),M(0x555555,.4,.7),0,0,0).rotation.z=i*PI/4;
  mesh(wl,new T.CylinderGeometry(.012,.012,.07,6),M(0x555555,.4,.7),0,0,0).rotation.x=PI/2;
  var ra=mesh(g,new T.CylinderGeometry(.007,.007,1,5),rp,-R,2,0),rb=mesh(g,new T.CylinderGeometry(.007,.007,1,5),rp,R,2,0);
  var cr=new T.Group();g.add(cr);
  mesh(cr,new T.BoxGeometry(.34,.28,.34),wd,0,0,0);
  [-.13,.13].forEach(function(x){mesh(cr,new T.BoxGeometry(.03,.285,.345),M(0x5a3a1e,.9),x,0,0);});
  var sc=mesh(cr,new T.BoxGeometry(.345,.025,.345),M(0x5a3a1e,.9),0,0,0);sc.rotation.y=0;
  var bg=new T.Group();g.add(bg);
  var sk=mesh(bg,new T.SphereGeometry(.12,12,10),M(0xa89870,.95),0,0,0);sk.scale.set(1,1.1,1);
  mesh(bg,new T.CylinderGeometry(.03,.05,.04,8),M(0x7a6a44,.95),0,.13,0);
  var k0=0,D=4200,YB=1.2;
  function sm(x){x=Math.max(0,Math.min(1,x));return x*x*(3-2*x);}
  function place(h){var cy=YB+h,top=cy+.16,L1=HY+.04-top,by=HY+.04-(2.3-L1)-.19+0;
    var Lb=2.3-L1;ra.scale.y=Math.max(.01,L1);ra.position.set(-R,top+L1/2,0);
    var btop=HY+.04-Lb;rb.scale.y=Math.max(.01,Lb);rb.position.set(R,btop+Lb/2,0);
    cr.position.set(-R,cy,0);bg.position.set(R,btop-.15,0);wl.rotation.z=-h*9;}
  place(0);
  C.items.a92_pulley=function(){k0=now()+D;C.sfx('chat');C.toast('📦 החבל מסתובב על הגלגלת, הארגז עולה והשק יורד. חרוט על הארגז: "גלגלת אחת חוסכת מאמץ, לא משקל".');tone(260,.2,'sawtooth',.012);tone(280,.2,'sawtooth',.012,.5);tone(300,.2,'sawtooth',.012,1);tone(150,.1,'triangle',.05,2.9);tone(120,.12,'triangle',.05,4);};
  hit('a92_pulley',-8.7,1.3,-39.1,.5);
  ANI.push(function(t){var q=k0>now(),e=q?1-(k0-now())/D:0;place(q?(e<.35?sm(e/.35):e<.6?1:1-sm((e-.6)/.4))*.55:0);});
  feat('pulley','attic_store');
})();
}catch(e){console.warn('r92_attic',e);}
});
