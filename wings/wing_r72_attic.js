/* wing_r72_attic: ריצה 72 - עליית הגג. 2 משחקים (attic_obs "העכבר, הגבינה והינשוף" חציית נהר, attic_main "פקק העגלות" רש-אור) + 4 עצמים: שועל על ארגז (attic_store), פסנתר צעצוע (attic_main), חלון גשם עם ברק (attic_store), דרקון נייר (attic_roof). */
addWing('r72_attic', function(C){
try{
var T=C.THREE,FY=7.2;
C.feat=C.feat||[];
function reg(k,room){C.feat['attic_r72_'+k]=room;}
var G=new T.Group();G.position.set(0,FY,0);C.scene.add(G);G.visible=false;G.userData.r72=1;
var HITS=[],ANI=[];
function ihit(item,x,y,z,r){var h;C.atY(FY,function(){h=C.mkHit(item,x,y,z,r);});h.material.visible=false;h.visible=false;HITS.push(h);return h;}
var MC={};function M(c,r,m){var k=c+'_'+r+'_'+(m||0);return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:c,roughness:r==null?.85:r,metalness:m||0}));}
var GC={};function geo(k,f){return GC[k]||(GC[k]=f());}
function mesh(g,ge,m,x,y,z,p,s){var o=new T.Mesh(ge,m);o.position.set(x,y,z);if(p)o.rotation.set(p[0]||0,p[1]||0,p[2]||0);if(s)o.scale.set(s[0],s[1],s[2]);g.add(o);return o;}
function bx(g,w,h,d,m,x,y,z,p){return mesh(g,geo('b'+w+'_'+h+'_'+d,function(){return new T.BoxGeometry(w,h,d);}),m,x,y,z,p);}
function sph(g,r,m,x,y,z,s){return mesh(g,geo('s'+r,function(){return new T.SphereGeometry(r,10,8);}),m,x,y,z,null,s);}
function grp(x,y,z,ry,par){var g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry||0;(par||G).add(g);return g;}
var AC=null;
function tone(f,d,type,v,delay){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),n=AC.createGain(),t0=AC.currentTime+(delay||0);o.type=type||'sine';o.frequency.value=f;n.gain.setValueAtTime(v||.08,t0);n.gain.exponentialRampToValueAtTime(.0005,t0+d);o.connect(n);n.connect(AC.destination);o.start(t0);o.stop(t0+d+.02);}catch(e){}}
var CAM=null,spy=new T.Mesh(new T.PlaneGeometry(.01,.01),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));spy.frustumCulled=false;spy.onBeforeRender=function(r,s,cam){CAM=cam;};C.scene.add(spy);spy.position.set(0,-50,0);
/* גבולות החדרים (x0,x1,z0,z1) - אנימציה רק כשהמצלמה בתוך החדר או סמוכה */
var RB={store:[-11.7,-3.3,-45.7,-36.3],main:[-2.7,2.7,-45.7,-40.3],genizah:[3.3,11.7,-41.7,-36.3],roof:[6,11.7,-51.7,-46.3]};
var cx=0,cz=0,cy=0;
function inRoom(k){var b=RB[k];return cx>b[0]-.6&&cx<b[1]+.6&&cz>b[2]-.6&&cz<b[3]+.6&&(k!=='roof'?cy<10.5:cy>10.5);}
C.winAnim.push(function(t){
  if(!CAM)return;cx=CAM.position.x;cz=CAM.position.z;cy=CAM.position.y;
  var up=cy>4.5&&cy<15&&cz<-34.05;
  if(G.visible!==up){G.visible=up;HITS.forEach(function(h){h.visible=up;});}
  if(up)for(var i=0;i<ANI.length;i++)ANI[i](t);
});
function now(){return performance.now();}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function head(box,title,sub){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;text-align:center;margin:4px 0',title,box);el('div','font-size:14px;opacity:.85;text-align:center;margin-bottom:8px;line-height:1.4',sub,box);return el('div','text-align:center;font-size:15px;min-height:22px;margin:6px 0',null,box);}
var BT='border-radius:12px;border:2px solid rgba(255,255,255,.25);color:#fff;cursor:pointer;touch-action:manipulation;padding:0;';
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var f=function(box,done){if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}
    var g=last={dead:false,won:false,tm:[]};
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r72force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  f.roomId=id;f.isR72=true;f.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=f;(C.r72games=C.r72games||{})[id]=f;C.feats=C.feats||[];C.feats.push('r72:attic:'+key);reg(key,id);
}
function feat(k,room){C.feats=C.feats||[];C.feats.push('r72:attic:'+k);reg(k,room);}
function sayN(k,a){sayN.c=sayN.c||{};sayN.c[k]=(sayN.c[k]||0)+1;C.toast(a[(sayN.c[k]-1)%a.length]);}

