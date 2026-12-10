/* wing_r29_garden: ריצה 29 - הגן. 2 משחקי חדר חדשים (g_pond דג כבד במאזניים, g_green צ׳ומפ הפרחים; 50/50 מול הקיים, CASTLE.r29force=true כופה) + 5 עצמים (גמד, מריצה, חכה, פעמוני רוח, טלסקופ). הכל גלוי רק בגן; אנימציה רק בגן. */
addWing('r29_garden', function(C){
try{
var T=C.THREE,PI=Math.PI,inG=false,hits=[],gt=0;
var grp=new T.Group();grp.visible=false;C.scene.add(grp);
var MC={};function M(c,r){var k=c+'_'+r;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:c,roughness:r==null?.85:r}));}
function mesh(par,geo,mat,x,y,z){var m=new T.Mesh(geo,mat);m.position.set(x,y,z);par.add(m);return m;}
var GB=new T.BoxGeometry(1,1,1),GS=new T.SphereGeometry(1,8,6),GC8=new T.CylinderGeometry(1,1,1,8),GCN=new T.ConeGeometry(1,1,8);
function Bx(par,w,h,d,mat,x,y,z){var m=mesh(par,GB,mat,x,y,z);m.scale.set(w,h,d);return m;}
function El(par,rx,ry,rz,mat,x,y,z){var m=mesh(par,GS,mat,x,y,z);m.scale.set(rx,ry,rz);return m;}
function Cy(par,rt,h,mat,x,y,z){var m=mesh(par,GC8,mat,x,y,z);m.scale.set(rt,h,rt);return m;}
function Cn(par,r,h,mat,x,y,z){var m=mesh(par,GCN,mat,x,y,z);m.scale.set(r,h,r);return m;}
function G(x,y,z,ry){var g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry||0;grp.add(g);return g;}
function hit(name,x,y,z,r){var h=C.mkHit(name,x,y,z,r);h.visible=false;hits.push(h);return h;}
function anim(f){C.winAnim.push(function(t){gt=t;if(inG)f(t);});}
var AC=null;
function tone(f,d,type,v,delay){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),n=AC.createGain(),t0=AC.currentTime+(delay||0);o.type=type||'sine';o.frequency.value=f;n.gain.setValueAtTime(v||.06,t0);n.gain.exponentialRampToValueAtTime(.0005,t0+d);o.connect(n);n.connect(AC.destination);o.start(t0);o.stop(t0+d+.02);}catch(e){}}
var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
trk.onBeforeRender=function(rd,sc,cam){var on=cam.position.x>12.8&&cam.position.z>-12&&cam.position.z<37;if(on!==inG){inG=on;grp.visible=on;hits.forEach(function(h){h.visible=on;});}};
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function head(box,title,sub){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;text-align:center;margin:4px 0',title,box);el('div','font-size:14px;opacity:.85;text-align:center;margin-bottom:8px;line-height:1.4',sub,box);return el('div','text-align:center;font-size:15px;min-height:22px;margin:6px 0',null,box);}
var BT='border-radius:14px;border:2px solid rgba(255,255,255,.3);color:#fff;cursor:pointer;touch-action:manipulation;padding:0;';
function F29(key,room){C.feat=C.feat||{};C.feat['garden_r29_'+key]=room;C.feats=C.feats||[];C.feats.push('r29:garden-'+key);}
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);});}last=g;
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);});done(why);};
    if(old&&!old.isR29&&!C.r29force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  nf.roomId=id;nf.isR29=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=nf;F29('game_'+key,id);
}


