/* wing_r22_attic: ריצה 15 - עליית הגג. 2 משחקי חדר (לול היונים, המחבוא) + 5 עצמים. */
addWing('r22_attic', function(C){
try{
var T=C.THREE,FY=7.2;
C.feat=C.feat||[];
function reg(k,room){C.feat['attic_r22_'+k]=room;}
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


function feat(k,room){reg(k,room);C.feats=C.feats||[];C.feats.push('r22:attic-'+k);}
function game(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var f=function(box,done){if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}
    var g=last={dead:false,won:false,tm:[]};
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r22force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  f.roomId=id;f.isR22=true;f.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=f;C.feats=C.feats||[];C.feats.push('r22:attic:'+key);reg(key,id);
}

/* משחק 1. לול היונים: "חציית הסלע" - מעבירים חתול, יונה וגרגרים לצד השני, סירה אחת נושאת רק אחד */
game('attic_loft','loft-cross',function(box,g){
  head(box,'🧺 חציית הקורה','השומר צריך להעביר מהקורה הימנית אל השמאלית חתול, יונה ושקית גרגרים. הסל נושא רק אחד בכל פעם. אם נשארים לבד חתול ויונה, או יונה וגרגרים, יש אסון. לחצו על דמות כדי להעביר אותה עם השומר, או על הכפתור כדי לחצות לבד.');
  var N=['🐈 חתול','🕊️ יונה','🌾 גרגרים'],S,K,mv=0;
  var stat=el('div','text-align:center;font-size:14px;color:#bfe3ff;min-height:20px',null,box);
  var wrap=el('div','display:flex;gap:8px;justify-content:center;direction:ltr;margin:6px auto;max-width:340px',null,box);
  var bankL=el('div','flex:1;min-height:150px;background:#2a1f14;border-radius:12px;padding:6px;display:flex;flex-direction:column;gap:6px;align-items:stretch',null,wrap);
  var bankR=el('div','flex:1;min-height:150px;background:#1c2a3a;border-radius:12px;padding:6px;display:flex;flex-direction:column;gap:6px;align-items:stretch',null,wrap);
  var alone=el('button',BT+'display:block;margin:6px auto;padding:8px 16px;background:#3a4a2a;font-size:15px',null,box);
  function reset(){S=[1,1,1];K=1;mv=0;}
  function bad(){var c=S[0]===S[1]&&S[0]!==K,d=S[1]===S[2]&&S[1]!==K;return c||d;}
  function op(i){if(g.won)return false;
    if(i>=0&&S[i]!==K){C.sfx('bad');return false;}
    var ps=S.slice(),pk=K;if(i>=0)S[i]=1-S[i];K=1-K;mv++;
    if(bad()){C.sfx('bad');var m=(S[0]===S[1]&&S[0]!==K)?'החתול אכל את היונה!':'היונה אכלה את הגרגרים!';S=ps;K=pk;mv--;paint(m);return false;}
    C.sfx('pick');paint();
    if(S[0]===0&&S[1]===0&&S[2]===0)g.tm.push(setTimeout(function(){g.win('כולם עברו בשלום לצד השני, והיונה מנקרת גרגר בשקט על הקורה.');},300));
    return true;}
  function paint(msg){bankL.textContent='';bankR.textContent='';
    for(var i=0;i<3;i++){var b=el('button',BT+'padding:10px;font-size:16px;background:'+(S[i]===K?'#4a3a22':'#241a12'),N[i],S[i]===0?bankL:bankR);(function(k){b.onclick=function(){op(k);};})(i);}
    el('div','text-align:center;font-size:22px',K===0?'🧑‍🌾':'',bankL);el('div','text-align:center;font-size:22px',K===1?'🧑‍🌾':'',bankR);
    alone.textContent='חצו לבד עם הסל ←→';stat.textContent=(msg||'מהלכים: '+mv);}
  alone.onclick=function(){op(-1);};
  reset();paint();
  g.solve=function(){reset();paint();[1,-1,0,1,2,-1,1].forEach(function(i){op(i);});};
});

/* משחק 2. המחבוא: "כדי השמן" - מדידת ארבעה לוגים בעזרת כד קטן (3) וכד גדול (5) */
game('attic_secret','secret-jugs',function(box,g){
  head(box,'🏺 כדי השמן','הכהן צריך בדיוק ארבעה לוגים של שמן בכד הגדול. יש כד קטן של שלושה לוגים וכד גדול של חמישה, בלי סימונים. אפשר למלא, לרוקן או לשפוך מכד לכד.');
  var A,B,mv=0,stat=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:22px;direction:rtl',null,box);
  var wrap=el('div','display:flex;gap:18px;justify-content:center;align-items:flex-end;direction:ltr;margin:8px auto',null,box);
  function vessel(cap){var d=el('div','width:'+(cap*22)+'px;height:'+(cap*26)+'px;border:3px solid #c8a060;border-top:none;border-radius:0 0 18px 18px;background:#241a12;position:relative;overflow:hidden',null,wrap);var f=el('div','position:absolute;bottom:0;left:0;right:0;background:#e8c040;transition:height .25s',null,d);var t=el('div','position:absolute;top:2px;left:0;right:0;text-align:center;font-size:13px;color:#fff;z-index:2',null,d);return {f:f,t:t,c:cap};}
  var VA=vessel(3),VB=vessel(5);
  var bw=el('div','display:grid;grid-template-columns:1fr 1fr;gap:6px;max-width:320px;margin:8px auto;direction:rtl',null,box);
  function btn(txt,fn){var b=el('button',BT+'padding:10px 4px;font-size:14px;background:#33261a',txt,bw);b.onclick=function(){if(g.won)return;fn();C.sfx('pick');mv++;paint();chk();};}
  function reset(){A=0;B=0;mv=0;}
  function pour(){var t=Math.min(A,5-B);A-=t;B+=t;}
  function pour2(){var t=Math.min(B,3-A);B-=t;A+=t;}
  btn('מלאו קטן',function(){A=3;});btn('מלאו גדול',function(){B=5;});
  btn('רוקנו קטן',function(){A=0;});btn('רוקנו גדול',function(){B=0;});
  btn('שפכו קטן לגדול',pour);btn('שפכו גדול לקטן',pour2);
  function paint(){VA.f.style.height=(A/3*100)+'%';VB.f.style.height=(B/5*100)+'%';VA.t.textContent=A+'/3';VB.t.textContent=B+'/5';stat.textContent='מהלכים: '+mv;}
  function chk(){if(B===4)g.tm.push(setTimeout(function(){g.win('ארבעה לוגים בדיוק מתמלאים בכד הגדול, והנר הקטן במחבוא מבהיק.');},300));}
  reset();paint();
  g.solve=function(){reset();B=5;pour2();A=0;pour2();B=5;pour2();paint();chk();};
});

/* 1. אולם הכניסה: פעמון פליז תלוי מהתקרה בשרשרת; לחיצה מצלצלת ומנדנדת */
(function(){
  var g=grp(-1.6,3.2,-37.2,0),ir=M(0x2a2a2e,.5);
  mesh(g,new T.CylinderGeometry(.008,.008,.7,4),ir,0,-.35,0);
  var bp=new T.Group();bp.position.set(0,-.7,0);g.add(bp);
  mesh(bp,new T.SphereGeometry(.11,10,6,0,Math.PI*2,0,Math.PI*.6),new T.MeshStandardMaterial({color:0xc8a040,roughness:.3,metalness:.6,side:T.DoubleSide}),0,-.1,0);
  mesh(bp,new T.SphereGeometry(.025,6,4),ir,0,-.17,0);
  var k0=0;
  C.items.a22_doorbell=function(){k0=now()+2200;C.sfx('chat');C.toast('🔔 פעמון הפליז מצלצל בעליית הגג. אף אחד לא בא, וכולם מעמידים פנים שלא שמעו.');tone(1320,.5,'sine',.05);tone(1980,.4,'sine',.03,.04);tone(1320,.5,'sine',.04,.5);};
  hit('a22_doorbell',-1.6,2.4,-37.2,.55);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/2200);bp.rotation.z=Math.sin(t*13)*q*.5;});
  feat('doorbell','attic_hall');
})();

