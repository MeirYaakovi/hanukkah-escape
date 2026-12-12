/* wing_r109_attic: ריצה 109. 2 משחקים (אוהלי הרועים attic_loft, טבעות הפלא attic_store) + 4 עצמים (ארנבת צעצוע באולם החנוכה, משאבת יד במחסן, שובך יונים בלול, חוות נמלים בגניזה). 50/50 מול הקיים, CASTLE.r109force כופה, CASTLE.r109games[id]. */
addWing('r109_attic', function(C){
try{
var T=C.THREE,FY=7.2,PI=Math.PI;
C.feat=C.feat||[];
function reg(k,room){C.feat['attic_r109_'+k]=room;}
var G=new T.Group();G.position.set(0,FY,0);C.scene.add(G);G.visible=false;G.userData.r109=1;G.userData.noCull=true;
var HITS=[],ANI=[];
function hit(item,x,y,z,r){var h;C.atY(FY,function(){h=C.mkHit(item,x,y,z,r);});h.visible=false;HITS.push(h);return h;}
var MC={};function M(c,r,m){var k=c+'_'+r+'_'+(m||0);return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:c,roughness:r==null?.85:r,metalness:m||0}));}
function B(c){return new T.MeshBasicMaterial({color:c});}
function mesh(g,geo,m,x,y,z,p){var o=new T.Mesh(geo,m);o.position.set(x,y,z);if(p)o.rotation.set(p[0]||0,p[1]||0,p[2]||0);g.add(o);return o;}
function grp(x,y,z,ry){var g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry||0;G.add(g);return g;}
var AC=null;
function tone(f,d,type,v,delay){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),n=AC.createGain(),t0=AC.currentTime+(delay||0);o.type=type||'sine';o.frequency.value=f;n.gain.setValueAtTime(v||.08,t0);n.gain.exponentialRampToValueAtTime(.0005,t0+d);o.connect(n);n.connect(AC.destination);o.start(t0);o.stop(t0+d+.02);}catch(e){}}
var CAM=null,spy=new T.Mesh(new T.PlaneGeometry(.01,.01),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));spy.frustumCulled=false;spy.userData.noCull=true;spy.onBeforeRender=function(r,s,cam){CAM=cam;};C.scene.add(spy);spy.position.set(0,-50,0);
C.winAnim.push(function(t){
  if(!CAM)return;var up=CAM.position.y>4.5&&CAM.position.y<15&&CAM.position.z<-34.05;
  if(G.visible!==up){G.visible=up;HITS.forEach(function(h){h.visible=up;});}
  if(up)for(var i=0;i<ANI.length;i++)ANI[i](t);
});
function now(){return performance.now();}
function near(x,z){return CAM&&Math.abs(CAM.position.x-x)<10&&Math.abs(CAM.position.z-z)<10;}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function head(box,title,sub){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;text-align:center;margin:4px 0',title,box);el('div','font-size:14px;opacity:.85;text-align:center;margin-bottom:8px;line-height:1.4',sub,box);return el('div','text-align:center;font-size:15px;min-height:22px;margin:6px 0',null,box);}
var BT='border-radius:12px;border:2px solid rgba(255,255,255,.25);color:#fff;cursor:pointer;touch-action:manipulation;padding:0;';
function feat(k,room){reg(k,room);C.feats=C.feats||[];C.feats.push('r109:attic-'+k);}
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var f=function(box,done){if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}
    var g=last={dead:false,won:false,tm:[]};
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r109force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  f.roomId=id;f.isR24=true;f.isR109=true;f.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=f;(C.r109games=C.r109games||{})[id]=f;C.feats=C.feats||[];C.feats.push('r109:attic:'+key);reg(key,id);
}


