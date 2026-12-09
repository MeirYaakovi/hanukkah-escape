addWing('r21_attic', function(C){
  /* ריצה 21: עליית גג. שני משחקי חדר (מתלה המעילים, טבעות השמיים) וחמישה חפצים. בלי אורות ובלי צללים. */
  var T=C.THREE,FY=7.2,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feats=C.feats||[];C.items=C.items||{};
  function F(s){C.feats.push('r21:attic:'+s);}
  var mix=C.r8mix||function(id,f){var old=C.roomGames[id];if(!old){C.roomGames[id]=f;return;}var cur=null;
    var w=function(box,done){if(C.r8force||Math.random()<.5){cur=f;return f(box,done);}cur=old;return old(box,done);};
    w.roomId=id;w.solveForTest=function(box){var c=cur||f;if(c.solveForTest)return c.solveForTest(box);};C.roomGames[id]=w;};
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6),gP=new T.PlaneGeometry(1,1);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);p.add(o);return o;}
  function gp(x,y,z,ry,by){var g=new T.Group();g.position.set(x,(by==null?FY:by)+y,z);g.rotation.y=ry||0;scene.add(g);return g;}
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  function ihit(item,x,y,z,r,by){var h;C.atY(by==null?FY:by,function(){h=C.mkHit(item,x,y,z,r);});h.material.visible=false;return h;}
  function item(key,x,y,z,r,msgs,fn,by){C.items[key]=function(){say(key,msgs);C.sfx('pick');if(fn)fn();};ihit(key,x,y,z,r,by);}
  function blip(a,b,d){try{if(typeof tone==='function'){tone(a,d||.12,'sine',.05,0);tone(b,d||.12,'sine',.04,.08);}}catch(e){}}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:22px;cursor:pointer;touch-action:manipulation;';
  function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
  function def(id,slug,fn){var last=null;
    var f=function(box,done){var g={dead:false,won:false};last&&(last.dead=true);last=g;
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};fn(box,g);};
    f.roomId=id;f.solveForTest=function(box){if(last&&last.solve)last.solve(box);};mix(id,f);F('game-'+slug);}
  var anims=[],fr=0;
  C.winAnim.push(function(t){
    try{if(typeof camera==='undefined'||camera.position.y<4.5||camera.position.z>-34.05)return;}catch(e){return;}
    fr++;if(fr&1)return;for(var i=0;i<anims.length;i++)anims[i](t);});
  function sign(txt,w,h,x,y,z,ry){var t=C.canvasTex(512,Math.round(512*h/w),function(c,cw,ch){c.fillStyle='#2a1a0e';c.fillRect(0,0,cw,ch);c.strokeStyle='#d8a64a';c.lineWidth=6;c.strokeRect(6,6,cw-12,ch-12);
    c.fillStyle='#ffe9b0';c.textAlign='center';c.textBaseline='middle';var fs=46,ls=txt.split('\n');c.font='bold '+fs+'px Arial, sans-serif';
    ls.forEach(function(l){while(c.measureText(l).width>cw-50&&fs>16){fs-=2;c.font='bold '+fs+'px Arial, sans-serif';}});
    ls.forEach(function(l,i){c.fillText(l,cw/2,ch/2+(i-(ls.length-1)/2)*fs*1.15);});});
    var m=new T.Mesh(gP,new T.MeshStandardMaterial({map:t,roughness:.7}));m.scale.set(w,h,1);m.position.set(x,FY+y,z);m.rotation.y=ry||0;scene.add(m);return m;}

  /* ===== משחקים ===== */
  /* אולם הכניסה: מיון מעילים לפי אורך בהחלפות שכנים */
  def('attic_hall','coats',function(box,g){
    head(box,'🧥 מתלה המעילים','שישה מעילים תלויים בסדר מבולבל. סדרו אותם מהקצר לארוך משמאל לימין. לחצו על מעיל ואז על שכנו כדי להחליף ביניהם.');
    var A=[1,2,3,4,5,6],i,sel=-1,n=0,cols=['#8a4a3a','#4a6a8a','#6a8a4a','#8a6a2a','#6a4a7a','#4a8a7a'];
    do{A.sort(function(){return Math.random()-.5;});}while(A.every(function(v,k){return v===k+1;}));
    var row=el('div','display:flex;gap:8px;justify-content:center;align-items:flex-start;direction:ltr;height:150px;margin:8px 0',null,box),bs=[];
    var info=el('div','text-align:center;font-size:14px',null,box);
    for(i=0;i<6;i++)(function(k){var b=el('button',BTN+'width:44px;padding:0;border-radius:6px 6px 10px 10px;font-size:15px;font-weight:bold',null,row);b.onclick=function(){tap(k);};bs.push(b);})(i);
    function draw(){for(var k=0;k<6;k++){var b=bs[k];b.style.height=(30+A[k]*20)+'px';b.style.background=cols[A[k]-1];b.style.outline=sel===k?'3px solid #ffe9b0':'none';b.textContent=A[k];}info.textContent='החלפות: '+n;}
    function ok(){return A.every(function(v,k){return v===k+1;});}
    function tap(k){if(g.dead)return;if(sel<0){sel=k;C.sfx('pick');draw();return;}
      if(Math.abs(sel-k)!==1){sel=k;C.sfx('bad');draw();return;}
      var t=A[sel];A[sel]=A[k];A[k]=t;sel=-1;n++;C.sfx('pick');draw();if(ok())g.win('המעילים מסודרים אחרי '+n+' החלפות.');}
    draw();
    g.solve=function(){var sw=true;while(sw&&!g.won){sw=false;for(var k=0;k<5&&!g.won;k++)if(A[k]>A[k+1]){sel=k;tap(k+1);sw=true;}}};
  });
  /* המצפה: שלוש טבעות שמיים מקושרות */
  def('attic_obs','rings',function(box,g){
    head(box,'🔭 טבעות השמיים','שלוש טבעות מסתובבות. כל כפתור מזיז שתי טבעות סמוכות בצעד אחד. הביאו את שלושתן ל-🌙.');
    var SY=['🌙','⭐','🕯️','🔥','🌟','☄️'],ca=1+Math.floor(Math.random()*5),cb=Math.floor(Math.random()*6),cc=Math.floor(Math.random()*6);
    var r=[(ca+cc)%6,(ca+cb)%6,(cb+cc)%6],t=[0,0,0],n=0;
    if(r.every(function(v){return v===0;})){ca=1;cb=0;cc=0;r=[1,1,0];}
    var row=el('div','display:flex;gap:14px;justify-content:center;direction:ltr;margin:10px 0',null,box),rs=[];
    for(var i=0;i<3;i++)rs.push(el('div','width:64px;height:64px;border-radius:50%;border:3px solid #c79a3b;background:rgba(255,255,255,.08);display:flex;align-items:center;justify-content:center;font-size:30px',null,row));
    var info=el('div','text-align:center;font-size:14px;margin:6px 0',null,box),bar=el('div','display:grid;grid-template-columns:repeat(3,1fr);gap:6px;direction:ltr',null,box);
    var BS='min-height:48px;border-radius:10px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:14px;cursor:pointer;touch-action:manipulation;';
    function draw(){for(var k=0;k<3;k++)rs[k].textContent=SY[r[k]];info.textContent='מהלכים: '+n;}
    var pr=[[0,1],[1,2],[2,0]];
    function press(k){if(g.dead)return;r[pr[k][0]]=(r[pr[k][0]]+1)%6;r[pr[k][1]]=(r[pr[k][1]]+1)%6;t[k]++;n++;C.sfx('pick');draw();
      if(r.every(function(v){return v===0;}))g.win('הטבעות מיושרות ב-'+n+' מהלכים.');}
    ['טבעות 1 ו-2','טבעות 2 ו-3','טבעות 3 ו-1'].forEach(function(l,k){el('button',BS,l,bar).onclick=function(){press(k);};});
    draw();
    g.solve=function(){var need=[(6-(ca+t[0])%6)%6,(6-(cb+t[1])%6)%6,(6-(cc+t[2])%6)%6];
      for(var k=0;k<3;k++)for(var j=0;j<need[k]&&!g.won;j++)press(k);};
  });

  /* ===== חפצים ===== */
  /* אולם הכניסה: מגדלת על שולחן קטן, הברק מתנדנד */
  try{var s1=gp(-2.15,0,-39.3,PI/2),gl;
    ad(s1,gB,sm(0x6a4526,.8),.5,.04,.4,0,.5,0);[[-.2,-.15],[.2,-.15],[-.2,.15],[.2,.15]].forEach(function(d){ad(s1,gB,sm(0x5a3a20,.8),.04,.5,.04,d[0],.25,d[1]);});
    var lens=new T.Group();lens.position.set(0,.55,0);s1.add(lens);ad(lens,gC,sm(0x8a6a30,.5,.6),.012,.1,.012,.1,.05,0).rotation.z=.9;
    ad(lens,gB,sm(0x8a6a30,.5,.6),.12,.12,.012,0,.18,0);var gm=new T.MeshStandardMaterial({color:0xbfe0f0,roughness:.1,metalness:.1,transparent:true,opacity:.45});ad(lens,gB,gm,.1,.1,.014,0,.18,0);
    var gl=ad(lens,gS,sm(0xffffff,.5,0,0xffffff),.012,.012,.012,0,.18,.012);var gt=0;
    anims.push(function(t){gt=Math.max(0,gt-.01);lens.rotation.z=Math.sin(t*(gt>0?7:.8))*(gt>0?gt*.5:.05);gl.position.x=Math.sin(t*(gt>0?6:1.3))*.035;gl.scale.setScalar(.012+(gt>0?.01:0));});
    item('r21t_lens',-2.15,.7,-39.3,.5,['מגדלת פליז על שולחן קטן 🔎. דרכה כל גרגר אבק נראה כמו סלע.','הברק רץ על הזכוכית. מי שמסתכל דרכה רואה את הרמזים גדולים יותר, ואת הדאגות גם.','על הידית חרוט: "מי שמסתכל מקרוב, מוצא".'],function(){gt=1;blip(1000,1500,.1);});
    F('lens');}catch(e){}
  /* המצפה: כדור בדולח עם כוכב מסתובב */
  try{var s2=gp(6.0,0,-45.2,0),cs=new T.Group();
    ad(s2,gC,sm(0x4a3a2a,.8),.12,.5,.12,0,.25,0);ad(s2,gC,sm(0xc8a030,.4,.6),.16,.03,.16,0,.52,0);
    var ballM=new T.MeshStandardMaterial({color:0x8070c0,roughness:.1,transparent:true,opacity:.55,emissive:0x201040});ad(s2,gS,ballM,.15,.15,.15,0,.7,0);
    cs.position.set(0,.7,0);s2.add(cs);var st=ad(cs,gS,sm(0xffe070,.4,0,0xaa8800),.025,.025,.025,.07,0,0);ad(cs,gS,sm(0xffffff,.4,0,0x888888),.015,.015,.015,-.06,.03,.03);
    var sp=1;anims.push(function(t){sp+=(1-sp)*.03;cs.rotation.y=t*sp*1.2;cs.rotation.x=Math.sin(t*.7)*.4;ballM.emissive.setHex(sp>2?0x6050c0:0x201040);});
    item('r21t_crystal',6.0,.7,-45.2,.5,['כדור בדולח על כן 🔮. בפנים כוכב קטן מסתובב לאט.','הכדור זוהר סגול והכוכב מזדרז. מבטיח לא לנבא את תוצאות המבחן.','בכדור נראה רגע נר בודד, ואז ענן. כנראה בסדר.'],function(){sp=5;blip(700,1300,.2);});
    F('crystal');}catch(e){}
  /* לול: ציפור מכנית עם מפתח סיבוב */
  try{var s3=gp(1.9,0,-49.9,0),bd=new T.Group(),wl,wr,hd;
    ad(s3,gB,sm(0x6a4526,.8),.34,.16,.26,0,.08,0);bd.position.set(0,.16,0);s3.add(bd);
    ad(bd,gS,sm(0x3a7a9a,.4,.5),.1,.07,.14,0,.1,0);hd=ad(bd,gS,sm(0x3a7a9a,.4,.5),.045,.045,.045,0,.19,-.1);ad(hd,gB,sm(0xe0a030,.4),.2,.2,.9,0,0,-1);
    wl=ad(bd,gB,sm(0x2a5a7a,.5,.4),.01,.04,.1,-.1,.12,0);wr=ad(bd,gB,sm(0x2a5a7a,.5,.4),.01,.04,.1,.1,.12,0);
    var key=ad(s3,gB,sm(0xc8a030,.4,.6),.1,.015,.02,.19,.12,0);var wd=0;
    anims.push(function(t){wd=Math.max(0,wd-.008);var a=wd>0?Math.sin(t*20)*.7*Math.min(1,wd*3):0;wl.rotation.z=a;wr.rotation.z=-a;hd.position.y=.19+(wd>0?Math.abs(Math.sin(t*9))*.03:0);key.rotation.x=wd>0?t*6:0;bd.rotation.y=wd>0?Math.sin(t*4)*.3:0;});
    item('r21t_windbird',1.9,.3,-49.9,.5,['ציפור מכנית כחולה 🐦. מפתח קטן בצד הקופסה, עדיין שלם.','המפתח מסתובב, הכנפיים מנופפות והציפור מצייצת בצליל פח. היונים מביטות בקנאה.','על התחתית חרוט: "מכונה שמזכירה שגם חכם צריך להתעורר".'],function(){wd=1;blip(1400,1900,.15);});
    F('windbird');}catch(e){}
  /* מחסן: קומקום נחושת עם אדים ומכסה מקרקש */
  try{var s4=gp(-4.0,0,-42.4,0),lid2,steam=[];
    ad(s4,gB,sm(0x6a4526,.8),.5,.5,.5,0,.25,0);ad(s4,gS,sm(0xb87a3a,.35,.7),.14,.1,.14,0,.58,0);ad(s4,gC,sm(0xb87a3a,.35,.7),.05,.05,.05,0,.68,0);
    lid2=ad(s4,gS,sm(0xb87a3a,.35,.7),.035,.02,.035,0,.72,0);ad(s4,gC,sm(0xb87a3a,.35,.7),.012,.1,.012,.14,.62,0).rotation.z=-.8;ad(s4,gB,sm(0x3a2a1a,.8),.01,.1,.015,-.15,.6,0);
    for(var q=0;q<3;q++)steam.push(ad(s4,gS,sm(0xffffff,1),.02,.02,.02,0,.8,0));var kh=0;
    anims.push(function(t){kh=Math.max(0,kh-.006);for(var i=0;i<3;i++){var ph=((t*.35+i/3)%1);steam[i].position.set(Math.sin(t*1.8+i*2)*.05,.78+ph*.4,0);steam[i].scale.setScalar(.02+ph*.03*(1+kh*2));}lid2.position.y=.72+(kh>0?Math.abs(Math.sin(t*25))*.02:0);});
    item('r21t_kettle',-4.0,.6,-42.4,.5,['קומקום נחושת על ארגז ☕. עדיין חם, למרות שאף אחד לא הדליק אותו.','המכסה מקרקש והאדים מתפתלים. מישהו מכין תה לחצות.','ליד הקומקום ספל ריק ופתק: "סבתא אמרה שמים רותחים פותרים כמעט הכל".'],function(){kh=1;blip(400,800,.2);});
    F('kettle');}catch(e){}
  /* מחבוא: פרוכת רקומה שמתנדנדת */
  try{var s5=gp(-3.5,0,-49.2,-PI/2,FY+.6),cu=new T.Group();s5.add(cu);cu.position.set(0,1.5,0);
    ad(s5,gC,sm(0x8a6a30,.5,.6),.02,.7,.02,0,1.52,0).rotation.z=PI/2;
    var ctx=C.canvasTex(256,384,function(c,cw,ch){c.fillStyle='#5a1a2a';c.fillRect(0,0,cw,ch);c.strokeStyle='#d8a64a';c.lineWidth=8;c.strokeRect(10,10,cw-20,ch-20);c.fillStyle='#d8a64a';
      for(var i=0;i<9;i++){var x=cw/2+(i-4)*22;c.fillRect(x-4,ch*.45,8,ch*.3-(i===4?0:20));c.beginPath();c.arc(x,ch*.4,i===4?10:7,0,7);c.fill();}c.fillRect(30,ch*.78,cw-60,8);});
    var cm=new T.Mesh(gP,new T.MeshStandardMaterial({map:ctx,roughness:.9,side:T.DoubleSide}));cm.scale.set(.7,1,1);cm.position.y=-.5;cu.add(cm);
    var cw2=0;anims.push(function(t){cw2=Math.max(0,cw2-.008);cu.rotation.z=Math.sin(t*(cw2>0?5:.6))*(cw2>0?cw2*.12:.012);});
    item('r21t_parochet',-3.5,.9,-49.2,.6,['פרוכת קטיפה רקומה 🕎. תשע נרות זהובים על רקע בורדו.','הפרוכת מתנופפת כאילו מישהו עבר מאחוריה. כנראה רק הרוח.','בפינה רקום בחוט דק: "לכבוד הנס, בידיים של סבתא".'],function(){cw2=1;blip(300,450,.2);},FY+.6);
    F('parochet');}catch(e){}
});
