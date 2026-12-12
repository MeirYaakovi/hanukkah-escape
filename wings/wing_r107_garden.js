/* wing_r107_garden: ריצה 107 - הגן. 2 משחקים (g_pond גשרי האיים, g_veg קוד הירקות; 50/50, CASTLE.r107force) + 4 עצמים. */
addWing('r107_garden', function(C){
try{
var T=C.THREE,PI=Math.PI,inG=false,hits=[],gt=0;
var grp=new T.Group();grp.visible=false;C.scene.add(grp);grp.userData.r107=1;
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
function F107(key,room){C.feat=C.feat||{};C.feat['garden_r107_'+key]=room;C.feats=C.feats||[];C.feats.push('r107:garden-'+key);}
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}last=g;
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r107force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  nf.roomId=id;nf.isR24=true;nf.isR107=true;C.r107games=C.r107games||{};C.r107games[id]=nf;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=nf;F107('game_'+key,id);
}

/* משחק 1. g_pond: "גשרי האיים" - חשבי גשרים (הַשִי). מחברים איים בגשרים ישרים לפי המספר שעל כל אי */
variant('g_pond','island-bridges',function(box,g){
  var N=5,CS=56,isl,br;
  function gen(){for(var at=0;at<200;at++){
    var occ={},I=[{r:Math.floor(Math.random()*N),c:Math.floor(Math.random()*N),n:0}],B=[];occ[I[0].r+','+I[0].c]=1;
    for(var k=0;k<60&&I.length<7;k++){var a=I[Math.floor(Math.random()*I.length)],d=[[0,1],[0,-1],[1,0],[-1,0]][Math.floor(Math.random()*4)],L=1+Math.floor(Math.random()*4),ok=true,cells=[];
      for(var s=1;s<=L;s++){var y=a.r+d[0]*s,x=a.c+d[1]*s;if(y<0||y>=N||x<0||x>=N||occ[y+','+x]){ok=false;break;}cells.push([y,x]);}
      if(!ok)continue;var e=cells[cells.length-1],q=1+Math.floor(Math.random()*2),nw={r:e[0],c:e[1],n:q};a.n+=q;I.push(nw);cells.forEach(function(p){occ[p[0]+','+p[1]]=1;});B.push({a:I.indexOf(a),b:I.length-1,n:q});}
    if(I.length>=6)return {I:I,B:B};}
    return {I:[{r:0,c:0,n:1},{r:0,c:2,n:1}],B:[{a:0,b:1,n:1}]};}
  var gd=gen();isl=gd.I;br=gd.B;
  var pairs=[];for(var i=0;i<isl.length;i++)for(var j=i+1;j<isl.length;j++){var A=isl[i],B2=isl[j];
    if(A.r===B2.r||A.c===B2.c){var bl=false;isl.forEach(function(m,k){if(k===i||k===j)return;if(A.r===B2.r&&m.r===A.r&&m.c>Math.min(A.c,B2.c)&&m.c<Math.max(A.c,B2.c))bl=true;if(A.c===B2.c&&m.c===A.c&&m.r>Math.min(A.r,B2.r)&&m.r<Math.max(A.r,B2.r))bl=true;});
      if(!bl)pairs.push({a:i,b:j,n:0});}}
  var need=isl.map(function(x){return x.n;});
  isl.forEach(function(x){x.n=0;});
  function pr(a,b){for(var i=0;i<pairs.length;i++)if((pairs[i].a===a&&pairs[i].b===b)||(pairs[i].a===b&&pairs[i].b===a))return pairs[i];return null;}
  function cross(p,q){var A=isl[p.a],B2=isl[p.b],C2=isl[q.a],D=isl[q.b];
    var ph=A.r===B2.r,qh=C2.r===D.r;if(ph===qh)return false;var h=ph?p:q,v=ph?q:p,H1=isl[h.a],H2=isl[h.b],V1=isl[v.a],V2=isl[v.b];
    return V1.c>Math.min(H1.c,H2.c)&&V1.c<Math.max(H1.c,H2.c)&&H1.r>Math.min(V1.r,V2.r)&&H1.r<Math.max(V1.r,V2.r);}
  head(box,'🌉 גשרי האיים','באגם יש איים עם מספרים. מחברים איים בגשרים ישרים, אנכיים או אופקיים: לוחצים על אי ואז על אי שני באותה שורה או עמודה. לחיצה חוזרת מוסיפה גשר שני, ועוד אחת מורידה. המספר הוא כמה גשרים יוצאים מהאי. גשרים לא חוצים זה את זה, וכל האיים צריכים להיות מחוברים.');
  var info=el('div','text-align:center;font-size:14px;color:#ffe9b0;min-height:20px;direction:rtl',null,box);
  var W=N*CS,wrap=el('div','position:relative;width:'+W+'px;height:'+W+'px;margin:8px auto;direction:ltr;background:#1d4a5e;border-radius:12px',null,box);
  var svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('width',W);svg.setAttribute('height',W);svg.style.cssText='position:absolute;left:0;top:0;pointer-events:none';wrap.appendChild(svg);
  var btn=[],sel=-1;
  isl.forEach(function(m,i){var b=el('button',BT+'position:absolute;width:48px;height:48px;border-radius:50%;font-size:20px;font-weight:bold;left:'+(m.c*CS+4)+'px;top:'+(m.r*CS+4)+'px',null,wrap);b.onclick=function(){tap(i);};btn.push(b);});
  function ctr(m){return [m.c*CS+CS/2,m.r*CS+CS/2];}
  function deg(i){var s=0;pairs.forEach(function(p){if(p.a===i||p.b===i)s+=p.n;});return s;}
  function conn(){var seen={0:1},q=[0];while(q.length){var x=q.pop();pairs.forEach(function(p){if(p.n>0){var y=p.a===x?p.b:p.b===x?p.a:-1;if(y>=0&&!seen[y]){seen[y]=1;q.push(y);}}});}return Object.keys(seen).length===isl.length;}
  function solved(){return isl.every(function(m,i){return deg(i)===need[i];})&&conn();}
  function paint(){svg.textContent='';
    pairs.forEach(function(p){if(!p.n)return;var A=ctr(isl[p.a]),B2=ctr(isl[p.b]),h=isl[p.a].r===isl[p.b].r;
      for(var k=0;k<p.n;k++){var o=p.n===2?(k?4:-4):0,l=document.createElementNS('http://www.w3.org/2000/svg','line');
        l.setAttribute('x1',A[0]+(h?0:o));l.setAttribute('y1',A[1]+(h?o:0));l.setAttribute('x2',B2[0]+(h?0:o));l.setAttribute('y2',B2[1]+(h?o:0));l.setAttribute('stroke','#d8b070');l.setAttribute('stroke-width','5');svg.appendChild(l);}});
    var okn=0;isl.forEach(function(m,i){var d=deg(i),e=btn[i];e.textContent=need[i];if(d===need[i])okn++;
      e.style.background=d===need[i]?'#3f7a2a':d>need[i]?'#9a3a2a':'#6a5a32';e.style.outline=sel===i?'3px solid #ffe9b0':'none';});
    info.textContent='איים מושלמים: '+okn+' מתוך '+isl.length;}
  function tap(i){if(g.won)return;if(sel<0){sel=i;C.sfx('chat');paint();return;}
    if(sel===i){sel=-1;paint();return;}
    var p=pr(sel,i);if(!p){C.sfx('bad');sel=i;paint();return;}
    var old=p.n;p.n=(p.n+1)%3;
    if(p.n>0&&pairs.some(function(q){return q!==p&&q.n>0&&cross(p,q);})){p.n=old;C.sfx('bad');info.textContent='גשר לא יכול לחצות גשר אחר';sel=-1;btn.forEach(function(e){e.style.outline='none';});return;}
    sel=-1;C.sfx('chat');paint();
    if(solved())g.tm.push(setTimeout(function(){g.win('כל האיים מחוברים. הברווזים עוברים בתור, ואחד מהם גובה דמי מעבר.');},400));}
  paint();
  g.solve=function(){pairs.forEach(function(p){p.n=0;});br.forEach(function(b){var p=pr(b.a,b.b);if(p)p.n=b.n;});paint();g.win('הגשרים בנויים.');};
});

/* משחק 2. g_veg: "קוד הירקות" - מאסטרמיינד. מנחשים סדר של ארבעה ירקות שונים, ומקבלים רמזים על כל ניחוש */
variant('g_veg','veg-code',function(box,g){
  var V=['🥕','🍅','🥦','🌽','🍆'],sec=V.slice().sort(function(){return Math.random()-.5;}).slice(0,4),cur=[],rows=[];
  head(box,'🥕 קוד הירקות','הדחליל החביא ארבעה ירקות שונים בשורה, בסדר סודי. בוחרים ארבעה ירקות ולוחצים על "בדיקה". ✅ אומר שירק במקום הנכון, 🟡 אומר שהירק נמצא בקוד אבל במקום אחר. הרמזים לא אומרים לאיזה ירק הם שייכים. אפשר לחזור על ירק בניחוש.');
  var hist=el('div','direction:ltr;max-height:150px;overflow-y:auto;margin:6px 0;text-align:center;font-size:20px;line-height:1.5',null,box);
  var slots=el('div','display:flex;gap:6px;justify-content:center;direction:ltr;margin:6px 0',null,box),sb=[];
  for(var i=0;i<4;i++)(function(i){var b=el('button',BT+'width:52px;height:52px;font-size:26px;background:#2a3a1a',null,slots);b.onclick=function(){if(g.won)return;cur.splice(i,1);paint();};sb.push(b);})(i);
  var pal=el('div','display:flex;gap:4px;justify-content:center;direction:ltr;margin:6px 0',null,box);
  V.forEach(function(v){var b=el('button',BT+'width:54px;height:54px;font-size:26px;background:#5a3a22',v,pal);b.onclick=function(){if(g.won||cur.length>=4)return;cur.push(v);C.sfx('chat');paint();};});
  var go=el('button',BT+'display:block;margin:8px auto;min-width:140px;height:48px;font-size:17px;background:#3f6a2a','בדיקה',box);
  function fb(gs){var ex=0,pr=0;for(var i=0;i<4;i++)if(gs[i]===sec[i])ex++;V.forEach(function(v){var a=0,b=0;gs.forEach(function(x){if(x===v)a++;});sec.forEach(function(x){if(x===v)b++;});pr+=Math.min(a,b);});return [ex,pr-ex];}
  function paint(){for(var i=0;i<4;i++)sb[i].textContent=cur[i]||'';go.style.opacity=cur.length===4?1:.5;
    hist.textContent='';rows.forEach(function(r){el('div','',r.g.join(' ')+'  ✅'+r.f[0]+' 🟡'+r.f[1],hist);});hist.scrollTop=9999;}
  function submit(){if(g.won)return;if(cur.length<4){C.sfx('bad');return;}var f=fb(cur);rows.push({g:cur.slice(),f:f});cur=[];C.sfx('chat');paint();
    if(f[0]===4)g.tm.push(setTimeout(function(){g.win('הקוד נשבר. הדחליל מתפעל, וגם קצת נעלב.');},400));}
  go.onclick=submit;paint();
  g.solve=function(){cur=sec.slice();submit();if(!g.won)g.win('הקוד נשבר.');};
});

/* 3. g_veg: דוכיפת מנקרת באדמה, ציצה נפתחת; בלחיצה פורשת ציצה ומקפצת */
(function(){
  var X=29.6,Z=-2.3,g=G(X,0,Z,.9),k0=-9,bd=M(0xd8a070,.9),bk=M(0xf0f0e8,.9),bl=M(0x2a2a2a,.9),dk=M(0x3a2a1a,.95);
  g.scale.setScalar(1.6);var bo=new T.Group();g.add(bo);
  El(bo,.07,.065,.12,bd,0,.2,0);El(bo,.03,.03,.08,bk,0,.2,-.1);El(bo,.07,.03,.08,bl,0,.2,-.13);
  var nk=new T.Group();nk.position.set(0,.24,.1);bo.add(nk);El(nk,.045,.045,.05,bd,0,0,.02);
  var cr=[];for(var i=-2;i<=2;i++){var c=Cn(nk,.012,.1,bd,i*.018,.06,.02);c.rotation.z=-i*.2;cr.push(c);El(nk,.008,.012,.012,bl,i*.018,.11,.02);}
  var bkm=Cn(nk,.01,.12,M(0x2a2018,.8),0,-.01,.12);bkm.rotation.x=PI/2+.15;
  Cy(bo,.008,.2,dk,-.025,.1,0);Cy(bo,.008,.2,dk,.025,.1,0);
  C.items.g107_hoopoe=function(){k0=gt;C.sfx('chat');C.toast('🐦 הדוכיפת פורשת את הציצה כמו מניפה ומקפצת. היא מקווה שמישהו שם לב לתסרוקת.');tone(520,.1,'triangle',.04);tone(520,.1,'triangle',.04,.18);tone(620,.12,'triangle',.04,.36);};
  hit('g107_hoopoe',X,.25,Z,.5);
  anim(X,Z,function(t){var u=t-k0,q=u>=0&&u<2.4,pk=Math.max(0,Math.sin(t*4.5))>.7&&!q;
    nk.rotation.x=q?.1:(pk?.9:.1+Math.sin(t*.7)*.1);bo.position.y=q?Math.abs(Math.sin(u*PI*2))*.08:0;
    var f=q?1.6:1+Math.max(0,Math.sin(t*.5))*.35;cr.forEach(function(c,i){c.scale.y=.1*f*10;c.rotation.z=-(i-2)*(q?.45:.2);});});
  F107('hoopoe','g_veg');
})();

/* 4. g_court: עמוד פנס עם עש שמסתובב סביב האור; בלחיצה האור מהבהב והעש מתבלבל */
(function(){
  var X=19.6,Z=11.2,g=G(X,0,Z,0),k0=-9,ir=M(0x2a2c30,.5,.7);
  Cy(g,.05,1.8,ir,0,.9,0);Cy(g,.12,.08,ir,0,.04,0);Bx(g,.22,.03,.22,ir,0,1.82,0);
  var bm=new T.MeshBasicMaterial({color:0xffe9a0});var gl=El(g,.1,.12,.1,bm,0,1.95,0);
  [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(s){Cy(g,.008,.14,ir,s[0]*.1,1.95,s[1]*.1);});Cn(g,.15,.1,ir,0,2.1,0);
  var mt=new T.Group();mt.scale.setScalar(2.2);g.add(mt);var mm=new T.MeshBasicMaterial({color:0xd8cfc0,side:T.DoubleSide});
  var w1=El(mt,.04,.004,.025,mm,-.035,0,0),w2=El(mt,.04,.004,.025,mm,.035,0,0);El(mt,.01,.01,.03,M(0x6a5a4a,.9),0,0,0);
  C.items.g107_moth=function(){k0=gt;C.sfx('chat');C.toast('🦋 האור מהבהב והעש מתבלבל ומסתובב הפוך. הוא תמיד אומר שהוא לא מאוהב באור, רק מתעניין.');tone(900,.05,'sine',.03);tone(700,.05,'sine',.03,.12);tone(1000,.06,'sine',.03,.24);};
  hit('g107_moth',X,1.9,Z,.5);
  anim(X,Z,function(t){var u=t-k0,q=u>=0&&u<2,a=t*(q?4:1.6),rr=.28+Math.sin(t*.7)*.06+(q?Math.sin(u*9)*.1:0);
    mt.position.set(Math.cos(a)*rr,1.95+Math.sin(t*2.3)*.12,Math.sin(a)*rr);mt.rotation.y=-a;mt.rotation.z=q?Math.sin(u*10)*.4:0;
    var fl=Math.sin(t*28)*.5+.5;w1.rotation.z=.5*fl;w2.rotation.z=-.5*fl;gl.scale.setScalar(1+(q?Math.sin(u*40)*.12:0));bm.color.setHex(q&&Math.sin(u*30)>.3?0xfff8d8:0xffe9a0);});
  F107('moth','g_court');
})();

/* 5. g_green: שממית על אבן, ראש מתנדנד וזנב מתעקל; בלחיצה רצה סביב האבן ומחזירה */
(function(){
  var X=18.6,Z=27.9,g=G(X,0,Z,.6),k0=-9,st=M(0x8a8a82,.95),gk=M(0xb8b090,.8),ey=M(0x111111,.5);
  g.scale.setScalar(1.5);El(g,.34,.2,.3,st,0,.14,0);
  var gc=new T.Group();gc.position.set(0,.33,0);g.add(gc);
  El(gc,.035,.015,.1,gk,0,0,0);El(gc,.03,.014,.04,gk,0,0,.12);El(gc,.007,.009,.007,ey,-.02,.012,.14);El(gc,.007,.009,.007,ey,.02,.012,.14);
  [[-1,.05],[1,.05],[-1,-.05],[1,-.05]].forEach(function(s){El(gc,.03,.006,.012,gk,s[0]*.045,-.004,s[1]);});
  var tl=new T.Group();tl.position.set(0,0,-.1);gc.add(tl);var t1=El(tl,.012,.01,.07,gk,0,0,-.06);var t2=El(tl,.008,.008,.05,gk,0,0,-.15);
  C.items.g107_gecko=function(){k0=gt;C.sfx('chat');C.toast('🦎 השממית רצה סביב האבן בשתי שניות וחוזרת בדיוק לאותו מקום. מי שחושב שהיא לא עשתה כלום, פשוט לא עקב אחריה.');tone(1200,.04,'square',.02);tone(1400,.04,'square',.02,.1);};
  hit('g107_gecko',X,.4,Z,.5);
  anim(X,Z,function(t){var u=t-k0,q=u>=0&&u<2;
    if(q){var a=u/2*PI*2;gc.position.set(Math.sin(a)*.3,.33,Math.cos(a)*.26);gc.rotation.y=a+PI/2;}else{gc.position.set(0,.33,0);gc.rotation.y=Math.sin(t*.6)*.08;}
    gc.rotation.z=q?0:Math.max(0,Math.sin(t*3))*.02;tl.rotation.y=Math.sin(t*(q?14:1.4))*(q?.4:.3);t2.position.x=Math.sin(t*1.7)*.02;gc.scale.y=1+(!q&&Math.sin(t*2.2)>.9?.15:0);});
  F107('gecko','g_green');
})();

/* 6. g_stable: יען עם צוואר ארוך שמקרטע ומרכין ראש; בלחיצה מחביא ראש בחול */
(function(){
  var X=35.9,Z=19.9,g=G(X,0,Z,-2.2),k0=-9,bk=M(0x2a2a2a,.95),pk=M(0xe0b090,.9),wh=M(0xf4f0e8,.9),sd=M(0xc9ac6a,.98);
  Cy(g,.3,.03,sd,0,.015,1.0);
  var bo=new T.Group();g.add(bo);El(bo,.3,.26,.4,bk,0,.9,0);El(bo,.1,.1,.12,wh,0,.95,-.38);
  [-1,1].forEach(function(s){Cy(bo,.025,.7,pk,s*.1,.45,0).rotation.x=.0;El(bo,.07,.02,.12,pk,s*.1,.02,.08);});
  var nk=new T.Group();nk.position.set(0,1.0,.32);bo.add(nk);var nn=Cy(nk,.025,.8,pk,0,.4,0);var hd=new T.Group();hd.position.set(0,.8,0);nk.add(hd);
  El(hd,.05,.04,.07,pk,0,0,.03);Cn(hd,.015,.06,M(0xc07a40,.8),0,0,.12).rotation.x=PI/2;El(hd,.012,.012,.012,M(0x111111,.4),-.035,.02,.05);El(hd,.012,.012,.012,M(0x111111,.4),.035,.02,.05);
  C.items.g107_ostrich=function(){k0=gt;C.sfx('chat');C.toast('🪶 היען מכניס את הראש לחול ומוציא אותו אחרי שתי שניות. הוא עדיין טוען שאף אחד לא ראה אותו.');tone(160,.2,'sine',.04);tone(120,.3,'sine',.03,.3);};
  hit('g107_ostrich',X,.9,Z,.7);
  anim(X,Z,function(t){var u=t-k0,q=u>=0&&u<2.6,k=0;
    if(q)k=u<.5?u/.5:u>2.1?1-(u-2.1)/.5:1;
    nk.rotation.x=k*2.9+Math.sin(t*1.1)*.05*(1-k);hd.rotation.x=-k*.3+Math.max(0,Math.sin(t*2.6))*.2*(1-k);bo.position.y=Math.max(0,Math.sin(t*2.6))*.015;bo.rotation.z=Math.sin(t*.9)*.015;});
  F107('ostrich','g_stable');
})();
}catch(e){console.warn('r107_garden',e);}
});
