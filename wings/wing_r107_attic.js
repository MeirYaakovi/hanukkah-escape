/* wing_r107_attic: ריצה 107. 2 משחקים (מגדלי הנרות attic_hall, משקלות הארובות attic_roof) + 3 עצמים (פמוט שעווה באולם, כובע קוסם באולם החנוכה, תולעת ספרים בגניזה). 50/50 מול הקיים, CASTLE.r107force כופה, CASTLE.r107games[id]. */
addWing('r107_attic', function(C){
try{
var T=C.THREE,FY=7.2,PI=Math.PI;
C.feat=C.feat||[];
function reg(k,room){C.feat['attic_r107_'+k]=room;}
var G=new T.Group();G.position.set(0,FY,0);C.scene.add(G);G.visible=false;G.userData.r107=1;G.userData.noCull=true;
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
function feat(k,room){reg(k,room);C.feats=C.feats||[];C.feats.push('r107:attic-'+k);}
function game(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var f=function(box,done){if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}
    var g=last={dead:false,won:false,tm:[]};
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r107force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  f.roomId=id;f.isR24=true;f.isR107=true;f.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=f;(C.r107games=C.r107games||{})[id]=f;C.feats=C.feats||[];C.feats.push('r107:attic:'+key);reg(key,id);
}

/* משחק 1. אולם הכניסה: "מגדלי הנרות" - 4x4, כל שורה ועמודה מכילה 1-4 פעם אחת; המספרים בשוליים אומרים כמה נרות נראים מאותו צד (גבוה מסתיר נמוך) */
game('attic_hall',"game_sky-towers",function(box,g){
  var N=4,sol,cl,cur,els=[];
  function vis(a){var m=0,c=0;a.forEach(function(v){if(v>m){m=v;c++;}});return c;}
  function shuf(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
  function gen(){var p=shuf([1,2,3,4]),r=shuf([0,1,2,3]),c=shuf([0,1,2,3]);sol=[];for(var i=0;i<N;i++){sol.push([]);for(var j=0;j<N;j++)sol[i].push(p[(r[i]+c[j])%4]);}
    cl={t:[],b:[],l:[],r:[]};for(i=0;i<N;i++){var col=sol.map(function(x){return x[i];});cl.t.push(vis(col));cl.b.push(vis(col.slice().reverse()));cl.l.push(vis(sol[i]));cl.r.push(vis(sol[i].slice().reverse()));}}
  gen();
  head(box,'🕯️ מגדלי הנרות','בכל שורה ובכל עמודה יש נרות בגובה 1 עד 4, בלי חזרות. המספר בשוליים אומר כמה נרות רואים מאותו צד: נר גבוה מסתיר את הנמוכים שמאחוריו. לחצו על משבצת כדי להחליף גובה.');
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:24px;direction:rtl',null,box);
  var gr=el('div','display:grid;grid-template-columns:repeat(6,48px);grid-auto-rows:48px;gap:3px;justify-content:center;direction:ltr;margin:8px 0',null,box);
  cur=[];for(var i=0;i<N;i++)cur.push([0,0,0,0]);
  function cc(t){return el('div','display:flex;align-items:center;justify-content:center;font-size:18px;font-weight:bold;color:#ffe9b0',t,gr);}
  cc('');for(var j=0;j<N;j++)cc(cl.t[j]);cc('');
  for(i=0;i<N;i++){cc(cl.l[i]);for(j=0;j<N;j++)(function(i,j){var b=el('button',BT+'width:48px;height:48px;font-size:22px;font-weight:bold;background:#2a2418',null,gr);b.onclick=function(){if(g.won)return;cur[i][j]=(cur[i][j]+1)%5;C.sfx('pick');paint();chk();};els.push(b);})(i,j);cc(cl.r[i]);}
  cc('');for(j=0;j<N;j++)cc(cl.b[j]);cc('');
  var rs=el('button',BT+'display:block;margin:6px auto;min-width:110px;height:44px;background:#3a3a6a;font-size:15px','התחל מחדש',box);
  var CO=['','#d8c8a0','#e0b050','#e89040','#f0702a'];
  function paint(){for(var i=0;i<N;i++)for(var j=0;j<N;j++){var v=cur[i][j],b=els[i*N+j];b.textContent=v?v:'';b.style.background=v?'#4a3a1a':'#2a2418';b.style.color=CO[v]||'#fff';}}
  function chk(){var full=cur.every(function(r){return r.every(function(v){return v>0;});});if(!full){st.textContent='';return;}
    var ok=true,i,j;for(i=0;i<N;i++){var rw=cur[i],col=cur.map(function(x){return x[i];});
      if(rw.slice().sort().join()!=='1,2,3,4'||col.slice().sort().join()!=='1,2,3,4'||vis(rw)!==cl.l[i]||vis(rw.slice().reverse())!==cl.r[i]||vis(col)!==cl.t[i]||vis(col.slice().reverse())!==cl.b[i])ok=false;}
    if(ok){g.win('כל הנרות עומדים במקומם, וכל מספר בשוליים מתאים. האולם נפתח.');}else{C.sfx('bad');st.textContent='משהו עדיין לא מסתדר. בדקו חזרות ואת המספרים בשוליים.';}}
  rs.onclick=function(){if(g.won)return;for(var i=0;i<N;i++)cur[i]=[0,0,0,0];paint();st.textContent='הלוח נוקה.';};
  g.solve=function(){cur=sol.map(function(r){return r.slice();});paint();chk();if(!g.won)g.win('נפתר.');};
  paint();
});

/* משחק 2. הגג: "משקלות הארובות" - קקוראסו 4x4; מדליקים אורות כך שסכום המשקלים בכל שורה ועמודה שווה למספר בשוליים */
game('attic_roof',"game_chimney-weights",function(box,g){
  var N=4,on,rowT,colT,sel,els=[];
  function gen(){var ok=false,i,j;while(!ok){on=[];for(i=0;i<N;i++){on.push([]);for(j=0;j<N;j++)on[i].push(Math.random()<.5?1:0);}
    rowT=on.map(function(r){return r.reduce(function(s,v,k){return s+v*(k+1);},0);});colT=[0,1,2,3].map(function(c){return on.reduce(function(s,r,k){return s+r[c]*(k+1);},0);});
    ok=rowT.every(function(v){return v>0&&v<10;})&&colT.every(function(v){return v>0&&v<10;});}}
  gen();sel=[];for(var i=0;i<N;i++)sel.push([0,0,0,0]);
  head(box,'🏠 משקלות הארובות','לכל ארובה יש משקל לפי מיקומה: מספר העמודה למעלה ומספר השורה בצד. הדליקו אורות כך שסכום המשקלים בכל שורה שווה למספר מימין, ובכל עמודה למספר מלמטה.');
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:24px;direction:rtl',null,box);
  var gr=el('div','display:grid;grid-template-columns:repeat(6,48px);grid-auto-rows:48px;gap:3px;justify-content:center;direction:ltr;margin:8px 0',null,box);
  function cc(t,col){return el('div','display:flex;align-items:center;justify-content:center;font-size:18px;font-weight:bold;color:'+(col||'#ffe9b0'),t,gr);}
  cc('');for(var j=0;j<N;j++)cc(j+1,'#9ab');cc('');
  for(i=0;i<N;i++){cc(i+1,'#9ab');for(j=0;j<N;j++)(function(i,j){var b=el('button',BT+'width:48px;height:48px;font-size:22px;background:#2a2418',null,gr);b.onclick=function(){if(g.won)return;sel[i][j]^=1;C.sfx('pick');paint();chk();};els.push(b);})(i,j);cc(rowT[i]);}
  cc('');for(j=0;j<N;j++)cc(colT[j]);cc('');
  var rs=el('button',BT+'display:block;margin:6px auto;min-width:110px;height:44px;background:#3a3a6a;font-size:15px','התחל מחדש',box);
  function paint(){for(var i=0;i<N;i++)for(var j=0;j<N;j++){var b=els[i*N+j];b.textContent=sel[i][j]?'🔥':'';b.style.background=sel[i][j]?'#6a4a1a':'#2a2418';}}
  function chk(){var ok=true,i,j,s,s2;for(i=0;i<N;i++){s=0;s2=0;for(j=0;j<N;j++){s+=sel[i][j]*(j+1);s2+=sel[j][i]*(j+1);}if(s!==rowT[i]||s2!==colT[i])ok=false;}
    if(ok){g.win('כל הסכומים מתאימים. הארובות מעלות עשן והגג נפתח.');return;}
    var tot=sel.reduce(function(a,r){return a+r.reduce(function(x,y){return x+y;},0);},0);st.textContent=tot?'אורות דולקים: '+tot:'';}
  rs.onclick=function(){if(g.won)return;sel=[];for(var i=0;i<N;i++)sel.push([0,0,0,0]);paint();st.textContent='הכול כובה.';};
  g.solve=function(){sel=on.map(function(r){return r.slice();});paint();chk();if(!g.won)g.win('נפתר.');};
  paint();
});

/* 1. אולם הכניסה: פמוט פליז עם נר שעווה נוטפת; לחיצה מגדילה את הלהבה והטיפה נופלת */
(function(){
  var g=grp(2.0,0,-38.5,0),i;
  var br=M(0xb8892a,.35,.7),wx=M(0xf0e2c0,.9),dr=M(0xf0e2c0,.5);
  mesh(g,new T.CylinderGeometry(.16,.2,.05,14),br,0,.025,0);
  mesh(g,new T.CylinderGeometry(.03,.05,.5,10),br,0,.3,0);
  mesh(g,new T.CylinderGeometry(.11,.07,.05,12),br,0,.57,0);
  mesh(g,new T.CylinderGeometry(.06,.06,.4,12),wx,0,.8,0);
  var dp=mesh(g,new T.SphereGeometry(.018,6,5),dr,.058,.9,0);
  var dp2=mesh(g,new T.CylinderGeometry(.012,.018,.18,6),dr,.056,.86,0);
  var fl=new T.Group();fl.position.set(0,1.0,0);g.add(fl);
  var fm=mesh(fl,new T.SphereGeometry(.04,8,6),new T.MeshBasicMaterial({color:0xffb030}),0,.03,0);fm.scale.set(.8,1.7,.8);
  var fi=mesh(fl,new T.SphereGeometry(.022,6,5),new T.MeshBasicMaterial({color:0xfff0b0}),0,.015,0);fi.scale.set(.8,1.5,.8);
  var k0=0;
  C.items.a107_candlestick=function(){k0=now()+2600;C.sfx('chat');C.toast('🕯️ הלהבה מזנקת לרגע, וטיפת שעווה גדולה מתגלגלת לצלחת. מתחת לפמוט פתק: "סבתא אמרה: אל תחסכו בנרות".');tone(700,.08,'triangle',.02);tone(520,.12,'sine',.02,.18);};
  hit('a107_candlestick',2.0,.7,-38.5,.45);
  ANI.push(function(t){var q=k0>now(),e=q?(k0-now())/2600:0,b=q?Math.min(1,e*6):0,f=1+Math.sin(t*13)*.1+Math.sin(t*23)*.06+b*.6;fl.scale.set(1+b*.2,f,1+b*.2);fl.rotation.z=Math.sin(t*5)*.08;
    var d=q?1-e:(t*.25)%1;dp.position.y=.9-d*.35;dp.visible=true;dp.scale.setScalar(1-d*.3);dp2.scale.y=1+Math.sin(t*2)*.1;});
  feat('candlestick','attic_hall');
})();

/* 2. אולם החנוכה: כובע קוסם על שולחנון; אוזני ארנב מציצות ומתנופפות בלחיצה */
(function(){
  var g=grp(1.9,0,-42.0,-.3),i;
  var tb=M(0x5a3a22,.8),hat=M(0x15151a,.5),rb=M(0xb02030,.6),fur=M(0xf2eee6,.9),pk=M(0xe8a0a8,.8);
  mesh(g,new T.CylinderGeometry(.22,.22,.04,14),tb,0,.62,0);
  mesh(g,new T.CylinderGeometry(.03,.05,.6,8),tb,0,.3,0);mesh(g,new T.CylinderGeometry(.16,.18,.04,12),tb,0,.02,0);
  mesh(g,new T.CylinderGeometry(.2,.2,.02,18),hat,0,.65,0);
  var cyl=mesh(g,new T.CylinderGeometry(.13,.14,.24,16,1,true),hat,0,.78,0);cyl.material=hat.clone();cyl.material.side=T.DoubleSide;
  mesh(g,new T.CylinderGeometry(.14,.14,.03,16),rb,0,.7,0);
  var ears=new T.Group();ears.position.set(0,.75,0);g.add(ears);
  var ea=[];[-1,1].forEach(function(s){var e=new T.Group();e.position.x=s*.04;ears.add(e);var o=mesh(e,new T.SphereGeometry(.03,8,8),fur,0,.11,0);o.scale.set(1,4,.6);var inn=mesh(e,new T.SphereGeometry(.015,6,6),pk,0,.11,.015);inn.scale.set(1,5,.5);ea.push({e:e,s:s});});
  var k0=0;
  C.items.a107_magichat=function(){k0=now()+3200;C.sfx('chat');C.toast('🎩 אוזני ארנב מזנקות מהכובע, מתנפנפות ונעלמות. מהכובע נופל פתק: "הטריק האמיתי הוא להגיע לחנוכה בזמן".');tone(900,.07,'triangle',.02);tone(1200,.07,'triangle',.02,.1);tone(1500,.1,'triangle',.02,.2);};
  hit('a107_magichat',1.9,.8,-42.0,.45);
  ANI.push(function(t){var q=k0>now(),e=q?(k0-now())/3200:0,up=q?Math.min(1,Math.min(e*5,(1-e)*3)):0.18+Math.sin(t*1.3)*.1;
    ears.position.y=.62+up*.26;ea.forEach(function(x){x.e.rotation.z=x.s*(.12+(q?Math.sin(t*14+x.s)*.3*up:0));x.e.rotation.x=q?Math.sin(t*9)*.15*up:0;});});
  feat('magichat','attic_main');
})();

/* 3. הגניזה: ערימת ספרים עם תולעת ספרים ירוקה שמציצה; לחיצה מעלה אותה לתנועת גל */
(function(){
  var g=grp(10.4,0,-40.5,.4),i;
  var cs=[0x7a2a2a,0x2a4a7a,0x4a6a2a],tw=M(0xd8c8a0,.9);
  for(i=0;i<3;i++){var b=mesh(g,new T.BoxGeometry(.5-i*.04,.12,.36),M(cs[i],.85),(i-1)*.02,.06+i*.125,0,[0,i*.35-.3,0]);mesh(g,new T.BoxGeometry(.46-i*.04,.09,.32),tw,.02,.06+i*.125,.0,[0,i*.35-.3,0]).scale.x=.97;}
  var wm=M(0x6ac040,.6),segs=[];
  var wg=new T.Group();wg.position.set(.04,.38,0);g.add(wg);
  for(i=0;i<6;i++){var s=mesh(wg,new T.SphereGeometry(.05-i*.002,8,6),wm,0,i*.07,0);segs.push(s);}
  var hd=segs[5];mesh(hd,new T.SphereGeometry(.012,5,4),M(0x111111,.4),.03,.02,.035);mesh(hd,new T.SphereGeometry(.012,5,4),M(0x111111,.4),-.03,.02,.035);
  var gl1=mesh(hd,new T.TorusGeometry(.02,.004,5,10),M(0x222222,.4),.03,.02,.04),gl2=mesh(hd,new T.TorusGeometry(.02,.004,5,10),M(0x222222,.4),-.03,.02,.04);
  var k0=0;
  C.items.a107_bookworm=function(){k0=now()+3000;C.sfx('chat');C.toast('🐛 תולעת ספרים ירוקה בעלת משקפיים מזדקפת, מתנדנדת וממלמלת: "עמוד 12 היה טעים במיוחד". היא חוזרת לקרוא.');tone(600,.1,'sine',.02);tone(700,.1,'sine',.02,.15);tone(560,.12,'sine',.02,.3);};
  hit('a107_bookworm',10.4,.5,-40.5,.45);
  ANI.push(function(t){var q=k0>now(),e=q?(k0-now())/3000:0,up=q?Math.min(1,Math.min(e*5,(1-e)*4)):.35+Math.sin(t*1.1)*.12;
    segs.forEach(function(s,i){var h=i*.07*(.4+up*.9);s.position.y=h;s.position.x=Math.sin(t*(q?7:2)+i*.8)*.03*(i/5)*(1+up);});wg.rotation.z=q?Math.sin(t*5)*.12*up:0;});
  feat('bookworm','attic_genizah');
})();
}catch(e){console.warn('r107_attic',e);}
});
