addWing('r74_ground',function(C){try{
/* wing_r74_ground: קומת הקרקע, ריצה 74. שני משחקי חדר חדשים (50/50 מול הקיים, CASTLE.r74force כופה, CASTLE.r74games[id]):
   "שש מלכות" (tower), "מכונית על כתם שמן" (garage) + 4 אביזרים: עכביש תלוי (tower), תיבת נגינה עם רקדנית (garage), צמח טורף (hall), כדור חוף (pool_r). בלי אורות. */


var T=C.THREE,scene=C.scene,PI=Math.PI,MC={},A=[];
function ERR(n,e){console.error('r74_ground '+n+': '+(e&&e.stack?e.stack:e));}
function M(h,r,m){var k=h+'_'+r+'_'+m;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0}));}
var UB=new T.BoxGeometry(1,1,1),US=new T.SphereGeometry(1,10,8),UC=new T.CylinderGeometry(1,1,1,12);
function bx(g,w,h,d,m,x,y,z){var o=new T.Mesh(UB,m);o.scale.set(w,h,d);o.position.set(x,y,z);g.add(o);return o;}
function sp(g,rx,ry,rz,m,x,y,z){var o=new T.Mesh(US,m);o.scale.set(rx,ry,rz);o.position.set(x,y,z);g.add(o);return o;}
function cy(g,rt,h,m,x,y,z){var o=new T.Mesh(UC,m);o.scale.set(rt,h,rt);o.position.set(x,y,z);g.add(o);return o;}
function grp(x,y,z,ry){var o=new T.Group();o.userData.r74gr=1;o.userData.keep=true;o.position.set(x,y,z);o.rotation.y=ry||0;scene.add(o);return o;}
var AC=null,NOW=0;
function tone(f0,f1,dur,type,vol){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(vol||.1,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+.05);}catch(e){}}
function hit(name,x,y,z,r,fn){C.items[name]=fn;C.mkHit(name,x,y,z,r);}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function sfx(k){try{C.sfx&&C.sfx(k);}catch(e){}}
function rnd(n){return Math.floor(Math.random()*n);}
function reg(key,room){C.feat=C.feat||{};C.feats=C.feats||[];C.feat['ground_r74_'+key]=room;C.feats.push('r74:ground-'+key);}
function near(x,z,r){try{var p=C.camera||camera;return Math.abs(p.position.x-x)<r&&Math.abs(p.position.z-z)<r;}catch(e){return true;}}
var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.3);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';

