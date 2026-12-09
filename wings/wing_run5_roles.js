/* wing_run5_roles (ריצה 5): שתי יכולות מתייוון, שתי יכולות מארח ושני צלילי אווירה.
   בנוי על C.evh / C.pub / C.tkCool כמו wing_roles. עלות לפריים: אפס (רק setInterval בקצב נמוך). */
addWing('wing_run5_roles',function(C){
  C.feat=C.feat||{};C.feats=C.feats||[];
  function reg(k){C.feat['roles_r5_'+k]='ui';C.feats.push('run5:roles-'+k);}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function $(i){return document.getElementById(i);}
  function myTeam(){return C.me&&C.me.id?C.teamOf(C.me.id):null;}
  function isMuted(){try{return typeof muted==='function'&&muted();}catch(e){return false;}}
  function tn(f,d,ty,v,w){try{if(typeof tone==='function')tone(f,d,ty,v,w);}catch(e){}}
  var API=C.roles5={};
  function tk(){var m=C.me;m.tk=m.tk||{};if(m.tk.r5noise==null)m.tk.r5noise=2;if(m.tk.r5rumor==null)m.tk.r5rumor=2;return m.tk;}

  /* ---- מתייוון 1: רעש מזויף ---- */
  try{
    var NOISES=['חריקת רצפה','שבירת זכוכית רחוקה','נקישות מתכת','צעדים מהירים','גרירת רהיט'];
    API.sendNoise=function(){var t=myTeam();if(!t)return false;var r=Math.floor(Math.random()*C.nRooms());
      C.pub('ev/r5noise',{t:t,r:r,k:Math.floor(Math.random()*NOISES.length),ts:C.nowT()});return r;};
    C.evh.r5noise=function(o){try{var t=myTeam();if(!t||o.t===t)return;var nm=C.roomName(o.r);if(!nm)return;
      var m='נשמעה '+NOISES[(o.k|0)%NOISES.length]+' מכיוון '+nm;
      C.feedLine({e:'🔊',n:'יומן הטירה',m:m,t:''});C.toast('🔊 '+m);
      tn(140,.1,'square',.05,0);tn(95,.12,'square',.05,.18);tn(180,.08,'sawtooth',.04,.4);}catch(e){}};
    reg('tk_noise');
  }catch(e){console.error('r5 noise',e);}

  /* ---- מתייוון 2: שמועת דלת פתוחה ---- */
  try{
    API.sendRumor=function(){var t=myTeam();if(!t)return false;var r=Math.floor(Math.random()*C.nRooms());
      C.pub('ev/r5rumor',{t:t,r:r,ts:C.nowT()});return r;};
    C.evh.r5rumor=function(o){try{var t=myTeam();if(!t||o.t===t)return;var nm=C.roomName(o.r);if(!nm)return;
      var m='שמועה בטירה: ה'+(nm.charAt(0)==='ה'?nm.slice(1):nm)+' נפתח זה עתה';
      C.feedLine({e:'🗝️',n:'שמועה',m:m,t:''});C.toast('🗝️ '+m);
      tn(880,.07,'triangle',.05,0);tn(660,.07,'triangle',.05,.09);tn(1100,.15,'triangle',.05,.2);}catch(e){}};
    reg('tk_rumor');
  }catch(e){console.error('r5 rumor',e);}

  /* ---- מארח 1: רמז בונוס כללי ---- */
  var TIPS=['בדקו כל חפץ בחדר, לחיצה על חפצים חושפת פרטים','חפשו מספרים וסמלים חוזרים על הקירות','דברו בצ׳אט הקבוצה, מישהו אולי כבר ראה את הרמז','חדר שננעל בפניכם אולי נפתח דרך חדר אחר','קראו את השלטים לאט, ההנחיה לפעמים מסתתרת בהם','אל תתקעו: עברו לחדר אחר ותחזרו עם מבט רענן'];
  try{
    API.sendBonusHint=function(i){var k=(i==null?Math.floor(Math.random()*TIPS.length):i)%TIPS.length;
      C.pub('ev/r5hint',{k:k,ts:C.nowT()});showHint(k);return TIPS[k];};
    function showHint(k){var m='💡 רמז בונוס מהמארח: '+TIPS[k%TIPS.length];C.showAnn(m);C.feedLine({e:'💡',n:'המארח',m:TIPS[k%TIPS.length],t:''});tn(784,.12,'triangle',.06,0);tn(1047,.2,'triangle',.06,.1);}
    C.evh.r5hint=function(o){try{showHint(o.k|0);}catch(e){}};
    reg('host_bonushint');
  }catch(e){console.error('r5 hint',e);}

  /* ---- מארח 2: חגיגת הקפאה ---- */
  var frEl=null,frT=0;
  try{
    function showFreeze(){
      if(!frEl){frEl=el('div','position:fixed;inset:0;z-index:62;pointer-events:none;opacity:0;transition:opacity .6s;background:radial-gradient(ellipse at center,rgba(180,225,255,.10),rgba(120,190,255,.34));direction:rtl;display:flex;align-items:center;justify-content:center',null,document.body);
        el('div','font-size:26px;font-weight:700;color:#e8f6ff;text-shadow:0 0 12px #5cf;background:rgba(10,30,60,.55);padding:10px 18px;border-radius:14px;text-align:center','❄️ המארח הקפיא את החגיגה ❄️\nכולם עוצרים לנשימה',frEl).style.whiteSpace='pre-line';}
      frEl.style.opacity='1';clearTimeout(frT);frT=setTimeout(function(){frEl.style.opacity='0';},5000);
      [1319,1568,1976,2349].forEach(function(f,i){tn(f,.4,'sine',.04,i*.12);});}
    API.sendFreeze=function(){C.pub('ev/r5freeze',{ts:C.nowT()});showFreeze();return true;};
    C.evh.r5freeze=function(){try{showFreeze();}catch(e){}};
    reg('host_freeze');
  }catch(e){console.error('r5 freeze',e);}

  /* ---- ממשק ---- */
  function renderTk5(){try{
    var card=document.querySelector('#tkm .card');if(!card)return;var box=$('tkRoles5');
    if(!box){box=el('div','margin-top:6px',null,card);box.id='tkRoles5';}
    box.textContent='';var c=tk();var msg=$('tkMsg')||el('div');
    function row(lbl,n,key,fn,say){var b=el('button','',lbl+' ('+n+')',box);b.className='sm';b.style.cssText='display:block;margin:6px 0';b.disabled=n<=0;
      b.addEventListener('click',function(){if(C.tkCool())return;c[key]--;C.saveMe();var r=fn();msg.textContent=say(r);renderTk5();});}
    row('🔊 רעש מזויף אצל הקבוצה השנייה',c.r5noise,'r5noise',API.sendNoise,function(r){return '🔊 הקבוצה השנייה שמעה רעש מוזר מכיוון '+C.roomName(r)+'.';});
    row('🗝️ שמועה על חדר שנפתח',c.r5rumor,'r5rumor',API.sendRumor,function(r){return '🗝️ שמועה שקרית על '+C.roomName(r)+' נשלחה לקבוצה השנייה.';});
  }catch(e){console.error('r5 renderTk',e);}}
  var lastH5=0;
  function hcool(msg){if(Date.now()-lastH5<8000){msg.textContent='חכו '+Math.ceil((8000-(Date.now()-lastH5))/1000)+' שניות.';return true;}lastH5=Date.now();return false;}
  function renderHost5(){try{
    var card=document.querySelector('#host .card');if(!card||$('hostRoles5'))return;
    var box=el('div','margin-top:8px;border-top:1px solid #8a7a5a;padding-top:6px',null,card);box.id='hostRoles5';
    var msg=el('div','min-height:18px;font-size:13px');
    var b1=el('button','','💡 רמז בונוס כללי לכולם',box);b1.className='sm';b1.style.cssText='display:block;margin:6px 0';
    b1.addEventListener('click',function(){if(hcool(msg))return;API.sendBonusHint();msg.textContent='💡 שודר רמז כללי ✓';});
    var b2=el('button','','❄️ חגיגת הקפאה',box);b2.className='sm';b2.style.cssText='display:block;margin:6px 0';
    b2.addEventListener('click',function(){if(hcool(msg))return;API.sendFreeze();msg.textContent='❄️ החגיגה הוקפאה לחמש שניות ✓';});
    box.appendChild(msg);
  }catch(e){console.error('r5 renderHost',e);}}
  var tkb=$('tkb'),bh=$('bHost');
  if(tkb)tkb.addEventListener('click',function(){if(C.iAmTraitor())setTimeout(renderTk5,0);});
  if(bh)bh.addEventListener('click',function(){if(C.isHost())setTimeout(renderHost5,0);});

  /* ---- אווירה 1: צלצול שעון בשעה עגולה (סלון, מבוא המגדל, ספרייה) ---- */
  function rid(){try{return curRoom&&curRoom.id;}catch(e){return null;}}
  function isStarted(){try{return typeof started==='undefined'||!!started;}catch(e){return true;}}
  try{
    API.chime=function(n){n=Math.max(1,Math.min(12,n|0||1));if(isMuted())return 0;for(var i=0;i<n;i++){tn(392,1.1,'sine',.05,i*.9);tn(196,1.3,'triangle',.03,i*.9);}return n;};
    var lastHr=-1;
    setInterval(function(){try{var d=new Date(),h=d.getHours();if(d.getMinutes()!==0||h===lastHr||!isStarted())return;
      if(['hall','tower','f2_lib'].indexOf(rid())<0)return;lastHr=h;API.chime(h%12||12);}catch(e){}},20000);
    reg('amb_clock');
  }catch(e){console.error('r5 clock',e);}

  /* ---- אווירה 2: רוח רכה בגן (רק כשנמצאים בחדר גן, בקצב נמוך) ---- */
  try{
    var nb=null,windIv=0;
    API.wind=function(){if(isMuted())return false;var a=typeof ac==='function'?ac():null;if(!a)return false;
      if(!nb){nb=a.createBuffer(1,a.sampleRate*2,a.sampleRate);var d=nb.getChannelData(0);for(var i=0;i<d.length;i++)d[i]=Math.random()*2-1;}
      var s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain(),t0=a.currentTime;s.buffer=nb;f.type='bandpass';f.frequency.value=420+Math.random()*300;f.Q.value=.7;
      g.gain.setValueAtTime(.0001,t0);g.gain.linearRampToValueAtTime(.035,t0+1.2);g.gain.linearRampToValueAtTime(.0001,t0+2.6);
      s.connect(f);f.connect(g);g.connect(a.destination);s.start(t0);s.stop(t0+2.7);return true;};
    setInterval(function(){try{var r=rid(),inGarden=!!r&&String(r).indexOf('g_')===0&&isStarted();
      if(inGarden&&!windIv){windIv=setInterval(function(){API.wind();},7000);}
      else if(!inGarden&&windIv){clearInterval(windIv);windIv=0;}}catch(e){}},3000);
    reg('amb_wind');
  }catch(e){console.error('r5 wind',e);}
});
