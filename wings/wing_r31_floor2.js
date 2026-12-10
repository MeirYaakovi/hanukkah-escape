addWing('r31_floor2',function(C){
  /* ריצה 29: קומה שנייה. שני משחקי חדר חדשים (CASTLE.r31force=true כופה) וארבעה חפצים. */
  var T=C.THREE,PI=Math.PI,Y0=3.6;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['floor2_r31_'+k]=room;C.feats.push('r31:floor2-'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6);
  var glassM=new T.MeshStandardMaterial({color:0x9ad0e8,roughness:.1,transparent:true,opacity:.28,depthWrite:false});
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,Y0+y,z);g.rotation.y=ry||0;C.scene.add(g);return g;}
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  var hits=[];
  function ihit(it,x,y,z,r){var h;C.atY(Y0,function(){h=C.mkHit(it,x,y,z,r);});h.material.visible=false;h.userData.r31=true;hits.push(h);return h;}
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
      if(old&&!C.r31force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR24=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    C.roomGames[id]=nf;F('game_'+slug,id);}
  var on2=false,anims=[];
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){var on=cam.position.y>4.5&&cam.position.y<6.5&&cam.position.z<-15.5&&cam.position.z>-35;if(on!==on2){on2=on;}};
  C.winAnim.push(function(t){if(!on2)return;for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחקים ===== */
  /* חדר האמבטיה: "ערבוב צבעי הסבון" - מוסיפים טיפות אדום/צהוב/כחול עד שהגוון זהה לדוגמה */
  variant('f2_bath','soapmix',function(box,g){
    head(box,'🧼 ערבוב צבעי הסבון','הוסיפו טיפות צבע לכוס עד שהגוון שלה זהה לדוגמה שבצד. היחס בין הצבעים הוא העיקר.');
    var P=[[225,45,45,'אדום'],[240,205,45,'צהוב'],[45,95,225,'כחול']],tg=[0,0,0],cn=[0,0,0],tot;
    do{tg=[ri(0,3),ri(0,3),ri(0,3)];tot=tg[0]+tg[1]+tg[2];}while(tot<2||tot>6);
    function col(c){var n=c[0]+c[1]+c[2];if(!n)return 'rgb(60,60,70)';var r=0,gg=0,b=0;for(var i=0;i<3;i++){r+=P[i][0]*c[i];gg+=P[i][1]*c[i];b+=P[i][2]*c[i];}return 'rgb('+Math.round(r/n)+','+Math.round(gg/n)+','+Math.round(b/n)+')';}
    function same(){var n=cn[0]+cn[1]+cn[2];if(!n)return false;for(var i=0;i<3;i++)if(cn[i]*tot!==tg[i]*n)return false;return true;}
    var sw=el('div','display:flex;gap:18px;justify-content:center;margin:6px 0;direction:rtl',null,box);
    function cup(t){var w=el('div','text-align:center;font-size:13px',null,sw);var c=el('div','width:70px;height:70px;border-radius:0 0 28px 28px;border:3px solid rgba(255,255,255,.5);margin:0 auto 2px',null,w);el('div','',t,w);return c;}
    var tc=cup('דוגמה'),mc=cup('הכוס שלכם');tc.style.background=col(tg);mc.style.background=col(cn);
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:4px 0','טיפות: 0',box);
    var row=el('div','display:flex;gap:8px;justify-content:center;direction:rtl;flex-wrap:wrap',null,box),bs=[];
    function upd(){mc.style.background=col(cn);info.textContent='טיפות: '+(cn[0]+cn[1]+cn[2]);if(same())g.later(function(){g.win('הגוון זהה לדוגמה.');},350);}
    P.forEach(function(p,i){var b=el('button',BTN+'width:80px;height:54px;font-size:16px;background:rgb('+p[0]+','+p[1]+','+p[2]+');color:#111;font-weight:bold',p[3]+' +',row);bs.push(b);b.onclick=function(){if(g.dead)return;if(cn[0]+cn[1]+cn[2]>=12){C.sfx('bad');return;}cn[i]++;C.sfx('pick');snd(500+i*150,0,.06);upd();};});
    var rs=el('button',BTN+'width:80px;height:54px;font-size:16px','ניקוי',row);rs.onclick=function(){if(g.dead)return;cn=[0,0,0];C.sfx('bad');upd();};
    g.solve=function(){rs.click();for(var i=0;i<3;i++)for(var k=0;k<tg[i];k++)bs[i].click();};
  });
  /* המרפסת: "הפנסים המחוברים" - לחיצה על פנס הופכת אותו ואת שכניו; להדליק את כולם */
  variant('f2_balc','linkedlamps',function(box,g){
    head(box,'🏮 הפנסים המחוברים','לחיצה על פנס מחליפה אותו ואת שכניו (למעלה, למטה, ימין, שמאל). הדליקו את כל תשעת הפנסים.');
    var on=[],cells=[],pr=[],i,n=0;for(i=0;i<9;i++)on.push(true);
    function tg(k){var x=k%3,y=Math.floor(k/3);on[k]=!on[k];if(x>0)on[k-1]=!on[k-1];if(x<2)on[k+1]=!on[k+1];if(y>0)on[k-3]=!on[k-3];if(y<2)on[k+3]=!on[k+3];}
    do{on=[];for(i=0;i<9;i++)on.push(true);pr=[];shuf([0,1,2,3,4,5,6,7,8]).slice(0,ri(3,5)).forEach(function(k){pr.push(k);tg(k);});}while(on.every(function(v){return v;}));
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin-bottom:6px','לחיצות: 0',box);
    var grid=el('div','display:grid;grid-template-columns:repeat(3,64px);gap:8px;justify-content:center;direction:ltr',null,box);
    function draw(){cells.forEach(function(b,k){b.textContent=on[k]?'🏮':'⚫';b.style.background=on[k]?'rgba(255,190,60,.35)':'rgba(0,0,0,.45)';});info.textContent='לחיצות: '+n;}
    function press(k){if(g.dead)return;n++;tg(k);C.sfx('pick');snd(on[k]?700:350,0,.07);draw();if(on.every(function(v){return v;})){C.sfx('ok');g.later(function(){g.win('כל הפנסים דולקים.');},350);}}
    for(i=0;i<9;i++)(function(k){var b=el('button',BTN+'width:64px;height:64px;font-size:30px',null,grid);cells.push(b);b.onclick=function(){press(k);};})(i);
    draw();
    g.solve=function(){pr.forEach(function(k){if(!g.dead)cells[k].click();});};
  });

  /* ===== חפצים ===== */
  /* גלריית האבות: פסל אריה עם עיניים מנצנצות */
  try{var c1=gp(2.55,0,-30.2,-PI/2),em=new T.MeshBasicMaterial({color:0xffd040,transparent:true,opacity:.9,depthWrite:false}),ln=new T.Group();
    ad(c1,gB,sm(0x6a6a70,.9),.5,.35,.5,0,.175,0);c1.add(ln);ln.position.set(0,.35,0);
    ad(ln,gB,sm(0xb8a880,.9),.34,.24,.22,0,.12,0);ad(ln,gS,sm(0xb8a880,.9),.14,.14,.14,0,.34,.1);ad(ln,gS,sm(0x9a8a60,.95),.19,.19,.1,0,.34,.06);ad(ln,gB,sm(0xb8a880,.9),.08,.06,.1,0,.3,.2);
    var e1=ad(ln,gS,em,.018,.018,.018,-.04,.37,.2),e2=ad(ln,gS,em,.018,.018,.018,.04,.37,.2),lr=0;
    anims.push(function(t){lr=Math.max(0,lr-.012);var k=Math.sin(t*1.3)>.97?.1:1;e1.scale.set(.018,.018*k,.018);e2.scale.set(.018,.018*k,.018);em.opacity=.65+.35*Math.sin(t*3)+lr*.3;ln.rotation.y=Math.sin(t*.5)*.15+lr*Math.sin(t*14)*.2;});
    item('f31_lion',2.55,.5,-30.2,.7,['פסל אריה 🦁. אריה של יהודה, אבן ושתי עיניים זהובות.','העיניים מצמצות לפעמים. כנראה שנדמה לך.','האריה שומר על הגלריה. את הדורות הוא מכיר בעל פה.'],function(){lr=1;snd(180,140,.25,'sawtooth');});
    F('lion','f2_hall');}catch(e){}
  /* האמבטיה: מראה קטנה מעורפלת שמתנקה במגע */
  try{var c2=gp(-4.0,0,-22.9,-PI/2),fg=new T.MeshBasicMaterial({color:0xe8f4f8,transparent:true,opacity:.7,depthWrite:false}),fo=0;
    ad(c2,gB,sm(0x3a3a46,.5,.6),.04,1.0,.04,0,.5,0);ad(c2,gC,sm(0xc8a850,.3,.8),.19,.03,.19,0,1.5,0).rotation.x=PI/2;ad(c2,gC,sm(0xb8d8e8,.1,.9),.16,.02,.16,0,1.5,.015).rotation.x=PI/2;
    var fgm=ad(c2,gC,fg,.16,.02,.16,0,1.5,.03);fgm.rotation.x=PI/2;
    anims.push(function(t){fo=Math.max(0,fo-.004);fg.opacity=Math.min(.75,.12+fo*.6+.1*Math.sin(t*.7)+Math.max(0,Math.sin(t*.2))*.15);});
    item('f31_fogmirror',-4.0,1.5,-22.9,.6,['מראה מעורפלת 🪞. אדי האמבטיה כיסו אותה.','ניגבת עיגול קטן. רואים בו פנים מחייכות. והאדים חוזרים.','מראה על מוט. בבוקר היא תמיד מעורפלת.'],function(){fo=-.2;fg.opacity=.05;snd(900,1100,.1,'sine');});
    F('fogmirror','f2_bath');}catch(e){}
  /* חדר המוזיקה: אקורדיון נפתח ונסגר */
  try{var c3=gp(10.9,0,-29.7,-PI/2),ac=new T.Group(),av=0;
    ad(c3,gB,sm(0x3a2a1a,.9),.4,.04,.3,0,.02,0);c3.add(ac);ac.position.set(0,.2,0);
    var l=ad(ac,gB,sm(0x9a1a1a,.4),.16,.26,.2,-.1,0,0),r=ad(ac,gB,sm(0x9a1a1a,.4),.16,.26,.2,.1,0,0),bl=ad(ac,gB,sm(0xe8dcc0,.8),.1,.22,.17,0,0,0);
    ad(ac,gB,sm(0xf4f0e0,.5),.04,.2,.02,-.1,0,.11);ad(ac,gB,sm(0xf4f0e0,.5),.04,.2,.02,.1,0,.11);
    anims.push(function(t){av=Math.max(0,av-.01);var o=.1+(.5+.5*Math.sin(t*.9+av*0))*.04+av*Math.abs(Math.sin(t*8))*.06;l.position.x=-.1-o+.1;r.position.x=.1+o-.1;bl.scale.x=.1+o*1.2;});
    item('f31_accordion',10.9,.3,-29.7,.6,['אקורדיון 🪗. נושם פנימה והחוצה כמו חיה קטנה.','הוא מנגן לבד קצת, כנראה אוויר בלבד.','אקורדיון אדום. הסבא ניגן בו בחתונות ובחגים.'],function(){av=1;snd(330,392,.2,'sawtooth');});
    F('accordion','f2_music');}catch(e){}
  /* סדנת התפירה: מגהץ ברזל מעלה אדים */
  try{var c4=gp(-4.0,0,-28.8,0),sg=[],sM=new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.4,depthWrite:false}),iv=0;
    ad(c4,gB,sm(0x5a3a1c,.9),.5,.06,.3,0,.03,0);ad(c4,gB,sm(0x2a2a30,.4,.7),.22,.06,.12,0,.09,0);ad(c4,gB,sm(0x2a2a30,.4,.7),.12,.04,.1,-.08,.14,0);ad(c4,gB,sm(0x8a2020,.6),.1,.03,.03,.04,.17,0);
    for(var i=0;i<3;i++)sg.push(ad(c4,gS,sM,.03,.03,.03,0,.2,0));
    anims.push(function(t){iv=Math.max(0,iv-.01);for(var i=0;i<3;i++){var p=((t*.35+i/3)%1);sg[i].position.set(-.05+Math.sin(t*2+i)*.02,.12+p*(.3+iv*.2),0);var s=.02+p*.04;sg[i].scale.setScalar(s);}sM.opacity=.35+iv*.25;});
    item('f31_iron',-4.0,.15,-28.8,.6,['מגהץ ברזל ♨️. מעלה אדים ומחכה לחולצה.','האדים עולים בקווים דקים. היזהרו מהיד.','מגהץ ישן מברזל. כבד כמו שבוע שלם של כביסה.'],function(){iv=1;snd(1800,1400,.25,'triangle');});
    F('iron','f2_work');}catch(e){}
});
