/* wing_r30_attic: ריצה 27 - עליית הגג. 2 משחקי חדר (attic_hall, attic_genizah) + 5 עצמים. */
addWing('r30_attic', function(C){
try{
var T=C.THREE,FY=7.2;
C.feat=C.feat||[];
function reg(k,room){C.feat['attic_r30_'+k]=room;}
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
    if(old&&!C.r30force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  f.roomId=id;f.isR30=true;f.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=f;(C.r30games=C.r30games||{})[id]=f;C.feats=C.feats||[];C.feats.push('r30:attic:'+key);reg(key,id);
}
function feat(k,room){C.feats=C.feats||[];C.feats.push('r30:attic:'+k);reg(k,room);}
function bx(g,w,h,d,m,x,y,z){return mesh(g,new T.BoxGeometry(w,h,d),m,x,y,z);}


/* 1. אולם הכניסה: "סביבון נגד ינשוף" - איקס עיגול 3x3, מנצחים את הינשוף */
game('attic_hall','hall-ttt',function(box,g){
  head(box,'🦉 סביבון נגד ינשוף','הינשוף של העליית גג מציע משחק. שלשה בשורה, בעמודה או באלכסון מנצחת. אתם 🕎 והוא 🦉. תיקו מתחיל משחק חדש.');
  var stat=el('div','text-align:center;font-size:14px;color:#bfe3ff;min-height:20px',null,box),b=[0,0,0,0,0,0,0,0,0],bt=[],busy=false,i;
  var L=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  var wrap=el('div','display:grid;grid-template-columns:repeat(3,1fr);gap:8px;direction:ltr;max-width:240px;margin:8px auto;background:#2a1e10;padding:10px;border-radius:14px',null,box);
  function wn(p){for(var k=0;k<8;k++){var l=L[k];if(b[l[0]]===p&&b[l[1]]===p&&b[l[2]]===p)return true;}return false;}
  function full(){return b.every(function(v){return v;});}
  function paint(){bt.forEach(function(x,k){x.textContent=b[k]===1?'🕎':b[k]===2?'🦉':'';});}
  function find(p){for(var k=0;k<8;k++){var l=L[k],c=0,e=-1;for(var m=0;m<3;m++){if(b[l[m]]===p)c++;else if(!b[l[m]])e=l[m];}if(c===2&&e>=0)return e;}return -1;}
  function reset(msg){stat.textContent=msg;busy=true;g.tm.push(setTimeout(function(){if(g.won)return;b=[0,0,0,0,0,0,0,0,0];paint();busy=false;stat.textContent='משחק חדש. תורכם.';},1100));}
  function ai(){if(g.won)return;var m=find(2);if(m<0)m=find(1);
    if(m<0&&!b[4]&&Math.random()<.8)m=4;
    if(m<0){var fr=[];for(var k=0;k<9;k++)if(!b[k])fr.push(k);m=fr[Math.floor(Math.random()*fr.length)];}
    b[m]=2;paint();C.sfx('bad');
    if(wn(2)){reset('הינשוף ניצח. נסו שוב.');return;}
    if(full()){reset('תיקו.');return;}
    busy=false;}
  function press(k){if(g.won||busy||b[k])return;b[k]=1;C.sfx('pick');paint();
    if(wn(1)){busy=true;g.tm.push(setTimeout(function(){g.win('הסביבון ניצח את הינשוף, והוא פותח לכם את הדרך בנהמה עצבנית.');},300));return;}
    if(full()){reset('תיקו.');return;}
    busy=true;g.tm.push(setTimeout(ai,420));}
  for(i=0;i<9;i++)(function(k){var x=el('button',BT+'height:68px;font-size:32px;background:#3a2c1a',null,wrap);bt.push(x);x.onclick=function(){press(k);};})(i);
  paint();stat.textContent='תורכם.';
  g.solve=function(){b=[1,1,1,0,2,2,0,0,0];paint();g.win('הסביבון ניצח את הינשוף, והוא פותח לכם את הדרך בנהמה עצבנית.');};
});

/* 2. הגניזה: "כתמי דיו" - שדה מוקשים 4x4, שלושה כתמים */
game('attic_genizah','genizah-ink',function(box,g){
  head(box,'🖋️ כתמי הדיו','שלושה כתמי דיו מסתתרים בין דפי הגניזה. לחצו על דף כדי לגלות אותו. המספר אומר כמה כתמים נמצאים בסביבתו הישירה (כולל באלכסון). גלו את כל הדפים הנקיים. כתם שנשפך מחזיר אתכם להתחלה.');
  var n=4,N=16,ink=[],open=[],first=true,bt=[],i;
  var stat=el('div','text-align:center;font-size:14px;color:#bfe3ff;min-height:20px',null,box);
  var wrap=el('div','display:grid;grid-template-columns:repeat(4,1fr);gap:6px;direction:ltr;max-width:280px;margin:8px auto;background:#2a1e10;padding:10px;border-radius:14px',null,box);
  function nb(k){var r=Math.floor(k/n),c=k%n,o=[];for(var a=-1;a<=1;a++)for(var d=-1;d<=1;d++){if(!a&&!d)continue;var rr=r+a,cc=c+d;if(rr>=0&&rr<n&&cc>=0&&cc<n)o.push(rr*n+cc);}return o;}
  function cnt(k){return nb(k).filter(function(q){return ink[q];}).length;}
  function place(safe){var cand=[],k;for(k=0;k<N;k++)if(k!==safe)cand.push(k);ink=[];for(k=0;k<N;k++)ink.push(false);
    for(var m=0;m<3;m++){var j=Math.floor(Math.random()*cand.length);ink[cand[j]]=true;cand.splice(j,1);}}
  function paint(){var o=0;bt.forEach(function(x,k){if(open[k]){x.textContent=cnt(k)||'';x.style.background='#d8c89a';x.style.color='#3a2410';o++;}else{x.textContent='📜';x.style.background='#5a3e1c';x.style.color='#fff';}});stat.textContent='נגלו '+o+'/'+(N-3);}
  function flood(k){if(open[k]||ink[k])return;open[k]=true;if(cnt(k)===0)nb(k).forEach(flood);}
  function done(){var c=0;for(var k=0;k<N;k++)if(open[k])c++;return c>=N-3;}
  function press(k){if(g.won||open[k])return;
    if(first){first=false;if(ink[k])place(k);}
    if(ink[k]){C.sfx('bad');stat.textContent='כתם נשפך! הדפים חוזרים לערימה.';open=[];for(var q=0;q<N;q++)open.push(false);bt[k].textContent='🖋️';g.tm.push(setTimeout(paint,700));return;}
    C.sfx('pick');flood(k);paint();
    if(done())g.tm.push(setTimeout(function(){g.win('כל הדפים הנקיים נגלו, והכתמים נשארו במקומם. הגניזה מסודרת.');},300));}
  for(i=0;i<N;i++)open.push(false);
  place(-1);
  for(i=0;i<N;i++)(function(k){var x=el('button',BT+'height:58px;font-size:24px;font-weight:bold',null,wrap);bt.push(x);x.onclick=function(){press(k);};})(i);
  paint();
  g.solve=function(){for(var k=0;k<N;k++)open[k]=!ink[k];paint();g.win('כל הדפים הנקיים נגלו, והכתמים נשארו במקומם. הגניזה מסודרת.');};
});

/* 3. המחסן: מכונת כתיבה ישנה על שולחן, לחיצה מקלידה ודף עולה */
(function(){
  var g=grp(-4.0,0,-40.8,-Math.PI/2),wd=M(0x5a3a1c,.85),bk=M(0x1c1c20,.5),kc=M(0xe8e0cc,.7),pp=M(0xf4efdc,.9);
  bx(g,.9,.06,.55,wd,0,.7,0);
  [[-.4,-.22],[-.4,.22],[.4,-.22],[.4,.22]].forEach(function(p){bx(g,.06,.7,.06,wd,p[0],.35,p[1]);});
  bx(g,.42,.14,.32,bk,0,.8,0);
  var kg=new T.BoxGeometry(.035,.02,.035),ks=[];
  for(var r=0;r<3;r++)for(var c=0;c<6;c++)ks.push(mesh(g,kg,kc,-.11+c*.045+(r%2)*.02,.88,.13-r*.04));
  var car=new T.Group();car.position.set(0,.98,-.14);g.add(car);
  mesh(car,new T.CylinderGeometry(.025,.025,.44,8),M(0x2a2a2e,.6),0,0,0,[0,0,Math.PI/2]);
  var sh=bx(car,.28,.2,.004,pp,0,.1,.02);
  var k0=0;
  C.items.a30_typewriter=function(){k0=now()+2600;C.sfx('chat');C.toast('⌨️ מכונת כתיבה ישנה. בדף כתוב רק: "מכתב לסבתא, חנוכה תשפ"ו, עוד לא נגמר הדיו". המקשים נלחצים לבד.');tone(900,.04,'square',.03);tone(900,.04,'square',.03,.12);tone(900,.04,'square',.03,.24);tone(1300,.12,'sine',.04,.4);};
  hit('a30_typewriter',-4.0,.9,-40.8,.55);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/2600),i;
    for(i=0;i<ks.length;i++)ks[i].position.y=.88-(q>0&&Math.sin(t*14+i*1.7)>.85?.012:0);
    car.position.x=q>0?Math.sin(t*6)*.04*q:0;sh.position.y=.1+(k0?(1-q)*.12:0);});
  feat('typewriter','attic_store');
})();

