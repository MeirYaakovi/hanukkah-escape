/* wing_r60_roles (ריצה 56): מתייוון - "שביל נמלים" (ev/r60ants, 2 שימושים), מתייוון - "סדקים" (ev/r60crack, 2 שימושים),
   מארח - "גשם ממתקים" (ev/r60candy), מארח - "ירח מלא" (ev/r60moon), סאונד: קומקום שורק רחוק, סאונד: צפירת רכבת רחוקה.
   עלות לפריים: אפס (CSS בזמן הפעלה, טיימרים איטיים, אלמנט אחד לכל אפקט שמוחלף בהפעלה חוזרת). */
addWing('r60_roles',function(C){try{
  C.feat=C.feat||{};C.feats=C.feats||[];
  function reg(k,t){C.feat['roles_r60_'+k]=t||'roles';C.feats.push('r60:roles-'+k);}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function $(i){return document.getElementById(i);}
  function myTeam(){return C.me&&C.me.id?C.teamOf(C.me.id):null;}
  function tn(f,d,ty,v,w){try{if(typeof tone==='function')tone(f,d,ty,v,w);}catch(e){}}
  function isMuted(){try{return typeof muted==='function'&&muted();}catch(e){return false;}}
  var API=C.roles60=C.roles60||{};
  function tk(){var m=C.me;m.tk=m.tk||{};if(m.tk.r60ants==null)m.tk.r60ants=2;return m.tk;}
  var st=null;function css(){if(st)return;st=el('style',null,'@keyframes r60an{0%{transform:translateX(-12vw);opacity:0}8%{opacity:1}92%{opacity:1}100%{transform:translateX(112vw);opacity:0}}@keyframes r60cr{0%{opacity:0;transform:scale(.7)}12%{opacity:.85;transform:scale(1)}80%{opacity:.85}100%{opacity:0}}@keyframes r60cd{0%{transform:translateY(0) rotate(0);opacity:0}10%{opacity:1}100%{transform:translateY(112vh) rotate(360deg);opacity:1}}@keyframes r60mn{0%{opacity:0;transform:translateY(8vh) scale(.8)}20%{opacity:1}80%{opacity:1}100%{opacity:0;transform:translateY(-4vh) scale(1)}}',document.head);}
  function clean(o){if(o.e&&o.e.parentNode)o.e.parentNode.removeChild(o.e);o.e=null;}

  /* ---- מתייוון 1: שביל נמלים - שתי שורות נמלים צועדות לרוחב המסך 6 שניות ---- */
  var an={e:null,t:0};
  function ants(){try{css();clean(an);
    an.e=el('div','position:fixed;inset:0;z-index:62;pointer-events:none;overflow:hidden',null,document.body);
    for(var r=0;r<2;r++)for(var i=0;i<7;i++){el('div','position:absolute;left:0;top:'+(r?66:34)+'%;font-size:'+(15+(i%3)*4)+'px;opacity:0;animation:r60an '+(5.4-r*.4)+'s linear '+(i*.45)+'s 1 both',r?'🐜':'🐜',an.e).style.top=(r?66+(i%2)*3:34-(i%2)*3)+'%';}
    clearTimeout(an.t);an.t=setTimeout(function(){clean(an);},6800);
    for(var k=0;k<8;k++)tn(900+Math.random()*200,.04,'square',.003,k*.5);}catch(e){}}
  API.ants=ants;
  API.sendAnts=function(){var t=myTeam();if(!t)return false;C.pub('ev/r60ants',{t:t,ts:C.nowT()});return true;};
  C.evh.r60ants=function(o){try{var t=myTeam();if(!t||!o||o.t===t)return;ants();C.toast('🐜 נמלים צועדות על המסך שלכם!');}catch(e){}};
  reg('tk_ants');


  /* ---- מארח 1: גשם ממתקים ---- */
  var cd={e:null,t:0};
  function candy(){try{css();clean(cd);
    cd.e=el('div','position:fixed;inset:0;z-index:62;pointer-events:none;overflow:hidden',null,document.body);
    var em=['🍬','🍭','🍫','🧁'];
    for(var i=0;i<14;i++){el('div','position:absolute;top:-40px;left:'+(3+i*6.9)+'%;font-size:'+(22+(i%3)*7)+'px;opacity:0;animation:r60cd '+(3+(i%4)*.5)+'s ease-in '+((i%6)*.3)+'s 1 both',em[i%4],cd.e);}
    clearTimeout(cd.t);cd.t=setTimeout(function(){clean(cd);},5800);
    [523,659,784,659,880].forEach(function(f,i){tn(f,.2,'sine',.012,i*.25);});}catch(e){}}
  API.candy=candy;
  API.sendCandy=function(){C.pub('ev/r60candy',{ts:C.nowT()});candy();C.showAnn('🍬 המארח פותח חנות ממתקים: גשם ממתקים על הטירה!');return true;};
  C.evh.r60candy=function(){try{candy();C.feedLine({e:'🍬',n:'המארח',m:'גשם ממתקים מעל הטירה!',t:''});}catch(e){}};
  reg('host_candy');

  /* ---- מארח 2: ירח מלא - ירח גדול זוהר עולה לרגע וצובע את המסך בכחול רך ---- */
  var mn={e:null,t:0};
  function moon(){try{css();clean(mn);
    mn.e=el('div','position:fixed;inset:0;z-index:62;pointer-events:none;overflow:hidden;background:radial-gradient(circle at 50% 30%,rgba(150,180,255,.22),rgba(10,20,60,.28));animation:r60mn 6s ease-in-out 1 both',null,document.body);
    el('div','position:absolute;left:50%;top:14%;width:96px;height:96px;margin-left:-48px;border-radius:50%;background:radial-gradient(circle at 38% 36%,#fffef0,#e8e4c0 70%,#cfc89a);box-shadow:0 0 40px 16px rgba(255,250,200,.55)',null,mn.e);
    el('div','position:absolute;left:50%;top:calc(14% + 120px);width:100%;margin-left:-50%;text-align:center;font-size:22px;color:#fffbe0;text-shadow:0 0 8px #000','🌙',mn.e);
    clearTimeout(mn.t);mn.t=setTimeout(function(){clean(mn);},6400);
    [392,494,587].forEach(function(f,i){tn(f,1.2,'sine',.01,i*.5);});}catch(e){}}
  API.moon=moon;
  API.sendMoon=function(){C.pub('ev/r60moon',{ts:C.nowT()});moon();C.showAnn('🌙 המארח מעלה ירח מלא מעל הטירה!');return true;};
  C.evh.r60moon=function(){try{moon();C.feedLine({e:'🌙',n:'המארח',m:'ירח מלא זורח מעל הטירה',t:''});}catch(e){}};
  reg('host_moon');

  /* ---- סאונד 1: קומקום שורק רחוק ---- */
  function kettle(){tn(1500,.25,'sine',.004,0);tn(1900,.9,'sine',.005,.2);tn(2000,.5,'sine',.004,1.0);}
  API.kettle=function(){kettle();return true;};
  var aOn=true;API.setAmbient=function(v){aOn=!!v;};
  setInterval(function(){try{if(!aOn||document.hidden||isMuted()||!C.me||!C.me.name)return;var r=Math.random();if(r<.12)kettle();}catch(e){}},11000);
  reg('snd_kettle','snd');

  /* ---- ממשק ---- */
  function renderTk(){try{var card=document.querySelector('#tkm .card');if(!card)return;var box=$('tkRoles60');
    if(!box){box=el('div','margin-top:6px',null,card);box.id='tkRoles60';}
    box.textContent='';var c=tk();var msg=$('tkMsg')||el('div');
    function row(lbl,k,fn,txt){var b=el('button','',lbl+' ('+c[k]+')',box);b.className='sm';b.style.cssText='display:block;margin:6px 0;min-height:48px';b.disabled=c[k]<=0;
      b.addEventListener('click',function(){if(C.tkCool())return;c[k]--;C.saveMe();fn();msg.textContent=txt;renderTk();});}
    row('🐜 שביל נמלים','r60ants',API.sendAnts,'🐜 הנמלים נשלחו לקבוצה השנייה.');
  }catch(e){console.error('r60 renderTk',e);}}
  var last=0;
  function renderHost(){try{var card=document.querySelector('#host .card');if(!card||$('hostRoles60'))return;
    var box=el('div','margin-top:8px;border-top:1px solid #8a7a5a;padding-top:6px',null,card);box.id='hostRoles60';
    var msg=el('div','min-height:18px;font-size:13px');
    function hb(lbl,fn,ok){var b=el('button','',lbl,box);b.className='sm';b.style.cssText='display:block;margin:6px 0;min-height:48px';
      b.addEventListener('click',function(){if(Date.now()-last<10000){msg.textContent='חכו כמה שניות.';return;}last=Date.now();fn();msg.textContent=ok;});}
    hb('🍬 גשם ממתקים',API.sendCandy,'🍬 הממתקים יורדים ✓');
    hb('🌙 ירח מלא',API.sendMoon,'🌙 הירח עולה ✓');
    box.appendChild(msg);
  }catch(e){console.error('r60 renderHost',e);}}
  var tkb=$('tkb'),bh=$('bHost');
  if(tkb)tkb.addEventListener('click',function(){if(C.iAmTraitor())setTimeout(renderTk,0);});
  if(bh)bh.addEventListener('click',function(){if(C.isHost())setTimeout(renderHost,0);});
}catch(e){console.error('r60_roles',e);}});
