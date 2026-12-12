/* wing_r74_roles: מתייוון: סורגי כלא (חוסמים את הצדדים) + פתקים דביקים (פתקים מטעים שאפשר לקלף בלחיצה).
   מארח: מגילת חג (מגילה יורדת מלמעלה עם ברכה אצל כולם). סאונד: מפתח ברגים במוסך, מכונת תפירה בעליית הגג (חדר המחסן).
   ביצועים: כשחלון מודאלי פתוח, אנימציות חלון טהורות (שכבר נעטפו ב-r63/r71) רצות פריים אחד מכל שלושה. */
addWing('r74_roles',function(C){try{
  C.feat=C.feat||{};C.feats=C.feats||[];
  function reg(k,t){C.feat['roles_r74_'+k]=t||'ui';C.feats.push('r74:roles-'+k);}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function $(i){return document.getElementById(i);}
  function rm(e){if(e&&e.parentNode)e.parentNode.removeChild(e);}
  function myTeam(){return C.me&&C.me.id?C.teamOf(C.me.id):null;}
  function tn(f,d,ty,v,w){try{if(typeof tone==='function')tone(f,d,ty,v,w);}catch(e){}}
  function isMuted(){try{return typeof muted==='function'&&muted();}catch(e){return false;}}
  var API=C.roles74=C.roles74||{};
  function tk(){var m=C.me;m.tk=m.tk||{};if(m.tk.r74bars==null)m.tk.r74bars=2;if(m.tk.r74notes==null)m.tk.r74notes=2;return m.tk;}
  var st=null;function css(){if(st)return;st=el('style',null,'@keyframes r74bars{0%{transform:translateY(-105%)}14%{transform:translateY(0)}86%{transform:translateY(0)}100%{transform:translateY(-105%)}}@keyframes r74note{0%{transform:scale(.2) rotate(0);opacity:0}12%{opacity:1}100%{opacity:1}}@keyframes r74scroll{0%{transform:translate(-50%,-110%)}16%{transform:translate(-50%,0)}84%{transform:translate(-50%,0)}100%{transform:translate(-50%,-110%)}}@keyframes r74unroll{0%{max-height:6vh}20%{max-height:46vh}100%{max-height:46vh}}',document.head);}

  /* ---- מתייוון 1: סורגי כלא, שישה סורגי ברזל יורדים על המסך ל-6 שניות (פס שקוף בין הסורגים, נראה מבעד להם) ---- */
  var bEl=null,bT=0;
  function bars(){css();rm(bEl);clearTimeout(bT);
    bEl=el('div','position:fixed;inset:0;z-index:63;pointer-events:none;overflow:hidden',null,document.body);
    var w=el('div','position:absolute;inset:0;display:flex;justify-content:space-around;animation:r74bars 6s ease-in-out 1 both',null,bEl);
    for(var i=0;i<7;i++)el('div','width:2.6vw;height:100%;background:linear-gradient(90deg,#2a2a2e,#8d8f98 45%,#1b1b1e);box-shadow:0 0 8px #000',null,w);
    el('div','position:absolute;left:0;right:0;top:26%;height:2.2vh;background:linear-gradient(#2a2a2e,#8d8f98,#1b1b1e);box-shadow:0 0 8px #000',null,w);
    el('div','position:absolute;left:0;right:0;top:72%;height:2.2vh;background:linear-gradient(#2a2a2e,#8d8f98,#1b1b1e);box-shadow:0 0 8px #000',null,w);
    tn(90,.3,'square',.02,0);tn(70,.25,'square',.02,.15);tn(180,.4,'triangle',.012,5.4);
    bT=setTimeout(function(){rm(bEl);bEl=null;},6300);}
  API.sendBars=function(){var t=myTeam();if(!t)return false;C.pub('ev/r74bars',{t:t,ts:C.nowT()});return true;};
  C.evh.r74bars=function(o){try{var t=myTeam();if(!t||o.t===t)return;bars();C.toast('⛓️ סורגי ברזל ירדו על המסך!');}catch(e){}};
  API.bars=bars;reg('tk_bars');

  /* ---- מתייוון 2: פתקים דביקים, 6 פתקים צהובים עם הוראות מטעות נדבקים על המסך, לחיצה על פתק מקלפת אותו (נעלמים לבד אחרי 12 שניות) ---- */
  var nEl=null,nT=0;
  var NOTES=['הקוד הוא 1234','לא נוגעים בנרות!','הדלת שמאלה, תאמינו לי','תחזרו למרתף','שוב החידה הזאת?','הכול בארכיון','אל תסמכו על המפה','יש מתייוון פה!'];
  function notes(){css();rm(nEl);clearTimeout(nT);
    nEl=el('div','position:fixed;inset:0;z-index:61;pointer-events:none;overflow:hidden',null,document.body);
    for(var i=0;i<6;i++){(function(i){
      var n=el('div','position:absolute;pointer-events:auto;direction:rtl;width:27vw;min-width:96px;max-width:150px;padding:10px 8px 14px;background:linear-gradient(#fff27a,#ffe14a);color:#3a2f00;font:700 13px/1.25 sans-serif;text-align:center;box-shadow:2px 4px 8px rgba(0,0,0,.5);left:'+(4+(i*37%62))+'%;top:'+(10+(i*29%62))+'%;transform:rotate('+((i%2?1:-1)*(3+i*2))+'deg);animation:r74note .35s ease-out '+(i*.18)+'s 1 both',NOTES[(i*3+(Date.now()%8))%8],nEl);
      n.addEventListener('click',function(){rm(n);tn(500+i*40,.06,'triangle',.01,0);});
    })(i);}
    tn(700,.05,'square',.008,0);tn(740,.05,'square',.008,.2);tn(780,.05,'square',.008,.4);
    nT=setTimeout(function(){rm(nEl);nEl=null;},12000);}
  API.sendNotes=function(){var t=myTeam();if(!t)return false;C.pub('ev/r74notes',{t:t,ts:C.nowT()});return true;};
  C.evh.r74notes=function(o){try{var t=myTeam();if(!t||o.t===t)return;notes();C.toast('📝 פתקים דביקים על המסך! אפשר לקלף בלחיצה.');}catch(e){}};
  API.notes=notes;reg('tk_notes');

  /* ---- מארח: מגילת חג, מגילה יורדת מהקצה העליון עם ברכה, אצל כולם (7 שניות) ---- */
  var sEl=null,sT=0;
  var WISH=['חג אורים שמח לכולם!','נס גדול היה שם: בהצלחה בבריחה!','מוסיפים אור, כל נר מביא עוד נר.','סופגניות לכולם, ורק חצי מהן ריקות מריבה.','האור ינצח את החושך, תמשיכו לחפש!'];
  function scroll(i){css();rm(sEl);clearTimeout(sT);
    var m=WISH[(i==null?Math.floor(Math.random()*WISH.length):i)%WISH.length];
    sEl=el('div','position:fixed;inset:0;z-index:62;pointer-events:none;overflow:hidden',null,document.body);
    var s=el('div','position:absolute;left:50%;top:0;width:min(86vw,420px);direction:rtl;text-align:center;padding:22px 18px 26px;border-radius:0 0 14px 14px;background:linear-gradient(90deg,#d8bd86,#f6e6b8 50%,#d8bd86);color:#4a2f0a;font:800 20px/1.4 serif;box-shadow:0 10px 26px rgba(0,0,0,.55),inset 0 -10px 0 #b78a3a;border-bottom:6px solid #8a5d1d;animation:r74scroll 7s ease-in-out 1 both',null,sEl);
    el('div','font-size:30px','📜',s);el('div','',m,s);
    [392,523,659,784].forEach(function(f,k){tn(f,.4,'triangle',.014,k*.18);});
    sT=setTimeout(function(){rm(sEl);sEl=null;},7400);}
  API.sendScroll=function(){var i=Math.floor(Math.random()*WISH.length);C.pub('ev/r74scroll',{i:i,ts:C.nowT()});scroll(i);C.showAnn('📜 המארח פותח מגילת חג!');return true;};
  C.evh.r74scroll=function(o){try{scroll(o&&o.i);C.feedLine({e:'📜',n:'המארח',m:'מגילת חג נפתחה',t:''});}catch(e){}};
  API.scroll=scroll;reg('host_scroll');

  /* ---- סאונד 1: מפתח ברגים (טקטקטק) במוסך ---- */
  API.ratchet=function(){for(var i=0;i<8;i++){tn(820+(i%2)*90,.025,'square',.006,i*.07+(i>5?.08:0));}tn(140,.18,'sawtooth',.004,.62);return true;};
  /* ---- סאונד 2: מכונת תפירה בחדר המחסן בעליית הגג (זמזום מהיר עם דפיקות מחט) ---- */
  API.sewing=function(){for(var i=0;i<14;i++){tn(260+(i%3)*6,.03,'square',.004,i*.045);}tn(110,.7,'sawtooth',.003,0);return true;};
  var on=true;API.setAmbient=function(v){on=!!v;};
  setInterval(function(){try{if(!on||document.hidden||isMuted()||!C.me||!C.me.name)return;
    var r=String((window.curRoom&&window.curRoom.id)||'');
    if(r==='garage'&&Math.random()<.2)API.ratchet();
    else if(r==='attic_store'&&Math.random()<.25)API.sewing();}catch(e){}},23000);
  reg('snd_ratchet','snd');reg('snd_sewing','snd');

  /* ---- ביצועים: כשחלון (חידה/משחק/מפה/צ'אט) פתוח, הסצנה התלת-ממדית מוסתרת מאחוריו. אנימציות "טהורות" שכבר נעטפו
     (r63/r71: בלי מצבים מצטברים, בלי אקראיות/צלילים) רצות רק פריים אחד מכל שלושה, כי אין למשתמש מה לראות. אין שינוי בלי חלון פתוח. ---- */
  var P={on:true,modal:false,n:0,wrapped:0,skipped:0,c:0};
  function wrap2(f){var w=function(t){if(P.on&&P.modal&&(++P.c%3)){P.skipped++;return;}f(t);};w.__r63=f.__r63||f;w.__r71=f.__r71||f;w.__r74=f;return w;}
  function scan(){var a=C.winAnim,n=0;for(var i=0;i<a.length;i++){var f=a[i];if(f&&!f.__r74&&f!==tick&&(f.__r63||f.__r71)){a[i]=wrap2(f);n++;}}P.wrapped+=n;return n;}
  function tick(){try{if(++P.n%12===0)P.modal=!!document.querySelector('.modal.open');if(P.n%900===0)scan();}catch(e){}}
  C.winAnim.push(tick);
  API.scan=scan;API.setThrottle=function(v){P.on=!!v;};API.setModal=function(v){P.modal=!!v;};
  API.stats=function(){return {wrapped:P.wrapped,skipped:P.skipped,modal:P.modal,total:C.winAnim.length};};
  API.unwrap=function(){var a=C.winAnim,n=0;for(var i=0;i<a.length;i++)if(a[i]&&a[i].__r74){a[i]=a[i].__r74;n++;}P.wrapped=0;return n;};
  /* מדידה: N פריימים של האנימציות שנעטפו, עם חלון פתוח מול בלי */
  API.bench=function(N){N=N||300;var a=C.winAnim,res={},sm=P.modal;
    function run(m){P.modal=m;P.skipped=0;var t0=performance.now();for(var k=0;k<N;k++){var t=k/60;for(var i=0;i<a.length;i++){if(a[i]&&a[i].__r74){try{a[i](t);}catch(e){}}}}return performance.now()-t0;}
    run(false);res.before_ms=Math.round(run(false)*100)/100;res.after_ms=Math.round(run(true)*100)/100;res.skipped=P.skipped;P.modal=sm;return res;};
  setTimeout(scan,3600);setTimeout(scan,12000);
  reg('perf_modal_skip','perf');

  /* ---- ממשק ---- */
  function renderTk(){try{var card=document.querySelector('#tkm .card');if(!card)return;var sub=$('tkRoles72');
    if(!sub){sub=el('div','margin-top:6px',null,card);sub.id='tkRoles72';}
    sub.textContent='';var c=tk();var msg=$('tkMsg')||el('div');
    var d=el('button','','⛓️ סורגי כלא ('+c.r74bars+')',sub);d.className='sm';d.style.cssText='display:block;margin:6px 0';d.disabled=c.r74bars<=0;
    d.addEventListener('click',function(){if(C.tkCool())return;c.r74bars--;C.saveMe();API.sendBars();msg.textContent='⛓️ הסורגים נשלחו לקבוצה השנייה.';renderTk();});
    var g=el('button','','📝 פתקים דביקים ('+c.r74notes+')',sub);g.className='sm';g.style.cssText='display:block;margin:6px 0';g.disabled=c.r74notes<=0;
    g.addEventListener('click',function(){if(C.tkCool())return;c.r74notes--;C.saveMe();API.sendNotes();msg.textContent='📝 הפתקים נשלחו לקבוצה השנייה.';renderTk();});
  }catch(e){console.error('r74 renderTk',e);}}
  var last=0;
  function hcool(msg){if(Date.now()-last<8000){msg.textContent='חכו '+Math.ceil((8000-(Date.now()-last))/1000)+' שניות.';return true;}last=Date.now();return false;}
  function renderHost(){try{var card=document.querySelector('#host .card');if(!card||$('hostRoles72'))return;
    var box=el('div','margin-top:8px;border-top:1px solid #8a7a5a;padding-top:6px',null,card);box.id='hostRoles72';
    var msg=el('div','min-height:18px;font-size:13px');
    var b=el('button','','📜 מגילת חג',box);b.className='sm';b.style.cssText='display:block;margin:6px 0';
    b.addEventListener('click',function(){if(hcool(msg))return;API.sendScroll();msg.textContent='📜 המגילה נפתחה ✓';});
    box.appendChild(msg);
  }catch(e){console.error('r74 renderHost',e);}}
  var tkb=$('tkb'),bh=$('bHost');
  if(tkb)tkb.addEventListener('click',function(){if(C.iAmTraitor())setTimeout(renderTk,0);});
  if(bh)bh.addEventListener('click',function(){if(C.isHost())setTimeout(renderHost,0);});
}catch(e){console.error(e);}});
