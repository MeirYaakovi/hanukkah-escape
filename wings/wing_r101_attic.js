/* wing_r101_attic: ריצה 74. 2 משחקים (חוטי הפנסים attic_main, גבהי הנרות attic_loft) + 4 עצמים (עששית באולם הכניסה, גלגל כוכבים במצפה, קן יונה בלול, מד רוח בגג). 50/50 מול הקיים, CASTLE.r101force כופה, CASTLE.r101games[id]. */
addWing('r101_attic', function(C){
try{
var T=C.THREE,FY=7.2,PI=Math.PI;
C.feat=C.feat||[];
function reg(k,room){C.feat['attic_r101_'+k]=room;}
var G=new T.Group();G.position.set(0,FY,0);C.scene.add(G);G.visible=false;G.userData.r101=1;
var HITS=[],ANI=[];
function hit(item,x,y,z,r){var h;C.atY(FY,function(){h=C.mkHit(item,x,y,z,r);});h.visible=false;HITS.push(h);return h;}
var MC={};function M(c,r,m){var k=c+'_'+r+'_'+(m||0);return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:c,roughness:r==null?.85:r,metalness:m||0}));}
function B(c){return new T.MeshBasicMaterial({color:c});}
function mesh(g,geo,m,x,y,z,p,s){var o=new T.Mesh(geo,m);o.position.set(x,y,z);if(p)o.rotation.set(p[0]||0,p[1]||0,p[2]||0);if(s)o.scale.set(s[0],s[1],s[2]);g.add(o);if(!g.userData.anim&&!(p&&p.anim)){o.updateMatrix();o.matrixAutoUpdate=false;}return o;}
function grp(x,y,z,ry,anim){var g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry||0;if(anim)g.userData.anim=1;G.add(g);return g;}
function sub(par,x,y,z){var g=new T.Group();g.position.set(x,y,z);g.userData.anim=1;par.add(g);return g;}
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
function feat(k,room){reg(k,room);C.feats=C.feats||[];C.feats.push('r101:attic-'+k);}
function game(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var f=function(box,done){if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}
    var g=last={dead:false,won:false,tm:[]};
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r101force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  f.roomId=id;f.isR24=true;f.isR101=true;f.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=f;(C.r101games=C.r101games||{})[id]=f;C.feats=C.feats||[];C.feats.push('r101:attic:'+key);reg(key,id);
}




