/* wing_r22_roles (ריצה 15): מתייוון: שיחה מזויפת. מארח: סביבון ענק לכולם, רגע נשימה.
   בנוי על C.evh / C.pub / C.tkCool. עלות לפריים: אפס (CSS בלבד, רק בזמן הפעלה). */
addWing('r22_roles',function(C){
  C.feat=C.feat||{};C.feats=C.feats||[];
  function reg(k){C.feat['roles_r22_'+k]='ui';C.feats.push('r22:roles-'+k);}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function $(i){return document.getElementById(i);}
  function myTeam(){return C.me&&C.me.id?C.teamOf(C.me.id):null;}
  var AC=null;
  function tn(f,d,ty,v,w){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime+(w||0);o.type=ty||'sine';o.frequency.setValueAtTime(f,t);g.gain.setValueAtTime(v||.05,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+d+.05);}catch(e){}}
  var API=C.roles22=C.roles22||{};
  function tk(){var m=C.me;m.tk=m.tk||{};if(m.tk.r22call==null)m.tk.r22call=2;return m.tk;}
  var st=null;function css(){if(st)return;st=el('style',null,'@keyframes r22ring{0%,100%{transform:rotate(0)}20%{transform:rotate(-14deg)}40%{transform:rotate(14deg)}60%{transform:rotate(-10deg)}80%{transform:rotate(10deg)}}@keyframes r22spin{0%{transform:translate(-50%,-50%) rotateY(0) scale(.3);opacity:0}15%{opacity:1}100%{transform:translate(-50%,-50%) rotateY(1800deg) scale(1.6);opacity:0}}@keyframes r22br{0%,100%{transform:translate(-50%,-50%) scale(.6)}50%{transform:translate(-50%,-50%) scale(1.25)}}',document.head);}

  /* ---- מתייוון: שיחה מזויפת אצל הקבוצה השנייה ---- */
  var cEl=null,cT=0;
  API.sendCall=function(){var t=myTeam();if(!t)return false;C.pub('ev/r22call',{t:t,ts:C.nowT()});return true;};
  C.evh.r22call=function(o){try{var t=myTeam();if(!t||o.t===t)return;css();
    if(cEl&&cEl.parentNode)cEl.parentNode.removeChild(cEl);clearTimeout(cT);
    cEl=el('div','position:fixed;top:56px;left:12px;right:12px;z-index:63;direction:rtl;text-align:center;background:rgba(20,28,24,.94);color:#bff5c8;border:2px solid #4ade80;border-radius:16px;padding:10px 12px;font-weight:700;font-size:16px',null,document.body);
    el('div','font-size:34px;display:inline-block;animation:r22ring .5s linear infinite','📞',cEl);el('div',null,'שיחה נכנסת: "מספר חסוי"',cEl);
    cEl.addEventListener('click',function(){if(cEl.parentNode)cEl.parentNode.removeChild(cEl);});
    for(var i=0;i<5;i++){tn(880,.12,'sine',.05,i*.7);tn(698,.12,'sine',.05,i*.7+.15);}
    cT=setTimeout(function(){if(cEl&&cEl.parentNode)cEl.parentNode.removeChild(cEl);},4000);
    C.toast('📞 הטלפון מצלצל… מי זה יכול להיות?');}catch(e){}};
  reg('tk_call');

  /* ---- מארח 1: סביבון ענק מסתובב על המסך של כולם ---- */
  function spinner(){css();var d=el('div','position:fixed;left:50%;top:42%;z-index:62;pointer-events:none;font-size:120px;animation:r22spin 2.6s ease-out 1 both',null,document.body);
    el('span',null,'🌀',d);setTimeout(function(){if(d.parentNode)d.parentNode.removeChild(d);},2900);
    for(var i=0;i<8;i++)tn(300+i*90,.1,'triangle',.04,i*.12);}
  API.sendSpin=function(){C.pub('ev/r22spin',{ts:C.nowT()});spinner();C.showAnn('🌀 המארח מסובב סביבון ענק!');return true;};
  C.evh.r22spin=function(){try{spinner();C.feedLine({e:'🌀',n:'המארח',m:'סביבון ענק מסתובב מעל הטירה',t:''});}catch(e){}};
  reg('host_spin');

  /* ---- מארח 2: רגע נשימה (עיגול נושם ל-10 שניות, בלי חסימת מסך) ---- */
  var bEl=null,bT=0;
  function breathe(){css();if(bEl&&bEl.parentNode)bEl.parentNode.removeChild(bEl);clearTimeout(bT);
    bEl=el('div','position:fixed;left:50%;top:40%;z-index:62;pointer-events:none;width:120px;height:120px;border-radius:50%;background:rgba(122,215,255,.35);border:3px solid rgba(190,235,255,.8);display:flex;align-items:center;justify-content:center;color:#fff;font-weight:700;font-size:15px;animation:r22br 4s ease-in-out 3 both;direction:rtl',null,document.body);
    el('span',null,'נושמים',bEl);tn(392,.6,'sine',.03,0);tn(330,.6,'sine',.03,4);tn(392,.6,'sine',.03,8);
    bT=setTimeout(function(){if(bEl&&bEl.parentNode)bEl.parentNode.removeChild(bEl);},12200);}
  API.sendBreath=function(){C.pub('ev/r22breath',{ts:C.nowT()});breathe();C.showAnn('🧘 המארח מבקש רגע נשימה: שואפים ונושפים');return true;};
  C.evh.r22breath=function(){try{breathe();C.feedLine({e:'🧘',n:'המארח',m:'רגע נשימה לכולם',t:''});}catch(e){}};
  reg('host_breath');

  /* ---- ממשק ---- */
  function renderTk(){try{var card=document.querySelector('#tkm .card');if(!card)return;var box=$('tkRoles15');
    if(!box){box=el('div','margin-top:6px',null,card);box.id='tkRoles15';}
    box.textContent='';var c=tk();var msg=$('tkMsg')||el('div');
    var n=c.r22call,b=el('button','','📞 שיחה מזויפת ('+n+')',box);b.className='sm';b.style.cssText='display:block;margin:6px 0';b.disabled=n<=0;
    b.addEventListener('click',function(){if(C.tkCool())return;c.r22call--;C.saveMe();API.sendCall();msg.textContent='📞 הטלפון מצלצל אצל הקבוצה השנייה.';renderTk();});
  }catch(e){console.error('r22 renderTk',e);}}
  var last=0;
  function hcool(msg){if(Date.now()-last<8000){msg.textContent='חכו '+Math.ceil((8000-(Date.now()-last))/1000)+' שניות.';return true;}last=Date.now();return false;}
  function renderHost(){try{var card=document.querySelector('#host .card');if(!card||$('hostRoles15'))return;
    var box=el('div','margin-top:8px;border-top:1px solid #8a7a5a;padding-top:6px',null,card);box.id='hostRoles15';
    var msg=el('div','min-height:18px;font-size:13px');
    var b1=el('button','','🌀 סביבון ענק',box);b1.className='sm';b1.style.cssText='display:block;margin:6px 0';
    b1.addEventListener('click',function(){if(hcool(msg))return;API.sendSpin();msg.textContent='🌀 הסביבון מסתובב ✓';});
    var b2=el('button','','🧘 רגע נשימה',box);b2.className='sm';b2.style.cssText='display:block;margin:6px 0';
    b2.addEventListener('click',function(){if(hcool(msg))return;API.sendBreath();msg.textContent='🧘 רגע נשימה נשלח ✓';});
    box.appendChild(msg);
  }catch(e){console.error('r22 renderHost',e);}}
  var tkb=$('tkb'),bh=$('bHost');
  if(tkb)tkb.addEventListener('click',function(){if(C.iAmTraitor())setTimeout(renderTk,0);});
  if(bh)bh.addEventListener('click',function(){if(C.isHost())setTimeout(renderHost,0);});
});
