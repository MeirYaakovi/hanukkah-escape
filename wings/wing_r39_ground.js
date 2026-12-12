/* wing_r39_ground: קומת הקרקע, ריצה 39. שני משחקי חדר חדשים (50/50 מול הקיים, CASTLE.r39force כופה):
   "מילוי צמיגים" (garage) ו"טבעות הזרקורים" (studio) + 4 אביזרים (tower, archive, pool_r, exit_b). בלי אורות, גאומטריות משותפות, אנימציות רק כשקרוב. */
addWing('r39_ground',function(C){
var T=C.THREE,scene=C.scene,PI=Math.PI,MC={},A=[];
function ERR(n,e){console.error('r39_ground '+n+': '+(e&&e.stack?e.stack:e));}
function M(h,r,m){var k=h+'_'+r+'_'+m;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0}));}
var UB=new T.BoxGeometry(1,1,1),US=new T.SphereGeometry(1,10,8),UC=new T.CylinderGeometry(1,1,1,12);
function bx(g,w,h,d,m,x,y,z){var o=new T.Mesh(UB,m);o.scale.set(w,h,d);o.position.set(x,y,z);g.add(o);return o;}
function sp(g,rx,ry,rz,m,x,y,z){var o=new T.Mesh(US,m);o.scale.set(rx,ry,rz);o.position.set(x,y,z);g.add(o);return o;}
function cy(g,rt,h,m,x,y,z){var o=new T.Mesh(UC,m);o.scale.set(rt,h,rt);o.position.set(x,y,z);g.add(o);return o;}
function grp(x,y,z,ry){var o=new T.Group();o.userData.r39=1;o.position.set(x,y,z);o.rotation.y=ry||0;scene.add(o);return o;}
var AC=null;
function tone(f0,f1,dur,type,vol){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(vol||.1,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+.05);}catch(e){}}
function hit(name,x,y,z,r,fn){C.items[name]=fn;C.mkHit(name,x,y,z,r);}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function sfx(k){try{C.sfx&&C.sfx(k);}catch(e){}}
function rnd(n){return Math.floor(Math.random()*n);}
function reg(key,room){C.feat=C.feat||{};C.feats=C.feats||[];C.feat['ground_r39_'+key]=room;C.feats.push('r39:ground-'+key);}
function near(x,z,r){try{var p=C.camera||camera;return Math.abs(p.position.x-x)<r&&Math.abs(p.position.z-z)<r;}catch(e){return true;}}
var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.3);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';