/* 1. המצפה: "על הקורה" - סבתא מעבירה פריט אחד בכל פעם. אסור להשאיר יחד בלעדיה: ינשוף+עכבר, עכבר+גבינה (חתול הוא פריט נטול סיכון) */
variant('attic_obs','crossing',function(box,g){
  head(box,'🦉 על הקורה','סבתא עוברת על קורה צרה וסוחבת לכל היותר פריט אחד. בחרו פריט בצד שבו היא עומדת ואז לחצו על ״חצי״. אי אפשר להשאיר בלעדיה ינשוף עם עכבר או עכבר עם גבינה (החתול רגוע ולא אוכל אף אחד). העבירו את כולם לצד השני.');
  var stat=el('div','text-align:center;font-size:14px;color:#bfe3ff;min-height:20px',null,box);
  var NM=['🦉 ינשוף','🐈 חתול','🐭 עכבר','🧀 גבינה'],BAD=[[0,2],[2,3]];
  var side=[0,0,0,0],gr=0,sel=-1,mv=0,order=[0,1,2,3];
  for(var i=3;i>0;i--){var j=Math.floor(Math.random()*(i+1)),tt=order[i];order[i]=order[j];order[j]=tt;}
  function safe(s,gside){for(var k=0;k<BAD.length;k++){var a=BAD[k][0],b=BAD[k][1];if(s[a]===s[b]&&s[a]!==gside)return false;}return true;}
  function solveFrom(s0,g0){var q=[[s0.slice(),g0,[]]],seen={},h=0;seen[s0.join('')+g0]=1;
    while(h<q.length){var c=q[h++],s=c[0],gs=c[1];if(s.every(function(v){return v===1;}))return c[2];
      for(var it=-1;it<4;it++){if(it>=0&&s[it]!==gs)continue;var n=s.slice();if(it>=0)n[it]=1-gs;var ng=1-gs;if(!safe(n,ng))continue;var k=n.join('')+ng;if(seen[k])continue;seen[k]=1;q.push([n,ng,c[2].concat([it])]);}}return null;}
  var wrap=el('div','display:flex;gap:8px;justify-content:center;margin:8px 0',null,box),colL=el('div','flex:1;background:#1c2a1c;border-radius:10px;padding:6px;min-height:150px',null,wrap),colR=el('div','flex:1;background:#1c2236;border-radius:10px;padding:6px;min-height:150px',null,wrap);
  var go=el('button',BT+'display:block;margin:6px auto;min-height:46px;padding:0 24px;background:#7a4a1a;font-size:16px;font-weight:bold','חצי',box);
  var rs=el('button',BT+'display:block;margin:6px auto;min-height:40px;padding:0 20px;background:rgba(255,255,255,.1);font-size:14px','איפוס',box);
  function paint(){colL.textContent='';colR.textContent='';el('div','text-align:center;font-size:12px;opacity:.7','צד הדלת'+(gr===0?' 👵':''),colL);el('div','text-align:center;font-size:12px;opacity:.7','צד המצפה'+(gr===1?' 👵':''),colR);
    order.forEach(function(k){var par=side[k]?colR:colL;var b=el('button',BT+'display:block;width:100%;height:42px;margin:4px 0;font-size:15px;background:'+(k===sel?'#c89a2a':'#2a2a3a')+';opacity:'+(side[k]===gr?1:.55),NM[k],par);b.onclick=function(){if(g.dead||g.won)return;if(side[k]!==gr){C.toast('סבתא בצד השני');return;}sel=sel===k?-1:k;tone(420,.05,'triangle',.04);paint();};});
    stat.textContent='חציות: '+mv;}
  function cross(it){var n=side.slice();if(it>=0)n[it]=1-gr;var ng=1-gr;mv++;side=n;gr=ng;sel=-1;
    if(!safe(side,gr)){tone(140,.3,'sawtooth',.05);stat.textContent='נורא! משהו נאכל. מתחילים מחדש.';side=[0,0,0,0];gr=0;mv=0;paint();stat.textContent='נאכל! מתחילים מחדש.';return;}
    tone(500,.08,'sine',.05);paint();
    if(side.every(function(v){return v===1;})){C.sfx('ok');g.tm.push(setTimeout(function(){g.win('כולם עברו בשלום. תא המצפה נפתח.');},400));}}
  go.onclick=function(){if(g.dead||g.won)return;cross(sel);};
  rs.onclick=function(){if(g.dead||g.won)return;side=[0,0,0,0];gr=0;sel=-1;mv=0;paint();};
  g.solve=function(){var s=solveFrom(side,gr);if(!s)return;s.forEach(function(it){if(!g.won)cross(it);});};
  paint();
});

