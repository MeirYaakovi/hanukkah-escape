/* wing_r104_roles: מתייוון: שבלולים זוחלים (r104a) + עיניים בחושך (r104b). מארח: בלונים מרחפים (r104c).
   סאונד: טפטוף מים במרתף ובבריכות, פעמוני רוח בגן ובמרפסת. ביצועים: ניקוי שכבות מיידי כשהלשונית מוסתרת. */
addWing('r104_roles',function(C){try{
  C.feat=C.feat||{};C.feats=C.feats||[];
  function reg(k,t){C.feat['roles_r104_'+k]=t||'ui';C.feats.push('r104:roles-'+k);}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function $(i){return document.getElementById(i);}
  function rm(e){if(e&&e.parentNode)e.parentNode.removeChild(e);}
  function myTeam(){return C.me&&C.me.id?C.teamOf(C.me.id):null;}
  function tn(f,d,ty,v,w){try{if(typeof tone==='function')tone(f,d,ty,v,w);}catch(e){}}
  function isMuted(){try{return typeof muted==='function'&&muted();}catch(e){return false;}}
  var API=C.roles104=C.roles104||{};
  function tk(){var m=C.me;m.tk=m.tk||{};if(m.tk.r104a==null)m.tk.r104a=2;if(m.tk.r104b==null)m.tk.r104b=2;return m.tk;}
  var st=null;function css(){if(st&&st.parentNode)return;st=el('style',null,'@keyframes r104snail{0%{transform:translateX(-16vw)}100%{transform:translateX(116vw)}}@keyframes r104trail{0%{opacity:.8}100%{opacity:0}}@keyframes r104eye{0%,100%{transform:scaleY(.05);opacity:0}12%,40%{transform:scaleY(1);opacity:1}46%{transform:scaleY(.05);opacity:.9}52%,80%{transform:scaleY(1);opacity:1}92%{transform:scaleY(.05);opacity:0}}@keyframes r104bal{0%{transform:translateY(8vh) translateX(0)}50%{transform:translateY(-55vh) translateX(3vw)}100%{transform:translateY(-125vh) translateX(-2vw)}}@keyframes r104z{0%{opacity:0;transform:scale(.7)}25%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(1.15)}}',document.head);}
  var live=[];/* שכבות פעילות: מנוקות כשהלשונית מוסתרת */
  function kill(){live.forEach(function(o){rm(o.e);clearTimeout(o.t);});live=[];aEl=bEl=cEl=null;}
  document.addEventListener('visibilitychange',function(){try{if(document.hidden)kill();}catch(e){}});

  /* ---- מתייוון A: שבלולים זוחלים לרוחב המסך (9 שניות) ---- */
  var aEl=null,aT=0;
  function snails(){css();rm(aEl);clearTimeout(aT);
    aEl=el('div','position:fixed;inset:0;z-index:62;pointer-events:none;overflow:hidden',null,document.body);
    for(var i=0;i<5;i++){var w=el('div','position:absolute;top:'+(14+i*16)+'%;left:0;font-size:'+(7+(i%3)*2)+'vmin;animation:r104snail '+(8.5-i*.3).toFixed(1)+'s linear '+(i*.5).toFixed(1)+'s 1 both;filter:drop-shadow(0 3px 3px rgba(0,0,0,.6))','🐌',aEl);
      el('div','position:absolute;left:-30vw;top:70%;width:30vw;height:1.2vmin;border-radius:1vmin;background:linear-gradient(90deg,transparent,rgba(190,230,200,.55))',null,w);}
    [180,165,150].forEach(function(f,i){tn(f,.25,'sine',.004,i*.8);});
    aT=setTimeout(function(){rm(aEl);aEl=null;},9800);live.push({e:aEl,t:aT});}
  API.sendA=function(){var t=myTeam();if(!t)return false;C.pub('ev/r104a',{t:t,ts:C.nowT()});return true;};
  C.evh.r104a=function(o){try{var t=myTeam();if(!t||o.t===t)return;snails();C.toast('🐌 שבלולים זוחלים על המסך!');}catch(e){}};
  API.a=snails;reg('tk_snails');

  /* ---- מתייוון B: עיניים נוצצות בחושך בשולי המסך (8 שניות) ---- */
  var bEl=null,bT=0;
  function eyes(){css();rm(bEl);clearTimeout(bT);
    bEl=el('div','position:fixed;inset:0;z-index:62;pointer-events:none;overflow:hidden;background:radial-gradient(ellipse at center,transparent 38%,rgba(0,0,0,.72) 100%)',null,document.body);
    var P=[[6,18],[78,12],[10,70],[80,74],[44,6],[48,86],[3,44],[88,44]];
    P.forEach(function(p,i){var g=el('div','position:absolute;left:'+p[0]+'%;top:'+p[1]+'%;display:flex;gap:2.6vmin;animation:r104eye 3.6s ease-in-out '+(i*.55).toFixed(2)+'s 2 both;transform-origin:center',null,bEl);
      for(var k=0;k<2;k++)el('div','width:3.4vmin;height:2vmin;border-radius:50%;background:'+(i%2?'#ffd24a':'#ff6a3a')+';box-shadow:0 0 2.4vmin '+(i%2?'#ffb300':'#ff3b00')+'',null,g);});
    [90,85].forEach(function(f,i){tn(f,.6,'sine',.006,i*.9);});
    bT=setTimeout(function(){rm(bEl);bEl=null;},8400);live.push({e:bEl,t:bT});}
  API.sendB=function(){var t=myTeam();if(!t)return false;C.pub('ev/r104b',{t:t,ts:C.nowT()});return true;};
  C.evh.r104b=function(o){try{var t=myTeam();if(!t||o.t===t)return;eyes();C.toast('👀 מישהו מסתכל עליכם מהחושך...');}catch(e){}};
  API.b=eyes;reg('tk_eyes');

  /* ---- מארח: בלונים צבעוניים מרחפים מעלה אצל כולם (8 שניות) ---- */
  var cEl=null,cT=0;
  function balloons(){css();rm(cEl);clearTimeout(cT);
    cEl=el('div','position:fixed;inset:0;z-index:62;pointer-events:none;overflow:hidden',null,document.body);
    var E=['🎈','🎈','🎈','🎉'],H=[0,50,100,150,200,300,330];
    for(var i=0;i<9;i++)el('div','position:absolute;bottom:-12vh;left:'+(4+i*10.5)+'%;font-size:'+(8+(i%3)*2.5)+'vmin;filter:hue-rotate('+H[i%7]+'deg) drop-shadow(0 3px 4px rgba(0,0,0,.45));animation:r104bal '+(6+(i%4)*.7).toFixed(1)+'s ease-in '+(i*.4).toFixed(1)+'s 1 both',E[i%4],cEl);
    el('div','position:absolute;top:42%;left:0;right:0;text-align:center;direction:rtl;font:900 8vmin serif;color:#ffe08a;text-shadow:0 0 18px #f5a623,0 3px 4px #000;animation:r104z 5s ease-out .8s 1 both','מזל טוב לכולם!',cEl);
    [392,494,587,784].forEach(function(f,i){tn(f,.18,'triangle',.008,i*.25);});
    cT=setTimeout(function(){rm(cEl);cEl=null;},8000);live.push({e:cEl,t:cT});}
  API.hostC=function(){C.pub('ev/r104c',{ts:C.nowT()});balloons();C.showAnn('🎈 המארח משגר בלונים!');return true;};
  C.evh.r104c=function(){try{balloons();C.feedLine({e:'🎈',n:'המארח',m:'בלונים מרחפים בטירה',t:''});}catch(e){}};
  API.cFx=balloons;reg('host_balloons');

  /* ---- סאונד 1: טפטוף מים במרתף ובבריכות; סאונד 2: פעמוני רוח בגן ובמרפסת ---- */
  API.amb=function(){/* טיפה: צליל יורד קצר + הד */
    tn(1400,.05,'sine',.006,0);tn(900,.09,'sine',.005,.03);tn(1250,.04,'sine',.002,.32);tn(800,.07,'sine',.0015,.35);
    if(Math.random()<.5){tn(1300,.05,'sine',.005,1.4);tn(850,.08,'sine',.004,1.43);}return true;};
  API.chimes=function(){var n=[1319,1568,1760,2093,2349];for(var i=0;i<4;i++)tn(n[(Math.random()*5)|0],1.4,'sine',.0022,i*(.25+Math.random()*.4));return true;};
  var on=true;API.setAmbient=function(v){on=!!v;};
  setInterval(function(){try{if(!on||document.hidden||isMuted()||!C.me||!C.me.name)return;
    var r=String((window.curRoom&&window.curRoom.id)||'');
    if(/^(b_|basement|pool_)/.test(r)&&Math.random()<.4)API.amb();
    else if(/^(g_|f2_balc|exit_)/.test(r)&&Math.random()<.3)API.chimes();}catch(e){}},19000);
  reg('snd_drip','snd');reg('snd_chimes','snd');

  /* ---- ביצועים: ניקוי כל שכבות האפקטים והטיימרים ברגע שהלשונית מוסתרת (אין DOM מונפש ברקע; הנימוק בלבד, לא נמדד) ---- */
  API.perf=function(){return live.length;};reg('perf_hidden_kill','perf');

  /* ---- ממשק ---- */
  function renderTk(){try{var card=document.querySelector('#tkm .card');if(!card)return;var box=$('tkRoles104');
    if(!box){box=el('div','margin-top:6px',null,card);box.id='tkRoles104';}
    box.textContent='';var c=tk();var msg=$('tkMsg')||el('div');
    var d=el('button','','🐌 שבלולים ('+c.r104a+')',box);d.className='sm';d.style.cssText='display:block;margin:6px 0';d.disabled=c.r104a<=0;
    d.addEventListener('click',function(){if(C.tkCool())return;c.r104a--;C.saveMe();API.sendA();msg.textContent='🐌 השבלולים נשלחו לקבוצה השנייה.';renderTk();});
    var g=el('button','','👀 עיניים בחושך ('+c.r104b+')',box);g.className='sm';g.style.cssText='display:block;margin:6px 0';g.disabled=c.r104b<=0;
    g.addEventListener('click',function(){if(C.tkCool())return;c.r104b--;C.saveMe();API.sendB();msg.textContent='👀 העיניים נשלחו לקבוצה השנייה.';renderTk();});
  }catch(e){console.error('r104 renderTk',e);}}
  var last=0;
  function hcool(msg){if(Date.now()-last<8000){msg.textContent='חכו '+Math.ceil((8000-(Date.now()-last))/1000)+' שניות.';return true;}last=Date.now();return false;}
  function renderHost(){try{var card=document.querySelector('#host .card');if(!card||$('hostRoles104'))return;
    var box=el('div','margin-top:8px;border-top:1px solid #8a7a5a;padding-top:6px',null,card);box.id='hostRoles104';
    var msg=el('div','min-height:18px;font-size:13px');
    var b=el('button','','🎈 בלונים מרחפים',box);b.className='sm';b.style.cssText='display:block;margin:6px 0';
    b.addEventListener('click',function(){if(hcool(msg))return;API.hostC();msg.textContent='🎈 הבלונים בדרך ✓';});
    box.appendChild(msg);
  }catch(e){console.error('r104 renderHost',e);}}
  var tkb=$('tkb'),bh=$('bHost');
  if(tkb)tkb.addEventListener('click',function(){if(C.iAmTraitor())setTimeout(renderTk,0);});
  if(bh)bh.addEventListener('click',function(){if(C.isHost())setTimeout(renderHost,0);});
}catch(e){console.error('r104_roles',e);}});
