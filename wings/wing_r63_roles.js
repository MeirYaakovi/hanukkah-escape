/* wing_r63_roles: מתייוון: סורגים + סימני שאלה. מארח: גשם מתנות. סאונד: צרחת ציפור דורס (גן, גג, מגדל, עלייה).
   ביצועים: אנימציות חלון "טהורות" (תלויות בזמן המוחלט בלבד) רצות ב-30 לשנייה כשהמסך מצייר ב-50+ לשנייה (חצי עבודה בכל פריים שני),
   ונעצרות אוטומטית כשהמכשיר איטי או אחרי קלט כבד; אנימציות מצטברות (+=) לא נוגעים בהן. */
addWing('r63_roles',function(C){try{
  C.feat=C.feat||{};C.feats=C.feats||[];
  function reg(k,t){C.feat['roles_r63_'+k]=t||'ui';C.feats.push('r63:roles-'+k);}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function $(i){return document.getElementById(i);}
  function myTeam(){return C.me&&C.me.id?C.teamOf(C.me.id):null;}
  function tn(f,d,ty,v,w){try{if(typeof tone==='function')tone(f,d,ty,v,w);}catch(e){}}
  function isMuted(){try{return typeof muted==='function'&&muted();}catch(e){return false;}}
  var API=C.roles63=C.roles63||{};
  function tk(){var m=C.me;m.tk=m.tk||{};if(m.tk.r63qm==null)m.tk.r63qm=2;return m.tk;}
  var st=null;function css(){if(st)return;st=el('style',null,'@keyframes r63bars{0%{transform:translateY(-100%)}14%{transform:translateY(0)}84%{transform:translateY(0)}100%{transform:translateY(-100%)}}@keyframes r63qm{0%{transform:translateY(0) rotate(-8deg);opacity:0}10%{opacity:1}100%{transform:translateY(-115vh) rotate(10deg);opacity:.9}}@keyframes r63gift{0%{transform:translateY(0) rotate(0);opacity:0}8%{opacity:1}50%{transform:translateY(55vh) rotate(14deg)}100%{transform:translateY(118vh) rotate(-12deg);opacity:1}}',document.head);}
  function rm(e){if(e&&e.parentNode)e.parentNode.removeChild(e);}


  /* ---- מתייוון 2: סימני שאלה, סימני שאלה גדולים מרחפים מעל המסך (8 שניות) ---- */
  var qEl=null,qT=0;
  function qmarks(){css();rm(qEl);clearTimeout(qT);
    qEl=el('div','position:fixed;inset:0;z-index:61;pointer-events:none;overflow:hidden',null,document.body);
    for(var i=0;i<16;i++){var s=26+(i*37%50);el('div','position:absolute;bottom:-12vh;left:'+((i*29+7)%92)+'%;font:bold '+s+'px Georgia,serif;color:rgba(255,230,120,.88);text-shadow:0 0 8px #000,0 2px 4px #000;opacity:0;animation:r63qm '+(4+(i%5)*.6)+'s linear '+((i%8)*.45)+'s 1 both','?',qEl);}
    tn(392,.18,'triangle',.014,0);tn(440,.18,'triangle',.014,.2);tn(554,.4,'triangle',.014,.4);
    qT=setTimeout(function(){rm(qEl);qEl=null;},8600);}
  API.sendQmarks=function(){var t=myTeam();if(!t)return false;C.pub('ev/r63qm',{t:t,ts:C.nowT()});return true;};
  C.evh.r63qm=function(o){try{var t=myTeam();if(!t||o.t===t)return;qmarks();C.toast('❓ סימני שאלה בכל מקום!');}catch(e){}};
  API.qmarks=qmarks;reg('tk_qm');

  /* ---- מארח: גשם מתנות, קופסאות מתנה צונחות ומתנדנדות אצל כולם (9 שניות) ---- */
  var gEl=null,gT=0;
  function gifts(){css();rm(gEl);clearTimeout(gT);
    gEl=el('div','position:fixed;inset:0;z-index:62;pointer-events:none;overflow:hidden',null,document.body);
    for(var i=0;i<14;i++)el('div','position:absolute;top:-12vh;left:'+((i*23+5)%93)+'%;font-size:'+(28+(i*13%22))+'px;filter:drop-shadow(0 3px 3px rgba(0,0,0,.5));opacity:0;animation:r63gift '+(3.4+(i%4)*.5)+'s ease-in '+((i%7)*.5)+'s 1 both',['🎁','🎀','🎁','✨'][i%4],gEl);
    [659,784,988,1319].forEach(function(f,i){tn(f,.3,'triangle',.012,i*.1);});
    gT=setTimeout(function(){rm(gEl);gEl=null;},9200);}
  API.sendGifts=function(){C.pub('ev/r63gifts',{ts:C.nowT()});gifts();C.showAnn('🎁 המארח מוריד גשם מתנות!');return true;};
  C.evh.r63gifts=function(){try{gifts();C.feedLine({e:'🎁',n:'המארח',m:'גשם מתנות על הטירה',t:''});}catch(e){}};
  API.gifts=gifts;reg('host_gifts');

  /* ---- סאונד: צרחת ציפור דורס רחוקה (גן, גג, מגדל ועלייה), סוויפ יורד ---- */
  API.hawk=function(){[0,.55].forEach(function(d){for(var i=0;i<6;i++){tn(2200-i*210,.09,'sawtooth',.006,d+i*.05);}tn(1500,.3,'sine',.004,d+.1);});return true;};
  var on=true;API.setAmbient=function(v){on=!!v;};
  setInterval(function(){try{if(!on||document.hidden||isMuted()||!C.me||!C.me.name)return;
    var r=String((window.curRoom&&window.curRoom.id)||'');
    if(/^(g_|roof|tower|attic)/.test(r)&&Math.random()<.18)API.hawk();}catch(e){}},23000);
  reg('snd_hawk','snd');

  /* ---- ביצועים: מקצבים את אנימציות החלון הטהורות ל-30 לשנייה כשהמכשיר מצייר 50+ ----
     "טהורה" = לפי טקסט הפונקציה: בלי += -= ++ , בלי אקראיות, צלילים, פרסום או טוסט (אין מצב פנימי: תלויה רק ב-t).
     פריים שני מדולג כל עוד ממוצע זמן הפריים מתחת ל-20ms. ממוצע גבוה או כיבוי ידני = הכל חוזר לרוץ בכל פריים. */
  var P={on:true,fast:false,par:0,ema:16,lt:0,wrapped:0,skipped:0,rs:0};
  var BAD=/\+=|-=|\*=|\/=|\+\+|--|Math\.random|tone\(|sfx\(|toast\(|pub\(|Date\.now|setTimeout|setInterval|\.push\(/;
  function pure(f){try{if(f.__r63)return false;var s=Function.prototype.toString.call(f);return s.length<1500&&!BAD.test(s);}catch(e){return false;}}
  function wrap(f){var w=function(t){if(P.on&&P.fast&&P.par){P.skipped++;return;}f(t);};w.__r63=f;return w;}
  function scan(){var a=C.winAnim,n=0;for(var i=0;i<a.length;i++){var f=a[i];if(f&&f!==tick&&pure(f)){a[i]=wrap(f);n++;}}P.wrapped+=n;return n;}
  function tick(t){try{if(P.lt){var dt=(t-P.lt)*1000;if(dt>0&&dt<500)P.ema+=(dt-P.ema)*.05;}P.lt=t;P.fast=P.ema<20;P.par^=1;
    if(++P.rs>=600){P.rs=0;scan();}}catch(e){}}
  C.winAnim.push(tick);
  API.scan=scan;API.setThrottle=function(v){P.on=!!v;};
  API.stats=function(){return {wrapped:P.wrapped,skipped:P.skipped,ema:Math.round(P.ema*10)/10,fast:P.fast,total:C.winAnim.length};};
  API.unwrap=function(){var a=C.winAnim,n=0;for(var i=0;i<a.length;i++)if(a[i]&&a[i].__r63){a[i]=a[i].__r63;n++;}P.wrapped=0;return n;};
  /* מדידה: זמן CPU של כל אנימציות החלון ב-N קריאות, עם ובלי הקצבה (t סינתטי, פריימים רצופים) */
  API.bench=function(N){N=N||300;var a=C.winAnim,res={},save=P.fast;
    function run(fast){P.fast=fast;P.skipped=0;var t0=performance.now();for(var k=0;k<N;k++){P.par=k&1;var t=k/60;for(var i=0;i<a.length;i++){if(a[i]===tick)continue;try{a[i](t);}catch(e){}}}return performance.now()-t0;}
    run(false);res.before_ms=Math.round(run(false)*100)/100;res.after_ms=Math.round(run(true)*100)/100;res.skipped=P.skipped;P.fast=save;return res;};
  setTimeout(scan,2500);
  reg('perf_pure_anim_30','perf');

  /* ---- ממשק ---- */
  function renderTk(){try{var card=document.querySelector('#tkm .card');if(!card)return;var box=$('tkRoles63');
    if(!box){box=el('div','margin-top:6px',null,card);box.id='tkRoles63';}
    box.textContent='';var c=tk();var msg=$('tkMsg')||el('div');
    var d=el('button','','❓ סימני שאלה ('+c.r63qm+')',box);d.className='sm';d.style.cssText='display:block;margin:6px 0';d.disabled=c.r63qm<=0;
    d.addEventListener('click',function(){if(C.tkCool())return;c.r63qm--;C.saveMe();API.sendQmarks();msg.textContent='❓ סימני שאלה נשלחו לקבוצה השנייה.';renderTk();});
  }catch(e){console.error('r63 renderTk',e);}}
  var last=0;
  function hcool(msg){if(Date.now()-last<8000){msg.textContent='חכו '+Math.ceil((8000-(Date.now()-last))/1000)+' שניות.';return true;}last=Date.now();return false;}
  function renderHost(){try{var card=document.querySelector('#host .card');if(!card||$('hostRoles63'))return;
    var box=el('div','margin-top:8px;border-top:1px solid #8a7a5a;padding-top:6px',null,card);box.id='hostRoles63';
    var msg=el('div','min-height:18px;font-size:13px');
    var b=el('button','','🎁 גשם מתנות',box);b.className='sm';b.style.cssText='display:block;margin:6px 0';
    b.addEventListener('click',function(){if(hcool(msg))return;API.sendGifts();msg.textContent='🎁 המתנות יורדות ✓';});
    box.appendChild(msg);
  }catch(e){console.error('r63 renderHost',e);}}
  var tkb=$('tkb'),bh=$('bHost');
  if(tkb)tkb.addEventListener('click',function(){if(C.iAmTraitor())setTimeout(renderTk,0);});
  if(bh)bh.addEventListener('click',function(){if(C.isHost())setTimeout(renderHost,0);});
}catch(e){console.error('r63_roles',e);}});
