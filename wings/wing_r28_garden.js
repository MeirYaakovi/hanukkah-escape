/* wing_r28_garden: ריצה 26 - הגן. 2 משחקי חדר חדשים (g_rose ארבע דבורים/חמש דבורים, g_pond גשר הברווזים; 50/50 מול הקיים, CASTLE.r28force=true כופה) + 5 עצמים (מריצה, כוורת, מכונת בועות, חמנייה, חמור). הכל גלוי ומונפש רק בגן. */
addWing('r28_garden', function(C){
try{
var T=C.THREE,PI=Math.PI,inG=false,hits=[],gt=0;
var grp=new T.Group();grp.visible=false;C.scene.add(grp);grp.userData.r28=1;
var MC={};function M(c,r,m){var k=c+'_'+r+'_'+(m||0);return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:c,roughness:r==null?.85:r,metalness:m||0}));}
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
function F28(key,room){C.feat=C.feat||{};C.feat['garden_r28_'+key]=room;C.feats=C.feats||[];C.feats.push('r28:garden-'+key);}
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}last=g;
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r28force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  nf.roomId=id;nf.isR24=true;nf.isR28=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=nf;F28('game_'+key,id);
}

/* משחק 1. g_rose: "חמש הדבורים" - מניחים חמש דבורים על לוח פרחים 5x5 כך ששתיים לא באותה שורה, עמודה או אלכסון */
variant('g_rose','five-bees',function(box,g){
  head(box,'🐝 חמש הדבורים','חמש דבורים רוצות כל אחת פרח משלה בערוגה של 5 על 5. שום שתי דבורים לא יכולות לעמוד באותה שורה, באותה עמודה או באותו אלכסון. לחצו על פרח כדי להניח או להסיר דבורה.');
  var N=5,bee={},st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:22px;direction:rtl',null,box);
  var gr=el('div','display:grid;grid-template-columns:repeat(5,54px);gap:3px;justify-content:center;direction:ltr;margin:8px auto',null,box),cells=[];
  function key(r,c){return r*N+c;}
  function list(){var a=[];for(var k in bee)a.push([(k/N)|0,k%N]);return a;}
  function bad(a,b){return a[0]===b[0]||a[1]===b[1]||Math.abs(a[0]-b[0])===Math.abs(a[1]-b[1]);}
  function conflicts(){var L=list(),cf={};for(var i=0;i<L.length;i++)for(var j=i+1;j<L.length;j++)if(bad(L[i],L[j])){cf[key(L[i][0],L[i][1])]=1;cf[key(L[j][0],L[j][1])]=1;}return cf;}
  function paint(){var cf=conflicts(),n=list().length;
    cells.forEach(function(b,k){var on=!!bee[k];b.textContent=on?'🐝':'🌼';b.style.background=on?(cf[k]?'#8a2a20':'#2a6a2a'):((((k/N)|0)+k%N)%2?'#4a6a2a':'#3a5a22');});
    st.textContent='דבורים: '+n+' מתוך 5'+(Object.keys(cf).length?' (יש התנגשות, הדבורים האדומות מפריעות זו לזו)':'');}
  function tap(r,c,sync){if(g.won)return;var k=key(r,c);if(bee[k])delete bee[k];else bee[k]=1;C.sfx('pick');paint();
    if(list().length===N&&!Object.keys(conflicts()).length){if(sync)g.win('חמש דבורים, חמישה פרחים, אפס ריבים. הכוורת שולחת תודה בזמזום.');else g.tm.push(setTimeout(function(){g.win('חמש דבורים, חמישה פרחים, אפס ריבים. הכוורת שולחת תודה בזמזום.');},350));}}
  for(var r=0;r<N;r++)for(var c=0;c<N;c++)(function(r,c){var b=el('button',BT+'height:50px;font-size:24px;border-radius:10px',null,gr);cells.push(b);b.onclick=function(){tap(r,c);};})(r,c);
  paint();
  g.solve=function(){var pos=[];(function rec(r){if(r===N)return true;for(var c=0;c<N;c++){var ok=true;for(var i=0;i<pos.length;i++)if(bad([i,pos[i]],[r,c]))ok=false;if(ok){pos.push(c);if(rec(r+1))return true;pos.pop();}}return false;})(0);
    for(var k in bee)tap((k/N)|0,k%N,true);bee={};paint();pos.forEach(function(c,r){tap(r,c,true);});};
});

