/* wing_r46_ground (ריצה 42): קומת הקרקע. 2 משחקי חדר (garage "איקס עיגול עם המכונאי", pool_r "משוואת הקפיצות"; מתחלפים 50/50 עם הקיים, CASTLE.r46force כופה) + 4 חפצים h46_. בלי אורות חדשים, גאומטריות משותפות, אנימציות רק בחדר הנוכחי. */
addWing('r46_ground',function(C){
var T=C.THREE,scene=C.scene,PI=Math.PI,MC={},A=[];
function F(id){(C.feats=C.feats||[]).push('r46:ground:'+id);C.feat=C.feat||{};}
function ERR(n,e){console.error('r46_ground '+n+': '+(e&&e.stack?e.stack:e));}
function M(h,r,m){var k=h+'_'+r+'_'+m;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0}));}
var UB=new T.BoxGeometry(1,1,1),US=new T.SphereGeometry(1,10,8),UC=new T.CylinderGeometry(1,1,1,12);
function bx(g,w,h,d,m,x,y,z){var o=new T.Mesh(UB,m);o.scale.set(w,h,d);o.position.set(x,y,z);g.add(o);return o;}
function sp(g,rx,ry,rz,m,x,y,z){var o=new T.Mesh(US,m);o.scale.set(rx,ry,rz);o.position.set(x,y,z);g.add(o);return o;}
function cy(g,rt,h,m,x,y,z){var o=new T.Mesh(UC,m);o.scale.set(rt,h,rt);o.position.set(x,y,z);g.add(o);return o;}
function grp(x,y,z,ry){var o=new T.Group();o.position.set(x,y,z);o.rotation.y=ry||0;o.userData.g14=1;o.userData.r46=1;scene.add(o);return o;}
var AC=null;
function tone(f0,f1,dur,type,vol){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(vol||.1,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+.02);}catch(e){}}
function hit(name,x,y,z,r,fn){C.items[name]=fn;C.mkHit(name,x,y,z,r);}
function reg(key,room){F(key);C.feat['ground_r46_'+key]=room;}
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
    if(old&&!C.r46force&&Math.random()<.5){cur=old;return old(box,done);}
    var g={dead:false,won:false,timers:[]};
    if(last[id]){last[id].dead=true;last[id].timers.forEach(clearTimeout);}last[id]=g;cur=null;
    g.later=function(f2,ms){var t=setTimeout(function(){if(!g.dead&&box.isConnected)f2();},ms);g.timers.push(t);return t;};
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
    fn(box,g);};
  f.roomId=id;f.isR46=true;
  f.solveForTest=function(box){if(cur&&cur!==f&&cur.solveForTest){return cur.solveForTest(box);}var g=last[id];if(g&&g.solve)g.solve(box);};
  C.roomGames[id]=f;(C.r46games=C.r46games||{})[id]=f;reg(key,id);
}

