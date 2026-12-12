/* wing_r80_attic: ריצה 80 - עליית הגג. 2 משחקים (attic_main מבוך המספרים, attic_genizah ריצוף הגניזה) + 4 עצמים: פיל צעצוע (attic_store), ראש אייל (attic_hall), אנטנה (attic_roof), קנגורו (attic_secret). */
addWing('r80_attic', function(C){
try{
var T=C.THREE,FY=7.2;
C.feat=C.feat||[];
function reg(k,room){C.feat['attic_r80_'+k]=room;}
var G=new T.Group();G.position.set(0,FY,0);C.scene.add(G);G.visible=false;G.userData.r80=1;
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
    if(old&&!C.r80force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  f.roomId=id;f.isR80=true;f.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=f;(C.r80games=C.r80games||{})[id]=f;C.feats=C.feats||[];C.feats.push('r80:attic:'+key);reg(key,id);
}
function feat(k,room){C.feats=C.feats||[];C.feats.push('r80:attic:'+k);reg(k,room);}
function bx(g,w,h,d,m,x,y,z){return mesh(g,new T.BoxGeometry(w,h,d),m,x,y,z);}


function svgEl(t,a,p){var e=document.createElementNS('http://www.w3.org/2000/svg',t);for(var k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e;}

/* 1. אולם החנוכה הישן: "מבוך המספרים" - בכל משבצת מספר: זזים בדיוק כמה צעדים בקו ישר אל המשבצת עם החנוכייה */
game('attic_main','numjump',function(box,g){
  head(box,'🧭 מבוך המספרים','התחילו מהנר הכחול. לחצו על משבצת שנמצאת בדיוק כמה צעדים שכתוב במשבצת שלכם, ישר למעלה, למטה, ימינה או שמאלה. הגיעו אל 🕎. צריך 2 לוחות.');
  var stat=el('div','text-align:center;font-size:14px;color:#bfe3ff;min-height:20px',null,box);
  var N=4,lvl=0,num=[],cur=0,seen=[],path=[],btn=[],wrap=null,sol=[];
  function nb(c,n){var r=Math.floor(c/N),q=c%N,o=[];if(r-n>=0)o.push(c-n*N);if(r+n<N)o.push(c+n*N);if(q-n>=0)o.push(c-n);if(q+n<N)o.push(c+n);return o;}
  function bfs(){var d={0:null},qu=[0],i,t;while(qu.length){var c=qu.shift();if(c===N*N-1)break;nb(c,num[c]).forEach(function(x){if(!(x in d)){d[x]=c;qu.push(x);}});}
    if(!((N*N-1) in d))return null;var p=[],c2=N*N-1;while(c2!==null){p.unshift(c2);c2=d[c2];}return p;}
  function gen(){for(var t=0;t<400;t++){num=[];for(var i=0;i<N*N;i++)num.push(1+Math.floor(Math.random()*(N-1)));var p=bfs();if(p&&p.length-1>=N+1){sol=p;return;}}
    num=[];for(var j=0;j<N*N;j++)num.push(1);sol=bfs()||[0];}
  function build(){
    if(wrap)box.removeChild(wrap);btn=[];gen();cur=0;path=[0];
    wrap=el('div','direction:ltr;display:grid;grid-template-columns:repeat('+N+',48px);gap:4px;justify-content:center;margin:8px auto;touch-action:manipulation',null,box);
    for(var i=0;i<N*N;i++){(function(k){var b=el('button',BT+'width:48px;height:48px;font-size:22px;font-weight:bold;border-radius:8px',null,wrap);btn[k]=b;b.onclick=function(){tap(k);};})(i);}
    var rs=el('button',BT+'display:block;margin:6px auto;min-width:120px;height:48px;background:#3a3a5a;font-size:16px','↺ התחילו מחדש',box);rs.onclick=function(){if(g.won)return;cur=0;path=[0];paint();};
    wrap.rs=rs;paint();}
  function paint(){btn.forEach(function(b,k){var vis=path.indexOf(k)>=0;b.textContent=k===N*N-1?'🕎':(k===cur?'🕯️':num[k]);b.style.background=k===cur?'#2a5aa8':k===N*N-1?'#6a5420':vis?'#1a2036':'#2a3a6a';b.style.opacity=vis&&k!==cur?.55:1;});
    stat.textContent='לוח '+(lvl+1)+'/2 · צעדים: '+(path.length-1)+' · עכשיו במשבצת עם '+num[cur];}
  function next(){lvl++;if(lvl>=2){g.win('הדרך אל החנוכייה נמצאה! האולם נפתח.');return;}N=5;g.tm.push(setTimeout(function(){if(!g.dead){if(wrap.rs)box.removeChild(wrap.rs);build();}},700));}
  function tap(k){if(g.won||k===cur)return;if(nb(cur,num[cur]).indexOf(k)<0){C.sfx('bad');stat.textContent='אפשר רק בדיוק '+num[cur]+' צעדים בקו ישר';return;}
    cur=k;path.push(k);tone(300+path.length*40,.07,'triangle',.04);paint();if(k===N*N-1){C.sfx('ok');next();}}
  build();
  g.solve=function(){for(var q=0;q<2&&!g.won;q++){var pp=sol.slice();for(var i=1;i<pp.length;i++){cur=pp[i];path.push(cur);}paint();lvl++;if(lvl>=2){g.win('הדרך אל החנוכייה נמצאה! האולם נפתח.');return;}N=5;if(wrap.rs)box.removeChild(wrap.rs);build();}};
});

/* 2. הגניזה: "ריצוף הגניזה" - מכסים את כל המשבצות הפנויות באריחי דומינו (שתי משבצות סמוכות) */
(function(){})('attic_genizah','domino',function(box,g){
  head(box,'🧱 ריצוף הגניזה','לחצו על משבצת ואז על משבצת סמוכה כדי להניח עליהן אריח דומינו. כסו את כל המשבצות הפנויות (הכהות הן חסומות). לחיצה על אריח מניחה אותו חזרה. צריך 2 לוחות.');
  var stat=el('div','text-align:center;font-size:14px;color:#bfe3ff;min-height:20px',null,box);
  var R=4,Cn=4,lvl=0,blocked=[],til=[],sel=-1,btn=[],wrap=null,sol=[],did=0;
  var COL=['#6a5420','#2a6a5a','#6a3a6a','#3a5a8a','#8a4a3a','#4a6a2a','#7a6a2a','#5a3a8a'];
  function build(){
    if(wrap)box.removeChild(wrap);btn=[];
    var n=R*Cn,i,j,k;
    /* ריצוף אקראי: שורות מלאות של דומינו אקראי */
    var done,tries=0;
    do{sol=[];for(i=0;i<n;i++)sol.push(-1);did=0;done=true;
      for(i=0;i<n&&done;i++){if(sol[i]>=0)continue;var r=Math.floor(i/Cn),c=i%Cn,o=[];
        if(c+1<Cn&&sol[i+1]<0)o.push(i+1);if(r+1<R)o.push(i+Cn);
        if(!o.length){done=false;break;}var m=o[Math.floor(Math.random()*o.length)];sol[i]=did;sol[m]=did;did++;}
    }while(!done&&tries++<200);
    if(!done){sol=[];did=0;for(i=0;i<n;i+=2){sol[i]=sol[i+1]=did++;}}
    var ids=[];for(i=0;i<did;i++)ids.push(i);ids.sort(function(){return Math.random()-.5;});
    var nb=lvl?3:2;blocked=[];for(i=0;i<n;i++)blocked.push(0);
    for(k=0;k<nb;k++)for(i=0;i<n;i++)if(sol[i]===ids[k])blocked[i]=1;
    til=[];for(i=0;i<n;i++)til.push(-1);sel=-1;
    wrap=el('div','direction:ltr;display:grid;grid-template-columns:repeat('+Cn+',48px);gap:3px;justify-content:center;margin:8px auto;touch-action:manipulation',null,box);
    for(i=0;i<n;i++){(function(q){var b=el('button',BT+'width:48px;height:48px;font-size:18px;border-radius:8px',null,wrap);btn[q]=b;b.onclick=function(){tap(q);};})(i);}
    paint();}
  function adj(a,b){var d=Math.abs(a-b);return (d===Cn)||(d===1&&Math.floor(a/Cn)===Math.floor(b/Cn));}
  function paint(){var left=0,i;btn.forEach(function(b,k){
      if(blocked[k]){b.style.background='#101018';b.style.opacity=.6;b.textContent='';b.disabled=true;return;}
      if(til[k]>=0){b.style.background=COL[til[k]%COL.length];b.textContent='▪▪';b.style.opacity=1;}
      else{left++;b.style.background=k===sel?'#8a7a2a':'#2a3a6a';b.textContent=k===sel?'●':'';b.style.opacity=1;}});
    stat.textContent='לוח '+(lvl+1)+'/2 · משבצות פנויות: '+left;return !left;}
  var nid=0;
  function tap(k){if(g.won||blocked[k])return;
    if(til[k]>=0){var t=til[k];for(var i=0;i<til.length;i++)if(til[i]===t)til[i]=-1;sel=-1;paint();return;}
    if(sel<0||sel===k){sel=sel===k?-1:k;paint();return;}
    if(!adj(sel,k)||til[sel]>=0){sel=k;paint();return;}
    var id=nid++;til[sel]=id;til[k]=id;sel=-1;tone(300+id*20,.06,'triangle',.04);if(paint()){C.sfx('ok');next();}}
  function next(){lvl++;if(lvl>=2){g.win('הגניזה רוצפה עד הפינה האחרונה!');return;}R=4;Cn=6;g.tm.push(setTimeout(function(){if(!g.dead)build();},700));}
  build();
  g.solve=function(){for(var q=0;q<2&&!g.won;q++){for(var i=0;i<til.length;i++)til[i]=blocked[i]?-1:sol[i];paint();lvl++;if(lvl>=2){g.win('הגניזה רוצפה עד הפינה האחרונה!');return;}R=4;Cn=6;build();}};
});

/* 3. המחסן: פיל צעצוע עם אוזניים מנפנפות וחדק מתנדנד */
(function(){
  var g=grp(-9.6,0,-36.65,.25),gy=M(0x8a8f9c,.8),pk=M(0xd89aa8,.8),dk=M(0x15151c,.6),i;
  var base=mesh(g,new T.BoxGeometry(.5,.05,.34),M(0x8a5a2a,.8),0,.025,0);
  var legG=new T.CylinderGeometry(.045,.05,.16,8);
  [[-.12,-.07],[.12,-.07],[-.12,.07],[.12,.07]].forEach(function(p){mesh(g,legG,gy,p[0],.13,p[1]);});
  mesh(g,new T.SphereGeometry(.2,12,9),gy,0,.32,0).scale.set(1.25,.95,.9);
  var hd=new T.Group();hd.position.set(.24,.4,0);g.add(hd);
  mesh(hd,new T.SphereGeometry(.11,10,8),gy,0,0,0);
  var tr=new T.Group();tr.position.set(.08,-.02,0);hd.add(tr);
  mesh(tr,new T.CylinderGeometry(.025,.035,.2,7),gy,.04,-.1,0,[0,0,.25]);
  var ears=[];
  [-1,1].forEach(function(s){var e=new T.Group();e.position.set(-.01,.02,s*.09);hd.add(e);var o=mesh(e,new T.CylinderGeometry(.09,.09,.015,10),pk,0,0,s*.04,[Math.PI/2,0,0]);o.scale.set(1,1,1);ears.push([e,s]);
    mesh(hd,new T.SphereGeometry(.015,6,5),dk,.09,.03,s*.05);});
  var k0=0;
  C.items.a80_elephant=function(){k0=now()+2200;C.sfx('chat');C.toast('🐘 פיל צעצוע מפח. מנפנף באוזניים ומתרומם על החדק. בבטן חרוט: "אני לא שוכח, אבל שכחתי איפה המפתח".');tone(330,.25,'sawtooth',.03);tone(250,.3,'sawtooth',.03,.2);};
  hit('a80_elephant',-9.6,.35,-36.65,.5);
  ANI.push(function(t){var a=k0>now(),f=a?9:1.6,am=a?.7:.15,w=Math.sin(t*f);
    ears[0][0].rotation.y=-.2-(w+1)*am*.5;ears[1][0].rotation.y=.2+(w+1)*am*.5;
    tr.rotation.z=Math.sin(t*(a?5:1.1))*(a?.5:.15);hd.rotation.z=a?Math.sin(t*5)*.12:0;});
  feat('elephant','attic_store');
})();

/* 4. אולם הכניסה: ראש אייל תלוי על הקיר הדרומי, האוזניים זזות והאף האדום מהבהב */
(function(){
  var g=grp(1.3,1.7,-36.42,Math.PI),wd=M(0x6a4a2a,.8),br=M(0x7a5a3a,.9),i;
  mesh(g,new T.CylinderGeometry(.3,.3,.04,16),wd,0,0,.02,[Math.PI/2,0,0]);
  mesh(g,new T.SphereGeometry(.13,10,8),br,0,-.02,.13).scale.set(.9,1.1,1.2);
  mesh(g,new T.ConeGeometry(.07,.2,8),br,0,-.1,.27,[Math.PI/2+.2,0,0]);
  var nose=new T.MeshBasicMaterial({color:0x601010});mesh(g,new T.SphereGeometry(.03,8,6),nose,0,-.15,.37);
  [-.05,.05].forEach(function(x){mesh(g,new T.SphereGeometry(.015,6,5),B(0x15151c),x,.03,.25);});
  var ears=[];[-1,1].forEach(function(s){var e=new T.Group();e.position.set(s*.1,.1,.15);g.add(e);mesh(e,new T.ConeGeometry(.04,.14,6),br,s*.04,.04,0,[0,0,-s*.8]);ears.push([e,s]);});
  var ag=new T.CylinderGeometry(.008,.014,.22,5);
  [-1,1].forEach(function(s){var a0=mesh(g,ag,wd,s*.1,.2,.1,[0,0,-s*.25]);var a1=mesh(g,ag,wd,s*.2,.34,.1,[0,0,s*.5]);a1.scale.y=.8;var a2=mesh(g,ag,wd,s*.15,.4,.1,[0,0,-s*.1]);a2.scale.y=.7;});
  var k0=0;
  C.items.a80_stag=function(){k0=now()+2000;C.sfx('chat');C.toast('🦌 ראש אייל מפוחלץ. האף האדום מהבהב והאוזניים זזות. שלט קטן: "הוא ניצח את כל האחרים בחידון הקרניים".');tone(260,.12,'triangle',.03);tone(390,.12,'triangle',.03,.14);};
  hit('a80_stag',1.3,1.7,-36.5,.45);
  ANI.push(function(t){var q=k0>now();for(var j=0;j<2;j++){var e=ears[j];e[0].rotation.z=e[1]*(Math.sin(t*(q?12:.9)+j*2)*(q?.3:.06));}
    nose.color.setHex(Math.sin(t*(q?10:2))>.2?0xff2020:0x601010);});
  feat('stag','attic_hall');
})();

/* 5. גג הטירה: אנטנה ישנה מסתובבת עם נורה אדומה מהבהבת */
(function(){
  var RY=3,g=grp(10.7,RY,-49.5,0),mt=M(0x8a8f9c,.4,.6),i;
  mesh(g,new T.CylinderGeometry(.03,.05,1.3,6),mt,0,.65,0);
  mesh(g,new T.BoxGeometry(.4,.06,.4),M(0x4a4a54,.6),0,.03,0);
  var rot=new T.Group();rot.position.set(0,1.3,0);g.add(rot);
  mesh(rot,new T.CylinderGeometry(.012,.012,.7,5),mt,0,0,0,[0,0,Math.PI/2]);
  var rg=new T.CylinderGeometry(.008,.008,.34,4);
  [-.3,-.12,.06,.22,.32].forEach(function(x,j){var s=1-j*.12;var o=mesh(rot,rg,mt,x,0,0);o.scale.y=s;});
  var lamp=new T.MeshBasicMaterial({color:0xff2020});
  mesh(g,new T.SphereGeometry(.04,8,6),lamp,0,1.34,0).position.y=1.42;
  var k0=0;
  C.items.a80_antenna=function(){k0=now()+2200;C.sfx('chat');C.toast('📡 אנטנה ישנה על הגג. תופסת רק תחנה אחת: "שירי חנוכה מ-1953, בשיעורים".');tone(900,.03,'square',.03);tone(1200,.03,'square',.03,.07);tone(700,.05,'square',.03,.15);};
  hit('a80_antenna',10.7,RY+1.0,-49.5,.5);
  ANI.push(function(t){var q=k0>now();rot.rotation.y=t*(q?3:.5);lamp.color.setHex(Math.sin(t*(q?14:3))>0?0xff2a2a:0x501010);});
  feat('antenna','attic_roof');
})();

/* 6. המחבוא: קנגורו צעצוע קופץ עם גוזל בכיס */
(function(){
  var g=grp(-9.7,0,-47.2,.4),bd=M(0xc08a4a,.85),lt=M(0xe0b878,.85),dk=B(0x15151c);
  mesh(g,new T.CylinderGeometry(.3,.32,.06,14),M(0x8a5a2a,.8),0,.03,0);
  var pv=new T.Group();pv.position.set(0,.06,0);g.add(pv);
  mesh(pv,new T.SphereGeometry(.2,12,10),bd,0,.3,-.02).scale.set(.75,1.3,.8);
  mesh(pv,new T.SphereGeometry(.12,10,8),lt,0,.25,.1).scale.set(1,1.2,.6);
  mesh(pv,new T.SphereGeometry(.1,10,8),bd,0,.6,.04).scale.set(.9,1,1.2);
  mesh(pv,new T.ConeGeometry(.04,.1,6),bd,0,.57,.15,[Math.PI/2,0,0]);
  mesh(pv,new T.SphereGeometry(.02,6,5),dk,0,.6,.19);
  [-.05,.05].forEach(function(x){mesh(pv,new T.SphereGeometry(.014,6,5),dk,x,.64,.12);mesh(pv,new T.ConeGeometry(.025,.12,5),bd,x*1.6,.74,.02);});
  [-.1,.1].forEach(function(x){mesh(pv,new T.BoxGeometry(.07,.04,.2),bd,x,.04,.07);mesh(pv,new T.BoxGeometry(.025,.14,.025),bd,x*1.3,.32,.15);});
  var tl=mesh(pv,new T.ConeGeometry(.06,.45,6),bd,0,.12,-.28,[-1.2,0,0]);
  var jy=new T.Group();jy.position.set(0,.34,.15);pv.add(jy);
  mesh(jy,new T.SphereGeometry(.05,8,6),lt,0,0,0);mesh(jy,new T.SphereGeometry(.012,5,4),dk,-.02,.01,.04);mesh(jy,new T.SphereGeometry(.012,5,4),dk,.02,.01,.04);
  var k0=0;
  C.items.a80_kangaroo=function(){k0=now()+2400;C.sfx('chat');C.toast('🦘 קנגורו צעצוע עם גוזל בכיס. קופץ גבוה, ובכיס הגוזל מוצא מסטיק ישן וזוג כפתורים.');tone(300,.1,'sine',.04);tone(450,.1,'sine',.04,.14);tone(600,.12,'sine',.04,.28);};
  hit('a80_kangaroo',-9.7,.4,-47.2,.5);
  ANI.push(function(t){var q=k0>now(),w=Math.abs(Math.sin(t*(q?6:1.3)));pv.position.y=.06+w*(q?.22:.025);pv.rotation.x=Math.sin(t*(q?6:1.3))*(q?.1:.02);tl.rotation.x=-1.2+Math.sin(t*(q?6:1.3))*.2;jy.position.y=.34+(q?.04+Math.sin(t*6)*.04:.01+Math.sin(t*1.3)*.015);});
  feat('kangaroo','attic_secret');
})();

}catch(e){console.warn('r80_attic',e);}
});
