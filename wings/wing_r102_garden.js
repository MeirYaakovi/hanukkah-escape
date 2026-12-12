/* wing_r102_garden: ריצה 102 - הגן. 2 משחקים (g_green גן הבינארי, g_stable יתרון הסוסים; 50/50, CASTLE.r102force) + 4 עצמים. */
addWing('r102_garden', function(C){
try{
var T=C.THREE,PI=Math.PI,inG=false,hits=[],gt=0;
var grp=new T.Group();grp.visible=false;C.scene.add(grp);grp.userData.r102=1;
var MC={};function M(c,r,m){var k=c+'_'+r+'_'+(m||0);return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:c,roughness:r==null?.85:r,metalness:m||0}));}
function mesh(par,geo,mat,x,y,z){var m=new T.Mesh(geo,mat);m.position.set(x,y,z);par.add(m);return m;}
var GB=new T.BoxGeometry(1,1,1),GS=new T.SphereGeometry(1,8,6),GC8=new T.CylinderGeometry(1,1,1,8),GCN=new T.ConeGeometry(1,1,8);
function Bx(par,w,h,d,mat,x,y,z){var m=mesh(par,GB,mat,x,y,z);m.scale.set(w,h,d);return m;}
function El(par,rx,ry,rz,mat,x,y,z){var m=mesh(par,GS,mat,x,y,z);m.scale.set(rx,ry,rz);return m;}
function Cy(par,rt,h,mat,x,y,z){var m=mesh(par,GC8,mat,x,y,z);m.scale.set(rt,h,rt);return m;}
function Cn(par,r,h,mat,x,y,z){var m=mesh(par,GCN,mat,x,y,z);m.scale.set(r,h,r);return m;}
function G(x,y,z,ry){var g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry||0;grp.add(g);return g;}
function hit(name,x,y,z,r){var h=C.mkHit(name,x,y,z,r);h.visible=false;hits.push(h);return h;}
var cp={x:0,z:0};function anim(x,z,f){C.winAnim.push(function(t){gt=t;if(inG&&Math.abs(cp.x-x)<10&&Math.abs(cp.z-z)<10)f(t);});}
var AC=null;
function tone(f,d,type,v,delay){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),n=AC.createGain(),t0=AC.currentTime+(delay||0);o.type=type||'sine';o.frequency.value=f;n.gain.setValueAtTime(v||.06,t0);n.gain.exponentialRampToValueAtTime(.0005,t0+d);o.connect(n);n.connect(AC.destination);o.start(t0);o.stop(t0+d+.02);}catch(e){}}
var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
trk.onBeforeRender=function(rd,sc,cam){cp.x=cam.position.x;cp.z=cam.position.z;var on=cam.position.x>12.8&&cam.position.z>-12&&cam.position.z<37;if(on!==inG){inG=on;grp.visible=on;hits.forEach(function(h){h.visible=on;});}};
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function head(box,title,sub){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;text-align:center;margin:4px 0',title,box);el('div','font-size:14px;opacity:.85;text-align:center;margin-bottom:8px;line-height:1.4',sub,box);return el('div','text-align:center;font-size:15px;min-height:22px;margin:6px 0',null,box);}
var BT='border-radius:14px;border:2px solid rgba(255,255,255,.3);color:#fff;cursor:pointer;touch-action:manipulation;padding:0;';
function F102(key,room){C.feat=C.feat||{};C.feat['garden_r102_'+key]=room;C.feats=C.feats||[];C.feats.push('r102:garden-'+key);}
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}last=g;
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r102force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  nf.roomId=id;nf.isR24=true;nf.isR102=true;C.r102games=C.r102games||{};C.r102games[id]=nf;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=nf;F102('game_'+key,id);
}






