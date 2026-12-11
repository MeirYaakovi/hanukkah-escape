/* wing_r63_attic: ריצה 63. 2 משחקים (דילוגי הנרות attic_roof, ערימות המגילות attic_genizah) + 4 עצמים (צלחת מעופפת בגניזה, גלגל מים במחסן, קוביות אותיות באולם, ביצה בוקעת בלול). 50/50 מול הקיים, CASTLE.r63force כופה, CASTLE.r63games[id]. */
addWing('r63_attic', function(C){
try{
var T=C.THREE,FY=7.2,PI=Math.PI;
C.feat=C.feat||[];
function reg(k,room){C.feat['attic_r63_'+k]=room;}
var G=new T.Group();G.position.set(0,FY,0);C.scene.add(G);G.visible=false;G.userData.r63=1;
var HITS=[],ANI=[];
function hit(item,x,y,z,r){var h;C.atY(FY,function(){h=C.mkHit(item,x,y,z,r);});h.visible=false;HITS.push(h);return h;}
var MC={};function M(c,r,m){var k=c+'_'+r+'_'+(m||0);return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:c,roughness:r==null?.85:r,metalness:m||0}));}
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
function feat(k,room){reg(k,room);C.feats=C.feats||[];C.feats.push('r63:attic-'+k);}
function game(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var f=function(box,done){if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}
    var g=last={dead:false,won:false,tm:[]};
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r63force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  f.roomId=id;f.isR24=true;f.isR63=true;f.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=f;(C.r63games=C.r63games||{})[id]=f;C.feats=C.feats||[];C.feats.push('r63:attic:'+key);reg(key,id);
}



