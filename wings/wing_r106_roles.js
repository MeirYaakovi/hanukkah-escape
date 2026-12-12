/* wing_r106_roles: מתייוון: יתושים מזמזמים (r106a) + כפור על המסך (r106b). מארח: מסדר נרות חנוכה (r106c). */
addWing('r106_roles',function(C){try{
  C.feat=C.feat||{};C.feats=C.feats||[];
  function reg(k,t){C.feat['roles_r106_'+k]=t||'ui';C.feats.push('r106:roles-'+k);}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function $(i){return document.getElementById(i);}
  function rm(e){if(e&&e.parentNode)e.parentNode.removeChild(e);}
  function myTeam(){return C.me&&C.me.id?C.teamOf(C.me.id):null;}
  function tn(f,d,ty,v,w){try{if(typeof tone==='function')tone(f,d,ty,v,w);}catch(e){}}
  var API=C.roles106=C.roles106||{};
  function tk(){var m=C.me;m.tk=m.tk||{};if(m.tk.r106a==null)m.tk.r106a=2;if(m.tk.r106b==null)m.tk.r106b=2;return m.tk;}
  var st=null;function css(){if(st&&st.parentNode)return;st=el('style',null,'@keyframes r106fly{0%{transform:translate(0,0)}20%{transform:translate(var(--x1),var(--y1))}45%{transform:translate(var(--x2),var(--y2))}70%{transform:translate(var(--x3),var(--y3))}100%{transform:translate(var(--x4),var(--y4))}}@keyframes r106frost{0%{opacity:0}35%{opacity:1}75%{opacity:.85}100%{opacity:0}}@keyframes r106txt{0%{opacity:0;transform:scale(.7)}25%{opacity:1;transform:scale(1)}80%{opacity:1}100%{opacity:0}}@keyframes r106flame{0%,100%{transform:scale(1,1)}50%{transform:scale(.85,1.2)}}@keyframes r106pop{0%{opacity:0;transform:translateY(14px) scale(.5)}100%{opacity:1;transform:translateY(0) scale(1)}}',document.head);}

  /* ---- מתייוון A: יתושים מזמזמים (7 שניות; 7 נקודות, אנימציית transform בלבד) ---- */
  var aEl=null,aT=0;
  function mosq(){css();rm(aEl);clearTimeout(aT);
    aEl=el('div','position:fixed;inset:0;z-index:63;pointer-events:none;overflow:hidden',null,document.body);
    for(var i=0;i<7;i++){var v=function(k){return (((i*37+k*53)%90)-45)+'vw';},u=function(k){return (((i*29+k*41)%80)-40)+'vh';};
      var m=el('div','position:absolute;left:50%;top:50%;font-size:'+(3.2+(i%3))+'vmin;--x1:'+v(1)+';--y1:'+u(1)+';--x2:'+v(2)+';--y2:'+u(2)+';--x3:'+v(3)+';--y3:'+u(3)+';--x4:'+v(4)+';--y4:'+u(4)+';animation:r106fly '+(2.2+(i%4)*.35).toFixed(2)+'s ease-in-out '+(i*.2).toFixed(2)+'s 3 alternate both;text-shadow:0 1px 2px #000','🦟',aEl);}
    el('div','position:absolute;top:12%;left:0;right:0;text-align:center;direction:rtl;font:700 5vmin sans-serif;color:#ffd7d7;text-shadow:0 2px 4px #000;opacity:0;animation:r106txt 6s ease-out .6s 1 both','זזזזזז... יתושים!',aEl);
    [880,930,860,950,900,940].forEach(function(f,i){tn(f,.18,'sawtooth',.0035,i*.9);});
    aT=setTimeout(function(){rm(aEl);aEl=null;},7600);}
  API.sendA=function(){var t=myTeam();if(!t)return false;C.pub('ev/r106a',{t:t,ts:C.nowT()});return true;};
  C.evh.r106a=function(o){try{var t=myTeam();if(!t||o.t===t)return;mosq();C.toast('🦟 יתושים מזמזמים סביבכם!');}catch(e){}};
  API.a=mosq;reg('tk_mosq');

  /* ---- מתייוון B: כפור מכסה את שולי המסך (6 שניות; אנימציית opacity בלבד) ---- */
  var bEl=null,bT=0;
  function frost(){css();rm(bEl);clearTimeout(bT);
    bEl=el('div','position:fixed;inset:0;z-index:62;pointer-events:none;overflow:hidden',null,document.body);
    el('div','position:absolute;inset:0;background:radial-gradient(ellipse at center,rgba(200,230,255,0) 28%,rgba(200,230,255,.45) 62%,rgba(235,247,255,.92) 100%);box-shadow:inset 0 0 12vmin rgba(255,255,255,.6);animation:r106frost 6s ease-in-out 1 both',null,bEl);
    el('div','position:absolute;top:44%;left:0;right:0;text-align:center;direction:rtl;font:900 7vmin sans-serif;color:#eaf6ff;text-shadow:0 0 14px #4aa8ff,0 2px 4px #000;opacity:0;animation:r106txt 5.5s ease-out .4s 1 both','🧊 קר כאן...',bEl);
    [1568,1397,1175,1046].forEach(function(f,i){tn(f,.25,'sine',.004,i*.25);});
    bT=setTimeout(function(){rm(bEl);bEl=null;},6400);}
  API.sendB=function(){var t=myTeam();if(!t)return false;C.pub('ev/r106b',{t:t,ts:C.nowT()});return true;};
  C.evh.r106b=function(o){try{var t=myTeam();if(!t||o.t===t)return;frost();C.toast('🧊 כפור מכסה את המסך!');}catch(e){}};
  API.b=frost;reg('tk_frost');

  /* ---- מארח: מסדר נרות חנוכה, שמונה נרות נדלקים בזה אחר זה אצל כולם (7 שניות) ---- */
  var cEl=null,cT=0;
  function candles(){css();rm(cEl);clearTimeout(cT);
    cEl=el('div','position:fixed;left:0;right:0;bottom:6%;z-index:62;pointer-events:none;direction:ltr;display:flex;justify-content:center;gap:2.4vmin',null,document.body);
    var N=[523,587,659,698,784,880,988,1047];
    for(var i=0;i<8;i++){var c=el('div','display:flex;flex-direction:column;align-items:center;opacity:0;animation:r106pop .5s ease-out '+(i*.6).toFixed(1)+'s 1 forwards',null,cEl);
      el('div','font-size:'+(i===3?7:5.5)+'vmin;line-height:1;animation:r106flame .7s ease-in-out '+(i*.1).toFixed(1)+'s infinite;text-shadow:0 0 10px #f5a623','🔥',c);
      el('div','width:2.2vmin;height:'+(i===3?9:7)+'vmin;background:linear-gradient(90deg,#e8d9b0,#fff6dc,#cbb98a);border-radius:.6vmin',null,c);
      tn(N[i],.4,'triangle',.008,i*.6);}
    el('div','position:fixed;top:30%;left:0;right:0;z-index:62;pointer-events:none;text-align:center;direction:rtl;font:900 7vmin serif;color:#ffe08a;text-shadow:0 0 18px #f5a623,0 3px 4px #000;opacity:0;animation:r106txt 6.5s ease-out 1s 1 both','🕎 נר חנוכה לכולם!',cEl);
    cT=setTimeout(function(){rm(cEl);cEl=null;},7400);}
  API.hostC=function(){C.pub('ev/r106c',{ts:C.nowT()});candles();C.showAnn('🕎 המארח מדליק שמונה נרות!');return true;};
  C.evh.r106c=function(){try{candles();C.feedLine({e:'🕎',n:'המארח',m:'שמונה נרות נדלקים בטירה',t:''});}catch(e){}};
  API.cFx=candles;reg('host_candles');



  /* ---- ממשק ---- */
  function renderTk(){try{var card=document.querySelector('#tkm .card');if(!card)return;var box=$('tkRoles106');
    if(!box){box=el('div','margin-top:6px',null,card);box.id='tkRoles106';}
    box.textContent='';var c=tk();var msg=$('tkMsg')||el('div');
    var d=el('button','','🦟 יתושים מזמזמים ('+c.r106a+')',box);d.className='sm';d.style.cssText='display:block;margin:6px 0';d.disabled=c.r106a<=0;
    d.addEventListener('click',function(){if(C.tkCool())return;c.r106a--;C.saveMe();API.sendA();msg.textContent='🦟 היתושים נשלחו לקבוצה השנייה.';renderTk();});
    var g=el('button','','🧊 כפור על המסך ('+c.r106b+')',box);g.className='sm';g.style.cssText='display:block;margin:6px 0';g.disabled=c.r106b<=0;
    g.addEventListener('click',function(){if(C.tkCool())return;c.r106b--;C.saveMe();API.sendB();msg.textContent='🧊 הכפור נשלח לקבוצה השנייה.';renderTk();});
  }catch(e){console.error('r106 renderTk',e);}}
  var last=0;
  function hcool(msg){if(Date.now()-last<8000){msg.textContent='חכו '+Math.ceil((8000-(Date.now()-last))/1000)+' שניות.';return true;}last=Date.now();return false;}
  function renderHost(){try{var card=document.querySelector('#host .card');if(!card||$('hostRoles106'))return;
    var box=el('div','margin-top:8px;border-top:1px solid #8a7a5a;padding-top:6px',null,card);box.id='hostRoles106';
    var msg=el('div','min-height:18px;font-size:13px');
    var b=el('button','','🕎 מסדר נרות חנוכה',box);b.className='sm';b.style.cssText='display:block;margin:6px 0';
    b.addEventListener('click',function(){if(hcool(msg))return;API.hostC();msg.textContent='🕎 הנרות נדלקים ✓';});
    box.appendChild(msg);
  }catch(e){console.error('r106 renderHost',e);}}
  var tkb=$('tkb'),bh=$('bHost');
  if(tkb)tkb.addEventListener('click',function(){if(C.iAmTraitor())setTimeout(renderTk,0);});
  if(bh)bh.addEventListener('click',function(){if(C.isHost())setTimeout(renderHost,0);});
}catch(e){console.error('r106_roles',e);}});
