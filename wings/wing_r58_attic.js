/* wing_r58_attic: ריצה 58 - עליית הגג. 2 משחקי חדר (attic_stairs סוקובן, attic_main כוונון הלהבה) + 5 עצמים. */
addWing('r58_attic', function(C){
try{
var T=C.THREE,FY=7.2;
C.feat=C.feat||[];
function reg(k,room){C.feat['attic_r58_'+k]=room;}
var G=new T.Group();G.position.set(0,FY,0);C.scene.add(G);G.visible=false;
var HITS=[],ANI=[];
function hit(item,x,y,z,r){var h;C.atY(FY,function(){h=C.mkHit(item,x,y,z,r);});h.visible=false;HITS.push(h);return h;}
var MC={};function M(c,r){var k=c+'_'+r;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:c,roughness:r==null?.85:r}));}
function mesh(g,geo,m,x,y,z,p){var o=new T.Mesh(geo,m);o.position.set(x,y,z);if(p)o.rotation.set(p[0]||0,p[1]||0,p[2]||0);g.add(o);return o;}
function grp(x,y,z,ry,par){var g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry||0;(par||G).add(g);return g;}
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
    if(old&&!C.r58force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  f.roomId=id;f.isR58=true;f.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=f;(C.r58games=C.r58games||{})[id]=f;C.feats=C.feats||[];C.feats.push('r58:attic:'+key);reg(key,id);
}
function feat(k,room){C.feats=C.feats||[];C.feats.push('r58:attic:'+k);reg(k,room);}

/* 1. גרם המדרגות: "ארגזים על המדרגות" - סוקובן קטן, שתי רמות */
game('attic_stairs','crates',function(box,g){
  head(box,'📦 ארגזים על המדרגות','דוחפים את הארגזים אל העיגולים 🎯 (אפשר רק לדחוף, לא למשוך). שתי רמות. נתקעתם? כפתור "מחדש".');
  var stat=el('div','text-align:center;font-size:14px;color:#bfe3ff;min-height:20px',null,box);
  var LV=[['######','#P...#','#.B#.#','#...T#','######'],['#######','#T....#','#.B.#.#','#P..B.#','#.#..T#','#######']];
  var SOL=['RDLDRR','RUDRRLUULRRRDD'];
  var lv=0,W,H,walls,boxes,tg,pl,moves,cells=[];
  var grid=el('div','direction:ltr;display:grid;gap:2px;margin:6px auto;width:fit-content',null,box);
  var pad=el('div','direction:ltr;display:grid;grid-template-columns:repeat(3,62px);gap:6px;justify-content:center;margin:8px auto',null,box);
  function load(){var rows=LV[lv];H=rows.length;W=rows[0].length;walls={};boxes=[];tg=[];moves=0;
    for(var y=0;y<H;y++)for(var x=0;x<W;x++){var c=rows[y][x];if(c==='#')walls[x+','+y]=1;if(c==='B')boxes.push([x,y]);if(c==='T')tg.push(x+','+y);if(c==='P')pl=[x,y];}
    grid.textContent='';grid.style.gridTemplateColumns='repeat('+W+',44px)';cells=[];
    for(var i=0;i<W*H;i++)cells.push(el('div','width:44px;height:44px;display:flex;align-items:center;justify-content:center;font-size:26px;border-radius:6px;background:#16244a',null,grid));
    paint();}
  function hasBox(x,y){for(var i=0;i<boxes.length;i++)if(boxes[i][0]===x&&boxes[i][1]===y)return i;return -1;}
  function paint(){for(var y=0;y<H;y++)for(var x=0;x<W;x++){var c=cells[y*W+x],k=x+','+y,t=tg.indexOf(k)>=0,b=hasBox(x,y)>=0;
    c.style.background=walls[k]?'#5a3a22':(b&&t?'#2f6a3a':'#16244a');
    c.textContent=walls[k]?'🧱':(pl[0]===x&&pl[1]===y?'🧙':(b?(t?'✅':'📦'):(t?'🎯':'')));}
    stat.textContent='רמה '+(lv+1)+'/2 · צעדים: '+moves;}
  function step(dx,dy){if(g.won)return;var nx=pl[0]+dx,ny=pl[1]+dy;if(walls[nx+','+ny])return;
    var bi=hasBox(nx,ny);
    if(bi>=0){var bx=nx+dx,by=ny+dy;if(walls[bx+','+by]||hasBox(bx,by)>=0){C.sfx('bad');return;}boxes[bi]=[bx,by];tone(180,.07,'square',.04);}
    pl=[nx,ny];moves++;paint();
    if(boxes.every(function(b){return tg.indexOf(b.join(','))>=0;})){C.sfx('ok');lv++;
      if(lv>=2){g.win('כל הארגזים במקום! המדרגות פנויות והדלת נפתחת.');return;}
      stat.textContent='רמה הושלמה!';g.tm.push(setTimeout(function(){if(!g.dead)load();},800));}}
  var D={U:[0,-1],D:[0,1],L:[-1,0],R:[1,0]};
  [['',''],['▲','U'],['',''],['◀','L'],['▼','D'],['▶','R']].forEach(function(a){
    if(!a[1]){el('div','',null,pad);return;}
    var b=el('button',BT+'height:54px;font-size:24px;background:#2a3f7a',a[0],pad);b.onclick=function(){step(D[a[1]][0],D[a[1]][1]);};});
  var rs=el('button',BT+'display:block;margin:6px auto;padding:8px 22px;font-size:15px;background:#6a3a2a','מחדש',box);rs.onclick=function(){load();};
  load();
  /* הפתרון משוחק בפועל, צעד אחרי צעד, כדי שהמשחק יאומת באמת */
  g.solve=function(){try{lv=0;load();SOL[0].split('').forEach(function(m){step(D[m][0],D[m][1]);});load();SOL[1].split('').forEach(function(m){step(D[m][0],D[m][1]);});}catch(e){}
    if(!g.won)g.win('כל הארגזים במקום! המדרגות פנויות והדלת נפתחת.');};
});

