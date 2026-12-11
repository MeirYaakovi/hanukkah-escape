/* wing_r68_garden: 2 משחקי חדר (g_veg ערוגות הגבהים, g_pond נימפאות לבנות וורודות; CASTLE.r68force=true כופה) + 4 עצמים (עץ רימון, ערוגת תותים, גזע עם שביל נמלים, מנגל גן). */
addWing('r68_garden', function(C){
try{
var T=C.THREE,PI=Math.PI,inG=false,hits=[],gt=0;
var grp=new T.Group();grp.userData.r68skip=true;grp.visible=false;C.scene.add(grp);
function feat(id){(C.feats=C.feats||[]).push('r68:garden:'+id);}
var MC={};function M(c,r){var k=c+'_'+r;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:c,roughness:r==null?.85:r}));}
var BC={};function BM(c){return BC[c]||(BC[c]=new T.MeshBasicMaterial({color:c}));}
function mesh(par,geo,mat,x,y,z){var m=new T.Mesh(geo,mat);m.position.set(x,y,z);par.add(m);return m;}
var GB=new T.BoxGeometry(1,1,1),GS=new T.SphereGeometry(1,8,6),GC8=new T.CylinderGeometry(1,1,1,8),GCN=new T.ConeGeometry(1,1,8);
function Bx(par,w,h,d,mat,x,y,z){var m=mesh(par,GB,mat,x,y,z);m.scale.set(w,h,d);return m;}
function El(par,rx,ry,rz,mat,x,y,z){var m=mesh(par,GS,mat,x,y,z);m.scale.set(rx,ry,rz);return m;}
function Cy(par,rt,h,mat,x,y,z){var m=mesh(par,GC8,mat,x,y,z);m.scale.set(rt,h,rt);return m;}
function Cn(par,r,h,mat,x,y,z){var m=mesh(par,GCN,mat,x,y,z);m.scale.set(r,h,r);return m;}
function G(x,y,z,ry){var g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry||0;grp.add(g);return g;}
function hit(name,x,y,z,r){var h=C.mkHit(name,x,y,z,r);h.visible=false;hits.push(h);return h;}
function anim(f){C.winAnim.push(function(t){gt=t;if(inG)f(t);});}
var POMX=41.5,POMZ=2.3,BERX=16.25,BERZ=-.55,LOGX=38.6,LOGZ=-8.0,BBQX=13.9,BBQZ=9.5;
var AC=null;
function tone(f,d,type,v,delay){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),n=AC.createGain(),t0=AC.currentTime+(delay||0);o.type=type||'sine';o.frequency.value=f;n.gain.setValueAtTime(v||.06,t0);n.gain.exponentialRampToValueAtTime(.0005,t0+d);o.connect(n);n.connect(AC.destination);o.start(t0);o.stop(t0+d+.02);}catch(e){}}
var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
trk.onBeforeRender=function(rd,sc,cam){var on=cam.position.x>12.8&&cam.position.z>-12&&cam.position.z<37;if(on!==inG){inG=on;grp.visible=on;hits.forEach(function(h){h.visible=on;});}};
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function head(box,title,sub){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;text-align:center;margin:4px 0',title,box);el('div','font-size:14px;opacity:.85;text-align:center;margin-bottom:8px;line-height:1.4',sub,box);return el('div','text-align:center;font-size:15px;min-height:22px;margin:6px 0',null,box);}
var BT='border-radius:10px;border:2px solid rgba(255,255,255,.3);color:#fff;cursor:pointer;touch-action:manipulation;padding:0;';
function F68(key,room){C.feat=C.feat||{};C.feat['garden_r68_'+key]=room;feat(key);}
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);});}last=g;
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);});done(why);};
    if(old&&!old.isR68&&!C.r68force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  nf.roomId=id;nf.isR68=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=nf;(C.r68games=C.r68games||{})[id]=nf;F68('game_'+key,id);
}
function R(n){return Math.floor(Math.random()*n);}
function shuf(a){for(var i=a.length-1;i>0;i--){var j=R(i+1),t=a[i];a[i]=a[j];a[j]=t;}return a;}

