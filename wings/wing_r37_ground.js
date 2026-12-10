/* wing_r37_ground (ריצה 35): קומת הקרקע. 2 משחקי חדר (archive "ריבוע הקסם", pool_r "קפיצת הצפרדעים"; מתחלפים 50/50 עם הקיים, CASTLE.r37force כופה) + 4 חפצים h37_ + תיקון חפיפה. בלי אורות חדשים, גאומטריות משותפות, אנימציות רק בחדר הנוכחי. */
addWing('r37_ground',function(C){
var T=C.THREE,scene=C.scene,PI=Math.PI,MC={},A=[];
function F(id){(C.feats=C.feats||[]).push('r37:ground:'+id);C.feat=C.feat||{};}
function ERR(n,e){console.error('r37_ground '+n+': '+(e&&e.stack?e.stack:e));}
function M(h,r,m){var k=h+'_'+r+'_'+m;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0}));}
var UB=new T.BoxGeometry(1,1,1),US=new T.SphereGeometry(1,10,8),UC=new T.CylinderGeometry(1,1,1,12);
function bx(g,w,h,d,m,x,y,z){var o=new T.Mesh(UB,m);o.scale.set(w,h,d);o.position.set(x,y,z);g.add(o);return o;}
function sp(g,rx,ry,rz,m,x,y,z){var o=new T.Mesh(US,m);o.scale.set(rx,ry,rz);o.position.set(x,y,z);g.add(o);return o;}
function cy(g,rt,h,m,x,y,z){var o=new T.Mesh(UC,m);o.scale.set(rt,h,rt);o.position.set(x,y,z);g.add(o);return o;}
function grp(x,y,z,ry){var o=new T.Group();o.position.set(x,y,z);o.rotation.y=ry||0;o.userData.g14=1;scene.add(o);return o;}
var AC=null;
function tone(f0,f1,dur,type,vol){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(vol||.1,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+.02);}catch(e){}}
function hit(name,x,y,z,r,fn){C.items[name]=fn;C.mkHit(name,x,y,z,r);}
function reg(key,room){F(key);C.feat['ground_r37_'+key]=room;}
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
    if(old&&!C.r37force&&Math.random()<.5){cur=old;return old(box,done);}
    var g={dead:false,won:false,timers:[]};
    if(last[id]){last[id].dead=true;last[id].timers.forEach(clearTimeout);}last[id]=g;cur=null;
    g.later=function(f2,ms){var t=setTimeout(function(){if(!g.dead&&box.isConnected)f2();},ms);g.timers.push(t);return t;};
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
    fn(box,g);};
  f.roomId=id;f.isR37=true;
  f.solveForTest=function(box){if(cur&&cur!==f&&cur.solveForTest){return cur.solveForTest(box);}var g=last[id];if(g&&g.solve)g.solve(box);};
  C.roomGames[id]=f;(C.r37games=C.r37games||{})[id]=f;reg(key,id);
}
/* ארכיון: ריבוע הקסם 3x3, משלימים 4 מספרים חסרים כך שכל שורה/עמודה/אלכסון = 15 */
try{variant('archive','archive_magicsq',function(box,g){
  head(box,'🔢 ריבוע הקסם של הארכיון','בכל שורה, בכל עמודה ובשני האלכסונים הסכום חייב להיות 15. בחרו מספר מהמגש ואז לחצו על משבצת ריקה. לחיצה על מספר שהצבתם מחזירה אותו למגש.');
  var S=[2,7,6,9,5,1,4,3,8],k,i,j;
  var rot=rnd(4);for(k=0;k<rot;k++){var R=[];for(i=0;i<3;i++)for(j=0;j<3;j++)R[j*3+(2-i)]=S[i*3+j];S=R;}
  if(rnd(2)){var Q=[];for(i=0;i<3;i++)for(j=0;j<3;j++)Q[i*3+(2-j)]=S[i*3+j];S=Q;}
  var blank=[];while(blank.length<4){var b=rnd(9);if(blank.indexOf(b)<0)blank.push(b);}
  var cell=S.map(function(v,n){return blank.indexOf(n)<0?v:0;}),sel=-1,btns=[],tray=[];
  var st=el('div','text-align:center;font-size:16px;min-height:24px;margin-bottom:8px','',box);
  var grid=el('div','display:grid;grid-template-columns:repeat(3,60px);gap:6px;justify-content:center;direction:ltr',null,box);
  var trw=el('div','display:flex;gap:8px;justify-content:center;margin-top:12px;direction:ltr',null,box);
  blank.forEach(function(n){tray.push({v:S[n],used:false});});
  tray.sort(function(a,b){return a.v-b.v;});
  function ok(){for(var r=0;r<3;r++){if(cell[r*3]+cell[r*3+1]+cell[r*3+2]!==15||cell[r]+cell[r+3]+cell[r+6]!==15)return false;}
    return cell[0]+cell[4]+cell[8]===15&&cell[2]+cell[4]+cell[6]===15;}
  function paint(){
    btns.forEach(function(x,n){x.textContent=cell[n]||'';x.style.background=blank.indexOf(n)<0?'rgba(255,255,255,.22)':(cell[n]?'rgba(255,217,102,.35)':'rgba(255,255,255,.06)');});
    trw.textContent='';
    tray.forEach(function(t,n){var x=el('button',BTN+'width:56px;'+(t.used?'opacity:.25;':'')+(sel===n?'outline:3px solid #ffe9b0;':''),String(t.v),trw);x.onclick=function(){if(g.won||t.used)return;sfx('pick');sel=sel===n?-1:n;paint();};});
    if(!g.won&&cell.indexOf(0)<0){if(ok()){st.textContent='🎉 הריבוע מאוזן!';sfx('ok');g.later(function(){g.win('איזנתם את ריבוע הקסם.');},450);}else st.textContent='הסכומים עדיין לא 15. נסו להחליף.';}
    else if(!g.won)st.textContent='בחרו מספר ואז משבצת.';}
  for(i=0;i<9;i++)(function(n){var x=el('button',BTN+'width:60px;height:60px;font-size:24px','',grid);btns.push(x);
    x.onclick=function(){if(g.won||blank.indexOf(n)<0)return;
      if(cell[n]){for(var q=0;q<tray.length;q++)if(tray[q].used&&tray[q].v===cell[n]){tray[q].used=false;break;}cell[n]=0;sfx('pick');paint();return;}
      if(sel<0){st.textContent='קודם בחרו מספר מהמגש.';return;}
      cell[n]=tray[sel].v;tray[sel].used=true;sel=-1;tone(300+cell[n]*40,340,.08,'triangle',.04);paint();};})(i);
  paint();
  g.solve=function(){for(var n=0;n<9;n++)cell[n]=S[n];tray.forEach(function(t){t.used=true;});paint();};
});}catch(e){ERR('game archive',e);}
/* מרפסת בריכה אדומה: קפיצת הצפרדעים. 3 אדומות ו-3 כחולות מחליפות צדדים */
try{variant('pool_r','pool_frogs',function(box,g){
  head(box,'🐸 קפיצת הצפרדעים','האדומות צועדות ימינה והכחולות שמאלה. אפשר לצעוד למשבצת ריקה סמוכה או לקפוץ מעל צפרדע אחת אל משבצת ריקה. החליפו בין הצדדים. לחצו על צפרדע כדי להזיז אותה.');
  var A0='RRR_BBB',s=A0.split(''),mv=0,i;
  var st=el('div','text-align:center;font-size:15px;min-height:22px;margin-bottom:8px','',box);
  var row=el('div','display:flex;gap:3px;justify-content:center;direction:ltr',null,box),cs=[];
  var rs=el('button',BTN+'font-size:15px;padding:0 14px;margin:10px auto 0;display:block','אתחול',box);
  function dest(a,n){var c=a[n];if(c==='_')return -1;var d=c==='R'?1:-1;
    if(a[n+d]==='_')return n+d;if(a[n+d]&&a[n+d]!=='_'&&a[n+d]!==c&&a[n+2*d]==='_')return n+2*d;return -1;}
  function paint(){cs.forEach(function(x,n){var c=s[n];x.textContent=c==='R'?'🐸':c==='B'?'🐸':'';x.style.background=c==='R'?'rgba(229,72,77,.6)':c==='B'?'rgba(59,130,246,.6)':'rgba(255,255,255,.07)';x.setAttribute('aria-label',c==='R'?'צפרדע אדומה':c==='B'?'צפרדע כחולה':'משבצת ריקה');});}
  function go(n){if(g.won)return false;var d=dest(s,n);if(d<0){st.textContent='הצפרדע הזו תקועה כרגע.';sfx('bad');return false;}
    s[d]=s[n];s[n]='_';mv++;tone(400+d*50,500,.08,'triangle',.04);st.textContent='מהלכים: '+mv;paint();
    if(s.join('')==='BBB_RRR'){st.textContent='🎉 הצפרדעים החליפו צדדים ב-'+mv+' מהלכים!';sfx('ok');g.later(function(){g.win('החלפתם את הצפרדעים.');},450);}return true;}
  for(i=0;i<7;i++)(function(n){var x=el('button',BTN+'width:38px;min-width:0;height:56px;font-size:20px;border-radius:10px','',row);cs.push(x);x.onclick=function(){sfx('pick');go(n);};})(i);
  rs.onclick=function(){if(g.won)return;s=A0.split('');mv=0;st.textContent='אותחל.';paint();};
  paint();
  g.solve=function(){var start=s.join(''),goal='BBB_RRR',q=[start],prev={};prev[start]=null;
    while(q.length){var cur=q.shift();if(cur===goal)break;var a=cur.split('');
      for(var n=0;n<7;n++){var d=dest(a,n);if(d>=0){var b=a.slice();b[d]=b[n];b[n]='_';var k=b.join('');if(!(k in prev)){prev[k]=[cur,n];q.push(k);}}}}
    var path=[],c=goal;while(prev[c]){path.unshift(prev[c][1]);c=prev[c][0];}
    path.forEach(function(n){go(n);});};
});}catch(e){ERR('game pool_r',e);}

