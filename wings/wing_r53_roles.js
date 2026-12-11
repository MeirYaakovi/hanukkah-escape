/* wing_r53_roles: מתייוון: אפר נופל + עיניים בחושך. מארח: אבקת פיות. סאונד: דפיקות רחוקות על דלת.
   עלות לפריים: אפס (CSS בזמן הפעלה + טיימר איטי). הפעלה כפולה מחליפה את הצומת הקיים ולא מערימה. */
addWing('r53_roles',function(C){try{
  C.feat=C.feat||{};C.feats=C.feats||[];
  function reg(k,t){C.feat['roles_r53_'+k]=t||'ui';C.feats.push('r53:roles-'+k);}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function $(i){return document.getElementById(i);}
  function myTeam(){return C.me&&C.me.id?C.teamOf(C.me.id):null;}
  function tn(f,d,ty,v,w){try{if(typeof tone==='function')tone(f,d,ty,v,w);}catch(e){}}
  function isMuted(){try{return typeof muted==='function'&&muted();}catch(e){return false;}}
  var API=C.roles53=C.roles53||{};
  function tk(){var m=C.me;m.tk=m.tk||{};if(m.tk.r53ash==null)m.tk.r53ash=2;if(m.tk.r53eyes==null)m.tk.r53eyes=2;return m.tk;}
  var st=null;function css(){if(st)return;st=el('style',null,'@keyframes r53fade{0%{opacity:0}15%{opacity:1}85%{opacity:1}100%{opacity:0}}@keyframes r53ash{0%{transform:translate(0,-8vh) rotate(0deg)}100%{transform:translate(-6vw,112vh) rotate(260deg)}}@keyframes r53blink{0%,100%{transform:scaleY(1)}45%,55%{transform:scaleY(.08)}}@keyframes r53fairy{0%{transform:translate(0,0) scale(.6);opacity:0}15%{opacity:1}100%{transform:translate(var(--dx,10vw),-105vh) scale(1.1);opacity:0}}',document.head);}
  function rm(e){if(e&&e.parentNode)e.parentNode.removeChild(e);}

  /* ---- מתייוון 1: אפר נופל, המסך מחשיך ופתיתי אפר יורדים (8 שניות) ---- */
  var aEl=null,aT=0;
  function ash(){css();rm(aEl);clearTimeout(aT);
    aEl=el('div','position:fixed;inset:0;z-index:61;pointer-events:none;overflow:hidden;background:linear-gradient(rgba(60,55,50,.45),rgba(30,28,26,.55));animation:r53fade 8s ease-in-out 1 both',null,document.body);
    for(var i=0;i<22;i++)el('span','position:absolute;top:0;left:'+((i*37)%100)+'%;font-size:'+(10+(i%4)*5)+'px;color:#bbb;opacity:.8;animation:r53ash '+(3.5+(i%5)*.8)+'s linear '+((i%7)*.35)+'s infinite',i%3?'●':'▪',aEl);
    tn(80,.8,'sawtooth',.01,0);tn(60,.8,'sawtooth',.01,.5);
    aT=setTimeout(function(){rm(aEl);aEl=null;},8300);}
  API.sendAsh=function(){var t=myTeam();if(!t)return false;C.pub('ev/r53ash',{t:t,ts:C.nowT()});return true;};
  C.evh.r53ash=function(o){try{var t=myTeam();if(!t||o.t===t)return;ash();C.toast('🌋 אפר יורד מהשמיים...');}catch(e){}};
  API.ash=ash;reg('tk_ash');

  /* ---- מתייוון 2: זוגות עיניים נוצצות מהחושך בשולי המסך (9 שניות) ---- */
  var eEl=null,eT=0;
  function eyes(){css();rm(eEl);clearTimeout(eT);
    eEl=el('div','position:fixed;inset:0;z-index:61;pointer-events:none;overflow:hidden;box-shadow:inset 0 0 140px 60px rgba(0,0,0,.8);animation:r53fade 9s ease-in-out 1 both',null,document.body);
    var pos=[[6,18],[88,30],[10,62],[84,70],[48,88],[50,6]];
    pos.forEach(function(p,i){el('div','position:absolute;left:'+p[0]+'%;top:'+p[1]+'%;font-size:'+(26+(i%3)*8)+'px;filter:drop-shadow(0 0 6px #ff0);animation:r53blink '+(2+i*.4)+'s ease-in-out '+(i*.3)+'s infinite','👀',eEl);});
    tn(196,.5,'triangle',.02,0);tn(185,.6,'triangle',.02,.6);
    eT=setTimeout(function(){rm(eEl);eEl=null;},9300);}
  API.sendEyes=function(){var t=myTeam();if(!t)return false;C.pub('ev/r53eyes',{t:t,ts:C.nowT()});return true;};
  C.evh.r53eyes=function(o){try{var t=myTeam();if(!t||o.t===t)return;eyes();C.toast('👀 מישהו מסתכל עליכם מהחושך...');}catch(e){}};
  API.eyes=eyes;reg('tk_eyes');

  /* ---- מארח: אבקת פיות נוצצת עולה מלמטה אצל כולם ---- */
  var fEl=null,fT=0;
  function fairy(){css();rm(fEl);clearTimeout(fT);
    fEl=el('div','position:fixed;inset:0;z-index:62;pointer-events:none;overflow:hidden',null,document.body);
    var s=['✨','🧚','⭐','💫'];
    for(var i=0;i<16;i++)el('span','position:absolute;bottom:-40px;left:'+(3+i*6)+'%;--dx:'+((i%2?1:-1)*(4+i%5*3))+'vw;font-size:'+(18+(i%3)*8)+'px;opacity:0;animation:r53fairy '+(5+(i%4)*.8)+'s ease-out '+((i%6)*.5)+'s 1 both',s[i%4],fEl);
    [1319,1568,1760,2093,1760,1568].forEach(function(f,i){tn(f,.18,'sine',.012,i*.2);});
    fT=setTimeout(function(){rm(fEl);fEl=null;},10500);}
  API.sendFairy=function(){C.pub('ev/r53fairy',{ts:C.nowT()});fairy();C.showAnn('🧚 המארח מפזר אבקת פיות על הטירה!');return true;};
  C.evh.r53fairy=function(){try{fairy();C.feedLine({e:'🧚',n:'המארח',m:'אבקת פיות נוצצת עולה באוויר',t:''});}catch(e){}};
  API.fairy=fairy;reg('host_fairy');

  /* ---- סאונד: דפיקות רחוקות על דלת (היכלים וקומה 2) ---- */
  API.knock=function(){[0,.28,.56,1.6,1.88].forEach(function(w){tn(95,.09,'square',.03,w);tn(150,.05,'triangle',.02,w);});return true;};
  var on=true;API.setAmbient=function(v){on=!!v;};
  setInterval(function(){try{if(!on||document.hidden||isMuted()||!C.me||!C.me.name)return;
    var r=String((window.curRoom&&window.curRoom.id)||'');
    if(/^(hall|f2_|archive|studio|garage)/.test(r)&&Math.random()<.15)API.knock();}catch(e){}},23000);
  reg('snd_knock','snd');

  /* ---- ממשק ---- */
  function renderTk(){try{var card=document.querySelector('#tkm .card');if(!card)return;var box=$('tkRoles53');
    if(!box){box=el('div','margin-top:6px',null,card);box.id='tkRoles53';}
    box.textContent='';var c=tk();var msg=$('tkMsg')||el('div');
    var b=el('button','','🌋 אפר ('+c.r53ash+')',box);b.className='sm';b.style.cssText='display:block;margin:6px 0';b.disabled=c.r53ash<=0;
    b.addEventListener('click',function(){if(C.tkCool())return;c.r53ash--;C.saveMe();API.sendAsh();msg.textContent='🌋 אפר נשלח לקבוצה השנייה.';renderTk();});
    var d=el('button','','👀 עיניים בחושך ('+c.r53eyes+')',box);d.className='sm';d.style.cssText='display:block;margin:6px 0';d.disabled=c.r53eyes<=0;
    d.addEventListener('click',function(){if(C.tkCool())return;c.r53eyes--;C.saveMe();API.sendEyes();msg.textContent='👀 עיניים נשלחו לקבוצה השנייה.';renderTk();});
  }catch(e){console.error('r53 renderTk',e);}}
  var last=0;
  function hcool(msg){if(Date.now()-last<8000){msg.textContent='חכו '+Math.ceil((8000-(Date.now()-last))/1000)+' שניות.';return true;}last=Date.now();return false;}
  function renderHost(){try{var card=document.querySelector('#host .card');if(!card||$('hostRoles53'))return;
    var box=el('div','margin-top:8px;border-top:1px solid #8a7a5a;padding-top:6px',null,card);box.id='hostRoles53';
    var msg=el('div','min-height:18px;font-size:13px');
    var b=el('button','','🧚 אבקת פיות',box);b.className='sm';b.style.cssText='display:block;margin:6px 0';
    b.addEventListener('click',function(){if(hcool(msg))return;API.sendFairy();msg.textContent='🧚 האבקה באוויר ✓';});
    box.appendChild(msg);
  }catch(e){console.error('r53 renderHost',e);}}
  var tkb=$('tkb'),bh=$('bHost');
  if(tkb)tkb.addEventListener('click',function(){if(C.iAmTraitor())setTimeout(renderTk,0);});
  if(bh)bh.addEventListener('click',function(){if(C.isHost())setTimeout(renderHost,0);});
}catch(e){console.error('r53_roles',e);}});