/* 1. g_pond: "הדג הכבד" - 9 דגי קוי, אחד כבד יותר. שני שקילות במאזניים בלבד, ואז מצביעים על הכבד */
variant('g_pond','heavykoi',function(box,g){
  var hv=Math.floor(Math.random()*9),sel=[0,0,0,0,0,0,0,0,0],used=0,done=false;
  var info=head(box,'🐟 הדג הכבד','תשעה דגי קוי נראים זהים, אחד מהם כבד יותר. יש לכם רק 2 שקילות במאזניים. לחצו על דג כדי לשים אותו בצד שמאל, בצד ימין, לסמן אותו כחשוד או להחזיר. אחר כך אשרו את החשוד.');
  var res=el('div','text-align:center;font-size:16px;min-height:24px;margin:4px 0;color:#9fd0ff',null,box);
  var row=el('div','display:grid;grid-template-columns:repeat(3,1fr);gap:6px;direction:ltr;margin:6px 0',null,box),fb=[];
  var LB=['🐟 ','◀ שמאל ','▶ ימין ','❓ חשוד '],BG=['#2a5a7a','#2a7a4a','#7a5a2a','#8a2a60'];
  function paint(){fb.forEach(function(b,i){b.textContent=LB[sel[i]]+(i+1);b.style.background=BG[sel[i]];});info.textContent='שקילות שנותרו: '+(2-used);}
  function cnt(v){return sel.filter(function(x){return x===v;}).length;}
  function setS(i,v){if(v===3)for(var k=0;k<9;k++)if(sel[k]===3)sel[k]=0;sel[i]=v;}
  for(var i=0;i<9;i++)(function(i){var b=el('button',BT+'height:46px;font-size:14px',null,row);fb.push(b);b.onclick=function(){if(g.won)return;setS(i,(sel[i]+1)%4);paint();};})(i);
  var bar=el('div','display:flex;gap:8px;justify-content:center;margin:8px 0',null,box);
  function weigh(){if(g.won)return;if(used>=2){res.textContent='נגמרו השקילות. אשרו חשוד או התחילו מחדש.';return;}
    var l=cnt(1),r=cnt(2);if(!l||l!==r){C.sfx('bad');res.textContent='שמו מספר שווה של דגים בכל צד.';return;}
    var ls=0,rs=0;for(var k=0;k<9;k++){var w=k===hv?2:1;if(sel[k]===1)ls+=w;if(sel[k]===2)rs+=w;}
    used++;C.sfx('pick');res.textContent=ls>rs?'⚖️ הצד השמאלי כבד יותר':rs>ls?'⚖️ הצד הימני כבד יותר':'⚖️ שני הצדדים שווים';
    for(var k2=0;k2<9;k2++)if(sel[k2]!==3)sel[k2]=0;paint();}
  function confirm(){if(g.won)return;var s=sel.indexOf(3);if(s<0){res.textContent='סמנו דג חשוד.';return;}
    if(s===hv)g.win('הדג הכבד נמצא! הקוי מחייך ומתיז עליכם מים בהכרת תודה.');else{C.sfx('bad');used=0;hv=Math.floor(Math.random()*9);sel=[0,0,0,0,0,0,0,0,0];res.textContent='לא זה. הדגים התערבבו, מתחילים מחדש.';paint();}}
  var b1=el('button',BT+'padding:0 16px;height:44px;font-size:15px;background:#2a5a7a','⚖️ שקלו',bar),b2=el('button',BT+'padding:0 16px;height:44px;font-size:15px;background:#8a2a20','✅ אשרו חשוד',bar);
  b1.onclick=weigh;b2.onclick=confirm;paint();
  g.solve=function(){var ws=function(a,b){sel=[0,0,0,0,0,0,0,0,0];a.forEach(function(k){sel[k]=1;});b.forEach(function(k){sel[k]=2;});var u=used;weigh();return res.textContent;};
    used=0;var t=ws([0,1,2],[3,4,5]),grp;if(t.indexOf('שמאל')>=0&&t.indexOf('כבד')>=0)grp=[0,1,2];else if(t.indexOf('הימני')>=0)grp=[3,4,5];else grp=[6,7,8];
    var t2=ws([grp[0]],[grp[1]]),pick=t2.indexOf('השמאלי')>=0?grp[0]:t2.indexOf('הימני')>=0?grp[1]:grp[2];
    sel=[0,0,0,0,0,0,0,0,0];sel[pick]=3;confirm();};
});

