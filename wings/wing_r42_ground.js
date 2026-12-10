/* wing_r42_ground (ריצה 42): 2 משחקי חדר (studio "אורות הבמה", garage "גלגלי שיניים מקושרים"; 50/50 עם הקיים, CASTLE.r42force כופה) + 5 חפצים h42_. בלי אורות חדשים, גאומטריות משותפות. */
addWing('r42_ground',function(C){
var T=C.THREE,scene=C.scene,PI=Math.PI,MC={},A=[];
function F(id){(C.feats=C.feats||[]).push('r42:ground:'+id);C.feat=C.feat||{};}
function ERR(n,e){console.error('r42_ground '+n+': '+(e&&e.stack?e.stack:e));}
function M(h,r,m){var k=h+'_'+r+'_'+m;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0}));}
var UB=new T.BoxGeometry(1,1,1),US=new T.SphereGeometry(1,10,8),UC=new T.CylinderGeometry(1,1,1,12);
function bx(g,w,h,d,m,x,y,z){var o=new T.Mesh(UB,m);o.scale.set(w,h,d);o.position.set(x,y,z);g.add(o);return o;}
function sp(g,rx,ry,rz,m,x,y,z){var o=new T.Mesh(US,m);o.scale.set(rx,ry,rz);o.position.set(x,y,z);g.add(o);return o;}
function cy(g,rt,h,m,x,y,z){var o=new T.Mesh(UC,m);o.scale.set(rt,h,rt);o.position.set(x,y,z);g.add(o);return o;}
function grp(x,y,z,ry){var o=new T.Group();o.position.set(x,y,z);o.rotation.y=ry||0;o.userData.g14=1;o.userData.keep=true;o.userData.r42=1;scene.add(o);return o;}
var AC=null;
function tone(f0,f1,dur,type,vol){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(vol||.1,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+.02);}catch(e){}}
function hit(name,x,y,z,r,fn){C.items[name]=fn;C.mkHit(name,x,y,z,r);}
function reg(key,room){F(key);C.feat['ground_r42_'+key]=room;}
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
    if(old&&!C.r42force&&Math.random()<.5){cur=old;return old(box,done);}
    var g={dead:false,won:false,timers:[]};
    if(last[id]){last[id].dead=true;last[id].timers.forEach(clearTimeout);}last[id]=g;cur=null;
    g.later=function(f2,ms){var t=setTimeout(function(){if(!g.dead&&box.isConnected)f2();},ms);g.timers.push(t);return t;};
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
    fn(box,g);};
  f.roomId=id;f.isR42=true;
  f.solveForTest=function(box){if(cur&&cur!==f&&cur.solveForTest){return cur.solveForTest(box);}var g=last[id];if(g&&g.solve)g.solve(box);};
  C.roomGames[id]=f;(C.r42games=C.r42games||{})[id]=f;reg(key,id);
}
/* אולפן: סדר הצילומים, מיון קלפרים לפי נקודות */
try{variant('studio','studio_dots',function(box,g){
  head(box,'🎬 סדר הצילומים','על כל קלפר יש נקודות. לחצו על הקלפרים לפי מספר הנקודות, מהמעט אל הרב. טעות מתחילה מחדש.');
  var vals=[1,2,3,4,5,6].sort(function(){return Math.random()-.5;}),nx=1,bs=[],i;
  var st=el('div','text-align:center;font-size:15px;min-height:22px;margin-bottom:8px','',box);
  var grid=el('div','display:grid;grid-template-columns:repeat(3,72px);gap:8px;justify-content:center;direction:ltr',null,box);
  function reset(){nx=1;bs.forEach(function(b){b.style.opacity=1;b.disabled=false;});st.textContent='הבא: הקלפר עם הכי מעט נקודות';}
  function press(n){if(g.won)return;if(vals[n]!==nx){sfx('bad');tone(160,300,.1,'sawtooth',.04);reset();st.textContent='טעות, מתחילים מחדש.';return;}
    bs[n].style.opacity=.25;bs[n].disabled=true;tone(300+nx*60,300,.08,'triangle',.04);nx++;
    if(nx>6){st.textContent='🎬 אקשן! הכול בסדר.';sfx('ok');g.later(function(){g.win('הצילומים מסודרים.');},450);}}
  for(i=0;i<6;i++)(function(n){var x=el('button',BTN+'width:72px;height:64px;font-size:18px;line-height:1.1',new Array(vals[n]+1).join('●'),grid);bs.push(x);x.setAttribute('aria-label','קלפר');x.onclick=function(){press(n);};})(i);
  reset();
  g.solve=function(){for(var k=1;k<=6;k++){var n=vals.indexOf(k);if(n>=0&&!bs[n].disabled)press(n);}};
});}catch(e){ERR('game studio',e);}
/* מוסך: גלגלי שיניים מקושרים. 4 חוגות 0-5; לחיצה מקדמת את החוגה ואת השכנה מימינה. מיישרים הכול ל-0 */
try{variant('garage','garage_linkedgears',function(box,g){
  head(box,'⚙️ גלגלי שיניים מקושרים','כל לחיצה מקדמת את הגלגל שלחצתם ב-1 וגם את הגלגל שמימינו (הרביעי מקדם את הראשון). הביאו את כל ארבעת הגלגלים ל-0.');
  var N=4,M6=6,v=[],i,mv=0;
  function adv(a,n){a[n]=(a[n]+1)%M6;a[(n+1)%N]=(a[(n+1)%N]+1)%M6;}
  do{v=[0,0,0,0];for(i=0;i<9;i++)adv(v,rnd(N));}while(v.every(function(x){return !x;}));
  var st=el('div','text-align:center;font-size:15px;min-height:22px;margin-bottom:8px','',box);
  var row=el('div','display:flex;gap:8px;justify-content:center;direction:ltr',null,box),bs=[];
  function paint(){bs.forEach(function(x,n){x.textContent='⚙️ '+v[n];x.style.background=v[n]?'rgba(255,255,255,.12)':'rgba(120,220,120,.4)';x.setAttribute('aria-label','גלגל '+(n+1)+' במצב '+v[n]);});}
  function press(n){if(g.won)return;adv(v,n);mv++;tone(200+v[n]*60,260,.08,'sawtooth',.03);paint();
    if(v.every(function(x){return !x;})){st.textContent='🎉 כל הגלגלים מיושרים ב-'+mv+' לחיצות!';sfx('ok');g.later(function(){g.win('יישרתם את גלגלי השיניים.');},450);}else st.textContent='לחיצות: '+mv;}
  for(i=0;i<N;i++)(function(n){var x=el('button',BTN+'width:64px;height:64px;font-size:18px','',row);bs.push(x);x.onclick=function(){press(n);};})(i);
  paint();
  g.solve=function(){var seen={},q=[[v.slice(),[]]],cur,k,n,a;seen[v.join('')]=1;
    while(q.length){cur=q.shift();if(cur[0].every(function(x){return !x;})){cur[1].forEach(press);return;}
      for(n=0;n<N;n++){a=cur[0].slice();adv(a,n);k=a.join('');if(!seen[k]){seen[k]=1;q.push([a,cur[1].concat(n)]);}}}};
});}catch(e){ERR('game garage',e);}