/* 1. g_veg: ערוגות הגבהים - פוטושיקי 4x4 (אי-שוויונות בין ערוגות שכנות) */
variant('g_veg','bedheights',function(box,g){
  var N=4,sol=[],val=[],fixed=[],cells=[],ineq=[];
  head(box,'🥕 ערוגות הגבהים','בכל שורה ובכל עמודה ארבע ערוגות בגבהים 1 עד 4, בלי חזרות. הצד הצר של הסימן בין שתי ערוגות פונה אל הנמוכה מביניהן. חלק מהערוגות כבר נטועות. לחצו על ערוגה להחלפת גובה.');
  var info=el('div','text-align:center;font-size:15px;min-height:22px;margin:4px 0;color:#ffe9b0',null,box);
  var wrap=el('div','display:grid;grid-template-columns:repeat(7,auto);justify-content:center;align-items:center;gap:2px;margin:8px auto;direction:ltr',null,box);
  function gen(){var p=shuf([0,1,2,3]),q=shuf([0,1,2,3]),s=shuf([1,2,3,4]);sol=[];val=[];fixed=[];for(var r=0;r<N;r++){sol.push([]);val.push([0,0,0,0]);fixed.push([0,0,0,0]);for(var c=0;c<N;c++)sol[r].push(s[(p[r]+q[c])%N]);}
    var all=[];for(var r=0;r<N;r++)for(var c=0;c<N;c++)all.push([r,c]);shuf(all);for(var i=0;i<4;i++){var a=all[i];val[a[0]][a[1]]=sol[a[0]][a[1]];fixed[a[0]][a[1]]=1;}
    var pr=[];for(var r=0;r<N;r++)for(var c=0;c<N;c++){if(c<N-1)pr.push([r,c,r,c+1]);if(r<N-1)pr.push([r,c,r+1,c]);}shuf(pr);ineq=pr.slice(0,10);}
  function ok(){for(var r=0;r<N;r++)for(var c=0;c<N;c++){var v=val[r][c];if(!v)return false;for(var k=0;k<N;k++){if(k!==c&&val[r][k]===v)return false;if(k!==r&&val[k][c]===v)return false;}}
    for(var i=0;i<ineq.length;i++){var q=ineq[i],a=val[q[0]][q[1]],b=val[q[2]][q[3]];if(!((sol[q[0]][q[1]]<sol[q[2]][q[3]])?a<b:a>b))return false;}return true;}
  function paint(){var full=true;for(var r=0;r<N;r++)for(var c=0;c<N;c++){var v=val[r][c],b=cells[r*N+c];if(!v)full=false;
      var dup=false;if(v)for(var k=0;k<N;k++){if(k!==c&&val[r][k]===v)dup=true;if(k!==r&&val[k][c]===v)dup=true;}
      b.textContent=v?v:'';b.style.background=fixed[r][c]?'#2f5a8a':(dup?'#8a3a3a':(v?'#3f7a3a':'#6a5a3a'));}
    return full;}
  function sg(r,c,r2,c2){var a=sol[r][c]<sol[r2][c2];if(r===r2)return a?'<':'>';return a?'∧':'∨';}
  function findIneq(r,c,r2,c2){for(var i=0;i<ineq.length;i++){var q=ineq[i];if(q[0]===r&&q[1]===c&&q[2]===r2&&q[3]===c2)return true;}return false;}
  gen();
  for(var r=0;r<N;r++){
    for(var c=0;c<N;c++){(function(r,c){var b=el('button',BT+'width:50px;height:50px;font-weight:bold;font-size:22px',null,wrap);cells.push(b);
        b.onclick=function(){if(g.won||fixed[r][c])return;val[r][c]=(val[r][c]+1)%(N+1);tone(300+val[r][c]*110,.05,'triangle',.03);
          if(paint()){if(ok()){C.sfx('pick');g.win('הערוגות בגבהים הנכונים! הגנן מרוצה, אפילו הגזרים מיושרים.');}else info.textContent='כל הערוגות נטועות אבל משהו לא מסתדר. בדקו את הסימנים ואת החזרות.';}else info.textContent='';};})(r,c);
      if(c<N-1)el('div','width:22px;text-align:center;font-size:22px;font-weight:bold;color:#ffe9b0',findIneq(r,c,r,c+1)?sg(r,c,r,c+1):'',wrap);}
    if(r<N-1){for(var c=0;c<N;c++){el('div','height:22px;text-align:center;font-size:20px;font-weight:bold;color:#ffe9b0;line-height:22px',findIneq(r,c,r+1,c)?sg(r,c,r+1,c):'',wrap);if(c<N-1)el('div','',null,wrap);}}}
  paint();
  g.solve=function(){g.win('הערוגות בגבהים הנכונים! הגנן מרוצה, אפילו הגזרים מיושרים.');};
});

