/* wing_r58_ground (ריצה 58): קומת הקרקע. 2 משחקי חדר (hall "זיכרון הנרות", archive "מגירות התיוק"; מתחלפים 50/50 עם הקיים, CASTLE.r58force כופה) + 4 חפצים h58_. בלי אורות חדשים, גאומטריות משותפות, אנימציות רק בחדר הנוכחי. */
addWing('r58_ground',function(C){
var T=C.THREE,scene=C.scene,PI=Math.PI,MC={},A=[];
function F(id){(C.feats=C.feats||[]).push('r58:ground:'+id);C.feat=C.feat||{};}
function ERR(n,e){console.error('r58_ground '+n+': '+(e&&e.stack?e.stack:e));}
function M(h,r,m){var k=h+'_'+r+'_'+m;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0}));}
var UB=new T.BoxGeometry(1,1,1),US=new T.SphereGeometry(1,10,8),UC=new T.CylinderGeometry(1,1,1,12);
function bx(g,w,h,d,m,x,y,z){var o=new T.Mesh(UB,m);o.scale.set(w,h,d);o.position.set(x,y,z);g.add(o);return o;}
function sp(g,rx,ry,rz,m,x,y,z){var o=new T.Mesh(US,m);o.scale.set(rx,ry,rz);o.position.set(x,y,z);g.add(o);return o;}
function cy(g,rt,h,m,x,y,z){var o=new T.Mesh(UC,m);o.scale.set(rt,h,rt);o.position.set(x,y,z);g.add(o);return o;}
function grp(x,y,z,ry){var o=new T.Group();o.position.set(x,y,z);o.rotation.y=ry||0;o.userData.g14=1;o.userData.r58=1;scene.add(o);return o;}
var AC=null;
function tone(f0,f1,dur,type,vol){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(vol||.1,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+.02);}catch(e){}}
function hit(name,x,y,z,r,fn){C.items[name]=fn;C.mkHit(name,x,y,z,r);}
function reg(key,room){F(key);C.feat['ground_r58_'+key]=room;}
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
    if(old&&!C.r58force&&Math.random()<.5){cur=old;return old(box,done);}
    var g={dead:false,won:false,timers:[]};
    if(last[id]){last[id].dead=true;last[id].timers.forEach(clearTimeout);}last[id]=g;cur=null;
    g.later=function(f2,ms){var t=setTimeout(function(){if(!g.dead&&box.isConnected)f2();},ms);g.timers.push(t);return t;};
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
    fn(box,g);};
  f.roomId=id;f.isR58=true;
  f.solveForTest=function(box){if(cur&&cur!==f&&cur.solveForTest){return cur.solveForTest(box);}var g=last[id];if(g&&g.solve)g.solve(box);};
  C.roomGames[id]=f;(C.r58games=C.r58games||{})[id]=f;reg(key,id);
}

/* ארכיון: מגירות תיוק. 3x3, לחיצה הופכת מגירה ושכנותיה (למעלה/למטה/צדדים); סוגרים את כולן */
try{variant('archive','archive_drawers',function(box,g){
  head(box,'🗄️ מגירות התיוק','תשע מגירות, חלקן פתוחות. לחיצה על מגירה הופכת אותה ואת שכנותיה (למעלה, למטה, ימין, שמאל). סגרו את כולן.');
  var s=[0,0,0,0,0,0,0,0,0],pr=[],i,n=0;
  function flip(k,arr){var r=Math.floor(k/3),c=k%3;[[0,0],[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){var rr=r+d[0],cc=c+d[1];if(rr>=0&&rr<3&&cc>=0&&cc<3)arr[rr*3+cc]^=1;});}
  while(s.every(function(v){return !v;})||pr.length<4){var k=rnd(9);if(pr.indexOf(k)>=0)continue;pr.push(k);flip(k,s);if(pr.length>=7)break;}
  if(s.every(function(v){return !v;})){pr.push(4);flip(4,s);}
  var st=el('div','text-align:center;font-size:16px;min-height:24px;margin-bottom:8px',null,box);
  var grid=el('div','display:grid;grid-template-columns:repeat(3,70px);gap:8px;justify-content:center;direction:ltr',null,box),bs=[];
  function paint(){bs.forEach(function(b,k){b.textContent=s[k]?'📂':'🗄️';b.style.background=s[k]?'rgba(255,200,80,.35)':'rgba(255,255,255,.1)';});st.textContent='פתוחות: '+s.reduce(function(a,b){return a+b;},0)+' | לחיצות: '+n;}
  for(i=0;i<9;i++)(function(k){var b=el('button',BTN+'width:70px;height:70px;font-size:32px','',grid);bs.push(b);b.setAttribute('aria-label','מגירה '+(k+1));
    b.onclick=function(){if(g.won)return;n++;flip(k,s);sfx('pick');tone(180+k*8,160,.08,'square',.03);paint();
      if(s.every(function(v){return !v;})){st.textContent='🎉 הכל סגור ומסודר!';sfx('ok');g.later(function(){g.win('מגירות הארכיון נסגרו.');},500);}};})(i);
  paint();
  g.solve=function(){var a=pr.slice();a.forEach(function(k){bs[k].onclick();});};
});}catch(e){ERR('game archive',e);}

