/* wing_r23_attic: ריצה 14 - עליית הגג. 2 משחקי חדר + 4 עצמים. */
addWing('r23_attic', function(C){
try{
var T=C.THREE,FY=7.2;
C.feat=C.feat||[];
function reg(k,room){C.feat['attic_r23_'+k]=room;}
var G=new T.Group();G.position.set(0,FY,0);C.scene.add(G);G.visible=false;
var HITS=[],ANI=[];
function hit(item,x,y,z,r){var h;C.atY(FY,function(){h=C.mkHit(item,x,y,z,r);});h.visible=false;HITS.push(h);return h;}
var MC={};function M(c,r){var k=c+'_'+r;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:c,roughness:r==null?.85:r}));}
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
function game(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var f=function(box,done){if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}
    var g=last={dead:false,won:false,tm:[]};
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r23force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  f.roomId=id;f.isR23=true;f.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=f;C.feats=C.feats||[];C.feats.push('r23:attic:'+key);reg(key,id);
}
function feat(k,room){C.feats=C.feats||[];C.feats.push('r23:attic:'+k);reg(k,room);}
function bx(g,w,h,d,m,x,y,z){return mesh(g,new T.BoxGeometry(w,h,d),m,x,y,z);}

/* 1. הגניזה: "זוגות החותמות" - משחק זיכרון, שש חותמות שעווה בזוגות */
game('attic_genizah','genizah-seals',function(box,g){
  head(box,'🪙 זוגות החותמות','שנים עשר דפי גניזה הפוכים, ומתחת לכל אחד חותמת שעווה. הפכו שני דפים בכל תור ומצאו את כל הזוגות התואמים.');
  var sy=['🕎','⭐','🕊️','📜','🔑','🌙'],deck=[],i,open=[],lock=false,found=0,mv=0,cards=[];
  sy.forEach(function(s){deck.push(s,s);});deck.sort(function(){return Math.random()-.5;});
  var stat=el('div','text-align:center;font-size:14px;color:#bfe3ff;min-height:20px',null,box);
  var wrap=el('div','display:grid;grid-template-columns:repeat(4,1fr);gap:8px;direction:ltr;background:#2a1e10;padding:10px;border-radius:14px;max-width:300px;margin:6px auto',null,box);
  function paint(){stat.textContent='מהלכים: '+mv+' · זוגות: '+found+'/6';}
  function show(k,on){cards[k].textContent=on?deck[k]:'📄';cards[k].style.background=on?'#6a4a1c':'#3a2c1a';}
  function press(k){if(g.won||lock||cards[k].done||open.indexOf(k)>=0)return;open.push(k);show(k,1);C.sfx('pick');
    if(open.length<2)return;mv++;var a=open[0],b=open[1];
    if(deck[a]===deck[b]){cards[a].done=cards[b].done=1;cards[a].style.borderColor=cards[b].style.borderColor='#ffd24a';open=[];found++;paint();
      if(found>=6)g.tm.push(setTimeout(function(){g.win('כל החותמות נמצאו בזוגות, וארון הגניזה נפתח בחריקה רכה.');},350));}
    else{lock=true;paint();g.tm.push(setTimeout(function(){show(a,0);show(b,0);open=[];lock=false;},800));}}
  for(i=0;i<12;i++)(function(k){var c=el('button',BT+'height:64px;font-size:28px;background:#3a2c1a',null,wrap);cards.push(c);show(k,0);c.onclick=function(){press(k);};})(i);
  paint();
  g.solve=function(){lock=false;open=[];var m={};deck.forEach(function(s,k){(m[s]=m[s]||[]).push(k);});Object.keys(m).forEach(function(s){if(!cards[m[s][0]].done){open=[];press(m[s][0]);press(m[s][1]);}});};
});