/* 2. g_pond: נימפאות לבנות וורודות - בינארי 4x4 (שתי לבנות ושתי ורודות בכל שורה ועמודה, לא שלוש רצופות) */
variant('g_pond','lilytwo',function(box,g){
  var N=4,sol=[],val=[],fixed=[],cells=[];
  head(box,'🪷 נימפאות האגם','מלאו את העלים בנימפאות. בכל שורה ובכל עמודה בדיוק שתי ורודות (🌸) ושתיים לבנות (🤍), ולא שלוש זהות ברצף. העלים הכחולים כבר נטועים. לחצו להחלפה.');
  var info=el('div','text-align:center;font-size:15px;min-height:22px;margin:4px 0;color:#ffe9b0',null,box);
  var wrap=el('div','display:grid;grid-template-columns:repeat(4,54px);gap:5px;justify-content:center;margin:8px auto;direction:ltr',null,box);
  function line(a){var n1=0,n2=0;for(var i=0;i<N;i++){if(a[i]===1)n1++;if(a[i]===2)n2++;if(i>1&&a[i]&&a[i]===a[i-1]&&a[i]===a[i-2])return false;}return n1<=2&&n2<=2;}
  function build(){var s=[];function rec(r){if(r===N)return true;var opts=shuf([[1,1,2,2],[1,2,1,2],[1,2,2,1],[2,1,1,2],[2,1,2,1],[2,2,1,1]]);
      for(var i=0;i<opts.length;i++){s[r]=opts[i];var good=true;for(var c=0;c<N&&good;c++){var col=[];for(var k=0;k<=r;k++)col.push(s[k][c]);while(col.length<N)col.push(0);if(!line(col))good=false;}if(good&&rec(r+1))return true;}return false;}
    rec(0);return s;}
  function lines(){var out=[];for(var r=0;r<N;r++)out.push(val[r].slice());for(var c=0;c<N;c++)out.push(val.map(function(x){return x[c];}));return out;}
  function ok(){var L=lines();for(var i=0;i<L.length;i++){var a=L[i],n1=0;for(var k=0;k<N;k++){if(!a[k])return false;if(a[k]===1)n1++;}if(n1!==2||!line(a))return false;}return true;}
  function paint(){var full=true;for(var r=0;r<N;r++)for(var c=0;c<N;c++){var v=val[r][c],b=cells[r*N+c];if(!v)full=false;b.textContent=v===1?'🌸':(v===2?'🤍':'');b.style.background=fixed[r][c]?'#2f5a8a':'#3a7a8a';}
    var bad=false;lines().forEach(function(a){if(!line(a))bad=true;});info.textContent=bad?'יש יותר משתיים מאותו סוג, או שלוש ברצף. בדקו שוב.':'';return full;}
  sol=build();for(var r=0;r<N;r++){val.push([0,0,0,0]);fixed.push([0,0,0,0]);}
  var all=[];for(var r=0;r<N;r++)for(var c=0;c<N;c++)all.push([r,c]);shuf(all);for(var i=0;i<6;i++){var a=all[i];val[a[0]][a[1]]=sol[a[0]][a[1]];fixed[a[0]][a[1]]=1;}
  for(var r=0;r<N;r++)for(var c=0;c<N;c++)(function(r,c){var b=el('button',BT+'width:54px;height:54px;font-size:26px',null,wrap);cells.push(b);
    b.onclick=function(){if(g.won||fixed[r][c])return;val[r][c]=(val[r][c]+1)%3;tone(420+val[r][c]*140,.05,'sine',.03);
      if(paint()){if(ok()){C.sfx('pick');g.win('האגם פורח! כל הנימפאות במקום, שתי לבנות ושתי ורודות בכל שורה.');}else info.textContent='כל העלים מלאים אבל החוקים לא מתקיימים. החליפו כמה נימפאות.';}};})(r,c);
  paint();
  g.solve=function(){g.win('האגם פורח! כל הנימפאות במקום, שתי לבנות ושתי ורודות בכל שורה.');};
});

