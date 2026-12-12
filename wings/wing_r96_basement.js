addWing('r96_basement',function(C){
  /* ריצה 95: מרתף. שני משחקים חדשים (50/50; CASTLE.r96force=true כופה) וארבעה חפצים. */
  try{
  var T=C.THREE,FY=-3.6,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['basement_r96_'+k]=room;C.feats.push('r96:basement-'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6),gK=new T.ConeGeometry(1,1,8),gBell=new T.CylinderGeometry(.4,1,1,10,1,true);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  var root=new T.Group();root.userData.keep=true;root.userData.r96=1;root.userData.r96root=1;scene.add(root);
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
      if(old&&!C.r96force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    C.r96games=C.r96games||{};C.r96games[id]=nf;nf.roomId=id;nf.isR24=true;nf.isR52=true;
    nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    function inst(){var c=C.roomGames[id];if(c!==nf){old=c||old;C.roomGames[id]=nf;}}
    inst();F('game_'+slug,id);
    function re(){setTimeout(inst,160);}
    if(document.readyState==='complete')re();else window.addEventListener('load',re);}

  /* ===== משחקים ===== */
  var DIRS=[[-1,0],[1,0],[0,-1],[0,1]];
  function shuf(a){for(var i=a.length-1;i>0;i--){var j=ri(0,i),x=a[i];a[i]=a[j];a[j]=x;}return a;}
  /* חדר הדוודים: "תאי הקיטור" - ריבוע 4 על 4 של ספרות 1-4 בלי חזרות בשורה ובעמודה, וסכום כל כלוב צבעוני כתוב בפינתו */
  variant('b_boiler','steamcages',function(box,g){
    head(box,'🔢 תאי הקיטור','מלאו את הלוח בספרות 1 עד 4 כך שאף ספרה לא חוזרת באותה שורה או עמודה. הסכום של כל כלוב צבעוני כתוב בפינה שלו. לחצו על משבצת כדי להחליף ספרה.');
    var sol,v,cg,sums,cols,ncg,over=false;
    var PAL=['rgba(255,150,90,.32)','rgba(110,200,255,.30)','rgba(150,230,130,.30)','rgba(220,150,255,.30)','rgba(255,225,100,.30)','rgba(255,130,170,.30)'];
    var gr=el('div','display:grid;grid-template-columns:repeat(4,60px);gap:4px;justify-content:center;direction:ltr;margin:10px 0',null,box),info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:4px 0',null,box);
    function dup(i,j){var x=v[i][j];if(!x)return false;for(var k=0;k<4;k++){if(k!==j&&v[i][k]===x)return true;if(k!==i&&v[k][j]===x)return true;}return false;}
    function cageOk(c){var s=0,f=true;for(var i=0;i<4;i++)for(var j=0;j<4;j++)if(cg[i][j]===c){if(!v[i][j])f=false;s+=v[i][j];}return f&&s===sums[c];}
    function complete(){var i,j,c;for(i=0;i<4;i++)for(j=0;j<4;j++)if(!v[i][j]||dup(i,j))return false;for(c=0;c<ncg;c++)if(!cageOk(c))return false;return true;}
    function draw(){gr.textContent='';var first={};
      for(var i=0;i<4;i++)for(var j=0;j<4;j++)(function(a,b){var c=cg[a][b],d=dup(a,b);
        var bd='border:2px solid rgba(255,255,255,.2);';
        DIRS.forEach(function(dd,k){var na=a+dd[0],nb=b+dd[1];if(na<0||nb<0||na>3||nb>3||cg[na][nb]!==c){bd+=['border-top','border-bottom','border-left','border-right'][k]+':3px solid #ffd470;';}});
        if(d)bd+='color:#ff8a7a;';
        var e=el('button',BTN+'width:60px;height:60px;position:relative;font-size:24px;background:'+PAL[cols[c]]+';'+bd,v[a][b]?String(v[a][b]):'',gr);
        if(!first[c]){first[c]=1;el('div','position:absolute;top:1px;left:4px;font-size:12px;color:#ffe9b0;line-height:14px',String(sums[c]),e);}
        e.onclick=function(){if(g.dead||over)return;v[a][b]=(v[a][b]+1)%5;C.sfx('pick');blip(240+v[a][b]*110,0,.05);draw();if(complete())fin();};})(i,j);
      info.textContent=over?'כל הכלובים מאוזנים!':'';}
    function fin(){over=true;draw();blip(600,900,.15);g.later(function(){g.win('הסכומים נסגרו.');},500);}
    function gen(){var p=shuf([1,2,3,4]),r=shuf([0,1,2,3]),c=shuf([0,1,2,3]),i,j;sol=[];
      for(i=0;i<4;i++){sol.push([]);for(j=0;j<4;j++)sol[i].push(p[(r[i]+c[j])%4]);}
      cg=[];for(i=0;i<4;i++)cg.push([-1,-1,-1,-1]);ncg=0;
      var order=shuf([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15]);
      order.forEach(function(q){var a=q>>2,b=q&3;if(cg[a][b]>=0)return;var id=ncg++,size=[1,2,2,2,3,3][ri(0,5)],cells=[[a,b]];cg[a][b]=id;
        while(cells.length<size){var opts=[];cells.forEach(function(cc){DIRS.forEach(function(dd){var na=cc[0]+dd[0],nb=cc[1]+dd[1];if(na>=0&&nb>=0&&na<4&&nb<4&&cg[na][nb]<0)opts.push([na,nb]);});});
          if(!opts.length)break;var o=opts[ri(0,opts.length-1)];cg[o[0]][o[1]]=id;cells.push(o);}});
      sums=[];for(i=0;i<ncg;i++)sums.push(0);for(i=0;i<4;i++)for(j=0;j<4;j++)sums[cg[i][j]]+=sol[i][j];
      cols=[];for(i=0;i<ncg;i++){var used={};for(var x=0;x<4;x++)for(var y=0;y<4;y++)if(cg[x][y]===i)DIRS.forEach(function(dd){var na=x+dd[0],nb=y+dd[1];if(na>=0&&nb>=0&&na<4&&nb<4&&cg[na][nb]<i)used[cols[cg[na][nb]]]=1;});
        var k=0;while(used[k])k++;cols.push(k%PAL.length);}
      v=[];for(i=0;i<4;i++)v.push([0,0,0,0]);draw();}
    gen();
    g.solve=function(){for(var i=0;i<4;i++)v[i]=sol[i].slice();draw();if(complete())fin();};
  });
  /* חדר הכביסה: "סיכות הכביסה" - לוח 5 על 5 בחמישה אזורי בד. סיכה אחת בכל שורה, עמודה ואזור, ושתי סיכות לעולם לא נוגעות (גם באלכסון) */
  variant('b_laundry','pegs',function(box,g){
    head(box,'📌 סיכות הכביסה','הציבו סיכת כביסה אחת בכל שורה, אחת בכל עמודה ואחת בכל אזור צבעוני. שתי סיכות לא יכולות לגעת זו בזו, גם לא בפינה. לחצו על משבצת כדי להניח או להסיר סיכה.');
    var sol,reg,v,over=false,N=5;
    var PAL=['rgba(255,140,140,.33)','rgba(120,200,255,.33)','rgba(150,230,130,.33)','rgba(255,225,100,.33)','rgba(215,150,255,.33)'];
    var gr=el('div','display:grid;grid-template-columns:repeat(5,52px);gap:3px;justify-content:center;direction:ltr;margin:10px 0',null,box),info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:4px 0',null,box);
    function pegs(){var a=[],i,j;for(i=0;i<N;i++)for(j=0;j<N;j++)if(v[i][j])a.push([i,j]);return a;}
    function clash(i,j){if(!v[i][j])return false;for(var a=0;a<N;a++)for(var b=0;b<N;b++){if(!v[a][b]||(a===i&&b===j))continue;
      if(a===i||b===j||reg[a][b]===reg[i][j]||(Math.abs(a-i)<2&&Math.abs(b-j)<2))return true;}return false;}
    function complete(){var p=pegs();if(p.length!==N)return false;for(var k=0;k<p.length;k++)if(clash(p[k][0],p[k][1]))return false;return true;}
    function draw(){gr.textContent='';for(var i=0;i<N;i++)for(var j=0;j<N;j++)(function(a,b){
      var e=el('button',BTN+'width:52px;height:52px;font-size:26px;background:'+PAL[reg[a][b]]+';'+(clash(a,b)?'border-color:#ff6a5a;':''),v[a][b]?'📌':'',gr);
      e.onclick=function(){if(g.dead||over)return;v[a][b]=v[a][b]?0:1;C.sfx('pick');blip(v[a][b]?520:330,0,.05);draw();if(complete())fin();};})(i,j);
      info.textContent=over?'הכביסה מתוחה במקומה!':'';}
    function fin(){over=true;draw();blip(600,900,.15);g.later(function(){g.win('כל הסיכות במקומן.');},500);}
    function gen(){var p,ok=false,i,j;
      while(!ok){p=shuf([0,1,2,3,4]);ok=true;for(i=0;i<N-1;i++)if(Math.abs(p[i]-p[i+1])<2)ok=false;}
      sol=[];reg=[];v=[];for(i=0;i<N;i++){sol.push([0,0,0,0,0]);reg.push([-1,-1,-1,-1,-1]);v.push([0,0,0,0,0]);}
      for(i=0;i<N;i++){sol[i][p[i]]=1;reg[i][p[i]]=i;}
      var left=N*N-N,fr;
      while(left>0){fr=[];for(i=0;i<N;i++)for(j=0;j<N;j++)if(reg[i][j]<0)DIRS.forEach(function(dd){var na=i+dd[0],nb=j+dd[1];if(na>=0&&nb>=0&&na<N&&nb<N&&reg[na][nb]>=0)fr.push([i,j,reg[na][nb]]);});
        var f=fr[ri(0,fr.length-1)];reg[f[0]][f[1]]=f[2];left--;}
      draw();}
    gen();
    g.solve=function(){for(var i=0;i<N;i++)v[i]=sol[i].slice();draw();if(complete())fin();};
  });

  /* ===== חפצים ===== */
  /* חדר הכביסה: שואב אבק עגול שנוסע בצורת שמיניה על הרצפה */
  try{var q1=gp(-8.0,0,31.95,0),vb=new T.Group(),l1=0,vu=0,vf=0,led;q1.add(vb);
    ad(vb,gC,sm(0xd8dce6,.4,.2),.2,.045,.2,0,.05,0);ad(vb,gC,sm(0xc03a2a,.4,.3),.17,.012,.17,0,.1,0);
    led=ad(vb,gS,new T.MeshBasicMaterial({color:0x5ac8ff}),.02,.02,.02,.08,.115,.06);ad(vb,gB,sm(0x888a90,.6),.13,.02,.03,0,.03,.2);
    ad(vb,gC,sm(0x111111,.7),.04,.012,.04,-.12,.01,-.1);ad(vb,gC,sm(0x111111,.7),.04,.012,.04,.12,.01,-.1);
    var vbr=ad(vb,gB,sm(0xdd5533,.6),.01,.012,.05,.1,.02,.17);
    anims.push(function(t){if(!near(-8.0,31.95,10))return;var dt=Math.min(.1,t-l1);l1=t;vf=Math.max(0,vf-dt);vu+=dt*(vf>0?2.2:.7);
      var x=.8*Math.sin(vu),z=.45*Math.sin(2*vu),dx=.8*Math.cos(vu),dz=.9*Math.cos(2*vu);
      vb.position.set(x,0,z);vb.rotation.y=Math.atan2(dx,dz);vbr.rotation.y=t*(vf>0?30:12);led.visible=((t*3)|0)%2===0||vf>0;});
    item('b96_vacuum',-8.0,.12,31.95,1.2,['שואב אבק עגול 🤖 מקיף את חדר הכביסה בצורת שמיניה. הרצפה כבר נקייה, אבל הוא לא מוותר.','הוא האיץ ומסתובב כמו משוגע! תכף ייגמר לו הסוללה.','הוא לא מוצא אבק. הוא מתעקש בכל זאת.'],function(){vf=3.5;blip(420,640,.1);});
    F('obj_vacuum','b_laundry');}catch(e){console.error('r96 vacuum',e);}
  /* האולם: מקרן סרטים ישן על שולחן, סלילים מסתובבים וקרן אור מהבהבת על הקיר */
  try{var q2=gp(-5.0,0,20.55,0),l2=0,pv=1,ph=0.1,rl1=new T.Group(),rl2=new T.Group(),bm=new T.MeshBasicMaterial({color:0xfff0b0,transparent:true,opacity:.13,depthWrite:false,side:T.DoubleSide}),
      scm=new T.MeshBasicMaterial({color:0xeeddaa}),wd=sm(0x5a3a22,.8),mt=sm(0x2a2a30,.5,.5);
    ad(q2,gB,wd,.7,.05,.45,0,.78,0);[[-.3,-.18],[.3,-.18],[-.3,.18],[.3,.18]].forEach(function(p){ad(q2,gB,wd,.05,.78,.05,p[0],.39,p[1]);});
    ad(q2,gB,mt,.34,.16,.2,0,.9,0);ad(q2,gC,mt,.05,.1,.05,0,.9,-.15).rotation.x=PI/2;
    rl1.position.set(-.08,1.08,.02);rl2.position.set(.08,1.08,.02);q2.add(rl1);q2.add(rl2);
    [rl1,rl2].forEach(function(r){ad(r,gC,sm(0x777780,.5,.5),.09,.02,.09,0,0,0).rotation.x=PI/2;ad(r,gB,sm(0x222222,.6),.012,.1,.03,0,0,.011);ad(r,gB,sm(0x222222,.6),.1,.012,.03,0,0,.011);});
    var beam=ad(q2,gK,bm,.5,1.9,.34,0,.92,-1.15);beam.rotation.x=PI/2;
    var scr=ad(q2,gB,scm,1.15,.82,.02,0,1.0,-2.1);
    anims.push(function(t){if(!near(-5.0,20.55,10))return;var dt=Math.min(.1,t-l2);l2=t;pv=Math.max(1,pv-dt*.9);rl1.rotation.z-=dt*2*pv;rl2.rotation.z+=dt*2*pv;
      ph+=dt*pv;var f=.55+.3*Math.abs(Math.sin(t*(11+pv*2)))+.15*Math.sin(t*3.1);scm.color.setHSL((ph*.12)%1,.35,Math.min(.8,f*.85));bm.opacity=.07+.1*f;});
    item('b96_projector',-5.0,1.0,20.4,.9,['מקרן סרטים ישן 🎞️ מנפיק קרן אור על הקיר, והסלילים מסתובבים. הסרט עצמו כבר מזמן אזל.','המקרן האיץ והצבעים על הקיר התחלפו.','אין שום דמות על המסך. רק אור מרצד.'],function(){pv=5;ph+=2.7;blip(300,500,.1);});
    F('obj_projector','basement_hall');}catch(e){console.error('r96 projector',e);}
  /* הכספת: אקורדיון אדום על שרפרף שנפתח ונסגר בלחיצה */
  try{var q3=gp(2.45,0,36.85,0),l3=0,ap=0,ar=[],wdd=sm(0x5a3a22,.8),rd=sm(0xa02828,.4,.1),dk=sm(0x1c1c20,.6),aw=.25;
    ad(q3,gC,wdd,.2,.4,.2,0,.2,0);ad(q3,gC,wdd,.24,.03,.24,0,.42,0);
    var ag=new T.Group();ag.position.set(0,.55,0);q3.add(ag);
    var eL=ad(ag,gB,rd,.03,.2,.15,0,0,0),eR=ad(ag,gB,rd,.03,.2,.15,aw,0,0);
    for(var ai=0;ai<8;ai++)ar.push(ad(ag,gB,dk,.018,.17,.13,0,0,0));
    for(var bi=0;bi<4;bi++){ad(ag,gC,sm(0xeeeeee,.4),.012,.012,.012,aw*.1,.05-bi*.03,.08);}
    function lay(w){eR.position.x=w;for(var i=0;i<8;i++)ar[i].position.x=w*(i+.5)/8;ag.position.x=-w/2;}lay(aw);
    anims.push(function(t){if(!near(2.45,36.85,10))return;var dt=Math.min(.1,t-l3);l3=t;if(ap>0){ap=Math.max(0,ap-dt);var w=aw*(1+.9*Math.abs(Math.sin((1.2-ap)*5.5)));if(ap===0)w=aw;lay(w);ag.rotation.z=.12*Math.sin(t*9)*(ap>0?1:0);}});
    item('b96_accordion',2.45,.6,36.85,.8,['אקורדיון אדום 🪗 על שרפרף קטן. הלחצן כבר שחוק ממנגינות ישנות.','הוא נשף ונפתח לרווחה, ואז נסגר בקול חרישי.','אף אחד לא מנגן. הוא פשוט מחכה.'],function(){ap=1.2;blip(330,247,.18);setTimeout(function(){blip(392,294,.18);},320);});
    F('obj_accordion','b_vault');}catch(e){console.error('r96 accordion',e);}
  /* היקב: גלגל מים קטן עם מזרק שמסתובב על הקיר הצפוני */
  try{var q4=gp(-11.6,0,22.45,0),wh=new T.Group(),l4=0,ws=1,wm=new T.MeshStandardMaterial({color:0x4aa0e0,roughness:.2,metalness:.1,transparent:true,opacity:.6,emissive:0x1a4a7a,emissiveIntensity:.4,depthWrite:false});
    var wdd2=sm(0x6a4a2a,.85);ad(q4,gB,sm(0x4a4a50,.6,.4),.9,.3,.35,0,.15,0);ad(q4,gB,wm,.8,.02,.28,0,.31,0);
    ad(q4,gB,wdd2,.05,.9,.05,-.3,.65,.1);ad(q4,gB,wdd2,.05,.9,.05,.3,.65,.1);ad(q4,gB,wdd2,.7,.05,.05,0,1.1,.1);
    ad(q4,gC,sm(0x888890,.4,.6),.025,.18,.025,0,1.05,.1).rotation.x=PI/2;
    var stream=ad(q4,gB,wm,.03,.8,.03,0,.7,.2);
    wh.position.set(0,.7,.1);q4.add(wh);ad(wh,gC,wdd2,.05,.38,.05,0,0,0).rotation.x=PI/2;
    for(var wi=0;wi<8;wi++){var a=wi*PI/4,sp=ad(wh,gB,wdd2,.02,.5,.02,0,0,0);sp.rotation.z=a;
      ad(wh,gB,wdd2,.1,.03,.2,Math.cos(a)*.27,Math.sin(a)*.27,0).rotation.z=a;}
    anims.push(function(t){if(!near(-11.6,22.45,10))return;var dt=Math.min(.1,t-l4);l4=t;ws=Math.max(1,ws-dt*.9);wh.rotation.z-=dt*.9*ws;stream.scale.x=.03*(1+.25*Math.sin(t*14));wm.emissiveIntensity=.4+.15*Math.sin(t*3);});
    item('b96_waterwheel',-11.6,.8,22.5,.9,['גלגל מים קטן 💧 מסתובב מתחת למזרק נחושת. מישהו בנה כאן טחנה ביתית.','המים זרמו מהר יותר, והגלגל כמעט התרומם.','הוא פועל בשקט, בלי שום טחנה בסביבה.'],function(){ws=5;blip(520,760,.12);});
    F('obj_waterwheel','b_cellar');}catch(e){console.error('r96 waterwheel',e);}
  }catch(e){console.error('r96_basement',e);}
});
