/* wing_r108_garden: ריצה 108 - הגן. 2 משחקים (g_green פנקייק הפרחים, g_rose מלכות הוורדים; 50/50, CASTLE.r108force) + 5 עצמים (g108_gnome, g108_squirrel, g108_hen, g108_lotus, g108_butterfly). */
addWing('r108_garden', function(C){
try{
var T=C.THREE,PI=Math.PI,inG=false,hits=[],gt=0;
var grp=new T.Group();grp.visible=false;C.scene.add(grp);grp.userData.r108=1;
var MC={};function M(c,r,m){var k=c+'_'+r+'_'+(m||0);return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:c,roughness:r==null?.85:r,metalness:m||0}));}
function mesh(par,geo,mat,x,y,z){var m=new T.Mesh(geo,mat);m.position.set(x,y,z);par.add(m);return m;}
var GB=new T.BoxGeometry(1,1,1),GS=new T.SphereGeometry(1,8,6),GC8=new T.CylinderGeometry(1,1,1,8),GCN=new T.ConeGeometry(1,1,8);
function Bx(par,w,h,d,mat,x,y,z){var m=mesh(par,GB,mat,x,y,z);m.scale.set(w,h,d);return m;}
function El(par,rx,ry,rz,mat,x,y,z){var m=mesh(par,GS,mat,x,y,z);m.scale.set(rx,ry,rz);return m;}
function Cy(par,rt,h,mat,x,y,z){var m=mesh(par,GC8,mat,x,y,z);m.scale.set(rt,h,rt);return m;}
function Cn(par,r,h,mat,x,y,z){var m=mesh(par,GCN,mat,x,y,z);m.scale.set(r,h,r);return m;}
function G(x,y,z,ry){var g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry||0;grp.add(g);return g;}
function hit(name,x,y,z,r){var h=C.mkHit(name,x,y,z,r);h.visible=false;hits.push(h);return h;}
var cp={x:0,z:0};function anim(x,z,f){C.winAnim.push(function(t){gt=t;if(inG&&Math.abs(cp.x-x)<10&&Math.abs(cp.z-z)<10)f(t);});}
var AC=null;
function tone(f,d,type,v,delay){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),n=AC.createGain(),t0=AC.currentTime+(delay||0);o.type=type||'sine';o.frequency.value=f;n.gain.setValueAtTime(v||.06,t0);n.gain.exponentialRampToValueAtTime(.0005,t0+d);o.connect(n);n.connect(AC.destination);o.start(t0);o.stop(t0+d+.02);}catch(e){}}
var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
trk.onBeforeRender=function(rd,sc,cam){cp.x=cam.position.x;cp.z=cam.position.z;var on=cam.position.x>12.8&&cam.position.z>-12&&cam.position.z<37;if(on!==inG){inG=on;grp.visible=on;hits.forEach(function(h){h.visible=on;});}};
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function head(box,title,sub){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;text-align:center;margin:4px 0',title,box);el('div','font-size:14px;opacity:.85;text-align:center;margin-bottom:8px;line-height:1.4',sub,box);return el('div','text-align:center;font-size:15px;min-height:22px;margin:6px 0',null,box);}
var BT='border-radius:14px;border:2px solid rgba(255,255,255,.3);color:#fff;cursor:pointer;touch-action:manipulation;padding:0;';
function F108(key,room){C.feat=C.feat||{};C.feat['garden_r108_'+key]=room;C.feats=C.feats||[];C.feats.push('r108:garden-'+key);}
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}last=g;
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r108force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  nf.roomId=id;nf.isR24=true;nf.isR108=true;C.r108games=C.r108games||{};C.r108games[id]=nf;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=nf;F108('game_'+key,id);
}

