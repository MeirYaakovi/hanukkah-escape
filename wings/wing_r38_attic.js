/* wing_r38_attic: ריצה 36 - עליית הגג. 2 משחקי חדר (קוד הנרות, ריבוע הקסם) + 4 עצמים. */
addWing('r38_attic', function(C){
try{
var T=C.THREE,FY=7.2,PI=Math.PI;
C.feat=C.feat||[];
function reg(k,room){C.feat['attic_r38_'+k]=room;}
var G=new T.Group();G.position.set(0,FY,0);C.scene.add(G);G.visible=false;G.userData.r38=1;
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
function feat(k,room){reg(k,room);C.feats=C.feats||[];C.feats.push('r38:attic-'+k);}
function game(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var f=function(box,done){if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}
    var g=last={dead:false,won:false,tm:[]};
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r38force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  f.roomId=id;f.isR24=true;f.isR33=true;f.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=f;(C.r38games=C.r38games||{})[id]=f;C.feats=C.feats||[];C.feats.push('r38:attic:'+key);reg(key,id);
}



/* משחק 1. המצפה: קוד הנרות - מאסטרמיינד, 4 עמדות, 5 צבעים, 8 ניסיונות */
game('attic_obs','game_candle-code',function(box,g){
  head(box,'🕯️ קוד הנרות','ארבעה נרות בשורה, בחמישה צבעים אפשריים (צבע יכול לחזור). נחשו את הסדר: ● = צבע נכון במקום נכון, ○ = צבע נכון במקום אחר. יש 8 ניסיונות.');
  var CL=['🔴','🟡','🟢','🔵','🟣'],sec=[],cur=[-1,-1,-1,-1],tries=0,sel=0;
  for(var i=0;i<4;i++)sec.push(Math.floor(Math.random()*5));
  var hist=el('div','direction:rtl;font-size:16px;text-align:center;min-height:20px;line-height:1.5',null,box);
  var row=el('div','display:flex;gap:8px;justify-content:center;direction:ltr;margin:8px 0',null,box);
  var pal=el('div','display:flex;gap:6px;justify-content:center;direction:ltr;margin:6px 0',null,box);
  var go=el('button',BT+'display:block;margin:6px auto;padding:8px 22px;font-size:16px;background:#5a4a9a','נסו',box);
  var slots=[];
  function paint(){slots.forEach(function(s,i){s.textContent=cur[i]<0?'·':CL[cur[i]];s.style.borderColor=i===sel?'#ffd060':'#8a7ac0';});}
  for(var a=0;a<4;a++)(function(i){var s=el('button',BT+'width:54px;height:54px;font-size:26px;background:#2a2146',null,row);s.onclick=function(){if(g.won)return;sel=i;if(cur[i]>=0&&false)cur[i]=-1;paint();};slots.push(s);})(a);
  for(var c=0;c<5;c++)(function(k){var b=el('button',BT+'width:46px;height:46px;font-size:22px;background:#3a3060',CL[k],pal);b.onclick=function(){if(g.won)return;cur[sel]=k;C.sfx('pick');for(var j=1;j<=4;j++){var n=(sel+j)%4;if(cur[n]<0){sel=n;break;}}paint();};})(c);
  function score(gs){var ex=0,cc=0,cs=[0,0,0,0,0],cg=[0,0,0,0,0];for(var i=0;i<4;i++){if(gs[i]===sec[i])ex++;else{cs[sec[i]]++;cg[gs[i]]++;}}for(var k=0;k<5;k++)cc+=Math.min(cs[k],cg[k]);return [ex,cc];}
  function submit(){if(g.won)return;if(cur.some(function(x){return x<0;})){C.sfx('bad');return;}
    var sc=score(cur);tries++;
    var ln=el('div',null,cur.map(function(x){return CL[x];}).join('')+'  '+'●'.repeat(sc[0])+'○'.repeat(sc[1]),hist);
    if(sc[0]===4){g.win('הנרות נדלקים בסדר הנכון והמצפה כולו מתמלא באור חם.');return;}
    C.sfx('pick');
    if(tries>=8){C.sfx('bad');hist.textContent='נגמרו הניסיונות. הנרות כבים ונדלקים מחדש בסדר אחר.';sec=sec.map(function(){return Math.floor(Math.random()*5);});tries=0;cur=[-1,-1,-1,-1];sel=0;paint();}}
  go.onclick=submit;
  g.solve=function(){cur=sec.slice();paint();submit();};
  paint();
});

/* משחק 2. אולם החנוכה: ריבוע הקסם 3x3 - להשלים כך שכל שורה, טור ואלכסון יסתכמו ל-15 */
game('attic_main','game_magic-square',function(box,g){
  head(box,'🔢 ריבוע הקסם','מניחים את המספרים 1 עד 9 בתשע המשבצות, כל מספר פעם אחת, כך שכל שורה, כל טור וכל אלכסון יסתכמו ב-15. כמה מספרים כבר מונחים. בוחרים מספר ואז משבצת; לחיצה על משבצת מנקה אותה.');
  var base=[2,7,6,9,5,1,4,3,8],S=base.slice();
  function rot(a){var r=[];for(var i=0;i<3;i++)for(var j=0;j<3;j++)r.push(a[(2-j)*3+i]);return r;}
  function flip(a){var r=[];for(var i=0;i<3;i++)for(var j=0;j<3;j++)r.push(a[i*3+2-j]);return r;}
  for(var q=Math.floor(Math.random()*4);q>0;q--)S=rot(S);
  if(Math.random()<.5)S=flip(S);
  var fixed=[],idx=[0,1,2,3,4,5,6,7,8].sort(function(){return Math.random()-.5;});
  idx.slice(0,3).forEach(function(i){fixed[i]=1;});
  var V=S.map(function(v,i){return fixed[i]?v:0;}),pick=0;
  var st=el('div','text-align:center;font-size:14px;color:#ffe9b0;min-height:20px;direction:rtl',null,box);
  var grid=el('div','display:grid;grid-template-columns:repeat(3,58px);gap:5px;justify-content:center;direction:ltr;margin:8px auto',null,box);
  var pad=el('div','display:flex;flex-wrap:wrap;gap:5px;justify-content:center;direction:ltr;max-width:320px;margin:6px auto',null,box);
  var cells=[],pb=[];
  function used(n){return V.indexOf(n)>=0;}
  function paint(){cells.forEach(function(c,i){c.textContent=V[i]||'';c.style.background=fixed[i]?'#5a4a2a':'#2a2146';});pb.forEach(function(b,i){b.style.opacity=used(i+1)?.3:1;b.style.borderColor=pick===i+1?'#ffd060':'rgba(255,255,255,.25)';});}
  function check(){if(g.won||V.indexOf(0)>=0)return;var L=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]],bad=0;L.forEach(function(l){if(V[l[0]]+V[l[1]]+V[l[2]]!==15)bad++;});
    if(!bad)g.win('הריבוע נסגר בדיוק על 15 בכל כיוון ומשהו עתיק במרכז האולם מרגיש מרוצה.');else{C.sfx('bad');st.textContent=bad+' קווים לא מסתכמים ב-15. נסו להחליף.';}}
  for(var i=0;i<9;i++)(function(k){var c=el('button',BT+'width:58px;height:58px;font-size:26px;background:#2a2146',null,grid);c.onclick=function(){if(g.won||fixed[k])return;if(V[k]){V[k]=0;paint();return;}if(pick&&!used(pick)){V[k]=pick;C.sfx('pick');pick=0;paint();check();}};cells.push(c);})(i);
  for(var n=1;n<=9;n++)(function(k){var b=el('button',BT+'width:44px;height:40px;font-size:18px;background:#3a3060',String(k),pad);b.onclick=function(){if(g.won||used(k))return;pick=k;paint();};pb.push(b);})(n);
  g.solve=function(){V=S.slice();paint();check();};
  paint();st.textContent='בחרו מספר ואז משבצת';
});

/* 1. לול היונים: ינשוף על מוט שמסובב ראש; לחיצה: סיבוב מלא ויום */
(function(){
  var g=grp(-2.3,0,-48.3,0.5),wd=M(0x4a2c14,.8);
  mesh(g,new T.CylinderGeometry(.14,.18,.06,8),wd,0,.03,0);
  mesh(g,new T.CylinderGeometry(.025,.025,.9,6),wd,0,.48,0);
  mesh(g,new T.CylinderGeometry(.03,.03,.34,6),wd,0,.92,0,[0,0,PI/2]);
  var bd=mesh(g,new T.SphereGeometry(.1,8,7),M(0x8a6a44,.9),0,1.08,0);bd.scale.set(1,1.3,.9);
  var hd=new T.Group();hd.position.set(0,1.24,0);g.add(hd);
  mesh(hd,new T.SphereGeometry(.08,8,7),M(0x9a7a50,.9),0,0,0);
  var ey=B(0xffd040);mesh(hd,new T.SphereGeometry(.022,6,5),ey,-.035,.01,.07);mesh(hd,new T.SphereGeometry(.022,6,5),ey,.035,.01,.07);
  mesh(hd,new T.ConeGeometry(.015,.04,4),M(0xe0a020,.6),0,-.02,.085,[PI/2,0,0]);
  mesh(hd,new T.ConeGeometry(.02,.05,4),M(0x6a4a2a,.9),-.05,.08,0);mesh(hd,new T.ConeGeometry(.02,.05,4),M(0x6a4a2a,.9),.05,.08,0);
  var k0=0;
  C.items.a38_owl=function(){k0=now()+2600;C.sfx('chat');C.toast('🦉 הינשוף מסובב את הראש סיבוב שלם, מצמץ, ומוחה על כך שהערתם אותו באמצע הלילה.');tone(330,.18,'sine',.04);tone(300,.2,'sine',.04,.25);};
  hit('a38_owl',-2.3,1.1,-48.3,.45);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/2600);hd.rotation.y=q>0?(1-q)*PI*2:Math.sin(t*.5)*.6;});
  feat('owl-perch','attic_loft');
})();

