/* wing_r33_roles (ריצה 32): מתייוון: להקת עטלפים על מסך הקבוצה השנייה. מארח: ברכת חנוכיה זוהרת לכולם. סאונד: ינשוף בגן, קמין מפצפץ בקומה 2. תיקון: מסנן CSS שבור ברוח הרפאים.
   עלות לפריים: אפס (CSS בזמן הפעלה + טיימר איטי). */
addWing('r33_roles',function(C){try{
  C.feat=C.feat||{};C.feats=C.feats||[];
  function reg(k,t){C.feat['roles_r33_'+k]=t||'ui';C.feats.push('r33:roles-'+k);}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function $(i){return document.getElementById(i);}
  function myTeam(){return C.me&&C.me.id?C.teamOf(C.me.id):null;}
  function tn(f,d,ty,v,w){try{if(typeof tone==='function')tone(f,d,ty,v,w);}catch(e){}}
  function isMuted(){try{return typeof muted==='function'&&muted();}catch(e){return false;}}
  var API=C.roles33=C.roles33||{};
  function tk(){var m=C.me;m.tk=m.tk||{};if(m.tk.r33bats==null)m.tk.r33bats=2;return m.tk;}
  var st=null;function css(){if(st)return;st=el('style',null,'@keyframes r33bt{0%{opacity:0;transform:translate(0,0) rotate(0)}10%{opacity:1}50%{transform:translate(-50vw,-10vh) rotate(-12deg)}90%{opacity:1}100%{opacity:0;transform:translate(-105vw,8vh) rotate(10deg)}}@keyframes r33mn{0%{opacity:0;transform:scale(.5)}15%{opacity:1;transform:scale(1)}80%{opacity:1}100%{opacity:0;transform:scale(1.15)}}@keyframes r33fl{0%,100%{opacity:.35}50%{opacity:1}}',document.head);}


  /* ---- מתייוון: להקת עטלפים (6 שניות, לא חוסמת לחיצות) ---- */
  var bEl=null,bT=0;
  function bats(){css();if(bEl&&bEl.parentNode)bEl.parentNode.removeChild(bEl);clearTimeout(bT);
    bEl=el('div','position:fixed;inset:0;z-index:61;pointer-events:none;overflow:hidden',null,document.body);
    for(var i=0;i<6;i++)el('span','position:absolute;right:-8vw;top:'+(12+i*13)+'%;font-size:'+(34+i%3*10)+'px;line-height:1;animation:r33bt '+(4+i*.35)+'s ease-in-out '+(i*.25)+'s 1 both','🦇',bEl);
    [880,740,880,660].forEach(function(f,i){tn(f,.12,'square',.012,i*.3);});
    bT=setTimeout(function(){if(bEl&&bEl.parentNode)bEl.parentNode.removeChild(bEl);},6500);}
  API.sendBats=function(){var t=myTeam();if(!t)return false;C.pub('ev/r33bats',{t:t,ts:C.nowT()});return true;};
  C.evh.r33bats=function(o){try{var t=myTeam();if(!t||o.t===t)return;bats();C.toast('🦇 להקת עטלפים מרחפת מעליכם!');}catch(e){}};
  reg('tk_bats');

  /* ---- מארח: ברכת חנוכיה זוהרת: שמונה נרות נדלקים בזה אחר זה אצל כולם ---- */
  var mEl=null,mT=0;
  function menorah(){css();if(mEl&&mEl.parentNode)mEl.parentNode.removeChild(mEl);clearTimeout(mT);
    mEl=el('div','position:fixed;left:0;right:0;top:22%;z-index:62;pointer-events:none;text-align:center;font-size:40px;line-height:1.1;animation:r33mn 5s ease-in-out 1 both;text-shadow:0 0 18px #fc4',null,document.body);
    el('div','font-size:56px','🕎',mEl);
    var row=el('div','',null,mEl);
    for(var i=0;i<8;i++){el('span','display:inline-block;margin:0 3px;animation:r33fl 1.2s ease-in-out '+(i*.15)+'s infinite','🔥',row);tn(523+i*60,.15,'triangle',.02,i*.2);}
    el('div','font-size:20px;color:#ffe9a8;margin-top:4px','חג אורים שמח!',mEl);
    mT=setTimeout(function(){if(mEl&&mEl.parentNode)mEl.parentNode.removeChild(mEl);},5300);}
  API.sendMenorah=function(){C.pub('ev/r33menorah',{ts:C.nowT()});menorah();C.showAnn('🕎 המארח מברך: חג אורים שמח!');return true;};
  C.evh.r33menorah=function(){try{menorah();C.feedLine({e:'🕎',n:'המארח',m:'חנוכיה זוהרת נדלקה: חג אורים שמח לכולם!',t:''});}catch(e){}};
  reg('host_menorah');

  /* ---- סאונד 1: ינשוף מוחא בגן ---- */
  API.hoot=function(){[420,0,360].forEach(function(f,i){if(f)tn(f,.35,'sine',.025,i*.45);});return true;};
  /* ---- סאונד 2: פצפוץ קמין בקומה 2 ---- */
  API.crackle=function(){tn(2200,.03,'square',.01,0);tn(1700,.02,'square',.012,.09);tn(2600,.025,'square',.008,.21);return true;};
  setInterval(function(){try{if(document.hidden||isMuted()||!C.me||!C.me.name)return;
    var rm=String((window.curRoom&&window.curRoom.id)||'');
    if(/^garden/.test(rm)&&Math.random()<.3)API.hoot();
    else if(/^f2_|^floor2/.test(rm)&&Math.random()<.4)API.crackle();}catch(e){}},5100);
  reg('snd_hoot');reg('snd_crackle');

  /* ---- תיקון: ב-r31 המסנן drop-shadow של רוח הרפאים שבור (נקודה-פסיק בתוך הסוגריים) ולכן הזוהר לא מוצג ---- */
  API.fixGhostGlow=function(){var n=0;try{var sp=document.querySelectorAll('span[style*="r31gh"]');for(var i=0;i<sp.length;i++){sp[i].style.filter='drop-shadow(0 0 14px #cfe)';n++;}}catch(e){}return n;};
  var oh=C.evh.r31ghost;
  if(typeof oh==='function'&&!oh.__r33){var nh=function(){var r=oh.apply(this,arguments);try{API.fixGhostGlow();}catch(e){}return r;};nh.__r33=1;C.evh.r31ghost=nh;}
  reg('fix_ghostglow');

  /* ---- ממשק ---- */
  function renderTk(){try{var card=document.querySelector('#tkm .card');if(!card)return;var box=$('tkRoles33');
    if(!box){box=el('div','margin-top:6px',null,card);box.id='tkRoles33';}
    box.textContent='';var c=tk();var msg=$('tkMsg')||el('div');
    var b=el('button','','🦇 להקת עטלפים ('+c.r33bats+')',box);b.className='sm';b.style.cssText='display:block;margin:6px 0';b.disabled=c.r33bats<=0;
    b.addEventListener('click',function(){if(C.tkCool())return;c.r33bats--;C.saveMe();API.sendBats();msg.textContent='🦇 להקת עטלפים נשלחה לקבוצה השנייה.';renderTk();});
  }catch(e){console.error('r33 renderTk',e);}}
  var last=0;
  function hcool(msg){if(Date.now()-last<8000){msg.textContent='חכו '+Math.ceil((8000-(Date.now()-last))/1000)+' שניות.';return true;}last=Date.now();return false;}
  function renderHost(){try{var card=document.querySelector('#host .card');if(!card||$('hostRoles33'))return;
    var box=el('div','margin-top:8px;border-top:1px solid #8a7a5a;padding-top:6px',null,card);box.id='hostRoles33';
    var msg=el('div','min-height:18px;font-size:13px');
    var b=el('button','','🕎 ברכת חנוכיה',box);b.className='sm';b.style.cssText='display:block;margin:6px 0';
    b.addEventListener('click',function(){if(hcool(msg))return;API.sendMenorah();msg.textContent='🕎 החנוכיה נדלקה ✓';});
    box.appendChild(msg);
  }catch(e){console.error('r33 renderHost',e);}}
  var tkb=$('tkb'),bh=$('bHost');
  if(tkb)tkb.addEventListener('click',function(){if(C.iAmTraitor())setTimeout(renderTk,0);});
  if(bh)bh.addEventListener('click',function(){if(C.isHost())setTimeout(renderHost,0);});
}catch(e){console.error('r33_roles',e);}});
