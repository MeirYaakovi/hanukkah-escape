addWing('r44_floor2',function(C){
  /* ריצה 40: קומה שנייה. שני משחקי חדר וארבעה חפצים (CASTLE.r44force=true כופה). */
  var T=C.THREE,PI=Math.PI,Y0=3.6;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['floor2_r44_'+k]=room;C.feats.push('r44:floor2-'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6);
  var glassM=new T.MeshStandardMaterial({color:0x9ad0e8,roughness:.1,transparent:true,opacity:.28,depthWrite:false});
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,Y0+y,z);g.rotation.y=ry||0;C.scene.add(g);return g;}
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  C.r44games=C.r44games||{};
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
      if(old&&!C.r44force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR24=true;nf.isR44=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    C.roomGames[id]=nf;C.r44games[id]=nf;F('game_'+slug,id);}
  var on2=false,anims=[];
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){var on=cam.position.y>4.5&&cam.position.y<6.5&&cam.position.z<-15.5&&cam.position.z>-35;if(on!==on2){on2=on;}};
  C.winAnim.push(function(t){if(!on2)return;for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* חדר המשחקים: "טבעות הסביבון" - שלוש טבעות מצומדות, כל סיבוב מזיז גם את הבאה */
  variant('f2_games','coupledrings',function(box,g){
    head(box,'🎡 טבעות הסביבון','שלוש טבעות. סיבוב של טבעת מזיז אותה צעד אחד, וגם את הטבעת שאחריה שני צעדים. הביאו את שלושתן ל-🕎 בו זמנית.');
    var SY=['🕎','🕯️','🍩','🎲','⭐','🧈'],o=[0,0,0],c=[0,0,0],mv=0,sp=[],bt=[];
    do{for(var i=0;i<3;i++)c[i]=ri(0,5);o=[0,0,0];for(i=0;i<3;i++)for(var k=0;k<c[i];k++){o[i]=(o[i]+1)%6;o[(i+1)%3]=(o[(i+1)%3]+2)%6;}}while(o[0]+o[1]+o[2]===0||c[0]+c[1]+c[2]<4);
    var wrap=el('div','display:flex;flex-direction:column;gap:8px;align-items:center;margin:8px 0',null,box);
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff','מהלכים: 0',box);
    function paint(){for(var i=0;i<3;i++){sp[i].textContent=SY[o[i]];sp[i].style.background=o[i]===0?'#f0d040':'rgba(255,255,255,.12)';}}
    function press(i){o[i]=(o[i]+1)%6;o[(i+1)%3]=(o[(i+1)%3]+2)%6;}
    for(var i=0;i<3;i++)(function(i){var r=el('div','display:flex;gap:10px;align-items:center;justify-content:center',null,wrap);
      sp.push(el('div','width:64px;height:56px;border-radius:12px;font-size:32px;display:flex;align-items:center;justify-content:center',null,r));
      var b=el('button',BTN+'width:110px;height:52px','סובבו ↻',r);bt.push(b);
      b.onclick=function(){if(g.dead)return;press(i);mv++;C.sfx('pick');snd(330+i*110,0,.07,'triangle');paint();info.textContent='מהלכים: '+mv;
        if(o[0]===0&&o[1]===0&&o[2]===0){C.sfx('ok');g.later(function(){g.win('כל הטבעות התיישרו.');},300);}};})(i);
    paint();
    g.solve=function(){
      for(var j=0;j<3&&!g.dead;j++){var t=(6-c[j])%6;while(t-->0&&!g.dead)bt[j].click();}};
  });
  /* חדר הילדים: "רכבת מסודרת" - החלפת קרונות שכנים בתקציב מהלכים */
  variant('f2_nurs','trainswap',function(box,g){
    head(box,'🚂 רכבת מסודרת','סדרו את הקרונות מ-1 עד 6. לוחצים על קרון ואז על שכנו כדי להחליף ביניהם. יש מספר מוגבל של החלפות.');
    var st,start,inv,budget,left,sel=-1,cs=[];
    function invs(a){var n=0;for(var i=0;i<a.length;i++)for(var j=i+1;j<a.length;j++)if(a[i]>a[j])n++;return n;}
    do{start=shuf([1,2,3,4,5,6]);inv=invs(start);}while(inv<5);
    budget=inv+2;st=start.slice();left=budget;
    var row=el('div','display:flex;flex-wrap:wrap;gap:6px;justify-content:center;direction:ltr;margin:8px 0',null,box);
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff','',box);
    var rs=el('button',BTN+'display:block;margin:6px auto;padding:0 16px','התחילו מחדש',box);
    function paint(){for(var i=0;i<6;i++){cs[i].textContent=st[i];cs[i].style.background=i===sel?'#f0d040':'#5a8ad0';cs[i].style.color=i===sel?'#222':'#fff';}
      info.textContent='החלפות שנותרו: '+left;}
    function reset(){st=start.slice();left=budget;sel=-1;paint();}
    function chk(){for(var i=0;i<6;i++)if(st[i]!==i+1)return false;return true;}
    for(var i=0;i<6;i++)(function(i){var b=el('button',BTN+'width:48px;height:56px;font-size:22px;font-weight:bold','',row);cs.push(b);
      b.onclick=function(){if(g.dead)return;
        if(sel<0){sel=i;paint();return;}
        if(sel===i){sel=-1;paint();return;}
        if(Math.abs(sel-i)!==1){sel=i;paint();return;}
        var t=st[sel];st[sel]=st[i];st[i]=t;sel=-1;left--;C.sfx('pick');snd(280+st[i]*40,0,.06,'triangle');paint();
        if(chk()){C.sfx('ok');g.later(function(){g.win('הרכבת מסודרת ויוצאת לדרך.');},300);return;}
        if(left<=0){info.textContent='נגמרו ההחלפות. מתחילים מחדש.';C.sfx('bad');g.later(reset,700);}};})(i);
    rs.onclick=function(){if(!g.dead)reset();};
    paint();
    g.solve=function(){reset();var n=0,sw=true;while(sw&&!g.dead&&n++<60){sw=false;for(var i=0;i<5;i++)if(st[i]>st[i+1]){cs[i].click();cs[i+1].click();sw=true;}}};
  });

  /* ===== חפצים ===== */
  /* חדר האמבטיה: פינגווין גומי מתנדנד על שרפרף */
  try{var d1=gp(-4.3,0,-22.7,PI),pg=new T.Group(),pw=0;
    ad(d1,gC,sm(0x6a4a2a,.7),.2,.04,.2,0,.4,0);ad(d1,gC,sm(0x4a2e14,.7),.03,.4,.03,0,.2,0);ad(d1,gC,sm(0x4a2e14,.7),.14,.03,.14,0,.02,0);
    d1.add(pg);pg.position.set(0,.44,0);
    ad(pg,gS,sm(0x181820,.5),.08,.11,.07,0,.11,0);ad(pg,gS,sm(0xf4f4f0,.5),.05,.08,.04,0,.1,.04);ad(pg,gS,sm(0x181820,.5),.055,.055,.05,0,.23,0);
    ad(pg,gB,sm(0xf09020,.5),.03,.015,.04,0,.22,.06);ad(pg,gB,sm(0xf09020,.5),.035,.01,.05,-.04,.01,.04);ad(pg,gB,sm(0xf09020,.5),.035,.01,.05,.04,.01,.04);
    anims.push(function(t){pw=Math.max(0,pw-.012);pg.rotation.z=Math.sin(t*(1.6+pw*4))*(.08+pw*.3);});
    item('f44_penguin',-4.3,.6,-22.7,.55,['פינגווין גומי על שרפרף 🐧. מתנדנד כאילו הוא על קרח.','פינגווין באמבטיה: סוף סוף מישהו שמרגיש בבית.','הוא מבטיח לא להתיז על אף אחד.'],function(){pw=1;snd(520,390,.1,'sine');});
    F('penguin','f2_bath');}catch(e){}
  /* חדר המוזיקה: עמוד פעמוני יד מתנדנדים */
  try{var d2=gp(11.2,0,-29.75,-PI/2),bl=[],bw=0;
    ad(d2,gB,sm(0x4a2e14,.7),.05,.9,.05,-.25,.45,0);ad(d2,gB,sm(0x4a2e14,.7),.05,.9,.05,.25,.45,0);ad(d2,gB,sm(0x5a3a1c,.7),.6,.04,.06,0,.9,0);
    for(var q=0;q<4;q++){var bg=new T.Group();bg.position.set(-.18+q*.12,.89,0);d2.add(bg);ad(bg,gC,sm(0x7a4a20,.6),.008,.1,.008,0,-.05,0);
      ad(bg,gS,sm(0xe0b030,.3,.8),.035,.04,.035,0,-.13,0);ad(bg,gS,sm(0x6a4a10,.5),.01,.01,.01,0,-.17,0);bl.push({g:bg,ph:q*1.3});}
    anims.push(function(t){bw=Math.max(0,bw-.01);for(var i=0;i<bl.length;i++)bl[i].g.rotation.z=Math.sin(t*(1.4+bw*4)+bl[i].ph)*(.08+bw*.4);});
    item('f44_handbells',11.2,.7,-29.75,.55,['פעמוני יד על מתלה 🔔. ארבעה צלילים, ארבעה גדלים.','בלילות החנוכה הם מצלצלים לבד מעט.','דינג, דונג, דינג, דונג.'],function(){bw=1;snd(784,988,.12,'sine');snd(660,880,.12,'sine');});
    F('handbells','f2_music');}catch(e){}
  /* המרפסת: חמניה בעציץ שמסתובבת לפי הירח */
  try{var d3=gp(-8.8,0,-30.6,0),sf=new T.Group(),sv=0;
    ad(d3,gC,sm(0xa8602c,.8),.14,.2,.14,0,.1,0);ad(d3,gC,sm(0x3a2a1a,.9),.12,.02,.12,0,.21,0);ad(d3,gC,sm(0x3a8a30,.8),.015,.55,.015,0,.5,0);
    ad(d3,gB,sm(0x3a8a30,.8),.1,.01,.05,.07,.4,0).rotation.z=.4;ad(d3,gB,sm(0x3a8a30,.8),.1,.01,.05,-.07,.33,0).rotation.z=-.4;
    d3.add(sf);sf.position.set(0,.8,0);
    for(var p=0;p<10;p++){var pa=p/10*PI*2;var pt=ad(sf,gS,sm(0xf4c820,.7),.03,.05,.008,Math.cos(pa)*.075,Math.sin(pa)*.075,0);pt.rotation.z=pa-PI/2;}
    ad(sf,gC,sm(0x4a2a10,.9),.06,.015,.06,0,0,.01).rotation.x=PI/2;
    anims.push(function(t){sv=Math.max(0,sv-.01);sf.rotation.y=Math.sin(t*.4+sv*6)*.5;sf.rotation.x=Math.sin(t*.7)*.05;});
    item('f44_sunflower',-8.8,.8,-30.6,.55,['חמניה בעציץ 🌻. היא מסתכלת על הירח ולא על השמש.','החמניה מחפשת אור, וכל נר חנוכה זה בונוס.','עציץ קטן עם חלום גדול.'],function(){sv=1;snd(440,550,.1,'triangle');});
    F('sunflower','f2_balc');}catch(e){}
  /* סדנת התפירה: דובדבן סיכות עם כדור צמר מתגלגל */
  try{var d4=gp(-4.0,0,-28.9,PI/2),yb=new T.Group(),yr=0;
    ad(d4,gC,sm(0x5a3a1c,.7),.25,.04,.25,0,.5,0);ad(d4,gC,sm(0x4a2e14,.7),.04,.5,.04,0,.25,0);ad(d4,gC,sm(0x4a2e14,.7),.16,.03,.16,0,.02,0);
    d4.add(yb);yb.position.set(0,.6,0);
    var ym=sm(0xd8404a,.9);ad(yb,gS,ym,.07,.07,.07,0,0,0);for(var w=0;w<3;w++){var wr=ad(yb,gC,sm(0xf4e0a0,.9),.072,.003,.072,0,(w-1)*.03,0);wr.rotation.x=(w-1)*.5;}
    ad(d4,gC,sm(0xe0e0e8,.3,.7),.004,.1,.004,.12,.57,.05).rotation.z=.3;
    anims.push(function(t){yr=Math.max(0,yr-.01);yb.rotation.y=t*(.5+yr*5);yb.position.y=.6+Math.abs(Math.sin(t*(1.1+yr*3)))*(.01+yr*.05);});
    item('f44_yarnball',-4.0,.6,-28.9,.55,['כדור צמר אדום על שולחן קטן 🧶. מקפץ בשקט.','חוט אחד ארוך, ועוד סוודר לחנוכה.','החתולים ברחו, והצמר נשאר.'],function(){yr=1;snd(600,700,.08,'triangle');});
    F('yarnball','f2_work');}catch(e){}
});
