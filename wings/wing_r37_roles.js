/* wing_r37_roles (ריצה 35): מתייוון - "טשטוש" (מסך מטושטש 4 שניות), מארח - "שלג", סאונד אווירה לפי אזור (פעמונים/רוח/חריקה),
   תיקון: ניקוי שאריות אפקטי r34 (פילטר אפור/גשם סביבונים) כשהלשונית מוסתרת או נתקעו.
   עלות לפריים: אפס (פילטר CSS בזמן הפעלה + טיימרים איטיים, מכובד השתקה). */
addWing('r37_roles',function(C){try{
  C.feat=C.feat||{};C.feats=C.feats||[];
  function reg(k,t){C.feat['roles_r37_'+k]=t||'roles';C.feats.push('r37:roles-'+k);}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function $(i){return document.getElementById(i);}
  function myTeam(){return C.me&&C.me.id?C.teamOf(C.me.id):null;}
  function tn(f,d,ty,v,w){try{if(typeof tone==='function')tone(f,d,ty,v,w);}catch(e){}}
  function isMuted(){try{return typeof muted==='function'&&muted();}catch(e){return false;}}
  var API=C.roles37=C.roles37||{};
  function tk(){var m=C.me;m.tk=m.tk||{};if(m.tk.r37blur==null)m.tk.r37blur=2;return m.tk;}
  var st=null;function css(){if(st)return;st=el('style',null,'@keyframes r37snow{0%{transform:translate(0,-10vh)}50%{transform:translate(24px,50vh)}100%{transform:translate(-16px,110vh)}}',document.head);}

  /* ---- מתייוון: טשטוש - הקנבס של הקבוצה השנייה מטושטש ל-4 שניות ---- */
  var bT=0,bCv=null;
  function blur(){try{var cv=document.querySelector('canvas');if(!cv)return;bCv=cv;cv.style.filter='blur(5px)';
    clearTimeout(bT);bT=setTimeout(function(){if(bCv)bCv.style.filter='';bCv=null;},4000);
    [330,311,294,277].forEach(function(f,j){tn(f,.16,'sine',.03,j*.12);});}catch(e){}}
  API.blur=blur;
  API.sendBlur=function(){var t=myTeam();if(!t)return false;C.pub('ev/r37blur',{t:t,ts:C.nowT()});return true;};
  C.evh.r37blur=function(o){try{var t=myTeam();if(!t||!o||o.t===t)return;blur();C.toast('🌫️ הכול מטושטש! מי הזיז את המשקפיים?');}catch(e){}};
  reg('tk_blur');

  /* ---- מארח: שלג ---- */
  var sBox=null,sT=0;
  function snow(){css();if(sBox&&sBox.parentNode)sBox.parentNode.removeChild(sBox);
    sBox=el('div','position:fixed;inset:0;z-index:62;pointer-events:none;overflow:hidden',null,document.body);
    for(var i=0;i<16;i++)el('div','position:absolute;top:0;left:'+(2+i*6)+'%;font-size:'+(16+(i%4)*5)+'px;opacity:.85;animation:r37snow '+(4+(i%5)*.6)+'s linear '+(i*.2)+'s 1 both','❄️',sBox);
    clearTimeout(sT);sT=setTimeout(function(){if(sBox&&sBox.parentNode)sBox.parentNode.removeChild(sBox);sBox=null;},8000);
    [1319,1175,1047,988,880].forEach(function(f,j){tn(f,.22,'sine',.035,j*.15);});}
  API.snow=snow;
  API.sendSnow=function(){C.pub('ev/r37snow',{ts:C.nowT()});snow();C.showAnn('❄️ המארח מוריד שלג על הטירה!');return true;};
  C.evh.r37snow=function(){try{snow();C.feedLine({e:'❄️',n:'המארח',m:'יורד שלג!',t:''});}catch(e){}};
  reg('host_snow');

  /* ---- סאונד אווירה לפי אזור: פעמוני שעון (אולמות), רוח (גג/גן/מגדל), חריקת רצפה (עליית גג/מרתף) ---- */
  function chime(){[[523,0],[659,.4],[784,.8],[523,1.4]].forEach(function(p){tn(p[0],.5,'sine',.02,p[1]);});}
  function wind(){var f=180+Math.random()*60;tn(f,1.2,'sawtooth',.006,0);tn(f*1.5,1,'sine',.008,.3);}
  function creak(){var f=110+Math.random()*40;tn(f,.35,'sawtooth',.012,0);tn(f*1.25,.25,'sawtooth',.01,.2);}
  function areaOf(rm){if(/tower|roof|garden|yard|court|balcony/i.test(rm))return'wind';if(/attic|cellar|dungeon|cave|crypt|basement|b_|well/i.test(rm))return'creak';return'chime';}
  API.chime=function(){chime();return true;};API.wind=function(){wind();return true;};API.creak=function(){creak();return true;};
  API.ambient=function(rm){var a=areaOf(String(rm||''));({wind:wind,creak:creak,chime:chime})[a]();return a;};
  var aOn=true;API.setAmbient=function(v){aOn=!!v;};
  setInterval(function(){try{if(!aOn||document.hidden||isMuted()||!C.me||!C.me.name)return;
    if(Math.random()<.35)API.ambient((window.curRoom&&window.curRoom.id)||'');}catch(e){}},14000);
  reg('snd_ambient','snd');

  /* ---- תיקון: ניקוי שאריות r34 (פילטר אפור על הקנבס, גשם סביבונים) כשהלשונית מוסתרת או נתקעו > 8 שניות ---- */
  var seen=0;
  function sweep(force){try{var cv=document.querySelector('canvas');
    if(cv&&/grayscale/.test(cv.style.filter||'')){if(!seen)seen=Date.now();if(force||Date.now()-seen>8000){cv.style.filter='';seen=0;}}else seen=0;
    if(force){var k=document.querySelectorAll('body>div[style*="inset:0"]');for(var i=0;i<k.length;i++){var f=k[i].firstChild;if(f&&/r34fall/.test(f.style.animation||''))k[i].parentNode.removeChild(k[i]);}}
  }catch(e){}}
  API.sweep=sweep;
  document.addEventListener('visibilitychange',function(){if(document.hidden)sweep(true);});
  setInterval(function(){sweep(false);},4000);
  reg('fix_r34_cleanup','fix');

  /* ---- ממשק ---- */
  function renderTk(){try{var card=document.querySelector('#tkm .card');if(!card)return;var box=$('tkRoles35');
    if(!box){box=el('div','margin-top:6px',null,card);box.id='tkRoles35';}
    box.textContent='';var c=tk();var msg=$('tkMsg')||el('div');
    var b=el('button','','🌫️ טשטוש לקבוצה השנייה ('+c.r37blur+')',box);b.className='sm';b.style.cssText='display:block;margin:6px 0;min-height:48px';b.disabled=c.r37blur<=0;
    b.addEventListener('click',function(){if(C.tkCool())return;c.r37blur--;C.saveMe();API.sendBlur();msg.textContent='🌫️ הקבוצה השנייה רואה ערפל.';renderTk();});
  }catch(e){console.error('r37 renderTk',e);}}
  var last=0;
  function renderHost(){try{var card=document.querySelector('#host .card');if(!card||$('hostRoles35'))return;
    var box=el('div','margin-top:8px;border-top:1px solid #8a7a5a;padding-top:6px',null,card);box.id='hostRoles35';
    var msg=el('div','min-height:18px;font-size:13px');
    var b=el('button','','❄️ שלג על הטירה',box);b.className='sm';b.style.cssText='display:block;margin:6px 0;min-height:48px';
    b.addEventListener('click',function(){if(Date.now()-last<10000){msg.textContent='חכו כמה שניות.';return;}last=Date.now();API.sendSnow();msg.textContent='❄️ יורד שלג ✓';});
    box.appendChild(msg);
  }catch(e){console.error('r37 renderHost',e);}}
  var tkb=$('tkb'),bh=$('bHost');
  if(tkb)tkb.addEventListener('click',function(){if(C.iAmTraitor())setTimeout(renderTk,0);});
  if(bh)bh.addEventListener('click',function(){if(C.isHost())setTimeout(renderHost,0);});
}catch(e){console.error('r37_roles',e);}});
