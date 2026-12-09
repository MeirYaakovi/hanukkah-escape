/* wing_r14_roles (ריצה 8): מתייוון: עכבר מזויף. מארח: בלונים לכולם, עובדת חנוכה.
   בנוי על C.evh / C.pub / C.tkCool. עלות לפריים: אפס (CSS בלבד, רק בזמן הפעלה). */
addWing('r14_roles',function(C){
  C.feat=C.feat||{};C.feats=C.feats||[];
  function reg(k){C.feat['roles_r14_'+k]='ui';C.feats.push('r14:roles-'+k);}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function $(i){return document.getElementById(i);}
  function myTeam(){return C.me&&C.me.id?C.teamOf(C.me.id):null;}
  var AC=null;
  function tn(f,d,ty,v,w){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime+(w||0);o.type=ty||'sine';o.frequency.setValueAtTime(f,t);g.gain.setValueAtTime(v||.05,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+d+.05);}catch(e){}}
  var API=C.roles14=C.roles14||{};
  function tk(){var m=C.me;m.tk=m.tk||{};if(m.tk.r14mouse==null)m.tk.r14mouse=2;return m.tk;}
  var st=null;function css(){if(st)return;st=el('style',null,'@keyframes r14run{0%{transform:translateX(0) scaleX(1)}100%{transform:translateX(-120vw) scaleX(1)}}@keyframes r14bob{0%,100%{margin-left:0}50%{margin-left:14px}}@keyframes r14up{0%{transform:translateY(0);opacity:1}100%{transform:translateY(-115vh);opacity:.9}}',document.head);}

  /* ---- מתייוון: עכבר מזויף רץ על המסך של הקבוצה השנייה ---- */
  API.sendMouse=function(){var t=myTeam();if(!t)return false;C.pub('ev/r14mouse',{t:t,ts:C.nowT()});return true;};
  C.evh.r14mouse=function(o){try{var t=myTeam();if(!t||o.t===t)return;css();
    var box=el('div','position:fixed;left:0;right:0;bottom:90px;height:44px;z-index:62;pointer-events:none;overflow:hidden',null,document.body);
    var m=el('div','position:absolute;left:100%;top:0;font-size:34px;animation:r14run 3.2s linear 1 both','🐭',box);
    var m2=el('div','position:absolute;left:100%;top:0;font-size:22px;animation:r14run 3.2s linear .5s 1 both','🐭',box);
    setTimeout(function(){if(box.parentNode)box.parentNode.removeChild(box);},4200);
    C.toast('🐭 משהו קטן ורץ ברצפה… עכבר?!');for(var i=0;i<6;i++)tn(1800+(i%2)*400,.04,'square',.03,i*.12);}catch(e){}};
  reg('tk_mouse');

  /* ---- מארח 1: בלונים לכולם ---- */
  var COL=['🎈','🎈','🎈','🕎'];
  function balloons(){css();var box=el('div','position:fixed;inset:0;z-index:62;pointer-events:none;overflow:hidden',null,document.body);
    for(var i=0;i<10;i++)el('div','position:absolute;bottom:-60px;left:'+(5+i*9.5)+'%;font-size:'+(30+(i%3)*8)+'px;animation:r14up '+(3+(i%4)*.6)+'s ease-in '+(i%5)*.2+'s 1 both',COL[i%4],box);
    setTimeout(function(){if(box.parentNode)box.parentNode.removeChild(box);},5200);
    [523,659,784,1047].forEach(function(f,i){tn(f,.15,'sine',.05,i*.09);});}
  API.sendBalloons=function(){C.pub('ev/r14balloons',{ts:C.nowT()});balloons();C.showAnn('🎈 המארח שלח בלונים לכולם!');return true;};
  C.evh.r14balloons=function(){try{balloons();C.showAnn('🎈 המארח שלח בלונים לכולם!');C.feedLine({e:'🎈',n:'המארח',m:'בלונים עולים מעל הטירה',t:''});}catch(e){}};
  reg('host_balloons');

  /* ---- מארח 2: עובדת חנוכה לכולם ---- */
  var FACTS=['חנוכה נמשך שמונה ימים, ובכל לילה מדליקים נר נוסף.','השמש הוא הנר שמדליק את שאר הנרות במנורת החנוכייה.','סביבון: נ'+"'"+' גימ"ל ה'+"'"+' ש'+"'"+' - "נס גדול היה שם".','מנהג לאכול מאכלים מטוגנים בשמן, כמו סופגניות ולביבות.','מדליקים את הנרות משמאל לימין, ומוסיפים נר חדש מימין.','הנרות נועדו להיראות, אז מניחים אותם ליד החלון או הפתח.','"חנוכה" פירושו "חינוך" או "הקדשה" - חידוש בית המקדש.','משחקים בסביבון בעזרת גלגול ארבע האותיות.'];
  var fi=0;
  API.sendFact=function(){var k=fi++%FACTS.length;C.pub('ev/r14fact',{k:k,ts:C.nowT()});showFact(k);return k;};
  function showFact(k){var m='🕎 הידעתם? '+FACTS[(k|0)%FACTS.length];C.showAnn(m);C.feedLine({e:'🕎',n:'המארח',m:m,t:''});tn(587,.2,'triangle',.05,0);tn(740,.25,'triangle',.05,.15);}
  C.evh.r14fact=function(o){try{showFact(o.k);}catch(e){}};
  reg('host_fact');

  /* ---- ממשק ---- */
  function renderTk8(){try{var card=document.querySelector('#tkm .card');if(!card)return;var box=$('tkRoles14');
    if(!box){box=el('div','margin-top:6px',null,card);box.id='tkRoles14';}
    box.textContent='';var c=tk();var msg=$('tkMsg')||el('div');
    var n=c.r14mouse,b=el('button','','🐭 עכבר מזויף ('+n+')',box);b.className='sm';b.style.cssText='display:block;margin:6px 0';b.disabled=n<=0;
    b.addEventListener('click',function(){if(C.tkCool())return;c.r14mouse--;C.saveMe();API.sendMouse();msg.textContent='🐭 עכבר רץ על המסך של הקבוצה השנייה.';renderTk8();});
  }catch(e){console.error('r14 renderTk',e);}}
  var last=0;
  function hcool(msg){if(Date.now()-last<8000){msg.textContent='חכו '+Math.ceil((8000-(Date.now()-last))/1000)+' שניות.';return true;}last=Date.now();return false;}
  function renderHost8(){try{var card=document.querySelector('#host .card');if(!card||$('hostRoles14'))return;
    var box=el('div','margin-top:8px;border-top:1px solid #8a7a5a;padding-top:6px',null,card);box.id='hostRoles14';
    var msg=el('div','min-height:18px;font-size:13px');
    var b1=el('button','','🎈 בלונים לכולם',box);b1.className='sm';b1.style.cssText='display:block;margin:6px 0';
    b1.addEventListener('click',function(){if(hcool(msg))return;API.sendBalloons();msg.textContent='🎈 הבלונים עולים ✓';});
    var b2=el('button','','🕎 עובדת חנוכה',box);b2.className='sm';b2.style.cssText='display:block;margin:6px 0';
    b2.addEventListener('click',function(){if(hcool(msg))return;API.sendFact();msg.textContent='🕎 העובדה נשלחה ✓';});
    box.appendChild(msg);
  }catch(e){console.error('r14 renderHost',e);}}
  var tkb=$('tkb'),bh=$('bHost');
  if(tkb)tkb.addEventListener('click',function(){if(C.iAmTraitor())setTimeout(renderTk8,0);});
  if(bh)bh.addEventListener('click',function(){if(C.isHost())setTimeout(renderHost8,0);});
});
