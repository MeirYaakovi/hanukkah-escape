/* wing_r17_attic: ריצה 17 - עליית הגג. 2 משחקי חדר (הגג, המחבוא) + 4 עצמים. */
addWing('r17_attic', function(C){
try{
var T=C.THREE,FY=7.2;
C.feat=C.feat||[];
function reg(k,room){C.feat['attic_r17_'+k]=room;}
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
    if(old&&!C.r17force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  f.roomId=id;f.isR17=true;f.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=f;C.feats=C.feats||[];C.feats.push('r17:attic:'+key);reg(key,id);
}


/* 1. גג הטירה: "צבעי הדגלונים" - ניחוש קוד של ארבעה דגלונים בצבעים שונים, עם משוב על מקום וצבע */
game('attic_roof','roof-bunting',function(box,g){
  head(box,'🎏 צבעי הדגלונים','ארבעה דגלונים בצבעים שונים נתלו על החבל בסדר סודי. לחצו על דגלון כדי להחליף צבע, ואז לחצו "בדיקה". ● אומר צבע נכון במקום נכון, ○ אומר צבע נכון במקום אחר.');
  var COL=['#d8403a','#3a78d8','#e8c43a','#3aa860','#9a58c8'],code=[],i,cur=[0,1,2,3],tries=0;
  var pool=[0,1,2,3,4];while(pool.length>1&&code.length<4){code.push(pool.splice(Math.floor(Math.random()*pool.length),1)[0]);}
  var row=el('div','display:flex;gap:10px;justify-content:center;direction:ltr;margin:8px 0',null,box),fl=[];
  var hist=el('div','direction:ltr;text-align:center;font-size:15px;line-height:1.7;min-height:30px;color:#cfe6ff',null,box);
  var ok=el('button',BT+'display:block;margin:8px auto;padding:8px 22px;background:#3a5a2a;font-size:16px','בדיקה',box);
  function paint(){fl.forEach(function(b,k){b.style.background=COL[cur[k]];});}
  for(i=0;i<4;i++)(function(k){var b=el('button',BT+'width:58px;height:70px;clip-path:polygon(0 0,100% 0,50% 100%)',null,row);fl.push(b);b.onclick=function(){if(g.won)return;cur[k]=(cur[k]+1)%5;C.sfx('pick');paint();};})(i);
  function check(){if(g.won)return;var a=0,b=0,k,j;for(k=0;k<4;k++){if(cur[k]===code[k])a++;else if(code.indexOf(cur[k])>=0)b++;}
    tries++;var line=el('div',null,cur.map(function(c){return['🟥','🟦','🟨','🟩','🟪'][c];}).join('')+'  '+'●'.repeat(a)+'○'.repeat(b)+(a+b?'':'—'),hist);
    if(a===4){C.sfx('pick');g.tm.push(setTimeout(function(){g.win('כל הדגלונים תלויים בסדר הנכון, והרוח מנפנפת בהם על גג הטירה.');},300));}
    else{C.sfx('bad');if(tries>=8){hist.textContent='';tries=0;el('div',null,'הדגלונים נפלו. מתחילים מחדש.',hist);}}}
  ok.onclick=check;paint();
  g.solve=function(){cur=code.slice();paint();check();};
});

/* 2. המחבוא: "צנצנות השמן" - מיון שמן בצבעים בשלוש צנצנות ועוד אחת ריקה, תמיד פתיר (נבדק בחיפוש) */
game('attic_secret','secret-oil',function(box,g){
  head(box,'🏺 צנצנות השמן','שלושה סוגי שמן התערבבו בארבע צנצנות. לחצו צנצנת כדי לבחור ועוד צנצנת כדי לשפוך אליה שכבה אחת. אפשר לשפוך רק לצנצנת ריקה או על אותו צבע. מיינו כך שכל צנצנת תכיל צבע אחד.');
  var OC=['#d8b030','#58a040','#c04848'],S,sel=null,path=null,mv=0;
  function key(s){return s.map(function(j){return j.join('');}).join('|');}
  function isSolved(s){return s.every(function(j){return !j.length||(j.length===3&&j[0]===j[1]&&j[1]===j[2]);});}
  function moves(s){var r=[],a,b;for(a=0;a<4;a++)if(s[a].length)for(b=0;b<4;b++)if(a!==b&&s[b].length<3&&(!s[b].length||s[b][s[b].length-1]===s[a][s[a].length-1]))r.push([a,b]);return r;}
  function apply(s,m){var n=s.map(function(j){return j.slice();});n[m[1]].push(n[m[0]].pop());return n;}
  function bfs(s){var q=[[s,[]]],seen={},h=0;seen[key(s)]=1;while(h<q.length&&h<6000){var c=q[h++];if(isSolved(c[0]))return c[1];moves(c[0]).forEach(function(m){var n=apply(c[0],m),k=key(n);if(!seen[k]){seen[k]=1;q.push([n,c[1].concat([m])]);}});}return null;}
  do{var u=[0,0,0,1,1,1,2,2,2],k;for(k=8;k>0;k--){var r=Math.floor(Math.random()*(k+1)),t=u[k];u[k]=u[r];u[r]=t;}S=[u.slice(0,3),u.slice(3,6),u.slice(6,9),[]];path=isSolved(S)?null:bfs(S);}while(!path);
  var stat=el('div','text-align:center;font-size:14px;color:#bfe3ff;min-height:20px',null,box);
  var wrap=el('div','display:flex;gap:10px;justify-content:center;direction:ltr;margin:6px auto;max-width:320px',null,box),jr=[];
  for(var q=0;q<4;q++)jr.push(el('button',BT+'flex:1;height:150px;background:#1c1810;display:flex;flex-direction:column-reverse;align-items:center;justify-content:flex-start;gap:4px;padding:6px 2px;border-radius:6px 6px 22px 22px',null,wrap));
  function paint(){jr.forEach(function(c,k){c.textContent='';c.style.borderColor=sel===k?'#ffd24a':'rgba(255,255,255,.25)';S[k].forEach(function(d){el('div','width:80%;height:38px;border-radius:8px;background:'+OC[d],null,c);});});stat.textContent='שפיכות: '+mv;}
  function press(k){if(g.won)return;
    if(sel===null){if(S[k].length){sel=k;C.sfx('pick');}}
    else if(sel===k)sel=null;
    else{var m=[sel,k];if(moves(S).some(function(x){return x[0]===m[0]&&x[1]===m[1];})){S=apply(S,m);mv++;C.sfx('pick');}else C.sfx('bad');sel=null;}
    paint();if(isSolved(S))g.tm.push(setTimeout(function(){g.win('כל סוג שמן בצנצנת משלו, והמחבוא מתמלא בריח זית חם.');},300));}
  jr.forEach(function(c,k){c.onclick=function(){press(k);};});paint();
  g.solve=function(){sel=null;var p=bfs(S);if(p)p.forEach(function(m){press(m[0]);press(m[1]);});};
});

/* 3. הלול: ביצה על קש; לחיצה סודקת אותה ואפרוח קטן בוקע, מצייץ ומקפץ */
(function(){
  var g=grp(-1.7,0,-50.7,0),sh=M(0xf4ecd8,.6);
  mesh(g,new T.BoxGeometry(.5,.5,.4),M(0x6a4a2a,.9),0,.25,0);
  mesh(g,new T.CylinderGeometry(.22,.26,.06,10),M(0xd8b860,.95),0,.53,0);
  var egg=new T.Group();egg.position.set(0,.66,0);g.add(egg);
  var top=mesh(egg,new T.SphereGeometry(.11,10,7,0,Math.PI*2,0,Math.PI/2),sh,0,.02,0),bot=mesh(egg,new T.SphereGeometry(.11,10,7,0,Math.PI*2,Math.PI/2,Math.PI/2),sh,0,.02,0);bot.scale.y=1.25;
  var ck=new T.Group();ck.position.set(0,.6,0);ck.scale.setScalar(.01);g.add(ck);
  var yl=M(0xf8d848,.8);mesh(ck,new T.SphereGeometry(.09,8,6),yl,0,.08,0);mesh(ck,new T.SphereGeometry(.06,8,6),yl,0,.2,.03);
  mesh(ck,new T.ConeGeometry(.018,.05,4),M(0xf08020),0,.2,.1,[Math.PI/2,0,0]);
  [-.03,.03].forEach(function(x){mesh(ck,new T.SphereGeometry(.009,4,3),B(0x111111),x,.22,.08);});
  var k0=0,DUR=4000;
  C.items.a17_chick=function(){k0=now()+DUR;C.sfx('chat');C.toast('🐣 הביצה נסדקת, הקליפה נפתחת, ואפרוח צהוב קטן מציץ החוצה ומצייץ. אחרי רגע הוא מתכנס חזרה פנימה.');tone(1800,.08,'square',.02,.5);tone(2200,.08,'square',.02,.7);tone(1900,.08,'square',.02,1.5);tone(2400,.08,'square',.02,1.7);};
  hit('a17_chick',-1.7,.7,-50.7,.5);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/DUR),u=1-q,o=q>0?Math.min(1,Math.max(0,Math.sin(u*Math.PI)*1.6)):0;
    egg.rotation.z=q>0&&u<.3?Math.sin(t*40)*.12:0;top.position.y=.02+o*.1;top.rotation.z=o*.7;
    ck.scale.setScalar(.01+o*.99);ck.position.y=.6+(q>0&&u>.3&&u<.8?Math.abs(Math.sin(t*9))*.05:0);});
  reg('chick','attic_loft');
})();

