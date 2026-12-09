/* wing_r17_roles (ריצה 17): 2 יכולות מתייוון (טלפון מזויף, צמרמורת קור), 2 יכולות מארח (גשם קונפטי, מנגינת מעוז צור)
   ו-2 שדרוגי סאונד (נקישת ממשק לכפתורים, ינשוף לילה בגן). עלות לפריים: אפס (CSS בזמן הפעלה + טיימר איטי). */
addWing('r17_roles',function(C){try{
  C.feat=C.feat||{};C.feats=C.feats||[];
  function reg(k,t){C.feat['roles_r17_'+k]=t||'roles';C.feats.push('r17:roles-'+k);}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function $(i){return document.getElementById(i);}
  function myTeam(){return C.me&&C.me.id?C.teamOf(C.me.id):null;}
  function tn(f,d,ty,v,w){try{if(typeof tone==='function')tone(f,d,ty,v,w);}catch(e){}}
  function isMuted(){try{return typeof muted==='function'&&muted();}catch(e){return false;}}
  var API=C.roles17=C.roles17||{};
  function tk(){var m=C.me||{};m.tk=m.tk||{};if(m.tk.r17ring==null)m.tk.r17ring=2;if(m.tk.r17cold==null)m.tk.r17cold=2;return m.tk;}
  var st=null;function css(){if(st)return;st=el('style',null,'@keyframes r17cold{0%,100%{filter:none}20%,60%{filter:hue-rotate(160deg) saturate(.6) brightness(.9)}40%,80%{filter:hue-rotate(150deg) saturate(.5) brightness(.8)}}@keyframes r17cf{0%{transform:translateY(-20px) rotate(0);opacity:1}100%{transform:translateY(105vh) rotate(540deg);opacity:.9}}',document.head);}

  /* ---- מתייוון 1: טלפון מזויף מצלצל אצל הקבוצה השנייה ---- */
  API.sendRing=function(){var t=myTeam();if(!t)return false;C.pub('ev/r17ring',{t:t,ts:C.nowT()});return true;};
  C.evh.r17ring=function(o){try{var t=myTeam();if(!t||o.t===t)return;
    for(var i=0;i<4;i++){tn(1320,.12,'sine',.05,i*.35);tn(1100,.12,'sine',.05,i*.35+.14);}
    C.feedLine({e:'📞',n:'יומן הטירה',m:'טלפון עתיק מצלצל באחד החדרים… אף אחד לא עונה',t:''});C.toast('📞 איפה מצלצל טלפון?');}catch(e){}};
  reg('tk_ring');

  /* ---- מתייוון 2: צמרמורת קור (גוון כחול קפוא לכמה שניות) ---- */
  var cdT=0;
  API.sendCold=function(){var t=myTeam();if(!t)return false;C.pub('ev/r17cold',{t:t,ts:C.nowT()});return true;};
  C.evh.r17cold=function(o){try{var t=myTeam();if(!t||o.t===t)return;css();var cv=document.querySelector('canvas');
    if(cv){cv.style.animation='r17cold 4s ease-in-out 1';clearTimeout(cdT);cdT=setTimeout(function(){cv.style.animation='';},4300);}
    C.toast('🥶 פתאום קר מאוד בטירה…');tn(330,.5,'sine',.04,0);tn(311,.6,'sine',.03,.3);}catch(e){}};
  reg('tk_cold');

  /* ---- מארח 1: גשם קונפטי ---- */
  function confetti(){css();var box=el('div','position:fixed;inset:0;z-index:62;pointer-events:none;overflow:hidden',null,document.body);
    var cols=['#ffd27a','#7ad7ff','#ff8ad1','#9dff8a','#fff'];
    for(var i=0;i<28;i++){el('div','position:absolute;top:0;left:'+(i*3.6+Math.random()*2).toFixed(1)+'%;width:8px;height:12px;background:'+cols[i%5]+';animation:r17cf '+(2.2+(i%5)*.35).toFixed(2)+'s linear '+((i%7)*.15).toFixed(2)+'s 1 both',null,box);}
    setTimeout(function(){if(box.parentNode)box.parentNode.removeChild(box);},4500);
    tn(659,.1,'triangle',.05,0);tn(784,.1,'triangle',.05,.1);tn(988,.1,'triangle',.05,.2);tn(1319,.3,'triangle',.05,.3);}
  API.sendConfetti=function(){C.pub('ev/r17conf',{ts:C.nowT()});confetti();C.showAnn('🎉 המארח מפזר קונפטי!');return true;};
  C.evh.r17conf=function(){try{confetti();C.feedLine({e:'🎉',n:'המארח',m:'גשם קונפטי בטירה',t:''});}catch(e){}};
  reg('host_confetti');

  /* ---- מארח 2: מנגינת מעוז צור לכולם ---- */
  var MZ=[[659,.3],[659,.3],[784,.3],[659,.3],[587,.3],[523,.6],[587,.3],[659,.3],[587,.3],[523,.3],[494,.3],[440,.6]];
  function maoz(){var w=0;MZ.forEach(function(n){tn(n[0],n[1]*.9,'triangle',.05,w);w+=n[1];});return w;}
  API.sendMaoz=function(){C.pub('ev/r17maoz',{ts:C.nowT()});maoz();C.showAnn('🕎 המארח פותח במעוז צור!');return true;};
  C.evh.r17maoz=function(){try{maoz();C.feedLine({e:'🕎',n:'המארח',m:'מנגינת מעוז צור נשמעת בטירה',t:''});C.toast('🕎 מעוז צור ישועתי…');}catch(e){}};
  reg('host_maoz');

  /* ---- סאונד 1: נקישה עדינה לכל כפתור בממשק (מוגבלת לאחת ב-120ms) ---- */
  var lastClk=0;
  API.uiClick=function(){tn(880,.03,'sine',.02,0);return true;};
  document.addEventListener('click',function(e){try{var t=e.target;if(!t||!t.closest||!t.closest('button'))return;var n=Date.now();if(n-lastClk<120||isMuted())return;lastClk=n;tn(880,.03,'sine',.018,0);}catch(x){}},true);
  reg('snd_uiclick','snd');

  /* ---- סאונד 2: ינשוף לילה (שני "הו" נמוכים, רק בחדרי גן/חצר, לא תדיר) ---- */
  var owlOn=true;
  function hoot(){tn(380,.22,'sine',.03,0);tn(320,.35,'sine',.03,.3);tn(380,.2,'sine',.025,1.1);tn(310,.4,'sine',.025,1.4);}
  API.hoot=function(){hoot();return true;};
  API.setOwl=function(v){owlOn=!!v;};
  setInterval(function(){try{if(!owlOn||document.hidden||isMuted()||!C.me||!C.me.name)return;
    var rm=String((window.curRoom&&window.curRoom.id)||'');if(!/garden|yard|roof|tower/i.test(rm))return;if(Math.random()<.12)hoot();}catch(e){}},9000);
  reg('snd_owl','snd');

  /* ---- ממשק ---- */
  function renderTk(){try{var card=document.querySelector('#tkm .card');if(!card)return;var box=$('tkRoles14');
    if(!box){box=el('div','margin-top:6px',null,card);box.id='tkRoles14';}
    box.textContent='';var c=tk();var msg=$('tkMsg')||el('div');
    function row(lbl,n,key,fn,say){var b=el('button','',lbl+' ('+n+')',box);b.className='sm';b.style.cssText='display:block;margin:6px 0';b.disabled=n<=0;
      b.addEventListener('click',function(){if(C.tkCool())return;c[key]--;C.saveMe();fn();msg.textContent=say;renderTk();});}
    row('📞 טלפון מצלצל',c.r17ring,'r17ring',API.sendRing,'📞 טלפון מזויף מצלצל אצל הקבוצה השנייה.');
    row('🥶 צמרמורת קור',c.r17cold,'r17cold',API.sendCold,'🥶 קור פתאומי נשלח לקבוצה השנייה.');
  }catch(e){console.error('r17 renderTk',e);}}
  var last=0;
  function hcool(msg){if(Date.now()-last<8000){msg.textContent='חכו '+Math.ceil((8000-(Date.now()-last))/1000)+' שניות.';return true;}last=Date.now();return false;}
  function renderHost(){try{var card=document.querySelector('#host .card');if(!card||$('hostRoles14'))return;
    var box=el('div','margin-top:8px;border-top:1px solid #8a7a5a;padding-top:6px',null,card);box.id='hostRoles14';
    var msg=el('div','min-height:18px;font-size:13px');
    var b1=el('button','','🎉 גשם קונפטי',box);b1.className='sm';b1.style.cssText='display:block;margin:6px 0';
    b1.addEventListener('click',function(){if(hcool(msg))return;API.sendConfetti();msg.textContent='🎉 קונפטי נשלח ✓';});
    var b2=el('button','','🕎 מעוז צור',box);b2.className='sm';b2.style.cssText='display:block;margin:6px 0';
    b2.addEventListener('click',function(){if(hcool(msg))return;API.sendMaoz();msg.textContent='🕎 המנגינה נשלחה ✓';});
    box.appendChild(msg);
  }catch(e){console.error('r17 renderHost',e);}}
  var tkb=$('tkb'),bh=$('bHost');
  if(tkb)tkb.addEventListener('click',function(){if(C.iAmTraitor())setTimeout(renderTk,0);});
  if(bh)bh.addEventListener('click',function(){if(C.isHost())setTimeout(renderHost,0);});
}catch(e){console.error('r17_roles',e);}});
