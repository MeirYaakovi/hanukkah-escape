/* wing_r113_roles: מתייוון: "🍉 אבטיח מתגלגל" (ev/r113melon) + "🧩 חלקי פאזל" (ev/r113puzzle). מארח: "🎺 תרועת חצוצרות" (ev/r113horns) + "🧁 מגש מאפים" (ev/r113tray).
   סאונד: שעון סבא רחוק (tick-tock + פעמה) בהיכל/ארכיון/מגדל, מושתק לפי מרחק. ביצועים: תקרת שכבות אפקט (ראו API.capLayers). */
addWing('r113_roles',function(C){try{
  C.feat=C.feat||{};C.feats=C.feats||[];
  function reg(k,t){C.feat['roles_r113_'+k]=t||'ui';C.feats.push('r113:roles-'+k);}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function $(i){return document.getElementById(i);}
  function myTeam(){return C.me&&C.me.id?C.teamOf(C.me.id):null;}
  function tn(f,d,ty,v,w){try{if(typeof tone==='function')tone(f,d,ty,v,w);}catch(e){}}
  function isMuted(){try{return typeof muted==='function'&&muted();}catch(e){return false;}}
  var API=C.roles113=C.roles113||{};
  function tk(){var m=C.me;m.tk=m.tk||{};if(m.tk.r113melon==null)m.tk.r113melon=2;if(m.tk.r113puzzle==null)m.tk.r113puzzle=2;return m.tk;}
  function css(){if($('r113css'))return;var s=el('style',null,'@keyframes r113melon{0%{transform:translateX(-30vw) rotate(0)}100%{transform:translateX(130vw) rotate(1130deg)}}@keyframes r113fall{0%{transform:translateY(-20vh) rotate(0);opacity:0}10%{opacity:1}100%{transform:translateY(110vh) rotate(360deg);opacity:1}}@keyframes r113horn{0%{transform:translateY(40vh) scale(.5);opacity:0}15%{transform:translateY(0) scale(1.1);opacity:1}25%,80%{transform:translateY(0) scale(1);opacity:1}100%{transform:translateY(40vh);opacity:0}}@keyframes r113tray{0%{transform:translateX(120vw)}100%{transform:translateX(-120vw)}}@keyframes r113fade{0%{opacity:0}12%{opacity:1}85%{opacity:1}100%{opacity:0}}',document.head);s.id='r113css';}
  function rm(e){if(e&&e.parentNode)e.parentNode.removeChild(e);}
  var ALL=['r113melon','r113puzzle','r113horns','r113tray'];
  function layer(id,z){var o=$(id);rm(o);o=el('div','position:fixed;inset:0;z-index:'+z+';pointer-events:none;overflow:hidden;contain:strict',null,document.body);o.id=id;return o;}
  var T={};function later(k,fn,ms){clearTimeout(T[k]);T[k]=setTimeout(fn,ms);}

  /* ---- מתייוון 1: אבטיח מתגלגל לאורך תחתית המסך (6 שניות) ---- */
  function melon(){css();var L=layer('r113melon',63);
    el('div','position:absolute;bottom:6%;left:0;font-size:min(30vw,130px);will-change:transform;animation:r113melon 6s linear 1 both','🍉',L);
    tn(130,.5,'sine',.006,0);tn(150,.5,'sine',.006,1.4);tn(170,.5,'sine',.006,2.8);
    later('r113melon',function(){rm($('r113melon'));},6600);}
  API.sendMelon=function(){var t=myTeam();if(!t)return false;C.pub('ev/r113melon',{t:t,ts:C.nowT()});return true;};
  C.evh.r113melon=function(o){try{var t=myTeam();if(!t||o.t===t)return;melon();C.toast('🍉 אבטיח מתגלגל אליכם!');}catch(e){}};
  API.melon=melon;reg('tk_melon');

  /* ---- מתייוון 2: חלקי פאזל נופלים מלמעלה ומכסים קצת את המסך (5 שניות) ---- */
  var PZ=['🧩','🟦','🟥','🟨','🟩','🧩','🟪'];
  function puzzle(){css();var L=layer('r113puzzle',63);
    for(var i=0;i<7;i++)el('div','position:absolute;top:0;left:'+(4+i*14)+'%;font-size:'+(36+(i%3)*10)+'px;will-change:transform;animation:r113fall '+(3.2+(i%4)*.4)+'s ease-in '+(i*.25)+'s 1 both',PZ[i],L);
    tn(700,.05,'square',.003,0);tn(560,.05,'square',.003,.3);tn(440,.05,'square',.003,.6);
    later('r113puzzle',function(){rm($('r113puzzle'));},5600);}
  API.sendPuzzle=function(){var t=myTeam();if(!t)return false;C.pub('ev/r113puzzle',{t:t,ts:C.nowT()});return true;};
  C.evh.r113puzzle=function(o){try{var t=myTeam();if(!t||o.t===t)return;puzzle();C.toast('🧩 חלקי פאזל נופלים עליכם!');}catch(e){}};
  API.puzzle=puzzle;reg('tk_puzzle');

  /* ---- מארח 1: תרועת חצוצרות משני צדי המסך (6 שניות) ---- */
  function horns(){css();var L=layer('r113horns',62);
    [['left:4%','🎺'],['right:4%','🎺']].forEach(function(p,i){el('div','position:absolute;bottom:8%;'+p[0]+';font-size:min(24vw,100px);will-change:transform;animation:r113horn 6s ease-out 1 both;'+(i?'transform-origin:50% 100%':''),p[1],L);});
    el('div','position:absolute;top:30%;left:0;right:0;text-align:center;color:#ffe9a8;font:800 24px sans-serif;text-shadow:0 0 10px #000;animation:r113fade 6s ease-in-out 1 both','🎺 תרועה לכבוד החג! 🎺',L);
    [392,392,523,659,784].forEach(function(f,i){tn(f,.35,'sawtooth',.0035,i*.3);});
    later('r113horns',function(){rm($('r113horns'));},6600);}
  API.sendHorns=function(){C.pub('ev/r113horns',{ts:C.nowT()});horns();C.showAnn('🎺 המארח מכריז תרועת חצוצרות!');return true;};
  C.evh.r113horns=function(){try{horns();C.feedLine({e:'🎺',n:'המארח',m:'תרועת חצוצרות נשמעה באולם',t:''});}catch(e){}};
  API.hornsFx=horns;reg('host_horns');

  /* ---- מארח 2: מגש מאפים חוצה את האולם (7 שניות) ---- */
  function tray(){css();var L=layer('r113tray',62);
    el('div','position:absolute;top:58%;left:0;font-size:min(14vw,60px);white-space:nowrap;filter:drop-shadow(0 4px 6px rgba(0,0,0,.6));will-change:transform;animation:r113tray 7s linear 1 both','🥐🧁🍪🍩🥯',L);
    el('div','position:absolute;top:50%;left:0;right:0;text-align:center;color:#ffe9a8;font:800 20px sans-serif;text-shadow:0 0 10px #000;animation:r113fade 7s ease-in-out 1 both','🧁 מגש מאפים עובר, שירתו חופשי!',L);
    tn(880,.12,'triangle',.004,0);tn(1047,.12,'triangle',.004,.15);
    later('r113tray',function(){rm($('r113tray'));},7600);}
  API.sendTray=function(){C.pub('ev/r113tray',{ts:C.nowT()});tray();C.showAnn('🧁 המארח שולח מגש מאפים!');return true;};
  C.evh.r113tray=function(){try{tray();C.feedLine({e:'🧁',n:'המארח',m:'מגש מאפים עבר באולם',t:''});}catch(e){}};
  API.trayFx=tray;reg('host_tray');

  /* ---- סאונד: שעון סבא רחוק: tick-tock שקט ופעמה, חדרי היכל/ארכיון/מגדל, עוצמה לפי מרחק ממרכז החדר ---- */
  API.clockVol=function(){try{var r=window.curRoom;if(!r||!/^(hall|archive|tower)/.test(String(r.id)))return 0;
    var b=r.b,cx=(b[0]+b[1])/2,cz=(b[2]+b[3])/2,d=Math.hypot(camera.position.x-cx,camera.position.z-cz);
    return Math.max(0,Math.min(1,1.15-d/9));}catch(e){return 0;}};
  API.clock=function(v){v=v==null?API.clockVol():v;if(v<=0.05)return false;
    for(var i=0;i<4;i++){tn(i%2?1250:1500,.03,'square',.0012*v,i*.5);}
    if(Math.random()<.5){tn(262,1.2,'sine',.003*v,2.2);tn(392,1.2,'sine',.0018*v,2.2);}return true;};
  var on=true;API.setAmbient=function(v){on=!!v;};
  setInterval(function(){try{if(!on||document.hidden||isMuted()||!C.me||!C.me.name)return;if(Math.random()<.35)API.clock();}catch(e){}},37000);
  reg('snd_clock','snd');

  /* ---- ביצועים: תקרת שכבות אפקט. כל אפקט (r13..r113) הוא div קבוע על המסך עם אנימציית CSS; כשמצטברות הרבה
     (המארח/מתייוון לוחצים ברצף) כל שכבה מוסיפה עלות הרכבה בכל פריים בטלפון. תקרה: 3 שכבות פעילות, הישנה ביותר מוסרת. ---- */
  var CAP=3;
  function isFx(n){return n&&n.nodeType===1&&n.parentNode===document.body&&/^r\d+[a-z]/i.test(n.id||'')&&n.style&&n.style.position==='fixed'&&n.style.pointerEvents==='none';}
  API.fxLayers=function(){var n=0;for(var c=document.body.firstElementChild;c;c=c.nextElementSibling)if(isFx(c))n++;return n;};
  API.capLayers=function(){var l=[];for(var c=document.body.firstElementChild;c;c=c.nextElementSibling)if(isFx(c))l.push(c);var k=0;while(l.length>CAP){rm(l.shift());k++;}API.capped=(API.capped||0)+k;return k;};
  API.setCap=function(n){CAP=Math.max(1,n|0);};
  try{new MutationObserver(function(ms){var add=false;for(var i=0;i<ms.length&&!add;i++)for(var j=0;j<ms[i].addedNodes.length;j++)if(isFx(ms[i].addedNodes[j])){add=true;break;}
    if(add)API.capLayers();}).observe(document.body,{childList:true});}catch(e){}
  reg('perf_cap','perf');

  API.clearFx=function(){var n=0;ALL.forEach(function(id){var o=$(id);if(o){rm(o);n++;}clearTimeout(T[id]);});return n;};
  API.layers=function(){return ALL.filter(function(id){return !!$(id);}).length;};
  document.addEventListener('visibilitychange',function(){try{if(!document.hidden)API.clearFx();}catch(e){}});

  /* ---- ממשק ---- */
  function rowCss(){return 'display:flex;flex-wrap:wrap;gap:6px;margin:6px 0';}
  function renderTk(){try{var card=document.querySelector('#tkm .card');if(!card)return;var box=$('tkRoles113');
    if(!box){box=el('div','margin-top:6px',null,card);box.id='tkRoles113';}
    box.textContent='';box=el('div',rowCss(),null,box);var c=tk();var msg=$('tkMsg')||el('div');
    var d=el('button','','🍉 אבטיח מתגלגל ('+c.r113melon+')',box);d.className='sm';d.disabled=c.r113melon<=0;
    d.addEventListener('click',function(){if(C.tkCool())return;c.r113melon--;C.saveMe();API.sendMelon();msg.textContent='🍉 האבטיח התגלגל לקבוצה השנייה.';renderTk();});
    var g=el('button','','🧩 חלקי פאזל ('+c.r113puzzle+')',box);g.className='sm';g.disabled=c.r113puzzle<=0;
    g.addEventListener('click',function(){if(C.tkCool())return;c.r113puzzle--;C.saveMe();API.sendPuzzle();msg.textContent='🧩 החלקים נשלחו לקבוצה השנייה.';renderTk();});
  }catch(e){console.error('r113 renderTk',e);}}
  var last=0;
  function hcool(msg){if(Date.now()-last<8000){msg.textContent='חכו '+Math.ceil((8000-(Date.now()-last))/1000)+' שניות.';return true;}last=Date.now();return false;}
  function renderHost(){try{var card=document.querySelector('#host .card');if(!card||$('hostRoles113'))return;
    var box=el('div','margin-top:8px;border-top:1px solid #8a7a5a;padding-top:6px',null,card);box.id='hostRoles113';
    var msg=el('div','min-height:18px;font-size:13px');
    var row=el('div',rowCss(),null,box);var b=el('button','','🎺 תרועת חצוצרות',row);b.className='sm';
    b.addEventListener('click',function(){if(hcool(msg))return;API.sendHorns();msg.textContent='🎺 התרועה נשמעת ✓';});
    var p=el('button','','🧁 מגש מאפים',row);p.className='sm';
    p.addEventListener('click',function(){if(hcool(msg))return;API.sendTray();msg.textContent='🧁 המגש בדרך ✓';});
    box.appendChild(msg);
  }catch(e){console.error('r113 renderHost',e);}}
  var tkb=$('tkb'),bh=$('bHost');
  if(tkb)tkb.addEventListener('click',function(){if(C.iAmTraitor())setTimeout(renderTk,0);});
  if(bh)bh.addEventListener('click',function(){if(C.isHost())setTimeout(renderHost,0);});
}catch(e){console.error('r113_roles',e);}});