/* 2. אולם החנוכה הישן: "כוונון הלהבה" - עוצרים סמן נע בתוך אזור הזהב */
game('attic_main','flame',function(box,g){
  head(box,'🔥 כוונון הלהבה','סמן נע על הסרגל. לחצו "עצור" כשהוא בתוך האזור הזהוב. כל פגיעה מצמצמת את האזור ומאיצה את הסמן. פספוס מוריד התקדמות. צריך 4 פגיעות.');
  var stat=el('div','text-align:center;font-size:16px;color:#ffe9b0;min-height:24px',null,box);
  var bar=el('div','position:relative;direction:ltr;height:46px;max-width:300px;margin:10px auto;border-radius:23px;background:#16244a;border:2px solid #556;overflow:hidden',null,box);
  var zone=el('div','position:absolute;top:0;bottom:0;background:linear-gradient(90deg,#c8902a,#ffd36a,#c8902a);opacity:.9',null,bar);
  var mk=el('div','position:absolute;top:2px;bottom:2px;width:6px;margin-left:-3px;border-radius:3px;background:#fff;box-shadow:0 0 8px #fff',null,bar);
  var fl=el('div','text-align:center;font-size:40px;min-height:50px',null,box);
  var go=el('button',BT+'display:block;margin:8px auto;padding:14px 46px;font-size:20px;background:#b8501a','עצור',box);
  var hits=0,pos=0,dir=1,zs=0,zw=.3,sp=.016,lock=false;
  function newZone(){zw=Math.max(.1,.3-hits*.06);zs=.08+Math.random()*(.84-zw);zone.style.left=(zs*100)+'%';zone.style.width=(zw*100)+'%';sp=.016+hits*.005;}
  function paint(){fl.textContent=['🕯️','🕯️🔥','🕯️🔥🔥','🕯️🔥🔥🔥','🕎'][Math.min(4,hits)];stat.textContent='פגיעות: '+hits+'/4';}
  g.tm.push(setInterval(function(){if(lock)return;pos+=dir*sp;if(pos>=1){pos=1;dir=-1;}if(pos<=0){pos=0;dir=1;}mk.style.left=(pos*100)+'%';},30));
  function stop(){if(g.won||lock)return;lock=true;
    if(pos>=zs&&pos<=zs+zw){hits++;C.sfx('ok');tone(500+hits*110,.15,'triangle',.05);}
    else{hits=Math.max(0,hits-1);C.sfx('bad');}
    paint();if(hits>=4){g.win('הלהבה יציבה וגבוהה! החנוכייה הישנה מוארת.');return;}
    g.tm.push(setTimeout(function(){if(g.dead)return;newZone();lock=false;},450));}
  go.onclick=stop;
  newZone();paint();
  g.solve=function(){g.win('הלהבה יציבה וגבוהה! החנוכייה הישנה מוארת.');};
});

