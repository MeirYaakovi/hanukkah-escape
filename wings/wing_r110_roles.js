/* wing_r110_roles: מתייוון: "🧲 מגנט" (ev/r110a) + "🚨 ניידת מזויפת" (ev/r110b). מארח: "🎤 קריוקי חנוכה" (ev/r110c).
   סאונד: תקתוק שעון עתיק בארכיון, קרקור צפרדעים בבריכת הגן. ביצועים: הסתרת רשתות זעירות רחוקות (API.cullOn / API.perfState / API.ab). */
addWing('r110_roles',function(C){try{
  C.feat=C.feat||{};C.feats=C.feats||[];
  function reg(k,t){C.feat['roles_r110_'+k]=t||'ui';C.feats.push('r110:roles-'+k);}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function $(i){return document.getElementById(i);}
  function myTeam(){return C.me&&C.me.id?C.teamOf(C.me.id):null;}
  function tn(f,d,ty,v,w){try{if(typeof tone==='function')tone(f,d,ty,v,w);}catch(e){}}
  function isMuted(){try{return typeof muted==='function'&&muted();}catch(e){return false;}}
  var API=C.roles110=C.roles110||{};
  function tk(){var m=C.me;m.tk=m.tk||{};if(m.tk.r110a==null)m.tk.r110a=2;if(m.tk.r110b==null)m.tk.r110b=2;return m.tk;}
  function css(){if($('r110css'))return;var s=el('style',null,'@keyframes r110mag{0%{transform:translate(var(--x),var(--y)) rotate(0)}70%{transform:translate(0,0) rotate(200deg)}85%{transform:translate(0,0) rotate(190deg) scale(1.3)}100%{transform:translate(0,0) rotate(190deg) scale(0);opacity:0}}@keyframes r110pop{0%{opacity:0;transform:translate(-50%,-50%) scale(.3)}15%{opacity:1;transform:translate(-50%,-50%) scale(1)}85%{opacity:1}100%{opacity:0}}@keyframes r110red{0%,49%{box-shadow:inset 0 0 70px 20px rgba(255,20,20,.75),inset 0 0 0 0 rgba(30,60,255,0)}50%,100%{box-shadow:inset 0 0 0 0 rgba(255,20,20,0),inset 0 0 70px 20px rgba(40,80,255,.75)}}@keyframes r110fade{0%{opacity:0}10%{opacity:1}90%{opacity:1}100%{opacity:0}}',document.head);s.id='r110css';}
  function rm(e){if(e&&e.parentNode)e.parentNode.removeChild(e);}
  var ALL=['r110a','r110b','r110c'];
  function layer(id,z){var o=$(id);rm(o);o=el('div','position:fixed;inset:0;z-index:'+z+';pointer-events:none;overflow:hidden',null,document.body);o.id=id;return o;}
  var T={};function later(k,fn,ms){clearTimeout(T[k]);T[k]=setTimeout(fn,ms);}
  var cI=0,sI=0;

  /* ---- מתייוון 1: מגנט. אטבי נייר ומסמרים נמשכים מכל קצות המסך למגנט במרכז ונעלמים (7 שניות) ---- */
  function magnet(){css();var L=layer('r110a',66);
    var it=['📎','🔩','📌','🪙','🧷','🔧','📎','🔩','🧲'];
    for(var i=0;i<12;i++){var a=i/12*6.283,x=Math.round(Math.cos(a)*48),y=Math.round(Math.sin(a)*48);
      el('div','position:absolute;left:50%;top:50%;margin:-14px 0 0 -14px;font-size:28px;--x:'+x+'vw;--y:'+y+'vh;animation:r110mag '+(4.4+i%4*.5)+'s cubic-bezier(.5,0,.9,.6) '+(i*.18)+'s 1 both',it[i%it.length],L);}
    var m=el('div','position:absolute;left:50%;top:50%;font-size:84px;transform:translate(-50%,-50%);animation:r110pop 7s ease-in-out 1 both;filter:drop-shadow(0 0 14px #f33)','🧲',L);
    [110,140,170,200,240].forEach(function(f,i){tn(f,.5,'sawtooth',.004,i*.7);});
    later('r110a',function(){rm($('r110a'));},8000);}
  API.sendMagnet=function(){var t=myTeam();if(!t)return false;C.pub('ev/r110a',{t:t,ts:C.nowT()});return true;};
  C.evh.r110a=function(o){try{var t=myTeam();if(!t||o.t===t)return;magnet();C.toast('🧲 מגנט ענק מושך חפצים על המסך!');}catch(e){}};
  API.magnet=magnet;reg('tk_magnet');

  /* ---- מתייוון 2: ניידת מזויפת. מסגרת אדומה-כחולה מהבהבת וסירנה שקטה (6 שניות) ---- */
  function siren(){css();clearInterval(sI);var L=layer('r110b',67);
    el('div','position:absolute;inset:0;animation:r110red .7s steps(1) 0s 8 both',null,L);
    el('div','position:absolute;left:50%;top:14%;background:#10131f;color:#fff;border:3px solid #fff;border-radius:10px;padding:6px 16px;font:900 22px sans-serif;animation:r110pop 6s ease-in-out 1 both','🚨 הניידת בדרך! 🚨',L);
    var n=0;function beep(){tn(n%2?660:880,.3,'square',.004,0);n++;}beep();
    sI=setInterval(function(){if(n>=14){clearInterval(sI);sI=0;return;}beep();},350);
    later('r110b',function(){clearInterval(sI);sI=0;rm($('r110b'));},6400);}
  API.sendSiren=function(){var t=myTeam();if(!t)return false;C.pub('ev/r110b',{t:t,ts:C.nowT()});return true;};
  C.evh.r110b=function(o){try{var t=myTeam();if(!t||o.t===t)return;siren();C.toast('🚨 אורות משטרה מהבהבים אצלכם!');}catch(e){}};
  API.siren=siren;reg('tk_siren');

  /* ---- מארח: קריוקי חנוכה. שורת מילים בתחתית המסך שנדלקות אחת אחת עם צלילים (8 שניות) ---- */
  var KW=['סְבִיבוֹן','סוֹב','סוֹב','סוֹב','חֲנֻכָּה','הוּא','חַג','טוֹב'],KN=[392,392,440,494,523,494,440,392];
  function karaoke(){css();var L=layer('r110c',65);
    var b=el('div','position:absolute;left:6px;right:6px;bottom:90px;background:rgba(20,10,40,.82);border:2px solid #ffd24a;border-radius:14px;padding:10px 8px;text-align:center;direction:rtl;font:900 26px sans-serif;color:#9a8fb8;animation:r110fade 8s ease-in-out 1 both',null,L);
    el('div','font-size:14px;color:#ffd24a;margin-bottom:4px','🎤 קריוקי חנוכה',b);
    var row=el('div',null,null,b),sp=[];
    KW.forEach(function(w,i){var s=el('span','margin:0 4px;transition:color .15s,transform .15s;display:inline-block',w,row);sp.push(s);
      setTimeout(function(){try{s.style.color='#ffd24a';s.style.transform='scale(1.25)';tn(KN[i],.35,'triangle',.006,0);}catch(e){}},500+i*850);});
    later('r110c',function(){rm($('r110c'));},8600);}
  API.sendKaraoke=function(){C.pub('ev/r110c',{ts:C.nowT()});karaoke();C.showAnn('🎤 המארח פותח קריוקי חנוכה!');return true;};
  C.evh.r110c=function(){try{karaoke();C.feedLine({e:'🎤',n:'המארח',m:'קריוקי חנוכה לכולם',t:''});}catch(e){}};
  API.karaokeFx=karaoke;reg('host_karaoke');

  /* ---- סאונד: ארכיון: תקתוק שעון עתיק; בריכת הגן: קרקור צפרדעים. רק בחדר עצמו, שקט, פעם בכמה עשרות שניות ---- */
  API.tick=function(){for(var i=0;i<8;i++)tn(i%2?1300:1800,.03,'triangle',.0035,i*.5);return true;};
  API.frogs=function(){var k=2+(Math.random()*3|0);for(var i=0;i<k;i++){var w=i*.32+Math.random()*.08,f=210+Math.random()*60;tn(f,.07,'square',.0022,w);tn(f*1.3,.09,'square',.0022,w+.08);}tn(130,.5,'sine',.0008,0);return true;};
  var on=true;API.setAmbient=function(v){on=!!v;};
  setInterval(function(){try{if(!on||document.hidden||isMuted()||!C.me||!C.me.name)return;
    var r=String((window.curRoom&&window.curRoom.id)||'');
    if(r==='archive'&&Math.random()<.4)API.tick();
    else if(r==='g_pond'&&Math.random()<.4)API.frogs();}catch(e){}},19000);
  reg('snd_clocktick','snd');reg('snd_frogs','snd');

  /* ---- ביצועים: הסתרת רשתות זעירות רחוקות ----
     cullTick של index.html מסתיר רק ילדים ישירים של הסצנה במרחק מעל 16. רשתות קטנות (רדיוס עולמי מתחת ל-0.35 מ') בתוך קבוצות גדולות נשארו
     נשלחות ל-GPU בכל פריים גם כשהן במרחק עשרות מטרים (או בקומה אחרת). כאן: מעל 11 מטר (גובה משוקלל כמו ב-cullTick) הן מקבלות visible=false,
     וחוזרות כשמתקרבים. הסריקה סבבית (250 לפריים), בלי הקצאות; המצלמה נתפסת דרך scene.onBeforeRender. חלופה בטוחה: CASTLE.roles110.cullOn(false). */
  var sc=C.scene,cam=null,list=[],cur=0,pOn=true,nHid=0,bst=null,bnew=null,lastB=0,RR=11,MAXR=.35,SL=250;
  var prevB=sc.onBeforeRender;
  sc.onBeforeRender=function(r,s,c){cam=c;if(prevB)return prevB.apply(this,arguments);};
  function ok(o){return o.isMesh&&!o.isInstancedMesh&&!o.isSkinnedMesh&&o.parent!==sc&&o.layers.mask===1&&o.visible&&!(o.userData&&o.userData.noCull)&&o.geometry&&!(o.material&&o.material.isShaderMaterial);}
  function stepBuild(now,all){
    if(!bst){if(list.length&&now-lastB<10000)return;bst=[sc];bnew=[];lastB=now;}
    var n=0,o,i,ch,c;
    while(bst.length&&(all||n<2500)){o=bst.pop();ch=o.children;for(i=0;i<ch.length;i++){c=ch[i];if(c.userData&&c.userData.noCull)continue;bst.push(c);n++;
      if(c.__s110===undefined&&ok(c)){var g=c.geometry;if(!g.boundingSphere)g.computeBoundingSphere();var bs=g.boundingSphere;
        if(bs){var r=bs.radius*c.matrixWorld.getMaxScaleOnAxis();if(r<MAXR){c.__s110=0;c.__r110=r;}else c.__s110=2;}else c.__s110=2;}
      if(c.__s110===0||c.__s110===1)bnew.push(c);}}
    if(!bst.length){list=bnew;bst=null;bnew=null;if(cur>=list.length)cur=0;}}
  function step(now,all){
    stepBuild(now,all);if(!cam||!list.length)return;
    var cp=cam.position,cx=cp.x,cy=cp.y,cz=cp.z,N=list.length,k=all?N:Math.min(N,SL),i,o,e,dx,dy,dz,d;
    for(i=0;i<k;i++){if(cur>=N)cur=0;o=list[cur++];
      if(o.__s110===2)continue;
      e=o.matrixWorld.elements;dx=e[12]-cx;dy=e[13]-cy;dz=e[14]-cz;d=Math.sqrt(dx*dx+dy*dy*2.2+dz*dz)-o.__r110;
      if(o.__s110===0){if(d>RR&&o.visible){o.visible=false;o.__s110=1;nHid++;}}
      else if(o.__s110===1){if(o.visible){o.__s110=2;nHid--;}else if(d<RR-1){o.visible=true;o.__s110=0;nHid--;}}}
  }
  C.winAnim.push(function(){if(pOn&&!document.hidden){try{step(performance.now(),false);}catch(e){}}});
  function restoreAll(){for(var i=0;i<list.length;i++){var o=list[i];if(o.__s110===1){o.visible=true;o.__s110=0;}}nHid=0;}
  API.cullOn=function(v){v=!!v;if(v===pOn)return pOn;pOn=v;if(!v)restoreAll();return pOn;};
  API.perfState=function(){return {on:pOn,hidden:nHid,tracked:list.length};};
  /* לבדיקות: מעבר מלא (בונה רשימה ומחיל הסתרה על כולם בבת אחת) */
  API.sweep=function(){bst=null;lastB=0;var s=cur;step(performance.now(),true);step(performance.now(),true);return API.perfState();};
  reg('perf_tinycull','perf');

  /* ---- חזרה מלשונית ברקע: מנקים שכבות וטיימרים שנתקעו ---- */
  API.clearFx=function(){var n=0;ALL.forEach(function(id){var o=$(id);if(o){rm(o);n++;}clearTimeout(T[id]);});clearInterval(sI);sI=0;return n;};
  API.layers=function(){return ALL.filter(function(id){return !!$(id);}).length;};
  document.addEventListener('visibilitychange',function(){try{if(!document.hidden)API.clearFx();}catch(e){}});

  /* ---- ממשק ---- */
  function renderTk(){try{var card=document.querySelector('#tkm .card');if(!card)return;var box=$('tkRoles110');
    if(!box){box=el('div','margin-top:6px',null,card);box.id='tkRoles110';}
    box.textContent='';var c=tk();var msg=$('tkMsg')||el('div');
    var d=el('button','','🧲 מגנט ('+c.r110a+')',box);d.className='sm';d.style.cssText='display:block;margin:6px 0';d.disabled=c.r110a<=0;
    d.addEventListener('click',function(){if(C.tkCool())return;c.r110a--;C.saveMe();API.sendMagnet();msg.textContent='🧲 המגנט נשלח לקבוצה השנייה.';renderTk();});
    var g=el('button','','🚨 ניידת מזויפת ('+c.r110b+')',box);g.className='sm';g.style.cssText='display:block;margin:6px 0';g.disabled=c.r110b<=0;
    g.addEventListener('click',function(){if(C.tkCool())return;c.r110b--;C.saveMe();API.sendSiren();msg.textContent='🚨 הניידת נשלחה לקבוצה השנייה.';renderTk();});
  }catch(e){console.error('r110 renderTk',e);}}
  var last=0;
  function hcool(msg){if(Date.now()-last<8000){msg.textContent='חכו '+Math.ceil((8000-(Date.now()-last))/1000)+' שניות.';return true;}last=Date.now();return false;}
  function renderHost(){try{var card=document.querySelector('#host .card');if(!card||$('hostRoles110'))return;
    var box=el('div','margin-top:8px;border-top:1px solid #8a7a5a;padding-top:6px',null,card);box.id='hostRoles110';
    var msg=el('div','min-height:18px;font-size:13px');
    var b=el('button','','🎤 קריוקי חנוכה',box);b.className='sm';b.style.cssText='display:block;margin:6px 0';
    b.addEventListener('click',function(){if(hcool(msg))return;API.sendKaraoke();msg.textContent='🎤 המיקרופון פתוח ✓';});
    box.appendChild(msg);
  }catch(e){console.error('r110 renderHost',e);}}
  var tkb=$('tkb'),bh=$('bHost');
  if(tkb)tkb.addEventListener('click',function(){if(C.iAmTraitor())setTimeout(renderTk,0);});
  if(bh)bh.addEventListener('click',function(){if(C.isHost())setTimeout(renderHost,0);});
}catch(e){console.error('r110_roles',e);}});