/* משחק 1. g_green: "פנקייק הפרחים" - חמישה עציצים בגבהים שונים בשורה. לחיצה על עציץ הופכת אותו ואת כל מי שמשמאלו. מסדרים מהנמוך (שמאל) לגבוה (ימין) */
variant('g_green','flower-flip',function(box,g){
  var N=5,st,S0,flips=0;
  function sorted(s){for(var i=1;i<N;i++)if(s[i]<s[i-1])return false;return true;}
  function flip(s,k){var a=s.slice(0,k+1).reverse();return a.concat(s.slice(k+1));}
  for(var tr=0;tr<50;tr++){S0=[1,2,3,4,5];for(var m=0;m<7;m++)S0=flip(S0,1+Math.floor(Math.random()*4));if(!sorted(S0)&&S0[4]!==5)break;}
  st=S0.slice();
  head(box,'🌷 פנקייק הפרחים','חמישה עציצים בשורה, כל אחד בגובה אחר. לחיצה על עציץ הופכת את סדר כל העציצים מהקצה השמאלי ועד אליו, כולל אותו. מסדרים מהנמוך משמאל לגבוה מימין. נתקעתם? לחצו אפס.');
  var info=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:22px;direction:rtl',null,box);
  var row=el('div','display:flex;gap:6px;justify-content:center;align-items:flex-end;direction:ltr;margin:12px 0;height:160px',null,box),cs=[];
  for(var i=0;i<N;i++)(function(i){var b=el('button',BT+'width:52px;background:#3a2a1a;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;font-size:22px;line-height:1;padding-bottom:4px',null,row);b.onclick=function(){tap(i);};cs.push(b);})(i);
  var rb=el('button',BT+'display:block;margin:6px auto;width:120px;height:48px;font-size:16px;background:#5a3a1e','איפוס',box);
  rb.onclick=function(){if(g.won)return;st=S0.slice();flips=0;paint();};
  function tap(i){if(g.won)return;if(i===0){C.sfx('bad');return;}st=flip(st,i);flips++;C.sfx('chat');paint();
    if(sorted(st))g.tm.push(setTimeout(function(){g.win('כל העציצים בשורה, מהנמוך לגבוה. הגנן מצדיע במעדר.');},450));}
  function paint(){for(var i=0;i<N;i++){var v=st[i],e=cs[i];e.style.height=(34+v*24)+'px';e.textContent=['','🌱','🌷','🌼','🌻','🌹'][v];e.style.background=['','#3a2a1a','#4a3020','#5a3a22','#6a4426','#7a4e2a'][v];}
    info.textContent='הפיכות: '+flips;}
  paint();
  g.solve=function(){var s=st.slice();for(var k=N;k>1;k--){var p=s.indexOf(k);if(p===k-1)continue;if(p>0)s=flip(s,p);s=flip(s,k-1);}st=s;paint();g.win('העציצים מסודרים.');};
});

