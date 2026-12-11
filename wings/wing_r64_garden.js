/* wing_r64_garden: 2 משחקי חדר (g_court זהרורי הגן - הדלקת פנסים בסגנון אקארי, g_rose כיסוי הפרחים - היטורי; CASTLE.r64force=true כופה) + 4 עצמים (קורמורן, אופניים, אצטרובל, דמן). */
addWing('r64_garden', function(C){
try{
var T=C.THREE,PI=Math.PI,inG=false,hits=[],gt=0;
var grp=new T.Group();grp.visible=false;C.scene.add(grp);
function feat(id){(C.feats=C.feats||[]).push('r64:garden:'+id);}
var MC={};function M(c,r){var k=c+'_'+r;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:c,roughness:r==null?.85:r}));}
function mesh(par,geo,mat,x,y,z){var m=new T.Mesh(geo,mat);m.position.set(x,y,z);par.add(m);return m;}
var GB=new T.BoxGeometry(1,1,1),GS=new T.SphereGeometry(1,8,6),GC8=new T.CylinderGeometry(1,1,1,8),GCN=new T.ConeGeometry(1,1,8);
function Bx(par,w,h,d,mat,x,y,z){var m=mesh(par,GB,mat,x,y,z);m.scale.set(w,h,d);return m;}
function El(par,rx,ry,rz,mat,x,y,z){var m=mesh(par,GS,mat,x,y,z);m.scale.set(rx,ry,rz);return m;}
function Cy(par,rt,h,mat,x,y,z){var m=mesh(par,GC8,mat,x,y,z);m.scale.set(rt,h,rt);return m;}
function Cn(par,r,h,mat,x,y,z){var m=mesh(par,GCN,mat,x,y,z);m.scale.set(r,h,r);return m;}
function G(x,y,z,ry){var g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry||0;grp.add(g);return g;}
function hit(name,x,y,z,r){var h=C.mkHit(name,x,y,z,r);h.visible=false;hits.push(h);return h;}
function anim(f){C.winAnim.push(function(t){gt=t;if(inG)f(t);});}
var AC=null;
function tone(f,d,type,v,delay){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),n=AC.createGain(),t0=AC.currentTime+(delay||0);o.type=type||'sine';o.frequency.value=f;n.gain.setValueAtTime(v||.06,t0);n.gain.exponentialRampToValueAtTime(.0005,t0+d);o.connect(n);n.connect(AC.destination);o.start(t0);o.stop(t0+d+.02);}catch(e){}}
var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
trk.onBeforeRender=function(rd,sc,cam){var on=cam.position.x>12.8&&cam.position.z>-12&&cam.position.z<37;if(on!==inG){inG=on;grp.visible=on;hits.forEach(function(h){h.visible=on;});}};
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function head(box,title,sub){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;text-align:center;margin:4px 0',title,box);el('div','font-size:14px;opacity:.85;text-align:center;margin-bottom:8px;line-height:1.4',sub,box);return el('div','text-align:center;font-size:15px;min-height:22px;margin:6px 0',null,box);}
var BT='border-radius:14px;border:2px solid rgba(255,255,255,.3);color:#fff;cursor:pointer;touch-action:manipulation;padding:0;';
function F64(key,room){C.feat=C.feat||{};C.feat['garden_r64_'+key]=room;feat(key);}
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);});}last=g;
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);});done(why);};
    if(old&&!old.isR64&&!C.r64force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  nf.roomId=id;nf.isR64=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=nf;(C.r64games=C.r64games||{})[id]=nf;F64('game_'+key,id);
}




grp.userData.r64=true;
function R(n){return Math.floor(Math.random()*n);}
function shuf(a){for(var i=a.length-1;i>0;i--){var j=R(i+1),t=a[i];a[i]=a[j];a[j]=t;}return a;}

