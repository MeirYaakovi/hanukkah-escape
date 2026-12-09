addWing('r9_floor2', function(C){
  /* ריצה 9: קומה שנייה. שני משחקי חדר חדשים וחמישה חפצים. */
  var T=C.THREE,Y0=3.6,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feats=C.feats||[];
  function F(s){C.feats.push('r9:floor2:'+s);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  var grp=new T.Group();grp.visible=false;scene.add(grp);var on=false,hits=[];
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,Y0+y,z);g.rotation.y=ry||0;grp.add(g);return g;}
  /* מעקב מצלמה: הכל גלוי ופעיל רק כשהשחקן בקומה השנייה */
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){var o=cam.position.y>4&&cam.position.y<7.5;if(o!==on){on=o;grp.visible=o;hits.forEach(function(h){h.visible=o;});}};
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  function ihit(it,x,y,z,r){var h;C.atY(Y0,function(){h=C.mkHit(it,x,y,z,r);});h.material.visible=false;hits.push(h);h.visible=false;return h;}
  function item(key,x,y,z,r,msgs,fn){C.items[key]=function(){say(key,msgs);C.sfx('pick');if(fn)fn();};ihit(key,x,y,z,r);}
  function blip(a,b,d){try{if(typeof tone==='function'){tone(a,d||.12,'sine',.05,0);tone(b,d||.12,'sine',.04,.08);}}catch(e){}}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
  var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';
  function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
  function variant(id,slug,fn){var old=C.roomGames[id],last=null,cur=null;
    var nf=function(box,done){var g={dead:false,won:false};last&&(last.dead=true);last=g;
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
      if(old&&!C.r9force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    nf.isR9=true;C.roomGames[id]=nf;F('game-'+slug);}
  var anims=[];C.winAnim.push(function(t){if(!on)return;for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* סדנת התפירה: מידת הבד. לבחור פיסות בד שסכום אורכן בדיוק כמו המידה */
  variant('f2_work','fabric',function(box,g){
    head(box,'📏 מידת הבד','הלקוחה הזמינה בד באורך מדויק. בחרו כמה פיסות בד, כך שסכום האורכים שלהן יהיה בדיוק המידה הנדרשת.');
    var L=[],pick=[],i;while(L.length<7)L.push(2+Math.floor(Math.random()*9));
    var plant=shuf([0,1,2,3,4,5,6]).slice(0,3),target=0;plant.forEach(function(k){target+=L[k];});
    var sel={},cnt=0;
    var info=el('div','text-align:center;font-size:22px;margin:6px 0;color:#ffd9a0;direction:ltr;min-height:30px',null,box);
    var row=el('div','display:flex;flex-wrap:wrap;gap:8px;justify-content:center;direction:ltr',null,box),bt=[];
    function sum(){var s=0;for(var k=0;k<7;k++)if(sel[k])s+=L[k];return s;}
    function draw(){info.textContent='מידה: '+target+'   נבחר: '+sum();bt.forEach(function(b,k){b.style.background=sel[k]?'rgba(255,200,60,.4)':'rgba(255,255,255,.1)';});}
    function chk(){if(sum()===target)setTimeout(function(){g.win('המידה מדויקת. המספריים חתכו בלי טעות.');},250);}
    L.forEach(function(v,k){var b=el('button',BTN+'width:64px;height:64px;font-size:22px',v+'📏',row);bt.push(b);b.onclick=function(){if(g.dead)return;sel[k]=!sel[k];C.sfx('pick');draw();chk();};});
    draw();
    g.solve=function(){sel={};plant.forEach(function(k){sel[k]=true;});draw();setTimeout(function(){if(!g.won&&sum()===target)g.win('המידה מדויקת.');},0);};
  });
  /* אמבטיה: כמה מגבות? ניחוש מספר עם רמזים, 7 ניסיונות */
  variant('f2_bath','towels',function(box,g){
    head(box,'🛁 כמה מגבות?','בארון יש בין 1 ל-100 מגבות. נחשו את המספר, ואנחנו נגיד אם יש יותר או פחות. יש 7 ניסיונות לפני שסבתא סופרת מחדש.');
    var n=1+Math.floor(Math.random()*100),tries=0,lo=1,hi=100;
    var info=el('div','text-align:center;font-size:16px;min-height:44px;color:#bfe3ff;margin:6px 0;line-height:1.4',null,box);
    var val=el('div','text-align:center;font-size:30px;color:#ffe9b0;direction:ltr',null,box);
    var sl=el('input','width:90%;margin:6px 5%;height:48px',null,box);sl.type='range';sl.min=1;sl.max=100;sl.value=50;
    var go=el('button',BTN+'width:100%;font-size:18px','נחשו',box);
    function show(){val.textContent=sl.value;}sl.oninput=show;show();
    function guess(v){if(g.dead)return;tries++;
      if(v===n){g.win('נכון! בארון '+n+' מגבות.');return;}
      if(v<n)lo=Math.max(lo,v+1);else hi=Math.min(hi,v-1);
      C.sfx('bad');
      if(tries>=7){info.textContent='סבתא ספרה מחדש. מתחילים שוב.';n=1+Math.floor(Math.random()*100);tries=0;lo=1;hi=100;return;}
      info.textContent=(v<n?'יותר מ-'+v:'פחות מ-'+v)+'. ניסיון '+tries+' מתוך 7.';}
    go.onclick=function(){guess(+sl.value);};
    g.solve=function(){var guard=0;while(!g.dead&&guard++<20){tries=Math.min(tries,5);guess(Math.floor((lo+hi)/2));}};
  });

  /* ===== חפצים ===== */
  /* חדר המוזיקה: מעמד תווים עם דף שמתהפך */
  try{var h1=gp(10.7,0,-27.4,-PI/2),pg=null,pa=0;
    ad(h1,gC,sm(0x2a2a2e,.4,.7),.02,.5,.02,0,.55,0);
    [[0,0,.2],[PI*2/3,0,.2],[-PI*2/3,0,.2]].forEach(function(p){var l=ad(h1,gB,sm(0x2a2a2e,.4,.7),.015,.6,.015,Math.sin(p[0])*.1,.28,Math.cos(p[0])*.1);l.rotation.set(Math.cos(p[0])*.18,0,-Math.sin(p[0])*.18);});
    var ds=ad(h1,gB,sm(0x2a2a2e,.5,.5),.5,.32,.02,0,1.2,0);ds.rotation.x=-.18;
    var sh=C.canvasTex(128,96,function(x,w,hh){x.fillStyle='#f6efd8';x.fillRect(0,0,w,hh);x.strokeStyle='#333';x.lineWidth=1;for(var s=0;s<4;s++)for(var l=0;l<5;l++){x.beginPath();x.moveTo(6,12+s*22+l*3);x.lineTo(w-6,12+s*22+l*3);x.stroke();}x.fillStyle='#222';for(var q=0;q<14;q++){x.beginPath();x.arc(14+q*8,14+((q*7)%4)*22+((q*3)%5)*3,2.2,0,6.3);x.fill();}});
    var shm=new T.MeshBasicMaterial({map:sh});
    var sp=new T.Mesh(new T.PlaneGeometry(.44,.28),shm);sp.position.set(0,1.2,.014);sp.rotation.x=-.18;h1.add(sp);
    pg=ad(h1,gB,sm(0xf6efd8,.8),.2,.28,.004,.12,1.2,.02);pg.visible=false;pg.rotation.x=-.18;
    anims.push(function(t){if(pa>0){pa=Math.max(0,pa-.02);pg.visible=true;pg.position.x=.12-(1-pa)*.14;pg.rotation.y=(1-pa)*PI*.9;if(pa===0)pg.visible=false;}});
    item('r9stand',10.5,1.1,-27.4,.6,['מעמד תווים 🎼. על הדף תווים קטנים שנראים כמו נקודות.','הדף התהפך. בעמוד הבא רשום "פורטה" עם כתב ידו של סבא.','המעמד כבר גבוה מדי לילדים. אבל הם מנגנים בעמידה בכל זאת.'],function(){pa=1;blip(520,700,.1);});
    F('stand');}catch(e){}
  /* חדר השינה: מתלה כובעים עם כובע מתנדנד */
  try{var h2=gp(-4.1,0,-21.1,0),hat=new T.Group(),ha=0;
    ad(h2,gC,sm(0x4a2c18,.7),.02,1.7,.02,0,.85,0);ad(h2,gC,sm(0x4a2c18,.7),.18,.03,.18,0,.02,0);
    for(var k=0;k<4;k++){var a=k*PI/2+.7,b=ad(h2,gB,sm(0x4a2c18,.7),.015,.015,.14,Math.sin(a)*.06,1.62+(k%2)*.08,Math.cos(a)*.06);b.rotation.y=a;}
    hat.position.set(0,1.76,0);h2.add(hat);
    ad(hat,gC,sm(0x1c1c20,.7),.13,.1,.13,0,.05,0);ad(hat,gC,sm(0x1c1c20,.7),.2,.012,.2,0,0,0);ad(hat,gC,sm(0xb02838,.6),.135,.02,.135,0,.025,0);
    var sc=ad(h2,gB,sm(0x2a5a9a,.8),.04,.5,.02,.08,1.35,0);sc.rotation.z=.05;
    anims.push(function(t){ha=Math.max(0,ha-.01);hat.rotation.z=ha>0?Math.sin(ha*30)*.5*ha:0;hat.rotation.x=ha>0?Math.cos(ha*26)*.3*ha:0;});
    item('r9hats',-4.1,1.5,-21.1,.6,['מתלה כובעים 🎩. הכובע של סבא הוא היחיד שעדיין יושב ישר.','הכובע התנדנד ונפל כמעט. מעיל ואפודה מחכים בצד.','הצעיף הכחול תלוי כאן מאז החורף שעבר. אף אחד לא מעז לגעת.'],function(){ha=1;blip(300,260,.15);});
    F('hatstand');}catch(e){}
  /* ספרייה: ערימת ספרים מתנדנדת */
  try{var h3=gp(6.6,0,-24.4,.3),bs=[],bu=0;
    var cl=[0x7a2a2a,0x2a4a7a,0x3a6a3a,0x8a6a2a,0x5a2a6a,0x2a6a6a];
    for(var q=0;q<6;q++){var bk=ad(h3,gB,sm(cl[q],.8),.34-q*.02,.07,.24-q*.01,0,.04+q*.075,0);bk.rotation.y=(q%3-1)*.15;bk.userData.y=bk.position.y;bk.userData.r=bk.rotation.y;bs.push(bk);}
    ad(h3,gB,sm(0xe8d8a0,.9),.3,.01,.2,0,.04+6*.075,0);
    anims.push(function(t){bu=Math.max(0,bu-.012);for(var i=0;i<6;i++){var o=bs[i];o.position.x=bu>0?Math.sin(bu*22+i)*.06*bu*(i/5):0;o.rotation.y=o.userData.r+(bu>0?Math.sin(bu*18+i*1.3)*.25*bu:0);}});
    item('r9stack',6.6,.3,-24.4,.5,['ערימת ספרים 📚. הספר העליון נראה יציב. בערך.','הערימה התנדנדה ולא נפלה. ספרן ותיק היה מחזיק אותה.','שישה ספרים: מהמקרא ועד לחוברת נגינה. סדר לא ברור, אבל יש בו הגיון.'],function(){bu=1.2;blip(240,200,.2);});
    F('bookstack');}catch(e){}
  /* חדר המשחקים: קובייה גדולה שמתגלגלת */
  try{var h4=gp(8.0,0,-32.2,.4),dc=new T.Group(),dr=0,dv=0;dc.position.set(0,.2,0);h4.add(dc);
    var dm=sm(0xf4f0e6,.4);ad(dc,gB,dm,.4,.4,.4,0,0,0);
    var pm=sm(0x181818,.5);
    function dot(x,y,z){ad(dc,gS,pm,.035,.035,.035,x,y,z);}
    dot(0,.205,0);dot(0,-.205,-.09);dot(0,-.205,.09);dot(.205,.1,.1);dot(.205,-.1,-.1);dot(.205,0,0);dot(-.205,.09,.09);dot(-.205,-.09,-.09);dot(-.205,.09,-.09);dot(-.205,-.09,.09);
    anims.push(function(t){if(dr>0){dr=Math.max(0,dr-.016);var u=dr;dc.rotation.x+=u*.4;dc.rotation.z+=u*.3;dc.position.y=.2+Math.abs(Math.sin(u*10))*.25*u;if(dr===0){dc.rotation.set(0,0,0);dc.position.y=.2;}}});
    item('r9dice',8.0,.4,-32.2,.6,['קובייה גדולה 🎲 על רצפת חדר המשחקים. היא נראית קלה, אבל כבדה.','יצא שש. מזל טוב, אבל המשחק עדיין לא נגמר.','הקובייה נחתה על "שלוש". זה מספר מצוין למזל.'],function(){dr=1.3;blip(300,500,.08);try{tone(200,.06,'square',.04,.15);tone(240,.06,'square',.04,.3);}catch(e){}});
    F('bigdice');}catch(e){}
  /* מרפסת: פנס רוח תלוי עם נר מהבהב */
  try{var h5=gp(-11.45,0,-31.2,PI/2),ln=new T.Group(),lw=0,fm=new T.MeshBasicMaterial({color:0xffc060,transparent:true,opacity:.95});
    ad(h5,gB,sm(0x2a2a2e,.5,.6),.03,.03,.5,0,2.5,.24);ad(h5,gB,sm(0x2a2a2e,.5,.6),.04,.04,.04,0,2.5,0);
    ln.position.set(0,2.5,.5);h5.add(ln);
    ad(ln,gC,sm(0x2a2a2e,.5,.6),.003,.18,.003,0,-.1,0);
    ad(ln,gC,sm(0x2a2a2e,.5,.6),.1,.02,.1,0,-.2,0);ad(ln,gC,sm(0x2a2a2e,.5,.6),.1,.02,.1,0,-.52,0);
    [[.08,.08],[-.08,.08],[.08,-.08],[-.08,-.08]].forEach(function(p){ad(ln,gC,sm(0x2a2a2e,.5,.6),.007,.16,.007,p[0],-.36,p[1]);});
    ad(ln,gC,sm(0xf0e0b0,.6),.03,.07,.03,0,-.45,0);
    var fl=ad(ln,gS,fm,.025,.045,.025,0,-.36,0);
    var gl=ad(ln,gC,new T.MeshBasicMaterial({color:0xffd890,transparent:true,opacity:.18,depthWrite:false}),.085,.3,.085,0,-.36,0);
    anims.push(function(t){lw=Math.max(0,lw-.008);ln.rotation.z=Math.sin(t*1.3)*.05+Math.sin(t*9)*.18*lw;fl.scale.y=.045*(1+.25*Math.sin(t*14+Math.sin(t*5)));fm.opacity=.85+.12*Math.sin(t*11);});
    item('r9lantern',-11.1,2.0,-31.7,.6,['פנס רוח 🏮 על המרפסת. נר קטן בוער בו גם כשמנשבת רוח.','הפנס התנדנד והלהבה רקדה. עדיין דולק!','הפנס מאיר את הדרך לשכנים. אולי גם לכוכבים.'],function(){lw=1.3;blip(700,500,.12);});
    F('lantern');}catch(e){}
});
