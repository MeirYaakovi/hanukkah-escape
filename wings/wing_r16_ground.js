/* wing_r16_ground (ריצה 14): קומת הקרקע. 2 משחקי חדר (garage "לוח נתיכים", archive "מפתחות למגירה"; מתחלפים עם הקיים, CASTLE.r16force כופה)
   + מצלמת קולנוע על חצובה (studio), פנס אזהרה מסתובב (garage), מכונת כתיבה (archive), מקלחת חוץ (pool_b), קיאק (pool_r), שואב רובוטי (hall), מכונת חטיפים (exit_r).
   בלי אורות חדשים, גאומטריות משותפות, אנימציה אחת. */
addWing('r16_ground',function(C){
var T=C.THREE,scene=C.scene,PI=Math.PI,MC={},A=[];
function F(id){(C.feats=C.feats||[]).push('r16:ground:'+id);C.feat=C.feat||{};}
function ERR(n,e){console.error('r16_ground '+n+': '+(e&&e.stack?e.stack:e));}
function M(h,r,m){var k=h+'_'+r+'_'+m;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0}));}
var UB=new T.BoxGeometry(1,1,1),US=new T.SphereGeometry(1,10,8),UC=new T.CylinderGeometry(1,1,1,12);
function bx(g,w,h,d,m,x,y,z){var o=new T.Mesh(UB,m);o.scale.set(w,h,d);o.position.set(x,y,z);g.add(o);return o;}
function sp(g,rx,ry,rz,m,x,y,z){var o=new T.Mesh(US,m);o.scale.set(rx,ry,rz);o.position.set(x,y,z);g.add(o);return o;}
function cy(g,rt,h,m,x,y,z){var o=new T.Mesh(UC,m);o.scale.set(rt,h,rt);o.position.set(x,y,z);g.add(o);return o;}
function grp(x,y,z,ry){var o=new T.Group();o.position.set(x,y,z);o.rotation.y=ry||0;o.userData.g14=1;scene.add(o);return o;}
var AC=null;
function tone(f0,f1,dur,type,vol){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(vol||.1,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+.02);}catch(e){}}
function hit(name,x,y,z,r,fn){C.items[name]=fn;C.mkHit(name,x,y,z,r);}
function reg(key,room){F(key);C.feat['ground_r16_'+key]=room;}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function rnd(n){return Math.floor(Math.random()*n);}
function sfx(k){try{C.sfx&&C.sfx(k);}catch(e){}}
var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.3);background:rgba(255,255,255,.1);color:#fff;font-size:20px;cursor:pointer;touch-action:manipulation;';
function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}

