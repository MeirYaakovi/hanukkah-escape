/* wing_r14_ground (ריצה 8): קומת הקרקע. 6 חפצים חדשים: קקאו מהביל (hall), מגדל ספרים (archive), מנורת עבודה תלויה (garage),
   שלט ON AIR (studio), פעמון תחנה (exit_b), גלגל הצלה (pool_b). חומרים וגאומטריה משותפים, בלי אורות, אנימציה רק אחרי לחיצה (חוץ מאדי הקקאו). */
addWing('r14_ground',function(C){
var T=C.THREE,scene=C.scene,PI=Math.PI,MC={},A=[];
function ERR(n,e){console.error('r14_ground '+n+': '+(e&&e.stack?e.stack:e));}
function M(h,r,m){var k=h+'_'+r+'_'+m;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0}));}
var UB=new T.BoxGeometry(1,1,1),US=new T.SphereGeometry(1,10,8),UC=new T.CylinderGeometry(1,1,1,12);
function bx(g,w,h,d,m,x,y,z){var o=new T.Mesh(UB,m);o.scale.set(w,h,d);o.position.set(x,y,z);g.add(o);return o;}
function sp(g,rx,ry,rz,m,x,y,z){var o=new T.Mesh(US,m);o.scale.set(rx,ry,rz);o.position.set(x,y,z);g.add(o);return o;}
function cy(g,rt,h,m,x,y,z){var o=new T.Mesh(UC,m);o.scale.set(rt,h,rt);o.position.set(x,y,z);g.add(o);return o;}
function grp(x,y,z,ry){var o=new T.Group();o.position.set(x,y,z);o.rotation.y=ry||0;scene.add(o);return o;}
var AC=null;
function tone(f0,f1,dur,type,vol){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(vol||.1,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+.05);}catch(e){}}
function hit(name,x,y,z,r,fn){C.items[name]=fn;C.mkHit(name,x,y,z,r);}
function rnd(n){return Math.floor(Math.random()*n);}
function reg(key,room){C.feat=C.feat||{};C.feats=C.feats||[];C.feat['ground_r14_'+key]=room;C.feats.push('r14:ground-'+key);}
var R={};['hall','studio','garage','archive','tower','pool_r','pool_b','exit_r','exit_b'].forEach(function(i){R[i]=C.ridx(i);});
/* 1. סלון: ספל קקאו מהביל על שרפרף בפינה */
try{var h=R.hall,g1=grp(2.6,0,1.0,0),st=[],mu=M(0xf3ead2,.5);
  cy(g1,.22,.5,M(0x5a3a22,.8),0,.25,0);cy(g1,.25,.04,M(0x6b4423,.7),0,.52,0);
  cy(g1,.07,.1,mu,0,.6,0);cy(g1,.062,.02,M(0x4a2a14,.4),0,.655,0);bx(g1,.03,.06,.03,mu,.09,.6,0);
  var sm=M(0xffffff,1);sm.transparent=true;sm.opacity=.35;
  for(var i=0;i<3;i++){var s=sp(g1,.025,.025,.025,sm,0,.7,0);st.push(s);}
  var heat=0;
  A.push(function(t){for(var i=0;i<3;i++){var p=((t*.35+i/3)%1);st[i].position.set(Math.sin(t*2+i*2)*.03*(1+heat),.7+p*.4,0);st[i].scale.setScalar(.02+p*.03*(1+heat));}if(heat>0)heat-=.01;});
  hit('h14_cocoa',2.6,.6,1.0,.6,function(){heat=1.5;C.sfx('pick');tone(300,500,.2,'sine',.05);C.toast(['☕ קקאו חם עם מרשמלו. מישהו כבר לגם בלי לשאול.','☕ ריח של שוקולד מילא את הסלון.'][rnd(2)]);});
  reg('hall_cocoa','hall');}catch(e){ERR('cocoa',e);}
/* 2. ארכיון: מגדל ספרים נוטה, לחיצה = ניעור */
try{var a=R.archive,g2=grp(-11.8,0,8.7,.3),bk=[],cols=[0x8a2a2a,0x2a4a8a,0x2a6a3a,0xb08a2a,0x5a2a6a,0x8a4a2a],sh=0;
  for(var j=0;j<6;j++){var b=bx(g2,.5-j*.02,.1,.36,M(cols[j],.8),0,.05+j*.105,0);b.userData.bx=(j%2?1:-1)*.03*j;b.rotation.y=(j%3-1)*.18;b.position.x=b.userData.bx;bk.push(b);}
  A.push(function(t){if(sh>0){sh-=.02;for(var i=0;i<6;i++)bk[i].position.x=bk[i].userData.bx+Math.sin(t*30+i)*.03*sh;}});
  hit('h14_books',-11.8,.4,8.7,.6,function(){sh=1;C.sfx('pick');tone(150,90,.15,'square',.05);C.toast(['📚 מגדל הספרים מתנדנד… והחזיק מעמד.','📚 מלמלו מהצללים: "נא להחזיר ספרים למקומם".'][rnd(2)]);});
  reg('archive_books','archive');}catch(e){ERR('books',e);}
