/* wing_r28_roles (ריצה 26): מתייוון: קורי עכביש על המסך של הקבוצה השנייה. מארח: קשת מעל הטירה. סאונד: צרצרים בגן, רשרוש דפים בספרייה/ארכיון/גניזה.
   עלות לפריים: אפס (CSS בזמן הפעלה + טיימר איטי). */
addWing('r28_roles',function(C){try{
  C.feat=C.feat||{};C.feats=C.feats||[];
  function reg(k,t){C.feat['roles_r28_'+k]=t||'ui';C.feats.push('r28:roles-'+k);}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function $(i){return document.getElementById(i);}
  function myTeam(){return C.me&&C.me.id?C.teamOf(C.me.id):null;}
  function tn(f,d,ty,v,w){try{if(typeof tone==='function')tone(f,d,ty,v,w);}catch(e){}}
  function isMuted(){try{return typeof muted==='function'&&muted();}catch(e){return false;}}
  var API=C.roles28=C.roles28||{};
  function tk(){var m=C.me;m.tk=m.tk||{};if(m.tk.r28web==null)m.tk.r28web=2;return m.tk;}
  var st=null;function css(){if(st)return;st=el('style',null,'@keyframes r28web{0%{opacity:0;transform:scale(.4)}20%{opacity:.9}85%{opacity:.85}100%{opacity:0;transform:scale(1.05)}}@keyframes r28rb{0%{opacity:0;transform:scaleX(.3)}25%{opacity:.85}80%{opacity:.8}100%{opacity:0;transform:scaleX(1.1)}}',document.head);}

  /* ---- מתייוון: קורי עכביש בפינות המסך של הקבוצה השנייה (8 שניות, לא חוסמים לחיצות) ---- */
  var wEl=null,wT=0;
  function webs(){css();if(wEl&&wEl.parentNode)wEl.parentNode.removeChild(wEl);clearTimeout(wT);
    wEl=el('div','position:fixed;inset:0;z-index:61;pointer-events:none;overflow:hidden;animation:r28web 8s ease-in-out 1 both',null,document.body);
    var fs=[['top:-6px;left:-6px;font-size:150px','rotate(0)'],['top:-6px;right:-6px;font-size:150px','scaleX(-1)'],['bottom:-6px;left:-6px;font-size:120px','scaleY(-1)'],['bottom:-6px;right:-6px;font-size:120px','scale(-1)'],['top:38%;left:30%;font-size:90px','rotate(20deg)']];
    fs.forEach(function(f){var s=el('span','position:absolute;line-height:1;opacity:.85;filter:grayscale(1) brightness(1.3);transform:'+f[1]+';'+f[0],'🕸️',wEl);});
    tn(2200,.08,'sine',.02,0);tn(1800,.1,'sine',.02,.12);tn(2600,.06,'sine',.02,.3);
    wT=setTimeout(function(){if(wEl&&wEl.parentNode)wEl.parentNode.removeChild(wEl);},8200);}
  API.sendWeb=function(){var t=myTeam();if(!t)return false;C.pub('ev/r28web',{t:t,ts:C.nowT()});return true;};
  C.evh.r28web=function(o){try{var t=myTeam();if(!t||o.t===t)return;webs();C.toast('🕸️ קורי עכביש על העדשה! מישהו לא ניקה בטירה שנים.');}catch(e){}};
  reg('tk_web');

  /* ---- מארח: קשת מעל הטירה לכולם ---- */
  var rEl=null,rT=0;
  function rainbow(){css();if(rEl&&rEl.parentNode)rEl.parentNode.removeChild(rEl);clearTimeout(rT);
    rEl=el('div','position:fixed;left:-10%;right:-10%;top:6%;height:36vh;z-index:62;pointer-events:none;border-radius:50% 50% 0 0/100% 100% 0 0;border:0;'
      +'background:radial-gradient(ellipse at 50% 100%,transparent 52%,#9b59b6 53%,#3498db 58%,#2ecc71 63%,#f1c40f 68%,#e67e22 73%,#e74c3c 78%,transparent 80%);animation:r28rb 4.5s ease-out 1 both',null,document.body);
    [523,587,659,784,880,1046].forEach(function(f,i){tn(f,.3,'sine',.03,i*.2);});
    rT=setTimeout(function(){if(rEl&&rEl.parentNode)rEl.parentNode.removeChild(rEl);},4800);}
  API.sendRainbow=function(){C.pub('ev/r28rainbow',{ts:C.nowT()});rainbow();C.showAnn('🌈 המארח פורס קשת מעל הטירה!');return true;};
  C.evh.r28rainbow=function(){try{rainbow();C.feedLine({e:'🌈',n:'המארח',m:'קשת מעל הטירה, אות לתקווה',t:''});}catch(e){}};
  reg('host_rainbow');

  /* ---- סאונד 1: צרצרים בחדרי הגן (טיימר איטי, חדר גן בלבד) ---- */
  API.crickets=function(){for(var i=0;i<4;i++){tn(4200,.03,'square',.012,i*.07);tn(4300,.03,'square',.012,i*.07+.035);}return true;};
  /* ---- סאונד 2: רשרוש דפים בספרייה, בארכיון ובגניזה ---- */
  API.rustle=function(){for(var i=0;i<7;i++)tn(2800+(i*331)%900,.03,'sawtooth',.008,i*.045);return true;};
  setInterval(function(){try{if(document.hidden||isMuted()||!C.me||!C.me.name)return;
    var rm=String((window.curRoom&&window.curRoom.id)||'');
    if(/^g_/.test(rm)&&Math.random()<.4)API.crickets();
    else if(/^(archive|f2_lib|attic_genizah)$/.test(rm)&&Math.random()<.3)API.rustle();}catch(e){}},3500);
  reg('snd_crickets');reg('snd_rustle');

  /* ---- ממשק ---- */
  function renderTk(){try{var card=document.querySelector('#tkm .card');if(!card)return;var box=$('tkRoles26');
    if(!box){box=el('div','margin-top:6px',null,card);box.id='tkRoles26';}
    box.textContent='';var c=tk();var msg=$('tkMsg')||el('div');
    var b=el('button','','🕸️ קורי עכביש ('+c.r28web+')',box);b.className='sm';b.style.cssText='display:block;margin:6px 0';b.disabled=c.r28web<=0;
    b.addEventListener('click',function(){if(C.tkCool())return;c.r28web--;C.saveMe();API.sendWeb();msg.textContent='🕸️ קורי עכביש נשלחו לקבוצה השנייה.';renderTk();});
  }catch(e){console.error('r28 renderTk',e);}}
  var last=0;
  function hcool(msg){if(Date.now()-last<8000){msg.textContent='חכו '+Math.ceil((8000-(Date.now()-last))/1000)+' שניות.';return true;}last=Date.now();return false;}
  function renderHost(){try{var card=document.querySelector('#host .card');if(!card||$('hostRoles26'))return;
    var box=el('div','margin-top:8px;border-top:1px solid #8a7a5a;padding-top:6px',null,card);box.id='hostRoles26';
    var msg=el('div','min-height:18px;font-size:13px');
    var b=el('button','','🌈 קשת מעל הטירה',box);b.className='sm';b.style.cssText='display:block;margin:6px 0';
    b.addEventListener('click',function(){if(hcool(msg))return;API.sendRainbow();msg.textContent='🌈 הקשת נפרסה ✓';});
    box.appendChild(msg);
  }catch(e){console.error('r28 renderHost',e);}}
  var tkb=$('tkb'),bh=$('bHost');
  if(tkb)tkb.addEventListener('click',function(){if(C.iAmTraitor())setTimeout(renderTk,0);});
  if(bh)bh.addEventListener('click',function(){if(C.isHost())setTimeout(renderHost,0);});
}catch(e){console.error('r28_roles',e);}});
