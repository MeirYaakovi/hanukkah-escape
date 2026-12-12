/* wing_r92_roles: מתייוון: באנרי עוגיות (חייבים ללחוץ "אשר"), טעינה תקועה על 99%. מארח: תעודת הצטיינות, רדיו ישן.
   סאונד: מטרונום בחדר המוזיקה, שעון קיר עם צלצול. הכל טיימרים חד-פעמיים, בלי עבודה בכל פריים. */
addWing('r92_roles',function(C){try{
  C.feat=C.feat||{};C.feats=C.feats||[];
  function reg(k,t){C.feat['roles_r92_'+k]=t||'ui';C.feats.push('r92:roles-'+k);}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function $(i){return document.getElementById(i);}
  function rm(e){if(e&&e.parentNode)e.parentNode.removeChild(e);}
  function myTeam(){return C.me&&C.me.id?C.teamOf(C.me.id):null;}
  function tn(f,d,ty,v,w){try{if(typeof tone==='function')tone(f,d,ty,v,w);}catch(e){}}
  function isMuted(){try{return typeof muted==='function'&&muted();}catch(e){return false;}}
  var API=C.roles92=C.roles92||{};
  function tk(){var m=C.me;m.tk=m.tk||{};if(m.tk.r92cookie==null)m.tk.r92cookie=2;if(m.tk.r92load==null)m.tk.r92load=2;return m.tk;}
  var st=null;function css(){if(st)return;st=el('style',null,'@keyframes r92in{0%{transform:translateY(40px);opacity:0}100%{transform:none;opacity:1}}@keyframes r92fade{0%{opacity:0}10%{opacity:1}88%{opacity:1}100%{opacity:0}}@keyframes r92spin{to{transform:rotate(360deg)}}@keyframes r92dial{0%,100%{left:12%}50%{left:80%}}',document.head);}

  /* ---- מתייוון 1: באנרי עוגיות, 3 באנרים בתחתית המסך; נסגרים בלחיצה על "אשר"/"דחה" או אחרי 12 שניות ---- */
  var cEl=null,cT=0;
  function cookies(){css();rm(cEl);clearTimeout(cT);
    cEl=el('div','position:fixed;inset:0;z-index:66;pointer-events:none;overflow:hidden;direction:rtl',null,document.body);
    var tx=['🍪 האתר משתמש בעוגיות. גם אנחנו אוהבים עוגיות.','🍪 בנוסף, אנחנו אוספים סופגניות. מסכימים?','🍪 עוד באנר אחד. אל תדאגו, זה האחרון (לא).'];
    for(var i=0;i<3;i++){(function(i){var b=el('div','position:absolute;pointer-events:auto;left:3%;right:3%;bottom:'+(3+i*17)+'%;background:#fff;color:#222;border:1px solid #999;border-radius:8px;padding:8px 10px;box-shadow:0 4px 14px rgba(0,0,0,.5);font:13px/1.35 sans-serif;animation:r92in .3s ease-out '+(i*.4)+'s 1 both',null,cEl);
      el('div','margin-bottom:6px',tx[i],b);
      ['אשר','דחה'].forEach(function(t,j){var x=el('button','margin-inline-end:8px;min-height:30px;min-width:60px;border-radius:5px;border:1px solid #666;cursor:pointer;background:'+(j?'#eee':'#2a8a3a')+';color:'+(j?'#222':'#fff'),t,b);
        x.addEventListener('click',function(){tn(600,.05,'square',.02,0);rm(b);});});})(i);}
    [700,700,520].forEach(function(f,i){tn(f,.08,'triangle',.012,i*.4);});
    cT=setTimeout(function(){rm(cEl);cEl=null;},12500);}
  API.cookies=cookies;API.cookieCount=function(){return cEl?cEl.children.length:0;};
  API.sendCookie=function(){var t=myTeam();if(!t)return false;C.pub('ev/r92cookie',{t:t,ts:C.nowT()});return true;};
  C.evh.r92cookie=function(o){try{var t=myTeam();if(!t||o.t===t)return;cookies();C.toast('🍪 באנרי עוגיות! לחצו "אשר" כדי לסגור');}catch(e){}};
  reg('tk_cookie');

  /* ---- מתייוון 2: טעינה תקועה, חלון עם גלגל מסתובב וסרגל שנעצר על 99%; לחיצה או 8 שניות סוגרות ---- */
  var lEl=null,lT=0,lI=0;
  function loading(){css();rm(lEl);clearTimeout(lT);clearInterval(lI);
    lEl=el('div','position:fixed;inset:0;z-index:65;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;direction:rtl;animation:r92fade 8s ease-in-out 1 both',null,document.body);
    var w=el('div','background:#1d2330;color:#fff;border:1px solid #6a7aa0;border-radius:10px;padding:16px 20px;text-align:center;width:min(280px,80vw);font:15px/1.4 sans-serif',null,lEl);
    el('div','width:34px;height:34px;margin:0 auto 8px;border:4px solid #445;border-top-color:#6cf;border-radius:50%;animation:r92spin .9s linear infinite',null,w);
    var t=el('div','',  'טוען... 0%',w);
    var bar=el('div','height:10px;background:#334;border-radius:5px;margin:8px 0;overflow:hidden',null,w);
    var f=el('div','height:100%;width:0;background:#6cf',null,bar);
    el('div','font-size:12px;opacity:.7','לחצו בכל מקום כדי להמשיך',w);
    var p=0;lI=setInterval(function(){p=Math.min(99,p+9);f.style.width=p+'%';t.textContent='טוען... '+p+'%'+(p>=99?' (תקוע)':'');if(p>=99)clearInterval(lI);},300);
    function close(){clearInterval(lI);clearTimeout(lT);rm(lEl);lEl=null;}
    lEl.addEventListener('click',close);
    tn(330,.1,'sine',.012,0);tn(330,.1,'sine',.012,.15);tn(220,.4,'sawtooth',.01,3.4);
    lT=setTimeout(close,8300);}
  API.loading=loading;API.loadingOpen=function(){return !!lEl;};
  API.sendLoad=function(){var t=myTeam();if(!t)return false;C.pub('ev/r92load',{t:t,ts:C.nowT()});return true;};
  C.evh.r92load=function(o){try{var t=myTeam();if(!t||o.t===t)return;loading();C.toast('⏳ המסך נתקע על 99%... לחצו כדי להמשיך');}catch(e){}};
  reg('tk_load');

  /* ---- מארח 1: תעודת הצטיינות, כרטיס זהב באמצע המסך אצל כולם (7 שניות, לחיצה סוגרת) ---- */
  var eEl=null,eT=0;
  function cert(){css();rm(eEl);clearTimeout(eT);
    eEl=el('div','position:fixed;left:50%;top:38%;transform:translate(-50%,-50%);z-index:62;width:min(300px,84vw);background:linear-gradient(135deg,#fff3c4,#e8c25c);color:#4a3200;border:4px double #8a6410;border-radius:10px;padding:16px;text-align:center;direction:rtl;font:15px/1.5 serif;box-shadow:0 8px 30px rgba(0,0,0,.6);animation:r92fade 7s ease-in-out 1 both;cursor:pointer',null,document.body);
    el('div','font-size:34px','🏆',eEl);el('div','font-size:20px;font-weight:bold','תעודת הצטיינות',eEl);
    el('div','','לכל מי שהגיע עד כאן בלי להתייאש.',eEl);el('div','font-size:12px;margin-top:6px','חתום: המארח, בהתרגשות רבה',eEl);
    eEl.addEventListener('click',function(){rm(eEl);eEl=null;});
    [523,659,784,1047].forEach(function(f,i){tn(f,.25,'triangle',.014,i*.14);});tn(1047,.9,'sine',.01,.6);
    eT=setTimeout(function(){rm(eEl);eEl=null;},7400);}
  API.cert=cert;API.certOpen=function(){return !!eEl;};
  API.sendCert=function(){C.pub('ev/r92cert',{ts:C.nowT()});cert();C.showAnn('🏆 המארח חילק תעודות הצטיינות לכולם!');return true;};
  C.evh.r92cert=function(){try{cert();C.feedLine({e:'🏆',n:'המארח',m:'תעודת הצטיינות',t:''});}catch(e){}};
  reg('host_cert');

  /* ---- מארח 2: רדיו ישן, פס כיול עם חריקות סטטיות ואז לחן קצר, פס עליון למשך 8 שניות ---- */
  var rEl=null,rT=0;
  function radio(){css();rm(rEl);clearTimeout(rT);
    rEl=el('div','position:fixed;left:0;right:0;top:0;height:54px;z-index:62;pointer-events:none;background:linear-gradient(#5a3b1c,#3a2410);border-bottom:3px solid #c9a24a;direction:rtl;animation:r92fade 8s ease-in-out 1 both',null,document.body);
    el('div','position:absolute;right:12px;top:6px;color:#f4e2b0;font:13px sans-serif','📻 רדיו הטירה משדר...',rEl);
    var sc=el('div','position:absolute;left:5%;right:5%;bottom:8px;height:3px;background:#b99a5a',null,rEl);
    el('div','position:absolute;top:-7px;width:3px;height:17px;background:#e33;animation:r92dial 3s ease-in-out infinite',null,sc);
    for(var i=0;i<7;i++)tn(150+((i*977)%2400),.05,'sawtooth',.006,i*.11);
    [392,440,494,523,494,440,392,330].forEach(function(f,i){tn(f,.3,'triangle',.012,1+i*.32);});
    rT=setTimeout(function(){rm(rEl);rEl=null;},8400);}
  API.radio=radio;API.radioOpen=function(){return !!rEl;};
  API.sendRadio=function(){C.pub('ev/r92radio',{ts:C.nowT()});radio();C.showAnn('📻 המארח הדליק רדיו ישן בטירה!');return true;};
  C.evh.r92radio=function(){try{radio();C.feedLine({e:'📻',n:'המארח',m:'רדיו ישן',t:''});}catch(e){}};
  reg('host_radio');

  /* ---- סאונד 1: מטרונום בחדר המוזיקה, 8 תיקים איטיים (אחד כל 0.75 שניות) ---- */
  API.metronome=function(){for(var i=0;i<8;i++)tn(i%4?1200:1800,.03,'square',.006,i*.75);return true;};
  /* ---- סאונד 2: שעון קיר, תקתוק קצר ואז 3 צלצולי פעמון עמוקים ---- */
  API.clock=function(){tn(900,.02,'square',.005,0);tn(700,.02,'square',.005,1);tn(900,.02,'square',.005,2);[0,1.6,3.2].forEach(function(w){tn(196,1.4,'sine',.014,3+w);tn(392,.8,'sine',.005,3+w);});return true;};
  var on=true;API.setAmbient=function(v){on=!!v;};
  setInterval(function(){try{if(!on||document.hidden||isMuted()||!C.me||!C.me.name)return;
    var r=String((window.curRoom&&window.curRoom.id)||'');
    if(/^f2_music$/.test(r)&&Math.random()<.2)API.metronome();
    else if(/^(hall|archive|tower)$/.test(r)&&Math.random()<.15)API.clock();}catch(e){}},37000);
  reg('snd_metronome','snd');reg('snd_clock','snd');

  /* ---- ממשק ---- */
  function renderTk(){try{var card=document.querySelector('#tkm .card');if(!card)return;var box=$('tkRoles92');
    if(!box){box=el('div','margin-top:6px',null,card);box.id='tkRoles92';}
    box.textContent='';var c=tk();var msg=$('tkMsg')||el('div');
    var d=el('button','','🍪 באנרי עוגיות ('+c.r92cookie+')',box);d.className='sm';d.style.cssText='display:block;margin:6px 0';d.disabled=c.r92cookie<=0;
    d.addEventListener('click',function(){if(C.tkCool())return;c.r92cookie--;C.saveMe();API.sendCookie();msg.textContent='🍪 הבאנרים נשלחו לקבוצה השנייה.';renderTk();});
    var g=el('button','','⏳ טעינה תקועה ('+c.r92load+')',box);g.className='sm';g.style.cssText='display:block;margin:6px 0';g.disabled=c.r92load<=0;
    g.addEventListener('click',function(){if(C.tkCool())return;c.r92load--;C.saveMe();API.sendLoad();msg.textContent='⏳ הטעינה התקועה נשלחה לקבוצה השנייה.';renderTk();});
  }catch(e){console.error('r92 renderTk',e);}}
  var last=0;
  function hcool(msg){if(Date.now()-last<8000){msg.textContent='חכו '+Math.ceil((8000-(Date.now()-last))/1000)+' שניות.';return true;}last=Date.now();return false;}
  function hostUses(){var m=C.me;m.tk=m.tk||{};if(m.tk.r92cert==null)m.tk.r92cert=3;if(m.tk.r92radio==null)m.tk.r92radio=3;return m.tk;}
  function renderHost(){try{var card=document.querySelector('#host .card');if(!card)return;var box=$('hostRoles92');
    if(!box){box=el('div','margin-top:8px;border-top:1px solid #8a7a5a;padding-top:6px',null,card);box.id='hostRoles92';}
    box.textContent='';var c=hostUses();var msg=el('div','min-height:18px;font-size:13px');
    var b=el('button','','🏆 תעודת הצטיינות ('+c.r92cert+')',box);b.className='sm';b.style.cssText='display:block;margin:6px 0';b.disabled=c.r92cert<=0;
    b.addEventListener('click',function(){if(hcool(msg))return;c.r92cert--;C.saveMe();API.sendCert();renderHost();});
    var r=el('button','','📻 רדיו ישן ('+c.r92radio+')',box);r.className='sm';r.style.cssText='display:block;margin:6px 0';r.disabled=c.r92radio<=0;
    r.addEventListener('click',function(){if(hcool(msg))return;c.r92radio--;C.saveMe();API.sendRadio();renderHost();});
    box.appendChild(msg);
  }catch(e){console.error('r92 renderHost',e);}}
  API.renderTk=renderTk;API.renderHost=renderHost;
  var tkb=$('tkb'),bh=$('bHost');
  if(tkb)tkb.addEventListener('click',function(){if(C.iAmTraitor())setTimeout(renderTk,0);});
  if(bh)bh.addEventListener('click',function(){if(C.isHost())setTimeout(renderHost,0);});
}catch(e){console.error('r92_roles',e);}});
