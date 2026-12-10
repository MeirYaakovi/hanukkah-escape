/* wing_r40_ground: קומת הקרקע. שני משחקי חדר חדשים (מתחלפים 50/50 עם הקיימים, CASTLE.r40force כופה):
   "פעמוני המגדל" (tower, זיכרון רצף) ו"סדרו את הסצנות" (studio, סידור סיפור),
   ועוד ארבעה פריטים: ינשוף בארכיון, פעמון במגדל, שרשרת פנסים במרפסת האדומה וחתול ישן על צמיגים במוסך.
   בלי אורות, גאומטריות משותפות, האנימציות רצות רק כשהחדר קרוב. */
addWing('r40_ground',function(C){
var T=C.THREE,scene=C.scene,PI=Math.PI,MC={},A=[];
function ERR(n,e){console.error('r40_ground '+n+': '+(e&&e.stack?e.stack:e));}
function M(h,r,m){var k=h+'_'+r+'_'+m;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0}));}
var UB=new T.BoxGeometry(1,1,1),US=new T.SphereGeometry(1,10,8),UC=new T.CylinderGeometry(1,1,1,12);
function bx(g,w,h,d,m,x,y,z){var o=new T.Mesh(UB,m);o.scale.set(w,h,d);o.position.set(x,y,z);g.add(o);return o;}
function sp(g,rx,ry,rz,m,x,y,z){var o=new T.Mesh(US,m);o.scale.set(rx,ry,rz);o.position.set(x,y,z);g.add(o);return o;}
function cy(g,rt,h,m,x,y,z){var o=new T.Mesh(UC,m);o.scale.set(rt,h,rt);o.position.set(x,y,z);g.add(o);return o;}
function grp(x,y,z,ry){var o=new T.Group();o.position.set(x,y,z);o.rotation.y=ry||0;o.userData.r40=1;scene.add(o);return o;}
var AC=null;
function tone(f0,f1,dur,type,vol){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(vol||.1,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+.05);}catch(e){}}
function hit(name,x,y,z,r,fn){C.items[name]=fn;C.mkHit(name,x,y,z,r);}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function sfx(k){try{C.sfx&&C.sfx(k);}catch(e){}}
function rnd(n){return Math.floor(Math.random()*n);}
function reg(key,room){C.feat=C.feat||{};C.feats=C.feats||[];C.feat['ground_r40_'+key]=room;C.feats.push('r40:ground-'+key);}
function near(x,z,r){try{var p=C.camera||camera;return Math.abs(p.position.x-x)<r&&Math.abs(p.position.z-z)<r;}catch(e){return true;}}
var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.3);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';