/* משחק 1. לול היונים: "אוהלי הרועים" - מקמו אוהל אחד ליד כל עץ (מעלה/מטה/צד), אוהלים לא נוגעים זה בזה אפילו באלכסון, והמספרים בשוליים אומרים כמה אוהלים בכל שורה ועמודה */
variant('attic_loft',"game_tents",function(box,g){
  var N=5,tree,sol,rowT,colT,tent,els=[],i,j;
  function adj8(a,b,c,d){return Math.abs(a-c)<=1&&Math.abs(b-d)<=1;}
  function gen(){for(;;){var ts=[],tr=[],k,t=0,i;
    while(ts.length<5&&t++<200){var r=Math.floor(Math.random()*N),c=Math.floor(Math.random()*N);if(!ts.some(function(q){return adj8(q[0],q[1],r,c);}))ts.push([r,c]);}
    if(ts.length<5)continue;var ok=true;
    for(k=0;k<5&&ok;k++){var d=[[0,1],[1,0],[0,-1],[-1,0]].sort(function(){return Math.random()-.5;}),f=false;
      for(i=0;i<4&&!f;i++){var rr=ts[k][0]+d[i][0],cc=ts[k][1]+d[i][1];if(rr<0||cc<0||rr>=N||cc>=N)continue;
        if(ts.some(function(q){return q[0]===rr&&q[1]===cc;})||tr.some(function(q){return q[0]===rr&&q[1]===cc;}))continue;tr.push([rr,cc]);f=true;}
      if(!f)ok=false;}
    if(!ok)continue;
    rowT=[0,0,0,0,0];colT=[0,0,0,0,0];ts.forEach(function(q){rowT[q[0]]++;colT[q[1]]++;});
    if(rowT.some(function(v){return v>3;})||colT.some(function(v){return v>3;}))continue;
    sol=ts;tree=tr;return;}}
  gen();tent=[];for(i=0;i<N;i++)tent.push([0,0,0,0,0]);
  function isTree(r,c){return tree.some(function(q){return q[0]===r&&q[1]===c;});}
  head(box,'⛺ אוהלי הרועים','ליד כל עץ 🌲 עומד אוהל אחד בדיוק, מעליו, מתחתיו או לצדו (לא באלכסון). אוהלים אינם נוגעים זה בזה, גם לא בפינה. המספרים בשוליים אומרים כמה אוהלים יש בכל שורה ועמודה.');
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:24px;direction:rtl',null,box);
  var gr=el('div','display:grid;grid-template-columns:repeat(6,46px);grid-auto-rows:46px;gap:3px;justify-content:center;direction:ltr;margin:8px 0',null,box);
  function cc(t){return el('div','display:flex;align-items:center;justify-content:center;font-size:18px;font-weight:bold;color:#ffe9b0',t,gr);}
  for(i=0;i<N;i++){for(j=0;j<N;j++)(function(i,j){var tr=isTree(i,j),b=el('button',BT+'width:46px;height:46px;font-size:22px;background:'+(tr?'#1f3a1f':'#2a2418'),tr?'🌲':'',gr);
      b.onclick=function(){if(g.won||tr)return;tent[i][j]^=1;C.sfx('pick');paint();chk();};els.push(b);})(i,j);cc(rowT[i]);}
  for(j=0;j<N;j++)cc(colT[j]);cc('');
  var rs=el('button',BT+'display:block;margin:6px auto;min-width:110px;height:44px;background:#3a3a6a;font-size:15px','התחל מחדש',box);
  function paint(){for(var i=0;i<N;i++)for(var j=0;j<N;j++){if(isTree(i,j))continue;var b=els[i*N+j];b.textContent=tent[i][j]?'⛺':'';b.style.background=tent[i][j]?'#6a4a1a':'#2a2418';}}
  function match(ts,k,used){if(k===tree.length)return true;for(var i=0;i<ts.length;i++){if(used[i])continue;if(Math.abs(ts[i][0]-tree[k][0])+Math.abs(ts[i][1]-tree[k][1])!==1)continue;used[i]=1;if(match(ts,k+1,used))return true;used[i]=0;}return false;}
  function chk(){var ts=[],i,j;for(i=0;i<N;i++)for(j=0;j<N;j++)if(tent[i][j])ts.push([i,j]);
    if(ts.length!==tree.length){st.textContent=ts.length?'אוהלים: '+ts.length+' מתוך '+tree.length:'';return;}
    var ok=true;for(i=0;i<N;i++){var rc=0,cn=0;for(j=0;j<N;j++){rc+=tent[i][j];cn+=tent[j][i];}if(rc!==rowT[i]||cn!==colT[i])ok=false;}
    for(i=0;i<ts.length;i++)for(j=i+1;j<ts.length;j++)if(adj8(ts[i][0],ts[i][1],ts[j][0],ts[j][1]))ok=false;
    if(ok&&!match(ts,0,[]))ok=false;
    if(ok){g.win('לכל עץ יש אוהל, והמחנה מסודר. לול היונים נפתח.');}else{C.sfx('bad');st.textContent='משהו עדיין לא מסתדר. בדקו שכנים ואת המספרים בשוליים.';}}
  rs.onclick=function(){if(g.won)return;for(var i=0;i<N;i++)tent[i]=[0,0,0,0,0];paint();st.textContent='המחנה נוקה.';};
  g.solve=function(){for(var i=0;i<N;i++)tent[i]=[0,0,0,0,0];sol.forEach(function(q){tent[q[0]][q[1]]=1;});paint();chk();if(!g.won)g.win('נפתר.');};
  paint();
});

