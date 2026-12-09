addWing('r20_floor2', function(C){
  /* ריצה 9: קומה שנייה. שלושה משחקי חדר (כפתורי החייט, כוכב נעלם, סידור הארון) ותשעה חפצים. בלי אורות ובלי צללים, מש'ים בודדים. */
  var T=C.THREE,FY=3.6,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feats=C.feats||[];C.items=C.items||{};
  function F(s){C.feats.push('r20:floor2:'+s);}
  var mix=C.r8mix||function(id,f){var old=C.roomGames[id];if(!old){C.roomGames[id]=f;return;}var cur=null;
    var w=function(box,done){if(C.r8force||Math.random()<.5){cur=f;return f(box,done);}cur=old;return old(box,done);};
    w.roomId=id;w.solveForTest=function(box){var c=cur||f;if(c.solveForTest)return c.solveForTest(box);};C.roomGames[id]=w;};
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,FY+y,z);g.rotation.y=ry||0;scene.add(g);(C.r20fG=C.r20fG||[]).push(g);return g;}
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
  /* סדנת התפירה: כפתורי החייט (נים, 13 כפתורים, לוקחים 1-3, מי שלוקח אחרון מנצח) */
  def('f2_work','buttons',function(box,g){
    head(box,'🧵 כפתורי החייט','יש 13 כפתורים על השולחן. כל תור לוקחים 1, 2 או 3 כפתורים, ומי שלוקח את האחרון מנצח. אתם פותחים. חשבו איך לשמור על מכפלה של ארבע.');
    var n=13,wins=0,busy=false;
    var rowB=el('div','display:flex;flex-wrap:wrap;gap:4px;justify-content:center;direction:ltr;min-height:80px;margin:6px 0',null,box);
    var msg=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:4px 0',null,box);
    var pad=el('div','display:flex;gap:8px;justify-content:center;margin-top:6px',null,box);
    function draw(){rowB.textContent='';for(var i=0;i<n;i++)el('div','width:34px;height:34px;border-radius:17px;background:radial-gradient(circle at 40% 35%,#f0d890,#a06a28);border:2px solid #fff6;font-size:12px;text-align:center;line-height:30px',i%2?'· ·':'::',rowB);}
    function reset(m){n=13;busy=false;draw();msg.textContent=m||'התור שלכם. כמה לוקחים?';}
    function mine(k){if(g.dead||busy||k>n)return;n-=k;C.sfx('pick');draw();
      if(n===0){g.win('לקחתם את הכפתור האחרון. הסוד: להשאיר תמיד מספר שמתחלק בארבע.');return;}
      busy=true;msg.textContent='התור של החייט...';
      setTimeout(function(){if(g.dead)return;var k2=n%4||1+Math.floor(Math.random()*Math.min(3,n));if(k2>n)k2=n;n-=k2;draw();
        if(n===0){C.sfx('bad');reset('החייט לקח את האחרון. מתחילים מחדש, ונסו לפתוח אחרת.');return;}
        busy=false;msg.textContent='החייט לקח '+k2+'. נשארו '+n+'.';},350);}
    [1,2,3].forEach(function(k){var b=el('button',BTN,'קחו '+k,pad);b.onclick=function(){mine(k);};});
    reset();
    g.solve=function(){var iv=setInterval(function(){if(g.dead||g.won){clearInterval(iv);return;}if(!busy&&n>0)mine(n%4||1);},420);};
  });
  /* מרפסת: כוכב נעלם (ניחוש מספר 1-100 תוך 7 ניסיונות, גבוה/נמוך) */
  def('f2_balc','star',function(box,g){
    head(box,'🌠 כוכב נעלם','כוכב נפל והסתתר בין 1 ל-100. יש לכם 7 ניחושים, ובכל פעם תקבלו "גבוה" או "נמוך". כל ניחוש צריך לחצות את הטווח.');
    var lo=1,hi=100,sec,tries;
    var info=el('div','text-align:center;font-size:15px;min-height:44px;color:#bfe3ff;margin:4px 0;line-height:1.5',null,box);
    var val=el('div','text-align:center;font-size:30px;font-weight:bold;color:#ffe9b0',null,box);
    var sl=el('input','width:100%;margin:8px 0;height:36px',null,box);sl.type='range';sl.min=1;sl.max=100;sl.value=50;
    var bt=el('button',BTN+'display:block;margin:6px auto;width:160px','🔭 נחשו',box);
    sl.oninput=function(){val.textContent=sl.value;};
    function reset(m){sec=1+Math.floor(Math.random()*100);tries=7;lo=1;hi=100;info.textContent=(m?m+' ':'')+'ניחושים שנותרו: 7';val.textContent=sl.value;}
    function guess(v){if(g.dead)return;v=+v;tries--;
      if(v===sec){C.sfx('ok');g.win('מצאתם את הכוכב: '+sec+'. כל ניחוש באמצע הטווח חוצה אותו לחצי.');return;}
      if(v<sec)lo=Math.max(lo,v+1);else hi=Math.min(hi,v-1);C.sfx('pick');
      if(tries<=0){C.sfx('bad');reset('הכוכב כבה וזז למקום אחר.');return;}
      info.textContent=(v<sec?'נמוך מדי. ':'גבוה מדי. ')+'הוא בין '+lo+' ל-'+hi+'. ניחושים שנותרו: '+tries;}
    bt.onclick=function(){guess(sl.value);};
    reset();
    g.solve=function(){var a=1,b=100,guard=0;while(!g.won&&guard++<9){var m=Math.floor((a+b)/2);var before=tries;guess(m);if(g.won)return;if(tries>=before||tries===7){a=1;b=100;continue;}if(m<sec)a=m+1;else b=m-1;}};
  });
  /* חדר השינה: סידור הארון (מחליפים שני קולבים עד שהצבעים לפי הקשת) */
  def('f2_master','wardrobe',function(box,g){
    head(box,'👗 סידור הארון','סדרו את ששת הקולבים בסדר הקשת: אדום, כתום, צהוב, ירוק, כחול, סגול (משמאל לימין). לחצו על קולב ואז על קולב אחר כדי להחליף ביניהם.');
    var COL=['#d83a3a','#f08a28','#f0d028','#38a848','#3a78d8','#8a42b8'],ord=[0,1,2,3,4,5],sel=-1,moves=0;
    do{for(var i=5;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=ord[i];ord[i]=ord[j];ord[j]=t;}}while(ord.every(function(v,i){return v===i;}));
    var ref=el('div','display:flex;gap:4px;justify-content:center;direction:ltr;margin:4px 0;opacity:.8',null,box);
    COL.forEach(function(c){el('div','width:20px;height:10px;border-radius:5px;background:'+c,null,ref);});
    var row=el('div','display:flex;gap:6px;justify-content:center;direction:ltr;margin:8px 0',null,box),cells=[];
    var info=el('div','text-align:center;font-size:14px;margin-top:4px',null,box);
    function draw(){cells.forEach(function(c,i){c.style.background=COL[ord[i]];c.style.outline=sel===i?'3px solid #fff':'none';});info.textContent='החלפות: '+moves;}
    function tap(i){if(g.dead)return;if(sel<0){sel=i;C.sfx('pick');}else if(sel===i){sel=-1;}
      else{var t=ord[sel];ord[sel]=ord[i];ord[i]=t;sel=-1;moves++;C.sfx('ok');
        if(ord.every(function(v,k){return v===k;})){draw();g.win('הארון מסודר בקשת אחרי '+moves+' החלפות.');return;}}
      draw();}
    for(var k=0;k<6;k++)(function(i){var c=el('div','width:44px;height:84px;border-radius:8px 8px 14px 14px;border:2px solid #fff6;cursor:pointer;font-size:18px;text-align:center;padding-top:4px','🧥',row);c.onclick=function(){tap(i);};cells.push(c);})(k);
    draw();
    g.solve=function(){for(var p=0;p<6;p++){var q=ord.indexOf(p);if(q!==p){tap(p);tap(q);}}};
  });

  /* ===== חפצים ===== */
  var WM=sm(0x6a4a2a,.8),BR=sm(0xd0a030,.3,.8);
  /* גלריה: חבל פעמון משרתים על הקיר */
  try{var s1=gp(-2.9,0,-33.4,PI/2),rope=new T.Group();rope.position.set(0,2.6,0);s1.add(rope);
    ad(rope,gC,sm(0xa02030,.8),.02,.9,.02,0,-.45,0);ad(rope,gS,sm(0xd0a030,.4,.6),.05,.08,.05,0,-.95,0);ad(rope,gB,sm(0xd0a030,.4,.6),.03,.1,.03,0,-1.06,0);
    ad(s1,gC,BR,.07,.03,.07,0,2.62,.0);var sw=0;
    anims.push(function(t){sw=Math.max(0,sw-.012);rope.rotation.x=Math.sin(t*5)*sw*.5;});
    item('r20f_bellpull',-2.7,1.7,-33.4,.55,['חבל פעמון המשרתים 🔔. מישהו למטה שמע וכבר מתחיל לטפס במדרגות.','הפעמון מצלצל במרתף. התשובה היחידה: "אנחנו בדיוק באמצע ארוחה".','על התווית: "לצלצל פעם אחת בלבד, עם חיוך".'],function(){sw=1;blip(1200,900,.18);});
    F('bellpull');}catch(e){}
  /* אמבטיה: ראש מקלחת מטפטף */
  try{var s2=gp(-7.0,0,-25.45,0),dr=[];ad(s2,gC,sm(0x909aa4,.3,.8),.015,.5,.015,0,2.0,0);ad(s2,gC,sm(0x909aa4,.3,.8),.06,.03,.06,0,2.28,.0).rotation.x=0;
    ad(s2,gB,sm(0x909aa4,.3,.8),.015,.015,.22,0,2.28,.1);ad(s2,gC,sm(0xc0c8d0,.3,.8),.1,.02,.1,0,2.2,.2);
    var wm=sm(0x7ac8f0,.2,0,0x2a6a90);for(var i=0;i<3;i++)dr.push(ad(s2,gS,wm,.012,.02,.012,0,2.2,.2));
    var spl=0;anims.push(function(t){spl=Math.max(0,spl-.01);for(var i=0;i<3;i++){var ph=((t*(spl>0?2.5:.9)+i/3)%1);dr[i].position.y=2.18-ph*2.0;dr[i].scale.y=.02+ph*.03;dr[i].visible=ph<.97;}});
    item('r20f_shower',-7.0,1.6,-25.2,.6,['ראש מקלחת מטפטף 🚿. טיפה אחרי טיפה, כמו שעון מים.','המים נפתחים לרגע ונסגרים. מישהו חרט על הצינור: "רק להשקות את הצמחים".','הטפטוף קצבי. אם תקשיבו, הוא שר בערך "מעוז צור".'],function(){spl=1;blip(700,500,.1);});
    F('shower');}catch(e){}
  /* חדר ילדים: חייל עץ מצדיע */
  try{var s3=gp(11.3,0,-17.0,-PI/2),arm=new T.Group();arm.position.set(.07,.55,0);
    ad(s3,gB,sm(0xc02828,.7),.1,.25,.07,0,.45,0);ad(s3,gB,sm(0x303060,.7),.04,.2,.05,-.03,.2,0);ad(s3,gB,sm(0x303060,.7),.04,.2,.05,.03,.2,0);
    ad(s3,gS,sm(0xf0c8a0,.8),.045,.05,.045,0,.62,0);ad(s3,gC,sm(0x181818,.8),.055,.07,.055,0,.7,0);ad(s3,gC,sm(0xd0a030,.4,.6),.016,.01,.016,0,.75,.0);
    ad(s3,gB,sm(0x5a4028,.8),.2,.04,.14,0,.02,0);s3.add(arm);ad(arm,gB,sm(0xc02828,.7),.035,.15,.035,.02,-.07,0);
    var sal=0;anims.push(function(t){sal=Math.max(0,sal-.012);arm.rotation.z=-sal*2.4*(sal>.1?1:0);});
    item('r20f_soldier',11.2,.5,-17.0,.5,['חייל עץ 🪖. הוא עומד זקוף ומצדיע לכל מי שנכנס לחדר.','החייל מצדיע שוב: "מוכן לקרב סופגניות!"','בבסיס חרוט: "הצבא של סבא, 1962".'],function(){sal=1;blip(600,800,.12);});
    F('soldier');}catch(e){}
  /* ספרייה: גלובוס מסתובב */
  try{var s4=gp(10.9,0,-25.7,0),gl=new T.Group();gl.position.y=1.02;s4.add(gl);
    ad(s4,gC,WM,.16,.02,.16,0,.02,0);ad(s4,gC,WM,.025,.5,.025,0,.27,0);ad(s4,gC,WM,.12,.03,.12,0,.8,0);
    ad(gl,gS,sm(0x2a6aa8,.6),.2,.2,.2,0,0,0);var ln=sm(0x4a9a48,.7);ad(gl,gS,ln,.09,.07,.06,.1,.06,.12);ad(gl,gS,ln,.07,.1,.06,-.12,-.03,.1);ad(gl,gS,ln,.06,.04,.08,.04,.14,-.1);ad(gl,gS,sm(0xf0f0f0,.5),.05,.03,.05,0,.2,0);
    gl.rotation.z=.4;var spin=0;anims.push(function(t){spin=Math.max(0,spin-.01);gl.rotation.y+=.01+spin*.15;});
    item('r20f_globe',10.9,1.0,-25.7,.55,['גלובוס עתיק 🌍. הוא מסתובב לאט, ואפשר לראות עליו גם את ארץ ישראל.','הגלובוס מסתובב מהר. ברגע אחד עברתם חצי עולם.','מישהו סימן בעיגול קטן: "כאן הסופגניות הכי טובות".'],function(){spin=1;blip(300,450,.15);});
    F('globe');}catch(e){}
  /* מוזיקה: חצוצרה על מתלה בקיר */
  try{var s5=gp(11.7,0,-29.2,-PI/2),tr=new T.Group();s5.add(tr);tr.position.set(0,1.6,0);
    ad(tr,gC,BR,.02,.3,.02,0,0,0).rotation.z=PI/2;var bell=ad(tr,gC,BR,.07,.1,.07,.17,0,0);bell.rotation.z=-PI/2;
    ad(tr,gC,BR,.04,.01,.04,-.1,.04,0);ad(tr,gC,BR,.04,.01,.04,-.05,.04,0);ad(tr,gC,BR,.04,.01,.04,0,.04,0);ad(s5,gB,WM,.04,.12,.3,-.02,1.55,0);
    var bl=0;anims.push(function(t){bl=Math.max(0,bl-.015);var k=1+bl*.25*Math.sin(t*30);bell.scale.set(.07*k,.1,.07*k);});
    item('r20f_trumpet',11.5,1.6,-29.2,.5,['חצוצרה מוזהבת 🎺. תקעו בה: טה-טה-טההה!','חצוצרה נוספת מתחילה: זה היה צליל פותח לחג.','לפי התווית, החצוצרה שייכת ללהקת הדודים.'],function(){bl=1;blip(520,660,.2);setTimeout(function(){blip(660,780,.2);},180);});
    F('trumpet');}catch(e){}
  /* משחקים: מגדל קוביות נופל */
  try{var s6=gp(10.4,0,-33.0,0),bks=[],bm=sm(0xc89a5a,.8);
    ad(s6,gB,sm(0x5a3a22,.8),.6,.04,.6,0,.74,0);ad(s6,gB,sm(0x5a3a22,.8),.05,.74,.05,-.25,.37,-.25);ad(s6,gB,sm(0x5a3a22,.8),.05,.74,.05,.25,.37,.25);ad(s6,gB,sm(0x5a3a22,.8),.05,.74,.05,.25,.37,-.25);ad(s6,gB,sm(0x5a3a22,.8),.05,.74,.05,-.25,.37,.25);
    for(var L=0;L<6;L++)for(var k=-1;k<=1;k++){var bq=ad(s6,gB,L%3?bm:sm(0xb88a4a,.8),L%2?.045:.15,.04,L%2?.15:.045,L%2?k*.05:0,.78+L*.042,L%2?0:k*.05);bq.userData={L:L,k:k,x:bq.position.x,z:bq.position.z};bks.push(bq);}
    var fall=0,top=null;anims.push(function(t){if(!fall||!top)return;fall+=.04;top.position.x=top.userData.x+(fall)*.25;top.position.y=Math.max(.78,.78+top.userData.L*.042-fall*fall*.3);top.rotation.z=-fall*.9;if(fall>2.2){top.visible=false;fall=0;top=null;}});
    var ci=0;item('r20f_jenga',10.4,1.0,-33.0,.5,['מגדל קוביות עץ 🧱. מישהו עצר באמצע המשחק, ואף אחד לא מעז לגעת.','קובייה נשמטת מהקומה העליונה בטרטור. המגדל עדיין עומד!','כל הקוביות נשמטו והמגדל התמוטט. מישהו יסדר אותו בבוקר.'],function(){
      if(fall)return;var vis=bks.filter(function(b){return b.visible;});if(!vis.length){bks.forEach(function(b){b.visible=true;b.position.x=b.userData.x;b.rotation.z=0;});return;}
      top=vis[vis.length-1];fall=.01;blip(180,120,.2);});
    F('jenga');}catch(e){}
  /* סדנה: מכונת תפירה עם מחט זזה */
  try{var s7=gp(-11.0,0,-28.9,PI/2),nd,ws=0;
    ad(s7,gB,WM,.6,.04,.4,0,.72,0);ad(s7,gB,WM,.04,.72,.04,-.25,.36,-.15);ad(s7,gB,WM,.04,.72,.04,.25,.36,.15);ad(s7,gB,WM,.04,.72,.04,-.25,.36,.15);ad(s7,gB,WM,.04,.72,.04,.25,.36,-.15);
    ad(s7,gB,sm(0x202428,.4,.5),.28,.04,.14,0,.76,0);ad(s7,gB,sm(0x202428,.4,.5),.06,.2,.1,-.1,.88,0);ad(s7,gB,sm(0x202428,.4,.5),.2,.05,.08,0,.99,0);
    nd=ad(s7,gC,sm(0xd8d8e0,.2,.9),.006,.07,.006,.07,.92,0);ad(s7,gC,sm(0xc82828,.7),.025,.025,.025,.02,1.04,0);ad(s7,gB,sm(0x3a7ad8,.9),.2,.01,.12,.1,.78,.0);
    anims.push(function(t){ws=Math.max(0,ws-.012);nd.position.y=.92+(ws>0?Math.abs(Math.sin(t*30))*.06:0);});
    item('r20f_sewing',-11.0,.95,-28.9,.6,['מכונת תפירה ישנה 🧵. המחט קופצת מעלה ומטה, ופס בד כחול יוצא ממנה.','תק-תק-תק-תק! מכונת התפירה תופרת אות אחת על מעיל החג.','חוט אדום נשאר תקוע במכונה. נראה שמישהו היה כאן לפני שניות.'],function(){ws=1;blip(900,1100,.06);});
    F('sewing');}catch(e){}
  /* מרפסת: כוכב נופל בשמי הלילה */
  try{var s8=gp(0,0,0,0),st=ad(s8,gS,new T.MeshBasicMaterial({color:0xfff2b0}),.06,.06,.06,0,-50,0),tail=ad(s8,gB,new T.MeshBasicMaterial({color:0xfff2b0,transparent:true,opacity:.55}),.5,.015,.015,0,-50,0);
    var sp=0,nx=0;anims.push(function(t){if(!sp){if(t>nx){sp=.001;nx=t+9+Math.random()*6;}else{st.position.y=-50;tail.position.y=-50;return;}}
      sp+=.012;var x=-5-sp*5,y=8.2-sp*2.8,z=-35.4;st.position.set(x,y,z);tail.position.set(x+.3,y+.1,z);tail.rotation.z=.5;
      if(sp>1){sp=0;st.position.y=-50;tail.position.y=-50;}});
    item('r20f_star',-7.6,1.55,-33.4,.7,['כוכב נופל ⭐. הספיקו לבקש משאלה, אבל אל תגידו אותה בקול.','כוכב נוסף מאיר רגע ונעלם. מישהו מלמד אתכם: "המשאלה היא נר נוסף".','שמי החורף צלולים. הכוכב הבא מגיע בעוד כמה שניות.'],function(){nx=0;blip(1500,2200,.25);});
    F('shootingstar');}catch(e){}
  /* חדר שינה: פמוט נר על שידה, להבה מרצדת בלי אור */
  try{var s9=gp(-4.0,0,-20.3,-PI/2),fl=ad(s9,gS,new T.MeshBasicMaterial({color:0xffc040}),.02,.04,.02,0,.99,0),on=true,fm=fl.material;
    ad(s9,gC,BR,.05,.02,.05,0,.76,0);ad(s9,gC,BR,.012,.1,.012,0,.82,0);ad(s9,gC,sm(0xf4ecd0,.8),.015,.06,.015,0,.93,0);
    anims.push(function(t){fl.visible=on;if(on){fl.scale.set(.02+Math.sin(t*14)*.004,.04+Math.sin(t*11)*.008,.02);}});
    item('r20f_candle',-4.0,.95,-20.3,.4,['פמוט עם נר 🕯️. לחיצה מכבה או מדליקה אותו.','נר קטן ששומר על חדר ישן. ללא רוח, בלי להבה.','הנר מתחלף בין כבוי לדולק, כמו מצב הרוח בבוקר.'],function(){on=!on;});
    F('candle');}catch(e){}
});
