/* wing_r34_ground (ריצה 34): קומת הקרקע. 3 משחקי חדר (garage "תיבת ההילוכים" פאזל הזזה, archive "מקלות הארכיון" ניים, studio "קוד הצבעים" מאסטרמיינד; מתחלפים עם הקיים, CASTLE.r30force כופה) + 6 חפצים h34_. בלי אורות חדשים, גאומטריות משותפות, אנימציה אחת. */
addWing('r34_ground',function(C){
var T=C.THREE,scene=C.scene,PI=Math.PI,MC={},A=[];
function F(id){(C.feats=C.feats||[]).push('r34:ground:'+id);C.feat=C.feat||{};}
function ERR(n,e){console.error('r34_ground '+n+': '+(e&&e.stack?e.stack:e));}
function M(h,r,m){var k=h+'_'+r+'_'+m;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0}));}
var UB=new T.BoxGeometry(1,1,1),US=new T.SphereGeometry(1,10,8),UC=new T.CylinderGeometry(1,1,1,12);
function bx(g,w,h,d,m,x,y,z){var o=new T.Mesh(UB,m);o.scale.set(w,h,d);o.position.set(x,y,z);g.add(o);return o;}
function sp(g,rx,ry,rz,m,x,y,z){var o=new T.Mesh(US,m);o.scale.set(rx,ry,rz);o.position.set(x,y,z);g.add(o);return o;}
function cy(g,rt,h,m,x,y,z){var o=new T.Mesh(UC,m);o.scale.set(rt,h,rt);o.position.set(x,y,z);g.add(o);return o;}
function grp(x,y,z,ry){var o=new T.Group();o.position.set(x,y,z);o.rotation.y=ry||0;o.userData.g14=1;scene.add(o);return o;}
var AC=null;
function tone(f0,f1,dur,type,vol){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(vol||.1,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+.02);}catch(e){}}
function hit(name,x,y,z,r,fn){C.items[name]=fn;C.mkHit(name,x,y,z,r);}
function reg(key,room){F(key);C.feat['ground_r34_'+key]=room;}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function rnd(n){return Math.floor(Math.random()*n);}
function sfx(k){try{C.sfx&&C.sfx(k);}catch(e){}}
var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.3);background:rgba(255,255,255,.1);color:#fff;font-size:20px;cursor:pointer;touch-action:manipulation;';
function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}


