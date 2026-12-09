addWing('r21_floor2', function(C){
  /* ריצה 21: קומה שנייה. שני משחקי חדר (מגדל הספרים, הדהוד התופים) וחמישה חפצים. בלי אורות ובלי צללים, מש'ים בודדים. */
  var T=C.THREE,FY=3.6,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feats=C.feats||[];C.items=C.items||{};
  function F(s){C.feats.push('r21:floor2:'+s);}
  var mix=C.r8mix||function(id,f){var old=C.roomGames[id];if(!old){C.roomGames[id]=f;return;}var cur=null;
    var w=function(box,done){if(C.r8force||Math.random()<.5){cur=f;return f(box,done);}cur=old;return old(box,done);};
    w.roomId=id;w.solveForTest=function(box){var c=cur||f;if(c.solveForTest)return c.solveForTest(box);};C.roomGames[id]=w;};
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,FY+y,z);g.rotation.y=ry||0;scene.add(g);(C.r21fG=C.r21fG||[]).push(g);return g;}
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  function ihit(item,x,y,z,r){var h;C.atY(FY,function(){h=C.mkHit(item,x,y,z,r);});h.material.visible=false;return h;}
  function item(key,x,y,z,r,msgs,fn){C.items[key]=function(){say(key,msgs);C.sfx('pick');if(fn)fn();};ihit(key,x,y,z,r);}
  function blip(a,b,d){try{if(typeof tone==='function'){tone(a,d||.12,'sine',.05,0);tone(b,d||.12,'sine',.04,.08);}}catch(e){}}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  var BTN='padding:0 10px;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:20px;cursor:pointer;touch-action:manipulation;';
  function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
  function def(id,slug,fn){var last=null;
    var f=function(box,done){var g={dead:false,won:false};last&&(last.dead=true);last=g;
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};fn(box,g);};
    f.roomId=id;f.solveForTest=function(box){if(last&&last.solve)last.solve(box);};mix(id,f);F('game-'+slug);}
  var anims=[],fr=0;
  C.winAnim.push(function(t){
    try{if(typeof camera==='undefined'||camera.position.y<3||camera.position.y>6.5)return;}catch(e){return;}
    fr++;if(fr&1)return;for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* ספרייה: מגדל הספרים (האנוי, 4 ספרים, מעבירים ערימה שלמה לעמוד הימני) */
  def('f2_lib','hanoibooks',function(box,g){
    head(box,'📚 מגדל הספרים','ארבעה ספרים בגדלים שונים מונחים על המדף השמאלי. מעבירים ספר אחד בכל פעם, ואסור להניח ספר גדול על קטן ממנו. הביאו את כולם למדף הימני. לחצו על מדף ואז על מדף יעד.');
    var pegs,sel,moves;var COL=['#c23a3a','#d88a28','#4a9a58','#3a68c8'];
    var row=el('div','display:flex;gap:8px;justify-content:center;direction:ltr;margin:8px 0',null,box),cols=[];
    var info=el('div','text-align:center;font-size:14px;min-height:20px;color:#bfe3ff',null,box);
    function draw(){cols.forEach(function(c,i){c.textContent='';c.style.outline=sel===i?'3px solid #fff':'none';
      pegs[i].forEach(function(d){el('div','height:20px;border-radius:5px;margin-top:3px;background:'+COL[d]+';width:'+(30+d*22)+'px;max-width:100%',null,c);});});
      info.textContent='מהלכים: '+moves+' (מינימום אפשרי: 15)';}
    function reset(){pegs=[[3,2,1,0],[],[]];sel=-1;moves=0;draw();}
    function tap(i){if(g.dead)return;
      if(sel<0){if(!pegs[i].length)return;sel=i;C.sfx('pick');draw();return;}
      if(sel===i){sel=-1;draw();return;}
      var d=pegs[sel][pegs[sel].length-1],top=pegs[i][pegs[i].length-1];
      if(top!=null&&top<d){C.sfx('bad');info.textContent='אי אפשר להניח ספר גדול על קטן.';sel=-1;setTimeout(function(){if(!g.dead)draw();},700);return;}
      pegs[sel].pop();pegs[i].push(d);sel=-1;moves++;C.sfx('ok');draw();
      if(pegs[2].length===4)g.win('כל הספרים עברו למדף הימני ב-'+moves+' מהלכים. הסוד: להזיז את הקטן בקצב קבוע ולהשאיר מקום פנוי לגדול.');}
    for(var k=0;k<3;k++)(function(i){var c=el('div','flex:1;min-height:130px;max-width:120px;border-bottom:6px solid #7a5a32;display:flex;flex-direction:column-reverse;align-items:center;cursor:pointer;padding-bottom:2px;border-radius:6px',null,row);c.onclick=function(){tap(i);};cols.push(c);})(k);
    reset();
    g.solve=function(){reset();(function mv(n,a,b,c){if(n===0)return;mv(n-1,a,c,b);tap(a);tap(b);mv(n-1,c,b,a);})(4,0,2,1);};
  });
  /* חדר המוזיקה: הדהוד התופים (חמישה צלילים, חוזרים אחרי התופים בסדר) */
  def('f2_music','drumecho',function(box,g){
    head(box,'🥁 הדהוד התופים','התופים מנגנים רצף של חמישה צלילים. חכו עד שיסיימו, ואז חזרו עליו בדיוק באותו סדר. טעות מחזירה אותו לנגן מההתחלה.');
    var COL=['#d83a3a','#e8b828','#38a848','#3a78d8'],FQ=[262,330,392,523],seq=[],pos=0,inp=false,pads=[];
    for(var i=0;i<5;i++)seq.push(Math.floor(Math.random()*4));
    var msg=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:4px 0',null,box);
    var grid=el('div','display:grid;grid-template-columns:repeat(2,84px);gap:10px;justify-content:center;direction:ltr;margin:8px 0',null,box);
    function lit(i,on){pads[i].style.filter=on?'brightness(1.9)':'brightness(.6)';pads[i].style.transform=on?'scale(1.06)':'none';}
    function play(i,d){lit(i,true);try{if(typeof tone==='function')tone(FQ[i],.25,'triangle',.08,0);}catch(e){}setTimeout(function(){lit(i,false);},d||260);}
    function show(){inp=false;pos=0;msg.textContent='מקשיבים...';var k=0;
      (function nx(){if(g.dead)return;if(k>=seq.length){inp=true;msg.textContent='התור שלכם: חזרו על הצלילים.';return;}play(seq[k++],300);setTimeout(nx,550);})();}
    function hit(i){if(g.dead||!inp)return;play(i,160);
      if(i!==seq[pos]){C.sfx('bad');inp=false;msg.textContent='טעות. מקשיבים שוב...';setTimeout(function(){if(!g.dead)show();},900);return;}
      pos++;if(pos===seq.length){inp=false;g.win('חזרתם על כל חמשת הצלילים. אוזן מוזיקלית!');}}
    for(var k=0;k<4;k++)(function(i){var p=el('div','height:70px;border-radius:14px;border:3px solid #fff6;cursor:pointer;background:'+COL[i]+';filter:brightness(.6);transition:filter .1s,transform .1s;touch-action:manipulation',null,grid);p.onclick=function(){hit(i);};pads.push(p);})(k);
    setTimeout(function(){if(!g.dead)show();},500);
    g.solve=function(){inp=true;var s=seq.slice();for(var j=0;j<s.length;j++)hit(s[j]);};
  });

  /* ===== חפצים ===== */
  var tk=0;
  /* חדר השינה: מנורת לבה (בלי אור) על שידה */
  try{var q1=gp(-4.4,0,-17.4,-PI/2),lw=[sm(0xff6a20,.3,0,0xc03a08),sm(0xd040e0,.3,0,0x7a1a90)],lc=0,blobs=[],lsp=0;
    ad(q1,gB,sm(0x5a3a22,.8),.4,.7,.4,0,.35,0);ad(q1,gC,sm(0xb8962e,.4,.6),.09,.06,.09,0,.73,0);
    ad(q1,gC,sm(0x2a4a7a,.2,0,0x0a1a30),.065,.17,.065,0,.93,0);ad(q1,gC,sm(0xb8962e,.4,.6),.03,.02,.03,0,1.1,0);
    for(var i=0;i<3;i++)blobs.push(ad(q1,gS,lw[0],.035,.045,.035,0,.8,0));
    anims.push(function(t){lsp=Math.max(0,lsp-.01);for(var i=0;i<3;i++){var ph=(Math.sin(t*(.5+i*.17)*(1+lsp*3)+i*2.1)+1)/2;blobs[i].position.set(Math.sin(t*.7+i)*.012,.8+ph*.25,Math.cos(t*.6+i)*.012);blobs[i].scale.y=.03+ph*.025;}});
    item('r21f_lava',-4.4,.9,-17.4,.5,['מנורת לבה 🌋. כדורי שעווה צפים לאט למעלה ולמטה, והיא נותנת רק זוהר קטן.','הצבע התחלף! עכשיו הלבה סגולה, כמו שקיעה בגליל.','המנורה מבעבעת מהר יותר. אבא אומר שזה "מדיטציה לילדים".'],function(){lc=1-lc;for(var i=0;i<3;i++)blobs[i].material=lw[lc];lsp=1;blip(250,330,.2);});
    F('lavalamp');}catch(e){}
  /* אמבטיה: קערת מים חמים מהבילה על שרפרף */
  try{var q2=gp(-10.6,0,-22.8,PI/2),pf=[],sM=new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.28,depthWrite:false}),ssp=0;
    ad(q2,gC,sm(0x6a4a2a,.8),.17,.4,.17,0,.2,0);ad(q2,gC,sm(0xe8e8e8,.3),.22,.08,.22,0,.44,0);ad(q2,gC,sm(0x6ac0e8,.2,0,0x1a5a80),.19,.01,.19,0,.5,0);
    for(var i=0;i<4;i++)pf.push(ad(q2,gS,sM,.05,.05,.05,0,.6,0));
    anims.push(function(t){ssp=Math.max(0,ssp-.01);for(var i=0;i<4;i++){var ph=((t*(.4+ssp*.8)+i/4)%1);pf[i].position.set(Math.sin(t*2+i*1.7)*.03*ph,.52+ph*.7,Math.cos(t*1.6+i)*.03*ph);var s=.03+ph*.07;pf[i].scale.set(s,s,s);}});
    item('r21f_steam',-10.6,.6,-22.8,.5,['קערת מים חמים 🫖. האדים עולים ומתפזרים על המראה.','יותר אדים! עכשיו אי אפשר לראות את הפנים במראה.','בקערה מרחפת תווית: "לנשום עמוק, לא לטבול".'],function(){ssp=1;blip(500,380,.15);});
    F('steambowl');}catch(e){}
  /* חדר ילדים: מכונת בועות סבון על שרפרף */
  try{var q3=gp(8.4,1.37,-16.75,PI),bb=[],bM=new T.MeshStandardMaterial({color:0xbfe8ff,transparent:true,opacity:.35,roughness:.1,emissive:0x2a5a7a}),bsp=0;
    ad(q3,gC,sm(0xf0b830,.6),.14,.3,.14,0,.15,0);ad(q3,gB,sm(0x3a9ad8,.5),.2,.14,.14,0,.38,0);ad(q3,gC,sm(0x303030,.5),.04,.03,.04,.08,.4,.08);
    for(var i=0;i<6;i++)bb.push(ad(q3,gS,bM,.04,.04,.04,0,-9,0));
    anims.push(function(t){bsp=Math.max(0,bsp-.008);for(var i=0;i<6;i++){var ph=((t*(.18+bsp*.3)+i/6)%1);bb[i].position.set(.08+Math.sin(t+i*2)*.12*ph,.45+ph*.9,.08+Math.cos(t*.8+i)*.12*ph);var s=.025+.03*Math.sin(ph*3.14);bb[i].scale.set(s,s,s);}});
    item('r21f_bubbles',8.4,1.85,-16.75,.5,['מכונת בועות 🫧. בועות סבון עולות לתקרה וצבעים מרצדים עליהן.','פופ! עוד ענן בועות. ילד אחד מנסה לתפוס אותן בפה.','הבועות מתפוצצות מעל המיטה: "אל תגידו למי שנרדם".'],function(){bsp=1;blip(900,1300,.1);});
    F('bubbles');}catch(e){}
  /* גלריית האבות: שעון קוקיה על הקיר המזרחי */
  try{var q4=gp(2.88,0,-21.0,-PI/2),bird=null,pen,cu=0;pen=new T.Group();pen.position.set(0,1.75,.05);
    ad(q4,gB,sm(0x6a4020,.8),.28,.3,.14,0,2.2,.07);var rf=ad(q4,gB,sm(0x4a2c14,.8),.36,.03,.2,0,2.4,.08);ad(q4,gB,sm(0x4a2c14,.8),.2,.1,.17,0,2.46,.08).rotation.z=0;
    ad(q4,gB,sm(0x181008,.9),.08,.1,.02,0,2.25,.15);ad(q4,gS,sm(0xf0e8d0,.5),.05,.05,.02,0,2.12,.15);
    bird=new T.Group();bird.position.set(0,2.25,.07);q4.add(bird);ad(bird,gS,sm(0xe8c030,.6),.03,.035,.03,0,0,0);ad(bird,gB,sm(0xd05020,.6),.014,.008,.03,0,0,.04);
    q4.add(pen);ad(pen,gC,sm(0xb8962e,.4,.6),.004,.2,.004,0,-.1,0);ad(pen,gC,sm(0xb8962e,.4,.6),.035,.01,.035,0,-.21,0);
    var wt1=ad(q4,gC,sm(0x303030,.5,.5),.015,.05,.015,.07,1.95,.05),wt2=ad(q4,gC,sm(0x303030,.5,.5),.015,.05,.015,-.07,1.9,.05);
    anims.push(function(t){pen.rotation.z=Math.sin(t*3)*.22;if(cu>0){cu=Math.max(0,cu-.012);var k=cu>.8?(1-cu)/.2:(cu<.2?cu/.2:1);bird.position.z=.07+Math.max(0,Math.min(1,k))*.11;bird.rotation.x=Math.sin(t*25)*.15*(cu>.2?1:0);}else bird.position.z=.07;});
    item('r21f_cuckoo',2.6,2.2,-21.0,.45,['שעון קוקיה 🐦. הוא תקוע על "קוקו" בכל פעם בלי לדעת איזו שעה.','קוקו! קוקו! הציפור יוצאת ובחזרה למקומה, כאילו לא קרה כלום.','מתחת לשעון חרוט: "הזמן עובר, הסופגניות לא".'],function(){cu=1;blip(1100,880,.15);setTimeout(function(){blip(1100,880,.15);},350);});
    F('cuckoo');}catch(e){}
  /* חדר המשחקים: בובה מקופסה */
  try{var q5=gp(4.1,0,-31.0,PI/2),jh=new T.Group(),jp=0;
    ad(q5,gB,sm(0x3a58b8,.6),.3,.26,.3,0,.13,0);ad(q5,gB,sm(0xd0a030,.5),.32,.02,.32,0,.27,0).rotation.x=0;
    jh.position.set(0,.28,0);q5.add(jh);var sp=ad(jh,gC,sm(0xb8b8c0,.3,.8),.025,.1,.025,0,.08,0);
    ad(jh,gS,sm(0xf0c8a0,.7),.07,.07,.07,0,.2,0);ad(jh,gC,sm(0xd82828,.6),.05,.08,.05,0,.3,0);ad(jh,gS,sm(0xd82828,.6),.02,.02,.02,0,.38,0);ad(jh,gS,sm(0x181818,.6),.01,.01,.01,.025,.22,.065);ad(jh,gS,sm(0x181818,.6),.01,.01,.01,-.025,.22,.065);
    anims.push(function(t){jp=Math.max(0,jp-.008);var k=jp>0?jp*Math.abs(Math.cos((1-jp)*14)):0;jh.scale.y=.2+k*.8;jh.rotation.z=jp*Math.sin(t*20)*.2;});
    item('r21f_jack',4.1,.35,-31.0,.4,['קופסת קפיץ 🤡. הידית מסתובבת, ומשהו אדום קופץ החוצה בבום.','הבובה קופצת שוב. היא מתנדנדת על הקפיץ וצוחקת בלי קול.','על המכסה כתוב: "פתחו רק בחגים וביום הולדת".'],function(){jp=1;blip(300,700,.15);});
    F('jackbox');}catch(e){}
});
