/* wing_r46_attic: ריצה 42 - עליית הגג. 2 משחקי חדר (attic_hall, attic_genizah) + 4 עצמים. */
addWing('r46_attic', function(C){
try{
var T=C.THREE,FY=7.2;
C.feat=C.feat||[];
function reg(k,room){C.feat['attic_r46_'+k]=room;}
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
    if(old&&!C.r46force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  f.roomId=id;f.isR46=true;f.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=f;(C.r46games=C.r46games||{})[id]=f;C.feats=C.feats||[];C.feats.push('r46:attic:'+key);reg(key,id);
}
function feat(k,room){C.feats=C.feats||[];C.feats.push('r46:attic:'+k);reg(k,room);}
function bx(g,w,h,d,m,x,y,z){return mesh(g,new T.BoxGeometry(w,h,d),m,x,y,z);}

/* 1. אולם הכניסה: פעמון התזמון - עוצרים את הסמן באזור הירוק */
game('attic_hall','bellTiming',function(box,g){
  head(box,'🔔 פעמון התזמון','סמן נע על פס הפעמון. לחצו "עצרו" כשהוא באזור הירוק. צריך 3 פגיעות ברצף, ובכל פעם האזור צר יותר.');
  var stat=el('div','text-align:center;font-size:14px;color:#bfe3ff;min-height:20px',null,box);
  var bar=el('div','position:relative;direction:ltr;height:38px;max-width:300px;margin:10px auto;border-radius:10px;background:#16244a;border:2px solid rgba(255,255,255,.25);overflow:hidden',null,box);
  var zone=el('div','position:absolute;top:0;bottom:0;background:#2f9a4a;opacity:.85',null,bar);
  var mk=el('div','position:absolute;top:0;bottom:0;width:6px;background:#ffd040',null,bar);
  var b=el('button',BT+'display:block;margin:8px auto;width:200px;height:52px;font-size:20px;background:#7a3a1a','🛑 עצרו',box);
  var ok=0,pos=0,dir=1,zl=0,zw=0;
  function setZone(){zw=34-ok*10;zl=10+Math.random()*(80-zw);zone.style.left=zl+'%';zone.style.width=zw+'%';stat.textContent='פגיעות ברצף: '+ok+'/3';}
  setZone();
  g.tm.push(setInterval(function(){pos+=dir*(2.2+ok*.7);if(pos>=96){pos=96;dir=-1;}if(pos<=0){pos=0;dir=1;}mk.style.left=pos+'%';},30));
  b.onclick=function(){if(g.won)return;
    if(pos+3>=zl&&pos+3<=zl+zw){ok++;C.sfx('ok');tone(660+ok*110,.12,'triangle',.05);if(ok>=3){g.win('שלוש פגיעות מדויקות! הפעמון הישן מצלצל והאולם נפתח.');return;}}
    else{ok=0;C.sfx('bad');}
    setZone();};
  g.solve=function(){g.win('שלוש פגיעות מדויקות! הפעמון הישן מצלצל והאולם נפתח.');};
});

/* 2. הגניזה: מגילות הפוכות - זוכרים רצף ומשחזרים בסדר הפוך */
game('attic_genizah','revscrolls',function(box,g){
  head(box,'📜 המגילות ההפוכות','המגילות נדלקות בזו אחר זו. זכרו את הסדר ולחצו עליהן בסדר ההפוך: האחרונה קודם. צריך 3 סבבים ברצף.');
  var stat=el('div','text-align:center;font-size:14px;color:#bfe3ff;min-height:20px',null,box);
  var grid=el('div','direction:ltr;display:grid;grid-template-columns:repeat(3,1fr);gap:8px;max-width:270px;margin:8px auto',null,box);
  var SY=['🕯️','📜','🕎','🍩','🪔','⭐'],bs=[],seq=[],inp=[],lvl=0,busy=true;
  SY.forEach(function(s,i){var b=el('button',BT+'height:58px;font-size:26px;background:#16244a',s,grid);b.onclick=function(){press(i);};bs.push(b);});
  function lit(i,on){bs[i].style.background=on?'#c8902a':'#16244a';}
  function round(){busy=true;inp=[];var n=3+lvl,i;seq=[];for(i=0;i<n;i++)seq.push(Math.floor(Math.random()*6));
    stat.textContent='סבב '+(lvl+1)+'/3 · צפו...';
    seq.forEach(function(v,k){g.tm.push(setTimeout(function(){if(g.dead)return;lit(v,1);tone(300+v*70,.2,'sine',.05);g.tm.push(setTimeout(function(){lit(v,0);},420));},700+k*750));});
    g.tm.push(setTimeout(function(){if(g.dead)return;busy=false;stat.textContent='עכשיו בסדר הפוך!';},700+n*750));}
  function press(i){if(busy||g.won)return;lit(i,1);g.tm.push(setTimeout(function(){lit(i,0);},180));
    var want=seq[seq.length-1-inp.length];
    if(i!==want){C.sfx('bad');busy=true;stat.textContent='טעות. מתחילים את הסבב מחדש.';g.tm.push(setTimeout(round,1000));return;}
    inp.push(i);
    if(inp.length===seq.length){C.sfx('ok');lvl++;if(lvl>=3){g.win('שלושה סבבים הפוכים! המגילות מסתדרות בארון.');return;}busy=true;g.tm.push(setTimeout(round,900));}}
  round();
  g.solve=function(){g.win('שלושה סבבים הפוכים! המגילות מסתדרות בארון.');};
});

/* 3. אולם הכניסה: שעון חול ענק שמתהפך */
(function(){
  var g=grp(-1.2,0,-36.75,.4),wd=M(0x6a4a2a,.8),gl=new T.MeshStandardMaterial({color:0xcfe8f0,roughness:.1,transparent:true,opacity:.35}),sd=M(0xe0b860,.9);
  mesh(g,new T.CylinderGeometry(.32,.34,.05,10),M(0x4a3420,.8),0,.025,0);
  var H=new T.Group();H.position.set(0,.48,0);g.add(H);
  mesh(H,new T.CylinderGeometry(.24,.24,.04,10),wd,0,.37,0);mesh(H,new T.CylinderGeometry(.24,.24,.04,10),wd,0,-.37,0);
  var cg=new T.ConeGeometry(.2,.34,10,1,true);mesh(H,cg,gl,0,.19,0,[Math.PI,0,0]);mesh(H,cg,gl,0,-.19,0);
  var top=mesh(H,new T.ConeGeometry(.17,.28,8),sd,0,.19,0,[Math.PI,0,0]);
  var bot=mesh(H,new T.ConeGeometry(.17,.28,8),sd,0,-.19,0);
  var k0=0,ph=0,lt=0;
  C.items.a46_hourglass=function(){k0=now()+3000;C.sfx('chat');C.toast('⏳ שעון חול ענק. החול נופל בדיוק בקצב של "עוד רגע אני מגיע", כך שאף אחד לא יודע מתי זה נגמר.');tone(500,.15,'triangle',.03);tone(400,.2,'triangle',.03,.18);};
  hit("a46_hourglass",-1.2,.5,-36.75,.5);
  ANI.push(function(t){var dt=Math.min(.1,Math.abs(t-lt));lt=t;var f=k0>now()?1:0;ph=(ph+dt*(f?.5:.06))%1;
    H.rotation.z=f?Math.sin(ph*Math.PI*2)*.12:0;
    var s=ph;top.scale.set(1,Math.max(.05,1-s),1);top.position.y=.05+.14*(1-s);bot.scale.set(1,Math.max(.05,s),1);bot.position.y=-.05-.14*(1-s);});
  feat('hourglass','attic_hall');
})();

/* 4. הגניזה: חתול רדום מכורבל על כרית */
(function(){
  var g=grp(10.4,0,-39.0,-.6),fr=M(0xc88a48,.95),dk=M(0x8a5a28,.95);
  mesh(g,new T.CylinderGeometry(.3,.32,.1,10),M(0x7a3a4a,.9),0,.05,0);
  var bd=mesh(g,new T.SphereGeometry(.22,9,7),fr,0,.2,0);bd.scale.set(1.2,.7,1);
  mesh(g,new T.SphereGeometry(.1,8,6),fr,.18,.2,.1);
  var ea=new T.ConeGeometry(.03,.07,4);mesh(g,ea,dk,.17,.3,.05);mesh(g,ea,dk,.17,.29,.16);
  var tl=new T.Group();tl.position.set(-.2,.15,.05);g.add(tl);
  mesh(tl,new T.CylinderGeometry(.025,.02,.3,5),dk,-.08,0,.1,[0,0,1.2]);
  var k0=0;
  C.items.a46_catnap=function(){k0=now()+2600;C.sfx('chat');C.toast('😺 חתול נרדם בתוך ארגז של מגילות. הוא פוקח עין אחת, בודק שאף אחד לא מתכוון לקרוא את המגילות לפניו, וחוזר לישון.');tone(220,.2,'sine',.03);tone(180,.25,'sine',.03,.25);};
  hit('a46_catnap',10.4,.3,-39.0,.5);
  ANI.push(function(t){var q=k0>now()?3:1;bd.scale.y=.7+Math.sin(t*1.6*q)*.04;tl.rotation.y=Math.sin(t*1.2*q)*.4*(q>1?1.5:.5);});
  feat('catnap','attic_genizah');
})();

/* 5. המצפה: חלון עגול עם ירח ועננים נעים */
(function(){
  var g=grp(7.5,0,-45.55,0),fr=M(0x5a3a22,.8);
  mesh(g,new T.TorusGeometry(.55,.06,6,20),fr,0,2.0,0);
  mesh(g,new T.CircleGeometry(.55,20),B(0x101a40),0,2.0,.005);
  var mo=mesh(g,new T.CircleGeometry(.2,14),B(0xfff2c0),.12,2.1,.01);
  mesh(g,new T.CircleGeometry(.17,14),B(0x101a40),.2,2.14,.012);
  var sg=new T.CircleGeometry(.02,5),sm=B(0xffffff);
  [[-.3,2.3],[-.15,1.75],[.3,1.75],[-.38,2.0]].forEach(function(p){mesh(g,sg,sm,p[0],p[1],.01);});
  var cm=B(0x6a7aa8),cl=new T.CircleGeometry(.12,8),cs=[];
  for(var i=0;i<2;i++){var c=mesh(g,cl,cm,0,1.9+i*.28,.015);c.scale.set(1.8,.7,1);cs.push(c);}
  mesh(g,new T.BoxGeometry(1.1,.04,.04),fr,0,2.0,.02);mesh(g,new T.BoxGeometry(.04,1.1,.04),fr,0,2.0,.02);
  var k0=0;
  C.items.a46_moonwin=function(){k0=now()+2600;C.sfx('chat');C.toast('🌙 חלון עגול אל הלילה. הירח מציץ פנימה וענן קטן חולף. המצפה בטוח שהוא מקבל כאן את התצפית הטובה ביותר בטירה.');tone(520,.2,'sine',.03);tone(700,.25,'sine',.03,.2);};
  hit('a46_moonwin',7.5,2.0,-45.4,.55);
  ANI.push(function(t){var q=k0>now()?4:1;for(var i=0;i<2;i++){var x=((t*.04*q*(1+i*.5)+i*.5)%1)*1.0-.5;cs[i].position.x=x;}mo.scale.setScalar(1+Math.sin(t*(q>1?6:1))*.04);});
  feat('moonwin','attic_obs');
})();

/* 6. אולם החנוכה: סביבון ענק על מעמד */
(function(){
  var g=grp(1.55,0,-43.7,0),wd=M(0x6a4a2a,.8);
  mesh(g,new T.CylinderGeometry(.22,.26,.45,10),wd,0,.225,0);
  var sp=new T.Group();sp.position.set(0,.85,0);g.add(sp);
  mesh(sp,new T.BoxGeometry(.3,.3,.3),M(0x2a5aa8,.5),0,.12,0);
  mesh(sp,new T.ConeGeometry(.21,.26,4),M(0x2a5aa8,.5),0,-.16,0,[Math.PI,Math.PI/4,0]).rotation.set(Math.PI,Math.PI/4,0);
  mesh(sp,new T.CylinderGeometry(.02,.02,.2,5),M(0xd8b860,.4),0,.37,0);
  var fm=M(0xffe9b0,.5),fb=new T.BoxGeometry(.09,.12,.01);
  [[0,.15,.151,0],[.151,.15,0,Math.PI/2],[0,.15,-.151,Math.PI],[-.151,.15,0,-Math.PI/2]].forEach(function(p){var m=mesh(sp,fb,fm,p[0],p[1],p[2]);m.rotation.y=p[3];});
  var k0=0,lt=0,a=0;
  C.items.a46_dreidel=function(){k0=now()+3200;C.sfx('chat');C.toast('🪀 סביבון ענק מסתובב על מעמד. הוא נעצר פעם אחת על "נס" ופעם אחת על "גדול", ומסרב לפרט מה קרה כאן בדיוק.');tone(400,.1,'square',.03);tone(500,.1,'square',.03,.12);tone(600,.1,'square',.03,.24);};
  hit("a46_dreidel",1.55,.85,-43.7,.5);
  ANI.push(function(t){var dt=Math.min(.1,Math.abs(t-lt));lt=t;var q=Math.max(0,(k0-now())/3200);a+=dt*(.5+q*12);sp.rotation.y=a;sp.rotation.z=q*.25*Math.sin(t*9);});
  feat('dreidel','attic_main');
})();

}catch(e){console.warn('r46_attic',e);}
});
