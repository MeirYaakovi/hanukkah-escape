/* wing_r13_roles (ריצה 13): 2 יכולות מתייוון (הבהוב אורות, שמועת פיגור), 2 יכולות מארח (טריוויה חנוכה, זיקוקים)
   ו-2 שדרוגי סאונד (צליל התראה ליומן, פצפוץ אש בקמין). עלות לפריים: אפס (CSS בזמן הפעלה + טיימר איטי). */
addWing('r13_roles',function(C){try{
  C.feat=C.feat||{};C.feats=C.feats||[];
  function reg(k,t){C.feat['roles_r13_'+k]=t||'roles';C.feats.push('r13:roles-'+k);}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function $(i){return document.getElementById(i);}
  function myTeam(){return C.me&&C.me.id?C.teamOf(C.me.id):null;}
  function tn(f,d,ty,v,w){try{if(typeof tone==='function')tone(f,d,ty,v,w);}catch(e){}}
  function isMuted(){try{return typeof muted==='function'&&muted();}catch(e){return false;}}
  var API=C.roles13=C.roles13||{};
  function tk(){var m=C.me;m.tk=m.tk||{};if(m.tk.r13flick==null)m.tk.r13flick=2;if(m.tk.r13lag==null)m.tk.r13lag=2;return m.tk;}
  var st=null;function css(){if(st)return;st=el('style',null,'@keyframes r13fl{0%,100%{filter:brightness(1)}12%{filter:brightness(.25)}24%{filter:brightness(1.1)}38%{filter:brightness(.15)}52%{filter:brightness(.9)}70%{filter:brightness(.3)}}@keyframes r13fw{0%{transform:translate(-50%,0) scale(.2);opacity:1}70%{opacity:1}100%{transform:translate(var(--dx),var(--dy)) scale(1);opacity:0}}',document.head);}

  /* ---- מתייוון 1: הבהוב אורות אצל הקבוצה השנייה ---- */
  var flT=0;
  API.sendFlicker=function(){var t=myTeam();if(!t)return false;C.pub('ev/r13flick',{t:t,ts:C.nowT()});return true;};
  C.evh.r13flick=function(o){try{var t=myTeam();if(!t||o.t===t)return;css();var cv=document.querySelector('canvas');
    if(cv){cv.style.animation='r13fl 1.2s steps(1,end) 3';clearTimeout(flT);flT=setTimeout(function(){cv.style.animation='';},3800);}
    C.toast('💡 האורות מהבהבים… משהו לא תקין בחשמל');tn(70,.15,'square',.05,0);tn(55,.12,'square',.05,.5);tn(80,.15,'square',.05,1.1);}catch(e){}};
  reg('tk_flicker');

  /* ---- מתייוון 2: שמועת פיגור (הקבוצה השנייה "שומעת" שהיא מפגרת) ---- */
  API.sendLag=function(){var t=myTeam();if(!t)return false;var n=(3+Math.floor(Math.random()*7))*10;C.pub('ev/r13lag',{t:t,n:n,ts:C.nowT()});return n;};
  C.evh.r13lag=function(o){try{var t=myTeam();if(!t||o.t===t)return;var n=Math.max(10,Math.min(90,o.n|0));
    var m='שמועה ביומן: הקבוצה השנייה הקדימה אתכם ב-'+n+' נקודות, כך אומרים';C.feedLine({e:'📉',n:'יומן הטירה',m:m,t:''});C.toast('📉 '+m);tn(392,.15,'triangle',.05,0);tn(294,.25,'triangle',.05,.15);}catch(e){}};
  reg('tk_lag');

  /* ---- מארח 1: טריוויה חנוכה (שאלה לכולם, התשובה נחשפת אחרי 15 שניות) ---- */
  var Q=[['כמה נרות מדליקים בסך הכול בלילה השלישי (בלי שמש)?','4 (שלושה ועוד שמש)'],['באיזו שפה כתוב על הסביבון "נס גדול היה פה" בחו"ל?','בעברית: נ-ג-ה-פ'],['איזה נס קרה עם פך השמן?','הוא דלק שמונה ימים'],['מה שם הסבא של המכבים?','מתתיהו הכהן'],['באיזה חודש עברי חל חנוכה?','כסלו (וטבת)'],['מה שם הגיבורה שקיצצה את ראש האויב בסיפור יהודית?','יהודית'],['כמה נרות יש בחנוכייה, כולל השמש?','תשעה']];
  var tqEl=null,tqT=0,tqT2=0;
  function showTrivia(k){var q=Q[(k|0)%Q.length];if(!tqEl)tqEl=el('div','position:fixed;top:48px;left:8px;right:8px;z-index:63;pointer-events:none;direction:rtl;text-align:center;background:rgba(26,16,32,.94);color:#ffd27a;border:2px solid #d8a64a;border-radius:14px;padding:8px 12px;font-weight:700;font-size:16px;display:none',null,document.body);
    tqEl.textContent='🎓 טריוויה מהמארח: '+q[0];tqEl.style.display='block';clearTimeout(tqT);clearTimeout(tqT2);
    tqT=setTimeout(function(){tqEl.textContent='✅ התשובה: '+q[1];tn(784,.15,'triangle',.05,0);tn(1047,.25,'triangle',.05,.12);},15000);
    tqT2=setTimeout(function(){tqEl.style.display='none';},22000);
    tn(523,.1,'triangle',.05,0);tn(659,.1,'triangle',.05,.1);tn(784,.2,'triangle',.05,.2);}
  API.sendTrivia=function(i){var k=(i==null?Math.floor(Math.random()*Q.length):i|0)%Q.length;C.pub('ev/r13trivia',{k:k,ts:C.nowT()});showTrivia(k);C.showAnn('🎓 המארח שואל שאלת טריוויה!');return Q[k][0];};
  C.evh.r13trivia=function(o){try{showTrivia(o.k|0);C.feedLine({e:'🎓',n:'המארח',m:'שאלת טריוויה: '+Q[(o.k|0)%Q.length][0],t:''});}catch(e){}};
  reg('host_trivia');

  /* ---- מארח 2: זיקוקים לכולם ---- */
  function fireworks(){css();var box=el('div','position:fixed;inset:0;z-index:62;pointer-events:none;overflow:hidden',null,document.body);
    var cols=['#ffd27a','#7ad7ff','#ff8ad1','#9dff8a'];
    for(var b=0;b<3;b++){var cx=20+b*30,cy=25+(b%2)*18;
      for(var i=0;i<10;i++){var a=i/10*6.283,r=60+(b*13)%30;
        var d=el('div','position:absolute;left:'+cx+'%;top:'+cy+'%;width:8px;height:8px;border-radius:50%;background:'+cols[(b+i)%4]+';box-shadow:0 0 8px '+cols[(b+i)%4]+';--dx:'+Math.round(Math.cos(a)*r)+'px;--dy:'+Math.round(Math.sin(a)*r)+'px;animation:r13fw 1.3s ease-out '+(b*.45)+'s 1 both',null,box);}}
    setTimeout(function(){if(box.parentNode)box.parentNode.removeChild(box);},3200);
    [0,.45,.9].forEach(function(w){tn(180,.25,'sawtooth',.04,w);tn(1200,.3,'triangle',.03,w+.12);});}
  API.sendFireworks=function(){C.pub('ev/r13fw',{ts:C.nowT()});fireworks();C.showAnn('🎆 המארח משגר זיקוקים!');return true;};
  C.evh.r13fw=function(){try{fireworks();C.feedLine({e:'🎆',n:'המארח',m:'זיקוקים מעל הטירה',t:''});}catch(e){}};
  reg('host_fireworks');

  /* ---- סאונד 1: צליל התראה עדין לכל שורת יומן (מוגבל לאחת ב-1.5 שניות) ---- */
  var lastTick=0,ff=C.feedLine;
  if(typeof ff==='function'&&!ff.__r13){var nf=function(){try{var n=Date.now();if(n-lastTick>1500){lastTick=n;tn(1175,.06,'sine',.025,0);tn(1568,.08,'sine',.02,.06);}}catch(e){}return ff.apply(this,arguments);};nf.__r13=1;C.feedLine=nf;}
  API.feedTick=function(){lastTick=0;tn(1175,.06,'sine',.025,0);return true;};
  reg('snd_feedtick','snd');

  /* ---- סאונד 2: פצפוץ אש בקמין (פיצוצים שקטים אקראיים, רק כשהמשחק פעיל והלשונית גלויה) ---- */
  var crOn=true;
  function crack(){var a=1+Math.floor(Math.random()*3);for(var i=0;i<a;i++)tn(900+Math.random()*1800,.025,'square',.012,i*.05+Math.random()*.04);}
  API.crackle=function(){crack();return true;};
  API.setCrackle=function(v){crOn=!!v;};
  setInterval(function(){try{if(!crOn||document.hidden||isMuted()||!C.me||!C.me.name)return;
    var rm=window.curRoom&&window.curRoom.id;if(rm&&rm!=='hall'&&rm!=='kitchen'&&rm!=='tower')return;if(Math.random()<.55)crack();}catch(e){}},1700);
  reg('snd_crackle','snd');

  /* ---- ממשק ---- */
  function renderTk(){try{var card=document.querySelector('#tkm .card');if(!card)return;var box=$('tkRoles13');
    if(!box){box=el('div','margin-top:6px',null,card);box.id='tkRoles13';}
    box.textContent='';var c=tk();var msg=$('tkMsg')||el('div');
    function row(lbl,n,key,fn,say){var b=el('button','',lbl+' ('+n+')',box);b.className='sm';b.style.cssText='display:block;margin:6px 0';b.disabled=n<=0;
      b.addEventListener('click',function(){if(C.tkCool())return;c[key]--;C.saveMe();var r=fn();msg.textContent=say(r);renderTk();});}
    row('💡 הבהוב אורות לקבוצה השנייה',c.r13flick,'r13flick',API.sendFlicker,function(){return '💡 האורות אצל הקבוצה השנייה מהבהבים.';});
    row('📉 שמועת פיגור',c.r13lag,'r13lag',API.sendLag,function(){return '📉 שמועה מטעה נשלחה לקבוצה השנייה.';});
  }catch(e){console.error('r13 renderTk',e);}}
  var last=0;
  function hcool(msg){if(Date.now()-last<8000){msg.textContent='חכו '+Math.ceil((8000-(Date.now()-last))/1000)+' שניות.';return true;}last=Date.now();return false;}
  function renderHost(){try{var card=document.querySelector('#host .card');if(!card||$('hostRoles13'))return;
    var box=el('div','margin-top:8px;border-top:1px solid #8a7a5a;padding-top:6px',null,card);box.id='hostRoles13';
    var msg=el('div','min-height:18px;font-size:13px');
    var b1=el('button','','🎓 טריוויה חנוכה',box);b1.className='sm';b1.style.cssText='display:block;margin:6px 0';
    b1.addEventListener('click',function(){if(hcool(msg))return;API.sendTrivia();msg.textContent='🎓 השאלה נשלחה, התשובה אחרי 15 שניות ✓';});
    var b2=el('button','','🎆 זיקוקים',box);b2.className='sm';b2.style.cssText='display:block;margin:6px 0';
    b2.addEventListener('click',function(){if(hcool(msg))return;API.sendFireworks();msg.textContent='🎆 זיקוקים שוגרו ✓';});
    box.appendChild(msg);
  }catch(e){console.error('r13 renderHost',e);}}
  var tkb=$('tkb'),bh=$('bHost');
  if(tkb)tkb.addEventListener('click',function(){if(C.iAmTraitor())setTimeout(renderTk,0);});
  if(bh)bh.addEventListener('click',function(){if(C.isHost())setTimeout(renderHost,0);});
}catch(e){console.error('r13_roles',e);}});
