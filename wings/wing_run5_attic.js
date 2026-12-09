/* wing_run5_attic: ריצה 5, שדרוגים בעליית הגג. קובץ עצמאי; חומרים וגיאומטריה משותפים, בלי אורות ובלי צללים. */
addWing('run5_attic',function(C){
var T=C.THREE,scene=C.scene,FY=7.2;
C.feat=C.feat||[];C.feats=C.feats||[];
function reg(k,room){C.feat['attic_r5_'+k]=room;C.feats.push('run5:attic-'+k);}
function inv(){var m=C.me;m.inv=m.inv||{};return m.inv;}
function once(flag,pts,msg){var I=inv();if(I[flag])return false;I[flag]=1;C.me.pts=(C.me.pts||0)+pts;C.saveMe();C.refreshAll();C.sfx('ok');C.toast(msg+' +'+pts+' נק׳');return true;}
var G=new T.Group();G.name='r5attic';scene.add(G);var HITS=[],ANIM=[];
var GB=new T.BoxGeometry(1,1,1),GS=new T.SphereGeometry(1,10,7),GC=new T.CylinderGeometry(1,1,1,10),GP=new T.PlaneGeometry(1,1);
var MC={};function mt(hex,r){var k=hex+'_'+(r==null?.8:r);return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:hex,roughness:r==null?.8:r}));}
var MB={};function mb(hex){return MB[hex]||(MB[hex]=new T.MeshBasicMaterial({color:hex}));}
function mesh(g,hex,x,y,z,sx,sy,sz,par,basic){var m=new T.Mesh(g,basic?mb(hex):mt(hex));m.position.set(x,y,z);m.scale.set(sx,sy,sz);(par||G).add(m);return m;}
function B(hex,x,y,z,w,h,d,par){return mesh(GB,hex,x,y,z,w,h,d,par);}
function S(hex,x,y,z,rx,ry,rz,par,bs){return mesh(GS,hex,x,y,z,rx,ry,rz,par,bs);}
function Cy(hex,x,y,z,r,h,par){return mesh(GC,hex,x,y,z,r,h,r,par);}
function hit(item,x,y,z,r){var h;C.atY(FY,function(){h=C.mkHit(item,x,y,z,r);});HITS.push(h);return h;}
function lbl(txt,w,h,x,y,z,ry,fs0){
  var t=C.canvasTex(512,Math.round(512*h/w),function(c,cw,ch){c.fillStyle='#2a1a0e';c.fillRect(0,0,cw,ch);c.strokeStyle='#d8a64a';c.lineWidth=6;c.strokeRect(6,6,cw-12,ch-12);
    c.fillStyle='#ffe9b0';c.textAlign='center';c.textBaseline='middle';var fs=fs0||46,ls=txt.split('\n');c.font='bold '+fs+'px Arial, sans-serif';
    ls.forEach(function(l){while(c.measureText(l).width>cw-50&&fs>16){fs-=2;c.font='bold '+fs+'px Arial, sans-serif';}});
    ls.forEach(function(l,i){c.fillText(l,cw/2,ch/2+(i-(ls.length-1)/2)*fs*1.15);});});
  var m=new T.Mesh(GP,new T.MeshStandardMaterial({map:t,roughness:.7}));m.scale.set(w,h,1);m.position.set(x,y,z);m.rotation.y=ry||0;G.add(m);return m;}
var AC=null;
function tone(f,d,ty){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain();o.type=ty||'triangle';o.frequency.value=f;g.gain.value=.1;o.connect(g);g.connect(AC.destination);o.start();g.gain.exponentialRampToValueAtTime(.001,AC.currentTime+(d||.25));o.stop(AC.currentTime+(d||.25)+.02);}catch(e){}}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function gameHead(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);return el('div','font-size:14px;opacity:.9;margin:0 0 8px;text-align:center;line-height:1.4',ins,box);}
function defGame(id,fn){
  if(C.roomGames[id])return false;
  var f=function(box,done){var g={dead:false,won:false,tm:[]};f.last=g;
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    fn(box,g);};
  f.roomId=id;f.solveForTest=function(box){if(f.last&&f.last.solve)f.last.solve(box);};C.roomGames[id]=f;return true;}
function safe(name,fn){try{fn();}catch(e){console.error('run5_attic '+name,e);}}

