/* wing_r104_garden: ריצה 104 - הגן. משחק g_stable "פקק בחצר" (50/50, CASTLE.r104force) + 5 עצמים (g104_parasol, g104_gauge, g104_library, g104_topiary, g104_hanukkiah). */
addWing('r104_garden', function(C){
try{
var T=C.THREE,PI=Math.PI,inG=false,hits=[],gt=0;
var grp=new T.Group();grp.visible=false;C.scene.add(grp);grp.userData.r104=1;
var MC={};function M(c,r,m){var k=c+'_'+r+'_'+(m||0);return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:c,roughness:r==null?.85:r,metalness:m||0}));}
function mesh(par,geo,mat,x,y,z){var m=new T.Mesh(geo,mat);m.position.set(x,y,z);par.add(m);return m;}
var GB=new T.BoxGeometry(1,1,1),GS=new T.SphereGeometry(1,8,6),GC8=new T.CylinderGeometry(1,1,1,8),GCN=new T.ConeGeometry(1,1,8);
function Bx(par,w,h,d,mat,x,y,z){var m=mesh(par,GB,mat,x,y,z);m.scale.set(w,h,d);return m;}
function El(par,rx,ry,rz,mat,x,y,z){var m=mesh(par,GS,mat,x,y,z);m.scale.set(rx,ry,rz);return m;}
function Cy(par,rt,h,mat,x,y,z){var m=mesh(par,GC8,mat,x,y,z);m.scale.set(rt,h,rt);return m;}
function Cn(par,r,h,mat,x,y,z){var m=mesh(par,GCN,mat,x,y,z);m.scale.set(r,h,r);return m;}
function G(x,y,z,ry){var g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry||0;grp.add(g);return g;}
function hit(name,x,y,z,r){var h=C.mkHit(name,x,y,z,r);h.visible=false;hits.push(h);return h;}
var cp={x:0,z:0};function anim(x,z,f){C.winAnim.push(function(t){gt=t;if(inG&&Math.abs(cp.x-x)<10&&Math.abs(cp.z-z)<10)f(t);});}
var AC=null;
function tone(f,d,type,v,delay){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),n=AC.createGain(),t0=AC.currentTime+(delay||0);o.type=type||'sine';o.frequency.value=f;n.gain.setValueAtTime(v||.06,t0);n.gain.exponentialRampToValueAtTime(.0005,t0+d);o.connect(n);n.connect(AC.destination);o.start(t0);o.stop(t0+d+.02);}catch(e){}}
var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
trk.onBeforeRender=function(rd,sc,cam){cp.x=cam.position.x;cp.z=cam.position.z;var on=cam.position.x>12.8&&cam.position.z>-12&&cam.position.z<37;if(on!==inG){inG=on;grp.visible=on;hits.forEach(function(h){h.visible=on;});}};
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function head(box,title,sub){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;text-align:center;margin:4px 0',title,box);el('div','font-size:14px;opacity:.85;text-align:center;margin-bottom:8px;line-height:1.4',sub,box);return el('div','text-align:center;font-size:15px;min-height:22px;margin:6px 0',null,box);}
var BT='border-radius:14px;border:2px solid rgba(255,255,255,.3);color:#fff;cursor:pointer;touch-action:manipulation;padding:0;';
function F104(key,room){C.feat=C.feat||{};C.feat['garden_r104_'+key]=room;C.feats=C.feats||[];C.feats.push('r104:garden-'+key);}
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}last=g;
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r104force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  nf.roomId=id;nf.isR24=true;nf.isR104=true;C.r104games=C.r104games||{};C.r104games[id]=nf;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=nf;F104('game_'+key,id);
}


