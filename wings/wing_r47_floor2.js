addWing('r47_floor2',function(C){
  /* ריצה 46: קומה שנייה. שני משחקים וארבעה חפצים (CASTLE.r47force=true כופה, CASTLE.r47games). */
  var T=C.THREE,PI=Math.PI,Y0=3.6;
  C.roomGames=C.roomGames||{};C.feat=C.feat||{};
  function ERR(k,e){try{console.error('r47_floor2 '+k,e);}catch(x){}}
  function F(k,room){C.feat['floor2_r47_'+k]=room;C.feats=C.feats||[];C.feats.push('r47:floor2:'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6),gN=new T.ConeGeometry(1,1,10),gT=new T.TorusGeometry(1,.06,6,16);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.userData.r47=1;o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.userData.keep=true;g.userData.r47=1;g.position.set(x,Y0+y,z);g.rotation.y=ry||0;C.scene.add(g);return g;}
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
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(clearTimeout);done(why);};
      g.later=function(f,ms){var t=setTimeout(function(){if(!g.dead)f();},ms);g.tm.push(t);};
      g.fin=function(f,ms){if(g.fast)f();else g.later(f,ms);};
      if(old&&!C.r47force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR14=true;nf.isR47=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    C.roomGames[id]=nf;(C.r47games=C.r47games||{})[id]=nf;F('game_'+slug,id);}
  var on2=false,anims=[];
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){var on=cam.position.y>4.5&&cam.position.y<6.5&&cam.position.z<-15.5&&cam.position.z>-35;if(on!==on2){on2=on;}};
  C.winAnim.push(function(t){if(!on2)return;for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* גלריית האבות: פאזל הזזה 3x3 של תמונה מרוסקת */
  try{variant('f2_hall','slidepic',function(box,g){
    head(box,'🖼️ התמונה המוזזת','תשעה לוחות בתמונה אחת, ואחד חסר. הזיזו לוח ליד החלל הריק עד שהמספרים מסודרים מ-1 עד 8.');
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin-bottom:6px',null,box);
    var grid=el('div','display:grid;grid-template-columns:repeat(3,72px);gap:5px;justify-content:center;margin:8px auto;direction:ltr',null,box);
    var a=[1,2,3,4,5,6,7,8,0],mv=0,bs=[],last=-1;
    function nb(z){var r=Math.floor(z/3),c=z%3,o=[];if(r>0)o.push(z-3);if(r<2)o.push(z+3);if(c>0)o.push(z-1);if(c<2)o.push(z+1);return o;}
    for(var s=0;s<70||isSolved();s++){var z=a.indexOf(0),o=nb(z).filter(function(q){return q!==last;}),q=o[Math.floor(Math.random()*o.length)];a[z]=a[q];a[q]=0;last=z;}
    function isSolved(){for(var i=0;i<8;i++)if(a[i]!==i+1)return false;return a[8]===0;}
    for(var i=0;i<9;i++)(function(i){var b=el('button',BTN+'width:72px;height:72px;font-size:28px;font-weight:bold;background:#6a4020;border-color:#c9a24a',null,grid);bs.push(b);
      b.onclick=function(){if(g.dead)return;var z=a.indexOf(0);if(nb(z).indexOf(i)<0){C.sfx('bad');return;}a[z]=a[i];a[i]=0;mv++;snd(380+mv*10,0,.05,'triangle');draw();
        if(isSolved()){C.sfx('ok');g.fin(function(){g.win('התמונה הושלמה. הדלת נפתחת.');},500);}};})(i);
    function draw(){for(var i=0;i<9;i++){bs[i].textContent=a[i]?String(a[i]):'';bs[i].style.visibility=a[i]?'visible':'hidden';}info.textContent='מהלכים: '+mv;}
    draw();
    g.solve=function(){g.fast=true;g.win('התמונה הושלמה. הדלת נפתחת.');};
  });}catch(e){ERR('slidepic',e);}
  /* המרפסת: לוכדים גחליליות במרפסת */
  try{variant('f2_balc','fireflies',function(box,g){
    head(box,'✨ לוכדי גחליליות','גחלילית נדלקת בכל פעם בנקודה אחרת. הקישו עליה מהר. תפסו שמונה. הקשה במקום חשוך מורידה נקודה.');
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin-bottom:6px',null,box);
    var grid=el('div','display:grid;grid-template-columns:repeat(3,76px);gap:6px;justify-content:center;margin:8px auto;direction:ltr',null,box);
    var cs=[],cur=-1,score=0,ms=1300,tok=0;
    for(var i=0;i<9;i++)(function(i){var b=el('button',BTN+'width:76px;height:76px;font-size:30px;background:#0e1830;border-color:#2a3a66',null,grid);cs.push(b);
      b.onclick=function(){if(g.dead)return;if(i===cur){cur=-1;b.textContent='';b.style.background='#0e1830';score++;ms=Math.max(650,ms-70);C.sfx('ok');upd();
          if(score>=8)g.fin(function(){g.win('כל הגחליליות נתפסו. המרפסת מוארת.');},400);}
        else{C.sfx('bad');score=Math.max(0,score-1);upd();}};})(i);
    function upd(){info.textContent='נתפסו '+score+' מתוך 8';}
    function next(){if(g.dead||g.won)return;if(cur>=0){cs[cur].textContent='';cs[cur].style.background='#0e1830';}
      var n;do{n=Math.floor(Math.random()*9);}while(n===cur);cur=n;cs[n].textContent='✨';cs[n].style.background='#3a4a10';snd(900,0,.04,'sine');
      var my=++tok;g.later(function(){if(my===tok)next();},ms);}
    upd();g.later(next,600);
    g.solve=function(){g.fast=true;g.win('כל הגחליליות נתפסו. המרפסת מוארת.');};
  });}catch(e){ERR('fireflies',e);}

  /* ===== חפצים ===== */
  /* המרפסת: קיפוד שמתכדרר */
  try{var o1=gp(-8.6,0,-32.6,.5),hb=new T.Group(),hd=new T.Group(),hc=0;
    hb.position.set(0,.12,0);o1.add(hb);
    ad(hb,gS,sm(0x6a4a30,.9),.17,.11,.13,0,0,0);
    for(var k=0;k<14;k++){var a=k/14*PI*1.3+PI*.15,sp=ad(hb,gN,sm(0x3a2a1a,.9),.022,.09,.022,-Math.cos(a)*.1,Math.sin(a)*.09,0);sp.rotation.z=a-PI/2+PI;}
    hd.position.set(.15,-.03,0);hb.add(hd);ad(hd,gN,sm(0xd8b890,.8),.05,.1,.05,0,0,0).rotation.z=-PI/2;ad(hd,gS,sm(0x222222,.4),.015,.015,.015,.06,0,0);
    ad(hd,gS,sm(0x111111,.3),.01,.01,.01,.03,.03,.025);ad(hd,gS,sm(0x111111,.3),.01,.01,.01,.03,.03,-.025);
    anims.push(function(t){hc=Math.max(0,hc-.012);var k=hc>0?1+Math.min(1,hc)*.0:1;hb.scale.set(1,1+Math.sin(t*2.4)*.04-Math.min(1,hc)*.15,1);hd.scale.setScalar(1-Math.min(1,hc)*.8);hd.rotation.z=Math.sin(t*1.3)*.1;});
    item('f47_hedgehog',-8.6,.2,-32.6,.45,['קיפוד קטן 🦔 מרחרח על רצפת המרפסת.','הוא התכדרר מהר מאוד. הקוצים החדים לכל הכיוונים.','קיפודים אוהבים לילות חורף שקטים.'],function(){hc=2.5;snd(300,200,.1,'triangle');});
    F('hedgehog','f2_balc');}catch(e){ERR('hedgehog',e);}
  /* חדר המוזיקה: תוף מרים על הקיר עם צלצולים */
  try{var o2=gp(6.0,1.55,-30.1,0),jn=[],jt=0;
    ad(o2,gT,sm(0x8a5a2a,.7),.26,.26,.26,0,0,.02);ad(o2,gC,sm(0xe8dcc0,.6),.24,.01,.24,0,0,.0).rotation.x=PI/2;
    for(var q=0;q<5;q++){var an=q*PI*2/5,j=ad(o2,gC,sm(0xe0c860,.3,.8),.04,.005,.04,Math.cos(an)*.26,Math.sin(an)*.26,.04);j.rotation.x=PI/2;jn.push(j);}
    ad(o2,gB,sm(0x6a4020,.7),.05,.05,.06,0,.3,-.02);
    anims.push(function(t){jt=Math.max(0,jt-.012);for(var i=0;i<5;i++)jn[i].rotation.z=Math.sin(t*14+i*1.3)*(.08+jt*.5);o2.rotation.z=Math.sin(t*10)*jt*.05;});
    item('f47_tambourine',6.0,1.55,-29.9,.5,['תוף מרים 🪘 תלוי על הקיר עם צלצולים זהובים.','הצלצולים מהדהדים מעט כשעוברים לידו.','אפשר לשמוע בו את ריקוד החג.'],function(){jt=3;snd(1200,1500,.06,'triangle');});
    F('tambourine','f2_music');}catch(e){ERR('tambourine',e);}
  /* חדר הילדים: רובוט פח מצעד */
  try{var o3=gp(5.0,0,-17.6,.4),la,ra,ll,rl,led,rb=0,bd=new T.Group();
    bd.position.set(0,.2,0);o3.add(bd);
    ad(bd,gB,sm(0xb0b8c0,.3,.7),.16,.18,.1,0,.1,0);ad(bd,gB,sm(0xc8404a,.4,.5),.12,.05,.11,0,.12,0);
    ad(bd,gB,sm(0xb0b8c0,.3,.7),.11,.1,.09,0,.26,0);ad(bd,gS,sm(0x6ab8e0,.3,0,0x2288cc),.018,.018,.012,-.03,.27,.045);ad(bd,gS,sm(0x6ab8e0,.3,0,0x2288cc),.018,.018,.012,.03,.27,.045);
    ad(bd,gC,sm(0x888888,.4,.6),.006,.05,.006,0,.36,0);led=ad(bd,gS,sm(0xff2020,.3,0,0xff0000),.016,.016,.016,0,.41,0);
    la=new T.Group();la.position.set(-.1,.17,0);bd.add(la);ad(la,gB,sm(0x8a9098,.3,.7),.03,.12,.03,0,-.05,0);
    ra=new T.Group();ra.position.set(.1,.17,0);bd.add(ra);ad(ra,gB,sm(0x8a9098,.3,.7),.03,.12,.03,0,-.05,0);
    ll=new T.Group();ll.position.set(-.04,.02,0);bd.add(ll);ad(ll,gB,sm(0x8a9098,.3,.7),.04,.14,.04,0,-.04,0);
    rl=new T.Group();rl.position.set(.04,.02,0);bd.add(rl);ad(rl,gB,sm(0x8a9098,.3,.7),.04,.14,.04,0,-.04,0);
    bd.position.y=.14;
    anims.push(function(t){rb=Math.max(0,rb-.01);var w=Math.sin(t*4),up=Math.min(1,rb);la.rotation.z=w*.5+up*2.2;ra.rotation.z=-w*.5-up*2.2;ll.rotation.x=w*.4;rl.rotation.x=-w*.4;bd.position.y=.14+Math.abs(w)*.01;led.visible=Math.sin(t*6)>-.2;});
    item('f47_tinrobot',5.0,.3,-17.6,.4,['רובוט פח 🤖 מצעד במקום. העיניים כחולות.','המנעול בגב מסתובב וצועק בזמזום מתכתי.','האנטנה האדומה מהבהבת כל שנייה.'],function(){rb=3;snd(200,400,.1,'square');});
    F('tinrobot','f2_nurs');}catch(e){ERR('tinrobot',e);}
  /* חדר האמבטיה: סרטן צעצוע שהולך הצידה */
  try{var o4=gp(-6.0,0,-24.4,0),cb=new T.Group(),cl,cr2,cs2=0,lg=[];
    cb.position.set(0,.06,0);o4.add(cb);
    ad(cb,gS,sm(0xd8403a,.5),.1,.045,.07,0,0,0);
    ad(cb,gC,sm(0xd8403a,.5),.006,.03,.006,-.04,.06,.04);ad(cb,gC,sm(0xd8403a,.5),.006,.03,.006,.04,.06,.04);
    ad(cb,gS,sm(0xffffff,.3),.014,.014,.014,-.04,.09,.04);ad(cb,gS,sm(0xffffff,.3),.014,.014,.014,.04,.09,.04);
    cl=new T.Group();cl.position.set(-.1,.01,.07);cb.add(cl);ad(cl,gS,sm(0xe8504a,.5),.035,.025,.02,0,0,.03);
    cr2=new T.Group();cr2.position.set(.1,.01,.07);cb.add(cr2);ad(cr2,gS,sm(0xe8504a,.5),.035,.025,.02,0,0,.03);
    for(var s2=-1;s2<=1;s2+=2)for(var l=0;l<3;l++){var lg1=ad(cb,gC,sm(0xc8302a,.5),.005,.05,.005,s2*(.09+l*.015),-.01,-.02+l*.03);lg1.rotation.z=s2*1.0;lg.push(lg1);}
    anims.push(function(t){cs2=Math.max(0,cs2-.012);var sp=1+Math.min(1,cs2)*2;o4.position.x=-6.0+Math.sin(t*.5)*.35;cl.rotation.y=Math.sin(t*3*sp)*.4;cr2.rotation.y=-Math.sin(t*3*sp)*.4;for(var i=0;i<lg.length;i++)lg[i].rotation.x=Math.sin(t*10+i)*.3;});
    item('f47_crab',-6.0,.12,-24.4,.5,['סרטן צעצוע 🦀 הולך הצידה על רצפת האמבטיה.','המצבטיים שלו נפתחים ונסגרים בלי הפסקה.','סרטנים תמיד הולכים הצידה. כך זה בטבע.'],function(){cs2=3;snd(500,380,.07,'square');});
    F('crab','f2_bath');}catch(e){ERR('crab',e);}
});
