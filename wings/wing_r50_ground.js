/* wing_r50_ground: קומת הקרקע, ריצה 50. שני משחקי חדר חדשים (50/50 מול הקיים, CASTLE.r50force כופה, CASTLE.r50games[id]):
   "אבן נייר ומספריים מול הינשוף" (hall), "מראות האור" (tower) + 4 אביזרים: עש (hall), מאוורר (garage), לוויתן (pool_b), סליל סרט (studio). בלי אורות. */

addWing('r50_ground',function(C){
var T=C.THREE,scene=C.scene,PI=Math.PI,MC={},A=[];
function ERR(n,e){console.error('r50_ground '+n+': '+(e&&e.stack?e.stack:e));}
function M(h,r,m){var k=h+'_'+r+'_'+m;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0}));}
var UB=new T.BoxGeometry(1,1,1),US=new T.SphereGeometry(1,10,8),UC=new T.CylinderGeometry(1,1,1,12);
function bx(g,w,h,d,m,x,y,z){var o=new T.Mesh(UB,m);o.scale.set(w,h,d);o.position.set(x,y,z);g.add(o);return o;}
function sp(g,rx,ry,rz,m,x,y,z){var o=new T.Mesh(US,m);o.scale.set(rx,ry,rz);o.position.set(x,y,z);g.add(o);return o;}
function cy(g,rt,h,m,x,y,z){var o=new T.Mesh(UC,m);o.scale.set(rt,h,rt);o.position.set(x,y,z);g.add(o);return o;}
function grp(x,y,z,ry){var o=new T.Group();o.userData.r50=1;o.userData.keep=true;o.position.set(x,y,z);o.rotation.y=ry||0;scene.add(o);return o;}
var AC=null;
function tone(f0,f1,dur,type,vol){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(vol||.1,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+.05);}catch(e){}}
function hit(name,x,y,z,r,fn){C.items[name]=fn;C.mkHit(name,x,y,z,r);}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function sfx(k){try{C.sfx&&C.sfx(k);}catch(e){}}
function rnd(n){return Math.floor(Math.random()*n);}
function reg(key,room){C.feat=C.feat||{};C.feats=C.feats||[];C.feat['ground_r50_'+key]=room;C.feats.push('r50:ground-'+key);}
function near(x,z,r){try{var p=C.camera||camera;return Math.abs(p.position.x-x)<r&&Math.abs(p.position.z-z)<r;}catch(e){return true;}}
var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.3);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';

