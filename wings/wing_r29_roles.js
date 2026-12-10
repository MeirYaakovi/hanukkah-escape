/* wing_r29_roles (ריצה 29): מתייוון: הסטת צבעים, צל חולף. מארח: שלג יורד. סאונד: ציוצי צרצרים בחצר/גן.
   עלות לפריים: אפס (CSS בזמן הפעלה + טיימר איטי). */
addWing('r29_roles',function(C){try{
  C.feat=C.feat||{};C.feats=C.feats||[];
  function reg(k,t){C.feat['roles_r29_'+k]=t||'ui';C.feats.push('r29:roles-'+k);}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function $(i){return document.getElementById(i);}
  function myTeam(){return C.me&&C.me.id?C.teamOf(C.me.id):null;}
  function tn(f,d,ty,v,w){try{if(typeof tone==='function')tone(f,d,ty,v,w);}catch(e){}}
  function isMuted(){try{return typeof muted==='function'&&muted();}catch(e){return false;}}
  var API=C.roles29=C.roles29||{};
  function tk(){var m=C.me||{};m.tk=m.tk||{};if(m.tk.r29hue==null)m.tk.r29hue=2;if(m.tk.r29shadow==null)m.tk.r29shadow=2;return m.tk;}
  var st=null;function css(){if(st)return;st=el('style',null,'@keyframes r29shd{0%{transform:translateX(-110%)}100%{transform:translateX(110%)}}@keyframes r29snow{0%{transform:translate(0,-30px) rotate(0);opacity:0}15%{opacity:.95}100%{transform:translate(30px,105vh) rotate(200deg);opacity:.3}}',document.head);}
  function cv(){return document.querySelector('canvas');}

  /* ---- מתייוון 1: הסטת צבעים קצרה אצל הקבוצה השנייה ---- */
  var huT=0;
  API.sendHue=function(){var t=myTeam();if(!t)return false;C.pub('ev/r29hue',{t:t,ts:C.nowT()});return true;};
  C.evh.r29hue=function(o){try{var t=myTeam();if(!t||o.t===t)return;var c=cv();if(!c)return;
    c.style.transition='filter .5s';c.style.filter='hue-rotate(150deg) saturate(1.3)';clearTimeout(huT);
    huT=setTimeout(function(){c.style.filter='';setTimeout(function(){c.style.transition='';},600);},4500);
    tn(330,.4,'triangle',.03,0);tn(494,.4,'triangle',.03,.2);tn(262,.6,'triangle',.03,.4);C.toast('🎨 הצבעים התבלבלו לרגע… מה קרה לטירה?');}catch(e){}};
  reg('tk_hue');

  /* ---- מתייוון 2: צל כהה חולף על המסך של הקבוצה השנייה ---- */
  var shT=0,shEl=null;
  API.sendShadow=function(){var t=myTeam();if(!t)return false;C.pub('ev/r29shadow',{t:t,ts:C.nowT()});return true;};
  C.evh.r29shadow=function(o){try{var t=myTeam();if(!t||o.t===t)return;css();if(shEl&&shEl.parentNode)shEl.parentNode.removeChild(shEl);clearTimeout(shT);
    shEl=el('div','position:fixed;top:0;bottom:0;left:0;width:100%;z-index:61;pointer-events:none;background:linear-gradient(90deg,transparent,rgba(0,0,0,.72) 40%,rgba(0,0,0,.72) 60%,transparent);animation:r29shd 3.2s ease-in-out 1 both',null,document.body);
    tn(110,1.4,'sine',.05,0);tn(98,1.4,'sine',.04,.5);C.toast('👤 משהו עבר מאחוריכם…');
    shT=setTimeout(function(){if(shEl&&shEl.parentNode)shEl.parentNode.removeChild(shEl);},3500);}catch(e){}};
  reg('tk_shadow');

  /* ---- מארח: שלג יורד לכולם ---- */
  var sEl=null,sT=0;
  function snow(){css();if(sEl&&sEl.parentNode)sEl.parentNode.removeChild(sEl);clearTimeout(sT);
    sEl=el('div','position:fixed;left:0;right:0;top:0;height:0;z-index:62;pointer-events:none;overflow:visible',null,document.body);
    for(var i=0;i<18;i++){el('span','position:absolute;top:0;left:'+(2+i*5.4)+'%;font-size:'+(14+(i*5)%14)+'px;color:#fff;text-shadow:0 0 4px #8cf;animation:r29snow '+(3+(i%5)*.5)+'s linear '+((i%8)*.3)+'s 1 both',i%4?'❄':'❅',sEl);}
    [1318,1568,1760,2093,1760,1568].forEach(function(f,k){tn(f,.25,'sine',.025,k*.2);});
    sT=setTimeout(function(){if(sEl&&sEl.parentNode)sEl.parentNode.removeChild(sEl);},6200);}
  API.sendSnow=function(){C.pub('ev/r29snow',{ts:C.nowT()});snow();C.showAnn('❄️ המארח מוריד שלג על הטירה!');return true;};
  C.evh.r29snow=function(){try{snow();C.feedLine({e:'❄️',n:'המארח',m:'שלג יורד על הטירה',t:''});}catch(e){}};
  reg('host_snow');

  /* ---- סאונד: צרצרים בחדרי חוץ/גן (טיימר איטי, רק כשרלוונטי) ---- */
  API.crickets=function(){for(var i=0;i<3;i++)tn(4200,.04,'square',.008,i*.09);return true;};
  setInterval(function(){try{if(document.hidden||isMuted()||!C.me||!C.me.name)return;
    var rm=String((window.curRoom&&window.curRoom.id)||'');
    if(/garden|yard|court|park|outside|orchard|terrace|roof/i.test(rm)&&Math.random()<.5)API.crickets();}catch(e){}},3000);
  reg('snd_crickets');

  /* ---- ממשק ---- */
  function renderTk(){try{var card=document.querySelector('#tkm .card');if(!card)return;var box=$('tkRoles26');
    if(!box){box=el('div','margin-top:6px',null,card);box.id='tkRoles26';}
    box.textContent='';var c=tk();var msg=$('tkMsg')||el('div');
    function row(lbl,n,key,fn,say){var b=el('button','',lbl+' ('+n+')',box);b.className='sm';b.style.cssText='display:block;margin:6px 0';b.disabled=n<=0;
      b.addEventListener('click',function(){if(C.tkCool())return;c[key]--;C.saveMe();fn();msg.textContent=say;renderTk();});}
    row('🎨 הסטת צבעים',c.r29hue,'r29hue',API.sendHue,'🎨 הצבעים התהפכו אצל הקבוצה השנייה.');
    row('👤 צל חולף',c.r29shadow,'r29shadow',API.sendShadow,'👤 צל עבר אצל הקבוצה השנייה.');
  }catch(e){console.error('r29 renderTk',e);}}
  var last=0;
  function hcool(msg){if(Date.now()-last<8000){msg.textContent='חכו '+Math.ceil((8000-(Date.now()-last))/1000)+' שניות.';return true;}last=Date.now();return false;}
  function renderHost(){try{var card=document.querySelector('#host .card');if(!card||$('hostRoles26'))return;
    var box=el('div','margin-top:8px;border-top:1px solid #8a7a5a;padding-top:6px',null,card);box.id='hostRoles26';
    var msg=el('div','min-height:18px;font-size:13px');
    var b=el('button','','❄️ שלג על הטירה',box);b.className='sm';b.style.cssText='display:block;margin:6px 0';
    b.addEventListener('click',function(){if(hcool(msg))return;API.sendSnow();msg.textContent='❄️ השלג יורד ✓';});
    box.appendChild(msg);
  }catch(e){console.error('r29 renderHost',e);}}
  var tkb=$('tkb'),bh=$('bHost');
  if(tkb)tkb.addEventListener('click',function(){if(C.iAmTraitor())setTimeout(renderTk,0);});
  if(bh)bh.addEventListener('click',function(){if(C.isHost())setTimeout(renderHost,0);});
}catch(e){console.error('r29_roles',e);}});