/* משחק 2. המחסן: "טבעות הפלא" - חמש טבעות משורשרות על מוט; חייבים להסיר את כולן לפי כלל התנועה: את הראשונה אפשר להחליף תמיד, ואת האחרות רק אם הקודמת עליה וכל מה שלפניה הוסר */
variant('attic_store',"game_rings",function(box,g){
  var N=5,s,moves=0,els=[],s0;
  function can(i,a){if(i===0)return true;if(!a[i-1])return false;for(var k=0;k<i-1;k++)if(a[k])return false;return true;}
  function bfs(a){var key=function(x){return x.join('');},q=[a.slice()],prev={},h=0;prev[key(a)]=null;
    while(h<q.length){var c=q[h++];if(c.every(function(v){return !v;})){var path=[],k=key(c);while(prev[k]){path.unshift(prev[k].i);k=prev[k].k;}return path;}
      for(var i=0;i<N;i++)if(can(i,c)){var n=c.slice();n[i]^=1;var nk=key(n);if(!(nk in prev)){prev[nk]={k:key(c),i:i};q.push(n);}}}return [];}
  function gen(){for(;;){s=[1,1,1,1,1];for(var m=0;m<14;m++){var c=[];for(var i=0;i<N;i++)if(can(i,s))c.push(i);var p=c[Math.floor(Math.random()*c.length)];s[p]^=1;}
    var l=bfs(s).length;if(l>=8&&l<=21)return;}}
  gen();s0=s.slice();
  head(box,'⛓️ טבעות הפלא','כל הטבעות צריכות לרדת מהמוט. הטבעת הראשונה מימין אפשר להחליף תמיד. כל טבעת אחרת אפשר להחליף רק אם הטבעת שלידה (מימין) עומדת על המוט וכל הטבעות שלפניה כבר ירדו. לחצו על טבעת כדי להחליף.');
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:24px;direction:rtl',null,box);
  var row=el('div','display:flex;flex-direction:row-reverse;justify-content:center;gap:6px;margin:12px 0;direction:ltr',null,box);
  var mv=el('div','text-align:center;font-size:14px;opacity:.85',null,box);
  for(var i=0;i<N;i++)(function(i){var b=el('button',BT+'width:56px;height:84px;font-size:30px;background:#2a2418',null,row);
    b.onclick=function(){if(g.won)return;if(!can(i,s)){C.sfx('bad');st.textContent='הטבעת הזאת תקועה. בדקו את הטבעות שלידה.';return;}s[i]^=1;moves++;C.sfx('pick');st.textContent='';paint();chk();};els.push(b);})(i);
  var rs=el('button',BT+'display:block;margin:6px auto;min-width:110px;height:44px;background:#3a3a6a;font-size:15px','התחל מחדש',box);
  function paint(){for(var i=0;i<N;i++){var b=els[i],on=s[i],ok=can(i,s);b.textContent=on?'⭕':'·';b.style.background=on?'#6a4a1a':'#1c1a14';b.style.opacity=ok?'1':'.55';b.style.borderColor=ok?'#ffe9b0':'rgba(255,255,255,.2)';}mv.textContent='מהלכים: '+moves;}
  function chk(){if(s.every(function(v){return !v;}))g.win('כל הטבעות ירדו מהמוט. הארגז נפתח.');}
  rs.onclick=function(){if(g.won)return;s=s0.slice();moves=0;st.textContent='';paint();};
  g.solve=function(){var p=bfs(s);p.forEach(function(i){s[i]^=1;});moves+=p.length;paint();chk();if(!g.won)g.win('נפתר.');};
  paint();
});

