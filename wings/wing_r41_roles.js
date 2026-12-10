/* wing_r41_roles (ריצה 41): מתייוון - "נחיל דבורים" (ev/r41bees, 2 שימושים), מארח - "תרועת חצוצרות" (ev/r41horn),
   סאונד: צרצרים בחוץ (גן, בריכות, יציאות) + תיבת נגינה בקומה השנייה. עלות לפריים: אפס (CSS בזמן הפעלה + טיימר איטי, מכובד השתקה). */
addWing('r41_roles',function(C){try{
  C.feat=C.feat||{};C.feats=C.feats||[];
  function reg(k,t){C.feat['roles_r41_'+k]=t||'roles';C.feats.push('r41:roles-'+k);}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function $(i){return document.getElementById(i);}
  function myTeam(){return C.me&&C.me.id?C.teamOf(C.me.id):null;}
  function tn(f,d,ty,v,w){try{if(typeof tone==='function')tone(f,d,ty,v,w);}catch(e){}}
  function isMuted(){try{return typeof muted==='function'&&muted();}catch(e){return false;}}
  var API=C.roles41=C.roles41||{};
  function tk(){var m=C.me;m.tk=m.tk||{};if(m.tk.r41bees==null)m.tk.r41bees=2;return m.tk;}
  var st=null;function css(){if(st)return;st=el('style',null,'@keyframes r41bz{0%{transform:translate(-12vw,0) rotate(0)}25%{transform:translate(22vw,-9vh) rotate(15deg)}50%{transform:translate(52vw,6vh) rotate(-12deg)}75%{transform:translate(80vw,-7vh) rotate(10deg)}100%{transform:translate(112vw,2vh) rotate(0)}}@keyframes r41hn{0%{transform:translateY(30vh) scale(.4);opacity:0}25%{transform:translateY(0) scale(1.2);opacity:1}60%{transform:translateY(-6vh) scale(1)}100%{transform:translateY(-40vh) scale(.8);opacity:0}}',document.head);}

  /* ---- מתייוון: נחיל דבורים חולף על מסך הקבוצה השנייה (5 שניות, לא חוסם מגע) ---- */
  var bEl=null,bT=0;
  function bees(){try{css();if(bEl&&bEl.parentNode)bEl.parentNode.removeChild(bEl);
    bEl=el('div','position:fixed;inset:0;z-index:62;pointer-events:none;overflow:hidden',null,document.body);
    for(var i=0;i<12;i++)el('div','position:absolute;left:0;top:'+(12+(i*7)%70)+'%;font-size:'+(20+(i%3)*8)+'px;animation:r41bz '+(3.6+(i%4)*.35)+'s linear '+(i*.18)+'s 1 both','🐝',bEl);
    clearTimeout(bT);bT=setTimeout(function(){if(bEl&&bEl.parentNode)bEl.parentNode.removeChild(bEl);bEl=null;},6500);
    for(var j=0;j<10;j++)tn(250+(j%3)*12,.18,'sawtooth',.008,j*.35);}catch(e){}}
  API.bees=bees;
  API.sendBees=function(){var t=myTeam();if(!t)return false;C.pub('ev/r41bees',{t:t,ts:C.nowT()});return true;};
  C.evh.r41bees=function(o){try{var t=myTeam();if(!t||!o||o.t===t)return;bees();C.toast('🐝 נחיל דבורים חולף על המסך! ביזזז!');}catch(e){}};
  reg('tk_bees');

  /* ---- מארח: תרועת חצוצרות - חצוצרות קופצות ותרועה (עולה בקול מכובד השתקה) ---- */
  var hEl=null,hT=0;
  function horn(){try{css();if(hEl&&hEl.parentNode)hEl.parentNode.removeChild(hEl);
    hEl=el('div','position:fixed;inset:0;z-index:62;pointer-events:none;overflow:hidden',null,document.body);
    for(var i=0;i<6;i++)el('div','position:absolute;bottom:8%;left:'+(8+i*16)+'%;font-size:'+(30+(i%2)*10)+'px;animation:r41hn 2.4s ease-out '+(i*.25)+'s 1 both','🎺',hEl);
    clearTimeout(hT);hT=setTimeout(function(){if(hEl&&hEl.parentNode)hEl.parentNode.removeChild(hEl);hEl=null;},5000);
    [[392,0],[392,.18],[392,.36],[523,.6],[392,1.05],[523,1.25],[659,1.7]].forEach(function(p){tn(p[0],.28,'square',.02,p[1]);});}catch(e){}}
  API.horn=horn;
  API.sendHorn=function(){C.pub('ev/r41horn',{ts:C.nowT()});horn();C.showAnn('🎺 המארח מכריז בתרועת חצוצרות!');return true;};
  C.evh.r41horn=function(){try{horn();C.feedLine({e:'🎺',n:'המארח',m:'תרועת חצוצרות בטירה!',t:''});}catch(e){}};
  reg('host_horn');

  /* ---- סאונד: צרצרים בחוץ, תיבת נגינה בקומה השנייה ---- */
  function musicbox(){[[784,0],[659,.3],[523,.6],[659,.9],[784,1.2],[1047,1.5]].forEach(function(p){tn(p[0],.35,'triangle',.012,p[1]);});}
  function upstairs(rm){return /^f2_|floor2/i.test(rm);}
  API.musicbox=function(){musicbox();return true;};
  API.ambient=function(rm){rm=String(rm||'');if(upstairs(rm)){musicbox();return'musicbox';}return'';};
  var aOn=true;API.setAmbient=function(v){aOn=!!v;};
  setInterval(function(){try{if(!aOn||document.hidden||isMuted()||!C.me||!C.me.name)return;
    if(Math.random()<.3)API.ambient((window.curRoom&&window.curRoom.id)||'');}catch(e){}},17000);
  reg('snd_musicbox','snd');

  /* ---- ממשק (כמו r36/r37: מוסיפים לכרטיס אחרי לחיצה על הכפתור) ---- */
  function renderTk(){try{var card=document.querySelector('#tkm .card');if(!card)return;var box=$('tkRoles38');
    if(!box){box=el('div','margin-top:6px',null,card);box.id='tkRoles38';}
    box.textContent='';var c=tk();var msg=$('tkMsg')||el('div');
    var b=el('button','','🐝 נחיל דבורים ('+c.r41bees+')',box);b.className='sm';b.style.cssText='display:block;margin:6px 0;min-height:48px';b.disabled=c.r41bees<=0;
    b.addEventListener('click',function(){if(C.tkCool())return;c.r41bees--;C.saveMe();API.sendBees();msg.textContent='🐝 הנחיל נשלח לקבוצה השנייה.';renderTk();});
  }catch(e){console.error('r41 renderTk',e);}}
  var last=0;
  function renderHost(){try{var card=document.querySelector('#host .card');if(!card||$('hostRoles38'))return;
    var box=el('div','margin-top:8px;border-top:1px solid #8a7a5a;padding-top:6px',null,card);box.id='hostRoles38';
    var msg=el('div','min-height:18px;font-size:13px');
    var b=el('button','','🎺 תרועת חצוצרות',box);b.className='sm';b.style.cssText='display:block;margin:6px 0;min-height:48px';
    b.addEventListener('click',function(){if(Date.now()-last<10000){msg.textContent='חכו כמה שניות.';return;}last=Date.now();API.sendHorn();msg.textContent='🎺 התרועה נשמעה ✓';});
    box.appendChild(msg);
  }catch(e){console.error('r41 renderHost',e);}}
  var tkb=$('tkb'),bh=$('bHost');
  if(tkb)tkb.addEventListener('click',function(){if(C.iAmTraitor())setTimeout(renderTk,0);});
  if(bh)bh.addEventListener('click',function(){if(C.isHost())setTimeout(renderHost,0);});
}catch(e){console.error('r41_roles',e);}});