/* משחק 1. g_orchard: "גלגול התפוח" - לוח חלקלק 6x6. התפוח מתגלגל עד שהוא נתקל בעץ או בגדר; רק הסל עוצר אותו */
variant('g_orchard','apple-roll',function(box,g){
  var N=6,wall,sp,gp,cur,moves=0,path=[];
  var D=[[-1,0],[1,0],[0,-1],[0,1]],AR=['⬆','⬇','⬅','➡'];
  function rnd(n){return Math.floor(Math.random()*n);}
  function roll(w,p,d){var r=p[0],c=p[1];for(;;){var nr=r+D[d][0],nc=c+D[d][1];if(nr<0||nc<0||nr>=N||nc>=N||w[nr][nc]===1)break;r=nr;c=nc;if(w[r][c]===2)break;}return [r,c];}
  function bfs(w,s,t){var q=[[s[0],s[1],[]]],seen={};seen[s[0]*N+s[1]]=1;
    while(q.length){var x=q.shift();if(x[0]===t[0]&&x[1]===t[1])return x[2];
      for(var d=0;d<4;d++){var p=roll(w,[x[0],x[1]],d),k=p[0]*N+p[1];if(!seen[k]){seen[k]=1;q.push([p[0],p[1],x[2].concat(d)]);}}}
    return null;}
  function gen(){for(var tries=0;tries<4000;tries++){
      var w=[];for(var r=0;r<N;r++){w.push([0,0,0,0,0,0]);}
      var n=0;while(n<9){var r=rnd(N),c=rnd(N);if(!w[r][c]){w[r][c]=1;n++;}}
      var s=[rnd(N),rnd(N)],t=[rnd(N),rnd(N)];if(w[s[0]][s[1]]||w[t[0]][t[1]]||(s[0]===t[0]&&s[1]===t[1]))continue;
      w[t[0]][t[1]]=2;var p=bfs(w,s,t);if(p&&p.length>=5&&p.length<=8){wall=w;sp=s;gp=t;path=p;return;}}
    wall=[[0,0,0,0,0,0],[0,1,0,0,0,0],[0,0,0,0,1,0],[0,0,0,0,0,0],[0,0,1,0,0,0],[0,0,0,0,0,2]];sp=[0,0];gp=[5,5];path=bfs(wall,sp,gp)||[1,3];}
  gen();cur=[sp[0],sp[1]];
  head(box,'🍎 גלגול התפוח','הפרדס משופע וחלקלק. התפוח מתגלגל בכיוון שבחרתם ולא עוצר עד שהוא פוגע בעץ 🌳 או בגדר. רק הסל 🧺 תופס אותו באמצע הדרך. הביאו את התפוח אל הסל.');
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:22px;direction:rtl',null,box);
  var gr=el('div','display:grid;grid-template-columns:repeat(6,44px);gap:3px;justify-content:center;direction:ltr;margin:8px 0',null,box),cells=[];
  for(var r=0;r<N;r++)for(var c=0;c<N;c++)cells.push(el('div','width:44px;height:44px;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:26px;background:#4a7a38;border:1px solid rgba(255,255,255,.18)',null,gr));
  var pad=el('div','display:grid;grid-template-columns:repeat(3,56px);grid-template-rows:repeat(2,56px);gap:6px;justify-content:center;direction:ltr;margin:6px 0',null,box);
  var bpos=[[0,1],[1,0],[1,1],[1,2]],bdir=[0,2,1,3];
  for(var i=0;i<4;i++)(function(d){var b=el('button',BT+'min-width:56px;min-height:56px;font-size:26px;background:#6a4a2a;grid-column:'+(bpos[i][1]+1)+';grid-row:'+(bpos[i][0]+1),AR[d],pad);b.onclick=function(){go(d);};})(bdir[i]);
  var rs=el('button',BT+'display:block;margin:6px auto;min-height:48px;min-width:140px;font-size:16px;background:#3a3a3a','התחילו מחדש',box);
  rs.onclick=function(){cur=[sp[0],sp[1]];moves=0;paint();};
  function paint(){for(var r=0;r<N;r++)for(var c=0;c<N;c++){var v=wall[r][c],t=v===1?'🌳':v===2?'🧺':'';if(cur[0]===r&&cur[1]===c)t='🍎';cells[r*N+c].textContent=t;cells[r*N+c].style.background=(r===sp[0]&&c===sp[1])?'#6a8a3a':'#4a7a38';}
    st.textContent='גלגולים: '+moves;}
  function go(d){if(g.won)return;var p=roll(wall,cur,d);if(p[0]===cur[0]&&p[1]===cur[1]){st.textContent='התפוח לא זז: יש שם עץ או גדר.';C.sfx('bad');return;}
    cur=p;moves++;paint();C.sfx('chat');if(wall[cur[0]][cur[1]]===2)g.tm.push(setTimeout(function(){g.win('התפוח נחת בסל בגלגול '+moves+'. הפרדסן מצדיע לכם ומחביא את העץ שבדרך.');},400));}
  paint();
  g.solve=function(){cur=[sp[0],sp[1]];moves=0;for(var i=0;i<path.length;i++)go(path[i]);};
});

