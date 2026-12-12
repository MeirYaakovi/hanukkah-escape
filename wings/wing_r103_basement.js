addWing('r103_basement',function(C){
  /* ריצה 103: מרתף. שני משחקים חדשים (50/50; CASTLE.r103force=true כופה) וארבעה חפצים. */
  try{
  var T=C.THREE,FY=-3.6,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['basement_r103_'+k]=room;C.feats.push('r103:basement-'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6),gK=new T.ConeGeometry(1,1,8),gT=new T.TorusGeometry(1,.035,5,22);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  var root=new T.Group();root.userData.keep=true;root.userData.r103=1;root.userData.r103root=1;scene.add(root);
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
      if(old&&!C.r103force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    C.r103games=C.r103games||{};C.r103games[id]=nf;nf.roomId=id;nf.isR24=true;nf.isR52=true;
    nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    function inst(){var c=C.roomGames[id];if(c!==nf){old=c||old;C.roomGames[id]=nf;}}
    inst();F('game_'+slug,id);
    function re(){setTimeout(inst,260);}
    if(document.readyState==='complete')re();else window.addEventListener('load',re);}

  /* ===== משחקים ===== */
  /* חדר הכביסה: "שדה גרביים" - גרביים אבודות מוסתרות בערימת הבגדים, כל מספר אומר כמה גרביים צמודות אליו (כולל באלכסון) */
  variant('b_laundry','sockfield',function(box,g){
    head(box,'🧦 שדה גרביים','ארבע גרביים אבודות מסתתרות בערימה. לחצו על משבצת כדי לפתוח אותה: המספר אומר כמה גרביים נמצאות במשבצות הצמודות אליה, גם באלכסון. פתחו את כל המשבצות שאין בהן גרב. כל גרב שדורכים עליה עולה בלב אחד, ויש שלושה לבבות.');
    var N=5,S=4,sock,op,lives,over=false;
    var hp=el('div','text-align:center;font-size:20px;margin:4px 0',null,box);
    var gr=el('div','display:grid;grid-template-columns:repeat(5,48px);gap:4px;justify-content:center;direction:ltr;margin:8px 0',null,box),info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:4px 0',null,box);
    function cnt(i,j){var c=0;for(var a=-1;a<=1;a++)for(var b=-1;b<=1;b++){var x=i+a,y=j+b;if(x>=0&&y>=0&&x<N&&y<N&&sock[x][y])c++;}return c;}
    function flood(i,j){var st=[[i,j]];while(st.length){var p=st.pop(),x=p[0],y=p[1];if(x<0||y<0||x>=N||y>=N||op[x][y]||sock[x][y])continue;op[x][y]=1;if(cnt(x,y)===0)for(var a=-1;a<=1;a++)for(var b=-1;b<=1;b++)st.push([x+a,y+b]);}}
    function won(){for(var i=0;i<N;i++)for(var j=0;j<N;j++)if(!sock[i][j]&&!op[i][j])return false;return true;}
    var NC=['','#6ad0ff','#7aff9a','#ffd470','#ff9a5a','#ff6a5a','#ff6a5a','#ff6a5a','#ff6a5a'];
    function draw(){hp.textContent='❤️'.repeat(lives)+'🖤'.repeat(3-lives);gr.textContent='';
      for(var i=0;i<N;i++)for(var j=0;j<N;j++)(function(a,b){var o=op[a][b];var t='';if(o===2)t='🧦';else if(o){var c=cnt(a,b);t=c?String(c):'';}
        var c2=el('button',BTN+'width:48px;height:48px;font-size:20px;font-weight:bold;'+(o===2?'background:rgba(255,120,120,.25);':o?'background:rgba(255,255,255,.04);color:'+NC[cnt(a,b)]+';':'background:rgba(120,160,255,.28);'),t||(o?'':'👕'),gr);
        c2.onclick=function(){if(g.dead||over||op[a][b])return;C.sfx('pick');
          if(sock[a][b]){op[a][b]=2;lives--;blip(200,150,.1);if(lives<=0){info.textContent='נגמרו הלבבות. הערימה התערבבה מחדש.';g.later(gen,1300);}}
          else{if(cnt(a,b)===0)flood(a,b);else op[a][b]=1;blip(400+cnt(a,b)*80,0,.05);}
          draw();if(won())fin();};})(i,j);
      if(!over&&lives>0)info.textContent='';}
    function fin(){over=true;info.textContent='כל הגרביים הבודדות נמצאו!';blip(600,900,.15);g.later(function(){g.win('הערימה נוקתה בלי להרים גרב אחת מיותרת.');},600);}
    function gen(){sock=[];op=[];for(var i=0;i<N;i++){sock.push([0,0,0,0,0]);op.push([0,0,0,0,0]);}lives=3;
      var k=0;while(k<S){var a=ri(0,N-1),b=ri(0,N-1);if(!sock[a][b]){sock[a][b]=1;k++;}}
      var z=[];for(i=0;i<N;i++)for(var j=0;j<N;j++)if(!sock[i][j]&&cnt(i,j)===0)z.push([i,j]);
      if(z.length){var q=z[ri(0,z.length-1)];flood(q[0],q[1]);}draw();}
    gen();
    g.solve=function(){for(var i=0;i<N;i++)for(var j=0;j<N;j++)if(!sock[i][j])op[i][j]=1;draw();if(won())fin();};
  });
  /* מרתף היין: "משקלי המדפים" - בוחרים בקבוקים כך שסכום המשקלים בכל שורה ועמודה יתאים לרמז */
  variant('b_cellar','shelfweights',function(box,g){
    head(box,'🍷 משקלי המדפים','חמש שורות של בקבוקים על מדף. לכל מקום משקל לפי המספר שעליו (1 עד 5), לאורך השורה ולאורך העמודה. בחרו בקבוקים כך שסכום המשקלים של הבקבוקים שבחרתם בכל שורה ובכל עמודה יהיה בדיוק המספר שבשוליים.');
    var N=5,sol,v,rc,cc,over=false;
    var gr=el('div','display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:3px;max-width:100%;width:300px;box-sizing:border-box;margin:8px auto;direction:ltr',null,box),info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:4px 0',null,box);
    function rs(i){var s=0;for(var j=0;j<N;j++)if(v[i][j])s+=j+1;return s;}
    function cs(j){var s=0;for(var i=0;i<N;i++)if(v[i][j])s+=i+1;return s;}
    function ok(){for(var i=0;i<N;i++)if(rs(i)!==rc[i]||cs(i)!==cc[i])return false;return true;}
    function draw(){gr.textContent='';var i,j;
      for(i=0;i<N+1;i++)for(j=0;j<N+1;j++){
        if(i===N&&j===N){el('div','width:100%;min-width:0;box-sizing:border-box;height:44px',null,gr);continue;}
        if(j===N){var r=i,good=rs(r)===rc[r];el('div','width:100%;min-width:0;box-sizing:border-box;height:44px;display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:bold;color:'+(good?'#7aff9a':'#ffd470'),String(rc[r]),gr);continue;}
        if(i===N){var c=j,good2=cs(c)===cc[c];el('div','width:100%;min-width:0;box-sizing:border-box;height:44px;display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:bold;color:'+(good2?'#7aff9a':'#ffd470'),String(cc[c]),gr);continue;}
        (function(a,b){var on=v[a][b];var cb=el('button',BTN+'width:100%;min-width:0;box-sizing:border-box;height:44px;font-size:12px;padding:0;'+(on?'background:rgba(190,60,90,.55);border-color:#ff9ab0;':''),on?'🍷':'',gr);
          if(!on)el('span','font-size:13px;opacity:.55',String((a+1)+'·'+(b+1)),cb);
          cb.onclick=function(){if(g.dead||over)return;v[a][b]=v[a][b]?0:1;C.sfx('pick');blip(300+(a+b)*40,0,.05);draw();if(ok())fin();};})(i,j);}
      info.textContent=over?'המדף מאוזן!':'המספר הקטן בכל משבצת: שורה·עמודה. משקל לאורך השורה הוא מספר העמודה, ולאורך העמודה מספר השורה.';}
    function fin(){over=true;draw();blip(600,900,.15);g.later(function(){g.win('כל הסכומים תואמים.');},500);}
    function gen(){do{sol=[];for(var i=0;i<N;i++){sol.push([]);for(var j=0;j<N;j++)sol[i].push(Math.random()<.5?1:0);}
      v=sol;rc=[];cc=[];for(i=0;i<N;i++){rc.push(rs(i));cc.push(cs(i));}
      var z=0;for(i=0;i<N;i++){if(!rc[i]||!cc[i])z++;}}while(z>0);
      v=[];for(i=0;i<N;i++)v.push([0,0,0,0,0]);draw();}
    gen();
    g.solve=function(){for(var i=0;i<N;i++)v[i]=sol[i].slice();draw();if(ok())fin();};
  });

  /* ===== חפצים ===== */
  function glass(h,o){return new T.MeshStandardMaterial({color:h,roughness:.1,metalness:.1,transparent:true,opacity:o||.3,depthWrite:false});}
  /* כספת: ספרת שמים (אסטרולב) מסתובבת על עמוד */
  try{var q1=gp(-2.6,0,35.5,0),rg=[],l1=0,sp1=1,gold=sm(0xc9a24a,.3,.9);
    ad(q1,gC,sm(0x3a2a1a,.8),.2,.05,.2,0,.025,0);ad(q1,gC,sm(0x3a2a1a,.8),.12,.55,.12,0,.32,0);ad(q1,gC,gold,.16,.04,.16,0,.6,0);
    var ag=new T.Group();ag.position.set(0,.95,0);q1.add(ag);
    for(var ri2=0;ri2<3;ri2++){var rr=new T.Group();ag.add(rr);var tr=ad(rr,gT,gold,.26-ri2*.05,.26-ri2*.05,.26-ri2*.05,0,0,0);rr.rotation.set(ri2*1.05,ri2*.6,ri2*.4);rg.push(rr);}
    ad(ag,gS,sm(0x2a6ad0,.4,.2,0x112244),.07,.07,.07,0,0,0);ad(q1,gC,gold,.008,.18,.008,0,.75,0);
    var tilt=ad(ag,gS,gold,.02,.02,.02,.26,0,0);
    anims.push(function(t){if(!near(-2.6,35.5,10))return;var dt=Math.min(.1,t-l1);l1=t;sp1=Math.max(1,sp1-dt*1.5);
      rg[0].rotation.y+=dt*.5*sp1;rg[1].rotation.x+=dt*.7*sp1;rg[2].rotation.z+=dt*.9*sp1;ag.rotation.y+=dt*.2*sp1;});
    item('b103_armillary',-2.6,.95,35.5,.8,['ספירת שמים 🌐 מבהיקה על עמוד. הטבעות מסתובבות, וכל אחת מסמנת מסלול אחר. מישהו חישב כאן את הכוכבים.','הטבעות האיצו! שלושת המסלולים כמעט נוגעים.','אין בה כוכבים אמיתיים. אבל נראה שהיא יודעת מתי נר חנוכה צריך להידלק.']
      ,function(){sp1=7;blip(520,780,.08);});
    F('obj_armillary','b_vault');}catch(e){console.error('r103 armillary',e);}
  /* חדר הכביסה: טרריום זכוכית עם צמחים וחיפושית */
  try{var q2=gp(-2.6,0,22.3,0),l2=0,fl2=0,lad;
    ad(q2,gB,sm(0x4a3220,.8),.62,.5,.42,0,.25,0);ad(q2,gB,sm(0x3a2810,.9),.58,.04,.38,0,.52,0);
    ad(q2,gB,glass(0x9fd8c8,.22),.54,.5,.34,0,.79,0);ad(q2,gB,sm(0x2a2218,.6),.58,.03,.38,0,1.05,0);
    var gr1=sm(0x3a8a3a,.8),gr2=sm(0x2a6a30,.8);
    ad(q2,gK,gr1,.07,.3,.07,-.15,.72,.05);ad(q2,gK,gr2,.06,.22,.06,.1,.68,-.04);ad(q2,gS,sm(0x5a9a40,.9),.1,.07,.1,.0,.6,.1);ad(q2,gS,gr2,.08,.06,.08,.18,.58,.08);
    ad(q2,gC,sm(0x6a5a40,.9),.03,.12,.03,-.05,.62,-.08);ad(q2,gS,sm(0xd05a7a,.7),.04,.04,.04,-.05,.74,-.08);
    var lg=new T.Group();lad=lg;q2.add(lg);ad(lg,gS,sm(0xd02a20,.4),.025,.015,.03,0,0,0);ad(lg,gS,sm(0x111111,.5),.012,.012,.012,0,.005,.03);
    anims.push(function(t){if(!near(-2.6,22.3,9))return;var dt=Math.min(.1,t-l2);l2=t;fl2=Math.max(0,fl2-dt);
      var a=t*.5;if(fl2>0){lad.position.set(.18*Math.cos(a*5),.9+.2*fl2,.12*Math.sin(a*5));lad.rotation.y=-a*5;}
      else{lad.position.set(.2*Math.cos(a),.545+.01*Math.sin(t*9),.12*Math.sin(a));lad.rotation.y=-a+PI/2;}});
    item('b103_terrarium',-2.6,.7,22.3,.8,['טרריום 🌿 קטן עם שרך, פטריות ופרח ורוד. מתחת לעלים מתהלכת חיפושית.','החיפושית פתחה כנפיים וקפצה למעלה. תיכף היא תחזור.','החום והאדים של הדוודים עושים לצמחים האלה טוב.'],function(){fl2=2;blip(900,1300,.07);});
    F('obj_terrarium','b_boiler');}catch(e){console.error('r103 terrarium',e);}
  /* מחסן חנוכה: קליידוסקופ על חצובה */
  try{var q3=gp(10.5,0,28.1,0),l3=0,sp3=1,disc=new T.Group(),sh=[],mm=sm(0x8a5a2a,.5,.6);
    for(var li=0;li<3;li++){var lgx=ad(q3,gC,mm,.012,.62,.012,Math.cos(li*2.09)*.14,.31,Math.sin(li*2.09)*.14);lgx.rotation.z=-Math.cos(li*2.09)*.2;lgx.rotation.x=Math.sin(li*2.09)*.2;}
    var tb=ad(q3,gC,sm(0x7a2a1a,.5,.2),.05,.4,.05,0,.72,0);tb.rotation.x=PI/2;ad(q3,gC,sm(0xc9a24a,.3,.9),.056,.03,.056,0,.72,-.2).rotation.x=PI/2;
    ad(q3,gC,sm(0xc9a24a,.3,.9),.056,.03,.056,0,.72,.2).rotation.x=PI/2;
    disc.position.set(0,.72,-.222);q3.add(disc);ad(disc,gC,sm(0x1a1020,.8),.045,.004,.045,0,0,0).rotation.x=PI/2;
    var cl=[0xff4a6a,0x4aff9a,0x4aa8ff,0xffe04a,0xc06aff,0xff8a2a];
    for(var si=0;si<6;si++){var sp=ad(disc,gK,sm(cl[si],.3,0,cl[si]),.014,.03,.014,Math.cos(si*1.047)*.025,Math.sin(si*1.047)*.025,-.004);sp.rotation.x=-PI/2;sh.push(sp);}
    anims.push(function(t){if(!near(10.5,28.1,9))return;var dt=Math.min(.1,t-l3);l3=t;sp3=Math.max(1,sp3-dt*1.2);disc.rotation.z+=dt*.6*sp3;
      for(var i=0;i<6;i++){var s=sh[i];s.scale.setScalar(.014*(1+.4*Math.sin(t*1.7*sp3+i*1.3)));}});
    item('b103_kaleido',10.5,.72,28.1,.8,['קליידוסקופ 🔭 על חצובה. בצד השני מסתובבים אבנים צבעוניות ויוצרים דוגמה חדשה בכל רגע.','סובבתם חזק! הדוגמה התחלפה לכמה צבעים אחרים.','פעם חשבו שאבנים צבעוניות כאלה יכולות לפתוח כספת. אולי זה נכון.'],function(){sp3=8;blip(700,1100,.07);});
    F('obj_kaleido','b_storage');}catch(e){console.error('r103 kaleido',e);}
  /* מרתף היין: תיבת נגינה עם רקדנית על חבית קטנה */
  try{var q4=gp(-8.8,0,28.45,PI),l4=0,sp4=1,dn=new T.Group(),pl=0;
    ad(q4,gC,sm(0x4a2a14,.8),.22,.38,.22,0,.19,0);ad(q4,gC,sm(0x7a7a80,.5,.6),.225,.015,.225,0,.1,0);ad(q4,gC,sm(0x7a7a80,.5,.6),.225,.015,.225,0,.28,0);
    ad(q4,gB,sm(0x6a3a1a,.5),.26,.1,.18,0,.43,0);ad(q4,gB,sm(0xb8863a,.4,.3),.24,.012,.16,0,.485,0);
    var lid=ad(q4,gB,sm(0x6a3a1a,.5),.26,.012,.18,0,.64,-.08);lid.rotation.x=-1.2;
    dn.position.set(0,.5,0);q4.add(dn);ad(dn,gK,sm(0xf4a0c0,.6),.045,.05,.045,0,.03,0);ad(dn,gS,sm(0xf0d0b0,.7),.014,.016,.014,0,.075,0);ad(dn,gC,sm(0xf0d0b0,.7),.005,.03,.005,0,.05,0);ad(dn,gS,sm(0x2a1a10,.9),.015,.009,.015,0,.088,0);
    anims.push(function(t){if(!near(-8.8,28.45,9))return;var dt=Math.min(.1,t-l4);l4=t;sp4=Math.max(1,sp4-dt*.6);dn.rotation.y+=dt*1.2*sp4;});
    var mel=[523,587,659,784,659,587,523,392];
    item('b103_musicbox',-8.8,.5,28.45,.7,['תיבת נגינה 🎵 על חבית קטנה. הרקדנית מסתובבת לאט, ובקצה המנגינה נשמעת קצת מקרטעת.','כשלחצתם, התיבה ניגנה מנגינה קצרה והרקדנית הסתובבה מהר.','הקפיץ עדיין חזק. ככה זה כשמישהו מתחזק את המרתף.'],function(){sp4=6;for(var i=0;i<mel.length;i++)(function(k){setTimeout(function(){blip(mel[k],0,.22);},k*190);})(i);});
    F('obj_musicbox','b_cellar');}catch(e){console.error('r103 musicbox',e);}
  }catch(e){console.error('r103_basement',e);}
});