/* ===== חפצים ===== */
var anim={},NOW=0;
function say(a){C.toast(a[rnd(a.length)]);}
function inRoom(id){try{var r=window.curRoom;return !r||r.id===id;}catch(e){return true;}}
/* 1. סלון: כלב ישן על שטיח, חזה נושם */
try{var dg=grp(-3.0,0,2.6,.6),chest,zz;
  cy(dg,.55,.015,M(0x7a2a2a,.95),0,.008,0);
  chest=sp(dg,.2,.11,.12,M(0xc89a5a,.9),0,.13,0);sp(dg,.09,.08,.08,M(0xc89a5a,.9),.24,.12,0);sp(dg,.035,.05,.02,M(0x6a4a2a,.9),.26,.17,.06);sp(dg,.035,.05,.02,M(0x6a4a2a,.9),.26,.17,-.06);
  sp(dg,.025,.02,.025,M(0x222222,.5),.32,.12,0);bx(dg,.14,.03,.03,M(0xc89a5a,.9),-.22,.1,.04).rotation.y=.3;
  anim.dog=function(t){if(!inRoom('hall'))return;chest.scale.y=.11+Math.sin(t*1.8)*.012;};
  hit('h37_sleepdog',-3.0,.5,2.6,.7,function(){sfx('pick');tone(180,120,.4,'sine',.05);say(['🐶 הכלב ישן על השטיח וחולם על לביבות. הוא מנחר בשקט.','🐶 הכלב פקח עין אחת, בדק שאין סופגניות, וחזר לישון.']);});
  reg('hall_sleepdog','hall');}catch(e){ERR('sleepdog',e);}