/* 2. המחסן: ג'ק בקופסה - קפיץ וראש ליצן שקופצים; לחיצה: מנגינה וקפיצה */
(function(){
  var g=grp(-7.0,0,-44.9,0),wd=M(0x2a5aa0,.7),yl=M(0xd4ac0d,.5);
  mesh(g,new T.BoxGeometry(.34,.3,.34),wd,0,.15,0);
  mesh(g,new T.BoxGeometry(.36,.03,.36),yl,0,.31,0);
  mesh(g,new T.CylinderGeometry(.03,.03,.04,6),yl,.2,.15,0,[0,0,PI/2]);
  var sp=new T.Group();sp.position.set(0,.3,0);g.add(sp);
  var coil=mesh(sp,new T.CylinderGeometry(.03,.03,.3,6),M(0xb0b0b8,.4,.7),0,.15,0);
  var hd=mesh(sp,new T.SphereGeometry(.1,8,7),M(0xf0d0b0,.8),0,.38,0);
  mesh(sp,new T.ConeGeometry(.08,.16,6),M(0xc03a3a,.7),0,.54,0);
  mesh(sp,new T.SphereGeometry(.03,6,5),B(0xc03a3a),0,.4,.095);
  mesh(sp,new T.SphereGeometry(.015,5,4),B(0x111111),-.04,.43,.09);mesh(sp,new T.SphereGeometry(.015,5,4),B(0x111111),.04,.43,.09);
  var k0=0;
  C.items.a38_jackbox=function(){k0=now()+2000;C.sfx('chat');C.toast('🤡 ג\'ק מזנק מהקופסה בצחוק צורם ומתנדנד על הקפיץ. אף אחד לא הצליח לסגור אותו בחזרה מאז חנוכה שעבר.');[392,392,523,392,523].forEach(function(f,i){tone(f,.12,'square',.02,i*.13);});};
  hit('a38_jackbox',-7.0,.5,-44.9,.5);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/2000),h=q>0?1+Math.abs(Math.sin(t*9))*.5*q:.25+Math.sin(t*1.5)*.03;sp.scale.y=h;sp.rotation.z=Math.sin(t*6)*.15*q;});
  feat('jack-in-box','attic_store');
})();