/* 2. אולם החנוכה הישן: "פקק העגלות" - מזיזים עגלות לאורכן עד שהעגלה הזהובה יוצאת מימין */
variant('attic_main','cartjam',function(box,g){
  head(box,'🛒 פקק העגלות','הקישו על עגלה ואז על משבצת פנויה באותה שורה או עמודה כדי להזיז אותה (אפשר כמה משבצות, בלי לעבור על עגלה אחרת). הוציאו את העגלה הזהובה מהפתח בצד ימין.');
  var stat=el('div','text-align:center;font-size:14px;color:#bfe3ff;min-height:20px',null,box);
  var N=6,CS=48,cars=[],start=[],sol=[],sel=-1,mv=0;
  /* עגלה: [שורה,עמודה,אורך,אופקי?] */
  function occ(cs,skip){var o=[],i,k,c;for(i=0;i<N*N;i++)o.push(-1);for(i=0;i<cs.length;i++){if(i===skip)continue;c=cs[i];for(k=0;k<c[2];k++)o[(c[3]?c[0]:c[0]+k)*N+(c[3]?c[1]+k:c[1])]=i;}return o;}
  function moves(cs){var out=[],i,c,o,p,pos;for(i=0;i<cs.length;i++){c=cs[i];o=occ(cs,i);
      if(c[3]){for(p=c[1]-1;p>=0&&o[c[0]*N+p]<0;p--)out.push([i,p]);for(p=c[1]+1;p+c[2]<=N&&o[c[0]*N+p+c[2]-1]<0;p++)out.push([i,p]);}
      else{for(p=c[0]-1;p>=0&&o[p*N+c[1]]<0;p--)out.push([i,p]);for(p=c[0]+1;p+c[2]<=N&&o[(p+c[2]-1)*N+c[1]]<0;p++)out.push([i,p]);}}return out;}
  function apply(cs,m){var n=cs.map(function(x){return x.slice();});if(n[m[0]][3])n[m[0]][1]=m[1];else n[m[0]][0]=m[1];return n;}
  function key(cs){return cs.map(function(c){return c[3]?c[1]:c[0];}).join(',');}
  function bfs(cs0){var q=[[cs0,[]]],seen={},h=0;seen[key(cs0)]=1;while(h<q.length&&h<9000){var c=q[h++];if(c[0][0][1]===4)return c[1];var ms=moves(c[0]);for(var i=0;i<ms.length;i++){var n=apply(c[0],ms[i]),k=key(n);if(seen[k])continue;seen[k]=1;q.push([n,c[1].concat([ms[i]])]);}}return null;}
  function gen(){var best=null,bl=0;for(var tr=0;tr<30;tr++){var cs=[[2,Math.floor(Math.random()*2),2,true]],o=occ(cs,-1),want=7+Math.floor(Math.random()*3),at=0;
      while(cs.length<want&&at++<80){var h=Math.random()<.5,L=Math.random()<.3?3:2,r=Math.floor(Math.random()*(h?N:N-L+1)),c=Math.floor(Math.random()*(h?N-L+1:N)),ok=true,k;if(h&&r===2)continue;
        for(k=0;k<L;k++){if(o[(h?r:r+k)*N+(h?c+k:c)]>=0)ok=false;}if(!ok)continue;cs.push([r,c,L,h]);o=occ(cs,-1);}
      var s=bfs(cs);if(s&&s.length>bl){bl=s.length;best=[cs,s];if(bl>=7)break;}}
    if(!best){var f=[[2,0,2,true],[0,2,2,false],[3,2,3,false],[1,3,2,true],[4,4,2,true],[3,5,3,false]];best=[f,bfs(f)||[]];}
    start=best[0];sol=best[1];}
  gen();cars=start.map(function(x){return x.slice();});
  var COL=['#d9a21b','#3a7ab0','#8a3a6a','#4a8a4a','#a05a2a','#5a5a9a','#2a8a8a','#9a4a4a','#6a6a2a','#7a3a3a','#3a5a3a'];
  var bd=el('div','position:relative;margin:8px auto;width:'+(N*CS)+'px;height:'+(N*CS)+'px;background:#241a10;border-radius:8px;border:3px solid #6a4a22;direction:ltr;touch-action:manipulation',null,box);
  el('div','position:absolute;right:1px;top:'+(2*CS+12)+'px;font-size:14px;pointer-events:none;opacity:.85;z-index:2','➡️',bd);
  var cells=[],cd=[];
  for(var i=0;i<N*N;i++){(function(i){var b=el('div','position:absolute;left:'+((i%N)*CS)+'px;top:'+(Math.floor(i/N)*CS)+'px;width:'+CS+'px;height:'+CS+'px;box-sizing:border-box;border:1px solid rgba(255,255,255,.07)',null,bd);b.onclick=function(){tapCell(Math.floor(i/N),i%N);};cells[i]=b;})(i);}
  cars.forEach(function(c,i){var d=el('div','position:absolute;box-sizing:border-box;border-radius:9px;border:2px solid rgba(255,255,255,.35);display:flex;align-items:center;justify-content:center;font-size:20px;transition:left .15s,top .15s;background:'+(i===0?COL[0]:COL[1+(i%10)]),i===0?'🕎':'🛒',bd);d.onclick=function(){if(g.dead||g.won)return;sel=sel===i?-1:i;tone(380,.05,'triangle',.04);paint();};cd[i]=d;});
  var rs=el('button',BT+'display:block;margin:6px auto;min-height:44px;padding:0 20px;background:rgba(255,255,255,.1);font-size:15px','איפוס',box);
  rs.onclick=function(){if(g.dead||g.won)return;cars=start.map(function(x){return x.slice();});sel=-1;mv=0;paint();};
  function paint(){cars.forEach(function(c,i){var d=cd[i];d.style.left=(c[1]*CS+2)+'px';d.style.top=(c[0]*CS+2)+'px';d.style.width=((c[3]?c[2]:1)*CS-4)+'px';d.style.height=((c[3]?1:c[2])*CS-4)+'px';d.style.outline=i===sel?'3px solid #fff':'none';d.style.zIndex=i===sel?3:2;});stat.textContent='הזזות: '+mv;}
  function doMove(m){cars=apply(cars,m);mv++;tone(300+m[0]*30,.06,'triangle',.04);paint();if(cars[0][1]===4){C.sfx('ok');g.tm.push(setTimeout(function(){g.win('העגלה הזהובה יצאה. האולם הישן פנוי.');},350));}}
  function tapCell(r,c){if(g.dead||g.won||sel<0)return;var cc=cars[sel],ms=moves(cars),p;
    if(cc[3]){if(r!==cc[0])return;p=c<cc[1]?c:c-cc[2]+1;}else{if(c!==cc[1])return;p=r<cc[0]?r:r-cc[2]+1;}
    for(var i=0;i<ms.length;i++)if(ms[i][0]===sel&&ms[i][1]===p){doMove(ms[i]);return;}tone(160,.1,'sawtooth',.04);}
  g.solve=function(){cars=start.map(function(x){return x.slice();});sol.forEach(function(m){if(!g.won)doMove(m);});};
  paint();
});

