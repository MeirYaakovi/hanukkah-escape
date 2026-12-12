addWing('r74_basement',function(C){
  /* ריצה 74: מרתף. שני משחקים חדשים (50/50; CASTLE.r74force=true כופה) וארבעה חפצים. */
  try{
  var T=C.THREE,FY=-3.6,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['basement_r74_'+k]=room;C.feats.push('r74:basement-'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6),gK=new T.ConeGeometry(1,1,6);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  var root=new T.Group();root.userData.keep=true;root.userData.r74=1;scene.add(root);
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,FY+y,z);g.rotation.y=ry||0;root.add(g);return g;}
  var on2=false,anims=[],cxz=[0,0],fl=0;function near(x,z,r){var dx=cxz[0]-x,dz=cxz[1]-z;return dx*dx+dz*dz<(r||10)*(r||10);}
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;trk.userData.r74=1;scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){cxz[0]=cam.position.x;cxz[1]=cam.position.z;var on=cam.position.y<-1&&cam.position.z>17&&cam.position.z<39;if(on!==on2){on2=on;root.visible=on;}};
  C.winAnim.push(function(t){if(!on2)return;fl^=1;if(fl)return;for(var i=0;i<anims.length;i++)anims[i](t);});
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  function ihit(it,x,y,z,r){var h;C.atY(FY,function(){h=C.mkHit(it,x,y,z,r);});h.material.visible=false;h.userData.r74=1;return h;}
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
      if(old&&!C.r74force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    C.r74games=C.r74games||{};C.r74games[id]=nf;nf.roomId=id;nf.isR24=true;nf.isR52=true;nf.isR74=true;
    nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    function inst(){var c=C.roomGames[id];if(c&&c.isR74&&c!==nf)old=c.__old||old;else if(c!==nf)old=c||old;nf.__old=old;C.roomGames[id]=nf;}
    inst();F('game_'+slug,id);
    function re(){setTimeout(inst,200);}
    if(document.readyState==='complete')re();else window.addEventListener('load',re);}

  /* ===== משחקים ===== */
  /* הכספת: "חם וקר" - מנחשים מספר סודי בין 1 ל-60 בשש ניסיונות לפי "גבוה מדי / נמוך מדי" */
  variant('b_vault','hotcold',function(box,g){
    head(box,'🔐 חם וקר בכספת','הכספת נפתחת במספר סודי בין 1 ל-60. יש לכם שישה ניסיונות. אחרי כל ניסיון תקבלו רמז אם המספר גבוה או נמוך מדי. כשהניסיונות נגמרים, הכספת מתאפסת למספר חדש.');
    var N=60,sec,tries,lo,hi,over=false,val=30;
    var shown=el('div','text-align:center;font-size:48px;font-weight:bold;color:#ffd470;min-height:62px;margin:6px 0;direction:ltr',null,box);
    var info=el('div','text-align:center;font-size:16px;min-height:44px;color:#bfe3ff;margin:4px 0;line-height:1.4',null,box);
    var row=el('div','display:flex;gap:6px;justify-content:center;direction:ltr;margin:6px 0',null,box);
    function step(d){return function(){if(g.dead||over)return;val=Math.max(1,Math.min(N,val+d));draw();blip(500+val*6,0,.04);};}
    [['-10',-10],['-1',-1],['+1',1],['+10',10]].forEach(function(s){var b=el('button',BTN+'min-width:64px;font-size:20px',s[0],row);b.onclick=step(s[1]);});
    var go=el('button',BTN+'display:block;margin:10px auto;width:200px;background:rgba(240,170,60,.45);font-weight:bold',null,box);
    var dots=el('div','text-align:center;font-size:20px;letter-spacing:4px;margin:4px 0',null,box);
    function draw(){shown.textContent=String(val);go.textContent='נסו את '+val;dots.textContent='';for(var i=0;i<6;i++)dots.appendChild(document.createTextNode(i<tries?'🔒':'🔑'));}
    function reset(){sec=ri(1,N);tries=0;over=false;lo=1;hi=N;val=30;info.textContent='טווח: '+lo+' עד '+hi;draw();}
    function guess(n){if(g.dead||over)return;tries++;
      if(n===sec){over=true;info.textContent='הכספת נפתחה!';draw();blip(600,900,.15);g.later(function(){g.win('המספר הסודי נחשף והכספת נפתחה.');},500);return;}
      if(n<sec){lo=Math.max(lo,n+1);info.textContent='נמוך מדי. טווח: '+lo+' עד '+hi;blip(300,400,.1);}
      else{hi=Math.min(hi,n-1);info.textContent='גבוה מדי. טווח: '+lo+' עד '+hi;blip(400,300,.1);}
      if(tries>=6){over=true;info.textContent='נגמרו הניסיונות. הכספת מתאפסת למספר חדש...';g.later(reset,1600);}
      draw();}
    go.onclick=function(){guess(val);};
    reset();
    g.solve=function(){var a=1,b=N;while(!over&&a<=b){var m=Math.floor((a+b)/2);guess(m);if(over)break;if(m<sec)a=m+1;else b=m-1;}};
  });
  /* חדר הכביסה: "מתגי המייבש" - לייטס אאוט 3x3, לחיצה הופכת את הנורה ואת שכנותיה */
  variant('b_laundry','dryerlights',function(box,g){
    head(box,'💡 מתגי המייבש','תשע נורות על לוח המייבש. כל לחיצה הופכת את הנורה שלחצתם ואת שכנותיה (למעלה, למטה, ימין ושמאל). המטרה: לכבות את כולן.');
    var on,mv,over=false,seq=[];
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:4px 0',null,box);
    var grid=el('div','display:grid;grid-template-columns:repeat(3,84px);gap:7px;justify-content:center;margin:10px 0;direction:ltr',null,box),cells=[];
    for(var i=0;i<9;i++)(function(i){var b=el('button',BTN+'width:84px;height:84px;font-size:32px',null,grid);cells.push(b);b.onclick=function(){press(i,1);};})(i);
    function flip(i){on[i]^=1;}
    function app(i){flip(i);var x=i%3,y=(i/3)|0;if(x>0)flip(i-1);if(x<2)flip(i+1);if(y>0)flip(i-3);if(y<2)flip(i+3);}
    function draw(){for(var i=0;i<9;i++){cells[i].textContent=on[i]?'💡':'';cells[i].style.background=on[i]?'rgba(250,200,70,.55)':'rgba(255,255,255,.1)';}info.textContent='לחיצות: '+mv;}
    function clear(){for(var i=0;i<9;i++)if(on[i])return false;return true;}
    function reset(){do{on=[0,0,0,0,0,0,0,0,0];seq=[];var n=ri(4,6);for(var k=0;k<n;k++){var c=ri(0,8);seq.push(c);app(c);}}while(clear());mv=0;over=false;draw();}
    function press(i,real){if(g.dead||over)return;app(i);mv++;blip(real?500:700,0,.05);draw();
      if(clear()){over=true;info.textContent='כל הנורות כבויות!';blip(600,900,.15);g.later(function(){g.win('כל הנורות כבו.');},500);}}
    reset();
    g.solve=function(){var c=[0,0,0,0,0,0,0,0,0];seq.forEach(function(k){c[k]^=1;});for(var i=0;i<9;i++)if(c[i])press(i,0);};
  });

  /* ===== חפצים ===== */
  /* חדר הדודים: עגלת פחם על פסי מסילה */
  try{var q1=gp(-.2,0,27.5,0),cart=new T.Group(),cx=-1,ct=-1,cw=[];
    var rm=sm(0x5a5a60,.5,.7),tm=sm(0x4a3220,.9);
    ad(q1,gB,rm,3.0,.05,.05,0,.1,-.3);ad(q1,gB,rm,3.0,.05,.05,0,.1,.3);
    for(var i=0;i<7;i++)ad(q1,gB,tm,.1,.05,.9,-1.3+i*.43,.04,0);
    q1.add(cart);
    ad(cart,gB,sm(0x4a4f58,.6,.5),.9,.4,.62,0,.45,0);ad(cart,gB,sm(0x2c2f35,.7,.4),.96,.05,.68,0,.67,0);
    var coal=sm(0x1b1b1e,.9);[[-.25,.74,.1,.14],[.05,.77,-.1,.17],[.28,.73,.12,.13],[-.1,.72,-.15,.12]].forEach(function(c){ad(cart,gS,coal,c[3],c[3]*.8,c[3],c[0],c[1],c[2]);});
    for(var wx=-1;wx<=1;wx+=2)for(var wz=-1;wz<=1;wz+=2){var w=ad(cart,gC,sm(0x2a2a2e,.5,.6),.13,.05,.13,wx*.3,.17,wz*.3);w.rotation.x=PI/2;cw.push(w);}
    cart.position.set(-1,0,0);
    anims.push(function(t){if(!near(-.2,27.5,9))return;var d=ct-cx;if(d*d>1e-5){var s=Math.sign(d)*Math.min(Math.abs(d),.03+Math.abs(d)*.04);cx+=s;cart.position.x=cx;for(var i=0;i<4;i++)cw[i].rotation.y-=s*7;}});
    item('b74_coalcart',-.2,.6,27.5,1.2,['עגלת פחם 🛒 עומדת על פסים קטנים ומחכה למשמרת הבאה.','העגלה התגלגלה לקצה השני. הגלגלים חורקים בשקט.','אין בה אוצר, רק פחם. אבל פחם בלילה קר שווה זהב.'],function(){ct=(ct<0)?1:-1;blip(180,120,.2);});
    F('obj_coalcart','b_boiler');}catch(e){console.error(e);}
  /* חדר הכביסה: כלב ישן על שטיח */
  try{var q2=gp(-6.95,0,35.95,.2),dh,dt,db,hd=0,wag=0;
    var fur=sm(0xb8864a,.95),fur2=sm(0x8a5e30,.95);
    ad(q2,gC,sm(0x2a4a6a,.95),.62,.015,.45,0,.01,0);
    db=ad(q2,gS,fur,.38,.17,.2,0,.19,0);
    dh=new T.Group();q2.add(dh);dh.position.set(.38,.17,.02);ad(dh,gS,fur,.14,.12,.12,0,0,0);ad(dh,gS,fur2,.07,.05,.07,.12,-.03,0);ad(dh,gB,fur2,.05,.1,.06,-.02,.02,.1);ad(dh,gB,fur2,.05,.1,.06,-.02,.02,-.1);
    ad(q2,gC,fur2,.04,.2,.04,.3,.06,.16).rotation.z=PI/2;ad(q2,gC,fur2,.04,.2,.04,.3,.06,-.1).rotation.z=PI/2;
    dt=new T.Group();q2.add(dt);dt.position.set(-.36,.2,0);ad(dt,gS,fur2,.17,.04,.05,-.15,0,0);
    anims.push(function(t){if(!near(-6.95,35.95,9))return;db.scale.y=.17+Math.sin(t*1.6)*.012;hd=Math.max(0,hd-.025);wag=Math.max(0,wag-.01);dh.position.y=.17+hd*.12;dh.rotation.z=hd*.6;dt.rotation.y=Math.sin(t*14)*wag*.7;});
    item('b74_dog',-6.95,.3,35.95,.9,['כלב ישן 🐕 מכורבל על שטיח ונושם לאט. הכביסה לא מפריעה לו.','הכלב הרים ראש, הכשיר זנב פעם אחת וחזר לישון.','שומר לילה בלי תעודה. המקצוע שלו: להיות חם.'],function(){hd=1;wag=1;blip(260,330,.1);});
    F('obj_dog','b_laundry');}catch(e){console.error(e);}
  /* המחסן: בצל מנבט בצנצנת מים */
  try{var q3=gp(7.4,0,24.2,0),sh=[],gr=0,gs=0;
    ad(q3,gC,sm(0x6a4a2a,.9),.3,.45,.3,0,.22,0);
    ad(q3,gC,new T.MeshStandardMaterial({color:0xcfe8f0,roughness:.1,transparent:true,opacity:.35,depthWrite:false}),.1,.17,.1,0,.54,0);
    ad(q3,gC,new T.MeshBasicMaterial({color:0x8fc0d0,transparent:true,opacity:.4,depthWrite:false}),.085,.09,.085,0,.5,0);
    ad(q3,gS,sm(0xd8b070,.7),.095,.1,.095,0,.69,0);
    for(var r=0;r<3;r++){var ro=ad(q3,gK,sm(0xe8dcc0,.9),.01,.1,.01,(r-1)*.03,.46,0);ro.rotation.x=PI;}
    for(var s=0;s<3;s++){var sp=ad(q3,gC,sm(0x4aa03a,.7),.01,.2,.01,(s-1)*.025,.8,0);sp.userData.i=s;sh.push(sp);}
    anims.push(function(t){if(!near(7.4,24.2,8))return;gr=Math.max(gr,gs);if(gs>0)gs=Math.max(0,gs-.004);for(var i=0;i<3;i++){var h=.2+gr*.25+i*.03;sh[i].scale.y=h;sh[i].position.y=.74+h*.5;sh[i].rotation.z=Math.sin(t*.8+i*2)*.05+(i-1)*.08;}});
    item('b74_onionjar',7.4,.6,24.2,.9,['בצל בצנצנת 🧅 שורשים במים ושלושה נבטים ירוקים מגיחים מלמעלה.','הבצל נבט קצת גבוה יותר. סבלנות עושה ירוק.','זה לא פרח ולא מתנה. זה ארוחת הערב, בהמתנה.'],function(){gs=1;gr=Math.min(1,gr+.25);if(gr>=1)setTimeout(function(){gr=0;},2500);blip(700,900,.08);});
    F('obj_onionjar','b_storage');}catch(e){console.error(e);}
  /* יקב: אשנב מרתף עם שלג יורד ופנס רחוב */
  try{var q4=gp(-12.9,0,29.7,PI),N=28,sp=new Float32Array(N*3),sv=new Float32Array(N),gust=0;
    var wf=sm(0x3a2a1a,.9);
    ad(q4,gB,sm(0x0d1626,.3,0,0x0a1220),.62,.8,.02,0,2.0,0);
    ad(q4,gB,wf,.7,.06,.06,0,2.43,.02);ad(q4,gB,wf,.7,.06,.06,0,1.57,.02);ad(q4,gB,wf,.06,.9,.06,-.33,2.0,.02);ad(q4,gB,wf,.06,.9,.06,.33,2.0,.02);ad(q4,gB,wf,.03,.8,.03,0,2.0,.025);ad(q4,gB,wf,.62,.03,.03,0,2.0,.025);
    ad(q4,gB,sm(0xe8eef4,.9),.78,.05,.18,0,1.53,.08);
    ad(q4,gS,new T.MeshBasicMaterial({color:0xffe9a0}),.04,.04,.04,.18,2.2,-.01);
    for(var i=0;i<N;i++){sp[i*3]=(Math.random()-.5)*.56;sp[i*3+1]=1.65+Math.random()*.72;sp[i*3+2]=.04;sv[i]=.004+Math.random()*.006;}
    var pg=new T.BufferGeometry();pg.setAttribute('position',new T.BufferAttribute(sp,3));
    var pts=new T.Points(pg,new T.PointsMaterial({color:0xffffff,size:.05,sizeAttenuation:true,transparent:true,opacity:.9,depthWrite:false}));pts.frustumCulled=false;q4.add(pts);
    anims.push(function(t){if(!near(-12.9,29.7,8))return;gust=Math.max(0,gust-.02);var a=pg.attributes.position.array;for(var i=0;i<N;i++){a[i*3+1]-=sv[i]*(1+gust*3);a[i*3]+=Math.sin(t*1.3+i)*.002+gust*.006;if(a[i*3+1]<1.64){a[i*3+1]=2.4;a[i*3]=(Math.random()-.5)*.56;}if(a[i*3]>.28)a[i*3]=-.28;}pg.attributes.position.needsUpdate=true;});
    item('b74_snowwin',-12.9,2.0,29.4,1.0,['אשנב קטן בקיר 🌨️ בחוץ יורד שלג ופנס רחוב רחוק מאיר אותו.','משב רוח הסתובב בשלג. כאן למטה לא מרגישים כלום.','בחוץ חורף, בפנים נרות. בדיוק מה שצריך בחנוכה.'],function(){gust=1;blip(500,350,.2);});
    F('obj_snowwin','b_cellar');}catch(e){console.error(e);}
  }catch(e){console.error('r74_basement',e);}
});
