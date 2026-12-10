/* wing_r48_attic: ריצה 48 - עליית הגג. 2 משחקי חדר (קוד הנרות, ריבוע הקסם) + 4 עצמים. */
addWing('r48_attic', function(C){
try{
var T=C.THREE,FY=7.2,PI=Math.PI;
C.feat=C.feat||[];
function reg(k,room){C.feat['attic_r48_'+k]=room;}
var G=new T.Group();G.position.set(0,FY,0);C.scene.add(G);G.visible=false;G.userData.r48=1;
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
function feat(k,room){reg(k,room);C.feats=C.feats||[];C.feats.push('r48:attic-'+k);}
function game(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var f=function(box,done){if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}
    var g=last={dead:false,won:false,tm:[]};
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r48force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  f.roomId=id;f.isR24=true;f.isR33=true;f.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=f;(C.r48games=C.r48games||{})[id]=f;C.feats=C.feats||[];C.feats.push('r48:attic:'+key);reg(key,id);
}



/* משחק 1. הגג: כבו-הדליקו - 3x3 פנסים, לחיצה הופכת את הפנס ושכניו. המטרה: כל הפנסים דולקים */
game('attic_roof','game_lights-out',function(box,g){
  head(box,'🏮 פנסי הגג','תשעה פנסים. לחיצה על פנס הופכת אותו ואת ארבעת שכניו (למעלה, למטה, ימין, שמאל). המטרה: שכל הפנסים ידלקו.');
  var S=[],n,on,presses=[],cells=[];
  function tog(i){var r=Math.floor(i/3),c=i%3;[[0,0],[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){var rr=r+d[0],cc=c+d[1];if(rr>=0&&rr<3&&cc>=0&&cc<3)on[rr*3+cc]^=1;});}
  on=[1,1,1,1,1,1,1,1,1];
  var cnt=4+Math.floor(Math.random()*4);S=[0,1,2,3,4,5,6,7,8].sort(function(){return Math.random()-.5;}).slice(0,cnt);
  S.forEach(tog);
  var st=el('div','text-align:center;font-size:14px;color:#ffe9b0;min-height:20px;direction:rtl','לחיצות: 0',box);
  var grid=el('div','display:grid;grid-template-columns:repeat(3,64px);gap:6px;justify-content:center;direction:ltr;margin:8px auto',null,box);
  var tr=0;
  function paint(){cells.forEach(function(c,i){c.textContent=on[i]?'🏮':'·';c.style.background=on[i]?'#6a4a1a':'#1e1a30';c.style.borderColor=on[i]?'#ffd060':'#554a80';});}
  function press(i){if(g.won)return;tog(i);tr++;st.textContent='לחיצות: '+tr;C.sfx('pick');paint();if(on.every(function(v){return v;}))g.win('כל תשעת הפנסים נדלקים והגג כולו זוהר בצהוב חם.');}
  for(var i=0;i<9;i++)(function(k){var c=el('button',BT+'width:64px;height:64px;font-size:28px',null,grid);c.onclick=function(){press(k);};cells.push(c);})(i);
  g.solve=function(){S.forEach(function(k){press(k);});};
  paint();
});

/* משחק 2. גרם המדרגות: זיכרון - 6 זוגות סמלי חנוכה, 12 קלפים */
game('attic_stairs','game_stair-memory',function(box,g){
  head(box,'🃏 זיכרון המדרגות','שנים עשר קלפים הפוכים על המדרגות. הפכו שניים בכל תור ומצאו את כל ששת הזוגות. זוג שלא תואם מתהפך חזרה.');
  var E=['🕎','🍩','🪔','🕯️','⭐','🧈'],D=E.concat(E).sort(function(){return Math.random()-.5;}),open=[],found={},busy=false,cells=[],tries=0;
  var st=el('div','text-align:center;font-size:14px;color:#ffe9b0;min-height:20px;direction:rtl','ניסיונות: 0',box);
  var grid=el('div','display:grid;grid-template-columns:repeat(4,56px);gap:6px;justify-content:center;direction:ltr;margin:8px auto',null,box);
  function paint(){cells.forEach(function(c,i){var sh=found[i]||open.indexOf(i)>=0;c.textContent=sh?D[i]:'?';c.style.background=found[i]?'#3a5a2a':sh?'#5a4a9a':'#2a2146';});}
  function flip(i){if(g.won||busy||found[i]||open.indexOf(i)>=0)return;open.push(i);C.sfx('pick');paint();
    if(open.length===2){tries++;st.textContent='ניסיונות: '+tries;var a=open[0],b=open[1];
      if(D[a]===D[b]){found[a]=found[b]=1;open=[];paint();if(Object.keys(found).length===12)g.win('כל הזוגות נמצאו והמדרגות מרגישות פתאום קצת פחות חורקות.');}
      else{busy=true;g.tm.push(setTimeout(function(){open=[];busy=false;paint();},800));}}}
  for(var i=0;i<12;i++)(function(k){var c=el('button',BT+'width:56px;height:56px;font-size:26px',null,grid);c.onclick=function(){flip(k);};cells.push(c);})(i);
  g.solve=function(){busy=false;open=[];for(var i=0;i<12;i++)found[i]=1;paint();g.win('כל הזוגות נמצאו והמדרגות מרגישות פתאום קצת פחות חורקות.');};
  paint();
});

/* 1. המחסן: מזחלת עץ ישנה עם פעמון מתנדנד; לחיצה: מצלצל */
(function(){
  var g=grp(-9.5,0,-43.5,.8),wd=M(0x7a4a22,.9),rn=M(0x777c84,.4,.7);
  mesh(g,new T.BoxGeometry(.9,.05,.4),wd,0,.2,0);
  mesh(g,new T.BoxGeometry(.9,.22,.03),wd,0,.32,-.2);
  mesh(g,new T.BoxGeometry(.05,.18,.4),wd,-.35,.28,0);
  for(var s=-1;s<=1;s+=2){mesh(g,new T.BoxGeometry(1.05,.03,.03),rn,0,.1,s*.17);mesh(g,new T.BoxGeometry(.03,.12,.03),rn,-.3,.15,s*.17);mesh(g,new T.BoxGeometry(.03,.12,.03),rn,.3,.15,s*.17);mesh(g,new T.CylinderGeometry(.03,.03,.04,6),rn,.54,.14,s*.17,[0,0,1.2]);}
  mesh(g,new T.CylinderGeometry(.012,.012,.3,5),rn,.2,.37,0);mesh(g,new T.BoxGeometry(.04,.02,.04),rn,.2,.53,0);var bp=new T.Group();bp.position.set(.2,.52,0);g.add(bp);
  mesh(bp,new T.CylinderGeometry(.005,.005,.2,4),rn,0,.1,0);
  mesh(bp,new T.SphereGeometry(.05,7,6),M(0xe8b030,.3,.6),0,-.02,0);
  var k0=0;
  C.items.a48_sled=function(){k0=now()+2400;C.sfx('chat');C.toast('🛷 מזחלת עץ ישנה עם פעמון קטן. בקיץ היא מתגעגעת לשלג, ובחנוכה היא מתגעגעת לסבא.');tone(1500,.2,'sine',.03);tone(1800,.2,'sine',.025,.12);};
  hit('a48_sled',-9.5,.3,-43.5,.6);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/2400);bp.rotation.z=Math.sin(t*(1.2+q*10))*(.05+q*.5);});
  feat('sled','attic_store');
})();