/* 2. אולם החנוכה: צלחת סופגניות עם אבקת סוכר מנצנצת; לחיצה אוכלת סופגנייה */
(function(){
  var g=grp(-2.0,0,-42.8,0),dk=M(0x4a2c14,.8);
  mesh(g,new T.CylinderGeometry(.32,.32,.7,10),dk,0,.35,0);
  mesh(g,new T.CylinderGeometry(.3,.26,.03,14),M(0xeeeeee,.4),0,.72,0);
  var D=[],dg=new T.TorusGeometry(.07,.04,6,10),dm=M(0xc88a40,.7),sm=B(0xffffff);
  for(var i=0;i<4;i++){var a=i*Math.PI/2+.4,d=mesh(g,dg,dm,Math.cos(a)*.14,.78,Math.sin(a)*.14,[Math.PI/2,0,0]);D.push(d);}
  var sp=[];for(i=0;i<3;i++)sp.push(mesh(g,new T.SphereGeometry(.012,4,3),sm,0,.9,0));
  var n=4;
  C.items.a22_sufganiya=function(){if(n<=0){n=4;D.forEach(function(d){d.visible=true;});C.toast('🍩 מישהו הביא סבב סופגניות חדש מהמטבח. החנוכה מחדש.');}else{n--;D[n].visible=false;C.toast(n?'🍩 נגסתם בסופגנייה עם ריבה. אבקת הסוכר עפה, והחתול כבר מריח מכאן.':'🍩 הסופגנייה האחרונה נעלמה. הצלחת ריקה, והסוכר על האף שלכם.');}C.sfx('chat');tone(700,.08,'triangle',.04);tone(520,.1,'triangle',.04,.1);};
  hit('a22_sufganiya',-2.0,.85,-42.8,.55);
  ANI.push(function(t){for(var i=0;i<3;i++){var u=(t*.5+i/3)%1;sp[i].position.set(Math.sin(i*2+t)*.15,.82+u*.2,Math.cos(i*3)*.12);sp[i].visible=u<.8;}});
  feat('sufganiya','attic_main');
})();