/* 1. g_court: "זהרורי הגן" - הדלקת פנסים: כל משבצת מוארת, שני פנסים לא רואים זה את זה, מספר על קיר = פנסים צמודים */
variant('g_court','lamps',function(box,g){
  var N=5,wall,clue,bulb,cells=[],msg,sol;
  head(box,'🏮 זהרורי הגן','הציבו פנסים כך שכל משבצת תואר. פנס מאיר ישר לארבעה כיוונים עד קיר. שני פנסים לא יכולים לראות זה את זה. מספר על אבן = כמה פנסים צמודים אליה (למעלה, למטה, מצד).');
  function lit(b){var L=[],i,d=[[1,0],[-1,0],[0,1],[0,-1]];for(i=0;i<N*N;i++)L.push(0);
    for(i=0;i<N*N;i++)if(b[i]){L[i]=1;d.forEach(function(q){var x=i%N+q[0],y=Math.floor(i/N)+q[1];while(x>=0&&y>=0&&x<N&&y<N&&!wall[y*N+x]){L[y*N+x]=1;x+=q[0];y+=q[1];}});}
    return L;}
  function sees(b){var d=[[1,0],[0,1]];for(var i=0;i<N*N;i++)if(b[i])for(var k=0;k<2;k++){var x=i%N+d[k][0],y=Math.floor(i/N)+d[k][1];while(x<N&&y<N&&!wall[y*N+x]){if(b[y*N+x])return true;x+=d[k][0];y+=d[k][1];}}return false;}
  function cnt(b,i){var x=i%N,y=Math.floor(i/N),c=0;[[1,0],[-1,0],[0,1],[0,-1]].forEach(function(q){var a=x+q[0],e=y+q[1];if(a>=0&&e>=0&&a<N&&e<N&&b[e*N+a])c++;});return c;}
  function mk(){
    var i;wall=[];for(i=0;i<N*N;i++)wall.push(0);
    shuf(wall.map(function(_,k){return k;})).slice(0,5).forEach(function(k){wall[k]=1;});
    sol=[];for(i=0;i<N*N;i++)sol.push(0);
    var L=lit(sol);
    shuf(wall.map(function(_,k){return k;})).forEach(function(k){if(wall[k]||L[k])return;sol[k]=1;L=lit(sol);});
    clue=[];for(i=0;i<N*N;i++)clue.push(wall[i]?cnt(sol,i):-1);
    bulb=[];for(i=0;i<N*N;i++)bulb.push(0);
  }
  mk();
  var grid=el('div','display:grid;grid-template-columns:repeat(5,52px);gap:3px;justify-content:center;direction:ltr;margin:8px auto',null,box);
  msg=el('div','text-align:center;font-size:14px;min-height:20px;margin:4px 0',null,box);
  function draw(){var L=lit(bulb);cells.forEach(function(b,i){
    if(wall[i]){b.textContent=clue[i];b.style.background='#2a2622';b.style.color='#ffe9b0';return;}
    b.textContent=bulb[i]?'🏮':'';b.style.background=L[i]?'#c9a437':'#3a4a3a';});}
  for(var i=0;i<N*N;i++)(function(i){var b=el('button',BT+'width:52px;height:52px;font-size:25px;font-weight:bold;border-radius:8px;',null,grid);cells.push(b);
    b.onclick=function(){if(g.won||wall[i])return;bulb[i]=bulb[i]?0:1;C.sfx('pick');msg.textContent='';draw();};})(i);
  function verdict(){var L=lit(bulb),i;
    if(sees(bulb))return 'שני פנסים רואים זה את זה.';
    for(i=0;i<N*N;i++)if(wall[i]&&cnt(bulb,i)!==clue[i])return 'מספר על אבן לא מתקיים.';
    for(i=0;i<N*N;i++)if(!wall[i]&&!L[i])return 'עדיין יש משבצות חשוכות.';
    return '';}
  var ck=el('button',BT+'display:block;margin:8px auto;min-width:140px;height:48px;font-size:17px;font-weight:bold;background:#2a6a4a','🔍 בדקו',box);
  ck.onclick=function(){if(g.won)return;var v=verdict();if(!v)g.win('הגן כולו מואר! אפשר לטייל בערב.');else{msg.textContent=v;tone(200,.2,'square',.03);}};
  var rs=el('button',BT+'display:block;margin:4px auto;min-width:120px;height:48px;font-size:15px;background:#5a4a30','↺ ניקוי',box);
  rs.onclick=function(){if(g.won)return;bulb=bulb.map(function(){return 0;});msg.textContent='';draw();};
  draw();
  g.solve=function(){bulb=sol.slice();draw();ck.onclick();};
});

