/* wing_r44_garden: ריצה 40 - הגן. 2 משחקי חדר (g_orchard גלגלי הפרדס, g_rose ערימת העציצים; 50/50 מול הקיים, CASTLE.r44force כופה) + 4 עצמים (סוס נדנדה, זחל, קקטוס פורח, עז). */
addWing('r44_garden', function(C){
try{
var T=C.THREE,PI=Math.PI,inG=false,hits=[],gt=0;
var grp=new T.Group();grp.visible=false;C.scene.add(grp);grp.userData.r44=1;
var MC={};function M(c,r,m){var k=c+'_'+r+'_'+(m||0);return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:c,roughness:r==null?.85:r,metalness:m||0}));}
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
function F40(key,room){C.feat=C.feat||{};C.feat['garden_r44_'+key]=room;C.feats=C.feats||[];C.feats.push('r44:garden-'+key);}
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}last=g;
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r44force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  nf.roomId=id;nf.isR24=true;nf.isR44=true;(C.r44games=C.r44games||{})[id]=nf;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=nf;F40('game_'+key,id);
}


/* משחק 1. g_orchard: "גלגלי הפרדס" - שלוש שורות פירות מסתובבות; כל סיבוב גורר גם את השורה הבאה בכיוון ההפוך. מיישרים את שלוש השורות */
variant('g_orchard','orchard-wheels',function(box,g){
  var FR=['🍎','🍐','🍊','🍇','🍋','🫒'],rows=[],i,n=6;
  function rot(r,d){var a=rows[r];if(d>0)a.unshift(a.pop());else a.push(a.shift());}
  function mv(r,d){rot(r,d);rot((r+1)%3,-d);}
  function same(){for(var r=1;r<3;r++)for(var c=0;c<n;c++)if(rows[r][c]!==rows[0][c])return false;return true;}
  for(i=0;i<3;i++)rows.push(FR.slice());
  var k=0;while(k<14||same()){mv(Math.floor(Math.random()*3),Math.random()<.5?1:-1);k++;}
  var hist=[];
  head(box,'🍎 גלגלי הפרדס','שלוש שורות פירות מסתובבות. כל לחיצה על חץ מסובבת את השורה, וגם את השורה שמתחתיה בכיוון ההפוך. יישרו את שלוש השורות כך שבכל עמודה יופיע אותו פרי.');
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:22px;direction:rtl',null,box);
  var wrap=el('div','display:flex;flex-direction:column;gap:6px;margin:8px auto;max-width:340px;direction:ltr',null,box),cells=[];
  function paint(){rows.forEach(function(a,r){a.forEach(function(v,c){cells[r][c].textContent=v;});});}
  function chk(sync){if(!same())return;var m='הפירות ישרים בשלוש שורות, והפרדס מריח כמו ריבה.';if(sync)g.win(m);else g.tm.push(setTimeout(function(){g.win(m);},300));}
  [0,1,2].forEach(function(r){var line=el('div','display:flex;align-items:center;gap:4px',null,wrap),cs=[];
    var bl=el('button',BT+'flex:0 0 48px;height:48px;font-size:20px;background:#2a6a3a','◀',line);
    var mid=el('div','flex:1;min-width:0;display:flex;background:#3a2a14;border-radius:10px;padding:2px 0',null,line);
    for(var c=0;c<n;c++)cs.push(el('div','flex:1;min-width:0;text-align:center;font-size:22px;line-height:44px',null,mid));
    var br=el('button',BT+'flex:0 0 48px;height:48px;font-size:20px;background:#2a6a3a','▶',line);cells.push(cs);
    bl.onclick=function(){if(g.won)return;mv(r,-1);hist.push([r,-1]);paint();C.sfx('chat');chk();};
    br.onclick=function(){if(g.won)return;mv(r,1);hist.push([r,1]);paint();C.sfx('chat');chk();};});
  paint();
  g.solve=function(){rows=[FR.slice(),FR.slice(),FR.slice()];paint();chk(true);};
});

