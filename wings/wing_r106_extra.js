/* wing_r106_extra: ריצה 106, תוספת. (1) תיקון חפיפה: תיבת הצעצועים בחדר הילדים (f106_toychest) ישבה על העציץ, מוזזת לקיר המזרחי. (2) לוח גיר של החייט (x106_slate) ב-f2_work: הגיר מצייר חנוכייה נר אחרי נר. (4) תיאטרון צללים (x106_shadow) ב-g_stable. (5) טלפון פחיות (x106_tincan) ב-f2_nurs. (3) חוט למובייל a106_mobile שנתלה באוויר מתחת לתקרה, ובנוסף איחוד גיאומטריות זהות בין עצמי r106 (נמדד: אין שיפור ב-__perf). אין אורות. הכול ניתן לכיבוי לבדיקה: window.__x106off. */
addWing('r106_extra',function(C){
var T=C.THREE,scene=C.scene,PI=Math.PI,Y0=3.6,NOW=0;
function ERR(n,e){console.error('r106_extra '+n+': '+(e&&e.stack?e.stack:e));}
C.feat=C.feat||{};C.feats=C.feats||[];
function reg(k,room){C.feat['extra_r106_'+k]=room;C.feats.push('r106:extra-'+k);}
var API=C.extra106=C.extra106||{};
var MC={};function M(h,r,m){var k=h+'_'+r+'_'+m;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0}));}
var UB=new T.BoxGeometry(1,1,1),UC=new T.CylinderGeometry(1,1,1,10);
function bx(g,w,h,d,m,x,y,z){var o=new T.Mesh(UB,m);o.scale.set(w,h,d);o.position.set(x,y,z);g.add(o);return o;}
function cy(g,r,h,m,x,y,z){var o=new T.Mesh(UC,m);o.scale.set(r,h,r);o.position.set(x,y,z);g.add(o);return o;}
var AC=null;
function tone(f0,f1,dur,type,vol){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(vol||.05,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+.05);}catch(e){}}
function sfx(k){try{C.sfx&&C.sfx(k);}catch(e){}}
var CX=0,CZ=0,CY=0,CAM=null;
function near(x,z,r){var dx=CX-x,dz=CZ-z;return dx*dx+dz*dz<r*r;}
var A=[];

/* ---- עוקב מצלמה (כמו ב-r106 האחרים) ---- */
var spy=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));spy.frustumCulled=false;spy.userData.keep=true;spy.userData.noCull=true;scene.add(spy);
spy.onBeforeRender=function(r,s,cam){CAM=cam;CX=cam.position.x;CY=cam.position.y;CZ=cam.position.z;};

/* ---- 1. תיקון חפיפה: f106_toychest ישבה על העציץ ב-(11.2,-20.3) ---- */
try{
  var fixed=false,OLD=[11.3,Y0,-20.1],NEW=[11.42,Y0,-18.75];
  scene.children.forEach(function(r){if(fixed||!(r.userData&&r.userData.r106))return;
    r.children.forEach(function(g){if(fixed||!g.isGroup)return;
      if(Math.abs(g.position.x-OLD[0])<.01&&Math.abs(g.position.y-OLD[1])<.01&&Math.abs(g.position.z-OLD[2])<.01&&g.children.length>=5){
        g.position.set(NEW[0],NEW[1],NEW[2]);g.updateMatrixWorld(true);fixed=true;}});});
  var hitMoved=false;
  scene.children.forEach(function(o){if(o.userData&&o.userData.item==='f106_toychest'){o.position.x+=NEW[0]-OLD[0];o.position.z+=NEW[2]-OLD[2];hitMoved=true;}});
  API.chestFixed=fixed&&hitMoved;
  if(API.chestFixed)reg('toychest_fix','f2_nurs');else console.warn('r106_extra: toychest לא נמצאה');
}catch(e){ERR('chest',e);}

