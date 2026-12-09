/* wing_r16_roles (ריצה 14): 2 יכולות מתייוון (ערפל מסתורי, דפיקות רפאים), 2 יכולות מארח (גשם סופגניות, הדלקת נרות)
   ו-2 שדרוגי סאונד (רוח בגינה/עליית גג, חריקות במרתף). עלות לפריים: אפס (CSS בזמן הפעלה + טיימרים איטיים). */
addWing('r16_roles',function(C){try{
  C.feat=C.feat||{};C.feats=C.feats||[];
  function reg(k,t){C.feat['roles_r16_'+k]=t||'roles';C.feats.push('r16:roles-'+k);}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function $(i){return document.getElementById(i);}
  function myTeam(){return C.me&&C.me.id?C.teamOf(C.me.id):null;}
  function tn(f,d,ty,v,w){try{if(typeof tone==='function')tone(f,d,ty,v,w);}catch(e){}}
  function isMuted(){try{return typeof muted==='function'&&muted();}catch(e){return false;}}
  var API=C.roles16=C.roles16||{};
  function tk(){var m=C.me;m.tk=m.tk||{};if(m.tk.r16fog==null)m.tk.r16fog=2;if(m.tk.r16knock==null)m.tk.r16knock=2;return m.tk;}
  var st=null;function css(){if(st)return;st=el('style',null,'@keyframes r16fg{0%{opacity:0}20%{opacity:1}80%{opacity:1}100%{opacity:0}}@keyframes r16dn{0%{transform:translateY(-40px) rotate(0);opacity:1}100%{transform:translateY(105vh) rotate(360deg);opacity:.9}}@keyframes r16fl{0%,100%{transform:scale(1) translateY(0)}50%{transform:scale(1.25) translateY(-4px)}}',document.head);}

  /* ---- מתייוון 1: ערפל מסתורי אצל הקבוצה השנייה (שכבת CSS, 7 שניות) ---- */
  var fogEl=null,fogT=0;
  function fog(){css();if(!fogEl)fogEl=el('div','position:fixed;inset:0;z-index:58;pointer-events:none;background:radial-gradient(ellipse at center,rgba(200,210,220,.35) 0%,rgba(190,200,215,.78) 100%);display:none',null,document.body);
    fogEl.style.display='block';fogEl.style.animation='none';void fogEl.offsetWidth;fogEl.style.animation='r16fg 7s ease-in-out 1';
    clearTimeout(fogT);fogT=setTimeout(function(){fogEl.style.display='none';fogEl.style.animation='';},7200);}
  API.sendFog=function(){var t=myTeam();if(!t)return false;C.pub('ev/r16fog',{t:t,ts:C.nowT()});return true;};
  C.evh.r16fog=function(o){try{var t=myTeam();if(!t||o.t===t)return;fog();C.toast('🌫️ ערפל מסתורי יורד על הטירה…');tn(110,.6,'sine',.04,0);tn(98,.7,'sine',.035,.4);}catch(e){}};
  reg('tk_fog');

  /* ---- מתייוון 2: דפיקות רפאים (שלוש דפיקות בקיר + הודעה מאיימת) ---- */
  var KM=['מישהו דופק מאחורי הקיר…','שלוש דפיקות נשמעו מהקיר הסמוך','משהו מגרד מתחת לרצפה'];
  API.sendKnock=function(){var t=myTeam();if(!t)return false;var k=Math.floor(Math.random()*KM.length);C.pub('ev/r16knock',{t:t,k:k,ts:C.nowT()});return KM[k];};
  C.evh.r16knock=function(o){try{var t=myTeam();if(!t||o.t===t)return;var m=KM[(o.k|0)%KM.length];
    [0,.35,.7].forEach(function(w){tn(95,.12,'square',.07,w);tn(60,.1,'sine',.08,w+.02);});
    C.feedLine({e:'👻',n:'הטירה',m:m,t:''});C.toast('👻 '+m);}catch(e){}};
  reg('tk_knock');

  /* ---- מארח 1: גשם סופגניות ---- */
  function donuts(){css();var box=el('div','position:fixed;inset:0;z-index:62;pointer-events:none;overflow:hidden',null,document.body);
    var em=['🍩','🍩','🥯','🍯'];
    for(var i=0;i<14;i++){el('div','position:absolute;top:0;left:'+(3+i*7)+'%;font-size:'+(22+(i%3)*8)+'px;animation:r16dn '+(2.2+(i%5)*.35)+'s linear '+((i%7)*.22)+'s 1 both',em[i%4],box);}
    setTimeout(function(){if(box.parentNode)box.parentNode.removeChild(box);},4600);
    [0,.12,.24,.36].forEach(function(w,j){tn(523*(1+j*.25),.12,'triangle',.04,w);});}
  API.sendDonuts=function(){C.pub('ev/r16donut',{ts:C.nowT()});donuts();C.showAnn('🍩 המארח מזמין לכולם סופגניות!');return true;};
  C.evh.r16donut=function(){try{donuts();C.feedLine({e:'🍩',n:'המארח',m:'גשם סופגניות על הטירה',t:''});}catch(e){}};
  reg('host_donuts');

  /* ---- מארח 2: הדלקת נרות (שורת 9 להבות בראש המסך) ---- */
  var cdEl=null,cdT=0;
  function candles(n){css();n=Math.max(1,Math.min(9,n|0||8));if(!cdEl)cdEl=el('div','position:fixed;top:44px;left:0;right:0;z-index:62;pointer-events:none;text-align:center;direction:rtl;font-size:26px;display:none',null,document.body);
    cdEl.textContent='';var i;for(i=0;i<n;i++)el('span','display:inline-block;margin:0 3px;animation:r16fl '+(.9+(i%3)*.2)+'s ease-in-out infinite',i===4&&n===9?'🔥':'🕯️',cdEl);
    cdEl.style.display='block';clearTimeout(cdT);cdT=setTimeout(function(){cdEl.style.display='none';cdEl.textContent='';},9000);
    for(i=0;i<n;i++)tn(440*Math.pow(1.122,i%5),.18,'sine',.035,i*.18);}
  API.sendCandles=function(n){n=Math.max(1,Math.min(9,(n==null?8:n)|0));C.pub('ev/r16candles',{n:n,ts:C.nowT()});candles(n);C.showAnn('🕯️ המארח מדליק נרות חנוכה!');return n;};
  C.evh.r16candles=function(o){try{candles(o.n|0);C.feedLine({e:'🕯️',n:'המארח',m:'הנרות הודלקו, חג שמח!',t:''});}catch(e){}};
  reg('host_candles');

  /* ---- סאונד 1: משבי רוח בגינה ובעליית הגג (רעש נמוך איטי, רק כשהחדר רלוונטי והלשונית גלויה) ---- */
  function gust(){tn(180,.9,'sine',.014,0);tn(230,.8,'sine',.012,.2);tn(150,1,'sine',.01,.5);}
  API.windGust=function(){gust();return true;};
  var wOn=true;API.setWind=function(v){wOn=!!v;};
  setInterval(function(){try{if(!wOn||document.hidden||isMuted()||!C.me||!C.me.name)return;
    var rm=window.curRoom&&window.curRoom.id;if(!rm||!/garden|attic|roof|pool|yard/i.test(rm))return;if(Math.random()<.4)gust();}catch(e){}},4300);
  reg('snd_wind','snd');

  /* ---- סאונד 2: חריקות עץ וטפטוף מים במרתף ---- */
  function creak(){var f=140+Math.random()*80;tn(f,.35,'sawtooth',.012,0);tn(f*1.5,.25,'sawtooth',.008,.12);}
  function drip(){tn(1400+Math.random()*500,.05,'sine',.02,0);tn(900,.08,'sine',.012,.06);}
  API.creak=function(){creak();return true;};API.drip=function(){drip();return true;};
  var cOn=true;API.setCreak=function(v){cOn=!!v;};
  setInterval(function(){try{if(!cOn||document.hidden||isMuted()||!C.me||!C.me.name)return;
    var rm=window.curRoom&&window.curRoom.id;if(!rm||!/basement|cellar|dungeon|crypt|vault/i.test(rm))return;var r=Math.random();if(r<.3)creak();else if(r<.7)drip();}catch(e){}},3100);
  reg('snd_creak','snd');

  /* ---- ממשק ---- */
  function renderTk(){try{var card=document.querySelector('#tkm .card');if(!card)return;var box=$('tkRoles14');
    if(!box){box=el('div','margin-top:6px',null,card);box.id='tkRoles14';}
    box.textContent='';var c=tk();var msg=$('tkMsg')||el('div');
    function row(lbl,n,key,fn,say){var b=el('button','',lbl+' ('+n+')',box);b.className='sm';b.style.cssText='display:block;margin:6px 0;min-height:48px';b.disabled=n<=0;
      b.addEventListener('click',function(){if(C.tkCool())return;c[key]--;C.saveMe();var r=fn();msg.textContent=say(r);renderTk();});}
    row('🌫️ ערפל מסתורי לקבוצה השנייה',c.r16fog,'r16fog',API.sendFog,function(){return '🌫️ ערפל יורד על הקבוצה השנייה.';});
    row('👻 דפיקות רפאים',c.r16knock,'r16knock',API.sendKnock,function(){return '👻 דפיקות מסתוריות נשלחו לקבוצה השנייה.';});
  }catch(e){console.error('r16 renderTk',e);}}
  var last=0;
  function hcool(msg){if(Date.now()-last<8000){msg.textContent='חכו '+Math.ceil((8000-(Date.now()-last))/1000)+' שניות.';return true;}last=Date.now();return false;}
  function renderHost(){try{var card=document.querySelector('#host .card');if(!card||$('hostRoles14'))return;
    var box=el('div','margin-top:8px;border-top:1px solid #8a7a5a;padding-top:6px',null,card);box.id='hostRoles14';
    var msg=el('div','min-height:18px;font-size:13px');
    var b1=el('button','','🍩 גשם סופגניות',box);b1.className='sm';b1.style.cssText='display:block;margin:6px 0;min-height:48px';
    b1.addEventListener('click',function(){if(hcool(msg))return;API.sendDonuts();msg.textContent='🍩 הסופגניות יורדות ✓';});
    var b2=el('button','','🕯️ הדלקת נרות',box);b2.className='sm';b2.style.cssText='display:block;margin:6px 0;min-height:48px';
    b2.addEventListener('click',function(){if(hcool(msg))return;API.sendCandles(8);msg.textContent='🕯️ הנרות הודלקו ✓';});
    box.appendChild(msg);
  }catch(e){console.error('r16 renderHost',e);}}
  var tkb=$('tkb'),bh=$('bHost');
  if(tkb)tkb.addEventListener('click',function(){if(C.iAmTraitor())setTimeout(renderTk,0);});
  if(bh)bh.addEventListener('click',function(){if(C.isHost())setTimeout(renderHost,0);});
}catch(e){console.error('r16_roles',e);}});
