/* wing_r60_garden: 2 משחקי חדר (g_orchard ציפורים בפרדס - היגיון מקומות, g_pond קני הסוף - מגדלי גובה; CASTLE.r60force=true כופה) + 4 עצמים (כרכומים, זיקית, שקנאי, שובך יונים). */
addWing('r60_garden', function(C){
try{
var T=C.THREE,PI=Math.PI,inG=false,hits=[],gt=0;
var grp=new T.Group();grp.visible=false;C.scene.add(grp);
function feat(id){(C.feats=C.feats||[]).push('r60:garden:'+id);}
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
function F56(key,room){C.feat=C.feat||{};C.feat['garden_r60_'+key]=room;feat(key);}
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);});}last=g;
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);});done(why);};
    if(old&&!old.isR60&&!C.r60force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  nf.roomId=id;nf.isR60=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=nf;(C.r60games=C.r60games||{})[id]=nf;F56('game_'+key,id);
}


grp.userData.r60=true;
function R(n){return Math.floor(Math.random()*n);}
function shuf(a){for(var i=a.length-1;i>0;i--){var j=R(i+1),t=a[i];a[i]=a[j];a[j]=t;}return a;}

/* 1. g_orchard: "ציפורים בפרדס" - חמש ציפורים, אחת בכל שורה/עמודה/אזור, בלי מגע */
variant('g_orchard','birds',function(box,g){
  var N=5,RC=['#d9694a','#4d9a5e','#4a7fc0','#d6b23a','#9a62b8'];
  head(box,'🐦 ציפורים בפרדס','הציבו ציפור אחת בכל שורה, בכל עמודה ובכל אזור צבע. ציפורים לא יכולות לגעת זו בזו, גם לא באלכסון. לחצו על משבצת כדי להניח או להרים.');
  var sol,reg,on,cells=[],msg;
  function mk(){
    do{sol=shuf([0,1,2,3,4]);}while(sol.some(function(c,r){return r>0&&Math.abs(c-sol[r-1])<2;}));
    reg=[];for(var i=0;i<N*N;i++)reg.push(-1);
    var fr=[];sol.forEach(function(c,r){reg[r*N+c]=r;fr.push(r*N+c);});
    var left=N*N-N,d=[[1,0],[-1,0],[0,1],[0,-1]];
    while(left>0){var p=fr[R(fr.length)],x=p%N,y=(p-x)/N,q=d[R(4)],nx=x+q[0],ny=y+q[1];
      if(nx<0||ny<0||nx>=N||ny>=N||reg[ny*N+nx]>=0)continue;reg[ny*N+nx]=reg[p];fr.push(ny*N+nx);left--;}
    on=[];for(i=0;i<N*N;i++)on.push(0);
  }
  mk();
  var grid=el('div','display:grid;grid-template-columns:repeat(5,52px);gap:3px;justify-content:center;direction:ltr;margin:8px auto',null,box);
  msg=el('div','text-align:center;font-size:14px;min-height:20px;margin:4px 0',null,box);
  function draw(){cells.forEach(function(b,i){b.textContent=on[i]?'🐦':'';b.style.background=RC[reg[i]];b.style.outline=on[i]?'3px solid #fff':'none';});}
  for(var i=0;i<N*N;i++)(function(i){var b=el('button',BT+'width:52px;height:52px;font-size:26px;border-radius:8px;',null,grid);cells.push(b);
    b.onclick=function(){if(g.won)return;on[i]=on[i]?0:1;C.sfx('pick');msg.textContent='';draw();};})(i);
  function verdict(){
    var pts=[],i;for(i=0;i<N*N;i++)if(on[i])pts.push(i);
    if(pts.length<N)return 'צריך חמש ציפורים. עד עכשיו '+pts.length+'.';
    if(pts.length>N)return 'יש יותר מחמש ציפורים.';
    var rw={},cl={},rg={};
    for(i=0;i<pts.length;i++){var p=pts[i],x=p%N,y=(p-x)/N;
      if(rw[y])return 'שתי ציפורים באותה שורה.';if(cl[x])return 'שתי ציפורים באותה עמודה.';if(rg[reg[p]])return 'שתי ציפורים באותו אזור צבע.';
      rw[y]=cl[x]=rg[reg[p]]=1;}
    for(i=0;i<pts.length;i++)for(var j=i+1;j<pts.length;j++){var a=pts[i],b=pts[j];
      if(Math.abs(a%N-b%N)<2&&Math.abs(Math.floor(a/N)-Math.floor(b/N))<2)return 'שתי ציפורים נוגעות זו בזו.';}
    return '';
  }
  var ck=el('button',BT+'display:block;margin:8px auto;min-width:140px;height:48px;font-size:17px;font-weight:bold;background:#2a6a4a','🔍 בדקו',box);
  ck.onclick=function(){if(g.won)return;var v=verdict();if(!v)g.win('כל הציפורים התמקמו! הפרדס מצייץ.');else{msg.textContent=v;tone(200,.2,'square',.03);}};
  var rs=el('button',BT+'display:block;margin:4px auto;min-width:120px;height:48px;font-size:15px;background:#5a4a30','↺ ניקוי',box);
  rs.onclick=function(){if(g.won)return;on=on.map(function(){return 0;});msg.textContent='';draw();};
  draw();
  g.solve=function(){on=on.map(function(){return 0;});sol.forEach(function(c,r){on[r*N+c]=1;});draw();ck.onclick();};
});

