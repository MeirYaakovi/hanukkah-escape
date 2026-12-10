/* wing_r49_roles: מתייוון: צבים צועדים בתחתית המסך + כפור שמכסה את שולי המסך. מארח: קשת חנוכה מעל כולם. סאונד: ינשוף רחוק.
   עלות לפריים: אפס (CSS בזמן הפעלה + טיימר איטי). */
addWing('r49_roles',function(C){try{
  C.feat=C.feat||{};C.feats=C.feats||[];
  function reg(k,t){C.feat['roles_r49_'+k]=t||'ui';C.feats.push('r49:roles-'+k);}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function $(i){return document.getElementById(i);}
  function myTeam(){return C.me&&C.me.id?C.teamOf(C.me.id):null;}
  function tn(f,d,ty,v,w){try{if(typeof tone==='function')tone(f,d,ty,v,w);}catch(e){}}
  function isMuted(){try{return typeof muted==='function'&&muted();}catch(e){return false;}}
  var API=C.roles49=C.roles49||{};
  function tk(){var m=C.me;m.tk=m.tk||{};if(m.tk.r49turtle==null)m.tk.r49turtle=2;if(m.tk.r49frost==null)m.tk.r49frost=2;return m.tk;}
  var st=null;function css(){if(st)return;st=el('style',null,'@keyframes r49turtle{0%{transform:translateX(0);opacity:0}8%{opacity:1}92%{opacity:1}100%{transform:translateX(-125vw);opacity:0}}@keyframes r49frost{0%{opacity:0}25%{opacity:1}75%{opacity:1}100%{opacity:0}}@keyframes r49rain{0%{transform:translateY(-30px);opacity:0}15%{opacity:.9}85%{opacity:.9}100%{transform:translateY(0);opacity:0}}',document.head);}
  function rm(e){if(e&&e.parentNode)e.parentNode.removeChild(e);}

  /* ---- מתייוון 1: צבים צועדים לאט בתחתית המסך (8 שניות) ---- */
  var sEl=null,sT=0;
  function turtles(){css();rm(sEl);clearTimeout(sT);
    sEl=el('div','position:fixed;inset:0;z-index:61;pointer-events:none;overflow:hidden',null,document.body);
    for(var i=0;i<4;i++)el('span','position:absolute;right:-60px;bottom:'+(8+i*7)+'%;font-size:'+(30+(i%2)*10)+'px;opacity:0;animation:r49turtle '+(7+i*.5)+'s linear '+(i*.6)+'s 1 both','🐢',sEl);
    tn(220,.12,'sine',.02,0);tn(200,.12,'sine',.02,.5);
    sT=setTimeout(function(){rm(sEl);},10000);}
  API.sendTurtle=function(){var t=myTeam();if(!t)return false;C.pub('ev/r49turtle',{t:t,ts:C.nowT()});return true;};
  C.evh.r49turtle=function(o){try{var t=myTeam();if(!t||o.t===t)return;turtles();C.toast('🐢 צבים צועדים על המסך... לאט לאט.');}catch(e){}};
  reg('tk_turtle');

  /* ---- מתייוון 2: כפור מכסה את שולי המסך (6 שניות) ---- */
  var dEl=null,dT=0;
  function frost(){css();rm(dEl);clearTimeout(dT);
    dEl=el('div','position:fixed;inset:0;z-index:61;pointer-events:none;background:radial-gradient(ellipse at center,rgba(220,240,255,0) 30%,rgba(210,235,255,.55) 70%,rgba(235,247,255,.92) 100%);animation:r49frost 6s ease-in-out 1 both',null,document.body);
    el('span','position:absolute;top:6px;right:10px;font-size:34px','❄️',dEl);el('span','position:absolute;bottom:6px;left:10px;font-size:34px','❄️',dEl);
    tn(1500,.08,'sine',.02,0);tn(1900,.08,'sine',.02,.12);tn(1700,.1,'sine',.02,.3);
    dT=setTimeout(function(){rm(dEl);},6300);}
  API.sendFrost=function(){var t=myTeam();if(!t)return false;C.pub('ev/r49frost',{t:t,ts:C.nowT()});return true;};
  C.evh.r49frost=function(o){try{var t=myTeam();if(!t||o.t===t)return;frost();C.toast('❄️ כפור מכסה את המסך!');}catch(e){}};
  reg('tk_frost');

  /* ---- מארח: קשת חנוכה וגשם סופגניות-כוכבים אצל כולם ---- */
  var vEl=null,vT=0;
  function rainbow(){css();rm(vEl);clearTimeout(vT);
    vEl=el('div','position:fixed;left:0;right:0;top:0;height:44vh;z-index:62;pointer-events:none;overflow:hidden',null,document.body);
    var cols=['#e53935','#fb8c00','#fdd835','#43a047','#1e88e5','#8e24aa'];
    for(var i=0;i<6;i++){var s=90-i*10;el('div','position:absolute;left:50%;top:6vh;width:'+s+'vw;height:'+s+'vw;margin-left:-'+(s/2)+'vw;border-radius:50%;border:2.2vw solid '+cols[i]+';opacity:0;animation:r49rain 7s ease-in-out '+(i*.25)+'s 1 both',null,vEl);}
    [523,587,659,698,784].forEach(function(f,i){tn(f,.3,'sine',.02,i*.2);});
    vT=setTimeout(function(){rm(vEl);},9000);}
  API.sendRainbow=function(){C.pub('ev/r49rainbow',{ts:C.nowT()});rainbow();C.showAnn('🌈 המארח פורש קשת מעל הטירה!');return true;};
  C.evh.r49rainbow=function(){try{rainbow();C.feedLine({e:'🌈',n:'המארח',m:'קשת חנוכה נפרשת מעל הטירה',t:''});}catch(e){}};
  reg('host_rainbow');

  /* ---- סאונד: ינשוף רחוק ---- */
  API.hoot=function(){[[392,0],[392,.5],[330,1]].forEach(function(p){tn(p[0],.35,'sine',.012,p[1]);});return true;};
  setInterval(function(){try{if(document.hidden||isMuted()||!C.me||!C.me.name)return;if(Math.random()<.3)API.hoot();}catch(e){}},21000);
  reg('snd_hoot','snd');

  /* ---- ממשק ---- */
  function renderTk(){try{var card=document.querySelector('#tkm .card');if(!card)return;var box=$('tkRoles49');
    if(!box){box=el('div','margin-top:6px',null,card);box.id='tkRoles49';}
    box.textContent='';var c=tk();var msg=$('tkMsg')||el('div');
    var b=el('button','','🐢 צבים ('+c.r49turtle+')',box);b.className='sm';b.style.cssText='display:block;margin:6px 0';b.disabled=c.r49turtle<=0;
    b.addEventListener('click',function(){if(C.tkCool())return;c.r49turtle--;C.saveMe();API.sendTurtle();msg.textContent='🐢 צבים נשלחו לקבוצה השנייה.';renderTk();});
    var d=el('button','','❄️ כפור ('+c.r49frost+')',box);d.className='sm';d.style.cssText='display:block;margin:6px 0';d.disabled=c.r49frost<=0;
    d.addEventListener('click',function(){if(C.tkCool())return;c.r49frost--;C.saveMe();API.sendFrost();msg.textContent='❄️ כפור נשלח לקבוצה השנייה.';renderTk();});
  }catch(e){console.error('r49 renderTk',e);}}
  var last=0;
  function hcool(msg){if(Date.now()-last<8000){msg.textContent='חכו '+Math.ceil((8000-(Date.now()-last))/1000)+' שניות.';return true;}last=Date.now();return false;}
  function renderHost(){try{var card=document.querySelector('#host .card');if(!card||$('hostRoles49'))return;
    var box=el('div','margin-top:8px;border-top:1px solid #8a7a5a;padding-top:6px',null,card);box.id='hostRoles49';
    var msg=el('div','min-height:18px;font-size:13px');
    var b=el('button','','🌈 קשת חנוכה',box);b.className='sm';b.style.cssText='display:block;margin:6px 0';
    b.addEventListener('click',function(){if(hcool(msg))return;API.sendRainbow();msg.textContent='🌈 הקשת נפרשת ✓';});
    box.appendChild(msg);
  }catch(e){console.error('r49 renderHost',e);}}
  var tkb=$('tkb'),bh=$('bHost');
  if(tkb)tkb.addEventListener('click',function(){if(C.iAmTraitor())setTimeout(renderTk,0);});
  if(bh)bh.addEventListener('click',function(){if(C.isHost())setTimeout(renderHost,0);});
}catch(e){console.error('r49_roles',e);}});
