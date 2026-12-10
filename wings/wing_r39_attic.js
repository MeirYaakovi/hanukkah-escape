/* wing_r39_attic: 2 משחקים (קוד הפנסים attic_roof, צבע המילה attic_obs) + 4 עצמים (קופסת קפיץ, ספר מרחף, ארובה, מערכת שמש). */
addWing('r39_attic', function(C){
try{
var T=C.THREE,FY=7.2,PI=Math.PI;
C.feat=C.feat||[];
function reg(k,room){C.feat['attic_r39_'+k]=room;}
var G=new T.Group();G.position.set(0,FY,0);C.scene.add(G);G.visible=false;G.userData.r39=1;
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
function feat(k,room){reg(k,room);C.feats=C.feats||[];C.feats.push('r39:attic-'+k);}
function game(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var f=function(box,done){if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}
    var g=last={dead:false,won:false,tm:[]};
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r39force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  f.roomId=id;f.isR24=true;f.isR39=true;f.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=f;C.feats=C.feats||[];C.feats.push('r39:attic:'+key);reg(key,id);
}




/* משחק 1. הגג: קוד הפנסים - ניחוש קוד של 4 צבעים שונים, רמזים של במקום ובצבע בלבד */
game('attic_roof','game_lantern-code',function(box,g){
  head(box,'🏮 קוד הפנסים','ארבעה פנסים בצבעים שונים מסודרים בסדר סודי. לחצו על פנס כדי להחליף צבע, ולחצו "בדיקה". נקודה זהובה: צבע נכון במקום נכון. נקודה לבנה: צבע נכון במקום אחר. יש 8 ניסיונות, ואז הקוד מתחלף.');
  var COL=['#c0392b','#2e86c1','#27ae60','#d4ac0d','#8e44ad'],code,cur=[0,1,2,3],tries;
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:24px;direction:rtl',null,box);
  var hist=el('div','display:flex;flex-direction:column;gap:3px;align-items:center;direction:ltr;margin:6px 0;max-height:150px;overflow:auto',null,box);
  var row=el('div','display:flex;gap:8px;justify-content:center;direction:ltr;margin:8px 0',null,box);
  var cs=[];
  for(var i=0;i<4;i++)(function(i){var b=el('button',BT+'width:58px;height:58px;font-size:26px',null,row);b.onclick=function(){if(g.won)return;cur[i]=(cur[i]+1)%5;C.sfx('pick');paint();};cs.push(b);})(i);
  var go=el('button',BT+'display:block;margin:6px auto;width:130px;height:44px;font-size:16px;background:#5a3a1c','בדיקה',box);
  function fresh(){var p=[0,1,2,3,4];for(var i=4;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=p[i];p[i]=p[j];p[j]=t;}code=p.slice(0,4);tries=0;hist.textContent='';}
  function paint(){cs.forEach(function(b,i){b.style.background=COL[cur[i]];b.textContent='🏮';});st.textContent='ניסיון '+Math.min(8,tries+1)+' מתוך 8';}
  function score(a){var bl=0,wh=0;for(var i=0;i<4;i++){if(a[i]===code[i])bl++;else if(code.indexOf(a[i])>=0)wh++;}return [bl,wh];}
  function check(){if(g.won)return;var a=cur.slice(),s=score(a);tries++;
    var r=el('div','display:flex;gap:4px;align-items:center',null,hist);a.forEach(function(c){el('div','width:18px;height:18px;border-radius:50%;background:'+COL[c],null,r);});
    el('span','font-size:14px;margin-inline-start:8px;color:#ffe9b0','⚫'.repeat(0)+'●'.repeat(s[0])+'○'.repeat(s[1]),r);
    C.sfx('pick');
    if(s[0]===4){g.win('הקוד נפתח והפנסים נדלקים לפי הסדר. מישהו על הגג מוחא כפיים.');return;}
    if(tries>=8){st.textContent='נגמרו הניסיונות. קוד חדש.';fresh();g.tm.push(setTimeout(function(){if(!g.dead)paint();},900));return;}
    paint();}
  go.onclick=check;
  g.solve=function(){cur=code.slice();check();};
  fresh();paint();
});

/* משחק 2. המצפה: צבע המילה - לוחצים על צבע הדיו ולא על המילה, 6 ברצף */
game('attic_obs','game_ink-word',function(box,g){
  head(box,'🌈 צבע המילה','תופיע מילה של צבע, אבל בצבע דיו אחר. לחצו על הכפתור של צבע הדיו, לא של המילה. 6 תשובות נכונות ברצף. טעות מאפסת את הרצף.');
  var COL=['#e74c3c','#3498db','#2ecc71','#f1c40f'],NM=['אדום','כחול','ירוק','צהוב'],streak=0,ink=0;
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:24px;direction:rtl',null,box);
  var wd=el('div','text-align:center;font-size:44px;font-weight:bold;margin:10px 0;min-height:56px;background:#2a1c10;border-radius:12px;padding:6px',null,box);
  var bar=el('div','display:flex;gap:8px;justify-content:center;direction:ltr;margin:8px 0',null,box);
  function nxt(){var w=Math.floor(Math.random()*4);ink=(w+1+Math.floor(Math.random()*3))%4;wd.textContent=NM[w];wd.style.color=COL[ink];st.textContent='רצף: '+streak+' מתוך 6';}
  function pick(c){if(g.won)return;if(c===ink){streak++;C.sfx('pick');if(streak>=6){g.win('העיניים שלכם לא מתבלבלות. הכוכבים מתבלבלים במקומכם.');return;}}else{streak=0;C.sfx('bad');}nxt();}
  COL.forEach(function(c,i){var b=el('button',BT+'width:68px;height:46px;font-size:14px;background:'+c+';text-shadow:0 0 3px #000',NM[i],bar);b.onclick=function(){pick(i);};});
  g.solve=function(){streak=6;g.win('העיניים שלכם לא מתבלבלות. הכוכבים מתבלבלים במקומכם.');};
  nxt();
});

/* 1. המחסן: קופסת קפיץ, ליצן קופץ מהקופסה */
(function(){
  var g=grp(-9.8,0,-44.4,.6),wd=M(0x2e6fa8,.7);
  mesh(g,new T.BoxGeometry(.5,.45,.5),wd,0,.225,0);
  mesh(g,new T.BoxGeometry(.54,.05,.54),M(0xd4ac0d,.6),0,.47,0);
  var sp=mesh(g,new T.CylinderGeometry(.04,.04,.4,6),M(0xaaaaaa,.4,.7),0,.5,0);
  var hd=new T.Group();hd.position.set(0,.55,0);g.add(hd);
  mesh(hd,new T.SphereGeometry(.12,8,6),M(0xf0c8a0,.8),0,0,0);mesh(hd,new T.ConeGeometry(.1,.2,6),M(0xc0392b,.7),0,.18,0);mesh(hd,new T.SphereGeometry(.03,5,4),B(0xc0392b),0,0,.12);
  var k0=0;
  C.items.a39_jackbox=function(){k0=now()+1800;C.sfx('chat');C.toast('🤡 הליצן קופץ מהקופסה בקפיצה ומתנדנד. אף אחד לא ביקש את זה.');tone(300,.08,'square',.03);tone(600,.1,'square',.03,.1);};
  hit("a39_jackbox",-9.8,.4,-44.4,.5);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/1800),u=q>0?Math.abs(Math.sin((1-q)*9))*q:0;hd.position.y=.2+u*.55;hd.rotation.z=q>0?Math.sin(t*12)*.25*q:0;sp.scale.y=.4+u*1.2;sp.position.y=.3+u*.2;});
  feat('jackbox','attic_store');
})();

