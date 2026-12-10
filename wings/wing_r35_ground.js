/* wing_r35_ground: קומת הקרקע. שלושה משחקי חדר חדשים (מתחלפים 50/50 עם הקיימים, CASTLE.r35force כופה):
   "מגדל החנוכיות" (hall, מגדלי האנוי), "כוס ההפתעה" (pool_r, מעקב אחרי כדור מתחת לכוסות),
   "מטבעות הגלט" (exit_b, הפיכת שכנים) + תוכי בכלוב (exit_r), ברווז גומי באגן (pool_b),
   מיקרופון עם גלי קול (studio), מגדלור חירום מסתובב (garage).
   בלי אורות, גאומטריות משותפות, האנימציות רצות רק כשהחדר קרוב. */
addWing('r35_ground',function(C){
var T=C.THREE,scene=C.scene,PI=Math.PI,MC={},A=[];
function ERR(n,e){console.error('r35_ground '+n+': '+(e&&e.stack?e.stack:e));}
function M(h,r,m){var k=h+'_'+r+'_'+m;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0}));}
var UB=new T.BoxGeometry(1,1,1),US=new T.SphereGeometry(1,10,8),UC=new T.CylinderGeometry(1,1,1,12);
function bx(g,w,h,d,m,x,y,z){var o=new T.Mesh(UB,m);o.scale.set(w,h,d);o.position.set(x,y,z);g.add(o);return o;}
function sp(g,rx,ry,rz,m,x,y,z){var o=new T.Mesh(US,m);o.scale.set(rx,ry,rz);o.position.set(x,y,z);g.add(o);return o;}
function cy(g,rt,h,m,x,y,z){var o=new T.Mesh(UC,m);o.scale.set(rt,h,rt);o.position.set(x,y,z);g.add(o);return o;}
function grp(x,y,z,ry){var o=new T.Group();o.position.set(x,y,z);o.rotation.y=ry||0;o.userData.r35=1;scene.add(o);return o;}
var AC=null;
function tone(f0,f1,dur,type,vol){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(vol||.1,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+.05);}catch(e){}}
function hit(name,x,y,z,r,fn){C.items[name]=fn;C.mkHit(name,x,y,z,r);}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function sfx(k){try{C.sfx&&C.sfx(k);}catch(e){}}
function rnd(n){return Math.floor(Math.random()*n);}
function reg(key,room){C.feat=C.feat||{};C.feats=C.feats||[];C.feat['ground_r35_'+key]=room;C.feats.push('r35:ground-'+key);}
function near(x,z,r){try{var p=C.camera||camera;return Math.abs(p.position.x-x)<r&&Math.abs(p.position.z-z)<r;}catch(e){return true;}}
var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.3);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';

