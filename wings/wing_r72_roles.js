/* wing_r72_roles (ריצה 72): מתייוון - "🔴 נקודת לייזר" (ev/r72laser, 2 שימושים), מתייוון - "🕊️ יונה מלכלכת" (ev/r72pigeon, 2 שימושים),
   מארח - "🕰️ שעון קוקייה" (ev/r72cuckoo), סאונד: צרצרים רחוקים, סאונד: פעמון רחוק, ביצועים: האטת אנימציות-זמן טהורות (winAnim) למחצית הפריימים (CASTLE.roles72.winThrottle / measure).
   אלמנט אחד לכל אפקט, טיימר ניקוי, pointer-events:none, אפס עלות לפריים בלי אפקט פעיל. */
addWing('r72_roles',function(C){try{
  C.feat=C.feat||{};C.feats=C.feats||[];
  function reg(k,t){C.feat['roles_r72_'+k]=t||'roles';C.feats.push('r72:roles-'+k);}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function $(i){return document.getElementById(i);}
  function myTeam(){return C.me&&C.me.id?C.teamOf(C.me.id):null;}
  function tn(f,d,ty,v,w){try{if(typeof tone==='function')tone(f,d,ty,v,w);}catch(e){}}
  function isMuted(){try{return typeof muted==='function'&&muted();}catch(e){return false;}}
  function stale(o){try{return !!(o&&o.ts&&Math.abs(C.nowT()-o.ts)>20000);}catch(e){return false;}}
  var API=C.roles72=C.roles72||{};
  function tk(){var m=C.me;m.tk=m.tk||{};if(m.tk.r72laser==null)m.tk.r72laser=2;if(m.tk.r72pigeon==null)m.tk.r72pigeon=2;return m.tk;}
  var st=null;function css(){if(st)return;st=el('style',null,'@keyframes r72ls{0%{transform:translate(8vw,20vh)}15%{transform:translate(70vw,12vh)}30%{transform:translate(30vw,60vh)}45%{transform:translate(80vw,70vh)}60%{transform:translate(15vw,35vh)}78%{transform:translate(55vw,48vh)}100%{transform:translate(92vw,8vh)}}@keyframes r72fd{0%{opacity:0}6%{opacity:1}88%{opacity:1}100%{opacity:0}}@keyframes r72dr{0%{transform:scaleY(.2)}100%{transform:scaleY(1)}}@keyframes r72fl{0%{transform:translateX(112vw)}100%{transform:translateX(-18vw)}}@keyframes r72ck{0%,100%{transform:translateX(0)}50%{transform:translateX(-26px)}}@keyframes r72cl{0%{transform:translateY(120%)}12%,88%{transform:translateY(0)}100%{transform:translateY(120%)}}',document.head);}
  function clean(o){if(o.e&&o.e.parentNode)o.e.parentNode.removeChild(o.e);o.e=null;}

  /* ---- מתייוון 1: נקודת לייזר אדומה מתרוצצת על המסך (8 שניות) ---- */
  var ls={e:null,t:0};
  function laser(){try{css();clean(ls);
    ls.e=el('div','position:fixed;inset:0;z-index:62;pointer-events:none;overflow:hidden;opacity:0;animation:r72fd 8s ease-in-out 1 both',null,document.body);
    el('div','position:absolute;left:0;top:0;width:26px;height:26px;margin:-13px 0 0 -13px;border-radius:50%;background:radial-gradient(circle,#fff 0,#ff3030 28%,rgba(255,30,30,.35) 60%,rgba(255,30,30,0) 72%);box-shadow:0 0 16px 6px rgba(255,40,40,.5);animation:r72ls 8s cubic-bezier(.6,0,.4,1) 1 both',null,ls.e);
    clearTimeout(ls.t);ls.t=setTimeout(function(){clean(ls);},9000);
    for(var k=0;k<5;k++)tn(2400+k*90,.04,'sine',.004,k*1.5);}catch(e){}}
  API.laser=laser;
  API.sendLaser=function(){var t=myTeam();if(!t)return false;C.pub('ev/r72laser',{t:t,ts:C.nowT()});return true;};
  C.evh.r72laser=function(o){try{var t=myTeam();if(!t||!o||o.t===t||stale(o))return;laser();C.toast('🔴 נקודת לייזר רצה על המסך שלכם!');}catch(e){}};
  reg('tk_laser');

  /* ---- מתייוון 2: יונה חולפת ומשאירה כתמים לבנים נוטפים ---- */
  var pg={e:null,t:0};
  function pigeon(){try{css();clean(pg);
    pg.e=el('div','position:fixed;inset:0;z-index:62;pointer-events:none;overflow:hidden;opacity:0;animation:r72fd 8s ease-in-out 1 both',null,document.body);
    el('div','position:absolute;left:0;top:6%;font-size:40px;animation:r72fl 3.2s linear 1 both','🕊️',pg.e);
    for(var i=0;i<5;i++){var b=el('div','position:absolute;width:'+(34+Math.random()*26)+'px;height:'+(24+Math.random()*16)+'px;border-radius:50% 50% 45% 55%;background:#f4f1e8;box-shadow:0 2px 4px rgba(0,0,0,.35);opacity:.92;left:'+(8+i*18+Math.random()*6)+'%;top:'+(14+Math.random()*34)+'%',null,pg.e);
      el('div','position:absolute;left:44%;top:70%;width:7px;height:'+(40+Math.random()*60)+'px;border-radius:0 0 4px 4px;background:#f4f1e8;transform-origin:top;animation:r72dr '+(2.5+Math.random()*2)+'s ease-in '+(1+i*.2)+'s 1 both',null,b);}
    clearTimeout(pg.t);pg.t=setTimeout(function(){clean(pg);},9000);
    tn(700,.12,'triangle',.008,0);tn(560,.12,'triangle',.008,.18);tn(180,.2,'sine',.01,1.1);}catch(e){}}
  API.pigeon=pigeon;
  API.sendPigeon=function(){var t=myTeam();if(!t)return false;C.pub('ev/r72pigeon',{t:t,ts:C.nowT()});return true;};
  C.evh.r72pigeon=function(o){try{var t=myTeam();if(!t||!o||o.t===t||stale(o))return;pigeon();C.toast('🕊️ יונה עשתה לכם בלגן על המסך!');}catch(e){}};
  reg('tk_pigeon');

  /* ---- מארח: שעון קוקייה מציץ בתחתית המסך אצל כולם ושר "קוקו" שלוש פעמים ---- */
  var ck={e:null,t:0};
  function cuckoo(){try{css();clean(ck);
    ck.e=el('div','position:fixed;left:50%;bottom:10%;margin-left:-45px;width:90px;z-index:62;pointer-events:none;text-align:center;animation:r72cl 7s ease-in-out 1 both',null,document.body);
    el('div','font-size:34px;height:36px;animation:r72ck .9s ease-in-out 1.1s 3 both','🐦',ck.e);
    el('div','font-size:54px;line-height:54px','🕰️',ck.e);
    clearTimeout(ck.t);ck.t=setTimeout(function(){clean(ck);},7600);
    [1.1,2,2.9].forEach(function(d){tn(880,.16,'sine',.012,d);tn(700,.22,'sine',.012,d+.18);});}catch(e){}}
  API.cuckoo=cuckoo;
  var lastH=0;
  API.sendCuckoo=function(){C.pub('ev/r72cuckoo',{ts:C.nowT()});cuckoo();C.showAnn('🕰️ שעון הקוקייה של הטירה מצלצל!');return true;};
  C.evh.r72cuckoo=function(o){try{if(stale(o))return;cuckoo();C.feedLine({e:'🕰️',n:'המארח',m:'שעון הקוקייה מצלצל',t:''});}catch(e){}};
  reg('host_cuckoo');

  /* ---- סאונד 1: צרצרים רחוקים (פרצי ציוצים קצרים) ---- */
  API.crickets=function(){for(var g=0;g<3;g++)for(var k=0;k<4;k++)tn(4200+g*80,.03,'square',.0018,g*.9+k*.07);return true;};
  /* ---- סאונד 2: פעמון רחוק (שתי נקישות עמומות עם הדהוד) ---- */
  API.bell=function(){[0,1.8].forEach(function(d){tn(392,1.6,'sine',.006,d);tn(784,1.1,'sine',.003,d);tn(588,1.3,'triangle',.002,d);});return true;};
  var aOn=true;API.setAmbient=function(v){aOn=!!v;};
  setInterval(function(){try{if(!aOn||document.hidden||isMuted()||!C.me||!C.me.name)return;
    var r=String((window.curRoom&&window.curRoom.id)||''),x=Math.random();
    if(/^(g_|exit_|tower)/.test(r)){if(x<.2)API.crickets();else if(x<.27)API.bell();}
    else if(/^(attic_|f2_)/.test(r)){if(x<.06)API.bell();}}catch(e){}},23000);
  reg('snd_crickets','snd');reg('snd_bell','snd');

  /* ---- ביצועים: רוב הפונקציות ב-winAnim (להבות, ציצים, ניצוצות) תלויות רק בזמן t ולכן ריצה בחצי מהפריימים בלתי מורגשת.
     עוטפים רק פונקציות "טהורות" (בלי +=, -=, ++, --) ומדלגים כל פריים שני. בדיקה מחדש כל 4 שניות אם נוספו פונקציות. ---- */
  var thr=false,n0=0,wrapped=0,calls=0,skips=0,scanT=0;
  function pure(f){var s=Function.prototype.toString.call(f);return !/\+=|-=|\+\+|--|\*=|\/=/.test(s);}
  function wrap(f){var sk=false;var w=function(t){if(sk){sk=false;skips++;return;}sk=true;calls++;f(t);};w.o=f;return w;}
  function scan(){try{var a=C.winAnim;if(!a)return;wrapped=0;for(var i=0;i<a.length;i++){var f=a[i];if(f&&f.o){wrapped++;continue;}if(typeof f==='function'&&pure(f)){a[i]=wrap(f);wrapped++;}}n0=a.length;}catch(e){}}
  function unscan(){try{var a=C.winAnim;for(var i=0;i<a.length;i++)if(a[i]&&a[i].o)a[i]=a[i].o;wrapped=0;}catch(e){}}
  API.winThrottle=function(on){thr=on!==false;clearInterval(scanT);if(thr){scan();scanT=setInterval(function(){if(!document.hidden&&C.winAnim&&C.winAnim.length!==n0)scan();},4000);}else unscan();return thr;};
  API.winStats=function(){return {on:thr,total:C.winAnim?C.winAnim.length:0,wrapped:wrapped,calls:calls,skips:skips};};
  /* measure(ms): מחזיר הבטחה עם קריאות/שנייה לפני ואחרי - קריאות שבוצעו בפועל מול דולגו (חיסכון = skips/(calls+skips)) */
  API.measure=function(ms){ms=ms||2000;var c0=calls,s0=skips;return new Promise(function(res){setTimeout(function(){var c=calls-c0,s=skips-s0;res({ms:ms,ran:c,skipped:s,savedPct:(c+s)?Math.round(100*s/(c+s)):0,wrapped:wrapped});},ms);});};
  API.winThrottle(true);
  reg('perf_winthrottle','perf');

  /* ---- ממשק (כמו r65) ---- */
  function renderTk(){try{var card=document.querySelector('#tkm .card');if(!card)return;var box=$('tkRoles72');
    if(!box){box=el('div','margin-top:6px',null,card);box.id='tkRoles72';}
    box.textContent='';var c=tk();var msg=$('tkMsg')||el('div');
    function row(lbl,k,fn,txt){var b=el('button','',lbl+' ('+c[k]+')',box);b.className='sm';b.style.cssText='display:block;margin:6px 0;min-height:48px';b.disabled=c[k]<=0;
      b.addEventListener('click',function(){if(C.tkCool())return;c[k]--;C.saveMe();fn();msg.textContent=txt;renderTk();});}
    row('🔴 נקודת לייזר','r72laser',API.sendLaser,'🔴 הלייזר נשלח לקבוצה השנייה.');
    row('🕊️ יונה מלכלכת','r72pigeon',API.sendPigeon,'🕊️ היונה נשלחה לקבוצה השנייה.');
  }catch(e){console.error('r72 renderTk',e);}}
  function renderHost(){try{var card=document.querySelector('#host .card');if(!card||$('hostRoles72'))return;
    var box=el('div','margin-top:8px;border-top:1px solid #8a7a5a;padding-top:6px',null,card);box.id='hostRoles72';
    var msg=el('div','min-height:18px;font-size:13px');
    var b=el('button','','🕰️ שעון קוקייה',box);b.className='sm';b.style.cssText='display:block;margin:6px 0;min-height:48px';
    b.addEventListener('click',function(){if(Date.now()-lastH<10000){msg.textContent='חכו כמה שניות.';return;}lastH=Date.now();API.sendCuckoo();msg.textContent='🕰️ הקוקייה יצאה ✓';});
    box.appendChild(msg);
  }catch(e){console.error('r72 renderHost',e);}}
  var tkb=$('tkb'),bh=$('bHost');
  if(tkb)tkb.addEventListener('click',function(){if(C.iAmTraitor())setTimeout(renderTk,0);});
  if(bh)bh.addEventListener('click',function(){if(C.isHost())setTimeout(renderHost,0);});
}catch(e){console.error('r72_roles',e);}});
