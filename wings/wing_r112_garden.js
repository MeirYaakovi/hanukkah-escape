/* wing_r112_garden: ריצה 112 - הגן. 2 משחקים (g_orchard גדרות הפרדס - סליתרלינק, g_rose סכומי הוורדים - קקורו קטן; 50/50, CASTLE.r112force) + 4 עצמים (ג'ירפה, זמיר, בקבוק, ציפור פח). */
addWing('r112_garden', function(C){
try{
var T=C.THREE,PI=Math.PI,inG=false,hits=[],gt=0;
var grp=new T.Group();grp.visible=false;C.scene.add(grp);grp.userData.r112=1;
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
function F112(key,room){C.feat=C.feat||{};C.feat['garden_r112_'+key]=room;C.feats=C.feats||[];C.feats.push('r112:garden-'+key);}
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}last=g;
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r112force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  nf.roomId=id;nf.isR24=true;nf.isR112=true;C.r112games=C.r112games||{};C.r112games[id]=nf;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=nf;F112('game_'+key,id);
}


/* משחק 1. g_orchard: "גדרות הפרדס" - סליתרלינק. מסמנים גדר סגורה אחת סביב הערוגות לפי המספרים */
variant('g_orchard','fence-loop',function(box,g){
  var N=4,S=56,P=22,H,V,sol;
  function gen(){for(var at=0;at<400;at++){
    var inn={};function k(r,c){return r+','+c;}var r0=Math.floor(Math.random()*N),c0=Math.floor(Math.random()*N);inn[k(r0,c0)]=1;var cnt=1,want=7+Math.floor(Math.random()*5);
    for(var s=0;s<80&&cnt<want;s++){var ks=Object.keys(inn),a=ks[Math.floor(Math.random()*ks.length)].split(','),d=[[0,1],[0,-1],[1,0],[-1,0]][Math.floor(Math.random()*4)],r=+a[0]+d[0],c=+a[1]+d[1];if(r<0||c<0||r>=N||c>=N||inn[k(r,c)])continue;inn[k(r,c)]=1;cnt++;}
    function I(r,c){return r>=0&&c>=0&&r<N&&c<N&&inn[k(r,c)]?1:0;}
    var h=[],v=[],r,c;for(r=0;r<=N;r++){h[r]=[];for(c=0;c<N;c++)h[r][c]=I(r-1,c)!==I(r,c)?1:0;}
    for(r=0;r<N;r++){v[r]=[];for(c=0;c<=N;c++)v[r][c]=I(r,c-1)!==I(r,c)?1:0;}
    var ok=true,ne=0;for(r=0;r<=N&&ok;r++)for(c=0;c<=N;c++){var dg=(c<N&&h[r][c]?1:0)+(c>0&&h[r][c-1]?1:0)+(r<N&&v[r][c]?1:0)+(r>0&&v[r-1][c]?1:0);if(dg!==0&&dg!==2){ok=false;break;}}
    if(ok&&single(h,v))return {h:h,v:v};}
    var h2=[],v2=[],r1,c1;for(r1=0;r1<=N;r1++){h2[r1]=[];for(c1=0;c1<N;c1++)h2[r1][c1]=(r1===0||r1===N)?1:0;}for(r1=0;r1<N;r1++){v2[r1]=[];for(c1=0;c1<=N;c1++)v2[r1][c1]=(c1===0||c1===N)?1:0;}
    return {h:h2,v:v2};}
  function single(h,v){var tot=0,st=null,r,c;for(r=0;r<=N;r++)for(c=0;c<N;c++)if(h[r][c]){tot++;st=st||['h',r,c];}for(r=0;r<N;r++)for(c=0;c<=N;c++)if(v[r][c]){tot++;st=st||['v',r,c];}
    if(!tot)return false;var seen={},stack=[[st[0]==='h'?st[2]:st[2],st[0]==='h'?st[1]:st[1]]],nd={};/* dots as (r,c) */
    var adj={};function dot(r,c){return r+','+c;}function add(a,b){(adj[a]=adj[a]||[]).push(b);(adj[b]=adj[b]||[]).push(a);}
    for(r=0;r<=N;r++)for(c=0;c<N;c++)if(h[r][c])add(dot(r,c),dot(r,c+1));for(r=0;r<N;r++)for(c=0;c<=N;c++)if(v[r][c])add(dot(r,c),dot(r+1,c));
    var ks=Object.keys(adj),q=[ks[0]];seen[ks[0]]=1;while(q.length){var x=q.pop();adj[x].forEach(function(y){if(!seen[y]){seen[y]=1;q.push(y);}});}
    return Object.keys(seen).length===ks.length;}
  var gd=gen();sol=gd;var clue=[],hid={};
  for(var r=0;r<N;r++){clue[r]=[];for(var c=0;c<N;c++)clue[r][c]=sol.h[r][c]+sol.h[r+1][c]+sol.v[r][c]+sol.v[r][c+1];}
  for(var q2=0;q2<4;q2++)hid[Math.floor(Math.random()*N)+','+Math.floor(Math.random()*N)]=1;
  H=[];V=[];for(r=0;r<=N;r++){H[r]=[];for(var c2=0;c2<N;c2++)H[r][c2]=0;}for(r=0;r<N;r++){V[r]=[];for(var c3=0;c3<=N;c3++)V[r][c3]=0;}
  head(box,'🌳 גדרות הפרדס','צריך לבנות גדר אחת סגורה סביב ערוגות הפרדס. לוחצים על קטע בין שתי נקודות כדי להוסיף או להסיר גדר. המספר בתוך כל משבצת אומר כמה מארבע צלעותיה גדורות. הגדר היא קו סגור אחד, בלי צמתים ובלי הסתעפויות. במשבצת בלי מספר אפשר לגדר כרצונכם.');
  var info=el('div','text-align:center;font-size:14px;color:#ffe9b0;min-height:20px;direction:rtl',null,box);
  var W=P*2+N*S,NS='http://www.w3.org/2000/svg',svg=document.createElementNS(NS,'svg');svg.setAttribute('width',W);svg.setAttribute('height',W);svg.style.cssText='display:block;margin:8px auto;background:#33492a;border-radius:12px;touch-action:manipulation;direction:ltr';box.appendChild(svg);
  function sv(t,a,par){var e=document.createElementNS(NS,t);for(var k in a)e.setAttribute(k,a[k]);(par||svg).appendChild(e);return e;}
  var hl=[],vl=[],ct=[];
  for(r=0;r<=N;r++){hl[r]=[];for(var c4=0;c4<N;c4++)(function(r,c){var x=P+c*S,y=P+r*S;var l=sv('line',{x1:x+4,y1:y,x2:x+S-4,y2:y,stroke:'#55704a','stroke-width':3,'stroke-linecap':'round'});hl[r][c]=l;
    var b=sv('rect',{x:x+8,y:y-14,width:S-16,height:28,fill:'transparent'});b.style.cursor='pointer';b.onclick=function(){tap(H,r,c);};})(r,c4);}
  for(r=0;r<N;r++){vl[r]=[];for(var c5=0;c5<=N;c5++)(function(r,c){var x=P+c*S,y=P+r*S;var l=sv('line',{x1:x,y1:y+4,x2:x,y2:y+S-4,stroke:'#55704a','stroke-width':3,'stroke-linecap':'round'});vl[r][c]=l;
    var b=sv('rect',{x:x-14,y:y+8,width:28,height:S-16,fill:'transparent'});b.style.cursor='pointer';b.onclick=function(){tap(V,r,c);};})(r,c5);}
  for(r=0;r<=N;r++)for(var c6=0;c6<=N;c6++)sv('circle',{cx:P+c6*S,cy:P+r*S,r:4,fill:'#c8d8a8'});
  for(r=0;r<N;r++){ct[r]=[];for(var c7=0;c7<N;c7++){var t=sv('text',{x:P+c7*S+S/2,y:P+r*S+S/2+8,'text-anchor':'middle','font-size':22,'font-weight':'bold',fill:'#ffe9b0','pointer-events':'none'});t.textContent=hid[r+','+c7]?'':clue[r][c7];ct[r][c7]=t;}}
  function tap(A,r,c){if(g.won)return;A[r][c]=A[r][c]?0:1;C.sfx('chat');paint();if(check())g.tm.push(setTimeout(function(){g.win('הגדר נסגרה. הפרדסן בודק אותה פעמיים, ואז מחליט שהיא בכל זאת טיפה עקומה.');},400));}
  function cnt(r,c){return H[r][c]+H[r+1][c]+V[r][c]+V[r][c+1];}
  function paint(){var r,c,okc=0;for(r=0;r<=N;r++)for(c=0;c<N;c++){hl[r][c].setAttribute('stroke',H[r][c]?'#e0b868':'#55704a');hl[r][c].setAttribute('stroke-width',H[r][c]?7:3);}
    for(r=0;r<N;r++)for(c=0;c<=N;c++){vl[r][c].setAttribute('stroke',V[r][c]?'#e0b868':'#55704a');vl[r][c].setAttribute('stroke-width',V[r][c]?7:3);}
    for(r=0;r<N;r++)for(c=0;c<N;c++){if(hid[r+','+c])continue;var n=cnt(r,c);ct[r][c].setAttribute('fill',n===clue[r][c]?'#8fe08a':n>clue[r][c]?'#ff8a7a':'#ffe9b0');if(n===clue[r][c])okc++;}
    info.textContent='משבצות שתואמות: '+okc+' מתוך '+(N*N-Object.keys(hid).length);}
  function check(){var r,c;for(r=0;r<N;r++)for(c=0;c<N;c++)if(!hid[r+','+c]&&cnt(r,c)!==clue[r][c])return false;
    for(r=0;r<=N;r++)for(c=0;c<=N;c++){var dg=(c<N&&H[r][c]?1:0)+(c>0&&H[r][c-1]?1:0)+(r<N&&V[r][c]?1:0)+(r>0&&V[r-1][c]?1:0);if(dg!==0&&dg!==2)return false;}
    return single(H,V);}
  paint();
  g.solve=function(){for(var r=0;r<=N;r++)for(var c=0;c<N;c++)H[r][c]=sol.h[r][c];for(r=0;r<N;r++)for(c=0;c<=N;c++)V[r][c]=sol.v[r][c];paint();if(check())g.win('הגדר סגורה.');};
});

/* משחק 2. g_rose: "סכומי הוורדים" - קקורו קטן. ממלאים ספרות 1 עד 9 בלי חזרה בשורה ובעמודה, לפי הסכומים */
variant('g_rose','rose-sums',function(box,g){
  var N=3,sol=[],val=[],fixed=[],sel=-1,rs=[],cs=[];
  (function gen(){for(var at=0;at<500;at++){var ok=true,m=[];for(var r=0;r<N&&ok;r++){m[r]=[];for(var c=0;c<N;c++){var d,t=0;do{d=1+Math.floor(Math.random()*9);t++;}while(t<30&&(m[r].indexOf(d)>=0||m.some(function(row,i){return i<r&&row[c]===d;})));if(t>=30){ok=false;break;}m[r][c]=d;}}
    if(ok){sol=m;return;}}sol=[[1,2,3],[4,5,6],[7,8,9]];})();
  for(var r=0;r<N;r++){val[r]=[];fixed[r]=[];var s=0;for(var c=0;c<N;c++){val[r][c]=0;fixed[r][c]=false;s+=sol[r][c];}rs[r]=s;}
  for(var c=0;c<N;c++){var s2=0;for(var r2=0;r2<N;r2++)s2+=sol[r2][c];cs[c]=s2;}
  var f1=Math.floor(Math.random()*9);fixed[Math.floor(f1/N)][f1%N]=true;val[Math.floor(f1/N)][f1%N]=sol[Math.floor(f1/N)][f1%N];
  var f2=(f1+4)%9;fixed[Math.floor(f2/N)][f2%N]=true;val[Math.floor(f2/N)][f2%N]=sol[Math.floor(f2/N)][f2%N];
  head(box,'🌹 סכומי הוורדים','בערוגה יש תשעה שיחי ורדים, ולכל שיח מספר ענפים מ-1 עד 9. הסכום בסוף כל שורה והסכום מעל כל עמודה נתונים. אותו מספר אינו חוזר פעמיים באותה שורה או באותה עמודה. לוחצים על שיח ואז על ספרה.');
  var info=el('div','text-align:center;font-size:14px;color:#ffe9b0;min-height:20px;direction:rtl',null,box);
  var gr=el('div','display:grid;grid-template-columns:repeat(4,58px);gap:5px;justify-content:center;direction:ltr;margin:8px 0',null,box),cell=[],rsE=[],csE=[],i,j;
  var BX='width:58px;height:58px;';
  for(j=0;j<N;j++)csE[j]=el('div',BX+'display:flex;align-items:center;justify-content:center;font-size:18px;font-weight:bold;color:#ffe9b0;background:#4a2a3a;border-radius:10px',cs[j],gr);
  el('div',BX,null,gr);
  for(i=0;i<N;i++){for(j=0;j<N;j++)(function(i,j){var b=el('button',BT+BX+'font-size:26px;font-weight:bold;background:#7a2a4a',null,gr);b.onclick=function(){if(g.won||fixed[i][j])return;sel=i*N+j;C.sfx('chat');paint();};cell[i*N+j]=b;})(i,j);
    rsE[i]=el('div',BX+'display:flex;align-items:center;justify-content:center;font-size:18px;font-weight:bold;color:#ffe9b0;background:#4a2a3a;border-radius:10px',rs[i],gr);}
  var pad=el('div','display:flex;flex-wrap:wrap;gap:5px;justify-content:center;direction:ltr;max-width:320px;margin:6px auto',null,box);
  for(var d=1;d<=9;d++)(function(d){var b=el('button',BT+'width:52px;height:46px;font-size:20px;background:#5a3a22',d,pad);b.onclick=function(){put(d);};})(d);
  var cl=el('button',BT+'width:110px;height:46px;font-size:15px;background:#555','מחיקה',pad);cl.onclick=function(){put(0);};
  function put(d){if(g.won||sel<0)return;var r=Math.floor(sel/N),c=sel%N;val[r][c]=d;C.sfx('chat');paint();if(done())g.tm.push(setTimeout(function(){g.win('הוורדים מסודרים. אפילו הקוצים נראים מרוצים.');},400));}
  function done(){var r,c,x;for(r=0;r<N;r++){var sm=0,seen={};for(c=0;c<N;c++){x=val[r][c];if(!x||seen[x])return false;seen[x]=1;sm+=x;}if(sm!==rs[r])return false;}
    for(c=0;c<N;c++){var sm2=0,sn={};for(r=0;r<N;r++){x=val[r][c];if(sn[x])return false;sn[x]=1;sm2+=x;}if(sm2!==cs[c])return false;}return true;}
  function paint(){var r,c,n=0;for(r=0;r<N;r++)for(c=0;c<N;c++){var b=cell[r*N+c],x=val[r][c],dup=false;if(x){n++;for(var k=0;k<N;k++){if((k!==c&&val[r][k]===x)||(k!==r&&val[k][c]===x))dup=true;}}
      b.textContent=x?'🌹'+x:'';b.textContent=x?String(x):'';b.style.background=fixed[r][c]?'#3a3a3a':dup?'#a03a2a':'#7a2a4a';b.style.outline=sel===r*N+c?'3px solid #ffe9b0':'none';}
    info.textContent='שיחים שמולאו: '+n+' מתוך 9';}
  paint();
  g.solve=function(){for(var r=0;r<N;r++)for(var c=0;c<N;c++)val[r][c]=sol[r][c];paint();if(done())g.win('הוורדים מסודרים.');};
});

/* 3. g_stable: גורת ג'ירפה אוכלת עלים מעץ; בלחיצה מרכינה את הצוואר, לועסת ומעיפה עלים */
(function(){
  var X=42.2,Z=31.6,g=G(X,0,Z,PI*.85),k0=-9,sk=M(0xcf8f2a,.9),sp=M(0x7a4a22,.95),lf=M(0x4f8a3a,.9),tr=M(0x5a3d22,.95),dk=M(0x2a1a10,.6);
  g.scale.setScalar(.6);
  var tg=new T.Group();g.add(tg);
  Cy(tg,.06,2.4,tr,0,1.2,-2.0);El(tg,.9,.6,.9,lf,0,2.6,-2.0);El(tg,.6,.4,.6,lf,.4,3.1,-2.0);
  var bo=new T.Group();g.add(bo);El(bo,.36,.4,.7,sk,0,1.5,0);
  [[-.2,-.45],[.2,-.45],[-.2,.45],[.2,.45]].forEach(function(p){Cy(bo,.05,1.2,sk,p[0],.6,p[1]);Cy(bo,.06,.1,dk,p[0],.05,p[1]);});
  [[-.3,1.6,.1],[.3,1.5,-.2],[-.25,1.35,-.3],[.28,1.7,.3],[0,1.9,0],[-.2,1.75,.4]].forEach(function(p){El(bo,.1,.1,.03,sp,p[0],p[1],p[2]).rotation.y=p[0]>0?1.2:-1.2;});
  var nk=new T.Group();nk.position.set(0,1.8,-.55);bo.add(nk);var nn=Cy(nk,.14,1.5,sk,0,.65,-.3);nn.rotation.x=-.35;
  var hd=new T.Group();hd.position.set(0,1.4,-.5);nk.add(hd);El(hd,.11,.1,.2,sk,0,0,-.05);El(hd,.07,.06,.09,M(0xc89868,.9),0,-.03,-.22);
  El(hd,.02,.02,.02,dk,-.08,.04,-.12);El(hd,.02,.02,.02,dk,.08,.04,-.12);Cy(hd,.012,.12,sk,-.05,.14,0);Cy(hd,.012,.12,sk,.05,.14,0);El(hd,.02,.02,.02,dk,-.05,.21,0);El(hd,.02,.02,.02,dk,.05,.21,0);
  var lv=[];for(var i=0;i<4;i++)lv.push(El(tg,.07,.015,.045,lf,0,-5,-2));
  C.items.g11_giraffe=function(){k0=gt;C.sfx('chat');C.toast("🦒 גורת הג'ירפה מושיטה צוואר אל העץ ולועסת בשקט, עד שנופל עלה על האף. היא מעמידה פנים שזה מה שרצתה.");tone(330,.08,'triangle',.03);tone(260,.12,'triangle',.03,.5);tone(330,.08,'triangle',.03,1.0);};
  hit('g11_giraffe',X,1.2,Z,.9);
  anim(X,Z,function(t){var u=t-k0,q=u>=0&&u<3,k=0;if(q)k=u<.8?u/.8:u>2.4?1-(u-2.4)/.6:1;
    nk.rotation.x=-k*.75+Math.sin(t*.6)*.05*(1-k);hd.rotation.x=k*.2+(q?Math.sin(u*12)*.08*k:Math.sin(t*1.3)*.03);hd.position.x=0;bo.rotation.z=Math.sin(t*.5)*.01;
    lv.forEach(function(l,i){if(q&&u>1.2){var v=(u-1.2+i*.3)%1.2;l.position.set(Math.sin(i*2+v*3)*.4,2.5-v*1.6,-2.0+Math.cos(i*3)*.3);l.rotation.z=v*5;}else l.position.y=-5;});});
  F112('giraffe','g_stable');
})();

/* 4. g_rose: זמיר על ענף ורד גבוה; בלחיצה שר סדרת צלילים והמקור נפתח ונסגר, תווים עולים */
(function(){
  var X=13.9,Z=-6.4,g=G(X,0,Z,PI/2),k0=-9,wd=M(0x5a3d22,.95),br=M(0x8a6a4a,.9),bl=M(0xd8c8a8,.9),dk=M(0x2a2018,.8);
  Cy(g,.05,1.4,wd,0,.7,0);var by=Cy(g,.025,.5,wd,0,1.4,.2);by.rotation.x=PI/2;
  var bd=new T.Group();bd.position.set(0,1.5,.1);g.add(bd);bd.scale.setScalar(1.6);
  El(bd,.06,.055,.1,br,0,0,0);El(bd,.045,.045,.045,br,0,.04,-.08);El(bd,.04,.04,.07,bl,0,-.025,-.01);El(bd,.015,.012,.08,br,0,-.005,.12);
  var up=Cn(bd,.012,.035,dk,0,.04,-.14);up.rotation.x=-PI/2;var lo=Cn(bd,.012,.03,dk,0,.025,-.135);lo.rotation.x=-PI/2;
  El(bd,.008,.008,.008,dk,-.025,.055,-.1);El(bd,.008,.008,.008,dk,.025,.055,-.1);
  var nt=[];for(var i=0;i<3;i++)nt.push(El(g,.045,.045,.045,new T.MeshBasicMaterial({color:0xffe9a0,transparent:true,opacity:0}),0,-5,0));
  var ns=[523,659,784,1047,988,784];
  C.items.g11_nightingale=function(){k0=gt;C.sfx('chat');C.toast('🎶 הזמיר שר, קצת פחות מהר מהציפורים של השכנים ואחרי תחרות פנימית מתישה. כולם מוחאים כפיים לפני הסוף.');ns.forEach(function(f,i){tone(f,.22,'sine',.045,i*.2);});};
  hit('g11_nightingale',X,1.5,Z,.55);
  anim(X,Z,function(t){var u=t-k0,q=u>=0&&u<1.4;bd.rotation.x=q?Math.sin(u*14)*.1:Math.sin(t*.9)*.04;bd.position.y=1.5+(q?Math.abs(Math.sin(u*14))*.01:0);
    var o=q&&Math.sin(u*18)>0?.45:.0;up.rotation.x=-PI/2-o;nt.forEach(function(n,i){if(q){var v=(u*.9+i*.3)%1.2;n.position.set(-.2-v*.2,1.7+v*.5,-.1+Math.sin(v*5+i)*.1);n.material.opacity=1-v/1.2;}else{n.material.opacity=0;n.position.y=-5;}});});
  F112('nightingale','g_rose');
})();

/* 5. g_pond: בקבוק עם פתק צף על האגם; בלחיצה מתהפך, הפקק קופץ והפתק מבצבץ */
(function(){
  var X=41.0,Z=-2.9,g=G(X,0,Z,0),k0=-9,gl=new T.MeshStandardMaterial({color:0x9acfc0,roughness:.1,metalness:.1,transparent:true,opacity:.55}),ck=M(0xb8864a,.9),pp=new T.MeshBasicMaterial({color:0xfff2c8}),rb=M(0xb03030,.8);
  var bt=new T.Group();g.add(bt);bt.rotation.z=1.3;bt.scale.setScalar(1.8);
  Cy(bt,.07,.26,gl,0,0,0);Cy(bt,.03,.12,gl,0,.19,0);var cr=Cy(bt,.028,.05,ck,0,.27,0);
  var sc=Cy(bt,.025,.17,pp,0,-.02,0);Cy(bt,.027,.015,rb,0,-.02,0);
  C.items.g11_bottle=function(){k0=gt;C.sfx('chat');C.toast('🍾 הבקבוק מתהפך, הפקק קופץ והפתק מבצבץ. כתוב בו בכתב יד עגול: "אם מצאת את זה, אני עדיין על האגם. אל תדאג."');tone(300,.07,'sine',.05);tone(500,.12,'sine',.05,.1);};
  hit('g11_bottle',X,.25,Z,.5);
  anim(X,Z,function(t){var u=t-k0,q=u>=0&&u<2.2;bt.position.y=.1+Math.sin(t*1.6)*.025+(q&&u<.6?Math.sin(u/.6*PI)*.25:0);bt.rotation.z=1.3+Math.sin(t*1.2)*.12+(q?Math.sin(u*PI/2.2*2)*.7:0);bt.rotation.x=Math.sin(t*.9)*.08;g.rotation.y=t*.12;
    cr.position.y=q?.27+Math.min(u*.9,.25)*(u<1.2?1:Math.max(0,1-(u-1.2)*1.2)):.27;sc.position.y=q&&u>.4?-.02+Math.min((u-.4)*.2,.12):-.02;});
  F112('bottle','g_pond');
})();

/* 6. g_orchard: צעצוע פח מתפתל (ציפור) עם מפתח בגב; בלחיצה מתפתל והולך במעגל ומקשקש */
(function(){
  var X=29.4,Z=11.6,g=G(X,0,Z,0),k0=-9,tn=M(0xc8a030,.4,.6),rd=M(0xb83a2a,.5,.5),sv=M(0xb0b0b0,.35,.8),dk=M(0x222222,.6);
  Cy(g,.28,.45,M(0x6a4a2a,.95),0,.225,0);
  var tb=new T.Group();tb.position.set(0,.45,0);g.add(tb);var rb=new T.Group();tb.add(rb);rb.scale.setScalar(1.8);
  Bx(rb,.1,.1,.14,tn,0,.1,0);Bx(rb,.08,.08,.08,tn,0,.2,-.06);Cn(rb,.02,.05,rd,0,.2,-.13).rotation.x=-PI/2;
  El(rb,.008,.008,.008,dk,-.03,.22,-.1);El(rb,.008,.008,.008,dk,.03,.22,-.1);Bx(rb,.08,.05,.01,rd,0,.12,.07);
  var ky=new T.Group();ky.position.set(0,.12,.08);rb.add(ky);Cy(ky,.004,.05,sv,0,0,.025).rotation.x=PI/2;Bx(ky,.07,.02,.006,sv,0,0,.055);
  var lg=[-1,1].map(function(s){var l=new T.Group();l.position.set(s*.03,.05,0);rb.add(l);Cy(l,.006,.06,sv,0,-.03,0);Bx(l,.03,.01,.04,rd,0,-.06,.01);return l;});
  var lastTick=0;
  C.items.g11_windup=function(){k0=gt;C.sfx('chat');C.toast('🐤 קודם מסובבים את המפתח, אחר כך הציפור הקטנה הולכת במעגל וקוראת "טיק טיק". היא לא נוסעת לשום מקום, אבל היא מאוד נחושה.');for(var i=0;i<8;i++)tone(1800,.03,'square',.02,i*.12);};
  hit('g11_windup',X,.9,Z,.5);
  anim(X,Z,function(t){var u=t-k0,q=u>=0&&u<3.2;
    if(q){var wu=u<.8,a=u*1.6;ky.rotation.z=wu?u*12:u*3;if(!wu){tb.position.x=Math.sin(a)*.14;tb.position.z=Math.cos(a)*.14-.14;rb.rotation.y=a+PI/2;}
      lg[0].rotation.x=Math.sin(u*14)*.5;lg[1].rotation.x=-Math.sin(u*14)*.5;rb.rotation.z=Math.sin(u*14)*.06;
      if(!wu&&u-lastTick>.3){lastTick=u;tone(1500,.025,'square',.012);}}
    else{tb.position.set(0,.45,0);rb.rotation.set(0,0,0);lg[0].rotation.x=lg[1].rotation.x=0;ky.rotation.z=0;lastTick=0;}});
  F112('windup','g_orchard');
})();
}catch(e){console.warn('r112_garden',e);}
});
