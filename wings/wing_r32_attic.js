/* wing_r32_attic: ריצה 29 - עליית הגג. 2 משחקי חדר (כוכבי הנים, דגלי הגג) + 4 עצמים. נראה ומונפש רק בעליית הגג. */
addWing('r32_attic', function(C){
try{
var T=C.THREE,FY=7.2,PI=Math.PI;
C.feat=C.feat||[];
function reg(k,room){C.feat['attic_r32_'+k]=room;}
var G=new T.Group();G.position.set(0,FY,0);C.scene.add(G);G.visible=false;G.userData.r32=1;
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
function feat(k,room){reg(k,room);C.feats=C.feats||[];C.feats.push('r32:attic-'+k);}
function game(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var f=function(box,done){if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}
    var g=last={dead:false,won:false,tm:[]};
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r32force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  f.roomId=id;f.isR24=true;f.isR32=true;f.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=f;C.feats=C.feats||[];C.feats.push('r32:attic:'+key);reg(key,id);
}


/* משחק 1. המצפה: כוכבי הנים - לוקחים 1 עד 3 כוכבים בתור, מי שלוקח את האחרון מנצח */
game('attic_obs','game_star-nim',function(box,g){
  head(box,'⭐ כוכבי הנים','על לוח השמיים 15 כוכבים. בכל תור לוקחים 1, 2 או 3 כוכבים. מי שלוקח את הכוכב האחרון מנצח. אתם פותחים, והמצפה משחק נגדכם. אם הוא ניצח, הלוח מתאפס.');
  var n=15,busy=false;
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:24px;direction:rtl',null,box);
  var sky=el('div','display:flex;flex-wrap:wrap;gap:4px;justify-content:center;direction:ltr;margin:8px auto;max-width:300px;background:#10183a;border-radius:10px;padding:8px;min-height:90px',null,box);
  var bar=el('div','display:flex;gap:8px;justify-content:center;direction:ltr;margin:8px 0',null,box);
  function paint(){sky.textContent='';for(var i=0;i<n;i++)el('div','font-size:26px;width:40px;text-align:center','⭐',sky);if(!n)el('div','color:#8ab;font-size:15px','השמיים ריקים',sky);}
  function bot(){var m=n%4;if(m===0)m=1+Math.floor(Math.random()*Math.min(3,n));return Math.min(m,n);}
  function reset(){n=15;busy=false;st.textContent='אתם פותחים. קחו כוכבים.';paint();}
  function take(k,sync){if(g.won||busy||k>n)return;n-=k;C.sfx('pick');paint();
    if(n===0){g.win('הכוכב האחרון בידיכם. הטלסקופ מתיישר מעצמו והשמיים מהבהבים לכם.');return;}
    if(sync){var b=bot();n-=b;paint();if(n===0){st.textContent='המצפה לקח את האחרון. מתחילים מחדש.';reset();}return;}
    busy=true;st.textContent='המצפה חושב...';
    g.tm.push(setTimeout(function(){if(g.dead)return;var b=bot();n-=b;st.textContent='המצפה לקח '+b+(b===1?' כוכב':' כוכבים');paint();C.sfx('bad');
      if(n===0){busy=true;st.textContent='המצפה לקח את האחרון. מתחילים מחדש.';g.tm.push(setTimeout(reset,1100));return;}busy=false;},650));}
  [1,2,3].forEach(function(k){var b=el('button',BT+'width:96px;height:46px;font-size:16px;background:#2a4a8a','קחו '+k,bar);b.onclick=function(){take(k);};});
  g.solve=function(){var guard=0;while(!g.won&&guard++<20){busy=false;var k=n%4;if(k===0)k=1;take(Math.min(k,n),true);}};
  reset();
});

/* משחק 2. הגג: דגלי הגג - מסדרים ארבעה דגלים על חבל לפי רמזים, כל רמז נכון */
game('attic_roof','game_flag-order',function(box,g){
  head(box,'🚩 דגלי הגג','ארבעה דגלים תלויים על חבל, מימין לשמאל. הרוח בלבלה אותם. לפי הרמזים החליפו בין דגלים (לחצו על שניים) ולחצו "בדקו".');
  var COL=['#c0392b','#2e86c1','#27ae60','#d4ac0d'],NM=['אדום','כחול','ירוק','צהוב'];
  function perms(){var o=[];for(var a=0;a<4;a++)for(var b=0;b<4;b++)for(var c=0;c<4;c++)for(var d=0;d<4;d++)if(a!=b&&a!=c&&a!=d&&b!=c&&b!=d&&c!=d)o.push([a,b,c,d]);return o;}
  var ALL=perms(),P=ALL[Math.floor(Math.random()*24)],pos=function(p,c){return p.indexOf(c);};
  var cl=[];
  [0,1,2,3].forEach(function(c){var i=pos(P,c);cl.push({t:'לא במקום '+(4-i<4?'':'')+'',c:c,i:i});});
  var pool=[];
  for(var a=0;a<4;a++){
    for(var b=0;b<4;b++){if(a===b)continue;
      if(pos(P,a)>pos(P,b))pool.push({txt:'הדגל ה'+NM[a]+' מימין ל'+NM[b],f:(function(a,b){return function(p){return pos(p,a)>pos(p,b);};})(a,b)});
      if(Math.abs(pos(P,a)-pos(P,b))===1&&a<b)pool.push({txt:'ה'+NM[a]+' וה'+NM[b]+' תלויים זה לצד זה',f:(function(a,b){return function(p){return Math.abs(pos(p,a)-pos(p,b))===1;};})(a,b)});}
    pool.push({txt:'הדגל ה'+NM[a]+' '+(pos(P,a)===0||pos(P,a)===3?'בקצה החבל':'לא בקצה החבל'),f:(function(a,e){return function(p){var q=pos(p,a);return ((q===0||q===3)===e);};})(a,pos(P,a)===0||pos(P,a)===3)});
    for(var k=0;k<4;k++)if(k!==pos(P,a))pool.push({txt:'הדגל ה'+NM[a]+' לא במקום '+(k+1)+' מימין',f:(function(a,k){return function(p){return pos(p,a)!==k;};})(a,k)});
  }
  for(var i=pool.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=pool[i];pool[i]=pool[j];pool[j]=t;}
  var use=[],cand=ALL.slice();
  for(var q=0;q<pool.length&&cand.length>1;q++){var nc=cand.filter(pool[q].f);if(nc.length<cand.length){use.push(pool[q]);cand=nc;}}
  var lst=el('div','direction:rtl;font-size:14px;line-height:1.6;color:#dfe9ff;background:#1b2338;border-radius:10px;padding:8px 14px;margin:6px 0',null,box);
  use.forEach(function(u){el('div',null,'• '+u.txt+'.',lst);});
  var A=[0,1,2,3],sel=-1;
  var row=el('div','display:flex;gap:8px;justify-content:center;direction:rtl;margin:10px 0',null,box);
  var st=el('div','text-align:center;font-size:14px;color:#ffe9b0;min-height:20px',null,box);
  var chk=el('button',BT+'display:block;margin:6px auto;width:140px;height:42px;font-size:16px;background:#8a5a20','בדקו',box);
  function paint(){row.textContent='';A.forEach(function(c,i){var b=el('button',BT+'width:62px;height:70px;font-size:13px;background:'+COL[c]+(sel===i?';outline:3px solid #fff':''),'🚩 '+NM[c],row);b.onclick=function(){if(g.won)return;C.sfx('pick');if(sel<0)sel=i;else{var t=A[sel];A[sel]=A[i];A[i]=t;sel=-1;}paint();};});}
  function check(){if(g.won)return;if(A.every(function(v,i){return v===P[i];}))g.win('הדגלים תלויים בסדר הנכון והרוח מתיישרת אחריהם.');else{C.sfx('bad');st.textContent='משהו עדיין לא מתאים לרמזים.';}}
  chk.onclick=check;
  g.solve=function(){A=P.slice();paint();check();};
  paint();
});

/* 1. הגניזה: עטלפים תלויים הפוכים מהקורה; לחיצה מעירה אחד והוא מתנפנף */
(function(){
  var g=grp(6.8,2.75,-37.2,0),bk=M(0x5a4a56,.9),wd=M(0x3a2a18,.9);
  mesh(g,new T.BoxGeometry(1.6,.07,.1),wd,0,0,0);
  var B2=[];
  [-.55,0,.5].forEach(function(x,i){var b=new T.Group();b.position.set(x,-.02,0);b.scale.setScalar(1.5);g.add(b);
    var bd=mesh(b,new T.SphereGeometry(.08,7,6),bk,0,-.12,0);bd.scale.set(1,1.4,.9);
    mesh(b,new T.SphereGeometry(.05,6,5),bk,0,-.27,0);
    mesh(b,new T.ConeGeometry(.02,.06,3),bk,-.03,-.32,0);mesh(b,new T.ConeGeometry(.02,.06,3),bk,.03,-.32,0);
    var w1=mesh(b,new T.BoxGeometry(.2,.14,.01),bk,-.14,-.16,0);var w2=mesh(b,new T.BoxGeometry(.2,.14,.01),bk,.14,-.16,0);
    mesh(b,new T.SphereGeometry(.01,4,3),B(0xff3030),-.02,-.27,.04);mesh(b,new T.SphereGeometry(.01,4,3),B(0xff3030),.02,-.27,.04);
    b.userData={w1:w1,w2:w2,i:i};B2.push(b);});
  var k0=0;
  C.items.a32_bats=function(){k0=now()+2500;C.sfx('chat');C.toast('🦇 עטלף פותח עין, מנפנף פעם אחת ומתלונן בצווחה דקה: "עוד חמש דקות". כולם חוזרים לתלות.');tone(2400,.08,'sine',.03);tone(2900,.06,'sine',.03,.12);tone(2600,.08,'sine',.03,.22);};
  hit('a32_bats',6.8,2.5,-37.2,.6);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/2500);B2.forEach(function(b,i){var aw=q>0&&i===1;b.rotation.z=Math.sin(t*1.1+i*2)*.04+(aw?Math.sin(t*20)*.25:0);b.userData.w1.rotation.z=aw?Math.sin(t*24)*.8:.15;b.userData.w2.rotation.z=aw?-Math.sin(t*24)*.8:-.15;});});
  feat('bats','attic_genizah');
})();