/* מעטפת משותפת: משחק חדש שמתחלף 50/50 עם הקיים */
function variant(id,key,build,solveFn){
  var old=C.roomGames&&C.roomGames[id],cur=null,last=null;
  var f=function(box,done){
    if(old&&!C.r74force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;if(last){last.dead=true;last.timers.forEach(clearTimeout);last.ints.forEach(clearInterval);}
    var g={dead:false,won:false,timers:[],ints:[]};last=g;g.win=function(why){if(g.won&&g.dead)return;g.won=true;g.dead=true;done(why);};
    g.later=function(f2,ms){var t=setTimeout(function(){if(!g.dead&&box.isConnected)f2();},ms);g.timers.push(t);return t;};
    g.every=function(f2,ms){var t=setInterval(function(){if(g.dead||!box.isConnected){clearInterval(t);return;}f2();},ms);g.ints.push(t);return t;};
    box.textContent='';box.style.direction='rtl';
    build(box,done,g);
  };
  f.roomId=id;f.isR74=true;
  f.solveForTest=function(box){if(cur&&cur!==f&&cur.solveForTest){return cur.solveForTest(box);}if(last&&last.solve)last.solve(box);};
  C.roomGames[id]=f;C.r74games=C.r74games||{};C.r74games[id]=f;reg('game_'+key,id);
}

/* ===== משחק 1: שש מלכות (tower). מניחים שש מלכות על לוח 6x6 כך שאף אחת לא מאיימת על אחרת ===== */
try{variant('tower','queens6',function(box,done,g){
  var N=6;
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','👑 שש מלכות',box);
  el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4','הניחו שש מלכות על הלוח, מלכה אחת בכל שורה ובכל עמודה. מלכה מאיימת על כל מי שנמצאת איתה באותה שורה, עמודה או אלכסון. לחצו שוב על מלכה כדי להרים אותה. כשאף אחת לא מאיימת על אחרת, הדלת נפתחת.',box);
  var st=el('div','text-align:center;font-size:15px;min-height:22px;margin:4px 0',null,box);
  var grid=el('div','display:grid;grid-template-columns:repeat(6,44px);gap:3px;justify-content:center;direction:ltr;margin:8px 0',null,box);
  var Q=[],cells=[];for(var i=0;i<N*N;i++)Q.push(0);
  function bad(i){if(!Q[i])return false;var r=Math.floor(i/N),c=i%N;for(var j=0;j<N*N;j++){if(j===i||!Q[j])continue;var r2=Math.floor(j/N),c2=j%N;if(r===r2||c===c2||Math.abs(r-r2)===Math.abs(c-c2))return true;}return false;}
  function paint(){var n=0,anyBad=false;for(var i=0;i<N*N;i++){var b=cells[i],r=Math.floor(i/N),c=i%N;n+=Q[i]?1:0;var bd=bad(i);anyBad=anyBad||bd;
    b.textContent=Q[i]?'👑':'';b.style.background=bd?'rgba(230,70,60,.5)':((r+c)%2?'rgba(255,255,255,.14)':'rgba(255,255,255,.04)');b.setAttribute('aria-label','משבצת '+(r+1)+','+(c+1)+(Q[i]?' מלכה':''));}
    if(n===N&&!anyBad){st.textContent='🎉 שש מלכות בשלום';sfx('ok');g.later(function(){g.win('כל שש המלכות עומדות בשקט, בלי איום.');},500);}
    else st.textContent='מלכות על הלוח: '+n+' מתוך 6'+(anyBad?' (יש מי שמאיימת)':'');}
  function tap(i){if(g.won||g.dead)return;Q[i]=Q[i]?0:1;tone(Q[i]?520:380,Q[i]?640:300,.07,'triangle',.04);paint();}
  for(var k=0;k<N*N;k++)(function(k){var b=el('button','padding:0;width:44px;height:44px;border-radius:6px;border:1px solid rgba(255,255,255,.25);color:#fff;font-size:22px;cursor:pointer;touch-action:manipulation',null,grid);cells.push(b);b.onclick=function(){tap(k);};})(k);
  var rs=el('button',BTN+'width:130px;height:44px;display:block;margin:8px auto 0','נקו את הלוח',box);rs.onclick=function(){if(g.won)return;for(var i=0;i<N*N;i++)Q[i]=0;paint();};
  paint();
  g.solve=function(){var cols=[];function ok(r,c){for(var q=0;q<r;q++){if(cols[q]===c||Math.abs(cols[q]-c)===r-q)return false;}return true;}
    function bt(r){if(r===N)return true;for(var c=0;c<N;c++){if(ok(r,c)){cols[r]=c;if(bt(r+1))return true;}}return false;}
    bt(0);for(var i=0;i<N*N;i++)Q[i]=0;paint();for(var r=0;r<N;r++){if(!Q[r*N+cols[r]])tap(r*N+cols[r]);}};
});}catch(e){ERR('queens6',e);}

/* ===== משחק 2: מכונית על כתם שמן (garage). המכונית מחליקה עד שמשהו עוצר אותה, ויש לעצור בדיוק בחניה ===== */
try{variant('garage','oilslide',function(box,done,g){
  var N=5;
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','🚗 כתם שמן',box);
  el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4','הרצפה מרוחה בשמן. מכונית הצעצוע, אחרי שנדחפת לכיוון, ממשיכה להחליק עד שהיא פוגעת בקיר או בארגז, ורק אז נעצרת. צריך לעצור בדיוק על משבצת החניה. מעבר מעליה לא נחשב.',box);
  var st=el('div','text-align:center;font-size:15px;min-height:22px;margin:4px 0',null,box);
  var grid=el('div','display:grid;grid-template-columns:repeat(5,52px);gap:4px;justify-content:center;direction:ltr;margin:8px 0',null,box);
  var pad=el('div','display:grid;grid-template-columns:repeat(3,52px);gap:6px;justify-content:center;direction:ltr;margin:8px 0',null,box);
  var DX=[0,0,1,-1],DY=[-1,1,0,0],rock,start,goal,pos,moves=0;
  function slide(p,d,R){var x=p[0],y=p[1];while(true){var nx=x+DX[d],ny=y+DY[d];if(nx<0||nx>=N||ny<0||ny>=N||R[ny*N+nx])break;x=nx;y=ny;}return [x,y];}
  function bfs(from,R,gl){var seen={},q=[[from,[]]];seen[from[0]+','+from[1]]=1;while(q.length){var c=q.shift();if(c[0][0]===gl[0]&&c[0][1]===gl[1])return c[1];
    for(var d=0;d<4;d++){var n=slide(c[0],d,R),k=n[0]+','+n[1];if(seen[k])continue;seen[k]=1;q.push([n,c[1].concat([d])]);}}return null;}
  function gen(){for(var tries=0;tries<400;tries++){var R=[],n=0;for(var i=0;i<N*N;i++)R.push(0);while(n<6){var j=rnd(N*N);if(!R[j]){R[j]=1;n++;}}
    var fr=[];for(var q=0;q<N*N;q++)if(!R[q])fr.push(q);var s=fr[rnd(fr.length)],t=fr[rnd(fr.length)];if(s===t)continue;
    var sp0=[s%N,Math.floor(s/N)],gp=[t%N,Math.floor(t/N)],p=bfs(sp0,R,gp);if(p&&p.length>=4&&p.length<=6){rock=R;start=sp0;goal=gp;return;}}
    rock=[0,0,0,0,0, 0,1,0,0,0, 0,0,0,1,0, 0,0,0,0,0, 1,0,0,0,0];start=[0,0];goal=[4,3];if(!bfs(start,rock,goal)){rock=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0];start=[0,0];goal=[4,0];}}
  function paint(){grid.textContent='';for(var y=0;y<N;y++)for(var x=0;x<N;x++){var c=el('div','width:52px;height:52px;border-radius:6px;border:2px solid rgba(255,255,255,.2);background:rgba(30,30,40,.45);display:flex;align-items:center;justify-content:center;font-size:24px',null,grid);
    if(rock[y*N+x]){c.textContent='📦';c.style.background='rgba(160,110,50,.35)';}
    else if(x===goal[0]&&y===goal[1]){c.textContent='🅿️';c.style.background='rgba(255,200,80,.2)';}
    if(x===pos[0]&&y===pos[1])c.textContent='🚗';}}
  function reset(){pos=start.slice();moves=0;paint();st.textContent='דחיפות: 0';}
  function go(d){if(g.won||g.dead)return;var n=slide(pos,d,rock);if(n[0]===pos[0]&&n[1]===pos[1]){tone(200,160,.1,'sawtooth',.04);return;}
    pos=n;moves++;tone(300,520,.12,'triangle',.04);paint();
    if(pos[0]===goal[0]&&pos[1]===goal[1]){st.textContent='🎉 החנייה הצליחה אחרי '+moves+' דחיפות';sfx('ok');g.later(function(){g.win('המכונית נעצרה בדיוק בחניה.');},500);}
    else st.textContent='דחיפות: '+moves;}
  var lab=['▲','▼','◀','▶'],pp=[[1,0],[1,2],[0,1],[2,1]];
  for(var q=0;q<9;q++){var d0=-1;for(var d=0;d<4;d++)if(pp[d][0]===q%3&&pp[d][1]===Math.floor(q/3))d0=d;
    if(d0<0){el('div','',null,pad);continue;}(function(d){var b=el('button',BTN+'width:52px;height:52px',lab[d],pad);b.setAttribute('aria-label',['צפונה','דרומה','מערבה','מזרחה'][d]);b.onclick=function(){go(d);};})(d0);}
  var rs=el('button',BTN+'width:150px;height:44px;display:block;margin:8px auto 0','חזרה להתחלה',box);rs.onclick=function(){if(!g.won)reset();};
  gen();reset();
  g.solve=function(){var p=bfs(pos,rock,goal);if(!p){reset();p=bfs(pos,rock,goal);}(p||[]).forEach(function(d){go(d);});};
});}catch(e){ERR('oilslide',e);}