/* 3. המחסן: שועל ישן על ארגז. הזנב מתנועע, האוזן מזנקת. לחיצה: הראש מסתובב ושומעים יבבה */
(function(){
  var g=grp(-4.6,0,-40.9,-1.2),fr=M(0xb5622a,.9),wh=M(0xeee4d0,.9),bk=M(0x1a1410,.8),wd=M(0x6a4524,.8),cr=M(0x4a3018,.8);
  bx(g,.7,.4,.5,wd,0,.2,0);bx(g,.74,.04,.54,cr,0,.42,0);bx(g,.04,.4,.52,cr,-.3,.2,0);bx(g,.04,.4,.52,cr,.3,.2,0);
  var f=new T.Group();f.position.set(0,.44,0);g.add(f);
  sph(f,.15,fr,0,.17,0,[1.5,1,1]);sph(f,.1,fr,.17,.15,0,[1,1.2,1]);
  bx(f,.06,.17,.07,fr,-.14,.08,.09);bx(f,.06,.17,.07,fr,.14,.08,.09);bx(f,.06,.17,.07,fr,-.14,.08,-.09);bx(f,.06,.17,.07,fr,.14,.08,-.09);
  sph(f,.05,wh,.2,.1,.06,[1,.9,.6]);sph(f,.05,wh,.2,.1,-.06,[1,.9,.6]);
  var hd=new T.Group();hd.position.set(.26,.3,0);f.add(hd);
  sph(hd,.09,fr,0,0,0);sph(hd,.05,wh,.02,-.03,0,[1.6,.8,1]);
  mesh(hd,geo('cn',function(){return new T.ConeGeometry(.04,.12,6);}),fr,.12,-.02,0,[0,0,-Math.PI/2]);sph(hd,.015,bk,.19,-.02,0);
  var e1=mesh(hd,geo('cn2',function(){return new T.ConeGeometry(.035,.12,4);}),fr,-.01,.1,.05),e2=mesh(hd,geo('cn2',function(){return new T.ConeGeometry(.035,.12,4);}),fr,-.01,.1,-.05);
  sph(hd,.012,bk,.07,.03,.065);sph(hd,.012,bk,.07,.03,-.065);
  var tl=new T.Group();tl.position.set(-.2,.14,0);f.add(tl);
  var tm=mesh(tl,geo('s.09',function(){return new T.SphereGeometry(.09,10,8);}),fr,-.13,.0,0,null,[2,.8,.8]);sph(tl,.05,wh,-.3,.0,0,[1.3,.9,.9]);
  var k0=0;
  C.items.a72_fox=function(){k0=now()+1600;C.sfx('chat');sayN('fox',['🦊 שועל ישן על ארגז. מלמלן, אבל מביט בכם בעיניים חכמות.','🦊 הוא סובב אליכם את הראש. נראה שהוא חושב שאתם גנבתם לו את הגבינה.','🦊 יבבה קטנה. הזנב מבקש בקשה.']);tone(700,.12,'triangle',.03);tone(950,.2,'triangle',.03,.12);};
  ihit('a72_fox',-4.6,.8,-40.9,.55);
  ANI.push(function(t){if(!inRoom('store'))return;tl.rotation.y=Math.sin(t*1.6)*.35;tl.rotation.z=.2+Math.sin(t*.8)*.05;var r=k0-now(),w=r>0?Math.sin((1600-r)/1600*Math.PI):0;hd.rotation.y=w*.9;hd.rotation.z=-w*.15;var fl=Math.max(0,Math.sin(t*.9+1)-.93)*14;e1.rotation.z=fl*.5;f.position.y=.44+Math.sin(t*1.2)*.003;});
  feat('fox','attic_store');
})();

