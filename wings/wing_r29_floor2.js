addWing('r29_floor2',function(C){
  /* ריצה 29: קומה שנייה. שני משחקי חדר חדשים (CASTLE.r29force=true כופה) וחמישה חפצים. */
  var T=C.THREE,PI=Math.PI,Y0=3.6;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['floor2_r29_'+k]=room;C.feats.push('r29:floor2-'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6);
  var glassM=new T.MeshStandardMaterial({color:0x9ad0e8,roughness:.1,transparent:true,opacity:.28,depthWrite:false});
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,Y0+y,z);g.rotation.y=ry||0;C.scene.add(g);return g;}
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
      if(old&&!C.r29force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR29=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    C.roomGames[id]=nf;F('game_'+slug,id);}
  var on2=false,anims=[];
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){var on=cam.position.y>4.5&&cam.position.y<6.5&&cam.position.z<-15.5&&cam.position.z>-35;if(on!==on2){on2=on;}};
  C.winAnim.push(function(t){if(!on2)return;for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* חדר המשחקים: "ערימת הסופגניות" - לוקחים 1 עד 3 מתוך 15, מי שלוקח את האחרונה מנצח */
  variant('f2_games','donutpile',function(box,g){
    head(box,'🍩 ערימת הסופגניות','יש 15 סופגניות. כל תור לוקחים 1, 2 או 3, ואחריכם לוקח היריב. מי שלוקח את האחרונה מנצח.');
    var n=15,info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin-bottom:6px','',box);
    var pile=el('div','text-align:center;font-size:22px;letter-spacing:2px;min-height:60px;line-height:1.3;margin-bottom:8px;direction:ltr',null,box);
    var row=el('div','display:flex;gap:12px;justify-content:center;direction:ltr',null,box),bs=[];
    function draw(){pile.textContent=n>0?new Array(n+1).join('🍩'):'—';bs.forEach(function(b,i){b.style.opacity=(i+1<=n)?1:.35;});}
    function take(k){if(g.dead||k>n)return;n-=k;C.sfx('pick');
      if(n===0){draw();C.sfx('ok');info.textContent='לקחתם את האחרונה!';g.later(function(){g.win('הסופגניה האחרונה שלכם.');},350);return;}
      var r=n%4,m=r||ri(1,3);if(m>n)m=n;n-=m;
      if(n===0){info.textContent='היריב לקח את האחרונה. מתחילים מחדש.';C.sfx('bad');n=15;}
      else info.textContent='היריב לקח '+m+'. נשארו '+n+'.';
      draw();}
    [1,2,3].forEach(function(k){var b=el('button',BTN+'width:84px;height:56px',"קחו "+k,row);bs.push(b);b.onclick=function(){take(k);};});
    draw();
    g.solve=function(){for(var i=0;i<40&&!g.won;i++){var k=n%4||1;bs[k-1].click();}};
  });
  /* חדר השינה: "כבו את האורות" - לחיצה הופכת משבצת ואת שכנותיה */
  variant('f2_master','lightsout',function(box,g){
    head(box,'🕯️ כבו את כל הנרות','לחיצה על נר הופכת אותו ואת ארבעת שכניו (למעלה, למטה, ימין ושמאל). כבו את כולם.');
    var st=[],cells=[],seq=[],info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin-bottom:6px','',box),moves=0;
    var grid=el('div','display:grid;grid-template-columns:repeat(3,70px);gap:8px;justify-content:center;direction:ltr',null,box);
    for(var i=0;i<9;i++)st[i]=0;
    function flip(i){var r=Math.floor(i/3),c=i%3;st[i]^=1;if(r>0)st[i-3]^=1;if(r<2)st[i+3]^=1;if(c>0)st[i-1]^=1;if(c<2)st[i+1]^=1;}
    shuf([0,1,2,3,4,5,6,7,8]).slice(0,ri(4,6)).forEach(function(i){seq.push(i);flip(i);});
    function draw(){cells.forEach(function(b,i){b.textContent=st[i]?'🔥':'🕯️';b.style.background=st[i]?'rgba(255,190,80,.4)':'rgba(255,255,255,.08)';});}
    function lit(){return st.some(function(v){return v;});}
    for(var i=0;i<9;i++)(function(i){var b=el('button',BTN+'width:70px;height:70px;font-size:30px',null,grid);cells.push(b);
      b.onclick=function(){if(g.dead)return;flip(i);moves++;C.sfx('pick');draw();info.textContent='מהלכים: '+moves;
        if(!lit()){C.sfx('ok');g.later(function(){g.win('כל הנרות כבויים.');},350);}};})(i);
    draw();
    g.solve=function(){seq.forEach(function(i){cells[i].click();});};
  });

  /* ===== חפצים ===== */
  /* גלריית האבות: שרשרת דגלוני משפחה מתנדנדים */
  try{var d1=gp(0,0,-29.5,0),pn=[],pc=[0x2a5a9a,0xf0f0f0,0xd8a830,0x2a5a9a,0xf0f0f0,0xd8a830,0x2a5a9a,0xf0f0f0,0xd8a830];
    ad(d1,gB,sm(0x6a5a3a,.8),5.8,.012,.012,0,3.08,0);
    for(var k=0;k<9;k++){var pg=new T.Group();pg.position.set(-2.6+k*.65,3.08,0);d1.add(pg);ad(pg,gB,sm(pc[k],.7,0,k%3==1?0:0x080808),.15,.15,.01,0,-.12,0).rotation.z=PI/4;pn.push(pg);}
    var pv=0;anims.push(function(t){pv=Math.max(0,pv-.01);for(var k=0;k<9;k++)pn[k].rotation.z=Math.sin(t*1.5+k*.7)*(.05+pv*.2);});
    item('f29_pennants',0,2.7,-29.5,1.4,['דגלוני משפחה 🚩. כחול, לבן וזהב, צבעי החג.','הדגלונים מתנופפים בלי רוח. אולי רוח של זיכרונות.','שרשרת דגלים לאורך הגלריה. כל אחד מייצג דור.'],function(){pv=2;snd(500,750,.15,'triangle');});
    F('pennants','f2_hall');}catch(e){}
  /* חדר השינה: תליון זכוכית צבעוני מסתובב ליד החלון */
  try{var d2=gp(-4.6,0,-20.9,0),sc=new T.Group(),scm=[0xff5050,0x50c0ff,0xffd050,0x70e070].map(function(h){return sm(h,.2,0,h&0x7f7f7f);}),sp=0;
    sc.position.set(0,2.75,0);d2.add(sc);ad(d2,gC,sm(0x3a3a3a,.5,.5),.003,.25,.003,0,2.95,0);
    for(var k=0;k<4;k++){var a=k*PI/2;ad(sc,gB,scm[k],.07,.07,.012,Math.cos(a)*.1,-.02-(k%2)*.04,Math.sin(a)*.1).rotation.set(PI/4,a,PI/4);}
    ad(sc,gS,sm(0xffffff,.1,.2,0x606060),.05,.05,.05,0,-.05,0);
    anims.push(function(t){sp=Math.max(0,sp-.02);sc.rotation.y=t*(.6+sp*3);});
    item('f29_suncatcher',-4.6,2.5,-20.9,.7,['תליון זכוכית צבעוני 🔮. מפזר צבעים על הקיר.','הוא מסתובב לאט וצובע את הקיר באדום וכחול.','ארבע אבנים וחרוז אחד. קשת קטנה בחדר השינה.'],function(){sp=2;snd(900,1350,.3,'sine');});
    F('suncatcher','f2_master');}catch(e){}
  /* סדנת התפירה: מובייל סלילי חוט תלוי מהתקרה */
  try{var d3=gp(-5.4,0,-27.9,0),spl=[],pw=0,spc=[0xc03030,0x3070c0,0xe0c040,0x40a060];
    ad(d3,gC,sm(0x3a3a3a,.5,.5),.003,.3,.003,0,2.95,0);ad(d3,gB,sm(0x5a3a1a,.7),.3,.012,.012,0,2.8,0);
    for(var k=0;k<4;k++){var sg3=new T.Group();sg3.position.set(-.12+k*.08,2.8,0);d3.add(sg3);ad(sg3,gC,sm(0xd8d8c0,.8),.002,.1,.002,0,-.05,0);ad(sg3,gC,sm(0xd8c8a0,.8),.03,.025,.03,0,-.12,0);ad(sg3,gC,sm(spc[k],.8),.026,.03,.026,0,-.12,0);spl.push(sg3);}
    anims.push(function(t){pw=Math.max(0,pw-.015);for(var k=0;k<4;k++){spl[k].rotation.z=Math.sin(t*1.8+k*1.1)*(.06+pw*.15);spl[k].rotation.y=t*.8*(k%2?1:-1);}});
    item('f29_spoolmobile',-5.4,2.6,-27.9,.7,['מובייל סלילי חוט 🧵. ארבעה צבעים ואין אף קשר.','הסלילים מסתובבים לאט. החייטת אוהבת להסתכל עליהם.','חוט אדום, כחול, צהוב וירוק. כל מה שצריך לתפירה.'],function(){pw=2;snd(700,1000,.15,'triangle');});
    F('spoolmobile','f2_work');}catch(e){}
  /* האמבטיה: מובייל צדפים תלוי מהתקרה */
  try{var d4=gp(-7.6,0,-23.8,0),shM=new T.MeshStandardMaterial({color:0xf4e4e0,roughness:.3,metalness:.2,emissive:0xff9ab0,emissiveIntensity:.1}),sg=0,shs=[];
    ad(d4,gC,sm(0x3a3a3a,.5,.5),.003,.3,.003,0,2.95,0);ad(d4,gC,sm(0xb08a40,.4,.6),.14,.01,.14,0,2.8,0);
    for(var k=0;k<5;k++){var a5=k*PI*2/5,sh=new T.Group();sh.position.set(Math.cos(a5)*.12,2.8,Math.sin(a5)*.12);d4.add(sh);ad(sh,gC,sm(0xd8d8c0,.8),.002,.1,.002,0,-.05,0);ad(sh,gS,shM,.045,.03,.035,0,-.12,0);ad(sh,gB,shM,.05,.015,.015,0,-.14,0);shs.push(sh);}
    anims.push(function(t){sg=Math.max(0,sg-.015);shM.emissiveIntensity=.12+Math.sin(t*1.6)*.08+sg*.5;for(var k=0;k<5;k++)shs[k].rotation.z=Math.sin(t*1.3+k)*(.05+sg*.12);});
    item('f29_shell',-7.6,2.6,-23.8,.7,['מובייל צדפים 🐚. אם מקשיבים אפשר לשמוע את הים.','הצדפות מנצנצות בורוד. מישהו הביא אותן מחוף הים.','חמש צדפות ורודות תלויות מעל האמבט, לחלומות רטובים.'],function(){sg=2;snd(400,600,.4,'sine');});
    F('shell','f2_bath');}catch(e){}
  /* חדר המשחקים: עריסת ניוטון על הקיר */
  try{var d5=gp(10.0,0,-31.9,0),nb=[],ns=0,metal=sm(0xd0d4dc,.2,.9);
    ad(d5,gB,sm(0x5a3a1a,.7),.5,.025,.06,0,3.0,0);
    ad(d5,gC,sm(0x303030,.5),.002,.2,.002,-.24,3.1,0);ad(d5,gC,sm(0x303030,.5),.002,.2,.002,.24,3.1,0);
    for(var k=0;k<5;k++){var pv5=new T.Group();pv5.position.set(-.16+k*.08,3.0,0);d5.add(pv5);ad(pv5,gC,sm(0x303030,.5),.002,.17,.002,0,-.085,0);ad(pv5,gS,metal,.04,.04,.04,0,-.19,0);nb.push(pv5);}
    anims.push(function(t){ns=Math.max(0,ns-.006);var s=Math.sin(t*4),A=.45+ns*.2;nb[0].rotation.z=-Math.max(0,s)*A;nb[4].rotation.z=Math.max(0,-s)*A;});
    item('f29_cradle',10.0,2.7,-31.9,.6,['עריסת ניוטון ⚪. כדור אחד פוגע וכדור אחד קופץ.','קליק, קליק, קליק. המשחקים מקבלים קצב.','פיזיקה נוצצת על הקיר. האנרגיה עוברת ולא נעלמת.'],function(){ns=2;snd(1800,1800,.05,'square');});
    F('cradle','f2_games');}catch(e){}
});
