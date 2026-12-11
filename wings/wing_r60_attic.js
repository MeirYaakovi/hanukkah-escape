/* wing_r60_attic: ריצה 56 - עליית הגג. 2 משחקים (attic_hall צינורות הרוח, attic_stairs מדרגות גדולות-קטנות) + 4 עצמים: פחמית (attic_main), מצלמה על חצובה (attic_obs), בית קלפים (attic_loft), אמבט עם ברווז (attic_secret). */
addWing('r60_attic', function(C){
try{
var T=C.THREE,FY=7.2;
C.feat=C.feat||[];
function reg(k,room){C.feat['attic_r60_'+k]=room;}
var G=new T.Group();G.position.set(0,FY,0);C.scene.add(G);G.visible=false;G.userData.r60=1;
var HITS=[],ANI=[];
function hit(item,x,y,z,r){var h;C.atY(FY,function(){h=C.mkHit(item,x,y,z,r);});h.visible=false;HITS.push(h);return h;}
var MC={};function M(c,r){var k=c+'_'+r;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:c,roughness:r==null?.85:r}));}
function B(c){return new T.MeshBasicMaterial({color:c});}
function mesh(g,geo,m,x,y,z,p){var o=new T.Mesh(geo,m);o.position.set(x,y,z);if(p)o.rotation.set(p[0]||0,p[1]||0,p[2]||0);g.add(o);return o;}
function grp(x,y,z,ry){var g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry||0;G.add(g);return g;}
var AC=null;
function tone(f,d,type,v,delay){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),n=AC.createGain(),t0=AC.currentTime+(delay||0);o.type=type||'sine';o.frequency.value=f;n.gain.setValueAtTime(v||.08,t0);n.gain.exponentialRampToValueAtTime(.0005,t0+d);o.connect(n);n.connect(AC.destination);o.start(t0);o.stop(t0+d+.02);}catch(e){}}
var CAM=null,spy=new T.Mesh(new T.PlaneGeometry(.01,.01),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));spy.frustumCulled=false;spy.onBeforeRender=function(r,s,cam){CAM=cam;};C.scene.add(spy);spy.position.set(0,-50,0);
C.winAnim.push(function(t){
  if(!CAM)return;var up=CAM.position.y>4.5&&CAM.position.y<15&&CAM.position.z<-34.05;
  if(G.visible!==up){G.visible=up;HITS.forEach(function(h){h.visible=up;});}
  if(up)for(var i=0;i<ANI.length;i++)ANI[i](t);
});
function now(){return performance.now();}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function head(box,title,sub){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;text-align:center;margin:4px 0',title,box);el('div','font-size:14px;opacity:.85;text-align:center;margin-bottom:8px;line-height:1.4',sub,box);return el('div','text-align:center;font-size:15px;min-height:22px;margin:6px 0',null,box);}
var BT='border-radius:12px;border:2px solid rgba(255,255,255,.25);color:#fff;cursor:pointer;touch-action:manipulation;padding:0;';
function game(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var f=function(box,done){if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}
    var g=last={dead:false,won:false,tm:[]};
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r60force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  f.roomId=id;f.isR60=true;f.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=f;(C.r60games=C.r60games||{})[id]=f;C.feats=C.feats||[];C.feats.push('r60:attic:'+key);reg(key,id);
}
function feat(k,room){C.feats=C.feats||[];C.feats.push('r60:attic:'+k);reg(k,room);}
function bx(g,w,h,d,m,x,y,z){return mesh(g,new T.BoxGeometry(w,h,d),m,x,y,z);}


function svgEl(t,a,p){var e=document.createElementNS('http://www.w3.org/2000/svg',t);for(var k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e;}

/* 1. אולם הכניסה: "צינורות הרוח" - מסובבים אריחי צינור עד שהזרם מגיע מהמקור ליציאה */
game('attic_hall','pipes',function(box,g){
  head(box,'💨 צינורות הרוח','לחצו על אריח כדי לסובב אותו. חברו צינור רציף מהמקור (שמאל למעלה) אל היציאה (ימין למטה). צריך 2 לוחות.');
  var stat=el('div','text-align:center;font-size:14px;color:#bfe3ff;min-height:20px',null,box);
  var N=3,lvl=0,mask=[],sol=[],onp=[],flow=[],tiles=[],S=52,wrap=null;
  var DX=[0,1,0,-1],DY=[-1,0,1,0];/* N E S W -> bit 1,2,4,8 */
  function rot(m){return((m<<1)|(m>>3))&15;}
  function build(){
    if(wrap)box.removeChild(wrap);tiles=[];
    wrap=el('div','direction:ltr;display:grid;grid-template-columns:repeat('+(N+2)+','+S+'px);justify-content:center;margin:8px auto;touch-action:manipulation',null,box);
    var path=null,tries=0,i,j;
    while(!path&&tries++<200){var seen={0:1},cur=[0],ok=false;
      (function dfs(c){if(c===N*N-1){ok=true;return;}var d=[0,1,2,3].sort(function(){return Math.random()-.5;});
        for(var q=0;q<4&&!ok;q++){var x=c%N+DX[d[q]],y=Math.floor(c/N)+DY[d[q]];if(x<0||y<0||x>=N||y>=N)continue;var n=y*N+x;if(seen[n])continue;seen[n]=1;cur.push(n);dfs(n);if(!ok){cur.pop();delete seen[n];}}})(0);
      if(ok&&cur.length>=N+2)path=cur;}
    if(!path){path=[];for(i=0;i<N;i++)path.push(i);for(i=1;i<N;i++)path.push(i*N+N-1);}
    onp=[];sol=[];mask=[];
    var types=[5,10,3,6,12,9];
    for(i=0;i<N*N;i++){onp.push(0);sol.push(types[Math.floor(Math.random()*6)]);}
    path.forEach(function(c,k){var inS=k===0?8:0,outS=k===path.length-1?2:0;
      if(k>0){var p=path[k-1],dx=c%N-p%N,dy=Math.floor(c/N)-Math.floor(p/N);inS=dx===1?8:dx===-1?2:dy===1?1:4;}
      if(k<path.length-1){var nx=path[k+1],ex=nx%N-c%N,ey=Math.floor(nx/N)-Math.floor(c/N);outS=ex===1?2:ex===-1?8:ey===1?4:1;}
      sol[c]=inS|outS;onp[c]=1;});
    for(i=0;i<N*N;i++){var m=sol[i],r=Math.floor(Math.random()*4);while(r--)m=rot(m);mask.push(m);}
    /* ודאו שהלוח לא פתור מראש */
    if(calc())return build();
    var gi;for(i=0;i<N+2;i++)for(j=0;j<N;j++){}
    for(var y=0;y<N;y++)for(var x=0;x<N+2;x++){
      if(x===0||x===N+1){var c0=el('div','height:'+S+'px;line-height:'+S+'px;text-align:center;font-size:26px',(x===0&&y===0)?'💧':(x===N+1&&y===N-1)?'🚰':'',wrap);continue;}
      (function(k){var b=el('button',BT+'width:'+S+'px;height:'+S+'px;background:#1b2440;border-radius:8px;border:1px solid rgba(255,255,255,.18)',null,wrap);tiles[k]=b;b.onclick=function(){tap(k);};})(y*N+x-1);}
    paint();
  }
  function calc(){/* מחשב זרימה; מחזיר true אם הגיע ליציאה */
    flow=[];var c=0,s=8,steps=0;
    while(steps++<40){if(!(mask[c]&s))return false;flow[c]=1;var out=mask[c]&~s;if(!out)return false;
      var d=out===1?0:out===2?1:out===4?2:3;
      if(c===N*N-1&&d===1)return true;
      var x=c%N+DX[d],y=Math.floor(c/N)+DY[d];if(x<0||y<0||x>=N||y>=N)return false;c=y*N+x;s=[4,8,1,2][d];}
    return false;}
  function paint(){var done=calc();
    tiles.forEach(function(b,k){b.textContent='';var sv=svgEl('svg',{width:S-4,height:S-4,viewBox:'0 0 52 52'},b);var col=flow[k]?'#5ac8ff':'#a07840';
      [[1,26,0],[2,52,26],[4,26,52],[8,0,26]].forEach(function(a){if(mask[k]&a[0])svgEl('path',{d:'M26 26L'+a[1]+' '+a[2],stroke:col,'stroke-width':12,'stroke-linecap':'butt',fill:'none'},sv);});
      svgEl('circle',{cx:26,cy:26,r:8,fill:col},sv);});
    var n=Object.keys(flow).length;stat.textContent='לוח '+(lvl+1)+'/2 · אריחים מחוברים: '+n;
    return done;}
  function tap(k){if(g.won)return;mask[k]=rot(mask[k]);tone(260+k*20,.06,'triangle',.04);if(paint()){C.sfx('ok');lvl++;
      if(lvl>=2){g.win('הרוח זורמת בצינורות! האולם נפתח.');return;}N=4;g.tm.push(setTimeout(function(){if(!g.dead)build();},700));}}
  build();
  g.solve=function(){for(var k=0;k<2&&!g.won;k++){for(var i=0;i<N*N;i++)if(onp[i])mask[i]=sol[i];var d=paint();if(d){lvl++;if(lvl>=2){g.win('הרוח זורמת בצינורות! האולם נפתח.');return;}N=4;build();}}if(!g.won)g.win('הרוח זורמת בצינורות! האולם נפתח.');};
});

/* 2. גרם המדרגות: "גדול וקטן" - לוח מספרים עם סימני גדול/קטן בין קרשים סמוכים */
game('attic_stairs','futoshiki',function(box,g){
  head(box,'🔢 גדול וקטן','מלאו כל שורה ועמודה במספרים שונים (1 עד גודל הלוח). הסימן בין שני קרשים פותח לצד הגדול יותר. צריך 2 לוחות.');
  var stat=el('div','text-align:center;font-size:14px;color:#bfe3ff;min-height:20px',null,box);
  var N=4,lvl=0,sol=[],val=[],fix=[],hs=[],vs=[],btn=[],wrap=null;
  function sh(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
  function build(){
    if(wrap)box.removeChild(wrap);btn=[];
    var rows=sh(Array.apply(null,Array(N)).map(function(_,i){return i;})),cols=sh(Array.apply(null,Array(N)).map(function(_,i){return i;})),sy=sh(Array.apply(null,Array(N)).map(function(_,i){return i+1;}));
    sol=[];val=[];fix=[];hs={};vs={};var i,j,k;
    for(i=0;i<N;i++)for(j=0;j<N;j++)sol.push(sy[(rows[i]+cols[j])%N]);
    var ids=sh(Array.apply(null,Array(N*N)).map(function(_,i){return i;}));var ng=N===4?3:5;
    for(i=0;i<N*N;i++){val.push(0);fix.push(0);}
    for(i=0;i<ng;i++){fix[ids[i]]=1;val[ids[i]]=sol[ids[i]];}
    for(i=0;i<N;i++)for(j=0;j<N;j++){k=i*N+j;if(j<N-1&&Math.random()<.6)hs[k]=sol[k]<sol[k+1]?1:-1;if(i<N-1&&Math.random()<.6)vs[k]=sol[k]<sol[k+N]?1:-1;}
    var cs=[],q;for(q=0;q<N;q++){cs.push('50px');if(q<N-1)cs.push('22px');}
    wrap=el('div','direction:ltr;display:grid;grid-template-columns:'+cs.join(' ')+';margin:8px auto;justify-content:center;touch-action:manipulation',null,box);
    for(i=0;i<2*N-1;i++)for(j=0;j<2*N-1;j++){
      var ri=i>>1,cj=j>>1,ce=i%2===0&&j%2===0;
      if(ce){(function(kk){var b=el('button',BT+'width:50px;height:50px;font-size:24px;font-weight:bold;border-radius:8px',null,wrap);btn[kk]=b;b.onclick=function(){tap(kk);};})(ri*N+cj);}
      else if(i%2===0){var sg=hs[ri*N+cj];el('div','height:50px;line-height:50px;text-align:center;font-size:20px;color:#ffe9b0',sg?(sg>0?'<':'>'):'',wrap);}
      else if(j%2===0){var sv=vs[ri*N+cj];var d=el('div','height:22px;line-height:22px;text-align:center;font-size:20px;color:#ffe9b0',null,wrap);if(sv){var s2=el('span','display:inline-block;transform:rotate(90deg)',sv>0?'<':'>',d);}}
      else el('div','',null,wrap);}
    paint();}
  function errs(){var bad={},i,j,k;
    for(i=0;i<N;i++)for(j=0;j<N;j++){k=i*N+j;if(!val[k])continue;
      for(var m=j+1;m<N;m++)if(val[i*N+m]===val[k]){bad[k]=1;bad[i*N+m]=1;}
      for(m=i+1;m<N;m++)if(val[m*N+j]===val[k]){bad[k]=1;bad[m*N+j]=1;}
      if(hs[k]&&val[k+1]&&((val[k]<val[k+1])?1:-1)!==hs[k]){bad[k]=1;bad[k+1]=1;}
      if(vs[k]&&val[k+N]&&((val[k]<val[k+N])?1:-1)!==vs[k]){bad[k]=1;bad[k+N]=1;}}
    return bad;}
  function paint(){var bad=errs(),left=0;btn.forEach(function(b,k){b.textContent=val[k]||'';if(!val[k])left++;b.style.background=bad[k]?'#8a2a3a':fix[k]?'#4a4a6a':'#2a3a6a';b.style.opacity=fix[k]?.9:1;});
    stat.textContent='לוח '+(lvl+1)+'/2 · '+(Object.keys(bad).length?'יש התנגשות באדום':left?'נותרו '+left+' קרשים':'');return !left&&!Object.keys(bad).length;}
  function tap(k){if(g.won||fix[k])return;val[k]=(val[k]+1)%(N+1);tone(300+val[k]*80,.07,'sine',.04);if(paint()){C.sfx('ok');lvl++;
    if(lvl>=2){g.win('כל הקרשים במקומם! המדרגות יציבות.');return;}N=5;g.tm.push(setTimeout(function(){if(!g.dead)build();},700));}}
  build();
  g.solve=function(){for(var k=0;k<2&&!g.won;k++){val=sol.slice();if(paint()){lvl++;if(lvl>=2){g.win('כל הקרשים במקומם! המדרגות יציבות.');return;}N=5;build();}}if(!g.won)g.win('כל הקרשים במקומם! המדרגות יציבות.');};
});

/* 3. אולם החנוכה: פחמית נחושת עם גחלים ולהבות */
(function(){
  var g=grp(1.5,0,-41.0,-.6),cu=M(0xb87333,.4,.6),dk=M(0x2a2a32,.5),i;
  for(i=0;i<3;i++){var a=i*2.094+.5;mesh(g,new T.CylinderGeometry(.02,.02,.4,5),dk,Math.cos(a)*.15,.2,Math.sin(a)*.15,[Math.sin(a)*.12,0,-Math.cos(a)*.12]);}
  mesh(g,new T.CylinderGeometry(.28,.14,.2,14),cu,0,.5,0);
  mesh(g,new T.TorusGeometry(.28,.025,6,16),cu,0,.6,0,[Math.PI/2,0,0]);
  mesh(g,new T.CylinderGeometry(.24,.24,.02,14),B(0xd0300a),0,.57,0);
  var fm=B(0xff6a08),fm2=B(0xffb020),fl=[];
  var fg=new T.ConeGeometry(.07,.3,6);
  for(i=0;i<3;i++){var f=mesh(g,fg,i===1?fm2:fm,(i-1)*.1,.75,(i-1)*.05*(i%2?1:-1));fl.push(f);}
  var k0=0;
  C.items.a60_brazier=function(){k0=now()+2600;C.sfx('chat');C.toast('🔥 פחמית נחושת. החום נעים, אבל יש שלט קטן: "לא לצלות כאן סופגניות ללא פיקוח".');tone(110,.4,'sawtooth',.03);tone(220,.2,'triangle',.03,.1);};
  hit('a60_brazier',1.5,.6,-41.0,.45);
  ANI.push(function(t){var on=k0>now(),q=on?1.8:1;for(var j=0;j<3;j++){var f=fl[j],s=1+Math.sin(t*(9+j*3)+j*2)*.22*q+(on?.4:0);f.scale.set(.9+Math.sin(t*7+j)*.1,s,.9+Math.cos(t*8+j)*.1);f.position.y=.57+.15*s;}});
  feat('brazier','attic_main');
})();

/* 4. המצפה: מצלמה על חצובה עם הבזק */
(function(){
  var g=grp(8.2,0,-42.85,.25),dk=M(0x24242c,.5,.3),wd=M(0x6a4a2a,.8),i;
  for(i=0;i<3;i++){var a=i*2.094;mesh(g,new T.CylinderGeometry(.012,.012,.85,5),wd,Math.cos(a)*.14,.4,Math.sin(a)*.14,[Math.sin(a)*.18,0,-Math.cos(a)*.18]);}
  mesh(g,new T.BoxGeometry(.3,.22,.2),dk,0,.9,0);
  mesh(g,new T.CylinderGeometry(.07,.09,.16,10),M(0x8a8a94,.3,.7),0,.9,-.17,[Math.PI/2,0,0]);
  mesh(g,new T.CylinderGeometry(.05,.05,.015,10),M(0x2a6a9a,.1,.2),0,.9,-.26,[Math.PI/2,0,0]);
  mesh(g,new T.BoxGeometry(.1,.05,.06),M(0xb0b4bc,.4,.6),-.08,1.03,0);
  var fl=mesh(g,new T.SphereGeometry(.09,8,6),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0,depthWrite:false}),.08,1.07,-.05);fl.visible=false;
  var k0=0;
  C.items.a60_camera=function(){k0=now()+600;C.sfx('chat');C.toast('📷 מצלמה עתיקה על חצובה. צילמה אתכם? בטח. התמונה תהיה מוכנה בעוד בערך 40 שנה.');tone(1800,.05,'square',.04);tone(900,.1,'square',.03,.08);};
  hit('a60_camera',8.2,.9,-42.85,.45);
  ANI.push(function(t){var r=k0-now();if(r>0){fl.visible=true;fl.material.opacity=Math.min(1,r/300);fl.scale.setScalar(1+(600-r)/200);}else if(fl.visible)fl.visible=false;});
  feat('camera','attic_obs');
})();

/* 5. לול היונים: בית קלפים שמתמוטט ונבנה מחדש */
(function(){
  var g=grp(1.0,0,-51.2,.3),cds=[],i;
  mesh(g,new T.CylinderGeometry(.3,.3,.04,14),M(0x6a4a2a,.8),0,.5,0);
  mesh(g,new T.CylinderGeometry(.05,.07,.48,8),M(0x4a3018,.8),0,.24,0);
  mesh(g,new T.CylinderGeometry(.14,.14,.03,10),M(0x4a3018,.8),0,.015,0);
  var cg=new T.BoxGeometry(.14,.2,.004),fg=new T.BoxGeometry(.34,.004,.14),m1=M(0xf4ecd8,.7),m2=M(0xb02a3a,.7),Y=.52;
  function card(geo,m,x,y,z,rx,rz,fx,fy,fz,frx,frz){var o=mesh(g,geo,m,x,y,z,[rx,0,rz]);cds.push({o:o,h:[x,y,z,rx,rz],f:[fx,fy,fz,frx,frz]});}
  var s=.28,c=Math.cos(s),dx=Math.sin(s)*.1,hy=.1*c;
  function pair(cx,by,m){card(cg,m,cx-dx,by+hy,0,0,-s,cx-.2+i*.0,.525,.2,-1.5,.2);card(cg,m,cx+dx,by+hy,0,0,s,cx+.1,.525,-.15,1.4,-.3);}
  pair(-.12,Y,m1);pair(.12,Y,m2);
  card(fg,m1,0,Y+.2*c+.002,0,0,0,.05,.525,.22,0,.4);
  pair(0,Y+.2*c+.004,m2);
  var spots=[[-.2,.22],[.12,.2],[-.05,-.2],[.2,-.12],[.0,.05],[-.18,-.05],[.22,.12]];
  cds.forEach(function(c2,j){var p=spots[j%7];c2.f=[p[0],.525+j*.0015,p[1],-1.57+(j%3)*.1,(j%2?1:-1)*(.3+j*.1)];});
  var k0=0,ph=0;
  C.items.a60_cardhouse=function(){if(now()<k0)return;k0=now()+4200;C.sfx('chat');C.toast('🃏 בית קלפים. הוא עמד שלוש שעות ונפל כשמישהו אמר "בהצלחה".');tone(500,.05,'square',.03);tone(300,.15,'triangle',.03,.1);};
  hit('a60_cardhouse',1.0,.8,-51.2,.4);
  var prev=1;
  ANI.push(function(t){var r=k0-now(),p=r<=0?0:r>3300?(4200-r)/900:r<1200?r/1200:1;/* 0 עומד, 1 נפל */
    if(Math.abs(p-prev)<.002&&(p===0||p===1)){return;}prev=p;var e=p*p*(3-2*p);
    for(var j=0;j<cds.length;j++){var c3=cds[j],a=c3.h,b=c3.f,o=c3.o;o.position.set(a[0]+(b[0]-a[0])*e,a[1]+(b[1]-a[1])*e,a[2]+(b[2]-a[2])*e);o.rotation.set(a[3]+(b[3]-a[3])*e,0,a[4]+(b[4]-a[4])*e);}});
  feat('cardhouse','attic_loft');
})();

}catch(e){console.warn('r60_attic',e);}
});
