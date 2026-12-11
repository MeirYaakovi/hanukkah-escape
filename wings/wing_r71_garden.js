/* wing_r71_garden: ריצה 71 - הגן. 2 משחקים (g_pond מעבורת, g_veg קקורסו; 50/50, CASTLE.r71force) + 5 עצמים. */
addWing('r71_garden', function(C){
try{
var T=C.THREE,PI=Math.PI,inG=false,hits=[],gt=0;
var grp=new T.Group();grp.visible=false;C.scene.add(grp);grp.userData.r71=1;
var MC={};function M(c,r,m){var k=c+'_'+r+'_'+(m||0);return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:c,roughness:r==null?.85:r,metalness:m||0}));}
function mesh(par,geo,mat,x,y,z){var m=new T.Mesh(geo,mat);m.position.set(x,y,z);par.add(m);return m;}
var GB=new T.BoxGeometry(1,1,1),GS=new T.SphereGeometry(1,8,6),GC8=new T.CylinderGeometry(1,1,1,8),GCN=new T.ConeGeometry(1,1,8);
function Bx(par,w,h,d,mat,x,y,z){var m=mesh(par,GB,mat,x,y,z);m.scale.set(w,h,d);return m;}
function El(par,rx,ry,rz,mat,x,y,z){var m=mesh(par,GS,mat,x,y,z);m.scale.set(rx,ry,rz);return m;}
function Cy(par,rt,h,mat,x,y,z){var m=mesh(par,GC8,mat,x,y,z);m.scale.set(rt,h,rt);return m;}
function Cn(par,r,h,mat,x,y,z){var m=mesh(par,GCN,mat,x,y,z);m.scale.set(r,h,r);return m;}
function G(x,y,z,ry){var g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry||0;grp.add(g);return g;}
function hit(name,x,y,z,r){var h=C.mkHit(name,x,y,z,r);h.visible=false;hits.push(h);return h;}
var cp={x:0,z:0};function anim(x,z,f){C.winAnim.push(function(t){gt=t;if(inG&&Math.abs(cp.x-x)<10&&Math.abs(cp.z-z)<10)f(t);});}
var AC=null;
function tone(f,d,type,v,delay){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),n=AC.createGain(),t0=AC.currentTime+(delay||0);o.type=type||'sine';o.frequency.value=f;n.gain.setValueAtTime(v||.06,t0);n.gain.exponentialRampToValueAtTime(.0005,t0+d);o.connect(n);n.connect(AC.destination);o.start(t0);o.stop(t0+d+.02);}catch(e){}}
var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
trk.onBeforeRender=function(rd,sc,cam){cp.x=cam.position.x;cp.z=cam.position.z;var on=cam.position.x>12.8&&cam.position.z>-12&&cam.position.z<37;if(on!==inG){inG=on;grp.visible=on;hits.forEach(function(h){h.visible=on;});}};
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function head(box,title,sub){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;text-align:center;margin:4px 0',title,box);el('div','font-size:14px;opacity:.85;text-align:center;margin-bottom:8px;line-height:1.4',sub,box);return el('div','text-align:center;font-size:15px;min-height:22px;margin:6px 0',null,box);}
var BT='border-radius:14px;border:2px solid rgba(255,255,255,.3);color:#fff;cursor:pointer;touch-action:manipulation;padding:0;';
function F60(key,room){C.feat=C.feat||{};C.feat['garden_r71_'+key]=room;C.feats=C.feats||[];C.feats.push('r71:garden-'+key);}
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}last=g;
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r71force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  nf.roomId=id;nf.isR24=true;nf.isR71=true;C.r71games=C.r71games||{};C.r71games[id]=nf;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=nf;F60('game_'+key,id);
}




