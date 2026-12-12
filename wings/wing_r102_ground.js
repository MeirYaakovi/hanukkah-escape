/* wing_r102_ground: קומת הקרקע, ריצה 102. שני משחקי חדר חדשים (50/50 מול הקיים, CASTLE.r102force כופה, CASTLE.r102games[id]):
   "סכומי הנרות" (archive, קקוראסו) ו"גשרי הציפים" (pool_b, האשי) + כדור פורח (archive), חילזון (pool_b), חלון גשם (garage) + תיקון חפיפה/שלט. בלי אורות חדשים. */
addWing('r102_ground',function(C){
var T=C.THREE,scene=C.scene,PI=Math.PI,MC={},A=[];
function ERR(n,e){console.error('r102_ground '+n+': '+(e&&e.stack?e.stack:e));}
function M(h,r,m){var k=h+'_'+r+'_'+m;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0}));}
var UB=new T.BoxGeometry(1,1,1),US=new T.SphereGeometry(1,10,8),UC=new T.CylinderGeometry(1,1,1,12),UH=new T.CylinderGeometry(1,.16,1,14,1,true);
function bx(g,w,h,d,m,x,y,z){var o=new T.Mesh(UB,m);o.scale.set(w,h,d);o.position.set(x,y,z);g.add(o);return o;}
function sp(g,rx,ry,rz,m,x,y,z){var o=new T.Mesh(US,m);o.scale.set(rx,ry,rz);o.position.set(x,y,z);g.add(o);return o;}
function cy(g,rt,h,m,x,y,z){var o=new T.Mesh(UC,m);o.scale.set(rt,h,rt);o.position.set(x,y,z);g.add(o);return o;}
function grp(x,y,z,ry){var o=new T.Group();o.userData.r102gr=1;o.userData.keep=true;o.position.set(x,y,z);o.rotation.y=ry||0;scene.add(o);return o;}
var AC=null,NOW=0;
function tone(f0,f1,dur,type,vol){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(vol||.1,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+.05);}catch(e){}}
function hit(name,x,y,z,r,fn){C.items[name]=fn;C.mkHit(name,x,y,z,r);}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function sfx(k){try{C.sfx&&C.sfx(k);}catch(e){}}
function rnd(n){return Math.floor(Math.random()*n);}
function reg(key,room){C.feat=C.feat||{};C.feats=C.feats||[];C.feat['ground_r102_'+key]=room;C.feats.push('r102:ground-'+key);}
var FR=0,SEEN={},CP={x:0,z:0};function watch(mesh,id){mesh.onBeforeRender=function(r,sc,cam){SEEN[id]=FR;CP.x=cam.position.x;CP.z=cam.position.z;};}
function seen(id){return FR-(SEEN[id]||-99)<4;}
var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.3);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';

