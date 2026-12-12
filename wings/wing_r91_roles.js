/* wing_r91_roles: מתייוון: חלונות קופצים מזויפים (לוחצים כדי לסגור) + כוונת צלפים. מארח: שרשרת אורות חג.
   סאונד: מזלג כוונון (חדר המוזיקה והספרייה). ביצועים: גיזום תתי-עצים סטטיים מעדכון מטריצות העולם בכל פריים,
   עם אימות כל 2 פריימים שמפשיר כל שורש שמשהו בו זז (scene.updateMatrixWorld נמדד בלי/עם ב-API.bench). */
addWing('r91_roles',function(C){try{
  C.feat=C.feat||{};C.feats=C.feats||[];
  function reg(k,t){C.feat['roles_r91_'+k]=t||'ui';C.feats.push('r91:roles-'+k);}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function $(i){return document.getElementById(i);}
  function myTeam(){return C.me&&C.me.id?C.teamOf(C.me.id):null;}
  function tn(f,d,ty,v,w){try{if(typeof tone==='function')tone(f,d,ty,v,w);}catch(e){}}
  function isMuted(){try{return typeof muted==='function'&&muted();}catch(e){return false;}}
  var API=C.roles91=C.roles91||{};
  function tk(){var m=C.me;m.tk=m.tk||{};if(m.tk.r91pop==null)m.tk.r91pop=2;if(m.tk.r91aim==null)m.tk.r91aim=2;return m.tk;}
  var st=null;function css(){if(st)return;st=el('style',null,'@keyframes r91aim{0%{transform:translate(0,0)}20%{transform:translate(9vw,-6vh)}45%{transform:translate(-7vw,5vh)}70%{transform:translate(6vw,8vh)}100%{transform:translate(0,0)}}@keyframes r91fade{0%{opacity:0}12%{opacity:1}88%{opacity:1}100%{opacity:0}}@keyframes r91pop{0%{transform:scale(.4);opacity:0}100%{transform:scale(1);opacity:1}}@keyframes r91bulb{0%,100%{opacity:.35}50%{opacity:1}}@keyframes r91wire{0%{transform:translateY(-120%)}18%{transform:translateY(0)}85%{transform:translateY(0)}100%{transform:translateY(-120%)}}',document.head);}
  function rm(e){if(e&&e.parentNode)e.parentNode.removeChild(e);}

  /* ---- מתייוון 1: חלונות קופצים מזויפים, 5 חלונות עם כפתור סגירה; כל אחד נעלם בלחיצה או אחרי 12 שניות ---- */
  var pEl=null,pT=0;
  var POPS=['⚠️ המסך שלך נגוע ב-3 וירוסים! לחצו לניקוי','🎁 זכית בסופגנייה חינם! לחצו כאן לקבלה','🔔 עדכון חשוב: מערכת הטירה דורשת הפעלה מחדש','📢 פרסומת: נרות במבצע 1+1, רק היום','❓ האם אתם בטוחים שאתם לא רובוט?'];
  function pops(){css();rm(pEl);clearTimeout(pT);
    pEl=el('div','position:fixed;inset:0;z-index:66;pointer-events:none;overflow:hidden;direction:rtl',null,document.body);
    for(var i=0;i<5;i++){(function(i){var w=el('div','position:absolute;pointer-events:auto;width:min(230px,64vw);background:#ececec;color:#111;border:2px solid #555;border-radius:6px;box-shadow:3px 5px 12px rgba(0,0,0,.55);font:13px/1.35 sans-serif;animation:r91pop .25s ease-out '+(i*.35)+'s 1 both;top:'+(10+i*15)+'%;'+(i%2?'left':'right')+':'+(4+(i*13%24))+'%',null,pEl);
      var bar=el('div','background:#2a5db0;color:#fff;padding:3px 6px;display:flex;justify-content:space-between;align-items:center;font-weight:bold',null,w);
      el('span','','הודעת מערכת',bar);
      var x=el('button','background:#c33;color:#fff;border:0;border-radius:3px;min-width:26px;min-height:22px;font-weight:bold;cursor:pointer','✕',bar);
      el('div','padding:8px',POPS[i],w);
      x.addEventListener('click',function(){tn(520,.05,'square',.02,0);rm(w);});})(i);}
    [880,660,880].forEach(function(f,i){tn(f,.12,'square',.012,i*.35);});
    pT=setTimeout(function(){rm(pEl);pEl=null;},12500);}
  API.sendPop=function(){var t=myTeam();if(!t)return false;C.pub('ev/r91pop',{t:t,ts:C.nowT()});return true;};
  C.evh.r91pop=function(o){try{var t=myTeam();if(!t||o.t===t)return;pops();C.toast('🪟 חלונות קופצים! לחצו ✕ כדי לסגור');}catch(e){}};
  API.pops=pops;API.popCount=function(){return pEl?pEl.children.length:0;};reg('tk_pop');

  /* ---- מתייוון 2: כוונת צלפים, קווים דקים ועיגול עם נקודה אדומה שמתנדנדת על המסך (7 שניות) ---- */
  var aEl=null,aT=0;
  function aim(){css();rm(aEl);clearTimeout(aT);
    aEl=el('div','position:fixed;inset:0;z-index:63;pointer-events:none;overflow:hidden;animation:r91fade 7s ease-in-out 1 both',null,document.body);
    var g=el('div','position:absolute;inset:0;animation:r91aim 3.2s ease-in-out 2 both',null,aEl);
    el('div','position:absolute;left:0;right:0;top:50%;height:2px;background:rgba(20,20,20,.85)',null,g);
    el('div','position:absolute;top:0;bottom:0;left:50%;width:2px;background:rgba(20,20,20,.85)',null,g);
    el('div','position:absolute;left:50%;top:50%;width:46vmin;height:46vmin;margin:-23vmin 0 0 -23vmin;border-radius:50%;border:3px solid rgba(20,20,20,.85);box-shadow:0 0 0 2px rgba(255,255,255,.25)',null,g);
    el('div','position:absolute;left:50%;top:50%;width:14px;height:14px;margin:-7px 0 0 -7px;border-radius:50%;background:#e22;box-shadow:0 0 14px 5px rgba(255,40,40,.7)',null,g);
    tn(1500,.05,'square',.01,0);tn(1500,.05,'square',.01,.9);tn(1500,.05,'square',.01,1.8);
    aT=setTimeout(function(){rm(aEl);aEl=null;},7400);}
  API.sendAim=function(){var t=myTeam();if(!t)return false;C.pub('ev/r91aim',{t:t,ts:C.nowT()});return true;};
  C.evh.r91aim=function(o){try{var t=myTeam();if(!t||o.t===t)return;aim();C.toast('🎯 מישהו מכוון עליכם!');}catch(e){}};
  API.aim=aim;reg('tk_aim');

  /* ---- מארח: שרשרת אורות חג, חוט עם נורות צבעוניות נוצצות מעל המסך אצל כולם (9 שניות) ---- */
  var lEl=null,lT=0;
  function lights(){css();rm(lEl);clearTimeout(lT);
    lEl=el('div','position:fixed;left:0;right:0;top:0;height:64px;z-index:62;pointer-events:none;overflow:hidden;animation:r91wire 9s ease-in-out 1 both',null,document.body);
    el('div','position:absolute;left:0;right:0;top:10px;height:2px;background:#222',null,lEl);
    var cs=['#ff4d4d','#ffd23f','#4dd2ff','#6dff7a','#ff7ad9','#ffa53f'];
    for(var i=0;i<16;i++){var b=el('div','position:absolute;top:'+(10+Math.round(Math.sin(i*.9)*3+5))+'px;left:'+(i*6.4+1)+'%;width:14px;height:20px;border-radius:50% 50% 50% 50%/40% 40% 60% 60%;background:'+cs[i%6]+';box-shadow:0 0 14px 5px '+cs[i%6]+';animation:r91bulb '+(.7+(i%4)*.25)+'s ease-in-out '+((i%5)*.15)+'s infinite',null,lEl);}
    [659,784,988,1319,988,1319].forEach(function(f,i){tn(f,.22,'triangle',.012,i*.16);});
    lT=setTimeout(function(){rm(lEl);lEl=null;},9400);}
  API.sendLights=function(){C.pub('ev/r91lights',{ts:C.nowT()});lights();C.showAnn('🎄 המארח תלה שרשרת אורות חג על הטירה!');return true;};
  C.evh.r91lights=function(){try{lights();C.feedLine({e:'🎄',n:'המארח',m:'שרשרת אורות חג',t:''});}catch(e){}};
  API.lights=lights;reg('host_lights');

  /* ---- סאונד: מזלג כוונון (440 הרץ) מצלצל וגווע בחדר המוזיקה ובספרייה, עם צליל עליון קצר ורטט איטי ---- */
  API.fork=function(){tn(440,3.2,'sine',.012,0);tn(441.6,3,'sine',.008,0);tn(2750,.18,'sine',.004,0);tn(1100,.9,'sine',.002,.02);return true;};
  var on=true;API.setAmbient=function(v){on=!!v;};
  setInterval(function(){try{if(!on||document.hidden||isMuted()||!C.me||!C.me.name)return;
    var r=String((window.curRoom&&window.curRoom.id)||'');
    if(/^f2_(music|lib)$/.test(r)&&Math.random()<.2)API.fork();}catch(e){}},31000);
  reg('snd_fork','snd');

  /* ---- ממשק ---- */
  function renderTk(){try{var card=document.querySelector('#tkm .card');if(!card)return;var box=$('tkRoles91');
    if(!box){box=el('div','margin-top:6px',null,card);box.id='tkRoles91';}
    box.textContent='';var c=tk();var msg=$('tkMsg')||el('div');
    var d=el('button','','🪟 חלונות קופצים ('+c.r91pop+')',box);d.className='sm';d.style.cssText='display:block;margin:6px 0';d.disabled=c.r91pop<=0;
    d.addEventListener('click',function(){if(C.tkCool())return;c.r91pop--;C.saveMe();API.sendPop();msg.textContent='🪟 החלונות הקופצים נשלחו לקבוצה השנייה.';renderTk();});
    var g=el('button','','🎯 כוונת צלפים ('+c.r91aim+')',box);g.className='sm';g.style.cssText='display:block;margin:6px 0';g.disabled=c.r91aim<=0;
    g.addEventListener('click',function(){if(C.tkCool())return;c.r91aim--;C.saveMe();API.sendAim();msg.textContent='🎯 הכוונת נשלחה לקבוצה השנייה.';renderTk();});
  }catch(e){console.error('r91 renderTk',e);}}
  var last=0;
  function hcool(msg){if(Date.now()-last<8000){msg.textContent='חכו '+Math.ceil((8000-(Date.now()-last))/1000)+' שניות.';return true;}last=Date.now();return false;}
  function renderHost(){try{var card=document.querySelector('#host .card');if(!card||$('hostRoles91'))return;
    var box=el('div','margin-top:8px;border-top:1px solid #8a7a5a;padding-top:6px',null,card);box.id='hostRoles91';
    var msg=el('div','min-height:18px;font-size:13px');
    var b=el('button','','🎄 שרשרת אורות חג',box);b.className='sm';b.style.cssText='display:block;margin:6px 0';
    b.addEventListener('click',function(){if(hcool(msg))return;API.sendLights();msg.textContent='🎄 האורות נדלקו ✓';});
    box.appendChild(msg);
  }catch(e){console.error('r91 renderHost',e);}}
  var tkb=$('tkb'),bh=$('bHost');
  if(tkb)tkb.addEventListener('click',function(){if(C.iAmTraitor())setTimeout(renderTk,0);});
  if(bh)bh.addEventListener('click',function(){if(C.isHost())setTimeout(renderHost,0);});
}catch(e){console.error('r91_roles',e);}});