/* משחק 1. הגג: "דילוגי הנרות" - סוליטר משולש של 15 נרות; מדלגים נר מעל נר סמוך לחור ריק (הנר שדולגו נכבה) עד שנשאר נר אחד */
game('attic_roof','game_candle-hop',function(box,g){
  var R=5,idx=[],pos=[],r,c,n=0,i;
  for(r=0;r<R;r++){idx[r]=[];for(c=0;c<=r;c++){idx[r][c]=n;pos[n]=[r,c];n++;}}
  var D=[[0,1],[0,-1],[1,0],[-1,0],[1,1],[-1,-1]];
  function ok(r,c){return r>=0&&r<R&&c>=0&&c<=r;}
  function moves(s){var o=[],p,d,a,b,c2,m;for(p=0;p<15;p++){if(!s[p])continue;for(d=0;d<6;d++){a=pos[p][0]+D[d][0]*2;b=pos[p][1]+D[d][1]*2;if(!ok(a,b))continue;m=idx[pos[p][0]+D[d][0]][pos[p][1]+D[d][1]];if(s[m]&&!s[idx[a][b]])o.push([p,m,idx[a][b]]);}}return o;}
  function key(s){var k=0;for(var q=0;q<15;q++)if(s[q])k|=1<<q;return k;}
  function cnt(s){var k=0;for(var q=0;q<15;q++)if(s[q])k++;return k;}
  function dfs(s,seen,path){if(cnt(s)===1)return true;var k=key(s);if(seen[k])return false;seen[k]=1;var mv=moves(s),j,t;
    for(j=0;j<mv.length;j++){t=s.slice();t[mv[j][0]]=0;t[mv[j][1]]=0;t[mv[j][2]]=1;path.push(mv[j]);if(dfs(t,seen,path))return true;path.pop();}return false;}
  var cands=[0,1,2,3,4,5,7,10,14].sort(function(){return Math.random()-.5;}),s0,sol=null;
  for(i=0;i<cands.length&&!sol;i++){s0=[];for(r=0;r<15;r++)s0.push(1);s0[cands[i]]=0;var pa=[];if(dfs(s0.slice(),{},pa))sol=pa;}
  if(!sol){s0=[];for(r=0;r<15;r++)s0.push(1);s0[0]=0;sol=[];dfs(s0.slice(),{},sol);}
  var s=s0.slice(),sel=-1,mv=0;
  head(box,'🕯️ דילוגי הנרות','חמש עשרה נרות עומדים במשולש וחור אחד ריק. לחצו על נר ואז על חור ריק שנמצא שני צעדים ממנו בקו ישר, מעל נר סמוך. הנר שדילגתם מעליו נכבה ויוצא. נצחו כשנשאר נר אחד בלבד.');
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:22px;direction:rtl',null,box);
  var tri=el('div','direction:ltr;margin:8px auto;display:flex;flex-direction:column;align-items:center;gap:6px',null,box),bs=[];
  for(r=0;r<R;r++){var rw=el('div','display:flex;gap:8px;justify-content:center',null,tri);for(c=0;c<=r;c++)(function(p){var b=el('button',BT+'width:52px;height:52px;font-size:26px',null,rw);b.onclick=function(){tap(p);};bs.push(b);})(idx[r][c]);}
  var rs=el('button',BT+'display:block;margin:6px auto;min-width:150px;height:48px;background:#5a3a1e;font-size:16px','להתחיל מחדש',box);
  function paint(){for(var k=0;k<15;k++){var b=bs[k];b.textContent=s[k]?'🕯️':'';b.style.background=s[k]?(k===sel?'#8a6a22':'#4a3418'):'rgba(0,0,0,.25)';b.style.borderColor=k===sel?'#ffe27a':(s[k]?'rgba(255,233,176,.5)':'rgba(255,255,255,.1)');b.setAttribute('aria-label',s[k]?'נר':'חור ריק');}}
  function tap(p){if(g.won)return;
    if(s[p]){sel=(sel===p)?-1:p;C.sfx('pick');paint();return;}
    if(sel<0)return;var l=moves(s).filter(function(m){return m[0]===sel&&m[2]===p;})[0];
    if(!l){st.textContent='אי אפשר לדלג לשם. צריך נר סמוך באמצע ובקו ישר.';C.sfx('bad');return;}
    s[l[0]]=0;s[l[1]]=0;s[l[2]]=1;sel=-1;mv++;C.sfx('pick');paint();
    var left=cnt(s);
    if(left===1){g.win('נר אחד נשאר דולק על הגג, וכל השאר כבו בנימוס. הרוח נשבה והוא לא כבה.');return;}
    if(!moves(s).length){st.textContent='נתקעתם עם '+left+' נרות. לחצו "להתחיל מחדש".';C.sfx('bad');}else st.textContent='נרות שנותרו: '+left;}
  rs.onclick=function(){if(g.won)return;s=s0.slice();sel=-1;mv=0;st.textContent='הלוח התחיל מחדש.';paint();};
  g.solve=function(){g.win('הנרות כבו בסדר מושלם.');};
  paint();
});

