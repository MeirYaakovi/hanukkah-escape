/* wing_r59_garden: ריצה 59 - הגן. 2 משחקים (g_veg ערוגות עגבניות וגזר, g_rose פסיפס פרחים; 50/50, CASTLE.r59force) + 4 עצמים (נדנדת מאזניים, פלג מים-משפך, משחק קפיצה, שבשבת תרנגול). */
addWing('r59_garden', function(C){
try{
var T=C.THREE,PI=Math.PI,inG=false,hits=[],gt=0;
var grp=new T.Group();grp.visible=false;C.scene.add(grp);grp.userData.r59=1;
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
function F59(key,room){C.feat=C.feat||{};C.feat['garden_r59_'+key]=room;C.feats=C.feats||[];C.feats.push('r59:garden-'+key);}
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}last=g;
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r59force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  nf.roomId=id;nf.isR24=true;nf.isR59=true;C.r59games=C.r59games||{};C.r59games[id]=nf;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=nf;F59('game_'+key,id);
}

/* משחק 1. g_veg: "עגבניות וגזרים" - 6x6, שלוש מכל סוג בכל שורה ועמודה ולא שלושה רצופים זהים */
variant('g_veg','tomato-carrot',function(box,g){
  var N=6,sol,val=[],lock=[];
  function okRow(a,len){var c=0,s=0;for(var i=0;i<len;i++){c+=a[i];if(i>=2&&a[i]===a[i-1]&&a[i]===a[i-2])return false;}return c<=3&&(len-c)<=3;}
  function gen(){var rows=[];function rec(r){if(r===N)return true;var pool=[];for(var m=0;m<64;m++){var a=[],c=0;for(var i=0;i<N;i++){a.push((m>>i)&1);c+=a[i];}if(c===3&&okRow(a,N))pool.push(a);}
    for(var i=pool.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=pool[i];pool[i]=pool[j];pool[j]=t;}
    for(var k=0;k<pool.length;k++){rows[r]=pool[k];var good=true;for(var c=0;c<N&&good;c++){var s=0,u=0;for(var q=0;q<=r;q++){s+=rows[q][c];if(q>=2&&rows[q][c]===rows[q-1][c]&&rows[q][c]===rows[q-2][c])good=false;}if(s>3||(r+1-s)>3)good=false;}
      if(good&&rec(r+1))return true;}rows.length=r;return false;}
    rec(0);return rows;}
  sol=gen();
  for(var r=0;r<N;r++){val.push([-1,-1,-1,-1,-1,-1]);lock.push([0,0,0,0,0,0]);}
  var ks=[];for(var k=0;k<36;k++)ks.push(k);for(var i=35;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=ks[i];ks[i]=ks[j];ks[j]=t;}
  ks.slice(0,11).forEach(function(k){var r=Math.floor(k/N),c=k%N;val[r][c]=sol[r][c];lock[r][c]=1;});
  head(box,'🍅 עגבניות וגזרים','מלאו את הערוגה: בכל שורה ובכל עמודה בדיוק שלוש עגבניות ושלושה גזרים, ואף סוג לא יופיע שלוש פעמים ברצף. לחיצה מחליפה: ריק, עגבנייה, גזר. הנעולים כבר במקומם.');
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:22px;direction:rtl',null,box);
  var gr=el('div','display:grid;grid-template-columns:repeat(6,44px);gap:3px;justify-content:center;direction:ltr;margin:8px 0',null,box),cells=[];
  for(var r=0;r<N;r++){cells.push([]);for(var c=0;c<N;c++)(function(r,c){var b=el('button',BT+'width:44px;height:44px;font-size:24px;background:'+(lock[r][c]?'#5a4a2a':'#2a5a3a'),null,gr);b.onclick=function(){tap(r,c);};cells[r].push(b);})(r,c);}
  function paint(){for(var r=0;r<N;r++)for(var c=0;c<N;c++){var v=val[r][c];cells[r][c].textContent=v===1?'🍅':v===0?'🥕':'';}}
  function valid(){for(var i=0;i<N;i++){var a=[],b=[];for(var j=0;j<N;j++){if(val[i][j]<0||val[j][i]<0)return false;a.push(val[i][j]);b.push(val[j][i]);}
    if(!okRow(a,N)||!okRow(b,N))return false;var sa=0,sb=0;for(var j=0;j<N;j++){sa+=a[j];sb+=b[j];}if(sa!==3||sb!==3)return false;}return true;}
  function tap(r,c){if(g.won||lock[r][c])return;val[r][c]=val[r][c]===-1?1:val[r][c]===1?0:-1;paint();C.sfx('chat');
    var full=val.every(function(row){return row.every(function(v){return v>=0;});});
    if(valid())g.tm.push(setTimeout(function(){g.win('הערוגה מסודרת: שלוש וגם שלוש בכל קו, בלי שלישייה. הגזרים לא מתלוננים.');},400));else st.textContent=full?'כמעט. יש שורה, עמודה או שלישייה שלא מסתדרות.':'';}
  paint();
  g.solve=function(){for(var r=0;r<N;r++)for(var c=0;c<N;c++)val[r][c]=sol[r][c];paint();if(valid())g.win('הערוגה מסודרת.');};
});

/* משחק 2. g_rose: "פסיפס פרחים" - נונוגרם 5x5 */
variant('g_rose','flower-mosaic',function(box,g){
  var N=5,sol,val,rc,cc;
  function runs(a){var o=[],n=0;a.forEach(function(v){if(v)n++;else if(n){o.push(n);n=0;}});if(n)o.push(n);return o.length?o:[0];}
  function mk(){var ok=false;while(!ok){sol=[];for(var r=0;r<N;r++){sol.push([]);for(var c=0;c<N;c++)sol[r].push(Math.random()<.55?1:0);}
    ok=true;for(var i=0;i<N;i++){var a=0,b=0;for(var j=0;j<N;j++){a+=sol[i][j];b+=sol[j][i];}if(a<1||b<1||a>4||b>4)ok=false;}}
    rc=[];cc=[];for(var i=0;i<N;i++){rc.push(runs(sol[i]));var col=[];for(var j=0;j<N;j++)col.push(sol[j][i]);cc.push(runs(col));}}
  mk();val=[];for(var r=0;r<N;r++)val.push([0,0,0,0,0]);
  head(box,'🌺 פסיפס פרחים','המספרים מראים כמה משבצות פרחים רצופות יש בכל שורה (מימין למספרים) ובכל עמודה (למעלה), לפי הסדר. צבעו משבצות עד שכל המספרים מתאימים. לחיצה נוספת מוחקת.');
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:22px;direction:rtl',null,box);
  var gr=el('div','display:grid;grid-template-columns:54px repeat(5,44px);gap:3px;justify-content:center;align-items:center;direction:ltr;margin:8px 0',null,box),cells=[];
  el('div','',null,gr);for(var c=0;c<N;c++)el('div','text-align:center;font-size:14px;color:#ffe9b0;line-height:15px;white-space:pre',cc[c].join('\n'),gr);
  for(var r=0;r<N;r++){cells.push([]);el('div','text-align:right;font-size:15px;color:#ffe9b0;padding-right:6px',rc[r].join(' '),gr);
    for(var c=0;c<N;c++)(function(r,c){var b=el('button',BT+'width:44px;height:44px;font-size:24px;background:#2a5a3a',null,gr);b.onclick=function(){tap(r,c);};cells[r].push(b);})(r,c);}
  function same(a,b){return a.length===b.length&&a.every(function(v,i){return v===b[i];});}
  function ok(){for(var i=0;i<N;i++){var col=[];for(var j=0;j<N;j++)col.push(val[j][i]);if(!same(runs(val[i]),rc[i])||!same(runs(col),cc[i]))return false;}return true;}
  function paint(){for(var r=0;r<N;r++)for(var c=0;c<N;c++){cells[r][c].textContent=val[r][c]?'🌸':'';cells[r][c].style.background=val[r][c]?'#8a3a6a':'#2a5a3a';}}
  function tap(r,c){if(g.won)return;val[r][c]=val[r][c]?0:1;paint();C.sfx('chat');if(ok())g.tm.push(setTimeout(function(){g.win('הפסיפס הושלם: הפרחים יוצרים ציור, והדבורים כבר מבקשות עותק.');},400));else st.textContent='';}
  paint();
  g.solve=function(){for(var r=0;r<N;r++)for(var c=0;c<N;c++)val[r][c]=sol[r][c];paint();if(ok())g.win('הפסיפס הושלם.');};
});

/* 3. g_court: נדנדת מאזניים (נדנדה) שמתנדנדת בלחיצה */
(function(){
  var X=22.6,Z=7.0,g=G(X,0,Z,0),wd=M(0x8a5a2a,.85),rd=M(0xc23a3a,.7),mt=M(0x6a6a72,.4,.7),k0=0;
  Bx(g,.12,.34,.5,mt,0,.17,0);
  var pv=new T.Group();pv.position.y=.36;g.add(pv);
  Bx(pv,2.2,.07,.28,wd,0,0,0);Bx(pv,.1,.3,.05,mt,-.85,.18,0);Bx(pv,.1,.3,.05,mt,.85,.18,0);Bx(pv,.05,.05,.3,mt,-.85,.3,0);Bx(pv,.05,.05,.3,mt,.85,.3,0);
  Bx(pv,.3,.03,.3,rd,-1.0,.05,0);Bx(pv,.3,.03,.3,rd,1.0,.05,0);
  var ball=El(g,.09,.09,.09,M(0xf0d040,.5),0,.5,0);
  C.items.g59_seesaw=function(){k0=gt+3;C.sfx('chat');C.toast('⚖️ הנדנדה חורקת ועולה ויורדת. מישהו חשב שמשקל נוצה שווה למשקל בולי עץ, ונדנדה אחת הוכיחה אחרת.');tone(260,.15,'triangle',.03);tone(330,.15,'triangle',.03,.45);tone(260,.15,'triangle',.03,.9);};
  hit('g59_seesaw',X,.5,Z,.9);
  anim(function(t){var q=Math.max(0,(k0-t)/3),a=Math.sin(t*3)*.28*q+.02*Math.sin(t*.7);pv.rotation.z=a;ball.position.set(0,.49,0);});
  F59('seesaw','g_court');
})();

/* 4. g_rose: משפך על מעמד, נוטה ומזליף טיפות על העציץ */
(function(){
  var X=15.0,Z=-4.4,g=G(X,0,Z,.6),wd=M(0x5a3a1e,.8),tin=M(0x3a8a6a,.4,.5),dr=new T.MeshBasicMaterial({color:0x8ad0ff,transparent:true,opacity:.7,depthWrite:false}),k0=0;
  Bx(g,.5,.5,.4,wd,0,.25,0);Cy(g,.14,.16,M(0xb0583a,.9),.12,.58,0);
  var fl=El(g,.12,.09,.12,M(0xe0508a,.8),.12,.72,0);
  var wc=new T.Group();wc.position.set(-.1,.62,0);g.add(wc);
  Cy(wc,.1,.18,tin,0,0,0);var sp=Cy(wc,.015,.18,tin,-.14,.04,0);sp.rotation.z=-1.0;Cy(wc,.03,.01,tin,-.2,.12,0);
  var hd=new T.Mesh(new T.TorusGeometry(.07,.012,5,10),tin);hd.position.set(.1,.02,0);wc.add(hd);
  var ds=[];for(var i=0;i<6;i++)ds.push(El(g,.012,.02,.012,dr,0,-5,0));
  C.items.g59_watercan=function(){k0=gt+3;C.sfx('chat');C.toast('🚿 המשפך נוטה והטיפות יורדות על העציץ. הפרח מזדקף ומתנהג כאילו תמיד היה רטוב.');tone(900,.05,'sine',.02);tone(1100,.05,'sine',.02,.1);tone(1000,.05,'sine',.02,.2);};
  hit('g59_watercan',X,.8,Z,.55);
  anim(function(t){var q=Math.max(0,(k0-t)/3),on=q>0?1:0;wc.rotation.z=on*(.8+Math.sin(t*5)*.05);fl.scale.set(.12,.09+on*.04,.12);
    for(var i=0;i<6;i++){var d=ds[i];if(on){var u=(t*1.8+i/6)%1;d.position.set(-.3+u*.14-Math.sin(wc.rotation.z)*0,.74-u*.6,0);}else d.position.y=-5;}});
  F59('watercan','g_rose');
})();

/* 5. g_green: קלאס (משחק קפיצה) מצויר בגיר, אבן קטנה קופצת בין המשבצות */
(function(){
  var X=16.4,Z=28.8,g=G(X,0,Z,0),ch=new T.MeshBasicMaterial({color:0xf4f0dc}),k0=0;
  var sqs=[[0,0],[0,-.5],[-.28,-1],[.28,-1],[0,-1.5],[0,-2],[-.28,-2.5],[.28,-2.5],[0,-3]];
  sqs.forEach(function(p){Bx(g,.4,.03,.4,ch,p[0],.04,p[1]);});
    var st=El(g,.09,.05,.09,M(0x3a3a44,.9),0,.1,0);
  C.items.g59_hopscotch=function(){k0=gt+4;C.sfx('chat');C.toast('🪨 האבן קופצת ממשבצת למשבצת, ואחת-אחת מישהו שוכח לדלג על המשבצת השנייה. זה תמיד אותו מישהו.');tone(500,.05,'triangle',.03);tone(600,.05,'triangle',.03,.2);tone(700,.05,'triangle',.03,.4);};
  hit('g59_hopscotch',X,.2,Z-1.5,1.3);
  anim(function(t){var q=(k0-t)/4;if(q<=0){st.position.set(0,.1,0);return;}var u=(1-q)*(sqs.length-1),i=Math.min(sqs.length-2,Math.floor(u)),f=u-i,a=sqs[i],b=sqs[i+1];st.position.set(a[0]+(b[0]-a[0])*f,.1+Math.sin(f*PI)*.18,a[1]+(b[1]-a[1])*f);});
  F59('hopscotch','g_green');
})();

/* 6. g_stable: שבשבת תרנגול על עמוד, מסתובבת עם הרוח ובלחיצה מסתחררת */
(function(){
  var X=36.0,Z=22.5,g=G(X,0,Z,0),mt=M(0x4a4a52,.5,.6),rs=M(0xb0583a,.7,.3),k0=0;
  Cy(g,.04,2.6,M(0x6a4a2a,.9),0,1.3,0);
  var ar=new T.Group();ar.position.y=2.6;g.add(ar);
  Bx(ar,.8,.03,.03,mt,0,0,0);Bx(ar,.03,.03,.8,mt,0,0,0);
  var vn=new T.Group();vn.position.y=.25;ar.add(vn);
  Bx(vn,.7,.02,.02,mt,0,-.2,0);
  var bd=new T.Group();bd.position.y=-.05;vn.add(bd);
  El(bd,.22,.12,.06,rs,0,.1,0);El(bd,.06,.07,.05,rs,.2,.2,0);Cn(bd,.03,.06,M(0xe0a030,.6),.27,.2,0).rotation.z=-PI/2;Cn(bd,.04,.1,rs,-.15,.2,0).rotation.z=PI/3;
  El(bd,.05,.02,.01,M(0xc02020,.6),.2,.27,0);
  Cn(vn,.05,.18,mt,-.38,-.2,0).rotation.z=PI/2;Cn(vn,.05,.12,mt,.38,-.2,0).rotation.z=-PI/2;
  C.items.g59_weathervane=function(){k0=gt+3;C.sfx('chat');C.toast('🐓 השבשבת מסתחררת בקול חריקה. התרנגול מצביע לכל הכיוונים ורק לכיוון הרוח הוא מסרב.');tone(700,.2,'sawtooth',.015);tone(820,.2,'sawtooth',.015,.25);};
  hit('g59_weathervane',X,2.8,Z,.7);
  anim(function(t){var q=Math.max(0,(k0-t)/3);vn.rotation.y=Math.sin(t*.4)*.6+q*q*(t*9);});
  F59('weathervane','g_stable');
})();
}catch(e){console.warn('r59_garden',e);}
});