/* 3. הגניזה: ציפור פח מכנית עם מפתח; לחיצה: מפתח מסתובב והציפור מנקרת */
(function(){
  var g=grp(10.7,0,-38.3,-PI/2),wd=M(0x4a2c14,.8),tn=M(0x6a9ac0,.4,.5);
  mesh(g,new T.BoxGeometry(.5,.5,.4),wd,0,.25,0);
  var bd=new T.Group();bd.position.set(0,.6,0);g.add(bd);
  var bo=mesh(bd,new T.SphereGeometry(.1,8,7),tn,0,.08,0);bo.scale.set(1.3,1,.9);
  var hd=new T.Group();hd.position.set(.13,.14,0);bd.add(hd);
  mesh(hd,new T.SphereGeometry(.055,7,6),tn,0,0,0);
  mesh(hd,new T.ConeGeometry(.02,.07,4),M(0xe0a020,.5,.4),.07,-.005,0,[0,0,-PI/2]);
  mesh(hd,new T.SphereGeometry(.012,5,4),B(0x111111),.03,.02,.04);mesh(hd,new T.SphereGeometry(.012,5,4),B(0x111111),.03,.02,-.04);
  mesh(bd,new T.ConeGeometry(.04,.14,4),M(0xc03a3a,.5,.4),-.17,.12,0,[0,0,PI/2.5]);
  mesh(bd,new T.BoxGeometry(.01,.02,.1),tn,-.01,0,0);
  [-.03,.03].forEach(function(z){mesh(bd,new T.CylinderGeometry(.006,.006,.06,4),M(0x333338,.5,.5),0,-.01,z);});
  var key=new T.Group();key.position.set(-.05,.1,.1);bd.add(key);
  mesh(key,new T.BoxGeometry(.08,.015,.015),M(0xb8903a,.4,.6),0,0,.0);mesh(key,new T.BoxGeometry(.015,.04,.015),M(0xb8903a,.4,.6),0,0,.0);
  var k0=0;
  C.items.a38_tinbird=function(){k0=now()+2800;C.sfx('chat');C.toast('🐦 מפתח הקפיץ מסתובב והציפור המכנית מנקרת בקצב טיק-טק. היא שרה קצת חלוד, אבל בלב שלם.');[880,988,880,988,1175].forEach(function(f,i){tone(f,.07,'square',.02,i*.1);});};
  hit('a38_tinbird',10.7,.7,-38.3,.5);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/2800);hd.rotation.z=q>0?-Math.abs(Math.sin(t*9))*.7*q:Math.sin(t*1.2)*.08;bd.position.y=.6+(q>0?Math.abs(Math.sin(t*9))*.02:0);key.rotation.z=q*t*10;});
  feat('tin-bird','attic_genizah');
})();

