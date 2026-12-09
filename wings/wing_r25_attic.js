/* wing_r25_attic: ריצה 24 - עליית הגג. 2 משחקי חדר (סודוקו המדרגות, הצפת הגניזה) + 5 עצמים. */
addWing('r25_attic', function(C){
try{
var T=C.THREE,FY=7.2;
C.feat=C.feat||[];
function reg(k,room){C.feat['attic_r25_'+k]=room;}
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


function feat(k,room){reg(k,room);C.feats=C.feats||[];C.feats.push('r25:attic-'+k);}
function game(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var f=function(box,done){if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}
    var g=last={dead:false,won:false,tm:[]};
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r25force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  f.roomId=id;f.isR24=true;f.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=f;C.feats=C.feats||[];C.feats.push('r25:attic:'+key);reg(key,id);
}

/* משחק 1. חדר המדרגות: סודוקו 4x4 באותיות */
game('attic_stairs','game_stairs-sudoku',function(box,g){
  head(box,'🔤 סודוקו הקרשים','בכל שורה, בכל עמודה ובכל ריבוע קטן של 2 על 2 צריכות להופיע ארבע האותיות בדיוק פעם אחת. לחצו על משבצת ריקה כדי להחליף אות.');
  var L=['','מ','כ','ב','י'],SOL,CUR,FIX;
  var st=el('div','text-align:center;font-size:14px;color:#bfe3ff;min-height:20px',null,box);
  var gr=el('div','display:grid;grid-template-columns:repeat(4,62px);gap:3px;justify-content:center;direction:ltr;margin:8px auto',null,box);
  function sh(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
  function make(){var s=sh([1,2,3,4]),rows=[],r,c;
    var base=[[0,1,2,3],[2,3,0,1],[1,0,3,2],[3,2,1,0]];
    var rp=[sh([0,1]),sh([2,3])],ro=sh([0,1]);var order=[];ro.forEach(function(b){order=order.concat(rp[b]);});
    SOL=order.map(function(ri){return base[ri].map(function(v){return s[v];});});
    CUR=SOL.map(function(r){return r.slice();});FIX=[];
    var cells=sh([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15]);
    for(var k=0;k<16;k++){var q=cells[k];r=q>>2;c=q&3;FIX[q]=k>=8;if(k<8)CUR[r][c]=0;}}
  function ok(){var i,j,m;for(i=0;i<4;i++){var a={},b={},d={};for(j=0;j<4;j++){a[CUR[i][j]]=1;b[CUR[j][i]]=1;d[CUR[(i>>1)*2+(j>>1)][(i&1)*2+(j&1)]]=1;}
    for(m=1;m<=4;m++)if(!a[m]||!b[m]||!d[m])return false;}return true;}
  function paint(){gr.textContent='';
    for(var r=0;r<4;r++)for(var c=0;c<4;c++){(function(r,c){var q=r*4+c,fx=FIX[q];
      var b=el('button',BT+'height:58px;font-size:26px;font-weight:bold;background:'+(fx?'#4a3a22':'#1c2a3a')+';margin:'+(r===1?'0 0 5px 0':'0')+';'+(c===1?'margin-right:5px;':''),L[CUR[r][c]],gr);
      b.onclick=function(){if(g.won||fx){C.sfx('bad');return;}CUR[r][c]=(CUR[r][c]+1)%5;C.sfx('pick');paint();if(ok())g.tm.push(setTimeout(function(){g.win('כל האותיות במקומן, הקרשים שותקים ואפשר לעלות בשקט.');},300));};})(r,c);}
    st.textContent='אותיות חומות קבועות';}
  make();paint();
  g.solve=function(){CUR=SOL.map(function(r){return r.slice();});paint();if(ok())g.win('כל האותיות במקומן, הקרשים שותקים ואפשר לעלות בשקט.');};
});

/* משחק 2. הגניזה: הצפת צבע ב-5x5 */
game('attic_genizah','game_genizah-flood',function(box,g){
  head(box,'🎨 דיו שמתפשט','הכתם מתחיל בפינה השמאלית העליונה. בחרו צבע דיו והכתם יצבע את כל המשבצות הצמודות לו באותו צבע. צבעו את כל הלוח בצבע אחד לפני שנגמרים המהלכים.');
  var COL=['#c0392b','#2e86c1','#27ae60','#d4ac0d'],N=5,Bd,mv,LIM,stat=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:22px;direction:rtl',null,box);
  var gr=el('div','display:grid;grid-template-columns:repeat(5,44px);gap:2px;justify-content:center;direction:ltr;margin:8px auto',null,box);
  var bar=el('div','display:flex;gap:10px;justify-content:center;margin:8px 0',null,box);
  function fill(B,c){var o=B[0],q=[0],seen={0:1};if(o===c)return;while(q.length){var p=q.pop(),x=p%N,y=(p/N)|0;B[p]=c;[[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){var nx=x+d[0],ny=y+d[1];if(nx<0||ny<0||nx>=N||ny>=N)return;var n=ny*N+nx;if(!seen[n]&&B[n]===o){seen[n]=1;q.push(n);}});}}
  function csz(B){var q=[0],seen={0:1},n=0;while(q.length){var p=q.pop(),x=p%N,y=(p/N)|0;n++;[[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){var nx=x+d[0],ny=y+d[1];if(nx<0||ny<0||nx>=N||ny>=N)return;var m=ny*N+nx;if(!seen[m]&&B[m]===B[0]){seen[m]=1;q.push(m);}});}return n;}
  function done(B){return B.every(function(v){return v===B[0];});}
  function gen(){var B,n=0,t;do{B=[];for(var i=0;i<N*N;i++)B.push(Math.floor(Math.random()*4));}while(done(B));
    t=B.slice();while(!done(t)&&n<60){var best=0,bs=-1;for(var c=0;c<4;c++){if(c===t[0])continue;var u=t.slice();fill(u,c);var s=csz(u);if(s>bs){bs=s;best=c;}}fill(t,best);n++;}
    Bd=B;mv=0;LIM=n+3;}
  function paint(){gr.textContent='';Bd.forEach(function(v){el('div','height:44px;border-radius:6px;background:'+COL[v],null,gr);});stat.textContent='מהלכים: '+mv+' מתוך '+LIM;}
  function pick(c){if(g.won)return;if(c===Bd[0]){C.sfx('bad');return;}fill(Bd,c);mv++;C.sfx('pick');
    if(done(Bd)){paint();if(g.solving)g.win('כל הדף נצבע דיו אחד, והסופר מהנהן בשקט.');else g.tm.push(setTimeout(function(){g.win('כל הדף נצבע דיו אחד, והסופר מהנהן בשקט.');},300));return;}
    if(mv>=LIM){stat.textContent='נגמרו המהלכים, הדף נמחק ומתחילים מחדש.';g.tm.push(setTimeout(function(){gen();paint();},900));return;}
    paint();}
  COL.forEach(function(c,i){var b=el('button',BT+'width:52px;height:46px;background:'+c,null,bar);b.onclick=function(){pick(i);};});
  gen();paint();
  g.solve=function(){var guard=0;g.solving=true;while(!g.won&&guard++<80){var B0=Bd[0],best=0,bs=-1;for(var c=0;c<4;c++){if(c===Bd[0])continue;var u=Bd.slice();fill(u,c);var s=csz(u);if(s>bs){bs=s;best=c;}}var before=Bd;pick(best);if(Bd!==before&&mv===0)guard+=0;}};
});

/* 1. מדרגות: צנצנת ברק על שולחן קטן, קשת חשמל מקפצת */
(function(){
  var g=grp(-10.7,0,-34.65,0);
  mesh(g,new T.CylinderGeometry(.28,.3,.6,8),M(0x4a2c14,.8),0,.3,0);
  mesh(g,new T.CylinderGeometry(.14,.14,.4,10),new T.MeshStandardMaterial({color:0xbfe0ff,transparent:true,opacity:.35,roughness:.1}),0,.8,0);
  mesh(g,new T.CylinderGeometry(.15,.15,.04,10),M(0x8a6a3a,.4),0,1.02,0);
  mesh(g,new T.SphereGeometry(.04,6,5),B(0xaaccff),0,.8,0);
  var arc=mesh(g,new T.BoxGeometry(.015,.3,.015),B(0xcfe4ff),.07,.8,0);arc.visible=false;
  var k0=0;
  C.items.a25_zapjar=function(){k0=now()+1800;C.sfx('chat');C.toast('⚡ צנצנת הברק פוצחת בקשת כחולה. הקרשים חורקים בהפתעה, ומישהו צועק "זה לא אני!"');tone(900,.06,'square',.03);tone(1400,.05,'square',.03,.08);tone(500,.15,'sawtooth',.03,.16);};
  hit('a25_zapjar',-10.7,.9,-34.65,.5);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/1800);arc.visible=q>0&&Math.sin(t*60)>-.3;if(arc.visible){arc.rotation.z=Math.sin(t*47)*.9;arc.scale.y=.6+Math.abs(Math.sin(t*33));}});
  feat('zapjar','attic_stairs');
})();

/* 2. מחסן: כובע קוסם שממנו קופץ ארנב */
(function(){
  var g=grp(-10.0,0,-39.3,.4);
  mesh(g,new T.CylinderGeometry(.3,.32,.7,8),M(0x5a3a1c,.8),0,.35,0);
  var bk=M(0x18181c,.6);
  mesh(g,new T.CylinderGeometry(.3,.3,.03,12),bk,0,.72,0);
  mesh(g,new T.CylinderGeometry(.17,.19,.3,12),bk,0,.88,0);
  mesh(g,new T.CylinderGeometry(.19,.19,.05,12),M(0x8a2030,.7),0,.77,0);
  var rb=new T.Group();rb.position.set(0,.9,0);rb.visible=false;g.add(rb);
  var wm=M(0xf2f2f2,.9);
  mesh(rb,new T.SphereGeometry(.09,8,6),wm,0,.1,0);
  mesh(rb,new T.SphereGeometry(.06,8,6),wm,0,.22,0);
  mesh(rb,new T.CylinderGeometry(.02,.02,.16,5),wm,-.03,.36,0);
  mesh(rb,new T.CylinderGeometry(.02,.02,.16,5),wm,.03,.36,0);
  var k0=0;
  C.items.a25_hat=function(){k0=now()+2200;C.sfx('chat');C.toast('🎩 מתוך כובע הקוסם קופץ ארנב לבן, מביט סביב בבוז, ושוב נעלם. הקהל מוחא כפיים לאבק.');tone(520,.08,'triangle',.05);tone(780,.1,'triangle',.05,.1);tone(1040,.14,'triangle',.05,.2);};
  hit('a25_hat',-10.0,.9,-39.3,.5);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/2200);rb.visible=q>0&&q<.85;rb.position.y=.9+Math.sin(Math.min(1,(1-q)*3)*Math.PI)*.35;});
  feat('hat','attic_store');
})();

