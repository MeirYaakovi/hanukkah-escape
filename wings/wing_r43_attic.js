/* wing_r43_attic: 2 משחקים (מטאטא האבק attic_hall, נרות מהבהבים attic_secret) + 4 עצמים (עכבר בחור, כדור בדולח, שעון חול, ארנבון אבק). */
addWing('r43_attic', function(C){
try{
var T=C.THREE,FY=7.2,PI=Math.PI;
C.feat=C.feat||[];
function reg(k,room){C.feat['attic_r43_'+k]=room;}
var G=new T.Group();G.position.set(0,FY,0);C.scene.add(G);G.visible=false;G.userData.r43=1;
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
function feat(k,room){reg(k,room);C.feats=C.feats||[];C.feats.push('r43:attic-'+k);}
function game(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var f=function(box,done){if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}
    var g=last={dead:false,won:false,tm:[]};
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r43force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  f.roomId=id;f.isR24=true;f.isR43=true;f.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=f;(C.r43games=C.r43games||{})[id]=f;C.feats=C.feats||[];C.feats.push('r43:attic:'+key);reg(key,id);
}

/* משחק 1. האולם: מטאטא האבק - מוקשים 5x5 עם 4 עכבישים, המספר מראה כמה עכבישים צמודים */
game('attic_hall','game_dust-sweep',function(box,g){
  head(box,'🧹 מטאטא האבק','ברצפה מסתתרים 4 עכבישים. לחצו על אריח כדי לטאטא אותו: המספר מראה כמה עכבישים צמודים לו (גם באלכסון). טאטאו את כל 21 האריחים הבטוחים. אם נגעתם בעכביש, הרצפה מתערבבת מחדש.');
  var N=5,MN=4,mines=null,rev,cells=[],left;
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:24px;direction:rtl',null,box);
  var gr=el('div','display:grid;grid-template-columns:repeat(5,52px);gap:4px;justify-content:center;direction:ltr;margin:10px auto',null,box);
  var NC=['','#7fb3e8','#6fd08c','#f08a7a','#b48ae0','#e0b04a'];
  function reset(){mines=null;rev=[];left=N*N-MN;for(var i=0;i<N*N;i++)rev.push(false);paint();st.textContent='נותרו '+left+' אריחים בטוחים';}
  function nb(i){var r=Math.floor(i/N),c=i%N,a=[];for(var dr=-1;dr<=1;dr++)for(var dc=-1;dc<=1;dc++){if(!dr&&!dc)continue;var rr=r+dr,cc=c+dc;if(rr>=0&&rr<N&&cc>=0&&cc<N)a.push(rr*N+cc);}return a;}
  function cnt(i){return nb(i).filter(function(j){return mines.indexOf(j)>=0;}).length;}
  function place(safe){var p=[];for(var i=0;i<N*N;i++)if(i!==safe)p.push(i);for(var k=p.length-1;k>0;k--){var j=Math.floor(Math.random()*(k+1)),t=p[k];p[k]=p[j];p[j]=t;}mines=p.slice(0,MN);}
  function open(i){if(rev[i]||mines.indexOf(i)>=0)return;rev[i]=true;left--;if(cnt(i)===0)nb(i).forEach(open);}
  function paint(){cells.forEach(function(b,i){var m=rev[i];b.style.background=m?'#3a2a1a':'#6b4a2a';b.style.color=NC[Math.min(5,mines&&m?cnt(i):0)]||'#fff';b.textContent=m?(mines&&cnt(i)?String(cnt(i)):'·'):'';});}
  for(var i=0;i<N*N;i++)(function(i){var b=el('button',BT+'width:52px;height:52px;font-size:22px;font-weight:bold',null,gr);cells.push(b);
    b.onclick=function(){if(g.won||rev[i])return;if(!mines)place(i);
      if(mines.indexOf(i)>=0){C.sfx('bad');st.textContent='🕷️ עכביש! הרצפה מתערבבת מחדש';b.textContent='🕷️';g.tm.push(setTimeout(function(){if(!g.dead)reset();},900));return;}
      C.sfx('pick');open(i);paint();st.textContent='נותרו '+left+' אריחים בטוחים';
      if(left<=0)g.win('הרצפה נקייה לגמרי. העכבישים עוברים בשקט לחדר השכן.');};})(i);
  g.solve=function(){if(!mines)place(0);for(var i=0;i<N*N;i++)if(mines.indexOf(i)<0&&!rev[i]){rev[i]=true;left--;}paint();g.win('הרצפה נקייה לגמרי. העכבישים עוברים בשקט לחדר השכן.');};
  reset();
});

/* משחק 2. המחבוא: נרות מהבהבים - תבנית של נרות מהבהבת ברשת 4x4 וצריך לשחזר אותה, 3 סיבובים */
game('attic_secret','game_flicker-grid',function(box,g){
  head(box,'🕯️ נרות מהבהבים','ברשת 16 נרות. כמה מהם יידלקו לרגע ויכבו. זכרו מי נדלק, ולחצו עליהם בדיוק. שלושה סיבובים: 4, 5 ו-6 נרות. טעות מביאה תבנית חדשה באותו סיבוב.');
  var LEN=[4,5,6],rd=0,pat=[],sel=[],showing=false;
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:24px;direction:rtl',null,box);
  var gr=el('div','display:grid;grid-template-columns:repeat(4,58px);gap:6px;justify-content:center;direction:ltr;margin:10px auto',null,box);
  var bs=[];
  function paint(lit){bs.forEach(function(b,i){var on=lit?lit.indexOf(i)>=0:sel.indexOf(i)>=0;b.style.background=on?'#d4a017':'#3a2a1a';b.textContent=on?'🕯️':'';});}
  function round(){sel=[];var p=[];for(var i=0;i<16;i++)p.push(i);for(var k=15;k>0;k--){var j=Math.floor(Math.random()*(k+1)),t=p[k];p[k]=p[j];p[j]=t;}pat=p.slice(0,LEN[rd]);
    showing=true;st.textContent='סיבוב '+(rd+1)+' מתוך 3. מסתכלים...';paint(pat);
    g.tm.push(setTimeout(function(){if(g.dead)return;showing=false;paint();st.textContent='סיבוב '+(rd+1)+' מתוך 3. סמנו '+LEN[rd]+' נרות';},1300+rd*300));}
  function evalSel(){var ok=sel.length===pat.length&&sel.every(function(x){return pat.indexOf(x)>=0;});
    if(ok){rd++;C.sfx('pick');if(rd>=3){g.win('כל הנרות במקומם. המחבוא זוהר בחום עתיק.');return;}round();}
    else{C.sfx('bad');st.textContent='לא נכון. תבנית חדשה';showing=true;paint(pat);g.tm.push(setTimeout(function(){if(!g.dead)round();},900));}}
  for(var i=0;i<16;i++)(function(i){var b=el('button',BT+'width:58px;height:58px;font-size:24px;background:#3a2a1a',null,gr);bs.push(b);
    b.onclick=function(){if(g.won||showing)return;var k=sel.indexOf(i);if(k>=0)sel.splice(k,1);else sel.push(i);C.sfx('pick');paint();if(sel.length===pat.length)evalSel();};})(i);
  g.solve=function(){for(var n=0;n<5&&!g.won;n++){showing=false;sel=pat.slice();evalSel();}};
  round();
});

/* 1. אולם החנוכה הישן: חור עכבר בקיר ועכבר מציץ */
(function(){
  var g=grp(-2.58,0,-41.7,PI/2);
  mesh(g,new T.CircleGeometry(.1,10),B(0x050302),0,.12,.005);
  mesh(g,new T.BoxGeometry(.3,.03,.04),M(0x4a3020,.9),0,.015,.02);
  var ms=new T.Group();ms.position.set(0,.1,.03);g.add(ms);
  var gm=M(0x9a9a9a,.9);
  var bd=mesh(ms,new T.SphereGeometry(.07,8,6),gm,0,0,.02);bd.scale.set(.8,.8,1.3);
  mesh(ms,new T.SphereGeometry(.025,5,4),M(0xe8a0a0,.8),0,0,.115);
  mesh(ms,new T.SphereGeometry(.03,5,4),gm,-.045,.055,.03);mesh(ms,new T.SphereGeometry(.03,5,4),gm,.045,.055,.03);
  mesh(ms,new T.SphereGeometry(.01,4,3),B(0x000000),-.03,.025,.1);mesh(ms,new T.SphereGeometry(.01,4,3),B(0x000000),.03,.025,.1);
  var k0=0;
  C.items.a43_mouse=function(){k0=now()+2200;C.sfx('chat');C.toast('🐭 עכבר קטן מציץ מהחור, מרחרח וחוזר פנימה. הוא מחכה לסופגנייה ולא מתבייש.');tone(1400,.05,'sine',.03);tone(1700,.05,'sine',.03,.08);};
  hit("a43_mouse",-2.5,.15,-41.7,.4);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/2200),o=q>0?Math.min(1,q*3,(1-q)*6+.3):(Math.sin(t*.5)>.8?.5:0);ms.position.z=-.12+o*.2;ms.rotation.y=Math.sin(t*3)*.2*o;});
  feat('mousehole','attic_main');
})();

