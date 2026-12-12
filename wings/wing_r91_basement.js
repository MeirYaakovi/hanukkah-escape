addWing('r91_basement',function(C){
  /* ריצה 91: מרתף. שני משחקים חדשים (50/50; CASTLE.r91force=true כופה) וארבעה חפצים. */
  try{
  var T=C.THREE,FY=-3.6,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['basement_r91_'+k]=room;C.feats.push('r91:basement-'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,12),gS=new T.SphereGeometry(1,10,8),gP=new T.PlaneGeometry(1,1);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  var root=new T.Group();root.userData.keep=true;root.userData.r91=1;scene.add(root);
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,FY+y,z);g.rotation.y=ry||0;root.add(g);return g;}
  var on2=false,anims=[],cxz=[0,0];function near(x,z,r){var dx=cxz[0]-x,dz=cxz[1]-z;return dx*dx+dz*dz<(r||10)*(r||10);}
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){cxz[0]=cam.position.x;cxz[1]=cam.position.z;var on=cam.position.y<-1&&cam.position.z>17&&cam.position.z<39;if(on!==on2){on2=on;root.visible=on;}};
  C.winAnim.push(function(t){if(!on2)return;for(var i=0;i<anims.length;i++)anims[i](t);});
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  function ihit(it,x,y,z,r){var h;C.atY(FY,function(){h=C.mkHit(it,x,y,z,r);});h.material.visible=false;return h;}
  function item(key,x,y,z,r,msgs,fn){C.items[key]=function(){say(key,msgs);C.sfx('pick');if(fn)fn();};ihit(key,x,y,z,r);}
  function blip(a,b,d){try{if(typeof tone==='function'){tone(a,d||.12,'sine',.05,0);if(b)tone(b,d||.12,'sine',.04,.08);}}catch(e){}}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function ri(a,b){return a+Math.floor(Math.random()*(b-a+1));}
  var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';
  function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
  function variant(id,slug,fn){var old=null,last=null,cur=null;
    var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(clearTimeout);}last=g;
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
      g.later=function(f,ms){var t=setTimeout(function(){if(!g.dead)f();},ms);g.tm.push(t);return t;};
      if(old&&!C.r91force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    C.r91games=C.r91games||{};C.r91games[id]=nf;nf.roomId=id;nf.isR24=true;nf.isR52=true;
    nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    function inst(){var c=C.roomGames[id];if(c!==nf){old=c||old;C.roomGames[id]=nf;}}
    inst();F('game_'+slug,id);
    function re(){setTimeout(inst,160);}
    if(document.readyState==='complete')re();else window.addEventListener('load',re);}

  /* ===== משחקים ===== */
  /* חדר הכביסה: "מצאו את ההבדלים" - שני חבלי כביסה, שלושה הבדלים בעותק */
  variant('b_laundry','spotdiff',function(box,g){
    head(box,'🧺 מצאו את ההבדלים','השורה העליונה היא המקור. בשורה התחתונה שלושה פריטים הוחלפו. לחצו עליהם. ארבע טעויות מתחילות סבב חדש.');
    var EM=['🧦','👕','👖','🧣','🧤','👗','🩳','🧺','🧼','🪣','🧴','🎽','👚','🧵'],A=[],B=[],D=[],found,miss,over,cells=[];
    var lab1=el('div','font-size:13px;color:#bfe3ff;text-align:center;margin:2px 0',"המקור",box);
    var g1=el('div','display:grid;grid-template-columns:repeat(5,48px);gap:3px;justify-content:center;direction:ltr',null,box);
    var lab2=el('div','font-size:13px;color:#ffd470;text-align:center;margin:8px 0 2px',"העותק",box);
    var g2=el('div','display:grid;grid-template-columns:repeat(5,48px);gap:3px;justify-content:center;direction:ltr',null,box);
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:8px 0',null,box),c1=[];
    for(var i=0;i<15;i++){c1.push(el('div','width:48px;height:48px;line-height:48px;font-size:26px;text-align:center;background:rgba(255,255,255,.07);border-radius:8px',null,g1));
      (function(i){var b=el('button',BTN+'width:48px;height:48px;font-size:26px;line-height:44px',null,g2);cells.push(b);b.onclick=function(){tap(i);};})(i);}
    function reset(){A=[];for(var i=0;i<15;i++)A.push(EM[ri(0,EM.length-1)]);B=A.slice();D=[];
      while(D.length<3){var k=ri(0,14);if(D.indexOf(k)>=0)continue;D.push(k);var n;do{n=EM[ri(0,EM.length-1)];}while(n===A[k]);B[k]=n;}
      found=[];miss=0;over=false;info.textContent='נמצאו 0 מתוך 3';draw();}
    function draw(){for(var i=0;i<15;i++){c1[i].textContent=A[i];cells[i].textContent=B[i];cells[i].style.background=found.indexOf(i)>=0?'rgba(80,200,110,.55)':'rgba(255,255,255,.1)';}}
    function tap(i){if(g.dead||over||found.indexOf(i)>=0)return;
      if(D.indexOf(i)>=0){found.push(i);C.sfx('pick');blip(600,800,.08);info.textContent='נמצאו '+found.length+' מתוך 3';draw();
        if(found.length>=3){over=true;blip(600,900,.15);g.later(function(){g.win('שלושת ההבדלים נמצאו.');},500);}}
      else{miss++;blip(200,150,.15);cells[i].style.background='rgba(220,70,70,.6)';g.later(draw,350);
        if(miss>=4){over=true;info.textContent='יותר מדי טעויות. סבב חדש...';g.later(reset,1300);}else info.textContent='שם אין הבדל. טעויות: '+miss+' מתוך 4';}}
    reset();
    g.solve=function(){D.slice().forEach(function(k){tap(k);});};
  });
  /* ===== חפצים ===== */
  /* יקב: קן צרעות תלוי מהתקרה עם שלוש צרעות מסתובבות */
  try{var q1=gp(-11.3,0,23.4,0),nest=new T.Group(),ws=[],wm=sm(0xe0b020,.6),wk=sm(0x1a1a14,.7),wl=new T.MeshBasicMaterial({color:0xe8f0ff,transparent:true,opacity:.45,side:T.DoubleSide,depthWrite:false}),pap=sm(0xb5a68a,.95),pap2=sm(0x9c8e74,.95),pap3=sm(0xc4b79c,.95),sp=0;
    q1.add(nest);ad(nest,gC,sm(0x6a5a40,.9),.015,.3,.015,0,3.05,0);
    ad(nest,gS,pap,.2,.24,.2,0,2.7,0);ad(nest,gS,pap2,.215,.1,.215,0,2.74,0);ad(nest,gS,pap3,.2,.08,.2,0,2.62,0);ad(nest,gS,pap2,.17,.09,.17,0,2.52,0);ad(nest,gS,pap,.15,.12,.15,0,2.86,0);
    ad(nest,gS,sm(0x14100c,1),.05,.025,.05,0,2.43,0);
    for(var wi=0;wi<3;wi++){var w=new T.Group();ad(w,gS,wm,.022,.014,.014,0,0,0);ad(w,gS,wk,.02,.013,.013,-.03,0,0);ad(w,gS,wk,.012,.011,.011,.024,0,0);
      var wa=ad(w,gP,wl,.04,.012,1,0,.012,.008);wa.rotation.x=-PI/2;var wb=ad(w,gP,wl,.04,.012,1,0,.012,-.008);wb.rotation.x=-PI/2;w.userData={a:wi*2.1,r:.34+wi*.07,y:2.45+wi*.17,s:1.3+wi*.35,wa:wa,wb:wb};q1.add(w);ws.push(w);}
    anims.push(function(t){if(!near(-11.3,23.4,10))return;sp=Math.max(0,sp-.02);for(var i=0;i<3;i++){var w=ws[i],u=w.userData,a=u.a+t*(u.s+sp*2.4);w.position.set(Math.cos(a)*u.r,u.y+Math.sin(t*3+i)*.05,Math.sin(a)*u.r);w.rotation.y=-a;var fl=Math.sin(t*90+i)*.5;u.wa.rotation.z=fl;u.wb.rotation.z=-fl;}
      nest.rotation.z=Math.sin(t*.8)*.012;});
    item('b91_wasps',-11.3,2.6,23.4,1.3,['קן צרעות 🐝 גבעול דק מהתקרה, שלוש צרעות חגות סביבו.','הצרעות התרגזו וזזו מהר. תתרחקו לאט.','הקן ריק בפנים מזמן. הצרעות לא יודעות.'],function(){sp=1;blip(500,520,.1);});
    F('obj_wasps','b_cellar');}catch(e){}
  /* חדר הדוודים: עגלת פחם קטנה על פסים, לחיצה מגלגלת אותה */
  try{var q2=gp(3.0,0,24.6,PI/2),cart=new T.Group(),cp=0,cv=0,whs=[],ir=sm(0x34343a,.5,.6),rail=sm(0x6a6a70,.4,.8),coal=sm(0x141416,.35,.2);
    for(var si=0;si<7;si++)ad(q2,gB,sm(0x4a3220,.95),.08,.045,.7,-1.35+si*.45,.022,0);
    ad(q2,gB,rail,3.2,.04,.04,0,.07,-.28);ad(q2,gB,rail,3.2,.04,.04,0,.07,.28);
    q2.add(cart);cart.position.y=.07;
    ad(cart,gB,ir,.95,.4,.56,0,.4,0);ad(cart,gB,sm(0x4a4a52,.5,.6),1.0,.04,.62,0,.62,0);ad(cart,gB,sm(0x6a3a2a,.6,.4),.9,.05,.5,0,.2,0);
    [[-.3,.1],[.28,-.05],[0,.02],[-.1,-.12],[.35,.12]].forEach(function(c,i){ad(cart,gS,coal,.14+i*.01,.1,.12,c[0],.64,c[1]);});
    [-.3,.3].forEach(function(x){[-.3,.3].forEach(function(z){var wh=ad(cart,gC,sm(0x2a2a2e,.5,.7),.1,.03,.1,x,.1,z);wh.rotation.x=PI/2;whs.push(wh);});});
    ad(cart,gB,sm(0x8a7a60,.6,.5),.06,.5,.04,.52,.75,.2);ad(cart,gB,sm(0x8a7a60,.6,.5),.06,.04,.2,.52,1.0,.1);
    anims.push(function(t){if(!near(3.0,24.6,10))return;if(Math.abs(cv)>.0005||Math.abs(cart.position.x)>.001){cv-=cart.position.x*.004;cv*=.96;cart.position.x+=cv;if(Math.abs(cart.position.x)>1.15){cart.position.x=Math.sign(cart.position.x)*1.15;cv*=-.4;}
      for(var i=0;i<4;i++)whs[i].rotation.y+=cv*10;}});
    item('b91_cart',3.0,.6,24.6,1.2,['עגלת פחם ⛏️ על פסים קצרים, ערימת גחלים שחורה מעל.','העגלה התגלגלה על הפסים וחזרה לאט. הגלגלים חורקים.','אין בה אוצר. רק פחם. הדוד מרוצה.'],function(){cv+=cart.position.x>0?-.045:.045;blip(220,180,.15);});
    F('obj_coalcart','b_boiler');}catch(e){}
  /* חדר סודי: ריחיים ידניים עם אבן עליונה מסתובבת וקמח */
  try{var q3=gp(11.6,0,36.2,0),top=new T.Group(),qv=0,qh=0;
    ad(q3,gC,sm(0x5a3a1c,.85),.28,.5,.28,0,.25,0);ad(q3,gB,sm(0x4a3018,.85),.7,.06,.7,0,.53,0);
    ad(q3,gC,sm(0x8a8478,.95),.3,.07,.3,0,.59,0);
    ad(q3,gC,sm(0xf0ead8,.95),.31,.012,.31,0,.64,0);
    q3.add(top);top.position.y=.7;ad(top,gC,sm(0x7c776c,.95),.26,.07,.26,0,0,0);ad(top,gC,sm(0x6a655a,.95),.07,.04,.07,0,.05,0);
    ad(top,gC,sm(0x6a4a2a,.8),.014,.14,.014,.16,.1,0);
    ad(q3,gS,sm(0xf4efe0,.95),.4,.025,.34,0,.545,0);
    var sk=ad(q3,gS,sm(0xb89a68,.95),.2,.26,.18,.62,.17,.3);ad(q3,gC,sm(0x8a6a40,.9),.05,.07,.05,.62,.34,.3);
    anims.push(function(t){if(!near(11.6,36.2,10))return;if(qv>.002){top.rotation.y+=qv;qv*=.975;}});
    item('b91_quern',11.6,.7,36.2,1.0,['ריחיים ידניים 🌾 אבן עליונה וידית עץ, מעט קמח לבן סביבם.','האבן הסתובבה ונחה. יצא קמח דק בקצה.','מגרסה כזו הייתה פותחת בוקר ארוך של לחם.'],function(){qv=.25;blip(180,220,.2);});
    F('obj_quern','b_secret');}catch(e){}
  /* חדר הכביסה: משאבת יד מברזל יצוק עם ידית ודלי */
  try{var q4=gp(-12.6,0,34.3,PI/2),lev=new T.Group(),lp=0,ph=0,dr=[],ws2=sm(0x4aa0d8,.2,.1,0x0a2a4a);
    ad(q4,gB,sm(0x6a6a6e,.9),.7,.1,.6,0,.05,0);
    ad(q4,gC,sm(0x2c2c32,.45,.7),.09,.8,.09,0,.5,0);ad(q4,gC,sm(0x2c2c32,.45,.7),.12,.12,.12,0,.95,0);
    ad(q4,gC,sm(0x2c2c32,.45,.7),.04,.2,.04,0,.88,.0).rotation.x=0;
    var sp2=ad(q4,gC,sm(0x2c2c32,.45,.7),.03,.2,.03,0,.7,.14);sp2.rotation.x=PI/2-.4;
    q4.add(lev);lev.position.set(0,1.0,0);ad(lev,gB,sm(0x3a3a40,.5,.6),.03,.03,.5,0,0,.18);ad(lev,gB,sm(0x3a3a40,.5,.6),.03,.03,.2,0,0,-.08);ad(lev,gC,sm(0x6a4a2a,.8),.022,.12,.022,0,-.04,.4).rotation.z=0;
    var bk=ad(q4,gC,sm(0x8a8a90,.4,.7),.1,.17,.1,0,.19,.25);ad(q4,gC,ws2,.082,.005,.082,0,.255,.25);
    var bmat=new T.MeshBasicMaterial({color:0x9fd8ff,transparent:true,opacity:.85});
    for(var di=0;di<3;di++){var d=ad(q4,gS,bmat,.012,.02,.012,0,.55,.27);d.visible=false;dr.push(d);}
    anims.push(function(t){if(!near(-12.6,34.3,10))return;if(ph>0){ph=Math.max(0,ph-.016);lev.rotation.x=Math.sin((1-ph)*PI*6)*.35*Math.min(1,ph*4);
      for(var i=0;i<3;i++){var f=((1-ph)*5+i*.35)%1;dr[i].visible=ph>.1&&ph<.9;dr[i].position.y=.55-f*f*.3;}}
      else{lev.rotation.x*=.9;for(var j=0;j<3;j++)dr[j].visible=false;}});
    item('b91_pump',-12.6,.8,34.3,1.0,['משאבת יד מברזל 🚰 ידית ארוכה, דלי מתכת מתחת לברז.','כמה לחיצות והמים טפטפו לדלי. קר ובהיר.','עוד קצת והכביסה תלך לבד. כמעט.'],function(){ph=1;blip(300,400,.2);});
    F('obj_pump','b_laundry');}catch(e){}
  }catch(e){console.error('r91_basement',e);}
});