/* 2. g_pond: "קני הסוף" - מגדלי גובה 4x4 עם רמזי ראייה מהשוליים */
variant('g_pond','reeds',function(box,g){
  var N=4,sol,val,clue,cells=[],msg;
  head(box,'🌾 קני הסוף','בכל שורה ובכל עמודה יש קנים בגובה 1 עד 4, בלי חזרות. המספר בשוליים אומר כמה קנים רואים מאותו צד: קנה גבוה מסתיר את הנמוכים מאחוריו.');
  function vis(a){var m=0,c=0;a.forEach(function(v){if(v>m){m=v;c++;}});return c;}
  function line(a,i){return a.map(function(_,k){return a[k];});}
  function mk(){
    var base=shuf([1,2,3,4]);sol=[];
    var rows=shuf([0,1,2,3]);
    for(var r=0;r<N;r++){var row=[];for(var c=0;c<N;c++)row.push(((base[c]-1+rows[r])%N)+1);sol.push(row);}
    // clues: top[c],bottom[c],left[r],right[r]
    clue={t:[],b:[],l:[],r:[]};
    for(var k=0;k<N;k++){var col=sol.map(function(rw){return rw[k];});
      clue.t.push(vis(col));clue.b.push(vis(col.slice().reverse()));clue.l.push(vis(sol[k]));clue.r.push(vis(sol[k].slice().reverse()));}
    var keys=[];['t','b','l','r'].forEach(function(s){for(var k=0;k<N;k++)keys.push([s,k]);});
    shuf(keys).slice(0,4).forEach(function(q){clue[q[0]][q[1]]=null;});
    val=[];for(var i=0;i<N*N;i++)val.push(0);
  }
  mk();
  var grid=el('div','display:grid;grid-template-columns:repeat(6,44px);gap:3px;justify-content:center;direction:ltr;margin:8px auto',null,box);
  function clueCell(txt){return el('div','width:44px;height:44px;display:flex;align-items:center;justify-content:center;font-size:16px;font-weight:bold;color:#ffe9b0',txt,grid);}
  function cl(s,k,ar){var v=clue[s][k];return clueCell(v==null?'':ar+v);}
  clueCell('');for(var c=0;c<N;c++)cl('t',c,'▼');clueCell('');
  for(var r=0;r<N;r++){cl('l',r,'▶');
    for(c=0;c<N;c++)(function(i){var b=el('button',BT+'width:44px;height:44px;font-size:19px;font-weight:bold;border-radius:8px;',null,grid);cells.push(b);
      b.onclick=function(){if(g.won)return;val[i]=(val[i]+1)%5;C.sfx('pick');msg.textContent='';draw();};})(r*N+c);
    cl('r',r,'◀');}
  clueCell('');for(c=0;c<N;c++)cl('b',c,'▲');clueCell('');
  msg=el('div','text-align:center;font-size:14px;min-height:20px;margin:4px 0',null,box);
  var SH=['#3a2a1a','#6aa86a','#4f9a7a','#3f8a9a','#3a6ab0'];
  function draw(){cells.forEach(function(b,i){b.textContent=val[i]?String(val[i]):'';b.style.background=SH[val[i]];});}
  function verdict(){
    var i,g2=[];if(val.indexOf(0)>=0)return 'עוד לא מילאתם את כל המשבצות.';
    for(i=0;i<N;i++)g2.push(val.slice(i*N,i*N+N));
    for(i=0;i<N;i++){var col=g2.map(function(rw){return rw[i];});
      if(g2[i].slice().sort().join('')!=='1234')return 'בשורה '+(i+1)+' יש קנים באותו גובה.';
      if(col.slice().sort().join('')!=='1234')return 'בעמודה '+(i+1)+' יש קנים באותו גובה.';}
    for(i=0;i<N;i++){col=g2.map(function(rw){return rw[i];});
      if(clue.t[i]!=null&&vis(col)!==clue.t[i])return 'רמז למעלה בעמודה '+(i+1)+' לא מתקיים.';
      if(clue.b[i]!=null&&vis(col.slice().reverse())!==clue.b[i])return 'רמז למטה בעמודה '+(i+1)+' לא מתקיים.';
      if(clue.l[i]!=null&&vis(g2[i])!==clue.l[i])return 'רמז משמאל בשורה '+(i+1)+' לא מתקיים.';
      if(clue.r[i]!=null&&vis(g2[i].slice().reverse())!==clue.r[i])return 'רמז מימין בשורה '+(i+1)+' לא מתקיים.';}
    return '';
  }
  var ck=el('button',BT+'display:block;margin:8px auto;min-width:140px;height:48px;font-size:17px;font-weight:bold;background:#2a6a4a','🔍 בדקו',box);
  ck.onclick=function(){if(g.won)return;var v=verdict();if(!v)g.win('הקנים מסודרים! הברווזים עוברים בשלום.');else{msg.textContent=v;tone(200,.2,'square',.03);}};
  draw();
  g.solve=function(){val=[];sol.forEach(function(rw){rw.forEach(function(v){val.push(v);});});draw();ck.onclick();};
});

