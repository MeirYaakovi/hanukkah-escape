/* wing_r91_x2: ריצה 91 (תוספת). משחק אחד בעליית הגג (attic_secret "גשרי הקורות": גשרים, 50/50 מול הקיים, CASTLE.r91force כופה, CASTLE.r91games[id]) + עצם אחד בגן (g_rose דוכיפת מנקרת עם כתר נוצות). */
addWing('r91_x2', function(C){
try{
var T=C.THREE,PI=Math.PI,inG=false,gt=0,hits=[];
C.feat=C.feat||{};C.feats=C.feats||[];
function FT(k,room){C.feat['extra_r91_x2_'+k]=room;C.feats.push('r91x2:'+k);}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function head(box,title,sub){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;text-align:center;margin:4px 0',title,box);el('div','font-size:14px;opacity:.85;text-align:center;margin-bottom:8px;line-height:1.4',sub,box);return el('div','text-align:center;font-size:15px;min-height:22px;margin:6px 0',null,box);}
var BT='border-radius:12px;border:2px solid rgba(255,255,255,.3);color:#fff;cursor:pointer;touch-action:manipulation;padding:0;';
var AC=null;
function tone(f,d,type,v,delay){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),n=AC.createGain(),t0=AC.currentTime+(delay||0);o.type=type||'sine';o.frequency.value=f;n.gain.setValueAtTime(v||.05,t0);n.gain.exponentialRampToValueAtTime(.0005,t0+d);o.connect(n);n.connect(AC.destination);o.start(t0);o.stop(t0+d+.02);}catch(e){}}
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}last=g;
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r91force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  nf.roomId=id;nf.isR24=true;nf.isR91=true;(C.r91games=C.r91games||{})[id]=nf;
  nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=nf;FT('game_'+key,id);
}

