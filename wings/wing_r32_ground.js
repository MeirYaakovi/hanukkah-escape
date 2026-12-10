/* wing_r32_ground: קומת הקרקע. שני משחקי חדר חדשים (מתחלפים 50/50 עם הקיימים, CASTLE.r32force כופה):
   "זיכרון המגירות" (archive, סימון סדר הבהובים) ו"מילוי הדלק" (garage, עצירה בזמן) + ערימת מתנות (hall),
   מנורת חנוכה תלויה (tower), שזלונג עם מגבת (pool_r), סרט פילם תלוי (studio).
   בלי אורות, גאומטריות משותפות, האנימציות רצות רק כשהחדר קרוב. */
addWing('r32_ground',function(C){
var T=C.THREE,scene=C.scene,PI=Math.PI,MC={},A=[];
function ERR(n,e){console.error('r32_ground '+n+': '+(e&&e.stack?e.stack:e));}
function M(h,r,m){var k=h+'_'+r+'_'+m;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0}));}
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
function reg(key,room){C.feat=C.feat||{};C.feats=C.feats||[];C.feat['ground_r32_'+key]=room;C.feats.push('r32:ground-'+key);}
function near(x,z,r){try{var p=C.camera||camera;return Math.abs(p.position.x-x)<r&&Math.abs(p.position.z-z)<r;}catch(e){return true;}}
var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.3);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';

