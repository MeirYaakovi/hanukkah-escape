/* wing_r70_attic: ריצה 56 - עליית הגג. משחק חדר אחד (attic_roof מסלול הפנסים) + 2 עצמים: תנור עץ (attic_genizah), בלון פורח (attic_secret). */
addWing('r70_attic', function(C){
try{
var T=C.THREE,FY=7.2;
C.feat=C.feat||[];
function reg(k,room){C.feat['attic_r70_'+k]=room;}
var G=new T.Group();G.position.set(0,FY,0);C.scene.add(G);G.visible=false;G.userData.r70=1;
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
    if(old&&!C.r70force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  f.roomId=id;f.isR70=true;f.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=f;(C.r70games=C.r70games||{})[id]=f;C.feats=C.feats||[];C.feats.push('r70:attic:'+key);reg(key,id);
}
function feat(k,room){C.feats=C.feats||[];C.feats.push('r70:attic:'+k);reg(k,room);}
function bx(g,w,h,d,m,x,y,z){return mesh(g,new T.BoxGeometry(w,h,d),m,x,y,z);}

/* 2. הגג: "מסלול הפנסים" - עוברים על כל קו בדיוק פעם אחת בלי להרים את האצבע (מסלול אוילר) */
game('attic_roof','lampwalk',function(box,g){
  head(box,'🏮 מסלול הפנסים','לחצו על פנס כדי להתחיל, ואז המשיכו לפנס סמוך. עוברים על כל קו בדיוק פעם אחת. אי אפשר לחזור על קו. צריך 2 לוחות.');
  var stat=el('div','text-align:center;font-size:14px;color:#bfe3ff;min-height:20px',null,box);
  var W=290,H=220,lvl=0,cur=-1,used=[],P,E,lines=[],nodes=[];
  var BD=[
    {P:[[60,190],[230,190],[230,100],[60,100],[145,28]],E:[[0,1],[1,2],[2,3],[3,0],[0,2],[1,3],[3,4],[2,4]]},
    {P:[0,1,2,3,4].map(function(k){var a=-Math.PI/2+k*2*Math.PI/5;return [145+Math.cos(a)*105,112+Math.sin(a)*92];}),E:[[0,1],[1,2],[2,3],[3,4],[4,0],[0,2],[1,3],[2,4],[3,0],[4,1]]}];
  var wrap=el('div','direction:ltr;position:relative;margin:8px auto;width:'+W+'px;height:'+H+'px;touch-action:manipulation',null,box);
  var NS='http://www.w3.org/2000/svg',svg=document.createElementNS(NS,'svg');svg.setAttribute('width',W);svg.setAttribute('height',H);svg.style.cssText='position:absolute;left:0;top:0';wrap.appendChild(svg);
  function eid(a,b){for(var k=0;k<E.length;k++)if(E[k][0]===a&&E[k][1]===b||E[k][0]===b&&E[k][1]===a)return k;return -1;}
  function build(){while(svg.firstChild)svg.removeChild(svg.firstChild);nodes.forEach(function(x){wrap.removeChild(x);});nodes=[];lines=[];cur=-1;
    var bd=BD[lvl];P=bd.P;E=bd.E;used=E.map(function(){return 0;});
    E.forEach(function(e){var l=document.createElementNS(NS,'line');l.setAttribute('x1',P[e[0]][0]);l.setAttribute('y1',P[e[0]][1]);l.setAttribute('x2',P[e[1]][0]);l.setAttribute('y2',P[e[1]][1]);l.setAttribute('stroke-width','5');svg.appendChild(l);lines.push(l);});
    P.forEach(function(p,k){var b=el('button',BT+'position:absolute;width:42px;height:42px;border-radius:50%;font-size:20px;left:'+(p[0]-21)+'px;top:'+(p[1]-21)+'px;background:#3a2a4a','🏮',wrap);b.onclick=function(){tap(k);};nodes.push(b);});
    paint();}
  function left(){return used.filter(function(u){return!u;}).length;}
  function paint(){lines.forEach(function(l,k){l.setAttribute('stroke',used[k]?'#ffcf5a':'#6a74a0');});
    nodes.forEach(function(b,k){b.style.background=k===cur?'#c07a20':'#3a2a4a';});
    stat.textContent='לוח '+(lvl+1)+'/2 · נותרו '+left()+' קווים';}
  function next(){C.sfx('ok');lvl++;if(lvl>=2){g.win('כל הקווים דולקים, מסלול אחד ללא חזרות! השער נפתח.');return;}g.tm.push(setTimeout(function(){if(!g.dead)build();},600));}
  function stuck(){if(cur<0||!left())return false;for(var k=0;k<P.length;k++){var e=eid(cur,k);if(e>=0&&!used[e])return false;}return true;}
  function tap(k){if(g.won)return;if(cur<0){cur=k;tone(400,.06,'sine',.04);paint();return;}
    var e=eid(cur,k);if(e<0||used[e]||k===cur){C.sfx('bad');return;}
    used[e]=1;cur=k;tone(380+left()*40,.07,'sine',.04);paint();
    if(!left()){next();return;}
    if(stuck()){stat.textContent='המסלול נתקע. מתחילים מחדש...';C.sfx('bad');g.tm.push(setTimeout(function(){if(!g.dead)build();},800));}}
  function euler(){var n=P.length,u=E.map(function(){return 0;}),path=[];
    function go(v,c){if(c===E.length)return true;for(var k=0;k<n;k++){var e=eid(v,k);if(e>=0&&!u[e]){u[e]=1;path.push(k);if(go(k,c+1))return true;path.pop();u[e]=0;}}return false;}
    for(var s=0;s<n;s++){path=[s];u=E.map(function(){return 0;});if(go(s,0))return path;}return null;}
  build();
  g.solve=function(){var k=0;while(!g.won&&k++<3){build();var p=euler();if(!p)break;p.forEach(function(x){if(!g.won)tap(x);});}if(!g.won)g.win('כל הקווים דולקים, מסלול אחד ללא חזרות! השער נפתח.');};
});

/* 3. הגניזה: תנור עץ קטן עם להבה */
(function(){
  var g=grp(7.9,0,-39.3,0),dk=M(0x24242a,.55,.6),i;
  mesh(g,new T.BoxGeometry(.5,.05,.4),M(0x5a4a3a,.9),0,.025,0);
  var bd=mesh(g,new T.BoxGeometry(.44,.5,.34),dk,0,.3,0);
  mesh(g,new T.CylinderGeometry(.05,.05,.55,8),dk,.13,.85,-.05);
  mesh(g,new T.BoxGeometry(.3,.025,.3),M(0x3a3a42,.5,.6),0,.56,0);
  var fl=new T.MeshBasicMaterial({color:0xff8a20});
  mesh(g,new T.BoxGeometry(.24,.2,.01),fl,0,.3,.175);
  mesh(g,new T.BoxGeometry(.3,.28,.01),dk,0,.3,.17).visible=false;
  var fa=mesh(g,new T.ConeGeometry(.06,.14,5),B(0xffd040),0,.27,.17),fb=mesh(g,new T.ConeGeometry(.04,.1,5),B(0xff5a20),.05,.25,.17);
  var em=[],eg=new T.BoxGeometry(.015,.015,.015),eb=B(0xffa030);
  for(i=0;i<4;i++){var e=mesh(g,eg,eb,0,.9,0);e.visible=false;em.push(e);}
  var k0=0;
  C.items.a70_stove=function(){k0=now()+2600;C.sfx('chat');C.toast('🔥 תנור עץ קטן. הוא חם, מנוצץ ובטוח. גם המאמרים על הצטננות בעליית הגג מסכימים איתו.');tone(110,.25,'sawtooth',.03);tone(200,.1,'square',.025,.12);};
  hit("a70_stove",7.9,.5,-39.3,.45);
  ANI.push(function(t){var on=k0>now(),q=on?1.8:1;fa.scale.set(1,(.8+.35*Math.sin(t*13))*q,1);fb.scale.set(1,(.8+.4*Math.sin(t*17+1))*q,1);fl.color.setHex(Math.sin(t*9)>.3?0xff9a30:0xff7a18);
    for(i=0;i<4;i++){var s=em[i];if(on){var u=(t*.8+i*.25)%1;s.visible=true;s.position.set(.13+Math.sin(u*9+i)*.05,.9+u*.6,-.05);}else s.visible=false;}});
  feat('stove','attic_genizah');
})();

/* 5. המחבוא: בלון פורח (דגם) על מעמד, עם להבת מבער */
(function(){
  var g=grp(-7.4,0,-50.9,0.3),wd=M(0x6a4a2a,.8);
  mesh(g,new T.CylinderGeometry(.16,.2,.5,8),wd,0,.25,0);
  mesh(g,new T.BoxGeometry(.4,.03,.4),M(0x4a3018,.8),0,.52,0);
  var bl=new T.Group();bl.position.set(0,.8,0);g.add(bl);
  var bg=new T.SphereGeometry(.28,12,10);
  var bb=mesh(bl,bg,M(0xc83a3a,.6),0,.4,0);bb.scale.y=1.2;
  mesh(bl,new T.TorusGeometry(.275,.03,5,14),M(0xf0d070,.6),0,.4,0,[Math.PI/2,0,0]).scale.set(1,1,1);
  mesh(bl,new T.CylinderGeometry(.1,.04,.12,8),M(0xc83a3a,.6),0,.05,0);
  mesh(bl,new T.BoxGeometry(.14,.1,.14),M(0x8a5a2a,.9),0,-.18,0);
  [[-.06,-.06],[.06,-.06],[-.06,.06],[.06,.06]].forEach(function(p){mesh(bl,new T.BoxGeometry(.006,.2,.006),M(0x333333,.8),p[0],-.02,p[1]).rotation.z=0;});
  var fm=B(0xffa030),fl=mesh(bl,new T.ConeGeometry(.03,.09,5),fm,0,-.02,0);fl.visible=true;
  var k0=0;
  C.items.a70_balloon=function(){k0=now()+2600;C.sfx('chat');C.toast('🎈 דגם בלון פורח. הוא עולה בחוץ ויורד במחשבה, כמו כל מי שמתכנן חופשה שלא נגמרה.');tone(150,.5,'sawtooth',.02);tone(190,.4,'sawtooth',.02,.3);};
  hit("a70_balloon",-7.4,1.0,-50.9,.45);
  ANI.push(function(t){var on=k0>now();bl.position.y=.8+Math.sin(t*(on?3:1.1))*(on?.07:.025);bl.rotation.y=Math.sin(t*.6)*.4;bl.rotation.z=Math.sin(t*(on?2.4:.9))*.05;fl.scale.y=on?1.5+.5*Math.sin(t*20):.5+.2*Math.sin(t*9);});
  feat('balloon','attic_secret');
})();

}catch(e){console.warn('r70_attic',e);}
});
