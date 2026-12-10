/* wing_r29_attic: ריצה 29 - עליית הגג. 2 משחקי חדר (מטאטא הנמלה, ערימת הסופגניות) + 5 עצמים. */
addWing('r29_attic', function(C){
try{
var T=C.THREE,FY=7.2;
C.feat=C.feat||[];
function reg(k,room){C.feat['attic_r29_'+k]=room;}
var G=new T.Group();G.position.set(0,FY,0);C.scene.add(G);G.visible=false;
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


function feat(k,room){reg(k,room);C.feats=C.feats||[];C.feats.push('r29:attic-'+k);}
function game(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var f=function(box,done){if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}
    var g=last={dead:false,won:false,tm:[]};
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r29force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  f.roomId=id;f.isR29=true;f.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=f;C.feats=C.feats||[];C.feats.push('r29:attic:'+key);reg(key,id);
}


/* משחק 1. אולם הכניסה: מסלול מטאטא על כל האריחים */
game('attic_hall','game_hall-sweep',function(box,g){
  head(box,'🧹 המטאטא של הסבתא','התחילו מהאריח המסומן בזהב ועברו בכל האריחים הפנויים בדיוק פעם אחת, צעד אחד למשבצת סמוכה. האריחים הכהים שבורים. לחיצה על האריח האחרון מחזירה צעד אחורה.');
  var N=4,blk,path,SOLP,st=el('div','text-align:center;font-size:14px;color:#bfe3ff;min-height:20px',null,box);
  var gr=el('div','display:grid;grid-template-columns:repeat(4,60px);gap:3px;justify-content:center;direction:ltr;margin:8px auto',null,box);
  var rs=el('button',BT+'display:block;margin:6px auto;padding:6px 16px;background:#3a2a1a;font-size:14px','התחלה מחדש',box);
  function nb(p){var x=p%N,y=(p/N)|0,o=[];if(x>0)o.push(p-1);if(x<N-1)o.push(p+1);if(y>0)o.push(p-N);if(y<N-1)o.push(p+N);return o;}
  function dfs(p,vis,cnt,need,pa){if(cnt===need)return pa.slice();var n=nb(p);for(var i=0;i<n.length;i++){var q=n[i];if(vis[q]||blk[q])continue;vis[q]=1;pa.push(q);var r=dfs(q,vis,cnt+1,need,pa);if(r)return r;pa.pop();vis[q]=0;}return null;}
  function make(){for(var tries=0;tries<200;tries++){blk={};var a=Math.floor(Math.random()*16),b=Math.floor(Math.random()*16);if(a===b)continue;blk[a]=1;blk[b]=1;var s=Math.floor(Math.random()*16);if(blk[s])continue;var v={};v[s]=1;var r=dfs(s,v,1,14,[s]);if(r){SOLP=r;path=[s];return;}}blk={};SOLP=[];for(var i=0;i<16;i++){var y=(i/4)|0,x=i%4;SOLP.push(y*4+(y%2?3-x:x));}blk={};path=[0];}
  function need(){var c=0;for(var i=0;i<16;i++)if(!blk[i])c++;return c;}
  function paint(){gr.textContent='';var vis={};path.forEach(function(p,i){vis[p]=i+1;});
    for(var p=0;p<16;p++){(function(p){var bg=blk[p]?'#14100c':vis[p]?(p===path[path.length-1]?'#d4a84a':'#7a5a2a'):'#2a3a4a';
      if(p===path[0]&&path.length===1)bg='#d4a84a';
      var b=el('button',BT+'height:58px;font-size:20px;font-weight:bold;background:'+bg+';opacity:'+(blk[p]?.5:1),vis[p]?String(vis[p]):'',gr);
      b.onclick=function(){if(g.won||blk[p]){C.sfx('bad');return;}step(p);};})(p);}
    st.textContent='אריחים שנוקו: '+path.length+' מתוך '+need();}
  function step(p){var h=path[path.length-1];
    if(p===h&&path.length>1){path.pop();C.sfx('pick');paint();return;}
    if(path.length>1&&p===path[path.length-2]){path.pop();C.sfx('pick');paint();return;}
    if(path.indexOf(p)>=0||nb(h).indexOf(p)<0){C.sfx('bad');return;}
    path.push(p);C.sfx('pick');paint();
    if(path.length===need())g.tm.push(setTimeout(function(){g.win('כל האריחים נוקו, והאבק עבר לגור אצל השכנים.');},300));}
  rs.onclick=function(){path=[SOLP[0]];paint();};
  make();paint();
  g.solve=function(){path=SOLP.slice();paint();g.win('כל האריחים נוקו, והאבק עבר לגור אצל השכנים.');};
});

/* משחק 2. המחבוא: מיון ערימת סופגניות בהיפוכים */
game('attic_secret','game_secret-pancakes',function(box,g){
  head(box,'🍩 ערימת הסופגניות','סדרו את הערימה מהקטנה למעלה אל הגדולה למטה. לחיצה על סופגנייה מהפכת אותה ואת כל מה שמעליה, כמו מרית. נסו להסתדר בפחות מ-9 היפוכים.');
  var A,fl,st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:22px;direction:rtl',null,box);
  var wr=el('div','display:flex;flex-direction:column;align-items:center;gap:4px;margin:10px auto;direction:ltr',null,box);
  var COLS=['#e8a838','#d98a2b','#c47224','#a85a1c','#8a4414'];
  function sorted(){for(var i=0;i<5;i++)if(A[i]!==i+1)return false;return true;}
  function mix(){do{A=[1,2,3,4,5];for(var i=4;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=A[i];A[i]=A[j];A[j]=t;}}while(sorted());fl=0;}
  function flip(k){for(var i=0,j=k;i<j;i++,j--){var t=A[i];A[i]=A[j];A[j]=t;}}
  function paint(){wr.textContent='';A.forEach(function(v,i){var b=el('button',BT+'height:34px;width:'+(40+v*28)+'px;background:'+COLS[v-1]+';font-size:16px;font-weight:bold;border-radius:18px',String(v),wr);b.onclick=function(){tap(i);};});
    st.textContent='היפוכים: '+fl+(fl>=9?' (אפשר להמשיך, אבל זה כבר הרבה)':'');}
  function tap(i){if(g.won)return;if(i===0&&false)return;flip(i);fl++;C.sfx('pick');paint();if(sorted())g.tm.push(setTimeout(function(){g.win('הערימה מסודרת כמו מגדל, והמחבוא מריח מסוכר.');},300));}
  mix();paint();
  g.solve=function(){for(var cur=4;cur>=1;cur--){var m=0;for(var i=0;i<=cur;i++)if(A[i]>A[m])m=i;if(m!==cur){if(m>0)flip(m);flip(cur);}}paint();if(sorted())g.win('הערימה מסודרת כמו מגדל, והמחבוא מריח מסוכר.');};
});

/* 1. אולם הכניסה: קערת בועות סבון */
(function(){
  var g=grp(1.95,0,-39.2,0);
  mesh(g,new T.CylinderGeometry(.25,.28,.7,8),M(0x4a2c14,.8),0,.35,0);
  mesh(g,new T.CylinderGeometry(.22,.12,.12,10),M(0x2e86c1,.4),0,.76,0);
  mesh(g,new T.CylinderGeometry(.2,.2,.02,10),new T.MeshBasicMaterial({color:0xcfe8ff}),0,.83,0);
  var bm=new T.MeshBasicMaterial({color:0xcfeaff,transparent:true,opacity:.35,depthWrite:false}),bs=[],bg=new T.SphereGeometry(.06,7,5);
  for(var i=0;i<5;i++)bs.push(mesh(g,bg,bm,0,.9,0));
  var k0=0;
  C.items.a29_bubbles=function(){k0=now()+2400;C.sfx('chat');C.toast('🫧 עשרות בועות סבון עולות אל הקורות. אחת מהן מראה לרגע את הפרצוף שלכם, מעוות, וצוחקת.');tone(700,.05,'sine',.04);tone(900,.05,'sine',.04,.1);tone(1200,.06,'sine',.04,.2);};
  hit("a29_bubbles",1.95,.9,-39.2,.5);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/2400);for(var i=0;i<5;i++){var u=(t*(.25+q*.5)+i/5)%1;bs[i].position.set(Math.sin(t+i*2)*.1*(1+u),.88+u*(.9+q*.6),Math.cos(t*.8+i)*.08);bs[i].scale.setScalar(.6+u*(1+q));}});
  feat('bubbles','attic_hall');
})();