/* 2. אולם הכניסה: "המטוטלת הזהובה" - עצירת סמן באזור הירוק שמצטמצם, שלוש פעמים */
game('attic_hall','hall-pendulum',function(box,g){
  head(box,'⏱️ המטוטלת הזהובה','סמן זהב נע על פס השעון הישן. לחצו "עצרו" כשהוא בתוך האזור הירוק. שלוש עצירות מדויקות ברצף, והאזור מצטמצם בכל פעם. טעות מאפסת את הרצף.');
  var p=0,dir=1,hits=0,w=[.3,.22,.15],zc=.5,stat=el('div','text-align:center;font-size:14px;color:#bfe3ff;min-height:20px',null,box);
  var bar=el('div','position:relative;height:36px;background:#2a2218;border-radius:10px;max-width:300px;margin:10px auto;overflow:hidden;direction:ltr',null,box);
  var zone=el('div','position:absolute;top:0;bottom:0;background:rgba(80,200,110,.55)',null,bar);
  var mk=el('div','position:absolute;top:0;bottom:0;width:6px;background:#ffd24a;box-shadow:0 0 8px #ffd24a',null,bar);
  function setZone(){zc=.2+Math.random()*.6;zone.style.left=((zc-w[hits]/2)*100)+'%';zone.style.width=(w[hits]*100)+'%';stat.textContent='עצירות מוצלחות: '+hits+'/3';}
  function draw(){mk.style.left='calc('+(p*100)+'% - 3px)';}
  function press(){if(g.won)return;if(Math.abs(p-zc)<=w[hits]/2){hits++;C.sfx('pick');if(hits>=3){stat.textContent='שלוש מתוך שלוש!';g.tm.push(setTimeout(function(){g.win('המטוטלת נעצרה בדיוק שלוש פעמים, והשעון הישן מצלצל בשמחה.');},350));return;}}
    else{hits=0;C.sfx('bad');}
    setZone();}
  g.tm.push(setInterval(function(){if(g.won)return;p+=dir*.022*(1+hits*.25);if(p>=1){p=1;dir=-1;}if(p<=0){p=0;dir=1;}draw();},30));
  var b=el('button',BT+'display:block;margin:8px auto;width:200px;height:56px;font-size:20px;background:#6a4a1c',null,box);b.textContent='עצרו';b.onclick=press;
  setZone();draw();
  g.solve=function(){for(var j=0;j<3&&!g.won;j++){p=zc;press();}};
});

/* 3. אולם הכניסה: קערת סופגניות על שרפרף; לחיצה והסוכר מתערבל */
(function(){
  var g=grp(-1.9,0,-36.75,0),wd=M(0x5a3a1c,.8),dm=M(0xc8883c,.8);
  [[-.12,-.12],[.12,-.12],[-.12,.12],[.12,.12]].forEach(function(p){bx(g,.04,.4,.04,wd,p[0],.2,p[1]);});
  bx(g,.34,.04,.34,wd,0,.42,0);
  mesh(g,new T.CylinderGeometry(.16,.1,.07,10),M(0xe8e0d0,.5),0,.48,0);
  var tg=new T.TorusGeometry(.055,.025,6,10);
  [[-.07,0],[.07,.02],[0,-.07],[0,.07]].forEach(function(p,i){mesh(g,tg,dm,p[0],.55+(i>1?.02:0),p[1],[Math.PI/2,0,0]);});
  var sm=new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.8}),sg=new T.SphereGeometry(.02,5,4),P=[];
  for(var i=0;i<5;i++){var s=mesh(g,sg,sm,0,.6,0);s.visible=false;P.push(s);}
  var k0=0;
  C.items.a23_donuts=function(){k0=now()+2600;C.sfx('chat');C.toast('🍩 קערת הסופגניות על השרפרף מעלה ענן של אבקת סוכר, והמסדרון כולו מריח כמו בית סבתא.');tone(523,.15,'triangle',.04);tone(659,.15,'triangle',.04,.12);tone(784,.25,'triangle',.04,.24);};
  hit('a23_donuts',-1.9,.6,-36.75,.5);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/2600),on=q>0;for(var i=0;i<5;i++){var s=P[i];s.visible=on;if(on){var u=((1-q)*1.6+i*.2)%1;s.position.set(Math.sin(u*6+i*1.9)*.1*(u+.3),.6+u*.5,Math.cos(u*6+i*1.9)*.1*(u+.3));}}});
  feat('donuts','attic_hall');
})();

/* 4. לול היונים: יונה על מוט עץ; לחיצה והיא מנפנפת בכנפיים וגוהרת */
(function(){
  var g=grp(2.2,0,-49.6,-Math.PI*.55),wd=M(0x5a3a1c,.8),fm=M(0xb8bcc8,.9);
  mesh(g,new T.CylinderGeometry(.04,.06,1.0,6),wd,0,.5,0);bx(g,.4,.04,.08,wd,0,1.0,0);
  var bd=new T.Group();bd.position.y=1.12;g.add(bd);
  mesh(bd,new T.SphereGeometry(.1,8,7),fm,0,0,0).scale.set(1,.85,1.4);
  var hd=new T.Group();hd.position.set(0,.08,.12);bd.add(hd);
  mesh(hd,new T.SphereGeometry(.055,7,6),fm,0,0,0);mesh(hd,new T.ConeGeometry(.012,.04,4),M(0xe0a030,.7),0,-.005,.06,[Math.PI/2,0,0]);
  [-.025,.025].forEach(function(x){mesh(hd,new T.SphereGeometry(.01,4,3),B(0x111111),x,.015,.045);});
  mesh(bd,new T.SphereGeometry(.07,6,5),M(0x7a8aa8,.9),0,.02,.03).scale.set(1.3,.3,1.1);
  var wg=new T.BoxGeometry(.015,.03,.16),wl=mesh(bd,wg,M(0x9aa0b0,.9),-.1,.03,-.02),wr=mesh(bd,wg,M(0x9aa0b0,.9),.1,.03,-.02);
  mesh(bd,new T.ConeGeometry(.04,.14,4),fm,0,-.01,-.17,[-Math.PI/2,0,0]);
  var k0=0;
  C.items.a23_dove=function(){k0=now()+2400;C.sfx('chat');C.toast('🕊️ היונה מנפנפת בכנפיים, גוהרת ומגרגרת: "הו-הו-הו", כאילו היא מבטיחה שהכול יהיה בסדר.');tone(330,.2,'sine',.04);tone(300,.2,'sine',.04,.25);tone(330,.3,'sine',.04,.5);};
  hit('a23_dove',2.2,1.1,-49.6,.5);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/2400),on=q>0;var f=on?Math.sin(t*26)*.8:0;wl.rotation.z=.2+f;wr.rotation.z=-.2-f;hd.position.y=.08+(on?Math.sin(t*9)*.025:0);bd.position.y=1.12+(on?Math.abs(Math.sin(t*13))*.03:0);});
  feat('dove','attic_loft');
})();

