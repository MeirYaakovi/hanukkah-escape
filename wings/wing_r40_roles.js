/* wing_r40_roles: מתייוון: כתמי דיו על המסך של הקבוצה השנייה. מארח: בלונים לכולם.
   סאונד: קוקיה בשעון (אולם וקומה 1), חריקת עכבר (מרתף ומחסנים). עלות לפריים: אפס (CSS בזמן הפעלה + טיימר איטי). */
addWing('r40_roles',function(C){try{
  C.feat=C.feat||{};C.feats=C.feats||[];
  function reg(k,t){C.feat['roles_r40_'+k]=t||'ui';C.feats.push('r40:roles-'+k);}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function $(i){return document.getElementById(i);}
  function myTeam(){return C.me&&C.me.id?C.teamOf(C.me.id):null;}
  function tn(f,d,ty,v,w){try{if(typeof tone==='function')tone(f,d,ty,v,w);}catch(e){}}
  function isMuted(){try{return typeof muted==='function'&&muted();}catch(e){return false;}}
  var API=C.roles40=C.roles40||{};
  function tk(){var m=C.me;m.tk=m.tk||{};if(m.tk.r40ink==null)m.tk.r40ink=2;return m.tk;}
  var st=null;function css(){if(st)return;st=el('style',null,'@keyframes r40ink{0%{transform:scale(0);opacity:0}15%{opacity:.9}70%{opacity:.85}100%{transform:scale(1.15);opacity:0}}@keyframes r40bal{0%{transform:scale(.1);opacity:0}15%{opacity:1}100%{transform:scale(1.6);opacity:0}}',document.head);}

  /* ---- מתייוון: כתמי דיו על המסך של הקבוצה השנייה (6 שניות, לא חוסם לחיצות) ---- */
  var bEl=null,bT=0;
  function ink(){css();if(bEl&&bEl.parentNode)bEl.parentNode.removeChild(bEl);clearTimeout(bT);
    bEl=el('div','position:fixed;inset:0;z-index:61;pointer-events:none;overflow:hidden',null,document.body);
    for(var i=0;i<8;i++)el('span','position:absolute;left:'+(5+(i*37)%80)+'%;top:'+(8+(i*23)%70)+'%;width:'+(70+(i%3)*45)+'px;height:'+(60+(i%4)*35)+'px;border-radius:'+(40+(i%3)*10)+'% '+(60-(i%3)*8)+'% 50% 45%;background:radial-gradient(#06021a,#1a0d3a);opacity:0;animation:r40ink 6s ease-out '+(i*.3)+'s 1 both',null,bEl);
    [300,240,190].forEach(function(f,i){tn(f,.15,'sine',.03,i*.2);});
    bT=setTimeout(function(){if(bEl&&bEl.parentNode)bEl.parentNode.removeChild(bEl);},8600);}
  API.sendInk=function(){var t=myTeam();if(!t)return false;C.pub('ev/r40ink',{t:t,ts:C.nowT()});return true;};
  C.evh.r40ink=function(o){try{var t=myTeam();if(!t||o.t===t)return;ink();C.toast('🖋️ כתמי דיו נשפכו על המסך!');}catch(e){}};
  reg('tk_ink');

  /* ---- מארח: בלונים לכולם ---- */
  var dEl=null,dT=0;
  function balloons(){css();if(dEl&&dEl.parentNode)dEl.parentNode.removeChild(dEl);clearTimeout(dT);
    dEl=el('div','position:fixed;inset:0;z-index:62;pointer-events:none;overflow:hidden',null,document.body);
    var em=['🎈','🎉','🎊'];
    for(var i=0;i<7;i++){el('span','position:absolute;left:'+(8+(i*29)%78)+'%;top:'+(10+(i*17)%45)+'%;font-size:'+(40+(i%3)*14)+'px;opacity:0;animation:r40bal 1.6s ease-out '+(i*.5)+'s 1 both',em[i%3],dEl);
      tn(140+i*20,.25,'sawtooth',.02,i*.5);tn(900+i*60,.12,'triangle',.012,i*.5+.12);}
    dT=setTimeout(function(){if(dEl&&dEl.parentNode)dEl.parentNode.removeChild(dEl);},5200);}
  API.sendBalloons=function(){C.pub('ev/r40bal',{ts:C.nowT()});balloons();C.showAnn('🎈 המארח משחרר בלונים חגיגיים בטירה!');return true;};
  C.evh.r40bal=function(){try{balloons();C.feedLine({e:'🎈',n:'המארח',m:'בלונים, חנוכה שמח!',t:''});}catch(e){}};
  reg('host_balloons');

  /* ---- סאונד 1: קוקיה בשעון ---- */
  API.cuckoo=function(){[0,.5].forEach(function(w){tn(780,.14,'sine',.03,w);tn(620,.18,'sine',.03,w+.16);});return true;};
  /* ---- סאונד 2: חריקת עכבר ---- */
  API.squeak=function(){tn(2400,.05,'square',.006,0);tn(3000,.06,'square',.005,.09);tn(2600,.05,'square',.005,.5);return true;};
  var on=true;API.setAmbient=function(v){on=!!v;};
  setInterval(function(){try{if(!on||document.hidden||isMuted()||!C.me||!C.me.name)return;
    var rm=String((window.curRoom&&window.curRoom.id)||'');
    if(/^(hall|f1_|lobby|salon)/.test(rm)&&Math.random()<.2)API.cuckoo();
    else if(/^(b_|basement)/.test(rm)&&Math.random()<.3)API.squeak();}catch(e){}},19000);
  reg('snd_cuckoo','snd');reg('snd_squeak','snd');

  /* ---- ממשק ---- */
  function renderTk(){try{var card=document.querySelector('#tkm .card');if(!card)return;var box=$('tkRoles40');
    if(!box){box=el('div','margin-top:6px',null,card);box.id='tkRoles40';}
    box.textContent='';var c=tk();var msg=$('tkMsg')||el('div');
    var b=el('button','','🖋️ כתמי דיו ('+c.r40ink+')',box);b.className='sm';b.style.cssText='display:block;margin:6px 0';b.disabled=c.r40ink<=0;
    b.addEventListener('click',function(){if(C.tkCool())return;c.r40ink--;C.saveMe();API.sendInk();msg.textContent='🖋️ כתמי דיו נשלחו לקבוצה השנייה.';renderTk();});
  }catch(e){console.error('r40 renderTk',e);}}
  var last=0;
  function hcool(msg){if(Date.now()-last<8000){msg.textContent='חכו '+Math.ceil((8000-(Date.now()-last))/1000)+' שניות.';return true;}last=Date.now();return false;}
  function renderHost(){try{var card=document.querySelector('#host .card');if(!card||$('hostRoles40'))return;
    var box=el('div','margin-top:8px;border-top:1px solid #8a7a5a;padding-top:6px',null,card);box.id='hostRoles40';
    var msg=el('div','min-height:18px;font-size:13px');
    var b=el('button','','🎈 בלונים',box);b.className='sm';b.style.cssText='display:block;margin:6px 0';
    b.addEventListener('click',function(){if(hcool(msg))return;API.sendBalloons();msg.textContent='🎈 הבלונים משתחררים ✓';});
    box.appendChild(msg);
  }catch(e){console.error('r40 renderHost',e);}}
  var tkb=$('tkb'),bh=$('bHost');
  if(tkb)tkb.addEventListener('click',function(){if(C.iAmTraitor())setTimeout(renderTk,0);});
  if(bh)bh.addEventListener('click',function(){if(C.isHost())setTimeout(renderHost,0);});
}catch(e){console.error('r40_roles',e);}});
