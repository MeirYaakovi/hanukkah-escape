/* wing_r35_roles: מתייוון: עטלפים חולפים על המסך של הקבוצה השנייה. מארח: גשם סופגניות.
   סאונד: פעמון רחוק (קומה 2 וגג), קרקור צפרדעים (בריכה ויציאות). עלות לפריים: אפס (CSS בזמן הפעלה + טיימר איטי). */
addWing('r35_roles',function(C){try{
  C.feat=C.feat||{};C.feats=C.feats||[];
  function reg(k,t){C.feat['roles_r35_'+k]=t||'ui';C.feats.push('r35:roles-'+k);}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function $(i){return document.getElementById(i);}
  function myTeam(){return C.me&&C.me.id?C.teamOf(C.me.id):null;}
  function tn(f,d,ty,v,w){try{if(typeof tone==='function')tone(f,d,ty,v,w);}catch(e){}}
  function isMuted(){try{return typeof muted==='function'&&muted();}catch(e){return false;}}
  var API=C.roles35=C.roles35||{};
  function tk(){var m=C.me;m.tk=m.tk||{};if(m.tk.r35bats==null)m.tk.r35bats=2;return m.tk;}
  var st=null;function css(){if(st)return;st=el('style',null,'@keyframes r35bat{0%{transform:translateX(-15vw) translateY(0) scale(.8);opacity:0}10%{opacity:1}50%{transform:translateX(55vw) translateY(-6vh) scale(1.2)}100%{transform:translateX(118vw) translateY(4vh) scale(.9);opacity:0}}@keyframes r35dim{0%{opacity:0}20%{opacity:.5}80%{opacity:.5}100%{opacity:0}}@keyframes r35dn{0%{transform:translateY(-12vh) rotate(0);opacity:0}15%{opacity:1}100%{transform:translateY(112vh) rotate(300deg);opacity:0}}',document.head);}

  /* ---- מתייוון: להקת עטלפים עוברת על המסך של הקבוצה השנייה (6 שניות, לא חוסם לחיצות) ---- */
  var bEl=null,bT=0;
  function bats(){css();if(bEl&&bEl.parentNode)bEl.parentNode.removeChild(bEl);clearTimeout(bT);
    bEl=el('div','position:fixed;inset:0;z-index:61;pointer-events:none;overflow:hidden',null,document.body);
    el('div','position:absolute;inset:0;background:rgba(10,5,25,.6);animation:r35dim 6s ease-in-out 1 both',null,bEl);
    for(var i=0;i<9;i++)el('span','position:absolute;top:'+(8+i*9)+'%;left:0;font-size:'+(22+(i%3)*10)+'px;opacity:0;animation:r35bat '+(2.6+(i%3)*.5)+'s linear '+(i*.4)+'s 1 both','🦇',bEl);
    [900,700,1100,650,950].forEach(function(f,i){tn(f,.06,'triangle',.02,i*.12);});
    bT=setTimeout(function(){if(bEl&&bEl.parentNode)bEl.parentNode.removeChild(bEl);},6800);}
  API.sendBats=function(){var t=myTeam();if(!t)return false;C.pub('ev/r35bats',{t:t,ts:C.nowT()});return true;};
  C.evh.r35bats=function(o){try{var t=myTeam();if(!t||o.t===t)return;bats();C.toast('🦇 להקת עטלפים פולשת לטירה!');}catch(e){}};
  reg('tk_bats');

  /* ---- מארח: גשם סופגניות לכולם ---- */
  var dEl=null,dT=0;
  function donuts(){css();if(dEl&&dEl.parentNode)dEl.parentNode.removeChild(dEl);clearTimeout(dT);
    dEl=el('div','position:fixed;inset:0;z-index:62;pointer-events:none;overflow:hidden',null,document.body);
    for(var i=0;i<10;i++)el('span','position:absolute;top:0;left:'+(4+i*9.6)+'%;font-size:'+(22+(i%3)*8)+'px;opacity:0;animation:r35dn '+(3+(i%4)*.6)+'s linear '+(i*.3)+'s 1 both','🍩',dEl);
    [523,659,784,659,880].forEach(function(f,i){tn(f,.12,'triangle',.025,i*.15);});
    dT=setTimeout(function(){if(dEl&&dEl.parentNode)dEl.parentNode.removeChild(dEl);},7000);}
  API.sendDonuts=function(){C.pub('ev/r35donuts',{ts:C.nowT()});donuts();C.showAnn('🍩 המארח מזמין גשם סופגניות על הטירה!');return true;};
  C.evh.r35donuts=function(){try{donuts();C.feedLine({e:'🍩',n:'המארח',m:'גשם סופגניות, חנוכה שמח!',t:''});}catch(e){}};
  reg('host_donuts');

  /* ---- סאונד 1: פעמון רחוק ---- */
  API.bell=function(){tn(196,1.6,'sine',.03,0);tn(392,1.2,'sine',.012,0);tn(588,.8,'sine',.006,0);tn(196,1.2,'sine',.015,1.8);return true;};
  /* ---- סאונד 2: קרקור צפרדעים ---- */
  API.frogs=function(){[0,.28,.6,.85].forEach(function(w,i){tn(i%2?210:170,.09,'sawtooth',.012,w);tn(i%2?330:270,.06,'square',.005,w+.04);});return true;};
  var on=true;API.setAmbient=function(v){on=!!v;};
  setInterval(function(){try{if(!on||document.hidden||isMuted()||!C.me||!C.me.name)return;
    var rm=String((window.curRoom&&window.curRoom.id)||'');
    if(/^(f2_|att)/.test(rm)&&Math.random()<.2)API.bell();
    else if(/^(exit_|pool_)/.test(rm)&&Math.random()<.35)API.frogs();}catch(e){}},17000);
  reg('snd_bell','snd');reg('snd_frogs','snd');

  /* ---- ממשק ---- */
  function renderTk(){try{var card=document.querySelector('#tkm .card');if(!card)return;var box=$('tkRoles33');
    if(!box){box=el('div','margin-top:6px',null,card);box.id='tkRoles33';}
    box.textContent='';var c=tk();var msg=$('tkMsg')||el('div');
    var b=el('button','','🦇 עטלפים ('+c.r35bats+')',box);b.className='sm';b.style.cssText='display:block;margin:6px 0';b.disabled=c.r35bats<=0;
    b.addEventListener('click',function(){if(C.tkCool())return;c.r35bats--;C.saveMe();API.sendBats();msg.textContent='🦇 עטלפים נשלחו לקבוצה השנייה.';renderTk();});
  }catch(e){console.error('r35 renderTk',e);}}
  var last=0;
  function hcool(msg){if(Date.now()-last<8000){msg.textContent='חכו '+Math.ceil((8000-(Date.now()-last))/1000)+' שניות.';return true;}last=Date.now();return false;}
  function renderHost(){try{var card=document.querySelector('#host .card');if(!card||$('hostRoles33'))return;
    var box=el('div','margin-top:8px;border-top:1px solid #8a7a5a;padding-top:6px',null,card);box.id='hostRoles33';
    var msg=el('div','min-height:18px;font-size:13px');
    var b=el('button','','🍩 גשם סופגניות',box);b.className='sm';b.style.cssText='display:block;margin:6px 0';
    b.addEventListener('click',function(){if(hcool(msg))return;API.sendDonuts();msg.textContent='🍩 הסופגניות יורדות ✓';});
    box.appendChild(msg);
  }catch(e){console.error('r35 renderHost',e);}}
  var tkb=$('tkb'),bh=$('bHost');
  if(tkb)tkb.addEventListener('click',function(){if(C.iAmTraitor())setTimeout(renderTk,0);});
  if(bh)bh.addEventListener('click',function(){if(C.isHost())setTimeout(renderHost,0);});
}catch(e){console.error('r35_roles',e);}});