/* 2. הגניזה: מכונת כתיבה עתיקה, מקשים קופצים */
(function(){
  var g=grp(6.0,0,-36.95,Math.PI);
  mesh(g,new T.BoxGeometry(.9,.7,.6),M(0x4a2c14,.8),0,.35,0);
  var bk=M(0x1c1c20,.5);
  mesh(g,new T.BoxGeometry(.5,.16,.4),bk,0,.78,0);
  mesh(g,new T.BoxGeometry(.5,.07,.12),M(0x2a2a30,.5),0,.88,-.2,[.5,0,0]);
  var ks=[];for(var i=0;i<4;i++)ks.push(mesh(g,new T.CylinderGeometry(.025,.025,.04,6),M(0xe8e0c8,.4),-.15+i*.1,.85,.1));
  mesh(g,new T.CylinderGeometry(.04,.04,.5,6),M(0x555560,.4),0,.98,-.22,[0,0,Math.PI/2]);
  var sh=mesh(g,new T.PlaneGeometry(.3,.2),new T.MeshBasicMaterial({color:0xf4efe0,side:T.DoubleSide}),0,1.1,-.22,[-.2,0,0]);
  var k0=0;
  C.items.a29_typewriter=function(){k0=now()+2000;C.sfx('chat');C.toast('⌨️ המכונה מקלידה לבדה: "לכבוד מי שקורא, נא להחזיר את הסופגנייה". הדף מסתיים בכתם ריבה.');for(var i=0;i<8;i++)tone(1200+(i%3)*150,.03,'square',.03,i*.12);};
  hit('a29_typewriter',6.0,.9,-36.95,.55);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/2000);for(var i=0;i<4;i++)ks[i].position.y=.85+(q>0&&Math.sin(t*22+i*1.7)>.4?.05:0);sh.position.y=1.1+(q>0?Math.sin(t*22)*.01:0);});
  feat('typewriter','attic_genizah');
})();