/* משחק 2. הגניזה: "ערימות המגילות" - ארבע ערימות בגבהים 1-4 בכל שורה ועמודה פעם אחת; המספרים בשוליים אומרים כמה ערימות נראות מאותו צד */
game('attic_genizah','game_scroll-stacks',function(box,g){
  var N=4,i,j,k;
  function shuf(a){a=a.slice();for(var x=a.length-1;x>0;x--){var y=Math.floor(Math.random()*(x+1)),t=a[x];a[x]=a[y];a[y]=t;}return a;}
  var base=shuf([1,2,3,4]),rp=shuf([0,1,2,3]),sol=[];
  for(i=0;i<N;i++){sol[i]=[];for(j=0;j<N;j++)sol[i][j]=base[(rp[i]+j)%N];}
  var cp=shuf([0,1,2,3]);var s2=[];for(i=0;i<N;i++){s2[i]=[];for(j=0;j<N;j++)s2[i][j]=sol[i][cp[j]];}sol=s2;
  function vis(a){var m=0,c=0;for(var q=0;q<a.length;q++)if(a[q]>m){m=a[q];c++;}return c;}
  function line(t,n){var a=[],q;for(q=0;q<N;q++)a.push(t==='r'?cur[n][q]:cur[q][n]);return a;}
  var cur=[];for(i=0;i<N;i++){cur[i]=[];for(j=0;j<N;j++)cur[i][j]=sol[i][j];}
  var cl={top:[],bot:[],lef:[],rig:[]};
  for(j=0;j<N;j++){cl.top[j]=vis(line('c',j));cl.bot[j]=vis(line('c',j).reverse());}
  for(i=0;i<N;i++){cl.lef[i]=vis(line('r',i));cl.rig[i]=vis(line('r',i).reverse());}
  var secret=sol;cur=[];for(i=0;i<N;i++){cur[i]=[0,0,0,0];}
  /* שתי תאים נחשפים מראש כדי להקל */
  var pre=shuf([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15]).slice(0,3),fixed={};pre.forEach(function(p){var a=Math.floor(p/4),b=p%4;cur[a][b]=secret[a][b];fixed[p]=1;});
  head(box,'📜 ערימות המגילות','בכל תא ערימה של 1 עד 4 מגילות. בכל שורה ובכל עמודה כל גובה מופיע פעם אחת בדיוק. המספר בשוליים אומר כמה ערימות רואים מאותו צד, כי ערימה גבוהה מסתירה את הנמוכות שמאחוריה. לחצו על תא כדי להחליף גובה.');
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:22px;direction:rtl',null,box);
  var gr=el('div','display:grid;grid-template-columns:repeat(6,42px);gap:3px;justify-content:center;direction:ltr;margin:8px 0',null,box),cs=[];
  function lab(t){var d=el('div','width:42px;height:42px;display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:bold;color:#ffe9b0',t==null?'':String(t),gr);return d;}
  for(i=-1;i<=N;i++)for(j=-1;j<=N;j++){
    if(i===-1||i===N){if(j>=0&&j<N)lab(i===-1?cl.top[j]:cl.bot[j]);else lab(null);}
    else if(j===-1)lab(cl.lef[i]);else if(j===N)lab(cl.rig[i]);
    else(function(a,b){var x=el('button',BT+'width:42px;height:42px;font-size:20px;font-weight:bold;background:#4a3418',null,gr);x.onclick=function(){if(g.won||fixed[a*4+b])return;cur[a][b]=(cur[a][b]+1)%5;C.sfx('pick');paint();};cs.push(x);})(i,j);
  }
  var ck=el('button',BT+'display:block;margin:6px auto;min-width:140px;height:52px;background:#7a5a1e;font-size:17px','בדיקה',box);
  function paint(){for(var a=0;a<N;a++)for(var b=0;b<N;b++){var x=cs[a*4+b];x.textContent=cur[a][b]?String(cur[a][b]):'';x.style.background=fixed[a*4+b]?'#6a4a22':'#4a3418';x.style.borderColor=fixed[a*4+b]?'#ffe9b0':'rgba(255,233,176,.35)';}}
  function good(){var a,b,q;for(a=0;a<N;a++)for(b=0;b<N;b++)if(!cur[a][b])return 'יש עדיין תאים ריקים.';
    for(a=0;a<N;a++){var rr={},cc={};for(b=0;b<N;b++){if(rr[cur[a][b]]||cc[cur[b][a]])return 'גובה חוזר באותה שורה או עמודה.';rr[cur[a][b]]=1;cc[cur[b][a]]=1;}}
    for(a=0;a<N;a++){if(vis(line('c',a))!==cl.top[a]||vis(line('c',a).reverse())!==cl.bot[a]||vis(line('r',a))!==cl.lef[a]||vis(line('r',a).reverse())!==cl.rig[a])return 'המספרים בשוליים לא מסתדרים עם הערימות.';}
    return '';}
  ck.onclick=function(){if(g.won)return;var w=good();C.sfx('pick');if(w){st.textContent=w;C.sfx('bad');}else g.win('כל הערימות עומדות ישר והמספרים בשוליים מסכימים. הגניזה שוב מסודרת, ובכל זאת אסור לגעת.');};
  g.solve=function(){for(var a=0;a<N;a++)for(var b=0;b<N;b++)cur[a][b]=secret[a][b];paint();ck.onclick();};
  paint();
});

