/* wing_r51_ground (ריצה 51): קומת הקרקע. 2 משחקי חדר (studio "מיקסר הקולות", exit_b "פענוח המפסק"; מתחלפים 50/50 עם הקיים, CASTLE.r51force כופה) + 4 חפצים h51_. בלי אורות חדשים, גאומטריות משותפות, אנימציות רק בחדר הנוכחי. */
addWing('r51_ground',function(C){
var T=C.THREE,scene=C.scene,PI=Math.PI,MC={},A=[];
function F(id){(C.feats=C.feats||[]).push('r51:ground:'+id);C.feat=C.feat||{};}
function ERR(n,e){console.error('r51_ground '+n+': '+(e&&e.stack?e.stack:e));}
function M(h,r,m){var k=h+'_'+r+'_'+m;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0}));}
var UB=new T.BoxGeometry(1,1,1),US=new T.SphereGeometry(1,10,8),UC=new T.CylinderGeometry(1,1,1,12);
function bx(g,w,h,d,m,x,y,z){var o=new T.Mesh(UB,m);o.scale.set(w,h,d);o.position.set(x,y,z);g.add(o);return o;}
function sp(g,rx,ry,rz,m,x,y,z){var o=new T.Mesh(US,m);o.scale.set(rx,ry,rz);o.position.set(x,y,z);g.add(o);return o;}
function cy(g,rt,h,m,x,y,z){var o=new T.Mesh(UC,m);o.scale.set(rt,h,rt);o.position.set(x,y,z);g.add(o);return o;}
function grp(x,y,z,ry){var o=new T.Group();o.position.set(x,y,z);o.rotation.y=ry||0;o.userData.g14=1;o.userData.r51=1;scene.add(o);return o;}
var AC=null;
function tone(f0,f1,dur,type,vol){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(vol||.1,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+.02);}catch(e){}}
function hit(name,x,y,z,r,fn){C.items[name]=fn;C.mkHit(name,x,y,z,r);}
function reg(key,room){F(key);C.feat['ground_r51_'+key]=room;}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function rnd(n){return Math.floor(Math.random()*n);}
function sfx(k){try{C.sfx&&C.sfx(k);}catch(e){}}
var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.3);background:rgba(255,255,255,.1);color:#fff;font-size:20px;cursor:pointer;touch-action:manipulation;';
function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}

/* ===== משחקי חדר ===== */
var last={};
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],cur=null;
  var f=function(box,done){
    if(old&&!C.r51force&&Math.random()<.5){cur=old;return old(box,done);}
    var g={dead:false,won:false,timers:[]};
    if(last[id]){last[id].dead=true;last[id].timers.forEach(clearTimeout);}last[id]=g;cur=null;
    g.later=function(f2,ms){var t=setTimeout(function(){if(!g.dead&&box.isConnected)f2();},ms);g.timers.push(t);return t;};
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
    fn(box,g);};
  f.roomId=id;f.isR51=true;
  f.solveForTest=function(box){if(cur&&cur!==f&&cur.solveForTest){return cur.solveForTest(box);}var g=last[id];if(g&&g.solve)g.solve(box);};
  C.roomGames[id]=f;(C.r51games=C.r51games||{})[id]=f;reg(key,id);
}

