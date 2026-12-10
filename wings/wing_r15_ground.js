/* wing_r15_ground (ריצה 15): קומת הקרקע. משחק חדש "סידור האלף-בית" (archive, מתחלף 50/50 מול הקיים; CASTLE.r15force=true כופה)
   + אקווריום (hall), אופניים (garage), מחבת אש (tower), שעון קיר (exit_r). בלי אורות חדשים, אנימציות רק כשנמצאים בחדר. */
addWing('r15_ground',function(C){
try{
var T=C.THREE,scene=C.scene,PI=Math.PI,MC={},A=[];
C.roomGames=C.roomGames||{};C.feat=C.feat||{};C.feats=C.feats||[];
function reg(k,room){C.feat['ground_r15_'+k]=room;C.feats.push('r15:ground-'+k);}
function ERR(n,e){console.error('r15_ground '+n+': '+(e&&e.stack?e.stack:e));}
function M(h,r,m){var k=h+'_'+r+'_'+m;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0}));}
var UB=new T.BoxGeometry(1,1,1),US=new T.SphereGeometry(1,10,8),UC=new T.CylinderGeometry(1,1,1,12),UT=new T.TorusGeometry(1,.12,6,16);
function bx(g,w,h,d,m,x,y,z){var o=new T.Mesh(UB,m);o.scale.set(w,h,d);o.position.set(x,y,z);g.add(o);return o;}
function sp(g,rx,ry,rz,m,x,y,z){var o=new T.Mesh(US,m);o.scale.set(rx,ry,rz);o.position.set(x,y,z);g.add(o);return o;}
function cy(g,rt,h,m,x,y,z){var o=new T.Mesh(UC,m);o.scale.set(rt,h,rt);o.position.set(x,y,z);g.add(o);return o;}
function tr(g,r,m,x,y,z){var o=new T.Mesh(UT,m);o.scale.set(r,r,r*2);o.position.set(x,y,z);g.add(o);return o;}
function grp(x,y,z,ry){var o=new T.Group();o.position.set(x,y,z);o.rotation.y=ry||0;scene.add(o);return o;}
var AC=null;
function tone(f0,f1,dur,type,vol,w){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime+(w||0);o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(vol||.1,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+.05);}catch(e){}}
function hit(name,x,y,z,r,fn){C.items[name]=fn;C.mkHit(name,x,y,z,r);}
function rnd(n){return Math.floor(Math.random()*n);}
function inRoom(id){try{return curRoom&&curRoom.id===id;}catch(e){return true;}}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
var R={};['hall','studio','garage','archive','tower','pool_r','pool_b','exit_r','exit_b'].forEach(function(i){R[i]=C.ridx(i);});

/* ===== משחק: ארכיון "סידור האלף-בית" - מחליפים שני אריחים עד שהאותיות מסודרות לפי הסדר ===== */
try{
var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:26px;cursor:pointer;touch-action:manipulation;';
var old=null,last=null,cur=null,id='archive';
var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(clearTimeout);}last=g;
  g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
  g.later=function(f,ms){var t=setTimeout(function(){if(!g.dead)f();},ms);g.tm.push(t);return t;};
  if(old&&!old.isR15&&!C.r15force&&Math.random()<.5){cur=old;return old(box,done);}
  cur=null;
  box.textContent='';box.style.direction='rtl';
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','📚 סידור האלף-בית',box);
  el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4','ספרי הארכיון התבלגנו. לחצו על שני ספרים כדי להחליף ביניהם, עד שהאותיות מסודרות לפי סדר האלף-בית משמאל לימין... כלומר מימין לשמאל.',box);
  var AB='אבגדהוזחט'.split(''),n=6,s=Math.floor(Math.random()*4),want=AB.slice(s,s+n),arr;
  do{arr=want.slice();for(var i=arr.length-1;i>0;i--){var j=rnd(i+1),t=arr[i];arr[i]=arr[j];arr[j]=t;}}while(arr.join('')===want.join(''));
  var info=el('div','text-align:center;font-size:16px;margin:6px 0;color:#bfe3ff',null,box),moves=0,pick=-1,bs=[];
  var row=el('div','display:flex;flex-direction:row;gap:8px;justify-content:center;direction:rtl',null,box);
  function draw(){bs.forEach(function(b,k){b.textContent=arr[k];b.style.background=k===pick?'rgba(230,190,90,.5)':'rgba(120,70,40,.55)';});info.textContent='החלפות: '+moves;}
  function ok(){return arr.join('')===want.join('');}
  function tap(k){if(g.dead)return;C.sfx('pick');
    if(pick<0){pick=k;draw();return;}
    if(pick===k){pick=-1;draw();return;}
    var t=arr[pick];arr[pick]=arr[k];arr[k]=t;pick=-1;moves++;draw();
    if(ok())g.later(function(){g.win('האלף-בית מסודר ב-'+moves+' החלפות.');},300);}
  for(var q=0;q<n;q++)(function(k){var b=el('button',BTN+'min-width:0;height:84px;flex:1;max-width:56px','',row);b.onclick=function(){tap(k);};bs.push(b);})(q);
  draw();
  g.solve=function(){pick=-1;for(var p=0;p<n;p++){var at=arr.indexOf(want[p]);if(at!==p){bs[p].click();bs[at].click();}}};
};
nf.roomId=id;nf.isR15=true;
nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
function inst(){var c=C.roomGames[id];if(c!==nf){old=c&&!c.isR15?c:old;C.roomGames[id]=nf;}}
inst();reg('game_alefbet',id);
if(document.readyState==='complete')setTimeout(inst,80);else window.addEventListener('load',function(){setTimeout(inst,80);});
}catch(e){ERR('game',e);}

