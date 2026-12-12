/* wing_r97_roles: מתייוון: "🍿 פופקורן" (ev/r97corn) + "🧽 מגב שמשות" (ev/r97wipe). מארח: "🙌 גל מקסיקני" (ev/r97wave).
   סאונד: התעטשות רחוקה בקומה השנייה ובקרקע. ביצועים: טיימרים מהירים של מדי משחק מדלגים כשהלשונית מוסתרת (roles97.perfStats). */
addWing('r97_roles',function(C){try{
  C.feat=C.feat||{};C.feats=C.feats||[];
  function reg(k,t){C.feat['roles_r97_'+k]=t||'ui';C.feats.push('r97:roles-'+k);}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function $(i){return document.getElementById(i);}
  function myTeam(){return C.me&&C.me.id?C.teamOf(C.me.id):null;}
  function tn(f,d,ty,v,w){try{if(typeof tone==='function')tone(f,d,ty,v,w);}catch(e){}}
  function isMuted(){try{return typeof muted==='function'&&muted();}catch(e){return false;}}
  function rm(e){if(e&&e.parentNode)e.parentNode.removeChild(e);}
  var API=C.roles97=C.roles97||{};
  function tk(){var m=C.me;m.tk=m.tk||{};if(m.tk.r97corn==null)m.tk.r97corn=2;if(m.tk.r97wipe==null)m.tk.r97wipe=2;return m.tk;}
  var st=null;function css(){if(st&&st.parentNode)return;st=el('style',null,'@keyframes r97pop{0%{opacity:0;transform:scale(.2) translateY(14px)}12%{opacity:1;transform:scale(1.5) translateY(-10px)}25%{transform:scale(1) translateY(0)}85%{opacity:1}100%{opacity:0;transform:scale(1)}}@keyframes r97wipe{0%{transform:rotate(-72deg)}50%{transform:rotate(72deg)}100%{transform:rotate(-72deg)}}@keyframes r97film{0%{opacity:0}15%{opacity:1}85%{opacity:1}100%{opacity:0}}@keyframes r97wave{0%,100%{transform:translateY(0) scale(1)}50%{transform:translateY(-9vh) scale(1.45)}}',document.head);}

  /* ---- מתייוון 1: פופקורן קופץ על המסך (6 שניות) ---- */
  var cEl=null,cT=0;
  function corn(){css();rm(cEl);clearTimeout(cT);
    cEl=el('div','position:fixed;inset:0;z-index:63;pointer-events:none;overflow:hidden',null,document.body);
    for(var i=0;i<14;i++){el('div','position:absolute;left:'+(4+(i*37%88))+'%;top:'+(10+(i*53%72))+'%;font-size:'+(30+(i*11%26))+'px;animation:r97pop .9s ease-out '+((i*41%46)/10).toFixed(1)+'s 1 both;filter:drop-shadow(0 2px 2px rgba(0,0,0,.45))','🍿',cEl);}
    for(var k=0;k<8;k++)tn(300+(k*7%5)*90,.03,'square',.006,k*.55);
    cT=setTimeout(function(){rm(cEl);cEl=null;},6000);}
  API.sendCorn=function(){var t=myTeam();if(!t)return false;C.pub('ev/r97corn',{t:t,ts:C.nowT()});return true;};
  C.evh.r97corn=function(o){try{var t=myTeam();if(!t||o.t===t)return;corn();C.toast('🍿 פופקורן קופץ לכם על המסך!');}catch(e){}};
  API.corn=corn;reg('tk_corn');

  /* ---- מתייוון 2: מגב שמשות מנגב סרט אבק (7 שניות) ---- */
  var wEl=null,wT=0;
  function wipe(){css();rm(wEl);clearTimeout(wT);
    wEl=el('div','position:fixed;inset:0;z-index:62;pointer-events:none;overflow:hidden',null,document.body);
    el('div','position:absolute;inset:0;background:linear-gradient(180deg,rgba(120,100,70,.32),rgba(90,80,60,.18));animation:r97film 7s linear 1 both',null,wEl);
    var arm=el('div','position:absolute;left:50%;bottom:-3vh;width:5px;height:78vh;margin-left:-2px;background:#111;border-radius:3px;transform-origin:50% 100%;animation:r97wipe 3.4s ease-in-out 2 both;box-shadow:0 0 6px rgba(0,0,0,.5)',null,wEl);
    el('div','position:absolute;top:0;left:-3px;width:11px;height:30vh;background:#222;border-radius:4px',null,arm);
    [0,1.7,3.4,5.1].forEach(function(d){tn(120,.5,'sawtooth',.002,d);tn(95,.5,'sawtooth',.002,d+.85);});
    wT=setTimeout(function(){rm(wEl);wEl=null;},7000);}
  API.sendWipe=function(){var t=myTeam();if(!t)return false;C.pub('ev/r97wipe',{t:t,ts:C.nowT()});return true;};
  C.evh.r97wipe=function(o){try{var t=myTeam();if(!t||o.t===t)return;wipe();C.toast('🧽 מגב שמשות מנגב לכם את המסך!');}catch(e){}};
  API.wipe=wipe;reg('tk_wipe');

  /* ---- מארח: גל מקסיקני של 🙌 לאורך המסך לכולם (7 שניות) ---- */
  var vEl=null,vT=0;
  function wave(){css();rm(vEl);clearTimeout(vT);
    vEl=el('div','position:fixed;left:0;right:0;top:42%;height:18vh;z-index:62;pointer-events:none;overflow:hidden;direction:ltr',null,document.body);
    for(var i=0;i<12;i++){el('div','position:absolute;left:'+(i*8.3)+'%;top:30%;font-size:34px;animation:r97wave 1.1s ease-in-out '+(i*.16).toFixed(2)+'s 5 both;filter:drop-shadow(0 2px 2px rgba(0,0,0,.4))','🙌',vEl);}
    for(var k=0;k<12;k++)tn(392*Math.pow(2,(k%7)/7),.1,'triangle',.007,k*.16);
    vT=setTimeout(function(){rm(vEl);vEl=null;},7200);}
  API.sendWave=function(){C.pub('ev/r97wave',{ts:C.nowT()});wave();C.showAnn('🙌 המארח פותח גל מקסיקני!');return true;};
  C.evh.r97wave=function(){try{wave();C.feedLine({e:'🙌',n:'המארח',m:'גל מקסיקני עובר בטירה',t:''});}catch(e){}};
  API.waveFx=wave;reg('host_wave');

  /* ---- סאונד: התעטשות רחוקה (פרץ רעש קצר ושני צלילי "אה-צ'ו") ---- */
  API.sneeze=function(){tn(420,.18,'sine',.003,0);tn(520,.12,'sine',.004,.18);tn(900,.09,'sawtooth',.005,.34);tn(600,.14,'sawtooth',.004,.36);tn(260,.2,'triangle',.003,.5);return true;};
  var amb=true;API.setAmbient=function(v){amb=!!v;};
  setInterval(function(){try{if(!amb||document.hidden||isMuted()||!C.me||!C.me.name)return;
    var r=String((window.curRoom&&window.curRoom.id)||'');
    if(/^(f2_|hall$|studio$|garage$|archive$)/.test(r)&&Math.random()<.18)API.sneeze();}catch(e){}},26000);
  reg('snd_sneeze','snd');

  /* ---- ביצועים: טיימרים מהירים (30-80ms) של מדי משחק (מחוונים נעים, ציורי canvas) ממשיכים לרוץ ולצייר גם כשהלשונית מוסתרת
     (נעילת מסך/מעבר אפליקציה), וחלקם נשארים חיים אחרי סגירת החלון. עוטפים window.setInterval לטיימרים חדשים מהירים: כשהמסמך
     מוסתר הקריאה מדולגת (המצב לא מתקדם בלי צופה). perfStats: skipped/ran. הרווח קטן וגדל עם מספר המשחקים הפתוחים; לא נמדד בדפדפן אמיתי. ---- */
  var PS={ran:0,skipped:0,on:true,wrapped:0};
  try{var rawSI=window.setInterval;if(rawSI&&!rawSI.__r97){
    var wsi=function(fn,ms){var a=arguments;
      if(typeof fn==='function'&&ms>0&&ms<=80&&PS.on){var g=function(){if(PS.on&&document.hidden){PS.skipped++;return;}PS.ran++;return fn.apply(this,arguments);};PS.wrapped++;
        var args=Array.prototype.slice.call(a);args[0]=g;return rawSI.apply(window,args);}
      return rawSI.apply(window,a);};
    wsi.__r97=rawSI;window.setInterval=wsi;}}catch(e){}
  API.perfStats=function(){return {ran:PS.ran,skipped:PS.skipped,wrapped:PS.wrapped,on:PS.on};};
  API.perfSkip=function(v){if(v!=null)PS.on=!!v;return PS.on;};
  API.perfReset=function(){PS.ran=PS.skipped=0;return true;};
  reg('perf_hiddenskip','perf');

  /* ---- ממשק ---- */
  function renderTk(){try{var card=document.querySelector('#tkm .card');if(!card)return;var box=$('tkRoles97');
    if(!box){box=el('div','margin-top:6px',null,card);box.id='tkRoles97';}
    box.textContent='';var c=tk();var msg=$('tkMsg')||el('div');
    var d=el('button','','🍿 פופקורן ('+c.r97corn+')',box);d.className='sm';d.style.cssText='display:block;margin:6px 0';d.disabled=c.r97corn<=0;
    d.addEventListener('click',function(){if(C.tkCool())return;c.r97corn--;C.saveMe();API.sendCorn();msg.textContent='🍿 הפופקורן נשלח לקבוצה השנייה.';renderTk();});
    var g=el('button','','🧽 מגב שמשות ('+c.r97wipe+')',box);g.className='sm';g.style.cssText='display:block;margin:6px 0';g.disabled=c.r97wipe<=0;
    g.addEventListener('click',function(){if(C.tkCool())return;c.r97wipe--;C.saveMe();API.sendWipe();msg.textContent='🧽 המגב נשלח לקבוצה השנייה.';renderTk();});
  }catch(e){console.error('r97 renderTk',e);}}
  var last=0;
  function hcool(msg){if(Date.now()-last<8000){msg.textContent='חכו '+Math.ceil((8000-(Date.now()-last))/1000)+' שניות.';return true;}last=Date.now();return false;}
  function renderHost(){try{var card=document.querySelector('#host .card');if(!card||$('hostRoles97'))return;
    var box=el('div','margin-top:8px;border-top:1px solid #8a7a5a;padding-top:6px',null,card);box.id='hostRoles97';
    var msg=el('div','min-height:18px;font-size:13px');
    var b=el('button','','🙌 גל מקסיקני',box);b.className='sm';b.style.cssText='display:block;margin:6px 0';
    b.addEventListener('click',function(){if(hcool(msg))return;API.sendWave();msg.textContent='🙌 הגל יוצא לדרך ✓';});
    box.appendChild(msg);
  }catch(e){console.error('r97 renderHost',e);}}
  var tkb=$('tkb'),bh=$('bHost');
  if(tkb)tkb.addEventListener('click',function(){if(C.iAmTraitor())setTimeout(renderTk,0);});
  if(bh)bh.addEventListener('click',function(){if(C.isHost())setTimeout(renderHost,0);});
}catch(e){console.error('r97_roles',e);}});