/* 2. הגניזה: ספר פתוח מרחף עם דפים שמתהפכים */
(function(){
  var g=grp(7.5,0,-40.3,0);
  var bk=new T.Group();bk.position.set(0,1.5,0);g.add(bk);
  var cv=M(0x6b2e1a,.8),pg=B(0xf3e6c4);
  mesh(bk,new T.BoxGeometry(.5,.02,.36),cv,0,-.03,0);
  var L=mesh(bk,new T.BoxGeometry(.24,.015,.34),pg,-.125,0,0,[0,0,.12]),Rg=mesh(bk,new T.BoxGeometry(.24,.015,.34),pg,.125,0,0,[0,0,-.12]);
  var flip=new T.Group();bk.add(flip);flip.position.set(0,.01,0);mesh(flip,new T.BoxGeometry(.24,.005,.33),pg,.12,0,0);
  var ds=new T.SphereGeometry(.012,4,3),dm=B(0xffe9a0),dots=[];
  for(var i=0;i<5;i++){var d=new T.Mesh(ds,dm);bk.add(d);dots.push(d);}
  var k0=0;
  C.items.a39_floatbook=function(){k0=now()+2200;C.sfx('chat');C.toast('📖 הספר מדפדף לבד ומרחף מעט גבוה יותר. כתוב בו רק "בבקשה לא לגעת", וזה כמובן לא עזר.');tone(500,.05,'sine',.03);tone(750,.05,'sine',.03,.12);tone(1000,.08,'sine',.03,.24);};
  hit("a39_floatbook",7.5,1.5,-40.3,.5);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/2200);bk.position.y=1.5+Math.sin(t*1.3)*.05+(q>0?.15*q:0);bk.rotation.y=Math.sin(t*.4)*.2;flip.rotation.z=-((t*(q>0?2.5:.5))%1)*PI;
    dots.forEach(function(d,i){var u=(t*.3+i/5)%1;d.position.set(Math.sin(i*2+t)*.2,.05+u*.4,Math.cos(i*3)*.12);});});
  feat('floatbook','attic_genizah');
})();

