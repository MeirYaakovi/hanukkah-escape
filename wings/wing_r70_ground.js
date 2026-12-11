/* wing_r70_ground (ריצה 56): קומת הקרקע. 4 חפצים h70_. בלי אורות חדשים, גאומטריות משותפות, אנימציות רק בחדר הנוכחי. */
addWing('r70_ground',function(C){
var T=C.THREE,scene=C.scene,PI=Math.PI,MC={},A=[];
function F(id){(C.feats=C.feats||[]).push('r70:ground:'+id);C.feat=C.feat||{};}
function ERR(n,e){console.error('r70_ground '+n+': '+(e&&e.stack?e.stack:e));}
function M(h,r,m){var k=h+'_'+r+'_'+m;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0}));}
var UB=new T.BoxGeometry(1,1,1),US=new T.SphereGeometry(1,10,8),UC=new T.CylinderGeometry(1,1,1,12);
function bx(g,w,h,d,m,x,y,z){var o=new T.Mesh(UB,m);o.scale.set(w,h,d);o.position.set(x,y,z);g.add(o);return o;}
function sp(g,rx,ry,rz,m,x,y,z){var o=new T.Mesh(US,m);o.scale.set(rx,ry,rz);o.position.set(x,y,z);g.add(o);return o;}
function cy(g,rt,h,m,x,y,z){var o=new T.Mesh(UC,m);o.scale.set(rt,h,rt);o.position.set(x,y,z);g.add(o);return o;}
function grp(x,y,z,ry){var o=new T.Group();o.position.set(x,y,z);o.rotation.y=ry||0;o.userData.g14=1;o.userData.r70=1;scene.add(o);return o;}
var AC=null;
function tone(f0,f1,dur,type,vol){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(vol||.1,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+.02);}catch(e){}}
function hit(name,x,y,z,r,fn){C.items[name]=fn;C.mkHit(name,x,y,z,r);}
function reg(key,room){F(key);C.feat['ground_r70_'+key]=room;}
function rnd(n){return Math.floor(Math.random()*n);}
function sfx(k){try{C.sfx&&C.sfx(k);}catch(e){}}

/* ===== חפצים ===== */
var anim={},NOW=0;
function say(a){C.toast(a[rnd(a.length)]);}
function inRoom(id){try{var r=window.curRoom;return !r||r.id===id;}catch(e){return true;}}
/* 1. חדר ההפקה: אורגן קטן עם קליד שנלחץ מעצמו */
try{var sy=grp(-3.0,0,8.2,PI/2),sk=[],sb=0,SW=M(0xf6f1e4,.5),SBk=M(0x111111,.5);
  bx(sy,1.0,.1,.4,M(0x3b2a20,.6),0,.8,0);bx(sy,.05,.8,.05,M(0x222222,.5,.4),-.45,.4,0);bx(sy,.05,.8,.05,M(0x222222,.5,.4),.45,.4,0);bx(sy,.9,.03,.03,M(0x222222,.5,.4),0,.3,0);
  for(var u=0;u<8;u++){sk.push(bx(sy,.1,.04,.3,SW,-.4+u*.115,.88,.04));}
  for(var u=0;u<7;u++)if(u!==2&&u!==6)bx(sy,.055,.05,.17,SBk,-.4+u*.115+.058,.915,-.02);
  for(var u=0;u<3;u++)cy(sy,.025,.03,M(0xc0392b,.5),-.38+u*.1,.88,-.16);
  bx(sy,.9,.2,.04,M(0x1d1d22,.5),0,1.0,-.17).rotation.x=-.4;
  anim.sy=function(t){if(!inRoom('studio'))return;var a=Math.floor(t*(sb>t?8:2))%12;for(var u=0;u<8;u++)sk[u].position.y=(a===u?.865:.88);};
  hit('h70_synth',-3.0,.9,8.2,.7,function(){sb=NOW+2.2;sfx('pick');[0,2,4,7,4,2,0].forEach(function(n,k){setTimeout(function(){tone(262*Math.pow(2,n/12),262*Math.pow(2,n/12)*1.01,.18,'triangle',.05);},k*140);});say(['🎹 סינתיסייזר קטן. הוא ניגן לבד כל הלילה והשכנים עדיין מתלוננים.','🎹 התו האחרון קצת סוטה. הקלידן אומר: "זה בכוונה, זה ג\'אז."']);});
  reg('studio_synth','studio');}catch(e){ERR('synth',e);}
/* 2. מרפסת הבריכה הכחולה: מזרן ים מתנפח צף על המים */
try{var mt=grp(6.7,.24,-10.9,1.3),mb=0,mm=M(0xffc93c,.4);
  bx(mt,.8,.1,1.7,mm,0,.05,0);bx(mt,.82,.02,.3,M(0xffffff,.4),0,.11,-.3);bx(mt,.82,.02,.3,M(0xffffff,.4),0,.11,.3);
  sp(mt,.22,.1,.14,M(0xff6f91,.5),0,.14,-.65);bx(mt,.36,.03,.1,M(0x222222,.3),0,.2,-.62);
  anim.mt=function(t){if(!inRoom('pool_b'))return;var k=mb>t?2.5:1;mt.position.y=.24+Math.sin(t*1.2*k)*.025*k;mt.rotation.z=Math.sin(t*.9*k)*.05*k;mt.rotation.y=1.3+Math.sin(t*.4)*.12;};
  hit('h70_mattress',6.7,.3,-10.9,.9,function(){mb=NOW+2.5;sfx('pick');tone(250,180,.35,'sine',.05);say(['🛟 מזרן ים צהוב. מישהו כבר שמר עליו מקום, והוא עדיין ישן.','🛟 המזרן הזה נושא על גבו כבר שלוש שעות של "עוד רגע אני יוצא".']);});
  reg('pool_b_mattress','pool_b');}catch(e){ERR('mattress',e);}
