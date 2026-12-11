/* wing_r71_roles: מתייוון: עינית מנעול (ראייה מנהרתית) + חרקים זוחלים. מארח: זריחה חגיגית.
   סאונד: צהלת סוס (אורווה), צלצול מטבע שנופל (כספת/חדר סודי). ביצועים: הקצבת אנימציות חלון "טהורות" ארוכות ועם לולאות for
   (r63 דילגה עליהן: אורך מעל 1500 תווים או i++ בלולאה) ל-30 לשנייה כשהמסך מצייר 50+ לשנייה. */
addWing('r71_roles',function(C){try{
  C.feat=C.feat||{};C.feats=C.feats||[];
  function reg(k,t){C.feat['roles_r71_'+k]=t||'ui';C.feats.push('r71:roles-'+k);}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function $(i){return document.getElementById(i);}
  function myTeam(){return C.me&&C.me.id?C.teamOf(C.me.id):null;}
  function tn(f,d,ty,v,w){try{if(typeof tone==='function')tone(f,d,ty,v,w);}catch(e){}}
  function isMuted(){try{return typeof muted==='function'&&muted();}catch(e){return false;}}
  var API=C.roles71=C.roles71||{};
  function tk(){var m=C.me;m.tk=m.tk||{};if(m.tk.r71eye==null)m.tk.r71eye=2;if(m.tk.r71bug==null)m.tk.r71bug=2;return m.tk;}
  var st=null;function css(){if(st)return;st=el('style',null,'@keyframes r71eye{0%{transform:scale(3.2)}22%{transform:scale(.62)}78%{transform:scale(.62)}100%{transform:scale(3.2)}}@keyframes r71bug{0%{transform:translateX(0)}100%{transform:translateX(150vw)}}@keyframes r71wig{0%{transform:translateY(0) rotate(88deg)}50%{transform:translateY(14px) rotate(100deg)}100%{transform:translateY(0) rotate(88deg)}}@keyframes r71sun{0%{transform:translateY(60vh);opacity:0}15%{opacity:1}100%{transform:translateY(-12vh);opacity:1}}@keyframes r71glow{0%{opacity:0}35%{opacity:1}80%{opacity:1}100%{opacity:0}}',document.head);}
  function rm(e){if(e&&e.parentNode)e.parentNode.removeChild(e);}

  /* ---- מתייוון 1: עינית מנעול, הראייה נסגרת למעגל קטן באמצע המסך (7 שניות) ---- */
  var eEl=null,eT=0;
  function eye(){css();rm(eEl);clearTimeout(eT);
    eEl=el('div','position:fixed;inset:0;z-index:63;pointer-events:none;overflow:hidden',null,document.body);
    var h=el('div','position:absolute;left:50%;top:50%;width:70vmin;height:70vmin;margin:-35vmin 0 0 -35vmin;border-radius:50%;box-shadow:0 0 0 160vmax rgba(0,0,0,.96),inset 0 0 28px 10px rgba(0,0,0,.9);animation:r71eye 7s ease-in-out 1 both',null,eEl);
    tn(180,.5,'sine',.02,0);tn(120,.6,'sine',.02,.3);
    eT=setTimeout(function(){rm(eEl);eEl=null;},7400);}
  API.sendEye=function(){var t=myTeam();if(!t)return false;C.pub('ev/r71eye',{t:t,ts:C.nowT()});return true;};
  C.evh.r71eye=function(o){try{var t=myTeam();if(!t||o.t===t)return;eye();C.toast('🔑 הראייה נסגרת, רואים רק דרך עינית!');}catch(e){}};
  API.eye=eye;reg('tk_eye');

  /* ---- מתייוון 2: חרקים זוחלים, חיפושיות חוצות את המסך ומתנדנדות (8 שניות) ---- */
  var bEl=null,bT=0;
  function bugs(){css();rm(bEl);clearTimeout(bT);
    bEl=el('div','position:fixed;inset:0;z-index:61;pointer-events:none;overflow:hidden',null,document.body);
    for(var i=0;i<12;i++){var o=el('div','position:absolute;top:'+(8+(i*53%80))+'%;left:-14vw;animation:r71bug '+(4.6+(i%5)*.6)+'s linear '+((i%6)*.5)+'s 1 both',null,bEl);
      el('div','font-size:'+(26+(i*11%20))+'px;filter:drop-shadow(0 3px 2px rgba(0,0,0,.6));animation:r71wig .35s ease-in-out infinite',['🪲','🦗','🪲','🐞'][i%4],o);}
    [90,110,95,120,100,130].forEach(function(f,i){tn(f*8,.04,'square',.006,i*.07);});
    bT=setTimeout(function(){rm(bEl);bEl=null;},8600);}
  API.sendBugs=function(){var t=myTeam();if(!t)return false;C.pub('ev/r71bug',{t:t,ts:C.nowT()});return true;};
  C.evh.r71bug=function(o){try{var t=myTeam();if(!t||o.t===t)return;bugs();C.toast('🪲 חרקים זוחלים על המסך!');}catch(e){}};
  API.bugs=bugs;reg('tk_bug');

  /* ---- מארח: זריחה חגיגית, שמש זהובה עולה ומאירה את כל המסך אצל כולם (8 שניות) ---- */
  var sEl=null,sT=0;
  function sunrise(){css();rm(sEl);clearTimeout(sT);
    sEl=el('div','position:fixed;inset:0;z-index:62;pointer-events:none;overflow:hidden',null,document.body);
    el('div','position:absolute;inset:0;background:linear-gradient(to top,rgba(255,170,60,.55),rgba(255,120,80,.22) 45%,rgba(255,220,140,0));animation:r71glow 8s ease-in-out 1 both',null,sEl);
    el('div','position:absolute;left:50%;bottom:0;width:34vmin;height:34vmin;margin-left:-17vmin;border-radius:50%;background:radial-gradient(circle,#fffbe0 0,#ffd761 45%,rgba(255,170,50,.0) 72%);box-shadow:0 0 60px 30px rgba(255,200,90,.55);animation:r71sun 8s ease-out 1 both',null,sEl);
    [523,659,784,1047].forEach(function(f,i){tn(f,.5,'sine',.012,i*.25);});
    sT=setTimeout(function(){rm(sEl);sEl=null;},8400);}
  API.sendSun=function(){C.pub('ev/r71sun',{ts:C.nowT()});sunrise();C.showAnn('🌅 המארח מעלה זריחה חגיגית מעל הטירה!');return true;};
  C.evh.r71sun=function(){try{sunrise();C.feedLine({e:'🌅',n:'המארח',m:'זריחה חגיגית מעל הטירה',t:''});}catch(e){}};
  API.sunrise=sunrise;reg('host_sun');

  /* ---- סאונד 1: צהלת סוס שקטה באורווה (מנדנד יורד-עולה) ---- */
  API.nicker=function(){for(var i=0;i<7;i++){tn(300+Math.sin(i*1.1)*60-i*14,.12,'sawtooth',.005,i*.09);}tn(210,.5,'triangle',.004,.1);return true;};
  /* ---- סאונד 2: מטבע זהב נופל ומקפץ בכספת ובחדר הסודי ---- */
  API.coin=function(){[0,.28,.5,.65].forEach(function(d,i){tn(2600-i*180,.22/(i+1),'sine',.008/(i*.5+1),d);tn(3900-i*260,.1,'triangle',.003,d);});return true;};
  var on=true;API.setAmbient=function(v){on=!!v;};
  setInterval(function(){try{if(!on||document.hidden||isMuted()||!C.me||!C.me.name)return;
    var r=String((window.curRoom&&window.curRoom.id)||'');
    if(r==='g_stable'&&Math.random()<.2)API.nicker();
    else if(/^b_(vault|secret)/.test(r)&&Math.random()<.2)API.coin();}catch(e){}},27000);
  reg('snd_nicker','snd');reg('snd_coin','snd');

  /* ---- ביצועים: הקצבה ל-30 לשנייה גם לאנימציות "טהורות" ארוכות/עם לולאות for (r63 דילגה עליהן) ----
     כמו r63: אין += -= ++ מחוץ לכותרת for, אין אקראיות/צלילים/פרסום/טוסט. כותרת for מהצורה for(var i=0;i<n;i++) לא נחשבת מצב. */
  var P={on:true,fast:false,par:0,ema:16,lt:0,wrapped:0,skipped:0,rs:0};
  var BAD=/\+=|-=|\*=|\/=|\+\+|--|Math\.random|tone\(|sfx\(|toast\(|pub\(|Date\.now|setTimeout|setInterval|\.push\(/;
  var FOR=/for\s*\(\s*(var\s+)?\w+\s*=\s*[^;()]+;\s*\w+\s*<=?\s*[^;()]+;\s*(\w+\+\+|\+\+\w+)\s*\)/g;
  function pure(f){try{if(f.__r63||f.__r71)return false;var s=Function.prototype.toString.call(f);if(s.length>6000)return false;
    var s2=s.replace(FOR,'for(;;)');return !BAD.test(s2);}catch(e){return false;}}
  function wrap(f){var w=function(t){if(P.on&&P.fast&&P.par){P.skipped++;return;}f(t);};w.__r63=f;w.__r71=f;return w;}
  function scan(){var a=C.winAnim,n=0;for(var i=0;i<a.length;i++){var f=a[i];if(f&&f!==tick&&pure(f)){a[i]=wrap(f);n++;}}P.wrapped+=n;return n;}
  function tick(t){try{if(P.lt){var dt=(t-P.lt)*1000;if(dt>0&&dt<500)P.ema+=(dt-P.ema)*.05;}P.lt=t;P.fast=P.ema<20;P.par^=1;
    if(++P.rs>=600){P.rs=0;scan();}}catch(e){}}
  C.winAnim.push(tick);
  API.scan=scan;API.setThrottle=function(v){P.on=!!v;};
  API.stats=function(){return {wrapped:P.wrapped,skipped:P.skipped,ema:Math.round(P.ema*10)/10,fast:P.fast,total:C.winAnim.length};};
  API.unwrap=function(){var a=C.winAnim,n=0;for(var i=0;i<a.length;i++)if(a[i]&&a[i].__r71){a[i]=a[i].__r71;n++;}P.wrapped=0;return n;};
  /* מדידה: רק האנימציות ש-r71 עטפה, N קריאות ברצף עם ובלי דילוג */
  API.bench=function(N){N=N||300;var a=C.winAnim,res={},save=P.fast;
    function run(fast){P.fast=fast;P.skipped=0;var t0=performance.now();for(var k=0;k<N;k++){P.par=k&1;var t=k/60;for(var i=0;i<a.length;i++){if(a[i]&&a[i].__r71){try{a[i](t);}catch(e){}}}}return performance.now()-t0;}
    run(false);res.before_ms=Math.round(run(false)*100)/100;res.after_ms=Math.round(run(true)*100)/100;res.skipped=P.skipped;P.fast=save;return res;};
  setTimeout(scan,3200);
  reg('perf_pure_long_anim_30','perf');

  /* ---- ממשק ---- */
  function renderTk(){try{var card=document.querySelector('#tkm .card');if(!card)return;var box=$('tkRoles64');
    if(!box){box=el('div','margin-top:6px',null,card);box.id='tkRoles64';}
    box.textContent='';var c=tk();var msg=$('tkMsg')||el('div');
    var d=el('button','','🔑 עינית מנעול ('+c.r71eye+')',box);d.className='sm';d.style.cssText='display:block;margin:6px 0';d.disabled=c.r71eye<=0;
    d.addEventListener('click',function(){if(C.tkCool())return;c.r71eye--;C.saveMe();API.sendEye();msg.textContent='🔑 עינית מנעול נשלחה לקבוצה השנייה.';renderTk();});
    var g=el('button','','🪲 חרקים זוחלים ('+c.r71bug+')',box);g.className='sm';g.style.cssText='display:block;margin:6px 0';g.disabled=c.r71bug<=0;
    g.addEventListener('click',function(){if(C.tkCool())return;c.r71bug--;C.saveMe();API.sendBugs();msg.textContent='🪲 החרקים נשלחו לקבוצה השנייה.';renderTk();});
  }catch(e){console.error('r71 renderTk',e);}}
  var last=0;
  function hcool(msg){if(Date.now()-last<8000){msg.textContent='חכו '+Math.ceil((8000-(Date.now()-last))/1000)+' שניות.';return true;}last=Date.now();return false;}
  function renderHost(){try{var card=document.querySelector('#host .card');if(!card||$('hostRoles64'))return;
    var box=el('div','margin-top:8px;border-top:1px solid #8a7a5a;padding-top:6px',null,card);box.id='hostRoles64';
    var msg=el('div','min-height:18px;font-size:13px');
    var b=el('button','','🌅 זריחה חגיגית',box);b.className='sm';b.style.cssText='display:block;margin:6px 0';
    b.addEventListener('click',function(){if(hcool(msg))return;API.sendSun();msg.textContent='🌅 השמש עולה ✓';});
    box.appendChild(msg);
  }catch(e){console.error('r71 renderHost',e);}}
  var tkb=$('tkb'),bh=$('bHost');
  if(tkb)tkb.addEventListener('click',function(){if(C.iAmTraitor())setTimeout(renderTk,0);});
  if(bh)bh.addEventListener('click',function(){if(C.isHost())setTimeout(renderHost,0);});
}catch(e){console.error('r71_roles',e);}});