/* משחק 2. g_pond: "ספירת הברווזים" - מעגל ברווזים; סופרים כל k-י ומוציאים. בוחרים מאיפה מתחילים כך שהברווז הזהוב ישאר אחרון */
variant('g_pond','duck-count',function(box,g){
  var R=0,RN=3,N,K,tg,alive,busy=false,els=[];
  function rnd(n){return Math.floor(Math.random()*n);}
  function order(s){var a=[],i;for(i=0;i<N;i++)a.push(i);var pos=s,out=[];pos=a.indexOf(s);while(a.length>1){pos=(pos+K-1)%a.length;out.push(a.splice(pos,1)[0]);if(pos>=a.length)pos=0;}return {out:out,last:a[0]};}
  function setup(){N=6+R+rnd(2);K=2+Math.min(R,2)+(R>0&&rnd(2)?0:0);tg=rnd(N);}
  head(box,'🦆 ספירת הברווזים','הברווזים עומדים במעגל. סופרים מברווז ההתחלה שתבחרו, הוא מספר 1, בכיוון השעון. כל ברווז במספר המתאים עוזב את המעגל, וממשיכים לספור מהברווז שאחריו. הברווז הזהוב חייב להיות האחרון שנשאר. בחרו מאיפה מתחילים.');
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:44px;direction:rtl;line-height:1.4',null,box);
  var ring=el('div','position:relative;width:300px;height:300px;margin:6px auto -12px;direction:ltr;transform:scale(.94);transform-origin:top center',null,box);
  var mid=el('div','position:absolute;left:70px;top:110px;width:160px;text-align:center;font-size:15px;color:#fff;direction:rtl',null,ring);
  function build(){ring.querySelectorAll('button').forEach(function(b){b.remove();});els=[];alive=[];setup();
    for(var i=0;i<N;i++)(function(i){var a=-Math.PI/2+i*2*Math.PI/N,b=el('button',BT+'position:absolute;width:48px;height:48px;min-width:48px;min-height:48px;font-size:26px;background:'+(i===tg?'#c9a227;box-shadow:0 0 12px #ffd54a':'#2f6a8a'),'🦆',ring);
      b.style.left=(126+Math.cos(a)*104)+'px';b.style.top=(126+Math.sin(a)*104)+'px';b.onclick=function(){pick(i,false);};els.push(b);alive.push(i);})(i);
    mid.textContent='סבב '+(R+1)+' מתוך '+RN+'. '+N+' ברווזים, סופרים עד '+K+'.';st.textContent='';busy=false;}
  function pick(s,fast){if(busy||g.won)return;var o=order(s);busy=true;
    function fin(){if(o.last===tg){R++;if(R>=RN){st.textContent='';g.tm.push(setTimeout(function(){g.win('הברווז הזהוב נשאר אחרון בכל שלושת הסבבים. הברווזים מוחאים כפיים בכנפיים.');},fast?0:500));return;}
      st.textContent='נכון! הברווז הזהוב נשאר אחרון. סבב הבא...';if(fast){build();}else g.tm.push(setTimeout(build,1100));}
      else{els[o.last].style.outline='3px solid #fff';st.textContent='נשאר ברווז אחר, לא הזהוב. נסו נקודת התחלה אחרת.';C.sfx('bad');if(fast){reset();}else g.tm.push(setTimeout(reset,1300));}}
    function reset(){els.forEach(function(b,i){b.style.visibility='visible';b.style.outline='';b.style.opacity=1;});busy=false;st.textContent='';}
    if(fast){fin();return;}
    els[s].style.outline='3px solid #7fdc7f';
    o.out.forEach(function(d,k){g.tm.push(setTimeout(function(){els[d].style.opacity=.15;C.sfx('chat');},350*(k+1)));});
    g.tm.push(setTimeout(fin,350*(o.out.length+1)+200));}
  build();
  g.solve=function(){for(var guard=0;guard<6&&!g.won;guard++){var s;for(s=0;s<N;s++)if(order(s).last===tg)break;busy=false;pick(s,true);}};
});