/* 3. מוסך: מנורת עבודה תלויה מהתקרה (אין מקום ברצפה), מתנדנדת בלחיצה */
try{var ga=R.garage,g3=grp(6.4,0,6.4,0),pen,sw3=0,bulb=new T.MeshBasicMaterial({color:0xfff2b0});
  pen=new T.Group();pen.position.set(0,3.15,0);g3.add(pen);
  cy(pen,.008,.7,M(0x222222,.6),0,-.35,0);cy(pen,.09,.1,M(0x3a3a3a,.5,.6),0,-.75,0);sp(pen,.05,.05,.05,bulb,0,-.84,0);
  A.push(function(t){if(sw3>0){sw3-=.012;pen.rotation.z=Math.sin(t*5)*.35*sw3;pen.rotation.x=Math.cos(t*4)*.2*sw3;}});
  hit('h14_worklamp',6.4,2.4,6.4,.9,function(){sw3=1;C.sfx('pick');tone(200,120,.2,'sine',.05);C.toast(['💡 מנורת העבודה מתנדנדת וצללים רוקדים על הקירות.','💡 "מי שוב נתקל במנורה?!" צועק מישהו מתחת למכונית.'][rnd(2)]);});
  reg('garage_worklamp','garage');}catch(e){ERR('worklamp',e);}
/* 4. הפקה: שלט ON AIR מעל הדלת הצפונית, נדלק וכבה */
try{var s4=R.studio,on=1,mat=new T.MeshBasicMaterial({color:0xff2a2a}),dim=M(0x401010,.8);
  var tx=C.canvasTex(256,96,function(ctx,w,h){ctx.fillStyle='#220808';ctx.fillRect(0,0,w,h);ctx.strokeStyle='#ff5050';ctx.lineWidth=5;ctx.strokeRect(5,5,w-10,h-10);ctx.fillStyle='#ff6a6a';ctx.font='bold 54px sans-serif';ctx.textAlign='center';ctx.fillText('ON AIR',w/2,66);});
  var sm4=new T.MeshBasicMaterial({map:tx}),dm=new T.MeshStandardMaterial({map:tx,color:0x331111,roughness:.9});
  var sg=new T.Mesh(new T.PlaneGeometry(.8,.3),sm4);sg.position.set(s4.cx-1.85,2.35,s4.cz+2.95);sg.rotation.y=PI;scene.add(sg);
  hit('h14_onair',s4.cx-1.85,2.2,s4.cz+2.8,.9,function(){on=!on;sg.material=on?sm4:dm;C.sfx('pick');tone(on?800:400,on?1200:200,.12,'square',.05);C.toast(on?'🔴 ON AIR - מצלמים! שקט בבקשה.':'⚫ השידור הופסק. אפשר לנשום.');});
  reg('studio_onair','studio');}catch(e){ERR('onair',e);}
/* 5. יציאת הכחולים: פעמון תחנה על עמוד */
try{var eb=R.exit_b,g5=grp(5.5,0,-2.55,0),bell,sw=0;
  cy(g5,.04,1.4,M(0x333338,.5,.5),0,.7,0);cy(g5,.14,.03,M(0x333338,.5,.5),0,.02,0);bx(g5,.3,.03,.03,M(0x333338,.5,.5),.12,1.4,0);
  bell=new T.Group();bell.position.set(.24,1.4,0);g5.add(bell);sp(bell,.1,.09,.1,M(0xc9a64a,.3,.8),0,-.1,0);bx(bell,.02,.1,.02,M(0xc9a64a,.3,.8),0,0,0);sp(bell,.02,.02,.02,M(0x222222,.5),0,-.19,0);
  A.push(function(t){if(sw>0){sw-=.015;bell.rotation.z=Math.sin(t*14)*.4*sw;}});
  hit('h14_bell',5.5,1.3,-2.55,.7,function(){sw=1;C.sfx('pick');tone(1318,1318,.5,'sine',.08);setTimeout(function(){tone(1760,1760,.4,'sine',.05);},120);C.toast(['🔔 דינג דונג! "הרכבת לקיץ יוצאת מרציף 3".','🔔 פעמון התחנה מצלצל. הנוסעים מתרגשים.'][rnd(2)]);});
  reg('exit_b_bell','exit_b');}catch(e){ERR('bell',e);}
/* 6. בריכת הכחולים: גלגל הצלה על עמוד, מקפץ בלחיצה */
try{var pb=R.pool_b,g6=grp(4.55,0,-11.4,PI/2),ring,bn=0;
  cy(g6,.04,1.3,M(0xdddddd,.5,.3),0,.65,0);cy(g6,.18,.03,M(0xdddddd,.5,.3),0,.02,0);
  ring=new T.Mesh(new T.TorusGeometry(.26,.07,8,16),M(0xf5f5f5,.6));ring.position.set(0,1.1,.06);g6.add(ring);
  for(var q=0;q<4;q++){var rr=bx(ring,.16,.15,.15,M(0xe5484d,.6),0,0,0);var ang=q*PI/2;rr.position.set(Math.cos(ang)*.26,Math.sin(ang)*.26,0);rr.rotation.z=ang;rr.scale.set(.5,1,1);}
  A.push(function(t){if(bn>0){bn-=.025;ring.position.y=1.1+Math.abs(Math.sin(t*10))*.1*bn;}});
  hit('h14_lifering',4.55,1.1,-11.4,.7,function(){bn=1;C.sfx('pick');tone(500,900,.12,'triangle',.06);C.toast(['🛟 גלגל הצלה! "אף אחד לא טובע, רק מתכוננים."','🛟 המציל מציץ מהמגדל: "בדקתם שיש מים בבריכה?"'][rnd(2)]);});
  reg('pool_b_lifering','pool_b');}catch(e){ERR('ring',e);}
if(A.length)C.winAnim.push(function(t){for(var i=0;i<A.length;i++)A[i](t);});
});
