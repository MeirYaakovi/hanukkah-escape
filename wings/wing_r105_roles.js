/* wing_r105_roles: מתייוון: "🎞️ סרט ישן" (ev/r105tape) + "⏰ ספירה לאחור מזויפת" (ev/r105clock). מארח: "☕ הפסקת תה" (ev/r105tea) + "📸 צילום קבוצתי" (ev/r105photo).
   סאונד: גשם על חלון בקומה השנייה ובעליית הגג. תיקון: אפקטי r95/r105 שנתקעו כשהלשונית הייתה ברקע מנוקים בחזרה (API.clearFx); אין שיפור ביצועים מדוד, ראו הערה בסוף. */
addWing('r105_roles',function(C){try{
  C.feat=C.feat||{};C.feats=C.feats||[];
  function reg(k,t){C.feat['roles_r105_'+k]=t||'ui';C.feats.push('r105:roles-'+k);}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function $(i){return document.getElementById(i);}
  function myTeam(){return C.me&&C.me.id?C.teamOf(C.me.id):null;}
  function tn(f,d,ty,v,w){try{if(typeof tone==='function')tone(f,d,ty,v,w);}catch(e){}}
  function isMuted(){try{return typeof muted==='function'&&muted();}catch(e){return false;}}
  var API=C.roles105=C.roles105||{};
  function tk(){var m=C.me;m.tk=m.tk||{};if(m.tk.r105tape==null)m.tk.r105tape=2;if(m.tk.r105clock==null)m.tk.r105clock=2;return m.tk;}
  function css(){if($('r105css'))return;var s=el('style',null,'@keyframes r105tape{0%{transform:translateX(-120%) rotate(var(--r))}12%{transform:translateX(0) rotate(var(--r))}88%{transform:translateX(0) rotate(var(--r));opacity:1}100%{transform:translateX(120%) rotate(var(--r));opacity:0}}@keyframes r105steam{0%{transform:translateY(0) scale(.7);opacity:0}30%{opacity:.8}100%{transform:translateY(-70vh) scale(1.6);opacity:0}}@keyframes r105tea{0%{opacity:0}15%{opacity:1}85%{opacity:1}100%{opacity:0}}@keyframes r105flash{0%{opacity:1}100%{opacity:0}}@keyframes r105pol{0%{opacity:0;transform:scale(1.08)}12%{opacity:1;transform:scale(1)}85%{opacity:1}100%{opacity:0}}',document.head);s.id='r105css';}
  function rm(e){if(e&&e.parentNode)e.parentNode.removeChild(e);}
  var ALL=['r105tape','r105clock','r105tea','r105photo'];
  function layer(id,z){var o=$(id);rm(o);o=el('div','position:fixed;inset:0;z-index:'+z+';pointer-events:none;overflow:hidden',null,document.body);o.id=id;return o;}
  var T={};function later(k,fn,ms){clearTimeout(T[k]);T[k]=setTimeout(fn,ms);}

  /* ---- מתייוון 1: שלושה פסי סרט ישן חוצים את המסך (7 שניות) ---- */
  function tape(){css();var L=layer('r105tape',63);
    [['18%','-9deg'],['46%','6deg'],['74%','-4deg']].forEach(function(c,i){
      var b=el('div','position:absolute;top:'+c[0]+';left:-5%;width:110%;height:46px;--r:'+c[1]+';animation:r105tape 7s ease-in-out '+(i*.25)+'s 1 both;background:repeating-linear-gradient(90deg,rgba(255,255,255,.55) 0 2px,rgba(20,14,6,.78) 2px 9px,rgba(255,235,190,.35) 9px 11px,rgba(20,14,6,.78) 11px 24px);box-shadow:0 0 14px rgba(0,0,0,.6);filter:sepia(.7);display:flex;align-items:center;justify-content:center',null,L);
      el('span','background:#2a1c0a;color:#ffe9b0;font:900 20px sans-serif;padding:0 14px;letter-spacing:1px','🎞️ סרט ישן 🎞️',b);});
    [180,150,180,150].forEach(function(f,i){tn(f,.12,'square',.004,i*.18);});
    later('r105tape',function(){rm($('r105tape'));},8000);}
  API.sendTape=function(){var t=myTeam();if(!t)return false;C.pub('ev/r105tape',{t:t,ts:C.nowT()});return true;};
  C.evh.r105tape=function(o){try{var t=myTeam();if(!t||o.t===t)return;tape();C.toast('🎞️ פסי סרט ישן מרצדים על המסך!');}catch(e){}};
  API.tape=tape;reg('tk_tape');

  /* ---- מתייוון 2: ספירה לאחור מזויפת מ-10 בראש המסך; בסוף "סתם 😜" ---- */
  var cI=0;
  function clock(){css();clearInterval(cI);var L=layer('r105clock',64);
    var b=el('div','position:absolute;top:10px;left:50%;transform:translateX(-50%);background:#220000;color:#ff3b30;border:3px solid #ff3b30;border-radius:10px;padding:6px 20px;font:900 38px monospace;box-shadow:0 0 20px #f00;text-align:center',null,L);
    var n=10;b.textContent='00:'+(n<10?'0':'')+n;
    cI=setInterval(function(){n--;if(n>0){b.textContent='00:'+(n<10?'0':'')+n;tn(880,.08,'square',.005,0);}else{clearInterval(cI);cI=0;b.textContent='סתם 😜';b.style.color='#ffd24a';b.style.borderColor='#ffd24a';tn(330,.25,'triangle',.006,0);}},700);
    later('r105clock',function(){clearInterval(cI);cI=0;rm($('r105clock'));},9500);}
  API.sendClock=function(){var t=myTeam();if(!t)return false;C.pub('ev/r105clock',{t:t,ts:C.nowT()});return true;};
  C.evh.r105clock=function(o){try{var t=myTeam();if(!t||o.t===t)return;clock();C.toast('⏰ ספירה לאחור מוזרה מופיעה אצלכם!');}catch(e){}};
  API.clock=clock;reg('tk_clock');

  /* ---- מארח 1: הפסקת תה: גוון חם, אדים עולים וצלילים רגועים (8 שניות) ---- */
  function tea(){css();var L=layer('r105tea',62);
    el('div','position:absolute;inset:0;background:radial-gradient(circle,rgba(255,200,120,.12),rgba(140,80,30,.4));animation:r105tea 8s ease-in-out 1 both',null,L);
    for(var i=0;i<6;i++)el('div','position:absolute;bottom:-8vh;left:'+(8+i*17)+'%;font-size:'+(34+i%3*10)+'px;animation:r105steam '+(5+i%3)+'s ease-out '+(i*.5)+'s 1 both;filter:blur(1px)',i%2?'☕':'🫖',L);
    [392,494,587,494,392,330].forEach(function(f,i){tn(f,.5,'sine',.005,i*.55);});
    later('r105tea',function(){rm($('r105tea'));},8800);}
  API.sendTea=function(){C.pub('ev/r105tea',{ts:C.nowT()});tea();C.showAnn('☕ המארח מזמין הפסקת תה!');return true;};
  C.evh.r105tea=function(){try{tea();C.feedLine({e:'☕',n:'המארח',m:'הפסקת תה קצרה בטירה',t:''});}catch(e){}};
  API.teaFx=tea;reg('host_tea');

  /* ---- מארח 2: צילום קבוצתי: הבזק, צליל תריס ומסגרת פולארויד (4 שניות) ---- */
  function photo(){css();var L=layer('r105photo',65);
    el('div','position:absolute;inset:0;background:#fff;animation:r105flash .7s ease-out 1 both',null,L);
    var f=el('div','position:absolute;inset:10px 10px 60px 10px;border:14px solid #fafafa;border-bottom-width:56px;box-shadow:0 0 0 2px rgba(0,0,0,.35),inset 0 0 40px rgba(0,0,0,.35);animation:r105pol 4s ease-out 1 both',null,L);
    el('div','position:absolute;left:0;right:0;bottom:-48px;text-align:center;color:#444;font:700 22px sans-serif','📸 חנוכה בטירה',f);
    tn(2400,.03,'square',.01,0);tn(1200,.06,'square',.008,.07);tn(700,.1,'triangle',.005,.2);
    later('r105photo',function(){rm($('r105photo'));},4400);}
  API.sendPhoto=function(){C.pub('ev/r105photo',{ts:C.nowT()});photo();C.showAnn('📸 המארח מצלם את כולם!');return true;};
  C.evh.r105photo=function(){try{photo();C.feedLine({e:'📸',n:'המארח',m:'צילום קבוצתי של כולם',t:''});}catch(e){}};
  API.photoFx=photo;reg('host_photo');

  /* ---- סאונד: גשם על חלון (פרץ טיקים בגבהים אקראיים) בקומה השנייה ובעליית הגג ---- */
  API.rain=function(){for(var i=0;i<14;i++)tn(2200+Math.random()*2200,.02,'triangle',.0025,i*.09+Math.random()*.06);tn(180,1.4,'sine',.0012,0);return true;};
  var on=true;API.setAmbient=function(v){on=!!v;};
  setInterval(function(){try{if(!on||document.hidden||isMuted()||!C.me||!C.me.name)return;
    var r=String((window.curRoom&&window.curRoom.id)||'');
    if(/^(f2_|attic)/.test(r)&&Math.random()<.3)API.rain();}catch(e){}},23000);
  reg('snd_rain','snd');

  /* ---- תיקון: טיימרים בלשונית ברקע מוקפאים/מואטים, ואפקטי שכבה (r95/r105) יכלו להישאר תקועים על המסך.
     בחזרה ללשונית מנקים את כל השכבות והטיימרים. clearFx מחזיר כמה שכבות הוסרו.
     ביצועים: לא נמדד שיפור (אין עבודה כבדה שנחסכת); זהו תיקון ויזואלי בלבד. ---- */
  API.clearFx=function(){var n=0;
    ALL.forEach(function(id){var o=$(id);if(o){rm(o);n++;}clearTimeout(T[id]);});
    clearInterval(cI);cI=0;return n;};
  API.layers=function(){return ALL.filter(function(id){return !!$(id);}).length;};
  document.addEventListener('visibilitychange',function(){try{if(!document.hidden)API.clearFx();}catch(e){}});
  reg('fix_clearfx','fix');

  /* ---- ממשק ---- */
  function renderTk(){try{var card=document.querySelector('#tkm .card');if(!card)return;var box=$('tkRoles105');
    if(!box){box=el('div','margin-top:6px',null,card);box.id='tkRoles105';}
    box.textContent='';var c=tk();var msg=$('tkMsg')||el('div');
    var d=el('button','','🎞️ סרט ישן ('+c.r105tape+')',box);d.className='sm';d.style.cssText='display:block;margin:6px 0';d.disabled=c.r105tape<=0;
    d.addEventListener('click',function(){if(C.tkCool())return;c.r105tape--;C.saveMe();API.sendTape();msg.textContent='🎞️ הסרט נשלח לקבוצה השנייה.';renderTk();});
    var g=el('button','','⏰ ספירה מזויפת ('+c.r105clock+')',box);g.className='sm';g.style.cssText='display:block;margin:6px 0';g.disabled=c.r105clock<=0;
    g.addEventListener('click',function(){if(C.tkCool())return;c.r105clock--;C.saveMe();API.sendClock();msg.textContent='⏰ הספירה נשלחה לקבוצה השנייה.';renderTk();});
  }catch(e){console.error('r105 renderTk',e);}}
  var last=0;
  function hcool(msg){if(Date.now()-last<8000){msg.textContent='חכו '+Math.ceil((8000-(Date.now()-last))/1000)+' שניות.';return true;}last=Date.now();return false;}
  function renderHost(){try{var card=document.querySelector('#host .card');if(!card||$('hostRoles105'))return;
    var box=el('div','margin-top:8px;border-top:1px solid #8a7a5a;padding-top:6px',null,card);box.id='hostRoles105';
    var msg=el('div','min-height:18px;font-size:13px');
    var b=el('button','','☕ הפסקת תה',box);b.className='sm';b.style.cssText='display:block;margin:6px 0';
    b.addEventListener('click',function(){if(hcool(msg))return;API.sendTea();msg.textContent='☕ התה מוגש ✓';});
    var p=el('button','','📸 צילום קבוצתי',box);p.className='sm';p.style.cssText='display:block;margin:6px 0';
    p.addEventListener('click',function(){if(hcool(msg))return;API.sendPhoto();msg.textContent='📸 קליק! ✓';});
    box.appendChild(msg);
  }catch(e){console.error('r105 renderHost',e);}}
  var tkb=$('tkb'),bh=$('bHost');
  if(tkb)tkb.addEventListener('click',function(){if(C.iAmTraitor())setTimeout(renderTk,0);});
  if(bh)bh.addEventListener('click',function(){if(C.isHost())setTimeout(renderHost,0);});
}catch(e){console.error('r105_roles',e);}});