/* 4. המצפה: מובייל כוכבים תלוי מהתקרה, מסתובב */
(function(){
  var g=grp(7.4,0,-43.9,0),gd=B(0xffb820),st=M(0x8a7a5a,.6),mb=new T.Group();
  mb.position.y=2.9;g.add(mb);
  mesh(mb,new T.CylinderGeometry(.01,.01,.5,4),st,0,.25,0);
  var arm=new T.CylinderGeometry(.008,.008,.9,4),sg=new T.CylinderGeometry(.11,.11,.02,5),sp=new T.CylinderGeometry(.005,.005,.4,3);
  var stars=[];
  [[0,-.1],[Math.PI*2/3,-.3],[Math.PI*4/3,-.2]].forEach(function(a){
    var h=new T.Group();h.rotation.y=a[0];h.position.y=a[1];mb.add(h);
    mesh(h,arm,st,.45,0,0,[0,0,Math.PI/2]);
    mesh(h,sp,st,.9,-.2,0);stars.push(mesh(h,sg,gd,.9,-.4,0,[Math.PI/2,0,0]));
  });
  var k0=0;
  C.items.a30_starmobile=function(){k0=now()+3200;C.sfx('chat');C.toast('⭐ מובייל של שלושה כוכבים זהובים. פעם הוא תלה מעל עריסה, ועכשיו הוא מסתכל על הכוכבים האמיתיים בחלון.');tone(1046,.5,'sine',.03);tone(1318,.5,'sine',.03,.2);tone(1568,.6,'sine',.03,.4);};
  hit('a30_starmobile',7.4,2.2,-43.9,.7);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/3200);mb.rotation.y=t*.25+(q>0?(1-q*q)*10:0);stars.forEach(function(s,i){s.rotation.z=t*(1+q*3)+i;});});
  feat('starmobile','attic_obs');
})();