/* משחק 1. g_pond: "מעבורת האגם" - שועל, ברווז ושק תירס חוצים באגם בסירה קטנה. הסירה מכילה את הנוסע ועוד אחד */
variant('g_pond','ferry-cross',function(box,g){
  var IT=[{e:'🦊',n:'השועל'},{e:'🦆',n:'הברווז'},{e:'🌽',n:'שק התירס'}],side=[0,0,0],fs=0,moves=0;
  head(box,'⛵ מעבורת האגם','העבירו את השועל, הברווז ושק התירס לגדה השנייה. בסירה יש מקום לנוסע אחד בלבד. אם תשאירו בגדה בלי השגחה את השועל עם הברווז, או את הברווז עם התירס, יקרה אסון.');
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:40px;direction:rtl;line-height:1.4',null,box);
  var row=el('div','display:flex;direction:ltr;justify-content:center;gap:6px;margin:8px 0',null,box);
  var bk=[el('div','width:112px;min-height:150px;border-radius:12px;background:#4a6a2a;padding:6px;display:flex;flex-direction:column;gap:6px;align-items:center',null,row),
    el('div','width:52px;border-radius:12px;background:#2a5a8a;display:flex;align-items:center;font-size:30px;justify-content:center',null,row),
    el('div','width:112px;min-height:150px;border-radius:12px;background:#4a6a2a;padding:6px;display:flex;flex-direction:column;gap:6px;align-items:center',null,row)];
  var bt=el('div','width:100%;text-align:center',null,bk[1]);
  var alone=el('button',BT+'display:block;margin:6px auto;padding:10px 16px;font-size:16px;background:#3a5a8a',null,box);
  alone.textContent='⛵ חצו בלי נוסע';
  function bad(s){var o=1-s,a=[];for(var i=0;i<3;i++)if(side[i]===o)a.push(i);
    if(a.indexOf(0)>=0&&a.indexOf(1)>=0)return 'השועל אכל את הברווז. נסו סדר אחר.';
    if(a.indexOf(1)>=0&&a.indexOf(2)>=0)return 'הברווז אכל את התירס. נסו סדר אחר.';return '';}
  function render(){bk.forEach(function(b,i){if(i!==1)b.textContent='';});bt.textContent='';
    var f=el('div','font-size:34px;margin:2px 0','🧑‍🌾',bk[fs?2:0]);
    IT.forEach(function(it,i){var b=el('button',BT+'width:60px;height:52px;font-size:28px;background:#6a4a2a',it.e,bk[side[i]?2:0]);b.onclick=function(){go(i);};});
    bt.textContent='🌊';bk[1].style.justifyContent=fs?'flex-end':'flex-start';bk[1].style.paddingTop='60px';bt.style.fontSize='26px';
    f.style.opacity='1';}
  function go(i){if(g.won)return;if(i!=null&&side[i]!==fs){st.textContent='הנוסע חייב להיות באותה גדה כמו האיכר.';C.sfx('bad');return;}
    var ns=1-fs,old=side.slice(),ofs=fs;if(i!=null)side[i]=ns;fs=ns;var m=bad(fs);
    if(m){side=old;fs=ofs;st.textContent=m;C.sfx('bad');render();return;}
    moves++;C.sfx('chat');st.textContent=i!=null?'האיכר מוביל את '+IT[i].n+' ל'+(ns?'גדה הימנית':'גדה השמאלית')+'.':'האיכר חוצה לבד.';render();
    if(side[0]&&side[1]&&side[2])g.tm.push(setTimeout(function(){g.win('כולם בגדה השנייה, שלמים ובריאים, אחרי '+moves+' חציות. הברווזים שבאגם מוחאים כפיים.');},500));}
  alone.onclick=function(){go(null);};
  render();
  g.solve=function(){side=[1,1,1];fs=1;render();g.win('כולם עברו.');};
});

