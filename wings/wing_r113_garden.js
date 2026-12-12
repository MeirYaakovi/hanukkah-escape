/* wing_r113_garden: ריצה 113 - הגן. 2 משחקים (g_green חידת העציצים, g_orchard תולעים בתפוחים; 50/50, CASTLE.r113force) + 4 עצמים. */
addWing('r113_garden', function(C){
try{
var T=C.THREE,PI=Math.PI,inG=false,hits=[],gt=0;
var grp=new T.Group();grp.visible=false;C.scene.add(grp);grp.userData.r113=1;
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
function F113(key,room){C.feat=C.feat||{};C.feat['garden_r113_'+key]=room;C.feats=C.feats||[];C.feats.push('r113:garden-'+key);}
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}last=g;
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r113force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  nf.roomId=id;nf.isR24=true;nf.isR113=true;C.r113games=C.r113games||{};C.r113games[id]=nf;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=nf;F113('game_'+key,id);
}
function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}

/* משחק 1. g_green: "חידת העציצים" - חידת היגיון. ארבעה עציצים בשורה, לכל אחד צמח וצבע; מסיקים מהרמזים מי איפה */
variant('g_green','pot-logic',function(box,g){
  var PL=[{v:'עומד',n:'הקקטוס',l:'לקקטוס',e:'🌵'},{v:'עומד',n:'הצבעוני',l:'לצבעוני',e:'🌷'},{v:'עומדת',n:'הנענע',l:'לנענע',e:'🌿'},{v:'עומדת',n:'העגבנייה',l:'לעגבנייה',e:'🍅'}];
  var CO=[{n:'האדום',h:'#b3382c',t:'אדום'},{n:'הכחול',h:'#2f5fa8',t:'כחול'},{n:'הצהוב',h:'#d4a82a',t:'צהוב'},{n:'הלבן',h:'#e8e4d8',t:'לבן'}];
  var perms=[];(function pm(a,r){if(!a.length){perms.push(r);return;}a.forEach(function(x,i){pm(a.filter(function(_,j){return j!==i;}),r.concat([x]));});})([0,1,2,3],[]);
  function inv(p){var o=[0,0,0,0];p.forEach(function(v,i){o[v]=i;});return o;}
  function mk(){var c=[];
    for(var p=0;p<4;p++){(function(p){
      c.push({t:PL[p].n+' '+PL[p].v+' בקצה השורה',f:function(P,Q){return P[p]===0||P[p]===3;}});
      c.push({t:PL[p].n+' '+PL[p].v+' באחד משני המקומות האמצעיים',f:function(P,Q){return P[p]===1||P[p]===2;}});
      for(var q=0;q<4;q++)if(q!==p)(function(q){
        c.push({t:PL[p].n+' '+PL[p].v+' ליד '+PL[q].n,f:function(P,Q){return Math.abs(P[p]-P[q])===1;}});
        c.push({t:PL[p].n+' '+PL[p].v+' משמאל '+PL[q].l,f:function(P,Q){return P[p]<P[q];}});})(q);
      for(var k=0;k<4;k++)(function(k){
        c.push({t:PL[p].n+' '+PL[p].v+' בעציץ '+CO[k].n,f:function(P,Q){return P[p]===Q[k];}});
        c.push({t:PL[p].n+' לא '+PL[p].v+' בעציץ '+CO[k].n,f:function(P,Q){return P[p]!==Q[k];}});
        c.push({t:PL[p].n+' '+PL[p].v+' ליד העציץ '+CO[k].n,f:function(P,Q){return Math.abs(P[p]-Q[k])===1;}});
        c.push({t:PL[p].n+' '+PL[p].v+' משמאל לעציץ '+CO[k].n,f:function(P,Q){return P[p]<Q[k];}});
        c.push({t:PL[p].n+' '+PL[p].v+' מימין לעציץ '+CO[k].n,f:function(P,Q){return P[p]>Q[k];}});})(k);})(p);}
    for(var a=0;a<4;a++)for(var b=a+1;b<4;b++)(function(a,b){c.push({t:'העציץ '+CO[a].n+' עומד ליד העציץ '+CO[b].n,f:function(P,Q){return Math.abs(Q[a]-Q[b])===1;}});})(a,b);
    return c;}
  var ALL=mk(),sp,sc,clues;
  function count(cl,lim){var n=0;for(var i=0;i<24;i++)for(var j=0;j<24;j++){var P=inv(perms[i]),Q=inv(perms[j]);if(cl.every(function(c){return c.f(P,Q);})){n++;if(n>=lim)return n;}}return n;}
  (function gen(){var a=perms[Math.floor(Math.random()*24)],b=perms[Math.floor(Math.random()*24)];sp=a;sc=b;var P=inv(a),Q=inv(b);
    var tr=shuf(ALL.filter(function(c){return c.f(P,Q);})),cl=[];
    for(var i=0;i<tr.length;i++){cl.push(tr[i]);if(count(cl,2)===1)break;}
    for(i=cl.length-1;i>=0;i--){var w=cl.slice();w.splice(i,1);if(count(w,2)===1)cl=w;}
    clues=cl;})();
  head(box,'🪴 חידת העציצים','בשורה ארבעה עציצים, וכל אחד מכיל צמח אחר ועומד בצבע אחר. הרמזים נכונים כולם. "משמאל" ו"מימין" לפי מה שרואים על המסך. לוחצים על הצמח או על הצבע כדי להחליף אותם, ומסדרים כך שכל הרמזים מתקיימים.');
  var cl=el('div','direction:rtl;margin:6px auto;max-width:360px;font-size:14px;line-height:1.7',null,box),cr=[];
  clues.forEach(function(c){cr.push(el('div','padding:2px 8px;border-radius:8px;background:rgba(255,255,255,.07);margin:3px 0','• '+c.t,cl));});
  el('div','text-align:center;font-size:12px;opacity:.7;margin-top:6px;direction:ltr','◀ שמאל · · · ימין ▶',box);
  var row=el('div','display:flex;gap:8px;justify-content:center;direction:ltr;margin:6px 0',null,box);
  var st=[{p:-1,c:-1},{p:-1,c:-1},{p:-1,c:-1},{p:-1,c:-1}],pb=[],cb=[];
  for(var i=0;i<4;i++)(function(i){var col=el('div','display:flex;flex-direction:column;gap:6px;align-items:center',null,row);
    var b1=el('button',BT+'width:62px;height:54px;font-size:28px;background:#2a3a1a',null,col),b2=el('button',BT+'width:62px;height:40px;font-size:12px;font-weight:bold;background:#333',null,col);
    b1.onclick=function(){if(g.won)return;st[i].p=(st[i].p+2)%5-1;C.sfx('chat');paint();};
    b2.onclick=function(){if(g.won)return;st[i].c=(st[i].c+2)%5-1;C.sfx('chat');paint();};pb.push(b1);cb.push(b2);})(i);
  function pos(){var P=[-1,-1,-1,-1],Q=[-1,-1,-1,-1];st.forEach(function(s,i){if(s.p>=0&&P[s.p]<0)P[s.p]=i;if(s.c>=0&&Q[s.c]<0)Q[s.c]=i;});return [P,Q];}
  function full(){var a={},b={};st.forEach(function(s){a[s.p]=1;b[s.c]=1;});return Object.keys(a).length===4&&Object.keys(b).length===4&&!a[-1]&&!b[-1];}
  function paint(){var pq=pos(),P=pq[0],Q=pq[1],fl=full();
    st.forEach(function(s,i){pb[i].textContent=s.p>=0?PL[s.p].e:'؟';cb[i].textContent=s.c>=0?CO[s.c].t:'צבע';cb[i].style.background=s.c>=0?CO[s.c].h:'#333';cb[i].style.color=(s.c===3||s.c===2)?'#222':'#fff';});
    var all=true;clues.forEach(function(c,i){var good=fl&&c.f(P,Q);
      cr[i].style.background=good?'rgba(80,160,60,.35)':'rgba(255,255,255,.07)';cr[i].textContent=(good?'✔ ':'• ')+c.t;if(!good)all=false;});
    if(all&&full()&&!g.won){C.sfx('chat');g.tm.push(setTimeout(function(){g.win('כל הצמחים בעציצים הנכונים. הנענע מתרוממת מעט מרוב סיפוק.');},400));}}
  paint();
  g.solve=function(){for(var i=0;i<4;i++){st[i].p=sp[i];st[i].c=sc[i];}paint();if(!g.won)g.win('הצמחים סודרו.');};
});

