/* wing_r58_roles (ריצה 58): מתייוון - "מסך מראה" (ev/r58mirror, 2 שימושים), מארח - "ברכת הדלקה" (ev/r58bless),
   סאונד: צרצרים בלילה בגן (g_*) וטפטוף מים במרתף, תיקון ביצועים: השמע (AudioContext) מושהה כשהמשחק ברקע וחוזר כשחוזרים,
   והגבלת צלילים בו-זמניים (מניעת עומס צמתי שמע). עלות לפריים: אפס. */
addWing('r58_roles',function(C){try{
  C.feat=C.feat||{};C.feats=C.feats||[];
  function reg(k,t){C.feat['roles_r58_'+k]=t||'roles';C.feats.push('r58:roles-'+k);}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function $(i){return document.getElementById(i);}
  function myTeam(){return C.me&&C.me.id?C.teamOf(C.me.id):null;}
  function tn(f,d,ty,v,w){try{if(typeof tone==='function')tone(f,d,ty,v,w);}catch(e){}}
  function isMuted(){try{return typeof muted==='function'&&muted();}catch(e){return false;}}
  var API=C.roles58=C.roles58||{};
  function tk(){var m=C.me;m.tk=m.tk||{};if(m.tk.r58mirror==null)m.tk.r58mirror=2;return m.tk;}
  var st=null;function css(){if(st)return;st=el('style',null,'@keyframes r58fl{0%{transform:translateY(-30px) scale(.6);opacity:0}25%{opacity:1}100%{transform:translateY(0) scale(1);opacity:1}}@keyframes r58gl{0%,100%{opacity:.25}50%{opacity:.55}}',document.head);}

  /* ---- מתייוון: "מסך מראה" - התצוגה התלת-ממדית מתהפכת שמאל-ימין ל-5 שניות אצל הקבוצה השנייה ---- */
  var mT=0;
  function mirror(){try{var cv=$('c');if(!cv)return false;cv.style.transform='scaleX(-1)';
    clearTimeout(mT);mT=setTimeout(function(){cv.style.transform='';},5000);
    tn(440,.25,'sine',.03,0);tn(330,.25,'sine',.03,.15);tn(440,.3,'sine',.03,.3);return true;}catch(e){return false;}}
  API.mirror=mirror;
  API.sendMirror=function(){var t=myTeam();if(!t)return false;C.pub('ev/r58mirror',{t:t,ts:C.nowT()});return true;};
  C.evh.r58mirror=function(o){try{var t=myTeam();if(!t||!o||o.t===t)return;if(mirror())C.toast('🪞 המסך התהפך כמו במראה!');}catch(e){}};
  reg('tk_mirror');

  /* ---- מארח: "ברכת הדלקה" - שמונה להבות נדלקות בזו אחר זו בראש המסך אצל כולם + צלילי פעמון עולים ---- */
  var bEl=null,bT=0;
  function bless(){try{css();if(bEl&&bEl.parentNode)bEl.parentNode.removeChild(bEl);
    bEl=el('div','position:fixed;top:64px;left:0;right:0;z-index:62;pointer-events:none;text-align:center;direction:ltr;font-size:clamp(20px,6vw,34px);text-shadow:0 0 14px #ff9a1f',null,document.body);
    for(var i=0;i<8;i++){el('span','display:inline-block;margin:0 2px;opacity:0;animation:r58fl .6s ease-out '+(i*.45)+'s 1 both,r58gl 1.4s ease-in-out '+(i*.45+.6)+'s infinite','🔥',bEl);
      tn(523*Math.pow(2,[0,2,4,5,7,9,11,12][i]/12),.7,'sine',.025,i*.45);}
    clearTimeout(bT);bT=setTimeout(function(){if(bEl&&bEl.parentNode)bEl.parentNode.removeChild(bEl);bEl=null;},7000);return true;}catch(e){return false;}}
  API.bless=bless;
  API.sendBless=function(){C.pub('ev/r58bless',{ts:C.nowT()});bless();C.showAnn('🕎 המארח מברך: ברכת הדלקה לכולם!');return true;};
  C.evh.r58bless=function(){try{bless();C.feedLine({e:'🕎',n:'המארח',m:'ברכת הדלקה לכל הטירה!',t:''});}catch(e){}};
  reg('host_bless');

  /* ---- סאונד: צרצרים בגן וטפטוף מים במרתף ---- */
  function crickets(){var b=900*(1+Math.random()*.1);for(var k=0;k<3;k++){var s=k*.45;for(var i=0;i<3;i++)tn(4200+Math.random()*200,.025,'square',.0035,s+i*.07);}tn(b*4,.02,'sine',.002,1.5);}
  function drip(){tn(1100+Math.random()*500,.05,'sine',.02,0);tn(650,.1,'sine',.012,.06);tn(420,.18,'sine',.008,.12);}
  API.crickets=function(){crickets();return true;};
  API.drip=function(){drip();return true;};
  API.ambient=function(rm,fl){rm=String(rm||'');if(/^g_/i.test(rm)||fl===1){crickets();return 'crickets';}if(fl===-1||/^b_|^basement/i.test(rm)){drip();return 'drip';}return '';};
  var aOn=true;API.setAmbient=function(v){aOn=!!v;};
  

  /* ---- תיקון ביצועים: AudioContext ממשיך לרוץ ברקע (סוללה) + tone() יוצר צמתי שמע ללא הגבלה כשהרבה אירועים נורים יחד ---- */
  var suspendedByUs=false;
  function onVis(){try{var a=window.AC;if(!a||!a.suspend)return;
    if(document.hidden){if(a.state==='running'){a.suspend();suspendedByUs=true;}}
    else if(suspendedByUs){suspendedByUs=false;if(!isMuted())a.resume();}}catch(e){}}
  document.addEventListener('visibilitychange',onVis);API.visAudio=onVis;
  var recent=[],cap=36,dropped=0;
  try{var orig=window.tone;if(typeof orig==='function'&&!orig.__r58){
    var w=function(f,d,ty,v,when){var n=Date.now();while(recent.length&&n-recent[0]>400)recent.shift();
      if(recent.length>=cap){dropped++;return;}recent.push(n);return orig.apply(this,arguments);};
    w.__r58=1;window.tone=w;}}catch(e){}
  API.dropped=function(){return dropped;};
  reg('fix_audio_bg','fix');

  /* ---- ממשק ---- */
  function renderTk(){try{var card=document.querySelector('#tkm .card');if(!card)return;var box=$('tkRoles58');
    if(!box){box=el('div','margin-top:6px',null,card);box.id='tkRoles58';}
    box.textContent='';var c=tk();var msg=$('tkMsg')||el('div');
    var b=el('button','','🪞 מסך מראה ('+c.r58mirror+')',box);b.className='sm';b.style.cssText='display:block;margin:6px 0;min-height:48px';b.disabled=c.r58mirror<=0;
    b.addEventListener('click',function(){if(C.tkCool())return;c.r58mirror--;C.saveMe();API.sendMirror();msg.textContent='🪞 מסך המראה נשלח לקבוצה השנייה.';renderTk();});
  }catch(e){console.error('r58 renderTk',e);}}
  var last=0;
  function renderHost(){try{var card=document.querySelector('#host .card');if(!card||$('hostRoles58'))return;
    var box=el('div','margin-top:8px;border-top:1px solid #8a7a5a;padding-top:6px',null,card);box.id='hostRoles58';
    var msg=el('div','min-height:18px;font-size:13px');
    var b=el('button','','🕎 ברכת הדלקה',box);b.className='sm';b.style.cssText='display:block;margin:6px 0;min-height:48px';
    b.addEventListener('click',function(){if(Date.now()-last<10000){msg.textContent='חכו כמה שניות.';return;}last=Date.now();API.sendBless();msg.textContent='🕎 הברכה נשלחה ✓';});
    box.appendChild(msg);
  }catch(e){console.error('r58 renderHost',e);}}
  var tkb=$('tkb'),bh=$('bHost');
  if(tkb)tkb.addEventListener('click',function(){if(C.iAmTraitor())setTimeout(renderTk,0);});
  if(bh)bh.addEventListener('click',function(){if(C.isHost())setTimeout(renderHost,0);});
}catch(e){console.error('r58_roles',e);}});