/* ===== אביזרים ===== */
var LAST=0;

/* 1. מבוא המגדל: עכביש תלוי על חוט, יורד מהר בלחיצה ועולה לאט */
try{var PX=-2.4,PZ=-8.0,pg0=grp(PX,3.2,PZ,0),pbody=new T.Group(),pT0=-99,pth,pcur=0;
  pth=bx(pg0,.004,1,.004,M(0xe8e8e8,.9),0,-.5,0);
  pg0.add(pbody);
  var pm=M(0x1a1a1a,.6);sp(pbody,.05,.045,.06,pm,0,0,0);sp(pbody,.03,.03,.03,pm,0,.01,.06);
  for(var pl=0;pl<4;pl++){var lg=bx(pbody,.18,.006,.006,pm,0,0,0);lg.rotation.y=pl*PI/4-.4;lg.rotation.z=.25;}
  A.push(function(t){if(!near(PX,PZ,7))return;var e=t-pT0,len=.9+Math.sin(t*.8)*.06;
    if(e>=0&&e<4.5){if(e<.35)len=.9+(1.5-.9)*(e/.35);else len=1.5-(1.5-.9)*Math.min(1,(e-.35)/4);}
    if(Math.abs(len-pcur)<.002&&e>4.5)return;pcur=len;
    pth.scale.y=len;pth.position.y=-len/2;pbody.position.y=-len-.03;pbody.rotation.y=Math.sin(t*1.3)*.5;pbody.rotation.z=Math.sin(t*2.1)*.05;});
  hit('h74_spider',PX,3.2-1.4,PZ,.8,function(){pT0=NOW;sfx('pick');tone(900,300,.3,'sine',.03);C.toast(['🕷️ עכביש יורד על חוט. הוא היה בטוח שהמגדל פנוי.','🕷️ איזה ניתור. עכשיו הוא מטפס חזרה, לאט ובכבוד.'][rnd(2)]);});
  reg('tower_spider','tower');}catch(e){ERR('spider',e);}