/* ===== 1. גרם המדרגות: משחק "המדרגות החורקות" ===== */
safe('stairs-game',function(){
if(defGame('attic_stairs',function(box,g){
  var N=10,creak={},pos=0,i,tries=0;
  var info=gameHead(box,'🪜 המדרגות החורקות','עלו לראש המדרגות בלי להעיר את הינשוף. בכל צעד מותר לעלות מדרגה אחת או שתיים. מדרגה 🪵 חורקת: דריכה עליה מחזירה אתכם למטה.');
  var cands=[2,3,4,5,6,7,8,9].sort(function(){return Math.random()-.5;});
  cands.forEach(function(s){if(Object.keys(creak).length>=4)return;if(!creak[s-1]&&!creak[s+1])creak[s]=1;});
  var col=el('div','display:flex;flex-direction:column-reverse;gap:5px;max-width:260px;margin:0 auto',null,box),bs=[];
  for(i=0;i<=N;i++)(function(i){var b=el('button','min-height:40px;border-radius:8px;border:2px solid #8a6a3a;background:#3a2a18;color:#ffe9b0;font-size:18px;touch-action:manipulation;cursor:pointer;margin-inline-start:'+(i*12)+'px',null,col);b.onclick=function(){step(i);};bs.push(b);})(i);
  function draw(){bs.forEach(function(b,k){b.textContent=(k===pos?'🧍 ':'')+(k===0?'רצפה':k===N?'ראש המדרגות 🏆':'מדרגה '+k)+(creak[k]?' 🪵':'');b.style.background=k===pos?'#6a4a1e':'#3a2a18';});}
  function step(k){if(g.won)return;var d=k-pos;if(d<1||d>2){info.textContent='אפשר לעלות רק מדרגה אחת או שתיים בכל צעד.';return;}
    if(creak[k]){pos=0;tries++;C.sfx('bad');tone(130,.35,'sawtooth');info.textContent='קרררק! הינשוף התעורר. חוזרים למטה ('+tries+' ניסיונות).';draw();return;}
    pos=k;tone(300+k*40,.12);draw();if(pos===N){info.textContent='הגעתם למעלה בשקט.';g.win('עלו במדרגות בלי לחרוק.');}}
  draw();
  g.solve=function(){pos=0;while(pos<N){var n=creak[pos+2]||pos+2>N?pos+1:pos+2;step(n);}};
}))reg('stairs_game','attic_stairs');
});

/* ===== 2. המחבוא: משחק "נרות המקבים" (כבה־דלק 3x3) ===== */
safe('secret-game',function(){
if(defGame('attic_secret',function(box,g){
  var st=[1,1,1,1,1,1,1,1,1],presses=[],i,moves=0;
  var info=gameHead(box,'🕯️ נרות המקבים','הדליקו את כל תשעת הנרות. לחיצה על נר הופכת אותו ואת שכניו (למעלה, למטה, ימין ושמאל): דלוק נכבה וכבוי נדלק.');
  var grid=el('div','display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;max-width:230px;margin:0 auto;direction:ltr',null,box),bs=[];
  function flip(p){var r=Math.floor(p/3),c=p%3;[[0,0],[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){var rr=r+d[0],cc=c+d[1];if(rr>=0&&rr<3&&cc>=0&&cc<3)st[rr*3+cc]^=1;});}
  function all(){return st.every(function(v){return v;});}
  while(all()||presses.length<4){presses=[];st=[1,1,1,1,1,1,1,1,1];for(i=0;i<9;i++)if(Math.random()<.5){presses.push(i);flip(i);}}
  for(i=0;i<9;i++)(function(i){var b=el('button','min-height:64px;border-radius:12px;border:2px solid #8a6a3a;font-size:30px;touch-action:manipulation;cursor:pointer',null,grid);b.onclick=function(){press(i);};bs.push(b);})(i);
  function draw(){bs.forEach(function(b,k){b.textContent=st[k]?'🕯️':'';b.style.background=st[k]?'#6a4a1e':'#14102a';});}
  function press(p){if(g.won)return;moves++;flip(p);tone(280+p*35,.12);draw();info.textContent='לחיצות: '+moves;if(all()){info.textContent='כל הנרות דולקים!';g.win('נרות המקבים הודלקו.');}}
  draw();
  g.solve=function(){presses.slice().forEach(function(p){if(!g.won)press(p);});};
}))reg('secret_game','attic_secret');
});

