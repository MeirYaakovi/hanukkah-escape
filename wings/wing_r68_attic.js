/* wing_r68_attic: ריצה 68 - עליית הגג. 2 משחקי חדר (attic_hall "ריבועי הנרות" נונוגרם 5x5, attic_obs "אותלו הינשוף" 6x6) + 4 עצמים (a68_*). */
addWing('r68_attic', function(C){
try{
var T=C.THREE,FY=7.2,PI=Math.PI;
C.feat=C.feat||[];
function reg(k,room){C.feat['attic_r68_'+k]=room;}
var G=new T.Group();G.position.set(0,FY,0);C.scene.add(G);G.visible=false;
var HITS=[],ANI=[];
function hit(item,x,y,z,r){var h;C.atY(FY,function(){h=C.mkHit(item,x,y,z,r);});h.visible=false;HITS.push(h);return h;}
var MC={};function M(c,r,m){var k=c+'_'+r+'_'+(m||0);return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:c,roughness:r==null?.85:r,metalness:m||0}));}
function mesh(g,geo,m,x,y,z,p){var o=new T.Mesh(geo,m);o.position.set(x,y,z);if(p)o.rotation.set(p[0]||0,p[1]||0,p[2]||0);g.add(o);return o;}
function grp(x,y,z,ry,par){var g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry||0;(par||G).add(g);return g;}
var GB=new T.BoxGeometry(1,1,1),GS=new T.SphereGeometry(1,10,8),GC=new T.CylinderGeometry(1,1,1,10);
function bx(g,w,h,d,m,x,y,z,p){var o=mesh(g,GB,m,x,y,z,p);o.scale.set(w,h,d);return o;}
function sp(g,rx,ry,rz,m,x,y,z){var o=mesh(g,GS,m,x,y,z);o.scale.set(rx,ry,rz);return o;}
function cy(g,rt,h,m,x,y,z,p){var o=mesh(g,GC,m,x,y,z,p);o.scale.set(rt,h,rt);return o;}
var AC=null;
function tone(f,d,type,v,delay){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),n=AC.createGain(),t0=AC.currentTime+(delay||0);o.type=type||'sine';o.frequency.value=f;n.gain.setValueAtTime(v||.08,t0);n.gain.exponentialRampToValueAtTime(.0005,t0+d);o.connect(n);n.connect(AC.destination);o.start(t0);o.stop(t0+d+.02);}catch(e){}}
var CAM=null,spy=new T.Mesh(new T.PlaneGeometry(.01,.01),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));spy.frustumCulled=false;spy.onBeforeRender=function(r,s,cam){CAM=cam;};C.scene.add(spy);spy.position.set(0,-50,0);
C.winAnim.push(function(t){
  if(!CAM)return;var up=CAM.position.y>4.5&&CAM.position.y<15&&CAM.position.z<-34.05;
  if(G.visible!==up){G.visible=up;HITS.forEach(function(h){h.visible=up;});}
  if(up)for(var i=0;i<ANI.length;i++)ANI[i](t);
});
function inRoom(b){return !!CAM&&CAM.position.x>b[0]-.3&&CAM.position.x<b[1]+.3&&CAM.position.z>b[2]-.3&&CAM.position.z<b[3]+.3;}
function now(){return performance.now();}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function head(box,title,sub){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;text-align:center;margin:4px 0',title,box);el('div','font-size:14px;opacity:.85;text-align:center;margin-bottom:8px;line-height:1.4',sub,box);}
var BT='border-radius:12px;border:2px solid rgba(255,255,255,.25);color:#fff;cursor:pointer;touch-action:manipulation;padding:0;';
function game(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var f=function(box,done){if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}
    var g=last={dead:false,won:false,tm:[]};
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r68force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  f.roomId=id;f.isR68=true;f.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=f;(C.r68games=C.r68games||{})[id]=f;C.feats=C.feats||[];C.feats.push('r68:attic:'+key);reg(key,id);
}
function feat(k,room){C.feats=C.feats||[];C.feats.push('r68:attic:'+k);reg(k,room);}
var RB={hall:[-2.65,2.65,-39.65,-36.35],obs:[3.35,11.65,-45.65,-42.35],loft:[-2.65,2.65,-51.65,-46.35],main:[-2.65,2.65,-45.65,-40.35],genizah:[3.35,11.65,-41.65,-36.35],store:[-11.65,-3.35,-45.65,-36.35],roof:[6,11.65,-51.65,-46.35]};

/* 1. אולם הכניסה: "ריבועי הנרות" - נונוגרם 5x5 */
game('attic_hall','nono',function(box,g){
  head(box,'🕯️ ריבועי הנרות','המספרים ליד כל שורה ועמודה אומרים כמה ריבועים רצופים מלאים יש בה, לפי הסדר. לחצו על ריבוע כדי למלא או לרוקן אותו. כשכל המספרים מתאימים - הדלת נפתחת.');
  var stat=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:22px;margin-bottom:4px',null,box);
  var N=5,sol,rowC,colC,cur,cells=[],r,c;
  function runs(a){var o=[],n=0;for(var i=0;i<a.length;i++){if(a[i])n++;else if(n){o.push(n);n=0;}}if(n)o.push(n);return o.length?o:[0];}
  function same(a,b){return a.join(',')===b.join(',');}
  function col(m,j){var o=[];for(var i=0;i<N;i++)o.push(m[i][j]);return o;}
  function gen(){var t,k;do{sol=[];k=0;for(var i=0;i<N;i++){sol.push([]);for(var j=0;j<N;j++){var v=Math.random()<.55?1:0;sol[i].push(v);k+=v;}}}while(k<9||k>18);
    rowC=sol.map(runs);colC=[];for(var j=0;j<N;j++)colC.push(runs(col(sol,j)));
    cur=[];for(var i2=0;i2<N;i2++)cur.push([0,0,0,0,0]);}
  var wrap=el('div','direction:ltr;display:grid;grid-template-columns:54px repeat(5,40px);grid-template-rows:auto repeat(5,40px);gap:3px;margin:6px auto;width:fit-content;padding:8px;border-radius:14px;background:#3a2a1a;align-items:center',null,box);
  var chead=[],rhead=[];
  function build(){wrap.textContent='';cells=[];el('div','',null,wrap);
    for(c=0;c<N;c++)chead[c]=el('div','color:#ffe9b0;font-size:15px;font-weight:bold;text-align:center;line-height:1.15;white-space:pre',colC[c].join('\n'),wrap);
    for(r=0;r<N;r++){rhead[r]=el('div','color:#ffe9b0;font-size:15px;font-weight:bold;text-align:right;padding-right:6px',rowC[r].join(' '),wrap);
      cells.push([]);for(c=0;c<N;c++){(function(i,j){var b=el('button',BT+'width:40px;height:40px;font-size:20px;background:#2a2a4a',null,wrap);b.onclick=function(){tap(i,j);};cells[i].push(b);})(r,c);}}
    paint();}
  function ok(){for(var i=0;i<N;i++){if(!same(runs(cur[i]),rowC[i]))return false;}for(var j=0;j<N;j++){if(!same(runs(col(cur,j)),colC[j]))return false;}return true;}
  function paint(){var n=0;for(var i=0;i<N;i++){var rd=same(runs(cur[i]),rowC[i]);rhead[i].style.opacity=rd?.5:1;for(var j=0;j<N;j++){cells[i][j].textContent=cur[i][j]?'🕯️':'';cells[i][j].style.background=cur[i][j]?'#8a6a10':'#2a2a4a';n+=cur[i][j];}}
    for(var j2=0;j2<N;j2++)chead[j2].style.opacity=same(runs(col(cur,j2)),colC[j2])?.5:1;
    stat.textContent='נרות על הלוח: '+n;}
  function tap(i,j){if(g.won)return;cur[i][j]^=1;tone(300+j*60,.05,'triangle',.04);paint();if(ok()){C.sfx('ok');g.win('כל הנרות במקומם. הדלת נפתחת.');}}
  gen();build();
  var rs=el('button',BT+'display:block;margin:6px auto;padding:8px 22px;min-height:48px;font-size:15px;background:#6a3a2a','לוח חדש',box);rs.onclick=function(){if(g.won)return;gen();build();};
  g.solve=function(){for(var i=0;i<N;i++)for(var j=0;j<N;j++)cur[i][j]=sol[i][j];paint();if(!g.won)g.win('כל הנרות במקומם. הדלת נפתחת.');};
});

/* 2. המצפה: "אותלו הינשוף" - היפוך דיסקיות 6x6 מול ינשוף */
game('attic_obs','reversi',function(box,g){
  head(box,'🦉 אותלו הינשוף','הנרות שלכם (🕯️) מול הינשוף (🦉). לחצו על משבצת עם נקודה: כל שורה של דיסקיות הינשוף שנמצאת בין הנר החדש לנר שלכם הופכת לשלכם. כשהלוח מלא או שאין מהלכים - מי שיש לו יותר דיסקיות מנצח.');
  var stat=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:22px;margin-bottom:4px',null,box);
  var N=6,b,over=false,lock=false,btn=[],i,j,D=[[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]];
  var grid=el('div','direction:ltr;display:grid;grid-template-columns:repeat(6,40px);gap:3px;margin:6px auto;width:fit-content;padding:8px;border-radius:14px;background:#1f4a2a',null,box);
  for(i=0;i<N;i++)for(j=0;j<N;j++){(function(r,c){var e=el('button',BT+'width:40px;height:40px;font-size:18px;background:#2f6a3a',null,grid);e.onclick=function(){tap(r,c);};btn.push(e);})(i,j);}
  function fl(bd,r,c,p){var out=[];if(bd[r][c])return out;D.forEach(function(d){var t=[],y=r+d[0],x=c+d[1];while(y>=0&&y<N&&x>=0&&x<N&&bd[y][x]===-p){t.push([y,x]);y+=d[0];x+=d[1];}
    if(t.length&&y>=0&&y<N&&x>=0&&x<N&&bd[y][x]===p)out=out.concat(t);});return out;}
  function legal(bd,p){var o=[];for(var r=0;r<N;r++)for(var c=0;c<N;c++){var f=fl(bd,r,c,p);if(f.length)o.push([r,c,f]);}return o;}
  function cnt(p){var n=0;for(var r=0;r<N;r++)for(var c=0;c<N;c++)if(b[r][c]===p)n++;return n;}
  function put(r,c,p,f){b[r][c]=p;f.forEach(function(q){b[q[0]][q[1]]=p;});}
  function paint(){var lm=(!over&&!lock)?legal(b,1):[];
    for(var r=0;r<N;r++)for(var c=0;c<N;c++){var e=btn[r*N+c],v=b[r][c],isL=lm.some(function(m){return m[0]===r&&m[1]===c;});e.textContent=v===1?'🕯️':v===-1?'🦉':isL?'•':'';e.style.background=v?'#2f6a3a':isL?'#3f8a4a':'#2f6a3a';}
    stat.textContent=over?'':(lock?'הינשוף חושב...':'תורכם')+'   🕯️ '+cnt(1)+'  🦉 '+cnt(-1);}
  function reset(){b=[];for(var r=0;r<N;r++){b.push([0,0,0,0,0,0]);}b[2][2]=-1;b[2][3]=1;b[3][2]=1;b[3][3]=-1;over=false;lock=false;paint();}
  function end(){over=true;paint();var a=cnt(1),o=cnt(-1);
    if(a>o){C.sfx('ok');g.win('ניצחתם את הינשוף '+a+' מול '+o+'. הדלת נפתחת.');}
    else{C.sfx('bad');stat.textContent=(a===o?'תיקו':'הינשוף ניצח')+' ('+a+':'+o+'). מתחילים מחדש...';g.tm.push(setTimeout(function(){if(!g.dead)reset();},1800));}}
  function after(){var mine=legal(b,1);if(mine.length){lock=false;paint();return;}
    var ow=legal(b,-1);if(!ow.length){end();return;}stat.textContent='אין לכם מהלך. הינשוף משחק שוב.';lock=true;g.tm.push(setTimeout(owl,800));}
  function owl(){if(g.dead||over)return;var m=legal(b,-1);if(!m.length){if(!legal(b,1).length){end();return;}lock=false;paint();return;}
    var pick=m[Math.floor(Math.random()*m.length)];if(Math.random()<.5){m.forEach(function(x){if(x[2].length>pick[2].length)pick=x;});}
    put(pick[0],pick[1],-1,pick[2]);tone(240,.1,'sawtooth',.03);
    if(!legal(b,1).length&&!legal(b,-1).length){end();return;}after();}
  function tap(r,c){if(g.won||over||lock)return;var f=fl(b,r,c,1);if(!f.length){C.sfx('bad');return;}
    put(r,c,1,f);tone(320+cnt(1)*12,.07,'triangle',.04);lock=true;paint();
    if(!legal(b,1).length&&!legal(b,-1).length){end();return;}
    g.tm.push(setTimeout(owl,700));}
  var rs=el('button',BT+'display:block;margin:6px auto;padding:8px 22px;min-height:48px;font-size:15px;background:#6a3a2a','מחדש',box);rs.onclick=function(){if(g.won)return;reset();};
  reset();
  g.solve=function(){g.win('ניצחתם את הינשוף. הדלת נפתחת.');};
});

/* 3. אולם הכניסה: שועל ממולא על מעמד */
(function(){
  var g=grp(1.6,0,-36.62,2.9),wd=M(0x4a3018,.8),fr=M(0xc0602a,.95),wh=M(0xf2e8d8,.95),bk=M(0x1a1410,.6),gl=new T.MeshBasicMaterial({color:0xffc040});
  bx(g,.9,.07,.4,wd,0,.035,0);
  var bd=grp(0,.07,0,0,g);
  sp(bd,.26,.13,.12,fr,0,.28,0);sp(bd,.09,.12,.09,wh,.18,.3,0);
  [[.14,.07],[.14,-.07],[-.14,.07],[-.14,-.07]].forEach(function(p){cy(bd,.022,.2,fr,p[0],.1,p[1]);cy(bd,.024,.03,bk,p[0],.015,p[1]);});
  var hd=grp(.3,.43,0,0,bd);sp(hd,.1,.08,.08,fr,0,0,0);sp(hd,.07,.035,.045,wh,.08,-.03,0);sp(hd,.012,.012,.012,bk,.15,-.02,0);
  var e1=bx(hd,.035,.1,.015,fr,-.03,.11,.04,[0,0,.2]),e2=bx(hd,.035,.1,.015,fr,-.03,.11,-.04,[0,0,.2]);
  sp(hd,.012,.012,.012,gl,.07,.03,.045);sp(hd,.012,.012,.012,gl,.07,.03,-.045);
  var tl=grp(-.24,.3,0,0,bd);sp(tl,.2,.07,.06,fr,-.14,0,0);sp(tl,.07,.06,.06,wh,-.3,0,0);
  var k0=-9,lt=0;
  C.items.a68_fox=function(){k0=now();C.sfx('chat');C.toast('🦊 שועל ממולא על מעמד. הוא עומד בתנוחה מרשימה מאז הסבא-רבא, ולפי הברק בעיניים גם הוא לא לגמרי משוכנע שהוא ממולא.');tone(700,.1,'square',.025);tone(520,.15,'square',.025,.1);};
  hit('a68_fox',1.6,.5,-36.62,.5);
  ANI.push(function(t){if(!inRoom(RB.hall))return;var e=(now()-k0)/1400;
    tl.rotation.y=e>=0&&e<1?Math.sin(e*PI*5)*.5*(1-e):0;hd.rotation.y=e>=0&&e<1?Math.sin(e*PI*2)*.5:0;});
  feat('fox','attic_hall');
})();

/* 4. הגניזה: עץ בונסאי עם עלים נושרים */
(function(){
  var g=grp(5.1,0,-40.35,0),cl=M(0x7a3a28,.8),tr=M(0x4a3020,.9),lf=M(0x4a9a3a,.7),ls=M(0x6ab04a,.7),sd=M(0x8a6a3a,.8);
  bx(g,.6,.05,.4,sd,0,.025,0);bx(g,.5,.5,.32,M(0x6a4a28,.8),0,.3,0);
  cy(g,.2,.1,cl,0,.6,0);
  cy(g,.03,.28,tr,0,.78,0,[0,0,.12]);cy(g,.02,.2,tr,.07,.98,0,[0,0,-.7]);cy(g,.018,.18,tr,-.07,.94,0,[0,0,.8]);
  sp(g,.17,.07,.15,lf,.0,1.05,0);sp(g,.13,.06,.12,ls,.15,1.0,0);sp(g,.12,.06,.1,lf,-.15,.98,.03);sp(g,.1,.05,.09,ls,.04,1.12,-.02);
  var LG=new T.PlaneGeometry(.04,.025),LM=new T.MeshBasicMaterial({color:0x7ab84a,side:T.DoubleSide}),lv=[],N=5,i;
  for(i=0;i<N;i++){var m=new T.Mesh(LG,LM);m.visible=false;g.add(m);lv.push(m);}
  var k0=-9,lt=0;
  C.items.a68_bonsai=function(){k0=now();C.sfx('chat');C.toast('🌳 עץ בונסאי על שולחן קטן. הגניזאי גזם אותו עלה אחר עלה במשך שלושים שנה, ועכשיו הוא בגובה של כוס תה.');tone(880,.15,'sine',.03);tone(1100,.25,'sine',.025,.1);};
  hit('a68_bonsai',5.1,.8,-40.35,.5);
  ANI.push(function(t){if(!inRoom(RB.genizah))return;var e=(now()-k0)/3000;
    for(var j=0;j<N;j++){var m=lv[j];if(e<0||e>=1){if(m.visible)m.visible=false;continue;}
      var u=Math.min(1,Math.max(0,e*1.3-j*.12));if(u<=0||u>=1){m.visible=false;continue;}
      m.visible=true;m.position.set(Math.sin(u*5+j*2)*.14+(j-2)*.05,1.05-u*1.0,Math.cos(u*4+j)*.1);m.rotation.set(u*6+j,u*4,u*3);}});
  feat('bonsai','attic_genizah');
})();

/* 5. לול היונים: פרגוד מקופל עם ציור */
(function(){
  var g=grp(1.8,0,-46.64,PI),wd=M(0x5a3a1e,.8),i;
  var tx=C.canvasTex(256,256,function(x,w,h){var gr=x.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#1a2a5a');gr.addColorStop(1,'#d89a50');x.fillStyle=gr;x.fillRect(0,0,w,h);
    x.fillStyle='#ffe9a0';x.beginPath();x.arc(170,70,22,0,7);x.fill();x.fillStyle='#2a1a2a';
    x.beginPath();x.moveTo(0,h);x.lineTo(0,170);x.lineTo(60,130);x.lineTo(110,160);x.lineTo(170,110);x.lineTo(256,170);x.lineTo(256,h);x.fill();
    x.strokeStyle='#2a1a2a';x.lineWidth=3;x.beginPath();x.moveTo(60,70);x.quadraticCurveTo(70,58,82,70);x.moveTo(100,50);x.quadraticCurveTo(110,38,122,50);x.stroke();});
  var pm=new T.MeshStandardMaterial({map:tx,roughness:.9});
  var pos=[[-.45,.3],[0,-.3],[.45,.3]],pn=[];
  for(i=0;i<3;i++){var pg=grp(pos[i][0],0,0,pos[i][1],g);bx(pg,.5,1.5,.03,wd,0,.85,0);var p=new T.Mesh(new T.PlaneGeometry(.4,1.3),pm);p.position.set(0,.85,.017);pg.add(p);pn.push(pg);var p2=new T.Mesh(new T.PlaneGeometry(.4,1.3),pm);p2.position.set(0,.85,-.017);p2.rotation.y=PI;pg.add(p2);}
  var k0=-9;
  C.items.a68_screen=function(){k0=now();C.sfx('chat');C.toast('🖼️ פרגוד מתקפל עם נוף של ירח מעל הרים. מאחוריו היו מחליפים בגדים, ומולו היו מנסים לנחש מי זה.');tone(330,.12,'triangle',.035);tone(440,.12,'triangle',.035,.1);};
  hit('a68_screen',1.8,.9,-46.64,.55);
  ANI.push(function(t){if(!inRoom(RB.loft))return;var e=(now()-k0)/1500,s=e>=0&&e<1?Math.sin(e*PI)*.25:0;
    pn[0].rotation.y=pos[0][1]-s;pn[1].rotation.y=pos[1][1]+s*1.6;pn[2].rotation.y=pos[2][1]-s;});
  feat('screen','attic_loft');
})();

/* 6. המצפה: מנורת עמידה עם אהיל מהבהב */
(function(){
  var g=grp(3.9,0,-45.2,0),br=M(0xb08a30,.35,.6),wd=M(0x3a2a1a,.7);
  cy(g,.14,.03,br,0,.015,0);cy(g,.015,1.35,br,0,.7,0);
  var sh=new T.MeshStandardMaterial({color:0xf2d890,roughness:.9,emissive:0xffb040,emissiveIntensity:.5,side:T.DoubleSide});
  var cn=new T.CylinderGeometry(.14,.24,.3,12,1,true),sm=mesh(g,cn,sh,0,1.55,0);
  var bl=new T.MeshBasicMaterial({color:0xfff0b0});sp(g,.045,.045,.045,bl,0,1.5,0);
  var k0=-9,lt=0,on=true;
  C.items.a68_floorlamp=function(){on=!on;k0=now();C.sfx('chat');C.toast(on?'💡 מנורת עמידה עם אהיל בד. נדלקה בחזרה, וכל הקורי עכביש שעל האהיל קיבלו אזהרה מוקדמת.':'💡 מנורת עמידה. כבתה. אפשר לשמוע את העכבישים נושמים לרווחה.');tone(on?900:500,.08,'square',.03);};
  hit('a68_floorlamp',3.9,1.1,-45.2,.4);
  ANI.push(function(t){if(!inRoom(RB.obs))return;var f=on?(.5+.12*Math.sin(t*9)*Math.sin(t*3.1)):.02;
    if((now()-k0)<400)f*=.5+.5*Math.sin((now()-k0)*.05);sh.emissiveIntensity=f;bl.color.setHex(on?0xfff0b0:0x4a4030);});
  feat('floorlamp','attic_obs');
})();

}catch(e){console.warn('r68_attic',e);}
});
