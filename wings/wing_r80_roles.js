/* wing_r80_roles (ריצה 80): מתייוון - "🪩 דיסקו" (ev/r80disco, 2 שימושים), מתייוון - "🌀 ספירלה" (ev/r80spiral, 2 שימושים),
   מארח - "סרטי חג" (ev/r80streamers), סאונד: נקר רחוק, סאונד: פרה רחוקה, ביצועים: tone() לא יוצר צמתי שמע כשהמסך מוסתר.
   עלות לפריים: אפס (CSS בזמן הפעלה, טיימרים איטיים, אלמנט אחד לכל אפקט שמוחלף בהפעלה חוזרת). */
addWing('r80_roles',function(C){try{
  C.feat=C.feat||{};C.feats=C.feats||[];
  function reg(k,t){C.feat['roles_r80_'+k]=t||'roles';C.feats.push('r80:roles-'+k);}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function $(i){return document.getElementById(i);}
  function myTeam(){return C.me&&C.me.id?C.teamOf(C.me.id):null;}
  function tn(f,d,ty,v,w){try{if(typeof tone==='function')tone(f,d,ty,v,w);}catch(e){}}
  function isMuted(){try{return typeof muted==='function'&&muted();}catch(e){return false;}}
  var API=C.roles80=C.roles80||{};
  function tk(){var m=C.me;m.tk=m.tk||{};if(m.tk.r80disco==null)m.tk.r80disco=2;if(m.tk.r80spiral==null)m.tk.r80spiral=2;return m.tk;}
  var st=null;function css(){if(st&&st.parentNode)return;st=el('style',null,'@keyframes r80dc{0%{transform:translate(0,0) scale(.8)}100%{transform:translate(var(--x),var(--y)) scale(1.3)}}@keyframes r80sp{0%{transform:rotate(0)}100%{transform:rotate(240deg)}}@keyframes r80sw{0%{transform:translateY(-110%) rotate(0)}100%{transform:translateY(105vh) rotate(var(--r))}}@keyframes r80fd{0%{opacity:0}15%{opacity:1}85%{opacity:1}100%{opacity:0}}',document.head);}
  function clean(o){if(o.e&&o.e.parentNode)o.e.parentNode.removeChild(o.e);o.e=null;}
  function rnd(a,b){return a+Math.random()*(b-a);}

  /* ---- מתייוון 1: דיסקו - כתמי אור צבעוניים שקופים מרחפים ונעים על המסך 5 שניות (CSS בלבד) ---- */
  var ds={e:null,t:0};
  function disco(){try{css();clean(ds);
    ds.e=el('div','position:fixed;inset:0;z-index:62;pointer-events:none;overflow:hidden;animation:r80fd 5.4s ease-in-out 1 both',null,document.body);
    var cols=['255,60,120','60,170,255','255,220,60','90,230,120','190,90,255'];
    for(var i=0;i<9;i++){var d=el('div','position:absolute;left:'+rnd(-5,85).toFixed(1)+'%;top:'+rnd(-5,85).toFixed(1)+'%;width:'+(90+(i%3)*50)+'px;height:'+(90+(i%3)*50)+'px;border-radius:50%;background:radial-gradient(circle,rgba('+cols[i%5]+',.5),rgba('+cols[i%5]+',0) 70%);animation:r80dc '+(1.1+(i%4)*.3)+'s ease-in-out '+(i*.1)+'s 4 alternate both',null,ds.e);
      d.style.setProperty('--x',(Math.random()*120-60).toFixed(0)+'px');d.style.setProperty('--y',(Math.random()*120-60).toFixed(0)+'px');}
    clearTimeout(ds.t);ds.t=setTimeout(function(){clean(ds);},5800);
    for(var j=0;j<8;j++)tn(j%2?330:262,.18,'square',.004,j*.6);}catch(e){}}
  API.disco=disco;
  API.sendDisco=function(){var t=myTeam();if(!t)return false;C.pub('ev/r80disco',{t:t,ts:C.nowT()});return true;};
  C.evh.r80disco=function(o){try{var t=myTeam();if(!t||!o||o.t===t)return;disco();C.toast('🪩 מישהו הפעיל דיסקו על המסך שלכם!');}catch(e){}};
  reg('tk_disco');

  /* ---- מתייוון 2: ספירלה - ספירלה היפנוטית שקופה מסתובבת באיטיות במרכז המסך 5 שניות ---- */
  var sp={e:null,t:0};
  function spiral(){try{css();clean(sp);
    sp.e=el('div','position:fixed;inset:0;z-index:62;pointer-events:none;overflow:hidden;animation:r80fd 5.4s ease-in-out 1 both',null,document.body);
    el('div','position:absolute;left:50%;top:50%;width:150vmax;height:150vmax;margin:-75vmax 0 0 -75vmax;opacity:.22;background:repeating-conic-gradient(#000 0 12deg,#fff 12deg 24deg);border-radius:50%;animation:r80sp 5.4s linear 1 both',null,sp.e);
    clearTimeout(sp.t);sp.t=setTimeout(function(){clean(sp);},5800);
    for(var k=0;k<6;k++)tn(220+k*40,.5,'sine',.004,k*.8);}catch(e){}}
  API.spiral=spiral;
  API.sendSpiral=function(){var t=myTeam();if(!t)return false;C.pub('ev/r80spiral',{t:t,ts:C.nowT()});return true;};
  C.evh.r80spiral=function(o){try{var t=myTeam();if(!t||!o||o.t===t)return;spiral();C.toast('🌀 הסתכלו עליהם בעיניים: ספירלה על המסך שלכם!');}catch(e){}};
  reg('tk_spiral');

  /* ---- מארח: סרטי חג - סרטים כחולים-לבנים-זהובים יורדים ונעים בעדינות, 6 שניות ---- */
  var sw={e:null,t:0};
  function streamers(){try{css();clean(sw);
    sw.e=el('div','position:fixed;inset:0;z-index:62;pointer-events:none;overflow:hidden',null,document.body);
    var cols=['#4dabf7','#ffffff','#ffd43b'];
    for(var i=0;i<16;i++){var s=el('div','position:absolute;top:0;left:'+(2+i*6.2)+'%;width:'+(5+(i%3)*2)+'px;height:'+(60+(i%4)*22)+'px;border-radius:3px;background:'+cols[i%3]+';opacity:.9;animation:r80sw '+(3.2+(i%5)*.45)+'s ease-in '+((i%7)*.28)+'s 1 both',null,sw.e);
      s.style.setProperty('--r',((i%2?1:-1)*(60+i*9))+'deg');}
    clearTimeout(sw.t);sw.t=setTimeout(function(){clean(sw);},6400);
    [659,784,988,1319].forEach(function(f,i){tn(f,.3,'triangle',.012,i*.14);});}catch(e){}}
  API.streamers=streamers;
  API.sendStreamers=function(){C.pub('ev/r80streamers',{ts:C.nowT()});streamers();C.showAnn('🎗️ המארח פורש סרטי חג: בהצלחה לכולם!');return true;};
  C.evh.r80streamers=function(){try{streamers();C.feedLine({e:'🎗️',n:'המארח',m:'סרטי חג יורדים על הטירה!',t:''});}catch(e){}};
  reg('host_streamers');

  /* ---- סאונד 1: נקר רחוק (דפיקות קצרות וחדות), סאונד 2: פרה רחוקה (געייה נמוכה) ---- */
  API.woodpecker=function(){for(var b=0;b<2;b++)for(var i=0;i<6;i++){tn(1700+(i%2)*60,.025,'square',.006,b*1.1+i*.07);tn(420,.04,'sine',.01,b*1.1+i*.07);}return true;};
  API.cow=function(){tn(135,.9,'sawtooth',.006,0);tn(118,1.1,'sawtooth',.006,.25);tn(100,.8,'sawtooth',.005,.7);tn(270,.9,'sine',.004,0);return true;};
  var aOn=true;API.setAmbient=function(v){aOn=!!v;};
  setInterval(function(){try{if(!aOn||document.hidden||isMuted()||!C.me||!C.me.name)return;
    var r=String((window.curRoom&&window.curRoom.id)||'');
    if(/^g_/.test(r)){var x=Math.random();if(x<.08)API.woodpecker();else if(x<.14)API.cow();}}catch(e){}},19000);
  reg('snd_woodpecker','snd');reg('snd_cow','snd');

  /* ---- ביצועים: כשהמסך מוסתר r58 משהה את AudioContext, אבל tone() המשיך ליצור oscillator+gain (בשני צמתים לכל צליל) בזמן קפוא;
     הם נערמו ופרצו יחד בחזרה (פרץ רעש + עומס). עכשיו tone() חוזר מיד כשהמסך מוסתר. אין שינוי התנהגות: ממילא לא נשמע דבר. ---- */
  var hid=0;
  try{var o0=window.tone;if(typeof o0==='function'&&!o0.__r80){
    var w=function(){if(document.hidden){hid++;return;}return o0.apply(this,arguments);};
    w.__r80=1;window.tone=w;}}catch(e){}
  API.hiddenSkipped=function(){return hid;};
  reg('perf_tone_hidden','perf');

  /* ---- ממשק (כמו r60) ---- */
  function renderTk(){try{var card=document.querySelector('#tkm .card');if(!card)return;var box=$('tkRoles80');
    if(!box){box=el('div','margin-top:6px',null,card);box.id='tkRoles80';}
    box.textContent='';var c=tk();var msg=$('tkMsg')||el('div');
    function row(lbl,k,fn,txt){var b=el('button','',lbl+' ('+c[k]+')',box);b.className='sm';b.style.cssText='display:block;margin:6px 0;min-height:48px';b.disabled=c[k]<=0;
      b.addEventListener('click',function(){if(C.tkCool())return;c[k]--;C.saveMe();fn();msg.textContent=txt;renderTk();});}
    row('🪩 דיסקו','r80disco',API.sendDisco,'🪩 הדיסקו נשלח לקבוצה השנייה.');
    row('🌀 ספירלה','r80spiral',API.sendSpiral,'🌀 הספירלה נשלחה לקבוצה השנייה.');
  }catch(e){console.error('r80 renderTk',e);}}
  var last=0;
  function renderHost(){try{var card=document.querySelector('#host .card');if(!card||$('hostRoles80'))return;
    var box=el('div','margin-top:8px;border-top:1px solid #8a7a5a;padding-top:6px',null,card);box.id='hostRoles80';
    var msg=el('div','min-height:18px;font-size:13px');
    var b=el('button','','🎗️ סרטי חג',box);b.className='sm';b.style.cssText='display:block;margin:6px 0;min-height:48px';
    b.addEventListener('click',function(){if(Date.now()-last<10000){msg.textContent='חכו כמה שניות.';return;}last=Date.now();API.sendStreamers();msg.textContent='🎗️ הסרטים יורדים ✓';});
    box.appendChild(msg);
  }catch(e){console.error('r80 renderHost',e);}}
  var tkb=$('tkb'),bh=$('bHost');
  if(tkb)tkb.addEventListener('click',function(){if(C.iAmTraitor())setTimeout(renderTk,0);});
  if(bh)bh.addEventListener('click',function(){if(C.isHost())setTimeout(renderHost,0);});
}catch(e){console.error('r80_roles',e);}});