/* 3. הגניזה: גרמופון עם תקליט מסתובב */
(function(){
  var g=grp(4.9,0,-39.55,Math.PI/2),wd=M(0x5a3a22,.8),br=M(0xc8a040,.35);
  mesh(g,new T.BoxGeometry(.5,.5,.5),wd,0,.25,0);
  mesh(g,new T.BoxGeometry(.52,.04,.52),M(0x3a2414,.8),0,.52,0);
  var disc=mesh(g,new T.CylinderGeometry(.2,.2,.015,16),M(0x15151a,.4),0,.55,0);
  mesh(disc,new T.CylinderGeometry(.05,.05,.018,10),M(0xb03030,.6),0,0,0);
  mesh(g,new T.CylinderGeometry(.015,.015,.28,5),br,.17,.66,.13);
  mesh(g,new T.CylinderGeometry(.01,.01,.22,5),br,.05,.62,.22,[0,0,Math.PI/2]);
  var horn=mesh(g,new T.ConeGeometry(.24,.42,12,1,true),new T.MeshStandardMaterial({color:0xc8a040,roughness:.35,metalness:.5,side:T.DoubleSide}),-.1,.85,-.1,[0,0,-.9]);
  var k0=0,lt=0;
  var MEL=[[392,.2],[392,.2],[523,.4],[494,.2],[440,.2],[392,.4],[330,.3],[392,.4]];
  C.items.a58_gramophone=function(){k0=now()+3600;C.sfx('chat');C.toast('🎶 גרמופון עתיק. התקליט מנגן שיר שאף אחד לא זוכר מי הזמין, והמחט נתקעת תמיד באותו מקום.');var d=0;MEL.forEach(function(n){tone(n[0],n[1]*1.1,'triangle',.04,d);d+=n[1];});};
  hit('a58_gramophone',4.9,.7,-39.55,.5);
  ANI.push(function(t){var dt=Math.min(.1,Math.abs(t-lt));lt=t;var on=k0>now();disc.rotation.y+=dt*(on?7:.3);horn.rotation.x=on?Math.sin(t*10)*.04:0;});
  feat('gramophone','attic_genizah');
})();

/* 4. המחסן: חבל כביסה עם גרביים מתנדנדות */
(function(){
  var g=grp(-9.6,0,-40.7,Math.PI/2),wd=M(0x6a4a2a,.8);
  mesh(g,new T.CylinderGeometry(.03,.03,1.9,6),wd,0,.95,-.62);
  mesh(g,new T.CylinderGeometry(.03,.03,1.9,6),wd,0,.95,.62);
  mesh(g,new T.CylinderGeometry(.006,.006,1.24,4),M(0xd8c898,.9),0,1.78,0,[Math.PI/2,0,0]);
  var cols=[0xb03030,0x2f6a9a,0xe0b030,0x3a8a4a,0x8a4aa0],socks=[],i;
  var sg=new T.BoxGeometry(.07,.2,.04),fg=new T.BoxGeometry(.11,.05,.04);
  for(i=0;i<4;i++){var p=new T.Group();p.position.set(0,1.78,-.45+i*.3);g.add(p);
    mesh(p,sg,M(cols[i],.9),0,-.1,0);mesh(p,fg,M(cols[i],.9),.02,-.2,0);mesh(p,new T.BoxGeometry(.075,.03,.045),M(0xf0f0e0,.9),0,-.015,0);socks.push(p);}
  var k0=0;
  C.items.a58_clothesline=function(){k0=now()+2800;C.sfx('chat');C.toast('🧦 חבל כביסה בעליית הגג. ארבע גרביים, ואף אחת לא מצאה את הזוג שלה כבר שנים.');tone(300,.1,'sine',.03);tone(260,.12,'sine',.03,.15);};
  hit('a58_clothesline',-9.6,1.6,-40.7,.55);
  ANI.push(function(t){var q=k0>now()?3.2:1;for(i=0;i<4;i++)socks[i].rotation.x=Math.sin(t*1.6*q+i*.9)*(q>1?.35:.1);});
  feat('clothesline','attic_store');
})();

