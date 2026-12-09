/* wing_r6_attic: ריצה 6 - עליית הגג. 3 משחקי חדר חדשים (גניזה, מצפה, מחסן) + 4 עצמים. קבוצה אחת מוסתרת כשהשחקן לא למעלה; אנימציה רק למעלה. */
addWing('r6_attic', function(C){
try{
var T=C.THREE,FY=7.2,F=function(k){(C.feats=C.feats||[]).push('r6:attic:'+k);};
var G=new T.Group();G.position.set(0,FY,0);C.scene.add(G);G.visible=false;
var HITS=[],ANI=[];
function hit(item,x,y,z,r){var h;C.atY(FY,function(){h=C.mkHit(item,x,y,z,r);});h.visible=false;HITS.push(h);return h;}
var MC={};function M(c,r){var k=c+'_'+r;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:c,roughness:r==null?.85:r}));}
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
function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
function game(id,key,fn){
  var last=null;
  var f=function(box,done){if(last)last.dead=true;var g=last={dead:false,won:false,tm:[]};
    g.win=function(why){if(g.won)return;g.won=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    fn(box,g);};
  f.roomId=id;f.solveForTest=function(box){if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=f;F(key);
}

/* 1. הגניזה: "מיון מגילות" - חמש מגילות באורכים שונים, מחליפים זוגות עד שהן מהקצרה לארוכה */
game('attic_genizah','genizah-scroll-sort',function(box,g){
  var info=head(box,'📜 מיון מגילות הגניזה','חמש מגילות בגדלים שונים. לחצו על שתיים כדי להחליף ביניהן וסדרו מהקצרה (שמאל) לארוכה (ימין).');
  var v=[1,2,3,4,5],sel=-1,btns=[],i;
  do{v=shuf(v);}while(v.every(function(x,k){return x===k+1;}));
  var row=el('div','display:flex;gap:8px;justify-content:center;align-items:flex-end;direction:ltr;background:#2a1a10;padding:12px;border-radius:14px;min-height:150px',null,box);
  function paint(){btns.forEach(function(b,k){b.style.height=(34+v[k]*22)+'px';b.textContent='📜';b.style.fontSize=(16+v[k]*4)+'px';b.style.borderColor=sel===k?'#ffe9b0':'rgba(255,255,255,.25)';b.style.background=sel===k?'#8a6a30':'#5a4020';});}
  function sorted(){return v.every(function(x,k){return x===k+1;});}
  for(i=0;i<5;i++)(function(k){var b=el('button',BT+'width:54px',null,row);btns.push(b);b.onclick=function(){if(g.won)return;
    if(sel<0){sel=k;}else if(sel===k){sel=-1;}else{var t=v[sel];v[sel]=v[k];v[k]=t;sel=-1;C.sfx('pick');}
    paint();if(sorted())g.tm.push(setTimeout(function(){g.win('המגילות מסודרות מהקצרה לארוכה. הגניזה נושמת לרווחה.');},250));};})(i);
  paint();
  g.solve=function(){for(var a=0;a<5;a++)for(var b=0;b<4;b++)if(v[b]>v[b+1]&&!g.won){btns[b].click();btns[b+1].click();}};
});

/* 2. המצפה: "קבוצת כוכבים" - זוכרים חמישה כוכבים שנדלקים לשתי שניות ומסמנים אותם */
game('attic_obs','obs-constellation',function(box,g){
  var info=head(box,'✨ קבוצת הכוכבים','חמישה כוכבים נדלקים לרגע על השמיים. זכרו את מקומם ולחצו עליהם. טעות מראה את הכוכבים שוב.');
  var N=16,set=shuf([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15]).slice(0,5),got={},showing=true,btns=[],i;
  var grid=el('div','display:grid;grid-template-columns:repeat(4,64px);gap:8px;justify-content:center;direction:ltr;background:#0c0a22;padding:12px;border-radius:14px;width:max-content;margin:0 auto',null,box);
  function paint(){btns.forEach(function(b,k){var on=showing?set.indexOf(k)>=0:!!got[k];b.textContent=on?'⭐':'';b.style.background=on?'#2a2a6a':'rgba(255,255,255,.07)';});}
  function peek(){showing=true;info.textContent='זוכרים...';paint();g.tm.push(setTimeout(function(){showing=false;info.textContent='עכשיו סמנו את הכוכבים.';paint();},2000));}
  for(i=0;i<N;i++)(function(k){var b=el('button',BT+'height:64px;font-size:28px;background:rgba(255,255,255,.07)','',grid);btns.push(b);b.onclick=function(){if(g.won||showing||got[k])return;
    if(set.indexOf(k)>=0){got[k]=1;C.sfx('pick');paint();if(Object.keys(got).length===5)g.tm.push(setTimeout(function(){g.win('הכוכבים התחברו לקבוצה אחת, והמצפה נדלק באור כסוף.');},250));}
    else{C.sfx('bad');got={};peek();}};})(i);
  peek();
  g.solve=function(){showing=false;set.forEach(function(k){btns[k].click();});};
});

/* 3. המחסן: "שקילת מזוודות" - בוחרים מזוודות שמשקלן הכולל בדיוק כמו המשקל הנדרש */
game('attic_store','store-suitcase-weigh',function(box,g){
  var info=head(box,'🧳 שקילת מזוודות','העמיסו על העגלה מזוודות שמשקלן הכולל בדיוק כמו המשקל הנדרש. לחיצה נוספת מורידה מזוודה.');
  var w=shuf([2,3,4,5,6,7,8,9]).slice(0,6),pick=shuf([0,1,2,3,4,5]).slice(0,3),target=0,on={},btns=[];
  pick.forEach(function(k){target+=w[k];});
  var tg=el('div','text-align:center;font-size:20px;font-weight:bold;color:#ffe9b0;margin:4px 0','משקל נדרש: '+target+' ק״ג',box),cur=el('div','text-align:center;font-size:16px;margin-bottom:6px',null,box);
  var grid=el('div','display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;max-width:280px;margin:0 auto;direction:ltr',null,box);
  function tot(){var s=0;Object.keys(on).forEach(function(k){if(on[k])s+=w[k];});return s;}
  function paint(){btns.forEach(function(b,k){b.style.background=on[k]?'#8a6a30':'#4a3622';b.style.borderColor=on[k]?'#ffe9b0':'rgba(255,255,255,.25)';});cur.textContent='על העגלה: '+tot()+' ק״ג';}
  w.forEach(function(x,k){var b=el('button',BT+'height:64px;font-size:18px;line-height:1.2;background:#4a3622','🧳 '+x+' ק״ג',grid);btns.push(b);b.onclick=function(){if(g.won)return;on[k]=!on[k];C.sfx('pick');paint();
    if(tot()===target)g.tm.push(setTimeout(function(){g.win('המשקל מדויק. העגלה יוצאת מהמחסן בלי חריקה.');},250));};});
  paint();
  g.solve=function(){Object.keys(on).forEach(function(k){on[k]=false;});pick.forEach(function(k){btns[k].click();});};
});

/* 4. המחסן: שעון קוקייה על הקיר; לחיצה: הציפור יוצאת ומקוקיה */
(function(){
  var g=grp(-9.7,2.1,-45.5,0),w=M(0x6a3e1e,.75),d=M(0x3a2010,.8);
  mesh(g,new T.BoxGeometry(.4,.38,.16),w,0,0,0);
  mesh(g,new T.BoxGeometry(.5,.05,.2),d,-.0,.2,0,[0,0,.0]);
  var r1=mesh(g,new T.BoxGeometry(.3,.04,.22),d,-.1,.3,0,[0,0,.6]),r2=mesh(g,new T.BoxGeometry(.3,.04,.22),d,.1,.3,0,[0,0,-.6]);
  var face=C.canvasTex(128,128,function(c,w2,h){c.fillStyle='#efe4c4';c.fillRect(0,0,w2,h);c.strokeStyle='#222';c.lineWidth=5;c.beginPath();c.arc(64,64,58,0,6.3);c.stroke();c.fillStyle='#222';for(var i=0;i<12;i++){var a=i*Math.PI/6;c.fillRect(64+Math.sin(a)*46-3,64-Math.cos(a)*46-3,6,6);}c.fillRect(62,28,4,38);c.fillRect(64,62,28,4);});
  mesh(g,new T.CircleGeometry(.12,16),new T.MeshBasicMaterial({map:face}),0,-.04,.082);
  mesh(g,new T.BoxGeometry(.1,.1,.02),B(0x120a04),0,.14,.082);
  var bd=new T.Group();bd.position.set(0,.14,.06);g.add(bd);
  mesh(bd,new T.SphereGeometry(.035,6,5),M(0xe8c030,.7),0,0,0);mesh(bd,new T.SphereGeometry(.022,6,5),M(0xe8c030,.7),0,.035,.02);mesh(bd,new T.ConeGeometry(.01,.03,4),M(0xe05020),0,.04,.05,[Math.PI/2,0,0]);
  var pend=new T.Group();pend.position.set(0,-.2,.09);g.add(pend);
  mesh(pend,new T.BoxGeometry(.008,.22,.008),M(0xb8903a,.3),0,-.11,0);mesh(pend,new T.CylinderGeometry(.04,.04,.01,10),M(0xb8903a,.3),0,-.23,0,[Math.PI/2,0,0]);
  [-.08,.08].forEach(function(x){mesh(g,new T.CylinderGeometry(.008,.008,.25,4),M(0x333333),x,-.32,.08);mesh(g,new T.ConeGeometry(.03,.07,6),M(0x3a7a3a,.8),x,-.47,.08,[Math.PI,0,0]);});
  var k0=0,cnt=0;
  C.items.r6_cuckoo=function(){k0=now()+2800;cnt++;C.sfx('chat');C.toast('🕰️ קוקו! קוקו! הציפור יצאה מהדלת הקטנה ומכריזה על השעה, אבל כמעט תמיד טועה בחישוב.');tone(880,.18,'sine',.06);tone(660,.25,'sine',.06,.22);tone(880,.18,'sine',.06,.6);tone(660,.25,'sine',.06,.82);};
  hit('r6_cuckoo',-9.7,2.0,-45.3,.5);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/2800),o=q>0?Math.max(0,Math.sin((1-q)*Math.PI*2.4))*.1:0;bd.position.z=.06+o;bd.scale.setScalar(q>0?1:.01);pend.rotation.z=Math.sin(t*3)*.3;});
  F('store-cuckoo');
})();