/* משחק 2. g_veg: "ערוגות המשקל" - קקורסו 5x5. ערוגה בעמודה k שווה k, ובשורה k שווה k. בכל שורה ועמודה הסכום חייב להתאים */
variant('g_veg','kakurasu-beds',function(box,g){
  var N=5,sol,rs,cs,sel;
  function mk(){sol=[];sel=[];rs=[];cs=[];for(var r=0;r<N;r++){sol.push([]);sel.push([0,0,0,0,0]);for(var c=0;c<N;c++)sol[r].push(Math.random()<.5?1:0);}
    for(var r=0;r<N;r++){var s=0;for(var c=0;c<N;c++)s+=sol[r][c]*(c+1);if(!s){sol[r][r]=1;}}
    for(var c=0;c<N;c++){var s=0;for(var r=0;r<N;r++)s+=sol[r][c]*(r+1);if(!s){sol[c][c]=1;}}
    for(var r=0;r<N;r++){var s=0;for(var c=0;c<N;c++)s+=sol[r][c]*(c+1);rs.push(s);}
    for(var c=0;c<N;c++){var s=0;for(var r=0;r<N;r++)s+=sol[r][c]*(r+1);cs.push(s);}}
  mk();
  head(box,'🥕 ערוגות המשקל','בחרו ערוגות כך שבכל שורה, סכום מספרי העמודות של הערוגות הנבחרות יהיה המספר שבצד, ובכל עמודה סכום מספרי השורות יהיה המספר שבתחתית.');
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:22px;direction:rtl',null,box);
  var gr=el('div','display:grid;grid-template-columns:repeat(6,40px);gap:3px;justify-content:center;direction:ltr;margin:8px 0',null,box),cells=[],rl=[],cl=[];
  for(var c=0;c<N;c++)el('div','text-align:center;color:#9ac;font-size:13px;padding-top:2px',String(c+1),gr);el('div','',null,gr);
  for(var r=0;r<N;r++){cells.push([]);for(var c=0;c<N;c++)(function(r,c){var b=el('button',BT+'width:40px;height:40px;font-size:24px;background:#3a2a1a',null,gr);b.onclick=function(){if(g.won)return;sel[r][c]^=1;paint();C.sfx('chat');chk();};cells[r].push(b);})(r,c);
    rl.push(el('div','display:flex;align-items:center;justify-content:center;font-size:17px;color:#ffe9b0;font-weight:bold',null,gr));}
  for(var c=0;c<N;c++)cl.push(el('div','text-align:center;font-size:17px;color:#ffe9b0;font-weight:bold;padding-top:2px',null,gr));
  function sums(){var a=[],b=[];for(var r=0;r<N;r++){var s=0;for(var c=0;c<N;c++)s+=sel[r][c]*(c+1);a.push(s);}for(var c=0;c<N;c++){var s=0;for(var r=0;r<N;r++)s+=sel[r][c]*(r+1);b.push(s);}return [a,b];}
  function ok(){var s=sums();for(var i=0;i<N;i++)if(s[0][i]!==rs[i]||s[1][i]!==cs[i])return false;return true;}
  function paint(){var s=sums();for(var r=0;r<N;r++){for(var c=0;c<N;c++){cells[r][c].textContent=sel[r][c]?'🥕':'';cells[r][c].style.background=sel[r][c]?'#7a5a2a':'#3a2a1a';}
      rl[r].textContent=(s[0][r]===rs[r]?'✓ ':'')+rs[r];rl[r].style.color=s[0][r]===rs[r]?'#8f8':s[0][r]>rs[r]?'#f88':'#ffe9b0';}
    for(var c=0;c<N;c++){cl[c].textContent=(s[1][c]===cs[c]?'✓ ':'')+cs[c];cl[c].style.color=s[1][c]===cs[c]?'#8f8':s[1][c]>cs[c]?'#f88':'#ffe9b0';}}
  function chk(){if(ok())g.tm.push(setTimeout(function(){g.win('כל הסכומים מתאימים. הגזרים נשתלו בדיוק במשקל הנכון, והדחליל סימן וי.');},400));}
  paint();
  g.solve=function(){for(var r=0;r<N;r++)for(var c=0;c<N;c++)sel[r][c]=sol[r][c];paint();if(ok())g.win('הערוגות מאוזנות.');};
});

/* 3. g_pond: סירת משוטים מעץ קשורה בחבל, מתנדנדת; בלחיצה המשוטים חותרים */
(function(){
  var X=41.6,Z=-3.2,g=G(X,0,Z,.5),wd=M(0x8a5a2e,.9),wd2=M(0x5a3a1e,.9),pt=M(0x2a6a8a,.7),rp=M(0xc8b080,.95),k0=0;
  var bt=new T.Group();bt.position.y=.1;g.add(bt);
  El(bt,.95,.2,.4,wd,0,0,0);El(bt,.84,.17,.31,wd2,0,.07,0);
  Bx(bt,.08,.04,.6,wd,-.15,.17,0);Bx(bt,.08,.04,.6,wd,.3,.17,0);Bx(bt,1.7,.02,.06,pt,0,.08,.38).scale.y=.5;
  var oars=[];[-1,1].forEach(function(s){var o=new T.Group();o.position.set(0,.2,s*.36);bt.add(o);var sh=Cy(o,.018,1.0,wd2,0,0,s*.4);sh.rotation.x=PI/2;Bx(o,.2,.015,.1,wd,0,0,s*.9);oars.push(o);});
  var rg=new T.Mesh(new T.RingGeometry(.9,1,20),new T.MeshBasicMaterial({color:0xdff3ff,transparent:true,opacity:.35,depthWrite:false,side:2}));rg.rotation.x=-PI/2;rg.position.set(0,.06,0);g.add(rg);rg.visible=false;
  Cy(g,.03,.5,wd2,-1.1,.25,.2);var cd=Cy(g,.012,.9,rp,-.7,.3,.1);cd.rotation.z=1.3;
  C.items.g71_rowboat=function(){k0=gt+4;C.sfx('chat');C.toast('🚣 הסירה יוצאת לחתירה קצרה וחוזרת לחבל. המשוטים מתיזים טיפות, והברווזים לא מתרשמים.');tone(300,.15,'sine',.03);tone(260,.15,'sine',.03,.5);tone(300,.15,'sine',.03,1);tone(260,.15,'sine',.03,1.5);};
  hit('g71_rowboat',X,.4,Z,.9);
  anim(X,Z,function(t){var q=Math.max(0,(k0-t)/4);bt.position.y=.1+Math.sin(t*1.3)*.02;bt.rotation.z=Math.sin(t*1.1)*.03+q*Math.sin(t*4)*.04;bt.rotation.x=Math.sin(t*.9)*.02;
    oars.forEach(function(o,i){o.rotation.y=q>0?Math.sin(t*3+i*.3)*.5*Math.min(1,q):0;o.rotation.z=q>0?Math.cos(t*3)*.12:0;});
    rg.visible=q>0;if(q>0){var u=(t*.5)%1;rg.scale.setScalar(.6+u*1.3);rg.material.opacity=.35*(1-u);}});
  F60('rowboat','g_pond');
})();

