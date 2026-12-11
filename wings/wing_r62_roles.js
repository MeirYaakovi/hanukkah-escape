/* wing_r62_roles (ריצה 62): מתייוון - "פסי קולנוע" (ev/r62cine, 2 שימושים) ו"סורגים" (ev/r62grid, 2 שימושים), מארח - "ינשוף חולף" (ev/r62owl),
   סאונד: בעבוע דוד בחדרי הדוד והכביסה ורשרוש עכבר רץ במחסן, במרתף, באורווה ובעליית הגג (נדירים, שקטים, ללא עלות לפריים),
   ביצועים: מפת הצללים של פנס הסלון (נקודתי = 6 מעברי ציור נוספים בכל פריים) מתרעננת 10 פעמים בשנייה במקום 60.
   כל האפקטים הדרגתיים (בלי הבהוב מעל 3Hz). */
addWing('r62_roles',function(C){try{
  C.feat=C.feat||{};C.feats=C.feats||[];
  function reg(k,t){C.feat['roles_r62_'+k]=t||'roles';C.feats.push('r62:roles-'+k);}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function $(i){return document.getElementById(i);}
  function rm(e){if(e&&e.parentNode)e.parentNode.removeChild(e);}
  function myTeam(){return C.me&&C.me.id?C.teamOf(C.me.id):null;}
  function tn(f,d,ty,v,w){try{if(typeof tone==='function')tone(f,d,ty,v,w);}catch(e){}}
  function isMuted(){try{return typeof muted==='function'&&muted();}catch(e){return false;}}
  var API=C.roles62=C.roles62||{};
  function tk(){var m=C.me;m.tk=m.tk||{};if(m.tk.r62cine==null)m.tk.r62cine=2;if(m.tk.r62grid==null)m.tk.r62grid=2;return m.tk;}
  var st=null;function css(){if(st)return;st=el('style',null,
    '@keyframes r62bar{0%{transform:scaleY(0)}12%{transform:scaleY(1)}88%{transform:scaleY(1)}100%{transform:scaleY(0)}}'+
    '@keyframes r62gr{0%{opacity:0}15%{opacity:.8}85%{opacity:.8}100%{opacity:0}}'+
    '@keyframes r62ow{0%{transform:translateX(-30vw) translateY(0);opacity:0}12%{opacity:.95}50%{transform:translateX(35vw) translateY(-6vh)}88%{opacity:.95}100%{transform:translateX(110vw) translateY(2vh);opacity:0}}',document.head);}

  /* ---- מתייוון 1: פסי קולנוע, שני פסים שחורים רחבים נסגרים מלמעלה ומלמטה ומצמצמים את שדה הראייה (8 שניות) ---- */
  var cEl=null,cT=0;
  function cine(){try{css();rm(cEl);clearTimeout(cT);
    cEl=el('div','position:fixed;inset:0;z-index:63;pointer-events:none',null,document.body);
    var s='position:absolute;left:0;right:0;height:30%;background:#000;animation:r62bar 8s ease-in-out 1 both;';
    el('div',s+'top:0;transform-origin:top',null,cEl);el('div',s+'bottom:0;transform-origin:bottom',null,cEl);
    el('div','position:absolute;left:0;right:0;top:31%;text-align:center;color:#ddd;font:13px/1 serif;letter-spacing:3px;opacity:.7;animation:r62gr 8s linear 1 both','סצנה 1 · טייק 1',cEl);
    tn(180,.5,'sine',.02,0);tn(140,.6,'sine',.02,.25);
    cT=setTimeout(function(){rm(cEl);cEl=null;},8300);return true;}catch(e){return false;}}
  API.cine=cine;
  API.sendCine=function(){var t=myTeam();if(!t)return false;C.pub('ev/r62cine',{t:t,ts:C.nowT()});return true;};
  C.evh.r62cine=function(o){try{var t=myTeam();if(!t||!o||o.t===t)return;if(cine())C.toast('🎬 פסי קולנוע! שדה הראייה צר.');}catch(e){}};
  reg('tk_cine');

  /* ---- מתייוון 2: סורגים, סורגי ברזל אנכיים מכסים את המסך ונעים מעט (8 שניות) ---- */
  var gEl=null,gT=0;
  function grid(){try{css();rm(gEl);clearTimeout(gT);
    gEl=el('div','position:fixed;inset:0;z-index:63;pointer-events:none;opacity:0;background:repeating-linear-gradient(90deg,transparent 0,transparent 34px,#15151a 34px,#2c2c34 39px,#0b0b0e 44px,transparent 44px,transparent 78px);box-shadow:inset 0 0 90px #000;animation:r62gr 8s ease-in-out 1 both',null,document.body);
    tn(110,.12,'square',.03,0);tn(80,.25,'square',.03,.09);
    gT=setTimeout(function(){rm(gEl);gEl=null;},8300);return true;}catch(e){return false;}}
  API.grid=grid;
  API.sendGrid=function(){var t=myTeam();if(!t)return false;C.pub('ev/r62grid',{t:t,ts:C.nowT()});return true;};
  C.evh.r62grid=function(o){try{var t=myTeam();if(!t||!o||o.t===t)return;if(grid())C.toast('⛓️ סורגים נסגרו על המסך!');}catch(e){}};
  reg('tk_grid');

  /* ---- מארח: ינשוף חולף, ירח גדול וחיוור עולה לאט בצד המסך אצל כולם + צלילי פעמונית עדינים ---- */
  var mEl=null,mT=0;
  function owl(){try{css();rm(mEl);clearTimeout(mT);
    mEl=el('div','position:fixed;inset:0;z-index:62;pointer-events:none;overflow:hidden',null,document.body);
    el('div','position:absolute;left:0;top:32%;font-size:clamp(70px,22vw,140px);line-height:1;filter:drop-shadow(0 0 14px rgba(255,240,180,.5));opacity:0;animation:r62ow 9s ease-in-out 1 both','🦉',mEl);


    [330,262,330].forEach(function(f,i){tn(f,.5,'sine',.02,i*.9+.2);});
    mT=setTimeout(function(){rm(mEl);mEl=null;},9400);return true;}catch(e){return false;}}
  API.owl=owl;
  API.sendOwl=function(){C.pub('ev/r62owl',{ts:C.nowT()});owl();C.showAnn('🦉 המארח שלח ינשוף שמרחף מעל הטירה!');return true;};
  C.evh.r62owl=function(){try{owl();C.feedLine({e:'🦉',n:'המארח',m:'ינשוף חולף מעל הטירה',t:''});}catch(e){}};
  reg('host_owl');

  /* ---- סאונד 1: בעבוע דוד (בועות עולות, גובה משתנה) | סאונד 2: עכבר רץ (נקישות זעירות בקבוצות) ---- */
  function bubble(){for(var i=0;i<7;i++){var f=180+Math.random()*220,w=i*.23+Math.random()*.12;tn(f,.09,'sine',.014,w);tn(f*1.6,.05,'sine',.007,w+.03);}tn(70,1.6,'sine',.008,0);}
  function scurry(){var n=0;for(var g=0;g<3;g++){var s=g*.34+Math.random()*.05;for(var i=0;i<5;i++){tn(2600+Math.random()*900,.018,'square',.0035,s+i*.045);n++;}}return n;}
  API.bubble=function(){bubble();return true;};
  API.scurry=function(){scurry();return true;};
  API.ambient=function(rm0){rm0=String(rm0||'');
    if(/^(b_boiler|b_laundry)/.test(rm0)){bubble();return 'bubble';}
    if(/^(b_storage|b_cellar|attic|g_stable)/.test(rm0)){scurry();return 'scurry';}return '';};
  var on=true;API.setAmbient=function(v){on=!!v;};
  setInterval(function(){try{if(!on||document.hidden||isMuted()||!C.me||!C.me.name)return;
    var r=String((window.curRoom&&window.curRoom.id)||'');if(Math.random()<.22)API.ambient(r);}catch(e){}},14000);
  reg('snd_bubble','snd');reg('snd_scurry','snd');

  /* ---- ביצועים: מפת צללים של פנס הסלון ----
     הפנס נקודתי וקבוע (0,1.75,TZ), לכן כל פריים רונדרו 6 פאות של מפת צללים (מעברי ציור מלאים של כל המשטחים הצולים צל). מכבים רענון אוטומטי
     ומבקשים רענון כל 100ms (10 פעמים בשנייה): הצללים של דמויות נעות עדיין חלקים מספיק, ו-5/6 מעבודת הצללים נחסכת. */
  var ps={on:false,ticks:0,timer:0,lights:[],lt:0};
  function collect(){var L=[];try{C.scene.traverse(function(o){if(o.isLight&&o.castShadow&&o.shadow)L.push(o);});}catch(e){}ps.lights=L;ps.lt=Date.now();return L;}
  function shadowThrottle(v){clearInterval(ps.timer);ps.timer=0;ps.on=!!v;var L=collect();
    L.forEach(function(l){l.shadow.autoUpdate=!v;if(v)l.shadow.needsUpdate=true;});
    if(v)ps.timer=setInterval(function(){try{if(document.hidden)return;if(Date.now()-ps.lt>3000)collect();
      ps.lights.forEach(function(l){l.shadow.autoUpdate=false;l.shadow.needsUpdate=true;});ps.ticks++;}catch(e){}},100);
    return L.length>0;}
  API.shadowThrottle=shadowThrottle;API.perfState=function(){return {on:ps.on,ticks:ps.ticks,lights:ps.lights.length};};
  shadowThrottle(true);
  reg('perf_shadow10','perf');

  /* ---- ממשק ---- */
  function renderTk(){try{var card=document.querySelector('#tkm .card');if(!card)return;var box=$('tkRoles62');
    if(!box){box=el('div','margin-top:6px',null,card);box.id='tkRoles62';}
    box.textContent='';var c=tk();var msg=$('tkMsg')||el('div');
    var b=el('button','','🎬 פסי קולנוע ('+c.r62cine+')',box);b.className='sm';b.style.cssText='display:block;margin:6px 0;min-height:48px';b.disabled=c.r62cine<=0;
    b.addEventListener('click',function(){if(C.tkCool())return;c.r62cine--;C.saveMe();API.sendCine();msg.textContent='🎬 פסי קולנוע נשלחו לקבוצה השנייה.';renderTk();});
    var d=el('button','','⛓️ סורגים ('+c.r62grid+')',box);d.className='sm';d.style.cssText='display:block;margin:6px 0;min-height:48px';d.disabled=c.r62grid<=0;
    d.addEventListener('click',function(){if(C.tkCool())return;c.r62grid--;C.saveMe();API.sendGrid();msg.textContent='⛓️ סורגים נשלחו לקבוצה השנייה.';renderTk();});
  }catch(e){console.error('r62 renderTk',e);}}
  var last=0;
  function renderHost(){try{var card=document.querySelector('#host .card');if(!card||$('hostRoles62'))return;
    var box=el('div','margin-top:8px;border-top:1px solid #8a7a5a;padding-top:6px',null,card);box.id='hostRoles62';
    var msg=el('div','min-height:18px;font-size:13px');
    var b=el('button','','🦉 ינשוף חולף',box);b.className='sm';b.style.cssText='display:block;margin:6px 0;min-height:48px';
    b.addEventListener('click',function(){if(Date.now()-last<10000){msg.textContent='חכו כמה שניות.';return;}last=Date.now();API.sendOwl();msg.textContent='🦉 הינשוף חולף ✓';});
    box.appendChild(msg);
  }catch(e){console.error('r62 renderHost',e);}}
  var tkb=$('tkb'),bh=$('bHost');
  if(tkb)tkb.addEventListener('click',function(){if(C.iAmTraitor())setTimeout(renderTk,0);});
  if(bh)bh.addEventListener('click',function(){if(C.isHost())setTimeout(renderHost,0);});
}catch(e){console.error('r62_roles',e);}});
