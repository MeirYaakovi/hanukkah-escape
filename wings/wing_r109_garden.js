/* wing_r109_garden: ריצה 107 - הגן. 2 משחקים (g_pond גשרי האיים, g_veg קוד הירקות; 50/50, CASTLE.r109force) + 4 עצמים. */
addWing('r109_garden', function(C){
try{
var T=C.THREE,PI=Math.PI,inG=false,hits=[],gt=0;
var grp=new T.Group();grp.visible=false;C.scene.add(grp);grp.userData.r109=1;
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
function F109(key,room){C.feat=C.feat||{};C.feat['garden_r109_'+key]=room;C.feats=C.feats||[];C.feats.push('r109:garden-'+key);}
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}last=g;
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r109force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  nf.roomId=id;nf.isR24=true;nf.isR109=true;C.r109games=C.r109games||{};C.r109games[id]=nf;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=nf;F109('game_'+key,id);
}

/* משחק 1. g_rose: "צנרת ההשקיה" - מסובבים אריחי צינור כך שהמים יזרמו מהברז אל הפרח */
variant('g_rose','irrigation-pipes',function(box,g){
  var N=4,S=62,dr=[-1,0,1,0],dc=[0,1,0,-1],path=[],need={},tl=[],pt;
  function walk(r,c,vis){path.push([r,c]);vis[r+','+c]=1;if(r===N-1&&c===N-1)return true;
    var o=[0,1,2,3].sort(function(){return Math.random()-.5;});
    for(var i=0;i<4;i++){var d=o[i],y=r+dr[d],x=c+dc[d];if(y<0||x<0||y>=N||x>=N||vis[y+','+x])continue;if(walk(y,x,vis))return true;}
    path.pop();delete vis[r+','+c];return false;}
  function opens(t,r){var b=t==='I'?[0,2]:[0,1];return b.map(function(d){return (d+r)%4;});}
  function has(t,d){return t.o.indexOf(d)>=0;}
  function gen(){for(var at=0;at<50;at++){path=[];walk(0,0,{});if(path.length>=7)break;}
    need={};for(var k=0;k<path.length;k++){var p=path[k],inn=k===0?3:(function(){var q=path[k-1];for(var d=0;d<4;d++)if(q[0]+dr[d]===p[0]&&q[1]+dc[d]===p[1])return (d+2)%4;})();
      var out=k===path.length-1?1:(function(){var q=path[k+1];for(var d=0;d<4;d++)if(p[0]+dr[d]===q[0]&&p[1]+dc[d]===q[1])return d;})();
      need[p[0]+','+p[1]]={t:(inn+2)%4===out?'I':'L',a:inn,b:out};}
    tl=[];for(var r=0;r<N;r++){tl.push([]);for(var c=0;c<N;c++){var n=need[r+','+c];tl[r].push({t:n?n.t:(Math.random()<.5?'I':'L'),r:Math.floor(Math.random()*4)});}}}
  function wet(){var seen={},q=[],R=function(r,c){return tl[r][c];};
    function op(r,c){var t=R(r,c);return opens(t.t,t.r);}
    if(op(0,0).indexOf(3)<0)return seen;seen['0,0']=1;q.push([0,0]);
    while(q.length){var p=q.pop();op(p[0],p[1]).forEach(function(d){var y=p[0]+dr[d],x=p[1]+dc[d];if(y<0||x<0||y>=N||x>=N||seen[y+','+x])return;if(op(y,x).indexOf((d+2)%4)>=0){seen[y+','+x]=1;q.push([y,x]);}});}
    return seen;}
  function done(){var w=wet();return !!w[(N-1)+','+(N-1)]&&opens(tl[N-1][N-1].t,tl[N-1][N-1].r).indexOf(1)>=0;}
  do{gen();}while(done());
  head(box,'🚰 צנרת ההשקיה','הגנן חיבר צינורות לא נכון. לוחצים על אריח כדי לסובב אותו. צריך להזרים מים מהברז שמשמאל, דרך הצינורות, עד הפרח שבפינה הנגדית. צינור מלא מים נצבע בכחול.');
  var info=el('div','text-align:center;font-size:14px;color:#ffe9b0;min-height:20px;direction:rtl',null,box);
  var W=N*S+88,wrap=el('div','position:relative;width:'+W+'px;height:'+(N*S)+'px;margin:8px auto;direction:ltr;max-width:100%',null,box);
  el('div','position:absolute;left:4px;top:'+(S/2-16)+'px;font-size:30px','🚰',wrap);el('div','position:absolute;right:4px;top:'+((N-1)*S+S/2-16)+'px;font-size:30px','🌷',wrap);
  var NS='http://www.w3.org/2000/svg',cells=[];
  for(var r=0;r<N;r++)for(var c=0;c<N;c++)(function(r,c){var b=el('button',BT+'position:absolute;width:'+(S-4)+'px;height:'+(S-4)+'px;left:'+(44+c*S)+'px;top:'+(r*S+2)+'px;background:#3a2c1e;border-radius:10px',null,wrap);
    var sv=document.createElementNS(NS,'svg');sv.setAttribute('width',S-8);sv.setAttribute('height',S-8);sv.setAttribute('viewBox','0 0 100 100');b.appendChild(sv);
    b.onclick=function(){if(g.won)return;tl[r][c].r=(tl[r][c].r+1)%4;C.sfx('chat');paint();if(done())g.tm.push(setTimeout(function(){g.win('המים זורמים והפרח מתרומם. הגנן מצהיר שזה היה הרעיון שלו מההתחלה.');},500));};
    cells.push({r:r,c:c,sv:sv});})(r,c);
  function paint(){var w=wet();cells.forEach(function(ce){var t=tl[ce.r][ce.c],on=w[ce.r+','+ce.c],col=on?'#4aa8e8':'#9a8a70';ce.sv.textContent='';
    opens(t.t,t.r).forEach(function(d){var l=document.createElementNS(NS,'line'),ex=[50,100,50,0][d],ey=[0,50,100,50][d];l.setAttribute('x1',50);l.setAttribute('y1',50);l.setAttribute('x2',ex);l.setAttribute('y2',ey);l.setAttribute('stroke',col);l.setAttribute('stroke-width',22);l.setAttribute('stroke-linecap','butt');ce.sv.appendChild(l);});
    var k=document.createElementNS(NS,'circle');k.setAttribute('cx',50);k.setAttribute('cy',50);k.setAttribute('r',15);k.setAttribute('fill',col);ce.sv.appendChild(k);});
    info.textContent='אריחים רטובים: '+Object.keys(w).length;}
  paint();
  g.solve=function(){for(var k in need){var p=k.split(','),n=need[k],t=tl[+p[0]][+p[1]];for(var r=0;r<4;r++){var o=opens(n.t,r);if(o.indexOf(n.a)>=0&&o.indexOf(n.b)>=0){t.r=r;break;}}}paint();g.win('המים זורמים.');};
});

/* משחק 2. g_court: "מבחנות הצבע" - מיון כדורים. מעבירים כדור עליון למבחנה ריקה או למבחנה שהכדור העליון בה באותו צבע */
variant('g_court','color-tubes',function(box,g){
  var CAP=4,NC=4,NT=6,SYM=['●','▲','■','◆'],COL=['#d84a3a','#e8c030','#3a8ad8','#4aa84a'],tubes,sel=-1,hist=[];
  function mv(st,i,j){if(!st[i].length||st[j].length>=CAP)return false;if(st[j].length&&st[j][st[j].length-1]!==st[i][st[i].length-1])return false;
    if(st[j].length===0&&st[i].every(function(x){return x===st[i][0];}))return false;return true;}
  function key(st){return st.map(function(t){return t.join('');}).join('|');}
  function ok(st){return st.every(function(t){return !t.length||(t.length===CAP&&t.every(function(x){return x===t[0];}));});}
  function solve(st){var seen={},q=[{s:st,p:[]}],n=0;seen[key(st)]=1;
    while(q.length&&n<60000){var cu=q.shift();n++;if(ok(cu.s))return cu.p;
      for(var i=0;i<NT;i++)for(var j=0;j<NT;j++){if(i===j||!mv(cu.s,i,j))continue;var ns=cu.s.map(function(t){return t.slice();});ns[j].push(ns[i].pop());var k=key(ns);if(seen[k])continue;seen[k]=1;q.push({s:ns,p:cu.p.concat([[i,j]])});}}
    return null;}
  for(var at=0;at<40;at++){var bl=[];for(var c=0;c<NC;c++)for(var k=0;k<CAP;k++)bl.push(c);bl.sort(function(){return Math.random()-.5;});
    tubes=[];for(var t=0;t<NT;t++)tubes.push(t<NC?bl.slice(t*CAP,t*CAP+CAP):[]);
    if(ok(tubes))continue;var sl=solve(tubes);if(sl&&sl.length>=6)break;}
  head(box,'🧪 מבחנות הצבע','ארבעה צבעים התערבבו במבחנות. לוחצים על מבחנה ואחר כך על מבחנה אחרת כדי להעביר את הכדור העליון. מותר להעביר רק למבחנה ריקה או על כדור באותו צבע, ובמבחנה יש מקום לארבעה כדורים. בסוף כל מבחנה צריכה להיות בצבע אחד.');
  var info=el('div','text-align:center;font-size:14px;color:#ffe9b0;min-height:20px;direction:rtl',null,box);
  var row=el('div','display:flex;gap:6px;justify-content:center;direction:ltr;margin:10px 0;max-width:100%',null,box),tb=[];
  for(var i=0;i<NT;i++)(function(i){var b=el('button',BT+'width:48px;height:'+(CAP*38+12)+'px;display:flex;flex-direction:column-reverse;align-items:center;justify-content:flex-start;padding:4px 0;gap:2px;background:#2a3438;border-radius:6px 6px 24px 24px',null,row);b.onclick=function(){tap(i);};tb.push(b);})(i);
  function paint(){tb.forEach(function(b,i){b.textContent='';b.style.outline=sel===i?'3px solid #ffe9b0':'none';
    tubes[i].forEach(function(c){el('div','width:34px;height:34px;border-radius:50%;background:'+COL[c]+';color:rgba(0,0,0,.55);font-size:18px;line-height:34px;text-align:center',SYM[c],b);});});
    info.textContent='מהלכים: '+hist.length;}
  function tap(i){if(g.won)return;if(sel<0){if(tubes[i].length){sel=i;C.sfx('chat');}paint();return;}
    if(sel===i){sel=-1;paint();return;}
    if(mv(tubes,sel,i)){tubes[i].push(tubes[sel].pop());hist.push(1);C.sfx('chat');sel=-1;paint();if(ok(tubes))g.tm.push(setTimeout(function(){g.win('כל צבע במבחנה שלו. המעבדה של הגנן מתייחסת לזה כניסוי מוצלח.');},400));}
    else{C.sfx('bad');sel=-1;paint();}}
  paint();
  g.solve=function(){var sl=solve(tubes);if(sl)sl.forEach(function(m){tubes[m[1]].push(tubes[m[0]].pop());});sel=-1;paint();g.win('המבחנות ממוינות.');};
});

/* 3. g_orchard: קנגרו עם גוזל בכיס; אוזן מרפרפת, הגוזל מציץ; בלחיצה שלושה זינוקים */
(function(){
  var X=33.4,Z=2.2,g=G(X,0,Z,0),k0=-9,fr=M(0xb8854f,.95),bl=M(0xd8b27a,.95),dk=M(0x6a4a2a,.95),ey=M(0x111111,.4),jy=M(0xc89a62,.95);
  g.scale.setScalar(1.5);var bo=new T.Group();g.add(bo);
  var bd=El(bo,.2,.34,.17,fr,0,.62,0);bd.rotation.x=-.25;El(bo,.13,.16,.02,bl,0,.55,.14);
  var hd=new T.Group();hd.position.set(0,.98,-.1);bo.add(hd);El(hd,.07,.07,.12,fr,0,0,-.05);El(hd,.03,.03,.04,dk,0,-.01,-.17);
  El(hd,.009,.009,.009,ey,-.05,.03,-.1);El(hd,.009,.009,.009,ey,.05,.03,-.1);
  var ea=[-1,1].map(function(s){var e=Cn(hd,.025,.17,fr,s*.04,.15,.0);e.rotation.z=-s*.15;return e;});
  var tl=new T.Group();tl.position.set(0,.4,.12);bo.add(tl);var tc=Cn(tl,.06,.6,fr,0,-.05,.2);tc.rotation.x=1.2;
  [-1,1].forEach(function(s){Cy(bo,.04,.25,fr,s*.1,.13,.0);El(bo,.05,.025,.13,dk,s*.1,.02,-.06);El(bo,.03,.1,.03,fr,s*.16,.82,-.12).rotation.z=s*.4;});
  var jo=new T.Group();jo.position.set(0,.6,.16);bo.add(jo);El(jo,.05,.06,.045,jy,0,.02,0);[-1,1].forEach(function(s){Cn(jo,.012,.06,jy,s*.025,.1,0);});
  C.items.g109_kangaroo=function(){k0=gt;C.sfx('chat');C.toast('🦘 הקנגרו קופץ שלוש פעמים ונוחת בדיוק במקום. הגוזל בכיס מדווח שזה היה הרבה פחות נעים משזה נראה.');tone(330,.1,'triangle',.04);tone(380,.1,'triangle',.04,.5);tone(440,.1,'triangle',.04,1);};
  hit('g109_kangaroo',X,.7,Z,.7);
  anim(X,Z,function(t){var u=t-k0,q=u>=0&&u<2.1;
    bo.position.y=q?Math.abs(Math.sin(u/2.1*PI*3))*.7:0;bo.rotation.x=q?-.18*Math.sin(u/2.1*PI*3):0;
    hd.rotation.x=Math.sin(t*.6)*.1;ea[0].rotation.z=.15+Math.max(0,Math.sin(t*2.2))*.0+(Math.sin(t*5)>.93?.5:0);ea[1].rotation.z=-.15;
    tl.rotation.x=Math.sin(t*.9)*.08;jo.position.y=.6+(.04+Math.sin(t*.8)*.04+(q?.06:0));});
  F109('kangaroo','g_orchard');
})();

/* 4. g_rose: עץ תאנה קטן; עלים מתנדנדים, תאנה נושרת בלחיצה ומקפצת */
(function(){
  var X=20.6,Z=-8.5,g=G(X,0,Z,0),k0=-9,tk=M(0x7a6a58,.95),lf=M(0x3f8a3a,.9),lf2=M(0x4c9a44,.9),fg=M(0x5a2a62,.7);
  g.scale.setScalar(1.3);Cy(g,.07,.9,tk,0,.45,0);Cy(g,.04,.5,tk,.12,.95,0).rotation.z=-.7;Cy(g,.04,.5,tk,-.12,.95,0).rotation.z=.7;
  var cn=new T.Group();cn.position.set(0,1.1,0);g.add(cn);
  El(cn,.45,.28,.4,lf,0,.12,0);El(cn,.3,.22,.3,lf2,.28,.0,.1);El(cn,.3,.22,.3,lf,-.28,-.02,-.08);El(cn,.28,.2,.28,lf2,0,.35,.0);
  var figs=[[.2,-.25,.3],[-.2,-.28,.28],[.05,-.2,-.38],[.38,-.12,-.1]].map(function(p){var f=El(cn,.05,.065,.05,fg,p[0],p[1],p[2]);f.userData.p=p;return f;});
  var fl=El(g,.055,.07,.055,fg,.5,.0,.4);fl.visible=false;
  C.items.g109_fig=function(){k0=gt;C.sfx('chat');C.toast('🍇 תאנה בשלה נושרת ומקפצת בעשב. הגנן מאשר שהיא מתוקה, ואחר כך נוזף בך שאכלת את היבול.');tone(700,.06,'sine',.04);tone(400,.08,'sine',.04,.35);tone(300,.1,'sine',.03,.7);};
  hit('g109_fig',X,1.0,Z,.8);
  anim(X,Z,function(t){var u=t-k0,q=u>=0&&u<3.2;cn.rotation.z=Math.sin(t*.8)*.025+(q&&u<1?Math.sin(u*25)*.03*(1-u):0);cn.rotation.x=Math.sin(t*.6+1)*.02;
    figs.forEach(function(f,i){f.position.y=f.userData.p[1]+Math.sin(t*1.5+i)*.012;});
    figs[0].visible=!q;fl.visible=q;if(q){var fy=Math.max(.07,.85-2.94*u*u),bn=u>.54?Math.abs(Math.sin((u-.54)*6))*.1*Math.max(0,1-(u-.54)/1.5):0;fl.position.set(.2+Math.min(u,1.5)*.2,u>.54?.07+bn:fy,.3+Math.min(u,1.5)*.1);}});
  F109('fig','g_rose');
})();

/* 5. g_pond: אירוסים סגולים על שפת האגם; מתנדנדים כגל, ובלחיצה נפתחים ומסתובבים */
(function(){
  var X=36.9,Z=-8.4,g=G(X,0,Z,0),k0=-9,st=M(0x3f7a3a,.9),pt=M(0x6a4aa8,.7),pt2=M(0x8a6ad0,.7),by=M(0xf0c030,.7),FL=[];
  [[-.3,.2,1.0],[-.1,-.2,1.3],[.12,.15,1.1],[.3,-.1,1.4],[0,.3,.9]].forEach(function(p,i){
    var s=new T.Group();s.position.set(p[0],0,p[1]);g.add(s);Cy(s,.012,p[2],st,0,p[2]/2,0);
    var bl=Cn(s,.05,.6,st,.07,.3,0);bl.rotation.z=-.2;
    var f=new T.Group();f.position.set(0,p[2],0);s.add(f);
    for(var k=0;k<3;k++){var a=k*PI*2/3,u=El(f,.05,.025,.09,pt,Math.sin(a)*.07,.05,Math.cos(a)*.07);u.rotation.y=a;u.rotation.x=-.5;
      var d=El(f,.04,.02,.07,pt2,Math.sin(a+PI/3)*.06,-.02,Math.cos(a+PI/3)*.06);d.rotation.y=a+PI/3;d.rotation.x=.6;}
    El(f,.012,.012,.05,by,0,.0,0);FL.push({s:s,f:f,ph:i*1.1,h:p[2]});});
  C.items.g109_iris=function(){k0=gt;C.sfx('chat');C.toast('💜 האירוסים נפתחים כולם יחד ומסתובבים כמו מניפה. מחר הם שוב יעמדו בשורה כאילו כלום לא קרה.');tone(520,.1,'sine',.03);tone(660,.1,'sine',.03,.15);tone(780,.14,'sine',.03,.3);};
  hit('g109_iris',X,.8,Z,.7);
  anim(X,Z,function(t){var u=t-k0,q=u>=0&&u<2.4;
    FL.forEach(function(o,i){o.s.rotation.z=Math.sin(t*1.1+o.ph)*.07;o.s.rotation.x=Math.sin(t*.9+o.ph*2)*.05;
      o.f.rotation.y=q?u*4+i:Math.sin(t*.5+o.ph)*.2;var k=q?1+Math.sin(Math.min(u,2.4)/2.4*PI)*.45:1;o.f.scale.set(k,k,k);});});
  F109('iris','g_pond');
})();

/* 6. g_court: פסל דולפין על כן אבן שמזנק מים בקשת; בלחיצה זינוק גבוה והתזה */
(function(){
  var X=19.1,Z=1.9,g=G(X,0,Z,.3),k0=-9,sn=M(0x8a8a86,.95),dl=M(0x6a8aa8,.55,.1),wh=M(0xd8e4ec,.6),wt=new T.MeshBasicMaterial({color:0x9ad8f8,transparent:true,opacity:.75});
  g.scale.setScalar(1.3);Cy(g,.3,.12,sn,0,.06,0);Cy(g,.2,.45,sn,0,.35,0);Cy(g,.26,.06,sn,0,.6,0);
  var dp=new T.Group();dp.position.set(0,.8,0);g.add(dp);
  var b1=El(dp,.13,.1,.2,dl,0,0,.1),b2=El(dp,.09,.07,.15,dl,0,.1,-.12),b3=El(dp,.05,.04,.08,dl,0,.2,-.22),hd=El(dp,.045,.04,.07,wh,0,.22,-.3);
  b2.rotation.x=.5;b3.rotation.x=.9;El(dp,.012,.012,.012,M(0x111111,.4),-.03,.25,-.32);El(dp,.012,.012,.012,M(0x111111,.4),.03,.25,-.32);
  var tf=new T.Group();tf.position.set(0,-.05,.28);dp.add(tf);El(tf,.1,.012,.04,dl,-.07,0,.02);El(tf,.1,.012,.04,dl,.07,0,.02);
  var fin=Cn(dp,.025,.1,dl,0,.17,.0);var dr=[];
  for(var i=0;i<8;i++){dr.push(El(g,.025,.025,.025,wt,0,.8,0));}
  C.items.g109_dolphin=function(){k0=gt;C.sfx('chat');C.toast('🐬 הדולפין מזנק והמים עפים לכל הכיוונים. הציפורים בחצר מעדיפות להתרחק ולצפות מרחוק.');tone(880,.08,'sine',.04);tone(1100,.1,'sine',.04,.12);tone(1300,.12,'sine',.03,.26);};
  hit('g109_dolphin',X,1.0,Z,.7);
  anim(X,Z,function(t){var u=t-k0,q=u>=0&&u<2.2,h=q?1:.45;dp.rotation.x=Math.sin(t*1.3)*.08+(q?Math.sin(u*PI/2.2)*.5:0);dp.position.y=.8+(q?Math.sin(u*PI/2.2)*.25:0);tf.rotation.x=Math.sin(t*3)*.25;
    dr.forEach(function(d,i){var p=((t*.9+i/8)%1),a=(i%4)*PI/2*.0;var sp=(i<4?-1:1)*.3;d.position.set(sp*p*h*1.0*(i%2?1:.7),.95+Math.sin(p*PI)*.75*h-.0,.0);d.rotation.y=0;d.scale.setScalar(.8+(1-p)*.5);d.visible=true;});});
  F109('dolphin','g_court');
})();
}catch(e){console.warn('r109_garden',e);}
});