/* 3. לול: עש מרפרף סביב פנס על מוט */
(function(){
  var g=grp(-3.4,0,-49.6,0);
  mesh(g,new T.CylinderGeometry(.025,.035,1.4,5),M(0x3a3a3e,.5),0,.7,0);
  mesh(g,new T.CylinderGeometry(.16,.16,.02,8),M(0x3a3a3e,.5),0,.01,0);
  mesh(g,new T.BoxGeometry(.18,.22,.18),new T.MeshBasicMaterial({color:0xffd070}),0,1.5,0);
  mesh(g,new T.ConeGeometry(.16,.1,4),M(0x2a2a2e,.5),0,1.66,0,[0,Math.PI/4,0]);
  var m=new T.Group();g.add(m);var wmat=new T.MeshBasicMaterial({color:0xcfc4a8,side:T.DoubleSide});
  var w1=mesh(m,new T.PlaneGeometry(.07,.05),wmat,-.035,0,0),w2=mesh(m,new T.PlaneGeometry(.07,.05),wmat,.035,0,0);
  var k0=0;
  C.items.a25_moth=function(){k0=now()+2200;C.sfx('chat');C.toast('🦋 העש נבהל מהלחיצה ומסתחרר סביב הפנס. הוא כנראה בטוח שזו הלהבה שלו וכולם פולשים.');tone(1500,.05,'sine',.03);tone(1800,.05,'sine',.03,.09);tone(1500,.05,'sine',.03,.18);};
  hit('a25_moth',-3.4,1.3,-49.6,.5);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/2200),R=.28+q*.25,sp=1.6+q*4;m.position.set(Math.cos(t*sp)*R,1.5+Math.sin(t*sp*1.7)*.12,Math.sin(t*sp)*R);m.rotation.y=-t*sp;w1.rotation.z=Math.sin(t*40)*.7;w2.rotation.z=-Math.sin(t*40)*.7;});
  feat('moth','attic_loft');
})();

