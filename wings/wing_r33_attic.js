/* wing_r33_attic: ריצה 32 - עליית הגג. 2 משחקי חדר (נרות האחרון, מיון יונים) + 4 עצמים. נראה ומונפש רק בעליית הגג. */
addWing('r33_attic', function(C){
try{
var T=C.THREE,FY=7.2,PI=Math.PI;
C.feat=C.feat||[];
function reg(k,room){C.feat['attic_r33_'+k]=room;}
var G=new T.Group();G.position.set(0,FY,0);C.scene.add(G);G.visible=false;G.userData.r33=1;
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
function feat(k,room){reg(k,room);C.feats=C.feats||[];C.feats.push('r33:attic-'+k);}
function game(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var f=function(box,done){if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}
    var g=last={dead:false,won:false,tm:[]};
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r33force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  f.roomId=id;f.isR24=true;f.isR33=true;f.variant=true;f.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=f;C.feats=C.feats||[];C.feats.push('r33:attic:'+key);reg(key,id);
}


/* משחק 1. אולם החנוכה: "הנר האחרון" - ניים: מסירים 1-3 נרות בתורות, מי שמסיר את האחרון מנצח */
game('attic_main','game_last-candle',function(box,g){
  head(box,'🕯️ הנר האחרון','בתורות מכבים אחד עד שלושה נרות. מי שמכבה את הנר האחרון מנצח. אתם פותחים. חשבו כמה להשאיר לשמש.');
  var N0=[11,15,19][Math.floor(Math.random()*3)],n=N0;
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:40px;direction:rtl;line-height:1.4',null,box);
  var row=el('div','display:flex;flex-wrap:wrap;gap:4px;justify-content:center;direction:ltr;margin:8px auto;max-width:300px;font-size:26px',null,box);
  var bar=el('div','display:flex;gap:8px;justify-content:center;direction:ltr;margin:8px 0',null,box);
  function paint(){row.textContent='';for(var i=0;i<N0;i++)el('span','width:26px;text-align:center;opacity:'+(i<n?1:.2),i<n?'🕯️':'·',row);}
  function msg(t){st.textContent=t;}
  function me(k){if(g.won||g.busy||k>n)return;n-=k;C.sfx('pick');paint();
    if(n===0){g.win('הנר האחרון כבה בידיים שלכם והעליה מוארת בזכרון.');return;}
    g.busy=1;msg('תור הינשוף...');
    g.tm.push(setTimeout(function(){g.busy=0;if(g.dead)return;var t=n%4;if(t===0)t=1+Math.floor(Math.random()*Math.min(3,n));if(t>n)t=n;n-=t;paint();C.sfx('pick');
      if(n===0){msg('הינשוף כיבה את האחרון. מתחילים מחדש.');C.sfx('bad');g.tm.push(setTimeout(function(){n=N0;paint();msg('נשארו '+n+' נרות. בחרו כמה לכבות.');},900));}
      else msg('הינשוף כיבה '+t+'. נשארו '+n+' נרות.');},500));}
  [1,2,3].forEach(function(k){var b=el('button',BT+'width:70px;height:48px;font-size:17px;background:#8a5a20','כבו '+k,bar);b.onclick=function(){me(k);};});
  g.solve=function(){if(g.won)return;g.tm.forEach(function(x){clearTimeout(x);});g.busy=0;n=N0;paint();var s=0;while(n>0&&s<20){var k=n%4;if(k===0)k=1;g.busy=0;n-=k;if(n===0){paint();g.win('הנר האחרון כבה בידיים שלכם והעליה מוארת בזכרון.');return;}var t=n%4===0?1:n%4;n-=t;s++;}paint();};
  msg('נשארו '+n+' נרות. בחרו כמה לכבות.');paint();
});

/* משחק 2. לול היונים: "מיון יונים" - מסדרים חמש יונים מהנמוכה לגבוהה בהחלפות שכנות */
game('attic_loft','game_pigeon-sort',function(box,g){
  head(box,'🕊️ מיון יונים','חמש יונים יושבות על המוט בסדר מבולבל. החליפו שכנות עד שהן מסודרות מהנמוכה (משמאל) לגבוהה (מימין), בפחות מהמהלכים המוגבלים.');
  var A,inv;do{A=[1,2,3,4,5].sort(function(){return Math.random()-.5;});inv=0;for(var i=0;i<5;i++)for(var j=i+1;j<5;j++)if(A[i]>A[j])inv++;}while(inv<4);
  var orig=A.slice(),LIM=inv+3,used=0,sel=-1;
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:22px',null,box);
  var row=el('div','display:flex;gap:6px;justify-content:center;align-items:flex-end;direction:ltr;margin:10px 0;height:110px',null,box);
  function sorted(){return A.every(function(v,i){return v===i+1;});}
  function paint(){row.textContent='';A.forEach(function(v,i){var b=el('button',BT+'width:52px;height:'+(40+v*14)+'px;background:'+(sel===i?'#2a8a3a':'#4a5a7a')+';font-size:20px','🕊️'+v,row);b.onclick=function(){tap(i);};});st.textContent='מהלכים: '+used+' מתוך '+LIM;}
  function swap(i){var t=A[i];A[i]=A[i+1];A[i+1]=t;used++;C.sfx('pick');paint();
    if(sorted()){g.win('כל היונים מסודרות במדרגות והינשוף מהנהן בהערכה.');return true;}
    if(used>=LIM){st.textContent='נגמרו המהלכים. היונים מתבלבלות מחדש.';C.sfx('bad');g.tm.push(setTimeout(function(){A=orig.slice();used=0;sel=-1;paint();},900));}return false;}
  function tap(i){if(g.won||used>=LIM)return;if(sel<0){sel=i;paint();return;}if(Math.abs(sel-i)===1){var k=Math.min(sel,i);sel=-1;swap(k);}else{sel=i;paint();}}
  g.solve=function(){if(g.won)return;A=orig.slice();used=0;sel=-1;var d=1;while(d){d=0;for(var i=0;i<4;i++)if(A[i]>A[i+1]){d=1;if(swap(i))return;}}paint();};
  paint();
});

/* 1. אולם הכניסה: מראה עתיקה עם הבהוב */
(function(){
  var g=grp(-2.54,0,-36.82,PI/2),wd=M(0x6a4a22,.7,.2);g.scale.setScalar(.8);
  mesh(g,new T.BoxGeometry(.9,1.6,.06),wd,0,1.1,0);
  mesh(g,new T.BoxGeometry(.7,1.4,.02),B(0x6a8aa0),0,1.1,.035);
  mesh(g,new T.BoxGeometry(.5,.04,.03),M(0xc8a040,.3,.6),0,1.95,.04);
  mesh(g,new T.BoxGeometry(.08,.3,.06),wd,-.25,.15,.0);mesh(g,new T.BoxGeometry(.08,.3,.06),wd,.25,.15,.0);
  var sh=mesh(g,new T.BoxGeometry(.1,1.4,.01),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.28,depthWrite:false}),0,1.1,.05,[0,0,.3]);
  var k0=0;
  C.items.a33_mirror=function(){k0=now()+2600;C.sfx('chat');C.toast('🪞 במראה העתיקה אתם נראים מעט מאובקים, וגם כמעט בטוחים שהשתקפות אחת מצמצה באיחור.');tone(1200,.3,'sine',.03);tone(1600,.4,'sine',.025,.2);};
  hit('a33_mirror',-2.4,1.1,-36.82,.5);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/2600),ph=(t*(.3+q*1.5))%2.2;sh.position.x=-.5+ph*.5;sh.visible=ph<2;});
  feat('mirror','attic_hall');
})();