/* משחק 2. g_orchard: "תולעים בתפוחים" - מכוונת מוקשים. מספר על תפוח = כמה תפוחים תולעתיים בשמונת התאים סביבו */
variant('g_orchard','apple-worms',function(box,g){
  var N=5,NN=25,mines,U,nb=[];
  function pc(x){var c=0;while(x){x&=x-1;c++;}return c;}
  for(var i=0;i<NN;i++){var r=Math.floor(i/N),c=i%N,m=0;for(var dr=-1;dr<=1;dr++)for(var dc=-1;dc<=1;dc++){if(!dr&&!dc)continue;var y=r+dr,x=c+dc;if(y>=0&&y<N&&x>=0&&x<N)m|=1<<(y*N+x);}nb.push(m);}
  function uniq(u,mm){var num=[];for(var i=0;i<NN;i++)if(u.indexOf(i)<0)num.push(i);
    var want=num.map(function(i){return pc(nb[i]&mm);}),n=0,L=u.length;
    for(var s=0;s<(1<<L);s++){var q=0;for(var k=0;k<L;k++)if(s&(1<<k))q|=1<<u[k];
      var ok=true;for(var j=0;j<num.length;j++)if(pc(nb[num[j]]&q)!==want[j]){ok=false;break;}
      if(ok){n++;if(n>1)return false;}}
    return n===1;}
  for(var at=0;at<400;at++){var ms=[],mm=0,cnt=6+Math.floor(Math.random()*3);
    while(ms.length<cnt){var x=Math.floor(Math.random()*NN);if(!(mm&(1<<x))){mm|=1<<x;ms.push(x);}}
    if(!uniq(ms,mm))continue;
    var u=ms.slice(),rest=shuf(Array.apply(null,{length:NN}).map(function(_,i){return i;}).filter(function(i){return ms.indexOf(i)<0;}));
    for(var k=0;k<rest.length&&u.length<14;k++){var t=u.concat([rest[k]]);if(uniq(t,mm))u=t;}
    if(u.length>=ms.length+3){mines=mm;U=u;break;}}
  if(!U){mines=0;U=[];var fb=[0,6,12,18,24];fb.forEach(function(i){mines|=1<<i;});U=fb.slice();}
  var mark={};
  head(box,'🐛 תולעים בתפוחים','בפרדס רשת של 25 תאים. תפוח עם מספר הוא תפוח בריא, והמספר אומר כמה מתוך שמונת התאים שסביבו (גם באלכסון) מכילים תפוח תולעתי. תאים מכוסים בעלה 🍃 עשויים להיות בריאים או תולעתיים. לוחצים על תא מכוסה כדי לסמן 🐛, ושוב כדי להסיר. מסמנים בדיוק את התפוחים התולעתיים.');
  var info=el('div','text-align:center;font-size:14px;color:#ffe9b0;min-height:20px;direction:rtl',null,box);
  var W=N*54+8,gr=el('div','display:grid;grid-template-columns:repeat(5,52px);gap:2px;justify-content:center;margin:8px auto;direction:ltr;background:#2a3a1a;padding:4px;border-radius:12px;width:'+(N*54)+'px',null,box),bt=[];
  for(i=0;i<NN;i++)(function(i){var cov=U.indexOf(i)>=0,b=el('button',BT+'width:52px;height:52px;font-size:24px;font-weight:bold;background:'+(cov?'#3f6a2a':'#a02e22'),null,gr);
    if(!cov){b.textContent=pc(nb[i]&mines);b.style.cursor='default';}
    else b.onclick=function(){if(g.won)return;mark[i]=!mark[i];C.sfx('chat');paint();};bt.push(b);})(i);
  function paint(){var k=0;U.forEach(function(i){bt[i].textContent=mark[i]?'🐛':'🍃';if(mark[i])k++;});info.textContent='תולעים מסומנים: '+k;
    var q=0;U.forEach(function(i){if(mark[i])q|=1<<i;});
    if(q===mines&&!g.won){g.tm.push(setTimeout(function(){g.win('כל התולעים נמצאו. הציפורים מתאכזבות קצת, כי רצו אותם לעצמן.');},400));}}
  paint();
  g.solve=function(){mark={};U.forEach(function(i){if(mines&(1<<i))mark[i]=true;});paint();if(!g.won)g.win('התולעים נמצאו.');};
});

