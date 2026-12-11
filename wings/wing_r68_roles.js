/* wing_r68_roles (ריצה 68): מתייוון - "💭 מחשבה מפוקפקת" (ev/r68think, 2 שימושים) ו"🎯 כוונת נודדת" (ev/r68aim, 2 שימושים),
   מארח - "🎏 דגלוני חג" (ev/r68flags, 3 שימושים) ו"🐦 שעון קוקייה" (ev/r68cuckoo, 3 שימושים),
   סאונד: מכונת כתיבה רחוקה בחדרי פנים (נדיר, שקט, מכבד השתקה),
   ביצועים: הקפאת מטריצות של רשתות סטטיות (CASTLE.roles68.freeze): רשת-עלה שלא זזה 4 שניות מפסיקה לחשב מטריצה בכל פריים,
   ונבדקת בפרוסות; ברגע שזזה היא משתחררת (ולא מוקפאת שוב אחרי שתי תזוזות). אין צילום-מסך שונה, אין אורות חדשים.
   כל האפקטים הדרגתיים (בלי הבהוב מעל 3Hz), pointer-events:none, עד 10 שניות, ניקוי אוטומטי. */
addWing('r68_roles',function(C){try{
  C.feat=C.feat||{};C.feats=C.feats||[];
  function reg(k,t){C.feat['roles_r68_'+k]=t||'roles';C.feats.push('r68:roles-'+k);}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function $(i){return document.getElementById(i);}
  function rm(e){if(e&&e.parentNode)e.parentNode.removeChild(e);}
  function myTeam(){return C.me&&C.me.id?C.teamOf(C.me.id):null;}
  function tn(f,d,ty,v,w){try{if(typeof tone==='function')tone(f,d,ty,v,w);}catch(e){}}
  function isMuted(){try{return typeof muted==='function'&&muted();}catch(e){return false;}}
  var API=C.roles68=C.roles68||{};
  function tk(){var m=C.me;m.tk=m.tk||{};
    if(m.tk.r68think==null)m.tk.r68think=2;if(m.tk.r68aim==null)m.tk.r68aim=2;
    if(m.tk.r68flags==null)m.tk.r68flags=3;if(m.tk.r68cuckoo==null)m.tk.r68cuckoo=3;return m.tk;}
  var st=null;function css(){if(st)return;st=el('style',null,
    '@keyframes r68fade{0%{opacity:0}15%{opacity:1}85%{opacity:1}100%{opacity:0}}'+
    '@keyframes r68bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}'+
    '@keyframes r68aim{0%{transform:translate(-30vw,-20vh)}25%{transform:translate(22vw,-8vh)}50%{transform:translate(-14vw,16vh)}75%{transform:translate(20vw,20vh)}100%{transform:translate(0,0)}}'+
    '@keyframes r68sway{0%,100%{transform:rotate(-2.5deg)}50%{transform:rotate(2.5deg)}}'+
    '@keyframes r68pop{0%,100%{transform:translateY(120%)}20%,45%{transform:translateY(0)}}',document.head);}

  /* ---- מתייוון 1: בועת מחשבה מפוקפקת, ענן עם משפט שנראה כאילו הוא של השחקן עצמו (8 שניות) ---- */
  var THOUGHTS=['אני די בטוח שהמתייוון הוא זה שלידי…','אולי עדיף לדלג על החידה הזו','הייתי נשבע שכבר עברתי כאן','מי השאיר פה סופגנייה? חשוד.','כדאי לסמוך על כולם, נכון?','אני לא זוכר איפה המפתח. אולי בכלל לא היה','בטח התשובה היא 7. או לא.'];
  var tEl=null,tT=0;
  function think(msg){try{css();rm(tEl);clearTimeout(tT);
    msg=msg||THOUGHTS[Math.floor(Math.random()*THOUGHTS.length)];
    tEl=el('div','position:fixed;left:0;right:0;top:14%;z-index:63;pointer-events:none;display:flex;flex-direction:column;align-items:center;opacity:0;animation:r68fade 8s ease-in-out 1 both',null,document.body);
    var b=el('div','max-width:78vw;background:#f4f4fa;color:#333;border:2px solid #9a9ab0;border-radius:28px;padding:14px 20px;font-size:17px;line-height:1.35;text-align:center;direction:rtl;box-shadow:0 4px 14px rgba(0,0,0,.35);animation:r68bob 3.2s ease-in-out infinite','💭 '+msg,tEl);
    el('div','width:16px;height:16px;border-radius:50%;background:#f4f4fa;border:2px solid #9a9ab0;margin-top:6px',null,tEl);
    el('div','width:9px;height:9px;border-radius:50%;background:#f4f4fa;border:2px solid #9a9ab0;margin-top:5px',null,tEl);
    tn(520,.35,'sine',.012,0);tn(660,.35,'sine',.012,.22);
    tT=setTimeout(function(){rm(tEl);tEl=null;},8400);return true;}catch(e){return false;}}
  API.think=think;
  API.sendThink=function(){var t=myTeam();if(!t)return false;C.pub('ev/r68think',{t:t,ts:C.nowT()});return true;};
  C.evh.r68think=function(o){try{var t=myTeam();if(!t||!o||o.t===t)return;if(think())C.toast('💭 מחשבה מפוקפקת צצה לכם בראש.');}catch(e){}};
  reg('tk_think');

  /* ---- מתייוון 2: כוונת נודדת, טבעת אדומה עם צלב שמסתובבת לאט על המסך ומסיחה את הדעת (9 שניות) ---- */
  var aEl=null,aT=0;
  function aim(){try{css();rm(aEl);clearTimeout(aT);
    aEl=el('div','position:fixed;inset:0;z-index:63;pointer-events:none;overflow:hidden;opacity:0;animation:r68fade 9s ease-in-out 1 both',null,document.body);
    var w=el('div','position:absolute;left:50%;top:50%;width:0;height:0;animation:r68aim 9s ease-in-out 1 both',null,aEl);
    el('div','position:absolute;left:-45px;top:-45px;width:90px;height:90px;border:3px solid rgba(255,60,60,.85);border-radius:50%;box-shadow:0 0 10px rgba(255,40,40,.6)',null,w);
    el('div','position:absolute;left:-62px;top:-1px;width:124px;height:2px;background:rgba(255,60,60,.85)',null,w);
    el('div','position:absolute;left:-1px;top:-62px;width:2px;height:124px;background:rgba(255,60,60,.85)',null,w);
    el('div','position:absolute;left:-4px;top:-4px;width:8px;height:8px;border-radius:50%;background:#ff3030',null,w);
    tn(1400,.12,'sine',.01,0);tn(1400,.12,'sine',.01,.6);
    aT=setTimeout(function(){rm(aEl);aEl=null;},9400);return true;}catch(e){return false;}}
  API.aim=aim;
  API.sendAim=function(){var t=myTeam();if(!t)return false;C.pub('ev/r68aim',{t:t,ts:C.nowT()});return true;};
  C.evh.r68aim=function(o){try{var t=myTeam();if(!t||!o||o.t===t)return;if(aim())C.toast('🎯 כוונת מסתובבת על המסך!');}catch(e){}};
  reg('tk_aim');

  /* ---- מארח 1: דגלוני חג, שרשרת משולשים צבעוניים נתלית בראש המסך אצל כולם ומתנדנדת לאט (10 שניות) ---- */
  var fEl=null,fT=0,COL=['#e5484d','#f0b429','#3a7bd5','#3fb27f','#9b59b6'];
  function flags(){try{css();rm(fEl);clearTimeout(fT);
    fEl=el('div','position:fixed;left:0;right:0;top:0;z-index:62;pointer-events:none;overflow:hidden;height:70px;opacity:0;animation:r68fade 10s ease-in-out 1 both',null,document.body);
    el('div','position:absolute;left:-2%;right:-2%;top:6px;height:2px;background:#d8c9a0',null,fEl);
    for(var i=0;i<12;i++){var c=COL[i%5];
      el('div','position:absolute;top:7px;left:'+(2+i*8.4)+'%;width:0;height:0;border-left:16px solid transparent;border-right:16px solid transparent;border-top:44px solid '+c+';transform-origin:50% 0;animation:r68sway '+(3+(i%3)*.4)+'s ease-in-out '+(i*.15)+'s infinite',null,fEl);}
    [523,659,784,1047].forEach(function(f,i){tn(f,.4,'triangle',.014,i*.12);});
    fT=setTimeout(function(){rm(fEl);fEl=null;},10400);return true;}catch(e){return false;}}
  API.flags=flags;
  API.sendFlags=function(){C.pub('ev/r68flags',{ts:C.nowT()});flags();C.showAnn('🎏 המארח תלה דגלוני חג בטירה!');return true;};
  C.evh.r68flags=function(){try{flags();C.feedLine({e:'🎏',n:'המארח',m:'דגלוני חג נתלו בטירה',t:''});}catch(e){}};
  reg('host_flags');

  /* ---- מארח 2: שעון קוקייה, ציפור קופצת שלוש פעמים מתחתית המסך עם "קוקו" אצל כולם (6 שניות) ---- */
  var kEl=null,kT=0;
  function cuckoo(){try{css();rm(kEl);clearTimeout(kT);
    kEl=el('div','position:fixed;left:0;right:0;bottom:0;z-index:62;pointer-events:none;overflow:hidden;height:130px;display:flex;justify-content:center;align-items:flex-end',null,document.body);
    el('div','font-size:84px;line-height:1;animation:r68pop 6s ease-in-out 1 both','🐦',kEl);
    [0,1.8,3.6].forEach(function(d){tn(880,.18,'sine',.02,d+.5);tn(698,.28,'sine',.02,d+.72);});
    kT=setTimeout(function(){rm(kEl);kEl=null;},6400);return true;}catch(e){return false;}}
  API.cuckoo=cuckoo;
  API.sendCuckoo=function(){C.pub('ev/r68cuckoo',{ts:C.nowT()});cuckoo();C.showAnn('🐦 שעון הקוקייה קורא בטירה!');return true;};
  C.evh.r68cuckoo=function(){try{cuckoo();C.feedLine({e:'🐦',n:'המארח',m:'קוקו! שעון הקוקייה של הטירה',t:''});}catch(e){}};
  reg('host_cuckoo');

  /* ---- סאונד: מכונת כתיבה רחוקה, 14-22 נקישות לא סדירות, פעמון בסוף ושורה חדשה (חדרי פנים בלבד) ---- */
  function typewriter(){var t=0,n=14+Math.floor(Math.random()*9);
    for(var i=0;i<n;i++){t+=.09+Math.random()*.12;tn(1800+Math.random()*900,.02,'square',.0035,t);}
    tn(2093,.5,'sine',.006,t+.15);tn(300,.25,'sawtooth',.003,t+.7);return n;}
  API.typewriter=function(){typewriter();return true;};
  API.ambient=function(r0){r0=String(r0||'');if(r0&&!/^(g_|garden|yard|out|exit_|pool_|roof|attic_roof)/.test(r0)){typewriter();return 'typewriter';}return '';};
  var on=true;API.setAmbient=function(v){on=!!v;};
  setInterval(function(){try{if(!on||document.hidden||isMuted()||!C.me||!C.me.name)return;
    var r=String((window.curRoom&&window.curRoom.id)||'');if(Math.random()<.14)API.ambient(r);}catch(e){}},23000);
  reg('snd_typewriter','snd');

  /* ---- ביצועים: הקפאת מטריצות של רשתות-עלה סטטיות. three מחשב מטריצה לכל אובייקט בכל פריים, גם לעשרות אלפי חפצי נוי שלא זזים ---- */
  var fz={on:true,list:[],idx:0,added:0,released:0};
  function sig(o,a){var p=o.position,q=o.quaternion,s=o.scale;
    if(!a)return [p.x,p.y,p.z,q.x,q.y,q.z,q.w,s.x,s.y,s.z];
    a[0]=p.x;a[1]=p.y;a[2]=p.z;a[3]=q.x;a[4]=q.y;a[5]=q.z;a[6]=q.w;a[7]=s.x;a[8]=s.y;a[9]=s.z;return a;}
  function same(o,a){var p=o.position,q=o.quaternion,s=o.scale;
    return a[0]===p.x&&a[1]===p.y&&a[2]===p.z&&a[3]===q.x&&a[4]===q.y&&a[5]===q.z&&a[6]===q.w&&a[7]===s.x&&a[8]===s.y&&a[9]===s.z;}
  function movingAnc(o){for(var p=o.parent,k=0;p&&k<8;p=p.parent,k++){if(p.userData&&p.userData.moving)return true;}return false;}
  function pass(){var added=0;
    C.scene.traverse(function(o){
      if(!o.isMesh||o.isSkinnedMesh||o.isInstancedMesh||o.children.length||o.frustumCulled===false)return;
      var u=o.userData;if(u.f68||u.x68>=2||!o.matrixAutoUpdate)return;
      var a=u.s68;if(!a){u.s68=sig(o);u.n68=0;return;}
      if(same(o,a)){u.n68=(u.n68|0)+1;
        if(u.n68>=2&&!movingAnc(o)){o.updateMatrix();o.matrixAutoUpdate=false;u.f68=1;fz.list.push(o);fz.added++;added++;}}
      else{sig(o,a);u.n68=0;}});
    return added;}
  function release(o){o.matrixAutoUpdate=true;o.userData.f68=0;o.userData.n68=0;o.userData.x68=(o.userData.x68|0)+1;fz.released++;}
  function check(){var L=fz.list,n=L.length;if(!n)return;var cnt=Math.max(8,Math.ceil(n/12)),i=fz.idx;
    while(cnt-->0&&L.length){if(i>=L.length)i=0;var o=L[i],u=o.userData;
      if(!o.parent||!u.f68){L[i]=L[L.length-1];L.pop();continue;}
      if(!same(o,u.s68)){release(o);L[i]=L[L.length-1];L.pop();continue;}
      i++;}
    fz.idx=i;}
  C.winAnim.push(function(){if(fz.on)check();});
  setInterval(function(){try{if(!fz.on||document.hidden||!C.me||!C.me.name)return;pass();}catch(e){}},2000);
  try{var OP=C.THREE.Object3D.prototype,oc=OP.copy;
    OP.copy=function(s,r){var x=oc.call(this,s,r);if(s&&s.userData&&s.userData.f68){this.matrixAutoUpdate=true;this.userData.f68=0;this.userData.n68=0;this.userData.x68=0;}return x;};}catch(e){}
  API.freeze=function(on){fz.on=on!==false;if(!fz.on){fz.list.forEach(function(o){o.matrixAutoUpdate=true;o.userData.f68=0;o.userData.n68=0;});fz.list.length=0;}return fz.on;};
  API.stats=function(){var m=0;C.scene.traverse(function(o){if(o.isMesh)m++;});return {frozen:fz.list.length,meshes:m,added:fz.added,released:fz.released,on:fz.on};};
  API.force=function(){var n=0;for(var i=0;i<4;i++)n+=pass();return n;};
  API.bench=function(k){k=k||20;var t0=performance.now();for(var i=0;i<k;i++)C.scene.updateMatrixWorld();return (performance.now()-t0)/k;};
  reg('perf_freeze','perf');

  /* ---- ממשק ---- */
  function renderTk(){try{var card=document.querySelector('#tkm .card');if(!card)return;var box=$('tkRoles68');
    if(!box){box=el('div','margin-top:6px',null,card);box.id='tkRoles68';}
    box.textContent='';var c=tk();var msg=$('tkMsg')||el('div');
    function row(lbl,k,fn,txt){var b=el('button','',lbl+' ('+c[k]+')',box);b.className='sm';b.style.cssText='display:block;margin:6px 0;min-height:48px';b.disabled=c[k]<=0;
      b.addEventListener('click',function(){if(C.tkCool())return;c[k]--;C.saveMe();fn();msg.textContent=txt;renderTk();});}
    row('💭 מחשבה מפוקפקת','r68think',API.sendThink,'💭 מחשבה מפוקפקת נשלחה לקבוצה השנייה.');
    row('🎯 כוונת נודדת','r68aim',API.sendAim,'🎯 כוונת נודדת נשלחה לקבוצה השנייה.');
  }catch(e){console.error('r68 renderTk',e);}}
  var last=0;
  function renderHost(){try{var card=document.querySelector('#host .card');if(!card)return;var box=$('hostRoles68');
    if(!box){box=el('div','margin-top:8px;border-top:1px solid #8a7a5a;padding-top:6px',null,card);box.id='hostRoles68';}
    box.textContent='';var c=tk();var msg=el('div','min-height:18px;font-size:13px');
    function btn(t,k,fn,m){var b=el('button','',t+' ('+c[k]+')',box);b.className='sm';b.style.cssText='display:block;margin:6px 0;min-height:48px';b.disabled=c[k]<=0;
      b.addEventListener('click',function(){if(Date.now()-last<10000){msg.textContent='חכו כמה שניות.';return;}if(c[k]<=0)return;last=Date.now();c[k]--;C.saveMe();fn();renderHost();var m2=$('hostMsg68');if(m2)m2.textContent=m;});}
    btn('🎏 דגלוני חג','r68flags',API.sendFlags,'🎏 הדגלונים נתלו ✓');btn('🐦 שעון קוקייה','r68cuckoo',API.sendCuckoo,'🐦 הקוקייה קוראת ✓');
    msg.id='hostMsg68';box.appendChild(msg);
  }catch(e){console.error('r68 renderHost',e);}}
  API.renderTk=renderTk;API.renderHost=renderHost;
  var tkb=$('tkb'),bh=$('bHost');
  if(tkb)tkb.addEventListener('click',function(){if(C.iAmTraitor())setTimeout(renderTk,0);});
  if(bh)bh.addEventListener('click',function(){if(C.isHost())setTimeout(renderHost,0);});
}catch(e){console.error('r68_roles',e);}});
