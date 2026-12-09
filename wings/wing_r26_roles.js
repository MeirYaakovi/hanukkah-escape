/* wing_r26_roles (ריצה 24): יכולת מתייוון (נחיל ברווזי גומי), יכולת מארח (בלונים עולים), 2 שדרוגי סאונד (תקתוק שעון בארכיון/סלון/אולפן, צרצרים ביציאות ובבריכות).
   עלות לפריים: אפס (CSS בזמן הפעלה + טיימרים איטיים, מכובד השתקה). */
addWing('r26_roles',function(C){try{
  C.feat=C.feat||{};C.feats=C.feats||[];
  function reg(k,t){C.feat['roles_r26_'+k]=t||'roles';C.feats.push('r26:roles-'+k);}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function $(i){return document.getElementById(i);}
  function myTeam(){return C.me&&C.me.id?C.teamOf(C.me.id):null;}
  function tn(f,d,ty,v,w){try{if(typeof tone==='function')tone(f,d,ty,v,w);}catch(e){}}
  function isMuted(){try{return typeof muted==='function'&&muted();}catch(e){return false;}}
  var API=C.roles26=C.roles26||{};
  function tk(){var m=C.me;m.tk=m.tk||{};if(m.tk.r26ducks==null)m.tk.r26ducks=2;return m.tk;}
  var st=null;function css(){if(st)return;st=el('style',null,'@keyframes r26duck{0%{transform:translateX(0) translateY(0)}25%{transform:translateX(30vw) translateY(-26px)}50%{transform:translateX(60vw) translateY(0)}75%{transform:translateX(90vw) translateY(-26px)}100%{transform:translateX(125vw) translateY(0)}}@keyframes r26up{0%{transform:translateY(0) rotate(-4deg);opacity:0}10%{opacity:1}50%{transform:translateY(-55vh) rotate(5deg)}100%{transform:translateY(-120vh) rotate(-4deg);opacity:1}}',document.head);}

  /* ---- מתייוון: ברווזי גומי צווחים חוצים את מסך הקבוצה השנייה (6 שניות, לא חוסם מגע) ---- */
  var dBox=null,dT=0;
  function ducks(){css();if(dBox&&dBox.parentNode)dBox.parentNode.removeChild(dBox);
    dBox=el('div','position:fixed;inset:0;z-index:58;pointer-events:none;overflow:hidden',null,document.body);
    for(var i=0;i<5;i++)el('div','position:absolute;left:-60px;top:'+(18+i*15)+'%;font-size:'+(30+(i%3)*8)+'px;animation:r26duck '+(4+(i%3)*.7)+'s linear '+(i*.5)+'s 1 both','🦆',dBox);
    clearTimeout(dT);dT=setTimeout(function(){if(dBox&&dBox.parentNode)dBox.parentNode.removeChild(dBox);dBox=null;},7500);
    for(var j=0;j<8;j++){tn(1500,.08,'square',.025,j*.5);tn(1100,.1,'square',.02,j*.5+.09);}}
  API.sendDucks=function(){var t=myTeam();if(!t)return false;C.pub('ev/r26ducks',{t:t,ts:C.nowT()});return true;};
  C.evh.r26ducks=function(o){try{var t=myTeam();if(!t||o.t===t)return;ducks();C.toast('🦆 ברווזי גומי צווחים בכל מקום!');}catch(e){}};
  reg('tk_ducks');

  /* ---- מארח: בלונים עולים עם פיצוצים קטנים ---- */
  var bBox=null,bT=0;
  function balloons(){css();if(bBox&&bBox.parentNode)bBox.parentNode.removeChild(bBox);
    bBox=el('div','position:fixed;inset:0;z-index:63;pointer-events:none;overflow:hidden',null,document.body);
    for(var i=0;i<9;i++)el('div','position:absolute;bottom:-60px;left:'+(4+i*10.5)+'%;font-size:'+(34+(i%3)*8)+'px;animation:r26up '+(5+(i%4)*.6)+'s ease-in '+(i*.3)+'s 1 both','🎈',bBox);
    clearTimeout(bT);bT=setTimeout(function(){if(bBox&&bBox.parentNode)bBox.parentNode.removeChild(bBox);bBox=null;},8500);
    [523,659,784,1047].forEach(function(f,j){tn(f,.3,'triangle',.05,j*.18);});
    for(var k=0;k<5;k++)tn(900+k*120,.05,'square',.03,2+k*.7);}
  API.sendBalloons=function(){C.pub('ev/r26balloons',{ts:C.nowT()});balloons();C.showAnn('🎈 המארח משחרר בלונים לכבוד החג!');return true;};
  C.evh.r26balloons=function(){try{balloons();C.feedLine({e:'🎈',n:'המארח',m:'בלונים לכבוד החג!',t:''});}catch(e){}};
  reg('host_balloons');

  /* ---- סאונד 1: תקתוק שעון קיר רך (ארכיון, סלון, אולפן) ---- */
  function ticks(){for(var i=0;i<6;i++){tn(i%2?1250:1500,.03,'square',.012,i*1);}}
  API.ticks=function(){ticks();return true;};
  var tOn=true;API.setTicks=function(v){tOn=!!v;};
  setInterval(function(){try{if(!tOn||document.hidden||isMuted()||!C.me||!C.me.name)return;
    var rm=window.curRoom&&window.curRoom.id;if(!rm||!/^(archive|hall|studio)$/.test(rm))return;if(Math.random()<.3)ticks();}catch(e){}},19000);
  reg('snd_clock','snd');

  /* ---- סאונד 2: צרצרים בלילה (יציאות ומרפסות הבריכה) ---- */
  function crickets(){for(var i=0;i<9;i++){var b=2900+(i%3)*80;tn(b,.04,'sine',.008,i*.13+(i>4?.3:0));}}
  API.crickets=function(){crickets();return true;};
  var cOn=true;API.setCrickets=function(v){cOn=!!v;};
  setInterval(function(){try{if(!cOn||document.hidden||isMuted()||!C.me||!C.me.name)return;
    var rm=window.curRoom&&window.curRoom.id;if(!rm||!/^(exit_r|exit_b|pool_r|pool_b)$/.test(rm))return;if(Math.random()<.35)crickets();}catch(e){}},15000);
  reg('snd_crickets','snd');

  /* ---- ממשק ---- */
  function renderTk(){try{var card=document.querySelector('#tkm .card');if(!card)return;var box=$('tkRoles26');
    if(!box){box=el('div','margin-top:6px',null,card);box.id='tkRoles26';}
    box.textContent='';var c=tk();var msg=$('tkMsg')||el('div');
    var b=el('button','','🦆 ברווזי גומי צווחים לקבוצה השנייה ('+c.r26ducks+')',box);b.className='sm';b.style.cssText='display:block;margin:6px 0;min-height:48px';b.disabled=c.r26ducks<=0;
    b.addEventListener('click',function(){if(C.tkCool())return;c.r26ducks--;C.saveMe();API.sendDucks();msg.textContent='🦆 הברווזים פרצו אצל הקבוצה השנייה.';renderTk();});
  }catch(e){console.error('r26 renderTk',e);}}
  var last=0;
  function renderHost(){try{var card=document.querySelector('#host .card');if(!card||$('hostRoles26'))return;
    var box=el('div','margin-top:8px;border-top:1px solid #8a7a5a;padding-top:6px',null,card);box.id='hostRoles26';
    var msg=el('div','min-height:18px;font-size:13px');
    var b=el('button','','🎈 בלונים עולים',box);b.className='sm';b.style.cssText='display:block;margin:6px 0;min-height:48px';
    b.addEventListener('click',function(){if(Date.now()-last<9000){msg.textContent='חכו כמה שניות.';return;}last=Date.now();API.sendBalloons();msg.textContent='🎈 הבלונים עלו ✓';});
    box.appendChild(msg);
  }catch(e){console.error('r26 renderHost',e);}}
  var tkb=$('tkb'),bh=$('bHost');
  if(tkb)tkb.addEventListener('click',function(){if(C.iAmTraitor())setTimeout(renderTk,0);});
  if(bh)bh.addEventListener('click',function(){if(C.isHost())setTimeout(renderHost,0);});
}catch(e){console.error('r26_roles',e);}});