/* ===== משחקי חדר (מתחלפים 50/50 עם הקיים; C.r16force=true כופה את החדש) ===== */
var last={};
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],cur=null;
  var f=function(box,done){
    if(old&&!C.r16force&&Math.random()<.5){cur=old;return old(box,done);}
    var g={dead:false,won:false,timers:[]};
    if(last[id]){last[id].dead=true;last[id].timers.forEach(clearTimeout);}last[id]=g;cur=null;
    g.later=function(f2,ms){var t=setTimeout(function(){if(!g.dead&&box.isConnected)f2();},ms);g.timers.push(t);return t;};
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
    fn(box,g);};
  f.roomId=id;f.isR14=true;
  f.solveForTest=function(box){if(cur&&cur!==f&&cur.solveForTest){return cur.solveForTest(box);}var g=last[id];if(g&&g.solve)g.solve(box);};
  C.roomGames[id]=f;reg(key,id);
}
/* מוסך: לוח נתיכים - לחיצה על נתיך הופכת אותו ואת שכניו (למעלה/למטה/ימין/שמאל). מדליקים את כל תשעת הנתיכים */
variant('garage','garage_fuses',function(box,g){
  head(box,'🔌 לוח נתיכים','הכבו והדליקו: לחיצה על נתיך הופכת אותו ואת השכנים שלו (למעלה, למטה, ימין, שמאל). הדליקו את כל תשעת הנתיכים.');
  var s=[1,1,1,1,1,1,1,1,1],cells=[],i,k,pressed=[];
  function nb(c){var r=Math.floor(c/3),q=c%3,o=[c];if(r>0)o.push(c-3);if(r<2)o.push(c+3);if(q>0)o.push(c-1);if(q<2)o.push(c+1);return o;}
  function apply(c){nb(c).forEach(function(n){s[n]=s[n]?0:1;});}
  var tries=0;do{s=[1,1,1,1,1,1,1,1,1];pressed=[];var pool=[0,1,2,3,4,5,6,7,8];for(i=0;i<5;i++){k=rnd(pool.length);pressed.push(pool[k]);pool.splice(k,1);}pressed.forEach(apply);}while(s.every(function(v){return v;})&&tries++<30);
  var st=el('div','text-align:center;font-size:16px;min-height:24px;margin-bottom:6px',null,box);
  var grid=el('div','display:grid;grid-template-columns:repeat(3,64px);gap:8px;justify-content:center;direction:ltr',null,box);
  function paint(){var on=0;for(var j=0;j<9;j++){var b=cells[j];b.style.background=s[j]?'#ffd24a':'#2b2b30';b.style.boxShadow=s[j]?'0 0 12px #ffd24a':'none';b.textContent=s[j]?'💡':'';if(s[j])on++;}st.textContent='נתיכים דולקים: '+on+' מתוך 9';return on===9;}
  for(i=0;i<9;i++)(function(c){var b=el('button',BTN+'width:64px;height:64px;font-size:26px',null,grid);b.setAttribute('aria-label','נתיך '+(c+1));cells.push(b);
    b.onclick=function(){if(g.won)return;apply(c);tone(300+c*40,420+c*40,.07,'square',.04);sfx('pick');if(paint()){st.textContent='🎉 כל הנתיכים דולקים!';sfx('ok');g.later(function(){g.win('החזרתם את החשמל למוסך: כל הנתיכים דולקים.');},350);}};})(i);
  paint();
  g.solve=function(){pressed.forEach(function(c){cells[c].click();});};
});
/* ארכיון: מפתחות למגירה - בוחרים תגיות שסכום המספרים שלהן שווה למספר המגירה */
variant('archive','archive_drawerkeys',function(box,g){
  var nums=[],i,subset=[],target=0,sel={};
  var ok=false,tries=0;
  while(!ok&&tries++<50){nums=[];for(i=0;i<6;i++)nums.push(1+rnd(9));subset=[];var cand=[0,1,2,3,4,5];for(i=0;i<3;i++){var p=rnd(cand.length);subset.push(cand[p]);cand.splice(p,1);}target=0;subset.forEach(function(j){target+=nums[j];});ok=true;}
  head(box,'🗝️ מפתחות למגירה','על מגירת התיק רשום המספר '+target+'. בחרו תגיות מפתח שסכום המספרים שלהן שווה בדיוק למספר הזה. לחיצה נוספת מבטלת בחירה.');
  var st=el('div','text-align:center;font-size:18px;min-height:28px;margin-bottom:6px',null,box);
  var grid=el('div','display:grid;grid-template-columns:repeat(3,72px);gap:10px;justify-content:center;direction:ltr',null,box);
  var cells=[];
  function sum(){var t=0;for(var j=0;j<6;j++)if(sel[j])t+=nums[j];return t;}
  function paint(){var t=sum();for(var j=0;j<6;j++){cells[j].style.background=sel[j]?'#ffd27a':'rgba(255,255,255,.1)';cells[j].style.color=sel[j]?'#3a2a10':'#fff';}st.textContent='הסכום עכשיו: '+t+' מתוך '+target;return t===target;}
  for(i=0;i<6;i++)(function(j){var b=el('button',BTN+'width:72px;height:72px;font-size:30px;font-weight:bold',null,grid);b.textContent='🗝️'+nums[j];b.style.fontSize='24px';b.setAttribute('aria-label','מפתח '+nums[j]);cells.push(b);
    b.onclick=function(){if(g.won)return;sel[j]=sel[j]?0:1;tone(500+nums[j]*40,600,.06,'triangle',.05);sfx('pick');if(paint()){st.textContent='🎉 המגירה נפתחה!';sfx('ok');g.later(function(){g.win('בחרתם מפתחות בסכום המדויק והמגירה נפתחה.');},350);}};})(i);
  paint();
  g.solve=function(){for(var j=0;j<6;j++)if(sel[j])cells[j].click();subset.forEach(function(j){cells[j].click();});};
});

