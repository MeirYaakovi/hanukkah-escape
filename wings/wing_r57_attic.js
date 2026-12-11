/* wing_r57_attic: ריצה 56. 2 משחקים (מנורות הקרשים attic_stairs, ערבוביית החנוכה attic_loft) + 4 עצמים (מפוחית במסדרון, דביבון במחסן, ברווז גומי באולם, אסטרונאוט תלוי במצפה). 50/50 מול הקיים, CASTLE.r57force כופה, CASTLE.r57games[id]. */
addWing('r57_attic', function(C){
try{
var T=C.THREE,FY=7.2,PI=Math.PI;
C.feat=C.feat||[];
function reg(k,room){C.feat['attic_r57_'+k]=room;}
var G=new T.Group();G.position.set(0,FY,0);C.scene.add(G);G.visible=false;G.userData.r57=1;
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
function feat(k,room){reg(k,room);C.feats=C.feats||[];C.feats.push('r57:attic-'+k);}
function game(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var f=function(box,done){if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}
    var g=last={dead:false,won:false,tm:[]};
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r57force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  f.roomId=id;f.isR24=true;f.isR57=true;f.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=f;(C.r57games=C.r57games||{})[id]=f;C.feats=C.feats||[];C.feats.push('r57:attic:'+key);reg(key,id);
}


/* משחק 1. גרם המדרגות: "המנורות על הקרשים" - חמש מנורות בלוח 5x5: אחת בכל שורה ועמודה, ושתי מנורות אף פעם לא נוגעות (גם באלכסון) */
game('attic_stairs','game_plank-lamps',function(box,g){
  var N=5,sol,val=[],lock=[];
  function gen(){var p=[0,1,2,3,4].sort(function(){return Math.random()-.5;}),i;for(i=0;i<N-1;i++)if(Math.abs(p[i]-p[i+1])<2)return null;return p;}
  while(!(sol=gen())){}
  for(var r=0;r<N;r++){val.push([0,0,0,0,0]);lock.push([0,0,0,0,0]);}
  var ks=[0,1,2,3,4].sort(function(){return Math.random()-.5;}).slice(0,2);
  ks.forEach(function(r){val[r][sol[r]]=1;lock[r][sol[r]]=1;});
  head(box,'💡 המנורות על הקרשים','הציבו חמש מנורות על הקרשים: בדיוק אחת בכל שורה ובכל עמודה, ושתי מנורות לא נוגעות זו בזו, גם לא בפינה. המנורות הנעולות כבר במקומן. לחיצה על קרש מניחה או מרימה מנורה.');
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:22px;direction:rtl',null,box);
  var gr=el('div','display:grid;grid-template-columns:repeat('+N+',48px);gap:3px;justify-content:center;direction:ltr;margin:8px 0',null,box),cs=[];
  for(var r=0;r<N;r++){cs.push([]);for(var c=0;c<N;c++)(function(r,c){var b=el('button',BT+'width:48px;height:48px;font-size:24px;background:#5a3e24',null,gr);b.onclick=function(){tap(r,c);};cs[r].push(b);})(r,c);}
  function lamps(){var a=[];for(var r=0;r<N;r++)for(var c=0;c<N;c++)if(val[r][c])a.push([r,c]);return a;}
  function bad(a,b){return a[0]===b[0]||a[1]===b[1]||(Math.abs(a[0]-b[0])<2&&Math.abs(a[1]-b[1])<2);}
  function paint(){var L=lamps(),clash={};for(var i=0;i<L.length;i++)for(var j=i+1;j<L.length;j++)if(bad(L[i],L[j])){clash[L[i][0]*N+L[i][1]]=1;clash[L[j][0]*N+L[j][1]]=1;}
    for(var r=0;r<N;r++)for(var c=0;c<N;c++){var b=cs[r][c],v=val[r][c];b.textContent=v?(lock[r][c]?'🔒':'💡'):'';b.style.background=clash[r*N+c]?'#8a2a2a':(v?'#9a7a22':'#5a3e24');b.style.borderColor=lock[r][c]?'#222':'rgba(255,255,255,.25)';}
    return L.length===N&&!Object.keys(clash).length;}
  function tap(r,c){if(g.won||lock[r][c])return;val[r][c]=val[r][c]?0:1;C.sfx('pick');if(paint())g.tm.push(setTimeout(function(){g.win('חמש מנורות דולקות, ואף קרש לא חורק. אפילו העכבר נראה מרוצה.');},400));else st.textContent='';}
  g.solve=function(){for(var r=0;r<N;r++)for(var c=0;c<N;c++)val[r][c]=sol[r]===c?1:0;if(paint())g.win('המדרגות מוארות.');};
  paint();
});

/* משחק 2. לול היונים: "ערבוביית החנוכה" - שלוש מילים מבולבלות, מסדרים את האותיות לפי הרמז */
game('attic_loft','game_word-scramble',function(box,g){
  var W=[['סביבון','מסתובב על הרצפה ונוחת על אות'],['חנוכיה','תשעה קנים ואור אחד שמצטרף כל לילה'],['סופגניה','מטוגנת, ממולאת ומתכסה באבקת סוכר'],['מקבים','משפחה שהתקוממה והחזירה את המקדש'],['שמנים','בקבוק אחד קטן שהספיק לשמונה ימים'],['גבורה','לא רק בחרב, גם בנר קטן בחושך']];
  var rd=W.slice().sort(function(){return Math.random()-.5;}).slice(0,3),idx=0,pick=[],ord=[];
  var tt=el('div','',null,box);
  function shuffle(w){var a=w.split(''),t=0;do{a.sort(function(){return Math.random()-.5;});t++;}while(a.join('')===w&&t<20);return a;}
  var letters;
  function round(){var w=rd[idx][0];letters=shuffle(w);pick=[];draw();}
  function draw(){var w=rd[idx][0];tt.textContent='';tt.style.direction='rtl';
    el('div','font-size:18px;font-weight:bold;color:#ffe9b0;text-align:center;margin:4px 0','🕊️ ערבוביית החנוכה ('+(idx+1)+'/3)',tt);
    el('div','font-size:14px;opacity:.85;text-align:center;line-height:1.4;margin-bottom:6px','סדרו את האותיות למילה. הרמז: '+rd[idx][1]+'. מילה של '+w.length+' אותיות.',tt);
    var ans=el('div','display:flex;gap:4px;justify-content:center;direction:rtl;margin:8px 0;min-height:46px',null,tt);
    for(var i=0;i<w.length;i++){var ch=pick[i]!==undefined?letters[pick[i]]:'';el('div','width:40px;height:44px;border-radius:8px;background:#2e2418;border:2px solid '+(ch?'#e0b050':'rgba(255,255,255,.2)')+';color:#ffe9b0;font-size:24px;display:flex;align-items:center;justify-content:center',ch,ans);}
    var pool=el('div','display:flex;gap:6px;justify-content:center;flex-wrap:wrap;direction:rtl;margin:8px 0',null,tt);
    letters.forEach(function(L,i){var used=pick.indexOf(i)>=0,b=el('button',BT+'width:44px;height:46px;font-size:24px;background:'+(used?'#222':'#7a5a2a')+';opacity:'+(used?.35:1),L,pool);b.onclick=function(){if(used||g.won)return;pick.push(i);C.sfx('pick');check();};});
    var bk=el('button',BT+'padding:6px 16px;font-size:14px;background:#44341f;margin:4px auto;display:block','↩ מחק אות',tt);bk.onclick=function(){if(g.won)return;pick.pop();draw();};
  }
  function check(){var w=rd[idx][0];if(pick.length<w.length){draw();return;}
    var s=pick.map(function(i){return letters[i];}).join('');
    if(s===w){idx++;if(idx>=3){draw();g.tm.push(setTimeout(function(){g.win('שלוש מילים הסתדרו. היונים הנהנו בראשן, והינשוף עשה כאילו ידע מראש.');},300));}else{draw();g.tm.push(setTimeout(round,450));}}
    else{C.sfx('bad');pick=[];draw();}}
  g.solve=function(){idx=3;g.win('כל המילים סודרו.');};
  round();
});

/* 1. המסדרון: מפוחית על ארגז קטן, לחיצה מפיקה תווים עולים */
(function(){
  var g=grp(-2.15,0,-36.95,PI/2);
  mesh(g,new T.BoxGeometry(.5,.3,.34),M(0x6a4a2a,.85),0,.15,0);
  mesh(g,new T.BoxGeometry(.52,.02,.36),M(0x4a2a10,.85),0,.31,0);
  var hm=new T.Group();hm.position.set(0,.36,0);hm.rotation.y=.35;g.add(hm);
  mesh(hm,new T.BoxGeometry(.3,.05,.07),M(0xc8c8d0,.3,.8),0,0,0);
  for(var i=0;i<6;i++)mesh(hm,new T.BoxGeometry(.03,.052,.075),M(0x222233,.6),-.12+i*.048,0,0);
  var ns=[],nm=new T.MeshBasicMaterial({color:0xffe9a0,transparent:true,opacity:.9});
  for(var j=0;j<3;j++){var n=mesh(g,new T.SphereGeometry(.03,6,5),nm,-.1+j*.1,.5,0);n.visible=false;ns.push(n);}
  var k0=0;
  C.items.a57_harmonica=function(){k0=now()+2400;C.sfx('chat');C.toast('🎶 המפוחית פותחת בנשיפה, ממשיכה בשאיפה, ומסיימת בצליל שהיא לא תכננה. הארגז הרגיש שהוא הקהל היחיד.');[330,392,330,262,294].forEach(function(f,i){tone(f,.28,'square',.015,i*.22);});};
  hit('a57_harmonica',-2.15,.5,-36.95,.45);
  ANI.push(function(t){var q=k0-now();var on=q>0,e=on?(2400-q)/2400:0;
    hm.position.x=on?Math.sin(t*14)*.04:0;
    for(var i=0;i<3;i++){var n=ns[i];n.visible=on;if(on){var u=(e*2+i*.33)%1;n.position.set(-.1+i*.1+Math.sin(u*6)*.05,.5+u*.7,0);}}
    nm.opacity=.9;});
  feat('harmonica','attic_hall');
})();

/* 2. המחסן: דביבון מציץ מארגז ומחזיק כפתור */
(function(){
  var g=grp(-8.0,0,-45.1,PI);
  mesh(g,new T.BoxGeometry(.7,.4,.5),M(0x7a5a34,.9),0,.2,0);
  mesh(g,new T.BoxGeometry(.72,.03,.04),M(0x4a3018,.9),0,.41,.24);mesh(g,new T.BoxGeometry(.72,.03,.04),M(0x4a3018,.9),0,.41,-.24);
  var rc=new T.Group();rc.position.set(0,.4,0);g.add(rc);
  var gy=M(0x8a8a90,.9),dk=M(0x22222a,.7),wh=M(0xe8e8e8,.8);
  mesh(rc,new T.SphereGeometry(.16,8,6),gy,0,.05,0);
  var hd=new T.Group();hd.position.set(0,.3,.02);rc.add(hd);
  mesh(hd,new T.SphereGeometry(.12,8,6),gy,0,0,0);
  mesh(hd,new T.BoxGeometry(.2,.05,.03),dk,0,.02,.1);
  mesh(hd,new T.SphereGeometry(.03,6,5),wh,-.045,.025,.115);mesh(hd,new T.SphereGeometry(.03,6,5),wh,.045,.025,.115);
  mesh(hd,new T.SphereGeometry(.012,5,4),dk,-.045,.025,.14);mesh(hd,new T.SphereGeometry(.012,5,4),dk,.045,.025,.14);
  mesh(hd,new T.SphereGeometry(.025,5,4),dk,0,-.03,.125);
  mesh(hd,new T.ConeGeometry(.04,.07,4),gy,-.08,.12,0);mesh(hd,new T.ConeGeometry(.04,.07,4),gy,.08,.12,0);
  var bt=mesh(rc,new T.CylinderGeometry(.03,.03,.01,8),M(0xd8b030,.4,.5),.1,.12,.15);bt.rotation.x=PI/2;
  var tl=new T.Group();tl.position.set(.3,.1,-.2);g.add(tl);
  for(var i=0;i<4;i++)mesh(tl,new T.CylinderGeometry(.05-i*.004,.05-i*.004,.05,7),i%2?dk:gy,.04*i,.03*i,0,[0,0,-.7]);
  var k0=0;
  C.items.a57_raccoon=function(){k0=now()+2600;C.sfx('chat');C.toast('🦝 הדביבון מרים את הראש, מחזיק כפתור זהב ומסתכל עליכם בעיניים של "מצאתי אותו ראשון". הוא לא מחזיר, אבל מרשה להסתכל.');tone(700,.08,'triangle',.02);tone(900,.08,'triangle',.02,.12);};
  hit('a57_raccoon',-8.0,.6,-45.1,.55);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/2600);
    rc.position.y=.4+(q>0?.1*Math.min(1,q*4):0)+Math.sin(t*1.6)*.01;hd.rotation.y=Math.sin(t*(q>0?5:.9))*(q>0?.5:.25);hd.rotation.x=q>0?-.2:0;
    tl.rotation.y=Math.sin(t*2)*.15;});
  feat('raccoon','attic_store');
})();

