addWing('r8_basement', function(C){
/* r8mix: משחק חדש מתחלף 50/50 עם המשחק הקיים בחדר (C.r8force=true כופה את החדש) */
C.r8mix=C.r8mix||function(id,f){C.roomGames=C.roomGames||{};var old=C.roomGames[id];if(!old){C.roomGames[id]=f;return;}var cur=null;
  var w=function(box,done){if(C.r8force||Math.random()<.5){cur=f;return f(box,done);}cur=old;return old(box,done);};
  w.roomId=id;w.solveForTest=function(box){var c=cur||f;if(c.solveForTest)return c.solveForTest(box);};C.roomGames[id]=w;};

  /* ריצה 6: מרתף. שני משחקי חדר חדשים (תזמון, ריבוע לטיני) וחמישה חפצים לחיצים. */
  var T=C.THREE,FY=-3.6,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feats=C.feats||[];C.items=C.items||{};
  function F(s){C.feats.push('r8:basement:'+s);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6),gK=new T.ConeGeometry(1,1,8);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,FY+y,z);g.rotation.y=ry||0;scene.add(g);return g;}
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  function ihit(item,x,y,z,r){var h;C.atY(FY,function(){h=C.mkHit(item,x,y,z,r);});h.material.visible=false;return h;}
  function item(key,x,y,z,r,msgs,fn){C.items[key]=function(){say(key,msgs);C.sfx('pick');if(fn)fn();};ihit(key,x,y,z,r);}
  function blip(a,b,d){try{if(typeof tone==='function'){tone(a,d||.12,'sine',.05,0);tone(b,d||.12,'sine',.04,.08);}}catch(e){}}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
  var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:22px;cursor:pointer;touch-action:manipulation;';
  function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
  function def(id,slug,fn){var last=null;
    var f=function(box,done){var g={dead:false,won:false};last&&(last.dead=true);last=g;
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};fn(box,g);};
    f.roomId=id;f.solveForTest=function(box){if(last&&last.solve)last.solve(box);};C.r8mix(id,f);F('game-'+slug);}
  /* אנימציה אחת משותפת, רצה רק כשהשחקן במרתף ובכל שני פריימים */
  var anims=[],fr=0;
  C.winAnim.push(function(t){
    try{if(typeof camera==='undefined'||camera.position.y>-1.5)return;}catch(e){return;}
    fr++;if(fr&1)return;for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* חדר הדוודים: שלוש עצירות מדויקות של מחוג הלחץ (תזמון) */
  def('b_boiler','pressure',function(box,g){
    head(box,'⏲️ מד הלחץ','המחוג רץ מצד לצד. לחצו "עצור" כשהוא בתוך האזור הירוק. צריך שלוש עצירות מדויקות ברצף, והאזור הולך ומצטמצם.');
    var W=280,zw=[84,62,44],step=0,pos=0,zc=0,t0=Date.now(),tries=0;
    var bar=el('div','position:relative;width:'+W+'px;height:34px;margin:10px auto;border-radius:10px;background:linear-gradient(90deg,#2a6ab0,#b03030);border:2px solid #c79a3b;direction:ltr',null,box);
    var zone=el('div','position:absolute;top:0;height:100%;background:rgba(60,220,90,.65);border-left:2px solid #fff;border-right:2px solid #fff',null,bar);
    var nd=el('div','position:absolute;top:-4px;width:4px;height:42px;background:#fff;border-radius:2px;box-shadow:0 0 6px #fff',null,bar);
    var info=el('div','text-align:center;font-size:14px;margin:4px 0',null,box);
    var stopB=el('button',BTN+'display:block;margin:6px auto;padding:8px 26px;font-size:18px;font-weight:bold','עצור',box);
    function newZone(){zc=Math.round(zw[step]/2+Math.random()*(W-zw[step]));zone.style.width=zw[step]+'px';zone.style.left=(zc-zw[step]/2)+'px';}
    function draw(){info.textContent='עצירות מדויקות: '+step+'/3 · ניסיונות: '+tries;}
    function stop(p){if(g.dead)return;tries++;
      if(Math.abs(p-zc)<=zw[step]/2){step++;C.sfx('ok');if(step>=3){draw();g.win('הלחץ יצב אחרי '+tries+' ניסיונות.');return;}}
      else{step=0;C.sfx('bad');}
      newZone();draw();}
    stopB.onclick=function(){stop(pos);};
    newZone();draw();
    var iv=setInterval(function(){if(g.dead||!bar.isConnected){clearInterval(iv);return;}
      var u=((Date.now()-t0)/1700)%2;pos=(u<1?u:2-u)*W;nd.style.left=(pos-2)+'px';},33);
    g.solve=function(){for(var i=0;i<3;i++)stop(zc);};
  });
  /* חדר הכביסה: ריבוע 4x4 עם ארבעה פריטים, בלי חזרות בשורה ובטור */
  def('b_laundry','square',function(box,g){
    head(box,'🧺 תליית הכביסה','בכל שורה ובכל עמודה חייב להופיע כל אחד מארבעת הפריטים פעם אחת בדיוק. לחצו על משבצת כדי להחליף פריט. המשבצות הזהובות קבועות.');
    var S=['🧦','👕','🧣','🧤'],N=4,pr=shuf([0,1,2,3]),rp=shuf([0,1]).concat(shuf([2,3])),cp=shuf([0,1]).concat(shuf([2,3]));
    var sol=[];for(var r=0;r<N;r++){sol.push([]);for(var c=0;c<N;c++)sol[r].push(pr[(rp[r]+cp[c])%N]);}
    var fixed=shuf([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15]).slice(0,6),cur=[],btns=[];
    for(var i=0;i<16;i++)cur.push(fixed.indexOf(i)>=0?sol[Math.floor(i/4)][i%4]:-1);
    var grid=el('div','display:grid;grid-template-columns:repeat(4,58px);gap:6px;justify-content:center;direction:ltr',null,box);
    var info=el('div','text-align:center;font-size:14px;margin-top:8px',null,box);
    function bad(i){var r=Math.floor(i/4),c=i%4,v=cur[i];if(v<0)return false;for(var k=0;k<4;k++){if(k!==c&&cur[r*4+k]===v)return true;if(k!==r&&cur[k*4+c]===v)return true;}return false;}
    function ok(){for(var i=0;i<16;i++)if(cur[i]<0||bad(i))return false;return true;}
    function draw(){var cf=0;btns.forEach(function(b,i){b.textContent=cur[i]<0?'·':S[cur[i]];var bd=bad(i);if(bd)cf++;
      b.style.background=fixed.indexOf(i)>=0?'rgba(224,176,48,.3)':bd?'rgba(200,50,50,.4)':'rgba(255,255,255,.1)';});info.textContent=cf?'יש כפילויות באדום':'בסדר עד עכשיו';}
    for(var j=0;j<16;j++)(function(i){var b=el('button',BTN+'width:58px;height:58px;font-size:26px',null,grid);btns.push(b);
      b.onclick=function(){if(g.dead||fixed.indexOf(i)>=0)return;cur[i]=(cur[i]+2)%5-1;C.sfx('pick');draw();if(ok())setTimeout(function(){g.win('כל הכביסה נתלתה בלי כפילויות.');},300);};})(j);
    draw();
    g.solve=function(){for(var i=0;i<16;i++){if(fixed.indexOf(i)<0){var want=sol[Math.floor(i/4)][i%4],n=0;while(cur[i]!==want&&n++<6)btns[i].click();}}};
  });

  /* ===== חפצים ===== */
  /* יקב: פטריות זוהרות בפינה */
  try{var s1=gp(-13.2,0,28.7,0);s1.scale.set(1.5,1.5,1.5),pm=new T.MeshBasicMaterial({color:0x40ff90,transparent:true,opacity:.9}),stm=sm(0xd8d0b8,.9);
    [[0,0,.09,.06],[.16,.08,.06,.04],[-.1,.14,.07,.05],[.08,-.13,.05,.035]].forEach(function(m){
      ad(s1,gC,stm,.015,m[2]*1.0,.015,m[0],m[2]/2,m[1]);ad(s1,gS,pm,m[3],m[3]*.7,m[3],m[0],m[2],m[1]);});
    anims.push(function(t){pm.opacity=.6+.3*Math.sin(t*1.7);});
    item('r8b_mushrooms',-13.1,.15,28.7,.6,['פטריות זוהרות בירוק 🍄. הן גדלות רק איפה שאין שמש.','הפטריות מהבהבות לאט. אל תאכלו אותן, אפילו אם הן נראות טעימות.','הכובעים הקטנים מאירים עיגול על הרצפה. יקב עם תאורה טבעית.'],function(){blip(700,1000,.1);});
    F('mushrooms');}catch(e){}
  /* דוודים: ארגז כלים שנפתח */
  try{var s2=gp(-3.15,0,26.2,PI/2),lid=new T.Group();
    var red=sm(0xa02820,.6,.2),stl=sm(0x9a9aa2,.4,.8);
    ad(s2,gB,red,.5,.16,.2,0,.08,0);ad(s2,gB,sm(0x201010,.9),.46,.02,.16,0,.165,0);
    lid.position.set(0,.17,-.1);s2.add(lid);ad(lid,gB,red,.5,.03,.2,0,0,.1);ad(lid,gB,stl,.2,.02,.02,0,.04,.1);
    ad(s2,gB,stl,.02,.02,.26,.1,.2,0).rotation.y=.3;ad(s2,gC,stl,.025,.0125,.025,.1,.18,.12);
    var openUntil=0,wantOpen=0;anims.push(function(t){if(wantOpen){openUntil=t+2;wantOpen=0;}lid.rotation.x+=(((openUntil>t)?-1.2:0)-lid.rotation.x)*.2;});
    item('r8b_toolbox',-3.15,.25,26.2,.55,['ארגז כלים אדום 🧰. בפנים מפתח ברגים אחד ועוד הרבה חלודה.','המכסה נפתח בחריקה, ויש שם רק ברגים שאף אחד לא יודע לאן הם שייכים.','על הארגז כתוב בטוש: "לא לשאול ללא רשות". הכלים עדיין חסרים.'],function(){wantOpen=1;blip(300,260,.1);});
    F('toolbox');}catch(e){}
  /* מסדרון: רובוט פח עם מפתח סיבוב */
  try{var s5=gp(10.5,0,19.8,0),rb=new T.Group(),tin=sm(0x7a8aa0,.4,.7),key=null,wind=0;
    s5.add(rb);ad(rb,gB,tin,.16,.2,.1,0,.2,0);ad(rb,gB,tin,.12,.1,.09,0,.37,0);
    ad(rb,gS,new T.MeshBasicMaterial({color:0xffe060}),.012,.012,.012,-.03,.38,.05);ad(rb,gS,new T.MeshBasicMaterial({color:0xffe060}),.012,.012,.012,.03,.38,.05);
    ad(rb,gB,tin,.03,.12,.03,-.11,.2,0);ad(rb,gB,tin,.03,.12,.03,.11,.2,0);
    var lg=[ad(rb,gB,sm(0x3a3a42,.5,.5),.05,.1,.06,-.04,.05,0),ad(rb,gB,sm(0x3a3a42,.5,.5),.05,.1,.06,.04,.05,0)];
    key=ad(rb,gB,sm(0xc79a3b,.4,.7),.08,.02,.01,0,.22,-.06);ad(rb,gC,sm(0xc79a3b,.4,.7),.01,.03,.01,0,.21,-.055).rotation.x=PI/2;
    var ang=0;anims.push(function(t){wind=Math.max(0,wind-.004);var sp=.012+wind*.03;ang+=sp;rb.position.set(Math.cos(ang)*.45,0,Math.sin(ang)*.45);rb.rotation.y=-ang;
      key.rotation.z=t*(2+wind*10);lg[0].position.y=.05+Math.abs(Math.sin(t*8*(1+wind)))*.025;lg[1].position.y=.05+Math.abs(Math.cos(t*8*(1+wind)))*.025;});
    item('r8b_robot',10.5,.3,19.8,.7,['רובוט פח קטן 🤖. מפתח הסיבוב בגב מסתובב והוא הולך במעגל.','פיפ! הרובוט מסתובב מהר, ואז מאט כמו כולנו אחרי סופגנייה.','על הרובוט מודבק פתק: "מוצר ישן, עובד מצוין".'],function(){wind=1;blip(900,600,.08);});
    F('robot');}catch(e){}
});
