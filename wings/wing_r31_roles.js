/* wing_r31_roles (ריצה 29): מתייוון: רוח רפאים שצפה על מסך הקבוצה השנייה. מארח: ינשוף שליח חולף מעל המסך של כולם. סאונד: רוח בעליית הגג, טפטוף במרתף.
   עלות לפריים: אפס (CSS בזמן הפעלה + טיימר איטי). */
addWing('r31_roles',function(C){try{
  C.feat=C.feat||{};C.feats=C.feats||[];
  function reg(k,t){C.feat['roles_r31_'+k]=t||'ui';C.feats.push('r31:roles-'+k);}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function $(i){return document.getElementById(i);}
  function myTeam(){return C.me&&C.me.id?C.teamOf(C.me.id):null;}
  function tn(f,d,ty,v,w){try{if(typeof tone==='function')tone(f,d,ty,v,w);}catch(e){}}
  function isMuted(){try{return typeof muted==='function'&&muted();}catch(e){return false;}}
  var API=C.roles31=C.roles31||{};
  function tk(){var m=C.me;m.tk=m.tk||{};if(m.tk.r31ghost==null)m.tk.r31ghost=2;return m.tk;}
  var st=null;function css(){if(st)return;st=el('style',null,'@keyframes r31gh{0%{opacity:0;transform:translate(0,0) scale(.6)}15%{opacity:.8}50%{transform:translate(-45vw,-8vh) scale(1.3)}85%{opacity:.7}100%{opacity:0;transform:translate(-90vw,6vh) scale(.8)}}@keyframes r31ow{0%{transform:translateX(0) translateY(0)}25%{transform:translateX(-30vw) translateY(-6vh)}50%{transform:translateX(-60vw) translateY(4vh)}75%{transform:translateX(-90vw) translateY(-5vh)}100%{transform:translateX(-125vw) translateY(0)}}',document.head);}

  /* ---- מתייוון: רוח רפאים חולפת על המסך של הקבוצה השנייה (7 שניות, לא חוסמת לחיצות) ---- */
  var gEl=null,gT=0;
  function ghost(){css();if(gEl&&gEl.parentNode)gEl.parentNode.removeChild(gEl);clearTimeout(gT);
    gEl=el('div','position:fixed;inset:0;z-index:61;pointer-events:none;overflow:hidden',null,document.body);
    el('span','position:absolute;right:-12vw;top:34%;font-size:96px;line-height:1;filter:drop-shadow(0 0 14px #cfe;);animation:r31gh 7s ease-in-out 1 both','👻',gEl);
    [330,300,270,240].forEach(function(f,i){tn(f,.5,'sine',.025,i*.45);});
    gT=setTimeout(function(){if(gEl&&gEl.parentNode)gEl.parentNode.removeChild(gEl);},7300);}
  API.sendGhost=function(){var t=myTeam();if(!t)return false;C.pub('ev/r31ghost',{t:t,ts:C.nowT()});return true;};
  C.evh.r31ghost=function(o){try{var t=myTeam();if(!t||o.t===t)return;ghost();C.toast('👻 רוח רפאים חולפת במסך... בוּ!');}catch(e){}};
  reg('tk_ghost');

  /* ---- מארח: ינשוף שליח חולף על המסך של כולם ---- */
  var oEl=null,oT=0;
  function owl(){css();if(oEl&&oEl.parentNode)oEl.parentNode.removeChild(oEl);clearTimeout(oT);
    oEl=el('div','position:fixed;right:-18vw;top:18%;z-index:62;pointer-events:none;font-size:64px;line-height:1;white-space:nowrap;animation:r31ow 5.5s linear 1 both',null,document.body);
    el('span','','🦉',oEl);el('span','font-size:34px;margin-inline-start:6px','📜',oEl);
    [392,523,659].forEach(function(f,i){tn(f,.25,'triangle',.03,i*.25);});
    oT=setTimeout(function(){if(oEl&&oEl.parentNode)oEl.parentNode.removeChild(oEl);},5800);}
  API.sendOwl=function(){C.pub('ev/r31owl',{ts:C.nowT()});owl();C.showAnn('🦉 ינשוף שליח מביא מכתב מהמארח!');return true;};
  C.evh.r31owl=function(){try{owl();C.feedLine({e:'🦉',n:'המארח',m:'ינשוף שליח חלף מעל הטירה עם מכתב: "המשיכו לחפש!"',t:''});}catch(e){}};
  reg('host_owl');

  /* ---- סאונד 1: רוח שורקת בעליית הגג ---- */
  API.wind=function(){[500,560,620,580,520].forEach(function(f,i){tn(f,.35,'sine',.012,i*.28);});return true;};
  /* ---- סאונד 2: טפטוף מים במרתף ---- */
  API.drip=function(){tn(1500,.05,'sine',.02,0);tn(900,.08,'sine',.015,.06);return true;};
  setInterval(function(){try{if(document.hidden||isMuted()||!C.me||!C.me.name)return;
    var rm=String((window.curRoom&&window.curRoom.id)||'');
    if(/^attic_/.test(rm)&&Math.random()<.35)API.wind();
    else if(/^b_|^basement/.test(rm)&&Math.random()<.4)API.drip();}catch(e){}},4300);
  reg('snd_wind');reg('snd_drip');

  /* ---- ממשק ---- */
  function renderTk(){try{var card=document.querySelector('#tkm .card');if(!card)return;var box=$('tkRoles31');
    if(!box){box=el('div','margin-top:6px',null,card);box.id='tkRoles31';}
    box.textContent='';var c=tk();var msg=$('tkMsg')||el('div');
    var b=el('button','','👻 רוח רפאים ('+c.r31ghost+')',box);b.className='sm';b.style.cssText='display:block;margin:6px 0';b.disabled=c.r31ghost<=0;
    b.addEventListener('click',function(){if(C.tkCool())return;c.r31ghost--;C.saveMe();API.sendGhost();msg.textContent='👻 רוח רפאים נשלחה לקבוצה השנייה.';renderTk();});
  }catch(e){console.error('r31 renderTk',e);}}
  var last=0;
  function hcool(msg){if(Date.now()-last<8000){msg.textContent='חכו '+Math.ceil((8000-(Date.now()-last))/1000)+' שניות.';return true;}last=Date.now();return false;}
  function renderHost(){try{var card=document.querySelector('#host .card');if(!card||$('hostRoles31'))return;
    var box=el('div','margin-top:8px;border-top:1px solid #8a7a5a;padding-top:6px',null,card);box.id='hostRoles31';
    var msg=el('div','min-height:18px;font-size:13px');
    var b=el('button','','🦉 ינשוף שליח',box);b.className='sm';b.style.cssText='display:block;margin:6px 0';
    b.addEventListener('click',function(){if(hcool(msg))return;API.sendOwl();msg.textContent='🦉 הינשוף יצא לדרך ✓';});
    box.appendChild(msg);
  }catch(e){console.error('r31 renderHost',e);}}
  var tkb=$('tkb'),bh=$('bHost');
  if(tkb)tkb.addEventListener('click',function(){if(C.iAmTraitor())setTimeout(renderTk,0);});
  if(bh)bh.addEventListener('click',function(){if(C.isHost())setTimeout(renderHost,0);});
}catch(e){console.error('r31_roles',e);}});
