addWing('r95_basement',function(C){
  /* ריצה 95: מרתף. שני משחקים חדשים (50/50; CASTLE.r95force=true כופה) וארבעה חפצים. */
  try{
  var T=C.THREE,FY=-3.6,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['basement_r95_'+k]=room;C.feats.push('r95:basement-'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6),gK=new T.ConeGeometry(1,1,8),gBell=new T.CylinderGeometry(.4,1,1,10,1,true);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  var root=new T.Group();root.userData.keep=true;root.userData.r95=1;root.userData.r95root=1;scene.add(root);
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
      if(old&&!C.r95force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    C.r95games=C.r95games||{};C.r95games[id]=nf;nf.roomId=id;nf.isR24=true;nf.isR52=true;
    nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    function inst(){var c=C.roomGames[id];if(c!==nf){old=c||old;C.roomGames[id]=nf;}}
    inst();F('game_'+slug,id);
    function re(){setTimeout(inst,160);}
    if(document.readyState==='complete')re();else window.addEventListener('load',re);}

  /* ===== משחקים ===== */
  var DIRS=[[-1,0],[1,0],[0,-1],[0,1]];
  function shuf(a){for(var i=a.length-1;i>0;i--){var j=ri(0,i),x=a[i];a[i]=a[j];a[j]=x;}return a;}
  /* הכספת: "נרות בשורה" - לוח 4 על 4 של נרות בגבהים שונים, המספרים בשוליים אומרים כמה נרות נראים מאותו צד */
  variant('b_vault','candleskyline',function(box,g){
    head(box,'🕯️ נרות בשורה','בכל שורה ובכל עמודה צריכים להופיע נרות בגובה 1, 2, 3 ו-4, בלי חזרות. המספר בשוליים אומר כמה נרות רואים מהצד הזה: נר גבוה מסתיר את הנמוכים שמאחוריו. לחצו על משבצת כדי להחליף גובה.');
    var sol,cl,v,over=false,W='width:44px;height:44px;';
    var gr=el('div','display:grid;grid-template-columns:repeat(6,44px);gap:4px;justify-content:center;direction:ltr;margin:8px 0',null,box),info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:4px 0',null,box);
    function seen(a){var m=0,c=0;for(var i=0;i<a.length;i++)if(a[i]>m){m=a[i];c++;}return c;}
    function line(k,i){var a=[],j;for(j=0;j<4;j++)a.push(k===0?v[i][j]:k===1?v[i][3-j]:k===2?v[j][i]:v[3-j][i]);return a;}
    function lineS(k,i){var a=[],j;for(j=0;j<4;j++)a.push(k===0?sol[i][j]:k===1?sol[i][3-j]:k===2?sol[j][i]:sol[3-j][i]);return a;}
    function full(){for(var i=0;i<4;i++)for(var j=0;j<4;j++)if(!v[i][j])return false;return true;}
    function okAll(){if(!full())return false;var i,j,k;
      for(i=0;i<4;i++){var r=0,c=0;for(j=0;j<4;j++){r|=1<<v[i][j];c|=1<<v[j][i];}if(r!==30||c!==30)return false;}
      for(k=0;k<4;k++)for(i=0;i<4;i++)if(seen(line(k,i))!==cl[k][i])return false;return true;}
    function draw(){gr.textContent='';var i,j;
      for(i=0;i<6;i++)for(j=0;j<6;j++){
        var corner=(i===0||i===5)&&(j===0||j===5);
        if(corner){el('div',W,null,gr);continue;}
        if(i===0||i===5||j===0||j===5){var k=i===0?2:i===5?3:j===0?0:1,idx=(i===0||i===5)?j-1:i-1;
          el('div',W+'display:flex;align-items:center;justify-content:center;font-size:18px;color:#ffd470',String(cl[k][idx]),gr);continue;}
        (function(a,b){var h=v[a][b];var c=el('button',BTN+W+'font-size:20px;background:'+(h?'rgba(255,200,90,'+(.1+h*.08)+')':'rgba(255,255,255,.08)'),h?String(h):'',gr);
          if(h)el('div','font-size:9px;line-height:9px;margin-top:-2px','🕯️'.repeat(Math.min(h,2)),c);
          c.onclick=function(){if(g.dead||over)return;v[a][b]=(v[a][b]+1)%5;C.sfx('pick');blip(260+v[a][b]*90,0,.05);draw();if(okAll())fin();};})(i-1,j-1);}
      info.textContent=over?'כל הנרות במקומם!':'';}
    function fin(){over=true;draw();blip(600,900,.15);g.later(function(){g.win('הנרות מסודרים לפי כל הרמזים.');},500);}
    function gen(){var p=shuf([1,2,3,4]),r=shuf([0,1,2,3]),c=shuf([0,1,2,3]),i,j;sol=[];
      for(i=0;i<4;i++){sol.push([]);for(j=0;j<4;j++)sol[i].push(p[(r[i]+c[j])%4]);}
      cl=[[],[],[],[]];for(var k=0;k<4;k++)for(i=0;i<4;i++)cl[k].push(seen(lineS(k,i)));
      v=[[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]];var a=ri(0,3),b=ri(0,3);v[a][b]=sol[a][b];draw();}
    gen();
    g.solve=function(){for(var i=0;i<4;i++)v[i]=sol[i].slice();draw();if(okAll())fin();};
  });
  /* החדר הסודי: "חותם הזוגות" - ממלאים לוח 4 על 4 בשני סוגי אבנים: בכל שורה ועמודה שתיים מכל סוג, ואף פעם לא שלוש רצופות מאותו סוג */
  variant('b_secret','twinseal',function(box,g){
    head(box,'🪨 חותם הזוגות','מלאו את הלוח בשני סוגי אבנים. בכל שורה ובכל עמודה יש בדיוק שתי אבנים זהב ושתיים כחולות, ובשום שורה או עמודה אין שלוש אבנים זהות ברצף. האבנים הקבועות לא זזות. לחצו על משבצת כדי להחליף.');
    var sol,v,fx,over=false;
    var gr=el('div','display:grid;grid-template-columns:repeat(4,56px);gap:6px;justify-content:center;direction:ltr;margin:10px 0',null,box),info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:4px 0',null,box);
    var COL=['','#e8b73a','#3a82d8'];
    function lineOk(a){var c1=0,c2=0,i;for(i=0;i<4;i++){if(a[i]===1)c1++;if(a[i]===2)c2++;if(i>1&&a[i]&&a[i]===a[i-1]&&a[i]===a[i-2])return false;}return c1<=2&&c2<=2;}
    function bad(i,j){var r=v[i],c=[v[0][j],v[1][j],v[2][j],v[3][j]];return !lineOk(r)||!lineOk(c);}
    function complete(){var i,j;for(i=0;i<4;i++)for(j=0;j<4;j++){if(!v[i][j])return false;}
      for(i=0;i<4;i++){if(!lineOk(v[i]))return false;var cc=[v[0][i],v[1][i],v[2][i],v[3][i]];if(!lineOk(cc))return false;}return true;}
    function draw(){gr.textContent='';for(var i=0;i<4;i++)for(var j=0;j<4;j++)(function(a,b){var x=v[a][b],e=bad(a,b)&&x;
      var c=el('button',BTN+'width:56px;height:56px;'+(fx[a][b]?'border-color:#fff;':'')+(e?'border-color:#ff6a5a;':''),null,gr);
      if(x)el('div','width:34px;height:34px;border-radius:50%;margin:auto;background:'+COL[x]+';box-shadow:inset 0 -4px 6px rgba(0,0,0,.35)',null,c);
      if(fx[a][b])el('div','position:absolute;font-size:9px;margin:-22px 0 0 18px;opacity:.8','🔒',c);
      c.onclick=function(){if(g.dead||over||fx[a][b])return;v[a][b]=(v[a][b]+1)%3;C.sfx('pick');blip(300+v[a][b]*120,0,.05);draw();if(complete())fin();};})(i,j);
      info.textContent=over?'החותם נפתח!':'';}
    function fin(){over=true;draw();blip(600,900,.15);g.later(function(){g.win('כל השורות והעמודות מאוזנות.');},500);}
    function build(){var a=[[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]];
      function rec(p){if(p===16)return true;var i=p>>2,j=p&3,o=shuf([1,2]);
        for(var t=0;t<2;t++){a[i][j]=o[t];var ok=lineOk(a[i].slice(0,4));if(ok){var cc=[a[0][j],a[1][j],a[2][j],a[3][j]];ok=lineOk(cc);}
          if(ok&&rec(p+1))return true;}a[i][j]=0;return false;}
      rec(0);return a;}
    function gen(){sol=build();v=[];fx=[];for(var i=0;i<4;i++){v.push([0,0,0,0]);fx.push([0,0,0,0]);}
      var cells=shuf([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15]).slice(0,6);cells.forEach(function(p){var a=p>>2,b=p&3;v[a][b]=sol[a][b];fx[a][b]=1;});draw();}
    gen();
    g.solve=function(){for(var i=0;i<4;i++)v[i]=sol[i].slice();draw();if(complete())fin();};
  });

  /* ===== חפצים ===== */
  function glass(h,o){return new T.MeshStandardMaterial({color:h,roughness:.1,metalness:.1,transparent:true,opacity:o||.3,depthWrite:false});}
  /* יקב: כדור דיסקו תלוי מהתקרה, מסתובב ומנצנץ */
  try{var q1=gp(-7.0,0,25.0,0),dsc=new T.Group(),l1=0,sp1=1,dm=new T.MeshStandardMaterial({color:0xc8ccd8,roughness:.15,metalness:.9,flatShading:true,emissive:0x8888aa,emissiveIntensity:.6});
    ad(q1,gC,sm(0x555555,.5,.6),.008,.5,.008,0,2.95,0);ad(q1,gC,sm(0x555555,.5,.6),.03,.03,.03,0,3.18,0);
    dsc.position.set(0,2.45,0);q1.add(dsc);var ball=new T.Mesh(new T.IcosahedronGeometry(.28,1),dm);dsc.add(ball);
    var spk=[0xff5a5a,0x5aff8a,0x5aa0ff,0xffe05a],sm4=[];
    for(var di=0;di<4;di++){var m=new T.MeshBasicMaterial({color:spk[di]});sm4.push(m);var s=ad(dsc,gS,m,.035,.035,.035,Math.cos(di*1.57)*.3,0,Math.sin(di*1.57)*.3);}
    anims.push(function(t){if(!near(-7.0,25.0,10))return;var dt=Math.min(.1,t-l1);l1=t;sp1=Math.max(1,sp1-dt*.8);dsc.rotation.y+=dt*.8*sp1;dsc.rotation.z=.05*Math.sin(t*.9);});
    item('b95_disco',-7.0,2.4,25.0,.9,['כדור דיסקו 🪩 תלוי באמצע היקב ומסתובב לאט. מישהו רקד כאן בין החביות.','הוא הסתובב מהר יותר! עוד רגע וכל החביות יתחילו לרקוד.','אין מוזיקה, אבל הכדור ממשיך לנצנץ.'],function(){sp1=6;blip(800,1100,.07);});
    F('obj_disco','b_cellar');}catch(e){console.error('r95 disco',e);}
  /* מחסן חנוכה: רכבת צעצוע על פסים עגולים */
  try{var q2=gp(11.0,0,24.6,0),tcars=[],l2=0,tv=1,tp=0,R=.42;
    var tk=new T.Mesh(new T.TorusGeometry(R,.012,4,28),sm(0x6a6a70,.5,.6));tk.rotation.x=PI/2;tk.position.y=.015;q2.add(tk);
    ad(q2,gC,sm(0x3a2a1a,.9),.52,.01,.52,0,.005,0);
    var cm=[sm(0xc03030,.5),sm(0x2a6ad0,.5),sm(0xe0b030,.5),sm(0x30a050,.5)];
    for(var ci=0;ci<4;ci++){var cg=new T.Group();q2.add(cg);ad(cg,gB,cm[ci],.14,.07,.075,0,.07,0);
      if(ci===0){ad(cg,gC,sm(0x222222,.4),.03,.07,.03,.04,.14,0);ad(cg,gB,sm(0x222222,.5),.05,.05,.075,-.04,.12,0);}
      [[-.04,.03],[.04,.03]].forEach(function(w){ad(cg,gC,sm(0x222222,.6),.018,.008,.018,w[0],.03,w[1]).rotation.x=PI/2;ad(cg,gC,sm(0x222222,.6),.018,.008,.018,w[0],.03,-w[1]).rotation.x=PI/2;});
      tcars.push(cg);}
    var smk=ad(q2,gS,sm(0xdddddd,.9),.02,.02,.02,0,.2,0);
    anims.push(function(t){if(!near(11,24.6,9))return;var dt=Math.min(.1,t-l2);l2=t;tv=Math.max(1,tv-dt*.7);tp+=dt*.9*tv;
      for(var i=0;i<4;i++){var a=tp-i*.3;tcars[i].position.set(Math.cos(a)*R,0,Math.sin(a)*R);tcars[i].rotation.y=-a-PI/2+PI;}
      var u=(t*.8)%1,a0=tp;smk.position.set(Math.cos(a0)*R,.2+u*.25,Math.sin(a0)*R);smk.scale.setScalar(.02*(1-u*.5));});
    item('b95_train',11.0,.15,24.6,.7,['רכבת צעצוע 🚂 מקיפה את הפסים בלי להתעייף. המנוע אפילו מעשן.','פוווו! הרכבת האיצה לכמה שניות.','אין לה תחנות. היא רק נוסעת במעגלים.'],function(){tv=4;blip(500,350,.12);});
    F('obj_train','b_storage');}catch(e){console.error('r95 train',e);}
  /* החדר הסודי: מיכל מדוזות זוהרות על הקיר הצפוני */
  try{var q3=gp(10.9,0,30.55,0),jl=[],l3=0,fl=0,gm=sm(0x1a2a3a,.8);
    ad(q3,gB,gm,.5,.5,.5,0,.25,0);ad(q3,gB,sm(0x2a3e52,.6),.5,.04,.5,0,.52,0);
    ad(q3,gB,glass(0x2a6aa0,.35),.46,.7,.3,0,.9,0);ad(q3,gB,sm(0x1a2a3a,.8),.5,.04,.34,0,1.27,0);ad(q3,gB,sm(0x1a2a3a,.8),.5,.04,.34,0,.54,0);
    var jc=[0xff7ab8,0x7affd0,0xb890ff];
    for(var ji=0;ji<3;ji++){var jg=new T.Group(),jm=new T.MeshStandardMaterial({color:jc[ji],emissive:jc[ji],emissiveIntensity:.7,transparent:true,opacity:.75,depthWrite:false,roughness:.3});
      var bl=ad(jg,gS,jm,.055,.04,.055,0,0,0);ad(jg,gK,jm,.01,.1,.01,0,-.07,0).rotation.x=PI;ad(jg,gK,jm,.008,.08,.008,.025,-.06,0).rotation.x=PI;ad(jg,gK,jm,.008,.08,.008,-.025,-.06,0).rotation.x=PI;
      q3.add(jg);jl.push({g:jg,b:bl,m:jm,ph:ji*2.1,x:-.1+ji*.1,y:.75+ji*.17});}
    var lg=ad(q3,gB,sm(0xaaddff,.5,0,0x6fb8ff),.4,.01,.2,0,.535,0);
    anims.push(function(t){if(!near(10.9,30.55,9))return;var dt=Math.min(.1,t-l3);l3=t;fl=Math.max(0,fl-dt*.6);
      for(var i=0;i<3;i++){var j=jl[i],p=t*(1.2+fl*2)+j.ph,u=Math.sin(p);j.b.scale.y=.04*(1+.3*u);j.b.scale.x=j.b.scale.z=.055*(1-.12*u);
        j.g.position.set(j.x+.06*Math.sin(t*.4+j.ph),j.y+.05*u*(1+fl)+.04*Math.sin(t*.25+j.ph),.04*Math.cos(t*.3+j.ph));j.m.emissiveIntensity=.5+.3*Math.sin(t*1.7+j.ph)+fl;}});
    item('b95_jelly',10.9,.9,30.6,.8,['מדוזות 🪼 צפות במיכל וזוהרות בורוד, בטורקיז ובסגול. איך הן הגיעו למרתף?','כולן התכווצו והאיצו למעלה. הלחיצה הבהילה אותן.','הן מאוד שקטות. מתאימות לחדר סודי.'],function(){fl=1;blip(700,1000,.08);});
    F('obj_jelly','b_secret');}catch(e){console.error('r95 jelly',e);}
  /* חדר הדוודים: פינגוויין צעצוע מהלך הלוך וחזור על הרצפה */
  try{var q4=gp(-3.6,0,27.4,0),pg=new T.Group(),l4=0,fp=0,wp=0,dir=1,wing1,wing2,blk=sm(0x1a1a22,.6),wht=sm(0xf4f4f4,.6),org=sm(0xf0902a,.6);
    q4.add(pg);ad(pg,gS,blk,.12,.2,.09,0,.24,0);ad(pg,gS,wht,.09,.16,.05,0,.23,.05);ad(pg,gS,blk,.075,.075,.075,0,.47,0);
    ad(pg,gS,wht,.02,.02,.01,-.03,.48,.065);ad(pg,gS,wht,.02,.02,.01,.03,.48,.065);ad(pg,gS,blk,.008,.008,.008,-.03,.48,.073);ad(pg,gS,blk,.008,.008,.008,.03,.48,.073);
    ad(pg,gK,org,.02,.05,.02,0,.46,.1).rotation.x=PI/2;
    wing1=new T.Group();wing1.position.set(-.11,.3,0);pg.add(wing1);ad(wing1,gS,blk,.02,.09,.04,0,-.07,0);
    wing2=new T.Group();wing2.position.set(.11,.3,0);pg.add(wing2);ad(wing2,gS,blk,.02,.09,.04,0,-.07,0);
    var f1=ad(pg,gS,org,.04,.015,.06,-.04,.01,.02),f2=ad(pg,gS,org,.04,.015,.06,.04,.01,.02);
    anims.push(function(t){if(!near(-3.6,27.4,9))return;var dt=Math.min(.1,t-l4);l4=t;fp=Math.max(0,fp-dt);
      var sp=.18*(fp>0?0:1);pg.position.x+=dir*sp*dt;if(pg.position.x>.7){dir=-1;}if(pg.position.x<-.7){dir=1;}
      pg.rotation.y=dir>0?PI/2:-PI/2;wp+=dt*(fp>0?0:7);var w=Math.sin(wp);pg.rotation.z=.1*w;pg.position.y=Math.abs(w)*.012;
      var fa=fp>0?Math.sin(t*22)*.9+1.1:.1*w;wing1.rotation.z=-fa;wing2.rotation.z=fa;f1.position.z=.02+.03*w;f2.position.z=.02-.03*w;});
    item('b95_penguin',-3.6,.3,27.4,.8,['פינגוויין צעצוע 🐧 מתנדנד הלוך וחזור על הרצפה החמה של הדוודים. הוא כנראה הולך לאיבוד.','הוא נעמד ומנופף בכנפיים. תיכף ימשיך.','בחדר הדוודים לא קר לו. הוא פשוט אוהב לטייל.'],function(){fp=2;blip(600,800,.08);});
    F('obj_penguin','b_boiler');}catch(e){console.error('r95 penguin',e);}
  }catch(e){console.error('r95_basement',e);}
});
