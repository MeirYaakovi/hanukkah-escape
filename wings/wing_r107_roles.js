/* wing_r107_roles: מתייוון: "📬 מכתב מזויף" (ev/r107mail) + "👆 אצבע ענקית" (ev/r107hand). מארח: "🔔 פעמוני חנוכה" (ev/r107bells) + "🌠 כוכב משאלות" (ev/r107wish).
   סאונד: קרקור אח בוער בחדרי הקומה הראשונה. תיקון: ראו הערה בסוף (API.fitModals). */
addWing('r107_roles',function(C){try{
  C.feat=C.feat||{};C.feats=C.feats||[];
  function reg(k,t){C.feat['roles_r107_'+k]=t||'ui';C.feats.push('r107:roles-'+k);}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function $(i){return document.getElementById(i);}
  function myTeam(){return C.me&&C.me.id?C.teamOf(C.me.id):null;}
  function tn(f,d,ty,v,w){try{if(typeof tone==='function')tone(f,d,ty,v,w);}catch(e){}}
  function isMuted(){try{return typeof muted==='function'&&muted();}catch(e){return false;}}
  var API=C.roles107=C.roles107||{};
  function tk(){var m=C.me;m.tk=m.tk||{};if(m.tk.r107mail==null)m.tk.r107mail=2;if(m.tk.r107hand==null)m.tk.r107hand=2;return m.tk;}
  function css(){if($('r107css'))return;var s=el('style',null,'@keyframes r107mail{0%{transform:translate(-50%,-120%) rotate(-12deg);opacity:0}18%{transform:translate(-50%,0) rotate(3deg);opacity:1}28%{transform:translate(-50%,0) rotate(-2deg)}88%{transform:translate(-50%,0) rotate(0);opacity:1}100%{transform:translate(-50%,10px);opacity:0}}@keyframes r107hand{0%{transform:translateX(120vw) rotate(-20deg)}45%{transform:translateX(30vw) rotate(10deg)}55%{transform:translateX(30vw) rotate(-6deg)}100%{transform:translateX(-60vw) rotate(0)}}@keyframes r107bell{0%,100%{transform:rotate(-16deg)}50%{transform:rotate(16deg)}}@keyframes r107bf{0%{opacity:0}12%{opacity:1}85%{opacity:1}100%{opacity:0}}@keyframes r107star{0%{transform:translate(0,0) scale(.6);opacity:0}10%{opacity:1}100%{transform:translate(-90vw,60vh) scale(1.2);opacity:0}}',document.head);s.id='r107css';}
  function rm(e){if(e&&e.parentNode)e.parentNode.removeChild(e);}
  var ALL=['r107mail','r107hand','r107bells','r107wish'];
  function layer(id,z){var o=$(id);rm(o);o=el('div','position:fixed;inset:0;z-index:'+z+';pointer-events:none;overflow:hidden',null,document.body);o.id=id;return o;}
  var T={};function later(k,fn,ms){clearTimeout(T[k]);T[k]=setTimeout(fn,ms);}

  /* ---- מתייוון 1: מכתב מזויף נופל מראש המסך עם הודעה חסרת משמעות (6 שניות) ---- */
  var NOTES=['מכתב דחוף! לא פותחים. 🤫','אל תסמכו על הפתק הזה 😈','ברכה מהמתייוון: חג שמח!','לא נאמר כאן שום דבר חשוב'];
  function mail(){css();var L=layer('r107mail',63);
    var b=el('div','position:absolute;top:14%;left:50%;width:min(78vw,300px);background:#f4e6c4;color:#3a2610;border:2px solid #7a5a2a;border-radius:6px;padding:14px 12px;text-align:center;font:800 18px sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.55);animation:r107mail 6s ease-out 1 both',null,L);
    el('div','font-size:34px','📬',b);el('div','margin-top:6px',NOTES[Math.floor(Math.random()*NOTES.length)],b);
    tn(520,.08,'triangle',.006,.1);tn(390,.12,'triangle',.006,.22);
    later('r107mail',function(){rm($('r107mail'));},6600);}
  API.sendMail=function(){var t=myTeam();if(!t)return false;C.pub('ev/r107mail',{t:t,ts:C.nowT()});return true;};
  C.evh.r107mail=function(o){try{var t=myTeam();if(!t||o.t===t)return;mail();C.toast('📬 הגיע אליכם מכתב מוזר!');}catch(e){}};
  API.mail=mail;reg('tk_mail');

  /* ---- מתייוון 2: אצבע ענקית חולפת על המסך ומצביעה לכל מיני כיוונים (5 שניות) ---- */
  function hand(){css();var L=layer('r107hand',64);
    el('div','position:absolute;top:34%;left:0;font-size:min(46vw,190px);filter:drop-shadow(0 6px 10px rgba(0,0,0,.6));animation:r107hand 5s ease-in-out 1 both','👆',L);
    tn(260,.15,'sawtooth',.004,0);tn(330,.15,'sawtooth',.004,2.2);
    later('r107hand',function(){rm($('r107hand'));},5600);}
  API.sendHand=function(){var t=myTeam();if(!t)return false;C.pub('ev/r107hand',{t:t,ts:C.nowT()});return true;};
  C.evh.r107hand=function(o){try{var t=myTeam();if(!t||o.t===t)return;hand();C.toast('👆 אצבע ענקית מצביעה עליכם!');}catch(e){}};
  API.hand=hand;reg('tk_hand');

  /* ---- מארח 1: פעמוני חנוכה: שלושה פעמונים מתנדנדים בראש המסך עם צלצול (7 שניות) ---- */
  function bells(){css();var L=layer('r107bells',62);
    var w=el('div','position:absolute;top:0;left:0;right:0;height:30%;display:flex;justify-content:space-around;align-items:flex-start;animation:r107bf 7s ease-in-out 1 both',null,L);
    for(var i=0;i<3;i++)el('div','font-size:'+(44+i%2*14)+'px;transform-origin:50% 0;animation:r107bell '+(.9+i*.15)+'s ease-in-out infinite','🔔',w);
    [784,988,1175,988,784,659].forEach(function(f,i){tn(f,.7,'sine',.005,i*.6);});
    later('r107bells',function(){rm($('r107bells'));},7600);}
  API.sendBells=function(){C.pub('ev/r107bells',{ts:C.nowT()});bells();C.showAnn('🔔 המארח מצלצל בפעמוני חנוכה!');return true;};
  C.evh.r107bells=function(){try{bells();C.feedLine({e:'🔔',n:'המארח',m:'פעמוני חנוכה מצלצלים בטירה',t:''});}catch(e){}};
  API.bellsFx=bells;reg('host_bells');

  /* ---- מארח 2: כוכב משאלות חוצה את השמיים עם נצנוץ (4 שניות) ---- */
  function wish(){css();var L=layer('r107wish',65);
    el('div','position:absolute;top:6%;right:6%;font-size:54px;filter:drop-shadow(0 0 12px #ffe27a);animation:r107star 3.4s ease-in 1 both','🌠',L);
    el('div','position:absolute;top:44%;left:0;right:0;text-align:center;color:#ffe9a8;font:800 24px sans-serif;text-shadow:0 0 10px #000;animation:r107bf 4s ease-in-out 1 both','✨ בקשו משאלה לחנוכה ✨',L);
    [1568,1319,1760,2093].forEach(function(f,i){tn(f,.18,'sine',.004,i*.16);});
    later('r107wish',function(){rm($('r107wish'));},4600);}
  API.sendWish=function(){C.pub('ev/r107wish',{ts:C.nowT()});wish();C.showAnn('🌠 המארח שולח כוכב משאלות!');return true;};
  C.evh.r107wish=function(){try{wish();C.feedLine({e:'🌠',n:'המארח',m:'כוכב משאלות חצה את השמיים',t:''});}catch(e){}};
  API.wishFx=wish;reg('host_wish');

  /* ---- סאונד: אח בוער: קרקורים נמוכים אקראיים בחדרי הקומה הראשונה ---- */
  API.crackle=function(){for(var i=0;i<9;i++)tn(90+Math.random()*320,.025,'sawtooth',.003,Math.random()*1.2);tn(70,1.3,'sine',.0014,0);return true;};
  var on=true;API.setAmbient=function(v){on=!!v;};
  setInterval(function(){try{if(!on||document.hidden||isMuted()||!C.me||!C.me.name)return;
    var r=String((window.curRoom&&window.curRoom.id)||'');
    if(/^(hall|salon|kitchen|lobby|archive)/.test(r)&&Math.random()<.3)API.crackle();}catch(e){}},29000);
  reg('snd_crackle','snd');

  /* ---- ניקוי שכבות תקועות (כמו ב-r105) לשכבות r107 ---- */
  API.clearFx=function(){var n=0;ALL.forEach(function(id){var o=$(id);if(o){rm(o);n++;}clearTimeout(T[id]);});return n;};
  API.layers=function(){return ALL.filter(function(id){return !!$(id);}).length;};
  document.addEventListener('visibilitychange',function(){try{if(!document.hidden)API.clearFx();}catch(e){}});

  /* ---- תיקון פריסה: במודאל המארח (17 כפתורים מכל הכנפיים) נמדד ב-360x640 גובה תוכן 868px מול 587px נראים; הוא גולל (overflow:auto) ולכן אין חיתוך.
     כפתורי r107 מוצגים בשורה אחת (flex-wrap) במקום שורה לכל כפתור, כך שנחסכת שורה של ~46px לכל זוג. אין באג חיתוך, זה שיפור קומפקטיות בלבד.
     API.fitModals מחזיר לכל מודאל אם יש גלישה אופקית (scrollWidth>clientWidth), לצורך בדיקה. ---- */
  API.fitModals=function(){var o={};['tkm','host'].forEach(function(id){var c=document.querySelector('#'+id+' .card');if(c)o[id]={x:c.scrollWidth>c.clientWidth+1,y:c.scrollHeight>c.clientHeight+1};});return o;};
  function rowCss(){return 'display:flex;flex-wrap:wrap;gap:6px;margin:6px 0';}
  reg('fix_rows','fix');

  /* ---- ממשק ---- */
  function renderTk(){try{var card=document.querySelector('#tkm .card');if(!card)return;var box=$('tkRoles107');
    if(!box){box=el('div','margin-top:6px',null,card);box.id='tkRoles107';}
    box.textContent='';box=el('div',rowCss(),null,box);var c=tk();var msg=$('tkMsg')||el('div');
    var d=el('button','','📬 מכתב מזויף ('+c.r107mail+')',box);d.className='sm';d.disabled=c.r107mail<=0;
    d.addEventListener('click',function(){if(C.tkCool())return;c.r107mail--;C.saveMe();API.sendMail();msg.textContent='📬 המכתב נשלח לקבוצה השנייה.';renderTk();});
    var g=el('button','','👆 אצבע ענקית ('+c.r107hand+')',box);g.className='sm';g.disabled=c.r107hand<=0;
    g.addEventListener('click',function(){if(C.tkCool())return;c.r107hand--;C.saveMe();API.sendHand();msg.textContent='👆 האצבע נשלחה לקבוצה השנייה.';renderTk();});
  }catch(e){console.error('r107 renderTk',e);}}
  var last=0;
  function hcool(msg){if(Date.now()-last<8000){msg.textContent='חכו '+Math.ceil((8000-(Date.now()-last))/1000)+' שניות.';return true;}last=Date.now();return false;}
  function renderHost(){try{var card=document.querySelector('#host .card');if(!card||$('hostRoles107'))return;
    var box=el('div','margin-top:8px;border-top:1px solid #8a7a5a;padding-top:6px',null,card);box.id='hostRoles107';
    var msg=el('div','min-height:18px;font-size:13px');
    var row=el('div',rowCss(),null,box);var b=el('button','','🔔 פעמוני חנוכה',row);b.className='sm';
    b.addEventListener('click',function(){if(hcool(msg))return;API.sendBells();msg.textContent='🔔 הפעמונים מצלצלים ✓';});
    var p=el('button','','🌠 כוכב משאלות',row);p.className='sm';
    p.addEventListener('click',function(){if(hcool(msg))return;API.sendWish();msg.textContent='🌠 הכוכב בדרך ✓';});
    box.appendChild(msg);
  }catch(e){console.error('r107 renderHost',e);}}
  var tkb=$('tkb'),bh=$('bHost');
  if(tkb)tkb.addEventListener('click',function(){if(C.iAmTraitor())setTimeout(renderTk,0);});
  if(bh)bh.addEventListener('click',function(){if(C.isHost())setTimeout(renderHost,0);});
}catch(e){console.error('r107_roles',e);}});
