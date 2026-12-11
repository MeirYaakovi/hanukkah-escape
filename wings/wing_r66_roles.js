/* wing_r66_roles (ריצה 66): מתייוון - "סוללה חלשה" (ev/r66batt, 2 שימושים), מתייוון - "התראות שווא" (ev/r66notif, 2 שימושים),
   מארח - "תווים צפים" (ev/r66notes), סאונד: חריקת דלת רחוקה (פנים), סאונד: רעם רחוק (חוץ וגבוה),
   ביצועים: עצמים שה-cull הסתיר לא מעדכנים מטריצות בכל פריים (CASTLE.roles66.freezeCulled, מדידה: bench/stats).
   עלות לפריים: אפס לאפקטים (CSS בזמן הפעלה, אלמנט שורש אחד לכל אפקט שמוחלף בהפעלה חוזרת). */
addWing('r66_roles',function(C){try{
  C.feat=C.feat||{};C.feats=C.feats||[];
  function reg(k,t){C.feat['roles_r66_'+k]=t||'roles';C.feats.push('r66:roles-'+k);}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function $(i){return document.getElementById(i);}
  function myTeam(){return C.me&&C.me.id?C.teamOf(C.me.id):null;}
  function tn(f,d,ty,v,w){try{if(typeof tone==='function')tone(f,d,ty,v,w);}catch(e){}}
  function isMuted(){try{return typeof muted==='function'&&muted();}catch(e){return false;}}
  var API=C.roles66=C.roles66||{};
  function tk(){var m=C.me;m.tk=m.tk||{};if(m.tk.r66batt==null)m.tk.r66batt=2;if(m.tk.r66notif==null)m.tk.r66notif=2;return m.tk;}
  var st=null;function css(){if(st&&st.parentNode)return;st=el('style',null,'@keyframes r66bt{0%{transform:translateY(-120%)}10%{transform:translateY(0)}90%{transform:translateY(0)}100%{transform:translateY(-120%)}}@keyframes r66dr{from{width:100%}to{width:3%}}@keyframes r66bl{0%,100%{opacity:1}50%{opacity:.35}}@keyframes r66nf{0%{transform:translateX(120%);opacity:0}10%{transform:translateX(0);opacity:1}86%{transform:translateX(0);opacity:1}100%{transform:translateX(120%);opacity:0}}@keyframes r66nt{0%{transform:translateY(0) rotate(-8deg);opacity:0}12%{opacity:1}100%{transform:translateY(-112vh) rotate(12deg);opacity:.9}}',document.head);}
  function clean(o){if(o.e&&o.e.parentNode)o.e.parentNode.removeChild(o.e);o.e=null;}

  /* ---- מתייוון 1: סוללה חלשה - כרזה אדומה "סוללה 3%" עם סוללה שמתרוקנת (7 שניות, לא חוסמת לחיצות) ---- */
  var bt={e:null,t:0};
  function batt(){try{css();clean(bt);
    bt.e=el('div','position:fixed;top:0;left:0;right:0;z-index:63;pointer-events:none;background:linear-gradient(#7a1010,#a01818);color:#fff;direction:rtl;padding:10px 12px;display:flex;align-items:center;gap:10px;box-shadow:0 4px 14px rgba(0,0,0,.6);animation:r66bt 7s ease-in-out 1 both',null,document.body);
    var cell=el('div','width:46px;height:22px;border:3px solid #fff;border-radius:4px;padding:2px;position:relative;flex:none',null,bt.e);
    el('div','height:100%;background:#ff5a4a;animation:r66dr 5s linear 1 forwards,r66bl 1s ease-in-out 1.5s 4',null,cell);
    var tx=el('div','font-size:15px;font-weight:bold;line-height:1.25',null,bt.e);
    el('div','','🪫 סוללה חלשה: 3%',tx);el('div','font-size:12px;font-weight:normal;opacity:.9','המכשיר עומד להיכבות. חברו מטען!',tx);
    clearTimeout(bt.t);bt.t=setTimeout(function(){clean(bt);},7400);
    [880,740,620,520].forEach(function(f,i){tn(f,.14,'square',.005,i*.22);});}catch(e){}}
  API.batt=batt;
  API.sendBatt=function(){var t=myTeam();if(!t)return false;C.pub('ev/r66batt',{t:t,ts:C.nowT()});return true;};
  C.evh.r66batt=function(o){try{var t=myTeam();if(!t||!o||o.t===t)return;batt();C.toast('🪫 סוללה חלשה אצלכם!');}catch(e){}};
  reg('tk_batt');

  /* ---- מתייוון 2: התראות שווא - ארבעה כרטיסי "הודעה חדשה" נכנסים מהצד (8 שניות) ---- */
  var nf={e:null,t:0},NF=[['💬','דנה','מי הדליק את הנר בלי לשאול?'],['📧','מערכת הטירה','חשד לבגידה בקבוצה שלכם'],['🔔','תזכורת','הדלת האחורית נשארה פתוחה'],['💬','אבא','איפה אתם? הסופגניות מתקררות']];
  function notif(){try{css();clean(nf);
    nf.e=el('div','position:fixed;top:64px;left:0;right:0;z-index:62;pointer-events:none;overflow:hidden;padding:0 10px',null,document.body);
    for(var i=0;i<NF.length;i++){var c=el('div','margin-bottom:8px;background:rgba(245,245,250,.96);color:#1a1a24;border-radius:14px;padding:9px 12px;direction:rtl;box-shadow:0 3px 10px rgba(0,0,0,.45);opacity:0;animation:r66nf 6.6s ease-out '+(i*.9)+'s 1 both',null,nf.e);
      el('div','font-size:12px;opacity:.65',NF[i][0]+' '+NF[i][1],c);el('div','font-size:14px;font-weight:bold',NF[i][2],c);}
    clearTimeout(nf.t);nf.t=setTimeout(function(){clean(nf);},11000);
    for(var k=0;k<4;k++){tn(1180,.07,'sine',.006,k*.9);tn(1570,.1,'sine',.006,k*.9+.08);}}catch(e){}}
  API.notif=notif;
  API.sendNotif=function(){var t=myTeam();if(!t)return false;C.pub('ev/r66notif',{t:t,ts:C.nowT()});return true;};
  C.evh.r66notif=function(o){try{var t=myTeam();if(!t||!o||o.t===t)return;notif();C.toast('🔔 הגיעו אליכם הודעות מוזרות!');}catch(e){}};
  reg('tk_notif');

  /* ---- מארח: תווים צפים - תווי מוזיקה עולים על המסך אצל כולם עם לחן פנטטוני עדין ---- */
  var nt={e:null,t:0};
  function notes(){try{css();clean(nt);
    nt.e=el('div','position:fixed;inset:0;z-index:62;pointer-events:none;overflow:hidden',null,document.body);
    var G=['🎵','🎶','♪','♫'];
    for(var i=0;i<14;i++)el('div','position:absolute;bottom:-12vh;left:'+((i*31+6)%90)+'%;font-size:'+(26+(i*11%24))+'px;color:#ffe9a8;text-shadow:0 0 8px #d9a520,0 2px 3px #000;opacity:0;animation:r66nt '+(4.6+(i%4)*.5)+'s ease-out '+((i%7)*.6)+'s 1 both',G[i%4],nt.e);
    [523,587,659,784,880,784,659,587].forEach(function(f,i){tn(f,.3,'triangle',.011,i*.34);});
    clearTimeout(nt.t);nt.t=setTimeout(function(){clean(nt);},9800);}catch(e){}}
  API.notes=notes;
  var last=0;
  API.sendNotes=function(){C.pub('ev/r66notes',{ts:C.nowT()});notes();C.showAnn('🎵 המארח מנגן לכולם!');return true;};
  C.evh.r66notes=function(){try{notes();C.feedLine({e:'🎵',n:'המארח',m:'תווים צפים בטירה',t:''});}catch(e){}};
  reg('host_notes');

  /* ---- סאונד 1: חריקת דלת רחוקה (גליסנדו עולה ויורד, קצר ושקט) ---- */
  API.creak=function(){for(var i=0;i<9;i++){tn(150+Math.sin(i/8*Math.PI)*90+(i%2)*14,.1,'sawtooth',.0032,i*.075);}tn(70,.7,'sine',.004,0);return true;};
  /* ---- סאונד 2: רעם רחוק (שלוש גלי רעש נמוך שדועכים) ---- */
  API.thunder=function(){[0,.5,1.3].forEach(function(d,j){for(var k=0;k<4;k++)tn(52+k*13+Math.random()*10,1.1-j*.2,'triangle',.011-j*.003,d+k*.06);});tn(36,2,'sine',.012,0);return true;};
  var aOn=true;API.setAmbient=function(v){aOn=!!v;};
  setInterval(function(){try{if(!aOn||document.hidden||isMuted()||!C.me||!C.me.name)return;
    var r=String((window.curRoom&&window.curRoom.id)||''),x=Math.random();
    if(/^(g_|roof|tower|attic)/.test(r)){if(x<.08)API.thunder();}
    else if(/^(f2_|b_|archive|salon|hall|prod|garage)/.test(r)){if(x<.1)API.creak();}}catch(e){}},21000);
  reg('snd_creak','snd');reg('snd_thunder','snd');

  /* ---- ביצועים: מערכת ה-cull הקיימת מסתירה (visible=false) עצמים רחוקים, אבל three.js ממשיך לעדכן את מטריצות כל תת-העץ שלהם בכל פריים
     (scene.updateMatrixWorld עובר גם על עצמים מוסתרים). כאן מחליפים לעצם שהוסתר ע"י cull את updateMatrixWorld שלו בגרסה ריקה;
     כשה-cull מחזיר אותו לתצוגה, הגרסה הריקה מוחקת את עצמה ומריצה עדכון מלא (force) באותו פריים, כך שאין מצב תקוע. סריקה כל 0.4 שנייה. ---- */
  var pf={on:true,n:0,t:0};
  function stub(force){
    if(this.userData&&this.userData._culled&&pf.on)return;
    delete this.updateMatrixWorld;this.matrixWorldNeedsUpdate=true;this.updateMatrixWorld(true);}
  function sweep(){try{if(!pf.on)return;var ch=C.scene.children,n=0;
    for(var i=0;i<ch.length;i++){var o=ch[i];
      if(o.userData&&o.userData._culled&&!o.isLight&&!o.isCamera&&!Object.prototype.hasOwnProperty.call(o,'updateMatrixWorld'))o.updateMatrixWorld=stub;
      if(Object.prototype.hasOwnProperty.call(o,'updateMatrixWorld'))n++;}
    pf.n=n;}catch(e){}}
  function unstub(){C.scene.children.forEach(function(o){if(Object.prototype.hasOwnProperty.call(o,'updateMatrixWorld')){delete o.updateMatrixWorld;o.matrixWorldNeedsUpdate=true;}});pf.n=0;}
  API.freezeCulled=function(on){pf.on=on!==false;if(!pf.on)unstub();else sweep();return pf.on;};
  API.sweep=sweep;
  function count(o){var c=0;o.traverse(function(){c++;});return c;}
  API.stats=function(){var fr=0,tot=0;C.scene.children.forEach(function(o){var f=Object.prototype.hasOwnProperty.call(o,'updateMatrixWorld');if(f)fr+=count(o);});tot=count(C.scene);
    return {frozenTop:pf.n,frozenObjs:fr,totalObjs:tot,on:pf.on};};
  /* מדידה: זמן scene.updateMatrixWorld() ממוצע ל-N קריאות (מ"ש) */
  API.bench=function(N){N=N||30;var t0=performance.now();for(var i=0;i<N;i++)C.scene.updateMatrixWorld();return (performance.now()-t0)/N;};
  clearInterval(pf.t);pf.t=setInterval(sweep,400);
  reg('perf_cullmatrix','ui');

  /* ---- ממשק ---- */
  function renderTk(){try{var card=document.querySelector('#tkm .card');if(!card)return;var box=$('tkRoles66');
    if(!box){box=el('div','margin-top:6px',null,card);box.id='tkRoles66';}
    box.textContent='';var c=tk();var msg=$('tkMsg')||el('div');
    function row(lbl,k,fn,txt){var b=el('button','',lbl+' ('+c[k]+')',box);b.className='sm';b.style.cssText='display:block;margin:6px 0;min-height:48px';b.disabled=c[k]<=0;
      b.addEventListener('click',function(){if(C.tkCool())return;c[k]--;C.saveMe();fn();msg.textContent=txt;renderTk();});}
    row('🪫 סוללה חלשה','r66batt',API.sendBatt,'🪫 הסוללה החלשה נשלחה לקבוצה השנייה.');
    row('🔔 התראות שווא','r66notif',API.sendNotif,'🔔 ההתראות נשלחו לקבוצה השנייה.');
  }catch(e){console.error('r66 renderTk',e);}}
  function renderHost(){try{var card=document.querySelector('#host .card');if(!card||$('hostRoles66'))return;
    var box=el('div','margin-top:8px;border-top:1px solid #8a7a5a;padding-top:6px',null,card);box.id='hostRoles66';
    var msg=el('div','min-height:18px;font-size:13px');
    var b=el('button','','🎵 תווים צפים',box);b.className='sm';b.style.cssText='display:block;margin:6px 0;min-height:48px';
    b.addEventListener('click',function(){if(Date.now()-last<10000){msg.textContent='חכו כמה שניות.';return;}last=Date.now();API.sendNotes();msg.textContent='🎵 התווים עלו ✓';});
    box.appendChild(msg);
  }catch(e){console.error('r66 renderHost',e);}}
  var tkb=$('tkb'),bh=$('bHost');
  if(tkb)tkb.addEventListener('click',function(){if(C.iAmTraitor())setTimeout(renderTk,0);});
  if(bh)bh.addEventListener('click',function(){if(C.isHost())setTimeout(renderHost,0);});
}catch(e){console.error('r66_roles',e);}});
