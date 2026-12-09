addWing('r21_ground', function(C){
  /* ריצה 21: קומת הקרקע. שלושה משחקי חדר חדשים, חפצים ויצורים חדשים וכמה תיקוני חפיפה. בלי אורות ובלי צללים. */
  var T=C.THREE,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feats=C.feats||[];C.items=C.items||{};
  function F(s){C.feats.push('r21:ground:'+s);}
  var mix=C.r8mix||function(id,f){var old=C.roomGames[id];if(!old){C.roomGames[id]=f;return;}var cur=null;
    var w=function(box,done){if(C.r8force||Math.random()<.5){cur=f;return f(box,done);}cur=old;return old(box,done);};
    w.roomId=id;w.solveForTest=function(box){var c=cur||f;if(c.solveForTest)return c.solveForTest(box);};C.roomGames[id]=w;};
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,12),gS=new T.SphereGeometry(1,10,8);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry||0;scene.add(g);return g;}
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  function item(key,x,y,z,r,msgs,fn){C.items[key]=function(){say(key,msgs);C.sfx('pick');if(fn)fn();};var h=C.mkHit(key,x,y,z,r);if(h&&h.material)h.material.visible=false;}
  function blip(a,b,d){try{if(typeof tone==='function'){tone(a,d||.12,'sine',.05,0);tone(b,d||.12,'sine',.04,.08);}}catch(e){}}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function $(i){return document.getElementById(i);}
  var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:20px;cursor:pointer;touch-action:manipulation;';
  function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
  function def(id,slug,fn){var last=null;
    var f=function(box,done){var g={dead:false,won:false};last&&(last.dead=true);last=g;
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};fn(box,g);};
    f.roomId=id;f.solveForTest=function(box){if(last&&last.solve)last.solve(box);};mix(id,f);F('game-'+slug);}
  var anims=[],fr=0,R={};['tower','exit_b','hall','studio','garage','archive','exit_r','pool_r','pool_b'].forEach(function(i){try{R[i]=C.ridx(i);}catch(e){}});
  C.winAnim.push(function(t){fr++;if(fr&1)return;for(var i=0;i<anims.length;i++)anims[i](t);});


  /* ===== משחקים ===== */
  /* סלון: כיבוי/הדלקת נרות. לחיצה מחליפה נר ואת שכניו, צריך שכל תשעת הנרות יידלקו */
  def('hall','hall_candles',function(box,g){
    head(box,'🕯️ נרות הסלון','לחיצה על נר מחליפה אותו ואת שכניו (למעלה, למטה, ימין ושמאל): דלוק נהיה כבוי ולהפך. הדליקו את כל תשעת הנרות.');
    var S=[1,1,1,1,1,1,1,1,1],hist=[],i,n=3+Math.floor(Math.random()*4);
    function flip(c){var x=c%3,y=(c/3)|0;[[0,0],[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){var a=x+d[0],b=y+d[1];if(a>=0&&a<3&&b>=0&&b<3)S[b*3+a]^=1;});}
    for(i=0;i<n;i++){var c=Math.floor(Math.random()*9);hist.push(c);flip(c);}
    if(S.indexOf(0)<0){hist.push(4);flip(4);}
    var grid=el('div','display:grid;grid-template-columns:repeat(3,64px);gap:8px;justify-content:center;direction:ltr;margin:8px 0',null,box),bs=[],cnt=el('div','text-align:center;font-size:14px',null,box),mv=0;
    function draw(){var on=0;bs.forEach(function(b,j){b.textContent=S[j]?'🔥':'🕯️';b.style.background=S[j]?'rgba(255,200,80,.35)':'rgba(255,255,255,.08)';on+=S[j];});cnt.textContent='נרות דולקים: '+on+' מתוך 9 · מהלכים: '+mv;}
    function tap(c){if(g.dead)return;flip(c);mv++;C.sfx('pick');draw();if(S.indexOf(0)<0)g.win('כל הנרות בסלון דולקים!');}
    for(i=0;i<9;i++)(function(j){var b=el('button',BTN+'width:64px;height:64px;font-size:28px','',grid);b.onclick=function(){tap(j);};bs.push(b);})(i);
    draw();
    g.solve=function(){for(var k=hist.length-1;k>=0&&!g.won;k--)tap(hist[k]);};
  });
  /* חדר ההפקה: זרקורים. משחק זיכרון (סיימון) עם ארבעה זרקורים */
  def('studio','studio_spots',function(box,g){
    head(box,'💡 זרקורי הבמה','הזרקורים נדלקים בסדר מסוים. חזרו על הסדר בלחיצה. כל סיבוב מוסיף זרקור, וצריך להגיע לשישה. טעות מתחילה את הסיבוב מחדש.');
    var COL=['#d84040','#e8c030','#3aa0e0','#50c060'],N=6,seq=[],i,r=1,pos=0,play=false,tm=[];
    for(i=0;i<N;i++)seq.push(Math.floor(Math.random()*4));
    var row=el('div','display:flex;gap:10px;justify-content:center;direction:ltr;margin:10px 0',null,box),bs=[],info=el('div','text-align:center;font-size:14px;min-height:20px',null,box);
    function lit(j,on){bs[j].style.opacity=on?1:.4;bs[j].style.boxShadow=on?'0 0 18px '+COL[j]:'none';}
    function show(){play=true;pos=0;info.textContent='צפו בסדר... ('+r+' מתוך '+N+')';tm.forEach(clearTimeout);tm=[];
      for(var k=0;k<r;k++)(function(k){tm.push(setTimeout(function(){if(g.dead)return;lit(seq[k],1);blip(500+seq[k]*160,500+seq[k]*160,.15);},500+k*700));tm.push(setTimeout(function(){lit(seq[k],0);},500+k*700+450));})(k);
      tm.push(setTimeout(function(){if(g.dead)return;play=false;info.textContent='עכשיו אתם ('+r+' מתוך '+N+')';},500+r*700));}
    function tap(j){if(g.dead||play)return;lit(j,1);setTimeout(function(){lit(j,0);},200);
      if(seq[pos]!==j){C.sfx('bad');C.toast('טעות בסדר הזרקורים. הסיבוב מתחיל מחדש.');pos=0;setTimeout(show,700);play=true;return;}
      C.sfx('ok');pos++;if(pos===r){if(r===N){g.win('הזרקורים נדלקו בדיוק לפי הסדר!');return;}r++;play=true;setTimeout(show,700);}}
    for(i=0;i<4;i++)(function(j){var b=el('button',BTN+'width:64px;height:64px;background:'+COL[j],'💡',row);b.onclick=function(){tap(j);};bs.push(b);lit(j,0);})(i);
    show();
    g.solve=function(){tm.forEach(clearTimeout);play=false;r=N;pos=0;for(var k=0;k<N&&!g.won;k++)tap(seq[k]);};
  });
  /* מבוא המגדל: שלוש טבעות. לחיצה מסובבת את הטבעת ואת הבאה אחריה */
  def('tower','tower_rings',function(box,g){
    head(box,'⚙️ טבעות המגדל','לכל טבעת ארבעה סמלים. סיבוב טבעת מסובב גם את הטבעת שאחריה. הביאו את שלוש הטבעות אל הכוכב ⭐.');
    var SY=['⭐','🕎','🔥','🕯️'],V=[0,0,0],c=[0,0,0],i,mv=0;
    function rot(k){V[k]=(V[k]+1)%4;V[(k+1)%3]=(V[(k+1)%3]+1)%4;}
    for(i=0;i<3;i++){c[i]=Math.floor(Math.random()*4);for(var q=0;q<c[i];q++)rot(i);}
    if(!V[0]&&!V[1]&&!V[2]){c[0]=(c[0]+1)%4;rot(0);}
    var row=el('div','display:flex;gap:12px;justify-content:center;direction:ltr;margin:10px 0',null,box),bs=[],info=el('div','text-align:center;font-size:14px',null,box);
    function draw(){bs.forEach(function(b,j){b.textContent=SY[V[j]];});info.textContent='מהלכים: '+mv;}
    function tap(k){if(g.dead)return;rot(k);mv++;C.sfx('pick');draw();if(!V[0]&&!V[1]&&!V[2])g.win('שלוש הטבעות מיושרות על הכוכב!');}
    for(i=0;i<3;i++)(function(j){var b=el('button',BTN+'width:72px;height:72px;font-size:34px;border-radius:36px','',row);b.onclick=function(){tap(j);};bs.push(b);})(i);
    draw();
    g.solve=function(){for(var k=0;k<3;k++){var t=(4-c[k])%4;while(t--&&!g.won)tap(k);}};
  });

  /* ===== חפצים ויצורים ===== */
  var gold=sm(0xe0b020,.3,.8,0x201000),wd=sm(0x6a4222,.8),dk=sm(0x26262a,.6,.3);
  /* סלון: שרפרף עם קערת דמי חנוכה (מטבעות זהב). לחיצה מפזרת מטבע מקפץ */
  try{var h1=R.hall,s1=gp(h1.cx+1.7,0,h1.cz+.1,0.6),cn=[];
    ad(s1,gC,wd,.24,.4,.24,0,.2,0);ad(s1,gC,sm(0x8a5a30,.7),.28,.03,.28,0,.41,0);
    ad(s1,gS,sm(0xc8c8d0,.3,.7),.2,.1,.2,0,.5,0);
    for(var ci=0;ci<6;ci++){var c1=ad(s1,gC,gold,.04,.008,.04,Math.cos(ci*1.05)*.07,.58+(ci%2)*.012,Math.sin(ci*1.05)*.07);c1.rotation.z=(ci%3)*.2;}
    for(ci=0;ci<3;ci++){var cj=ad(s1,gC,gold,.04,.008,.04,0,.6,0);cj.visible=false;cn.push({m:cj,t:0});}
    anims.push(function(t){for(var i=0;i<cn.length;i++){var o=cn[i];if(o.t>0){o.t-=.06;var u=1-o.t;o.m.position.set(Math.cos(i*2.1)*u*.3,.6+Math.sin(u*3.14)*.35*(1-u*.2)-u*.2,Math.sin(i*2.1)*u*.3);o.m.rotation.x+=.5;if(o.t<=0)o.m.visible=false;}}});
    var gn=0;
    item('r21d_gelt',h1.cx+1.7,.55,h1.cz+.1,.6,['קערת דמי חנוכה 🪙 על שרפרף. המטבעות מבריקים, והם משוקולד.','מטבע זהב קפץ מהקערה וגלגל על הרצפה. אל תספרו אותם, מישהו כבר ספר.','בקערה נשארו רק עטיפות. מישהו עבר כאן עם רעב גדול.'],function(){var o=cn[gn%3];o.m.visible=true;o.t=1;gn++;blip(1400,1900,.08);});
    F('hall-gelt');}catch(e){}
  /* חדר ההפקה: כדור דיסקו מסתובב תלוי מהתקרה. לחיצה מאיצה אותו וצובעת את הניצנוצים */
  try{var st1=R.studio,s2=gp(st1.cx+1.9,3.2,st1.cz-1.0,0),dsc=new T.Group(),dsm=sm(0xd8dce8,.15,.9,0x101018),sp1=[];
    ad(s2,gC,sm(0x4a4a50,.6,.4),.008,.3,.008,0,-.3,0);dsc.position.y=-.78;s2.add(dsc);
    ad(dsc,new T.IcosahedronGeometry(1,1),dsm,.2,.2,.2,0,0,0);
    var sc=[0xff4060,0x40c0ff,0xffe040,0x60ff80];for(var di=0;di<4;di++)sp1.push(ad(dsc,gS,sm(sc[di],.4,0,sc[di]),.02,.02,.02,Math.cos(di*1.57)*.2,.05*(di%2?1:-1),Math.sin(di*1.57)*.2));
    var dsp=.5;anims.push(function(t){dsp=Math.max(.5,dsp*.985);dsc.rotation.y+=dsp*.03;});
    item('r21d_disco',st1.cx+1.9,2.45,st1.cz-1.0,.8,['כדור דיסקו 🪩 מסתובב בתקרה ומפזר נקודות אור.','הכדור האיץ והחדר התמלא בזיקוקי אור. הצלם ביקש שתפסיקו.','על חוט הכדור קשור פתק: "מסיבת הסיום עוד לא התחילה".'],function(){dsp=6;blip(800,1200,.12);});
    F('studio-disco');}catch(e){}
  /* מוסך: חתול ישן על ערימת צמיגים. לחיצה מעירה אותו ומגרגרת */
  try{var g1=R.garage,s3=gp(7.45,0,5.05,0),ct=new T.Group();
    ad(s3,gC,sm(0x18181a,.9),.3,.16,.3,0,.08,0);ad(s3,gC,sm(0x222224,.9),.28,.16,.28,0,.24,0);ad(s3,gC,sm(0x18181a,.9),.3,.16,.3,0,.4,0);
    ad(s3,gC,sm(0x6a6a70,.6),.12,.17,.12,0,.2,0);
    ct.position.set(0,.55,0);s3.add(ct);var ctm=sm(0xe0903a,.9);
    var body=ad(ct,gS,ctm,.2,.1,.12,0,0,0),hd=ad(ct,gS,ctm,.07,.07,.07,.2,.02,0);
    ad(ct,gB,ctm,.03,.05,.02,.2,.1,.04).rotation.z=.3;ad(ct,gB,ctm,.03,.05,.02,.2,.1,-.04).rotation.z=-.3;
    var tl=ad(ct,gC,ctm,.025,.14,.025,-.24,.0,0);tl.rotation.z=PI/2;
    var pur=0;anims.push(function(t){var b=1+Math.sin(t*2.4)*.05+Math.sin(t*38)*pur*.02;body.scale.y=.1*b;pur=Math.max(0,pur-.01);hd.position.y=.02+pur*.06;tl.rotation.x=Math.sin(t*1.5)*.4;});
    item('r21d_cattire',7.45,.6,5.05,.6,['חתול כתום 🐈 ישן בנחת על ערימת צמיגים.','החתול פקח עין אחת, גירגר, וחזר לישון.','על הצמיג העליון תלוי שלט: "קיבלתי את המקום לפני הרכב".'],function(){pur=1;blip(180,220,.2);});
    F('garage-cat');}catch(e){}
  /* ארכיון: מגדל ספרים מתנדנד. לחיצה מטלטלת אותו */
  try{var a1=R.archive,s4=gp(-10.9,0,5.05,.3),bk=new T.Group();s4.add(bk);
    var cols=[0xa83a3a,0x3a6aa8,0x4a8a4a,0xc8a030,0x7a4a9a,0xb0602a,0x2a8a8a];
    for(var bi=0;bi<7;bi++)ad(bk,gB,sm(cols[bi],.8),.46-bi*.03,.07,.32-bi*.015,Math.sin(bi*1.7)*.03,.04+bi*.075,Math.cos(bi*1.3)*.02).rotation.y=bi*.35;
    var sk=0;anims.push(function(t){sk=Math.max(0,sk-.012);bk.rotation.z=Math.sin(t*14)*sk*.12+Math.sin(t*.9)*.012;bk.rotation.x=Math.cos(t*12)*sk*.08;});
    item('r21d_bookstack',-10.9,.4,5.05,.6,['ערימת ספרים 📚 גבוהה וחשודה. היא מתנדנדת קצת גם כשאף אחד לא נוגע.','הערימה התנדנדה כמו גנגסטר בסערה, ובסוף נשארה עומדת.','בין הספרים תקוע פתק: "להחזיר עד אתמול".'],function(){sk=1;blip(260,180,.1);});
    F('archive-bookstack');}catch(e){}
  /* מבוא המגדל: עטלף תלוי מהתקרה. לחיצה מפרפרת בכנפיים */
  try{var t1=R.tower,s5=gp(t1.cx+2.7,2.9,t1.cz+1.5,-PI/2),bt=new T.Group(),bm=sm(0x2a2230,.8);
    ad(s5,gC,sm(0x4a4a50,.6,.4),.01,.3,.01,0,.15,0);bt.position.y=-.02;bt.rotation.x=PI;s5.add(bt);
    ad(bt,gS,bm,.07,.1,.06,0,0,0);ad(bt,gS,bm,.05,.05,.05,0,.1,0);
    ad(bt,gB,bm,.02,.04,.02,.03,.16,0);ad(bt,gB,bm,.02,.04,.02,-.03,.16,0);
    var wL=new T.Group(),wR=new T.Group();bt.add(wL);bt.add(wR);
    ad(wL,gB,bm,.34,.012,.2,.17,0,0);ad(wR,gB,bm,.34,.012,.2,-.17,0,0);
    ad(bt,gS,sm(0xe03030,.5,0,0x600000),.008,.008,.008,.02,.11,.04);ad(bt,gS,sm(0xe03030,.5,0,0x600000),.008,.008,.008,-.02,.11,.04);
    var fl=0;anims.push(function(t){fl=Math.max(0,fl-.012);var a=Math.sin(t*(3+fl*20))*(.1+fl*.8);wL.rotation.z=-.5-a;wR.rotation.z=.5+a;bt.rotation.y=Math.sin(t*.8)*.4;});
    item('r21d_bat',t1.cx+2.7,2.7,t1.cz+1.5,.7,['עטלף 🦇 תלוי הפוך מהתקרה, מקפל כנפיים ומנמנם.','העטלף פרש כנפיים ופרפר. "אני לא מתייוון, אני רק מוגן".','העטלף מצייץ משהו מאוד גבוה. כנראה על האורות.'],function(){fl=1;blip(2400,1800,.1);});
    F('tower-bat');}catch(e){}
  /* בריכת האדומים: דג זהב קופץ מהמים */
  try{var p1=R.pool_r,s6=gp(p1.cx-1.4,0,p1.cz+.2,0),fs=new T.Group();s6.add(fs);var fm=sm(0xff8a20,.5,0,0x401800);
    ad(fs,gS,fm,.07,.035,.025,0,0,0);var ft=ad(fs,gB,fm,.03,.04,.005,-.08,0,0);ad(fs,gS,sm(0x101010,.4),.006,.006,.006,.05,.01,.02);
    var jm=0,jt=1.5;anims.push(function(t){if(jm<=0){fs.visible=false;jt-=.033;if(jt<=0){jm=1;jt=4+Math.random()*3;}return;}fs.visible=true;jm-=.04;var u=1-jm;fs.position.set(Math.cos(u*3.14)*-.35,.04+Math.sin(u*3.14)*.5,0);fs.rotation.z=Math.cos(u*3.14)*.9;ft.rotation.y=Math.sin(t*30)*.6;});
    item('r21d_fish',p1.cx-1.4,.3,p1.cz+.2,1.0,['דג זהב 🐟 קופץ מהמים ונעלם בשכשוך.','עוד קפיצה! הדג נראה כמו מי שמתאמן לאולימפיאדה.','הדג קפץ גבוה ונתן לכם מבט. אל תשאלו מה הוא ראה.'],function(){jm=1;jt=4;blip(900,1500,.1);});
    F('pool-fish');}catch(e){}
  /* יציאת הכחולים: פעמוני רוח תלויים */
  try{var x1=R.exit_b,s7=gp(x1.cx-2.2,2.9,x1.cz+2.4,0),ch=[],cm=sm(0xc0c8d0,.3,.9);
    ad(s7,gC,gold,.12,.012,.12,0,0,0);ad(s7,gC,gold,.02,.14,.02,0,-.07,0).visible=true;
    for(var qi=0;qi<5;qi++){var cg=new T.Group();cg.position.set(Math.cos(qi*1.26)*.09,-.04,Math.sin(qi*1.26)*.09);s7.add(cg);ad(cg,gC,cm,.012,.18+qi%3*.05,.012,0,-.12-qi%3*.025,0);ch.push(cg);}
    ad(s7,gC,sm(0xb89030,.5,.6),.05,.01,.05,0,-.4,0);
    var rg=0;anims.push(function(t){rg=Math.max(0,rg-.012);for(var i=0;i<5;i++){ch[i].rotation.z=Math.sin(t*2+i)*.05+Math.sin(t*16+i*2)*rg*.18;ch[i].rotation.x=Math.cos(t*1.7+i)*.05+Math.cos(t*13+i)*rg*.14;}});
    item('r21d_chime',x1.cx-2.2,2.6,x1.cz+2.4,.7,['פעמוני רוח 🎐 תלויים בפינה ומצלצלים בשקט.','צלצול כסוף קצר. הרוח עבדה היום יותר מכולם.','ליד הפעמונים כתוב על פתק: "אין פה רוח, אז זו אתם".'],function(){rg=1;blip(1700,2300,.2);setTimeout(function(){blip(2100,2800,.15);},180);});
    F('exit-chime');}catch(e){}
});
