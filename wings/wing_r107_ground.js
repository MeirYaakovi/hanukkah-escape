/* wing_r107_ground: קומת הקרקע, ריצה 107. שני משחקי חדר (50/50 מול הקיים, CASTLE.r107force כופה, CASTLE.r107games[id]): "מסלול החניות" (garage, היד'טו 4x4) ו"היפוך האריחים" (pool_r, היפוך שורות ועמודות) + 4 אביזרים: מפצח אגוזים (hall), גרגוילה (tower), קסת ונוצה (archive), חתול על כרית (exit_b). בלי אורות. */

addWing('r107_ground',function(C){
var T=C.THREE,scene=C.scene,PI=Math.PI,MC={},A=[],TRI=null;
function ERR(n,e){console.error('r107_ground '+n+': '+(e&&e.stack?e.stack:e));}
function M(h,r,m){var k=h+'_'+r+'_'+m;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0}));}
var UB=new T.BoxGeometry(1,1,1),US=new T.SphereGeometry(1,10,8),UC=new T.CylinderGeometry(1,1,1,12);
function bx(g,w,h,d,m,x,y,z){var o=new T.Mesh(UB,m);o.scale.set(w,h,d);o.position.set(x,y,z);g.add(o);return o;}
function sp(g,rx,ry,rz,m,x,y,z){var o=new T.Mesh(US,m);o.scale.set(rx,ry,rz);o.position.set(x,y,z);g.add(o);return o;}
function cy(g,rt,h,m,x,y,z){var o=new T.Mesh(UC,m);o.scale.set(rt,h,rt);o.position.set(x,y,z);g.add(o);return o;}
function grp(x,y,z,ry){var o=new T.Group();o.userData.r107gr=1;o.userData.keep=true;o.position.set(x,y,z);o.rotation.y=ry||0;scene.add(o);return o;}
var AC=null,NOW=0;
function tone(f0,f1,dur,type,vol){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(vol||.1,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+.05);}catch(e){}}
function hit(name,x,y,z,r,fn){C.items[name]=fn;C.mkHit(name,x,y,z,r);}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function sfx(k){try{C.sfx&&C.sfx(k);}catch(e){}}
function rnd(n){return Math.floor(Math.random()*n);}
function reg(key,room){C.feat=C.feat||{};C.feats=C.feats||[];C.feat['ground_r107_'+key]=room;C.feats.push('r107:ground-'+key);}
function near(x,z,r){try{var p=C.camera||camera;return Math.abs(p.position.x-x)<r&&Math.abs(p.position.z-z)<r;}catch(e){return true;}}
var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.3);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';

