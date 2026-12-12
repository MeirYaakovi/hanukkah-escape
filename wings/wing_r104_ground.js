/* wing_r104_ground: קומת הקרקע, ריצה 104. משחק חדש "חפירה בחול" (pool_b, CASTLE.r104force, CASTLE.r104games[id]) + אביזרים: סופטבוקס תלוי (studio), פעמון (tower), וו מנוף (garage), עששית (archive) - כולם תלויים מהתקרה כי הרצפה צפופה - וציפור בכלוב (exit_b). בלי אורות. */

addWing('r104_ground',function(C){
var T=C.THREE,scene=C.scene,PI=Math.PI,MC={},A=[],TRI=null;
function ERR(n,e){console.error('r104_ground '+n+': '+(e&&e.stack?e.stack:e));}
function M(h,r,m){var k=h+'_'+r+'_'+m;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0}));}
var UB=new T.BoxGeometry(1,1,1),US=new T.SphereGeometry(1,10,8),UC=new T.CylinderGeometry(1,1,1,12);
function bx(g,w,h,d,m,x,y,z){var o=new T.Mesh(UB,m);o.scale.set(w,h,d);o.position.set(x,y,z);g.add(o);return o;}
function sp(g,rx,ry,rz,m,x,y,z){var o=new T.Mesh(US,m);o.scale.set(rx,ry,rz);o.position.set(x,y,z);g.add(o);return o;}
function cy(g,rt,h,m,x,y,z){var o=new T.Mesh(UC,m);o.scale.set(rt,h,rt);o.position.set(x,y,z);g.add(o);return o;}
function grp(x,y,z,ry){var o=new T.Group();o.userData.r104gr=1;o.userData.keep=true;o.position.set(x,y,z);o.rotation.y=ry||0;scene.add(o);return o;}
var AC=null,NOW=0;
function tone(f0,f1,dur,type,vol){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(vol||.1,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+.05);}catch(e){}}
function hit(name,x,y,z,r,fn){C.items[name]=fn;C.mkHit(name,x,y,z,r);}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function sfx(k){try{C.sfx&&C.sfx(k);}catch(e){}}
function rnd(n){return Math.floor(Math.random()*n);}
function reg(key,room){C.feat=C.feat||{};C.feats=C.feats||[];C.feat['ground_r104_'+key]=room;C.feats.push('r104:ground-'+key);}
function near(x,z,r){try{var p=C.camera||camera;return Math.abs(p.position.x-x)<r&&Math.abs(p.position.z-z)<r;}catch(e){return true;}}
var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.3);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';

