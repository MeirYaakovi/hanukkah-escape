/* wing_r65_attic: ריצה 65 - עליית הגג. 2 משחקים (attic_main קפיצות החרוזים, attic_genizah צנצנות הדיו) + 4 עצמים: אקורדיון (attic_genizah), חלון עין שור עם קרן ירח (attic_obs), עמוד שלטים (attic_store), מכונת תפירה מדוושת (attic_loft). */
addWing('r65_attic', function(C){
try{
var T=C.THREE,FY=7.2;
C.feat=C.feat||[];
function reg(k,room){C.feat['attic_r65_'+k]=room;}
var G=new T.Group();G.position.set(0,FY,0);C.scene.add(G);G.visible=false;G.userData.r65=1;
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
function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
function game(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var f=function(box,done){if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}
    var g=last={dead:false,won:false,tm:[]};
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r65force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  f.roomId=id;f.isR65=true;f.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=f;(C.r65games=C.r65games||{})[id]=f;C.feats=C.feats||[];C.feats.push('r65:attic:'+key);reg(key,id);
}
function feat(k,room){C.feats=C.feats||[];C.feats.push('r65:attic:'+k);reg(k,room);}
function sayN(k,a){sayN.c=sayN.c||{};sayN.c[k]=(sayN.c[k]||0)+1;C.toast(a[(sayN.c[k]-1)%a.length]);}
function signTex(w,h,lines,bg,fg){return C.canvasTex(w,h,function(c,W,Hh){c.fillStyle=bg;c.fillRect(0,0,W,Hh);c.strokeStyle=fg;c.lineWidth=3;c.strokeRect(3,3,W-6,Hh-6);c.fillStyle=fg;c.textAlign='center';c.direction='rtl';var fs=Math.floor(Hh/(lines.length+.8));lines.forEach(function(t,i){var s=fs;c.font='bold '+s+'px sans-serif';while(c.measureText(t).width>W-16&&s>8){s-=2;c.font='bold '+s+'px sans-serif';}c.fillText(t,W/2,Hh*(i+.95)/(lines.length+.2));});});}

/* 1. אולם החנוכה הישן: "קפיצות החרוזים" - קופצים בחרוז מעל שכן אל משבצת ריקה, מורידים את החרוז שקפצתם מעליו, עד שנשאר חרוז אחד */
game('attic_main','beadjump',function(box,g){
  head(box,'📿 קפיצות החרוזים','לחצו על חרוז ואז על משבצת ריקה במרחק שתי משבצות, ישר (לא באלכסון), מעל חרוז סמוך. החרוז שקפצתם מעליו מוסר. השאירו חרוז אחד בלבד. אפשר לאפס בכל רגע.');
  var stat=el('div','text-align:center;font-size:14px;color:#bfe3ff;min-height:20px',null,box);
  var N=5,peg=[],start=[],sel=-1,sol=[],cells=[],wrap;
  var DR=[-1,0,1,0],DC=[0,1,0,-1];
  function gen(){for(var tr=0;tr<200;tr++){var p=[];for(var i=0;i<25;i++)p.push(0);p[(Math.random()*25)|0]=1;var s=[],n=0,ok=true;
      for(var st=0;st<6&&ok;st++){var opts=[];for(var c=0;c<25;c++){if(!p[c])continue;var r=Math.floor(c/N),cc=c%N;for(var d=0;d<4;d++){var br=r+DR[d],bc=cc+DC[d],ar=r+2*DR[d],ac=cc+2*DC[d];if(ar<0||ac<0||ar>=N||ac>=N)continue;if(!p[br*N+bc]&&!p[ar*N+ac])opts.push([c,br*N+bc,ar*N+ac]);}}
        if(!opts.length){ok=false;break;}var o=opts[(Math.random()*opts.length)|0];p[o[0]]=0;p[o[1]]=1;p[o[2]]=1;s.unshift([o[2],o[0]]);}
      if(ok){start=p.slice();sol=s;return;}}
    start=[0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0];start[2]=0;start[0]=1;start[1]=1;sol=[[0,2]];}
  gen();peg=start.slice();
  wrap=el('div','direction:ltr;display:grid;grid-template-columns:repeat(5,52px);gap:5px;justify-content:center;margin:8px auto;touch-action:manipulation',null,box);
  for(var i=0;i<25;i++){(function(i){var b=el('button',BT+'width:52px;height:52px;font-size:26px;background:#1b2440',null,wrap);cells[i]=b;b.onclick=function(){if(g.dead)return;tap(i);};})(i);}
  var rs=el('button',BT+'display:block;margin:6px auto;min-height:44px;padding:0 20px;background:rgba(255,255,255,.1);font-size:15px','איפוס',box);
  rs.onclick=function(){if(g.dead)return;peg=start.slice();sel=-1;paint();};
  function cnt(){var n=0;for(var i=0;i<25;i++)n+=peg[i];return n;}
  function paint(){var n=cnt();for(var i=0;i<25;i++){var b=cells[i];b.textContent=peg[i]?'📿':'';b.style.background=i===sel?'#c89a2a':peg[i]?'#3a2a5a':'#1b2440';}stat.textContent='חרוזים על הלוח: '+n;}
  function legal(a,c){var ra=Math.floor(a/N),ca=a%N,rc=Math.floor(c/N),cc=c%N;if(!peg[a]||peg[c])return -1;
    if(ra===rc&&Math.abs(ca-cc)===2){var m=ra*N+(ca+cc)/2;return peg[m]?m:-1;}
    if(ca===cc&&Math.abs(ra-rc)===2){var m2=(ra+rc)/2*N+ca;return peg[m2]?m2:-1;}return -1;}
  function jump(a,c){var m=legal(a,c);if(m<0)return false;peg[a]=0;peg[m]=0;peg[c]=1;return true;}
  function tap(i){if(g.won)return;
    if(peg[i]){sel=sel===i?-1:i;tone(400+i*10,.05,'triangle',.04);paint();return;}
    if(sel>=0&&jump(sel,i)){sel=-1;tone(600,.07,'sine',.05);tone(450,.07,'sine',.04,.06);paint();if(cnt()===1){C.sfx('ok');g.tm.push(setTimeout(function(){g.win('חרוז אחד נשאר. החנוכייה הישנה נדלקת.');},400));}else if(!any()){stat.textContent='אין עוד קפיצות. לחצו על איפוס.';}}
    else{tone(160,.1,'sawtooth',.04);}}
  function any(){for(var a=0;a<25;a++)for(var c=0;c<25;c++)if(legal(a,c)>=0)return true;return false;}
  g.solve=function(){peg=start.slice();for(var k=0;k<sol.length;k++)jump(sol[k][0],sol[k][1]);paint();if(cnt()===1)g.win('חרוז אחד נשאר. החנוכייה הישנה נדלקת.');};
  paint();
});

/* 2. הגניזה: "צנצנות הדיו" - שופכים דיו בין צנצנות עד שכל צנצנת מכילה צבע אחד */
game('attic_genizah','inkjars',function(box,g){
  head(box,'🖋️ צנצנות הדיו','הקישו על צנצנת ואז על צנצנת אחרת כדי לשפוך אליה. אפשר לשפוך רק על אותו צבע למעלה או על צנצנת ריקה, ורק אם יש מקום (בכל צנצנת ארבעה מקומות). סדרו שכל צנצנת תכיל צבע אחד.');
  var stat=el('div','text-align:center;font-size:14px;color:#bfe3ff;min-height:20px',null,box);
  var COL=['#c0302a','#2a60b8','#e8a020'],T0=[],tubes=[],sel=-1,sol=[],mv=0,cap=4,NT=5;
  function pourSt(s,a,b){var A=s[a],Bt=s[b];if(!A.length||Bt.length>=cap)return null;var top=A[A.length-1];if(Bt.length&&Bt[Bt.length-1]!==top)return null;
    var n=s.map(function(x){return x.slice();});while(n[a].length&&n[a][n[a].length-1]===top&&n[b].length<cap)n[b].push(n[a].pop());return n;}
  function key(s){return s.map(function(x){return x.join('');}).sort().join('|');}
  function done(s){return s.every(function(x){return !x.length||(x.length===cap&&x.every(function(v){return v===x[0];}));});}
  function bfs(s0){var q=[[s0,[]]],seen={};seen[key(s0)]=1;var h=0;while(h<q.length&&h<30000){var cur=q[h++];if(done(cur[0]))return cur[1];
      for(var a=0;a<NT;a++)for(var b=0;b<NT;b++){if(a===b)continue;var n=pourSt(cur[0],a,b);if(!n)continue;var k=key(n);if(seen[k])continue;seen[k]=1;q.push([n,cur[1].concat([[a,b]])]);}}return null;}
  function gen(){for(var tr=0;tr<60;tr++){var u=shuf([0,0,0,0,1,1,1,1,2,2,2,2]);var s=[u.slice(0,4),u.slice(4,8),u.slice(8,12),[],[]];if(done(s))continue;var r=bfs(s);if(r&&r.length>=5){T0=s;sol=r;return;}}
    T0=[[0,1,0,1],[1,0,1,0],[2,2,2,2],[],[]];T0=[[0,1,0,1],[1,0,1,0],[2,2,2,2],[],[]];sol=bfs(T0)||[];}
  gen();tubes=T0.map(function(x){return x.slice();});
  var wrap=el('div','direction:ltr;display:flex;gap:10px;justify-content:center;align-items:flex-end;margin:10px auto;touch-action:manipulation',null,box),tb=[];
  for(var i=0;i<NT;i++){(function(i){var b=el('button',BT+'width:46px;height:'+(cap*34+12)+'px;display:flex;flex-direction:column-reverse;gap:2px;padding:4px;background:#1b2440;border-radius:8px 8px 18px 18px',null,wrap);tb[i]=b;b.onclick=function(){if(g.dead)return;tap(i);};})(i);}
  var rs=el('button',BT+'display:block;margin:6px auto;min-height:44px;padding:0 20px;background:rgba(255,255,255,.1);font-size:15px','איפוס',box);
  rs.onclick=function(){if(g.dead)return;tubes=T0.map(function(x){return x.slice();});sel=-1;mv=0;paint();};
  function paint(){for(var i=0;i<NT;i++){var b=tb[i];b.textContent='';b.style.outline=i===sel?'3px solid #ffe9b0':'none';tubes[i].forEach(function(v){el('div','width:36px;height:30px;border-radius:5px;background:'+COL[v],null,b);});}
    stat.textContent='שפיכות: '+mv;}
  function tap(i){if(g.won)return;if(sel<0){if(tubes[i].length){sel=i;tone(350,.05,'triangle',.04);paint();}return;}
    if(sel===i){sel=-1;paint();return;}
    var n=pourSt(tubes,sel,i);sel=-1;if(!n){tone(160,.1,'sawtooth',.04);paint();return;}
    tubes=n;mv++;tone(500,.08,'sine',.05);tone(380,.1,'sine',.04,.07);paint();
    if(done(tubes)){C.sfx('ok');g.tm.push(setTimeout(function(){g.win('כל צבע בצנצנת משלו. הגניזה נפתחת.');},400));}}
  g.solve=function(){tubes=T0.map(function(x){return x.slice();});for(var k=0;k<sol.length;k++){var n=pourSt(tubes,sol[k][0],sol[k][1]);if(n)tubes=n;}mv=sol.length;paint();if(done(tubes))g.win('כל צבע בצנצנת משלו. הגניזה נפתחת.');};
  paint();
});

/* 3. הגניזה: אקורדיון על ארגז. לחיצה: המפוח נפתח ונסגר ושומעים אקורד */
(function(){
  var g=grp(8.4,0,-37.9,-.5),wd=M(0x6a4524,.8),rd=M(0xa02a2a,.5),bk=M(0x1a1a20,.5),cr=M(0xe8e0cc,.5),i;
  mesh(g,new T.BoxGeometry(.6,.4,.4),wd,0,.2,0);mesh(g,new T.BoxGeometry(.64,.03,.44),M(0x4a3018,.8),0,.415,0);
  var ac=new T.Group();ac.position.set(0,.5,0);g.add(ac);
  mesh(ac,new T.BoxGeometry(.05,.3,.22),rd,-.2,.0,0);mesh(ac,new T.BoxGeometry(.05,.3,.22),rd,.2,.0,0);
  var bel=[];for(i=0;i<7;i++){var b=mesh(ac,new T.BoxGeometry(.05,.25,.2),i%2?bk:M(0x6a1a1a,.6),-.15+i*.05,0,0);bel.push(b);}
  for(i=0;i<5;i++)mesh(ac,new T.BoxGeometry(.02,.03,.02),cr,-.2,.08-i*.045,.12);
  mesh(ac,new T.BoxGeometry(.06,.2,.04),cr,.2,0,.12);
  var k0=0;
  C.items.a65_accordion=function(){k0=now()+1400;C.sfx('chat');C.toast('🪗 אקורדיון ישן על ארגז. הוא עדיין מנגן, בעיקר אקורד אחד.');[262,330,392].forEach(function(f,j){tone(f,.9,'sawtooth',.025,j*.02);});tone(196,1,'triangle',.03);};
  hit('a65_accordion',8.4,.6,-37.9,.5);
  ANI.push(function(t){var r=k0-now(),w=r>0?Math.sin((1400-r)/1400*Math.PI):0;var s=1+w*.7;for(var j=0;j<7;j++){bel[j].position.x=-.15+j*.05*s-w*.0;}ac.children[0].position.x=-.2-w*.1;ac.children[1].position.x=.2+w*.1;ac.position.y=.5+Math.sin(t*1.5)*.003;});
  feat('accordion','attic_genizah');
})();

/* 4. לול היונים: חלון עין שור עגול עם קרן ירח ואבק מרחף */
(function(){
  var g=grp(2.58,0,-48.3,-Math.PI/2),i;
  var wt=C.canvasTex(128,128,function(c,w,h){var gr=c.createRadialGradient(64,64,4,64,64,60);gr.addColorStop(0,'#c8d8ff');gr.addColorStop(.7,'#4a68a8');gr.addColorStop(1,'#1a2448');c.fillStyle=gr;c.fillRect(0,0,w,h);c.fillStyle='#fff';[[30,40],[88,30],[70,92],[40,80],[96,70],[56,22]].forEach(function(p){c.fillRect(p[0],p[1],2,2);});c.strokeStyle='#2a1a0a';c.lineWidth=5;c.beginPath();c.moveTo(64,0);c.lineTo(64,128);c.moveTo(0,64);c.lineTo(128,64);c.stroke();});
  var wm=new T.Mesh(new T.CircleGeometry(.4,32),new T.MeshBasicMaterial({map:wt}));wm.position.set(0,1.55,0);g.add(wm);
  mesh(g,new T.TorusGeometry(.4,.045,8,32),M(0x5a3a1a,.7),0,1.55,.02);
  mesh(g,new T.BoxGeometry(.9,.05,.16),M(0x5a3a1a,.7),0,1.07,.07);
  var beam=mesh(g,new T.CylinderGeometry(.45,.8,2.4,20,1,true),new T.MeshBasicMaterial({color:0xaac4ff,transparent:true,opacity:.07,side:T.DoubleSide,depthWrite:false}),0,.2,1.2,[-1.1,0,0]);
  beam.position.set(0,.75,1.0);beam.rotation.x=-.95;
  var dm=[],mm=new T.MeshBasicMaterial({color:0xdde8ff,transparent:true,opacity:.6,depthWrite:false}),dg=new T.SphereGeometry(.012,5,4);
  for(i=0;i<14;i++){var d=mesh(g,dg,mm,0,0,0);d.userData.s=Math.random()*10;dm.push(d);}
  var k0=0;
  C.items.a65_oculus=function(){k0=now()+900;C.sfx('chat');C.toast('🌙 עין שור עגולה. הירח נכנס ממנה בקרן דקה, והאבק רוקד בתוכה.');tone(880,.5,'sine',.03);tone(1320,.5,'sine',.02,.12);};
  hit('a65_oculus',2.3,1.55,-48.3,.5);
  ANI.push(function(t){var b=1+(k0>now()?1.5:0);beam.material.opacity=(.06+Math.sin(t*.6)*.015)*b;
    for(var j=0;j<14;j++){var d=dm[j],s=d.userData.s,k=(t*.04+s*.13)%1;d.position.set(Math.sin(t*.3+s)*.25*(.3+k),1.45-k*1.4,.2+k*1.6+Math.cos(t*.4+s)*.1);}});
  feat('oculus','attic_loft');
})();

/* 5. המחסן: עמוד שלטים עם חצים. לחיצה: הלוחות מסתובבים בחריקה */
(function(){
  var g=grp(-7.4,0,-43.8,.4),wd=M(0x7a5a2a,.85),pl=new T.Group(),i,sp=0;
  mesh(g,new T.CylinderGeometry(.04,.05,1.9,8),M(0x4a3018,.85),0,.95,0);mesh(g,new T.CylinderGeometry(.14,.16,.06,10),M(0x4a3018,.85),0,.03,0);
  g.add(pl);
  var tx=[['מרתף: 3 קומות למטה'],['מטבח (מתחת)'],['יציאה: לא כאן'],['הגג: בהצלחה']],yy=[1.65,1.4,1.15,.9],rr=[.1,-.15,.3,-.4];
  for(i=0;i<4;i++){var b=new T.Group();b.position.set(0,yy[i],0);b.rotation.y=rr[i];pl.add(b);
    mesh(b,new T.BoxGeometry(.55,.2,.025),wd,.22,0,0);mesh(b,new T.ConeGeometry(.1,.14,3),wd,.54,0,0,[0,0,-Math.PI/2]);
    var sg=new T.Mesh(new T.PlaneGeometry(.5,.16),new T.MeshBasicMaterial({map:signTex(256,80,tx[i],'#d8c090','#3a2410')}));sg.position.set(.22,0,.014);b.add(sg);
    var sg2=sg.clone();sg2.position.z=-.014;sg2.rotation.y=Math.PI;b.add(sg2);}
  var k0=0;
  C.items.a65_signpost=function(){k0=now()+2000;C.sfx('chat');C.toast('🪧 עמוד שלטים. כל החצים מצביעים לכיוונים שונים ואף אחד לא מדויק.');tone(240,.4,'sawtooth',.02);tone(300,.3,'sawtooth',.02,.25);};
  hit('a65_signpost',-7.4,1.2,-43.8,.55);
  ANI.push(function(t){var r=k0-now();if(r>0){var e=(2000-r)/2000;pl.rotation.y=Math.sin(e*Math.PI*2)*.25*(1-e);}else pl.rotation.y=0;});
  feat('signpost','attic_store');
})();

/* 6. לול היונים: מכונת תפירה מדוושת עם גלגל מסתובב */
(function(){
  var g=grp(-1.75,0,-48.4,Math.PI/2),dk=M(0x1e1e24,.4,.5),wd=M(0x6a4524,.8),i,sp=0,wheel,ped,ph=0;
  mesh(g,new T.BoxGeometry(.7,.05,.3),wd,0,.78,0);
  [-.3,.3].forEach(function(x){mesh(g,new T.BoxGeometry(.05,.78,.26),dk,x,.39,0);mesh(g,new T.BoxGeometry(.3,.03,.05),dk,x,.02,0);});
  ped=mesh(g,new T.BoxGeometry(.5,.02,.18),dk,0,.12,0);
  mesh(g,new T.BoxGeometry(.5,.03,.03),dk,0,.4,.0);
  wheel=mesh(g,new T.CylinderGeometry(.18,.18,.03,16),dk,.3,.42,.16,[Math.PI/2,0,0]);
  mesh(wheel,new T.CylinderGeometry(.015,.015,.01,6),M(0xb0a090,.3,.7),0,.02,0);
  var rod=mesh(g,new T.BoxGeometry(.015,.3,.015),M(0xb0a090,.3,.7),.34,.27,.17);
  mesh(g,new T.BoxGeometry(.42,.1,.1),dk,-.03,.88,0);mesh(g,new T.BoxGeometry(.12,.14,.1),dk,-.2,.95,0);
  mesh(g,new T.BoxGeometry(.015,.12,.015),M(0xb0a090,.3,.7),-.22,.84,0);
  mesh(g,new T.CylinderGeometry(.03,.03,.04,8),M(0xb02a2a,.6),.12,.99,0);mesh(g,new T.BoxGeometry(.2,.015,.15),M(0x3a6aa8,.9),-.15,.8,.15);
  var k0=0;
  C.items.a65_treadle=function(){k0=now()+2400;C.sfx('chat');C.toast('🧵 מכונת תפירה מדוושת. מתחת לדוושה יש עדיין חוט אדום מהפעם האחרונה.');for(var q=0;q<8;q++)tone(1400,.03,'square',.02,q*.1);};
  hit('a65_treadle',-1.75,.7,-48.4,.5);
  ANI.push(function(t){var r=k0-now(),on=r>0?Math.min(1,r/600):0;ph+=on*.25;wheel.rotation.y=ph;ped.rotation.x=Math.sin(ph)*.12;});
  feat('treadle','attic_loft');
})();

}catch(e){console.warn('r65_attic',e);}
});