/* ---- 3. תיקון: מובייל הסהר (a106_mobile) נתלה 6 ס"מ מתחת לתקרה בלי חוט. מוסיפים חוט קצר שנוגע בתקרה ---- */
try{
  var mfix=false;
  scene.children.forEach(function(r){if(mfix||!(r.userData&&r.userData.r106))return;
    r.children.forEach(function(g){if(mfix||!g.isGroup)return;
      if(Math.abs(g.position.x-.55)<.01&&Math.abs(g.position.y-2.34)<.01&&Math.abs(g.position.z+37.1)<.01){
        var st=cy(g,.012,.09,M(0x3a3a46,.5,.6),0,.045,0);st.userData.x106=1;mfix=true;}});});
  API.mobileFixed=mfix;if(mfix)reg('mobile_string','attic_hall');
}catch(e){ERR('mobile',e);}

/* ---- 2. לוח הגיר של החייט (f2_work) ---- */
try{
  var SX=-10.2,SZ=-27.7,SW=160,SH=200,BN=9,ORDER=[4,8,7,6,5,3,2,1,0];
  var root=new T.Group();root.userData.keep=true;root.userData.x106=1;root.position.set(SX,Y0,SZ);root.rotation.y=0;scene.add(root);
  var wood=M(0x6a4a2a,.85),dk=M(0x4a3220,.9);
  bx(root,.05,1.5,.05,wood,-.3,.75,.04);bx(root,.05,1.5,.05,wood,.3,.75,.04);
  var bk=bx(root,.04,1.3,.04,wood,0,.65,-.32);bk.rotation.x=-.24;
  bx(root,.68,.82,.05,dk,0,1.0,0);
  bx(root,.7,.03,.09,wood,0,.58,.05);
  var tex=C.canvasTex(SW,SH,function(){}),cv=tex.image,cx=cv.getContext('2d');
  var face=new T.Mesh(new T.PlaneGeometry(.58,.72),new T.MeshBasicMaterial({map:tex}));face.position.set(0,1.0,.026);root.add(face);
  bx(root,.14,.025,.045,M(0xb08a5a,.9),.2,.6,.06);
  var chalk=cy(root,.01,.05,M(0xf4f4ee,.7),-.2,.62,.06);chalk.rotation.z=PI/2;
  var cnt=0,t0=-99,wipeT=-99,busy=false,DRAW=.9,HOLD=1.4,WIPE=.9,tt=0,lastRender=-1;
  var MSG=['🖍️ הגיר התרומם לבד וצייר נר. החייט אמר פעם שרק בלוח הזה ההזמנות מגיעות בזמן.','🖍️ עוד נר על הלוח. הלהבה נמרחה קצת, כי הגיר מתרגש.','🖍️ שלושה נרות. החייט מחק את ההזמנה לחליפה ורשם במקומה "חג".','🖍️ ארבעה. הגיר נשבע שהוא לא סופר, הוא רק מצייר.','🖍️ חמישה נרות על הלוח, ואף אחד לא נשרף.','🖍️ שישה. גם הגיר מתחיל להרגיש חם.','🖍️ שבעה נרות. כמעט שם.','🖍️ שמונה! עכשיו אפשר לעצור ולהסתכל.'];
  function slotX(i){return 22+i*(SW-44)/8;}
  function candle(i,p,done){var x=slotX(i),sh=i===4,top=sh?70:92,bot=170,y=bot-(bot-top)*Math.min(1,p/.8);
    cx.strokeStyle='#f0efe4';cx.lineWidth=5;cx.lineCap='round';cx.beginPath();cx.moveTo(x,bot);cx.lineTo(x,y);cx.stroke();
    if(p>=.8||done){var f=Math.min(1,(p-.8)/.2);if(done)f=1;cx.fillStyle='#ffd25a';cx.beginPath();cx.ellipse(x,top-9,3.5*f,7*f,0,0,7);cx.fill();}
    return [x,y];}
  function draw(p,wipe){
    cx.globalAlpha=1;cx.fillStyle='#24402f';cx.fillRect(0,0,SW,SH);
    cx.globalAlpha=.07;cx.fillStyle='#fff';for(var k=0;k<6;k++)cx.fillRect(10+k*23,20+(k*37)%120,70,18);cx.globalAlpha=1;
    cx.fillStyle='#f0efe4';cx.font='bold 17px Arial, sans-serif';cx.textAlign='center';cx.textBaseline='middle';cx.direction='rtl';cx.fillText('הזמנות החייט',SW/2,22);
    cx.strokeStyle='rgba(240,239,228,.55)';cx.lineWidth=1.5;cx.beginPath();cx.moveTo(14,36);cx.lineTo(SW-14,36);cx.stroke();
    cx.beginPath();cx.moveTo(18,172);cx.lineTo(SW-18,172);cx.stroke();
    cx.fillStyle='rgba(240,239,228,.8)';cx.font='13px Arial, sans-serif';cx.fillText(cnt>=BN&&!busy?'חג אורים שמח!':'מחר: חליפה אחת',SW/2,188);
    cx.globalAlpha=wipe!=null?Math.max(0,1-wipe):1;
    var tip=null;for(var n=0;n<cnt;n++)candle(ORDER[n],1,true);
    if(busy&&cnt<BN&&p!=null){tip=candle(ORDER[cnt],p,false);}
    cx.globalAlpha=1;tex.needsUpdate=true;return tip;}
  function chalkTo(tip){if(!tip){chalk.position.set(.2,.62,.06);chalk.rotation.set(0,0,PI/2);return;}
    chalk.position.set((tip[0]/SW-.5)*.58,1.0+(.5-tip[1]/SH)*.72,.05);chalk.rotation.set(0,0,PI/2-.5);}
  draw(0,null);
  A.push(function(t){tt=t;if(!near(SX,SZ,6))return;
    if(busy){var e=t-t0;
      if(cnt<BN&&e<DRAW){var tip=draw(e/DRAW,null);chalkTo(tip);}
      else if(cnt<BN&&e>=DRAW){cnt++;busy=false;draw(0,null);chalkTo(null);if(cnt>=BN){wipeT=t+HOLD;}}}
    else if(wipeT>-90&&t>=wipeT){var w=(t-wipeT)/WIPE;if(w<1){draw(0,w);chalk.position.set(.22-w*.5,.8,.06);}else{cnt=0;wipeT=-99;draw(0,null);chalkTo(null);}}
  });
  function click(){NOW=tt;sfx('pick');
    if(busy||wipeT>-90){tone(300,200,.08,'square',.03);C.toast('🖍️ הגיר באמצע עבודה. חכו שהוא יסיים.');return;}
    if(cnt>=BN){return;}
    t0=tt;busy=true;tone(900,650,.5,'sawtooth',.02);
    C.toast(MSG[Math.min(cnt,MSG.length-1)]);
    if(cnt===BN-1)setTimeout(function(){tone(700,1100,.3,'triangle',.04);},900);}
  C.items.x106_slate=click;
  C.atY(Y0,function(){var h=C.mkHit('x106_slate',SX,1.0,SZ+.1,.5);h.material.visible=false;});
  API.slate=function(){return {cnt:cnt,busy:busy};};
  reg('slate','f2_work');
}catch(e){ERR('slate',e);}