/* ===== משחקי חדר ===== */
var last={};
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],cur=null;
  var f=function(box,done){
    if(old&&!C.r34force&&Math.random()<.5){cur=old;return old(box,done);}
    var g={dead:false,won:false,timers:[]};
    if(last[id]){last[id].dead=true;last[id].timers.forEach(clearTimeout);}last[id]=g;cur=null;
    g.later=function(f2,ms){var t=setTimeout(function(){if(!g.dead&&box.isConnected)f2();},ms);g.timers.push(t);return t;};
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
    fn(box,g);};
  f.roomId=id;f.isR34=true;
  f.solveForTest=function(box){if(cur&&cur!==f&&cur.solveForTest){return cur.solveForTest(box);}var g=last[id];if(g&&g.solve)g.solve(box);};
  C.roomGames[id]=f;(C.r34games=C.r34games||{})[id]=f;reg(key,id);
}
/* סלון: סימון נרות. זוכרים רצף של 5 נרות צבעוניים ומשחזרים */
try{variant('hall','hall_candlesimon',function(box,g){
  head(box,'🕯️ זיכרון הנרות','צפו ברצף הנרות שמהבהבים וחזרו עליו בדיוק באותו סדר. חמישה נרות ברצף.');
  var COL=['#e5484d','#3b82f6','#22c55e','#facc15'],seq=[],pos=0,playing=true,i,pads=[];
  for(i=0;i<5;i++)seq.push(rnd(4));
  var st=el('div','text-align:center;font-size:16px;min-height:24px;margin-bottom:8px','',box);
  var row=el('div','display:flex;gap:10px;justify-content:center;direction:ltr',null,box);
  function flash(k,ms){pads[k].style.opacity='1';pads[k].style.boxShadow='0 0 22px '+COL[k];tone(260+k*110,300+k*110,ms/1000,'sine',.05);g.later(function(){pads[k].style.opacity='.45';pads[k].style.boxShadow='none';},ms);}
  function play(){playing=true;pos=0;st.textContent='צפו ברצף...';seq.forEach(function(k,j){g.later(function(){flash(k,380);},700+j*650);});g.later(function(){playing=false;st.textContent='עכשיו אתם. '+seq.length+' נרות.';},700+seq.length*650);}
  function press(k){if(g.won)return;flash(k,200);if(k!==seq[pos]){st.textContent='טעות. צפו שוב.';sfx('bad');playing=true;g.later(play,900);return;}
    pos++;if(pos>=seq.length){st.textContent='🎉 הנרות דולקים!';sfx('ok');g.later(function(){g.win('שיחזרתם את רצף הנרות.');},450);}}
  for(i=0;i<4;i++)(function(k){var x=el('button',BTN+'width:64px;height:84px;border-radius:14px 14px 8px 8px;opacity:.45;background:'+COL[k],'',row);x.setAttribute('aria-label','נר '+(k+1));pads.push(x);x.onclick=function(){if(playing)return;sfx('pick');press(k);};})(i);
  play();
  g.solve=function(){playing=false;pos=0;seq.forEach(function(k){if(!g.won)press(k);});};
});}catch(e){ERR('game hall',e);}
/* מבוא המגדל: מגדלי הנוי (האנוי), 3 דיסקיות */
try{variant('tower','tower_hanoi',function(box,g){
  head(box,'🗼 מגדלי הנוי','העבירו את שלוש הטבעות מהמוט השמאלי אל המוט הימני. מזיזים טבעת אחת בכל פעם, ואסור להניח גדולה על קטנה. בחרו מוט מקור ואז מוט יעד.');
  var P=[[3,2,1],[],[]],sel=-1,mv=0,i;
  var st=el('div','text-align:center;font-size:15px;min-height:22px;margin-bottom:6px','',box);
  var row=el('div','display:flex;gap:10px;justify-content:center;direction:ltr',null,box),cols=[];
  function paint(){cols.forEach(function(c,k){c.style.outline=sel===k?'3px solid #ffe9b0':'none';c.textContent='';
    for(var j=P[k].length-1;j>=0;j--)el('div','height:20px;border-radius:8px;margin:2px 0;width:'+(20+P[k][j]*17)+'px;max-width:90%;background:hsl('+(P[k][j]*70)+',65%,55%)','',c);});}
  function moveTo(a,b){if(g.won||a===b)return false;var s=P[a],d=P[b];if(!s.length)return false;var t=s[s.length-1];if(d.length&&d[d.length-1]<t){st.textContent='אי אפשר להניח גדולה על קטנה.';sfx('bad');return false;}
    s.pop();d.push(t);mv++;tone(300+t*80,350,.07,'triangle',.04);st.textContent='מהלכים: '+mv;paint();
    if(P[2].length===3){st.textContent='🎉 המגדל הועבר ב-'+mv+' מהלכים!';sfx('ok');g.later(function(){g.win('העברתם את מגדל הנוי.');},450);}return true;}
  for(i=0;i<3;i++)(function(k){var x=el('button',BTN+'width:96px;min-height:130px;display:flex;flex-direction:column-reverse;align-items:center;padding:6px 0;','',row);x.setAttribute('aria-label','מוט '+(k+1));cols.push(x);
    x.onclick=function(){if(g.won)return;sfx('pick');if(sel<0){if(P[k].length)sel=k;}else{moveTo(sel,k);sel=-1;}paint();};})(i);
  paint();
  g.solve=function(){function h(n,a,b,c){if(n<1)return;h(n-1,a,c,b);moveTo(a,b);h(n-1,c,b,a);}
    /* היעד: המוט הימני בתצוגה (אינדקס 2) */h(3,0,2,1);};
});}catch(e){ERR('game tower',e);}
/* מרפסת הבריכה (כחולים): כדי מים 3 ו-5, למדוד בדיוק 4 */
try{variant('pool_b','pool_jugs',function(box,g){
  head(box,'🏺 כדי המים','יש כד של 3 ליטר וכד של 5 ליטר, בלי סימון. מלאו, רוקנו ושפכו מכד לכד עד שבכד הגדול יש בדיוק 4 ליטר.');
  var a=0,b=0,st=el('div','text-align:center;font-size:18px;min-height:30px;margin-bottom:8px;direction:ltr','',box),bar=el('div','display:flex;gap:8px;flex-wrap:wrap;justify-content:center',null,box);
  function paint(){st.textContent='כד 3: '+a+'    כד 5: '+b;if(b===4&&!g.won){st.textContent+='  🎉';sfx('ok');g.later(function(){g.win('מדדתם ארבעה ליטר.');},450);}}
  var ops={f3:function(){a=3;},f5:function(){b=5;},e3:function(){a=0;},e5:function(){b=0;},p35:function(){var t=Math.min(a,5-b);a-=t;b+=t;},p53:function(){var t=Math.min(b,3-a);b-=t;a+=t;}};
  function run(k){if(g.won)return;ops[k]();tone(220+(a+b)*30,260,.08,'sine',.04);paint();}
  [['f3','מלא 3'],['f5','מלא 5'],['e3','רוקן 3'],['e5','רוקן 5'],['p35','שפוך 3 אל 5'],['p53','שפוך 5 אל 3']].forEach(function(o){var x=el('button',BTN+'padding:0 12px;font-size:16px',o[1],bar);x.onclick=function(){sfx('pick');run(o[0]);};});
  paint();
  g.solve=function(){['f5','p53','e3','p53','f5','p53'].forEach(run);};
});}catch(e){ERR('game pool_b',e);}

