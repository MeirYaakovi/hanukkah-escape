/* wing_r54_roles: מתייוון: כדורים קופצים + זבוב מציק. מארח: גשם לבבות. סאונד: גשם על החלונות + נביחה רחוקה.
   עלות לפריים: אפס (CSS בזמן הפעלה + טיימר איטי). */
addWing('r54_roles',function(C){try{
  C.feat=C.feat||{};C.feats=C.feats||[];
  function reg(k,t){C.feat['roles_r54_'+k]=t||'ui';C.feats.push('r54:roles-'+k);}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function $(i){return document.getElementById(i);}
  function myTeam(){return C.me&&C.me.id?C.teamOf(C.me.id):null;}
  function tn(f,d,ty,v,w){try{if(typeof tone==='function')tone(f,d,ty,v,w);}catch(e){}}
  function isMuted(){try{return typeof muted==='function'&&muted();}catch(e){return false;}}
  var API=C.roles54=C.roles54||{};
  function tk(){var m=C.me;m.tk=m.tk||{};if(m.tk.r54balls==null)m.tk.r54balls=2;if(m.tk.r54fly==null)m.tk.r54fly=2;return m.tk;}
  var st=null;function css(){if(st)return;st=el('style',null,'@keyframes r54bounce{0%,100%{transform:translateY(0)}50%{transform:translateY(-58vh)}}@keyframes r54fade{0%{opacity:0}10%{opacity:1}90%{opacity:1}100%{opacity:0}}@keyframes r54fly{0%{transform:translate(0,0) rotate(0)}15%{transform:translate(-30vw,20vh) rotate(-40deg)}30%{transform:translate(-55vw,-10vh) rotate(30deg)}45%{transform:translate(-20vw,35vh) rotate(-60deg)}60%{transform:translate(-70vw,25vh) rotate(20deg)}80%{transform:translate(-40vw,-5vh) rotate(-30deg)}100%{transform:translate(-110vw,15vh) rotate(0)}}@keyframes r54heart{0%{transform:translateY(-8vh) scale(.8);opacity:0}12%{opacity:1}100%{transform:translateY(112vh) scale(1.1);opacity:.9}}',document.head);}
  function rm(e){if(e&&e.parentNode)e.parentNode.removeChild(e);}

  /* ---- מתייוון 1: כדורים קופצים (7 שניות) ---- */
  var bEl=null,bT=0;
  function balls(){css();rm(bEl);clearTimeout(bT);
    bEl=el('div','position:fixed;inset:0;z-index:61;pointer-events:none;overflow:hidden',null,document.body);
    var em=['🏀','⚽','🎾','🏐','🏈'];
    for(var i=0;i<5;i++){var w=el('div','position:absolute;bottom:2vh;left:'+(8+i*19)+'%;opacity:0;animation:r54fade 7s linear '+(i*.15)+'s 1 both',null,bEl);
      el('span','display:block;font-size:'+(34+(i%3)*8)+'px;animation:r54bounce '+(.7+i*.12)+'s cubic-bezier(.3,.6,.6,1) '+(i*.1)+'s infinite',em[i],w);}
    [0,.35,.7,1.05,1.4].forEach(function(t){tn(180,.07,'sine',.03,t);});
    bT=setTimeout(function(){rm(bEl);bEl=null;},7500);}
  API.sendBalls=function(){var t=myTeam();if(!t)return false;C.pub('ev/r54balls',{t:t,ts:C.nowT()});return true;};
  C.evh.r54balls=function(o){try{var t=myTeam();if(!t||o.t===t)return;balls();C.toast('🏀 כדורים קופצים על המסך!');}catch(e){}};
  API.balls=balls;reg('tk_balls');

  /* ---- מתייוון 2: זבוב מציק (8 שניות) ---- */
  var fEl=null,fT=0;
  function fly(){css();rm(fEl);clearTimeout(fT);
    fEl=el('div','position:fixed;inset:0;z-index:61;pointer-events:none;overflow:hidden',null,document.body);
    el('span','position:absolute;right:-30px;top:30%;font-size:26px;animation:r54fly 8s ease-in-out 1 both','🪰',fEl);
    for(var i=0;i<10;i++)tn(260+(i%3)*30,.5,'sawtooth',.004,i*.8);
    fT=setTimeout(function(){rm(fEl);fEl=null;},8500);}
  API.sendFly=function(){var t=myTeam();if(!t)return false;C.pub('ev/r54fly',{t:t,ts:C.nowT()});return true;};
  C.evh.r54fly=function(o){try{var t=myTeam();if(!t||o.t===t)return;fly();C.toast('🪰 זבוב מזמזם מסביב לראש...');}catch(e){}};
  API.fly=fly;reg('tk_fly');

  /* ---- מארח: גשם לבבות אצל כולם (7 שניות) ---- */
  var hEl=null,hT=0;
  function hearts(){css();rm(hEl);clearTimeout(hT);
    hEl=el('div','position:fixed;inset:0;z-index:62;pointer-events:none;overflow:hidden',null,document.body);
    var em=['❤️','💛','💙','💜','🧡'];
    for(var i=0;i<14;i++)el('span','position:absolute;top:0;left:'+(3+i*6.8)+'%;font-size:'+(22+(i%4)*6)+'px;opacity:0;animation:r54heart '+(4+(i%5)*.5)+'s linear '+((i*.37)%2.5)+'s 1 both',em[i%5],hEl);
    [659,784,988,1175].forEach(function(f,i){tn(f,.25,'sine',.02,i*.18);});
    hT=setTimeout(function(){rm(hEl);hEl=null;},8000);}
  API.sendHearts=function(){C.pub('ev/r54hearts',{ts:C.nowT()});hearts();C.showAnn('💝 המארח שולח לבבות לכולם!');return true;};
  C.evh.r54hearts=function(){try{hearts();C.feedLine({e:'💝',n:'המארח',m:'גשם לבבות יורד על הטירה',t:''});}catch(e){}};
  API.hearts=hearts;reg('host_hearts');

  /* ---- סאונד 1: גשם על החלונות ---- */
  API.rain=function(){for(var i=0;i<14;i++)tn(2400+Math.random()*1800,.015,'square',.003+Math.random()*.003,i*.09+Math.random()*.06);tn(400,1.4,'sawtooth',.0025,0);return true;};
  /* ---- סאונד 2: נביחה רחוקה ---- */
  API.bark=function(){[0,.28,1.1].forEach(function(w){tn(300,.09,'sawtooth',.01,w);tn(200,.1,'sawtooth',.008,w+.05);});return true;};
  var on=true;API.setAmbient=function(v){on=!!v;};
  setInterval(function(){try{if(!on||document.hidden||isMuted()||!C.me||!C.me.name)return;
    var r=String((window.curRoom&&window.curRoom.id)||'');
    if(/^(g_|garden|yard|pool|roof)/.test(r)){if(Math.random()<.25)API.bark();}
    else if(Math.random()<.2)API.rain();}catch(e){}},19000);
  reg('snd_rain','snd');reg('snd_bark','snd');

  /* ---- ממשק ---- */
  function renderTk(){try{var card=document.querySelector('#tkm .card');if(!card)return;var box=$('tkRoles50');
    if(!box){box=el('div','margin-top:6px',null,card);box.id='tkRoles50';}
    box.textContent='';var c=tk();var msg=$('tkMsg')||el('div');
    var b=el('button','','🏀 כדורים קופצים ('+c.r54balls+')',box);b.className='sm';b.style.cssText='display:block;margin:6px 0';b.disabled=c.r54balls<=0;
    b.addEventListener('click',function(){if(C.tkCool())return;c.r54balls--;C.saveMe();API.sendBalls();msg.textContent='🏀 כדורים נשלחו לקבוצה השנייה.';renderTk();});
    var d=el('button','','🪰 זבוב מציק ('+c.r54fly+')',box);d.className='sm';d.style.cssText='display:block;margin:6px 0';d.disabled=c.r54fly<=0;
    d.addEventListener('click',function(){if(C.tkCool())return;c.r54fly--;C.saveMe();API.sendFly();msg.textContent='🪰 זבוב נשלח לקבוצה השנייה.';renderTk();});
  }catch(e){console.error('r54 renderTk',e);}}
  var last=0;
  function hcool(msg){if(Date.now()-last<8000){msg.textContent='חכו '+Math.ceil((8000-(Date.now()-last))/1000)+' שניות.';return true;}last=Date.now();return false;}
  function renderHost(){try{var card=document.querySelector('#host .card');if(!card||$('hostRoles50'))return;
    var box=el('div','margin-top:8px;border-top:1px solid #8a7a5a;padding-top:6px',null,card);box.id='hostRoles50';
    var msg=el('div','min-height:18px;font-size:13px');
    var b=el('button','','💝 גשם לבבות',box);b.className='sm';b.style.cssText='display:block;margin:6px 0';
    b.addEventListener('click',function(){if(hcool(msg))return;API.sendHearts();msg.textContent='💝 הלבבות יורדים ✓';});
    box.appendChild(msg);
  }catch(e){console.error('r54 renderHost',e);}}
  var tkb=$('tkb'),bh=$('bHost');
  if(tkb)tkb.addEventListener('click',function(){if(C.iAmTraitor())setTimeout(renderTk,0);});
  if(bh)bh.addEventListener('click',function(){if(C.isHost())setTimeout(renderHost,0);});
}catch(e){console.error('r54_roles',e);}});
