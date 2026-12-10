addWing('r37_floor2',function(C){
  /* ריצה 35: קומה שנייה. שני משחקים וארבעה חפצים. */
  var T=C.THREE,PI=Math.PI,Y0=3.6;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];
  function ERR(k,e){try{console.error('r37_floor2 '+k,e);}catch(x){}}
  function F(k,room){C.feat['floor2_r37_'+k]=room;C.feats=C.feats||[];C.feats.push('r37:floor2:'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.userData.r37=1;o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,Y0+y,z);g.rotation.y=ry||0;C.scene.add(g);return g;}
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  var hits=[];
  function ihit(it,x,y,z,r){var h;C.atY(Y0,function(){h=C.mkHit(it,x,y,z,r);});h.material.visible=false;hits.push(h);return h;}
  function item(key,x,y,z,r,msgs,fn){C.items[key]=function(){say(key,msgs);C.sfx('pick');if(fn)fn();};ihit(key,x,y,z,r);}
  function snd(a,b,d,ty){try{if(typeof tone==='function'){tone(a,d||.12,ty||'sine',.05,0);if(b)tone(b,d||.12,ty||'sine',.04,.09);}}catch(e){}}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
  var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';
  function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
  function variant(id,slug,fn){var old=C.roomGames[id],last=null,cur=null;
    var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(clearTimeout);}last=g;
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
      g.fin=function(f,ms){if(g.fast)f();else g.later(f,ms);};
      g.later=function(f,ms){var t=setTimeout(function(){if(!g.dead)f();},ms);g.tm.push(t);};
      if(old&&!C.r37force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR14=true;nf.isR37=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    C.roomGames[id]=nf;(C.r37games=C.r37games||{})[id]=nf;F('game_'+slug,id);}
  var on2=false,anims=[];
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){var on=cam.position.y>4.5&&cam.position.y<6.5&&cam.position.z<-15.5&&cam.position.z>-35;if(on!==on2){on2=on;}};
  C.winAnim.push(function(t){if(!on2)return;for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* הגלריה: מדליקים נרות חנוכה לפי הסדר, בשלושה סבבים */
  try{variant('f2_hall','lightorder',function(box,g){
    head(box,'🕯️ סדר ההדלקה','בכל סבב מוצג הלילה. הדליקו קודם את השמש ואחריה את הנרות, מהנר החדש ביותר (השמאלי) אל הישן. טעות מאפסת את הסבב.');
    var nights=shuf([2,3,4,5,6]).slice(0,3),r=0,step=0,bs=[],sh;
    var info=el('div','text-align:center;font-size:16px;min-height:22px;color:#bfe3ff;margin-bottom:6px',null,box);
    sh=el('button',BTN+'display:block;margin:6px auto;width:64px;height:56px;font-size:26px','🕯️',box);
    var row=el('div','display:flex;gap:4px;justify-content:center;margin:8px 0;direction:ltr',null,box);
    for(var i=0;i<8;i++)(function(i){var b=el('button',BTN+'width:36px;min-width:0;height:56px;font-size:20px','',row);bs.push(b);
      b.onclick=function(){if(g.dead||b.disabled)return;press(i);};})(i);
    sh.onclick=function(){if(g.dead)return;press(-1);};
    function paint(){var n=nights[r];info.textContent='לילה '+n+' (סבב '+(r+1)+' מתוך 3)';sh.textContent='🕯️';sh.style.background='rgba(255,255,255,.1)';
      bs.forEach(function(b,i){var has=i>=8-n;b.disabled=!has;b.textContent=has?'🕯️':'';b.style.opacity=has?1:.2;b.style.background='rgba(255,255,255,.1)';});}
    function press(i){var n=nights[r],want=step===0?-1:8-n+step-1;
      if(i!==want){C.sfx('bad');step=0;paint();return;}
      (i<0?sh:bs[i]).textContent='🔥';(i<0?sh:bs[i]).style.background='rgba(255,190,80,.35)';C.sfx('pick');snd(420+step*60,0,.08);step++;
      if(step>n){step=0;r++;if(r>=3){C.sfx('ok');g.fin(function(){g.win('כל הנרות דולקים. הארגז נפתח.');},300);}else g.fin(paint,500);}}
    paint();
    g.solve=function(){g.fast=true;for(var k=0;k<3&&!g.won;k++){var n=nights[r];press(-1);for(var j=8-n;j<8;j++)press(j);}};
  });}catch(e){ERR('lightorder',e);}
  /* חדר המשחקים: ריבוע קסם 3x3, כל שורה עמודה ואלכסון מסתכמים ל-15 */
  try{variant('f2_games','magicsq',function(box,g){
    head(box,'🔢 ריבוע הקסם','השלימו את התאים הריקים במספרים 1 עד 9 (בלי חזרות), כך שכל שורה, עמודה ואלכסון יסתכמו ל-15. הקישו על תא כדי להחליף מספר.');
    var base=[2,7,6,9,5,1,4,3,8],sol=base.slice(),k,t,i;
    var rot=Math.floor(Math.random()*4);for(k=0;k<rot;k++){t=[];for(i=0;i<9;i++){var rr=Math.floor(i/3),cc=i%3;t[cc*3+(2-rr)]=sol[i];}sol=t;}
    if(Math.random()<.5){t=sol.slice();for(i=0;i<9;i++){t[Math.floor(i/3)*3+(2-i%3)]=sol[i];}sol=t;}
    var blanks=shuf([0,1,2,3,4,5,6,7,8]).slice(0,3),val=sol.slice(),cs=[];blanks.forEach(function(b){val[b]=0;});
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin-bottom:6px',null,box);
    var grid=el('div','display:grid;grid-template-columns:repeat(3,64px);gap:6px;justify-content:center;margin:8px 0;direction:ltr',null,box);
    var L=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
    function check(){var ok=0;L.forEach(function(l){if(val[l[0]]&&val[l[1]]&&val[l[2]]&&val[l[0]]+val[l[1]]+val[l[2]]===15)ok++;});
      var u={},dup=false;val.forEach(function(v){if(v){if(u[v])dup=true;u[v]=1;}});info.textContent='שורות תקינות: '+ok+' מתוך 8';
      if(ok===8&&!dup){C.sfx('ok');g.fin(function(){g.win('הריבוע שלם. הדלת נפתחת.');},300);}}
    for(i=0;i<9;i++)(function(i){var fixed=blanks.indexOf(i)<0;var b=el('button',BTN+'width:64px;height:64px;font-size:28px;'+(fixed?'background:rgba(255,255,255,.04);':'background:rgba(255,200,90,.25);'),val[i]?String(val[i]):'',grid);cs.push(b);
      if(!fixed)b.onclick=function(){if(g.dead)return;val[i]=val[i]%9+1;b.textContent=val[i];C.sfx('pick');check();};})(i);
    check();
    g.solve=function(){g.fast=true;blanks.forEach(function(b){var n=0;while(val[b]!==sol[b]&&n++<10)cs[b].click();});};
  });}catch(e){ERR('magicsq',e);}

  /* ===== חפצים ===== */
  /* חדר השינה: כלב קטן ישן על שטיחון, נושם לאט */
  try{var o1=gp(-10.3,0,-19.1,.3),dg=new T.Group(),dw=0;
    ad(o1,gB,sm(0x7a2a2a,.9),.9,.02,.55,0,.01,0);
    dg.position.set(0,.02,0);o1.add(dg);ad(dg,gS,sm(0xb88a58,.9),.28,.13,.15,0,.13,0);ad(dg,gS,sm(0xb88a58,.9),.1,.09,.09,.27,.12,.02);
    ad(dg,gB,sm(0x5a3a20,.9),.03,.07,.05,.3,.17,.1);ad(dg,gB,sm(0x5a3a20,.9),.03,.07,.05,.3,.17,-.07);ad(dg,gS,sm(0x222222,.5),.015,.012,.015,.36,.13,.02);
    ad(dg,gC,sm(0xb88a58,.9),.025,.12,.025,-.3,.13,0).rotation.z=1.2;
    anims.push(function(t){dw=Math.max(0,dw-.01);dg.scale.y=1+Math.sin(t*1.6)*.05+dw*Math.sin(t*14)*.05;});
    item('f37_dog',-10.3,.3,-19.1,.5,['כלב קטן 🐶 ישן על השטיחון. נושם לאט ובשקט.','הוא פקח עין אחת, בדק שאין בשר, וחזר לישון.','חולם על עצם. אל תעירו.'],function(){dw=3;snd(330,260,.1,'triangle');});
    F('dog','f2_master');}catch(e){ERR('dog',e);}
  /* האמבטיה: ברווזון גומי צף על מים בקערה */
  try{var o2=gp(-4.2,0,-24.6,-PI/2),dk=new T.Group(),db=0;
    ad(o2,gC,sm(0xdde8ee,.4),.22,.3,.22,0,.15,0);ad(o2,gC,sm(0x6ab8e0,.2,.1),.19,.01,.19,0,.305,0);
    dk.position.set(0,.33,0);o2.add(dk);ad(dk,gS,sm(0xf4d020,.5),.07,.045,.05,0,.03,0);ad(dk,gS,sm(0xf4d020,.5),.04,.04,.04,.05,.08,0);ad(dk,gB,sm(0xf08020,.5),.025,.01,.03,.095,.075,0);
    anims.push(function(t){db=Math.max(0,db-.01);dk.position.y=.33+Math.sin(t*2)*.006+db*Math.abs(Math.sin(t*10))*.03;dk.rotation.z=Math.sin(t*1.3)*.08;});
    item('f37_duck',-4.2,.5,-24.6,.45,['ברווזון גומי 🦆 צף בקערה. הוא קצת משועמם.','קווק! הוא מציץ אם אפשר להתרחץ איתו.','ברווז בלי נהר. הוא מסתדר.'],function(){db=3;snd(700,520,.08,'square');});
    F('duck','f2_bath');}catch(e){ERR('duck',e);}
  /* הגלריה: חלון ויטראז' צבעוני בקיר המערבי עם אור מתנדנד */
  try{var o3=gp(-2.93,0,-23.0,PI/2);
    var tx=C.canvasTex(128,192,function(c,w,h){c.fillStyle='#1c1810';c.fillRect(0,0,w,h);var cl=['#c0392b','#2e86c1','#27ae60','#f1c40f','#8e44ad','#e67e22'];
      for(var i=0;i<3;i++)for(var j=0;j<4;j++){c.fillStyle=cl[(i*4+j*2)%6];c.fillRect(6+i*40,6+j*45,36,41);}
      c.fillStyle='rgba(255,255,255,.55)';c.beginPath();c.arc(64,96,14,0,6.3);c.fill();});
    var vm=new T.MeshBasicMaterial({map:tx,transparent:true,opacity:.85,fog:false});
    var vw=new T.Mesh(new T.PlaneGeometry(.6,.9),vm);vw.userData.r37=1;vw.position.set(0,1.75,0);o3.add(vw);
    ad(o3,gB,sm(0x4a3018,.6),.66,.04,.05,0,2.22,0);ad(o3,gB,sm(0x4a3018,.6),.66,.04,.05,0,1.28,0);ad(o3,gB,sm(0x4a3018,.6),.04,.98,.05,-.32,1.75,0);ad(o3,gB,sm(0x4a3018,.6),.04,.98,.05,.32,1.75,0);
    var vb=0;anims.push(function(t){vb=Math.max(0,vb-.01);vm.opacity=.72+Math.sin(t*.7)*.1+vb*.2;});
    item('f37_vitrage',-2.7,1.75,-23.0,.5,['ויטראז\' 🌈 בצבעי הקשת. האור מאחוריו מתנדנד קלות.','אור הלילה מצייר על הרצפה כתמים אדומים וכחולים.','מישהו הרכיב אותו חתיכה אחרי חתיכה. סבלנות של אמן.'],function(){vb=3;snd(780,990,.12,'sine');});
    F('vitrage','f2_hall');}catch(e){ERR('vitrage',e);}
  /* תיקון חפיפה: הכלב הוזז מהמיטה והשולחן אל רצפה פנויה ליד הדלת */
  F('fix','f2_hall');
});