/* משחק 2. g_pond: "גשר הברווזים" - ארבעה ברווזים חוצים גשר צר בלילה עם פנס אחד. עד שניים בכל חצייה, בקצב האיטי. נגמר הזמן? מתחילים מחדש */
variant('g_pond','duck-bridge',function(box,g){
  var SETS=[[1,2,5,10],[1,3,4,9],[2,3,6,8],[1,2,4,8]],TM=SETS[Math.floor(Math.random()*SETS.length)],N=4;
  var side=[0,0,0,0],lamp=0,used=0,sel={},busy=false;
  function best(){var q=[[[0,0,0,0,0],0]],seen={},res=1e9;seen['0,0,0,0,0']=0;
    while(q.length){var n=q.shift(),s=n[0],c=n[1];if(s[0]&&s[1]&&s[2]&&s[3]){res=Math.min(res,c);continue;}
      var mv=moves(s);mv.forEach(function(m){var t=m[0],cc=c+m[1],k=t.join();if(seen[k]===undefined||seen[k]>cc){seen[k]=cc;q.push([t,cc]);}});}return res;}
  function moves(s){var l=s[4],out=[],idx=[];for(var i=0;i<4;i++)if(s[i]===l)idx.push(i);
    idx.forEach(function(i){var t=s.slice();t[i]=1-l;t[4]=1-l;out.push([t,TM[i]]);});
    for(var a=0;a<idx.length;a++)for(var b=a+1;b<idx.length;b++){var t=s.slice();t[idx[a]]=1-l;t[idx[b]]=1-l;t[4]=1-l;out.push([t,Math.max(TM[idx[a]],TM[idx[b]])]);}return out;}
  var LIM=best();
  var info=head(box,'🦆 גשר הברווזים','ארבעה ברווזים צריכים לעבור בלילה גשר צר, ויש להם פנס אחד. בכל חצייה עוברים אחד או שניים עם הפנס, ובזוג מהירות החצייה היא של האיטי. בחרו ברווזים בצד הפנס ולחצו "חצו". הפנס חייב לחזור כדי שמישהו יעבור שוב. סך הכול יש '+LIM+' דקות.');
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:22px;direction:rtl',null,box);
  var row=el('div','display:flex;gap:6px;justify-content:center;direction:ltr;margin:8px 0',null,box);
  var L=el('div','flex:1;min-height:200px;background:#3a4a22;border-radius:10px;padding:6px;display:flex;flex-direction:column;gap:6px',null,row);
  var br=el('div','width:34px;background:#1c4a7a;border-radius:10px;text-align:center;font-size:20px;padding-top:70px',"🌉",row);
  var R=el('div','flex:1;min-height:200px;background:#3a4a22;border-radius:10px;padding:6px;display:flex;flex-direction:column;gap:6px',null,row);
  var go=el('button',BT+'display:block;margin:6px auto;width:170px;height:46px;font-size:16px;background:#8a5a20','חצו',box);
  function paint(){L.textContent='';R.textContent='';
    for(var i=0;i<N;i++)(function(i){var b=el('button',BT+'height:40px;font-size:15px;background:'+(sel[i]?'#2a8a3a':'#1c2a3a'),'🦆 ברווז '+TM[i]+' דק׳',side[i]?R:L);
      b.onclick=function(){if(g.won||busy)return;if(side[i]!==lamp){C.sfx('bad');return;}if(sel[i])delete sel[i];else if(Object.keys(sel).length<2)sel[i]=1;else{C.sfx('bad');return;}C.sfx('pick');paint();};})(i);
    el('div','text-align:center;font-size:18px',lamp?'🏮 הפנס בצד ימין':'🏮 הפנס בצד שמאל',lamp?R:L);
    st.textContent='זמן שעבר: '+used+' מתוך '+LIM+' דקות';}
  function cross(ids,sync){if(g.won||busy||!ids.length||ids.length>2)return;
    for(var j=0;j<ids.length;j++)if(side[ids[j]]!==lamp)return;
    var t=0;ids.forEach(function(i){side[i]=1-lamp;t=Math.max(t,TM[i]);});lamp=1-lamp;used+=t;sel={};C.sfx('pick');paint();
    if(side.every(function(v){return v===1;})){if(used<=LIM){if(sync)g.win('כולם עברו בזמן, והפנס כבר כמעט כבה. הברווזים מנפנפים בכנפיים לשלום.');else g.tm.push(setTimeout(function(){g.win('כולם עברו בזמן, והפנס כבר כמעט כבה. הברווזים מנפנפים בכנפיים לשלום.');},350));return;}}
    if(used>=LIM){busy=true;st.textContent='נגמר הזמן והפנס כבה. מתחילים מחדש.';C.sfx('bad');var rs=function(){side=[0,0,0,0];lamp=0;used=0;sel={};busy=false;paint();};if(sync)rs();else g.tm.push(setTimeout(rs,900));}}
  go.onclick=function(){cross(Object.keys(sel).map(Number));};
  paint();
  g.solve=function(){var q=[[[0,0,0,0,0],0,[]]],seen={'0,0,0,0,0':0};var path=null;
    while(q.length&&!path){var n=q.shift(),s=n[0];if(s[0]&&s[1]&&s[2]&&s[3]){if(n[1]<=LIM)path=n[2];continue;}
      var l=s[4],idx=[];for(var i=0;i<4;i++)if(s[i]===l)idx.push(i);var cand=[];
      idx.forEach(function(i){cand.push([i]);});for(var a=0;a<idx.length;a++)for(var b=a+1;b<idx.length;b++)cand.push([idx[a],idx[b]]);
      cand.forEach(function(ids){var t=s.slice(),c=0;ids.forEach(function(i){t[i]=1-l;c=Math.max(c,TM[i]);});t[4]=1-l;var cc=n[1]+c,k=t.join();if(cc<=LIM&&(seen[k]===undefined||seen[k]>cc)){seen[k]=cc;q.push([t,cc,n[2].concat([ids])]);}});}
    (path||[]).forEach(function(ids){cross(ids,true);});};
});

