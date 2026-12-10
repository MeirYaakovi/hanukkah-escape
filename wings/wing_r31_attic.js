/* wing_r31_attic: ריצה 29 - עליית הגג. 2 משחקי חדר (צבעי המדרגות, גשר הפנס) + 4 עצמים. נראה ומונפש רק בעליית הגג. */
addWing('r31_attic', function(C){
try{
var T=C.THREE,FY=7.2,PI=Math.PI;
C.feat=C.feat||[];
function reg(k,room){C.feat['attic_r31_'+k]=room;}
var G=new T.Group();G.position.set(0,FY,0);C.scene.add(G);G.visible=false;G.userData.r31=1;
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
function feat(k,room){reg(k,room);C.feats=C.feats||[];C.feats.push('r31:attic-'+k);}
function game(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var f=function(box,done){if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}
    var g=last={dead:false,won:false,tm:[]};
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r31force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  f.roomId=id;f.isR24=true;f.isR31=true;f.variant=true;f.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=f;C.feats=C.feats||[];C.feats.push('r31:attic:'+key);reg(key,id);
}


/* משחק 1. גרם המדרגות: "צבעי המדרגות" - הצפת צבע (flood-it) ברשת 5x5 */
game('attic_stairs','game_flood-steps',function(box,g){
  head(box,'🎨 צבעי המדרגות','הצבע מהפינה העליונה השמאלית "בולע" את כל השכנים בצבע שתבחרו. הפכו את כל הלוח לצבע אחד בפחות מהמהלכים המוגבלים.');
  var N=5,CL=['#c0392b','#2e86c1','#27ae60','#d4ac0d'],A=[],i,j;
  for(i=0;i<N*N;i++)A.push(Math.floor(Math.random()*4));
  function region(a){var seen={0:1},q=[0],c=a[0];while(q.length){var p=q.pop(),x=p%N,y=(p-x)/N;[[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){var nx=x+d[0],ny=y+d[1];if(nx<0||ny<0||nx>=N||ny>=N)return;var k=ny*N+nx;if(!seen[k]&&a[k]===c){seen[k]=1;q.push(k);}});}return Object.keys(seen).map(Number);}
  function apply(a,c){var r=region(a);r.forEach(function(k){a[k]=c;});}
  function done(a){return a.every(function(v){return v===a[0];});}
  var gs=A.slice(),n=0;while(!done(gs)&&n<60){var best=0,bg=-1;for(var c=0;c<4;c++){if(c===gs[0])continue;var t=gs.slice();apply(t,c);var gain=region(t).length;if(gain>bg){bg=gain;best=c;}}apply(gs,best);n++;}
  var LIM=Math.max(6,n+2),used=0;
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:22px',null,box);
  var gr=el('div','display:grid;grid-template-columns:repeat(5,44px);gap:3px;justify-content:center;direction:ltr;margin:8px auto',null,box);
  var bar=el('div','display:flex;gap:8px;justify-content:center;direction:ltr;margin:8px 0',null,box);
  var orig=A.slice();
  function paint(){gr.textContent='';A.forEach(function(v){el('div','height:44px;border-radius:8px;background:'+CL[v],null,gr);});st.textContent='מהלכים: '+used+' מתוך '+LIM;}
  function press(c){if(g.won||c===A[0])return;if(used>=LIM)return;apply(A,c);used++;C.sfx('pick');paint();
    if(done(A)){g.win('כל המדרגות באותו צבע והחדר נראה סוף סוף מסודר.');return;}
    if(used>=LIM){st.textContent='נגמרו המהלכים. הצבעים חוזרים להתחלה.';C.sfx('bad');g.tm.push(setTimeout(function(){A=orig.slice();used=0;paint();},900));}}
  CL.forEach(function(c,k){var b=el('button',BT+'width:60px;height:44px;background:'+c,'',bar);b.onclick=function(){press(k);};});
  g.solve=function(){if(g.won)return;A=orig.slice();used=0;var s=0;while(!done(A)&&s<40){var best=0,bg=-1;for(var c=0;c<4;c++){if(c===A[0])continue;var t=A.slice();apply(t,c);var gain=region(t).length;if(gain>bg){bg=gain;best=c;}}if(used>=LIM)break;apply(A,best);used++;s++;}paint();if(done(A))g.win('כל המדרגות באותו צבע והחדר נראה סוף סוף מסודר.');};
  paint();
});

/* משחק 2. גג הטירה: "גשר הפנס" - ארבעה בני משפחה חוצים גשר צר עם פנס אחד, כל זוג הולך בקצב האיטי */
game('attic_roof','game_lantern-bridge',function(box,g){
  head(box,'🏮 גשר הפנס','ארבעה בני משפחה חייבים לחצות גשר צר בלילה. בגשר יש מקום לשניים, ובלי הפנס אסור ללכת. זוג הולך בקצב האיטי מבין השניים. הפנס מחזיק רק 17 דקות. מי עולה ומי חוזר?');
  var NM=['👦 ילד (1)','👧 נערה (2)','👨 אבא (5)','👵 סבתא (10)'],TM=[1,2,5,10],side=[0,0,0,0],tp=0,sel=[],total=0,LIM=17;
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:40px;direction:rtl;line-height:1.4',null,box);
  var row=el('div','display:flex;gap:6px;justify-content:center;direction:ltr;margin:8px 0',null,box);
  var L=el('div','flex:1;min-height:170px;background:#2a3a1c;border-radius:10px;padding:6px;display:flex;flex-direction:column;gap:6px',null,row);
  el('div','width:36px;background:#3a2a1a;border-radius:10px;text-align:center;font-size:22px;padding-top:60px','🌉',row);
  var R=el('div','flex:1;min-height:170px;background:#2a3a1c;border-radius:10px;padding:6px;display:flex;flex-direction:column;gap:6px',null,row);
  var go=el('button',BT+'display:block;margin:6px auto;width:170px;height:46px;font-size:16px;background:#8a5a20','חצו',box);
  function paint(){L.textContent='';R.textContent='';
    el('div','text-align:center;font-size:20px',tp?'':'🏮',L);el('div','text-align:center;font-size:20px',tp?'🏮':'',R);
    [0,1,2,3].forEach(function(i){var b=el('button',BT+'height:38px;font-size:14px;background:'+(sel.indexOf(i)>=0?'#2a8a3a':'#1c2a3a'),NM[i],side[i]?R:L);
      b.onclick=function(){if(g.won)return;if(side[i]!==tp){C.sfx('bad');return;}var k=sel.indexOf(i);if(k>=0)sel.splice(k,1);else if(sel.length<2)sel.push(i);C.sfx('pick');paint();};});
    st.textContent='זמן שחלף: '+total+' מתוך '+LIM+' דקות';}
  function cross(ws){if(g.won)return;if(!ws.length||ws.length>2)return;for(var i=0;i<ws.length;i++)if(side[ws[i]]!==tp)return;
    total+=Math.max.apply(null,ws.map(function(w){return TM[w];}));ws.forEach(function(w){side[w]=1-side[w];});tp=1-tp;sel=[];C.sfx('pick');paint();
    if(side.every(function(s){return s===1;})&&total<=LIM){g.win('כולם בצד השני עוד לפני שהפנס כבה. סבתא מחייכת.');return;}
    if(total>LIM||(total===LIM&&!side.every(function(s){return s===1;}))){st.textContent='הפנס כבה באמצע הגשר. מתחילים מחדש.';C.sfx('bad');
      var rs=function(){side=[0,0,0,0];tp=0;sel=[];total=0;paint();};if(g.tm.length>20)rs();else g.tm.push(setTimeout(rs,900));}}
  go.onclick=function(){cross(sel.slice());};
  g.solve=function(){side=[0,0,0,0];tp=0;sel=[];total=0;[[0,1],[0],[2,3],[1],[0,1]].forEach(function(m){cross(m);});};
  paint();
});

/* 1. החנות: ארון בגדים עתיק עם דלת נפתחת */
(function(){
  var g=grp(-11.25,0,-43.95,PI/2),wd=M(0x5a3a1c,.8),dk=M(0x2a1a0c,.9);
  mesh(g,new T.BoxGeometry(1.1,2.0,.5),wd,0,1.0,0);
  mesh(g,new T.BoxGeometry(1.2,.08,.56),dk,0,2.04,0);
  mesh(g,new T.BoxGeometry(.9,1.7,.04),dk,0,1.0,.24);
  mesh(g,new T.BoxGeometry(.5,1.5,.01),M(0x7a2a3a,.95),0,1.0,.22);
  var dr=new T.Group();dr.position.set(-.5,0,.27);g.add(dr);
  mesh(dr,new T.BoxGeometry(1.0,1.84,.04),M(0x6a4422,.8),.5,1.0,0);
  mesh(dr,new T.SphereGeometry(.04,6,5),M(0xc8a040,.3,.6),.88,1.0,.04);
  var k0=0;
  C.items.a31_wardrobe=function(){k0=now()+3200;C.sfx('chat');C.toast('🚪 דלת הארון נפתחת בחריקה ארוכה. בפנים רק מעיל חורף ועש אחד שמתנצל.');tone(140,.4,'sawtooth',.04);tone(180,.25,'sawtooth',.03,.4);};
  hit('a31_wardrobe',-11.0,1.0,-43.95,.7);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/3200),u=1-q,o=q>0?(u<.2?u/.2:(u<.7?1:1-(u-.7)/.3)):0;dr.rotation.y=-o*1.3;});
  feat('wardrobe','attic_store');
})();