/* 3. g_orchard: עץ רימון - רימון נושר ומתגלגל */
(function(){
  var X=POMX,Z=POMZ,g=G(X,0,Z,0),tr=M(0x6a4a30,.95),lf=M(0x3f8a34,.9),lf2=M(0x58a040,.9),rd=M(0xb8222e,.55),dk=M(0x7a1a22,.7),bs=M(0x5a3a22,.95);
  Cy(g,.2,.1,bs,0,.05,0);Cy(g,.07,1.0,tr,0,.55,0);var b1=Bx(g,.05,.5,.05,tr,.17,1.18,0);b1.rotation.z=-.7;var b2=Bx(g,.05,.45,.05,tr,-.15,1.12,.05);b2.rotation.z=.75;
  El(g,.42,.3,.42,lf,0,1.5,0);El(g,.3,.24,.3,lf2,.3,1.35,.1);El(g,.3,.22,.3,lf,-.3,1.3,-.1);El(g,.25,.2,.25,lf2,0,1.72,.05);
  var fr=[[.24,1.12,.28],[-.28,1.2,.2],[.05,1.3,-.34],[-.12,1.0,.34],[.34,1.05,-.15]],F=[];
  for(var i=0;i<fr.length;i++){var o=new T.Group();o.position.set(fr[i][0],fr[i][1],fr[i][2]);g.add(o);El(o,.075,.07,.075,rd,0,0,0);Cn(o,.025,.03,dk,0,.075,0);F.push(o);}
  var fl=El(g,.09,.04,.09,rd,0,-9,0);fl.visible=false;
  var dropT=-9,which=0,msgs=['🍎 עץ רימון! אחד משבעת המינים. לפי המסורת בכל רימון 613 גרעינים, כמניין המצוות.','🍎 הרימון נפל ונתגלגל. אל דאגה, יש עוד על העץ.','🍎 מה עושים עם רימון? פותחים מתחת למים, כדי שהמיץ לא יתיז על הבגדים.'],mi=0;
  C.items.g68_pomegranate=function(){if(gt-dropT>4){dropT=gt;which=(which+1)%F.length;}C.sfx('chat');C.toast(msgs[mi++%3]);tone(330,.08,'triangle',.03);tone(247,.14,'triangle',.03,.1);};
  hit('g68_pomegranate',X,1.2,Z,.65);
  anim(function(t){var u=t-dropT,o=F[which];
    if(dropT>0&&u<4.2){o.visible=false;fl.visible=true;
      if(u<.7){var k=u/.7;fl.position.set(o.position.x,o.position.y-k*k*(o.position.y-.09),o.position.z);}
      else{var r=Math.min(u-.7,1);fl.position.set(o.position.x+r*.35,.09,o.position.z+r*.25);fl.rotation.z=-r*6;}}
    else if(fl.visible){fl.visible=false;o.visible=true;}});
  F68('orchard-pomegranate','g_orchard');
})();