/* 1. g_veg: מריצה עם דלעות; לחיצה: הגלגל מסתובב ודלעת קופצת */
(function(){
  var X=31.0,Z=-5.0,g=G(X,0,Z,.5),wd=M(0x8a5a30,.85),mt=M(0x4a6a8a,.5,.4),or=M(0xe8802a,.7),gn=M(0x2a6a2a,.8),dk=M(0x222222,.9);
  var tray=Bx(g,.55,.2,.8,mt,0,.4,0);Bx(g,.45,.03,.7,M(0x2a3a4a,.6),0,.5,0);
  var wh=new T.Group();wh.position.set(0,.18,-.5);g.add(wh);var w=Cy(wh,.18,.08,dk,0,0,0);w.rotation.z=PI/2;Bx(wh,.1,.02,.02,wd,0,0,0);
  Bx(g,.04,.04,.8,wd,-.2,.4,.55).rotation.x=-.15;Bx(g,.04,.04,.8,wd,.2,.4,.55).rotation.x=-.15;
  Bx(g,.04,.3,.04,wd,-.2,.15,.45);Bx(g,.04,.3,.04,wd,.2,.15,.45);
  var pk=[[-.1,-.15,.14],[.12,.0,.12],[0,.2,.11]].map(function(p){var m=El(g,p[2],p[2]*.85,p[2],or,p[0],.6,p[1]);Cy(g,.012,.04,gn,p[0],.6+p[2]*.85,p[1]);m.userData.by=.6;return m;});
  var k0=0;
  C.items.g28_barrow=function(){k0=gt+2.2;C.sfx('chat');C.toast('🎃 המריצה גולשת מעט וקופצת על האבן. דלעת אחת קופצת החוצה, מסתכלת סביב ומחליטה לחזור. הגנן מעיד: "היא תמיד עושה את זה".');tone(220,.08,'square',.04);tone(330,.1,'square',.04,.25);};
  hit('g28_barrow',X,.5,Z,.7);
  anim(function(t){var q=(k0-t)/2.2;if(q>0){var u=1-q;wh.rotation.x=u*18;var j=Math.abs(Math.sin(u*PI*3))*.25*(1-u);pk[1].position.y=.6+j;pk[1].position.x=.12+Math.sin(u*PI)*.15;g.rotation.z=Math.sin(u*PI*4)*.03*(1-u);}else{pk[1].position.set(.12,.6,0);g.rotation.z=0;}});
  F28('barrow','g_veg');
})();