/* משחק. g_stable: "פקק בחצר" - עגלות במגרש 6x6. העגלה הצהובה צריכה לצאת ימינה בשורה השלישית. בוחרים עגלה ומזיזים אותה בכיוון שלה בלבד */
variant('g_stable','yard-jam',function(box,g){
  var LV=[[[2,0,2,1],[3,4,2,0],[3,3,2,0],[1,3,2,0],[4,1,2,1],[0,1,3,1],[5,2,3,1],[1,2,2,0]],
          [[2,0,2,1],[5,3,2,1],[4,2,3,1],[1,2,2,0],[1,4,2,1],[2,4,2,0],[2,5,2,0],[0,3,3,0]],
          [[2,0,2,1],[3,1,2,0],[0,3,3,1],[4,4,2,1],[2,4,2,0],[5,1,3,1],[1,1,2,1],[1,3,2,0]]];
  var L=LV[Math.floor(Math.random()*LV.length)],cars=L.map(function(c){return {r:c[0],c:c[1],l:c[2],h:!!c[3]};}),st=cars.map(function(c){return c.h?c.c:c.r;}),sel=-1,moves=0,CS=46;
  var cols=['#e8b020','#3a8ad0','#c0452f','#4a9a4a','#8a5ab0','#d0762a','#2a9aa0','#9a7a50'];
  head(box,'🚜 פקק בחצר','העגלות חנו בבלגן. העגלה הצהובה צריכה לצאת ימינה מהשורה השלישית. נוגעים בעגלה כדי לבחור אותה, ואז מזיזים בחצים. כל עגלה זזה רק לאורכה. נתקעתם? לחצו איפוס.');
  var info=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:22px;direction:rtl',null,box);
  var bd=el('div','position:relative;width:'+CS*6+'px;height:'+CS*6+'px;margin:8px auto;background:#5a4a30;border-radius:8px;direction:ltr;box-shadow:inset 0 0 0 3px #3a2c18',null,box);
  el('div','position:absolute;right:-8px;top:'+(CS*2+8)+'px;width:8px;height:'+(CS-16)+'px;background:#9fd88a;border-radius:3px',null,bd);
  var ds=[];cars.forEach(function(c,i){var d=el('div','position:absolute;box-sizing:border-box;border-radius:9px;border:2px solid rgba(255,255,255,.55);cursor:pointer;touch-action:manipulation;transition:left .12s,top .12s;display:flex;align-items:center;justify-content:center;font-size:20px;color:#fff;background:'+cols[i%cols.length],i?'':'🚜',bd);
    d.style.width=(c.h?c.l*CS:CS)-6+'px';d.style.height=(c.h?CS:c.l*CS)-6+'px';d.onclick=function(){if(g.won)return;sel=i;C.sfx('chat');paint();};ds.push(d);});
  var pad=el('div','display:flex;gap:10px;justify-content:center;direction:ltr;margin:6px 0',null,box);
  function pb(t){return el('button',BT+'width:64px;height:48px;font-size:22px;background:#355a3a',t,pad);}
  var bL=pb('◀'),bR=pb('▶'),bU=pb('▲'),bD=pb('▼');
  var rb=el('button',BT+'display:block;margin:4px auto;width:120px;height:44px;font-size:16px;background:#5a3a1e','איפוס',box);
  function occ(p,skip){var o={};cars.forEach(function(c,i){if(i===skip)return;for(var k=0;k<c.l;k++){var r=c.h?c.r:p[i]+k,cc=c.h?p[i]+k:c.c;o[r+','+cc]=1;}});return o;}
  function can(p,i,d){var c=cars[i],n=p[i]+d;if(n<0||n+c.l>6)return false;var cell=d<0?n:n+c.l-1;return !occ(p,i)[c.h?c.r+','+cell:cell+','+c.c];}
  function mv(d){if(g.won||sel<0)return;if(!can(st,sel,d)){C.sfx('bad');return;}st[sel]+=d;moves++;C.sfx('chat');paint();
    if(st[0]===4)g.tm.push(setTimeout(function(){g.win('העגלה הצהובה יצאה מהחצר והפקק נפתח. הסוסים צהלו בהקלה.');},500));}
  bL.onclick=function(){mv(-1);};bR.onclick=function(){mv(1);};bU.onclick=function(){mv(-1);};bD.onclick=function(){mv(1);};
  rb.onclick=function(){if(g.won)return;st=cars.map(function(c){return c.h?c.c:c.r;});moves=0;sel=-1;paint();};
  function paint(){cars.forEach(function(c,i){var d=ds[i];d.style.left=(c.h?st[i]:c.c)*CS+3+'px';d.style.top=(c.h?c.r:st[i])*CS+3+'px';d.style.outline=i===sel?'3px solid #fff':'none';});
    var h=sel<0||cars[sel].h;bL.style.display=bR.style.display=h?'':'none';bU.style.display=bD.style.display=h?'none':'';
    info.textContent='מהלכים: '+moves+(sel<0?' - בחרו עגלה':'');}
  paint();
  g.solve=function(){var q=[st.slice()],par={};par[st.join()]=1;var goal=null;
    while(q.length){var p=q.shift();if(p[0]===4){goal=p;break;}
      for(var i=0;i<cars.length;i++)for(var d=-1;d<=1;d+=2){if(!can(p,i,d))continue;var np=p.slice();np[i]+=d;var k=np.join();if(par[k])continue;par[k]=1;q.push(np);}}
    if(goal){st=goal;paint();}g.win('העגלה הצהובה יצאה מהחצר.');};
});