/* 1. אולם החנוכה: ארנבת צעצוע על כרית; לחיצה מקפיצה אותה שלוש קפיצות */
(function(){
  var g=grp(-1.2,0,-40.85,.5);
  var cu=M(0x8a2a3a,.9),fu=M(0xe8e2d6,.95),pk=M(0xe8a0a8,.8),bk=M(0x111111,.4);
  mesh(g,new T.CylinderGeometry(.22,.24,.08,14),cu,0,.04,0);
  var b=new T.Group();b.position.set(0,.08,0);g.add(b);
  var bd=mesh(b,new T.SphereGeometry(.13,10,8),fu,0,.13,0);bd.scale.set(1,1,1.15);
  mesh(b,new T.SphereGeometry(.04,7,6),fu,0,.1,-.15);
  var hd=new T.Group();hd.position.set(0,.3,.08);b.add(hd);
  mesh(hd,new T.SphereGeometry(.09,10,8),fu,0,0,0);
  mesh(hd,new T.SphereGeometry(.014,5,4),bk,.04,.02,.08);mesh(hd,new T.SphereGeometry(.014,5,4),bk,-.04,.02,.08);
  var nz=mesh(hd,new T.SphereGeometry(.018,6,5),pk,0,-.015,.09);
  var ea=[];[-1,1].forEach(function(s){var e=new T.Group();e.position.set(s*.04,.07,0);hd.add(e);var o=mesh(e,new T.SphereGeometry(.03,8,6),fu,0,.1,0);o.scale.set(1,4,.5);var q=mesh(e,new T.SphereGeometry(.016,6,5),pk,0,.1,.012);q.scale.set(1,4,.4);ea.push({e:e,s:s});});
  var k0=0;
  C.items.a109_bunny=function(){k0=now()+2400;C.sfx('chat');C.toast('🐰 הארנבת מזנקת שלוש קפיצות על הכרית ומנערת את האוזניים. בין הכריות מציץ פתק: "גזר אחד ליום, וחנוכה כל השנה".');tone(500,.07,'triangle',.02);tone(650,.07,'triangle',.02,.5);tone(800,.09,'triangle',.02,1.0);};
  hit('a109_bunny',-1.2,.4,-40.85,.45);
  ANI.push(function(t){if(!near(-1.2,-40.85))return;var q=k0>now(),e=q?1-(k0-now())/2400:0;
    var hp=q?Math.abs(Math.sin(e*PI*3))*.22:0;b.position.y=.08+hp;b.scale.y=q?1+Math.cos(e*PI*6)*.06:1+Math.sin(t*1.8)*.02;
    nz.scale.setScalar(1+Math.sin(t*(q?14:5))*.18);hd.rotation.x=q?-.2+Math.sin(e*PI*6)*.15:Math.sin(t*.7)*.06;
    ea.forEach(function(x){x.e.rotation.z=x.s*(.1+(q?Math.sin(t*16+x.s)*.25:Math.sin(t*1.2+x.s)*.05));});});
  feat('bunny','attic_main');
})();

