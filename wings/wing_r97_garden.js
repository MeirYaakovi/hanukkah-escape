/* wing_r97_garden: ריצה 97 - הגן. 2 משחקים (g_pond סירות על האגם, g_court כלובי הגן; 50/50, CASTLE.r97force) + 4 עצמים. */
addWing('r97_garden', function(C){
try{
var T=C.THREE,PI=Math.PI,inG=false,hits=[],gt=0;
var grp=new T.Group();grp.visible=false;C.scene.add(grp);grp.userData.r97=1;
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
function F96(key,room){C.feat=C.feat||{};C.feat['garden_r97_'+key]=room;C.feats=C.feats||[];C.feats.push('r97:garden-'+key);}
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}last=g;
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r97force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  nf.roomId=id;nf.isR24=true;nf.isR97=true;C.r97games=C.r97games||{};C.r97games[id]=nf;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=nf;F96('game_'+key,id);
}




/* משחק 1. g_pond: "סירות על האגם" - קרב ספינות לבד. שלוש סירות (3,2,2) על רשת 6x6, בלי מגע ביניהן. המספרים בשוליים אומרים כמה משבצות סירה יש בכל שורה ועמודה. יש 16 זריקות */
variant('g_pond','boats',function(box,g){
  var N=6,L=[3,2,2],SH=16,ship,id,sol=[],st,shots,hitsN=0,total=7;
  function rnd(n){return Math.floor(Math.random()*n);}
  function place(){for(var tries=0;tries<500;tries++){var occ=[];for(var r=0;r<N;r++)occ.push([0,0,0,0,0,0]);var okAll=true;sol=[];
      for(var k=0;k<L.length&&okAll;k++){var done=false;
        for(var t=0;t<60&&!done;t++){var h=Math.random()<.5,r0=rnd(h?N:N-L[k]+1),c0=rnd(h?N-L[k]+1:N),cs=[],fine=true;
          for(var i=0;i<L[k];i++)cs.push([r0+(h?0:i),c0+(h?i:0)]);
          cs.forEach(function(p){for(var a=-1;a<=1;a++)for(var b=-1;b<=1;b++){var rr=p[0]+a,cc=p[1]+b;if(rr>=0&&rr<N&&cc>=0&&cc<N&&occ[rr][cc])fine=false;}});
          if(fine){cs.forEach(function(p){occ[p[0]][p[1]]=k+1;});sol.push(cs);done=true;}}
        if(!done)okAll=false;}
      if(okAll){ship=occ;return;}}
    ship=null;}
  place();
  head(box,'⛵ סירות על האגם','שלוש סירות מסתתרות בערפל: אחת באורך שלוש משבצות ושתיים באורך שתיים. הן לא נוגעות זו בזו, גם לא באלכסון. המספרים בשוליים אומרים כמה משבצות סירה יש בכל שורה ועמודה. לחצו על משבצת כדי לשגר אליה אבן. יש לכם '+SH+' זריקות.');
  var info=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:22px;direction:rtl',null,box);
  var gr=el('div','display:grid;grid-template-columns:repeat(7,40px);gap:3px;justify-content:center;direction:ltr;margin:8px 0',null,box),cells=[],rowT=[],colT=[];
  for(var r=0;r<N;r++){rowT.push(0);colT.push(0);}
  for(var r=0;r<N;r++)for(var c=0;c<N;c++)if(ship[r][c]){rowT[r]++;colT[c]++;}
  for(var c=0;c<N;c++){}
  var corner=el('div','width:40px;height:30px',null,gr);
  for(var c=0;c<N;c++)el('div','width:40px;height:30px;line-height:30px;text-align:center;color:#ffe9b0;font-weight:bold',String(colT[c]),gr);
  for(var r=0;r<N;r++){cells.push([]);el('div','width:40px;height:40px;line-height:40px;text-align:center;color:#ffe9b0;font-weight:bold',String(rowT[r]),gr);
    for(var c=0;c<N;c++)(function(r,c){var b=el('button',BT+'width:40px;height:40px;font-size:22px;line-height:1;background:#2c5878',null,gr);b.onclick=function(){fire(r,c);};cells[r].push(b);})(r,c);}
  st=[];for(var r=0;r<N;r++)st.push([0,0,0,0,0,0]);shots=SH;
  function sunk(k){return sol[k].every(function(p){return st[p[0]][p[1]]===2;});}
  function paint(){for(var r=0;r<N;r++)for(var c=0;c<N;c++){var v=st[r][c],e=cells[r][c];e.textContent=v===2?'⛵':v===1?'💧':'';e.style.background=v===2?'#b8862a':v===1?'#1f3f58':'#2c5878';}
    if(hitsN<total)info.textContent='זריקות שנותרו: '+shots+'   משבצות סירה שנפגעו: '+hitsN+' מתוך '+total;}
  function fire(r,c){if(g.won||st[r][c])return;shots--;
    if(ship[r][c]){st[r][c]=2;hitsN++;C.sfx('chat');var k=ship[r][c]-1;
      if(hitsN>=total){paint();info.textContent='כל הסירות נפגעו';g.tm.push(setTimeout(function(){g.win('שלוש הסירות שקעו באגם, והברווזים מוחאים כפיים בכנפיים.');},500));return;}
      paint();if(sunk(k))info.textContent='סירה שלמה שקעה. עוד '+(total-hitsN)+' משבצות.';return;}
    st[r][c]=1;C.sfx('bad');paint();
    if(shots<=0){info.textContent='נגמרו הזריקות. הערפל מתפזר והסירות מתחבאות מחדש במקום הקודם.';
      g.tm.push(setTimeout(function(){if(g.won)return;for(var a=0;a<N;a++)for(var b=0;b<N;b++)st[a][b]=0;hitsN=0;shots=SH;paint();},1600));}}
  paint();
  g.solve=function(){sol.forEach(function(cs){cs.forEach(function(p){if(!st[p[0]][p[1]]){st[p[0]][p[1]]=2;hitsN++;}});});paint();if(hitsN>=total)g.win('הסירות נחשפו.');};
});

/* משחק 2. g_court: "כלובי הגן" - ריבוע 4x4 עם כלובים. בכל שורה ובכל עמודה המספרים 1-4 פעם אחת. הסכום בכל כלוב (מסגרת עבה) חייב להיות המספר הקטן שבפינה */
variant('g_court','cages',function(box,g){
  var N=4,sol=[],cage=[],cages=[],val=[];
  function sh(a){return a.sort(function(){return Math.random()-.5;});}
  var pr=sh([0,1,2,3]),pc=sh([0,1,2,3]),ps=sh([1,2,3,4]);
  for(var r=0;r<N;r++){sol.push([]);for(var c=0;c<N;c++)sol[r].push(ps[(pr[r]+pc[c])%4]-0);}
  for(var r=0;r<N;r++){cage.push([-1,-1,-1,-1]);val.push([0,0,0,0]);}
  var order=[];for(var r=0;r<N;r++)for(var c=0;c<N;c++)order.push([r,c]);sh(order);
  function nb(r,c){var o=[];[[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){var a=r+d[0],b=c+d[1];if(a>=0&&a<N&&b>=0&&b<N&&cage[a][b]<0)o.push([a,b]);});return o;}
  order.forEach(function(p){if(cage[p[0]][p[1]]>=0)return;var id=cages.length,cs=[p];cage[p[0]][p[1]]=id;
    for(var k=0;k<2;k++){if(Math.random()>(k?.35:.8))break;var o=[];cs.forEach(function(q){nb(q[0],q[1]).forEach(function(x){o.push(x);});});if(!o.length)break;var x=o[Math.floor(Math.random()*o.length)];cage[x[0]][x[1]]=id;cs.push(x);}
    var s=0;cs.forEach(function(q){s+=sol[q[0]][q[1]];});cages.push({cs:cs,sum:s});});
  head(box,'🔢 כלובי הגן','בכל שורה ובכל עמודה המספרים 1 עד 4 מופיעים פעם אחת בדיוק. הקווים העבים מקיפים כלובים: סכום המספרים בכל כלוב שווה למספר הקטן שבפינתו. לחיצה על משבצת מחליפה את המספר: 1, 2, 3, 4 וריק.');
  var gr=el('div','display:grid;grid-template-columns:repeat(4,64px);gap:0;justify-content:center;direction:ltr;margin:12px 0',null,box),cells=[];
  var cols=['#3d5a2a','#5a4a2a','#2a4a5a','#5a2a4a','#4a5a2a','#2a5a4a'];
  for(var r=0;r<N;r++){cells.push([]);for(var c=0;c<N;c++)(function(r,c){var id=cage[r][c];
    var edge=function(a,b){return(a<0||a>=N||b<0||b>=N||cage[a][b]!==id)?'3px solid #ffe9b0':'1px solid rgba(255,255,255,.18)';};
    var b=el('button','position:relative;width:64px;height:64px;color:#fff;font-size:26px;font-weight:bold;cursor:pointer;touch-action:manipulation;padding:0;border-radius:0;background:'+cols[id%cols.length]+';border-top:'+edge(r-1,c)+';border-bottom:'+edge(r+1,c)+';border-left:'+edge(r,c-1)+';border-right:'+edge(r,c+1),null,gr);
    var first=cages[id].cs.every(function(q){return q[0]>r||(q[0]===r&&q[1]>=c);});
    if(first)el('span','position:absolute;top:2px;left:4px;font-size:13px;color:#ffe9b0;font-weight:bold',String(cages[id].sum),b);
    var tx=el('span','',null,b);b.tx=tx;
    b.onclick=function(){if(g.won)return;val[r][c]=(val[r][c]+1)%5;paint();C.sfx('chat');chk();};cells[r].push(b);})(r,c);}
  function conflicts(){var b=[];for(var r=0;r<N;r++)b.push([0,0,0,0]);
    for(var r=0;r<N;r++)for(var c=0;c<N;c++){var v=val[r][c];if(!v)continue;for(var k=0;k<N;k++){if(k!==c&&val[r][k]===v)b[r][c]=1;if(k!==r&&val[k][c]===v)b[r][c]=1;}}
    cages.forEach(function(cg){var s=0,full=true;cg.cs.forEach(function(q){var v=val[q[0]][q[1]];s+=v;if(!v)full=false;});if(s>cg.sum||(full&&s!==cg.sum))cg.cs.forEach(function(q){b[q[0]][q[1]]=1;});});return b;}
  function paint(){var b=conflicts();for(var r=0;r<N;r++)for(var c=0;c<N;c++){var e=cells[r][c];e.tx.textContent=val[r][c]?String(val[r][c]):'';e.tx.style.color=b[r][c]?'#ff8a7a':'#fff';}}
  function ok(){for(var r=0;r<N;r++)for(var c=0;c<N;c++)if(!val[r][c])return false;var b=conflicts();for(var r=0;r<N;r++)for(var c=0;c<N;c++)if(b[r][c])return false;
    for(var r=0;r<N;r++){var sr=0,sc=0;for(var c=0;c<N;c++){sr+=1<<val[r][c];sc+=1<<val[c][r];}if(sr!==30||sc!==30)return false;}return true;}
  function chk(){if(ok())g.tm.push(setTimeout(function(){g.win('כל הכלובים מסתכמים בדיוק. המזרקה מתיזה בהנאה.');},400));}
  paint();
  g.solve=function(){for(var r=0;r<N;r++)for(var c=0;c<N;c++)val[r][c]=sol[r][c];paint();if(ok())g.win('הכלובים סגורים.');};
});

/* 3. g_orchard: גלגל ענק זעיר עם שישה פנסים; בלחיצה מסתובב מהר */
(function(){
  var X=34.9,Z=4.8,g=G(X,0,Z,-PI/2),wd=M(0x8a5a2e,.9),mt=M(0xc9a040,.4,.6),k0=-9,ang=0,lt=0,gd=[];
  var base=Bx(g,.9,.08,1.5,M(0x6a4a2a,.95),0,.04,0);
  [-.55,.55].forEach(function(z){var l1=Bx(g,.07,1.6,.07,wd,.12,.8,z);l1.rotation.z=.16;var l2=Bx(g,.07,1.6,.07,wd,-.12,.8,z);l2.rotation.z=-.16;});
  Cy(g,.05,1.3,mt,0,1.5,0).rotation.x=PI/2;
  var wh=new T.Group();wh.position.set(0,1.5,0);g.add(wh);
  [-.12,.12].forEach(function(z){var tr=mesh(wh,new T.TorusGeometry(.95,.025,5,20),mt,0,0,z);});
  for(var i=0;i<6;i++){var a=i*PI/3;var sp=Bx(wh,.02,1.9,.02,mt,0,0,0);sp.rotation.z=a;
    var gp=new T.Group();gp.position.set(Math.sin(a)*.95,Math.cos(a)*.95,0);wh.add(gp);gd.push(gp);
    Bx(gp,.03,.16,.03,mt,0,-.08,0);Bx(gp,.22,.14,.3,M([0xd84a3a,0x3a8ad8,0xe0b030,0x4ac060,0xb04ad0,0xf08a30][i],.7),0,-.22,0);}
  var lamp=new T.MeshBasicMaterial({color:0xffd070});
  for(var i=0;i<6;i++){var a=i*PI/3+PI/6;El(wh,.04,.04,.04,lamp,Math.sin(a)*.95,Math.cos(a)*.95,.15);}
  C.items.g97_ferris=function(){k0=gt+4;C.sfx('chat');C.toast('🎡 גלגל הענק הזעיר מסתובב. הפנסים נוסעים בו בגאווה, והחגבים בשורה הראשונה מבקשים שיחזירו להם את הכסף.');[392,523,659,784].forEach(function(f,i){tone(f,.35,'triangle',.03,i*.1);});};
  hit('g97_ferris',X,1.5,Z,1.1);
  anim(X,Z,function(t){var dt=Math.min(.1,t-lt);lt=t;var q=Math.max(0,(k0-t)/4);ang+=dt*(.3+q*5);wh.rotation.z=-ang;for(var i=0;i<6;i++)gd[i].rotation.z=ang;});
  F96('ferris','g_orchard');
})();

/* 4. g_stable: מחרשה ישנה בתלם; בלחיצה גוש אדמה קופץ והגלגל מסתובב */
(function(){
  var X=27.0,Z=27.2,g=G(X,0,Z,PI/2),wd=M(0x7a5230,.9),ir=M(0x4a4a50,.5,.6),sd=M(0x5a3c24,1),k0=-9,wl,cl;
  for(var i=0;i<4;i++)El(g,.5,.07,.14,sd,0,.05,-.6+i*.4+(i%2)*.06);
  Bx(g,.07,.08,1.7,wd,0,.75,.1).rotation.x=-.18;
  [-.12,.12].forEach(function(x){var h=Bx(g,.05,.06,.9,wd,x,.9,.95);h.rotation.x=.45;h.position.y=.95;});
  Bx(g,.3,.05,.05,wd,0,1.2,1.3);
  Bx(g,.05,.5,.05,wd,0,.4,-.5);
  var bl=Bx(g,.05,.28,.5,ir,0,.15,-.55);bl.rotation.x=-.45;
  wl=new T.Group();wl.position.set(.2,.3,-.45);g.add(wl);
  var rm=mesh(wl,new T.TorusGeometry(.28,.03,5,12),wd,0,0,0);rm.rotation.y=PI/2;
  for(var i=0;i<4;i++){var sp=Bx(wl,.03,.54,.03,wd,0,0,0);sp.rotation.x=i*PI/4;}
  cl=El(g,.09,.07,.09,sd,0,.2,-.8);cl.visible=false;
  C.items.g97_plow=function(){k0=gt;C.sfx('chat');C.toast('🌾 המחרשה העתיקה חורקת קדימה ומפילה גוש אדמה. החרוש מבטיח שאחרי החג היא תחרוש לבד, כשאף אחד לא מסתכל.');tone(180,.18,'sawtooth',.03);tone(150,.2,'sawtooth',.03,.2);tone(300,.08,'triangle',.04,.45);};
  hit('g97_plow',X,.6,Z,.9);
  anim(X,Z,function(t){var u=t-k0,q=u>=0&&u<1.4;if(q){wl.rotation.x=-u*2.2;cl.visible=true;var y=.2+Math.max(0,Math.sin(u*PI/.7))*.35*(u<.7?1:0);cl.position.set(0,y,-.8-u*.25);}else cl.visible=false;});
  F96('plow','g_stable');
})();

/* 5. g_green: שוקת מים עם סירת מפרשים צעצוע; בלחיצה הסירה שטה לצד השני */
(function(){
  var X=22.0,Z=25.5,g=G(X,0,Z,0),wd=M(0x8a6a44,.9),wt=new T.MeshStandardMaterial({color:0x5aa8d0,roughness:.1,transparent:true,opacity:.8}),k0=-9;
  Bx(g,1.9,.4,.08,wd,0,.2,.4);Bx(g,1.9,.4,.08,wd,0,.2,-.4);Bx(g,.08,.4,.88,wd,.95,.2,0);Bx(g,.08,.4,.88,wd,-.95,.2,0);Bx(g,1.8,.04,.8,wd,0,.03,0);
  Bx(g,1.8,.02,.74,wt,0,.32,0);
  [-.8,.8].forEach(function(x){[-.3,.3].forEach(function(z){Bx(g,.1,.3,.1,wd,x,-.0,z);});});
  var bt=new T.Group();bt.position.set(-.5,.36,0);g.add(bt);
  var hl=Bx(bt,.5,.08,.2,M(0xd84a3a,.7),0,.02,0);Cn(bt,.1,.12,M(0xd84a3a,.7),.3,.02,0).rotation.z=-PI/2;
  Cy(bt,.012,.5,wd,0,.3,0);
  var sh=new T.Shape();sh.moveTo(0,0);sh.lineTo(.3,0);sh.lineTo(0,.45);sh.lineTo(0,0);
  var sl=mesh(bt,new T.ShapeGeometry(sh),new T.MeshStandardMaterial({color:0xf4f0e0,roughness:.9,side:2}),0,.07,0);sl.position.x=.015;
  C.items.g97_sailboat=function(){k0=gt;C.sfx('chat');C.toast('⛵ סירת הצעצוע שטה מקצה אחד של השוקת לשני ובחזרה. הקברניט, שבלול קטן, עדיין מתעקש שהוא הקפטן.');tone(880,.12,'sine',.03);tone(1100,.1,'sine',.03,.2);};
  hit('g97_sailboat',X,.5,Z,.8);
  anim(X,Z,function(t){var u=t-k0,x=-.5;if(u>=0&&u<4)x=-.5+Math.sin(u/4*PI)*1.0;bt.position.x=x;bt.position.y=.36+Math.sin(t*2)*.008;bt.rotation.z=Math.sin(t*1.7)*.05;bt.rotation.x=Math.sin(t*1.3)*.04;});
  F96('sailboat','g_green');
})();

/* 6. g_rose: מגלשת ילדים קטנה עם כדור שמחליק; בלחיצה הכדור מחליק למטה ומתגלגל */
(function(){
  var X=17.9,Z=-6.5,g=G(X,0,Z,PI/2),wd=M(0xb8742a,.85),rd=M(0xd04a3a,.7),mt=M(0xa8acb0,.4,.6),k0=-9,ball;
  [-.28,.28].forEach(function(x){Bx(g,.05,1.4,.05,wd,x,.7,-.75);Bx(g,.05,1.4,.05,wd,x,.7,-.35);});
  for(var i=0;i<4;i++)Bx(g,.56,.04,.06,wd,0,.25+i*.28,-.82);
  Bx(g,.6,.05,.5,wd,0,1.4,-.55);
  Bx(g,.05,.3,.5,wd,.29,1.55,-.55);Bx(g,.05,.3,.5,wd,-.29,1.55,-.55);Bx(g,.6,.3,.05,wd,0,1.55,-.8);
  var an=Math.atan2(1.15,1.5),len=Math.sqrt(1.15*1.15+1.5*1.5);
  var sl=Bx(g,.5,.04,len,mt,0,.85,.45);sl.rotation.x=an;
  [-.27,.27].forEach(function(x){var s=Bx(g,.04,.08,len,rd,x,.88,.45);s.rotation.x=an;});
  Bx(g,.5,.04,.3,mt,0,.12,1.35);
  ball=El(g,.1,.1,.1,M(0xe8c030,.5),0,1.52,-.5);
  C.items.g97_slide=function(){k0=gt;C.sfx('chat');C.toast('🛝 הכדור מחליק במגלשה, ושורק לכל אורכה. בגן הוורדים כבר הכריזו שזו המגלשה הכי בטוחה, כי אין בה אף ילד.');for(var i=0;i<6;i++)tone(900-i*110,.1,'sine',.03,i*.09);};
  hit('g97_slide',X,.9,Z,.9);
  anim(X,Z,function(t){var u=t-k0;if(u<0||u>3.5){ball.position.set(0,1.52,-.5);return;}
    if(u<1.2){var f=u/1.2;f=f*f;ball.position.set(0,1.55-f*1.2,-.3+f*1.5);}
    else{var v=u-1.2;ball.position.set(0,.14+Math.abs(Math.sin(v*6))*.12*Math.exp(-v*1.6),1.25+v*.9*Math.exp(-v*.8));}});
  F96('slide','g_rose');
})();
}catch(e){console.warn('r97_garden',e);}
});