/* ===== חפצים ===== */
var anim={};
function say(a){C.toast(a[rnd(a.length)]);}
function inRoom(id){try{var r=window.curRoom;return !r||r.id===id;}catch(e){return true;}}
/* 1. סלון: סוס נדנדה */
try{var hg=grp(3.2,0,-2.6,-.5),rk;
  rk=new T.Group();hg.add(rk);
  bx(rk,.12,.03,.7,M(0x8a5a2a,.8),.12,.03,0);bx(rk,.12,.03,.7,M(0x8a5a2a,.8),-.12,.03,0);
  sp(rk,.1,.12,.25,M(0xb98a52,.8),0,.35,0);sp(rk,.07,.09,.09,M(0xb98a52,.8),0,.55,.22);bx(rk,.03,.1,.03,M(0x5a3a1a,.8),0,.62,.2);
  bx(rk,.025,.3,.025,M(0x8a5a2a,.8),.08,.18,.12);bx(rk,.025,.3,.025,M(0x8a5a2a,.8),-.08,.18,-.12);bx(rk,.02,.14,.02,M(0xe5484d,.6),0,.4,-.25);
  anim.rh=function(t){if(!inRoom('hall'))return;rk.rotation.x=Math.sin(t*1.7)*.12;};
  hit('h42_rockhorse',3.2,.4,-2.6,.7,function(){sfx('pick');tone(260,220,.2,'triangle',.05);say(['🐴 סוס נדנדה ישן. הוא נע לאט, כאילו מישהו הרגע ירד ממנו.','🐴 על הרגל חרוט: "גם ילדים אמיצים צריכים לנוח".']);});
  reg('hall_rockhorse','hall');}catch(e){ERR('rockhorse',e);}
/* 2. מרפסת בריכה כחולה: סרטן קטן הולך הצידה */
try{var cg=grp(4.8,0,-6.4,0),crab;
  crab=new T.Group();cg.add(crab);
  var cm=M(0xe0573a,.7);sp(crab,.12,.05,.09,cm,0,.07,0);sp(crab,.03,.03,.03,M(0x111111,.4),.05,.14,.05);sp(crab,.03,.03,.03,M(0x111111,.4),-.05,.14,.05);
  var cl=sp(crab,.05,.04,.04,cm,.17,.1,.06),cr=sp(crab,.05,.04,.04,cm,-.17,.1,.06);
  [-1,1].forEach(function(sd){for(var q=0;q<3;q++)bx(crab,.1,.012,.012,cm,sd*.14,.04,-.04+q*.04).rotation.z=sd*.4;});
  anim.crab=function(t){if(!inRoom('pool_b'))return;crab.position.x=Math.sin(t*.8)*.35;crab.rotation.y=Math.sin(t*.8)>0?0:0;cl.position.y=.1+Math.abs(Math.sin(t*6))*.03;cr.position.y=.1+Math.abs(Math.cos(t*6))*.03;};
  hit('h42_crab',4.8,.2,-6.4,.7,function(){sfx('pick');tone(500,800,.1,'square',.04);say(['🦀 סרטן קטן הולך הצידה. הוא בטוח שזה הכיוון הנכון.','🦀 הסרטן הרים צבת: "אני לא קשור למתייוון, אני רק מטייל".']);});
  reg('pool_b_crab','pool_b');}catch(e){ERR('crab',e);}
