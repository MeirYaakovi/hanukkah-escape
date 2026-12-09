/* wing_r23_ground (ריצה 23): קומת הקרקע. 2 משחקי חדר (tower "פעמוני המגדל" סיימון, studio "סדר הסצנות"; מתחלפים עם הקיים, CASTLE.r23force כופה)
   + ארנב מתופף (hall), תיבת דואר (exit_b), פלמינגו מתנפח (pool_r), מיקרופון על מעמד (studio). בלי אורות חדשים, גאומטריות משותפות, אנימציה אחת. */
addWing('r23_ground',function(C){
var T=C.THREE,scene=C.scene,PI=Math.PI,MC={},A=[];
function F(id){(C.feats=C.feats||[]).push('r23:ground:'+id);C.feat=C.feat||{};}
function ERR(n,e){console.error('r23_ground '+n+': '+(e&&e.stack?e.stack:e));}
function M(h,r,m){var k=h+'_'+r+'_'+m;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0}));}
var UB=new T.BoxGeometry(1,1,1),US=new T.SphereGeometry(1,10,8),UC=new T.CylinderGeometry(1,1,1,12);
function bx(g,w,h,d,m,x,y,z){var o=new T.Mesh(UB,m);o.scale.set(w,h,d);o.position.set(x,y,z);g.add(o);return o;}
function sp(g,rx,ry,rz,m,x,y,z){var o=new T.Mesh(US,m);o.scale.set(rx,ry,rz);o.position.set(x,y,z);g.add(o);return o;}
function cy(g,rt,h,m,x,y,z){var o=new T.Mesh(UC,m);o.scale.set(rt,h,rt);o.position.set(x,y,z);g.add(o);return o;}
function grp(x,y,z,ry){var o=new T.Group();o.position.set(x,y,z);o.rotation.y=ry||0;o.userData.g14=1;scene.add(o);return o;}
var AC=null;
function tone(f0,f1,dur,type,vol){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(vol||.1,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+.02);}catch(e){}}
function hit(name,x,y,z,r,fn){C.items[name]=fn;C.mkHit(name,x,y,z,r);}
function reg(key,room){F(key);C.feat['ground_r23_'+key]=room;}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function rnd(n){return Math.floor(Math.random()*n);}
function sfx(k){try{C.sfx&&C.sfx(k);}catch(e){}}
var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.3);background:rgba(255,255,255,.1);color:#fff;font-size:20px;cursor:pointer;touch-action:manipulation;';
function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}

