/* wing_r55_roles (ריצה 52): מתייוון - "יתושים" (ev/r55bugs, 2 שימושים), מתייוון - "דבש נוטף" (ev/r55honey, 2 שימושים),
   מארח - "גשם לביבות" (ev/r55latke), סאונד: נחירה רחוקה (מכובד השתקה ולשונית ברקע).
   עלות לפריים: אפס (CSS בזמן הפעלה, טיימרים איטיים, אלמנט אחד לכל אפקט שמוחלף בהפעלה חוזרת). */
addWing('r55_roles',function(C){try{
  C.feat=C.feat||{};C.feats=C.feats||[];
  function reg(k,t){C.feat['roles_r55_'+k]=t||'roles';C.feats.push('r55:roles-'+k);}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function $(i){return document.getElementById(i);}
  function myTeam(){return C.me&&C.me.id?C.teamOf(C.me.id):null;}
  function tn(f,d,ty,v,w){try{if(typeof tone==='function')tone(f,d,ty,v,w);}catch(e){}}
  function isMuted(){try{return typeof muted==='function'&&muted();}catch(e){return false;}}
  var API=C.roles55=C.roles55||{};
  function tk(){var m=C.me;m.tk=m.tk||{};if(m.tk.r55bugs==null)m.tk.r55bugs=2;if(m.tk.r55honey==null)m.tk.r55honey=2;return m.tk;}
  var st=null;function css(){if(st)return;st=el('style',null,'@keyframes r55bg{0%{transform:translate(0,0);opacity:0}10%{opacity:.9}30%{transform:translate(28vw,-12vh)}55%{transform:translate(-20vw,18vh)}80%{transform:translate(24vw,26vh)}100%{transform:translate(-8vw,-6vh);opacity:0}}@keyframes r55hn{0%{height:0;opacity:0}15%{opacity:.7}70%{height:var(--h);opacity:.7}100%{height:var(--h);opacity:0}}@keyframes r55lt{0%{transform:translateY(0) rotate(0);opacity:0}10%{opacity:1}100%{transform:translateY(112vh) rotate(300deg);opacity:1}}',document.head);}
  function clean(o){if(o.e&&o.e.parentNode)o.e.parentNode.removeChild(o.e);o.e=null;}

  /* ---- מתייוון 1: יתושים - להקה קטנה מזמזמת על המסך 6 שניות, לא חוסמת מגע ---- */
  var bg={e:null,t:0};
  function bugs(){try{css();clean(bg);
    bg.e=el('div','position:fixed;inset:0;z-index:62;pointer-events:none;overflow:hidden',null,document.body);
    for(var i=0;i<9;i++){el('div','position:absolute;left:'+(12+(i*9)%76)+'%;top:'+(18+(i*13)%60)+'%;font-size:'+(16+(i%3)*5)+'px;opacity:0;animation:r55bg '+(2.4+(i%4)*.5)+'s ease-in-out '+((i%5)*.3)+'s 2 both','🦟',bg.e);}
    clearTimeout(bg.t);bg.t=setTimeout(function(){clean(bg);},6600);
    for(var k=0;k<5;k++){tn(520+Math.random()*80,.5,'sawtooth',.004,k*.9);}}catch(e){}}
  API.bugs=bugs;
  API.sendBugs=function(){var t=myTeam();if(!t)return false;C.pub('ev/r55bugs',{t:t,ts:C.nowT()});return true;};
  C.evh.r55bugs=function(o){try{var t=myTeam();if(!t||!o||o.t===t)return;bugs();C.toast('🦟 להקת יתושים מזמזמת סביבכם!');}catch(e){}};
  reg('tk_bugs');

  /* ---- מתייוון 2: דבש נוטף - פסי דבש זהובים זוחלים מקצה המסך העליון ומתנקזים (6 שניות, חצי שקוף) ---- */
  var hn={e:null,t:0};
  function honey(){try{css();clean(hn);
    hn.e=el('div','position:fixed;left:0;right:0;top:0;height:60vh;z-index:62;pointer-events:none;overflow:hidden',null,document.body);
    for(var i=0;i<10;i++){var d=el('div','position:absolute;top:0;left:'+(3+i*10)+'%;width:'+(14+(i%3)*8)+'px;border-radius:0 0 12px 12px;background:linear-gradient(#e0a020,#f4c542);box-shadow:0 0 8px rgba(224,160,32,.6);opacity:0;animation:r55hn '+(4.5+(i%3)*.6)+'s ease-in '+((i%4)*.35)+'s 1 both',null,hn.e);
      d.style.setProperty('--h',(14+(i*17)%38)+'vh');}
    clearTimeout(hn.t);hn.t=setTimeout(function(){clean(hn);},6600);
    tn(260,.5,'sine',.015,0);tn(200,.6,'sine',.012,.4);}catch(e){}}
  API.honey=honey;
  API.sendHoney=function(){var t=myTeam();if(!t)return false;C.pub('ev/r55honey',{t:t,ts:C.nowT()});return true;};
  C.evh.r55honey=function(o){try{var t=myTeam();if(!t||!o||o.t===t)return;honey();C.toast('🍯 דבש נוטף על המסך!');}catch(e){}};
  reg('tk_honey');

  /* ---- מארח: גשם לביבות - לביבות נופלות ומתגלגלות מעל המסך לכולם ---- */
  var lt={e:null,t:0};
  function latke(){try{css();clean(lt);
    lt.e=el('div','position:fixed;inset:0;z-index:62;pointer-events:none;overflow:hidden',null,document.body);
    for(var i=0;i<14;i++){el('div','position:absolute;top:-40px;left:'+(3+i*6.9)+'%;font-size:'+(24+(i%3)*7)+'px;opacity:0;animation:r55lt '+(3+(i%4)*.5)+'s ease-in '+((i%6)*.3)+'s 1 both',i%4==3?'🍎':'🥞',lt.e);}
    clearTimeout(lt.t);lt.t=setTimeout(function(){clean(lt);},5800);
    [330,392,330,440,392].forEach(function(f,i){tn(f,.25,'triangle',.012,i*.3);});}catch(e){}}
  API.latke=latke;
  API.sendLatke=function(){C.pub('ev/r55latke',{ts:C.nowT()});latke();C.showAnn('🥞 המארח פותח מטבח: גשם לביבות עם רסק תפוחים!');return true;};
  C.evh.r55latke=function(){try{latke();C.feedLine({e:'🥞',n:'המארח',m:'גשם לביבות מעל הטירה!',t:''});}catch(e){}};
  reg('host_latke');

  /* ---- סאונד: נחירה רחוקה (שני נשימות עמוקות עם גרגור נמוך) ---- */
  function snore(){tn(95,.7,'sawtooth',.006,0);tn(70,.8,'sine',.01,.05);tn(110,.6,'sawtooth',.005,1.6);tn(75,.7,'sine',.009,1.65);}
  API.snore=function(){snore();return true;};
  var aOn=true;API.setAmbient=function(v){aOn=!!v;};
  setInterval(function(){try{if(!aOn||document.hidden||isMuted()||!C.me||!C.me.name)return;if(Math.random()<.3)snore();}catch(e){}},9000);
  reg('snd_snore','snd');

  /* ---- ממשק ---- */
  function renderTk(){try{var card=document.querySelector('#tkm .card');if(!card)return;var box=$('tkRoles55');
    if(!box){box=el('div','margin-top:6px',null,card);box.id='tkRoles55';}
    box.textContent='';var c=tk();var msg=$('tkMsg')||el('div');
    function row(lbl,k,fn,txt){var b=el('button','',lbl+' ('+c[k]+')',box);b.className='sm';b.style.cssText='display:block;margin:6px 0;min-height:48px';b.disabled=c[k]<=0;
      b.addEventListener('click',function(){if(C.tkCool())return;c[k]--;C.saveMe();fn();msg.textContent=txt;renderTk();});}
    row('🦟 יתושים','r55bugs',API.sendBugs,'🦟 הלהקה נשלחה לקבוצה השנייה.');
    row('🍯 דבש נוטף','r55honey',API.sendHoney,'🍯 הדבש נשלח לקבוצה השנייה.');
  }catch(e){console.error('r55 renderTk',e);}}
  var last=0;
  function renderHost(){try{var card=document.querySelector('#host .card');if(!card||$('hostRoles55'))return;
    var box=el('div','margin-top:8px;border-top:1px solid #8a7a5a;padding-top:6px',null,card);box.id='hostRoles55';
    var msg=el('div','min-height:18px;font-size:13px');
    var b=el('button','','🥞 גשם לביבות',box);b.className='sm';b.style.cssText='display:block;margin:6px 0;min-height:48px';
    b.addEventListener('click',function(){if(Date.now()-last<10000){msg.textContent='חכו כמה שניות.';return;}last=Date.now();API.sendLatke();msg.textContent='🥞 הלביבות יורדות ✓';});
    box.appendChild(msg);
  }catch(e){console.error('r55 renderHost',e);}}
  var tkb=$('tkb'),bh=$('bHost');
  if(tkb)tkb.addEventListener('click',function(){if(C.iAmTraitor())setTimeout(renderTk,0);});
  if(bh)bh.addEventListener('click',function(){if(C.isHost())setTimeout(renderHost,0);});
}catch(e){console.error('r55_roles',e);}});
