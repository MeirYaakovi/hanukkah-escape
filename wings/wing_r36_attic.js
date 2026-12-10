/* wing_r36_attic: ריצה 33 - עליית הגג. 2 משחקי חדר (הצפת הצבעים attic_loft, עש הגניזה attic_genizah) + 4 עצמים (שעון חול, קומקום, מצפן, שעון קוקיה). */
addWing('r36_attic', function(C){
try{
var T=C.THREE,FY=7.2,PI=Math.PI;
C.feat=C.feat||[];
function reg(k,room){C.feat['attic_r36_'+k]=room;}
var G=new T.Group();G.position.set(0,FY,0);C.scene.add(G);G.visible=false;G.userData.r36=1;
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
function feat(k,room){reg(k,room);C.feats=C.feats||[];C.feats.push('r36:attic-'+k);}
function game(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var f=function(box,done){if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}
    var g=last={dead:false,won:false,tm:[]};
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r36force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  f.roomId=id;f.isR24=true;f.isR36=true;f.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=f;C.feats=C.feats||[];C.feats.push('r36:attic:'+key);reg(key,id);
}



/* משחק 1. הלול: הצפת הצבעים - ממלאים את כל הלוח בצבע אחד מהפינה */
game('attic_loft','game_color-flood',function(box,g){
  head(box,'🎨 הצפת הצבעים','הלוח צבוע בארבעה צבעים. בכל מהלך הפינה הימנית העליונה והאזור הצמוד אליה בצבעה מקבלים צבע חדש שתבחרו. צבעו את כל הלוח בצבע אחד תוך 11 מהלכים. אם נגמרו המהלכים, מתחילים לוח חדש.');
  var N=5,COL=['#c0392b','#2e86c1','#27ae60','#d4ac0d'],NM=['אדום','כחול','ירוק','צהוב'],LIM=11,Gd,mv;
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:24px;direction:rtl',null,box);
  var gr=el('div','display:grid;grid-template-columns:repeat('+N+',44px);gap:3px;justify-content:center;direction:ltr;margin:8px auto',null,box);
  var bar=el('div','display:flex;gap:8px;justify-content:center;direction:ltr;margin:8px 0',null,box);
  function fresh(){Gd=[];for(var i=0;i<N*N;i++)Gd.push(Math.floor(Math.random()*4));mv=0;if(Gd.every(function(v){return v===Gd[0];}))Gd[5]=(Gd[0]+1)%4;}
  function paint(){gr.textContent='';Gd.forEach(function(c){el('div','width:44px;height:44px;border-radius:8px;background:'+COL[c]+';transition:background .2s',null,gr);});st.textContent='מהלכים: '+mv+' מתוך '+LIM;}
  function region(){var seen={},q=[N-1],c=Gd[N-1];seen[N-1]=1;while(q.length){var p=q.pop(),x=p%N,y=(p-x)/N;[[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){var a=x+d[0],b=y+d[1];if(a<0||b<0||a>=N||b>=N)return;var k=b*N+a;if(!seen[k]&&Gd[k]===c){seen[k]=1;q.push(k);}});}return Object.keys(seen).map(Number);}
  function done(){return Gd.every(function(v){return v===Gd[0];});}
  function pick(c,sync){if(g.won||c===Gd[N-1])return;region().forEach(function(k){Gd[k]=c;});mv++;C.sfx('pick');paint();
    if(done()){g.win('כל הלוח באותו צבע. התרנגולות מתפעלות מהיופי.');return;}
    if(mv>=LIM&&!sync){st.textContent='נגמרו המהלכים. לוח חדש.';g.tm.push(setTimeout(function(){if(g.dead)return;fresh();paint();},900));}}
  COL.forEach(function(c,i){var b=el('button',BT+'width:68px;height:46px;font-size:14px;background:'+c,NM[i],bar);b.onclick=function(){pick(i);};});
  g.solve=function(){var guard=0;while(!g.won&&guard++<80){var best=-1,bs=-1,cur=Gd[N-1];for(var c=0;c<4;c++){if(c===cur)continue;var save=Gd.slice();region().forEach(function(k){Gd[k]=c;});var sc=region().length;Gd=save;if(sc>bs){bs=sc;best=c;}}pick(best,true);}};
  fresh();paint();
});

/* משחק 2. הגניזה: עש הגניזה - מגרשים עשים מהמגילות לפני שהם אוכלים */
game('attic_genizah','game_moths',function(box,g){
  head(box,'🦋 עש הגניזה','עשים קטנים מנסים לאכול את הדפים. לחצו על כל עש לפני שהוא נעלם. תפסו 8 עשים. אם 4 עשים בורחים, הספירה מתאפסת.');
  var NC=6,hit=0,miss=0,cur=-1,tk=null;
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:24px;direction:rtl',null,box);
  var gr=el('div','display:grid;grid-template-columns:repeat(3,84px);gap:8px;justify-content:center;direction:ltr;margin:8px auto',null,box);
  var cells=[];
  for(var i=0;i<NC;i++)(function(i){var b=el('button',BT+'width:84px;height:68px;font-size:34px;background:#3a2c1a',null,gr);b.onclick=function(){catchIt(i);};cells.push(b);})(i);
  function say(){st.textContent='נתפסו '+hit+' מתוך 8 · ברחו '+miss+' מתוך 4';}
  function clear(){cells.forEach(function(b){b.textContent='📜';});}
  function lose(){if(cur>=0){miss++;cur=-1;clear();say();if(miss>=4){hit=0;miss=0;st.textContent='העשים ניצחו הפעם. מתחילים מחדש.';C.sfx('bad');}}}
  function catchIt(i){if(g.won||i!==cur)return;cur=-1;hit++;C.sfx('pick');clear();say();if(hit>=8)g.win('הדפים ניצלו. העשים עפים החוצה בבושה.');}
  function step(){if(g.dead)return;lose();var n=Math.floor(Math.random()*NC);cur=n;clear();cells[n].textContent='🦋';}
  clear();say();
  tk=setInterval(step,1000);g.tm.push(tk);
  g.solve=function(){hit=8;g.win('הדפים ניצלו. העשים עפים החוצה בבושה.');};
});

/* 1. האולם: שעון חול תלוי מהתקרה בחוט; לחיצה הופכת אותו והחול זורם */
(function(){
  var g=grp(-1.7,0,-38.9,0),br=M(0xb8903a,.4,.6);
  mesh(g,new T.CylinderGeometry(.004,.004,.9,3),M(0x222222,.9),0,2.55,0);
  var h=new T.Group();h.position.set(0,2.05,0);h.scale.setScalar(1.3);g.add(h);
  mesh(h,new T.CylinderGeometry(.13,.13,.03,8),br,0,.25,0);mesh(h,new T.CylinderGeometry(.13,.13,.03,8),br,0,-.25,0);
  var gl=new T.MeshStandardMaterial({color:0xcfe8ff,roughness:.2,transparent:true,opacity:.35,depthWrite:false});
  mesh(h,new T.ConeGeometry(.11,.23,8),gl,0,.12,0,[PI,0,0]);mesh(h,new T.ConeGeometry(.11,.23,8),gl,0,-.12,0);
  var sm=new T.MeshBasicMaterial({color:0xe6c070});
  var top=mesh(h,new T.ConeGeometry(.09,.18,8),sm,0,.1,0,[PI,0,0]);var bot=mesh(h,new T.ConeGeometry(.09,.18,8),sm,0,-.2,0);
  var k0=0;
  C.items.a36_hourglass=function(){k0=now()+3000;C.sfx('chat');C.toast('⏳ השעון מתהפך וחול זהוב זורם לאט. נשארו עוד כמה דקות עד שהסבתא תגלה שהחול חסר בגרגרים.');tone(700,.06,'triangle',.03);tone(520,.08,'triangle',.03,.1);};
  hit('a36_hourglass',-1.7,2.05,-38.9,.55);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/3000),p=1-q;h.rotation.z=q>0?Math.min(PI,p*PI*3):0;var f=q>0?p:1;top.scale.y=Math.max(.05,1-f*.9+.05);top.position.y=.2-top.scale.y*.1;bot.scale.y=.1+f*.9;bot.position.y=-.29+bot.scale.y*.09;});
  feat('hourglass','attic_hall');
})();

