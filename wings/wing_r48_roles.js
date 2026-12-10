/* wing_r48_roles: מתייוון: סערת ברקים + הצפת מים על המסך של הקבוצה השנייה (2 שימושים כל אחד). מארח: מטר פרחים.
   סאונד: ציוץ ציפורים בחוץ, פצפוץ אח בחדרי מגורים. עלות לפריים: אפס (CSS בזמן הפעלה + טיימר איטי). */
addWing('r48_roles',function(C){try{
  C.feat=C.feat||{};C.feats=C.feats||[];
  function reg(k,t){C.feat['roles_r48_'+k]=t||'ui';C.feats.push('r48:roles-'+k);}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function $(i){return document.getElementById(i);}
  function myTeam(){return C.me&&C.me.id?C.teamOf(C.me.id):null;}
  function tn(f,d,ty,v,w){try{if(typeof tone==='function')tone(f,d,ty,v,w);}catch(e){}}
  function isMuted(){try{return typeof muted==='function'&&muted();}catch(e){return false;}}
  var API=C.roles48=C.roles48||{};
  function tk(){var m=C.me;m.tk=m.tk||{};if(m.tk.r48storm==null)m.tk.r48storm=2;if(m.tk.r48flood==null)m.tk.r48flood=2;return m.tk;}
  var st=null;function css(){if(st)return;st=el('style',null,'@keyframes r48fl{0%,100%{opacity:0}8%{opacity:.55}14%{opacity:.1}20%{opacity:.4}30%{opacity:0}}@keyframes r48bolt{0%{opacity:0;transform:scaleY(.3)}10%{opacity:1;transform:scaleY(1)}35%{opacity:0}100%{opacity:0}}@keyframes r48fld{0%{transform:translateY(100%);opacity:0}25%{opacity:1}50%{transform:translateY(0)}80%{transform:translateY(0);opacity:1}100%{transform:translateY(100%);opacity:0}}@keyframes r48fsh{0%{opacity:0;transform:translateX(-20px)}30%{opacity:1}70%{opacity:1;transform:translateX(40px)}100%{opacity:0;transform:translateX(60px)}}@keyframes r48bl{0%{transform:translateY(0) rotate(0);opacity:0}12%{opacity:1}50%{transform:translateY(55vh) translateX(4vw) rotate(180deg)}100%{transform:translateY(112vh) translateX(-3vw) rotate(360deg);opacity:0}}',document.head);}
  function rm(e){if(e&&e.parentNode)e.parentNode.removeChild(e);}

  /* ---- מתייוון 1: סערת ברקים (7 שניות, הבהובים איטיים ועדינים) ---- */
  var bEl=null,bT=0;
  function storm(){css();rm(bEl);clearTimeout(bT);
    bEl=el('div','position:fixed;inset:0;z-index:61;pointer-events:none;overflow:hidden;background:rgba(10,14,40,.28)',null,document.body);
    for(var i=0;i<3;i++){el('div','position:absolute;inset:0;background:#dfe9ff;opacity:0;animation:r48fl 1.6s linear '+(.6+i*2.2)+'s 1 both',null,bEl);
      el('span','position:absolute;top:0;left:'+(18+i*28)+'%;font-size:'+(120+i*30)+'px;line-height:1;transform-origin:top;opacity:0;animation:r48bolt 1.6s linear '+(.6+i*2.2)+'s 1 both','⚡',bEl);
      tn(70,.9,'sawtooth',.012,.7+i*2.2);tn(48,1.1,'sine',.02,.8+i*2.2);}
    bT=setTimeout(function(){rm(bEl);bEl=null;},7200);}
  API.sendStorm=function(){var t=myTeam();if(!t)return false;C.pub('ev/r48storm',{t:t,ts:C.nowT()});return true;};
  C.evh.r48storm=function(o){try{var t=myTeam();if(!t||o.t===t)return;storm();C.toast('⛈️ סערת ברקים מתחת לטירה!');}catch(e){}};
  API.storm=storm;reg('tk_storm');

  /* ---- מתייוון 2: הצפה - מים עולים מהתחתית עם דגים (6 שניות) ---- */
  var wEl=null,wT=0;
  function flood(){css();rm(wEl);clearTimeout(wT);
    wEl=el('div','position:fixed;inset:0;z-index:61;pointer-events:none;overflow:hidden',null,document.body);
    el('div','position:absolute;left:0;right:0;bottom:0;height:70vh;background:linear-gradient(rgba(60,150,230,.38),rgba(20,70,160,.55));animation:r48fld 6s ease-in-out 1 both',null,wEl);
    ['🐟','🐠','🫧'].forEach(function(f,i){el('span','position:absolute;bottom:'+(8+i*14)+'vh;left:'+(12+i*30)+'%;font-size:'+(34+i*6)+'px;opacity:0;animation:r48fsh 6s ease-in-out '+(i*.4)+'s 1 both',f,wEl);});
    [330,300,270,300].forEach(function(f,i){tn(f,.25,'sine',.012,i*.4);});
    wT=setTimeout(function(){rm(wEl);wEl=null;},6600);}
  API.sendFlood=function(){var t=myTeam();if(!t)return false;C.pub('ev/r48flood',{t:t,ts:C.nowT()});return true;};
  C.evh.r48flood=function(o){try{var t=myTeam();if(!t||o.t===t)return;flood();C.toast('🌊 הצפה! המים עולים בטירה!');}catch(e){}};
  API.flood=flood;reg('tk_flood');

  /* ---- מארח: מטר פרחים, פרחים נופלים ומתנדנדים + צלצולים עדינים ---- */
  var cEl=null,cT=0;
  function bloom(){css();rm(cEl);clearTimeout(cT);
    cEl=el('div','position:fixed;inset:0;z-index:62;pointer-events:none;overflow:hidden',null,document.body);
    var fl=['🌸','🌼','🌷','🌺','💐'];
    for(var i=0;i<14;i++)el('span','position:absolute;top:-8vh;left:'+(3+i*7)+'%;font-size:'+(24+(i%3)*9)+'px;opacity:0;animation:r48bl '+(3.6+(i%4)*.4)+'s ease-in '+((i%7)*.45)+'s 1 both',fl[i%5],cEl);
    [660,784,988,784,1047].forEach(function(f,i){tn(f,.3,'sine',.01,i*.4);});
    cT=setTimeout(function(){rm(cEl);cEl=null;},6000);}
  API.sendBloom=function(){C.pub('ev/r48bloom',{ts:C.nowT()});bloom();C.showAnn('🌸 המארח מזמין מטר פרחים על הטירה!');return true;};
  C.evh.r48bloom=function(){try{bloom();C.feedLine({e:'🌸',n:'המארח',m:'מטר פרחים יורד על הטירה!',t:''});}catch(e){}};
  API.bloom=bloom;reg('host_bloom');

  /* ---- סאונד 1: ציוץ ציפורים בחוץ ---- */
  API.birds=function(){[[0,2600],[.15,3100],[.3,2800],[.9,3400],[1.05,2900],[1.2,3300],[1.35,3000]].forEach(function(a){tn(a[1],.06,'sine',.006,a[0]);tn(a[1]*1.25,.04,'sine',.004,a[0]+.06);});return true;};
  /* ---- סאונד 2: פצפוץ אח ---- */
  API.crackle=function(){for(var i=0;i<9;i++)tn(120+Math.random()*500,.02,'square',.005+Math.random()*.004,i*.17+Math.random()*.1);tn(70,.5,'sawtooth',.004,0);return true;};
  var on=true;API.setAmbient=function(v){on=!!v;};
  setInterval(function(){try{if(!on||document.hidden||isMuted()||!C.me||!C.me.name)return;
    var rm_=String((window.curRoom&&window.curRoom.id)||'');
    if(/^(g_|garden|yard|pool|roof)/.test(rm_)&&Math.random()<.3)API.birds();
    else if(/(kitchen|dining|lounge|library|study|living|hearth|hall)/.test(rm_)&&Math.random()<.3)API.crackle();}catch(e){}},17000);
  reg('snd_birds','snd');reg('snd_crackle','snd');

  /* ---- ממשק ---- */
  function renderTk(){try{var card=document.querySelector('#tkm .card');if(!card)return;var box=$('tkRoles48');
    if(!box){box=el('div','margin-top:6px',null,card);box.id='tkRoles48';}
    box.textContent='';var c=tk();var msg=$('tkMsg')||el('div');
    var b=el('button','','⛈️ סערת ברקים ('+c.r48storm+')',box);b.className='sm';b.style.cssText='display:block;margin:6px 0';b.disabled=c.r48storm<=0;
    b.addEventListener('click',function(){if(C.tkCool())return;c.r48storm--;C.saveMe();API.sendStorm();msg.textContent='⛈️ סערת ברקים נשלחה לקבוצה השנייה.';renderTk();});
    var w=el('button','','🌊 הצפה ('+c.r48flood+')',box);w.className='sm';w.style.cssText='display:block;margin:6px 0';w.disabled=c.r48flood<=0;
    w.addEventListener('click',function(){if(C.tkCool())return;c.r48flood--;C.saveMe();API.sendFlood();msg.textContent='🌊 הצפה נשלחה לקבוצה השנייה.';renderTk();});
  }catch(e){console.error('r48 renderTk',e);}}
  var last=0;
  function hcool(msg){if(Date.now()-last<8000){msg.textContent='חכו '+Math.ceil((8000-(Date.now()-last))/1000)+' שניות.';return true;}last=Date.now();return false;}
  function renderHost(){try{var card=document.querySelector('#host .card');if(!card||$('hostRoles48'))return;
    var box=el('div','margin-top:8px;border-top:1px solid #8a7a5a;padding-top:6px',null,card);box.id='hostRoles48';
    var msg=el('div','min-height:18px;font-size:13px');
    var b=el('button','','🌸 מטר פרחים',box);b.className='sm';b.style.cssText='display:block;margin:6px 0';
    b.addEventListener('click',function(){if(hcool(msg))return;API.sendBloom();msg.textContent='🌸 הפרחים יורדים ✓';});
    box.appendChild(msg);
  }catch(e){console.error('r48 renderHost',e);}}
  var tkb=$('tkb'),bh=$('bHost');
  if(tkb)tkb.addEventListener('click',function(){if(C.iAmTraitor())setTimeout(renderTk,0);});
  if(bh)bh.addEventListener('click',function(){if(C.isHost())setTimeout(renderHost,0);});
}catch(e){console.error('r48_roles',e);}});