/* 2. המחסן: תיבה עתיקה עם חור מנעול זוהר; לחיצה מגלה שהיא נעולה */
(function(){
  var g=grp(-7.9,0,-42.8,0),wd=M(0x5a3a1c,.85),br=M(0xb8903a,.4,.6);
  mesh(g,new T.BoxGeometry(.9,.45,.55),wd,0,.225,0);
  var lid=mesh(g,new T.CylinderGeometry(.275,.275,.9,10,1,false,0,PI),wd,0,.45,0,[0,0,PI/2]);lid.rotation.set(0,0,PI/2);lid.rotation.order='ZYX';lid.rotation.x=0;
  mesh(g,new T.BoxGeometry(.06,.5,.58),br,-.3,.25,0);mesh(g,new T.BoxGeometry(.06,.5,.58),br,.3,.25,0);
  mesh(g,new T.BoxGeometry(.12,.14,.04),br,0,.4,.28);
  var gm=new T.MeshBasicMaterial({color:0xffd060,transparent:true,opacity:.9,depthWrite:false});
  var kh=mesh(g,new T.CircleGeometry(.025,8),gm,0,.41,.302);
  var glow=mesh(g,new T.CircleGeometry(.1,10),new T.MeshBasicMaterial({color:0xffc040,transparent:true,opacity:.25,depthWrite:false}),0,.41,.304);
  var k0=0;
  C.items.a32_trunk=function(){k0=now()+1500;C.sfx('chat');C.toast('🗝️ התיבה נעולה והחור זוהר בזהב, כאילו מישהו בפנים מחזיק פנס. אין מפתח לתיבה הזאת, רק סקרנות.');tone(180,.15,'square',.05);tone(150,.2,'square',.05,.2);};
  hit('a32_trunk',-7.9,.5,-42.8,.6);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/1500),p=.5+.5*Math.sin(t*2.2);gm.opacity=.6+.4*p;glow.material.opacity=.12+.2*p+q*.3;glow.scale.setScalar(1+q*.6+.15*p);g.position.x=-7.9+(q>0?Math.sin(t*50)*.01:0);});
  feat('trunk','attic_store');
})();

