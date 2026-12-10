addWing('r35_floor2',function(C){
  /* ריצה 33: קומה שנייה. שני משחקי חדר וארבעה חפצים (CASTLE.r35force=true כופה). */
  var T=C.THREE,PI=Math.PI,Y0=3.6;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['floor2_r35_'+k]=room;C.feats.push('r35:floor2-'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6);
  var glassM=new T.MeshStandardMaterial({color:0x9ad0e8,roughness:.1,transparent:true,opacity:.28,depthWrite:false});
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,Y0+y,z);g.rotation.y=ry||0;g.userData.r35=true;C.scene.add(g);return g;}
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  var hits=[];
  function ihit(it,x,y,z,r){var h;C.atY(Y0,function(){h=C.mkHit(it,x,y,z,r);});h.material.visible=false;hits.push(h);return h;}
  function item(key,x,y,z,r,msgs,fn){C.items[key]=function(){say(key,msgs);C.sfx('pick');if(fn)fn();};ihit(key,x,y,z,r);}
  function snd(a,b,d,ty){try{if(typeof tone==='function'){tone(a,d||.12,ty||'sine',.05,0);if(b)tone(b,d||.12,ty||'sine',.04,.09);}}catch(e){}}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
  function ri(a,b){return a+Math.floor(Math.random()*(b-a+1));}
  var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';
  function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
  function variant(id,slug,fn){var old=C.roomGames[id],last=null,cur=null;
    var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(clearTimeout);}last=g;
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
      g.later=function(f,ms){var t=setTimeout(function(){if(!g.dead)f();},ms);g.tm.push(t);};
      if(old&&!C.r35force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR24=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    C.roomGames[id]=nf;(C.r35games=C.r35games||{})[id]=nf;F('game_'+slug,id);}
  var on2=false,anims=[];
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){var on=cam.position.y>4.5&&cam.position.y<6.5&&cam.position.z<-15.5&&cam.position.z>-35;if(on!==on2){on2=on;}};
  C.winAnim.push(function(t){if(!on2)return;for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* ספרייה: "חם וקר" - מצאו את הספר האבוד לפי רמזי מרחק */
  variant('f2_lib','hotcold',function(box,g){
    head(box,'📚 חם וקר','ספר אחד אבד על המדף. לחצו על מקום, והרמז יגיד כמה אתם רחוקים ממנו. יש 4 ניסיונות בכל סיבוב.');
    var N=12,tgt=ri(0,N-1),left=4,bs=[];
    var row=el('div','display:flex;gap:4px;justify-content:center;direction:ltr;flex-wrap:wrap;margin:8px 0',null,box);
    var info=el('div','text-align:center;font-size:16px;min-height:44px;color:#bfe3ff','ניסיונות: 4',box);
    function reset(){tgt=ri(0,N-1);left=4;bs.forEach(function(b){b.textContent='📕';b.style.opacity=1;});info.textContent='ניסיונות: 4';}
    for(var i=0;i<N;i++)(function(i){var b=el('button',BTN+'width:44px;height:56px;font-size:22px','📕',row);bs.push(b);
      b.onclick=function(){if(g.dead)return;var d=Math.abs(i-tgt);
        if(d===0){b.textContent='📗';C.sfx('ok');info.textContent='מצאתם את הספר!';g.later(function(){g.win('הספר נמצא.');},400);return;}
        left--;C.sfx('pick');snd(700-d*40,0,.08);b.style.opacity=.4;b.textContent=d>=6?'🥶':d>=3?'😐':'🔥';
        if(left<=0){info.textContent='נגמרו הניסיונות. הספרים התערבבו מחדש.';C.sfx('bad');g.later(reset,1000);}
        else info.textContent=(d>=6?'קר מאוד':d>=3?'פושר':'חם מאוד')+' (רחוק '+d+' מקומות). נשארו '+left+' ניסיונות.';};})(i);
    g.solve=function(){bs[0].click();if(g.dead||g.won)return;var d=tgt;bs[d].click();};
  });
  /* חדר הילדים: "הרכבת בתחנה" - עוצרים את הרכבת בתוך התחנה שלוש פעמים */
  variant('f2_nurs','trainstop',function(box,g){
    head(box,'🚂 הרכבת בתחנה','הרכבת נעה הלוך וחזור. לחצו "עצור" כשהיא בתוך התחנה הירוקה. כל עצירה מוצלחת מקטינה את התחנה. שלוש עצירות מוצלחות.');
    var W=300,ok=0,pos=0,dir=1,zw=90,zc=ri(70,200);
    var track=el('div','position:relative;width:'+W+'px;height:46px;margin:10px auto;background:#3a3a44;border-radius:8px;direction:ltr',null,box);
    var zone=el('div','position:absolute;top:0;height:46px;background:rgba(80,200,100,.55);border-radius:6px',null,track);
    var tr=el('div','position:absolute;top:4px;font-size:34px;line-height:38px','🚂',track);
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin-bottom:6px','תחנות: 0 מתוך 3',box);
    var stop=el('button',BTN+'display:block;margin:0 auto;padding:0 28px','עצור!',box);
    function lay(){zone.style.left=zc+'px';zone.style.width=zw+'px';tr.style.left=pos+'px';}
    function tick(){if(g.dead)return;pos+=dir*(4+ok*2);if(pos>=W-40){pos=W-40;dir=-1;}if(pos<=0){pos=0;dir=1;}lay();g.later(tick,30);}
    stop.onclick=function(){if(g.dead)return;var c=pos+20;
      if(c>=zc&&c<=zc+zw){ok++;C.sfx('pick');snd(500+ok*150,0,.1);zw=Math.max(40,zw-22);zc=ri(20,W-zw-20);info.textContent='תחנות: '+ok+' מתוך 3';if(ok>=3){C.sfx('ok');g.later(function(){g.win('הרכבת הגיעה.');},300);}}
      else{ok=0;zw=90;zc=ri(70,200);C.sfx('bad');info.textContent='החמצתם. מתחילים מחדש. תחנות: 0 מתוך 3';}lay();};
    lay();tick();
    g.solve=function(){var n=0;while(!g.dead&&n++<5){pos=zc+zw/2-20;stop.click();}};
  });

  /* ===== חפצים ===== */
  /* חדר המוזיקה: קנרית בכלוב תלוי */
  try{var c1=gp(8.6,0,-27.6,0),bd=new T.Group(),cb=0,cs=0;
    ad(c1,gC,sm(0x3a3a46,.5,.6),.006,.4,.006,0,3.0,0);ad(c1,gC,sm(0xc8a840,.4,.7),.17,.01,.17,0,2.55,0);ad(c1,gC,sm(0xc8a840,.4,.7),.17,.01,.17,0,2.05,0);
    for(var k=0;k<8;k++){var an=k/8*PI*2;ad(c1,gB,sm(0xc8a840,.4,.7),.006,.5,.006,Math.cos(an)*.16,2.3,Math.sin(an)*.16);}
    ad(c1,gS,sm(0xc8a840,.4,.7),.17,.08,.17,0,2.56,0);
    c1.add(bd);bd.position.set(0,2.2,0);ad(bd,gS,sm(0xf2d030,.8),.05,.045,.035,0,.03,0);ad(bd,gS,sm(0xf2d030,.8),.03,.03,.03,.05,.07,0);ad(bd,gB,sm(0xe88a20,.7),.02,.01,.015,.085,.065,0);ad(bd,gB,sm(0xd8b020,.8),.045,.01,.03,-.06,.02,0);
    ad(c1,gB,sm(0x8a6a3a,.8),.012,.012,.28,0,2.15,0).rotation.y=0;
    anims.push(function(t){cb=Math.max(0,cb-.015);bd.position.y=2.2+Math.max(0,Math.sin(t*5))*.015*(1+cb*3);bd.rotation.y=Math.sin(t*1.3)*.5*(1+cb);c1.rotation.z=Math.sin(t*.9)*.02;});
    item('f35_canary',8.6,2.35,-27.6,.7,['קנרית צהובה 🐤 בכלוב תלוי. היא מקפצת על המוט.','ציוץ-ציוץ! היא מתאמנת לשיר עם הפסנתר.','הקנרית מסובבת את הראש ומקשיבה למנגינה.'],function(){cb=1;snd(1200,1500,.08,'sine');snd(1400,1700,.07,'sine');});
    F('canary','f2_music');}catch(e){}
  /* חדר השינה הראשי: קערת דגי זהב */
  try{var c2=gp(-6.2,0,-21.1,0),fs=[],bub=[],fp=0;
    ad(c2,gB,sm(0x5a3a1c,.7),.4,.5,.3,0,.25,0);
    ad(c2,gS,glassM,.17,.14,.17,0,.65,0);ad(c2,gC,sm(0x6ab8d8,.3,0,0x103040),.15,.1,.15,0,.62,0).material=sm(0x6ab8d8,.3,0,0x103040);
    var fm=sm(0xff8a20,.6,0,0x401800);
    for(var q=0;q<2;q++){var f=new T.Group();ad(f,gS,fm,.035,.02,.015,0,0,0);ad(f,gB,fm,.02,.02,.004,-.04,0,0);c2.add(f);fs.push(f);}
    for(var q2=0;q2<3;q2++){var b=ad(c2,gS,sm(0xffffff,.1,0,0x404040),.008,.008,.008,0,.6,0);bub.push(b);}
    anims.push(function(t){fp=Math.max(0,fp-.015);for(var i=0;i<2;i++){var a=t*(1+i*.4+fp*3)+i*3;fs[i].position.set(Math.cos(a)*.1,.64+i*.02,Math.sin(a)*.1);fs[i].rotation.y=-a;}
      for(var j=0;j<3;j++){var u=(t*.4+j*.33)%1;bub[j].position.set(.03*Math.sin(j*2+t),.58+u*.14,0);bub[j].visible=u<.95;}});
    item('f35_goldfish',-6.2,.65,-21.1,.6,['דגי זהב 🐠 שוחים במעגלים בקערה.','הם שוכחים כל שלוש שניות ומתרגשים מחדש.','בועות קטנות עולות מהמים.'],function(){fp=1;snd(800,1000,.06,'sine');});
    F('goldfish','f2_master');}catch(e){}
  /* חדר האמבטיה: נר ריחני עם להבה ואדי ריח */
  try{var c3=gp(-4.2,0,-25.2,0),fl,wi=[],cd=0;
    ad(c3,gC,sm(0xdcd0c0,.6),.012,.45,.012,0,.45,0);ad(c3,gC,sm(0xdcd0c0,.6),.16,.03,.16,0,.9,0);
    ad(c3,gC,sm(0xe8a0c0,.5),.06,.07,.06,0,.94,0);ad(c3,gC,sm(0xf4f0e8,.4),.045,.01,.045,0,.985,0);
    fl=ad(c3,gS,new T.MeshBasicMaterial({color:0xffc040}),.012,.025,.012,0,1.01,0);
    for(var w=0;w<3;w++)wi.push(ad(c3,gS,new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.3,depthWrite:false}),.02,.02,.02,0,1.05,0));
    anims.push(function(t){cd=Math.max(0,cd-.015);fl.scale.y=.025+Math.sin(t*11)*.006;fl.position.x=Math.sin(t*7)*.002;
      for(var i=0;i<3;i++){var u=(t*.35+i*.33)%1;wi[i].position.set(Math.sin(u*9+i)*.02*(1+cd*2),1.05+u*.25,0);wi[i].scale.setScalar(.012+u*.025);wi[i].material.opacity=.3*(1-u);}});
    item('f35_scentcandle',-4.2,.98,-25.2,.5,['נר ריחני 🕯️ בריח לבנדר. הלהבה רוקדת.','אדי הריח עולים ונעלמים. אפשר להירגע באמבט.','"ריח של שקט", כתוב על התווית.'],function(){cd=1;snd(520,620,.12,'sine');});
    F('scentcandle','f2_bath');}catch(e){}
  /* גלריית האבות: אגרטל עם חמנייה מסתובבת */
  try{var c4=gp(-2.55,0,-24.4,PI/2),sf=new T.Group(),sv=0,sp=0;
    ad(c4,gC,sm(0x7a3a2a,.6),.08,.15,.08,0,.9,0).scale.set(.08,.3,.08);ad(c4,gC,sm(0x7a3a2a,.6),.1,.04,.1,0,.75,0);
    ad(c4,gB,sm(0x5a3a1c,.7),.3,.75,.3,0,.375,0).position.x=0;
    ad(c4,gB,sm(0x3a8a3a,.9),.012,.35,.012,0,1.2,0);
    c4.add(sf);sf.position.set(0,1.4,0);
    for(var p=0;p<10;p++){var pa=p/10*PI*2;var pt=ad(sf,gS,sm(0xf0c020,.8),.015,.045,.008,Math.cos(pa)*.055,Math.sin(pa)*.055,0);pt.rotation.z=pa-PI/2;}
    ad(sf,gC,sm(0x4a2a10,.9),.04,.012,.04,0,0,.01).rotation.x=PI/2;
    anims.push(function(t){sv=Math.max(0,sv-.01);sp+=(.004+sv*.12);sf.rotation.z=sp;sf.rotation.y=Math.sin(t*.5)*.25;});
    item('f35_sunflower',-2.55,1.35,-24.4,.6,['חמנייה 🌻 באגרטל. היא מסתובבת לאט אל האור.','גם בחורף היא מחפשת שמש. תזכורת יפה לחנוכה.','עלי הכותרת מסתובבים כמו גלגל קטן.'],function(){sv=1;snd(700,900,.1,'triangle');});
    F('sunflower','f2_hall');}catch(e){}
});