/* 2. המחבוא: כדור בדולח על כן עם ערפל מתערבל */
(function(){
  var g=grp(-10.75,0,-49.0,0);
  mesh(g,new T.CylinderGeometry(.18,.25,.55,8),M(0x4a2f5a,.7),0,.275,0);
  mesh(g,new T.CylinderGeometry(.26,.26,.05,10),M(0xb8903a,.4,.6),0,.575,0);
  var cm=new T.MeshBasicMaterial({color:0x8a6ae0,transparent:true,opacity:.55,depthWrite:false});
  var ball=mesh(g,new T.SphereGeometry(.22,12,10),cm,0,.82,0);
  var sw=[],sg=new T.SphereGeometry(.025,4,3),sm=B(0xfff0b0);
  for(var i=0;i<4;i++){var s=new T.Mesh(sg,sm);g.add(s);sw.push(s);}
  var k0=0,CL=[0x8a6ae0,0x4ac0e0,0xe06a8a,0x6ae08a],ci=0;
  C.items.a43_crystal=function(){k0=now()+2400;ci=(ci+1)%CL.length;cm.color.setHex(CL[ci]);C.sfx('chat');C.toast('🔮 הכדור מתמלא ערפל וצבע משתנה. הוא חוזה שהסופגנייה הבאה תהיה ממולאת בריבה. נבואה בטוחה.');tone(520,.2,'sine',.03);tone(780,.25,'sine',.03,.12);};
  hit('a43_crystal',-10.75,.82,-49.0,.5);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/2400);cm.opacity=.45+Math.sin(t*2)*.1+q*.3;ball.scale.setScalar(1+q*.06*Math.sin(t*18));
    sw.forEach(function(s,i){var a=t*(1+q*3)+i*1.57;s.position.set(Math.cos(a)*.1,.82+Math.sin(a*1.3)*.08,Math.sin(a)*.1);});});
  feat('crystal','attic_secret');
})();