/* ===== חפצים ===== */
var anim={};
/* 1. הפקה: מצלמת קולנוע על חצובה עם נורית REC מהבהבת; לחיצה = צילום */
try{var tg=grp(0.3,0,9.9,PI),rec=new T.MeshBasicMaterial({color:0xff2020}),blk=M(0x1c1c20,.5,.3),fl=0;
  [[-.25,.18],[.25,.18],[0,-.28]].forEach(function(p){var l=cy(tg,.015,1.3,M(0x333338,.5,.5),p[0]*.6,.62,p[1]*.6);l.rotation.z=-p[0]*.6;l.rotation.x=p[1]*.6;});
  cy(tg,.05,.06,blk,0,1.28,0);bx(tg,.22,.2,.4,blk,0,1.45,0);cy(tg,.07,.18,M(0x2a2a30,.4,.6),0,1.45,.3).rotation.x=PI/2;
  bx(tg,.1,.12,.1,M(0x333338,.5,.4),0,1.62,-.12);bx(tg,.24,.04,.2,M(0x333338,.5,.4),0,1.58,-.1);
  sp(tg,.02,.02,.02,rec,.12,1.52,-.05);
  anim.cam=function(t){rec.color.setHex(Math.sin(t*4)>0?0xff2020:0x440808);if(fl>0){fl-=.03;tg.rotation.z=Math.sin(fl*30)*.01;}else tg.rotation.z=0;};
  hit('h16_camera',0.3,1.4,9.9,.8,function(){fl=1;sfx('pick');tone(1800,900,.05,'square',.05);setTimeout(function(){tone(1200,600,.06,'square',.05);},90);C.toast(['🎬 קליק! המצלמה צילמה את הרגע: "וחתוך!"','🎥 המצלמה מדווחת: 12 סצנות צולמו, 11 מהן של חנוכיות.'][rnd(2)]);});
  reg('studio_camera','studio');}catch(e){ERR('camera',e);}
/* 2. מוסך: פנס אזהרה כתום מסתובב, תלוי מהתקרה */
try{var bg=grp(8.4,0,6.3,0),bar,bsp=2.5;
  bx(bg,.32,.04,.32,M(0x333338,.5,.5),0,3.18,0);cy(bg,.03,.22,M(0x555560,.5,.5),0,3.06,0);cy(bg,.13,.06,M(0x2a2a30,.5,.4),0,2.93,0);
  var ob=new T.MeshBasicMaterial({color:0xff9a1a,transparent:true,opacity:.85});cy(bg,.1,.2,ob,0,2.8,0);
  bar=new T.Group();bar.position.y=2.8;bg.add(bar);bx(bar,.18,.14,.03,M(0x201408,.6),0,0,.07);
  var glow=new T.MeshBasicMaterial({color:0xffc060,transparent:true,opacity:.5});bx(bar,.2,.1,.02,glow,0,0,-.12);
  anim.beacon=function(t){bar.rotation.y+=bsp*.016;if(bsp>2.5)bsp-=.06;ob.opacity=.7+.3*Math.sin(t*bsp*1.2);};
  hit('h16_beacon',8.4,2.6,6.3,.9,function(){bsp=14;sfx('pick');tone(500,900,.25,'sawtooth',.04);C.toast('🚨 פנס האזהרה מסתובב בטירוף: "זהירות, רצפה רטובה (מסופגניות)".');});
  reg('garage_beacon','garage');}catch(e){ERR('beacon',e);}
