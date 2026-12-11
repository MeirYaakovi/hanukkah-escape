addWing('r72_basement',function(C){
  /* ריצה 72: מרתף. שני משחקי חדר חדשים (basement_hall "קרן הפנס", b_vault "מאזני הכספת"; מתחלפים 50/50 עם הקיים, CASTLE.r72force=true כופה) וארבעה חפצים: חלון כוכב נופל, כלב ישן, מכונת כתיבה, כדור שלג. */
  try{
  var T=C.THREE,FY=-3.6,scene=C.scene,PI=Math.PI;
  C.roomGames=C.roomGames||{};C.feat=C.feat||[];
  function ERR(k,e){try{console.error('r72_basement '+k,e);}catch(x){}}
  function F(k,room){C.feat['basement_r72_'+k]=room;try{C.feats=C.feats||[];C.feats.push('r72:basement:'+k);}catch(e){}}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6),gP=new T.PlaneGeometry(1,1);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,FY+y,z);g.rotation.y=ry||0;g.userData.keep=true;g.userData.r72=1;scene.add(g);return g;}
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  function ihit(it,x,y,z,r){var h;C.atY(FY,function(){h=C.mkHit(it,x,y,z,r);});h.material.visible=false;return h;}
  function item(key,x,y,z,r,msgs,fn){C.items[key]=function(){say(key,msgs);if(fn)fn();else C.sfx('pick');};ihit(key,x,y,z,r);}
  function tn2(f,d,ty,v,dl){try{if(typeof tone==='function')tone(f,d,ty||'sine',v||.05,dl||0);}catch(e){}}
  function inRoom(id){try{return curRoom&&curRoom.id===id;}catch(e){return true;}}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';
  function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
  function variant(id,slug,fn){var old=null,last=null,cur=null;
    var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(clearTimeout);}last=g;
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
      g.later=function(f,ms){var t=setTimeout(function(){if(!g.dead)f();},ms);g.tm.push(t);return t;};
      if(old&&!C.r72force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR14=true;nf.isR26=true;nf.isR72=true;
    nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    function inst(){var c=C.roomGames[id];(C.r72games=C.r72games||{})[id]=nf;if(c!==nf){old=c&&!c.isR72?c:old;C.roomGames[id]=nf;}}
    inst();F('game_'+slug,id);
    function re(){setTimeout(inst,300);}
    if(document.readyState==='complete')re();else window.addEventListener('load',re);}
  var anims=[];C.winAnim.push(function(t){C._now72=t;for(var i=0;i<anims.length;i++)anims[i](t);});

  /* ===== משחק: קרן הפנס (basement_hall) ===== */
  try{variant('basement_hall','beam',function(box,g){
    head(box,'🔦 קרן הפנס','הפנס משמאל שולח קרן ימינה. לחצו על מראה כדי להפוך את כיוונה, עד ששני הנרות בלוח נדלקים.');
    var MK=['4,4','3,1','2,1','0,4','0,1','4,2'],TG=['1,2','3,4'],st={},k,cells={};
    var info=el('div','text-align:center;font-size:16px;color:#ffd9a0;margin:6px;min-height:22px',null,box);
    var grid=el('div','display:grid;grid-template-columns:repeat(5,48px);gap:3px;justify-content:center;direction:ltr;margin:8px 0',null,box);
    function trace(m){var r=2,c=-1,dx=1,dy=0,lit={},n=0;while(n++<60){c+=dx;r+=dy;if(r<0||r>4||c<0||c>4)break;var key=r+','+c;lit[key]=1;if(m[key]!==undefined){var t=dx;if(m[key]===0){dx=-dy;dy=-t;}else{dx=dy;dy=t;}}}return lit;}
    function ok(lit){return TG.every(function(t){return lit[t];});}
    function paint(){var lit=trace(st);for(var r=0;r<5;r++)for(var c=0;c<5;c++){var key=r+','+c,b=cells[key],isT=TG.indexOf(key)>=0;
      b.textContent=st[key]===0?'╱':st[key]===1?'╲':isT?(lit[key]?'🕯️':'🪔'):(c===0&&r===2?'🔦':'');
      b.style.background=st[key]!==undefined?(lit[key]?'#6a5a20':'#3a3a4a'):isT?(lit[key]?'#7a5a10':'#2a2a2a'):lit[key]?'#4a4320':'rgba(255,255,255,.06)';
      b.setAttribute('aria-label',st[key]!==undefined?'מראה':isT?'נר':'משבצת');}return lit;}
    function chk(){var lit=paint();if(ok(lit)){info.textContent='שני הנרות נדלקו!';g.later(function(){g.win('הקרן הדליקה את שני הנרות והמעבר נפתח.');},400);}}
    for(var r=0;r<5;r++)for(var c=0;c<5;c++)(function(key){var b=el('button',BTN+'width:48px;height:48px;font-size:22px;min-width:0',null,grid);cells[key]=b;
      b.onclick=function(){if(g.dead||st[key]===undefined){return;}st[key]=st[key]?0:1;C.sfx('pick');tn2(st[key]?520:420,.06,'triangle',.04);chk();};})(r+','+c);
    MK.forEach(function(m){st[m]=0;});info.textContent='מראות: '+MK.length;paint();
    var rs=el('button',BTN+'font-size:16px;padding:0 18px;margin:0 auto;display:block','↺ מההתחלה',box);rs.onclick=function(){if(g.dead)return;MK.forEach(function(m){st[m]=0;});info.textContent='מראות: '+MK.length;paint();};
    g.solve=function(){var b,m,done=0;for(b=0;b<64&&!done;b++){m={};MK.forEach(function(key,j){m[key]=(b>>j)&1;});if(ok(trace(m))){MK.forEach(function(key){st[key]=m[key];});done=1;}}
      chk();g.win('הקרן הדליקה את שני הנרות והמעבר נפתח.');};
  });}catch(e){ERR('beam',e);}

  /* ===== משחק: מאזני הכספת (b_vault) ===== */
  try{variant('b_vault','lever',function(box,g){
    head(box,'⚖️ מאזני הכספת','מקמו את כל המשקלים על הקורה, ממרחקים שונים משני צדי הציר, כך שהקורה תתיישר. משקל כבד קרוב לציר שווה למשקל קל רחוק ממנו.');
    var SL=[-3,-2,-1,1,2,3],W,sel=-1,pl;
    function sols(w){var out=[];(function rec(i,used,tq,cur){if(i===w.length){if(tq===0)out.push(cur.slice());return;}for(var s=0;s<6;s++){if(used&(1<<s))continue;cur.push(s);rec(i+1,used|(1<<s),tq+w[i]*SL[s],cur);cur.pop();}})(0,0,0,[]);return out;}
    (function pick(){var n=0;while(n++<200){var p=[1,2,3,4,5,6].sort(function(){return Math.random()-.5;}).slice(0,5).sort();var q=sols(p).length;if(q>=1&&q<=24){W=p;return;}}W=[1,2,3,4,5];})();
    pl=W.map(function(){return -1;});
    var info=el('div','text-align:center;font-size:15px;color:#ffd9a0;margin:6px;min-height:22px',null,box);
    var stage=el('div','position:relative;height:96px;direction:ltr;margin:4px 0;overflow:hidden',null,box);
    var beam=el('div','position:absolute;left:10%;right:10%;top:62px;height:8px;background:#b08a3a;border-radius:4px;transition:transform .35s;transform-origin:50% 50%',null,stage);
    el('div','position:absolute;left:50%;top:68px;margin-left:-14px;border-left:14px solid transparent;border-right:14px solid transparent;border-bottom:26px solid #6a4a1a',null,stage);
    var slots=el('div','display:grid;grid-template-columns:repeat(3,minmax(0,1fr)) 28px repeat(3,minmax(0,1fr));gap:3px;direction:ltr;margin:6px 0;justify-items:center',null,box);
    var sb=[];SL.forEach(function(s,i){if(i===3)el('div','',null,slots);var b=el('button',BTN+'width:100%;height:50px;font-size:20px;min-width:0',null,slots);sb[i]=b;b.onclick=function(){if(g.dead)return;put(i);};});
    var tray=el('div','display:flex;gap:6px;justify-content:center;direction:ltr;margin:10px 0;flex-wrap:wrap',null,box);
    var wb=W.map(function(w,i){var b=el('button',BTN+'width:52px;height:52px;font-size:20px;font-weight:bold',String(w),tray);b.onclick=function(){if(g.dead)return;pickW(i);};return b;});
    function torque(){var t=0;pl.forEach(function(s,i){if(s>=0)t+=W[i]*SL[s];});return t;}
    function paint(){var t=torque(),i;beam.style.transform='rotate('+Math.max(-14,Math.min(14,t*1.6))+'deg)';
      for(i=0;i<6;i++){var wi=pl.indexOf(i);sb[i].textContent=wi>=0?W[wi]:'·';sb[i].style.background=wi>=0?'#6a5320':'rgba(255,255,255,.08)';sb[i].setAttribute('aria-label',wi>=0?'משקל '+W[wi]:'מקום ריק');}
      wb.forEach(function(b,j){var placed=pl[j]>=0;b.style.opacity=placed?.25:1;b.style.outline=sel===j?'3px solid #ffd060':'none';});
      var n=pl.filter(function(s){return s>=0;}).length;info.textContent='מונחים: '+n+' מתוך '+W.length;}
    function pickW(i){if(pl[i]>=0){pl[i]=-1;sel=-1;}else sel=sel===i?-1:i;C.sfx('pick');paint();}
    function put(s){var wi=pl.indexOf(s);if(sel<0){if(wi>=0){pl[wi]=-1;C.sfx('pick');paint();}return;}if(wi>=0)pl[wi]=-1;pl[sel]=s;sel=-1;C.sfx('pick');tn2(200+W[pl.indexOf(s)]*40,.08,'triangle',.04);paint();chk();}
    function chk(){if(pl.every(function(s){return s>=0;})&&torque()===0){info.textContent='הקורה מאוזנת!';C.sfx('ok');g.later(function(){g.win('המאזניים התיישרו והכספת נפתחה.');},500);}}
    paint();
    g.solve=function(){var s=sols(W)[0];pl=s.slice();sel=-1;paint();g.win('המאזניים התיישרו והכספת נפתחה.');};
  });}catch(e){ERR('lever',e);}

  /* ===== חפצים ===== */
  /* basement_hall: חלון מרתף עם כוכב נופל */
  try{var a1=gp(6.6,0,21.22,PI),night=C.canvasTex(128,160,function(c,w,h){var gr=c.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#05081a');gr.addColorStop(1,'#2a1a4a');c.fillStyle=gr;c.fillRect(0,0,w,h);
      c.fillStyle='#fff';for(var i=0;i<28;i++){c.globalAlpha=.4+Math.random()*.6;c.fillRect(Math.random()*w,Math.random()*h*.75,1.6,1.6);}c.globalAlpha=1;
      c.fillStyle='#0a0614';c.beginPath();c.moveTo(0,h);c.lineTo(0,h*.84);c.lineTo(w*.3,h*.76);c.lineTo(w*.6,h*.86);c.lineTo(w,h*.78);c.lineTo(w,h);c.fill();
      c.fillStyle='#f4ecc0';c.beginPath();c.arc(w*.76,h*.2,11,0,7);c.fill();c.fillStyle='#16102e';c.beginPath();c.arc(w*.76+5,h*.2-3,10,0,7);c.fill();}),
      fr=sm(0x2a1c10,.9),st1=new T.MeshBasicMaterial({color:0xffffff});
    ad(a1,gP,new T.MeshBasicMaterial({map:night}),.62,.78,1,0,1.9,.03);
    ad(a1,gB,fr,.74,.06,.12,0,2.31,.04);ad(a1,gB,fr,.74,.06,.12,0,1.49,.04);ad(a1,gB,fr,.06,.88,.12,-.34,1.9,.04);ad(a1,gB,fr,.06,.88,.12,.34,1.9,.04);
    ad(a1,gB,fr,.03,.78,.04,0,1.9,.07);ad(a1,gB,fr,.62,.03,.04,0,1.9,.07);ad(a1,gB,sm(0x6a6a70,.8),.82,.05,.2,0,1.45,.1);
    var m1=ad(a1,gB,st1,.14,.008,.002,0,1.9,.05);m1.visible=false;var ts=[ad(a1,gS,st1,.008,.008,.004,-.15,2.1,.045),ad(a1,gS,st1,.008,.008,.004,.1,2.2,.045),ad(a1,gS,st1,.008,.008,.004,-.05,1.7,.045)];
    var mt=-9,mn=4;
    anims.push(function(t){if(!inRoom('basement_hall'))return;if(t>mn&&mt<0){mt=t;mn=t+6+Math.random()*4;}
      var u=(t-mt)/.8;if(mt>0&&u<1){m1.visible=true;m1.position.set(.2-u*.4,2.15-u*.3,.05);m1.rotation.z=-.62;m1.scale.x=.14*(1-u*.6);}else{m1.visible=false;mt=mt>0&&u>=1?-1:mt;}
      for(var i=0;i<3;i++)ts[i].scale.setScalar(.006+Math.max(0,Math.sin(t*2+i*2.1))*.006);});
    item('b72_window',6.6,1.9,21.0,.7,['חלון מרתף צר ⭐. מעבר לזכוכית שמיים בהירים, כאילו לא קרה כלום.','כוכב נופל! מי שמבקש משאלה מול חלון מרתף צריך להיות ממש אופטימי.','הירח בחוץ מציץ פנימה. הוא לא יודע שפה למטה כבר עברו שנות אור.'],function(){mn=0;mt=-9;C.sfx('pick');tn2(1200,.25,'sine',.03);tn2(900,.3,'sine',.03,.1);});
    F('obj_window','basement_hall');}catch(e){ERR('window',e);}
  /* b_laundry: כלב ישן על שטיח */
  try{var a2=gp(-11.7,0,35.4,.6),fu=sm(0xb88850,.95),fu2=sm(0x7a5230,.95),body2,zs=[],zm=[];
    ad(a2,gB,sm(0x7a2a2a,.95),.95,.015,.7,0,.01,0);ad(a2,gB,sm(0xd8b860,.9),.8,.016,.05,0,.012,.28);ad(a2,gB,sm(0xd8b860,.9),.8,.016,.05,0,.012,-.28);
    body2=ad(a2,gS,fu,.28,.14,.17,0,.15,0);ad(a2,gS,fu,.1,.09,.09,.3,.12,.03);ad(a2,gS,fu2,.05,.07,.025,.28,.2,.1);ad(a2,gS,fu2,.05,.07,.025,.3,.2,-.04);
    ad(a2,gS,sm(0x111111,.4),.02,.02,.02,.4,.13,.03);ad(a2,gS,fu2,.07,.045,.045,-.3,.08,-.1);ad(a2,gS,fu,.09,.04,.04,.2,.05,.1);ad(a2,gS,fu,.09,.04,.04,.18,.05,-.1);
    var zt=C.canvasTex(32,32,function(c,w,h){c.fillStyle='#cfe0ff';c.font='bold 26px Arial';c.textAlign='center';c.textBaseline='middle';c.fillText('Z',w/2,h/2);});
    for(var q=0;q<3;q++){var zz=new T.MeshBasicMaterial({map:zt,transparent:true,depthWrite:false});
      var zp=ad(a2,gP,zz,.07,.07,1,.38,.35,.04);zp.rotation.y=-.6;zs.push(zp);zm.push(zz);}
    var wk=0;
    anims.push(function(t){if(!inRoom('b_laundry'))return;var b=Math.sin(t*1.7)*.5+.5;body2.scale.y=.14+b*.012;body2.position.y=.15+b*.006;
      for(var i=0;i<3;i++){var u=((t*.35+i/3+(wk>t?t*.4:0))%1);zs[i].position.set(.4+u*.08,.3+u*.35,.04);zs[i].scale.setScalar(.05+u*.07);zm[i].opacity=Math.sin(u*PI)*.9;}});
    item('b72_dog',-11.7,.3,35.4,.65,['כלב ישן על שטיח 🐕. החזה עולה ויורד, ואיפשהו חולמים על עצם.','Zzz... הוא מנסה לרדוף בחלום אחרי חתול. האוזן מזיזה את זה.','הכלב פותח עין אחת, רואה שזו רק את, וחוזר לישון.'],function(){wk=(C._now72||0)+3;C.sfx('pick');tn2(300,.12,'triangle',.04);tn2(240,.15,'triangle',.04,.14);});
    F('obj_dog','b_laundry');}catch(e){ERR('dog',e);}
  /* b_vault: מכונת כתיבה על שולחנון */
  try{var a3=gp(1.4,0,32.7,PI),keys=[],car,paper,pt=0,wd3=sm(0x5a3a1a,.85),mt3=sm(0x1c1c20,.5,.5),kc=sm(0xe8e4d0,.5);
    ad(a3,gB,wd3,.7,.04,.5,0,.7,0);[[-.3,-.2],[.3,-.2],[-.3,.2],[.3,.2]].forEach(function(p){ad(a3,gC,wd3,.025,.35,.025,p[0],.35,p[1]);});
    ad(a3,gB,mt3,.42,.09,.3,0,.77,0);ad(a3,gB,mt3,.34,.1,.1,0,.84,-.11);
    for(var rw=0;rw<3;rw++)for(var cl=0;cl<6;cl++){var k=ad(a3,gC,kc,.014,.012,.014,-.15+cl*.06+rw*.01,.828+rw*.01,.05-rw*.05);k.rotation.x=rw*.1;keys.push(k);}
    car=new T.Group();car.position.set(0,.93,-.13);a3.add(car);ad(car,gC,sm(0x111111,.6),.016,.46,.016,0,0,0).rotation.z=PI/2;
    paper=ad(car,gB,sm(0xf4f0e0,.9),.28,.2,.004,0,.12,-.015);ad(car,gB,sm(0x333333,.5),.018,.1,.018,.24,.01,0);
    var tx=C.canvasTex(128,64,function(c,w,h){c.clearRect(0,0,w,h);c.fillStyle='#222';for(var i=0;i<4;i++)c.fillRect(8,12+i*11,40+((i*37)%70),2);});
    ad(car,gP,new T.MeshBasicMaterial({map:tx,transparent:true}),.26,.12,1,0,.14,-.012);
    anims.push(function(t){if(!inRoom('b_vault'))return;var u=pt>t?1-(pt-t)/2.4:2;if(u<1){var kk=Math.floor(u*18);for(var i=0;i<keys.length;i++)keys[i].position.y=(i===kk%keys.length)?.815+Math.floor(i/6)*.01:.828+Math.floor(i/6)*.01;car.position.x=.1-u*.2;paper.position.y=.12+u*.03;}else if(pt>0){for(var j=0;j<keys.length;j++)keys[j].position.y=.828+Math.floor(j/6)*.01;pt=0;}});
    item('b72_typewriter',1.4,.85,32.7,.65,['מכונת כתיבה ישנה ⌨️. בגליל דף עם שורה אחת: "היה היה, בכספת..."','קליק-קליק-דינג! המכונה כותבת לבד רק מילה אחת: "שתיקה".','דף ריק בגליל ומקש אחד תקוע. מחבר הסיפור נעלם באמצע משפט.'],function(){pt=(C._now72||0)+2.4;C.sfx('pick');for(var i=0;i<8;i++)tn2(900+(i%3)*60,.04,'square',.03,i*.18);tn2(1900,.25,'sine',.04,1.6);});
    F('obj_typewriter','b_vault');}catch(e){ERR('typewriter',e);}
  /* b_secret: כדור שלג עם חנוכייה קטנה */
  try{var a4=gp(12.9,0,34.0,-PI/2),N=26,pos=new Float32Array(N*3),vel=[],pg=new T.BufferGeometry(),sh=0;
    ad(a4,gB,sm(0x5a3a1a,.85),.5,.6,.5,0,.3,0);ad(a4,gC,sm(0x2a1a0a,.7),.12,.04,.12,0,.62,0);ad(a4,gC,sm(0xd8b030,.4,.7),.09,.02,.09,0,.665,0);
    ad(a4,gS,new T.MeshStandardMaterial({color:0xcfe8ff,transparent:true,opacity:.3,roughness:.1}),.16,.16,.16,0,.83,0);
    ad(a4,gS,sm(0xf4f4f8,.95),.11,.04,.11,0,.69,0);ad(a4,gB,sm(0xd8b030,.4,.7),.1,.012,.02,0,.715,0);
    for(var ci=0;ci<9;ci++){ad(a4,gC,sm(ci===4?0xffdd50:0xe8d8b0,.7),.004,.025,.004,-.04+ci*.01,.735,0);}
    var fl=ad(a4,gS,new T.MeshBasicMaterial({color:0xffc040}),.006,.01,.006,0,.765,0);
    for(var pi=0;pi<N;pi++){pos[pi*3]=(Math.random()-.5)*.14;pos[pi*3+1]=.7+Math.random()*.2;pos[pi*3+2]=(Math.random()-.5)*.14;vel.push(.04+Math.random()*.05);}
    pg.setAttribute('position',new T.BufferAttribute(pos,3));var pts=new T.Points(pg,new T.PointsMaterial({color:0xffffff,size:.016}));pts.frustumCulled=false;a4.add(pts);
    var lt=0;
    anims.push(function(t){if(!inRoom('b_secret'))return;var dt=Math.min(.1,t-lt);lt=t;var sw=sh>t?(sh-t)/3:0;
      for(var i=0;i<N;i++){var x=pos[i*3],z=pos[i*3+2],y=pos[i*3+1];y-=vel[i]*dt;x+=Math.sin(t*3+i)*dt*.02+sw*Math.cos(t*9+i)*dt*.3;z+=Math.cos(t*2.6+i*1.7)*dt*.02+sw*Math.sin(t*8+i)*dt*.3;y+=sw*dt*.35;
        var rr=Math.sqrt(x*x+z*z);if(rr>.13){x*=.13/rr;z*=.13/rr;}if(y<.7){y=.7+Math.random()*.25;}if(y>.94)y=.94;pos[i*3]=x;pos[i*3+1]=y;pos[i*3+2]=z;}
      pg.attributes.position.needsUpdate=true;fl.scale.y=.01+Math.sin(t*9)*.002;});
    item('b72_snowglobe',12.9,.8,34.0,.55,['כדור שלג 🔮. בפנים חנוכייה זעירה וחורף שלא נגמר.','מנערים, והשלג מסתחרר. בפנים תמיד ליל חנוכה שקט.','הכדור קטן, אבל החורף שבתוכו בנוי לשנים רבות.'],function(){sh=(C._now72||0)+3;C.sfx('pick');tn2(1400,.12,'sine',.03);tn2(1800,.15,'sine',.03,.1);tn2(1600,.2,'sine',.03,.2);});
    F('obj_snowglobe','b_secret');}catch(e){ERR('snowglobe',e);}
  }catch(e){console.error('r72_basement',e);}
});