/* 3. האולם: גלובוס ישן על רגל; לחיצה מסובבת אותו מהר */
(function(){
  var g=grp(-.3,0,-36.8,0),wd=M(0x4a2c14,.8),br=M(0xb8903a,.4,.6);
  mesh(g,new T.CylinderGeometry(.18,.22,.05,8),wd,0,.025,0);
  mesh(g,new T.CylinderGeometry(.03,.04,.7,6),wd,0,.38,0);
  var gl=new T.Group();gl.position.set(0,.95,0);gl.rotation.z=.4;g.add(gl);
  var cv=C.canvasTex(128,64,function(x,w,h){x.fillStyle='#3a6a9a';x.fillRect(0,0,w,h);x.fillStyle='#6a8a4a';[[10,18,28,16],[50,26,24,22],[88,14,30,18],[70,46,20,10],[20,44,18,12]].forEach(function(r){x.beginPath();x.ellipse(r[0]+r[2]/2,r[1]+r[3]/2,r[2]/2,r[3]/2,0,0,7);x.fill();});});
  var gm=mesh(gl,new T.SphereGeometry(.24,14,10),new T.MeshStandardMaterial({map:cv,roughness:.6}),0,0,0);
  mesh(gl,new T.TorusGeometry(.27,.012,5,16),br,0,0,0,[0,PI/2,0]);
  var sp=0,k0=0,lt=0;
  C.items.a32_globe=function(){k0=now()+3500;C.sfx('chat');C.toast('🌍 הגלובוס מסתובב ועוצר בדיוק על ים. עליית הגג ממש לא על המפה, וזה כנראה בכוונה.');tone(500,.05,'triangle',.03);tone(560,.05,'triangle',.03,.06);tone(640,.08,'triangle',.03,.14);};
  hit('a32_globe',-.3,.95,-36.8,.5);
  ANI.push(function(t){var dt=Math.min(.1,Math.abs(t-lt));lt=t;var q=Math.max(0,(k0-now())/3500);sp+=dt*(.25+q*q*12);gm.rotation.y=sp;});
  feat('globe','attic_hall');
})();