/* ===== משחקי חדר (מתחלפים 50/50 עם הקיים; C.r23force=true כופה את החדש) ===== */
var last={};
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],cur=null;
  var f=function(box,done){
    if(old&&!C.r23force&&Math.random()<.5){cur=old;return old(box,done);}
    var g={dead:false,won:false,timers:[]};
    if(last[id]){last[id].dead=true;last[id].timers.forEach(clearTimeout);}last[id]=g;cur=null;
    g.later=function(f2,ms){var t=setTimeout(function(){if(!g.dead&&box.isConnected)f2();},ms);g.timers.push(t);return t;};
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
    fn(box,g);};
  f.roomId=id;f.isR23=true;
  f.solveForTest=function(box){if(cur&&cur!==f&&cur.solveForTest){return cur.solveForTest(box);}var g=last[id];if(g&&g.solve)g.solve(box);};
  C.roomGames[id]=f;reg(key,id);
}
/* מגדל: פעמוני המגדל - סיימון. 4 פעמונים מצלצלים ברצף; חוזרים עליו (4 צלילים) */
variant('tower','tower_bells',function(box,g){
  head(box,'🔔 פעמוני המגדל','הפעמונים מצלצלים ברצף. חזרו על אותו הסדר בדיוק. טעות? הרצף יתנגן שוב.');
  var cols=['#e5484d','#3b82f6','#22c55e','#f5c518'],fr=[330,415,494,622],seq=[],i,pos=0,playing=true,cells=[];
  for(i=0;i<4;i++)seq.push(rnd(4));
  var st=el('div','text-align:center;font-size:16px;min-height:24px;margin-bottom:6px','👂 מקשיבים...',box);
  var grid=el('div','display:grid;grid-template-columns:repeat(2,84px);gap:12px;justify-content:center;direction:ltr',null,box);
  function flash(c,ms){var b=cells[c];b.style.filter='brightness(2.2)';b.style.transform='scale(1.08)';tone(fr[c],fr[c]*.98,.3,'triangle',.07);g.later(function(){b.style.filter='';b.style.transform='';},ms||300);}
  function play(){playing=true;pos=0;st.textContent='👂 מקשיבים...';seq.forEach(function(c,k){g.later(function(){flash(c,320);},500+k*650);});g.later(function(){playing=false;st.textContent='🔔 עכשיו אתם!';},500+seq.length*650);}
  for(i=0;i<4;i++)(function(c){var b=el('button',BTN+'width:84px;height:84px;font-size:34px;transition:filter .1s,transform .1s;background:'+cols[c]+';border-color:rgba(255,255,255,.6)','🔔',grid);b.setAttribute('aria-label','פעמון '+(c+1));cells.push(b);
    b.onclick=function(){if(g.won||playing)return;flash(c,200);if(c===seq[pos]){pos++;st.textContent='נכון: '+pos+' מתוך '+seq.length;if(pos>=seq.length){st.textContent='🎉 הפעמונים צלצלו נכון!';sfx('ok');g.later(function(){g.win('חזרתם על רצף הפעמונים והמגדל נפתח.');},450);}}else{sfx('bad');st.textContent='❌ טעות, מקשיבים שוב...';playing=true;g.later(play,900);}};})(i);
  play();
  g.solve=function(){playing=false;pos=0;seq.forEach(function(c){cells[c].click();});};
});
/* אולפן: סדר הסצנות - מסדרים 5 כרטיסי סצנה לפי סדר הגיוני של הכנת סופגניות */
variant('studio','studio_scenes',function(box,g){
  head(box,'🎬 סדר הסצנות','צוות ההפקה בלבל את תסריט סרט הסופגניות. לחצו על הסצנות לפי הסדר ההגיוני, מההתחלה ועד הסוף.');
  var order=['🥣 לשים בצק','🛋️ הבצק תופח ומתנפח','🔥 מטגנים בשמן חם','🍯 ממלאים בריבה','😋 אוכלים בהנאה'],ids=[0,1,2,3,4],btn=[],pos=0;
  for(var i=ids.length-1;i>0;i--){var j=rnd(i+1),t=ids[i];ids[i]=ids[j];ids[j]=t;}
  if(ids.join('')==='01234'){ids.reverse();}
  var st=el('div','text-align:center;font-size:16px;min-height:24px;margin-bottom:6px','סצנה ראשונה: ?',box);
  var col=el('div','display:flex;flex-direction:column;gap:8px;align-items:center',null,box);
  ids.forEach(function(k){var b=el('button',BTN+'width:240px;min-height:52px;font-size:18px',order[k],col);b.setAttribute('aria-label','סצנה: '+order[k]);btn[k]=b;
    b.onclick=function(){if(g.won||b.disabled)return;if(k===pos){b.disabled=true;b.style.background='#3a8a4a';b.textContent=(pos+1)+'. '+order[k];tone(400+pos*90,500+pos*90,.1,'triangle',.06);sfx('pick');pos++;st.textContent=pos<5?'סצנה הבאה: ?':'';
      if(pos>=5){st.textContent='🎉 "וחתוך!" התסריט מסודר';sfx('ok');g.later(function(){g.win('סידרתם את סצנות הסרט בסדר הנכון.');},400);}}
      else{sfx('bad');b.style.background='#8a2a2a';g.later(function(){if(!b.disabled)b.style.background='rgba(255,255,255,.1)';},350);st.textContent='❌ זו לא הסצנה הבאה';}};});
  g.solve=function(){for(var k=0;k<5;k++)btn[k].click();};
});

/* ===== חפצים ===== */
var anim={};
/* 1. סלון: ארנב צעצוע מתופף; לחיצה = תיפוף מהיר */
try{var bg=grp(-3.4,0,2.4,PI/4),armL,armR,bsp=0,fur=M(0xd8d2c8,.9),pk=M(0xf0a0b0,.8);
  cy(bg,.22,.3,M(0xb03030,.6),0,.15,0);cy(bg,.2,.04,M(0xe8e4d8,.5,.6),0,.31,0);
  bx(bg,.2,.22,.16,fur,0,.42,0);sp(bg,.1,.1,.09,fur,0,.62,0);
  [-.04,.04].forEach(function(x){bx(bg,.03,.2,.015,fur,x,.82,0);bx(bg,.014,.14,.01,pk,x,.82,.009);sp(bg,.012,.012,.012,M(0x111111,.4),x,.64,.085);});
  sp(bg,.02,.02,.02,pk,0,.6,.095);
  armL=new T.Group();armL.position.set(-.12,.5,.02);bg.add(armL);armR=new T.Group();armR.position.set(.12,.5,.02);bg.add(armR);
  [armL,armR].forEach(function(a){bx(a,.03,.03,.18,fur,0,0,.08);cy(a,.006,.2,M(0xc9a36a,.7),0,-.02,.17).rotation.x=PI/2;});
  anim.bunny=function(t){var s=bsp>0?(bsp-=.02,18):4;armL.rotation.x=Math.max(0,Math.sin(t*s))*.6;armR.rotation.x=Math.max(0,Math.sin(t*s+PI))*.6;};
  hit('h23_bunny',-3.4,.5,2.4,.8,function(){bsp=1;sfx('pick');for(var q=0;q<6;q++)(function(d){setTimeout(function(){tone(d%2?180:240,100,.07,'square',.05);},d*110);})(q);C.toast(['🥁 הארנב מתופף: "בום-טראח! כל חנוכה אני בהופעה!"','🐰 הארנב מבקש שקט, כי הוא חוזר על התוף לקראת הקונצרט.'][rnd(2)]);});
  reg('hall_bunny','hall');}catch(e){ERR('bunny',e);}