/* 3. g_pond: בקבוק מכתב צף על המים; מתנדנד עם אדוות, ובלחיצה מסתובב והמכתב שבפנים זוהר */
(function(){
  var X=38.9,Z=-4.0,WY=.08,g=G(X,WY,Z,0.6),gl=new T.MeshStandardMaterial({color:0x4aa06a,roughness:.15,metalness:.1,transparent:true,opacity:.62,depthWrite:false}),pp=M(0xf2e6c0,.9),ck=M(0x8a6a40,.9),rm=new T.MeshBasicMaterial({color:0xcfe8f0,transparent:true,opacity:.35,side:T.DoubleSide,depthWrite:false}),k0=-9;
  var bt=new T.Group();bt.scale.setScalar(1.5);g.add(bt);
  var bo=Cy(bt,.05,.2,gl,0,0,0);bo.rotation.z=PI/2;
  var nk=Cy(bt,.02,.09,gl,.13,0,0);nk.rotation.z=PI/2;
  var sh=El(bt,.05,.035,.035,gl,.085,0,0);
  var cp=Cy(bt,.016,.03,ck,.185,0,0);cp.rotation.z=PI/2;
  var sc=Cy(bt,.018,.13,pp,-.02,0,0);sc.rotation.z=PI/2;
  var RG=new T.RingGeometry(.9,1,20),r1=new T.Mesh(RG,rm),r2=new T.Mesh(RG,rm);r1.rotation.x=r2.rotation.x=-PI/2;r1.position.y=r2.position.y=-.03;g.add(r1);g.add(r2);
  C.items.g102_bottle=function(){k0=gt+2.4;C.sfx('chat');C.toast('🍾 בקבוק מכתב מתגלגל על המים. בפנים גליל נייר ריק: מי ששלח אותו כנראה גילה שהפתרון נמצא בגן, ולא בים.');tone(520,.3,'sine',.02);tone(660,.3,'sine',.02,.18);};
  hit('g102_bottle',X,WY+.15,Z,.5);
  anim(X,Z,function(t){var s=k0-t,sp=s>0?5:1;
    bt.position.y=Math.sin(t*1.6)*.012;bt.rotation.z=Math.sin(t*1.3)*.1;bt.rotation.x=(s>0?(2.4-s)*PI*2.4/2.4:0)+Math.sin(t*.9)*.08;
    for(var i=0;i<2;i++){var u=((t*.35*sp+i*.5)%1),r=i?r2:r1;r.scale.setScalar(.12+u*.5);}
    sc.material=s>0&&Math.sin(t*14)>0?M(0xfff6b0,.5):pp;});
  F102('bottle','g_pond');
})();

/* 4. g_orchard: שולחן קטיף עם צנצנות ריבה וצרעה שמזמזמת סביבן; בלחיצה היא מסתחררת */
(function(){
  var X=39.4,Z=11.4,g=G(X,0,Z,1.5708),wd=M(0x7a5230,.9),cl=M(0xe8dcc0,.95),dk=M(0x1a1008,.95),wsp=M(0xe8b800,.6),k0=-9,wa=new T.Group();
  [[-.3,-.2],[.3,-.2],[-.3,.2],[.3,.2]].forEach(function(p){Bx(g,.05,.72,.05,wd,p[0],.36,p[1]);});
  Bx(g,.78,.05,.54,wd,0,.745,0);Bx(g,.58,.003,.4,cl,0,.773,0);
  [[0xa02030,-.2,.05],[0xd88820,0,-.07],[0x6a2a5a,.2,.06]].forEach(function(j){var jm=new T.MeshStandardMaterial({color:j[0],roughness:.2,transparent:true,opacity:.85,emissive:j[0],emissiveIntensity:.15});
    var b=Cy(g,.05,.11,jm,j[1],.835,j[2]);Cy(g,.052,.018,M(0xc8b890,.6,.3),j[1],.9,j[2]);Cy(g,.056,.008,M(0xd8d0e0,.9),j[1],.915,j[2]);});
  Bx(g,.16,.02,.1,M(0x9a7a50,.9),.05,.785,.17);
  El(wa,.016,.011,.011,wsp,0,0,0);El(wa,.01,.01,.01,dk,-.018,0,0);El(wa,.011,.01,.01,dk,.017,0,0);El(wa,.014,.002,.008,M(0xd8e8f0,.2),0,.011,.008);El(wa,.014,.002,.008,M(0xd8e8f0,.2),0,.011,-.008);
  wa.scale.setScalar(2.2);g.add(wa);
  C.items.g102_jam=function(){k0=gt+3;C.sfx('chat');C.toast('🍯 צרעה מסתחררת מעל הריבה. הפרדסן מבטיח שהיא רק באה לבדוק שהמתכון עובד.');tone(300,.4,'sawtooth',.01);tone(340,.4,'sawtooth',.01,.4);};
  hit('g102_jam',X,.85,Z,.5);
  anim(X,Z,function(t){var s=k0-t,f=s>0?1:0,a=t*(1.5+f*2.5),rr=.18+.05*Math.sin(t*.7)+f*.12;wa.position.set(Math.cos(a)*rr,.96+.05*Math.sin(t*2.1)+f*.08*Math.sin(t*9),Math.sin(a*1.3)*rr*.8);wa.rotation.y=-a-PI/2;wa.rotation.z=Math.sin(t*30)*.1;});
  F102('jam','g_orchard');
})();

