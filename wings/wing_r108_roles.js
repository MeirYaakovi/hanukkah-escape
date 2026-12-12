/* wing_r108_roles: מתייוון: היפוך מסך (r108a) + נחיל יתושים (r108b). מארח: זיקוקי חנוכה (r108c).
   סאונד: צרצרי לילה בגן, רוח בארובה בהיכל/מגדל/חדרי יציאה. ביצועים: הסתרת חפצים מחוץ לחדר הנוכחי (API.bench מודד). */
addWing('r108_roles',function(C){try{
  C.feat=C.feat||{};C.feats=C.feats||[];
  function reg(k,t){C.feat['roles_r108_'+k]=t||'ui';C.feats.push('r108:roles-'+k);}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function $(i){return document.getElementById(i);}
  function rm(e){if(e&&e.parentNode)e.parentNode.removeChild(e);}
  function myTeam(){return C.me&&C.me.id?C.teamOf(C.me.id):null;}
  function tn(f,d,ty,v,w){try{if(typeof tone==='function')tone(f,d,ty,v,w);}catch(e){}}
  function isMuted(){try{return typeof muted==='function'&&muted();}catch(e){return false;}}
  var API=C.roles108=C.roles108||{};
  function tk(){var m=C.me;m.tk=m.tk||{};if(m.tk.r108a==null)m.tk.r108a=2;if(m.tk.r108b==null)m.tk.r108b=2;return m.tk;}
  var st=null;function css(){if(st&&st.parentNode)return;st=el('style',null,'@keyframes r108gn{0%{transform:translate(var(--x0),var(--y0)) rotate(0)}25%{transform:translate(var(--x1),var(--y1)) rotate(40deg)}50%{transform:translate(var(--x2),var(--y2)) rotate(-30deg)}75%{transform:translate(var(--x3),var(--y3)) rotate(25deg)}100%{transform:translate(var(--x4),var(--y4)) rotate(0)}}@keyframes r108bu{0%{transform:translate(0,0) scale(.2);opacity:1}70%{opacity:1}100%{transform:translate(var(--dx),var(--dy)) scale(1);opacity:0}}@keyframes r108rk{0%{transform:translateY(0);opacity:1}100%{transform:translateY(var(--h));opacity:.9}}@keyframes r108tx{0%{opacity:0;transform:scale(.6)}20%{opacity:1;transform:scale(1)}80%{opacity:1}100%{opacity:0}}',document.head);}

  /* ---- מתייוון A: היפוך מסך (הקנבס מסתובב 180 מעלות ל-5 שניות) ---- */
  var fT=0,fCv=null,fOld='',fTr='';
  function flipUndo(){clearTimeout(fT);if(fCv){fCv.style.transition=fTr;fCv.style.transform=fOld;fCv=null;}}
  function flip(){css();var cv=((typeof renderer!=='undefined')&&renderer.domElement)||document.querySelector('canvas');if(!cv)return false;
    if(!fCv){fCv=cv;fOld=cv.style.transform;fTr=cv.style.transition;}
    clearTimeout(fT);cv.style.transition='transform .6s ease-in-out';cv.style.transform='rotate(180deg)';
    [392,330,262,196].forEach(function(f,i){tn(f,.18,'sawtooth',.004,i*.14);});
    fT=setTimeout(flipUndo,5600);return true;}
  API.sendA=function(){var t=myTeam();if(!t)return false;C.pub('ev/r108a',{t:t,ts:C.nowT()});return true;};
  C.evh.r108a=function(o){try{var t=myTeam();if(!t||o.t===t)return;flip();C.toast('🙃 העולם התהפך!');}catch(e){}};
  API.a=flip;API.aUndo=flipUndo;reg('tk_flip');

  /* ---- מתייוון B: נחיל יתושים מזמזמים על המסך (8 שניות) ---- */
  var bEl=null,bT=0;
  function gnats(){css();rm(bEl);clearTimeout(bT);
    bEl=el('div','position:fixed;inset:0;z-index:62;pointer-events:none;overflow:hidden',null,document.body);
    for(var i=0;i<14;i++){var P=[];for(var k=0;k<5;k++)P.push(((i*37+k*53)%100)+'vw,'+((i*29+k*41+17)%100)+'vh');
      var s='position:absolute;left:0;top:0;font-size:'+(4+(i%3)*1.5)+'vmin;filter:drop-shadow(0 2px 2px #000);animation:r108gn '+(2.2+(i%4)*.5).toFixed(1)+'s linear '+(i*.1).toFixed(1)+'s 3 both;';
      for(var j=0;j<5;j++){var xy=P[j].split(',');s+='--x'+j+':'+xy[0]+';--y'+j+':'+xy[1]+';';}
      el('div',s,'🦟',bEl);}
    el('div','position:absolute;top:44%;left:0;right:0;text-align:center;direction:rtl;font:900 6vmin sans-serif;color:#fff;text-shadow:0 2px 6px #000;animation:r108tx 3s ease-out 1 both','זזזזז... יתושים!',bEl);
    for(var q=0;q<12;q++)tn(1500+(q%3)*90,.08,'sine',.0015,q*.22);
    bT=setTimeout(function(){rm(bEl);bEl=null;},8200);}
  API.sendB=function(){var t=myTeam();if(!t)return false;C.pub('ev/r108b',{t:t,ts:C.nowT()});return true;};
  C.evh.r108b=function(o){try{var t=myTeam();if(!t||o.t===t)return;gnats();C.toast('🦟 נחיל יתושים תקף אתכם!');}catch(e){}};
  API.b=gnats;reg('tk_gnats');

  /* ---- מארח: זיקוקי חנוכה לכולם (7 שניות, 5 התפרצויות) ---- */
  var cEl=null,cT=0,COL=['#ffd34d','#4da6ff','#ffffff','#ff7ac8','#7dffb0'];
  function fireworks(){css();rm(cEl);clearTimeout(cT);
    cEl=el('div','position:fixed;inset:0;z-index:62;pointer-events:none;overflow:hidden',null,document.body);
    for(var b=0;b<5;b++){var cx=15+((b*41)%70),cy=18+((b*23)%32),dl=(b*.9).toFixed(1);
      var g=el('div','position:absolute;left:'+cx+'%;top:'+cy+'%',null,cEl);
      for(var p=0;p<12;p++){var a=p/12*Math.PI*2,r=9+(p%2)*4;
        el('div','position:absolute;width:1.4vmin;height:1.4vmin;border-radius:50%;background:'+COL[b%5]+';box-shadow:0 0 8px '+COL[b%5]+';opacity:0;--dx:'+(Math.cos(a)*r).toFixed(1)+'vmin;--dy:'+(Math.sin(a)*r).toFixed(1)+'vmin;animation:r108bu 1.4s ease-out '+dl+'s 1 both',null,g);}
      tn(180+b*30,.12,'sawtooth',.006,b*.9);tn(900+b*120,.25,'triangle',.004,b*.9+.25);}
    el('div','position:absolute;top:50%;left:0;right:0;text-align:center;direction:rtl;font:900 8vmin serif;color:#ffe08a;text-shadow:0 0 18px #f5a623,0 3px 4px #000;animation:r108tx 6s ease-out .5s 1 both','🎆 חנוכה שמח! 🎆',cEl);
    cT=setTimeout(function(){rm(cEl);cEl=null;},7400);}
  API.hostC=function(){C.pub('ev/r108c',{ts:C.nowT()});fireworks();C.showAnn('🎆 המארח משגר זיקוקי חנוכה!');return true;};
  C.evh.r108c=function(){try{fireworks();C.feedLine({e:'🎆',n:'המארח',m:'זיקוקי חנוכה מעל הטירה',t:''});}catch(e){}};
  API.cFx=fireworks;reg('host_fireworks');

  /* ---- סאונד: צרצרי לילה בגן; רוח בארובה בהיכל, מגדל וחדרי יציאה ---- */
  API.crickets=function(){for(var i=0;i<7;i++){var w=i*.16+(i>3?.35:0);tn(4300,.05,'sine',.0014,w);tn(4350,.04,'sine',.001,w+.07);}return true;};
  API.wind=function(){[[150,0],[190,.5],[230,1],[200,1.6],[160,2.2]].forEach(function(p){tn(p[0],.9,'sine',.0022,p[1]);tn(p[0]*1.5,.7,'triangle',.0008,p[1]+.1);});return true;};
  var on=true;API.setAmbient=function(v){on=!!v;};
  setInterval(function(){try{if(!on||document.hidden||isMuted()||!C.me||!C.me.name)return;
    var r=String((window.curRoom&&window.curRoom.id)||'');
    if(/^g_/.test(r)&&Math.random()<.4)API.crickets();
    else if(/^(hall|tower|exit_r|exit_b)$/.test(r)&&Math.random()<.25)API.wind();}catch(e){}},19000);
  reg('snd_crickets','snd');reg('snd_wind','snd');

  /* ---- ביצועים: הסתרת חפצים מחוץ לחדר הנוכחי. ה-cullTick של הבסיס מסתיר רק מעבר ל-16 מ' במרחק כדורי, ולכן חפצים בחדרים
     סמוכים (מאחורי קירות) ובקומה שמעל/מתחת עדיין עולים קריאת ציור כל אחד. כאן: ילד-סצנה קטן-בינוני (רדיוס עד 1.5 מ', מכדור ה-_cr של הבסיס)
     שמרכזו (רק בחדרים פנימיים, לא בגן/יציאה/בריכה) רחוק יותר מ-5 מ' מגבולות החדר הנוכחי (או יותר מ-4.2 מ' מעל או מתחת לרצפתו) מוסתר, ומוחזר ב-3.5 מ'. פתחים: חפצים עד 5 מ' בתוך החדר
     השכן נשארים גלויים. דגל משלנו (_r108h) כדי לא להתנגש בדגל _culled של הבסיס; חפצים נעים/לחיצים/שקופים לא נוגעים. בדיקה כל 0.5 שנייה
     ומיידית בהחלפת חדר. API.bench מודד קריאות ציור וזמן רינדור עם/בלי. ---- */
  var RMAX=1.5,MH=5,MS=3.5,rd0=null,cam0=null,sL=[],sN=-1,pOn=false,sT=0,hidN=0,lastR=null;
  var sw=new C.THREE.Mesh(new C.THREE.PlaneGeometry(.001,.001),new C.THREE.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));
  sw.frustumCulled=false;sw.userData.noCull=true;C.scene.add(sw);
  sw.onBeforeRender=function(rd,sc,cam){rd0=rd;cam0=cam;};
  function rebuild(){sL=[];sN=C.scene.children.length;
    C.scene.children.forEach(function(o){try{if(o===sw||o.isLight||o.isCamera)return;var u=o.userData||{},c=u._cr;
      if(!c||u.noCull||u.moving||u.item!=null||u.di!=null||u.hit)return;
      if(!(c.r<RMAX))return;var m=o.material;if(m&&!Array.isArray(m)&&(m.visible===false||m.opacity===0))return;
      sL.push(o);}catch(e){}});}
  function outside(c,b,y,m,v){var r=c.r;return c.x<b[0]-m-r||c.x>b[1]+m+r||c.z<b[2]-m-r||c.z>b[3]+m+r||c.y>y+v+r||c.y<y-v-r;}
  function sTick(){var R=window.curRoom;if(!R||!R.b){return;}if(sN!==C.scene.children.length)rebuild();lastR=R.id;
    if(/^(g_|exit_|pool_)/.test(String(R.id))){if(hidN)unhideAll();return;}
    var b=R.b,y=R.y||0,n=0,r,c,u,o,i;
    for(i=0;i<sL.length;i++){o=sL[i];u=o.userData;c=u._cr;
      if(u._r108h){if(!outside(c,b,y,MS,3.2)){u._r108h=false;if(!u._culled)o.visible=true;}else n++;}
      else if(o.visible&&outside(c,b,y,MH,4.2)){u._r108h=true;o.visible=false;n++;}}
    hidN=n;}
  function unhideAll(){sL.forEach(function(o){var u=o.userData;if(u._r108h){u._r108h=false;if(!u._culled)o.visible=true;}});hidN=0;}
  function setPerf(v){v=!!v;if(v===pOn)return pOn;pOn=v;if(!v)unhideAll();else sT=0;return pOn;}
  if(C.winAnim){C.winAnim.push(function(t){if(!pOn||document.hidden)return;var R=window.curRoom;if(R&&R.id===lastR&&t-sT<.5)return;sT=t;try{sTick();}catch(e){}});}
  API.perfOn=setPerf;API.perfState=function(){return {on:pOn,candidates:sL.length,hidden:hidN,top:C.scene.children.length,room:lastR};};
  API.bench=function(N){/* מקבל גם חדר חיצוני: אז after==before */N=N||15;if(!rd0||!cam0)return null;var save=pOn,res={};
    function run(){for(var w=0;w<3;w++)rd0.render(C.scene,cam0);var t0=performance.now(),c=0;for(var k=0;k<N;k++){rd0.render(C.scene,cam0);c=rd0.info.render.calls;}return {ms:Math.round((performance.now()-t0)/N*100)/100,calls:c,tris:rd0.info.render.triangles};}
    setPerf(false);sN=-1;var a=run();setPerf(true);sTick();var b=run();
    res.candidates=sL.length;res.hidden=hidN;res.before_calls=a.calls;res.after_calls=b.calls;res.calls_gain_pct=Math.round((1-b.calls/a.calls)*1000)/10;
    res.before_tris=a.tris;res.after_tris=b.tris;res.before_ms=a.ms;res.after_ms=b.ms;setPerf(save);if(save)sTick();return res;};
  setPerf(true);reg('perf_room_cull','perf');

  /* ---- ממשק ---- */
  function renderTk(){try{var card=document.querySelector('#tkm .card');if(!card)return;var box=$('tkRoles108');
    if(!box){box=el('div','margin-top:6px',null,card);box.id='tkRoles108';}
    box.textContent='';var c=tk();var msg=$('tkMsg')||el('div');
    var d=el('button','','🙃 היפוך מסך ('+c.r108a+')',box);d.className='sm';d.style.cssText='display:block;margin:6px 0';d.disabled=c.r108a<=0;
    d.addEventListener('click',function(){if(C.tkCool())return;c.r108a--;C.saveMe();API.sendA();msg.textContent='🙃 המסך של הקבוצה השנייה מתהפך.';renderTk();});
    var g=el('button','','🦟 נחיל יתושים ('+c.r108b+')',box);g.className='sm';g.style.cssText='display:block;margin:6px 0';g.disabled=c.r108b<=0;
    g.addEventListener('click',function(){if(C.tkCool())return;c.r108b--;C.saveMe();API.sendB();msg.textContent='🦟 היתושים נשלחו לקבוצה השנייה.';renderTk();});
  }catch(e){console.error('r108 renderTk',e);}}
  var last=0;
  function hcool(msg){if(Date.now()-last<8000){msg.textContent='חכו '+Math.ceil((8000-(Date.now()-last))/1000)+' שניות.';return true;}last=Date.now();return false;}
  function renderHost(){try{var card=document.querySelector('#host .card');if(!card||$('hostRoles108'))return;
    var box=el('div','margin-top:8px;border-top:1px solid #8a7a5a;padding-top:6px',null,card);box.id='hostRoles108';
    var msg=el('div','min-height:18px;font-size:13px');
    var b=el('button','','🎆 זיקוקי חנוכה',box);b.className='sm';b.style.cssText='display:block;margin:6px 0';
    b.addEventListener('click',function(){if(hcool(msg))return;API.hostC();msg.textContent='🎆 הזיקוקים בדרך ✓';});
    box.appendChild(msg);
  }catch(e){console.error('r108 renderHost',e);}}
  var tkb=$('tkb'),bh=$('bHost');
  if(tkb)tkb.addEventListener('click',function(){if(C.iAmTraitor())setTimeout(renderTk,0);});
  if(bh)bh.addEventListener('click',function(){if(C.isHost())setTimeout(renderHost,0);});
}catch(e){console.error('r108_roles',e);}});
