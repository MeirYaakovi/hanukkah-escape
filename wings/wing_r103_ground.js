/* wing_r103_ground: קומת הקרקע, ריצה 103. שני משחקי חדר (CASTLE.r103force, CASTLE.r103games[id]): הדלקת חנוכייה (hall), פנסי יציאה (exit_r) + קלאפר (studio), גלובוס (archive), קערת דגים (exit_r), כדור חוף (pool_b). בלי אורות. */

addWing('r103_ground',function(C){
var T=C.THREE,scene=C.scene,PI=Math.PI,MC={},A=[],TRI=null;
function ERR(n,e){console.error('r103_ground '+n+': '+(e&&e.stack?e.stack:e));}
function M(h,r,m){var k=h+'_'+r+'_'+m;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0}));}
var UB=new T.BoxGeometry(1,1,1),US=new T.SphereGeometry(1,10,8),UC=new T.CylinderGeometry(1,1,1,12);
function bx(g,w,h,d,m,x,y,z){var o=new T.Mesh(UB,m);o.scale.set(w,h,d);o.position.set(x,y,z);g.add(o);return o;}
function sp(g,rx,ry,rz,m,x,y,z){var o=new T.Mesh(US,m);o.scale.set(rx,ry,rz);o.position.set(x,y,z);g.add(o);return o;}
function cy(g,rt,h,m,x,y,z){var o=new T.Mesh(UC,m);o.scale.set(rt,h,rt);o.position.set(x,y,z);g.add(o);return o;}
function grp(x,y,z,ry){var o=new T.Group();o.userData.r103gr=1;o.userData.keep=true;o.position.set(x,y,z);o.rotation.y=ry||0;scene.add(o);return o;}
var AC=null,NOW=0;
function tone(f0,f1,dur,type,vol){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(vol||.1,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+.05);}catch(e){}}
function hit(name,x,y,z,r,fn){C.items[name]=fn;C.mkHit(name,x,y,z,r);}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function sfx(k){try{C.sfx&&C.sfx(k);}catch(e){}}
function rnd(n){return Math.floor(Math.random()*n);}
function reg(key,room){C.feat=C.feat||{};C.feats=C.feats||[];C.feat['ground_r103_'+key]=room;C.feats.push('r103:ground-'+key);}
function near(x,z,r){try{var p=C.camera||camera;return Math.abs(p.position.x-x)<r&&Math.abs(p.position.z-z)<r;}catch(e){return true;}}
var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.3);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';