/* 3. האולם: ברווז גומי בגיגית קטנה, צועק צפצוף ומתנדנד */
(function(){
  var g=grp(-.9,0,-45.2,PI);
  mesh(g,new T.CylinderGeometry(.3,.24,.2,12,1,true),new T.MeshStandardMaterial({color:0x3a78b8,roughness:.5,side:T.DoubleSide}),0,.1,0);
  mesh(g,new T.CylinderGeometry(.24,.24,.02,12),M(0x2a5a9a,.5),0,.01,0);
  var wt=mesh(g,new T.CylinderGeometry(.27,.27,.01,12),new T.MeshBasicMaterial({color:0x7ac8f0,transparent:true,opacity:.7}),0,.16,0);
  var du=new T.Group();du.position.set(0,.2,0);g.add(du);var yl=M(0xf2d020,.5);
  var bd=mesh(du,new T.SphereGeometry(.13,8,6),yl,0,.05,0);bd.scale.set(1,.8,1.3);
  mesh(du,new T.SphereGeometry(.085,8,6),yl,0,.19,.1);
  var bk=mesh(du,new T.BoxGeometry(.07,.025,.06),M(0xf08020,.5),0,.18,.19);
  mesh(du,new T.SphereGeometry(.012,5,4),M(0x111111,.5),-.04,.22,.16);mesh(du,new T.SphereGeometry(.012,5,4),M(0x111111,.5),.04,.22,.16);
  mesh(du,new T.ConeGeometry(.04,.08,5),yl,0,.1,-.18,[-1.2,0,0]);
  var k0=0;
  C.items.a57_duck=function(){k0=now()+1800;C.sfx('chat');C.toast('🦆 צפצוף! הברווז נלחץ ועוד לא הבין מי עשה את זה. הוא חושב שזה הגיגית.');tone(900,.07,'square',.025);tone(1250,.12,'square',.025,.08);};
  hit('a57_duck',-.9,.4,-45.2,.45);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/1800);
    du.position.y=.2+Math.sin(t*1.8)*.012+(q>0?Math.abs(Math.sin(t*10))*.05*q:0);du.rotation.z=Math.sin(t*1.3)*.05+(q>0?Math.sin(t*12)*.12*q:0);
    bk.scale.y=q>0&&Math.sin(t*12)>0?2:1;wt.scale.setScalar(1+Math.sin(t*(q>0?9:1.5))*.015);});
  feat('duck','attic_main');
})();

