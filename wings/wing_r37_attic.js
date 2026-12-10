/* wing_r37_attic: ריצה 35 - עליית הגג. 2 משחקי חדר (attic_secret, attic_obs) + 3 עצמים + תיקון חפיפה. */
addWing('r37_attic', function(C){
try{
var T=C.THREE,FY=7.2;
C.feat=C.feat||[];
function reg(k,room){C.feat['attic_r37_'+k]=room;}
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
    if(old&&!C.r37force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  f.roomId=id;f.isR37=true;f.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=f;(C.r37games=C.r37games||{})[id]=f;C.feats=C.feats||[];C.feats.push('r37:attic:'+key);reg(key,id);
}
function feat(k,room){C.feats=C.feats||[];C.feats.push('r37:attic:'+k);reg(k,room);}
function bx(g,w,h,d,m,x,y,z){return mesh(g,new T.BoxGeometry(w,h,d),m,x,y,z);}

/* 1. החדר הסודי: שלוש הכוסות - עוקבים אחרי הסביבון */
game('attic_secret','cups',function(box,g){
  head(box,'🥤 שלוש הכוסות','הסביבון מוסתר מתחת לכוס אחת. עקבו אחריה בזמן שהכוסות מתחלפות ואז לחצו על הכוס הנכונה. צריך לנחש נכון 3 פעמים ברצף.');
  var stat=el('div','text-align:center;font-size:14px;color:#bfe3ff;min-height:20px',null,box);
  var wrap=el('div','position:relative;direction:ltr;height:90px;max-width:300px;margin:10px auto',null,box);
  var slot=[0,1,2],tgt=0,ok=0,busy=true,cs=[],sw=0;
  for(var i=0;i<3;i++)(function(k){var b=el('button',BT+'position:absolute;top:0;width:30%;height:80px;font-size:34px;background:#5a3a8a;transition:left .28s',null,wrap);b.style.left=(slot[k]*35)+'%';cs.push(b);b.onclick=function(){pick(k);};})(i);
  function pl(){cs.forEach(function(b,k){b.style.left=(slot[k]*35)+'%';});}
  function upd(){stat.textContent='ניחושים נכונים: '+ok+'/3';}
  function round(){tgt=Math.floor(Math.random()*3);busy=true;cs.forEach(function(b,k){b.textContent=k===tgt?'🪀':'';});stat.textContent='זוכרים איפה הסביבון...';
    g.tm.push(setTimeout(function(){cs.forEach(function(b){b.textContent='';});sw=0;shuffle();},1100));}
  function shuffle(){if(g.dead)return;if(sw>=4+ok){busy=false;stat.textContent='איפה הסביבון?';return;}
    sw++;var a=Math.floor(Math.random()*3),b2=(a+1+Math.floor(Math.random()*2))%3,x=slot.indexOf(a),y=slot.indexOf(b2);var t=slot[x];slot[x]=slot[y];slot[y]=t;pl();tone(300+sw*40,.05,'sine',.03);
    g.tm.push(setTimeout(shuffle,420));}
  function pick(k){if(busy||g.won)return;busy=true;cs[tgt].textContent='🪀';
    if(k===tgt){ok++;C.sfx('ok');upd();if(ok>=3){g.tm.push(setTimeout(function(){g.win('שלוש פעמים ברצף! הסביבון נמצא, והדלת הסודית נפתחת.');},500));return;}}
    else{ok=0;C.sfx('bad');stat.textContent='לא שם. מתחילים מחדש.';}
    g.tm.push(setTimeout(function(){upd();round();},1100));}
  upd();round();
  g.solve=function(){ok=3;upd();g.win('שלוש פעמים ברצף! הסביבון נמצא, והדלת הסודית נפתחת.');};
});

/* 2. המצפה: משקל הכוכבים - בוחרים כוכבים שסכומם בדיוק היעד */
game('attic_obs','starsum',function(box,g){
  head(box,'✨ משקל הכוכבים','לכל כוכב יש משקל. בחרו כוכבים שסכום המשקלים שלהם בדיוק כמו המשקל על המאזניים. לחצו שוב כדי לבטל בחירה.');
  var stat=el('div','text-align:center;font-size:15px;color:#bfe3ff;min-height:22px',null,box);
  var vals=[],i,pool=[2,3,4,5,6,7,8,9,11,12,13];
  while(vals.length<6){var v=pool[Math.floor(Math.random()*pool.length)];if(vals.indexOf(v)<0)vals.push(v);}
  var idx=[0,1,2,3,4,5].sort(function(){return Math.random()-.5;}).slice(0,3),target=0;idx.forEach(function(k){target+=vals[k];});
  var on=[0,0,0,0,0,0],bt=[],wrap=el('div','display:grid;grid-template-columns:repeat(3,1fr);gap:8px;direction:ltr;max-width:280px;margin:8px auto',null,box);
  function sum(){var s=0;on.forEach(function(o,k){if(o)s+=vals[k];});return s;}
  function paint(){bt.forEach(function(b,k){b.style.background=on[k]?'#c08a20':'#16244a';b.style.borderColor=on[k]?'#ffe9b0':'rgba(255,255,255,.25)';});
    var s=sum();stat.textContent='⚖️ יעד: '+target+'   נבחר: '+s;
    if(s===target){g.tm.push(setTimeout(function(){g.win('המאזניים מאוזנים. הכוכבים זוהרים ומראים את הדרך.');},300));}}
  for(i=0;i<6;i++)(function(k){var b=el('button',BT+'height:64px;font-size:20px;background:#16244a',null,wrap);b.textContent='⭐ '+vals[k];bt.push(b);b.onclick=function(){if(g.won)return;on[k]=on[k]?0:1;C.sfx('pick');paint();};})(i);
  paint();
  g.solve=function(){on=[0,0,0,0,0,0];idx.forEach(function(k){on[k]=1;});paint();};
});

/* 3. לול היונים: שק גרעינים ויונה נוקרת */
(function(){
  var g=grp(-1.9,0,-50.3,.6),sk=M(0xb89a62,.95),sd=M(0xe0c060,.8),pg=M(0x8a8f9c,.8);
  var sg=new T.CylinderGeometry(.2,.26,.55,8);mesh(g,sg,sk,0,.28,0);
  mesh(g,new T.TorusGeometry(.19,.03,5,8),M(0x7a6238,.9),0,.56,0,[Math.PI/2,0,0]);
  var gg=new T.SphereGeometry(.015,4,3);
  for(var i=0;i<7;i++)mesh(g,gg,sd,.38+Math.cos(i*2.1)*.12,.015,.05+Math.sin(i*2.1)*.12);
  var bd=new T.Group();bd.position.set(.5,0,.1);g.add(bd);
  var bo=mesh(bd,new T.SphereGeometry(.07,7,6),pg,0,.12,0);bo.scale.set(1,.9,1.5);
  var hd=new T.Group();hd.position.set(0,.18,.09);bd.add(hd);mesh(hd,new T.SphereGeometry(.04,6,5),pg,0,0,0);mesh(hd,new T.ConeGeometry(.012,.04,4),M(0xd0a030,.6),0,-.005,.04,[Math.PI/2,0,0]);
  var lg=new T.CylinderGeometry(.005,.005,.1,3),lm=M(0xc08040,.7);mesh(bd,lg,lm,-.025,.05,0);mesh(bd,lg,lm,.025,.05,0);
  var k0=0;
  C.items.a37_seedsack=function(){k0=now()+2200;C.sfx('chat');C.toast('🕊️ שק גרעינים פתוח ויונה שמנה שמנקרת ליד. היא מבטיחה שזו לא גניבה, זו "טעימה מקצועית".');tone(500,.08,'triangle',.03);tone(420,.1,'triangle',.03,.12);};
  hit('a37_seedsack',-1.5,.4,-50.2,.5);
  ANI.push(function(t){var q=k0>now()?3:1;hd.rotation.x=Math.max(0,Math.sin(t*3*q))*.9;bd.rotation.y=Math.sin(t*.4)*.3;});
  feat('seedsack','attic_loft');
})();

/* 4. החדר הסודי: כיפת זכוכית עם נר */
(function(){
  var g=grp(-9.6,0,-50.6,0),wd=M(0x5a3a1c,.8),gl=new T.MeshBasicMaterial({color:0xbfe3ff,transparent:true,opacity:.18,depthWrite:false});
  mesh(g,new T.CylinderGeometry(.22,.26,.55,8),wd,0,.28,0);
  mesh(g,new T.CylinderGeometry(.09,.09,.16,8),M(0xf2e8c8,.7),0,.63,0);
  var fl=mesh(g,new T.ConeGeometry(.03,.1,6),B(0xffc040),0,.76,0);
  var hl=mesh(g,new T.SphereGeometry(.12,8,6),new T.MeshBasicMaterial({color:0xffb040,transparent:true,opacity:.18,depthWrite:false}),0,.76,0);
  mesh(g,new T.SphereGeometry(.2,10,7,0,Math.PI*2,0,Math.PI/2),gl,0,.58,0);
  mesh(g,new T.TorusGeometry(.2,.015,4,10),M(0xc8a040,.4,1),0,.58,0,[Math.PI/2,0,0]);
  var k0=0;
  C.items.a37_cloche=function(){k0=now()+2200;C.sfx('chat');C.toast('🕯️ נר קטן תחת כיפת זכוכית. הלהבה רוקדת למרות שאין אוויר. כנראה היא פשוט שמחה לראות אתכם.');tone(700,.2,'sine',.03);tone(1050,.3,'sine',.03,.12);};
  hit('a37_cloche',-9.6,.7,-50.6,.4);
  ANI.push(function(t){var q=k0>now()?3:1;fl.scale.set(1+Math.sin(t*9*q)*.12,1+Math.sin(t*7*q+1)*.2,1);hl.scale.setScalar(1+Math.sin(t*5*q)*.1);});
  feat('cloche','attic_secret');
})();

/* 5. המצפה: צנצנת גחליליות תלויה מהתקרה */
(function(){
  var g=grp(10.4,0,-43.2,0),gl=new T.MeshBasicMaterial({color:0xcfe8ff,transparent:true,opacity:.2,depthWrite:false}),ff=[];
  mesh(g,new T.CylinderGeometry(.004,.004,.7,3),B(0x998866),0,2.85,0);
  mesh(g,new T.CylinderGeometry(.1,.1,.22,8),gl,0,2.4,0);
  mesh(g,new T.CylinderGeometry(.085,.085,.03,8),M(0xc8a040,.4),0,2.52,0);
  var fg=new T.SphereGeometry(.014,4,3),fm=B(0xd8ff50);
  for(var i=0;i<5;i++)ff.push(mesh(g,fg,fm,Math.cos(i*1.3)*.05,2.32+i*.04,Math.sin(i*1.3)*.05));
  var k0=0;
  C.items.a37_fireflies=function(){k0=now()+2500;C.sfx('chat');C.toast('✨ צנצנת גחליליות תלויה מהתקרה. הן מהבהבות בקצב מסתורי, כאילו הן מנסות להעביר הודעה בקוד מורס.');tone(1300,.08,'sine',.03);tone(1500,.08,'sine',.03,.1);tone(1700,.12,'sine',.03,.2);};
  hit('a37_fireflies',10.4,2.4,-43.2,.4);
  ANI.push(function(t){var q=k0>now()?4:1;for(var i=0;i<ff.length;i++)ff[i].visible=Math.sin(t*1.5*q+i*1.9)>-.2;g.rotation.z=Math.sin(t*.6)*.03;});
  feat('fireflies','attic_obs');
})();

/* 6. תיקון חפיפה: השלט "נא לא להאכיל את הינשוף" בלול היה מוסתר חלקית מאחורי הדגל הוורוד והמדפים. מרימים אותו מעל */
(function(){
  var n=0;C.scene.children.forEach(function(o){if(o.isMesh&&Math.abs(o.position.x+1.55)<.02&&Math.abs(o.position.z+51.6)<.02&&Math.abs(o.position.y-(FY+1.9))<.02){o.position.set(-1.95,FY+2.05,-51.6);if(o.material&&o.material.map){o.material.emissive=new T.Color(0x9a9a9a);o.material.emissiveMap=o.material.map;o.material.needsUpdate=true;}n++;}});
  feat('owlsign-lift','attic_loft');
})();

}catch(e){console.warn('r37_attic',e);}
});
