/* wing_r95_roles: מתייוון: קורי עכביש בפינות המסך + ענן עשן נרות עולה. מארח: גשם סופגניות לכולם.
   סאונד: טפטוף מים רחוק (מרתף וחדרי תחתית). ביצועים: עזר קטן כבוי כברירת מחדל (lowFx) + מדידת פריימים (perfProbe); אין שיפור מדוד מובטח. */
addWing('r95_roles',function(C){try{
  C.feat=C.feat||{};C.feats=C.feats||[];
  function reg(k,t){C.feat['roles_r95_'+k]=t||'ui';C.feats.push('r95:roles-'+k);}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function $(i){return document.getElementById(i);}
  function myTeam(){return C.me&&C.me.id?C.teamOf(C.me.id):null;}
  function tn(f,d,ty,v,w){try{if(typeof tone==='function')tone(f,d,ty,v,w);}catch(e){}}
  function isMuted(){try{return typeof muted==='function'&&muted();}catch(e){return false;}}
  var API=C.roles95=C.roles95||{};
  var lowFx=false;
  function tk(){var m=C.me;m.tk=m.tk||{};if(m.tk.r95web==null)m.tk.r95web=2;if(m.tk.r95smoke==null)m.tk.r95smoke=2;return m.tk;}
  var st=null;function css(){if(st&&st.parentNode)return;st=el('style',null,'@keyframes r95web{0%{opacity:0;transform:scale(.4)}20%{opacity:.9;transform:scale(1)}85%{opacity:.9}100%{opacity:0}}@keyframes r95smoke{0%{transform:translateY(0) scale(.6);opacity:0}25%{opacity:.7}100%{transform:translateY(-95vh) scale(2.2);opacity:0}}@keyframes r95don{0%{transform:translateY(-12vh) rotate(0)}100%{transform:translateY(112vh) rotate(380deg)}}',document.head);}
  function rm(e){if(e&&e.parentNode)e.parentNode.removeChild(e);}

  /* ---- מתייוון 1: קורי עכביש בארבע פינות המסך + עכביש יורד (7 שניות) ---- */
  var wEl=null,wT=0;
  function web(){css();rm(wEl);clearTimeout(wT);
    wEl=el('div','position:fixed;inset:0;z-index:63;pointer-events:none;overflow:hidden',null,document.body);
    [['top:0;left:0',0],['top:0;right:0',90],['bottom:0;left:0',270],['bottom:0;right:0',180]].forEach(function(c,i){
      el('div','position:absolute;'+c[0]+';width:46vmin;height:46vmin;transform-origin:'+(c[0].indexOf('left')>=0?'0':'100%')+' '+(c[0].indexOf('top')>=0?'0':'100%')+';animation:r95web 7s ease-out '+(i*.2)+'s 1 both;background:repeating-conic-gradient(from '+c[1]+'deg at '+(c[0].indexOf('left')>=0?'0':'100%')+' '+(c[0].indexOf('top')>=0?'0':'100%')+',rgba(235,235,235,.85) 0 1deg,transparent 1deg 15deg),repeating-radial-gradient(circle at '+(c[0].indexOf('left')>=0?'0':'100%')+' '+(c[0].indexOf('top')>=0?'0':'100%')+',transparent 0 22px,rgba(235,235,235,.7) 22px 23px);-webkit-mask-image:radial-gradient(circle at '+(c[0].indexOf('left')>=0?'0':'100%')+' '+(c[0].indexOf('top')>=0?'0':'100%')+',#000 55%,transparent 72%);mask-image:radial-gradient(circle at '+(c[0].indexOf('left')>=0?'0':'100%')+' '+(c[0].indexOf('top')>=0?'0':'100%')+',#000 55%,transparent 72%)',null,wEl);});
    el('div','position:absolute;top:8%;left:48%;font-size:40px;animation:r95web 7s ease-in-out 1 both;filter:drop-shadow(0 3px 2px rgba(0,0,0,.6))','🕷️',wEl);
    [330,300,260,220,330].forEach(function(f,i){tn(f,.05,'triangle',.004,i*.09);});
    wT=setTimeout(function(){rm(wEl);wEl=null;},7600);}
  API.sendWeb=function(){var t=myTeam();if(!t)return false;C.pub('ev/r95web',{t:t,ts:C.nowT()});return true;};
  C.evh.r95web=function(o){try{var t=myTeam();if(!t||o.t===t)return;web();C.toast('🕸️ קורי עכביש מכסים לכם את המסך!');}catch(e){}};
  API.web=web;reg('tk_web');

  /* ---- מתייוון 2: ענן עשן נרות עולה מלמטה ומטשטש חלקית (7 שניות) ---- */
  var sEl=null,sT=0;
  function smoke(){css();rm(sEl);clearTimeout(sT);
    sEl=el('div','position:fixed;inset:0;z-index:62;pointer-events:none;overflow:hidden',null,document.body);
    var n=lowFx?5:9;
    for(var i=0;i<n;i++){el('div','position:absolute;bottom:-18vmin;left:'+(i*(100/n)+Math.random()*6-4)+'%;width:34vmin;height:34vmin;border-radius:50%;background:radial-gradient(circle,rgba(190,190,195,.8),rgba(120,120,128,.35) 55%,transparent 72%);filter:blur(8px);animation:r95smoke '+(5+Math.random()*2).toFixed(2)+'s ease-in '+(i*.3).toFixed(2)+'s 1 both',null,sEl);}
    tn(180,1.4,'sawtooth',.003,0);tn(140,1.8,'sine',.004,.3);
    sT=setTimeout(function(){rm(sEl);sEl=null;},8200);}
  API.sendSmoke=function(){var t=myTeam();if(!t)return false;C.pub('ev/r95smoke',{t:t,ts:C.nowT()});return true;};
  C.evh.r95smoke=function(o){try{var t=myTeam();if(!t||o.t===t)return;smoke();C.toast('💨 עשן נרות מתמלא אצלכם!');}catch(e){}};
  API.smoke=smoke;reg('tk_smoke');

  /* ---- מארח: גשם סופגניות לכולם + צלילי פופ (7 שניות) ---- */
  var dEl=null,dT=0;
  function donuts(){css();rm(dEl);clearTimeout(dT);
    dEl=el('div','position:fixed;inset:0;z-index:62;pointer-events:none;overflow:hidden',null,document.body);
    var n=lowFx?8:16;
    for(var i=0;i<n;i++){el('div','position:absolute;top:0;left:'+(3+i*(94/n))+'%;font-size:'+(28+(i*7%22))+'px;animation:r95don '+(3.2+(i*13%20)/10).toFixed(1)+'s linear '+((i*37%30)/10).toFixed(1)+'s 1 both;filter:drop-shadow(0 3px 2px rgba(0,0,0,.4))','🍩',dEl);}
    [523,659,784,1047,784,1047,1319].forEach(function(f,i){tn(f,.12,'triangle',.008,i*.4);});
    dT=setTimeout(function(){rm(dEl);dEl=null;},7600);}
  API.sendDonuts=function(){C.pub('ev/r95donuts',{ts:C.nowT()});donuts();C.showAnn('🍩 המארח מזמין גשם סופגניות!');return true;};
  C.evh.r95donuts=function(){try{donuts();C.feedLine({e:'🍩',n:'המארח',m:'יורד גשם סופגניות בטירה',t:''});}catch(e){}};
  API.donutsFx=donuts;reg('host_donuts');

  /* ---- סאונד: טפטוף מים רחוק (שלוש טיפות עם הדהוד) במרתף ---- */
  API.drip=function(){[0,.9,2.1].forEach(function(d,i){var f=900+i*170;tn(f,.09,'sine',.007,d);tn(f*.5,.25,'sine',.002,d+.05);tn(f*1.5,.05,'triangle',.0015,d+.02);});return true;};
  var on=true;API.setAmbient=function(v){on=!!v;};
  setInterval(function(){try{if(!on||document.hidden||isMuted()||!C.me||!C.me.name)return;
    var r=String((window.curRoom&&window.curRoom.id)||'');
    if(/^b_/.test(r)&&Math.random()<.3)API.drip();}catch(e){}},21000);
  reg('snd_drip','snd');

  /* ---- ביצועים: lowFx (כבוי כברירת מחדל) מקטין את מספר החלקיקים באפקטי r95; perfProbe מודד ממוצע זמן פריים.
     לא הוכח שיפור מדוד: זה עזר זול בלבד. ---- */
  API.lowFx=function(v){if(v!=null)lowFx=!!v;return lowFx;};
  API.perfProbe=function(frames,cb){frames=frames||30;var n=0,t0=0;
    function f(t){if(!t0)t0=t;if(++n>frames){var ms=(t-t0)/frames;try{cb&&cb(Math.round(ms*100)/100);}catch(e){}return;}requestAnimationFrame(f);}
    requestAnimationFrame(f);return true;};
  reg('perf_lowfx','perf');

  /* ---- ממשק ---- */
  function renderTk(){try{var card=document.querySelector('#tkm .card');if(!card)return;var box=$('tkRoles74');
    if(!box){box=el('div','margin-top:6px',null,card);box.id='tkRoles74';}
    box.textContent='';var c=tk();var msg=$('tkMsg')||el('div');
    var d=el('button','','🕸️ קורי עכביש ('+c.r95web+')',box);d.className='sm';d.style.cssText='display:block;margin:6px 0';d.disabled=c.r95web<=0;
    d.addEventListener('click',function(){if(C.tkCool())return;c.r95web--;C.saveMe();API.sendWeb();msg.textContent='🕸️ הקורים נשלחו לקבוצה השנייה.';renderTk();});
    var g=el('button','','💨 עשן נרות ('+c.r95smoke+')',box);g.className='sm';g.style.cssText='display:block;margin:6px 0';g.disabled=c.r95smoke<=0;
    g.addEventListener('click',function(){if(C.tkCool())return;c.r95smoke--;C.saveMe();API.sendSmoke();msg.textContent='💨 העשן נשלח לקבוצה השנייה.';renderTk();});
  }catch(e){console.error('r95 renderTk',e);}}
  var last=0;
  function hcool(msg){if(Date.now()-last<8000){msg.textContent='חכו '+Math.ceil((8000-(Date.now()-last))/1000)+' שניות.';return true;}last=Date.now();return false;}
  function renderHost(){try{var card=document.querySelector('#host .card');if(!card||$('hostRoles74'))return;
    var box=el('div','margin-top:8px;border-top:1px solid #8a7a5a;padding-top:6px',null,card);box.id='hostRoles74';
    var msg=el('div','min-height:18px;font-size:13px');
    var b=el('button','','🍩 גשם סופגניות',box);b.className='sm';b.style.cssText='display:block;margin:6px 0';
    b.addEventListener('click',function(){if(hcool(msg))return;API.sendDonuts();msg.textContent='🍩 הסופגניות יורדות ✓';});
    box.appendChild(msg);
  }catch(e){console.error('r95 renderHost',e);}}
  var tkb=$('tkb'),bh=$('bHost');
  if(tkb)tkb.addEventListener('click',function(){if(C.iAmTraitor())setTimeout(renderTk,0);});
  if(bh)bh.addEventListener('click',function(){if(C.isHost())setTimeout(renderHost,0);});
}catch(e){console.error('r95_roles',e);}});
