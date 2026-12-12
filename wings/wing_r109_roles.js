/* wing_r109_roles: מתייוון: "🦅 עיט חוטף" (ev/r109a) + "🦨 בואש" (ev/r109b). מארח: "🏮 פנסי נייר" (ev/r109c) + "🚂 רכבת חג" (ev/r109d).
   סאונד: יללת זאב רחוקה בחוץ (יציאות, בריכות, גן). תיקון: ניקוי משותף של שכבות r107 ו-r109 ושל מונה ההקרנה בחזרה ללשונית (API.clearAll). */
addWing('r109_roles',function(C){try{
  C.feat=C.feat||{};C.feats=C.feats||[];
  function reg(k,t){C.feat['roles_r109_'+k]=t||'ui';C.feats.push('r109:roles-'+k);}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function $(i){return document.getElementById(i);}
  function myTeam(){return C.me&&C.me.id?C.teamOf(C.me.id):null;}
  function tn(f,d,ty,v,w){try{if(typeof tone==='function')tone(f,d,ty,v,w);}catch(e){}}
  function isMuted(){try{return typeof muted==='function'&&muted();}catch(e){return false;}}
  var API=C.roles109=C.roles109||{};
  function tk(){var m=C.me;m.tk=m.tk||{};if(m.tk.r109a==null)m.tk.r109a=2;if(m.tk.r109b==null)m.tk.r109b=2;return m.tk;}
  function css(){if($('r109css'))return;var s=el('style',null,'@keyframes r109eagle{0%{transform:translate(110vw,-10vh) scale(.5) rotate(-15deg)}50%{transform:translate(20vw,30vh) scale(1.5) rotate(8deg)}100%{transform:translate(-70vw,50vh) scale(.6) rotate(-6deg)}}@keyframes r109shade{0%{opacity:0}45%{opacity:.5}100%{opacity:0}}@keyframes r109stink{0%{transform:translateY(20px) scale(.6);opacity:0}25%{opacity:.75}100%{transform:translateY(-60vh) scale(1.8);opacity:0}}@keyframes r109fade{0%{opacity:0}12%{opacity:1}85%{opacity:1}100%{opacity:0}}@keyframes r109lan{0%{transform:translateY(0) translateX(0);opacity:0}10%{opacity:1}100%{transform:translateY(-95vh) translateX(18px);opacity:0}}@keyframes r109train{0%{transform:translateX(110vw)}100%{transform:translateX(-130vw)}}',document.head);s.id='r109css';}
  function rm(e){if(e&&e.parentNode)e.parentNode.removeChild(e);}
  var ALL=['r109a','r109b','r109c','r109d'];
  function layer(id,z){var o=$(id);rm(o);o=el('div','position:fixed;inset:0;z-index:'+z+';pointer-events:none;overflow:hidden',null,document.body);o.id=id;return o;}
  var T={};function later(k,fn,ms){clearTimeout(T[k]);T[k]=setTimeout(fn,ms);}

  /* ---- מתייוון 1: עיט חוטף: צל כהה וציפור גדולה חולפת על המסך (5 שניות) ---- */
  function eagle(){css();var L=layer('r109a',63);
    el('div','position:absolute;inset:0;background:#000;animation:r109shade 5s ease-in-out 1 both',null,L);
    el('div','position:absolute;top:0;left:0;font-size:min(40vw,170px);filter:drop-shadow(0 8px 10px rgba(0,0,0,.7));animation:r109eagle 4.6s ease-in-out 1 both','🦅',L);
    for(var i=0;i<6;i++)tn(1900-i*160,.09,'sawtooth',.004,i*.1);
    later('r109a',function(){rm($('r109a'));},5400);}
  API.sendEagle=function(){var t=myTeam();if(!t)return false;C.pub('ev/r109a',{t:t,ts:C.nowT()});return true;};
  C.evh.r109a=function(o){try{var t=myTeam();if(!t||o.t===t)return;eagle();C.toast('🦅 עיט חוטף חולף מעליכם!');}catch(e){}};
  API.eagle=eagle;reg('tk_eagle');

  /* ---- מתייוון 2: בואש: עננים ירקרקים עולים מלמטה עם "פיו!" (6 שניות) ---- */
  function stink(){css();var L=layer('r109b',64);
    for(var i=0;i<7;i++)el('div','position:absolute;bottom:-8%;left:'+(6+i*13)+'%;font-size:'+(54+i%3*22)+'px;opacity:0;animation:r109stink '+(4+i%3*.7)+'s ease-out '+(i*.35)+'s 1 both','💨',L);
    el('div','position:absolute;top:30%;left:0;right:0;text-align:center;color:#c8f08a;font:800 30px sans-serif;text-shadow:0 0 10px #1c3a00,0 0 4px #000;animation:r109fade 5s ease-in-out 1 both','🦨 פיו! איזה ריח!',L);
    tn(120,.5,'sawtooth',.004,0);tn(95,.7,'sawtooth',.004,.45);
    later('r109b',function(){rm($('r109b'));},7000);}
  API.sendStink=function(){var t=myTeam();if(!t)return false;C.pub('ev/r109b',{t:t,ts:C.nowT()});return true;};
  C.evh.r109b=function(o){try{var t=myTeam();if(!t||o.t===t)return;stink();C.toast('🦨 ריח משונה באוויר!');}catch(e){}};
  API.stink=stink;reg('tk_stink');

  /* ---- מארח 1: פנסי נייר עולים לאט מתחתית המסך (8 שניות) ---- */
  function lanterns(){css();var L=layer('r109c',62);
    for(var i=0;i<8;i++)el('div','position:absolute;bottom:-10%;left:'+(4+i*12)+'%;font-size:'+(34+i%3*10)+'px;filter:drop-shadow(0 0 10px #ff9a2a);opacity:0;animation:r109lan '+(6+i%4*.6)+'s ease-in '+(i*.45)+'s 1 both','🏮',L);
    [392,494,587,740,587].forEach(function(f,i){tn(f,.5,'sine',.004,i*.5);});
    later('r109c',function(){rm($('r109c'));},9800);}
  API.sendLanterns=function(){C.pub('ev/r109c',{ts:C.nowT()});lanterns();C.showAnn('🏮 המארח משחרר פנסי נייר!');return true;};
  C.evh.r109c=function(){try{lanterns();C.feedLine({e:'🏮',n:'המארח',m:'פנסי נייר עולים מעל הטירה',t:''});}catch(e){}};
  API.lanternsFx=lanterns;reg('host_lanterns');

  /* ---- מארח 2: רכבת חג חוצה את תחתית המסך עם קרונות וצפירה (6 שניות) ---- */
  function train(){css();var L=layer('r109d',65);
    el('div','position:absolute;bottom:8%;left:0;white-space:nowrap;font-size:48px;filter:drop-shadow(0 4px 6px rgba(0,0,0,.6));animation:r109train 5.5s linear 1 both','🚂🚃🚃🚃🕎',L);
    el('div','position:absolute;top:12%;left:0;right:0;text-align:center;color:#ffe9a8;font:800 22px sans-serif;text-shadow:0 0 10px #000;animation:r109fade 5s ease-in-out 1 both','🚂 רכבת החג עוברת! צ׳ו צ׳ו!',L);
    tn(392,.5,'sawtooth',.005,0);tn(330,.7,'sawtooth',.005,.05);for(var i=0;i<10;i++)tn(70,.06,'square',.004,.8+i*.45);
    later('r109d',function(){rm($('r109d'));},6000);}
  API.sendTrain=function(){C.pub('ev/r109d',{ts:C.nowT()});train();C.showAnn('🚂 המארח שולח רכבת חג!');return true;};
  C.evh.r109d=function(){try{train();C.feedLine({e:'🚂',n:'המארח',m:'רכבת חג חצתה את הטירה',t:''});}catch(e){}};
  API.trainFx=train;reg('host_train');

  /* ---- סאונד: יללת זאב רחוקה בחדרי החוץ (יציאות, בריכות, גן), נדירה ושקטה ---- */
  API.howl=function(){var f=300;for(var i=0;i<16;i++){f+=i<7?38:-26;tn(f,.14,'sine',.0035,i*.1);}tn(f*.5,1.3,'sine',.0008,0);return true;};
  var on=true;API.setAmbient=function(v){on=!!v;};
  setInterval(function(){try{if(!on||document.hidden||isMuted()||!C.me||!C.me.name)return;
    var r=String((window.curRoom&&window.curRoom.id)||'');
    if(/^(exit|pool|g_)/.test(r)&&Math.random()<.2)API.howl();}catch(e){}},41000);
  reg('snd_howl','snd');

  /* ---- תיקון: ניקוי משותף ---- */
  API.clearFx=function(){var n=0;ALL.forEach(function(id){var o=$(id);if(o){rm(o);n++;}clearTimeout(T[id]);});return n;};
  API.layers=function(){return ALL.filter(function(id){return !!$(id);}).length;};
  API.clearAll=function(){var n=API.clearFx();try{if(C.roles107&&C.roles107.clearFx)n+=C.roles107.clearFx();}catch(e){}return n;};
  document.addEventListener('visibilitychange',function(){try{if(!document.hidden)API.clearAll();}catch(e){}});
  reg('fix_clearall','fix');

  /* ---- ממשק (בלי הוקים ב-index.html: מאזינים ל-#tkb ול-#bHost ושותלים כפתורים בכרטיס המודאל) ---- */
  function rowCss(){return 'display:flex;flex-wrap:wrap;gap:6px;margin:6px 0';}
  function renderTk(){try{var card=document.querySelector('#tkm .card');if(!card)return;var box=$('tkRoles109');
    if(!box){box=el('div','margin-top:6px',null,card);box.id='tkRoles109';}
    box.textContent='';var row=el('div',rowCss(),null,box);var c=tk();var msg=$('tkMsg')||el('div');
    var d=el('button','','🦅 עיט חוטף ('+c.r109a+')',row);d.className='sm';d.disabled=c.r109a<=0;
    d.addEventListener('click',function(){if(C.tkCool())return;c.r109a--;C.saveMe();API.sendEagle();msg.textContent='🦅 העיט נשלח לקבוצה השנייה.';renderTk();});
    var g=el('button','','🦨 בואש ('+c.r109b+')',row);g.className='sm';g.disabled=c.r109b<=0;
    g.addEventListener('click',function(){if(C.tkCool())return;c.r109b--;C.saveMe();API.sendStink();msg.textContent='🦨 הריח נשלח לקבוצה השנייה.';renderTk();});
  }catch(e){console.error('r109 renderTk',e);}}
  var last=0;
  function hcool(msg){if(Date.now()-last<8000){msg.textContent='חכו '+Math.ceil((8000-(Date.now()-last))/1000)+' שניות.';return true;}last=Date.now();return false;}
  function renderHost(){try{var card=document.querySelector('#host .card');if(!card||$('hostRoles109'))return;
    var box=el('div','margin-top:8px;border-top:1px solid #8a7a5a;padding-top:6px',null,card);box.id='hostRoles109';
    var msg=el('div','min-height:18px;font-size:13px');
    var row=el('div',rowCss(),null,box);var b=el('button','','🏮 פנסי נייר',row);b.className='sm';
    b.addEventListener('click',function(){if(hcool(msg))return;API.sendLanterns();msg.textContent='🏮 הפנסים עולים ✓';});
    var p=el('button','','🚂 רכבת חג',row);p.className='sm';
    p.addEventListener('click',function(){if(hcool(msg))return;API.sendTrain();msg.textContent='🚂 הרכבת בדרך ✓';});
    box.appendChild(msg);
  }catch(e){console.error('r109 renderHost',e);}}
  API.renderTk=renderTk;API.renderHost=renderHost;
  var tkb=$('tkb'),bh=$('bHost');
  if(tkb)tkb.addEventListener('click',function(){if(C.iAmTraitor())setTimeout(renderTk,0);});
  if(bh)bh.addEventListener('click',function(){if(C.isHost())setTimeout(renderHost,0);});
}catch(e){console.error('r109_roles',e);}});
