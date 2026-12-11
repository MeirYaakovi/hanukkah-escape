/* wing_r59_roles: מתייוון: זכוכית סדוקה + תריסים. מארח: זרקורים. סאונד: צינורות דופקים (דוד וכביסה), תרנגול (אורווה, ירק, מטע).
   ביצועים: מסירים מלולאת הפריימים את הבדיקה של r50 אחרי שמסך הפתיחה נסגר (היא רצה בכל פריים לנצח בלי צורך), וגם את עצמנו. */
addWing('r59_roles',function(C){try{
  C.feat=C.feat||{};C.feats=C.feats||[];
  function reg(k,t){C.feat['roles_r59_'+k]=t||'ui';C.feats.push('r59:roles-'+k);}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function $(i){return document.getElementById(i);}
  function myTeam(){return C.me&&C.me.id?C.teamOf(C.me.id):null;}
  function tn(f,d,ty,v,w){try{if(typeof tone==='function')tone(f,d,ty,v,w);}catch(e){}}
  function isMuted(){try{return typeof muted==='function'&&muted();}catch(e){return false;}}
  var API=C.roles59=C.roles59||{};
  function tk(){var m=C.me;m.tk=m.tk||{};if(m.tk.r59crack==null)m.tk.r59crack=2;if(m.tk.r59blinds==null)m.tk.r59blinds=2;return m.tk;}
  var st=null;function css(){if(st)return;st=el('style',null,'@keyframes r59crack{0%{opacity:0;transform:scale(1.15)}6%{opacity:1;transform:scale(1)}12%{transform:translate(3px,-2px)}18%{transform:translate(-2px,2px)}24%{transform:none}90%{opacity:1}100%{opacity:0}}@keyframes r59blind{0%{transform:scaleY(0)}18%{transform:scaleY(1)}78%{transform:scaleY(1)}100%{transform:scaleY(0)}}@keyframes r59spot{0%{opacity:0}12%{opacity:1}88%{opacity:1}100%{opacity:0}}@keyframes r59beamA{0%,100%{transform:rotate(-28deg)}50%{transform:rotate(28deg)}}@keyframes r59beamB{0%,100%{transform:rotate(30deg)}50%{transform:rotate(-30deg)}}',document.head);}
  function rm(e){if(e&&e.parentNode)e.parentNode.removeChild(e);}


  /* ---- מתייוון 2: תריסים, שלבי תריס יורדים על המסך ונפתחים בחזרה (7 שניות) ---- */
  var bEl=null,bT=0;
  function blinds(){css();rm(bEl);clearTimeout(bT);
    bEl=el('div','position:fixed;inset:0;z-index:61;pointer-events:none;transform-origin:top;transform:scaleY(0);background:repeating-linear-gradient(180deg,rgba(40,30,20,.93) 0,rgba(40,30,20,.93) 26px,rgba(0,0,0,.15) 26px,rgba(0,0,0,.15) 34px);box-shadow:inset 0 -8px 14px rgba(0,0,0,.5);animation:r59blind 7s ease-in-out 1 both',null,document.body);
    tn(300,.12,'square',.012,0);tn(260,.12,'square',.012,.5);tn(220,.12,'square',.012,1);
    bT=setTimeout(function(){rm(bEl);bEl=null;},7300);}
  API.sendBlinds=function(){var t=myTeam();if(!t)return false;C.pub('ev/r59blinds',{t:t,ts:C.nowT()});return true;};
  C.evh.r59blinds=function(o){try{var t=myTeam();if(!t||o.t===t)return;blinds();C.toast('🪟 מישהו הוריד את התריסים!');}catch(e){}};
  API.blinds=blinds;reg('tk_blinds');

  /* ---- מארח: זרקורים, שתי קרני אור סורקות את המסך אצל כולם (10 שניות) ---- */
  var sEl=null,sT=0;
  function spots(){css();rm(sEl);clearTimeout(sT);
    sEl=el('div','position:fixed;inset:0;z-index:62;pointer-events:none;overflow:hidden;opacity:0;animation:r59spot 10s ease-in-out 1 both',null,document.body);
    for(var i=0;i<2;i++)el('div','position:absolute;bottom:-10%;left:'+(i?'62%':'28%')+';width:34vw;height:120%;margin-left:-17vw;transform-origin:50% 100%;background:linear-gradient(0deg,rgba(255,240,180,.5),rgba(255,240,180,.12) 60%,transparent);clip-path:polygon(46% 100%,54% 100%,100% 0,0 0);animation:'+(i?'r59beamB':'r59beamA')+' '+(3.6+i*.8)+'s ease-in-out infinite',null,sEl);
    [523,659,784,1047].forEach(function(f,i){tn(f,.35,'triangle',.012,i*.12);});
    sT=setTimeout(function(){rm(sEl);sEl=null;},10400);}
  API.sendSpots=function(){C.pub('ev/r59spots',{ts:C.nowT()});spots();C.showAnn('🔦 המארח מדליק זרקורים בטירה!');return true;};
  C.evh.r59spots=function(){try{spots();C.feedLine({e:'🔦',n:'המארח',m:'זרקורים סורקים את הטירה',t:''});}catch(e){}};
  API.spots=spots;reg('host_spots');

  /* ---- סאונד 1: צינורות דופקים, שלוש חבטות מתכתיות (דוד וכביסה במרתף) ---- */
  API.pipes=function(){[0,.5,.95].forEach(function(d,i){tn(210-i*18,.22,'square',.012,d);tn(1100+i*140,.08,'triangle',.01,d);tn(95,.3,'sine',.03,d);});return true;};
  /* ---- סאונד 2: קיקיריקו רחוק (אורווה, ירק ומטע) ---- */
  API.rooster=function(){[[520,.18,0],[700,.16,.2],[880,.14,.4],[1040,.45,.58]].forEach(function(n){tn(n[0],n[1],'sawtooth',.008,n[2]);tn(n[0]*1.5,n[1]*.7,'sine',.004,n[2]);});return true;};
  var on=true;API.setAmbient=function(v){on=!!v;};
  setInterval(function(){try{if(!on||document.hidden||isMuted()||!C.me||!C.me.name)return;
    var r=String((window.curRoom&&window.curRoom.id)||'');
    if(/^b_(boiler|laundry)/.test(r)){if(Math.random()<.22)API.pipes();}
    else if(/^g_(stable|veg|orchard)/.test(r)){if(Math.random()<.2)API.rooster();}}catch(e){}},21000);
  reg('snd_pipes','snd');reg('snd_rooster','snd');

  /* ---- תיקון ביצועים: בדיקת "מסך הפתיחה מכסה את הסצנה" של r50 רצה בכל פריים לנצח (קריאת סגנון + פונקציה) גם אחרי שהמשחק התחיל,
     ומסך הפתיחה לא חוזר אחרי הכניסה. אחרי שהוא נסגר והסצנה גלויה, מסירים אותה (ואת עצמנו) מ-C.winAnim. ---- */
  var trimmed=0,fr=0,self=null;
  function isR50(f){try{var s=Function.prototype.toString.call(f);return s.indexOf('introEl=introEl||')>=0&&s.indexOf('C.scene.visible=false')>=0;}catch(e){return false;}}
  function trim(){var a=C.winAnim,intro=$('intro');
    if(!intro||intro.style.display!=='none'||!C.scene.visible)return 0;
    var n=0;for(var i=a.length-1;i>=0;i--)if(isR50(a[i])){a.splice(i,1);n++;}
    trimmed+=n;return n;}
  API.trimAnim=function(){return trim();};
  API.trimmed=function(){return trimmed;};
  self=function(){try{if(++fr%120)return;var q=window.__q;if(!q||!q.done)return;
    var intro=$('intro');if(!intro||intro.style.display==='none'){trim();var a=C.winAnim,k=a.indexOf(self);if(k>=0)a.splice(k,1);}}catch(e){}};
  C.winAnim.push(self);
  reg('perf_trim_intro_check','perf');

  /* ---- ממשק ---- */
  function renderTk(){try{var card=document.querySelector('#tkm .card');if(!card)return;var box=$('tkRoles59');
    if(!box){box=el('div','margin-top:6px',null,card);box.id='tkRoles59';}
    box.textContent='';var c=tk();var msg=$('tkMsg')||el('div');
    var d=el('button','','🪟 תריסים ('+c.r59blinds+')',box);d.className='sm';d.style.cssText='display:block;margin:6px 0';d.disabled=c.r59blinds<=0;
    d.addEventListener('click',function(){if(C.tkCool())return;c.r59blinds--;C.saveMe();API.sendBlinds();msg.textContent='🪟 תריסים ירדו אצל הקבוצה השנייה.';renderTk();});
  }catch(e){console.error('r59 renderTk',e);}}
  var last=0;
  function hcool(msg){if(Date.now()-last<8000){msg.textContent='חכו '+Math.ceil((8000-(Date.now()-last))/1000)+' שניות.';return true;}last=Date.now();return false;}
  function renderHost(){try{var card=document.querySelector('#host .card');if(!card||$('hostRoles59'))return;
    var box=el('div','margin-top:8px;border-top:1px solid #8a7a5a;padding-top:6px',null,card);box.id='hostRoles59';
    var msg=el('div','min-height:18px;font-size:13px');
    var b=el('button','','🔦 זרקורים',box);b.className='sm';b.style.cssText='display:block;margin:6px 0';
    b.addEventListener('click',function(){if(hcool(msg))return;API.sendSpots();msg.textContent='🔦 הזרקורים נדלקו ✓';});
    box.appendChild(msg);
  }catch(e){console.error('r59 renderHost',e);}}
  var tkb=$('tkb'),bh=$('bHost');
  if(tkb)tkb.addEventListener('click',function(){if(C.iAmTraitor())setTimeout(renderTk,0);});
  if(bh)bh.addEventListener('click',function(){if(C.isHost())setTimeout(renderHost,0);});
}catch(e){console.error('r59_roles',e);}});