function lerp(a,b,u){return a+(b-a)*u;}
function cl01(u){return u<0?0:u>1?1:u;}

/* 3. g_orchard: מלון חרקים מעץ ובמבוק, דבורת בניין נכנסת ויוצאת מצינור; בלחיצה פשפש נחמד יוצא לסיבוב על המדף העליון */
(function(){
  var X=32.4,Z=2.0,g=G(X,0,Z,0),k0=-9,wd=M(0x8a6a44,.95),wd2=M(0x6a4a2c,.95),dk=M(0x140e06,1),bam=M(0xc8b070,.8),brk=M(0xa8553a,.9),str=M(0xd8c070,.95),pcn=M(0x6a4a30,.9);
  [[-.46,-.08],[.46,-.08],[-.46,.08],[.46,.08]].forEach(function(p){Bx(g,.06,.3,.06,wd2,p[0],.15,p[1]);});
  Bx(g,1,.9,.03,wd2,0,.75,-.1);[-.48,.48].forEach(function(x){Bx(g,.04,.9,.24,wd,x,.75,0);});
  [.3,.55,.8,1.05].forEach(function(y){Bx(g,1,.03,.24,wd,0,y,0);});
  var roof=Bx(g,1.16,.04,.42,wd2,0,1.13,0);roof.rotation.x=.1;
  var sg=C.canvasTex(256,64,function(c,w,h){c.fillStyle='#4a3420';c.fillRect(0,0,w,h);c.fillStyle='#e8d8a8';c.font='bold 34px sans-serif';c.textAlign='center';c.textBaseline='middle';c.direction='rtl';c.fillText('מלון חרקים',w/2,h/2+2);});
  var sp=mesh(g,new T.PlaneGeometry(.5,.125),new T.MeshStandardMaterial({map:sg,roughness:.9}),0,1.1,.215);sp.rotation.x=.1;
  /* צינורות במבוק + חורי לבנים: מופעים מרובים בציור אחד */
  var tg=new T.CylinderGeometry(.02,.02,.2,8);tg.rotateX(PI/2);var NT=18*5,tm=new T.InstancedMesh(tg,bam,NT);
  var dg=new T.CircleGeometry(.014,8),dkI=new T.InstancedMesh(dg,dk,NT+9),mx=new T.Matrix4(),n=0,d=0;
  for(var r=0;r<5;r++)for(var c=0;c<18;c++){var x=-.4+c*.0475+(r%2?.02:0),y=.33+r*.048;mx.makeTranslation(x,y,0);tm.setMatrixAt(n++,mx);mx.makeTranslation(x,y,.101);dkI.setMatrixAt(d++,mx);}
  g.add(tm);
  [-.3,0,.3].forEach(function(x){Bx(g,.28,.22,.2,brk,x,.665,0);[[-.07,.04],[.07,.04],[0,-.05]].forEach(function(h){mx.makeTranslation(x+h[0],.665+h[1],.101);dkI.setMatrixAt(d++,mx);});});
  dkI.count=d;g.add(dkI);
  [[-.38,.07],[-.3,-.02],[-.22,.08],[-.34,.0],[-.26,.06]].forEach(function(p,i){var cn=Cn(g,.04,.1,pcn,p[0],.87+(i%2)*.02,p[1]*.8);cn.rotation.z=(i-2)*.2;cn.rotation.x=(i%2?.5:-.3);});
  var sb=Cy(g,.08,.4,str,0,.93,.02);sb.rotation.z=PI/2;sb.rotation.x=.1;
  [[.3,.9,.03],[.4,.9,-.03],[.35,.97,.02],[.27,.97,-.01]].forEach(function(p){var l=Cy(g,.05,.18,wd,p[0],p[1],p[2]);l.rotation.x=PI/2;mx.makeTranslation(0,0,0);});
  var bee=new T.Group();g.add(bee);var bm=M(0xe0a020,.7),wm=new T.MeshBasicMaterial({color:0xe8f0f8,transparent:true,opacity:.6,side:T.DoubleSide,depthWrite:false});
  El(bee,.01,.01,.02,bm,0,0,0);El(bee,.011,.011,.008,M(0x2a1a0a,.8),0,0,.02);var w1=El(bee,.016,.001,.008,wm,-.014,.008,0),w2=El(bee,.016,.001,.008,wm,.014,.008,0);
  var lb=new T.Group();g.add(lb);El(lb,.022,.012,.026,M(0xc8201a,.5),0,0,0);El(lb,.012,.012,.012,M(0x151515,.6),0,.004,.024);El(lb,.004,.004,.004,M(0x151515,.6),-.008,.011,-.004);El(lb,.004,.004,.004,M(0x151515,.6),.008,.011,.006);lb.visible=false;
  C.items.g113_bughotel=function(){k0=gt;C.sfx('chat');C.toast('🐞 מלון החרקים: אחרי שהדבורה נכנסת לצינור, פשפש אדום יוצא לשוטט על הקורה העליונה. הוא מבקש חדר שפונה לדרום, כמובן.');tone(880,.06,'sine',.03);tone(1100,.06,'sine',.03,.12);};
  hit('g113_bughotel',X,.8,Z,.7);
  anim(X,Z,function(t){var u=t%9,px,py,pz,vis=1;
    var ox=Math.sin(t*1.3)*.42,oy=.72+Math.sin(t*2.1)*.17,oz=.34+Math.cos(t*.9)*.08;
    if(u<5.5){px=ox;py=oy;pz=oz;}
    else if(u<6.5){var a=(u-5.5);px=lerp(ox,-.2,a);py=lerp(oy,.428,a);pz=lerp(oz,.13,a);}
    else if(u<8){px=-.2;py=.428;pz=.1;vis=0;}
    else{var b=u-8;px=lerp(-.2,Math.sin((t+1)*1.3)*.42,b);py=lerp(.428,.72,b);pz=lerp(.13,.34,b);}
    bee.visible=vis>0;bee.position.set(px,py,pz);bee.rotation.y=Math.cos(t*1.3)>0?PI/2:-PI/2;var f=Math.sin(t*70)*.6;w1.rotation.z=f;w2.rotation.z=-f;
    var q=t-k0,lv=q>=0&&q<4;lb.visible=lv;if(lv){lb.position.set(lerp(-.42,.42,q/4),1.07,.05);lb.rotation.y=PI/2;}});
  F113('bughotel','g_orchard');
})();