/* 4. g_rose: ערימת עלי שלכת; בלחיצה העלים מתעופפים ונוחתים מחדש */
(function(){
  var X=22.6,Z=-.5,g=G(X,0,Z,0),cols=[0xc8501a,0xe0a020,0x9a3a1a,0xb87a20],k0=0;
  var pile=new T.Group();g.add(pile);
  for(var i=0;i<9;i++){var a=i*2.4,d=.1+.28*(i%3)*.8;El(pile,.3,.09,.2,M(cols[i%4],.9),Math.cos(a)*d,.06+(i%3)*.03,Math.sin(a)*d).rotation.y=a;}
  El(pile,.45,.18,.4,M(0xb8661a,.95),0,.1,0);
  var lv=[];for(var i=0;i<12;i++){var l=El(g,.07,.008,.045,M(cols[i%4],.8),0,-5,0);lv.push(l);}
  C.items.g71_leafpile=function(){k0=gt+3;C.sfx('chat');C.toast('🍂 ערימת העלים מתפזרת ברוח קטנה, ואחר כך מתכנסת בחזרה. הגנן מבטיח שהוא אוסף אותה כבר שבוע.');tone(500,.1,'triangle',.02);tone(650,.1,'triangle',.02,.1);tone(420,.15,'triangle',.02,.25);};
  hit('g71_leafpile',X,.25,Z,.7);
  anim(X,Z,function(t){var q=Math.max(0,(k0-t)/3);pile.scale.set(1,1-q*.25,1);pile.rotation.y=q*Math.sin(t*5)*.05;
    for(var i=0;i<12;i++){if(q<=0){lv[i].position.y=-5;continue;}var u=1-q,a=i*.52+t*.5,d=.25+u*1.0+(i%3)*.15,h=Math.sin(Math.min(1,u*1.2)*PI)*(.5+.1*(i%4));lv[i].position.set(Math.cos(a)*d,.05+h,Math.sin(a)*d);lv[i].rotation.set(t*3+i,t*2,i);}});
  F60('leafpile','g_rose');
})();

/* 5. g_stable: מחבצת חמאה מעץ - המקבת עולה ויורדת, וטיפת חלב נוטפת */
(function(){
  var X=27.3,Z=20.6,g=G(X,0,Z,0),wd=M(0x9a6a36,.9),bd=M(0x4a4a50,.5,.6),wh=M(0xf8f4e8,.5),k0=0;
  var br=Cy(g,.24,.7,wd,0,.35,0);br.scale.set(.24,.7,.24);Cy(g,.26,.03,bd,0,.15,0);Cy(g,.255,.03,bd,0,.55,0);Cy(g,.22,.03,bd,0,.7,0);
  var lid=Cy(g,.2,.03,wd,0,.74,0);
  var pl=new T.Group();pl.position.set(0,.74,0);g.add(pl);Cy(pl,.02,.9,wd,0,.45,0);Cy(pl,.08,.03,wd,0,.95,0);
  var dr=El(g,.025,.035,.025,wh,.2,.5,0);dr.visible=false;
  Bx(g,.5,.05,.4,M(0x6a4a26,.9),.5,.03,.1);
  var mg=Cy(g,.07,.12,M(0xd8d0c0,.7),.5,.11,.1);
  C.items.g71_churn=function(){k0=gt+4;C.sfx('chat');C.toast('🥛 מחבצת החמאה: למעלה, למטה, למעלה, למטה. אחרי שעה יוצאת חמאה, והחלב עדיין מעמיד פנים שלא קרה כלום.');tone(140,.12,'sine',.05);tone(140,.12,'sine',.05,.5);tone(140,.12,'sine',.05,1);tone(140,.12,'sine',.05,1.5);};
  hit('g71_churn',X,.6,Z,.7);
  anim(X,Z,function(t){var q=Math.max(0,(k0-t)/4);pl.position.y=.74+(q>0?(.5+.5*Math.sin(t*6.3))*.28:0);pl.rotation.z=q>0?Math.sin(t*3)*.03:0;
    dr.visible=q>0;if(q>0){var u=(t*1.4)%1;dr.position.set(.22,.62-u*.5,0);}});
  F60('churn','g_stable');
})();