/* מעטפת משותפת: משחק חדש שמתחלף 50/50 עם הקיים */
function variant(id,key,build,solveFn){
  var old=C.roomGames&&C.roomGames[id],cur=null,last=null;
  var f=function(box,done){
    if(old&&!C.r103force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;if(last){last.dead=true;last.timers.forEach(clearTimeout);last.ints.forEach(clearInterval);}
    var g={dead:false,won:false,timers:[],ints:[]};last=g;g.win=function(why){if(g.won&&g.dead)return;g.won=true;g.dead=true;done(why);};
    g.later=function(f2,ms){var t=setTimeout(function(){if(!g.dead&&box.isConnected)f2();},ms);g.timers.push(t);return t;};
    g.every=function(f2,ms){var t=setInterval(function(){if(g.dead||!box.isConnected){clearInterval(t);return;}f2();},ms);g.ints.push(t);return t;};
    box.textContent='';box.style.direction='rtl';
    build(box,done,g);
  };
  f.roomId=id;f.isR103=true;
  f.solveForTest=function(box){if(cur&&cur!==f&&cur.solveForTest){return cur.solveForTest(box);}if(last&&last.solve)last.solve(box);};
  C.roomGames[id]=f;C.r103games=C.r103games||{};C.r103games[id]=f;reg('game_'+key,id);
}


/* ===== משחק 1: הדלקת החנוכייה (hall). מדליקים את מספר הנרות הנכון לליל החג, מימין לשמאל, ואת השמש ===== */
try{variant('hall','menorahlight',function(box,done,g){
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','🕎 הדלקת החנוכייה',box);
  el('div','font-size:14px;opacity:.85;margin-bottom:6px;text-align:center;line-height:1.4','מדליקים נרות לפי הלילה: נר אחד לכל לילה, מתחילים מהצד הימני ומוסיפים שמאלה, ובסוף מדליקים גם את השמש. לוחצים על נר כדי להדליק או לכבות, ואז על "בדקו".',box);
  var st=el('div','text-align:center;font-size:17px;min-height:24px;margin:2px 0;font-weight:bold',null,box);
  var shr=el('div','display:flex;justify-content:center;margin:6px 0',null,box);
  var row=el('div','display:flex;gap:3px;justify-content:center;direction:rtl;margin:6px 0;width:100%;max-width:100%;box-sizing:border-box',null,box);
  var fast=0,night,round=0,lit=[],sh=false,bs=[],shb;
  function paint(){for(var i=0;i<8;i++){bs[i].textContent=lit[i]?'🔥':'🕯️';bs[i].style.background=lit[i]?'rgba(255,190,60,.35)':'rgba(255,255,255,.1)';}shb.textContent=sh?'🔥 שמש':'🕯️ שמש';shb.style.background=sh?'rgba(255,190,60,.35)':'rgba(255,255,255,.1)';}
  function next(){night=2+rnd(7);lit=[0,0,0,0,0,0,0,0];sh=false;st.textContent='לילה '+night+' של חנוכה ('+(round+1)+' מתוך 2)';paint();}
  function check(){if(g.won||g.dead)return;var ok=sh;for(var i=0;i<8;i++)if((lit[i]?1:0)!==(i<night?1:0))ok=false;
    if(!ok){st.textContent='לא נכון. בלילה '+night+' מדליקים '+night+' נרות מימין, וגם את השמש.';tone(220,150,.2,'sawtooth',.05);return;}
    round++;tone(520,780,.15,'triangle',.05);if(round>=2){st.textContent='🎉 החנוכייה דולקת!';sfx('ok');g.later(function(){g.win('הדלקתם את החנוכייה כמו שצריך.');},500);}else{sfx('ok');if(fast)next();else g.later(next,600);st.textContent='נכון! עוד לילה אחד.';}}
  for(var i=0;i<8;i++)(function(i){var b=el('button',BTN+'flex:1 1 0;min-width:0;width:auto;max-width:48px;box-sizing:border-box;height:64px;font-size:17px;padding:0;overflow:hidden',null,row);bs.push(b);b.setAttribute('aria-label','נר '+(i+1));b.onclick=function(){if(g.won)return;lit[i]=lit[i]?0:1;paint();};})(i);
  shb=el('button',BTN+'width:110px;max-width:100%;box-sizing:border-box;height:48px;font-size:16px',null,shr);shb.onclick=function(){if(g.won)return;sh=!sh;paint();};
  var ck=el('button',BTN+'width:130px;height:48px;display:block;margin:8px auto 0','בדקו',box);ck.onclick=check;
  next();
  g.solve=function(){for(var k=0;k<2&&!g.won;k++){lit=lit.map(function(v,i){return i<night?1:0;});sh=true;fast=1;check();fast=0;}};
});}catch(e){ERR('menorah',e);}

/* ===== משחק 2: פנסי היציאה (exit_r). כיבוי כל תשעת הפנסים, כל לחיצה הופכת גם את השכנים ===== */
try{variant('exit_r','exitlights',function(box,done,g){
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','🔦 פנסי היציאה',box);
  el('div','font-size:14px;opacity:.85;margin-bottom:6px;text-align:center;line-height:1.4','על דלת היציאה תשעה פנסים. לחיצה על פנס הופכת אותו ואת השכנים שלו מעלה, מטה, ימינה ושמאלה. צריך לכבות את כולם.',box);
  var st=el('div','text-align:center;font-size:15px;min-height:22px;margin:2px 0',null,box);
  var grid=el('div','display:grid;grid-template-columns:repeat(3,72px);gap:6px;justify-content:center;direction:ltr;margin:8px 0',null,box);
  var s,sol,moves=0,bs=[];
  function flip(i){var r=(i/3)|0,c=i%3;[[0,0],[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){var rr=r+d[0],cc=c+d[1];if(rr>=0&&rr<3&&cc>=0&&cc<3)s[rr*3+cc]^=1;});}
  function paint(){for(var i=0;i<9;i++){bs[i].textContent=s[i]?'🔴':'⚫';bs[i].style.background=s[i]?'rgba(255,80,60,.35)':'rgba(255,255,255,.08)';}st.textContent='לחיצות: '+moves+' · פנסים דולקים: '+s.reduce(function(a,b){return a+b;},0);}
  function gen(){do{s=[0,0,0,0,0,0,0,0,0];sol=[];for(var i=0;i<9;i++)if(Math.random()<.5){sol.push(i);flip(i);}}while(!s.some(function(v){return v;}));moves=0;paint();}
  function press(i){if(g.won||g.dead)return;flip(i);moves++;tone(300+i*30,320+i*30,.06,'triangle',.04);paint();
    if(!s.some(function(v){return v;})){st.textContent='🎉 כל הפנסים כבויים אחרי '+moves+' לחיצות';sfx('ok');g.later(function(){g.win('כיביתם את פנסי היציאה.');},500);}}
  for(var i=0;i<9;i++)(function(i){var b=el('button',BTN+'width:72px;height:60px;font-size:28px',null,grid);bs.push(b);b.setAttribute('aria-label','פנס '+(i+1));b.onclick=function(){press(i);};})(i);
  var rb=el('button',BTN+'width:130px;height:48px;display:block;margin:6px auto 0','מחדש',box);rb.onclick=function(){if(!g.won)gen();};
  gen();
  g.solve=function(){gen();sol.forEach(function(i){press(i);});};
});}catch(e){ERR('exitlights',e);}

/* ===== אביזרים ===== */
var UCONE=new T.ConeGeometry(1,1,6);
function cn(g,r,h,m,x,y,z,rx,rz){var o=new T.Mesh(UCONE,m);o.scale.set(r,h,r);o.position.set(x,y,z);o.rotation.x=rx||0;o.rotation.z=rz||0;g.add(o);return o;}

/* 1. חדר ההפקה: קלאפר על חצובה, לחיצה טופחת */
try{var KX=-3.0,KZ=6.5,kg=grp(KX,0,KZ,-PI/2+.3),kT0=-99,karm;
  cy(kg,.02,1.1,M(0x222222,.5,.5),0,.55,0);for(var ki=0;ki<3;ki++){var ka=ki*PI*2/3;bx(kg,.03,.03,.34,M(0x222222,.5,.5),Math.sin(ka)*.12,.06,Math.cos(ka)*.12).rotation.y=-ka;}
  bx(kg,.34,.24,.03,M(0x151515,.6),0,1.2,0);
  var ktex=C.canvasTex(128,96,function(c,w,h){c.fillStyle='#fff';c.font='bold 13px sans-serif';c.textAlign='right';c.fillText('הפקה',w-8,18);c.fillText('סצנה 7',w-8,40);c.fillText('טייק 3',w-8,62);c.strokeStyle='#fff';c.lineWidth=1;c.strokeRect(4,4,w-8,h-8);});
  var kp=new T.Mesh(new T.PlaneGeometry(.32,.22),new T.MeshBasicMaterial({map:ktex}));kp.position.set(0,1.2,.019);kg.add(kp);
  bx(kg,.34,.04,.035,M(0xe8e8e8,.5),0,1.34,0);
  karm=new T.Group();karm.position.set(-.17,1.36,0);kg.add(karm);
  var kb=bx(karm,.34,.045,.035,M(0x151515,.6),.17,.02,0);for(var kj=0;kj<5;kj++)bx(karm,.035,.05,.038,M(0xf0f0f0,.5),.04+kj*.065,.02,0).rotation.z=.5;
  A.push(function(t){if(!near(KX,KZ,6))return;var e=t-kT0,a=.45;if(e>=0&&e<.7){a=e<.25?.45*(1-e/.25):Math.min(.45,(e-.25)/.45*.45);}karm.rotation.z=a;});
  hit('h103_clapper',KX,1.2,KZ,.6,function(){kT0=NOW;sfx('pick');tone(1200,300,.08,'square',.04);C.toast(['🎬 טק! "סצנה 7, טייק 3". הבמאי אמר שהפעם זה היה מושלם, וזה מה שהוא אומר בכל טייק.','🎬 הקלאפר טפח. מישהו צעק "אקשן" ואף אחד לא זז.'][rnd(2)]);});
  reg('studio_clapper','studio');}catch(e){ERR('clapper',e);}

/* 2. הארכיון: גלובוס עתיק על stand, מסתובב בלחיצה */
try{var OX=-6.8,OZ=6.4,og=grp(OX,.78,OZ,0),oglobe,ovel=0,oLast=0;
  cy(og,.1,.02,M(0x4a2f18,.7),0,.01,0);cy(og,.015,.22,M(0x6a4422,.6),0,.12,0);
  var gtex=C.canvasTex(256,128,function(c,w,h){c.fillStyle='#3a7ab0';c.fillRect(0,0,w,h);c.fillStyle='#c8b070';[[40,40,34,24],[110,30,40,20],[120,80,26,30],[190,50,36,26],[210,95,20,14],[60,95,22,16]].forEach(function(b){c.beginPath();c.ellipse(b[0],b[1],b[2],b[3],0,0,7);c.fill();});c.fillStyle='#e8e8e8';c.fillRect(0,0,w,8);c.fillRect(0,h-8,w,8);});
  var gm=new T.Mesh(US,new T.MeshStandardMaterial({map:gtex,roughness:.5}));gm.scale.set(.15,.15,.15);gm.position.set(0,.36,0);gm.rotation.z=.4;og.add(gm);oglobe=gm;
  var rg=new T.Mesh(new T.TorusGeometry(.17,.005,6,24),M(0xb8923a,.3,.8));rg.position.set(0,.36,0);rg.rotation.y=PI/2;rg.rotation.x=.4;og.add(rg);
  A.push(function(t){if(!near(OX,OZ,7))return;var dt=Math.min(.1,t-oLast);oLast=t;if(ovel>.02||ovel<-.02){oglobe.rotation.y+=ovel*dt;ovel*=Math.exp(-dt*.6);}else ovel=0;});
  hit('h103_globe',OX,1.1,OZ,.35,function(){ovel=7+Math.random()*3;sfx('pick');tone(200,260,.4,'sine',.02);C.toast(['🌍 גלובוס ישן. חלק מהגבולות עליו כבר לא קיימים, והים עדיין מדויק.','🌍 סובבתם את הגלובוס. כל עצירה נעצרה במקום אחר, ושום מקום לא היה בדיוק מה שחיפשתם.'][rnd(2)]);});
  reg('archive_globe','archive');}catch(e){ERR('globe',e);}

/* 3. יציאת האדומים: קערת דגים, דג מקיף בלולאה, לחיצה מבהילה אותו */
try{var FX=-5.7,FZ=1.5,fg=grp(FX,0,FZ,0),fish,ftail,fT0=-99;
  bx(fg,.36,.55,.36,M(0x5a3a20,.7),0,.275,0);
  var bowl=new T.Mesh(US,new T.MeshStandardMaterial({color:0x9ad8f0,transparent:true,opacity:.35,roughness:.1}));bowl.scale.set(.2,.18,.2);bowl.position.set(0,.76,0);fg.add(bowl);
  cy(fg,.12,.03,M(0xc8a060,.9),0,.58,0);cy(fg,.022,.1,M(0x3a9a4a,.8),.06,.65,.03);
  fish=new T.Group();fg.add(fish);sp(fish,.05,.028,.018,M(0xf07a20,.5),0,0,0);ftail=cn(fish,.025,.05,M(0xf09a40,.5),-.06,0,0,0,PI/2);
  A.push(function(t){if(!near(FX,FZ,6))return;var e=t-fT0,sp2=e>=0&&e<2?5:1.1,ang=t*sp2*0+t*1.1+(e>=0&&e<2?Math.sin(e*PI/2)*5:0);fish.position.set(Math.cos(ang)*.13,.76+Math.sin(t*.8)*.03,Math.sin(ang)*.13);fish.rotation.y=-ang;ftail.rotation.y=Math.sin(t*(sp2>1?20:7))*.5;});
  hit('h103_fishbowl',FX,.75,FZ,.5,function(){fT0=NOW;sfx('pick');tone(600,900,.1,'sine',.02);C.toast(['🐠 דג זהב בקערה. הוא זוכר אתכם, פחות או יותר, כל שלוש שניות.','🐠 הקשתם קלות על הזכוכית והדג ברח בסיבוב מהיר. אחרי שנייה כבר שכח למה.'][rnd(2)]);});
  reg('exitr_fishbowl','exit_r');}catch(e){ERR('fishbowl',e);}

/* 4. מרפסת הבריכה הכחולה: כדור חוף שקופץ בלחיצה */
try{var BX=7.9,BZ=-9.4,bg=grp(BX,0,BZ,0),bball,bT0=-99;
  var btex=C.canvasTex(128,64,function(c,w,h){var cl=['#e84a3a','#fff','#3a8ae8','#f0c030','#fff','#3ab060'];for(var i=0;i<6;i++){c.fillStyle=cl[i];c.fillRect(i*w/6,0,w/6+1,h);}});
  bball=new T.Mesh(US,new T.MeshStandardMaterial({map:btex,roughness:.5}));bball.scale.set(.2,.2,.2);bball.position.y=.2;bg.add(bball);
  A.push(function(t){if(!near(BX,BZ,7))return;var e=t-bT0;if(e>=0&&e<1.6){var p=e/1.6,h=Math.abs(Math.sin(p*PI*2))*(1-p)*.7;bball.position.set(-Math.sin(p*PI)*.3,.2+h,0);bball.rotation.z=p*9;}else{bball.position.set(bT0>-90?-0.0:0,.2,0);}});
  hit('h103_beachball',BX,.25,BZ,.5,function(){bT0=NOW;sfx('pick');tone(300,600,.15,'sine',.04);C.toast(['🏐 כדור חוף קפץ ורץ הצידה. זה כדור של בריכה, והוא יודע שאתם בדרך החוצה.','🏐 בום! הכדור התנפח לרגע מהמכה וחזר למקום. כנראה זה התרגיל היחיד שהוא יודע.'][rnd(2)]);});
  reg('poolb_beachball','pool_b');}catch(e){ERR('beachball',e);}

if(A.length)C.winAnim.push(function(t){NOW=t;for(var i=0;i<A.length;i++)A[i](t);});
});
