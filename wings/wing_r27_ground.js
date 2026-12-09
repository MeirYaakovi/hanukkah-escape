/* wing_r27_ground (ריצה 23): קומת הקרקע. שני משחקי חדר חדשים: "תפיסת הניצוץ" (tower, תזמון) ו"זרקורי הבמה" (studio, כפתורים מצומדים);
   מתחלפים 50/50 מול הקיים (CASTLE.r27force כופה). + מנורת לבה (exit_b), כדור חוף (pool_r), לפיד קיר (tower).
   בלי אורות חדשים, גאומטריות משותפות, אנימציה רק כשהשחקן בחדר. */
addWing('r27_ground',function(C){
var T=C.THREE,scene=C.scene,PI=Math.PI,MC={},A=[];
function ERR(n,e){console.error('r27_ground '+n+': '+(e&&e.stack?e.stack:e));}
function M(h,r,m,em){var k=h+'_'+r+'_'+m+'_'+(em||0);return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:em||0,emissiveIntensity:em?.8:0}));}
var UB=new T.BoxGeometry(1,1,1),US=new T.SphereGeometry(1,10,8),UC=new T.CylinderGeometry(1,1,1,12);
function bx(g,w,h,d,m,x,y,z){var o=new T.Mesh(UB,m);o.scale.set(w,h,d);o.position.set(x,y,z);g.add(o);return o;}
function sp(g,rx,ry,rz,m,x,y,z){var o=new T.Mesh(US,m);o.scale.set(rx,ry,rz);o.position.set(x,y,z);g.add(o);return o;}
function cy(g,rt,h,m,x,y,z){var o=new T.Mesh(UC,m);o.scale.set(rt,h,rt);o.position.set(x,y,z);g.add(o);return o;}
function grp(x,y,z,ry){var o=new T.Group();o.position.set(x,y,z);o.rotation.y=ry||0;scene.add(o);return o;}
var AC=null;
function tone(f0,f1,dur,type,vol){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(vol||.1,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+.05);}catch(e){}}
function hit(name,x,y,z,r,fn){C.items[name]=fn;C.mkHit(name,x,y,z,r);}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function sfx(k){try{C.sfx&&C.sfx(k);}catch(e){}}
function rnd(n){return Math.floor(Math.random()*n);}
function inRoom(id){try{return curRoom&&curRoom.id===id;}catch(e){return true;}}
function reg(key,room){C.feat=C.feat||{};C.feats=C.feats||[];C.feat['ground_r27_'+key]=room;C.feats.push('r27:ground-'+key);}
C.roomGames=C.roomGames||{};C.items=C.items||{};
var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.3);background:rgba(255,255,255,.1);color:#fff;font-size:20px;cursor:pointer;touch-action:manipulation;';
function wrapGame(id,key,build){var old=C.roomGames[id],cur=null,last=null;
  var f=function(box,done){
    if(old&&!C.r27force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;if(last){last.dead=true;last.timers.forEach(function(t){clearTimeout(t);clearInterval(t);});}
    var g={dead:false,won:false,timers:[]};last=g;
    g.later=function(f2,ms){var t=setTimeout(function(){if(!g.dead&&box.isConnected)f2();},ms);g.timers.push(t);return t;};
    g.every=function(f2,ms){var t=setInterval(function(){if(g.dead||!box.isConnected){clearInterval(t);return;}f2();},ms);g.timers.push(t);return t;};
    box.textContent='';box.style.direction='rtl';build(box,done,g);};
  f.roomId=id;f.isR23=true;
  f.solveForTest=function(box){if(cur&&cur!==f&&cur.solveForTest){return cur.solveForTest(box);}if(last&&last.solve)last.solve(box);};
  C.roomGames[id]=f;reg(key,id);}

/* ===== משחק 1: תפיסת הניצוץ (מבוא המגדל). ניצוץ רץ על פס, לוחצים כשהוא באמצע. 3 פגיעות רצופות ===== */
try{wrapGame('tower','tower_spark',function(box,done,g){
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','✨ תפיסת הניצוץ',box);
  el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4','ניצוץ רץ על הפס. לחצו "עכשיו!" כשהוא באזור הזהוב באמצע. צריך 3 פגיעות רצופות. החטאה מאפסת.',box);
  var N=9,pos=0,dir=1,streak=0,st=el('div','text-align:center;font-size:16px;min-height:24px;margin-bottom:6px',null,box);
  var bar=el('div','display:flex;gap:4px;justify-content:center;direction:ltr;margin:8px 0',null,box),cells=[],i;
  for(i=0;i<N;i++){var c=el('div','width:30px;height:38px;border-radius:8px;border:2px solid rgba(255,255,255,.25);background:'+(i>=3&&i<=5?'rgba(255,200,60,.35)':'rgba(255,255,255,.08)'),null,bar);cells.push(c);}
  var dots=el('div','text-align:center;font-size:24px;min-height:32px',null,box);
  var b=el('button',BTN+'display:block;margin:8px auto;padding:0 32px;font-size:20px;min-height:56px','עכשיו!',box);
  function paint(){for(var j=0;j<N;j++)cells[j].textContent=j===pos?'✨':'';var s='';for(var k=0;k<3;k++)s+=k<streak?'🔥':'⚪';dots.textContent=s;}
  function step(){pos+=dir;if(pos>=N-1){pos=N-1;dir=-1;}else if(pos<=0){pos=0;dir=1;}paint();}
  function press(){if(g.won||g.dead)return;
    if(pos>=3&&pos<=5){streak++;sfx('pick');tone(600+streak*150,900+streak*150,.12,'triangle',.06);st.textContent='פגיעה! '+streak+'/3';paint();
      if(streak>=3){g.won=true;st.textContent='🎉 תפסתם את הניצוץ!';sfx('ok');g.later(function(){g.dead=true;done('תפסתם את הניצוץ במבוא המגדל.');},400);}}
    else{streak=0;sfx('bad');tone(300,120,.2,'sawtooth',.05);st.textContent='החטאתם. מתחילים רצף מחדש';paint();}}
  b.onclick=press;st.textContent='מוכנים?';paint();g.every(step,170);
  g.solve=function(){if(g.won)return;for(var j=0;j<3&&!g.won;j++){pos=4;press();}};
});}catch(e){ERR('spark',e);}

/* ===== משחק 2: זרקורי הבמה (חדר ההפקה). 3 זרקורים, 4 צבעים; לחיצה משנה את הזרקור ואת שכנו. מתאימים ליעד ===== */
try{wrapGame('studio','studio_spots',function(box,done,g){
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','🔦 זרקורי הבמה',box);
  el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4','כל לחיצה מחליפה צבע לזרקור ולשכן שלו מימין (השלישי מחובר לראשון). התאימו את השורה התחתונה ליעד שבשורה העליונה.',box);
  var COL=['#ff5a5a','#ffd34a','#4ade80','#5ab0ff'],NM=['אדום','צהוב','ירוק','כחול'];
  var tg=[rnd(4),rnd(4),rnd(4)],cur=tg.slice(),k;
  function press(i){cur[i]=(cur[i]+1)%4;cur[(i+1)%3]=(cur[(i+1)%3]+1)%4;}
  for(k=0;k<8;k++)press(rnd(3));
  if(cur[0]===tg[0]&&cur[1]===tg[1]&&cur[2]===tg[2])press(0);
  el('div','text-align:center;font-size:13px;opacity:.8','יעד',box);
  var rowT=el('div','display:flex;gap:12px;justify-content:center;margin:6px 0',null,box),rowC=el('div','display:flex;gap:12px;justify-content:center;margin:10px 0',null,box),dT=[],dC=[],bs=[];
  var st=el('div','text-align:center;font-size:16px;min-height:24px;margin-bottom:6px',null,box);
  var bar=el('div','display:flex;gap:10px;justify-content:center',null,box);
  function dot(par,sz){return el('div','width:'+sz+'px;height:'+sz+'px;border-radius:50%;border:3px solid rgba(255,255,255,.5)',null,par);}
  for(k=0;k<3;k++){dT.push(dot(rowT,36));dC.push(dot(rowC,56));}
  function paint(){for(var j=0;j<3;j++){dT[j].style.background=COL[tg[j]];dT[j].setAttribute('aria-label',NM[tg[j]]);dC[j].style.background=COL[cur[j]];dC[j].setAttribute('aria-label',NM[cur[j]]);}}
  function check(){return cur[0]===tg[0]&&cur[1]===tg[1]&&cur[2]===tg[2];}
  function click(i){if(g.won||g.dead)return;press(i);sfx('pick');tone(400+i*120,500+i*120,.08,'triangle',.05);paint();
    if(check()){g.won=true;st.textContent='🎉 הבמה מוארת בדיוק!';sfx('ok');g.later(function(){g.dead=true;done('כיוונתם את זרקורי הבמה בחדר ההפקה.');},400);}else st.textContent='';}
  for(k=0;k<3;k++)(function(i){var b=el('button',BTN+'padding:0 18px','🔦 '+(i+1),bar);b.setAttribute('aria-label','זרקור '+(i+1));b.onclick=function(){click(i);};bs.push(b);})(k);
  st.textContent='התאימו את הצבעים ליעד';paint();
  g.solve=function(){/* BFS על 64 מצבים */
    var key=function(s){return s[0]*16+s[1]*4+s[2];},seen={},q=[[cur.slice(),[]]];seen[key(cur)]=1;
    while(q.length){var n=q.shift(),s=n[0];if(s[0]===tg[0]&&s[1]===tg[1]&&s[2]===tg[2]){n[1].forEach(function(i){bs[i].onclick();});return;}
      for(var i=0;i<3;i++){var t=s.slice();t[i]=(t[i]+1)%4;t[(i+1)%3]=(t[(i+1)%3]+1)%4;if(!seen[key(t)]){seen[key(t)]=1;q.push([t,n[1].concat(i)]);}}}};
});}catch(e){ERR('spots',e);}
/* 2. יציאה כחולה: מנורת לבה; לחיצה = בועות גדולות */
try{var l0=grp(10.25,0,-2.3,-PI/2),lb=[],boost=0;
  cy(l0,.22,.06,M(0x333338,.5,.4),0,.62,0);bx(l0,.4,.04,.3,M(0x333338,.5,.4),0,.6,0);
  var lv=new T.Mesh(UC,M(0x2a6bd8,.3,0,0x0a2a66));lv.scale.set(.1,.46,.1);lv.position.y=.85;l0.add(lv);
  cy(l0,.09,.08,M(0x333338,.5,.4),0,1.12,0);
  for(var q=0;q<3;q++){var bb=sp(l0,.04,.04,.04,M(0x8ad0ff,.2,0,0x2a7acc),0,.75,0);lb.push(bb);}
  A.push(function(t){if(!inRoom('exit_b'))return;for(var i=0;i<3;i++){var u=((t*(.22+boost*.3)+i*.33)%1);lb[i].position.y=.7+u*.35;lb[i].position.x=Math.sin(t*1.2+i*2)*.03;lb[i].scale.setScalar(.03+Math.sin(u*PI)*(.025+boost*.02));}if(boost>0)boost-=.004;});
  hit('r27_lava',10.2,.9,-2.3,.7,function(){boost=1;sfx('pick');tone(250,500,.3,'sine',.05);C.toast(['🫧 מנורת הלבה בועטת בועה ענקית ומתעשתת.','🫧 הנוזל הכחול מתערבל לאט. כמעט היפנוט.'][rnd(2)]);});
  reg('exit_b_lava','exit_b');}catch(e){ERR('lava',e);}
/* 3. בריכה אדומה: כדור חוף מקפץ */
try{var bg2=grp(-10.2,.05,-6.3,0),bl=new T.Group(),hop=0;bg2.add(bl);
  var cols=[0xff5a5a,0xffffff,0x5ab0ff,0xffd34a];for(var s=0;s<4;s++){var sg=new T.Mesh(new T.SphereGeometry(.26,10,8,s*PI/2,PI/2),M(cols[s],.5));sg.position.y=.28;bl.add(sg);}
  A.push(function(t){if(!inRoom('pool_r'))return;bl.rotation.y=t*.4;if(hop>0){hop-=.025;bl.position.y=Math.abs(Math.sin(hop*PI*3))*.5*hop;}else bl.position.y=0;});
  hit('r27_beachball',-10.2,.35,-6.3,.7,function(){hop=1;sfx('pick');tone(300,700,.15,'triangle',.06);C.toast(['🏐 כדור החוף קופץ שלוש פעמים ושוקע.','🏐 "בום-בום-בום". מישהו כאן צריך הפסקה מהחידות.'][rnd(2)]);});
  reg('pool_r_beachball','pool_r');}catch(e){ERR('ball',e);}
/* 4. מבוא המגדל: לפיד קיר עם להבה מרצדת (בלי אור) */
try{var tg2=grp(-3.52,0,-8.4,PI/2),fl=[];
  bx(tg2,.08,.5,.08,M(0x3a2a1a,.9),0,1.85,.0);cy(tg2,.07,.12,M(0x555560,.5,.5),0,2.15,0);
  for(var u=0;u<3;u++){var fm=sp(tg2,.06,.12,.06,M(u?0xffd34a:0xff7a1a,.6,0,u?0xffa000:0xff4400),0,2.28+u*.05,0);fl.push(fm);}
  A.push(function(t){if(!inRoom('tower'))return;for(var i=0;i<3;i++){fl[i].scale.set(.06+Math.sin(t*9+i*2)*.01,.12+Math.sin(t*11+i)*.03,.06);fl[i].position.x=Math.sin(t*6+i)*.01;}});
  hit('r27_torch',-3.3,2.15,-8.4,.7,function(){sfx('pick');tone(150,260,.25,'sawtooth',.03);C.toast(['🔥 הלפיד שורק. הלהבה מתנדנדת ונרגעת.','🔥 חם ליד הלפיד. כדאי לא לעמוד קרוב מדי.'][rnd(2)]);});
  reg('tower_torch','tower');}catch(e){ERR('torch',e);}
if(A.length)C.winAnim.push(function(t){for(var i=0;i<A.length;i++)A[i](t);});
});