/* 2. המחבוא: שתיל בעציץ שצומח; לחיצה: גדל ופורח */
(function(){
  var g=grp(-5.3,0,-48.7,0),pt=M(0xa0522d,.9),gr=M(0x3f8f3a,.8);
  mesh(g,new T.CylinderGeometry(.14,.1,.2,8),pt,0,.1,0);
  mesh(g,new T.CylinderGeometry(.13,.13,.02,8),M(0x3a2a14,1),0,.2,0);
  var st=new T.Group();st.position.set(0,.2,0);g.add(st);
  var stem=mesh(st,new T.CylinderGeometry(.012,.016,.3,5),gr,0,.15,0);
  var L=[];[-1,1].forEach(function(s){var l=mesh(st,new T.SphereGeometry(.06,6,5),gr,s*.07,.2,0);l.scale.set(1.4,.3,.8);l.rotation.z=s*.4;L.push(l);});
  var fl=new T.Group();fl.position.set(0,.31,0);st.add(fl);
  for(var i=0;i<5;i++){var a=i*1.2566,p=mesh(fl,new T.SphereGeometry(.035,6,5),M(0xff7aa8,.7),Math.cos(a)*.045,0,Math.sin(a)*.045);}
  mesh(fl,new T.SphereGeometry(.025,6,5),B(0xffd040),0,0,0);
  var k0=0;
  C.items.a48_sprout=function(){k0=now()+3000;C.sfx('chat');C.toast('🌱 השתיל מזנק למעלה ופורח בורוד. מי שמימן את המחבוא כנראה השקה אותו בסוד.');[523,659,784,1047].forEach(function(f,i){tone(f,.12,'sine',.03,i*.1);});};
  hit('a48_sprout',-5.3,.35,-48.7,.45);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/3000),gr2=q>0?1+Math.sin(q*PI)*.6:1;st.scale.y=gr2;fl.scale.setScalar(q>0?1+Math.sin(q*PI)*.5:1);st.rotation.z=Math.sin(t*1.3)*.05;});
  feat('sprout','attic_secret');
})();

