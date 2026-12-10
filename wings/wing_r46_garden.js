/* wing_r46_garden: 2 משחקי חדר (g_veg סל הירקות, g_orchard מיון סלי פרי; CASTLE.r46force=true כופה) + 4 עצמים (פרפר, פינווילי, טווס, חתול). */
addWing('r46_garden', function(C){
try{
var T=C.THREE,PI=Math.PI,inG=false,hits=[],gt=0;
var grp=new T.Group();grp.visible=false;C.scene.add(grp);
function feat(id){(C.feats=C.feats||[]).push('r46:garden:'+id);}
var MC={};function M(c,r){var k=c+'_'+r;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:c,roughness:r==null?.85:r}));}
function mesh(par,geo,mat,x,y,z){var m=new T.Mesh(geo,mat);m.position.set(x,y,z);par.add(m);return m;}
var GB=new T.BoxGeometry(1,1,1),GS=new T.SphereGeometry(1,8,6),GC8=new T.CylinderGeometry(1,1,1,8),GCN=new T.ConeGeometry(1,1,8);
function Bx(par,w,h,d,mat,x,y,z){var m=mesh(par,GB,mat,x,y,z);m.scale.set(w,h,d);return m;}
function El(par,rx,ry,rz,mat,x,y,z){var m=mesh(par,GS,mat,x,y,z);m.scale.set(rx,ry,rz);return m;}
function Cy(par,rt,h,mat,x,y,z){var m=mesh(par,GC8,mat,x,y,z);m.scale.set(rt,h,rt);return m;}
function Cn(par,r,h,mat,x,y,z){var m=mesh(par,GCN,mat,x,y,z);m.scale.set(r,h,r);return m;}
function G(x,y,z,ry){var g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry||0;grp.add(g);return g;}
function hit(name,x,y,z,r){var h=C.mkHit(name,x,y,z,r);h.visible=false;hits.push(h);return h;}
function anim(f){C.winAnim.push(function(t){gt=t;if(inG)f(t);});}
var AC=null;
function tone(f,d,type,v,delay){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),n=AC.createGain(),t0=AC.currentTime+(delay||0);o.type=type||'sine';o.frequency.value=f;n.gain.setValueAtTime(v||.06,t0);n.gain.exponentialRampToValueAtTime(.0005,t0+d);o.connect(n);n.connect(AC.destination);o.start(t0);o.stop(t0+d+.02);}catch(e){}}
var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
trk.onBeforeRender=function(rd,sc,cam){var on=cam.position.x>12.8&&cam.position.z>-12&&cam.position.z<37;if(on!==inG){inG=on;grp.visible=on;hits.forEach(function(h){h.visible=on;});}};
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function head(box,title,sub){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;text-align:center;margin:4px 0',title,box);el('div','font-size:14px;opacity:.85;text-align:center;margin-bottom:8px;line-height:1.4',sub,box);return el('div','text-align:center;font-size:15px;min-height:22px;margin:6px 0',null,box);}
var BT='border-radius:14px;border:2px solid rgba(255,255,255,.3);color:#fff;cursor:pointer;touch-action:manipulation;padding:0;';
function F42(key,room){C.feat=C.feat||{};C.feat['garden_r46_'+key]=room;feat(key);}
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);});}last=g;
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);});done(why);};
    if(old&&!old.isR46&&!C.r46force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  nf.roomId=id;nf.isR46=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=nf;(C.r46games=C.r46games||{})[id]=nf;F42('game_'+key,id);
}



/* 1. g_veg: "סל הירקות" - בוחרים ירקות שמשקלם הכולל בדיוק כמו היעד */
variant('g_veg','basketsum',function(box,g){
  var em=['🥕','🍅','🥔','🌽','🥦','🧅'],i,w=[],pick=[],sol=[],tgt=0,bt=[];
  for(i=0;i<6;i++)w.push(2+Math.floor(Math.random()*8));
  for(i=0;i<6;i++){if(Math.random()<.5){sol.push(i);tgt+=w[i];}}
  if(!sol.length){sol=[0,1];tgt=w[0]+w[1];}
  head(box,'🧺 סל הירקות','בחרו ירקות כך שהמשקל הכולל בסל יהיה בדיוק כמו היעד, ואז לחצו על "שקול".');
  var inf=el('div','text-align:center;font-size:20px;color:#ffe9b0;min-height:28px',null,box);
  var wrap=el('div','display:grid;grid-template-columns:repeat(3,1fr);gap:8px;max-width:300px;margin:8px auto',null,box);
  function sum(){var s=0;pick.forEach(function(k){s+=w[k];});return s;}
  function paint(){inf.textContent='יעד: '+tgt+' ק"ג · בסל: '+sum()+' ק"ג';bt.forEach(function(b,k){var on=pick.indexOf(k)>=0;b.style.background=on?'#4a8a3a':'#6a4a2a';b.style.boxShadow=on?'0 0 12px #8f8':'none';});}
  for(i=0;i<6;i++)(function(k){var b=el('button',BT+'height:70px;font-size:22px;font-weight:bold;background:#6a4a2a',em[k]+' '+w[k],wrap);bt.push(b);
    b.onclick=function(){if(g.won)return;C.sfx('pick');var p=pick.indexOf(k);if(p>=0)pick.splice(p,1);else pick.push(k);paint();};})(i);
  var go=el('button',BT+'display:block;margin:10px auto;width:140px;height:48px;font-size:18px;font-weight:bold;background:#3a6aa0','⚖️ שקול',box);
  go.onclick=function(){if(g.won)return;if(sum()===tgt&&pick.length)g.win('המשקל מדויק! הגנן מחייך ומניח את הסל במזווה.');else{C.toast('המשקל לא מדויק: '+sum()+' מתוך '+tgt);tone(200,.2,'square',.03);}};
  paint();
  g.solve=function(){g.win('המשקל מדויק! הגנן מחייך ומניח את הסל במזווה.');};
});