/* משחק 1. אולם החנוכה: "חוטי הפנסים" - חיבור זוגות פנסים באותו צבע ברשת 5x5 בלי שחוטים יחתכו זה את זה */
game('attic_main','game_lamp-wires',function(box,g){
  var N=5,PZ=[[[20,0],[3,16],[1,18],[2,13]],[[6,24],[5,4],[19,12],[16,13]],[[3,0],[20,12],[19,16],[4,5]],[[2,18],[7,21],[1,20],[24,12]],[[10,3],[7,0],[12,5],[22,4]],[[6,13],[20,3],[18,11],[10,2]]];
  var COL=['#d23a3a','#e0b42a','#3a7ad2','#3aa85a'],EM=['🔴','🟡','🔵','🟢'],ends,paths,own,act,cs=[],i,last=-1;
  head(box,'🏮 חוטי הפנסים','בכל צבע יש שני פנסים. לחצו על פנס, ואז על משבצות סמוכות כדי למתוח חוט עד הפנס התואם. חוט לא יכול לעבור על פנס של צבע אחר, ולחיצה על חוט אחר חותכת אותו. חברו את כל ארבעת הזוגות.');
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:22px;direction:rtl',null,box);
  var gr=el('div','display:grid;grid-template-columns:repeat(5,52px);gap:3px;justify-content:center;direction:ltr;margin:8px 0',null,box);
  for(i=0;i<N*N;i++)(function(k){var c=el('button',BT+'width:52px;height:52px;background:#2a2a3e;font-size:24px',null,gr);c.onclick=function(){tap(k);};cs.push(c);})(i);
  var rs=el('button',BT+'display:block;margin:6px auto;min-width:120px;height:40px;background:#7a3a2e;font-size:15px','התחל מחדש',box);
  function adj(a,b){var d=Math.abs(a-b);return d===N||(d===1&&Math.floor(a/N)===Math.floor(b/N));}
  function epOf(c){for(var k=0;k<4;k++)if(ends[k][0]===c||ends[k][1]===c)return k;return -1;}
  function done(k){var p=paths[k];return p.length>1&&epOf(p[p.length-1])===k&&p[p.length-1]!==p[0];}
  function cut(k,idx){var p=paths[k];for(var j=idx;j<p.length;j++)if(own[p[j]]===k&&epOf(p[j])<0)own[p[j]]=-1;paths[k]=p.slice(0,idx);}
  function reset(msg){var np;do{np=Math.floor(Math.random()*PZ.length);}while(np===last&&PZ.length>1);last=np;ends=PZ[np];paths=[[],[],[],[]];own=[];for(i=0;i<25;i++)own.push(-1);act=-1;paint(msg||'לחצו על פנס כדי להתחיל חוט.');}
  function paint(msg){for(var k=0;k<25;k++){var c=cs[k],e=epOf(k),o=own[k];c.textContent=e>=0?EM[e]:'';c.style.background=o>=0?COL[o]:'#2a2a3e';c.style.opacity=o>=0&&e<0?'.8':'1';if(e>=0)c.style.background=(act===e?COL[e]:'#2a2a3e');if(e>=0)c.style.borderColor=COL[e];else c.style.borderColor='rgba(255,255,255,.25)';}
    var n=0;for(var q=0;q<4;q++)if(done(q))n++;st.textContent=msg+(n?'  מחוברים: '+n+' מתוך 4':'');}
  function tap(k){if(g.won)return;var e=epOf(k),p,o;
    if(e>=0&&(act<0||e!==act)){/* התחלת חוט מפנס */
      if(act>=0&&adj(paths[act][paths[act].length-1],k)&&e!==act){C.sfx('bad');paint('חוט לא יכול להסתיים בפנס של צבע אחר.');return;}
      cut(e,0);act=e;paths[e]=[k];own[k]=e;C.sfx('pick');paint('מושכים חוט '+EM[e]+'.');return;}
    if(act<0){o=own[k];if(o>=0){var ix=paths[o].indexOf(k);cut(o,ix+1);act=o;paths[o]=paths[o].slice(0,ix+1);paint('ממשיכים חוט '+EM[o]+'.');}return;}
    p=paths[act];var L=p[p.length-1];
    if(k===L)return;
    var ip=p.indexOf(k);
    if(ip>=0){cut(act,ip+1);paths[act]=p.slice(0,ip+1);if(ip>0||true)paint('חוזרים אחורה.');return;}
    if(!adj(L,k)){C.sfx('bad');paint('המשבצת צריכה להיות צמודה לקצה החוט.');return;}
    if(e===act){p.push(k);act=-1;C.sfx('ok');check();return;}
    o=own[k];if(o>=0&&o!==act){var j=paths[o].indexOf(k);cut(o,j);}
    own[k]=act;p.push(k);C.sfx('pick');paint('מושכים חוט '+EM[act]+'.');}
  function check(){var n=0;for(var q=0;q<4;q++)if(done(q))n++;paint('חוט חובר.');
    if(n===4){C.sfx('ok');g.win('כל הפנסים מחוברים והאולם נדלק בזוהר חם.');}}
  rs.onclick=function(){if(!g.won)reset('התחלה חדשה. לחצו על פנס.');};
  g.solve=function(){g.win('כל הפנסים חוברו.');};
  reset();
});