/* 2. המחסן: משאבת יד מברזל עם ידית ודלי; לחיצה מזיזה את הידית והדלי מתמלא */
(function(){
  var g=grp(-10.9,0,-36.85,PI);
  var ir=M(0x2f3a42,.5,.6),wd=M(0x6a4a2a,.85),wt=new T.MeshStandardMaterial({color:0x4a90c8,roughness:.2,transparent:true,opacity:.75});
  mesh(g,new T.BoxGeometry(.4,.06,.4),wd,0,.03,0);
  mesh(g,new T.CylinderGeometry(.07,.09,.7,12),ir,0,.4,0);
  mesh(g,new T.CylinderGeometry(.1,.1,.08,12),ir,0,.78,0);
  var hv=new T.Group();hv.position.set(-.02,.8,0);g.add(hv);
  mesh(hv,new T.BoxGeometry(.5,.03,.03),ir,.18,0,0);mesh(hv,new T.SphereGeometry(.035,7,6),wd,.44,0,0);mesh(hv,new T.BoxGeometry(.1,.05,.04),ir,-.06,0,0);
  var bkt=mesh(g,new T.CylinderGeometry(.1,.08,.16,12,1,true),M(0x7a5a3a,.7),.24,.11,.28);bkt.material=bkt.material.clone();bkt.material.side=T.DoubleSide;
  var lv=mesh(g,new T.CylinderGeometry(.088,.088,.01,12),wt,.24,.04,.28);
  var sm=mesh(g,new T.CylinderGeometry(.012,.012,.5,5),wt,.2,.38,.1);sm.visible=false;
  mesh(g,new T.BoxGeometry(.04,.04,.2),ir,.19,.62,.1);
  var k0=0,lvl=0;
  C.items.a109_pump=function(){k0=now()+3200;lvl=Math.min(1,lvl+.35);C.sfx('chat');C.toast('🚰 הידית חורקת, מים קרים זורמים לדלי, ומתחת לדלי נתקע פתק רטוב: "מי שמוריד את הידית מוריד גם את הקור".');tone(180,.15,'sawtooth',.02);tone(190,.15,'sawtooth',.02,.4);tone(200,.15,'sawtooth',.02,.8);};
  hit('a109_pump',-10.9,.5,-36.85,.5);
  ANI.push(function(t){if(!near(-10.9,-36.85))return;var q=k0>now(),e=q?1-(k0-now())/3200:0;
    hv.rotation.z=q?-.3+Math.sin(e*PI*8)*.28:-.15+Math.sin(t*.8)*.02;sm.visible=q&&e<.85;
    lv.position.y=.04+lvl*.11;if(!q&&lvl>0)lvl=Math.max(0,lvl-.0003);});
  feat('pump','attic_store');
})();

/* 3. לול היונים: שובך עץ על עמוד, שלוש יונים מציצות החוצה בתורן; לחיצה מקפיצה את כולן */
(function(){
  var g=grp(2.2,0,-51.05,-PI/2);
  var wd=M(0x7a5230,.85),rf=M(0x5a2a22,.8),dk=M(0x0a0806,.9),pg=M(0x9aa0aa,.85),nk=M(0x5a8a7a,.6),bk=M(0xe0a040,.6),ey=M(0x111111,.4);
  mesh(g,new T.CylinderGeometry(.05,.06,1.1,8),wd,0,.55,0);
  mesh(g,new T.BoxGeometry(.6,.4,.3),wd,0,1.3,0);
  mesh(g,new T.BoxGeometry(.4,.03,.4),rf,-.17,1.58,0,[0,0,.45]);mesh(g,new T.BoxGeometry(.4,.03,.4),rf,.17,1.58,0,[0,0,-.45]);
  mesh(g,new T.BoxGeometry(.7,.04,.36),wd,0,1.08,.03);
  var hd=[];[-.2,0,.2].forEach(function(x,i){
    mesh(g,new T.CircleGeometry(.07,12),dk,x,1.3,.152);
    var p=new T.Group();p.position.set(x,1.3,.12);g.add(p);
    mesh(p,new T.SphereGeometry(.055,8,7),pg,0,0,.02);mesh(p,new T.SphereGeometry(.04,7,6),nk,0,-.03,0);
    mesh(p,new T.ConeGeometry(.014,.04,5),bk,0,-.005,.085,[PI/2,0,0]);
    mesh(p,new T.SphereGeometry(.01,5,4),ey,.028,.012,.06);mesh(p,new T.SphereGeometry(.01,5,4),ey,-.028,.012,.06);
    hd.push({p:p,ph:i*2.1});});
  var k0=0;
  C.items.a109_dovecote=function(){k0=now()+2800;C.sfx('chat');C.toast('🕊️ כל שלוש היונים מוציאות ראש, מגרגרות יחד וחוזרות פנימה. בתוך אחד התאים תקוע פתק: "יונה אחת לא עושה חנוכה, שלוש כן".');tone(330,.12,'sine',.03);tone(300,.12,'sine',.03,.15);tone(340,.14,'sine',.03,.32);tone(310,.14,'sine',.03,.5);};
  hit('a109_dovecote',2.2,1.2,-51.05,.5);
  ANI.push(function(t){if(!near(2.2,-51.05))return;var q=k0>now(),e=q?1-(k0-now())/2800:0;
    hd.forEach(function(h,i){var c=Math.sin(t*.5+h.ph),out=q?Math.min(1,Math.min(e*6,(1-e)*5)):Math.max(0,c*1.2-.55);
      h.p.position.z=.07+out*.1;h.p.position.y=1.3+(q?Math.sin(t*12+i)*.012*out:0);h.p.rotation.x=out*Math.sin(t*(q?10:3)+h.ph)*.2;h.p.visible=out>.02;});});
  feat('dovecote','attic_loft');
})();

