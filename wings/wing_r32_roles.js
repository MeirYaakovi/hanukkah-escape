/* wing_r32_roles: מתייוון: ערפל על המסך של הקבוצה השנייה. מארח: גשם כוכבים. סאונד: טפטוף במרתף, חריקות רצפה בקומה 2.
   עלות לפריים: אפס (CSS בזמן הפעלה + טיימר איטי). */
addWing('r32_roles',function(C){try{
  C.feat=C.feat||{};C.feats=C.feats||[];
  function reg(k,t){C.feat['roles_r32_'+k]=t||'ui';C.feats.push('r32:roles-'+k);}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function $(i){return document.getElementById(i);}
  function myTeam(){return C.me&&C.me.id?C.teamOf(C.me.id):null;}
  function tn(f,d,ty,v,w){try{if(typeof tone==='function')tone(f,d,ty,v,w);}catch(e){}}
  function isMuted(){try{return typeof muted==='function'&&muted();}catch(e){return false;}}
  var API=C.roles32=C.roles32||{};
  function tk(){var m=C.me;m.tk=m.tk||{};if(m.tk.r32fog==null)m.tk.r32fog=2;return m.tk;}
  var st=null;function css(){if(st)return;st=el('style',null,'@keyframes r32fog{0%{opacity:0}20%{opacity:.75}85%{opacity:.7}100%{opacity:0}}@keyframes r32star{0%{transform:translateY(-12vh);opacity:0}15%{opacity:1}100%{transform:translateY(112vh);opacity:0}}',document.head);}

  /* ---- מתייוון: ערפל סמיך על המסך של הקבוצה השנייה (7 שניות, לא חוסם לחיצות) ---- */
  var fEl=null,fT=0;
  function fog(){css();if(fEl&&fEl.parentNode)fEl.parentNode.removeChild(fEl);clearTimeout(fT);
    fEl=el('div','position:fixed;inset:0;z-index:61;pointer-events:none;background:radial-gradient(ellipse at 50% 50%,rgba(210,215,225,.15) 10%,rgba(190,195,208,.7) 70%,rgba(170,176,190,.85) 100%);animation:r32fog 7s ease-in-out 1 both',null,document.body);
    tn(180,.5,'sine',.03,0);tn(150,.6,'sine',.03,.4);tn(120,.7,'sine',.025,.9);
    fT=setTimeout(function(){if(fEl&&fEl.parentNode)fEl.parentNode.removeChild(fEl);},7200);}
  API.sendFog=function(){var t=myTeam();if(!t)return false;C.pub('ev/r32fog',{t:t,ts:C.nowT()});return true;};
  C.evh.r32fog=function(o){try{var t=myTeam();if(!t||o.t===t)return;fog();C.toast('🌫️ ערפל יורד על הטירה! הכול מטושטש.');}catch(e){}};
  reg('tk_fog');

  /* ---- מארח: גשם כוכבים לכולם ---- */
  var sEl=null,sT=0;
  function stars(){css();if(sEl&&sEl.parentNode)sEl.parentNode.removeChild(sEl);clearTimeout(sT);
    sEl=el('div','position:fixed;inset:0;z-index:62;pointer-events:none;overflow:hidden',null,document.body);
    for(var i=0;i<10;i++){var s=el('span','position:absolute;top:0;left:'+(5+i*9.5)+'%;font-size:'+(18+(i%3)*8)+'px;opacity:0;animation:r32star '+(3+(i%4)*.6)+'s linear '+(i*.35)+'s 1 both','✨',sEl);}
    [1318,1046,1175,1568,1397,1760].forEach(function(f,i){tn(f,.18,'sine',.025,i*.25);});
    sT=setTimeout(function(){if(sEl&&sEl.parentNode)sEl.parentNode.removeChild(sEl);},7000);}
  API.sendStars=function(){C.pub('ev/r32stars',{ts:C.nowT()});stars();C.showAnn('✨ המארח מזמין גשם כוכבים על הטירה!');return true;};
  C.evh.r32stars=function(){try{stars();C.feedLine({e:'✨',n:'המארח',m:'גשם כוכבים, מבקשים משאלה',t:''});}catch(e){}};
  reg('host_stars');

  /* ---- סאונד 1: טפטוף והד במרתף ---- */
  API.drip=function(){tn(1500,.05,'sine',.03,0);tn(1000,.08,'sine',.02,.04);tn(1500,.04,'sine',.01,.35);tn(1000,.06,'sine',.008,.39);tn(1500,.03,'sine',.005,.65);return true;};
  /* ---- סאונד 2: חריקת רצפת עץ בקומה 2 ---- */
  API.creak=function(){var f=140;for(var i=0;i<6;i++)tn(f+i*22+(i%2)*14,.07,'sawtooth',.012,i*.06);return true;};
  setInterval(function(){try{if(document.hidden||isMuted()||!C.me||!C.me.name)return;
    var rm=String((window.curRoom&&window.curRoom.id)||'');
    if(/^b_/.test(rm)&&Math.random()<.45)API.drip();
    else if(/^f2_/.test(rm)&&Math.random()<.3)API.creak();}catch(e){}},3500);
  reg('snd_drip');reg('snd_creak');

  /* ---- ממשק ---- */
  function renderTk(){try{var card=document.querySelector('#tkm .card');if(!card)return;var box=$('tkRoles32');
    if(!box){box=el('div','margin-top:6px',null,card);box.id='tkRoles32';}
    box.textContent='';var c=tk();var msg=$('tkMsg')||el('div');
    var b=el('button','','🌫️ ערפל ('+c.r32fog+')',box);b.className='sm';b.style.cssText='display:block;margin:6px 0';b.disabled=c.r32fog<=0;
    b.addEventListener('click',function(){if(C.tkCool())return;c.r32fog--;C.saveMe();API.sendFog();msg.textContent='🌫️ ערפל נשלח לקבוצה השנייה.';renderTk();});
  }catch(e){console.error('r32 renderTk',e);}}
  var last=0;
  function hcool(msg){if(Date.now()-last<8000){msg.textContent='חכו '+Math.ceil((8000-(Date.now()-last))/1000)+' שניות.';return true;}last=Date.now();return false;}
  function renderHost(){try{var card=document.querySelector('#host .card');if(!card||$('hostRoles32'))return;
    var box=el('div','margin-top:8px;border-top:1px solid #8a7a5a;padding-top:6px',null,card);box.id='hostRoles32';
    var msg=el('div','min-height:18px;font-size:13px');
    var b=el('button','','✨ גשם כוכבים',box);b.className='sm';b.style.cssText='display:block;margin:6px 0';
    b.addEventListener('click',function(){if(hcool(msg))return;API.sendStars();msg.textContent='✨ הכוכבים יורדים ✓';});
    box.appendChild(msg);
  }catch(e){console.error('r32 renderHost',e);}}
  var tkb=$('tkb'),bh=$('bHost');
  if(tkb)tkb.addEventListener('click',function(){if(C.iAmTraitor())setTimeout(renderTk,0);});
  if(bh)bh.addEventListener('click',function(){if(C.isHost())setTimeout(renderHost,0);});
}catch(e){console.error('r32_roles',e);}});