/* המוסך: איקס עיגול נגד המכונאי. השחקן הוא X ומתחיל. תיקו או הפסד מנקים את הלוח */
try{variant('garage','garage_ttt',function(box,g){
  head(box,'🔧 איקס עיגול עם המכונאי','אתם ✖ והמכונאי ⭕. סדרו שלוש ✖ בשורה, בעמודה או באלכסון כדי לנצח. תיקו או הפסד מנקים את הלוח.');
  var b=[0,0,0,0,0,0,0,0,0],i,L=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  var st=el('div','text-align:center;font-size:15px;min-height:22px;margin-bottom:8px',null,box);
  var grid=el('div','display:grid;grid-template-columns:repeat(3,72px);gap:6px;justify-content:center;direction:ltr',null,box),cs=[];
  function win(p){for(var k=0;k<8;k++)if(b[L[k][0]]===p&&b[L[k][1]]===p&&b[L[k][2]]===p)return true;return false;}
  function full(){return b.every(function(v){return v;});}
  function paint(){cs.forEach(function(x,k){x.textContent=b[k]===1?'✖':b[k]===2?'⭕':'';x.setAttribute('aria-label','משבצת '+(k+1)+(b[k]===1?', ✖':b[k]===2?', ⭕':', ריקה'));});}
  function reset(m){g.later(function(){b=b.map(function(){return 0;});paint();st.textContent=m;},900);}
  function find(p){for(var k=0;k<8;k++){var l=L[k],c=0,e=-1;l.forEach(function(q){if(b[q]===p)c++;else if(!b[q])e=q;});if(c===2&&e>=0)return e;}return -1;}
  function ai(){var m=find(2);if(m<0)m=find(1);if(m<0&&!b[4])m=4;if(m<0){var f=[];b.forEach(function(v,k){if(!v)f.push(k);});m=f[rnd(f.length)];}b[m]=2;}
  function play(k){if(g.won||b[k]||busy)return;b[k]=1;sfx('pick');tone(500,650,.07,'triangle',.04);
    if(win(1)){paint();st.textContent='🎉 ניצחתם את המכונאי!';sfx('ok');g.later(function(){g.win('ניצחתם את המכונאי באיקס עיגול.');},450);busy=true;return;}
    if(full()){paint();st.textContent='תיקו. מנקים את הלוח.';sfx('bad');busy=true;reset('');g.later(function(){busy=false;},950);return;}
    ai();paint();
    if(win(2)){st.textContent='המכונאי ניצח. מנקים את הלוח.';sfx('bad');busy=true;reset('');g.later(function(){busy=false;},950);return;}
    if(full()){st.textContent='תיקו. מנקים את הלוח.';sfx('bad');busy=true;reset('');g.later(function(){busy=false;},950);}}
  var busy=false;
  for(i=0;i<9;i++)(function(k){var x=el('button',BTN+'width:72px;height:72px;font-size:30px','',grid);cs.push(x);x.onclick=function(){play(k);};})(i);
  st.textContent='תורכם';paint();
  g.solve=function(){if(g.won)return;b=[1,1,0,2,2,0,0,0,0];busy=false;paint();play(2);};
});}catch(e){ERR('game garage',e);}
/* מרפסת הבריכה האדומה: משוואת הקפיצות. שלושה מספרים, שני סימנים לבחירה (+ - ×), חישוב משמאל לימין עד היעד */
try{variant('pool_r','pool_r_equation',function(box,g){
  head(box,'🧮 משוואת הקפיצות','הצפרדע קופצת משמאל לימין: מתחילה במספר הראשון ומבצעת כל פעולה. לחצו על הסימנים כדי להחליף בין + - ×, עד שהתוצאה שווה ליעד. החישוב משמאל לימין, בלי קדימות.');
  var ops=['+','−','×'],n=[2+rnd(8),2+rnd(8),2+rnd(8)],so=[rnd(3),rnd(3)],tg,i;
  function calc(a){var r=n[0];for(var k=0;k<2;k++){var v=n[k+1],o=a[k];r=o===0?r+v:o===1?r-v:r*v;}return r;}
  tg=calc(so);if(tg===calc([1,1])&&tg===calc([0,0])){n[0]++;tg=calc(so);}
  var cur=[(so[0]+1)%3,(so[1]+1)%3];
  var row=el('div','display:flex;gap:8px;justify-content:center;align-items:center;direction:ltr;font-size:24px;margin-bottom:10px',null,box),ob=[];
  el('div','font-size:22px',String(n[0]),row);
  for(i=0;i<2;i++)(function(k){var x=el('button',BTN+'width:56px;height:56px;font-size:26px','',row);ob.push(x);
    x.onclick=function(){if(g.won)return;cur[k]=(cur[k]+1)%3;sfx('pick');tone(400+cur[k]*80,430+cur[k]*80,.06,'triangle',.04);paint();};
    el('div','font-size:22px',String(n[k+1]),row);})(i);
  var res=el('div','text-align:center;font-size:18px;margin-bottom:8px',null,box);
  var chk=el('button',BTN+'font-size:16px;padding:0 18px;margin:0 auto;display:block','🐸 קפיצה',box);
  function paint(){ob.forEach(function(x,k){x.textContent=ops[cur[k]];x.setAttribute('aria-label','סימן '+(k+1)+': '+ops[cur[k]]);});res.textContent='יעד: '+tg+'   כרגע: '+calc(cur);}
  function go(){if(g.won)return;if(calc(cur)===tg){res.textContent='🎉 יעד '+tg+' הושג!';sfx('ok');tone(600,900,.2,'triangle',.05);g.later(function(){g.win('הצפרדע הגיעה ליעד.');},450);}else{sfx('bad');res.textContent='התוצאה '+calc(cur)+', היעד '+tg+'. נסו שוב.';}}
  chk.onclick=go;paint();
  g.solve=function(){for(var a=0;a<3;a++)for(var c=0;c<3;c++)if(calc([a,c])===tg){cur=[a,c];break;}paint();go();};
});}catch(e){ERR('game pool_r',e);}

