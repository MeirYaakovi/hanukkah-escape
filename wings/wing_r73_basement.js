addWing('r73_basement',function(C){
  /* ריצה 73: מרתף. שני משחקים חדשים (50/50; CASTLE.r73force=true כופה) וארבעה חפצים. */
  try{
  var T=C.THREE,FY=-3.6,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['basement_r73_'+k]=room;C.feats.push('r73:basement-'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6),gK=new T.ConeGeometry(1,1,8),gBell=new T.CylinderGeometry(.4,1,1,10,1,true);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  var root=new T.Group();root.userData.keep=true;root.userData.r73=1;root.userData.r73root=1;scene.add(root);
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
      if(old&&!C.r73force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    C.r73games=C.r73games||{};C.r73games[id]=nf;nf.roomId=id;nf.isR24=true;nf.isR52=true;
    nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    function inst(){var c=C.roomGames[id];if(c!==nf){old=c||old;C.roomGames[id]=nf;}}
    inst();F('game_'+slug,id);
    function re(){setTimeout(inst,160);}
    if(document.readyState==='complete')re();else window.addEventListener('load',re);}

  /* ===== משחקים ===== */
  /* חדר הכביסה: "שרשרת האריחים" - מחברים שישה אריחי דומינו בשרשרת אחת לפי המספרים בקצוות */
  variant('b_laundry','dominochain',function(box,g){
    head(box,'🔗 שרשרת האריחים','לחצו על אריח כדי להצמיד אותו לקצה השרשרת שיש בו אותו מספר. צריך לחבר את כל ששת האריחים. נתקעתם? אפשר לבטל צעד או להתחיל מחדש.');
    var path,hand,chain,bad='';
    var ch=el('div','display:flex;flex-wrap:wrap;gap:4px;justify-content:center;direction:ltr;min-height:50px;margin:8px 0;padding:6px;border-radius:12px;background:rgba(0,0,0,.25)',null,box),
      info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:4px 0',null,box),
      hd=el('div','display:flex;flex-wrap:wrap;gap:8px;justify-content:center;direction:ltr;margin:8px 0',null,box),
      bar=el('div','display:flex;gap:8px;justify-content:center;margin-top:6px',null,box);
    function tileEl(t,par,fn){var b=el(fn?'button':'div',(fn?BTN:'border:2px solid rgba(255,255,255,.3);border-radius:8px;background:rgba(255,255,255,.12);')+'min-width:64px;height:44px;font-size:20px;display:flex;align-items:center;justify-content:center;gap:6px;color:#fff;padding:0 6px',null,par);
      el('span','color:#ffd470',String(t.a),b);el('span','opacity:.5','|',b);el('span','color:#ffd470',String(t.b),b);if(fn)b.onclick=fn;return b;}
    function draw(){ch.textContent='';hd.textContent='';
      if(!chain.length)el('div','opacity:.6;font-size:14px','השרשרת ריקה',ch);
      chain.forEach(function(t){tileEl(t,ch);});
      hand.forEach(function(t){if(chain.some(function(c){return c.id===t.id;}))return;tileEl(t,hd,function(){tap(t);});});
      info.textContent=bad||('הוצמדו '+chain.length+' מתוך 6');}
    function gen(){var v=[ri(0,4)],i;for(i=0;i<6;i++)v.push(ri(0,4));
      path=[];for(i=0;i<6;i++)path.push({a:v[i],b:v[i+1],id:i});
      hand=path.map(function(t){return Math.random()<.5?{a:t.a,b:t.b,id:t.id}:{a:t.b,b:t.a,id:t.id};});
      for(i=hand.length-1;i>0;i--){var j=ri(0,i),x=hand[i];hand[i]=hand[j];hand[j]=x;}
      chain=[];bad='';draw();}
    function put(t){if(!chain.length){chain.push({a:t.a,b:t.b,id:t.id});return true;}
      var L=chain[0].a,R=chain[chain.length-1].b;
      if(t.a===R)chain.push({a:t.a,b:t.b,id:t.id});else if(t.b===R)chain.push({a:t.b,b:t.a,id:t.id});
      else if(t.b===L)chain.unshift({a:t.a,b:t.b,id:t.id});else if(t.a===L)chain.unshift({a:t.b,b:t.a,id:t.id});else return false;return true;}
    function tap(t){if(g.dead||g.won)return;
      if(!put(t)){bad='האריח הזה לא מתחבר לאף קצה.';blip(200,150,.15);draw();return;}
      bad='';C.sfx('pick');blip(500,0,.06);draw();
      if(chain.length===6){info.textContent='השרשרת שלמה!';blip(600,900,.15);g.later(function(){g.win('שישה אריחים בשרשרת אחת.');},500);}}
    var b1=el('button',BTN+'padding:0 14px;font-size:15px','↩ בטל צעד',bar),b2=el('button',BTN+'padding:0 14px;font-size:15px','🔄 מההתחלה',bar);
    b1.onclick=function(){if(g.dead||g.won)return;chain.pop();bad='';draw();};
    b2.onclick=function(){if(g.dead||g.won)return;chain=[];bad='';draw();};
    gen();
    g.solve=function(){chain=[];path.forEach(function(t){put(t);});draw();if(chain.length===6)tap2();};
    function tap2(){info.textContent='השרשרת שלמה!';g.later(function(){g.win('שישה אריחים בשרשרת אחת.');},400);}
  });
  /* חדר הדוודים: "מגדל הלחצים" - ארבעה ערכים בבסיס, כל תא מעליהם הוא סכום שני התאים שמתחתיו */
  variant('b_boiler','pressuretower',function(box,g){
    head(box,'🔺 מגדל הלחצים','כל תא הוא סכום שני התאים שמתחתיו. לחצו על תא בשורה התחתונה כדי להעלות אותו (1 עד 9). השורה השנייה צריכה להגיע ליעדים, וארבעת המספרים למטה חייבים להיות שונים זה מזה.');
    var tg,sol,v,over=false;
    var pyr=el('div','display:flex;flex-direction:column;align-items:center;gap:5px;margin:8px 0;direction:ltr',null,box),info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:4px 0',null,box);
    var CELL='width:58px;height:46px;border-radius:10px;border:2px solid rgba(255,255,255,.25);display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:20px;color:#fff;';
    function sums(a){var r=[];for(var i=0;i<a.length-1;i++)r.push(a[i]+a[i+1]);return r;}
    function dist(a){for(var i=0;i<a.length;i++)for(var j=i+1;j<a.length;j++)if(a[i]===a[j])return false;return true;}
    function check(){var s=sums(v);return dist(v)&&s.every(function(x,i){return x===tg[i];});}
    function draw(){pyr.textContent='';var r3=sums(sums(v)),rows=[[sums(r3)[0]],r3,sums(v),v],k,i;
      for(k=0;k<4;k++){var row=el('div','display:flex;gap:6px',null,pyr);
        for(i=0;i<rows[k].length;i++)(function(k,i){var ok=k===2&&rows[2][i]===tg[i];
          var c=el(k===3?'button':'div',CELL+'background:'+(ok?'rgba(60,170,90,.5)':k===3?'rgba(255,255,255,.14)':'rgba(255,255,255,.07)')+';padding:0;cursor:'+(k===3?'pointer':'default'),null,row);
          el('span','',String(rows[k][i]),c);if(k===2)el('span','font-size:11px;opacity:.8','יעד '+tg[i],c);
          if(k===3)c.onclick=function(){tapc(i);};})(k,i);}
      info.textContent=over?'המגדל יציב!':(dist(v)?'':'יש שני מספרים זהים בבסיס.');}
    function tapc(i){if(g.dead||over)return;v[i]=v[i]%9+1;C.sfx('pick');blip(300+v[i]*60,0,.05);draw();if(check())fin();}
    function fin(){over=true;draw();blip(600,900,.15);g.later(function(){g.win('המגדל יציב: כל היעדים הושגו.');},500);}
    function gen(){do{sol=[ri(1,9),ri(1,9),ri(1,9),ri(1,9)];}while(!dist(sol));tg=sums(sol);v=[1,1,1,1];over=false;draw();}
    gen();
    g.solve=function(){v=sol.slice();draw();if(check())fin();};
  });

  /* ===== חפצים ===== */
  function glass(h,o){return new T.MeshStandardMaterial({color:h,roughness:.1,metalness:.1,transparent:true,opacity:o||.3,depthWrite:false});}
  /* יקב: צמח טורף בעציץ, הלסתות נפתחות ונסגרות, לחיצה והוא נסגר בטריקה */
  try{var q1=gp(-11.6,0,26.6,1.0),pu=new T.Group(),sn=0,l1=0,gr=sm(0x3f8a34,.7),gr2=sm(0x2c6a28,.7),rd=sm(0xa82a2a,.6),wt=sm(0xf2efe0,.5);
    ad(q1,gC,sm(0x9a4e2a,.85),.17,.3,.17,0,.15,0);ad(q1,gC,sm(0x7a3a1e,.85),.19,.04,.19,0,.3,0);ad(q1,gC,sm(0x3a2a1a,.95),.15,.01,.15,0,.318,0);
    var stm=ad(q1,gC,gr2,.018,.4,.018,0,.52,-.02);stm.rotation.x=-.12;
    [[-.1,.4,.5],[.1,.38,-.5]].forEach(function(l){var lf=ad(q1,gS,gr,.13,.014,.045,l[0],l[1],0);lf.rotation.z=l[2];});
    var hd=new T.Group();hd.position.set(0,.76,.02);q1.add(hd);
    ad(hd,gS,gr,.13,.045,.1,0,0,.1);ad(hd,gS,rd,.1,.02,.08,0,.03,.1);
    for(var tq=0;tq<6;tq++){var tx=-.095+tq*.038;ad(hd,gK,wt,.011,.045,.011,tx,.055,.19-Math.abs(tx)*.6);}
    pu.position.set(0,.045,0);hd.add(pu);
    ad(pu,gS,gr,.13,.045,.1,0,0,.1);ad(pu,gS,sm(0xb04a3a,.6),.1,.015,.08,0,-.03,.1);
    for(var tr=0;tr<6;tr++){var ux=-.095+tr*.038,tt2=ad(pu,gK,wt,.011,.045,.011,ux,-.05,.19-Math.abs(ux)*.6);tt2.rotation.x=PI;}
    [[-.06,.04],[.06,.04]].forEach(function(s){ad(pu,gS,sm(0x9fcf4a,.6),.014,.01,.014,s[0],.04,.05);});
    anims.push(function(t){if(!near(-11.6,26.6,9))return;var dt=Math.min(.1,t-l1);l1=t;sn=Math.max(0,sn-dt*1.3);
      var base=.42+.28*Math.sin(t*1.3),op=sn>.6?0:base*(1-sn*1.6);pu.rotation.x=-op;hd.rotation.y=.2*Math.sin(t*.6);hd.rotation.x=.06*Math.sin(t*1.3+1);});
    item('b73_flytrap',-11.6,.7,26.6,.8,['צמח טורף 🪴 הלסתות נפתחות ונסגרות לאט. הוא מחכה לזבוב, והזבובים כנראה מתחמקים.','טראח! הצמח נסגר על לא כלום. הוא נראה קצת נעלב.','הוא אוכל חרקים בלבד. אל תבדקו עם האצבעות.'],function(){sn=1;blip(400,150,.1);});
    F('obj_flytrap','b_cellar');}catch(e){console.error('r73 flytrap',e);}
  /* מחסן חנוכה: קיפוד על הרצפה, מרחרח ומתכדר לכדור בלחיצה */
  try{var q2=gp(8.4,0,25.6,.9),cu=0,ct=0,l2=0,bd2=new T.Group(),hh=new T.Group(),sp,im=new T.Object3D(),bm=sm(0x8a6a44,.9),sm2=sm(0x4a3420,.9);
    q2.add(bd2);ad(bd2,gS,bm,.17,.1,.12,0,.1,0);
    hh.position.set(0,.08,.15);bd2.add(hh);var ns=ad(hh,gK,sm(0xc0a07a,.8),.055,.12,.055,0,0,.05);ns.rotation.x=PI/2;
    ad(hh,gS,sm(0x111111,.4),.014,.014,.014,0,0,.115);ad(hh,gS,sm(0x111111,.4),.01,.01,.01,-.03,.025,.04);ad(hh,gS,sm(0x111111,.4),.01,.01,.01,.03,.025,.04);
    [[-.08,.08],[.08,.08],[-.07,-.07],[.07,-.07]].forEach(function(f){ad(bd2,gS,sm2,.025,.02,.04,f[0],.02,f[1]);});
    sp=new T.InstancedMesh(gK,sm2,34);sp.frustumCulled=false;bd2.add(sp);
    for(var si=0;si<34;si++){var th=Math.random()*PI*2,ph=Math.acos(.25+Math.random()*.75),nx=Math.sin(ph)*Math.cos(th),ny=Math.cos(ph),nz=Math.sin(ph)*Math.sin(th);
      if(nz>.55)nz*=.4;im.position.set(nx*.17,.1+ny*.1,nz*.12);im.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),new T.Vector3(nx*.6,ny,nz*.9).normalize());im.scale.set(.012,.07,.012);im.updateMatrix();sp.setMatrixAt(si,im.matrix);}
    anims.push(function(t){if(!near(8.4,25.6,9))return;var dt=Math.min(.1,t-l2);l2=t;ct=Math.max(0,ct-dt);var tg=ct>0?1:0;cu+=(tg-cu)*Math.min(1,dt*5);
      var s=Math.max(.02,1-cu);hh.scale.set(s,s,s);hh.position.z=.15+.012*Math.sin(t*5)*(1-cu);bd2.scale.set(1+.1*cu,1+.35*cu,1+.1*cu);bd2.position.y=.04*cu;
      var br=1+.012*Math.sin(t*2.2);bd2.scale.x*=br;});
    item('b73_hedgehog',8.4,.2,25.6,.8,['קיפוד 🦔 מרחרח את הרצפה בין הארגזים. בטח חיפש תפוח.','הוא התכדר לכדור קוצני. תחכו רגע והוא יציץ.','אל תנסו ללטף. הקוצים שלו חדים יותר משנראה.'],function(){ct=3;blip(700,400,.08);});
    F('obj_hedgehog','b_storage');}catch(e){console.error('r73 hedgehog',e);}
  /* הכספת: שעון מים עתיק על מעמד עץ, המפלס יורד ועולה לאט */
  try{var q3=gp(3.3,0,36.5,PI),p3=0,bs=0,l3=0,wmat=new T.MeshStandardMaterial({color:0x4aa0d8,roughness:.2,emissive:0x0a3050,emissiveIntensity:.5}),brs=sm(0xc8a040,.4,.6),wd=sm(0x5a3a1c,.85);
    ad(q3,gB,wd,.56,.06,.32,0,.03,0);ad(q3,gB,wd,.04,1.4,.04,-.24,.73,0);ad(q3,gB,wd,.04,1.4,.04,.24,.73,0);ad(q3,gB,wd,.52,.04,.3,0,.86,0);ad(q3,gB,wd,.52,.04,.04,0,1.44,0);
    ad(q3,gC,glass(0xcfe8f0),.12,.4,.12,0,.26,0);ad(q3,gC,glass(0xcfe8f0),.12,.4,.12,0,1.08,0);
    ad(q3,gC,brs,.125,.02,.125,0,.47,0);ad(q3,gC,brs,.125,.02,.125,0,.065,0);ad(q3,gC,brs,.125,.02,.125,0,1.29,0);ad(q3,gC,glass(0xcfe8f0,.25),.03,.4,.03,0,.66,0);
    var wu=ad(q3,gC,wmat,.105,.36,.105,0,1.08,0),wl=ad(q3,gC,wmat,.105,.02,.105,0,.08,0),str=ad(q3,gC,wmat,.008,.3,.008,0,.62,0);
    function setL(f,fl){var uh=Math.max(.01,(1-f)*.36),lh=Math.max(.01,f*.36);wu.scale.y=uh;wu.position.y=.88+uh/2;wl.scale.y=lh;wl.position.y=.07+lh/2;str.visible=!fl&&f<.99;if(str.visible){var top=.88,bot=.07+lh+.01;str.scale.y=top-bot-.0;str.position.y=(top+bot)/2;}}
    setL(0,false);
    anims.push(function(t){if(!near(3.3,36.5,9))return;var dt=Math.min(.1,t-l3);l3=t;bs=Math.max(0,bs-dt*.5);p3=(p3+dt*(1+bs*9)/45)%1;var f,fl=false;if(p3<.9)f=p3/.9;else{f=1-(p3-.9)/.1;fl=true;}setL(f,fl);});
    item('b73_clepsydra',3.3,.9,36.5,.9,['שעון מים 💧 המים יורדים מכלי לכלי, טיפה אחרי טיפה. כך מדדו זמן לפני שהמציאו שעונים.','המפלס עלה קצת יותר מהר. לחצו שוב והזמן ייסחף.','אין עליו מספרים. כולם בטירה יודעים שהזמן כאן עובר אחרת.'],function(){bs=1;blip(900,1200,.06);});
    F('obj_clepsydra','b_vault');}catch(e){console.error('r73 clepsydra',e);}
  /* מחסן חנוכה: מדף מרקחות על הקיר הדרומי, בקבוקים זוהרים ובועה עולה בבקבוק עגול */
  try{var q4=gp(8.8,0,29.55,PI),bots=[],gl=0,l4=0,bub,wd4=sm(0x4a2e18,.85),cols=[0x3ad06a,0xa050e0,0xe0a030,0xe05050,0x4a90e8];
    ad(q4,gB,sm(0x3a2412,.9),1.4,1.0,.03,0,1.0,-.17);ad(q4,gB,wd4,1.4,.04,.3,0,.7,-.03);ad(q4,gB,wd4,1.4,.04,.3,0,1.15,-.03);ad(q4,gB,wd4,.04,1.0,.3,-.7,1.0,-.03);ad(q4,gB,wd4,.04,1.0,.3,.7,1.0,-.03);ad(q4,gB,wd4,1.44,.04,.32,0,1.52,-.03);
    for(var bi=0;bi<8;bi++){var low=bi<5,x=low?-.5+bi*.25:-.4+(bi-5)*.4,y0=low?.72:1.17,hgt=.1+((bi*7)%4)*.03,m=new T.MeshStandardMaterial({color:cols[bi%5],roughness:.2,transparent:true,opacity:.92,emissive:cols[bi%5],emissiveIntensity:.3,depthWrite:false});bots.push(m);
      if(bi===6){ad(q4,gS,m,.09,.09,.09,x,y0+.09,0);ad(q4,gC,glass(0xcfe8f0,.35),.025,.08,.025,x,y0+.2,0);bub=ad(q4,gS,sm(0xffffff,.3,0,0xaaccff),.012,.012,.012,x,y0+.05,0);}
      else{ad(q4,gC,m,.04,hgt,.04,x,y0+hgt/2,0);ad(q4,gC,glass(0xcfe8f0,.4),.016,.05,.016,x,y0+hgt+.025,0);ad(q4,gC,sm(0x9a7a4a,.8),.018,.02,.018,x,y0+hgt+.06,0);}}
    ad(q4,gC,sm(0x8a8a90,.5,.4),.07,.05,.07,-.5,1.19,0);ad(q4,gC,sm(0x6a5a40,.7),.012,.12,.012,-.46,1.26,.02).rotation.z=.5;
    ad(q4,gB,sm(0xe8dcb0,.7),.34,.12,.008,.2,1.38,.1);
    var lb=C.canvasTex(256,64,function(c,w,h){c.fillStyle='#e8dcb0';c.fillRect(0,0,w,h);c.strokeStyle='#6a4a22';c.lineWidth=4;c.strokeRect(3,3,w-6,h-6);c.fillStyle='#4a2a10';c.direction='rtl';c.textAlign='center';var tx='מרקחות הסבתא',fs=34;c.font='bold '+fs+'px Arial, sans-serif';while(c.measureText(tx).width>w-24&&fs>12){fs--;c.font='bold '+fs+'px Arial, sans-serif';}c.fillText(tx,w/2,h/2+fs/3);});
    var lp=new T.Mesh(new T.PlaneGeometry(.32,.1),new T.MeshBasicMaterial({map:lb}));lp.position.set(.2,1.38,.106);q4.add(lp);
    anims.push(function(t){if(!near(8.8,29.5,9))return;var dt=Math.min(.1,t-l4);l4=t;gl=Math.max(0,gl-dt*.5);for(var i=0;i<bots.length;i++)bots[i].emissiveIntensity=.25+.15*Math.sin(t*1.4+i)+gl*.9;var u=(t*.35)%1;bub.position.y=1.2+u*.12;bub.scale.setScalar(.012*(1-u*.4));});
    item('b73_potions',8.8,1.1,29.4,.9,['מדף מרקחות 🧪 בקבוקים זוהרים בירוק, בסגול ובענבר. אף אחד לא זוכר מה בפנים.','כל הבקבוקים הבהבו יחד. כנראה זה סימן טוב.','על התווית כתוב "מרקחות הסבתא". עדיף לא לטעום.'],function(){gl=1;blip(500,900,.08);});
    F('obj_potions','b_storage');}catch(e){console.error('r73 potions',e);}
  }catch(e){console.error('r73_basement',e);}
});