/* 4. מחבוא: סמובר נחושת עם אדים וקול שריקה */
(function(){
  var g=grp(-6.6,0,-49.6,0),cu=new T.MeshStandardMaterial({color:0xb8703a,roughness:.3,metalness:.6});
  mesh(g,new T.CylinderGeometry(.3,.3,.6,8),M(0x4a2c14,.8),0,.3,0);
  mesh(g,new T.CylinderGeometry(.2,.17,.5,10),cu,0,.88,0);
  mesh(g,new T.SphereGeometry(.2,10,6,0,Math.PI*2,0,Math.PI/2),cu,0,1.13,0);
  mesh(g,new T.CylinderGeometry(.03,.03,.14,6),cu,0,1.4,0);
  mesh(g,new T.TorusGeometry(.07,.015,5,8,Math.PI),cu,.26,.95,0,[0,0,-Math.PI/2]);
  var sm=[];for(var i=0;i<3;i++)sm.push(mesh(g,new T.SphereGeometry(.05,5,4),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.4,depthWrite:false}),0,1.5,0));
  var k0=0;
  C.items.a25_samovar=function(){k0=now()+2600;C.sfx('chat');C.toast('🫖 הסמובר שורק ופולט ענן אדים. מישהו מוזג לכם כוס תה חם עם נענע, בלי לשאול.');tone(880,.9,'sine',.04);tone(990,.7,'sine',.03,.5);};
  hit('a25_samovar',-6.6,1.0,-49.6,.55);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/2600),s=.25+q*1.2;for(var i=0;i<3;i++){var u=(t*s+i/3)%1;sm[i].position.set(Math.sin(i*2+t)*.04,1.5+u*(.4+q*.5),0);sm[i].scale.setScalar(.5+u*(1.2+q*1.5));sm[i].material.opacity=(1-u)*(.25+q*.35);}});
  feat('samovar','attic_secret');
})();

