/* wing_r44_roles: מתייוון: טוען... מזויף על המסך + בועות סבון צפות על המסך. מארח: להקת פרפרים לכולם. סאונד: מיאו של חתול (סלון/מטבח/לובי/אולם), רעם רחוק (גג/עליית גג/מגדל).
   עלות לפריים: אפס (CSS בזמן הפעלה + טיימר איטי). */
addWing('r44_roles',function(C){try{
  C.feat=C.feat||{};C.feats=C.feats||[];
  function reg(k,t){C.feat['roles_r44_'+k]=t||'ui';C.feats.push('r44:roles-'+k);}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function $(i){return document.getElementById(i);}
  function myTeam(){return C.me&&C.me.id?C.teamOf(C.me.id):null;}
  function tn(f,d,ty,v,w){try{if(typeof tone==='function')tone(f,d,ty,v,w);}catch(e){}}
  function isMuted(){try{return typeof muted==='function'&&muted();}catch(e){return false;}}
  var API=C.roles44=C.roles44||{};
  function tk(){var m=C.me;m.tk=m.tk||{};if(m.tk.r44ink==null)m.tk.r44ink=2;if(m.tk.r44bubbles==null)m.tk.r44bubbles=2;return m.tk;}
  var st=null;function css(){if(st)return;st=el('style',null,'@keyframes r44spin{to{transform:rotate(360deg)}}@keyframes r44ldfade{0%{opacity:0}8%{opacity:1}92%{opacity:1}100%{opacity:0}}@keyframes r44bub{0%{transform:translateY(0);opacity:0}10%{opacity:.85}100%{transform:translateY(-115vh);opacity:.4}}@keyframes r44bfly{0%{transform:translate(0,0) rotate(0);opacity:0}10%{opacity:1}50%{transform:translate(-60vw,-8vh) rotate(-12deg)}90%{opacity:1}100%{transform:translate(-125vw,6vh) rotate(8deg);opacity:0}}',document.head);}
  function rm(e){if(e&&e.parentNode)e.parentNode.removeChild(e);}

  /* ---- מתייוון 1: "טוען..." מזויף - ספינר שמכסה את המסך של הקבוצה השנייה (6 שניות, בלי חסימת לחיצות) ---- */
  var iEl=null,iT=0;
  function ink(){css();rm(iEl);clearTimeout(iT);
    iEl=el('div','position:fixed;inset:0;z-index:61;pointer-events:none;display:flex;flex-direction:column;align-items:center;justify-content:center;background:rgba(10,10,20,.72);animation:r44ldfade 6s linear 1 both',null,document.body);
    el('div','width:56px;height:56px;border:6px solid rgba(255,255,255,.25);border-top-color:#ffd24a;border-radius:50%;animation:r44spin .9s linear infinite',null,iEl);
    el('div','margin-top:14px;color:#fff;font:700 18px sans-serif;direction:rtl',' ...טוען',iEl);
    tn(440,.08,'sine',.02,0);tn(520,.08,'sine',.02,.12);
    iT=setTimeout(function(){rm(iEl);},6300);}
  API.sendInk=function(){var t=myTeam();if(!t)return false;C.pub('ev/r44ink',{t:t,ts:C.nowT()});return true;};
  C.evh.r44ink=function(o){try{var t=myTeam();if(!t||o.t===t)return;ink();C.toast('⏳ המסך "נתקע" על טעינה!');}catch(e){}};
  API.ink=ink;
  reg('tk_ink');

  /* ---- מתייוון 2: בועות סבון צפות על המסך (7 שניות) ---- */
  var bEl=null,bT=0;
  function bubbles(){css();rm(bEl);clearTimeout(bT);
    bEl=el('div','position:fixed;inset:0;z-index:61;pointer-events:none;overflow:hidden',null,document.body);
    for(var i=0;i<10;i++)el('span','position:absolute;bottom:-60px;left:'+(4+i*9.5)+'%;font-size:'+(22+(i%4)*9)+'px;opacity:0;animation:r44bub '+(4+(i%4)*.7)+'s ease-in '+(i*.4)+'s 1 both','🫧',bEl);
    tn(1200,.04,'sine',.02,0);tn(1500,.04,'sine',.02,.35);tn(1000,.04,'sine',.02,.8);
    bT=setTimeout(function(){rm(bEl);},8500);}
  API.sendBubbles=function(){var t=myTeam();if(!t)return false;C.pub('ev/r44bubbles',{t:t,ts:C.nowT()});return true;};
  C.evh.r44bubbles=function(o){try{var t=myTeam();if(!t||o.t===t)return;bubbles();C.toast('🫧 בועות סבון מכסות את המסך!');}catch(e){}};
  API.bubbles=bubbles;
  reg('tk_bubbles');

  /* ---- מארח: להקת פרפרים חולפת אצל כולם ---- */
  var fEl=null,fT=0;
  function flutter(){css();rm(fEl);clearTimeout(fT);
    fEl=el('div','position:fixed;inset:0;z-index:62;pointer-events:none;overflow:hidden',null,document.body);
    for(var i=0;i<7;i++)el('span','position:absolute;right:-50px;top:'+(12+i*10)+'%;font-size:'+(24+(i%3)*8)+'px;opacity:0;animation:r44bfly '+(5.5+(i%3)*.8)+'s ease-in-out '+(i*.45)+'s 1 both','🦋',fEl);
    [784,880,988,1175,988].forEach(function(f,i){tn(f,.25,'sine',.015,i*.2);});
    fT=setTimeout(function(){rm(fEl);},10000);}
  API.sendButterflies=function(){C.pub('ev/r44fly',{ts:C.nowT()});flutter();C.showAnn('🦋 המארח משחרר להקת פרפרים!');return true;};
  C.evh.r44fly=function(){try{flutter();C.feedLine({e:'🦋',n:'המארח',m:'להקת פרפרים חולפת מעל הטירה',t:''});}catch(e){}};
  API.flutter=flutter;
  reg('host_butterflies');

  /* ---- סאונד 1: מיאו של חתול (סלון, מטבח, לובי, אולם) ---- */
  API.meow=function(){tn(520,.12,'triangle',.025,0);tn(780,.18,'triangle',.03,.1);tn(600,.2,'triangle',.02,.28);tn(430,.18,'triangle',.015,.45);return true;};
  /* ---- סאונד 2: רעם רחוק (גג, עליית גג, מגדל) ---- */
  API.thunder=function(){for(var i=0;i<5;i++)tn(55-i*4,.5,'sawtooth',.012,i*.18);tn(45,1.2,'sine',.03,.2);return true;};
  setInterval(function(){try{if(document.hidden||isMuted()||!C.me||!C.me.name)return;
    var r=String((window.curRoom&&window.curRoom.id)||'');
    if(/^(salon|kitchen|lobby|hall)/.test(r)&&Math.random()<.2)API.meow();
    else if(/^(attic|roof|tower)/.test(r)&&Math.random()<.2)API.thunder();}catch(e){}},6100);
  reg('snd_meow');reg('snd_thunder');

  /* ---- ממשק ---- */
  function renderTk(){try{var card=document.querySelector('#tkm .card');if(!card)return;var box=$('tkRoles40');
    if(!box){box=el('div','margin-top:6px',null,card);box.id='tkRoles40';}
    box.textContent='';var c=tk();var msg=$('tkMsg')||el('div');
    var b=el('button','','⏳ טעינה מזויפת ('+c.r44ink+')',box);b.className='sm';b.style.cssText='display:block;margin:6px 0;min-height:48px;max-width:100%';b.disabled=c.r44ink<=0;
    b.addEventListener('click',function(){if(C.tkCool())return;c.r44ink--;C.saveMe();API.sendInk();msg.textContent='⏳ טעינה מזויפת נשלחה לקבוצה השנייה.';renderTk();});
    var d=el('button','','🫧 בועות סבון ('+c.r44bubbles+')',box);d.className='sm';d.style.cssText='display:block;margin:6px 0;min-height:48px;max-width:100%';d.disabled=c.r44bubbles<=0;
    d.addEventListener('click',function(){if(C.tkCool())return;c.r44bubbles--;C.saveMe();API.sendBubbles();msg.textContent='🫧 בועות סבון נשלחו לקבוצה השנייה.';renderTk();});
  }catch(e){console.error('r44 renderTk',e);}}
  var last=0;
  function hcool(msg){if(Date.now()-last<8000){msg.textContent='חכו '+Math.ceil((8000-(Date.now()-last))/1000)+' שניות.';return true;}last=Date.now();return false;}
  function renderHost(){try{var card=document.querySelector('#host .card');if(!card||$('hostRoles40'))return;
    var box=el('div','margin-top:8px;border-top:1px solid #8a7a5a;padding-top:6px',null,card);box.id='hostRoles40';
    var msg=el('div','min-height:18px;font-size:13px');
    var b=el('button','','🦋 להקת פרפרים',box);b.className='sm';b.style.cssText='display:block;margin:6px 0;min-height:48px;max-width:100%';
    b.addEventListener('click',function(){if(hcool(msg))return;API.sendButterflies();msg.textContent='🦋 הפרפרים עפים ✓';});
    box.appendChild(msg);
  }catch(e){console.error('r44 renderHost',e);}}
  var tkb=$('tkb'),bh=$('bHost');
  if(tkb)tkb.addEventListener('click',function(){if(C.iAmTraitor())setTimeout(renderTk,0);});
  if(bh)bh.addEventListener('click',function(){if(C.isHost())setTimeout(renderHost,0);});
}catch(e){console.error('r44_roles',e);}});