/* 3. הגניזה: שופר על כן עץ; לחיצה משמיעה תקיעה */
(function(){
  var g=grp(6.8,0,-39.9,-.6),wd=M(0x6a4a2a,.8);
  mesh(g,new T.CylinderGeometry(.02,.03,.9,5),wd,0,.45,0);
  mesh(g,new T.CylinderGeometry(.14,.16,.03,8),wd,0,.01,0);
  var sh=new T.Group();sh.position.set(0,.98,0);g.add(sh);
  mesh(sh,new T.CylinderGeometry(.015,.07,.5,8),M(0x8a6a3a,.5),0,0,0,[0,0,1.25]);
  mesh(sh,new T.TorusGeometry(.2,.04,5,10,1.6),M(0x8a6a3a,.5),-.1,-.08,0,[0,0,3.3]);
  var wv=[];for(var i=0;i<3;i++){var w=mesh(sh,new T.RingGeometry(.05,.065,12,1,0,Math.PI),B(0xf0e0a0),.28,0,0,[0,Math.PI/2,0]);w.material=new T.MeshBasicMaterial({color:0xf0e0a0,transparent:true,opacity:0,side:T.DoubleSide,depthWrite:false});wv.push(w);}
  var k0=0;
  C.items.a22_shofar=function(){k0=now()+2000;C.sfx('chat');C.toast('📯 תקיעה ארוכה בגניזה: תקיעה, שברים, תרועה. הדפים הישנים רועדים על המדפים.');tone(262,.5,'sawtooth',.04);tone(392,.5,'sawtooth',.04,.6);tone(262,.3,'sawtooth',.04,1.1);tone(392,.3,'sawtooth',.04,1.45);};
  hit('a22_shofar',6.8,1.0,-39.9,.5);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/2000);sh.rotation.z=Math.sin(t*30)*q*.05;for(var i=0;i<3;i++){var m=wv[i].material,u=q>0?((1-q)*2.5+i*.3)%1:1;m.opacity=q>0?(1-u)*.8:0;wv[i].position.x=.3+u*.4;wv[i].scale.setScalar(.6+u*1.8);}});
  feat('shofar','attic_genizah');
})();