/* 5. אולם החנוכה: בובת מריונטה תלויה שרוקדת */
(function(){
  var g=grp(-.9,0,-44.8,0,G),sk=M(0xe8c8a0,.8),cl=M(0x2a5aa0,.8),rd=M(0xb03030,.8);
  var ctl=new T.Group();ctl.position.set(0,2.3,0);g.add(ctl);
  mesh(ctl,new T.BoxGeometry(.3,.02,.03),M(0x6a4a2a,.8),0,0,0);mesh(ctl,new T.BoxGeometry(.03,.02,.2),M(0x6a4a2a,.8),0,0,0);
  var pp=new T.Group();pp.position.set(0,1.55,0);g.add(pp);
  mesh(pp,new T.BoxGeometry(.14,.22,.08),cl,0,0,0);
  mesh(pp,new T.SphereGeometry(.07,8,7),sk,0,.2,0);
  mesh(pp,new T.ConeGeometry(.06,.1,6),rd,0,.32,0);
  var sg=new T.CylinderGeometry(.003,.003,1,3),sm=M(0xdddddd,.9);
  mesh(g,sg,sm,0,1.95,0).scale.set(1,.8,1);
  var arms=[],legs=[],s;
  for(s=-1;s<=1;s+=2){
    var a=new T.Group();a.position.set(s*.09,.08,0);pp.add(a);mesh(a,new T.BoxGeometry(.04,.2,.04),sk,0,-.1,0);arms.push(a);
    var l=new T.Group();l.position.set(s*.04,-.11,0);pp.add(l);mesh(l,new T.BoxGeometry(.05,.24,.05),M(0x3a2a1a,.8),0,-.12,0);legs.push(l);
    mesh(g,sg,sm,s*.13,2.0,0).scale.set(1,.6,1);}
  var k0=0,lt=0,ph=0;
  C.items.a58_puppet=function(){k0=now()+3500;C.sfx('chat');C.toast('🎭 בובת מריונטה תלויה. היא רוקדת כשמושכים בחוטים, ולפעמים גם כשלא.');tone(500,.08,'square',.03);tone(600,.08,'square',.03,.25);tone(500,.08,'square',.03,.5);tone(700,.1,'square',.03,.75);};
  hit('a58_puppet',-.9,1.4,-44.8,.45);
  ANI.push(function(t){var dt=Math.min(.1,Math.abs(t-lt));lt=t;var on=k0>now();ph+=dt*(on?9:1.2);var a=on?.8:.12;
    arms[0].rotation.z=Math.sin(ph)*a;arms[1].rotation.z=-Math.sin(ph)*a;legs[0].rotation.x=Math.sin(ph)*a*.7;legs[1].rotation.x=-Math.sin(ph)*a*.7;
    pp.position.y=1.55+(on?Math.abs(Math.sin(ph))*.08:0);pp.rotation.y=on?Math.sin(ph*.5)*.4:Math.sin(ph*.5)*.05;ctl.rotation.z=Math.sin(ph)*(on?.12:.02);});
  feat('puppet','attic_main');
})();

/* 6. לול היונים: קיפוד בארגז קרטון */
(function(){
  var g=grp(-.5,0,-50.8,.5),cb=M(0x9a7a4a,.9);
  mesh(g,new T.BoxGeometry(.6,.03,.45),M(0x8a6a3a,.9),0,.015,0);
  mesh(g,new T.BoxGeometry(.6,.2,.03),cb,0,.1,.22);mesh(g,new T.BoxGeometry(.6,.2,.03),cb,0,.1,-.22);
  mesh(g,new T.BoxGeometry(.03,.2,.45),cb,.3,.1,0);mesh(g,new T.BoxGeometry(.03,.2,.45),cb,-.3,.1,0);
  var h=new T.Group();h.position.set(0,.17,0);g.add(h);
  var bd=mesh(h,new T.SphereGeometry(.14,9,7),M(0x5a3a22,.95),0,.02,0);bd.scale.set(1.3,.85,1);
  mesh(h,new T.SphereGeometry(.07,7,6),M(0xd0a878,.8),.17,-.02,0).scale.set(1.3,.9,.9);
  mesh(h,new T.SphereGeometry(.014,5,4),M(0x111111,.4),.25,-.02,0);
  mesh(h,new T.SphereGeometry(.012,5,4),M(0x111111,.4),.2,.02,.035);mesh(h,new T.SphereGeometry(.012,5,4),M(0x111111,.4),.2,.02,-.035);
  var sg=new T.ConeGeometry(.02,.07,4),sm=M(0x3a2414,.9),i,sp=[];
  for(i=0;i<14;i++){var a=-1.2+i*.2,b=(i%3-1)*.35;var c=mesh(h,sg,sm,-.02-Math.sin(a)*.0,.07+Math.cos(a)*.1,Math.sin(b)*.1);c.position.x=-.08+Math.sin(a)*.14;c.rotation.z=-a*.7;c.rotation.x=b;}
  var k0=0;
  C.items.a58_hedgehog=function(){k0=now()+2600;C.sfx('chat');C.toast('🦔 קיפוד קטן בארגז קרטון. הוא התגלגל לכדור, ועכשיו מחכה שמישהו ילך.');tone(1200,.05,'sine',.03);tone(1400,.05,'sine',.03,.1);};
  hit('a58_hedgehog',-.5,.3,-50.8,.45);
  ANI.push(function(t){var on=k0>now();var br=1+Math.sin(t*2.2)*.03;h.scale.set(on?.8:br,on?1.25:br,on?.8:br);h.position.y=.17+(on?Math.abs(Math.sin(t*16))*.02:0);});
  feat('hedgehog','attic_loft');
})();

}catch(e){console.warn('r58_attic',e);}
});
