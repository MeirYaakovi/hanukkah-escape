/* wing_r110_attic: ריצה 110. 2 משחקים (סדקי המדרגות attic_stairs, קובייה על הלוח attic_secret) + 3 עצמים (מפוח נפחים, גלגל טווייה, זיקית) + תיקון חפיפה. 50/50 מול הקיים, CASTLE.r110force כופה, CASTLE.r110games[id]. */
addWing('r110_attic', function(C){
try{
var T=C.THREE,FY=7.2,PI=Math.PI;
C.feat=C.feat||[];
function reg(k,room){C.feat['attic_r110_'+k]=room;}
var G=new T.Group();G.position.set(0,FY,0);C.scene.add(G);G.visible=false;G.userData.r110=1;G.userData.noCull=true;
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
function feat(k,room){reg(k,room);C.feats=C.feats||[];C.feats.push('r110:attic-'+k);}
function game(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var f=function(box,done){if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}
    var g=last={dead:false,won:false,tm:[]};
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r110force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  f.roomId=id;f.isR24=true;f.isR110=true;f.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=f;(C.r110games=C.r110games||{})[id]=f;C.feats=C.feats||[];C.feats.push('r110:attic:'+key);reg(key,id);
}





/* משחק 1. גרם המדרגות: "סדקי המדרגות" - רשת קרשים; מספר על קרש אומר כמה מהשכנים שלו (כולל אלכסון) סדוקים; מסמנים את הסדוקים בין הקרשים המכוסים */
game('attic_stairs',"game_stair-cracks",function(box,g){
  var N=5,MINES=5,HID=4,cells,mine,num,cov,mark,els=[],i,j;
  function nb(r,c,f){for(var a=-1;a<=1;a++)for(var b=-1;b<=1;b++){if(!a&&!b)continue;var y=r+a,x=c+b;if(y>=0&&y<N&&x>=0&&x<N)f(y,x);}}
  function gen(){mine=[];cov=[];num=[];var all=[];for(i=0;i<N*N;i++){all.push(i);mine.push(0);cov.push(0);num.push(0);}
    all.sort(function(){return Math.random()-.5;});for(i=0;i<MINES;i++){mine[all[i]]=1;cov[all[i]]=1;}
    var rest=all.slice(MINES);for(i=0;i<HID;i++)cov[rest[i]]=1;
    for(i=0;i<N*N;i++){var n=0;nb(Math.floor(i/N),i%N,function(y,x){n+=mine[y*N+x];});num[i]=n;}
    mark=[];for(i=0;i<N*N;i++)mark.push(0);}
  head(box,'🪜 סדקי המדרגות','חלק מהקרשים סדוקים ולא יחזיקו אתכם. מספר על קרש אומר כמה קרשים סדוקים יש סביבו, כולל באלכסון. הקרש עם המספר עצמו שלם. געו בקרשים המכוסים כדי לסמן סדק. סמנו בדיוק '+MINES+' סדקים.');
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:24px;direction:rtl',null,box);
  var grid=el('div','display:grid;grid-template-columns:repeat('+N+',52px);gap:4px;justify-content:center;direction:ltr;margin:8px 0',null,box);
  var rs=el('button',BT+'display:block;margin:6px auto;min-width:110px;height:40px;background:#3a3a6a;font-size:15px','התחל מחדש',box);
  function marks(){var n=0;for(var k=0;k<N*N;k++)n+=mark[k];return n;}
  function ok(){if(marks()!==MINES)return false;for(var k=0;k<N*N;k++)if(!cov[k]){var n=0;nb(Math.floor(k/N),k%N,function(y,x){n+=mark[y*N+x];});if(n!==num[k])return false;}return true;}
  function paint(){for(var k=0;k<N*N;k++){var e=els[k];if(cov[k]){e.textContent=mark[k]?'💥':'';e.style.background=mark[k]?'#7a2a1a':'#4a3a24';}else{e.textContent=num[k];e.style.background='#2a2a38';var n=0;nb(Math.floor(k/N),k%N,function(y,x){n+=mark[y*N+x];});e.style.color=n>num[k]?'#ff8a7a':(n===num[k]?'#9be39b':'#ffe9b0');}}
    st.textContent='סדקים שסומנו: '+marks()+' מתוך '+MINES;}
  function reset(){gen();for(var k=0;k<N*N;k++)mark[k]=0;paint();}
  for(i=0;i<N*N;i++){(function(k){var b=el('button',BT+'width:52px;height:52px;font-size:20px;font-weight:bold',null,grid);b.onclick=function(){if(g.won)return;if(!cov[k]){C.sfx('bad');return;}mark[k]^=1;C.sfx('pick');paint();if(ok()){g.win('כל הסדקים סומנו, והמדרגות בטוחות לעלייה.');}};els.push(b);})(i);}
  rs.onclick=function(){if(g.won)return;reset();};
  g.solve=function(){g.win('המדרגות בטוחות.');};
  reset();
});

/* משחק 2. מחבוא המקבים: "קובייה על הלוח" - מגלגלים קובייה על אריחים, כל גלגול הופך אותה לצד; צריך להגיע לאריח המסומן עם המספר הנדרש למעלה */
game('attic_secret',"game_die-roll",function(box,g){
  var N=4,die,px,py,tx,ty,goal,moves,i;
  function roll(d,dx,dy){var o={t:d.t,n:d.n,e:d.e,s:d.s,w:d.w,b:d.b};
    if(dy<0){o.t=d.s;o.n=d.t;o.b=d.n;o.s=d.b;}else if(dy>0){o.t=d.n;o.s=d.t;o.b=d.s;o.n=d.b;}else if(dx>0){o.t=d.w;o.e=d.t;o.b=d.e;o.w=d.b;}else{o.t=d.e;o.w=d.t;o.b=d.w;o.e=d.b;}return o;}
  function gen(){for(var tries=0;tries<50;tries++){var d={t:1,n:2,e:3,s:5,w:4,b:6},x=0,y=0,k=0,D=[[1,0],[-1,0],[0,1],[0,-1]];
      for(var s=0;s<30&&k<8;s++){var m=D[Math.floor(Math.random()*4)],nx=x+m[0],ny=y+m[1];if(nx<0||ny<0||nx>=N||ny>=N)continue;d=roll(d,m[0],m[1]);x=nx;y=ny;k++;}
      if(x+y>=3&&d.t!==1){tx=x;ty=y;goal=d.t;return;}}
    tx=3;ty=3;goal=4;}
  head(box,'🎲 קובייה על הלוח','הקובייה עומדת בפינה השמאלית העליונה של הלוח. כל תנועה מגלגלת אותה על צלע ומחליפה את הפנים שלה. הגיעו אל האריח עם הכוכב כשהמספר הנדרש פונה למעלה. בקובייה, שני צדדים נגדיים מסתכמים ב-7.');
  var st=el('div','text-align:center;font-size:16px;color:#ffe9b0;min-height:24px;direction:rtl;line-height:1.4',null,box);
  var wrap=el('div','display:flex;gap:14px;justify-content:center;align-items:center;direction:ltr;margin:6px 0',null,box);
  var grid=el('div','display:grid;grid-template-columns:repeat('+N+',46px);gap:3px',null,wrap);
  var net=el('div','display:grid;grid-template-columns:repeat(3,30px);gap:2px;font-size:15px;text-align:center',null,wrap);
  var pad=el('div','display:grid;grid-template-columns:repeat(3,56px);gap:4px;justify-content:center;direction:ltr;margin:8px 0',null,box);
  var cl=[],nl=[],dirs=[[0,0,null],[0,-1,'▲'],[0,0,null],[-1,0,'◀'],[0,0,null],[1,0,'▶'],[0,0,null],[0,1,'▼'],[0,0,null]];
  for(i=0;i<N*N;i++)cl.push(el('div','width:46px;height:46px;border-radius:6px;display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:bold',null,grid));
  for(i=0;i<9;i++)nl.push(el('div','height:28px;line-height:28px;border-radius:4px;',null,net));
  dirs.forEach(function(d){if(!d[2]){el('div','',null,pad);return;}var b=el('button',BT+'height:48px;font-size:22px;background:#4a3a24',d[2],pad);b.onclick=function(){step(d[0],d[1]);};});
  var rs=el('button',BT+'display:block;margin:6px auto;min-width:110px;height:40px;background:#3a3a6a;font-size:15px','התחל מחדש',box);
  function paint(msg){for(var k=0;k<N*N;k++){var x=k%N,y=Math.floor(k/N),c=cl[k];c.style.background=(x+y)%2?'#3a3426':'#2e2a20';c.textContent='';
      if(x===tx&&y===ty){c.textContent='⭐';c.style.background='#5a4a14';}if(x===px&&y===py){c.textContent=die.t;c.style.background='#d8d0b8';c.style.color='#222';}else c.style.color='#ffe9b0';}
    nl.forEach(function(e,k){e.textContent='';e.style.background='none';});
    var pos={1:die.n,3:die.w,4:die.t,5:die.e,7:die.s};for(var q in pos){nl[q].textContent=pos[q];nl[q].style.background=q==4?'#d8d0b8':'#4a4a5a';nl[q].style.color=q==4?'#222':'#fff';}
    st.textContent=(msg||'')+' פנים נדרשות למעלה: '+goal+'. גלגולים: '+moves+'.';}
  function reset(){gen();die={t:1,n:2,e:3,s:5,w:4,b:6};px=0;py=0;moves=0;paint('הקובייה בפינה.');}
  function step(dx,dy){if(g.won)return;var nx=px+dx,ny=py+dy;if(nx<0||ny<0||nx>=N||ny>=N){C.sfx('bad');paint('זה קצה הלוח.');return;}
    die=roll(die,dx,dy);px=nx;py=ny;moves++;C.sfx('pick');
    if(px===tx&&py===ty&&die.t===goal){paint('');g.win('הקובייה נחה על הכוכב עם הפנים הנכונות אחרי '+moves+' גלגולים.');return;}paint('');}
  rs.onclick=function(){if(g.won)return;reset();};
  g.solve=function(){g.win('הקובייה במקום.');};
  reset();
});

/* עזר: קבוע על קיר. side W/E/N/S של חדר, t לאורך הקיר, y גובה מקומי. ציר z מקומי יוצא מהקיר אל החדר */
var RB={store:[-11.65,-3.35,-45.65,-36.35],genizah:[3.35,11.65,-41.65,-36.35],main:[-2.65,2.65,-45.65,-40.35],obs:[3.35,11.65,-45.65,-42.35],loft:[-2.65,2.65,-51.65,-46.35],secret:[-11.65,-3.35,-51.65,-46.35],hall:[-2.65,2.65,-39.65,-36.35]};
function wall(room,side,t,y){var r=RB[room],g,o=.33;
  if(side==='N')g=grp(t,y,r[2]-o,0);else if(side==='S')g=grp(t,y,r[3]+o,PI);else if(side==='W')g=grp(r[0]-o,y,t,PI/2);else g=grp(r[1]+o,y,t,-PI/2);
  g.userData.wp=[side,t];return g;}
function wpos(g,lx,ly,lz){var c=Math.cos(g.rotation.y),s=Math.sin(g.rotation.y);return [g.position.x+lx*c+lz*s,g.position.y-FY+ly,g.position.z-lx*s+lz*c];}

/* 1. מפוח נפחים תלוי על הקיר; לחיצה מנפחת אותו והוא נושף אוויר */
(function(){
  var g=wall('genizah','S',4.6,1.4),i;g.scale.setScalar(.7);
  var wd=M(0x7a4a22,.85),lt=M(0x3a2214,.9),ir=M(0x2a2a2e,.5,.6);
  mesh(g,new T.BoxGeometry(.14,.05,.03),wd,0,.38,.015);
  mesh(g,new T.TorusGeometry(.03,.007,5,10),ir,0,.33,.05);
  var bg=new T.Group();bg.position.set(0,.3,.09);g.add(bg);
  mesh(bg,new T.BoxGeometry(.26,.46,.02),wd,0,-.23,0);
  var lea=mesh(bg,new T.BoxGeometry(.24,.4,1),lt,0,-.23,.02);lea.scale.z=.03;
  var fp=new T.Group();fp.position.set(0,0,.03);bg.add(fp);
  mesh(fp,new T.BoxGeometry(.26,.46,.02),wd,0,-.23,0);
  mesh(fp,new T.BoxGeometry(.04,.04,.03),ir,0,-.04,.02);
  mesh(bg,new T.CylinderGeometry(.018,.03,.22,6),ir,0,-.56,.02);
  var pf=[],pm=new T.MeshBasicMaterial({color:0xe8e8e0,transparent:true,opacity:.5,depthWrite:false});
  for(i=0;i<4;i++){var s=mesh(g,new T.SphereGeometry(.025,5,4),pm,0,0,.1);s.visible=false;pf.push(s);}
  var k0=0,ang=0,nz=wpos(g,0,-.21,.08);
  C.items.a110_bellows=function(){k0=now()+2800;C.sfx('chat');C.toast('💨 המפוח נפתח ונסגר בנשיפה ארוכה. על הקורה, בגיר: "בלי אוויר אין להבה, בלי סבלנות אין נר".');tone(170,.3,'sawtooth',.012);tone(150,.3,'sawtooth',.012,.4);};
  hit('a110_bellows',nz[0],nz[1],nz[2],.35);
  ANI.push(function(t){var q=k0>now(),a=q?.05+.35*(.5+.5*Math.sin(t*7)):.05;ang+=(a-ang)*.3;fp.rotation.x=-ang*.6;fp.position.z=.03;lea.scale.z=Math.max(.03,ang*.9);lea.position.z=.02+lea.scale.z*.2;
    for(var j=0;j<4;j++){var s=pf[j];if(q){var u=(t*1.3+j*.25)%1;s.visible=true;s.position.set((j-1.5)*.02*u,-.58-u*.3,.12+u*.15);s.scale.setScalar(Math.max(.01,1-u*.8));}else s.visible=false;}});
  feat('bellows','attic_genizah');
})();

/* 2. בית מזג אוויר שוויצרי על הקיר: שתי דמויות בפתחים, לחיצה מחליפה מי יוצא */
(function(){
  var g=wall('secret','N',-10.2,1.2),i;
  var cr=M(0xe0d0a8,.9),rf=M(0x8a3a2a,.8),dk=M(0x2a1a10,.9),wd=M(0x6a4a2a,.85);
  mesh(g,new T.BoxGeometry(.3,.26,.1),cr,0,0,.05);
  [-1,1].forEach(function(s){var r=mesh(g,new T.BoxGeometry(.24,.02,.14),rf,s*.09,.17,.05);r.rotation.z=-s*.6;});
  [-.08,.08].forEach(function(x){mesh(g,new T.BoxGeometry(.07,.12,.01),dk,x,-.03,.101);});
  mesh(g,new T.BoxGeometry(.34,.03,.02),wd,0,-.15,.1);
  var fa=new T.Group(),fb=new T.Group();fa.position.set(-.08,-.08,.04);fb.position.set(.08,-.08,.04);g.add(fa);g.add(fb);
  mesh(fa,new T.ConeGeometry(.03,.09,6),M(0x3a6ab0,.8),0,.045,0);mesh(fa,new T.SphereGeometry(.018,6,5),M(0xe8c8a0,.7),0,.1,0);
  mesh(fb,new T.ConeGeometry(.03,.09,6),M(0xb04a3a,.8),0,.045,0);mesh(fb,new T.SphereGeometry(.018,6,5),M(0xe8c8a0,.7),0,.1,0);
  var um=mesh(fb,new T.ConeGeometry(.05,.03,8),M(0x2a2a50,.8),0,.15,0);
  var sun=mesh(g,new T.CircleGeometry(.018,8),new T.MeshBasicMaterial({color:0xffd24a}),-.08,.1,.102);
  var s0=0,tg=0,wea=0;
  C.items.a110_weatherhouse=function(){tg=1-tg;wea++;C.sfx('chat');C.toast(tg?'☔ בבית מזג האוויר יצא הגבר עם המטרייה, כנראה גשם. מתחת לבית כתוב בכתב זעיר: "הוא אף פעם לא טועה, רק מאחר".':'☀️ יצאה הגברת בשמלה הכחולה, כנראה יהיה יפה. הזמינו אותה לתה.');tone(tg?400:700,.12,'triangle',.02);};
  var hp=wpos(g,0,0,.12);hit('a110_weatherhouse',hp[0],hp[1],hp[2],.4);
  ANI.push(function(t){s0+=(tg-s0)*.08;fa.position.z=.04+.07*(1-s0)-.05*s0;fb.position.z=.04+.07*s0-.05*(1-s0);sun.visible=s0<.5;um.visible=s0>.5;});
  feat('weatherhouse','attic_secret');
})();

/* 3. זיקית על ענף שבולט מהקיר; לחיצה משנה את צבעה והעיניים מסתובבות */
(function(){
  var g=wall('store','S',-4.5,1.2),i;
  var wd=M(0x5a3a1e,.9),bm=new T.MeshStandardMaterial({color:0x5aa040,roughness:.55}),dk=new T.MeshBasicMaterial({color:0x101010});
  mesh(g,new T.CylinderGeometry(.07,.08,.02,10),wd,0,0,.01,[PI/2,0,0]);
  mesh(g,new T.CylinderGeometry(.016,.024,.5,6),wd,0,0,.26,[PI/2,0,0]);
  mesh(g,new T.CylinderGeometry(.009,.013,.2,5),wd,.07,.04,.42,[PI/2,0,-.5]);
  var ch=new T.Group();ch.position.set(0,.065,.3);ch.rotation.y=-PI/2;g.add(ch);
  var body=mesh(ch,new T.SphereGeometry(.06,10,8),bm,0,.03,0);body.scale.set(1.5,1,.7);
  var hd=mesh(ch,new T.SphereGeometry(.04,8,6),bm,.11,.05,0);hd.scale.set(1.2,1,.8);
  mesh(ch,new T.ConeGeometry(.025,.06,5),bm,.09,.095,0,[0,0,-.3]);
  var eyes=[];[-1,1].forEach(function(s){var e=new T.Group();e.position.set(.12,.08,s*.028);ch.add(e);mesh(e,new T.SphereGeometry(.018,7,6),bm,0,0,0);mesh(e,new T.SphereGeometry(.008,5,4),dk,.011,.004,0);eyes.push(e);});
  var tl=mesh(ch,new T.TorusGeometry(.05,.01,5,12,PI*1.6),bm,-.12,.0,0);tl.rotation.z=PI*.2;
  [[.04,.03],[.04,-.03],[-.05,.03],[-.05,-.03]].forEach(function(p){mesh(ch,new T.CylinderGeometry(.007,.007,.06,4),bm,p[0],-.01,p[1],[p[1]>0?.5:-.5,0,0]);});
  var cols=[0x5aa040,0xd8a020,0x3a8ac8,0xc04a8a,0x8a5ad0].map(function(c){return new T.Color(c);}),ci=0,tgt=cols[0].clone(),k0=0;
  C.items.a110_chameleon=function(){ci=(ci+1)%cols.length;tgt.copy(cols[ci]);k0=now()+2200;C.sfx('chat');C.toast('🦎 הזיקית מחליפה צבע, וכל עין שלה מביטה לכיוון אחר. משהו שרוט בקיר מתחתיה: "אני לא מתחבאת, אני פשוט נבלעת".');tone(900,.08,'sine',.015);};
  var hp=wpos(g,0,.06,.3);hit('a110_chameleon',hp[0],hp[1],hp[2],.4);
  ANI.push(function(t){bm.color.lerp(tgt,.04);var q=k0>now(),f=q?3:.6;eyes[0].rotation.y=Math.sin(t*f)*.7;eyes[1].rotation.y=Math.sin(t*f*1.3+2)*.7;tl.rotation.z=PI*.2+Math.sin(t*(q?2:.7))*.15;});
  feat('chameleon','attic_store');
})();

/* 6. תיקון: בית הציפור של ריצה 105 בלול ריחף כ-40 ס"מ מהקיר המערבי מול תאי היונים. מוצמד כעת לקיר, מעל התאים */
(function(){
  var moved=0,DX=-.38;
  C.scene.traverse(function(o){
    if(o.userData&&o.userData.item==='a105_birdhouse'&&!o.userData.r110fix){o.position.x+=DX;o.userData.r110fix=1;moved++;}
    else if(o.isGroup&&Math.abs(o.position.x+2.6)<.001&&Math.abs(o.position.y-1.9)<.001&&Math.abs(o.position.z+49.2)<.001&&!o.userData.r110fix){o.position.x+=DX;o.userData.r110fix=1;moved++;}
  });
  feat('fix_birdhouse','attic_loft');
  C.r110birdhouseMoved=moved;
})();
}catch(e){console.warn('r110_attic',e);}
});
