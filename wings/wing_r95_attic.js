/* wing_r95_attic: ריצה 95. 2 משחקים (חמישה נרות attic_hall, פינוי המזחלת attic_roof) + 4 עצמים (עכביש באולם הכניסה, סוס נדנדה בלול, אורריי במצפה, תיבת אוצר בחדר הסודי). 50/50 מול הקיים, CASTLE.r95force כופה, CASTLE.r95games[id]. */
addWing('r95_attic', function(C){
try{
var T=C.THREE,FY=7.2,PI=Math.PI;
C.feat=C.feat||[];
function reg(k,room){C.feat['attic_r95_'+k]=room;}
var G=new T.Group();G.position.set(0,FY,0);C.scene.add(G);G.visible=false;G.userData.r95=1;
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
function feat(k,room){reg(k,room);C.feats=C.feats||[];C.feats.push('r95:attic-'+k);}
function game(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var f=function(box,done){if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}
    var g=last={dead:false,won:false,tm:[]};
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r95force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  f.roomId=id;f.isR24=true;f.isR95=true;f.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=f;(C.r95games=C.r95games||{})[id]=f;C.feats=C.feats||[];C.feats.push('r95:attic:'+key);reg(key,id);
}




/* משחק 1. אולם הכניסה: "חמישה נרות" - מניחים נר אחד בכל שורה, עמודה ואזור צבע; אף שני נרות לא נוגעים (גם באלכסון) */
game('attic_hall','game_five-candles',function(box,g){
  var N=5,COLS=['#7a3a3a','#3a6a4a','#3a4a7a','#8a7a2a','#6a3a7a'],reg_,sol,put,cs=[],i;
  head(box,'🕯️ חמישה נרות','הניחו נר אחד בכל שורה, אחד בכל עמודה ואחד בכל אזור צבעוני. שני נרות לא יכולים לגעת זה בזה, גם לא בפינה. לחיצה נוספת מסירה נר.');
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:40px;direction:rtl;line-height:1.4',null,box);
  var gr=el('div','display:grid;grid-template-columns:repeat(5,52px);gap:3px;justify-content:center;direction:ltr;margin:8px 0',null,box);
  for(i=0;i<N*N;i++)(function(k){var c=el('button',BT+'width:52px;height:52px;font-size:26px',null,gr);c.onclick=function(){tap(k);};cs.push(c);})(i);
  function gen(){var p,ok;do{p=[0,1,2,3,4].sort(function(){return Math.random()-.5;});ok=true;for(var r=0;r<N-1;r++)if(Math.abs(p[r]-p[r+1])<2)ok=false;}while(!ok);
    reg_=[];for(var k=0;k<N*N;k++)reg_.push(-1);sol=p;p.forEach(function(c,r){reg_[r*N+c]=r;});
    var left=N*N-N,guard=0;while(left>0&&guard++<999){var k2=Math.floor(Math.random()*N*N);if(reg_[k2]>=0)continue;var x=k2%N,y=Math.floor(k2/N),nb=[];
      if(x>0)nb.push(reg_[k2-1]);if(x<N-1)nb.push(reg_[k2+1]);if(y>0)nb.push(reg_[k2-N]);if(y<N-1)nb.push(reg_[k2+N]);nb=nb.filter(function(v){return v>=0;});
      if(nb.length){reg_[k2]=nb[Math.floor(Math.random()*nb.length)];left--;}}
    put={};paint('הניחו נרות לפי הכללים.');}
  function paint(msg){for(var k=0;k<N*N;k++){cs[k].style.background=COLS[reg_[k]];cs[k].textContent=put[k]?'🕯️':'';}st.textContent=msg;}
  function check(){var ks=Object.keys(put).map(Number),rows={},cols={},rg={},bad=null;
    ks.forEach(function(k){var r=Math.floor(k/N),c=k%N;if(rows[r])bad='שני נרות באותה שורה.';if(cols[c])bad='שני נרות באותה עמודה.';if(rg[reg_[k]])bad='שני נרות באותו אזור צבע.';rows[r]=cols[c]=rg[reg_[k]]=1;});
    for(var a=0;a<ks.length;a++)for(var b=a+1;b<ks.length;b++){var dr=Math.abs(Math.floor(ks[a]/N)-Math.floor(ks[b]/N)),dc=Math.abs(ks[a]%N-ks[b]%N);if(dr<2&&dc<2)bad='שני נרות נוגעים זה בזה.';}
    return {bad:bad,n:ks.length};}
  function tap(k){if(g.won)return;if(put[k])delete put[k];else put[k]=1;C.sfx('pick');var c=check();
    if(c.n===N&&!c.bad){paint('');g.win('חמשת הנרות דולקים בסדר מושלם. האולם מואר.');return;}
    paint(c.bad?c.bad+' נרות על הלוח: '+c.n:'נרות על הלוח: '+c.n+' מתוך '+N+'.');}
  g.solve=function(){g.win('הנרות הונחו.');};
  gen();
});

/* משחק 2. הגג: "פינוי המזחלת" - חניון הזזה; מחלצים את המזחלת האדומה אל הקצה הימני. נוגעים ברכב ואז במשבצת פנויה לאורכו */
game('attic_roof','game_sleigh-jam',function(box,g){
  var N=6,CS=46,cars,sel=-1,moves=0,best=0,bd,cEls=[],PAL=['#3a6aa0','#3a8a5a','#c8a02a','#7a4a8a','#2a8a8a','#8a5a3a','#6a7a3a','#aa5a7a'];
  head(box,'🛷 פינוי המזחלת','המזחלת האדומה חייבת לצאת מהצד הימני של הגג. נוגעים בעגלה כדי לבחור אותה, ואז במשבצת פנויה באותה שורה או עמודה כדי להזיז אותה. עגלות זזות רק לאורכן.');
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:40px;direction:rtl;line-height:1.4',null,box);
  bd=el('div','position:relative;width:'+(N*CS)+'px;height:'+(N*CS)+'px;margin:8px auto;background:#2a2a3a;border-radius:8px;direction:ltr;touch-action:manipulation',null,box);
  el('div','position:absolute;right:-6px;top:'+(2*CS+8)+'px;width:6px;height:'+(CS-16)+'px;background:#ffe9b0;border-radius:3px',null,bd);
  var rs=el('button',BT+'display:block;margin:6px auto;min-width:110px;height:40px;background:#3a3a6a;font-size:15px','התחל מחדש',box);
  function occ(skip){var o={};cars.forEach(function(c,i){if(i===skip)return;for(var j=0;j<c.len;j++)o[(c.r+(c.h?0:j))*N+c.c+(c.h?j:0)]=1;});return o;}
  function maxFree(i,dir){var c=cars[i],o=occ(i),n=0;for(;;){var s=n+1,r=c.r+(c.h?0:(dir>0?c.len-1+s:-s)),cc=c.c+(c.h?(dir>0?c.len-1+s:-s):0);if(r<0||cc<0||r>=N||cc>=N||o[r*N+cc])break;n++;}return n;}
  function key(a){return a.map(function(c){return c.h?c.c:c.r;}).join(',');}
  function solveBFS(){var start=cars.map(function(c){return {r:c.r,c:c.c,len:c.len,h:c.h};}),seen={},q=[{s:start,p:[]}],qi=0;seen[key(start)]=1;
    while(qi<q.length&&qi<40000){var cur=q[qi++],s=cur.s;if(s[0].c===N-2)return cur.p;
      var o={};s.forEach(function(c,i){for(var j=0;j<c.len;j++)o[(c.r+(c.h?0:j))*N+c.c+(c.h?j:0)]=i+1;});
      for(var i=0;i<s.length;i++){var c=s[i];for(var d=-1;d<=1;d+=2){for(var n=1;;n++){var r=c.r+(c.h?0:(d>0?c.len-1+n:-n)),cc=c.c+(c.h?(d>0?c.len-1+n:-n):0);if(r<0||cc<0||r>=N||cc>=N||(o[r*N+cc]&&o[r*N+cc]!==i+1))break;
        var ns=s.map(function(x){return {r:x.r,c:x.c,len:x.len,h:x.h};});if(c.h)ns[i].c+=d*n;else ns[i].r+=d*n;var k=key(ns);if(!seen[k]){seen[k]=1;q.push({s:ns,p:cur.p.concat([[i,ns[i].c,ns[i].r]])});}}}}}
    return null;}
  function gen(){var tries=0,p;
    do{cars=[{r:2,c:4,len:2,h:true}];var o=occ(-1),a=0;
      while(cars.length<9&&a++<80){var h=Math.random()<.5,len=Math.random()<.3?3:2,r=Math.floor(Math.random()*(h?N:N-len+1)),c=Math.floor(Math.random()*(h?N-len+1:N)),ok=true,cells=[];
        for(var j=0;j<len;j++){var k=(r+(h?0:j))*N+c+(h?j:0);if(o[k])ok=false;cells.push(k);}
        if(ok&&h&&r===2)ok=false;
        if(ok){cells.forEach(function(k){o[k]=1;});cars.push({r:r,c:c,len:len,h:h});}}
      for(var s=0;s<120;s++){var i=Math.floor(Math.random()*cars.length),d=Math.random()<.5?-1:1,m=maxFree(i,d);if(m>0){var n=1+Math.floor(Math.random()*m);if(cars[i].h)cars[i].c+=d*n;else cars[i].r+=d*n;}}
      p=cars[0].c<=1?solveBFS():null;}while((!p||p.length<4)&&tries++<40);
    best=p?p.length:0;sel=-1;moves=0;build('הזיזו עגלות ופנו את הדרך. פתרון קצר קיים ב-'+best+' מהלכים.');}
  var init=null;
  function build(msg){bd.querySelectorAll('.car').forEach(function(e){e.remove();});cEls=[];
    cars.forEach(function(c,i){var e=el('div','position:absolute;border-radius:9px;box-sizing:border-box;border:3px solid rgba(255,255,255,.35);display:flex;align-items:center;justify-content:center;font-size:20px;transition:left .15s,top .15s;pointer-events:none',i===0?'🛷':'',bd);e.className='car';
      e.style.width=(c.h?c.len*CS:CS)-6+'px';e.style.height=(c.h?CS:c.len*CS)-6+'px';e.style.background=i===0?'#c0302a':PAL[(i-1)%PAL.length];cEls.push(e);});
    paint(msg);}
  function paint(msg){cars.forEach(function(c,i){var e=cEls[i];e.style.left=c.c*CS+3+'px';e.style.top=c.r*CS+3+'px';e.style.borderColor=i===sel?'#ffe9b0':'rgba(255,255,255,.35)';e.style.boxShadow=i===sel?'0 0 10px #ffe9b0':'none';});st.textContent=msg;}
  bd.onclick=function(ev){if(g.won)return;var rc=bd.getBoundingClientRect(),c=Math.floor((ev.clientX-rc.left)/rc.width*N),r=Math.floor((ev.clientY-rc.top)/rc.height*N);if(c<0||r<0||c>=N||r>=N)return;
    var o={};cars.forEach(function(q,i){for(var j=0;j<q.len;j++)o[(q.r+(q.h?0:j))*N+q.c+(q.h?j:0)]=i+1;});
    var at=o[r*N+c];if(at){sel=at-1;C.sfx('pick');paint('נבחרה עגלה. הקישו על משבצת פנויה לאורכה.');return;}
    if(sel<0){paint('בחרו עגלה קודם.');return;}
    var cr=cars[sel];if(cr.h?r!==cr.r:c!==cr.c){C.sfx('bad');paint('העגלה זזה רק לאורכה: באותה '+(cr.h?'שורה':'עמודה')+'.');return;}
    var t=cr.h?c:r,cur=cr.h?cr.c:cr.r,d=t<cur?-1:1,dist=d<0?cur-t:t-(cur+cr.len-1);if(dist<=0)return;
    if(dist>maxFree(sel,d)){C.sfx('bad');paint('משהו חוסם את הדרך.');return;}
    if(cr.h)cr.c+=d*dist;else cr.r+=d*dist;moves++;C.sfx('pick');
    if(cars[0].c===N-2){paint('');g.win('המזחלת האדומה יצאה מהגג ב-'+moves+' מהלכים. הדרך פנויה.');return;}
    paint('מהלכים: '+moves+'. פתרון קצר קיים ב-'+best+'.');};
  rs.onclick=function(){if(g.won||!init)return;cars=init.map(function(c){return {r:c.r,c:c.c,len:c.len,h:c.h};});sel=-1;moves=0;paint('הלוח אופס. מהלכים: 0.');};
  g.solve=function(){g.win('המזחלת יצאה.');};
  gen();init=cars.map(function(c){return {r:c.r,c:c.c,len:c.len,h:c.h};});
});

/* 1. אולם הכניסה: קורי עכביש בפינה ועכביש שיורד על חוט; לחיצה מורידה אותו ואז הוא מטפס חזרה */
(function(){
  var g=grp(2.62,.9,-36.95,-PI/2);g.scale.setScalar(.6);
  var wb=new T.MeshBasicMaterial({color:0xe8e8e8,transparent:true,opacity:.55,depthWrite:false}),i;
  for(i=0;i<4;i++){var l=mesh(g,new T.CylinderGeometry(.004,.004,1.1,3),wb,0,2.1,.01);l.rotation.z=i*PI/4;}
  [.18,.36,.55].forEach(function(r){mesh(g,new T.TorusGeometry(r,.0035,3,10),wb,0,2.1,.01);});
  var th=mesh(g,new T.CylinderGeometry(.003,.003,1,3),wb,.25,0,.03);
  var sp=new T.Group();g.add(sp);sp.position.set(.25,0,.03);
  var bm=M(0x1a1a1a,.6);mesh(sp,new T.SphereGeometry(.035,8,6),bm,0,0,0);mesh(sp,new T.SphereGeometry(.022,8,6),bm,0,.04,0);
  for(i=0;i<3;i++){var lg=mesh(sp,new T.CylinderGeometry(.002,.002,.12,3),bm,0,0,0);lg.rotation.z=.5+i*.35;}
  var k0=0;
  C.items.a95_spider=function(){k0=now()+4200;C.sfx('chat');C.toast('🕷️ העכביש יורד על חוט, מסתכל עליכם בשמונה עיניים ומטפס חזרה. בקורים תלוי פתק זעיר: "שכר דירה: זבוב אחד לחודש".');tone(900,.12,'triangle',.02);tone(700,.2,'triangle',.02,.2);};
  hit('a95_spider',2.45,1.7,-36.95,.45);
  ANI.push(function(t){var q=k0>now(),e=q?1-(k0-now())/4200:0,d=q?Math.sin(Math.min(1,e)*PI):0,y=2.1-.1-d*.9+Math.sin(t*1.5)*.01;
    sp.position.y=y;sp.rotation.z=q?Math.sin(t*5)*.15:0;th.scale.y=2.3-y+.01;th.position.y=(2.3+y)/2;});
  feat('spider','attic_hall');
})();

/* 2. הגג: סוס נדנדה מעץ; לחיצה מנדנדת אותו חזק */
(function(){
  var g=grp(8.8,3,-49.0,-0.5);
  var wd=M(0x8a5a2e,.8),cr=M(0xe8dcc0,.9),rd=M(0xb02a2a,.7),bk=M(0x1a1a1a,.8);
  var rk=new T.Group();g.add(rk);
  [-.14,.14].forEach(function(z){var a=mesh(rk,new T.TorusGeometry(.5,.018,4,16,PI*.5),wd,0,.5,z);a.rotation.z=PI*.75;});
  mesh(rk,new T.BoxGeometry(.7,.02,.04),wd,0,.01,.14);mesh(rk,new T.BoxGeometry(.7,.02,.04),wd,0,.01,-.14);
  var hs=new T.Group();hs.position.set(0,.5,0);rk.add(hs);
  hs.userData.a=1;
  var bo=mesh(hs,new T.SphereGeometry(.17,10,8),cr,0,.12,0);bo.scale.set(1.8,.9,.8);
  [[.22,-.1],[.22,.1],[-.22,-.1],[-.22,.1]].forEach(function(p){mesh(hs,new T.CylinderGeometry(.018,.014,.45,5),wd,p[0],-.08,p[1]).rotation.z=p[0]>0?.12:-.12;});
  mesh(hs,new T.CylinderGeometry(.06,.08,.3,6),cr,.28,.3,0).rotation.z=-.5;
  var hd=mesh(hs,new T.SphereGeometry(.07,8,6),cr,.4,.42,0);hd.scale.set(1.5,.9,.8);
  mesh(hs,new T.ConeGeometry(.02,.06,4),cr,.36,.5,.03);mesh(hs,new T.ConeGeometry(.02,.06,4),cr,.36,.5,-.03);
  mesh(hs,new T.BoxGeometry(.04,.14,.02),bk,.3,.4,0).rotation.z=.4;
  mesh(hs,new T.BoxGeometry(.2,.03,.14),rd,-.02,.26,0);
  mesh(hs,new T.SphereGeometry(.012,5,4),bk,.46,.45,.05);mesh(hs,new T.SphereGeometry(.012,5,4),bk,.46,.45,-.05);
  mesh(hs,new T.CylinderGeometry(.008,.02,.28,4),bk,-.34,.1,0).rotation.z=.5;
  var k0=0;
  C.items.a95_rockhorse=function(){k0=now()+4000;C.sfx('chat');C.toast('🐴 סוס הנדנדה שנשכח על הגג מתנדנד וחורק. על הרצועה חרוט בסכין: "דוד, גיל 6, אסור לאחרים".');tone(210,.2,'sawtooth',.02);tone(190,.2,'sawtooth',.02,.5);tone(210,.2,'sawtooth',.02,1);};
  hit('a95_rockhorse',8.8,3.55,-49.0,.5);
  ANI.push(function(t){var q=k0>now(),e=q?(k0-now())/4000:0;rk.rotation.z=q?Math.sin(t*3.2)*.28*e:Math.sin(t*.7)*.01;});
  feat('rockhorse','attic_roof');
})();

/* 3. המצפה: אורריי (מודל מערכת השמש) תלוי מהתקרה; לחיצה מאיצה את הכוכבים */
(function(){
  var g=grp(7.6,2.15,-44.9,0);
  var br=M(0xb08a3a,.35,.7);
  mesh(g,new T.CylinderGeometry(.003,.003,1.8,3),M(0x333333,.6),0,1.0,0);
  mesh(g,new T.CylinderGeometry(.22,.22,.03,16),br,0,0,0);
  mesh(g,new T.CylinderGeometry(.03,.03,.1,8),br,0,.06,0);
  mesh(g,new T.SphereGeometry(.07,10,8),new T.MeshBasicMaterial({color:0xffc83a}),0,.2,0);
  var arms=[],sp=[1,.6,.35],R=[.11,.16,.2],cols=[0x5a8ae0,0xd0603a,0x9ac86a],sz=[.025,.035,.03],i;
  for(i=0;i<3;i++){var a=new T.Group();a.position.y=.2;a.rotation.y=i*2.1;g.add(a);
    mesh(a,new T.CylinderGeometry(.004,.004,R[i],3),br,R[i]/2,0,0).rotation.z=PI/2;
    mesh(a,new T.SphereGeometry(sz[i],8,6),M(cols[i],.5),R[i],0,0);arms.push(a);}
  var k0=0;
  C.items.a95_orrery=function(){k0=now()+4500;C.sfx('chat');C.toast('🪐 האורריי התלוי מסתובב מהר: שלושה כוכבי לכת סביב שמש אחת קטנה. בתווית: "המודל מדויק, רק המרחקים בדוי".');tone(700,.2,'sine',.02);tone(880,.2,'sine',.02,.2);tone(1100,.3,'sine',.02,.4);};
  hit('a95_orrery',7.6,2.3,-44.9,.5);
  var ph=0,lt=0;
  ANI.push(function(t){var q=k0>now(),dt=Math.min(.1,t-lt);lt=t;ph+=dt*(q?5:.5);for(var j=0;j<3;j++)arms[j].rotation.y=j*2.1+ph*sp[j];g.rotation.z=Math.sin(t*.8)*.03;});
  feat('orrery','attic_obs');
})();

/* 4. החדר הסודי: תיבת אוצר עם מכסה; לחיצה פותחת וסוגרת אותה, זוהר זהב בפנים */
(function(){
  var g=grp(-6.2,0,-51.2,0);
  var wd=M(0x6a3e1e,.85),ir=M(0x2a2a2a,.5,.6),gd=new T.MeshBasicMaterial({color:0xffc83a});
  mesh(g,new T.BoxGeometry(.7,.3,.42),wd,0,.15,0);
  [-.25,.25].forEach(function(x){mesh(g,new T.BoxGeometry(.05,.31,.44),ir,x,.15,0);});
  var gl=mesh(g,new T.BoxGeometry(.62,.01,.34),gd,0,.305,0);
  for(var i=0;i<5;i++)mesh(g,new T.CylinderGeometry(.04,.04,.01,8),gd,-.2+i*.1,.315+(i%2)*.005,(i%3-1)*.08).rotation.x=.2;
  var pv=new T.Group();pv.position.set(0,.3,-.21);g.add(pv);
  mesh(pv,new T.BoxGeometry(.7,.1,.44),wd,0,.05,.21);mesh(pv,new T.BoxGeometry(.66,.06,.4),wd,0,.12,.21);
  [-.25,.25].forEach(function(x){mesh(pv,new T.BoxGeometry(.05,.02,.44),ir,x,.21,.21);});
  mesh(pv,new T.BoxGeometry(.06,.07,.02),gd,0,.05,.43);
  var k0=0,open=0,tgt=0;
  C.items.a95_chest=function(){tgt=tgt?0:1;k0=now();C.sfx('chat');C.toast(tgt?'💰 המכסה נפתח בחריקה. בפנים: מטבעות שוקולד ישנים מאוד, וגם פתק: "תודה שפתחת. עכשיו תסגור".':'🔒 התיבה נסגרה. המנעול נשאר פתוח, כדי לא להרוס את הסוד.');tone(tgt?300:200,.3,'sawtooth',.02);};
  hit('a95_chest',-6.2,.4,-51.2,.5);
  ANI.push(function(t){open+=(tgt-open)*.12;pv.rotation.x=-open*1.9;gd.color.setHex(Math.sin(t*4)>0?0xffc83a:0xffd860);});
  feat('chest','attic_secret');
})();
}catch(e){console.warn('r95_attic',e);}
});