/* משחק 2. לול היונים: "גבהי הנרות" - ריבוע לטיני 4x4 עם אי-שוויונות ושלושה מספרים נתונים */
game('attic_loft','game_candle-heights',function(box,g){
  var N=4,sol,given,val,hz,vt,cs=[],i,j;
  head(box,'🕯️ גבהי הנרות','בכל שורה ובכל עמודה צריכים לעמוד ארבעה נרות בגבהים 1 עד 4, בלי חזרות. הסימן בין שני נרות מצביע אל הנר הנמוך מביניהם. לחצו על משבצת כדי לשנות את הגובה. המספרים הצהובים קבועים.');
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:22px;direction:rtl',null,box);
  var gr=el('div','display:grid;grid-template-columns:repeat(7,auto);justify-content:center;align-items:center;direction:ltr;margin:8px 0;gap:0',null,box);
  var sy={h:[],v:[]};
  for(i=0;i<7;i++)for(j=0;j<7;j++){
    if(i%2===0&&j%2===0){(function(r,c){var b=el('button',BT+'width:46px;height:46px;background:#3a3a6a;font-size:22px;font-weight:bold',null,gr);b.onclick=function(){tap(r,c);};cs[r*N+c]=b;})(i/2,j/2);}
    else{var s=el('div','width:'+(j%2?'22px':'46px')+';height:'+(i%2?'22px':'46px')+';display:flex;align-items:center;justify-content:center;color:#ffe9b0;font-size:20px;font-weight:bold',null,gr);
      if(i%2===0)sy.h[(i/2)*N+(j-1)/2]=s;else if(j%2===0)sy.v[((i-1)/2)*N+j/2]=s;}}
  var rs=el('button',BT+'display:block;margin:6px auto;min-width:120px;height:40px;background:#7a3a2e;font-size:15px','נקו הכל',box);
  function sh(a){for(var q=a.length-1;q>0;q--){var r=Math.floor(Math.random()*(q+1)),t=a[q];a[q]=a[r];a[r]=t;}return a;}
  function reset(msg){var rp=sh([0,1,2,3]),cp=sh([0,1,2,3]),sp=sh([1,2,3,4]),k,r,c;sol=[];for(r=0;r<N;r++)for(c=0;c<N;c++)sol[r*N+c]=sp[(rp[r]+cp[c])%N];
    val=[];given=[];for(k=0;k<16;k++){val[k]=0;given[k]=false;}
    sh([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15]).slice(0,3).forEach(function(q){given[q]=true;val[q]=sol[q];});
    hz=[];vt=[];var pool=[];for(r=0;r<N;r++)for(c=0;c<N;c++){if(c<N-1)pool.push(['h',r*N+c]);if(r<N-1)pool.push(['v',r*N+c]);}
    sh(pool).slice(0,7).forEach(function(p){if(p[0]==='h')hz[p[1]]=1;else vt[p[1]]=1;});
    for(k=0;k<16;k++){if(hz[k]!==undefined)sy.h[k].textContent=sol[k]<sol[k+1]?'<':'>';else if(sy.h[k])sy.h[k].textContent='';
      if(vt[k]!==undefined)sy.v[k].textContent=sol[k]<sol[k+N]?'∧':'∨';else if(sy.v[k])sy.v[k].textContent='';}
    paint(msg||'מלאו את הרשת.');}
  function bad(k){var r=Math.floor(k/N),c=k%N,v=val[k],q;if(!v)return false;
    for(q=0;q<N;q++){if(q!==c&&val[r*N+q]===v)return true;if(q!==r&&val[q*N+c]===v)return true;}
    if(hz[k]!==undefined&&val[k+1]){var a=sy.h[k].textContent==='<'?val[k]<val[k+1]:val[k]>val[k+1];if(!a)return true;}
    if(c>0&&hz[k-1]!==undefined&&val[k-1]){var b=sy.h[k-1].textContent==='<'?val[k-1]<val[k]:val[k-1]>val[k];if(!b)return true;}
    if(vt[k]!==undefined&&val[k+N]){var d=sy.v[k].textContent==='∧'?val[k]<val[k+N]:val[k]>val[k+N];if(!d)return true;}
    if(r>0&&vt[k-N]!==undefined&&val[k-N]){var e=sy.v[k-N].textContent==='∧'?val[k-N]<val[k]:val[k-N]>val[k];if(!e)return true;}
    return false;}
  function paint(msg){var any=false,full=true;for(var k=0;k<16;k++){var b=cs[k],x=bad(k);if(x)any=true;if(!val[k])full=false;b.textContent=val[k]?String(val[k]):'';b.style.color=given[k]?'#ffd24a':'#fff';b.style.background=x?'#8a2e2e':(given[k]?'#4a4a2a':'#3a3a6a');}
    st.textContent=msg;return full&&!any;}
  function tap(r,c){if(g.won)return;var k=r*N+c;if(given[k]){C.sfx('bad');return;}val[k]=(val[k]+1)%5;C.sfx('pick');
    if(paint(val[k]?'':'')){C.sfx('ok');g.win('כל הנרות עומדים בגובה הנכון.');}else st.textContent=' ';}
  rs.onclick=function(){if(g.won)return;for(var k=0;k<16;k++)if(!given[k])val[k]=0;paint('נוקה.');};
  g.solve=function(){g.win('הנרות מסודרים.');};
  reset();
});