/* מעטפת משותפת: משחק חדש שמתחלף 50/50 עם הקיים */
function variant(id,key,build,solveFn){
  var old=C.roomGames&&C.roomGames[id],cur=null,last=null;
  var f=function(box,done){
    if(old&&!C.r104force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;if(last){last.dead=true;last.timers.forEach(clearTimeout);last.ints.forEach(clearInterval);}
    var g={dead:false,won:false,timers:[],ints:[]};last=g;g.win=function(why){if(g.won&&g.dead)return;g.won=true;g.dead=true;done(why);};
    g.later=function(f2,ms){var t=setTimeout(function(){if(!g.dead&&box.isConnected)f2();},ms);g.timers.push(t);return t;};
    g.every=function(f2,ms){var t=setInterval(function(){if(g.dead||!box.isConnected){clearInterval(t);return;}f2();},ms);g.ints.push(t);return t;};
    box.textContent='';box.style.direction='rtl';
    build(box,done,g);
  };
  f.roomId=id;f.isR104=true;
  f.solveForTest=function(box){if(cur&&cur!==f&&cur.solveForTest){return cur.solveForTest(box);}if(last&&last.solve)last.solve(box);};
  C.roomGames[id]=f;C.r104games=C.r104games||{};C.r104games[id]=f;reg('game_'+key,id);
}

/* ===== משחק: חפירה בחול (pool_b). לוח 5x5, ארבעה סרטנים מוסתרים, המספר מראה כמה סרטנים בסביבה. פותחים את כל החול הנקי ===== */
try{variant('pool_b','sanddig',function(box,done,g){
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','🏖️ חפירה בחול',box);
  el('div','font-size:14px;opacity:.85;margin-bottom:6px;text-align:center;line-height:1.4','מתחת לחול מסתתרים 4 סרטנים. כל משבצת שנחשפת מראה כמה סרטנים יש בשמונה המשבצות שסביבה. חושפים את כל המשבצות בלי סרטן. חפירה על סרטן מתחילה מחדש.',box);
  var st=el('div','text-align:center;font-size:15px;min-height:22px;margin:2px 0',null,box);
  var grid=el('div','display:grid;grid-template-columns:repeat(5,56px);gap:4px;justify-content:center;direction:ltr;margin:8px 0',null,box);
  var N=5,mine,open,bs=[],first,left;
  function nb(i){var r=(i/N)|0,c=i%N,o=[];for(var a=-1;a<=1;a++)for(var b=-1;b<=1;b++){if(!a&&!b)continue;var rr=r+a,cc=c+b;if(rr>=0&&rr<N&&cc>=0&&cc<N)o.push(rr*N+cc);}return o;}
  function cnt(i){return nb(i).filter(function(j){return mine[j];}).length;}
  function paint(){for(var i=0;i<25;i++){var b=bs[i];if(open[i]){b.textContent=mine[i]?'🦀':(cnt(i)||'');b.style.background=mine[i]?'rgba(255,80,60,.4)':'rgba(240,210,140,.25)';}else{b.textContent='';b.style.background='rgba(230,190,110,.55)';}}}
  function gen(safe){mine=[];open=[];for(var i=0;i<25;i++){mine.push(0);open.push(0);}var k=0;while(k<4){var p=rnd(25);if(mine[p]||p===safe)continue;mine[p]=1;k++;}left=21;first=safe==null;st.textContent='נותרו '+left+' משבצות נקיות';paint();}
  function dig(i){if(g.won||g.dead||open[i])return;
    if(first){gen(i);first=false;}
    if(mine[i]){open[i]=1;paint();st.textContent='🦀 סרטן! מתחילים מחדש';tone(200,120,.25,'sawtooth',.05);g.later(function(){if(!g.won)gen(null);},700);return;}
    (function fl(j){if(open[j]||mine[j])return;open[j]=1;left--;if(cnt(j)===0)nb(j).forEach(fl);})(i);
    tone(400+left*10,420+left*10,.06,'triangle',.04);paint();st.textContent='נותרו '+left+' משבצות נקיות';
    if(left<=0){st.textContent='🎉 כל החול נקי!';sfx('ok');g.later(function(){g.win('חפרתם את כל החול בלי להעיר סרטן.');},500);}}
  for(var i=0;i<25;i++)(function(i){var b=el('button',BTN+'width:56px;height:56px;font-size:22px;font-weight:bold',null,grid);bs.push(b);b.setAttribute('aria-label','משבצת '+(i+1));b.onclick=function(){dig(i);};})(i);
  gen(null);first=true;
  g.solve=function(){if(first){gen(12);first=false;}for(var i=0;i<25;i++)if(!mine[i])dig(i);};
});}catch(e){ERR('sanddig',e);}

/* ===== אביזרים ===== */
var UCONE=new T.ConeGeometry(1,1,6);
function cn(g,r,h,m,x,y,z,rx,rz){var o=new T.Mesh(UCONE,m);o.scale.set(r,h,r);o.position.set(x,y,z);o.rotation.x=rx||0;o.rotation.z=rz||0;g.add(o);return o;}

/* תלויים מהתקרה (בחדרים צפופים הרצפה תפוסה): מטוטלת מתנדנדת בלחיצה */
function pend(x,z,len,tag,toasts,snd,build,room,key){
  var pv=grp(x,3.2,z,0),sw=new T.Group();pv.add(sw);var t0=-99,amp=0;build(sw);
  A.push(function(t){if(!near(x,z,6))return;var e=t-t0;var a=e>=0&&e<6?.5*Math.exp(-e*.6)*Math.sin(e*3.4):Math.sin(t*.7+x)*.015;sw.rotation.z=a;sw.rotation.x=a*.4;});
  hit(tag,x,3.2-len*.7,z,.55,function(){t0=NOW;sfx('pick');snd();C.toast(toasts[rnd(toasts.length)]);});
  reg(key,room);}

/* 1. אולפן: סופטבוקס תלוי על כבלים */
try{pend(1.2,9.4,.7,'h104_softbox',['💡 תאורת אולפן תלויה. כשהיא מתנדנדת כולם נראים טוב לסירוגין.','💡 הסופטבוקס התנדנד. הצלם צעק "דוממו!" והיה מאוחר מדי, כבר יצאתם בתמונה.'],function(){tone(160,140,.3,'sine',.03);},function(sw){
    var bm=M(0x1a1a1a,.6);cy(sw,.008,.5,bm,-.14,-.25,0);cy(sw,.008,.5,bm,.14,-.25,0);bx(sw,.5,.04,.4,bm,0,-.52,0);bx(sw,.46,.26,.36,M(0x222222,.7),0,-.66,0);
    bx(sw,.4,.02,.32,new T.MeshStandardMaterial({color:0xfff4dc,emissive:0xffe8b0,emissiveIntensity:.5}),0,-.8,0);},'studio','studio_softbox');}catch(e){ERR('softbox',e);}

/* 2. מבוא המגדל: פעמון נחושת תלוי */
try{pend(1.8,-12.2,.6,'h104_bell',['🔔 פעמון נחושת. הוא מצלצל ברגע שמישהו אומר "רק רגע, אני בא".','🔔 דנג! הצליל התפשט במבוא והמדרגות החזירו אותו אליכם בנימוס.'],function(){tone(660,640,1.2,'sine',.06);tone(990,960,1,'sine',.03);},function(sw){
    cy(sw,.006,.3,M(0x3a2a1a,.7),0,-.15,0);bx(sw,.16,.03,.03,M(0x4a3a20,.7),0,-.31,0);
    var bl=new T.Mesh(new T.CylinderGeometry(.04,.13,.2,14,1,true),new T.MeshStandardMaterial({color:0xb87333,metalness:.85,roughness:.3,side:T.DoubleSide}));bl.position.set(0,-.43,0);sw.add(bl);sp(sw,.04,.04,.04,M(0x5a3a20,.5),0,-.55,0);},'tower','tower_bell');}catch(e){ERR('bell',e);}

/* 3. מוסך: וו שרשרת של מנוף עם חישוק */
try{pend(8.8,8.8,.9,'h104_hoist',['⛓️ וו של מנוף שרשרת. הוא נושא כל דבר, חוץ מאחריות.','⛓️ השרשרת חרקה והוו נדנד את עצמו. בטח בדיוק התעורר.'],function(){tone(140,110,.5,'sawtooth',.03);},function(sw){
    var ch=M(0x555a60,.4,.8);for(var i=0;i<8;i++){var l=bx(sw,.03,.07,.015,ch,0,-.04-i*.075,0);l.rotation.y=i%2?PI/2:0;}
    bx(sw,.14,.1,.1,M(0xd0a020,.5,.4),0,-.68,0);cy(sw,.012,.12,ch,0,-.8,0);var hk=new T.Mesh(new T.TorusGeometry(.05,.01,6,12,PI*1.4),ch);hk.position.set(0,-.9,0);hk.rotation.z=PI*1.1;sw.add(hk);},'garage','garage_hoist');}catch(e){ERR('hoist',e);}

/* 4. יציאת הכחולים: ציפור בכלוב על עמוד (צמוד לקיר המזרחי), מקפצת בלחיצה */
try{var CX=10.45,CZ=1.1,cg=grp(CX,0,CZ,0),cbird,cT0=-99;
  cy(cg,.1,.03,M(0x3a2a1a,.7),0,.015,0);cy(cg,.02,1.0,M(0x3a2a1a,.7),0,.5,0);cy(cg,.12,.03,M(0x3a2a1a,.7),0,1.0,0);
  var wire=new T.MeshStandardMaterial({color:0xc8a040,metalness:.8,roughness:.3});
  for(var ci=0;ci<10;ci++){var ca=ci*PI/5;cy(cg,.004,.38,wire,Math.cos(ca)*.12,1.2,Math.sin(ca)*.12);}
  cy(cg,.125,.015,wire,0,1.39,0);cn(cg,.13,.12,wire,0,1.47,0);cy(cg,.005,.06,wire,0,1.54,0);
  cbird=new T.Group();cbird.position.set(0,1.07,0);cg.add(cbird);sp(cbird,.04,.04,.05,M(0x3a9ad8,.6),0,.04,0);sp(cbird,.025,.025,.025,M(0x3a9ad8,.6),0,.09,.04);cn(cbird,.008,.025,M(0xf0a020,.5),0,.09,.07,PI/2);
  bx(cg,.2,.01,.01,M(0x7a5a30,.8),0,1.1,0);
  A.push(function(t){if(!near(CX,CZ,6))return;var e=t-cT0,a=e>=0&&e<1.5;cbird.position.y=1.07+(a?Math.abs(Math.sin(e*8))*.1*(1-e/1.5):0);cbird.rotation.y=a?Math.sin(e*10)*.8:Math.sin(t*.4)*.3;});
  hit('h104_birdcage',CX,1.2,CZ,.4,function(){cT0=NOW;sfx('pick');tone(1800,2400,.08,'sine',.03);tone(2200,1800,.1,'sine',.03);C.toast(['🐦 ציפור כחולה בכלוב. היא צייצה שלוש פעמים, ואחת מהן נשמעה כמו "שלום" בלי להתכוון.','🐦 הציפור קפצה, הסתובבה והתיישבה בחזרה, כאילו כלום לא קרה.'][rnd(2)]);});
  reg('exitb_birdcage','exit_b');}catch(e){ERR('birdcage',e);}

/* 5. ארכיון: עששית תלויה */
try{pend(-6.4,8.0,.8,'h104_lantern',['🏮 עששית ישנה תלויה מהתקרה. אין בה אש, ויש בה הרבה אווירה.','🏮 העששית התנדנדה וצללים של ספרים רצו על הקירות. זה היה רק ההד שלהם.'],function(){tone(520,400,.25,'triangle',.03);},function(sw){
    var ir=M(0x2a2a2a,.5,.6);cy(sw,.006,.35,ir,0,-.17,0);cy(sw,.07,.03,ir,0,-.36,0);cy(sw,.07,.03,ir,0,-.64,0);
    for(var i=0;i<4;i++){var a=i*PI/2+PI/4;cy(sw,.006,.26,ir,Math.cos(a)*.065,-.5,Math.sin(a)*.065);}
    cy(sw,.055,.24,new T.MeshStandardMaterial({color:0xffd890,emissive:0xffb040,emissiveIntensity:.45,transparent:true,opacity:.8}),0,-.5,0);cn(sw,.075,.06,ir,0,-.33,0);},'archive','archive_lantern');}catch(e){ERR('lantern',e);}

if(A.length)C.winAnim.push(function(t){NOW=t;for(var i=0;i<A.length;i++)A[i](t);});
});