/* 2. הגניזה: צב ישן עם ספר על הגב */
(function(){
  var g=grp(6.2,.03,-39.6,.5),sh=M(0x4a6a2a,.9),sk=M(0x8aa860,.9);
  var s=mesh(g,new T.SphereGeometry(.22,10,7),sh,0,.14,0);s.scale.set(1.2,.6,1);
  mesh(g,new T.BoxGeometry(.2,.04,.14),M(0x7a2a3a,.8),0,.27,0,[0,.3,0]);
  var hd=new T.Group();hd.position.set(.24,.1,0);g.add(hd);
  var h=mesh(hd,new T.SphereGeometry(.06,8,6),sk,0,0,0);h.scale.set(1.3,1,1);
  mesh(hd,new T.SphereGeometry(.012,4,4),B(0x111111),.06,.02,.03);mesh(hd,new T.SphereGeometry(.012,4,4),B(0x111111),.06,.02,-.03);
  [[.12,.1],[.12,-.1],[-.12,.1],[-.12,-.1]].forEach(function(p){mesh(g,new T.SphereGeometry(.05,6,5),sk,p[0],.04,p[1]);});
  var k0=0;
  C.items.a31_turtle=function(){k0=now()+2800;C.sfx('chat');C.toast('🐢 הצב מוציא ראש לאט, מסתכל על הספר שעל גבו, ומחליט שהוא לא מעוניין בקריאה. נכנס חזרה.');tone(220,.15,'sine',.04);tone(330,.2,'sine',.04,.25);};
  hit('a31_turtle',6.2,.3,-39.6,.5);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/2800),u=1-q,e=q>0?(u<.3?u/.3:(u<.7?1:1-(u-.7)/.3)):0;hd.position.x=.1+.14*(q>0?e:.35);s.scale.y=.6+Math.sin(t*1.2)*.02;});
  feat('turtle','attic_genizah');
})();