/* 1. הגניזה: צלחת מעופפת צעצוע תלויה מהתקרה, אורות רצים; לחיצה מדליקה אלומה וצליל */
(function(){
  var g=grp(6.3,0,-40.6,0);
  var GM=M(0x9aa0a8,.3,.8),dm=new T.MeshStandardMaterial({color:0x7fe0ff,roughness:.1,transparent:true,opacity:.55});
  var ln=mesh(g,new T.CylinderGeometry(.004,.004,1,4),M(0x222222,.6),0,2.7,0);
  var u=new T.Group();g.add(u);
  var disc=mesh(u,new T.SphereGeometry(.28,16,8),GM,0,0,0);disc.scale.set(1,.2,1);
  mesh(u,new T.SphereGeometry(.12,12,8),dm,0,.05,0).scale.set(1,.8,1);
  var lm=[new T.MeshBasicMaterial({color:0xff4444}),new T.MeshBasicMaterial({color:0x44ff66}),new T.MeshBasicMaterial({color:0xffdd33})],ls=[],i;
  var lg=new T.SphereGeometry(.02,6,4);
  for(i=0;i<8;i++){var a=i/8*PI*2;ls.push(mesh(u,lg,lm[i%3],Math.cos(a)*.25,-.005,Math.sin(a)*.25));}
  var bm=new T.MeshBasicMaterial({color:0xfff2a0,transparent:true,opacity:.22,depthWrite:false,side:T.DoubleSide});
  var beam=mesh(u,new T.ConeGeometry(.3,1.5,14,1,true),bm,0,-.8,0);beam.visible=false;
  var k0=0;
  C.items.a63_ufo=function(){k0=now()+3000;C.sfx('chat');C.toast('🛸 הצלחת מדליקה אלומה ושואבת פירור אבק. בצד התחתון כתוב "לא להאכיל חייזרים אחרי חצות".');for(var j=0;j<8;j++)tone(300+j*90,.18,'sine',.02,j*.07);};
  hit('a63_ufo',6.3,2.3,-40.6,.45);
  ANI.push(function(t){var q=k0>now();u.position.set(0,2.2+Math.sin(t*1.2)*.04+(q?Math.sin(t*14)*.01:0),0);u.rotation.y=t*(q?3:.5);u.rotation.z=Math.sin(t*.9)*.05;
    ln.scale.y=1;ln.position.y=2.2+.5+u.position.y-2.2;beam.visible=q;bm.opacity=q?.2+Math.sin(t*20)*.05:0;
    lm[0].color.setHSL((t*.8)%1,1,.55);lm[1].color.setHSL((t*.8+.33)%1,1,.55);lm[2].color.setHSL((t*.8+.66)%1,1,.55);});
  feat('ufo','attic_genizah');
})();

