/* wing_r21_roles (ריצה 21): 2 יכולות מתייוון (צל מתגנב, לחישות), 2 יכולות מארח (גונג חג, כוכב נופל)
   ו-2 סאונדים סביבתיים (טפטוף במרתף/בריכות, רוח במגדל/עליית גג). עלות לפריים: אפס (CSS + טיימרים איטיים). */
addWing('r21_roles',function(C){try{
  C.feat=C.feat||{};C.feats=C.feats||[];
  function reg(k,t){C.feat['roles_r21_'+k]=t||'roles';C.feats.push('r21:roles:'+k);}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function $(i){return document.getElementById(i);}
  function myTeam(){return C.me&&C.me.id?C.teamOf(C.me.id):null;}
  function tn(f,d,ty,v,w){try{if(typeof tone==='function')tone(f,d,ty,v,w);}catch(e){}}
  function isMuted(){try{return typeof muted==='function'&&muted();}catch(e){return false;}}
  var API=C.roles21=C.roles21||{};
  function tk(){var m=C.me=C.me||{};m.tk=m.tk||{};if(m.tk.r21shade==null)m.tk.r21shade=2;if(m.tk.r21whisp==null)m.tk.r21whisp=2;return m.tk;}
  var st=null;function css(){if(st)return;st=el('style',null,'@keyframes r21shade{0%,100%{opacity:0}25%,70%{opacity:1}}@keyframes r21star{0%{transform:translate(0,0);opacity:0}10%{opacity:1}100%{transform:translate(-70vw,50vh);opacity:0}}@keyframes r21whisp{0%,100%{opacity:0}30%,60%{opacity:.85}}@keyframes r21gong{0%{opacity:.55}100%{opacity:0}}',document.head);}
  var shT=0,whT=0,gT=0,stT=0;

  /* ---- מתייוון 1: צל מתגנב (הצללה כהה בשולי המסך אצל הקבוצה השנייה) ---- */
  API.sendShade=function(){var t=myTeam();if(!t)return false;C.pub('ev/r21shade',{t:t,ts:C.nowT()});return true;};
  C.evh.r21shade=function(o){try{var t=myTeam();if(!t||o.t===t)return;css();
    var d=$('r21shade')||el('div','position:fixed;inset:0;z-index:43;pointer-events:none;opacity:0;background:radial-gradient(ellipse at center,rgba(0,0,0,0) 25%,rgba(0,0,0,.92) 85%)',null,document.body);d.id='r21shade';
    d.style.animation='none';void d.offsetWidth;d.style.animation='r21shade 5s ease-in-out 1';clearTimeout(shT);shT=setTimeout(function(){d.style.animation='none';d.style.opacity=0;},5200);
    tn(120,.9,'sine',.05,0);tn(95,1.1,'sine',.04,.5);
    C.feedLine({e:'🌑',n:'יומן הטירה',m:'צל כהה עבר לאורך הקירות',t:''});C.toast('🌑 משהו עבר בצל…');}catch(e){}};
  reg('tk_shade');

  /* ---- מתייוון 2: לחישות (מילים מרצדות בשולי המסך) ---- */
  var WH=['מי שם?','הוא מאחוריך','אל תסמכו עליו','הנרות כבים…','שמעת את זה?'];
  API.sendWhisper=function(){var t=myTeam();if(!t)return false;C.pub('ev/r21whisp',{t:t,ts:C.nowT(),k:Math.floor(Math.random()*WH.length)});return true;};
  C.evh.r21whisp=function(o){try{var t=myTeam();if(!t||o.t===t)return;css();
    var d=$('r21whisp')||el('div','position:fixed;left:0;right:0;bottom:22%;z-index:43;pointer-events:none;text-align:center;direction:rtl;font-size:26px;font-style:italic;color:#d8c8ff;text-shadow:0 0 10px #6040a0;opacity:0',null,document.body);d.id='r21whisp';
    d.textContent=WH[(o.k|0)%WH.length];d.style.animation='none';void d.offsetWidth;d.style.animation='r21whisp 3.5s ease-in-out 1';clearTimeout(whT);whT=setTimeout(function(){d.style.animation='none';d.style.opacity=0;},3700);
    tn(900,.15,'sine',.015,0);tn(1000,.2,'sine',.015,.2);tn(850,.25,'sine',.015,.5);
    C.feedLine({e:'👂',n:'יומן הטירה',m:'נשמעה לחישה בלתי ברורה',t:''});}catch(e){}};
  reg('tk_whisper');

  /* ---- מארח 1: גונג חג (צליל עמוק + הבהוב זהוב לכולם) ---- */
  API.sendGong=function(){C.pub('ev/r21gong',{ts:C.nowT()});C.evh.r21gong({});return true;};
  C.evh.r21gong=function(o){try{css();
    var d=$('r21gong')||el('div','position:fixed;inset:0;z-index:42;pointer-events:none;opacity:0;background:radial-gradient(circle,rgba(255,215,120,.6),rgba(255,180,60,0) 70%)',null,document.body);d.id='r21gong';
    d.style.animation='none';void d.offsetWidth;d.style.animation='r21gong 2.2s ease-out 1';clearTimeout(gT);gT=setTimeout(function(){d.style.animation='none';d.style.opacity=0;},2400);
    tn(110,2.2,'sine',.09,0);tn(165,1.8,'sine',.05,0);tn(221,1.2,'triangle',.03,.05);
    C.showAnn('🔔 המארח הכה בגונג: זמן לעצור ולהתאסף!');C.feedLine({e:'🔔',n:'המארח',m:'גונג החג הדהד בטירה',t:''});}catch(e){}};
  reg('host_gong');

  /* ---- מארח 2: כוכב נופל (משאלה לכולם) ---- */
  API.sendStar=function(){C.pub('ev/r21star',{ts:C.nowT()});C.evh.r21star({});return true;};
  C.evh.r21star=function(o){try{css();
    var s=el('div','position:fixed;top:8%;right:6%;z-index:42;pointer-events:none;font-size:34px;filter:drop-shadow(0 0 8px #ffe9a0);animation:r21star 2.4s ease-in 1 forwards','🌠',document.body);
    clearTimeout(stT);stT=setTimeout(function(){if(s.parentNode)s.parentNode.removeChild(s);},2600);
    tn(1500,.5,'sine',.03,0);tn(1900,.4,'sine',.025,.12);tn(2400,.3,'sine',.02,.25);
    C.toast('🌠 כוכב נופל! בקשו משאלה.');C.feedLine({e:'🌠',n:'המארח',m:'כוכב נפל מעל הטירה, מישהו בקש משאלה',t:''});}catch(e){}};
  reg('host_star');

  /* ---- סאונד 1: טפטוף מים במרתף ובבריכות ---- */
  function drip(){var f=900+Math.random()*500;tn(f,.07,'sine',.03,0);tn(f*.62,.12,'sine',.02,.1);}
  API.drip=function(){drip();return true;};
  reg('snd_drip','snd');
  /* ---- סאונד 2: רוח במגדל ובעליית הגג ---- */
  function wind(){var f=170+Math.random()*60;tn(f,1.4,'sine',.02,0);tn(f*1.18,1.2,'sine',.015,.5);tn(f*.9,1.3,'triangle',.01,.9);}
  API.wind=function(){wind();return true;};
  reg('snd_wind','snd');
  setInterval(function(){try{if(document.hidden||isMuted()||!C.me||!C.me.name)return;
    var rm=String((window.curRoom&&window.curRoom.id)||'');
    if(/base|cell|pool|cave|dung|crypt|well/i.test(rm)){if(Math.random()<.35)drip();}
    else if(/tower|attic|roof|loft|balcon/i.test(rm)){if(Math.random()<.2)wind();}}catch(e){}},5000);

  /* ---- ממשק ---- */
  var lastT=0;
  function renderTk(){try{var card=document.querySelector('#tkm .card');if(!card)return;var box=$('tkRoles21');
    if(!box){box=el('div','margin-top:6px',null,card);box.id='tkRoles21';}
    box.textContent='';var c=tk();var msg=$('tkMsg')||el('div');
    function row(lbl,key,fn,say){var b=el('button','',lbl+' ('+c[key]+')',box);b.className='sm';b.style.cssText='display:block;margin:6px 0';b.disabled=c[key]<=0;
      b.addEventListener('click',function(){if(C.tkCool())return;if(Date.now()-lastT<15000){msg.textContent='חכו '+Math.ceil((15000-(Date.now()-lastT))/1000)+' שניות.';return;}lastT=Date.now();c[key]--;C.saveMe();fn();msg.textContent=say;renderTk();});}
    row('🌑 צל מתגנב','r21shade',API.sendShade,'🌑 צל כהה נשלח לקבוצה השנייה.');
    row('👂 לחישות','r21whisp',API.sendWhisper,'👂 לחישות נשלחו לקבוצה השנייה.');
  }catch(e){console.error('r21 renderTk',e);}}
  var lastH=0,gU=3,sU=3;
  function renderHost(){try{var card=document.querySelector('#host .card');if(!card||$('hostRoles21'))return;
    var box=el('div','margin-top:8px;border-top:1px solid #8a7a5a;padding-top:6px',null,card);box.id='hostRoles21';
    var msg=el('div','min-height:18px;font-size:13px');
    function hb(lbl,get,fn,say){var b=el('button','','',box);b.className='sm';b.style.cssText='display:block;width:100%;margin:6px 0';
      function t(){b.textContent=lbl+' ('+get()+')';}t();
      b.addEventListener('click',function(){if(get()<=0){msg.textContent='נגמרו השימושים.';return;}if(Date.now()-lastH<10000){msg.textContent='חכו '+Math.ceil((10000-(Date.now()-lastH))/1000)+' שניות.';return;}lastH=Date.now();fn();t();msg.textContent=say;});}
    hb('🔔 גונג חג',function(){return gU;},function(){gU--;API.sendGong();},'🔔 הגונג הדהד ✓');
    hb('🌠 כוכב נופל',function(){return sU;},function(){sU--;API.sendStar();},'🌠 כוכב נשלח ✓');
    box.appendChild(msg);
  }catch(e){console.error('r21 renderHost',e);}}
  var tkb=$('tkb'),bh=$('bHost');
  if(tkb)tkb.addEventListener('click',function(){if(C.iAmTraitor())setTimeout(renderTk,0);});
  if(bh)bh.addEventListener('click',function(){if(C.isHost())setTimeout(renderHost,0);});
  API.renderTk=renderTk;API.renderHost=renderHost;
}catch(e){console.error('r21_roles',e);}});
