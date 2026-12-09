/* wing_r23_roles (ריצה 23): יכולת מתייוון (נחיל ג'וקים), יכולת מארח (נס גדול היה פה), 2 שדרוגי סאונד (שופר רחוק, שיר ערש בקופסת נגינה).
   עלות לפריים: אפס (CSS בזמן הפעלה + טיימרים איטיים, מכובד השתקה). */
addWing('r23_roles',function(C){try{
  C.feat=C.feat||{};C.feats=C.feats||[];
  function reg(k,t){C.feat['roles_r23_'+k]=t||'roles';C.feats.push('r23:roles-'+k);}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function $(i){return document.getElementById(i);}
  function myTeam(){return C.me&&C.me.id?C.teamOf(C.me.id):null;}
  function tn(f,d,ty,v,w){try{if(typeof tone==='function')tone(f,d,ty,v,w);}catch(e){}}
  function isMuted(){try{return typeof muted==='function'&&muted();}catch(e){return false;}}
  var API=C.roles23=C.roles23||{};
  function tk(){var m=C.me;m.tk=m.tk||{};if(m.tk.r23bugs==null)m.tk.r23bugs=2;return m.tk;}
  var st=null;function css(){if(st)return;st=el('style',null,'@keyframes r23run{0%{transform:translateX(0) rotate(90deg)}100%{transform:translateX(-120vw) rotate(90deg)}}@keyframes r23wig{0%,100%{margin-top:0}50%{margin-top:5px}}@keyframes r23big{0%{transform:scale(.2);opacity:0}15%{transform:scale(1.1);opacity:1}25%{transform:scale(1)}85%{opacity:1}100%{transform:scale(1.05);opacity:0}}@keyframes r23spin{to{transform:rotate(360deg)}}',document.head);}

  /* ---- מתייוון: נחיל ג'וקים רץ על מסך הקבוצה השנייה (6 שניות, לא חוסם מגע) ---- */
  var bugBox=null,bugT=0;
  function bugs(){css();if(bugBox&&bugBox.parentNode)bugBox.parentNode.removeChild(bugBox);
    bugBox=el('div','position:fixed;inset:0;z-index:58;pointer-events:none;overflow:hidden',null,document.body);
    for(var i=0;i<7;i++){var b=el('div','position:absolute;left:100%;top:'+(12+i*12)+'%;font-size:'+(24+(i%3)*6)+'px;animation:r23run '+(3.2+(i%4)*.6)+'s linear '+(i*.35)+'s 1 both',null,bugBox);
      el('div','animation:r23wig .18s linear infinite','🪳',b);}
    clearTimeout(bugT);bugT=setTimeout(function(){if(bugBox&&bugBox.parentNode)bugBox.parentNode.removeChild(bugBox);bugBox=null;},7000);
    for(var j=0;j<8;j++)tn(2400+(j%3)*300,.03,'square',.02,j*.22);}
  API.sendBugs=function(){var t=myTeam();if(!t)return false;C.pub('ev/r23bugs',{t:t,ts:C.nowT()});return true;};
  C.evh.r23bugs=function(o){try{var t=myTeam();if(!t||o.t===t)return;bugs();C.toast('🪳 ג׳וקים! הם בכל מקום!');}catch(e){}};
  reg('tk_bugs');

  /* ---- מארח: "נס גדול היה פה" - כרזה מרכזית וארבעה סביבונים מסתובבים ---- */
  var nsEl=null,nsT=0;
  function nes(){css();if(nsEl&&nsEl.parentNode)nsEl.parentNode.removeChild(nsEl);
    nsEl=el('div','position:fixed;inset:0;z-index:63;pointer-events:none;display:flex;flex-direction:column;align-items:center;justify-content:center;direction:rtl;animation:r23big 5s ease-out 1 both',null,document.body);
    var row=el('div','display:flex;gap:14px;margin-bottom:10px',null,nsEl);
    ['נ','ג','ה','פ'].forEach(function(l,i){var d=el('div','font-size:44px;font-weight:bold;color:#ffd24a;text-shadow:0 0 12px #ffb300,0 2px 4px #000;animation:r23spin '+(1.1+i*.2)+'s linear infinite',null,row);
      d.textContent=l;d.style.cssText+=';width:64px;height:64px;line-height:64px;text-align:center;border:3px solid #ffd24a;border-radius:50%;background:rgba(20,30,80,.8)';});
    el('div','font-size:30px;font-weight:bold;color:#fff;text-shadow:0 0 14px #4a90ff,0 2px 4px #000;text-align:center;padding:0 12px','נס גדול היה פה! ✨',nsEl);
    clearTimeout(nsT);nsT=setTimeout(function(){if(nsEl&&nsEl.parentNode)nsEl.parentNode.removeChild(nsEl);nsEl=null;},5200);
    [392,494,587,784].forEach(function(f,j){tn(f,.5,'triangle',.05,j*.15);tn(f*2,.4,'sine',.02,j*.15+.05);});}
  API.sendNes=function(){C.pub('ev/r23nes',{ts:C.nowT()});nes();C.showAnn('✨ המארח מכריז: נס גדול היה פה!');return true;};
  C.evh.r23nes=function(){try{nes();C.feedLine({e:'✨',n:'המארח',m:'נס גדול היה פה!',t:''});}catch(e){}};
  reg('host_nes');

  /* ---- סאונד 1: שופר רחוק (שתי תרועות נמוכות ורכות, לעיתים רחוקות) ---- */
  function horn(){tn(147,1.1,'sawtooth',.008,0);tn(220,1.0,'sine',.012,0);tn(165,1.3,'sawtooth',.007,1.3);tn(247,1.2,'sine',.01,1.3);}
  API.horn=function(){horn();return true;};
  var hOn=true;API.setHorn=function(v){hOn=!!v;};
  setInterval(function(){try{if(!hOn||document.hidden||isMuted()||!C.me||!C.me.name)return;
    var rm=window.curRoom&&window.curRoom.id;if(!rm||!/tower|roof|attic_obs|garden|g_|court/i.test(rm))return;if(Math.random()<.25)horn();}catch(e){}},23000);
  reg('snd_horn','snd');

  /* ---- סאונד 2: שיר ערש בקופסת נגינה (חדרי ילדים/שינה) ---- */
  var LUL=[523,659,784,659,587,698,880,698];
  function lullaby(){LUL.forEach(function(f,i){tn(f,.5,'sine',.014,i*.45);tn(f*2,.25,'triangle',.005,i*.45+.02);});}
  API.lullaby=function(){lullaby();return true;};
  var lOn=true;API.setLullaby=function(v){lOn=!!v;};
  setInterval(function(){try{if(!lOn||document.hidden||isMuted()||!C.me||!C.me.name)return;
    var rm=window.curRoom&&window.curRoom.id;if(!rm||!/nurs|master|bed|kids|music/i.test(rm))return;if(Math.random()<.3)lullaby();}catch(e){}},17000);
  reg('snd_lullaby','snd');

  /* ---- ממשק ---- */
  function renderTk(){try{var card=document.querySelector('#tkm .card');if(!card)return;var box=$('tkRoles17');
    if(!box){box=el('div','margin-top:6px',null,card);box.id='tkRoles17';}
    box.textContent='';var c=tk();var msg=$('tkMsg')||el('div');
    var b=el('button','','🪳 נחיל ג׳וקים לקבוצה השנייה ('+c.r23bugs+')',box);b.className='sm';b.style.cssText='display:block;margin:6px 0;min-height:48px';b.disabled=c.r23bugs<=0;
    b.addEventListener('click',function(){if(C.tkCool())return;c.r23bugs--;C.saveMe();API.sendBugs();msg.textContent='🪳 הג׳וקים פרצו אצל הקבוצה השנייה.';renderTk();});
  }catch(e){console.error('r23 renderTk',e);}}
  var last=0;
  function renderHost(){try{var card=document.querySelector('#host .card');if(!card||$('hostRoles17'))return;
    var box=el('div','margin-top:8px;border-top:1px solid #8a7a5a;padding-top:6px',null,card);box.id='hostRoles17';
    var msg=el('div','min-height:18px;font-size:13px');
    var b=el('button','','✨ נס גדול היה פה',box);b.className='sm';b.style.cssText='display:block;margin:6px 0;min-height:48px';
    b.addEventListener('click',function(){if(Date.now()-last<8000){msg.textContent='חכו כמה שניות.';return;}last=Date.now();API.sendNes();msg.textContent='✨ הכרזה נשלחה ✓';});
    box.appendChild(msg);
  }catch(e){console.error('r23 renderHost',e);}}
  var tkb=$('tkb'),bh=$('bHost');
  if(tkb)tkb.addEventListener('click',function(){if(C.iAmTraitor())setTimeout(renderTk,0);});
  if(bh)bh.addEventListener('click',function(){if(C.isHost())setTimeout(renderHost,0);});
}catch(e){console.error('r23_roles',e);}});
