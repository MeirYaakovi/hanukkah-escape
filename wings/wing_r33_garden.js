/* wing_r33_garden: ריצה 32 - הגן. 2 משחקי חדר (g_stable מאזני החציר, g_rose מבוך הדבורה; 50/50 מול הקיים, CASTLE.r33force=true כופה) + 4 עצמים (ארנב, דג קופץ, שעון שמש, תיבת דואר). */
addWing('r33_garden', function(C){
try{
var T=C.THREE,PI=Math.PI,inG=false,hits=[],gt=0;
var grp=new T.Group();grp.visible=false;C.scene.add(grp);grp.userData.r33=1;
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
function F32(key,room){C.feat=C.feat||{};C.feat['garden_r33_'+key]=room;C.feats=C.feats||[];C.feats.push('r33:garden-'+key);}
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}last=g;
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r33force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  nf.roomId=id;nf.isR24=true;nf.isR33=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=nf;F32('game_'+key,id);
}



/* משחק 1. g_stable: "מאזני החציר" - חמש חבילות חציר במשקלים שונים; מחלקים לשני צידי המאזניים עד שהם מאוזנים */
variant('g_stable','haybalance',function(box,g){
  head(box,'⚖️ מאזני החציר','לפניכם חמש חבילות חציר ומאזניים. לחצו על חבילה כדי להעביר אותה בין הצד הימני לצד השמאלי. המאזניים צריכים להראות אותו משקל בשני הצדדים.');
  var W=[],sol=[],side=[0,0,0,0,0],moves=0;
  (function gen(){var a=1+Math.floor(Math.random()*4),b=1+Math.floor(Math.random()*4),c=2+Math.floor(Math.random()*4);
    W=[a+b,c,a,b+c,Math.max(1,Math.abs(a+b-c)||2)];
    /* פתרון מובטח: א+ב+ג'... נבנה: צד1={W0,W1... } ממש נחפש בכוח גס */
    var best=null;for(var m=1;m<31;m++){var l=0,r=0;for(var i=0;i<5;i++){if(m>>i&1)l+=W[i];else r+=W[i];}if(l===r){best=m;break;}}
    if(!best){W=[3,5,2,4,6];best=0;for(var m2=1;m2<31;m2++){var l2=0,r2=0;for(var j=0;j<5;j++){if(m2>>j&1)l2+=W[j];else r2+=W[j];}if(l2===r2){best=m2;break;}}}
    for(var k=0;k<5;k++)sol.push(best>>k&1);
    if(best===0)sol=[1,1,0,0,0];
  })();
  var st=el('div','text-align:center;font-size:16px;color:#ffe9b0;min-height:24px;direction:rtl',null,box);
  var row=el('div','display:flex;gap:8px;justify-content:center;direction:ltr;margin:8px 0',null,box),cols=[];
  ['צד שמאל','צד ימין'].forEach(function(t,p){var c=el('div','flex:1;min-height:150px;background:#3a2a1a;border-radius:12px;border:2px solid rgba(255,255,255,.3);padding:6px;display:flex;flex-direction:column;gap:5px;align-items:center',null,row);el('div','font-size:13px;opacity:.8',t,c);cols.push(c);});
  var pool=el('div','display:flex;gap:6px;justify-content:center;flex-wrap:wrap;direction:ltr;margin:6px 0',null,box);
  function sums(){var l=0,r=0;for(var i=0;i<5;i++){if(side[i]===1)l+=W[i];else if(side[i]===2)r+=W[i];}return [l,r];}
  function paint(){cols.forEach(function(c){while(c.children.length>1)c.removeChild(c.lastChild);});pool.textContent='';
    for(var i=0;i<5;i++){(function(i){var b=el('button',BT+'min-width:64px;min-height:52px;font-size:16px;background:#b8923a',('🌾 '+W[i]),side[i]===0?pool:cols[side[i]-1]);b.style.width=side[i]===0?'72px':'90%';b.onclick=function(){tap(i);};})(i);}
    var s=sums();st.textContent='שמאל: '+s[0]+' · ימין: '+s[1]+' · מהלכים: '+moves;}
  function tap(i,sync){if(g.won)return;side[i]=(side[i]+1)%3;moves++;C.sfx('pick');paint();
    var s=sums(),all=side.every(function(v){return v>0;});
    if(all&&s[0]===s[1]){var m='המאזניים מתיישרים בדיוק. הסוס מהנהן בכבוד: מישהו סוף סוף מבין חציר.';if(sync)g.win(m);else g.tm.push(setTimeout(function(){g.win(m);},350));}}
  paint();
  g.solve=function(){side=[0,0,0,0,0];sol.forEach(function(v,i){side[i]=0;});sol.forEach(function(v,i){side[i]=v?1:2;});paint();
    var s=sums();if(s[0]===s[1]){moves++;g.win('המאזניים מתיישרים בדיוק. הסוס מהנהן בכבוד: מישהו סוף סוף מבין חציר.');}};
});

/* משחק 2. g_rose: "מבוך הדבורה" - מוליכים דבורה במבוך שיחי ורדים עד לפרח */
variant('g_rose','beemaze',function(box,g){
  head(box,'🐝 מבוך הדבורה','הדבורה (🐝) רוצה להגיע לוורד האדום (🌹) בקצה השני של מבוך השיחים. השתמשו בחצים כדי להזיז אותה. אי אפשר לעבור דרך שיחים.');
  var N=5,wall=[],vis=[],path=[];
  for(var i=0;i<N*N;i++){wall.push([1,1,1,1]);vis.push(false);} /* 0 למעלה,1 ימין,2 מטה,3 שמאל */
  var DX=[0,1,0,-1],DY=[-1,0,1,0],stack=[0];vis[0]=true;
  while(stack.length){var cu=stack[stack.length-1],cx=cu%N,cy=(cu/N)|0,opts=[];
    for(var d=0;d<4;d++){var nx=cx+DX[d],ny=cy+DY[d];if(nx>=0&&nx<N&&ny>=0&&ny<N&&!vis[ny*N+nx])opts.push(d);}
    if(!opts.length){stack.pop();continue;}
    var d2=opts[Math.floor(Math.random()*opts.length)],nn=(cy+DY[d2])*N+cx+DX[d2];wall[cu][d2]=0;wall[nn][(d2+2)%4]=0;vis[nn]=true;stack.push(nn);}
  /* BFS לפתרון */
  var goal=N*N-1,prev={0:-1},dirTo={},q=[0];
  while(q.length){var u=q.shift();if(u===goal)break;for(var e=0;e<4;e++){if(wall[u][e])continue;var v=(((u/N)|0)+DY[e])*N+(u%N)+DX[e];if(prev[v]===undefined){prev[v]=u;dirTo[v]=e;q.push(v);}}}
  var cur=goal;while(cur!==0){path.unshift(dirTo[cur]);cur=prev[cur];}
  var pos=0,moves=0,st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:22px;direction:rtl',null,box);
  var gr=el('div','display:grid;grid-template-columns:repeat(5,48px);justify-content:center;direction:ltr;margin:8px auto;background:#2f6a2a;padding:4px;border-radius:8px',null,box),cells=[];
  for(var k=0;k<N*N;k++){var w=wall[k],c=el('div','width:48px;height:48px;box-sizing:border-box;font-size:28px;text-align:center;line-height:48px;border-style:solid;border-color:#0f3a14;border-width:'+[0,1,2,3].map(function(z){return w[z]?'4px':'0';}).join(' ')+';background:#5aa04a',null,gr);cells.push(c);}
  var pad=el('div','display:grid;grid-template-columns:repeat(3,56px);gap:6px;justify-content:center;direction:ltr;margin:8px auto',null,box);
  function paint(){cells.forEach(function(c,k){c.textContent=k===pos?'🐝':k===goal?'🌹':'';});st.textContent='צעדים: '+moves;}
  function move(d,sync){if(g.won)return;if(wall[pos][d]){C.sfx('bad');return;}pos=((pos/N|0)+DY[d])*N+pos%N+DX[d];moves++;C.sfx('pick');paint();
    if(pos===goal){var m='הדבורה מגיעה לוורד ושותה טיפת צוף. היא מזמזמת מנגינה של ניצחון, בערך.';if(sync)g.win(m);else g.tm.push(setTimeout(function(){g.win(m);},350));}}
  [[null],[0,'▲'],[null],[3,'◀'],[null],[1,'▶'],[null],[2,'▼'],[null]].forEach(function(a){if(a[0]===null||a[0]===undefined){el('div','',null,pad);return;}var b=el('button',BT+'height:56px;font-size:22px;background:#6a3a8a',a[1],pad);b.onclick=function(){move(a[0]);};});
  paint();
  g.solve=function(){pos=0;path.forEach(function(d){move(d,true);});};
});

/* 1. g_veg: ארנב בגינת הירק; לחיצה: מזדקף, מניע אוזניים ונעלם לשנייה בחור */
(function(){
  var X=33.4,Z=-7.2,g=G(X,0,Z,-.8),fu=M(0xb8a898,.95),wh=M(0xf2ece4,.9),pk=M(0xe8a0a0,.8),dk=new T.MeshBasicMaterial({color:0x111111}),ho=M(0x2a1c10,1);
  Cy(g,.3,.02,ho,0,.01,0);
  var rb=new T.Group();rb.position.set(0,0,0);g.add(rb);
  El(rb,.16,.14,.2,fu,0,.16,0);El(rb,.09,.09,.09,fu,0,.3,.12);El(rb,.04,.04,.04,wh,0,.14,-.2);
  var e1=new T.Group(),e2=new T.Group();e1.position.set(-.03,.36,.12);e2.position.set(.03,.36,.12);rb.add(e1);rb.add(e2);
  El(e1,.025,.12,.012,fu,0,.1,0);El(e1,.012,.09,.008,pk,0,.1,.01);El(e2,.025,.12,.012,fu,0,.1,0);El(e2,.012,.09,.008,pk,0,.1,.01);
  El(rb,.01,.01,.01,dk,-.04,.33,.2);El(rb,.01,.01,.01,dk,.04,.33,.2);
  var k0=0;
  C.items.g33_rabbit=function(){k0=gt+3;C.sfx('chat');C.toast('🐰 הארנב מזדקף, מניע אוזניים, בודק אם יש גזר חופשי, ונעלם בחור. אחרי רגע הוא מציץ שוב. הגזרים בטוחים. לבינתיים.');tone(900,.04,'sine',.03);tone(700,.05,'sine',.03,.15);};
  hit('g33_rabbit',X,.25,Z,.5);
  anim(function(t){var q=(k0-t)/3,y=0;if(q>0){var u=1-q;y=u<.15?-.4*(1-u/.15)+0:u<.7?0:-.4*((u-.7)/.3)*(u>.85?1:.5);if(u>.2&&u<.5)y=.06+Math.abs(Math.sin(u*20))*.04;}
    rb.position.y=y;e1.rotation.z=Math.sin(t*(q>0?18:1.2))*(q>0?.3:.05);e2.rotation.z=-Math.sin(t*(q>0?18:1.2)+1)*(q>0?.3:.05);});
  F32('rabbit','g_veg');
})();

/* 2. g_pond: דג קופץ מהמים; לחיצה: קשת קפיצה ושפריץ */
(function(){
  var X=41.2,Z=-5.2,g=G(X,0,Z,.3),fb=M(0xe8802a,.5),fw=M(0xf4d8a0,.6),dk=new T.MeshBasicMaterial({color:0x111111}),dr=new T.MeshBasicMaterial({color:0xbfe8ff});
  var fi=new T.Group();g.add(fi);El(fi,.13,.06,.05,fb,0,0,0);var tl=Cn(fi,.04,.09,fb,-.15,0,0);tl.rotation.z=PI/2;El(fi,.015,.015,.015,dk,.08,.02,.04);El(fi,.05,.02,.03,fw,0,.04,0);
  fi.visible=false;
  var ds=[];for(var i=0;i<5;i++){var d=mesh(g,GS,dr,0,0,0);d.scale.setScalar(.02);d.visible=false;ds.push(d);}
  var k0=0;
  C.items.g33_fish=function(){k0=gt+2;C.sfx('chat');C.toast('🐟 דג כתום קופץ מהאגם בקשת יפה, מסתובב באוויר ונוחת בפליץ. הברווזים מעמידים פנים שלא ראו.');tone(600,.06,'sine',.04);tone(900,.05,'sine',.04,.3);tone(300,.1,'sine',.05,.7);};
  hit('g33_fish',X,.2,Z,.6);
  anim(function(t){var q=(k0-t)/2,on=q>0&&q<1.9;fi.visible=on;if(on){var u=1-q;var s=Math.min(1,u/.9);fi.position.set(-.5+s*1.0,Math.sin(s*PI)*.65,0);fi.rotation.z=Math.cos(s*PI)*.9;
      ds.forEach(function(d,i){var v=Math.max(0,u-.85-i*.03)*2;d.visible=v>0&&v<1;d.position.set(.5+Math.cos(i*1.3)*v*.3,Math.sin(v*PI)*.3,Math.sin(i*1.3)*v*.3);});}else ds.forEach(function(d){d.visible=false;});});
  F32('fish','g_pond');
})();

/* 3. g_green: שעון שמש; לחיצה: הצל מסתובב ומראה "שעה" */
(function(){
  var X=21.8,Z=17.4,g=G(X,0,Z,0),st=M(0xb4b0a4,.9),br=M(0xb8923a,.4,.6),sh=new T.MeshBasicMaterial({color:0x222222,transparent:true,opacity:.55,depthWrite:false});
  Cy(g,.14,.7,st,0,.35,0);Cy(g,.36,.06,st,0,.73,0);
  var pl=Cy(g,.3,.01,br,0,.77,0);
  var gn=Cn(g,.04,.2,br,0,.88,0);gn.rotation.x=-.4;
  var sw=new T.Group();sw.position.set(0,.785,0);g.add(sw);var sb=Bx(sw,.03,.004,.26,sh,0,0,.13);
  for(var i=0;i<12;i++){var a=i*PI/6;Bx(g,.012,.004,.05,M(0x2a2a2a,.9),Math.sin(a)*.24,.785,-Math.cos(a)*.24).rotation.y=-a;}
  var k0=0,hr=0;
  C.items.g33_sundial=function(){k0=gt+3;hr=(hr+1+Math.floor(Math.random()*5))%12;C.sfx('chat');C.toast('🕰️ הצל על שעון השמש זז ומצביע על שעה חדשה. הוא מתעקש שזה בדיוק הזמן ושאין מה להתווכח עם השמש.');tone(660,.1,'sine',.03);tone(880,.15,'sine',.03,.2);};
  hit('g33_sundial',X,.8,Z,.5);
  anim(function(t){var tg=hr*PI/6,q=k0-t;sw.rotation.y+=(tg-sw.rotation.y)*.05;gn.rotation.z=q>0?Math.sin(t*20)*.05:0;});
  F32('sundial','g_green');
})();

/* 4. g_court: תיבת דואר; לחיצה: הדגל עולה ומכתב מציץ */
(function(){
  var X=17.4,Z=2.6,g=G(X,0,Z,.5),po=M(0x6a4a2a,.9),bx=M(0xc03a2a,.55),wh=M(0xf4f0e0,.85),fl=M(0xe8c020,.5);
  Cy(g,.04,.9,po,0,.45,0);Bx(g,.34,.22,.22,bx,0,1.0,0);El(g,.17,.11,.11,bx,0,1.1,0);
  var fg=new T.Group();fg.position.set(.18,1.05,0);g.add(fg);Bx(fg,.015,.15,.015,po,0,.07,0);Bx(fg,.1,.05,.01,fl,.05,.14,0);
  var lt=Bx(g,.12,.01,.08,wh,.12,.96,.13);lt.rotation.z=.15;lt.visible=false;
  var k0=0;
  C.items.g33_mailbox=function(){k0=gt+3;C.sfx('chat');C.toast('📮 הדגל האדום קופץ למעלה ומכתב מציץ מהתיבה. "לדייר היקר של הגן: נא להפסיק לדרוך על הפרחים. בכבוד, הפרחים."');tone(520,.07,'triangle',.04);tone(780,.1,'triangle',.04,.12);};
  hit('g33_mailbox',X,1.0,Z,.5);
  anim(function(t){var q=(k0-t)/3,up=q>0&&q<2.7;fg.rotation.z+=((up?-1.4:0)-fg.rotation.z)*.12;lt.visible=up;});
  F32('mailbox','g_court');
})();
}catch(e){console.warn('r33_garden',e);}
});
