/* wing_r27_attic: ריצה 15 - עליית הגג. 2 משחקי חדר (לול היונים, המחבוא) + 5 עצמים. */
addWing('r27_attic', function(C){
try{
var T=C.THREE,FY=7.2;
C.feat=C.feat||[];
function reg(k,room){C.feat['attic_r27_'+k]=room;}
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


function feat(k,room){reg(k,room);C.feats=C.feats||[];C.feats.push('r27:attic-'+k);}
function game(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var f=function(box,done){if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}
    var g=last={dead:false,won:false,tm:[]};
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r27force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  f.roomId=id;f.isR23=true;f.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=f;C.feats=C.feats||[];C.feats.push('r27:attic:'+key);reg(key,id);
}

/* משחק 1. אולם הכניסה: "פעמוני הכניסה" - משחק זיכרון, חוזרים על רצף צלילים */
game('attic_hall','hall-simon',function(box,g){
  head(box,'🔔 פעמוני הכניסה','ארבעה פעמונים מצלצלים ברצף. הקשיבו וצפו, ואז חזרו על אותו הרצף בדיוק. חמישה צלצולים ברצף מנצחים.');
  var C4=[['אדום','#a33','392'],['זהב','#b90','523'],['כחול','#36a','659'],['ירוק','#3a5','784']],seq=[],pos=0,busy=true,stat=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:22px;direction:rtl',null,box);
  var wrap=el('div','display:grid;grid-template-columns:1fr 1fr;gap:10px;max-width:280px;margin:8px auto;direction:rtl',null,box),P=[];
  for(var i=0;i<4;i++)(function(k){var b=el('button',BT+'height:74px;font-size:17px;background:'+C4[k][1]+';opacity:.6',C4[k][0],wrap);b.onclick=function(){press(k);};P.push(b);})(i);
  function lit(k,d){P[k].style.opacity='1';tone(+C4[k][2],.3,'sine',.07);g.tm.push(setTimeout(function(){P[k].style.opacity='.6';},d||320));}
  function round(){seq=[];for(var i=0;i<5;i++)seq.push(Math.floor(Math.random()*4));pos=0;show();}
  function show(){busy=true;pos=0;stat.textContent='מקשיבים...';seq.forEach(function(k,i){g.tm.push(setTimeout(function(){if(!g.dead)lit(k);},500+i*650));});g.tm.push(setTimeout(function(){busy=false;stat.textContent='עכשיו אתם!';},500+seq.length*650));}
  function press(k){if(g.won||busy)return;lit(k,200);
    if(k!==seq[pos]){C.sfx('bad');stat.textContent='טעות, מקשיבים שוב...';g.tm.push(setTimeout(show,700));busy=true;return;}
    pos++;if(pos>=seq.length){busy=true;C.sfx('pick');g.tm.push(setTimeout(function(){g.win('הפעמונים נענים כולם יחד, והדלת הישנה נפתחת בחריקה.');},400));}}
  round();
  g.solve=function(){busy=false;pos=0;seq.forEach(function(k){press(k);});};
});

/* משחק 2. הגניזה: "דפים מתהפכים" - רשת 3x3 של דפים, לחיצה הופכת דף ושכניו, צריך להפוך את כולם לפנים */
game('attic_genizah','genizah-flip',function(box,g){
  head(box,'📜 דפים מתהפכים','תשעה דפי קלף מונחים ברשת. לחיצה על דף הופכת אותו ואת הדפים שמימינו, משמאלו, מעליו ומתחתיו. הפכו את כולם לצד המואר.');
  var S,mv=0,stat=el('div','text-align:center;font-size:14px;color:#bfe3ff;min-height:20px;direction:rtl',null,box);
  var wrap=el('div','display:grid;grid-template-columns:repeat(3,76px);gap:8px;justify-content:center;direction:ltr;margin:8px auto',null,box),Bs=[];
  function flip(i){var r=Math.floor(i/3),c=i%3;[[0,0],[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){var rr=r+d[0],cc=c+d[1];if(rr>=0&&rr<3&&cc>=0&&cc<3)S[rr*3+cc]^=1;});}
  for(var i=0;i<9;i++)(function(k){var b=el('button',BT+'height:76px;font-size:26px',null,wrap);b.onclick=function(){if(g.won)return;flip(k);mv++;C.sfx('pick');paint();chk();};Bs.push(b);})(i);
  function paint(){for(var i=0;i<9;i++){Bs[i].style.background=S[i]?'#e8d9a0':'#2a1f14';Bs[i].textContent=S[i]?'📜':'';}stat.textContent='מהלכים: '+mv;}
  function chk(){if(S.every(function(x){return x;}))g.tm.push(setTimeout(function(){g.win('כל הדפים הפכו לצד המואר, וכתב קדום מתגלה על הקלף.');},300));}
  function reset(){S=[1,1,1,1,1,1,1,1,1];mv=0;var n=0;while(n<4||S.every(function(x){return x;})){flip(Math.floor(Math.random()*9));n++;}}
  reset();paint();
  g.solve=function(){var cur=S.slice();for(var m=0;m<512;m++){S=cur.slice();for(var i=0;i<9;i++)if(m>>i&1)flip(i);if(S.every(function(x){return x;})){paint();chk();return;}}S=cur;};
});

/* 1. אולם הכניסה: שעון סבא עם מטוטלת; לחיצה מצלצלת */
(function(){
  var g=grp(2.1,0,-39.2,-.5),wd=M(0x5a3418,.7);
  mesh(g,new T.BoxGeometry(.5,1.9,.3),wd,0,.95,0);
  mesh(g,new T.BoxGeometry(.6,.1,.38),wd,0,1.95,0);
  mesh(g,new T.CircleGeometry(.16,14),B(0xf2ecd0),0,1.62,.155);
  var hd=mesh(g,new T.BoxGeometry(.015,.11,.01),B(0x222222),0,1.65,.16);
  var pw=new T.Group();pw.position.set(0,1.3,.16);g.add(pw);
  mesh(pw,new T.BoxGeometry(.01,.5,.01),M(0xc8a040,.3),0,-.25,0);
  mesh(pw,new T.CylinderGeometry(.07,.07,.02,10),M(0xc8a040,.3),0,-.5,0,[Math.PI/2,0,0]);
  var k0=0;
  C.items.a27_clock=function(){k0=now()+2400;C.sfx('chat');C.toast('🕰️ שעון הסבא מצלצל שתים עשרה פעמים. הוא מתעקש שעכשיו חצות, תמיד.');tone(392,.6,'sine',.06);tone(330,.6,'sine',.06,.7);tone(392,.6,'sine',.05,1.4);};
  hit('a27_clock',2.1,1.0,-39.2,.6);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/2400);pw.rotation.z=Math.sin(t*3)*(.25+q*.2);hd.rotation.z=t*.2;});
  feat('clock','attic_hall');
})();