/* 5. המצפה: שעון חול גדול; לחיצה הופכת אותו והחול זורם מחדש */
(function(){
  var g=grp(11.2,0,-42.8,0); /* ויזואלי: היה ב-10.7,-43.1 וחצובת הטלסקופ נכנסה בו */
  var wd=M(0x4a2c14,.7),gl=new T.MeshBasicMaterial({color:0xaad8ff,transparent:true,opacity:.22,side:T.DoubleSide,depthWrite:false}),sd=B(0xe8c070);
  mesh(g,new T.CylinderGeometry(.12,.16,.9,8),wd,0,.45,0);
  var h=new T.Group();h.position.set(0,1.25,0);g.add(h);
  mesh(h,new T.CylinderGeometry(.17,.17,.04,10),wd,0,.3,0);mesh(h,new T.CylinderGeometry(.17,.17,.04,10),wd,0,-.3,0);
  mesh(h,new T.CylinderGeometry(.14,.012,.28,10,1,true),gl,0,.15,0);mesh(h,new T.CylinderGeometry(.012,.14,.28,10,1,true),gl,0,-.15,0);
  [0,2.1,4.2].forEach(function(a){mesh(h,new T.CylinderGeometry(.012,.012,.6,4),wd,Math.cos(a)*.15,0,Math.sin(a)*.15);});
  var top=mesh(h,new T.ConeGeometry(.12,.24,10),sd,0,.03,0,[Math.PI,0,0]),bot=mesh(h,new T.ConeGeometry(.12,.24,10),sd,0,-.28,0),str=mesh(h,new T.CylinderGeometry(.006,.006,.28,3),sd,0,-.14,0);
  var t0=now(),spin=0;
  C.items.r6_hourglass=function(){t0=now();spin=now()+900;C.sfx('pick');C.toast('⏳ שעון החול הופך והחול הזהוב מתחיל לזרום, גרגר אחרי גרגר, כמו כל השעות שחלפו כאן.');tone(1200,.08,'sine',.04);tone(900,.1,'sine',.04,.12);};
  hit('r6_hourglass',11.2,1.3,-42.8,.5);
  ANI.push(function(t){var a=Math.min(1,(now()-t0)/30000),s=Math.max(.02,1-a);top.scale.set(s,s,s);top.position.y=.03+(1-s)*.12-.0;bot.scale.set(Math.max(.02,a),Math.max(.02,a),Math.max(.02,a));bot.position.y=-.28-(1-Math.max(.02,a))*.12+.0;str.visible=a<.99;
    var sp=Math.max(0,(spin-now())/900);h.rotation.y=sp*6.28;});
  F('obs-hourglass');
})();