/* 3. ארכיון: שולחן דמקה עם כלי שקופץ */
try{var ck=grp(-9.6,0,9.4,0),cp=[],ch=0,cvv=document.createElement('canvas');cvv.width=cvv.height=64;
  (function(){var x=cvv.getContext('2d');for(var r=0;r<8;r++)for(var c=0;c<8;c++){x.fillStyle=(r+c)%2?'#3a2418':'#e8d3a3';x.fillRect(c*8,r*8,8,8);}})();
  var ct=new T.CanvasTexture(cvv),cmat=new T.MeshStandardMaterial({map:ct,roughness:.7});
  cy(ck,.05,.7,M(0x5b3a24,.7),0,.35,0);cy(ck,.45,.05,M(0x6d4a30,.7),0,.72,0);
  var bd=new T.Mesh(UB,cmat);bd.scale.set(.6,.02,.6);bd.position.set(0,.76,0);ck.add(bd);
  var pr=M(0xb22a2a,.5),pw=M(0xf3ead6,.5);
  for(var u=0;u<6;u++){cy(ck,.032,.025,pr,-.225+(u%3)*.15+(u<3?0:.075),.785,u<3?-.25:-.1);cy(ck,.032,.025,pw,-.225+(u%3)*.15+(u<3?.075:0),.785,u<3?.25:.1);}
  var hp=cy(ck,.032,.025,pr,.2,.785,0.0),hb=0;
  anim.ck=function(t){if(!inRoom('archive'))return;var k=hb>t?3:.5,p=(t*k)%1;hp.position.x=(Math.floor(t*k)%2?-.2:.2)*(1-p)+(Math.floor(t*k)%2?.2:-.2)*p;hp.position.y=.785+Math.sin(p*PI)*.09;};
  hit('h70_checkers',-9.6,.8,9.4,.7,function(){hb=NOW+2.5;sfx('pick');tone(500,350,.08,'square',.05);setTimeout(function(){tone(500,350,.08,'square',.05);},160);say(['♟️ לוח דמקה פתוח באמצע משחק. מי שהיה בתור נעלם, אבל הכלי עדיין קופץ.','♟️ שני שחקנים, מהלך אחד לא גמור. גם בארכיון אנשים לא מסיימים את מה שהתחילו.']);});
  reg('archive_checkers','archive');}catch(e){ERR('checkers',e);}
/* 4. יציאת הכחולים: עגלת גלידה עם שמשייה מסתובבת */
try{var ic=grp(9.4,0,-.1,-PI/2),icb=0,icu=new T.Group(),icbell=new T.Group(),CN=new T.ConeGeometry(1,1,10);
  bx(ic,.9,.5,.6,M(0xf7f7f7,.5),0,.55,0);bx(ic,.92,.08,.62,M(0x4fc3f7,.5),0,.84,0);bx(ic,.5,.02,.5,M(0x8fd3f4,.2,.3),-.15,.9,0);
  cy(ic,.16,.05,M(0x222222,.6),-.35,.16,.32).rotation.x=PI/2;cy(ic,.16,.05,M(0x222222,.6),.35,.16,.32).rotation.x=PI/2;
  bx(ic,.04,.04,.7,M(0x777777,.4,.5),.52,.7,0);bx(ic,.04,.3,.04,M(0x777777,.4,.5),.52,.85,.34);
  cy(ic,.015,1.0,M(0x777777,.4,.5),-.3,1.35,0);
  icu.position.set(-.3,1.85,0);ic.add(icu);var cn=new T.Mesh(CN,M(0xff6f91,.6));cn.scale.set(.6,.3,.6);icu.add(cn);
  icbell.position.set(.52,1.0,-.3);ic.add(icbell);sp(icbell,.05,.06,.05,M(0xe0b04a,.3,.6),0,-.05,0);
  sp(ic,.1,.1,.1,M(0xffe0b2,.5),-.1,.99,.05);sp(ic,.1,.1,.1,M(0xf48fb1,.5),.12,.99,-.05);
  anim.ic=function(t){if(!inRoom('exit_b'))return;var k=icb>t?5:1;icu.rotation.y=t*k*.8;icbell.rotation.z=Math.sin(t*(icb>t?14:1.5))*(icb>t?.6:.1);};
  hit('h70_icecart',9.4,.9,-.1,.8,function(){icb=NOW+2.2;sfx('pick');tone(1200,1100,.4,'sine',.05);setTimeout(function(){tone(1200,1100,.4,'sine',.05);},250);say(['🍦 עגלת גלידה. המוכר הלך להביא כסף עודף ולא חזר.','🍦 "שני כדורים, בבקשה." אף אחד לא ענה, אבל הפעמון צלצל.']);});
  reg('exit_b_icecart','exit_b');}catch(e){ERR('icecart',e);}
var AL=Object.keys(anim).map(function(k){return anim[k];});
if(AL.length)C.winAnim.push(function(t){NOW=t;for(var i=0;i<AL.length;i++)AL[i](t);});
});