/* 1. g_green: שמשיה מפוספסת מעל שולחן עם קנקן תה; בלחיצה אדים עולים מהקנקן */
(function(){
  var X=17.4,Z=21.3,g=G(X,0,Z,.3),wd=M(0x8a6a44,.9),rd=M(0xc8453a,.8),wh=M(0xf2ead8,.85),k0=-9,st=[],cm=M(0xe8e0d0,.5);
  Cy(g,.38,.04,wd,0,.72,0);Cy(g,.04,.7,wd,0,.37,0);Cy(g,.22,.03,wd,0,.02,0);
  Cy(g,.02,2.0,M(0x6a4a2a,.9),0,1.0,-.25);
  var pk=new T.Group();pk.position.set(0,1.95,-.25);pk.scale.set(.8,1,.8);g.add(pk);
  Cn(pk,1.0,.34,rd,0,.02,0);Cy(pk,1.0,.03,wh,0,-.15,0);Cn(pk,.14,.1,wh,0,.22,0);
  [0,1,2,3].forEach(function(i){var w=Bx(pk,.12,.01,.96,wh,0,-.01,0);w.rotation.y=i*PI/4+PI/8;});
  El(g,.09,.08,.09,cm,.1,.81,.05);Cy(g,.025,.03,cm,.1,.89,.05);Cy(g,.01,.1,cm,.2,.82,.05).rotation.z=-.9;
  Cy(g,.045,.05,cm,-.18,.76,.1);Cy(g,.045,.05,cm,-.05,.76,-.15);
  var sm=new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.6});
  for(var i=0;i<4;i++){var s=El(g,.04,.04,.04,sm,0,-9,0);s.visible=false;st.push(s);}
  C.items.g104_parasol=function(){k0=gt;C.sfx('chat');C.toast('☂️ מהקנקן עולה אד ריחני של תה נענע. השמשיה מטילה צל פסים, ואף אחד לא מוצא את הסוכר.');tone(660,.1,'sine',.03);tone(880,.14,'sine',.03,.1);};
  hit('g104_parasol',X,.9,Z,.9);
  anim(X,Z,function(t){var u=t-k0,q=u>=0&&u<3;pk.rotation.y=Math.sin(t*.2)*.05;
    for(var i=0;i<4;i++){var p=st[i];if(!q){p.visible=false;continue;}p.visible=true;var f=((u*.5+i*.25)%1);p.position.set(.1+Math.sin(f*6+i)*.05,.95+f*.6,.05);var sc=.04+f*.07;p.scale.set(sc,sc,sc);}});
  F104('parasol','g_green');
})();