/* משחק. attic_secret: "גשרי הקורות" - הַשִּׁי: ארובות עם מספרים, מחברים אותן בקורות (אחת או שתיים) בקו ישר בלבד, בלי חציות, עד שהכול מחובר */
variant('attic_secret','beam-bridges',function(box,g){
  var N=6,CS=48,isl,br,sel=-1,uf,i;
  function rnd(n){return Math.floor(Math.random()*n);}
  function key(a,b){return a<b?a+'-'+b:b+'-'+a;}
  function gen(){
    for(var tries=0;tries<300;tries++){
      var occ={},list=[],bridges={},r0=rnd(N),c0=rnd(N);
      list.push({r:r0,c:c0});occ[r0*N+c0]=1;var want=8+rnd(3),fails=0;
      while(list.length<want&&fails<80){
        var a=rnd(list.length),A=list[a],d=rnd(4),dr=[0,0,-1,1][d],dc=[-1,1,0,0][d],len=1+rnd(3),ok=true,cells=[];
        for(var s=1;s<=len+0;s++){var rr=A.r+dr*s,cc=A.c+dc*s;if(rr<0||rr>=N||cc<0||cc>=N||occ[rr*N+cc]){ok=false;break;}cells.push(rr*N+cc);}
        if(!ok||len<1){fails++;continue;}
        /* האי החדש בקצה, שאר התאים הם גשר; האי לא נוגע באי אחר באותה שורה/עמודה מעבר לקצה (מותר) */
        for(var q=0;q<cells.length;q++)occ[cells[q]]=1;
        var nr=A.r+dr*len,nc=A.c+dc*len;list.push({r:nr,c:nc});
        bridges[a+'-'+(list.length-1)]=1+rnd(2);}
      if(list.length<8)continue;
      /* שורת-מקור: האי A הוא מקור הגשר; מפות נשמרו לפי אינדקסים */
      isl=list.map(function(p,idx){return {r:p.r,c:p.c,n:0,i:idx};});
      br={};Object.keys(bridges).forEach(function(k){var p=k.split('-');var a=+p[0],b=+p[1];br[key(a,b)]=bridges[k];isl[a].n+=bridges[k];isl[b].n+=bridges[k];});
      return;}
  }
  gen();
  var sol=Object.assign({},br),cnt={};
  head(box,'🏠 גשרי הקורות','בעליית הגג יש ארובות. המספר על כל ארובה אומר כמה קורות יוצאות ממנה. מחברים ארובות שעומדות זו מול זו בקו ישר, בלי ארובה באמצע, בקורה אחת או בשתיים. קורות לא חוצות זו את זו, וכל הארובות צריכות להיות מחוברות לרשת אחת. לחצו על ארובה ואז על שכנה כדי להוסיף קורה, ועוד לחיצה לקורה כפולה, ועוד אחת להסיר.');
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:22px;direction:rtl',null,box);
  var W=N*CS,wrap=el('div','position:relative;width:'+W+'px;height:'+W+'px;margin:8px auto;direction:ltr;background:rgba(20,14,34,.6);border-radius:10px;border:1px solid rgba(255,255,255,.2)',null,box);
  var lay=el('div','position:absolute;left:0;top:0;width:'+W+'px;height:'+W+'px;pointer-events:none',null,wrap);
  var btn=[];
  br={};
  function cx(p){return p.c*CS+CS/2;}function cy(p){return p.r*CS+CS/2;}
  function nbr(a){var res=[],A=isl[a];[[0,-1],[0,1],[-1,0],[1,0]].forEach(function(d){var best=-1,bd=99;isl.forEach(function(B,j){if(j===a)return;var dr=B.r-A.r,dc=B.c-A.c;if(d[0]===0?(dr===0&&dc*d[1]>0):(dc===0&&dr*d[0]>0)){var dd=Math.abs(dr)+Math.abs(dc);if(dd<bd){bd=dd;best=j;}}});if(best>=0)res.push(best);});return res;}
  var NB=isl.map(function(_,a){return nbr(a);});
  isl.forEach(function(p,a){var b=el('button',BT+'position:absolute;width:44px;height:44px;border-radius:22px;font-size:20px;font-weight:bold;left:'+(cx(p)-22)+'px;top:'+(cy(p)-22)+'px;background:#3a2a5a;z-index:2',null,wrap);b.onclick=function(){tap(a);};btn.push(b);});
  function cross(a,b){var A=isl[a],B=isl[b],hor=A.r===B.r,keys=Object.keys(br);
    for(var k=0;k<keys.length;k++){if(!br[keys[k]])continue;var p=keys[k].split('-'),C1=isl[+p[0]],C2=isl[+p[1]],h2=C1.r===C2.r;if(h2===hor)continue;
      if(hor){var rr=A.r,c1=Math.min(A.c,B.c),c2=Math.max(A.c,B.c),r1=Math.min(C1.r,C2.r),r2=Math.max(C1.r,C2.r);if(C1.c>c1&&C1.c<c2&&rr>r1&&rr<r2)return true;}
      else{var cc=A.c,r1b=Math.min(A.r,B.r),r2b=Math.max(A.r,B.r),c1b=Math.min(C1.c,C2.c),c2b=Math.max(C1.c,C2.c);if(C1.r>r1b&&C1.r<r2b&&cc>c1b&&cc<c2b)return true;}}
    return false;}
  function tap(a){if(g.won)return;C.sfx('chat');
    if(sel<0||sel===a){sel=sel===a?-1:a;paint();return;}
    if(NB[sel].indexOf(a)<0){sel=a;paint();return;}
    var k=key(sel,a),v=br[k]||0;
    if(v>=2){br[k]=0;}else{br[k]=v+1;if(cross(sel,a)){br[k]=v;st.textContent='הקורה הייתה חוצה קורה אחרת, אי אפשר.';C.sfx('bad');sel=-1;paint(false);return;}}
    sel=-1;paint();chk();}
  function deg(a){var s=0;Object.keys(br).forEach(function(k){var p=k.split('-');if(+p[0]===a||+p[1]===a)s+=br[k];});return s;}
  function connected(){var seen={0:1},q=[0];while(q.length){var x=q.pop();Object.keys(br).forEach(function(k){if(!br[k])return;var p=k.split('-'),u=+p[0],v=+p[1];var y=u===x?v:v===x?u:-1;if(y>=0&&!seen[y]){seen[y]=1;q.push(y);}});}return Object.keys(seen).length===isl.length;}
  function ok(){for(var a=0;a<isl.length;a++)if(deg(a)!==isl[a].n)return false;return connected();}
  function paint(clr){lay.textContent='';
    Object.keys(br).forEach(function(k){var v=br[k];if(!v)return;var p=k.split('-'),A=isl[+p[0]],B=isl[+p[1]],hor=A.r===B.r;
      for(var j=0;j<v;j++){var off=v===2?(j?4:-4):0;var x1=Math.min(cx(A),cx(B)),y1=Math.min(cy(A),cy(B)),w=hor?Math.abs(cx(A)-cx(B)):3,h=hor?3:Math.abs(cy(A)-cy(B));
        el('div','position:absolute;background:#d9a65a;border-radius:2px;left:'+(hor?x1:x1-1.5+off)+'px;top:'+(hor?y1-1.5+off:y1)+'px;width:'+w+'px;height:'+h+'px',null,lay);}});
    isl.forEach(function(p,a){var d=deg(a),b=btn[a],n=p.n;b.textContent=n;
      b.style.background=d===n?'#2e7a4a':d>n?'#8a2e2e':'#3a2a5a';b.style.borderColor=sel===a?'#ffe9b0':NB[sel]&&sel>=0&&NB[sel].indexOf(a)>=0?'#9cf':'rgba(255,255,255,.3)';b.style.borderWidth=sel===a?'4px':'2px';});
    if(clr!==false)st.textContent=sel>=0?'בחרו ארובה שכנה לחיבור.':'';}
  function chk(){if(ok())g.tm.push(setTimeout(function(){g.win('כל הארובות מחוברות ברשת אחת של קורות, בלי חציות. עליית הגג יציבה כמו שלא הייתה מעולם.');},450));}
  var rb=el('button',BT+'display:block;margin:6px auto;min-width:130px;height:48px;background:#7a3a2e;font-size:16px','נקו הכול',box);
  rb.onclick=function(){if(g.won)return;br={};sel=-1;paint();};
  paint();
  g.solve=function(){br=Object.assign({},sol);paint();if(ok())g.win('הרשת שלמה.');};
});