/* 3. יציאת הכחולים: עציץ עם עלים מתנדנדים */
try{var pg=grp(10.0,0,-2.4,0),lv=[];
  cy(pg,.14,.2,M(0xb5623a,.85),0,.1,0);cy(pg,.12,.02,M(0x3a2a1a,.9),0,.205,0);
  for(var q=0;q<5;q++){var l=new T.Group();l.rotation.y=q*1.26;pg.add(l);var lf=sp(l,.05,.2,.015,M(0x2f9a4a,.7),0,.4,.1);lf.rotation.x=.4;lv.push(l);}
  anim.pl=function(t){if(!inRoom('exit_b'))return;for(var i=0;i<lv.length;i++)lv[i].rotation.z=Math.sin(t*1.2+i)*.08;};
  hit('h42_fern',10.0,.4,-2.4,.6,function(){sfx('pick');tone(600,700,.12,'sine',.04);say(['🌿 שרך מטופח. מישהו משקה אותו כל יום.','🌿 מתחת לעציץ יש פתק: "השקיה הבאה, אחרי החג".']);});
  reg('exit_b_fern','exit_b');}catch(e){ERR('fern',e);}
/* 4. מוסך: רובוט קטן עם אנטנה מסתובבת ועיניים מהבהבות */
try{var rg=grp(11.8,0,5.4,PI),ant,eyes;
  var rm=M(0x8a9aa8,.4,.5);bx(rg,.3,.3,.2,rm,0,.3,0);bx(rg,.2,.16,.16,rm,0,.54,0);bx(rg,.06,.2,.06,rm,-.08,.1,0);bx(rg,.06,.2,.06,rm,.08,.1,0);
  eyes=new T.MeshBasicMaterial({color:0x66ddff});sp(rg,.025,.025,.02,eyes,-.05,.56,.08);sp(rg,.025,.025,.02,eyes,.05,.56,.08);
  bx(rg,.01,.12,.01,rm,0,.68,0);ant=sp(rg,.03,.03,.03,M(0xe5484d,.5),0,.76,0);
  anim.rb=function(t){if(!inRoom('garage'))return;ant.position.x=Math.sin(t*3)*.04;eyes.color.setHex(Math.sin(t*2.5)>.85?0x224455:0x66ddff);};
  hit('h42_robot',11.8,.45,5.4,.7,function(){sfx('pick');tone(900,300,.2,'square',.04);say(['🤖 ביפ בופ. הרובוט מדווח: כל הברגים במקום.','🤖 הרובוט מהבהב: "זיהיתי 0 מתייוונים, ו-3 סופגניות".']);});
  reg('garage_robot','garage');}catch(e){ERR('robot',e);}
/* 5. מבוא המגדל: חלון ויטראז' זוהר על הקיר המערבי */
try{var wg=grp(-3.52,0,-11.6,PI/2),gm=new T.MeshStandardMaterial({color:0x3a6acf,emissive:0x2244aa,emissiveIntensity:.5,roughness:.4});
  bx(wg,.5,.9,.04,M(0x3a2a1a,.8),0,1.9,0);bx(wg,.4,.8,.05,gm,0,1.9,0);bx(wg,.4,.03,.06,M(0x2a1a0a,.8),0,1.9,0);bx(wg,.03,.8,.06,M(0x2a1a0a,.8),0,1.9,0);
  sp(wg,.07,.07,.02,M(0xffd23a,.5),.1,2.1,.03);sp(wg,.07,.07,.02,M(0xe5484d,.5),-.1,1.7,.03);
  anim.vg=function(t){if(!inRoom('tower'))return;gm.emissiveIntensity=.5+Math.sin(t*.9)*.2;};
  hit('h42_stained',-3.3,1.9,-11.6,.7,function(){sfx('pick');tone(800,1000,.25,'sine',.04);say(['🪟 חלון ויטראז\' כחול. האור שבו מחליף צבעים לאט.','🪟 בזכוכית מצויר נר אחד. קטן, אבל מאיר את כל החדר.']);});
  reg('tower_stained','tower');}catch(e){ERR('stained',e);}

var AL=Object.keys(anim).map(function(k){return anim[k];});
if(AL.length)C.winAnim.push(function(t){for(var i=0;i<AL.length;i++)AL[i](t);});
});
