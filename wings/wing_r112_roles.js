/* wing_r112_roles: מתייוון: "🪤 מלכודת עכברים" (ev/r112trap) + "🎷 סקסופון מזייף" (ev/r112sax). מארח: "🍀 ברכת מזל" (ev/r112luck) + "🪗 ריקוד אקורדיון" (ev/r112accord).
   סאונד: טפטוף מים במרתף. הכפתורים מחוברים מתוך הקובץ עצמו (כמו r107), אין צורך בעריכת index.html. */
addWing('r112_roles',function(C){try{
  C.feat=C.feat||{};C.feats=C.feats||[];
  function reg(k,t){C.feat['roles_r112_'+k]=t||'ui';C.feats.push('r112:roles-'+k);}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function $(i){return document.getElementById(i);}
  function myTeam(){return C.me&&C.me.id?C.teamOf(C.me.id):null;}
  function tn(f,d,ty,v,w){try{if(typeof tone==='function')tone(f,d,ty,v,w);}catch(e){}}
  function isMuted(){try{return typeof muted==='function'&&muted();}catch(e){return false;}}
  var API=C.roles112=C.roles112||{};
  function tk(){var m=C.me;m.tk=m.tk||{};if(m.tk.r112trap==null)m.tk.r112trap=2;if(m.tk.r112sax==null)m.tk.r112sax=2;return m.tk;}
  function css(){if($('r112css'))return;var s=el('style',null,'@keyframes r112in{0%{opacity:0}12%{opacity:1}85%{opacity:1}100%{opacity:0}}@keyframes r112snap{0%,40%{transform:rotate(0) scale(1)}46%{transform:rotate(-14deg) scale(1.25)}60%{transform:rotate(-6deg) scale(1.1)}100%{transform:rotate(-6deg) scale(1.1)}}@keyframes r112pop{0%,40%{opacity:0;transform:scale(.3)}48%{opacity:1;transform:scale(1.3)}70%{opacity:1;transform:scale(1)}100%{opacity:0}}@keyframes r112sax{0%{transform:translateX(-50%) translateY(40vh) rotate(0)}15%{transform:translateX(-50%) translateY(0) rotate(-8deg)}30%{transform:translateX(-50%) rotate(8deg)}45%{transform:translateX(-50%) rotate(-8deg)}60%{transform:translateX(-50%) rotate(8deg)}80%{transform:translateX(-50%) rotate(-4deg)}100%{transform:translateX(-50%) translateY(40vh)}}@keyframes r112note{0%{transform:translate(0,0) rotate(0);opacity:0}15%{opacity:1}100%{transform:translate(var(--dx),-45vh) rotate(var(--dr));opacity:0}}@keyframes r112clv{0%{transform:translateY(0) rotate(0);opacity:0}12%{opacity:1}100%{transform:translateY(-82vh) rotate(var(--dr));opacity:0}}@keyframes r112acc{0%,100%{transform:translateX(-50%) scaleX(1)}50%{transform:translateX(-50%) scaleX(1.55)}}',document.head);s.id='r112css';}
  function rm(e){if(e&&e.parentNode)e.parentNode.removeChild(e);}
  var ALL=['r112trap','r112sax','r112luck','r112accord'];
  function layer(id,z){var o=$(id);rm(o);o=el('div','position:fixed;inset:0;z-index:'+z+';pointer-events:none;overflow:hidden',null,document.body);o.id=id;return o;}
  var T={};function later(k,fn,ms){clearTimeout(T[k]);T[k]=setTimeout(fn,ms);}
  var TXT='position:absolute;left:0;right:0;text-align:center;font:800 22px sans-serif;text-shadow:0 0 8px #000,0 2px 4px #000;';

  /* ---- מתייוון 1: מלכודת עכברים מתוחה בתחתית המסך, נסגרת בקליק חד (5 שניות) ---- */
  function trap(){css();var L=layer('r112trap',63);
    el('div','position:absolute;bottom:22%;left:50%;margin-left:-45px;font-size:90px;transform-origin:50% 80%;filter:drop-shadow(0 6px 8px rgba(0,0,0,.6));animation:r112snap 5s ease-out 1 both,r112in 5s ease-in-out 1 both','🪤',L);
    el('div',TXT+'bottom:46%;color:#ffd24a;font-size:30px;animation:r112pop 5s ease-out 1 both','קליק!',L);
    el('div',TXT+'top:16%;animation:r112in 5s ease-in-out 1 both','מישהו הניח כאן מלכודת… 🧀',L);
    tn(300,.05,'square',.003,0);tn(180,.04,'square',.004,2.05);tn(1400,.03,'square',.005,2.07);
    later('r112trap',function(){rm($('r112trap'));},5600);}
  API.sendTrap=function(){var t=myTeam();if(!t)return false;C.pub('ev/r112trap',{t:t,ts:C.nowT()});return true;};
  C.evh.r112trap=function(o){try{var t=myTeam();if(!t||o.t===t)return;trap();C.toast('🪤 מלכודת עכברים נסגרה לידכם!');}catch(e){}};
  API.trap=trap;reg('tk_trap');

  /* ---- מתייוון 2: סקסופון מזייף עולה מלמטה, מתנדנד ופולט תווים (5 שניות) ---- */
  function sax(){css();var L=layer('r112sax',64);
    el('div','position:absolute;bottom:10%;left:50%;font-size:min(40vw,150px);filter:drop-shadow(0 6px 10px rgba(0,0,0,.6));animation:r112sax 5s ease-in-out 1 both','🎷',L);
    for(var i=0;i<7;i++){var n=el('div','position:absolute;bottom:34%;left:'+(20+i*10)+'%;font-size:'+(24+i%3*8)+'px;color:#ffd9a0;--dx:'+((i%2?1:-1)*(10+i*6))+'px;--dr:'+((i%2?1:-1)*40)+'deg;animation:r112note 2.4s ease-out '+(.4+i*.4)+'s 1 both',i%2?'♪':'♫',L);}
    el('div',TXT+'top:14%;animation:r112in 5s ease-in-out 1 both','🎷 מישהו מתאמן… בלי הצלחה',L);
    [440,466,415,392,370,330].forEach(function(f,i){tn(f*(i%2?1.06:.95),.3,'sawtooth',.004,.7+i*.6);});
    later('r112sax',function(){rm($('r112sax'));},5600);}
  API.sendSax=function(){var t=myTeam();if(!t)return false;C.pub('ev/r112sax',{t:t,ts:C.nowT()});return true;};
  C.evh.r112sax=function(o){try{var t=myTeam();if(!t||o.t===t)return;sax();C.toast('🎷 סקסופון מזייף נשמע מהסביבה!');}catch(e){}};
  API.sax=sax;reg('tk_sax');

  /* ---- מארח 1: ברכת מזל: תלתנים בני ארבעה עלים עולים מהתחתית (6 שניות) ---- */
  function luck(){css();var L=layer('r112luck',62);
    for(var i=0;i<9;i++)el('div','position:absolute;bottom:-60px;left:'+(6+i*10.5)+'%;font-size:'+(30+i%3*10)+'px;--dr:'+((i%2?1:-1)*(30+i*8))+'deg;animation:r112clv '+(3.2+i%4*.5)+'s ease-out '+(i*.28)+'s 1 both','🍀',L);
    el('div',TXT+'top:40%;color:#b8ffb0;animation:r112in 6s ease-in-out 1 both','🍀 מזל טוב לכולם 🍀',L);
    [523,659,784,1047,784,1047].forEach(function(f,i){tn(f,.25,'triangle',.005,i*.2);});
    later('r112luck',function(){rm($('r112luck'));},7200);}
  API.sendLuck=function(){C.pub('ev/r112luck',{ts:C.nowT()});luck();C.showAnn('🍀 המארח שולח ברכת מזל!');return true;};
  C.evh.r112luck=function(){try{luck();C.feedLine({e:'🍀',n:'המארח',m:'ברכת מזל לכל הטירה',t:''});}catch(e){}};
  API.luckFx=luck;reg('host_luck');

  /* ---- מארח 2: ריקוד אקורדיון: אקורדיון נפתח ונסגר בקצב ואלס (6 שניות) ---- */
  function accord(){css();var L=layer('r112accord',62);
    el('div','position:absolute;bottom:14%;left:50%;font-size:min(30vw,120px);transform-origin:50% 50%;animation:r112acc 1.5s ease-in-out 4 both,r112in 6s ease-in-out 1 both','🪗',L);
    el('div',TXT+'bottom:34%;color:#ffe9a8;animation:r112in 6s ease-in-out 1 both','💃 כולם רוקדים! 🕺',L);
    [392,330,330,392,330,330,440,370,370,440,370,370].forEach(function(f,i){tn(f,.22,'sawtooth',.003,Math.floor(i/3)*.75+(i%3)*.25);});
    later('r112accord',function(){rm($('r112accord'));},6600);}
  API.sendAccord=function(){C.pub('ev/r112accord',{ts:C.nowT()});accord();C.showAnn('🪗 המארח מזמין לריקוד אקורדיון!');return true;};
  C.evh.r112accord=function(){try{accord();C.feedLine({e:'🪗',n:'המארח',m:'ריקוד אקורדיון בטירה',t:''});}catch(e){}};
  API.accordFx=accord;reg('host_accord');

  /* ---- סאונד: טפטוף מים: טיפה אקראית שנופלת בצליל במרתף ---- */
  API.drip=function(){var f=1500+Math.random()*500;tn(f,.07,'sine',.004,0);tn(f*.55,.14,'sine',.003,.07);tn(f*.4,.25,'sine',.0012,.2);return true;};
  var on=true;API.setAmbient=function(v){on=!!v;};
  setInterval(function(){try{if(!on||document.hidden||isMuted()||!C.me||!C.me.name)return;
    var r=String((window.curRoom&&window.curRoom.id)||'');
    if(/^(b_|base|cellar|wine|vault|crypt|dung|boiler|store|lab)/.test(r)&&Math.random()<.4)API.drip();}catch(e){}},23000);
  reg('snd_drip','snd');

  API.clearFx=function(){var n=0;ALL.forEach(function(id){var o=$(id);if(o){rm(o);n++;}clearTimeout(T[id]);});return n;};
  API.layers=function(){return ALL.filter(function(id){return !!$(id);}).length;};
  document.addEventListener('visibilitychange',function(){try{if(!document.hidden)API.clearFx();}catch(e){}});

  /* ---- ממשק: כפתורים בשורת flex-wrap, מחוברים מתוך הקובץ ---- */
  function rowCss(){return 'display:flex;flex-wrap:wrap;gap:6px;margin:6px 0';}
  function renderTk(){try{var card=document.querySelector('#tkm .card');if(!card)return;var box=$('tkRoles112');
    if(!box){box=el('div','margin-top:6px',null,card);box.id='tkRoles112';}
    box.textContent='';box=el('div',rowCss(),null,box);var c=tk();var msg=$('tkMsg')||el('div');
    var d=el('button','','🪤 מלכודת עכברים ('+c.r112trap+')',box);d.className='sm';d.disabled=c.r112trap<=0;
    d.addEventListener('click',function(){if(C.tkCool())return;c.r112trap--;C.saveMe();API.sendTrap();msg.textContent='🪤 המלכודת הונחה אצל הקבוצה השנייה.';renderTk();});
    var g=el('button','','🎷 סקסופון מזייף ('+c.r112sax+')',box);g.className='sm';g.disabled=c.r112sax<=0;
    g.addEventListener('click',function(){if(C.tkCool())return;c.r112sax--;C.saveMe();API.sendSax();msg.textContent='🎷 הסקסופון נשלח לקבוצה השנייה.';renderTk();});
  }catch(e){console.error('r112 renderTk',e);}}
  var last=0;
  function hcool(msg){if(Date.now()-last<8000){msg.textContent='חכו '+Math.ceil((8000-(Date.now()-last))/1000)+' שניות.';return true;}last=Date.now();return false;}
  function renderHost(){try{var card=document.querySelector('#host .card');if(!card||$('hostRoles112'))return;
    var box=el('div','margin-top:8px;border-top:1px solid #8a7a5a;padding-top:6px',null,card);box.id='hostRoles112';
    var msg=el('div','min-height:18px;font-size:13px');
    var row=el('div',rowCss(),null,box);var b=el('button','','🍀 ברכת מזל',row);b.className='sm';
    b.addEventListener('click',function(){if(hcool(msg))return;API.sendLuck();msg.textContent='🍀 המזל בדרך ✓';});
    var p=el('button','','🪗 ריקוד אקורדיון',row);p.className='sm';
    p.addEventListener('click',function(){if(hcool(msg))return;API.sendAccord();msg.textContent='🪗 מתחילים לרקוד ✓';});
    box.appendChild(msg);
  }catch(e){console.error('r112 renderHost',e);}}
  var tkb=$('tkb'),bh=$('bHost');
  if(tkb)tkb.addEventListener('click',function(){if(C.iAmTraitor())setTimeout(renderTk,0);});
  if(bh)bh.addEventListener('click',function(){if(C.isHost())setTimeout(renderHost,0);});
  API.renderTk=renderTk;API.renderHost=renderHost;
}catch(e){console.error('r112_roles',e);}});
