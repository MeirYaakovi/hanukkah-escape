/* wing_r105_garden: ריצה 105 - הגן. 2 משחקים (g_orchard מגלשת הפירות, g_rose ציור הפרחים; 50/50, CASTLE.r105force) + 4 עצמים. */
addWing('r105_garden', function(C){
try{
var T=C.THREE,PI=Math.PI,inG=false,hits=[],gt=0;
var grp=new T.Group();grp.visible=false;C.scene.add(grp);grp.userData.r105=1;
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
function F105(key,room){C.feat=C.feat||{};C.feat['garden_r105_'+key]=room;C.feats=C.feats||[];C.feats.push('r105:garden-'+key);}
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}last=g;
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r105force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  nf.roomId=id;nf.isR24=true;nf.isR105=true;C.r105games=C.r105games||{};C.r105games[id]=nf;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=nf;F105('game_'+key,id);
}

/* משחק 1. g_orchard: "מגלשת הפירות" - פאזל החלקה 3x3. מחליקים פירות אל החור עד שהסדר זהה לשורת היעד */
variant('g_orchard','fruit-slide',function(box,g){
  var F=['🍎','🍐','🍊','🍋','🍇','🍑','🍓','🥝'],st=[0,1,2,3,4,5,6,7,8],hist=[],CS=64;
  function nb(i){var r=Math.floor(i/3),c=i%3,a=[];if(r>0)a.push(i-3);if(r<2)a.push(i+3);if(c>0)a.push(i-1);if(c<2)a.push(i+1);return a;}
  var hole=8,prev=-1;
  for(var k=0;k<70||st.every(function(v,i){return v===i;});k++){var o=nb(hole).filter(function(x){return x!==prev;}),m=o[Math.floor(Math.random()*o.length)];
    st[hole]=st[m];st[m]=8;prev=hole;hole=m;hist.push(m);}
  head(box,'🍎 מגלשת הפירות','תשע משבצות עם פרי בכל אחת מהן, חוץ מחור אחד. לוחצים על פרי שצמוד לחור והוא מחליק פנימה. מסדרים את הלוח כך שיתאים לשורת היעד: שורה ראשונה משמאל לימין, ואחריה השנייה והשלישית.');
  var goal=el('div','text-align:center;font-size:22px;letter-spacing:3px;direction:ltr;margin:4px 0',F.join(' '),box);
  var info=el('div','text-align:center;font-size:14px;color:#ffe9b0;min-height:20px;direction:rtl',null,box),mv=0;
  var gr=el('div','display:grid;grid-template-columns:repeat(3,'+CS+'px);gap:4px;justify-content:center;direction:ltr;margin:8px 0',null,box),cells=[];
  for(var i=0;i<9;i++)(function(i){var b=el('button',BT+'width:'+CS+'px;height:'+CS+'px;font-size:34px;line-height:1',null,gr);b.onclick=function(){tap(i);};cells.push(b);})(i);
  function holeAt(){return st.indexOf(8);}
  function solved(){return st.every(function(v,i){return v===i;});}
  function tap(i){if(g.won)return;var h=holeAt();if(nb(h).indexOf(i)<0){C.sfx('bad');return;}st[h]=st[i];st[i]=8;mv++;C.sfx('chat');paint();
    if(solved())g.tm.push(setTimeout(function(){g.win('כל הפירות במקומם, בשורות ישרות. הפרדסן מגלגל עיניים בהערכה.');},400));}
  function paint(){for(var i=0;i<9;i++){var v=st[i],e=cells[i];e.textContent=v===8?'':F[v];e.style.background=v===8?'#1d2a12':(v===i?'#4d6a2a':'#6a3a22');e.style.visibility='visible';}info.textContent='מהלכים: '+mv;}
  paint();
  g.solve=function(){st=[0,1,2,3,4,5,6,7,8];paint();g.win('הלוח מסודר.');};
});

/* משחק 2. g_rose: "ציור הפרחים" - פיל-א-פיקס 5x5. כל מספר אומר כמה משבצות צבועות יש בו ובשמונת שכנותיו */
variant('g_rose','flower-fillpix',function(box,g){
  var N=5,sol=[],clue=[],sel=[];
  for(var r=0;r<N;r++){sol.push([]);clue.push([]);sel.push([]);for(var c=0;c<N;c++){sol[r].push(Math.random()<.5?1:0);sel[r].push(0);}}
  function cnt(a,r,c){var s=0;for(var i=-1;i<=1;i++)for(var j=-1;j<=1;j++){var y=r+i,x=c+j;if(y>=0&&y<N&&x>=0&&x<N)s+=a[y][x]===1?1:0;}return s;}
  for(var r=0;r<N;r++)for(var c=0;c<N;c++)clue[r].push(cnt(sol,r,c));
  head(box,'🌸 ציור הפרחים','בכל משבצת מספר: כמה משבצות פרחים יש בה ובשמונת שכנותיה, כולל באלכסון. לוחצים כדי לשתול פרח, שוב כדי לסמן ריק בטוח, ועוד פעם כדי לנקות. כשכל המספרים מסתדרים, הערוגה מצוירת.');
  var info=el('div','text-align:center;font-size:14px;color:#ffe9b0;min-height:20px;direction:rtl',null,box);
  var gr=el('div','display:grid;grid-template-columns:repeat(5,50px);gap:3px;justify-content:center;direction:ltr;margin:8px 0',null,box),cells=[];
  for(var r=0;r<N;r++){cells.push([]);for(var c=0;c<N;c++)(function(r,c){var b=el('button',BT+'width:50px;height:50px;font-size:22px;font-weight:bold;line-height:1',null,gr);
    b.onclick=function(){if(g.won)return;sel[r][c]=(sel[r][c]+1)%3;C.sfx('chat');paint();chk();};cells[r].push(b);})(r,c);}
  function okc(r,c){return cnt(sel,r,c)===clue[r][c];}
  function all(){for(var r=0;r<N;r++)for(var c=0;c<N;c++)if(!okc(r,c))return false;return true;}
  function paint(){var n=0;for(var r=0;r<N;r++)for(var c=0;c<N;c++){var v=sel[r][c],e=cells[r][c],o=okc(r,c);if(o)n++;
    e.textContent=(v===1?'🌸':v===2?'·':'')+clue[r][c];e.style.background=v===1?'#a8446a':v===2?'#2a2a22':'#3f5a26';e.style.color=o?'#9fe08a':'#fff';e.style.border=o?'2px solid #7fc86a':'2px solid rgba(255,255,255,.3)';}
    info.textContent='מספרים מסודרים: '+n+' מתוך 25';}
  function chk(){if(all())g.tm.push(setTimeout(function(){g.win('כל המספרים מסתדרים, והערוגה מציירת דמות. הוורדים מתביישים קצת.');},400));}
  paint();
  g.solve=function(){for(var r=0;r<N;r++)for(var c=0;c<N;c++)sel[r][c]=sol[r][c];paint();if(all())g.win('הערוגה מצוירת.');};
});

/* 3. g_rose: חלזון על עלה, זוחל לאט; בלחיצה מתכווץ לתוך הקונכייה */
(function(){
  var X=19.8,Z=-6.6,g=G(X,0,Z,.5),k0=-9,lf=M(0x4a9a3a,.8),sh=M(0xb88a4a,.7),bd=M(0xc8b890,.9);
  var lfm=El(g,.34,.03,.2,lf,0,.5,0);Cy(g,.03,.5,lf,0,.25,0);
  var sn=new T.Group();sn.position.set(0,.53,0);g.add(sn);
  El(sn,.14,.035,.045,bd,0,.03,0);El(sn,.04,.04,.04,bd,.12,.06,0);
  var t1=Cy(sn,.006,.07,bd,.14,.1,.02),t2=Cy(sn,.006,.07,bd,.14,.1,-.02);
  var shl=new T.Group();shl.position.set(-.03,.07,0);sn.add(shl);El(shl,.065,.065,.04,sh,0,0,0);El(shl,.035,.035,.045,M(0x8a5a2a,.7),0,0,0);
  C.items.g105_snail=function(){k0=gt;C.sfx('chat');C.toast('🐌 החלזון מתכווץ לתוך הקונכייה, מחכה חצי דקה ויוצא. הוא בטוח שזה היה מבצע מהיר במיוחד.');tone(200,.12,'sine',.04);tone(160,.14,'sine',.03,.15);};
  hit('g105_snail',X,.6,Z,.5);
  anim(X,Z,function(t){var u=t-k0,q=u>=0&&u<3,s=q?(u<.4?1-u/.4*.75:u>2.4?.25+(u-2.4)/.6*.75:.25):1;
    sn.position.x=Math.sin(t*.12)*.13;sn.rotation.y=Math.cos(t*.12)>0?0:PI;sn.scale.set(1,1,1);t1.scale.y=t2.scale.y=.07*s*14;t1.rotation.z=Math.sin(t*1.3)*.2;t2.rotation.z=Math.sin(t*1.1+1)*.2;shl.rotation.z=q?Math.sin(u*9)*.05*(1-s):0;});
  F105('snail','g_rose');
})();

/* 4. g_court: שעון שמש מאבן, הצל זז לאט; בלחיצה מקריאה שעה */
(function(){
  var X=14.7,Z=3.2,g=G(X,0,Z,0),st=M(0x9a9a92,.95),br=M(0xb08a3a,.4,.7),k0=-9;
  Cy(g,.16,.7,st,0,.35,0);Cy(g,.3,.06,st,0,.73,0);Cy(g,.26,.012,br,0,.77,0);
  var gn=Bx(g,.012,.2,.18,br,0,.88,0);gn.rotation.x=-.5;
  var sd=Bx(g,.02,.004,.24,M(0x2a2a28,1),0,.78,.12);sd.material=new T.MeshBasicMaterial({color:0x222222,transparent:true,opacity:.5});
  var sh=new T.Group();sh.position.set(0,.78,0);g.add(sh);sh.add(sd);sd.position.set(0,0,.13);
  var hrs=['חצות','שבע בבוקר','תשע בבוקר','צהריים','שלוש אחר הצהריים','חמש אחר הצהריים'];
  C.items.g105_sundial=function(){k0=gt;C.sfx('chat');var h=hrs[Math.floor(gt/3)%hrs.length];C.toast('🕰️ שעון השמש מראה בדיוק: '+h+'. אם בא לכם אחרת, תזיזו את השמש.');tone(440,.5,'sine',.03);tone(660,.6,'sine',.025,.2);};
  hit('g105_sundial',X,.85,Z,.55);
  anim(X,Z,function(t){var u=t-k0;sh.rotation.y=t*.05+(u>=0&&u<1?Math.sin(u*PI)*.5:0);});
  F105('sundial','g_court');
})();

/* 5. g_pond: צפרדע על אבן, גרון מתנפח; בלחיצה קופצת למים ואז חוזרת */
(function(){
  var X=37.4,Z=-1.8,g=G(X,0,Z,.8),k0=-9,gr=M(0x4a9a3a,.55),st=M(0x8a8a84,.95);
  El(g,.3,.12,.26,st,0,.1,0);
  var fg=new T.Group();fg.position.set(0,.2,0);g.add(fg);
  El(fg,.1,.07,.13,gr,0,.05,0);El(fg,.07,.06,.07,gr,0,.1,.1);
  var th=El(fg,.045,.04,.04,M(0xd8e8a0,.6),0,.06,.17);
  [-1,1].forEach(function(s){El(fg,.025,.025,.025,M(0xf0f0e0,.5),s*.04,.16,.1);El(fg,.02,.04,.09,gr,s*.1,.02,-.06);});
  C.items.g105_frog=function(){k0=gt;C.sfx('chat');C.toast('🐸 הצפרדע קופצת למים ומיד חוזרת. היא רק רצתה לוודא שהמים עדיין רטובים.');tone(180,.1,'square',.03);tone(240,.1,'square',.03,.12);};
  hit('g105_frog',X,.4,Z,.55);
  anim(X,Z,function(t){var u=t-k0,q=u>=0&&u<1.6,sc=1+Math.max(0,Math.sin(t*3))*.5;th.scale.set(.045*sc,.04*sc,.04*sc);
    fg.position.y=.2+(q?Math.max(0,Math.sin(u/1.6*PI*2))*.35:0);fg.position.x=q?Math.sin(u/1.6*PI)*.3:0;});
  F105('frog','g_pond');
})();

/* 6. g_green: ארנב אפור שמכרסם גזר, האוזניים זזות; בלחיצה קופץ */
(function(){
  var X=22.4,Z=32.4,g=G(X,0,Z,-2.3),k0=-9,fu=M(0x9a8a78,.95),wh=M(0xf0ece4,.9),ct=M(0xe07a20,.7);
  var bn=new T.Group();g.add(bn);
  El(bn,.14,.12,.2,fu,0,.14,0);El(bn,.09,.08,.09,fu,0,.2,.17);El(bn,.04,.04,.04,wh,0,.14,-.2);
  var ea=[-1,1].map(function(s){var e=El(bn,.025,.1,.015,fu,s*.04,.34,.16);return e;});
  Cn(bn,.018,.14,ct,0,.15,.3).rotation.x=PI/2+.3;
  C.items.g105_bunny=function(){k0=gt;C.sfx('chat');C.toast('🐰 הארנב קופץ שלוש קפיצות ואז חוזר לגזר כאילו לא קרה כלום. הגזר, אגב, לא התלונן.');tone(500,.06,'triangle',.04);tone(560,.06,'triangle',.04,.2);tone(620,.06,'triangle',.04,.4);};
  hit('g105_bunny',X,.3,Z,.55);
  anim(X,Z,function(t){var u=t-k0,q=u>=0&&u<1.2;bn.position.y=q?Math.abs(Math.sin(u*PI*3))*.25:0;bn.position.z=q?-Math.sin(u/1.2*PI)*.2:0;
    ea[0].rotation.z=Math.sin(t*1.7)*.12;ea[1].rotation.z=-Math.sin(t*1.3+1)*.12;bn.rotation.x=Math.abs(Math.sin(t*5))>.8?.06:0;});
  F105('bunny','g_green');
})();
}catch(e){console.warn('r105_garden',e);}
});
