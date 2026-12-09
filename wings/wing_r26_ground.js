/* wing_r26_ground (ריצה 24): קומת הקרקע. 2 משחקי חדר (pool_b "פנסי הבריכה" כיבוי רשת 3x3, exit_r "חלוקת המזוודות" איזון שני קרונות; מתחלפים עם הקיים, CASTLE.r26force כופה)
   + ג'ריקן דלק (garage), כן קריאה עם ספר (archive), דגל מתנופף (tower), כיסא מציל עם משרוקית (pool_b). בלי אורות חדשים, גאומטריות משותפות, אנימציה אחת. */
addWing('r26_ground',function(C){
var T=C.THREE,scene=C.scene,PI=Math.PI,MC={},A=[];
function F(id){(C.feats=C.feats||[]).push('r26:ground:'+id);C.feat=C.feat||{};}
function ERR(n,e){console.error('r26_ground '+n+': '+(e&&e.stack?e.stack:e));}
function M(h,r,m){var k=h+'_'+r+'_'+m;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0}));}
var UB=new T.BoxGeometry(1,1,1),US=new T.SphereGeometry(1,10,8),UC=new T.CylinderGeometry(1,1,1,12);
function bx(g,w,h,d,m,x,y,z){var o=new T.Mesh(UB,m);o.scale.set(w,h,d);o.position.set(x,y,z);g.add(o);return o;}
function sp(g,rx,ry,rz,m,x,y,z){var o=new T.Mesh(US,m);o.scale.set(rx,ry,rz);o.position.set(x,y,z);g.add(o);return o;}
function cy(g,rt,h,m,x,y,z){var o=new T.Mesh(UC,m);o.scale.set(rt,h,rt);o.position.set(x,y,z);g.add(o);return o;}
function grp(x,y,z,ry){var o=new T.Group();o.position.set(x,y,z);o.rotation.y=ry||0;o.userData.g14=1;scene.add(o);return o;}
var AC=null;
function tone(f0,f1,dur,type,vol){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(vol||.1,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+.02);}catch(e){}}
function hit(name,x,y,z,r,fn){C.items[name]=fn;C.mkHit(name,x,y,z,r);}
function reg(key,room){F(key);C.feat['ground_r26_'+key]=room;}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function rnd(n){return Math.floor(Math.random()*n);}
function sfx(k){try{C.sfx&&C.sfx(k);}catch(e){}}
var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.3);background:rgba(255,255,255,.1);color:#fff;font-size:20px;cursor:pointer;touch-action:manipulation;';
function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}

