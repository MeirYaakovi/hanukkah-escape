/* wing_r22_ground (ריצה 15): קומת הקרקע. משחק חדר חדש "גפרורי הסביבונים" (garage, ניים; מתחלף 50/50 עם הקיים, CASTLE.r22force כופה)
   + גליל סרט (studio), תנין מתנפח (pool_r), יונה על ספסל (exit_r). בלי אורות, גאומטריות משותפות, אנימציה זולה. */
addWing('r22_ground',function(C){
var T=C.THREE,scene=C.scene,PI=Math.PI,MC={},A=[];
function ERR(n,e){console.error('r22_ground '+n+': '+(e&&e.stack?e.stack:e));}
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
function reg(key,room){C.feat=C.feat||{};C.feats=C.feats||[];C.feat['ground_r22_'+key]=room;C.feats.push('r22:ground-'+key);}
var R={};['hall','studio','garage','archive','tower','pool_r','pool_b','exit_r','exit_b'].forEach(function(i){R[i]=C.ridx(i);});

var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.3);background:rgba(255,255,255,.1);color:#fff;font-size:20px;cursor:pointer;touch-action:manipulation;';
/* ===== משחק: גפרורי הסביבונים (מוסך). 13 סביבונים, כל תור לוקחים 1-3, מי שלוקח את האחרון מנצח ===== */
try{(function(){var id='garage',old=C.roomGames&&C.roomGames[id],cur=null,last=null;
  var f=function(box,done){
    if(old&&!C.r22force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;if(last){last.dead=true;last.timers.forEach(clearTimeout);}
    var g={dead:false,won:false,timers:[]};last=g;
    g.later=function(f2,ms){var t=setTimeout(function(){if(!g.dead&&box.isConnected)f2();},ms);g.timers.push(t);return t;};
    box.textContent='';box.style.direction='rtl';
    el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','🌀 גפרורי הסביבונים',box);
    el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4','על המדף 13 סביבונים. כל תור לוקחים 1, 2 או 3, וגם המוסכניק לוקח. מי שלוקח את הסביבון האחרון מנצח. אתם מתחילים.',box);
    var n=13,st=el('div','text-align:center;font-size:16px;min-height:24px;margin-bottom:6px',null,box),row=el('div','text-align:center;font-size:22px;line-height:1.5;min-height:66px;direction:ltr',null,box),bs=[],k;
    var bar=el('div','display:flex;gap:10px;justify-content:center;margin-top:6px',null,box);
    function paint(){var s='';for(var j=0;j<n;j++)s+='🌀';row.textContent=s||'—';}
    function reset(){n=13;paint();st.textContent='נשארו 13. כמה לוקחים?';}
    for(k=1;k<=3;k++)(function(t){var b=el('button',BTN+'padding:0 14px',''+t,bar);b.setAttribute('aria-label','קחו '+t);bs.push(b);
      b.onclick=function(){if(g.won||g.dead||t>n)return;sfx('pick');tone(500+t*80,500+t*80,.08,'triangle',.05);n-=t;paint();
        if(n===0){g.won=true;st.textContent='🎉 לקחתם את האחרון!';sfx('ok');g.later(function(){g.dead=true;done('ניצחתם את המוסכניק במשחק הסביבונים.');},350);return;}
        var c=n<=3?n:1+rnd(3);n-=c;paint();
        if(n===0){st.textContent='😅 המוסכניק לקח את האחרון. מתחילים מחדש';sfx('bad');g.later(reset,1100);}else st.textContent='המוסכניק לקח '+c+'. נשארו '+n+'.';};})(k);
    reset();
    g.solve=function(){for(var i=0;i<40&&!g.won&&n>0;i++){var r=n%4||1;bs[r-1].onclick();}};
  };
  f.roomId=id;f.isR22=true;
  f.solveForTest=function(box){if(cur&&cur!==f&&cur.solveForTest){return cur.solveForTest(box);}if(last&&last.solve)last.solve(box);};
  C.roomGames[id]=f;reg('garage_spingame',id);})();}catch(e){ERR('spingame',e);}

/* 1. הפקה: גליל סרט על חצובה, מסתובב לאט; לחיצה מסובבת מהר */
try{var s0=R.studio,rg=grp(-3.0,0,9.7,PI/2),rl=[],spd=.5,fm=M(0x1c1c20,.6,.3);
  [-.28,.28].forEach(function(x){cy(rg,.025,1.2,M(0x333338,.5,.5),x,.6,0);});cy(rg,.025,1.2,M(0x333338,.5,.5),0,.6,-.28);
  bx(rg,.7,.05,.5,M(0x333338,.5,.5),0,1.2,0);
  [-.17,.17].forEach(function(x,i){var r=new T.Group();r.position.set(x,1.45,0);rg.add(r);var d=cy(r,.17,.04,fm,0,0,0);d.rotation.x=PI/2;
    for(var q=0;q<5;q++){var a=q*PI*2/5;var h=new T.Mesh(new T.CircleGeometry(.04,8),M(0xc9a64a,.4,.6));h.position.set(Math.cos(a)*.09,Math.sin(a)*.09,.025);r.add(h);}
    rl.push(r);});
  A.push(function(t){for(var i=0;i<2;i++)rl[i].rotation.z-=spd*.016*(i?-1:1);if(spd>.5)spd-=.05;});
  hit('r22_reel',-3.0,1.4,9.7,.8,function(){spd=7;sfx('pick');tone(200,900,.35,'sawtooth',.04);C.toast(['🎞️ הגלילים מסתובבים: "אקשן!" והסרט נגמר אחרי שנייה.','🎞️ מישהו שכח קלטת של סרטי חנוכה משנות השבעים.'][rnd(2)]);});
  reg('studio_reel','studio');}catch(e){ERR('reel',e);}
/* 2. בריכה אדומה: תנין מתנפח צף בבריכה, מתנדנד; לחיצה = הוא נלחץ ומתנפח חזרה */
try{var p0=R.pool_r,fg=grp(-6.6,.25,-9.9,.5),fb,gr=M(0x3fae5a,.6),gr2=M(0xf2f2d8,.6),bob=0;
  fb=new T.Group();fg.add(fb);
  fg.scale.setScalar(.55);sp(fb,.7,.11,.2,gr,0,.12,0);sp(fb,.28,.08,.13,gr,.85,.12,0);sp(fb,.2,.07,.12,gr,-.8,.1,0);
  [.9,.82].forEach(function(x){sp(fb,.04,.04,.04,gr2,x,.2,.07);sp(fb,.04,.04,.04,gr2,x,.2,-.07);});
  [-.4,.3].forEach(function(x){sp(fb,.1,.05,.08,gr,x,.1,.24);sp(fb,.1,.05,.08,gr,x,.1,-.24);});
  A.push(function(t){fb.position.y=Math.sin(t*1.6)*.025+bob;fb.rotation.z=Math.sin(t*1.1)*.05;fb.rotation.x=Math.sin(t*.9)*.03;if(bob>0)bob-=.01;});
  hit('r22_flamingo',-6.5,.3,-9.9,.9,function(){bob=.25;sfx('pick');tone(180,90,.2,'sine',.06);C.toast(['🐊 התנין המתנפח נאנח באוויר ומתיישב בחזרה.','🐊 "פססס..." התנין מאבד קצת אוויר ומתעקש שהוא טורף אמיתי.'][rnd(2)]);});
  reg('pool_r_flamingo','pool_r');}catch(e){ERR('croc',e);}
/* 3. יציאה אדומה: יונה על ספסל, לחיצה = היא מעופפת ומתיישבת בחזרה */
try{var e0=R.exit_r,bg=grp(-9.6,0,-2.45,0),pg=new T.Group(),fly=0,wl,wr;
  bx(bg,1.3,.06,.4,M(0x6b4423,.8),0,.45,0);bx(bg,1.3,.4,.05,M(0x6b4423,.8),0,.7,-.18);[-.55,.55].forEach(function(x){bx(bg,.06,.45,.36,M(0x333338,.5,.4),x,.22,0);});
  pg.position.set(.3,.5,0);bg.add(pg);var gy=M(0x9aa0aa,.9);
  sp(pg,.11,.09,.17,gy,0,.09,0);sp(pg,.06,.06,.06,gy,0,.2,.14);bx(pg,.02,.02,.05,M(0xf0b040,.6),0,.2,.2);
  wl=bx(pg,.14,.02,.2,M(0x7e848f,.9),.1,.12,0);wr=bx(pg,.14,.02,.2,M(0x7e848f,.9),-.1,.12,0);
  A.push(function(t){if(fly>0){fly-=.02;var p=1-fly;pg.position.y=.5+Math.sin(p*PI)*.9;pg.position.z=Math.sin(p*PI)*.4;wl.rotation.z=Math.sin(t*40)*.7;wr.rotation.z=-Math.sin(t*40)*.7;}else{pg.position.y=.5;pg.position.z=0;wl.rotation.z=wr.rotation.z=0;pg.rotation.y=Math.sin(t*.8)*.15;}});
  hit('r22_pigeon',-9.3,.7,-2.45,.8,function(){if(fly>0)return;fly=1;sfx('pick');tone(600,1200,.1,'triangle',.04);setTimeout(function(){tone(700,1000,.1,'triangle',.04);},120);C.toast(['🕊️ היונה ממריאה בבהלה, עושה סיבוב ושבה לספסל.','🕊️ "ג\'ו-ג\'ו!" היונה מתלוננת שאין פירורים.'][rnd(2)]);});
  reg('exit_r_pigeon','exit_r');}catch(e){ERR('pigeon',e);}
if(A.length)C.winAnim.push(function(t){for(var i=0;i<A.length;i++)A[i](t);});
});
