/* wing_r50_roles: מתייוון: גל חום + מסכות מרחפות. מארח: עפיפונים. סאונד: יללת זאב רחוקה (גן/בריכה/מגדל), תקתוק שעון עתיק (היכלים).
   ביצועים (scene.visible): בזמן שמסך הפתיחה מכסה את הקנבס (אחרי שמדידת האיכות הסתיימה) לא מרנדרים את הסצנה - חוסך GPU וסוללה בטלפון.
   עלות לפריים בזמן משחק: אפס (CSS בזמן הפעלה + טיימר איטי). */
addWing('r50_roles',function(C){try{
  C.feat=C.feat||{};C.feats=C.feats||[];
  function reg(k,t){C.feat['roles_r50_'+k]=t||'ui';C.feats.push('r50:roles-'+k);}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function $(i){return document.getElementById(i);}
  function myTeam(){return C.me&&C.me.id?C.teamOf(C.me.id):null;}
  function tn(f,d,ty,v,w){try{if(typeof tone==='function')tone(f,d,ty,v,w);}catch(e){}}
  function isMuted(){try{return typeof muted==='function'&&muted();}catch(e){return false;}}
  var API=C.roles50=C.roles50||{};
  function tk(){var m=C.me;m.tk=m.tk||{};if(m.tk.r50heat==null)m.tk.r50heat=2;if(m.tk.r50masks==null)m.tk.r50masks=2;return m.tk;}
  var st=null;function css(){if(st)return;st=el('style',null,'@keyframes r50heat{0%{opacity:0}20%{opacity:1}80%{opacity:1}100%{opacity:0}}@keyframes r50wob{0%,100%{transform:translateY(0) scaleY(1)}50%{transform:translateY(-6px) scaleY(1.12)}}@keyframes r50mask{0%{transform:translate(0,0) rotate(-12deg);opacity:0}10%{opacity:1}90%{opacity:1}100%{transform:translate(-120vw,18px) rotate(14deg);opacity:0}}@keyframes r50kite{0%{transform:translate(0,0) rotate(-10deg);opacity:0}12%{opacity:1}50%{transform:translate(-45vw,-6vh) rotate(12deg)}88%{opacity:1}100%{transform:translate(-110vw,4vh) rotate(-8deg);opacity:0}}',document.head);}
  function rm(e){if(e&&e.parentNode)e.parentNode.removeChild(e);}

  /* ---- מתייוון 1: גל חום, שולי המסך נצבעים אדום-כתום ולהבות מתנודדות (7 שניות) ---- */
  var hEl=null,hT=0;
  function heat(){css();rm(hEl);clearTimeout(hT);
    hEl=el('div','position:fixed;inset:0;z-index:61;pointer-events:none;overflow:hidden;background:radial-gradient(ellipse at center,rgba(255,120,0,0) 35%,rgba(255,90,0,.38) 72%,rgba(200,30,0,.75) 100%);animation:r50heat 7s ease-in-out 1 both',null,document.body);
    for(var i=0;i<7;i++)el('span','position:absolute;bottom:0;left:'+(4+i*15)+'%;font-size:'+(30+(i%3)*8)+'px;animation:r50wob '+(.7+(i%3)*.15)+'s ease-in-out infinite','🔥',hEl);
    tn(90,.6,'sawtooth',.012,0);tn(130,.5,'sawtooth',.01,.3);
    hT=setTimeout(function(){rm(hEl);hEl=null;},7300);}
  API.sendHeat=function(){var t=myTeam();if(!t)return false;C.pub('ev/r50heat',{t:t,ts:C.nowT()});return true;};
  C.evh.r50heat=function(o){try{var t=myTeam();if(!t||o.t===t)return;heat();C.toast('🔥 גל חום! כל המסך מתחמם.');}catch(e){}};
  API.heat=heat;reg('tk_heat');

  /* ---- מתייוון 2: מסכות תיאטרון מרחפות על פני המסך (9 שניות) ---- */
  var mEl=null,mT=0;
  function masks(){css();rm(mEl);clearTimeout(mT);
    mEl=el('div','position:fixed;inset:0;z-index:61;pointer-events:none;overflow:hidden',null,document.body);
    for(var i=0;i<5;i++)el('span','position:absolute;right:-70px;top:'+(10+i*15)+'%;font-size:'+(44+(i%2)*18)+'px;opacity:0;animation:r50mask '+(6+i*.6)+'s ease-in-out '+(i*.7)+'s 1 both',i%2?'🎭':'😶',mEl);
    tn(330,.25,'triangle',.02,0);tn(311,.25,'triangle',.02,.3);tn(262,.4,'triangle',.02,.6);
    mT=setTimeout(function(){rm(mEl);mEl=null;},10500);}
  API.sendMasks=function(){var t=myTeam();if(!t)return false;C.pub('ev/r50masks',{t:t,ts:C.nowT()});return true;};
  C.evh.r50masks=function(o){try{var t=myTeam();if(!t||o.t===t)return;masks();C.toast('🎭 מסכות מרחפות... מי מאחורי המסכה?');}catch(e){}};
  API.masks=masks;reg('tk_masks');

  /* ---- מארח: עפיפונים צבעוניים חולפים מעל הטירה אצל כולם ---- */
  var kEl=null,kT=0;
  function kites(){css();rm(kEl);clearTimeout(kT);
    kEl=el('div','position:fixed;inset:0;z-index:62;pointer-events:none;overflow:hidden',null,document.body);
    var cols=['#e53935','#fdd835','#1e88e5','#43a047','#8e24aa','#fb8c00'];
    for(var i=0;i<6;i++){var k=el('div','position:absolute;right:-60px;top:'+(5+i*9)+'%;opacity:0;animation:r50kite '+(8+i*.5)+'s ease-in-out '+(i*.5)+'s 1 both',null,kEl);
      el('div','width:34px;height:34px;background:'+cols[i]+';transform:rotate(45deg);border-radius:3px;box-shadow:0 0 6px rgba(0,0,0,.4)',null,k);
      el('div','width:2px;height:46px;background:#fff8;margin:-4px auto 0',null,k);}
    [523,659,784,1047,784,659].forEach(function(f,i){tn(f,.22,'sine',.02,i*.25);});
    kT=setTimeout(function(){rm(kEl);kEl=null;},12000);}
  API.sendKites=function(){C.pub('ev/r50kites',{ts:C.nowT()});kites();C.showAnn('🪁 המארח משגר עפיפונים מעל הטירה!');return true;};
  C.evh.r50kites=function(){try{kites();C.feedLine({e:'🪁',n:'המארח',m:'עפיפונים צבעוניים חולפים מעל הטירה',t:''});}catch(e){}};
  API.kites=kites;reg('host_kites');

  /* ---- סאונד 1: יללת זאב רחוקה (גן, בריכה, מגדל) ---- */
  API.howl=function(){var s=[[330,0],[392,.25],[466,.5],[523,.8],[494,1.3],[440,1.7],[392,2.1],[349,2.5]];s.forEach(function(p){tn(p[0],.4,'sine',.01,p[1]);});return true;};
  /* ---- סאונד 2: תקתוק שעון עתיק + צלצול יחיד (היכלים פנימיים) ---- */
  API.clock=function(){for(var i=0;i<6;i++)tn(i%2?900:1100,.03,'square',.006,i*.5);tn(523,1.2,'sine',.012,3.2);tn(1046,.8,'sine',.005,3.2);return true;};
  var on=true;API.setAmbient=function(v){on=!!v;};
  setInterval(function(){try{if(!on||document.hidden||isMuted()||!C.me||!C.me.name)return;
    var r=String((window.curRoom&&window.curRoom.id)||'');
    if(/^(g_|pool|tower)/.test(r)){if(Math.random()<.18)API.howl();}
    else if(/^(hall|f2_|archive|studio|garage)/.test(r)){if(Math.random()<.2)API.clock();}}catch(e){}},19000);
  reg('snd_howl','snd');reg('snd_clock','snd');

  /* ---- ביצועים: לא מרנדרים את סצנת הטירה כל עוד מסך הפתיחה האטום מכסה אותה ----
     (מתחיל רק אחרי שמדידת האיכות האוטומטית בת 100 הפריימים הראשונים הסתיימה, כדי לא לעוות אותה) */
  var skipped=0;
  /* three.js מגדיר render כמאפיין של המופע (לא על ה-prototype) ולכן מכבים את הסצנה עצמה: סצנה לא נראית = אפס קריאות ציור ואפס מפות צל */
  var introEl=null,stg=location.hash.indexOf('stage')>=0;
  C.winAnim.push(function(){try{if(stg)return;var q=window.__q;introEl=introEl||$('intro');
    var cover=!!(q&&q.done&&introEl&&introEl.style.display!=='none');
    if(cover){if(C.scene.visible){C.scene.visible=false;}skipped++;}else if(!C.scene.visible)C.scene.visible=true;}catch(e){C.scene.visible=true;}});
  API.skippedRenders=function(){return skipped;};
  reg('perf_intro_norender','perf');

  /* ---- ממשק ---- */
  function renderTk(){try{var card=document.querySelector('#tkm .card');if(!card)return;var box=$('tkRoles50');
    if(!box){box=el('div','margin-top:6px',null,card);box.id='tkRoles50';}
    box.textContent='';var c=tk();var msg=$('tkMsg')||el('div');
    var b=el('button','','🔥 גל חום ('+c.r50heat+')',box);b.className='sm';b.style.cssText='display:block;margin:6px 0';b.disabled=c.r50heat<=0;
    b.addEventListener('click',function(){if(C.tkCool())return;c.r50heat--;C.saveMe();API.sendHeat();msg.textContent='🔥 גל חום נשלח לקבוצה השנייה.';renderTk();});
    var d=el('button','','🎭 מסכות ('+c.r50masks+')',box);d.className='sm';d.style.cssText='display:block;margin:6px 0';d.disabled=c.r50masks<=0;
    d.addEventListener('click',function(){if(C.tkCool())return;c.r50masks--;C.saveMe();API.sendMasks();msg.textContent='🎭 מסכות נשלחו לקבוצה השנייה.';renderTk();});
  }catch(e){console.error('r50 renderTk',e);}}
  var last=0;
  function hcool(msg){if(Date.now()-last<8000){msg.textContent='חכו '+Math.ceil((8000-(Date.now()-last))/1000)+' שניות.';return true;}last=Date.now();return false;}
  function renderHost(){try{var card=document.querySelector('#host .card');if(!card||$('hostRoles50'))return;
    var box=el('div','margin-top:8px;border-top:1px solid #8a7a5a;padding-top:6px',null,card);box.id='hostRoles50';
    var msg=el('div','min-height:18px;font-size:13px');
    var b=el('button','','🪁 עפיפונים',box);b.className='sm';b.style.cssText='display:block;margin:6px 0';
    b.addEventListener('click',function(){if(hcool(msg))return;API.sendKites();msg.textContent='🪁 העפיפונים באוויר ✓';});
    box.appendChild(msg);
  }catch(e){console.error('r50 renderHost',e);}}
  var tkb=$('tkb'),bh=$('bHost');
  if(tkb)tkb.addEventListener('click',function(){if(C.iAmTraitor())setTimeout(renderTk,0);});
  if(bh)bh.addEventListener('click',function(){if(C.isHost())setTimeout(renderHost,0);});
}catch(e){console.error('r50_roles',e);}});