/* מעטפת משותפת: משחק חדש שמתחלף 50/50 עם הקיים */
function variant(id,key,build,solveFn){
  var old=C.roomGames&&C.roomGames[id],cur=null,last=null;
  var f=function(box,done){
    if(old&&!C.r32force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;if(last){last.dead=true;last.timers.forEach(clearTimeout);last.ints.forEach(clearInterval);}
    var g={dead:false,won:false,timers:[],ints:[]};last=g;
    g.later=function(f2,ms){var t=setTimeout(function(){if(!g.dead&&box.isConnected)f2();},ms);g.timers.push(t);return t;};
    g.every=function(f2,ms){var t=setInterval(function(){if(g.dead||!box.isConnected){clearInterval(t);return;}f2();},ms);g.ints.push(t);return t;};
    box.textContent='';box.style.direction='rtl';
    build(box,done,g);
  };
  f.roomId=id;f.isR32=true;
  f.solveForTest=function(box){if(cur&&cur!==f&&cur.solveForTest){return cur.solveForTest(box);}if(last&&last.solve)last.solve(box);};
  C.roomGames[id]=f;reg('game_'+key,id);
}

var GFX=-1.0,GFZ=2.0,GFR=.4,MGX=0,MGZ=-7.6,LCX=-7.3,LCZ=-13.6,LCR=PI/2,FSX=-1.4,FSZ=8.6,FSY=2.3;

/* ===== משחק 1: זיכרון המגירות (ארכיון). 9 מגירות מהבהבות ברצף, חוזרים עליו בדיוק. 5 צעדים ===== */
try{variant('archive','drawers',function(box,done,g){
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','🗄️ זיכרון המגירות',box);
  el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4','ארון הקטלוג מדליק מגירות אחת אחרי השנייה. צפו בסדר, ואז פתחו את המגירות באותו הסדר בדיוק. טעות מתחילה את הרצף מחדש, והוא תמיד אותו רצף.',box);
  var st=el('div','text-align:center;font-size:16px;min-height:24px;margin-bottom:6px',null,box);
  var grid=el('div','display:grid;grid-template-columns:repeat(3,68px);gap:8px;justify-content:center;direction:ltr',null,box),bs=[],seq=[],pos=0,phase='show',i;
  for(i=0;i<5;i++){var v;do{v=rnd(9);}while(i&&v===seq[i-1]);seq.push(v);}
  function lit(k,on){bs[k].style.background=on?'rgba(255,210,90,.75)':'rgba(255,255,255,.1)';bs[k].textContent=on?'📂':'🗄️';}
  function play(){phase='show';pos=0;st.textContent='צפו בסדר...';var n;for(n=0;n<seq.length;n++)(function(n){
      g.later(function(){lit(seq[n],true);tone(300+seq[n]*55,300+seq[n]*55,.18,'triangle',.05);},500+n*750);
      g.later(function(){lit(seq[n],false);},500+n*750+450);})(n);
    g.later(function(){phase='input';st.textContent='עכשיו אתם: '+seq.length+' מגירות';},500+seq.length*750);}
  for(var k=0;k<9;k++)(function(k){var b=el('button',BTN+'font-size:26px;height:68px',null,grid);bs.push(b);b.textContent='🗄️';b.setAttribute('aria-label','מגירה '+(k+1));
    b.onclick=function(){if(g.won||g.dead||phase!=='input')return;lit(k,true);g.later(function(){lit(k,false);},180);tone(300+k*55,300+k*55,.12,'triangle',.05);
      if(k!==seq[pos]){sfx('bad');phase='show';st.textContent='טעות. מתחילים מההתחלה';g.later(play,900);return;}
      pos++;st.textContent='נכון: '+pos+' מתוך '+seq.length;
      if(pos===seq.length){g.won=true;st.textContent='🎉 כל המגירות נפתחו בסדר הנכון';sfx('ok');g.later(function(){g.dead=true;done('זכרתם את סדר המגירות בארכיון.');},400);}};})(k);
  play();
  g.solve=function(){phase='input';pos=0;seq.forEach(function(k){bs[k].onclick();});};
});}catch(e){ERR('drawers',e);}

/* ===== משחק 2: מילוי הדלק (מוסך). מחוג עולה ויורד, עוצרים אותו באזור הירוק, שלוש פעמים ברצף ===== */
try{variant('garage','fuelfill',function(box,done,g){
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','⛽ מילוי הדלק',box);
  el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4','המחוג מטייל על פני המד. לחצו "עצור" כשהוא בתוך האזור הירוק. צריך לפגוע שלוש פעמים ברצף, והאזור הולך ומצטמצם.',box);
  var st=el('div','text-align:center;font-size:16px;min-height:24px;margin-bottom:6px',null,box);
  var bar=el('div','position:relative;height:34px;width:270px;margin:0 auto 10px;border-radius:8px;background:rgba(255,255,255,.12);border:2px solid rgba(255,255,255,.3);direction:ltr',null,box);
  var zone=el('div','position:absolute;top:0;bottom:0;background:rgba(80,220,120,.6);border-radius:4px',null,bar);
  var nd=el('div','position:absolute;top:-4px;bottom:-4px;width:6px;margin-left:-3px;background:#ffd24a;border-radius:3px',null,bar);
  var x=0,dir=1,zc=.5,zw=.3,hits=0,speed=.022;
  function newZone(){zw=[.3,.22,.15][Math.min(hits,2)];zc=zw/2+.05+Math.random()*(.9-zw);zone.style.left=((zc-zw/2)*100)+'%';zone.style.width=(zw*100)+'%';}
  function draw(){nd.style.left=(x*100)+'%';}
  g.every(function(){if(g.won)return;x+=dir*(speed+hits*.006);if(x>=1){x=1;dir=-1;}if(x<=0){x=0;dir=1;}draw();},30);
  var sb=el('button',BTN+'display:block;margin:6px auto 0;padding:0 34px;font-size:20px','🛑 עצור',box);
  sb.onclick=function(){if(g.won||g.dead)return;
    if(Math.abs(x-zc)<=zw/2){hits++;sfx('pick');tone(500+hits*150,500+hits*150,.12,'triangle',.05);
      if(hits>=3){g.won=true;st.textContent='🎉 המיכל מלא בדיוק';sfx('ok');g.later(function(){g.dead=true;done('מילאתם את מיכל הדלק בדיוק.');},400);return;}
      st.textContent='פגיעה '+hits+' מתוך 3';newZone();}
    else{hits=0;sfx('bad');st.textContent='הדלק עלה על גדותיו. מתחילים מחדש';newZone();}};
  newZone();st.textContent='פגיעות: 0 מתוך 3';
  g.solve=function(){var n;for(n=0;n<3;n++){x=zc;sb.onclick();}};
});}catch(e){ERR('fuelfill',e);}

/* 1. סלון: ערימת מתנות חנוכה עם סרטים וניצוץ. לחיצה = המתנה העליונה קופצת ומתפזרים מטבעות שוקולד */
try{var gf=grp(GFX,0,GFZ,GFR),gtop,gt2=0,gcl=[0xd62f2f,0x2a7ad6,0x2e9c5a],rib=M(0xf2c14e,.4,.5);
  [[.46,.3,.46,0,0,0],[.34,.24,.34,.03,.3,.02],[.24,.2,.24,-.02,.54,0]].forEach(function(q,i){var b0=bx(gf,q[0],q[1],q[2],M(gcl[i],.7),q[3],q[4]+q[1]/2,q[5]);bx(gf,q[0]+.01,q[1]+.01,.05,rib,q[3],q[4]+q[1]/2,q[5]);bx(gf,.05,q[1]+.01,q[2]+.01,rib,q[3],q[4]+q[1]/2,q[5]);if(i===2)gtop=b0;});
  var bw=new T.Group();bw.position.set(-.02,.8,0);gf.add(bw);sp(bw,.06,.03,.03,rib,-.05,0,0).rotation.z=.4;sp(bw,.06,.03,.03,rib,.05,0,0).rotation.z=-.4;
  A.push(function(t){if(gt2>0){gt2=Math.max(0,gt2-.025);var h=Math.abs(Math.sin((1-gt2)*PI*3))*.12*gt2;gtop.position.y=.64+h;gtop.rotation.y=Math.sin(gt2*14)*.2*gt2;bw.position.y=.8+h;}});
  hit('h32_gifts',GFX,.5,GFZ,.5,function(){gt2=1;sfx('pick');for(var i=0;i<4;i++)(function(i){setTimeout(function(){tone(1000+i*220,1100+i*220,.08,'triangle',.04);},i*80);})(i);C.toast(['🎁 ערימת מתנות עם סרטים זהובים. המתנה העליונה קפצה, והיה בה רק דמי חנוכה מסוג שוקולד.','🎁 כל המתנות עטופות באדום, כחול וירוק. מישהו כאן לא מבין שהצבעים הם לא קוד.'][rnd(2)]);});
  reg('hall_gifts','hall');}catch(e){ERR('gifts',e);}

/* 2. מבוא המגדל: מנורת חנוכה תלויה על שרשרת, שמונה להבות מרצדות והשמש מתנדנדת בלחיצה */
try{var mg=grp(MGX,0,MGZ,0),mh=new T.Group(),mf=[],msw=0,mm=M(0xd4a017,.35,.8),mfm=new T.MeshStandardMaterial({color:0xffc83a,emissive:0xff9a00,emissiveIntensity:1.3,roughness:.5});
  mh.position.set(0,2.5,0);mg.add(mh);
  cy(mh,.01,.5,M(0x5a5a62,.5,.8),0,.25,0);
  cy(mh,.09,.05,mm,0,0,0);bx(mh,1.0,.04,.08,mm,0,-.05,0);bx(mh,.05,.14,.05,mm,0,-.1,0);
  for(var i4=0;i4<9;i4++){var xx=(i4-4)*.12,hh=i4===4?.12:0;cy(mh,.025,.05,mm,xx,-.02+hh,0);var fo=sp(mh,.022,.045,.022,mfm,xx,.05+hh,0);fo.userData.ph=i4*1.7;mf.push(fo);}
  A.push(function(t){if(!near(MGX,MGZ,10))return;msw=Math.max(0,msw-.008);mh.rotation.z=Math.sin(t*1.1)*.025+Math.sin(t*5)*msw*.12;for(var i=0;i<mf.length;i++){mf[i].scale.y=.045*(1+.3*Math.sin(t*11+mf[i].userData.ph));}});
  hit('h32_hangmenorah',MGX,2.5,MGZ,.9,function(){msw=1;sfx('pick');tone(660,660,.5,'sine',.05);setTimeout(function(){tone(880,880,.4,'sine',.04);},180);C.toast(['🕎 המנורה התנדנדה על השרשרת וכל הלהבות רקדו. השמש עומד בראש ומחכה.','🕎 שמונה נרות ושמש תלויים מהתקרה. מי הגיע עד שם עם הסולם?'][rnd(2)]);});
  reg('tower_hangmenorah','tower');}catch(e){ERR('hangmenorah',e);}

/* 3. מרפסת אדומים: שזלונג עם מגבת מקופלת ומשקפי שמש. לחיצה = תנוחת הרגעה */
try{var lc=grp(LCX,0,LCZ,LCR),lb,lmt=0;
  var fr=M(0xe8e4da,.7),tw=M(0xd62f2f,.9);
  bx(lc,.7,.04,1.4,fr,0,.28,.0);
  [[-.3,-.62],[.3,-.62],[-.3,.62],[.3,.62]].forEach(function(p){bx(lc,.05,.28,.05,M(0xb8b8c0,.4,.7),p[0],.14,p[1]);});
  lb=bx(lc,.7,.04,.5,fr,0,.5,-.58);lb.rotation.x=-.9;lb.position.set(0,.48,-.62);
  bx(lc,.5,.05,.4,tw,.0,.33,.35);bx(lc,.5,.052,.06,M(0xffffff,.9),0,.335,.35);
  var gl=bx(lc,.18,.03,.06,M(0x111111,.3),0,.36,.62);bx(lc,.06,.02,.02,M(0x111111,.3),-.1,.36,.62);
  A.push(function(t){if(lmt>0){lmt=Math.max(0,lmt-.02);lb.rotation.x=-.9+Math.sin(lmt*PI)*.3;}});
  hit('h32_lounger',LCX,.5,LCZ,.8,function(){lmt=1;sfx('pick');tone(260,200,.3,'sine',.05);C.toast(['🏖️ שזלונג עם מגבת אדומה ומשקפי שמש. הכיסא קורא "תשבו, מה כבר יכול לקרות".','🏖️ הגב של השזלונג ירד כמה מעלות. עדיין אין מי שמרשה להתרווח באמצע משחק.'][rnd(2)]);});
  reg('pool_r_lounger','pool_r');}catch(e){ERR('lounger',e);}

/* 4. חדר ההפקה: סרט פילם תלוי מהתקרה בלולאה מתנדנדת. לחיצה = הסרט מסתובב והמקרן מצפצף */
try{var fs=grp(FSX,0,FSZ,0),fh=new T.Group(),fsw=0,fk=M(0x15151a,.6),fw=M(0xf2f2f2,.8);
  fh.position.set(0,FSY,0);fs.add(fh);
  bx(fh,.012,.4,.01,M(0x555560,.5,.6),0,.3,0);
  bx(fh,.22,.9,.02,fk,0,-.2,0);
  for(var i5=0;i5<6;i5++){bx(fh,.14,.1,.025,i5%2?M(0x7ab8d8,.5):M(0xe0b060,.5),0,.2-i5*.15,.0);bx(fh,.02,.05,.03,fw,-.09,.2-i5*.15,0);bx(fh,.02,.05,.03,fw,.09,.2-i5*.15,0);}
  A.push(function(t){if(!near(FSX,FSZ,9))return;fsw=Math.max(0,fsw-.01);fh.rotation.y=Math.sin(t*.9)*.35+Math.sin(t*6)*fsw*.8;fh.rotation.z=Math.sin(t*.7)*.03;});
  hit('h32_filmstrip',FSX,FSY-.3,FSZ,.9,function(){fsw=1;sfx('pick');for(var i=0;i<6;i++)(function(i){setTimeout(function(){tone(1500,1500,.03,'square',.03);},i*90);})(i);C.toast(['🎞️ סרט פילם תלוי מהתקרה והסתובב. כל הפריימים זהים: במאי עם מגפון צועק על מישהו.','🎞️ פילם ישן שאף אחד לא יודע איך לחתוך. הוא נשאר תלוי ככה מאז העונה הראשונה.'][rnd(2)]);});
  reg('studio_filmstrip','studio');}catch(e){ERR('filmstrip',e);}
if(A.length)C.winAnim.push(function(t){for(var i=0;i<A.length;i++)A[i](t);});
});
