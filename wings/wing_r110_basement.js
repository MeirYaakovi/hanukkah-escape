addWing('r110_basement',function(C){
  /* ריצה 110: מרתף. שני משחקים חדשים (50/50; CASTLE.r110force=true כופה), שלושה חפצים ותיקון מיקום. */
  try{
  var T=C.THREE,FY=-3.6,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['basement_r110_'+k]=room;C.feats.push('r110:basement-'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6),gK=new T.ConeGeometry(1,1,8),gBell=new T.CylinderGeometry(.4,1,1,10,1,true);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  var root=new T.Group();root.userData.keep=true;root.userData.r110=1;root.userData.r110root=1;scene.add(root);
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
      if(old&&!C.r110force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    C.r110games=C.r110games||{};C.r110games[id]=nf;nf.roomId=id;nf.isR24=true;nf.isR52=true;
    nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    function inst(){var c=C.roomGames[id];if(c!==nf){old=c||old;C.roomGames[id]=nf;}}
    inst();F('game_'+slug,id);
    function re(){setTimeout(inst,160);}
    if(document.readyState==='complete')re();else window.addEventListener('load',re);}

  /* ===== משחקים ===== */
  function shuf(a){for(var i=a.length-1;i>0;i--){var j=ri(0,i),x=a[i];a[i]=a[j];a[j]=x;}return a;}
  /* חדר הדוד: "אטימת שסתומים" (היטורי 5x5). כל מספר צריך להופיע פעם אחת בלבד בכל שורה ובכל עמודה, אחרי אטימת שסתומים */
  variant('b_boiler','sealvalves',function(box,g){
    head(box,'🔧 אטימת שסתומים','על כל שסתום חרוט מספר. לחצו על שסתום כדי לאטום אותו (או לשחרר). אחרי האטימה אסור שמספר יופיע פעמיים באותה שורה או באותה עמודה בין השסתומים הפתוחים. אסור לאטום שני שסתומים צמודים, וכל השסתומים הפתוחים חייבים להישאר מחוברים זה לזה בצינור (למעלה, למטה, ימינה או שמאלה).');
    var N=5,val,sh,sol,over=false,wrap=el('div','display:grid;grid-template-columns:repeat('+N+',54px);gap:4px;justify-content:center;direction:ltr;margin:10px 0',null,box),info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:4px 0',null,box);
    function conn(s){var seen={},st=[],n=0,tot=0,i,j;for(i=0;i<N;i++)for(j=0;j<N;j++)if(!s[i][j]){tot++;if(!st.length&&!n){st.push([i,j]);seen[i+','+j]=1;n=1;}}
      var c=0;while(st.length){var p=st.pop();c++;[[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){var a=p[0]+d[0],b=p[1]+d[1];if(a<0||b<0||a>=N||b>=N||s[a][b]||seen[a+','+b])return;seen[a+','+b]=1;st.push([a,b]);});}
      return c===tot;}
    function adj(s){for(var i=0;i<N;i++)for(var j=0;j<N;j++)if(s[i][j]&&((i+1<N&&s[i+1][j])||(j+1<N&&s[i][j+1])))return true;return false;}
    function dups(s,v){var bad={},i,j,k;for(i=0;i<N;i++)for(j=0;j<N;j++){if(s[i][j])continue;for(k=0;k<N;k++){if(k!==j&&!s[i][k]&&v[i][k]===v[i][j])bad[i+','+j]=1;if(k!==i&&!s[k][j]&&v[k][j]===v[i][j])bad[i+','+j]=1;}}return bad;}
    function ok(s,v){return Object.keys(dups(s,v)).length===0&&!adj(s)&&conn(s);}
    function gen(){var i,j,rp=shuf([0,1,2,3,4]),cp=shuf([0,1,2,3,4]),vp=shuf([1,2,3,4,5]);
      val=[];sh=[];sol=[];for(i=0;i<N;i++){val.push([]);sh.push([]);sol.push([]);for(j=0;j<N;j++){val[i].push(vp[(rp[i]+cp[j])%5]);sh[i].push(false);sol[i].push(false);}}
      var want=ri(5,7),cells=[];for(i=0;i<N;i++)for(j=0;j<N;j++)cells.push([i,j]);shuf(cells);var n=0;
      cells.forEach(function(c){if(n>=want)return;var a=c[0],b=c[1];
        if((a>0&&sol[a-1][b])||(a<N-1&&sol[a+1][b])||(b>0&&sol[a][b-1])||(b<N-1&&sol[a][b+1]))return;
        sol[a][b]=true;if(!conn(sol)){sol[a][b]=false;return;}n++;});
      sol.forEach(function(r,a){r.forEach(function(x,b){if(!x)return;var o=[],k;for(k=0;k<N;k++){if(k!==b&&!sol[a][k])o.push(val[a][k]);if(k!==a&&!sol[k][b])o.push(val[k][b]);}val[a][b]=o[ri(0,o.length-1)];});});
      if(ok(sh,val))gen();}
    function draw(){wrap.textContent='';var bad=dups(sh,val);
      for(var i=0;i<N;i++)for(var j=0;j<N;j++)(function(a,b){var s=sh[a][b],d=bad[a+','+b];
        var c=el('button',BTN+'width:54px;height:54px;font-size:22px;font-weight:bold;'+(s?'background:#2b2f38;color:#667;border-color:#555;':'background:rgba(120,170,220,.16);color:'+(d?'#ffb4a8':'#ffe9b0')+';border-color:'+(d?'#e0705a':'rgba(255,255,255,.3)')+';'),s?'⛔':String(val[a][b]),wrap);
        c.onclick=function(){if(g.dead||over)return;sh[a][b]=!sh[a][b];C.sfx('pick');blip(sh[a][b]?220:330,0,.05);draw();if(ok(sh,val))fin();};})(i,j);
      info.textContent=over?'כל הצינורות אטומים נכון!':(adj(sh)?'שני שסתומים אטומים צמודים':'');}
    function fin(){over=true;draw();blip(600,900,.15);g.later(function(){g.win('השסתומים אטומים והקיטור זורם.');},500);}
    gen();draw();
    g.solve=function(){sh=sol.map(function(r){return r.slice();});draw();if(ok(sh,val))fin();};
  });
  /* החדר הסודי: "חותמות כפולות" (טקוזו 6x6). כל שורה ועמודה: שלוש חותמות זהב ושלוש כסף, ולא יותר משתיים רצופות */
  variant('b_secret','twinstamps',function(box,g){
    head(box,'🔏 חותמות הנדן','לחצו על משבצת כדי להחתים בה זהב, ושוב לכסף, ושוב לנקות. בכל שורה ובכל עמודה צריכות להיות שלוש חותמות זהב ושלוש כסף, ואסור שיהיו שלוש חותמות זהות ברצף. המשבצות הנעולות כבר מוחתמות.');
    var N=6,sol,cur,lock,over=false,SYM=['','🟡','⚪'],wrap=el('div','display:grid;grid-template-columns:repeat('+N+',48px);gap:4px;justify-content:center;direction:ltr;margin:10px 0',null,box),info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:4px 0',null,box);
    function lineOK(a,full){var n1=0,n2=0,i;for(i=0;i<N;i++){if(a[i]===1)n1++;else if(a[i]===2)n2++;if(i>1&&a[i]&&a[i]===a[i-1]&&a[i]===a[i-2])return false;}
      if(n1>N/2||n2>N/2)return false;if(full&&(n1!==N/2||n2!==N/2))return false;return true;}
    function col(a,j){var r=[];for(var i=0;i<N;i++)r.push(a[i][j]);return r;}
    function valid(a,full){for(var i=0;i<N;i++){if(!lineOK(a[i],full)||!lineOK(col(a,i),full))return false;}return true;}
    function fill(a,k){if(k===N*N)return true;var i=Math.floor(k/N),j=k%N,vs=ri(0,1)?[1,2]:[2,1];
      for(var t=0;t<2;t++){a[i][j]=vs[t];if(lineOK(a[i],false)&&lineOK(col(a,j),false)&&fill(a,k+1))return true;}a[i][j]=0;return false;}
    function gen(){var i,j;sol=[];cur=[];lock=[];for(i=0;i<N;i++){sol.push([]);cur.push([]);lock.push([]);for(j=0;j<N;j++){sol[i].push(0);cur[i].push(0);lock[i].push(false);}}
      fill(sol,0);for(i=0;i<N;i++)for(j=0;j<N;j++)if(Math.random()<.42){cur[i][j]=sol[i][j];lock[i][j]=true;}}
    function full(){for(var i=0;i<N;i++)for(var j=0;j<N;j++)if(!cur[i][j])return false;return true;}
    function draw(){wrap.textContent='';
      for(var i=0;i<N;i++)for(var j=0;j<N;j++)(function(a,b){var v=cur[a][b],L=lock[a][b];
        var c=el('button',BTN+'width:48px;height:48px;font-size:22px;'+(L?'background:rgba(255,215,120,.2);border-color:#c9a14a;':''),SYM[v],wrap);
        c.onclick=function(){if(g.dead||over||L)return;cur[a][b]=(cur[a][b]+1)%3;C.sfx('pick');blip(260+cur[a][b]*90,0,.05);draw();if(full()&&valid(cur,true))fin();};})(i,j);
      info.textContent=over?'כל החותמות במקומן!':(full()?'עוד לא מאוזן, חפשו שורה או עמודה לא מאוזנת':'');}
    function fin(){over=true;draw();blip(600,900,.15);g.later(function(){g.win('החותמות מאוזנות.');},500);}
    gen();draw();
    g.solve=function(){cur=sol.map(function(r){return r.slice();});draw();if(valid(cur,true))fin();};
  });

  /* ===== חפצים ===== */
  var PM={ring:[7.6,24.6],bat:[2.2,0,36.8],drip:[-5.45,0,36.0]};
  /* המחסן: גלגל נרות מברזל תלוי מהתקרה, הלהבות מרצדות והגלגל מסתובב לאט */
  try{var q1=gp(PM.ring[0],3.2,PM.ring[1],0),rg=new T.Group(),fls=[],l1=0,spn=1,ga=new T.MeshBasicMaterial({color:0xffc04a}),gT=new T.TorusGeometry(1,.05,5,16),iron=sm(0x2c2c30,.5,.6);
    ad(q1,gC,iron,.01,.9,.01,0,-.45,0);rg.position.y=-.95;q1.add(rg);
    var tr=new T.Mesh(gT,iron);tr.scale.set(.34,.34,.34);tr.rotation.x=PI/2;rg.add(tr);
    ad(rg,gB,iron,.68,.012,.012,0,0,0);ad(rg,gB,iron,.012,.012,.68,0,0,0);
    for(var i=0;i<8;i++){var an=i*PI/4,cx=Math.cos(an)*.34,cz=Math.sin(an)*.34;
      ad(rg,gC,sm(0xf0e4c0,.8),.02,.09,.02,cx,.05,cz);fls.push(ad(rg,gK,ga,.014,.05,.014,cx,.13,cz));}
    ad(rg,gS,sm(0xc9a24a,.3,.8),.04,.04,.04,0,0,0);
    anims.push(function(t){if(!near(PM.ring[0],PM.ring[1],9))return;var dt=Math.min(.1,t-l1);l1=t;spn=Math.max(1,spn-dt*1.2);rg.rotation.y+=dt*.3*spn;q1.rotation.z=.03*Math.sin(t*.9)*spn;
      for(var k=0;k<8;k++){var f=1+.25*Math.sin(t*9+k*2.1)+.1*Math.sin(t*17+k);fls[k].scale.set(.014*f,.05*(.8+.4*f),.014*f);}});
    item('b110_candlering',PM.ring[0],2.3,PM.ring[1],.9,['גלגל נרות 🕯️ תלוי מהתקרה בשרשרת. שמונה להבות קטנות, וכולן מרצדות.','הגלגל התחיל להסתובב מהר, והלהבות נוטות לצד.','שמונה נרות על טבעת. מישהו כבר ספר אותם, והתוצאה יצאה שמונה.'],function(){spn=5;blip(660,880,.1);});
    F('obj_candlering','b_storage');}catch(e){console.error('r110 candlering',e);}
  /* הכספת: עטלף ישן תלוי מהתקרה, פורש כנפיים כשמעירים אותו */
  try{var q2=gp(PM.bat[0],3.2,PM.bat[2],0),l2=0,aw=0,wL=new T.Group(),wR=new T.Group(),bd=new T.Group();
    q2.add(bd);bd.position.y=-.02;
    ad(bd,gC,sm(0x777777,.5,.4),.008,.12,.008,0,-.06,0);
    ad(bd,gS,sm(0x3a3238,.9),.07,.1,.06,0,-.2,0);ad(bd,gS,sm(0x3a3238,.9),.045,.045,.045,0,-.32,.02);
    ad(bd,gK,sm(0x3a3238,.9),.016,.04,.016,-.025,-.37,.02).rotation.z=PI;ad(bd,gK,sm(0x3a3238,.9),.016,.04,.016,.025,-.37,.02).rotation.z=PI;
    ad(bd,gS,sm(0xffcc66,.5,0,0x553300),.008,.008,.008,-.016,-.325,.06);ad(bd,gS,sm(0xffcc66,.5,0,0x553300),.008,.008,.008,.016,-.325,.06);
    wL.position.set(-.05,-.2,0);wR.position.set(.05,-.2,0);bd.add(wL);bd.add(wR);
    ad(wL,gB,sm(0x2a2430,.9),.2,.14,.01,-.1,0,0);ad(wR,gB,sm(0x2a2430,.9),.2,.14,.01,.1,0,0);
    function wing(f){wL.rotation.y=f*1.2;wR.rotation.y=-f*1.2;wL.scale.x=.4+f*.9;wR.scale.x=.4+f*.9;wL.position.x=-.05-f*.03;wR.position.x=.05+f*.03;}wing(0);
    anims.push(function(t){if(!near(PM.bat[0],PM.bat[2],9))return;var dt=Math.min(.1,t-l2);l2=t;aw=Math.max(0,aw-dt);
      var f=aw>0?Math.min(1,aw*2)*(.75+.25*Math.sin(t*14)):0;wing(f);bd.rotation.z=aw>0?.25*Math.sin(t*5)*Math.min(1,aw):.02*Math.sin(t*.8);});
    item('b110_bat',PM.bat[0],2.9,PM.bat[2],.9,['עטלף 🦇 ישן הפוך על מוט בתקרה, עטוף בכנפיים.','הוא התעורר, פרש כנפיים והתנדנד. עכשיו הוא ממצמץ בכעס.','שששש. הוא חוזר לישון.'],function(){aw=2.4;blip(900,500,.1);});
    F('obj_bat','b_vault');}catch(e){console.error('r110 bat',e);}
  /* חדר הכביסה: ברז דולף מעל דלי, טיפה נופלת ומעגלי מים */
  try{var q3=gp(PM.drip[0],0,PM.drip[2],PM.drip[3]||-PI/2),l3=0,dr=0,dsp=1,d1=ad(q3,gS,sm(0x7ec8ff,.1,.2),.014,.022,.014,0,1,0),rip=new T.Mesh(new T.TorusGeometry(1,.06,4,14),sm(0xbfe8ff,.2));
    ad(q3,gC,sm(0x777f88,.4,.7),.03,2.2,.03,0,2.1,0);ad(q3,gC,sm(0x777f88,.4,.7),.03,.16,.03,0,1.0,.07).rotation.x=PI/2;
ad(q3,gS,sm(0xb04020,.5,.4),.06,.025,.06,.0,1.1,0);
    ad(q3,gC,sm(0x8a98a8,.5,.5),.17,.25,.17,0,.13,.2);ad(q3,gC,sm(0x2a5a8a,.1,.2),.15,.02,.15,0,.2,.2);
    q3.add(rip);rip.rotation.x=PI/2;rip.position.set(0,.215,.2);rip.scale.setScalar(.001);
    d1.position.set(0,.98,.14);
    anims.push(function(t){if(!near(PM.drip[0],PM.drip[2],8))return;var dt=Math.min(.1,t-l3);l3=t;dsp=Math.max(1,dsp-dt*.8);dr+=dt*.7*dsp;var k=dr%1;
      if(k<.78){d1.visible=true;var f=k/.78;d1.position.y=.98-(.75)*f*f;d1.position.z=.14+.06*f;rip.scale.setScalar(.001);}
      else{d1.visible=false;var r=(k-.78)/.22;rip.scale.setScalar(.02+.1*r);rip.material.opacity=1-r;rip.material.transparent=true;}});
    item('b110_drip',PM.drip[0],.9,PM.drip[2],.8,['ברז דולף 💧 מעל דלי מתכת. טיפה אחרי טיפה, ביום אחרי יום.','הברז נפתח עוד קצת. הטיפות מתעופפות במהירות.','מישהו צריך להחליף אטם. אבל זה הקצב של המרתף.'],function(){dsp=5;blip(1100,800,.05);});
    F('obj_drip','b_laundry');}catch(e){console.error('r110 drip',e);}
  /* תיקון: בפינה הדרום-מערבית של היקב ארבעה חפצים ישנים נערמו על אותה נקודה (באר, ארגז תפוחים, קוף על חבית, פטריות). מפזרים את הארגז והקוף, והבאר נשארת במקומה */
  try{var FX=[['r28','b28_apples',-12.95,27.2],['r30','b30_monkey',-12.95,30.05]];
    function spread(){var n=0;scene.children.forEach(function(g){var u=g.userData||{};
      FX.forEach(function(f){if(u[f[0]]&&Math.abs(g.position.x+12.75)<.25&&Math.abs(g.position.z-28.65)<.25&&Math.abs(g.position.y-FY)<.01){g.position.x=f[2];g.position.z=f[3];n++;}
        if(u.item===f[1]&&Math.abs(g.position.x+12.75)<.25&&Math.abs(g.position.z-28.65)<.25){g.position.x=f[2];g.position.z=f[3];n++;}});});return n;}
    spread();F('fix_cellar_corner','b_cellar');}catch(e){console.error('r110 fix',e);}
  }catch(e){console.error('r110_basement',e);}
});
