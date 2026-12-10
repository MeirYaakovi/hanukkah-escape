/* wing_r38_roles: מתייוון: סופת שלג על המסך של הקבוצה השנייה (2 שימושים). מארח: זיקוקי חנוכה.
   סאונד: צרצרים בגן, תקתוק שעון בלובי/ארכיון/סטודיו. עלות לפריים: אפס (CSS בזמן הפעלה + טיימר איטי). */
addWing('r38_roles',function(C){try{
  C.feat=C.feat||{};C.feats=C.feats||[];
  function reg(k,t){C.feat['roles_r38_'+k]=t||'ui';C.feats.push('r38:roles-'+k);}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function $(i){return document.getElementById(i);}
  function myTeam(){return C.me&&C.me.id?C.teamOf(C.me.id):null;}
  function tn(f,d,ty,v,w){try{if(typeof tone==='function')tone(f,d,ty,v,w);}catch(e){}}
  function isMuted(){try{return typeof muted==='function'&&muted();}catch(e){return false;}}
  var API=C.roles38=C.roles38||{};
  function tk(){var m=C.me;m.tk=m.tk||{};if(m.tk.r38snow==null)m.tk.r38snow=2;return m.tk;}
  var st=null;function css(){if(st)return;st=el('style',null,'@keyframes r38sn{0%{transform:translateY(-8vh) translateX(0);opacity:0}12%{opacity:1}100%{transform:translateY(110vh) translateX(9vw);opacity:0}}@keyframes r38fog{0%{opacity:0}20%{opacity:.55}80%{opacity:.55}100%{opacity:0}}@keyframes r38fw{0%{transform:scale(.1);opacity:0}15%{opacity:1}100%{transform:scale(1.6);opacity:0}}',document.head);}

  /* ---- מתייוון: סופת שלג על המסך של הקבוצה השנייה (6 שניות, לא חוסם לחיצות) ---- */
  var sEl=null,sT=0;
  function snow(){css();if(sEl&&sEl.parentNode)sEl.parentNode.removeChild(sEl);clearTimeout(sT);
    sEl=el('div','position:fixed;inset:0;z-index:61;pointer-events:none;overflow:hidden',null,document.body);
    el('div','position:absolute;inset:0;background:rgba(225,238,255,.55);animation:r38fog 6s ease-in-out 1 both',null,sEl);
    for(var i=0;i<22;i++)el('span','position:absolute;top:0;left:'+(i*4.6)+'%;font-size:'+(14+(i%4)*7)+'px;opacity:0;animation:r38sn '+(2.4+(i%5)*.45)+'s linear '+((i%7)*.35)+'s 1 both',i%3?'❄':'❅',sEl);
    [1200,1000,800,1100].forEach(function(f,i){tn(f,.25,'sine',.012,i*.2);});
    sT=setTimeout(function(){if(sEl&&sEl.parentNode)sEl.parentNode.removeChild(sEl);},6800);}
  API.sendSnow=function(){var t=myTeam();if(!t)return false;C.pub('ev/r38snow',{t:t,ts:C.nowT()});return true;};
  C.evh.r38snow=function(o){try{var t=myTeam();if(!t||o.t===t)return;snow();C.toast('❄️ סופת שלג פוקדת את הטירה!');}catch(e){}};
  API.snow=snow;
  reg('tk_snow');

  /* ---- מארח: זיקוקי חנוכה לכולם ---- */
  var fEl=null,fT=0;
  function fireworks(){css();if(fEl&&fEl.parentNode)fEl.parentNode.removeChild(fEl);clearTimeout(fT);
    fEl=el('div','position:fixed;inset:0;z-index:62;pointer-events:none;overflow:hidden',null,document.body);
    var cols=['#ffd54a','#4fc3f7','#ff7ab8','#9be564','#fff'];
    for(var i=0;i<6;i++)el('span','position:absolute;top:'+(10+(i*37)%45)+'%;left:'+(8+i*15)+'%;font-size:'+(44+(i%3)*14)+'px;opacity:0;color:'+cols[i%5]+';animation:r38fw 1.6s ease-out '+(i*.55)+'s 1 both','✺',fEl);
    for(var j=0;j<6;j++){tn(180+j*40,.12,'sawtooth',.02,j*.55);tn(900+j*80,.2,'triangle',.012,j*.55+.15);}
    fT=setTimeout(function(){if(fEl&&fEl.parentNode)fEl.parentNode.removeChild(fEl);},5200);}
  API.sendFireworks=function(){C.pub('ev/r38fireworks',{ts:C.nowT()});fireworks();C.showAnn('🎆 המארח משגר זיקוקי חנוכה מעל הטירה!');return true;};
  C.evh.r38fireworks=function(){try{fireworks();C.feedLine({e:'🎆',n:'המארח',m:'זיקוקים, חג אורים שמח!',t:''});}catch(e){}};
  API.fireworks=fireworks;
  reg('host_fireworks');

  /* ---- סאונד 1: צרצרים בגן ---- */
  API.crickets=function(){[0,.18,.36,.9,1.08,1.26].forEach(function(w){tn(4200,.05,'sine',.006,w);tn(4400,.04,'sine',.004,w+.07);});return true;};
  /* ---- סאונד 2: תקתוק שעון ---- */
  API.tick=function(){for(var i=0;i<6;i++){tn(i%2?700:900,.025,'square',.006,i*.5);}return true;};
  var on=true;API.setAmbient=function(v){on=!!v;};
  setInterval(function(){try{if(!on||document.hidden||isMuted()||!C.me||!C.me.name)return;
    var rm=String((window.curRoom&&window.curRoom.id)||'');
    if(/^g_/.test(rm)&&Math.random()<.3)API.crickets();
    else if(/^(hall|archive|studio)/.test(rm)&&Math.random()<.25)API.tick();}catch(e){}},13000);
  reg('snd_crickets','snd');reg('snd_tick','snd');

  /* ---- ממשק ---- */
  function renderTk(){try{var card=document.querySelector('#tkm .card');if(!card)return;var box=$('tkRoles38');
    if(!box){box=el('div','margin-top:6px',null,card);box.id='tkRoles38';}
    box.textContent='';var c=tk();var msg=$('tkMsg')||el('div');
    var b=el('button','','❄️ סופת שלג ('+c.r38snow+')',box);b.className='sm';b.style.cssText='display:block;margin:6px 0';b.disabled=c.r38snow<=0;
    b.addEventListener('click',function(){if(C.tkCool())return;c.r38snow--;C.saveMe();API.sendSnow();msg.textContent='❄️ סופת שלג נשלחה לקבוצה השנייה.';renderTk();});
  }catch(e){console.error('r38 renderTk',e);}}
  var last=0;
  function hcool(msg){if(Date.now()-last<8000){msg.textContent='חכו '+Math.ceil((8000-(Date.now()-last))/1000)+' שניות.';return true;}last=Date.now();return false;}
  function renderHost(){try{var card=document.querySelector('#host .card');if(!card||$('hostRoles38'))return;
    var box=el('div','margin-top:8px;border-top:1px solid #8a7a5a;padding-top:6px',null,card);box.id='hostRoles38';
    var msg=el('div','min-height:18px;font-size:13px');
    var b=el('button','','🎆 זיקוקי חנוכה',box);b.className='sm';b.style.cssText='display:block;margin:6px 0';
    b.addEventListener('click',function(){if(hcool(msg))return;API.sendFireworks();msg.textContent='🎆 הזיקוקים משוגרים ✓';});
    box.appendChild(msg);
  }catch(e){console.error('r38 renderHost',e);}}
  var tkb=$('tkb'),bh=$('bHost');
  if(tkb)tkb.addEventListener('click',function(){if(C.iAmTraitor())setTimeout(renderTk,0);});
  if(bh)bh.addEventListener('click',function(){if(C.isHost())setTimeout(renderHost,0);});
}catch(e){console.error('r38_roles',e);}});
