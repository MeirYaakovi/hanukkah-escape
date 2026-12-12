/* wing_r108_attic: ריצה 103. 2 משחקים (מדפי המחסן attic_store, טבעות הגליל attic_genizah) + 5 עצמים (מנוע קיטור, מגילה על כן, תרנגולת עץ, מיקרוסקופ, מפוח וגחלים). 50/50 מול הקיים, CASTLE.r108force כופה, CASTLE.r108games[id]. */
addWing('r108_attic', function(C){
try{
var T=C.THREE,FY=7.2,PI=Math.PI;
C.feat=C.feat||[];
function reg(k,room){C.feat['attic_r108_'+k]=room;}
var G=new T.Group();G.position.set(0,FY,0);C.scene.add(G);G.visible=false;G.userData.r108=1;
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
function feat(k,room){reg(k,room);C.feats=C.feats||[];C.feats.push('r108:attic-'+k);}
function game(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var f=function(box,done){if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}
    var g=last={dead:false,won:false,tm:[]};
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r108force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  f.roomId=id;f.isR24=true;f.isR95=true;f.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=f;(C.r108games=C.r108games||{})[id]=f;C.feats=C.feats||[];C.feats.push('r108:attic:'+key);reg(key,id);
}





/* משחק 1. המחסן: "מדפי המחסן" - ארגזים על מדף 5x5. סכום מיקומי הארגזים בכל שורה ועמודה (1 עד 5 מהקצה) כמצוין */
game('attic_store','game_shelf-sums',function(box,g){
  var N=5,sol,rs=[],cs=[],cell=[],i,j,btn=[],rc=[],cc=[];
  function mk(){var ok=false;while(!ok){sol=[];for(i=0;i<N;i++){sol[i]=[];for(j=0;j<N;j++)sol[i][j]=Math.random()<.5?1:0;}
    rs=[];cs=[];for(i=0;i<N;i++){rs[i]=0;cs[i]=0;}
    for(i=0;i<N;i++)for(j=0;j<N;j++)if(sol[i][j]){rs[i]+=j+1;cs[j]+=i+1;}
    ok=rs.every(function(x){return x>0;})&&cs.every(function(x){return x>0;});}}
  mk();for(i=0;i<N;i++){cell[i]=[];for(j=0;j<N;j++)cell[i][j]=0;}
  head(box,'📦 מדפי המחסן','על כל מדף חמישה מקומות, ממוספרים 1 עד 5 לאורך המדף ולאורך העמודה. הציבו ארגזים כך שסכום המספרים של הארגזים בכל שורה ובכל עמודה יהיה בדיוק המספר שבקצה. מספר ירוק אומר שהשורה או העמודה מסודרות.');
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:24px;direction:rtl',null,box);
  var gr=el('div','display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:4px;width:100%;max-width:308px;box-sizing:border-box;margin:8px auto;direction:ltr',null,box);
  for(j=0;j<N;j++)el('div','text-align:center;font-size:12px;opacity:.6;color:#fff;grid-row:1;grid-column:'+(j+1),String(j+1),gr);
  el('div','grid-row:1;grid-column:6',null,gr);
  for(i=0;i<N;i++){for(j=0;j<N;j++)(function(a,b){var c=el('button',BT+'width:100%;min-width:0;padding:0;height:44px;font-size:20px;background:#3a2c1e;grid-row:'+(a+2)+';grid-column:'+(b+1),null,gr);c.onclick=function(){if(g.won)return;cell[a][b]^=1;C.sfx('pick');paint();};btn.push(c);})(i,j);
    rc[i]=el('div','text-align:center;font-size:19px;font-weight:bold;line-height:48px;color:#fff;grid-row:'+(i+2)+';grid-column:6',String(rs[i]),gr);}
  for(j=0;j<N;j++)cc[j]=el('div','text-align:center;font-size:19px;font-weight:bold;color:#fff;grid-row:7;grid-column:'+(j+1),String(cs[j]),gr);
  function paint(){var ok=true,a,b;for(a=0;a<N;a++)for(b=0;b<N;b++){var on=cell[a][b];btn[a*N+b].textContent=on?'📦':'';btn[a*N+b].style.background=on?'#8a6a2a':'#3a2c1e';}
    for(a=0;a<N;a++){var r=0,c=0;for(b=0;b<N;b++){if(cell[a][b])r+=b+1;if(cell[b][a])c+=b+1;}
      var rg=r===rs[a],cg=c===cs[a];rc[a].style.color=rg?'#7fe08a':(r>rs[a]?'#ff9a8a':'#fff');cc[a].style.color=cg?'#7fe08a':(c>cs[a]?'#ff9a8a':'#fff');if(!rg||!cg)ok=false;}
    if(ok){g.win('כל המדפים מסודרים, והמחסן נראה פתאום כמעט נקי.');}}
  g.solve=function(){for(var a=0;a<N;a++)for(var b=0;b<N;b++)cell[a][b]=sol[a][b];paint();};
  paint();
});

/* משחק 2. הגניזה: "טבעות הגליל" - חמש טבעות על מוט (חידת הטבעות הסינית). מוציאים את כולן */
game('attic_genizah','game_scroll-rings',function(box,g){
  var N=5,on=[],moves=0,i,bs=[];
  for(i=0;i<N;i++)on[i]=1;
  head(box,'🪢 טבעות הגליל','חמש טבעות תלויות על מוט הגליל. הטבעת הראשונה (משמאל) נכנסת ויוצאת תמיד. כל טבעת אחרת זזה רק כשהטבעת שלפניה עליה והטבעות שלפני הקודמת כולן יצאו. הוציאו את כולן.');
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:24px;direction:rtl;line-height:1.4',null,box);
  var row=el('div','display:flex;justify-content:center;gap:8px;direction:ltr;margin:10px 0',null,box);
  for(i=0;i<N;i++)(function(k){var b=el('button',BT+'width:56px;height:84px;font-size:26px;line-height:1.1',null,row);b.onclick=function(){tap(k);};bs.push(b);})(i);
  var rs=el('button',BT+'display:block;margin:6px auto;min-width:160px;min-height:44px;font-size:15px;background:#4a3a2a','התחילו מחדש',box);
  function can(k){if(k===0)return true;if(!on[k-1])return false;for(var q=0;q<k-1;q++)if(on[q])return false;return true;}
  function paint(msg){for(var k=0;k<N;k++){bs[k].textContent=(on[k]?'⭕':'·')+'\n'+(k+1);bs[k].style.whiteSpace='pre';bs[k].style.background=on[k]?(can(k)?'#8a6a2a':'#4a3a2a'):(can(k)?'#2a4a3a':'#241a10');bs[k].style.opacity=can(k)?1:.65;}
    st.textContent=msg||('מהלכים: '+moves+'. טבעות על המוט: '+on.reduce(function(a,b){return a+b;},0));}
  function tap(k){if(g.won)return;if(!can(k)){C.sfx('bad');paint('טבעת '+(k+1)+' תקועה כרגע.');return;}
    on[k]^=1;moves++;C.sfx('pick');paint();if(on.every(function(x){return !x;}))g.win('כל הטבעות הוצאו. הגליל חופשי.');}
  rs.onclick=function(){if(g.won)return;for(i=0;i<N;i++)on[i]=1;moves=0;paint();};
  g.solve=function(){for(var q=0;q<N;q++)on[q]=0;paint();g.win('כל הטבעות הוצאו.');};
  paint();
});

/* 1. המחסן: מנוע קיטור זעיר עם גלגל תנופה ועשן */
(function(){
  var g=grp(-5.6,0,-40.2,0),br=M(0xb08a3a,.35,.7),ir=M(0x2a2a2e,.5,.6),wd=M(0x5a3c22,.85),rd=M(0x8a2a1a,.5,.4);
  mesh(g,new T.BoxGeometry(.62,.34,.4),wd,0,.17,0);
  mesh(g,new T.BoxGeometry(.66,.03,.44),M(0x3a2814,.9),0,.355,0);
  mesh(g,new T.CylinderGeometry(.1,.1,.4,14),br,-.08,.57,0).rotation.z=PI/2;
  [-.2,.04].forEach(function(x){mesh(g,new T.TorusGeometry(.1,.01,5,14),ir,x,.57,0).rotation.y=PI/2;});
  mesh(g,new T.SphereGeometry(.1,10,6,0,PI*2,0,PI/2),br,-.28,.57,0).rotation.z=PI/2;
  mesh(g,new T.CylinderGeometry(.03,.04,.3,8),ir,-.17,.8,0);
  mesh(g,new T.CylinderGeometry(.05,.03,.04,8),ir,-.17,.97,0);
  mesh(g,new T.CylinderGeometry(.045,.045,.14,10),ir,.14,.5,0).rotation.z=PI/2;
  mesh(g,new T.BoxGeometry(.04,.16,.04),ir,.18,.44,.0);
  var fw=new T.Group();fw.position.set(.28,.52,.12);g.add(fw);
  var rim=mesh(fw,new T.TorusGeometry(.13,.015,6,18),rd,0,0,0);
  for(var i=0;i<6;i++){var sp=mesh(fw,new T.BoxGeometry(.25,.012,.012),rd,0,0,0);sp.rotation.z=i*PI/6;}
  mesh(fw,new T.CylinderGeometry(.02,.02,.04,6),br,0,0,0).rotation.x=PI/2;
  var rod=mesh(g,new T.BoxGeometry(.2,.012,.012),br,.2,.52,.07);
  var plate=mesh(g,new T.BoxGeometry(.1,.002,.05),br,-.08,.43,.101);
  var puffs=[],pm=new T.MeshBasicMaterial({color:0xe8e8e8,transparent:true,opacity:.5,depthWrite:false});
  for(i=0;i<4;i++){var p=mesh(g,new T.SphereGeometry(.04,6,5),pm,-.17,.9,0);puffs.push(p);}
  var k0=0,ph=0,lt=0;
  C.items.a108_steam=function(){k0=now()+5500;C.sfx('chat');C.toast('🚂 מנוע הקיטור הזעיר מתחיל לפעום, גלגל התנופה מסתובב ועשן לבן עולה מהארובה. על לוחית הפליז: "סדנת הסבא, כוח של שלושה עכברים".');tone(220,.12,'square',.012);tone(260,.12,'square',.012,.18);tone(300,.3,'triangle',.014,.36);};
  hit('a108_steam',-5.6,.55,-40.2,.5);
  ANI.push(function(t){var q=k0>now(),dt=Math.min(.1,t-lt);lt=t;ph+=dt*(q?7:.5);fw.rotation.z=-ph;rod.position.x=.2+Math.cos(ph)*.03;
    for(var j=0;j<4;j++){var u=((t*(q?.8:.15)+j/4)%1);var p=puffs[j];p.visible=q||j===0;p.position.set(-.17+u*.15,1.0+u*.45,0);p.scale.setScalar(.5+u*1.6);}});
  feat('steam','attic_store');
})();

/* 2. הגניזה: כן קריאה עם מגילה שנפרשת */
(function(){
  var g=grp(6.9,0,-37.65,0),wd=M(0x5a3c22,.85),dk=M(0x3a2814,.9),pa=M(0xd8c090,.9);
  mesh(g,new T.CylinderGeometry(.04,.05,.9,8),wd,0,.45,0);
  mesh(g,new T.CylinderGeometry(.16,.2,.04,10),dk,0,.02,0);
  var tp=new T.Group();tp.position.set(0,.95,0);tp.rotation.x=-.45;g.add(tp);
  mesh(tp,new T.BoxGeometry(.7,.03,.45),wd,0,0,0);
  mesh(tp,new T.BoxGeometry(.7,.04,.03),dk,0,.02,.22);
  var tex=C.canvasTex(256,192,function(c,w,h){c.fillStyle='#e0cc9c';c.fillRect(0,0,w,h);c.strokeStyle='#8a6a3a';c.lineWidth=3;c.strokeRect(8,8,w-16,h-16);c.fillStyle='#3a2a18';c.direction='rtl';c.textAlign='right';c.font='bold 17px serif';c.fillText('מגילת הגניזה',w-22,34);c.font='13px serif';
    var L=['דפים ישנים נשמרים כאן בכבוד','כי אין זורקים מה שנכתב בו שם','ליד האבק גרה אהבה לספרים','מי שקורא בשקט שומע את העץ','אור קטן מספיק לשורה אחת','והשורה האחרונה תמיד חסרה'];
    L.forEach(function(s,i){c.fillText(s,w-22,62+i*20);});});
  var sheet=new T.Mesh(new T.PlaneGeometry(.5,.36),new T.MeshStandardMaterial({map:tex,roughness:.9,side:T.DoubleSide}));sheet.rotation.x=-PI/2;sheet.position.set(0,.021,0);tp.add(sheet);
  var r1=mesh(tp,new T.CylinderGeometry(.025,.025,.56,8),wd,0,.035,-.2);r1.rotation.z=PI/2;
  var r2=mesh(tp,new T.CylinderGeometry(.025,.025,.56,8),wd,0,.035,.2);r2.rotation.z=PI/2;
  var u=.3,tgt=.3,k0=0;
  C.items.a108_scroll=function(){tgt=tgt>.5?.3:1;k0=now()+1500;C.sfx('chat');C.toast(tgt>.5?'📜 המגילה נפרשת לאט על הכן, והכתב הדהוי נראה פתאום כמעט חי. מי שקורא בקול מרגיש שהוא מדבר בשקט יותר.':'📜 המגילה מתגלגלת חזרה בקול שרשרוש יבש, כמו שאומרים: "די להיום, מחר נמשיך".');tone(180,.35,'sawtooth',.01);tone(150,.3,'sawtooth',.008,.2);};
  hit('a108_scroll',6.9,1.0,-37.65,.45);
  ANI.push(function(t){u+=(tgt-u)*.08;var h=Math.max(.04,u);sheet.scale.y=h;sheet.position.z=-.2+.18*h;r2.position.z=-.2+.36*h;});
  feat('scroll','attic_genizah');
})();

/* 3. לול היונים: תרנגולת עץ מנקרת על לוח */
(function(){
  var g=grp(.85,0,-46.9,PI),wd=M(0x6a4a2a,.85),dk=M(0x3a2814,.9),rd=M(0xb83a2a,.7),wh=M(0xe8e0d0,.85),yl=M(0xe0a020,.7);
  mesh(g,new T.CylinderGeometry(.14,.16,.4,12),dk,0,.2,0);
  mesh(g,new T.CylinderGeometry(.2,.2,.03,14),wd,0,.415,0);
  var hen=new T.Group();hen.position.set(0,.5,0);g.add(hen);
  var body=mesh(hen,new T.SphereGeometry(.09,10,8),rd,0,.07,0);body.scale.set(1,.9,1.3);
  mesh(hen,new T.SphereGeometry(.05,8,6),rd,0,.17,.1);
  var hd=new T.Group();hd.position.set(0,.17,.12);hen.add(hd);
  mesh(hd,new T.ConeGeometry(.015,.045,5),yl,0,-.01,.05).rotation.x=PI/2;
  mesh(hd,new T.BoxGeometry(.012,.03,.02),M(0xc02020,.6),0,.045,.0);
  mesh(hen,new T.ConeGeometry(.04,.12,5),M(0x2a2a2a,.8),0,.13,-.13).rotation.x=-.9;
  var bl=new T.Group();bl.position.set(0,.44,0);g.add(bl);
  mesh(bl,new T.CylinderGeometry(.002,.002,.15,3),M(0x888888,.6),0,.065,0);
  mesh(bl,new T.SphereGeometry(.025,7,6),yl,0,-.01,0);
  hen.position.set(0,.5,0);
  var k0=0;
  C.items.a108_hen=function(){k0=now()+4500;C.sfx('chat');C.toast('🐔 תרנגולת העץ מנקרת בקצב, טוק טוק טוק, בלי שום גרגיר על הלוח. מי שלימד אותה כנראה היה אופטימי.');for(var i=0;i<6;i++)tone(900-i*20,.04,'square',.012,i*.28);};
  hit('a108_hen',.85,.62,-46.9,.4);
  ANI.push(function(t){var q=k0>now();var f=q?Math.pow(Math.max(0,Math.sin(t*10)),3):0;hen.rotation.x=q?f*.7:Math.sin(t*.8)*.02;hd.rotation.x=q?f*.6:0;bl.rotation.x=q?Math.sin(t*10)*.35:0;});
  feat('hen','attic_loft');
})();

/* 4. המצפה: מיקרוסקופ על שרפרף עם דגימה זוהרת */
(function(){
  var g=grp(7.0,0,-42.75,PI),br=M(0xb08a3a,.35,.7),bk=M(0x1a1a1e,.45,.5),wd=M(0x5a3c22,.85);
  mesh(g,new T.CylinderGeometry(.2,.22,.04,12),wd,0,.6,0);
  [[-.13,-.13],[.13,-.13],[-.13,.13],[.13,.13]].forEach(function(p){mesh(g,new T.CylinderGeometry(.015,.02,.6,5),wd,p[0],.3,p[1]);});
  var m=new T.Group();m.position.set(0,.62,0);g.add(m);m.scale.set(1.35,1.35,1.35);
  mesh(m,new T.CylinderGeometry(.09,.1,.025,12),bk,0,.012,0);
  mesh(m,new T.BoxGeometry(.04,.26,.04),bk,0,.14,-.07);
  var tb=new T.Group();tb.position.set(0,.3,-.04);tb.rotation.x=.45;m.add(tb);
  mesh(tb,new T.CylinderGeometry(.025,.025,.22,10),br,0,0,0);
  mesh(tb,new T.CylinderGeometry(.015,.02,.06,8),bk,0,-.14,0);
  mesh(tb,new T.CylinderGeometry(.018,.018,.04,8),bk,0,.13,0);
  mesh(m,new T.BoxGeometry(.12,.012,.1),bk,0,.14,.02);
  var gl=new T.MeshBasicMaterial({color:0x66ddff});
  mesh(m,new T.CircleGeometry(.018,10),gl,0,.147,.02).rotation.x=-PI/2;
  var mr=mesh(m,new T.CylinderGeometry(.03,.03,.005,10),M(0xc8d8e0,.1,.9),0,.06,.0);mr.rotation.x=.3;
  var kn=new T.Group();kn.position.set(.06,.2,-.07);m.add(kn);
  mesh(kn,new T.CylinderGeometry(.025,.025,.03,10),br,0,0,0).rotation.z=PI/2;
  mesh(kn,new T.BoxGeometry(.032,.004,.012),bk,0,0,0);
  var k0=0,ph=0,lt=0;
  C.items.a108_scope=function(){k0=now()+4500;C.sfx('chat');C.toast('🔬 דרך העדשה רואים פירור סוכר ענק של סופגנייה ישנה, נוצץ כמו אגם קפוא. הוא קורץ אליכם וחוזר להיות פירור.');tone(1200,.08,'sine',.015);tone(1600,.1,'sine',.015,.12);};
  hit('a108_scope',7.0,.95,-42.75,.45);
  ANI.push(function(t){var q=k0>now(),dt=Math.min(.1,t-lt);lt=t;ph+=dt*(q?6:.3);kn.rotation.x=ph;gl.color.setHSL(q?(t*.8)%1:.52,.8,q?.6:.55+Math.sin(t*2)*.05);});
  feat('scope','attic_obs');
})();

/* 5. אולם החנוכה: מפוח עור עם סיר גחלים */
(function(){
  var g=grp(-.55,0,-44.2,-PI/2),wd=M(0x8a6034,.8),ir=M(0x222226,.5,.6),lt=M(0x7a3a1a,.9),br=M(0xb08a3a,.35,.7);
  [[-.15,-.15],[.15,-.15],[0,.18]].forEach(function(p){mesh(g,new T.CylinderGeometry(.012,.012,.4,5),ir,p[0],.2,p[1]);});
  var bowl=mesh(g,new T.SphereGeometry(.18,12,8,0,PI*2,PI/2,PI/2),ir,0,.42,0);bowl.scale.set(1,.6,1);
  var embM=[],i;for(i=0;i<7;i++){var em=new T.MeshBasicMaterial({color:0xaa3010});embM.push(em);mesh(g,new T.SphereGeometry(.035,6,5),em,Math.cos(i*1.7)*.09*(i%3)/2,.43,Math.sin(i*1.7)*.09*(i%3)/2);}
  var spark=[],sm=new T.MeshBasicMaterial({color:0xffc060});
  for(i=0;i<4;i++)spark.push(mesh(g,new T.SphereGeometry(.01,4,3),sm,0,.5,0));
  /* מפוח: שתי לוחות עץ צרים ועור מקופל ביניהם, זרבובית מפליז לכיוון הסיר */
  var bw=new T.Group();bw.position.set(0,.2,-.62);bw.scale.set(1.5,1.5,1.5);g.add(bw);
  mesh(bw,new T.BoxGeometry(.26,.025,.36),wd,0,0,0);
  var tp=new T.Group();tp.position.set(0,0,.18);bw.add(tp);
  mesh(tp,new T.BoxGeometry(.26,.025,.36),wd,0,0,-.18);
  mesh(tp,new T.CylinderGeometry(.012,.012,.2,6),br,0,.02,-.32).rotation.x=PI/2;
  var lea=mesh(bw,new T.CylinderGeometry(.13,.14,.1,4,1,true),lt,0,.06,0);lea.rotation.y=PI/4;lea.material=lea.material.clone();lea.material.side=T.DoubleSide;lea.scale.set(1,1,1.3);
  var nz=mesh(bw,new T.CylinderGeometry(.01,.022,.28,6),br,0,.0,.3);nz.rotation.x=PI/2;
  mesh(bw,new T.TorusGeometry(.02,.006,4,8),br,0,.02,-.2);
  var k0=0,heat=0;
  C.items.a108_bellows=function(){k0=now()+4000;C.sfx('chat');C.toast('🔥 המפוח נלחץ ונושף, והגחלים בוערות בכתום עז ומעיפות ניצוצות. על הידית חרוט: "לנשוף בעדינות, החנוכה לא ממהרת".');tone(120,.3,'sawtooth',.012);tone(140,.3,'sawtooth',.012,.4);tone(110,.3,'sawtooth',.012,.8);};
  hit('a108_bellows',-.55,.45,-44.2,.4);
  ANI.push(function(t){var q=k0>now();heat+=((q?1:0)-heat)*.06;tp.rotation.x=q?-(.5+Math.sin(t*5)*.5)*.45:0;
    for(var j=0;j<7;j++){var h=.45+.4*heat+Math.sin(t*3+j*2)*.12*(1+heat);embM[j].color.setRGB(.5+.5*h,.12+.3*h*h,.04+.04*h);}
    for(j=0;j<4;j++){var u=(t*.9+j/4)%1;var p=spark[j];p.visible=heat>.15;p.position.set(Math.sin(j*2.1+t)*.05*u*3,.45+u*.5*heat,Math.cos(j*2.1)*.04*u);}});
  feat('bellows','attic_main');
})();
}catch(e){console.warn('r108_attic',e);}
});
