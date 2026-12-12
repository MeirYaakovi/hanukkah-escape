/* wing_r95_garden: ריצה 95 - הגן. 2 משחקים (g_veg ערוגות זוגיות, g_stable פרסות קופצות; 50/50, CASTLE.r95force) + 4 עצמים. */
addWing('r95_garden', function(C){
try{
var T=C.THREE,PI=Math.PI,inG=false,hits=[],gt=0;
var grp=new T.Group();grp.visible=false;C.scene.add(grp);grp.userData.r95=1;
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
function F74(key,room){C.feat=C.feat||{};C.feat['garden_r95_'+key]=room;C.feats=C.feats||[];C.feats.push('r95:garden-'+key);}
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}last=g;
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r95force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  nf.roomId=id;nf.isR24=true;nf.isR95=true;C.r95games=C.r95games||{};C.r95games[id]=nf;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=nf;F74('game_'+key,id);
}




/* משחק 1. g_veg: "ערוגות זוגיות" - טקוזי 6x6. אין שלוש זהות ברצף, בכל שורה ועמודה שלוש גזרים ושלוש חסות, ואין שתי שורות זהות */
variant('g_veg','binary-beds',function(box,g){
  var N=6,sol=[],clue,sel,pats=[];
  function rnd(n){return Math.floor(Math.random()*n);}
  for(var m=0;m<64;m++){var a=[],s=0,fine=true;for(var i=0;i<N;i++){var b=(m>>i)&1;a.push(b);s+=b;}
    for(var i=2;i<N;i++)if(a[i]===a[i-1]&&a[i]===a[i-2])fine=false;if(fine&&s===3)pats.push(a);}
  function colOk(rows){var k=rows.length;for(var c=0;c<N;c++){var s=0;for(var r=0;r<k;r++)s+=rows[r][c];if(s>3||k-s>3)return false;
      if(k>=3&&rows[k-1][c]===rows[k-2][c]&&rows[k-1][c]===rows[k-3][c])return false;}return true;}
  function colsDiff(rows){for(var c=0;c<N;c++)for(var d=c+1;d<N;d++){var same=true;for(var r=0;r<N;r++)if(rows[r][c]!==rows[r][d])same=false;if(same)return false;}return true;}
  function dfs(rows){if(rows.length===N)return colsDiff(rows);var ps=pats.slice().sort(function(){return Math.random()-.5;});
    for(var i=0;i<ps.length;i++){var p=ps[i];if(rows.some(function(q){return q.join()===p.join();}))continue;rows.push(p);if(colOk(rows)&&dfs(rows))return true;rows.pop();}return false;}
  dfs(sol);
  clue=[];sel=[];for(var r=0;r<N;r++){clue.push([]);sel.push([]);for(var c=0;c<N;c++){var k=Math.random()<.42;clue[r].push(k);sel[r].push(k?sol[r][c]:-1);}}
  head(box,'🥕 ערוגות זוגיות','בכל משבצת שותלים גזר או חסה. אסור שיהיו שלושה זהים ברצף, לא בשורה ולא בעמודה. בכל שורה ובכל עמודה יש בדיוק שלושה גזרים ושלוש חסות, ואין שתי שורות זהות. הצמחים הכהים כבר נשתלו. לחיצה: גזר, לחיצה נוספת: חסה, ועוד אחת: ריק.');
  var gr=el('div','display:grid;grid-template-columns:repeat(6,42px);gap:3px;justify-content:center;direction:ltr;margin:10px 0',null,box),cells=[];
  for(var r=0;r<N;r++){cells.push([]);for(var c=0;c<N;c++)(function(r,c){var b=el('button',BT+'width:42px;height:42px;font-size:24px;line-height:1',null,gr);
    b.onclick=function(){if(g.won||clue[r][c])return;sel[r][c]=sel[r][c]<1?sel[r][c]+1:-1;paint();C.sfx('chat');chk();};cells[r].push(b);})(r,c);}
  function bad(){var b=[];for(var r=0;r<N;r++)b.push([0,0,0,0,0,0]);
    for(var r=0;r<N;r++)for(var c=0;c<N;c++){var v=sel[r][c];if(v<0)continue;
      if(c>=2&&sel[r][c-1]===v&&sel[r][c-2]===v)b[r][c]=b[r][c-1]=b[r][c-2]=1;
      if(r>=2&&sel[r-1][c]===v&&sel[r-2][c]===v)b[r][c]=b[r-1][c]=b[r-2][c]=1;}
    for(var r=0;r<N;r++){var s=0;for(var c=0;c<N;c++)s+=sel[r][c]===0?1:0;var t=0;for(var c=0;c<N;c++)t+=sel[r][c]===1?1:0;if(s>3||t>3)for(var c=0;c<N;c++)b[r][c]=1;}
    for(var c=0;c<N;c++){var s=0,t=0;for(var r=0;r<N;r++){s+=sel[r][c]===0?1:0;t+=sel[r][c]===1?1:0;}if(s>3||t>3)for(var r=0;r<N;r++)b[r][c]=1;}return b;}
  function paint(){var b=bad();for(var r=0;r<N;r++)for(var c=0;c<N;c++){var v=sel[r][c],e=cells[r][c];e.textContent=v===0?'🥕':v===1?'🥬':'';
    e.style.background=b[r][c]?'#7a2a2a':clue[r][c]?'#3a2a14':'#4d6a2a';}}
  function ok(){for(var r=0;r<N;r++)for(var c=0;c<N;c++)if(sel[r][c]<0)return false;var b=bad();for(var r=0;r<N;r++)for(var c=0;c<N;c++)if(b[r][c])return false;
    for(var r=0;r<N;r++)for(var q=r+1;q<N;q++)if(sel[r].join()===sel[q].join())return false;
    for(var c=0;c<N;c++)for(var d=c+1;d<N;d++){var same=true;for(var r=0;r<N;r++)if(sel[r][c]!==sel[r][d])same=false;if(same)return false;}return true;}
  function chk(){if(ok())g.tm.push(setTimeout(function(){g.win('כל הערוגות שתולות בסדר מופתי, בלי שלושה ברצף. הגנן מהנהן בשקט.');},400));}
  paint();
  g.solve=function(){for(var r=0;r<N;r++)for(var c=0;c<N;c++)sel[r][c]=sol[r][c];paint();if(ok())g.win('הערוגות שתולות.');};
});

/* משחק 2. g_stable: "פרסות קופצות" - סוליטר פגים על לוח צלב. קופצים מעל פרסה סמוכה לחור ריק, והפרסה שקפצו מעליה נאספת. נשארת פרסה אחת */
variant('g_stable','horseshoe-peg',function(box,g){
  var N=7,CS=36,st,start,sol=[],selp=null,moves=0;
  function valid(r,c){return r>=0&&r<N&&c>=0&&c<N&&!((r<2||r>4)&&(c<2||c>4));}
  var D=[[0,1],[0,-1],[1,0],[-1,0]];
  function gen(){var s=[];for(var r=0;r<N;r++)s.push([0,0,0,0,0,0,0]);s[3][3]=1;sol=[];
    for(var k=0;k<7;k++){var opts=[];
      for(var r=0;r<N;r++)for(var c=0;c<N;c++)if(s[r][c]===1)D.forEach(function(d){var br=r+d[0],bc=c+d[1],ar=r+2*d[0],ac=c+2*d[1];if(valid(br,bc)&&valid(ar,ac)&&!s[br][bc]&&!s[ar][ac])opts.push([r,c,br,bc,ar,ac]);});
      if(!opts.length)break;var o=opts[Math.floor(Math.random()*opts.length)];s[o[0]][o[1]]=0;s[o[2]][o[3]]=1;s[o[4]][o[5]]=1;sol.unshift([o[4],o[5],o[2],o[3],o[0],o[1]]);}
    return s;}
  start=gen();st=start.map(function(x){return x.slice();});
  head(box,'🐴 פרסות קופצות','על הלוח פזורות פרסות. בוחרים פרסה וקופצים בה מעל פרסה סמוכה אל חור ריק מיד אחריה, בקו ישר. הפרסה שקפצתם מעליה נאספת. אם נשארה פרסה אחת בלבד, האורווה מסודרת. נתקעתם? לחצו אפס.');
  var info=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:22px;direction:rtl',null,box);
  var W=N*(CS+3),gr=el('div','display:grid;grid-template-columns:repeat(7,'+CS+'px);gap:3px;justify-content:center;direction:ltr;margin:8px 0',null,box),cells=[];
  for(var r=0;r<N;r++){cells.push([]);for(var c=0;c<N;c++)(function(r,c){var b=el('button',BT+'width:'+CS+'px;height:'+CS+'px;font-size:20px;line-height:1;border-radius:18px',null,gr);
    if(!valid(r,c)){b.style.visibility='hidden';b.disabled=true;}
    b.onclick=function(){tap(r,c);};cells[r].push(b);})(r,c);}
  var rb=el('button',BT+'display:block;margin:6px auto;width:120px;height:40px;font-size:16px;background:#5a3a1e',' איפוס',box);
  rb.onclick=function(){if(g.won)return;st=start.map(function(x){return x.slice();});selp=null;moves=0;paint();};
  function count(){var n=0;for(var r=0;r<N;r++)for(var c=0;c<N;c++)n+=st[r][c];return n;}
  function canMove(){for(var r=0;r<N;r++)for(var c=0;c<N;c++)if(st[r][c])for(var i=0;i<4;i++){var d=D[i],br=r+d[0],bc=c+d[1],ar=r+2*d[0],ac=c+2*d[1];if(valid(ar,ac)&&st[br][bc]&&!st[ar][ac])return true;}return false;}
  function tap(r,c){if(g.won)return;
    if(st[r][c]){selp=(selp&&selp[0]===r&&selp[1]===c)?null:[r,c];paint();C.sfx('chat');return;}
    if(selp){var dr=r-selp[0],dc=c-selp[1],br=selp[0]+dr/2,bc=selp[1]+dc/2;
      if((Math.abs(dr)===2&&dc===0||Math.abs(dc)===2&&dr===0)&&st[br][bc]){st[selp[0]][selp[1]]=0;st[br][bc]=0;st[r][c]=1;selp=null;moves++;C.sfx('chat');paint();
        if(count()===1)g.tm.push(setTimeout(function(){g.win('פרסה אחת נשארה על הלוח. הסוסים עוברים לישון בראש שקט.');},400));return;}}
    C.sfx('bad');}
  function paint(){for(var r=0;r<N;r++)for(var c=0;c<N;c++){if(!valid(r,c))continue;var e=cells[r][c],v=st[r][c],s=selp&&selp[0]===r&&selp[1]===c;
      e.textContent=v?'🧲':'';e.style.background=s?'#b8862a':v?'#6a4a26':'#2a1c0e';}
    info.textContent=count()===1?'':canMove()?('פרסות על הלוח: '+count()):'אין עוד קפיצות. לחצו אפס.';}
  paint();
  g.solve=function(){st=start.map(function(x){return x.slice();});sol.forEach(function(m){st[m[0]][m[1]]=0;st[m[2]][m[3]]=0;st[m[4]][m[5]]=1;});
    paint();if(count()===1)g.win('הלוח מסודר.');};
});

/* 3. g_veg: פעמוני רוח על עמוד עץ */
(function(){
  var X=31.05,Z=-6.15,g=G(X,0,Z,0),wd=M(0x7a5230,.9),mt=M(0xc9ccd0,.35,.8),k0=-9,tb=[];
  Cy(g,.05,1.9,wd,0,.95,0);Bx(g,.9,.05,.05,wd,.4,1.85,0);Cy(g,.2,.06,M(0x8a8a86,.95),0,.03,0);
  [0,1,2,3,4].forEach(function(i){var p=new T.Group();p.position.set(.1+i*.18,1.83,0);g.add(p);Cy(p,.015,.05,wd,0,0,0);var t=Cy(p,.025,.35+i%3*.12,mt,0,-.3-(i%3)*.06,0);tb.push(p);});
  
  C.items.g95_chime=function(){k0=gt+4;C.sfx('chat');C.toast('🎐 פעמוני הרוח מצלצלים בפנטטוניקה. הגנן אומר שזה מרגיע את העגבניות, והעגבניות מעולם לא התלוננו.');[523,587,659,784,880].forEach(function(f,i){tone(f,.9,'sine',.03,i*.13);});};
  hit('g95_chime',X+.3,1.5,Z,.7);
  anim(X,Z,function(t){var q=Math.max(0,(k0-t)/4);for(var i=0;i<5;i++)tb[i].rotation.z=Math.sin(t*.9+i)*.03+q*Math.sin(t*11+i*1.7)*.22;});
  F74('chime','g_veg');
})();

/* 4. g_orchard: סולם קטיף נשען עם ארגז תפוחים; בלחיצה תפוח נופל ומקפץ */
(function(){
  var X=40.9,Z=13.85,g=G(X,0,Z,PI),wd=M(0x9a6a36,.9),ap=M(0xc0302a,.6),k0=-9;
  var rl=Bx(g,.05,1.9,.05,wd,-.2,.95,-.25);rl.rotation.x=.18;var rr=Bx(g,.05,1.9,.05,wd,.2,.95,-.25);rr.rotation.x=.18;
  for(var i=0;i<6;i++){var r=Cy(g,.015,.4,wd,0,.3+i*.28,-.25-i*.05+.0);r.rotation.z=PI/2;r.position.z=-.25-(.3+i*.28-.95)*.18;}
  var cr=Bx(g,.6,.25,.45,M(0xb08040,.95),.2,.125,.55);
  for(var i=0;i<4;i++)El(g,.09,.09,.09,ap,.05+(i%2)*.2+(i>1?.1:0),.28,.48+(i>1?.13:0)-.04);
  var fa=El(g,.09,.09,.09,ap,.25,1.6,.55);fa.visible=false;
  C.items.g95_ladder=function(){k0=gt;C.sfx('chat');C.toast('🍎 תפוח נופל מהסולם ישר לארגז. כוח המשיכה גילה אותו לפני ניוטון, אבל עדיין לא קיבל על כך קרדיט.');tone(700,.1,'sine',.04);tone(330,.08,'triangle',.05,.45);tone(330,.08,'triangle',.04,.75);};
  hit('g95_ladder',X,1.0,Z-.3,.7);
  anim(X,Z,function(t){var u=t-k0;if(u<0||u>1.5){fa.visible=false;return;}fa.visible=true;var y=1.6;
    if(u<.45)y=1.6-9.8*.5*u*u*3.2;else{var v=u-.45;y=.32+Math.abs(Math.sin(v*5))*.2*Math.exp(-v*2.5);}fa.position.y=Math.max(.3,y);});
  F74('ladder','g_orchard');
})();

/* 5. g_green: קערת ציפורים עם דרור קטן; בלחיצה מתיז מים ומצייץ */
(function(){
  var X=16.4,Z=31.2,g=G(X,0,Z,0),st=M(0x9a9a96,.95),wt=new T.MeshStandardMaterial({color:0x6ab8d8,roughness:.1,transparent:true,opacity:.7}),br=M(0x8a6a44,.9),k0=-9;
  Cy(g,.14,.7,st,0,.35,0);Cy(g,.4,.08,st,0,.74,0);Cy(g,.34,.03,wt,0,.78,0);Cy(g,.22,.1,st,0,.02,0).scale.y=1;
  var bd=new T.Group();bd.position.set(.22,.82,.05);g.add(bd);
  El(bd,.07,.06,.1,br,0,.06,0);El(bd,.045,.045,.045,br,0,.12,.08);Cn(bd,.015,.05,M(0xe0a030,.8),0,.12,.14).rotation.x=PI/2;El(bd,.03,.02,.07,M(0x5a4228,.9),0,.07,-.1);
  var rg=new T.Mesh(new T.RingGeometry(.9,1,16),new T.MeshBasicMaterial({color:0xcfefff,transparent:true,opacity:0,depthWrite:false,side:2}));rg.rotation.x=-PI/2;rg.position.y=.8;g.add(rg);
  C.items.g95_birdbath=function(){k0=gt;C.sfx('chat');C.toast('🐦 הדרור קופץ, מתיז מים וצייץ משהו על ניקיון אישי. אף אחד לא התנדב להתווכח איתו.');tone(2200,.07,'sine',.03);tone(2600,.07,'sine',.03,.12);tone(2300,.1,'sine',.03,.25);};
  hit('g95_birdbath',X,.9,Z,.6);
  anim(X,Z,function(t){var u=t-k0,q=u>=0&&u<1.4;bd.position.y=.82+(q?Math.abs(Math.sin(u*9))*.07*(1-u/1.4):0);bd.rotation.y=Math.sin(t*.6)*.5+(q?Math.sin(u*14)*.3:0);bd.rotation.x=Math.sin(t*3)*.04;
    if(q){rg.visible=true;var s=.1+u*.3;rg.scale.setScalar(s);rg.material.opacity=.5*(1-u/1.4);}else rg.visible=false;});
  F74('birdbath','g_green');
})();

/* 6. g_rose: פינווילים צבעוניים בערוגה, מסתובבים לאט וחזק בלחיצה */
(function(){
  var X=22.6,Z=-8.3,g=G(X,0,Z,0),k0=-9,cols=[0xe03a3a,0xf0c030,0x3a8ae0,0x4ac060],pw=[],ang=[0,0];
  [[0,0,1.65],[.45,.12,1.35]].forEach(function(p,j){var s=new T.Group();s.position.set(p[0],0,p[1]);g.add(s);Cy(s,.012,p[2],M(0x8a6a44,.9),0,p[2]/2,0);
    var h=new T.Group();h.position.set(0,p[2],.03);s.add(h);
    for(var i=0;i<4;i++){var b=Bx(h,.17,.17,.008,M(cols[(i+j)%4],.7),0,0,0);b.position.set(Math.cos(i*PI/2+.8)*.09,Math.sin(i*PI/2+.8)*.09,0);b.rotation.z=i*PI/2+.8-PI/4;}
    El(h,.02,.02,.02,M(0xffffff,.6),0,0,.01);pw.push(h);});
  C.items.g95_pinwheel=function(){k0=gt+4;C.sfx('chat');C.toast('🎡 הפינוויל מסתחרר בשמחה. הוורדים מתעקשים שהם לא מסתחררים, אלא מתכווננים לרוח.');tone(660,.2,'triangle',.025);tone(880,.3,'triangle',.025,.12);};
  hit('g95_pinwheel',X+.2,1.4,Z,.7);
  var lt=0;
  anim(X,Z,function(t){var dt=Math.min(.1,t-lt);lt=t;var q=Math.max(0,(k0-t)/4);for(var i=0;i<2;i++){ang[i]+=dt*(1.2+i*.5+q*14);pw[i].rotation.z=-ang[i];}});
  F74('pinwheel','g_rose');
})();
}catch(e){console.warn('r95_garden',e);}
});