/* 2. המחסן: סוס נדנדה; לחיצה מנדנדת */
(function(){
  var g=grp(-7.6,0,-41.6,.6),wd=M(0x8a5a2a,.8);
  var bd=new T.Group();bd.position.y=.12;g.add(bd);
  mesh(bd,new T.TorusGeometry(.5,.025,5,14,Math.PI),wd,0,.5,.12,[0,0,Math.PI]).scale.set(1,.45,1);
  mesh(bd,new T.TorusGeometry(.5,.025,5,14,Math.PI),wd,0,.5,-.12,[0,0,Math.PI]).scale.set(1,.45,1);
  mesh(bd,new T.BoxGeometry(.6,.18,.2),M(0xa87a4a,.8),0,.55,0);
  mesh(bd,new T.BoxGeometry(.12,.35,.14),M(0xa87a4a,.8),.3,.78,0,[0,0,-.4]);
  mesh(bd,new T.BoxGeometry(.2,.1,.1),M(0xa87a4a,.8),.42,.93,0);
  mesh(bd,new T.SphereGeometry(.015,4,3),B(0x111111),.48,.97,.055);
  mesh(bd,new T.BoxGeometry(.05,.2,.02),M(0x333333,.9),.3,.88,0,[0,0,-.3]);
  mesh(bd,new T.CylinderGeometry(.01,.01,.12,4),wd,-.15,.38,.12);mesh(bd,new T.CylinderGeometry(.01,.01,.12,4),wd,.15,.38,-.12);
  var k0=0;
  C.items.a27_horse=function(){k0=now()+3000;C.sfx('chat');C.toast('🐴 סוס הנדנדה מתנדנד קדימה ואחורה. מישהו ישב עליו פעם, והוא עדיין זוכר.');tone(220,.2,'triangle',.04);tone(196,.2,'triangle',.04,.5);tone(220,.2,'triangle',.04,1);};
  hit('a27_horse',-7.6,.6,-41.6,.6);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/3000);bd.rotation.z=Math.sin(t*4)*q*.3+Math.sin(t*.7)*.01;});
  feat('horse','attic_store');
})();