/* משחק 2. g_rose: "ערימת העציצים" - הפיכת מגש: לחיצה על עציץ הופכת אותו ואת כל מה שמעליו. הקטן למעלה, הגדול למטה */
variant('g_rose','pot-flip',function(box,g){
  var N=5,st=[],i,flips=0;
  for(i=1;i<=N;i++)st.push(i);
  function fl(k){var a=st.slice(0,k+1).reverse();for(var j=0;j<=k;j++)st[j]=a[j];}
  function ok(){for(var j=0;j<N;j++)if(st[j]!==j+1)return false;return true;}
  var q=0;while(q<7||ok()){fl(1+Math.floor(Math.random()*(N-1)));q++;}
  head(box,'🌹 ערימת העציצים','חמישה עציצי ורדים בגדלים שונים נערמו בבלגן. לחיצה על עציץ הופכת אותו ואת כל העציצים שמעליו. סדרו את הערימה כך שהקטן למעלה והגדול למטה.');
  var info=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:22px;direction:rtl',null,box);
  var col=el('div','display:flex;flex-direction:column;align-items:center;gap:5px;margin:8px auto;max-width:320px',null,box),bs=[];
  var CLS=['#c8402a','#d86a8a','#a8408a','#e89a2a','#8a5ad8'];
  function paint(){bs.forEach(function(b,j){var v=st[j];b.style.width=(34+v*13)+'%';b.style.background=CLS[v-1];b.textContent=new Array(v+1).join('🌹');});info.textContent='הפיכות: '+flips;}
  for(i=0;i<N;i++)(function(i){var b=el('button',BT+'min-height:48px;font-size:18px;',null,col);bs.push(b);
    b.onclick=function(){if(g.won)return;fl(i);flips++;C.sfx('chat');paint();if(ok()){var m='הערימה מסודרת! הוורדים מתנוססים בסדר מושלם.';g.tm.push(setTimeout(function(){g.win(m);},300));}};})(i);
  paint();
  g.solve=function(){for(var j=0;j<N;j++)st[j]=j+1;paint();g.win('הערימה מסודרת! הוורדים מתנוססים בסדר מושלם.');};
});

/* 3. g_court: טחנת רוח צבעונית על מוט; מסתובבת לאט, בלחיצה מסתובבת במהירות */
(function(){
  var X=20.6,Z=13.2,g=G(X,0,Z,-PI/2),pl=M(0x8a6a3a,.85),cl=[M(0xe8402a,.6),M(0x2a8ae8,.6),M(0xf0d020,.6),M(0x3ab04a,.6)],mt=M(0xd0d0d0,.4,.5);
  Cy(g,.02,.9,pl,0,.45,0);
  var wr=new T.Group();wr.position.set(0,.95,.04);g.add(wr);
  for(var i=0;i<4;i++){var bl=Bx(wr,.14,.14,.01,cl[i],0,0,0);var a=i*PI/2;bl.position.set(Math.cos(a)*.09,Math.sin(a)*.09,0);bl.rotation.z=a+.8;}
  El(wr,.025,.025,.025,mt,0,0,.01);
  var k0=0;
  C.items.g44_pinwheel=function(){k0=gt+3;C.sfx('chat');C.toast('🎡 טחנת הרוח מסתובבת כמו משוגעת. אין רוח בכלל, אבל היא לא מוכנה להודות בזה.');tone(600,.08,'triangle',.03);tone(760,.08,'triangle',.03,.1);tone(920,.1,'triangle',.03,.2);};
  hit('g44_pinwheel',X,.8,Z,.5);
  anim(function(t){var q=Math.max(0,(k0-t)/3);wr.rotation.z=-t*(q>0?9:.9);});
  F40('pinwheel','g_court');
})();

/* 4. g_veg: עפיפון על עמוד; מתנדנד ברוח, בלחיצה הזנב מתנופף */
(function(){
  var X=34.0,Z=-8.4,g=G(X,0,Z,.4),pl=M(0x8a6a3a,.85),rd=M(0xe8402a,.6),yl=M(0xf0d020,.6),bl=M(0x2a8ae8,.6),wh=M(0xf4f0e0,.8);
  Cy(g,.025,1.3,pl,0,.65,0);
  var ks=new T.Group();ks.position.set(0,1.3,0);g.add(ks);
  var kt=Bx(ks,.3,.3,.015,rd,0,.25,0);kt.rotation.z=PI/4;Bx(ks,.015,.4,.016,wh,0,.25,.01);var kh=Bx(ks,.4,.015,.016,wh,0,.25,.01);
  var bows=[];for(var i=0;i<5;i++){var b=Bx(ks,.07,.04,.012,i%2?yl:bl,0,.02-i*.1,0);bows.push(b);}
  var k0=0;
  C.items.g44_kite=function(){k0=gt+3;C.sfx('chat');C.toast('🪁 העפיפון מתנופף בשמחה. הוא מתכנן בריחה, אבל החוט קשור חזק מדי.');tone(700,.08,'sine',.03);tone(900,.08,'sine',.03,.1);};
  hit('g44_kite',X,1,Z,.5);
  anim(function(t){var q=Math.max(0,(k0-t)/3);ks.rotation.z=Math.sin(t*(q>0?5:1.2))*(q>0?.3:.1);bows.forEach(function(b,i){b.position.x=Math.sin(t*(q>0?9:2.5)-i*.8)*(q>0?.08:.035);});});
  F40('kite','g_veg');
})();

