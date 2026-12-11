/* wing_r61_roles (ריצה 61): מתייוון - "גיר על לוח" (ev/r61chalk) ו"אזעקת שווא" (ev/r61alarm), 2 שימושים לכל אחד;
   מארח - "גל זהב" (ev/r61wave) ו"רגע של שקט" (ev/r61hush); סאונד: פעמוני רוח בגן ותקתוק שעון בעליית הגג;
   ביצועים: כשהלשונית ברקע כל אנימציות ה-CSS של התוספות מושהות (class על html). עלות לפריים: אפס. */
addWing('r61_roles',function(C){try{
  C.feat=C.feat||{};C.feats=C.feats||[];
  function reg(k,t){C.feat['roles_r61_'+k]=t||'roles';C.feats.push('r61:roles-'+k);}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function $(i){return document.getElementById(i);}
  function rm(e){if(e&&e.parentNode)e.parentNode.removeChild(e);}
  function myTeam(){return C.me&&C.me.id?C.teamOf(C.me.id):null;}
  function tn(f,d,ty,v,w){try{if(typeof tone==='function')tone(f,d,ty,v,w);}catch(e){}}
  function isMuted(){try{return typeof muted==='function'&&muted();}catch(e){return false;}}
  var API=C.roles61=C.roles61||{};
  function tk(){var m=C.me;m.tk=m.tk||{};if(m.tk.r61chalk==null)m.tk.r61chalk=2;if(m.tk.r61alarm==null)m.tk.r61alarm=2;return m.tk;}
  var st=null;function css(){if(st)return;st=el('style',null,'@keyframes r61ch{0%{opacity:0}8%{opacity:1}80%{opacity:1}100%{opacity:0}}@keyframes r61al{0%,100%{box-shadow:inset 0 0 0 rgba(255,0,0,0)}50%{box-shadow:inset 0 0 90px 24px rgba(255,20,20,.75)}}@keyframes r61wv{0%{transform:translateX(-120%)}100%{transform:translateX(120%)}}@keyframes r61hu{0%{opacity:0}15%{opacity:1}85%{opacity:1}100%{opacity:0}}html.r61hid .r61a,html.r61hid .r61a *{animation-play-state:paused!important}',document.head);}

  /* ---- מתייוון 1: גיר על לוח - שרבוטי גיר לבנים ויללת צליל חד אצל הקבוצה השנייה (5 שניות) ---- */
  var cEl=null,cT=0;
  function chalk(){try{css();rm(cEl);clearTimeout(cT);var s='';
    for(var i=0;i<7;i++){var x=Math.random()*90+5,y=Math.random()*80+10,d='M'+x.toFixed(1)+' '+y.toFixed(1);
      for(var k=0;k<5;k++){x+=(Math.random()-.5)*28;y+=(Math.random()-.5)*20;d+=' L'+x.toFixed(1)+' '+y.toFixed(1);}
      s+='<path d="'+d+'" fill="none" stroke="rgba(255,255,255,.8)" stroke-width="'+(.5+Math.random()*.6).toFixed(2)+'" stroke-linecap="round"/>';}
    cEl=el('div','position:fixed;inset:0;z-index:63;pointer-events:none;animation:r61ch 5s ease-out 1 both',null,document.body);cEl.className='r61a';
    cEl.innerHTML='<svg viewBox="0 0 100 100" preserveAspectRatio="none" style="width:100%;height:100%">'+s+'</svg>';
    for(var j=0;j<6;j++)tn(2600+Math.random()*900,.18,'sawtooth',.008,j*.22);
    cT=setTimeout(function(){rm(cEl);cEl=null;},5200);return true;}catch(e){return false;}}
  API.chalk=chalk;
  API.sendChalk=function(){var t=myTeam();if(!t)return false;C.pub('ev/r61chalk',{t:t,ts:C.nowT()});return true;};
  C.evh.r61chalk=function(o){try{var t=myTeam();if(!t||!o||o.t===t)return;if(chalk())C.toast('🖍️ מישהו מגרד בגיר על הלוח!');}catch(e){}};
  reg('tk_chalk');

  /* ---- מתייוון 2: אזעקת שווא - מסגרת אדומה מהבהבת וצפצופי אזעקה (6 שניות) ---- */
  var aEl=null,aT=0;
  function alarm(){try{css();rm(aEl);clearTimeout(aT);
    aEl=el('div','position:fixed;inset:0;z-index:63;pointer-events:none;animation:r61al .8s ease-in-out 8 both',null,document.body);aEl.className='r61a';
    for(var i=0;i<8;i++){tn(880,.18,'square',.012,i*.75);tn(660,.18,'square',.012,i*.75+.3);}
    aT=setTimeout(function(){rm(aEl);aEl=null;},6200);return true;}catch(e){return false;}}
  API.alarm=alarm;
  API.sendAlarm=function(){var t=myTeam();if(!t)return false;C.pub('ev/r61alarm',{t:t,ts:C.nowT()});return true;};
  C.evh.r61alarm=function(o){try{var t=myTeam();if(!t||!o||o.t===t)return;if(alarm())C.toast('🚨 אזעקה! (אזעקת שווא...)');}catch(e){}};
  reg('tk_alarm');

  /* ---- מארח 1: גל זהב - פס זוהר זהוב סורק את המסך אצל כולם + צלילי פעמון עולים ---- */
  var wEl=null,wT=0;
  function wave(){try{css();rm(wEl);clearTimeout(wT);
    wEl=el('div','position:fixed;inset:0;z-index:62;pointer-events:none;overflow:hidden',null,document.body);wEl.className='r61a';
    el('div','position:absolute;top:0;bottom:0;left:0;width:45%;background:linear-gradient(90deg,transparent,rgba(255,200,90,.55),rgba(255,240,180,.8),rgba(255,200,90,.55),transparent);animation:r61wv 3.2s ease-in-out 2 both',null,wEl);
    for(var i=0;i<8;i++)tn(392*Math.pow(2,[0,2,4,7,9,12,14,16][i]/12),.5,'triangle',.02,i*.3);
    wT=setTimeout(function(){rm(wEl);wEl=null;},6800);return true;}catch(e){return false;}}
  API.wave=wave;
  API.sendWave=function(){C.pub('ev/r61wave',{ts:C.nowT()});wave();C.showAnn('✨ המארח שולח גל זהב על הטירה!');return true;};
  C.evh.r61wave=function(){try{wave();C.feedLine({e:'✨',n:'המארח',m:'גל זהב עבר בטירה',t:''});}catch(e){}};
  reg('host_wave');

  /* ---- מארח 2: רגע של שקט - מסך כחול רך, כתובת "שששש..." ונשימה איטית של צליל, אצל כולם (6 שניות) ---- */
  var hEl=null,hT=0;
  function hush(){try{css();rm(hEl);clearTimeout(hT);
    hEl=el('div','position:fixed;inset:0;z-index:62;pointer-events:none;background:radial-gradient(circle,rgba(20,40,90,.05),rgba(10,20,60,.55));display:flex;align-items:center;justify-content:center;animation:r61hu 6s ease-in-out 1 both',null,document.body);hEl.className='r61a';
    el('div','color:#cfe0ff;font-size:clamp(24px,8vw,44px);text-shadow:0 0 14px #5a8aff;direction:rtl;text-align:center;padding:0 16px','🤫 רגע של שקט...',hEl);
    tn(196,2.4,'sine',.02,0);tn(294,2.4,'sine',.014,.4);tn(392,2,'sine',.01,.8);
    hT=setTimeout(function(){rm(hEl);hEl=null;},6300);return true;}catch(e){return false;}}
  API.hush=hush;
  API.sendHush=function(){C.pub('ev/r61hush',{ts:C.nowT()});hush();C.showAnn('🤫 המארח מבקש רגע של שקט בטירה');return true;};
  C.evh.r61hush=function(){try{hush();C.feedLine({e:'🤫',n:'המארח',m:'רגע של שקט...',t:''});}catch(e){}};
  reg('host_hush');

  /* ---- סאונד 1: פעמוני רוח בגן ---- */
  API.chimes=function(){var n=[1568,1319,1175,988,880];for(var i=0;i<5;i++)tn(n[Math.floor(Math.random()*5)],.9,'sine',.005,i*.35+Math.random()*.2);return true;};
  /* ---- סאונד 2: תקתוק שעון קיר בעליית הגג ---- */
  API.tick=function(){for(var i=0;i<6;i++){tn(i%2?900:1100,.03,'square',.005,i*.5);}tn(130,.25,'sine',.01,3.1);return true;};
  var on=true;API.setAmbient=function(v){on=!!v;};
  setInterval(function(){try{if(!on||document.hidden||isMuted()||!C.me||!C.me.name)return;
    var r=String((window.curRoom&&window.curRoom.id)||'');
    if(/^g_/.test(r)){if(Math.random()<.2)API.chimes();}
    else if(/^attic/.test(r)){if(Math.random()<.2)API.tick();}}catch(e){}},17000);
  reg('snd_chimes','snd');reg('snd_tick','snd');

  /* ---- ביצועים: כשהלשונית ברקע, אנימציות ה-CSS של התוספות (class r61a) מושהות ואין עבודת ציור מיותרת ---- */
  function onVis(){try{document.documentElement.classList.toggle('r61hid',!!document.hidden);return true;}catch(e){return false;}}
  document.addEventListener('visibilitychange',onVis);API.visAnim=onVis;
  reg('fix_anim_pause','fix');

  /* ---- ממשק ---- */
  function renderTk(){try{var card=document.querySelector('#tkm .card');if(!card)return;var box=$('tkRoles61');
    if(!box){box=el('div','margin-top:6px',null,card);box.id='tkRoles61';}
    box.textContent='';var c=tk();var msg=$('tkMsg')||el('div');
    function mk(key,label,fn,sent){var b=el('button','',label+' ('+c[key]+')',box);b.className='sm';b.style.cssText='display:block;margin:6px 0;min-height:48px;max-width:100%';b.disabled=c[key]<=0;
      b.addEventListener('click',function(){if(C.tkCool())return;c[key]--;C.saveMe();fn();msg.textContent=sent;renderTk();});}
    mk('r61chalk','🖍️ גיר על לוח',API.sendChalk,'🖍️ הגיר נשלח לקבוצה השנייה.');
    mk('r61alarm','🚨 אזעקת שווא',API.sendAlarm,'🚨 האזעקה נשלחה לקבוצה השנייה.');
  }catch(e){console.error('r61 renderTk',e);}}
  var last=0;
  function renderHost(){try{var card=document.querySelector('#host .card');if(!card||$('hostRoles61'))return;
    var box=el('div','margin-top:8px;border-top:1px solid #8a7a5a;padding-top:6px',null,card);box.id='hostRoles61';
    var msg=el('div','min-height:18px;font-size:13px');
    function mk(label,fn,sent){var b=el('button','',label,box);b.className='sm';b.style.cssText='display:block;margin:6px 0;min-height:48px;max-width:100%';
      b.addEventListener('click',function(){if(Date.now()-last<10000){msg.textContent='חכו כמה שניות.';return;}last=Date.now();fn();msg.textContent=sent;});}
    mk('✨ גל זהב',API.sendWave,'✨ הגל נשלח ✓');
    mk('🤫 רגע של שקט',API.sendHush,'🤫 השקט נשלח ✓');
    box.appendChild(msg);
  }catch(e){console.error('r61 renderHost',e);}}
  var tkb=$('tkb'),bh=$('bHost');
  if(tkb)tkb.addEventListener('click',function(){if(C.iAmTraitor())setTimeout(renderTk,0);});
  if(bh)bh.addEventListener('click',function(){if(C.isHost())setTimeout(renderHost,0);});
}catch(e){console.error('r61_roles',e);}});