/* ===== 3. אולם הכניסה: שעון מעורר על שידה ===== */
safe('alarm',function(){
  var x=-2.2,z=-39.25,y=FY;
  B(0x5a3a1e,x,y+.3,z,.5,.6,.4);B(0x6a4a2a,x,y+.62,z,.56,.05,.46);
  var c=new T.Group();c.position.set(x,y+.82,z);G.add(c);
  Cy(0xc9a24a,0,0,0,.14,.06,c).rotation.x=Math.PI/2;
  S(0xf4ead0,0,0,.035,.12,.12,.01,c);B(0x111111,0,.04,.05,.012,.08,.005,c);B(0x111111,.03,0,.05,.06,.01,.005,c).rotation.z=.4;
  var bl=S(0xc9a24a,-.08,.14,0,.045,.035,.02,c),br=S(0xc9a24a,.08,.14,0,.045,.035,.02,c);
  var u=0;C.items.at5_alarm=function(){u=2;C.sfx('pick');tone(1400,.08,'square');setTimeout(function(){tone(1400,.08,'square');},120);setTimeout(function(){tone(1400,.08,'square');},240);
    if(!once('at5_alarm',5,'⏰ ברררררינג! השעון עצר בדיוק בשעת אור הנרות. מי שכיוון אותו קם הרבה לפני כולם.'))C.toast('⏰ ברררר! השעון מצלצל בלי להיעצר.');};
  hit('at5_alarm',x,1.1,z,.4);
  ANIM.push(function(t){if(u>0){u-=.025;var s=Math.sin(t*40)*.06*Math.min(1,u);bl.position.y=.14+s;br.position.y=.14-s;c.rotation.z=Math.sin(t*36)*.05*Math.min(1,u);}});
  reg('alarm_clock','attic_hall');
});

/* ===== 4. המחסן: ינשוף עץ על ארגז, הראש מסתובב ===== */
safe('owl',function(){
  var x=-10.9,z=-40.6,y=FY;
  B(0x6a4a2a,x,y+.35,z,.6,.7,.6);
  var o=new T.Group();o.position.set(x,y+.7,z);G.add(o);
  S(0x8a6a44,0,.2,0,.17,.22,.13,o);var hd=new T.Group();hd.position.set(0,.5,0);o.add(hd);
  S(0x9a7a54,0,0,0,.13,.11,.11,hd);S(0xffe9b0,-.06,.02,.09,.04,.04,.015,hd);S(0xffe9b0,.06,.02,.09,.04,.04,.015,hd);
  S(0x111111,-.06,.02,.105,.018,.018,.01,hd);S(0x111111,.06,.02,.105,.018,.018,.01,hd);S(0xd8a64a,0,-.03,.11,.02,.03,.02,hd);
  B(0x7a5a34,-.09,.12,0,.04,.07,.04,hd);B(0x7a5a34,.09,.12,0,.04,.07,.04,hd);
  lbl('ינשוף השומר',.5,.14,x+.32,y+.45,z,Math.PI/2,34);
  var u=0;C.items.at5_owl=function(){u=2.5;C.sfx('chat');tone(330,.3,'sine');setTimeout(function(){tone(260,.4,'sine');},320);C.toast('🦉 הו־הו. הראש מסתובב עד הסוף. הינשוף השומר מציץ לראות אם נשארתם עד הבוקר.');};
  hit('at5_owl',x,1.2,z,.45);
  ANIM.push(function(t){hd.rotation.y=u>0?Math.sin(t*6)*1.6*Math.min(1,u):Math.sin(t*.7)*.25;if(u>0)u-=.02;});
  reg('wooden_owl','attic_store');
});

/* ===== 5. הגניזה: מגילה פרושה על כן קריאה ===== */
safe('scroll',function(){
  var x=10.9,z=-38.9,y=FY;
  [[-.3],[.3]].forEach(function(p){B(0x4a2e18,x,y+.5,z+p[0],.06,1,.06);});
  var tb=B(0x5a3a1e,x-.05,y+1.0,z,.35,.04,.9);tb.rotation.z=.4;
  var sc=new T.Group();sc.position.set(x-.06,y+1.06,z);sc.rotation.z=.4;G.add(sc);
  var pg=B(0xeadfbd,0,.03,0,.3,.01,.65,sc);Cy(0x6a4a2a,0,.04,-.34,.025,.14,sc).rotation.x=Math.PI/2;Cy(0x6a4a2a,0,.04,.34,.025,.14,sc).rotation.x=Math.PI/2;
  for(var i=0;i<5;i++)B(0x2a2018,0,.04,-.22+i*.11,.2,.004,.02,sc);
  var u=0,k=0;C.items.at5_scroll=function(){u=1.6;C.sfx('pick');tone(520,.1);k=(k+1)%3;
    C.toast(['📜 המגילה מתגלגלת קצת: "בימים ההם בזמן הזה". הכתב דהוי אבל קריא.','📜 מישהו סימן בעיפרון: "כאן עצרתי לקרוא".','📜 הגליון יבש וחם. הוא מחכה שמישהו יקרא אותו בקול.'][k]);};
  hit('at5_scroll',x,1.2,z,.55);
  ANIM.push(function(t){if(u>0){u-=.02;pg.scale.z=.65*(1+Math.sin(t*14)*.06*Math.min(1,u));pg.rotation.x=Math.sin(t*10)*.06*Math.min(1,u);}});
  reg('reading_scroll','attic_genizah');
});

