/* wing_r54_garden: ריצה 54 - הגן. 2 משחקי חדר (g_rose נונוגרם הערוגה, g_stable חפרפרות בשדה, 50/50 מול הקיים, CASTLE.r54force כופה) + 4 עצמים (חבל כביסה (g_veg), פלמינגו (g_pond), לטאה על סלע (g_green), דוכן סופגניות (g_court)). */
addWing('r54_garden', function(C){
try{
var T=C.THREE,PI=Math.PI,inG=false,hits=[],gt=0;
var grp=new T.Group();grp.visible=false;C.scene.add(grp);grp.userData.r54=1;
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
function F40(key,room){C.feat=C.feat||{};C.feat['garden_r54_'+key]=room;C.feats=C.feats||[];C.feats.push('r54:garden-'+key);}
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}last=g;
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r54force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  nf.roomId=id;nf.isR24=true;nf.isR54=true;C.r54games=C.r54games||{};C.r54games[id]=nf;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=nf;F40('game_'+key,id);
}


/* משחק 1. g_rose: "נונוגרם הערוגה" - מלאו משבצות לפי מספרי השורות והעמודות כדי לגלות תבנית פרחים */
variant('g_rose','nonogram',function(box,g){
  var N=5,P=[],i,j;
  do{P=[];for(i=0;i<N*N;i++)P.push(Math.random()<.56?1:0);}while(P.reduce(function(a,b){return a+b;},0)<12||rowsEmpty());
  function rowsEmpty(){for(var r=0;r<N;r++){var s=0,c=0;for(var k=0;k<N;k++){s+=P[r*N+k];c+=P[k*N+r];}if(!s||!c)return true;}return false;}
  function runs(a){var r=[],c=0;a.forEach(function(v){if(v===1)c++;else if(c){r.push(c);c=0;}});if(c)r.push(c);return r.length?r:[0];}
  var RC=[],CC=[];for(i=0;i<N;i++){RC.push(runs(P.slice(i*N,i*N+N)));var col=[];for(j=0;j<N;j++)col.push(P[j*N+i]);CC.push(runs(col));}
  var S=[];for(i=0;i<N*N;i++)S.push(0);
  head(box,'🌷 נונוגרם הערוגה','המספרים ליד כל שורה ועמודה אומרים כמה משבצות רצופות צריך למלא (🌷). בין קבוצות חייב להישאר רווח. לחיצה שנייה מסמנת ✕ (ריק), שלישית מנקה.');
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:22px;direction:rtl',null,box);
  var tb=el('div','display:grid;grid-template-columns:72px repeat(5,46px);gap:3px;justify-content:center;direction:ltr;margin:8px 0',null,box),bs=[];
  el('div','',null,tb);
  for(j=0;j<N;j++)el('div','font-size:13px;color:#ffe9b0;text-align:center;line-height:1.1;display:flex;flex-direction:column;justify-content:flex-end',CC[j].join('\n'),tb).style.whiteSpace='pre';
  for(i=0;i<N;i++){el('div','font-size:14px;color:#ffe9b0;text-align:right;align-self:center;padding-right:4px',RC[i].join(' '),tb);
    for(j=0;j<N;j++)(function(k){var b=el('button',BT+'width:46px;height:46px;font-size:22px;background:#2a4a3a;',null,tb);bs.push(b);b.onclick=function(){if(g.won)return;S[k]=(S[k]+1)%3;paint();C.sfx('chat');check();};})(i*N+j);}
  function paint(){bs.forEach(function(b,k){b.textContent=S[k]===1?'🌷':S[k]===2?'✕':'';b.style.background=S[k]===1?'#b04a7a':S[k]===2?'#3a3a3a':'#2a4a3a';});}
  function ok(){for(var r=0;r<N;r++){var a=[],c=[];for(var k=0;k<N;k++){a.push(S[r*N+k]===1?1:0);c.push(S[k*N+r]===1?1:0);}if(runs(a).join()!==RC[r].join()||runs(c).join()!==CC[r].join())return false;}return true;}
  function check(sync){if(ok()){var m='הערוגה מלאה בדיוק לפי המספרים! הוורדים מרגישים שלא נשאר להם על מה להתלונן.';if(sync)g.win(m);else g.tm.push(setTimeout(function(){g.win(m);},450));}}
  paint();
  g.solve=function(){S=P.slice();paint();check(true);};
});

/* משחק 2. g_stable: "חפרפרות בשדה" - שולה מוקשים 6x6 עם 6 חפרפרות */
variant('g_stable','mole-sweep',function(box,g){
  var N=6,NM=6,mine=null,rev=[],flag=[],cnt=0,mode=0,dead=false,i;
  function init(){mine=null;rev=[];flag=[];cnt=0;for(i=0;i<N*N;i++){rev.push(0);flag.push(0);}dead=false;}
  init();
  head(box,'🐹 חפרפרות בשדה','מתחת לאחד הקשים מסתתרות 6 חפרפרות. כל מספר אומר כמה חפרפרות יש בשמונה המשבצות שסביבו. חפרו (⛏) את כל המשבצות הבטוחות בלי לפגוש חפרפרת. הלחיצה הראשונה תמיד בטוחה.');
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:22px;direction:rtl',null,box);
  var gr=el('div','display:grid;grid-template-columns:repeat(6,46px);gap:3px;justify-content:center;direction:ltr;margin:8px 0',null,box),bs=[];
  var md=el('button',BT+'display:block;margin:6px auto;min-height:44px;padding:6px 22px;font-size:16px;background:#6a4a1e','⛏ מצב: חפירה',box);
  md.onclick=function(){mode^=1;md.textContent=mode?'🚩 מצב: סימון':'⛏ מצב: חפירה';md.style.background=mode?'#8a2a2a':'#6a4a1e';};
  function nb(k){var r=[],x=k%N,y=(k-x)/N;for(var dy=-1;dy<=1;dy++)for(var dx=-1;dx<=1;dx++){if(!dx&&!dy)continue;var a=x+dx,b=y+dy;if(a>=0&&a<N&&b>=0&&b<N)r.push(b*N+a);}return r;}
  function place(safe){var ex={};ex[safe]=1;nb(safe).forEach(function(q){ex[q]=1;});var c=[];for(var k=0;k<N*N;k++)if(!ex[k])c.push(k);mine=[];for(var k2=0;k2<N*N;k2++)mine.push(0);for(var n=0;n<NM;n++){var p=Math.floor(Math.random()*c.length);mine[c.splice(p,1)[0]]=1;}}
  function num(k){return nb(k).reduce(function(a,q){return a+mine[q];},0);}
  function paint(){bs.forEach(function(b,k){if(rev[k]){var n=num(k);b.textContent=n||'';b.style.background='#7a5a32';b.style.color=['#fff','#9fd0ff','#9fe69f','#ff9f9f','#d6a6ff'][Math.min(n,4)];}else if(dead&&mine[k]){b.textContent='🐹';b.style.background='#8a2a2a';}else{b.textContent=flag[k]?'🚩':'';b.style.background='#3a7a3a';b.style.color='#fff';}});}
  function open(k){if(rev[k]||flag[k])return;rev[k]=1;cnt++;if(!num(k))nb(k).forEach(open);}
  function finish(sync){var m='כל השדה נחפר והחפרפרות נשארו בשקט! הסוסים מסתכלים עליכם בהערכה זהירה.';if(sync)g.win(m);else g.tm.push(setTimeout(function(){g.win(m);},450));}
  function tap(k,sync){if(g.won||dead||rev[k])return;
    if(mode){flag[k]^=1;paint();return;}
    if(flag[k])return;if(!mine)place(k);
    if(mine[k]){dead=true;paint();C.sfx('bad');st.textContent='הופס! חפרפרת. מתחילים שדה חדש.';g.tm.push(setTimeout(function(){if(g.dead)return;init();st.textContent='';paint();},1200));return;}
    open(k);C.sfx('chat');paint();st.textContent='נותרו '+(N*N-NM-cnt)+' משבצות בטוחות';if(cnt>=N*N-NM)finish(sync);}
  for(i=0;i<N*N;i++)(function(k){var b=el('button',BT+'width:46px;height:46px;font-size:20px;font-weight:bold;',null,gr);bs.push(b);b.onclick=function(){tap(k);};})(i);
  paint();
  g.solve=function(){if(dead){init();}mode=0;if(!mine)place(0);for(var k=0;k<N*N;k++)if(!mine[k]){flag[k]=0;if(!rev[k]){rev[k]=1;cnt++;}}paint();finish(true);};
});

/* 3. g_veg: חבל כביסה בין שני עמודים עם בגדים מתנדנדים; בלחיצה פורצת רוח */
/* 4. g_pond: פלמינגו ורוד עומד על רגל אחת בשפת האגם; בלחיצה מכופף צוואר ומנופף בכנפיים */
(function(){
  var X=37.9,Z=-7.9,g=G(X,0,Z,.9),pk=M(0xf08a9a,.8),dp=M(0xd85a78,.8),bk=M(0x111111,.5),bg=M(0xf8e8d0,.7),dk=M(0x1a1410,.6),lg=M(0xe07088,.7);
  Cy(g,.012,.7,lg,0,.35,0);var lg2=new T.Group();lg2.position.set(.02,.45,.02);g.add(lg2);Cy(lg2,.012,.25,lg,0,0,0).rotation.z=1.2;Cy(lg2,.012,.25,lg,.12,.08,0).rotation.z=-.5;
  var body=new T.Group();body.position.set(0,.8,0);g.add(body);El(body,.22,.14,.13,pk,0,0,0);El(body,.1,.06,.08,pk,-.2,.03,0);
  var wL=El(body,.16,.03,.1,dp,0,.03,.12),wR=El(body,.16,.03,.1,dp,0,.03,-.12);
  var nk=new T.Group();nk.position.set(.18,.05,0);body.add(nk);
  var segs=[];for(var i=0;i<5;i++){var s=El(nk,.03,.07,.03,pk,i*.03,.06+i*.1,0);s.rotation.z=-.15*(i-2);segs.push(s);}
  var hd=new T.Group();hd.position.set(.17,.58,0);nk.add(hd);El(hd,.05,.04,.04,pk,0,0,0);El(hd,.045,.02,.025,bg,.07,-.02,0).rotation.z=-.3;El(hd,.03,.012,.02,bk,.1,-.045,0).rotation.z=-.5;El(hd,.008,.008,.008,bk,.03,.01,.035);El(hd,.008,.008,.008,bk,.03,.01,-.035);
  var k0=0;
  C.items.g54_flamingo=function(){k0=gt+3.5;C.sfx('chat');C.toast('🦩 הפלמינגו מנפנף בכנפיים, טובל את הראש במים ומחזיר אותו לאותה רגל בדיוק. עוד לא נולד פלמינגו שהסכים לעמוד על שתיים.');tone(700,.12,'triangle',.03);tone(520,.15,'triangle',.03,.12);};
  hit('g54_flamingo',X,.9,Z,.55);
  anim(function(t){var q=Math.max(0,(k0-t)/3.5),u=q>0?1:0;nk.rotation.z=Math.sin(t*.7)*.08+u*(.9+Math.sin(t*5)*.25);body.rotation.z=u*.05;wL.rotation.x=wR.rotation.x=0;wL.rotation.z=u*Math.sin(t*14)*.5;wR.rotation.z=-u*Math.sin(t*14)*.5;wL.position.y=wR.position.y=.03+u*.04;lg2.rotation.z=Math.sin(t*.5)*.03;});
  F40('flamingo','g_pond');
})();

/* 6. g_court: דוכן סופגניות עם סוכך מפוספס, מגש סופגניות מאבקות וקיטור עולה; בלחיצה נפלט אדים */
(function(){
  var X=21.6,Z=11.6,g=G(X,0,Z,-PI/2),wd=M(0x8a5a30,.9),wd2=M(0x6a4220,.9),rd=M(0xd84a3a,.8),wh=M(0xf4efe4,.85),dn=M(0xd89a4a,.8),su=M(0xfaf6ee,.95),jm=M(0xb02a3a,.6),tr=M(0xc0c0c8,.4,.6),dk=M(0x111111,.5);
  Bx(g,.9,.7,.5,wd,0,.35,0);Bx(g,.96,.04,.56,wd2,0,.72,0);Bx(g,.9,.02,.5,wh,0,.75,0);
  Cy(g,.03,1.3,wd2,-.44,.65,-.22);Cy(g,.03,1.3,wd2,.44,.65,-.22);Cy(g,.03,1.3,wd2,-.44,.65,.22);Cy(g,.03,1.3,wd2,.44,.65,.22);
  for(var i=0;i<6;i++){var s=Bx(g,.16,.02,.7,i%2?wh:rd,-.4+i*.16,1.34-Math.abs(i-2.5)*.0,0);s.rotation.z=(i-2.5)*.04;s.position.y=1.36;}
  Bx(g,.9,.18,.02,rd,0,1.24,.36);Bx(g,.9,.18,.02,rd,0,1.24,-.36);
  Bx(g,.6,.015,.34,tr,0,.775,0);
  var DG=new T.TorusGeometry(.05,.022,6,10);
  for(var j=0;j<6;j++){var d=new T.Mesh(DG,j%3?dn:jm);d.rotation.x=-PI/2;d.position.set(-.2+(j%3)*.2,.81,-.07+Math.floor(j/3)*.14);g.add(d);var sg=new T.Mesh(DG,su);sg.rotation.x=-PI/2;sg.scale.set(.92,.92,.5);sg.position.set(d.position.x,.826,d.position.z);g.add(sg);}
  Cy(g,.06,.12,tr,.34,.82,.22);Cy(g,.05,.04,dk,.34,.89,.22);
  var st=[];for(var k=0;k<4;k++){var m=new T.Mesh(GS,new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.3,depthWrite:false}));m.scale.setScalar(.05);g.add(m);st.push(m);}
  var k0=0;
  C.items.g54_sufgan=function(){k0=gt+3;C.sfx('chat');C.toast('🍩 הסופגנייה הראשונה יוצאת מהשמן ומיד נעלמת בלי שאיש ראה מי לקח. המוכר טוען שזה הקיטור, אבל הקיטור לא מתנשא כל כך נמוך מעל המגש.');tone(300,.4,'sawtooth',.01);tone(1200,.04,'square',.01,.1);tone(1500,.04,'square',.01,.2);};
  hit('g54_sufgan',X,.9,Z,.7);
  anim(function(t){var q=Math.max(0,(k0-t)/3);st.forEach(function(m,i){var u=((t*(.35+q*.4)+i/4)%1);m.position.set(.34+Math.sin(t*2+i)*.04*(1+u),.95+u*.7*(1+q),.22+Math.cos(t+i)*.03);m.scale.setScalar(.04+u*.1*(1+q));m.material.opacity=(.32+q*.2)*(1-u);});});
  F40('sufgan','g_court');
})();
}catch(e){console.warn('r54_garden',e);}
});
