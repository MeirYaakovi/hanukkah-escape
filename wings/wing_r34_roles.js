/* wing_r34_roles (ריצה 34): מתייוון - "שחור-לבן" (מסך אפור 5 שניות), מארח - "גשם סביבונים", סאונד טפטוף (מרתף/מערה/באר), סאונד ינשוף (מגדל/גג/גן).
   עלות לפריים: אפס (פילטר CSS בזמן הפעלה + טיימרים איטיים, מכובד השתקה). */
addWing('r34_roles',function(C){try{
  C.feat=C.feat||{};C.feats=C.feats||[];
  function reg(k,t){C.feat['roles_r34_'+k]=t||'roles';C.feats.push('r34:roles-'+k);}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function $(i){return document.getElementById(i);}
  function myTeam(){return C.me&&C.me.id?C.teamOf(C.me.id):null;}
  function tn(f,d,ty,v,w){try{if(typeof tone==='function')tone(f,d,ty,v,w);}catch(e){}}
  function isMuted(){try{return typeof muted==='function'&&muted();}catch(e){return false;}}
  var API=C.roles34=C.roles34||{};
  function tk(){var m=C.me;m.tk=m.tk||{};if(m.tk.r34gray==null)m.tk.r34gray=2;return m.tk;}
  var st=null;function css(){if(st)return;st=el('style',null,'@keyframes r34fall{0%{transform:translateY(-12vh) rotate(0);opacity:0}10%{opacity:1}100%{transform:translateY(112vh) rotate(720deg);opacity:.9}}',document.head);}

  /* ---- מתייוון: שחור-לבן - הקנבס של הקבוצה השנייה הופך אפור ל-5 שניות ---- */
  var gT=0,gCv=null;
  function gray(){try{var cv=document.querySelector('canvas');if(!cv)return;gCv=cv;cv.style.filter='grayscale(1) contrast(1.15)';
    clearTimeout(gT);gT=setTimeout(function(){if(gCv)gCv.style.filter='';gCv=null;},5000);
    [440,392,349,294].forEach(function(f,j){tn(f,.14,'triangle',.03,j*.12);});}catch(e){}}
  API.gray=gray;
  API.sendGray=function(){var t=myTeam();if(!t)return false;C.pub('ev/r34gray',{t:t,ts:C.nowT()});return true;};
  C.evh.r34gray=function(o){try{var t=myTeam();if(!t||!o||o.t===t)return;gray();C.toast('🩶 כל הצבעים נעלמו! העולם אפור!');}catch(e){}};
  reg('tk_gray');

  /* ---- מארח: גשם סביבונים ---- */
  var dBox=null,dT=0;
  function dreidels(){css();if(dBox&&dBox.parentNode)dBox.parentNode.removeChild(dBox);
    dBox=el('div','position:fixed;inset:0;z-index:62;pointer-events:none;overflow:hidden',null,document.body);
    for(var i=0;i<14;i++)el('div','position:absolute;top:0;left:'+(3+i*7)+'%;font-size:'+(24+(i%4)*6)+'px;animation:r34fall '+(3.2+(i%5)*.5)+'s linear '+(i*.18)+'s 1 both','🕎',dBox);
    clearTimeout(dT);dT=setTimeout(function(){if(dBox&&dBox.parentNode)dBox.parentNode.removeChild(dBox);dBox=null;},7000);
    [784,988,1175,988,1319].forEach(function(f,j){tn(f,.2,'triangle',.04,j*.16);});}
  API.dreidels=dreidels;
  API.sendDreidels=function(){C.pub('ev/r34dreidels',{ts:C.nowT()});dreidels();C.showAnn('🕎 המארח מוריד גשם סביבונים!');return true;};
  C.evh.r34dreidels=function(){try{dreidels();C.feedLine({e:'🕎',n:'המארח',m:'גשם סביבונים!',t:''});}catch(e){}};
  reg('host_dreidels');

  /* ---- סאונד 1: טפטוף מים (מרתף, מערה, באר) ---- */
  function drip(){var f=900+Math.random()*500;tn(f,.06,'sine',.025,0);tn(f*.6,.1,'sine',.012,.09);tn(f*.5,.12,'sine',.006,.3);}
  API.drip=function(){drip();return true;};
  var dOn=true;API.setDrip=function(v){dOn=!!v;};
  setInterval(function(){try{if(!dOn||document.hidden||isMuted()||!C.me||!C.me.name)return;
    var rm=String((window.curRoom&&window.curRoom.id)||'');if(!/cellar|dungeon|cave|well|crypt|sewer|b_|basement|cistern/i.test(rm))return;if(Math.random()<.45)drip();}catch(e){}},9000);
  reg('snd_drip','snd');

  /* ---- סאונד 2: ינשוף (מגדל, גג, גן) ---- */
  function hoot(){[[370,0],[310,.35],[310,.7]].forEach(function(p){tn(p[0],.28,'sine',.03,p[1]);});}
  API.hoot=function(){hoot();return true;};
  var hOn=true;API.setHoot=function(v){hOn=!!v;};
  setInterval(function(){try{if(!hOn||document.hidden||isMuted()||!C.me||!C.me.name)return;
    var rm=String((window.curRoom&&window.curRoom.id)||'');if(!/tower|roof|garden|yard|attic|court|belfry|balcony/i.test(rm))return;if(Math.random()<.3)hoot();}catch(e){}},16000);
  reg('snd_hoot','snd');

  /* ---- ממשק ---- */
  function renderTk(){try{var card=document.querySelector('#tkm .card');if(!card)return;var box=$('tkRoles34');
    if(!box){box=el('div','margin-top:6px',null,card);box.id='tkRoles34';}
    box.textContent='';var c=tk();var msg=$('tkMsg')||el('div');
    var b=el('button','','🩶 שחור-לבן לקבוצה השנייה ('+c.r34gray+')',box);b.className='sm';b.style.cssText='display:block;margin:6px 0;min-height:48px';b.disabled=c.r34gray<=0;
    b.addEventListener('click',function(){if(C.tkCool())return;c.r34gray--;C.saveMe();API.sendGray();msg.textContent='🩶 הצבעים אצל הקבוצה השנייה נעלמו.';renderTk();});
  }catch(e){console.error('r34 renderTk',e);}}
  var last=0;
  function renderHost(){try{var card=document.querySelector('#host .card');if(!card||$('hostRoles34'))return;
    var box=el('div','margin-top:8px;border-top:1px solid #8a7a5a;padding-top:6px',null,card);box.id='hostRoles34';
    var msg=el('div','min-height:18px;font-size:13px');
    var b=el('button','','🕎 גשם סביבונים',box);b.className='sm';b.style.cssText='display:block;margin:6px 0;min-height:48px';
    b.addEventListener('click',function(){if(Date.now()-last<9000){msg.textContent='חכו כמה שניות.';return;}last=Date.now();API.sendDreidels();msg.textContent='🕎 הסביבונים יורדים ✓';});
    box.appendChild(msg);
  }catch(e){console.error('r34 renderHost',e);}}
  var tkb=$('tkb'),bh=$('bHost');
  if(tkb)tkb.addEventListener('click',function(){if(C.iAmTraitor())setTimeout(renderTk,0);});
  if(bh)bh.addEventListener('click',function(){if(C.isHost())setTimeout(renderHost,0);});
}catch(e){console.error('r34_roles',e);}});