/* חדר ההפקה: מיקסר קולות. ארבעה ערוצים, רמה 0-6 לכל אחד. מנחשים את הרמות לפי סטייה כוללת */
try{variant('studio','studio_mixer',function(box,g){
  head(box,'🎚️ מיקסר הקולות','לכל ערוץ יש רמה סודית בין 0 ל-6. הזיזו את המחוונים ולחצו "האזנה": תקבלו את הסטייה הכוללת מהמיקס הנכון. כשהיא 0 המיקס מושלם.');
  var names=['תופים','בס','גיטרה','שירה'],tg=[],cur=[3,3,3,3],i,sl=[],lv=[];
  for(i=0;i<4;i++)tg.push(rnd(7));
  if(tg.every(function(v,k){return v===cur[k];}))tg[0]=(tg[0]+2)%7;
  var row=el('div','display:flex;gap:10px;justify-content:center;direction:rtl;margin-bottom:8px',null,box);
  function dev(){var d=0;for(var k=0;k<4;k++)d+=Math.abs(cur[k]-tg[k]);return d;}
  var res=el('div','text-align:center;font-size:17px;min-height:24px;margin-bottom:8px',null,box);
  function paint(){for(var k=0;k<4;k++){lv[k].textContent=String(cur[k]);var bar='';for(var q=6;q>=1;q--)bar+=q<=cur[k]?'▮':'▯';sl[k].textContent=bar;}}
  for(i=0;i<4;i++)(function(k){var col=el('div','display:flex;flex-direction:column;align-items:center;gap:4px',null,row);
    el('div','font-size:13px',names[k],col);
    var up=el('button',BTN,'▲',col);up.setAttribute('aria-label','להגביר '+names[k]);
    lv[k]=el('div','font-size:22px;font-weight:bold',null,col);
    sl[k]=el('div','font-size:14px;line-height:1;word-break:break-all;width:14px;text-align:center;color:#ffe9b0',null,col);
    var dn=el('button',BTN,'▼',col);dn.setAttribute('aria-label','להנמיך '+names[k]);
    up.onclick=function(){if(g.won)return;cur[k]=Math.min(6,cur[k]+1);sfx('pick');tone(300+cur[k]*60,320+cur[k]*60,.05,'triangle',.04);paint();};
    dn.onclick=function(){if(g.won)return;cur[k]=Math.max(0,cur[k]-1);sfx('pick');tone(300+cur[k]*60,320+cur[k]*60,.05,'triangle',.04);paint();};})(i);
  var lis=el('button',BTN+'font-size:16px;padding:0 18px;margin:0 auto;display:block','🎧 האזנה',box);
  function listen(){if(g.won)return;var d=dev();if(d===0){res.textContent='🎉 מיקס מושלם!';sfx('ok');tone(500,900,.25,'triangle',.05);g.later(function(){g.win('המיקס בחדר ההפקה מושלם.');},450);}else{res.textContent='סטייה כוללת: '+d;sfx('bad');}}
  lis.onclick=listen;paint();res.textContent='סטייה כוללת: ?';
  g.solve=function(){cur=tg.slice();paint();listen();};
});}catch(e){ERR('game studio',e);}
/* יציאת הכחולים: פענוח המפסק. קוד של שלוש ספרות שונות, משוב: 🟢 במקום, 🟡 קיימת במקום אחר */
try{variant('exit_b','exit_b_switchcode',function(box,g){
  head(box,'🔌 פענוח המפסק','בלוח המפסקים יש קוד סודי של שלוש ספרות שונות (1-6). נחשו: 🟢 ספרה נכונה במקום הנכון, 🟡 ספרה נכונה במקום אחר. הצליחו תוך כמה ניסיונות.');
  var pool=[1,2,3,4,5,6],sec=[],i;
  for(i=0;i<3;i++)sec.push(pool.splice(rnd(pool.length),1)[0]);
  var cur=[1,2,3],hist=el('div','text-align:center;font-size:17px;min-height:50px;margin-bottom:8px;direction:ltr',null,box);
  var row=el('div','display:flex;gap:10px;justify-content:center;direction:ltr;margin-bottom:10px',null,box),ds=[];
  function paint(){ds.forEach(function(x,k){x.textContent=String(cur[k]);x.setAttribute('aria-label','ספרה '+(k+1)+': '+cur[k]);});}
  for(i=0;i<3;i++)(function(k){var x=el('button',BTN+'width:60px;height:60px;font-size:28px','',row);ds.push(x);x.onclick=function(){if(g.won)return;cur[k]=cur[k]%6+1;sfx('pick');tone(400+cur[k]*50,420+cur[k]*50,.05,'triangle',.04);paint();};})(i);
  var go=el('button',BTN+'font-size:16px;padding:0 18px;margin:0 auto;display:block','⚡ בדיקה',box);
  function check(){if(g.won)return;var a=0,b=0,k,j;for(k=0;k<3;k++){if(cur[k]===sec[k])a++;else for(j=0;j<3;j++)if(cur[k]===sec[j])b++;}
    var line=cur.join('')+'  '+'🟢'.repeat(a)+'🟡'.repeat(b)+(a+b===0?'⚫':'');
    var ln=el('div','',line,hist);while(hist.childNodes.length>3)hist.removeChild(hist.firstChild);
    if(a===3){sfx('ok');tone(500,900,.25,'triangle',.05);g.later(function(){g.win('פוענח קוד המפסק.');},450);}else sfx('bad');}
  go.onclick=check;paint();
  g.solve=function(){cur=sec.slice();paint();check();};
});}catch(e){ERR('game exit_b',e);}