/* 3. המצפה: שרשרת ציפורי נייר תלויות שמסתובבות */
(function(){
  var g=grp(8.2,0,-44.0,0),pm=[0xff8080,0xffd060,0x80c8ff,0xa0e0a0,0xffa0ff].map(function(c){return new T.MeshBasicMaterial({color:c,side:T.DoubleSide});});
  mesh(g,new T.CylinderGeometry(.01,.01,.6,4),B(0xdddddd),0,3.3,0);
  var P=[],geo=new T.ConeGeometry(.09,.2,3);
  for(var i=0;i<5;i++){var q=new T.Group();q.position.set((i%2?.1:-.1),2.9-i*.2,0);g.add(q);
    mesh(q,new T.CylinderGeometry(.004,.004,.2,3),B(0xcccccc),0,.1,0);
    var b=mesh(q,geo,pm[i],0,-.04,0,[0,0,PI/2]);var w=mesh(q,new T.BoxGeometry(.2,.01,.1),pm[(i+1)%5],0,-.02,0);P.push(q);}
  var k0=0;
  C.items.a31_cranes=function(){k0=now()+4000;C.sfx('chat');C.toast('🕊️ חמש ציפורי נייר מסתובבות על החוט. אחת מהן, כך נראה, כבר מכירה את הדרך החוצה.');tone(900,.08,'triangle',.03);tone(1200,.1,'triangle',.03,.1);tone(1500,.12,'triangle',.03,.2);};
  hit('a31_cranes',8.2,2.5,-44.0,.55);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/4000);for(var i=0;i<5;i++){P[i].rotation.y=t*(.4+i*.1)+q*q*t*8;P[i].rotation.z=Math.sin(t*1.5+i)*.08*(1+q*3);}});
  feat('cranes','attic_obs');
})();

/* 4. הגג: דלי כיבוי אש אדום עם חול */
(function(){
  var g=grp(10.8,3,-50.8,0),rd=M(0xb02a2a,.6);
  var b=mesh(g,new T.CylinderGeometry(.2,.15,.35,10),rd,0,.18,0);
  mesh(g,new T.CylinderGeometry(.18,.18,.03,10),M(0xd2b070,.95),0,.35,0);
  var hd=mesh(g,new T.TorusGeometry(.18,.01,4,10,PI),M(0x333333,.5,.5),0,.35,0);
  mesh(g,new T.BoxGeometry(.3,.04,.02),M(0xffffff,.8),0,.2,.19);
  mesh(g,new T.BoxGeometry(.04,.5,.04),M(0x5a3a1c,.8),.4,.25,0);mesh(g,new T.BoxGeometry(.2,.08,.04),M(0x555555,.5,.4),.4,.5,0);
  var k0=0;
  C.items.a31_bucket=function(){k0=now()+1500;C.sfx('chat');C.toast('🪣 דלי החול אדום ובוהק. למקרה של שריפה, או סתם למקרה שמישהו שוב ינסה להדליק את הנרות על הגג.');tone(300,.12,'square',.04);tone(200,.18,'square',.04,.14);};
  hit('a31_bucket',10.8,3.3,-50.8,.5);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/1500);b.rotation.z=Math.sin(t*20)*q*.2;hd.rotation.z=Math.sin(t*20)*q*.2;});
  feat('bucket','attic_roof');
})();
}catch(e){console.warn('r31_attic',e);}
});