/* 3. הגג: ארובת לבנים עם עשן מתפתל */
(function(){
  var g=grp(10.6,3,-50.6,0);
  mesh(g,new T.BoxGeometry(.5,.9,.5),M(0x8a4a30,.95),0,.45,0);
  mesh(g,new T.BoxGeometry(.62,.1,.62),M(0x555555,.9),0,.95,0);
  var sg=new T.SphereGeometry(.1,6,5),ss=[];
  for(var i=0;i<5;i++){var m=new T.MeshBasicMaterial({color:0xcccccc,transparent:true,opacity:.4,depthWrite:false});var s=new T.Mesh(sg,m);g.add(s);ss.push(s);}
  var k0=0;
  C.items.a39_chimney=function(){k0=now()+2400;C.sfx('chat');C.toast('🏠 מהארובה יוצא עשן סמיך ומריח כמו סופגניות. מישהו מתחת לגג מטגן, ואף אחד לא מודה.');tone(220,.3,'sine',.03);tone(260,.3,'sine',.03,.15);};
  hit('a39_chimney',10.6,3.5,-50.6,.6);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/2400),r=q>0?1.6:.5;ss.forEach(function(s,i){var u=(t*r*.4+i/5)%1;s.position.set(Math.sin(u*6+i)*.15*u+u*.3,1.05+u*1.6,0);s.scale.setScalar(.5+u*2);s.material.opacity=(q>0?.5:.25)*(1-u);});});
  feat('chimney','attic_roof');
})();

/* 4. המצפה: מערכת שמש קטנה על דוכן, כוכבי לכת מסתובבים */
(function(){
  var g=grp(6.2,0,-43.2,0),br=M(0xb8903a,.4,.6);
  mesh(g,new T.CylinderGeometry(.04,.12,.8,6),M(0x3a2a1a,.9),0,.4,0);
  mesh(g,new T.CylinderGeometry(.32,.32,.03,12),br,0,.82,0);
  mesh(g,new T.SphereGeometry(.07,8,6),B(0xffd24a),0,.92,0);
  var pl=[],cs=[0x3498db,0xc0392b,0x2ecc71],gs=new T.SphereGeometry(.035,6,5);
  for(var i=0;i<3;i++){var p=new T.Mesh(gs,new T.MeshBasicMaterial({color:cs[i]}));g.add(p);pl.push(p);}
  var k0=0;
  C.items.a39_orrery=function(){k0=now()+3000;C.sfx('chat');C.toast('🪐 כוכבי הלכת מסתובבים מהר ונעצרים כולם בשורה. אסטרונום אמיתי היה מתרגש. גם אנחנו קצת.');tone(600,.06,'sine',.03);tone(800,.06,'sine',.03,.1);tone(1000,.06,'sine',.03,.2);};
  hit("a39_orrery",6.2,.9,-43.2,.5);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/3000),sp=q>0?4*q+1:.5;pl.forEach(function(p,i){var a=t*sp/(i+1)+i*2.1,r=.1+i*.07;p.position.set(Math.cos(a)*r*1.6,.9,Math.sin(a)*r*1.6);});});
  feat('orrery','attic_obs');
})();
}catch(e){console.warn('r39_attic',e);}
});