/* 4. אולם החנוכה הישן: פסנתר צעצוע עם קלידים שיורדים ומנגן את "מעוז צור" */
(function(){
  var g=grp(-1.4,0,-43.45,Math.PI/2),wd=M(0x5a3a22,.6),wh=M(0xf0ead8,.4),bk=M(0x14141a,.4),i;
  [-.33,.33].forEach(function(x){bx(g,.05,.55,.3,wd,x,.275,0);});
  bx(g,.8,.05,.34,wd,0,.575,0);bx(g,.8,.5,.12,wd,0,.85,-.12);bx(g,.84,.04,.36,M(0x3a2414,.6),0,1.12,-.1);
  bx(g,.7,.22,.14,wd,0,.86,-.02);
  var ks=[],N=8;
  for(i=0;i<N;i++){var k=new T.Group();k.position.set(-.3+i*.0857,.62,.1);g.add(k);bx(k,.08,.025,.2,wh,0,0,0);ks.push(k);}
  [0,1,3,4,5].forEach(function(j){bx(g,.045,.03,.12,bk,-.3+j*.0857+.043,.655,.06);});
  var pad=C.canvasTex(128,48,function(c,w,h){c.fillStyle='#3a2414';c.fillRect(0,0,w,h);c.fillStyle='#e8c46a';c.font='bold 22px sans-serif';c.textAlign='center';c.direction='rtl';c.fillText('פסנתרון',w/2,32);});
  mesh(g,geo('pl',function(){return new T.PlaneGeometry(.4,.15);}),new T.MeshBasicMaterial({map:pad}),0,.98,-.059);
  var mel=[[0,0],[2,.35],[4,.7],[7,1.05],[5,1.4],[4,1.75],[2,2.1],[0,2.45]],FQ=[262,294,330,349,392,440,494,523],TOT=3000,k0=0;
  C.items.a72_toypiano=function(){k0=now()+TOT;C.sfx('chat');C.toast('🎹 פסנתר צעצוע. המנגינה כמעט מוכרת: "מעוז צור".');mel.forEach(function(m){tone(FQ[m[0]],.5,'triangle',.05,m[1]*.8);});};
  ihit('a72_toypiano',-1.2,.75,-43.45,.5);
  ANI.push(function(t){if(!inRoom('main'))return;var r=k0-now(),e=r>0?(TOT-r)/1000/.8:-9;for(var j=0;j<N;j++)ks[j].position.y=.62;
    if(r>0)for(var q=0;q<mel.length;q++){var d=e-mel[q][1];if(d>=0&&d<.35)ks[mel[q][0]].position.y=.62-.014*Math.sin(d/.35*Math.PI);}});
  feat('toypiano','attic_main');
})();

