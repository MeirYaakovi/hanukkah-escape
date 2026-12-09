/* wing_r5_attic: ריצה 5 - תוספות בעליית הגג. קבוצה אחת מוסתרת כשהשחקן לא למעלה; אנימציה רק בעליית הגג. */
addWing('r5_attic', function(C){
try{
var T=C.THREE,FY=7.2,F=function(k){(C.feats=C.feats||[]).push('r5:attic:'+k);};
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

/* 1. אולם הכניסה: שעון סבא עם מטוטלת; לחיצה מצלצלת */
(function(){
  var g=grp(-2.42,0,-39.2,Math.PI/2);
  var w=M(0x4a2e18,.7);
  mesh(g,new T.BoxGeometry(.46,.5,.3),w,0,.25,0);mesh(g,new T.BoxGeometry(.34,1.05,.24),w,0,1.02,0);mesh(g,new T.BoxGeometry(.46,.42,.3),w,0,1.78,0);
  mesh(g,new T.BoxGeometry(.5,.05,.34),M(0x2e1a0c),0,2.02,0);
  var face=C.canvasTex(128,128,function(c,w2,h){c.fillStyle='#efe4c4';c.fillRect(0,0,w2,h);c.strokeStyle='#222';c.lineWidth=3;c.beginPath();c.arc(64,64,58,0,6.3);c.stroke();c.fillStyle='#222';for(var i=0;i<12;i++){var a=i*Math.PI/6;c.fillRect(64+Math.sin(a)*48-2,64-Math.cos(a)*48-2,4,4);}});
  mesh(g,new T.CircleGeometry(.17,16),new T.MeshBasicMaterial({map:face}),0,1.78,.152);
  var hand=mesh(g,new T.BoxGeometry(.012,.12,.004),B(0x111111),0,1.78,.156);hand.geometry.translate(0,.05,0);
  var pend=new T.Group();pend.position.set(0,1.45,.1);g.add(pend);
  mesh(pend,new T.BoxGeometry(.01,.4,.01),M(0xb8903a,.3),0,-.2,0);mesh(pend,new T.CylinderGeometry(.06,.06,.015,12),M(0xb8903a,.3),0,-.42,0,[Math.PI/2,0,0]);
  var ring=0,lastTick=0;
  C.items.r5_clock=function(){ring=now()+2600;C.toast('🕰️ בום... בום... השעון הישן מצלצל חצות, ואחריו שקט כבד.');for(var i=0;i<3;i++)tone(196,1.2,'sine',.09,i*.7);};
  hit('r5_clock',-2.3,1.2,-39.2,.55);
  ANI.push(function(t){var r=now()<ring;pend.rotation.z=Math.sin(t*3.1)*(r?.5:.28);hand.rotation.z=-t*.05;var k=Math.floor(t*1.55);if(k!==lastTick){lastTick=k;if(!r&&Math.random()<.0)tone(900,.03,'square',.01);}});
  F('hall-clock');
})();

/* 2. גרם המדרגות: פנס נפט תלוי מתנדנד */
(function(){
  var g=grp(-10.2,0,-35.0,0);var p=new T.Group();p.position.set(0,2.15,0);g.add(p);
  mesh(p,new T.CylinderGeometry(.006,.006,.3,4),M(0x333333),0,-.15,0);
  mesh(p,new T.CylinderGeometry(.07,.09,.04,8),M(0x3a3a3a,.5),0,-.32,0);
  var gl=mesh(p,new T.CylinderGeometry(.075,.075,.16,8),new T.MeshBasicMaterial({color:0xffc060,transparent:true,opacity:.85}),0,-.42,0);
  mesh(p,new T.ConeGeometry(.09,.07,8),M(0x3a3a3a,.5),0,-.5,0,[Math.PI,0,0]);
  var sw=0;
  C.items.r5_lantern=function(){sw=now()+4000;C.sfx('chat');C.toast('🏮 פנס הנפט מתנדנד וחורק, והצללים על הקיר רוקדים.');tone(330,.3,'triangle',.05);};
  hit('r5_lantern',-10.2,1.7,-35.0,.45);
  ANI.push(function(t){var k=Math.max(0,(sw-now())/4000);p.rotation.z=Math.sin(t*2.2)*(.04+k*.35);p.rotation.x=Math.sin(t*1.7)*(.02+k*.15);gl.material.opacity=.7+Math.sin(t*9)*.12;});
  F('stairs-lantern');
})();

/* 3. אולם החנוכה: נברשת נרות תלויה */
(function(){
  var g=grp(-1.5,0,-41.9,0);var p=new T.Group();p.position.set(0,2.6,0);g.add(p);
  var br=M(0xb8903a,.35);
  mesh(p,new T.CylinderGeometry(.01,.01,.5,4),M(0x333333),0,-.25,0);
  mesh(p,new T.TorusGeometry(.32,.018,6,20),br,0,-.55,0,[Math.PI/2,0,0]);
  var fl=[];
  for(var i=0;i<8;i++){var a=i*Math.PI/4,x=Math.cos(a)*.32,z=Math.sin(a)*.32;
    mesh(p,new T.CylinderGeometry(.018,.018,.12,6),M(0xf4e6c0),x,-.49,z);
    fl.push(mesh(p,new T.SphereGeometry(.022,6,5),B(0xffb030),x,-.4,z));}
  var k0=0;
  C.items.r5_chandelier=function(){k0=now()+3500;C.sfx('chat');C.toast('🕯️ הנברשת מתנדנדת, שמונה להבות קטנות מהבהבות יחד.');tone(660,.5,'triangle',.04);tone(880,.5,'triangle',.03,.12);};
  hit('r5_chandelier',-1.5,2.0,-41.9,.5);
  ANI.push(function(t){var k=Math.max(0,(k0-now())/3500);p.rotation.z=Math.sin(t*1.9)*(.015+k*.2);p.rotation.x=Math.cos(t*1.4)*(.01+k*.12);for(var i=0;i<8;i++){var s=1+Math.sin(t*11+i*1.7)*.2;fl[i].scale.set(s,1.3+Math.sin(t*13+i)*.25,s);}});
  F('main-chandelier');
})();

/* 4. המחסן: תוכי בכלוב על שולחן; לחיצה: הוא אומר "חג שמח" */
(function(){
  var g=grp(-6.0,1.0,-40.2,0);
  var br=M(0xb8903a,.35);
  mesh(g,new T.CylinderGeometry(.006,.006,1.3,4),M(0x333333),0,1.65,0);
  mesh(g,new T.CylinderGeometry(.2,.2,.02,12),br,0,.78,0);mesh(g,new T.SphereGeometry(.2,12,6,0,6.3,0,1.5),new T.MeshBasicMaterial({color:0xb8903a,wireframe:true}),0,.78,0);
  mesh(g,new T.TorusGeometry(.03,.006,4,8),br,0,1.0,0);
  var bd=new T.Group();bd.position.set(0,.9,0);g.add(bd);
  mesh(bd,new T.SphereGeometry(.06,8,6),M(0x30b040,.7),0,0,0);mesh(bd,new T.SphereGeometry(.04,8,6),M(0xe83030,.7),0,.07,.03);mesh(bd,new T.ConeGeometry(.015,.04,5),M(0xf0c030),0,.07,.08,[Math.PI/2,0,0]);
  mesh(bd,new T.BoxGeometry(.04,.015,.12),M(0x2090d0),0,-.05,-.08);
  var hop=0;
  C.items.r5_parrot=function(){hop=now()+2200;C.sfx('chat');C.toast('🦜 "חג שמח! חג שמח!" התוכי חוזר על מה ששמע בשנה שעברה, אבל בקול של סבתא.');tone(1400,.12,'square',.03);tone(1700,.1,'square',.03,.14);tone(1500,.18,'square',.03,.3);};
  hit('r5_parrot',-6.0,2.0,-40.2,.5);
  ANI.push(function(t){var h=now()<hop;bd.position.y=.9+(h?Math.abs(Math.sin(t*12))*.05:0);bd.rotation.y=Math.sin(t*(h?9:.8))*(h?.8:.3);});
  F('store-parrot');
})();

/* 5. הגניזה: דפי קודש ישנים מרחפים סביב ספר פתוח */
(function(){
  var g=grp(7.5,0,-38.3,0);
  mesh(g,new T.CylinderGeometry(.35,.4,.7,10),M(0x5a3a20),0,.35,0);mesh(g,new T.CylinderGeometry(.42,.42,.04,10),M(0x3a2410),0,.72,0);
  mesh(g,new T.BoxGeometry(.3,.025,.22),M(0xe8dcb8),-.08,.76,0,[0,0,.1]);mesh(g,new T.BoxGeometry(.3,.025,.22),M(0xe8dcb8),.08,.76,0,[0,0,-.1]);
  var pg=[],pm=new T.MeshStandardMaterial({color:0xefe2b8,roughness:1,side:T.DoubleSide}),pgeo=new T.PlaneGeometry(.12,.16);
  for(var i=0;i<5;i++){var m=mesh(g,pgeo,pm,0,1.0,0);pg.push(m);}
  var fl=0;
  C.items.r5_pages=function(){fl=now()+4000;C.sfx('pick');C.toast('📜 הדפים התעופפו מהספר ומסתובבים באוויר... ואז חוזרים לנוח.');tone(1200,.12,'sine',.03);tone(900,.15,'sine',.03,.1);};
  hit('r5_pages',7.5,1.0,-38.3,.55);
  ANI.push(function(t){var k=Math.max(0,(fl-now())/4000),R=.12+k*.35;for(var i=0;i<5;i++){var a=t*(.5+k*1.8)+i*1.2566;pg[i].position.set(Math.cos(a)*R,.95+k*.4+Math.sin(t*1.5+i)*.04*(1+k*2),Math.sin(a)*R);pg[i].rotation.set(.8+Math.sin(t*2+i)*.4,a,Math.sin(t+i)*.3);}});
  F('genizah-pages');
})();

/* 6. המצפה: חוגת שלבי הירח; לחיצה מקדמת שלב */
(function(){
  var names=['ירח חדש','סהר עולה','ריבוע ראשון','כמעט מלא','ירח מלא','כמעט מלא ויורד','ריבוע אחרון','סהר יורד'];
  var cv=document.createElement('canvas');cv.width=cv.height=128;var cx=cv.getContext('2d'),tx=new T.CanvasTexture(cv);
  var ph=3;
  function draw(){var D='#0c0a22',L='#e8e2c0';cx.fillStyle=D;cx.fillRect(0,0,128,128);cx.save();cx.beginPath();cx.arc(64,64,50,0,6.3);cx.clip();
    cx.fillStyle='#1c1a3a';cx.fillRect(0,0,128,128);
    if(ph===4){cx.fillStyle=L;cx.fillRect(0,0,128,128);}
    else if(ph!==0){var wax=ph<4;cx.fillStyle=L;cx.fillRect(wax?64:0,0,64,128);var f=Math.cos(ph*Math.PI/4);
      if(Math.abs(f)>.01){cx.fillStyle=f>0?'#1c1a3a':L;cx.beginPath();cx.ellipse(64,64,Math.abs(f)*50,50,0,0,6.3);cx.fill();}}
    cx.restore();cx.strokeStyle='#b8903a';cx.lineWidth=5;cx.beginPath();cx.arc(64,64,52,0,6.3);cx.stroke();tx.needsUpdate=true;}
  draw();
  var g=grp(7.5,2.3,-45.58,0);
  mesh(g,new T.CircleGeometry(.3,20),new T.MeshBasicMaterial({map:tx}),0,0,.01);mesh(g,new T.TorusGeometry(.31,.02,6,20),M(0xb8903a,.3),0,0,.01);
  C.items.r5_moondial=function(){ph=(ph+1)%8;draw();C.sfx('pick');tone(440+ph*60,.25,'sine',.05);C.toast('🌙 '+names[ph]+'.');if(ph===0)once('r5_moon',5,'🌑 סבבתם את כל שלבי הירח, חוגת הירח חזרה להתחלה.');};
  hit('r5_moondial',7.5,2.3,-45.4,.45);
  F('obs-moondial');
})();

/* 7. הלול: ינשוף על מוט שמסובב ראש; לחיצה: הוא מוחא */
(function(){
  var a=C.animal('owl');G.add(a.g);a.g.position.set(-2.0,.95,-48.4);a.g.rotation.y=Math.PI/2*.8;a.g.scale.set(1.1,1.1,1.1);
  mesh(G,new T.CylinderGeometry(.02,.02,.95,6),M(0x4a3a2a),-2.0,.475,-48.4);mesh(G,new T.CylinderGeometry(.15,.17,.04,10),M(0x4a3a2a),-2.0,.02,-48.4);
  mesh(G,new T.CylinderGeometry(.02,.02,.5,6),M(0x4a3a2a),-2.0,.95,-48.4,[Math.PI/2,0,0]);
  var hd=a.g.children[2],sp=0,hootT=0;
  C.items.r5_owl=function(){hootT=now()+3000;C.sfx('chat');C.toast('🦉 הו-הוּ! הינשוף מסובב את הראש הרבה מעבר למה שנראה אפשרי.');tone(300,.4,'sine',.08);tone(260,.5,'sine',.08,.5);};
  hit('r5_owl',-2.0,1.2,-48.4,.5);
  ANI.push(function(t){var h=now()<hootT;hd.rotation.y=h?Math.sin(t*4)*2.4:Math.sin(t*.6)*.8;a.g.position.y=.95+(h?Math.abs(Math.sin(t*8))*.03:0);});
  F('loft-owl');
})();

/* 8. הגג: עטלף מרחף בעיגול; לחיצה: הוא צולל וצורח */
(function(){
  var y0=3,b=new T.Group();G.add(b);
  var bm=M(0x1a1620,.9);mesh(b,new T.SphereGeometry(.05,6,5),bm,0,0,0);
  var wL=new T.Group(),wR=new T.Group();b.add(wL);b.add(wR);
  var wg=new T.PlaneGeometry(.2,.09),wm=new T.MeshStandardMaterial({color:0x1a1620,roughness:1,side:T.DoubleSide});
  mesh(wL,wg,wm,-.1,0,0,[-Math.PI/2,0,0]);mesh(wR,wg,wm,.1,0,0,[-Math.PI/2,0,0]);
  var dive=0;
  C.items.r5_bat=function(){dive=now()+2500;C.sfx('chat');C.toast('🦇 הא! עטלף! הוא צולל מעל הראש ונעלם בין הארובות.');tone(2200,.15,'sawtooth',.02);tone(2800,.1,'sawtooth',.02,.12);};
  hit('r5_bat',8.8,y0+1.9,-48.6,.9);
  ANI.push(function(t){var d=now()<dive,R=d?1.1:.8,a=t*(d?1.8:.7),y=y0+2.1+Math.sin(t*1.3)*.2-(d?.8:0);b.position.set(8.8+Math.cos(a)*R,y,-48.9+Math.sin(a*1.3)*R*.8);b.rotation.y=-a;var f=Math.sin(t*(d?24:14))*.6;wL.rotation.z=f;wR.rotation.z=-f;});
  F('roof-bat');
})();

/* 9. הגג: אגרטל עם פרחי בר בפינה שמתנדנדים ברוח; לחיצה מפזרת עלי כותרת */
(function(){
  var g=grp(6.7,3,-50.8,0);
  mesh(g,new T.CylinderGeometry(.12,.09,.25,8),M(0x9a5a3a),0,.125,0);
  var fl=[],cols=[0xe84a6a,0xf0d040,0xe8e8f0];
  for(var i=0;i<5;i++){var s=new T.Group();s.position.set((i-2)*.04,.25,0);g.add(s);var h=.35+i%3*.08;
    mesh(s,new T.CylinderGeometry(.006,.006,h,4),M(0x3a7a3a),0,h/2,0);mesh(s,new T.SphereGeometry(.035,6,5),M(cols[i%3],.6),0,h,0);fl.push(s);}
  var sw=0;
  C.items.r5_flowers=function(){sw=now()+2500;C.sfx('pick');C.toast('🌼 פרחי הבר בגג מתכופפים ברוח הלילה ומפזרים ריח של אביב.');tone(1040,.2,'sine',.03);};
  hit('r5_flowers',6.7,3.4,-50.8,.45);
  ANI.push(function(t){var k=Math.max(0,(sw-now())/2500);for(var i=0;i<5;i++)fl[i].rotation.z=Math.sin(t*1.6+i)*(.06+k*.3)+(i-2)*.08;});
  F('roof-flowers');
})();

/* 10. מדרגות: משחק "מנורות המדרגות" - כבו/הדליקו 3x3 עד שכולן דולקות */
(function(){
  var last=null;
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  var f=function(box,done){
    var g={won:false};last=g;box.textContent='';box.style.direction='rtl';
    el('div','font-size:18px;font-weight:bold;color:#ffe9b0;text-align:center;margin:4px 0','🏮 מנורות המדרגות',box);
    el('div','font-size:14px;opacity:.85;text-align:center;margin-bottom:8px;line-height:1.4','לחיצה על מנורה הופכת אותה ואת שכנותיה (למעלה, למטה, ימין ושמאל). הדליקו את כל תשע המנורות.',box);
    var st=[1,1,1,1,1,1,1,1,1],hist=[],N=3;
    function flip(i,rec){var r=Math.floor(i/N),c=i%N;[[0,0],[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){var rr=r+d[0],cc=c+d[1];if(rr<0||cc<0||rr>=N||cc>=N)return;st[rr*N+cc]^=1;});if(rec)hist.push(i);}
    var tries=0;while(tries<20&&(tries<3||st.every(function(v){return v;}))){flip(Math.floor(Math.random()*9),true);tries++;}
    var grid=el('div','display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;max-width:240px;margin:0 auto;background:#2a1a10;padding:10px;border-radius:14px',null,box),bs=[];
    function draw(){bs.forEach(function(b,i){b.textContent=st[i]?'🏮':'⚫';b.style.background=st[i]?'#ffb347':'rgba(255,255,255,.1)';});}
    for(var i=0;i<9;i++)(function(i){var b=el('button','height:64px;border-radius:12px;border:2px solid rgba(255,255,255,.25);color:#fff;font-size:28px;cursor:pointer;touch-action:manipulation;padding:0','',grid);bs.push(b);
      b.onclick=function(){if(g.won)return;flip(i,false);var k=hist.lastIndexOf(i);if(k>=0)hist.splice(k,1);else hist.push(i);C.sfx('pick');draw();
        if(st.every(function(v){return v;})){g.won=true;setTimeout(function(){done('כל תשע המנורות דולקות והמדרגות מוארות עד למעלה.');},250);}};})(i);
    draw();
    g.solve=function(){hist.slice().forEach(function(i){bs[i].click();});};
  };
  f.roomId='attic_stairs';f.solveForTest=function(box){if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames.attic_stairs=f;F('stairs-lamps-game');
})();
}catch(e){console.warn('r5_attic',e);}
});