/* 4. הגניזה: לוח מפתחות על הקיר עם שישה מפתחות; לחיצה מנדנדת אותם בקישקוש */
(function(){
  var g=grp(9.6,1.5,-36.48,Math.PI),dk=M(0x4a2c14,.8),br=M(0xb8903a,.4);
  mesh(g,new T.BoxGeometry(.9,.5,.04),dk,0,0,0);mesh(g,new T.BoxGeometry(.96,.05,.06),M(0x6a3a1c,.7),0,.27,0);
  var K=[],kg=new T.TorusGeometry(.03,.008,4,8),sg=new T.BoxGeometry(.012,.14,.012),tg=new T.BoxGeometry(.04,.015,.012);
  for(var i=0;i<6;i++){var kk=new T.Group();kk.position.set(-.36+i*.145,.1,.03);g.add(kk);mesh(kk,new T.SphereGeometry(.012,5,4),br,0,0,0);var p=new T.Group();kk.add(p);mesh(p,kg,br,0,-.04,0);mesh(p,sg,br,0,-.14,0);mesh(p,tg,br,.02,-.18,0);K.push(p);}
  var k0=0,DUR=2200;
  C.items.a17_keyboard=function(){k0=now()+DUR;C.sfx('chat');C.toast('🗝️ לוח המפתחות מקשקש כשהמפתחות מתנדנדים זה על זה. כל מפתח פתח פעם דלת אחרת בטירה, ואף אחד לא זוכר איזו.');for(var j=0;j<7;j++)tone(2600+j*180,.12,'triangle',.02,j*.15);};
  hit('a17_keyboard',9.6,1.5,-36.7,.55);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/DUR);for(var i=0;i<6;i++)K[i].rotation.z=q>0?Math.sin(t*14+i*1.3)*.45*q:Math.sin(t*.8+i)*.01;});
  reg('keyboard','attic_genizah');
})();

