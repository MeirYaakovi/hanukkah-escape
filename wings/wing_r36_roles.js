/* wing_r36_roles: מתייוון: עפעפיים נסגרים על המסך + חותמת "נעול" מזויפת. מארח: פנסי שמיים עולים. סאונד: רוח בקומה 3, תקתוק שעון בקומה 1.
   עלות לפריים: אפס (CSS בזמן הפעלה + טיימר איטי). */
addWing('r36_roles',function(C){try{
  C.feat=C.feat||{};C.feats=C.feats||[];
  function reg(k,t){C.feat['roles_r36_'+k]=t||'ui';C.feats.push('r36:roles-'+k);}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function $(i){return document.getElementById(i);}
  function myTeam(){return C.me&&C.me.id?C.teamOf(C.me.id):null;}
  function tn(f,d,ty,v,w){try{if(typeof tone==='function')tone(f,d,ty,v,w);}catch(e){}}
  function isMuted(){try{return typeof muted==='function'&&muted();}catch(e){return false;}}
  var API=C.roles36=C.roles36||{};
  function tk(){var m=C.me;m.tk=m.tk||{};if(m.tk.r36lid==null)m.tk.r36lid=2;if(m.tk.r36stamp==null)m.tk.r36stamp=2;return m.tk;}
  var st=null;function css(){if(st)return;st=el('style',null,'@keyframes r36top{0%{transform:translateY(-100%)}30%,70%{transform:translateY(0)}100%{transform:translateY(-100%)}}@keyframes r36bot{0%{transform:translateY(100%)}30%,70%{transform:translateY(0)}100%{transform:translateY(100%)}}@keyframes r36stamp{0%{transform:translate(-50%,-50%) rotate(-12deg) scale(3);opacity:0}15%{transform:translate(-50%,-50%) rotate(-12deg) scale(1);opacity:.95}80%{opacity:.95}100%{transform:translate(-50%,-50%) rotate(-12deg) scale(1);opacity:0}}@keyframes r36lan{0%{transform:translateY(8vh);opacity:0}15%{opacity:1}100%{transform:translateY(-115vh);opacity:0}}',document.head);}

  /* ---- מתייוון 1: עפעפיים נסגרים על מסך הקבוצה השנייה (5 שניות, לא חוסם) ---- */
  var lEl=null,lT=0;
  function lids(){css();if(lEl&&lEl.parentNode)lEl.parentNode.removeChild(lEl);clearTimeout(lT);
    lEl=el('div','position:fixed;inset:0;z-index:61;pointer-events:none;overflow:hidden',null,document.body);
    el('div','position:absolute;left:0;right:0;top:0;height:46%;background:#050505;animation:r36top 5s ease-in-out 1 both',null,lEl);
    el('div','position:absolute;left:0;right:0;bottom:0;height:46%;background:#050505;animation:r36bot 5s ease-in-out 1 both',null,lEl);
    tn(220,.3,'sine',.03,0);tn(160,.4,'sine',.03,1.8);
    lT=setTimeout(function(){if(lEl&&lEl.parentNode)lEl.parentNode.removeChild(lEl);},5200);}
  API.sendLid=function(){var t=myTeam();if(!t)return false;C.pub('ev/r36lid',{t:t,ts:C.nowT()});return true;};
  C.evh.r36lid=function(o){try{var t=myTeam();if(!t||o.t===t)return;lids();C.toast('😴 העפעפיים כבדים... הכול נעשה שחור לרגע.');}catch(e){}};
  reg('tk_lid');

  /* ---- מתייוון 2: חותמת "נעול" אדומה ענקית מזויפת ---- */
  var kEl=null,kT=0;
  function stamp(){css();if(kEl&&kEl.parentNode)kEl.parentNode.removeChild(kEl);clearTimeout(kT);
    kEl=el('div','position:fixed;left:50%;top:50%;z-index:62;pointer-events:none;font:900 15vmin/1 sans-serif;color:#d22;border:1.4vmin solid #d22;border-radius:2vmin;padding:1vmin 3vmin;white-space:nowrap;background:rgba(40,0,0,.25);animation:r36stamp 3.5s ease-out 1 both','🔒 נעול',document.body);
    tn(110,.12,'square',.05,0);tn(70,.2,'sine',.05,.05);
    kT=setTimeout(function(){if(kEl&&kEl.parentNode)kEl.parentNode.removeChild(kEl);},3700);}
  API.sendStamp=function(){var t=myTeam();if(!t)return false;C.pub('ev/r36stamp',{t:t,ts:C.nowT()});return true;};
  C.evh.r36stamp=function(o){try{var t=myTeam();if(!t||o.t===t)return;stamp();C.toast('🔒 חותמת "נעול" נחתה על המסך! (סתם בלוף)');}catch(e){}};
  reg('tk_stamp');

  /* ---- מארח: פנסי שמיים עולים ---- */
  var nEl=null,nT=0;
  function lanterns(){css();if(nEl&&nEl.parentNode)nEl.parentNode.removeChild(nEl);clearTimeout(nT);
    nEl=el('div','position:fixed;inset:0;z-index:62;pointer-events:none;overflow:hidden',null,document.body);
    for(var i=0;i<8;i++)el('span','position:absolute;bottom:0;left:'+(6+i*12)+'%;font-size:'+(22+(i%3)*8)+'px;opacity:0;animation:r36lan '+(5+(i%3)*.8)+'s ease-out '+(i*.4)+'s 1 both','🏮',nEl);
    [392,494,587,740,988].forEach(function(f,i){tn(f,.4,'sine',.02,i*.3);});
    nT=setTimeout(function(){if(nEl&&nEl.parentNode)nEl.parentNode.removeChild(nEl);},9000);}
  API.sendLanterns=function(){C.pub('ev/r36lan',{ts:C.nowT()});lanterns();C.showAnn('🏮 המארח משחרר פנסי שמיים אל הלילה!');return true;};
  C.evh.r36lan=function(){try{lanterns();C.feedLine({e:'🏮',n:'המארח',m:'פנסי שמיים עולים, מבקשים משאלה',t:''});}catch(e){}};
  reg('host_lanterns');

  /* ---- סאונד 1: רוח מייללת בקומה 3 ---- */
  API.wind=function(){for(var i=0;i<8;i++)tn(260+Math.sin(i*.8)*90,.35,'sine',.008+(i<4?i:7-i)*.003,i*.25);return true;};
  /* ---- סאונד 2: תקתוק שעון קיר בקומה 1 ---- */
  API.tick=function(){for(var i=0;i<4;i++){tn(1800,.02,'square',.012,i);tn(1200,.02,'square',.01,i+.5);}return true;};
  setInterval(function(){try{if(document.hidden||isMuted()||!C.me||!C.me.name)return;
    var rm=String((window.curRoom&&window.curRoom.id)||'');
    if(/^f3_/.test(rm)&&Math.random()<.35)API.wind();
    else if(/^f1_/.test(rm)&&Math.random()<.3)API.tick();}catch(e){}},4100);
  reg('snd_wind');reg('snd_tick');

  /* ---- ממשק ---- */
  function renderTk(){try{var card=document.querySelector('#tkm .card');if(!card)return;var box=$('tkRoles33');
    if(!box){box=el('div','margin-top:6px',null,card);box.id='tkRoles33';}
    box.textContent='';var c=tk();var msg=$('tkMsg')||el('div');
    var b=el('button','','😴 עפעפיים ('+c.r36lid+')',box);b.className='sm';b.style.cssText='display:block;margin:6px 0';b.disabled=c.r36lid<=0;
    b.addEventListener('click',function(){if(C.tkCool())return;c.r36lid--;C.saveMe();API.sendLid();msg.textContent='😴 עפעפיים נשלחו לקבוצה השנייה.';renderTk();});
    var d=el('button','','🔒 חותמת נעול ('+c.r36stamp+')',box);d.className='sm';d.style.cssText='display:block;margin:6px 0';d.disabled=c.r36stamp<=0;
    d.addEventListener('click',function(){if(C.tkCool())return;c.r36stamp--;C.saveMe();API.sendStamp();msg.textContent='🔒 חותמת נשלחה לקבוצה השנייה.';renderTk();});
  }catch(e){console.error('r36 renderTk',e);}}
  var last=0;
  function hcool(msg){if(Date.now()-last<8000){msg.textContent='חכו '+Math.ceil((8000-(Date.now()-last))/1000)+' שניות.';return true;}last=Date.now();return false;}
  function renderHost(){try{var card=document.querySelector('#host .card');if(!card||$('hostRoles33'))return;
    var box=el('div','margin-top:8px;border-top:1px solid #8a7a5a;padding-top:6px',null,card);box.id='hostRoles33';
    var msg=el('div','min-height:18px;font-size:13px');
    var b=el('button','','🏮 פנסי שמיים',box);b.className='sm';b.style.cssText='display:block;margin:6px 0';
    b.addEventListener('click',function(){if(hcool(msg))return;API.sendLanterns();msg.textContent='🏮 הפנסים עולים ✓';});
    box.appendChild(msg);
  }catch(e){console.error('r36 renderHost',e);}}
  var tkb=$('tkb'),bh=$('bHost');
  if(tkb)tkb.addEventListener('click',function(){if(C.iAmTraitor())setTimeout(renderTk,0);});
  if(bh)bh.addEventListener('click',function(){if(C.isHost())setTimeout(renderHost,0);});
}catch(e){console.error('r36_roles',e);}});