/* ===== חפצים ===== */
var anim={},NOW=0;
function say(a){C.toast(a[rnd(a.length)]);}
function inRoom(id){try{var r=window.curRoom;return !r||r.id===id;}catch(e){return true;}}
/* 1. סלון: כדור פלזמה על שולחן קטן; פתילי ברק זזים, לחיצה מגבירה אותם */
try{var pl=grp(-2.0,0,.3,0),pf=[],pb=0;
  cy(pl,.14,.04,M(0x222222,.5,.4),0,.02,0);cy(pl,.03,.5,M(0x222222,.5,.4),0,.27,0);cy(pl,.17,.03,M(0x2a2a2a,.5,.4),0,.53,0);
  var pg=new T.MeshStandardMaterial({color:0x8a5ae0,roughness:.1,transparent:true,opacity:.28,depthWrite:false});
  var pc=new T.MeshBasicMaterial({color:0xd8a8ff});
  sp(pl,.15,.15,.15,pg,0,.7,0);sp(pl,.03,.03,.03,pc,0,.7,0);
  var pr=new T.Group();pr.position.y=.7;pl.add(pr);
  var pm=new T.MeshBasicMaterial({color:0xe0c0ff,transparent:true,opacity:.8});
  for(var u=0;u<5;u++){var f=new T.Group();f.rotation.set(u*1.1,u*1.3,u*.7);pr.add(f);var o=bx(f,.01,.01,.09,pm,0,0,.065);pf.push(o);}
  anim.pl=function(t){if(!inRoom('hall'))return;var b=pb>t?1:0;pr.rotation.y=t*(b?4:1.2);pr.rotation.x=Math.sin(t*(b?9:2))*.3;for(var u=0;u<5;u++){pf[u].scale.z=(.7+.5*Math.sin(t*(b?18:5)+u*2))*(b?1.3:1);}pc.color.setHex(b?0xffffff:0xd8a8ff);};
  hit('h46_plasma',-2.0,.7,.3,.6,function(){pb=NOW+3;sfx('pick');tone(300,1400,.35,'sawtooth',.03);say(['🔮 כדור פלזמה! הברקים רצים אל האצבע שלך.','🔮 הכדור זמזם והתרגש. אין אחריות על שיער סטטי.']);});
  reg('hall_plasma','hall');}catch(e){ERR('plasma',e);}
/* 2. ארכיון: אסטרולב מסתובב על מעמד */
try{var as=grp(-7,0,5,0),ar;
  cy(as,.18,.03,M(0x4a3020,.8),0,.015,0);cy(as,.03,.7,M(0x4a3020,.8),0,.36,0);
  ar=new T.Group();ar.position.y=.9;as.add(ar);
  [[.24,.015],[.18,.012]].forEach(function(p,u){var r=new T.Mesh(new T.TorusGeometry(p[0],p[1],6,18),M(0xc9a227,.35,.8));r.rotation.x=u?PI/2:0;ar.add(r);});
  sp(ar,.04,.04,.04,M(0x2a6fb0,.5),0,0,0);
  anim.as=function(t){if(!inRoom('archive'))return;ar.rotation.y=t*.6;ar.rotation.x=Math.sin(t*.4)*.3;};
  hit('h46_astrolabe',-7,.9,5,.7,function(){sfx('pick');tone(800,1100,.12,'sine',.04);say(['🔭 אסטרולב נחושת מסתובב. הוא מצביע על כוכב שאיש לא מכיר.','🔭 הארכיונאי: "הוא מראה את השעה בקירוב של עשר שעות."']);});
  reg('archive_astrolabe','archive');}catch(e){ERR('astrolabe',e);}
