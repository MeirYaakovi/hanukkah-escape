/* wing_r27_roles (ריצה 23): מתייוון: "זבוב מציק" אצל הקבוצה השנייה (2 שימושים). מארח: "מצעד נרות" לכולם.
   בנוי על C.evh / C.pub / C.tkCool. עלות לפריים: אפס (CSS בלבד, רק בזמן הפעלה). */
addWing('r27_roles',function(C){
  C.feat=C.feat||{};C.feats=C.feats||[];
  function reg(k){C.feat['roles_r27_'+k]='ui';C.feats.push('r27:roles-'+k);}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function $(i){return document.getElementById(i);}
  function myTeam(){return C.me&&C.me.id?C.teamOf(C.me.id):null;}
  var AC=null;
  function tn(f,d,ty,v,w){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime+(w||0);o.type=ty||'sine';o.frequency.setValueAtTime(f,t);g.gain.setValueAtTime(v||.05,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+d+.05);}catch(e){}}
  var API=C.roles27=C.roles27||{};
  function tk(){var m=C.me;m.tk=m.tk||{};if(m.tk.r27fly==null)m.tk.r27fly=2;return m.tk;}
  var st=null;function css(){if(st)return;st=el('style',null,'@keyframes r27fly{0%{transform:translate(0,0) rotate(0)}15%{transform:translate(60vw,18vh) rotate(40deg)}30%{transform:translate(20vw,50vh) rotate(-30deg)}45%{transform:translate(75vw,60vh) rotate(50deg)}60%{transform:translate(35vw,25vh) rotate(-40deg)}80%{transform:translate(80vw,40vh) rotate(30deg)}100%{transform:translate(110vw,10vh) rotate(0)}}@keyframes r27march{0%{transform:translateX(0)}100%{transform:translateX(-130vw)}}@keyframes r27bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}',document.head);}

  /* ---- מתייוון: זבוב מציק על המסך של הקבוצה השנייה ---- */
  var fEl=null,fT=0;
  API.sendFly=function(){var t=myTeam();if(!t)return false;C.pub('ev/r27fly',{t:t,ts:C.nowT()});return true;};
  C.evh.r27fly=function(o){try{var t=myTeam();if(!t||o.t===t)return;css();
    if(fEl&&fEl.parentNode)fEl.parentNode.removeChild(fEl);clearTimeout(fT);
    fEl=el('div','position:fixed;left:6vw;top:10vh;z-index:63;pointer-events:none;font-size:38px;animation:r27fly 7s ease-in-out 1 both',null,document.body);
    el('span',null,'🪰',fEl);
    for(var i=0;i<14;i++)tn(180+(i%3)*30,.12,'sawtooth',.02,i*.45);
    fT=setTimeout(function(){if(fEl&&fEl.parentNode)fEl.parentNode.removeChild(fEl);},7400);
    C.toast('🪰 איזה זבוב מציק… מישהו משאיר דברים פתוחים.');}catch(e){}};
  reg('tk_fly');

  /* ---- מארח: מצעד נרות חוצה את המסך של כולם ---- */
  var pEl=null,pT=0;
  function parade(){css();if(pEl&&pEl.parentNode)pEl.parentNode.removeChild(pEl);clearTimeout(pT);
    pEl=el('div','position:fixed;top:30%;left:100vw;z-index:62;pointer-events:none;white-space:nowrap;font-size:44px;direction:ltr;animation:r27march 7s linear 1 both',null,document.body);
    for(var i=0;i<8;i++){var s=el('span','display:inline-block;margin:0 14px;animation:r27bob .6s ease-in-out '+(i*.07)+'s infinite',i===3?'🕎':'🕯️',pEl);}
    [262,330,392,330,262,330,392,523].forEach(function(f,i){tn(f,.2,'triangle',.04,i*.5);});
    pT=setTimeout(function(){if(pEl&&pEl.parentNode)pEl.parentNode.removeChild(pEl);},7400);}
  API.sendParade=function(){C.pub('ev/r27parade',{ts:C.nowT()});parade();C.showAnn('🕯️ המארח שולח מצעד נרות!');return true;};
  C.evh.r27parade=function(){try{parade();C.feedLine({e:'🕯️',n:'המארח',m:'מצעד נרות חוצה את הטירה',t:''});}catch(e){}};
  reg('host_parade');

  /* ---- ממשק ---- */
  function renderTk(){try{var card=document.querySelector('#tkm .card');if(!card)return;var box=$('tkRoles23');
    if(!box){box=el('div','margin-top:6px',null,card);box.id='tkRoles23';}
    box.textContent='';var c=tk();var msg=$('tkMsg')||el('div');
    var n=c.r27fly,b=el('button','','🪰 זבוב מציק ('+n+')',box);b.className='sm';b.style.cssText='display:block;margin:6px 0';b.disabled=n<=0;
    b.addEventListener('click',function(){if(C.tkCool())return;c.r27fly--;C.saveMe();API.sendFly();msg.textContent='🪰 זבוב משוחרר אצל הקבוצה השנייה.';renderTk();});
  }catch(e){console.error('r27 renderTk',e);}}
  var last=0;
  function hcool(msg){if(Date.now()-last<8000){msg.textContent='חכו '+Math.ceil((8000-(Date.now()-last))/1000)+' שניות.';return true;}last=Date.now();return false;}
  function renderHost(){try{var card=document.querySelector('#host .card');if(!card||$('hostRoles23'))return;
    var box=el('div','margin-top:8px;border-top:1px solid #8a7a5a;padding-top:6px',null,card);box.id='hostRoles23';
    var msg=el('div','min-height:18px;font-size:13px');
    var b1=el('button','','🕯️ מצעד נרות',box);b1.className='sm';b1.style.cssText='display:block;margin:6px 0';
    b1.addEventListener('click',function(){if(hcool(msg))return;API.sendParade();msg.textContent='🕯️ המצעד יוצא לדרך ✓';});
    box.appendChild(msg);
  }catch(e){console.error('r27 renderHost',e);}}
  var tkb=$('tkb'),bh=$('bHost');
  if(tkb)tkb.addEventListener('click',function(){if(C.iAmTraitor())setTimeout(renderTk,0);});
  if(bh)bh.addEventListener('click',function(){if(C.isHost())setTimeout(renderHost,0);});
});