/* ---- 4. תיאטרון צללים (g_stable, חצר האורווה): סדין מוארח בפנס שמן, ארבע דמויות צל, לחיצה מחליפה דמות ---- */
try{
  var HX=35.7,HZ=16.3,HY=0;
  var th=new T.Group();th.userData.keep=true;th.userData.x106=1;th.position.set(HX,HY,HZ);scene.add(th);
  var tw=M(0x6a4a2a,.85),UCI=new T.CircleGeometry(1,14),USP=new T.SphereGeometry(1,10,8);
  [-.82,.82].forEach(function(x){bx(th,.05,1.7,.05,tw,x,.85,0);bx(th,.05,.04,.5,tw,x,.02,0);});
  bx(th,1.7,.05,.05,tw,0,1.62,0);bx(th,1.7,.05,.05,tw,0,.5,0);
  var stex=C.canvasTex(128,96,function(ctx,w,h){var g=ctx.createRadialGradient(w/2,h*.55,6,w/2,h/2,w*.62);g.addColorStop(0,'#fff6d0');g.addColorStop(1,'#d9a650');ctx.fillStyle=g;ctx.fillRect(0,0,w,h);});
  var sheet=new T.Mesh(new T.PlaneGeometry(1.6,1.1),new T.MeshBasicMaterial({map:stex,side:T.DoubleSide}));sheet.position.set(0,1.05,0);th.add(sheet);
  var glow=new T.Mesh(new T.PlaneGeometry(1.6,1.1),new T.MeshBasicMaterial({color:0xffc860,transparent:true,opacity:.1,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide}));glow.position.set(0,1.05,.006);th.add(glow);
  [[-.13,-.73],[.13,-.73],[-.13,-.47],[.13,-.47]].forEach(function(q){bx(th,.03,.53,.03,tw,q[0],.265,q[1]);});
  bx(th,.34,.03,.3,tw,0,.545,-.6);
  cy(th,.06,.05,M(0xb8923a,.3,.8),0,.585,-.6);
  var bulb=new T.Mesh(USP,new T.MeshBasicMaterial({color:0xffd37a}));bulb.scale.set(.05,.065,.05);bulb.position.set(0,.65,-.6);th.add(bulb);
  var DK=new T.MeshBasicMaterial({color:0x24160c,transparent:true,opacity:.9,side:T.DoubleSide,depthWrite:false});
  function el(g,sx,sy,x,y,rz){var o=new T.Mesh(UCI,DK);o.scale.set(sx,sy,1);o.position.set(x,y,0);if(rz)o.rotation.z=rz;g.add(o);return o;}
  var figs=[],parts={};
  function fig(){var g=new T.Group();g.position.set(0,1.02,.014);g.visible=false;th.add(g);figs.push(g);return g;}
  /* ארנב */
  var f0=fig();el(f0,.2,.13,0,-.1);el(f0,.095,.085,.19,.0);el(f0,.04,.04,-.21,-.1);el(f0,.07,.03,.1,-.23);el(f0,.07,.03,-.1,-.23);
  parts.ears=[0,.07].map(function(dx){var e=new T.Group();e.position.set(.15+dx,.06,0);f0.add(e);el(e,.025,.13,0,.12);return e;});
  /* ציפור */
  var f1=fig();el(f1,.17,.1,0,-.02);el(f1,.06,.06,.18,.07);el(f1,.045,.014,.26,.07);el(f1,.1,.025,-.2,-.07,.35);el(f1,.012,.07,.03,-.17);el(f1,.012,.07,-.04,-.17);
  parts.wing=new T.Group();parts.wing.position.set(-.02,.02,0);f1.add(parts.wing);el(parts.wing,.14,.045,-.06,.06,.4);
  /* כלב */
  var f2=fig();el(f2,.22,.1,0,-.05);el(f2,.08,.07,.24,.06);el(f2,.03,.07,.2,.14,-.3);el(f2,.05,.03,.32,.04);
  [-.16,-.08,.1,.18].forEach(function(x){el(f2,.022,.09,x,-.2);});
  parts.tail=new T.Group();parts.tail.position.set(-.22,0,0);f2.add(parts.tail);el(parts.tail,.015,.1,-.02,.07,.4);
  /* פרפר */
  var f3=fig();el(f3,.012,.1,0,0);
  parts.wL=new T.Group();parts.wR=new T.Group();f3.add(parts.wL);f3.add(parts.wR);
  [parts.wL,parts.wR].forEach(function(w,i){var s=i?1:-1;el(w,.12,.09,s*.12,.05,s*-.3);el(w,.09,.07,s*.09,-.06,s*.4);});
  parts.ant=el(f3,.004,.05,.012,.12,-.4);
  var idx=0,nClick=0,popT=-99;figs[0].visible=true;
  var SMSG=['🐰 על הסדין קפץ ארנב שחור והזיז אוזניים. הוא פתח בנאום על גזר, והקהל, כלומר אתם, לא ביקש.','🕊️ ציפור צללים פרשה כנפיים והתחילה לשיר. הסדין ביקש שתנקר קצת יותר חלש.','🐕 כלב צללים כשכש בזנב. הוא עוד לא הבין שהוא רק צל, ובינתיים אף אחד לא סיפר לו.','🦋 פרפר צללים התעופף על הסדין. אצל פרפרים כולם שחורים כשמכבים את האור.'];
  A.push(function(t){if(!near(HX,HZ,7))return;
    var f=1+Math.sin(t*23)*.03+Math.sin(t*9.1)*.04;bulb.scale.set(.05*f,.065*f,.05*f);glow.material.opacity=.1*f;
    var g=figs[idx],pe=t-popT,k=pe<.5?.4+.6*Math.min(1,pe/.5)*(1+.15*Math.sin(Math.min(1,pe/.5)*PI)):1;
    g.scale.set(k,k,1);g.position.x=Math.sin(t*.7)*.05;g.position.y=1.02+Math.sin(t*1.3)*.015;
    if(idx===0){parts.ears.forEach(function(e,i){e.rotation.z=Math.sin(t*3+i*1.7)*.18-.1;});}
    else if(idx===1){parts.wing.rotation.z=Math.sin(t*9)*.55;}
    else if(idx===2){parts.tail.rotation.z=Math.sin(t*10)*.5;}
    else{var w=.35+Math.abs(Math.sin(t*7))*.65;parts.wL.scale.x=w;parts.wR.scale.x=w;f3.position.y=1.02+Math.sin(t*2.2)*.05;}
  });
  C.items.x106_shadow=function(){nClick++;figs[idx].visible=false;idx=(idx+1)%figs.length;figs[idx].visible=true;popT=NOW;sfx('pick');
    tone(520+idx*90,760+idx*90,.14,'triangle',.03);C.toast(SMSG[idx]+(nClick%4===0?' (סבב שלם. הצל הקודם מבקש תוספת.)':''));};
  C.atY(HY,function(){var h=C.mkHit('x106_shadow',HX,1.0,HZ+.1,.6);h.material.visible=false;});
  API.shadow=function(){return {idx:idx,n:nClick,vis:figs.filter(function(g){return g.visible;}).length};};
  reg('shadow','g_stable');
}catch(e){ERR('shadow',e);}