/* 6. הגג: עשן עולה מארובת הלבנים; לחיצה מפיחה ענן גדול */
(function(){
  var g=grp(10.9,5.9,-47.2,0),pf=[],geo=new T.SphereGeometry(1,8,6);
  for(var i=0;i<6;i++){var m=new T.MeshBasicMaterial({color:0xb8b8c0,transparent:true,opacity:.3,depthWrite:false});var o=mesh(g,geo,m,(i%2?.22:-.22),0,0);pf.push(o);}
  var k0=0;
  C.items.r6_smoke=function(){k0=now()+2600;C.sfx('chat');C.toast('💨 פוף! מהארובה בורח ענן עשן ובו ריח של סופגניות חמות מהמטבח שלמטה.');tone(220,.5,'sine',.04);tone(180,.6,'sine',.03,.2);};
  hit('r6_smoke',10.9,6.4,-47.2,.7);
  ANI.push(function(t){var k=Math.max(0,(k0-now())/2600);for(var i=0;i<6;i++){var ph=((t*.25*(1+k*1.5)+i/6)%1),o=pf[i];o.position.y=ph*1.6;o.position.x=(i%2?.22:-.22)+Math.sin(t+i)*.1*ph+ph*.3;var s=(.07+ph*.25)*(1+k*.8);o.scale.set(s,s,s);o.material.opacity=(1-ph)*(.28+k*.2);}});
  F('roof-smoke');
})();