/* 2. g_orchard: "מיון סלי פרי" - מחליפים שני סלים כדי לסדר מהקל לכבד */
variant('g_orchard','basketsort',function(box,g){
  var n=6,a=[],sel=-1,bt=[],i;
  for(i=1;i<=n;i++)a.push(i);
  do{for(i=n-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}}while(sorted());
  function sorted(){for(var k=1;k<n;k++)if(a[k]<a[k-1])return false;return true;}
  head(box,'🧺 מיון סלי פרי','סדרו את הסלים משמאל לימין מהקל (פחות פירות) לכבד. לחצו על שני סלים כדי להחליף ביניהם.');
  var wrap=el('div','display:flex;gap:6px;justify-content:center;margin:12px 0;direction:ltr',null,box);
  function paint(){bt.forEach(function(b,k){var s='';for(var q=0;q<a[k];q++)s+='🍎';b.textContent=a[k]+'\n'+(a[k]>3?'🍎🍎🍎+':s);b.style.background=sel===k?'#c07a20':'#6a4a2a';});}
  for(i=0;i<n;i++)(function(k){var b=el('button',BT+'width:48px;height:76px;font-size:14px;font-weight:bold;background:#6a4a2a;white-space:pre-line',null,wrap);bt.push(b);
    b.onclick=function(){if(g.won)return;C.sfx('pick');if(sel<0){sel=k;}else{var t=a[sel];a[sel]=a[k];a[k]=t;sel=-1;}paint();if(sorted())g.tm.push(setTimeout(function(){g.win('הסלים מסודרים מהקל לכבד והמסיק מברך אתכם.');},300));};})(i);
  paint();
  g.solve=function(){g.win('הסלים מסודרים מהקל לכבד והמסיק מברך אתכם.');};
});

/* 3. g_rose: פרפר מרחף מעל הערוגה */
(function(){
  var X=17.8,Z=-7.2,g=G(X,0,Z,0),wd=M(0x6a4a2a,.9),pk=M(0xd8508a,.7),wc=new T.MeshBasicMaterial({color:0xf08a20,side:T.DoubleSide}),bk=new T.MeshBasicMaterial({color:0x222222});
    var bf=new T.Group();g.add(bf);El(bf,.012,.012,.05,bk,0,0,0);
  var wl=new T.Group(),wr=new T.Group();bf.add(wl);bf.add(wr);
  var pl=new T.PlaneGeometry(.11,.08);
  mesh(wl,pl,wc,-.055,0,0);mesh(wr,pl,wc,.055,0,0);
  C.items.g46_butterfly=function(){bz=gt+3;C.sfx('chat');C.toast('🦋 פרפר כתום מרפרף מעל ערוגת הוורדים. אל תבהילו אותו!');tone(1300,.05,'sine',.015);tone(1600,.05,'sine',.015,.08);};
  var bz=0;hit('g46_butterfly',X,1.5,Z,.7);
  anim(function(t){var f=bz>t,r=f?.55:.35,s=f?2.4:1;bf.position.set(Math.cos(t*s)*r,1.55+Math.sin(t*1.7)*.12,Math.sin(t*s)*r);bf.rotation.y=-t*s;wl.rotation.y=Math.sin(t*22)*.9;wr.rotation.y=-Math.sin(t*22)*.9;});
  F42('rose-butterfly','g_rose');
})();

/* 4. g_veg: פינווילי מסתובב על מקל */
(function(){
  var X=27.6,Z=-6.0,g=G(X,0,Z,0),wd=M(0x6a4a2a,.9),cl=[0xe83a2a,0xe8c020,0x3a9ae0,0x4ac060].map(function(c){return new T.MeshBasicMaterial({color:c,side:T.DoubleSide});});
  Cy(g,.02,1.0,wd,0,.5,0);
  var rt=new T.Group();rt.position.set(0,1.05,.03);g.add(rt);
  El(rt,.03,.03,.03,wd,0,0,0);
  var tg=new T.PlaneGeometry(.12,.12);
  for(var i=0;i<4;i++){var m=mesh(rt,tg,cl[i],Math.cos(i*PI/2+.7)*.07,Math.sin(i*PI/2+.7)*.07,0);m.rotation.z=i*PI/2;m.scale.set(1,.7,1);}
  C.items.g46_pinwheel=function(){pz=gt+3;C.sfx('chat');C.toast('🎡 פינווילי צבעוני מסתובב ברוח בין ערוגות הירק.');tone(700,.05,'triangle',.02);tone(900,.05,'triangle',.02,.07);};
  var pz=0;hit('g46_pinwheel',X,1.05,Z,.5);
  anim(function(t){rt.rotation.z=-t*(pz>t?9:2.2);});
  F42('veg-pinwheel','g_veg');
})();