/* מעטפת משותפת: משחק חדש שמתחלף 50/50 עם הקיים */
function variant(id,key,build,solveFn){
  var old=C.roomGames&&C.roomGames[id],cur=null,last=null;
  var f=function(box,done){
    if(old&&!C.r35force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;if(last){last.dead=true;last.timers.forEach(clearTimeout);last.ints.forEach(clearInterval);}
    var g={dead:false,won:false,timers:[],ints:[]};last=g;
    g.later=function(f2,ms){var t=setTimeout(function(){if(!g.dead&&box.isConnected)f2();},ms);g.timers.push(t);return t;};
    g.every=function(f2,ms){var t=setInterval(function(){if(g.dead||!box.isConnected){clearInterval(t);return;}f2();},ms);g.ints.push(t);return t;};
    box.textContent='';box.style.direction='rtl';
    build(box,done,g);
  };
  f.roomId=id;f.isR33=true;
  f.solveForTest=function(box){if(cur&&cur!==f&&cur.solveForTest){return cur.solveForTest(box);}if(last&&last.solve)last.solve(box);};
  C.roomGames[id]=f;reg('game_'+key,id);
}

var PKX=-10.1,PKZ=-2.3,DKX=8.5,DKZ=-13.5,MIX=1.4,MIZ=6.0,BCX=11.0,BCZ=6.3;

/* ===== משחק 1: מגדל החנוכיות (סלון). מגדלי האנוי עם שלוש חנוכיות, 7 מהלכים ===== */
try{variant('hall','hanoi',function(box,done,g){
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','🕎 מגדל החנוכיות',box);
  el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4','העבירו את שלוש החנוכיות מהעמוד הימני לעמוד השמאלי. מזיזים חנוכייה אחת בכל פעם, ואסור להניח גדולה על קטנה. לוחצים על עמוד מקור ואז על עמוד יעד.',box);
  var st=el('div','text-align:center;font-size:16px;min-height:24px;margin-bottom:6px',null,box);
  var row=el('div','display:flex;gap:10px;justify-content:center;direction:ltr',null,box),pegs=[[3,2,1],[],[]],ps=[],sel=-1,moves=0;
  function draw(){ps.forEach(function(b,i){b.textContent='';b.style.background=i===sel?'rgba(255,210,90,.3)':'rgba(255,255,255,.08)';
    for(var k=pegs[i].length-1;k>=0;k--){var d=pegs[i][k];el('div','height:20px;margin:2px auto;border-radius:6px;background:'+['','#e8b030','#e07a3a','#c0392b'][d]+';width:'+(d*22+16)+'px',null,b);}});
    st.textContent='מהלכים: '+moves;}
  function click(i){if(g.won||g.dead)return;
    if(sel<0){if(pegs[i].length){sel=i;sfx('pick');}draw();return;}
    if(sel===i){sel=-1;draw();return;}
    var d=pegs[sel][pegs[sel].length-1],t=pegs[i][pegs[i].length-1];
    if(t&&t<d){sfx('bad');st.textContent='אי אפשר להניח גדולה על קטנה';sel=-1;g.later(draw,700);return;}
    pegs[sel].pop();pegs[i].push(d);sel=-1;moves++;tone(400+d*100,400+d*100,.1,'triangle',.05);draw();
    if(pegs[1].length===3){g.won=true;st.textContent='🎉 המגדל עבר בשלמותו ב-'+moves+' מהלכים';sfx('ok');g.later(function(){g.dead=true;done('העברתם את מגדל החנוכיות.');},500);}}
  [1,2,0].forEach(function(i){var b=el('button',BTN+'width:96px;height:120px;display:flex;flex-direction:column-reverse;justify-content:flex-start;padding:4px 0;position:relative',null,row);ps[i]=b;b.setAttribute('aria-label','עמוד '+(i+1));b.onclick=function(){click(i);};});
  /* פריסה: pegs[0] הוא העמוד הימני (מקור) ו-pegs[1] השמאלי (יעד): ps[1],ps[2],ps[0] משמאל לימין */
  draw();
  g.solve=function(){function mv(n,a,b,c){if(!n)return;mv(n-1,a,c,b);sel=-1;click(a);click(b);mv(n-1,c,b,a);}mv(3,0,1,2);};
});}catch(e){ERR('hanoi',e);}

/* ===== משחק 2: כוס ההפתעה (מרפסת אדומים). כדור מתחת לאחת משלוש כוסות, מערבבים, מנחשים. שלושה סבבים ===== */
try{variant('pool_r','cups',function(box,done,g){
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','🥤 כוס ההפתעה',box);
  el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4','הכדור מוסתר מתחת לכוס. עקבו אחריה בזמן שהכוסות מתחלפות, ואז לחצו על הכוס שמסתירה אותו. צריך לנחש נכון שלוש פעמים ברצף, וכל סבב מהיר יותר.',box);
  var st=el('div','text-align:center;font-size:16px;min-height:24px;margin-bottom:6px',null,box);
  var stage=el('div','position:relative;height:84px;width:270px;margin:0 auto;direction:ltr',null,box),cups=[],slot=[0,1,2],ball=0,phase='wait',wins=0;
  function place(){cups.forEach(function(c,i){c.style.left=(slot[i]*90)+'px';});}
  var k;for(k=0;k<3;k++)(function(k){var c=el('button',BTN+'position:absolute;top:10px;width:70px;height:64px;font-size:34px;transition:left .22s',null,stage);c.textContent='🥤';c.setAttribute('aria-label','כוס '+(k+1));cups.push(c);
    c.onclick=function(){if(g.won||g.dead||phase!=='pick')return;phase='wait';
      c.textContent=k===ball?'🟡':'🥤';
      if(k===ball){wins++;sfx('pick');if(wins>=3){g.won=true;st.textContent='🎉 מצאתם את הכדור שלוש פעמים';sfx('ok');g.later(function(){g.dead=true;done('עקבתם אחרי הכדור מתחת לכוסות.');},500);return;}
        st.textContent='נכון! סבב '+(wins+1)+' מתוך 3';g.later(round,900);}
      else{wins=0;sfx('bad');st.textContent='לא הכוס הנכונה. מתחילים מחדש';g.later(round,1100);}};})(k);
  place();
  function round(){cups.forEach(function(c){c.textContent='🥤';});phase='wait';ball=rnd(3);cups[ball].textContent='🟡';st.textContent='זוכרים איפה הכדור...';
    g.later(function(){cups[ball].textContent='🥤';st.textContent='מערבבים...';var n=5+wins*2,sp=420-wins*90,i;
      for(i=0;i<n;i++)(function(i){g.later(function(){var a=rnd(3),b;do{b=rnd(3);}while(b===a);var t=slot[a];slot[a]=slot[b];slot[b]=t;place();tone(300+i*30,260,.08,'sine',.04);},i*sp);})(i);
      g.later(function(){phase='pick';st.textContent='איפה הכדור? סבב '+(wins+1)+' מתוך 3';},n*sp+250);},1200);}
  round();
  g.solve=function(){phase='pick';wins=0;var n;for(n=0;n<3;n++){phase='pick';cups[ball].onclick();if(g.won)break;ball=rnd(3);}};
});}catch(e){ERR('cups',e);}

/* ===== משחק 3: מטבעות הגלט (יציאת כחולים). שישה מטבעות, לחיצה הופכת אותו ואת שכניו, כולם צריכים להיות על "ראש" ===== */
try{variant('exit_b','geltflip',function(box,done,g){
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','🪙 מטבעות הגלט',box);
  el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4','לחיצה על מטבע הופכת אותו ואת השכנים משני צדדיו. הפכו את כל ששת המטבעות לצד הזהב.',box);
  var st=el('div','text-align:center;font-size:16px;min-height:24px;margin-bottom:6px',null,box);
  var row=el('div','display:flex;gap:6px;justify-content:center;direction:ltr',null,box),c=[0,0,0,0,0,0],bs=[],pre=[],moves=0,i;
  function draw(){bs.forEach(function(b,i){b.textContent=c[i]?'⚫':'🪙';b.style.background=c[i]?'rgba(0,0,0,.45)':'rgba(255,210,90,.3)';});st.textContent='מהלכים: '+moves;}
  function flip(i){[i-1,i,i+1].forEach(function(j){if(j>=0&&j<6)c[j]^=1;});}
  do{c=[0,0,0,0,0,0];pre=[];var idx=[0,1,2,3,4,5].sort(function(){return Math.random()-.5;}).slice(0,3+rnd(2));idx.forEach(function(j){flip(j);pre.push(j);});}while(c.every(function(v){return !v;}));
  function press(i){if(g.won||g.dead)return;flip(i);moves++;tone(600+i*60,600+i*60,.08,'triangle',.05);draw();
    if(c.every(function(v){return !v;})){g.won=true;st.textContent='🎉 כל המטבעות הוזהבו';sfx('ok');g.later(function(){g.dead=true;done('הפכתם את כל מטבעות הגלט.');},500);}}
  for(i=0;i<6;i++)(function(i){var b=el('button',BTN+'min-width:0;flex:1 1 0;max-width:46px;height:60px;font-size:26px',null,row);bs.push(b);b.setAttribute('aria-label','מטבע '+(i+1));b.onclick=function(){press(i);};})(i);
  draw();
  g.solve=function(){pre.forEach(function(j){press(j);});};
});}catch(e){ERR('geltflip',e);}

/* 1. יציאת אדומים: תוכי בכלוב על מעמד, מטה ראש ומתנדנד בלחיצה */
try{var pk=grp(PKX,0,PKZ,PI/2),pkh,pkb,pkt=0,gm=M(0xb8b8c0,.4,.7);
  cy(pk,.04,1.0,gm,0,.5,0);cy(pk,.22,.04,gm,0,.02,0);
  bx(pk,.5,.04,.5,gm,0,1.0,0);
  [[-.24,-.24],[.24,-.24],[-.24,.24],[.24,.24]].forEach(function(p){bx(pk,.015,.45,.015,gm,p[0],1.25,p[1]);});
  bx(pk,.5,.02,.5,gm,0,1.48,0);bx(pk,.015,.015,.5,gm,0,1.04,0);bx(pk,.5,.015,.015,gm,0,1.15,0);
  pkb=new T.Group();pkb.position.set(0,1.18,0);pk.add(pkb);
  sp(pkb,.1,.14,.09,M(0xd62f2f,.7),0,0,0);sp(pkb,.025,.1,.03,M(0x2a7ad6,.7),0,-.14,-.07).rotation.x=.4;
  pkh=new T.Group();pkh.position.set(0,.14,0);pkb.add(pkh);sp(pkh,.07,.07,.07,M(0xe0b02e,.7),0,.03,0);sp(pkh,.025,.03,.03,M(0x222222,.5),0,.02,.07);
  A.push(function(t){if(!near(PKX,PKZ,9))return;pkt=Math.max(0,pkt-.012);pkh.rotation.z=Math.sin(t*1.7)*.18+Math.sin(t*14)*pkt*.3;pkh.rotation.y=Math.sin(t*.8)*.3;pkb.position.y=1.18+Math.abs(Math.sin(t*9))*pkt*.06;});
  hit('h35_parrot',PKX,1.2,PKZ,.7,function(){pkt=1;sfx('pick');tone(900,1300,.12,'square',.04);setTimeout(function(){tone(1200,800,.15,'square',.04);},150);C.toast(['🦜 התוכי מטה ראש ואומר "יש יציאה, יש יציאה". הוא חוזר על זה כבר שעה.','🦜 תוכי אדום בכלוב מעוך. הוא מתעקש שהוא ראה מי לקח את המפתח, אבל לא מסכים לפרט.'][rnd(2)]);});
  reg('exit_r_parrot','exit_r');}catch(e){ERR('parrot',e);}

/* 2. מרפסת כחולים: ברווז גומי צף באגן, מתנדנד ומטפטף בלחיצה */
try{var dk=grp(DKX,0,DKZ,0),dkd,dkr,dkt=0,wm=new T.MeshStandardMaterial({color:0x4aa8e0,roughness:.2,transparent:true,opacity:.75});
  cy(dk,.5,.3,M(0xe8e4da,.6),0,.15,0);cy(dk,.43,.02,wm,0,.29,0);
  dkr=new T.Mesh(new T.RingGeometry(.9,1,16),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.5,side:T.DoubleSide}));dkr.rotation.x=-PI/2;dkr.position.y=.31;dkr.scale.setScalar(.01);dk.add(dkr);
  dkd=new T.Group();dkd.position.set(0,.34,0);dk.add(dkd);var yl=M(0xffd02e,.5);
  sp(dkd,.14,.1,.11,yl,0,0,0);sp(dkd,.08,.08,.08,yl,.1,.12,0);bx(dkd,.07,.025,.05,M(0xf08a1c,.5),.19,.11,0);sp(dkd,.012,.012,.012,M(0x111111,.5),.14,.15,.06);
  A.push(function(t){if(!near(DKX,DKZ,9))return;dkt=Math.max(0,dkt-.015);dkd.position.y=.34+Math.sin(t*2)*.012+Math.abs(Math.sin(t*8))*dkt*.08;dkd.rotation.z=Math.sin(t*1.4)*.05+Math.sin(t*10)*dkt*.2;var s=dkt>0?1.4-dkt*1.3:0.01;dkr.scale.setScalar(Math.max(.01,s*.45));dkr.material.opacity=dkt*.5;});
  hit('h35_duck',DKX,.5,DKZ,.6,function(){dkt=1;sfx('pick');tone(700,500,.08,'square',.05);setTimeout(function(){tone(760,540,.08,'square',.05);},110);C.toast(['🦆 ברווז גומי צהוב באגן. "קווק" חורק, בדיוק כמו שחשבתם.','🦆 הברווז התנדנד והמים רטטו. אין לו שום מידע על החידה, אבל הוא מאוד סימפטי.'][rnd(2)]);});
  reg('pool_b_duck','pool_b');}catch(e){ERR('duck',e);}

