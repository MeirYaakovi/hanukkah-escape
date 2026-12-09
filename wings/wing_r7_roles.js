/* wing_r7_roles (ריצה 7): 2 יכולות מתייוון (סחרחורת, פתק מזויף) ו-2 יכולות מארח (גשם סופגניות, הדלקת נר).
   בנוי על C.evh / C.pub / C.tkCool. עלות לפריים: אפס (CSS בלבד, רק בזמן הפעלה). */
addWing('r7_roles',function(C){
  C.feat=C.feat||{};C.feats=C.feats||[];
  function reg(k){C.feat['roles_r7_'+k]='ui';C.feats.push('r7:roles-'+k);}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function $(i){return document.getElementById(i);}
  function myTeam(){return C.me&&C.me.id?C.teamOf(C.me.id):null;}
  function tn(f,d,ty,v,w){try{if(typeof tone==='function')tone(f,d,ty,v,w);}catch(e){}}
  var API=C.roles7=C.roles7||{};
  function tk(){var m=C.me;m.tk=m.tk||{};if(m.tk.r7dizzy==null)m.tk.r7dizzy=2;if(m.tk.r7note==null)m.tk.r7note=2;return m.tk;}
  var st=null;function css(){if(st)return;st=el('style',null,'@keyframes r7wob{0%,100%{transform:rotate(0) scale(1)}20%{transform:rotate(2.5deg) scale(1.04)}45%{transform:rotate(-2.5deg) scale(1.04)}70%{transform:rotate(1.8deg) scale(1.03)}}@keyframes r7fall{0%{transform:translateY(-12vh) rotate(0);opacity:1}100%{transform:translateY(112vh) rotate(360deg);opacity:.9}}',document.head);}

  /* ---- מתייוון 1: סחרחורת (התמונה אצל הקבוצה השנייה מתנדנדת 4 שניות) ---- */
  var dzT=0;
  API.sendDizzy=function(){var t=myTeam();if(!t)return false;C.pub('ev/r7dizzy',{t:t,ts:C.nowT()});return true;};
  C.evh.r7dizzy=function(o){try{var t=myTeam();if(!t||o.t===t)return;css();var cv=document.querySelector('canvas');
    if(cv){cv.style.animation='r7wob 1.1s ease-in-out 4';clearTimeout(dzT);dzT=setTimeout(function(){cv.style.animation='';},4600);}
    C.toast('🌀 סחרחורת פתאומית… הכול מתנדנד');tn(300,.4,'sine',.05,0);tn(220,.5,'sine',.05,.3);}catch(e){}};
  reg('tk_dizzy');

  /* ---- מתייוון 2: פתק מזויף (נמצא פתק מטעה ביומן הקבוצה השנייה) ---- */
  var NOTES=['מישהו השאיר פתק: "המפתח מתחת לשטיח"','פתק מקופל: "תנסו שוב את הקוד הקודם"','פתק על הקיר: "אל תסמכו על הרמז הראשון"','פתק מוזר: "הפתרון נמצא בחדר הסמוך"','פתק מרוח: "כל החפצים האדומים חשובים"'];
  API.sendNote=function(){var t=myTeam();if(!t)return false;var k=Math.floor(Math.random()*NOTES.length);C.pub('ev/r7note',{t:t,k:k,ts:C.nowT()});return k;};
  C.evh.r7note=function(o){try{var t=myTeam();if(!t||o.t===t)return;var m=NOTES[(o.k|0)%NOTES.length];
    C.feedLine({e:'📝',n:'יומן הטירה',m:m,t:''});C.toast('📝 '+m);tn(520,.08,'triangle',.05,0);tn(700,.1,'triangle',.05,.1);}catch(e){}};
  reg('tk_note');

  /* ---- מארח 1: גשם סופגניות לכולם ---- */
  function rain(){css();var box=el('div','position:fixed;inset:0;z-index:62;pointer-events:none;overflow:hidden',null,document.body);
    for(var i=0;i<12;i++)el('div','position:absolute;top:0;left:'+(4+i*8)+'%;font-size:'+(22+(i%3)*8)+'px;animation:r7fall '+(2.2+(i%4)*.5)+'s linear '+(i%5)*.25+'s 1 both',i%3?'🍩':'🕎',box);
    setTimeout(function(){if(box.parentNode)box.parentNode.removeChild(box);},4500);
    [660,784,988,1319].forEach(function(f,i){tn(f,.18,'triangle',.05,i*.1);});}
  API.sendDonuts=function(){C.pub('ev/r7donuts',{ts:C.nowT()});rain();C.showAnn('🍩 המארח מזמין גשם סופגניות!');return true;};
  C.evh.r7donuts=function(){try{rain();C.showAnn('🍩 המארח מזמין גשם סופגניות!');C.feedLine({e:'🍩',n:'המארח',m:'גשם סופגניות על הטירה',t:''});}catch(e){}};
  reg('host_donuts');

  /* ---- מארח 2: הדלקת נר חנוכה משותפת (מונה נרות 1-8) ---- */
  var lit=0,cEl=null,cT=0;
  function showCandles(n){lit=n;if(!cEl)cEl=el('div','position:fixed;top:44px;left:50%;transform:translateX(-50%);z-index:61;pointer-events:none;direction:rtl;background:rgba(26,16,32,.92);color:#ffd27a;border:2px solid #d8a64a;border-radius:14px;padding:6px 16px;font-weight:700;font-size:20px;display:none;text-align:center',null,document.body);
    var s='';for(var i=0;i<8;i++)s+=i<n?'🕯️':'▫️';cEl.textContent=s+'  נר '+n+' דולק';cEl.style.display='block';clearTimeout(cT);cT=setTimeout(function(){cEl.style.display='none';},5000);
    tn(440+n*60,.5,'sine',.06,0);tn(880+n*60,.4,'triangle',.04,.15);}
  API.sendCandleLight=function(){var n=lit%8+1;C.pub('ev/r7candle',{n:n,ts:C.nowT()});showCandles(n);C.showAnn('🕎 המארח הדליק נר '+n);return n;};
  C.evh.r7candle=function(o){try{var n=Math.max(1,Math.min(8,o.n|0));showCandles(n);C.feedLine({e:'🕎',n:'המארח',m:'הודלק נר '+n,t:''});}catch(e){}};
  API.litCount=function(){return lit;};
  reg('host_candle');

  /* ---- ממשק ---- */
  function renderTk7(){try{var card=document.querySelector('#tkm .card');if(!card)return;var box=$('tkRoles7');
    if(!box){box=el('div','margin-top:6px',null,card);box.id='tkRoles7';}
    box.textContent='';var c=tk();var msg=$('tkMsg')||el('div');
    function row(lbl,n,key,fn,say){var b=el('button','',lbl+' ('+n+')',box);b.className='sm';b.style.cssText='display:block;margin:6px 0';b.disabled=n<=0;
      b.addEventListener('click',function(){if(C.tkCool())return;c[key]--;C.saveMe();var r=fn();msg.textContent=say(r);renderTk7();});}
    row('🌀 סחרחורת לקבוצה השנייה',c.r7dizzy,'r7dizzy',API.sendDizzy,function(){return '🌀 המסך של הקבוצה השנייה מתנדנד.';});
    row('📝 פתק מזויף ביומן',c.r7note,'r7note',API.sendNote,function(){return '📝 פתק מטעה נשלח לקבוצה השנייה.';});
  }catch(e){console.error('r7 renderTk',e);}}
  var last=0;
  function hcool(msg){if(Date.now()-last<8000){msg.textContent='חכו '+Math.ceil((8000-(Date.now()-last))/1000)+' שניות.';return true;}last=Date.now();return false;}
  function renderHost7(){try{var card=document.querySelector('#host .card');if(!card||$('hostRoles7'))return;
    var box=el('div','margin-top:8px;border-top:1px solid #8a7a5a;padding-top:6px',null,card);box.id='hostRoles7';
    var msg=el('div','min-height:18px;font-size:13px');
    var b1=el('button','','🍩 גשם סופגניות',box);b1.className='sm';b1.style.cssText='display:block;margin:6px 0';
    b1.addEventListener('click',function(){if(hcool(msg))return;API.sendDonuts();msg.textContent='🍩 הגשם יורד ✓';});
    var b2=el('button','','🕎 הדלקת נר',box);b2.className='sm';b2.style.cssText='display:block;margin:6px 0';
    b2.addEventListener('click',function(){if(hcool(msg))return;var n=API.sendCandleLight();msg.textContent='🕎 נר '+n+' הודלק ✓';});
    box.appendChild(msg);
  }catch(e){console.error('r7 renderHost',e);}}
  var tkb=$('tkb'),bh=$('bHost');
  if(tkb)tkb.addEventListener('click',function(){if(C.iAmTraitor())setTimeout(renderTk7,0);});
  if(bh)bh.addEventListener('click',function(){if(C.isHost())setTimeout(renderHost7,0);});
});
