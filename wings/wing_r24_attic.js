addWing('r24_attic', function(C){
  /* ריצה 24: עליית גג. שני משחקי חדר (חוגות מחוברות, כיוון העדשה) וחמישה חפצים. בלי אורות ובלי צללים. */
  var T=C.THREE,FY=7.2,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feats=C.feats||[];C.items=C.items||{};
  function F(s){C.feats.push('r24:attic:'+s);}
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
  function blip(a,b,d){try{if(typeof tone==='function'){tone(a,d||.12,'sine',.05,0);tone(b,d||.12,'sine',.04,.08);}}catch(e){console.error('r24err',e.message);}}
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
  /* אולם הכניסה: ארבע חוגות מחוברות. לחיצה מקדמת את החוגה ואת שכנתה. */
  def('attic_hall','dials',function(box,g){
    head(box,'🔐 חוגות הסביבון','ארבע חוגות, ולכל אחת ארבעה סמלים. לחיצה על חוגה מקדמת אותה ואת החוגה שמימינה (האחרונה מקדמת גם את הראשונה). הביאו את כולן לנר 🕯️.');
    var SY=['🕯️','🔥','✨','🕎'],v=[0,0,0,0],taps=[0,0,0,0],n=0,i;
    function step(k){v[k]=(v[k]+1)%4;v[(k+1)%4]=(v[(k+1)%4]+1)%4;}
    for(i=0;i<7;i++){var k=Math.floor(Math.random()*4);step(k);taps[k]++;}
    if(v.every(function(x){return x===0;})){step(0);taps[0]++;}
    var row=el('div','display:flex;gap:8px;justify-content:center;direction:rtl;margin:10px 0',null,box),bs=[];
    for(i=0;i<4;i++)(function(k){var b=el('button',BTN+'width:64px;height:64px;font-size:30px',null,row);b.onclick=function(){tap(k);};bs.push(b);})(i);
    var info=el('div','text-align:center;font-size:14px;margin-top:6px',null,box);
    function draw(){for(var k=0;k<4;k++){bs[k].textContent=SY[v[k]];bs[k].style.background=v[k]===0?'rgba(120,200,120,.3)':'rgba(255,255,255,.1)';}info.textContent='לחיצות: '+n;}
    function tap(k){if(g.dead)return;step(k);taps[k]=(taps[k]+1)%4;n++;C.sfx('pick');draw();
      if(v.every(function(x){return x===0;}))g.win('החוגות התיישרו אחרי '+n+' לחיצות.');}
    draw();
    g.solve=function(){for(var k=0;k<4;k++){var c=(4-taps[k])%4;while(c-->0&&!g.won)tap(k);}};
  });
  /* המצפה: כיוון העדשה. עצרו את הסמן באזור הירוק שלוש פעמים ברצף. */
  def('attic_obs','focus',function(box,g){
    head(box,'🔍 כיוון העדשה','סמן נע על פני סרגל העדשה. לחצו "עצרו" כשהוא בתוך האזור הירוק. צריך שלוש פגיעות ברצף, ופספוס מאפס את הספירה.');
    var W=260,zw=60,zx=0,pos=0,dir=1,hits=0,sp=3.2;
    var bar=el('div','position:relative;width:'+W+'px;height:34px;margin:12px auto;border:3px solid #c79a3b;border-radius:10px;background:rgba(255,255,255,.07);direction:ltr;overflow:hidden',null,box);
    var zone=el('div','position:absolute;top:0;bottom:0;width:'+zw+'px;background:rgba(90,200,120,.45)',null,bar);
    var mk=el('div','position:absolute;top:0;bottom:0;width:6px;background:#ffe9b0;border-radius:3px',null,bar);
    var info=el('div','text-align:center;font-size:16px;margin:6px 0',null,box);
    var btn=el('button',BTN+'display:block;margin:8px auto;width:160px;height:56px;font-size:20px','עצרו',box);
    function newZone(){zx=Math.floor(20+Math.random()*(W-zw-40));zone.style.left=zx+'px';}
    function draw(){info.textContent='פגיעות ברצף: '+hits+' מתוך 3';}
    newZone();draw();
    var iv=setInterval(function(){if(g.dead||!box.isConnected){clearInterval(iv);return;}pos+=dir*sp;if(pos<=0){pos=0;dir=1;}if(pos>=W-6){pos=W-6;dir=-1;}mk.style.left=pos+'px';},30);
    function stop(){if(g.dead)return;var c=pos+3;
      if(c>=zx&&c<=zx+zw){hits++;C.sfx('pick');sp+=.8;}else{hits=0;sp=3.2;C.sfx('bad');}
      draw();if(hits>=3){clearInterval(iv);g.win('העדשה מכוונת, התמונה חדה.');}else newZone();}
    btn.onclick=stop;
    g.solve=function(){while(!g.won){var c=zx+zw/2;pos=c-3;stop();}};
  });

  /* ===== חפצים ===== */
  /* הגניזה: נבל קטן, הנימים רוטטים */
  try{var h1=gp(11.1,0,-38.7,-PI/2),str=[];
    ad(h1,gB,sm(0x6a4020,.8),.34,.04,.2,0,.03,0);ad(h1,gB,sm(0x7a4a28,.8),.03,.62,.03,.15,.34,0);ad(h1,gB,sm(0x7a4a28,.8),.03,.62,.03,-.15,.34,0).rotation.z=0;
    ad(h1,gB,sm(0x8a5a30,.8),.34,.035,.035,0,.66,0);
    for(var q=0;q<5;q++)str.push(ad(h1,gB,sm(0xe8d090,.4,.5),.006,.5-q*.02,.006,-.1+q*.05,.38-q*.01,0));
    var vib=0;anims.push(function(t){vib=Math.max(0,vib-.02);for(var i=0;i<5;i++)str[i].position.z=Math.sin(t*40+i)*.012*Math.min(1,vib);});
    item('r24a_harp',11.1,.4,-38.7,.5,['נבל קטן מעץ 🎶. הנימים רוטטים ברכות כשנוגעים בהן.','צליל זך נשמע בחלל. היונים בלול מרימות ראש.','על המסגרת חרוט: "נגנו לאט, הנרות מקשיבים".'],function(){vib=1;blip(520,780,.3);});
    F('harp');}catch(e){console.error('r24err',e.message);}
  /* הלול: נוצות נושרות באיטיות */
  try{var f1=gp(-1.9,0,-48.2,0),fe=[];
    for(var w=0;w<3;w++){var fg=new T.Group();f1.add(fg);ad(fg,gS,sm(w?0xe8e0d0:0xb8a890,.9),.025,.004,.08,0,0,0);ad(fg,gB,sm(0x706050,.9),.004,.004,.15,0,0,0);fe.push(fg);}
    ad(f1,gC,sm(0x5a3a20,.8),.02,.04,.02,0,.02,0);
    var wh=0;anims.push(function(t){wh=Math.max(0,wh-.01);for(var i=0;i<3;i++){var ph=((t*.12+i/3)%1);fe[i].position.set(Math.sin(t*1.3+i*2)*.12*(1+wh*2),1.9-ph*1.85,Math.cos(t*1.1+i)*.08);fe[i].rotation.set(Math.sin(t*2+i)*.5,t*(.6+wh*3),Math.cos(t*1.7+i)*.5);}});
    item('r24a_feathers',-1.9,.8,-48.2,.7,['נוצות ינשוף צפות באוויר 🪶. הן יורדות לאט, כאילו הזמן עוצר כאן.','הנוצות מסתחררות ושוב נרגעות. מישהו כאן עורך תספורת לינשוף.','אחת הנוצות נוחתת על הכתף שלכם ונעלמת.'],function(){wh=1;blip(900,600,.12);});
    F('feathers');}catch(e){console.error('r24err',e.message);}
  /* המצפה: ברומטר על הקיר */
  try{var b1=gp(6.2,0,-45.58,0),nd=new T.Group();nd.position.set(0,1.5,.05);b1.add(nd);
    ad(b1,gC,sm(0x6a4a28,.7),.15,.03,.15,0,1.5,.02).rotation.x=PI/2;ad(b1,gC,sm(0xeee6d0,.6),.12,.01,.12,0,1.5,.04).rotation.x=PI/2;
    ad(nd,gB,sm(0x902020,.5),.008,.1,.004,0,.04,.02);ad(b1,gS,sm(0xc8a030,.4,.7),.015,.015,.015,0,1.5,.07);
    var bt=0,ba=-.4;anims.push(function(t){bt=Math.max(0,bt-.01);nd.rotation.z=ba+Math.sin(t*.5)*.1+(bt>0?Math.sin(t*14)*bt*.6:0);});
    item('r24a_barometer',6.2,1.5,-45.5,.4,['ברומטר ישן על הקיר 🌡️. המחוג מצביע על "סוער, אך חם בפנים".','המחוג מתנדנד ואז נרגע. לפי הברומטר, מחר יהיה יום חנוכה.','על הלוח כתוב באותיות קטנות: "לא להקיש על הזכוכית".'],function(){bt=1;ba=-.4+(Math.random()-.5)*.8;blip(330,440,.15);});
    F('barometer');}catch(e){console.error('r24err',e.message);}
  /* המחבוא: קדרה מבעבעת */
  try{var c1=gp(-10.7,0,-50.7,0),bb=[],gl=sm(0x70e070,.4,0,0x20a020);
    ad(c1,gS,sm(0x222222,.5,.5),.28,.2,.28,0,.22,0);ad(c1,gC,gl,.22,.01,.22,0,.4,0);
    [[-.2,0],[.2,0],[0,.2]].forEach(function(d){ad(c1,gC,sm(0x222222,.5,.5),.02,.1,.02,d[0],.05,d[1]);});
    for(var z=0;z<4;z++)bb.push(ad(c1,gS,gl,.03,.03,.03,0,.42,0));
    var bo=0;anims.push(function(t){bo=Math.max(0,bo-.008);for(var i=0;i<4;i++){var ph=((t*(.5+bo)+i/4)%1);bb[i].position.set(Math.sin(i*2.3)*.12,.42+ph*.4*(1+bo),Math.cos(i*1.7)*.1);bb[i].scale.setScalar(.03*(1-ph*.5));}});
    item('r24a_cauldron',-10.7,.35,-50.7,.55,['קדרה מבעבעת 🧪. משהו ירוק מתבשל בה, ולמרבה המזל זה לא מרק.','הבועות מתגברות וניתזות. הריח כמו סופגניות שנשכחו מאז הקיץ.','על הקדרה פתק: "רק לשימוש מכבים מוסמכים".'],function(){bo=1;blip(180,260,.25);});
    F('cauldron');}catch(e){console.error('r24err',e.message);}
  /* אולם הכניסה: נברשת נרות תלויה מהתקרה, מתנדנדת בעדינות */
  try{var c0=gp(-1.0,0,-38.6,0),ch=new T.Group();ch.position.y=1.9;c0.add(ch);var fls=[],fm=sm(0xffc060,.5,0,0xff9020);
    ad(ch,gC,sm(0x2a2a2a,.6,.6),.006,.3,.006,0,.15,0);ad(ch,gC,sm(0x7a5a2a,.5,.7),.17,.015,.17,0,0,0);
    for(var u=0;u<5;u++){var an=u/5*PI*2;ad(ch,gC,sm(0xeee0c0,.8),.014,.05,.014,Math.cos(an)*.15,.05,Math.sin(an)*.15);fls.push(ad(ch,gS,fm,.014,.026,.014,Math.cos(an)*.15,.11,Math.sin(an)*.15));}
    var sw2=0;anims.push(function(t){sw2=Math.max(0,sw2-.006);ch.rotation.z=Math.sin(t*1.2)*(.03+sw2*.25);ch.rotation.x=Math.cos(t*.9)*(.02+sw2*.15);for(var i=0;i<5;i++)fls[i].scale.y=.026+Math.sin(t*11+i*2)*.006;});
    item('r24a_chandelier',-1.0,1.9,-38.6,.6,['נברשת נרות קטנה 🕯️. חמש להבות רוקדות בתקרת הגג.','הנברשת מתנדנדת בעדינות והצללים רוקדים על הקורות.','על השרשרת תלוי פתק: "חמישה נרות, והשישי בדרך".'],function(){sw2=1;blip(700,900,.2);});
    F('chandelier');}catch(e){console.error('r24err',e.message);}
});