/* 5. g_court: פנס גן מברזל יצוק עם עשים מסתובבים סביב האור ומהבהב קלות */
(function(){
  var X=20.6,Z=10.2,g=G(X,0,Z,0),ir=M(0x24282a,.55,.7),gl=new T.MeshStandardMaterial({color:0xffe2a0,emissive:0xffb840,emissiveIntensity:.9,roughness:.3,transparent:true,opacity:.92}),ms=M(0xcfc6b0,.9),k0=-9,mt=[];
  Cy(g,.13,.08,ir,0,.04,0);Cy(g,.06,.14,ir,0,.15,0);Cy(g,.035,2.0,ir,0,1.2,0);Cy(g,.06,.06,ir,0,2.2,0);
  Bx(g,.26,.03,.26,ir,0,2.26,0);
  var lg=Bx(g,.2,.3,.2,gl,0,2.43,0);
  Cn(g,.19,.14,ir,0,2.65,0).rotation.y=PI/4;El(g,.03,.03,.03,ir,0,2.74,0);
  [[-.11,-.11],[.11,-.11],[-.11,.11],[.11,.11]].forEach(function(p){Bx(g,.012,.3,.012,ir,p[0],2.43,p[1]);});
  for(var i=0;i<3;i++){var m=new T.Group();m.scale.setScalar(2.4);g.add(m);El(m,.012,.01,.01,M(0x6a5a40,.9),0,0,0);var w1=Bx(m,.03,.002,.022,ms,0,.004,.014),w2=Bx(m,.03,.002,.022,ms,0,.004,-.014);m.userData.w=[w1,w2];mt.push(m);}
  C.items.g102_mothlamp=function(){k0=gt+2.6;C.sfx('chat');C.toast('🦋 עשים סובבים סביב הפנס ומתעלמים מהשמש שבצד השני. הפנס מהבהב מהבושה, כי הוא לא ביקש להיות כוכב.');tone(880,.12,'triangle',.012);tone(660,.12,'triangle',.012,.14);};
  hit('g102_mothlamp',X,2.2,Z,.6);
  anim(X,Z,function(t){var s=k0-t,fl=s>0?(Math.sin(t*38)>0?1:.35):.85+.1*Math.sin(t*5.3)+.05*Math.sin(t*13);gl.emissiveIntensity=fl;
    for(var i=0;i<3;i++){var a=t*(2.2+i*.7)+i*2.1,rr=(s>0?.55:.22+.05*Math.sin(t*3+i))+.05*i;mt[i].position.set(Math.cos(a)*rr,2.43+Math.sin(t*1.3+i*2)*.14+(s>0?.2:0),Math.sin(a)*rr);mt[i].rotation.y=-a;var f=Math.sin(t*45+i)*.9;mt[i].userData.w[0].rotation.x=f;mt[i].userData.w[1].rotation.x=-f;}});
  F102('mothlamp','g_court');
})();

/* 6. תיקון ריצה 101: אנימציות הגן לא אומתו. בצילום התגלו: המזלף מוסתר מתחת לשולחן העציצים וצמוד לעציץ; מלון החרקים חסום ע"י טופיארי הארנב; החרגול קטן מכדי לראות. מזיזים את העצמים (וגם אזורי הלחיצה) ומגדילים את החרגול */
(function(){
  var r1=null;C.scene.children.forEach(function(o){if(o.userData&&o.userData.r101)r1=o;});
  if(!r1){console.warn('r102_garden: r101 group missing');return;}
  function find(X,Z){var f=null;r1.children.forEach(function(o){if(o.isGroup&&Math.abs(o.position.x-X)<.02&&Math.abs(o.position.z-Z)<.02)f=o;});return f;}
  function hitMove(item,x,z){C.scene.traverse(function(o){if(o.userData&&o.userData.item===item){o.position.x=x;o.position.z=z;}});}
  var wc=find(20.9,18.0);if(wc){wc.children.forEach(function(o){if(o.isMesh&&Math.abs(o.scale.x-.012)<1e-6)o.scale.setScalar(.026);});wc.position.set(19.5,0,17.6);wc.rotation.y=-.9;hitMove('g101_wcan',19.5,17.6);}
  var bh=find(16.7,-2.0);if(bh){bh.position.set(13.9,0,-3.0);hitMove('g101_bughotel',13.9+.2,-3.0);}
  var hp=find(29.1,-1.1);if(hp){hp.children.forEach(function(o){if(o.isGroup)o.scale.setScalar(1.7);});}
  F102('fix101','g_green');
})();
}catch(e){console.warn("r102_garden",e);}
});