/* 3. ארכיון: מכונת כתיבה ישנה על שולחן; לחיצה = הקשות, פעמון והנייר עולה */
try{var tw=grp(-12.0,0,9.4,PI/2),paper,pu=0;
  bx(tw,.9,.04,.6,M(0x5a3a22,.7),0,.74,0);[[-.4,-.25],[.4,-.25],[-.4,.25],[.4,.25]].forEach(function(p){bx(tw,.05,.72,.05,M(0x4a3020,.8),p[0],.36,p[1]);});
  var tb=M(0x1f2428,.5,.4);bx(tw,.34,.12,.3,tb,0,.82,0);bx(tw,.3,.06,.18,tb,0,.9,-.04);
  for(var kr=0;kr<3;kr++)for(var kc=0;kc<6;kc++)sp(tw,.016,.012,.016,M(0xe8e4d8,.5),-.12+kc*.048,.89+kr*.012,.1-kr*.035);
  cy(tw,.025,.34,M(0x2a2a2a,.5,.5),0,.95,-.15).rotation.z=PI/2;
  paper=bx(tw,.22,.28,.004,M(0xf7f3e6,.9),0,1.05,-.16);
  anim.tw=function(t){if(pu>0){pu-=.03;paper.position.y=1.05+Math.min(.1,Math.sin((1-pu)*PI)*.1);}else paper.position.y=1.05;};
  hit('h16_typewriter',-12.0,.9,9.4,.8,function(){pu=1;sfx('pick');for(var q=0;q<5;q++)(function(d){setTimeout(function(){tone(900+rnd(300),500,.04,'square',.05);},d*90);})(q);setTimeout(function(){tone(2200,2200,.4,'sine',.06);},520);C.toast(['⌨️ טק-טק-טק... דינג! בנייר כתוב: "תיק 17: מי אכל את הסופגנייה האחרונה?"','⌨️ המכונה מקלידה לבד שורה אחת: "נא לא לגעת בתיקים".'][rnd(2)]);});
  reg('archive_typewriter','archive');}catch(e){ERR('typewriter',e);}
/* 4. בריכה כחולה: מקלחת חוץ עם טיפות יורדות; לחיצה מכבה/מדליקה */
try{var sg=grp(10.4,0,-11.6,-PI/2),drops=[],son=true,sv2=0;
  cy(sg,.03,2.4,M(0xc0c4cc,.3,.8),0,1.2,0);cy(sg,.02,.5,M(0xc0c4cc,.3,.8),.2,2.4,0).rotation.z=PI/2;
  var hd=cy(sg,.12,.03,M(0xc0c4cc,.3,.8),.42,2.4,0);cy(sg,.12,.04,M(0x3a6a9a,.6),0,.02,0);
  var dm=new T.MeshBasicMaterial({color:0x8fd3ff,transparent:true,opacity:.7});
  for(var d=0;d<8;d++){var dr=sp(sg,.012,.03,.012,dm,.42+(Math.random()-.5)*.16,2.3-d*.28,(Math.random()-.5)*.16);dr.userData.ph=d/8;dr.userData.ox=dr.position.x;dr.userData.oz=dr.position.z;drops.push(dr);}
  anim.shower=function(t){var on=son;for(var i=0;i<drops.length;i++){var o=drops[i];o.visible=on;if(!on)continue;var f=(t*1.4+o.userData.ph)%1;o.position.y=2.35-f*2.3;}};
  hit('h16_shower',10.4,1.3,-11.6,.8,function(){son=!son;sfx('pick');tone(son?400:700,son?900:300,.2,'sine',.04);C.toast(son?'🚿 המקלחת פועלת. המים קרים, כמו תמיד.':'🚿 המקלחת כבויה. חסכנו כמה ליטרים.');});
  reg('pool_b_shower','pool_b');}catch(e){ERR('shower',e);}
/* 5. בריכה אדומה: קיאק צהוב עם משוט על הרצפה; לחיצה = נדנוד */
try{var kg=grp(-6.4,0,-11.6,PI/2),kr2=0;
  var ky=M(0xf5c518,.4),ko=new T.Mesh(US,ky);ko.scale.set(.32,.14,1.2);ko.position.y=.2;kg.add(ko);
  sp(kg,.2,.08,.45,M(0x1a1a1e,.6),0,.3,.05);bx(kg,.3,.03,.1,M(0xe5484d,.6),0,.28,-.5);
  cy(kg,.012,1.7,M(0x6b4423,.6),.12,.37,0).rotation.x=PI/2;
  [-.85,.85].forEach(function(z){bx(kg,.2,.025,.3,M(0xe5484d,.6),.12,.37,z);});
  anim.kayak=function(t){if(kr2>0){kr2-=.02;ko.rotation.z=Math.sin(kr2*30)*.12*kr2;}else ko.rotation.z=0;};
  hit('h16_kayak',-6.4,.5,-11.6,.9,function(){kr2=1;sfx('pick');tone(200,150,.2,'sine',.05);C.toast('🛶 קיאק צהוב שמחכה לשחיינים. המשוט כבר יבש מזמן.');});
  reg('pool_r_kayak','pool_r');}catch(e){ERR('kayak',e);}