/* 2. g_green: "שוקולד הפרחים" (צ׳ומפ) - רשת 3 על 5 פרחים. בכל תור בוחרים פרח ואוכלים אותו ואת כל מה שמימין ומעליו. הפרח השורשי (פינה שמאלית תחתונה) מורעל, מי שנאלץ לקחת אותו מפסיד */
variant('g_green','chomp',function(box,g){
  var COLS=5,ROWS=3,h,busy=false,memo={};
  function key(a){return a.join('');}
  function mv(a,c,r){var n=a.slice();for(var j=c;j<COLS;j++)n[j]=Math.min(n[j],r);return n;}
  function win(a){var k=key(a);if(memo[k]!=null)return memo[k];var w=false;for(var c=0;c<COLS&&!w;c++)for(var r=0;r<a[c];r++){if(c===0&&r===0)continue;if(!win(mv(a,c,r))){w=true;break;}}memo[k]=w;return w;}
  function best(a){for(var c=0;c<COLS;c++)for(var r=0;r<a[c];r++){if(c===0&&r===0)continue;if(!win(mv(a,c,r)))return [c,r];}return null;}
  var info=head(box,'🌸 גינת הפרחים','רשת של פרחים. בוחרים פרח, והוא נעקר יחד עם כל הפרחים שמימינו ומעליו. הפרח המורעל 💀 בפינה שמאלית תחתונה: מי שנאלץ לעקור אותו מפסיד. אתם פותחים, אחר כך תור הגנן.');
  var grid=el('div','display:grid;grid-template-columns:repeat('+COLS+',1fr);gap:5px;direction:ltr;margin:8px auto;max-width:300px',null,box),cells={};
  var fl=['🌷','🌹','🌻','🌼','🌺'];
  for(var r=ROWS-1;r>=0;r--)for(var c=0;c<COLS;c++)(function(c,r){var b=el('button',BT+'height:46px;font-size:22px;background:#2a5a3a',null,grid);cells[c+','+r]=b;b.onclick=function(){play(c,r);};})(c,r);
  function paint(){for(var c=0;c<COLS;c++)for(var r=0;r<ROWS;r++){var b=cells[c+','+r];b.style.visibility=r<h[c]?'visible':'hidden';b.textContent=(c===0&&r===0)?'💀':fl[(c+r)%5];}}
  function reset(m){h=[3,3,3,3,3];busy=false;paint();info.textContent=m||'התור שלכם';}
  function gard(){if(g.won)return;var m=best(h);if(!m){var o=[];for(var c=0;c<COLS;c++)for(var r=0;r<h[c];r++)if(c||r)o.push([c,r]);m=o.length?o[Math.floor(Math.random()*o.length)]:null;}
    if(!m){C.sfx('bad');g.tm.push(setTimeout(function(){reset('הגנן נאלץ לעקור אותו! רגע, זה אתם. מתחילים שוב. רמז: חפשו מהלך שמשאיר צורת L שווה.');},500));return;}
    h=mv(h,m[0],m[1]);paint();C.sfx('pick');busy=false;info.textContent='התור שלכם';
    if(h[0]===1&&h[1]===0&&h[2]===0&&h[3]===0&&h[4]===0){C.sfx('bad');busy=true;g.tm.push(setTimeout(function(){reset('נשארתם עם הפרח המורעל. מתחילים שוב.');},700));}}
  function play(c,r,sync){if(g.won||busy||c>=COLS||r>=h[c])return;if(c===0&&r===0){C.sfx('bad');info.textContent='לא את המורעל! בחרו פרח אחר.';return;}
    h=mv(h,c,r);C.sfx('pick');paint();
    if(h[0]===1&&h[1]===0&&h[2]===0&&h[3]===0&&h[4]===0){g.win('הגנן נאלץ לעקור את הפרח המורעל. הגינה שלכם, והחממה מריחה מצוין.');return;}
    busy=true;info.textContent='תור הגנן...';if(sync)gard();else g.tm.push(setTimeout(gard,600));}
  reset();
  g.solve=function(){var n=0;while(!g.won&&n++<40){busy=false;var m=best(h);if(!m)break;play(m[0],m[1],true);}};
});

/* 3. g_rose: גמד גן מנופף. לחיצה: מנופף בהתלהבות */
(function(){
  var X=17.0,Z=-7.8,g=G(X,0,Z,0),rd=M(0xc82a20,.7),bl=M(0x2a5aa0,.7),sk=M(0xf0c8a0,.7),wh=M(0xf4f4f0,.8),bk=M(0x2a1a10,.7),gr=M(0x5a9a3a,.9);
  Bx(g,.4,.03,.4,gr,0,.015,0);El(g,.1,.12,.08,bl,0,.18,0);El(g,.045,.045,.045,sk,0,.34,0);El(g,.05,.06,.035,wh,.01,.28,.025);Cn(g,.06,.18,rd,0,.45,0);El(g,.012,.012,.012,sk,.02,.34,.04);
  Bx(g,.04,.05,.07,bk,-.04,.05,.03);Bx(g,.04,.05,.07,bk,.04,.05,.03);
  var arm=new T.Group();arm.position.set(.1,.24,0);g.add(arm);Bx(arm,.03,.12,.03,bl,0,.05,0);El(arm,.02,.02,.02,sk,0,.12,0);
  var k0=0;
  C.items.g29_gnome=function(){k0=gt+3;C.sfx('chat');C.toast('🎅 גמד הגן מנופף בשתי ידיים: "אני לא עומד כאן סתם! אני שומר את הפרחים מפני הדבורים המתחזות."');tone(660,.08,'triangle',.03);tone(880,.08,'triangle',.03,.12);};
  hit('g29_gnome',X,.3,Z,.4);
  anim(function(t){var q=k0>t;arm.rotation.z=-2.2+Math.sin(t*(q?14:2.2))*(q?.6:.25);g.rotation.z=q?Math.sin(t*14)*.05:0;});
  F29('gnome','g_rose');
})();

