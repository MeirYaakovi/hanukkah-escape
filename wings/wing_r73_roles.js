/* wing_r73_roles: מתייוון: תוכי מפריע (בועת "רמז" מזויף) + חומת לבנים (עולה מתחתית המסך). מארח: פעמוני חג.
   סאונד: שרשראות רחוקות (מרתף), זמזום דבורה (גן וחצר). ביצועים: בדיקת "לא השתנה" ב-Object3D.updateMatrix: אובייקט שלא זז
   (מיקום/סיבוב/קנה מידה/הורה זהים) לא מחשב מחדש מטריצה מקומית ועולמית בכל פריים (scene.updateMatrixWorld הוא עלות קבועה לכל אובייקט בסצנה). */
addWing('r73_roles',function(C){try{
  C.feat=C.feat||{};C.feats=C.feats||[];
  function reg(k,t){C.feat['roles_r73_'+k]=t||'ui';C.feats.push('r73:roles-'+k);}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function $(i){return document.getElementById(i);}
  function myTeam(){return C.me&&C.me.id?C.teamOf(C.me.id):null;}
  function tn(f,d,ty,v,w){try{if(typeof tone==='function')tone(f,d,ty,v,w);}catch(e){}}
  function isMuted(){try{return typeof muted==='function'&&muted();}catch(e){return false;}}
  var API=C.roles73=C.roles73||{};
  function tk(){var m=C.me;m.tk=m.tk||{};if(m.tk.r73parrot==null)m.tk.r73parrot=2;if(m.tk.r73brick==null)m.tk.r73brick=2;return m.tk;}
  var st=null;function css(){if(st&&st.parentNode)return;st=el('style',null,'@keyframes r73fly{0%{transform:translateX(-40vw)}100%{transform:translateX(135vw)}}@keyframes r73bob{0%,100%{transform:translateY(0) rotate(-4deg)}50%{transform:translateY(-16px) rotate(5deg)}}@keyframes r73up{0%{transform:translateY(105%)}18%{transform:translateY(0)}84%{transform:translateY(0);opacity:1}100%{transform:translateY(0);opacity:0}}@keyframes r73bell{0%,100%{transform:rotate(-16deg)}50%{transform:rotate(16deg)}}@keyframes r73drop{0%{transform:translateY(-120%)}14%{transform:translateY(0)}86%{transform:translateY(0);opacity:1}100%{transform:translateY(-30%);opacity:0}}',document.head);}
  function rm(e){if(e&&e.parentNode)e.parentNode.removeChild(e);}

  /* ---- מתייוון 1: תוכי מפריע, חוצה את המסך עם בועת רמז מזויף (7 שניות) ---- */
  var HINTS=['הנר הימני! לא, השמאלי!','הקוד הוא 1-2-3-4!','כולם מחפשים במקום הלא נכון!','תלחצו על הדלת האדומה!','אני ראיתי את המפתח בכספת!','תחזרו למרתף, שם התשובה!'];
  var pEl=null,pT=0;
  function parrot(){css();rm(pEl);clearTimeout(pT);
    pEl=el('div','position:fixed;inset:0;z-index:64;pointer-events:none;overflow:hidden',null,document.body);
    var o=el('div','position:absolute;top:24%;left:0;animation:r73fly 6.4s linear 1 both',null,pEl);
    var b=el('div','background:#fffbe6;color:#222;border:2px solid #444;border-radius:14px;padding:6px 10px;font:700 14px sans-serif;white-space:nowrap;direction:rtl;margin-bottom:2px',HINTS[Math.floor(Math.random()*HINTS.length)],o);
    el('div','font-size:54px;animation:r73bob .5s ease-in-out infinite;filter:drop-shadow(0 4px 3px rgba(0,0,0,.5))','🦜',o);
    [880,1175,988,1319].forEach(function(f,i){tn(f,.09,'square',.006,i*.12);});
    pT=setTimeout(function(){rm(pEl);pEl=null;},6900);}
  API.sendParrot=function(){var t=myTeam();if(!t)return false;C.pub('ev/r73parrot',{t:t,ts:C.nowT()});return true;};
  C.evh.r73parrot=function(o){try{var t=myTeam();if(!t||o.t===t)return;parrot();C.toast('🦜 תוכי מסתובב ומפיץ שמועות!');}catch(e){}};
  API.parrot=parrot;reg('tk_parrot');

  /* ---- מתייוון 2: חומת לבנים עולה מתחתית המסך ומכסה כ-40% ממנו (6.5 שניות) ---- */
  var wEl=null,wT=0;
  function bricks(){css();rm(wEl);clearTimeout(wT);
    wEl=el('div','position:fixed;left:0;right:0;bottom:0;height:40vh;z-index:61;pointer-events:none;overflow:hidden',null,document.body);
    for(var i=0;i<6;i++){el('div','position:absolute;left:0;right:0;bottom:'+(i*16.66)+'%;height:16.7%;background:repeating-linear-gradient(90deg,#8a3b2a 0,#a64a35 46px,#3a2a22 46px,#3a2a22 49px);border-top:3px solid #3a2a22;box-shadow:inset 0 -5px 8px rgba(0,0,0,.35);background-position:'+(i%2?'23px':'0')+' 0;animation:r73up 6.5s ease-out '+(i*.18)+'s 1 both',null,wEl);
      tn(110-i*6,.12,'square',.012,i*.18);}
    wT=setTimeout(function(){rm(wEl);wEl=null;},7600);}
  API.sendBricks=function(){var t=myTeam();if(!t)return false;C.pub('ev/r73brick',{t:t,ts:C.nowT()});return true;};
  C.evh.r73brick=function(o){try{var t=myTeam();if(!t||o.t===t)return;bricks();C.toast('🧱 חומה נבנית לכם על המסך!');}catch(e){}};
  API.bricks=bricks;reg('tk_brick');

  /* ---- מארח: פעמוני חג, שלושה פעמונים מתנדנדים מלמעלה אצל כולם + צלצול (7 שניות) ---- */
  var bEl=null,bT=0;
  function bells(){css();rm(bEl);clearTimeout(bT);
    bEl=el('div','position:fixed;left:0;right:0;top:0;height:30vh;z-index:62;pointer-events:none;overflow:hidden;display:flex;justify-content:space-around;align-items:flex-start;animation:r73drop 7s ease-out 1 both',null,document.body);
    [['🔔',64],['🔔',84],['🔔',64]].forEach(function(b,i){el('div','font-size:'+b[1]+'px;transform-origin:50% 0;filter:drop-shadow(0 4px 3px rgba(0,0,0,.5));animation:r73bell '+(1.1+i*.2)+'s ease-in-out infinite',b[0],bEl);});
    [784,988,1175,988,1319,1175,1568].forEach(function(f,i){tn(f,.7,'sine',.012,.5+i*.5);tn(f*2,.3,'triangle',.003,.5+i*.5);});
    bT=setTimeout(function(){rm(bEl);bEl=null;},7600);}
  API.sendBells=function(){C.pub('ev/r73bells',{ts:C.nowT()});bells();C.showAnn('🔔 המארח מצלצל בפעמוני החג!');return true;};
  C.evh.r73bells=function(){try{bells();C.feedLine({e:'🔔',n:'המארח',m:'פעמוני חג מצלצלים בטירה',t:''});}catch(e){}};
  API.bellsFx=bells;reg('host_bells');

  /* ---- סאונד 1: שרשראות רחוקות במרתף (נקישות מתכת נחלשות) ---- */
  API.chains=function(){[0,.11,.19,.34,.41,.62].forEach(function(d,i){tn(2100+(i*397%900),.07,'triangle',.005/(1+i*.3),d);tn(1300+(i*211%500),.12,'square',.0015,d);});tn(90,.5,'sine',.006,.05);return true;};
  /* ---- סאונד 2: זמזום דבורה חולפת בגן ---- */
  API.bee=function(){for(var i=0;i<14;i++){tn(210+Math.sin(i*.7)*45+(i<7?i*6:(14-i)*6),.1,'sawtooth',.0035*Math.sin(Math.PI*(i+1)/15)+.0005,i*.08);}return true;};
  var on=true;API.setAmbient=function(v){on=!!v;};
  setInterval(function(){try{if(!on||document.hidden||isMuted()||!C.me||!C.me.name)return;
    var r=String((window.curRoom&&window.curRoom.id)||'');
    if(/^b_/.test(r)&&Math.random()<.18)API.chains();
    else if(/^g_/.test(r)&&Math.random()<.25)API.bee();}catch(e){}},29000);
  reg('snd_chains','snd');reg('snd_bee','snd');

  /* ---- ביצועים: דילוג על חישוב מטריצות לאובייקטים שלא זזו ----
     three מחשב בכל פריים compose + הכפלת מטריצת עולם לכל אובייקט בסצנה (אלפים, רובם סטטיים). שומרים לכל אובייקט
     את המיקום/הסיבוב/הקנה והורה; אם זהים לפריים הקודם מדלגים (ואז matrixWorldNeedsUpdate נשאר false והילדים מקבלים force רק אם ההורה זז). */
  var O3=C.THREE&&C.THREE.Object3D&&C.THREE.Object3D.prototype,orig=O3&&O3.updateMatrix,pOn=false,hit=0,miss=0;
  function fast(){var p=this.position,q=this.quaternion,s=this.scale,c=this.__r73;
    if(c&&c[0]===p.x&&c[1]===p.y&&c[2]===p.z&&c[3]===q._x&&c[4]===q._y&&c[5]===q._z&&c[6]===q._w&&c[7]===s.x&&c[8]===s.y&&c[9]===s.z&&c[10]===this.parent){hit++;return;}
    miss++;this.matrix.compose(p,q,s);this.matrixWorldNeedsUpdate=true;
    if(!c)c=this.__r73=new Array(11);
    c[0]=p.x;c[1]=p.y;c[2]=p.z;c[3]=q._x;c[4]=q._y;c[5]=q._z;c[6]=q._w;c[7]=s.x;c[8]=s.y;c[9]=s.z;c[10]=this.parent;}
  function setMat(v){if(!O3||!orig)return false;v=!!v;if(v===pOn)return pOn;pOn=v;O3.updateMatrix=v?fast:orig;return pOn;}
  API.matrixOn=setMat;API.matrixState=function(){return {on:pOn,hit:hit,miss:miss};};
  /* מדידה: N קריאות scene.updateMatrixWorld() לסצנה הנוכחית, בלי ועם הדילוג, ובדיקה שמטריצות העולם זהות */
  API.bench=function(N){N=N||60;var sc=C.scene,save=pOn,res={};
    function snap(){var a=[];sc.traverse(function(o){a.push(o.matrixWorld.elements.slice());});return a;}
    function run(){var t0=performance.now();for(var k=0;k<N;k++)sc.updateMatrixWorld();return performance.now()-t0;}
    setMat(false);run();res.before_ms=Math.round(run()*100)/100;var A=snap();
    setMat(true);run();res.after_ms=Math.round(run()*100)/100;var B=snap();
    var same=A.length===B.length;for(var i=0;same&&i<A.length;i++)for(var j=0;j<16;j++)if(Math.abs(A[i][j]-B[i][j])>1e-9){same=false;break;}
    res.same=same;res.objects=A.length;setMat(save);return res;};
  /* r73: ההפעלה האוטומטית כבויה כי r68 כבר מקפיאה אובייקטים סטטיים; setMat זמין ידנית דרך roles73.matrixOn */
  reg('perf_matrix_skip_static','perf');

  /* ---- ממשק ---- */
  function renderTk(){try{var card=document.querySelector('#tkm .card');if(!card)return;var box=$('tkRoles73');
    if(!box){box=el('div','margin-top:6px',null,card);box.id='tkRoles73';}
    box.textContent='';var c=tk();var msg=$('tkMsg')||el('div');
    var d=el('button','','🦜 תוכי מפריע ('+c.r73parrot+')',box);d.className='sm';d.style.cssText='display:block;margin:6px 0';d.disabled=c.r73parrot<=0;
    d.addEventListener('click',function(){if(C.tkCool())return;c.r73parrot--;C.saveMe();API.sendParrot();msg.textContent='🦜 התוכי נשלח לקבוצה השנייה.';renderTk();});
    var g=el('button','','🧱 חומת לבנים ('+c.r73brick+')',box);g.className='sm';g.style.cssText='display:block;margin:6px 0';g.disabled=c.r73brick<=0;
    g.addEventListener('click',function(){if(C.tkCool())return;c.r73brick--;C.saveMe();API.sendBricks();msg.textContent='🧱 החומה נשלחה לקבוצה השנייה.';renderTk();});
  }catch(e){console.error('r73 renderTk',e);}}
  var last=0;
  function hcool(msg){if(Date.now()-last<8000){msg.textContent='חכו '+Math.ceil((8000-(Date.now()-last))/1000)+' שניות.';return true;}last=Date.now();return false;}
  function renderHost(){try{var card=document.querySelector('#host .card');if(!card||$('hostRoles73'))return;
    var box=el('div','margin-top:8px;border-top:1px solid #8a7a5a;padding-top:6px',null,card);box.id='hostRoles73';
    var msg=el('div','min-height:18px;font-size:13px');
    var b=el('button','','🔔 פעמוני חג',box);b.className='sm';b.style.cssText='display:block;margin:6px 0';
    b.addEventListener('click',function(){if(hcool(msg))return;API.sendBells();msg.textContent='🔔 הפעמונים מצלצלים ✓';});
    box.appendChild(msg);
  }catch(e){console.error('r73 renderHost',e);}}
  var tkb=$('tkb'),bh=$('bHost');
  if(tkb)tkb.addEventListener('click',function(){if(C.iAmTraitor())setTimeout(renderTk,0);});
  if(bh)bh.addEventListener('click',function(){if(C.isHost())setTimeout(renderHost,0);});
}catch(e){console.error('r73_roles',e);}});