/* מעטפת משותפת: משחק חדש שמתחלף 50/50 עם הקיים */
function variant(id,key,build,solveFn){
  C.r40games=C.r40games||{};var old=C.roomGames&&C.roomGames[id],cur=null,last=null;
  var f=function(box,done){
    if(old&&!C.r40force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;if(last){last.dead=true;last.timers.forEach(clearTimeout);last.ints.forEach(clearInterval);}
    var g={dead:false,won:false,timers:[],ints:[]};last=g;
    g.later=function(f2,ms){var t=setTimeout(function(){if(!g.dead&&box.isConnected)f2();},ms);g.timers.push(t);return t;};
    g.every=function(f2,ms){var t=setInterval(function(){if(g.dead||!box.isConnected){clearInterval(t);return;}f2();},ms);g.ints.push(t);return t;};
    box.textContent='';box.style.direction='rtl';
    build(box,done,g);
  };
  f.roomId=id;f.isR40=true;
  f.solveForTest=function(box){if(cur&&cur!==f&&cur.solveForTest){return cur.solveForTest(box);}if(last&&last.solve)last.solve(box);};
  C.roomGames[id]=f;C.r40games[id]=f;reg('game_'+key,id);
}




/* ===== משחק 1: פעמוני המגדל (tower). זיכרון רצף של 5 פעמונים ===== */
try{variant('tower','bells',function(box,done,g){
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','🔔 פעמוני המגדל',box);
  el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4','ארבעה פעמונים מצלצלים ברצף. הקשיבו וצפו, ואז צלצלו אותם באותו הסדר. הרצף ארוך בכל סבב, עד חמישה פעמונים.',box);
  var st=el('div','text-align:center;font-size:16px;min-height:24px;margin-bottom:6px',null,box);
  var row=el('div','display:flex;gap:8px;justify-content:center;direction:ltr',null,box),bs=[],seq=[],pos=0,len=2,phase='wait',cols=['#e8b030','#c0392b','#2a7ad6','#3aa05a'],fr=[392,330,262,494],i;
  for(i=0;i<5;i++)seq.push(rnd(4));
  function lit(k,on){bs[k].style.background=on?cols[k]:'rgba(255,255,255,.1)';if(on)tone(fr[k],fr[k],.25,'sine',.07);}
  function play(){phase='wait';pos=0;st.textContent='מקשיבים...';var n;
    for(n=0;n<len;n++)(function(n){g.later(function(){lit(seq[n],1);},700+n*650);g.later(function(){lit(seq[n],0);},700+n*650+400);})(n);
    g.later(function(){phase='in';st.textContent='תורכם: '+len+' פעמונים';},700+len*650);}
  function press(k){if(g.won||g.dead||phase!=='in')return;lit(k,1);g.later(function(){lit(k,0);},220);
    if(k!==seq[pos]){phase='wait';sfx('bad');st.textContent='טעות. שומעים שוב';g.later(play,1100);return;}
    pos++;if(pos<len)return;
    if(len>=5){g.won=true;phase='wait';st.textContent='🎉 צלצלתם את כל הרצף';sfx('ok');g.later(function(){g.dead=true;done('צלצלתם את פעמוני המגדל בסדר הנכון.');},600);return;}
    len++;phase='wait';st.textContent='נכון!';g.later(play,900);}
  for(i=0;i<4;i++)(function(k){var b=el('button',BTN+'width:64px;height:76px;font-size:30px',null,row);b.textContent='🔔';b.setAttribute('aria-label','פעמון '+(k+1));bs.push(b);b.onclick=function(){press(k);};})(i);
  play();
  g.solve=function(){var n;len=5;for(n=0;n<5&&!g.won;n++){phase='in';pos=n;press(seq[n]);}};
});}catch(e){ERR('bells',e);}

/* ===== משחק 2: סדרו את הסצנות (studio). לוחצים על חמש סצנות לפי סדר הסיפור ===== */
try{variant('studio','scenes',function(box,done,g){
  var SETS=[['🌱','🌿','🌻','🍂','🌰'],['🥚','🐣','🐥','🐔','🍗'],['🧈','🥣','🍩','🔥','😋'],['🌑','🌒','🌓','🌔','🌕'],['🧵','🧶','🧦','👣','🕳️']],S=SETS[rnd(3)>1?rnd(4):rnd(4)];
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','🎬 סדרו את הסצנות',box);
  el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4','חמש סצנות מהסרט התבלבלו. לחצו עליהן לפי סדר הסיפור, מההתחלה ועד הסוף. טעות מאפסת את הסדר.',box);
  var st=el('div','text-align:center;font-size:16px;min-height:24px;margin-bottom:6px',null,box);
  var row=el('div','display:flex;gap:6px;justify-content:center;direction:ltr',null,box),bs=[],ord=[0,1,2,3,4],pos=0,i;
  do{ord.sort(function(){return Math.random()-.5;});}while(ord.every(function(v,j){return v===j;}));
  function draw(){st.textContent='סצנה '+(pos+1)+' מתוך 5';}
  function press(j){if(g.won||g.dead)return;var v=ord[j];
    if(v!==pos){sfx('bad');pos=0;bs.forEach(function(b){b.style.opacity=1;b.disabled=false;});st.textContent='הסדר שגוי, מתחילים מההתחלה';g.later(draw,900);return;}
    bs[j].style.opacity=.3;bs[j].disabled=true;tone(300+pos*90,300+pos*90,.1,'triangle',.05);pos++;
    if(pos>=5){g.won=true;st.textContent='🎉 הסרט סודר';sfx('ok');g.later(function(){g.dead=true;done('סידרתם את סצנות הסרט.');},500);}else draw();}
  for(i=0;i<5;i++)(function(j){var b=el('button',BTN+'width:54px;height:66px;font-size:28px',null,row);b.textContent=S[ord[j]];b.setAttribute('aria-label','סצנה '+(j+1));bs.push(b);b.onclick=function(){press(j);};})(i);
  draw();
  g.solve=function(){var n,j;for(n=0;n<5&&!g.won;n++){j=ord.indexOf(n);press(j);}};
});}catch(e){ERR('scenes',e);}

/* 1. ארכיון: ינשוף על מוט עץ, מסובב ראש ומנפנף בלחיצה */
var gk=M(0x2a2a30,.5,.6);
var OWX=-11.7,OWZ=5.6;
try{var ow=grp(OWX,0,OWZ,PI/2),owh,owb,owt=0,wd=M(0x6b4a2b,.9);
  cy(ow,.03,1.2,wd,0,.6,0);cy(ow,.2,.04,wd,0,.02,0);bx(ow,.04,.04,.4,wd,0,1.22,0);
  owb=new T.Group();owb.position.set(0,1.4,0);ow.add(owb);
  sp(owb,.13,.19,.11,M(0x8a6a4a,.95),0,0,0);sp(owb,.09,.12,.02,M(0xd8c8a8,.9),0,-.03,.09);
  var wl=sp(owb,.05,.13,.03,M(0x6a4e32,.95),-.13,-.02,0),wr=sp(owb,.05,.13,.03,M(0x6a4e32,.95),.13,-.02,0);
  owh=new T.Group();owh.position.set(0,.2,0);owb.add(owh);sp(owh,.1,.09,.09,M(0x8a6a4a,.95),0,0,0);
  var ey=M(0xffd24a,.4),bk=M(0x222222,.5);sp(owh,.03,.03,.01,ey,-.04,.01,.085);sp(owh,.03,.03,.01,ey,.04,.01,.085);sp(owh,.01,.01,.01,bk,-.04,.01,.095);sp(owh,.01,.01,.01,bk,.04,.01,.095);sp(owh,.015,.025,.012,M(0xe0a030,.6),0,-.02,.095);
  A.push(function(t){if(!near(OWX,OWZ,9))return;owt=Math.max(0,owt-.012);owh.rotation.y=Math.sin(t*.5)*1.1;var f=Math.sin(t*16)*owt*.7;wl.rotation.z=f;wr.rotation.z=-f;owb.position.y=1.4+Math.abs(Math.sin(t*12))*owt*.05;});
  hit('h40_owl',OWX,1.5,OWZ,.7,function(){owt=1;sfx('pick');tone(320,260,.3,'sine',.06);setTimeout(function(){tone(300,240,.35,'sine',.06);},350);C.toast(['🦉 ינשוף חכם על מוט. הוא מסובב את הראש ואומר "הו הו", אבל לא מגלה כלום.','🦉 הינשוף ניפנף בכנפיים והתיישב שוב. בארכיון הזה הוא רואה הכול ושותק.'][rnd(2)]);});
  reg('archive_owl','archive');}catch(e){ERR('owl',e);}

/* 2. מבוא המגדל: פעמון נחושת תלוי בקשת, מתנדנד בלחיצה */
var BLX=3.45,BLZ=-6.3,BLY=.5;
try{var bl=grp(BLX,0,BLZ,0),blb,blt=0,cp=M(0xb87333,.4,.7);
  bx(bl,.06,.5,.2,wd,0,1.9+BLY,0);bx(bl,.55,.05,.05,gk,-.28,2.1+BLY,0);bx(bl,.04,.3,.04,gk,-.3,1.95+BLY,0).rotation.z=-.7;
  blb=new T.Group();blb.position.set(-.5,2.08+BLY,0);bl.add(blb);
  cy(blb,.015,.1,gk,0,-.05,0);var cone=new T.Mesh(new T.CylinderGeometry(.06,.17,.26,12),cp);cone.position.y=-.23;blb.add(cone);sp(blb,.03,.03,.03,gk,0,-.4,0);
  A.push(function(t){if(!near(BLX,BLZ,9))return;blt=Math.max(0,blt-.008);blb.rotation.z=Math.sin(t*5)*blt*.5;});
  hit("h40_bell",BLX-.5,1.8+BLY,BLZ,.7,function(){blt=1;sfx('pick');tone(660,650,.7,'sine',.07);setTimeout(function(){tone(990,980,.5,'sine',.04);},40);C.toast(['🔔 פעמון נחושת תלוי על זרוע ברזל בקיר. הצלצול מהדהד במגדל.','🔔 דינג דונג. הפעמון מצלצל, ואיפשהו בטירה מישהו כנראה קפץ.'][rnd(2)]);});
  reg('tower_bell','tower');}catch(e){ERR('bell',e);}

/* 3. מרפסת אדומים: שרשרת פנסים צבעוניים מהבהבים מעל הפינה */
var LSX=-10.4,LSZ=-12.8;
try{var ls=grp(LSX,0,LSZ,0),lm=[0xff4a4a,0xffd24a,0x4aff8a,0x4aa8ff].map(function(c){return new T.MeshBasicMaterial({color:c});}),lt=0,lb=[],k6;
  for(k6=0;k6<8;k6++){var bb=sp(ls,.07,.1,.07,lm[k6%4],-1.4+k6*.4,2.6-Math.sin(k6/7*PI)*.35,0);lb.push(bb);}
  bx(ls,3.0,.012,.012,gk,0,2.62,0).scale.y=.012;
  A.push(function(t){if(!near(LSX,LSZ,9))return;lt=Math.max(0,lt-.01);var sp2=lt>0?14:3,ph=Math.floor(t*sp2)%4,i;for(i=0;i<8;i++)lb[i].scale.setScalar((i%4===ph?1.25:.8)*.1);});
  hit('h40_lights',LSX,2.4,LSZ,.9,function(){lt=1;sfx('pick');tone(500,1000,.2,'triangle',.05);C.toast(['💡 שרשרת פנסים צבעוניים. הם מהבהבים מהר כמו בדיסקו, ואז נרגעים.','💡 הפנסים רוקדים לרגע. מרפסת הבריכה בלי מוזיקה, אבל עם אווירה.'][rnd(2)]);});
  reg('pool_r_lights','pool_r');}catch(e){ERR('lights',e);}

/* 4. מוסך: חתול ישן על ערימת צמיגים, נושם ופוקח עין בלחיצה */
var CTX=11.7,CTZ=9.6;
try{var ct=grp(CTX,0,CTZ,-PI/2),ctb,ctt=0,tr=M(0x1c1c1f,.95);
  [0,.2,.4].forEach(function(y,i){var tt=new T.Mesh(new T.TorusGeometry(.32,.1,6,14),tr);tt.rotation.x=PI/2;tt.position.y=.1+y;ct.add(tt);});
  ctb=new T.Group();ctb.position.set(0,.55,0);ct.add(ctb);var fr2=M(0xe08a3a,.9);
  sp(ctb,.2,.1,.13,fr2,0,0,0);sp(ctb,.07,.07,.07,fr2,.2,.02,0);sp(ctb,.02,.04,.015,fr2,.22,.09,.04);sp(ctb,.02,.04,.015,fr2,.22,.09,-.04);
  var tail=bx(ctb,.22,.03,.03,fr2,-.28,0,0);tail.rotation.z=.4;
  A.push(function(t){if(!near(CTX,CTZ,9))return;ctt=Math.max(0,ctt-.012);var s=1+Math.sin(t*1.8)*.04*(1+ctt*2);ctb.scale.set(1,s,1);tail.rotation.y=Math.sin(t*(1.2+ctt*6))*.5;});
  hit('h40_cat',CTX,.7,CTZ,.7,function(){ctt=1;sfx('pick');tone(700,500,.2,'sine',.04);setTimeout(function(){tone(400,420,.3,'sawtooth',.02);},220);C.toast(['🐈 חתול כתום ישן על ערימת צמיגים. הוא מגרגר וממשיך לישון.','🐈 החתול פקח עין אחת, בדק אתכם והחליט שאתם לא מעניינים.'][rnd(2)]);});
  reg('garage_cat','garage');}catch(e){ERR('cat',e);}
if(A.length)C.winAnim.push(function(t){for(var i=0;i<A.length;i++)A[i](t);});
});