/* 5. הגניזה: חלון עם גשם, טיפות מחליקות על הזכוכית, לחיצה: ברק ורעם */
(function(){
  var g=grp(-11.5,0,-38.9,Math.PI/2),i;
  var wt=C.canvasTex(128,160,function(c,w,h){var gr=c.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#1a2440');gr.addColorStop(1,'#3a4668');c.fillStyle=gr;c.fillRect(0,0,w,h);c.fillStyle='rgba(255,255,255,.5)';for(var q=0;q<10;q++)c.fillRect((q*53)%126,(q*37)%150,2,2);});
  var gl=new T.MeshBasicMaterial({map:wt}),wm=mesh(g,geo('pw',function(){return new T.PlaneGeometry(.6,.55);}),gl,0,1.45,0);
  var fm=M(0x4a3018,.8);bx(g,.68,.06,.08,fm,0,1.76,.02);bx(g,.68,.06,.1,fm,0,1.15,.04);bx(g,.06,.55,.08,fm,-.31,1.45,.02);bx(g,.06,.55,.08,fm,.31,1.45,.02);bx(g,.03,.55,.04,fm,0,1.45,.02);bx(g,.6,.03,.04,fm,0,1.45,.02);
  var dm=new T.MeshBasicMaterial({color:0xbcd0ff,transparent:true,opacity:.7,depthWrite:false}),dr=[];
  for(i=0;i<9;i++){var d=mesh(g,geo('dp',function(){return new T.SphereGeometry(.014,5,4);}),dm,0,0,.01,null,[1,1.8,1]);d.userData.x=-.26+(i*.061)%.5;d.userData.s=i*1.7;d.userData.v=.07+(i%4)*.025;dr.push(d);}
  var fl=mesh(g,geo('pw2',function(){return new T.PlaneGeometry(.6,.55);}),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0,depthWrite:false}),0,1.45,.008);
  bx(g,.72,.04,.16,fm,0,1.12,.09);
  var k0=0;
  C.items.a72_rainwin=function(){k0=now()+1500;C.sfx('chat');C.toast('⛈️ ברק! ואחריו רעם רחוק. הגשם ממשיך כאילו כלום.');tone(90,.9,'sawtooth',.05,.35);tone(60,1.2,'triangle',.06,.4);};
  ihit('a72_rainwin',-11.2,1.45,-38.9,.55);
  ANI.push(function(t){if(!inRoom('store'))return;for(var j=0;j<9;j++){var d=dr[j],k=(t*d.userData.v+d.userData.s*.37)%1;d.position.set(d.userData.x+Math.sin(t*.9+d.userData.s)*.012,1.7-k*.5,.01);}
    var r=k0-now(),f=0;if(r>0){var e=1500-r;f=(e<120||(e>200&&e<260))?.75:0;}fl.material.opacity=f;});
  feat('rainwin','attic_store');
})();

