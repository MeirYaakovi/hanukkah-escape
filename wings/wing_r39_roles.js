/* wing_r39_roles: מתייוון: חלזון זוחל על המסך + טיפות מים שמחליקות על המסך. מארח: יונות שלום חולפות. סאונד: צרצרים בחוץ, צעדים מהדהדים באולם/מגדל/ארכיון.
   עלות לפריים: אפס (CSS בזמן הפעלה + טיימר איטי). */
addWing('r39_roles',function(C){try{
  C.feat=C.feat||{};C.feats=C.feats||[];
  function reg(k,t){C.feat['roles_r39_'+k]=t||'ui';C.feats.push('r39:roles-'+k);}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function $(i){return document.getElementById(i);}
  function myTeam(){return C.me&&C.me.id?C.teamOf(C.me.id):null;}
  function tn(f,d,ty,v,w){try{if(typeof tone==='function')tone(f,d,ty,v,w);}catch(e){}}
  function isMuted(){try{return typeof muted==='function'&&muted();}catch(e){return false;}}
  var API=C.roles39=C.roles39||{};
  function tk(){var m=C.me;m.tk=m.tk||{};if(m.tk.r39snail==null)m.tk.r39snail=2;if(m.tk.r39drops==null)m.tk.r39drops=2;return m.tk;}
  var st=null;function css(){if(st)return;st=el('style',null,'@keyframes r39snail{0%{transform:translateX(0);opacity:0}8%{opacity:1}92%{opacity:1}100%{transform:translateX(-120vw);opacity:0}}@keyframes r39drop{0%{transform:translateY(-12vh);opacity:0}10%{opacity:.8}100%{transform:translateY(112vh);opacity:.5}}@keyframes r39dove{0%{transform:translate(0,0);opacity:0}10%{opacity:1}90%{opacity:1}100%{transform:translate(-125vw,-14vh);opacity:0}}',document.head);}
  function rm(e){if(e&&e.parentNode)e.parentNode.removeChild(e);}

  /* ---- מתייוון 1: חלזון זוחל לאט על המסך של הקבוצה השנייה (7 שניות) ---- */
  var sEl=null,sT=0;
  function snail(){css();rm(sEl);clearTimeout(sT);
    sEl=el('div','position:fixed;inset:0;z-index:61;pointer-events:none;overflow:hidden',null,document.body);
    el('span','position:absolute;right:-60px;bottom:22%;font-size:48px;animation:r39snail 7s linear 1 both','🐌',sEl);
    tn(300,.15,'sine',.02,0);tn(240,.2,'sine',.02,.25);
    sT=setTimeout(function(){rm(sEl);},7300);}
  API.sendSnail=function(){var t=myTeam();if(!t)return false;C.pub('ev/r39snail',{t:t,ts:C.nowT()});return true;};
  C.evh.r39snail=function(o){try{var t=myTeam();if(!t||o.t===t)return;snail();C.toast('🐌 חלזון זוחל על המסך... אל תיבהלו.');}catch(e){}};
  reg('tk_snail');

  /* ---- מתייוון 2: טיפות מים מחליקות על המסך (6 שניות) ---- */
  var dEl=null,dT=0;
  function drops(){css();rm(dEl);clearTimeout(dT);
    dEl=el('div','position:fixed;inset:0;z-index:61;pointer-events:none;overflow:hidden',null,document.body);
    for(var i=0;i<9;i++)el('span','position:absolute;top:0;left:'+(5+i*11)+'%;font-size:'+(20+(i%3)*8)+'px;opacity:0;animation:r39drop '+(3+(i%4)*.6)+'s ease-in '+(i*.45)+'s 1 both','💧',dEl);
    tn(900,.05,'sine',.02,0);tn(700,.05,'sine',.02,.4);tn(800,.05,'sine',.02,.9);
    dT=setTimeout(function(){rm(dEl);},7500);}
  API.sendDrops=function(){var t=myTeam();if(!t)return false;C.pub('ev/r39drops',{t:t,ts:C.nowT()});return true;};
  C.evh.r39drops=function(o){try{var t=myTeam();if(!t||o.t===t)return;drops();C.toast('💧 טיפות מים מחליקות על המסך!');}catch(e){}};
  reg('tk_drops');

  /* ---- מארח: יונות שלום חולפות אצל כולם ---- */
  var vEl=null,vT=0;
  function doves(){css();rm(vEl);clearTimeout(vT);
    vEl=el('div','position:fixed;inset:0;z-index:62;pointer-events:none;overflow:hidden',null,document.body);
    for(var i=0;i<6;i++)el('span','position:absolute;right:-50px;top:'+(10+i*9)+'%;font-size:'+(26+(i%3)*8)+'px;opacity:0;animation:r39dove '+(5+(i%3)*.7)+'s ease-in-out '+(i*.5)+'s 1 both','🕊️',vEl);
    [523,659,784,1047].forEach(function(f,i){tn(f,.35,'sine',.02,i*.25);});
    vT=setTimeout(function(){rm(vEl);},9000);}
  API.sendDoves=function(){C.pub('ev/r39doves',{ts:C.nowT()});doves();C.showAnn('🕊️ המארח משחרר יונות שלום!');return true;};
  C.evh.r39doves=function(){try{doves();C.feedLine({e:'🕊️',n:'המארח',m:'יונות שלום חולפות מעל הטירה',t:''});}catch(e){}};
  reg('host_doves');

  /* ---- סאונד 1: צרצרים בחוץ (גן, בריכה, יציאות) ---- */
  API.crickets=function(){for(var i=0;i<6;i++){tn(4200,.04,'sine',.01,i*.12);tn(4200,.04,'sine',.01,i*.12+.06);}return true;};
  /* ---- סאונד 2: צעדים מהדהדים באולם, מגדל וארכיון ---- */
  API.steps=function(){for(var i=0;i<4;i++){tn(95,.08,'sine',.03-i*.006,i*.5);tn(80,.1,'sine',.02-i*.004,i*.5+.25);}return true;};
  setInterval(function(){try{if(document.hidden||isMuted()||!C.me||!C.me.name)return;
    var rm2=String((window.curRoom&&window.curRoom.id)||'');
    if(/^(garden|exit_|pool_)/.test(rm2)&&Math.random()<.4)API.crickets();
    else if(/^(hall|tower|archive)/.test(rm2)&&Math.random()<.25)API.steps();}catch(e){}},4700);
  reg('snd_crickets');reg('snd_steps');

  /* ---- ממשק ---- */
  function renderTk(){try{var card=document.querySelector('#tkm .card');if(!card)return;var box=$('tkRoles39');
    if(!box){box=el('div','margin-top:6px',null,card);box.id='tkRoles39';}
    box.textContent='';var c=tk();var msg=$('tkMsg')||el('div');
    var b=el('button','','🐌 חלזון ('+c.r39snail+')',box);b.className='sm';b.style.cssText='display:block;margin:6px 0';b.disabled=c.r39snail<=0;
    b.addEventListener('click',function(){if(C.tkCool())return;c.r39snail--;C.saveMe();API.sendSnail();msg.textContent='🐌 חלזון נשלח לקבוצה השנייה.';renderTk();});
    var d=el('button','','💧 טיפות ('+c.r39drops+')',box);d.className='sm';d.style.cssText='display:block;margin:6px 0';d.disabled=c.r39drops<=0;
    d.addEventListener('click',function(){if(C.tkCool())return;c.r39drops--;C.saveMe();API.sendDrops();msg.textContent='💧 טיפות נשלחו לקבוצה השנייה.';renderTk();});
  }catch(e){console.error('r39 renderTk',e);}}
  var last=0;
  function hcool(msg){if(Date.now()-last<8000){msg.textContent='חכו '+Math.ceil((8000-(Date.now()-last))/1000)+' שניות.';return true;}last=Date.now();return false;}
  function renderHost(){try{var card=document.querySelector('#host .card');if(!card||$('hostRoles39'))return;
    var box=el('div','margin-top:8px;border-top:1px solid #8a7a5a;padding-top:6px',null,card);box.id='hostRoles39';
    var msg=el('div','min-height:18px;font-size:13px');
    var b=el('button','','🕊️ יונות שלום',box);b.className='sm';b.style.cssText='display:block;margin:6px 0';
    b.addEventListener('click',function(){if(hcool(msg))return;API.sendDoves();msg.textContent='🕊️ היונות עפות ✓';});
    box.appendChild(msg);
  }catch(e){console.error('r39 renderHost',e);}}
  var tkb=$('tkb'),bh=$('bHost');
  if(tkb)tkb.addEventListener('click',function(){if(C.iAmTraitor())setTimeout(renderTk,0);});
  if(bh)bh.addEventListener('click',function(){if(C.isHost())setTimeout(renderHost,0);});
}catch(e){console.error('r39_roles',e);}});