/* 4. g_stable: מריצה עם דלעות. לחיצה: מתהפכת והדלעות מתגלגלות */
(function(){
  var X=30.0,Z=25.4,g=G(X,0,Z,.6),wd=M(0x8a5a30,.85),mt=M(0x333338,.5,.5),og=M(0xe87820,.7),gn=M(0x2a6a2a,.8),tr=M(0x5a8a40,.8);
  Bx(g,.5,.02,.5,tr,0,.01,0);
  var tray=new T.Group();tray.position.set(.1,.3,0);g.add(tray);Bx(tray,.5,.04,.34,wd,0,0,0);Bx(tray,.5,.14,.03,wd,0,.07,.16);Bx(tray,.5,.14,.03,wd,0,.07,-.16);Bx(tray,.03,.14,.34,wd,-.25,.07,0);Bx(tray,.03,.1,.34,wd,.25,.05,0);
  var ps=[[-.1,.14,.05,.1],[.08,.13,-.06,.09],[.12,.11,.08,.07]].map(function(p){var m=El(tray,p[3],p[3]*.85,p[3],og,p[0],p[1],p[2]);Cy(m,.15,.3,gn,0,1.0,0);return m;});
  Cy(g,.14,.03,mt,.4,.14,0).rotation.x=PI/2;Bx(g,.03,.3,.03,wd,-.1,.15,.14);Bx(g,.03,.3,.03,wd,-.1,.15,-.14);Bx(g,.5,.03,.03,wd,-.5,.38,.12).rotation.z=.2;Bx(g,.5,.03,.03,wd,-.5,.38,-.12).rotation.z=.2;
  var k0=0;
  C.items.g29_wheelbarrow=function(){k0=gt+3.2;C.sfx('pick');C.toast('🎃 המריצה מתהפכת! שלוש דלעות מתגלגלות על הדשא. הגנן: "היה לי תכנון לכל זה. כן."');tone(220,.12,'square',.03);tone(160,.2,'square',.03,.25);};
  hit('g29_wheelbarrow',X,.35,Z,.55);
  anim(function(t){var q=(k0-t)/3.2,u=q>0?1-q:1,tilt=q>0?(u<.3?u/.3:u<.8?1:(1-u)/.2*1):0;tray.rotation.z=-tilt*.7;ps.forEach(function(p,i){var o=q>0?Math.min(1,Math.max(0,(u-.15)*1.8)):0;p.position.x=[-.1,.08,.12][i]+o*(.35+i*.1);p.position.y=(q>0?.14-o*.05:[.14,.13,.11][i]);p.rotation.z=-o*(3+i);});});
  F29('wheelbarrow','g_stable');
})();

/* 5. g_pond: חכה עם ציפה. לחיצה: דג נוגס וקופץ */
(function(){
  var X=38.9,Z=-6.9,g=G(X,0,Z,-PI/2),wd=M(0x8a5a30,.85),rd=M(0xe03020,.6),wh=M(0xf4f4f0,.6),fs=M(0x2a8ac8,.5),ln=new T.MeshBasicMaterial({color:0xdddddd});
  var rod=new T.Group();rod.position.set(0,.5,0);rod.rotation.z=-1.15;g.add(rod);Cy(rod,.015,1.7,wd,0,.85,0);
  Bx(g,.04,.5,.04,wd,0,.25,0);Bx(g,.04,.5,.04,wd,-.1,.25,.08);
  var lineM=Bx(g,.004,1,.004,ln,1.55,.7,0),bob=new T.Group();g.add(bob);El(bob,.04,.04,.04,rd,0,.03,0);El(bob,.04,.02,.04,wh,0,.06,0);
  var fish=El(g,.1,.05,.04,fs,0,-1,0);
  var k0=0;
  function pos(by){bob.position.set(1.55,by,0);lineM.position.set(1.55,(by+1.19)/2,0);lineM.scale.set(.004,Math.max(.1,1.19-by),.004);}
  C.items.g29_fishrod=function(){k0=gt+2.6;C.sfx('chat');C.toast('🎣 הציפה צוללת! דג מוזהב נוגס, קופץ באוויר ומחזיר לכם מבט נעלב. הוא שחרר את עצמו.');tone(300,.1,'sine',.04);tone(500,.12,'sine',.04,.3);tone(700,.1,'sine',.04,.5);};
  hit('g29_fishrod',X,.6,Z,.55);
  anim(function(t){var q=(k0-t)/2.6,y=.03+Math.sin(t*1.3)*.012;if(q>0){var u=1-q;if(u<.35)y=.03-Math.sin(u/.35*PI)*.06;else if(u<.8){var j=(u-.35)/.45;fish.position.set(1.35+j*.4,Math.sin(j*PI)*.55,0);fish.rotation.z=(j-.5)*2;}}if(q<=0||(1-q)>=.8)fish.position.y=-1;pos(y);});
  F29('fishrod','g_pond');
})();

