addWing('r24_floor2', function(C){
  /* ריצה 24: קומה שנייה. שני משחקי חדר (ריבוע הכרכים, פעמוני הצליל) וחמישה חפצים. בלי אורות ובלי צללים, מש'ים בודדים. */
  var T=C.THREE,FY=3.6,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feats=C.feats||[];C.items=C.items||{};
  function F(s){C.feats.push('r24:floor2:'+s);}
  var mix=C.r8mix||function(id,f){var old=C.roomGames[id];if(!old){C.roomGames[id]=f;return;}var cur=null;
    var w=function(box,done){if(C.r8force||Math.random()<.5){cur=f;return f(box,done);}cur=old;return old(box,done);};
    w.roomId=id;w.solveForTest=function(box){var c=cur||f;if(c.solveForTest)return c.solveForTest(box);};C.roomGames[id]=w;};
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,FY+y,z);g.rotation.y=ry||0;scene.add(g);(C.r24fG=C.r24fG||[]).push(g);return g;}
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  function ihit(item,x,y,z,r){var h;C.atY(FY,function(){h=C.mkHit(item,x,y,z,r);});h.material.visible=false;return h;}
  function item(key,x,y,z,r,msgs,fn){C.items[key]=function(){say(key,msgs);C.sfx('pick');if(fn)fn();};ihit(key,x,y,z,r);}
  function snd(f,d,ty,v,w){try{if(typeof tone==='function')tone(f,d||.2,ty||'sine',v||.05,w||0);}catch(e){}}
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
  /* ספריית העיון: ריבוע הכרכים (ריבוע לטיני 4x4, בכל שורה ובכל עמודה כל צבע פעם אחת) */
  def('f2_lib','volumes',function(box,g){
    head(box,'📖 ריבוע הכרכים','ארבעה כרכים בארבעה צבעים. מלאו את המדף כך שבכל שורה ובכל עמודה יופיע כל צבע פעם אחת בלבד. לחצו על משבצת כדי להחליף צבע.');
    var SY=['','📕','📗','📘','📙'],sol=[],cur=[],fixed=[],i,j;
    var perm=[1,2,3,4].sort(function(){return Math.random()-.5;}),rp=Math.random()<.5,cp=Math.random()<.5;
    for(i=0;i<4;i++){sol.push([]);for(j=0;j<4;j++){var a=rp?(i+2)%4:i,b=cp?(j+2)%4:j;sol[i].push(perm[(a+b)%4]);}}
    for(i=0;i<4;i++){cur.push([0,0,0,0]);fixed.push([0,0,0,0]);}
    var n=0;while(n<6){i=Math.floor(Math.random()*4);j=Math.floor(Math.random()*4);if(!fixed[i][j]){fixed[i][j]=1;cur[i][j]=sol[i][j];n++;}}
    var grid=el('div','display:grid;grid-template-columns:repeat(4,56px);gap:6px;justify-content:center;direction:ltr;margin:8px auto',null,box),cells=[];
    var info=el('div','text-align:center;font-size:14px;min-height:20px;color:#bfe3ff',null,box);
    function bad(i,j){var v=cur[i][j];if(!v)return false;for(var k=0;k<4;k++){if(k!==j&&cur[i][k]===v)return true;if(k!==i&&cur[k][j]===v)return true;}return false;}
    function draw(){var full=true,anyBad=false;for(i=0;i<4;i++)for(j=0;j<4;j++){var c=cells[i*4+j],b=bad(i,j);if(!cur[i][j])full=false;if(b)anyBad=true;
      c.textContent=SY[cur[i][j]];c.style.borderColor=b?'#ff6a5a':(fixed[i][j]?'#ffe9b0':'rgba(255,255,255,.3)');c.style.background=fixed[i][j]?'rgba(255,233,176,.15)':'rgba(255,255,255,.08)';}
      info.textContent=anyBad?'יש צבע שחוזר בשורה או בעמודה.':'';return full&&!anyBad;}
    function tap(i,j){if(g.dead||fixed[i][j])return;cur[i][j]=(cur[i][j]+1)%5;C.sfx('pick');if(draw()){g.win('המדף מסודר: כל צבע מופיע פעם אחת בכל שורה ובכל עמודה.');}}
    for(i=0;i<4;i++)for(j=0;j<4;j++)(function(i,j){var c=el('div','width:56px;height:56px;border-radius:10px;border:2px solid;font-size:30px;text-align:center;line-height:52px;cursor:pointer;touch-action:manipulation',null,grid);c.onclick=function(){tap(i,j);};cells.push(c);})(i,j);
    draw();
    g.solve=function(){for(i=0;i<4;i++)for(j=0;j<4;j++)if(!fixed[i][j]){cur[i][j]=sol[i][j];}if(draw())g.win('פתרון בדיקה.');};
  });
  /* חדר המוזיקה: פעמוני הצליל (מצלצלים בסדר מהצליל הנמוך לגבוה) */
  def('f2_music','pitchbells',function(box,g){
    head(box,'🔔 פעמוני הצליל','שישה פעמונים, וכל אחד מצלצל בצליל אחר. האזינו ללחיצות וצלצלו בהם לפי הסדר, מהצליל הנמוך ביותר ועד הגבוה ביותר. טעות מתחילה את הסדרה מחדש.');
    var pool=[262,294,330,349,392,440,494,523],fr6=pool.slice().sort(function(){return Math.random()-.5;}).slice(0,6),order=fr6.map(function(f,i){return i;}).sort(function(a,b){return fr6[a]-fr6[b];});
    var step=0,bells=[];
    var row=el('div','display:flex;flex-wrap:wrap;gap:10px;justify-content:center;direction:ltr;margin:10px 0',null,box);
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff',null,box);
    function paint(){bells.forEach(function(b,i){var done=order.indexOf(i)<step;b.style.background=done?'#2a8a48':'rgba(255,255,255,.1)';b.style.opacity=done?'.8':'1';});info.textContent='הצלצולים הנכונים ברצף: '+step+' מתוך 6';}
    function ring(i){if(g.dead)return;snd(fr6[i],.55,'triangle',.07,0);
      if(order[step]===i){step++;C.sfx('pick');paint();if(step>=6){g.win('הפעמונים מסודרים מהנמוך לגבוה.');}}
      else if(order.indexOf(i)>=step){step=0;C.sfx('bad');paint();info.textContent='לא הצליל הבא. מתחילים מהנמוך ביותר.';}
      else{paint();}}
    for(var k=0;k<6;k++)(function(i){var b=el('div','width:56px;height:70px;border-radius:30px 30px 10px 10px;border:2px solid #fff6;font-size:30px;text-align:center;line-height:70px;cursor:pointer;touch-action:manipulation','🔔',row);b.onclick=function(){ring(i);};bells.push(b);})(k);
    paint();
    g.solve=function(){var q=0,iv=setInterval(function(){if(g.dead||g.won||q>=6){clearInterval(iv);return;}ring(order[q++]);},120);};
  });

  /* ===== חפצים ===== */
  var WM=sm(0x6a4a2a,.8),BR=sm(0xd0a030,.3,.8);
  /* חדר הילדים: כדור פורח מנייר תלוי מהתקרה */
  try{var s1=gp(8.3,0,-20.1,0),bal=new T.Group();bal.position.y=3.05;s1.add(bal);
    ad(bal,gS,sm(0xd8403a,.7),.2,.24,.2,0,-.45,0);ad(bal,gS,sm(0xf0d040,.7),.2,.07,.2,0,-.62,0);ad(bal,gC,sm(0xf0d040,.7),.2,.04,.2,0,-.62,0);
    ad(bal,gB,sm(0x8a5a2a,.9),.1,.07,.1,0,-.95,0);
    [-1,1].forEach(function(s){ad(bal,gC,sm(0x6a4a2a,.9),.004,.17,.004,s*.07,-.78,0);});
    ad(s1,gC,sm(0x6a4a2a,.9),.004,.2,.004,0,3.2,0);
    var bs=0;anims.push(function(t){bs=Math.max(0,bs-.01);bal.rotation.y=t*.4;bal.position.y=3.05+Math.sin(t*.9)*.04+bs*Math.sin(t*20)*.03;});
    item('r24f_balloon',8.3,2.4,-20.1,.6,['כדור פורח מנייר 🎈. הוא מתנדנד לאט ומסתובב מתחת לתקרה.','סל קטן תלוי מתחתיו, ובו נוסע אחד: דובון בכובע טייס.','הכדור קופץ כשנוגעים בו, וחוזר לצוף. בטח יש בו אוויר חם מהסופגניות.'],function(){bs=1;});
    F('balloon');}catch(e){}
  /* ספרייה: פעמון שולחן על שולחנון */
  try{var s2=gp(11.3,0,-23.4,-PI/2),dome,ds=0;
    ad(s2,gC,WM,.16,.02,.16,0,.02,0);ad(s2,gC,WM,.03,.4,.03,0,.22,0);ad(s2,gC,WM,.15,.025,.15,0,.43,0);
    ad(s2,gC,sm(0x303030,.5),.07,.015,.07,0,.47,0);dome=ad(s2,gS,BR,.06,.05,.06,0,.49,0);ad(s2,gS,BR,.012,.012,.012,0,.545,0);
    anims.push(function(t){ds=Math.max(0,ds-.02);dome.scale.set(.06+ds*.012*Math.sin(t*40),.05,.06+ds*.012*Math.sin(t*40));});
    item('r24f_deskbell',11.3,.9,-23.4,.45,['פעמון שולחן 🛎️. דינג! מישהו מבקש שירות בספרייה.','דינג-דינג! הספרן מרים ראש ומיד חוזר לקרוא.','על הפעמון פתק קטן: "לצלצל פעם אחת בלבד".'],function(){ds=1;snd(1320,.5,'sine',.07,0);snd(1980,.35,'sine',.03,0);});
    F('deskbell');}catch(e){}
  /* חדר המשחקים: פינגווין נדנדה */
  try{var s3=gp(4.4,0,-32.2,0),pg=new T.Group();s3.add(pg);pg.position.y=.1;
    ad(pg,gS,sm(0x181c24,.6),.14,.2,.1,0,.2,0);ad(pg,gS,sm(0xf4f4f4,.6),.1,.15,.06,0,.19,.04);ad(pg,gS,sm(0x181c24,.6),.09,.09,.08,0,.42,0);
    ad(pg,gB,sm(0xf09020,.6),.04,.02,.05,0,.41,.08);ad(pg,gS,sm(0xffffff,.3),.012,.012,.012,-.03,.44,.065);ad(pg,gS,sm(0xffffff,.3),.012,.012,.012,.03,.44,.065);
    ad(s3,gB,sm(0xb04040,.8),.28,.03,.14,0,.03,0);
    var pr=0;anims.push(function(t){pr=Math.max(0,pr-.008);pg.rotation.z=Math.sin(t*6)*pr*.35;});
    item('r24f_penguin',4.4,.4,-32.2,.45,['פינגווין נדנדה 🐧. דוחפים אותו והוא מתנדנד בלי ליפול.','הוא מתנדנד וחוזר, כמו שחקן שלא מוותר.','בבסיס כתוב: "מי שנופל קם שוב, ובחנוכה גם אוכל סופגנייה".'],function(){pr=1;snd(600,.12,'square',.03,0);snd(450,.12,'square',.03,.18);});
    F('penguin');}catch(e){}
  /* אמבטיה: מגדלור צעצוע עם אלומה מסתובבת (בלי אור אמיתי) */
  try{var s4=gp(-11.5,0,-23.6,PI/2),bm,bsw=0;
    ad(s4,gB,WM,.2,.03,.35,0,1.2,0);ad(s4,gC,sm(0xf0f0f0,.6),.05,.1,.05,0,1.31,0);ad(s4,gC,sm(0xd03030,.6),.045,.04,.045,0,1.41,0);ad(s4,gC,sm(0xf0f0f0,.6),.04,.05,.04,0,1.5,0);
    ad(s4,gS,sm(0xffe070,.3,0,0xffd040),.03,.025,.03,0,1.57,0);ad(s4,gC,sm(0xd03030,.6),.045,.015,.045,0,1.6,0);
    bm=new T.Group();bm.position.set(0,1.57,0);s4.add(bm);ad(bm,gB,new T.MeshBasicMaterial({color:0xffe890,transparent:true,opacity:.35}),.012,.012,.22,0,0,.13);
    anims.push(function(t){bsw=Math.max(0,bsw-.01);bm.rotation.y=t*(1.4+bsw*4);});
    item('r24f_lighthouse',-11.4,1.3,-23.6,.45,['מגדלור צעצוע 🗼. האלומה שלו סורקת את חדר האמבטיה, ואין סירה באופק.','המגדלור מסתובב מהר. מישהו שכח את סירת הגומי בים הכחול.','בבסיס: "שומר על ספינות, ועל ספוג הרחצה".'],function(){bsw=1;snd(330,.3,'sine',.05,0);});
    F('lighthouse');}catch(e){}
  /* חדר השינה: מעמד מטרייה, מטרייה נפתחת ונסגרת */
  try{var s5=gp(-11.2,0,-19.9,PI/2),um=new T.Group(),open=false,sc=.35,um2=new T.Mesh(new T.ConeGeometry(1,1,8),sm(0x2a58a8,.8));um2.scale.set(.1,.14,.1);
    ad(s5,gC,sm(0x504038,.7),.1,.3,.1,0,.15,0);ad(s5,gC,sm(0x2a2a2a,.7),.012,.6,.012,0,.4,0);
    um.position.set(0,.55,0);s5.add(um);um2.position.y=.2;um.add(um2);ad(um,gC,sm(0x3a2a1a,.7),.01,.18,.01,0,.1,0);
    anims.push(function(t){var tg=open?1:.35;sc+=(tg-sc)*.15;um2.scale.set(.02+sc*.22,.14,.02+sc*.22);um2.position.y=.2-(open?0:.02);});
    item('r24f_umbrella',-11.2,.8,-19.9,.45,['מטרייה כחולה ☂️. נפתחת בחדר השינה, וזה מביא מזל רע (אבל בטח לא בחנוכה).','המטרייה נסגרת בחזרה, ממתינה לגשם הראשון.','בחוץ דווקא יבש, אבל המטרייה מתעקשת להיות מוכנה.'],function(){open=!open;snd(open?500:350,.15,'sine',.04,0);});
    F('umbrella');}catch(e){}
});
