/* wing_r63_garden: ריצה 63 - הגן. משחק אחד (g_orchard גחליליות בפרדס; 50/50, CASTLE.r63force) + 4 עצמים (דלעת מתנפחת, שקד פורח, מזח עם פעמון, דוכן לימונדה). */
addWing('r63_garden', function(C){
try{
var T=C.THREE,PI=Math.PI,inG=false,hits=[],gt=0;
var grp=new T.Group();grp.visible=false;C.scene.add(grp);grp.userData.r63=1;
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
function F60(key,room){C.feat=C.feat||{};C.feat['garden_r63_'+key]=room;C.feats=C.feats||[];C.feats.push('r63:garden-'+key);}
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}last=g;
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r63force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  nf.roomId=id;nf.isR24=true;nf.isR63=true;C.r63games=C.r63games||{};C.r63games[id]=nf;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=nf;F60('game_'+key,id);
}


/* משחק 2. g_orchard: "גחליליות בפרדס" - Light Up 5x5. כל גחלילית מאירה שורה ועמודה עד סלע. להאיר הכול, ושתי גחליליות אינן רואות זו את זו */
variant('g_orchard','firefly-light',function(box,g){
  var N=5,blk,lamp,sol;
  function lit(L){var o=[];for(var r=0;r<N;r++){o.push([0,0,0,0,0]);}
    for(var r=0;r<N;r++)for(var c=0;c<N;c++)if(L[r][c]){var d=[[0,1],[0,-1],[1,0],[-1,0]];o[r][c]=Math.max(o[r][c],1);d.forEach(function(e){var y=r+e[0],x=c+e[1];while(y>=0&&y<N&&x>=0&&x<N&&!blk[y][x]){o[y][x]=Math.max(o[y][x],1);if(L[y][x])o[r][c]=2;y+=e[0];x+=e[1];}});}
    return o;}
  function conflict(L){for(var r=0;r<N;r++)for(var c=0;c<N;c++)if(L[r][c]){var d=[[0,1],[0,-1],[1,0],[-1,0]];for(var k=0;k<4;k++){var y=r+d[k][0],x=c+d[k][1];while(y>=0&&y<N&&x>=0&&x<N&&!blk[y][x]){if(L[y][x])return true;y+=d[k][0];x+=d[k][1];}}}return false;}
  function mk(){blk=[];lamp=[];sol=[];for(var r=0;r<N;r++){blk.push([0,0,0,0,0]);lamp.push([0,0,0,0,0]);sol.push([0,0,0,0,0]);}
    var n=5+Math.floor(Math.random()*2);while(n){var r=Math.floor(Math.random()*N),c=Math.floor(Math.random()*N);if(!blk[r][c]){blk[r][c]=1;n--;}}
    var ws=[];for(var r=0;r<N;r++)for(var c=0;c<N;c++)if(!blk[r][c])ws.push([r,c]);
    for(var i=ws.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=ws[i];ws[i]=ws[j];ws[j]=t;}
    ws.forEach(function(p){var o=lit(sol);if(!o[p[0]][p[1]])sol[p[0]][p[1]]=1;});}
  mk();
  head(box,'🪲 גחליליות בפרדס','האירו את כל המשבצות הירוקות. גחלילית מאירה ימינה, שמאלה, למעלה ולמטה עד שהיא פוגעת בסלע. שתי גחליליות לא יכולות לראות זו את זו. לחיצה מניחה או מסירה גחלילית.');
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:22px;direction:rtl',null,box);
  var gr=el('div','display:grid;grid-template-columns:repeat(5,52px);gap:3px;justify-content:center;direction:ltr;margin:8px 0',null,box),cells=[];
  for(var r=0;r<N;r++){cells.push([]);for(var c=0;c<N;c++)(function(r,c){var b=el('button',BT+'width:52px;height:52px;font-size:26px;background:#2a5a3a',null,gr);if(blk[r][c]){b.textContent='🪨';b.style.background='#4a4a50';b.style.cursor='default';}else b.onclick=function(){tap(r,c);};cells[r].push(b);})(r,c);}
  function allLit(){var o=lit(lamp);for(var r=0;r<N;r++)for(var c=0;c<N;c++)if(!blk[r][c]&&!o[r][c])return false;return true;}
  function paint(){var o=lit(lamp);for(var r=0;r<N;r++)for(var c=0;c<N;c++){if(blk[r][c])continue;var b=cells[r][c];b.textContent=lamp[r][c]?'🪲':'';b.style.background=lamp[r][c]?(o[r][c]===2?'#9a3a3a':'#c8a020'):o[r][c]?'#7a8a3a':'#2a5a3a';}}
  function tap(r,c){if(g.won)return;lamp[r][c]=lamp[r][c]?0:1;paint();C.sfx('chat');
    if(allLit()&&!conflict(lamp))g.tm.push(setTimeout(function(){g.win('הפרדס כולו מואר, ואף גחלילית לא מסנוורת חברה. הזיתים מתפעלים בשקט.');},400));
    else st.textContent=conflict(lamp)?'שתי גחליליות רואות זו את זו (אדום). הזיזו אחת.':'';}
  paint();
  g.solve=function(){for(var r=0;r<N;r++)for(var c=0;c<N;c++)lamp[r][c]=sol[r][c];paint();if(allLit()&&!conflict(lamp))g.win('הפרדס מואר.');};
});

/* 3. g_veg: דלעת שגדלה לאט ומתנפחת בלחיצה, עם גפן ועלים */
(function(){
  var X=29.2,Z=-8.0,g=G(X,0,Z,.3),orn=M(0xe07a1a,.6),grn=M(0x3a7a2a,.85),dk=M(0x2a5a1e,.9),k0=0;
  Cy(g,.9,.04,M(0x5a3e22,.95),0,.02,0);
  var pk=new T.Group();pk.position.set(0,.04,0);g.add(pk);
  for(var i=0;i<5;i++){var e=El(pk,.2,.24,.2,orn,0,.24,0);e.rotation.y=i*PI/5;e.scale.x=.2;e.scale.z=.12+.05*i%3*.01+.1;}
  El(pk,.18,.22,.18,orn,0,.24,0);
  Cy(pk,.03,.1,dk,0,.5,0);
  var lv=[];for(var i=0;i<4;i++){var a=i*PI/2+.4,l=El(g,.16,.015,.12,grn,Math.cos(a)*.48,.1,Math.sin(a)*.48);l.rotation.y=-a;lv.push(l);}
  C.items.g63_pumpkin=function(){k0=gt+3;C.sfx('chat');C.toast('🎃 הדלעת מתנפחת בגאווה. הגנן אומר שאתמול היא הייתה קטנה בהרבה, ואף אחד לא מאמין לו.');tone(200,.2,'sine',.04);tone(300,.2,'sine',.04,.2);tone(400,.25,'sine',.035,.4);};
  hit('g63_pumpkin',X,.4,Z,.6);
  anim(function(t){var q=Math.max(0,(k0-t)/3),s=.85+.1*Math.sin(t*.25)+q*.35*Math.sin(q*PI*.9+.01);pk.scale.set(s,s,s);for(var i=0;i<4;i++)lv[i].rotation.z=Math.sin(t*1.1+i)*.08+q*.2;});
  F60('pumpkin','g_veg');
})();

/* 4. g_orchard: שקד פורח - עלי כותרת יורדים בנחת, ובלחיצה הענף מתנער */
(function(){
  var X=28.4,Z=12.6,g=G(X,0,Z,0),bk=M(0x5a3e2a,.95),pn=M(0xf8d4e0,.7),pn2=M(0xffffff,.7),k0=0;
  Cy(g,.1,1.5,bk,0,.75,0);
  var cr=new T.Group();cr.position.y=1.5;g.add(cr);
  var br=[[.5,.3,0,-.9],[-.5,.25,.1,.9],[.1,.4,.5,.2],[0,.35,-.5,-.2]];
  br.forEach(function(b){var m=Cy(cr,.035,.7,bk,b[0]*.5,b[1]*.5,b[2]*.5);m.rotation.z=-b[3];m.rotation.x=b[2]*.6;for(var i=0;i<4;i++)El(cr,.1,.06,.1,i%2?pn:pn2,b[0]+(i-1.5)*.1,b[1]+.12+i*.03,b[2]+(i%2)*.1);});
  El(cr,.4,.22,.4,pn,0,.45,0);El(cr,.3,.16,.3,pn2,.1,.65,.05);
  var ps=[];for(var i=0;i<10;i++)ps.push(El(g,.035,.008,.025,i%2?pn:pn2,0,-5,0));
  C.items.g63_almond=function(){k0=gt+3;C.sfx('chat');C.toast('🌸 עץ השקד מתנער ומפזר עלי כותרת. הוא הראשון לפרוח, והוא לא נותן לאחרים לשכוח.');tone(880,.08,'sine',.02);tone(1100,.08,'sine',.02,.12);tone(1320,.1,'sine',.02,.24);};
  hit('g63_almond',X,1.8,Z,.8);
  anim(function(t){var q=Math.max(0,(k0-t)/3);cr.rotation.z=Math.sin(t*.8)*.01+q*Math.sin(t*14)*.05;cr.rotation.x=q*Math.sin(t*11)*.03;
    for(var i=0;i<10;i++){var u=(t*(.12+q*.2)+i*.1)%1,a=i*2.1+t*.2;ps[i].position.set(Math.cos(a)*(.3+u*.4),1.9-u*1.85+.02,Math.sin(a)*(.3+u*.4));ps[i].rotation.set(u*6+i,u*4,u*3);}});
  F60('almond','g_orchard');
})();

/* 5. g_pond: מזח עץ עם פעמון ספינה וטבעות גלים */
(function(){
  var X=39.4,Z=-7.2,g=G(X,0,Z,0),wd=M(0x6a4a2a,.9),wd2=M(0x4a321c,.9),br=M(0xc8a040,.35,.8),k0=0;
  Bx(g,1.0,.08,2.2,wd,0,.3,0);
  for(var i=0;i<8;i++)Bx(g,1.0,.02,.02,wd2,0,.35,-1.0+i*.28);
  for(var i=0;i<2;i++)for(var j=0;j<3;j++)Cy(g,.045,.55,wd2,-.44+i*.88,.12,-.9+j*.9);
  Bx(g,.05,.9,.05,wd2,-.42,.82,.95);Bx(g,.05,.05,.5,wd2,-.42,1.25,.72);
  var bl=new T.Group();bl.position.set(-.42,1.22,.55);g.add(bl);
  Cn(bl,.1,.2,br,0,-.12,0).rotation.x=PI;Cy(bl,.012,.1,wd2,0,-.0,0);El(bl,.03,.03,.03,wd2,0,-.25,0);
  var rm=new T.MeshBasicMaterial({color:0xcfeaf5,transparent:true,opacity:.3,depthWrite:false,side:2}),rg=new T.RingGeometry(.9,1,24),rs=[];
  for(var i=0;i<2;i++){var m=new T.Mesh(rg,rm);m.rotation.x=-PI/2;m.position.set(0,.11,1.7);g.add(m);rs.push(m);}
  C.items.g63_dock=function(){k0=gt+4;C.sfx('chat');C.toast('🔔 פעמון המזח מצלצל והמים מגיבים בטבעות. אף ספינה לא באה, אבל הברווזים מרגישים שהם חשובים.');tone(1320,.5,'sine',.04);tone(1320,.5,'sine',.03,.6);tone(1100,.6,'sine',.03,1.2);};
  hit('g63_dock',X,.8,Z,.8);
  anim(function(t){var q=Math.max(0,(k0-t)/4);bl.rotation.z=q*Math.sin(t*9)*.4*q;
    for(var i=0;i<2;i++){var u=((t*.25+i*.5)%1);if(q>0||i===0){rs[i].scale.setScalar(.2+u*1.2*(q>0?1.5:.8));rs[i].visible=true;}else rs[i].visible=false;}});
  F60('dock','g_pond');
})();

/* 6. g_court: דוכן לימונדה עם כד שנשפך ודבורה מסתובבת */
(function(){
  var X=20.6,Z=2.6,g=G(X,0,Z,0),wd=M(0x8a5a2a,.85),rd=M(0xc83a3a,.8),wh=M(0xf4f0e0,.8),ye=M(0xf0d030,.6),gl=M(0xbfe0e8,.2),k0=0;
  Bx(g,1.2,.7,.6,wd,0,.35,0);Bx(g,1.3,.05,.7,M(0x6a4a22,.8),0,.72,0);
  for(var i=0;i<2;i++){Bx(g,.05,1.1,.05,wd,-.58+i*1.16,1.25,-.28);}
  for(var i=0;i<6;i++)Bx(g,.22,.03,.8,i%2?wh:rd,-.55+i*.22,1.82-i*.0,-.1).rotation.x=.28;
  for(var i=0;i<4;i++)El(g,.06,.05,.05,ye,-.4+i*.1,.8,.1).scale.z=.05;
  var pt=new T.Group();pt.position.set(.3,.78,.08);g.add(pt);
  Cy(pt,.09,.22,gl,0,.11,0);Cy(pt,.075,.05,ye,0,.12,0);
  var sm=new T.MeshBasicMaterial({color:0xf0e060,transparent:true,opacity:.8,depthWrite:false}),sx=Cy(g,.012,.35,sm,.12,.6,.08);sx.visible=false;
  var bee=El(g,.025,.02,.02,M(0xe8b020,.6),0,1.3,0);
  C.items.g63_lemonade=function(){k0=gt+3;C.sfx('chat');C.toast('🍋 הכד נוטה ומוזג לימונדה לכוס. המחיר על השלט נמחק, כי כולם יודעים שזה בחינם.');tone(600,.1,'sine',.03);tone(480,.1,'sine',.03,.15);tone(380,.15,'sine',.03,.3);};
  hit('g63_lemonade',X,.9,Z,.8);
  anim(function(t){var q=Math.max(0,(k0-t)/3),on=q>0&&q<2.7;pt.rotation.z=on?-.9:0;pt.position.x=on?.15:.3;sx.visible=on;if(on)sx.scale.set(1,.7+.3*Math.sin(t*20),1);
    bee.position.set(Math.cos(t*2.2)*.5+.1,1.3+Math.sin(t*3)*.08,Math.sin(t*2.2)*.3);});
  F60('lemonade','g_court');
})();
}catch(e){console.warn('r63_garden',e);}
});
