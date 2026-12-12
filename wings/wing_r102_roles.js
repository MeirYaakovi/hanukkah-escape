/* wing_r102_roles: מתייוון: "🐇 ארנבים קופצים" (ev/r102bunny) ו"🍌 קליפת בננה" (ev/r102peel), 2 שימושים כל אחד, בלי הצטברות (אפקט פעיל חוסם חזרה).
   מארח: "☕ הפסקת קפה" (ev/r102coffee). סאונד: נקישת צנרת במרתף (b_boiler) וטקטוק מקרן סרטים (studio).
   ביצועים: הקפאת מטריצות (matrixAutoUpdate=false) לעצמים שלא זזו 1.5 שניות, עם הפשרה מיידית בשינוי; חוסך compose+multiply לכל עצם סטטי בכל פריים.
   CASTLE.roles102 = ממשק בדיקה. כל האפקטים pointer-events:none, בלי הבהוב מעל 3Hz, ניקוי אוטומטי. */
addWing('r102_roles',function(C){try{
  C.feat=C.feat||{};C.feats=C.feats||[];
  function reg(k,t){C.feat['roles_r102_'+k]=t||'ui';C.feats.push('r102:roles-'+k);}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function $(i){return document.getElementById(i);}
  function myTeam(){return C.me&&C.me.id?C.teamOf(C.me.id):null;}
  function tn(f,d,ty,v,w){try{if(typeof tone==='function')tone(f,d,ty,v,w);}catch(e){}}
  function isMuted(){try{return typeof muted==='function'&&muted();}catch(e){return false;}}
  function rm(e){if(e&&e.parentNode)e.parentNode.removeChild(e);}
  var API=C.roles102=C.roles102||{};
  var live={bunny:0,peel:0,coffee:0};
  function tk(){var m=C.me;m.tk=m.tk||{};if(m.tk.r102bunny==null)m.tk.r102bunny=2;if(m.tk.r102peel==null)m.tk.r102peel=2;return m.tk;}
  var st=null;function css(){if(st&&st.parentNode)return;st=el('style',null,
    '@keyframes r102run{0%{transform:translateX(-18vw)}100%{transform:translateX(118vw)}}'+
    '@keyframes r102hop{0%,100%{transform:translateY(0) scaleY(.92)}50%{transform:translateY(-15vh) scaleY(1.08)}}'+
    '@keyframes r102slide{0%{transform:translate(-30vw,0) rotate(0)}100%{transform:translate(130vw,-26vh) rotate(900deg)}}'+
    '@keyframes r102puff{0%{transform:translateY(0) scale(.5);opacity:0}15%{opacity:.8}100%{transform:translateY(-70vh) scale(1.8);opacity:0}}'+
    '@keyframes r102cup{0%{transform:translateY(60px) scale(.6);opacity:0}15%{transform:translateY(0) scale(1);opacity:1}85%{transform:translateY(0) scale(1);opacity:1}100%{transform:translateY(-30px) scale(.9);opacity:0}}',document.head);}

  /* ---- מתייוון 1: חמישה ארנבים קופצים לרוחב תחתית המסך (6.5 שניות) ---- */
  var bEl=null,bT=0;
  function bunny(){if(live.bunny)return false;css();live.bunny=1;
    bEl=el('div','position:fixed;left:0;right:0;bottom:6vh;height:20vh;z-index:61;pointer-events:none;overflow:hidden',null,document.body);
    for(var i=0;i<5;i++){var o=el('div','position:absolute;left:0;bottom:0;animation:r102run 5.6s linear '+(i*.45)+'s 1 both',null,bEl);
      el('div','font-size:'+(34+i%3*8)+'px;line-height:1;transform-origin:50% 100%;animation:r102hop .7s ease-in-out '+(i*.45)+'s 8 both','🐇',o);}
    for(var k=0;k<14;k++)tn(130+(k%3)*18,.07,'sine',.012,.35+k*.4);
    bT=setTimeout(function(){rm(bEl);bEl=null;live.bunny=0;},7200);return true;}
  API.sendBunny=function(){var t=myTeam();if(!t)return false;C.pub('ev/r102bunny',{t:t,ts:C.nowT()});return true;};
  C.evh.r102bunny=function(o){try{var t=myTeam();if(!t||(o&&o.t===t))return;if(bunny())C.toast('🐇 עדר ארנבים קופץ לכם על המסך!');}catch(e){}};
  API.bunny=bunny;reg('tk_bunny');

  /* ---- מתייוון 2: קליפת בננה ענקית מחליקה ומסתובבת על פני המסך, עם שריקת החלקה (4.8 שניות) ---- */
  var pEl=null,pT=0;
  function peel(){if(live.peel)return false;css();live.peel=1;
    pEl=el('div','position:fixed;left:0;top:0;width:100vw;height:100vh;z-index:62;pointer-events:none;overflow:hidden',null,document.body);
    var o=el('div','position:absolute;left:0;top:62%;font-size:min(34vw,150px);line-height:1;filter:drop-shadow(0 6px 5px rgba(0,0,0,.45));animation:r102slide 4.4s cubic-bezier(.3,.2,.7,.9) 1 both','🍌',pEl);
    el('div','position:absolute;left:44%;top:55%;font-size:44px;opacity:.7','💫',pEl);
    var a=isMuted()?null:ctx();
    if(a){var t0=a.currentTime,os=a.createOscillator(),g=a.createGain();os.type='sine';os.frequency.setValueAtTime(1500,t0);os.frequency.exponentialRampToValueAtTime(300,t0+1.1);
      g.gain.setValueAtTime(.0001,t0);g.gain.exponentialRampToValueAtTime(.02,t0+.05);g.gain.exponentialRampToValueAtTime(.0001,t0+1.1);os.connect(g);g.connect(a.destination);os.start(t0);os.stop(t0+1.15);}
    tn(110,.12,'square',.02,3.6);
    pT=setTimeout(function(){rm(pEl);pEl=null;live.peel=0;},5200);return true;}
  API.sendPeel=function(){var t=myTeam();if(!t)return false;C.pub('ev/r102peel',{t:t,ts:C.nowT()});return true;};
  C.evh.r102peel=function(o){try{var t=myTeam();if(!t||(o&&o.t===t))return;if(peel())C.toast('🍌 קליפת בננה מחליקה על המסך!');}catch(e){}};
  API.peel=peel;reg('tk_peel');

  /* ---- מארח: הפסקת קפה: ענני אדים עולים וספלים מופיעים אצל כולם (7 שניות) ---- */
  var cEl=null,cT=0;
  function coffee(){if(live.coffee)return false;css();live.coffee=1;
    cEl=el('div','position:fixed;inset:0;z-index:60;pointer-events:none;overflow:hidden',null,document.body);
    for(var i=0;i<9;i++)el('div','position:absolute;bottom:-6vh;left:'+(6+i*11)+'%;font-size:'+(44+i%3*14)+'px;opacity:0;animation:r102puff '+(4.2+i%4*.5)+'s ease-out '+(i*.35)+'s 1 both','☁️',cEl);
    var row=el('div','position:absolute;left:0;right:0;bottom:12vh;text-align:center;font-size:46px;line-height:1.1;animation:r102cup 6.2s ease-out 1 both',null,cEl);
    el('div','','☕ ☕ ☕',row);el('div','font:700 17px sans-serif;color:#fff;text-shadow:0 1px 5px #000;direction:rtl;margin-top:4px','הפסקת קפה! נושמים רגע ✨',row);
    [523,659,784].forEach(function(f,k){tn(f,.45,'sine',.012,k*.18);});
    cT=setTimeout(function(){rm(cEl);cEl=null;live.coffee=0;},7000);return true;}
  API.sendCoffee=function(){C.pub('ev/r102coffee',{ts:C.nowT()});coffee();C.showAnn('☕ המארח הכריז הפסקת קפה!');return true;};
  C.evh.r102coffee=function(){try{if(coffee())C.feedLine({e:'☕',n:'המארח',m:'הפסקת קפה: אדים וספלים על המסך',t:''});}catch(e){}};
  API.coffee=coffee;reg('host_coffee');

  /* ---- סאונד: שני צלילים שקטים, רק בחדר שלהם ורק כשהלשונית גלויה ---- */
  /* ac() סגור בתוך index.html; כל new AudioContext מחזיר את המופע המשותף (ראו הסקריפט הראשון בדף), ולכן יוצרים רק אם כבר קיים/אפשר */
  var AC0=null;function ctx(){try{if(!AC0||AC0.state==='closed'){var O=window.AudioContext||window.webkitAudioContext;if(!O)return null;AC0=new O();}if(AC0.state==='suspended')AC0.resume();return AC0;}catch(e){return null;}}
  function roomId(){return String((window.curRoom&&window.curRoom.id)||'');}
  function okHere(re,force){return force||(!document.hidden&&!isMuted()&&re.test(roomId()));}
  /* נקישת צנרת מתכתית בחדר הדוד: שתי נקישות רחוקות עם רטט נמוך */
  API.clank=function(force){if(!okHere(/^b_boiler$/,force)||isMuted())return false;var a=ctx();if(!a)return false;
    [0,.55].forEach(function(d,i){var t0=a.currentTime+d,o=a.createOscillator(),o2=a.createOscillator(),g=a.createGain();
      o.type='triangle';o.frequency.setValueAtTime(i?310:260,t0);o.frequency.exponentialRampToValueAtTime(i?170:150,t0+.35);
      o2.type='sine';o2.frequency.value=i?940:780;
      g.gain.setValueAtTime(.0001,t0);g.gain.exponentialRampToValueAtTime(.009,t0+.008);g.gain.exponentialRampToValueAtTime(.0001,t0+.45);
      o.connect(g);o2.connect(g);g.connect(a.destination);o.start(t0);o2.start(t0);o.stop(t0+.5);o2.stop(t0+.5);});
    return true;};
  /* מקרן סרטים ברקע באולפן: טקטוק מכני של ~16 פריימים לשנייה במשך 2.2 שניות, שקט מאוד */
  API.projector=function(force){if(!okHere(/^studio$/,force)||isMuted())return false;var a=ctx();if(!a)return false;
    var t0=a.currentTime,g=a.createGain(),o=a.createOscillator(),l=a.createOscillator(),lg=a.createGain();
    o.type='square';o.frequency.value=90;l.type='square';l.frequency.value=16;lg.gain.value=.0035;
    g.gain.setValueAtTime(.0001,t0);g.gain.linearRampToValueAtTime(.0045,t0+.3);g.gain.linearRampToValueAtTime(.0045,t0+1.9);g.gain.linearRampToValueAtTime(.0001,t0+2.3);
    l.connect(lg);lg.connect(g.gain);o.connect(g);g.connect(a.destination);o.start(t0);l.start(t0);o.stop(t0+2.4);l.stop(t0+2.4);
    return true;};
  var on=true;API.setAmbient=function(v){on=!!v;};
  setInterval(function(){try{if(!on||document.hidden||isMuted()||!C.me||!C.me.name)return;
    var r=roomId();
    if(r==='b_boiler'&&Math.random()<.2)API.clank();
    else if(r==='studio'&&Math.random()<.2)API.projector();}catch(e){}},27000);
  reg('snd_clank','snd');reg('snd_projector','snd');

  /* ---- ביצועים: הקפאת מטריצות של עצמים שלא זזים ----
     כל פריים three.js מחשב מחדש compose + multiplyMatrices לכל עצם בסצנה, גם לקירות ורהיטים שלא זזים (בפרופיל: כ-60% מזמן ה-JS של הפריים).
     עצם שלא השתנה (מיקום/סיבוב/קנה מידה/אב) 1.5 שניות מקבל matrixAutoUpdate=false; בדיקת שינוי סבבית (כ-100ms לכל עצם) מפשירה אותו מיד כשהוא זז.
     מצלמה ואורות לא מוקפאים. אפשר לכבות: CASTLE.roles102.perfOn(false) (מפשיר הכול). */
  var sc=C.scene,pOn=false,list=[],cur=0,lastBuild=0,nFrozen=0,lastT=0,FZ_MS=1500;
  function rec(o){var r=o.__f102;if(!r){r=o.__f102={px:0,py:0,pz:0,qx:0,qy:0,qz:0,qw:0,sx:0,sy:0,sz:0,par:null,t0:0,n:0,fz:false};snap(o,r);}return r;}
  function snap(o,r){var p=o.position,q=o.quaternion,s=o.scale;r.px=p.x;r.py=p.y;r.pz=p.z;r.qx=q._x;r.qy=q._y;r.qz=q._z;r.qw=q._w;r.sx=s.x;r.sy=s.y;r.sz=s.z;r.par=o.parent;}
  function same(o,r){var p=o.position,q=o.quaternion,s=o.scale;
    return p.x===r.px&&p.y===r.py&&p.z===r.pz&&q._x===r.qx&&q._y===r.qy&&q._z===r.qz&&q._w===r.qw&&s.x===r.sx&&s.y===r.sy&&s.z===r.sz&&o.parent===r.par;}
  function thaw(o,r){if(r.fz){o.matrixAutoUpdate=true;o.matrixWorldNeedsUpdate=true;r.fz=false;nFrozen--;}r.n=0;snap(o,r);}
  /* רשימת העצמים נבנית בהדרגה (עד 3000 צמתים לפריים) כל 8 שניות, כדי לא ליצור קפיצה בפריים בטלפון. גם עצמים מוסתרים נכללים: three מחשב להם מטריצות בכל פריים. */
  var bst=null,bnew=null;
  function eligible(c){return !(c.isCamera||c.isLight)&&!(c.matrixAutoUpdate===false&&!(c.__f102&&c.__f102.fz));}
  function buildStep(now,all){
    if(!bst){if(list.length&&now-lastBuild<8000)return;bst=[sc];bnew=[sc];lastBuild=now;}
    var n=0,o,i,ch,c;
    while(bst.length&&(all||n<3000)){o=bst.pop();ch=o.children;for(i=0;i<ch.length;i++){c=ch[i];if(eligible(c))bnew.push(c);bst.push(c);n++;}}
    if(!bst.length){list=bnew;bst=null;bnew=null;cur=0;}}
  function rebuild(){bst=null;lastBuild=0;buildStep(performance.now(),true);}
  function step(now,dt){
    buildStep(now,false);if(!list.length)return;
    var N=list.length,k=Math.min(N,Math.max(150,Math.ceil(N*Math.min(dt,.1)/.1))),i;
    for(i=0;i<k;i++){if(cur>=N)cur=0;var o=list[cur++],r=rec(o);
      if(same(o,r)){if(!r.fz){if(!r.n){r.t0=now;}r.n++;if(r.n>=3&&now-r.t0>=FZ_MS&&o.matrixAutoUpdate!==false){o.updateMatrix();o.matrixAutoUpdate=false;r.fz=true;nFrozen++;}}}
      else thaw(o,r);}
  }
  function setPerf(v){v=!!v;if(v===pOn)return pOn;pOn=v;
    if(!v){sc.traverse(function(o){var r=o.__f102;if(r&&r.fz){o.matrixAutoUpdate=true;o.matrixWorldNeedsUpdate=true;r.fz=false;}if(r){r.n=0;}});nFrozen=0;list=[];}
    return pOn;}
  /* הבדיקה רצה בתוך scene.updateMatrixWorld (ממש לפני חישוב המטריצות), כך שאין תלות בסדר פונקציות ה-winAnim */
  var prevU=sc.updateMatrixWorld;
  sc.updateMatrixWorld=function(f){if(pOn&&!document.hidden){var now=performance.now(),dt=lastT?(now-lastT)/1000:.016;lastT=now;try{step(now,dt);}catch(e){}}return prevU.call(this,f);};
  API.perfOn=setPerf;API.perfState=function(){return {on:pOn,frozen:nFrozen,tracked:list.length};};
  API.freezeMs=function(ms){FZ_MS=ms|0;};
  /* לבדיקות: מקפיא מיד כל עצם ברשימה שלא השתנה מאז הצילום האחרון (בלי להמתין) */
  API.freezeNow=function(){if(!pOn)return 0;rebuild();var n=0;list.forEach(function(o){var r=rec(o);if(same(o,r)&&!r.fz&&o.matrixAutoUpdate!==false){o.updateMatrix();o.matrixAutoUpdate=false;r.fz=true;nFrozen++;n++;}else if(!same(o,r))thaw(o,r);});return n;};
  /* ספירה דטרמיניסטית: כמה קריאות updateMatrix ו-multiplyMatrices קורות בפריים אחד של scene.updateMatrixWorld */
  API.countCalls=function(){var T=C.THREE,u0=T.Object3D.prototype.updateMatrix,m0=T.Matrix4.prototype.multiplyMatrices,cu=0,cm=0;
    T.Object3D.prototype.updateMatrix=function(){cu++;return u0.apply(this,arguments);};T.Matrix4.prototype.multiplyMatrices=function(){cm++;return m0.apply(this,arguments);};
    try{sc.updateMatrixWorld();}finally{T.Object3D.prototype.updateMatrix=u0;T.Matrix4.prototype.multiplyMatrices=m0;}
    return {updateMatrix:cu,multiply:cm};};
  /* A/B משולב באותו טיעון כדי לבטל רעש מכונה: N סבבים של (הפשרה, מדידה, הקפאה מיידית, מדידה); מחזיר מינימום וחציון */
  API.ab=function(rounds,N){rounds=rounds||12;N=N||40;var off=[],on=[],save=pOn;
    function run(){var t0=performance.now();for(var k=0;k<N;k++){lastT=performance.now()-16.7;sc.updateMatrixWorld();}return (performance.now()-t0)/N;}
    var cOff,cOn;
    for(var r=0;r<rounds;r++){setPerf(false);setPerf(true);run();off.push(run());API.freezeNow();run();on.push(run());}
    setPerf(false);cOff=API.countCalls();setPerf(true);API.freezeNow();sc.updateMatrixWorld();cOn=API.countCalls();
    function med(a){a=a.slice().sort(function(x,y){return x-y;});return a[a.length>>1];}
    var res={off_min:Math.min.apply(null,off),off_med:med(off),on_min:Math.min.apply(null,on),on_med:med(on),calls_off:cOff,calls_on:cOn,frozen:nFrozen,tracked:list.length};
    for(var k in res)if(typeof res[k]==='number')res[k]=Math.round(res[k]*1000)/1000;
    if(!save)setPerf(false);return res;};
  /* מדידה: N קריאות scene.updateMatrixWorld במצב הנוכחי; verify: האם מטריצות העולם זהות לחישוב מלא (מפשיר, מחשב בכוח, משווה, ומקפיא מחדש בהמשך) */
  API.bench=function(N){N=N||60;var t0=performance.now();for(var k=0;k<N;k++)sc.updateMatrixWorld();return {ms_per_call:Math.round((performance.now()-t0)/N*1000)/1000,frozen:nFrozen,tracked:list.length};};
  API.fullCheck=function(){var N;rebuild();N=list.length;for(var i=0;i<N;i++){var o=list[i],r=rec(o);if(!same(o,r))thaw(o,r);}return N;};
  API.verify=function(){var save=pOn,A=[],nodes=[];
    API.fullCheck();sc.updateMatrixWorld();
    sc.traverseVisible(function(o){nodes.push(o);A.push(o.matrixWorld.elements.slice());});
    setPerf(false);sc.updateMatrixWorld(true);
    var maxd=0,bad=0;nodes.forEach(function(o,i){var e=o.matrixWorld.elements,d=0;for(var j=0;j<16;j++){var x=Math.abs(e[j]-A[i][j]);if(x>d)d=x;}if(d>1e-6)bad++;if(d>maxd)maxd=d;});
    setPerf(save);return {nodes:nodes.length,maxDiff:maxd,mismatched:bad};};
  reg('perf_freeze_static_matrices','perf');
  setPerf(true);

  /* ---- בדיקות ---- */
  API.simulate=function(k){if(k==='bunny')bunny();else if(k==='peel')peel();else if(k==='coffee')coffee();else return false;return true;};
  API.state=function(){return {bunny:!!bEl,peel:!!pEl,coffee:!!cEl,live:live,perf:pOn};};
  API.clear=function(){[bEl,pEl,cEl].forEach(rm);bEl=pEl=cEl=null;clearTimeout(bT);clearTimeout(pT);clearTimeout(cT);live.bunny=live.peel=live.coffee=0;};

  /* ---- ממשק ---- */
  function renderTk(){try{var card=document.querySelector('#tkm .card');if(!card)return;var box=$('tkRoles102');
    if(!box){box=el('div','margin-top:6px',null,card);box.id='tkRoles102';}
    box.textContent='';var c=tk();var msg=$('tkMsg')||el('div');
    var d=el('button','','🐇 ארנבים קופצים ('+c.r102bunny+')',box);d.className='sm';d.style.cssText='display:block;margin:6px 0';d.disabled=c.r102bunny<=0;
    d.addEventListener('click',function(){if(C.tkCool())return;c.r102bunny--;C.saveMe();API.sendBunny();msg.textContent='🐇 הארנבים נשלחו לקבוצה השנייה.';renderTk();});
    var g=el('button','','🍌 קליפת בננה ('+c.r102peel+')',box);g.className='sm';g.style.cssText='display:block;margin:6px 0';g.disabled=c.r102peel<=0;
    g.addEventListener('click',function(){if(C.tkCool())return;c.r102peel--;C.saveMe();API.sendPeel();msg.textContent='🍌 הקליפה נשלחה לקבוצה השנייה.';renderTk();});
  }catch(e){console.error('r102 renderTk',e);}}
  var last=0;
  function hcool(msg){if(Date.now()-last<8000){msg.textContent='חכו '+Math.ceil((8000-(Date.now()-last))/1000)+' שניות.';return true;}last=Date.now();return false;}
  function renderHost(){try{var card=document.querySelector('#host .card');if(!card||$('hostRoles102'))return;
    var box=el('div','margin-top:8px;border-top:1px solid #8a7a5a;padding-top:6px',null,card);box.id='hostRoles102';
    var msg=el('div','min-height:18px;font-size:13px');
    var b=el('button','','☕ הפסקת קפה',box);b.className='sm';b.style.cssText='display:block;margin:6px 0';
    b.addEventListener('click',function(){if(live.coffee){msg.textContent='ההפסקה כבר מתרחשת.';return;}if(hcool(msg))return;API.sendCoffee();msg.textContent='☕ הפסקת הקפה יצאה לדרך ✓';});
    box.appendChild(msg);
  }catch(e){console.error('r102 renderHost',e);}}
  API.renderTk=renderTk;API.renderHost=renderHost;
  var tkb=$('tkb'),bh=$('bHost');
  if(tkb)tkb.addEventListener('click',function(){if(C.iAmTraitor())setTimeout(renderTk,0);});
  if(bh)bh.addEventListener('click',function(){if(C.isHost())setTimeout(renderHost,0);});
}catch(e){console.error('r102_roles',e);}});
