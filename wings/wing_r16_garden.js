/* wing_r16_garden: ריצה 14 - הגן. 2 משחקי חדר (g_rose כדי המים, g_stable מיון הסוסים; CASTLE.r16force=true כופה) + 5 עצמים (שעון שמש, עגלת חציר, ברבור, קיפוד, ברזית). */
addWing('r16_garden', function(C){
try{
var T=C.THREE,PI=Math.PI,inG=false,hits=[],gt=0;
var grp=new T.Group();grp.visible=false;C.scene.add(grp);
function feat(id){(C.feats=C.feats||[]).push('r16:garden:'+id);}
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
function F14(key,room){C.feat=C.feat||{};C.feat['garden_r16_'+key]=room;feat(key);}
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);});}last=g;
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);});done(why);};
    if(old&&!old.isR14&&!C.r16force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  nf.roomId=id;nf.isR14=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=nf;F14('game_'+key,id);
}


/* 1. g_rose: "כדי המים" - כד 5 וכד 3 ליטרים, צריך בדיוק 4 ליטרים בכד הגדול להשקיית הוורדים */
variant('g_rose','waterjugs',function(box,g){
  var info=head(box,'🌹 כדי ההשקיה','יש כד של 5 ליטרים וכד של 3 ליטרים, בלי סימונים. השיגו בדיוק 4 ליטרים בכד הגדול כדי להשקות את הוורדים. אפשר למלא, לרוקן ולהעביר ממים מכד לכד.');
  var cap=[5,3],v=[0,0],mv=0,lab=[];
  var row=el('div','display:flex;gap:18px;justify-content:center;direction:ltr;margin:8px 0',null,box);
  for(var i=0;i<2;i++)lab.push(el('div','width:'+(i?80:110)+'px;height:60px;border-radius:12px;border:2px solid #9ac;background:#1c2a3a;color:#cfe8ff;font-size:22px;display:flex;align-items:center;justify-content:center',null,row));
  var bar=el('div','display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:6px 8px',null,box);
  function paint(){lab.forEach(function(l,k){l.textContent='💧 '+v[k]+' / '+cap[k];});}
  function done(){if(v[0]===4&&!g.won){g.tm.push(setTimeout(function(){g.win('ארבעה ליטרים בדיוק. הוורדים שותים ומסמיקים.');},250));}}
  function act(f){return function(){if(g.won)return;f();mv++;C.sfx('pick');paint();info.textContent='מהלכים: '+mv;done();};}
  function pour(a,b){var t=Math.min(v[a],cap[b]-v[b]);v[a]-=t;v[b]+=t;}
  var acts=[['מלא את הגדול',function(){v[0]=5;}],['מלא את הקטן',function(){v[1]=3;}],['רוקן את הגדול',function(){v[0]=0;}],['רוקן את הקטן',function(){v[1]=0;}],['הגדול ← לקטן',function(){pour(0,1);}],['הקטן ← לגדול',function(){pour(1,0);}]];
  var bt=acts.map(function(a){var b=el('button',BT+'height:52px;background:#2a4a6a;font-size:15px',a[0],bar);b.onclick=act(a[1]);return b;});
  paint();
  g.solve=function(){v[0]=0;v[1]=0;var seq=[1,5,1,5,2,5,1,5];seq.forEach(function(k){bt[k].click();});};
});

/* 2. g_stable: "מיון הסוסים" - חמישה סוסים בגבהים שונים בסדר מבולבל; לוחצים על שניים כדי להחליף ביניהם. מסדרים מהנמוך לגבוה */
variant('g_stable','horsesort',function(box,g){
  var info=head(box,'🐴 מיון הסוסים','חמשת הסוסים עומדים בסדר מבולבל. לחצו על שני סוסים כדי להחליף ביניהם, וסדרו אותם בשורה מהנמוך (מימין) לגבוה (משמאל).');
  var a=[1,2,3,4,5],sel=-1,mv=0,bt=[],i,j;
  do{for(i=4;i>0;i--){j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}}while(a.every(function(x,k){return x===5-k;})||a.every(function(x,k){return x===k+1;}));
  var row=el('div','display:flex;gap:6px;justify-content:center;align-items:flex-end;direction:rtl;margin:10px 0;height:130px',null,box);
  function sorted(){return a.every(function(x,k){return x===k+1;});}
  function paint(){bt.forEach(function(b,k){b.textContent='🐴';b.style.fontSize=(18+a[k]*9)+'px';b.style.height=(34+a[k]*18)+'px';b.style.background=sel===k?'#8a6a2a':'#3a2c1c';b.style.borderColor=sel===k?'#ffe9b0':'rgba(255,255,255,.3)';});}
  function tap(k){if(g.won)return;
    if(sel<0){sel=k;C.sfx('pick');paint();return;}
    if(sel===k){sel=-1;paint();return;}
    var t=a[sel];a[sel]=a[k];a[k]=t;sel=-1;mv++;C.sfx('pick');info.textContent='מהלכים: '+mv;paint();
    if(sorted())g.tm.push(setTimeout(function(){g.win('כל הסוסים עומדים בשורה מסודרת, מהפוני ועד הענק. הם מרוצים.');},250));}
  for(i=0;i<5;i++)(function(k){var b=el('button',BT+'width:56px;min-height:48px;background:#3a2c1c;padding:0 2px',null,row);bt.push(b);b.onclick=function(){tap(k);};})(i);
  paint();
  g.solve=function(){sel=-1;for(var p=0;p<5;p++){var m=a.indexOf(p+1);if(m!==p){bt[p].click();bt[m].click();}}};
});