/* 2. יציאה כחולה: תיבת דואר עם דגלון; לחיצה = הדגלון עולה/יורד */
try{var mg=grp(10.2,0,-2.3,-PI/2),flag,fup=false;
  cy(mg,.03,1.0,M(0x4a3020,.8),0,.5,0);bx(mg,.3,.22,.45,M(0x2f5fb8,.5,.3),0,1.1,0);sp(mg,.15,.11,.225,M(0x2f5fb8,.5,.3),0,1.2,0).scale.y=.6;
  bx(mg,.24,.12,.02,M(0x111820,.6),0,1.08,.23);flag=new T.Group();flag.position.set(.17,1.12,.05);mg.add(flag);bx(flag,.02,.18,.02,M(0xe5484d,.6),0,.09,0);bx(flag,.02,.07,.1,M(0xe5484d,.6),0,.17,.04);
  flag.rotation.x=PI/2;
  hit('h23_mailbox',10.2,1.0,-2.3,.8,function(){fup=!fup;flag.rotation.x=fup?0:PI/2;sfx('pick');tone(fup?500:350,fup?800:250,.12,'square',.04);C.toast(fup?['📬 הדגלון עלה: "יש דואר!" (זה רק פרסומת לסופגניות.)','📬 נמצא מכתב: "לכל המתייוונים: הפרשה נדחתה."'][rnd(2)]:'📪 הדגלון ירד. אין דואר חדש, רק זבוב.');});
  reg('exit_b_mailbox','exit_b');}catch(e){ERR('mailbox',e);}
/* 3. מרפסת בריכה אדומה: פלמינגו מתנפח צף על המים (מתנדנד) */
try{var fg=grp(-9.2,0,-4.8,.5),fb,pinkM=M(0xff7ab0,.5),fy=.22,fk=0;
  fb=new T.Group();fg.add(fb);
  var rg=new T.Mesh(new T.TorusGeometry(.5,.14,8,14),pinkM);rg.rotation.x=PI/2;rg.position.y=.15;fb.add(rg);
  cy(fb,.05,.55,pinkM,.48,.5,0).rotation.z=-.12;sp(fb,.09,.07,.07,pinkM,.45,.82,0);bx(fb,.12,.035,.05,M(0x222222,.6),.55,.8,0);bx(fb,.1,.035,.04,M(0xffd27a,.6),.58,.82,0);
  sp(fb,.012,.012,.012,M(0x111111,.4),.5,.85,.055);
  anim.flam=function(t){fb.position.y=Math.sin(t*1.3)*.025;fb.rotation.z=Math.sin(t*.9)*.05+(fk>0?(fk-=.02,Math.sin(fk*24)*.2*fk):0);};
  hit('h23_flamingo',-9.2,.5,-4.8,.9,function(){fk=1;sfx('pick');tone(700,300,.18,'sine',.05);C.toast(['🦩 פלמינגו מתנפח: "פססס..." (הוא מתלונן שהוא לא מדבר, רק נושף.)','🦩 הפלמינגו מנופף בצוואר. מישהו ניפח אותו יותר מדי.'][rnd(2)]);});
  reg('pool_r_flamingo','pool_r');}catch(e){ERR('flamingo',e);}
/* 4. הפקה: מיקרופון על מעמד עם פילטר; לחיצה = "בדיקה, אחת שתיים" */
try{var mc=grp(-2.9,0,5.4,PI/5),mm=M(0x1c1c20,.5,.4);
  cy(mc,.12,.03,mm,0,.015,0);cy(mc,.012,1.5,M(0x888890,.3,.8),0,.78,0);bx(mc,.02,.02,.3,M(0x888890,.3,.8),0,1.52,.1);
  sp(mc,.04,.06,.04,M(0x2a2a30,.4,.5),0,1.5,.26);
  var pf=new T.Mesh(new T.TorusGeometry(.07,.006,6,14),M(0x111111,.5));pf.position.set(0,1.5,.34);mc.add(pf);
  hit('h23_mic',-2.9,1.4,5.4,.8,function(){sfx('pick');for(var q=0;q<3;q++)(function(d){setTimeout(function(){tone(260+d*60,260+d*60,.1,'sine',.05);},d*180);})(q);C.toast(['🎤 "בדיקה, אחת שתיים..." המיקרופון מסנן את המילה "סופגנייה".','🎤 קול מהרמקולים: "חנוכה שמח, ושקט על הסט!"'][rnd(2)]);});
  reg('studio_mic','studio');}catch(e){ERR('mic',e);}

var AL=Object.keys(anim).map(function(k){return anim[k];});
if(AL.length)C.winAnim.push(function(t){for(var i=0;i<AL.length;i++)AL[i](t);});
});
