/* wing_r105_ground: קומת הקרקע, ריצה 105. שני משחקי חדר (50/50 מול הקיים, CASTLE.r105force כופה, CASTLE.r105games[id]): מגלשת המים (pool_b) ומשולש הנרות (exit_r) + 4 אביזרים: מכונית צעצוע (garage), ברווזון גומי (pool_b), פעמון (exit_r), מגפון במאי (studio). בלי אורות. */

addWing('r105_ground',function(C){
var T=C.THREE,scene=C.scene,PI=Math.PI,MC={},A=[],TRI=null;
function ERR(n,e){console.error('r105_ground '+n+': '+(e&&e.stack?e.stack:e));}
function M(h,r,m){var k=h+'_'+r+'_'+m;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0}));}
var UB=new T.BoxGeometry(1,1,1),US=new T.SphereGeometry(1,10,8),UC=new T.CylinderGeometry(1,1,1,12);
function bx(g,w,h,d,m,x,y,z){var o=new T.Mesh(UB,m);o.scale.set(w,h,d);o.position.set(x,y,z);g.add(o);return o;}
function sp(g,rx,ry,rz,m,x,y,z){var o=new T.Mesh(US,m);o.scale.set(rx,ry,rz);o.position.set(x,y,z);g.add(o);return o;}
function cy(g,rt,h,m,x,y,z){var o=new T.Mesh(UC,m);o.scale.set(rt,h,rt);o.position.set(x,y,z);g.add(o);return o;}
function grp(x,y,z,ry){var o=new T.Group();o.userData.r105gr=1;o.userData.keep=true;o.position.set(x,y,z);o.rotation.y=ry||0;scene.add(o);return o;}
var AC=null,NOW=0;
function tone(f0,f1,dur,type,vol){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(vol||.1,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+.05);}catch(e){}}
function hit(name,x,y,z,r,fn){C.items[name]=fn;C.mkHit(name,x,y,z,r);}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function sfx(k){try{C.sfx&&C.sfx(k);}catch(e){}}
function rnd(n){return Math.floor(Math.random()*n);}
function reg(key,room){C.feat=C.feat||{};C.feats=C.feats||[];C.feat['ground_r105_'+key]=room;C.feats.push('r105:ground-'+key);}
function near(x,z,r){try{var p=C.camera||camera;return Math.abs(p.position.x-x)<r&&Math.abs(p.position.z-z)<r;}catch(e){return true;}}
var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.3);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';