/* 6. g_green: מדחום חממה על עמוד, הכספית עולה ויורדת לאט */
(function(){
  var X=15.8,Z=19.0,g=G(X,0,Z,PI/2),wd=M(0x6a4a26,.9),bd=M(0xf4efe0,.8),red=M(0xd02a2a,.4),k0=0;
  Bx(g,.07,1.5,.07,wd,0,.75,0);Bx(g,.22,.8,.04,bd,0,1.2,.06);
  Bx(g,.05,.62,.02,M(0xffffff,.2),0,1.27,.09);
  El(g,.06,.06,.04,red,0,.86,.09);
  var hg=Bx(g,.03,1,.015,red,0,.96,.1);
  for(var i=0;i<7;i++)Bx(g,.07,.008,.01,M(0x2a2a2a,.9),.1,.98+i*.09,.09);
  C.items.g71_thermo=function(){k0=gt+4;C.sfx('chat');C.toast('🌡️ המדחום מזנק למעלה ואז צונח בחזרה. בחממה חם, ובחוץ חנוכה, ושניהם נכונים.');tone(400,.1,'sine',.03);tone(600,.1,'sine',.03,.15);tone(800,.1,'sine',.03,.3);tone(500,.3,'sine',.03,2);};
  hit('g71_thermo',X,1.2,Z,.6);
  anim(X,Z,function(t){var q=Math.max(0,(k0-t)/4),v=.3+.15*Math.sin(t*.2)+(q>0?Math.sin(Math.min(1,(4-q)/2)*PI/2)*.5*Math.min(1,q*2):0);var h=.05+v*.5;hg.scale.y=h;hg.position.y=.86+h/2;});
  F60('thermo','g_green');
})();

/* 7. g_court: לוח מודעות מקלף עם דפים שמתנפנפים בלחיצה */
(function(){
  var X=14.2,Z=11.0,g=G(X,0,Z,PI/2),wd=M(0x6a4a26,.9),cork=M(0xb8864a,.95),k0=0,pp=[];
  Bx(g,.08,1.2,.08,wd,-.6,.6,0);Bx(g,.08,1.2,.08,wd,.6,.6,0);Bx(g,1.4,.9,.05,wd,0,1.25,0);Bx(g,1.3,.8,.04,cork,0,1.25,.03);
  var pc=[0xf8f0d8,0xf0d070,0xa8d0e8,0xf0b0b0,0xf8f0d8];
  for(var i=0;i<5;i++){var p=new T.Group();p.position.set(-.5+i*.25,1.28+(i%2?.1:-.1),.06);g.add(p);var m=Bx(p,.2,.26,.005,M(pc[i],.9),0,0,0);m.position.y=-.13;El(p,.015,.015,.015,M(0xc02020,.5),0,0,.01);pp.push(p);}
  C.items.g71_noticeboard=function(){k0=gt+3;C.sfx('chat');C.toast('📌 לוח המודעות מתנפנף: "מאבד סביבון", "מוצא סביבון", "מוכר סביבון, כמעט חדש". הכול על אותו סביבון.');tone(700,.05,'triangle',.03);tone(500,.05,'triangle',.03,.08);tone(650,.05,'triangle',.03,.16);};
  hit('g71_noticeboard',X+.1,1.2,Z,.9);
  anim(X,Z,function(t){var q=Math.max(0,(k0-t)/3);for(var i=0;i<5;i++){pp[i].rotation.z=Math.sin(t*.7+i)*.02+q*Math.sin(t*14+i*1.7)*.25;pp[i].rotation.x=q*Math.sin(t*11+i)*.3;}});
  F60('noticeboard','g_court');
})();
}catch(e){console.warn('r71_garden',e);}
});