/* מעטפת משותפת: משחק חדש שמתחלף 50/50 עם הקיים */
function variant(id,key,build,solveFn){
  var old=C.roomGames&&C.roomGames[id],cur=null,last=null;
  var f=function(box,done){
    if(old&&!C.r50force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;if(last){last.dead=true;last.timers.forEach(clearTimeout);last.ints.forEach(clearInterval);}
    var g={dead:false,won:false,timers:[],ints:[]};last=g;g.win=function(why){if(g.won&&g.dead)return;g.won=true;g.dead=true;done(why);};
    g.later=function(f2,ms){var t=setTimeout(function(){if(!g.dead&&box.isConnected)f2();},ms);g.timers.push(t);return t;};
    g.every=function(f2,ms){var t=setInterval(function(){if(g.dead||!box.isConnected){clearInterval(t);return;}f2();},ms);g.ints.push(t);return t;};
    box.textContent='';box.style.direction='rtl';
    build(box,done,g);
  };
  f.roomId=id;f.isR50=true;
  f.solveForTest=function(box){if(cur&&cur!==f&&cur.solveForTest){return cur.solveForTest(box);}if(last&&last.solve)last.solve(box);};
  C.roomGames[id]=f;C.r50games=C.r50games||{};C.r50games[id]=f;reg('game_'+key,id);
}






/* ===== משחק 1: אבן נייר ומספריים מול הינשוף (hall). הינשוף בוחר את מה שמנצח את המהלך הקודם שלכם ===== */
try{variant('hall','owlrps',function(box,done,g){
  var EM=['✊','✋','✌️'],NM=['אבן','נייר','מספריים'],NEED=3;
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','🦉 אבן נייר ומספריים',box);
  el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4','נצחו את הינשוף 3 פעמים ברציפות. תיקו או הפסד מאפסים. הינשוף חכם, והוא זוכר מה שיחקתם.',box);
  var st=el('div','text-align:center;font-size:17px;min-height:26px;margin-bottom:4px',null,box);
  var row=el('div','text-align:center;font-size:40px;min-height:52px;margin-bottom:4px;direction:ltr',null,box);
  var hist=el('div','text-align:center;font-size:13px;opacity:.75;min-height:20px;margin-bottom:6px;direction:ltr',null,box);
  var bar=el('div','display:flex;gap:10px;justify-content:center;margin:6px 0',null,box);
  var streak=0,prev=-1,owl=rnd(3),log=[],btns=[];
  function pick(m){
    if(g.won||g.dead)return;
    var o=owl,res=m===o?0:((m===(o+1)%3)?1:-1);
    row.textContent=EM[m]+'  ⚔️  '+EM[o]+'🦉';
    log.push(EM[m]+(res>0?'✔':res<0?'✘':'＝'));if(log.length>6)log.shift();hist.textContent=log.join('  ');
    if(res>0){streak++;st.textContent='🎯 ניצחון! רצף '+streak+' מתוך '+NEED;tone(520+streak*120,700+streak*120,.12,'triangle',.05);}
    else if(res<0){streak=0;st.textContent='🦉 הינשוף ניצח ('+NM[o]+'). הרצף התאפס.';tone(200,120,.2,'sawtooth',.04);}
    else{streak=0;st.textContent='תיקו. הרצף התאפס.';tone(300,300,.1,'square',.03);}
    prev=m;owl=(prev+1)%3;
    if(streak>=NEED&&!g.won){sfx('ok');st.textContent='🎉 ניצחתם שלוש פעמים ברציפות';g.later(function(){g.win('ניצחתם את הינשוף באבן נייר ומספריים בסלון.');},500);}
  }
  for(var i=0;i<3;i++)(function(m){var b=el('button',BTN+'width:76px;height:64px;font-size:32px',EM[m],bar);b.setAttribute('aria-label',NM[m]);b.onclick=function(){pick(m);};btns.push(b);})(i);
  st.textContent='בחרו מהלך';
  g.solve=function(){var n=0;while(!g.won&&n++<20)btns[(owl+1)%3].onclick();};
});}catch(e){ERR('owlrps',e);}

/* ===== משחק 2: מראות האור (tower). מסובבים מראות כך שהקרן תגיע לנר שמימין ===== */
try{variant('tower','mirrors',function(box,done,g){
  var N=5,CS=44;
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','🔦 מראות האור',box);
  el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4','לחצו על משבצת כדי להציב מראה ╱ או ╲ או להסיר אותה. כוונו את הקרן מהפנס אל הנר.',box);
  var st=el('div','text-align:center;font-size:16px;min-height:24px;margin-bottom:6px',null,box);
  function refl(d,m){/* d: 0 מזרח, 1 דרום, 2 מערב, 3 צפון; m: 1 '/', 2 '\\' */
    if(m===1)return [3,2,1,0][d];return [1,0,3,2][d];}
  var DR=[0,1,0,-1],DC=[1,0,-1,0];
  function trace(cur,r0){var r=r0,c=0,d=0,lit={},n=0;
    while(r>=0&&r<N&&c>=0&&c<N&&n++<80){lit[r*N+c]=1;var m=cur[r*N+c];if(m)d=refl(d,m);r+=DR[d];c+=DC[d];}
    return {lit:lit,exitRow:(c>=N&&d===0)?r:-1};}
  var sol,r0,r2,tries=0;
  while(true){tries++;
    var c1=1+rnd(2),c2=c1+1+rnd(4-c1),r1;r0=rnd(N);r1=rnd(N);r2=rnd(N);
    if(r1===r0||r2===r1||r2===r0)continue;
    sol=[];for(var q=0;q<N*N;q++)sol.push(0);
    sol[r0*N+c1]=r1>r0?2:1;sol[r1*N+c1]=r1>r0?2:1;
    sol[r1*N+c2]=r2>r1?2:1;sol[r2*N+c2]=r2>r1?2:1;
    var t=trace(sol,r0);if(t.exitRow===r2)break;
    if(tries>400){/* גיבוי קבוע */r0=0;r2=3;sol=[];for(q=0;q<N*N;q++)sol.push(0);sol[0*N+1]=2;sol[2*N+1]=2;sol[2*N+3]=2;sol[3*N+3]=2;break;}
  }
  var cur=[];for(var k0=0;k0<N*N;k0++)cur.push(0);
  /* מראות מסיחות בתאים מחוץ לנתיב */
  var onp=trace(sol,r0).lit,nd=0,guard=0;
  while(nd<3&&guard++<60){var cc=rnd(N*N);if(!onp[cc]&&!cur[cc]){cur[cc]=1+rnd(2);nd++;}}
  var wrap=el('div','display:grid;grid-template-columns:30px repeat('+N+','+CS+'px) 30px;gap:3px;justify-content:center;direction:ltr;margin:0 auto',null,box);
  var cells=[];
  for(var r=0;r<N;r++){
    el('div','display:flex;align-items:center;justify-content:center;font-size:20px',r===r0?'🔦':'',wrap);
    for(var c=0;c<N;c++)(function(k){var b=el('button',BTN+'width:'+CS+'px;height:'+CS+'px;min-width:'+CS+'px;min-height:'+CS+'px;font-size:26px;font-weight:bold;line-height:1;color:#fff',null,wrap);b.setAttribute('aria-label','משבצת '+(k+1));cells.push(b);
      b.onclick=function(){if(g.won||g.dead)return;cur[k]=(cur[k]+1)%3;tone(300+cur[k]*90,330+cur[k]*90,.05,'triangle',.04);paint();};})(r*N+c);
    el('div','display:flex;align-items:center;justify-content:center;font-size:20px',r===r2?'🕯️':'',wrap);
  }
  function paint(){var t=trace(cur,r0);
    for(var k=0;k<N*N;k++){cells[k].textContent=cur[k]===1?'╱':cur[k]===2?'╲':'';cells[k].style.background=t.lit[k]?'rgba(255,214,90,.42)':'rgba(255,255,255,.1)';}
    if(t.exitRow===r2&&!g.won){st.textContent='🕯️ הנר נדלק';sfx('ok');g.later(function(){g.win('כיוונתם את קרן האור אל הנר במבוא המגדל.');},450);}else if(!g.won)st.textContent='';}
  paint();
  g.solve=function(){for(var k=0;k<N*N&&!g.won;k++){var n=0;while(cur[k]!==sol[k]&&n++<3)cells[k].onclick();}
    /* מראות מסיחות שנשארו אינן חוסמות אך לוודא */
    for(k=0;k<N*N&&!g.won;k++){n=0;while(cur[k]!==sol[k]&&n++<3)cells[k].onclick();}};
});}catch(e){ERR('mirrors',e);}

/* ===== אביזרים ===== */
/* 1. סלון: מנורת עמידה עם עש שמסתובב סביב האור */
try{var LX=2.7,LZ=-1.8,lg=grp(LX,0,LZ,0),mw1,mw2,mg=new T.Group(),lt=0;
  cy(lg,.16,.05,M(0x3a2a1a,.7),0,.025,0);cy(lg,.025,1.5,M(0x8a6a3a,.4,.6),0,.78,0);
  var shade=cy(lg,.2,.3,new T.MeshStandardMaterial({color:0xffe2a0,emissive:0xffb04a,emissiveIntensity:.8,roughness:.8}),0,1.62,0);
  mg.position.set(0,1.62,0);lg.add(mg);
  var mm=M(0x6b5a48,.9);bx(mg,.04,.02,.1,mm,0,0,0);
  mw1=bx(mg,.1,.01,.06,M(0x9a8870,.9),-.06,.01,0);mw2=bx(mg,.1,.01,.06,M(0x9a8870,.9),.06,.01,0);
  A.push(function(t){if(!near(LX,LZ,6))return;var sp=lt>0?7:1.1;lt=Math.max(0,lt-.016);var a=t*sp;
    mg.position.set(Math.cos(a)*.34,1.62+Math.sin(a*1.7)*.18+.05,Math.sin(a)*.34);mg.rotation.y=-a;
    var f=Math.sin(t*28)*.8;mw1.rotation.z=f;mw2.rotation.z=-f;});
  hit('h50_moth',LX,1.4,LZ,.6,function(){lt=2.2;sfx('pick');tone(900,1400,.15,'sine',.03);C.toast(['🦋 עש קטן מסתובב סביב המנורה. הוא נבהל וחזר מיד.','🦋 העש בטוח שהמנורה היא הירח. לא נעים לו להתבדות.'][rnd(2)]);});
  reg('hall_moth','hall');}catch(e){ERR('moth',e);}

/* 2. מוסך: מאוורר עמוד שמסתובב ומסובב את הראש */
try{var FX=9.6,FZ=6.1,fg=grp(FX,0,FZ,.7),fh=new T.Group(),fb=new T.Group(),fon=1,fm=M(0x2f3a44,.5,.4);
  cy(fg,.2,.05,fm,0,.025,0);cy(fg,.025,1.0,M(0x9aa0a8,.3,.8),0,.55,0);
  fh.position.set(0,1.1,0);fg.add(fh);sp(fh,.09,.09,.12,fm,0,0,0);
  fb.position.set(0,0,.1);fh.add(fb);
  var bm=M(0xbfd8e8,.5,.1);for(var bi=0;bi<3;bi++){var bl=new T.Group();bl.rotation.z=bi*PI*2/3;bx(bl,.07,.17,.012,bm,0,.1,0);fb.add(bl);}
  cy(fb,.02,.02,M(0xdddddd,.3,.7),0,0,.01).rotation.x=PI/2;
  var ring=new T.Mesh(new T.TorusGeometry(.2,.008,5,20),M(0x888e96,.3,.8));ring.position.set(0,0,.1);fh.add(ring);
  A.push(function(t){if(!near(FX,FZ,7))return;if(fon)fb.rotation.z-=.5;fh.rotation.y=fon?Math.sin(t*.6)*.6:fh.rotation.y;});
  hit('h50_fan',FX,.95,FZ,.6,function(){fon=fon?0:1;sfx('pick');tone(fon?260:180,fon?420:100,.25,'sawtooth',.03);C.toast(fon?'💨 המאוורר חזר לעבוד. הניירות בשולחן עפו.':'💨 המאוורר כבוי. סוף סוף שקט, אבל חם.');});
  reg('garage_fan','garage');}catch(e){ERR('fan',e);}

/* 3. מרפסת בריכה כחולה: לוויתן מתנפח שנושם */
try{var WX=7.1,WZ=-10.3,wg=grp(WX,.26,WZ,.3),wt=0,wbody;wg.scale.set(.75,.75,.75);
  var wm=M(0x3a8fd0,.4),wb=M(0xf2f6fa,.5);
  wbody=new T.Group();wg.add(wbody);
  sp(wbody,.55,.28,.3,wm,0,.34,0);sp(wbody,.5,.2,.26,wb,0,.26,.03);
  sp(wbody,.18,.12,.1,wm,-.62,.42,0).rotation.z=.5;bx(wbody,.02,.02,.02,wm,0,0,0);
  var tail=sp(wbody,.12,.04,.2,wm,-.78,.52,0);tail.rotation.z=.6;
  sp(wbody,.035,.035,.035,M(0x111111,.3),.38,.42,.2);sp(wbody,.035,.035,.035,M(0x111111,.3),.38,.42,-.2);
  sp(wbody,.07,.03,.09,wm,.05,.28,.3).rotation.x=.6;sp(wbody,.07,.03,.09,wm,.05,.28,-.3).rotation.x=-.6;
  A.push(function(t){if(!near(WX,WZ,7))return;var s=1+Math.sin(t*1.6)*.04;wt=Math.max(0,wt-.016);var sq=wt>0?Math.sin(wt*20)*.12*wt:0;wbody.scale.set(s-sq,s+sq,s);wbody.position.y=Math.sin(t*1.6)*.012;});
  hit('h50_whale',WX,.4,WZ,.6,function(){wt=1;sfx('pick');tone(500,900,.2,'sine',.05);C.toast(['🐋 לוויתן מתנפח. לחצתם עליו והוא חרק: אין כאן מי שיציל אותו.','🐋 הלוויתן נושם לאט. לפחות הוא רגוע.'][rnd(2)]);});
  reg('poolb_whale','pool_b');}catch(e){ERR('whale',e);}

/* 4. חדר ההפקה: סליל סרט על מעמד שמסתובב עם סרט נמתח */
try{var RX=-1.4,RZ=9.2,rg=grp(RX,0,RZ,0),rl=new T.Group(),rl2=new T.Group(),ron=1;
  cy(rg,.18,.04,M(0x222222,.7),0,.02,0);cy(rg,.03,1.2,M(0x555a60,.3,.8),0,.62,0);
  var rm=M(0x2a2a2e,.4,.5),rf=M(0x5a3a1a,.5);
  rl.position.set(-.18,1.3,.05);rl2.position.set(.18,1.3,.05);rg.add(rl);rg.add(rl2);
  [rl,rl2].forEach(function(R){cy(R,.15,.03,rm,0,0,0).rotation.x=PI/2;cy(R,.05,.05,M(0xbbbbbb,.3,.7),0,0,0).rotation.x=PI/2;
    for(var s=0;s<3;s++){var sk=new T.Group();sk.rotation.z=s*PI*2/3;bx(sk,.03,.22,.04,rf,0,0,0);R.add(sk);}});
  bx(rg,.4,.01,.01,rf,0,1.14,.06);bx(rg,.36,.04,.02,M(0x1c1c20,.8),0,1.5,.05);
  A.push(function(t){if(!near(RX,RZ,7))return;if(ron){rl.rotation.z+=.04;rl2.rotation.z+=.04;}});
  hit('h50_reel',RX+.1,1.2,RZ-.1,.6,function(){ron=ron?0:1;sfx('pick');tone(400,ron?700:200,.2,'triangle',.04);C.toast(ron?'🎞️ סליל הסרט חזר להסתובב. עדיין אין מה לראות.':'🎞️ הסליל נעצר. הבמאי מבקש עוד טייק.');});
  reg('studio_reel','studio');}catch(e){ERR('reel',e);}
if(A.length)C.winAnim.push(function(t){for(var i=0;i<A.length;i++)A[i](t);});
});
