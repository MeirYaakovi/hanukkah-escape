/* wing_r106_attic: ריצה 106. 2 משחקים (טבעות הנגרים attic_hall, כוכבים וחושך attic_obs) + 3 עצמים (ארנבייה בלול, מובייל סהר באולם, חילזון במחבוא). 50/50 מול הקיים, CASTLE.r106force כופה, CASTLE.r106games[id]. */
addWing('r106_attic', function(C){
try{
var T=C.THREE,FY=7.2,PI=Math.PI;
C.feat=C.feat||[];
function reg(k,room){C.feat['attic_r106_'+k]=room;}
var G=new T.Group();G.position.set(0,FY,0);C.scene.add(G);G.visible=false;G.userData.r106=1;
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
function feat(k,room){reg(k,room);C.feats=C.feats||[];C.feats.push('r106:attic-'+k);}
function fitSvg(box){try{box.querySelectorAll('svg').forEach(function(v){v.style.maxWidth='100%';v.style.height='auto';v.style.boxSizing='border-box';});}catch(e){}}
function game(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var f=function(box,done){if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}
    var g=last={dead:false,won:false,tm:[]};
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r106force&&Math.random()<.5){cur=old;var rv=old(box,done);fitSvg(box);return rv;}
    cur=null;fn(box,g);};
  f.roomId=id;f.isR24=true;f.isR95=true;f.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=f;(C.r106games=C.r106games||{})[id]=f;C.feats=C.feats||[];C.feats.push('r106:attic:'+key);reg(key,id);
}
function near(x,z,r){return !!CAM&&Math.abs(CAM.position.x-x)<r&&Math.abs(CAM.position.z-z)<r;}

/* משחק 1. אולם הכניסה: "טבעות הנגרים" - ארבע טבעות על מוט, מוציאים את כולן לפי כלל הנגרים */
game('attic_hall','game_carpenter-rings',function(box,g){
  var N=4,s=[1,1,1,1],moves=0,bs=[],i;
  head(box,'🔗 טבעות הנגרים','ארבע טבעות תלויות על מוט, והמטרה להסיר את כולן. טבעת מספר 1 זזה תמיד. כל טבעת אחרת זזה רק כשהטבעת שלפניה תלויה וכל הטבעות שלפני אותה טבעת כבר שלופות.');
  var st=el('div','text-align:center;font-size:16px;color:#ffe9b0;min-height:44px;direction:rtl;line-height:1.4',null,box);
  var row=el('div','display:flex;justify-content:center;gap:8px;margin:10px 0;direction:ltr;max-width:100%;box-sizing:border-box',null,box);
  for(i=0;i<N;i++)(function(k){var b=el('button',BT+'flex:0 1 68px;width:auto;min-width:0;box-sizing:border-box;padding:0;min-height:96px;font-size:26px;background:#4a3a2a',null,row);b.onclick=function(){tap(k);};bs.push(b);})(i);
  function can(k){if(k===0)return true;if(!s[k-1])return false;for(var j=0;j<k-1;j++)if(s[j])return false;return true;}
  function paint(msg){bs.forEach(function(b,k){b.textContent=(s[k]?'⭕':'▫️')+(k+1);b.style.background=s[k]?'#8a6a2a':'#3a3a4a';b.style.opacity=can(k)?1:.55;});st.textContent=msg||('מהלכים: '+moves);}
  function tap(k){if(g.won)return;if(!can(k)){C.sfx('bad');paint('הטבעת נתקעה. בדקו את הטבעות שלפניה.');return;}s[k]=s[k]?0:1;moves++;C.sfx('pick');if(!s[0]&&!s[1]&&!s[2]&&!s[3]){paint('');g.win('כל הטבעות נשלפו מהמוט. הנגר מחייך מאחורי הקורה.');return;}paint();}
  g.solve=function(){g.win('הטבעות הוסרו.');};
  paint();
});

/* משחק 2. המצפה: "כוכבים וחושך" - לוח 4x4 בינארי, בלי שלושה זהים ברצף ושני כוכבים בכל שורה ועמודה */
game('attic_obs','game_star-dark',function(box,g){
  var rows=[[0,0,1,1],[0,1,0,1],[0,1,1,0],[1,0,0,1],[1,0,1,0],[1,1,0,0]],sol=null,i,j;
  function okCol(gr,n){for(var c=0;c<4;c++){var a=0;for(var r=0;r<n;r++)a+=gr[r][c];if(a>2||n-a>2)return false;if(n>=3&&gr[n-1][c]===gr[n-2][c]&&gr[n-2][c]===gr[n-3][c])return false;}return true;}
  function build(gr){if(gr.length===4)return okCol(gr,4)?gr:null;var o=rows.slice().sort(function(){return Math.random()-.5;});for(var k=0;k<o.length;k++){var ng=gr.concat([o[k]]);if(okCol(ng,ng.length)){var r=build(ng);if(r)return r;}}return null;}
  sol=build([]);var cur=[],fixed=[],cs=[];
  for(i=0;i<4;i++){cur.push([0,0,0,0]);fixed.push([0,0,0,0]);}
  var idx=[];for(i=0;i<16;i++)idx.push(i);idx.sort(function(){return Math.random()-.5;});
  idx.slice(0,6).forEach(function(n){var r=Math.floor(n/4),c=n%4;cur[r][c]=sol[r][c]+1;fixed[r][c]=1;});
  head(box,'✨ כוכבים וחושך','מלאו את הלוח בכוכבים ובחושך. בכל שורה ובכל עמודה בדיוק שני כוכבים ושני חושכים, ואסור שלושה זהים ברצף. התאים הנעולים נתונים.');
  var st=el('div','text-align:center;font-size:16px;color:#ffe9b0;min-height:30px;direction:rtl;line-height:1.4',null,box);
  var gr=el('div','display:grid;grid-template-columns:repeat(4,64px);gap:6px;justify-content:center;direction:ltr;margin:8px 0',null,box);
  function valid(){for(var r=0;r<4;r++){var a=0,b=0;for(var c=0;c<4;c++){if(!cur[r][c])return false;a+=cur[r][c]===1?1:0;b+=cur[c][r]===1?1:0;}if(a!==2||b!==2)return false;}
    for(r=0;r<4;r++)for(c=0;c<2;c++){if(cur[r][c]===cur[r][c+1]&&cur[r][c+1]===cur[r][c+2])return false;if(cur[c][r]===cur[c+1][r]&&cur[c+1][r]===cur[c+2][r])return false;}return true;}
  function paint(msg){for(var r=0;r<4;r++)for(var c=0;c<4;c++){var v=cur[r][c],b=cs[r*4+c];b.textContent=v===1?'⭐':v===2?'🌑':'';b.style.background=fixed[r][c]?'#5a4a2a':(v===1?'#3a5a8a':v===2?'#2a2a3a':'#4a4a5a');}if(msg!=null)st.textContent=msg;}
  for(i=0;i<4;i++)for(j=0;j<4;j++)(function(r,c){var b=el('button',BT+'width:64px;min-height:64px;font-size:28px',null,gr);b.onclick=function(){if(g.won||fixed[r][c])return;cur[r][c]=(cur[r][c]+1)%3;C.sfx('pick');if(valid()){paint('');g.win('הלוח מלא. הכוכבים והחושך מאוזנים, והעדשה מתבהרת.');return;}paint('');};cs.push(b);})(i,j);
  g.solve=function(){g.win('הלוח נפתר.');};
  paint('הקישו על תא להחלפה: ריק, כוכב, חושך.');
});

/* 1. הלול: ארנבייה מעץ על הקיר המערבי; ארנבון מציץ מהחלון ומזיז אוזניים, לחיצה מקפיצה אותו החוצה */
(function(){
  var g=grp(-2.85,1.62,-50.75,PI/2),wd=M(0x8a6a3a,.9),fur=M(0xd8cfc0,.95),pk=M(0xe8a8a8,.8);
  mesh(g,new T.BoxGeometry(.5,.46,.3),wd,0,0,.15);
  mesh(g,new T.BoxGeometry(.56,.03,.36),M(0x5a3f22,.9),0,.245,.17,[.12,0,0]);
  mesh(g,new T.CircleGeometry(.12,16),M(0x120a05,.95),0,0,.305);
  mesh(g,new T.TorusGeometry(.12,.012,5,16),M(0x4a3422,.9),0,0,.308);
  var rb=new T.Group();rb.position.set(0,-.03,.31);g.add(rb);
  mesh(rb,new T.SphereGeometry(.07,10,8),fur,0,0,0);
  mesh(rb,new T.SphereGeometry(.014,6,4),pk,0,-.015,.065);
  var ey=M(0x111111,.5);[-.03,.03].forEach(function(x){mesh(rb,new T.SphereGeometry(.009,5,4),ey,x,.015,.055);});
  var ears=[-1,1].map(function(s){var e=new T.Group();e.position.set(s*.035,.05,0);rb.add(e);var m=mesh(e,new T.SphereGeometry(.03,6,6),fur,0,.07,0);m.scale.set(.5,2.2,.4);mesh(e,new T.SphereGeometry(.02,5,5),pk,0,.07,.01).scale.set(.4,1.8,.3);return e;});
  mesh(g,new T.ConeGeometry(.02,.1,6),M(0xe07a20,.8),.12,-.2,.32,[PI/2,0,.5]);
  var k0=0;
  C.items.a106_rabbit=function(){k0=now()+1800;C.sfx('chat');C.toast('🐰 ארנבון לבן מזנק מהארנבייה, מקפץ ונוגס בגזר. על הדלת שלט: "יונים בקומה למעלה, ארנבים בקומה למטה, כולם מתבלבלים".');tone(700,.05,'triangle',.02);tone(900,.05,'triangle',.02,.25);};
  hit('a106_rabbit',-2.6,1.62,-50.75,.45);
  ANI.push(function(t){if(!near(-2.85,-50.75,6))return;var q=k0>now(),u=q?1-(k0-now())/1800:0;rb.position.z=.31+(q?Math.sin(u*PI)*.1:0)+(q?0:Math.max(0,Math.sin(t*.7))*.02);rb.position.y=-.03+(q?Math.abs(Math.sin(u*PI*3))*.04:0);ears.forEach(function(e,i){e.rotation.z=(i?-1:1)*(.08+Math.sin(t*(q?14:1.3)+i*2)*(q?.2:.06));});});
  feat('rabbit','attic_loft');
})();

/* 2. אולם הכניסה: מובייל ברזל תלוי מהתקרה (סהר וכוכבים); מסתובב לאט, לחיצה מסובבת אותו ומצלצלת */
(function(){
  var g=grp(.55,2.34,-37.1,0),ir=M(0x3a3a46,.5,.6),gd=M(0xd8b04a,.4,.7);
  mesh(g,new T.CylinderGeometry(.012,.012,.14,5),ir,0,-.07,0);
  var rot=new T.Group();rot.position.y=-.14;g.add(rot);
  mesh(rot,new T.TorusGeometry(.16,.007,4,18),ir,0,0,0,[PI/2,0,0]);
  var cs=new T.Mesh(new T.TorusGeometry(.055,.014,5,14,PI*1.5),gd);cs.position.set(0,-.2,0);rot.add(cs);
  mesh(rot,new T.CylinderGeometry(.002,.002,.2,3),ir,0,-.1,0);
  var sts=[];
  for(var i=0;i<3;i++){var a=i/3*PI*2+.5,w=new T.Group();w.position.set(Math.cos(a)*.16,0,Math.sin(a)*.16);rot.add(w);
    mesh(w,new T.CylinderGeometry(.002,.002,.1+i*.04,3),ir,0,-(.05+i*.02),0);
    var st=new T.Mesh(new T.OctahedronGeometry(.04,0),gd);st.position.y=-(.12+i*.04);st.scale.y=1.4;w.add(st);sts.push(st);}
  var k0=0,sp=0,lt=0;
  C.items.a106_mobile=function(){k0=now()+3200;C.sfx('chat');C.toast('🌙 מובייל הסהר והכוכבים מסתובב ומצלצל בפעמון דק. מישהו כתב עליו בגיר: "כל לילה אחר, אותם כוכבים, אותה תקווה".');tone(1568,.5,'sine',.02);tone(1976,.5,'sine',.02,.18);tone(2349,.6,'sine',.02,.36);};
  hit('a106_mobile',.55,1.95,-37.1,.5);
  ANI.push(function(t){if(!near(.55,-37.1,7))return;var q=k0>now(),dt=Math.min(.1,t-lt);lt=t;sp+=dt*(q?2.6*(k0-now())/3200+.15:.15);rot.rotation.y=sp;sts.forEach(function(s,i){s.rotation.y=t*(q?4:.8)+i;s.rotation.z=Math.sin(t*1.3+i)*.1;});cs.rotation.z=Math.sin(t*.9)*.15;});
  feat('mobile','attic_hall');
})();

}catch(e){console.warn('r106_attic',e);}
});
