/* wing_roles: יכולות נוספות למתייוון ולמארח. נבנה על ההוק C.evh (אירועי ev/* מותאמים) ועל C.pub.
   כלי המתייוון: "דיווח ראייה מזויף" ו"ערפל מטעה". כלי המארח: "ספירה לאחור לכולם" ו"כינוס בחדר".
   עלות לפריים: אפס. טיימר של שנייה רץ רק בזמן ספירה לאחור פעילה. */
addWing('wing_roles',function(C){
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function $(i){return document.getElementById(i);}
  function myTeam(){return C.me&&C.me.id?C.teamOf(C.me.id):null;}
  function tk(){var m=C.me;m.tk=m.tk||{};if(m.tk.sight==null)m.tk.sight=2;if(m.tk.fog==null)m.tk.fog=2;if(m.tk.jam==null)m.tk.jam=2;return m.tk;}
  var SIGHT=['נראה מישהו חשוד מתחבא ב','שמעתי רחשים מכיוון','מישהו עם מעיל כהה נכנס זה עתה אל'];
  var API={};C.roles=API;

  /* ---- מתייוון 1: דיווח ראייה מזויף (נשלח ליומן הקבוצה השנייה) ---- */
  API.sendSight=function(){
    var t=myTeam();if(!t)return false;var r=Math.floor(Math.random()*C.nRooms());
    C.pub('ev/sight',{t:t,r:r,k:Math.floor(Math.random()*SIGHT.length),ts:C.nowT()});return r;};
  C.evh.sight=function(o){var t=myTeam();if(!t||o.t===t)return;
    var nm=C.roomName(o.r);if(!nm)return;var m=SIGHT[(o.k|0)%SIGHT.length]+' '+nm;
    C.feedLine({e:'🕵️',n:'יומן הטירה',m:m,t:''});C.toast('🕵️ '+m);C.sfx('ok');};

  /* ---- מתייוון 2: ערפל מטעה (טשטוש קצר של המסך אצל הקבוצה השנייה) ---- */
  API.sendFog=function(){var t=myTeam();if(!t)return false;C.pub('ev/fog',{t:t,ts:C.nowT()});return true;};
  var fogEl=null,fogT=0;
  C.evh.fog=function(o){var t=myTeam();if(!t||o.t===t)return;
    if(!fogEl){fogEl=el('div','position:fixed;inset:0;z-index:45;pointer-events:none;opacity:0;transition:opacity .5s;background:rgba(220,225,235,.28);-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px)',null,document.body);}
    fogEl.style.opacity='1';clearTimeout(fogT);fogT=setTimeout(function(){fogEl.style.opacity='0';},4500);
    C.toast('🌫️ ערפל כבד יורד על הטירה… אי אפשר לראות');};

  /* ---- מתייוון 3: הפרעת קליטה (תג "חיבור לא יציב" מזויף אצל הקבוצה השנייה) ---- */
  API.sendJam=function(){var t=myTeam();if(!t)return false;C.pub('ev/jam',{t:t,ts:C.nowT()});return true;};
  var jamEl=null,jamT=0;
  C.evh.jam=function(o){var t=myTeam();if(!t||o.t===t)return;
    if(!jamEl){jamEl=el('div','position:fixed;top:48px;right:10px;z-index:46;pointer-events:none;direction:rtl;background:rgba(160,40,40,.92);color:#fff;border-radius:10px;padding:5px 12px;font-weight:700;font-size:15px;display:none',null,document.body);}
    jamEl.textContent='📡 חיבור לא יציב… מנסה להתחבר';jamEl.style.display='block';clearTimeout(jamT);jamT=setTimeout(function(){jamEl.style.display='none';},6000);C.sfx('bad');};

  /* ---- מארח 1: ספירה לאחור לכולם ---- */
  var cdEl=null,cdIv=0;
  function showCD(sec,label){
    if(!cdEl){cdEl=el('div','position:fixed;top:44px;left:50%;transform:translateX(-50%);z-index:61;direction:rtl;background:rgba(26,16,32,.92);color:#ffd27a;border:2px solid #d8a64a;border-radius:14px;padding:6px 16px;font-weight:700;font-size:20px;display:none;text-align:center',null,document.body);}
    clearInterval(cdIv);var end=Date.now()+sec*1000;cdEl.style.display='block';
    function tick(){var l=Math.max(0,Math.ceil((end-Date.now())/1000));cdEl.textContent='⏱️ '+label+' '+Math.floor(l/60)+':'+('0'+(l%60)).slice(-2);
      if(l<=0){clearInterval(cdIv);C.sfx('fan');cdEl.textContent='⏱️ הזמן נגמר!';setTimeout(function(){cdEl.style.display='none';},2500);}}
    tick();cdIv=setInterval(tick,1000);}
  API.sendCountdown=function(sec,label){sec=Math.max(10,Math.min(600,sec|0));label=String(label||'ספירה לאחור').slice(0,30);
    C.pub('ev/hcd',{s:sec,l:label,ts:C.nowT()});showCD(sec,label);return sec;};
  C.evh.hcd=function(o){showCD(Math.max(10,Math.min(600,o.s|0)),String(o.l||'ספירה לאחור').slice(0,30));};
  API.stopCD=function(){clearInterval(cdIv);if(cdEl)cdEl.style.display='none';};

  /* ---- מארח 2: כינוס בחדר ---- */
  API.sendGather=function(ri){ri=ri|0;C.pub('ev/hgather',{r:ri,ts:C.nowT()});C.showAnn('כולם מתכנסים: '+C.roomName(ri));C.feedLine({e:'📍',n:'המארח',m:'כולם מתכנסים ב'+C.roomName(ri),t:''});return C.roomName(ri);};
  C.evh.hgather=function(o){var nm=C.roomName(o.r);if(!nm)return;C.showAnn('המארח מזמין את כולם להתכנס ב'+nm);C.feedLine({e:'📍',n:'המארח',m:'כולם מתכנסים ב'+nm,t:''});C.sfx('chat');};

  /* ---- מארח 3: סערה לכולם (הבהוב ברק ורעם, ללא השפעה על המשחק) ---- */
  var stormEl=null;
  function storm(){
    if(!stormEl){stormEl=el('div','position:fixed;inset:0;z-index:44;pointer-events:none;opacity:0;background:rgba(235,240,255,.85);transition:opacity .12s',null,document.body);}
    var k=0;(function f(){stormEl.style.opacity=(k%2===0)?'1':'0';k++;if(k<5)setTimeout(f,k===1?90:140);})();
    C.sfx('zap');C.toast('⚡ ברק ורעם מעל הטירה! המארח מזמין סערה.');}
  API.sendStorm=function(){C.pub('ev/hstorm',{ts:C.nowT()});storm();return true;};
  C.evh.hstorm=function(){storm();C.feedLine({e:'⚡',n:'המארח',m:'סערה מעל הטירה',t:''});};

  /* ---- ממשק ---- */
  var lastH=0;
  function hcool(msg){if(Date.now()-lastH<8000){msg.textContent='חכו '+Math.ceil((8000-(Date.now()-lastH))/1000)+' שניות.';return true;}lastH=Date.now();return false;}
  function renderTk(){
    var card=document.querySelector('#tkm .card');if(!card)return;var box=$('tkRoles');
    if(!box){box=el('div','margin-top:8px;border-top:1px solid #5a4a6a;padding-top:6px',null,card);box.id='tkRoles';}
    box.textContent='';var c=tk();var msg=$('tkMsg');
    function row(lbl,n,fn){var b=el('button','',lbl+' ('+n+')',box);b.className='sm';b.style.cssText='display:block;margin:6px 0';b.disabled=n<=0;b.addEventListener('click',function(){if(C.tkCool())return;c[fn.k]--;C.saveMe();var r=fn();msg.textContent=fn.say(r);renderTk();});}
    var a=function(){return API.sendSight();};a.k='sight';a.say=function(r){return '🕵️ הקבוצה השנייה חושבת שמישהו נראה ב'+C.roomName(r)+'.';};
    var b=function(){return API.sendFog();};b.k='fog';b.say=function(){return '🌫️ ערפל ירד על הקבוצה השנייה לכמה שניות.';};
    row('🕵️ דיווח ראייה מזויף ביומן הקבוצה השנייה',c.sight,a);
    var d=function(){return API.sendJam();};d.k='jam';d.say=function(){return '📡 לקבוצה השנייה יוצג שהחיבור לא יציב לכמה שניות.';};
    row('🌫️ ערפל מטעה אצל הקבוצה השנייה',c.fog,b);
    row('📡 הפרעת קליטה אצל הקבוצה השנייה',c.jam,d);}
  function renderHost(){
    var card=document.querySelector('#host .card');if(!card||$('hostRoles'))return;
    var box=el('div','margin-top:10px;border-top:1px solid #8a7a5a;padding-top:8px',null,card);box.id='hostRoles';
    el('p','margin:0 0 6px;font-weight:700','🎛️ כלי מארח נוספים',box);
    var msg=el('div','min-height:18px;font-size:13px',null,null);
    var r1=el('div','display:flex;gap:6px;align-items:center;margin:6px 0',null,box);
    var sel=el('select','font-size:16px;padding:6px;flex:0 0 auto',null,r1);[[30,'30 שנ׳'],[60,'דקה'],[120,'2 דקות'],[300,'5 דקות']].forEach(function(q){var o=el('option',null,q[1],sel);o.value=q[0];});
    var bt=el('button','',' ⏱️ ספירה לאחור לכולם',r1);bt.className='sm';bt.style.flex='1';
    bt.addEventListener('click',function(){if(hcool(msg))return;var s=API.sendCountdown(+sel.value,'הפסקה / זמן נותר:');msg.textContent='⏱️ שודרה ספירה של '+s+' שניות ✓';});
    var r2=el('div','display:flex;gap:6px;align-items:center;margin:6px 0',null,box);
    var rs=el('select','font-size:16px;padding:6px;flex:0 0 auto;max-width:46%',null,r2);
    for(var i=0;i<C.nRooms();i++){var o=el('option',null,C.roomName(i),rs);o.value=i;}
    var bg=el('button','',' 📍 כינוס בחדר',r2);bg.className='sm';bg.style.flex='1';
    bg.addEventListener('click',function(){if(hcool(msg))return;var n=API.sendGather(+rs.value);msg.textContent='📍 הוזמנו כולם אל '+n+' ✓';});
    var r3=el('div','display:flex;gap:6px;margin:6px 0',null,box);var bs=el('button','',' ⚡ סערה לכולם',r3);bs.className='sm';bs.style.flex='1';
    bs.addEventListener('click',function(){if(hcool(msg))return;API.sendStorm();msg.textContent='⚡ הסערה שודרה לכולם ✓';});
    box.appendChild(msg);
    var stop=el('button','',' ⏹️ בטל ספירה',box);stop.className='sm';stop.addEventListener('click',function(){API.stopCD();C.pub('ev/hcd',{s:10,l:'בוטל',ts:C.nowT()});msg.textContent='הספירה אצלך בוטלה';});
  }
  var tkb=$('tkb'),bh=$('bHost');
  if(tkb)tkb.addEventListener('click',function(){if(C.iAmTraitor())renderTk();});
  if(bh)bh.addEventListener('click',function(){if(C.isHost())renderHost();});
  (C.feat=C.feat||{}).roles_tk_sight='ui';C.feat.roles_tk_fog='ui';C.feat.roles_host_countdown='ui';C.feat.roles_host_gather='ui';C.feat.roles_tk_jam='ui';C.feat.roles_host_storm='ui';
});
