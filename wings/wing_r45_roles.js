/* wing_r45_roles (ריצה 45): מתייוון - "מראה" (הקנבס הפוך אופקית 4 שניות) ו"צבעים משתגעים" (הסטת גוון 5 שניות),
   מארח - "כוכב נופל" (פס אור חוצה את המסך + משאלה), סאונד: זמיר בגן ובגג, דלת רחוקה נסגרת בהיכלים.
   עלות לפריים: אפס (CSS בזמן הפעלה + טיימרים איטיים, מכובד השתקה). */
addWing('r45_roles',function(C){try{
  C.feat=C.feat||{};C.feats=C.feats||[];
  function reg(k,t){C.feat['roles_r45_'+k]=t||'roles';C.feats.push('r45:roles-'+k);}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function $(i){return document.getElementById(i);}
  function myTeam(){return C.me&&C.me.id?C.teamOf(C.me.id):null;}
  function tn(f,d,ty,v,w){try{if(typeof tone==='function')tone(f,d,ty,v,w);}catch(e){}}
  function isMuted(){try{return typeof muted==='function'&&muted();}catch(e){return false;}}
  var API=C.roles45=C.roles45||{};
  function tk(){var m=C.me;m.tk=m.tk||{};if(m.tk.r45mir==null)m.tk.r45mir=2;if(m.tk.r45hue==null)m.tk.r45hue=2;return m.tk;}
  var st=null;function css(){if(st)return;st=el('style',null,'@keyframes r45star{0%{transform:translate(0,0) rotate(28deg);opacity:0}10%{opacity:1}100%{transform:translate(-95vw,48vh) rotate(28deg);opacity:0}}',document.head);}

  /* ---- מתייוון: מראה - הקנבס אצל הקבוצה השנייה הפוך אופקית ל-4 שניות ---- */
  var mT=0,mCv=null;
  function mirror(){try{var cv=document.querySelector('canvas');if(!cv)return;mCv=cv;cv.style.transition='transform .3s';cv.style.transform='scaleX(-1)';
    clearTimeout(mT);mT=setTimeout(function(){if(mCv){mCv.style.transform='';}mCv=null;},4000);
    [523,392,523,392].forEach(function(f,j){tn(f,.12,'triangle',.03,j*.09);});}catch(e){}}
  API.mirror=mirror;
  API.sendMirror=function(){var t=myTeam();if(!t)return false;C.pub('ev/r45mir',{t:t,ts:C.nowT()});return true;};
  C.evh.r45mir=function(o){try{var t=myTeam();if(!t||!o||o.t===t)return;mirror();C.toast('🪞 הכול הפוך! ימין זה שמאל?');}catch(e){}};
  reg('tk_mirror');

  /* ---- מתייוון: צבעים משתגעים - הסטת גוון 5 שניות ---- */
  var hT=0,hCv=null;
  function hue(){try{var cv=document.querySelector('canvas');if(!cv)return;hCv=cv;cv.style.transition='filter .4s';cv.style.filter='hue-rotate(150deg) saturate(1.6)';
    clearTimeout(hT);hT=setTimeout(function(){if(hCv){hCv.style.filter='';}hCv=null;},5000);
    [330,415,330,415,330].forEach(function(f,j){tn(f,.1,'sawtooth',.015,j*.1);});}catch(e){}}
  API.hue=hue;
  API.sendHue=function(){var t=myTeam();if(!t)return false;C.pub('ev/r45hue',{t:t,ts:C.nowT()});return true;};
  C.evh.r45hue=function(o){try{var t=myTeam();if(!t||!o||o.t===t)return;hue();C.toast('🌈 מי צבע את הטירה מחדש?');}catch(e){}};
  reg('tk_hue');

  /* ---- מארח: כוכב נופל - פס אור חוצה את המסך ומשאלה ---- */
  var sBox=null,sT=0;
  function star(){css();if(sBox&&sBox.parentNode)sBox.parentNode.removeChild(sBox);
    sBox=el('div','position:fixed;inset:0;z-index:62;pointer-events:none;overflow:hidden',null,document.body);
    for(var i=0;i<3;i++){var s=el('div','position:absolute;top:'+(4+i*9)+'%;left:'+(96-i*8)+'%;width:90px;height:3px;border-radius:3px;background:linear-gradient(90deg,rgba(255,255,255,0),#fff6c8,#fff);box-shadow:0 0 10px 3px rgba(255,240,170,.7);animation:r45star '+(1.6+i*.35)+'s ease-in '+(i*.7)+'s 1 both',null,sBox);}
    el('div','position:absolute;bottom:18%;width:100%;text-align:center;color:#fff3c0;font-size:20px;text-shadow:0 0 8px #000','🌠 מבקשים משאלה...',sBox);
    clearTimeout(sT);sT=setTimeout(function(){if(sBox&&sBox.parentNode)sBox.parentNode.removeChild(sBox);sBox=null;},4500);
    [1568,1318,1047,880,784].forEach(function(f,j){tn(f,.2,'sine',.025,j*.12);});}
  API.star=star;
  API.sendStar=function(){C.pub('ev/r45star',{ts:C.nowT()});star();C.showAnn('🌠 המארח: כוכב נופל! כולם מבקשים משאלה.');return true;};
  C.evh.r45star=function(){try{star();C.feedLine({e:'🌠',n:'המארח',m:'כוכב נופל חצה את השמיים - בקשו משאלה!',t:''});}catch(e){}};
  reg('host_star');

  /* ---- סאונד אווירה: זמיר (גן/גג/מגדל), דלת רחוקה נסגרת (היכלים) ---- */
  function nightingale(){var b=1800+Math.random()*300;[0,.1,.2,.3,.55,.65,.75].forEach(function(w,j){tn(b+(j%3)*220,.07,'sine',.012,w);});}
  function door(){tn(110,.25,'triangle',.05,0);tn(70,.35,'sine',.05,.03);tn(220,.05,'square',.015,.02);}
  function areaOf(rm){if(/tower|roof|garden|g_|yard|court|balcony|orchard|pond/i.test(rm))return'nightingale';return'door';}
  API.nightingale=function(){nightingale();return true;};API.door=function(){door();return true;};
  API.ambient=function(rm){var a=areaOf(String(rm||''));(a==='nightingale'?nightingale:door)();return a;};
  var aOn=true;API.setAmbient=function(v){aOn=!!v;};
  setInterval(function(){try{if(!aOn||document.hidden||isMuted()||!C.me||!C.me.name)return;
    if(Math.random()<.25)API.ambient((window.curRoom&&window.curRoom.id)||'');}catch(e){}},23000);
  reg('snd_nightingale','snd');reg('snd_door','snd');

  /* ---- ממשק ---- */
  function renderTk(){try{var card=document.querySelector('#tkm .card');if(!card)return;var box=$('tkRoles45');
    if(!box){box=el('div','margin-top:6px',null,card);box.id='tkRoles45';}
    box.textContent='';var c=tk();var msg=$('tkMsg')||el('div');
    var b=el('button','','🪞 מראה לקבוצה השנייה ('+c.r45mir+')',box);b.className='sm';b.style.cssText='display:block;margin:6px 0;min-height:48px';b.disabled=c.r45mir<=0;
    b.addEventListener('click',function(){if(C.tkCool())return;c.r45mir--;C.saveMe();API.sendMirror();msg.textContent='🪞 הקבוצה השנייה רואה הכול הפוך.';renderTk();});
    var b2=el('button','','🌈 צבעים משתגעים לקבוצה השנייה ('+c.r45hue+')',box);b2.className='sm';b2.style.cssText='display:block;margin:6px 0;min-height:48px';b2.disabled=c.r45hue<=0;
    b2.addEventListener('click',function(){if(C.tkCool())return;c.r45hue--;C.saveMe();API.sendHue();msg.textContent='🌈 הצבעים אצל הקבוצה השנייה השתגעו.';renderTk();});
  }catch(e){console.error('r45 renderTk',e);}}
  var last=0;
  function renderHost(){try{var card=document.querySelector('#host .card');if(!card||$('hostRoles45'))return;
    var box=el('div','margin-top:8px;border-top:1px solid #8a7a5a;padding-top:6px',null,card);box.id='hostRoles45';
    var msg=el('div','min-height:18px;font-size:13px');
    var b=el('button','','🌠 כוכב נופל',box);b.className='sm';b.style.cssText='display:block;margin:6px 0;min-height:48px';
    b.addEventListener('click',function(){if(Date.now()-last<10000){msg.textContent='חכו כמה שניות.';return;}last=Date.now();API.sendStar();msg.textContent='🌠 כוכב נפל ✓';});
    box.appendChild(msg);
  }catch(e){console.error('r45 renderHost',e);}}
  var tkb=$('tkb'),bh=$('bHost');
  if(tkb)tkb.addEventListener('click',function(){if(C.iAmTraitor())setTimeout(renderTk,0);});
  if(bh)bh.addEventListener('click',function(){if(C.isHost())setTimeout(renderHost,0);});
}catch(e){console.error('r45_roles',e);}});