/* 5. g_orchard: טווס כחול; לחיצה פורשת את הזנב לרוחב ומנצנצת */
(function(){
  var X=28.6,Z=6.2,g=G(X,0,Z,-.8),bl=M(0x1c5fa8,.5),gr=M(0x1f8a5a,.6),gd=M(0xc9a227,.5),bk=M(0x111111,.6),sk=M(0x7a8a9a,.8);
  var by=new T.Group();by.position.set(0,.32,0);g.add(by);
  El(by,.2,.12,.1,bl,0,0,0);
  var nk=Cy(by,.025,.25,bl,.17,.14,0);nk.rotation.z=-.35;
  var hd=new T.Group();hd.position.set(.24,.28,0);by.add(hd);
  El(hd,.05,.04,.04,bl,0,0,0);Cn(hd,.012,.04,gd,.06,-.005,0).rotation.z=-PI/2;El(hd,.008,.008,.008,bk,.03,.015,.03);
  for(var i=-1;i<=1;i++){var cr=Cy(hd,.004,.07,sk,-.01,.07,i*.015);cr.rotation.z=i*.2;El(hd,.012,.012,.012,gr,-.01+i*.01,.105,i*.02);}
  Cy(g,.012,.2,sk,.02,.1,.05);Cy(g,.012,.2,sk,.02,.1,-.05);
  var tl=new T.Group();tl.position.set(-.18,.02,0);tl.rotation.z=.35;by.add(tl);
  var N=9,fe=[];
  for(var k=0;k<N;k++){var a=(k-(N-1)/2)*.2,pv=new T.Group();pv.rotation.x=a;tl.add(pv);El(pv,.008,.34,.075,k%2?gr:bl,0,.34,0);El(pv,.012,.05,.04,gd,.004,.62,0);El(pv,.014,.03,.025,bl,.008,.62,0);fe.push(pv);}
  var pf=0;
  C.items.g46_peacock=function(){pf=gt+5;C.sfx('chat');C.toast('🦚 הטווס פורש זנב כחול-ירוק מרהיב ומסתובב. הוא יודע שמסתכלים.');tone(700,.18,'triangle',.04);tone(900,.2,'triangle',.04,.2);};
  hit('g46_peacock',X,.4,Z,.6);
  anim(function(t){var o=pf>t,k=o?Math.min(1,(5-(pf-t))*2.5):0;if(o&&pf-t<.8)k=(pf-t)/.8;tl.scale.z=.12+.88*k;tl.rotation.z=.35-.25*k;g.rotation.y=-.8+(o?Math.sin(t*1.2)*.25:0);tl.rotation.x=o?Math.sin(t*14)*.015:0;hd.rotation.z=Math.sin(t*(o?2:3))*.12;hd.position.y=.28+Math.sin(t*3)*.01;});
  F42('orchard-peacock','g_orchard');
})();

/* 6. g_stable: חתול ישן על קש */
(function(){
  var X=40.4,Z=30.6,g=G(X,0,Z,-.6),hy=M(0xd8b848,.95),fr=M(0xe08a30,.9),wh=M(0xf4ead8,.9),pk=M(0xe8a0a0,.8);
  Bx(g,.7,.12,.5,hy,0,.06,0);
  var by=new T.Group();by.position.set(0,.2,0);g.add(by);
  El(by,.22,.12,.14,fr,0,0,0);El(by,.1,.09,.09,fr,.2,.02,.02);
  Cn(by,.025,.06,fr,.19,.11,.07);Cn(by,.025,.06,fr,.19,.11,-.03);El(by,.03,.025,.02,pk,.28,.0,.03);El(by,.1,.04,.1,wh,.05,.05,0);
  var tl=Cy(by,.025,.3,fr,-.25,0,.05);tl.rotation.z=PI/2-.3;
  C.items.g46_cat=function(){cz=gt+3;C.sfx('chat');C.toast('🐈 חתול כתום ישן על הקש ומגרגר. שששש, אל תעירו אותו.');tone(110,.4,'sine',.04);tone(120,.4,'sine',.04,.45);};
  var cz=0;hit('g46_cat',X,.3,Z,.5);
  anim(function(t){var a=cz>t,s=1+Math.sin(t*(a?7:1.6))*(a?.04:.05);by.scale.set(1,s,1);tl.rotation.x=Math.sin(t*(a?4:.8))*.25;});
  F42('stable-cat','g_stable');
})();
}catch(e){console.warn('r46_garden',e);}
});