/* 5. הלול: ארנב בסל קש, אוזניים זזות וקפיצה בלחיצה */
(function(){
  var g=grp(-1.9,0,-47.4,.6),sw=M(0xc8a050,.95),fur=M(0xe4dccb,.95),pk=M(0xe8a0a8,.8);
  mesh(g,new T.CylinderGeometry(.3,.24,.2,10,1,true),sw,0,.1,0);
  mesh(g,new T.CircleGeometry(.24,10),M(0x9a7a38,1),0,.02,0,[-Math.PI/2,0,0]);
  var rb=new T.Group();rb.position.y=.2;g.add(rb);
  var bd=mesh(rb,new T.SphereGeometry(.17,8,6),fur,0,.1,0);bd.scale.set(1,.85,1.2);
  var hd=mesh(rb,new T.SphereGeometry(.1,8,6),fur,0,.25,.15);
  var eg=new T.BoxGeometry(.035,.2,.02),e1=mesh(rb,eg,fur,-.04,.43,.13),e2=mesh(rb,eg,fur,.04,.43,.13);
  var pg=new T.BoxGeometry(.015,.12,.01);mesh(rb,pg,pk,-.04,.43,.145);mesh(rb,pg,pk,.04,.43,.145);
  var eye=new T.SphereGeometry(.015,4,3),bl=B(0x111111);mesh(rb,eye,bl,-.04,.28,.24);mesh(rb,eye,bl,.04,.28,.24);
  mesh(rb,eye,B(0xe08090),0,.25,.255);
  mesh(rb,new T.SphereGeometry(.05,6,4),fur,0,.12,-.22);
  var k0=0;
  C.items.a30_rabbit=function(){k0=now()+1200;C.sfx('chat');C.toast('🐇 ארנב לבן בסל קש בין היונים. אף אחד לא יודע איך הוא עלה לעליית הגג, וגם הוא לא מספר.');tone(520,.08,'sine',.04);tone(700,.1,'sine',.04,.14);};
  hit('a30_rabbit',-1.9,.5,-47.4,.5);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/1200);
    rb.position.y=.2+(q>0?Math.abs(Math.sin((1-q)*Math.PI*3))*.25:0);
    e1.rotation.z=Math.sin(t*1.3)*.08+(q>0?.4*q:0);e2.rotation.z=-Math.sin(t*1.1+1)*.08-(q>0?.4*q:0);
    hd.position.y=.25+Math.sin(t*3)*.004;});
  feat('rabbit','attic_loft');
})();

