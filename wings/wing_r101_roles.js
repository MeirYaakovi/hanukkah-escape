/* wing_r101_roles: מתייוון: "🎈 בלון ענק" (ev/r101balloon) ו"🚧 סרט חסימה" (ev/r101tape), 2 שימושים כל אחד.
   מארח: "🪅 פיניאטה" (ev/r101pinata). סאונד: צרצור עטלפים (מרתף ועליית גג), גרגור חתול (קומה שנייה).
   ביצועים: scene.updateMatrixWorld מדלג על תת-עצים שה-cullTick הסתיר (visible=false + _culled): אין צורך לחשב להם מטריצות עולם.
   כשהם חוזרים להיראות מכריחים חישוב מלא (force) ולכן התוצאה זהה לחלוטין. שום דבר לא מצויר אחרת.
   CASTLE.roles101 = ממשק בדיקה. כל האפקטים pointer-events:none, בלי הבהוב מעל 3Hz, ניקוי אוטומטי. */
addWing('r101_roles',function(C){try{
  C.feat=C.feat||{};C.feats=C.feats||[];
  function reg(k,t){C.feat['roles_r101_'+k]=t||'ui';C.feats.push('r101:roles-'+k);}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function $(i){return document.getElementById(i);}
  function myTeam(){return C.me&&C.me.id?C.teamOf(C.me.id):null;}
  function tn(f,d,ty,v,w){try{if(typeof tone==='function')tone(f,d,ty,v,w);}catch(e){}}
  function isMuted(){try{return typeof muted==='function'&&muted();}catch(e){return false;}}
  function rm(e){if(e&&e.parentNode)e.parentNode.removeChild(e);}
  var API=C.roles101=C.roles101||{};
  var live={balloon:0,tape:0,pinata:0};
  function tk(){var m=C.me;m.tk=m.tk||{};if(m.tk.r101balloon==null)m.tk.r101balloon=2;if(m.tk.r101tape==null)m.tk.r101tape=2;return m.tk;}
  var st=null;function css(){if(st&&st.parentNode)return;st=el('style',null,
    '@keyframes r101inflate{0%{transform:translate(-50%,40%) scale(.15)}70%{transform:translate(-50%,-8%) scale(1)}100%{transform:translate(-50%,-8%) scale(1.06)}}'+
    '@keyframes r101sway{0%,100%{rotate:-3deg}50%{rotate:3deg}}'+
    '@keyframes r101tapein{0%{transform:translateX(-120%) rotate(-12deg)}15%{transform:translateX(0) rotate(-12deg)}88%{transform:translateX(0) rotate(-12deg);opacity:1}100%{transform:translateX(0) rotate(-12deg);opacity:0}}'+
    '@keyframes r101tapein2{0%{transform:translateX(120%) rotate(12deg)}15%{transform:translateX(0) rotate(12deg)}88%{transform:translateX(0) rotate(12deg);opacity:1}100%{transform:translateX(0) rotate(12deg);opacity:0}}'+
    '@keyframes r101hang{0%{transform:translateY(-130%)}12%{transform:translateY(0)}90%{transform:translateY(0);opacity:1}100%{transform:translateY(-40%);opacity:0}}'+
    '@keyframes r101swing{0%,100%{transform:rotate(-14deg)}50%{transform:rotate(14deg)}}'+
    '@keyframes r101fall{0%{transform:translateY(-12vh) rotate(0)}100%{transform:translateY(112vh) rotate(540deg)}}'+
    '@keyframes r101fade{0%{opacity:0}10%{opacity:1}90%{opacity:1}100%{opacity:0}}',document.head);}

  /* ---- מתייוון 1: בלון ענק מתנפח באמצע המסך ומתפוצץ בסוף (7 שניות) ---- */
  var bEl=null,bT=0,bT2=0;
  function balloon(){css();rm(bEl);clearTimeout(bT);clearTimeout(bT2);live.balloon=1;
    bEl=el('div','position:fixed;inset:0;z-index:63;pointer-events:none;overflow:hidden',null,document.body);
    var col=['#e5484d','#3a8bd9','#e6b422','#4caf6a'][Math.floor(Math.random()*4)];
    var w=el('div','position:absolute;left:50%;bottom:0;width:min(78vw,52vh);height:min(94vw,64vh);transform-origin:50% 100%;animation:r101inflate 5.2s ease-out 1 both',null,bEl);
    var s=el('div','width:100%;height:100%;transform-origin:50% 100%;animation:r101sway 1.6s ease-in-out infinite',null,w);
    el('div','width:100%;height:84%;border-radius:50% 50% 48% 48%/58% 58% 42% 42%;background:radial-gradient(circle at 34% 28%,#fff9 0,#fff0 18%),'+col+';box-shadow:inset -14px -18px 30px rgba(0,0,0,.28);opacity:.93',null,s);
    el('div','width:0;height:0;margin:-2px auto 0;border-left:9px solid transparent;border-right:9px solid transparent;border-bottom:12px solid '+col,null,s);
    el('div','width:2px;height:12%;margin:0 auto;background:#ddd',null,s);
    for(var i=0;i<6;i++)tn(180+i*34,.5,'sine',.01,i*.7);
    bT=setTimeout(function(){tn(95,.18,'square',.03,0);tn(1800,.05,'sawtooth',.012,0);tn(500,.08,'triangle',.01,.02);rm(bEl);bEl=null;live.balloon=0;},5400);
    bT2=setTimeout(function(){live.balloon=0;},5600);}
  API.sendBalloon=function(){var t=myTeam();if(!t)return false;C.pub('ev/r101balloon',{t:t,ts:C.nowT()});return true;};
  C.evh.r101balloon=function(o){try{var t=myTeam();if(!t||o.t===t)return;balloon();C.toast('🎈 בלון ענק חוסם לכם את המסך!');}catch(e){}};
  API.balloon=balloon;reg('tk_balloon');

  /* ---- מתייוון 2: שני סרטי חסימה אלכסוניים "אסור לעבור" נכנסים מהצדדים (6.5 שניות) ---- */
  var tEl=null,tT=0;
  function tape(){css();rm(tEl);clearTimeout(tT);live.tape=1;
    tEl=el('div','position:fixed;inset:0;z-index:61;pointer-events:none;overflow:hidden',null,document.body);
    var bg='repeating-linear-gradient(45deg,#f2c500 0,#f2c500 22px,#1b1b1b 22px,#1b1b1b 44px)';
    [['30%','r101tapein','0s'],['58%','r101tapein2','.25s']].forEach(function(p){
      var d=el('div','position:absolute;left:-10%;width:120%;top:'+p[0]+';height:54px;background:'+bg+';box-shadow:0 4px 8px rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;animation:'+p[1]+' 6.5s ease-out '+p[2]+' 1 both',null,tEl);
      el('span','background:#f2c500;color:#111;font:900 20px sans-serif;padding:1px 14px;border:2px solid #111;direction:rtl;white-space:nowrap','🚧 אסור לעבור 🚧',d);});
    [220,165,220].forEach(function(f,i){tn(f,.12,'square',.012,i*.15);});
    tT=setTimeout(function(){rm(tEl);tEl=null;live.tape=0;},7300);}
  API.sendTape=function(){var t=myTeam();if(!t)return false;C.pub('ev/r101tape',{t:t,ts:C.nowT()});return true;};
  C.evh.r101tape=function(o){try{var t=myTeam();if(!t||o.t===t)return;tape();C.toast('🚧 סרט חסימה נמתח על המסך!');}catch(e){}};
  API.tape=tape;reg('tk_tape');

  /* ---- מארח: פיניאטה מתנדנדת מלמעלה, מתפוצצת אחרי 3 שניות וממטירה ממתקים אצל כולם (8 שניות) ---- */
  var pEl=null,pT=0,pT2=0;
  function pinata(){css();rm(pEl);clearTimeout(pT);clearTimeout(pT2);live.pinata=1;
    pEl=el('div','position:fixed;inset:0;z-index:62;pointer-events:none;overflow:hidden',null,document.body);
    var top=el('div','position:absolute;left:50%;top:0;margin-left:-45px;width:90px;height:34vh;animation:r101hang 3.2s ease-out 1 both;transform-origin:50% 0',null,pEl);
    var sw=el('div','width:100%;height:100%;transform-origin:50% 0;animation:r101swing .9s ease-in-out infinite',null,top);
    el('div','width:2px;height:60%;margin:0 auto;background:#7a5a30',null,sw);
    el('div','font-size:64px;text-align:center;line-height:1;filter:drop-shadow(0 4px 3px rgba(0,0,0,.5))','🪅',sw);
    for(var i=0;i<4;i++)tn(300+i*40,.09,'triangle',.012,.6+i*.55);
    pT=setTimeout(function(){
      var em=['🍬','🍭','🍫','🍩','🧸','🪙','⭐','🎊'];tn(120,.2,'square',.025,0);[1175,1568,1319,1760,1568,2093].forEach(function(f,k){tn(f,.2,'triangle',.01,k*.07);});
      for(var k=0;k<26;k++){el('div','position:absolute;top:0;left:'+(Math.random()*96)+'%;font-size:'+(20+Math.floor(Math.random()*16))+'px;animation:r101fall '+(2.6+Math.random()*2.2)+'s linear '+(Math.random()*1.4)+'s 1 both',em[k%em.length],pEl);}
    },3300);
    pT2=setTimeout(function(){rm(pEl);pEl=null;live.pinata=0;},8600);}
  API.sendPinata=function(){C.pub('ev/r101pinata',{ts:C.nowT()});pinata();C.showAnn('🪅 המארח פתח פיניאטה!');return true;};
  C.evh.r101pinata=function(){try{pinata();C.feedLine({e:'🪅',n:'המארח',m:'פיניאטה התפוצצה ומטירה ממתקים',t:''});}catch(e){}};
  API.pinata=pinata;reg('host_pinata');

  /* ---- סאונד 1: צרצור עטלפים רחוקים: שלושה צרצורים עולים-יורדים (מרתף ועליית גג) ---- */
  function ctx(){try{return typeof ac==='function'?ac():null;}catch(e){return null;}}
  API.chirp=function(){var a=ctx();if(!a||isMuted())return false;
    for(var i=0;i<3;i++){var t0=a.currentTime+i*.17+Math.random()*.05,o=a.createOscillator(),g=a.createGain();
      o.type='sine';o.frequency.setValueAtTime(5200+Math.random()*600,t0);o.frequency.exponentialRampToValueAtTime(2900,t0+.07);
      g.gain.setValueAtTime(.0001,t0);g.gain.exponentialRampToValueAtTime(.0035,t0+.01);g.gain.exponentialRampToValueAtTime(.0001,t0+.08);
      o.connect(g);g.connect(a.destination);o.start(t0);o.stop(t0+.1);}
    return true;};
  /* ---- סאונד 2: גרגור חתול רחוק בקומה שנייה: נמוך מאוד, אפנון של 22Hz (2.4 שניות) ---- */
  API.purr=function(){var a=ctx();if(!a||isMuted())return false;
    var t0=a.currentTime,o=a.createOscillator(),l=a.createOscillator(),lg=a.createGain(),g=a.createGain();
    o.type='triangle';o.frequency.value=58;l.type='sine';l.frequency.value=22;lg.gain.value=.006;
    g.gain.setValueAtTime(.0001,t0);g.gain.linearRampToValueAtTime(.008,t0+.5);g.gain.linearRampToValueAtTime(.008,t0+1.8);g.gain.linearRampToValueAtTime(.0001,t0+2.4);
    l.connect(lg);lg.connect(g.gain);o.connect(g);g.connect(a.destination);o.start(t0);l.start(t0);o.stop(t0+2.5);l.stop(t0+2.5);
    return true;};
  var on=true;API.setAmbient=function(v){on=!!v;};
  setInterval(function(){try{if(!on||document.hidden||isMuted()||!C.me||!C.me.name)return;
    var r=String((window.curRoom&&window.curRoom.id)||'');
    if((/^b_/.test(r)||/^attic/.test(r))&&Math.random()<.14)API.chirp();
    else if(/^f2_/.test(r)&&Math.random()<.14)API.purr();}catch(e){}},31000);
  reg('snd_bats','snd');reg('snd_purr','snd');

  /* ---- ביצועים: scene.updateMatrixWorld מדלג על ילדי-סצנה מוסתרים-בקאלינג ---- */
  var sc=C.scene,origU=sc&&sc.updateMatrixWorld,pOn=false,skipped=0,visitedN=0;
  function fastUpdate(force){
    if(this.matrixAutoUpdate)this.updateMatrix();
    if(this.matrixWorldNeedsUpdate||force){this.matrixWorld.copy(this.matrix);this.matrixWorldNeedsUpdate=false;force=true;}
    var ch=this.children;
    for(var i=0,n=ch.length;i<n;i++){var c=ch[i];
      if(c.visible===false&&c.userData&&c.userData._culled===true){c.__r101stale=true;skipped++;continue;}
      if(c.__r101stale){c.__r101stale=false;c.updateMatrixWorld(true);}else c.updateMatrixWorld(force);visitedN++;}
  }
  function setPerf(v){if(!sc||!origU)return false;v=!!v;if(v===pOn)return pOn;pOn=v;
    if(v)sc.updateMatrixWorld=fastUpdate;else{delete sc.updateMatrixWorld;
      /* פירוק: כל מה שדולג מסומן כדי שיחושב מחדש בפעם הבאה */
      sc.children.forEach(function(c){if(c.__r101stale){c.__r101stale=false;c.updateMatrixWorld(true);}});}
    return pOn;}
  API.perfOn=setPerf;API.perfState=function(){return {on:pOn,skipped:skipped,visited:visitedN};};
  /* מדידה: N קריאות updateMatrixWorld בלי ועם הדילוג; בדיקה שמטריצות עולם של אובייקטים נראים זהות; ספירת תת-עצים שדולגו */
  API.bench=function(N){N=N||60;var save=pOn,res={};
    function run(){var t0=performance.now();for(var k=0;k<N;k++)sc.updateMatrixWorld();return performance.now()-t0;}
    function snap(){var a=[];sc.traverse(function(o){if(o.visible)a.push(o.matrixWorld.elements.slice());});return a;}
    var cul=0,tot=0;sc.children.forEach(function(c){tot++;if(c.visible===false&&c.userData&&c.userData._culled)cul++;});
    res.topChildren=tot;res.culledTop=cul;
    setPerf(false);run();res.before_ms=Math.round(run()*100)/100;var A=snap();
    setPerf(true);run();skipped=0;res.after_ms=Math.round(run()*100)/100;res.skippedPerCall=Math.round(skipped/N);var B=snap();
    var same=A.length===B.length;for(var i=0;same&&i<A.length;i++)for(var j=0;j<16;j++)if(Math.abs(A[i][j]-B[i][j])>1e-9){same=false;break;}
    res.same=same;res.visibleObjs=A.length;setPerf(save);return res;};
  setPerf(true);reg('perf_cull_matrix_skip','perf');

  /* ---- בדיקות: simulate מפעיל את ההשפעה כאילו התקבלה מקבוצה אחרת ---- */
  API.simulate=function(k){if(k==='balloon')balloon();else if(k==='tape')tape();else if(k==='pinata')pinata();else return false;return true;};
  API.state=function(){return {balloon:!!bEl,tape:!!tEl,pinata:!!pEl,live:live,perf:pOn};};
  API.clear=function(){[bEl,tEl,pEl].forEach(rm);bEl=tEl=pEl=null;clearTimeout(bT);clearTimeout(tT);clearTimeout(pT);clearTimeout(pT2);live.balloon=live.tape=live.pinata=0;};

  /* ---- ממשק ---- */
  function renderTk(){try{var card=document.querySelector('#tkm .card');if(!card)return;var box=$('tkRoles74');
    if(!box){box=el('div','margin-top:6px',null,card);box.id='tkRoles74';}
    box.textContent='';var c=tk();var msg=$('tkMsg')||el('div');
    var d=el('button','','🎈 בלון ענק ('+c.r101balloon+')',box);d.className='sm';d.style.cssText='display:block;margin:6px 0';d.disabled=c.r101balloon<=0;
    d.addEventListener('click',function(){if(C.tkCool())return;c.r101balloon--;C.saveMe();API.sendBalloon();msg.textContent='🎈 הבלון נשלח לקבוצה השנייה.';renderTk();});
    var g=el('button','','🚧 סרט חסימה ('+c.r101tape+')',box);g.className='sm';g.style.cssText='display:block;margin:6px 0';g.disabled=c.r101tape<=0;
    g.addEventListener('click',function(){if(C.tkCool())return;c.r101tape--;C.saveMe();API.sendTape();msg.textContent='🚧 הסרט נשלח לקבוצה השנייה.';renderTk();});
  }catch(e){console.error('r101 renderTk',e);}}
  var last=0;
  function hcool(msg){if(Date.now()-last<8000){msg.textContent='חכו '+Math.ceil((8000-(Date.now()-last))/1000)+' שניות.';return true;}last=Date.now();return false;}
  function renderHost(){try{var card=document.querySelector('#host .card');if(!card||$('hostRoles74'))return;
    var box=el('div','margin-top:8px;border-top:1px solid #8a7a5a;padding-top:6px',null,card);box.id='hostRoles74';
    var msg=el('div','min-height:18px;font-size:13px');
    var b=el('button','','🪅 פיניאטה',box);b.className='sm';b.style.cssText='display:block;margin:6px 0';
    b.addEventListener('click',function(){if(hcool(msg))return;API.sendPinata();msg.textContent='🪅 הפיניאטה נפתחת ✓';});
    box.appendChild(msg);
  }catch(e){console.error('r101 renderHost',e);}}
  API.renderTk=renderTk;API.renderHost=renderHost;
  var tkb=$('tkb'),bh=$('bHost');
  if(tkb)tkb.addEventListener('click',function(){if(C.iAmTraitor())setTimeout(renderTk,0);});
  if(bh)bh.addEventListener('click',function(){if(C.isHost())setTimeout(renderHost,0);});
}catch(e){console.error('r101_roles',e);}});
