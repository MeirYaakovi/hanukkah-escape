/* wing_r67_roles (ריצה 67): מתייוון - "מסך ישן" (ev/r67crt, 2 שימושים) ו"עלים נושרים" (ev/r67leaves, 2 שימושים),
   מארח - "שחר" (ev/r67dawn) ו"נחיל גחליליות" (ev/r67fly, יכולת חמישית במקום ביצועים: לא נמצא שיפור ביצועים בטוח דרך C.*; r62 כבר מצמצם את מפות הצללים),
   סאונד: ציקצוק ציקדות רחוק בחוץ ובגג (נדיר, שקט, ללא עלות לפריים, מכבד השתקה).
   כל האפקטים הדרגתיים (בלי הבהוב מעל 3Hz), pointer-events:none, עד 9 שניות. */
addWing('r67_roles',function(C){try{
  C.feat=C.feat||{};C.feats=C.feats||[];
  function reg(k,t){C.feat['roles_r67_'+k]=t||'roles';C.feats.push('r67:roles-'+k);}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function $(i){return document.getElementById(i);}
  function rm(e){if(e&&e.parentNode)e.parentNode.removeChild(e);}
  function myTeam(){return C.me&&C.me.id?C.teamOf(C.me.id):null;}
  function tn(f,d,ty,v,w){try{if(typeof tone==='function')tone(f,d,ty,v,w);}catch(e){}}
  function isMuted(){try{return typeof muted==='function'&&muted();}catch(e){return false;}}
  var API=C.roles67=C.roles67||{};
  function tk(){var m=C.me;m.tk=m.tk||{};if(m.tk.r67crt==null)m.tk.r67crt=2;if(m.tk.r67leaves==null)m.tk.r67leaves=2;return m.tk;}
  var st=null;function css(){if(st)return;st=el('style',null,
    '@keyframes r67fade{0%{opacity:0}18%{opacity:1}82%{opacity:1}100%{opacity:0}}'+
    '@keyframes r67scan{0%{background-position:0 0}100%{background-position:0 24px}}'+
    '@keyframes r67leaf{0%{transform:translate(0,-12vh) rotate(0deg)}50%{transform:translate(6vw,50vh) rotate(180deg)}100%{transform:translate(-4vw,112vh) rotate(360deg)}}'+
    '@keyframes r67dawn{0%{opacity:0}30%{opacity:.85}75%{opacity:.7}100%{opacity:0}}'+
    '@keyframes r67fly{0%{transform:translate(0,0);opacity:0}15%{opacity:.9}50%{transform:translate(5vw,-7vh);opacity:.5}85%{opacity:.9}100%{transform:translate(-4vw,-14vh);opacity:0}}',document.head);}

  /* ---- מתייוון 1: מסך ישן, קווי סריקה כהים, עיגול כהה בשוליים וגוון ירקרק שמתחזק לאט (8 שניות) ---- */
  var cEl=null,cT=0;
  function crt(){try{css();rm(cEl);clearTimeout(cT);
    cEl=el('div','position:fixed;inset:0;z-index:63;pointer-events:none;opacity:0;background:repeating-linear-gradient(0deg,rgba(0,0,0,.34) 0,rgba(0,0,0,.34) 3px,rgba(0,20,0,.05) 3px,rgba(0,20,0,.05) 6px);box-shadow:inset 0 0 140px 30px rgba(0,25,0,.85);animation:r67fade 8s ease-in-out 1 both',null,document.body);
    el('div','position:absolute;inset:0;background:rgba(60,160,60,.13);mix-blend-mode:multiply',null,cEl);
    tn(60,.9,'sine',.02,0);tn(157,.4,'sine',.012,.2);
    cT=setTimeout(function(){rm(cEl);cEl=null;},8300);return true;}catch(e){return false;}}
  API.crt=crt;
  API.sendCrt=function(){var t=myTeam();if(!t)return false;C.pub('ev/r67crt',{t:t,ts:C.nowT()});return true;};
  C.evh.r67crt=function(o){try{var t=myTeam();if(!t||!o||o.t===t)return;if(crt())C.toast('📺 מסך ישן! קווי סריקה על המסך.');}catch(e){}};
  reg('tk_crt');

  /* ---- מתייוון 2: עלים נושרים, 14 עלי שלכת יורדים לאט על המסך ומסתירים חלקית (9 שניות) ---- */
  var lEl=null,lT=0;
  function leaves(){try{css();rm(lEl);clearTimeout(lT);
    lEl=el('div','position:fixed;inset:0;z-index:63;pointer-events:none;overflow:hidden;animation:r67fade 9s linear 1 both',null,document.body);
    for(var i=0;i<14;i++){var d=6+Math.random()*2.5,w=Math.random()*1.2;
      el('div','position:absolute;top:0;left:'+(3+i*7)+'%;font-size:'+(44+Math.random()*40)+'px;line-height:1;opacity:.92;animation:r67leaf '+d+'s ease-in-out '+w+'s 1 both',['🍂','🍁'][i%2],lEl);}
    tn(900,.3,'sine',.008,0);tn(700,.4,'sine',.008,.35);
    lT=setTimeout(function(){rm(lEl);lEl=null;},9400);return true;}catch(e){return false;}}
  API.leaves=leaves;
  API.sendLeaves=function(){var t=myTeam();if(!t)return false;C.pub('ev/r67leaves',{t:t,ts:C.nowT()});return true;};
  C.evh.r67leaves=function(o){try{var t=myTeam();if(!t||!o||o.t===t)return;if(leaves())C.toast('🍂 עלים נושרים על המסך!');}catch(e){}};
  reg('tk_leaves');

  /* ---- מארח 1: שחר, זוהר כתום-ורוד עולה לאט מתחתית המסך אצל כולם + שלושה צלילי פעמונית עולים ---- */
  var dEl=null,dT=0;
  function dawn(){try{css();rm(dEl);clearTimeout(dT);
    dEl=el('div','position:fixed;inset:0;z-index:62;pointer-events:none;opacity:0;background:linear-gradient(0deg,rgba(255,150,60,.55) 0,rgba(255,110,120,.28) 35%,rgba(255,200,120,0) 70%);animation:r67dawn 9s ease-in-out 1 both',null,document.body);
    [392,494,587].forEach(function(f,i){tn(f,.7,'sine',.02,i*1.1+.3);});
    dT=setTimeout(function(){rm(dEl);dEl=null;},9400);return true;}catch(e){return false;}}
  API.dawn=dawn;
  API.sendDawn=function(){C.pub('ev/r67dawn',{ts:C.nowT()});dawn();C.showAnn('🌅 המארח הביא שחר על הטירה!');return true;};
  C.evh.r67dawn=function(){try{dawn();C.feedLine({e:'🌅',n:'המארח',m:'שחר עולה מעל הטירה',t:''});}catch(e){}};
  reg('host_dawn');

  /* ---- מארח 2 (במקום ביצועים): נחיל גחליליות, נקודות זוהרות צהובות מרחפות לאט אצל כולם ---- */
  var fEl=null,fT=0;
  function fly(){try{css();rm(fEl);clearTimeout(fT);
    fEl=el('div','position:fixed;inset:0;z-index:62;pointer-events:none;overflow:hidden',null,document.body);
    for(var i=0;i<16;i++){var s=5+Math.random()*3;
      el('div','position:absolute;left:'+(Math.random()*94)+'%;top:'+(35+Math.random()*55)+'%;width:9px;height:9px;border-radius:50%;background:#f4ff9a;box-shadow:0 0 12px 5px rgba(230,255,110,.7);opacity:0;animation:r67fly '+s+'s ease-in-out '+(Math.random()*2)+'s 1 both',null,fEl);}
    [1200,1500,1800].forEach(function(f,i){tn(f,.25,'sine',.006,i*.8);});
    fT=setTimeout(function(){rm(fEl);fEl=null;},9000);return true;}catch(e){return false;}}
  API.fly=fly;
  API.sendFly=function(){C.pub('ev/r67fly',{ts:C.nowT()});fly();C.showAnn('✨ המארח שחרר נחיל גחליליות!');return true;};
  C.evh.r67fly=function(){try{fly();C.feedLine({e:'✨',n:'המארח',m:'נחיל גחליליות מרחף בטירה',t:''});}catch(e){}};
  reg('host_fly');

  /* ---- סאונד: ציקדות רחוקות, פרץ ציקצוק גבוה ושקט (3 גלים של 14 נקישות מהירות) בגינה, בחוץ ובגג ---- */
  function cicada(){var n=0;for(var g=0;g<3;g++){var s=g*.75+Math.random()*.08;for(var i=0;i<14;i++){tn(4100+Math.random()*250,.025,'square',.0028,s+i*.034);n++;}}return n;}
  API.cicada=function(){cicada();return true;};
  API.ambient=function(r0){r0=String(r0||'');if(/^(g_|garden|yard|out|roof|attic_roof)/.test(r0)&&!/^g_stable/.test(r0)){cicada();return 'cicada';}return '';};
  var on=true;API.setAmbient=function(v){on=!!v;};
  setInterval(function(){try{if(!on||document.hidden||isMuted()||!C.me||!C.me.name)return;
    var r=String((window.curRoom&&window.curRoom.id)||'');if(Math.random()<.18)API.ambient(r);}catch(e){}},17000);
  reg('snd_cicada','snd');

  /* ---- ממשק ---- */
  function renderTk(){try{var card=document.querySelector('#tkm .card');if(!card)return;var box=$('tkRoles67');
    if(!box){box=el('div','margin-top:6px',null,card);box.id='tkRoles67';}
    box.textContent='';var c=tk();var msg=$('tkMsg')||el('div');
    var b=el('button','','📺 מסך ישן ('+c.r67crt+')',box);b.className='sm';b.style.cssText='display:block;margin:6px 0;min-height:48px';b.disabled=c.r67crt<=0;
    b.addEventListener('click',function(){if(C.tkCool())return;c.r67crt--;C.saveMe();API.sendCrt();msg.textContent='📺 מסך ישן נשלח לקבוצה השנייה.';renderTk();});
    var d=el('button','','🍂 עלים נושרים ('+c.r67leaves+')',box);d.className='sm';d.style.cssText='display:block;margin:6px 0;min-height:48px';d.disabled=c.r67leaves<=0;
    d.addEventListener('click',function(){if(C.tkCool())return;c.r67leaves--;C.saveMe();API.sendLeaves();msg.textContent='🍂 עלים נושרים נשלחו לקבוצה השנייה.';renderTk();});
  }catch(e){console.error('r67 renderTk',e);}}
  var last=0;
  function renderHost(){try{var card=document.querySelector('#host .card');if(!card||$('hostRoles67'))return;
    var box=el('div','margin-top:8px;border-top:1px solid #8a7a5a;padding-top:6px',null,card);box.id='hostRoles67';
    var msg=el('div','min-height:18px;font-size:13px');
    function btn(t,fn,m){var b=el('button','',t,box);b.className='sm';b.style.cssText='display:block;margin:6px 0;min-height:48px';
      b.addEventListener('click',function(){if(Date.now()-last<10000){msg.textContent='חכו כמה שניות.';return;}last=Date.now();fn();msg.textContent=m;});}
    btn('🌅 שחר',API.sendDawn,'🌅 השחר עולה ✓');btn('✨ נחיל גחליליות',API.sendFly,'✨ הגחליליות בדרך ✓');
    box.appendChild(msg);
  }catch(e){console.error('r67 renderHost',e);}}
  var tkb=$('tkb'),bh=$('bHost');
  if(tkb)tkb.addEventListener('click',function(){if(C.iAmTraitor())setTimeout(renderTk,0);});
  if(bh)bh.addEventListener('click',function(){if(C.isHost())setTimeout(renderHost,0);});
}catch(e){console.error('r67_roles',e);}});