/* 5. המחבוא: תיבת אוצר קטנה; לחיצה פותחת מכסה, נראות מטבעות שוקולד זהובים וניצוץ, והמכסה נסגר חזרה */
(function(){
  var g=grp(-10.6,0,-50.7,Math.PI*.25),wd=M(0x5a3418,.8),br=M(0xb8903a,.4);
  mesh(g,new T.BoxGeometry(.7,.34,.44),wd,0,.17,0);[-.3,.3].forEach(function(x){mesh(g,new T.BoxGeometry(.05,.36,.46),br,x,.18,0);});
  var lid=new T.Group();lid.position.set(0,.34,-.22);g.add(lid);
  mesh(lid,new T.CylinderGeometry(.22,.22,.7,10,1,false,0,Math.PI),wd,0,0,.22,[0,0,Math.PI/2]).rotation.set(Math.PI/2,0,Math.PI/2);
  mesh(lid,new T.BoxGeometry(.06,.07,.02),br,0,.0,.45);
  var gold=M(0xf0c030,.3),cg=new T.CylinderGeometry(.05,.05,.012,10),C0=[];
  for(var i=0;i<7;i++)C0.push(mesh(g,cg,gold,(i%4-1.5)*.13,.35+(i>3?.012:0),(i>3?.04:-.05)));
  var glow=mesh(g,new T.SphereGeometry(.2,8,6),new T.MeshBasicMaterial({color:0xffe27a,transparent:true,opacity:0,depthWrite:false}),0,.5,0);
  var k0=0,DUR=3200;
  C.items.a17_chest=function(){k0=now()+DUR;C.sfx('chat');C.toast('💰 מכסה התיבה נפתח בחריקה, ובפנים מטבעות שוקולד בעטיפה זהובה. המכסה שוב נסגר לפני שמישהו מספיק לטעום.');tone(220,.3,'sawtooth',.03);[1319,1568,2093].forEach(function(f,j){tone(f,.3,'sine',.03,.5+j*.15);});};
  hit('a17_chest',-10.6,.4,-50.7,.6);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/DUR),o=q>0?Math.min(1,Math.sin((1-q)*Math.PI)*2.2):0;lid.rotation.x=-o*1.7;glow.material.opacity=o*(.25+.1*Math.sin(t*12));glow.scale.setScalar(1+o*.3);});
  reg('chest','attic_secret');
})();