/* 6. הגג: חבית גשם עם טפטוף וטבעות מים */
(function(){
  var g=grp(7.7,3,-51.1,0),wd=M(0x6a4624,.85),ir=M(0x2a2a2e,.5);
  mesh(g,new T.CylinderGeometry(.3,.26,.6,12,1,true),wd,0,.3,0);
  mesh(g,new T.CylinderGeometry(.31,.31,.025,12,1,true),ir,0,.1,0);mesh(g,new T.CylinderGeometry(.285,.285,.025,12,1,true),ir,0,.45,0);
  mesh(g,new T.CircleGeometry(.27,12),new T.MeshStandardMaterial({color:0x4a88b8,roughness:.2}),0,.5,0,[-Math.PI/2,0,0]);
  var rm=new T.MeshBasicMaterial({color:0xcfe8ff,transparent:true,opacity:.6,side:T.DoubleSide,depthWrite:false});
  var rp=mesh(g,new T.RingGeometry(.9,1,16),rm,0,.505,0,[-Math.PI/2,0,0]);
  var dr=mesh(g,new T.SphereGeometry(.025,5,4),B(0x9cc8ff),0,1.2,0);
  var k0=0;
  C.items.a30_barrel=function(){k0=now()+1500;C.sfx('chat');C.toast('🛢️ חבית גשם על הגג. כל טיפה שנופלת בה יודעת שהחנוכה כבר כאן.');tone(660,.2,'sine',.05);tone(440,.25,'sine',.04,.1);};
  hit('a30_barrel',7.7,3.4,-51.1,.5);
  ANI.push(function(t){var ph=(t*(k0>now()?2.2:.7))%1,fall=Math.min(1,ph/.6);
    dr.visible=ph<.6;dr.position.y=1.2-fall*fall*.7;
    var rr=ph<.6?0:(ph-.6)/.4;rp.visible=rr>0;rp.scale.setScalar(.04+rr*.24);rm.opacity=.7*(1-rr);});
  feat('barrel','attic_roof');
})();

/* 7. אולם החנוכה: קופסת נרות, כל לחיצה מדליקה נר נוסף */
(function(){
  var g=grp(2.1,0,-41.2,-Math.PI/2),wd=M(0x5a3a1c,.85),cn=[M(0xd04040,.8),M(0x4080d0,.8),M(0xe0c040,.8),M(0x50b060,.8)],fl=B(0xffcc50);
  bx(g,.9,.5,.4,wd,0,.25,0);bx(g,.96,.04,.46,M(0x7a5028,.8),0,.52,0);
  var cg=new T.CylinderGeometry(.03,.03,.2,6),fg=new T.ConeGeometry(.025,.07,5),fs=[],lit=0;
  for(var i=0;i<4;i++){var x=-.3+i*.2;mesh(g,cg,cn[i],x,.64,0);var f=mesh(g,fg,fl,x,.78,0);f.visible=false;fs.push(f);}
  C.items.a30_candlebox=function(){C.sfx('pick');lit=(lit+1)%5;fs.forEach(function(f,i){f.visible=i<lit;});
    C.toast(lit===0?'🕯️ כל הנרות כבו. מתחילים מההתחלה.':lit===4?'🕯️ ארבעה נרות דולקים בארבעה צבעים. כמעט חנוכה שלמה.':'🕯️ הדלקתם עוד נר בקופסה. נרות: '+lit+'/4.');
    tone(500+lit*120,.2,'triangle',.04);};
  hit('a30_candlebox',2.1,.7,-41.2,.5);
  ANI.push(function(t){for(var i=0;i<4;i++){var f=fs[i];if(f.visible){f.scale.y=1+Math.sin(t*11+i*2)*.18;f.scale.x=1+Math.sin(t*9+i)*.1;}}});
  feat('candlebox','attic_main');
})();
}catch(e){console.warn('r30_attic',e);}
});
