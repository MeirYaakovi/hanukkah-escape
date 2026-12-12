/* wing_r96_roles: מתייוון: עקבות בוץ שעולות על המסך + רפש ירוק נוטף מלמעלה. מארח: ברכת "לחיים" עם נצנוצים.
   סאונד: חריקת קורה בעליית הגג + תיבת נגינה רחוקה בקומה השנייה. ביצועים: כל אפקט עד 14 אלמנטים, אנימציות CSS בלבד (בלי rAF),
   הפעלה חוזרת מנקה את הקודם (אלמנט ו-style יחיד), הסאונדים רק כשהמסך גלוי והחדר מתאים. */
addWing('r96_roles',function(C){try{
  C.feat=C.feat||{};C.feats=C.feats||[];
  function reg(k,t){C.feat['roles_r96_'+k]=t||'ui';C.feats.push('r96:roles-'+k);}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function $(i){return document.getElementById(i);}
  function myTeam(){return C.me&&C.me.id?C.teamOf(C.me.id):null;}
  function tn(f,d,ty,v,w){try{if(typeof tone==='function')tone(f,d,ty,v,w);}catch(e){}}
  function isMuted(){try{return typeof muted==='function'&&muted();}catch(e){return false;}}
  var API=C.roles96=C.roles96||{};
  function tk(){var m=C.me;m.tk=m.tk||{};if(m.tk.r96mud==null)m.tk.r96mud=2;if(m.tk.r96slime==null)m.tk.r96slime=2;return m.tk;}
  var st=null;function css(){if(st&&st.parentNode)return;st=el('style',null,'@keyframes r96step{0%{opacity:0;transform:scale(.5)}12%{opacity:.9;transform:scale(1)}78%{opacity:.85}100%{opacity:0}}@keyframes r96slime{0%{transform:scaleY(0);opacity:0}10%{opacity:1}55%{transform:scaleY(1)}85%{transform:scaleY(1.06);opacity:1}100%{transform:scaleY(1.12);opacity:0}}@keyframes r96bar{0%{transform:translateY(-100%)}15%{transform:translateY(0)}85%{transform:translateY(0);opacity:1}100%{transform:translateY(0);opacity:0}}@keyframes r96glass{0%{transform:scale(.2) rotate(-30deg);opacity:0}25%{transform:scale(1.15) rotate(0);opacity:1}40%{transform:scale(1)}85%{opacity:1}100%{transform:scale(1.1);opacity:0}}@keyframes r96spark{0%{transform:translate(0,0) scale(.3);opacity:0}25%{opacity:1}100%{transform:translate(var(--dx),var(--dy)) scale(1);opacity:0}}@keyframes r96txt{0%{opacity:0;transform:translateY(20px)}25%{opacity:1;transform:translateY(0)}85%{opacity:1}100%{opacity:0}}',document.head);}
  function rm(e){if(e&&e.parentNode)e.parentNode.removeChild(e);}

  /* ---- מתייוון 1: עקבות בוץ חומות עולות במסך בזיגזג (6.5 שניות), עם קולות פלופ ---- */
  var mEl=null,mT=0;
  function mud(){css();rm(mEl);clearTimeout(mT);
    mEl=el('div','position:fixed;inset:0;z-index:63;pointer-events:none;overflow:hidden',null,document.body);
    for(var i=0;i<10;i++){var left=i%2===0;
      el('div','position:absolute;bottom:'+(2+i*9)+'%;left:'+(left?(26+Math.random()*6):(56+Math.random()*6)).toFixed(1)+'%;font-size:'+(46+i*2)+'px;line-height:1;transform:rotate('+(left?-12:12)+'deg);filter:sepia(1) saturate(3) hue-rotate(-18deg) brightness(.5) contrast(1.3) drop-shadow(0 0 2px rgba(255,255,255,.55));animation:r96step 3.6s ease-out '+(i*.38).toFixed(2)+'s 1 both','👣',mEl);
      tn(left?150:125,.07,'sine',.006,i*.38);tn(left?95:80,.12,'triangle',.004,i*.38+.03);}
    mT=setTimeout(function(){rm(mEl);mEl=null;},7600);}
  API.sendMud=function(){var t=myTeam();if(!t)return false;C.pub('ev/r96mud',{t:t,ts:C.nowT()});return true;};
  C.evh.r96mud=function(o){try{var t=myTeam();if(!t||!o||o.t===t)return;mud();C.toast('👣 מישהו הכניס בוץ לטירה: עקבות על המסך!');}catch(e){}};
  API.mud=mud;reg('tk_mud');

  /* ---- מתייוון 2: רפש ירוק נוטף מקצה המסך העליון (7 שניות), עם קולות גלופ ---- */
  var sEl=null,sT=0;
  function slime(){css();rm(sEl);clearTimeout(sT);
    sEl=el('div','position:fixed;inset:0;z-index:62;pointer-events:none;overflow:hidden',null,document.body);
    el('div','position:absolute;top:0;left:0;right:0;height:5vh;background:linear-gradient(#5fbf2a,#3f9a1a);box-shadow:0 2px 6px rgba(20,60,0,.6);animation:r96bar 7s ease-out 1 both',null,sEl);
    var n=7;
    for(var i=0;i<n;i++){var h=14+((i*37)%30),w=7+((i*5)%6);
      el('div','position:absolute;top:4vh;left:'+(4+i*(88/n)+Math.random()*3).toFixed(1)+'%;width:'+w+'vmin;height:'+h+'vh;border-radius:0 0 '+w+'vmin '+w+'vmin;background:linear-gradient(90deg,#4aa51f,#7fd23a 45%,#4aa51f);box-shadow:inset -2px -3px 5px rgba(0,60,0,.45);transform-origin:top;animation:r96slime '+(6+(i%3)*.3).toFixed(1)+'s ease-in '+(i*.25).toFixed(2)+'s 1 both',null,sEl);
      tn(260-i*18,.14,'sine',.005,.2+i*.25);tn(130-i*8,.2,'triangle',.003,.25+i*.25);}
    sT=setTimeout(function(){rm(sEl);sEl=null;},8000);}
  API.sendSlime=function(){var t=myTeam();if(!t)return false;C.pub('ev/r96slime',{t:t,ts:C.nowT()});return true;};
  C.evh.r96slime=function(o){try{var t=myTeam();if(!t||!o||o.t===t)return;slime();C.toast('🧪 רפש ירוק נוטף לכם על המסך!');}catch(e){}};
  API.slime=slime;reg('tk_slime');

  /* ---- מארח: ברכת "לחיים" לכולם: שתי כוסות מתנגשות, נצנוצים וצלצול (4.5 שניות) ---- */
  var cEl=null,cT=0;
  function cheers(){css();rm(cEl);clearTimeout(cT);
    cEl=el('div','position:fixed;inset:0;z-index:62;pointer-events:none;overflow:hidden',null,document.body);
    var g=el('div','position:absolute;top:34%;left:50%;margin:-60px 0 0 -60px;width:120px;text-align:center;font-size:92px;line-height:1;filter:drop-shadow(0 4px 6px rgba(0,0,0,.5));animation:r96glass 4s ease-out 1 both','🥂',cEl);
    for(var i=0;i<14;i++){var a=i/14*6.2832,r=22+(i%3)*7;
      var s=el('div','position:absolute;top:40%;left:50%;font-size:'+(16+(i%4)*5)+'px;animation:r96spark '+(1.6+(i%3)*.3).toFixed(1)+'s ease-out '+(.45+(i%5)*.04).toFixed(2)+'s 1 both','✨',cEl);
      s.style.setProperty('--dx',(Math.cos(a)*r).toFixed(1)+'vmin');s.style.setProperty('--dy',(Math.sin(a)*r).toFixed(1)+'vmin');}
    el('div','position:absolute;top:58%;left:0;right:0;text-align:center;font:900 44px/1 system-ui,sans-serif;color:#ffd75a;text-shadow:0 2px 0 #7a5200,0 0 14px rgba(255,200,60,.8);animation:r96txt 4s ease-out .5s 1 both','לחיים!',cEl);
    tn(2400,.09,'triangle',.01,.5);tn(3200,.18,'sine',.006,.52);tn(1600,.35,'sine',.004,.55);
    [784,988,1175,1568].forEach(function(f,k){tn(f,.2,'triangle',.006,1+k*.16);});
    cT=setTimeout(function(){rm(cEl);cEl=null;},4600);}
  API.sendCheers=function(){C.pub('ev/r96cheers',{ts:C.nowT()});cheers();C.showAnn('🥂 המארח מרים כוסית: לחיים!');return true;};
  C.evh.r96cheers=function(){try{cheers();C.feedLine({e:'🥂',n:'המארח',m:'לחיים! ברכת חג שמח לכל השחקנים',t:''});}catch(e){}};
  API.cheersFx=cheers;reg('host_cheers');

  /* ---- סאונד 1: חריקת קורת עץ בעליית הגג (שלוש חריקות קצרות יורדות) ---- */
  API.creak=function(){[0,.16,.31].forEach(function(d,i){var f=96-i*9;tn(f,.14,'sawtooth',.003,d);tn(f*2.02,.1,'square',.0008,d+.02);});return true;};
  /* ---- סאונד 2: תיבת נגינה רחוקה בקומה השנייה (ארבעה תווים עדינים) ---- */
  var MB=[[1047,1319,1568,1319],[988,1175,1568,1175],[880,1047,1319,1047]];
  API.musicBox=function(){var m=MB[Math.floor(Math.random()*MB.length)];m.forEach(function(f,i){tn(f,.32,'sine',.0035,i*.42);tn(f*2,.12,'sine',.0009,i*.42);});return true;};
  var on=true;API.setAmbient=function(v){on=!!v;};
  function room(){return String((window.curRoom&&window.curRoom.id)||'');}
  function ok(){return on&&!document.hidden&&!isMuted()&&C.me&&C.me.name;}
  setInterval(function(){try{if(!ok())return;if(/^attic_/.test(room())&&Math.random()<.3)API.creak();}catch(e){}},19000);
  setInterval(function(){try{if(!ok())return;if(/^f2_/.test(room())&&Math.random()<.25)API.musicBox();}catch(e){}},29000);
  reg('snd_creak','snd');reg('snd_musicbox','snd');

  /* ---- ממשק ---- */
  function renderTk(){try{var card=document.querySelector('#tkm .card');if(!card)return;var box=$('tkRoles96');
    if(!box){box=el('div','margin-top:6px',null,card);box.id='tkRoles96';}
    box.textContent='';var c=tk();var msg=$('tkMsg')||el('div');
    var d=el('button','','👣 עקבות בוץ ('+c.r96mud+')',box);d.className='sm';d.style.cssText='display:block;margin:6px 0';d.disabled=c.r96mud<=0;
    d.addEventListener('click',function(){if(C.tkCool())return;c.r96mud--;C.saveMe();API.sendMud();msg.textContent='👣 הבוץ נשלח לקבוצה השנייה.';renderTk();});
    var g=el('button','','🧪 רפש ירוק ('+c.r96slime+')',box);g.className='sm';g.style.cssText='display:block;margin:6px 0';g.disabled=c.r96slime<=0;
    g.addEventListener('click',function(){if(C.tkCool())return;c.r96slime--;C.saveMe();API.sendSlime();msg.textContent='🧪 הרפש נשלח לקבוצה השנייה.';renderTk();});
  }catch(e){console.error('r96 renderTk',e);}}
  var last=0;
  function hcool(msg){if(Date.now()-last<8000){msg.textContent='חכו '+Math.ceil((8000-(Date.now()-last))/1000)+' שניות.';return true;}last=Date.now();return false;}
  function renderHost(){try{var card=document.querySelector('#host .card');if(!card||$('hostRoles96'))return;
    var box=el('div','margin-top:8px;border-top:1px solid #8a7a5a;padding-top:6px',null,card);box.id='hostRoles96';
    var msg=el('div','min-height:18px;font-size:13px');
    var b=el('button','','🥂 ברכת לחיים',box);b.className='sm';b.style.cssText='display:block;margin:6px 0';
    b.addEventListener('click',function(){if(hcool(msg))return;API.sendCheers();msg.textContent='🥂 הכוסות הורמו ✓';});
    box.appendChild(msg);
  }catch(e){console.error('r96 renderHost',e);}}
  var tkb=$('tkb'),bh=$('bHost');
  if(tkb)tkb.addEventListener('click',function(){if(C.iAmTraitor())setTimeout(renderTk,0);});
  if(bh)bh.addEventListener('click',function(){if(C.isHost())setTimeout(renderHost,0);});
}catch(e){console.error('r96_roles',e);}});