/* 2. g_rose: "כיסוי הפרחים" - היטורי: מכסים מספרים כפולים בשורה/עמודה, בלי מכוסים צמודים, והשאר מחוברים */
variant('g_rose','hitori',function(box,g){
  var N=5,num,sh,sol,cells=[],msg;
  head(box,'🌸 כיסוי הפרחים','אסור שמספר יופיע פעמיים באותה שורה או עמודה בין המשבצות הגלויות. כסו מספרים כפולים בעלה (לחיצה). משבצות מכוסות לא נוגעות זו בזו, וכל הגלויות מחוברות ביניהן.');
  function conn(s){var i,st=-1,seen=[],q,n=0,tot=0;for(i=0;i<N*N;i++){seen.push(0);if(!s[i]){tot++;if(st<0)st=i;}}
    if(st<0)return false;q=[st];seen[st]=1;
    while(q.length){var p=q.pop();n++;[[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){var x=p%N+d[0],y=Math.floor(p/N)+d[1];if(x>=0&&y>=0&&x<N&&y<N&&!s[y*N+x]&&!seen[y*N+x]){seen[y*N+x]=1;q.push(y*N+x);}});}
    return n===tot;}
  function adj(s){for(var i=0;i<N*N;i++)if(s[i]){if(i%N<N-1&&s[i+1])return true;if(i+N<N*N&&s[i+N])return true;}return false;}
  function mk(){
    var base=shuf([1,2,3,4,5]),rp=shuf([0,1,2,3,4]),cp=shuf([0,1,2,3,4]),i,t;
    num=[];for(i=0;i<N*N;i++)num.push(base[(rp[Math.floor(i/N)]+cp[i%N])%N]);
    for(t=0;t<200;t++){sol=[];for(i=0;i<N*N;i++)sol.push(0);
      shuf(num.map(function(_,k){return k;})).slice(0,6).forEach(function(k){sol[k]=1;});
      if(!adj(sol)&&conn(sol))break;}
    if(adj(sol)||!conn(sol)){sol=[];for(i=0;i<N*N;i++)sol.push(0);[0,12,24].forEach(function(k){sol[k]=1;});}
    for(i=0;i<N*N;i++)if(sol[i]){var x=i%N,y=Math.floor(i/N),opt=[];
      for(var k=0;k<N;k++){if(k!==x&&!sol[y*N+k])opt.push(num[y*N+k]);if(k!==y&&!sol[k*N+x])opt.push(num[k*N+x]);}
      num[i]=opt[R(opt.length)];}
    sh=[];for(i=0;i<N*N;i++)sh.push(0);
  }
  mk();
  var grid=el('div','display:grid;grid-template-columns:repeat(5,52px);gap:3px;justify-content:center;direction:ltr;margin:8px auto',null,box);
  msg=el('div','text-align:center;font-size:14px;min-height:20px;margin:4px 0',null,box);
  function draw(){cells.forEach(function(b,i){b.textContent=sh[i]?'🍃':String(num[i]);b.style.background=sh[i]?'#2f6a35':'#c9729a';b.style.opacity=sh[i]?'.8':'1';});}
  for(var i=0;i<N*N;i++)(function(i){var b=el('button',BT+'width:52px;height:52px;font-size:24px;font-weight:bold;border-radius:8px;',null,grid);cells.push(b);
    b.onclick=function(){if(g.won)return;sh[i]=sh[i]?0:1;C.sfx('pick');msg.textContent='';draw();};})(i);
  function verdict(){var i,j;
    if(adj(sh))return 'שני עלים מכסים משבצות צמודות.';
    for(i=0;i<N;i++){var rr={},cc={};for(j=0;j<N;j++){var a=i*N+j,b2=j*N+i;
      if(!sh[a]){if(rr[num[a]])return 'מספר כפול בשורה '+(i+1)+'.';rr[num[a]]=1;}
      if(!sh[b2]){if(cc[num[b2]])return 'מספר כפול בעמודה '+(i+1)+'.';cc[num[b2]]=1;}}}
    if(!conn(sh))return 'המשבצות הגלויות לא מחוברות.';
    return '';}
  var ck=el('button',BT+'display:block;margin:8px auto;min-width:140px;height:48px;font-size:17px;font-weight:bold;background:#2a6a4a','🔍 בדקו',box);
  ck.onclick=function(){if(g.won)return;var v=verdict();if(!v)g.win('כל הפרחים מסודרים! הערוגה יפה.');else{msg.textContent=v;tone(200,.2,'square',.03);}};
  var rs=el('button',BT+'display:block;margin:4px auto;min-width:120px;height:48px;font-size:15px;background:#5a4a30','↺ ניקוי',box);
  rs.onclick=function(){if(g.won)return;sh=sh.map(function(){return 0;});msg.textContent='';draw();};
  draw();
  g.solve=function(){sh=sol.slice();draw();ck.onclick();};
});

