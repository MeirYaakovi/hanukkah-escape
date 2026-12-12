/* wing_r112_attic: ריצה 112. 2 משחקים (מגדלי הנרות attic_hall, משקלות הארובות attic_roof) + 3 עצמים (פמוט שעווה באולם, כובע קוסם באולם החנוכה, תולעת ספרים בגניזה). 50/50 מול הקיים, CASTLE.r112force כופה, CASTLE.r112games[id]. */
addWing('r112_attic', function(C){
try{
var T=C.THREE,FY=7.2,PI=Math.PI;
C.feat=C.feat||[];
function reg(k,room){C.feat['attic_r112_'+k]=room;}
var G=new T.Group();G.position.set(0,FY,0);C.scene.add(G);G.visible=false;G.userData.r112=1;G.userData.noCull=true;
var HITS=[],ANI=[];
function hit(item,x,y,z,r){var h;C.atY(FY,function(){h=C.mkHit(item,x,y,z,r);});h.visible=false;HITS.push(h);return h;}
var MC={};function M(c,r,m){var k=c+'_'+r+'_'+(m||0);return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:c,roughness:r==null?.85:r,metalness:m||0}));}
function B(c){return new T.MeshBasicMaterial({color:c});}
function mesh(g,geo,m,x,y,z,p){var o=new T.Mesh(geo,m);o.position.set(x,y,z);if(p)o.rotation.set(p[0]||0,p[1]||0,p[2]||0);g.add(o);return o;}
function grp(x,y,z,ry){var g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry||0;G.add(g);return g;}
var AC=null;
function tone(f,d,type,v,delay){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),n=AC.createGain(),t0=AC.currentTime+(delay||0);o.type=type||'sine';o.frequency.value=f;n.gain.setValueAtTime(v||.08,t0);n.gain.exponentialRampToValueAtTime(.0005,t0+d);o.connect(n);n.connect(AC.destination);o.start(t0);o.stop(t0+d+.02);}catch(e){}}
var CAM=null,spy=new T.Mesh(new T.PlaneGeometry(.01,.01),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));spy.frustumCulled=false;spy.userData.noCull=true;spy.onBeforeRender=function(r,s,cam){CAM=cam;};C.scene.add(spy);spy.position.set(0,-50,0);
C.winAnim.push(function(t){
  if(!CAM)return;var up=CAM.position.y>4.5&&CAM.position.y<15&&CAM.position.z<-34.05;
  if(G.visible!==up){G.visible=up;HITS.forEach(function(h){h.visible=up;});}
  if(up)for(var i=0;i<ANI.length;i++)ANI[i](t);
});
function now(){return performance.now();}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function head(box,title,sub){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;text-align:center;margin:4px 0',title,box);el('div','font-size:14px;opacity:.85;text-align:center;margin-bottom:8px;line-height:1.4',sub,box);return el('div','text-align:center;font-size:15px;min-height:22px;margin:6px 0',null,box);}
var BT='border-radius:12px;border:2px solid rgba(255,255,255,.25);color:#fff;cursor:pointer;touch-action:manipulation;padding:0;';
function feat(k,room){reg(k,room);C.feats=C.feats||[];C.feats.push('r112:attic-'+k);}
function game(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var f=function(box,done){if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}
    var g=last={dead:false,won:false,tm:[]};
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r112force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  f.roomId=id;f.isR24=true;f.isR112=true;f.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=f;(C.r112games=C.r112games||{})[id]=f;C.feats=C.feats||[];C.feats.push('r112:attic:'+key);reg(key,id);
}


/* משחק 1. לול היונים: "קופסת היונים" - קופסה שחורה 5x5. שלוש יונים מסתתרות; שולחים קרני אור מהשוליים ומסיקים איפה הן */
game('attic_loft',"game_dove-box",function(box,g){
  var N=5,hid=[],pr=[],res={},marks={},nm=0,els={},pairN=0,pairId={};
  function key(r,c){return r+','+c;}
  while(hid.length<3){var r=Math.floor(Math.random()*N),c=Math.floor(Math.random()*N);if(hid.indexOf(key(r,c))<0)hid.push(key(r,c));}
  for(var i=0;i<N;i++){pr.push({r:-1,c:i,dr:1,dc:0});pr.push({r:N,c:i,dr:-1,dc:0});pr.push({r:i,c:-1,dr:0,dc:1});pr.push({r:i,c:N,dr:0,dc:-1});}
  function trace(at,p){var A={};at.forEach(function(k){A[k]=1;});var r=p.r,c=p.c,dr=p.dr,dc=p.dc,sk=key(p.r,p.c),n=0;
    while(n++<300){var ar=r+dr,ac=c+dc;if(A[key(ar,ac)])return 'H';
      var q1=A[key(ar+dc,ac+dr)],q2=A[key(ar-dc,ac-dr)],out=(r<0||r>=N||c<0||c>=N);
      if(q1||q2){if(out)return 'R';if(q1&&q2){dr=-dr;dc=-dc;}else if(q1){var t=dr;dr=-dc;dc=-t;}else{t=dr;dr=dc;dc=t;}continue;}
      r=ar;c=ac;if(r<0||r>=N||c<0||c>=N){var k=key(r,c);return k===sk?'R':'X'+k;}}
    return 'R';}
  function sig(at){return pr.map(function(p){return trace(at,p);}).join('|');}
  var want=sig(hid);
  head(box,'🕊️ קופסת היונים','שלוש יונים מסתתרות בלול. לחצו על כפתור בשוליים כדי לשלוח קרן אור פנימה. קרן שפוגעת ישר ביונה נעצרת (●). קרן שעוברת באלכסון ליד יונה נדחית ימינה או שמאלה, ואם יונה משני הצדדים היא חוזרת (↩). קרן שיוצאת מסומנת במספר זהה בכניסה וביציאה. סמנו 3 משבצות בפנים בלחיצה ולחצו "בדקו".');
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:24px;direction:rtl',null,box);
  var gr=el('div','display:grid;grid-template-columns:repeat(7,38px);grid-auto-rows:38px;gap:3px;justify-content:center;direction:ltr;margin:8px 0',null,box);
  var CIR=['①','②','③','④','⑤','⑥','⑦','⑧','⑨','⑩'];
  function paintPort(p){var k=key(p.r,p.c),b=els[k],v=res[k];if(!v){b.textContent='◌';b.style.color='#9ab';return;}
    if(v==='H'){b.textContent='●';b.style.color='#f0702a';}else if(v==='R'){b.textContent='↩';b.style.color='#7ad';}
    else{var pk=[k,v.slice(1)].sort().join('/');if(pairId[pk]==null)pairId[pk]=pairN++;b.textContent=CIR[pairId[pk]%10];b.style.color='hsl('+(pairId[pk]*57%360)+',70%,70%)';var o=els[v.slice(1)];if(o){o.textContent=CIR[pairId[pk]%10];o.style.color=b.style.color;}}}
  for(var r=-1;r<=N;r++)for(var c=-1;c<=N;c++)(function(r,c){var edge=(r<0||r>=N||c<0||c>=N),cor=edge&&(r<0||r>=N)&&(c<0||c>=N);
    if(cor){el('div','',null,gr);return;}
    var b=el('button',BT+'box-sizing:border-box;width:38px;height:38px;font-size:'+(edge?'20':'24')+'px;background:'+(edge?'#1c1a30':'#2a2418'),null,gr);els[key(r,c)]=b;
    if(edge){var p=pr.filter(function(p){return p.r===r&&p.c===c;})[0];b.textContent='◌';b.style.color='#9ab';
      b.onclick=function(){if(g.won)return;var k=key(r,c);if(!res[k]){var v0=trace(hid,p);res[k]=v0;if(v0[0]==='X')res[v0.slice(1)]='X'+k;}
        var v=res[k];C.sfx('pick');tone(v==='H'?220:v==='R'?520:880,.12,'triangle',.03);paintPort(p);};}
    else b.onclick=function(){if(g.won)return;var k=key(r,c);if(marks[k]){delete marks[k];nm--;}else if(nm<3){marks[k]=1;nm++;}else{st.textContent='כבר סימנתם שלוש יונים. הסירו אחת קודם.';return;}C.sfx('pick');b.textContent=marks[k]?'🕊️':'';b.style.background=marks[k]?'#4a3a1a':'#2a2418';st.textContent='יונים מסומנות: '+nm+' מתוך 3';};
  })(r,c);
  var bt=el('button',BT+'display:block;margin:6px auto;min-width:130px;height:44px;background:#3a5a3a;font-size:16px','בדקו',box);
  var rs=el('button',BT+'display:block;margin:6px auto;min-width:130px;height:40px;background:#3a3a6a;font-size:14px','נקו סימונים',box);
  function test(){var at=Object.keys(marks);if(at.length!==3){st.textContent='סמנו בדיוק 3 יונים.';C.sfx('bad');return;}
    var s=sig(at);if(s===want){g.win('הקרנים מסתדרות בדיוק: היונים נמצאו, והלול נפתח.');return;}
    var a=s.split('|'),b=want.split('|'),d=0;a.forEach(function(x,i){if(x!==b[i])d++;});C.sfx('bad');st.textContent='הסימונים לא מסבירים את כל הקרנים: '+d+' קרניים היו יוצאות אחרת. שלחו עוד קרניים.';}
  bt.onclick=function(){if(!g.won)test();};
  rs.onclick=function(){if(g.won)return;Object.keys(marks).forEach(function(k){els[k].textContent='';els[k].style.background='#2a2418';});marks={};nm=0;st.textContent='הסימונים נוקו.';};
  g.solve=function(){marks={};hid.forEach(function(k){marks[k]=1;});nm=3;test();if(!g.won)g.win('נפתר.');};
});

/* משחק 2. הגניזה: "דור אחר דור" - משחק החיים. מציבים תאים כך שהדור הבא יהיה בדיוק היעד */
game('attic_genizah',"game_next-generation",function(box,g){
  var N=4,cur=[],tgt;
  function nx(a){var o=[];for(var i=0;i<N;i++){o.push([]);for(var j=0;j<N;j++){var n=0;for(var di=-1;di<=1;di++)for(var dj=-1;dj<=1;dj++){if(di||dj){var x=i+di,y=j+dj;if(x>=0&&y>=0&&x<N&&y<N&&a[x][y])n++;}}
      o[i].push(a[i][j]?(n===2||n===3?1:0):(n===3?1:0));}}return o;}
  function cnt(a){return a.reduce(function(s,r){return s+r.reduce(function(x,y){return x+y;},0);},0);}
  var init;
  for(var t=0;t<500;t++){init=[];for(var i=0;i<N;i++){init.push([]);for(var j=0;j<N;j++)init[i].push(Math.random()<.4?1:0);}tgt=nx(init);var k=cnt(tgt);if(k>=3&&k<=6&&cnt(init)>=4)break;}
  for(i=0;i<N;i++)cur.push([0,0,0,0]);
  head(box,'📜 דור אחר דור','כל גליל בגניזה ממתין לדור הבא. הציבו נרות על הלוח השמאלי כך שהדור הבא (הלוח הימני) יהיה זהה ליעד שלמעלה. תא חי עם 2 או 3 שכנים חיים נשאר חי (שכנים כולל אלכסון). תא ריק עם בדיוק 3 שכנים חיים נדלק. כל השאר כבה. מחוץ ללוח הכול ריק.');
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:24px;direction:rtl',null,box);
  el('div','text-align:center;font-size:14px;color:#9ab;margin-top:4px','היעד',box);
  var tg=el('div','display:grid;grid-template-columns:repeat(4,24px);grid-auto-rows:24px;gap:2px;justify-content:center;direction:ltr;margin:4px auto',null,box);
  for(i=0;i<N;i++)for(j=0;j<N;j++)el('div','border-radius:5px;background:'+(tgt[i][j]?'#e0b050':'#2a2418'),null,tg);
  var row=el('div','display:flex;flex-wrap:wrap;justify-content:center;gap:8px 14px;direction:ltr;margin:8px 0',null,box);
  function mk(lbl){var w=el('div','text-align:center',null,row);var gg=el('div','display:grid;grid-template-columns:repeat(4,40px);grid-auto-rows:40px;gap:3px;padding:4px;border-radius:10px;border:2px solid rgba(255,255,255,.2)',null,w);el('div','font-size:13px;color:#9ab;margin-top:3px;direction:rtl',lbl,w);return gg;}
  var L=mk('הדור שלכם'),Rg=mk('הדור הבא'),ls=[],rs=[];
  for(i=0;i<N;i++)for(j=0;j<N;j++)(function(i,j){var b=el('button',BT+'box-sizing:border-box;width:40px;height:40px;font-size:20px;background:#2a2418',null,L);b.onclick=function(){if(g.won)return;cur[i][j]^=1;C.sfx('pick');paint();};ls.push(b);rs.push(el('div','border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:20px;background:#2a2418',null,Rg));})(i,j);
  var cl=el('button',BT+'display:block;margin:6px auto;min-width:110px;height:40px;background:#3a3a6a;font-size:14px','נקו',box);
  function same(a,b){return a.every(function(r,i){return r.every(function(v,j){return v===b[i][j];});});}
  function paint(){var n=nx(cur);for(var i=0;i<N;i++)for(var j=0;j<N;j++){var b=ls[i*N+j],d=rs[i*N+j];b.textContent=cur[i][j]?'🕯️':'';b.style.background=cur[i][j]?'#4a3a1a':'#2a2418';d.textContent=n[i][j]?'🕯️':'';d.style.background=n[i][j]?'#4a3a1a':'#2a2418';}
    var ok=same(n,tgt);if(ok){g.win('הדור הבא זהה ליעד. הגליל נפתח.');return;}
    var diff=0;for(i=0;i<N;i++)for(j=0;j<N;j++)if(n[i][j]!==tgt[i][j])diff++;st.textContent=cnt(cur)?'תאים שונים מהיעד: '+diff:'';}
  cl.onclick=function(){if(g.won)return;cur=[];for(var i=0;i<N;i++)cur.push([0,0,0,0]);paint();st.textContent='הלוח נוקה.';};
  g.solve=function(){cur=init.map(function(r){return r.slice();});paint();if(!g.won)g.win('נפתר.');};
  paint();
});

/* 1. המחסן: עגלת בובות ישנה; לחיצה מגלגלת אותה קדימה וחזרה, הגלגלים מסתובבים והפעמון מצלצל */
(function(){
  var g=grp(-10.3,0,-42.3,.5),i;
  var cr=M(0xd8cdb0,.8),hd=M(0x5a3a30,.8),fb=M(0x7a3a3a,.9),mt=M(0x2a2a2a,.5,.6),sk=M(0xe8c4a0,.7),hr=M(0x3a2410,.8),gl=M(0xc8a040,.4,.7);
  var wgeo=new T.TorusGeometry(.17,.018,6,16),sgeo=new T.CylinderGeometry(.005,.005,.34,4);
  mesh(g,new T.BoxGeometry(.5,.14,.95),cr,0,.4,0);
  mesh(g,new T.BoxGeometry(.52,.12,.97),fb,0,.5,0);
  var hood=mesh(g,new T.SphereGeometry(.25,12,8,0,PI*2,0,PI/2),fb,0,.56,-.22);hood.scale.set(1,1,1.5);
  var hnd=mesh(g,new T.CylinderGeometry(.015,.015,.5,6),mt,0,.82,.6,[0,0,PI/2]);
  mesh(g,new T.CylinderGeometry(.012,.012,.4,6),mt,.24,.7,.52,[.5,0,0]);mesh(g,new T.CylinderGeometry(.012,.012,.4,6),mt,-.24,.7,.52,[.5,0,0]);
  var wh=[];[[-.3,.2,.4],[.3,.2,.4],[-.3,.2,-.4],[.3,.2,-.4]].forEach(function(p){var w=new T.Group();w.position.set(p[0],p[1],p[2]);g.add(w);mesh(w,wgeo,mt,0,0,0,[0,PI/2,0]);for(var k=0;k<4;k++)mesh(w,sgeo,mt,0,0,0,[k*PI/4,0,0]);wh.push(w);});
  var doll=new T.Group();doll.position.set(0,.6,.1);g.add(doll);
  mesh(doll,new T.SphereGeometry(.08,10,8),sk,0,.08,0);mesh(doll,new T.SphereGeometry(.082,8,6,0,PI*2,0,PI*.55),hr,0,.09,-.01);
  mesh(doll,new T.CylinderGeometry(.07,.09,.14,8),M(0xf0e0c0,.9),0,-.04,0);
  mesh(doll,new T.SphereGeometry(.01,4,4),M(0x111111,.4),.03,.1,.075);mesh(doll,new T.SphereGeometry(.01,4,4),M(0x111111,.4),-.03,.1,.075);
  var bell=mesh(g,new T.SphereGeometry(.03,8,6),gl,0,.78,.25);
  var k0=0;
  C.items.a11_pram=function(){k0=now()+3400;C.sfx('chat');C.toast('🍼 עגלת בובות ישנה מתגלגלת קדימה וחזרה, והפעמון הקטן מצלצל. הבובה בפנים לא התעוררה. מתחת לשמיכה פתק: "הבובה ישנה, תנו לה לישון עד אחרי החנוכה".');tone(1320,.1,'triangle',.03);tone(1760,.12,'triangle',.03,.14);tone(1320,.1,'triangle',.03,.3);tone(1760,.12,'triangle',.03,.46);};
  hit('a11_pram',-10.3,.55,-42.3,.6);
  ANI.push(function(t){var q=k0>now(),e=q?(k0-now())/3400:0,ph=q?1-e:0,mv=q?Math.sin(ph*PI)*.55:0;g.position.x=-10.3+Math.sin(.5)*0+mv*Math.sin(.5);g.position.z=-42.3+mv*Math.cos(.5);
    wh.forEach(function(w){w.rotation.x=-mv*5.8;});bell.position.y=.78-(q?Math.abs(Math.sin(t*16))*.012:0);doll.rotation.z=q?Math.sin(t*10)*.06:0;});
  feat('pram','attic_store');
})();

/* 2. גרם המדרגות: תיבת דואר מעץ ופח על הקיר; לחיצה מרימה דגל, מכתב בולט ופעמון מצלצל */
(function(){
  var g=grp(-9.9,.72,-34.26,PI),i;
  var bd=M(0x2f4a5a,.6),tin=M(0x6a6a70,.4,.6),rd=M(0xb02a2a,.6),pp=M(0xf0e8d0,.9);
  mesh(g,new T.BoxGeometry(.34,.22,.14),bd,0,0,.07);
  mesh(g,new T.CylinderGeometry(.11,.11,.34,12,1,false,0,PI),bd,0,.11,.07,[0,0,PI/2]).rotation.set(0,0,PI/2);
  var sl=mesh(g,new T.BoxGeometry(.2,.02,.01),M(0x111111,.5),0,.02,.146);
  var fl=new T.Group();fl.position.set(.18,.0,.07);g.add(fl);mesh(fl,new T.BoxGeometry(.02,.14,.02),rd,0,.07,0);mesh(fl,new T.BoxGeometry(.07,.05,.01),rd,.035,.14,0);
  var lt=mesh(g,new T.BoxGeometry(.16,.01,.1),pp,0,.01,.1);lt.position.y=-.02;lt.visible=false;
  mesh(g,new T.BoxGeometry(.04,.06,.012),tin,-.02,.0,-.0);
  var k0=0;
  C.items.a11_mailbox=function(){k0=now()+3600;C.sfx('chat');C.toast('📬 דינג! דגל התיבה קופץ למעלה ומכתב מציץ מהחריץ. על המעטפה כתוב רק: "למי שימצא את הדרך למעלה". בפנים אין כלום, והבולים ישנים מדי.');tone(1568,.5,'sine',.03);tone(2093,.6,'sine',.02,.05);};
  hit('a11_mailbox',-9.9,.8,-34.45,.35);
  ANI.push(function(t){var q=k0>now(),e=q?(k0-now())/3600:0,up=q?Math.min(1,Math.min((1-e)*8,e*6)):0;fl.rotation.z=-up*1.4+(q?Math.sin(t*20)*.03*up:0);lt.visible=up>.05;lt.position.z=.1+.0;lt.position.y=-.02;lt.scale.z=.5+up*.7;});
  feat('mailbox','attic_stairs');
})();

/* 3. המצפה: מגדל קוביות עץ של ילדים; לחיצה מפילה אותו והקוביות מתאספות מחדש */
(function(){
  var g=grp(8.0,0,-45.0,.2),i;
  var cc=[0xb83a3a,0x3a6ab8,0xe0b030,0x3a9a4a,0x9a4ab0,0xe07830],bg=new T.BoxGeometry(.22,.22,.22);
  var bl=[];
  var sc=[[.5,.11,.3,.4,.3,.2],[.62,.11,-.2,.2,-.4,.3],[.35,.11,.55,-.5,.9,-.1],[.7,.11,-.45,-.3,-.7,.4],[.28,.11,.05,.6,.5,-.3],[.8,.11,.35,.1,1.2,.5]];
  for(i=0;i<6;i++){var b=mesh(g,bg,M(cc[i],.7),0,.11+i*.225,0);bl.push({m:b,s:sc[i]});}
  var k0=0,tt=0;
  C.items.a11_blocks=function(){if(k0>now())return;k0=now()+4200;C.sfx('chat');C.toast('🧱 המגדל מתנדנד... ונופל בקול נפץ עץ. הקוביות מסתדרות מחדש לבד, כאילו מישהו קטן מאוד עוזר. בצד אחד מישהו חרט בקוביה: "בנינו אותו עשרים פעם".');tone(150,.25,'sawtooth',.04);tone(210,.2,'square',.02,.08);tone(130,.2,'square',.02,.2);};
  hit('a11_blocks',8.0,.6,-45.0,.5);
  function ez(x){return x<0?0:x>1?1:x*x*(3-2*x);}
  ANI.push(function(t){var q=k0>now(),e=q?(4200-(k0-now()))/4200:2;
    for(var i=0;i<6;i++){var b=bl[i],f=e<.12?0:e<.45?ez((e-.12)/.33):e<.8?1:1-ez((e-.8)/.2),s=b.s,w=e<.12?Math.sin(t*40)*.01*(e/.12):0;
      b.m.position.set(f*s[3]*.7+w,.11+(1-f)*i*.225+(f?0:0),f*s[4]*.5);b.m.rotation.set(f*s[5]*3,f*s[2]*2.5,f*(s[3]+.4)*2);
      if(f>0&&f<1&&e<.45){b.m.position.y=.11+(1-f)*i*.225+Math.sin(f*PI)*.0;}}});
  feat('blocks','attic_obs');
})();

/* 4. אולם החנוכה: פעמוני רוח מנחושת תלויים מהתקרה; לחיצה מנדנדת והם מנגנים סולם פנטטוני */
(function(){
  var g=grp(-1.5,3.0,-44.2,0),i;
  var wd=M(0x6a4428,.8),br=M(0xc8a040,.3,.8),st=M(0xcccccc,.9);
  mesh(g,new T.CylinderGeometry(.05,.05,.02,10),br,0,-.01,0);
  mesh(g,new T.CylinderGeometry(.004,.004,.3,4),st,0,-.16,0);
  var sw=new T.Group();sw.position.set(0,-.31,0);g.add(sw);
  mesh(sw,new T.CylinderGeometry(.1,.1,.02,10),wd,0,-.02,0);
  var ln=[.38,.34,.3,.26,.22],tg=[];
  for(i=0;i<5;i++){var a=i/5*PI*2,px=Math.cos(a)*.065,pz=Math.sin(a)*.065,L=ln[i];
    var th=new T.Group();th.position.set(px,-.04,pz);sw.add(th);mesh(th,new T.CylinderGeometry(.012,.012,L,7),br,0,-L/2,0);
    mesh(sw,new T.CylinderGeometry(.002,.002,.04,3),st,px,-.03,pz);}
  mesh(sw,new T.CylinderGeometry(.002,.002,.2,3),st,0,-.12,0);mesh(sw,new T.CylinderGeometry(.045,.045,.006,8),wd,0,-.23,0);
  var k0=0,fr=[523,587,659,784,880];
  C.items.a11_chimes=function(){k0=now()+4200;C.sfx('chat');C.toast('🎐 פעמוני רוח מנחושת מתנדנדים ומנגנים סולם עדין, גם בלי רוח. הנגינה דועכת לאט, כמו זיכרון של חג.');for(var i=0;i<5;i++)tone(fr[(i*2)%5]*(i>2?1:1),1.2,'sine',.03,i*.16);tone(1568,1,'sine',.012,.9);};
  hit('a11_chimes',-1.5,2.55,-44.2,.5);
  ANI.push(function(t){var q=k0>now(),e=q?(k0-now())/4200:0,a=q?Math.min(1,e*3):0;sw.rotation.z=Math.sin(t*(q?5:.9))*(q?.2*a:.015);sw.rotation.x=Math.cos(t*(q?4:.7))*(q?.15*a:.01);sw.rotation.y=Math.sin(t*.4)*.05*(q?1:0);});
  feat('chimes','attic_main');
})();
}catch(e){console.warn('r112_attic',e);}
});