/* 3. חדר ההפקה: מיקרופון בום תלוי מהתקרה עם גלי קול פועמים, בלחיצה הגלים גדלים */
try{var mc=grp(MIX,0,MIZ,0),mrg=[],mct=0,mrm=new T.MeshBasicMaterial({color:0xffd24a,transparent:true,opacity:.5,side:T.DoubleSide}),gk=M(0x2a2a30,.5,.6),mh=new T.Group();
  mh.position.set(0,2.2,0);mc.add(mh);
  cy(mh,.008,.35,gk,0,.45,0);cy(mh,.03,.1,gk,0,.2,0);
  var mfz=sp(mh,.07,.1,.07,M(0x8a8a90,.95),0,.05,0);mfz.scale.y=.1;
  cy(mh,.03,.2,M(0x6a6a70,.9),0,0,0).rotation.z=PI/2;
  var rg=new T.RingGeometry(.9,1,14);
  for(var i6=0;i6<3;i6++){var r6=new T.Mesh(rg,mrm);r6.position.set(0,-.2,0);r6.rotation.x=-PI/2;r6.userData.ph=i6/3;mh.add(r6);mrg.push(r6);}
  A.push(function(t){if(!near(MIX,MIZ,9))return;mct=Math.max(0,mct-.01);mh.rotation.z=Math.sin(t*.9)*.04;for(var i=0;i<3;i++){var p=(t*.5*(1+mct)+mrg[i].userData.ph)%1;mrg[i].scale.setScalar(.04+p*(.25+mct*.2));mrg[i].position.y=-.12-p*.12;}mrm.opacity=.35+mct*.3;});
  hit('h35_mic',MIX,2.2,MIZ,.7,function(){mct=1;sfx('pick');for(var i=0;i<3;i++)(function(i){setTimeout(function(){tone(440+i*220,440+i*220,.12,'sine',.05);},i*110);})(i);C.toast(['🎤 מיקרופון בום תלוי מהתקרה. "בדיקה, אחת, שתיים, שלוש". עדיין אף אחד לא ענה.','🎤 הגלים התרחבו מהמיקרופון. הוא נשמע טוב, אבל הוא לא מקליט כלום.'][rnd(2)]);});
  reg('studio_mic','studio');}catch(e){ERR('mic',e);}

