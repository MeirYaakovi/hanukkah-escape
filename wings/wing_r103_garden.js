/* wing_r103_garden: ריצה 103 - הגן. 2 משחקים (g_pond קפיצות צפרדע, g_court פסיפס המזרקה; 50/50, CASTLE.r103force) + 4 עצמים (g103_barrow, g103_cat, g103_dragonfly, g103_scale). */
addWing('r103_garden', function(C){
try{
var T=C.THREE,PI=Math.PI,inG=false,hits=[],gt=0;
var grp=new T.Group();grp.visible=false;C.scene.add(grp);grp.userData.r103=1;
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
function F103(key,room){C.feat=C.feat||{};C.feat['garden_r103_'+key]=room;C.feats=C.feats||[];C.feats.push('r103:garden-'+key);}
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}last=g;
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r103force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  nf.roomId=id;nf.isR24=true;nf.isR103=true;C.r103games=C.r103games||{};C.r103games[id]=nf;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=nf;F103('game_'+key,id);
}

/* משחק 1. g_pond: "קפיצות צפרדע" - שתי צפרדעים ירוקות בצד אחד ושתיים חומות בצד השני, ועלה ריק באמצע. כל צפרדע זזה רק קדימה, צעד לעלה ריק או קפיצה מעל צפרדע אחת. מחליפים צדדים */
variant('g_pond','frog-swap',function(box,g){
  var S0=[1,1,0,2,2],st,moves=0,hist=[];
  head(box,'🐸 קפיצות צפרדע','שתי צפרדעים משמאל ושני צבים מימין, ועלה ריק באמצע. הצפרדעים זזות רק ימינה והצבים רק שמאלה. אפשר לצעוד לעלה הריק הסמוך, או לקפוץ מעל חיה אחת אל עלה ריק. מחליפים בין הצדדים. נתקעתם? לחצו אפס.');
  var info=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:22px;direction:rtl',null,box);
  var row=el('div','display:flex;gap:4px;justify-content:center;direction:ltr;margin:10px 0',null,box),cs=[];
  st=S0.slice();
  function moveOf(s,i){var v=s[i];if(!v)return -1;var d=v===1?1:-1,a=i+d,b=i+2*d;if(a>=0&&a<5&&s[a]===0)return a;if(b>=0&&b<5&&s[a]&&s[a]!==v&&s[b]===0)return b;return -1;}
  for(var i=0;i<5;i++)(function(i){var b=el('button',BT+'width:56px;height:56px;font-size:30px;line-height:1;border-radius:28px',null,row);b.onclick=function(){tap(i);};cs.push(b);})(i);
  var rb=el('button',BT+'display:block;margin:6px auto;width:120px;height:48px;font-size:16px;background:#5a3a1e','איפוס',box);
  rb.onclick=function(){if(g.won)return;st=S0.slice();moves=0;paint();};
  function done(s){return s.join()==='2,2,0,1,1';}
  function tap(i){if(g.won)return;var t=moveOf(st,i);if(t<0){C.sfx('bad');return;}st[t]=st[i];st[i]=0;moves++;C.sfx('chat');paint();
    if(done(st))g.tm.push(setTimeout(function(){g.win('הצפרדעים והצבים החליפו צדדים בלי להירטב. הברווזים מוחאים כפיים בכנפיים.');},450));}
  function paint(){for(var i=0;i<5;i++){var v=st[i],e=cs[i];e.textContent=v===1?'🐸':v===2?'🐢':'';
    e.style.background=v===1?'#2f7a3a':v===2?'#7a5a2a':'#1f5a6a';e.style.opacity=(v&&moveOf(st,i)<0)?.75:1;}
    info.textContent='מהלכים: '+moves+(!done(st)&&!st.some(function(v,i){return moveOf(st,i)>=0;})?' - אין מהלך, לחצו אפס':'');}
  paint();
  g.solve=function(){var q=[[st.slice(),[]]],seen={};seen[st.join()]=1;
    while(q.length){var c=q.shift(),s=c[0];if(done(s)){c[1].forEach(function(m){});st=s;paint();g.win('הצפרדעים החליפו צדדים.');return;}
      for(var i=0;i<5;i++){var t=moveOf(s,i);if(t<0)continue;var n=s.slice();n[t]=n[i];n[i]=0;var k=n.join();if(seen[k])continue;seen[k]=1;q.push([n,c[1].concat([[i,t]])]);}}};
});

/* משחק 2. g_court: "פסיפס המזרקה" - נונוגרם 5x5. המספרים ליד כל שורה ועמודה אומרים כמה אריחים רצופים צבועים */
variant('g_court','fountain-mosaic',function(box,g){
  var N=5,sol,sel,rows,cols;
  function runs(a){var o=[],c=0;a.forEach(function(v){if(v)c++;else if(c){o.push(c);c=0;}});if(c)o.push(c);return o.length?o:[0];}
  function colOf(m,c){return m.map(function(r){return r[c];});}
  for(var tries=0;tries<200;tries++){sol=[];for(var r=0;r<N;r++){sol.push([]);for(var c=0;c<N;c++)sol[r].push(Math.random()<.56?1:0);}
    var okk=true;for(var k=0;k<N;k++){if(!sol[k].some(function(v){return v;})||!colOf(sol,k).some(function(v){return v;}))okk=false;}if(okk)break;}
  rows=sol.map(runs);cols=[];for(var c=0;c<N;c++)cols.push(runs(colOf(sol,c)));
  sel=[];for(var r=0;r<N;r++)sel.push([0,0,0,0,0]);
  head(box,'⛲ פסיפס המזרקה','משלימים את הפסיפס. המספרים ליד כל שורה ועמודה אומרים כמה אריחים כחולים רצופים יש בה, לפי הסדר. לחיצה צובעת, לחיצה שנייה מסמנת X, ועוד אחת מנקה. הקפידו על רווחים בין הקבוצות.');
  var gr=el('div','display:grid;grid-template-columns:34px repeat(5,44px);gap:2px;justify-content:center;max-width:100%;box-sizing:border-box;direction:ltr;margin:10px auto;align-items:center',null,box),cells=[];
  el('div','',null,gr);
  for(var c=0;c<N;c++)el('div','display:flex;flex-direction:column;justify-content:flex-end;align-items:center;font-size:14px;line-height:1.15;color:#ffe9b0;min-height:40px',cols[c].join('\n'),gr).style.whiteSpace='pre';
  for(var r=0;r<N;r++){el('div','text-align:right;font-size:14px;color:#ffe9b0;padding-right:4px;direction:ltr;white-space:nowrap',rows[r].join(' '),gr);cells.push([]);
    for(var c=0;c<N;c++)(function(r,c){var b=el('button',BT+'width:44px;height:44px;font-size:20px;line-height:1',null,gr);b.onclick=function(){if(g.won)return;sel[r][c]=(sel[r][c]+1)%3;paint();C.sfx('chat');chk();};cells[r].push(b);})(r,c);}
  function paint(){for(var r=0;r<N;r++)for(var c=0;c<N;c++){var v=sel[r][c],e=cells[r][c];e.textContent=v===2?'✕':'';e.style.background=v===1?'#2a78c8':'#2b2f38';e.style.color='#9aa';}}
  function ok(){for(var r=0;r<N;r++){if(runs(sel[r].map(function(v){return v===1?1:0;})).join()!==rows[r].join())return false;}
    for(var c=0;c<N;c++){if(runs(colOf(sel,c).map(function(v){return v===1?1:0;})).join()!==cols[c].join())return false;}return true;}
  function chk(){if(ok())g.tm.push(setTimeout(function(){g.win('הפסיפס שלם והמזרקה נוצצת. אפילו היונים עצרו להתפעל.');},400));}
  paint();
  g.solve=function(){for(var r=0;r<N;r++)for(var c=0;c<N;c++)sel[r][c]=sol[r][c];paint();if(ok())g.win('הפסיפס שלם.');};
});

/* 3. g_green: מריצה עם עציצי פרחים. בלחיצה המריצה מתנדנדת ועלי כותרת נופלים */
(function(){
  var X=21.3,Z=25.4,g=G(X,0,Z,-.5),wd=M(0x8a5a2e,.9),mt=M(0x3a6a8a,.5,.3),k0=-9,pet=[],cl=[0xe85a8a,0xf0c030,0xb04ae0,0xf08a3a];
  var body=new T.Group();body.position.set(0,.4,0);g.add(body);
  Bx(body,.55,.03,.8,mt,0,0,0);Bx(body,.03,.22,.8,mt,.275,.12,0).rotation.z=-.25;Bx(body,.03,.22,.8,mt,-.275,.12,0).rotation.z=.25;Bx(body,.55,.22,.03,mt,0,.12,-.4);Bx(body,.55,.22,.03,mt,0,.12,.4);
  Cy(body,.24,.07,M(0x4a3a24,.95),0,.19,0);
  [[-.1,-.12],[.12,.05],[-.05,.2],[.1,-.25]].forEach(function(p,i){Cy(body,.012,.18,M(0x3a7a32,.9),p[0],.3,p[1]);El(body,.07,.045,.07,M(cl[i],.7),p[0],.4,p[1]);});
  Bx(g,.04,.04,.5,wd,.2,.32,.8).rotation.x=-.12;Bx(g,.04,.04,.5,wd,-.2,.32,.8).rotation.x=-.12;
  var wh=Cy(g,.14,.05,M(0x2a2a2a,.9),0,.14,-.48);wh.rotation.z=PI/2;Bx(g,.04,.04,.9,wd,.2,.34,-.1).rotation.x=.08;Bx(g,.04,.04,.9,wd,-.2,.34,-.1).rotation.x=.08;
  Bx(g,.04,.3,.04,wd,.22,.15,.4);Bx(g,.04,.3,.04,wd,-.22,.15,.4);
  for(var i=0;i<6;i++){var p=El(g,.03,.012,.02,M(cl[i%4],.7),0,-9,0);p.visible=false;pet.push(p);}
  C.items.g103_barrow=function(){k0=gt;C.sfx('chat');C.toast('🛒 המריצה מתנדנדת ועלי כותרת נושרים. הגנן טוען שזה סדר חופשי, והעציצים נשארים על הרגליים.');tone(392,.15,'triangle',.04);tone(494,.15,'triangle',.04,.12);};
  hit('g103_barrow',X,.6,Z,.8);
  anim(X,Z,function(t){var u=t-k0,q=u>=0&&u<2;body.rotation.z=q?Math.sin(u*9)*.1*(1-u/2):0;
    for(var i=0;i<6;i++){var p=pet[i];if(!q){p.visible=false;continue;}p.visible=true;var f=Math.max(0,u-i*.08),y=.75-f*.4;p.position.set(Math.sin(u*3+i*1.3)*.25+(i-3)*.07,Math.max(.02,y),Math.cos(u*2.5+i)*.2);p.rotation.y=u*4+i;}});
  F103('barrow','g_green');
})();

/* 4. g_stable: חתול רחוב ישן על חבילת קש; נושם לאט, ובלחיצה מגרגר ומזיז זנב */
(function(){
  var X=30.4,Z=17.6,g=G(X,0,Z,-.6),hay=M(0xc9a64a,.98),fur=M(0xc07a3a,.9),k0=-9;
  Bx(g,.9,.4,.5,hay,0,.2,0);Bx(g,.9,.02,.52,M(0x8a6a28,.9),0,.24,0);Bx(g,.9,.02,.52,M(0x8a6a28,.9),0,.37,0);
  var cat=new T.Group();cat.position.set(0,.4,0);g.add(cat);
  var bd=El(cat,.24,.1,.12,fur,0,.1,0);El(cat,.09,.08,.08,fur,.22,.12,0);
  var e1=Cn(cat,.025,.05,fur,.25,.2,.04,0),e2=Cn(cat,.025,.05,fur,.25,.2,-.04,0);
  var tl=new T.Group();tl.position.set(-.22,.1,0);cat.add(tl);var tb=Cy(tl,.02,.3,fur,-.12,0,0);tb.rotation.z=PI/2;
  Bx(cat,.1,.05,.03,M(0xf0e0c0,.9),.16,.12,.12);
  C.items.g103_cat=function(){k0=gt;C.sfx('chat');C.toast('🐈 החתול פוקח עין אחת, מגרגר ומחזיר אותה לישון. הסוסים לא מקנאים, בערך.');tone(110,.4,'sawtooth',.012);tone(120,.4,'sawtooth',.012,.35);};
  hit('g103_cat',X,.7,Z,.7);
  anim(X,Z,function(t){var u=t-k0,q=u>=0&&u<3,br=Math.sin(t*1.6);bd.scale.y=.1*(1+br*.1);bd.scale.z=.12*(1+br*.05);tl.rotation.y=Math.sin(t*.7)*.2+(q?Math.sin(u*7)*.7:0);cat.position.y=.4+(q?Math.abs(Math.sin(u*14))*.008:0);});
  F103('cat','g_stable');
})();

/* 5. g_pond: שפירית מרחפת מעל האגם בדרך לא צפויה; בלחיצה צוללת ומתיזה */
(function(){
  var X=40.4,Z=-5.6,g=G(X,0,Z,0),k0=-9,bm=M(0x2a9ac0,.4,.3),wm=new T.MeshStandardMaterial({color:0xdff4ff,roughness:.2,transparent:true,opacity:.55,side:2});
  var d=new T.Group();g.add(d);
  Bx(d,.012,.012,.2,bm,0,0,0);El(d,.018,.018,.02,bm,0,0,-.11);
  var w1=Bx(d,.12,.002,.035,wm,.07,.008,-.04),w2=Bx(d,.12,.002,.035,wm,-.07,.008,-.04),w3=Bx(d,.1,.002,.03,wm,.06,.008,.01),w4=Bx(d,.1,.002,.03,wm,-.06,.008,.01);
  C.items.g103_dragonfly=function(){k0=gt;C.sfx('chat');C.toast('🪰 השפירית צוללת, נוגעת במים ומתרוממת. בריכה של טבעות גלים מתפשטת, והדגים עושים כאילו לא ראו.');tone(1800,.08,'sine',.02);tone(1200,.12,'sine',.02,.15);};
  var hh=hit('g103_dragonfly',X,1.2,Z,.8);
  anim(X,Z,function(t){var u=t-k0,q=u>=0&&u<1.6,a=t*.55,r=1.1+Math.sin(t*.3)*.3,y=1.15+Math.sin(t*1.1)*.18;if(q)y=1.15-Math.sin(u/1.6*PI)*.8;
    d.position.set(Math.cos(a)*r,y,Math.sin(a*1.3)*r*.7);d.rotation.y=-a-PI/2;var f=Math.sin(t*60)*.5;w1.rotation.z=f;w2.rotation.z=-f;w3.rotation.z=-f;w4.rotation.z=f;
    hh.position.set(X+d.position.x,y,Z+d.position.z);});
  F103('dragonfly','g_pond');
})();

/* 6. g_orchard: מאזני ירק - מאזניים עם תפוחים ואגסים; בלחיצה מתנדנדים ונרגעים */
(function(){
  var X=29.8,Z=10.4,g=G(X,0,Z,.4),wd=M(0x7a5230,.9),br=M(0xc9a040,.4,.7),k0=-9,ap=M(0xc0302a,.6),pr=M(0xb8c040,.6);
  Cy(g,.18,.06,wd,0,.03,0);Cy(g,.03,1.0,wd,0,.55,0);
  var beam=new T.Group();beam.position.set(0,1.05,0);g.add(beam);Bx(beam,1.0,.035,.04,br,0,0,0);El(beam,.04,.04,.04,br,0,.03,0);
  var pans=[];[-.5,.5].forEach(function(x,i){var p=new T.Group();p.position.set(x,0,0);beam.add(p);
    Cy(p,.004,.35,br,.1,-.18,0);Cy(p,.004,.35,br,-.1,-.18,0);Cy(p,.004,.35,br,0,-.18,.1);Cy(p,.16,.025,br,0,-.36,0);
    for(var j=0;j<(i?3:2);j++)El(p,.065,.065,.065,i?pr:ap,-.06+j*.07,-.3,(j%2)*.05-.02);pans.push(p);});
  C.items.g103_scale=function(){k0=gt;C.sfx('chat');C.toast('⚖️ שני תפוחים מול שלוש אגסים, והמאזניים מתנדנדים ומתלבטים. הפרדסן אומר שחשוב לו רק שהכול טעים.');tone(523,.2,'triangle',.03);tone(440,.25,'triangle',.03,.2);};
  hit('g103_scale',X,1.0,Z,.8);
  anim(X,Z,function(t){var u=t-k0,q=u>=0&&u<5,a=.12+(q?Math.sin(u*3.2)*.18*Math.exp(-u*.6):0)+Math.sin(t*.5)*.005;beam.rotation.z=a;
    pans[0].rotation.z=-a;pans[1].rotation.z=-a;});
  F103('scale','g_orchard');
})();
}catch(e){console.warn('r103_garden',e);}
});