/* ===== 1. סלון: קערת זכוכית עם דגי זהב על עמוד, בועות עולות ===== */
try{var g1=grp(0.1,0,1.8,0),fish=[],bub=[];
  cy(g1,.14,.75,M(0x4a2e1a,.8),0,.375,0);cy(g1,.2,.04,M(0x4a2e1a,.8),0,.77,0);
  var gl=new T.MeshStandardMaterial({color:0x7ac8f0,roughness:.1,transparent:true,opacity:.35,depthWrite:false});
  sp(g1,.22,.2,.22,gl,0,.98,0);cy(g1,.17,.02,M(0xc8b070,.9),0,.82,0);
  var fc=[0xff8a2a,0xffd23a,0xe5484d];
  for(var i=0;i<3;i++){var f=new T.Group();sp(f,.04,.025,.02,M(fc[i],.5),0,0,0);bx(f,.03,.03,.008,M(fc[i],.5),-.05,0,0);f.userData.p=i*2.1;g1.add(f);fish.push(f);}
  for(var k=0;k<3;k++){var b=sp(g1,.01,.01,.01,gl,.05-k*.05,.9,.05);b.userData.p=k/3;bub.push(b);}
  A.push(function(t){if(!inRoom('hall'))return;for(var i=0;i<3;i++){var f=fish[i],p=t*(.8+i*.2)+f.userData.p;f.position.set(Math.cos(p)*.13,.9+i*.06+Math.sin(p*2)*.015,Math.sin(p)*.13);f.rotation.y=-p;}
    for(var k=0;k<3;k++){var u=(t*.4+bub[k].userData.p)%1;bub[k].position.y=.86+u*.26;}});
  hit('r15_aquarium',0.1,.95,1.8,.6,function(){C.sfx('pick');tone(700,1200,.08,'sine',.04);tone(900,1500,.08,'sine',.04,.1);C.toast(['🐠 דגי זהב שוחים בקערה. אחד מהם נראה כמו סופגנייה.','🐠 הדגים מתקבצים סביב האצבע שלכם. הם מקווים לאוכל.','🐠 בועות קטנות עולות. זה הדבר הכי רגוע בטירה.'][rnd(3)]);});
  reg('hall_aquarium','hall');}catch(e){ERR('aquarium',e);}

/* ===== 2. מוסך: אופניים נשענים על הקיר, הגלגל מסתובב בלחיצה ===== */
try{var g2=grp(10.8,0,7.35,PI/2),w1,w2,sp2=0,mt=M(0x2a6ad0,.4,.5),bk=M(0x222222,.7);
  w1=new T.Group();w1.position.set(.42,.32,0);g2.add(w1);tr(w1,.3,bk,0,0,0);for(var i=0;i<4;i++){var s=bx(w1,.6,.01,.01,M(0xcccccc,.4,.6),0,0,0);s.rotation.z=i*PI/4;}
  w2=new T.Group();w2.position.set(-.42,.32,0);g2.add(w2);tr(w2,.3,bk,0,0,0);for(var j=0;j<4;j++){var s2=bx(w2,.6,.01,.01,M(0xcccccc,.4,.6),0,0,0);s2.rotation.z=j*PI/4;}
  var f1=bx(g2,.9,.03,.03,mt,0,.5,0);f1.rotation.z=.3;bx(g2,.5,.03,.03,mt,.17,.5,0).rotation.z=-.9;bx(g2,.03,.35,.03,mt,-.2,.58,0);bx(g2,.18,.03,.06,bk,-.22,.78,0);bx(g2,.03,.3,.03,mt,.42,.5,0);bx(g2,.04,.03,.4,bk,.4,.78,0);
  A.push(function(t){if(sp2>0){sp2-=.012;w1.rotation.z-=.4*sp2;w2.rotation.z-=.4*sp2;}});
  hit('r15_bike',10.8,.6,7.35,.8,function(){sp2=1;C.sfx('pick');for(var i=0;i<5;i++)tone(2400,2000,.03,'square',.02,i*.08);C.toast(['🚲 הגלגלים מסתובבים וטיק-טיק-טיק של החישורים. מי שכח אופניים במוסך?','🚲 אופני ילדים כחולים. הפעמון חסר, הצעקות נשארו.'][rnd(2)]);});
  reg('garage_bike','garage');}catch(e){ERR('bike',e);}