/* 3. המצפה: מובייל כוכבי לכת תלוי מהתקרה; לחיצה מסובבת מהר */
(function(){
  var g=grp(7.6,3.3,-43.9,0),ms=new T.Group();g.add(ms);
  mesh(g,new T.CylinderGeometry(.008,.008,.6,4),M(0x333333,.5),0,.3,0);
  var cs=[0xe8c040,0xd05040,0x4080d0,0x60b060,0xb070d0],sg=new T.SphereGeometry(.07,8,6);
  mesh(ms,new T.CylinderGeometry(.01,.01,.9,4),M(0x555555,.5),0,0,0,[0,0,Math.PI/2]);
  for(var i=0;i<5;i++){var x=-.4+i*.2,y=-.15-(i%2)*.1;mesh(ms,new T.CylinderGeometry(.004,.004,Math.abs(y),3),M(0x888888,.5),x,y/2,0);mesh(ms,sg,B(cs[i]),x,y,0).scale.setScalar(.7+(i%3)*.3);}
  var k0=0,a=0;
  C.items.a27_mobile=function(){k0=now()+2800;C.sfx('chat');C.toast('🪐 מובייל כוכבי הלכת מסתובב. שבתאי כבר מסתחרר, ונפטון עדיין מחפש את המטבח.');tone(660,.15,'sine',.04);tone(880,.15,'sine',.04,.15);tone(1100,.2,'sine',.04,.3);};
  hit('a27_mobile',7.6,3.2,-43.9,.6);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/2800);a+=.004+q*.12;ms.rotation.y=a;});
  feat('mobile','attic_obs');
})();

/* 4. לול היונים: עכבר קטן רץ סביב גבינה; לחיצה מצייצת */
(function(){
  var g=grp(1.6,0,-49.8,0);
  mesh(g,new T.CylinderGeometry(.1,.1,.08,3,1),M(0xe8c040,.6),0,.04,0);
  var ms=new T.Group();g.add(ms);var gr=M(0x9a9a9a,.8);
  mesh(ms,new T.SphereGeometry(.06,8,6),gr,0,.06,0).scale.set(1.6,1,1);
  mesh(ms,new T.ConeGeometry(.03,.07,5),gr,.1,.06,0,[0,0,-Math.PI/2]);
  var e=new T.SphereGeometry(.025,5,4),pk=M(0xe8a0a0,.8);
  mesh(ms,e,pk,.03,.11,.04);mesh(ms,e,pk,.03,.11,-.04);
  mesh(ms,new T.CylinderGeometry(.004,.004,.14,3),pk,-.13,.04,0,[0,0,Math.PI/2]);
  var k0=0;
  C.items.a27_mouse=function(){k0=now()+1800;C.sfx('chat');C.toast('🐭 צי צי! העכבר מתחבא מאחורי הגבינה ומציץ. היונים עושות כאילו לא ראו.');tone(1800,.06,'square',.02);tone(2200,.06,'square',.02,.1);};
  hit('a27_mouse',1.6,.2,-49.8,.5);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/1800),a=t*(.8+q*3);ms.position.set(Math.cos(a)*.35,0,Math.sin(a)*.35);ms.rotation.y=-a-Math.PI/2;});
  feat('mouse','attic_loft');
})();

/* 5. המחבוא: עכביש יורד על חוט מהתקרה; לחיצה מטפסת בחזרה */
(function(){
  var g=grp(-8.0,3.4,-49.0,0),bk=M(0x1a1a1a,.8);
  var th=mesh(g,new T.CylinderGeometry(.003,.003,1,3),B(0xcccccc),0,-.5,0);
  var sp=new T.Group();g.add(sp);
  mesh(sp,new T.SphereGeometry(.06,7,5),bk,0,0,0);mesh(sp,new T.SphereGeometry(.04,6,4),bk,0,.06,0);
  for(var i=0;i<4;i++){mesh(sp,new T.CylinderGeometry(.004,.004,.14,3),bk,.1,.0-i*.01,-.045+i*.03,[0,0,1.2]);mesh(sp,new T.CylinderGeometry(.004,.004,.14,3),bk,-.1,.0-i*.01,-.045+i*.03,[0,0,-1.2]);}
  var k0=0;
  C.items.a27_spider=function(){k0=now()+2000;C.sfx('chat');C.toast('🕷️ העכביש מטפס מהר על החוט למעלה. הוא טוען שזה בסך הכול פרויקט אריגה לחנוכה.');tone(300,.08,'square',.02);tone(500,.08,'square',.02,.1);};
  hit('a27_spider',-8.0,2.3,-49.0,.5);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/2000),d=(1.2+Math.sin(t*.6)*.5)*(1-q*.85);sp.position.y=-d;th.scale.y=d;th.position.y=-d/2;sp.rotation.y=t;});
  feat('spider','attic_secret');
})();
}catch(e){console.warn('r27_attic',e);}
});
