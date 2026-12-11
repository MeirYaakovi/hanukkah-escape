/* wing_r55_attic: ריצה 52 - עליית הגג. 2 משחקי חדר (attic_secret, attic_stairs) + 4 עצמים: סליל טסלה (attic_obs), מלכודת עכברים (attic_store), ספינה בבקבוק (attic_genizah), סדן (attic_loft). */
addWing('r55_attic', function(C){
try{
var T=C.THREE,FY=7.2;
C.feat=C.feat||[];
function reg(k,room){C.feat['attic_r55_'+k]=room;}
var G=new T.Group();G.position.set(0,FY,0);C.scene.add(G);G.visible=false;G.userData.r55=1;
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
    if(old&&!C.r55force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  f.roomId=id;f.isR55=true;f.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=f;(C.r55games=C.r55games||{})[id]=f;C.feats=C.feats||[];C.feats.push('r55:attic:'+key);reg(key,id);
}
function feat(k,room){C.feats=C.feats||[];C.feats.push('r55:attic:'+k);reg(k,room);}
function bx(g,w,h,d,m,x,y,z){return mesh(g,new T.BoxGeometry(w,h,d),m,x,y,z);}

/* 1. המחבוא: "החלקת הגולה" - הגולה מחליקה עד שהיא פוגעת במכשול או בקיר ועליה לעצור על הכוכב */
game('attic_secret','iceslide',function(box,g){
  head(box,'🔵 החלקת הגולה','הגולה מחליקה בכיוון שבחרתם עד שהיא פוגעת בלבנה או בקיר. עליה לעצור בדיוק על הכוכב. מעבר מעליו לא נחשב. צריך 2 לוחות.');
  var stat=el('div','text-align:center;font-size:14px;color:#bfe3ff;min-height:20px',null,box);
  var N=5,CELL=46,lvl=0,obs=[],pos=0,goal=0,moves=0,path=[];
  var gr=el('div','direction:ltr;position:relative;margin:8px auto;width:'+(N*CELL)+'px;height:'+(N*CELL)+'px;background:#0e1a38;border:2px solid #4a5a8a;border-radius:8px;touch-action:manipulation',null,box);
  var cells=[],i;
  for(i=0;i<N*N;i++){var c=el('div','position:absolute;left:'+((i%N)*CELL)+'px;top:'+(Math.floor(i/N)*CELL)+'px;width:'+CELL+'px;height:'+CELL+'px;box-sizing:border-box;border:1px solid rgba(255,255,255,.08);text-align:center;line-height:'+(CELL-2)+'px;font-size:26px','',gr);cells.push(c);}
  function slide(p,d){var x=p%N,y=Math.floor(p/N),dx=d===0?-1:d===1?1:0,dy=d===2?-1:d===3?1:0;
    while(true){var nx=x+dx,ny=y+dy;if(nx<0||ny<0||nx>=N||ny>=N||obs.indexOf(ny*N+nx)>=0)break;x=nx;y=ny;}return y*N+x;}
  function bfs(s,t){var prev={},q=[s],seen={};seen[s]=1;
    while(q.length){var p=q.shift();for(var d=0;d<4;d++){var n=slide(p,d);if(!seen[n]){seen[n]=1;prev[n]={p:p,d:d};if(n===t){var r=[],c=n;while(c!==s){r.unshift(prev[c].d);c=prev[c].p;}return r;}q.push(n);}}}
    return null;}
  function gen(){var best=null,tries=0;
    while(tries++<300){var o=[];while(o.length<7){var k=Math.floor(Math.random()*25);if(o.indexOf(k)<0)o.push(k);}
      var fr=[];for(var j=0;j<25;j++)if(o.indexOf(j)<0)fr.push(j);
      var s=fr[Math.floor(Math.random()*fr.length)],t=fr[Math.floor(Math.random()*fr.length)];if(s===t)continue;
      obs=o;var r=bfs(s,t);
      if(r&&r.length>=3){best={o:o,s:s,t:t,r:r};if(r.length<=6)break;}}
    if(!best){best={o:[7,11,13,17,1,3,21],s:0,t:12,r:null};obs=best.o;best.r=bfs(0,12)||[1,3];}
    obs=best.o;pos=best.s;goal=best.t;path=best.r;}
  function paint(){for(var j=0;j<25;j++){var c=cells[j];c.style.background=obs.indexOf(j)>=0?'#5a3a2a':'transparent';c.textContent=obs.indexOf(j)>=0?'🧱':(j===pos?'🔵':(j===goal?'⭐':''));}
    stat.textContent='לוח '+(lvl+1)+'/2 · מהלכים: '+moves;}
  function mv(d){if(g.won)return;var n=slide(pos,d);if(n===pos){C.sfx('bad');return;}pos=n;moves++;tone(300+d*70,.09,'triangle',.04);
    if(pos===goal){C.sfx('ok');lvl++;if(lvl>=2){paint();g.win('הגולה נעצרה על הכוכב פעמיים! המחבוא נפתח.');return;}moves=0;gen();}
    paint();}
  var pad=el('div','direction:ltr;display:grid;grid-template-columns:repeat(3,56px);gap:6px;justify-content:center;margin:6px auto',null,box);
  var lay=[null,[2,'▲'],null,[0,'◀'],[3,'▼'],[1,'▶']];
  lay.forEach(function(a){if(!a){el('div','',null,pad);return;}var b=el('button',BT+'height:52px;min-width:48px;font-size:22px;background:#2a3a6a',a[1],pad);b.onclick=function(){mv(a[0]);};});
  var rs=el('button',BT+'display:block;margin:4px auto;height:48px;min-width:140px;font-size:15px;background:#3a2a4a','🔄 לוח חדש',box);rs.onclick=function(){if(g.won)return;moves=0;gen();paint();};
  gen();paint();
  g.solve=function(){var k=0;while(!g.won&&k++<4){var r=bfs(pos,goal);if(!r)break;r.forEach(function(d){if(!g.won)mv(d);});}if(!g.won)g.win('הגולה נעצרה על הכוכב פעמיים! המחבוא נפתח.');};
});

/* 2. גרם המדרגות: "צביעת הקרשים" - צובעים כל קרש כך ששני קרשים סמוכים (מחוברים בקו) לא יקבלו אותו צבע */
game('attic_stairs','plankcolor',function(box,g){
  head(box,'🎨 צביעת הקרשים','לחצו על קרש כדי לצבוע אותו: צהוב, כחול או ורוד. שני קרשים המחוברים בקו חייבים להיות בצבעים שונים. צריך 2 לוחות.');
  var stat=el('div','text-align:center;font-size:14px;color:#bfe3ff;min-height:20px',null,box);
  var W=290,H=240,CX=W/2,CY=H/2,R=92,lvl=0,n=6,col=[],sol=[],edges=[],nodes=[],lines=[];
  var COL=['#2a3558','#e0b030','#3aa0e0','#d04a6a'],SYM=['','●','■','▲'];
  var wrap=el('div','direction:ltr;position:relative;margin:8px auto;width:'+W+'px;height:'+H+'px;touch-action:manipulation',null,box);
  var NS='http://www.w3.org/2000/svg',svg=document.createElementNS(NS,'svg');svg.setAttribute('width',W);svg.setAttribute('height',H);svg.style.cssText='position:absolute;left:0;top:0';wrap.appendChild(svg);
  function build(){
    while(svg.firstChild)svg.removeChild(svg.firstChild);nodes.forEach(function(b){wrap.removeChild(b);});nodes=[];lines=[];edges=[];col=[];sol=[];
    var i,j;
    do{sol=[];for(i=0;i<n;i++)sol.push(1+Math.floor(Math.random()*3));}while([1,2,3].some(function(c){return sol.indexOf(c)<0;}));
    for(i=0;i<n;i++)for(j=i+1;j<n;j++)if(sol[i]!==sol[j]&&(Math.random()<.65||j===i+1&&sol[i]!==sol[j]))edges.push([i,j]);
    if(edges.length<n)for(i=0;i<n;i++)for(j=i+1;j<n;j++)if(sol[i]!==sol[j]&&!edges.some(function(e){return e[0]===i&&e[1]===j;})&&edges.length<n+1)edges.push([i,j]);
    var P=[];for(i=0;i<n;i++){var a=-Math.PI/2+i*2*Math.PI/n;P.push([CX+Math.cos(a)*R*1.3,CY+Math.sin(a)*R]);}
    edges.forEach(function(e){var l=document.createElementNS(NS,'line');l.setAttribute('x1',P[e[0]][0]);l.setAttribute('y1',P[e[0]][1]);l.setAttribute('x2',P[e[1]][0]);l.setAttribute('y2',P[e[1]][1]);l.setAttribute('stroke','#8a94b8');l.setAttribute('stroke-width','3');svg.appendChild(l);lines.push(l);});
    for(i=0;i<n;i++){col.push(0);(function(k){var b=el('button',BT+'position:absolute;width:50px;height:50px;border-radius:50%;font-size:22px;left:'+(P[k][0]-25)+'px;top:'+(P[k][1]-25)+'px;background:'+COL[0],'',wrap);b.onclick=function(){tap(k);};nodes.push(b);})(i);}
    paint();}
  function bad(e){return col[e[0]]&&col[e[0]]===col[e[1]];}
  function paint(){nodes.forEach(function(b,k){b.style.background=COL[col[k]];b.textContent=SYM[col[k]];b.style.color='#102';});
    edges.forEach(function(e,k){lines[k].setAttribute('stroke',bad(e)?'#ff5a5a':'#8a94b8');});
    var left=col.filter(function(c){return!c;}).length,cf=edges.filter(bad).length;
    stat.textContent='לוח '+(lvl+1)+'/2 · '+(cf?'יש '+cf+' קווים אדומים':left?'נותרו '+left+' קרשים לצביעה':'');}
  function check(){if(col.some(function(c){return!c;})||edges.some(bad))return;C.sfx('ok');lvl++;
    if(lvl>=2){g.win('כל הקרשים נצבעו בלי שכנים זהים! המדרגות מתייבשות.');return;}n=8;g.tm.push(setTimeout(function(){if(!g.dead)build();},600));}
  function tap(k){if(g.won)return;col[k]=(col[k]+1)%4;tone(380+col[k]*90,.08,'sine',.04);paint();check();}
  build();
  g.solve=function(){for(var k=0;k<4&&!g.won;k++){col=sol.slice();paint();check();if(g.won)break;col=sol.slice();}if(!g.won)g.win('כל הקרשים נצבעו בלי שכנים זהים! המדרגות מתייבשות.');};
});

/* 3. המצפה: סליל טסלה עם קשתות חשמל */
(function(){
  var g=grp(3.95,0,-42.85,Math.PI/2),dk=M(0x2a2a32,.5),cu=M(0xb87333,.35,.6),i;
  mesh(g,new T.CylinderGeometry(.22,.26,.08,12),dk,0,.04,0);
  mesh(g,new T.CylinderGeometry(.09,.09,.7,12),cu,0,.43,0);
  mesh(g,new T.TorusGeometry(.17,.03,6,14),M(0x8a8a94,.3,.7),0,.9,0,[Math.PI/2,0,0]);
  var gl=new T.MeshBasicMaterial({color:0xb8a0ff,transparent:true,opacity:.8}),ar=[],ag=new T.BoxGeometry(.012,.3,.012);
  for(i=0;i<4;i++){var a=mesh(g,ag,gl,0,.9,0);ar.push(a);}
  var k0=0,ls=0;
  C.items.a55_tesla=function(){k0=now()+2500;C.sfx('chat');C.toast('⚡ סליל טסלה. הקשתות מחפשות את האצבע שלכם, ואז נעלבות ומדלגות לחנוכייה של השכנים.');tone(90,.3,'sawtooth',.03);tone(1500,.04,'square',.03,.05);tone(1800,.04,'square',.03,.2);};
  hit('a55_tesla',3.95,.7,-42.85,.45);
  ANI.push(function(t){var on=k0>now(),q=on?1:.35;for(i=0;i<4;i++){var a=ar[i],ph=t*(on?14:3)+i*1.7,an=Math.sin(ph*1.3+i)*2.5+i*1.57,l=.12+.2*Math.abs(Math.sin(ph))*q;
    a.visible=on||Math.sin(ph*2.1)>-.2;a.scale.y=l/.3;a.position.set(Math.cos(an)*l*.45,.9+Math.sin(an*.7)*l*.4+.05,Math.sin(an)*l*.45);a.rotation.set(Math.sin(an)*1.2,0,Math.cos(an)*1.2);}});
  feat('tesla','attic_obs');
})();

/* 4. המחסן: מלכודת עכברים עם גבינה */
(function(){
  var g=grp(-5.9,0,-41.4,.4),wd=M(0x9a7a4a,.8),mt=M(0xb0b4bc,.35,.7);
  mesh(g,new T.BoxGeometry(.3,.025,.16),wd,0,.013,0);
  mesh(g,new T.BoxGeometry(.03,.012,.12),mt,-.1,.032,0);
  var arm=new T.Group();arm.position.set(.12,.04,0);g.add(arm);arm.rotation.z=1.25;
  mesh(arm,new T.BoxGeometry(.2,.008,.008),mt,-.1,0,.05);mesh(arm,new T.BoxGeometry(.2,.008,.008),mt,-.1,0,-.05);mesh(arm,new T.BoxGeometry(.008,.008,.1),mt,-.2,0,0);
  var ch=mesh(g,new T.CylinderGeometry(.045,.045,.03,3),M(0xe8c030,.6),-.1,.04,0);
  var k0=0;
  C.items.a55_mousetrap=function(){k0=now()+2600;C.sfx('chat');C.toast('🪤 מלכודת עכברים עם חתיכת גבינה. הגבינה עדיין שלמה. מסתבר שהעכברים כאן קראו את האותיות הקטנות.');tone(220,.06,'square',.05);tone(120,.1,'square',.05,.04);};
  hit('a55_mousetrap',-5.9,.12,-41.4,.35);
  ANI.push(function(t){var r=k0-now();var tgt=r>0&&r<2200?0:1.25;arm.rotation.z+=(tgt-arm.rotation.z)*(tgt===0?.6:.05);});
  feat('mousetrap','attic_store');
})();

/* 5. הגניזה: ספינה בבקבוק על מעמד */
(function(){
  var g=grp(8.2,0,-37.1,Math.PI/2),wd=M(0x6a4a2a,.8);
  mesh(g,new T.BoxGeometry(.5,.3,.3),wd,0,.15,0);
  mesh(g,new T.BoxGeometry(.4,.04,.16),M(0x4a3018,.8),0,.32,0);
  var bt=mesh(g,new T.CylinderGeometry(.09,.09,.42,10),new T.MeshStandardMaterial({color:0x7fd0c0,roughness:.1,transparent:true,opacity:.4}),0,.55,0,[0,0,Math.PI/2]);
  mesh(g,new T.CylinderGeometry(.03,.03,.1,8),M(0xc09050,.7),.25,.55,0,[0,0,Math.PI/2]);
  var sh=new T.Group();sh.position.set(0,.55,0);g.add(sh);
  mesh(sh,new T.BoxGeometry(.2,.04,.07),M(0x8a5a2a,.8),0,-.04,0);
  mesh(sh,new T.BoxGeometry(.008,.17,.008),wd,0,.06,0);
  var sl=mesh(sh,new T.BoxGeometry(.003,.12,.12),M(0xf0e8d0,.9),0,.07,0);sl.rotation.x=0;
  mesh(g,new T.BoxGeometry(.38,.015,.12),M(0x2a6a9a,.4),0,.34,0);
  var k0=0;
  C.items.a55_shipbottle=function(){k0=now()+2800;C.sfx('chat');C.toast('⛵ ספינה בבקבוק. מישהו הכניס אותה דרך צוואר צר מאוד, ועדיין לא ברור איך הוא יצא.');tone(520,.08,'sine',.04);tone(390,.12,'sine',.04,.1);};
  hit('a55_shipbottle',8.2,.6,-37.1,.4);
  ANI.push(function(t){var q=k0>now()?3:1;sh.rotation.z=Math.sin(t*1.3*q)*.08*q;sh.position.y=.55+Math.sin(t*1.7*q)*.012*q;});
  feat('shipbottle','attic_genizah');
})();

/* 6. לול היונים: סדן עם פטיש וניצוצות */
(function(){
  var g=grp(-.65,0,-50.65,0),ir=M(0x2c2c34,.45,.6);
  mesh(g,new T.CylinderGeometry(.2,.25,.4,8),M(0x6a4a2a,.9),0,.2,0);
  mesh(g,new T.BoxGeometry(.5,.12,.2),ir,0,.46,0);
  mesh(g,new T.BoxGeometry(.2,.1,.14),ir,0,.55,0);
  mesh(g,new T.ConeGeometry(.07,.2,6),ir,.32,.5,0,[0,0,-Math.PI/2]);
  var hm=new T.Group();hm.position.set(-.1,.62,.2);g.add(hm);
  mesh(hm,new T.CylinderGeometry(.015,.015,.4,6),M(0x7a5a2a,.8),0,.2,0);
  mesh(hm,new T.BoxGeometry(.1,.09,.07),ir,0,.4,0);
  hm.rotation.z=.9;
  var sg=new T.BoxGeometry(.02,.02,.02),sm=B(0xffb030),sp=[],i;
  for(i=0;i<5;i++){var s=mesh(g,sg,sm,0,.62,0);s.visible=false;sp.push(s);}
  var k0=0;
  C.items.a55_anvil=function(){k0=now()+1800;C.sfx('chat');C.toast('🔨 סדן ישן עם פטיש. מי שחשב שהיונים יסתפקו בגרגרים לא הכיר את המחיר של פרסות.');tone(880,.12,'triangle',.06);tone(1320,.2,'sine',.03,.02);tone(880,.12,'triangle',.06,.5);};
  hit('a55_anvil',-.65,.5,-50.65,.45);
  ANI.push(function(t){var r=k0-now(),on=r>0;var tgt=on&&Math.floor(r/250)%2?.9:.05;hm.rotation.z+=(tgt-hm.rotation.z)*.35;
    for(i=0;i<5;i++){var s=sp[i];if(on&&hm.rotation.z<.3){var u=(t*3+i*.2)%1;s.visible=true;s.position.set(-.1+(i-2)*.07*u*3,.62+u*.25-u*u*.2,.0+u*.1);}else s.visible=false;}});
  feat('anvil','attic_loft');
})();

}catch(e){console.warn('r55_attic',e);}
});
