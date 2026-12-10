/* wing_r42_roles (ריצה 42): מתייוון - "זום מגוחך" (הקנבס מוגדל 4 שניות) ו"צפרדעים" (גשם צפרדעים 5 שניות),
   מארח - "ניגון מעוז צור" (תווים עולים + מנגינה), סאונד אווירה לפי אזור (עורב בחוץ, תקתוק בהיכלים, פלופ מים במרתף).
   עלות לפריים: אפס (CSS בזמן הפעלה + טיימרים איטיים, מכובד השתקה). */
addWing('r42_roles',function(C){try{
  C.feat=C.feat||{};C.feats=C.feats||[];
  function reg(k,t){C.feat['roles_r42_'+k]=t||'roles';C.feats.push('r42:roles-'+k);}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function $(i){return document.getElementById(i);}
  function myTeam(){return C.me&&C.me.id?C.teamOf(C.me.id):null;}
  function tn(f,d,ty,v,w){try{if(typeof tone==='function')tone(f,d,ty,v,w);}catch(e){}}
  function isMuted(){try{return typeof muted==='function'&&muted();}catch(e){return false;}}
  var API=C.roles42=C.roles42||{};
  function tk(){var m=C.me;m.tk=m.tk||{};if(m.tk.r42zoom==null)m.tk.r42zoom=2;if(m.tk.r42frog==null)m.tk.r42frog=2;return m.tk;}
  var st=null;function css(){if(st)return;st=el('style',null,'@keyframes r42frog{0%{transform:translate(0,-12vh) rotate(0)}60%{transform:translate(18px,70vh) rotate(180deg)}100%{transform:translate(-10px,110vh) rotate(360deg)}}@keyframes r42note{0%{transform:translateY(0);opacity:0}15%{opacity:1}100%{transform:translateY(-70vh);opacity:0}}',document.head);}

  /* ---- מתייוון: זום מגוחך - הקנבס אצל הקבוצה השנייה מוגדל ל-4 שניות ---- */
  var zT=0,zCv=null;
  function zoom(){try{var cv=document.querySelector('canvas');if(!cv)return;zCv=cv;cv.style.transition='transform .4s';cv.style.transform='scale(1.35)';
    clearTimeout(zT);zT=setTimeout(function(){if(zCv){zCv.style.transform='';}zCv=null;},4000);
    [220,262,330,392].forEach(function(f,j){tn(f,.14,'triangle',.03,j*.1);});}catch(e){}}
  API.zoom=zoom;
  API.sendZoom=function(){var t=myTeam();if(!t)return false;C.pub('ev/r42zoom',{t:t,ts:C.nowT()});return true;};
  C.evh.r42zoom=function(o){try{var t=myTeam();if(!t||!o||o.t===t)return;zoom();C.toast('🔍 הכול קרוב מדי! מישהו הדביק את האף למסך?');}catch(e){}};
  reg('tk_zoom');

  /* ---- מתייוון: צפרדעים - גשם צפרדעים 5 שניות אצל הקבוצה השנייה ---- */
  var fBox=null,fT=0;
  function frogs(){css();if(fBox&&fBox.parentNode)fBox.parentNode.removeChild(fBox);
    fBox=el('div','position:fixed;inset:0;z-index:62;pointer-events:none;overflow:hidden',null,document.body);
    for(var i=0;i<10;i++)el('div','position:absolute;top:0;left:'+(4+i*9)+'%;font-size:'+(24+(i%3)*8)+'px;animation:r42frog '+(2.6+(i%4)*.4)+'s ease-in '+(i*.25)+'s 1 both','🐸',fBox);
    clearTimeout(fT);fT=setTimeout(function(){if(fBox&&fBox.parentNode)fBox.parentNode.removeChild(fBox);fBox=null;},5500);
    [196,147,196,147].forEach(function(f,j){tn(f,.12,'square',.02,j*.18);});}
  API.frogs=frogs;
  API.sendFrogs=function(){var t=myTeam();if(!t)return false;C.pub('ev/r42frog',{t:t,ts:C.nowT()});return true;};
  C.evh.r42frog=function(o){try{var t=myTeam();if(!t||!o||o.t===t)return;frogs();C.toast('🐸 ריב-יט! צפרדעים בטירה!');}catch(e){}};
  reg('tk_frogs');

  /* ---- מארח: ניגון מעוז צור - תווים עולים על המסך + פתיחת המנגינה ---- */
  var nBox=null,nT=0;
  function maoz(){css();if(nBox&&nBox.parentNode)nBox.parentNode.removeChild(nBox);
    nBox=el('div','position:fixed;inset:0;z-index:62;pointer-events:none;overflow:hidden',null,document.body);
    var ch=['🎵','🎶','🕯️','🎵','🎶','🕎'];
    for(var i=0;i<12;i++)el('div','position:absolute;bottom:0;left:'+(3+i*8)+'%;font-size:'+(20+(i%3)*6)+'px;animation:r42note '+(3.5+(i%4)*.5)+'s ease-out '+(i*.3)+'s 1 both',ch[i%ch.length],nBox);
    clearTimeout(nT);nT=setTimeout(function(){if(nBox&&nBox.parentNode)nBox.parentNode.removeChild(nBox);nBox=null;},8000);
    var m=[[392,0],[523,.3],[523,.6],[587,.9],[659,1.2],[587,1.5],[523,1.8],[392,2.2]];
    m.forEach(function(p){tn(p[0],.28,'sine',.04,p[1]);});}
  API.maoz=maoz;
  API.sendMaoz=function(){C.pub('ev/r42maoz',{ts:C.nowT()});maoz();C.showAnn('🎶 המארח פותח בשיר: מעוז צור ישועתי!');return true;};
  C.evh.r42maoz=function(){try{maoz();C.feedLine({e:'🎶',n:'המארח',m:'כולם שרים: מעוז צור ישועתי!',t:''});}catch(e){}};
  reg('host_maoz');

  /* ---- סאונד אווירה לפי אזור: עורב (בחוץ), תקתוק שעון (היכלים), פלופ מים (מרתף/באר) ---- */
  function crow(){var f=520+Math.random()*80;[0,.22,.44].forEach(function(w){tn(f,.18,'sawtooth',.012,w);tn(f*.7,.1,'sawtooth',.008,w+.1);});}
  function tick(){tn(900,.04,'square',.01,0);tn(700,.04,'square',.01,.5);tn(900,.04,'square',.01,1);tn(700,.04,'square',.01,1.5);}
  function plop(){var f=300+Math.random()*100;tn(f,.12,'sine',.03,0);tn(f*1.6,.08,'sine',.02,.05);tn(f*.7,.2,'sine',.015,.6);}
  function areaOf(rm){if(/tower|roof|garden|yard|court|balcony/i.test(rm))return'crow';if(/attic|cellar|dungeon|cave|crypt|basement|b_|well/i.test(rm))return'plop';return'tick';}
  API.crow=function(){crow();return true;};API.tick=function(){tick();return true;};API.plop=function(){plop();return true;};
  API.ambient=function(rm){var a=areaOf(String(rm||''));({crow:crow,plop:plop,tick:tick})[a]();return a;};
  var aOn=true;API.setAmbient=function(v){aOn=!!v;};
  setInterval(function(){try{if(!aOn||document.hidden||isMuted()||!C.me||!C.me.name)return;
    if(Math.random()<.3)API.ambient((window.curRoom&&window.curRoom.id)||'');}catch(e){}},17000);
  reg('snd_ambient','snd');

  /* ---- ממשק ---- */
  function renderTk(){try{var card=document.querySelector('#tkm .card');if(!card)return;var box=$('tkRoles42');
    if(!box){box=el('div','margin-top:6px',null,card);box.id='tkRoles42';}
    box.textContent='';var c=tk();var msg=$('tkMsg')||el('div');
    var b=el('button','','🔍 זום מגוחך לקבוצה השנייה ('+c.r42zoom+')',box);b.className='sm';b.style.cssText='display:block;margin:6px 0;min-height:48px';b.disabled=c.r42zoom<=0;
    b.addEventListener('click',function(){if(C.tkCool())return;c.r42zoom--;C.saveMe();API.sendZoom();msg.textContent='🔍 הקבוצה השנייה רואה הכול מוגדל.';renderTk();});
    var b2=el('button','','🐸 גשם צפרדעים לקבוצה השנייה ('+c.r42frog+')',box);b2.className='sm';b2.style.cssText='display:block;margin:6px 0;min-height:48px';b2.disabled=c.r42frog<=0;
    b2.addEventListener('click',function(){if(C.tkCool())return;c.r42frog--;C.saveMe();API.sendFrogs();msg.textContent='🐸 צפרדעים יורדות אצל הקבוצה השנייה.';renderTk();});
  }catch(e){console.error('r42 renderTk',e);}}
  var last=0;
  function renderHost(){try{var card=document.querySelector('#host .card');if(!card||$('hostRoles42'))return;
    var box=el('div','margin-top:8px;border-top:1px solid #8a7a5a;padding-top:6px',null,card);box.id='hostRoles42';
    var msg=el('div','min-height:18px;font-size:13px');
    var b=el('button','','🎶 מעוז צור לכולם',box);b.className='sm';b.style.cssText='display:block;margin:6px 0;min-height:48px';
    b.addEventListener('click',function(){if(Date.now()-last<10000){msg.textContent='חכו כמה שניות.';return;}last=Date.now();API.sendMaoz();msg.textContent='🎶 כולם שרים ✓';});
    box.appendChild(msg);
  }catch(e){console.error('r42 renderHost',e);}}
  var tkb=$('tkb'),bh=$('bHost');
  if(tkb)tkb.addEventListener('click',function(){if(C.iAmTraitor())setTimeout(renderTk,0);});
  if(bh)bh.addEventListener('click',function(){if(C.isHost())setTimeout(renderHost,0);});
}catch(e){console.error('r42_roles',e);}});