/* משחק 2. g_rose: "מלכות הוורדים" - לוח 5x5 בחמישה אזורי צבע. שותלים ורד אחד בכל שורה, עמודה ואזור, ושני ורדים לא נוגעים (גם באלכסון) */
variant('g_rose','rose-queens',function(box,g){
  var N=5,reg,sol,sel,P=['#c0485a','#3f8f5a','#c9a640','#4a78c8','#8a5ac0'];
  function gen(){
    var p;for(var t=0;t<500;t++){p=[0,1,2,3,4];for(var i=4;i>0;i--){var j=Math.floor(Math.random()*(i+1)),x=p[i];p[i]=p[j];p[j]=x;}
      var ok=true;for(i=1;i<N;i++)if(Math.abs(p[i]-p[i-1])<2)ok=false;if(ok)break;}
    var rg=[];for(var r=0;r<N;r++){rg.push([-1,-1,-1,-1,-1]);}
    for(r=0;r<N;r++)rg[r][p[r]]=r;
    var left=N*N-N,d=[[1,0],[-1,0],[0,1],[0,-1]];
    while(left>0){var r2=Math.floor(Math.random()*N),c2=Math.floor(Math.random()*N);if(rg[r2][c2]<0)continue;var q=d[Math.floor(Math.random()*4)],rr=r2+q[0],cc=c2+q[1];
      if(rr<0||cc<0||rr>=N||cc>=N||rg[rr][cc]>=0)continue;rg[rr][cc]=rg[r2][c2];left--;}
    return {p:p,rg:rg};}
  var G0=gen();sol=G0.p;reg=G0.rg;sel=[];for(var r=0;r<N;r++)sel.push([0,0,0,0,0]);
  head(box,'🌹 מלכות הוורדים','בכל צבע ערוגה אחת. שותלים ורד אחד בדיוק בכל שורה, בכל עמודה ובכל צבע. שני ורדים לא יכולים לגעת זה בזה, גם בפינה. לחיצה שותלת, לחיצה נוספת מנקה.');
  var gr=el('div','display:grid;grid-template-columns:repeat(5,52px);gap:2px;justify-content:center;direction:ltr;margin:10px auto',null,box),cells=[];
  for(r=0;r<N;r++){cells.push([]);for(var c=0;c<N;c++)(function(r,c){var b=el('button',BT+'width:52px;height:52px;font-size:26px;line-height:1;border-radius:6px;background:'+P[reg[r][c]],null,gr);b.onclick=function(){if(g.won)return;sel[r][c]^=1;paint();C.sfx('chat');chk();};cells[r].push(b);})(r,c);}
  function ps(){var o=[];for(var r=0;r<N;r++)for(var c=0;c<N;c++)if(sel[r][c])o.push([r,c]);return o;}
  function ok(){var o=ps();if(o.length!==N)return false;var R={},Cc={},Rg={};
    for(var i=0;i<N;i++){var a=o[i];R[a[0]]=1;Cc[a[1]]=1;Rg[reg[a[0]][a[1]]]=1;for(var j=i+1;j<N;j++){var b=o[j];if(Math.abs(a[0]-b[0])<2&&Math.abs(a[1]-b[1])<2)return false;}}
    return Object.keys(R).length===N&&Object.keys(Cc).length===N&&Object.keys(Rg).length===N;}
  function paint(){for(var r=0;r<N;r++)for(var c=0;c<N;c++){cells[r][c].textContent=sel[r][c]?'🌹':'';cells[r][c].style.borderColor=sel[r][c]?'#fff':'rgba(255,255,255,.3)';}}
  function chk(){if(ok())g.tm.push(setTimeout(function(){g.win('חמישה ורדים, כל אחד בערוגה משלו ובלי לדחוף. הדבורים עושות תור מסודר.');},400));}
  paint();
  g.solve=function(){for(var r=0;r<N;r++)for(var c=0;c<N;c++)sel[r][c]=(sol[r]===c)?1:0;paint();if(ok())g.win('הוורדים ניטעו.');};
});

/* 3. g_green: גמד גינה עם חכת דיג על גדם. בלחיצה מרים את הכובע ומקפיץ את הפקק */
(function(){
  var X=17.5,Z=19.0,g=G(X,0,Z,.5),k0=-9,red=M(0xc0302a,.6),bl=M(0x2a5aa0,.8),sk=M(0xe8b898,.8),wh=M(0xf0f0e8,.9);
  Cy(g,.2,.12,M(0x8a8a82,.95),0,.06,0);
  var b=new T.Group();b.position.set(0,.12,0);g.add(b);
  Cy(b,.1,.22,bl,0,.11,0);El(b,.07,.08,.07,sk,0,.28,0);
  var hat=new T.Group();hat.position.set(0,.34,0);b.add(hat);Cn(hat,.075,.22,red,0,.1,0);
  El(b,.08,.09,.04,wh,0,.19,.07);
  var rod=new T.Group();rod.position.set(.1,.2,.1);b.add(rod);var rd=Cy(rod,.007,.6,M(0x8a6a38,.9),0,.25,.2);rd.rotation.x=.9;
  var bob=El(g,.025,.025,.025,M(0xe03030,.5),.12,.05,.6);
  C.items.g108_gnome=function(){k0=gt;C.sfx('chat');C.toast('🧙 הגמד מרים את הכובע ומברך: "נו, עדיין לא תפסתי כלום, אבל הנוף משתלם". הפקק קופץ בלי סיבה.');tone(660,.12,'triangle',.04);tone(880,.18,'triangle',.04,.12);};
  hit('g108_gnome',X,.55,Z,.55);
  anim(X,Z,function(t){var u=t-k0,q=u>=0&&u<2.4;hat.position.y=.34+(q?Math.max(0,Math.sin(u*PI/1.2))*.1:0);hat.rotation.z=q?Math.sin(u*PI/1.2)*.35:0;
    rod.rotation.x=Math.sin(t*.9)*.03;bob.position.y=.05+Math.sin(t*2)*.012+(q?Math.abs(Math.sin(u*9))*.1*(1-u/2.4):0);b.rotation.y=q?Math.sin(u*4)*.2:0;});
  F108('gnome','g_green');
})();

