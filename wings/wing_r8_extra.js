/* wing_r8_extra (ריצה 8): שלושה חפצים חדשים - טלפון חוגה בסלון, גיטרה בחדר המוזיקה, אבוקה במסדרון המרתף.
   בלי אורות ובלי צללים, מש'ים בודדים בלבד, אנימציה זולה אחת. */
addWing('r8_extra',function(C){
var T=C.THREE,PI=Math.PI,MC={},A=[],NOW=0,AC=null;
function F(id){(C.feats=C.feats||[]).push('r8:extra:'+id);}
function M(h,r,m){var k=h+'_'+r+'_'+m;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0}));}
var UB=new T.BoxGeometry(1,1,1),US=new T.SphereGeometry(1,10,8),UC=new T.CylinderGeometry(1,1,1,12);
function bx(g,w,h,d,m,x,y,z){var o=new T.Mesh(UB,m);o.scale.set(w,h,d);o.position.set(x,y,z);g.add(o);return o;}
function sp(g,rx,ry,rz,m,x,y,z){var o=new T.Mesh(US,m);o.scale.set(rx,ry,rz);o.position.set(x,y,z);g.add(o);return o;}
function cy(g,r,h,m,x,y,z){var o=new T.Mesh(UC,m);o.scale.set(r,h,r);o.position.set(x,y,z);g.add(o);return o;}
function grp(x,y,z,ry){var o=new T.Group();o.position.set(x,y,z);o.rotation.y=ry||0;C.scene.add(o);return o;}
function tone(f0,f1,dur,type,vol,at){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime+(at||0);o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+dur);g.gain.setValueAtTime(vol||.06,t);g.gain.exponentialRampToValueAtTime(.0005,t+dur);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+.02);}catch(e){}}
function hit(name,x,y,z,r,fn){C.items[name]=fn;C.mkHit(name,x,y,z,r);}
function once(k,pts,msg){var m=C.me;if(!m)return;m.inv=m.inv||{};if(m.inv[k])return;m.inv[k]=1;m.pts=(m.pts||0)+pts;try{C.saveMe();C.refreshAll();}catch(e){}C.toast(msg);C.sfx('ok');}
function ERR(n,e){try{console.error('r8_extra '+n,e);}catch(_){}}
C.winAnim.push(function(t){NOW=t;for(var i=0;i<A.length;i++)A[i](t);});

/* 1. סלון: טלפון חוגה ישן על הקיר המערבי. לחיצה מצלצלת, הטלפון רועד והשפופרת קופצת */
try{var ph=grp(-3.3,1.4,0,PI/2),ring=0,hs;
  bx(ph,.26,.34,.05,M(0x1a1a1a,.5),0,0,0);bx(ph,.2,.2,.07,M(0x8a1a1a,.4),0,-.02,.04);
  cy(ph,.07,.02,M(0xe8e0d0,.4),0,-.02,.08).rotation.x=PI/2;
  for(var i=0;i<6;i++){var a=i*1.05;sp(ph,.012,.012,.008,M(0x111111,.6),Math.cos(a)*.05,-.02+Math.sin(a)*.05,.095);}
  hs=bx(ph,.24,.045,.06,M(0x8a1a1a,.4),0,.13,.07);sp(ph,.04,.04,.04,M(0x8a1a1a,.4),-.12,.13,.07);sp(ph,.04,.04,.04,M(0x8a1a1a,.4),.12,.13,.07);
  A.push(function(t){if(ring>0){ring-=.016;ph.rotation.z=Math.sin(t*50)*.03;hs.position.y=.13+(Math.sin(t*50)>0?.012:0);}else{ph.rotation.z=0;hs.position.y=.13;}});
  hit('r8Phone',-3.2,1.4,0,.55,function(){if(ring>0)return;ring=1.8;C.sfx('pick');for(var k=0;k<5;k++)tone(k%2?1100:880,k%2?1100:880,.12,'square',.04,k*.16);
    C.toast('☎️ הטלפון הישן מצלצל! בצד השני מישהו מנשף: "הלו? כאן המכבים. הנרות כבר דולקים?"');once('r8_phone',2,'☎️ ענית לשיחה. +2 נקודות על נימוס.');});
  F('hall-phone');}catch(e){ERR('phone',e);}

/* 2. חדר המוזיקה: גיטרה אקוסטית נשענת על הקיר המזרחי. לחיצה פורטת, המיתרים רוטטים */
try{var rm=C.ridx('f2_music'),gy=rm.y||3.6,gg=grp(11.5,gy,-27.6,-PI/2),gv=0,gb;
  var wd=M(0xb8742c,.5),dk=M(0x2a1a0e,.6);
  gb=new T.Group();gb.rotation.z=.16;gb.position.set(0,0,0);gg.add(gb);
  sp(gb,.19,.22,.06,wd,0,.28,0);sp(gb,.15,.17,.06,wd,0,.6,0);cy(gb,.06,.012,dk,0,.45,.06).rotation.x=PI/2;
  bx(gb,.045,.5,.03,dk,0,.98,0);bx(gb,.08,.12,.025,dk,0,1.28,0);
  var str=bx(gb,.012,.78,.008,M(0xdddddd,.3,.8),0,.8,.065);
  A.push(function(t){if(gv>0){gv-=.016;gb.rotation.z=.16+Math.sin(t*60)*.01*gv;str.scale.x=1+Math.sin(t*80)*gv;}else{gb.rotation.z=.16;str.scale.x=1;}});
  hit('r8Guitar',11.5,gy+.7,-27.6,.55,function(){gv=1.2;C.sfx('pick');[330,247,196,147].forEach(function(f,i){tone(f,f*.98,.9,'triangle',.06,i*.09);});
    C.toast('🎸 פריטה על גיטרה מכוונת בערך. נשמע כמו "הנרות הללו" אם מדמיינים.');});
  F('music-guitar');}catch(e){ERR('guitar',e);}

/* 3. מסדרון המרתף: אבוקה בתושבת ברזל על הקיר הצפוני, להבה מרצדת (בלי אור אמיתי) */
try{var rb=C.ridx('basement_hall'),ty=(rb.y==null?-3.6:rb.y),tg=grp(2.75,ty,18.4,0),fl=[],ft=0;
  var ir=M(0x2a2a2e,.5,.6);
  bx(tg,.14,.04,.12,ir,0,1.75,.04);cy(tg,.025,.5,M(0x5a3a1a,.8),0,1.95,.11).rotation.x=-.25;
  var ring2=cy(tg,.07,.03,ir,0,2.12,.15);
  var fm=new T.MeshBasicMaterial({color:0xff8a1a,transparent:true,opacity:.9}),fm2=new T.MeshBasicMaterial({color:0xffd24a,transparent:true,opacity:.9});
  var f1=sp(tg,.07,.16,.07,fm,0,2.27,.15),f2=sp(tg,.04,.1,.04,fm2,0,2.24,.15);
  A.push(function(t){ft=t;f1.scale.set(.07+Math.sin(t*9)*.008,.16+Math.sin(t*13)*.03,.07);f2.scale.set(.04,.1+Math.sin(t*17)*.02,.04);f1.position.x=Math.sin(t*7)*.006;});
  hit('r8Torch',2.75,ty+2.0,18.55,.55,function(){C.sfx('pick');tone(120,60,.5,'sawtooth',.04);tone(900,200,.2,'sawtooth',.02,.1);C.toast('🔥 אבוקה על הקיר. היא מפזרת צללים ריקודיים ופצפוצים של זיקוקים קטנים.');});
  F('basement-torch');}catch(e){ERR('torch',e);}
});