/* 2. מוסך: תיבת נגינה ישנה על ארגז עם רקדנית מסתובבת ומפתח מתפתל */
try{var UX=6.6,UZ=9.7,ug=grp(UX,.1,UZ,PI),udan=new T.Group(),ukey,uon=0,uT0=-99;ug.scale.setScalar(.8);
  bx(ug,.55,.62,.45,M(0x6a2a4a,.7),0,.31,0);bx(ug,.38,.04,.3,M(0xe8dcc0,.6),0,.64,0);
  bx(ug,.34,.2,.28,M(0x5a3a1c,.6),0,.74,0);
  var ulid=bx(ug,.38,.03,.3,M(0x7a5a38,.6),0,.86,0);
  udan.position.set(0,.88,0);ug.add(udan);
  sp(udan,.025,.03,.025,M(0xf2c9a0,.6),0,.15,0);cy(udan,.002,.01,M(0xf2c9a0,.6),0,.12,0);
  var tut=new T.Mesh(new T.ConeGeometry(1,1,10,1,true),new T.MeshStandardMaterial({color:0xf8a8c8,roughness:.8,side:T.DoubleSide}));tut.scale.set(.07,.07,.07);tut.position.set(0,.065,0);udan.add(tut);
  bx(udan,.008,.08,.008,M(0xf2c9a0,.6),0,.07,0);
  ukey=bx(ug,.02,.1,.02,M(0xc9a02c,.4,.6),.28,.4,0);bx(ug,.1,.02,.02,M(0xc9a02c,.4,.6),.32,.4,0);
  A.push(function(t){if(!near(UX,UZ,7))return;var e=t-uT0;if(e<0||e>9){if(uon){uon=0;ulid.rotation.z=0;}return;}
    uon=1;var open=Math.min(1,e/.4)*(e>8.4?Math.max(0,(9-e)/.6):1);ulid.rotation.z=open*-.7;ulid.position.set(-.19*open*.1,.86,0);
    udan.rotation.y=t*(3.2-e*.25);ukey.rotation.x=t*3;});
  hit('h74_musicbox',UX,.8,UZ,.5,function(){uT0=NOW;sfx('pick');var ns=[523,659,784,659,880,784,659,523];ns.forEach(function(f,i){setTimeout(function(){tone(f,f*1.01,.5,'sine',.04);},i*380);});C.toast(['🎼 תיבת נגינה. רקדנית קטנה מסתובבת על רגל אחת, כבר ארבעים שנה.','🎼 המפתח מתפתל, המנגינה יוצאת מעט צורמת. רק מעט.'][rnd(2)]);});
  reg('garage_musicbox','garage');}catch(e){ERR('musicbox',e);}