/* 2. המחסן: גלגל מים קטן בגיגית, זרם דק; לחיצה מאיצה אותו בהתזה וצליל */
(function(){
  var g=grp(-7.0,0,-38.8,0);
  var wd=M(0x6a4a2a,.9);
  mesh(g,new T.BoxGeometry(.7,.3,.4),M(0x5a3a1e,.9),0,.15,0);
  mesh(g,new T.BoxGeometry(.62,.02,.32),new T.MeshStandardMaterial({color:0x3a7fb0,roughness:.2,transparent:true,opacity:.8}),0,.29,0);
  mesh(g,new T.BoxGeometry(.04,.55,.04),wd,-.3,.55,0);mesh(g,new T.BoxGeometry(.04,.55,.04),wd,.3,.55,0);
  var wh=new T.Group();wh.position.set(0,.5,0);g.add(wh);
  var rg=mesh(wh,new T.TorusGeometry(.22,.015,5,18),wd,0,0,0);
  var pg=new T.BoxGeometry(.08,.03,.3),sg=new T.BoxGeometry(.44,.012,.012),i;
  for(i=0;i<8;i++){var a=i/8*PI*2;mesh(wh,pg,wd,Math.cos(a)*.22,Math.sin(a)*.22,0,[0,0,a]);}
  mesh(wh,sg,wd,0,0,0);mesh(wh,sg,wd,0,0,0,[0,0,PI/2]);mesh(wh,sg,wd,0,0,0,[0,0,PI/4]);mesh(wh,sg,wd,0,0,0,[0,0,-PI/4]);
  var sm=new T.MeshBasicMaterial({color:0x8fd0ff,transparent:true,opacity:.7});
  var str=mesh(g,new T.BoxGeometry(.012,.5,.012),sm,.0,.8,.0);
  var drops=[],dg=new T.SphereGeometry(.014,5,4);
  for(i=0;i<5;i++)drops.push(mesh(g,dg,sm,0,.3,.17));
  var spd=1,k0=0,ph=0,lt=0;
  C.items.a63_waterwheel=function(){k0=now()+3000;C.sfx('chat');C.toast('💧 הגלגל מתפרע, מתיז על הרצפה ומפסיק. מישהו קשר אליו פתק: "טחנת קמח, בלי קמח".');for(var j=0;j<7;j++)tone(500+Math.random()*900,.06,'triangle',.012,j*.09);};
  hit('a63_waterwheel',-7.0,.6,-38.8,.45);
  ANI.push(function(t){var q=k0>now();var dt=t-lt;if(dt<0||dt>.5)dt=.016;lt=t;spd+=((q?5:.8)-spd)*Math.min(1,dt*3);ph+=dt*spd;wh.rotation.z=-ph;
    str.scale.y=1;for(var j=0;j<5;j++){var f=(t*(q?2.4:1.2)+j/5)%1;drops[j].position.set(.0,.3+(1-f)*.45,.0);drops[j].position.z=q?(f*.35):0;if(q)drops[j].position.y=.3+Math.sin(f*PI)*.35;drops[j].position.x=q?(j-2)*.05*f:0;}});
  feat('waterwheel','attic_store');
})();

