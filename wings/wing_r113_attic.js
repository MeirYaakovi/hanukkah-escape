/* wing_r113_attic: ריצה 113. 2 משחקים (פעמוני המדרגה attic_stairs, מגילת האי-שוויונות attic_secret) + 4 עצמים (סוס נדנדה במחסן, ארגז חיפושיות באולם החנוכה, יונת דואר בלול, קן חסידה על ארובה בגג). 50/50 מול הקיים, CASTLE.r113force כופה, CASTLE.r113games[id]. */
addWing('r113_attic', function(C){
try{
var T=C.THREE,FY=7.2,PI=Math.PI;
C.feat=C.feat||[];
function reg(k,room){C.feat['attic_r113_'+k]=room;}
var G=new T.Group();G.position.set(0,FY,0);C.scene.add(G);G.visible=false;G.userData.r113=1;G.userData.noCull=true;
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
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function head(box,title,sub){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;text-align:center;margin:4px 0',title,box);el('div','font-size:14px;opacity:.85;text-align:center;margin-bottom:8px;line-height:1.4',sub,box);return el('div','text-align:center;font-size:15px;min-height:22px;margin:6px 0',null,box);}
var BT='border-radius:12px;border:2px solid rgba(255,255,255,.25);color:#fff;cursor:pointer;touch-action:manipulation;padding:0;';
function feat(k,room){reg(k,room);C.feats=C.feats||[];C.feats.push('r113:attic-'+k);}
function game(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var f=function(box,done){if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}
    var g=last={dead:false,won:false,tm:[]};
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r113force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  f.roomId=id;f.isR24=true;f.isR113=true;f.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=f;(C.r113games=C.r113games||{})[id]=f;C.feats=C.feats||[];C.feats.push('r113:attic:'+key);reg(key,id);
}

/* משחק 1. גרם המדרגות: "פעמוני המדרגה" - פענוח קוד: 4 פעמונים בצבעים שונים מתוך 5; אחרי כל ניחוש מקבלים כמה במקום הנכון וכמה בצבע נכון אך במקום אחר */
game('attic_stairs',"game_bell-code",function(box,g){
  var COL=['#d83a3a','#e8c030','#3aa858','#3a78d8','#9a58c8'],NM=['אדום','צהוב','ירוק','כחול','סגול'],N=4,MAXT=8;
  var code,cur,tries;
  function shuf(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
  function fresh(){code=shuf([0,1,2,3,4]).slice(0,N);cur=[-1,-1,-1,-1];tries=0;}
  fresh();
  head(box,'🔔 פעמוני המדרגה','מאחורי הדלת תלויים ארבעה פעמונים בצבעים שונים, מתוך חמישה צבעים אפשריים. לחצו על פעמון כדי להחליף צבע, ואז "צלצול". ● = צבע נכון במקום נכון. ○ = צבע נכון במקום אחר. אין צבע שחוזר.');
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:24px;direction:rtl',null,box);
  var hist=el('div','display:flex;flex-direction:column;gap:3px;align-items:center;direction:ltr;margin:6px 0;min-height:30px;max-height:210px;overflow-y:auto',null,box);
  var pr=el('div','display:flex;gap:8px;justify-content:center;direction:ltr;margin:8px 0',null,box);
  var bs=[];
  for(var i=0;i<N;i++)(function(i){var b=el('button',BT+'width:54px;height:54px;font-size:24px;background:#2a2418',null,pr);b.onclick=function(){if(g.won)return;cur[i]=(cur[i]+2)%6-1;C.sfx('pick');paint();};bs.push(b);})(i);
  var rg=el('button',BT+'display:block;margin:6px auto;min-width:130px;height:46px;background:#6a4a1a;font-size:16px;font-weight:bold','צלצול',box);
  function paint(){for(var i=0;i<N;i++){var v=cur[i];bs[i].textContent=v<0?'':'🔔';bs[i].style.background=v<0?'#2a2418':COL[v];bs[i].title=v<0?'':NM[v];}}
  function score(a){var x=0,o=0,i;for(i=0;i<N;i++){if(a[i]===code[i])x++;else if(code.indexOf(a[i])>=0)o++;}return [x,o];}
  function row(a,s){var r=el('div','display:flex;gap:6px;align-items:center',null,hist);a.forEach(function(v){el('span','width:22px;height:22px;border-radius:50%;background:'+COL[v]+';border:1px solid #0006',null,r);});el('span','font-size:18px;letter-spacing:2px;color:#ffe9b0;min-width:80px;text-align:left;margin-left:6px','●'.repeat(s[0])+'○'.repeat(s[1])+(s[0]+s[1]?'':'—'),r);hist.scrollTop=9999;}
  function submit(){
    if(g.won)return;
    if(cur.some(function(v){return v<0;})){st.textContent='צבעו את כל ארבעת הפעמונים.';return;}
    if(new Set(cur).size<N){st.textContent='אין צבע שחוזר פעמיים.';C.sfx('bad');return;}
    var s=score(cur);tries++;row(cur.slice(),s);
    if(s[0]===N){g.win('ארבעת הפעמונים צלצלו יחד, והמנגינה פתחה את הדלת.');return;}
    C.sfx('bad');st.textContent='ניסיון '+tries+' מתוך '+MAXT;
    if(tries>=MAXT){st.textContent='הפעמונים התבלבלו. הקוד התחלף, נסו שוב.';hist.textContent='';fresh();paint();}
  }
  rg.onclick=submit;
  g.solve=function(){cur=code.slice();paint();submit();};
  paint();
});

/* משחק 2. מחבוא המקבים: "מגילת האי-שוויונות" - פוטושיקי 4x4: ספרות 1-4 בכל שורה ועמודה פעם אחת, ובין משבצות סימני גדול/קטן */
game('attic_secret',"game_inequality-scroll",function(box,g){
  var N=4,sol,gv,hc,vc,cur,els=[];
  function shuf(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
  function gen(){var p=shuf([1,2,3,4]),r=shuf([0,1,2,3]),c=shuf([0,1,2,3]),i,j;sol=[];for(i=0;i<N;i++){sol.push([]);for(j=0;j<N;j++)sol[i].push(p[(r[i]+c[j])%4]);}
    hc=[];vc=[];for(i=0;i<N;i++){hc.push([0,0,0]);vc.push([0,0,0,0]);}
    var cand=[];for(i=0;i<N;i++)for(j=0;j<N;j++){if(j<N-1)cand.push(['h',i,j]);if(i<N-1)cand.push(['v',i,j]);}
    shuf(cand).slice(0,9).forEach(function(c){if(c[0]==='h')hc[c[1]][c[2]]=sol[c[1]][c[2]]<sol[c[1]][c[2]+1]?1:-1;else vc[c[1]][c[2]]=sol[c[1]][c[2]]<sol[c[1]+1][c[2]]?1:-1;});
    gv=[];for(i=0;i<N;i++)gv.push([0,0,0,0]);shuf([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15]).slice(0,3).forEach(function(k){gv[(k/4)|0][k%4]=1;});}
  gen();
  function reset(){cur=sol.map(function(r,i){return r.map(function(v,j){return gv[i][j]?v:0;});});}
  reset();
  head(box,'📜 מגילת האי-שוויונות','בכל שורה ובכל עמודה מופיעות הספרות 1 עד 4 פעם אחת. החץ שבין שתי משבצות מצביע אל הספרה הקטנה יותר. לחצו על משבצת כדי להחליף ספרה. משבצות כהות-זהובות כבר נתונות.');
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:24px;direction:rtl',null,box);
  var gr=el('div','display:grid;grid-template-columns:48px 24px 48px 24px 48px 24px 48px;grid-template-rows:48px 24px 48px 24px 48px 24px 48px;gap:0;justify-content:center;direction:ltr;margin:8px 0',null,box);
  function cc(t){return el('div','display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:bold;color:#ffe9b0',t,gr);}
  for(var i=0;i<N;i++){
    for(var j=0;j<N;j++){(function(i,j){var b=el('button',BT+'width:46px;height:46px;font-size:22px;font-weight:bold;background:#2a2418;margin:1px',null,gr);b.onclick=function(){if(g.won||gv[i][j])return;cur[i][j]=(cur[i][j]+1)%5;C.sfx('pick');paint();chk();};els.push(b);})(i,j);
      if(j<N-1)cc(hc[i][j]===1?'◀':hc[i][j]===-1?'▶':'');}
    if(i<N-1){for(j=0;j<N;j++){cc(vc[i][j]===1?'▲':vc[i][j]===-1?'▼':'');if(j<N-1)cc('');}}
  }
  var rs=el('button',BT+'display:block;margin:6px auto;min-width:110px;height:44px;background:#3a3a6a;font-size:15px','התחל מחדש',box);
  function paint(){for(var i=0;i<N;i++)for(var j=0;j<N;j++){var b=els[i*N+j],v=cur[i][j];b.textContent=v?v:'';b.style.background=gv[i][j]?'#5a4a2a':v?'#4a3a1a':'#2a2418';b.style.color=gv[i][j]?'#fff':'#e8b050';}}
  function chk(){
    var i,j,full=cur.every(function(r){return r.every(function(v){return v>0;});});if(!full){st.textContent='';return;}
    var ok=true;for(i=0;i<N;i++){var rw=cur[i],col=cur.map(function(x){return x[i];});if(rw.slice().sort().join()!=='1,2,3,4'||col.slice().sort().join()!=='1,2,3,4')ok=false;
      for(j=0;j<N-1;j++){if(hc[i][j]===1&&!(cur[i][j]<cur[i][j+1]))ok=false;if(hc[i][j]===-1&&!(cur[i][j]>cur[i][j+1]))ok=false;}}
    for(i=0;i<N-1;i++)for(j=0;j<N;j++){if(vc[i][j]===1&&!(cur[i][j]<cur[i+1][j]))ok=false;if(vc[i][j]===-1&&!(cur[i][j]>cur[i+1][j]))ok=false;}
    if(ok){g.win('המגילה נקראה עד הסוף. המחבוא נפתח.');}else{C.sfx('bad');st.textContent='משהו לא מסתדר: בדקו חזרות וחצים.';}}
  rs.onclick=function(){if(g.won)return;reset();paint();st.textContent='הלוח נוקה.';};
  g.solve=function(){cur=sol.map(function(r){return r.slice();});paint();chk();if(!g.won)g.win('נפתר.');};
  paint();
});

/* 1. המחסן: סוס נדנדה מעץ בגודל ילד; לחיצה מנדנדת אותו בעדינות */
(function(){
  var g=grp(-5.9,0,-40.3,0),i;
  var wd=M(0xa06a38,.7),rk=M(0x6a4422,.75),mn=M(0x1c1612,.9),sd=M(0x8a2020,.7),wh=M(0xe8dcc0,.5);
  var p=new T.Group();p.position.y=.5;g.add(p);
  var rg=new T.TorusGeometry(.5,.018,6,22,PI);
  [-1,1].forEach(function(s){var r=mesh(p,rg,rk,0,0,s*.13,[0,0,PI]);r.position.y=0;});
  mesh(p,new T.BoxGeometry(.78,.2,.24),wd,0,.1,0);
  mesh(p,new T.BoxGeometry(.3,.04,.2),sd,-.04,.23,0);
  var lg=new T.CylinderGeometry(.024,.03,.5,6);
  [[-.3,-1],[-.3,1],[.3,-1],[.3,1]].forEach(function(q){mesh(p,lg,wd,q[0]*.85,-.13,q[1]*.13,[0,0,q[0]>0?-.12:.12]);});
  mesh(p,new T.BoxGeometry(.13,.44,.14),wd,.4,.38,0,[0,0,-.45]);
  mesh(p,new T.BoxGeometry(.3,.14,.13),wd,.56,.58,0,[0,0,-.15]);
  mesh(p,new T.BoxGeometry(.04,.3,.05),mn,.33,.52,0,[0,0,-.45]);
  [-1,1].forEach(function(s){mesh(p,new T.ConeGeometry(.03,.09,5),wd,.4,.7,s*.045);mesh(p,new T.SphereGeometry(.02,6,5),M(0x111111,.4),.62,.62,s*.066);mesh(p,new T.CylinderGeometry(.012,.012,.17,5),wh,.36,.24,s*.13,[PI/2,0,0]);});
  mesh(p,new T.CylinderGeometry(.02,.012,.3,6),mn,-.42,.15,0,[0,0,.9]);
  var k0=0;
  C.items.a113_rockhorse=function(){k0=now()+3400;C.sfx('chat');C.toast('🐴 סוס הנדנדה מתנדנד קדימה ואחורה וחורק. בתוך האוכף תקוע פתק ישן: "הגיע הזמן לגדול, אבל לא מהר מדי".');tone(220,.18,'triangle',.03);tone(196,.2,'triangle',.03,.45);tone(220,.18,'triangle',.03,.9);};
  hit("a113_rockhorse",-5.9,.6,-40.3,.6);
  ANI.push(function(t){var e=k0>now()?(k0-now())/3400:0,a=e*.28*Math.sin((1-e)*3400/1000*5.2);p.rotation.z=a;p.position.x=-a*.5;});
  feat('rockhorse','attic_store');
})();

/* 2. אולם החנוכה: ארגז חיפושיות ממוסגר על הקיר הערבי, חיפושית ירוקה מנענעת רגליים ומנורת הזכוכית נוצצת בלחיצה */
(function(){
  var g=grp(-2.6,1.95,-41.3,PI/2),i;
  var fr=M(0x4a2a14,.7),bk=M(0xe8dcb8,.9),pn=M(0x9a9a9a,.4,.8),gs=new T.MeshStandardMaterial({color:0xcfe4ee,roughness:.05,transparent:true,opacity:.18,depthWrite:false});
  mesh(g,new T.BoxGeometry(.52,.04,.05),fr,0,.17,.025);mesh(g,new T.BoxGeometry(.52,.04,.05),fr,0,-.17,.025);
  mesh(g,new T.BoxGeometry(.04,.38,.05),fr,-.24,0,.025);mesh(g,new T.BoxGeometry(.04,.38,.05),fr,.24,0,.025);
  mesh(g,new T.BoxGeometry(.46,.32,.01),bk,0,0,.006);
  var gl=mesh(g,new T.PlaneGeometry(.46,.32),gs,0,0,.045);
  var bg=new T.SphereGeometry(.03,8,6);
  var cols=[0x1a3a2a,0x6a2a10,0x1a1a2a,0x2a5a3a,0x8a5a10,0x3a1a1a];
  var bt=[];
  for(i=0;i<6;i++){var bx=-.15+(i%3)*.15,by=.07-((i/3)|0)*.14;
    var o=mesh(g,bg,M(cols[i],.35,.3),bx,by,.025);o.scale.set(.8,1.35,.45);o.rotation.z=(i%2?.15:-.2);bt.push(o);
    mesh(g,new T.BoxGeometry(.075,.004,.004),pn,bx,by,.024);mesh(g,new T.CylinderGeometry(.002,.002,.03,4),pn,bx,by,.012,[PI/2,0,0]);}
  var k0=0;
  C.items.a113_beetles=function(){k0=now()+2600;C.sfx('chat');C.toast('🪲 אחת החיפושיות בארגז מנענעת רגליים וממצמצת. תווית קטנה בפינה: "נאסף בעליית הגג, ללא רשות".');tone(900,.04,'square',.012);tone(1100,.04,'square',.012,.1);tone(900,.04,'square',.012,.2);};
  hit('a113_beetles',-2.45,1.95,-41.3,.45);
  ANI.push(function(t){var q=k0>now(),e=q?(k0-now())/2600:0;bt[3].rotation.z=-.2+(q?Math.sin(t*22)*.18*Math.min(1,e*4):0);bt[3].position.y=.07-.14+(q?Math.sin(t*15)*.004:0);gl.material.opacity=.18+(q?Math.max(0,Math.sin(t*5))*.15:0);});
  feat('beetles','attic_main');
})();

/* 3. הלול: יונת דואר על מוט עם קפסולת פתק ברגל; לחיצה: ציוץ, פרישת כנף */
(function(){
  var g=grp(-0.4,0,-48.5,PI),i;
  var wd=M(0x6a4422,.75),gy=M(0x8a94a6,.85),dk=M(0x5a6476,.85),gn=M(0x4a9a7a,.5),bk=M(0xd8a040,.6),rd=M(0xa02828,.6);
  mesh(g,new T.CylinderGeometry(.14,.17,.04,12),wd,0,.02,0);
  mesh(g,new T.CylinderGeometry(.022,.028,.95,8),wd,0,.5,0);
  mesh(g,new T.BoxGeometry(.4,.03,.04),wd,0,.98,0);
  var b=new T.Group();b.position.set(0,1.13,0);g.add(b);
  var bd=mesh(b,new T.SphereGeometry(.1,10,8),gy,0,0,0);bd.scale.set(.8,.85,1.3);
  mesh(b,new T.SphereGeometry(.06,8,6),gn,0,.07,.07);
  var tl=mesh(b,new T.BoxGeometry(.1,.015,.16),dk,0,-.03,-.17,[.35,0,0]);
  var wL=new T.Group();wL.position.set(-.07,.02,0);b.add(wL);var wR=new T.Group();wR.position.set(.07,.02,0);b.add(wR);
  var wg=new T.SphereGeometry(.09,8,6);var w1=mesh(wL,wg,dk,-.02,0,-.03);w1.scale.set(.25,.7,1.2);var w2=mesh(wR,wg,dk,.02,0,-.03);w2.scale.set(.25,.7,1.2);
  var hd=new T.Group();hd.position.set(0,.11,.1);b.add(hd);
  var h=mesh(hd,new T.SphereGeometry(.05,10,8),gy,0,.02,.02);
  mesh(hd,new T.ConeGeometry(.012,.04,5),bk,0,.01,.075,[PI/2,0,0]);
  [-1,1].forEach(function(s){mesh(hd,new T.SphereGeometry(.01,5,4),new T.MeshBasicMaterial({color:0xe07020}),s*.035,.035,.045);mesh(b,new T.CylinderGeometry(.006,.006,.08,4),rd,s*.03,-.12,.02);});
  mesh(b,new T.CylinderGeometry(.012,.012,.05,6),M(0xb8892a,.4,.6),.03,-.1,.02,[0,0,PI/2]);
  var k0=0;
  C.items.a113_pigeon=function(){k0=now()+2800;C.sfx('chat');C.toast('🕊️ יונת הדואר מתנפחת, פורשת כנף וגורגרת. בקפסולה שעל רגלה פתק: "למי שקורא: הטירה גדולה מכפי שנראה".');tone(500,.12,'sine',.03);tone(430,.12,'sine',.03,.16);tone(500,.16,'sine',.03,.34);};
  hit('a113_pigeon',-0.4,1.1,-48.5,.5);
  ANI.push(function(t){var e=k0>now()?(k0-now())/2800:0,q=e>0;
    hd.position.z=.1+Math.max(0,Math.sin(t*(q?9:3)))*.03;hd.rotation.z=q?Math.sin(t*7)*.25:Math.sin(t*.9)*.08;
    var f=q?Math.min(1,e*4)*Math.sin(t*14)*.5+.3:0;wL.rotation.z=f;wR.rotation.z=-f;b.scale.setScalar(1+(q?.08:0));});
  feat('pigeon','attic_loft');
})();

/* 4. הגג: ארובת לבנים עם קן חסידה; החסידה מפטפטת במקור בלחיצה ובמצב רגיל מסובבת את הראש לאט */
(function(){
  var g=grp(11.2,3,-48.9,-PI/2),i;
  var br=M(0x9a4a32,.9),cp=M(0x6a6a6a,.8),ns=M(0x6a4a24,.95),wh=M(0xf4f2ec,.85),bl=M(0x1a1a1e,.7),rd=M(0xd8321e,.5);
  mesh(g,new T.BoxGeometry(.44,1.0,.44),br,0,.5,0);mesh(g,new T.BoxGeometry(.52,.07,.52),cp,0,1.03,0);
  var nest=mesh(g,new T.SphereGeometry(.3,12,8),ns,0,1.1,0);nest.scale.set(1,.3,1);
  for(i=0;i<8;i++){var a=i*.785;mesh(g,new T.CylinderGeometry(.012,.012,.3,4),ns,Math.cos(a)*.27,1.14,Math.sin(a)*.27,[Math.sin(a)*1.1,0,-Math.cos(a)*1.1]);}
  [-1,1].forEach(function(s){mesh(g,new T.CylinderGeometry(.012,.012,.4,5),rd,s*.05,1.34,0);});
  var bd=new T.Group();bd.position.set(0,1.62,0);g.add(bd);
  var bo=mesh(bd,new T.SphereGeometry(.15,10,8),wh,0,0,0);bo.scale.set(.8,.85,1.5);
  [-1,1].forEach(function(s){var w=mesh(bd,new T.BoxGeometry(.03,.12,.28),bl,s*.11,-.03,-.06,[0,0,s*.12]);});
  mesh(bd,new T.BoxGeometry(.1,.04,.14),bl,0,-.02,-.26,[.3,0,0]);
  var nk=new T.Group();nk.position.set(0,.08,.15);bd.add(nk);
  mesh(nk,new T.CylinderGeometry(.03,.04,.34,7),wh,0,.16,0,[-.2,0,0]);
  var hd=new T.Group();hd.position.set(0,.34,.03);nk.add(hd);
  mesh(hd,new T.SphereGeometry(.05,8,6),wh,0,0,0);
  var up=mesh(hd,new T.ConeGeometry(.02,.28,5),rd,0,-.005,.16,[PI/2,0,0]);
  var lw=mesh(hd,new T.ConeGeometry(.016,.26,5),rd,0,-.025,.15,[PI/2+.0,0,0]);
  mesh(hd,new T.SphereGeometry(.009,5,4),bl,.035,.015,.03);mesh(hd,new T.SphereGeometry(.009,5,4),bl,-.035,.015,.03);
  var k0=0;
  C.items.a113_stork=function(){k0=now()+3200;C.sfx('chat');C.toast('🦩 החסידה זורקת את הראש לאחור ומקשקשת במקור כמו רעשן. בקן מונח חוט ישן וכפתור: "גם חסידות אוספות דברים".');tone(1000,.04,'square',.012);tone(1000,.04,'square',.012,.09);tone(1000,.04,'square',.012,.18);tone(1000,.04,'square',.012,.27);};
  hit("a113_stork",11.2,4.5,-48.9,.5);
  ANI.push(function(t){var q=k0>now(),e=q?(k0-now())/3200:0,b=q?Math.min(1,e*4):0;
    nk.rotation.x=-.6*b;hd.rotation.x=q?.8*b:0;lw.rotation.x=PI/2+(q?Math.max(0,Math.sin(t*26))*.25*b:0);
    bd.rotation.y=Math.sin(t*.4)*.5;});
  feat('stork','attic_roof');
})();
}catch(e){console.warn('r113_attic',e);}
});
