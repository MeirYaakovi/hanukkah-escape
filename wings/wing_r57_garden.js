/* wing_r57_garden: ריצה 56 - הגן. 2 משחקי חדר (g_veg פקק הטרקטורים, g_court אוהלים ועצים; 50/50 מול הקיים, CASTLE.r57force כופה, CASTLE.r57games[id]) + 4 עצמים (אייל רועה, עגבניות מבשילות, מכסחת, ארגז חול עם טירה). */
addWing('r57_garden', function(C){
try{
var T=C.THREE,PI=Math.PI,inG=false,hits=[],gt=0;
var grp=new T.Group();grp.visible=false;C.scene.add(grp);grp.userData.r57=1;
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
function F57(key,room){C.feat=C.feat||{};C.feat['garden_r57_'+key]=room;C.feats=C.feats||[];C.feats.push('r57:garden-'+key);}
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}last=g;
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r57force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  nf.roomId=id;nf.isR24=true;nf.isR57=true;C.r57games=C.r57games||{};C.r57games[id]=nf;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=nf;F57('game_'+key,id);
}


/* משחק 1. g_veg: "פקק הטרקטורים" - Rush Hour 6x6: מוציאים את הטרקטור האדום דרך היציאה מימין */
variant('g_veg','cart-jam',function(box,g){
  var N=6,cars,sel=-1,moves=0,COL=['#c0392b','#2e86c1','#27ae60','#d4ac0d','#8e44ad','#d35400','#16a085','#7f8c8d','#c2185b','#5d6d7e'];
  function occ(st,lst){var o=[];for(var i=0;i<N*N;i++)o.push(-1);lst.forEach(function(c,k){for(var j=0;j<c.len;j++){var r=c.h?c.r:st[k]+j,cc=c.h?st[k]+j:c.c;o[r*N+cc]=k;}});return o;}
  function bfs(lst,st0,wantState){var seen={},key=st0.join(','),q=[[st0,0]],h=0;seen[key]=1;
    while(h<q.length&&q.length<60000){var cur=q[h++],st=cur[0];if(st[0]===4)return wantState?st:cur[1];var o=occ(st,lst);
      for(var k=0;k<lst.length;k++){var c=lst[k];for(var d=-1;d<=1;d+=2){var p=st[k]+d;if(p<0||p+c.len>N)continue;var tr=c.h?c.r*N+(d>0?st[k]+c.len:p):(d>0?st[k]+c.len:p)*N+c.c;if(o[tr]>=0)continue;var ns=st.slice();ns[k]=p;var kk=ns.join(',');if(seen[kk])continue;seen[kk]=1;q.push([ns,cur[1]+1]);}}}
    return -1;}
  function gen(){var best=null,bd=-1;
    for(var at=0;at<40;at++){var lst=[{h:1,r:2,c:0,len:2}],st=[Math.floor(Math.random()*3)],o=occ(st,lst),n=6+Math.floor(Math.random()*4);
      for(var t=0;t<80&&lst.length<n+1;t++){var h=Math.random()<.5,len=Math.random()<.35?3:2,r=Math.floor(Math.random()*(h?N:N-len+1)),c=Math.floor(Math.random()*(h?N-len+1:N));
        if(h&&r===2)continue;var ok=true;for(var j=0;j<len;j++){if(o[(h?r:r+j)*N+(h?c+j:c)]>=0)ok=false;}if(!ok)continue;
        lst.push({h:h,r:r,c:c,len:len});st.push(h?c:r);o=occ(st,lst);}
      var d=bfs(lst,st,false);if(d>bd){bd=d;best={lst:lst,st:st};}if(d>=8)break;}
    return best;}
  var pz=gen();cars=pz.lst;var pos=pz.st;
  head(box,'🚜 פקק הטרקטורים','הטרקטור האדום צריך לצאת מהגינה דרך היציאה בצד ימין של השורה השלישית. לחצו על טרקטור כדי לבחור אותו, ואז על משבצת ריקה לאורך הכיוון שלו. הטרקטורים לא עוברים זה דרך זה.');
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:22px;direction:rtl',null,box);
  var wrap=el('div','display:flex;justify-content:center;align-items:center;gap:4px;direction:ltr;margin:8px 0',null,box);
  var gr=el('div','display:grid;grid-template-columns:repeat('+N+',36px);gap:2px;background:#3a2a18;padding:3px;border-radius:8px',null,wrap),cs=[];
  var ex=el('div','font-size:22px;color:#ffe9b0;margin-top:100px',null,wrap);ex.textContent='🚪';
  for(var i=0;i<N*N;i++)(function(i){var b=el('button',BT+'width:36px;height:36px;min-width:0;min-height:0;font-size:17px;background:#7a6a4a;border-radius:6px',null,gr);b.onclick=function(){tap(i);};cs.push(b);})(i);
  function paint(){var o=occ(pos,cars);for(var i=0;i<N*N;i++){var k=o[i],b=cs[i];b.textContent='';b.style.background=k<0?'#7a6a4a':COL[k%COL.length];b.style.outline=(k>=0&&k===sel)?'3px solid #fff':'none';if(k===0&&i%N===pos[0])b.textContent='🚜';}
    st.textContent='מהלכים: '+moves;}
  function tap(i){if(g.won)return;var o=occ(pos,cars),k=o[i];
    if(k>=0){sel=(sel===k?-1:k);C.sfx('chat');paint();return;}
    if(sel<0)return;var c=cars[sel],r=Math.floor(i/N),cc=i%N;if(c.h?r!==c.r:cc!==c.c)return;
    var tgt=c.h?cc:r,p=pos[sel],d=tgt>p?1:-1,moved=0;
    while(true){var np=p+d,fr=d>0?np+c.len-1:np;if(np<0||np+c.len>N)break;if((d>0&&np+c.len-1>tgt)||(d<0&&np<tgt))break;var cell=c.h?c.r*N+fr:fr*N+c.c;if(o[cell]>=0)break;p=np;moved++;}
    if(!moved){C.sfx('bad');return;}
    for(var j=0;j<c.len;j++)o[c.h?c.r*N+pos[sel]+j:(pos[sel]+j)*N+c.c]=-1;
    pos[sel]=p;moves++;C.sfx('good');paint();
    if(pos[0]===4)g.tm.push(setTimeout(function(){g.win('הטרקטור האדום יצא בשלום אחרי '+moves+' מהלכים. הגזרים מוחאים כף מהערוגה.');},350));}
  paint();
  g.solve=function(){var s=bfs(cars,pos,true);if(s&&s!==-1){pos=s;paint();g.win('הפקק נפתר.');}};
});

/* משחק 2. g_court: "אוהלים ועצים" - 5x5: ליד כל עץ אוהל אחד, אוהלים לא נוגעים זה בזה, והמספרים בצדדים סופרים אוהלים בשורה/בעמודה */
variant('g_court','tents-trees',function(box,g){
  var N=5,tree,tent,rowC,colC,mark;
  function nb8(r,c,f){for(var a=-1;a<=1;a++)for(var b=-1;b<=1;b++)if((a||b)&&r+a>=0&&r+a<N&&c+b>=0&&c+b<N)f(r+a,c+b);}
  function layout(){for(;;){tree=[];tent=[];for(var i=0;i<N;i++){tree.push([0,0,0,0,0]);tent.push([0,0,0,0,0]);}
    var tn=[],ok=true;
    for(var t=0;t<200&&tn.length<5;t++){var r=Math.floor(Math.random()*N),c=Math.floor(Math.random()*N);if(tent[r][c])continue;var bad=false;nb8(r,c,function(a,b){if(tent[a][b])bad=true;});if(bad)continue;tent[r][c]=1;tn.push([r,c]);}
    if(tn.length<5)continue;
    for(var k=0;k<5&&ok;k++){var ds=[[0,1],[0,-1],[1,0],[-1,0]].sort(function(){return Math.random()-.5;}),done=false;
      for(var j=0;j<4&&!done;j++){var r=tn[k][0]+ds[j][0],c=tn[k][1]+ds[j][1];if(r<0||c<0||r>=N||c>=N||tent[r][c]||tree[r][c])continue;tree[r][c]=1;done=true;}
      if(!done)ok=false;}
    if(!ok)continue;rowC=[0,0,0,0,0];colC=[0,0,0,0,0];tn.forEach(function(p){rowC[p[0]]++;colC[p[1]]++;});
    mark=[];for(var i=0;i<N;i++)mark.push([0,0,0,0,0]);return;}}
  layout();var sol=tent.map(function(r){return r.slice();});
  for(var i=0;i<N;i++)for(var j=0;j<N;j++)tent[i][j]=0;
  head(box,'⛺ אוהלים ועצים','ליד כל עץ יש להציב בדיוק אוהל אחד, צמוד אליו מימין, משמאל, מלמעלה או מלמטה, וכל אוהל שייך לעץ אחר. אוהלים לא נוגעים זה בזה, גם לא באלכסון. המספרים בצדדים אומרים כמה אוהלים יש בשורה ובעמודה. לחיצה מציבה אוהל.');
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:22px;direction:rtl',null,box);
  var gr=el('div','display:grid;grid-template-columns:repeat('+(N+1)+',46px);gap:3px;justify-content:center;align-items:center;direction:ltr;margin:8px 0',null,box),cs=[];
  for(var r=0;r<N;r++){cs.push([]);for(var c=0;c<N;c++)(function(r,c){var b=el('button',BT+'width:46px;height:46px;font-size:24px;background:'+(tree[r][c]?'#2f6a34':'#6a9a4a'),null,gr);b.onclick=function(){tap(r,c);};cs[r].push(b);})(r,c);
    el('div','text-align:center;font-size:20px;font-weight:bold;color:#ffe9b0',String(rowC[r]),gr);}
  for(var c=0;c<N;c++)el('div','text-align:center;font-size:20px;font-weight:bold;color:#ffe9b0',String(colC[c]),gr);
  function match(){var ts=[];for(var r=0;r<N;r++)for(var c=0;c<N;c++)if(tent[r][c])ts.push([r,c]);var used={};
    function go(k){if(k>=ts.length)return true;var ds=[[0,1],[0,-1],[1,0],[-1,0]];for(var d=0;d<4;d++){var r=ts[k][0]+ds[d][0],c=ts[k][1]+ds[d][1];if(r<0||c<0||r>=N||c>=N||!tree[r][c]||used[r*N+c])continue;used[r*N+c]=1;if(go(k+1))return true;used[r*N+c]=0;}return false;}
    return go(0);}
  function ok(){var n=0;for(var r=0;r<N;r++){var a=0;for(var c=0;c<N;c++)if(tent[r][c]){a++;n++;}if(a!==rowC[r])return false;}
    for(var c=0;c<N;c++){var a=0;for(var r=0;r<N;r++)tent[r][c]&&a++;if(a!==colC[c])return false;}
    var bad=false;for(var r=0;r<N;r++)for(var c=0;c<N;c++)if(tent[r][c])nb8(r,c,function(a,b){if(tent[a][b])bad=true;});
    return !bad&&n===5&&match();}
  function paint(){for(var r=0;r<N;r++)for(var c=0;c<N;c++)cs[r][c].textContent=tree[r][c]?'🌳':(tent[r][c]?'⛺':'');}
  function tap(r,c){if(g.won||tree[r][c])return;tent[r][c]=tent[r][c]?0:1;paint();C.sfx('chat');
    if(ok())g.tm.push(setTimeout(function(){g.win('כל עץ קיבל אוהל, ואף שני אוהלים לא מציצים זה לזה. המחנה פתוח.');},400));}
  paint();
  g.solve=function(){for(var r=0;r<N;r++)for(var c=0;c<N;c++)tent[r][c]=sol[r][c];paint();if(ok())g.win('המחנה מוכן.');};
});

/* 3. g_rose: אייל צעיר רועה בקצה הערוגות, ראשו יורד ועולה, אוזן מפרכסת; בלחיצה מרים ראש ונוחר */
(function(){
  var X=14.1,Z=-7.3,g=G(X,0,Z,-PI/2),br=M(0x9a6a3a,.9),lt=M(0xe8d4b0,.9),dk=M(0x2a1a10,.8),wh=M(0xf4ecdc,.8),k0=0;
  El(g,.4,.2,.17,br,0,.62,0);El(g,.2,.1,.15,lt,-.2,.55,0);
  [[-.25,-.1],[-.25,.1],[.25,-.1],[.25,.1]].forEach(function(p){Cy(g,.03,.5,br,p[0],.27,p[1]);Cy(g,.032,.04,dk,p[0],.02,p[1]);});
  var tl=El(g,.06,.04,.04,wh,-.42,.7,0);
  var nk=new T.Group();nk.position.set(.3,.7,0);g.add(nk);
  var neck=Cy(nk,.05,.35,br,.05,.15,0);neck.rotation.z=-.4;
  var hd=new T.Group();hd.position.set(.14,.3,0);nk.add(hd);
  El(hd,.11,.07,.065,br,.05,0,0);El(hd,.04,.04,.05,dk,.15,-.01,0);
  var e1=El(hd,.03,.07,.015,lt,-.02,.08,.06),e2=El(hd,.03,.07,.015,lt,-.02,.08,-.06);e1.rotation.x=-.6;e2.rotation.x=.6;
  El(hd,.012,.012,.012,dk,.09,.03,.05);El(hd,.012,.012,.012,dk,.09,.03,-.05);
  C.items.g57_deer=function(){k0=gt+3;C.sfx('chat');C.toast('🦌 האייל מרים ראש מהעשב, מביט בכם בשלווה ונוחר נחירה קטנה. אחר כך חוזר ללעוס, כאילו שום דבר לא קרה.');tone(180,.12,'triangle',.03);tone(150,.15,'triangle',.025,.14);};
  hit('g57_deer',X,.7,Z,.6);
  anim(function(t){var q=Math.max(0,(k0-t)/3),gz=(Math.sin(t*.5)*.5+.5)*(1-Math.min(1,q*2));nk.rotation.z=-.1-gz*.9-(q>0?-.3:0);hd.rotation.z=gz*.3;e1.rotation.z=Math.sin(t*.9)>.96?.5:0;tl.rotation.z=Math.sin(t*6)*(.15+q*.4);});
  F57('deer','g_rose');
})();

/* 4. g_green: גפן עגבניות על יתדות; בלחיצה העגבניות מאדימות בהדרגה וחוזרות לירוק */
(function(){
  var X=14.6,Z=26.2,g=G(X,0,Z,PI/2),wd=M(0x7a5a30,.9),lf=M(0x3a8a3a,.8),k0=0,tm=[];
  [[-.25],[.25]].forEach(function(p){Cy(g,.02,1.3,wd,p[0],.65,0);});
  Bx(g,.6,.025,.02,wd,0,1.0,0);Bx(g,.6,.025,.02,wd,0,.6,0);
  for(var i=0;i<6;i++){var l=El(g,.1,.03,.06,lf,(i%2?.15:-.15),.3+i*.17,(i%3-1)*.04);l.rotation.z=(i%2?.4:-.4);}
  var pts=[[-.2,.9],[.18,.75],[-.15,.55],[.2,.4],[0,.28]];
  pts.forEach(function(p,i){var m=new T.MeshStandardMaterial({color:0x5aa040,roughness:.4});var o=El(g,.07,.07,.07,m,p[0],p[1],.07);tm.push({m:m,o:o,ph:i*.8});Cy(g,.006,.05,lf,p[0],p[1]+.08,.07);});
  var gC=new T.Color(0x5aa040),rC=new T.Color(0xd62a1c);
  C.items.g57_tomatoes=function(){k0=gt+5;C.sfx('chat');C.toast('🍅 העגבניות מאדימות לעיניים שלכם, אחת אחרי השנייה, ואז מתביישות וחוזרות להיות ירוקות. הגנן אומר שזה תפקידן.');tone(500,.06,'sine',.03);tone(650,.06,'sine',.03,.08);tone(800,.08,'sine',.03,.16);};
  hit('g57_tomatoes',X,.7,Z,.65);
  anim(function(t){var q=Math.max(0,(k0-t)/5);tm.forEach(function(o,i){var u=q>0?Math.max(0,Math.min(1,Math.sin(Math.min(1,(1-q)*1.0+0)*PI)*1.6-i*.12)):0;o.m.color.copy(gC).lerp(rC,u);o.o.scale.setScalar(.07*(1+u*.12));});g.rotation.z=Math.sin(t*1.3)*.01;});
  F57('tomatoes','g_green');
})();

/* 5. g_veg: מכסחת דשא ידנית; בלחיצה הלהבים מסתובבים והיא רועדת ופולטת גזם */
(function(){
  var X=19.1,Z=3.8,g=G(X,0,Z,-.4),rd=M(0xc03a2a,.5,.2),mt=M(0x9a9aa2,.4,.8),bk=M(0x1a1a1a,.8),k0=0;
  Bx(g,.5,.12,.38,rd,0,.22,0);Bx(g,.46,.05,.34,rd,-.02,.3,0);
  [[.18,.19],[.18,-.19],[-.18,.19],[-.18,-.19]].forEach(function(p){var w=Cy(g,.07,.04,bk,p[0],.09,p[1]);w.rotation.x=PI/2;});
  var h1=Cy(g,.012,.85,mt,-.35,.62,.14);h1.rotation.z=.9;var h2=Cy(g,.012,.85,mt,-.35,.62,-.14);h2.rotation.z=.9;
  Cy(g,.012,.4,bk,-.62,.98,0).rotation.x=PI/2;
  var bl=new T.Group();bl.position.set(.05,.15,0);g.add(bl);Bx(bl,.34,.012,.04,mt,0,0,0);Bx(bl,.04,.012,.34,mt,0,0,0);
  var gm=M(0x4aa040,.9),cl=[];for(var i=0;i<5;i++)cl.push(Bx(g,.03,.01,.015,gm,.3,.15,0));
  C.items.g57_mower=function(){k0=gt+3;C.sfx('chat');C.toast('🚜 המכסחת מרעישה רגע, זורקת קצת עשב ואז נעצרת. האחראי על הדשא אומר שעכשיו הוא באורך מושלם, כמו אתמול.');tone(110,.5,'sawtooth',.03);tone(115,.5,'sawtooth',.025,.2);};
  hit('g57_mower',X,.4,Z,.55);
  anim(function(t){var q=Math.max(0,(k0-t)/3);bl.rotation.y=t*(q>0?30:0);g.position.y=q>0?Math.abs(Math.sin(t*50))*.006:0;cl.forEach(function(c,i){var u=q>0?((t*1.5+i/5)%1):1;c.position.set(.28+u*.2,.15+Math.sin(u*PI)*.2,(i-2)*.07);c.visible=q>0;c.rotation.z=u*6;});});
  F57('mower','g_court');
})();

/* 6. g_court: ארגז חול עם טירה ודגלון; בלחיצה הטירה רועדת, קורסת ונבנית מחדש */
(function(){
  var X=17.7,Z=13.4,g=G(X,0,Z,0),wd=M(0x7a5230,.9),sd=M(0xe0c488,1),sd2=M(0xcfb072,1),k0=0;
  Bx(g,1.2,.1,.05,wd,0,.05,.55);Bx(g,1.2,.1,.05,wd,0,.05,-.55);Bx(g,.05,.1,1.1,wd,.575,.05,0);Bx(g,.05,.1,1.1,wd,-.575,.05,0);
  Bx(g,1.1,.07,1.05,sd,0,.035,0);
  var cs=new T.Group();cs.position.set(0,.07,0);g.add(cs);
  Cy(cs,.2,.14,sd2,0,.07,0);[[-.14,-.1],[.14,-.1],[-.14,.1],[.14,.1]].forEach(function(p){Cy(cs,.06,.2,sd2,p[0],.1,p[1]);Cn(cs,.075,.08,sd2,p[0],.24,p[1]);});
  Cy(cs,.02,.1,wd,0,.2,0);var fg=Bx(cs,.1,.05,.005,M(0x3a6ac8,.7),.05,.26,0);
  var bk=new T.Group();bk.position.set(.38,.07,.3);g.add(bk);Cy(bk,.07,.1,M(0xd8402a,.6),0,.05,0);var sp=Cy(bk,.012,.2,wd,.06,.12,0);sp.rotation.z=-.5;
  C.items.g57_sandcastle=function(){k0=gt+3;C.sfx('chat');C.toast('🏰 הטירה רועדת, מתמוטטת בנפנוף קטן ואז קמה שוב, גבוהה יותר. הדלי מבטיח שהיא לא נפלה, היא רק התיישבה.');tone(300,.06,'triangle',.03);tone(220,.1,'triangle',.03,.1);tone(150,.18,'triangle',.03,.22);};
  hit('g57_sandcastle',X,.3,Z,.65);
  anim(function(t){var q=Math.max(0,(k0-t)/3),u=1-q,s=1;if(q>0){if(u<.25)s=1+Math.sin(u*80)*.03;else if(u<.45)s=Math.max(.15,1-(u-.25)/.2*.85);else s=.15+Math.min(1,(u-.45)/.45)*.85;}
    cs.scale.set(1,s,1);fg.rotation.y=Math.sin(t*3)*.4;});
  F57('sandcastle','g_court');
})();
}catch(e){console.warn('r57_garden',e);}
});