/* 2. הגניזה: שעון חול על שרפרף שמתהפך בלחיצה */
(function(){
  var g=grp(6.4,0,-40.6,0),wd=M(0x5a3a1c,.85);g.scale.setScalar(1.5);
  mesh(g,new T.CylinderGeometry(.2,.22,.5,8),wd,0,.25,0);
  var hg=new T.Group();hg.position.set(0,.8,0);g.add(hg);
  var gl=new T.MeshBasicMaterial({color:0xcfe6f0,transparent:true,opacity:.35,depthWrite:false});
  mesh(hg,new T.ConeGeometry(.12,.22,8),gl,0,.11,0,[PI,0,0]);mesh(hg,new T.ConeGeometry(.12,.22,8),gl,0,-.11,0);
  mesh(hg,new T.CylinderGeometry(.15,.15,.02,8),wd,0,.24,0);mesh(hg,new T.CylinderGeometry(.15,.15,.02,8),wd,0,-.24,0);
  var sa=new T.MeshBasicMaterial({color:0xe0b860}),top=mesh(hg,new T.ConeGeometry(.09,.14,8),sa,0,.14,0,[PI,0,0]),bot=mesh(hg,new T.ConeGeometry(.09,.1,8),sa,0,-.18,0);
  var k0=0,fl=0,T0=0;
  C.items.a33_hourglass=function(){T0=now();fl+=PI;C.sfx('chat');C.toast('⏳ שעון החול מתהפך. החול זורם לאט, ובגניזה אף אחד לא ממהר, אפילו לא הזמן.');tone(500,.08,'triangle',.04);tone(380,.12,'triangle',.04,.1);};
  hit('a33_hourglass',6.4,1.3,-40.6,.5);
  ANI.push(function(t){var u=Math.min(1,(now()-T0)/900);hg.rotation.z+=((fl-hg.rotation.z)*.12);var f=((now()-T0)/1000/30)%1;f=T0?Math.min(1,f+u*0):0;var p=T0?Math.min(1,(now()-T0)/20000):.5;top.scale.y=Math.max(.05,1-p);bot.scale.y=.2+p*.8;});
  feat('hourglass','attic_genizah');
})();

