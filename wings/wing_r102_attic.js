/* wing_r102_attic: ריצה 102. 2 משחקים חדשים (אור בכל פינה attic_genizah, חשבון המגילה attic_obs) + 3 עצמים (קרוסלת צעצוע ומשקוף עם שלג במחסן, דגי זהב באולם החנוכה) + תיקון: "המרגל" של כנפי הגג הישנות הוסתר ע"י cullTick. 50/50 מול הקיים, CASTLE.r102force כופה, CASTLE.r102games[id]. */
addWing('r102_attic', function(C){
try{
var T=C.THREE,FY=7.2,PI=Math.PI;
C.feat=C.feat||[];
function reg(k,room){C.feat['attic_r102_'+k]=room;}
var G=new T.Group();G.position.set(0,FY,0);C.scene.add(G);G.visible=false;G.userData.r102=1;G.userData.noCull=true;
var HITS=[],ANI=[];
function hit(item,x,y,z,r){var h;C.atY(FY,function(){h=C.mkHit(item,x,y,z,r);});h.visible=false;HITS.push(h);return h;}
var MC={};function M(c,r,m){var k=c+'_'+r+'_'+(m||0);return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:c,roughness:r==null?.85:r,metalness:m||0}));}
function B(c){return new T.MeshBasicMaterial({color:c});}
function mesh(g,geo,m,x,y,z,p,s){var o=new T.Mesh(geo,m);o.position.set(x,y,z);if(p)o.rotation.set(p[0]||0,p[1]||0,p[2]||0);if(s)o.scale.set(s[0],s[1],s[2]);g.add(o);if(!g.userData.anim){o.updateMatrix();o.matrixAutoUpdate=false;}return o;}
function grp(x,y,z,ry,anim){var g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry||0;if(anim)g.userData.anim=1;G.add(g);return g;}
function sub(par,x,y,z){var g=new T.Group();g.position.set(x,y,z);g.userData.anim=1;par.add(g);return g;}
var AC=null;
function tone(f,d,type,v,delay){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),n=AC.createGain(),t0=AC.currentTime+(delay||0);o.type=type||'sine';o.frequency.value=f;n.gain.setValueAtTime(v||.08,t0);n.gain.exponentialRampToValueAtTime(.0005,t0+d);o.connect(n);n.connect(AC.destination);o.start(t0);o.stop(t0+d+.02);}catch(e){}}
/* "מרגל": עצם שקוף שנראה לעין המצלמה ומקבל את המצלמה ב-onBeforeRender. חייב noCull אחרת cullTick מסתיר אותו (הוא ב-y=-50) ואז האגף לא מופעל */
var CAM=null,spy=new T.Mesh(new T.PlaneGeometry(.01,.01),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));spy.frustumCulled=false;spy.userData.noCull=true;spy.onBeforeRender=function(r,s,cam){CAM=cam;};C.scene.add(spy);spy.position.set(0,-50,0);
C.winAnim.push(function(t){
  if(!CAM)return;var up=CAM.position.y>4.5&&CAM.position.y<15&&CAM.position.z<-34.05;
  if(G.visible!==up){G.visible=up;HITS.forEach(function(h){h.visible=up;});}
  if(up)for(var i=0;i<ANI.length;i++)ANI[i](t);
});
function now(){return performance.now();}
function near(x,z,r){return Math.abs(CAM.position.x-x)<r&&Math.abs(CAM.position.z-z)<r;}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function head(box,title,sub){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;text-align:center;margin:4px 0',title,box);el('div','font-size:14px;opacity:.85;text-align:center;margin-bottom:8px;line-height:1.4',sub,box);return el('div','text-align:center;font-size:15px;min-height:22px;margin:6px 0',null,box);}
var BT='border-radius:12px;border:2px solid rgba(255,255,255,.25);color:#fff;cursor:pointer;touch-action:manipulation;padding:0;';
function feat(k,room){reg(k,room);C.feats=C.feats||[];C.feats.push('r102:attic-'+k);}
function game(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var f=function(box,done){if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}
    var g=last={dead:false,won:false,tm:[]};
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r102force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  f.roomId=id;f.isR24=true;f.isR102=true;f.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=f;(C.r102games=C.r102games||{})[id]=f;C.feats=C.feats||[];C.feats.push('r102:attic:'+key);reg(key,id);
}

var MX=-8.4,MZ=-43.6,MR=0,FX=-1.25,FZ=-41.15,WX=-11.57,WZ=-40.0,WY=2.2,WR=PI/2;

/* משחק 1. הגניזה: "אור בכל פינה" (Akari) - מציבים עששיות במשבצות ריקות כך שכל משבצת מוארת, ואף עששית לא רואה עששית אחרת. מספר על בלוק = כמה עששיות צמודות אליו */
game('attic_genizah','game_akari',function(box,g){
  var N=6,blk,num,lamp,cs=[],i,st;
  st=head(box,'🏮 אור בכל פינה','לחצו על משבצת ריקה כדי להציב עששית. עששית מאירה ישר לארבעה כיוונים עד שהיא פוגעת בבלוק. כל משבצת ריקה חייבת להיות מוארת, ושתי עששיות לא יכולות לראות זו את זו. מספר על בלוק אומר כמה עששיות עומדות צמוד אליו.');
  var gr=el('div','display:grid;grid-template-columns:repeat(6,48px);gap:2px;justify-content:center;direction:ltr;margin:8px 0',null,box);
  for(i=0;i<N*N;i++)(function(k){var c=el('button',BT+'width:48px;height:48px;font-size:24px;font-weight:bold;line-height:1',null,gr);c.onclick=function(){tap(k);};cs.push(c);})(i);
  var rs=el('button',BT+'display:block;margin:6px auto;min-width:120px;height:48px;background:#7a3a2e;font-size:15px','נקו עששיות',box);
  var D4=[[-1,0],[1,0],[0,-1],[0,1]];
  function rays(k){var o=[k],r0=Math.floor(k/N),c0=k%N;D4.forEach(function(d){var r=r0+d[0],c=c0+d[1];while(r>=0&&r<N&&c>=0&&c<N&&!blk[r*N+c]){o.push(r*N+c);r+=d[0];c+=d[1];}});return o;}
  function adjCount(k,arr){var r0=Math.floor(k/N),c0=k%N,n=0;D4.forEach(function(d){var r=r0+d[0],c=c0+d[1];if(r>=0&&r<N&&c>=0&&c<N&&arr(r*N+c))n++;});return n;}
  function build(){
    var tries=0,k,order,lit,lp;
    do{tries++;blk=[];for(k=0;k<N*N;k++)blk.push(false);
      var nb=6+Math.floor(Math.random()*3);while(nb>0){k=Math.floor(Math.random()*N*N);if(!blk[k]){blk[k]=true;nb--;}}
      lit=[];lp=[];for(k=0;k<N*N;k++)lit.push(false);
      order=[];for(k=0;k<N*N;k++)if(!blk[k])order.push(k);
      for(var q=order.length-1;q>0;q--){var r=Math.floor(Math.random()*(q+1)),t=order[q];order[q]=order[r];order[r]=t;}
      order.forEach(function(c){if(!lit[c]){lp.push(c);rays(c).forEach(function(x){lit[x]=true;});}});
    }while((lp.length<5||lp.length>9)&&tries<80);
    num=[];for(k=0;k<N*N;k++)num.push(blk[k]&&Math.random()<.8?adjCount(k,function(x){return lp.indexOf(x)>=0;}):-1);
  }
  function reset(msg){build();lamp=[];for(var k=0;k<N*N;k++)lamp.push(false);paint(msg||'');}
  function paint(msg){
    var lit=[],bad=[],k,okAll=true;for(k=0;k<N*N;k++){lit.push(0);bad.push(false);}
    for(k=0;k<N*N;k++)if(lamp[k])rays(k).forEach(function(x){lit[x]++;});
    for(k=0;k<N*N;k++)if(lamp[k]&&lit[k]>1)bad[k]=true;
    for(k=0;k<N*N;k++){var c=cs[k];
      if(blk[k]){var n=adjCount(k,function(x){return lamp[x];});
        c.textContent=num[k]>=0?String(num[k]):'■';c.style.background='#0c0c12';c.style.color=num[k]<0?'#3a3a48':num[k]>=0&&n>num[k]?'#ff7a7a':(num[k]>=0&&n===num[k]?'#7ae27a':'#ffd24a');c.style.borderColor='#444';
        if(num[k]>=0&&n!==num[k])okAll=false;}
      else{c.textContent=lamp[k]?'💡':'';c.style.background=bad[k]?'#8a2e2e':(lit[k]?'#6a5a24':'#2a2a3e');c.style.color='#fff';c.style.borderColor='rgba(255,255,255,.25)';
        if(!lit[k]||bad[k])okAll=false;}}
    st.textContent=msg||' ';return okAll;}
  function tap(k){if(g.won||blk[k])return;lamp[k]=!lamp[k];C.sfx('pick');
    if(paint('')){C.sfx('ok');g.win('כל הגניזה מוארת, ואף עששית לא מסנוורת את חברתה.');}}
  rs.onclick=function(){if(g.won)return;for(var k=0;k<N*N;k++)lamp[k]=false;paint('נוקה.');};
  g.solve=function(){g.win('הגניזה מוארת.');};
  reset();
});

/* משחק 2. המצפה: "חשבון המגילה" (חידת אותיות וספרות, קריפטריתמטיקה) - כל אות מסתירה ספרה אחרת, אות ראשונה במספר אינה אפס. מוצאים השמה שהופכת את החיבור לנכון. ספרה אחת נתונה מראש */
game('attic_obs','game_cryptarithm',function(box,g){
  var PT=[['ABC','DB','ECA'],['AB','CA','DBE'],['AB','CB','DAE'],['ABC','ABC','DEC'],['AB','AB','CDE']],HB=['א','ב','ג','ד','ה'],P=null,sols,fixed,val,tiles=[],eqc=[],st;
  st=head(box,'🧮 חשבון המגילה','על מגילה ישנה במצפה נמצא חיבור שבו כל אות מסתירה ספרה, ואותיות שונות הן ספרות שונות. אות ראשונה במספר אינה אפס. לחצו על החצים כדי לבחור ספרה לכל אות עד שהחיבור נכון. ספרה אחת כבר נתונה (בצבע זהב).');
  var eq=el('div','direction:ltr;margin:6px auto;width:max-content;max-width:100%',null,box);
  var tl=el('div','display:flex;direction:ltr;justify-content:center;gap:4px;margin:8px 0',null,box);
  var rs=el('button',BT+'display:block;margin:6px auto;min-width:120px;height:48px;background:#7a3a2e;font-size:15px','איפוס',box);
  function perms(){var out=[];(function rec(cur,used){if(cur.length===5){out.push(cur.slice());return;}for(var d=0;d<10;d++)if(!used[d]){used[d]=1;cur.push(d);rec(cur,used);cur.pop();used[d]=0;}})([],[]);return out;}
  function num(w,a){var s=0;for(var i=0;i<w.length;i++)s=s*10+a[w.charCodeAt(i)-65];return s;}
  function okAssign(a,p){return a[p[0].charCodeAt(0)-65]!==0&&a[p[1].charCodeAt(0)-65]!==0&&a[p[2].charCodeAt(0)-65]!==0&&num(p[0],a)+num(p[1],a)===num(p[2],a);}
  function cell(par,txt,css){return el('div','width:34px;height:40px;display:flex;align-items:center;justify-content:center;font-size:26px;font-weight:bold;'+(css||''),txt,par);}
  function build(){
    var all=perms();P=PT[Math.floor(Math.random()*PT.length)];sols=all.filter(function(a){return okAssign(a,P);});
    var s=sols[Math.floor(Math.random()*sols.length)],best=0,bn=99;
    for(var L=0;L<5;L++){var n=sols.filter(function(a){return a[L]===s[L];}).length;if(n<bn||(n===bn&&Math.random()<.5)){bn=n;best=L;}}
    fixed=[-1,-1,-1,-1,-1];fixed[best]=s[best];val=[-1,-1,-1,-1,-1];val[best]=s[best];
    eq.textContent='';eqc=[];
    [[P[0],''],[P[1],'+'],[P[2],'=']].forEach(function(r,ri){var row=el('div','display:flex;direction:ltr;justify-content:flex-end;'+(ri===2?'border-top:3px solid #aaa;margin-top:2px':''),null,eq),w=r[0];
      cell(row,r[1],'color:#ffe9b0');for(var k=0;k<3-w.length;k++)cell(row,'');
      for(var q=0;q<w.length;q++){eqc.push([cell(row,''),w.charCodeAt(q)-65]);}});
    tl.textContent='';tiles=[];
    for(var i=0;i<5;i++)(function(i){var col=el('div','display:flex;flex-direction:column;align-items:center;gap:3px;width:58px',null,tl);
      el('div','font-size:22px;font-weight:bold;color:#ffd24a',HB[i],col);
      var up=el('button',BT+'width:56px;height:48px;background:#3a3a6a;font-size:20px','▲',col),d=el('div','width:56px;height:44px;display:flex;align-items:center;justify-content:center;font-size:26px;font-weight:bold;border-radius:10px;background:#1c1c2a',null,col),dn=el('button',BT+'width:56px;height:48px;background:#3a3a6a;font-size:20px','▼',col);
      up.onclick=function(){step(i,1);};dn.onclick=function(){step(i,-1);};tiles.push(d);})(i);
    paint('');}
  function step(i,dd){if(g.won||fixed[i]>=0)return;var v=val[i]+dd;if(v>9)v=-1;if(v<-1)v=9;val[i]=v;C.sfx('pick');if(paint('')){C.sfx('ok');g.win('החיבור נכון וכל אות קיבלה ספרה משלה.');}}
  function paint(msg){var dup=[],ok=true,i;
    for(i=0;i<5;i++)dup.push(val[i]>=0&&val.some(function(v,j){return j!==i&&v===val[i];}));
    for(i=0;i<5;i++){var t=tiles[i];t.textContent=val[i]<0?'?':String(val[i]);t.style.color=fixed[i]>=0?'#ffd24a':(dup[i]?'#ff7a7a':'#fff');if(val[i]<0||dup[i])ok=false;}
    eqc.forEach(function(e){var v=val[e[1]];e[0].textContent=v<0?HB[e[1]]:String(v);e[0].style.color=(v<0||fixed[e[1]]>=0)?'#ffd24a':'#fff';});
    if(ok&&!okAssign(val,P))ok=false;
    st.textContent=msg||' ';return ok;}
  rs.onclick=function(){if(g.won)return;for(var i=0;i<5;i++)if(fixed[i]<0)val[i]=-1;paint('אופס.');};
  g.solve=function(){g.win('החיבור נכון.');};
  build();
});

/* 1. המחסן: קרוסלת צעצוע על שולחן עגול, גג מפוספס וארבעה סוסים שעולים ויורדים; מסתובבת לאט, ובלחיצה מהר יותר עם מנגינה */
(function(){
  var X=MX,Z=MZ,g=grp(X,0,Z,MR,true);
  var wd=M(0x4a3220,.8),gold=M(0xc9a23a,.4,.6),red=M(0xa8322e,.7),cream=M(0xe8dcc0,.8);
  mesh(g,new T.CylinderGeometry(.2,.22,.03,14),wd,0,.015,0);
  mesh(g,new T.CylinderGeometry(.05,.07,.56,10),wd,0,.3,0);
  mesh(g,new T.CylinderGeometry(.3,.3,.04,18),wd,0,.58,0);
  mesh(g,new T.CylinderGeometry(.21,.22,.04,18),red,0,.62,0);
  mesh(g,new T.CylinderGeometry(.015,.015,.42,6),gold,0,.84,0);
  var rot=sub(g,0,.64,0);
  mesh(rot,new T.CylinderGeometry(.19,.19,.015,18),cream,0,.02,0);
  mesh(rot,new T.CylinderGeometry(.25,.25,.025,18),gold,0,.42,0);
  mesh(rot,new T.ConeGeometry(.25,.13,18),red,0,.495,0);
  mesh(rot,new T.SphereGeometry(.018,8,6),gold,0,.57,0);
  var rg=new T.CylinderGeometry(.004,.004,.38,4),hs=[],hb=new T.SphereGeometry(.04,8,6),hh=new T.SphereGeometry(.022,8,6);
  for(var i=0;i<4;i++){var a=i*PI/2,hx=Math.cos(a)*.16,hz=Math.sin(a)*.16;
    mesh(rot,rg,gold,hx,.22,hz);
    var h=sub(rot,hx,.2,hz);h.rotation.y=-a;
    mesh(h,hb,i%2?cream:M(0x7a5232,.8),0,0,0,null,[1.5,.8,.7]);
    mesh(h,hh,i%2?cream:M(0x7a5232,.8),.06,.035,0);
    hs.push(h);}
  var spin=0;
  C.items.a102_carousel=function(){spin=now()+3200;C.sfx('chat');C.toast('🎠 קרוסלת הצעצוע מסתובבת ומנגנת מנגינה דקה. על הבסיס חרוט: "לדני, בגיל שלוש". ומתחת, בכתב עט: "וגם לדוד אליהו".');[523,659,784,659,523,784].forEach(function(f,k){tone(f,.16,'triangle',.02,k*.2);});};
  hit('a102_carousel',X,.95,Z,.5);
  var ang=0,lt=0;
  ANI.push(function(t){if(!near(X,Z,9))return;var q=spin>now(),dt=Math.min(.1,t-lt);lt=t;ang+=dt*(q?3:.5);rot.rotation.y=ang;
    for(var i=0;i<4;i++)hs[i].position.y=.2+Math.sin(ang*2.2+i*PI/2)*.03;});
  feat('carousel','attic_store');
})();

/* 2. אולם החנוכה: קערת זכוכית עם שני דגי זהב על שרפרף עץ, בועות עולות; לחיצה מבהילה את הדגים */
(function(){
  var X=FX,Z=FZ,g=grp(X,0,Z,0,true);
  var wd=M(0x5a3d22,.85);
  mesh(g,new T.CylinderGeometry(.17,.19,.03,14),wd,0,.015,0);
  mesh(g,new T.CylinderGeometry(.03,.04,.5,8),wd,0,.28,0);
  mesh(g,new T.CylinderGeometry(.22,.2,.04,16),wd,0,.55,0);
  mesh(g,new T.CylinderGeometry(.13,.13,.012,14),M(0x8a4a3a,.9),0,.576,0);
  var by=.58+.15;
  mesh(g,new T.SphereGeometry(.15,18,14),new T.MeshStandardMaterial({color:0xcfe8f0,roughness:.05,transparent:true,opacity:.18,depthWrite:false}),0,by,0);
  mesh(g,new T.CylinderGeometry(.1,.11,.025,12),M(0x8a7a5a,.95),0,.595,0);
  mesh(g,new T.ConeGeometry(.012,.14,5),M(0x2f7a3a,.8),.04,.67,.02);
  mesh(g,new T.ConeGeometry(.012,.11,5),M(0x2f7a3a,.8),.055,.655,.0,[0,0,-.3]);
  var fm=M(0xe8741c,.5),fm2=M(0xf0a030,.5),F=[];
  [[.07,0,fm,1],[.045,.07,fm2,-1]].forEach(function(d){
    var f=sub(g,0,by+d[1]-.02,0),b=sub(f,d[0],0,0);
    mesh(b,new T.SphereGeometry(.026,8,6),d[2],0,0,0,null,[1,.8,2]);
    var tl=sub(b,0,0,-.05);mesh(tl,new T.ConeGeometry(.02,.05,5),d[2],0,0,0,[-PI/2,0,0],[1,.3,1]);
    mesh(b,new T.SphereGeometry(.004,4,3),B(0x111111),.012,.008,.035);mesh(b,new T.SphereGeometry(.004,4,3),B(0x111111),-.012,.008,.035);
    F.push({f:f,b:b,tl:tl,d:d[3],y:by+d[1]-.02});});
  var bb=[],bm=new T.MeshBasicMaterial({color:0xdff6ff,transparent:true,opacity:.6}),bg=new T.SphereGeometry(.007,6,4);
  for(var i=0;i<3;i++){var s=sub(g,0,by-.1,0);mesh(s,bg,bm,0,0,0);bb.push(s);}
  var dart=0;
  C.items.a102_goldfish=function(){dart=now()+1800;C.sfx('chat');C.toast('🐠 שני דגי הזהב נעים בבהלה סביב הקערה. על הרגל חרוט: "מקום הדגים בים". ומישהו הוסיף: "אבל הם מרוצים כאן".');tone(700,.07,'sine',.02);tone(900,.07,'sine',.02,.1);tone(760,.08,'sine',.02,.22);};
  hit('a102_goldfish',X,by,Z,.4);
  ANI.push(function(t){if(!near(X,Z,8))return;var q=dart>now(),sp=q?2.6:.7;
    for(var i=0;i<F.length;i++){var o=F[i];o.f.rotation.y=t*sp*o.d+i*2.5;o.f.position.y=o.y+Math.sin(t*.9+i*2)*.025;o.b.rotation.y=o.d>0?PI:0;o.tl.rotation.y=Math.sin(t*(q?18:7)+i)*.5;}
    for(var j=0;j<3;j++){var u=(t*.35+j*.33)%1;bb[j].position.set(Math.sin(j*2.1)*.03,by-.11+u*.22,Math.cos(j*2.1)*.03);bb[j].scale.setScalar(u<.9?1:.01);}});
  feat('goldfish','attic_main');
})();

/* 3. לול היונים: חלון עם שלג שיורד מאחורי הזכוכית וסף מושלג; לחיצה מגבירה את הסופה */
(function(){
  var X=WX,Z=WZ,Y=WY,g=grp(X,Y,Z,WR,true);
  var wd=M(0x5a3d22,.85),W=.8,H=1.0;
  mesh(g,new T.PlaneGeometry(W,H),B(0x14243e),0,0,-.015);
  mesh(g,new T.CircleGeometry(.06,16),B(0xf4efd0),-.2,.3,-.012);
  [[0,H/2+.03,W+.12,.06],[0,-H/2-.03,W+.12,.06],[-W/2-.03,0,.06,H],[W/2+.03,0,.06,H],[0,0,.03,H],[0,.1,W,.03]].forEach(function(b){mesh(g,new T.BoxGeometry(b[2],b[3],.08),wd,b[0],b[1],0);});
  mesh(g,new T.BoxGeometry(W+.2,.05,.16),M(0x6a4a2a,.85),0,-H/2-.075,.04);
  mesh(g,new T.BoxGeometry(W+.12,.03,.1),M(0xf2f6fa,.95),0,-H/2-.035,.04);
  mesh(g,new T.PlaneGeometry(W,H),new T.MeshStandardMaterial({color:0xcfe8ff,roughness:.05,transparent:true,opacity:.1,depthWrite:false}),0,0,.02);
  var NS=36,pos=new Float32Array(NS*3),sd=[];
  for(var i=0;i<NS;i++)sd.push([Math.random(),Math.random(),Math.random()]);
  var geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(pos,3));
  var pts=new T.Points(geo,new T.PointsMaterial({color:0xffffff,size:.028,sizeAttenuation:true}));pts.frustumCulled=false;g.add(pts);
  var gust=0;
  C.items.a102_snowwin=function(){gust=now()+2600;C.sfx('chat');C.toast('❄️ מאחורי הזכוכית השלג מתערבל ברוח. מישהו כתב באצבע על הקרה: "חנוכה שמח", והאותיות כבר מתחילות להיעלם.');tone(520,.5,'sine',.01);tone(780,.4,'sine',.008,.2);};
  hit('a102_snowwin',X,Y,Z,.6);
  ANI.push(function(t){if(!near(X,Z,9))return;var q=gust>now(),sp=q?.9:.3,p=geo.attributes.position.array;
    for(var i=0;i<NS;i++){var s=sd[i],u=(t*sp*(.6+s[2])+s[1])%1,wob=Math.sin(t*(1+s[2])+i)*(q?.06:.02);
      p[i*3]=(s[0]-.5)*W*.92+wob+(q?u*.15:0);p[i*3+1]=H/2-u*H*.96;p[i*3+2]=-.005;}
    geo.attributes.position.needsUpdate=true;});
  feat('snowwin','attic_store');
})();

/* תיקון: ה"מרגל" של כנפי הגג הישנות (r13..r101) הוסתר ע"י cullTick (רחוק מ-16 מ'), ולכן העצמים שלהן לא נדלקו. מסמנים כל מרגל noCull, מחזירים אותו לתצוגה ומוסיפים צאצא ריק לסצנה כדי ש-cullTick יבנה מחדש את הרשימה */
function fixSpies(){try{var n=0;C.scene.children.forEach(function(o){if(o.isMesh&&o.frustumCulled===false&&o.geometry&&o.geometry.type==='PlaneGeometry'&&o.onBeforeRender&&o.onBeforeRender!==T.Object3D.prototype.onBeforeRender&&o.position.y<-40){if(!o.userData.noCull){o.userData.noCull=true;n++;}o.userData._culled=false;o.visible=true;}});
  if(n){var d=new T.Object3D();d.userData.noCull=true;C.scene.add(d);}return n;}catch(e){return -1;}}
[1500,5000,12000,30000].forEach(function(ms){setTimeout(fixSpies,ms);});
C.r102fixSpies=fixSpies;
feat('spyfix','attic_hall');

}catch(e){console.warn('r102_attic',e);}
});