/* ===== משחקי חדר (מתחלפים 50/50 עם הקיים; C.r26force=true כופה את החדש) ===== */
var last={};
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],cur=null;
  var f=function(box,done){
    if(old&&!C.r26force&&Math.random()<.5){cur=old;return old(box,done);}
    var g={dead:false,won:false,timers:[]};
    if(last[id]){last[id].dead=true;last[id].timers.forEach(clearTimeout);}last[id]=g;cur=null;
    g.later=function(f2,ms){var t=setTimeout(function(){if(!g.dead&&box.isConnected)f2();},ms);g.timers.push(t);return t;};
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
    fn(box,g);};
  f.roomId=id;f.isR26=true;
  f.solveForTest=function(box){if(cur&&cur!==f&&cur.solveForTest){return cur.solveForTest(box);}var g=last[id];if(g&&g.solve)g.solve(box);};
  C.roomGames[id]=f;reg(key,id);
}
/* מרפסת בריכה כחולה: פנסי הבריכה. רשת 3x3; לחיצה הופכת את הפנס ואת שכניו; מכבים את כולם */
try{variant('pool_b','pool_lamps',function(box,g){
  head(box,'💡 פנסי הבריכה','כל לחיצה מחליפה את הפנס ואת שכניו (למעלה, למטה, ימין, שמאל). כבו את כל הפנסים.');
  var on=[],cells=[],i,pr=[];
  function nb(k){var r=Math.floor(k/3),c=k%3,o=[k];if(r>0)o.push(k-3);if(r<2)o.push(k+3);if(c>0)o.push(k-1);if(c<2)o.push(k+1);return o;}
  function lit(){return on.filter(function(v){return v;}).length;}
  do{on=[0,0,0,0,0,0,0,0,0];pr=[];for(i=0;i<9;i++)if(Math.random()<.5){pr.push(i);nb(i).forEach(function(q){on[q]^=1;});}}while(lit()<3);
  var st=el('div','text-align:center;font-size:16px;min-height:24px;margin-bottom:6px','',box);
  var grid=el('div','display:grid;grid-template-columns:repeat(3,72px);gap:10px;justify-content:center;direction:ltr',null,box);
  function paint(){for(var k=0;k<9;k++){cells[k].style.background=on[k]?'#ffd24a':'#243a5a';cells[k].style.boxShadow=on[k]?'0 0 14px #ffd24a':'none';cells[k].textContent=on[k]?'💡':'';}st.textContent='פנסים דולקים: '+lit();}
  function press(k){nb(k).forEach(function(q){on[q]^=1;});paint();tone(300+k*40,360+k*40,.08,'triangle',.05);if(lit()===0){st.textContent='🎉 כל הפנסים כבויים!';sfx('ok');g.later(function(){g.win('כיביתם את כל פנסי הבריכה.');},400);}}
  for(i=0;i<9;i++)(function(k){var b=el('button',BTN+'width:72px;height:72px;font-size:30px;transition:background .15s','',grid);b.setAttribute('aria-label','פנס '+(k+1));cells.push(b);b.onclick=function(){if(g.won)return;sfx('pick');press(k);};})(i);
  paint();
  g.solve=function(){pr.forEach(function(k){if(!g.won)cells[k].click();});};
});}catch(e){ERR('game pool_b',e);}
/* יציאת האדומים: חלוקת המזוודות. שש מזוודות במשקלים שונים; מחלקים לשני קרונות כך שהמשקל שווה */
try{variant('exit_r','exit_suitcases',function(box,g){
  head(box,'🧳 חלוקת המזוודות','חלקו את המזוודות בין שני הקרונות כך שמשקל הקרון הימני שווה למשקל השמאלי. לחיצה על מזוודה מעבירה אותה לקרון השני.');
  var w=[],side=[0,0,0,0,0,0],btn=[],i,sum,d,e,f2;
  do{w=[];for(i=0;i<5;i++)w.push(3+rnd(10));sum=w[0]+w[1]+w[2];d=w[3];e=w[4];f2=sum-d-e;}while(f2<2||f2>14);
  w=[w[0],w[1],w[2],d,e,f2];
  var perm=[0,1,2,3,4,5];for(i=5;i>0;i--){var j=rnd(i+1),t=perm[i];perm[i]=perm[j];perm[j]=t;}
  var W=perm.map(function(k){return w[k];}),sol=perm.map(function(k){return k<3?0:1;});
  var st=el('div','text-align:center;font-size:16px;min-height:24px;margin-bottom:6px','',box);
  var cols=el('div','display:flex;gap:12px;justify-content:center;direction:ltr;align-items:flex-start',null,box);
  var cA=el('div','min-width:120px;min-height:150px;border:2px dashed rgba(255,255,255,.35);border-radius:12px;padding:6px;display:flex;flex-direction:column;gap:6px;align-items:center',null,cols);
  var cB=el('div','min-width:120px;min-height:150px;border:2px dashed rgba(255,255,255,.35);border-radius:12px;padding:6px;display:flex;flex-direction:column;gap:6px;align-items:center',null,cols);
  var tA=el('div','font-size:14px',null,cA),tB=el('div','font-size:14px',null,cB);
  function tot(s){var n=0;for(var k=0;k<6;k++)if(side[k]===s)n+=W[k];return n;}
  function check(){var a=tot(0),b=tot(1);tA.textContent='קרון שמאל: '+a+' ק"ג';tB.textContent='קרון ימין: '+b+' ק"ג';
    for(var k=0;k<6;k++)(side[k]?cB:cA).appendChild(btn[k]);
    if(a===b&&a>0&&!g.won){st.textContent='🎉 הקרונות מאוזנים!';sfx('ok');g.later(function(){g.win('חילקתם את המזוודות באיזון מושלם.');},400);}else if(!g.won)st.textContent=a===b?'':'הפרש: '+Math.abs(a-b)+' ק"ג';}
  for(i=0;i<6;i++)(function(k){var b=el('button',BTN+'width:96px;min-height:44px;font-size:18px','🧳 '+W[k],null);b.setAttribute('aria-label','מזוודה '+W[k]+' קילו');btn.push(b);
    b.onclick=function(){if(g.won)return;side[k]^=1;sfx('pick');check();};})(i);
  check();
  g.solve=function(){sol.forEach(function(s,k){side[k]=s;});check();};
});}catch(e){ERR('game exit_r',e);}