/* 2. יציאת האדומים: דגם מגדלור קטן עם אלומה מסתובבת */
try{var lg=grp(-8.3,0,2.6,0),beam;
  cy(lg,.2,.05,M(0x4a3020,.8),0,.025,0);var lt=new T.Mesh(new T.CylinderGeometry(.08,.14,.7,10),M(0xf2ede0,.7));lt.position.y=.4;lg.add(lt);
  [.25,.5].forEach(function(y){cy(lg,.125-y*.1,.08,M(0xe5484d,.7),0,y,0);});
  bx(lg,.2,.03,.2,M(0x333333,.6),0,.77,0);cy(lg,.07,.12,M(0xfff2b0,.4),0,.85,0);sp(lg,.08,.05,.08,M(0xe5484d,.6),0,.93,0);
  beam=new T.Group();beam.position.y=.85;lg.add(beam);bx(beam,.5,.03,.03,M(0xffe680,.3),.28,0,0);bx(beam,.5,.03,.03,M(0xffe680,.3),-.28,0,0);
  anim.lh=function(t){if(!inRoom('exit_r'))return;beam.rotation.y=t*1.6;};
  hit('h37_lighthouse',-8.3,.7,2.6,.6,function(){sfx('pick');tone(700,500,.25,'sine',.05);say(['🗼 דגם מגדלור. האלומה מסתובבת ומחפשת סופגניות בים.','🗼 על המגדלור כתוב "שומר הסף". הוא מעולם לא ראה את מתייוון נכנס.']);});
  reg('exit_r_lighthouse','exit_r');}catch(e){ERR('lighthouse',e);}