/* 6. סלון: שואב אבק רובוטי שמסתובב במעגל קטן; לחיצה = צפצוף */
try{var rg=grp(-0.2,0,1.9,0),rb=new T.Group(),led=new T.MeshBasicMaterial({color:0x40ff80}),rt=0,rbz=0;
  rg.add(rb);cy(rb,.18,.08,M(0x2a2d33,.4,.5),0,.05,0);cy(rb,.13,.01,M(0x555560,.4,.6),0,.1,0);sp(rb,.02,.02,.02,led,.1,.11,.06);bx(rb,.1,.03,.04,M(0xe5484d,.6),0,.1,-.14);
  anim.robo=function(t){rt=t*.5;rg.position.x=-0.2+Math.cos(rt)*.45;rg.position.z=1.9+Math.sin(rt)*.45;rg.rotation.y=-rt-PI/2;if(rbz>0){rbz-=.03;led.color.setHex(Math.floor(rbz*10)%2?0xff3030:0x40ff80);}else led.color.setHex(0x40ff80);};
  hit('h16_robovac',-0.2,.2,1.9,.9,function(){rbz=1;sfx('pick');tone(1000,1000,.08,'square',.05);setTimeout(function(){tone(1400,1400,.08,'square',.05);},120);C.toast(['🤖 השואב מצפצף: "מצאתי פירור של סופגנייה!"','🤖 השואב נתקע ברגל של הכיסא ומתנצל בעברית רהוטה.'][rnd(2)]);});
  reg('hall_robovac','hall');}catch(e){ERR('robovac',e);}
/* 7. חדר יציאה אדום: מכונת חטיפים עם חזית זוהרת; לחיצה = נופל חטיף */
try{var vg=grp(-10.3,0,0.0,PI/2),vt=C.canvasTex(256,512,function(c,w,h){c.fillStyle='#17202e';c.fillRect(0,0,w,h);c.fillStyle='#ffd27a';c.font='bold 34px sans-serif';c.textAlign='center';c.direction='rtl';c.fillText('חטיפי חנוכה',w/2,44);
    var cols=['#e5484d','#3b82f6','#22c55e','#f5c518','#c084fc'];for(var r=0;r<5;r++)for(var q=0;q<3;q++){c.fillStyle=cols[(r+q)%5];c.fillRect(24+q*76,70+r*72,60,52);c.fillStyle='rgba(255,255,255,.35)';c.fillRect(24+q*76,70+r*72,60,10);}
    c.fillStyle='#000';c.fillRect(24,440,208,40);}),vf=new T.MeshBasicMaterial({map:vt}),vd=0,vy=null;
  bx(vg,.9,1.9,.7,M(0xc0392b,.5,.2),0,.95,0);var fr=new T.Mesh(new T.PlaneGeometry(.78,1.56),vf);fr.position.set(0,1.0,.355);vg.add(fr);
  bx(vg,.7,.14,.02,M(0x0a0a0a,.5),0,.2,.355);vy=bx(vg,.08,.08,.05,M(0xf5c518,.6),0,.25,.33);vy.visible=false;
  anim.vend=function(t){if(vd>0){vd-=.025;vy.visible=true;vy.position.y=.25+Math.max(0,vd-.2)*.8;if(vd<=0)vy.visible=false;}};
  hit('h16_vending',-10.3,1.0,0,.8,function(){vd=1;sfx('pick');tone(600,300,.1,'square',.05);setTimeout(function(){tone(250,200,.2,'square',.05);},300);C.toast(['🍩 המכונה הפילה סופגנייה. חבל שאין לכם מטבעות...','🍫 "תקלה: החטיף נתקע." המכונה מסתכלת עליכם בחשדנות.'][rnd(2)]);});
  reg('exit_r_vending','exit_r');}catch(e){ERR('vending',e);}

var AL=Object.keys(anim).map(function(k){return anim[k];});
if(AL.length)C.winAnim.push(function(t){for(var i=0;i<AL.length;i++)AL[i](t);});
});