/* 7. אולם הכניסה: שרשרת סביבונים תלויה מהקורה; לחיצה מנדנדת אותם */
(function(){
  var g=grp(1.8,2.35,-38.3,Math.PI/2),cols=[0x3a78d8,0xf0c040,0xe85a5a,0x40b070,0xf0f0f0],ds=[];
  mesh(g,new T.CylinderGeometry(.008,.008,2.2,4),M(0x6a5a3a),0,0,0,[0,0,Math.PI/2]);
  var dg=new T.ConeGeometry(.07,.1,4),bg=new T.BoxGeometry(.1,.1,.1);
  for(var i=0;i<5;i++){var p=new T.Group();p.position.set(-.9+i*.45,0,0);g.add(p);mesh(p,new T.CylinderGeometry(.004,.004,.25,3),M(0x6a5a3a),0,-.12,0);var d=new T.Group();d.position.y=-.35;p.add(d);
    mesh(d,bg,M(cols[i],.6),0,.04,0);mesh(d,dg,M(cols[i],.6),0,-.07,0,[Math.PI,0,0]);mesh(d,new T.CylinderGeometry(.01,.01,.06,4),M(0x6a5a3a),0,.13,0);ds.push(p);}
  var k0=0;
  C.items.r6_dreidelgarland=function(){k0=now()+3200;C.sfx('chat');C.toast('🎏 שרשרת הסביבונים מתנדנדת: נס, גדול, היה, שם. אפילו הסביבון הלבן מחייך.');tone(784,.2,'triangle',.04);tone(988,.2,'triangle',.04,.15);tone(1175,.3,'triangle',.04,.3);};
  hit('r6_dreidelgarland',1.8,2.0,-38.3,.9);
  ANI.push(function(t){var k=Math.max(0,(k0-now())/3200);for(var i=0;i<5;i++){ds[i].rotation.z=Math.sin(t*1.6+i*.9)*(.05+k*.35);ds[i].children[1].rotation.y=t*(.4+k*5);}});
  F('hall-dreidel-garland');
})();
}catch(e){console.warn('r6_attic',e);}
});