/* 2. g_orchard: כוורת קש עם דבורים מרחפות; לחיצה: להקה סוערת */
(function(){
  var X=30.5,Z=12.8,g=G(X,0,Z,.3),st=M(0xd8b050,.95),wd=M(0x8a5a30,.85),dk=M(0x1a1008,.8),bk=new T.MeshBasicMaterial({color:0xf0c020}),bl=new T.MeshBasicMaterial({color:0x222222});
  Bx(g,.9,.04,.7,wd,0,.5,0);Bx(g,.06,.5,.06,wd,-.4,.25,-.3);Bx(g,.06,.5,.06,wd,.4,.25,-.3);Bx(g,.06,.5,.06,wd,-.4,.25,.3);Bx(g,.06,.5,.06,wd,.4,.25,.3);
  [[.34,.04,.12],[.3,.14,.1],[.25,.22,.08],[.18,.3,.06]].forEach(function(l,i){El(g,l[0],.1,l[0],st,0,.58+i*.12,0);});
  El(g,.05,.04,.04,dk,0,.64,.3).scale.z=.02;
  var bees=[];for(var i=0;i<5;i++){var b=new T.Group();g.add(b);El(b,.025,.02,.02,bk,0,0,0);El(b,.01,.02,.02,bl,.0,0,0);El(b,.025,.005,.02,M(0xffffff,.5),0,.02,.0);bees.push(b);}
  var k0=0;
  C.items.g28_hive=function(){k0=gt+3;C.sfx('chat');C.toast('🐝 הכוורת מזמזמת בטירוף והדבורים יוצאות לסיבוב. אחת עושה רושם שהיא הקבלנית הראשית של הדבש.');tone(240,.4,'sawtooth',.025);tone(260,.4,'sawtooth',.025,.3);tone(220,.5,'sawtooth',.025,.7);};
  hit('g28_hive',X,.8,Z,.6);
  anim(function(t){var q=Math.max(0,(k0-t)/3),R=.35+q*.6;bees.forEach(function(b,i){var a=t*(1.8+q*3)+i*1.3;b.position.set(Math.cos(a)*R,.85+Math.sin(t*2+i)*.12+q*.3,Math.sin(a*1.3)*R);b.rotation.y=-a;});});
  F28('hive','g_orchard');
})();

/* 3. g_court: מכונת בועות על חצובה; לחיצה: פרץ בועות */
(function(){
  var X=16.5,Z=10.0,g=G(X,0,Z,.8),mt=M(0xd04a6a,.5),gy=M(0x555a60,.5,.4),bm=new T.MeshStandardMaterial({color:0xcfe8ff,transparent:true,opacity:.3,roughness:.1,depthWrite:false});
  Cy(g,.03,.9,gy,0,.45,0);Bx(g,.5,.04,.04,gy,0,.05,0);Bx(g,.04,.04,.5,gy,0,.05,0);
  Bx(g,.36,.26,.2,mt,0,.98,0);var fan=Cy(g,.09,.02,gy,.0,.98,.11);fan.rotation.x=PI/2;
  var bs=[];for(var i=0;i<8;i++){var b=mesh(g,GS,bm,0,1,0);b.visible=false;bs.push(b);}
  var k0=0;
  C.items.g28_bubbles=function(){k0=gt+3;C.sfx('chat');C.toast('🫧 המכונה פולטת ענן בועות שמרחפות מעל הדשא ופוקעות אחת אחת. כל פעם שאחת פוקעת, מישהו אומר "ווי".');for(var i=0;i<6;i++)tone(1200+i*180,.05,'sine',.025,i*.15);};
  hit('g28_bubbles',X,1.0,Z,.55);
  anim(function(t){var q=k0>t,n=q?8:3;for(var i=0;i<8;i++){var b=bs[i];if(i>=n){b.visible=false;continue;}var u=(t*.35+i/8)%1;b.visible=true;b.position.set(Math.sin(i*2+t)*.12*u+.0,1.0+u*1.4,.2+u*.8+Math.sin(i)*.15*u);b.scale.setScalar(.04+.05*((i*7)%5)/5+(q?.04:0));if(u>.93)b.visible=false;}fan.rotation.y=t*14;});
  F28('bubbles','g_court');
})();

