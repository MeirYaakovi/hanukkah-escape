/* wing_r50_attic: 2 משחקים (קפיצת היונים attic_loft, מספרי המדרגות attic_stairs) + 4 עצמים (רדיו ישן, צפרדע עץ, בובת חוטים, נוצות תלויות). */
addWing('r50_attic', function(C){
try{
var T=C.THREE,FY=7.2,PI=Math.PI;
C.feat=C.feat||[];
function reg(k,room){C.feat['attic_r50_'+k]=room;}
var G=new T.Group();G.position.set(0,FY,0);C.scene.add(G);G.visible=false;G.userData.r50=1;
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
function feat(k,room){reg(k,room);C.feats=C.feats||[];C.feats.push('r50:attic-'+k);}
function game(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var f=function(box,done){if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}
    var g=last={dead:false,won:false,tm:[]};
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r50force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  f.roomId=id;f.isR24=true;f.isR50=true;f.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=f;(C.r50games=C.r50games||{})[id]=f;C.feats=C.feats||[];C.feats.push('r50:attic:'+key);reg(key,id);
}


/* משחק 1. הגניזה: אבן-מגילה-מספריים נגד הינשוף, הינשוף לא אקראי. צריך 3 ניצחונות רצופים */
game('attic_genizah','game_owl-rps',function(box,g){
  head(box,'🦉 אבן, מגילה, מספריים','הינשוף משחק נגדכם. הוא לא זורק באקראי: יש לו דפוס קבוע. גלו אותו ונצחו שלוש פעמים ברצף. תיקו או הפסד מאפסים את הרצף.');
  var NM=['🪨 אבן','📜 מגילה','✂️ מספריים'],last=null,streak=0,rounds=0;
  var st=el('div','text-align:center;font-size:18px;color:#ffe9b0;min-height:28px;direction:rtl',null,box);
  var lg=el('div','text-align:center;font-size:14px;min-height:60px;line-height:1.6;direction:rtl;opacity:.9',null,box);
  var row=el('div','display:flex;gap:6px;justify-content:center;margin:10px auto;direction:rtl',null,box);
  var hist=[];
  function paint(){st.textContent='רצף ניצחונות: '+streak+' מתוך 3';lg.textContent='';hist.slice(-4).forEach(function(h){el('div','',h,lg);});}
  function owlMove(){return last==null?Math.floor(Math.random()*3):(last+1)%3;}
  function play(m){if(g.won)return;var o=owlMove(),r;rounds++;
    if(m===o)r='תיקו';else if(m===(o+1)%3){r='ניצחתם';}else r='הפסדתם';
    hist.push('אתם: '+NM[m]+' | הינשוף: '+NM[o]+' | '+r);last=m;
    if(r==='ניצחתם'){streak++;C.sfx('good');}else{streak=0;C.sfx('bad');}
    paint();if(streak>=3)g.win('שלושה ניצחונות על הינשוף. הוא מסתובב ומעמיד פנים שלא שם לב.');}
  NM.forEach(function(n,i){el('button',BT+'flex:1;max-width:110px;height:60px;font-size:15px;background:#4a3a2a',n,row).onclick=function(){play(i);};});
  g.solve=function(){for(var k=0;k<40&&!g.won;k++)play(last==null?0:(last+2)%3);};
  paint();
});

/* משחק 2. המחסן: דמי חנוכה - לשלם סכום מדויק בכמה שפחות מטבעות */
game('attic_store','game_coin-pay',function(box,g){
  head(box,'🪙 דמי חנוכה','שלמו בדיוק את הסכום בעזרת מספר המטבעות המותר, לא יותר. שלושה סיבובים. אל תמהרו לקחת את המטבע הגדול ביותר.');
  var PZ=[[[1,3,4],6,2],[[1,5,6],10,2],[[1,7,10],14,2],[[1,6,10],12,2],[[1,4,9],12,3]];
  var order=PZ.slice().sort(function(){return Math.random()-.5;}).slice(0,3),rd=0,p,pick=[],tm=null,lock=false;
  var st=el('div','text-align:center;font-size:19px;color:#ffe9b0;min-height:30px;direction:rtl',null,box);
  var sm=el('div','text-align:center;font-size:15px;min-height:24px;direction:rtl',null,box);
  var row=el('div','display:flex;gap:8px;justify-content:center;margin:10px auto;direction:ltr',null,box);
  var bs=[];
  function sum(){return pick.reduce(function(a,b){return a+b;},0);}
  function paint(){sm.textContent='שולם: '+sum()+' ₪ ב-'+pick.length+' מטבעות (מותר '+p[2]+')';}
  function round(){if(tm){clearTimeout(tm);tm=null;}lock=false;p=order[rd];pick=[];st.textContent='סיבוב '+(rd+1)+' מתוך 3. לשלם '+p[1]+' ₪';
    bs.forEach(function(b){b.style.display='none';});p[0].forEach(function(v,i){var b=bs[i];b.style.display='';b.textContent=v+' ₪';});paint();}
  function click(i){if(g.won||lock)return;pick.push(p[0][i]);C.sfx('pick');paint();var s=sum();
    if(s===p[1]){rd++;if(rd>=3){g.win('כל התשלומים בדיוק. החייט רושם בפנקס ומחייך.');return;}C.sfx('good');lock=true;tm=setTimeout(function(){if(!g.dead)round();},600);g.tm.push(tm);}
    else if(s>p[1]||pick.length>=p[2]){C.sfx('bad');sm.textContent='לא יצא. מתחילים את הסכום מחדש';lock=true;tm=setTimeout(function(){if(!g.dead){var k=rd;round();}},700);g.tm.push(tm);}}
  for(var i=0;i<3;i++)(function(i){bs.push(el('button',BT+'width:84px;height:64px;font-size:20px;font-weight:bold;background:#7a5a10',null,row));bs[i].onclick=function(){click(i);};})(i);
  g.solve=function(){for(var n=0;n<3&&!g.won;n++){var d=p[0],T2=p[1],best=[];best[0]=[];for(var a=1;a<=T2;a++){d.forEach(function(v){if(a>=v&&best[a-v]&&(!best[a]||best[a-v].length+1<best[a].length))best[a]=best[a-v].concat([v]);});}
    var plan=best[T2];lock=false;plan.forEach(function(v){click(d.indexOf(v));});if(!g.won&&lock)round();}};
  round();
});

/* 1. הול: קומקום נחושת על כיריים קטנה, אדים עולים, שורק בלחיצה */
(function(){
  var g=grp(-2.2,0,-38.5,Math.PI/2);
  mesh(g,new T.BoxGeometry(.5,.5,.5),M(0x3a3a40,.6,.3),0,.25,0);
  mesh(g,new T.CylinderGeometry(.09,.09,.02,8),M(0xc03020,.6),-.1,.51,.05);
  var kt=new T.Group();kt.position.set(0,.51,0);g.add(kt);
  var cu=M(0xb87333,.4,.7);
  mesh(kt,new T.CylinderGeometry(.11,.15,.2,10),cu,0,.1,0);
  mesh(kt,new T.CylinderGeometry(.09,.11,.04,10),cu,0,.22,0);
  mesh(kt,new T.ConeGeometry(.03,.14,6),cu,.17,.17,0,[0,0,-1.1]);
  mesh(kt,new T.TorusGeometry(.1,.012,4,8,PI),M(0x4a2a10,.8),0,.22,0);
  var sg=new T.SphereGeometry(.05,5,4),sm=new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.35,depthWrite:false}),st=[];
  for(var i=0;i<3;i++){var s=mesh(g,sg,sm,.2,.8,0);st.push(s);}
  var k0=0;
  C.items.a50_kettle=function(){k0=now()+2400;C.sfx('chat');C.toast('🫖 הקומקום שורק בקול חד ועולה ממנו ענן קיטור. נראה שהתה שלו התבשל כבר לפני שנים, וגם זה לא מנע ממנו להתעקש.');tone(880,.5,'sawtooth',.02);tone(1040,.6,'sine',.02,.1);};
  hit('a50_kettle',-2.2,.8,-38.5,.45);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/2400),sp=q>0?1.6:.5;kt.rotation.z=q>0?Math.sin(t*30)*.03:0;
    st.forEach(function(s,i){var p=((t*sp+i*.33)%1);s.position.set(.2+Math.sin(p*6+i)*.04,.65+p*.5,0);var k=(1-p)*(.6+q*.8);s.scale.set(k,k,k);});});
  feat('kettle','attic_hall');
})();

