/* wing_r8_attic: ריצה 6 - תוספות בעליית הגג. קבוצה אחת מוסתרת כשהשחקן לא למעלה; אנימציה רק בעליית הגג. */
addWing('r8_attic', function(C){
try{
var T=C.THREE,FY=7.2,F=function(k){(C.feats=C.feats||[]).push('r8:attic:'+k);};
var G=new T.Group();G.position.set(0,FY,0);C.scene.add(G);G.visible=false;
var HITS=[],ANI=[];
function inv(){var m=C.me;m.inv=m.inv||{};return m.inv;}
function once(flag,pts,msg){var I=inv();if(I[flag])return false;I[flag]=1;C.me.pts=(C.me.pts||0)+pts;C.saveMe();C.refreshAll();C.sfx('ok');C.toast(msg+' +'+pts+' נק׳');return true;}
function hit(item,x,y,z,r){var h;C.atY(FY,function(){h=C.mkHit(item,x,y,z,r);});h.visible=false;HITS.push(h);return h;}
function M(c,r){return new T.MeshStandardMaterial({color:c,roughness:r==null?.85:r});}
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
function gh(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;text-align:center;margin:4px 0',title,box);return el('div','font-size:14px;opacity:.9;text-align:center;margin-bottom:8px;line-height:1.4',ins,box);}
function defGame(id,fn){var last=null;
  var f=function(box,done){var g={won:false};last=g;fn(box,g,function(why){if(g.won)return;g.won=true;done(why);});};
  f.roomId=id;f.solveForTest=function(box){if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.r8mix(id,f);F('game:'+id);}

/* 2. המצפה: משחק "כיוונון הטלסקופ" - שני מחוגים וחיווי חם-קר עד שהכוכב במרכז */
try{defGame('attic_obs',function(box,g,win){
  var tx=3+Math.floor(Math.random()*24),ty=3+Math.floor(Math.random()*24),ax=Math.random()<.5?0:30,ay=Math.random()<.5?0:30;
  if(Math.abs(ax-tx)<6)ax=tx<15?30:0;if(Math.abs(ay-ty)<6)ay=ty<15?30:0;
  var info=gh(box,'🔭 כיוונון הטלסקופ','כוכב בהיר מסתתר בשמיים. סובבו את שני המחוגים, ועקבו אחרי המד: ככל שהוא חם יותר אתם קרובים. כשהכוכב במרכז העדשה הוא ננעל.');
  var lens=el('div','width:150px;height:150px;border-radius:50%;margin:6px auto 12px;border:6px solid #b8903a;background:#07061a;position:relative;overflow:hidden',null,box);
  var star=el('div','position:absolute;width:18px;height:18px;border-radius:50%;background:#fff8d0;box-shadow:0 0 12px #fff;font-size:0',null,lens);
  el('div','position:absolute;left:50%;top:0;bottom:0;width:1px;background:rgba(255,255,255,.2)',null,lens);el('div','position:absolute;top:50%;left:0;right:0;height:1px;background:rgba(255,255,255,.2)',null,lens);
  var meter=el('div','text-align:center;font-size:18px;font-weight:bold;margin-bottom:8px',null,box);
  var vx=ax,vy=ay;
  function sl(label,get,set){el('div','font-size:14px;margin-top:6px',label,box);var r=el('input','width:100%;max-width:280px;height:34px',null,box);r.type='range';r.min=0;r.max=30;r.step=1;r.value=get();r.style.direction='ltr';
    r.oninput=function(){set(+r.value);upd();};r.onchange=function(){chk();};return r;}
  function upd(){var dx=tx-vx,dy=ty-vy;star.style.left=(66+dx*3.2)+'px';star.style.top=(66+dy*3.2)+'px';var d=Math.hypot(dx,dy);
    var t=d<=1.5?'🔥 רותח!':d<5?'🟠 חם':d<10?'🟡 פושר':d<18?'🔵 קר':'🧊 קפוא';meter.textContent=t;}
  function chk(){if(g.won)return;var d=Math.hypot(tx-vx,ty-vy);if(d<=1.5){C.sfx('ok');info.textContent='הכוכב ננעל במרכז העדשה!';setTimeout(function(){win('כיוונתם את הטלסקופ בדיוק אל הכוכב.');},300);}}
  var rx=sl('↔ כיוון אופקי',function(){return vx;},function(v){vx=v;}),ry=sl('↕ גובה',function(){return vy;},function(v){vy=v;});
  upd();g.solve=function(){vx=tx;vy=ty;rx.value=tx;ry.value=ty;upd();chk();};
});F('obs-scope-game');}catch(e){console.warn('r8 obs',e);}

/* 3. אולם הכניסה: תיבת דואר ישנה על הקיר, מכתב יוצא ונכנס */
try{(function(){
  var g=grp(.4,1.2,-39.6,0);
  var w=M(0x3a4a5a,.6);
  mesh(g,new T.BoxGeometry(.3,.2,.1),w,0,0,.05);
  mesh(g,new T.BoxGeometry(.32,.03,.12),M(0x2a3644,.6),0,.115,.05);
  mesh(g,new T.BoxGeometry(.2,.015,.01),B(0x050505),0,.03,.102);
  mesh(g,new T.CircleGeometry(.025,8),M(0xb8903a,.3),0,-.05,.103);
  var ltr=new T.Group();ltr.position.set(0,.02,.06);g.add(ltr);
  var lp=mesh(ltr,new T.BoxGeometry(.16,.1,.004),M(0xefe2b8,1),0,0,0);
  var out=0;
  ltr.visible=false;
  C.items.r8a_mail=function(){out=now()+3500;ltr.visible=true;C.sfx('pick');C.toast('✉️ תיבת דואר מחלידה. יוצא ממנה מכתב ישן שנשלח לפני שנים: "ימים טובים מגיעים, אל תשכחו לשמור שמן."');tone(520,.12,'triangle',.05);tone(780,.15,'triangle',.04,.12);};
  hit('r8a_mail',.4,1.2,-39.45,.4);
  ANI.push(function(t){var k=out-now();if(k>0){ltr.position.z=.06+Math.min(1,(3500-k)/300,k/300)*.06;ltr.position.y=.02-Math.min(1,(3500-k)/300,k/300)*.0;}else if(ltr.visible)ltr.visible=false;});
  F('hall-mailbox');
})();}catch(e){console.warn('r8 mail',e);}

/* 4. המחסן: גלגל טוויה ישן על שרפרף, מסתובב בלחיצה */
try{(function(){
  var g=grp(-8.4,0,-43.6,Math.PI/2);
  var wd=M(0x6a4526,.8);
  mesh(g,new T.BoxGeometry(.7,.05,.3),wd,0,.45,0);
  [[-.3,-.1],[-.3,.1],[.3,-.1],[.3,.1]].forEach(function(p){mesh(g,new T.CylinderGeometry(.025,.02,.45,6),wd,p[0],.225,p[1],[0,0,p[0]*.12]);});
  mesh(g,new T.BoxGeometry(.04,.45,.04),wd,.14,.7,.06);mesh(g,new T.BoxGeometry(.04,.45,.04),wd,.14,.7,-.06);
  var wh=new T.Group();wh.position.set(.14,.82,.0);g.add(wh);
  mesh(wh,new T.TorusGeometry(.3,.018,6,20),wd,0,0,0);
  mesh(wh,new T.CylinderGeometry(.04,.04,.1,8),wd,0,0,0,[Math.PI/2,0,0]);
  for(var i=0;i<4;i++){var s=mesh(wh,new T.BoxGeometry(.6,.012,.012),wd,0,0,0);s.rotation.z=i*Math.PI/4;}
  mesh(g,new T.CylinderGeometry(.015,.015,.4,5),wd,-.22,.68,0,[0,0,-.9]);
  mesh(g,new T.SphereGeometry(.07,7,6),M(0xf0ead8,1),-.34,.88,0);
  var v=0,last=0;
  C.items.r8a_wheel=function(){v=9;C.sfx('chat');C.toast('🧶 גלגל הטוויה חורק ומסתובב. נשארו עליו שערות צמר, וכנראה שסבתא שלכם טוותה כאן כובע לחורף.');tone(180,.35,'triangle',.05);tone(210,.3,'triangle',.04,.25);};
  hit('r8a_wheel',-8.3,.9,-43.6,.55);
  ANI.push(function(t){var dt=Math.min(.1,t-last);last=t;if(dt<=0)return;if(v>.02){wh.rotation.z+=v*dt;v*=Math.pow(.45,dt);}});
  F('store-spinningwheel');
})();}catch(e){console.warn('r8 wheel',e);}

/* 6. הגג: חנוכייה על מעמד אבן; כל לחיצה מדליקה נר נוסף, עד שמונה ושמש */
try{(function(){
  var g=grp(8.0,3,-49.2,0);
  var st=M(0x8a8478,.95),br=M(0xb8903a,.35);
  mesh(g,new T.BoxGeometry(.9,.6,.4),st,0,.3,0);mesh(g,new T.BoxGeometry(.98,.05,.46),M(0x6a665c,.95),0,.625,0);
  mesh(g,new T.BoxGeometry(.7,.025,.08),br,0,.7,0);mesh(g,new T.BoxGeometry(.04,.14,.04),br,0,.64,0);
  var fl=[],i;var cm=M(0xf4e6c0),fm=[];
  for(i=0;i<9;i++){var x=(i-4)*.075,sh=i===4,h=sh?.16:.12;
    mesh(g,new T.CylinderGeometry(.012,.012,h,6),cm,x,.71+h/2+(sh?.06:0),0);
    var f=mesh(g,new T.SphereGeometry(.018,6,5),B(0xffb030),x,.71+h+.025+(sh?.06:0),0);f.visible=false;fl.push(f);}
  mesh(g,new T.BoxGeometry(.03,.07,.03),br,0,.76,0);
  var lit=0;
  function setLit(n){lit=n;var ord=[8,7,6,5,0,1,2,3];for(var k=0;k<9;k++)fl[k].visible=false;if(n>0)fl[4].visible=true;for(k=0;k<n-1&&k<8;k++)fl[ord[k]].visible=true;}
  C.items.r8a_roofhanuk=function(){
    if(lit>=9){setLit(0);C.sfx('pick');C.toast('🕎 כיבית את הנרות. אפשר להתחיל שוב מהשמש.');tone(300,.2,'sine',.04);return;}
    setLit(lit+1);C.sfx('pick');tone(600+lit*70,.25,'triangle',.05);
    if(lit===1)C.toast('🕎 השמש דולק. מכאן אפשר להדליק עוד נר ועוד נר.');
    else if(lit<9)C.toast('🕎 '+(lit-1)+' נרות דולקים על גג הטירה, והרוח לא מצליחה לכבות אותם.');
    else{C.toast('🕎 כל שמונת הנרות והשמש דולקים! אור קטן על הגג, והעיר למטה רואה.');tone(880,.5,'triangle',.05,.1);once('r8a_roofhanuk',5,'🕎 חנוכיית הגג שלמה.');}};
  hit('r8a_roofhanuk',8.0,3.75,-49.2,.55);
  ANI.push(function(t){for(var k=0;k<9;k++)if(fl[k].visible){var s=1+Math.sin(t*12+k*1.7)*.2;fl[k].scale.set(s,1.4+Math.sin(t*15+k)*.3,s);}});
  F('roof-hanukkiah');
})();}catch(e){console.warn('r8 roofhanuk',e);}
}catch(e){console.warn('r8_attic',e);}
});
