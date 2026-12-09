/* wing_r23_garden: 2 משחקי חדר (g_pond פרחי הלוטוס, g_veg משקל הדלעות; CASTLE.r23force=true כופה) + 4 עצמים (ספסל וספר, סולם קטיף, טבעת פטריות, כבשה). */
addWing('r23_garden', function(C){
try{
var T=C.THREE,PI=Math.PI,inG=false,hits=[],gt=0;
var grp=new T.Group();grp.visible=false;C.scene.add(grp);
function feat(id){(C.feats=C.feats||[]).push('r23:garden:'+id);}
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
function F17(key,room){C.feat=C.feat||{};C.feat['garden_r23_'+key]=room;feat(key);}
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);});}last=g;
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);});done(why);};
    if(old&&!old.isR23&&!C.r23force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  nf.roomId=id;nf.isR23=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=nf;F17('game_'+key,id);
}

/* 1. g_pond: "פרחי הלוטוס" - שלושה פרחים, כל לחיצה מקדמת את הצבע של הפרח ושל שכנו; כולם לאותו צבע */
variant('g_pond','lotus',function(box,g){
  var info=head(box,'🪷 פרחי הלוטוס','שלושה פרחים באגם. לחיצה על פרח מחליפה את צבעו ואת צבע הפרח שמשמאלו (הימני משפיע גם על האחרון). הפכו את כולם לאותו צבע.');
  var N=3,K=3,s=[0,0,0],pr=[0,0,0],mv=0,bt=[],i,cols=['#ff7aa8','#fff2a0','#8ad0ff'],ems=['🌸','🌼','💠'];
  function press(k,a){a[k]=(a[k]+1)%K;a[(k+1)%N]=(a[(k+1)%N]+1)%K;}
  do{pr=[0,0,0].map(function(){return Math.floor(Math.random()*K);});s=[0,0,0];pr.forEach(function(c,k){for(var j=0;j<c;j++)press(k,s);});}while(s[0]===s[1]&&s[1]===s[2]);
  var row=el('div','display:flex;gap:12px;justify-content:center;direction:ltr;margin:12px 0',null,box);
  function same(){return s[0]===s[1]&&s[1]===s[2];}
  function paint(){bt.forEach(function(b,k){b.textContent=ems[s[k]];b.style.background=cols[s[k]];});}
  function tap(k){if(g.won)return;press(k,s);mv++;C.sfx('pick');info.textContent='לחיצות: '+mv;paint();if(same())g.tm.push(setTimeout(function(){g.win('כל הלוטוסים פורחים באותו צבע.');},250));}
  for(i=0;i<N;i++)(function(k){var b=el('button',BT+'width:88px;height:88px;font-size:34px;color:#222',null,row);bt.push(b);b.onclick=function(){tap(k);};})(i);
  paint();
  g.solve=function(){for(var k=0;k<N;k++){var c=(K-pr[k]%K)%K;for(var j=0;j<c;j++)bt[k].click();}
    for(var q=0;q<12&&!same();q++)bt[0].click();};
});

/* 2. g_veg: "משקל הדלעות" - ארבע דלעות במשקלים נסתרים; משווים זוגות ואז לוחצים מהקלה לכבדה */
variant('g_veg','pumpkins',function(box,g){
  var info=head(box,'🎃 משקל הדלעות','ארבע דלעות במשקלים שונים. בחרו שתיים כדי לשקול אותן ולגלות איזו כבדה יותר. אחר כך לחצו על כולן לפי הסדר, מהקלה לכבדה.');
  var w=[1,2,3,4],i,j,t,cmp=0,sel=-1,order=[],bt=[],say;
  for(i=3;i>0;i--){j=Math.floor(Math.random()*(i+1));t=w[i];w[i]=w[j];w[j]=t;}
  say=el('div','text-align:center;font-size:16px;min-height:44px;margin:6px 0;color:#ffe9b0',null,box);
  var row=el('div','display:flex;gap:8px;justify-content:center;direction:ltr;margin:8px 0',null,box);
  var mode=el('button',BT+'display:block;margin:6px auto;min-height:48px;padding:0 16px;background:#6a4a1a;font-size:15px','מצב: שוקלים',box),weigh=true;
  mode.onclick=function(){if(g.won)return;weigh=!weigh;sel=-1;mode.textContent=weigh?'מצב: שוקלים':'מצב: מסדרים לפי משקל';paint();};
  function paint(){bt.forEach(function(b,k){var o=order.indexOf(k);b.textContent=(k+1)+'🎃'+(o>=0?' ✓'+(o+1):'');b.style.background=sel===k?'#a06a1a':o>=0?'#3a5a2a':'#7a4a1a';});}
  function tap(k){if(g.won)return;C.sfx('pick');
    if(weigh){if(sel<0){sel=k;paint();return;}if(sel===k){sel=-1;paint();return;}cmp++;say.textContent='שקילה '+cmp+': דלעת '+(w[sel]>w[k]?(sel+1):(k+1))+' כבדה יותר מדלעת '+(w[sel]>w[k]?(k+1):(sel+1))+'.';sel=-1;paint();return;}
    if(order.indexOf(k)>=0)return;
    if(w[k]!==order.length+1){order=[];say.textContent='הסדר שגוי. מתחילים מחדש.';C.sfx('bad');paint();return;}
    order.push(k);paint();
    if(order.length===4)g.tm.push(setTimeout(function(){g.win('הדלעות מסודרות מהקלה לכבדה. המשקל מאוזן.');},250));}
  for(i=0;i<4;i++)(function(k){var b=el('button',BT+'width:72px;height:72px;font-size:26px;background:#7a4a1a',null,row);bt.push(b);b.onclick=function(){tap(k);};})(i);
  paint();
  g.solve=function(){if(weigh)mode.click();order=[];for(var p=1;p<=4;p++)bt[w.indexOf(p)].click();};
});