/* ===== חפצים ===== */
var anim={},NOW=0;
function say(a){C.toast(a[rnd(a.length)]);}
/* 1. יציאת הכחולים: שעון מטוטלת על הקיר המערבי */
try{var kg=grp(8.7,0,-2.95,0),pd;
  bx(kg,.5,1.9,.3,M(0x5a3a20,.8),0,.95,0);bx(kg,.6,.1,.36,M(0x4a2e18,.8),0,1.95,0);
  var fc=C.canvasTex(64,64,function(c,w,h){c.fillStyle='#f4ead0';c.fillRect(0,0,w,h);c.strokeStyle='#222';c.lineWidth=3;c.beginPath();c.arc(32,32,26,0,7);c.stroke();for(var q=0;q<12;q++){var an=q*PI/6;c.beginPath();c.moveTo(32+Math.sin(an)*21,32-Math.cos(an)*21);c.lineTo(32+Math.sin(an)*25,32-Math.cos(an)*25);c.stroke();}c.lineWidth=3;c.beginPath();c.moveTo(32,32);c.lineTo(32,14);c.moveTo(32,32);c.lineTo(44,36);c.stroke();});
  var fm=new T.Mesh(new T.PlaneGeometry(.34,.34),new T.MeshStandardMaterial({map:fc,roughness:.7}));fm.position.set(0,1.6,.16);kg.add(fm);
  bx(kg,.34,.7,.02,M(0x2a1a10,.9),0,.8,.16);
  pd=new T.Group();pd.position.set(0,1.1,.17);kg.add(pd);bx(pd,.015,.5,.015,M(0xd4af37,.3,.8),0,-.25,0);cy(pd,.07,.02,M(0xd4af37,.3,.8),0,-.52,0).rotation.x=PI/2;
  anim.clock=function(t){pd.rotation.z=Math.sin(t*3.1)*.3;};
  hit('h34_clock',8.7,1.2,-2.8,.8,function(){sfx('pick');tone(520,420,.3,'sine',.05);say(['🕰️ שעון מטוטלת: תק תק. הוא מראה שעה שלא קיימת בשום אזור זמן.','🕰️ מישהו תקע בשעון פתק: "אל תכוונו אותי אחורה, מתייוון כבר ניסה".']);});
  reg('exit_b_clock','exit_b');}catch(e){ERR('clock',e);}
