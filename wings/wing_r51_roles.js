/* wing_r51_roles (ריצה 51): מתייוון - "ראיית מנהרה" (ev/r51tunnel, 2 שימושים), מארח - "מקהלת חנוכה" (ev/r51choir),
   סאונד: פצפוץ אש באח בסלון ובמבוא המגדל, תיקון: כשהלשונית עוברת לרקע מוזיקת הרקע והשמע מושהים וחוזרים בחזרה (חיסכון בסוללה).
   עלות לפריים: אפס (CSS בזמן הפעלה + טיימר איטי, מכובד השתקה). */
addWing('r51_roles',function(C){try{
  C.feat=C.feat||{};C.feats=C.feats||[];
  function reg(k,t){C.feat['roles_r51_'+k]=t||'roles';C.feats.push('r51:roles-'+k);}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function $(i){return document.getElementById(i);}
  function myTeam(){return C.me&&C.me.id?C.teamOf(C.me.id):null;}
  function tn(f,d,ty,v,w){try{if(typeof tone==='function')tone(f,d,ty,v,w);}catch(e){}}
  function isMuted(){try{return typeof muted==='function'&&muted();}catch(e){return false;}}
  var API=C.roles51=C.roles51||{};
  function tk(){var m=C.me;m.tk=m.tk||{};if(m.tk.r51tunnel==null)m.tk.r51tunnel=2;return m.tk;}
  var st=null;function css(){if(st)return;st=el('style',null,'@keyframes r51tn{0%{background-size:260% 260%}100%{background-size:100% 100%}}@keyframes r51nt{0%{transform:translateY(0);opacity:0}15%{opacity:1}100%{transform:translateY(-70vh);opacity:0}}',document.head);}

  /* ---- מתייוון: "ראיית מנהרה" - מסך כמעט שחור עם חלון עגול קטן אצל הקבוצה השנייה (5 שניות, לא חוסם מגע) ---- */
  var tEl=null,tT=0;
  function tunnel(){try{css();if(tEl&&tEl.parentNode)tEl.parentNode.removeChild(tEl);
    tEl=el('div','position:fixed;inset:0;z-index:62;pointer-events:none;background:radial-gradient(circle at 50% 50%,rgba(0,0,0,0) 0,rgba(0,0,0,0) 14%,rgba(0,0,0,.93) 30%);background-position:center;background-repeat:no-repeat;animation:r51tn .8s ease-out 1 both',null,document.body);
    clearTimeout(tT);tT=setTimeout(function(){if(tEl&&tEl.parentNode)tEl.parentNode.removeChild(tEl);tEl=null;},5200);
    tn(180,.7,'sine',.02,0);tn(120,.9,'sine',.02,.3);}catch(e){}}
  API.tunnel=tunnel;
  API.sendTunnel=function(){var t=myTeam();if(!t)return false;C.pub('ev/r51tunnel',{t:t,ts:C.nowT()});return true;};
  C.evh.r51tunnel=function(o){try{var t=myTeam();if(!t||!o||o.t===t)return;tunnel();C.toast('👁️ הראייה הצטמצמה למנהרה צרה!');}catch(e){}};
  reg('tk_tunnel');

  /* ---- מארח: מקהלת חנוכה - תווים מוזהבים עולים מלמטה + שלושה קולות ---- */
  var cEl=null,cT=0;
  function choir(){try{css();if(cEl&&cEl.parentNode)cEl.parentNode.removeChild(cEl);
    cEl=el('div','position:fixed;inset:0;z-index:62;pointer-events:none;overflow:hidden',null,document.body);
    var N=['♪','♫','♩','♬'];
    for(var i=0;i<14;i++){el('div','position:absolute;bottom:-30px;left:'+(4+i*6.8)+'%;font-size:'+(22+(i%3)*8)+'px;color:#ffd76a;text-shadow:0 0 10px #ff9a1f;opacity:0;animation:r51nt '+(3+(i%4)*.4)+'s ease-out '+((i%5)*.35)+'s 1 both',N[i%4],cEl);}
    clearTimeout(cT);cT=setTimeout(function(){if(cEl&&cEl.parentNode)cEl.parentNode.removeChild(cEl);cEl=null;},5400);
    [[392,0],[494,0],[587,0],[523,.9],[659,.9],[784,.9],[587,1.8],[740,1.8],[880,1.8],[784,2.7],[988,2.7],[1175,2.7]].forEach(function(p){tn(p[0],.8,'triangle',.01,p[1]);});}catch(e){}}
  API.choir=choir;
  API.sendChoir=function(){C.pub('ev/r51choir',{ts:C.nowT()});choir();C.showAnn('🎶 המארח מזמין את כולם לשיר: מקהלת חנוכה!');return true;};
  C.evh.r51choir=function(){try{choir();C.feedLine({e:'🎶',n:'המארח',m:'מקהלת חנוכה שרה לכל הטירה!',t:''});}catch(e){}};
  reg('host_choir');

  /* ---- סאונד: פצפוץ אש באח בסלון ובמבוא המגדל ---- */
  function crackle(){for(var i=0;i<4;i++){tn(900+Math.random()*1800,.03,'square',.004+Math.random()*.004,i*.11+Math.random()*.08);}tn(70,.4,'sine',.008,0);}
  function fire(rm){return /^(hall|tower)$/i.test(rm);}
  API.crackle=function(){crackle();return true;};
  API.ambient=function(rm){rm=String(rm||'');if(fire(rm)){crackle();return'crackle';}return'';};
  var aOn=true;API.setAmbient=function(v){aOn=!!v;};
  setInterval(function(){try{if(!aOn||document.hidden||isMuted()||!C.me||!C.me.name)return;
    if(Math.random()<.6)API.ambient((window.curRoom&&window.curRoom.id)||'');}catch(e){}},5000);
  reg('snd_crackle','snd');

  /* ---- תיקון: מוזיקת הרקע ממשיכה לנגן כשהמשחק ברקע (לשונית/אפליקציה אחרת) ומרוקנת סוללה בטלפון ---- */
  var pausedByUs=false;
  function onVis(){try{
    var b=window.bgm;
    if(document.hidden){
      if(b&&!b.paused){b.pause();pausedByUs=true;}
    }else if(pausedByUs){pausedByUs=false;if(b&&!isMuted()&&typeof playBgm==='function')playBgm();}
  }catch(e){}}
  document.addEventListener('visibilitychange',onVis);
  API.visFix=onVis;
  reg('fix_bgm_hidden','fix');

  /* ---- ממשק ---- */
  function renderTk(){try{var card=document.querySelector('#tkm .card');if(!card)return;var box=$('tkRoles51');
    if(!box){box=el('div','margin-top:6px',null,card);box.id='tkRoles51';}
    box.textContent='';var c=tk();var msg=$('tkMsg')||el('div');
    var b=el('button','','👁️ ראיית מנהרה ('+c.r51tunnel+')',box);b.className='sm';b.style.cssText='display:block;margin:6px 0;min-height:48px';b.disabled=c.r51tunnel<=0;
    b.addEventListener('click',function(){if(C.tkCool())return;c.r51tunnel--;C.saveMe();API.sendTunnel();msg.textContent='👁️ ראיית המנהרה נשלחה לקבוצה השנייה.';renderTk();});
  }catch(e){console.error('r51 renderTk',e);}}
  var last=0;
  function renderHost(){try{var card=document.querySelector('#host .card');if(!card||$('hostRoles51'))return;
    var box=el('div','margin-top:8px;border-top:1px solid #8a7a5a;padding-top:6px',null,card);box.id='hostRoles51';
    var msg=el('div','min-height:18px;font-size:13px');
    var b=el('button','','🎶 מקהלת חנוכה',box);b.className='sm';b.style.cssText='display:block;margin:6px 0;min-height:48px';
    b.addEventListener('click',function(){if(Date.now()-last<10000){msg.textContent='חכו כמה שניות.';return;}last=Date.now();API.sendChoir();msg.textContent='🎶 המקהלה התחילה ✓';});
    box.appendChild(msg);
  }catch(e){console.error('r51 renderHost',e);}}
  var tkb=$('tkb'),bh=$('bHost');
  if(tkb)tkb.addEventListener('click',function(){if(C.iAmTraitor())setTimeout(renderTk,0);});
  if(bh)bh.addEventListener('click',function(){if(C.isHost())setTimeout(renderHost,0);});
}catch(e){console.error('r51_roles',e);}});