/* 3. g_court: ספסל אבן עם ספר פתוח */
(function(){
  var X=22.6,Z=11.8,g=G(X,0,Z,-PI/2-.4),st=M(0x9a968c,.9),bk=M(0x7a2a2a,.8),pg=M(0xf2e8c8,.9);
  Bx(g,1.1,.08,.4,st,0,.42,0);Bx(g,.1,.4,.36,st,.45,.2,0);Bx(g,.1,.4,.36,st,-.45,.2,0);Bx(g,1.1,.35,.06,st,0,.65,-.19);
  Bx(g,.22,.03,.16,bk,-.15,.475,0);Bx(g,.2,.02,.14,pg,-.15,.495,0).rotation.z=.06;Bx(g,.2,.02,.14,pg,-.15,.495,0).rotation.z=-.06;
  C.items.g23_bench=function(){C.sfx('pick');C.toast('📖 ספר פתוח על ספסל האבן. בעמוד כתוב: "מי שיושב ליד המזרקה, שומע את הנס."');};
  hit('g23_bench',X,.5,Z,.7);
  F17('court-bench','g_court');
})();

/* 4. g_orchard: סולם קטיף נשען על עץ, דלי ליד */
(function(){
  var X=28.4,Z=12.6,g=G(X,0,Z,.5),wd=M(0x8a5a2a,.9),bl=M(0x9a9a9a,.5),ap=M(0xc82828,.7);
  Bx(g,.05,2,.05,wd,-.25,1,0).rotation.x=-.18;Bx(g,.05,2,.05,wd,.25,1,0).rotation.x=-.18;
  for(var i=0;i<6;i++){var r=Bx(g,.5,.04,.04,wd,0,.3+i*.3,-.18*(.3+i*.3-1));}
  Cy(g,.14,.24,bl,.7,.12,.3);El(g,.06,.06,.06,ap,.66,.26,.3);El(g,.06,.06,.06,ap,.74,.26,.32);
  C.items.g23_ladder=function(){C.sfx('pick');C.toast('🪜 סולם קטיף. שישה שלבים, ושמונה תפוחים שהצליחו לברוח לפני כן.');};
  hit('g23_ladder',X,1,Z,.7);
  F17('orchard-ladder','g_orchard');
})();

/* 5. g_rose: טבעת פטריות אדומות */
(function(){
  var X=15.2,Z=-1.3,g=G(X,0,Z,0),sm=M(0xf2ead8,.9),cp=M(0xd02828,.7),dt=M(0xffffff,.8);
  for(var i=0;i<7;i++){var a=i/7*PI*2,s=.7+(i%3)*.25,p=new T.Group();p.position.set(Math.cos(a)*.45,0,Math.sin(a)*.45);g.add(p);
    Cy(p,.035*s,.12*s,sm,0,.06*s,0);El(p,.09*s,.05*s,.09*s,cp,0,.13*s,0);El(p,.015*s,.008,.015*s,dt,.03*s,.17*s,0);}
  C.items.g23_mushrooms=function(){C.sfx('pick');C.toast('🍄 טבעת פטריות. אומרים שמי שנכנס לתוכה בליל הירח מקבל משאלה. אל תאכלו אותן.');};
  hit('g23_mushrooms',X,.15,Z,.6);
  F17('rose-mushrooms','g_rose');
})();

/* 6. g_stable: כבשה לבנה מכרסמת עשב, הראש עולה ויורד; לחיצה: בעעע */
(function(){
  var X=42.4,Z=17.6,g=G(X,0,Z,2.4),wl=M(0xf4f0e6,.95),fc=M(0x2a2420,.8),bk=M(0x111111,.6);
  El(g,.3,.2,.2,wl,0,.4,0);[[.15,.08],[.15,-.08],[-.15,.08],[-.15,-.08]].forEach(function(p){Cy(g,.02,.25,fc,p[0],.12,p[1]);});
  var hd=new T.Group();hd.position.set(.28,.5,0);g.add(hd);El(hd,.09,.08,.07,fc,.04,0,0);El(hd,.02,.02,.02,bk,.1,.02,.04);El(hd,.02,.02,.02,bk,.1,.02,-.04);
  var k0=0;
  C.items.g23_sheep=function(){k0=gt+1.5;C.sfx('chat');C.toast('🐑 בעעע! הכבשה מרימה ראש, מסתכלת בך ושוב חוזרת לעשב. היא לא מתרשמת מחנוכה.');tone(330,.25,'sawtooth',.02);tone(300,.25,'sawtooth',.02,.2);};
  hit('g23_sheep',X,.4,Z,.5);
  anim(function(t){var q=k0>t;hd.rotation.z=q?.1:-.5+Math.sin(t*2.2)*.25;});
  F17('stable-sheep','g_stable');
})();
}catch(e){console.warn('r23_garden',e);}
});
