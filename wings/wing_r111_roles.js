/* wing_r111_roles: מתייוון: "📺 כתוביות מזויפות" (ev/r111a) + "🧩 מסך מפוקסל" (ev/r111b). מארח: "🎠 קרוסלת חג" (ev/r111c).
   סאונד: קרקור צפרדע בבריכות ובגן, יונה גוהרת באולם ובמגדל. תיקון: ניקוי שכבות r111 גם כש-roles105.clearFx נקרא (עטיפה), וגם כשהלשונית מוסתרת; ביצועים לא נמדדו. */
addWing('r111_roles',function(C){try{
  C.feat=C.feat||{};C.feats=C.feats||[];
  function reg(k,t){C.feat['roles_r111_'+k]=t||'ui';C.feats.push('r111:roles-'+k);}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function $(i){return document.getElementById(i);}
  function myTeam(){return C.me&&C.me.id?C.teamOf(C.me.id):null;}
  function tn(f,d,ty,v,w){try{if(typeof tone==='function')tone(f,d,ty,v,w);}catch(e){}}
  function isMuted(){try{return typeof muted==='function'&&muted();}catch(e){return false;}}
  var API=C.roles111=C.roles111||{};
  function tk(){var m=C.me;m.tk=m.tk||{};if(m.tk.r111a==null)m.tk.r111a=2;if(m.tk.r111b==null)m.tk.r111b=2;return m.tk;}
  function css(){if($('r111css'))return;var s=el('style',null,'@keyframes r111in{0%{opacity:0}10%{opacity:1}90%{opacity:1}100%{opacity:0}}@keyframes r111spin{to{transform:rotate(360deg)}}@keyframes r111unspin{to{transform:rotate(-360deg)}}@keyframes r111cell{0%,100%{opacity:0}50%{opacity:var(--o)}}',document.head);s.id='r111css';}
  function rm(e){if(e&&e.parentNode)e.parentNode.removeChild(e);}
  var ALL=['r111subs','r111mosaic','r111carousel'];
  function layer(id,z){var o=$(id);rm(o);o=el('div','position:fixed;inset:0;z-index:'+z+';pointer-events:none;overflow:hidden',null,document.body);o.id=id;return o;}
  var T={},sI=0;function later(k,fn,ms){clearTimeout(T[k]);T[k]=setTimeout(fn,ms);}

  /* ---- מתייוון 1: כתוביות מזויפות בתחתית המסך, מתחלפות כל 1.4 שניות (8 שניות) ---- */
  var SUBS=['[צעדים מאחוריכם]','[נשימה כבדה]','[דלת חורקת]','[מישהו לוחש "הוא פה"]','[צחוק מרושע ברקע]','[מוזיקת מתח]','[טיק טק טיק טק]'];
  function subs(){css();clearInterval(sI);var L=layer('r111subs',66),n=Math.floor(Math.random()*SUBS.length);
    var b=el('div','position:absolute;left:50%;bottom:14%;transform:translateX(-50%);max-width:92vw;box-sizing:border-box;background:rgba(0,0,0,.78);color:#fff;font:700 18px sans-serif;padding:6px 14px;border-radius:6px;text-align:center;animation:r111in 8s ease-in-out 1 both',SUBS[n],L);
    tn(110,.4,'sine',.004,0);
    sI=setInterval(function(){n=(n+1)%SUBS.length;b.textContent=SUBS[n];tn(140+n*12,.15,'triangle',.003,0);},1400);
    later('r111subs',function(){clearInterval(sI);sI=0;rm($('r111subs'));},8400);}
  API.sendSubs=function(){var t=myTeam();if(!t)return false;C.pub('ev/r111a',{t:t,ts:C.nowT()});return true;};
  C.evh.r111a=function(o){try{var t=myTeam();if(!t||o.t===t)return;subs();C.toast('📺 כתוביות מוזרות מופיעות במסך!');}catch(e){}};
  API.subs=subs;reg('tk_subs');

  /* ---- מתייוון 2: מסך מפוקסל: רשת 6x10 של ריבועים צבעוניים שמהבהבים (7 שניות) ---- */
  function mosaic(){css();var L=layer('r111mosaic',63);
    var g=el('div','position:absolute;inset:0;display:grid;grid-template-columns:repeat(6,1fr);grid-template-rows:repeat(10,1fr)',null,L);
    for(var i=0;i<60;i++){var c=el('div','background:hsl('+Math.floor(Math.random()*360)+',70%,55%);--o:'+(.25+Math.random()*.3).toFixed(2)+';opacity:0;animation:r111cell '+(1+Math.random()*1.4).toFixed(2)+'s ease-in-out '+(Math.random()*2).toFixed(2)+'s 3 both',null,g);}
    [500,420,500,420].forEach(function(f,i){tn(f,.06,'square',.003,i*.5);});
    later('r111mosaic',function(){rm($('r111mosaic'));},7200);}
  API.sendMosaic=function(){var t=myTeam();if(!t)return false;C.pub('ev/r111b',{t:t,ts:C.nowT()});return true;};
  C.evh.r111b=function(o){try{var t=myTeam();if(!t||o.t===t)return;mosaic();C.toast('🧩 המסך הפך לפסיפס!');}catch(e){}};
  API.mosaic=mosaic;reg('tk_mosaic');

  /* ---- מארח: קרוסלת חג: 8 סמלים מסתובבים בעיגול במרכז המסך ומנגינת תיבת נגינה (7 שניות) ---- */
  function carousel(){css();var L=layer('r111carousel',64);
    var w=el('div','position:absolute;left:50%;top:50%;width:0;height:0;animation:r111in 7s ease-in-out 1 both',null,L);
    var r=el('div','position:absolute;left:0;top:0;width:0;height:0;animation:r111spin 7s linear 1 both',null,w);
    ['🕎','🪀','🍩','⭐','🕯️','🎁','🎠','🥞'].forEach(function(s,i){
      var a=el('div','position:absolute;left:0;top:0;transform:rotate('+i*45+'deg) translateY(-30vmin)',null,r);
      el('div','position:absolute;left:-22px;top:-22px;font-size:40px;line-height:44px;width:44px;text-align:center;animation:r111unspin 7s linear 1 both',s,a);});
    [523,659,784,659,523,784,1047,784].forEach(function(f,i){tn(f,.35,'sine',.004,i*.8);});
    later('r111carousel',function(){rm($('r111carousel'));},7400);}
  API.sendCarousel=function(){C.pub('ev/r111c',{ts:C.nowT()});carousel();C.showAnn('🎠 המארח מפעיל קרוסלת חג!');return true;};
  C.evh.r111c=function(){try{carousel();C.feedLine({e:'🎠',n:'המארח',m:'קרוסלת חג מסתובבת בטירה',t:''});}catch(e){}};
  API.carouselFx=carousel;reg('host_carousel');

  /* ---- סאונד: קרקור צפרדע (בריכות/גן) ויונה גוהרת (אולם/מגדל) ---- */
  API.frog=function(){tn(160,.09,'square',.004,0);tn(130,.12,'square',.004,.11);tn(170,.08,'square',.003,.3);tn(120,.14,'square',.003,.4);return true;};
  API.coo=function(){tn(330,.18,'sine',.004,0);tn(260,.25,'sine',.004,.22);tn(300,.16,'sine',.003,.6);tn(240,.3,'sine',.003,.8);return true;};
  var on=true;API.setAmbient=function(v){on=!!v;};
  setInterval(function(){try{if(!on||document.hidden||isMuted()||!C.me||!C.me.name)return;
    var r=String((window.curRoom&&window.curRoom.id)||'');
    if(/^(pool_|exit_|g_)/.test(r)&&Math.random()<.3)API.frog();
    else if(/^(hall|tower)/.test(r)&&Math.random()<.25)API.coo();}catch(e){}},29000);
  reg('snd_frog','snd');reg('snd_coo','snd');

  /* ---- תיקון: r105.clearFx לא ידע על שכבות r111. עוטפים אותו כך שינקה גם אותן, ומנקים גם כשהלשונית מוסתרת (כדי שלא יישארו תקועות). ביצועים לא נמדדו. ---- */
  API.clearFx=function(){var n=0;
    ALL.forEach(function(id){var o=$(id);if(o){rm(o);n++;}clearTimeout(T[id]);});
    clearInterval(sI);sI=0;return n;};
  API.layers=function(){return ALL.filter(function(id){return !!$(id);}).length;};
  var R5=C.roles105;
  if(R5&&typeof R5.clearFx==='function'&&!R5.__r111wrapped){var old=R5.clearFx;R5.__r111wrapped=1;R5.clearFx=function(){var n=old.apply(this,arguments)||0;return n+API.clearFx();};}
  document.addEventListener('visibilitychange',function(){try{if(document.hidden)API.clearFx();}catch(e){}});
  reg('fix_clearfx','fix');

  /* ---- ממשק ---- */
  function renderTk(){try{var card=document.querySelector('#tkm .card');if(!card)return;var box=$('tkRoles111');
    if(!box){box=el('div','margin-top:6px',null,card);box.id='tkRoles111';}
    box.textContent='';var c=tk();var msg=$('tkMsg')||el('div');
    var d=el('button','','📺 כתוביות מזויפות ('+c.r111a+')',box);d.className='sm';d.style.cssText='display:block;margin:6px 0';d.disabled=c.r111a<=0;
    d.addEventListener('click',function(){if(C.tkCool())return;c.r111a--;C.saveMe();API.sendSubs();msg.textContent='📺 הכתוביות נשלחו לקבוצה השנייה.';renderTk();});
    var g=el('button','','🧩 מסך מפוקסל ('+c.r111b+')',box);g.className='sm';g.style.cssText='display:block;margin:6px 0';g.disabled=c.r111b<=0;
    g.addEventListener('click',function(){if(C.tkCool())return;c.r111b--;C.saveMe();API.sendMosaic();msg.textContent='🧩 הפסיפס נשלח לקבוצה השנייה.';renderTk();});
  }catch(e){console.error('r111 renderTk',e);}}
  var last=0;
  function hcool(msg){if(Date.now()-last<8000){msg.textContent='חכו '+Math.ceil((8000-(Date.now()-last))/1000)+' שניות.';return true;}last=Date.now();return false;}
  function renderHost(){try{var card=document.querySelector('#host .card');if(!card||$('hostRoles111'))return;
    var box=el('div','margin-top:8px;border-top:1px solid #8a7a5a;padding-top:6px',null,card);box.id='hostRoles111';
    var msg=el('div','min-height:18px;font-size:13px');
    var b=el('button','','🎠 קרוסלת חג',box);b.className='sm';b.style.cssText='display:block;margin:6px 0';
    b.addEventListener('click',function(){if(hcool(msg))return;API.sendCarousel();msg.textContent='🎠 הקרוסלה מסתובבת ✓';});
    box.appendChild(msg);
  }catch(e){console.error('r111 renderHost',e);}}
  var tkb=$('tkb'),bh=$('bHost');
  if(tkb)tkb.addEventListener('click',function(){if(C.iAmTraitor())setTimeout(renderTk,0);});
  if(bh)bh.addEventListener('click',function(){if(C.isHost())setTimeout(renderHost,0);});
}catch(e){console.error('r111_roles',e);}});