/* 5. g_green: קקטוס בעציץ עם פרח שנפתח ונסגר; בלחיצה הפרח מציץ */
(function(){
  var X=16.3,Z=32.9,g=G(X,0,Z,0),pt=M(0xb8562e,.85),gn=M(0x3a8a4a,.75),pk=M(0xf06aa8,.6),yl=M(0xf0d020,.6),sd=M(0x5a3a1a,.95);
  Cy(g,.17,.22,pt,0,.11,0);Cy(g,.19,.04,pt,0,.23,0);Cy(g,.15,.02,sd,0,.25,0);
  Cy(g,.07,.45,gn,0,.48,0);El(g,.07,.07,.07,gn,0,.72,0);var a1=Cy(g,.04,.2,gn,.1,.5,0);a1.rotation.z=-.9;El(g,.04,.04,.04,gn,.17,.58,0);var a2=Cy(g,.04,.18,gn,-.1,.42,0);a2.rotation.z=.9;El(g,.04,.04,.04,gn,-.17,.49,0);
  var fl=new T.Group();fl.position.set(0,.8,0);g.add(fl);var pts=[];for(var i=0;i<5;i++){var p=El(fl,.04,.02,.03,pk,0,0,0);pts.push(p);}El(fl,.02,.02,.02,yl,0,.01,0);
  var k0=0;
  C.items.g44_cactus=function(){k0=gt+3;C.sfx('chat');C.toast('🌵 פרח הקקטוס נפתח בבת אחת. הקוצים מבטיחים להתנהג יפה, הפעם.');tone(880,.1,'sine',.03);tone(1100,.15,'sine',.03,.12);};
  hit('g44_cactus',X,.5,Z,.45);
  anim(function(t){var q=Math.max(0,(k0-t)/3),o=q>0?1:(Math.sin(t*.5)*.5+.5);pts.forEach(function(p,i){var a=i/5*PI*2;p.position.set(Math.cos(a)*.05*o,0,Math.sin(a)*.05*o);p.rotation.set(0,-a,-.8*(1-o)+.2);p.scale.set(.04,.02,.03*(.4+.6*o));});});
  F40('cactus','g_green');
})();

/* 6. g_stable: סולם עם דלי תלוי שמתנדנד; בלחיצה הדלי מקרקש */
(function(){
  var X=29.4,Z=33.0,g=G(X,0,Z,.5),wd=M(0xa8743a,.85),mt=M(0x9aa0a8,.4,.5),wt=M(0x4a9ae0,.3);
  Bx(g,.04,1.3,.04,wd,-.18,.65,-.1).rotation.x=.12;Bx(g,.04,1.3,.04,wd,.18,.65,-.1).rotation.x=.12;
  for(var i=0;i<5;i++)Bx(g,.36,.03,.03,wd,0,.2+i*.24,-.1+(.2+i*.24)*-.1+.0);
  var bk=new T.Group();bk.position.set(0,1.1,.04);g.add(bk);
  Cy(bk,.1,.14,mt,0,-.16,0);Cy(bk,.085,.01,wt,0,-.095,0);Bx(bk,.2,.012,.012,mt,0,0,0);
  var k0=0;
  C.items.g44_ladder=function(){k0=gt+3;C.sfx('chat');C.toast('🪣 הדלי מקרקש על הסולם. מישהו השאיר אותו שם לפני שנה ועדיין מחכה שיחזרו.');tone(500,.1,'triangle',.04);tone(420,.1,'triangle',.04,.12);tone(500,.1,'triangle',.04,.25);};
  hit('g44_ladder',X,.7,Z,.5);
  anim(function(t){var q=Math.max(0,(k0-t)/3);bk.rotation.z=Math.sin(t*(q>0?7:1.3))*(q>0?.35:.06);});
  F40('ladder','g_stable');
})();
}catch(e){console.warn('r44_garden',e);}
});