/* 2. חדר ההפקה: קלאפר על חצובה, ידית נסגרת בלחיצה */
try{var sg=grp(3.0,0,10.0,-2.4),arm,clapAt=-9;
  [[-.18,.18],[.18,.18],[0,-.22]].forEach(function(p){var l=bx(sg,.03,1.1,.03,M(0x222222,.6),p[0]*1.4,.55,p[1]);l.rotation.x=-p[1]*.5;l.rotation.z=p[0]*.5;});
  bx(sg,.5,.3,.04,M(0x1a1a1a,.6),0,1.2,0);
  var sm=new T.MeshStandardMaterial({map:C.canvasTex(64,16,function(c,w,h){for(var q=0;q<8;q++){c.fillStyle=q%2?'#fff':'#111';c.fillRect(q*8,0,8,h);}}),roughness:.6});
  arm=new T.Group();arm.position.set(-.25,1.37,.03);sg.add(arm);var ab=new T.Mesh(UB,sm);ab.scale.set(.5,.07,.04);ab.position.set(.25,0,0);arm.add(ab);
  bx(sg,.5,.06,.045,sm,0,1.38-.05,0);
  anim.clap=function(t){NOW=t;var u=t-clapAt;arm.rotation.z=u<.35?.55*(1-Math.min(1,u/.15)):.12+Math.sin(t*1.5)*.04;};
  hit('h34_clapper',3.0,1.2,10.0,.7,function(){clapAt=NOW;sfx('pick');tone(900,200,.1,'square',.08);say(['🎬 טרק! "סצנה 8, שלב 1, נר ראשון".','🎬 הקלאפר נטרק. הבמאי צועק "ועוד פעם, והפעם עם יותר נס!"']);});
  reg('studio_clapper','studio');}catch(e){ERR('clapper',e);}
/* 3. יציאת האדומים: אקווריום עם דגים שוחים */
try{var ag=grp(-9.5,0,-1.0,PI/2),fish=[];
  bx(ag,.9,.06,.4,M(0x3a2a20,.8),0,.6,0);bx(ag,.04,.05,.04,M(0x3a2a20,.8),-.4,.3,-.15);bx(ag,.7,.6,.3,M(0x4a3020,.8),0,.3,0);
  var gm=new T.MeshStandardMaterial({color:0x7fd6ff,transparent:true,opacity:.35,roughness:.1});
  var tk=new T.Mesh(UB,gm);tk.scale.set(.8,.45,.32);tk.position.set(0,.86,0);ag.add(tk);
  bx(ag,.8,.04,.32,M(0xe0c080,.95),0,.66,0);
  [[0xff8a1c,0],[0xffd23a,2.1],[0xe5484d,4.2]].forEach(function(f,k){var fg=new T.Group();ag.add(fg);sp(fg,.05,.03,.02,M(f[0],.5),0,0,0);var tl=bx(fg,.02,.04,.01,M(f[0],.5),-.06,0,0);fg.userData.ph=f[1];fg.userData.y=.78+k*.08;fish.push(fg);});
  anim.fish=function(t){for(var k=0;k<fish.length;k++){var f=fish[k],p=t*(.6+k*.15)+f.userData.ph;f.position.set(Math.sin(p)*.3,f.userData.y+Math.sin(p*2)*.03,0);f.rotation.y=Math.cos(p)>0?0:PI;}};
  hit('h34_aquarium',-9.5,.9,-1.0,.8,function(){sfx('pick');tone(500,800,.15,'sine',.03);say(['🐠 דגי זהב שוחים. אחד מהם בוהה בכם ברצינות.','🐠 על האקווריום פתק: "אל תדפקו על הזכוכית. הם בדיוק באמצע סודוקו."']);});
  reg('exit_r_aquarium','exit_r');}catch(e){ERR('aquarium',e);}
