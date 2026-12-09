/* wing_r25_roles (ריצה 24): מתייוון: רעידה קלה, אובך. מארח: גשם כוכבים, מחיאות כפיים. סאונד: צלצולי רוח בכניסה לחדר, טפטוף במרתף.
   עלות לפריים: אפס (CSS בזמן הפעלה + טיימר איטי). */
addWing('r25_roles',function(C){try{
  C.feat=C.feat||{};C.feats=C.feats||[];
  function reg(k,t){C.feat['roles_r25_'+k]=t||'ui';C.feats.push('r25:roles-'+k);}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function $(i){return document.getElementById(i);}
  function myTeam(){return C.me&&C.me.id?C.teamOf(C.me.id):null;}
  function tn(f,d,ty,v,w){try{if(typeof tone==='function')tone(f,d,ty,v,w);}catch(e){}}
  function isMuted(){try{return typeof muted==='function'&&muted();}catch(e){return false;}}
  var API=C.roles25=C.roles25||{};
  function tk(){var m=C.me||{};m.tk=m.tk||{};if(m.tk.r25shake==null)m.tk.r25shake=2;if(m.tk.r25haze==null)m.tk.r25haze=2;return m.tk;}
  var st=null;function css(){if(st)return;st=el('style',null,'@keyframes r25shk{0%,100%{transform:translate(0,0)}15%{transform:translate(-5px,3px)}30%{transform:translate(4px,-4px)}45%{transform:translate(-4px,-2px)}60%{transform:translate(5px,3px)}75%{transform:translate(-3px,2px)}}@keyframes r25star{0%{transform:translateY(-30px) scale(.6);opacity:0}15%{opacity:1}100%{transform:translateY(105vh) scale(1.1);opacity:.2}}@keyframes r25clap{0%{transform:translate(-50%,0) scale(.4);opacity:0}25%{opacity:1}100%{transform:translate(-50%,-90px) scale(1.5);opacity:0}}',document.head);}
  function cv(){return document.querySelector('canvas');}

  /* ---- מתייוון 1: רעידה קלה במסך של הקבוצה השנייה ---- */
  var shT=0;
  API.sendShake=function(){var t=myTeam();if(!t)return false;C.pub('ev/r25shake',{t:t,ts:C.nowT()});return true;};
  C.evh.r25shake=function(o){try{var t=myTeam();if(!t||o.t===t)return;css();var c=cv();if(!c)return;
    c.style.animation='r25shk .35s linear 7';clearTimeout(shT);shT=setTimeout(function(){c.style.animation='';},2600);
    tn(70,.9,'sawtooth',.05,0);tn(55,1.2,'triangle',.05,.4);C.toast('🫨 הרצפה רועדת! מישהו זז באולם למעלה?');}catch(e){}};
  reg('tk_shake');

  /* ---- מתייוון 2: אובך (טשטוש זמני) אצל הקבוצה השנייה ---- */
  var hzT=0;
  API.sendHaze=function(){var t=myTeam();if(!t)return false;C.pub('ev/r25haze',{t:t,ts:C.nowT()});return true;};
  C.evh.r25haze=function(o){try{var t=myTeam();if(!t||o.t===t)return;var c=cv();if(!c)return;
    c.style.transition='filter .6s';c.style.filter='blur(3px) brightness(1.15)';clearTimeout(hzT);
    hzT=setTimeout(function(){c.style.filter='';setTimeout(function(){c.style.transition='';},700);},5000);
    tn(520,.5,'sine',.03,0);tn(440,.7,'sine',.03,.3);C.toast('🌫️ אובך מעופף בחדר… הכול מטושטש לרגע.');}catch(e){}};
  reg('tk_haze');

  /* ---- מארח 1: גשם כוכבים לכולם ---- */
  var sEl=null,sT=0;
  function stars(){css();if(sEl&&sEl.parentNode)sEl.parentNode.removeChild(sEl);clearTimeout(sT);
    sEl=el('div','position:fixed;left:0;right:0;top:0;height:0;z-index:62;pointer-events:none;overflow:visible',null,document.body);
    for(var i=0;i<14;i++){el('span','position:absolute;top:0;left:'+(4+i*6.8)+'%;font-size:'+(18+(i*7)%14)+'px;animation:r25star '+(2.2+(i%5)*.4)+'s linear '+((i%7)*.25)+'s 1 both',i%3?'⭐':'✨',sEl);}
    for(var k=0;k<6;k++)tn(1040+k*130,.18,'sine',.03,k*.18);
    sT=setTimeout(function(){if(sEl&&sEl.parentNode)sEl.parentNode.removeChild(sEl);},4800);}
  API.sendStars=function(){C.pub('ev/r25stars',{ts:C.nowT()});stars();C.showAnn('⭐ המארח מזמין גשם כוכבים!');return true;};
  C.evh.r25stars=function(){try{stars();C.feedLine({e:'⭐',n:'המארח',m:'גשם כוכבים מעל הטירה',t:''});}catch(e){}};
  reg('host_stars');

  /* ---- מארח 2: מחיאות כפיים לכולם ---- */
  var cT=0,cEl=null;
  function clap(){css();if(cEl&&cEl.parentNode)cEl.parentNode.removeChild(cEl);clearTimeout(cT);
    cEl=el('div','position:fixed;left:50%;bottom:30%;z-index:62;pointer-events:none;font-size:64px;animation:r25clap 2.4s ease-out 1 both;direction:rtl',null,document.body);
    el('span',null,'👏',cEl);
    for(var i=0;i<12;i++)tn(180+(i*37)%90,.05,'square',.03,i*.09+(i%3)*.02);
    cT=setTimeout(function(){if(cEl&&cEl.parentNode)cEl.parentNode.removeChild(cEl);},2700);}
  API.sendClap=function(){C.pub('ev/r25clap',{ts:C.nowT()});clap();C.showAnn('👏 המארח מוחא כפיים לכולם!');return true;};
  C.evh.r25clap=function(){try{clap();C.feedLine({e:'👏',n:'המארח',m:'מחיאות כפיים לכל השחקנים',t:''});}catch(e){}};
  reg('host_clap');

  /* ---- סאונד 1: צלצולי רוח עדינים בכניסה לחדר (לא יותר מפעם ב-40 שניות) ---- */
  var lastRoom='',lastChime=0;
  API.chime=function(){[1568,1318,1760,1175].forEach(function(f,i){tn(f,.5,'sine',.02,i*.16);});return true;};
  /* ---- סאונד 2: טפטוף מים במרתף (צליל קליק) ---- */
  API.drip=function(){tn(1400,.06,'sine',.03,0);tn(900,.12,'sine',.025,.05);return true;};
  setInterval(function(){try{if(document.hidden||isMuted()||!C.me||!C.me.name)return;
    var rm=String((window.curRoom&&window.curRoom.id)||'');
    if(rm&&rm!==lastRoom){lastRoom=rm;var n=Date.now();if(n-lastChime>40000){lastChime=n;API.chime();}}
    if(/base|cellar|dungeon|cave|crypt|vault/i.test(rm)&&Math.random()<.35)API.drip();}catch(e){}},2500);
  reg('snd_chime');reg('snd_drip');

  /* ---- ממשק ---- */
  function renderTk(){try{var card=document.querySelector('#tkm .card');if(!card)return;var box=$('tkRoles24');
    if(!box){box=el('div','margin-top:6px',null,card);box.id='tkRoles24';}
    box.textContent='';var c=tk();var msg=$('tkMsg')||el('div');
    function row(lbl,n,key,fn,say){var b=el('button','',lbl+' ('+n+')',box);b.className='sm';b.style.cssText='display:block;margin:6px 0';b.disabled=n<=0;
      b.addEventListener('click',function(){if(C.tkCool())return;c[key]--;C.saveMe();fn();msg.textContent=say;renderTk();});}
    row('🫨 רעידה קלה',c.r25shake,'r25shake',API.sendShake,'🫨 המסך רועד אצל הקבוצה השנייה.');
    row('🌫️ אובך',c.r25haze,'r25haze',API.sendHaze,'🌫️ אובך נשלח לקבוצה השנייה.');
  }catch(e){console.error('r25 renderTk',e);}}
  var last=0;
  function hcool(msg){if(Date.now()-last<8000){msg.textContent='חכו '+Math.ceil((8000-(Date.now()-last))/1000)+' שניות.';return true;}last=Date.now();return false;}
  function renderHost(){try{var card=document.querySelector('#host .card');if(!card||$('hostRoles24'))return;
    var box=el('div','margin-top:8px;border-top:1px solid #8a7a5a;padding-top:6px',null,card);box.id='hostRoles24';
    var msg=el('div','min-height:18px;font-size:13px');
    function hb(lbl,fn,say){var b=el('button','',lbl,box);b.className='sm';b.style.cssText='display:block;margin:6px 0';
      b.addEventListener('click',function(){if(hcool(msg))return;fn();msg.textContent=say;});}
    hb('⭐ גשם כוכבים',API.sendStars,'⭐ הכוכבים יורדים ✓');
    hb('👏 מחיאות כפיים',API.sendClap,'👏 מחיאות כפיים נשלחו ✓');
    box.appendChild(msg);
  }catch(e){console.error('r25 renderHost',e);}}
  var tkb=$('tkb'),bh=$('bHost');
  if(tkb)tkb.addEventListener('click',function(){if(C.iAmTraitor())setTimeout(renderTk,0);});
  if(bh)bh.addEventListener('click',function(){if(C.isHost())setTimeout(renderHost,0);});
}catch(e){console.error('r25_roles',e);}});