/* 3. g_rose: שעון שמש מאבן עם צל שנע לאט; לחיצה מראה "שעה" */
(function(){
  var X=16.2,Z=-6.2,g=G(X,0,Z,0),st=M(0x9a968c,.9),br=M(0xb08a3a,.5),sh=new T.MeshBasicMaterial({color:0x000000,transparent:true,opacity:.35,depthWrite:false});
  Cy(g,.3,.5,st,0,.25,0).scale.x=.3;Cy(g,.4,.06,st,0,.53,0);Cy(g,.36,.03,br,0,.57,0);
  var gn=Bx(g,.02,.2,.2,br,0,.7,0);gn.rotation.x=-.7;
  var sd=Bx(g,.02,.004,.5,sh,0,.592,0);sd.position.z=-.25;var sp=new T.Group();sp.position.set(0,.592,0);g.add(sp);g.remove(sd);sp.add(sd);
  C.items.g16_sundial=function(){C.sfx('pick');var h=new Date().getHours();C.toast('☀️ שעון השמש מצביע על '+(h<10?'0':'')+h+':00 בערך. בחנוכה השמש שוקעת מוקדם, והצל מתעצל.');};
  hit('g16_sundial',X,.7,Z,.5);
  anim(function(t){sp.rotation.y=t*.05;});
  F14('rose-sundial','g_rose');
})();

/* 4. g_stable: עגלת חציר מעץ עם גלגלים וערימת חציר */
(function(){
  var X=29.5,Z=31.5,g=G(X,0,Z,.3),wd=M(0x7a5028,.9),hy=M(0xd8b848,.95),dk=M(0x3a2410,.9);
  Bx(g,1.3,.1,.8,wd,0,.4,0);Bx(g,1.3,.22,.04,wd,0,.55,.4);Bx(g,1.3,.22,.04,wd,0,.55,-.4);Bx(g,.04,.22,.8,wd,.65,.55,0);Bx(g,.04,.22,.8,wd,-.65,.55,0);
  El(g,.6,.3,.38,hy,0,.62,0);El(g,.3,.2,.25,hy,.2,.85,0);
  [[.45,.4],[.45,-.4],[-.45,.4],[-.45,-.4]].forEach(function(p){var w=Cy(g,.3,.05,dk,p[0],.3,p[1]);w.rotation.x=PI/2;});
  Bx(g,1,.03,.03,wd,0,.3,.4);Bx(g,1,.03,.03,wd,0,.3,-.4);Bx(g,.9,.04,.04,wd,1.1,.35,0);
  var k0=0;
  C.items.g16_haycart=function(){k0=gt+1.2;C.sfx('pick');C.toast('🌾 עגלת חציר. בין הקשיות נמצא סיכה אחת, ושום מחט. הסוסים מסרבים לעזור בחיפוש.');};
  hit('g16_haycart',X,.6,Z,.8);
  anim(function(t){var q=k0>t;g.rotation.z=q?Math.sin(t*20)*.03:0;});
  F14('stable-haycart','g_stable');
})();