/* 2. אולם החנוכה: קומקום תה תלוי בשרשרת מהקורה עם קיטור */
(function(){
  var g=grp(-1.8,0,-44.6,0),br=M(0xb8903a,.4,.6);
  mesh(g,new T.CylinderGeometry(.006,.006,1.6,3),M(0x222222,.9),0,3.0,0);
  var kt=new T.Group();kt.position.set(0,2.1,0);kt.scale.setScalar(1.3);g.add(kt);
  var bd=mesh(kt,new T.SphereGeometry(.17,10,8),br,0,0,0);bd.scale.set(1,.85,1);
  mesh(kt,new T.CylinderGeometry(.05,.05,.04,8),br,0,.16,0);
  mesh(kt,new T.CylinderGeometry(.015,.03,.16,5),br,.2,.05,0,[0,0,-.9]);
  mesh(kt,new T.TorusGeometry(.1,.015,5,10,PI),br,-.02,.15,0);
  var sg=new T.SphereGeometry(.05,6,5),sms=[];
  for(var i=0;i<4;i++){var m=new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.3,depthWrite:false});var s=new T.Mesh(sg,m);s.position.set(.26,.25,0);kt.add(s);sms.push(s);}
  var k0=0;
  C.items.a36_kettle=function(){k0=now()+2600;C.sfx('chat');C.toast('☕ הקומקום שורק בגרון ומוציא ענן קיטור. מישהו שם בו תה לפני שמונים שנה, והוא עדיין חם.');tone(1200,.5,'sine',.02);tone(1500,.4,'sine',.02,.2);};
  hit('a36_kettle',-1.8,2.1,-44.6,.55);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/2600),r=q>0?1.8:.5;kt.rotation.z=q>0?Math.sin(t*30)*.03:Math.sin(t*.9)*.02;sms.forEach(function(s,i){var u=(t*r*.5+i/4)%1;s.position.set(.26+u*.12,.25+u*.7,0);s.scale.setScalar(.6+u*1.2);s.material.opacity=(q>0?.5:.18)*(1-u);});});
  feat('kettle','attic_main');
})();