/* 3. g_rose: כרכומים שנפתחים ונסגרים */
(function(){
  var X=19.3,Z=-1.2,g=G(X,0,Z,0),st=M(0x4f8a3c,.9),pp=M(0x8a5ac8,.7),yl=M(0xf0c838,.7),sl=M(0x5a4030,1),
    pet=[];
  El(g,.75,.05,.55,sl,0,.02,0);
  var sp=[[-.4,-.1,0],[-.2,.2,1],[0,-.2,0],[.2,.15,1],[.4,-.05,0],[-.1,.0,1],[.25,-.25,1]];
  sp.forEach(function(q,i){var h=.16+((i*37)%5)*.02;Cy(g,.012,h,st,q[0],h/2,q[1]);
    var f=El(g,.05,.09,.05,q[2]?yl:pp,q[0],h+.03,q[1]);pet.push(f);});
  C.items.g60_crocus=function(){bz=gt+4;C.sfx('chat');C.toast('🌷 כרכומים סגולים וצהובים. הם נפתחים לשמש ונסגרים כשמתקרר.');tone(880,.1,'sine',.02);tone(1175,.12,'sine',.02,.12);};
  var bz=0;hit('g60_crocus',X,.2,Z,.6);
  anim(function(t){var w=bz>t?1:0;for(var i=0;i<pet.length;i++){var o=.5+.5*Math.sin(t*.5+i*.9),k=w?1:.55+.45*o;pet[i].scale.set(.05*(.7+.5*k),.09*(1.15-.35*k),.05*(.7+.5*k));}});
  F56('rose-crocus','g_rose');
})();

/* 4. g_green: זיקית על ענף ששינתה צבע */
(function(){
  var X=16.3,Z=23.2,g=G(X,0,Z,PI/2),wd=M(0x6a4a2c,.95),dk=M(0x222222,.5),rd=M(0xdd5a5a,.6),
    skin=new T.MeshStandardMaterial({color:0x5aa84a,roughness:.6}),col=new T.Color();
  var br=Cy(g,.045,.8,wd,0,.95,0);br.rotation.z=PI/2;
  var cm=new T.Group();cm.position.set(-.05,.98,0);g.add(cm);
  El(cm,.2,.1,.07,skin,0,.08,0);El(cm,.11,.09,.075,skin,.2,.14,0);
  var ey=El(cm,.035,.035,.035,skin,.26,.2,.045);El(cm,.015,.015,.015,dk,.285,.2,.065);
  var tail=new T.Mesh(new T.TorusGeometry(1,.3,6,12),skin);tail.scale.set(.09,.09,.09);tail.position.set(-.27,.05,0);cm.add(tail);
  var tg=Bx(cm,.3,.015,.015,rd,.4,.13,0);tg.visible=false;
  C.items.g60_chameleon=function(){bz=gt+3;C.sfx('chat');C.toast('🦎 זיקית! היא מחליפה צבע לפי מצב הרוח ויורה לשון ארוכה אחרי זבובים.');tone(300,.05,'square',.02);tone(1200,.04,'sine',.02,.15);};
  var bz=0;hit('g60_chameleon',X,1.1,Z,.55);
  anim(function(t){var a=bz>t;col.setHSL((t*(a?.15:.03))%1,.5,.45);skin.color.copy(col);
    ey.rotation.y=Math.sin(t*1.3)*.5;cm.rotation.z=Math.sin(t*.6)*.02;
    tg.visible=a&&Math.sin(t*6)>.4;tg.scale.x=a?1+Math.sin(t*6):1;tail.rotation.z=Math.sin(t*(a?4:.8))*.2;});
  F56('green-chameleon','g_green');
})();