/* 6. גג הטירה: דרקון נייר על מוט, הגוף מתפתל ברוח; לחיצה: הוא מזנק וחוזר */
(function(){
  var g=grp(6.7,3,-49.8,Math.PI),cols=[0xc0302a,0xe8a020,0xc0302a,0xe8a020,0xc0302a,0xe8a020,0xc0302a,0xe8a020,0xc0302a],seg=[],i;
  bx(g,.04,2.2,.04,M(0x4a3018,.8),0,1.1,0);bx(g,.4,.06,.4,M(0x4a3018,.8),0,.03,0);
  var dg=new T.Group();dg.position.set(0,1.95,0);g.add(dg);
  var hd=new T.Group();dg.add(hd);sph(hd,.1,M(0xc0302a,.7),0,0,0,[1.2,1,1]);sph(hd,.03,M(0xffffff,.5),.09,.04,.06);sph(hd,.03,M(0xffffff,.5),.09,.04,-.06);
  mesh(hd,geo('cn3',function(){return new T.ConeGeometry(.025,.1,4);}),M(0xe8e0cc,.6),-.02,.12,.05);mesh(hd,geo('cn3',function(){return new T.ConeGeometry(.025,.1,4);}),M(0xe8e0cc,.6),-.02,.12,-.05);
  for(i=0;i<9;i++){var s=new T.Group();dg.add(s);sph(s,.085-i*.005,M(cols[i],.7),0,0,0);seg.push(s);}
  var k0=0;
  C.items.a72_dragon=function(){k0=now()+2200;C.sfx('chat');sayN('dr',['🐉 דרקון נייר על מוט. ברוח הוא נראה כמעט חי.','🐉 הוא קפץ באוויר ושב. הדרקון מעדיף שלא תעשו מזה עניין.']);tone(300,.5,'sawtooth',.02);tone(480,.4,'sawtooth',.02,.25);};
  ihit('a72_dragon',6.7,3.1,-49.8,.8);
  ANI.push(function(t){if(!inRoom('roof'))return;var r=k0-now(),b=r>0?Math.sin((2200-r)/2200*Math.PI):0;
    for(var j=0;j<9;j++){var u=(j+1)*.17;seg[j].position.set(Math.sin(t*2-j*.7)*(.1+j*.03)*(1+b*1.5)-.0,Math.sin(t*1.7-j*.6)*.12-j*.03+b*.15*j*.2,-u*.0-(j+1)*.17);}
    hd.position.y=Math.sin(t*1.7)*.04+b*.2;dg.rotation.y=Math.sin(t*.5)*.5+b*.6;});
  feat('dragon','attic_roof');
})();

}catch(e){console.warn('r72_attic',e);}
});