/* ===== חפצים ===== */
var anim={};
/* 1. מוסך: ג'ריקן דלק אדום עם משפך; לחיצה = "ריק" */
try{var jg=grp(7.1,0,5.9,PI/6),jm=M(0xc4302b,.55,.1);
  bx(jg,.34,.5,.16,jm,0,.25,0);bx(jg,.2,.05,.16,jm,-.05,.53,0);bx(jg,.08,.14,.05,M(0x222222,.6),-.1,.6,0);cy(jg,.035,.1,M(0xe8c020,.5),.1,.57,0);
  bx(jg,.3,.02,.17,M(0x8a1f1b,.6),0,.3,0);
  var fn2=new T.Mesh(new T.ConeGeometry(.12,.16,10,1,true),M(0xb8b8c0,.35,.7));fn2.position.set(.3,.08,.05);fn2.rotation.x=PI;jg.add(fn2);
  hit('h26_jerrycan',7.1,.4,5.9,.7,function(){sfx('pick');tone(160,90,.2,'square',.04);C.toast(['⛽ ג׳ריקן דלק: מרים, מנער... ריק. מישהו שתה הכול.','⛽ על הג׳ריקן כתוב: "לא לשימוש בסופגניות".'][rnd(2)]);});
  reg('garage_jerrycan','garage');}catch(e){ERR('jerrycan',e);}
/* 2. ארכיון: כן קריאה עם ספר פתוח; לחיצה = דף מתהפך */
try{var lg=grp(-9.6,0,5.5,PI),pg;
  cy(lg,.2,.04,M(0x4a3020,.8),0,.02,0);cy(lg,.04,.95,M(0x5a3c24,.8),0,.5,0);
  var tp=bx(lg,.5,.03,.36,M(0x5a3c24,.8),0,1.0,0);tp.rotation.x=-.4;
  var bk=new T.Group();bk.position.set(0,1.04,0);bk.rotation.x=-.4;lg.add(bk);
  bx(bk,.4,.02,.28,M(0x7a1e1e,.7),0,0,0);bx(bk,.19,.015,.25,M(0xf0e8d0,.9),-.1,.02,0);bx(bk,.19,.015,.25,M(0xf0e8d0,.9),.1,.02,0);
  pg=new T.Group();pg.position.set(0,.03,0);bk.add(pg);bx(pg,.19,.01,.24,M(0xe8dfc0,.9),.095,0,0);
  var pgOpen=false;
  hit('h26_lectern',-9.6,1.0,5.5,.8,function(){pgOpen=!pgOpen;pg.rotation.z=pgOpen?PI-.12:0;pg.position.x=0;sfx('pick');tone(500,300,.1,'sine',.03);C.toast(['📖 הספר פתוח בעמוד אחד בלבד: "לא לגעת בנרות."','📖 הדף מתהפך ונחשף ציור של סביבון. אין שום רמז, רק סביבון.'][rnd(2)]);});
  reg('archive_lectern','archive');}catch(e){ERR('lectern',e);}
