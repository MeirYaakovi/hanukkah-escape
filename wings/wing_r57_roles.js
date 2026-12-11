/* wing_r57_roles: מתייוון: סנוור + מסך סדוק. מארח: מטר מטאורים. סאונד: נחל זורם (גן ובריכה), מקשי מכונת כתיבה (ארכיון, עבודה, עליית גג).
   ביצועים: כשאין קלט 3 שניות, לולאת הציור רצה ב-30fps במקום 60 (חצי עלות CPU/GPU בעמידה); כל קלט מחזיר מיד ל-60. */
addWing('r57_roles',function(C){try{
  C.feat=C.feat||{};C.feats=C.feats||[];
  function reg(k,t){C.feat['roles_r57_'+k]=t||'ui';C.feats.push('r57:roles-'+k);}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function $(i){return document.getElementById(i);}
  function myTeam(){return C.me&&C.me.id?C.teamOf(C.me.id):null;}
  function tn(f,d,ty,v,w){try{if(typeof tone==='function')tone(f,d,ty,v,w);}catch(e){}}
  function isMuted(){try{return typeof muted==='function'&&muted();}catch(e){return false;}}
  var API=C.roles57=C.roles57||{};
  function tk(){var m=C.me;m.tk=m.tk||{};if(m.tk.r57glare==null)m.tk.r57glare=2;if(m.tk.r57crack==null)m.tk.r57crack=2;return m.tk;}
  var st=null;function css(){if(st)return;st=el('style',null,'@keyframes r57glare{0%{opacity:0}6%{opacity:1}38%{opacity:.95}100%{opacity:0}}@keyframes r57crack{0%{opacity:0;transform:scale(1.06)}5%{opacity:1;transform:scale(1)}85%{opacity:1}100%{opacity:0}}@keyframes r57met{0%{transform:translate(0,0) rotate(-35deg);opacity:0}8%{opacity:1}100%{transform:translate(-70vw,70vh) rotate(-35deg);opacity:0}}',document.head);}
  function rm(e){if(e&&e.parentNode)e.parentNode.removeChild(e);}

  /* ---- מתייוון 1: סנוור, הבזק לבן חזק שנחלש לאט (3.5 שניות) ---- */
  var gEl=null,gT=0;
  function glare(){css();rm(gEl);clearTimeout(gT);
    gEl=el('div','position:fixed;inset:0;z-index:63;pointer-events:none;background:radial-gradient(circle,#fff 0,#fffbe8 55%,#fff6c8 100%);animation:r57glare 3.5s ease-out 1 both',null,document.body);
    tn(3200,.12,'sine',.012,0);tn(2400,.9,'sine',.006,.05);
    gT=setTimeout(function(){rm(gEl);gEl=null;},3800);}
  API.sendGlare=function(){var t=myTeam();if(!t)return false;C.pub('ev/r57glare',{t:t,ts:C.nowT()});return true;};
  C.evh.r57glare=function(o){try{var t=myTeam();if(!t||o.t===t)return;glare();C.toast('🔦 סנוור! אור חזק בעיניים.');}catch(e){}};
  API.glare=glare;reg('tk_glare');

  /* ---- מתייוון 2: מסך סדוק, סדקי זכוכית מנקודות פגיעה (7 שניות) ---- */
  var cEl=null,cT=0;
  function crack(){css();rm(cEl);clearTimeout(cT);
    var W=100,H=100,s='',pts=[[28+Math.random()*20,25+Math.random()*20],[55+Math.random()*25,50+Math.random()*25]];
    pts.forEach(function(p){for(var a=0;a<9;a++){var ang=a/9*6.283+Math.random()*.5,x=p[0],y=p[1],d='M'+x.toFixed(1)+' '+y.toFixed(1);
      for(var k=0;k<4;k++){var l=6+Math.random()*13;ang+=(Math.random()-.5)*.6;x+=Math.cos(ang)*l;y+=Math.sin(ang)*l;d+=' L'+x.toFixed(1)+' '+y.toFixed(1);}
      s+='<path d="'+d+'" fill="none" stroke="rgba(255,255,255,.85)" stroke-width=".35" stroke-linejoin="round"/>';}
      s+='<circle cx="'+p[0].toFixed(1)+'" cy="'+p[1].toFixed(1)+'" r="2.2" fill="rgba(255,255,255,.2)" stroke="rgba(255,255,255,.9)" stroke-width=".4"/>';});
    cEl=el('div','position:fixed;inset:0;z-index:63;pointer-events:none;filter:drop-shadow(0 0 1px rgba(0,0,0,.8));animation:r57crack 7s ease-out 1 both',null,document.body);
    cEl.innerHTML='<svg viewBox="0 0 '+W+' '+H+'" preserveAspectRatio="none" style="width:100%;height:100%">'+s+'</svg>';
    [0,.12,.3].forEach(function(w,i){tn(1800-i*500,.08,'square',.01,w);tn(900,.05,'sawtooth',.008,w+.02);});
    cT=setTimeout(function(){rm(cEl);cEl=null;},7300);}
  API.sendCrack=function(){var t=myTeam();if(!t)return false;C.pub('ev/r57crack',{t:t,ts:C.nowT()});return true;};
  C.evh.r57crack=function(o){try{var t=myTeam();if(!t||o.t===t)return;crack();C.toast('🕷️ המסך נסדק!');}catch(e){}};
  API.crack=crack;reg('tk_crack');

  /* ---- מארח: מטר מטאורים, פסי אור נופלים בשמי הטירה אצל כולם (9 שניות) ---- */
  var mEl=null,mT=0;
  function meteors(){css();rm(mEl);clearTimeout(mT);
    mEl=el('div','position:fixed;inset:0;z-index:62;pointer-events:none;overflow:hidden',null,document.body);
    for(var i=0;i<9;i++){var d=i*.8+Math.random()*.4;
      el('div','position:absolute;left:'+(45+Math.random()*60)+'%;top:'+(-4+Math.random()*30)+'%;width:'+(110+Math.random()*80)+'px;height:3px;border-radius:3px;background:linear-gradient(90deg,transparent,rgba(255,200,120,.9) 70%,#fff);box-shadow:0 0 8px #ffd27a;opacity:0;animation:r57met '+(1.1+Math.random()*.6)+'s ease-in '+d.toFixed(2)+'s 1 both',null,mEl);
      tn(1800-i*90,.5,'sine',.006,d);}
    mT=setTimeout(function(){rm(mEl);mEl=null;},9500);}
  API.sendMeteors=function(){C.pub('ev/r57meteors',{ts:C.nowT()});meteors();C.showAnn('☄️ המארח מזמין מטר מטאורים מעל הטירה!');return true;};
  C.evh.r57meteors=function(){try{meteors();C.feedLine({e:'☄️',n:'המארח',m:'מטר מטאורים נופל מעל הטירה',t:''});}catch(e){}};
  API.meteors=meteors;reg('host_meteors');

  /* ---- סאונד 1: נחל זורם, בועות מים עולות (גן ובריכה) ---- */
  API.brook=function(){for(var i=0;i<14;i++)tn(500+Math.random()*700,.07,'sine',.006,i*.22+Math.random()*.1);return true;};
  /* ---- סאונד 2: מקשי מכונת כתיבה, נקישות ופעמון סוף שורה (ארכיון, עבודה, עליית גג) ---- */
  API.keys=function(){for(var i=0;i<9;i++)tn(1500+(i%3)*200,.025,'square',.006,i*.13+(i>4?.2:0));tn(1568,.5,'sine',.008,1.6);return true;};
  var on=true;API.setAmbient=function(v){on=!!v;};
  setInterval(function(){try{if(!on||document.hidden||isMuted()||!C.me||!C.me.name)return;
    var r=String((window.curRoom&&window.curRoom.id)||'');
    if(/^(g_|pool)/.test(r)){if(Math.random()<.22)API.brook();}
    else if(/^(archive|f2_work|attic)/.test(r)){if(Math.random()<.2)API.keys();}}catch(e){}},15000);
  reg('snd_brook','snd');reg('snd_keys','snd');

  /* ---- ביצועים: לולאת הציור רצה ב-30 פריימים לשנייה כשהשחקן לא נוגע בכלום ----
     אין קלט (מגע, מקש, עכבר) 3 שניות, הלשונית גלויה, מסך הפתיחה סגור ומדידת האיכות הראשונית הסתיימה: כל פריים שני מדולג,
     כלומר חצי מעלות הרינדור, האנימציות והלוגיקה בעמידה. כל קלט מחזיר מיד ל-60. עלות: בדיקה אחת של כמה מספרים לפריים, בלי הקצאות לאורך הלולאה.
     (הרינדור עצמו לא נגיש מחוץ למשחק, לכן מעכבים את בקשת הפריים הבא של הלולאה הראשית בלבד, לפי שמה frame.) */
  var raf0=window.requestAnimationFrame.bind(window),pf={on:true,lastIn:performance.now(),held:0,keys:{},total:0,skipped:0,intro:null};
    ['pointerdown','pointermove','pointerup','mousemove','wheel','touchstart','touchmove','touchend','touchcancel','keydown','keyup'].forEach(function(n){window.addEventListener(n,function(e){
    pf.lastIn=performance.now();
    if(n.indexOf('touch')===0)pf.held=e.touches?e.touches.length:0;
    else if(n==='pointerdown'||n==='pointerup')pf.held=n==='pointerdown'?1:0;
    else if(n==='keydown')pf.keys[e.key]=1;else if(n==='keyup')delete pf.keys[e.key];},{passive:true,capture:true});});
  window.addEventListener('blur',function(){pf.keys={};pf.held=0;});
  function idle(){if(!pf.on||document.hidden||pf.held||performance.now()-pf.lastIn<3000)return false;
    for(var k in pf.keys)return false;
    var q=window.__q;if(!q||!q.done)return false;
    pf.intro=pf.intro||$('intro');if(!pf.intro||pf.intro.style.display!=='none')return false;return true;}
  window.requestAnimationFrame=function(cb){
    if(cb&&cb.name==='frame'){pf.total++;if(idle()){pf.skipped++;return raf0(function(){raf0(cb);});}}
    return raf0(cb);};
  API.setIdleThrottle=function(v){pf.on=!!v;};
  API.frameStats=function(){return {total:pf.total,skipped:pf.skipped};};
  reg('perf_idle_30fps','perf');

  /* ---- ממשק ---- */
  function renderTk(){try{var card=document.querySelector('#tkm .card');if(!card)return;var box=$('tkRoles57');
    if(!box){box=el('div','margin-top:6px',null,card);box.id='tkRoles57';}
    box.textContent='';var c=tk();var msg=$('tkMsg')||el('div');
    var b=el('button','','🔦 סנוור ('+c.r57glare+')',box);b.className='sm';b.style.cssText='display:block;margin:6px 0';b.disabled=c.r57glare<=0;
    b.addEventListener('click',function(){if(C.tkCool())return;c.r57glare--;C.saveMe();API.sendGlare();msg.textContent='🔦 סנוור נשלח לקבוצה השנייה.';renderTk();});
    var d=el('button','','🕷️ מסך סדוק ('+c.r57crack+')',box);d.className='sm';d.style.cssText='display:block;margin:6px 0';d.disabled=c.r57crack<=0;
    d.addEventListener('click',function(){if(C.tkCool())return;c.r57crack--;C.saveMe();API.sendCrack();msg.textContent='🕷️ מסך סדוק נשלח לקבוצה השנייה.';renderTk();});
  }catch(e){console.error('r57 renderTk',e);}}
  var last=0;
  function hcool(msg){if(Date.now()-last<8000){msg.textContent='חכו '+Math.ceil((8000-(Date.now()-last))/1000)+' שניות.';return true;}last=Date.now();return false;}
  function renderHost(){try{var card=document.querySelector('#host .card');if(!card||$('hostRoles57'))return;
    var box=el('div','margin-top:8px;border-top:1px solid #8a7a5a;padding-top:6px',null,card);box.id='hostRoles57';
    var msg=el('div','min-height:18px;font-size:13px');
    var b=el('button','','☄️ מטר מטאורים',box);b.className='sm';b.style.cssText='display:block;margin:6px 0';
    b.addEventListener('click',function(){if(hcool(msg))return;API.sendMeteors();msg.textContent='☄️ המטאורים נופלים ✓';});
    box.appendChild(msg);
  }catch(e){console.error('r57 renderHost',e);}}
  var tkb=$('tkb'),bh=$('bHost');
  if(tkb)tkb.addEventListener('click',function(){if(C.iAmTraitor())setTimeout(renderTk,0);});
  if(bh)bh.addEventListener('click',function(){if(C.isHost())setTimeout(renderHost,0);});
}catch(e){console.error('r57_roles',e);}});
