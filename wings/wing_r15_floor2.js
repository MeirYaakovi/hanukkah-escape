addWing('r15_floor2',function(C){
  /* ריצה 15: קומה שנייה. שני משחקי חדר חדשים (מתחלפים 50/50 עם הקיים; CASTLE.r15force=true כופה) וחמישה חפצים. */
  try{
  var T=C.THREE,PI=Math.PI,Y0=3.6,scene=C.scene;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['floor2_r15_'+k]=room;C.feats.push('r15:floor2-'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,Y0+y,z);g.rotation.y=ry||0;g.userData.keep=true;g.userData.r15=1;scene.add(g);return g;}
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  function ihit(it,x,y,z,r){var h;C.atY(Y0,function(){h=C.mkHit(it,x,y,z,r);});h.material.visible=false;return h;}
  function item(key,x,y,z,r,msgs,fn){C.items[key]=function(){say(key,msgs);C.sfx('pick');if(fn)fn();};ihit(key,x,y,z,r);}
  function blip(a,b,d,ty){try{if(typeof tone==='function'){tone(a,d||.12,ty||'sine',.05,0);if(b)tone(b,d||.12,ty||'sine',.04,.08);}}catch(e){}}
  function inRoom(id){try{return curRoom&&curRoom.id===id;}catch(e){return true;}}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
  var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';
  function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
  function variant(id,slug,fn){var old=null,last=null,cur=null;
    var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(clearTimeout);}last=g;
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
      g.later=function(f,ms){var t=setTimeout(function(){if(!g.dead)f();},ms);g.tm.push(t);return t;};
      if(old&&!old.isR15&&!C.r15force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR15=true;
    nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    function inst(){var c=C.roomGames[id];if(c!==nf){old=c&&!c.isR15?c:old;C.roomGames[id]=nf;}}
    inst();F('game_'+slug,id);
    function re(){setTimeout(inst,80);}
    if(document.readyState==='complete')re();else window.addEventListener('load',re);}
  var anims=[];C.winAnim.push(function(t){for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* הספרייה: "מיון הספרים" - מחליפים שני ספרים עד שהגבהים עולים משמאל לימין */
  variant('f2_lib','booksort',function(box,g){
    head(box,'📚 מיון הספרים','לחצו על שני ספרים כדי להחליף ביניהם. סדרו אותם מהנמוך אל הגבוה, מימין לשמאל.');
    var h=[1,2,3,4,5,6];do{h=shuf(h);}while(h.every(function(v,i){return v===i+1;}));
    var pick=-1,sw=0,info=el('div','text-align:center;font-size:16px;margin:6px 0;color:#bfe3ff',null,box);
    var row=el('div','display:flex;flex-direction:row-reverse;gap:8px;justify-content:center;align-items:flex-end;height:150px',null,box),bs=[];
    var cols=['#a33','#37a','#d9a21b','#3a7','#85b','#c63'];
    function draw(){info.textContent='החלפות: '+sw;bs.forEach(function(b,i){b.style.height=(30+h[i]*20)+'px';b.style.background=cols[h[i]-1];b.style.outline=(pick===i)?'3px solid #fff':'none';b.textContent=h[i];});}
    function ok(){return h.every(function(v,i){return v===i+1;});}
    function tap(i){if(g.dead)return;if(pick<0){pick=i;C.sfx('pick');draw();return;}
      if(pick!==i){var t=h[pick];h[pick]=h[i];h[i]=t;sw++;C.sfx('pick');}pick=-1;draw();
      if(ok())g.later(function(){g.win('הספרים מסודרים אחרי '+sw+' החלפות.');},250);}
    h.forEach(function(v,i){var b=el('button',BTN+'flex:1 1 0;min-width:0;max-width:44px;padding:0;box-sizing:border-box;color:#fff;font-weight:bold;border:2px solid rgba(255,255,255,.4)',null,row);b.onclick=function(){tap(i);};bs.push(b);});
    draw();
    g.solve=function(){pick=-1;for(var i=0;i<6;i++){var j=h.indexOf(i+1);if(j!==i){bs[i].click();bs[j].click();}}};
  });
  /* המרפסת: "הכוכב החסר" - זוכרים תבנית כוכבים, ואז מסמנים איפה כוכב נעלם. שלושה סבבים */
  variant('f2_balc','missingstar',function(box,g){
    head(box,'🌟 הכוכב החסר','זכרו איפה הכוכבים בשמיים. אחרי רגע אחד מהם ייעלם. לחצו על המקום שלו. שלושה סבבים.');
    var round=0,ph=0,pat=[],miss=-1,info=el('div','text-align:center;font-size:16px;margin:6px 0;color:#bfe3ff',null,box);
    var grid=el('div','display:grid;grid-template-columns:repeat(4,64px);gap:8px;justify-content:center',null,box),cs=[];
    for(var i=0;i<12;i++){(function(i){var b=el('button',BTN+'height:64px;font-size:28px;background:rgba(10,20,50,.6)','',grid);b.onclick=function(){tap(i);};cs.push(b);})(i);}
    function paint(skip){cs.forEach(function(b,i){b.textContent=(pat.indexOf(i)>=0&&i!==skip)?'⭐':'';});}
    function start(){ph=1;pat=shuf([0,1,2,3,4,5,6,7,8,9,10,11]).slice(0,6);miss=pat[Math.floor(Math.random()*6)];paint(-1);info.textContent='סבב '+(round+1)+'/3: זכרו...';g.later(show,2600);}
    function show(){ph=2;paint(miss);info.textContent='סבב '+(round+1)+'/3: איפה הכוכב שנעלם?';}
    function tap(i){if(g.dead||ph!==2)return;
      if(i===miss){C.sfx('pick');round++;ph=0;paint(-1);if(round>=3)g.later(function(){g.win('שלושה כוכבים נמצאו.');},300);else g.later(start,700);}
      else{C.sfx('bad');ph=0;info.textContent='לא שם. מנסים שוב.';g.later(start,800);}}
    start();
    g.solve=function(){for(var k=0;k<3&&!g.dead;k++){g.tm.forEach(clearTimeout);if(ph!==2){if(ph===0)start();show();}cs[miss].click();}};
  });

  /* ===== חפצים ===== */
  /* גלריית האבות: מנורת רצפה עם עש שמסתובב */
  try{var a1=gp(-2.2,0,-20.4,PI/2),moth=new T.Group(),mw=[],ms=0;
    ad(a1,gC,sm(0x3a2a1a,.7),.12,.03,.12,0,.015,0);ad(a1,gC,sm(0x3a2a1a,.7),.02,1.3,.02,0,.68,0);
    ad(a1,gC,sm(0xf4e4b0,.8,0,0x6a5420),.17,.2,.17,0,1.45,0).scale.set(.17,.2,.17);
    moth.position.set(0,1.45,0);a1.add(moth);var mm=sm(0xcfc7b0,.9);
    ad(moth,gS,mm,.012,.012,.02,0,0,0);mw.push(ad(moth,gB,mm,.03,.004,.02,.02,0,0),ad(moth,gB,mm,.03,.004,.02,-.02,0,0));
    anims.push(function(t){if(!inRoom('f2_hall'))return;ms=Math.max(0,ms-.01);var a=t*(1.6+ms*3);moth.position.set(Math.cos(a)*.26,1.45+Math.sin(t*2.3)*.12,Math.sin(a)*.26);moth.rotation.y=-a;var f=Math.sin(t*40)*.7;mw[0].rotation.z=f;mw[1].rotation.z=-f;});
    item('f15_moth',-2.2,1.2,-20.4,.5,['מנורת רצפה עם עש שמסתובב סביבה 🦋. הוא לא מבין למה זה לא מקרר.','העש מתעקש. האור מנצח, כרגיל.','אפילו העש רוצה לראות את הגלריה.'],function(){ms=1.5;blip(1500,1100,.06);});
    F('moth','f2_hall');}catch(e){}

  /* חדר השינה: אגרטל שושנים עם עלה כותרת נושר */
  try{var a2=gp(-10.3,0,-21.25,0),pt;
    ad(a2,gC,sm(0x7a98b8,.3,.2),.1,.2,.1,0,.2,0);ad(a2,gC,sm(0x3a6a3a,.8),.01,.35,.01,0,.5,0);ad(a2,gC,sm(0x3a6a3a,.8),.01,.3,.01,.05,.5,0).rotation.z=-.3;
    ad(a2,gS,sm(0xc02040,.6),.07,.06,.07,0,.72,0);ad(a2,gS,sm(0xe85070,.6),.06,.05,.06,.13,.68,0);ad(a2,gS,sm(0xf0a0b0,.6),.05,.05,.05,-.1,.62,0);
    ad(a2,gC,sm(0x9a7a50,.8),.4,.03,.4,0,.015,0);
    pt=ad(a2,gS,sm(0xc02040,.6),.03,.008,.02,0,.7,0);var pz=0;
    anims.push(function(t){if(!inRoom('f2_master'))return;pz=Math.max(0,pz-.01);var u=(t*.35)%1;pt.position.set(.05+Math.sin(u*9)*.05,.7-u*.68,Math.cos(u*7)*.04);pt.rotation.set(u*10,u*6,0);});
    item('f15_roses',-10.3,.6,-21.25,.5,['אגרטל שושנים 🌹. עלה כותרת נושר לאט, כמו בסרט.','הבושם מסתובב בחדר. מישהו קיבל פרחים מישהו.','שושנים אדומות. כדאי למים אותן, לפני סוף החנוכה.'],function(){pz=1;blip(700,950,.1);});
    F('roses','f2_master');}catch(e){}

  /* חדר הילדים: בית בובות עם חלון שמהבהב */
  try{var a3=gp(11.35,0,-17.6,-PI/2),wl=[];
    ad(a3,gB,sm(0xd8b078,.8),.6,.5,.4,0,.25,0);ad(a3,gB,sm(0xc04a3a,.8),.65,.04,.45,0,.55,0).scale.set(.65,.04,.45);
    var rf=ad(a3,gB,sm(0xa03a2a,.8),.7,.05,.5,0,.62,0);rf.rotation.z=0;
    var fm=new T.MeshBasicMaterial({color:0xffd060});
    for(var i=0;i<4;i++){wl.push(ad(a3,gB,fm,.1,.1,.01,-.2+(i%2)*.4,.15+Math.floor(i/2)*.25,.205));}
    ad(a3,gB,sm(0x6a3a1a,.8),.1,.18,.01,0,.09,.205);
    var dh=0;anims.push(function(t){if(!inRoom('f2_nurs'))return;dh=Math.max(0,dh-.01);for(var i=0;i<4;i++){var s=Math.sin(t*(1.2+i*.5)+i*2)>-.4?1:.2;if(dh>0)s=Math.sin(t*14+i)>0?1:.2;wl[i].scale.y=.1*s+.02;}});
    item('f15_dollhouse',11.35,.4,-17.6,.5,['בית בובות 🏠. בכל חלון מישהו מדליק נר.','בבית הבובות כבר חנוכה. בבית האמיתי עוד לא.','האורות בחלונות מהבהבים כמו נרות אמיתיים.'],function(){dh=1.5;blip(800,1000,.1);});
    F('dollhouse','f2_nurs');}catch(e){}

  /* חדר המשחקים: לוח חצים עם חץ שמתנדנד */
  try{var a4=gp(6.2,0,-30.68,PI),ar=new T.Group();
    ad(a4,gC,sm(0x2a1a10,.8),.3,.04,.3,0,1.6,0).rotation.x=PI/2;
    var cl=[0xe03a3a,0xf2eee0,0xe03a3a],rs=[.28,.19,.1];
    for(var i=0;i<3;i++)ad(a4,gC,sm(cl[i],.7),rs[i],.02,rs[i],0,1.6,.025).rotation.x=PI/2;
    ad(a4,gC,sm(0x1a3a1a,.7),.035,.02,.035,0,1.6,.04).rotation.x=PI/2;
    ar.position.set(.06,1.64,.05);a4.add(ar);ad(ar,gC,sm(0xc0c0c8,.3,.8),.008,.1,.008,0,0,.06).rotation.x=PI/2;ad(ar,gB,sm(0xe03a3a,.8),.02,.002,.04,0,0,.13);ad(ar,gB,sm(0xe03a3a,.8),.002,.02,.04,0,0,.13);
    var as=0;anims.push(function(t){if(!inRoom('f2_games'))return;as=Math.max(0,as-.012);ar.rotation.z=as*Math.sin(t*20)*.06;});
    item('f15_dart',6.2,1.6,-30.9,.5,['לוח חצים 🎯. החץ נתקע בקצה. בטח כוונו לסופגניה.','בול! כמעט. החץ נתקע בעיגול האדום.','אין כאן שיא. רק חץ אחד ועוד חלל נרחב.'],function(){as=1.5;blip(300,220,.08,'square');});
    F('dart','f2_games');}catch(e){}

  /* חדר המוזיקה: מטרונום על כן, מטוטלת מתנדנדת וטיק-טק */
  try{var a5=gp(11.45,0,-29.3,-PI/2),pd=new T.Group(),lt=0,ms5=0;
    ad(a5,gB,sm(0x3a2a1a,.8),.5,.8,.5,0,.4,0);
    ad(a5,gB,sm(0x5a3a1a,.7),.12,.3,.08,0,.95,0).scale.set(.12,.3,.08);
    var tr=ad(a5,gB,sm(0x5a3a1a,.7),.14,.3,.09,0,.95,0);tr.scale.set(.14,.3,.09);
    pd.position.set(0,.88,.06);a5.add(pd);ad(pd,gB,sm(0xc9a24a,.3,.8),.01,.3,.006,0,.15,0);ad(pd,gB,sm(0xc9a24a,.3,.8),.04,.03,.02,0,.22,0);
    anims.push(function(t){if(!inRoom('f2_music'))return;ms5=Math.max(0,ms5-.006);var a=Math.sin(t*5)*(.5+ms5*.15);pd.rotation.z=a;var s=a>0?1:-1;if(s!==lt){lt=s;if(ms5>0||Math.random()<.0)blip(s>0?1400:1000,0,.03,'square');}});
    item('f15_metronome',11.45,1.0,-29.3,.5,['מטרונום ⏱️. טיק טק, בדיוק כמו לב של חזן.','הוא שומר על הקצב. אתם לא תמיד.','לחצו שוב, והוא יפעיל את הצלילים.'],function(){ms5=1.2;});
    F('metronome','f2_music');}catch(e){}
  }catch(e){console.error('r15_floor2',e);}
});
