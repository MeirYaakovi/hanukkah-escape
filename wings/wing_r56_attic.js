/* wing_r56_attic: ריצה 56 - עליית הגג. 2 משחקי חדר (attic_store צנרת, attic_roof ערבוב צבעים) + 4 עצמים: הגה ספינה (attic_store), אדנית עגבניות (attic_roof), חד-קרן על גלגלים (attic_loft), חשבונייה (attic_genizah). */
addWing('r56_attic', function(C){
try{
var T=C.THREE,FY=7.2;
C.feat=C.feat||[];
function reg(k,room){C.feat['attic_r56_'+k]=room;}
var G=new T.Group();G.position.set(0,FY,0);C.scene.add(G);G.visible=false;G.userData.r56=1;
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
    if(old&&!C.r56force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  f.roomId=id;f.isR56=true;f.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=f;(C.r56games=C.r56games||{})[id]=f;C.feats=C.feats||[];C.feats.push('r56:attic:'+key);reg(key,id);
}
function feat(k,room){C.feats=C.feats||[];C.feats.push('r56:attic:'+k);reg(k,room);}
function bx(g,w,h,d,m,x,y,z){return mesh(g,new T.BoxGeometry(w,h,d),m,x,y,z);}

/* 1. המחסן: "צנרת המים" - מסובבים אריחי צינור כדי שהמים יזרמו מהברז (שמאל) אל הדלי (ימין) */
game('attic_store','pipes',function(box,g){
  head(box,'🚰 צנרת המים','לחצו על אריח כדי לסובב אותו. חברו את הברז בצד שמאל לדלי בצד ימין, כך שהמים הכחולים יזרמו כל הדרך. צריך 2 לוחות.');
  var stat=el('div','text-align:center;font-size:14px;color:#bfe3ff;min-height:20px',null,box);
  var N=4,S=60,lvl=0,mask=[],need=[],onp=[],tiles=[],row0=0,row1=0,moves=0;
  var gr=el('div','direction:ltr;position:relative;margin:8px auto;width:'+(N*S+60)+'px;height:'+(N*S)+'px;touch-action:manipulation',null,box);
  var DIRS=[[0,-1,1,4],[1,0,2,8],[0,1,4,1],[-1,0,8,2]];
  function rot(m){return((m<<1)|(m>>3))&15;}
  function gen(){
    var path,k,tries=0;
    while(tries++<200){row0=Math.floor(Math.random()*N);var seen={},c=[[0,row0]];seen['0,'+row0]=1;var cx=0,cy=row0,stuck=0;
      while(cx<N-1&&stuck<30){var d=DIRS[Math.floor(Math.random()*3)===0?0:Math.floor(Math.random()*4)],nx=cx+d[0],ny=cy+d[1];stuck++;
        if(nx<0||ny<0||nx>=N||ny>=N||seen[nx+','+ny])continue;seen[nx+','+ny]=1;c.push([nx,ny]);cx=nx;cy=ny;stuck=0;}
      if(cx===N-1&&c.length>=6){path=c;break;}}
    if(!path){row0=1;path=[[0,1],[1,1],[1,2],[2,2],[3,2]];tries=0;}
    row1=path[path.length-1][1];
    need=[];onp=[];mask=[];var i;
    for(i=0;i<N*N;i++){need.push(0);onp.push(false);}
    path.forEach(function(p,j){var m=0,id=p[1]*N+p[0];
      var a=j?path[j-1]:null,b=j<path.length-1?path[j+1]:null;
      if(!a)m|=8;if(!b)m|=2;
      [a,b].forEach(function(q){if(!q)return;DIRS.forEach(function(d){if(p[0]+d[0]===q[0]&&p[1]+d[1]===q[1])m|=d[2];});});
      need[id]=m;onp[id]=true;});
    var PI=[5,3,7,1,6,12];
    for(i=0;i<N*N;i++){var m=onp[i]?need[i]:PI[Math.floor(Math.random()*PI.length)];k=1+Math.floor(Math.random()*3);for(var q=0;q<k;q++)m=rot(m);mask.push(onp[i]?m:m);}
    if(flow().win){mask[path[1][1]*N+path[1][0]]=rot(mask[path[1][1]*N+path[1][0]]);}
    moves=0;
  }
  function flow(){var reach={},q=[],win=false,s=row0*N;
    if(!(mask[s]&8))return {reach:reach,win:false};reach[s]=1;q.push(s);
    while(q.length){var p=q.shift(),x=p%N,y=Math.floor(p/N);
      if(x===N-1&&y===row1&&(mask[p]&2))win=true;
      DIRS.forEach(function(d){var nx=x+d[0],ny=y+d[1];if(nx<0||ny<0||nx>=N||ny>=N)return;var n=ny*N+nx;
        if((mask[p]&d[2])&&(mask[n]&d[3])&&!reach[n]){reach[n]=1;q.push(n);}});}
    return {reach:reach,win:win};}
  function build(){
    tiles.forEach(function(t){gr.removeChild(t.e);});tiles=[];
    for(var i=0;i<N*N;i++)(function(i){
      var e=el('button',BT+'position:absolute;left:'+(30+(i%N)*S)+'px;top:'+Math.floor(i/N)*S+'px;width:'+(S-2)+'px;height:'+(S-2)+'px;background:#1a2238;overflow:hidden',null,gr);
      var arms=[];
      [[22,0,16,30],[30,22,30,16],[22,30,16,30],[0,22,30,16]].forEach(function(a,k){arms.push(el('div','position:absolute;left:'+a[0]+'px;top:'+a[1]+'px;width:'+a[2]+'px;height:'+a[3]+'px',null,e));});
      var hub=el('div','position:absolute;left:20px;top:20px;width:20px;height:20px;border-radius:50%',null,e);
      e.onclick=function(){if(g.won)return;mask[i]=rot(mask[i]);moves++;tone(260+(mask[i]%7)*40,.06,'triangle',.04);paint();chk();};
      tiles.push({e:e,arms:arms,hub:hub});})(i);
    paint();}
  function paint(){var f=flow();
    tiles.forEach(function(t,i){var col=f.reach[i]?'#4ab8ff':'#8a8f9c';
      t.arms.forEach(function(a,k){var bit=[1,2,4,8][k];a.style.background=(mask[i]&bit)?col:'transparent';});t.hub.style.background=mask[i]?col:'transparent';});
    var fl=Object.keys(f.reach).length;stat.textContent='לוח '+(lvl+1)+'/2 · מהלכים: '+moves+' · אריחים מלאים במים: '+fl;}
  function chk(){if(flow().win){C.sfx('ok');lvl++;if(lvl>=2){g.win('המים זרמו עד הדלי פעמיים! הצנרת תקינה.');return;}g.tm.push(setTimeout(function(){if(!g.dead){gen();build();}},500));}}
  var lbl=el('div','direction:rtl;font-size:13px;text-align:center;opacity:.8',null,box);lbl.textContent='🚰 ברז בצד שמאל · 🪣 דלי בצד ימין';
  gen();build();
  g.solve=function(){var k=0;while(!g.won&&k++<3){for(var i=0;i<N*N;i++)if(onp[i])mask[i]=need[i];paint();chk();if(!g.won)break;}if(!g.won)g.win('המים זרמו עד הדלי פעמיים! הצנרת תקינה.');};
});

/* 2. הגג: "ערבוב צבעי הדגלים" - מכוונים אדום/ירוק/כחול ב-5 דרגות כדי להתאים את הצבע המבוקש */
game('attic_roof','colormix',function(box,g){
  head(box,'🎨 ערבוב צבעי הדגלים','לחצו על ➕ ו-➖ כדי לכוון כמה אדום, ירוק וכחול יש בתערובת. התאימו בדיוק את הצבע המבוקש. צריך 2 צבעים.');
  var stat=el('div','text-align:center;font-size:14px;color:#bfe3ff;min-height:20px',null,box);
  var lvl=0,tg=[0,0,0],cu=[2,2,2];
  function cs(a){return 'rgb('+a.map(function(v){return Math.round(v*63.75);}).join(',')+')';}
  var sw=el('div','direction:ltr;display:flex;gap:10px;justify-content:center;margin:8px 0',null,box);
  function mk(t){var w=el('div','text-align:center;font-size:13px',null,sw);var s=el('div','width:110px;height:70px;border-radius:12px;border:2px solid rgba(255,255,255,.4)',null,w);el('div','margin-top:3px',t,w);return s;}
  var sT=mk('הצבע המבוקש'),sM=mk('התערובת שלכם');
  var rows=[['אדום','#d04a4a'],['ירוק','#3aa04a'],['כחול','#3a70d0']],dots=[];
  rows.forEach(function(r,ci){var rw=el('div','direction:ltr;display:flex;align-items:center;justify-content:center;gap:8px;margin:6px 0',null,box);
    var mn=el('button',BT+'width:52px;height:48px;font-size:20px;background:#3a2a4a','➖',rw);
    var d=el('div','width:90px;text-align:center;font-size:18px;letter-spacing:2px;color:'+r[1],null,rw);dots.push(d);
    var pl=el('button',BT+'width:52px;height:48px;font-size:20px;background:#2a4a3a','➕',rw);
    el('div','direction:rtl;width:44px;font-size:14px;color:'+r[1],r[0],rw);
    mn.onclick=function(){bump(ci,-1);};pl.onclick=function(){bump(ci,1);};});
  function newT(){do{tg=[0,1,2].map(function(){return Math.floor(Math.random()*5);});}while(tg.join()===cu.join());paint();}
  function paint(){sT.style.background=cs(tg);sM.style.background=cs(cu);
    dots.forEach(function(d,i){d.textContent='●'.repeat(cu[i])+'○'.repeat(4-cu[i]);});
    stat.textContent='צבע '+(lvl+1)+'/2';}
  function bump(i,dl){if(g.won)return;var v=cu[i]+dl;if(v<0||v>4){C.sfx('bad');return;}cu[i]=v;tone(300+v*80+i*30,.07,'sine',.04);paint();chk();}
  function chk(){
    if(cu.join()===tg.join()){C.sfx('ok');lvl++;if(lvl>=2){g.win('הצבעים הותאמו בדיוק! הדגלים נצבעו.');return;}g.tm.push(setTimeout(function(){if(!g.dead){cu=[2,2,2];newT();}},500));}}
  newT();
  g.solve=function(){var k=0;while(!g.won&&k++<3){cu=tg.slice();paint();chk();}if(!g.won)g.win('הצבעים הותאמו בדיוק! הדגלים נצבעו.');};
});

/* 3. המחסן: הגה ספינה על עמוד */
(function(){
  var g=grp(-5.2,0,-39.4,Math.PI/2),dk=M(0x5a3a1c,.7),br=M(0xc89a3a,.35,.6);
  mesh(g,new T.CylinderGeometry(.16,.2,.1,10),dk,0,.05,0);
  mesh(g,new T.CylinderGeometry(.05,.06,.8,8),dk,0,.5,0);
  mesh(g,new T.CylinderGeometry(.07,.07,.1,8),br,.0,.92,0,[Math.PI/2,0,0]);
  var w=new T.Group();w.position.set(0,.95,.07);g.add(w);
  mesh(w,new T.TorusGeometry(.26,.025,6,20),dk,0,0,0);
  mesh(w,new T.CylinderGeometry(.06,.06,.06,8),br,0,0,0,[Math.PI/2,0,0]);
  var sg=new T.CylinderGeometry(.015,.015,.62,5),hg=new T.CylinderGeometry(.022,.022,.1,5),i;
  for(i=0;i<4;i++){var s=mesh(w,sg,dk,0,0,0);s.rotation.z=i*Math.PI/4;}
  for(i=0;i<8;i++){var a=i*Math.PI/4;mesh(w,hg,br,Math.cos(a)*.31,Math.sin(a)*.31,0,[0,0,a+Math.PI/2]);}
  var vel=0;
  C.items.a56_helm=function(){vel=Math.min(vel+9,16);C.sfx('chat');C.toast(['⚓ הגה ספינה. מסובבים אותו בכל הכוח, והמחסן נשאר בדיוק במקום. ברור שיש פה קפטן עם חוש הומור.','🧭 ההגה מסתובב ומסתובב. כנראה שהקפטן ניסה להימנע מהאבק הזה לפחות שלושים שנה.','⛵ "ימינה בכל הכוח!" - ואף אחד לא זז. ככה זה עם ספינה שעוגנת בעליית הגג.'][Math.floor(Math.random()*3)]);tone(180,.25,'sawtooth',.03);tone(240,.2,'sawtooth',.03,.15);};
  hit('a56_helm',-5.2,.9,-39.4,.5);
  ANI.push(function(t){if(vel>.02||vel<-.02){w.rotation.z+=vel*.016;vel*=.985;}});
  feat('helm','attic_store');
})();

/* 4. הגג: אדנית עגבניות */
(function(){
  var g=grp(10.1,3,-49.0,0),wd=M(0x7a4a22,.85),gr=M(0x3a8a3a,.8),rd=M(0xd8402a,.5),i,tom=[];
  mesh(g,new T.BoxGeometry(.7,.2,.24),wd,0,.1,0);
  mesh(g,new T.BoxGeometry(.64,.02,.2),M(0x3a2a1a,.95),0,.2,0);
  var st=new T.Group();st.position.set(0,.2,0);g.add(st);
  var sg=new T.CylinderGeometry(.012,.015,.5,5),tg=new T.SphereGeometry(.05,8,6),lg=new T.BoxGeometry(.1,.01,.05);
  for(i=0;i<3;i++){var x=-.22+i*.22;
    var s=mesh(st,sg,gr,x,.25,0);mesh(st,lg,gr,x+.06,.32,0,[0,0,.4]);mesh(st,lg,gr,x-.06,.4,0,[0,0,-.4]);
    var t1=mesh(st,tg,rd,x+.04,.18+i*.04,.03);var t2=mesh(st,tg,rd,x-.03,.3,-.03);t2.scale.setScalar(.8);tom.push(t1,t2);}
  var k0=0;
  C.items.a56_planter=function(){k0=now()+2200;C.sfx('chat');C.toast(['🍅 אדנית עגבניות. הן אדומות ויפות, ובעליית הגג הן מתבגרות בלי שאף אחד שואל אותן שאלות.','🌱 העגבניות הכי קרובות לירח בכל הטירה. אפשר לקרוא לזה "סלט בגובה רב".','🍅 לא מומלץ לחתוך אותן בלי חנוכיית ירק. סתם, אפשר.'][Math.floor(Math.random()*3)]);tone(500,.08,'sine',.04);tone(650,.1,'sine',.04,.1);};
  hit('a56_planter',10.1,3.4,-49.0,.5);
  ANI.push(function(t){var on=k0>now();st.rotation.z=Math.sin(t*1.4)*.02+(on?Math.sin(t*14)*.05:0);
    if(on)for(i=0;i<tom.length;i+=2)tom[i].scale.setScalar(1+Math.sin(t*16+i)*.12);});
  feat('planter','attic_roof');
})();

/* 5. הלול: חד-קרן עץ על גלגלים */
(function(){
  var g=grp(.95,0,-49.2,-Math.PI/2),wh=M(0xf0f0f4,.7),ho=M(0xe8c030,.35,.4),pk=M(0xe070b0,.7),wd=M(0x6a4a2a,.85),i;
  var u=new T.Group();g.add(u);
  mesh(u,new T.BoxGeometry(.5,.05,.2),wd,0,.14,0);
  var bd=mesh(u,new T.BoxGeometry(.42,.22,.18),wh,0,.28,0);
  mesh(u,new T.BoxGeometry(.1,.28,.12),wh,.22,.43,0,[0,0,-.3]);
  mesh(u,new T.BoxGeometry(.18,.14,.12),wh,.3,.58,0);
  mesh(u,new T.ConeGeometry(.03,.18,6),ho,.34,.74,0,[0,0,-.25]);
  mesh(u,new T.BoxGeometry(.2,.04,.04),pk,.12,.5,.08,[0,0,.3]);mesh(u,new T.BoxGeometry(.2,.04,.04),pk,-.2,.34,.1,[0,0,.2]);
  mesh(u,new T.BoxGeometry(.04,.2,.04),pk,-.25,.3,0,[0,0,.4]);
  var wg=new T.CylinderGeometry(.06,.06,.03,10),ws=[];
  [[-.17,.1],[.17,.1],[-.17,-.1],[.17,-.1]].forEach(function(p){var w=mesh(u,wg,M(0xc03030,.6),p[0],.07,p[1]*1.15,[Math.PI/2,0,0]);ws.push(w);});
  var k0=0,x0=0;
  C.items.a56_unicorn=function(){k0=now();C.sfx('chat');C.toast(['🦄 חד-קרן עץ על גלגלים. מצויר עליו חיוך, ובכל זאת הוא מתגלגל קדימה כאילו יש לו פגישה חשובה.','✨ הקרן מוזהבת והעיניים מצוירות. אף אחד לא ידע אם זה חד-קרן או סוס עם יחצן טוב.','🦄 לחצו עוד פעם, הוא עדיין יתגלגל. חד-קרן עקשן.'][Math.floor(Math.random()*3)]);tone(660,.1,'triangle',.04);tone(880,.1,'triangle',.04,.12);tone(1100,.15,'triangle',.04,.25);};
  hit('a56_unicorn',.95,.5,-49.2,.5);
  ANI.push(function(t){var r=(now()-k0)/1000,on=k0&&r<2.4;var tx=on?Math.sin(r/2.4*Math.PI)*.5:0;var d=tx-u.position.x;u.position.x+=d*.2;
    if(Math.abs(d)>.002)for(i=0;i<4;i++)ws[i].rotation.y+=d*14;});
  feat('unicorn','attic_loft');
})();

/* 6. הגניזה: חשבונייה עם חרוזים */
(function(){
  var g=grp(8.4,0,-39.5,0),wd=M(0x6a4a2a,.8),cr=M(0x8a5a2a,.9),i,j;
  mesh(g,new T.BoxGeometry(.5,.3,.4),cr,0,.15,0);
  var f=new T.Group();f.position.set(0,.32,0);g.add(f);
  mesh(f,new T.BoxGeometry(.5,.03,.05),wd,0,0,0);mesh(f,new T.BoxGeometry(.5,.03,.05),wd,0,.46,0);
  mesh(f,new T.BoxGeometry(.03,.48,.05),wd,-.24,.23,0);mesh(f,new T.BoxGeometry(.03,.48,.05),wd,.24,.23,0);
  var bg=new T.SphereGeometry(.028,8,6),cols=[0xd84040,0xe8c030,0x3a9ad8,0x4ab84a],rods=[],rg=new T.CylinderGeometry(.005,.005,.46,4);
  for(i=0;i<4;i++){var y=.07+i*.11;mesh(f,rg,wd,0,y,0,[0,0,Math.PI/2]);var bm=M(cols[i],.4),row=[];
    for(j=0;j<5;j++){var b=mesh(f,bg,bm,0,y,0);b.scale.set(1,1.5,1.5);row.push({m:b,p:-.2+j*.058,t:-.2+j*.058});}
    rods.push(row);}
  rods.forEach(function(r){r.forEach(function(b){b.m.position.x=b.p;});});
  var mv=0;
  C.items.a56_abacus=function(){var ri=Math.floor(Math.random()*4),row=rods[ri],right=row[0].t<-.1;
    row.forEach(function(b,j){b.t=right?(.2-(4-j)*.058):(-.2+j*.058);});mv=1;
    C.sfx('chat');C.toast(['🧮 חשבונייה ישנה. החרוזים מחליקים, והתוצאה תמיד "סביב שמונה". הגניזה לא הייתה גאון מתמטיקה.','🧮 קליק-קליק. מישהו חישב כאן כמה סופגניות נשארו, ולא פירסם את התוצאה.','🧮 ארבע שורות צבעוניות. עדיין מנצחת את מחשבון הטלפון בסוללה.'][Math.floor(Math.random()*3)]);
    tone(900,.03,'square',.03);tone(1000,.03,'square',.03,.06);tone(900,.03,'square',.03,.12);};
  hit('a56_abacus',8.4,.55,-39.5,.45);
  ANI.push(function(t){if(!mv)return;var any=false;rods.forEach(function(r){r.forEach(function(b){var d=b.t-b.m.position.x;if(Math.abs(d)>.001){b.m.position.x+=d*.25;any=true;}});});if(!any)mv=0;});
  feat('abacus','attic_genizah');
})();

}catch(e){console.warn('r56_attic',e);}
});