/* 3. יציאת האדומים: שעון חול הופך */
try{var hg=grp(-8.5,0,1.2,0),hs;
  bx(hg,.4,.04,.4,M(0x4a3020,.8),0,.5,0);bx(hg,.5,.5,.4,M(0x6a4a2a,.8),0,.25,0);
  hs=new T.Group();hs.position.y=.86;hg.add(hs);
  var gm=new T.MeshStandardMaterial({color:0xcfe8f0,roughness:.1,transparent:true,opacity:.4});
  var c1=new T.Mesh(new T.ConeGeometry(.1,.2,10),gm);c1.position.y=.1;c1.rotation.x=PI;hs.add(c1);var c2=new T.Mesh(new T.ConeGeometry(.1,.2,10),gm);c2.position.y=-.1;hs.add(c2);
  var sd=sp(hs,.06,.03,.06,M(0xe0b040,.9),0,-.17,0);
  bx(hs,.26,.025,.26,M(0x8a5a2a,.7),0,.22,0);bx(hs,.26,.025,.26,M(0x8a5a2a,.7),0,-.22,0);
  anim.hg=function(t){if(!inRoom('exit_r'))return;var p=(t/6)%1,fl=Math.floor(t/6)%2;hs.rotation.z=fl?PI:0;sd.position.y=(fl?1:-1)*(-.17+p*.1);sd.scale.y=.03+p*.02;};
  hit('h46_hourglass',-8.5,.9,1.2,.7,function(){sfx('pick');tone(500,300,.15,'sine',.04);say(['⏳ שעון חול גדול. כל שש שניות הוא מתהפך מעצמו.','⏳ החול זורם. הזמן במשחק זורם גם בלי שעון.']);});
  reg('exit_r_hourglass','exit_r');}catch(e){ERR('hourglass',e);}
/* 4. מוסך: מדחס אוויר אדום עם מד לחץ; המחוג מתנדנד, לחיצה = פסיקת אוויר והמחוג קופץ */
try{var cp=grp(7.8,0,8.4,0),cn,cs=0;
  var rd=M(0xc0392b,.45,.3),dk=M(0x2a2a2a,.6,.4);
  var tk=cy(cp,.2,.7,rd,0,.42,0);tk.rotation.z=PI/2;
  bx(cp,.05,.3,.05,dk,-.24,.15,.12);bx(cp,.05,.3,.05,dk,.24,.15,.12);bx(cp,.05,.3,.05,dk,-.24,.15,-.12);bx(cp,.05,.3,.05,dk,.24,.15,-.12);
  cy(cp,.1,.06,dk,.0,.64,0);bx(cp,.22,.14,.16,M(0x555a62,.5,.5),-.15,.72,0);
  var gf=cy(cp,.07,.02,M(0xf0f0e8,.5),.12,.74,.09);gf.rotation.x=PI/2;
  cn=new T.Group();cn.position.set(.12,.74,.105);cp.add(cn);bx(cn,.008,.05,.006,M(0xc0392b,.4),0,.02,0);
  anim.cp=function(t){if(!inRoom('garage'))return;var b=cs>t;cn.rotation.z=-.6+Math.sin(t*(b?14:1.2))*(b?.7:.25);tk.position.x=b?Math.sin(t*60)*.004:0;};
  hit('h46_compressor',7.8,.5,8.4,.7,function(){cs=NOW+1.5;sfx('pick');tone(1800,300,.5,'sawtooth',.03);say(['💨 פששש! המדחס נפח צמיג והמחוג רקד.','💨 המכונאי: "לחץ 8 בר. לא להתקרב עם בלון."']);});
  reg('garage_compressor','garage');}catch(e){ERR('compressor',e);}

var AL=Object.keys(anim).map(function(k){return anim[k];});
if(AL.length)C.winAnim.push(function(t){NOW=t;for(var i=0;i<AL.length;i++)AL[i](t);});
});
