addWing('r26_basement',function(C){
  /* ריצה 24: מרתף. שני משחקי חדר חדשים (מתחלפים 50/50 עם הקיימים; CASTLE.r26force=true כופה) וארבעה חפצים. */
  try{
  var T=C.THREE,FY=-3.6,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];
  function ERR(k,e){try{console.error('r26_basement '+k,e);}catch(x){}}
  function F(k,room){C.feat['basement_r26_'+k]=room;try{C.feats=C.feats||[];C.feats.push('r26:basement:'+k);}catch(e){}}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,FY+y,z);g.rotation.y=ry||0;g.userData.keep=true;g.userData.r26=1;scene.add(g);return g;}
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  function ihit(it,x,y,z,r){var h;C.atY(FY,function(){h=C.mkHit(it,x,y,z,r);});h.material.visible=false;return h;}
  function item(key,x,y,z,r,msgs,fn){C.items[key]=function(){say(key,msgs);C.sfx('pick');if(fn)fn();};ihit(key,x,y,z,r);}
  function blip(a,b,d){try{if(typeof tone==='function'){tone(a,d||.12,'sine',.05,0);if(b)tone(b,d||.12,'sine',.04,.08);}}catch(e){}}
  function inRoom(id){try{return curRoom&&curRoom.id===id;}catch(e){return true;}}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
  var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';
  function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
  function variant(id,slug,fn){var old=null,last=null,cur=null;
    var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(clearTimeout);}last=g;
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
      g.later=function(f,ms){var t=setTimeout(function(){if(!g.dead)f();},ms);g.tm.push(t);return t;};
      if(old&&!old.isR14&&!C.r26force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR14=true;nf.isR26=true;
    nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    function inst(){var c=C.roomGames[id];if(c!==nf){old=c&&!c.isR14?c:old;C.roomGames[id]=nf;}}
    inst();F('game_'+slug,id);
    function re(){setTimeout(inst,80);}
    if(document.readyState==='complete')re();else window.addEventListener('load',re);}
  var anims=[];C.winAnim.push(function(t){for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* מחסן חנוכה: "הארגז השונה" - ברשת סמלים אחד שונה מעט, מוצאים אותו. שלושה סבבים */
  try{variant('b_storage','oddcrate',function(box,g){
    head(box,'📦 הארגז השונה','ברשת הארגזים אחד שונה מכל השאר. מצאו אותו. שלושה סבבים.');
    var PAIRS=[['🍩','🥯'],['🐟','🐠'],['🔔','🛎️'],['🍎','🍅'],['🌕','🌝'],['🕯️','🔦'],['🧀','🟨'],['🪙','🥇']];
    var order=shuf(PAIRS),n=0,odd=0,cells=[];
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin-bottom:6px',null,box);
    var grid=el('div','display:grid;grid-template-columns:repeat(4,56px);gap:6px;justify-content:center;margin:8px 0;direction:ltr',null,box);
    function round(){var p=order[n%order.length],sw=Math.random()<.5;odd=Math.floor(Math.random()*16);
      cells.forEach(function(b,i){b.textContent=(i===odd)?p[sw?0:1]:p[sw?1:0];b.dataset.odd=i===odd?'1':'';});
      info.textContent='סבב '+(n+1)+' מתוך 3';}
    for(var i=0;i<16;i++)(function(){var b=el('button',BTN+'width:56px;height:56px;font-size:26px',null,grid);cells.push(b);
      b.onclick=function(){if(g.dead)return;
        if(b.dataset.odd==='1'){n++;C.sfx('pick');blip(500+n*150,0,.12);if(n>=3){g.later(function(){g.win('מצאתם את הארגז השונה. המחסן נפתח.');},300);}else round();}
        else{C.sfx('bad');info.textContent='זה לא השונה. נסו שוב.';}};})();
    round();
    g.solve=function(){for(var r=0;r<3;r++){for(var i=0;i<16;i++)if(cells[i].dataset.odd==='1'){cells[i].click();break;}}};
  });}catch(e){ERR('oddcrate',e);}
  /* מסדרון הקטקומבות: "מחוג הזהב" - עוצרים מחוג נע בתוך האזור הזהוב. שלוש פגיעות */
  try{variant('basement_hall','goldneedle',function(box,g){
    head(box,'🎯 מחוג הזהב','המחוג נע הלוך וחזור. לחצו "עצרו" כשהוא בתוך האזור הזהוב. שלוש פגיעות, והאזור הולך ומצטמצם.');
    var hits=0,W=[30,22,15],tgt=0,zw=30,t0=performance.now(),forced=null;
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin-bottom:6px','',box);
    var bar=el('div','position:relative;height:44px;border-radius:10px;border:2px solid rgba(255,255,255,.3);background:rgba(0,0,0,.4);margin:10px 12px;direction:ltr;overflow:hidden',null,box);
    var zone=el('div','position:absolute;top:0;bottom:0;background:rgba(240,200,60,.55)',null,bar);
    var nd=el('div','position:absolute;top:0;bottom:0;width:4px;background:#fff;box-shadow:0 0 6px #fff',null,bar);
    var btn=el('button',BTN+'display:block;margin:12px auto 0;padding:4px 36px;font-size:20px','עצרו',box);
    function pos(){if(forced!=null)return forced;var k=((performance.now()-t0)/(1400-hits*250))%2;return (k<1?k:2-k)*100;}
    function setZone(){zw=W[Math.min(hits,2)];tgt=5+Math.random()*(90-zw);zone.style.left=tgt+'%';zone.style.width=zw+'%';info.textContent='פגיעות: '+hits+' מתוך 3';}
    var iv=setInterval(function(){if(g.dead||!box.isConnected){clearInterval(iv);return;}nd.style.left='calc('+pos()+'% - 2px)';},40);
    btn.onclick=function(){if(g.dead)return;var p=pos();
      if(p>=tgt&&p<=tgt+zw){hits++;C.sfx('pick');blip(450+hits*150,0,.12);if(hits>=3){g.later(function(){g.win('המחוג נעצר בזהב. הדלת נפתחת.');},300);}else setZone();}
      else{C.sfx('bad');info.textContent='פספוס. פגיעות: '+hits+' מתוך 3';}};
    setZone();
    g.solve=function(){for(var r=0;r<3;r++){forced=tgt+zw/2;btn.click();}};
  });}catch(e){ERR('goldneedle',e);}

  /* ===== חפצים ===== */
  /* יקב: חבית עם ברז מטפטף */
  try{var a1=gp(-6.0,0,24.2,0),dr;
    ad(a1,gC,sm(0x7a4a28,.8),.4,.8,.4,0,.4,0);[.15,.65].forEach(function(y){ad(a1,gC,sm(0x303030,.5,.6),.415,.04,.415,0,y,0);});
    ad(a1,gC,sm(0x5a3418,.8),.3,.02,.3,0,.81,0);
    ad(a1,gC,sm(0xb89030,.4,.7),.035,.1,.035,-.43,.35,0).rotation.z=PI/2;ad(a1,gB,sm(0xb89030,.4,.7),.04,.07,.03,-.47,.31,0);
    ad(a1,gC,sm(0x6a1020,.3),.2,.006,.14,-.5,.004,0);
    dr=ad(a1,gS,sm(0x8a1830,.2,0,0x200408),.022,.03,.022,-.47,.26,0);
    anims.push(function(t){if(!inRoom('b_cellar'))return;var u=(t*.9)%1;dr.position.y=.26-u*u*.25;dr.visible=u<.95;});
    item('b26_tap',-6.0,.5,24.2,.7,['חבית עם ברז 🍷. טיפה אחת יורדת כל כמה שניות.','מתחת לברז שלולית אדומה. מישהו שכח לסגור.','"יין החנוכה, שנת התשפ"ה". עדיין מתיישן.']);
    F('tap','b_cellar');}catch(e){ERR('tap',e);}
  /* כספת: מטבע זהב מסתובב על עמוד */
  try{var a2=gp(-4.0,0,36.8,0),cn=new T.Group();
    ad(a2,gC,sm(0x6a6a70,.6,.3),.14,.9,.14,0,.45,0);ad(a2,gC,sm(0x505058,.6,.3),.22,.05,.22,0,.03,0);ad(a2,gC,sm(0x505058,.6,.3),.2,.04,.2,0,.92,0);
    cn.position.set(0,1.14,0);a2.add(cn);ad(cn,gC,sm(0xe0b030,.25,.9,0x302000),.16,.02,.16,0,0,0).rotation.x=PI/2;
    ad(cn,gC,sm(0xc89820,.3,.9),.11,.024,.11,0,0,0).rotation.x=PI/2;
    anims.push(function(t){if(!inRoom('b_vault'))return;cn.rotation.y=t*2.6;cn.position.y=1.14+Math.sin(t*1.6)*.03;});
    item('b26_coin',-4.0,1.1,36.8,.6,['מטבע זהב מסתובב 🪙 מעל עמוד. כנראה מדגם ישן.','על הצד השני חרוט "נס גדול היה פה".','הוא מסתובב בלי הפסקה. אולי מרחף על מגנט.']);
    F('coin','b_vault');}catch(e){ERR('coin',e);}
  /* מחסן חנוכה: ערימת שקים ועכבר מציץ */
  try{var a3=gp(6.2,0,28.9,0),ms=new T.Group();
    ad(a3,gS,sm(0xb8a070,.95),.4,.3,.3,0,.28,0);ad(a3,gS,sm(0xa89060,.95),.35,.26,.28,.55,.24,.1);ad(a3,gS,sm(0xb8a070,.95),.3,.24,.26,.2,.62,0);
    ad(a3,gC,sm(0x8a5a30,.9),.05,.04,.05,0,.57,0);ad(a3,gB,sm(0x9a2a2a,.8),.28,.015,.02,.55,.45,.2);
    ms.position.set(.55,.1,.42);a3.add(ms);
    ad(ms,gS,sm(0x8a8a90,.8),.07,.06,.08,0,0,0);ad(ms,gS,sm(0xf0a0b0,.8),.02,.02,.02,0,0,.08);
    [-.045,.045].forEach(function(x){ad(ms,gS,sm(0x9a9aa0,.8),.03,.03,.012,x,.06,-.01);ad(ms,gS,sm(0x101010,.5),.008,.008,.008,x*.6,.025,.06);});
    anims.push(function(t){if(!inRoom('b_storage'))return;var u=(t*.35)%1;ms.position.y=.1+(u<.4?Math.sin(u/.4*PI)*.1:0);ms.rotation.y=Math.sin(t*1.3)*.5;});
    item('b26_mouse',6.3,.5,29.0,.7,['שקי קמח 🐭. עכבר קטן מציץ ושוב נעלם.','העכבר גנב גרגר קמח. הסופגניות בסכנה.','הוא הציץ, ראה אותך, וברח. עד לפעם הבאה.']);
    F('mouse','b_storage');}catch(e){ERR('mouse',e);}
  /* מעבר סודי: קרן אור דרך סדק בתקרה עם גרגרי אבק */
  try{var a4=gp(8.0,0,35.6,0),bm,dm=[],bmat=new T.MeshBasicMaterial({color:0xffe8a8,transparent:true,opacity:.055,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending});
    bm=new T.Mesh(new T.CylinderGeometry(.12,.55,3.0,12,1,true),bmat);bm.position.set(0,1.6,0);a4.add(bm);
    var spot=new T.Mesh(new T.CircleGeometry(.55,14),new T.MeshBasicMaterial({color:0xffe8a8,transparent:true,opacity:.1,depthWrite:false,blending:T.AdditiveBlending}));spot.rotation.x=-PI/2;spot.position.set(0,.012,0);a4.add(spot);
    ad(a4,gB,sm(0x201810,.9),.3,.01,.06,0,3.19,0);
    for(var i=0;i<7;i++){var d=ad(a4,gS,sm(0xfff0c0,.5,0,0x504020),.012,.012,.012,0,1,0);d.userData.p=i;dm.push(d);}
    anims.push(function(t){if(!inRoom('b_secret'))return;bmat.opacity=.055+Math.sin(t*.8)*.015;
      for(var i=0;i<dm.length;i++){var d=dm[i],p=i*1.7;d.position.set(Math.sin(t*.3+p)*(.12+.3*(((t*.07+i/7)%1))),.2+((t*.07+i/7)%1)*2.6,Math.cos(t*.25+p*1.3)*.2);}});
    item('b26_lightbeam',8.0,1.2,35.6,.7,['קרן אור 🌟 נכנסת מסדק בתקרה. גרגרי אבק רוקדים בתוכה.','רגע קצר של אור יום במרתף. הסדק הזה כבר היה כאן לפני החנוכה.','מי שעומד בקרן מרגיש שהמרתף חם יותר. או שזה רק הדמיון.']);
    F('lightbeam','b_secret');}catch(e){ERR('lightbeam',e);}
  }catch(e){console.error('r26_basement',e);}
});