/* 4. g_green: חמנייה בעציץ שמפנה את הראש לשמש; לחיצה: מתכופפת ומנענעת */
(function(){
  var X=19.4,Z=27.0,g=G(X,0,Z,0),pt=M(0xb4623a,.85),gn=M(0x3a8a2a,.8),yl=M(0xf4c020,.6),br=M(0x5a3a1a,.8);
  Cy(g,.2,.3,pt,0,.15,0);Cy(g,.17,.03,M(0x4a3020,.95),0,.3,0);
  var st=new T.Group();st.position.set(0,.3,0);g.add(st);Cy(st,.025,1.0,gn,0,.5,0);
  Bx(st,.2,.01,.1,gn,.12,.4,0).rotation.z=.4;Bx(st,.2,.01,.1,gn,-.12,.6,0).rotation.z=-.4;
  var hd=new T.Group();hd.position.set(0,1.0,0);st.add(hd);
  var fc=new T.Group();fc.rotation.x=-.3;hd.add(fc);
  var dsk=Cy(fc,.1,.03,br,0,0,0);dsk.rotation.x=PI/2;dsk.position.z=.0;
  for(var i=0;i<12;i++){var a=i*PI/6,p=El(fc,.035,.075,.008,yl,Math.sin(a)*.14,Math.cos(a)*.14,.0);p.rotation.z=-a;}
  var k0=0;
  C.items.g28_sunflower=function(){k0=gt+2.4;C.sfx('pick');C.toast('🌻 החמנייה מתכופפת אליכם, נראית כאילו סוף סוף מישהו שם לב אליה, ומיד חוזרת לחפש את השמש. תקרית דיפלומטית קטנה.');tone(660,.1,'sine',.03);tone(880,.14,'sine',.03,.14);};
  hit('g28_sunflower',X,.9,Z,.5);
  anim(function(t){var q=(k0-t)/2.4,u=q>0?Math.sin(Math.min(1,(1-q)*1.2)*PI):0;st.rotation.x=q>0?u*.5:Math.sin(t*.3)*.03;st.rotation.z=Math.sin(t*.25)*.08+(q>0?Math.sin(t*12)*.03*u:0);hd.rotation.y=Math.sin(t*.2)*.6;});
  F28('sunflower','g_green');
})();

/* 5. g_stable: חמור קטן על דשא; לחיצה: מרים ראש ונוער "היי-הו" */
(function(){
  var X=38.5,Z=29.0,g=G(X,0,Z,-2.2),gy=M(0x8a8680,.95),lt=M(0xc8c0b0,.95),dk=M(0x3a3632,.9),hy=M(0xd8b848,.95);
  El(g,.4,.22,.18,gy,0,.62,0);
  [[-.26,-.1],[-.26,.1],[.26,-.1],[.26,.1]].forEach(function(p){Cy(g,.035,.5,dk,p[0],.25,p[1]);});
  var nk=new T.Group();nk.position.set(.34,.7,0);g.add(nk);
  Bx(nk,.08,.3,.1,gy,.06,.1,0).rotation.z=-.5;
  var hd=new T.Group();hd.position.set(.18,.26,0);nk.add(hd);El(hd,.13,.07,.06,gy,.04,0,0);El(hd,.07,.05,.05,lt,.15,-.03,0);
  var e1=Bx(hd,.04,.14,.02,gy,-.04,.1,.04),e2=Bx(hd,.04,.14,.02,gy,-.04,.1,-.04);
  El(hd,.012,.012,.012,dk,.09,.03,.05);El(hd,.012,.012,.012,dk,.09,.03,-.05);
  var tl=new T.Group();tl.position.set(-.38,.65,0);g.add(tl);Cy(tl,.01,.3,dk,0,-.12,0).rotation.z=.15;
  Bx(g,.7,.07,.5,hy,.25,.04,.5);
  var k0=0;
  C.items.g28_donkey=function(){k0=gt+2.6;C.sfx('chat');C.toast('🫏 היי-הו, היי-הו! החמור מרים ראש, נוער בכל הכוח, ואז נעמד בשקט כאילו כלום לא קרה. הסוסים מביטים בו בכבוד.');tone(300,.3,'sawtooth',.05);tone(450,.25,'sawtooth',.05,.3);tone(300,.3,'sawtooth',.05,.6);};
  hit('g28_donkey',X,.6,Z,.65);
  anim(function(t){var q=(k0-t)/2.6;if(q>0){var u=1-q;nk.rotation.z=Math.sin(Math.min(1,u*2)*PI)*.5;hd.rotation.z=u>.1&&u<.6?Math.sin(u*40)*.15:0;}else{nk.rotation.z=-.1+Math.sin(t*.8)*.05;hd.rotation.z=0;}e1.rotation.z=Math.max(0,Math.sin(t*2.1))>.95?.5:0;e2.rotation.z=Math.max(0,Math.sin(t*1.7+1))>.95?-.5:0;tl.rotation.z=Math.sin(t*2)*.3;});
  F28('donkey','g_stable');
})();
}catch(e){console.warn('r28_garden',e);}
});
