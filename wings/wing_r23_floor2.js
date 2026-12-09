addWing('r23_floor2',function(C){
  /* ריצה 14: קומה שנייה. שני משחקי חדר חדשים (CASTLE.r23force=true כופה) ושבעה חפצים. */
  var T=C.THREE,PI=Math.PI,Y0=3.6;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];
  function F(k,room){C.feat['floor2_r23_'+k]=room;C.feats=C.feats||[];C.feats.push('r23:floor2:'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.userData.r23=1;o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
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
      if(old&&!C.r23force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR14=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    C.roomGames[id]=nf;F('game_'+slug,id);}
  /* פעיל רק כשהשחקן בקומה השנייה */
  var on2=false,anims=[];
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){var on=cam.position.y>4.5&&cam.position.y<6.5&&cam.position.z<-15.5&&cam.position.z>-35;if(on!==on2){on2=on;}};
  C.winAnim.push(function(t){if(!on2)return;for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* חדר המוזיקה: "סולם הצלילים" - מסדרים חמישה צלילים מהנמוך לגבוה לפי שמיעה */
  variant('f2_music','pitchladder',function(box,g){
    head(box,'🎼 סולם הצלילים','לחצו על כל פעמון ושמעו אותו. הקישו על כולם לפי הסדר מהצליל הנמוך אל הגבוה. טעות מחזירה להתחלה.');
    var pool=shuf([262,294,330,349,392,440,494,523,587,659]).slice(0,5),ord=pool.slice().sort(function(a,b){return a-b;}),idx=0;
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin-bottom:6px',null,box);
    var row=el('div','display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin:8px 0',null,box),bt=[];
    function reset(){idx=0;bt.forEach(function(b){b.dataset.d='';b.style.background='rgba(255,255,255,.1)';b.style.opacity=1;});}
    pool.forEach(function(f,i){var b=el('button',BTN+'width:56px;height:84px;font-size:28px',null,row);b.textContent='🔔';bt.push(b);
      b.onclick=function(){if(g.dead||b.dataset.d==='1')return;snd(f,0,.35,'triangle');
        if(f===ord[idx]){idx++;b.dataset.d='1';b.style.background='rgba(80,200,110,.35)';b.style.opacity=.6;C.sfx('pick');info.textContent=idx+' מתוך 5';
          if(idx>=5){C.sfx('ok');g.fin(function(){g.win('הפעמונים מסודרים כמו סולם. התיבה נפתחת.');},350);}}
        else{C.sfx('bad');info.textContent='זה לא הצליל הבא. מתחילים מחדש.';reset();}};});
    info.textContent='חמישה פעמונים. מי הנמוך ביותר?';
    g.solve=function(){g.fast=true;var s=bt.slice().sort(function(a,b){return pool[bt.indexOf(a)]-pool[bt.indexOf(b)];});s.forEach(function(b){b.click();});};
  });
  /* חדר המשחקים: "מצאו את הסביבון" - רשת 4x4, כל לחיצה מראה חץ לכיוון הסביבון, ארבעה ניסיונות */
  variant('f2_games','findtop',function(box,g){
    head(box,'🪀 מצאו את הסביבון','הסביבון מוסתר באחד הריבועים. כל לחיצה מראה חץ לכיוונו. יש לכם ארבעה ניסיונות בכל סבב.');
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin-bottom:6px',null,box);
    var grid=el('div','display:grid;grid-template-columns:repeat(4,56px);gap:6px;justify-content:center;margin:8px 0',null,box),cells=[],tx=0,ty=0,left=4;
    var AR={'-1,-1':'↖','0,-1':'⬆','1,-1':'↗','-1,0':'⬅','1,0':'➡','-1,1':'↙','0,1':'⬇','1,1':'↘'};
    function newRound(){tx=Math.floor(Math.random()*4);ty=Math.floor(Math.random()*4);left=4;cells.forEach(function(c){c.textContent='';c.disabled=false;c.style.opacity=1;});info.textContent='נשארו '+left+' ניסיונות.';}
    for(var i=0;i<16;i++)(function(i){var x=i%4,y=Math.floor(i/4),b=el('button',BTN+'width:56px;height:56px;font-size:26px',null,grid);cells.push(b);b.dataset.x=x;b.dataset.y=y;
      b.onclick=function(){if(g.dead||b.disabled)return;
        if(x===tx&&y===ty){b.textContent='🪀';C.sfx('ok');g.fin(function(){g.win('הסביבון נמצא. המגירה נפתחת.');},300);return;}
        b.disabled=true;b.style.opacity=.6;left--;b.textContent=AR[Math.sign(tx-x)+','+Math.sign(ty-y)];C.sfx('pick');
        if(left<=0){C.sfx('bad');info.textContent='נגמרו הניסיונות. הסביבון זז למקום חדש.';g.later(newRound,900);}else info.textContent='נשארו '+left+' ניסיונות.';};})(i);
    newRound();
    g.solve=function(){g.fast=true;cells[ty*4+tx].click();};
  });

  /* ===== חפצים ===== */
  /* הספרייה: גלובוס מסתובב על מעמד */
  try{var o1=gp(10.9,0,-22.4,0),gl=new T.Group(),gs=0;
    ad(o1,gC,sm(0x3a2a1a,.6),.16,.03,.16,0,.015,0);ad(o1,gC,sm(0x4a3220,.8),.025,.5,.025,0,.26,0);ad(o1,gC,sm(0x4a3220,.8),.1,.01,.1,0,.52,0);
    gl.position.set(0,.74,0);gl.rotation.z=.4;o1.add(gl);ad(gl,gS,sm(0x2a6a9a,.5),.18,.18,.18,0,0,0);
    ad(gl,gS,sm(0x4a9a4a,.7),.07,.09,.05,.06,.03,.13);ad(gl,gS,sm(0x4a9a4a,.7),.06,.07,.06,-.1,.04,-.12);ad(gl,gS,sm(0xc8a850,.7),.05,.06,.05,-.1,-.08,.12);
    ad(o1,gC,sm(0xd8a830,.3,.8),.012,.25,.012,.2,.74,0).rotation.z=0;
    anims.push(function(t){gs=Math.max(0,gs-.012);gl.rotation.y=t*(.3+gs*3);});
    item('f23_globe',10.9,.8,-22.4,.5,['גלובוס על מעמד 🌍. מישהו סימן עליו את דרך ההגירה של המשפחה.','הוא מסתובב לאט. יהודה המכבי לא הכיר את רוב היבשות האלה.','ארץ ישראל קטנה על הגלובוס, אבל הסיפור שלה גדול.'],function(){gs=3;snd(440,520,.1,'sine');});
    F('globe','f2_lib');}catch(e){}
  /* חדר הילדים: ארנב בד על הרצפה שקופץ */
  try{var o2=gp(6.3,0,-17.5,.5),bn=new T.Group(),bh=0;
    bn.position.set(0,0,0);o2.add(bn);var fu=sm(0xe8e0d8,.95);
    ad(bn,gS,fu,.1,.09,.12,0,.09,0);ad(bn,gS,fu,.07,.07,.07,0,.2,.08);ad(bn,gS,fu,.02,.09,.015,-.025,.31,.08);ad(bn,gS,fu,.02,.09,.015,.025,.31,.08);
    ad(bn,gS,sm(0xf0a0b0,.9),.01,.05,.008,-.025,.31,.09);ad(bn,gS,sm(0xf0a0b0,.9),.01,.05,.008,.025,.31,.09);ad(bn,gS,sm(0x202020,.5),.01,.01,.01,-.03,.22,.145);ad(bn,gS,sm(0x202020,.5),.01,.01,.01,.03,.22,.145);ad(bn,gS,fu,.04,.04,.04,0,.1,-.12);
    anims.push(function(t){bh=Math.max(0,bh-.015);bn.position.y=Math.abs(Math.sin(t*9))*bh*.12;bn.rotation.y=Math.sin(t*5)*bh*.3;});
    item('f23_bunny',6.3,.25,-17.5,.4,['ארנב בד 🐰. אוזניים ארוכות ועין כפתור אחת מעוקמת.','הוא קופץ פעם אחת וחוזר לשבת. הילדים מחכים להם בבוקר.','הוא שומר על הסביבונים בלילה. מישהו הזיז אותו פעם? אולי.'],function(){bh=2;snd(500,650,.08,'sine');});
    F('bunny','f2_nurs');}catch(e){}
  /* סדנת התפירה: סל צמר עם כדור שמתגלגל */
  try{var o3=gp(-10.4,0,-27.0,0),yb=new T.Group(),ys=0;
    ad(o3,gC,sm(0x8a6a38,.9),.2,.2,.2,0,.1,0);ad(o3,gC,sm(0x6a4a20,.9),.185,.02,.185,0,.205,0);
    var ym=[sm(0xb02a2a,.95),sm(0x2a5aa0,.95),sm(0xe0b030,.95)];
    for(var k=0;k<3;k++)ad(o3,gS,ym[k],.07,.07,.07,Math.cos(k*2.1)*.07,.26,Math.sin(k*2.1)*.07);
    yb.position.set(.38,.07,.12);o3.add(yb);ad(yb,gS,ym[0],.07,.07,.07,0,0,0);ad(yb,gB,ym[1],.075,.012,.075,0,.01,0);ad(yb,gB,ym[2],.012,.075,.075,0,0,0);
    var thr=ad(o3,gC,ym[0],.004,.004,.004,.2,.05,.1);thr.rotation.z=PI/2;
    anims.push(function(t){ys=Math.max(0,ys-.01);yb.position.x=.38+Math.sin(t*3)*ys*.15;yb.rotation.z=-Math.sin(t*3)*ys*1.5;yb.rotation.x=Math.cos(t*3)*ys*.5;});
    item('f23_yarn',-10.4,.3,-27.0,.5,['סל צמר 🧶. אדום, כחול וזהב, צבעי חנוכה.','כדור צמר מתגלגל. חתול כבר היה פותר את זה.','מחט, חוט וסבלנות. כך נתפרה מעטפת הנר.'],function(){ys=3;snd(330,0,.08,'sine');});
    F('yarn','f2_work');}catch(e){}
  /* האמבטיה: סירת נייר צפה בגיגית */
  try{var o4=gp(-5.0,0,-22.6,0),sb=new T.Group(),sw2=0;
    ad(o4,gC,sm(0xc8ccd4,.4,.5),.28,.2,.28,0,.1,0);ad(o4,gC,sm(0x7aa8d0,.15,.1,0x102838),.25,.005,.25,0,.19,0);
    sb.position.set(0,.2,0);o4.add(sb);var pa=sm(0xf4f0e0,.8);
    ad(sb,gB,pa,.12,.025,.04,0,.01,0);ad(sb,gB,pa,.03,.045,.04,-.065,.03,0).rotation.z=.4;ad(sb,gB,pa,.03,.045,.04,.065,.03,0).rotation.z=-.4;ad(sb,gB,pa,.003,.07,.035,0,.065,0);
    anims.push(function(t){sw2=Math.max(0,sw2-.012);sb.position.y=.2+Math.sin(t*2)*.006;sb.rotation.z=Math.sin(t*1.5)*(.05+sw2*.25);sb.position.x=Math.sin(t*1.1)*(.04+sw2*.04);});
    item('f23_boat',-5.0,.3,-22.6,.45,['סירת נייר צפה בגיגית ⛵. היא שטה אל הים הגדול, עד לקצה הכיור.','מישהו קיפל אותה מדף מהספרייה. מקווים שלא היה חשוב.','גלים קטנים בגיגית. סירה אחת, מלח אפס.'],function(){sw2=3;snd(400,300,.12,'sine');});
    F('boat','f2_bath');}catch(e){}
});