/* מעטפת משותפת: משחק חדש שמתחלף 50/50 עם הקיים */
function variant(id,key,build,solveFn){
  var old=C.roomGames&&C.roomGames[id],cur=null,last=null;
  var f=function(box,done){
    if(old&&!C.r107force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;if(last){last.dead=true;last.timers.forEach(clearTimeout);last.ints.forEach(clearInterval);}
    var g={dead:false,won:false,timers:[],ints:[]};last=g;g.win=function(why){if(g.won&&g.dead)return;g.won=true;g.dead=true;done(why);};
    g.later=function(f2,ms){var t=setTimeout(function(){if(!g.dead&&box.isConnected)f2();},ms);g.timers.push(t);return t;};
    g.every=function(f2,ms){var t=setInterval(function(){if(g.dead||!box.isConnected){clearInterval(t);return;}f2();},ms);g.ints.push(t);return t;};
    box.textContent='';box.style.direction='rtl';
    build(box,done,g);
  };
  f.roomId=id;f.isR107=true;
  f.solveForTest=function(box){if(cur&&cur!==f&&cur.solveForTest){return cur.solveForTest(box);}if(last&&last.solve)last.solve(box);};
  C.roomGames[id]=f;C.r107games=C.r107games||{};C.r107games[id]=f;reg('game_'+key,id);
}





/* ===== משחק 1: מסלול החניות (garage). מספרים 1 עד 16 ברשת 4x4, כל מספר צמוד לקודמו, ומספרים נתונים במקומם ===== */
try{variant('garage','parkpath',function(box,done,g){
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','🅿️ מסלול החניות',box);
  el('div','font-size:14px;opacity:.85;margin-bottom:6px;text-align:center;line-height:1.4','המכונית עוברת בכל 16 החניות פעם אחת, ובכל צעד נכנסת לחניה צמודה (למעלה, למטה או לצדדים). לוחצים על החניה הבאה לפי הסדר. מספרים שכבר כתובים חייבים להופיע בתורם. לחיצה על החניה האחרונה מבטלת אותה.',box);
  var N=4,sol=[],clue={},path=[],st=el('div','text-align:center;font-size:15px;min-height:22px;margin:2px 0',null,box),cells=[];
  function adj(a,b){var ax=a%N,ay=(a/N)|0,bx2=b%N,by=(b/N)|0;return Math.abs(ax-bx2)+Math.abs(ay-by)===1;}
  function gen(){for(var tr=0;tr<200;tr++){var s=rnd(16),used={},p=[s];used[s]=1;var cnt=0;
    (function dfs(){if(cnt>4000)return false;cnt++;if(p.length===16)return true;var c=p[p.length-1],nb=[];for(var d=0;d<16;d++)if(!used[d]&&adj(c,d))nb.push(d);nb.sort(function(){return Math.random()-.5;});
      for(var i=0;i<nb.length;i++){used[nb[i]]=1;p.push(nb[i]);if(dfs())return true;p.pop();used[nb[i]]=0;}return false;})();
    if(p.length===16){sol=p;return;}}
    sol=[0,1,2,3,7,6,5,4,8,9,10,11,15,14,13,12];}
  gen();
  clue[sol[0]]=1;clue[sol[15]]=16;var ks=[2,5,8,11,13],pk=[];while(pk.length<3){var q=ks[rnd(ks.length)];if(pk.indexOf(q)<0)pk.push(q);}pk.forEach(function(q){clue[sol[q]]=q+1;});
  var grid=el('div','display:grid;grid-template-columns:repeat(4,64px);gap:4px;justify-content:center;direction:ltr;margin:8px 0',null,box);
  function numAt(c){var i=path.indexOf(c);return i<0?0:i+1;}
  function paint(){for(var i=0;i<16;i++){var n=numAt(i),b=cells[i];b.textContent=n?String(n):(clue[i]?'('+clue[i]+')':'');
    b.style.background=n?(i===path[path.length-1]?'rgba(255,210,90,.5)':'rgba(90,170,255,.3)'):clue[i]?'rgba(255,120,120,.22)':'rgba(255,255,255,.1)';}
    st.textContent=path.length<16?'הבאה: '+(path.length+1)+' · '+path.length+' מתוך 16':'🎉 כל החניות מלאות';}
  function tap(c){if(g.won||g.dead)return;var L=path.length;
    if(L&&c===path[L-1]&&L>1){path.pop();tone(250,200,.08,'triangle',.04);paint();return;}
    if(numAt(c)){tone(200,150,.08,'sawtooth',.04);return;}
    if(L&&!adj(path[L-1],c)){tone(200,150,.08,'sawtooth',.04);st.textContent='החניה חייבת להיות צמודה לקודמת';return;}
    var n=L+1;if(clue[c]&&clue[c]!==n){tone(200,150,.08,'sawtooth',.04);st.textContent='במקום הזה כתוב '+clue[c]+', לא '+n;return;}
    for(var k in clue)if(clue[k]===n&&+k!==c){tone(200,150,.08,'sawtooth',.04);st.textContent='המספר '+n+' כבר שייך לחניה אחרת';return;}
    path.push(c);tone(380+n*20,420+n*20,.08,'triangle',.05);paint();
    if(path.length===16){sfx('ok');g.later(function(){g.win('כל החניות מלאות.');},500);}}
  for(var i=0;i<16;i++)(function(i){var b=el('button',BTN+'width:64px;height:64px;font-size:20px',null,grid);b.setAttribute('aria-label','חניה '+(i+1));b.onclick=function(){tap(i);};cells.push(b);})(i);
  var rb=el('button',BTN+'display:block;margin:4px auto;padding:0 18px','↺ התחלה מחדש',box);rb.onclick=function(){if(!g.won){path=[sol[0]===undefined?0:Object.keys(clue).filter(function(k){return clue[k]===1;}).map(Number)[0]];paint();}};
  path=[+Object.keys(clue).filter(function(k){return clue[k]===1;})[0]];paint();
  g.solve=function(){path=[sol[0]];paint();sol.slice(1).forEach(function(c,i){setTimeout(function(){tap(c);},i*40);});};
});}catch(e){ERR('parkpath',e);}

/* ===== משחק 2: היפוך האריחים (pool_r). כפתורי שורה ועמודה הופכים צבע; צריך שכל 16 האריחים יהיו באותו צבע ===== */
try{variant('pool_r','tileflip',function(box,done,g){
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','🔷 היפוך האריחים',box);
  el('div','font-size:14px;opacity:.85;margin-bottom:6px;text-align:center;line-height:1.4','לחיצה על חץ של שורה או של עמודה הופכת את כל ארבעת האריחים בה. המטרה: כל האריחים באותו צבע, כחול או חול.',box);
  var N=4,T2=[],ops=[],moves=0,st=el('div','text-align:center;font-size:15px;min-height:22px;margin:2px 0',null,box),cells=[];
  var grid=el('div','display:grid;grid-template-columns:repeat(5,50px);gap:3px;justify-content:center;direction:ltr;margin:8px 0',null,box);
  function uniform(){return T2.every(function(v){return v===T2[0];});}
  function flip(kind,i){for(var k=0;k<N;k++){var c=kind==='r'?i*N+k:k*N+i;T2[c]^=1;}}
  function init(){do{T2=[];for(var i=0;i<16;i++)T2.push(0);ops=[];var par={};for(var k=0;k<5+rnd(3);k++){var kind=rnd(2)?'r':'c',i=rnd(N),key=kind+i;par[key]=!par[key];}
    for(var key2 in par)if(par[key2]){ops.push([key2[0],+key2.slice(1)]);flip(key2[0],+key2.slice(1));}}while(uniform()||ops.length<3);}
  function paint(){for(var i=0;i<16;i++)cells[i].style.background=T2[i]?'rgba(235,205,140,.8)':'rgba(70,150,255,.7)';
    st.textContent='מהלכים: '+moves;}
  function press(kind,i){if(g.won||g.dead)return;flip(kind,i);moves++;tone(420,360,.08,'triangle',.05);paint();
    if(uniform()){st.textContent='🎉 כל האריחים באותו צבע ב-'+moves+' מהלכים';sfx('ok');g.later(function(){g.win('האריחים מיושרים.');},500);}}
  init();
  el('div','',null,grid);
  for(var j=0;j<N;j++){(function(j){var b=el('button',BTN+'width:48px;height:48px',' ⬇',grid);b.textContent='⬇️';b.setAttribute('aria-label','הפיכת עמודה '+(j+1));b.onclick=function(){press('c',j);};})(j);}
  for(var r=0;r<N;r++){(function(r){var b=el('button',BTN+'width:48px;height:48px','➡️',grid);b.setAttribute('aria-label','הפיכת שורה '+(r+1));b.onclick=function(){press('r',r);};})(r);
    for(var c=0;c<N;c++){cells.push(el('div','width:48px;height:48px;border-radius:8px;border:1px solid rgba(255,255,255,.25)',null,grid));}}
  paint();
  g.solve=function(){ops.forEach(function(o,i){setTimeout(function(){press(o[0],o[1]);},i*60);});};
});}catch(e){ERR('tileflip',e);}

/* ===== אביזרים ===== */
var UCONE=new T.ConeGeometry(1,1,8);
function cn(g,r,h,m,x,y,z,rx,rz){var o=new T.Mesh(UCONE,m);o.scale.set(r,h,r);o.position.set(x,y,z);o.rotation.x=rx||0;o.rotation.z=rz||0;g.add(o);return o;}

/* 1. הסלון: מפצח אגוזים גבוה בפינה; לחיצה פותחת וסוגרת את הלסת בנקישות */
try{var NX=-3.0,NZ=2.9,ng=grp(NX,0,NZ,-.6),njaw,nT0=-99;
  bx(ng,.32,.06,.32,M(0x4a2f18,.7),0,.03,0);bx(ng,.2,.34,.14,M(0xb02020,.6),0,.25,0);bx(ng,.2,.05,.15,M(0xe8c040,.4,.4),0,.15,0);
  bx(ng,.05,.3,.05,M(0x222222,.6),-.13,.28,0);bx(ng,.05,.3,.05,M(0x222222,.6),.13,.28,0);
  sp(ng,.09,.1,.09,M(0xf0c8a0,.6),0,.5,0);var hat=cy(ng,.075,.2,M(0x202020,.5),0,.68,0);cy(ng,.09,.03,M(0xe8c040,.4,.4),0,.57,0);
  njaw=new T.Group();njaw.position.set(0,.44,.06);ng.add(njaw);bx(njaw,.12,.05,.1,M(0xf0c8a0,.6),0,-.02,0);bx(njaw,.1,.015,.02,M(0xffffff,.4),0,.01,.04);
  A.push(function(t){if(!near(NX,NZ,7))return;var e=t-nT0,o=e>=0&&e<1.6?Math.max(0,Math.sin(e*12))*.5:0;njaw.rotation.x=o;ng.rotation.z=(e>=0&&e<1.6?Math.sin(e*12)*.02:0);});
  hit('h107_nutcracker',NX,.4,NZ,.5,function(){nT0=NOW;sfx('pick');tone(180,90,.12,'square',.04);setTimeout(function(){tone(180,90,.12,'square',.04);},260);setTimeout(function(){tone(180,90,.12,'square',.04);},520);C.toast(['🪆 קראק קראק. מפצח האגוזים פצח את האוויר, כי אין פה אגוזים. הוא מתלונן.','🪆 המפצח הקשיח את הלסת ונתן הצדעה. הוא שומר על הסלון כבר שנים.'][rnd(2)]);});
  reg('hall_nutcracker','hall');}catch(e){ERR('nutcracker',e);}

/* 2. מבוא המגדל: גרגוילה על גבי כן; עיניים זוהרות מתעוררות ושוב נרדמות */
try{var GX=-2.9,GZ=-12.4,gg=grp(GX,0,GZ,.4),gT0=-99,gE=[],gW=[];
  bx(gg,.5,.8,.5,M(0x6a6a70,.9),0,.4,0);bx(gg,.6,.06,.6,M(0x808088,.9),0,.83,0);var sm=M(0x55555c,.95);
  sp(gg,.2,.16,.26,sm,0,1.05,0);sp(gg,.13,.12,.13,sm,0,1.25,.1);cn(gg,.035,.1,sm,-.08,1.4,.08);cn(gg,.035,.1,sm,.08,1.4,.08);
  bx(gg,.1,.05,.12,sm,0,1.2,.22);
  var eyem=new T.MeshBasicMaterial({color:0x553322});[-.05,.05].forEach(function(x){var e2=sp(gg,.022,.022,.022,eyem,x,1.28,.2);gE.push(e2);});
  [-1,1].forEach(function(s){var w=new T.Group();w.position.set(s*.16,1.1,-.1);gg.add(w);var wb=bx(w,.3,.04,.16,sm,s*.15,.06,0);wb.rotation.z=s*.35;gW.push([w,s]);});
  A.push(function(t){if(!near(GX,GZ,8))return;var e=t-gT0,awake=e>=0&&e<4?Math.min(1,Math.min(e*3,(4-e)*3)):0;eyem.color.setHex(awake>.1?0xff6a20:0x553322);
    gE.forEach(function(x){x.scale.setScalar(.022*(1+awake*.6));});gW.forEach(function(w){w[0].rotation.z=w[1]*(awake?Math.sin(t*10)*.35*awake:0);w[0].rotation.x=awake*-.1;});});
  hit('h107_gargoyle',GX,1.1,GZ,.55,function(){gT0=NOW;sfx('pick');tone(110,70,.5,'sawtooth',.04);C.toast(['🗿 הגרגוילה פקחה עיניים כתומות, נהמה ושוב חזרה לאבן. "עוד חמש דקות", מלמלה.','🗿 גרגוילה מעורפלת מניפה כנפיים אבן וממשיכה לשמור על המגדל מפני יונים.'][rnd(2)]);});
  reg('tower_gargoyle','tower');}catch(e){ERR('gargoyle',e);}

/* 3. הארכיון: קסת ונוצה על דוכן; לחיצה גורמת לנוצה לכתוב באוויר ולנקודת דיו לטפטף */
try{var QX=-7.2,QZ=10.0,qg=grp(QX,0,QZ,0),qq,qT0=-99,qd;
  bx(qg,.5,.04,.4,M(0x4a2f18,.7),0,.9,0);bx(qg,.06,.9,.06,M(0x4a2f18,.7),-.2,.45,-.15);bx(qg,.06,.9,.06,M(0x4a2f18,.7),.2,.45,.15);bx(qg,.06,.9,.06,M(0x4a2f18,.7),.2,.45,-.15);bx(qg,.06,.9,.06,M(0x4a2f18,.7),-.2,.45,.15);
  cy(qg,.06,.09,M(0x1a1a40,.3,.2),-.1,.97,0);bx(qg,.22,.005,.16,M(0xf0e8d0,.9),.1,.925,0);
  qq=new T.Group();qq.position.set(-.1,1.05,0);qg.add(qq);var fm=M(0xf8f4e8,.6);cy(qq,.006,.3,M(0xe8e0c8,.6),0,.15,0);var fe=sp(qq,.04,.17,.012,fm,.02,.3,0);fe.rotation.z=-.3;
  qd=sp(qg,.012,.016,.012,M(0x1a1a60,.2),.1,.93,0);qd.visible=false;
  A.push(function(t){if(!near(QX,QZ,7))return;var e=t-qT0,w=e>=0&&e<3;qq.rotation.z=w?-1+Math.sin(e*7)*.12:-.3+Math.sin(t*.9)*.03;qq.position.x=w?-.1+(e/3)*.35:-.1;qq.position.y=w?.95+Math.abs(Math.sin(e*7))*.04:1.05;qd.visible=w&&e>1.5;if(qd.visible)qd.position.y=.93-Math.min(.9,(e-1.5)*.1);});
  hit('h107_inkwell',QX,.97,QZ,.5,function(){qT0=NOW;sfx('pick');tone(1200,900,.08,'triangle',.02);setTimeout(function(){tone(1100,800,.08,'triangle',.02);},200);setTimeout(function(){tone(1200,900,.08,'triangle',.02);},420);C.toast(['🪶 הנוצה כתבה משהו בשרבוט מהיר. אי אפשר לקרוא, ובכל זאת הארכיון מרוצה.','🪶 טיפת דיו ירדה לנייר. הארכיונאי קרא לזה "אמנות מודרנית".'][rnd(2)]);});
  reg('archive_inkwell','archive');}catch(e){ERR('inkwell',e);}

/* 4. יציאת הכחולים: חתול נרדם על כרית; נושם, זנב מתנדנד, לחיצה גורמת לו לגרגר */
try{var KX=8.0,KZ=-2.6,kg=grp(KX,0,KZ,-2.4),kb=new T.Group(),kT0=-99,ktail,kear;
  kg.add(kb);cy(kg,.28,.1,M(0x2a4a9a,.9),0,.05,0);var fur=M(0xe0a050,.9);
  sp(kb,.22,.11,.14,fur,0,.17,0);var kh=sp(kb,.09,.08,.08,fur,.2,.18,0);
  cn(kb,.025,.06,fur,.2,.27,.04);kear=cn(kb,.025,.06,fur,.2,.27,-.04);sp(kb,.012,.012,.012,M(0xffaaaa,.5),.28,.17,0);
  ktail=new T.Group();ktail.position.set(-.2,.15,0);kb.add(ktail);var tl=cy(ktail,.018,.3,fur,-.12,0,0);tl.rotation.z=PI/2;
  A.push(function(t){if(!near(KX,KZ,7))return;var e=t-kT0,pur=e>=0&&e<3;kb.scale.y=1+Math.sin(t*(pur?9:1.6))*(pur?.03:.04);ktail.rotation.y=Math.sin(t*(pur?3:1))*(pur?.7:.3);kear.rotation.x=pur?Math.sin(e*14)*.4:0;});
  hit('h107_cat',KX,.2,KZ,.5,function(){kT0=NOW;sfx('pick');tone(60,70,1.4,'sawtooth',.03);C.toast(['🐱 מרר. החתול התעורר, גירגר שנייה וחזר לישון, כי כל החידות האלה מעייפות.','🐱 הזנב רקד, העיניים נשארו עצומות. חתול שמוכן לכל מצב, בתנאי שיש כרית.'][rnd(2)]);});
  reg('exitb_cat','exit_b');}catch(e){ERR('cat',e);}

if(A.length)C.winAnim.push(function(t){NOW=t;for(var i=0;i<A.length;i++)A[i](t);});
});
