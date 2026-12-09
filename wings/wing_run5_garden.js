/* wing_run5_garden: ריצה 5, גן וחצר. שני משחקי מיני חדשים (צפרדעים על האבנים בבריכה, ערוגות ירק בלי כפילות) ועוד ארבעה אובייקטים עם אנימציה:
   חתול על גדר, בית ציפורים, נדנדת עץ, חבית גשם. כל האנימציות רצות רק כשהשחקן בגן. */
addWing('run5_garden',function(C){
var T=C.THREE,S=C.scene,PI=Math.PI;
if(!C.feat)C.feat={};
function reg(k,room){C.feat['garden_r5_'+k]=room;(C.feats=C.feats||[]).push('run5:garden-'+k);}
function ERR(n,e){console.error('run5_garden '+n+': '+(e&&e.stack?e.stack:e));}
function inv(){C.me.inv=C.me.inv||{};return C.me.inv;}
function reward(flag,pts,msg){var iv=inv();if(!iv[flag]){iv[flag]=1;C.me.pts=(C.me.pts||0)+pts;C.saveMe();C.refreshAll();C.toast(msg+' +'+pts+' נק׳');C.sfx('ok');return true;}return false;}
var root=new T.Group();root.name='run5garden';root.visible=false;S.add(root);
var MC={};function M(hex,r,extra){var k=hex+'|'+r+'|'+(extra?1:0);if(MC[k])return MC[k];var o={color:hex,roughness:r==null?.85:r,metalness:0};if(extra)for(var q in extra)o[q]=extra[q];return MC[k]=new T.MeshStandardMaterial(o);}
var gS=new T.SphereGeometry(1,10,8),gC=new T.CylinderGeometry(1,1,1,10),gB=new T.BoxGeometry(1,1,1),gK=new T.ConeGeometry(1,1,8);
function me(g,geo,mat,x,y,z,sx,sy,sz,rx,ry,rz){var o=new T.Mesh(geo,mat);o.position.set(x,y,z);o.scale.set(sx,sy==null?sx:sy,sz==null?sx:sz);if(rx||ry||rz)o.rotation.set(rx||0,ry||0,rz||0);g.add(o);return o;}
function Gp(x,y,z,ry){var g=new T.Group();g.position.set(x,y,z);if(ry)g.rotation.y=ry;root.add(g);return g;}
var hits=[],on=false,anims=[];
function hit(item,x,y,z,r){var h=C.mkHit(item,x,y,z,r);h.visible=false;hits.push(h);return h;}
var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;S.add(trk);
trk.onBeforeRender=function(rd,sc,cam){var x=cam.position.x,z=cam.position.z,n=x>12.8&&z>-12&&z<37;if(n!==on){on=n;root.visible=n;hits.forEach(function(h){h.visible=n&&!h.userData.off;});}};
C.winAnim.push(function(t){if(!on)return;for(var i=0;i<anims.length;i++)try{anims[i](t);}catch(e){}});
function AN(f){anims.push(f);}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
var stone=M(0x8a857a,.95),stoneD=M(0x6c675d,.95),wood=M(0x6a4a2b,.9),woodL=M(0x9a7040,.9),blk=M(0x111111,.4),soil=M(0x3a2a1c,1);

/* חלון מודאלי קל למשחקי מיני. מחזיר {box,close} */
var modal=null;
function openModal(title,ins){
  if(modal)closeModal();
  var ov=el('div','position:fixed;inset:0;z-index:9000;background:rgba(10,14,10,.82);display:flex;align-items:center;justify-content:center;direction:rtl;font-family:inherit');
  var card=el('div','background:#1f2a1c;border:2px solid #7fb069;border-radius:16px;padding:14px;max-width:360px;width:92%;color:#fff;text-align:center;max-height:92vh;overflow:auto',null,ov);
  el('div','font-size:19px;font-weight:bold;color:#ffe9b0;margin-bottom:4px',title,card);
  el('div','font-size:14px;opacity:.85;line-height:1.4;margin-bottom:10px',ins,card);
  var box=el('div','',null,card);
  var cb=el('button','margin-top:12px;min-height:44px;min-width:100px;border-radius:12px;border:2px solid rgba(255,255,255,.3);background:rgba(255,255,255,.1);color:#fff;font-size:16px;cursor:pointer','סגירה',card);
  cb.onclick=closeModal;document.body.appendChild(ov);modal=ov;return box;}
function closeModal(){if(modal&&modal.parentNode)modal.parentNode.removeChild(modal);modal=null;}
var BTN='min-height:52px;min-width:52px;border-radius:12px;border:2px solid rgba(255,255,255,.3);background:rgba(255,255,255,.12);color:#fff;font-size:26px;cursor:pointer;touch-action:manipulation;';
function rnd(n){return Math.floor(Math.random()*n);}
var API=(C.r5garden=C.r5garden||{});

/* 1. g_pond: צפרדעים על אבני האגם. משחק החלפת צדדים (ירוקות ימינה, חומות שמאלה, אפשר לדלג מעל אחת) */
(function(){try{
  var G=Gp(40.6,0,-8.6,0),done=!!inv().g5_frogs,th;
  me(G,gC,wood,0,.1,0,.16,1.5,.16,0,0,PI/2);
  [-.6,-.3,0,.3,.6].forEach(function(x,i){me(G,gC,i%2?stoneD:stone,x,.2,.0,.13,.06,.13);});
  var fr=new T.Group();fr.position.set(0,.3,0);G.add(fr);
  me(fr,gS,M(0x4aa13a,.7),0,0,0,.11,.08,.13);me(fr,gS,M(0x4aa13a,.7),0,.08,.1,.07,.06,.07);me(fr,gS,M(0xf4f4e0,.6),.04,.12,.12,.02);me(fr,gS,M(0xf4f4e0,.6),-.04,.12,.12,.02);
  th=me(fr,gS,M(0xcfe58a,.6),0,.03,.16,.05,.03,.04);
  var sg=C.canvasTex(256,96,function(c,w,h){c.fillStyle='#b88a52';c.fillRect(0,0,w,h);c.strokeStyle='#5a3a1c';c.lineWidth=6;c.strokeRect(4,4,w-8,h-8);c.fillStyle='#2a1a0c';c.direction='rtl';c.textAlign='center';c.font='bold 26px Arial';c.fillText('אבני הצפרדעים',w/2,42);c.font='20px Arial';c.fillText('החליפו צדדים',w/2,74);});
  var sp=new T.Mesh(new T.PlaneGeometry(.9,.34),new T.MeshStandardMaterial({map:sg,roughness:.85}));sp.position.set(0,.95,0);G.add(sp);me(G,gC,wood,-.42,.5,0,.025,1,.025);me(G,gC,wood,.42,.5,0,.025,1,.025);
  G.updateMatrixWorld(true);var w=new T.Vector3(0,.35,0).applyMatrix4(G.matrixWorld);hit('g5_frogs',w.x,w.y,w.z,.5);
  var st=null;
  function frogs(solveMode){
    var box=openModal('🐸 צפרדעים על האבנים','שתי צפרדעים ירוקות זזות רק ימינה, שתי חומות רק שמאלה. אפשר לצעוד לאבן ריקה או לקפוץ מעל צפרדע אחת. החליפו ביניהן.');
    var row=el('div','display:flex;gap:6px;justify-content:center;direction:ltr',null,box);
    var init=[1,1,0,2,2],s=init.slice(),btns=[],msg=el('div','margin-top:10px;font-size:14px;min-height:20px;color:#ffe9b0',null,box),won=false,mv=0;
    function moves(a){var r=[],i;for(i=0;i<5;i++){if(a[i]===1){if(i+1<5&&a[i+1]===0)r.push([i,i+1]);else if(i+2<5&&a[i+1]===2&&a[i+2]===0)r.push([i,i+2]);}
      if(a[i]===2){if(i-1>=0&&a[i-1]===0)r.push([i,i-1]);else if(i-2>=0&&a[i-1]===1&&a[i-2]===0)r.push([i,i-2]);}}return r;}
    function draw(){for(var i=0;i<5;i++){btns[i].textContent=s[i]===1?'🐸':s[i]===2?'🐢':'🪷';btns[i].style.background=s[i]===1?'rgba(90,200,90,.3)':s[i]===2?'rgba(190,130,60,.35)':'rgba(255,255,255,.1)';}}
    function goal(a){return a.join('')==='22011';}
    function mvIt(f,t){s[t]=s[f];s[f]=0;mv++;C.sfx('pick');draw();
      if(goal(s)){won=true;msg.textContent='כל הצפרדעים החליפו צדדים!';done=true;reward('g5_frogs',20,'🐸 הצפרדעים החליפו צדדים!');}
      else if(!moves(s).length)msg.textContent='נתקעתם. לחצו "מההתחלה".';else msg.textContent='מהלכים: '+mv;}
    for(var i=0;i<5;i++)(function(i){var b=el('button',BTN+'flex:1;',null,row);b.onclick=function(){if(won)return;var m=moves(s).filter(function(q){return q[0]===i;})[0];if(!m){C.sfx('bad');msg.textContent='הצפרדע הזו לא יכולה לזוז כרגע.';return;}mvIt(m[0],m[1]);};btns.push(b);})(i);
    var rs=el('button',BTN+'font-size:16px;margin-top:10px;padding:0 14px','מההתחלה',box);rs.onclick=function(){s=init.slice();mv=0;won=false;msg.textContent='';draw();};
    draw();
    st={reset:function(){rs.onclick();},solve:function(){rs.onclick();var seen={},q=[[s.slice(),[]]];seen[s.join('')]=1;
      while(q.length){var cur=q.shift();if(goal(cur[0])){cur[1].forEach(function(m){mvIt(m[0],m[1]);});return true;}
        moves(cur[0]).forEach(function(m){var n=cur[0].slice();n[m[1]]=n[m[0]];n[m[0]]=0;var k=n.join('');if(!seen[k]){seen[k]=1;q.push([n,cur[1].concat([m])]);}});}return false;}};
    if(solveMode)return st.solve();}
  C.items.g5_frogs=function(){if(inv().g5_frogs&&done){C.toast('🐸 הצפרדעים כבר החליפו צדדים וקוואקו בהצלחה.');return;}frogs();};
  API.frogsSolve=function(){frogs();var ok=st.solve();closeModal();return ok&&!!inv().g5_frogs;};
  AN(function(t){var q=Math.max(0,Math.sin(t*2.2));th.scale.set(.05+q*.025,.03+q*.03,.04+q*.02);fr.position.y=.3+(Math.sin(t*.7)>.97?.05:0);});
  reg('frogstones','g_pond');
}catch(e){ERR('frogs',e);}})();

/* 2. g_veg: ערוגת ירק 3x3: בכל שורה ובכל טור שלושה ירקות שונים (חלק כבר נטועים) */
(function(){try{
  var G=Gp(33.4,0,-4.7,0),done=!!inv().g5_veg,leaf=M(0x4aa13a,.8);
  me(G,gB,wood,0,.15,0,1.5,.3,1.5);me(G,gB,soil,0,.3,0,1.36,.02,1.36);
  var cols=[M(0xe8832a,.7),M(0xd23a2a,.7),M(0x5aaa3a,.7)];
  for(var i=0;i<9;i++){var x=(i%3-1)*.45,z=(Math.floor(i/3)-1)*.45;me(G,gS,cols[i%3],x,.36,z,.1,.06,.1);me(G,gC,leaf,x,.42,z,.012,.1,.012);}
  var sg=C.canvasTex(256,96,function(c,w,h){c.fillStyle='#b88a52';c.fillRect(0,0,w,h);c.strokeStyle='#5a3a1c';c.lineWidth=6;c.strokeRect(4,4,w-8,h-8);c.fillStyle='#2a1a0c';c.direction='rtl';c.textAlign='center';c.font='bold 26px Arial';c.fillText('ערוגת שלושת הירקות',w/2,44);c.font='20px Arial';c.fillText('בלי כפילויות',w/2,74);});
  var sp=new T.Mesh(new T.PlaneGeometry(.9,.34),new T.MeshStandardMaterial({map:sg,roughness:.85}));sp.position.set(0,.85,.8);G.add(sp);me(G,gC,wood,-.42,.45,.8,.025,.9,.025);me(G,gC,wood,.42,.45,.8,.025,.9,.025);
  var worm=new T.Group();worm.position.set(.5,.38,.3);G.add(worm);for(var k=0;k<4;k++)me(worm,gS,M(0xd9a0a0,.6),k*.05,0,0,.025);
  G.updateMatrixWorld(true);var w=new T.Vector3(0,.5,0).applyMatrix4(G.matrixWorld);hit('g5_veg',w.x,w.y,w.z,.7);
  var SYM=['🥕','🍅','🥬'],sol=null;
  function mkSol(){var p=[0,1,2].sort(function(){return Math.random()-.5;}),rw=[0,1,2].sort(function(){return Math.random()-.5;}),cl=[0,1,2].sort(function(){return Math.random()-.5;});
    return rw.map(function(r){return cl.map(function(c){return p[(r+c)%3];});});}
  function veg(){
    var box=openModal('🥕 ערוגת שלושת הירקות','בכל שורה ובכל טור חייבים להיות גזר, עגבנייה וחסה, כל אחד פעם אחת. הנטועים כבר קבועים. לחצו על משבצת כדי לנטוע.');
    sol=mkSol();var g=[],fixed=[],i,msg=el('div','margin-top:10px;font-size:14px;min-height:20px;color:#ffe9b0',null,box),grid;
    for(i=0;i<9;i++){g.push(-1);fixed.push(false);}
    var order=[0,1,2,3,4,5,6,7,8].sort(function(){return Math.random()-.5;}).slice(0,4);order.forEach(function(k){g[k]=sol[Math.floor(k/3)][k%3];fixed[k]=true;});
    grid=el('div','display:grid;grid-template-columns:repeat(3,64px);gap:6px;justify-content:center;direction:ltr',null,box);var bs=[];
    function ok(){for(var r=0;r<3;r++){var a={},b={};for(var c=0;c<3;c++){var v=g[r*3+c],u=g[c*3+r];if(v<0||u<0)return false;a[v]=1;b[u]=1;}if(Object.keys(a).length<3||Object.keys(b).length<3)return false;}return true;}
    function draw(){for(var i=0;i<9;i++){bs[i].textContent=g[i]<0?'':SYM[g[i]];bs[i].style.background=fixed[i]?'rgba(120,90,50,.55)':'rgba(255,255,255,.12)';}}
    function win(){msg.textContent='הערוגה מסודרת בדיוק! התולעת מרוצה.';done=true;reward('g5_veg',20,'🥕 ערוגת הירק נשתלה נכון!');}
    for(i=0;i<9;i++)(function(i){var b=el('button',BTN+'width:64px;height:64px;font-size:30px;',null,grid);b.onclick=function(){if(done&&inv().g5_veg)return;if(fixed[i]){C.sfx('bad');msg.textContent='הירק הזה כבר נטוע מראש.';return;}g[i]=g[i]>=2?-1:g[i]+1;C.sfx('pick');draw();msg.textContent='';if(ok())win();};bs.push(b);})(i);
    draw();API._vegState={solve:function(){for(var i=0;i<9;i++)g[i]=sol[Math.floor(i/3)][i%3];draw();if(ok())win();}};}
  C.items.g5_veg=function(){if(inv().g5_veg){C.toast('🥕 הערוגה כבר נשתלה. הירקות צומחים יפה.');return;}veg();};
  API.vegSolve=function(){veg();API._vegState.solve();closeModal();return !!inv().g5_veg;};
  AN(function(t){worm.position.x=.5+Math.sin(t*.3)*.12;worm.children.forEach(function(c,i){c.position.y=Math.abs(Math.sin(t*3+i*.8))*.02;});});
  reg('veggiebed','g_veg');
}catch(e){ERR('veg',e);}})();

/* 3. g_stable: חתול על עמוד הגדר עם זנב מתנועע */
(function(){try{
  var G=Gp(40.6,0,29.4,-.4),fur=M(0xd98a3a,.9),tail,eyes=[];
  me(G,gB,wood,0,.55,0,.22,1.1,.22);me(G,gB,woodL,0,1.12,0,.3,.05,.3);
  var Q=new T.Group();Q.position.set(0,1.15,0);G.add(Q);
  me(Q,gS,fur,0,.14,0,.14,.16,.18);me(Q,gS,fur,0,.34,.1,.09,.08,.08);me(Q,gK,fur,-.05,.43,.1,.03,.07,.03);me(Q,gK,fur,.05,.43,.1,.03,.07,.03);
  eyes.push(me(Q,gS,M(0x9be05a,.4),-.035,.36,.17,.015),me(Q,gS,M(0x9be05a,.4),.035,.36,.17,.015));
  tail=me(Q,gC,fur,-.15,.12,-.1,.025,.3,.025,0,0,.9);
  var h=hit('g5_cat',40.6,1.4,29.4,.45),msg=['🐈 חתול! הוא לא מיילל, הוא מנהל משא ומתן על ארוחת ערב.','🐈 הזנב זז בקצב. זה לא סימן טוב וגם לא רע, זה סימן חתולי.','🐈 הוא עצם עיניים ופרפר: "תחזרו כשיש טונה".'],mi=0,pt=-9;
  C.items.g5_cat=function(){C.sfx('pick');C.toast(msg[mi++%msg.length]);pt=-1;};
  AN(function(t){if(pt===-1)pt=t;var u=t-pt,pur=u>=0&&u<1.5;tail.rotation.z=.9+Math.sin(t*(pur?9:1.6))*(pur?.25:.4);Q.scale.y=1+Math.sin(t*1.8)*.012;
    var bl=(Math.sin(t*.5)>.985)||pur?.1:1;eyes[0].scale.y=eyes[1].scale.y=.015*bl*60/60;});
  reg('fencecat','g_stable');
}catch(e){ERR('cat',e);}})();

/* 4. g_rose: בית ציפורים על עמוד עם ציפור שמציצה ומצייצת */
(function(){try{
  var G=Gp(14.6,0,-5.4,PI/2),bird=new T.Group(),roof=M(0x8a3a2a,.85),pt=-9,up=false;
  me(G,gC,wood,0,.9,0,.04,1.8,.04);me(G,gB,woodL,0,1.9,0,.34,.3,.3);me(G,gB,roof,-.1,2.13,0,.24,.04,.38,0,0,.5);me(G,gB,roof,.1,2.13,0,.24,.04,.38,0,0,-.5);
  me(G,gC,blk,0,1.92,.155,.05,.01,.05,PI/2);me(G,gB,wood,0,1.7,.1,.1,.02,.2);
  me(bird,gS,M(0x3a7ad0,.6),0,0,0,.05,.045,.06);me(bird,gS,M(0x3a7ad0,.6),0,.05,.04,.03);me(bird,gK,M(0xf0a020,.5),0,.05,.08,.01,.035,.01,PI/2);
  bird.position.set(0,1.78,.18);G.add(bird);
  var h=hit('g5_birdhouse',14.6,1.9,-5.4,.45),msg=['🐦 ציף! דייר חדש בבית: הוא כבר מתלונן על הרעש מהמזרקה.','🐦 הציפור הציצה, בדקה שאתם לא חתולים, והסתדרה בנוחות.','🐦 "ציוץ" פירושו: דמי השכירות הם גרגר אחד ליום.'],mi=0;
  C.items.g5_birdhouse=function(){C.sfx('pick');C.toast(msg[mi++%msg.length]);pt=-1;};
  AN(function(t){if(pt===-1)pt=t;var u=t-pt;up=u>=0&&u<2;bird.position.y=1.78+(up?Math.abs(Math.sin(u*PI/2))*.1:0)+(up?Math.sin(t*14)*.004:0);bird.rotation.y=up?Math.sin(t*6)*.4:0;});
  reg('birdhouse','g_rose');
}catch(e){ERR('birdhouse',e);}})();

/* 5. g_orchard: נדנדת חבל מעץ שאפשר לדחוף */
(function(){try{
  var G=Gp(36.5,0,10.2,0),sw=new T.Group(),amp=.15,pt=0;
  me(G,gC,M(0x5c4630,1),-.9,1.2,0,.07,2.4,.07);me(G,gC,M(0x5c4630,1),.9,1.2,0,.07,2.4,.07);me(G,gC,M(0x5c4630,1),0,2.4,0,.06,1.9,.06,0,0,PI/2);
  sw.position.set(0,2.38,0);G.add(sw);
  me(sw,gC,M(0xb8a47a,.9),-.25,-.95,0,.012,1.9,.012);me(sw,gC,M(0xb8a47a,.9),.25,-.95,0,.012,1.9,.012);me(sw,gB,woodL,0,-1.9,0,.6,.05,.22);
  var h=hit('g5_swing',36.5,.7,10.2,.5),msg=['🪢 נדנדה! אף אחד לא מסתכל... בואו, דחפו עוד קצת.','🪢 גבוה יותר! החבלים חורקים בשמחה.'],mi=0;
  C.items.g5_swing=function(){C.sfx('pick');C.toast(msg[mi++%2]);amp=.7;};
  AN(function(t){amp=Math.max(.06,amp*.995);sw.rotation.x=Math.sin(t*2.1)*amp;h.position.set(36.5,2.38-1.9*Math.cos(sw.rotation.x),10.2+1.9*Math.sin(sw.rotation.x)*(-1));});
  reg('treeswing','g_orchard');
}catch(e){ERR('swing',e);}})();

/* 6. g_green: חבית גשם עם טיפות נוטפות ומים שמתנדנדים */
(function(){try{
  var G=Gp(19.0,0,33.4,0),drops=[],ripple,dm=M(0x7fc4ff,.2,{transparent:true,opacity:.8});
  me(G,gC,M(0x7a4a28,.9),0,.45,0,.4,.9,.4);[.2,.7].forEach(function(y){me(G,gC,M(0x2a2a30,.5,{metalness:.5}),0,y,0,.415,.04,.415);});
  me(G,gC,M(0x3a7ac0,.2,{transparent:true,opacity:.85}),0,.86,0,.36,.02,.36);
  me(G,gC,M(0x7a7a80,.5),0,1.3,-.35,.02,1,.02,0,0,0);me(G,gC,M(0x7a7a80,.5),0,1.8,-.35,.04,.04,.04);
  ripple=me(G,gC,M(0xcfe8ff,.2,{transparent:true,opacity:.5}),0,.875,0,.1,.004,.1);
  for(var i=0;i<3;i++)drops.push(me(G,gS,dm,0,1.5,-.2,.02,.03,.02));
  var h=hit('g5_barrel',19.0,.7,33.4,.5),msg=['🛢️ חבית גשם מלאה. גשם של חג, חינם.','🛢️ פלופ. טיפה אחת נוספת. החבית מתרגשת.','🛢️ מישהו שכח את הכוס בפנים. עכשיו היא קישוט.'],mi=0,sp=0;
  C.items.g5_barrel=function(){C.sfx('pick');C.toast(msg[mi++%msg.length]);sp=1;};
  AN(function(t){sp=Math.max(0,sp-.016);for(var j=0;j<3;j++){var u=((t*.9+j/3)%1);drops[j].position.set(0,1.75-u*.88-sp*0,-.2+u*.2);drops[j].visible=u<.93;}
    var r=((t*.9)%1);ripple.scale.set(.1+r*.2+sp*.05,.004,.1+r*.2+sp*.05);ripple.material.opacity=.5*(1-r);});
  reg('rainbarrel','g_green');
}catch(e){ERR('barrel',e);}})();
});