/* ===== 6. המצפה: עציץ פעמוניות ליד החלון ===== */
safe('bluebell',function(){
  var x=5.0,z=-45.2,y=FY;
  Cy(0x8a4a2a,x,y+.2,z,.2,.4);
  var p=new T.Group();p.position.set(x,y+.4,z);G.add(p);var bells=[];
  for(var i=0;i<4;i++){var a=i*1.6,st=B(0x3a7a3a,Math.cos(a)*.07,.3,Math.sin(a)*.07,.02,.6,.02,p);st.rotation.z=Math.cos(a)*.25;st.rotation.x=Math.sin(a)*.25;
    var bl=S(0x6a8aea,Math.cos(a)*.17,.6,Math.sin(a)*.17,.045,.06,.045,p);bells.push(bl);S(0xdde8ff,Math.cos(a)*.17,.55,Math.sin(a)*.17,.02,.02,.02,p);}
  var u=0;C.items.at5_bluebell=function(){u=2;C.sfx('chat');tone(1200,.2,'sine');setTimeout(function(){tone(1500,.25,'sine');},150);C.toast('🔔 פעמוניות כחולות מצלצלות בשקט. הן גדלות דווקא כאן, ליד חלון המצפה, בלי שמישהו משקה אותן.');};
  hit('at5_bluebell',x,.8,z,.45);
  ANIM.push(function(t){p.rotation.z=Math.sin(t*1.3)*.04+(u>0?Math.sin(t*14)*.1*Math.min(1,u):0);p.rotation.x=Math.cos(t*1.1)*.03;if(u>0)u-=.025;});
  reg('bluebell_pot','attic_obs');
});

/* ===== 7. המחבוא: חנוכיית זהב קטנה על כן ===== */
safe('menorah',function(){
  var x=-7.5,z=-51.1,y=FY;
  Cy(0x4a2e18,x,y+.4,z,.3,.8);Cy(0x6a4a2a,x,y+.82,z,.34,.04);
  B(0xc9a24a,x,y+.95,z,1.0,.05,.12);Cy(0xc9a24a,x,y+.88,z,.06,.14);
  var fl=[];
  for(var i=0;i<9;i++){var cx=x-.46+i*.115;B(0xf4ead0,cx,y+1.05,z,.03,.14,.03);
    var f=S(i===4?0xffd24a:0xffb030,cx,y+1.17,z,.022,.04,.022,null,true);f.userData.i=i;fl.push(f);}
  var u=0;C.items.at5_menorah=function(){u=2;C.sfx('ok');tone(660,.2);setTimeout(function(){tone(880,.3);},180);
    if(!once('at5_menorah',10,'🕎 חנוכיית זהב קטנה במחבוא. תשע להבות, וכולן דולקות בלי שמן. כמו אז.'))C.toast('🕎 הלהבות מרצדות בשקט. חנוכיה זו מעולם לא כבתה.');};
  hit('at5_menorah',x,1.15,z,.7);
  ANIM.push(function(t){for(var i=0;i<9;i++){var f=fl[i],s=1+Math.sin(t*9+i*1.7)*.18+(u>0?Math.sin(t*20+i)*.2*Math.min(1,u):0);f.scale.set(.022*s,.04*(1+(s-1)*1.5),.022*s);}if(u>0)u-=.02;});
  reg('gold_menorah','attic_secret');
});

var CAM=null,spy=new T.Mesh(GP,new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));spy.scale.set(.01,.01,1);spy.frustumCulled=false;spy.onBeforeRender=function(r,sc,cam){CAM=cam;};scene.add(spy);spy.position.set(0,-50,0);
C.winAnim.push(function(t){var cam=CAM;if(!cam)return;
  var up=cam.position.y>4.5&&cam.position.y<15&&cam.position.z<-34.05;
  if(G.visible!==up){G.visible=up;HITS.forEach(function(h){h.visible=up;});}
  if(!up)return;for(var i=0;i<ANIM.length;i++)ANIM[i](t);});
});