/* 4. המצפה: אסטרונאוט צעצוע תלוי מהתקרה, מסתובב ומתנדנד */
(function(){
  var g=grp(6.2,0,-43.8,0);
  var HY=2.9,th=mesh(g,new T.CylinderGeometry(.004,.004,1,3),new T.MeshBasicMaterial({color:0xdddddd}),0,HY,0);
  var as=new T.Group();g.add(as);var wh=M(0xeeeeee,.6);
  mesh(as,new T.CylinderGeometry(.09,.1,.2,8),wh,0,0,0);
  mesh(as,new T.SphereGeometry(.09,8,6),wh,0,.18,0);
  mesh(as,new T.SphereGeometry(.065,8,6,0,PI*2,0,PI*.6),M(0xd8a830,.2,.6),0,.185,.04);
  mesh(as,new T.BoxGeometry(.14,.16,.06),M(0xb8b8c0,.5),0,.01,-.1);
  var a1=new T.Group();a1.position.set(-.12,.07,0);as.add(a1);mesh(a1,new T.CylinderGeometry(.03,.03,.16,6),wh,0,-.07,0);
  var a2=new T.Group();a2.position.set(.12,.07,0);as.add(a2);mesh(a2,new T.CylinderGeometry(.03,.03,.16,6),wh,0,-.07,0);
  mesh(as,new T.CylinderGeometry(.035,.035,.15,6),wh,-.05,-.17,0);mesh(as,new T.CylinderGeometry(.035,.035,.15,6),wh,.05,-.17,0);
  mesh(as,new T.BoxGeometry(.06,.025,.01),new T.MeshBasicMaterial({color:0xdd3030}),.0,.06,.1);
  var k0=0;
  C.items.a57_astronaut=function(){k0=now()+3000;C.sfx('chat');C.toast('🧑‍🚀 האסטרונאוט מסתובב כמו סביבון על חוט. בעבר הוא הגיע לירח, או לפחות לתקרת המצפה, וגם שם לא היה אוויר.');tone(300,.5,'sine',.02);tone(450,.5,'sine',.02,.25);tone(600,.4,'sine',.02,.5);};
  hit('a57_astronaut',6.2,2.5,-43.8,.5);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/3000),y=2.5+Math.sin(t*1.2)*.05;as.position.y=y;
    as.rotation.y=t*(q>0?7:.6);as.rotation.z=Math.sin(t*1.2)*.05;a1.rotation.z=.4+Math.sin(t*(q>0?6:1.5))*.3;a2.rotation.z=-.4-Math.sin(t*(q>0?6:1.5))*.3;
    var L=HY-y-.2;th.scale.y=Math.max(.05,L);th.position.y=y+.2+L/2;});
  feat('astronaut','attic_obs');
})();
}catch(e){console.warn('r57_attic',e);}
});
