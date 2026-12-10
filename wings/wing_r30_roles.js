/* wing_r30_roles (ריצה 27): יכולת מתייוון (מראה הפוכה), יכולת מארח (אור זהב מפתיע), 2 סאונדים (רתיחת סיר במטבח, רשרוש דפים בספרייה/חדר עיון).
   עלות לפריים: אפס (CSS בזמן הפעלה + טיימרים איטיים, מכובד השתקה). */
addWing('r30_roles',function(C){try{
  C.feat=C.feat||{};C.feats=C.feats||[];
  function reg(k,t){C.feat['roles_r30_'+k]=t||'roles';C.feats.push('r30:roles-'+k);}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function $(i){return document.getElementById(i);}
  function myTeam(){return C.me&&C.me.id?C.teamOf(C.me.id):null;}
  function tn(f,d,ty,v,w){try{if(typeof tone==='function')tone(f,d,ty,v,w);}catch(e){}}
  function isMuted(){try{return typeof muted==='function'&&muted();}catch(e){return false;}}
  var API=C.roles30=C.roles30||{};
  function tk(){var m=C.me;m.tk=m.tk||{};if(m.tk.r30mirror==null)m.tk.r30mirror=2;return m.tk;}
  var st=null;function css(){if(st)return;st=el('style',null,'@keyframes r30glow{0%{opacity:0}25%{opacity:1}75%{opacity:.9}100%{opacity:0}}@keyframes r30spark{0%{transform:translateY(0) scale(.6);opacity:0}20%{opacity:1}100%{transform:translateY(-40vh) scale(1.2);opacity:0}}',document.head);}

  /* ---- מתייוון: מראה הפוכה - תצוגת התלת-ממד של הקבוצה השנייה מתהפכת אופקית ל-5 שניות ---- */
  var mT=0,mCv=null;
  function mirror(){try{var cv=document.querySelector('canvas');if(!cv)return;mCv=cv;cv.style.transform='scaleX(-1)';
    clearTimeout(mT);mT=setTimeout(function(){if(mCv)mCv.style.transform='';mCv=null;},5000);
    [880,740,620,520].forEach(function(f,j){tn(f,.12,'sawtooth',.03,j*.1);});}catch(e){}}
  API.mirror=mirror;
  API.sendMirror=function(){var t=myTeam();if(!t)return false;C.pub('ev/r30mirror',{t:t,ts:C.nowT()});return true;};
  C.evh.r30mirror=function(o){try{var t=myTeam();if(!t||o.t===t)return;mirror();C.toast('🪞 העולם התהפך! הכל במראה!');}catch(e){}};
  reg('tk_mirror');

  /* ---- מארח: אור זהב - זוהר חם ופעמוני חג לכולם ---- */
  var gBox=null,gT=0;
  function glow(){css();if(gBox&&gBox.parentNode)gBox.parentNode.removeChild(gBox);
    gBox=el('div','position:fixed;inset:0;z-index:62;pointer-events:none;overflow:hidden;background:radial-gradient(ellipse at center,rgba(255,215,100,.38),rgba(255,170,40,.12) 60%,rgba(0,0,0,0) 80%);animation:r30glow 4.5s ease-in-out 1 both',null,document.body);
    for(var i=0;i<8;i++)el('div','position:absolute;bottom:12%;left:'+(8+i*11)+'%;font-size:'+(22+(i%3)*6)+'px;animation:r30spark '+(3+(i%3)*.5)+'s ease-out '+(i*.25)+'s 1 both','✨',gBox);
    clearTimeout(gT);gT=setTimeout(function(){if(gBox&&gBox.parentNode)gBox.parentNode.removeChild(gBox);gBox=null;},6500);
    [1047,1319,1568,2093].forEach(function(f,j){tn(f,.4,'sine',.04,j*.22);});}
  API.glow=glow;
  API.sendGlow=function(){C.pub('ev/r30glow',{ts:C.nowT()});glow();C.showAnn('✨ המארח מדליק אור זהב של חנוכה!');return true;};
  C.evh.r30glow=function(){try{glow();C.feedLine({e:'✨',n:'המארח',m:'אור זהב של חנוכה!',t:''});}catch(e){}};
  reg('host_glow');

  /* ---- סאונד 1: סיר רותח (מטבח, דוד, כביסה) ---- */
  function bubbles(){for(var i=0;i<7;i++){var f=180+Math.random()*160;tn(f,.07,'sine',.02,i*.22+Math.random()*.1);tn(f*2,.04,'sine',.01,i*.22+.06);}}
  API.bubbles=function(){bubbles();return true;};
  var bOn=true;API.setBubbles=function(v){bOn=!!v;};
  setInterval(function(){try{if(!bOn||document.hidden||isMuted()||!C.me||!C.me.name)return;
    var rm=String((window.curRoom&&window.curRoom.id)||'');if(!/kitchen|cook|pantry|bak|b_boiler|b_laundry/i.test(rm))return;if(Math.random()<.4)bubbles();}catch(e){}},12000);
  reg('snd_bubbles','snd');

  /* ---- סאונד 2: רשרוש דפי ספר ---- */
  function pages(){for(var i=0;i<5;i++){tn(3400+i*200,.05,'sawtooth',.006,i*.07);tn(2200-i*150,.05,'sawtooth',.005,i*.07+.03);}}
  API.pages=function(){pages();return true;};
  var pOn=true;API.setPages=function(v){pOn=!!v;};
  setInterval(function(){try{if(!pOn||document.hidden||isMuted()||!C.me||!C.me.name)return;
    var rm=String((window.curRoom&&window.curRoom.id)||'');if(!/lib|study|archive|read|book|scroll|genizah/i.test(rm))return;if(Math.random()<.35)pages();}catch(e){}},14000);
  reg('snd_pages','snd');

  /* ---- ממשק ---- */
  function renderTk(){try{var card=document.querySelector('#tkm .card');if(!card)return;var box=$('tkRoles27');
    if(!box){box=el('div','margin-top:6px',null,card);box.id='tkRoles27';}
    box.textContent='';var c=tk();var msg=$('tkMsg')||el('div');
    var b=el('button','','🪞 מראה הפוכה לקבוצה השנייה ('+c.r30mirror+')',box);b.className='sm';b.style.cssText='display:block;margin:6px 0;min-height:48px';b.disabled=c.r30mirror<=0;
    b.addEventListener('click',function(){if(C.tkCool())return;c.r30mirror--;C.saveMe();API.sendMirror();msg.textContent='🪞 המסך של הקבוצה השנייה התהפך.';renderTk();});
  }catch(e){console.error('r30 renderTk',e);}}
  var last=0;
  function renderHost(){try{var card=document.querySelector('#host .card');if(!card||$('hostRoles27'))return;
    var box=el('div','margin-top:8px;border-top:1px solid #8a7a5a;padding-top:6px',null,card);box.id='hostRoles27';
    var msg=el('div','min-height:18px;font-size:13px');
    var b=el('button','','✨ אור זהב',box);b.className='sm';b.style.cssText='display:block;margin:6px 0;min-height:48px';
    b.addEventListener('click',function(){if(Date.now()-last<9000){msg.textContent='חכו כמה שניות.';return;}last=Date.now();API.sendGlow();msg.textContent='✨ האור הוזהב ✓';});
    box.appendChild(msg);
  }catch(e){console.error('r30 renderHost',e);}}
  var tkb=$('tkb'),bh=$('bHost');
  if(tkb)tkb.addEventListener('click',function(){if(C.iAmTraitor())setTimeout(renderTk,0);});
  if(bh)bh.addEventListener('click',function(){if(C.isHost())setTimeout(renderHost,0);});
}catch(e){console.error('r30_roles',e);}});
