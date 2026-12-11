/* wing_r71_attic: ריצה 71. 2 משחקים (שביט הכוכבים attic_obs, סביבון הלחץ attic_hall) + 5 עצמים (טיל זיקוקים בגג, משקפת במצפה, מצנח צעצוע באולם, אמבט ציפורים בלול, גולם חימר בגניזה). 50/50 מול הקיים, CASTLE.r71force כופה, CASTLE.r71games[id]. */
addWing('r71_attic', function(C){
try{
var T=C.THREE,FY=7.2,PI=Math.PI;
C.feat=C.feat||[];
function reg(k,room){C.feat['attic_r71_'+k]=room;}
var G=new T.Group();G.position.set(0,FY,0);C.scene.add(G);G.visible=false;G.userData.r71=1;
var HITS=[],ANI=[];
function hit(item,x,y,z,r){var h;C.atY(FY,function(){h=C.mkHit(item,x,y,z,r);});h.visible=false;HITS.push(h);return h;}
var MC={};function M(c,r,m){var k=c+'_'+r+'_'+(m||0);return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:c,roughness:r==null?.85:r,metalness:m||0}));}
function B(c){return new T.MeshBasicMaterial({color:c});}
function mesh(g,geo,m,x,y,z,p){var o=new T.Mesh(geo,m);o.position.set(x,y,z);if(p)o.rotation.set(p[0]||0,p[1]||0,p[2]||0);g.add(o);return o;}
function grp(x,y,z,ry){var g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry||0;G.add(g);return g;}
var AC=null;
function tone(f,d,type,v,delay){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),n=AC.createGain(),t0=AC.currentTime+(delay||0);o.type=type||'sine';o.frequency.value=f;n.gain.setValueAtTime(v||.08,t0);n.gain.exponentialRampToValueAtTime(.0005,t0+d);o.connect(n);n.connect(AC.destination);o.start(t0);o.stop(t0+d+.02);}catch(e){}}
var CAM=null,spy=new T.Mesh(new T.PlaneGeometry(.01,.01),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));spy.frustumCulled=false;spy.onBeforeRender=function(r,s,cam){CAM=cam;};C.scene.add(spy);spy.position.set(0,-50,0);
C.winAnim.push(function(t){
  if(!CAM)return;var up=CAM.position.y>4.5&&CAM.position.y<15&&CAM.position.z<-34.05;
  if(G.visible!==up){G.visible=up;HITS.forEach(function(h){h.visible=up;});}
  if(up)for(var i=0;i<ANI.length;i++)ANI[i](t);
});
function now(){return performance.now();}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function head(box,title,sub){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;text-align:center;margin:4px 0',title,box);el('div','font-size:14px;opacity:.85;text-align:center;margin-bottom:8px;line-height:1.4',sub,box);return el('div','text-align:center;font-size:15px;min-height:22px;margin:6px 0',null,box);}
var BT='border-radius:12px;border:2px solid rgba(255,255,255,.25);color:#fff;cursor:pointer;touch-action:manipulation;padding:0;';
function feat(k,room){reg(k,room);C.feats=C.feats||[];C.feats.push('r71:attic-'+k);}
function game(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var f=function(box,done){if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}
    var g=last={dead:false,won:false,tm:[]};
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r71force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  f.roomId=id;f.isR24=true;f.isR71=true;f.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=f;(C.r71games=C.r71games||{})[id]=f;C.feats=C.feats||[];C.feats.push('r71:attic:'+key);reg(key,id);
}




/* משחק 1. המצפה: "שביט הכוכבים" - נחש; השביט אוסף שישה כוכבים בלוח 7x7 בלי להיתקל בקיר או בזנב */
game('attic_obs','game_comet-snake',function(box,g){
  var N=7,TARGET=6,body,dir,nd,stars,got,tmr=null,started=false,i;
  head(box,'☄️ שביט הכוכבים','השביט זז לבד. כוונו אותו בחצים כדי לאסוף שישה כוכבים. אם הוא נוגע בקיר או בזנב של עצמו, הוא מתחיל מחדש.');
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:22px;direction:rtl',null,box);
  var gr=el('div','display:grid;grid-template-columns:repeat(7,40px);gap:2px;justify-content:center;direction:ltr;margin:8px 0',null,box),cs=[];
  for(i=0;i<N*N;i++)cs.push(el('div','width:40px;height:40px;border-radius:8px;background:rgba(10,14,40,.7);display:flex;align-items:center;justify-content:center;font-size:22px',null,gr));
  var pad=el('div','display:grid;grid-template-columns:repeat(3,64px);gap:6px;justify-content:center;direction:ltr;margin:8px 0',null,box);
  function arrow(t,dx,dy,col){var b=el('button',BT+'height:52px;font-size:24px;background:#3a3a6a;grid-column:'+col,t,pad);b.onclick=function(){turn(dx,dy);};return b;}
  el('div','',null,pad);arrow('▲',0,-1,2);el('div','',null,pad);arrow('◀',-1,0,1);arrow('▼',0,1,2);arrow('▶',1,0,3);
  function put(){var q;do{q=[Math.floor(Math.random()*N),Math.floor(Math.random()*N)];}while(body.some(function(p){return p[0]===q[0]&&p[1]===q[1];}));stars=q;}
  function reset(msg){if(tmr){clearInterval(tmr);tmr=null;}started=false;body=[[3,5],[3,6]];dir=[0,-1];nd=dir;got=0;put();st.textContent=msg||('כוכבים: 0 מתוך '+TARGET+'. לחצו על חץ להתחלה.');paint();}
  function paint(){for(var k=0;k<N*N;k++){cs[k].textContent='';cs[k].style.background='rgba(10,14,40,.7)';}
    body.forEach(function(p,j){var c=cs[p[1]*N+p[0]];c.style.background=j===0?'#ffd75a':'#b98a2a';if(j===0)c.textContent='☄️';});
    cs[stars[1]*N+stars[0]].textContent='⭐';}
  function turn(dx,dy){if(g.won)return;if(dx===-dir[0]&&dy===-dir[1]&&body.length>1)return;nd=[dx,dy];if(!started){started=true;tmr=setInterval(tick,520);g.tm.push(tmr);}}
  function tick(){if(g.won||g.dead)return;dir=nd;var h=[body[0][0]+dir[0],body[0][1]+dir[1]];
    if(h[0]<0||h[1]<0||h[0]>=N||h[1]>=N||body.some(function(p,j){return j<body.length-1&&p[0]===h[0]&&p[1]===h[1];})){C.sfx('bad');reset('השביט התרסק. מתחילים מחדש.');return;}
    body.unshift(h);
    if(h[0]===stars[0]&&h[1]===stars[1]){got++;C.sfx('pick');if(got>=TARGET){paint();g.win('השביט אסף את כל הכוכבים והשאיר זנב של אור מעל הגגות.');return;}put();st.textContent='כוכבים: '+got+' מתוך '+TARGET;}else body.pop();
    paint();}
  g.solve=function(){g.win('השביט אסף את כל הכוכבים.');};
  reset();
});

/* משחק 2. האולם: "סביבון הלחץ" - מרוץ ל-30 נקודות מול עכבר; מסובבים כמה שרוצים, אבל "נ" מאפסת את הסיבוב */
game('attic_hall','game_dreidel-push',function(box,g){
  var GOAL=30,me=0,mo=0,turn=0,busy=false;
  head(box,'🪀 סביבון הלחץ','מרוץ ל-'+GOAL+' נקודות מול העכבר. בכל סיבוב מסובבים את הסביבון כמה פעמים שרוצים וצוברים את מה שיצא (2 עד 6). אם יוצא נ, כל הצבירה של הסיבוב נעלמת. לחצו "שומרים" כדי לבנק את הצבירה.');
  var sc=el('div','text-align:center;font-size:17px;color:#ffe9b0;direction:rtl;margin:6px 0',null,box);
  var st=el('div','text-align:center;font-size:15px;min-height:44px;direction:rtl;line-height:1.4',null,box);
  var row=el('div','display:flex;gap:10px;justify-content:center;margin:8px 0',null,box);
  var sp=el('button',BT+'min-width:130px;height:56px;background:#7a5a1e;font-size:18px','סובבו 🪀',row);
  var ho=el('button',BT+'min-width:130px;height:56px;background:#2e6a3e;font-size:18px','שומרים',row);
  function paint(){sc.textContent='אתם: '+me+' | העכבר 🐭: '+mo+' | בצבירה: '+turn;}
  function roll(){return 1+Math.floor(Math.random()*6);}
  function check(){if(me>=GOAL){g.win('הסביבון נפל על הצד שלכם והעכבר נסוג עם פירור. ניצחתם.');return true;}if(mo>=GOAL){st.textContent='העכבר הגיע ל-'+GOAL+' וצייץ בניצחון. מתחילים מחדש.';me=0;mo=0;turn=0;C.sfx('bad');paint();return true;}return false;}
  sp.onclick=function(){if(g.won||busy)return;var r=roll();C.sfx('pick');
    if(r===1){turn=0;st.textContent='יצא נ. הצבירה נעלמה והתור עובר לעכבר.';paint();mouse();}else{turn+=r;st.textContent='יצא '+r+'.';if(me+turn>=GOAL){me+=turn;turn=0;paint();check();return;}paint();}};
  ho.onclick=function(){if(g.won||busy||!turn)return;me+=turn;turn=0;paint();if(check())return;mouse();};
  function mouse(){busy=true;var t=0,k=0;sp.disabled=ho.disabled=true;
    (function step(){if(g.dead)return;var r=roll();k++;
      if(r===1){t=0;st.textContent='העכבר סובב ונפל על נ. הוא איבד את הצבירה.';fin();return;}
      t+=r;st.textContent='העכבר סובב ויצא '+r+'. בצבירה שלו: '+t;
      if(mo+t>=GOAL||t>=8){mo+=t;t=0;fin();return;}
      var x=setTimeout(step,800);g.tm.push(x);})();
    function fin(){var x=setTimeout(function(){busy=false;sp.disabled=ho.disabled=false;turn=0;paint();check();if(!g.won&&mo<GOAL)st.textContent+=' התור שלכם.';},900);g.tm.push(x);}}
  g.solve=function(){g.win('הסביבון ניצח.');};
  paint();
});

/* 1. הגג: מתקן זיקוקים קטן על חצובה; לחיצה משגרת טיל שמתפוצץ בניצוצות צבעוניים וצליל */
(function(){
  var g=grp(10.6,3,-49.9,-PI/2);
  var wd=M(0x6a4a2a,.9);
  mesh(g,new T.BoxGeometry(.4,.2,.4),wd,0,.1,0);
  var tb=mesh(g,new T.CylinderGeometry(.06,.07,.5,10),M(0xc0392b,.6),0,.45,0);
  mesh(g,new T.CylinderGeometry(.07,.07,.04,10),M(0xf2ead6,.7),0,.5,0);
  var rk=new T.Group();rk.position.set(0,.72,0);g.add(rk);
  mesh(rk,new T.CylinderGeometry(.035,.035,.3,8),B(0xffd75a),0,0,0);mesh(rk,new T.ConeGeometry(.035,.1,8),B(0xff5a4a),0,.2,0);
  var fl=mesh(rk,new T.ConeGeometry(.03,.14,6),B(0xff9a2a),0,-.2,0);fl.rotation.x=PI;
  rk.visible=true;
  var sm=[B(0xff4a4a),B(0x4aff6a),B(0x4ab0ff),B(0xffe24a)],sp=[],i,sg=new T.SphereGeometry(.03,5,4);
  for(i=0;i<16;i++)sp.push(mesh(g,sg,sm[i%4],0,3,0));
  var k0=0;
  C.items.a71_rocket=function(){k0=now()+3400;C.sfx('chat');C.toast('🎆 הטיל נורה למעלה ופורח לניצוצות ירוקים, אדומים וצהובים. על הקופסה כתוב: "להדליק רק אחרי שסיימתם להסתכל למעלה".');tone(300,.5,'sawtooth',.02);tone(700,.3,'sine',.03,1.1);for(var j=0;j<5;j++)tone(1200+Math.random()*1500,.08,'triangle',.02,1.2+j*.06);};
  hit("a71_rocket",10.6,3.7,-49.9,.5);
  ANI.push(function(t){var q=k0>now(),e=q?1-(k0-now())/3400:-1;var up=e>=0&&e<.32;
    rk.visible=!(e>=.32&&e<=1);rk.position.y=.72+(up?e/.32*2.4:0);fl.visible=up;
    for(var j=0;j<16;j++){var o=sp[j];if(e<.32||e>1){o.visible=false;continue;}var f=(e-.32)/.68,a=j/16*PI*2;o.visible=f<.95;
      o.position.set(Math.cos(a)*f*.9*(j%2?.7:1),3.1-f*f*.9+Math.sin(j*1.7)*.25*f,Math.sin(a)*f*.9*(j%2?.7:1));o.scale.setScalar(1-f*.7);}});
  feat('rocket','attic_roof');
})();

/* 2. המצפה: משקפת על חצובה קטנה; לחיצה מסובבת אותה לשמיים ועדשה מנצנצת */
(function(){
  var g=grp(9.3,0,-45.2,0);
  var dk=M(0x2a2e3a,.5,.4),br=M(0xb08a3a,.35,.7);
  for(var i=0;i<3;i++){var a=i/3*PI*2+.5;var l=mesh(g,new T.CylinderGeometry(.015,.015,.7,5),M(0x3a2a1a,.8),Math.cos(a)*.1,.34,Math.sin(a)*.1);l.rotation.set(Math.sin(a)*.25,0,-Math.cos(a)*.25);}
  var u=new T.Group();u.position.set(0,.75,0);g.add(u);
  for(var s=-1;s<=1;s+=2){var tb=mesh(u,new T.CylinderGeometry(.045,.055,.3,10),dk,s*.06,0,.1);tb.rotation.x=PI/2;mesh(u,new T.CylinderGeometry(.052,.052,.02,10),br,s*.06,0,.26).rotation.x=PI/2;
    var ey=mesh(u,new T.CylinderGeometry(.03,.035,.07,8),dk,s*.06,0,-.07);ey.rotation.x=PI/2;}
  mesh(u,new T.BoxGeometry(.06,.04,.12),br,0,0,.02);
  var lm=new T.MeshBasicMaterial({color:0xfff2a0,transparent:true,opacity:0}),gl=[mesh(u,new T.SphereGeometry(.03,6,4),lm,-.06,0,.28),mesh(u,new T.SphereGeometry(.03,6,4),lm,.06,0,.28)];
  var k0=0;
  C.items.a71_binoc=function(){k0=now()+2800;C.sfx('chat');C.toast('🔭 דרך המשקפת רואים ירח, שני חתולי גג ואדם שמנופף מהחלון ממול. כשמנופפים בחזרה, הוא נעלם.');tone(900,.08,'sine',.02);tone(1300,.12,'sine',.02,.9);};
  hit('a71_binoc',9.3,.8,-45.2,.45);
  ANI.push(function(t){var q=k0>now(),e=q?1-(k0-now())/2800:0;
    u.rotation.y=q?Math.sin(e*PI*2)*.9:Math.sin(t*.4)*.15;u.rotation.x=q?-Math.sin(e*PI)*.5:0;lm.opacity=q&&e>.5&&e<.7?.9:0;});
  feat('binoc','attic_obs');
})();

/* 3. האולם: דמות מצנח צעצוע תלויה מהקורה; לחיצה מפילה אותה בצניחה מתנדנדת ואז היא נמשכת בחזרה */
(function(){
  var g=grp(-1.2,0,-38.4,0);
  var dm=new T.Mesh(new T.SphereGeometry(.28,14,8,0,PI*2,0,PI/2),new T.MeshStandardMaterial({color:0xe0462e,roughness:.7,side:T.DoubleSide}));
  dm.scale.set(1,.7,1);g.add(dm);
  var u=new T.Group();g.add(u);u.add(dm);
  var wm=M(0xf2ead6,.8);
  for(var i=0;i<4;i++){var a=i/4*PI*2+.4;var st=mesh(u,new T.CylinderGeometry(.003,.003,.5,3),wm,Math.cos(a)*.14,-.22,Math.sin(a)*.14);st.rotation.set(Math.sin(a)*.3,0,-Math.cos(a)*.3);}
  mesh(u,new T.SphereGeometry(.035,8,6),M(0xf0c8a0,.7),0,-.5,0);mesh(u,new T.BoxGeometry(.06,.09,.04),M(0x2e6a3e,.8),0,-.58,0);
  mesh(g,new T.CylinderGeometry(.004,.004,.4,3),M(0x333333,.6),0,2.5,0);
  var k0=0;
  C.items.a71_parachute=function(){k0=now()+3600;C.sfx('chat');C.toast('🪂 החייל הקטן יורד בצניחה איטית ומתנדנד, והחוט מושך אותו חזרה לקורה. על המצנח תפור: "נחיתה בטוחה, בתנאי שלא מסתכלים למטה".');tone(900,.12,'sine',.03);tone(700,.15,'sine',.03,.35);tone(500,.2,'sine',.03,.8);};
  hit("a71_parachute",-1.2,1.6,-38.4,.5);
  ANI.push(function(t){var q=k0>now(),e=q?1-(k0-now())/3600:0;
    var drop=q?Math.sin(Math.min(1,e)*PI)*.55:0;
    u.position.set(Math.sin(t*(q?2.4:.8))*(q?.1:.025),2.08-drop,0);u.rotation.z=Math.sin(t*(q?2.4:.8)+1)*(q?.12:.03);u.rotation.y=t*.3;});
  feat('parachute','attic_hall');
})();

/* 4. הלול: אמבט ציפורים אבן; לחיצה מתיזה מים ומרעידה טבעות על הפני המים */
(function(){
  var g=grp(-1.6,0,-48.0,0);
  var st=M(0x9a9a92,.9);
  mesh(g,new T.CylinderGeometry(.1,.14,.5,10),st,0,.25,0);
  mesh(g,new T.CylinderGeometry(.34,.1,.14,14),st,0,.57,0);
  var wm=new T.MeshStandardMaterial({color:0x5fb0e0,roughness:.1,transparent:true,opacity:.8});
  mesh(g,new T.CylinderGeometry(.3,.3,.02,14),wm,0,.64,0);
  var rm=new T.MeshBasicMaterial({color:0xcfeeff,transparent:true,opacity:.0,depthWrite:false});
  var rg=[mesh(g,new T.RingGeometry(.1,.115,18),rm,0,.655,0),mesh(g,new T.RingGeometry(.1,.115,18),rm,0,.655,0)];rg.forEach(function(r){r.rotation.x=-PI/2;});
  var sg=new T.SphereGeometry(.015,5,4),dr=[],i;for(i=0;i<8;i++)dr.push(mesh(g,sg,new T.MeshBasicMaterial({color:0xcfeeff}),0,.7,0));
  var bd=new T.Group();bd.position.set(.18,.66,0);g.add(bd);var bm=M(0x8a6a50,.8);
  mesh(bd,new T.SphereGeometry(.05,8,6),bm,0,.05,0);mesh(bd,new T.SphereGeometry(.035,8,6),bm,.04,.1,0);mesh(bd,new T.ConeGeometry(.01,.03,4),M(0xe0a030,.6),.08,.1,0).rotation.z=-PI/2;
  var k0=0;
  C.items.a71_birdbath=function(){k0=now()+2600;C.sfx('chat');C.toast('🐦 הדרור מתיז מים לכל הכיוונים, מסתכל עליכם בזעם ושוב מתיז. מישהו חרט על השפה: "רחצה בהכנסת מטבע תבואה".');for(var j=0;j<6;j++)tone(700+Math.random()*900,.05,'triangle',.012,j*.08);};
  hit('a71_birdbath',-1.6,.7,-48.0,.45);
  ANI.push(function(t){var q=k0>now(),e=q?1-(k0-now())/2600:0;
    bd.rotation.z=q?Math.sin(t*22)*.18:Math.sin(t*.8)*.02;bd.position.y=.66+(q?Math.abs(Math.sin(t*14))*.03:0);
    for(var j=0;j<2;j++){var f=((t*(q?1.6:.35))+j*.5)%1;rg[j].scale.setScalar(.4+f*2);rm.opacity=q?.5*(1-f):.0;}
    for(j=0;j<8;j++){var d=dr[j];d.visible=q;if(q){var ff=(t*2.2+j/8)%1;d.position.set(Math.cos(j)*.4*ff,.66+Math.sin(ff*PI)*.3,Math.sin(j)*.4*ff);}}});
  feat('birdbath','attic_loft');
})();

/* 5. הגניזה: פסלון גולם מחימר על כן; לחיצה מדליקה את העיניים, האותיות על המצח זוהרות והראש מסתובב */
(function(){
  var g=grp(11.1,0,-38.2,-PI/2);
  var cl=M(0x9a7a5a,.95);
  mesh(g,new T.CylinderGeometry(.2,.24,.5,8),M(0x5a3a1e,.9),0,.25,0);
  mesh(g,new T.BoxGeometry(.2,.25,.12),cl,0,.63,0);
  mesh(g,new T.BoxGeometry(.06,.2,.06),cl,-.14,.63,0);mesh(g,new T.BoxGeometry(.06,.2,.06),cl,.14,.63,0);
  var hd=new T.Group();hd.position.set(0,.86,0);g.add(hd);
  mesh(hd,new T.BoxGeometry(.18,.18,.16),cl,0,0,0);
  var tx=C.canvasTex(64,32,function(c,w,h){c.fillStyle='#9a7a5a';c.fillRect(0,0,w,h);c.fillStyle='#fff6d8';c.font='bold 22px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('חיים',w/2,h/2);});
  mesh(hd,new T.PlaneGeometry(.14,.07),new T.MeshBasicMaterial({map:tx}),0,.055,.081);
  var em=new T.MeshBasicMaterial({color:0x331a00}),eg=new T.SphereGeometry(.018,6,4);
  mesh(hd,eg,em,-.04,-.01,.081);mesh(hd,eg,em,.04,-.01,.081);
  var k0=0;
  C.items.a71_golem=function(){k0=now()+3000;C.sfx('chat');C.toast('🗿 העיניים של הגולם נדלקות באדום, הראש מסתובב לאט והוא ממלמל בעפר. מישהו הדביק לו פתק: "נא לא לתת לו לשמור על הגניזה לבד".');tone(110,.5,'sawtooth',.03);tone(90,.6,'sawtooth',.03,.5);};
  hit('a71_golem',11.1,.75,-38.2,.45);
  ANI.push(function(t){var q=k0>now(),e=q?1-(k0-now())/3000:0;
    em.color.setHex(q?0xff3a1a:0x331a00);hd.rotation.y=q?Math.sin(e*PI*2)*.9:0;});
  feat('golem','attic_genizah');
})();
}catch(e){console.warn('r71_attic',e);}
});