/* 3. מרפסת בריכה אדומה: ברווז גומי צף שמתנדנד */
try{var dk=grp(-7.5,0,-5.2,0),duck;
  duck=new T.Group();duck.position.y=.06;dk.add(duck);
  sp(duck,.14,.1,.1,M(0xffd23a,.5),0,.1,0);sp(duck,.07,.07,.07,M(0xffd23a,.5),.1,.22,0);bx(duck,.05,.025,.06,M(0xff8a1c,.5),.18,.21,0);sp(duck,.015,.015,.015,M(0x111111,.4),.14,.25,.04);sp(duck,.015,.015,.015,M(0x111111,.4),.14,.25,-.04);sp(duck,.06,.05,.04,M(0xffc933,.5),-.04,.15,.09);sp(duck,.06,.05,.04,M(0xffc933,.5),-.04,.15,-.09);
  anim.duck=function(t){if(!inRoom('pool_r'))return;duck.position.y=.06+Math.sin(t*2)*.015;duck.rotation.z=Math.sin(t*1.6)*.12;duck.rotation.y=Math.sin(t*.5)*.6;};
  hit('h37_duck',-7.5,.2,-5.2,.7,function(){sfx('pick');tone(1000,700,.1,'square',.05);say(['🦆 קוויק! ברווז הגומי צף ומתנדנד בטבעיות.','🦆 הברווז נראה מרוצה. כנראה שהוא לא מעורב בשום חשד.']);});
  reg('pool_r_duck','pool_r');}catch(e){ERR('duck',e);}
/* 4. ארכיון: ציפור נייר (אוריגמי) תלויה, מסתובבת לאט */
try{var cg=grp(-8.6,0,6.4,0),crane;
  crane=new T.Group();crane.position.y=2.4;cg.add(crane);
  bx(cg,.01,.5,.01,M(0xdddddd,.5),0,2.65,0);
  var pm=new T.MeshStandardMaterial({color:0xfff4e0,roughness:.8,side:T.DoubleSide});
  sp(crane,.14,.05,.06,pm,0,0,0);var w1=bx(crane,.3,.01,.12,pm,0,.04,.08);w1.rotation.x=.5;var w2=bx(crane,.3,.01,.12,pm,0,.04,-.08);w2.rotation.x=-.5;
  sp(crane,.04,.04,.03,pm,.17,.07,0);bx(crane,.08,.012,.012,M(0xe5484d,.5),.24,.06,0);bx(crane,.12,.012,.02,pm,-.17,.03,0);
  anim.crane=function(t){if(!inRoom('archive'))return;crane.rotation.y=t*.5;w1.rotation.x=.5+Math.sin(t*3)*.12;w2.rotation.x=-.5-Math.sin(t*3)*.12;};
  hit('h37_crane',-8.6,2.2,6.4,.7,function(){sfx('pick');tone(1100,1500,.2,'sine',.04);say(['🕊️ ציפור אוריגמי תלויה מהתקרה. מישהו קיפל אותה מדף ארכיון ישן.','🕊️ על כנף הציפור כתוב בעט זעיר: "משאלה אחת לחנוכה".']);});
  reg('archive_crane','archive');}catch(e){ERR('crane',e);}
/* 5. תיקון חפיפה (exit_r): העציץ ב-(-4.8,2.6) חפף לבלונים ב-(-5.2,2.8) ולמנורה; מזיזים אותו לפינה פנויה */
try{var mv5=0;scene.children.forEach(function(o){if(!mv5&&o.type==='Group'&&!o.userData.g14&&o.children.length===7&&Math.abs(o.position.x+4.8)<.02&&Math.abs(o.position.z-2.6)<.02&&Math.abs(o.position.y)<.02){o.position.set(-6.9,0,2.7);mv5=1;}});
  if(mv5)reg('fix_exit_r_plant_overlap','exit_r');else ERR('fix','plant not found');}catch(e){ERR('fix',e);}

var AL=Object.keys(anim).map(function(k){return anim[k];});
if(AL.length)C.winAnim.push(function(t){for(var i=0;i<AL.length;i++)AL[i](t);});
});