/* 4. הגג: צנצנת גחליליות זוהרות; לחיצה: מסתחררות */
(function(){
  var g=grp(6.3,3,-51.3,0),wd=M(0x5a3a1a,.85);
  mesh(g,new T.BoxGeometry(.4,.4,.4),wd,0,.2,0);
  var jm=new T.MeshStandardMaterial({color:0xbfe0f0,transparent:true,opacity:.25,roughness:.1,depthWrite:false});
  mesh(g,new T.CylinderGeometry(.1,.1,.3,10),jm,0,.55,0);
  mesh(g,new T.CylinderGeometry(.095,.095,.03,10),M(0xb8903a,.4,.6),0,.72,0);
  var fm=B(0xd8ff60),F=[];
  for(var i=0;i<5;i++)F.push(mesh(g,new T.SphereGeometry(.016,5,4),fm,0,.55,0));
  var k0=0;
  C.items.a38_fireflies=function(){k0=now()+2600;C.sfx('chat');C.toast('✨ הגחליליות בצנצנת מסתחררות כמו כוכבים קטנים. ביום מותר להחזיק אותן סגורות, בלילה כבר מתחשק לשחרר.');tone(1200,.08,'sine',.025);tone(1500,.08,'sine',.025,.1);tone(1800,.12,'sine',.025,.2);};
  hit('a38_fireflies',6.3,3.5,-51.3,.5);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/2600),sp=1+q*5;for(var i=0;i<5;i++){var a=t*sp*.8+i*1.26;F[i].position.set(Math.cos(a)*.065,.45+((i*37)%10)/50+Math.sin(t*1.5+i)*.03,Math.sin(a)*.065);}});
  feat('firefly-jar','attic_roof');
})();
}catch(e){console.warn('r38_attic',e);}
});
