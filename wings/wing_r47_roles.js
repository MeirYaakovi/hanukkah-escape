/* wing_r47_roles (ריצה 46): מתייוון - "ערפל מטושטש" (טשטוש 5 שניות) ו"מסך מעוקם" (הטיית הקנבס 4 שניות),
   מארח - "גשם מטבעות" (דמי חנוכה יורדים על המסך), סאונד: פעמוני רוח נדירים.
   עלות לפריים: אפס (CSS בזמן הפעלה + טיימר איטי, מכובד השתקה). */
addWing('r47_roles',function(C){try{
  C.feat=C.feat||{};C.feats=C.feats||[];
  function reg(k,t){C.feat['roles_r47_'+k]=t||'roles';C.feats.push('r47:roles-'+k);}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function $(i){return document.getElementById(i);}
  function myTeam(){return C.me&&C.me.id?C.teamOf(C.me.id):null;}
  function tn(f,d,ty,v,w){try{if(typeof tone==='function')tone(f,d,ty,v,w);}catch(e){}}
  function isMuted(){try{return typeof muted==='function'&&muted();}catch(e){return false;}}
  var API=C.roles47=C.roles47||{};
  function tk(){var m=C.me;m.tk=m.tk||{};if(m.tk.r47fog==null)m.tk.r47fog=2;if(m.tk.r47tilt==null)m.tk.r47tilt=2;return m.tk;}
  var st=null;function css(){if(st)return;st=el('style',null,'@keyframes r47coin{0%{transform:translateY(-8vh) rotateY(0);opacity:0}10%{opacity:1}100%{transform:translateY(108vh) rotateY(720deg);opacity:.9}}',document.head);}

  /* ---- מתייוון: ערפל מטושטש - טשטוש ל-5 שניות ---- */
  var oT=0,oCv=null;
  function fogBlur(){try{var cv=document.querySelector('canvas');if(!cv)return;oCv=cv;cv.style.transition='filter .4s';cv.style.filter='blur(3px) brightness(.85)';
    clearTimeout(oT);oT=setTimeout(function(){if(oCv){oCv.style.filter='';}oCv=null;},5000);
    [220,247,220,196].forEach(function(f,j){tn(f,.14,'square',.012,j*.12);});}catch(e){}}
  API.fogBlur=fogBlur;
  API.sendFogBlur=function(){var t=myTeam();if(!t)return false;C.pub('ev/r47fog',{t:t,ts:C.nowT()});return true;};
  C.evh.r47fog=function(o){try{var t=myTeam();if(!t||!o||o.t===t)return;fogBlur();C.toast('🌫️ מי הפעיל את מכונת הערפל?');}catch(e){}};
  reg('tk_fogblur');

  /* ---- מתייוון: מסך מעוקם - הטיית הקנבס ל-4 שניות ---- */
  var tT=0,tCv=null;
  function tilt(){try{var cv=document.querySelector('canvas');if(!cv)return;tCv=cv;cv.style.transition='transform .5s';cv.style.transform='rotate(-4deg) scale(1.12)';
    clearTimeout(tT);tT=setTimeout(function(){if(tCv){tCv.style.transform='';}tCv=null;},4000);
    [392,349,311].forEach(function(f,j){tn(f,.16,'triangle',.025,j*.12);});}catch(e){}}
  API.tilt=tilt;
  API.sendTilt=function(){var t=myTeam();if(!t)return false;C.pub('ev/r47tilt',{t:t,ts:C.nowT()});return true;};
  C.evh.r47tilt=function(o){try{var t=myTeam();if(!t||!o||o.t===t)return;tilt();C.toast('📐 הטירה נטתה הצידה!');}catch(e){}};
  reg('tk_tilt');

  /* ---- מארח: גשם מטבעות חנוכה ---- */
  var cBox=null,cT=0;
  function coins(){css();if(cBox&&cBox.parentNode)cBox.parentNode.removeChild(cBox);
    cBox=el('div','position:fixed;inset:0;z-index:62;pointer-events:none;overflow:hidden',null,document.body);
    for(var i=0;i<16;i++){el('div','position:absolute;top:0;left:'+(3+i*6)+'%;font-size:'+(22+(i%3)*6)+'px;animation:r47coin '+(2.6+(i%5)*.4)+'s linear '+((i*.23)%1.8).toFixed(2)+'s 1 both','🪙',cBox);}
    el('div','position:absolute;bottom:18%;width:100%;text-align:center;color:#ffe9a0;font-size:20px;text-shadow:0 0 8px #000','🪙 דמי חנוכה לכולם!',cBox);
    clearTimeout(cT);cT=setTimeout(function(){if(cBox&&cBox.parentNode)cBox.parentNode.removeChild(cBox);cBox=null;},6000);
    [1568,1976,1568,2093].forEach(function(f,j){tn(f,.08,'triangle',.02,j*.1);});}
  API.coins=coins;
  API.sendCoins=function(){C.pub('ev/r47coins',{ts:C.nowT()});coins();C.showAnn('🪙 המארח: גשם מטבעות! דמי חנוכה לכולם.');return true;};
  C.evh.r47coins=function(){try{coins();C.feedLine({e:'🪙',n:'המארח',m:'גשם מטבעות חנוכה ירד על הטירה!',t:''});}catch(e){}};
  reg('host_coins');

  /* ---- סאונד אווירה נדיר: פעמוני רוח ---- */
  function chimes(){[1319,1568,1760,1175,1480].forEach(function(f,j){tn(f,.5,'sine',.01,j*.18+Math.random()*.06);});}
  API.chimes=function(){chimes();return true;};
  var aOn=true;API.setAmbient=function(v){aOn=!!v;};
  setInterval(function(){try{if(!aOn||document.hidden||isMuted()||!C.me||!C.me.name)return;
    if(Math.random()<.12)chimes();}catch(e){}},29000);
  reg('snd_chimes','snd');

  /* ---- ממשק ---- */
  function renderTk(){try{var card=document.querySelector('#tkm .card');if(!card)return;var box=$('tkRoles47');
    if(!box){box=el('div','margin-top:6px',null,card);box.id='tkRoles47';}
    box.textContent='';var c=tk();var msg=$('tkMsg')||el('div');
    var b=el('button','','🌫️ ערפל מטושטש לקבוצה השנייה ('+c.r47fog+')',box);b.className='sm';b.style.cssText='display:block;margin:6px 0;min-height:48px';b.disabled=c.r47fog<=0;
    b.addEventListener('click',function(){if(C.tkCool())return;c.r47fog--;C.saveMe();API.sendFogBlur();msg.textContent='🌫️ הקבוצה השנייה רואה בערפל.';renderTk();});
    var b2=el('button','','📐 מסך מעוקם לקבוצה השנייה ('+c.r47tilt+')',box);b2.className='sm';b2.style.cssText='display:block;margin:6px 0;min-height:48px';b2.disabled=c.r47tilt<=0;
    b2.addEventListener('click',function(){if(C.tkCool())return;c.r47tilt--;C.saveMe();API.sendTilt();msg.textContent='📐 המסך של הקבוצה השנייה נטה.';renderTk();});
  }catch(e){console.error('r47 renderTk',e);}}
  var last=0;
  function renderHost(){try{var card=document.querySelector('#host .card');if(!card||$('hostRoles47'))return;
    var box=el('div','margin-top:8px;border-top:1px solid #8a7a5a;padding-top:6px',null,card);box.id='hostRoles47';
    var msg=el('div','min-height:18px;font-size:13px');
    var b=el('button','','🪙 גשם מטבעות',box);b.className='sm';b.style.cssText='display:block;margin:6px 0;min-height:48px';
    b.addEventListener('click',function(){if(Date.now()-last<10000){msg.textContent='חכו כמה שניות.';return;}last=Date.now();API.sendCoins();msg.textContent='🪙 המטבעות יורדים ✓';});
    box.appendChild(msg);
  }catch(e){console.error('r47 renderHost',e);}}
  var tkb=$('tkb'),bh=$('bHost');
  if(tkb)tkb.addEventListener('click',function(){if(C.iAmTraitor())setTimeout(renderTk,0);});
  if(bh)bh.addEventListener('click',function(){if(C.isHost())setTimeout(renderHost,0);});
}catch(e){console.error('r47_roles',e);}});
