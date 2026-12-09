addWing('r9_attic', function(C){
try{
/* ריצה 9: עליית הגג. 2 משחקי חדר חדשים (אולם הכניסה, לול היונים) + 5 חפצים. קבוצה אחת נראית רק למעלה; אנימציה רק למעלה. */
var T=C.THREE,FY=7.2,PI=Math.PI;
C.roomGames=C.roomGames||{};C.feats=C.feats||[];
function F(s){C.feats.push('r9:attic:'+s);}
var G=new T.Group();G.position.set(0,FY,0);C.scene.add(G);G.visible=false;
var HITS=[],ANI=[];
var MC={};function M(c,r,m,o){var k=c+'_'+r+'_'+(m||0)+'_'+(o||0);return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:c,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6);
function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);p.add(o);return o;}
function grp(x,y,z,ry){var g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry||0;G.add(g);return g;}
function ihit(item,x,y,z,r){var h;C.atY(FY,function(){h=C.mkHit(item,x,y,z,r);});h.visible=false;HITS.push(h);return h;}
var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
function item(key,x,y,z,r,msgs,fn){C.items[key]=function(){say(key,msgs);C.sfx('pick');if(fn)fn();};ihit(key,x,y,z,r);}
function blip(a,b,d){try{if(typeof tone==='function'){tone(a,d||.12,'sine',.05,0);tone(b,d||.12,'sine',.04,.08);}}catch(e){}}
function now(){return performance.now();}
var CAM=null,spy=new T.Mesh(new T.PlaneGeometry(.01,.01),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));spy.frustumCulled=false;spy.onBeforeRender=function(r,s,cam){CAM=cam;};C.scene.add(spy);spy.position.set(0,-50,0);
C.winAnim.push(function(t){
  if(!CAM)return;var up=CAM.position.y>4.5&&CAM.position.y<15&&CAM.position.z<-34.05;
  if(G.visible!==up){G.visible=up;HITS.forEach(function(h){h.visible=up;});}
  if(up)for(var i=0;i<ANI.length;i++)ANI[i](t);
});
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:20px;cursor:pointer;touch-action:manipulation;';
function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
function variant(id,slug,fn){var old=C.roomGames[id],last=null,cur=null;
  var nf=function(box,done){var g={dead:false,won:false};last&&(last.dead=true);last=g;
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
    if(old&&!C.r9force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  nf.roomId=id;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  nf.isR9=true;C.roomGames[id]=nf;F('game-'+slug);}

/* ===== משחקים ===== */
/* אולם הכניסה: קפיצת הצפרדעים. שלושה נרות ושלושה סביבונים מחליפים צדדים */
variant('attic_hall','frogs',function(box,g){
  head(box,'🕯️ החלפת צדדים','שלושה נרות 🕯️ בצד אחד ושלושה סביבונים 🌀 בצד השני. נרות זזים רק ימינה, סביבונים רק שמאלה, צעד אחד או קפיצה מעל אחד. החליפו בין הצדדים.');
  var START='LLL.RRR',GOAL='RRR.LLL',st=START.split(''),btn=[],msg=el('div','text-align:center;font-size:14px;min-height:20px;margin:6px 0',null,box);
  var row=el('div','display:flex;gap:5px;justify-content:center;direction:ltr',null,box);
  function moves(s){var o=[],i,d,n;for(i=0;i<7;i++){if(s[i]==='.')continue;d=s[i]==='L'?1:-1;
    for(n=1;n<=2;n++){var j=i+d*n;if(j<0||j>6)break;if(s[j]==='.'){if(n===1||s[i+d]!=='.'){o.push([i,j]);}break;}if(n===1&&s[j]===s[i])break;}}return o;}
  function paint(){st.forEach(function(c,i){var b=btn[i];b.textContent=c==='L'?'🕯️':c==='R'?'🌀':'';b.style.background=c==='L'?'rgba(255,200,60,.25)':c==='R'?'rgba(80,160,255,.25)':'rgba(255,255,255,.06)';});}
  function chk(){if(st.join('')===GOAL)setTimeout(function(){g.win('הנרות והסביבונים החליפו צדדים.');},g.fast?0:250);}
  function mv(i){if(g.dead)return;var s=st.join(''),m=moves(s).filter(function(x){return x[0]===i;})[0];
    if(!m){msg.textContent='החלק הזה תקוע כרגע.';C.sfx('bad');return;}
    st[m[1]]=st[i];st[i]='.';msg.textContent='';C.sfx('pick');paint();chk();
    if(st.join('')!==GOAL&&!moves(st.join('')).length)msg.textContent='כולם תקועים. לחצו "מההתחלה".';}
  for(var i=0;i<7;i++)(function(i){var b=el('button',BTN+'width:46px;height:56px;font-size:24px',null,row);btn.push(b);b.onclick=function(){mv(i);};})(i);
  var rs=el('button',BTN+'display:block;margin:10px auto 0;padding:0 18px;font-size:15px','מההתחלה',box);rs.onclick=function(){st=START.split('');msg.textContent='';paint();};
  paint();
  g.solve=function(){g.fast=true;var seen={},q=[[START,[]]],p;seen[START]=1;
    while(q.length){p=q.shift();if(p[0]===GOAL)break;moves(p[0]).forEach(function(m){var a=p[0].split('');a[m[1]]=a[m[0]];a[m[0]]='.';var k=a.join('');if(!seen[k]){seen[k]=1;q.push([k,p[1].concat([[m[0],m[1]]])]);}});}
    st=START.split('');p[1].forEach(function(m){st[m[1]]=st[m[0]];st[m[0]]='.';});paint();chk();};
});
/* לול היונים: ריבוע הביצים. סכום 15 בכל שורה, עמודה ואלכסון */
variant('attic_loft','eggsquare',function(box,g){
  head(box,'🥚 קן הביצים','בכל קן מספר ביצים מ-1 עד 9. הסכום בכל שורה, בכל עמודה ובשני האלכסונים חייב להיות 15. הקנים הזהובים נעולים. לחצו על שני קנים חופשיים כדי להחליף ביניהם.');
  var B=[[2,7,6],[9,5,1],[4,3,8]],k=Math.floor(Math.random()*4),i,j,t;
  for(;k>0;k--)B=[[B[2][0],B[1][0],B[0][0]],[B[2][1],B[1][1],B[0][1]],[B[2][2],B[1][2],B[0][2]]];
  if(Math.random()<.5)B=B.map(function(r){return r.slice().reverse();});
  var sol=[].concat(B[0],B[1],B[2]),cur=sol.slice(),free=shuf([0,1,2,3,4,5,6,7,8]).slice(0,4),vals;
  function ok(a){var L=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];return L.every(function(l){return a[l[0]]+a[l[1]]+a[l[2]]===15;});}
  do{vals=shuf(free.map(function(c){return sol[c];}));free.forEach(function(c,n){cur[c]=vals[n];});}while(ok(cur));
  var sel=-1,btn=[],msg=el('div','text-align:center;font-size:14px;min-height:20px;margin:6px 0',null,box);
  var grid=el('div','display:grid;grid-template-columns:repeat(3,66px);gap:6px;justify-content:center;direction:ltr',null,box);
  function paint(){cur.forEach(function(v,n){var b=btn[n],f=free.indexOf(n)>=0;b.textContent=v+' 🥚';b.style.background=f?(sel===n?'#8a6a30':'rgba(255,255,255,.12)'):'rgba(255,200,60,.28)';b.style.borderColor=sel===n?'#ffe9b0':'rgba(255,255,255,.25)';});}
  for(i=0;i<9;i++)(function(n){var b=el('button',BTN+'width:66px;height:62px;font-size:17px',null,grid);btn.push(b);
    b.onclick=function(){if(g.dead||free.indexOf(n)<0)return;C.sfx('pick');if(sel<0){sel=n;}else if(sel===n){sel=-1;}else{t=cur[sel];cur[sel]=cur[n];cur[n]=t;sel=-1;if(ok(cur)){paint();setTimeout(function(){g.win('כל השורות מסתכמות ל-15. היונים מרוצות.');},g.fast?0:250);return;}}paint();};})(i);
  paint();
  g.solve=function(){g.fast=true;cur=sol.slice();sel=-1;paint();setTimeout(function(){if(!g.won&&ok(cur))g.win('כל השורות מסתכמות ל-15.');},0);};
});

/* ===== חפצים ===== */
/* המחבוא: כדור שלג עם סביבון */
try{var g2=grp(-10.9,0,-47.4,PI/2),snow=[],shk=0;
  ad(g2,gB,M(0x5a3a22,.8),.7,.55,.4,0,.275,0);ad(g2,gC,M(0x7a4a2a,.6),.14,.05,.14,0,.58,0);
  var glm=new T.MeshStandardMaterial({color:0xcfe8ff,transparent:true,opacity:.28,roughness:.1});
  ad(g2,gS,glm,.2,.2,.2,0,.78,0);ad(g2,gC,M(0x3a78d8,.5),.015,.1,.015,0,.68,0);ad(g2,gS,M(0xf0c040,.4,.3),.05,.04,.05,0,.75,0);
  var fm=new T.MeshBasicMaterial({color:0xffffff});
  for(var q=0;q<10;q++){var f=ad(g2,gS,fm,.01,.01,.01,0,.8,0);f.userData.a=q*.63;f.userData.p=q/10;snow.push(f);}
  ANI.push(function(t){shk=Math.max(0,shk-.006);for(var i=0;i<10;i++){var o=snow[i],u=(t*(.1+shk*.7)+o.userData.p)%1,r=.14*(1-u*.5)*(.4+shk);o.position.set(Math.sin(t*(1+shk*3)+o.userData.a)*r,.92-u*.22,Math.cos(t*(1+shk*3)+o.userData.a)*r);}});
  item("r9snowglobe",-10.8,.75,-47.4,.5,['❄️ כדור שלג עם סביבון קטן בפנים. אתם מנערים והשלג מסתחרר.','בתוך הכדור תמיד חורף, ותמיד חנוכה.','הסביבון הקטן נחת על "נ". כמובן.'],function(){shk=1.2;blip(1400,1800,.15);});
  F('snowglobe');}catch(e){console.warn(e);}
/* הגג: שלולית גשם עם גלים */
try{var g3=grp(8.8,3,-49.0,0),rg=[],rip=0;
  ad(g3,gC,M(0x2a3a52,.1,.3),.5,.006,.5,0,.004,0);
  var rm=new T.MeshBasicMaterial({color:0xcfe8ff,transparent:true,opacity:.5,depthWrite:false,side:T.DoubleSide}),rgeo=new T.RingGeometry(.9,1,16);
  for(var q2=0;q2<3;q2++){var rr=new T.Mesh(rgeo,rm);rr.rotation.x=-PI/2;rr.position.y=.012;rr.visible=false;g3.add(rr);rg.push(rr);}
  ANI.push(function(t){if(rip>0){rip=Math.max(0,rip-.012);for(var i=0;i<3;i++){var u=((1.2-rip)*1.2-i*.25);rg[i].visible=u>0&&u<1;if(rg[i].visible)rg[i].scale.setScalar(.04+u*.45);}}else if(rg[0].visible){rg.forEach(function(r){r.visible=false;});}});
  item('r9puddle',8.8,3.1,-49.0,.55,['💧 שלולית גשם על הגג, והירח משתקף בה. אתם מפילים אבן קטנה והיא מרעידה אותו.','פלוץ! גלים עגולים מתרחבים וגוזלים את הירח.','שלולית יפה. מישהו כבר ניסה לשחות בה, ללא הצלחה.'],function(){rip=1.2;blip(500,380,.2);});
  F('puddle');}catch(e){console.warn(e);}
/* המצפה: מנורת ירח תלויה */
try{var g4=grp(10.6,0,-43.3,0),mp=new T.Group(),sw=0,mlm=new T.MeshBasicMaterial({color:0xfff2b8,transparent:true,opacity:.9});
  mp.position.set(0,2.55,0);g4.add(mp);
  ad(mp,gC,M(0x222222,.6),.008,.6,.008,0,-.3,0);ad(mp,gS,mlm,.14,.14,.05,0,-.7,0);ad(mp,gS,M(0x0e1c3a,.9),.12,.12,.06,.05,-.69,.025);
  ANI.push(function(t){sw=Math.max(0,sw-.004);mp.rotation.z=Math.sin(t*2.2)*(.04+sw*.25);mlm.opacity=.8+.15*Math.sin(t*1.4);});
  item('r9moonlamp',10.6,1.9,-43.3,.6,['🌙 מנורת ירח תלויה. היא מתנדנדת ומאירה בצהוב חיוור את כל המצפה.','הירח האמיתי בחוץ התקנא קצת.','המנורה משקשקת, כאילו מזמזמת שיר ערש.'],function(){sw=1;blip(700,500,.3);});
  F('moonlamp');}catch(e){console.warn(e);}
/* הגניזה: שרשרת אותיות עברית מתנדנדת */
try{var g5=grp(6.9,0,-41.55,0),lt=[],lw=0,ls=['א','ב','ג','ד','ה','ו'];
  ad(g5,gC,M(0x3a2a1a,.8),.008,1.4,.008,0,2.3,0).rotation.z=PI/2;
  ls.forEach(function(ch,i){var tx=C.canvasTex(48,48,function(x,w,h){x.fillStyle='#e8d8a8';x.fillRect(0,0,w,h);x.fillStyle='#4a2a10';x.font='bold 34px Arial';x.textAlign='center';x.textBaseline='middle';x.fillText(ch,w/2,h/2+2);});
    var p=new T.Group();p.position.set(.6-i*.24,2.3,0);g5.add(p);ad(p,gB,M(0x222222,.6),.005,.18,.005,0,-.09,0);
    var sq=new T.Mesh(new T.PlaneGeometry(.17,.17),new T.MeshBasicMaterial({map:tx,side:T.DoubleSide}));sq.position.y=-.26;p.add(sq);lt.push(p);});
  ANI.push(function(t){lw=Math.max(0,lw-.005);for(var i=0;i<6;i++)lt[i].rotation.z=Math.sin(t*2+i*.6)*(.02+lw*.2);});
  item("r9letters",6.9,2.05,-41.5,.7,['🔤 שרשרת אותיות מנייר תלויה מהקורה. מישהו ילד כאן פעם למד לקרוא.','האותיות מתנדנדות. הן נראות כמו ילדים בתור לכיתה.','כל אות כתובה בכתב יד של מישהו אחר. כנראה כולם עזרו.'],function(){lw=1.1;blip(520,780,.15);});
  F('letters');}catch(e){console.warn(e);}
}catch(e){console.warn('r9_attic',e);}
});