/* מעטפת משותפת: משחק חדש שמתחלף 50/50 עם הקיים */
function variant(id,key,build,solveFn){
  var old=C.roomGames&&C.roomGames[id],cur=null,last=null;
  var f=function(box,done){
    if(old&&!C.r105force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;if(last){last.dead=true;last.timers.forEach(clearTimeout);last.ints.forEach(clearInterval);}
    var g={dead:false,won:false,timers:[],ints:[]};last=g;g.win=function(why){if(g.won&&g.dead)return;g.won=true;g.dead=true;done(why);};
    g.later=function(f2,ms){var t=setTimeout(function(){if(!g.dead&&box.isConnected)f2();},ms);g.timers.push(t);return t;};
    g.every=function(f2,ms){var t=setInterval(function(){if(g.dead||!box.isConnected){clearInterval(t);return;}f2();},ms);g.ints.push(t);return t;};
    box.textContent='';box.style.direction='rtl';
    build(box,done,g);
  };
  f.roomId=id;f.isR105=true;
  f.solveForTest=function(box){if(cur&&cur!==f&&cur.solveForTest){return cur.solveForTest(box);}if(last&&last.solve)last.solve(box);};
  C.roomGames[id]=f;C.r105games=C.r105games||{};C.r105games[id]=f;reg('game_'+key,id);
}




/* ===== משחק 1: מגלשת המים (pool_b). מחליקים עד שנתקעים; צריך לעצור על גלגל ההצלה ===== */
try{variant('pool_b','slide',function(box,done,g){
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','🌊 מגלשת המים',box);
  el('div','font-size:14px;opacity:.85;margin-bottom:6px;text-align:center;line-height:1.4','השחיין לא עוצר באמצע. אחרי לחיצה על חץ הוא גולש עד שהוא פוגע בסלע או בקצה הבריכה. צריך לעצור בדיוק על גלגל ההצלה 🛟.',box);
  var N=6,st=el('div','text-align:center;font-size:15px;min-height:22px;margin:2px 0',null,box);
  var grid=el('div','display:grid;grid-template-columns:repeat(6,46px);gap:2px;justify-content:center;direction:ltr;margin:6px 0',null,box);
  var rocks,start,goal,pos,moves,best,cells=[],busy=false;
  function slide(p,d,rk,gl){var x=p%N,y=(p/N)|0,dx=d===0?-1:d===1?1:0,dy=d===2?-1:d===3?1:0;
    while(true){var nx=x+dx,ny=y+dy;if(nx<0||ny<0||nx>=N||ny>=N||rk[ny*N+nx])break;x=nx;y=ny;if(y*N+x===gl)break;}return y*N+x;}
  function bfs(rk,s,gl){var dist={},q=[s],prev={};dist[s]=0;while(q.length){var c=q.shift();if(c===gl){var path=[];while(c!==s){path.unshift(prev[c][1]);c=prev[c][0];}return path;}
    for(var d=0;d<4;d++){var n=slide(c,d,rk,gl);if(dist[n]==null){dist[n]=dist[c]+1;prev[n]=[c,d];q.push(n);}}}return null;}
  function gen(){for(var tr=0;tr<500;tr++){var rk={},k=0;while(k<7){var c=rnd(36);if(!rk[c]){rk[c]=1;k++;}}var s=rnd(36),gl=rnd(36);if(rk[s]||rk[gl]||s===gl)continue;var p=bfs(rk,s,gl);if(p&&p.length>=4&&p.length<=8){rocks=rk;start=s;goal=gl;best=p.length;return;}}
    rocks={8:1,9:1,14:1,20:1,27:1,28:1,33:1};start=0;goal=35;var p2=bfs(rocks,start,goal);best=p2?p2.length:0;if(!p2){rocks={};best=2;}}
  function paint(){for(var i=0;i<36;i++){var c=cells[i];c.textContent=rocks[i]?'🪨':i===pos?'🏊':i===goal?'🛟':'';c.style.background=i===goal?'rgba(255,200,80,.25)':rocks[i]?'rgba(90,90,90,.45)':'rgba(70,150,255,.25)';}
    st.textContent='תנועות: '+moves+' (אפשר לסיים ב-'+best+')';}
  function reset(){pos=start;moves=0;paint();}
  function go(d){if(g.won||g.dead||busy)return;var n=slide(pos,d,rocks,goal);if(n===pos){tone(200,150,.08,'sawtooth',.04);return;}pos=n;moves++;tone(420,300,.15,'triangle',.05);paint();
    if(pos===goal){st.textContent='🎉 עצרתם על גלגל ההצלה ב-'+moves+' תנועות';sfx('ok');busy=true;g.later(function(){g.win('גלשתם עד גלגל ההצלה.');},500);}}
  for(var i=0;i<36;i++){var c=el('div','width:46px;height:46px;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:24px',null,grid);cells.push(c);}
  var pad=el('div','display:grid;grid-template-columns:repeat(3,56px);gap:6px;justify-content:center;direction:ltr;margin:8px 0',null,box);
  [['',null],['⬆️',2],['',null],['⬅️',0],['',null],['➡️',1],['',null],['⬇️',3]].forEach(function(a,j){if(j===4){var rb=el('button',BTN+'width:56px;height:56px;font-size:20px','↺',pad);rb.setAttribute('aria-label','התחלה מחדש');rb.onclick=function(){if(!busy)reset();};return;}if(a[1]==null){el('div','',null,pad);return;}var b=el('button',BTN+'width:56px;height:56px;font-size:24px',a[0],pad);b.onclick=function(){go(a[1]);};});
  gen();reset();
  g.solve=function(){reset();var p=bfs(rocks,start,goal)||[];p.forEach(function(d,i){setTimeout(function(){go(d);},i*60);});};
});}catch(e){ERR('slide',e);}

/* ===== משחק 2: משולש הנרות (exit_r). 6 נרות בגדלים 1-6 בקודקודים ובאמצעי הצלעות, שלוש הצלעות בסכום זהה ===== */
try{variant('exit_r','tricandle',function(box,done,g){
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','🕯️ משולש הנרות',box);
  el('div','font-size:14px;opacity:.85;margin-bottom:6px;text-align:center;line-height:1.4','שישה נרות בגבהים 1 עד 6 עומדים על משולש, שלושה על כל צלע. לוחצים על נר ואז על נר אחר כדי להחליף ביניהם, עד שסכום כל צלע הוא היעד.',box);
  var SD=[[0,3,1],[1,4,2],[2,5,0]],P=[[103,2],[0,160],[206,160],[52,80],[103,160],[155,80]]; /* 0,1,2 קודקודים; 3 בין 0-1, 4 בין 1-2, 5 בין 2-0 */
  var perm=[],sols=[],target,sel=-1,bs=[];
  (function(){function rec(a,rest){if(!rest.length){var s=SD.map(function(q){return a[q[0]]+a[q[1]]+a[q[2]];});if(s[0]===s[1]&&s[1]===s[2])sols.push(a.slice());return;}for(var i=0;i<rest.length;i++){var r=rest.slice();var v=r.splice(i,1)[0];a.push(v);rec(a,r);a.pop();}}rec([],[1,2,3,4,5,6]);})();
  function sums(){return SD.map(function(q){return perm[q[0]]+perm[q[1]]+perm[q[2]];});}
  function init(){target=[9,10,11,12][rnd(4)];var ok=sols.filter(function(s){return s[0]+s[3]+s[1]===target;});
    do{perm=[1,2,3,4,5,6];for(var i=5;i>0;i--){var j=rnd(i+1),t=perm[i];perm[i]=perm[j];perm[j]=t;}}while(sums().every(function(v){return v===target;}));g.ok=ok;}
  var st=el('div','text-align:center;font-size:16px;min-height:44px;line-height:1.4;margin:2px 0',null,box);
  var wrap=el('div','position:relative;width:260px;height:230px;margin:6px auto;direction:ltr',null,box);
  var NS='http://www.w3.org/2000/svg',svg=document.createElementNS(NS,'svg');svg.setAttribute('width','260');svg.setAttribute('height','230');svg.style.cssText='position:absolute;left:0;top:0';
  [[0,1],[1,2],[2,0]].forEach(function(e){var l=document.createElementNS(NS,'line');l.setAttribute('x1',P[e[0]][0]+27);l.setAttribute('y1',P[e[0]][1]+27+10);l.setAttribute('x2',P[e[1]][0]+27);l.setAttribute('y2',P[e[1]][1]+27+10);l.setAttribute('stroke','rgba(255,220,140,.5)');l.setAttribute('stroke-width','3');svg.appendChild(l);});wrap.appendChild(svg);
  function paint(){var s=sums();for(var i=0;i<6;i++){var b=bs[i];b.textContent='🕯️'+perm[i];b.style.background=i===sel?'rgba(255,210,90,.5)':'rgba(255,255,255,.14)';}
    st.textContent='היעד: '+target+' בכל צלע. הצלעות עכשיו: '+s.join(' · ');}
  function tap(i){if(g.won||g.dead)return;if(sel<0){sel=i;paint();return;}if(sel===i){sel=-1;paint();return;}var t=perm[sel];perm[sel]=perm[i];perm[i]=t;sel=-1;tone(500,600,.06,'triangle',.04);paint();
    if(sums().every(function(v){return v===target;})){st.textContent='🎉 כל שלוש הצלעות מסתכמות ב-'+target;sfx('ok');g.later(function(){g.win('הדלקתם את משולש הנרות.');},500);}}
  for(var i=0;i<6;i++)(function(i){var b=el('button',BTN+'position:absolute;width:54px;height:54px;font-size:17px;left:'+P[i][0]+'px;top:'+(P[i][1]+10)+'px',null,wrap);bs.push(b);b.setAttribute('aria-label','נר '+(i+1));b.onclick=function(){tap(i);};})(i);
  init();paint();
  g.solve=function(){var s=g.ok[0];perm=s.slice();paint();sel=0;var t=perm[0];perm[0]=perm[1];perm[1]=t;sel=0;tap(1);};
});}catch(e){ERR('tricandle',e);}

/* ===== אביזרים ===== */
var UCONE=new T.ConeGeometry(1,1,8);
function cn(g,r,h,m,x,y,z,rx,rz){var o=new T.Mesh(UCONE,m);o.scale.set(r,h,r);o.position.set(x,y,z);o.rotation.x=rx||0;o.rotation.z=rz||0;g.add(o);return o;}

/* 1. המוסך: מכונית צעצוע על הרצפה; לחיצה שולחת אותה לנסיעה קצרה ובחזרה */
try{var CX=10.4,CZ=5.2,cg=grp(CX,0,CZ,-PI/2),cb=new T.Group(),cT0=-99,cw=[];
  cg.add(cb);var cm=M(0xd03a2c,.4,.3);
  bx(cb,.34,.07,.17,cm,0,.07,0);bx(cb,.18,.07,.15,M(0xe8e8e8,.3,.1),-.02,.13,0);bx(cb,.15,.04,.13,M(0x88c8e8,.2,.3),-.02,.13,0);
  for(var ci=0;ci<4;ci++){var wh=cy(cb,.045,.035,M(0x111111,.9),(ci%2?.11:-.11),.045,(ci<2?.095:-.095));wh.rotation.x=PI/2;cw.push(wh);}
  sp(cb,.02,.015,.02,M(0xfff0a0,.3),.17,.08,.05);sp(cb,.02,.015,.02,M(0xfff0a0,.3),.17,.08,-.05);
  A.push(function(t){if(!near(CX,CZ,7))return;var e=t-cT0,d=e>=0&&e<3?Math.sin(e/3*PI):0;cb.position.x=d*.5;cb.rotation.y=0;for(var i=0;i<4;i++)cw[i].rotation.y=0;cw.forEach(function(w){w.rotation.z=(e>=0&&e<3?e*14:0);});});
  hit('h105_toycar',CX,.12,CZ+.2,.4,function(){cT0=NOW;sfx('pick');tone(200,420,.4,'sawtooth',.02);C.toast(['🚗 מכונית צעצוע שועטת קדימה ונעצרת בבלימה חדה. הנהג אמר שהיה פקק.','🚗 ברררום. המכונית נסעה קצת וחזרה, כי נגמר לה הדלק מהמפתח.'][rnd(2)]);});
  reg('garage_toycar','garage');}catch(e){ERR('toycar',e);}

/* 2. מרפסת הבריכה הכחולה: ברווזון גומי שמתנדנד, לחיצה גורמת לו לצפצף */
try{var DX=4.6,DZ=-9.6,dg=grp(DX,0,DZ,.3),db=new T.Group(),dT0=-99;
  dg.add(db);var dy=M(0xf5d020,.5),dor=M(0xf08020,.5);
  sp(db,.12,.08,.09,dy,0,.08,0);sp(db,.06,.06,.06,dy,.08,.17,0);cn(db,.03,.06,dor,.15,.165,0,0,-PI/2);sp(db,.01,.01,.01,M(0x111111,.4),.11,.19,.04);sp(db,.01,.01,.01,M(0x111111,.4),.11,.19,-.04);sp(db,.05,.02,.07,M(0xe8b810,.5),-.04,.1,0);
  A.push(function(t){if(!near(DX,DZ,7))return;var e=t-dT0,sq=e>=0&&e<.6?Math.sin(e/.6*PI):0;db.rotation.z=Math.sin(t*1.3)*.08;db.position.y=Math.sin(t*1.7)*.01;db.scale.set(1+sq*.15,1-sq*.2,1+sq*.15);});
  hit('h105_duck',DX,.12,DZ,.45,function(){dT0=NOW;sfx('pick');tone(1100,1500,.1,'square',.03);setTimeout(function(){tone(900,1200,.1,'square',.03);},130);C.toast(['🦆 קוואק צווחני. זה ברווזון גומי, לא ברווז אמיתי, אבל הוא מקפיד לצפצף.','🦆 צפצוף! הברווזון מצוות הצלה לא רשמי, והוא לוקח את זה ברצינות.'][rnd(2)]);});
  reg('poolb_duck','pool_b');}catch(e){ERR('duck',e);}

/* 3. יציאת האדומים: פעמון נחושת על מעמד, לחיצה מנדנדת אותו */
try{var BX=-9.2,BZ=0.2,bg=grp(BX,0,BZ,PI/2),bbell,bT0=-99;
  bx(bg,.3,.04,.2,M(0x4a2f18,.7),0,.02,0);cy(bg,.025,1.2,M(0x6a4422,.6),-.1,.62,0);bx(bg,.3,.04,.04,M(0x6a4422,.6),0,1.2,0);
  bbell=new T.Group();bbell.position.set(.12,1.18,0);bg.add(bbell);var bm=M(0xc89a3a,.3,.8);
  cy(bbell,.012,.1,M(0x333,.6),0,-.05,0);var bo=new T.Mesh(UCONE,bm);bo.scale.set(.09,.14,.09);bo.position.y=-.16;bbell.add(bo);sp(bbell,.02,.02,.02,M(0x333333,.5,.5),0,-.24,0);
  A.push(function(t){if(!near(BX,BZ,7))return;var e=t-bT0,s=e>=0&&e<3?Math.exp(-e*1.2)*Math.sin(e*9)*.5:Math.sin(t*.7)*.015;bbell.rotation.z=s;});
  hit('h105_bell',BX,1.0,BZ,.5,function(){bT0=NOW;sfx('pick');tone(880,860,.9,'sine',.05);setTimeout(function(){tone(1320,1300,.6,'sine',.025);},40);C.toast(['🔔 דינג דונג. הפעמון צלצל כל כך חזק שהוא העיר את כל הצד האדום.','🔔 פעמון נחושת: קטן, אבל מכריז על עצמו בקול גדול.'][rnd(2)]);});
  reg('exitr_bell','exit_r');}catch(e){ERR('bell',e);}

/* 4. חדר ההפקה: מגפון במאי על חצובה, לחיצה פולטת גלי קול */
try{var MX=-3.1,MZ=6.4,mg=grp(MX,0,MZ,0.6),mT0=-99,mr=[];
  var mm=M(0xe8e0d0,.5);cy(mg,.02,.9,M(0x333,.6),0,.45,0);for(var mi=0;mi<3;mi++){var ml=cy(mg,.012,.55,M(0x333,.6),Math.sin(mi*2.1)*.12,.2,Math.cos(mi*2.1)*.12);ml.rotation.z=-Math.sin(mi*2.1)*.35;ml.rotation.x=Math.cos(mi*2.1)*.35;}
  var mh=new T.Group();mh.position.set(0,.95,0);mg.add(mh);var mc=new T.Mesh(UCONE,mm);mc.scale.set(.15,.32,.15);mc.rotation.z=-PI/2;mc.position.set(.14,0,0);mh.add(mc);cy(mh,.05,.12,M(0xc03020,.5),-.06,0,0).rotation.z=PI/2;bx(mh,.08,.03,.04,M(0x222,.6),-.12,-.06,0);
  var rm=new T.MeshBasicMaterial({color:0xffe9b0,transparent:true,opacity:.0});
  for(var ri=0;ri<3;ri++){var rg=new T.Mesh(new T.TorusGeometry(.1,.006,6,16),rm.clone());rg.rotation.y=PI/2;rg.position.set(.35,0,0);rg.visible=false;mh.add(rg);mr.push(rg);}
  A.push(function(t){if(!near(MX,MZ,7))return;var e=t-mT0;for(var i=0;i<3;i++){var q=e-i*.18,r=mr[i];if(e>=0&&q>0&&q<.9){r.visible=true;var k=q/.9;r.position.x=.35+k*.8;r.scale.setScalar(1+k*2.5);r.material.opacity=.8*(1-k);}else r.visible=false;}mh.rotation.y=(e>=0&&e<1?Math.sin(e*8)*.06:0);});
  hit('h105_megaphone',MX,.95,MZ,.5,function(){mT0=NOW;sfx('pick');tone(300,420,.25,'sawtooth',.03);C.toast(['📣 "שקט, מצלמים!" הבמאי צעק במגפון, ואף אחד לא שמע כי המגפון היה כבוי.','📣 "אקשן!" המגפון הכריז, וגלי הקול התפשטו עד הקיר.'][rnd(2)]);});
  reg('studio_megaphone','studio');}catch(e){ERR('megaphone',e);}

if(A.length)C.winAnim.push(function(t){NOW=t;for(var i=0;i<A.length;i++)A[i](t);});
});