/* 4. המדרגות: חלון קטן עם קורי עכביש ועכביש קטן */
(function(){
  var g=grp(-9.8,0,-35.78,0),fr=M(0x3a2a18,.9);
  var cv=C.canvasTex(128,128,function(x,w,h){x.fillStyle='#0a1228';x.fillRect(0,0,w,h);x.fillStyle='#fff';for(var i=0;i<14;i++)x.fillRect((i*37)%120+4,(i*53)%110+6,2,2);
    x.strokeStyle='rgba(235,235,245,.85)';x.lineWidth=1.2;var cx=8,cy=8;for(var a=0;a<=6;a++){var an=a/6*PI/2;x.beginPath();x.moveTo(cx,cy);x.lineTo(cx+Math.cos(an)*140,cy+Math.sin(an)*140);x.stroke();}
    for(var r=20;r<130;r+=20){x.beginPath();x.arc(cx,cy,r,0,PI/2);x.stroke();}});
  mesh(g,new T.PlaneGeometry(.6,.6),new T.MeshBasicMaterial({map:cv}),0,1.9,.01);
  mesh(g,new T.BoxGeometry(.68,.04,.05),fr,0,2.22,.02);mesh(g,new T.BoxGeometry(.68,.04,.05),fr,0,1.58,.02);
  mesh(g,new T.BoxGeometry(.04,.68,.05),fr,-.32,1.9,.02);mesh(g,new T.BoxGeometry(.04,.68,.05),fr,.32,1.9,.02);
  var sp=new T.Group();sp.position.set(-.18,2.0,.03);g.add(sp);
  mesh(sp,new T.SphereGeometry(.025,6,5),B(0x111111),0,0,0);
  for(var s=-1;s<=1;s+=2)for(var l=0;l<3;l++)mesh(sp,new T.BoxGeometry(.04,.004,.004),B(0x111111),s*.035,(l-1)*.012,0,[0,0,s*(.4+l*.15)]);
  var k0=0;
  C.items.a32_web=function(){k0=now()+2200;C.sfx('chat');C.toast('🕷️ העכביש יורד על חוט דק, מסתכל עליכם, ומטפס חזרה. קורים בחלון הם כנראה הדבר הנקי ביותר כאן.');tone(1800,.04,'sine',.02);tone(2100,.04,'sine',.02,.08);};
  hit('a32_web',-9.8,1.9,-35.7,.5);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/2200),d=q>0?Math.sin((1-q)*PI)*.3:0;sp.position.y=2.0-d;sp.position.x=-.18+Math.sin(t*1.5)*.01;});
  feat('web','attic_stairs');
})();
}catch(e){console.warn('r32_attic',e);}
});