/* 5. המצפה: כדור טבעות (ארמילרי) על חצובה; לחיצה מסובבת את הטבעות */
(function(){
  var g=grp(4.9,0,-42.9,0),br=M(0xc8a040,.35);
  mesh(g,new T.CylinderGeometry(.04,.12,.9,8),M(0x4a3018,.8),0,.45,0);
  mesh(g,new T.CylinderGeometry(.12,.14,.05,10),br,0,.92,0);
  var sph=new T.Group();sph.position.y=1.2;g.add(sph);
  var tg=new T.TorusGeometry(.2,.012,5,20),r1=mesh(sph,tg,br,0,0,0),r2=mesh(sph,tg,br,0,0,0,[Math.PI/2,0,0]),r3=mesh(sph,tg,br,0,0,0,[0,Math.PI/2,0]);
  r3.scale.set(.8,.8,.8);
  mesh(sph,new T.SphereGeometry(.06,8,7),new T.MeshBasicMaterial({color:0x66b0ff}),0,0,0);
  mesh(sph,new T.SphereGeometry(.02,5,4),new T.MeshBasicMaterial({color:0xffe080}),.2,0,0);
  var k0=0;
  C.items.a23_armillary=function(){k0=now()+3000;C.sfx('chat');C.toast('🔭 כדור הטבעות הנחושת מסתובב בשקט, ובמרכזו כדור כחול קטן, העולם כפי שראו אותו פעם.');[784,988,1175].forEach(function(f,i){tone(f,.7,'sine',.025,i*.2);});};
  hit('a23_armillary',4.9,1.2,-42.9,.5);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/3000);sph.rotation.y=t*.3+(q>0?(1-q)*10:0);r2.rotation.x=Math.PI/2+Math.sin(t*.5)*.3+(q>0?q*Math.sin(t*8)*.5:0);});
  feat('armillary','attic_obs');
})();

/* 6. המחסן: גליל צמר אדום עם מסרגות על ארגז; לחיצה מגלגלת אותו וחוט נפרש */
(function(){
  var g=grp(-8.6,0,-37.9,.3),wd=M(0x6a4a24,.9),yr=M(0xc03a3a,.95);
  bx(g,.5,.3,.4,wd,0,.15,0);
  var ball=mesh(g,new T.SphereGeometry(.11,9,8),yr,0,.4,0);
  mesh(g,new T.TorusGeometry(.11,.012,4,12),M(0xe05a5a,.95),0,.4,0,[0,0,.5]);
  var nm=M(0xd8d0c0,.4);
  mesh(g,new T.CylinderGeometry(.01,.01,.5,5),nm,.16,.5,0,[0,0,.5]);mesh(g,new T.CylinderGeometry(.01,.01,.5,5),nm,.2,.46,.04,[0,0,.4]);
  var th=mesh(g,new T.CylinderGeometry(.006,.006,.3,4),yr,-.2,.3,.12,[0,0,Math.PI/2]);th.position.y=.3;
  var k0=0;
  C.items.a23_yarn=function(){k0=now()+2600;C.sfx('chat');C.toast('🧶 גליל הצמר האדום מתגלגל על הארגז וחוט ארוך נפרש ממנו, מישהו בטח התכוון לסרוג צעיף לחנוכה.');tone(440,.1,'triangle',.04);tone(554,.1,'triangle',.04,.15);};
  hit('a23_yarn',-8.6,.4,-37.9,.5);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/2600),on=q>0;ball.rotation.z=on?(1-q)*14:0;th.scale.y=on?1+Math.sin((1-q)*Math.PI)*2:1;th.position.x=-.2-(on?Math.sin((1-q)*Math.PI)*.3:0);});
  feat('yarn','attic_store');
})();
}catch(e){console.warn('r23_attic',e);}
});