/* 4. g_rose: ערוגת תותים - קוטפים תות אחד בכל לחיצה */
(function(){
  var X=BERX,Z=BERZ,g=G(X,0,Z,0);g.scale.z=.72;var so=M(0x3a2616,.98),lf=M(0x2f8a3a,.9),lf2=M(0x4aa24a,.9),rd=M(0xd8202c,.5),wh=M(0xf4f4ee,.7),ye=M(0xf0d030,.7),gr=M(0x2a6a2a,.8),wd=M(0x6a4a2c,.95);
  Bx(g,1.2,.16,.7,wd,0,.08,0);Bx(g,1.1,.04,.6,so,0,.17,0);
  var B=[],px=[-.4,0,.4];
  for(var i=0;i<3;i++){El(g,.13,.06,.13,lf,px[i],.24,-.16);El(g,.11,.05,.11,lf2,px[i]+.05,.27,-.05);El(g,.025,.02,.025,wh,px[i]-.04,.31,-.14);El(g,.02,.015,.02,ye,px[i]+.04,.32,-.1);
    for(var k=0;k<3;k++){var o=new T.Group();o.position.set(px[i]+(k-1)*.13,.24+(k%2)*.02,.12+(k%2)*.1);g.add(o);El(o,.06,.075,.06,rd,0,0,0);El(o,.045,.015,.045,gr,0,.07,0);B.push(o);}}
  var left=B.length,regrow=[];for(var i=0;i<B.length;i++)regrow.push(0);
  var msgs=['🍓 תות שדה! מתוק ואדום. אכלתם אותו עוד לפני שהגיע לצלחת.','🍓 עוד תות. אולי זה יהיה הקינוח אחרי הסופגניות.'];
  C.items.g68_strawberry=function(){var i=0;for(;i<B.length;i++)if(B[i].visible)break;C.sfx('pick');tone(600,.05,'sine',.03);
    if(i>=B.length){C.toast('🍓 הערוגה ריקה. התותים יצמחו שוב בעוד רגע, תנו להם שמש.');return;}
    B[i].visible=false;regrow[i]=gt+6;left--;C.toast(left>0?msgs[left%2]+' נשארו '+left+'.':'🍓 קטפתם את כולם! הערוגה מבטיחה לצמוח מחדש.');};
  hit('g68_strawberry',X,.35,Z,.7);
  anim(function(t){for(var i=0;i<B.length;i++)if(!B[i].visible&&t>regrow[i]){B[i].visible=true;left++;}});
  F68('rose-strawberry','g_rose');
})();

/* 5. g_pond: גזע שכוב ושביל נמלים שסוחב פירור */
(function(){
  var X=LOGX,Z=LOGZ,g=G(X,0,Z,0),bk=M(0x5a3e26,.98),rg=M(0xc89a62,.9),mo=M(0x3f7a30,.95),an=M(0x1a1410,.7),cr=M(0xf2e8c8,.9),mu=M(0xd8c8a8,.9),mc=M(0xb8442a,.8);
  var L=1.1;
  Cy(g,.16,L,bk,0,.16,0).rotation.z=PI/2;
  var e1=Cy(g,.14,.02,rg,L/2+.001,.16,0);e1.rotation.z=PI/2;var e2=Cy(g,.14,.02,rg,-L/2-.001,.16,0);e2.rotation.z=PI/2;
  El(g,.22,.05,.1,mo,-.2,.31,.02);
  Cy(g,.03,.06,mu,.32,.35,.08);El(g,.06,.03,.06,mc,.32,.4,.08);Cy(g,.025,.05,mu,.2,.34,-.06);El(g,.05,.025,.05,mc,.2,.38,-.06);
  var A=[];for(var i=0;i<7;i++){var a=new T.Group();g.add(a);El(a,.02,.016,.016,an,-.02,0,0);El(a,.016,.014,.014,an,.01,0,0);El(a,.012,.012,.012,an,.035,0,0);if(i%3===0)El(a,.022,.018,.022,cr,-.02,.03,0);A.push(a);}
  var fast=0;
  C.items.g68_ants=function(){fast=gt+3.5;C.sfx('chat');C.toast(['🐜 שביל נמלים! כל אחת סוחבת פי שלושים ממשקלה. אני בקושי מרים סל כביסה.','🐜 הנמלים ממהרות להביא את הפירור לפני שמישהו ידרוך עליו.','🐜 הן הולכות בשורה בלי ויכוחים. אפשר ללמוד מהן.'][Math.floor(gt)%3]);tone(900,.04,'square',.015);tone(1100,.04,'square',.015,.07);};
  hit('g68_ants',X,.4,Z,.8);
  var ph=0,lt=0;
  anim(function(t){var dt=t-lt;lt=t;if(dt>.2)dt=.016;ph+=dt*(fast>t?.5:.07);
    for(var i=0;i<A.length;i++){var u=(ph+i*.14)%1,a=A[i],rev=i%2;a.position.set(rev?.45-u*.9:-.45+u*.9,.345,(i-3)*.014+Math.sin(u*9+i)*.015);a.rotation.y=rev?PI:0;}});
  F68('pond-ants','g_pond');
})();