/* 5. g_pond: ברבור לבן שוחה בעיגול איטי על האגם, מזיז צוואר; לחיצה: פורש כנפיים */
(function(){
  var CX=39.6,CZ=-6.4,R=1.0,g=G(CX,0,CZ,0),wh=M(0xf8f6f0,.6),or=M(0xe88820,.6),bk=M(0x1a1a1a,.6);
  var sw=new T.Group();sw.scale.setScalar(1.9);g.add(sw);
  El(sw,.22,.1,.12,wh,0,.07,0);Bx(sw,.1,.04,.08,wh,-.2,.1,0).rotation.z=.4;
  var nk=new T.Group();nk.position.set(.15,.12,0);sw.add(nk);Bx(nk,.05,.24,.05,wh,0,.12,0);var hd=El(nk,.05,.04,.04,wh,.02,.26,0);Cn(nk,.015,.07,or,.08,.26,0).rotation.z=-PI/2;El(nk,.01,.01,.01,bk,.04,.28,.03);
  var w1=Bx(sw,.2,.02,.14,wh,0,.14,.14),w2=Bx(sw,.2,.02,.14,wh,0,.14,-.14);
  var k0=0;
  C.items.g16_swan=function(){k0=gt+2;C.sfx('chat');C.toast('🦢 הברבור פורש כנפיים ומסתכל בך מלמעלה. הברווזים עושים לו מקום.');tone(500,.12,'triangle',.03);tone(430,.2,'triangle',.03,.14);};
  var h=hit('g16_swan',CX+R,.2,CZ,.45);
  anim(function(t){var a=t*.25,q=k0>t;sw.position.set(Math.cos(a)*R,0,Math.sin(a)*R*.8);sw.rotation.y=-a-PI/2;nk.rotation.z=Math.sin(t*1.3)*.15;
    w1.rotation.x=q?.7+Math.sin(t*12)*.3:0;w2.rotation.x=q?-.7-Math.sin(t*12)*.3:0;h.position.set(CX+sw.position.x,.2,CZ+sw.position.z);});
  F14('pond-swan','g_pond');
})();

/* 6. g_veg: קיפוד קטן בין הערוגות, מרחרח ומתכדר בלחיצה */
(function(){
  var X=29.7,Z=-6.6,g=G(X,0,Z,.8),br=M(0x5a4030,.95),sk=M(0xc8a880,.9),bk=M(0x111111,.6);
  var bd=new T.Group();g.add(bd);El(bd,.17,.1,.12,br,0,.1,0);El(bd,.08,.06,.07,sk,.17,.07,0);El(bd,.015,.015,.015,bk,.25,.08,.03);El(bd,.015,.015,.015,bk,.25,.08,-.03);El(bd,.012,.012,.012,bk,.26,.065,0);
  for(var i=0;i<6;i++)Cn(bd,.025,.07,br,-.1+i*.04,.2,(i%2?.04:-.04)).rotation.z=.2*(i-2.5);
  var k0=0;
  C.items.g16_hedgehog=function(){k0=gt+2.5;C.sfx('pick');C.toast('🦔 קיפוד! הוא מתכדר לכדור קוצני ומחכה שתלכי. אולי הוא מחפש כרוב.');tone(900,.05,'square',.02);};
  hit('g16_hedgehog',X,.15,Z,.4);
  anim(function(t){var q=k0>t;var s=q?.8:1;bd.scale.set(s,q?1.1:1,s);bd.position.x=q?0:Math.sin(t*1.5)*.03;bd.rotation.z=q?0:Math.sin(t*5)*.03;});
  F14('veg-hedgehog','g_veg');
})();

/* 7. g_green: ברזית מים עם טיפה שנופלת לתוך דלי */
(function(){
  var X=23.2,Z=19.6,g=G(X,0,Z,-PI/2),mt=M(0x9a9a9a,.4),bl=M(0x3a6ab0,.8),wt=new T.MeshBasicMaterial({color:0x8ac8ff,transparent:true,opacity:.8});
  Cy(g,.03,1,mt,0,.5,0);Bx(g,.03,.03,.2,mt,0,1,.1);Cy(g,.045,.04,bl,0,.97,.2);Cy(g,.14,.28,M(0x8a8a90,.5),0,.14,.3);
  var dr=El(g,.02,.03,.02,wt,0,.9,.2);var k0=0;
  C.items.g16_faucet=function(){k0=gt+3;C.sfx('pick');C.toast('💧 טיפ. טיפ. טיפ. הברזית מטפטפת מאז חנוכה הקודם.');tone(1200,.04,'sine',.04);tone(900,.06,'sine',.03,.3);};
  hit('g16_faucet',X,.6,Z+.1,.4);
  anim(function(t){var q=k0>t?3:1,p=(t*q)%1;dr.position.y=.9-p*p*.7;dr.visible=p<.9;});
  F14('green-faucet','g_green');
})();
}catch(e){console.warn('r16_garden',e);}
});
