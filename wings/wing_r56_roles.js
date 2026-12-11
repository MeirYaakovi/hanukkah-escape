/* wing_r56_roles (ריצה 56): מתייוון - "עפעפיים כבדים" (ev/r56lids, 2 שימושים), מתייוון - "כתמי צבע" (ev/r56paint, 2 שימושים),
   מארח - "זרקור" (ev/r56spot), סאונד: שריקת רכבת רחוקה, פינג סונאר, מיאו רחוק (מכובדי השתקה ולשונית ברקע).
   עלות לפריים: אפס (CSS בזמן הפעלה, טיימרים איטיים, אלמנט אחד לכל אפקט שמוחלף בהפעלה חוזרת). */
addWing('r56_roles',function(C){try{
  C.feat=C.feat||{};C.feats=C.feats||[];
  function reg(k,t){C.feat['roles_r56_'+k]=t||'roles';C.feats.push('r56:roles-'+k);}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function $(i){return document.getElementById(i);}
  function myTeam(){return C.me&&C.me.id?C.teamOf(C.me.id):null;}
  function tn(f,d,ty,v,w){try{if(typeof tone==='function')tone(f,d,ty,v,w);}catch(e){}}
  function isMuted(){try{return typeof muted==='function'&&muted();}catch(e){return false;}}
  var API=C.roles56=C.roles56||{};
  function tk(){var m=C.me;m.tk=m.tk||{};if(m.tk.r56lids==null)m.tk.r56lids=2;if(m.tk.r56paint==null)m.tk.r56paint=2;return m.tk;}
  var st=null;function css(){if(st)return;st=el('style',null,'@keyframes r56ld{0%,100%{transform:scaleY(0)}35%,60%{transform:scaleY(1)}48%{transform:scaleY(.55)}}@keyframes r56pt{0%{transform:scale(0);opacity:0}12%{transform:scale(1);opacity:.6}80%{opacity:.6}100%{transform:scale(1.08);opacity:0}}@keyframes r56sp{0%{transform:translate(-30vw,-20vh)}25%{transform:translate(30vw,-10vh)}50%{transform:translate(20vw,25vh)}75%{transform:translate(-25vw,20vh)}100%{transform:translate(0,0)}}',document.head);}
  function clean(o){if(o.e&&o.e.parentNode)o.e.parentNode.removeChild(o.e);o.e=null;}

  /* ---- מתייוון 1: עפעפיים כבדים - שני עפעפיים כהים נסגרים ונפתחים (חצי שקוף, 6 שניות) ---- */
  var ld={e:null,t:0};
  function lids(){try{css();clean(ld);
    ld.e=el('div','position:fixed;inset:0;z-index:62;pointer-events:none;overflow:hidden',null,document.body);
    el('div','position:absolute;left:0;right:0;top:0;height:50%;background:linear-gradient(#10101c,rgba(16,16,28,.8));opacity:.72;transform-origin:top;transform:scaleY(0);border-radius:0 0 50% 50%/0 0 14% 14%;animation:r56ld 3s ease-in-out 2 both','',ld.e);
    el('div','position:absolute;left:0;right:0;bottom:0;height:50%;background:linear-gradient(rgba(16,16,28,.8),#10101c);opacity:.72;transform-origin:bottom;transform:scaleY(0);border-radius:50% 50% 0 0/14% 14% 0 0;animation:r56ld 3s ease-in-out 2 both','',ld.e);
    clearTimeout(ld.t);ld.t=setTimeout(function(){clean(ld);},6400);
    tn(180,.6,'sine',.01,0);tn(150,.7,'sine',.01,3);}catch(e){}}
  API.lids=lids;
  API.sendLids=function(){var t=myTeam();if(!t)return false;C.pub('ev/r56lids',{t:t,ts:C.nowT()});return true;};
  C.evh.r56lids=function(o){try{var t=myTeam();if(!t||!o||o.t===t)return;lids();C.toast('😴 העפעפיים כבדים... הישארו ערים!');}catch(e){}};
  reg('tk_lids');

  /* ---- מתייוון 2: כתמי צבע - כתמי צבע זורחים מופיעים ונמוגים (6 שניות, חצי שקוף) ---- */
  var pt={e:null,t:0},cols=['#e8403a','#3a8ee8','#f4c542','#3ac27a','#b04ae0','#f08a30'];
  function paint(){try{css();clean(pt);
    pt.e=el('div','position:fixed;inset:0;z-index:62;pointer-events:none;overflow:hidden',null,document.body);
    for(var i=0;i<8;i++){var s=70+(i*37)%90;el('div','position:absolute;left:'+(4+(i*29)%80)+'%;top:'+(6+(i*41)%72)+'%;width:'+s+'px;height:'+(s*(.8+(i%3)*.15))+'px;border-radius:'+(45+(i%4)*6)+'% '+(55-(i%3)*6)+'% '+(50+(i%2)*10)+'% '+(48+(i%5)*3)+'%;background:'+cols[i%6]+';opacity:0;animation:r56pt 5.2s ease-out '+(i*.45)+'s 1 both','',pt.e);}
    clearTimeout(pt.t);pt.t=setTimeout(function(){clean(pt);},6600);
    for(var k=0;k<4;k++)tn(240+k*60,.12,'square',.006,k*.45);}catch(e){}}
  API.paint=paint;
  API.sendPaint=function(){var t=myTeam();if(!t)return false;C.pub('ev/r56paint',{t:t,ts:C.nowT()});return true;};
  C.evh.r56paint=function(o){try{var t=myTeam();if(!t||!o||o.t===t)return;paint();C.toast('🎨 מישהו ניתז צבע על המסך!');}catch(e){}};
  reg('tk_paint');

  /* ---- מארח: זרקור - עיגול אור גדול מסתובב על המסך של כולם (אלמנט אחד, 8 שניות, החושך חלקי בלבד) ---- */
  var sp={e:null,t:0};
  function spot(){try{css();clean(sp);
    sp.e=el('div','position:fixed;inset:0;z-index:62;pointer-events:none;overflow:hidden',null,document.body);
    el('div','position:absolute;left:50%;top:50%;width:46vmin;height:46vmin;margin:-23vmin 0 0 -23vmin;border-radius:50%;box-shadow:0 0 0 150vmax rgba(10,8,20,.5),0 0 40px 10px rgba(255,230,150,.35) inset;animation:r56sp 7.5s ease-in-out 1 both','',sp.e);
    clearTimeout(sp.t);sp.t=setTimeout(function(){clean(sp);},8000);
    [262,330,392,523].forEach(function(f,i){tn(f,.3,'triangle',.012,i*.22);});}catch(e){}}
  API.spot=spot;
  API.sendSpot=function(){C.pub('ev/r56spot',{ts:C.nowT()});spot();C.showAnn('🔦 המארח מדליק זרקור: כולם בתשומת לב!');return true;};
  C.evh.r56spot=function(){try{spot();C.feedLine({e:'🔦',n:'המארח',m:'זרקור מסתובב מעל הטירה!',t:''});}catch(e){}};
  reg('host_spot');

  /* ---- סאונד: שריקת רכבת רחוקה, פינג סונאר, מיאו רחוק ---- */
  function train(){tn(392,.9,'triangle',.005,0);tn(494,.9,'triangle',.005,0);tn(330,1.3,'triangle',.004,1.1);tn(415,1.3,'triangle',.004,1.1);for(var i=0;i<6;i++)tn(70,.05,'square',.003,2.8+i*.22);}
  function sonar(){tn(1100,.5,'sine',.008,0);tn(1100,.4,'sine',.003,.55);tn(1100,.3,'sine',.0015,1.1);}
  function meow(){tn(520,.18,'triangle',.007,0);tn(700,.2,'triangle',.008,.15);tn(560,.25,'triangle',.006,.35);tn(420,.3,'triangle',.004,.55);}
  API.train=function(){train();return true;};API.sonar=function(){sonar();return true;};API.meow=function(){meow();return true;};
  var aOn=true;API.setAmbient=function(v){aOn=!!v;};
  setInterval(function(){try{if(!aOn||document.hidden||isMuted()||!C.me||!C.me.name)return;var r=Math.random();if(r<.12)train();else if(r<.24)sonar();else if(r<.36)meow();}catch(e){}},11000);
  reg('snd_train','snd');reg('snd_sonar','snd');reg('snd_meow','snd');

  /* ---- ממשק ---- */
  function renderTk(){try{var card=document.querySelector('#tkm .card');if(!card)return;var box=$('tkRoles56');
    if(!box){box=el('div','margin-top:6px',null,card);box.id='tkRoles56';}
    box.textContent='';var c=tk();var msg=$('tkMsg')||el('div');
    function row(lbl,k,fn,txt){var b=el('button','',lbl+' ('+c[k]+')',box);b.className='sm';b.style.cssText='display:block;margin:6px 0;min-height:48px';b.disabled=c[k]<=0;
      b.addEventListener('click',function(){if(C.tkCool())return;c[k]--;C.saveMe();fn();msg.textContent=txt;renderTk();});}
    row('😴 עפעפיים כבדים','r56lids',API.sendLids,'😴 העייפות נשלחה לקבוצה השנייה.');
    row('🎨 כתמי צבע','r56paint',API.sendPaint,'🎨 הצבע נשלח לקבוצה השנייה.');
  }catch(e){console.error('r56 renderTk',e);}}
  var last=0;
  function renderHost(){try{var card=document.querySelector('#host .card');if(!card||$('hostRoles56'))return;
    var box=el('div','margin-top:8px;border-top:1px solid #8a7a5a;padding-top:6px',null,card);box.id='hostRoles56';
    var msg=el('div','min-height:18px;font-size:13px');
    var b=el('button','','🔦 זרקור',box);b.className='sm';b.style.cssText='display:block;margin:6px 0;min-height:48px';
    b.addEventListener('click',function(){if(Date.now()-last<10000){msg.textContent='חכו כמה שניות.';return;}last=Date.now();API.sendSpot();msg.textContent='🔦 הזרקור פועל ✓';});
    box.appendChild(msg);
  }catch(e){console.error('r56 renderHost',e);}}
  var tkb=$('tkb'),bh=$('bHost');
  if(tkb)tkb.addEventListener('click',function(){if(C.iAmTraitor())setTimeout(renderTk,0);});
  if(bh)bh.addEventListener('click',function(){if(C.isHost())setTimeout(renderHost,0);});
}catch(e){console.error('r56_roles',e);}});
