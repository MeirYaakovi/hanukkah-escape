/* wing_r62_attic: ריצה 62 - עליית הגג. 2 משחקי חדר (attic_hall "מיזוג הלהבות" 2048, attic_obs "ארבע נרות בשורה" מול ינשוף) + 4 עצמים (a62_*). */
addWing('r62_attic', function(C){
try{
var T=C.THREE,FY=7.2,PI=Math.PI;
C.feat=C.feat||[];
function reg(k,room){C.feat['attic_r62_'+k]=room;}
var G=new T.Group();G.position.set(0,FY,0);C.scene.add(G);G.visible=false;
var HITS=[],ANI=[];
function hit(item,x,y,z,r){var h;C.atY(FY,function(){h=C.mkHit(item,x,y,z,r);});h.visible=false;HITS.push(h);return h;}
var MC={};function M(c,r,m){var k=c+'_'+r+'_'+(m||0);return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:c,roughness:r==null?.85:r,metalness:m||0}));}
function mesh(g,geo,m,x,y,z,p){var o=new T.Mesh(geo,m);o.position.set(x,y,z);if(p)o.rotation.set(p[0]||0,p[1]||0,p[2]||0);g.add(o);return o;}
function grp(x,y,z,ry,par){var g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry||0;(par||G).add(g);return g;}
var GB=new T.BoxGeometry(1,1,1),GS=new T.SphereGeometry(1,10,8),GC=new T.CylinderGeometry(1,1,1,10);
function bx(g,w,h,d,m,x,y,z,p){var o=mesh(g,GB,m,x,y,z,p);o.scale.set(w,h,d);return o;}
function sp(g,rx,ry,rz,m,x,y,z){var o=mesh(g,GS,m,x,y,z);o.scale.set(rx,ry,rz);return o;}
function cy(g,rt,h,m,x,y,z,p){var o=mesh(g,GC,m,x,y,z,p);o.scale.set(rt,h,rt);return o;}
var AC=null;
function tone(f,d,type,v,delay){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),n=AC.createGain(),t0=AC.currentTime+(delay||0);o.type=type||'sine';o.frequency.value=f;n.gain.setValueAtTime(v||.08,t0);n.gain.exponentialRampToValueAtTime(.0005,t0+d);o.connect(n);n.connect(AC.destination);o.start(t0);o.stop(t0+d+.02);}catch(e){}}
var CAM=null,spy=new T.Mesh(new T.PlaneGeometry(.01,.01),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));spy.frustumCulled=false;spy.onBeforeRender=function(r,s,cam){CAM=cam;};C.scene.add(spy);spy.position.set(0,-50,0);
C.winAnim.push(function(t){
  if(!CAM)return;var up=CAM.position.y>4.5&&CAM.position.y<15&&CAM.position.z<-34.05;
  if(G.visible!==up){G.visible=up;HITS.forEach(function(h){h.visible=up;});}
  if(up)for(var i=0;i<ANI.length;i++)ANI[i](t);
});
function inRoom(b){return !!CAM&&CAM.position.x>b[0]-.3&&CAM.position.x<b[1]+.3&&CAM.position.z>b[2]-.3&&CAM.position.z<b[3]+.3;}
function now(){return performance.now();}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function head(box,title,sub){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;text-align:center;margin:4px 0',title,box);el('div','font-size:14px;opacity:.85;text-align:center;margin-bottom:8px;line-height:1.4',sub,box);}
var BT='border-radius:12px;border:2px solid rgba(255,255,255,.25);color:#fff;cursor:pointer;touch-action:manipulation;padding:0;';
function game(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var f=function(box,done){if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}
    var g=last={dead:false,won:false,tm:[]};
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r62force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  f.roomId=id;f.isR62=true;f.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=f;(C.r62games=C.r62games||{})[id]=f;C.feats=C.feats||[];C.feats.push('r62:attic:'+key);reg(key,id);
}
function feat(k,room){C.feats=C.feats||[];C.feats.push('r62:attic:'+k);reg(k,room);}
var RB={main:[-2.65,2.65,-45.65,-40.35],genizah:[3.35,11.65,-41.65,-36.35],store:[-11.65,-3.35,-45.65,-36.35],roof:[6,11.65,-51.65,-46.35]};

/* 1. אולם הכניסה: "מיזוג הלהבות" - 2048 קטן, מגיעים ל-🕎 */
game('attic_hall','merge',function(box,g){
  head(box,'🕯️ מיזוג הלהבות','החליקו (או לחצו על החיצים). שתי להבות זהות מתמזגות לגדולה יותר. הגיעו אל 🕎 (64) כדי לפתוח את הדלת.');
  var stat=el('div','text-align:center;font-size:15px;color:#bfe3ff;min-height:22px;margin-bottom:4px',null,box);
  var IC=['','🕯️','🔥','✨','⭐','🌟','🕎'],BG=['#16244a','#3a3a5a','#5a4a2a','#7a5a1a','#8a6a10','#a07a10','#c8902a'];
  var b,cells=[],over=false;
  var grid=el('div','direction:ltr;display:grid;grid-template-columns:repeat(4,58px);gap:5px;margin:6px auto;width:fit-content;touch-action:none;padding:6px;border-radius:12px;background:#0c1630',null,box);
  for(var i=0;i<16;i++)cells.push(el('div','width:58px;height:58px;border-radius:8px;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:24px;line-height:1.05;color:#fff',null,grid));
  function lv(n){return n?Math.round(Math.log(n)/Math.LN2):0;}
  function paint(){var mx=0;for(var i=0;i<16;i++){var v=b[i],c=cells[i],l=lv(v);if(v>mx)mx=v;c.style.background=BG[Math.min(6,l)];c.textContent='';if(v){el('div','',IC[Math.min(6,l)],c);el('div','font-size:12px;opacity:.85',String(v),c);}}
    stat.textContent=over?'נתקעתם. מתחילים מחדש...':'הלהבה הגבוהה ביותר: '+(mx||0);}
  function spawn(){var e=[];for(var i=0;i<16;i++)if(!b[i])e.push(i);if(!e.length)return;b[e[Math.floor(Math.random()*e.length)]]=Math.random()<.9?2:4;}
  function reset(){b=[];for(var i=0;i<16;i++)b.push(0);over=false;spawn();spawn();paint();}
  function line(a){var r=a.filter(function(x){return x;}),o=[],i;for(i=0;i<r.length;i++){if(r[i]===r[i+1]){o.push(r[i]*2);i++;}else o.push(r[i]);}while(o.length<4)o.push(0);return o;}
  function idx(d,k,j){/* d:0 שמאלה 1 ימינה 2 למעלה 3 למטה; k שורה/עמודה, j מקום */
    return d===0?k*4+j:d===1?k*4+(3-j):d===2?j*4+k:(3-j)*4+k;}
  function canMove(){for(var d=0;d<4;d++)for(var k=0;k<4;k++){var a=[],j;for(j=0;j<4;j++)a.push(b[idx(d,k,j)]);var o=line(a);for(j=0;j<4;j++)if(o[j]!==a[j])return true;}return false;}
  function move(d){if(g.won||over)return;var ch=false,k,j;
    for(k=0;k<4;k++){var a=[];for(j=0;j<4;j++)a.push(b[idx(d,k,j)]);var o=line(a);for(j=0;j<4;j++){if(o[j]!==a[j])ch=true;b[idx(d,k,j)]=o[j];}}
    if(!ch){C.sfx('bad');return;}
    tone(300+lv(Math.max.apply(null,b))*70,.08,'triangle',.04);spawn();paint();
    if(b.indexOf(64)>=0){C.sfx('ok');g.win('הלהבות התמזגו לחנוכייה גדולה! הדלת נפתחת.');return;}
    if(!canMove()){over=true;paint();C.sfx('bad');g.tm.push(setTimeout(function(){if(!g.dead)reset();},1300));}}
  var sx=0,sy=0;
  grid.addEventListener('touchstart',function(e){var t=e.touches[0];sx=t.clientX;sy=t.clientY;},{passive:true});
  grid.addEventListener('touchend',function(e){var t=e.changedTouches[0],dx=t.clientX-sx,dy=t.clientY-sy;if(Math.max(Math.abs(dx),Math.abs(dy))<24)return;
    if(Math.abs(dx)>Math.abs(dy))move(dx<0?0:1);else move(dy<0?2:3);},{passive:true});
  var pad=el('div','direction:ltr;display:grid;grid-template-columns:repeat(3,56px);gap:6px;justify-content:center;margin:8px auto',null,box);
  [['',-1],['▲',2],['',-1],['◀',0],['▼',3],['▶',1]].forEach(function(a){
    if(a[1]<0){el('div','',null,pad);return;}
    var bt=el('button',BT+'height:48px;font-size:22px;background:#2a3f7a',a[0],pad);bt.onclick=function(){move(a[1]);};});
  var kd=function(e){if(g.dead||!box.isConnected){document.removeEventListener('keydown',kd);return;}var m={ArrowLeft:0,ArrowRight:1,ArrowUp:2,ArrowDown:3}[e.key];if(m!=null){e.preventDefault();move(m);}};
  document.addEventListener('keydown',kd);
  var rs=el('button',BT+'display:block;margin:4px auto;padding:8px 22px;font-size:15px;background:#6a3a2a','מחדש',box);rs.onclick=reset;
  reset();
  g.solve=function(){b[0]=32;b[1]=32;paint();move(0);if(!g.won)g.win('הלהבות התמזגו לחנוכייה גדולה! הדלת נפתחת.');};
});

/* 2. המצפה: "ארבע נרות בשורה" מול ינשוף */
game('attic_obs','four',function(box,g){
  head(box,'🦉 ארבע נרות בשורה','לחצו על עמודה כדי להפיל נר 🕯️. ארבעה ברצף (שורה, עמודה או אלכסון) מנצחים. הינשוף 🦉 משחק נגדכם ויודע לחסום.');
  var stat=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:22px;margin-bottom:4px',null,box);
  var R=6,Cc=7,b,cells=[],lock=false,wins=0;
  var grid=el('div','direction:ltr;display:grid;grid-template-columns:repeat(7,38px);gap:3px;margin:6px auto;width:fit-content;padding:6px;border-radius:12px;background:#1a2f6a',null,box);
  var i;
  for(i=0;i<R*Cc;i++){(function(i){var c=el('div','width:38px;height:38px;border-radius:50%;background:#0c1630;display:flex;align-items:center;justify-content:center;font-size:22px;cursor:pointer;touch-action:manipulation',null,grid);c.onclick=function(){play(i%Cc);};cells.push(c);})(i);}
  function reset(){b=[];for(var i=0;i<R*Cc;i++)b.push(0);lock=false;paint();stat.textContent='תורכם';}
  function paint(){for(var i=0;i<R*Cc;i++){var c=cells[i],v=b[i];c.textContent=v===1?'🕯️':v===2?'🦉':'';c.style.background=v===1?'#7a5a10':v===2?'#4a3a5a':'#0c1630';}}
  function drop(bd,c,p){for(var r=R-1;r>=0;r--)if(!bd[r*Cc+c]){bd[r*Cc+c]=p;return r;}return -1;}
  function four(bd,p){var D=[[0,1],[1,0],[1,1],[1,-1]],r,c,k,d;
    for(r=0;r<R;r++)for(c=0;c<Cc;c++)for(d=0;d<4;d++){var ok=true;for(k=0;k<4;k++){var rr=r+D[d][0]*k,cc=c+D[d][1]*k;if(rr<0||rr>=R||cc<0||cc>=Cc||bd[rr*Cc+cc]!==p){ok=false;break;}}if(ok)return true;}
    return false;}
  function full(bd){for(var c=0;c<Cc;c++)if(!bd[c])return false;return true;}
  function wins1(c,p){var t=b.slice();if(drop(t,c,p)<0)return false;return four(t,p);}
  function owl(){var o=[3,2,4,1,5,0,6].filter(function(c){return !b[c];}),c,k;
    for(k=0;k<o.length;k++)if(wins1(o[k],2))return o[k];
    if(Math.random()>.12)for(k=0;k<o.length;k++)if(wins1(o[k],1))return o[k];
    var safe=o.filter(function(c){var t=b.slice();var r=drop(t,c,2);if(r<=0)return true;return !wins1(c,1);});
    var pool=safe.length?safe:o;
    return Math.random()<.35?pool[Math.floor(Math.random()*pool.length)]:pool[0];}
  function endRound(msg){lock=true;stat.textContent=msg;g.tm.push(setTimeout(function(){if(!g.dead)reset();},1500));}
  function play(c){if(g.won||lock)return;if(drop(b,c,1)<0){C.sfx('bad');return;}paint();tone(420,.08,'sine',.04);
    if(four(b,1)){C.sfx('ok');g.win('ארבעה נרות בשורה! הינשוף משתחווה והדלת נפתחת.');return;}
    if(full(b)){endRound('תיקו. מנסים שוב...');return;}
    lock=true;stat.textContent='הינשוף חושב...';
    g.tm.push(setTimeout(function(){if(g.dead)return;var oc=owl();drop(b,oc,2);paint();tone(260,.1,'triangle',.05);
      if(four(b,2)){C.sfx('bad');endRound('הינשוף ניצח. מתחילים מחדש...');return;}
      if(full(b)){endRound('תיקו. מנסים שוב...');return;}
      lock=false;stat.textContent='תורכם';},550));}
  var rs=el('button',BT+'display:block;margin:6px auto;padding:8px 22px;font-size:15px;background:#6a3a2a','מחדש',box);rs.onclick=reset;
  reset();
  g.solve=function(){g.win('ארבעה נרות בשורה! הינשוף משתחווה והדלת נפתחת.');};
});

/* 3. אולם החנוכה: קסילופון קטן */
(function(){
  var g=grp(.7,0,-41.5,-PI/2),wd=M(0x6a4a2a,.8);
  var i,cols=[0xc03030,0xe08a20,0xe0c030,0x3a9a4a,0x2f7aba,0x8a4aa0],bars=[],mats=[];
  [[-.3,-.1],[.3,-.1],[-.3,.1],[.3,.1]].forEach(function(p){cy(g,.025,.42,wd,p[0],.21,p[1]);});
  bx(g,.7,.03,.04,wd,0,.43,-.1);bx(g,.7,.03,.04,wd,0,.43,.1);
  for(i=0;i<6;i++){var m=new T.MeshStandardMaterial({color:cols[i],roughness:.5,emissive:0x000000});mats.push(m);var L=.34-i*.025;
    var bar=bx(g,.08,.025,L,m,-.25+i*.1,.47,0);bars.push(bar);}
  var ml=M(0xd8c898,.7);
  cy(g,.006,.3,ml,-.1,.5,.2,[0,0,PI/2]);cy(g,.006,.3,ml,.1,.5,.2,[0,0,PI/2]);
  sp(g,.02,.02,.02,M(0xb03030,.6),-.26,.5,.2);sp(g,.02,.02,.02,M(0xb03030,.6),.06,.5,.2);
  var FQ=[392,440,494,587,659,784],k0=0;
  C.items.a62_xylophone=function(){k0=now();C.sfx('chat');C.toast('🎼 קסילופון קטן. מישהו ניסה לנגן עליו "מעוז צור", ועצר אחרי שש תיבות כי נגמרו לו הצלילים.');for(var j=0;j<6;j++)tone(FQ[j],.25,'triangle',.05,j*.18);};
  hit('a62_xylophone',.7,.5,-41.5,.5);
  ANI.push(function(t){if(!inRoom(RB.main))return;var e=now()-k0;
    for(var j=0;j<6;j++){var q=e-j*180,on=q>=0&&q<260;bars[j].position.y=.47+(on?.015:0);mats[j].emissive.setHex(on?0x553311:0);}});
  feat('xylophone','attic_main');
})();


/* 5. המחסן: אופני גלגל גבוה */
(function(){
  var g=grp(-10.4,0,-42.65,0),mt=M(0x3a3a42,.4,.6),rd=M(0xa02a2a,.5,.2),br=M(0xc8a040,.35,.5);
  var TG=new T.TorusGeometry(1,.05,6,22);
  function wheel(r,y,z){var w=new T.Group();w.position.set(0,y,z);g.add(w);
    var tr=mesh(w,TG,M(0x222226,.8),0,0,0,[0,PI/2,0]);tr.scale.set(r,r,r*1.2);
    cy(w,.03,.1,mt,0,0,0,[0,0,PI/2]);
    for(var i=0;i<4;i++)bx(w,.008,2*r-.02,.008,mt,0,0,0,[i*PI/4,0,0]);return w;}
  var big=wheel(.5,.52,.05),small=wheel(.17,.18,-.78);
  cy(g,.012,.55,mt,.06,.78,.05);cy(g,.012,.55,mt,-.06,.78,.05);
  bx(g,.46,.025,.025,mt,0,1.05,.05);
  cy(g,.012,.06,rd,.22,1.05,.05,[0,0,PI/2]);cy(g,.012,.06,rd,-.22,1.05,.05,[0,0,PI/2]);
  cy(g,.014,1.17,mt,0,.6,-.37,[.79,0,0]);
  bx(g,.14,.04,.2,rd,0,1.0,-.2);
  sp(g,.022,.022,.022,br,.12,1.1,.05);
  var spin=0,v=0,lt=0;
  C.items.a62_penny=function(){v=14;C.sfx('chat');C.toast('🚲 אופני גלגל גבוה. הרוכב נעלם לפני שנה, והפעמון עדיין ממשיך להתלונן.');tone(1500,.25,'sine',.05);tone(1500,.25,'sine',.05,.18);};
  hit('a62_penny',-10.4,.7,-42.65,.65);
  ANI.push(function(t){var dt=Math.min(.1,Math.abs(t-lt));lt=t;if(v<.02||!inRoom(RB.store)){if(v<.02)v=0;return;}
    spin-=v*dt;big.rotation.x=spin;small.rotation.x=spin*2.9;v*=Math.pow(.45,dt);});
  feat('penny','attic_store');
})();

/* 6. גג הטירה: כוורת קש עם דבורים */
(function(){
  var g=grp(8.3,3,-50.4,.3),st=M(0xd8b050,.95),wd=M(0x6a4a2a,.85);
  bx(g,.5,.04,.5,wd,0,.4,0);[[-.2,-.2],[.2,-.2],[-.2,.2],[.2,.2]].forEach(function(p){cy(g,.025,.4,wd,p[0],.2,p[1]);});
  var rs=[.2,.19,.16,.12,.07],hs=.1;
  for(var i=0;i<5;i++)cy(g,rs[i],hs,i%2?M(0xc8a040,.95):st,0,.46+i*.085,0);
  sp(g,.03,.03,.03,st,0,.9,0);
  sp(g,.05,.04,.01,M(0x1a1008,.9),0,.52,.19);
  var bees=[],bm=M(0xf0c020,.6),bk=M(0x222222,.6),i2;
  for(i2=0;i2<5;i2++){var b=new T.Group();g.add(b);sp(b,.022,.016,.016,bm,0,0,0);bx(b,.006,.018,.017,bk,0,0,0);bees.push(b);}
  var k0=0;
  C.items.a62_beehive=function(){k0=now()+3000;C.sfx('chat');C.toast('🐝 כוורת קש על הגג. הדבורים מייצרות דבש לסופגניות, ומסרבות להסביר איך זה קשור לסביבון.');tone(220,.5,'sawtooth',.02);tone(233,.5,'sawtooth',.02,.1);};
  hit('a62_beehive',8.3,3.55,-50.4,.45);
  ANI.push(function(t){if(!inRoom(RB.roof))return;var on=k0>now(),q=on?3:1,rr=on?.45:.3;
    for(var j=0;j<5;j++){var a=t*q*(.9+j*.17)+j*1.3;bees[j].position.set(Math.cos(a)*rr+Math.sin(a*2.1)*.05,.62+Math.sin(a*1.7+j)*.2,Math.sin(a*1.3)*rr);bees[j].rotation.y=-a;}});
  feat('beehive','attic_roof');
})();

}catch(e){console.warn('r62_attic',e);}
});
