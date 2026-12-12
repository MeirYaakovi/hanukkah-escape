addWing('r109_floor2',function(C){
  /* ריצה 109: קומה שנייה. שני משחקי חדר וארבעה חפצים (CASTLE.r109force=true כופה). */
  var T=C.THREE,PI=Math.PI,Y0=3.6;
  var WHX=-6.5,WHZ=-23.0,HPX=8.2,HPZ=-33.35,RHX=6.9,RHZ=-20.45,PRX=8.1,PRZ=-24.0;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];C.feats=C.feats||[];
  function F(k,room){C.feat['floor2_r109_'+k]=room;C.feats.push('r109:floor2-'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6),gK=new T.ConeGeometry(1,1,10);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  var root=new T.Group();root.userData.keep=true;root.userData.r109=1;C.scene.add(root);
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,Y0+y,z);g.rotation.y=ry||0;root.add(g);return g;}
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  function ihit(it,x,y,z,r){var h;C.atY(Y0,function(){h=C.mkHit(it,x,y,z,r);});h.material.visible=false;return h;}
  function item(key,x,y,z,r,msgs,fn){C.items[key]=function(){say(key,msgs);C.sfx('pick');if(fn)fn();};ihit(key,x,y,z,r);}
  function snd(a,b,d,ty){try{if(typeof tone==='function'){tone(a,d||.12,ty||'sine',.05,0);if(b)tone(b,d||.12,ty||'sine',.04,.09);}}catch(e){}}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function ri(a,b){return a+Math.floor(Math.random()*(b-a+1));}
  var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';
  function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
  function variant(id,slug,fn){var old=C.roomGames[id],last=null,cur=null;
    var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(clearTimeout);}last=g;
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
      g.later=function(f,ms){var t=setTimeout(function(){if(!g.dead)f();},ms);g.tm.push(t);};
      if(old&&!C.r109force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR24=true;nf.isR109=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    C.roomGames[id]=nf;C.r109games=C.r109games||{};C.r109games[id]=nf;F('game_'+slug,id);}
  var on2=false,anims=[],cX=0,cZ=0;
  function near(x,z,r){var dx=cX-x,dz=cZ-z;return dx*dx+dz*dz<r*r;}
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){cX=cam.position.x;cZ=cam.position.z;var on=cam.position.y>4.5&&cam.position.y<6.5&&cam.position.z<-15.5&&cam.position.z>-35;if(on!==on2){on2=on;root.visible=on;}};
  C.winAnim.push(function(t){if(!on2)return;for(var i=0;i<anims.length;i++)anims[i](t);});



  /* ===== משחקים ===== */
  /* חדר העבודה: פקעת החוטים. מחליפים מקומות בין שני סלילים עד שאף חוט לא חוצה חוט אחר (גרף מישורי) */
  variant('f2_work','yarntangle',function(box,g){
    head(box,'🧶 פקעת החוטים','שישה סלילים מחוברים בחוטים והכול סבוך. הקישו על שני סלילים כדי להחליף ביניהם, עד שאף חוט לא חוצה חוט אחר. חוט אדום הוא חוט חוצה.');
    var S=[[150,28],[34,262],[266,262],[104,150],[150,218],[196,150]];
    var E=[[0,1],[1,2],[2,0],[3,4],[4,5],[5,3],[3,0],[3,1],[4,1],[4,2],[5,2],[5,0]];
    var COLS=['#d8423a','#e8a02c','#3aa04a','#3a7ad8','#9a4ad0','#e0689a'];
    var pos=[0,1,2,3,4,5],sel=-1,nodes=[],lines=[],i;
    function cross(a,b,c,d){function o(p,q,r){return (q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0]);}
      return o(a,b,c)*o(a,b,d)<0&&o(c,d,a)*o(c,d,b)<0;}
    function crossing(){var bad=[],a,b;for(a=0;a<E.length;a++)bad.push(false);
      for(a=0;a<E.length;a++)for(b=a+1;b<E.length;b++){var A=E[a],B=E[b];
        if(A[0]===B[0]||A[0]===B[1]||A[1]===B[0]||A[1]===B[1])continue;
        if(cross(S[pos[A[0]]],S[pos[A[1]]],S[pos[B[0]]],S[pos[B[1]]])){bad[a]=bad[b]=true;}}
      return bad;}
    do{for(i=5;i>0;i--){var j=ri(0,i),t=pos[i];pos[i]=pos[j];pos[j]=t;}}while(crossing().filter(Boolean).length<4);
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:4px 0','',box);
    var wrap=el('div','position:relative;width:300px;height:290px;margin:6px auto;direction:ltr;background:rgba(255,255,255,.05);border-radius:14px',null,box);
    var NS='http://www.w3.org/2000/svg',svg=document.createElementNS(NS,'svg');svg.setAttribute('width','300');svg.setAttribute('height','290');svg.style.cssText='position:absolute;left:0;top:0;pointer-events:none';wrap.appendChild(svg);
    E.forEach(function(){var l=document.createElementNS(NS,'line');l.setAttribute('stroke-width','4');l.setAttribute('stroke-linecap','round');svg.appendChild(l);lines.push(l);});
    for(i=0;i<6;i++)(function(k){var b=el('button',BTN+'position:absolute;width:44px;height:44px;border-radius:22px;font-size:22px;border-width:3px;transition:left .25s,top .25s;background:'+COLS[k],'🧶',wrap);b.setAttribute('aria-label','סליל '+(k+1));nodes[k]=b;
      b.onclick=function(){if(g.dead)return;if(sel<0){sel=k;snd(440,0,.05,'triangle');}else if(sel===k){sel=-1;}else{var t=pos[sel];pos[sel]=pos[k];pos[k]=t;sel=-1;snd(330,520,.08,'triangle');}draw();};})(i);
    function draw(){var bad=crossing(),n=bad.filter(Boolean).length,k;
      for(k=0;k<6;k++){nodes[k].style.left=(S[pos[k]][0]-22)+'px';nodes[k].style.top=(S[pos[k]][1]-22)+'px';nodes[k].style.borderColor=sel===k?'#fff':'rgba(255,255,255,.35)';nodes[k].style.boxShadow=sel===k?'0 0 12px #fff':'none';}
      E.forEach(function(e,q){var a=S[pos[e[0]]],b=S[pos[e[1]]],l=lines[q];l.setAttribute('x1',a[0]);l.setAttribute('y1',a[1]);l.setAttribute('x2',b[0]);l.setAttribute('y2',b[1]);l.setAttribute('stroke',bad[q]?'#ff5a5a':'#9fe0a8');});
      if(!n&&!g.dead){C.sfx('ok');info.textContent='כל החוטים פרושים!';g.later(function(){g.win('פקעת החוטים נפרמה.');},500);}
      else info.textContent='חוטים חוצים: '+n;}
    draw();
    g.solve=function(){pos=[0,1,2,3,4,5];sel=-1;draw();};
  });
  /* חדר השינה הראשי: מכונת הכללים. מזהים את הכלל החבוי מדוגמאות ובוחרים את התוצאה */
  variant('f2_master','rulemachine',function(box,g){
    head(box,'⚙️ מכונת הכללים','המכונה מבצעת את אותו כלל על כל מספר שנכנס אליה. הסתכלו בדוגמאות וגלו מה יצא מהמספר החדש. שלוש תשובות נכונות ברצף פותחות את המכונה.');
    var need=3,ok=0,busy=false,rule=null,qx=0,ans=0,opts=[],btns=[];
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff;margin:4px 0','',box);
    var panel=el('div','margin:8px auto;width:260px;padding:10px;border-radius:14px;background:rgba(255,255,255,.08);direction:ltr;text-align:center;font-size:22px;line-height:1.7',null,box);
    var q=el('div','text-align:center;font-size:18px;font-weight:bold;color:#ffe9b0;margin:6px 0','',box);
    var row=el('div','display:flex;gap:8px;justify-content:center;margin:8px 0;direction:ltr',null,box);
    function newRound(){busy=false;var tries=0,xs,a,b,okr;
      do{a=ri(1,4);b=ri(a===1?1:-2,9);xs=[];while(xs.length<3){var v=ri(1,9);if(xs.indexOf(v)<0)xs.push(v);}
        qx=ri(2,12);while(xs.indexOf(qx)>=0)qx=ri(2,12);
        okr=true;xs.forEach(function(x){if(a*x+b<1)okr=false;});if(a*qx+b<1)okr=false;
        if(okr){var pr={};for(var aa=1;aa<=4;aa++)for(var bb=-2;bb<=9;bb++){var fit=true;xs.forEach(function(x){if(aa*x+bb!==a*x+b)fit=false;});if(fit)pr[aa*qx+bb]=1;}
          if(Object.keys(pr).length>1)okr=false;}
      }while(!okr&&tries++<500);
      rule={a:a,b:b,xs:xs};ans=a*qx+b;
      opts=[ans];var d=[-2,-1,1,2,3,-3,4],q2=0;while(opts.length<4&&q2<d.length){var v2=ans+d[ri(0,d.length-1)];if(v2>0&&opts.indexOf(v2)<0)opts.push(v2);q2++;}
      var z=1;while(opts.length<4){if(opts.indexOf(ans+z)<0)opts.push(ans+z);z++;}
      for(var i=3;i>0;i--){var j=ri(0,i),t=opts[i];opts[i]=opts[j];opts[j]=t;}
      panel.textContent='';xs.forEach(function(x){el('div','',x+'  ➜  '+(a*x+b),panel);});
      el('div','color:#ffe27a',qx+'  ➜  ?',panel);
      q.textContent='מה יוצא כשנכנס '+qx+'?';
      btns.forEach(function(bt,k){bt.textContent=opts[k];});
      info.textContent='תשובות נכונות: '+ok+' מתוך '+need;}
    for(var k=0;k<4;k++)(function(k){var bt=el('button',BTN+'width:64px;height:56px;font-size:24px;font-weight:bold',null,row);btns[k]=bt;
      bt.onclick=function(){if(g.dead||busy)return;busy=true;if(opts[k]===ans){ok++;snd(520+ok*120,0,.1,'triangle');if(ok>=need){C.sfx('ok');info.textContent='המכונה נפתחה!';g.later(function(){g.win('מכונת הכללים נפתחה.');},450);}else{info.textContent='נכון! עוד '+(need-ok);g.later(newRound,600);}}
        else{ok=0;C.sfx('bad');snd(150,0,.12,'square');info.textContent='לא מתאים. הרצף התאפס, ונסו מספרים חדשים.';g.later(newRound,900);}};})(k);
    newRound();
    g.solve=function(){var step=function(){if(g.dead||g.won)return;btns[opts.indexOf(ans)].click();if(ok<need)g.later(step,800);};step();};
  });

  /* ===== חפצים ===== */
  var wood=sm(0x5a3a22,.65),metal=sm(0xb0b0b8,.3,.8);
  /* חדר האמבטיה: לווייתן צעצוע על גל, מזנק סילון מים */
  try{var wh=gp(WHX,0,WHZ,.4),whb=new T.Group(),wtl=new T.Group(),wdr=[],whp=0,wbl=sm(0x3a78b8,.5),wbe=sm(0xdce8f0,.5),wwa=sm(0x5ab0e0,.2);
    wwa.transparent=true;wwa.opacity=.75;
    ad(wh,gC,wwa,.34,.05,.26,0,.025,0);
    whb.position.set(0,.16,0);wh.add(whb);
    ad(whb,gS,wbl,.26,.13,.13,0,0,0);ad(whb,gS,wbe,.22,.07,.12,.02,-.06,0);
    ad(whb,gS,wbl,.1,.1,.11,.2,.02,0);
    ad(whb,gS,sm(0xffffff,.4),.02,.025,.015,.25,.05,.1);ad(whb,gS,sm(0xffffff,.4),.02,.025,.015,.25,.05,-.1);
    ad(whb,gS,sm(0x111111,.4),.01,.012,.008,.265,.05,.105);ad(whb,gS,sm(0x111111,.4),.01,.012,.008,.265,.05,-.105);
    ad(whb,gS,wbl,.04,.015,.04,.1,-.07,.13).rotation.z=.4;ad(whb,gS,wbl,.04,.015,.04,.1,-.07,-.13).rotation.z=.4;
    wtl.position.set(-.24,.0,0);whb.add(wtl);
    ad(wtl,gS,wbl,.1,.05,.04,-.05,.03,0).rotation.z=.4;
    ad(wtl,gS,wbl,.04,.02,.11,-.13,.1,.07).rotation.z=.3;ad(wtl,gS,wbl,.04,.02,.11,-.13,.1,-.07).rotation.z=.3;
    var wdm=sm(0xbfe8ff,.1,0,0x2a5a7a);
    for(var wd=0;wd<6;wd++)wdr.push(ad(wh,gS,wdm,.016,.02,.016,0,0,0));
    anims.push(function(t){if(!near(WHX,WHZ,7))return;whp=Math.max(0,whp-.012);
      whb.position.y=.16+Math.sin(t*1.6)*.025;whb.rotation.z=Math.sin(t*1.6+1)*.08;wtl.rotation.z=Math.sin(t*3.2)*.3+whp*Math.sin(t*12)*.2;
      var h=.28+whp*.25;for(var i=0;i<6;i++){var ph=(t*.8+i/6)%1,u=ph*2-1;wdr[i].position.set(.2+Math.sin(i*2.1)*.015*ph,.25+(1-u*u)*h,Math.cos(i*2.1)*.015*ph);wdr[i].visible=ph<.9;}});
    item('f109_whale',WHX,.4,WHZ,.45,['לווייתן 🐳 כחול על גל קטן. הוא מתיז סילון מים ישר לתקרה.','הוא שוחה בכל האוקיינוסים, והגיע עד אמבטיית הטירה.','הזנב מנופף והסילון עולה. אין כאן ים, אבל הוא מסתדר.'],function(){whp=1.4;snd(300,420,.18,'sine');});
    F('whale','f2_bath');}catch(e){}
  /* חדר המשחקים: היפופוטם עם פה שנפער בפיהוק */
  try{var hp=gp(HPX,0,HPZ,PI),hpj=new T.Group(),hph=new T.Group(),hpe=[],hpp=0,hgr=sm(0x8e84a4,.6),hpk=sm(0xd88ca0,.6),hls=sm(0xa89cc0,.6);
    for(var hl=0;hl<4;hl++)ad(hp,gC,hgr,.04,.07,.04,(hl<2?.13:-.13),.04,(hl%2?.09:-.09));
    ad(hp,gS,hgr,.26,.15,.15,0,.17,0);ad(hp,gS,hls,.2,.06,.12,0,.12,0);
    hph.position.set(.25,.2,0);hp.add(hph);
    ad(hph,gS,hgr,.14,.08,.11,.03,.02,0);ad(hph,gS,hgr,.05,.05,.11,.14,.02,0);
    ad(hph,gS,sm(0x6a6080,.6),.012,.012,.012,.17,.07,.04);ad(hph,gS,sm(0x6a6080,.6),.012,.012,.012,.17,.07,-.04);
    ad(hph,gS,sm(0xffffff,.4),.02,.022,.02,.07,.1,.06);ad(hph,gS,sm(0xffffff,.4),.02,.022,.02,.07,.1,-.06);
    ad(hph,gS,sm(0x111111,.4),.01,.012,.01,.085,.1,.065);ad(hph,gS,sm(0x111111,.4),.01,.012,.01,.085,.1,-.065);
    hpe.push(ad(hph,gS,hgr,.02,.03,.015,-.05,.11,.08),ad(hph,gS,hgr,.02,.03,.015,-.05,.11,-.08));
    hpj.position.set(.03,-.02,0);hph.add(hpj);
    ad(hpj,gS,hpk,.12,.03,.09,.06,.0,0);ad(hpj,gS,hgr,.13,.045,.1,.07,-.03,0);ad(hpj,gS,sm(0xf4f0e6,.5),.015,.03,.015,.14,.02,.05);ad(hpj,gS,sm(0xf4f0e6,.5),.015,.03,.015,.14,.02,-.05);
    ad(hp,gS,hgr,.03,.03,.02,-.26,.2,0);
    hp.scale.set(1.5,1.5,1.5);
    anims.push(function(t){if(!near(HPX,HPZ,7))return;hpp=Math.max(0,hpp-.008);var o=Math.max(0,Math.sin(t*.9));o=o*o*o;
      hpj.rotation.z=-(o*.55+hpp*.5*(.6+.4*Math.sin(t*6)));hph.rotation.z=o*.12;hpe[0].rotation.z=hpe[1].rotation.z=Math.sin(t*5)*.25*(o+hpp>.1?1:0);});
    item('f109_hippo',HPX,.4,HPZ,.5,['היפופוטם 🦛 מפהק בפה ענקי. כנראה שוב לא ישן אתמול בלילה.','הפה נפתח לרווחה, אבל הוא רק רוצה סופגנייה.','הוא לא נושך, רק מפהק. הוא הצעצוע הכי נינוח בחדר.'],function(){hpp=1.5;snd(180,140,.25,'sawtooth');});
    F('hippo','f2_games');}catch(e){}
  /* חדר הילדים: קרנף צעצוע על גלגלים שמתגלגל קדימה ואחורה */
  try{var rh=gp(RHX,0,RHZ,0),rhb=new T.Group(),rhd=new T.Group(),rhw=[],rhp=0,rgr=sm(0x8a8e98,.6),rwb=sm(0x3a6ac0,.5);
    rhb.position.set(0,0,0);rh.add(rhb);
    ad(rhb,gB,rwb,.34,.02,.17,0,.04,0);
    for(var rw=0;rw<4;rw++){var wl=ad(rhb,gC,sm(0xe8c030,.5),.035,.02,.035,(rw<2?.11:-.11),.035,(rw%2?.1:-.1));wl.rotation.x=PI/2;rhw.push(wl);}
    ad(rhb,gS,rgr,.19,.12,.11,0,.17,0);ad(rhb,gS,sm(0x9a9ea8,.6),.14,.05,.1,0,.12,0);
    for(var rl=0;rl<4;rl++)ad(rhb,gC,rgr,.035,.05,.035,(rl<2?.09:-.09),.09,(rl%2?.06:-.06));
    rhd.position.set(.17,.17,0);rhb.add(rhd);
    ad(rhd,gS,rgr,.1,.075,.075,.03,0,0);ad(rhd,gS,rgr,.05,.05,.06,.1,-.01,0);
    ad(rhd,gK,sm(0xe8dcc0,.5),.022,.09,.022,.12,.07,0).rotation.z=-.5;ad(rhd,gK,sm(0xe8dcc0,.5),.016,.06,.016,.06,.08,0).rotation.z=-.2;
    ad(rhd,gS,sm(0x111111,.4),.012,.014,.01,.06,.03,.065);ad(rhd,gS,sm(0x111111,.4),.012,.014,.01,.06,.03,-.065);
    ad(rhd,gS,rgr,.02,.03,.012,-.04,.07,.04);ad(rhd,gS,rgr,.02,.03,.012,-.04,.07,-.04);
    ad(rhb,gC,metal,.004,.1,.004,-.19,.2,0).rotation.z=.8;
    rh.scale.set(1.6,1.6,1.6);
    anims.push(function(t){if(!near(RHX,RHZ,7))return;rhp=Math.max(0,rhp-.01);var s=Math.sin(t*.8)*(.12+rhp*.06);rhb.position.x=s;
      for(var i=0;i<4;i++)rhw[i].rotation.y=-s/.035;rhd.rotation.z=Math.sin(t*2.4)*.12-rhp*.3*Math.abs(Math.sin(t*8));});
    item('f109_rhino',RHX,.4,RHZ,.5,['קרנף 🦏 על גלגלים. הוא מתגלגל בנחת קדימה ואחורה.','הקרן שלו מעץ, ולכן הוא לא מסוכן לאף אחד חוץ מלקוביות.','הוא מרחרח את הרצפה. אולי מרחרח ריח של לביבות.'],function(){rhp=1.5;snd(240,200,.15,'triangle');});
    F('rhino','f2_nurs');}catch(e){}
  /* ספריית העיון: מנסרה על מעמד עם קשת קרניים מתנדנדת */
  try{var pr=gp(PRX,0,PRZ,PI/2),prg=new T.Group(),pbm=new T.Group(),prp=0,rbc=[0xe03030,0xf08a20,0xf0e030,0x40c050,0x3a8ae0,0x8a4ad0];
    ad(pr,gC,wood,.12,.03,.12,0,.015,0);ad(pr,gC,wood,.03,.35,.03,0,.2,0);ad(pr,gC,wood,.08,.02,.08,0,.38,0);
    prg.position.set(0,.5,0);pr.add(prg);
    var pm=new T.MeshStandardMaterial({color:0xcfeeff,roughness:.05,metalness:.2,transparent:true,opacity:.6,emissive:0x203848});
    var pri=ad(prg,gC,pm,.1,.2,.1,0,0,0);pri.geometry=new T.CylinderGeometry(1,1,1,3);
    var wm2=new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.4,depthWrite:false,side:T.DoubleSide});
    ad(prg,gB,wm2,.35,.012,.03,-.25,0,0);
    pbm.position.set(.05,0,0);prg.add(pbm);
    var bms=[];for(var rb=0;rb<6;rb++){var bmt=new T.MeshBasicMaterial({color:rbc[rb],transparent:true,opacity:.45,depthWrite:false,side:T.DoubleSide});
      var br=new T.Group();br.rotation.z=-.1+rb*.04;pbm.add(br);ad(br,gB,bmt,.7,.01,.05,.35,0,0);br.rotation.y=(rb-2.5)*.1;bms.push(br);}
    pr.scale.set(1.4,1.4,1.4);
    anims.push(function(t){if(!near(PRX,PRZ,7))return;prp=Math.max(0,prp-.01);prg.rotation.y=Math.sin(t*.5)*.25+prp*Math.sin(t*10)*.4;prg.position.y=.5+Math.sin(t*1.1)*.01;
      for(var i=0;i<6;i++)bms[i].rotation.y=(i-2.5)*(.1+.04*Math.sin(t*1.5+prp))+Math.sin(t*.9)*.05;});
    item('f109_prism',PRX,.7,PRZ,.45,['מנסרה 🌈 מפצלת קרן אור לשש צבעים. הצבעים שוחים באוויר.','האור הלבן נכנס, וקשת יוצאת. בלי קסמים, רק פיזיקה.','כל צבע נשבר בזווית קצת אחרת, ומכאן הקשת.'],function(){prp=1.5;snd(660,990,.2,'sine');});
    F('prism','f2_lib');}catch(e){}
});