/* מעטפת משותפת: משחק חדש שמתחלף 50/50 עם הקיים */
function variant(id,key,build,solveFn){
  var old=C.roomGames&&C.roomGames[id],cur=null,last=null;
  var f=function(box,done){
    if(old&&!C.r39force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;if(last){last.dead=true;last.timers.forEach(clearTimeout);last.ints.forEach(clearInterval);}
    var g={dead:false,won:false,timers:[],ints:[]};last=g;g.win=function(why){if(g.won&&g.dead)return;g.won=true;g.dead=true;done(why);};
    g.later=function(f2,ms){var t=setTimeout(function(){if(!g.dead&&box.isConnected)f2();},ms);g.timers.push(t);return t;};
    g.every=function(f2,ms){var t=setInterval(function(){if(g.dead||!box.isConnected){clearInterval(t);return;}f2();},ms);g.ints.push(t);return t;};
    box.textContent='';box.style.direction='rtl';
    build(box,done,g);
  };
  f.roomId=id;f.isR39=true;
  f.solveForTest=function(box){if(cur&&cur!==f&&cur.solveForTest){return cur.solveForTest(box);}if(last&&last.solve)last.solve(box);};
  C.roomGames[id]=f;reg('game_'+key,id);
}



/* ===== משחק 1: מילוי צמיגים (garage). משאבה לכל צמיג: +2 לו ו+1 לשכנים במעגל. מגיעים ליעד ===== */
try{variant('garage','tirepump',function(box,done,g){
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','🛞 מילוי צמיגים',box);
  el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4','ארבעה צמיגים במעגל. משאבה על צמיג מוסיפה לו 2 אטמוספרות ואטמוספרה אחת לשני שכניו. הגיעו בדיוק ללחץ היעד בכל צמיג. הוסיפו יותר מדי? אפסו.',box);
  var st=el('div','text-align:center;font-size:16px;min-height:24px;margin-bottom:6px',null,box);
  var grid=el('div','display:grid;grid-template-columns:repeat(4,70px);gap:6px;justify-content:center;direction:ltr',null,box),bs=[],cur=[0,0,0,0],tg=[0,0,0,0],pc=[0,0,0,0],mv=0,i,k;
  function add(a,k2,n){a[k2]+=2*n;a[(k2+1)%4]+=n;a[(k2+3)%4]+=n;}
  do{tg=[0,0,0,0];pc=[0,0,0,0];for(i=0;i<4;i++){pc[i]=rnd(4);add(tg,i,pc[i]);}}while(pc.reduce(function(a,b){return a+b;},0)<4);
  function paint(){for(var q=0;q<4;q++){bs[q].textContent='🛞 '+cur[q]+'/'+tg[q];bs[q].style.background=cur[q]===tg[q]?'rgba(80,200,110,.5)':cur[q]>tg[q]?'rgba(220,70,60,.5)':'rgba(255,255,255,.1)';}st.textContent='משאבות: '+mv;}
  for(k=0;k<4;k++)(function(k){var b=el('button',BTN+'height:70px;font-size:16px;font-weight:bold;line-height:1.3',null,grid);bs.push(b);b.setAttribute('aria-label','צמיג '+(k+1));
    b.onclick=function(){if(g.won||g.dead)return;add(cur,k,1);mv++;tone(300+k*60,380+k*60,.1,'sawtooth',.04);paint();
      if(cur.every(function(v,q){return v===tg[q];})){st.textContent='🎉 כל הצמיגים מלאים';sfx('ok');g.later(function(){g.win('מילאתם את הצמיגים בלחץ המדויק.');},400);}};})(k);
  var rs=el('button',BTN+'display:block;margin:8px auto 0;padding:0 18px;font-size:15px','אפס',box);
  rs.onclick=function(){if(g.won||g.dead)return;cur=[0,0,0,0];mv=0;paint();};
  paint();
  g.solve=function(){cur=[0,0,0,0];var n,q;for(q=0;q<4;q++)for(n=0;n<pc[q]&&!g.won;n++)bs[q].onclick();};
});}catch(e){ERR('tirepump',e);}

/* ===== משחק 2: טבעות הזרקורים (studio). שורה עליונה קבועה, שתי טבעות מסתובבות, סכום כל עמודה 15 ===== */
try{variant('studio','spotrings',function(box,done,g){
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','💡 טבעות הזרקורים',box);
  el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4','שלוש טבעות של שישה זרקורים. העליונה קבועה, שתי התחתונות מסתובבות בלחיצה. סובבו עד שסכום כל עמודה שווה 15.',box);
  var st=el('div','text-align:center;font-size:16px;min-height:24px;margin-bottom:6px',null,box);
  var R=[[],[],[]],o=[0,0],i,j,a,b,c,cells=[],mv=0;
  for(j=0;j<6;j++){do{a=1+rnd(9);b=1+rnd(9);c=15-a-b;}while(c<1||c>9);R[0].push(a);R[1].push(b);R[2].push(c);}
  function rot(r,d){var x=R[r];if(d>0)x.unshift(x.pop());else x.push(x.shift());o[r-1]+=d;}
  function okAll(){return R[0].every(function(v,q){return v+R[1][q]+R[2][q]===15;});}
  do{o=[0,0];var n1=rnd(6),n2=rnd(6);for(i=0;i<n1;i++)rot(1,1);for(i=0;i<n2;i++)rot(2,1);}while(okAll());
  var tb=el('div','display:grid;grid-template-columns:repeat(6,minmax(0,1fr)) 46px;gap:3px;width:100%;max-width:320px;margin:0 auto;box-sizing:border-box;direction:ltr',null,box);
  function paint(){for(var r=0;r<3;r++)for(var q=0;q<6;q++)cells[r][q].textContent=R[r][q];
    for(var q2=0;q2<6;q2++){var s=R[0][q2]+R[1][q2]+R[2][q2];for(var r2=0;r2<3;r2++)cells[r2][q2].style.background=s===15?'rgba(80,200,110,.5)':'rgba(255,200,70,.22)';}st.textContent='סיבובים: '+mv;}
  for(i=0;i<3;i++){cells.push([]);for(j=0;j<6;j++)cells[i].push(el('div','height:40px;line-height:40px;text-align:center;border-radius:8px;font-size:18px;font-weight:bold;color:#fff',null,tb));
    if(i===0)el('div','',null,tb);else (function(r){var bt=el('button',BTN+'height:40px;min-width:0;width:100%;font-size:20px','⟳',tb);bt.setAttribute('aria-label','סובב טבעת '+(r+1));
      bt.onclick=function(){if(g.won||g.dead)return;rot(r,1);mv++;tone(500+r*120,520+r*120,.08,'triangle',.05);paint();
        if(okAll()){st.textContent='🎉 כל העמודות מאוזנות';sfx('ok');g.later(function(){g.win('איזנתם את זרקורי האולפן.');},400);}};g['b'+r]=bt;})(i);}
  paint();
  g.solve=function(){var r;for(r=1;r<=2&&!g.won;r++){var n=((6-(o[r-1]%6))%6+6)%6;while(n-->0&&!g.won)g['b'+r].onclick();}};
});}catch(e){ERR('spotrings',e);}

/* 1. ארכיון: גלובוס על מעמד עץ, מסתובב לאט, לחיצה מאיצה אותו */
try{var GX=-10.3,GZ=8.3,gg=grp(GX,0,GZ,0),gsp=new T.Group(),gv=0,gcv=null;
  cy(gg,.14,.03,M(0x4a2e18,.7),0,.03,0);cy(gg,.02,.8,M(0x4a2e18,.7),0,.4,0);
  gsp.position.set(0,1.0,0);gsp.rotation.z=.4;gg.add(gsp);
  var gt=C.canvasTex?C.canvasTex(128,64,function(c,w,h){c.fillStyle='#2f78b8';c.fillRect(0,0,w,h);c.fillStyle='#4f9a4a';[[10,18,26,14],[44,28,22,18],[84,14,30,16],[100,40,18,12],[20,40,20,10]].forEach(function(r){c.fillRect(r[0],r[1],r[2],r[3]);});}):null;
  var gb=sp(gsp,.24,.24,.24,gt?new T.MeshStandardMaterial({map:gt,roughness:.5}):M(0x2f78b8,.5),0,0,0);
  var gr=new T.Mesh(new T.TorusGeometry(.27,.01,6,20),M(0xd4a017,.35,.8));gr.rotation.y=PI/2;gsp.add(gr);
  A.push(function(t){if(!near(GX,GZ,7))return;gv=Math.max(0,gv-.01);gb.rotation.y+=.004+gv*.25;});
  hit('h39_globe',GX,1.0,GZ,.6,function(){gv=1;sfx('pick');tone(300,700,.4,'sine',.04);C.toast(['🌍 גלובוס עתיק על מעמד עץ. הוא מסתובב מהר, ומדינה אחת בו כבר לא קיימת.','🌍 הגלובוס הסתובב. מישהו סימן בעיפרון נקודה ליד הארכיון: "אנחנו כאן".'][rnd(2)]);});
  reg('archive_globe','archive');}catch(e){ERR('globe',e);}

/* 2. מבוא המגדל: שעון מטוטלת צמוד לקיר המזרחי, מטוטלת מתנדנדת, לחיצה מצלצלת */
try{var KX=3.38,KZ=-5.7,kg=grp(KX,0,KZ,-PI/2),kp=new T.Group(),kt=0,wd=M(0x5a3a1e,.6);
  bx(kg,.4,1.9,.22,wd,0,.95,0);bx(kg,.3,.3,.02,M(0xf2ead2,.6),0,1.55,.115);bx(kg,.24,.9,.02,M(0x120c08,.8),0,.8,.115);
  cy(kg,.14,.02,M(0xd4a017,.35,.8),0,1.55,.12).rotation.x=PI/2;
  var kh=bx(kg,.012,.1,.01,M(0x111111,.5),0,1.58,.13);
  kp.position.set(0,1.2,.13);kg.add(kp);cy(kp,.004,.5,M(0xd4a017,.35,.8),0,-.25,0);cy(kp,.06,.015,M(0xd4a017,.35,.8),0,-.5,0).rotation.x=PI/2;
  A.push(function(t){if(!near(KX,KZ,7))return;kp.rotation.z=Math.sin(t*3.1)*(.22+kt*.3);kt=Math.max(0,kt-.01);kh.rotation.z=-t*.05;});
  hit('h39_pendulum',KX,1.2,KZ,.6,function(){kt=1;sfx('pick');for(var i=0;i<4;i++)(function(i){setTimeout(function(){tone(520,500,.5,'sine',.05);},i*500);})(i);C.toast(['🕰️ שעון מטוטלת במבוא המגדל. הוא מצלצל ארבע פעמים, והשעה שעליו אחרת. כנראה הוא הולך לפי אי אחר.','🕰️ הטיק-טק עקבי. מי שיוצא מכאן מאחר, השעון ירשום לו את זה.'][rnd(2)]);});
  reg('tower_pendulum','tower');}catch(e){ERR('pendulum',e);}

/* 3. בריכה אדומה: כדור חוף מקפץ, לחיצה מקפיצה גבוה יותר */
try{var BX=-7.6,BZ=-5.7,bgp=grp(BX,0,BZ,0),bjm=0,bsh,bball,bm2=[0xe03a3a,0xffffff,0xf2c230,0xffffff];
  var bgeo=new T.SphereGeometry(1,12,8,0,PI/2);
  bball=new T.Group();bgp.add(bball);for(var bq=0;bq<4;bq++){var bs2=new T.Mesh(bgeo,M(bm2[bq],.5));bs2.rotation.y=bq*PI/2;bs2.scale.setScalar(.2);bball.add(bs2);var bs3=new T.Mesh(bgeo,M(bm2[bq],.5));bs3.rotation.set(PI,bq*PI/2,0);bs3.scale.setScalar(.2);bball.add(bs3);}
  bsh=cy(bgp,.15,.002,M(0x000000,1),0,.01,0);bsh.material=new T.MeshBasicMaterial({color:0,transparent:true,opacity:.25});
  A.push(function(t){if(!near(BX,BZ,7))return;bjm=Math.max(0,bjm-.012);var h=Math.abs(Math.sin(t*2.2))*(.06+bjm*.5);bball.position.y=.2+h;bball.rotation.y+=.01+bjm*.1;bsh.scale.x=bsh.scale.z=.15*(1-h*.5);});
  hit('h39_beachball',BX,.3,BZ,.5,function(){bjm=1;sfx('pick');tone(250,600,.15,'sine',.05);C.toast(['🏐 כדור חוף ענק ליד הבריכה האדומה. אף אחד לא זוכר מי הביא אותו.','🏐 בום! הכדור קפץ גבוה. הוא לא מבין מה אתם רוצים ממנו.'][rnd(2)]);});
  reg('pool_r_beachball','pool_r');}catch(e){ERR('beachball',e);}

/* 4. יציאת הכחולים: פעמוני רוח תלויים מהתקרה, מתנדנדים, לחיצה מצלצלת */
try{var WX=8.3,WZ=-0.4,wg=grp(WX,0,WZ,0),wct=0,wtb=[],wm=M(0xc0c8d0,.3,.8);
  cy(wg,.14,.02,M(0x6a4a2a,.6),0,3.1,0);cy(wg,.01,.3,wm,0,2.95,0);
  [[-.08,.5],[.08,.4],[0,.6],[-.04,.35],[.05,.45]].forEach(function(p,i){var a=i*1.256,tb=cy(wg,.012,p[1],wm,Math.cos(a)*.08,2.7-p[1]/2+.05,Math.sin(a)*.08);tb.userData.ph=i;wtb.push(tb);});
  cy(wg,.05,.01,M(0x6a4a2a,.6),0,2.45,0);
  A.push(function(t){if(!near(WX,WZ,7))return;wct=Math.max(0,wct-.008);for(var i=0;i<5;i++){var o=wtb[i];o.rotation.z=Math.sin(t*1.4+o.userData.ph)*(.04+wct*.2);o.rotation.x=Math.cos(t*1.1+o.userData.ph)*(.04+wct*.2);}});
  hit('h39_windchime',WX,2.8,WZ,.7,function(){wct=1;sfx('pick');for(var i=0;i<5;i++)(function(i){setTimeout(function(){tone(1200+i*180,1180+i*180,.5,'sine',.04);},i*120);})(i);C.toast(['🎐 פעמוני רוח תלויים מתקרת היציאה. הם מצלצלים גם כשאין רוח, כנראה מישהו מקנא.','🎐 צלצול נעים. הצלצול הזה לא מסגיר שום תשובה.'][rnd(2)]);});
  reg('exit_b_windchime','exit_b');}catch(e){ERR('windchime',e);}
if(A.length)C.winAnim.push(function(t){for(var i=0;i<A.length;i++)A[i](t);});
});