/* ===== חפצים ===== */
var anim={},NOW=0;
function say(a){C.toast(a[rnd(a.length)]);}
function inRoom(id){try{var r=window.curRoom;return !r||r.id===id;}catch(e){return true;}}
/* 1. סלון: רולודקס כרטיסים מסתובב */
try{var rl=grp(1.1,0,-1.1,0),rw;
  cy(rl,.22,.05,M(0x3a2a1a,.7),0,.9,0);cy(rl,.04,.9,M(0x3a2a1a,.7),0,.45,0);
  rw=new T.Group();rw.position.y=1.05;rl.add(rw);
  var cm=M(0xf4ecd0,.8);
  for(var u=0;u<8;u++){var a=u*PI/4;var cd=bx(rw,.14,.02,.2,cm,Math.cos(a)*.17,0,Math.sin(a)*.17);cd.rotation.y=-a;cd.rotation.z=.15;}
  anim.rl=function(t){if(!inRoom('hall'))return;rw.rotation.y=t*(rlb>t?3:.35);};
  var rlb=0;
  hit('h51_rolodex',1.1,1.0,-1.1,.6,function(){rlb=NOW+2.5;sfx('pick');tone(700,1000,.2,'square',.02);say(['📇 רולודקס! כל הכרטיסים מלאים בטלפונים של חנוכיות.','📇 הכרטיס שמצאת: "אל תסמוך על המשרת". אין חתימה.']);});
  reg('hall_rolodex','hall');}catch(e){ERR('rolodex',e);}
/* 2. הפקה: מד VU עם עמודות אור קופצות */
try{var vu=grp(2.9,0,6.7,-PI/2),vb=[],vv=0;
  bx(vu,.5,.7,.12,M(0x1a1a1e,.5,.3),0,1.1,0);bx(vu,.06,.8,.06,M(0x333333,.5,.4),0,.4,0);bx(vu,.3,.04,.3,M(0x333333,.5,.4),0,.02,0);
  var vm=[M(0x30c060,.4),M(0xe0d030,.4),M(0xe03030,.4)];
  var vk=[new T.MeshBasicMaterial({color:0x30e070}),new T.MeshBasicMaterial({color:0xf0e040}),new T.MeshBasicMaterial({color:0xf04040})];
  for(var u=0;u<4;u++){vb.push([]);for(var q=0;q<5;q++){var o=bx(vu,.08,.07,.02,vk[q>3?2:q>1?1:0],-.15+u*.1,.9+q*.1,.07);vb[u].push(o);}}
  anim.vu=function(t){if(!inRoom('studio'))return;for(var u=0;u<4;u++){var h=Math.floor(2.5+2.4*Math.sin(t*(2+u*1.3)+u*2)*Math.sin(t*.7+u)+(vv>t?1.5:0));for(var q=0;q<5;q++)vb[u][q].visible=q<h;}};
  hit('h51_vumeter',2.9,1.1,6.7,.6,function(){vv=NOW+2;sfx('pick');tone(200,900,.3,'sawtooth',.03);say(['🎚️ מד הווליום קפץ לאדום. מישהו צעק "אקשן" בקול רם.','🎚️ הטכנאי: "האדום זה בסדר. השחור זה כבר בעיה."']);});
  reg('studio_vumeter','studio');}catch(e){ERR('vumeter',e);}
/* 3. ארכיון: מקרן שקופיות עם קרן מרצדת */
try{var sj=grp(-11.3,0,7.8,-PI/2),sb;
  bx(sj,.5,.4,.4,M(0x3a3f45,.5,.4),0,.9,0);bx(sj,.06,.9,.06,M(0x2a2a2a,.5,.4),0,.45,0);bx(sj,.4,.04,.4,M(0x2a2a2a,.5,.4),0,.02,0);
  cy(sj,.1,.12,M(0x111111,.4,.5),0,.95,-.26).rotation.x=PI/2;
  sb=new T.Mesh(new T.ConeGeometry(.3,.7,12,1,true),new T.MeshBasicMaterial({color:0xfff2c0,transparent:true,opacity:.1,depthWrite:false,side:T.DoubleSide}));
  sb.rotation.x=-PI/2;sb.position.set(0,.95,-.65);sj.add(sb);
  var sp2=0;
  anim.sj=function(t){if(!inRoom('archive'))return;sb.material.opacity=.08+.04*Math.sin(t*23)*Math.sin(t*7)+(sp2>t?.06:0);};
  hit('h51_slideproj',-11.3,.9,7.8,.7,function(){sp2=NOW+2;sfx('pick');tone(250,180,.2,'square',.03);say(['📽️ מקרן שקופיות. השקופית הנוכחית: חור שחור עם כיתוב "בדיקה".','📽️ הארכיונאי: "יש שקופית אחת בלבד, אבל היא מצוינת."']);});
  reg('archive_slideproj','archive');}catch(e){ERR('slideproj',e);}
var AL=Object.keys(anim).map(function(k){return anim[k];});
if(AL.length)C.winAnim.push(function(t){NOW=t;for(var i=0;i<AL.length;i++)AL[i](t);});
});