/* עצם. g_rose: דוכיפת על הדשא מנקרת באדמה; לחיצה פותחת כתר נוצות ונוסקת קפיצה קטנה */
var grp=new T.Group();grp.visible=false;grp.userData.r91x2=1;C.scene.add(grp);
var MC={};function M(c,r,m){var k=c+'_'+r+'_'+(m||0);return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:c,roughness:r==null?.85:r,metalness:m||0}));}
function mesh(par,geo,mat,x,y,z){var m=new T.Mesh(geo,mat);m.position.set(x,y,z);par.add(m);return m;}
var X=19.7,Z=-2.0,k0=-9;
var root=new T.Group();root.position.set(X,0,Z);root.rotation.y=-2.0;root.scale.setScalar(1.5);grp.add(root);
var bd=new T.Group();root.add(bd);
var cin=M(0xd49a5a,.9),dk=M(0x1e1a18,.8),wh=M(0xf0ece0,.8),pk=M(0xc79a8a,.9);
var body=mesh(bd,new T.SphereGeometry(1,10,8),cin,0,.21,0);body.scale.set(.17,.1,.09);body.rotation.z=.18;
mesh(bd,new T.SphereGeometry(1,8,6),pk,.04,.17,0).scale.set(.1,.07,.08);
var i;
for(i=0;i<4;i++){[-1,1].forEach(function(s){var w=mesh(bd,new T.BoxGeometry(.035,.02,.012*0+.06),i%2?wh:dk,-.1+i*.045,.24-i*.003,s*.07);w.rotation.z=.18;w.scale.x=1;});}
for(i=0;i<3;i++)mesh(bd,new T.BoxGeometry(.05,.012,.07),i%2?wh:dk,-.2-i*.035,.2-i*.01,0).rotation.z=.25;
[-1,1].forEach(function(s){var l=mesh(bd,new T.CylinderGeometry(.006,.006,.12,4),M(0x5a5a5a,.9),.03,.06,s*.03);});
var nk=new T.Group();nk.position.set(.14,.26,0);bd.add(nk);
mesh(nk,new T.SphereGeometry(1,8,6),cin,.02,.02,0).scale.set(.06,.07,.05);
var hd=new T.Group();hd.position.set(.07,.07,0);nk.add(hd);
mesh(hd,new T.SphereGeometry(1,10,8),cin,0,0,0).scale.set(.078,.07,.065);
[-1,1].forEach(function(s){mesh(hd,new T.SphereGeometry(.012,6,4),dk,.035,.012,s*.04);});
var bk=mesh(hd,new T.ConeGeometry(.018,.17,6),M(0x2a2420,.6),.14,-.02,0);bk.rotation.z=-PI/2-.18;
var crest=new T.Group();crest.position.set(-.01,.04,0);hd.add(crest);
var cf=[];
for(i=0;i<7;i++){var f=new T.Group();f.rotation.y=0;crest.add(f);var a=(i-3)/3;
  var base=mesh(f,new T.ConeGeometry(.014,.14,5),cin,0,.07,0);mesh(f,new T.ConeGeometry(.0145,.04,5),dk,0,.145,0);f.userData.a=a;cf.push(f);}