/* 2. החדר הסודי: כדור בדולח צף על כן עם כוכב מסתובב בתוכו */
(function(){
  var g=grp(-9.4,0,-50.4,0);
  mesh(g,new T.CylinderGeometry(.3,.38,.3,8),M(0x4a3020,.8),0,.15,0);
  mesh(g,new T.CylinderGeometry(.14,.2,.1,8),M(0xc9a64a,.4,.7),0,.35,0);
  var ball=mesh(g,new T.SphereGeometry(.22,12,10),new T.MeshStandardMaterial({color:0x8ac0ff,roughness:.1,transparent:true,opacity:.45,emissive:0x203a66}),0,.6,0);
  var star=mesh(g,new T.OctahedronGeometry(.1),B(0xffe27a),0,.6,0);
  var k0=0;
  C.items.a50_crystal=function(){k0=now()+2600;C.sfx('chat');C.toast('🔮 בכדור הבדולח מתהפך כוכב זהוב. הוא מראה לכם... סופגנייה. כנראה שהעתיד טעים.');tone(660,.3,'sine',.03);tone(990,.4,'sine',.03,.2);tone(1320,.5,'sine',.02,.4);};
  hit('a50_crystal',-9.4,.6,-50.4,.45);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/2600);star.rotation.y=t*(1+q*6);star.rotation.x=t*.7;star.position.y=.6+Math.sin(t*1.4)*.03;ball.material.emissive.setHex(q>0?0x4a7acc:0x203a66);});
  feat('crystal','attic_secret');
})();