/* 3. המצפה: מנורת לבה עם גושים עולים */
(function(){
  var g=grp(5.2,0,-45.2,Math.PI/2);
  mesh(g,new T.CylinderGeometry(.28,.3,.6,8),M(0x4a2c14,.8),0,.3,0);
  mesh(g,new T.CylinderGeometry(.14,.2,.1,10),M(0x2a2a30,.4),0,.65,0);
  mesh(g,new T.CylinderGeometry(.1,.15,.5,10),new T.MeshBasicMaterial({color:0x6a2a8a,transparent:true,opacity:.55,depthWrite:false}),0,.95,0);
  mesh(g,new T.CylinderGeometry(.05,.1,.08,10),M(0x2a2a30,.4),0,1.24,0);
  var lm=new T.MeshBasicMaterial({color:0xff6a8a}),bl=[],sg=new T.SphereGeometry(.06,8,6);
  for(var i=0;i<3;i++)bl.push(mesh(g,sg,lm,0,.8,0));
  var k0=0;
  C.items.a29_lava=function(){k0=now()+2600;C.sfx('chat');C.toast('🟣 מנורת הלבה מזרימה גושים ורודים כמו כוכבים מתפוצצים. מישהו מלמל שגם הירח התלהב.');tone(300,.4,'sine',.04);tone(450,.4,'sine',.04,.3);};
  hit('a29_lava',5.2,.95,-45.2,.45);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/2600),s=.15+q*.5;for(var i=0;i<3;i++){var u=(t*s+i/3)%1,w=Math.sin(u*Math.PI);bl[i].position.set(Math.sin(i*2.1+t*.5)*.03,.72+u*.46,0);bl[i].scale.set(.7+w*.7,.8+w*.9,.7+w*.7);}});
  feat('lava','attic_obs');
})();