var hit=C.mkHit('x91_hoopoe',X,.4,Z,.6);hit.visible=false;hits.push(hit);
C.items.x91_hoopoe=function(){k0=gt+2.6;C.sfx('chat');C.toast('🐦 דוכיפת! היא פורשת את כתר הנוצות כמו מניפה, קופצת קפיצה קטנה וקוראת: "אוּפּוּפּוּ". מאז שנה שעברה היא נושאת תואר לא רשמי: ציפור המדינה של הגן הזה.');tone(480,.12,'triangle',.04);tone(480,.12,'triangle',.04,.2);tone(480,.18,'triangle',.04,.4);};
var tick=0;
C.winAnim.push(function(t){gt=t;if(!inG)return;
  var q=Math.max(0,(k0-t)/2.6),e=1-q;
  var peck=(t%4.2)<.9&&q<=0?Math.sin(((t%4.2)/.9)*PI*2):0;
  var pk2=peck>0?peck:0;
  nk.rotation.z=-.15-pk2*.9+(q>0?Math.sin(t*5)*.05:0);
  hd.rotation.z=-pk2*.6;
  bd.position.y=q>0?Math.max(0,Math.sin(Math.min(1,e*3)*PI))*.18:0;
  bd.rotation.z=q>0?-.1:0;
  var open=q>0?Math.min(1,e*6)*Math.min(1,q*4):0;
  for(var j=0;j<7;j++){var f=cf[j];f.rotation.z=1.35-open*1.2;f.rotation.x=f.userData.a*open*.75;}
});
var cam=null;var spy=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));spy.frustumCulled=false;C.scene.add(spy);
spy.onBeforeRender=function(r,s,c){var on=c.position.x>12.8&&c.position.x<26&&c.position.z>-12&&c.position.z<2&&c.position.y<6;if(on!==inG){inG=on;grp.visible=on;hits.forEach(function(h){h.visible=on;});}};
FT('hoopoe','g_rose');
}catch(e){console.warn('r91_x2',e);}
});