/* 3. המחבוא הסודי: חתולה ישנה על כרית, נושמת ומעלה schnurr בלחיצה */
(function(){
  var g=grp(-7.9,0,-50.6,.6),fur=M(0xd08a40,.95),cu=M(0x8a1a2a,.95);
  var c=mesh(g,new T.CylinderGeometry(.42,.46,.12,14),cu,0,.06,0);
  var body=mesh(g,new T.SphereGeometry(.2,10,8),fur,0,.24,0);body.scale.set(1.4,.8,1);
  var hd=mesh(g,new T.SphereGeometry(.1,8,6),fur,.24,.24,.05);
  mesh(g,new T.ConeGeometry(.03,.07,4),fur,.26,.34,.1);mesh(g,new T.ConeGeometry(.03,.07,4),fur,.22,.34,.0);
  var tl=mesh(g,new T.TorusGeometry(.2,.03,5,10,PI*1.2),fur,-.05,.15,0,[PI/2,0,0]);
  var k0=0;
  C.items.a33_cat=function(){k0=now()+3000;C.sfx('chat');C.toast('🐈 החתולה פותחת עין אחת, מגרגרת בקול רם ומחליטה שזה לא סוד גדול מספיק כדי לקום.');tone(90,.5,'sawtooth',.03);tone(100,.5,'sawtooth',.03,.5);};
  hit("a33_cat",-7.9,.3,-50.6,.5);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/3000),s=1+Math.sin(t*(1.6+q*8))*(.03+q*.03);body.scale.set(1.4*s,.8*s,s);tl.rotation.z=Math.sin(t*.8)*.15;});
  feat('cat','attic_secret');
})();

/* 4. גרם המדרגות: חלון עגול עם ירח ועננים נודדים */
(function(){
  var g=grp(-9.7,0,-35.72,0),wd=M(0x3a2a1a,.8);
  mesh(g,new T.TorusGeometry(.32,.04,6,16),wd,0,1.8,0);
  mesh(g,new T.CircleGeometry(.3,16),B(0x16224a),0,1.8,.005);
  mesh(g,new T.CircleGeometry(.1,12),B(0xf4eec0),.08,1.85,.012);
  mesh(g,new T.CircleGeometry(.08,10),B(0x16224a),.13,1.88,.014);
  var cl=mesh(g,new T.PlaneGeometry(.2,.07),new T.MeshBasicMaterial({color:0x8090b8,transparent:true,opacity:.7,depthWrite:false}),0,1.72,.02);
  mesh(g,new T.BoxGeometry(.6,.03,.03),wd,0,1.8,.03);mesh(g,new T.BoxGeometry(.03,.6,.03),wd,0,1.8,.03);
  var k0=0;
  C.items.a33_porthole=function(){k0=now()+3000;C.sfx('chat');C.toast('🌙 דרך החלון העגול נראה ירח קטן, והעננים ממהרים. כנראה גם הם מחפשים את חדר הנרות.');tone(700,.2,'sine',.03);tone(900,.25,'sine',.03,.15);};
  hit('a33_porthole',-9.7,1.8,-35.6,.5);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/3000),ph=(t*(.04+q*.3))%1;cl.position.x=-.35+ph*.7;cl.visible=Math.abs(cl.position.x)<.24;});
  feat('porthole','attic_stairs');
})();
}catch(e){console.warn('r33_attic',e);}
});