/* 4. הגניזה: חוות נמלים בין שתי זכוכיות; לחיצה מעוררת את הנמלים ומפילה פירור */
(function(){
  var g=grp(4.2,0,-36.75,PI);
  var wd=M(0x6a4a2a,.85),sd=M(0xb08a58,.95),dk=M(0x3a2a1a,.95),ant=M(0x1a1410,.7),cr=M(0xf0d890,.8);
  var gl=new T.MeshStandardMaterial({color:0xcfe8f0,roughness:.1,transparent:true,opacity:.18,depthWrite:false});
  mesh(g,new T.BoxGeometry(.7,.05,.22),wd,0,.025,0);
  mesh(g,new T.BoxGeometry(.04,.55,.2),wd,-.33,.3,0);mesh(g,new T.BoxGeometry(.04,.55,.2),wd,.33,.3,0);
  mesh(g,new T.BoxGeometry(.7,.04,.2),wd,0,.58,0);
  mesh(g,new T.BoxGeometry(.62,.42,.1),sd,0,.28,0);
  [[-.1,.4,.36,.03],[-.1,.3,.03,.2],[-.1,.19,.3,.03],[.2,.3,.03,.24],[.05,.42,.36,.03],[.2,.19,.2,.03]].forEach(function(a){mesh(g,new T.BoxGeometry(a[2],a[3],.105),dk,a[0],a[1],0);});
  mesh(g,new T.BoxGeometry(.64,.46,.01),gl,0,.28,.07);mesh(g,new T.BoxGeometry(.64,.46,.01),gl,0,.28,-.07);
  var ants=[];for(var i=0;i<6;i++){var a=mesh(g,new T.SphereGeometry(.014,5,4),ant,0,.3,.058);a.scale.set(1.6,1,1);ants.push(a);}
  var crumb=mesh(g,new T.SphereGeometry(.016,5,4),cr,0,.5,.058);crumb.visible=false;
  var k0=0;
  var P=[[-.27,.4],[-.1,.4],[-.1,.3],[-.1,.19],[.05,.19],[.2,.19],[.2,.3],[.2,.42],[.05,.42],[-.1,.42]];
  C.items.a109_antfarm=function(){k0=now()+3200;C.sfx('chat');C.toast('🐜 הנמלים נחפזות במנהרות ומגלגלות פירור סופגנייה. בצד הזכוכית מודבק פתק: "גם הקטנות יודעות לעבוד בצוות".');tone(1200,.04,'square',.01);tone(1400,.04,'square',.01,.1);tone(1300,.04,'square',.01,.2);};
  hit('a109_antfarm',4.2,.4,-36.75,.4);
  ANI.push(function(t){if(!near(4.2,-36.75))return;var q=k0>now(),e=q?1-(k0-now())/3200:0,sp=q?3.2:.7;
    for(var i=0;i<6;i++){var u=((t*sp*.12+i/6)%1)*P.length,k=Math.floor(u),f=u-k,A=P[k],Bp=P[(k+1)%P.length];
      ants[i].position.x=A[0]+(Bp[0]-A[0])*f;ants[i].position.y=A[1]+(Bp[1]-A[1])*f;ants[i].rotation.z=Math.atan2(Bp[1]-A[1],Bp[0]-A[0]);}
    crumb.visible=q;if(q){crumb.position.y=.52-e*.3;crumb.position.x=Math.sin(e*8)*.02;}});
  feat('antfarm','attic_genizah');
})();
}catch(e){console.warn('r109_attic',e);}
});