/* 6. הגג: ציפור רוח (פינווילר) צבעוני על מוט; הרוח מסובבת לאט, ולחיצה מסובבת מהר עם זמזום */
(function(){
  var g=grp(11.0,3,-50.7,0);
  mesh(g,new T.CylinderGeometry(.015,.015,1.1,5),M(0x6a5a48),0,.55,0);
  var hub=new T.Group();hub.position.set(0,1.1,.02);g.add(hub);
  var cs=[0xe04a4a,0xf0b030,0x3a8ae0,0x40b070],bg=new T.PlaneGeometry(.2,.2);
  for(var i=0;i<4;i++){var a=i*Math.PI/2,m=new T.MeshBasicMaterial({color:cs[i],side:T.DoubleSide});var b=mesh(hub,bg,m,Math.cos(a)*.11,Math.sin(a)*.11,0);b.rotation.z=a+Math.PI/4;}
  mesh(hub,new T.SphereGeometry(.03,6,5),M(0xb8903a,.4),0,0,.02);
  var k0=0,DUR=3500,ang=0;
  C.items.a17_pinwheel=function(){k0=now()+DUR;C.sfx('chat');C.toast('🎡 סביבון הרוח מסתובב במהירות והצבעים מיטשטשים לעיגול אחד. לאט לאט הוא נרגע וחוזר לזוז עם הרוח.');for(var j=0;j<10;j++)tone(500+j*20,.12,'triangle',.015,j*.3);};
  hit('a17_pinwheel',11.0,4.1,-50.7,.55);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/DUR);ang+=.02+q*.5;hub.rotation.z=ang;});
  reg('pinwheel','attic_roof');
})();
}catch(e){console.warn('r17_attic',e);}
});
