addWing('r24_basement', function(C){
  /* ריצה 24: מרתף. שני משחקי חדר (עצירת המטוטלת, מיון הפחמים) וחמישה חפצים. בלי אורות ובלי צללים, מש'ים בודדים. */
  var T=C.THREE,FY=-3.6,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feats=C.feats||[];C.items=C.items||{};
  function F(s){C.feats.push('r24:basement:'+s);}
  var mix=C.r8mix||function(id,f){var old=C.roomGames[id];if(!old){C.roomGames[id]=f;return;}var cur=null;
    var w=function(box,done){if(C.r8force||Math.random()<.5){cur=f;return f(box,done);}cur=old;return old(box,done);};
    w.roomId=id;w.solveForTest=function(box){var c=cur||f;if(c.solveForTest)return c.solveForTest(box);};C.roomGames[id]=w;};
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,FY+y,z);g.rotation.y=ry||0;scene.add(g);return g;}
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  function ihit(item,x,y,z,r){var h;C.atY(FY,function(){h=C.mkHit(item,x,y,z,r);});h.material.visible=false;return h;}
  function item(key,x,y,z,r,msgs,fn){C.items[key]=function(){say(key,msgs);C.sfx('pick');if(fn)fn();};ihit(key,x,y,z,r);}
  function blip(a,b,d){try{if(typeof tone==='function'){tone(a,d||.12,'sine',.05,0);tone(b,d||.12,'sine',.04,.08);}}catch(e){}}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:22px;cursor:pointer;touch-action:manipulation;';
  function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
  function def(id,slug,fn){var last=null;
    var f=function(box,done){var g={dead:false,won:false};last&&(last.dead=true);last=g;
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};fn(box,g);};
    f.roomId=id;f.solveForTest=function(box){if(last&&last.solve)last.solve(box);};mix(id,f);F('game-'+slug);
    /* אגפים קודמים (r7, r13, r15, r16) מתקינים את עצמם שוב אחרי הטעינה ודורסים; מתקינים אחרונים ומחליפים 50/50 מול מה שהותקן */
    var cur=null,old=null;
    function inst(){var c=C.roomGames[id];if(c&&c.isR24)return;old=c;
      var nf=function(box,done){if(old&&!C.r8force&&Math.random()<.5){cur=old;return old(box,done);}cur=f;return f(box,done);};
      nf.isR24=true;nf.roomId=id;nf.solveForTest=function(box){var x=cur||f;if(x.solveForTest)return x.solveForTest(box);};C.roomGames[id]=nf;}
    function re(){setTimeout(inst,400);}
    if(document.readyState==='complete')re();else window.addEventListener('load',re);}
  var anims=[],fr=0;
  C.winAnim.push(function(t){
    try{if(typeof camera==='undefined'||camera.position.y>-1.5)return;}catch(e){return;}
    fr++;if(fr&1)return;for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* כספת: עצירת המטוטלת באזור הירוק, 3 פגיעות ברצף */
  def('b_vault','pendulum',function(box,g){
    head(box,'⏱️ עצירת המטוטלת','המטוטלת מתנדנדת מצד לצד. לחצו על "עצור" כשהיא בתוך האזור הירוק. צריך שלוש פגיעות ברצף, וטעות מאפסת את הספירה.');
    var hits=0,t0=Date.now(),zone=[.38,.62];
    var bar=el('div','position:relative;height:36px;margin:10px 8px;border-radius:18px;background:rgba(255,255,255,.1);border:2px solid rgba(255,255,255,.25);direction:ltr',null,box);
    var zn=el('div','position:absolute;top:0;bottom:0;border-radius:18px;background:rgba(80,200,110,.55)',null,bar);
    var bob=el('div','position:absolute;top:2px;width:30px;height:30px;line-height:30px;text-align:center;font-size:22px','🔔',bar);
    var info=el('div','text-align:center;font-size:14px;margin:6px 0',null,box);
    function pos(){return (Math.sin((Date.now()-t0)/330)+1)/2;}
    function draw(){zn.style.left=zone[0]*100+'%';zn.style.width=(zone[1]-zone[0])*100+'%';info.textContent='פגיעות ברצף: '+hits+' מתוך 3';}
    function tick(){if(g.dead||!box.isConnected){clearInterval(iv);return;}bob.style.left='calc('+pos()*100+'% - '+pos()*30+'px)';}
    var iv=setInterval(tick,40);
    function stop(p){if(g.dead)return;
      if(p>=zone[0]&&p<=zone[1]){hits++;C.sfx('ok');if(hits>=3){draw();clearInterval(iv);g.win('שלוש פגיעות ברצף, המטוטלת נעצרה.');return;}
        zone=[zone[0]+.03,zone[1]-.03];}
      else{hits=0;zone=[.38,.62];C.sfx('bad');C.toast('החטאתם. מתחילים מחדש.');}
      draw();}
    var b=el('button',BTN+'display:block;margin:6px auto;width:140px;height:52px;font-size:18px','עצור',box);b.onclick=function(){stop(pos());};
    draw();
    g.solve=function(){for(var i=0;i<3;i++)stop((zone[0]+zone[1])/2);};
  });
  /* דוודים: מיון פחמים לפי גודל בהחלפות שכנים */
  def('b_boiler','coalsort',function(box,g){
    head(box,'🪨 מיון הפחמים','סדרו את הפחמים מהקטן אל הגדול משמאל לימין. לחצו על פחם ואז על שכן שלו כדי להחליף ביניהם.');
    var N=6,a=[],i,sel=-1,moves=0;
    do{a=[];for(i=1;i<=N;i++)a.push(i);for(i=N-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),x=a[i];a[i]=a[j];a[j]=x;}}while(a.every(function(v,k){return v===k+1;}));
    var row=el('div','display:flex;gap:6px;justify-content:center;align-items:flex-end;direction:ltr;margin:10px 0;min-height:90px',null,box);
    var info=el('div','text-align:center;font-size:14px',null,box);
    function sorted(){return a.every(function(v,k){return v===k+1;});}
    function draw(){row.textContent='';a.forEach(function(v,k){var c=el('div','width:40px;height:'+(24+v*12)+'px;border-radius:10px 10px 6px 6px;background:'+(sel===k?'#6a5a3a':'#2c2c32')+';border:2px solid '+(sel===k?'#ffe9b0':'#777')+';cursor:pointer;color:#bbb;font-size:12px;text-align:center;line-height:'+(24+v*12)+'px',null,row);
      c.onclick=function(){tap(k);};});info.textContent='החלפות: '+moves;}
    function tap(k){if(g.dead)return;
      if(sel<0){sel=k;C.sfx('pick');}
      else if(sel===k){sel=-1;}
      else if(Math.abs(sel-k)===1){var t=a[sel];a[sel]=a[k];a[k]=t;moves++;sel=-1;C.sfx('ok');
        if(sorted()){draw();g.win('הפחמים מסודרים אחרי '+moves+' החלפות.');return;}}
      else{C.sfx('bad');C.toast('מחליפים רק פחמים שכנים.');sel=-1;}
      draw();}
    draw();
    g.solve=function(){for(var p=0;p<N;p++)for(var k=0;k<N-1-p;k++)if(a[k]>a[k+1]){tap(k);tap(k+1);}};
  });

  /* ===== חפצים ===== */
  /* יקב: עכבר עם פרוסת גבינה שרץ לאורך הקיר */
  try{var s1=gp(-10,0,29.2,0),ms=new T.Group();s1.add(ms);var gr=sm(0x8a8a90,.9);
    ad(ms,gS,gr,.05,.04,.08,0,.05,0);ad(ms,gS,gr,.03,.03,.035,0,.05,.09);ad(ms,gS,sm(0xe0a0a0,.8),.012,.012,.012,0,.05,.125);ad(ms,gB,sm(0xe0a0a0,.8),.01,.01,.12,0,.05,-.14);
    ad(s1,gB,sm(0xe8c040,.7),.1,.05,.08,.55,.025,0);ad(s1,gS,sm(0xb89020,.8),.015,.015,.015,.57,.05,.02);
    var mf=0;anims.push(function(t){var ph=(t*(.6+mf*1.2))%4,x=ph<2?ph/2:(4-ph)/2;ms.position.set(x*.5-.1,0,0);ms.rotation.y=ph<2?PI/2:-PI/2;mf=Math.max(0,mf-.01);});
    item('r24b_mouse',-9.7,.1,29.2,.7,['עכבר קטן 🐭 רץ הלוך ושוב ליד פרוסת גבינה, ולא מעז לנגוס.','העכבר מזדרז כשאתם קרובים ואז חוזר לקצב שלו.','ליד הגבינה מונח פתק זעיר: "נשכתי רק פעם אחת".'],function(){mf=1;blip(1800,2200,.08);});
    F('mouse');}catch(e){}
  /* דוודים: צינור קיטור שנושף ענני אדים */
  try{var s2=gp(-4.45,0,25,PI/2),pf=[];
    ad(s2,gC,sm(0x7a7a82,.4,.7),.05,.7,.05,0,.35,0);ad(s2,gC,sm(0x7a7a82,.4,.7),.05,.05,.05,0,.7,.1).rotation.x=PI/2;
    ad(s2,gC,sm(0xb0b0b8,.4,.7),.07,.03,.07,0,.4,0);
    var pm=new T.MeshBasicMaterial({color:0xe8eef4,transparent:true,opacity:.5});
    for(var q=0;q<4;q++){pf.push(ad(s2,gS,pm,.05,.05,.05,0,.7,.15));}
    var bl=0;anims.push(function(t){bl=Math.max(0,bl-.01);for(var i=0;i<pf.length;i++){var ph=((t*(.5+bl*1.5))+i/pf.length)%1;pf[i].position.set(0,.7+ph*.5,.12+ph*.15);var s=.04+ph*.08*(1+bl);pf[i].scale.set(s,s,s);}});
    item('r24b_steam',-4.3,.7,25,.6,['צינור קיטור 💨. מדי כמה שניות הוא נושף ענן קטן ושורק.','פססס! ענן אדים גדול. הצינור מתלונן על הלחץ.','על הצינור כתוב "חם", בשלוש שפות ובאותיות קטנות.'],function(){bl=1;blip(1200,800,.25);});
    F('steam');}catch(e){}
  /* מחסן: עטלף תלוי הפוך מתעורר ומתעטף בכנפיו */
  try{var s3=gp(12,2.9,27.6,0),bt=new T.Group();s3.add(bt);var bm=sm(0x2a2430,.9);
    ad(s3,gB,sm(0x5a3a20,.8),1.2,.05,.05,0,.1,0);
    ad(bt,gS,bm,.07,.1,.06,0,-.06,0);ad(bt,gS,bm,.045,.04,.04,0,-.2,0);
    var wl=ad(bt,gB,bm,.18,.12,.01,-.12,-.05,0),wr2=ad(bt,gB,bm,.18,.12,.01,.12,-.05,0);
    ad(bt,gS,new T.MeshBasicMaterial({color:0xffd070}),.008,.008,.008,-.02,-.21,.035);ad(bt,gS,new T.MeshBasicMaterial({color:0xffd070}),.008,.008,.008,.02,-.21,.035);
    var bf=0;anims.push(function(t){bf=Math.max(0,bf-.015);bt.rotation.z=Math.sin(t*(bf>0?18:1))*(bf>0?.25:.02);var o=bf>0?.9:.1+Math.sin(t*.8)*.05;wl.rotation.z=o;wr2.rotation.z=-o;});
    item('r24b_bat',12,2.9,27.6,.8,['עטלף 🦇 תלוי הפוך מהקורה ועטוף בכנפיו. הוא ישן.','העטלף פותח עין, מנפנף רגע ושוב נרדם.','הוא תלוי על קורה ושומר על המחסן מפני אותם אנשים שמדליקים אורות.'],function(){bf=1;blip(2400,3000,.1);});
    F('bat');}catch(e){}
  /* כביסה: קרש גיהוץ עם מגהץ מעלה אדים */
  try{var s4=gp(-12.4,0,34,PI/2),st=[];
    ad(s4,gB,sm(0x9a9aa8,.6),.5,.04,1.1,0,.8,0);ad(s4,gB,sm(0xc8d0e0,.9),.46,.01,1.06,0,.83,0);
    ad(s4,gB,sm(0x555560,.5,.5),.04,.8,.04,.12,.4,.25).rotation.z=.2;ad(s4,gB,sm(0x555560,.5,.5),.04,.8,.04,-.12,.4,.25).rotation.z=-.2;
    ad(s4,gB,sm(0x555560,.5,.5),.04,.8,.04,.12,.4,-.25).rotation.z=.2;ad(s4,gB,sm(0x555560,.5,.5),.04,.8,.04,-.12,.4,-.25).rotation.z=-.2;
    var ir=new T.Group();ir.position.set(0,.88,.2);s4.add(ir);ad(ir,gB,sm(0xd0d0d8,.3,.8),.1,.04,.18,0,.03,0);ad(ir,gB,sm(0x303030,.6),.04,.04,.1,0,.08,0);
    var sm2=new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.45});for(var z=0;z<3;z++)st.push(ad(s4,gS,sm2,.03,.03,.03,0,1,.2));
    var iv2=0;anims.push(function(t){iv2=Math.max(0,iv2-.01);ir.position.z=.2-(iv2>0?(Math.sin(t*8)*.3+.3)*.5:0);for(var i=0;i<3;i++){var ph=(t*.5+i/3)%1;st[i].position.set(0,.95+ph*.4,ir.position.z);var s=.02+ph*.05;st[i].scale.set(s,s,s);}});
    item('r24b_iron',-12.2,.85,34,.7,['קרש גיהוץ 👔 עם מגהץ חם. הקיטור מתפתל מעלה.','המגהץ מחליק לאורך הקרש. החולצה נשארה חלקה.','מישהו השאיר פתק: "לא לגהץ את התחפושת של המתייוון".'],function(){iv2=1;blip(700,500,.2);});
    F('iron');}catch(e){}
  /* כספת: יהלום מסתובב על כרית */
  try{var s5=gp(2.1,0,37.3,0),dm=new T.Mesh(new T.OctahedronGeometry(1,0),sm(0x60d8f0,.1,.6,0x103848));dm.scale.set(.1,.14,.1);dm.position.y=1.05;s5.add(dm);
    ad(s5,gC,sm(0x5a3a20,.8),.15,.8,.15,0,.4,0);ad(s5,gB,sm(0x8a1a2a,.9),.26,.06,.26,0,.83,0);
    var df=0;anims.push(function(t){df=Math.max(0,df-.012);dm.rotation.y=t*(.8+df*5);dm.position.y=1.05+Math.sin(t*1.6)*.03;});
    item('r24b_gem',2.1,1,37.3,.6,['יהלום כחול 💎 מסתובב על כרית קטיפה. הוא נראה אמיתי ולא נוח למכירה.','היהלום מסתובב מהר ומנצנץ. המפתח לא נמצא בו, אבל הוא יפה.','על הכרית רקום: "מי שמסתכל יותר מדי, נשאר בלי כלום".'],function(){df=1;blip(1700,2300,.2);});
    F('gem');}catch(e){}
});
