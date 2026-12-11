/* wing_r51_attic: ריצה 51 - עליית הגג. 2 משחקי חדר (attic_hall, attic_genizah) + 4 עצמים. */
addWing('r51_attic', function(C){
try{
var T=C.THREE,FY=7.2;
C.feat=C.feat||[];
function reg(k,room){C.feat['attic_r51_'+k]=room;}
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
    if(old&&!C.r51force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  f.roomId=id;f.isR51=true;f.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=f;(C.r51games=C.r51games||{})[id]=f;C.feats=C.feats||[];C.feats.push('r51:attic:'+key);reg(key,id);
}
function feat(k,room){C.feats=C.feats||[];C.feats.push('r51:attic:'+k);reg(k,room);}
function bx(g,w,h,d,m,x,y,z){return mesh(g,new T.BoxGeometry(w,h,d),m,x,y,z);}

/* 1. המחסן: "מי הסתנן?" - זוכרים 6 חפצים, ואז מזהים את החפץ החדש בין ששת האפשרויות */
game('attic_store','intruder',function(box,g){
  head(box,'🧳 מי הסתנן לארגז?','ששה חפצים מוצגים לכמה שניות ואז נעלמים. אחר כך מופיעים שוב, אבל אחד מהם חדש. לחצו עליו. צריך 3 זיהויים ברצף.');
  var stat=el('div','text-align:center;font-size:14px;color:#bfe3ff;min-height:20px',null,box);
  var grid=el('div','direction:ltr;display:grid;grid-template-columns:repeat(3,1fr);gap:8px;max-width:270px;margin:8px auto',null,box);
  var POOL=['🕯️','📜','🧸','🪞','🔑','🎺','🧵','🕰️','📦','🪔','🎩','🧳','🔔','🪆'],ok=0,shown=[],intr=-1,busy=true,bs=[];
  var i;for(i=0;i<6;i++){(function(k){var b=el('button',BT+'height:58px;font-size:28px;background:#16244a','',grid);b.onclick=function(){pick(k);};bs.push(b);})(i);}
  function shuf(a){a=a.slice();for(var j=a.length-1;j>0;j--){var r=Math.floor(Math.random()*(j+1)),t=a[j];a[j]=a[r];a[r]=t;}return a;}
  function round(){busy=true;var p=shuf(POOL);shown=p.slice(0,6);var extra=p[6];
    bs.forEach(function(b,k){b.textContent=shown[k];b.style.background='#16244a';});
    stat.textContent='זכרו! ('+ok+'/3)';
    g.tm.push(setTimeout(function(){if(g.dead)return;bs.forEach(function(b){b.textContent='❔';});stat.textContent='...';
      g.tm.push(setTimeout(function(){if(g.dead)return;intr=Math.floor(Math.random()*6);var opts=shown.slice();opts[intr]=extra;
        bs.forEach(function(b,k){b.textContent=opts[k];});busy=false;stat.textContent='מי החדש? ('+ok+'/3)';},700));},3000));}
  function pick(k){if(busy||g.won)return;busy=true;
    if(k===intr){ok++;C.sfx('ok');tone(600+ok*100,.12,'triangle',.05);bs[k].style.background='#2f9a4a';
      if(ok>=3){g.win('שלושה זיהויים! הארגז מתרוקן והמחסן נפתח.');return;}}
    else{ok=0;C.sfx('bad');bs[k].style.background='#a03030';bs[intr].style.background='#2f9a4a';stat.textContent='לא נכון. מתחילים מחדש.';}
    g.tm.push(setTimeout(round,1100));}
  round();
  g.solve=function(){g.win('שלושה זיהויים! הארגז מתרוקן והמחסן נפתח.');};
});

/* 2. המצפה: "סכום הכוכבים" - בוחרים כוכבים שסכומם בדיוק היעד */
game('attic_obs','starsum',function(box,g){
  head(box,'🌟 סכום הכוכבים','לחצו על כוכבים כך שסכום המספרים שלהם יהיה בדיוק מספר היעד. עוברים גדול מדי? הבחירה מתאפסת. צריך 3 סבבים.');
  var stat=el('div','text-align:center;font-size:16px;color:#ffe9b0;min-height:24px',null,box);
  var grid=el('div','direction:ltr;display:grid;grid-template-columns:repeat(3,1fr);gap:8px;max-width:270px;margin:8px auto',null,box);
  var lvl=0,vals=[],tgt=0,sel=[],bs=[],i;
  for(i=0;i<6;i++){(function(k){var b=el('button',BT+'height:56px;font-size:24px;background:#16244a','',grid);b.onclick=function(){tap(k);};bs.push(b);})(i);}
  function sum(){var s=0;sel.forEach(function(k){s+=vals[k];});return s;}
  function paint(){bs.forEach(function(b,k){b.textContent='⭐ '+vals[k];b.style.background=sel.indexOf(k)>=0?'#c8902a':'#16244a';});stat.textContent='יעד: '+tgt+' · נבחר: '+sum()+' · סבב '+(lvl+1)+'/3';}
  function round(){vals=[];while(vals.length<6)vals.push(2+Math.floor(Math.random()*(8+lvl*3)));
    var idx=[0,1,2,3,4,5].sort(function(){return Math.random()-.5;}).slice(0,3);tgt=0;idx.forEach(function(k){tgt+=vals[k];});sel=[];paint();}
  function tap(k){if(g.won)return;var p=sel.indexOf(k);if(p>=0)sel.splice(p,1);else sel.push(k);tone(400+k*60,.08,'sine',.04);
    var s=sum();
    if(s===tgt){C.sfx('ok');lvl++;if(lvl>=3){paint();g.win('שלושה סכומים מדויקים! הכוכבים מתיישרים בחלון.');return;}round();return;}
    if(s>tgt){C.sfx('bad');sel=[];}
    paint();}
  round();
  g.solve=function(){g.win('שלושה סכומים מדויקים! הכוכבים מתיישרים בחלון.');};
});

/* 3. אולם הכניסה: מטרונום על שרפרף */
(function(){
  var g=grp(-.7,0,-38.1,-.3),wd=M(0x5a3a22,.8);
  mesh(g,new T.CylinderGeometry(.2,.24,.5,8),M(0x4a3420,.85),0,.25,0);
  mesh(g,new T.BoxGeometry(.2,.34,.14),wd,0,.67,0).scale.set(1,1,1);
  var arm=new T.Group();arm.position.set(0,.6,.08);g.add(arm);
  mesh(arm,new T.BoxGeometry(.015,.3,.015),M(0xd8b860,.4),0,.12,0);
  var wt=mesh(arm,new T.BoxGeometry(.05,.04,.04),M(0xd8b860,.4),0,.2,0);
  var k0=0,lt=0,ph=0,lastS=0;
  C.items.a51_metronome=function(){k0=now()+3500;C.sfx('chat');C.toast('🎼 מטרונום ישן על שרפרף. הוא קובע את הקצב לכל הדרגשים בעליית הגג, ואף אחד לא ביקש ממנו.');tone(500,.05,'square',.04);};
  hit('a51_metronome',-.7,.7,-38.1,.45);
  ANI.push(function(t){var dt=Math.min(.1,Math.abs(t-lt));lt=t;var on=k0>now();ph+=dt*(on?5:.8);arm.rotation.z=Math.sin(ph)*.45;wt.position.y=.2;
    if(on){var s=Math.sin(ph)>0?1:0;if(s!==lastS){lastS=s;tone(900,.03,'square',.02);}}});
  feat('metronome','attic_hall');
})();

/* 4. המחסן: מכונת כתיבה ישנה */
(function(){
  var g=grp(-5.6,0,-36.85,Math.PI),wd=M(0x6a4a2a,.8),bl=M(0x1c1c22,.5);
  mesh(g,new T.BoxGeometry(.9,.6,.5),wd,0,.3,0);
  mesh(g,new T.BoxGeometry(.4,.14,.3),bl,0,.67,0);
  var ky=new T.BoxGeometry(.04,.03,.04),km=M(0xe8e0c8,.6),keys=[],i;
  for(i=0;i<5;i++)keys.push(mesh(g,ky,km,-.12+i*.06,.77,.1));
  var cr=new T.Group();cr.position.set(0,.8,-.05);g.add(cr);
  mesh(cr,new T.BoxGeometry(.5,.03,.03),bl,0,0,0);
  var pg=mesh(cr,new T.BoxGeometry(.2,.003,.14),M(0xf0e8d0,.9),0,.08,0);pg.rotation.x=-.35;
  var k0=0;
  C.items.a51_typewriter=function(){k0=now()+3000;C.sfx('chat');C.toast('⌨️ מכונת כתיבה ישנה. הדף בה מתחיל בכותרת "פרוטוקול ישיבה" ונגמר ב"אין לנו מה להוסיף".');tone(700,.04,'square',.04);tone(700,.04,'square',.04,.18);tone(800,.06,'square',.04,.36);};
  hit('a51_typewriter',-5.6,.7,-36.85,.55);
  ANI.push(function(t){var on=k0>now();if(on){var j=Math.floor(t*9)%5;for(i=0;i<5;i++)keys[i].position.y=i===j?.74:.77;cr.position.x=((t*.3)%1-.5)*.12;}
    else{for(i=0;i<5;i++)keys[i].position.y=.77;}});
  feat('typewriter','attic_store');
})();

/* 5. לול היונים: מאכיל ציפורים תלוי עם יונה קטנה */
(function(){
  var g=grp(1.4,0,-48.5,0),wd=M(0x6a4a2a,.8);
  mesh(g,new T.CylinderGeometry(.01,.01,1.2,4),M(0x3a2a1a,.8),0,2.0,0);
  mesh(g,new T.CylinderGeometry(.14,.1,.18,8),wd,0,1.35,0);
  mesh(g,new T.ConeGeometry(.17,.12,8),M(0x8a2a1a,.7),0,1.5,0);
  var bd=new T.Group();bd.position.set(.2,1.28,0);g.add(bd);
  var gy=M(0x9aa0b0,.8);
  var bb=mesh(bd,new T.SphereGeometry(.07,7,6),gy,0,0,0);bb.scale.set(1.3,1,1);
  mesh(bd,new T.SphereGeometry(.04,6,5),gy,.09,.05,0);
  mesh(bd,new T.ConeGeometry(.015,.04,4),M(0xe0a030,.6),.14,.05,0,[0,0,-Math.PI/2]);
  var k0=0;
  C.items.a51_feeder=function(){k0=now()+3000;C.sfx('chat');C.toast('🐦 מאכיל ציפורים תלוי. יונה קטנה מקורקרת מעליו ובטוחה שהגרגרים רק בשבילה.');tone(600,.08,'sine',.03);tone(650,.08,'sine',.03,.12);};
  hit('a51_feeder',1.4,1.3,-48.5,.45);
  ANI.push(function(t){var on=k0>now();bd.rotation.z=on?Math.sin(t*14)*.18:0;bd.position.y=1.28+(on?Math.abs(Math.sin(t*14))*.03:0);g.rotation.z=Math.sin(t*.8)*.02;});
  feat('feeder','attic_loft');
})();

/* 6. המצפה: ספינה בבקבוק על ארגז */
(function(){
  var g=grp(-2.5,0,-42.2,Math.PI/2),wd=M(0x6a4a2a,.8);
  mesh(g,new T.BoxGeometry(.64,.04,.24),wd,0,.95,0);mesh(g,new T.BoxGeometry(.04,.14,.1),wd,-.24,.86,-.04);mesh(g,new T.BoxGeometry(.04,.14,.1),wd,.24,.86,-.04);
  var bt=new T.MeshStandardMaterial({color:0x7ac0d0,roughness:.1,transparent:true,opacity:.4});
  var b=new T.Group();b.position.set(0,1.12,0);b.rotation.z=Math.PI/2;g.add(b);
  mesh(b,new T.CylinderGeometry(.09,.09,.34,10),bt,0,0,0);
  mesh(b,new T.CylinderGeometry(.03,.05,.1,8),bt,0,.2,0);
  var sh=new T.Group();sh.position.set(0,1.1,0);g.add(sh);
  mesh(sh,new T.BoxGeometry(.2,.04,.06),M(0x7a4a22,.8),0,0,0);
  mesh(sh,new T.CylinderGeometry(.006,.006,.14,4),wd,0,.09,0);
  mesh(sh,new T.PlaneGeometry(.1,.1),new T.MeshStandardMaterial({color:0xf0e8d0,side:T.DoubleSide}),0,.1,0);
  var k0=0;
  C.items.a51_ship=function(){k0=now()+3000;C.sfx('chat');C.toast('⛵ ספינה בבקבוק. היא הגיעה לעליית הגג בלי שאף אחד הבין איך נכנסה לשם, וגם איך תצא.');tone(330,.2,'sine',.03);tone(392,.25,'sine',.03,.2);};
  hit('a51_ship',-2.45,1.1,-42.2,.4);
  ANI.push(function(t){var q=k0>now()?3:1;sh.rotation.z=Math.sin(t*1.4*q)*.12*q;sh.position.y=1.1+Math.sin(t*1.4*q+1)*.012*q;});
  feat('ship','attic_main');
})();

}catch(e){console.warn('r51_attic',e);}
});
