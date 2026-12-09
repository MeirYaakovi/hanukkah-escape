/* wing_r15_roles (ריצה 15): מתייוון: "היפוך צבעים". מארח: "תרועת חצוצרות".
   בנוי על C.evh / C.pub / C.tkCool כמו r14_roles. עלות לפריים: אפס (CSS בלבד, רק בזמן הפעלה). */
addWing('r15_roles',function(C){
  C.feat=C.feat||{};C.feats=C.feats||[];
  function reg(k){C.feat['roles_r15_'+k]='ui';C.feats.push('r15:roles-'+k);}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function $(i){return document.getElementById(i);}
  function myTeam(){return C.me&&C.me.id?C.teamOf(C.me.id):null;}
  var AC=null;
  function tn(f,d,ty,v,w){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime+(w||0);o.type=ty||'sine';o.frequency.setValueAtTime(f,t);g.gain.setValueAtTime(v||.05,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+d+.05);}catch(e){}}
  var API=C.roles15=C.roles15||{};
  function tk(){var m=C.me;m.tk=m.tk||{};if(m.tk.r15invert==null)m.tk.r15invert=2;return m.tk;}
  var st=null;function css(){if(st)return;st=el('style',null,'@keyframes r15glow{0%{opacity:0}20%{opacity:1}100%{opacity:0}}',document.head);}

  /* ---- מתייוון: היפוך צבעים אצל הקבוצה השנייה ל-6 שניות ---- */
  var invT=0;
  API.sendInvert=function(){var t=myTeam();if(!t)return false;C.pub('ev/r15invert',{t:t,ts:C.nowT()});return true;};
  C.evh.r15invert=function(o){try{var t=myTeam();if(!t||o.t===t)return;var cv=document.querySelector('canvas');if(!cv)return;
    cv.style.filter='invert(1) hue-rotate(180deg)';clearTimeout(invT);invT=setTimeout(function(){cv.style.filter='';},6000);
    C.toast('🌀 הצבעים התהפכו! משהו מוזר קורה בטירה…');for(var i=0;i<5;i++)tn(900-i*120,.1,'sawtooth',.03,i*.08);}catch(e){}};
  reg('tk_invert');

  /* ---- מארח: תרועת חצוצרות לכולם ---- */
  function fanfare(){css();var v=el('div','position:fixed;inset:0;z-index:62;pointer-events:none;opacity:0;animation:r15glow 2.4s ease-out 1 both;box-shadow:inset 0 0 90px 30px rgba(255,200,60,.75)',null,document.body);
    setTimeout(function(){if(v.parentNode)v.parentNode.removeChild(v);},2600);
    [392,392,392,523,659,523,659,784].forEach(function(f,i){tn(f,.18,'square',.04,i*.14);});}
  API.sendFanfare=function(){C.pub('ev/r15fanfare',{ts:C.nowT()});fanfare();C.showAnn('🎺 תרועת חצוצרות מהמארח! שימו לב!');return true;};
  C.evh.r15fanfare=function(){try{fanfare();C.showAnn('🎺 תרועת חצוצרות מהמארח! שימו לב!');C.feedLine({e:'🎺',n:'המארח',m:'תרועת חצוצרות נשמעת מהמגדל',t:''});}catch(e){}};
  reg('host_fanfare');

  /* ---- ממשק ---- */
  function renderTk(){try{var card=document.querySelector('#tkm .card');if(!card)return;var box=$('tkRoles15');
    if(!box){box=el('div','margin-top:6px',null,card);box.id='tkRoles15';}
    box.textContent='';var c=tk();var msg=$('tkMsg')||el('div');
    var n=c.r15invert,b=el('button','','🌀 היפוך צבעים ('+n+')',box);b.className='sm';b.style.cssText='display:block;margin:6px 0';b.disabled=n<=0;
    b.addEventListener('click',function(){if(C.tkCool())return;c.r15invert--;C.saveMe();API.sendInvert();msg.textContent='🌀 הצבעים אצל הקבוצה השנייה התהפכו ל-6 שניות.';renderTk();});
  }catch(e){console.error('r15 renderTk',e);}}
  var last=0;
  function hcool(msg){if(Date.now()-last<8000){msg.textContent='חכו '+Math.ceil((8000-(Date.now()-last))/1000)+' שניות.';return true;}last=Date.now();return false;}
  function renderHost(){try{var card=document.querySelector('#host .card');if(!card||$('hostRoles15'))return;
    var box=el('div','margin-top:8px;border-top:1px solid #8a7a5a;padding-top:6px',null,card);box.id='hostRoles15';
    var msg=el('div','min-height:18px;font-size:13px');
    var b=el('button','','🎺 תרועת חצוצרות',box);b.className='sm';b.style.cssText='display:block;margin:6px 0';
    b.addEventListener('click',function(){if(hcool(msg))return;API.sendFanfare();msg.textContent='🎺 התרועה נשמעה ✓';});
    box.appendChild(msg);
  }catch(e){console.error('r15 renderHost',e);}}
  var tkb=$('tkb'),bh=$('bHost');
  if(tkb)tkb.addEventListener('click',function(){if(C.iAmTraitor())setTimeout(renderTk,0);});
  if(bh)bh.addEventListener('click',function(){if(C.isHost())setTimeout(renderHost,0);});
});