/* 4. g_orchard: סנאי על גדם עם אגוז; בלחיצה מקרטם ומנער את הזנב */
(function(){
  var X=36.0,Z=5.4,g=G(X,0,Z,.2),k0=-9,fr=M(0x9a5a2a,.95),bel=M(0xe8d4b0,.95);
  Cy(g,.28,.34,M(0x5a3d22,.95),0,.17,0);Cy(g,.24,.02,M(0xb08a58,.95),0,.35,0);
  var s=new T.Group();s.position.set(0,.36,0);g.add(s);
  var body=El(s,.09,.13,.09,fr,0,.15,0);El(s,.06,.08,.03,bel,0,.14,.07);
  var hd=new T.Group();hd.position.set(0,.3,.04);s.add(hd);El(hd,.065,.06,.07,fr,0,0,0);
  El(hd,.012,.012,.012,M(0x111111,.3),.03,.01,.06);El(hd,.012,.012,.012,M(0x111111,.3),-.03,.01,.06);
  Cn(hd,.018,.05,fr,.035,.07,0,0);Cn(hd,.018,.05,fr,-.035,.07,0,0);
  El(s,.03,.035,.03,M(0x7a4a22,.8),0,.22,.12);
  var tail=new T.Group();tail.position.set(0,.1,-.08);s.add(tail);El(tail,.06,.2,.05,fr,0,.17,-.04);El(tail,.05,.1,.04,fr,0,.34,-.02);
  El(s,.025,.05,.025,fr,.07,.12,.06);El(s,.025,.05,.025,fr,-.07,.12,.06);
  var cr=[];for(var i=0;i<4;i++){var c=Bx(g,.012,.012,.012,M(0xc9a064,.9),0,-9,0);c.visible=false;cr.push(c);}
  C.items.g108_squirrel=function(){k0=gt;C.sfx('chat');C.toast('🐿️ הסנאי מקרטם את האגוז בקצב של מטרונום, מנער את הזנב ושוכח לחלוטין שעמדת שם.');tone(1400,.03,'square',.02);tone(1300,.03,'square',.02,.12);tone(1500,.03,'square',.02,.24);};
  hit('g108_squirrel',X,.7,Z,.6);
  anim(X,Z,function(t){var u=t-k0,q=u>=0&&u<3;tail.rotation.x=Math.sin(t*1.2)*.05+(q?Math.sin(u*10)*.25:0);tail.rotation.z=q?Math.sin(u*6)*.2:0;
    hd.rotation.x=q?Math.sin(u*18)*.18:Math.sin(t*.8)*.03;hd.rotation.y=q?0:Math.sin(t*.5)*.4;body.scale.y=.13*(1+Math.sin(t*2.4)*.03);
    for(var i=0;i<4;i++){var c=cr[i];if(!q){c.visible=false;continue;}c.visible=true;var f=(u*1.6+i*.25)%1;c.position.set(Math.sin(i*2)*.08,.55-f*.2,.14+f*.08);c.rotation.x=u*6+i;}});
  F108('squirrel','g_orchard');
})();