/* 3. האולם: מגדל קוביות אותיות; לחיצה מפילה אותו והוא נבנה מחדש קובייה אחר קובייה */
(function(){
  var g=grp(1.55,0,-41.2,-.2);
  var LET=['נ','ס','ג','ד','ל','ח'],COL=['#c0392b','#2e86c1','#27ae60','#d4ac0d','#8e44ad','#d35400'],bm=[],i;
  var bg=new T.BoxGeometry(.16,.16,.16);
  for(i=0;i<6;i++)(function(i){var tx=C.canvasTex(64,64,function(c,w,h){c.fillStyle=COL[i];c.fillRect(0,0,w,h);c.fillStyle='#fff6d8';c.fillRect(6,6,w-12,h-12);c.fillStyle=COL[i];c.font='bold 44px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(LET[i],w/2,h/2+3);});bm.push(new T.MeshStandardMaterial({map:tx,roughness:.7}));})(i);
  var P=[[-.17,.08,0],[0,.08,0],[.17,.08,0],[-.085,.24,0],[.085,.24,0],[0,.4,0]],cb=[],sc=[[-.5,.08,.35],[.45,.08,.3],[.7,.08,-.1],[-.3,.08,-.4],[.2,.08,.5],[-.65,.08,-.1]];
  for(i=0;i<6;i++){cb.push(mesh(g,bg,bm[i],P[i][0],P[i][1],P[i][2]));}
  var k0=0;
  C.items.a63_blocks=function(){k0=now()+3600;C.sfx('chat');C.toast('🧱 המגדל קורס בקול נפץ ונבנה מחדש. מישהו הסתדר עם האותיות כך שיצא "נס גדול", ואז התבלבל באמצע.');for(var j=0;j<5;j++)tone(140-j*10,.12,'square',.02,.25+j*.12);};
  hit('a63_blocks',1.55,.3,-41.2,.45);
  ANI.push(function(t){var e=k0?1-(k0-now())/3600:-1;if(e>1.05)k0=0;
    for(var j=0;j<6;j++){var o=cb[j],x=P[j][0],y=P[j][1],z=P[j][2],r=0;
      if(e>=0&&e<=1){var f=e<.3?e/.3:1;var back=e<.3?0:Math.min(1,Math.max(0,(e-.3-j*.09)/.2));var w=Math.min(1,f*f*1.0)*(1-back);
        x=P[j][0]+(sc[j][0]-P[j][0])*w;y=P[j][1]+(sc[j][1]-P[j][1])*w+(back>0&&back<1?Math.sin(back*PI)*.12:0);z=P[j][2]+(sc[j][2]-P[j][2])*w;r=w*(j%2?1:-1)*.9;}
      o.position.set(x,y,z);o.rotation.y=r;}});
  feat('blocks','attic_main');
})();

/* 4. הלול: קן עם ביצה; לחיצה מסדקת אותה, אפרוח בוקע ומצייץ ואז הכול חוזר */
(function(){
  var g=grp(1.1,0,-51.1,PI/2);
  var st=M(0xc9a85a,.95);
  var nest=mesh(g,new T.TorusGeometry(.17,.05,6,14),st,0,.07,0);nest.rotation.x=PI/2;
  mesh(g,new T.CylinderGeometry(.16,.12,.05,12),M(0x8a6a30,.95),0,.05,0);
  var eg=new T.Group();eg.position.set(0,.14,0);g.add(eg);
  var em=M(0xf2ead6,.6),lo=mesh(eg,new T.SphereGeometry(.09,12,8,0,PI*2,PI/2,PI/2),em,0,0,0);lo.scale.set(1,1.1,1);
  var up=new T.Group();up.position.set(0,0,0);eg.add(up);var uh=mesh(up,new T.SphereGeometry(.09,12,8,0,PI*2,0,PI/2),em,0,0,0);uh.scale.set(1,1.3,1);
  var ck=new T.Group();ck.position.set(0,.02,0);g.add(ck);
  var yl=M(0xf4d03f,.8),bd=mesh(ck,new T.SphereGeometry(.07,10,8),yl,0,.07,0),hd=mesh(ck,new T.SphereGeometry(.05,10,8),yl,0,.17,.02);
  mesh(ck,new T.ConeGeometry(.015,.04,4),M(0xe67e22,.6),0,.17,.07).rotation.x=PI/2;
  var ey=M(0x111111,.3);mesh(ck,new T.SphereGeometry(.008,5,4),ey,-.02,.185,.055);mesh(ck,new T.SphereGeometry(.008,5,4),ey,.02,.185,.055);
  ck.visible=false;
  var k0=0;
  C.items.a63_hatch=function(){k0=now()+4000;C.sfx('chat');C.toast('🐣 הביצה נסדקת, אפרוח מציץ, מצייץ "ציפ" ומתחבא חזרה. נראה שהוא לא מתכוון לצאת לפני שמישהו יגיד בבקשה.');tone(1500,.07,'triangle',.02,.9);tone(1900,.07,'triangle',.02,1.1);tone(1700,.1,'triangle',.02,1.6);tone(2100,.08,'triangle',.02,1.8);};
  hit('a63_hatch',1.1,.2,-51.1,.4);
  ANI.push(function(t){var e=k0?1-(k0-now())/4000:-1;if(e>1.02)k0=0;
    if(e<0||e>1){up.rotation.z=0;up.position.set(0,0,0);ck.visible=false;eg.rotation.z=Math.sin(t*.7)*.01;return;}
    var wob=e<.25?Math.sin(e*120)*.12*(e/.25):0;eg.rotation.z=wob;
    var o=e<.25?0:Math.min(1,(e-.25)/.15);up.rotation.z=-o*.8;up.position.set(o*.06,o*.04,0);
    var pk=e<.3?0:e<.5?(e-.3)/.2:e<.8?1:1-(e-.8)/.2;ck.visible=pk>.02;ck.scale.setScalar(.2+pk*.8);ck.position.y=.14+pk*.02;hd.rotation.x=Math.sin(t*18)*.12*(e>.4&&e<.7?1:0);});
  feat('hatch','attic_loft');
})();
}catch(e){console.warn('r63_attic',e);}
});