/* 2. g_orchard: מד גשם על עמוד עץ; בלחיצה טיפות נופלות והמפלס עולה ויורד */
(function(){
  var X=42.8,Z=11.6,g=G(X,0,Z,-.4),wd=M(0x7a5230,.9),k0=-9,gl=new T.MeshStandardMaterial({color:0xcfeaf5,roughness:.1,transparent:true,opacity:.35}),wt=M(0x3a8ac8,.3),dr=[];
  Bx(g,.1,1.3,.1,wd,0,.65,0);Bx(g,.22,.03,.22,wd,0,1.3,0);
  Cy(g,.07,.7,gl,0,1.68,0);var lv=Cy(g,.062,1,wt,0,1.35,0);
  for(var i=0;i<=6;i++)Bx(g,.1,.008,.01,M(0x333333,.8),0,1.38+i*.1,.075);
  Cn(g,.14,.12,M(0xb0b8c0,.5,.5),0,2.09,0).rotation.x=PI;
  for(var i=0;i<4;i++){var d=El(g,.015,.03,.015,wt,0,-9,0);d.visible=false;dr.push(d);}
  C.items.g104_gauge=function(){k0=gt;C.sfx('chat');C.toast('🌧️ מד הגשם נמלא בכמה טיפות דמיוניות ומראה "שלושה מילימטרים של אופטימיות". הפרדסן רושם ביומן.');tone(1200,.05,'sine',.03);tone(1500,.05,'sine',.03,.12);tone(1000,.06,'sine',.03,.25);};
  hit('g104_gauge',X,1.7,Z,.7);
  anim(X,Z,function(t){var u=t-k0,q=u>=0&&u<4,h=.18+(q?Math.sin(Math.min(1,u/4)*PI)*.35:0);lv.scale.set(.062,h,.062);lv.position.y=1.35+h/2;
    for(var i=0;i<4;i++){var d=dr[i];if(!q||u>2.5){d.visible=false;continue;}d.visible=true;var f=((u*1.4+i*.25)%1);d.position.set(Math.sin(i*2)*.03,2.0-f*.5,Math.cos(i*2)*.03);}});
  F104('gauge','g_orchard');
})();

/* 3. g_court: ספרייה קטנה לשכנים על עמוד, דלת זכוכית; בלחיצה נפתחת ונסגרת */
(function(){
  var X=19.3,Z=10.6,g=G(X,0,Z,0),wd=M(0x3a7a8a,.8),rf=M(0x8a3a2a,.85),k0=-9,gl=new T.MeshStandardMaterial({color:0xcfeaf5,roughness:.1,transparent:true,opacity:.3}),pg=M(0xd8c8a0,.9);
  Bx(g,.1,1.1,.1,M(0x6a4a2a,.9),0,.55,0);
  Bx(g,.6,.5,.3,wd,0,1.35,0);Bx(g,.56,.04,.26,pg,0,1.28,0);Bx(g,.56,.04,.26,pg,0,1.5,0);
  Bx(g,.38,.03,.42,rf,-.17,1.72,0).rotation.z=.5;Bx(g,.38,.03,.42,rf,.17,1.72,0).rotation.z=-.5;
  var bc=[0xc0302a,0x2a6ac0,0x3a9a4a,0xe0a030,0x8a4aa8,0xd05a2a];
  for(var i=0;i<6;i++)Bx(g,.05,.16+(i%3)*.02,.2,M(bc[i],.8),-.2+i*.075,1.37+(i%3)*.01,-.02);
  for(var i=0;i<4;i++)Bx(g,.06,.12,.2,M(bc[(i+2)%6],.8),-.15+i*.08,1.58,-.02);
  var dp=new T.Group();dp.position.set(-.27,1.35,.16);g.add(dp);Bx(dp,.5,.44,.02,gl,.27,0,0);Bx(dp,.5,.03,.02,wd,.27,.22,0);Bx(dp,.5,.03,.02,wd,.27,-.22,0);Bx(dp,.03,.44,.02,wd,0,0,0);Bx(dp,.03,.44,.02,wd,.54,0,0);
  C.items.g104_library=function(){k0=gt;C.sfx('chat');C.toast('📚 ספרייה קטנה לשכנים: "קחו ספר, השאירו ספר". הדלת נפתחת בחריקה, ובפנים ספר בישול, ספר חידות וספר על חילזונות.');tone(330,.12,'triangle',.04);tone(262,.15,'triangle',.04,.12);};
  hit('g104_library',X,1.4,Z,.7);
  anim(X,Z,function(t){var u=t-k0,q=u>=0&&u<3.5,a=q?Math.sin(Math.min(1,u/3.5)*PI)*1.6:0;dp.rotation.y=-a;});
  F104('library','g_court');
})();

