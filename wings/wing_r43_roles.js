/* wing_r43_roles: מתייוון: קורי עכביש זוחל על המסך + כוכבים שמחליקות על המסך. מארח: זיקוקי כוכבים חולפות. סאונד: טפטוף בחוץ, עלים מהדהדים באולם/מגדל/ארכיון.
   עלות לפריים: אפס (CSS בזמן הפעלה + טיימר איטי). */
addWing('r43_roles',function(C){try{
  C.feat=C.feat||{};C.feats=C.feats||[];
  function reg(k,t){C.feat['roles_r43_'+k]=t||'ui';C.feats.push('r43:roles-'+k);}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function $(i){return document.getElementById(i);}
  function myTeam(){return C.me&&C.me.id?C.teamOf(C.me.id):null;}
  function tn(f,d,ty,v,w){try{if(typeof tone==='function')tone(f,d,ty,v,w);}catch(e){}}
  function isMuted(){try{return typeof muted==='function'&&muted();}catch(e){return false;}}
  var API=C.roles43=C.roles43||{};
  function tk(){var m=C.me;m.tk=m.tk||{};if(m.tk.r43web==null)m.tk.r43web=2;if(m.tk.r43stars==null)m.tk.r43stars=2;return m.tk;}
  var st=null;function css(){if(st)return;st=el('style',null,'@keyframes r43web{0%{transform:translateX(0);opacity:0}8%{opacity:1}92%{opacity:1}100%{transform:translateX(-120vw);opacity:0}}@keyframes r43drop{0%{transform:translateY(-12vh);opacity:0}10%{opacity:.8}100%{transform:translateY(112vh);opacity:.5}}@keyframes r43spark{0%{transform:translate(0,0);opacity:0}10%{opacity:1}90%{opacity:1}100%{transform:translate(-125vw,-14vh);opacity:0}}',document.head);}
  function rm(e){if(e&&e.parentNode)e.parentNode.removeChild(e);}

  /* ---- מתייוון 1: קורי עכביש זוחל לאט על המסך של הקבוצה השנייה (7 שניות) ---- */
  var sEl=null,sT=0;
  function web(){css();rm(sEl);clearTimeout(sT);
    sEl=el('div','position:fixed;inset:0;z-index:61;pointer-events:none;overflow:hidden',null,document.body);
    el('span','position:absolute;right:-60px;bottom:22%;font-size:48px;animation:r43web 7s linear 1 both','🕸️',sEl);
    tn(300,.15,'sine',.02,0);tn(240,.2,'sine',.02,.25);
    sT=setTimeout(function(){rm(sEl);},7300);}
  API.sendWeb=function(){var t=myTeam();if(!t)return false;C.pub('ev/r43web',{t:t,ts:C.nowT()});return true;};
  C.evh.r43web=function(o){try{var t=myTeam();if(!t||o.t===t)return;web();C.toast('🕸️ קורי עכביש זוחל על המסך... אל תיבהלו.');}catch(e){}};
  reg('tk_web');

  /* ---- מתייוון 2: כוכבים מחליקות על המסך (6 שניות) ---- */
  var dEl=null,dT=0;
  function stars(){css();rm(dEl);clearTimeout(dT);
    dEl=el('div','position:fixed;inset:0;z-index:61;pointer-events:none;overflow:hidden',null,document.body);
    for(var i=0;i<9;i++)el('span','position:absolute;top:0;left:'+(5+i*11)+'%;font-size:'+(20+(i%3)*8)+'px;opacity:0;animation:r43drop '+(3+(i%4)*.6)+'s ease-in '+(i*.45)+'s 1 both','🌠',dEl);
    tn(900,.05,'sine',.02,0);tn(700,.05,'sine',.02,.4);tn(800,.05,'sine',.02,.9);
    dT=setTimeout(function(){rm(dEl);},7500);}
  API.sendStars=function(){var t=myTeam();if(!t)return false;C.pub('ev/r43stars',{t:t,ts:C.nowT()});return true;};
  C.evh.r43stars=function(o){try{var t=myTeam();if(!t||o.t===t)return;stars();C.toast('🌠 כוכבים מחליקות על המסך!');}catch(e){}};
  reg('tk_stars');

  /* ---- מארח: זיקוקי כוכבים חולפות אצל כולם ---- */
  var vEl=null,vT=0;
  function sparks(){css();rm(vEl);clearTimeout(vT);
    vEl=el('div','position:fixed;inset:0;z-index:62;pointer-events:none;overflow:hidden',null,document.body);
    for(var i=0;i<6;i++)el('span','position:absolute;right:-50px;top:'+(10+i*9)+'%;font-size:'+(26+(i%3)*8)+'px;opacity:0;animation:r43spark '+(5+(i%3)*.7)+'s ease-in-out '+(i*.5)+'s 1 both','🎇',vEl);
    [523,659,784,1047].forEach(function(f,i){tn(f,.35,'sine',.02,i*.25);});
    vT=setTimeout(function(){rm(vEl);},9000);}
  API.sendSparks=function(){C.pub('ev/r43sparks',{ts:C.nowT()});sparks();C.showAnn('🎇 המארח משחרר זיקוקי כוכבים!');return true;};
  C.evh.r43sparks=function(){try{sparks();C.feedLine({e:'🎇',n:'המארח',m:'זיקוקי כוכבים חולפות מעל הטירה',t:''});}catch(e){}};
  reg('host_sparks');

  /* ---- סאונד 1: טפטוף בחוץ (גן, בריכה, יציאות) ---- */
  API.drip=function(){for(var i=0;i<6;i++){tn(1400-i*60,.05,'sine',.02,i*.7);}return true;};
  /* ---- סאונד 2: עלים מהדהדים באולם, מגדל וארכיון ---- */
  API.leaves=function(){for(var i=0;i<4;i++){tn(2600+i*200,.06,'triangle',.008,i*.15);tn(3100,.05,'triangle',.006,i*.15+.05);}return true;};
  setInterval(function(){try{if(document.hidden||isMuted()||!C.me||!C.me.name)return;
    var rm2=String((window.curRoom&&window.curRoom.id)||'');
    if(/^(b_|basement)/.test(rm2)&&Math.random()<.4)API.drip();
    else if(/^(g_)/.test(rm2)&&Math.random()<.25)API.leaves();}catch(e){}},4700);
  reg('snd_drip');reg('snd_leaves');

  /* ---- ממשק ---- */
  function renderTk(){try{var card=document.querySelector('#tkm .card');if(!card)return;var box=$('tkRoles39');
    if(!box){box=el('div','margin-top:6px',null,card);box.id='tkRoles39';}
    box.textContent='';var c=tk();var msg=$('tkMsg')||el('div');
    var b=el('button','','🕸️ קורי עכביש ('+c.r43web+')',box);b.className='sm';b.style.cssText='display:block;margin:6px 0';b.disabled=c.r43web<=0;
    b.addEventListener('click',function(){if(C.tkCool())return;c.r43web--;C.saveMe();API.sendWeb();msg.textContent='🕸️ קורי עכביש נשלח לקבוצה השנייה.';renderTk();});
    var d=el('button','','🌠 כוכבים ('+c.r43stars+')',box);d.className='sm';d.style.cssText='display:block;margin:6px 0';d.disabled=c.r43stars<=0;
    d.addEventListener('click',function(){if(C.tkCool())return;c.r43stars--;C.saveMe();API.sendStars();msg.textContent='🌠 כוכבים נשלחו לקבוצה השנייה.';renderTk();});
  }catch(e){console.error('r43 renderTk',e);}}
  var last=0;
  function hcool(msg){if(Date.now()-last<8000){msg.textContent='חכו '+Math.ceil((8000-(Date.now()-last))/1000)+' שניות.';return true;}last=Date.now();return false;}
  function renderHost(){try{var card=document.querySelector('#host .card');if(!card||$('hostRoles39'))return;
    var box=el('div','margin-top:8px;border-top:1px solid #8a7a5a;padding-top:6px',null,card);box.id='hostRoles39';
    var msg=el('div','min-height:18px;font-size:13px');
    var b=el('button','','🎇 זיקוקי כוכבים',box);b.className='sm';b.style.cssText='display:block;margin:6px 0';
    b.addEventListener('click',function(){if(hcool(msg))return;API.sendSparks();msg.textContent='🎇 הזיקוקים עפות ✓';});
    box.appendChild(msg);
  }catch(e){console.error('r43 renderHost',e);}}
  var tkb=$('tkb'),bh=$('bHost');
  if(tkb)tkb.addEventListener('click',function(){if(C.iAmTraitor())setTimeout(renderTk,0);});
  if(bh)bh.addEventListener('click',function(){if(C.isHost())setTimeout(renderHost,0);});
}catch(e){console.error('r43_roles',e);}});