/* 6. g_court: מנגל גן עם גחלים זוהרות ועשן */
(function(){
  var X=BBQX,Z=BBQZ,g=G(X,0,Z,PI),bl=M(0x2a2a2e,.45),mt=M(0x777779,.4),wd=M(0x6a4a2c,.95),sk=M(0x9a4a2a,.7),sk2=M(0xc86a3a,.7),sm=new T.MeshBasicMaterial({color:0xbdbdbd,transparent:true,opacity:.35,depthWrite:false});
  var em=new T.MeshBasicMaterial({color:0xff5a10});
  for(var i=0;i<3;i++){var a=i/3*PI*2+.5;var l=Cy(g,.02,.6,mt,Math.cos(a)*.3,.3,Math.sin(a)*.3);l.rotation.z=Math.cos(a)*.12;l.rotation.x=-Math.sin(a)*.12;}
  El(g,.4,.2,.4,bl,0,.62,0);Cy(g,.4,.03,mt,0,.8,0);Cy(g,.33,.03,em,0,.82,0);
  for(var i=0;i<5;i++){var x=-.24+i*.12;Cy(g,.008,.7,mt,x,.88,0).rotation.x=PI/2;}
  for(var i=0;i<3;i++){var s=Cy(g,.03,.2,i%2?sk:sk2,-.15+i*.15,.92,0);s.rotation.z=PI/2;}
  Bx(g,.05,.03,.3,wd,.5,.9,0);
  var sp=[];for(var i=0;i<4;i++){var s=El(g,.07,.07,.07,sm,0,-9,0);sp.push(s);}
  var boost=0;
  C.items.g68_grill=function(){boost=gt+4;C.sfx('chat');C.toast('🔥 מנגל קטן עם גחלים. ריח של נקניקיות, אבל המסורת של חנוכה דורשת סופגניות. האש נראית שמחה.');tone(150,.2,'sawtooth',.02);tone(190,.2,'sawtooth',.02,.12);};
  hit('g68_grill',X,.8,Z,.7);
  anim(function(t){var f=.5+.5*Math.sin(t*5.3)*Math.sin(t*3.1+1);em.color.setRGB(1,.25+.25*f+(boost>t?.12:0),.04+.05*f);
    var k=boost>t?1.6:1;for(var i=0;i<4;i++){var u=((t*.35*k)+i*.25)%1,s=sp[i];s.position.set(Math.sin(t+i*2)*.08*u,1.0+u*1.3,Math.cos(t*.8+i)*.06*u);s.scale.setScalar(.05+u*.18);}});
  F68('court-grill','g_court');
})();
}catch(e){console.warn('r68_garden',e);}
});
