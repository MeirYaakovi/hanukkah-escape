/* wing_r46_roles (ריצה 42): מתייוון - "סרט ישן" (ev/r46film, 2 שימושים), מארח - "ברכת חנוכה זוהרת" (ev/r46bless),
   סאונד: זמזום חשמלי בסטודיו/מוסך/דוד, תיקון: כפתור ✕ של חלונות נשאר גלוי כשהמקלדת פתוחה (visualViewport, אירועים בלבד).
   עלות לפריים: אפס (CSS בזמן הפעלה + טיימר איטי, מכובד השתקה). */
addWing('r46_roles',function(C){try{
  C.feat=C.feat||{};C.feats=C.feats||[];
  function reg(k,t){C.feat['roles_r46_'+k]=t||'roles';C.feats.push('r46:roles-'+k);}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function $(i){return document.getElementById(i);}
  function myTeam(){return C.me&&C.me.id?C.teamOf(C.me.id):null;}
  function tn(f,d,ty,v,w){try{if(typeof tone==='function')tone(f,d,ty,v,w);}catch(e){}}
  function isMuted(){try{return typeof muted==='function'&&muted();}catch(e){return false;}}
  var API=C.roles46=C.roles46||{};
  function tk(){var m=C.me;m.tk=m.tk||{};if(m.tk.r46film==null)m.tk.r46film=2;return m.tk;}
  var st=null;function css(){if(st)return;st=el('style',null,'@keyframes r46fl{0%,100%{opacity:.8}25%{opacity:.55}50%{opacity:.9}75%{opacity:.6}}@keyframes r46sc{0%{transform:translateX(0)}100%{transform:translateX(-40px)}}@keyframes r46gl{0%{transform:scale(.6);opacity:0}20%{transform:scale(1);opacity:1}80%{opacity:1}100%{transform:scale(1.08);opacity:0}}html.r46kb .modal.open .card>.x{position:fixed;top:6px;left:6px;z-index:60;background:#2a2218;border-radius:22px;opacity:.95}',document.head);}

  /* ---- מתייוון: "סרט ישן" - שכבת ספיה עם שריטות אנכיות אצל הקבוצה השנייה (5 שניות, לא חוסם מגע) ---- */
  var fEl=null,fT=0;
  function film(){try{css();if(fEl&&fEl.parentNode)fEl.parentNode.removeChild(fEl);
    fEl=el('div','position:fixed;inset:0;z-index:62;pointer-events:none;overflow:hidden;background:radial-gradient(circle,rgba(120,80,30,.28),rgba(30,15,0,.62));animation:r46fl .5s steps(4) infinite',null,document.body);
    el('div','position:absolute;top:0;bottom:0;left:0;width:calc(100% + 80px);background:repeating-linear-gradient(90deg,transparent 0,transparent 37px,rgba(255,240,200,.35) 37px,rgba(255,240,200,.35) 38px,transparent 38px,transparent 91px,rgba(255,240,200,.2) 91px,rgba(255,240,200,.2) 92px);animation:r46sc .25s steps(3) infinite',null,fEl);
    clearTimeout(fT);fT=setTimeout(function(){if(fEl&&fEl.parentNode)fEl.parentNode.removeChild(fEl);fEl=null;},5200);
    for(var j=0;j<10;j++){tn(95+(j%3)*7,.05,'sawtooth',.008,j*.4);}}catch(e){}}
  API.film=film;
  API.sendFilm=function(){var t=myTeam();if(!t)return false;C.pub('ev/r46film',{t:t,ts:C.nowT()});return true;};
  C.evh.r46film=function(o){try{var t=myTeam();if(!t||!o||o.t===t)return;film();C.toast('🎞️ המסך הפך לסרט ישן! שריטות וספיה');}catch(e){}};
  reg('tk_film');

  /* ---- מארח: ברכת חנוכה זוהרת - כרזה מוזהבת "חג אורים שמח" + צלצול פעמונים ---- */
  var gEl=null,gT=0;
  function bless(){try{css();if(gEl&&gEl.parentNode)gEl.parentNode.removeChild(gEl);
    gEl=el('div','position:fixed;inset:0;z-index:62;pointer-events:none;display:flex;align-items:center;justify-content:center;background:radial-gradient(circle,rgba(255,200,80,.28),rgba(0,0,0,0) 70%);animation:r46gl 4.2s ease-out 1 both',null,document.body);
    el('div','font-size:min(11vw,52px);font-weight:700;color:#ffd76a;text-shadow:0 0 18px #ff9a1f,0 2px 4px #000;text-align:center;direction:rtl;padding:0 16px','🕎 חג אורים שמח! 🕎',gEl);
    clearTimeout(gT);gT=setTimeout(function(){if(gEl&&gEl.parentNode)gEl.parentNode.removeChild(gEl);gEl=null;},4600);
    [[1047,0],[1319,.25],[1568,.5],[2093,.8],[1568,1.2],[2093,1.5]].forEach(function(p){tn(p[0],.5,'sine',.012,p[1]);});}catch(e){}}
  API.bless=bless;
  API.sendBless=function(){C.pub('ev/r46bless',{ts:C.nowT()});bless();C.showAnn('🕎 המארח מברך: חג אורים שמח!');return true;};
  C.evh.r46bless=function(){try{bless();C.feedLine({e:'🕎',n:'המארח',m:'ברכת חג אורים שמח לכל הטירה!',t:''});}catch(e){}};
  reg('host_bless');

  /* ---- סאונד: זמזום חשמלי של מנורה/שנאי בסטודיו, במוסך ובחדר הדוד ---- */
  function hum(){tn(100,.9,'sawtooth',.006,0);tn(50,1.1,'sine',.01,0);tn(150,.5,'sine',.004,.3);}
  function buzzy(rm){return /studio|garage|boiler|b_boil/i.test(rm)||/סטודיו|מוסך|דוד/.test((window.curRoom&&window.curRoom.name)||'');}
  API.hum=function(){hum();return true;};
  API.ambient=function(rm){rm=String(rm||'');if(buzzy(rm)){hum();return'hum';}return'';};
  var aOn=true;API.setAmbient=function(v){aOn=!!v;};
  setInterval(function(){try{if(!aOn||document.hidden||isMuted()||!C.me||!C.me.name)return;
    if(Math.random()<.5)API.ambient((window.curRoom&&window.curRoom.id)||'');}catch(e){}},7000);
  reg('snd_hum','snd');

  /* ---- תיקון: כפתור ✕ של חלון גולל אל מחוץ למסך כשמקלדת הווירטואלית פתוחה (נשאר ביומן הבאגים "לא תוקן") ---- */
  API.kbFix=function(){try{var v=window.visualViewport;if(!v)return false;css();
    var f=function(){document.documentElement.classList.toggle('r46kb',v.height<window.innerHeight*.75);};
    v.addEventListener('resize',f);f();return true;}catch(e){return false;}};
  API.kbFix();
  reg('fix_kbclose','fix');

  /* ---- ממשק ---- */
  function renderTk(){try{var card=document.querySelector('#tkm .card');if(!card)return;var box=$('tkRoles42');
    if(!box){box=el('div','margin-top:6px',null,card);box.id='tkRoles42';}
    box.textContent='';var c=tk();var msg=$('tkMsg')||el('div');
    var b=el('button','','🎞️ סרט ישן ('+c.r46film+')',box);b.className='sm';b.style.cssText='display:block;margin:6px 0;min-height:48px';b.disabled=c.r46film<=0;
    b.addEventListener('click',function(){if(C.tkCool())return;c.r46film--;C.saveMe();API.sendFilm();msg.textContent='🎞️ הסרט הישן נשלח לקבוצה השנייה.';renderTk();});
  }catch(e){console.error('r46 renderTk',e);}}
  var last=0;
  function renderHost(){try{var card=document.querySelector('#host .card');if(!card||$('hostRoles42'))return;
    var box=el('div','margin-top:8px;border-top:1px solid #8a7a5a;padding-top:6px',null,card);box.id='hostRoles42';
    var msg=el('div','min-height:18px;font-size:13px');
    var b=el('button','','🕎 ברכת חג אורים שמח',box);b.className='sm';b.style.cssText='display:block;margin:6px 0;min-height:48px';
    b.addEventListener('click',function(){if(Date.now()-last<10000){msg.textContent='חכו כמה שניות.';return;}last=Date.now();API.sendBless();msg.textContent='🕎 הברכה נשלחה ✓';});
    box.appendChild(msg);
  }catch(e){console.error('r46 renderHost',e);}}
  var tkb=$('tkb'),bh=$('bHost');
  if(tkb)tkb.addEventListener('click',function(){if(C.iAmTraitor())setTimeout(renderTk,0);});
  if(bh)bh.addEventListener('click',function(){if(C.isHost())setTimeout(renderHost,0);});
}catch(e){console.error('r46_roles',e);}});
