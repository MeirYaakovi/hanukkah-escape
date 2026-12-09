addWing('r13_basement',function(C){
  /* ריצה 13: מרתף. שני משחקי חדר חדשים (מתחלפים 50/50 עם הקיימים; CASTLE.r13force=true כופה) וארבעה חפצים. */
  try{
  var T=C.THREE,FY=-3.6,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];
  function F(k,room){C.feat['basement_r13_'+k]=room;}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,FY+y,z);g.rotation.y=ry||0;g.userData.keep=true;g.userData.r13=1;scene.add(g);return g;}
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  function ihit(it,x,y,z,r){var h;C.atY(FY,function(){h=C.mkHit(it,x,y,z,r);});h.material.visible=false;return h;}
  function item(key,x,y,z,r,msgs,fn){C.items[key]=function(){say(key,msgs);C.sfx('pick');if(fn)fn();};ihit(key,x,y,z,r);}
  function blip(a,b,d){try{if(typeof tone==='function'){tone(a,d||.12,'sine',.05,0);if(b)tone(b,d||.12,'sine',.04,.08);}}catch(e){}}
  function inRoom(id){try{return curRoom&&curRoom.id===id;}catch(e){return true;}}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
  var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';
  function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
  /* משחק שמתחלף 50/50 עם הקיים; ההתקנה חוזרת אחרי load כי wing_basement עוטף חלק מהחדרים */
  function variant(id,slug,fn){var old=null,last=null,cur=null;
    var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(clearTimeout);}last=g;
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
      g.later=function(f,ms){var t=setTimeout(function(){if(!g.dead)f();},ms);g.tm.push(t);return t;};
      if(old&&!old.isR13&&!C.r13force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR13=true;
    nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    function inst(){var c=C.roomGames[id];if(c!==nf){old=c&&!c.isR13?c:old;C.roomGames[id]=nf;}}
    inst();F('game_'+slug,id);
    function re(){setTimeout(inst,80);}
    if(document.readyState==='complete')re();else window.addEventListener('load',re);}
  var anims=[];C.winAnim.push(function(t){for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* הכספת: "נרות הזיכרון" - חוזרים על רצף ההבהובים (סיימון), 5 נרות ברצף */
  variant('b_vault','candlememory',function(box,g){
    head(box,'🕯️ נרות הזיכרון','ארבעה נרות מהבהבים ברצף. זכרו את הסדר וחזרו עליו בלחיצות. טעות? הרצף יוצג שוב.');
    var cols=['#d94a4a','#4a8ad9','#e0b030','#4aa86a'],names=['אדום','כחול','צהוב','ירוק'];
    var seq=[];for(var i=0;i<5;i++)seq.push(Math.floor(Math.random()*4));
    var pos=0,showing=false,info=el('div','text-align:center;font-size:16px;margin:6px 0;color:#bfe3ff;min-height:22px',null,box);
    var grid=el('div','display:grid;grid-template-columns:repeat(2,84px);gap:10px;justify-content:center;direction:ltr',null,box),bs=[];
    var go=el('button',BTN+'display:block;margin:10px auto 0;font-size:15px;padding:4px 16px','▶ הצגת הרצף',box);
    function lit(k,on){bs[k].style.background=on?cols[k]:'rgba(255,255,255,.1)';bs[k].style.boxShadow=on?'0 0 18px '+cols[k]:'none';}
    function play(){if(g.dead)return;showing=true;pos=0;info.textContent='צפו בנרות...';
      seq.forEach(function(k,i){g.later(function(){lit(k,true);blip(400+k*150,0,.18);},500+i*750);g.later(function(){lit(k,false);},500+i*750+450);});
      g.later(function(){showing=false;info.textContent='עכשיו אתם: '+seq.length+' נרות';},500+seq.length*750);}
    function press(k){if(g.dead||showing)return;lit(k,true);g.later(function(){lit(k,false);},180);
      if(k===seq[pos]){pos++;C.sfx('pick');info.textContent='נכון '+pos+'/'+seq.length;
        if(pos>=seq.length)g.later(function(){g.win('זכרתם את כל חמשת ההבהובים.');},300);}
      else{C.sfx('bad');info.textContent='טעות, הנה הרצף שוב';pos=0;showing=true;g.later(play,700);}}
    for(var q=0;q<4;q++)(function(q){var b=el('button',BTN+'height:84px;font-size:30px','🕯️',grid);b.setAttribute('aria-label',names[q]);b.style.borderColor=cols[q];bs.push(b);b.onclick=function(){press(q);};})(q);
    go.onclick=function(){if(!showing)play();};
    play();
    g.solve=function(){g.tm.forEach(clearTimeout);showing=false;pos=0;bs.forEach(function(b,k){lit(k,false);});seq.forEach(function(k){bs[k].click();});};
  });
  /* חדר הכביסה: "כביסה לפי האלף-בית" - מקישים על הבגדים לפי סדר האותיות */
  variant('b_laundry','abcsort',function(box,g){
    head(box,'👕 כביסה לפי האלף-בית','על כל בגד רשומה אות. הקישו עליהם לפי הסדר, מא\' ועד ט\'. הקשה לא נכונה רק מסמנת באדום.');
    var L=['א','ב','ג','ד','ה','ו','ז','ח','ט'],order=shuf(L),next=0,miss=0;
    var info=el('div','text-align:center;font-size:16px;margin:6px 0;color:#bfe3ff',null,box);
    var grid=el('div','display:grid;grid-template-columns:repeat(3,72px);gap:8px;justify-content:center',null,box),bs=[];
    function draw(){info.textContent='הבא: '+L[Math.min(next,8)]+' | טעויות: '+miss;}
    function tap(i){if(g.dead||bs[i].dataset.ok)return;
      if(order[i]===L[next]){bs[i].dataset.ok=1;bs[i].style.background='rgba(80,180,110,.45)';bs[i].style.opacity='.55';next++;C.sfx('pick');draw();
        if(next>=9)g.later(function(){g.win('כל הכביסה מסודרת, '+miss+' טעויות.');},250);}
      else{miss++;C.sfx('bad');bs[i].style.background='rgba(220,70,70,.5)';g.later(function(){if(!bs[i].dataset.ok)bs[i].style.background='rgba(255,255,255,.1)';},350);draw();}}
    order.forEach(function(ch,i){var b=el('button',BTN+'height:72px;font-size:26px','👕 '+ch,grid);bs.push(b);b.onclick=function(){tap(i);};});
    draw();
    g.solve=function(){L.forEach(function(ch){var i=order.indexOf(ch);bs[i].click();});};
  });

  /* ===== חפצים ===== */
  /* מסדרון: שעון מטוטלת על הקיר עם מטוטלת מתנדנדת */
  try{var a1=gp(-2.85,0,18.5,0),pend=new T.Group();
    ad(a1,gB,sm(0x4a2c18,.8),.5,1.5,.18,0,.95,0);ad(a1,gB,sm(0x2a1a10,.9),.4,.9,.02,0,.75,.1);
    var face=ad(a1,gC,sm(0xf0e8d0,.6),.15,.01,.15,0,1.45,.1);face.rotation.x=PI/2;
    var hm=sm(0x201810,.5);ad(a1,gB,hm,.01,.1,.01,0,1.49,.115);var mh=ad(a1,gB,hm,.008,.06,.008,.025,1.45,.115);mh.rotation.z=-1;
    pend.position.set(0,1.1,.115);a1.add(pend);ad(pend,gB,sm(0xc09030,.35,.8),.01,.5,.005,0,-.25,0);ad(pend,gC,sm(0xe0b030,.3,.8),.07,.012,.07,0,-.5,0).rotation.x=PI/2;
    var kick=0,lastS=0;anims.push(function(t){if(!inRoom('basement_hall'))return;kick=Math.max(0,kick-.006);pend.rotation.z=Math.sin(t*3.1)*(.28+kick*.3);});
    item('b13_pendclock',-2.85,1.2,18.7,.7,['שעון מטוטלת ישן ⏰. הוא מתקתק, אבל מראה את השעה של חנוכה שעברה.','המטוטלת מנדנדת קדימה ואחורה. "עוד שמונה ימים..." היא ממלמלת.','על דלת השעון חרוט: "הזמן הוא נר שנמס".'],function(){kick=1;blip(900,700,.06);});
    F('pendclock','basement_hall');}catch(e){}
  /* חדר הדוודים: דלת תנור זוהרת עם גיצים */
  try{var a2=gp(-4.45,0,23.4,PI/2),fm=new T.MeshStandardMaterial({color:0x331000,emissive:0xff6a10,emissiveIntensity:1,roughness:.9}),sp=[];
    ad(a2,gB,sm(0x3a3a40,.7,.5),1.0,1.0,.55,0,.5,0);ad(a2,gB,sm(0x24242a,.7,.6),.62,.55,.04,0,.5,.29);
    ad(a2,gB,fm,.5,.42,.03,0,.5,.31);for(var i=0;i<3;i++)ad(a2,gB,sm(0x18181c,.6,.7),.5,.02,.04,0,.36+i*.14,.325);
    ad(a2,gC,sm(0x2a2a30,.6,.6),.08,.5,.08,.3,1.25,-.1);
    for(var s=0;s<3;s++){var o=ad(a2,gS,new T.MeshBasicMaterial({color:0xffb040}),.014,.014,.014,0,0,.34);o.userData.p=s/3;sp.push(o);}
    var fl=0;anims.push(function(t){if(!inRoom('b_boiler'))return;fl=Math.max(0,fl-.01);fm.emissiveIntensity=.8+Math.sin(t*9)*.15+Math.sin(t*5.3)*.1+fl*.8;
      for(var i=0;i<3;i++){var u=(t*.5+sp[i].userData.p)%1;sp[i].position.set(Math.sin(t*3+i*2)*.15,.45+u*.7,.34+u*.15);sp[i].scale.setScalar(.014*(1-u));}});
    item('b13_furnace',-4.3,.6,23.4,.7,['תנור ברזל עם גחלים לוחשות 🔥. החום מורגש מהצד.','הגיצים עולים ונכבים. התנור הזה מחמם את כל המרתף.','על הדלת מוטבע: "אל תשכחו לסגור".'],function(){fl=1.2;blip(200,150,.15);});
    F('furnace','b_boiler');}catch(e){}
  /* מחסן: ליצן בקופסה שקופץ בלחיצה */
  try{var a3=gp(12.8,0,27.3,-PI/2+.3),jk=new T.Group(),pop=0;
    ad(a3,gB,sm(0x2a5aa8,.7),.34,.28,.34,0,.14,0);ad(a3,gB,sm(0xe0b030,.5,.4),.36,.03,.36,0,.29,0);
    ad(a3,gB,sm(0xc04040,.6),.04,.04,.1,.2,.14,0);
    jk.position.set(0,.3,0);a3.add(jk);var spr=ad(jk,gC,sm(0xc0c0c8,.4,.8),.02,1,.02,0,.1,0);
    var hd=new T.Group();jk.add(hd);ad(hd,gS,sm(0xf0c8a0,.7),.08,.08,.08,0,0,0);ad(hd,gC,sm(0xd03030,.6),.001,.001,.001,0,0,0);
    ad(hd,gB,sm(0xd03030,.6),.1,.04,.1,0,.08,0);ad(hd,gS,sm(0xe0b030,.5),.025,.025,.025,0,.12,0);
    ad(hd,gS,sm(0x101010,.5),.012,.012,.012,-.03,.015,.07);ad(hd,gS,sm(0x101010,.5),.012,.012,.012,.03,.015,.07);ad(hd,gS,sm(0xd02020,.5),.014,.014,.014,0,-.03,.075);
    anims.push(function(t){if(!inRoom('b_storage'))return;pop=Math.max(0,pop-.012);var h=.05+Math.sin(pop*PI)*.4+(pop>0?0:Math.sin(t*1.5)*.005);
      spr.scale.y=Math.max(.02,h);spr.position.y=h/2;hd.position.y=h+.04;hd.rotation.z=Math.sin(t*(pop>0?18:1))*(pop>0?.25:.04);});
    item('b13_jack',12.8,.4,27.3,.6,['ליצן בקופסה 🤡! הוא קפץ וצחק על כולם.','"הפתעה!" הוא צועק ונחבא חזרה לתוך הקופסה.','על הידית חרוט: "מתנת חנוכה, בלי פחד".'],function(){pop=1;blip(500,800,.1);});
    F('jack','b_storage');}catch(e){}
  /* המעבר הסודי: פטריות זוהרות שפועמות */
  try{var a4=gp(11.6,0,37.1,0),gm=[];
    var cfgs=[[0,0,.12,.1],[.18,.06,.08,.07],[-.15,.1,.06,.06],[.08,.2,.05,.05]];
    cfgs.forEach(function(c,i){var m=new T.MeshStandardMaterial({color:0x2a6a6a,emissive:0x30e0c0,emissiveIntensity:.8,roughness:.6});gm.push(m);
      ad(a4,gC,sm(0xd8d0b8,.8),.018,c[3]*2,.018,c[0],c[3],c[1]);var cap=ad(a4,gS,m,c[2],c[2]*.6,c[2],c[0],c[3]*2,c[1]);});
    anims.push(function(t){if(!inRoom('b_secret'))return;for(var i=0;i<4;i++)gm[i].emissiveIntensity=.55+Math.sin(t*1.3+i*1.7)*.35;});
    item('b13_mushrooms',11.6,.2,37.1,.6,['פטריות זוהרות בכחול-ירוק 🍄. הן פועמות לאט בחושך.','אל תאכלו אותן. הן רק יפות.','האור שלהן מספיק כדי לראות את הדרך בלי לפיד.'],function(){blip(700,1000,.1);});
    F('mushrooms','b_secret');}catch(e){}
  }catch(e){console.error('r13_basement',e);}
});