/* 4. מוסך: מגדלור חירום כתום תלוי מהתקרה, קרן מסתובבת. בלחיצה מסתובב מהר */
try{var bc=grp(BCX,0,BCZ,0),bcb,bct=0,bm=new T.MeshStandardMaterial({color:0xff9a00,emissive:0xff6a00,emissiveIntensity:1.2,roughness:.4,transparent:true,opacity:.9});
  cy(bc,.015,.5,M(0x4a4a52,.5,.6),0,2.75,0);cy(bc,.12,.06,gk,0,2.45,0);
  sp(bc,.1,.1,.1,bm,0,2.35,0);
  bcb=new T.Group();bcb.position.set(0,2.35,0);bc.add(bcb);bx(bcb,.5,.03,.07,bm,.3,0,0);
  A.push(function(t){if(!near(BCX,BCZ,9))return;bct=Math.max(0,bct-.008);bcb.rotation.y=t*(2+bct*8);bm.emissiveIntensity=.9+.5*Math.sin(t*6);});
  hit('h35_beacon',BCX,2.3,BCZ,.7,function(){bct=1;sfx('pick');tone(500,900,.25,'sawtooth',.04);setTimeout(function(){tone(900,500,.25,'sawtooth',.04);},260);C.toast(['🚨 מגדלור חירום כתום תלוי מהתקרה. הקרן עושה סיבובים, ואף אחד לא יודע על מה האזעקה.','🚨 הנורה הכתומה מסתובבת מהר. המוסך נראה בדיוק כמו תמיד, אז כנראה אזעקת שווא.'][rnd(2)]);});
  reg('garage_beacon','garage');}catch(e){ERR('beacon',e);}
if(A.length)C.winAnim.push(function(t){for(var i=0;i<A.length;i++)A[i](t);});
});