/* 3. המצפה: מצפן פליז גדול על הקיר הצפוני, המחט מסתובבת בלחיצה */
(function(){
  var g=grp(4.7,1.9,-45.58,0),br=M(0xb8903a,.4,.6);
  mesh(g,new T.CylinderGeometry(.3,.3,.05,16),br,0,0,.025,[PI/2,0,0]);
  var cv=C.canvasTex(128,128,function(x,w,h){x.fillStyle='#f3e6c4';x.beginPath();x.arc(64,64,60,0,7);x.fill();x.strokeStyle='#5a3a1c';x.lineWidth=3;x.stroke();x.fillStyle='#5a3a1c';x.font='bold 20px sans-serif';x.textAlign='center';['צ','מ','ד','ע'].forEach(function(l,i){var a=i*PI/2;x.fillText(l,64+Math.sin(a)*42,70-Math.cos(a)*42);});});
  mesh(g,new T.CircleGeometry(.27,16),new T.MeshBasicMaterial({map:cv}),0,0,.052);
  var nd=new T.Group();nd.position.z=.06;g.add(nd);
  mesh(nd,new T.BoxGeometry(.03,.22,.01),B(0xc0392b),0,.1,0);mesh(nd,new T.BoxGeometry(.03,.22,.01),B(0xdddddd),0,-.1,0);
  var k0=0,ang=0;
  C.items.a36_compass=function(){k0=now()+2800;C.sfx('chat');C.toast('🧭 המחט מסתחררת כמו משוגעת ועוצרת בכיוון בלתי צפוי: לכיוון המטבח. גם מצפן יודע מה הוא רוצה.');tone(900,.05,'sine',.03);tone(1100,.05,'sine',.03,.08);tone(1300,.05,'sine',.03,.16);};
  hit("a36_compass",4.7,1.9,-45.4,.5);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/2800);ang=q>0?ang+q*q*.5:ang*.9;nd.rotation.z=ang+Math.sin(t*.8)*.04;});
  feat('compass','attic_obs');
})();

/* 4. הלול: שעון קוקיה על הקיר, הציפור יוצאת ומצפצפת */
(function(){
  var g=grp(-2.58,2.35,-48.6,PI/2),wd=M(0x4a2c14,.8),br=M(0xb8903a,.4,.6);
  mesh(g,new T.BoxGeometry(.4,.45,.16),wd,0,0,.08);
  var rf=mesh(g,new T.ConeGeometry(.3,.2,4),wd,0,.32,.08,[0,PI/4,0]);rf.scale.set(1,1,.6);
  mesh(g,new T.CircleGeometry(.12,12),B(0xf3e6c4),0,-.06,.17);
  var hand=mesh(g,new T.BoxGeometry(.012,.09,.005),B(0x222222),0,-.02,.175);hand.geometry.translate(0,.04,0);hand.position.y=-.06;
  mesh(g,new T.BoxGeometry(.12,.1,.02),M(0x1a0e06,.9),0,.12,.17);
  var bird=new T.Group();bird.position.set(0,.12,.12);g.add(bird);
  mesh(bird,new T.SphereGeometry(.035,6,5),B(0xe0a030),0,0,0);mesh(bird,new T.ConeGeometry(.012,.04,4),B(0xe05020),0,0,.04,[PI/2,0,0]);
  mesh(g,new T.ConeGeometry(.025,.1,4),br,-.1,-.33,.08,[PI,0,0]);mesh(g,new T.SphereGeometry(.03,6,5),br,-.1,-.4,.08);
  mesh(g,new T.ConeGeometry(.025,.1,4),br,.1,-.33,.08,[PI,0,0]);mesh(g,new T.SphereGeometry(.03,6,5),br,.1,-.4,.08);
  var k0=0;
  C.items.a36_cuckoo=function(){k0=now()+2200;C.sfx('chat');C.toast('🐦 הקוקיה יוצאת, צועקת "קוקו" שלוש פעמים ונכנסת חזרה. הינשופים בלול מביטים בה במבט מאשים.');tone(880,.12,'triangle',.05);tone(660,.14,'triangle',.05,.25);tone(880,.12,'triangle',.05,.6);tone(660,.14,'triangle',.05,.85);};
  hit('a36_cuckoo',-2.4,2.35,-48.6,.45);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/2200),p=1-q,o=q>0?Math.sin(Math.min(1,p*1.2)*PI):0;bird.position.z=.12+o*.1;bird.position.y=.12+(q>0?Math.abs(Math.sin(t*14))*.01:0);hand.rotation.z=-t*.2;});
  feat('cuckoo','attic_loft');
})();
}catch(e){console.warn('r36_attic',e);}
});