/* 5. אולם ראשי: גלגל מזל קטן על מעמד; לחיצה מסובבת */
(function(){
  var g=grp(2.4,0,-44.4,-.5);
  mesh(g,new T.CylinderGeometry(.03,.05,1.0,6),M(0x4a2c14,.8),0,.5,0);
  mesh(g,new T.CylinderGeometry(.22,.26,.06,8),M(0x4a2c14,.8),0,.03,0);
  var w=new T.Group();w.position.set(0,1.15,.04);g.add(w);
  var cl=[0xc0392b,0x2e86c1,0x27ae60,0xd4ac0d,0x8e44ad,0xe67e22];
  for(var i=0;i<6;i++){var a=i*Math.PI/3;mesh(w,new T.CircleGeometry(.3,3,a,Math.PI/3),B(cl[i]),0,0,0);}
  mesh(w,new T.TorusGeometry(.3,.02,4,18),M(0xc8a040,.4),0,0,0);
  mesh(g,new T.ConeGeometry(.04,.1,4),B(0xffffff),0,1.5,.05,[Math.PI,0,0]);
  var k0=0,ang=0;
  C.items.a25_wheel=function(){k0=now()+3000;C.sfx('chat');C.toast('🎡 גלגל המזל מסתובב ומתעכב על "סופגנייה נוספת". זה בכלל לא היה אקראי.');for(var i=0;i<8;i++)tone(900-i*50,.04,'square',.03,i*.12);};
  hit('a25_wheel',2.4,1.15,-44.4,.5);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/3000);ang+=q*q*.35;w.rotation.z=ang;});
  feat('wheel','attic_main');
})();
}catch(e){console.warn('r25_attic',e);}
});
