addWing('r46_basement',function(C){
  /* ריצה 46: מרתף. שני משחקי חדר חדשים (מתחלפים 50/50 עם הקיימים; CASTLE.r46force=true כופה) וארבעה חפצים. */
  try{
  var FBX=6.1,FBZ=24.2;
  var T=C.THREE,FY=-3.6,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];
  function ERR(k,e){try{console.error('r46_basement '+k,e);}catch(x){}}
  function F(k,room){C.feat['basement_r46_'+k]=room;try{C.feats=C.feats||[];C.feats.push('r46:basement:'+k);}catch(e){}}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,FY+y,z);g.rotation.y=ry||0;g.userData.keep=true;g.userData.r46=1;scene.add(g);return g;}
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
      if(old&&!old.isR14&&!C.r46force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR14=true;nf.isR26=true;
    nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    function inst(){var c=C.roomGames[id];(C.r46games=C.r46games||{})[id]=nf;if(c!==nf){old=c&&!c.isR14?c:old;C.roomGames[id]=nf;}}
    inst();F('game_'+slug,id);
    function re(){setTimeout(inst,80);}
    if(document.readyState==='complete')re();else window.addEventListener('load',re);}
  var anims=[];C.winAnim.push(function(t){for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* הכספת: "שומרי הכספת" - 4 שומרים על לוח 4x4, אף שומר לא רואה שומר אחר (שורה, עמודה, אלכסון) */
  try{variant('b_vault','guards',function(box,g){
    head(box,'💂 שומרי הכספת','הציבו 4 שומרים על הלוח. שומר רואה לאורך השורה, העמודה והאלכסונים שלו, ואסור ששני שומרים יראו זה את זה. לחצו על משבצת כדי להציב או להסיר שומר.');
    var N=4,on=[],bt=[],i,sol=[1,3,0,2];
    var info=el('div','text-align:center;font-size:15px;color:#ffd9a0;margin:4px 0;min-height:22px',null,box);
    var grid=el('div','display:grid;grid-template-columns:repeat(4,60px);gap:6px;justify-content:center;margin:8px 0;direction:ltr',null,box);
    function bad(p){var r=Math.floor(p/N),c=p%N;for(var k=0;k<16;k++){if(k===p||!on[k])continue;var kr=Math.floor(k/N),kc=k%N;if(kr===r||kc===c||Math.abs(kr-r)===Math.abs(kc-c))return true;}return false;}
    function draw(){var n=0,cf=0;for(var k=0;k<16;k++){var o=on[k];if(o)n++;var b=o&&bad(k);if(b)cf++;bt[k].textContent=o?'💂':'';bt[k].style.background=b?'rgba(220,60,60,.5)':o?'rgba(255,217,160,.3)':'rgba(255,255,255,.1)';}
      info.textContent='שומרים: '+n+' מתוך 4'+(cf?' (יש שומרים שרואים זה את זה)':'');
      if(n===4&&!cf)g.later(function(){g.win('כל ארבעת השומרים במקום. הכספת נפתחת.');},400);}
    function tap(p){if(g.dead)return;var n=0;for(var k=0;k<16;k++)if(on[k])n++;if(!on[p]&&n>=4){C.sfx('bad');info.textContent='כבר יש 4 שומרים. הסירו אחד קודם.';return;}
      on[p]=on[p]?0:1;C.sfx('pick');blip(on[p]?440:300,0,.06);draw();}
    for(i=0;i<16;i++){on.push(0);(function(p){bt.push(el('button',BTN+'width:60px;height:60px;font-size:26px',null,grid));bt[p].onclick=function(){tap(p);};})(i);}
    draw();
    g.solve=function(){for(var k=0;k<16;k++)on[k]=0;for(var r=0;r<4;r++)on[r*N+sol[r]]=1;draw();};
  });}catch(e){ERR('guards',e);}
  /* חדר הדוודים: "מי גנב את הפחם" - חמישה חשודים, בדיוק הצהרה אחת נכונה */
  try{variant('b_boiler','coalthief',function(box,g){
    head(box,'🕵️ מי גנב את הפחם','לכל חשוד יש הצהרה על הגנב. בדיוק אחת מחמש ההצהרות נכונה. מי הגנב?');
    var nm=['דני','רוני','גילה','יוסי','נועה'],S,th,i,t,c,tries=0;
    do{S=[];for(i=0;i<5;i++){var x;do{x=Math.floor(Math.random()*5);}while(x===i);S.push(x);}
      c=[0,0,0,0,0];S.forEach(function(x){c[x]++;});th=[];c.forEach(function(n,k){if(n===1)th.push(k);});tries++;}while(th.length!==1&&tries<500);
    if(th.length!==1){S=[1,0,0,0,0];th=[1];}t=th[0];
    var lst=el('div','text-align:center;font-size:16px;line-height:1.7;margin:6px 0',null,box);
    for(i=0;i<5;i++)el('div','',nm[i]+': "הגנב הוא '+nm[S[i]]+'"',lst);
    var row=el('div','display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin:8px 0',null,box);
    var msg=el('div','text-align:center;font-size:15px;color:#ffd9a0;min-height:22px',null,box);
    function pick(k){if(g.dead)return;C.sfx('pick');if(k===t){C.sfx('ok');msg.textContent='נכון! '+nm[k]+' גנב את הפחם.';g.later(function(){g.win('הגנב נתפס. הפחם חזר לדוד.');},400);}else{C.sfx('bad');msg.textContent='לא '+nm[k]+'. בדקו שוב: בדיוק הצהרה אחת נכונה.';}}
    nm.forEach(function(n,k){var b=el('button',BTN+'padding:0 14px',n,row);b.onclick=function(){pick(k);};});
    g.solve=function(){pick(t);};
  });}catch(e){ERR('coalthief',e);}

  /* ===== חפצים ===== */
  /* חדר המחסן: קערת זכוכית עם שני דגי זהב שוחים במעגל */
  try{var a1=gp(FBX,0,FBZ,0),fb=new T.Group(),f1=new T.Group(),f2=new T.Group(),bub=[],bi;
    ad(a1,gC,sm(0x5a4a3a,.8),.2,.5,.2,0,.25,0);ad(a1,gC,sm(0x6a5a46,.7),.28,.04,.28,0,.52,0);
    ad(a1,gS,new T.MeshStandardMaterial({color:0x88c8e8,roughness:.1,transparent:true,opacity:.35}),.24,.2,.24,0,.7,0);
    ad(a1,gC,sm(0x2a7ab0,.3,0,0x082030),.2,.1,.2,0,.62,0);
    a1.add(fb);fb.position.set(0,.72,0);fb.add(f1);fb.add(f2);
    [f1,f2].forEach(function(f,k){var c=k?0xff8a20:0xe8b830;ad(f,gS,sm(c,.5,0,0x201000),.05,.03,.025,0,0,0);ad(f,gB,sm(c,.5),.02,.04,.01,-.06,0,0).rotation.z=.4;});
    for(bi=0;bi<3;bi++)bub.push(ad(a1,gS,sm(0xffffff,.2,0,0x405060),.012,.012,.012,0,.7,0));
    a1.userData.r46=1;
    anims.push(function(t){if(!inRoom('b_storage'))return;
      f1.position.set(Math.cos(t*1.4)*.1,Math.sin(t*2)*.02,Math.sin(t*1.4)*.1);f1.rotation.y=-t*1.4;
      f2.position.set(Math.cos(t*1.1+3)*.07,.03+Math.sin(t*1.7)*.02,Math.sin(t*1.1+3)*.07);f2.rotation.y=-t*1.1-3;
      for(var k=0;k<3;k++){var u=(t*.5+k/3)%1;bub[k].position.set(.05*Math.sin(u*9+k),.62+u*.2,.02*k);bub[k].visible=u<.9;}});
    item('b46_fishbowl',FBX,.8,FBZ,.7,['קערת זכוכית עם שני דגי זהב 🐠. הם שוחים במעגל ולא מתעייפים.','הדג הכתום מוביל. הצהוב מנסה להדביק אותו כבר שעה.','בועות עולות לאט. מישהו מאכיל אותם בחשאי.']);
    F('obj_fishbowl','b_storage');}catch(e){ERR('fishbowl',e);}
  /* המסדרון: עכביש יורד ועולה על חוט */
  try{var a2=gp(-3,2.5,19.7,0),sp=new T.Group(),th2=ad(a2,gB,sm(0xdddddd,.9),.006,1,.006,0,-.5,0),i2;
    a2.add(sp);ad(sp,gS,sm(0x151515,.6),.07,.06,.07,0,0,0);ad(sp,gS,sm(0x151515,.6),.04,.04,.04,0,.02,.07);
    for(i2=0;i2<4;i2++){ad(sp,gB,sm(0x151515,.6),.12,.008,.008,.09,0,(i2-1.5)*.03).rotation.z=-.3;ad(sp,gB,sm(0x151515,.6),.12,.008,.008,-.09,0,(i2-1.5)*.03).rotation.z=.3;}
    a2.userData.r46=1;
    anims.push(function(t){if(!inRoom('basement_hall'))return;var d=.35+.3*Math.sin(t*.8);sp.position.y=-d;th2.scale.y=d;th2.position.y=-d/2;sp.rotation.y=t*.5;});
    item('b46_spider',-3,1.9,19.7,.7,['עכביש יורד על חוט 🕷️. הוא עולה ויורד בלי סוף.','הוא טווה קורים על כל המסדרון. קשה להתווכח עם מומחה.','העכביש מתעלם מכם. הוא עסוק בעבודה.']);
    F('obj_spider','basement_hall');}catch(e){ERR('spider',e);}
  /* הכספת: מטבע זהב ענק מסתובב על מעמד */
  try{var a3=gp(-2.8,0,32.4,0),cn=new T.Group();
    ad(a3,gC,sm(0x4a3a2a,.8),.22,.5,.22,0,.25,0);ad(a3,gC,sm(0x6a5a3a,.7),.3,.05,.3,0,.03,0);
    cn.position.set(0,.8,0);a3.add(cn);
    ad(cn,gC,sm(0xe8b830,.3,.8,0x403000),.22,.03,.22,0,0,0).rotation.x=PI/2;ad(cn,gC,sm(0xc89820,.4,.7),.15,.035,.15,0,0,0).rotation.x=PI/2;
    a3.userData.r46=1;
    anims.push(function(t){if(!inRoom('b_vault'))return;cn.rotation.y=t*2.2;cn.position.y=.8+Math.sin(t*1.5)*.04;});
    item('b46_coin',-2.8,.9,32.4,.7,['מטבע זהב ענק מסתובב באוויר 🪙. הוא כמעט נוגע במעמד.','הצד האחד חרוט במנורה. הצד השני חרוט בספרה שנמחקה.','הוא מסתובב בלי הפסקה. מישהו בטח חושב שזה טריק.']);
    F('obj_coin','b_vault');}catch(e){ERR('coin',e);}
  /* חדר הכביסה: מגהץ עם אדים על קרש גיהוץ */
  try{var a4=gp(-12.3,0,32,PI/2),st=[],i3;
    ad(a4,gB,sm(0x9a8a6a,.8),.9,.04,.3,0,.8,0);ad(a4,gB,sm(0x5a5a60,.5,.5),.05,.8,.05,-.25,.4,0).rotation.z=.12;ad(a4,gB,sm(0x5a5a60,.5,.5),.05,.8,.05,.25,.4,0).rotation.z=-.12;
    ad(a4,gB,sm(0x707078,.3,.8),.22,.07,.14,.15,.88,0);ad(a4,gB,sm(0xc03030,.6),.08,.05,.06,.15,.95,0);
    for(i3=0;i3<4;i3++)st.push(ad(a4,gS,sm(0xffffff,.9,0,0x555555),.05,.05,.05,.15,1,0));
    a4.userData.r46=1;
    anims.push(function(t){if(!inRoom('b_laundry'))return;for(var k=0;k<4;k++){var u=(t*.6+k/4)%1;st[k].position.set(.15+Math.sin(u*6+k)*.04,.95+u*.5,0);var s=.03+u*.07;st[k].scale.set(s,s,s);}});
    item('b46_iron',-12.3,.9,32,.7,['מגהץ מהביל על קרש גיהוץ ♨️. יש אדים עולים ממנו.','מישהו שכח אותו דלוק. תיזהרו מהחולצה הלבנה.','האדים נעלמים בתקרה. אולי בגלל זה היא ירוקה.']);
    F('obj_iron','b_laundry');}catch(e){ERR('iron',e);}
  }catch(e){console.error('r46_basement',e);}
});