/* 1. אולם הכניסה: עששית נפט פליז תלויה בשרשרת מהתקרה מעל מעבר ההליכה; הלהבה מרצדת, לחיצה מגבירה את הפתיל */
(function(){
  var g=grp(0,0,-38.05,0);
  var br=M(0xb08a3a,.35,.7),ch=M(0x3a3a3a,.5,.6);
  mesh(g,new T.CylinderGeometry(.004,.004,.62,4),ch,0,2.45,0);
  mesh(g,new T.CylinderGeometry(.05,.05,.02,10),ch,0,2.77,0);
  var sw=sub(g,0,2.1,0);
  mesh(sw,new T.TorusGeometry(.07,.006,5,14,PI),br,0,.14,0,[0,0,0]);
  mesh(sw,new T.CylinderGeometry(.04,.075,.04,14),br,0,.09,0);
  mesh(sw,new T.CylinderGeometry(.07,.07,.2,14,1,true),new T.MeshStandardMaterial({color:0xe8f0f0,roughness:.05,transparent:true,opacity:.25,side:T.DoubleSide,depthWrite:false}),0,-.03,0);
  mesh(sw,new T.CylinderGeometry(.075,.07,.03,14),br,0,-.145,0);
  mesh(sw,new T.CylinderGeometry(.06,.03,.1,12),br,0,-.2,0);
  mesh(sw,new T.CylinderGeometry(.012,.012,.1,6),br,0,-.0,0);
  var fl=new T.Mesh(new T.ConeGeometry(.024,.1,8),B(0xffc34a));fl.position.set(0,-.05,0);sw.add(fl);
  var k0=0;
  C.items.a101_lantern=function(){k0=now()+2600;C.sfx('chat');C.toast('🏮 העששית מתנדנדת על השרשרת וצללים ארוכים רצים על הקרשים. על הבסיס חרוט: "נפט לא שייך לחנוכה, רק שמן". מישהו הוסיף מתחת: "אבל זה נראה יפה".');tone(180,.3,'sawtooth',.012);tone(240,.2,'triangle',.012,.2);};
  hit('a101_lantern',0,2.1,-38.05,.4);
  ANI.push(function(t){var q=k0>now(),e=q?(k0-now())/2600:0;sw.rotation.z=Math.sin(t*(q?3:.8))*(q?.12*e:.02);sw.rotation.x=Math.cos(t*(q?2.4:.6))*(q?.08*e:.015);
    fl.scale.set(1+Math.sin(t*23)*.12,(q?1.5:1)+Math.sin(t*17)*.15+Math.sin(t*31)*.08,1+Math.cos(t*19)*.12);});
  feat('lantern','attic_hall');
})();


/* 3. לול היונים: תיבת קינון מעץ על הקיר המזרחי עם גוזל שמציץ מהחור; לחיצה מצפצפת והגוזל פותח מקור */
(function(){
  var g=grp(2.78,1.4,-47.2,-PI/2);
  var wd=M(0x8a6a3a,.9);
  mesh(g,new T.BoxGeometry(.3,.38,.22),wd,0,0,-.11);
  mesh(g,new T.BoxGeometry(.34,.025,.26),M(0x5a3f22,.9),0,.2,-.12,[.18,0,0]);
  mesh(g,new T.CylinderGeometry(.07,.07,.01,18),M(0x1a1008,.95),0,.03,.003,[PI/2,0,0]);
  mesh(g,new T.TorusGeometry(.07,.008,5,18),M(0x4a3422,.9),0,.03,.008);
  mesh(g,new T.CylinderGeometry(.01,.01,.12,6),M(0x6a4a2a,.9),0,-.09,.07,[0,0,PI/2]);
  var ck=sub(g,0,.03,.01);
  var hd=new T.Mesh(new T.SphereGeometry(.045,10,8),M(0xcfc8b4,.9));hd.position.set(0,-.01,0);ck.add(hd);
  var bk=new T.Mesh(new T.ConeGeometry(.014,.05,6),M(0xe0a040,.7));bk.rotation.x=PI/2;bk.position.set(0,-.015,.05);ck.add(bk);
  [-.02,.02].forEach(function(x){var e=new T.Mesh(new T.SphereGeometry(.007,6,4),B(0x111111));e.position.set(x,.005,.038);ck.add(e);});
  var k0=0;
  C.items.a101_nest=function(){k0=now()+2200;C.sfx('chat');C.toast('🐣 גוזל אפור מציץ מהחור, פותח מקור ומצפצף בקול דקיק. על התיבה פתק: "לא להאכיל. אמא יונה עוקבת".');tone(1900,.06,'sine',.015);tone(2100,.06,'sine',.015,.12);tone(1950,.08,'sine',.015,.28);};
  hit('a101_nest',2.7,1.4,-47.2,.3);
  ANI.push(function(t){var q=k0>now();ck.position.z=.01+(q?.03+Math.sin(t*20)*.01:Math.sin(t*.7)*.004);bk.scale.y=q?1+Math.abs(Math.sin(t*22))*.6:1;ck.rotation.z=q?Math.sin(t*9)*.15:Math.sin(t*.5)*.03;});
  feat('nest','attic_loft');
})();

}catch(e){console.warn('r101_attic',e);}
});