/* 4. המצפה: מצפן פליז על שולחן עם מחט רועדת; לחיצה מסובבת אותה */
(function(){
  var g=grp(5.6,0,-44.6,0),dk=M(0x4a2c14,.8);
  mesh(g,new T.CylinderGeometry(.3,.3,.7,10),dk,0,.35,0);
  mesh(g,new T.CylinderGeometry(.22,.22,.05,16),M(0xb8903a,.35),0,.73,0);
  mesh(g,new T.CircleGeometry(.19,16),new T.MeshBasicMaterial({color:0xf2ecd0}),0,.76,0,[-Math.PI/2,0,0]);
  [0,1,2,3].forEach(function(i){mesh(g,new T.BoxGeometry(.015,.002,.06),B(0x333333),Math.sin(i*Math.PI/2)*.15,.762,-Math.cos(i*Math.PI/2)*.15,[0,i*Math.PI/2,0]);});
  var nd=new T.Group();nd.position.y=.775;g.add(nd);
  mesh(nd,new T.ConeGeometry(.02,.17,4),B(0xd03030),0,0,-.085,[-Math.PI/2,0,0]);
  mesh(nd,new T.ConeGeometry(.02,.17,4),B(0xeeeeee),0,0,.085,[Math.PI/2,0,0]);
  var k0=0;
  C.items.a22_compass=function(){k0=now()+3200;C.sfx('chat');C.toast('🧭 מחט המצפן מסתובבת סחור סחור ונרגעת. היא תמיד מצביעה לכיוון המטבח, ככה לפחות אומרים.');tone(1100,.12,'sine',.03);tone(1400,.12,'sine',.03,.2);tone(900,.2,'sine',.03,.5);};
  hit('a22_compass',5.6,.85,-44.6,.5);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/3200);nd.rotation.y=q>0?(1-q*q)*Math.PI*8+Math.sin(t*20)*.03:Math.sin(t*1.5)*.08;});
  feat('compass','attic_obs');
})();

/* 5. הגג: ארובת לבנים עם כיפה מסתובבת ברוח; לחיצה מסובבת מהר */
(function(){
  var g=grp(10.4,3,-50.6,0),br=M(0x8a4a3a,.9);
  mesh(g,new T.BoxGeometry(.6,1.3,.6),br,0,.65,0);
  mesh(g,new T.BoxGeometry(.7,.08,.7),M(0x6a3a2a,.9),0,1.34,0);
  var cw=new T.Group();cw.position.y=1.38;g.add(cw);
  mesh(cw,new T.CylinderGeometry(.22,.22,.08,8,1,true),M(0x7a7a80,.5),0,.04,0);
  mesh(cw,new T.ConeGeometry(.3,.25,8),M(0x7a7a80,.5),0,.22,0);
  var vn=mesh(cw,new T.BoxGeometry(.015,.2,.3),M(0x5a5a60,.5),0,.28,.25);
  var sm=[];for(var i=0;i<3;i++)sm.push(mesh(g,new T.SphereGeometry(.08,5,4),new T.MeshBasicMaterial({color:0xaaaaaa,transparent:true,opacity:.3,depthWrite:false}),0,1.8,0));
  var k0=0,ang=0;
  C.items.a22_cowl=function(){k0=now()+2600;C.sfx('chat');C.toast('🌬️ כיפת הארובה מסתובבת בשרשרת של רוח. מישהו הצמיד לה פתק, "לא לגעת", ואף אחד לא קרא.');tone(180,.5,'sine',.05);tone(240,.5,'sine',.04,.3);};
  hit('a22_cowl',10.4,4.6,-50.6,.8);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/2600);ang+=.02+q*.4;cw.rotation.y=ang;for(var i=0;i<3;i++){var u=(t*.3+i/3)%1;sm[i].position.set(Math.sin(i*2+t*.5)*.1,1.7+u*.8,0);sm[i].scale.setScalar(.6+u*1.5);sm[i].material.opacity=(1-u)*.3;}});
  feat('cowl','attic_roof');
})();
}catch(e){console.warn('r22_attic',e);}
});
