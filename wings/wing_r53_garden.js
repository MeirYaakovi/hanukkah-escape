/* wing_r53_garden: ריצה 53 - הגן. 2 משחקי חדר (g_court חניון העגלות, g_pond צפרדעים ולוטוסים; 50/50 מול הקיים, CASTLE.r53force כופה) + 4 עצמים (חמור, חגב, סביון, אבקנים). */
addWing('r53_garden', function(C){
try{
var T=C.THREE,PI=Math.PI,inG=false,hits=[],gt=0;
var grp=new T.Group();grp.visible=false;C.scene.add(grp);grp.userData.r53=1;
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
function F53(key,room){C.feat=C.feat||{};C.feat['garden_r53_'+key]=room;C.feats=C.feats||[];C.feats.push('r53:garden-'+key);}
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}last=g;
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r53force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  nf.roomId=id;nf.isR24=true;nf.isR53=true;C.r53games=C.r53games||{};C.r53games[id]=nf;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=nf;F53('game_'+key,id);
}

/* משחק 1. g_court: "חניון העגלות" - הזזת עגלות במגרש 6x6 כדי להוציא את העגלה הזהובה דרך השער בצד ימין */
variant('g_court','cart-park',function(box,g){
  var CF=[[0,2,2,1],[1,4,2,0],[5,2,3,0],[3,4,2,1],[3,0,3,0],[2,2,3,0],[4,1,2,0]],
      COL=['#d4a017','#6a8fc0','#c0675a','#7aa86a','#9a7ac0','#c0955a','#5aa8a8'],P,sel=0,mv=0;
  function init(){P=CF.map(function(a){return {x:a[0],y:a[1],l:a[2],h:!!a[3]};});sel=0;mv=0;}
  init();
  head(box,'🛒 חניון העגלות','העגלה הזהובה צריכה לצאת דרך השער שמימין. לחצו על עגלה כדי לבחור אותה, והזיזו אותה עם החצים (עגלה אופקית זזה ימינה ושמאלה, עגלה אנכית למעלה ולמטה). לא נכנסים זו לזו.');
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:22px;direction:rtl',null,box);
  var gr=el('div','position:relative;width:228px;height:228px;margin:8px auto;background:#4a4036;border-radius:8px;border:3px solid #8a7a5a;direction:ltr;touch-action:manipulation',null,box);
  el('div','position:absolute;right:-12px;top:78px;width:12px;height:36px;background:#3a8a3a;border-radius:0 6px 6px 0',null,gr);
  var pe=[];
  P.forEach(function(p,i){var d=el('div','position:absolute;box-sizing:border-box;border-radius:8px;border:2px solid rgba(255,255,255,.55);display:flex;align-items:center;justify-content:center;font-size:20px;cursor:pointer;transition:left .12s,top .12s',i===0?'🛒':'',gr);d.style.background=COL[i];d.onclick=function(){if(g.won)return;sel=i;paint();};pe.push(d);});
  function paint(){P.forEach(function(p,i){var d=pe[i];d.style.left=(p.x*38+3)+'px';d.style.top=(p.y*38+3)+'px';d.style.width=((p.h?p.l:1)*38-4)+'px';d.style.height=((p.h?1:p.l)*38-4)+'px';d.style.outline=i===sel?'3px solid #fff':'none';d.style.zIndex=i===sel?2:1;});}
  function free(i,x,y){for(var j=0;j<P.length;j++){if(j===i)continue;var q=P[j];for(var k=0;k<q.l;k++){var cx=q.h?q.x+k:q.x,cy=q.h?q.y:q.y+k;if(cx===x&&cy===y)return false;}}return true;}
  function mvp(i,d,sync){if(g.won)return false;var p=P[i],nx=p.x,ny=p.y;
    if(p.h){nx=d>0?p.x+p.l:p.x-1;if(nx<0||nx>5||!free(i,nx,p.y)){return false;}p.x+=d;}
    else{ny=d>0?p.y+p.l:p.y-1;if(ny<0||ny>5||!free(i,p.x,ny)){return false;}p.y+=d;}
    mv++;paint();C.sfx('chat');st.textContent='צעדים: '+mv;
    if(P[0].x===4){var m='העגלה הזהובה יצאה מהשער ב-'+mv+' צעדים! החצר פנויה.';if(sync)g.win(m);else g.tm.push(setTimeout(function(){g.win(m);},500));}return true;}
  function bump(d){if(!mvp(sel,d)){C.sfx('bad');st.textContent='העגלה חסומה לכיוון הזה.';}}
  var pad=el('div','display:grid;grid-template-columns:repeat(3,50px);gap:4px;justify-content:center;direction:ltr;margin:6px 0',null,box);
  [[''],['▲',0,-1],[''],['◀',-1,0],['▼',0,1],['▶',1,0]].forEach(function(a){if(!a[0]){el('div','',null,pad);return;}var b=el('button',BT+'width:50px;height:44px;font-size:20px;background:#3a6a8a',a[0],pad);b.onclick=function(){var p=P[sel];if(a[1]!==0&&!p.h||a[2]!==0&&p.h){C.sfx('bad');st.textContent=p.h?'העגלה הזאת זזה רק ימינה ושמאלה.':'העגלה הזאת זזה רק למעלה ולמטה.';return;}bump(a[1]!==0?a[1]:a[2]);};});
  var rb=el('button',BT+'display:block;margin:6px auto;min-height:44px;padding:6px 18px;font-size:16px;background:#555','↺ מההתחלה',box);rb.onclick=function(){if(g.won)return;init();paint();st.textContent='';};
  paint();
  g.solve=function(){var n=P.length;function key(s){return s.join(',');}
    function occ(s){var o={};P.forEach(function(p,i){for(var k=0;k<p.l;k++)o[(p.h?s[i]+k:p.x)+','+(p.h?p.y:s[i]+k)]=1;});return o;}
    var s0=P.map(function(p){return p.h?p.x:p.y;}),q=[{s:s0,m:[]}],seen={};seen[key(s0)]=1;var path=null;
    while(q.length){var c=q.shift();if(c.s[0]===4){path=c.m;break;}var o=occ(c.s);
      for(var i=0;i<n;i++)for(var d=-1;d<=1;d+=2){var p=P[i],pos=c.s[i],nn=d>0?pos+p.l:pos-1;if(nn<0||nn>5)continue;var cx=p.h?nn:p.x,cy=p.h?p.y:nn;if(o[cx+','+cy])continue;
        var t=c.s.slice();t[i]=pos+d;var k=key(t);if(!seen[k]){seen[k]=1;q.push({s:t,m:c.m.concat([[i,d]])});}}}
    if(!path){init();paint();return g.solve();}
    path.forEach(function(a){if(!g.won)mvp(a[0],a[1],true);});};
});

/* משחק 2. g_pond: "צפרדעים ולוטוסים" - ממלאים לוח 6x6: בכל שורה ועמודה שלוש צפרדעים ושלושה לוטוסים, ולא שלושה זהים ברצף */
variant('g_pond','frog-lotus',function(box,g){
  var N=6,SY=['','🐸','🪷'],sol,gv,cur;
  function ok(b,full){for(var i=0;i<N;i++){for(var d=0;d<2;d++){var c1=0,c2=0;for(var j=0;j<N;j++){var v=d?b[j][i]:b[i][j];if(v===1)c1++;if(v===2)c2++;if(j>1){var a=d?b[j-2][i]:b[i][j-2],m=d?b[j-1][i]:b[i][j-1];if(v&&v===a&&v===m)return false;}}if(c1>3||c2>3)return false;if(full&&(c1!==3||c2!==3))return false;}}return true;}
  function gen(){var b=[];for(var i=0;i<N;i++)b.push([0,0,0,0,0,0]);
    function rec(p){if(p===36)return true;var r=Math.floor(p/N),c=p%N,o=Math.random()<.5?[1,2]:[2,1];for(var k=0;k<2;k++){b[r][c]=o[k];if(ok(b)&&rec(p+1))return true;}b[r][c]=0;return false;}
    rec(0);return b;}
  sol=gen();gv=sol.map(function(r){return r.map(function(){return Math.random()<.42;});});cur=sol.map(function(r,i){return r.map(function(v,j){return gv[i][j]?v:0;});});
  head(box,'🐸 צפרדעים ולוטוסים','מלאו את כל הלוח: בכל שורה ובכל עמודה בדיוק שלוש צפרדעים (🐸) ושלושה לוטוסים (🪷), ואסור שיהיו שלושה זהים ברצף. לחיצה על משבצת ריקה מחליפה בין ריק, צפרדע ולוטוס. המשבצות הכהות קבועות.');
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:22px;direction:rtl',null,box);
  var gr=el('div','display:grid;grid-template-columns:repeat(6,40px);gap:3px;justify-content:center;direction:ltr;margin:8px 0',null,box),cs=[];
  function bad(r,c){var v=cur[r][c];if(!v)return false;var t=cur[r][c];function eq(a,b){return a>=0&&a<N&&b>=0&&b<N&&cur[a][b]===v;}
    if(eq(r,c-1)&&eq(r,c+1)||eq(r,c-2)&&eq(r,c-1)||eq(r,c+1)&&eq(r,c+2)||eq(r-1,c)&&eq(r+1,c)||eq(r-2,c)&&eq(r-1,c)||eq(r+1,c)&&eq(r+2,c))return true;return false;}
  function paint(){for(var r=0;r<N;r++)for(var c=0;c<N;c++){var d=cs[r][c];d.textContent=SY[cur[r][c]];d.style.background=gv[r][c]?'#1d4a5a':bad(r,c)?'#7a3a3a':'#2f7a8a';}}
  function check(sync){if(g.won)return;var full=cur.every(function(r){return r.every(function(v){return v;});});
    if(full&&ok(cur,true)){var m='כל האגם מלא כמו שצריך! הברווזים מעריכים את הסדר.';if(sync)g.win(m);else g.tm.push(setTimeout(function(){g.win(m);},500));}
    else st.textContent=full?'הלוח מלא אבל משהו לא מסתדר. בדקו שורות ועמודות.':'';}
  for(var r=0;r<N;r++){var row=[];for(var c=0;c<N;c++)(function(r,c){var d=el('div','width:40px;height:40px;line-height:40px;text-align:center;font-size:24px;border-radius:8px;border:1px solid rgba(255,255,255,.25);cursor:pointer;touch-action:manipulation',null,gr);
    d.onclick=function(){if(g.won||gv[r][c])return;cur[r][c]=(cur[r][c]+1)%3;paint();C.sfx('chat');check();};row.push(d);})(r,c);cs.push(row);}
  var rs=el('button',BT+'display:block;margin:8px auto;min-height:44px;padding:6px 22px;font-size:16px;background:#555','↺ ניקוי',box);
  rs.onclick=function(){if(g.won)return;cur=sol.map(function(r,i){return r.map(function(v,j){return gv[i][j]?v:0;});});paint();st.textContent='';};
  paint();
  g.solve=function(){var b=cur.map(function(r,i){return r.map(function(v,j){return gv[i][j]?v:0;});});
    function rec(p){if(p===36)return ok(b,true);var r=Math.floor(p/N),c=p%N;if(b[r][c])return rec(p+1);for(var k=1;k<=2;k++){b[r][c]=k;if(ok(b)&&rec(p+1))return true;}b[r][c]=0;return false;}
    if(!rec(0))b=sol.map(function(r){return r.slice();});cur=b;paint();check(true);};
});

/* 3. g_stable: חמור עם אוזניים ארוכות ליד הגדר; לחיצה: צהלת "היה-היה" וראש מורם */
(function(){
  var X=41.5,Z=25.5,g=G(X,0,Z,PI*1.15),gr=M(0x8a8478,.95),lt=M(0xc8c0b0,.95),dk=M(0x3a3430,.9),mn=M(0x2a2622,.95);
  g.scale.setScalar(1.25);var B=El(g,.42,.24,.17,gr,0,.62,0);El(g,.3,.12,.15,lt,.02,.5,0);
  [[.26,.15],[.26,-.15],[-.26,.15],[-.26,-.15]].forEach(function(p){Cy(g,.04,.46,dk,p[0],.23,p[1]);Bx(g,.07,.035,.07,mn,p[0],.015,p[1]);});
  var H=new T.Group();H.position.set(.4,.74,0);g.add(H);var nk=El(H,.07,.24,.1,gr,.06,.1,0);nk.rotation.z=-.5;
  var hd=new T.Group();hd.position.set(.2,.3,0);H.add(hd);El(hd,.19,.1,.1,gr,0,0,0);El(hd,.09,.07,.09,lt,.16,-.03,0);El(hd,.012,.012,.012,mn,.19,-.02,0);El(hd,.014,.014,.012,mn,.06,.06,.08);El(hd,.014,.014,.012,mn,.06,.06,-.08);
  var ea=[];[.05,-.05].forEach(function(z){var e=new T.Group();e.position.set(-.04,.07,z);hd.add(e);El(e,.03,.13,.018,gr,0,.1,0);El(e,.015,.09,.01,lt,0,.1,z>0?.012:-.012);e.rotation.x=z>0?-.25:.25;e.rotation.z=.15;ea.push(e);});
  Bx(g,.2,.02,.03,mn,.28,.8,0);
  var tl=new T.Group();tl.position.set(-.4,.7,0);g.add(tl);var tc=Cy(tl,.012,.3,mn,0,-.15,0);El(tl,.025,.05,.025,mn,0,-.32,0);
  var k0=0;
  C.items.g53_donkey=function(){k0=gt+3;C.sfx('chat');C.toast('🫏 החמור הרים את הראש וצהל "היייה-הוו" כל כך חזק שהתרנגולות הפסיקו לדון. הוא בטוח שהוא שר.');
    [[620,.22],[520,.2],[430,.18],[330,.3]].forEach(function(a,i){tone(a[0],a[1],'sawtooth',.03,i*.2);});[[300,.18],[420,.18],[300,.18],[420,.26]].forEach(function(a,i){tone(a[0],a[1],'sawtooth',.025,.9+i*.2);});};
  hit('g53_donkey',X,.7,Z,.7);
  anim(function(t){var q=Math.max(0,(k0-t)/3);H.rotation.z=.15*q*(1+Math.sin(t*9)*.1)+Math.sin(t*.6)*.04;hd.rotation.z=q>0?.25*q:Math.sin(t*.5)*.05;
    ea[0].rotation.z=.15+(Math.sin(t*1.3)>.92?Math.sin(t*30)*.2:0)+q*.3;ea[1].rotation.z=.15+(Math.sin(t*1.1+2)>.93?Math.sin(t*30)*.2:0)+q*.3;tl.rotation.x=Math.sin(t*1.7)*.25;tl.rotation.z=.15+Math.sin(t*1.2)*.05;B.scale.y=.24*(1+Math.sin(t*1.5)*.015+q*.04);});
  F53('donkey','g_stable');
})();

/* 4. g_veg: חגב ירוק על עלה גדול שקופץ בקשת כשלוחצים עליו, ושוב חוזר */
(function(){
  var X=28.6,Z=-8.4,g=G(X,0,Z,.5);g.scale.setScalar(1.8);var gn=M(0x6a9a2a,.7),dg=M(0x4a7a1a,.7),lf=M(0x3a8a2a,.8),bk=M(0x111111,.5);
  var st=Cy(g,.015,.5,dg,0,.25,0);var L=Bx(g,.34,.012,.16,lf,0,.5,0);L.rotation.z=.12;
  var H=new T.Group();H.position.set(0,.54,0);g.add(H);
  El(H,.1,.03,.035,gn,0,.03,0);El(H,.04,.035,.035,gn,.11,.045,0);El(H,.006,.006,.006,bk,.14,.06,.02);El(H,.006,.006,.006,bk,.14,.06,-.02);
  var an=[];[.015,-.015].forEach(function(z){var a=Bx(H,.14,.004,.004,dg,.17,.1,z);a.rotation.z=.5;a.rotation.y=z>0?.2:-.2;an.push(a);});
  var lg=[];[.03,-.03].forEach(function(z){var l=new T.Group();l.position.set(-.04,.04,z);H.add(l);var a=Bx(l,.12,.012,.012,dg,-.04,.03,0);a.rotation.z=.9;var b=Bx(l,.12,.01,.01,dg,-.1,0,0);b.rotation.z=-.5;lg.push(l);});
  Bx(H,.03,.012,.012,dg,.0,.0,.05);Bx(H,.03,.012,.012,dg,.0,.0,-.05);
  var k0=0;
  C.items.g53_hopper=function(){if(gt<k0+1.6)return;k0=gt;C.sfx('chat');C.toast('🦗 החגב קפץ בקשת יפה, נחת על אותו עלה ועשה פרצוף של "זה היה מכוון".');tone(900,.04,'square',.015);tone(1300,.05,'square',.012,.45);};
  hit("g53_hopper",X,1.0,Z,.6);
  anim(function(t){var u=(t-k0)/1.6,hop=u>=0&&u<1;H.position.y=.54+(hop?Math.sin(u*PI)*.35:0);H.position.x=hop?Math.sin(u*PI)*.05:0;H.rotation.z=hop?-Math.sin(u*PI)*.5:0;
    an.forEach(function(a,i){a.rotation.z=.5+Math.sin(t*3+i)*.12;});lg.forEach(function(l){l.rotation.z=hop?-Math.sin(u*PI)*.6:(Math.sin(t*5)>.97?.3:0);});L.rotation.z=.12+(hop&&u<.2?Math.sin(u*PI*5)*.08:0);});
  F53('hopper','g_veg');
})();

/* 5. g_green: סביון עם כדור זרעים; לחיצה מפזרת את הזרעים ברוח, והם צומחים מחדש */
(function(){
  var X=15.0,Z=16.7,g=G(X,0,Z,0);g.scale.setScalar(1.6);var gn=M(0x4a8a2a,.8),wh=new T.MeshBasicMaterial({color:0xf4f4ea,transparent:true,opacity:.8,depthWrite:false}),sd=new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.9,depthWrite:false});
  var s=Cy(g,.012,.6,gn,0,.3,0);s.rotation.z=.08;El(g,.1,.012,.03,gn,.06,.06,0).rotation.z=.4;El(g,.1,.012,.03,gn,-.06,.05,0).rotation.z=-.4;
  var P=new T.Group();P.position.set(.025,.62,0);g.add(P);El(P,.012,.012,.012,M(0x7a6a3a,.9),0,0,0);
  var sh=El(P,.07,.07,.07,wh,0,0,0);var sds=[],vel=[];
  for(var i=0;i<16;i++){var a=Math.acos(1-2*(i+.5)/16),b=i*2.4,x=Math.sin(a)*Math.cos(b),y=Math.cos(a),z=Math.sin(a)*Math.sin(b);var m=El(P,.014,.014,.014,sd,x*.085,y*.085,z*.085);m.userData.h=[x*.085,y*.085,z*.085];sds.push(m);vel.push([.15+Math.random()*.2,.1+Math.random()*.15,(Math.random()-.5)*.2]);}
  var k0=-99;
  C.items.g53_dandelion=function(){if(gt<k0+6)return;k0=gt;C.sfx('chat');C.toast('🌼 פוף! הזרעים התעופפו, כל אחד לכיוון אחר, וביקש משאלה. כנראה לא אותה משאלה.');tone(1200,.12,'sine',.012);tone(1500,.1,'sine',.01,.08);};
  hit('g53_dandelion',X,.62,Z,.45);
  anim(function(t){var u=t-k0;P.rotation.z=Math.sin(t*1.3)*.05+(u<1?Math.sin(u*14)*.12*(1-u):0);
    sds.forEach(function(m,i){var h=m.userData.h;if(u<0||u>6){m.position.set(h[0],h[1],h[2]);m.scale.setScalar(.014);return;}
      if(u<4){m.position.set(h[0]+vel[i][0]*u*u*.5+u*vel[i][0]*.6,h[1]+vel[i][1]*u+Math.sin(u*2+i)*.05*u,h[2]+vel[i][2]*u);m.scale.setScalar(.014*Math.max(0,1-u/4));}
      else{m.position.set(h[0],h[1],h[2]);m.scale.setScalar(.014*Math.min(1,(u-4)/2));}});
    sh.scale.setScalar(.07*(u>=0&&u<4?.55:u>=4&&u<6?.55+.45*(u-4)/2:1));});
  F53('dandelion','g_green');
})();

/* 6. g_rose: אבקנים זהובים ששטים באוויר מעל הערוגות ומרחפים לאט ברוח */
(function(){
  var g=G(0,0,0,0),am=new T.MeshBasicMaterial({color:0xffe27a,transparent:true,opacity:.75,depthWrite:false}),ps=[];
  for(var i=0;i<16;i++){var m=mesh(g,GS,am,0,0,0);m.scale.setScalar(.018+(i%3)*.006);ps.push({m:m,x:14+Math.random()*9,y:.5+Math.random()*1.7,z:-8.8+Math.random()*8.4,p:Math.random()*6.3,s:.3+Math.random()*.4});}
  anim(function(t){ps.forEach(function(q){var u=t*q.s+q.p;q.m.position.set(q.x+Math.sin(u)*.5+Math.sin(u*.37)*.4,q.y+Math.sin(u*1.3)*.25,q.z+Math.cos(u*.8)*.4);});});
  F53('pollen','g_rose');
})();
}catch(e){console.warn('r53_garden',e);}
});