/* ---- 5. טלפון פחיות (f2_nurs): שתי פחיות על ארגזונים וחוט ביניהן; לחיצה מרעידה את החוט והפחית השנייה עונה ---- */
try{
  var TY=3.6,TXA=4.2,TXB=7.6,TZ=-18.3,TCY=.5,NS=12,tg=new T.Group();tg.userData.keep=true;tg.userData.x106=1;tg.position.set(0,TY,0);scene.add(tg);
  var tw2=M(0x7a5a34,.85),tm=M(0xb8bcc4,.35,.7),tdk=M(0x23232a,.9);
  [TXA,TXB].forEach(function(x){bx(tg,.34,.4,.34,tw2,x,.2,TZ);bx(tg,.36,.025,.36,M(0x5a4024,.9),x,.405,TZ);});
  var cans=[TXA,TXB].map(function(x,i){var c=new T.Group();c.position.set(x,TCY-.015,TZ);tg.add(c);var s=i?1:-1;
    var b=cy(c,.07,.15,tm,0,0,0);b.rotation.z=PI/2;var d=cy(c,.058,.006,tdk,s*.0765,0,0);d.rotation.z=PI/2;var r2=cy(c,.073,.012,M(0x8a8e96,.4,.6),s*.07,0,0);r2.rotation.z=PI/2;
    var kn=new T.Mesh(USP,M(0xd8d8d8,.5));kn.scale.set(.012,.012,.012);kn.position.set(-s*.075,0,0);c.add(kn);return c;});
  var segs=[],SM=M(0xe8dcc0,.9),LX0=TXA+.075,LX1=TXB-.075;
  for(var si=0;si<NS;si++){var sg=new T.Mesh(UB,SM);sg.userData.sg=1;tg.add(sg);segs.push(sg);}
  var vib=-99,calls=0,vibrating=false;
  function layout(e){var amp=e>0?Math.exp(-e*1.4)*.05:0,pts=[];
    for(var i=0;i<=NS;i++){var u=i/NS,x=LX0+(LX1-LX0)*u,y=TCY-.06*4*u*(1-u),z=TZ;
      if(amp>.0004){var ph=Math.sin(e*34-u*7);y+=Math.sin(PI*u)*amp*ph;z+=Math.sin(PI*u)*amp*.6*Math.cos(e*29-u*5);}
      pts.push([x,y,z]);}
    for(var j=0;j<NS;j++){var a=pts[j],b=pts[j+1],dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],L=Math.sqrt(dx*dx+dy*dy+dz*dz),o=segs[j];
      o.rotation.order='YZX';o.rotation.set(0,Math.atan2(-dz,dx),Math.asin(dy/L));o.position.set((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2);o.scale.set(L,.006,.006);}
    cans[0].rotation.z=amp>.0004?Math.sin(e*34)*amp*1.2:0;cans[1].rotation.z=e>.25&&amp>.0004?Math.sin((e-.25)*36)*amp*1.6:0;}
  layout(-1);
  A.push(function(t){if(!near((TXA+TXB)/2,TZ,8))return;
    var e=t-vib;if(e>=0&&e<3.2){vibrating=true;layout(e);}else if(vibrating){vibrating=false;layout(-1);}});
  var TMSG=[['🥫 "הלו? כאן פחית מספר אחת, שומעים?" החוט רטט, ובצד השני נשמע קול דק: "שומעים, שומעים, רק תפסיקו לצעוק."','🥫 "מה שלומך?" "מתוח." נראה שגם החוט וגם הפחית מבינים עניין.'],['🥫 הפחית הימנית לחשה סוד לאורך ארבעה מטר של חוט. הוא הגיע שלם, מלבד המילה "סוד".','🥫 "הלו, כאן הצד הימני!" "קיבלתי, אבל נשמע לי שאתה בתוך כוס." נו, זה תקני.']];
  C.items.x106_tincan=function(hit){var side=hit&&hit.userData&&hit.userData.side?1:0;calls++;vib=NOW;sfx('pick');
    tone(side?420:330,side?300:240,.18,'triangle',.03);setTimeout(function(){tone(side?330:420,side?240:300,.18,'triangle',.025);},700);
    C.toast(TMSG[side][calls%2]);};
  C.atY(TY,function(){[TXA,TXB].forEach(function(x,i){var h=C.mkHit('x106_tincan',x,.5,TZ,.4);h.material.visible=false;if(i)h.userData.side=1;});});
  API.tin=function(){return {calls:calls,vib:vibrating};};
  reg('tincan','f2_nurs');
}catch(e){ERR('tincan',e);}