/* 4. g_pond: לוטרה על סלע בגדה, שוכבת על הגב ומנקרת צדף על הבטן באבן; בלחיצה מתגלגלת */
(function(){
  var X=41.5,Z=-6.9,g=G(X,0,Z,0),k0=-9,fur=M(0x5a4030,.95),bel=M(0x9a7a5a,.95),dk=M(0x111111,.4),st=M(0x8a8a82,.95),shl=M(0xe8dcc8,.6);
  El(g,.5,.2,.38,M(0x7a7a72,.95),0,.08,0);
  var ot=new T.Group();ot.position.set(0,.34,0);g.add(ot);
  El(ot,.12,.1,.3,fur,0,0,0);El(ot,.09,.04,.22,bel,0,.07,.02);
  El(ot,.075,.065,.09,fur,0,.04,.34);El(ot,.04,.03,.04,dk,0,.04,.43);El(ot,.012,.012,.012,dk,-.035,.085,.38);El(ot,.012,.012,.012,dk,.035,.085,.38);El(ot,.018,.02,.01,fur,-.055,.1,.32);El(ot,.018,.02,.01,fur,.055,.1,.32);
  El(ot,.05,.045,.28,fur,0,-.01,-.42).rotation.x=-.1;El(ot,.035,.03,.18,fur,0,-.03,-.7);
  El(ot,.045,.04,.07,fur,-.08,-.04,-.22);El(ot,.045,.04,.07,fur,.08,-.04,-.22);
  var sh=El(ot,.05,.03,.05,shl,0,.12,.1);
  var ar=[-1,1].map(function(s){var a=new T.Group();a.position.set(s*.1,.06,.16);ot.add(a);El(a,.03,.03,.09,fur,0,.02,.07);return a;});
  var rk=El(ot,.025,.02,.03,st,.06,.17,.14);
  C.items.g113_otter=function(){k0=gt;C.sfx('chat');C.toast('🦦 הלוטרה מתגלגלת על הסלע ומשמיעה צווחה קטנה. הצדף נשאר על הבטן, כי אצלה הוא מעולם לא נפל.');tone(1500,.08,'triangle',.04);tone(1800,.1,'triangle',.04,.12);};
  hit('g113_otter',X,.5,Z,.7);
  anim(X,Z,function(t){var u=t-k0,q=u>=0&&u<1.4;
    ot.position.y=.34+Math.sin(t*1.4)*.006;ot.rotation.z=q?u/1.4*PI*2:Math.sin(t*.8)*.03;
    var tap=Math.max(0,Math.sin(t*7))*(Math.floor(t/2.5)%2?1:0);ar[0].rotation.x=-.5-tap*.4;ar[1].rotation.x=-.5-(q?0:tap*.4);rk.position.y=.17+tap*.03;rk.position.x=.06-tap*.04;
    sh.position.y=.12+(tap>.5?-.005:0);});
  F113('otter','g_pond');
})();