/* 4. g_rose: טופיארי בצורת ברווז בעציץ; בלחיצה מתנער ועלים נושרים */
(function(){
  var X=21.7,Z=-6.3,g=G(X,0,Z,.5),k0=-9,lf=M(0x2f7a32,.9),lf2=M(0x3a8a3a,.9),lp=[],bk=M(0x111111,.5);
  Cy(g,.2,.28,M(0xb0623a,.9),0,.14,0);Cy(g,.22,.04,M(0xb0623a,.9),0,.29,0);Cy(g,.03,.3,M(0x5a3a1e,.9),0,.45,0);
  var d=new T.Group();d.position.set(0,.55,0);g.add(d);
  El(d,.3,.2,.2,lf,0,.1,0);El(d,.14,.2,.14,lf2,.23,.32,0);El(d,.12,.11,.11,lf,.3,.5,0);Cn(d,.05,.14,M(0xe0902a,.7),.44,.5,0).rotation.z=-PI/2;
  El(d,.12,.1,.1,lf2,-.3,.18,0).rotation.z=.4;
  El(d,.015,.015,.015,bk,.35,.53,.07);El(d,.015,.015,.015,bk,.35,.53,-.07);
  for(var i=0;i<5;i++){var p=El(g,.04,.012,.025,lf2,0,-9,0);p.visible=false;lp.push(p);}
  C.items.g104_topiary=function(){k0=gt;C.sfx('chat');C.toast('🦆 הברווז הגזום מתנער, ועלים קטנים מתעופפים. הגנן מבטיח שזה לא מגרגר, ושהוא לא בורח כשלא מסתכלים.');tone(520,.07,'square',.015);tone(390,.09,'square',.015,.1);};
  hit('g104_topiary',X,.9,Z,.7);
  anim(X,Z,function(t){var u=t-k0,q=u>=0&&u<2;d.rotation.z=q?Math.sin(u*14)*.1*(1-u/2):0;d.rotation.y=q?Math.sin(u*9)*.2*(1-u/2):0;
    for(var i=0;i<5;i++){var p=lp[i];if(!q){p.visible=false;continue;}p.visible=true;var f=Math.max(0,u-i*.06);p.position.set(Math.sin(i*1.9+u*3)*.3,Math.max(.03,1.0-f*.5),Math.cos(i*2.3+u*2)*.25);p.rotation.y=u*5+i;}});
  F104('topiary','g_rose');
})();

/* 5. g_veg: חנוכיית עציצים - תשעה עציצי חרס על קרש; כל לחיצה מדליקה להבה נוספת, ובתשע מתחילים מחדש */
(function(){
  var X=29.8,Z=-2.4,g=G(X,0,Z,PI/2),n=0,fl=[],fm=new T.MeshBasicMaterial({color:0xffb830}),wd=M(0x6a4a2a,.9);
  Bx(g,2.0,.08,.4,wd,0,.3,0);Bx(g,.1,.3,.3,wd,-.8,.15,0);Bx(g,.1,.3,.3,wd,.8,.15,0);
  var pm=M(0xb0623a,.9),cd=M(0xf2ead8,.8);
  for(var i=0;i<9;i++){var x=-.9+i*.225,sh=i===4,y=sh?.2:0;
    if(sh)Bx(g,.12,.2,.12,wd,x,.44,0);
    Cn(g,.085,.14,pm,x,.42+y,0).rotation.x=PI;Cy(g,.09,.02,pm,x,.5+y,0);Cy(g,.03,sh?.2:.16,cd,x,.5+y+(sh?.1:.08),0);
    var f=El(g,.025,.045,.025,fm,x,.5+y+(sh?.2:.16)+.06,0);f.visible=false;fl.push(f);}
  C.items.g104_hanukkiah=function(){n=(n+1)%10;C.sfx('chat');
    C.toast(n===0?'🕎 הנרות כבו, והעציצים מתנערים. מתחילים שוב מנר אחד.':'🕎 ביום '+n+' מדליקים: '+n+' להבות קטנות בעציצי חרס. הגנן שותל בהם בזיל, ואף נר לא צמח.');tone(440+n*40,.15,'triangle',.04);};
  g.scale.set(.75,.75,.75);hit("g104_hanukkiah",X,.7,Z,.8);
  anim(X,Z,function(t){for(var i=0;i<9;i++){var f=fl[i],on=i<n&&n>0;f.visible=on;if(on){var s=1+Math.sin(t*9+i*1.7)*.15;f.scale.set(.025*s,.045*(1+(s-1)*1.6),.025*s);}}});
  F104('hanukkiah','g_veg');
})();
}catch(e){console.warn('r104_garden',e);}
});
