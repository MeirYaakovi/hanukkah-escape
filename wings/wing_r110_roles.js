/* wing_r110_roles: מתייוון: "🐙 תמנון מדיו" (ev/r110a) + "🛸 צלחת חוטפת" (ev/r110b). מארח: "🎠 קרוסלת חג" (ev/r110c) + "🐪 שיירת גמלים" (ev/r110d).
   סאונד: צפירת ספינה רחוקה (בריכות ויציאות) + תוף רחוק (אולם, מגדל, עליית גג). ניקוי משותף כמו r109 (API.clearAll). */
addWing('r110_roles',function(C){try{
  C.feat=C.feat||{};C.feats=C.feats||[];
  function reg(k,t){C.feat['roles_r110_'+k]=t||'ui';C.feats.push('r110:roles-'+k);}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function $(i){return document.getElementById(i);}
  function myTeam(){return C.me&&C.me.id?C.teamOf(C.me.id):null;}
  function tn(f,d,ty,v,w){try{if(typeof tone==='function')tone(f,d,ty,v,w);}catch(e){}}
  function isMuted(){try{return typeof muted==='function'&&muted();}catch(e){return false;}}
  var API=C.roles110=C.roles110||{};
  function tk(){var m=C.me;m.tk=m.tk||{};if(m.tk.r110a==null)m.tk.r110a=2;if(m.tk.r110b==null)m.tk.r110b=2;return m.tk;}
  function css(){if($('r110css'))return;var s=el('style',null,'@keyframes r110arm{0%{transform:translate(var(--x),var(--y)) scale(.5);opacity:0}30%{opacity:1}60%{transform:translate(0,0) scale(1.3) rotate(8deg);opacity:1}100%{transform:translate(0,0) scale(1.1) rotate(-6deg);opacity:0}}@keyframes r110ink{0%{opacity:0}30%{opacity:.8}100%{opacity:0}}@keyframes r110ufo{0%{transform:translateX(110vw)}50%{transform:translateX(40vw)}70%{transform:translateX(40vw)}100%{transform:translateX(-30vw)}}@keyframes r110beam{0%,15%{opacity:0}45%,70%{opacity:.7}100%{opacity:0}}@keyframes r110fade{0%{opacity:0}12%{opacity:1}85%{opacity:1}100%{opacity:0}}@keyframes r110spin{0%{transform:rotate(0) scale(.4);opacity:0}15%{opacity:1;transform:rotate(60deg) scale(1)}85%{opacity:1}100%{transform:rotate(720deg) scale(1);opacity:0}}@keyframes r110cam{0%{transform:translateX(110vw)}100%{transform:translateX(-140vw)}}',document.head);s.id='r110css';}
  function rm(e){if(e&&e.parentNode)e.parentNode.removeChild(e);}
  var ALL=['r110a','r110b','r110c','r110d'];
  function layer(id,z){var o=$(id);rm(o);o=el('div','position:fixed;inset:0;z-index:'+z+';pointer-events:none;overflow:hidden',null,document.body);o.id=id;return o;}
  var T={};function later(k,fn,ms){clearTimeout(T[k]);T[k]=setTimeout(fn,ms);}

  /* ---- מתייוון 1: תמנון מדיו: זרועות מציצות מהפינות וכתם דיו כהה (5 שניות) ---- */
  function octo(){css();var L=layer('r110a',63);
    el('div','position:absolute;inset:0;background:radial-gradient(circle,rgba(10,0,30,.1),rgba(10,0,30,.85));animation:r110ink 4.6s ease-in-out 1 both',null,L);
    [['-60vw','-60vh','8%','6%'],['60vw','-60vh','8%','62%'],['-60vw','60vh','62%','6%'],['60vw','60vh','62%','62%']].forEach(function(c,i){
      var e=el('div','position:absolute;top:'+c[2]+';left:'+c[3]+';font-size:min(26vw,110px);animation:r110arm 4.4s ease-out '+(i*.25)+'s 1 both','🐙',L);e.style.setProperty('--x',c[0]);e.style.setProperty('--y',c[1]);});
    for(var i=0;i<5;i++)tn(260-i*38,.16,'sine',.005,i*.12);
    later('r110a',function(){rm($('r110a'));},5400);}
  API.sendOcto=function(){var t=myTeam();if(!t)return false;C.pub('ev/r110a',{t:t,ts:C.nowT()});return true;};
  C.evh.r110a=function(o){try{var t=myTeam();if(!t||o.t===t)return;octo();C.toast('🐙 תמנון מתיז דיו עליכם!');}catch(e){}};
  API.octo=octo;reg('tk_octo');

  /* ---- מתייוון 2: צלחת חוטפת: צלחת מעופפת עם קרן אור חולפת מעל המסך (6 שניות) ---- */
  function ufo(){css();var L=layer('r110b',64);
    var w=el('div','position:absolute;top:6%;left:0;width:100%;animation:r110ufo 5.6s ease-in-out 1 both',null,L);
    el('div','font-size:64px;line-height:1;width:80px;text-align:center;filter:drop-shadow(0 0 12px #8cf)','🛸',w);
    el('div','width:80px;height:70vh;background:linear-gradient(rgba(150,255,170,.75),rgba(150,255,170,0));clip-path:polygon(35% 0,65% 0,100% 100%,0 100%);animation:r110beam 5.6s ease-in-out 1 both',null,w);
    el('div','position:absolute;top:40%;left:0;right:0;text-align:center;color:#b6ffc4;font:800 26px sans-serif;text-shadow:0 0 10px #000;animation:r110fade 5s ease-in-out 1 both','🛸 משהו חוטף את האור!',L);
    for(var i=0;i<8;i++)tn(500+(i%2?220:0)+i*30,.12,'sine',.004,i*.14);
    later('r110b',function(){rm($('r110b'));},6400);}
  API.sendUfo=function(){var t=myTeam();if(!t)return false;C.pub('ev/r110b',{t:t,ts:C.nowT()});return true;};
  C.evh.r110b=function(o){try{var t=myTeam();if(!t||o.t===t)return;ufo();C.toast('🛸 צלחת מעופפת מעליכם!');}catch(e){}};
  API.ufo=ufo;reg('tk_ufo');

  /* ---- מארח 1: קרוסלת חג: טבעת סמלים מסתובבת במרכז המסך (6 שניות) ---- */
  function carousel(){css();var L=layer('r110c',62);
    var c=el('div','position:absolute;top:50%;left:50%;width:0;height:0;animation:r110spin 5.6s ease-in-out 1 both',null,L);
    ['🕎','🍩','🎠','🪔','🧈','🎁'].forEach(function(x,i){var a=i*60*Math.PI/180,r=Math.min(window.innerWidth,360)*.3;
      el('div','position:absolute;font-size:44px;line-height:1;margin:-22px 0 0 -22px;left:'+Math.round(Math.sin(a)*r)+'px;top:'+Math.round(-Math.cos(a)*r)+'px;filter:drop-shadow(0 0 8px #ffd27a)',x,c);});
    [523,659,784,659,523,784,1047].forEach(function(f,i){tn(f,.35,'triangle',.004,i*.3);});
    later('r110c',function(){rm($('r110c'));},6200);}
  API.sendCarousel=function(){C.pub('ev/r110c',{ts:C.nowT()});carousel();C.showAnn('🎠 המארח מפעיל קרוסלת חג!');return true;};
  C.evh.r110c=function(){try{carousel();C.feedLine({e:'🎠',n:'המארח',m:'קרוסלת חג מסתובבת בטירה',t:''});}catch(e){}};
  API.carouselFx=carousel;reg('host_carousel');

  /* ---- מארח 2: שיירת גמלים חוצה את חלק המסך העליון בהילוך איטי (8 שניות) ---- */
  function camels(){css();var L=layer('r110d',61);
    el('div','position:absolute;inset:0;background:linear-gradient(rgba(255,170,60,.22),rgba(255,170,60,0) 45%);animation:r110fade 7s ease-in-out 1 both',null,L);
    el('div','position:absolute;top:14%;left:0;white-space:nowrap;font-size:46px;filter:drop-shadow(0 4px 6px rgba(0,0,0,.5));animation:r110cam 7.5s linear 1 both','🐪 🐫 🐪 🐫 🌴',L);
    el('div','position:absolute;top:30%;left:0;right:0;text-align:center;color:#ffe2a0;font:800 22px sans-serif;text-shadow:0 0 10px #000;animation:r110fade 6s ease-in-out 1 both','🐪 שיירה מהמזרח עם מתנות!',L);
    [330,392,440,392,330].forEach(function(f,i){tn(f,.6,'sine',.004,i*.7);});
    later('r110d',function(){rm($('r110d'));},8000);}
  API.sendCamels=function(){C.pub('ev/r110d',{ts:C.nowT()});camels();C.showAnn('🐪 המארח שולח שיירת גמלים!');return true;};
  C.evh.r110d=function(){try{camels();C.feedLine({e:'🐪',n:'המארח',m:'שיירת גמלים עברה מעל הטירה',t:''});}catch(e){}};
  API.camelsFx=camels;reg('host_camels');

  /* ---- סאונד: צפירת ספינה רחוקה (בריכות, יציאות) ותוף רחוק (אולם, מגדל, עליית גג); נדירים ושקטים ---- */
  API.horn=function(){tn(98,1.2,'sawtooth',.0035,0);tn(147,1.2,'sawtooth',.0025,0);tn(49,1.4,'sine',.003,0);return true;};
  API.drum=function(){for(var i=0;i<4;i++)tn(70-i*4,.22,'sine',.008,i*(i<2?.35:.6));return true;};
  var on=true;API.setAmbient=function(v){on=!!v;};
  setInterval(function(){try{if(!on||document.hidden||isMuted()||!C.me||!C.me.name)return;
    var r=String((window.curRoom&&window.curRoom.id)||'');
    if(/^(pool|exit)/.test(r)&&Math.random()<.2)API.horn();
    else if(/^(hall|tower|attic)/.test(r)&&Math.random()<.2)API.drum();}catch(e){}},43000);
  reg('snd_horn','snd');reg('snd_drum','snd');

  /* ---- תיקון: ניקוי משותף ---- */
  API.clearFx=function(){var n=0;ALL.forEach(function(id){var o=$(id);if(o){rm(o);n++;}clearTimeout(T[id]);});return n;};
  API.layers=function(){return ALL.filter(function(id){return !!$(id);}).length;};
  API.clearAll=function(){var n=API.clearFx();try{if(C.roles107&&C.roles107.clearFx)n+=C.roles107.clearFx();}catch(e){}return n;};
  document.addEventListener('visibilitychange',function(){try{if(!document.hidden)API.clearAll();}catch(e){}});
  reg('fix_clearall','fix');

  /* ---- ממשק (בלי הוקים ב-index.html: מאזינים ל-#tkb ול-#bHost ושותלים כפתורים בכרטיס המודאל) ---- */
  function rowCss(){return 'display:flex;flex-wrap:wrap;gap:6px;margin:6px 0';}
  function renderTk(){try{var card=document.querySelector('#tkm .card');if(!card)return;var box=$('tkRoles110');
    if(!box){box=el('div','margin-top:6px',null,card);box.id='tkRoles110';}
    box.textContent='';var row=el('div',rowCss(),null,box);var c=tk();var msg=$('tkMsg')||el('div');
    var d=el('button','','🐙 תמנון ('+c.r110a+')',row);d.className='sm';d.disabled=c.r110a<=0;
    d.addEventListener('click',function(){if(C.tkCool())return;c.r110a--;C.saveMe();API.sendOcto();msg.textContent='🐙 התמנון נשלח לקבוצה השנייה.';renderTk();});
    var g=el('button','','🛸 צלחת ('+c.r110b+')',row);g.className='sm';g.disabled=c.r110b<=0;
    g.addEventListener('click',function(){if(C.tkCool())return;c.r110b--;C.saveMe();API.sendUfo();msg.textContent='🛸 הצלחת נשלחה לקבוצה השנייה.';renderTk();});
  }catch(e){console.error('r110 renderTk',e);}}
  var last=0;
  function hcool(msg){if(Date.now()-last<8000){msg.textContent='חכו '+Math.ceil((8000-(Date.now()-last))/1000)+' שניות.';return true;}last=Date.now();return false;}
  function renderHost(){try{var card=document.querySelector('#host .card');if(!card||$('hostRoles110'))return;
    var box=el('div','margin-top:8px;border-top:1px solid #8a7a5a;padding-top:6px',null,card);box.id='hostRoles110';
    var msg=el('div','min-height:18px;font-size:13px');
    var row=el('div',rowCss(),null,box);var b=el('button','','🎠 קרוסלה',row);b.className='sm';
    b.addEventListener('click',function(){if(hcool(msg))return;API.sendCarousel();msg.textContent='🎠 הקרוסלה מסתובבת ✓';});
    var p=el('button','','🐪 שיירת גמלים',row);p.className='sm';
    p.addEventListener('click',function(){if(hcool(msg))return;API.sendCamels();msg.textContent='🐪 השיירה בדרך ✓';});
    box.appendChild(msg);
  }catch(e){console.error('r110 renderHost',e);}}
  API.renderTk=renderTk;API.renderHost=renderHost;
  var tkb=$('tkb'),bh=$('bHost');
  if(tkb)tkb.addEventListener('click',function(){if(C.iAmTraitor())setTimeout(renderTk,0);});
  if(bh)bh.addEventListener('click',function(){if(C.isHost())setTimeout(renderHost,0);});
}catch(e){console.error('r110_roles',e);}});
