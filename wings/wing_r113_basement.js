addWing('r113_basement',function(C){
  /* ריצה 113: מרתף. שני משחקים חדשים (50/50; CASTLE.r113force=true כופה) וארבעה חפצים. */
  try{
  var T=C.THREE,FY=-3.6,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['basement_r113_'+k]=room;C.feats.push('r113:basement-'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6),gK=new T.ConeGeometry(1,1,8),gBell=new T.CylinderGeometry(.4,1,1,10,1,true);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  var root=new T.Group();root.userData.keep=true;root.userData.r113=1;root.userData.r113root=1;scene.add(root);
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
      if(old&&!C.r113force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    C.r113games=C.r113games||{};C.r113games[id]=nf;nf.roomId=id;nf.isR24=true;nf.isR52=true;
    nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    function inst(){var c=C.roomGames[id];if(c!==nf){old=c||old;C.roomGames[id]=nf;}}
    inst();F('game_'+slug,id);
    function re(){setTimeout(inst,160);}
    if(document.readyState==='complete')re();else window.addEventListener('load',re);}

  var PX=7.7,PZ=32.3,FX=3.8,FZ=27.3,FR=-PI/2,BX=8.2,BZ=24.2,AX=-7.9,AZ=30.6,AR=0;
  /* ===== משחקים ===== */
  function shuf(a){for(var i=a.length-1;i>0;i--){var j=ri(0,i),x=a[i];a[i]=a[j];a[j]=x;}return a;}
  /* הכספת: "חותמות מבוטלות" (היטורי 6x6) - מחשיכים חותמות כך שאף מספר לא יופיע פעמיים בשורה או בעמודה, חותמות כהות אינן נוגעות זו בזו, והחותמות הבהירות נשארות מחוברות */
  variant('b_vault','hitoriseals',function(box,g){
    head(box,'🔐 חותמות מבוטלות','לחצו על חותמת כדי להחשיך אותה. בכל שורה ובכל עמודה אסור שמספר יופיע פעמיים בין החותמות הבהירות. חותמות כהות לא נוגעות זו בזו (לא בצלע), וכל הבהירות חייבות להישאר מחוברות.');
    var N=6,num,st,sol,over=false;
    var wrap=el('div','display:grid;grid-template-columns:repeat('+N+',46px);gap:3px;justify-content:center;direction:ltr;margin:8px 0',null,box),info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:4px 0',null,box);
    function conn(bl){var seen={},q=[],i,j,tot=0,c=0;for(i=0;i<N;i++)for(j=0;j<N;j++)if(!bl[i][j]){tot++;if(!q.length)q.push([i,j]);}
      if(!tot)return false;seen[q[0][0]*N+q[0][1]]=1;c=1;
      while(q.length){var p=q.pop(),d=[[1,0],[-1,0],[0,1],[0,-1]];for(var k=0;k<4;k++){var a=p[0]+d[k][0],b=p[1]+d[k][1];if(a<0||b<0||a>=N||b>=N||bl[a][b]||seen[a*N+b])continue;seen[a*N+b]=1;c++;q.push([a,b]);}}
      return c===tot;}
    function adj(bl){for(var i=0;i<N;i++)for(var j=0;j<N;j++)if(bl[i][j]&&((i+1<N&&bl[i+1][j])||(j+1<N&&bl[i][j+1])))return true;return false;}
    function dups(bl){var n=0,i,j,a;for(i=0;i<N;i++){var r={},c={};for(j=0;j<N;j++){if(!bl[i][j]){a=num[i][j];r[a]=(r[a]||0)+1;}if(!bl[j][i]){a=num[j][i];c[a]=(c[a]||0)+1;}}
      for(a in r)if(r[a]>1)n+=r[a]-1;for(a in c)if(c[a]>1)n+=c[a]-1;}return n;}
    function okAll(){return dups(st)===0&&!adj(st)&&conn(st);}
    function gen(){var i,j,rp=shuf([0,1,2,3,4,5]),cp=shuf([0,1,2,3,4,5]),sp=shuf([1,2,3,4,5,6]);num=[];
      for(i=0;i<N;i++){num.push([]);for(j=0;j<N;j++)num[i].push(sp[(rp[i]+cp[j])%N]);}
      var bl=[];for(i=0;i<N;i++){bl.push([]);for(j=0;j<N;j++)bl[i].push(false);}
      var cells=[];for(i=0;i<N;i++)for(j=0;j<N;j++)cells.push([i,j]);shuf(cells);var cnt=0;
      for(var k=0;k<cells.length&&cnt<8;k++){i=cells[k][0];j=cells[k][1];bl[i][j]=true;if(adj(bl)||!conn(bl))bl[i][j]=false;else cnt++;}
      for(i=0;i<N;i++)for(j=0;j<N;j++)if(bl[i][j]){var opts=[],t;for(t=0;t<N;t++){if(t!==j&&!bl[i][t])opts.push(num[i][t]);if(t!==i&&!bl[t][j])opts.push(num[t][j]);}num[i][j]=opts[ri(0,opts.length-1)];}
      sol=bl;st=[];for(i=0;i<N;i++){st.push([]);for(j=0;j<N;j++)st[i].push(false);}}
    function draw(){wrap.textContent='';for(var i=0;i<N;i++)for(var j=0;j<N;j++)(function(a,b){var on=st[a][b];
      var c=el('button',BTN+'width:46px;height:46px;font-weight:bold;font-size:20px;background:'+(on?'#14161c':'#e8d9a8')+';color:'+(on?'#59607a':'#3a2a08')+';'+(on?'text-decoration:line-through;':''),String(num[a][b]),wrap);
      c.onclick=function(){if(g.dead||over)return;st[a][b]=!st[a][b];C.sfx('pick');blip(st[a][b]?240:380,0,.05);draw();if(okAll())fin();};})(i,j);
      var d=dups(st);info.textContent=over?'כל החותמות מסודרות!':(adj(st)?'חותמות כהות נוגעות זו בזו.':(d?'עוד '+d+' כפילויות.':(conn(st)?'':'החותמות הבהירות אינן מחוברות.')));}
    function fin(){over=true;draw();blip(600,900,.15);g.later(function(){g.win('החותמות סודרו.');},500);}
    gen();draw();
    g.solve=function(){st=sol.map(function(r){return r.slice();});draw();if(okAll())fin();};
  });
  /* היקב: "פסיפס החביות" (נונוגרם 6x6) - המספרים בשוליים אומרים כמה משבצות רצופות מלאות יש בשורה או בעמודה */
  variant('b_cellar','barrelmosaic',function(box,g){
    head(box,'🛢️ פסיפס החביות','מלאו משבצות כך שרצפי החביות בכל שורה ובכל עמודה יתאימו למספרים בשוליים, לפי הסדר. מספר כמו 2 3 אומר רצף של שתיים ואחריו רצף של שלוש, עם רווח ביניהם. לחיצה שנייה מסמנת X.');
    var N=6,fill,st,rowC,colC,over=false;
    var wrap=el('div','display:grid;grid-template-columns:44px repeat('+N+',36px);gap:3px;justify-content:center;direction:ltr;margin:8px 0',null,box),info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:4px 0',null,box);
    function runs(a){var r=[],c=0;for(var i=0;i<a.length;i++){if(a[i])c++;else if(c){r.push(c);c=0;}}if(c)r.push(c);return r;}
    function same(a,b){return a.join(',')===b.join(',');}
    function gen(){var i,j,ok;do{fill=[];for(i=0;i<N;i++){fill.push([]);for(j=0;j<N;j++)fill[i].push(Math.random()<.55);}
      rowC=fill.map(runs);colC=[];for(j=0;j<N;j++)colC.push(runs(fill.map(function(r){return r[j];})));
      ok=rowC.every(function(r){return r.length>0;})&&colC.every(function(c){return c.length>0;});
      var tot=0;fill.forEach(function(r){r.forEach(function(v){if(v)tot++;});});ok=ok&&tot>=16&&tot<=24;}while(!ok);
      st=[];for(i=0;i<N;i++){st.push([]);for(j=0;j<N;j++)st[i].push(0);}}
    function cur(i,j){return st[i][j]===1;}
    function okAll(){var i,j;for(i=0;i<N;i++){if(!same(runs(st[i].map(function(v){return v===1;})),rowC[i]))return false;}
      for(j=0;j<N;j++){if(!same(runs(st.map(function(r){return r[j]===1;})),colC[j]))return false;}return true;}
    function draw(){wrap.textContent='';var B='width:36px;height:36px;box-sizing:border-box;display:flex;align-items:center;justify-content:center;';var i,j;
      el('div',B+'width:44px',null,wrap);
      for(j=0;j<N;j++){var m=same(runs(st.map(function(r){return r[j]===1;})),colC[j]);el('div',B+'height:auto;min-height:36px;flex-direction:column;justify-content:flex-end;font-size:14px;font-weight:bold;line-height:1.15;color:'+(m?'#7be08a':'#ffd470'),colC[j].join('\n'),wrap).style.whiteSpace='pre';}
      for(i=0;i<N;i++){var mr=same(runs(st[i].map(function(v){return v===1;})),rowC[i]);el('div',B+'width:44px;justify-content:flex-end;padding-right:4px;font-size:14px;font-weight:bold;color:'+(mr?'#7be08a':'#ffd470'),rowC[i].join(' '),wrap);
        for(j=0;j<N;j++)(function(a,b){var v=st[a][b];var c=el('button',BTN+B+'min-width:36px;min-height:36px;background:'+(v===1?'#8a5a2c':'rgba(255,255,255,.07)')+';color:#aab;font-size:16px',v===2?'×':(v===1?'🛢':''),wrap);
          c.onclick=function(){if(g.dead||over)return;st[a][b]=(st[a][b]+1)%3;C.sfx('pick');blip(300+st[a][b]*100,0,.05);draw();if(okAll())fin();};})(i,j);}
      info.textContent=over?'הפסיפס שלם!':'';}
    function fin(){over=true;draw();blip(600,900,.15);g.later(function(){g.win('הפסיפס הושלם.');},500);}
    gen();draw();
    g.solve=function(){st=fill.map(function(r){return r.map(function(v){return v?1:0;});});draw();if(okAll())fin();};
  });

  /* ===== חפצים ===== */
  function glass(h,o){return new T.MeshStandardMaterial({color:h,roughness:.1,metalness:.1,transparent:true,opacity:o||.3,depthWrite:false});}
  function glow(h,o){return new T.MeshBasicMaterial({color:h,transparent:true,opacity:o,depthWrite:false,blending:T.AdditiveBlending});}
  /* חדר המחבוא: מקרן סרטים ישן עם קרן ופס אור על הקיר */
  try{var q1=gp(PX,0,PZ,PI),reel1,reel2,beam,patch,l1=0,run=1,flick=0;
    ad(q1,gB,sm(0x3a2a1a,.8),.5,.04,.4,0,.78,0);[[-.2,-.15],[.2,-.15],[-.2,.15],[.2,.15]].forEach(function(p){ad(q1,gB,sm(0x3a2a1a,.8),.04,.78,.04,p[0],.39,p[1]);});
    ad(q1,gB,sm(0x3c4048,.5,.5),.3,.16,.16,0,.9,0);ad(q1,gC,sm(0x15171a,.4,.6),.06,.07,.06,.19,.9,0).rotation.z=PI/2;
    ad(q1,gC,glass(0xcfe3ff,.5),.05,.012,.05,.26,.9,0).rotation.z=PI/2;
    reel1=new T.Group();reel1.position.set(-.05,1.1,.0);q1.add(reel1);reel2=new T.Group();reel2.position.set(.08,1.1,.0);q1.add(reel2);
    [reel1,reel2].forEach(function(r){var d=ad(r,gC,sm(0x2a2c30,.4,.7),.1,.015,.1,0,0,0);d.rotation.x=PI/2;ad(r,gB,sm(0xb0b4bc,.4,.6),.15,.012,.015,0,0,.012);ad(r,gB,sm(0xb0b4bc,.4,.6),.015,.15,.012,0,0,.012);});
    ad(q1,gB,sm(0x15171a,.6),.02,.02,.2,-.02,1.0,0).rotation.z=.4;
    beam=ad(q1,gK,glow(0xfff2c0,.1),.45,2.1,.45,1.3,.9,0);beam.rotation.z=PI/2;beam.position.x=.26+1.05;
    anims.push(function(t){if(!near(PX,PZ,8))return;var dt=Math.min(.1,t-l1);l1=t;
      if(run){reel1.rotation.z+=dt*2.2;reel2.rotation.z+=dt*2.2;flick=.55+.45*Math.sin(t*37)*Math.sin(t*11.3);beam.material.opacity=.05+.06*flick;patch.material.opacity=.35+.35*flick;}
      else{beam.material.opacity=0;patch.material.opacity=0;}});
    patch=new T.Mesh(new T.PlaneGeometry(1.5,1.0),new T.MeshBasicMaterial({color:0xfff0c0,transparent:true,opacity:.5,depthWrite:false}));patch.rotation.y=-PI/2;patch.position.set(PX-5.3,1.0,0);q1.add(patch);
    item('b113_projector',PX,.95,PZ,.8,['מקרן סרטים ישן 🎞️ מטיל פס אור מרצד על הקיר. הסרט נגמר מזמן, האור נשאר.','הוא נעצר באמצע פריים. החדר שקט פתאום.','מקרן 16 מילימטר, עם ריח של אבק וממתקים.'],function(){run=run?0:1;blip(run?420:240,run?560:180,.08);});
    F('obj_projector','b_secret');}catch(e){console.error('r113 projector',e);}
  /* חדר הדוודים: מאוורר תעשייתי על עמוד שמסתובב וסורק */
  try{var q2=gp(FX,0,FZ,FR),head2=new T.Group(),blades=new T.Group(),l2=0,fon=1,fa=0;
    ad(q2,gC,sm(0x3d4a40,.6,.4),.2,.03,.2,0,.015,0);ad(q2,gC,sm(0x8a8f96,.4,.7),.025,.8,.025,0,.4,0);
    head2.position.set(0,.88,0);q2.add(head2);ad(head2,gC,sm(0x3d4a40,.6,.4),.07,.12,.07,0,0,-.04).rotation.x=PI/2;
    var ring=ad(head2,new T.TorusGeometry(1,.06,6,16),sm(0x8a8f96,.4,.7),.22,.22,.22,0,0,.04);
    blades.position.set(0,0,.04);head2.add(blades);
    for(var bi=0;bi<3;bi++){var b=ad(blades,gB,sm(0x6c747c,.5,.5),.17,.05,.006,0,0,0);b.position.set(Math.cos(bi*2.094)*.09,Math.sin(bi*2.094)*.09,0);b.rotation.z=bi*2.094+PI/2;}
    ad(blades,gC,sm(0x222,.5),.03,.03,.03,0,0,.0).rotation.x=PI/2;
    ad(head2,new T.TorusGeometry(1,.05,5,16),sm(0x9aa0a8,.4,.7),.12,.12,.12,0,0,.07);
    anims.push(function(t){if(!near(FX,FZ,8))return;var dt=Math.min(.1,t-l2);l2=t;if(fon){fa+=dt*18;blades.rotation.z=fa;head2.rotation.y=.8*Math.sin(t*.5);}});
    item('b113_fan',FX,.9,FZ,.7,['מאוורר תעשייתי 🌀 סורק את חדר הדוודים ימינה ושמאלה. הנייר על הקיר רועד.','כיביתם את המאוורר. הדוודים מודים לכם בשקט.','פעלו שוב, הלהבים מזמזמים.'],function(){fon=fon?0:1;blip(fon?300:200,0,.08);});
    F('obj_fan','b_boiler');}catch(e){console.error('r113 fan',e);}
  /* המחסן: נורה חשופה על חוט עם עש שמסתובב סביבה */
  try{var q3=gp(BX,0,BZ,0),sw=new T.Group(),moth=new T.Mesh(gS,sm(0xb89a6a,.9)),l3=0,kick=0,bm=sm(0xfff0b0,.3,0,0xffd060);
    sw.position.set(0,3.2,0);q3.add(sw);ad(sw,gC,sm(0x111111,.9),.008,.9,.008,0,-.45,0);ad(sw,gC,sm(0x2a2a2a,.5,.6),.02,.05,.02,0,-.93,0);
    ad(sw,gS,bm,.045,.06,.045,0,-1.0,0);var halo=ad(sw,gS,glow(0xffe08a,.18),.18,.18,.18,0,-1.0,0);
    moth.scale.set(.025,.008,.02);moth.position.set(.14,-1.0,0);sw.add(moth);var wing=ad(moth,gB,sm(0xd8c8a0,.9),.9,.1,1.6,0,0,0);
    anims.push(function(t){if(!near(BX,BZ,9))return;var dt=Math.min(.1,t-l3);l3=t;kick=Math.max(0,kick-dt*.4);
      sw.rotation.z=(.03+kick*.25)*Math.sin(t*2.2);sw.rotation.x=(.02+kick*.15)*Math.sin(t*1.7);
      var a=t*3.1;moth.position.set(.14*Math.cos(a),-1.0+.07*Math.sin(t*5),.14*Math.sin(a));moth.rotation.y=-a;wing.scale.y=.1+.9*Math.abs(Math.sin(t*30));
      halo.scale.setScalar(.18+.01*Math.sin(t*50));});
    item('b113_bulbmoth',BX,1.85,BZ,.7,['נורה חשופה 💡 מתנדנדת מהתקרה, ועש קטן מסתובב סביבה בהתמדה.','נדנדתם את החוט. העש מתעקש להישאר בתוך האור.','חמישים וואט, עש אחד, תשוקה ללא סוף.'],function(){kick=1;blip(500,380,.08);});
    F('obj_bulbmoth','b_storage');}catch(e){console.error('r113 bulbmoth',e);}
  /* חדר הכביסה: אקווריום קטן על שידה, דגים ובועות */
  try{var q4=gp(AX,0,AZ,AR),fish=[],bub=[],l4=0,dart=0,fm=[sm(0xff8a2a,.5,0,0x331100),sm(0x3aa0e8,.5,0,0x001a33)];
    ad(q4,gB,sm(0x5a3a22,.8),.8,.62,.4,0,.31,0);ad(q4,gB,sm(0x6a4a2c,.8),.84,.03,.44,0,.635,0);
    ad(q4,gB,sm(0xd8cfa0,.9),.7,.04,.32,0,.675,0);
    ad(q4,gB,glass(0x8ec8e8,.2),.72,.4,.34,0,.89,0);ad(q4,gB,glass(0x2a9ac0,.38),.68,.3,.3,0,.84,0);
    ad(q4,gB,sm(0x7a6a44,1),.7,.05,.32,0,.7,0);
    ad(q4,gK,sm(0x2e7a3a,.8),.04,.22,.04,-.25,.83,-.05);ad(q4,gK,sm(0x3a9a48,.8),.035,.17,.035,-.2,.8,.05);ad(q4,gB,sm(0x666a70,.9),.1,.07,.08,.2,.76,-.04);
    [[0,.17,.74,.02,.02],[0,-.17,.74,.02,.02]].forEach(function(r){ad(q4,gB,sm(0x1a1a20,.6),r[2],r[3],r[4],r[0],1.09,r[1]);});[-.36,.36].forEach(function(x){ad(q4,gB,sm(0x1a1a20,.6),.02,.02,.36,x,1.09,0);});
    ad(q4,gB,sm(0x1a1a20,.6),.72,.012,.02,0,.69,.17);
    for(var fi=0;fi<2;fi++){var fg=new T.Group();q4.add(fg);ad(fg,gS,fm[fi],.06,.035,.02,0,0,0);ad(fg,gK,fm[fi],.03,.04,.01,-.06,0,0).rotation.z=PI/2;fish.push(fg);}
    for(var ui=0;ui<3;ui++)bub.push(ad(q4,gS,glow(0xffffff,.5),.01,.01,.01,.15,.8,0));
    anims.push(function(t){if(!near(AX,AZ,8))return;var dt=Math.min(.1,t-l4);l4=t;dart=Math.max(0,dart-dt);var sp=1+dart*3;
      for(var i=0;i<2;i++){var a=t*.5*sp+i*3.14,x=.26*Math.sin(a),y=.9+.06*Math.sin(t*.9+i*2);fish[i].position.set(x,y,.07*Math.cos(a*1.3)*(i?-1:1));fish[i].rotation.y=Math.cos(a)>0?0:PI;}
      for(var j=0;j<3;j++){var p=((t*.35+j*.33)%1);bub[j].position.set(.22+.01*Math.sin(t*4+j),.72+p*.36,0);bub[j].visible=true;}});
    item('b113_aquarium',AX,.95,AZ,.8,['אקווריום 🐠 קטן על שידה בחדר הכביסה. שני דגים שוחים סביב צמח ירוק.','האכלתם אותם! הם מתפרצים בשחייה במהירות.','בועות עולות מהמסנן, והדגים לא מתרגשים מהכביסה.'],function(){dart=3;blip(660,820,.07);});
    F('obj_aquarium','b_laundry');}catch(e){console.error('r113 aquarium',e);}
  }catch(e){console.error('r113_basement',e);}
});