/* 3. g_pond: קורמורן על יתד מייבש כנפיים */
(function(){
  var X=43.5,Z=-5.0,g=G(X,0,Z,PI),wd=M(0x6a4a2c,.95),bk=M(0x1e2428,.6),og=M(0xe0a030,.6),wh=M(0xeeeeee,.5),hk=M(0x8a8a7a,.7);
  Cy(g,.08,.95,wd,0,.48,0);
  var bd=new T.Group();bd.position.set(0,1.1,0);g.add(bd);
  El(bd,.2,.14,.12,bk,0,0,0);El(bd,.14,.05,.07,bk,-.22,-.04,0);
  var nk=new T.Group();nk.position.set(.15,.06,0);bd.add(nk);
  var nc=Cy(nk,.035,.3,bk,.03,.14,0);nc.rotation.z=-.15;
  var hd=new T.Group();hd.position.set(.06,.3,0);nk.add(hd);
  El(hd,.06,.045,.045,bk,0,0,0);Bx(hd,.13,.02,.025,hk,.09,0,0);Bx(hd,.03,.03,.03,hk,.15,-.015,0);El(hd,.03,.02,.04,og,.05,-.025,0);El(hd,.01,.01,.01,wh,.04,.02,.04);El(hd,.01,.01,.01,wh,.04,.02,-.04);
  var wl=[],ws=[1,-1];
  ws.forEach(function(s){var p=new T.Group();p.position.set(-.02,.06,.1*s);bd.add(p);El(p,.1,.012,.22,bk,-.04,0,.2*s);p.userData.s=s;wl.push(p);});
  C.items.g64_cormorant=function(){bz=gt+3.5;C.sfx('chat');C.toast('🐦 קורמורן. אין לו שמן בנוצות, אז הוא פורש כנפיים ומתייבש בשמש אחרי הצלילה.');tone(180,.15,'sawtooth',.02);tone(220,.12,'sawtooth',.02,.2);};
  var bz=0;hit('g64_cormorant',X,1.2,Z,.55);
  anim(function(t){var a=bz>t;
    wl.forEach(function(p){p.rotation.x=-p.userData.s*(a?.3+.6*Math.abs(Math.sin(t*7)):.15+Math.sin(t*.8)*.05);});
    nk.rotation.z=a?.4+Math.sin(t*5)*.25:Math.sin(t*.6)*.06;hd.rotation.z=a?-.6:Math.sin(t*.4)*.05;});
  F64('pond-cormorant','g_pond');
})();

/* 4. g_stable: אופניים נשענים על הקיר עם גלגלים מסתובבים וצלצול */
(function(){
  var X=27.5,Z=32.9,g=G(X,0,Z,0);g.scale.set(.85,.85,.85),fr=M(0xc23a2a,.5),bl=M(0x222222,.7),mt=M(0xb8b8b0,.4),sd=M(0x3a2a1a,.8);
  var TG=new T.TorusGeometry(1,.07,6,16),sp=[];
  function wheel(x){var w=new T.Group();w.position.set(x,.34,0);g.add(w);var tr=new T.Mesh(TG,bl);tr.scale.set(.34,.34,.34);w.add(tr);
    Bx(w,.62,.012,.012,mt,0,0,0);var b2=Bx(w,.62,.012,.012,mt,0,0,0);b2.rotation.z=PI/2;sp.push(w);return w;}
  wheel(-.45);wheel(.45);
  function bar(x1,y1,x2,y2,mat){var m=Bx(g,Math.sqrt((x2-x1)*(x2-x1)+(y2-y1)*(y2-y1)),.03,.03,mat,(x1+x2)/2,(y1+y2)/2,0);m.rotation.z=Math.atan2(y2-y1,x2-x1);}
  bar(-.45,.34,-.05,.36,fr);bar(-.05,.36,.2,.8,fr);bar(-.45,.34,.2,.8,fr);bar(.2,.8,.38,.82,fr);bar(.45,.34,.3,.8,fr);bar(-.05,.36,.45,.34,fr);
  Bx(g,.2,.05,.06,sd,-.08,.88,0);Bx(g,.03,.1,.03,mt,-.08,.82,0);Bx(g,.03,.1,.03,mt,.3,.86,0);Bx(g,.05,.03,.4,mt,.3,.93,0);
  var bell=El(g,.045,.04,.045,mt,.3,.98,.08);
  var bz=0,spin=0,last=0;
  C.items.g64_bike=function(){bz=gt+4;spin=14;C.sfx('chat');C.toast('🚲 אופניים של האיכר. גלגלים מסתובבים, והפעמון מצלצל "טרינג"!');tone(1760,.25,'sine',.04);tone(2093,.3,'sine',.03,.12);};
  hit('g64_bike',X,.6,Z,.8);
  anim(function(t){var dt=Math.min(.1,Math.max(0,t-last));last=t;if(spin>0){spin=Math.max(0,spin-dt*3.5);for(var i=0;i<sp.length;i++)sp[i].rotation.z-=spin*dt;}
    bell.scale.y=bz>t?.04*(1+.3*Math.sin(t*40)):.04;});
  F64('stable-bike','g_stable');
})();