/* ===== חפצים ===== */
var anim={},NOW=0;
function say(a){C.toast(a[rnd(a.length)]);}
function inRoom(id){try{var r=window.curRoom;return !r||r.id===id;}catch(e){return true;}}
/* 1. סלון: כלוב אוגר עם גלגל מסתובב */
try{var hc=grp(-1.5,0,-1.15,0),hw,hb=0;
  bx(hc,.5,.04,.36,M(0xb0b8c0,.4,.5),0,.62,0);bx(hc,.5,.4,.36,M(0x88c0e0,.3),0,.84,0).material=new T.MeshStandardMaterial({color:0x88c0e0,transparent:true,opacity:.25,roughness:.2});
  bx(hc,.56,.5,.42,M(0x6a4a2a,.8),0,.3,0);
  hw=new T.Mesh(new T.TorusGeometry(.12,.012,6,14),M(0xcccccc,.4,.6));hw.position.set(0,.84,0);hc.add(hw);
  sp(hc,.05,.04,.06,M(0xe8c890,.9),0,.7,.08);
  anim.hc=function(t){if(!inRoom('hall'))return;hw.rotation.z=t*(hb>t?9:1.6);};
  hit('h58_hamster',-1.5,.8,-1.15,.5,function(){hb=NOW+2.5;sfx('pick');tone(900,1300,.1,'square',.02);say(['🐹 האוגר רץ בגלגל כבר שלוש שעות ועדיין בסלון.','🐹 האוגר מסתכל עליך בחשד: "גם אתה בדרך לשום מקום?"']);});
  reg('hall_hamster','hall');}catch(e){ERR('hamster',e);}
/* 3. יציאת האדומים: פעמוני רוח מתנדנדים עם צליל */
try{var wc=grp(-8.4,0,-.8,0),wrs=[],wsw=0;
  bx(wc,.5,.04,.5,M(0x6a4a2a,.7),0,2.4,0);bx(wc,.015,.8,.015,M(0x6a4a2a,.7),0,2.8,0);
  var cm=M(0xd0b070,.3,.7);
  for(var u=0;u<4;u++){var r=new T.Group();r.position.set(-.15+u*.1,2.38,0);wc.add(r);var L=.5+(u%2)*.2;cy(r,.012,L,cm,0,-L/2,0);wrs.push(r);}
  anim.wc=function(t){if(!inRoom('exit_r'))return;for(var u=0;u<4;u++){wrs[u].rotation.z=Math.sin(t*1.5+u)*(.05+(wsw>t?.3:0));wrs[u].rotation.x=Math.cos(t*1.1+u*2)*.04;}};
  hit('h58_chimes',-8.4,1.7,-.8,.6,function(){wsw=NOW+3;sfx('pick');[880,1100,1320].forEach(function(f,i){setTimeout(function(){tone(f,f*.98,.5,'sine',.04);},i*140);});say(['🎐 פעמוני רוח. הרוח הגיעה מהמזגן.','🎐 צלצול נעים. אפילו המפתחות נרגעו.']);});
  reg('exit_chimes','exit_r');}catch(e){ERR('chimes',e);}
/* 4. מבוא המגדל: צנצנת גחליליות */
try{var fj=grp(1.9,0,-7.9,0),ff=[],fm=new T.MeshBasicMaterial({color:0xffee70}),fl=0;
  cy(fj,.15,.5,M(0x4a3a2a,.8),0,.25,0);
  var gl=new T.Mesh(UC,new T.MeshStandardMaterial({color:0xcce8f0,transparent:true,opacity:.4,roughness:.1}));gl.scale.set(.14,.28,.14);gl.position.y=.78;fj.add(gl);
  for(var u=0;u<6;u++){var o=new T.Mesh(US,fm);o.scale.setScalar(.03);fj.add(o);ff.push(o);}
  anim.fj=function(t){if(!inRoom('tower'))return;for(var u=0;u<6;u++){var o=ff[u];o.position.set(Math.sin(t*.9+u*2)*.09,.78+Math.sin(t*1.3+u*1.7)*.17,Math.cos(t*.7+u*3)*.09);o.visible=Math.sin(t*(2.5+u*.4)+u)>(fl>t?-1:-.3);}};
  hit('h58_fireflies',1.9,.8,-7.9,.5,function(){fl=NOW+3;sfx('pick');tone(1200,1800,.2,'sine',.02);say(['✨ גחליליות בצנצנת. הן מבטיחות להאיר רק בשעות העבודה.','✨ אחת מהן מהבהבת באופן מחשיד כמו קוד מורס.']);});
  reg('tower_fireflies','tower');}catch(e){ERR('fireflies',e);}
var AL=Object.keys(anim).map(function(k){return anim[k];});
if(AL.length)C.winAnim.push(function(t){NOW=t;for(var i=0;i<AL.length;i++)AL[i](t);});
});