/* 5. g_rose: מאכיל ציפורים על עמוד עם שלושה דרורים; בלחיצה כולם מתפזרים וחוזרים */
(function(){
  var X=15.9,Z=-8.4,g=G(X,0,Z,0),k0=-9,wd=M(0x8a6a44,.95),rf=M(0x7a3a2a,.9),sd=M(0xc8a040,.9);
  Cy(g,.03,1.7,wd,0,.85,0);Bx(g,.46,.03,.46,wd,0,1.55,0);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(s){Cy(g,.01,.34,wd,s[0]*.2,1.74,s[1]*.2);Bx(g,.46,.025,.03,wd,0,1.6,s[1]*.22);});
  var r=Cn(g,.36,.2,rf,0,1.98,0);r.rotation.y=PI/8;El(g,.14,.03,.14,sd,0,1.585,0);
  var BM=M(0x8a6a4a,.95),CM=M(0x7a4a30,.95),YM=M(0xd8b040,.7),KM=M(0x111111,.5),LM=M(0xd8d0c0,.9),birds=[];
  [[-.14,.16,.3],[.15,.12,-.9],[0,-.17,PI]].forEach(function(h,i){var b=new T.Group();b.position.set(h[0],1.57,h[1]);b.rotation.y=h[2];g.add(b);
    El(b,.03,.03,.06,BM,0,.035,0);El(b,.022,.018,.04,LM,0,.025,.012);var hd=new T.Group();hd.position.set(0,.06,.05);b.add(hd);El(hd,.022,.022,.025,CM,0,0,0);Cn(hd,.006,.018,YM,0,-.002,.03).rotation.x=PI/2;El(hd,.004,.004,.004,KM,-.014,.006,.018);El(hd,.004,.004,.004,KM,.014,.006,.018);
    Bx(b,.018,.004,.05,BM,0,.04,-.07).rotation.x=-.2;var w1=El(b,.006,.025,.04,CM,-.03,.04,0),w2=El(b,.006,.025,.04,CM,.03,.04,0);
    birds.push({b:b,hd:hd,w1:w1,w2:w2,h:h,a:i*2.1+.5});});
  C.items.g113_feeder=function(){k0=gt;C.sfx('chat');C.toast('🐦 שלושת הדרורים מתעופפים לכל עבר וחוזרים אחרי רגע. מי שנשאר על המאכיל זה בעיקר הזרעים.');tone(2400,.05,'triangle',.03);tone(2900,.05,'triangle',.03,.08);tone(2600,.05,'triangle',.03,.2);};
  hit('g113_feeder',X,1.6,Z,.6);
  anim(X,Z,function(t){var u=t-k0,q=u>=0&&u<3.2;
    birds.forEach(function(o,i){var e=q?(u<.8?u/.8:u<2.1?1:Math.max(0,(3.1-u)/1)):0,ang=o.a;
      o.b.position.set(o.h[0]+Math.cos(ang)*e*2.4,1.57+e*1.1+Math.sin(u*9+i)*.05*e,o.h[1]+Math.sin(ang)*e*2.4);
      var fly=e>.03&&e<.97;o.w1.rotation.z=fly?Math.sin(t*50)*.9-.4:0;o.w2.rotation.z=fly?-Math.sin(t*50)*.9+.4:0;
      o.hd.rotation.x=fly?0:Math.max(0,Math.sin(t*(2.2+i*.6)+i*2))*.9;});});
  F113('feeder','g_rose');
})();