/* 3. סלון: עציץ צמח טורף עם שני לועות שנסגרים בלחיצה על זבוב */
try{var VX=.9,VZ=-1.65,vg=grp(VX,0,VZ,0),vj1=new T.Group(),vj2=new T.Group(),vT0=-99,vfly;
  cy(vg,.17,.3,M(0xb8552b,.8),0,.15,0);cy(vg,.19,.04,M(0xa04820,.8),0,.32,0);
  var vst=cy(vg,.012,.5,M(0x3a8a3a,.8),0,.58,0);
  vj1.position.set(0,.85,0);vj2.position.set(0,.85,0);vg.add(vj1,vj2);
  var vm=new T.MeshStandardMaterial({color:0x3d9a3d,roughness:.7,side:T.DoubleSide}),vi=new T.MeshStandardMaterial({color:0xd04a5a,roughness:.7,side:T.DoubleSide});
  var vlobe=new T.SphereGeometry(1,10,6,0,PI*2,0,PI/2);
  var l1=new T.Mesh(vlobe,vi);l1.scale.set(.13,.09,.09);vj1.add(l1);var l2=new T.Mesh(vlobe,vi);l2.scale.set(.13,.09,.09);l2.rotation.z=PI;vj2.add(l2);
  var l1o=new T.Mesh(vlobe,vm);l1o.scale.set(.135,.095,.095);vj1.add(l1o);var l2o=new T.Mesh(vlobe,vm);l2o.scale.set(.135,.095,.095);l2o.rotation.z=PI;vj2.add(l2o);
  for(var vt=-3;vt<=3;vt++){bx(vj1,.01,.05,.01,M(0xeeeecc,.6),vt*.034,.045,0);bx(vj2,.01,.05,.01,M(0xeeeecc,.6),vt*.034,-.045,0);}
  for(var vl=0;vl<3;vl++){var lf=bx(vg,.2,.01,.07,vm,0,.38+vl*.04,0);lf.rotation.y=vl*2.1;lf.rotation.z=.4;}
  vfly=new T.Mesh(US,M(0x111111,.5));vfly.scale.set(.015,.012,.02);vg.add(vfly);
  A.push(function(t){if(!near(VX,VZ,7))return;var e=t-vT0,open=.55+Math.sin(t*.9)*.12,fa=t*2.2;
    if(e>=0&&e<2.6){if(e<.15)open=.6*(1-e/.15);else if(e<1.8)open=.0;else open=Math.min(.55,(e-1.8)/.8*.55);}
    vj1.rotation.z=-open;vj2.rotation.z=open;vj1.rotation.x=0;
    if(e>=0&&e<1.8){vfly.visible=false;}else{vfly.visible=true;vfly.position.set(Math.cos(fa)*.32,.95+Math.sin(t*3)*.05,Math.sin(fa)*.32);}});
  hit('h74_flytrap',VX,.7,VZ,.5,function(){vT0=NOW;sfx('pick');tone(420,150,.12,'square',.05);setTimeout(function(){tone(180,120,.2,'triangle',.04);},150);C.toast(['🪴 צמח טורף. קליק, והזבוב הלך. גם הוא חשב שזה פרח.','🪴 הלוע נסגר, ואז נפתח לאט. הוא עדיין רעב, כמו תמיד.'][rnd(2)]);});
  reg('hall_flytrap','hall');}catch(e){ERR('flytrap',e);}