/* 3. אולם החנוכה הישן: תיבת נגינה עם רקדנית מסתובבת על שולחן קטן */
(function(){
  var g=grp(-2.1,0,-44.6,Math.PI/2);
  mesh(g,new T.BoxGeometry(.5,.04,.5),M(0x6b3e1c,.8),0,.55,0);
  [[-.2,-.2],[.2,-.2],[-.2,.2],[.2,.2]].forEach(function(p){mesh(g,new T.BoxGeometry(.04,.55,.04),M(0x4a2a10,.8),p[0],.27,p[1]);});
  mesh(g,new T.BoxGeometry(.3,.12,.22),M(0x8a3a28,.6),0,.63,0);
  var lid=mesh(g,new T.BoxGeometry(.3,.02,.22),M(0xc9a64a,.4,.5),0,.7,-.11);lid.rotation.x=-1.1;lid.position.set(0,.76,-.2);
  var db=new T.Group();db.position.set(0,.7,0);g.add(db);
  mesh(db,new T.ConeGeometry(.07,.1,8),M(0xf4c0d0,.8),0,.07,0);
  mesh(db,new T.SphereGeometry(.03,6,5),M(0xf0c8a0,.8),0,.15,0);
  mesh(db,new T.BoxGeometry(.14,.01,.02),M(0xf4c0d0,.8),0,.1,0);
  var k0=0;
  C.items.a50_musicbox=function(){k0=now()+3000;C.sfx('chat');C.toast('🎶 תיבת הנגינה פותחת במנגינה ישנה והרקדנית מסתובבת על בהונה. אחרי כמה סיבובים היא נראית קצת סחרחורת.');[523,659,784,659,523,784].forEach(function(f,i){tone(f,.2,'triangle',.03,i*.25);});};
  hit('a50_musicbox',-2.1,.75,-44.6,.4);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/3000);db.rotation.y=q>0?t*6:t*.15;db.position.y=.7+(q>0?Math.abs(Math.sin(t*6))*.02:0);});
  feat('musicbox','attic_main');
})();

/* 4. גג הטירה: שבשבת תרנגול ברזל מסתובבת עם הרוח */
(function(){
  var g=grp(7.0,3,-50.7,0);
  var ir=M(0x2a2a2e,.5,.6);
  mesh(g,new T.CylinderGeometry(.03,.04,1.6,6),ir,0,.8,0);
  mesh(g,new T.BoxGeometry(.7,.02,.02),ir,0,1.1,0);mesh(g,new T.BoxGeometry(.02,.02,.7),ir,0,1.1,0);
  var vn=new T.Group();vn.position.y=1.55;g.add(vn);
  mesh(vn,new T.BoxGeometry(.7,.03,.03),ir,0,0,0);
  mesh(vn,new T.ConeGeometry(.07,.2,4),ir,.42,0,0,[0,0,-PI/2]);
  var tl=mesh(vn,new T.BoxGeometry(.02,.25,.2),ir,-.34,.08,0);
  var bd=mesh(vn,new T.SphereGeometry(.09,6,5),M(0xb08020,.4,.6),.05,.1,0);bd.scale.set(1.4,1,.4);
  var k0=0;
  C.items.a50_vane=function(){k0=now()+2200;C.sfx('chat');C.toast('🐓 השבשבת מסתובבת בטירוף ומחרחרת חלודה. כיוון הרוח: מזרח, כמו תמיד. היא פשוט אוהבת להתרברב.');tone(220,.15,'square',.02);tone(260,.15,'square',.02,.2);};
  hit('a50_vane',7.0,4.5,-50.7,.5);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/2200);vn.rotation.y=Math.sin(t*.4)*1.2+(q>0?t*10*q:0);});
  feat('vane','attic_roof');
})();
}catch(e){console.warn('r50_attic',e);}
});