/* 6. g_stable: כור נפח עם גחלים זוהרות וסדן על גדם; בלחיצה הנפח מכה בפרסה: שלוש מכות, ניצוצות וצליל */
(function(){
  var X=28.0,Z=15.95,g=G(X,0,Z,0),k0=-9,st=M(0x8a5040,.95),slate=M(0x3a3834,.9),dk=M(0x2a2a2e,.5,.7),wd=M(0x6a4a2c,.95),blk=M(0x151515,.95);
  Bx(g,.9,.62,.6,st,0,.31,0);Bx(g,.98,.05,.68,slate,0,.645,0);Bx(g,.9,.05,.04,slate,0,.72,.3);
  var coalM=new T.MeshBasicMaterial({color:0xff6a20});Bx(g,.6,.04,.4,coalM,0,.69,.02);
  [[-.2,.05],[.1,-.05],[.22,.08],[-.05,.1]].forEach(function(c){El(g,.06,.04,.05,blk,c[0],.72,c[1]);});
  Bx(g,.9,1.0,.14,st,0,1.15,-.22);
  Cn(g,.62,.5,st,0,1.55,-.04).rotation.y=PI/8;
  Cy(g,.1,1.1,st,0,2.3,-.22);
  var sm=[0,1,2].map(function(i){return El(g,.06,.06,.06,new T.MeshBasicMaterial({color:0x888888,transparent:true,opacity:.3,depthWrite:false}),0,2.9,-.22);});
  Cy(g,.2,.5,wd,1.05,.25,.05);var an=new T.Group();an.position.set(1.05,.5,.05);g.add(an);
  Bx(an,.5,.09,.14,dk,0,.08,0);Bx(an,.26,.1,.12,dk,0,.0,0);Bx(an,.3,.04,.2,dk,0,-.05,0);Cn(an,.05,.2,dk,.34,.08,0).rotation.z=-PI/2;
  var hs=Bx(an,.2,.015,.05,new T.MeshBasicMaterial({color:0xff8a30}),-.08,.135,0);
  var ham=new T.Group();ham.position.set(1.4,.64,.16);g.add(ham);Cy(ham,.012,.4,wd,0,.2,0);Bx(ham,.14,.07,.07,dk,0,.42,0);ham.rotation.z=1.35;
  Cy(g,.14,.3,wd,.1,.15,.62);Bx(g,.5,.08,.1,wd,1.05,.12,.62);
  var sp=[0,1,2,3,4].map(function(){var m=El(g,.012,.012,.012,new T.MeshBasicMaterial({color:0xffc060}),1.05,.7,.05);m.visible=false;return m;});
  var hd=[0,0,0];
  C.items.g113_forge=function(){k0=gt;hd=[0,0,0];C.sfx('chat');C.toast('🔨 הנפח מכה בפרסה שלוש פעמים, והניצוצות עפים. מאחוריו מישהו כבר ביקש שקט: סוס אחד, פרסה אחת, בלי הפתעות.');};
  hit('g113_forge',X+.7,.9,Z+.3,1.0);
  anim(X,Z,function(t){var u=t-k0,q=u>=0&&u<2.4;
    coalM.color.setRGB(1,.35+Math.sin(t*9)*.1+Math.sin(t*3.7)*.08,.1);
    sm.forEach(function(m,i){var f=((t*.3+i/3)%1);m.position.set(Math.sin(t+i)*.05,2.9+f*1.2,-.22);m.scale.setScalar(.06+f*.12);m.material.opacity=.28*(1-f);});
    var ph=q?(u/.8)%1:0,n=Math.floor(u/.8),sw=0;
    if(q){sw=ph<.6?ph/.6:ph<.75?1-(ph-.6)/.15:0;if(ph>=.75&&!hd[n]){hd[n]=1;tone(1250,.35,'triangle',.05);tone(2500,.2,'sine',.02);}}
    ham.rotation.z=1.35-sw*1.7;
    sp.forEach(function(m,i){m.visible=q&&ph>=.75;if(m.visible){var a=(ph-.75)*4;m.position.set(1.05+Math.cos(i*1.3)*a*.4,.7+a*.3-a*a*.3,.05+Math.sin(i*2.1)*a*.4);}});
    hs.material.color.setRGB(1,.4+Math.sin(t*2)*.05,.12);});
  F113('forge','g_stable');
})();
}catch(e){console.warn('r113_garden',e);}
});