/* 5. g_stable: תרנגולת עם שלושה אפרוחים בקן קש; בלחיצה מקרקרת והאפרוחים רצים בעיגול */
(function(){
  var X=31.2,Z=20.8,g=G(X,0,Z,.3),k0=-9,wh=M(0xf4efe0,.9),rd=M(0xc03a2a,.7),yl=M(0xf0c030,.8),ch=[];
  Cy(g,.55,.07,M(0xc9a64a,.98),0,.035,0);
  var hn=new T.Group();hn.position.set(0,.07,0);g.add(hn);
  El(hn,.17,.15,.2,wh,0,.17,0);El(hn,.1,.1,.04,wh,0,.22,-.2);var hd=new T.Group();hd.position.set(0,.36,.15);hn.add(hd);
  El(hd,.065,.07,.07,wh,0,0,0);Cn(hd,.02,.05,yl,0,-.01,.09,PI/2);El(hd,.014,.04,.014,rd,0,-.07,.07);Bx(hd,.015,.05,.06,rd,0,.08,0);
  El(hd,.01,.01,.01,M(0x111111,.3),.05,.015,.05);El(hd,.01,.01,.01,M(0x111111,.3),-.05,.015,.05);
  for(var i=0;i<3;i++){var c=new T.Group();g.add(c);El(c,.05,.045,.055,M(0xf5d848,.95),0,.06,0);El(c,.03,.03,.03,M(0xf5d848,.95),0,.1,.04);Cn(c,.01,.025,M(0xe08a2a,.8),0,.1,.07,PI/2);c.scale.set(1.5,1.5,1.5);ch.push(c);}
  C.items.g108_hen=function(){k0=gt;C.sfx('chat');C.toast('🐔 "קוד-קוד-קודאאא!" התרנגולת מכריזה, והאפרוחים רצים בעיגול ומתנגשים זה בזה. כרגיל.');tone(520,.07,'square',.03);tone(430,.07,'square',.03,.1);tone(520,.1,'square',.03,.2);tone(700,.2,'square',.025,.36);};
  hit('g108_hen',X,.5,Z,.7);
  anim(X,Z,function(t){var u=t-k0,q=u>=0&&u<3.2;hd.rotation.x=q?Math.sin(u*16)*.25:Math.max(0,Math.sin(t*1.7))*.3;hn.position.y=.07+(q?Math.abs(Math.sin(u*8))*.02:0);
    for(var i=0;i<3;i++){var c=ch[i],a=i*2.1;if(q){var k=Math.min(1,u/.5)*(u>2.6?Math.max(0,(3.2-u)/.6):1),R=.3+i*.08,w=u*(3+i*.4)+a;c.position.set(Math.cos(w)*R*k+(1-k)*Math.cos(a)*.3,Math.abs(Math.sin(u*12+i))*.04+.05,Math.sin(w)*R*k+(1-k)*Math.sin(a)*.3);c.rotation.y=-w;}
      else{c.position.set(Math.cos(a)*.3,.05,Math.sin(a)*.3);c.rotation.y=-a+PI;c.rotation.x=Math.max(0,Math.sin(t*2+i*1.7))*.25;}}});
  F108('hen','g_stable');
})();