/* 4. מרפסת הבריכה (אדומים): כדור חוף מפוספס שמקפץ ומתגלגל בלחיצה */
try{var BX=-9.4,BZ=-5.7,bg=grp(BX,0,BZ,0),bball=new T.Group(),bT0=-99,bsq;
  var btx=C.canvasTex(128,64,function(c,w,h){var cols=['#e84a3a','#f5f0e0','#3a8ae8','#f5f0e0','#f0c030','#f5f0e0','#4cc04c','#f5f0e0'];for(var i=0;i<8;i++){c.fillStyle=cols[i];c.fillRect(i*w/8,0,w/8+1,h);}});
  var bm=new T.Mesh(new T.SphereGeometry(1,16,10),new T.MeshStandardMaterial({map:btx,roughness:.5}));bm.scale.set(.22,.22,.22);bball.add(bm);bball.position.set(0,.22,0);bg.add(bball);
  A.push(function(t){if(!near(BX,BZ,8))return;var e=t-bT0;
    if(e<0||e>2.4){if(bball.position.y!==.22){bball.position.set(0,.22,0);bball.scale.set(1,1,1);}bball.rotation.y=Math.sin(t*.4)*.06;return;}
    var f=e,h=Math.abs(Math.sin(f*5.2))*.7*Math.exp(-f*1.3);bball.position.y=.22+h;bball.position.x=Math.sin(f*2)*.3*Math.exp(-f*.9);bball.rotation.z=-f*5*Math.exp(-f*.5);
    var sq=h<.02?.86:1;bball.scale.set(1/Math.sqrt(sq),sq,1/Math.sqrt(sq));});
  hit('h74_beachball',BX,.3,BZ,.5,function(){bT0=NOW;sfx('pick');tone(300,700,.15,'sine',.05);setTimeout(function(){tone(260,520,.1,'sine',.04);},420);setTimeout(function(){tone(240,400,.08,'sine',.03);},760);C.toast(['🏐 כדור חוף מפוספס. קפץ, התגלגל ונשאר בדיוק איפה שהתחיל.','🏐 עוד קפיצה אחת ועוד אחת. הכדור הזה לא מכיר את המילה "מספיק".'][rnd(2)]);});
  reg('poolr_beachball','pool_r');}catch(e){ERR('beachball',e);}

if(A.length)C.winAnim.push(function(t){NOW=t;if(t-LAST<.033&&t>=LAST)return;LAST=t;for(var i=0;i<A.length;i++)A[i](t);});
}catch(e){console.error(e);}});