/* 4. מרפסת בריכה כחולה: תוכי על מוט מתנדנד */
try{var tg=grp(10.5,0,-12.6,-PI/2),bird,wing;
  cy(tg,.2,.04,M(0x4a3020,.8),0,.02,0);cy(tg,.02,1.1,M(0x6a4a2a,.8),0,.57,0);bx(tg,.5,.03,.03,M(0x6a4a2a,.8),0,1.1,0);
  bird=new T.Group();bird.position.set(.08,1.14,0);tg.add(bird);
  sp(bird,.07,.1,.06,M(0x22b04a,.6),0,.1,0);sp(bird,.05,.05,.05,M(0xe5484d,.6),0,.24,.02);bx(bird,.03,.03,.06,M(0xffc933,.5),0,.23,.08);bx(bird,.03,.2,.02,M(0x2a6ad0,.6),0,.02,-.07);
  anim.parrot=function(t){bird.rotation.z=Math.sin(t*2.4)*.1;bird.rotation.y=Math.sin(t*.7)*.5;bird.position.y=1.14+Math.max(0,Math.sin(t*5))*.01;};
  hit('h34_parrot',10.5,1.2,-12.6,.7,function(){sfx('pick');tone(900,1300,.12,'square',.04);say(['🦜 תוכי: "סופגניה! סופגניה!" ואז מבט חשדני.','🦜 התוכי חוזר על מילים ששמע. הוא שמע "מתייוון" יותר מדי פעמים.']);});
  reg('pool_b_parrot','pool_b');}catch(e){ERR('parrot',e);}
/* 5. מבוא המגדל: חפץ תוספת (9): פעמון קיר מתנדנד עם חבל */
try{var bgp=grp(-2.0,0,-6.4,0),bl;
  cy(bgp,.2,.05,M(0x4a3020,.8),0,.025,0);cy(bgp,.03,1.6,M(0x4a3020,.8),0,.85,0);bx(bgp,.5,.04,.04,M(0x4a3020,.8),.2,1.65,0);
  bl=new T.Group();bl.position.set(.4,1.63,0);bgp.add(bl);
  var bm=M(0xd4af37,.3,.8);var bb=new T.Mesh(new T.CylinderGeometry(.06,.16,.26,10),bm);bb.position.y=-.14;bl.add(bb);sp(bl,.03,.03,.03,M(0x333333,.5),0,-.3,0);
    anim.bell=function(t){var u=Math.max(0,1-(t-bellAt)/2.5);bl.rotation.x=Math.sin((t-bellAt)*9)*.4*u*u+Math.sin(t*.8)*.02;};
  var bellAt=-9;anim.bellSet=function(t){NOW=t;};
  hit('h34_bell',-1.6,1.4,-6.4,.8,function(){bellAt=NOW;sfx('pick');tone(1200,900,.8,'sine',.07);say(['🔔 דנג! הפעמון הידהד במגדל עד הקומה העליונה.','🔔 מישהו קשר לפעמון פתק: "מי שמצלצל מוזמן לאכול לביבות".']);});
  reg('tower_bell','tower');}catch(e){ERR('bell',e);}

var AL=Object.keys(anim).map(function(k){return anim[k];});
if(AL.length)C.winAnim.push(function(t){for(var i=0;i<AL.length;i++)AL[i](t);});
});
