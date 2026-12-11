/* wing_r64_roles (ריצה 64): מתייוון - "🔋 סוללה חלשה" (ev/r64bat, 2 שימושים), מתייוון - "🦎 לטאה" (ev/r64liz, 2 שימושים),
   מארח - "🐠 דגי זהב" (ev/r64fish), מארח - "🥁 תיפוף חג" (ev/r64drum), סאונד: נקישות מקל הליכה רחוקות על אבן.
   עלות לפריים: אפס (אנימציות CSS בלבד, אלמנט אחד לכל אפקט שמוחלף בהפעלה חוזרת, ניקוי אוטומטי). */
addWing('r64_roles',function(C){try{
  C.feat=C.feat||{};C.feats=C.feats||[];
  function reg(k,t){C.feat['roles_r64_'+k]=t||'roles';C.feats.push('r64:roles-'+k);}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function $(i){return document.getElementById(i);}
  function myTeam(){return C.me&&C.me.id?C.teamOf(C.me.id):null;}
  function tn(f,d,ty,v,w){try{if(typeof tone==='function')tone(f,d,ty,v,w);}catch(e){}}
  function isMuted(){try{return typeof muted==='function'&&muted();}catch(e){return false;}}
  var API=C.roles64=C.roles64||{};
  function tk(){var m=C.me;m.tk=m.tk||{};if(m.tk.r64bat==null)m.tk.r64bat=2;if(m.tk.r64liz==null)m.tk.r64liz=2;return m.tk;}
  var st=null;function css(){if(st)return;st=el('style',null,'@keyframes r64bt{0%,100%{opacity:.35}50%{opacity:1}}@keyframes r64lz{0%{transform:translateX(-14vw) scaleX(-1);opacity:0}8%{opacity:1}92%{opacity:1}100%{transform:translateX(114vw) scaleX(-1);opacity:0}}@keyframes r64fs{0%{transform:translateX(112vw);opacity:0}8%{opacity:1}92%{opacity:1}100%{transform:translateX(-16vw);opacity:0}}@keyframes r64dr{0%,100%{box-shadow:inset 0 0 0 rgba(255,200,80,0)}12%{box-shadow:inset 0 0 60px 14px rgba(255,200,80,.55)}40%{box-shadow:inset 0 0 0 rgba(255,200,80,0)}}',document.head);}
  function clean(o){if(o.e&&o.e.parentNode)o.e.parentNode.removeChild(o.e);o.e=null;}

  /* ---- מתייוון 1: סוללה חלשה - פס אזהרה מזויף מהבהב בראש המסך 5 שניות ---- */
  var bt={e:null,t:0};
  function battery(){try{css();clean(bt);
    bt.e=el('div','position:fixed;left:0;right:0;top:0;z-index:62;pointer-events:none;padding:8px 12px;text-align:center;font-size:15px;color:#fff;background:rgba(190,30,30,.88);direction:rtl;animation:r64bt .9s ease-in-out 6 both','🔋 הסוללה חלשה (3%) - המכשיר ייכבה בקרוב',document.body);
    clearTimeout(bt.t);bt.t=setTimeout(function(){clean(bt);},5600);
    tn(880,.12,'square',.006,0);tn(660,.12,'square',.006,.18);tn(440,.2,'square',.006,.36);}catch(e){}}
  API.battery=battery;
  API.sendBat=function(){var t=myTeam();if(!t)return false;C.pub('ev/r64bat',{t:t,ts:C.nowT()});return true;};
  C.evh.r64bat=function(o){try{var t=myTeam();if(!t||!o||o.t===t)return;battery();}catch(e){}};
  reg('tk_bat');

  /* ---- מתייוון 2: לטאה - לטאה זוחלת לאורך תחתית המסך 7 שניות ---- */
  var lz={e:null,t:0};
  function lizard(){try{css();clean(lz);
    lz.e=el('div','position:fixed;inset:0;z-index:62;pointer-events:none;overflow:hidden',null,document.body);
    el('div','position:absolute;left:0;bottom:12%;font-size:34px;opacity:0;animation:r64lz 6.5s linear 1 both','🦎',lz.e);
    clearTimeout(lz.t);lz.t=setTimeout(function(){clean(lz);},7000);
    for(var k=0;k<10;k++)tn(300+Math.random()*60,.03,'triangle',.003,k*.6);}catch(e){}}
  API.lizard=lizard;
  API.sendLiz=function(){var t=myTeam();if(!t)return false;C.pub('ev/r64liz',{t:t,ts:C.nowT()});return true;};
  C.evh.r64liz=function(o){try{var t=myTeam();if(!t||!o||o.t===t)return;lizard();C.toast('🦎 משהו זוחל על המסך שלכם!');}catch(e){}};
  reg('tk_liz');

  /* ---- מארח 1: דגי זהב שוחים לרוחב המסך ---- */
  var fs={e:null,t:0};
  function fish(){try{css();clean(fs);
    fs.e=el('div','position:fixed;inset:0;z-index:62;pointer-events:none;overflow:hidden',null,document.body);
    var em=['🐠','🐟','🐡','🐠'];
    for(var i=0;i<8;i++){el('div','position:absolute;left:0;top:'+(12+i*9)+'%;font-size:'+(22+(i%3)*8)+'px;opacity:0;animation:r64fs '+(5+(i%3)*.7)+'s ease-in-out '+(i*.45)+'s 1 both',em[i%4],fs.e);}
    clearTimeout(fs.t);fs.t=setTimeout(function(){clean(fs);},9500);
    [700,820,740,900].forEach(function(f,i){tn(f,.12,'sine',.008,i*.3);});}catch(e){}}
  API.fish=fish;
  API.sendFish=function(){C.pub('ev/r64fish',{ts:C.nowT()});fish();C.showAnn('🐠 המארח מציף את הטירה בדגי זהב שוחים!');return true;};
  C.evh.r64fish=function(){try{fish();C.feedLine({e:'🐠',n:'המארח',m:'להקת דגי זהב שוחה מעל הטירה',t:''});}catch(e){}};
  reg('host_fish');

  /* ---- מארח 2: תיפוף חג - הילה זהובה פועמת בקצב תופים ---- */
  var dr={e:null,t:0};
  function drum(){try{css();clean(dr);
    dr.e=el('div','position:fixed;inset:0;z-index:62;pointer-events:none;animation:r64dr .6s ease-out 8 both',null,document.body);
    clearTimeout(dr.t);dr.t=setTimeout(function(){clean(dr);},5200);
    for(var i=0;i<8;i++){tn(i%4===0?110:150,.14,'sine',.03,i*.6);if(i%2)tn(200,.08,'triangle',.012,i*.6+.3);}}catch(e){}}
  API.drum=drum;
  API.sendDrum=function(){C.pub('ev/r64drum',{ts:C.nowT()});drum();C.showAnn('🥁 המארח מתופף: כולם מרגישים את הקצב!');return true;};
  C.evh.r64drum=function(){try{drum();C.feedLine({e:'🥁',n:'המארח',m:'תיפוף חגיגי נשמע בטירה',t:''});}catch(e){}};
  reg('host_drum');

  /* ---- סאונד: נקישות מקל הליכה רחוקות על אבן ---- */
  function cane(){for(var i=0;i<4;i++)tn(260-i*8,.05,'triangle',.006,i*.55+(i>1?.2:0));}
  API.cane=function(){cane();return true;};
  var aOn=true;API.setAmbient=function(v){aOn=!!v;};
  setInterval(function(){try{if(!aOn||document.hidden||isMuted()||!C.me||!C.me.name)return;if(Math.random()<.1)cane();}catch(e){}},13000);
  reg('snd_cane','snd');

  /* ---- ממשק ---- */
  function renderTk(){try{var card=document.querySelector('#tkm .card');if(!card)return;var box=$('tkRoles64');
    if(!box){box=el('div','margin-top:6px',null,card);box.id='tkRoles64';}
    box.textContent='';var c=tk();var msg=$('tkMsg')||el('div');
    function row(lbl,k,fn,txt){var b=el('button','',lbl+' ('+c[k]+')',box);b.className='sm';b.style.cssText='display:block;margin:6px 0;min-height:48px';b.disabled=c[k]<=0;
      b.addEventListener('click',function(){if(C.tkCool())return;c[k]--;C.saveMe();fn();msg.textContent=txt;renderTk();});}
    row('🔋 סוללה חלשה','r64bat',API.sendBat,'🔋 האזהרה נשלחה לקבוצה השנייה.');
    row('🦎 לטאה','r64liz',API.sendLiz,'🦎 הלטאה נשלחה לקבוצה השנייה.');
  }catch(e){console.error('r64 renderTk',e);}}
  var last=0;
  function renderHost(){try{var card=document.querySelector('#host .card');if(!card||$('hostRoles64'))return;
    var box=el('div','margin-top:8px;border-top:1px solid #8a7a5a;padding-top:6px',null,card);box.id='hostRoles64';
    var msg=el('div','min-height:18px;font-size:13px');
    function hb(lbl,fn,ok){var b=el('button','',lbl,box);b.className='sm';b.style.cssText='display:block;margin:6px 0;min-height:48px';
      b.addEventListener('click',function(){if(Date.now()-last<10000){msg.textContent='חכו כמה שניות.';return;}last=Date.now();fn();msg.textContent=ok;});}
    hb('🐠 דגי זהב',API.sendFish,'🐠 הדגים שוחים ✓');
    hb('🥁 תיפוף חג',API.sendDrum,'🥁 התופים מתופפים ✓');
    box.appendChild(msg);
  }catch(e){console.error('r64 renderHost',e);}}
  var tkb=$('tkb'),bh=$('bHost');
  if(tkb)tkb.addEventListener('click',function(){if(C.iAmTraitor())setTimeout(renderTk,0);});
  if(bh)bh.addEventListener('click',function(){if(C.isHost())setTimeout(renderHost,0);});
}catch(e){console.error('r64_roles',e);}});