/* 6. g_pond: לוטוס צף עם עלי כותרת ושלושה עלי מים; בלחיצה הפרח נפתח ונסגר */
(function(){
  var X=41.0,Z=-6.4,g=G(X,.09,Z,0),k0=-9,pk=M(0xf0a0c8,.6),pk2=M(0xf8d0e4,.6),lf=M(0x2f8a3a,.7),open=0,tgt=0,pet=[];
  g.scale.set(1.5,1.5,1.5);
  [[0,0,.34],[.55,.25,.22],[-.4,.5,.2]].forEach(function(p){Cy(g,p[2],.02,lf,p[0],0,p[1]);});
  var fl=new T.Group();fl.position.set(0,.02,0);g.add(fl);
  for(var i=0;i<8;i++){var a=i/8*PI*2,pv=new T.Group();pv.rotation.y=a;fl.add(pv);var hg=new T.Group();hg.position.set(0,0,.03);pv.add(hg);Cn(hg,.05,.2,i%2?pk:pk2,0,.1,0,0);hg.userData.o=(i%2)?1:.75;pet.push([pv,hg]);}
  El(fl,.04,.03,.04,M(0xf0c030,.6),0,.03,0);
  C.items.g108_lotus=function(){k0=gt;tgt=open>.5?0:1;C.sfx('chat');C.toast(tgt?'🪷 הלוטוס נפתח לאט, עלה אחר עלה. צפרדע על העלה הסמוך מעמידה פנים שהיא לא מסתכלת.':'🪷 הלוטוס נסגר חזרה לתוך עצמו, כמו מי שנזכר שיש לו עוד מייל לשלוח.');tone(784,.3,'sine',.03);tone(988,.35,'sine',.03,.2);};
  hit('g108_lotus',X,.25,Z,.6);
  anim(X,Z,function(t){open+=(tgt-open)*.04;for(var i=0;i<8;i++){var o=pet[i];o[1].rotation.x=.12+o[1].userData.o*open*1.15;}
    fl.position.y=.02+Math.sin(t*1.1)*.006;g.rotation.y=Math.sin(t*.3)*.08;});
  F108('lotus','g_pond');
})();

/* 7. g_rose: פרפר מרחף סביב פרח על יתד; בלחיצה מתעופף גבוה ונוחת חזרה */
(function(){
  var X=20.6,Z=-2.2,g=G(X,0,Z,0),k0=-9,st=M(0x3a7a32,.9);
  Cy(g,.15,.2,M(0xb5623a,.9),0,.1,0);Cy(g,.17,.04,M(0xb5623a,.9),0,.2,0);Cy(g,.13,.02,M(0x3a2a1c,.95),0,.215,0);
  Cy(g,.012,.6,st,0,.5,0);El(g,.07,.04,.07,M(0xe8c030,.6),0,.82,0);for(var i=0;i<6;i++){var a=i*PI/3;El(g,.05,.015,.03,M(0xf08aa8,.6),Math.cos(a)*.08,.82,Math.sin(a)*.08).rotation.y=-a;}
  var bf=new T.Group();g.add(bf);bf.scale.set(2.2,2.2,2.2);var wm=M(0xf08a30,.6),wm2=M(0x2a2a3a,.7);
  var w1=new T.Group(),w2=new T.Group();bf.add(w1);bf.add(w2);
  Bx(w1,.07,.002,.06,wm,.035,0,-.01);Bx(w2,.07,.002,.06,wm,-.035,0,-.01);Bx(w1,.04,.002,.04,wm2,.03,0,.04);Bx(w2,.04,.002,.04,wm2,-.03,0,.04);
  Cy(bf,.006,.07,wm2,0,0,0).rotation.x=PI/2;
  var hh=hit('g108_butterfly',X,1.0,Z,.5);
  C.items.g108_butterfly=function(){k0=gt;C.sfx('chat');C.toast('🦋 הפרפר מתעופף גבוה בספירלה, מצטלם מכל הזוויות ונוחת בחזרה על אותו פרח. מאוד מחושב.');tone(1086,.1,'sine',.02);tone(1318,.1,'sine',.02,.1);tone(1568,.15,'sine',.02,.2);};
  anim(X,Z,function(t){var u=t-k0,q=u>=0&&u<3,a=t*1.2,r=.3+Math.sin(t*.4)*.1,y=.95+Math.sin(t*1.7)*.12;
    if(q){var f=Math.sin(u/3*PI);y+=f*.7;r+=f*.4;a+=u*2;}
    bf.position.set(Math.cos(a)*r,y,Math.sin(a)*r);bf.rotation.y=-a+PI;var fl=Math.sin(t*28)*.9;w1.rotation.z=fl;w2.rotation.z=-fl;hh.position.set(X+bf.position.x,y,Z+bf.position.z);});
  F108('butterfly','g_rose');
})();
}catch(e){console.warn('r108_garden',e);}
});
