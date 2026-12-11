/* wing_r52_roles: מתייוון: סופת שלכת + שלג טלוויזיה. מארח: אורורה. סאונד: תוף רחוק (מרתף וגג), נבל (היכלים).
   ביצועים: אם הפריימים איטיים באופן מתמשך (ממוצע מעל 40ms על 90 פריימים) יורדים פעם אחת ליחס פיקסלים 1 (לא מתחת). עלות לפריים: חיבור בודד. */
addWing('r52_roles',function(C){try{
  C.feat=C.feat||{};C.feats=C.feats||[];
  function reg(k,t){C.feat['roles_r52_'+k]=t||'ui';C.feats.push('r52:roles-'+k);}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function $(i){return document.getElementById(i);}
  function myTeam(){return C.me&&C.me.id?C.teamOf(C.me.id):null;}
  function tn(f,d,ty,v,w){try{if(typeof tone==='function')tone(f,d,ty,v,w);}catch(e){}}
  function isMuted(){try{return typeof muted==='function'&&muted();}catch(e){return false;}}
  var API=C.roles52=C.roles52||{};
  function tk(){var m=C.me;m.tk=m.tk||{};if(m.tk.r52leaves==null)m.tk.r52leaves=2;if(m.tk.r52static==null)m.tk.r52static=2;return m.tk;}
  var st=null;function css(){if(st)return;st=el('style',null,'@keyframes r52leaf{0%{transform:translate(0,0) rotate(0);opacity:0}10%{opacity:1}50%{transform:translate(-50vw,45vh) rotate(200deg)}90%{opacity:1}100%{transform:translate(-110vw,95vh) rotate(420deg);opacity:0}}@keyframes r52stat{0%{opacity:0;background-position:0 0}10%{opacity:.55}30%{opacity:.25;background-position:0 6px}50%{opacity:.6}70%{opacity:.3;background-position:0 -4px}90%{opacity:.55}100%{opacity:0}}@keyframes r52aur{0%{opacity:0;filter:hue-rotate(0)}15%{opacity:.85}85%{opacity:.85;filter:hue-rotate(120deg)}100%{opacity:0;filter:hue-rotate(160deg)}}@keyframes r52sway{0%,100%{transform:translateX(-4%) scaleY(1)}50%{transform:translateX(4%) scaleY(1.25)}}',document.head);}
  function rm(e){if(e&&e.parentNode)e.parentNode.removeChild(e);}

  /* ---- מתייוון 1: סופת שלכת, עלי סתיו נישאים ברוח על פני המסך (9 שניות) ---- */
  var lEl=null,lT=0;
  function leaves(){css();rm(lEl);clearTimeout(lT);
    lEl=el('div','position:fixed;inset:0;z-index:61;pointer-events:none;overflow:hidden',null,document.body);
    var L=['🍂','🍁','🍂'];
    for(var i=0;i<12;i++)el('span','position:absolute;right:-30px;top:'+(-8+i*6)+'%;font-size:'+(26+(i%3)*8)+'px;opacity:0;animation:r52leaf '+(5+(i%4)*.7)+'s ease-in '+(i*.45)+'s 1 both',L[i%3],lEl);
    tn(500,.7,'sawtooth',.008,0);tn(430,.7,'sawtooth',.008,.6);tn(560,.6,'sawtooth',.008,1.2);
    lT=setTimeout(function(){rm(lEl);lEl=null;},10500);}
  API.sendLeaves=function(){var t=myTeam();if(!t)return false;C.pub('ev/r52leaves',{t:t,ts:C.nowT()});return true;};
  C.evh.r52leaves=function(o){try{var t=myTeam();if(!t||o.t===t)return;leaves();C.toast('🍂 סופת שלכת! עלים עפים לכל עבר.');}catch(e){}};
  API.leaves=leaves;reg('tk_leaves');

  /* ---- מתייוון 2: שלג טלוויזיה, פסי סריקה ורעש מהבהבים על המסך (6 שניות) ---- */
  var sEl=null,sT=0;
  function stat(){css();rm(sEl);clearTimeout(sT);
    sEl=el('div','position:fixed;inset:0;z-index:61;pointer-events:none;background:repeating-linear-gradient(0deg,rgba(255,255,255,.22) 0,rgba(255,255,255,.22) 1px,rgba(0,0,0,.35) 1px,rgba(0,0,0,.35) 3px),radial-gradient(circle,rgba(200,200,200,.2),rgba(30,30,30,.5));background-size:100% 6px,100% 100%;mix-blend-mode:normal;animation:r52stat 6s linear 1 both',null,document.body);
    for(var i=0;i<10;i++)tn(2000+(i%3)*700,.06,'square',.008,i*.5);
    sT=setTimeout(function(){rm(sEl);sEl=null;},6300);}
  API.sendStatic=function(){var t=myTeam();if(!t)return false;C.pub('ev/r52static',{t:t,ts:C.nowT()});return true;};
  C.evh.r52static=function(o){try{var t=myTeam();if(!t||o.t===t)return;stat();C.toast('📺 אין קליטה! שלג על המסך.');}catch(e){}};
  API.static=stat;reg('tk_static');

  /* ---- מארח: אורורה, פסי אור ירוקים-סגולים נעים בראש המסך אצל כולם (12 שניות) ---- */
  var aEl=null,aT=0;
  function aurora(){css();rm(aEl);clearTimeout(aT);
    aEl=el('div','position:fixed;left:0;right:0;top:0;height:45%;z-index:62;pointer-events:none;overflow:hidden;opacity:0;animation:r52aur 12s ease-in-out 1 both',null,document.body);
    var cols=['rgba(60,255,150,.55)','rgba(80,200,255,.45)','rgba(170,90,255,.45)','rgba(60,255,150,.4)'];
    for(var i=0;i<4;i++)el('div','position:absolute;left:'+(-10+i*25)+'%;top:0;width:45%;height:100%;background:linear-gradient(180deg,transparent,'+cols[i]+' 55%,transparent);filter:blur(14px);transform-origin:top;animation:r52sway '+(4+i*.9)+'s ease-in-out infinite',null,aEl);
    [392,494,587,740,587,494].forEach(function(f,i){tn(f,.5,'sine',.012,i*.4);});
    aT=setTimeout(function(){rm(aEl);aEl=null;},12500);}
  API.sendAurora=function(){C.pub('ev/r52aurora',{ts:C.nowT()});aurora();C.showAnn('🌌 המארח מדליק אורורה מעל הטירה!');return true;};
  C.evh.r52aurora=function(){try{aurora();C.feedLine({e:'🌌',n:'המארח',m:'אורות צפוניים נפתחים בשמי הטירה',t:''});}catch(e){}};
  API.aurora=aurora;reg('host_aurora');

  /* ---- סאונד 1: תוף רחוק, שתי פעימות עמוקות (מרתף וגג) ---- */
  API.drum=function(){[0,.45,1.5,1.95].forEach(function(d){tn(78,.28,'sine',.03,d);tn(52,.3,'triangle',.02,d+.02);});return true;};
  /* ---- סאונד 2: נבל רחוק, ארפג'יו עולה (היכלים) ---- */
  API.harp=function(){[262,330,392,523,659,784].forEach(function(f,i){tn(f,.9,'triangle',.008,i*.18);tn(f*2,.5,'sine',.003,i*.18);});return true;};
  var on=true;API.setAmbient=function(v){on=!!v;};
  setInterval(function(){try{if(!on||document.hidden||isMuted()||!C.me||!C.me.name)return;
    var r=String((window.curRoom&&window.curRoom.id)||'');
    if(/^(b_|basement|attic)/.test(r)){if(Math.random()<.2)API.drum();}
    else if(/^(hall|f2_|tower|exit|studio)/.test(r)){if(Math.random()<.2)API.harp();}}catch(e){}},17000);
  reg('snd_drum','snd');reg('snd_harp','snd');

  /* ---- ביצועים: ירידה חד-פעמית ליחס פיקסלים 1 אם הפריימים איטיים באופן מתמשך ----
     רק אחרי שמדידת האיכות הראשונית הסתיימה, רק אם היחס הנוכחי גדול מ-1, פעם אחת בלבד, ואותה קריאת setSize כמו resize() של המשחק. */
  var pf={n:0,s:0,lt:0,done:false,drops:0};
  C.winAnim.push(function(t){try{if(pf.done)return;var q=window.__q;if(!q||!q.done||document.hidden)return;
    var d=t-pf.lt;pf.lt=t;if(d<=0||d>.25){return;}
    pf.s+=d;pf.n++;if(pf.n<90)return;
    var avg=pf.s/pf.n;pf.n=0;pf.s=0;
    if(avg>.04){var r=typeof renderer!=='undefined'?renderer:null;
      if(r&&r.getPixelRatio&&r.getPixelRatio()>1){r.setPixelRatio(1);r.setSize(window.innerWidth,window.innerHeight,false);pf.drops++;}
      pf.done=true;}}catch(e){pf.done=true;}});
  API.pixelDrops=function(){return pf.drops;};
  reg('perf_adaptive_dpr','perf');

  /* ---- ממשק ---- */
  function renderTk(){try{var card=document.querySelector('#tkm .card');if(!card)return;var box=$('tkRoles52');
    if(!box){box=el('div','margin-top:6px',null,card);box.id='tkRoles52';}
    box.textContent='';var c=tk();var msg=$('tkMsg')||el('div');
    var b=el('button','','🍂 סופת שלכת ('+c.r52leaves+')',box);b.className='sm';b.style.cssText='display:block;margin:6px 0';b.disabled=c.r52leaves<=0;
    b.addEventListener('click',function(){if(C.tkCool())return;c.r52leaves--;C.saveMe();API.sendLeaves();msg.textContent='🍂 סופת שלכת נשלחה לקבוצה השנייה.';renderTk();});
    var d=el('button','','📺 שלג טלוויזיה ('+c.r52static+')',box);d.className='sm';d.style.cssText='display:block;margin:6px 0';d.disabled=c.r52static<=0;
    d.addEventListener('click',function(){if(C.tkCool())return;c.r52static--;C.saveMe();API.sendStatic();msg.textContent='📺 שלג נשלח לקבוצה השנייה.';renderTk();});
  }catch(e){console.error('r52 renderTk',e);}}
  var last=0;
  function hcool(msg){if(Date.now()-last<8000){msg.textContent='חכו '+Math.ceil((8000-(Date.now()-last))/1000)+' שניות.';return true;}last=Date.now();return false;}
  function renderHost(){try{var card=document.querySelector('#host .card');if(!card||$('hostRoles52'))return;
    var box=el('div','margin-top:8px;border-top:1px solid #8a7a5a;padding-top:6px',null,card);box.id='hostRoles52';
    var msg=el('div','min-height:18px;font-size:13px');
    var b=el('button','','🌌 אורורה',box);b.className='sm';b.style.cssText='display:block;margin:6px 0';
    b.addEventListener('click',function(){if(hcool(msg))return;API.sendAurora();msg.textContent='🌌 האורורה נדלקה ✓';});
    box.appendChild(msg);
  }catch(e){console.error('r52 renderHost',e);}}
  var tkb=$('tkb'),bh=$('bHost');
  if(tkb)tkb.addEventListener('click',function(){if(C.iAmTraitor())setTimeout(renderTk,0);});
  if(bh)bh.addEventListener('click',function(){if(C.isHost())setTimeout(renderHost,0);});
}catch(e){console.error('r52_roles',e);}});