/* 5. g_green: אצטרובל על כן שנפתח ונסגר לפי הלחות */
(function(){
  var X=15.5,Z=25.9,g=G(X,0,Z,0);g.scale.set(1.3,1.3,1.3),wd=M(0x6a4a2c,.95),pc=M(0x8a5a30,.85),pd=M(0x6a4020,.9);
  Cy(g,.06,.5,wd,0,.25,0);Cy(g,.2,.04,wd,0,.52,0);
  var sc=[],py=g;
  var rings=[[.1,.62,6],[.16,.7,7],[.18,.8,7],[.14,.9,6],[.08,.98,5]];
  rings.forEach(function(rg,k){for(var i=0;i<rg[2];i++){var p=new T.Group();p.position.set(0,rg[1],0);p.rotation.y=i/rg[2]*PI*2+k*.5;g.add(p);
    var s=Bx(p,.12,.015,.07,k%2?pc:pd,rg[0],0,0);s.userData.o=1;sc.push(s);}});
  El(g,.07,.1,.07,pd,0,.78,0);
  C.items.g64_pinecone=function(){bz=gt+5;C.sfx('chat');C.toast('🌲 אצטרובל על כן. כשהאוויר לח הקשקשים נסגרים, וכשהוא יבש הם נפתחים.');tone(520,.08,'triangle',.03);tone(390,.1,'triangle',.03,.1);};
  var bz=0;hit('g64_pinecone',X,.9,Z,.55);
  anim(function(t){var cl=bz>t?.5+.5*Math.sin(t*5):.5+.5*Math.sin(t*.35);
    for(var i=0;i<sc.length;i++)sc[i].rotation.z=-.15-.9*(1-cl);});
  F64('green-pinecone','g_green');
})();

/* 6. g_veg: דמן על סלע שמזדקף ושורק */
(function(){
  var X=26.5,Z=-2.9,g=G(X,0,Z,-PI/2);g.scale.set(.9,.9,.9),rk=M(0x7a7a72,.95),fur=M(0x7a5a3a,.95),lt=M(0xc4a77a,.9),dk=M(0x1c1410,.5);
  El(g,.55,.3,.42,rk,0,.15,0);El(g,.3,.18,.25,rk,.4,.1,.1);
  var h=new T.Group();h.position.set(0,.4,0);g.add(h);
  El(h,.22,.12,.14,fur,0,.04,0);El(h,.1,.1,.09,fur,.2,.1,0);El(h,.05,.04,.05,lt,.3,.08,0);
  El(h,.02,.02,.02,dk,.33,.09,0);El(h,.015,.015,.015,dk,.27,.15,.05);El(h,.015,.015,.015,dk,.27,.15,-.05);
  El(h,.03,.04,.015,fur,.16,.2,.06);El(h,.03,.04,.015,fur,.16,.2,-.06);
  var bz=0;
  C.items.g64_hyrax=function(){bz=gt+3;C.sfx('chat');C.toast('🐾 דמן סלעים! קרוב משפחה של הפיל, ומזהיר את הלהקה בשריקה כשיש סכנה.');tone(1500,.12,'sine',.03);tone(1200,.25,'sine',.03,.14);};
  hit('g64_hyrax',X,.4,Z,.45);
  anim(function(t){var a=bz>t;h.rotation.z=a?.55+Math.sin(t*9)*.05:Math.sin(t*.5)*.04;h.position.y=a?.46:.4;h.rotation.y=a?0:Math.sin(t*.3)*.5;});
  F64('veg-hyrax','g_veg');
})();
}catch(e){console.warn('r64_garden',e);}
});