/* 3. מגדל: דגל חנוכה מתנופף על מוט */
try{var dg=grp(-2.7,0,-11.4,0),cl;
  cy(dg,.03,2.4,M(0x8a8a92,.4,.7),0,1.2,0);sp(dg,.05,.05,.05,M(0xd4af37,.3,.8),0,2.43,0);
  var ft=C.canvasTex(128,80,function(c,w,h){c.fillStyle='#1b3f9a';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.fillRect(0,6,w,6);c.fillRect(0,h-12,w,6);c.strokeStyle='#fff';c.lineWidth=3;c.beginPath();c.moveTo(w/2,18);c.lineTo(w/2+16,h/2+8);c.lineTo(w/2-16,h/2+8);c.closePath();c.stroke();c.beginPath();c.moveTo(w/2,h-22);c.lineTo(w/2+16,h/2-8);c.lineTo(w/2-16,h/2-8);c.closePath();c.stroke();});
  cl=new T.Group();cl.position.set(.03,2.1,0);dg.add(cl);
  var cm=new T.Mesh(new T.PlaneGeometry(.7,.44),new T.MeshStandardMaterial({map:ft,roughness:.9,side:T.DoubleSide}));cm.position.set(.35,-.22,0);cl.add(cm);
  anim.flag=function(t){cl.rotation.y=Math.sin(t*2.1)*.22;cl.rotation.z=Math.sin(t*1.3)*.03;};
  hit('h26_flag',-2.7,1.6,-11.4,.8,function(){sfx('pick');tone(250,400,.2,'triangle',.04);C.toast(['🚩 דגל חנוכה מתנופף במגדל: "הנרות לא יכבו!"','🚩 הדגל מתנופף חזק. כנראה מישהו פתח חלון במגדל.'][rnd(2)]);});
  reg('tower_flag','tower');}catch(e){ERR('flag',e);}
/* 4. מרפסת בריכה כחולה: כיסא מציל גבוה עם משרוקית */
try{var cg=grp(5.0,0,-5.0,PI),wd=M(0xf2f2ee,.7);cg.scale.setScalar(.7);
  [[-.3,-.25],[.3,-.25],[-.3,.25],[.3,.25]].forEach(function(p){bx(cg,.06,1.5,.06,wd,p[0],.75,p[1]);});
  bx(cg,.7,.05,.6,wd,0,1.5,0);bx(cg,.7,.55,.04,wd,0,1.8,-.28);bx(cg,.04,.2,.5,wd,-.32,1.65,0);bx(cg,.04,.2,.5,wd,.32,1.65,0);
  bx(cg,.5,.04,.05,M(0xe5484d,.6),0,.5,-.26);bx(cg,.5,.04,.05,wd,0,.9,.26);
  var um=new T.Mesh(new T.ConeGeometry(.6,.3,10),M(0xe5484d,.7));um.position.set(0,2.75,0);cg.add(um);cy(cg,.015,1.0,M(0x888890,.4,.6),0,2.3,-.2);
  hit('h26_lifeguard',5.0,1.1,-5.0,.9,function(){sfx('pick');tone(1800,2200,.15,'sine',.05);setTimeout(function(){tone(2200,1800,.25,'sine',.05);},180);C.toast(['🏊 כיסא מציל: "פיפ! אסור לרוץ ליד הבריכה!"','🏊 המציל ירד לשתות קפה. המשרוקית נשארה כאן.'][rnd(2)]);});
  reg('pool_b_lifeguard','pool_b');}catch(e){ERR('lifeguard',e);}

var AL=Object.keys(anim).map(function(k){return anim[k];});
if(AL.length)C.winAnim.push(function(t){for(var i=0;i<AL.length;i++)AL[i](t);});
});