/* 5. g_pond: שקנאי על יתד שמנפח כיס */
(function(){
  var X=43.4,Z=-1.0,g=G(X,0,Z,-PI/2),wd=M(0x6a4a2c,.95),wh=M(0xf2efe8,.8),og=M(0xf0a038,.6),dk=M(0x222222,.5);
  Cy(g,.08,1.0,wd,0,.5,0);
  var pl=new T.Group();pl.position.set(0,1.2,0);g.add(pl);
  El(pl,.22,.17,.14,wh,0,0,0);El(pl,.2,.1,.03,wh,-.02,.02,.14);El(pl,.2,.1,.03,wh,-.02,.02,-.14);
  var nk=new T.Group();nk.position.set(.18,.08,0);pl.add(nk);
  var neck=Cy(nk,.04,.3,wh,.04,.15,0);neck.rotation.z=-.3;
  var hd=new T.Group();hd.position.set(.1,.3,0);nk.add(hd);
  El(hd,.07,.06,.055,wh,0,0,0);Bx(hd,.34,.035,.05,og,.2,-.01,0);El(hd,.015,.015,.015,dk,.04,.03,.045);El(hd,.015,.015,.015,dk,.04,.03,-.045);
  var pouch=El(hd,.16,.02,.04,og,.17,-.04,0);
  C.items.g60_pelican=function(){bz=gt+3.5;C.sfx('chat');C.toast('🐦 שקנאי על יתד. הוא מנפח את הכיס כשהוא חושב על דגים.');tone(250,.1,'triangle',.03);tone(330,.1,'triangle',.03,.15);};
  var bz=0;hit('g60_pelican',X,1.2,Z,.55);
  anim(function(t){var a=bz>t;nk.rotation.z=a?Math.sin(t*3)*.35+.2:Math.sin(t*.7)*.06;hd.rotation.z=a?-.5+Math.sin(t*5)*.1:Math.sin(t*.5)*.05;
    pouch.scale.y=a?.02*(1+(.5+.5*Math.sin(t*3))*4.5):.02;pouch.position.y=-.04-(a?(.5+.5*Math.sin(t*3))*.03:0);});
  F56('pond-pelican','g_pond');
})();

/* 6. g_stable: שובך יונים על עמוד עם יונים מעופפות */
(function(){
  var X=38.6,Z=22.4,g=G(X,0,Z,PI/2),wd=M(0x8a5a32,.9),rf=M(0xa83a2a,.8),wh=M(0xf2f2ee,.85),dk=M(0x1c1410,.9),gy=M(0x9a9a98,.85),og=M(0xe89a38,.6);
  Cy(g,.07,2.1,wd,0,1.05,0);Bx(g,.8,.06,.8,wd,0,2.1,0);Bx(g,.64,.46,.64,wd,0,2.4,0);
  var roof=Cn(g,.6,.4,rf,0,2.85,0);roof.rotation.y=PI/4;
  [[0,.32],[0,-.32]].forEach(function(p){El(g,.07,.07,.01,dk,-.2,2.4,p[1]*1.02);El(g,.07,.07,.01,dk,.2,2.4,p[1]*1.02);});
  function dove(par,mat){var d=new T.Group();par.add(d);El(d,.11,.07,.06,mat,0,0,0);El(d,.045,.04,.04,mat,.1,.05,0);Bx(d,.03,.012,.012,og,.15,.05,0);
    var w=El(d,.07,.015,.12,mat,-.01,.03,0);d.userData.w=w;return d;}
  var ds=[dove(g,wh),dove(g,gy),dove(g,wh)];
  C.items.g60_dovecote=function(){bz=gt+5;C.sfx('chat');C.toast('🕊️ שובך יונים. כשמתקרבים היונים עולות באוויר ואז חוזרות הביתה.');tone(420,.15,'sine',.02);tone(380,.15,'sine',.02,.2);};
  var bz=0;hit('g60_dovecote',X,1.6,Z,.8);
  var PR=[[0,2.2,.37],[0,2.2,-.37],[0,3.08,0]];
  anim(function(t){var rem=bz-t,f=rem>0?Math.max(0,Math.min(1,(5-rem)/.7,rem/.7)):0;
    for(var i=0;i<3;i++){var d=ds[i],P=PR[i];
      if(f>.001){var ph=t*1.6+i*2.1,R2=.8+i*.25;
        d.position.set(P[0]+(Math.cos(ph)*R2-P[0])*f,P[1]+(2.9+i*.25-P[1])*f,P[2]+(Math.sin(ph)*R2-P[2])*f);d.rotation.y=-ph*f-(i==2?0:0);d.userData.w.rotation.x=Math.sin(t*14+i)*.7*f;}
      else{d.position.set(P[0],P[1]+(i==0?Math.max(0,Math.sin(t*3))*.015:0),P[2]);d.rotation.y=i==1?PI:0;d.userData.w.rotation.x=0;}}
  });
  F56('stable-dovecote','g_stable');
})();
}catch(e){console.warn('r60_garden',e);}
});
