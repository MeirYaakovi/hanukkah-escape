/* wing_r103_roles: מתייוון: עפעפיים כבדים (r103a) + פתקי נדנוד (r103b). מארח: דריידלים מסתובבים (r103c).
   סאונד: זמזום חשמל נמוך באולפן ובמוסך. ביצועים: אין שיפור מדוד (ראו API.perf). */
addWing('r103_roles',function(C){try{
  C.feat=C.feat||{};C.feats=C.feats||[];
  function reg(k,t){C.feat['roles_r103_'+k]=t||'ui';C.feats.push('r103:roles-'+k);}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function $(i){return document.getElementById(i);}
  function rm(e){if(e&&e.parentNode)e.parentNode.removeChild(e);}
  function myTeam(){return C.me&&C.me.id?C.teamOf(C.me.id):null;}
  function tn(f,d,ty,v,w){try{if(typeof tone==='function')tone(f,d,ty,v,w);}catch(e){}}
  function isMuted(){try{return typeof muted==='function'&&muted();}catch(e){return false;}}
  var API=C.roles103=C.roles103||{};
  function tk(){var m=C.me;m.tk=m.tk||{};if(m.tk.r103a==null)m.tk.r103a=2;if(m.tk.r103b==null)m.tk.r103b=2;return m.tk;}
  var st=null;function css(){if(st&&st.parentNode)return;st=el('style',null,'@keyframes r103lid{0%{transform:translateY(0)}30%{transform:translateY(var(--o))}45%{transform:translateY(calc(var(--o)*.35))}65%{transform:translateY(var(--o))}100%{transform:translateY(0)}}@keyframes r103z{0%{opacity:0;transform:translateY(0) scale(.6)}30%{opacity:.9}100%{opacity:0;transform:translateY(-22vh) scale(1.6)}}@keyframes r103note{0%{opacity:0;transform:translateY(-20px) rotate(var(--r)) scale(.6)}12%{opacity:1;transform:translateY(0) rotate(var(--r)) scale(1)}88%{opacity:1}100%{opacity:0;transform:translateY(14px) rotate(var(--r))}}@keyframes r103dre{0%{transform:translateX(-14vw) rotate(0)}100%{transform:translateX(112vw) rotate(1440deg)}}@keyframes r103bob{0%,100%{margin-top:0}50%{margin-top:-5vh}}',document.head);}

  /* ---- מתייוון A: עפעפיים כבדים (6 שניות) ---- */
  var aEl=null,aT=0;
  function lids(){css();rm(aEl);clearTimeout(aT);
    aEl=el('div','position:fixed;inset:0;z-index:63;pointer-events:none;overflow:hidden',null,document.body);
    var g='background:linear-gradient(#050405 0,#120d10 82%,#2a1c1c 100%)';
    var t=el('div','position:absolute;left:0;right:0;top:0;height:52vh;'+g+';border-radius:0 0 50% 50%/0 0 12vh 12vh;--o:-52vh;transform:translateY(-52vh);animation:r103lid 6s ease-in-out 1 both',null,aEl);
    var b=el('div','position:absolute;left:0;right:0;bottom:0;height:52vh;'+g.replace('#050405 0,#120d10 82%,#2a1c1c 100%','#2a1c1c 0,#120d10 18%,#050405 100%')+';border-radius:50% 50% 0 0/12vh 12vh 0 0;--o:52vh;transform:translateY(52vh);animation:r103lid 6s ease-in-out 1 both',null,aEl);
    el('div','position:absolute;top:44%;left:0;right:0;text-align:center;direction:rtl;font:700 6vmin sans-serif;color:#cdbfe8;opacity:0;animation:r103z 6s ease-out 1.2s 1 both','😴 אני כל כך עייף... zzz',aEl);
    [220,196,175,147].forEach(function(f,i){tn(f,.5,'sine',.004,i*.5);});
    aT=setTimeout(function(){rm(aEl);aEl=null;},6600);}
  API.sendA=function(){var t=myTeam();if(!t)return false;C.pub('ev/r103a',{t:t,ts:C.nowT()});return true;};
  C.evh.r103a=function(o){try{var t=myTeam();if(!t||o.t===t)return;lids();C.toast('😴 העפעפיים שלכם נעשים כבדים!');}catch(e){}};
  API.a=lids;reg('tk_lids');

  /* ---- מתייוון B: פתקי נדנוד צהובים נדבקים על המסך (8 שניות) ---- */
  var bEl=null,bT=0;
  var TXT=['תזכורת: לא להסתכל!','לא שכחתם משהו?','מי הבוגד? אתם!','לכו לישון','המפתח אצלי','רמז: אין רמז','תבדקו שוב מההתחלה','כבר ניסיתם בצד השני?'];
  function notes(){css();rm(bEl);clearTimeout(bT);
    bEl=el('div','position:fixed;inset:0;z-index:62;pointer-events:none;overflow:hidden',null,document.body);
    for(var i=0;i<8;i++){var rot=((i*53)%21)-10;
      el('div','position:absolute;direction:rtl;top:'+(6+(i*37)%62)+'%;left:'+(4+(i*29)%66)+'%;width:26vmin;padding:2.2vmin;background:#f7e463;color:#3a3200;font:700 3.2vmin sans-serif;box-shadow:0 4px 8px rgba(0,0,0,.5);--r:'+rot+'deg;animation:r103note 7s ease-out '+(i*.45).toFixed(2)+'s 1 both','📌 '+TXT[i],bEl);}
    [660,590,520].forEach(function(f,i){tn(f,.06,'square',.003,i*.45);});
    bT=setTimeout(function(){rm(bEl);bEl=null;},8000);}
  API.sendB=function(){var t=myTeam();if(!t)return false;C.pub('ev/r103b',{t:t,ts:C.nowT()});return true;};
  C.evh.r103b=function(o){try{var t=myTeam();if(!t||o.t===t)return;notes();C.toast('📌 פתקי נדנוד נדבקים על המסך!');}catch(e){}};
  API.b=notes;reg('tk_notes');

  /* ---- מארח: דריידלים מסתובבים חוצים את המסך לכולם (7 שניות) ---- */
  var cEl=null,cT=0;
  function dreidels(){css();rm(cEl);clearTimeout(cT);
    cEl=el('div','position:fixed;inset:0;z-index:62;pointer-events:none;overflow:hidden',null,document.body);
    var L=['נ','ג','ה','פ'];
    for(var i=0;i<8;i++){var w=el('div','position:absolute;top:'+(8+i*10)+'%;left:0;animation:r103dre '+(4+(i%3)*.8).toFixed(1)+'s linear '+(i*.35).toFixed(2)+'s 1 both',null,cEl);
      var s=el('div','font-size:'+(5+(i%3)*1.5)+'vmin;font-weight:900;color:#ffe08a;text-shadow:0 0 12px #f5a623,0 2px 3px #000;animation:r103bob .9s ease-in-out infinite;font-family:serif','🪀',w);s.textContent=L[i%4];}
    el('div','position:absolute;top:45%;left:0;right:0;text-align:center;direction:rtl;font:900 8vmin serif;color:#ffe08a;text-shadow:0 0 18px #f5a623,0 3px 4px #000;animation:r103z 6s ease-out 1s 1 both','חג אורים שמח!',cEl);
    [523,659,784,659,880,1047].forEach(function(f,i){tn(f,.14,'triangle',.008,i*.3);});
    cT=setTimeout(function(){rm(cEl);cEl=null;},7600);}
  API.hostC=function(){C.pub('ev/r103c',{ts:C.nowT()});dreidels();C.showAnn('🪀 המארח משגר דריידלים!');return true;};
  C.evh.r103c=function(){try{dreidels();C.feedLine({e:'🪀',n:'המארח',m:'דריידלים מסתובבים בטירה',t:''});}catch(e){}};
  API.cFx=dreidels;reg('host_dreidels');

  /* ---- סאונד: זמזום חשמל נמוך עם הבהוב (אולפן, מוסך) ---- */
  API.amb=function(){tn(100,2.2,'sawtooth',.0018,0);tn(50,2.2,'sine',.004,0);tn(100.7,2.2,'sine',.0015,0);[.7,1.45].forEach(function(d){tn(3000,.03,'square',.0008,d);});return true;};
  var on=true;API.setAmbient=function(v){on=!!v;};
  setInterval(function(){try{if(!on||document.hidden||isMuted()||!C.me||!C.me.name)return;
    var r=String((window.curRoom&&window.curRoom.id)||'');
    if(/^(studio|garage)$/.test(r)&&Math.random()<.35)API.amb();}catch(e){}},23000);
  reg('snd_hum','snd');

  /* ---- ביצועים: אין שיפור מדוד. ההשהיה ברקע היא רק היגיינה (אנימציות CSS ממילא לא נצבעות בלשונית מוסתרת). ---- */
  API.perf=function(){return 'none-measured';};reg('perf_none','perf');

  /* ---- ממשק ---- */
  function renderTk(){try{var card=document.querySelector('#tkm .card');if(!card)return;var box=$('tkRoles103');
    if(!box){box=el('div','margin-top:6px',null,card);box.id='tkRoles103';}
    box.textContent='';var c=tk();var msg=$('tkMsg')||el('div');
    var d=el('button','','😴 עפעפיים כבדים ('+c.r103a+')',box);d.className='sm';d.style.cssText='display:block;margin:6px 0';d.disabled=c.r103a<=0;
    d.addEventListener('click',function(){if(C.tkCool())return;c.r103a--;C.saveMe();API.sendA();msg.textContent='😴 העייפות נשלחה לקבוצה השנייה.';renderTk();});
    var g=el('button','','📌 פתקי נדנוד ('+c.r103b+')',box);g.className='sm';g.style.cssText='display:block;margin:6px 0';g.disabled=c.r103b<=0;
    g.addEventListener('click',function(){if(C.tkCool())return;c.r103b--;C.saveMe();API.sendB();msg.textContent='📌 הפתקים נשלחו לקבוצה השנייה.';renderTk();});
  }catch(e){console.error('r103 renderTk',e);}}
  var last=0;
  function hcool(msg){if(Date.now()-last<8000){msg.textContent='חכו '+Math.ceil((8000-(Date.now()-last))/1000)+' שניות.';return true;}last=Date.now();return false;}
  function renderHost(){try{var card=document.querySelector('#host .card');if(!card||$('hostRoles103'))return;
    var box=el('div','margin-top:8px;border-top:1px solid #8a7a5a;padding-top:6px',null,card);box.id='hostRoles103';
    var msg=el('div','min-height:18px;font-size:13px');
    var b=el('button','','🪀 דריידלים מסתובבים',box);b.className='sm';b.style.cssText='display:block;margin:6px 0';
    b.addEventListener('click',function(){if(hcool(msg))return;API.hostC();msg.textContent='🪀 הדריידלים בדרך ✓';});
    box.appendChild(msg);
  }catch(e){console.error('r103 renderHost',e);}}
  var tkb=$('tkb'),bh=$('bHost');
  if(tkb)tkb.addEventListener('click',function(){if(C.iAmTraitor())setTimeout(renderTk,0);});
  if(bh)bh.addEventListener('click',function(){if(C.isHost())setTimeout(renderHost,0);});
}catch(e){console.error('r103_roles',e);}});