/* ---- 3. ביצועים: איחוד גיאומטריות זהות בעצמי r106 (ללא הסתרה: נמדדה ולא נתנה שיפור) ---- */
function r106Roots(){return scene.children.filter(function(o){return o.userData&&(o.userData.r106||o.userData.r106gr)&&!o.userData.x106;});}
function dedupe(){var seen={},n=0,before={},after={},nm=0;
  r106Roots().forEach(function(r){r.traverse(function(o){if(!o.isMesh||o.isInstancedMesh||o.isSkinnedMesh)return;nm++;var g=o.geometry;before[g.uuid]=1;
    var p=g.parameters;if(!p){after[g.uuid]=1;return;}
    var k;try{k=g.type+JSON.stringify(p);}catch(e){after[g.uuid]=1;return;}
    var c=seen[k];if(!c){seen[k]=g;after[g.uuid]=1;return;}
    if(c!==g){o.geometry=c;n++;try{g.dispose();}catch(e){}}});});
  return {meshes:nm,geoBefore:Object.keys(before).length,geoAfter:Object.keys(after).length,replaced:n};}
API.dedupe=dedupe;
if(!window.__x106off){
  try{API.perf=dedupe();reg('perf','all');}catch(e){ERR('perf',e);}
}
C.winAnim.push(function(t){NOW=t;for(var i=0;i<A.length;i++){try{A[i](t);}catch(e){}}});
});