/* ===== 3. מבוא המגדל: מחבת אש על חצובה, להבות בלי אור ===== */
try{var g3=grp(-2.6,0,-9.7,0),fl=[],ig=M(0x2a2a2e,.6,.7);
  for(var i=0;i<3;i++){var l=bx(g3,.05,1.0,.05,ig,Math.cos(i*2.09)*.22,.4,Math.sin(i*2.09)*.22);l.rotation.z=Math.cos(i*2.09)*.2;l.rotation.x=-Math.sin(i*2.09)*.2;}
  cy(g3,.3,.12,ig,0,.88,0);
  var fm=[new T.MeshBasicMaterial({color:0xff5a10,transparent:true,opacity:.85}),new T.MeshBasicMaterial({color:0xffb020,transparent:true,opacity:.85}),new T.MeshBasicMaterial({color:0xffe070,transparent:true,opacity:.85})];
  for(var q=0;q<3;q++){var c=new T.Mesh(new T.ConeGeometry(.12-q*.025,.5-q*.1,6),fm[q]);c.position.set((q-1)*.05,1.2,0);g3.add(c);fl.push(c);}
  var fb=0;A.push(function(t){if(!inRoom('tower'))return;fb=Math.max(0,fb-.01);for(var i=0;i<3;i++){var k=1+Math.sin(t*11+i*2.1)*.12+Math.sin(t*17+i)*.08+fb*.4;fl[i].scale.set(1,k,1);fl[i].position.y=.88+(.5-i*.1)/2*k+.04;fl[i].rotation.y=t*2+i;}});
  hit('r15_brazier',-2.6,1.1,-9.7,.9,function(){fb=1.4;C.sfx('pick');tone(120,60,.3,'sawtooth',.04);tone(300,100,.15,'square',.02,.05);C.toast(['🔥 מחבת אש. הלהבות מזנקות ומחממות את הידיים.','🔥 הניצוצות מרקדים. חם כאן, אבל לא חם מספיק לסופגניות.'][rnd(2)]);});
  reg('tower_brazier','tower');}catch(e){ERR('brazier',e);}

/* ===== 4. יציאת האדומים: שעון קיר עם מחוג שניות ===== */
try{var ex=R.exit_r,g4=grp(-10.62,2.35,ex.cz-1.4,PI/2),sh,ms=0;
  cy(g4,.3,.05,M(0x6a3a1a,.7),0,0,0).rotation.x=PI/2;
  var face=cy(g4,.26,.06,M(0xf4eee0,.6),0,0,0);face.rotation.x=PI/2;
  for(var i=0;i<12;i++){var a=i*PI/6,tk=bx(g4,.02,.05,.01,M(0x222222,.8),Math.sin(a)*.21,Math.cos(a)*.21,.04);tk.rotation.z=-a;}
  var hh=new T.Group();hh.position.z=.045;g4.add(hh);bx(hh,.025,.14,.01,M(0x222222,.8),0,.07,0);
  var mh=new T.Group();mh.position.z=.05;g4.add(mh);bx(mh,.018,.2,.01,M(0x222222,.8),0,.1,0);
  sh=new T.Group();sh.position.z=.055;g4.add(sh);bx(sh,.008,.22,.008,M(0xd02020,.6),0,.09,0);
  var lastS=-1;A.push(function(t){if(!inRoom('exit_r'))return;var d=new Date(),s=d.getSeconds();if(s===lastS&&ms<=0)return;lastS=s;
    sh.rotation.z=-s*PI/30;mh.rotation.z=-(d.getMinutes()+s/60)*PI/30;hh.rotation.z=-((d.getHours()%12)+d.getMinutes()/60)*PI/6;if(ms>0)ms--;});
  hit('r15_wallclock',-10.5,2.35,ex.cz-1.4,.8,function(){ms=3;C.sfx('pick');tone(1000,800,.05,'square',.04);tone(1000,800,.05,'square',.04,.5);C.toast(['🕰️ טיק טק. השעון מראה את השעה בדיוק... או שהוא מקדים בחמש דקות.','🕰️ הרכבת מאחרת, השעון לא.'][rnd(2)]);});
  reg('exit_r_clock','exit_r');}catch(e){ERR('clock',e);}

if(A.length)C.winAnim.push(function(t){for(var i=0;i<A.length;i++)A[i](t);});
}catch(e){console.error('r15_ground',e);}
});
