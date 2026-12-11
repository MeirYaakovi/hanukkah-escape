/* wing_r70_roles (ריצה 56): מתייוון - "מסטיק" (ev/r70gum, 2 שימושים),
   מתייוון - "סחרור" (ev/r70spin, 2 שימושים).
   עלות לפריים: אפס (CSS בזמן הפעלה, טיימרים איטיים, אלמנט אחד לכל אפקט שמוחלף בהפעלה חוזרת). */
addWing('r70_roles',function(C){try{
  C.feat=C.feat||{};C.feats=C.feats||[];
  function reg(k,t){C.feat['roles_r70_'+k]=t||'roles';C.feats.push('r70:roles-'+k);}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function $(i){return document.getElementById(i);}
  function myTeam(){return C.me&&C.me.id?C.teamOf(C.me.id):null;}
  function tn(f,d,ty,v,w){try{if(typeof tone==='function')tone(f,d,ty,v,w);}catch(e){}}
  var API=C.roles70=C.roles70||{};
  function tk(){var m=C.me;m.tk=m.tk||{};['r70gum','r70spin'].forEach(function(k){if(m.tk[k]==null)m.tk[k]=2;});return m.tk;}
  var st=null;function css(){if(st)return;st=el('style',null,'@keyframes r70gm{0%{transform:scale(.2);opacity:0}15%{opacity:.8}30%{transform:scale(1)}80%{transform:scale(1.06) translateY(3vh);opacity:.75}100%{transform:scale(1.1) translateY(8vh);opacity:0}}@keyframes r70sp{0%{transform:rotate(0);opacity:0}15%{opacity:1}85%{opacity:1}100%{transform:rotate(300deg);opacity:0}}@keyframes r70pn{0%{transform:translate(0,0) scale(.3);opacity:0}12%{opacity:1}100%{transform:translate(var(--x),var(--y)) scale(1) rotate(260deg);opacity:0}}',document.head);}
  function clean(o){if(o.e&&o.e.parentNode)o.e.parentNode.removeChild(o.e);o.e=null;}

  /* ---- מתייוון 1: מסטיק - כתמי מסטיק ורודים נדבקים למסך וגולשים לאט ---- */
  var gm={e:null,t:0};
  function gum(){try{css();clean(gm);
    gm.e=el('div','position:fixed;inset:0;z-index:62;pointer-events:none;overflow:hidden',null,document.body);
    for(var i=0;i<6;i++){var w=60+(i*23)%70;el('div','position:absolute;left:'+(8+(i*17)%78)+'%;top:'+(10+(i*29)%55)+'%;width:'+w+'px;height:'+Math.round(w*.85)+'px;border-radius:'+(45+(i%3)*6)+'% '+(55-(i%3)*5)+'% 50% 50%;background:radial-gradient(circle at 35% 30%,#ffb3d1,#ff6fa5 70%);box-shadow:inset -4px -6px 10px rgba(160,30,80,.4);opacity:0;animation:r70gm '+(5+(i%3)*.4)+'s ease-out '+((i%4)*.3)+'s 1 both',null,gm.e);}
    clearTimeout(gm.t);gm.t=setTimeout(function(){clean(gm);},6700);
    tn(180,.15,'sine',.012,0);tn(240,.12,'sine',.01,.25);tn(150,.15,'sine',.01,.6);}catch(e){}}
  API.gum=gum;
  API.sendGum=function(){var t=myTeam();if(!t)return false;C.pub('ev/r70gum',{t:t,ts:C.nowT()});return true;};
  C.evh.r70gum=function(o){try{var t=myTeam();if(!t||!o||o.t===t)return;gum();C.toast('🍬 מסטיק נדבק למסך!');}catch(e){}};
  reg('tk_gum');

  /* ---- מתייוון 2: סחרור - ספירלה שקופה מסתובבת מעל המסך (חצי שקוף, 6 שניות) ---- */
  var sp={e:null,t:0};
  function spin(){try{css();clean(sp);
    sp.e=el('div','position:fixed;left:50%;top:50%;width:150vmax;height:150vmax;margin:-75vmax 0 0 -75vmax;z-index:62;pointer-events:none;background:repeating-conic-gradient(rgba(120,60,200,.2) 0 12deg,rgba(0,0,0,0) 12deg 24deg);-webkit-mask-image:radial-gradient(circle,transparent 8%,#000 60%);mask-image:radial-gradient(circle,transparent 8%,#000 60%);animation:r70sp 6s ease-in-out 1 both',null,document.body);
    clearTimeout(sp.t);sp.t=setTimeout(function(){clean(sp);},6400);
    for(var i=0;i<6;i++){tn(300+i*70,.5,'sine',.008,i*.5);}}catch(e){}}
  API.spin=spin;
  API.sendSpin=function(){var t=myTeam();if(!t)return false;C.pub('ev/r70spin',{t:t,ts:C.nowT()});return true;};
  C.evh.r70spin=function(o){try{var t=myTeam();if(!t||!o||o.t===t)return;spin();C.toast('🌀 הכול מסתובב לכם!');}catch(e){}};
  reg('tk_spin');

  /* ---- ממשק ---- */
  function renderTk(){try{var card=document.querySelector('#tkm .card');if(!card)return;var box=$('tkRoles70');
    if(!box){box=el('div','margin-top:6px',null,card);box.id='tkRoles70';}
    box.textContent='';var c=tk();var msg=$('tkMsg')||el('div');
    function row(lbl,k,fn,txt){var b=el('button','',lbl+' ('+c[k]+')',box);b.className='sm';b.style.cssText='display:block;margin:6px 0;min-height:48px';b.disabled=c[k]<=0;
      b.addEventListener('click',function(){if(C.tkCool())return;c[k]--;C.saveMe();fn();msg.textContent=txt;renderTk();});}
    row('🍬 מסטיק','r70gum',API.sendGum,'🍬 המסטיק נשלח לקבוצה השנייה.');
    row('🌀 סחרור','r70spin',API.sendSpin,'🌀 הסחרור נשלח לקבוצה השנייה.');
  }catch(e){console.error('r70 renderTk',e);}}
  var tkb=$('tkb');
  if(tkb)tkb.addEventListener('click',function(){if(C.iAmTraitor())setTimeout(renderTk,0);});
}catch(e){console.error('r70_roles',e);}});