/* 3. הגניזה: שולחן קריאה עם ספר פתוח ונוצת כתיבה שכותבת; לחיצה: כותבת מהר */
(function(){
  var g=grp(8.4,0,-41.0,0),wd=M(0x4a2e18,.85);
  mesh(g,new T.BoxGeometry(.06,1.0,.06),wd,0,.5,0);
  mesh(g,new T.BoxGeometry(.5,.04,.4),wd,0,.02,0);
  var tp=mesh(g,new T.BoxGeometry(.62,.04,.44),wd,0,1.02,0,[-.4,0,0]);
  var pg=M(0xf2e8c8,.9);
  mesh(g,new T.BoxGeometry(.28,.01,.38),pg,-.15,1.07,.02,[-.4,0,.05]);
  mesh(g,new T.BoxGeometry(.28,.01,.38),pg,.15,1.07,.02,[-.4,0,-.05]);
  var qu=new T.Group();qu.position.set(.1,1.12,.1);g.add(qu);
  var fm=mesh(qu,new T.CylinderGeometry(.004,.004,.3,4),M(0xf0f0f0,.8),0,.15,0,[0,0,-.5]);
  mesh(qu,new T.SphereGeometry(.01,5,4),B(0x112244),0,0,0);
  var k0=0;
  C.items.a48_lectern=function(){k0=now()+2400;C.sfx('chat');C.toast('🪶 שולחן קריאה עם ספר פתוח ונוצת כתיבה שכותבת לבד. היא רק מעתיקה את מה שכבר כתוב, אבל בהתלהבות.');tone(900,.05,'triangle',.03);tone(1100,.05,'triangle',.03,.08);tone(1000,.05,'triangle',.03,.16);};
  hit('a48_lectern',8.4,.9,-41.0,.55);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/2400),f=2+q*8;qu.position.x=.1+Math.sin(t*f)*.1;qu.position.z=.1+Math.sin(t*f*2.3)*.04;qu.position.y=1.12+Math.abs(Math.sin(t*f*1.7))*.02;});
  feat('lectern','attic_genizah');
})();

/* 4. המצפה: מד רוח (אנמומטר) מסתובב; לחיצה: מסתובב מהר */
(function(){
  var g=grp(11.3,0,-43.2,0),mt=M(0x2a2a30,.5,.6),cm=M(0xe8b030,.4,.5);
  mesh(g,new T.CylinderGeometry(.015,.02,1.4,6),mt,0,.7,0);
  mesh(g,new T.CylinderGeometry(.1,.12,.04,8),mt,0,.02,0);
  var rt=new T.Group();rt.position.set(0,1.42,0);g.add(rt);
  for(var i=0;i<3;i++){var a=i*2*PI/3,arm=new T.Group();arm.rotation.y=a;rt.add(arm);mesh(arm,new T.CylinderGeometry(.008,.008,.24,4),mt,.12,0,0,[0,0,PI/2]);mesh(arm,new T.SphereGeometry(.05,7,5,0,PI),cm,.25,0,0,[0,0,PI/2]);}
  var k1=0;
  C.items.a48_anemo=function(){k1=now()+2600;C.sfx('chat');C.toast('🌬️ מד הרוח מסתובב כמו משוגע. הוא מודד רק את הרוח שאתם עושים.');tone(500,.08,'triangle',.02);tone(700,.08,'triangle',.02,.08);};
  hit('a48_anemo',11.3,1.2,-43.2,.5);
  var ang=0,lt=0;
  ANI.push(function(t){var q=Math.max(0,(k1-now())/2600),dt=Math.min(.1,t-lt);lt=t;ang+=dt*(1.2+q*12);rt.rotation.y=ang;});
  feat('anemometer','attic_obs');
})();
}catch(e){console.warn('r48_attic',e);}
});