/* 6. g_orchard: פעמוני רוח על עמוד. לחיצה: מצלצלים חזק */
(function(){
  var X=31.0,Z=3.6,g=G(X,0,Z,0),wd=M(0x8a5a30,.85),mt=M(0xc8c8d0,.3,.8),gd=M(0xd0a040,.4,.7),ct=M(0xaa8a60,.6);
  Cy(g,.04,1.8,wd,0,.9,0);Bx(g,.5,.03,.03,wd,.2,1.75,0);Cy(g,.14,.02,wd,.4,1.72,0);
  var ch=new T.Group();ch.position.set(.4,1.7,0);g.add(ch);var tb=[];
  [[.0,.0,.5],[.08,.04,.42],[-.08,.04,.36],[.04,-.08,.3],[-.04,-.07,.46]].forEach(function(p,i){var t=Cy(ch,.012,p[2],i%2?gd:mt,p[0],-.1-p[2]/2,p[1]);tb.push(t);});
  Cy(ch,.012,.18,ct,0,-.2,0);El(ch,.04,.02,.04,ct,0,-.62,0);
  var k0=0;
  C.items.g29_chimes=function(){k0=gt+3.2;C.sfx('chat');C.toast('🔔 פעמוני הרוח מצלצלים בשיר שקט. מישהו בפרדס מתלונן שזה מפריע לתפוחים לישון.');[880,1100,1320,990,1180].forEach(function(f,i){tone(f,.5,'sine',.03,i*.13);});};
  hit('g29_chimes',X+.4,1.3,Z,.55);
  anim(function(t){var q=Math.max(0,(k0-t)/3.2),a=.05+q*.35;ch.rotation.z=Math.sin(t*(2+q*5))*a;ch.rotation.x=Math.cos(t*(1.7+q*4))*a;tb.forEach(function(m,i){m.rotation.z=Math.sin(t*3+i)*.02*(1+q*8);});});
  F29('chimes','g_orchard');
})();

/* 7. g_court: טלסקופ על חצובה. לחיצה: מסתובב ומתכוונן אל הכוכבים */
(function(){
  var X=14.4,Z=3.2,g=G(X,0,Z,-.5),wd=M(0x6a4a2a,.8),br=M(0xb08a40,.4,.7),dk=M(0x222830,.5),bl=M(0x88c0ff,.3);
  for(var i=0;i<3;i++){var a=i*PI*2/3,l=Cy(g,.015,1,wd,Math.cos(a)*.18,.5,Math.sin(a)*.18);l.rotation.set(Math.sin(a)*.22,0,-Math.cos(a)*.22);}
  Cy(g,.06,.08,br,0,1.0,0);
  var hd=new T.Group();hd.position.y=1.08;g.add(hd);var tl=new T.Group();tl.rotation.z=-.7;hd.add(tl);Cy(tl,.05,.7,br,0,.3,0);Cy(tl,.065,.15,dk,0,.68,0);Cy(tl,.05,.02,bl,0,.76,0);Cy(tl,.03,.12,dk,0,-.1,0);
  var k0=0;
  C.items.g29_telescope=function(){k0=gt+4;C.sfx('chat');C.toast('🔭 דרך הטלסקופ רואים נרות חנוכה זעירים על הירח. נראה שמישהו הקדים אתכם ללוח הזמנים.');tone(520,.1,'triangle',.03);tone(780,.1,'triangle',.03,.15);tone(1040,.18,'triangle',.03,.3);};
  hit('g29_telescope',X,1.1,Z,.6);
  anim(function(t){var q=(k0-t)/4;hd.rotation.y=q>0?Math.sin((1-q)*PI*2)*1.2:Math.sin(t*.25)*.35;tl.rotation.z=q>0?-.7-Math.sin((1-q)*PI)*.5:-.7+Math.sin(t*.3)*.05;});
  F29('telescope','g_court');
})();
}catch(e){console.warn('r29_garden',e);}
});