/* 4. לול היונים: סולם עם יונה מקפצת */
(function(){
  var g=grp(-1.7,0,-46.75,.2),wd=M(0x6a4a2a,.8);
  mesh(g,new T.BoxGeometry(.05,1.4,.05),wd,-.18,.7,0,[0,0,.12]);
  mesh(g,new T.BoxGeometry(.05,1.4,.05),wd,.18,.7,0,[0,0,-.12]);
  for(var i=0;i<5;i++)mesh(g,new T.BoxGeometry(.3-i*.02,.035,.04),wd,0,.2+i*.28,0);
  var d=new T.Group();g.add(d);var wm=M(0xe8e8ee,.9);
  mesh(d,new T.SphereGeometry(.07,8,6),wm,0,.07,0);mesh(d,new T.SphereGeometry(.045,7,5),wm,0,.15,.06);
  mesh(d,new T.ConeGeometry(.012,.04,4),M(0xe8a838,.5),0,.15,.11,[Math.PI/2,0,0]);
  var k0=0;
  C.items.a29_ladder=function(){k0=now()+2400;C.sfx('chat');C.toast('🕊️ היונה קופצת מקורה לקורה במעלה הסולם ומסתכלת מלמעלה עליכם. בעיניה, אתם היונים.');tone(600,.07,'triangle',.05);tone(800,.07,'triangle',.05,.15);tone(1000,.1,'triangle',.05,.3);};
  hit("a29_ladder",-1.7,.8,-46.75,.55);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/2400),lv=q>0?Math.floor((1-q)*5):0,fr=q>0?((1-q)*5)%1:0;d.position.set(0,.24+Math.min(4,lv)*.28+Math.sin(fr*Math.PI)*.12,.04);d.rotation.z=q>0?Math.sin(t*20)*.1:0;});
  feat('ladder','attic_loft');
})();

/* 5. הגג: חבית אש עם להבות וניצוצות */
(function(){
  var g=grp(9.3,3,-49.9,0);
  var mt=new T.MeshStandardMaterial({color:0x4a4a52,roughness:.5,metalness:.5});
  mesh(g,new T.CylinderGeometry(.3,.26,.6,10,1,true),mt,0,.3,0);
  mesh(g,new T.CylinderGeometry(.26,.26,.03,10),M(0x1a1a1a,.9),0,.05,0);
  var fm=[new T.MeshBasicMaterial({color:0xff7a1a,transparent:true,opacity:.85,depthWrite:false}),new T.MeshBasicMaterial({color:0xffd040,transparent:true,opacity:.85,depthWrite:false})];
  var fl=[mesh(g,new T.ConeGeometry(.16,.5,6),fm[0],0,.8,0),mesh(g,new T.ConeGeometry(.1,.38,6),fm[1],0,.76,0)];
  var sp=[],sm=new T.MeshBasicMaterial({color:0xffc060}),sgm=new T.BoxGeometry(.02,.02,.02);for(var i=0;i<4;i++)sp.push(mesh(g,sgm,sm,0,.9,0));
  var k0=0;
  C.items.a29_firebarrel=function(){k0=now()+2400;C.sfx('chat');C.toast('🔥 החבית מתעוררת ופולטת פרץ ניצוצות לשמיים. נראה שהכוכבים שלחו חזרה מכתב תודה.');tone(200,.5,'sawtooth',.03);tone(320,.4,'sawtooth',.025,.2);};
  hit("a29_firebarrel",9.3,3.8,-49.9,.55);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/2400),s=1+q*.8;fl[0].scale.set(s,s*(1+Math.sin(t*14)*.15),s);fl[1].scale.set(s,s*(1+Math.sin(t*19+1)*.2),s);
    for(var i=0;i<4;i++){var u=(t*(.5+q*1.2)+i/4)%1;sp[i].position.set(Math.sin(i*3+t*2)*.15*u,.9+u*(.7+q*.8),Math.cos(i*2)*.1*u);sp[i].visible=q>0||i<2;}});
  feat('firebarrel','attic_roof');
})();
}catch(e){console.warn('r29_attic',e);}
});