function variant(id,key,build){
  var old=C.roomGames&&C.roomGames[id],cur=null,last=null;
  var f=function(box,done){
    if(old&&!C.r102force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;if(last){last.dead=true;last.timers.forEach(clearTimeout);last.ints.forEach(clearInterval);}
    var g={dead:false,won:false,timers:[],ints:[]};last=g;g.win=function(why){if(g.won&&g.dead)return;g.won=true;g.dead=true;done(why);};
    g.later=function(f2,ms){var t=setTimeout(function(){if(!g.dead&&box.isConnected)f2();},ms);g.timers.push(t);return t;};
    g.every=function(f2,ms){var t=setInterval(function(){if(g.dead||!box.isConnected){clearInterval(t);return;}f2();},ms);g.ints.push(t);return t;};
    box.textContent='';box.style.direction='rtl';
    build(box,done,g);
  };
  f.roomId=id;f.isR102=true;
  f.solveForTest=function(box){if(cur&&cur!==f&&cur.solveForTest){return cur.solveForTest(box);}if(last&&last.solve)last.solve(box);};
  C.roomGames[id]=f;C.r102games=C.r102games||{};C.r102games[id]=f;reg('game_'+key,id);
}


/* ===== משחק 1: סכומי הנרות (archive). קקוראסו 5x5: מדליקים נרות כך שסכומי השורות והעמודות יתאימו ===== */
try{variant('archive','kakurasu',function(box,done,g){
  var N=5,sol,cur,cells=[],rT=[],cT=[],rS=[],cS=[],bs=[];
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','🕯️ סכומי הנרות',box);
  el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4','על כל מדף חמישה מקומות. מדליקים נרות כך שבכל שורה סכום מספרי המקומות הדולקים (המספרים בראש הלוח) שווה למספר שבקצה השורה, ובכל עמודה סכום מספרי השורות הדולקות (המספרים בצד) שווה למספר שבתחתית. סכום מדויק מואר בירוק, וסכום גדול מדי באדום.',box);
  var st=el('div','text-align:center;font-size:15px;min-height:22px;margin:4px 0',null,box);
  var tb=el('div','display:grid;grid-template-columns:16px repeat(5,minmax(0,1fr)) 34px;gap:2px;width:100%;max-width:296px;box-sizing:border-box;justify-content:center;direction:ltr;margin:8px auto',null,box);
  function lab(t,c){var e=el('div','display:flex;align-items:center;justify-content:center;font-size:14px;'+(c||'opacity:.7'),t,tb);return e;}
  lab('');for(var j=0;j<N;j++)lab(String(j+1));lab('');
  for(var i=0;i<N;i++){lab(String(i+1));bs.push([]);
    for(j=0;j<N;j++)(function(i,j){var b=el('button',BTN+'min-width:0;width:100%;height:48px;font-size:24px;border-radius:10px',null,tb);b.setAttribute('aria-label','שורה '+(i+1)+' מקום '+(j+1));b.onclick=function(){tap(i,j);};bs[i].push(b);})(i,j);
    rS.push(lab('','font-size:17px;font-weight:bold;border-radius:8px;'));}
  lab('');for(j=0;j<N;j++)cS.push(lab('','font-size:17px;font-weight:bold;border-radius:8px;'));lab('');
  var r2=el('div','display:flex;gap:8px;justify-content:center;margin-top:6px',null,box);
  var rs=el('button',BTN+'width:130px;height:48px;font-size:15px','מחדש',r2);
  function sums(a){var r=[],c=[],i,j;for(i=0;i<N;i++){r.push(0);c.push(0);}for(i=0;i<N;i++)for(j=0;j<N;j++)if(a[i][j]){r[i]+=j+1;c[j]+=i+1;}return {r:r,c:c};}
  function blank(){var a=[];for(var i=0;i<N;i++){a.push([]);for(var j=0;j<N;j++)a[i].push(0);}return a;}
  function gen(){var a,s,ok,i,j;do{a=blank();for(i=0;i<N;i++)for(j=0;j<N;j++)a[i][j]=Math.random()<.5?1:0;s=sums(a);ok=true;for(i=0;i<N;i++)if(s.r[i]===0||s.c[i]===0)ok=false;}while(!ok);return a;}
  function paint(){var s=sums(cur),all=true,i,j;
    for(i=0;i<N;i++)for(j=0;j<N;j++){var b=bs[i][j];b.textContent=cur[i][j]?'🕯️':'';b.style.background=cur[i][j]?'rgba(255,200,80,.28)':'rgba(255,255,255,.08)';}
    function colr(e,v,t){e.textContent=String(t);var ok=v===t;e.style.background=ok?'rgba(80,200,120,.35)':(v>t?'rgba(230,80,80,.3)':'rgba(255,255,255,.08)');if(!ok)all=false;}
    for(i=0;i<N;i++){colr(rS[i],s.r[i],rT[i]);colr(cS[i],s.c[i],cT[i]);}
    return all;}
  function chk(){if(paint()&&!g.won){st.textContent='🎉 כל הסכומים מדויקים';sfx('ok');g.later(function(){g.win('כל הסכומים במדפים יצאו מדויקים.');},500);}}
  function tap(i,j){if(g.won||g.dead)return;cur[i][j]=cur[i][j]?0:1;tone(cur[i][j]?620:420,cur[i][j]?760:380,.06,'triangle',.04);chk();}
  function reset(){cur=blank();st.textContent='';paint();}
  rs.onclick=function(){if(g.won)return;reset();};
  sol=gen();var t0=sums(sol);rT=t0.r;cT=t0.c;reset();
  g.solve=function(){cur=sol.map(function(r){return r.slice();});chk();};
});}catch(e){ERR('kakurasu',e);}

/* ===== משחק 2: גשרי הציפים (pool_b). האשי: מחברים איים בגשרים (אחד או שניים), מספר הגשרים בכל אי כמספר שעליו, בלי חציות, הכול מחובר ===== */
try{variant('pool_b','hashi',function(box,done,g){
  var N=5,SP=60,OF=30,isl,edges,cnt,cross,sel=-1,NS='http://www.w3.org/2000/svg',svg,gl,gi,solC;
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','🌉 גשרי הציפים',box);
  el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4','על המים צפים איים. לוחצים אי ואז אי שני באותו קו כדי לבנות גשר, לחיצה נוספת על אותו זוג מכפילה אותו, ושלישית מסירה. על כל אי רשום כמה גשרים יוצאים ממנו. גשרים לא חוצים זה את זה, וכל האיים צריכים להיות מחוברים.',box);
  var st=el('div','text-align:center;font-size:15px;min-height:22px;margin:4px 0',null,box);
  function gen(){
    for(var tries=0;tries<400;tries++){
      var I=[],mark={},br=[],ok=true;
      var s0=[rnd(N),rnd(N)];I.push(s0);var occ={};occ[s0[0]+','+s0[1]]='i';
      var want=6+rnd(2),guard=0;
      while(I.length<want&&guard++<300){
        var a=I[rnd(I.length)],d=[[1,0],[-1,0],[0,1],[0,-1]][rnd(4)],L=1+rnd(3);
        var tx=a[0]+d[0]*L,ty=a[1]+d[1]*L;if(tx<0||ty<0||tx>=N||ty>=N)continue;
        var clear=true,k;for(k=1;k<=L;k++){if(occ[(a[0]+d[0]*k)+','+(a[1]+d[1]*k)]){clear=false;break;}}
        if(!clear)continue;
        for(k=1;k<L;k++)occ[(a[0]+d[0]*k)+','+(a[1]+d[1]*k)]='b';
        occ[tx+','+ty]='i';I.push([tx,ty]);br.push([I.indexOf(a),I.length-1,1+rnd(2)]);
      }
      if(I.length<6)continue;
      // גשרים נוספים בין איים באותו קו עם קו פנוי
      for(var p=0;p<I.length;p++)for(var q=p+1;q<I.length;q++){
        if(I[p][0]!==I[q][0]&&I[p][1]!==I[q][1])continue;
        var dx=Math.sign(I[q][0]-I[p][0]),dy=Math.sign(I[q][1]-I[p][1]),x=I[p][0]+dx,y=I[p][1]+dy,free=true,len=0;
        while(x!==I[q][0]||y!==I[q][1]){if(occ[x+','+y]){free=false;break;}x+=dx;y+=dy;len++;}
        if(!free)continue;var ex=false;br.forEach(function(b){if((b[0]===p&&b[1]===q)||(b[0]===q&&b[1]===p))ex=true;});if(ex)continue;
        if(Math.random()<.45){x=I[p][0]+dx;y=I[p][1]+dy;while(x!==I[q][0]||y!==I[q][1]){occ[x+','+y]='b';x+=dx;y+=dy;}br.push([p,q,1+rnd(2)]);}
      }
      var deg=I.map(function(){return 0;});br.forEach(function(b){deg[b[0]]+=b[2];deg[b[1]]+=b[2];});
      if(Math.max.apply(0,deg)>8)continue;
      return {I:I,deg:deg,br:br};
    }
    return null;}
  var G=gen();
  while(!G)G=gen();
  isl=G.I.map(function(c,i){return {x:c[0],y:c[1],n:G.deg[i]};});
  // כל זוגות האיים הסמוכים בקו (ללא אי באמצע)
  edges=[];
  isl.forEach(function(a,i){isl.forEach(function(b,j){if(j<=i)return;if(a.x!==b.x&&a.y!==b.y)return;var dx=Math.sign(b.x-a.x),dy=Math.sign(b.y-a.y),x=a.x+dx,y=a.y+dy,fr=true;while(x!==b.x||y!==b.y){for(var m=0;m<isl.length;m++)if(isl[m].x===x&&isl[m].y===y)fr=false;x+=dx;y+=dy;}if(fr)edges.push({a:i,b:j});});});
  function key(a,b){for(var i=0;i<edges.length;i++)if((edges[i].a===a&&edges[i].b===b)||(edges[i].a===b&&edges[i].b===a))return i;return -1;}
  function inter(e,f){var A=isl[e.a],B=isl[e.b],C=isl[f.a],D=isl[f.b];var eh=A.y===B.y,fh=C.y===D.y;if(eh===fh)return false;
    var H=eh?e:f,V=eh?f:e,h1=isl[H.a],h2=isl[H.b],v1=isl[V.a],v2=isl[V.b];
    return v1.x>Math.min(h1.x,h2.x)&&v1.x<Math.max(h1.x,h2.x)&&h1.y>Math.min(v1.y,v2.y)&&h1.y<Math.max(v1.y,v2.y);}
  solC=edges.map(function(){return 0;});G.br.forEach(function(b){var k=key(b[0],b[1]);if(k>=0)solC[k]=b[2];});
  cross=edges.map(function(e,i){var r=[];edges.forEach(function(f,j){if(i!==j&&inter(e,f))r.push(j);});return r;});
  svg=document.createElementNS(NS,'svg');svg.setAttribute('viewBox','0 0 300 300');svg.style.cssText='width:100%;max-width:320px;height:auto;display:block;margin:6px auto;background:rgba(40,120,170,.35);border-radius:14px;touch-action:manipulation;direction:ltr';box.appendChild(svg);
  gl=document.createElementNS(NS,'g');svg.appendChild(gl);gi=document.createElementNS(NS,'g');svg.appendChild(gi);
  var nodes=[];
  isl.forEach(function(s,i){var gg=document.createElementNS(NS,'g');gg.style.cursor='pointer';
    var hit=document.createElementNS(NS,'circle');hit.setAttribute('cx',OF+s.x*SP);hit.setAttribute('cy',OF+s.y*SP);hit.setAttribute('r',26);hit.setAttribute('fill','transparent');gg.appendChild(hit);
    var c=document.createElementNS(NS,'circle');c.setAttribute('cx',OF+s.x*SP);c.setAttribute('cy',OF+s.y*SP);c.setAttribute('r',21);c.setAttribute('stroke-width',3);gg.appendChild(c);
    var t=document.createElementNS(NS,'text');t.setAttribute('x',OF+s.x*SP);t.setAttribute('y',OF+s.y*SP+8);t.setAttribute('text-anchor','middle');t.setAttribute('font-size','22');t.setAttribute('font-weight','bold');t.setAttribute('font-family','sans-serif');t.textContent=String(s.n);gg.appendChild(t);
    gg.addEventListener('click',function(){tapI(i);});gi.appendChild(gg);nodes.push({c:c,t:t});});
  var r2=el('div','display:flex;gap:8px;justify-content:center;margin-top:6px',null,box);
  var rs=el('button',BTN+'width:130px;height:48px;font-size:15px','מחדש',r2);
  function deg(){var d=isl.map(function(){return 0;});edges.forEach(function(e,i){d[e.a]+=cnt[i];d[e.b]+=cnt[i];});return d;}
  function conn(){var seen={0:1},q=[0];while(q.length){var u=q.pop();edges.forEach(function(e,i){if(!cnt[i])return;var v=e.a===u?e.b:(e.b===u?e.a:-1);if(v>=0&&!seen[v]){seen[v]=1;q.push(v);}});}return Object.keys(seen).length===isl.length;}
  function draw(){gl.textContent='';var d=deg(),all=true;
    edges.forEach(function(e,i){if(!cnt[i])return;var a=isl[e.a],b=isl[e.b],hz=a.y===b.y;for(var k=0;k<cnt[i];k++){var off=cnt[i]===2?(k?4:-4):0,ln=document.createElementNS(NS,'line');
      ln.setAttribute('x1',OF+a.x*SP+(hz?0:off));ln.setAttribute('y1',OF+a.y*SP+(hz?off:0));ln.setAttribute('x2',OF+b.x*SP+(hz?0:off));ln.setAttribute('y2',OF+b.y*SP+(hz?off:0));ln.setAttribute('stroke','#d9b27c');ln.setAttribute('stroke-width',4);ln.setAttribute('stroke-linecap','round');gl.appendChild(ln);}});
    isl.forEach(function(s,i){var nd=nodes[i],ok=d[i]===s.n;if(!ok)all=false;nd.c.setAttribute('fill',i===sel?'#ffd36b':(ok?'#7fd69a':(d[i]>s.n?'#f09090':'#f4efe2')));nd.c.setAttribute('stroke',i===sel?'#fff':'#35506a');nd.t.setAttribute('fill','#1c2a3a');});
    return all&&conn();}
  function chk(){if(draw()&&!g.won){st.textContent='🎉 כל האיים מחוברים';sfx('ok');g.later(function(){g.win('כל האיים חוברו בגשרים.');},500);}}
  function tapI(i){if(g.won||g.dead)return;if(sel<0){sel=i;st.textContent='';draw();return;}if(sel===i){sel=-1;draw();return;}
    var k=key(sel,i);if(k<0){st.textContent='אין קו ישר פנוי בין שני האיים האלה.';tone(200,150,.1,'sawtooth',.04);sel=i;draw();return;}
    if(cnt[k]===0){for(var m=0;m<cross[k].length;m++)if(cnt[cross[k][m]]>0){st.textContent='גשר לא יכול לחצות גשר אחר.';tone(200,150,.1,'sawtooth',.04);sel=-1;draw();return;}}
    cnt[k]=(cnt[k]+1)%3;st.textContent='';sel=-1;tone(300+cnt[k]*140,380+cnt[k]*140,.07,'triangle',.04);chk();}
  function reset(){cnt=edges.map(function(){return 0;});sel=-1;st.textContent='';draw();}
  rs.onclick=function(){if(g.won)return;reset();};
  reset();
  g.solve=function(){cnt=solC.slice();sel=-1;chk();};
});}catch(e){ERR('hashi',e);}

/* ===== אביזרים ===== */

/* 1. מבוא המגדל: חמנייה בעציץ שמסובבת את הראש אחרי השחקן; בלחיצה מסתובבת סיבוב שלם */
try{var SX=-2.55,SZ=-12.6,sg=grp(SX,0,SZ,0),sh=new T.Group(),sT0=-99,sA=0,sPet=[];
  var spot=M(0xb5562e,.8),sgr=M(0x3f7a2c,.8);
  cy(sg,.2,.3,spot,0,.15,0);cy(sg,.23,.04,spot,0,.3,0);cy(sg,.18,.02,M(0x3a2a1c,.95),0,.31,0);
  var sst=cy(sg,.016,1.2,sgr,0,.92,0);
  [[.18,.75,.7],[-.18,.55,-.6],[.15,.4,2.3]].forEach(function(l){var lf=sp(sg,.12,.012,.05,sgr,l[0],l[1],0);lf.rotation.z=l[0]>0?.4:-.4;lf.rotation.y=l[2];});
  sh.position.set(0,1.55,0);sg.add(sh);sh.rotation.x=-.2;
  var sdisc=cy(sh,.075,.05,M(0x4a2c14,.9),0,0,0);watch(sdisc,'sf');sdisc.rotation.x=PI/2;sdisc.position.z=.0;
  var spm=M(0xf2b81c,.6);
  for(var pi=0;pi<14;pi++){var pa=pi/14*PI*2,pt=sp(sh,.05,.012,.02,spm,Math.cos(pa)*.115,Math.sin(pa)*.115,-.01);pt.scale.set(.06,.022,.012);pt.rotation.z=pa;}
  var sbk=cy(sh,.1,.02,sgr,0,0,-.035);sbk.rotation.x=PI/2;
  A.push(function(t){if(!seen('sf'))return;var e=t-sT0;
    var want=Math.max(-1.4,Math.min(1.4,Math.atan2(CP.x-SX,CP.z-SZ)));
    if(e>=0&&e<1.4)sh.rotation.y=sA+(1-Math.pow(1-e/1.4,3))*PI*2;else{sA+=(want-sA)*.06;sh.rotation.y=sA;}
    sh.rotation.x=-.2+Math.sin(t*.9)*.03;sg.rotation.z=Math.sin(t*.7)*.012;});
  hit('h102_sunflower',SX,1.3,SZ,.6,function(){sT0=NOW;sfx('pick');tone(520,780,.25,'sine',.03);C.toast(['🌻 חמנייה בעציץ. היא תמיד מסובבת את הפרצוף אל מי שמביט בה, ובינתיים גם לוקחת סיבוב שלם.','🌻 אין בה שמש בטירה, אז היא עוקבת אחרי השחקנים. כבר מרגישים טיפה חשובים.'][rnd(2)]);});
  reg('tower_sunflower','tower');}catch(e){ERR('sunflower',e);}

/* 2. מרפסת בריכה כחולה: חילזון זוחל לאט על האריחים, בלחיצה מתכווץ אל הקונכייה */
try{var NX=6.5,NZ=-12.7,ng=grp(NX,0,NZ,0),nT0=-99,nbody=new T.Group(),nst=[],nrot=0;
  ng.add(nbody);ng.scale.setScalar(2.6);
  var nsk=M(0xb59a6a,.55),nsh=new T.MeshStandardMaterial({map:C.canvasTex(128,128,function(c,w,h){c.fillStyle='#a8662a';c.fillRect(0,0,w,h);c.strokeStyle='#5a3012';c.lineWidth=7;c.beginPath();for(var a=0;a<18;a+=.2){var r=3+a*3.3;var px=w/2+Math.cos(a)*r,py=h/2+Math.sin(a)*r;if(a===0)c.moveTo(px,py);else c.lineTo(px,py);}c.stroke();}),roughness:.35});
  var nbd=sp(nbody,.07,.011,.02,nsk,0,.011,0);watch(nbd,'sn');sp(nbody,.016,.016,.016,nsk,.066,.024,0);
  var nsl=new T.Mesh(US,nsh);nsl.scale.set(.032,.032,.028);nsl.position.set(-.012,.05,0);nsl.rotation.x=PI/2;nbody.add(nsl);
  [-.008,.008].forEach(function(z){var s=bx(nbody,.0035,.03,.0035,nsk,.074,.04,z*1.6);var tip=sp(nbody,.005,.005,.005,M(0x222222,.4),.074,.057,z*1.6);nst.push([s,tip,z*1.6]);});
  A.push(function(t){if(!seen('sn'))return;var e=t-nT0,hid=e>=0&&e<2.4,p=(t*.05)%2,u=p<1?p:2-p;
    if(!hid){ng.position.x=NX+(u-.5)*.9;nrot=p<1?0:PI;ng.rotation.y=nrot;}
    var k=hid?Math.max(.15,Math.min(1,Math.abs(e-1.2)/1.2)):1;
    for(var i=0;i<2;i++){var s=nst[i];s[0].scale.y=.03*k*1;s[0].position.y=.011+.015*k;s[1].position.y=.011+.03*k+Math.sin(t*3+i)*.002*k;}
    nsl.rotation.z=hid?Math.sin(e*14)*.12:0;});
  hit('h102_snail',NX,.1,NZ,.55,function(){nT0=NOW;sfx('pick');tone(900,300,.2,'triangle',.03);C.toast(['🐌 חילזון בדרך לשום מקום. התכווץ לתוך הקונכייה, חיכה שיעבור הסוער, והמשיך.','🐌 הקרניים נעלמו בשנייה. אחרי שנייה וחצי הוא כבר שוב בדרך, לאט ובכבוד.'][rnd(2)]);});
  reg('poolb_snail','pool_b');}catch(e){ERR('snail',e);}

/* 3. מרפסת בריכה כחולה: מנגל כדורי עם גחלים נוצצות ועשן עולה; בלחיצה הגחלים מתלקחות והעשן סמיך */
try{var GX2=9.8,GZ2=-11.0,gr=grp(GX2,0,GZ2,0.4),gT=-99,gcoal,gpuf=[],gcm;
  var gbk=new T.MeshStandardMaterial({color:0x1d1d1f,roughness:.45,metalness:.3,side:T.DoubleSide}),gmt=M(0x8a8a8a,.4,.6);
  var gbowl=new T.Mesh(UH,gbk);gbowl.scale.set(.3,.1,.3);gbowl.position.y=.8;sp(gr,.29,.2,.29,gbk,0,.64,0);gr.add(gbowl);watch(gbowl,'gr');
    cy(gr,.3,.02,gbk,0,.85,0);
  [[0,.28],[-.24,-.14],[.24,-.14]].forEach(function(l){cy(gr,.012,.7,gmt,l[0],.35,l[1]*.9);});
  gcm=new T.MeshStandardMaterial({color:0x331100,emissive:0xff5a10,emissiveIntensity:1,roughness:.9});
  gcoal=cy(gr,.19,.04,gcm,0,.8,0);
  cy(gr,.27,.008,gmt,0,.87,0);
  for(var gk=0;gk<5;gk++){var ga=gk/5*PI*2;sp(gr,.05,.03,.035,M(0xb5651d,.7),Math.cos(ga)*.14,.9,Math.sin(ga)*.14).rotation.y=ga;}
  var glid=sp(gr,.27,.1,.27,gbk,0,.3,-.5);glid.rotation.x=1.2;
  cy(gr,.02,.14,gmt,.26,.8,.18).rotation.z=1.2;
  var gpm=new T.MeshBasicMaterial({color:0xcccccc,transparent:true,opacity:.4,depthWrite:false});
  for(var gj=0;gj<4;gj++){var pf=new T.Mesh(US,gpm);pf.userData.ph=gj/4;gr.add(pf);gpuf.push(pf);}
  A.push(function(t){if(!seen('gr'))return;var e=t-gT,fl=e>=0&&e<2.4?1-e/2.4:0;
    gcm.emissiveIntensity=.9+.35*Math.sin(t*9)*Math.sin(t*5.3)+fl*1.4;
    for(var i=0;i<gpuf.length;i++){var f=gpuf[i],u=((t*(.22+fl*.2)+f.userData.ph)%1);var r=.025+u*.07*(1+fl);f.scale.set(r,r,r);f.position.set(Math.sin(u*5+i)*.06+u*.12,.95+u*1.0,Math.cos(u*4+i)*.05);}
    gpm.opacity=(.28+.2*fl)*(1);});
  hit('h102_grill',GX2,.75,GZ2,.7,function(){gT=NOW;sfx('pick');tone(1800,900,.6,'sawtooth',.015);setTimeout(function(){tone(2400,1200,.5,'sawtooth',.012);},250);C.toast(['🔥 מנגל כדורי על שלוש רגליים. הגחלים התלקחו, והסופגניות על הרשת התחילו להזיע.','🔥 ריח של אש ושל שמן חם. מישהו כאן תכנן לצלות סופגניות, וזה בדיוק אחד מהרעיונות הלא טובים של הטירה.'][rnd(2)]);});
  reg('poolb_grill','pool_b');}catch(e){ERR('grill',e);}

/* תיקון חפיפה: לוח השנה של ריצה 101 (hall, h101_calendar) הסתיר את הלפיד השמאלי שליד האח.
   מזיזים אותו (הקבוצה ואזור הלחיצה) שמאלה אל קיר האבן הפנוי שבין הלפיד ללוח התמונה. */
try{var CDX=-.8;
  scene.children.forEach(function(o){var u=o.userData||{};
    if(u.r101gr&&Math.abs(o.position.x+.9)<.02&&Math.abs(o.position.y-1.7)<.02&&Math.abs(o.position.z+3.38)<.02&&!u.r102moved){o.position.x+=CDX;u.r102moved=1;}
    if(u.item==='h101_calendar'&&!u.r102moved){o.position.x+=CDX;u.r102moved=1;}});
  reg('hall_calendar_fix','hall');}catch(e){ERR('calfix',e);}

if(A.length){var RUN=function(t){NOW=t;FR++;for(var i=0;i<A.length;i++){try{A[i](t);}catch(e){ERR('anim',e);A[i]=function(){};}}};RUN._r102=1;C.winAnim.push(RUN);}
});