/* 3. הגניזה: שעון חול גדול על מעמד, חול נופל, מתהפך בלחיצה */
(function(){
  var g=grp(10.0,0,-38.5,0);
  var wood=M(0x6b3e1c,.8),gl=new T.MeshBasicMaterial({color:0xbfe6f0,transparent:true,opacity:.3,depthWrite:false});
  mesh(g,new T.CylinderGeometry(.24,.28,.08,10),wood,0,.04,0);
  var hg=new T.Group();hg.position.set(0,.66,0);g.add(hg);
  mesh(hg,new T.CylinderGeometry(.22,.22,.05,10),wood,0,.5,0);mesh(hg,new T.CylinderGeometry(.22,.22,.05,10),wood,0,-.5,0);
  mesh(hg,new T.ConeGeometry(.17,.46,10,1,true),gl,0,.25,0,[PI,0,0]);mesh(hg,new T.ConeGeometry(.17,.46,10,1,true),gl,0,-.25,0);
  var sm=M(0xe0b84a,.9),top=mesh(hg,new T.ConeGeometry(.14,.3,8),sm,0,.2,0,[PI,0,0]),bot=mesh(hg,new T.ConeGeometry(.15,.2,8),sm,0,-.4,0);
  var fl=mesh(hg,new T.CylinderGeometry(.008,.008,.4,4),sm,0,-.15,0);
  [-.2,.2].forEach(function(x){mesh(g,new T.CylinderGeometry(.015,.015,1.1,5),wood,x,.63,0);});
  var k0=0;
  C.items.a43_hourglass=function(){k0=now()+1600;C.sfx('chat');C.toast('⏳ שעון החול מתהפך, והחול מתחיל לרדת שוב. מי שאמר שהזמן עובר מהר, כנראה לא חיכה לסופגניות.');tone(330,.15,'sine',.03);tone(220,.2,'sine',.03,.2);};
  hit('a43_hourglass',10.0,.9,-38.5,.55);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/1600);hg.rotation.z=q>0?(1-q)*PI:0;var f=(t*.04)%1;
    top.scale.set(1,Math.max(.1,1-f),1);bot.scale.set(1,.4+f*.9,1);top.position.y=.2-.15*f;bot.position.y=-.5+.1*(.4+f*.9);});
  feat('hourglass','attic_genizah');
})();

/* 4. אולם הכניסה: ארנבון אבק מתגלגל ועיניים קטנות */
(function(){
  var g=grp(1.75,0,-37.5,0),dm=M(0xa8a39a,1);
  var bn=new T.Group();bn.position.y=.1;g.add(bn);
  var bd=mesh(bn,new T.IcosahedronGeometry(.1,0),dm,0,0,0);bd.scale.set(1.3,.8,1);
  mesh(bn,new T.SphereGeometry(.02,4,3),B(0x000000),-.05,.03,.1);mesh(bn,new T.SphereGeometry(.02,4,3),B(0x000000),.05,.03,.1);
  var k0=0,ox=0;
  C.items.a43_dustbunny=function(){k0=now()+1800;C.sfx('chat');C.toast('🐰 ארנבון אבק מתגלגל מהצד לצד ומתעטש. הוא טוען שהוא לא אבק, הוא משפחה.');tone(900,.06,'triangle',.03);tone(1200,.05,'triangle',.03,.1);};
  hit('a43_dustbunny',1.75,.12,-37.5,.4);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/1800),a=q>0?Math.sin(t*6)*.5*q:Math.sin(t*.7)*.03;g.position.x=1.75+(q>0?Math.sin((1-q)*PI*3)*.3:0);bn.rotation.z=-a*4;bn.position.y=.1+(q>0?Math.abs(Math.sin(t*10))*.08*q:0);});
  feat('dustbunny','attic_hall');
})();
}catch(e){console.warn('r43_attic',e);}
});
