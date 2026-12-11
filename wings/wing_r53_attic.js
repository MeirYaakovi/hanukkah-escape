/* wing_r53_attic: 2 משחקים (חפיסת הינשוף attic_secret, טבעות הפעמונים attic_main) + 4 עצמים (חילזון, קוף מצלתיים, חלון גשם, ורד בצנצנת). */
addWing('r53_attic', function(C){
try{
var T=C.THREE,FY=7.2,PI=Math.PI;
C.feat=C.feat||[];
function reg(k,room){C.feat['attic_r53_'+k]=room;}
var G=new T.Group();G.position.set(0,FY,0);C.scene.add(G);G.visible=false;G.userData.r53=1;
var HITS=[],ANI=[];
function hit(item,x,y,z,r){var h;C.atY(FY,function(){h=C.mkHit(item,x,y,z,r);});h.visible=false;HITS.push(h);return h;}
var MC={};function M(c,r,m){var k=c+'_'+r+'_'+(m||0);return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:c,roughness:r==null?.85:r,metalness:m||0}));}
function B(c){return new T.MeshBasicMaterial({color:c});}
function mesh(g,geo,m,x,y,z,p){var o=new T.Mesh(geo,m);o.position.set(x,y,z);if(p)o.rotation.set(p[0]||0,p[1]||0,p[2]||0);g.add(o);return o;}
function grp(x,y,z,ry){var g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry||0;G.add(g);return g;}
var AC=null;
function tone(f,d,type,v,delay){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),n=AC.createGain(),t0=AC.currentTime+(delay||0);o.type=type||'sine';o.frequency.value=f;n.gain.setValueAtTime(v||.08,t0);n.gain.exponentialRampToValueAtTime(.0005,t0+d);o.connect(n);n.connect(AC.destination);o.start(t0);o.stop(t0+d+.02);}catch(e){}}
var CAM=null,spy=new T.Mesh(new T.PlaneGeometry(.01,.01),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));spy.frustumCulled=false;spy.onBeforeRender=function(r,s,cam){CAM=cam;};C.scene.add(spy);spy.position.set(0,-50,0);
C.winAnim.push(function(t){
  if(!CAM)return;var up=CAM.position.y>4.5&&CAM.position.y<15&&CAM.position.z<-34.05;
  if(G.visible!==up){G.visible=up;HITS.forEach(function(h){h.visible=up;});}
  if(up)for(var i=0;i<ANI.length;i++)ANI[i](t);
});
function now(){return performance.now();}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function head(box,title,sub){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;text-align:center;margin:4px 0',title,box);el('div','font-size:14px;opacity:.85;text-align:center;margin-bottom:8px;line-height:1.4',sub,box);return el('div','text-align:center;font-size:15px;min-height:22px;margin:6px 0',null,box);}
var BT='border-radius:12px;border:2px solid rgba(255,255,255,.25);color:#fff;cursor:pointer;touch-action:manipulation;padding:0;';
function feat(k,room){reg(k,room);C.feats=C.feats||[];C.feats.push('r53:attic-'+k);}
function game(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var f=function(box,done){if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}
    var g=last={dead:false,won:false,tm:[]};
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r53force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  f.roomId=id;f.isR24=true;f.isR53=true;f.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=f;(C.r53games=C.r53games||{})[id]=f;C.feats=C.feats||[];C.feats.push('r53:attic:'+key);reg(key,id);
}



/* משחק 1. הכספת הסודית: חפיסת שוקולד של הינשוף (צ'ומפ 3x4). מי שאוכל את הריבוע המקולקל מפסיד */
game('attic_secret','game_owl-chomp',function(box,g){
  head(box,'🍫 חפיסת הינשוף','בוחרים ריבוע ואוכלים אותו ואת כל מה שמימינו ומתחתיו. מי שנאלץ לאכול את הריבוע המקולקל 💀 מפסיד. אתם פותחים. הינשוף חכם, אבל לא תמיד.');
  var R=3,Cn=4,L,lock=false,tm=null;
  var st=el('div','text-align:center;font-size:16px;color:#ffe9b0;min-height:26px;direction:rtl',null,box);
  var gr=el('div','display:grid;grid-template-columns:repeat(4,64px);gap:5px;justify-content:center;margin:10px auto;direction:ltr',null,box);
  var cells=[];
  function reset(){L=[4,4,4];lock=false;if(tm){clearTimeout(tm);tm=null;}paint('התור שלכם');}
  function paint(msg){st.textContent=msg;for(var r=0;r<R;r++)for(var c=0;c<Cn;c++){var b=cells[r*Cn+c];b.style.visibility=c<L[r]?'visible':'hidden';}}
  var memo={};
  function key(l){return l.join('');}
  function moves(l){var o=[];for(var r=0;r<R;r++)for(var c=0;c<l[r];c++){if(r===0&&c===0)continue;o.push([r,c]);}return o;}
  function ap(l,m){var n=l.slice();for(var r=m[0];r<R;r++)n[r]=Math.min(n[r],m[1]);return n;}
  function win(l){var k=key(l);if(memo[k]!=null)return memo[k];var w=false,ms=moves(l);for(var i=0;i<ms.length&&!w;i++)if(!win(ap(l,ms[i])))w=true;return memo[k]=w;}
  function best(l){var ms=moves(l);for(var i=0;i<ms.length;i++)if(!win(ap(l,ms[i])))return ms[i];return null;}
  function owl(){tm=null;if(g.dead)return;var ms=moves(L),m=null;
    if(!ms.length){g.win('הינשוף נאלץ לאכול את הריבוע המקולקל. הוא משתעל ומעמיד פנים שזה היה מכוון.');return;}
    var b=best(L);m=(b&&Math.random()<.7)?b:ms[Math.floor(Math.random()*ms.length)];
    L=ap(L,m);lock=false;C.sfx('pick');
    if(!moves(L).length){paint('נשאר רק הריבוע המקולקל. התור שלכם');lock=true;tm=setTimeout(function(){if(!g.dead){C.sfx('bad');reset();}},900);g.tm.push(tm);return;}
    paint('התור שלכם');}
  function click(r,c){if(g.won||lock)return;
    if(r===0&&c===0){C.sfx('bad');paint('אכלתם את המקולקל. הפסדתם, מתחילים מחדש');lock=true;tm=setTimeout(function(){if(!g.dead)reset();},900);g.tm.push(tm);return;}
    if(c>=L[r])return;
    L=ap(L,[r,c]);C.sfx('pick');lock=true;paint('הינשוף חושב...');
    if(!moves(L).length){g.win('הינשוף נשאר עם הריבוע המקולקל. הוא מסתובב ומעמיד פנים שלא שם לב.');return;}
    tm=setTimeout(owl,600);g.tm.push(tm);}
  for(var r=0;r<R;r++)for(var c=0;c<Cn;c++)(function(r,c){var b=el('button',BT+'width:64px;height:54px;font-size:24px;background:'+(r===0&&c===0?'#5a2a2a':'#5a3a1c'),r===0&&c===0?'💀':'🍫',gr);b.onclick=function(){click(r,c);};cells.push(b);})(r,c);
  g.solve=function(){for(var n=0;n<80&&!g.won;n++){if(tm){clearTimeout(tm);tm=null;}
    if(lock){lock=false;if(moves(L).length)owl();else reset();continue;}
    var m=best(L)||moves(L)[0];if(!m){reset();continue;}click(m[0],m[1]);}};
  reset();
});

/* משחק 2. אולם החנוכה הישן: טבעות הפעמונים. מסובבים שורות עד שבכל עמודה פעמון אחד */
game('attic_main','game_bell-rings',function(box,g){
  head(box,'🔔 טבעות הפעמונים','בכל שורה שני פעמונים. הזיזו כל שורה ימינה או שמאלה, באופן מעגלי, עד שבכל עמודה יהיה פעמון אחד בדיוק.');
  var W=8,H=4,rows=[];
  var cols=[0,1,2,3,4,5,6,7].sort(function(){return Math.random()-.5;});
  for(var r=0;r<H;r++){var a=[];for(var c=0;c<W;c++)a.push(0);a[cols[r*2]]=1;a[cols[r*2+1]]=1;rows.push(a);}
  function rot(r,d){var a=rows[r];if(d>0)a.unshift(a.pop());else a.push(a.shift());}
  function solved(){for(var c=0;c<W;c++){var n=0;for(var r=0;r<H;r++)n+=rows[r][c];if(n!==1)return false;}return true;}
  do{for(var r=0;r<H;r++){var k=1+Math.floor(Math.random()*(W-1));while(k--)rot(r,1);}}while(solved());
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:24px;direction:rtl',null,box);
  var gr=el('div','display:flex;flex-direction:column;gap:6px;align-items:center;margin:8px auto;direction:ltr',null,box);
  var disp=[],moves=0;
  function paint(){var bad=0;for(var c=0;c<W;c++){var n=0;for(var r=0;r<H;r++)n+=rows[r][c];if(n!==1)bad++;}
    for(var r=0;r<H;r++)for(var c=0;c<W;c++){var d=disp[r][c];d.textContent=rows[r][c]?'🔔':'';d.style.background=rows[r][c]?'#7a5a10':'#2a2218';}
    st.textContent='עמודות לא מסודרות: '+bad+' | מהלכים: '+moves;}
  function mv(r,d){if(g.won)return;rot(r,d);moves++;C.sfx('pick');paint();if(solved())g.win('כל עמודה צלצלה פעם אחת. הפעמונים נרגעים.');}
  for(var r=0;r<H;r++)(function(r){var row=el('div','display:flex;gap:2px;align-items:center',null,gr);
    el('button',BT+'width:30px;height:36px;font-size:16px;background:#4a3a2a','◀',row).onclick=function(){mv(r,-1);};
    var dr=[];for(var c=0;c<W;c++)dr.push(el('div','width:25px;height:34px;border-radius:6px;display:flex;align-items:center;justify-content:center;font-size:16px',null,row));disp.push(dr);
    el('button',BT+'width:30px;height:36px;font-size:16px;background:#4a3a2a','▶',row).onclick=function(){mv(r,1);};})(r);
  g.solve=function(){var best=null;
    outer:for(var a=0;a<W;a++)for(var b=0;b<W;b++)for(var c=0;c<W;c++)for(var d=0;d<W;d++){
      var sh=[a,b,c,d],cnt=[0,0,0,0,0,0,0,0],ok=true;
      for(var r=0;r<H&&ok;r++)for(var x=0;x<W;x++)if(rows[r][x]){cnt[(x+sh[r])%W]++;}
      for(var x=0;x<W;x++)if(cnt[x]!==1)ok=false;
      if(ok){best=sh;break outer;}}
    if(best)for(var r=0;r<H;r++)for(var k=0;k<best[r]&&!g.won;k++)mv(r,1);};
  paint();
});

/* 1. המחסן: קוף צעצוע עם מצלתיים על ארגז */
(function(){
  var g=grp(-6.3,0,-44.8,.3);
  mesh(g,new T.BoxGeometry(.5,.3,.4),M(0x6b4a2a,.85),0,.15,0);
  mesh(g,new T.BoxGeometry(.52,.03,.42),M(0x4a2e18,.85),0,.3,0);
  var fur=M(0x8a5a30,.9),face=M(0xd8b48a,.9);
  var body=new T.Group();body.position.set(0,.3,0);g.add(body);
  mesh(body,new T.SphereGeometry(.12,8,6),fur,0,.14,0);
  mesh(body,new T.SphereGeometry(.09,8,6),fur,0,.3,0);
  mesh(body,new T.SphereGeometry(.055,6,5),face,0,.29,.06);
  mesh(body,new T.SphereGeometry(.018,6,5),M(0x111111,.5),-.035,.32,.085);mesh(body,new T.SphereGeometry(.018,6,5),M(0x111111,.5),.035,.32,.085);
  mesh(body,new T.SphereGeometry(.04,6,5),face,-.1,.32,0);mesh(body,new T.SphereGeometry(.04,6,5),face,.1,.32,0);
  mesh(body,new T.BoxGeometry(.18,.03,.03),M(0xb02020,.7),0,.37,0);
  var au=M(0xd4a73a,.3,.8),arms=[];
  [-1,1].forEach(function(s){var a=new T.Group();a.position.set(s*.12,.2,.03);body.add(a);
    mesh(a,new T.CylinderGeometry(.025,.025,.14,5),fur,0,0,.07,[PI/2,0,0]);
    mesh(a,new T.CylinderGeometry(.075,.075,.01,10),au,0,0,.16,[0,0,PI/2]);arms.push(a);a.userData.s=s;});
  var tail=mesh(body,new T.TorusGeometry(.06,.012,4,8,PI*1.3),fur,0,.08,-.13);
  var k0=0;
  C.items.a53_monkey=function(){k0=now()+2600;C.sfx('chat');C.toast('🐒 הקוף מחבט במצלתיים שלוש פעמים וממשיך להביט בכם בעיניים זגוגיות. אף אחד לא ביקש ממנו, אבל הוא מרגיש שהמחסן היה שקט מדי.');[0,.28,.56].forEach(function(d){tone(2400,.3,'square',.025,d);tone(3200,.25,'triangle',.02,d);});};
  hit('a53_monkey',-6.3,.65,-44.8,.4);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/2600),cl=q>0?Math.abs(Math.sin(t*11)):0;
    arms.forEach(function(a){a.rotation.y=a.userData.s*(.55-cl*.55);a.rotation.x=-.2;});
    body.rotation.z=q>0?Math.sin(t*11)*.05:Math.sin(t*.8)*.02;tail.rotation.z=Math.sin(t*2)*.3;});
  feat('monkey','attic_store');
})();

/* 2. הול: נזילה מהגג. טיפות נופלות לדלי פח עם טבעות מים, ברק ורעם בלחיצה */
(function(){
  var g=grp(-0.85,0,-36.7,0);
  var tin=M(0x7a8088,.5,.6);
  mesh(g,new T.CylinderGeometry(.17,.13,.26,10,1,true),new T.MeshStandardMaterial({color:0x7a8088,roughness:.5,metalness:.6,side:T.DoubleSide}),0,.13,0);
  mesh(g,new T.CylinderGeometry(.13,.13,.02,10),tin,0,.01,0);
  mesh(g,new T.TorusGeometry(.17,.012,4,10),tin,0,.26,0,[PI/2,0,0]);
  var wm=new T.MeshBasicMaterial({color:0x4a7aa8}),wt=mesh(g,new T.CylinderGeometry(.15,.15,.01,10),wm,0,.1,0);
  var dm=new T.MeshBasicMaterial({color:0x9ec4ee,transparent:true,opacity:.8}),dg=new T.SphereGeometry(.014,5,4),ds=[];
  for(var i=0;i<2;i++)ds.push(mesh(g,dg,dm,0,2,0));
  var rm=new T.MeshBasicMaterial({color:0xcfe4ff,transparent:true,opacity:.6,depthWrite:false,side:T.DoubleSide}),rg=new T.RingGeometry(.9,1,12),rs=[];
  for(var i=0;i<2;i++){var r=mesh(g,rg,rm,0,.112,0,[-PI/2,0,0]);r.visible=false;rs.push(r);}
  mesh(g,new T.BoxGeometry(.06,.025,.03),M(0x1a1008,.9),0,2.16,0);
  var k0=0;
  C.items.a53_leak=function(){k0=now()+2800;C.sfx('chat');C.toast('💧 מישהו שכח לתקן את הגג. הטיפות מתגברות והדלי מצלצל כמו כלי נגינה עצבני. מרחוק אפשר לשמוע רעם עמום, אבל אפשר להירגע: זה רק גג ישן ולא סוף העולם.');[0,.18,.36,.55,.7,.9].forEach(function(d){tone(1200+Math.random()*400,.1,'sine',.025,d);});tone(70,1.4,'sawtooth',.04,.9);};
  hit('a53_leak',-0.85,.4,-36.7,.42);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/2800),sp=q>0?1.6:.45;
    for(var i=0;i<2;i++){var p=((t*sp+i*.5)%1),y=2.14-p*p*2.0;ds[i].position.y=y;ds[i].visible=p<.97;
      var rq=((t*sp+i*.5)%1);
      var u=(rq<.4)?rq/.4:1;var r=rs[i];r.visible=rq<.4;var sc=.03+u*.14;r.scale.set(sc,sc,sc);}
    });
  feat('leak','attic_hall');
})();

/* 3. האולם הישן: ורד בצנצנת זכוכית עם עלי כותרת נושרים */
(function(){
  var g=grp(-2.0,0,-44.8,0);
  mesh(g,new T.CylinderGeometry(.2,.22,.5,10),M(0x5a3a22,.85),0,.25,0);
  mesh(g,new T.CylinderGeometry(.19,.19,.03,10),M(0x3a2414,.85),0,.51,0);
  var jar=mesh(g,new T.CylinderGeometry(.13,.13,.42,10,1,true),new T.MeshStandardMaterial({color:0xcfe8ff,transparent:true,opacity:.25,roughness:.1,side:T.DoubleSide,depthWrite:false}),0,.74,0);
  mesh(g,new T.SphereGeometry(.13,10,6,0,PI*2,0,PI/2),jar.material,0,.95,0);
  mesh(g,new T.CylinderGeometry(.008,.008,.3,4),M(0x2a6a2a,.8),0,.69,0);
  var rm=M(0xc01838,.6),bl=new T.Group();bl.position.set(0,.86,0);g.add(bl);
  mesh(bl,new T.SphereGeometry(.05,8,6),rm,0,0,0);
  mesh(bl,new T.SphereGeometry(.035,6,5),M(0xe02848,.6),0,.03,0);
  mesh(g,new T.ConeGeometry(.02,.05,4),M(0x2a6a2a,.8),.03,.74,0,[0,0,-1.2]);
  var pg=new T.SphereGeometry(.02,5,4),pm=M(0xd01c40,.7),pet=mesh(g,pg,pm,.03,.8,0);pet.scale.set(1.5,.3,1);
  var gw=new T.MeshBasicMaterial({color:0xff6a8a,transparent:true,opacity:0,depthWrite:false}),glow=mesh(g,new T.SphereGeometry(.12,8,6),gw,0,.86,0);
  var k0=0;
  C.items.a53_rose=function(){k0=now()+3200;C.sfx('chat');C.toast('🌹 הורד זוהר בוורוד לרגע ועלה כותרת נוסף נושר אל השולחן. הוא נראה אותו דבר כמו לפני שנים, וזה כנראה בכלל לא פלא אלא פשוט צנצנת טובה.');tone(784,.6,'sine',.025);tone(988,.8,'sine',.02,.25);tone(1175,1,'sine',.015,.5);};
  hit('a53_rose',-2.0,.8,-44.8,.4);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/3200),sp=q>0?.5:.12,p=(t*sp)%1;
    pet.position.set(.03+Math.sin(p*7)*.03,.8-p*.28,Math.cos(p*7)*.03);pet.rotation.z=p*9;pet.visible=p<.97;
    gw.opacity=q>0?.25*Math.min(1,q*2):0;bl.scale.setScalar(1+(q>0?.06*Math.sin(t*5):0));});
  feat('rose','attic_main');
})();

/* 4. הול: חילזון זוחל לאט על קרש עם עלה חסה */
(function(){
  var g=grp(1.6,0,-37.2,.2);
  mesh(g,new T.BoxGeometry(.7,.04,.24),M(0x6b4a2a,.9),0,.02,0);
  mesh(g,new T.BoxGeometry(.2,.01,.14),M(0x4a9a3a,.8),.22,.045,.02,[0,.4,0]);
  var sn=new T.Group();sn.position.set(0,.04,0);g.add(sn);
  var bd=M(0xc8b080,.9),sh=M(0x9a5a2a,.6);
  var body=mesh(sn,new T.SphereGeometry(.06,8,6),bd,0,.025,0);body.scale.set(2.4,.4,.8);
  var hd=new T.Group();hd.position.set(.13,.04,0);sn.add(hd);
  mesh(hd,new T.SphereGeometry(.03,6,5),bd,0,0,0);
  var es=[-1,1].map(function(s){var e=mesh(hd,new T.CylinderGeometry(.004,.004,.07,4),bd,.015,.045,s*.015);mesh(e,new T.SphereGeometry(.009,5,4),M(0x222222,.5),0,.04,0);return e;});
  var shell=mesh(sn,new T.TorusGeometry(.04,.018,5,10),sh,-.03,.085,0);
  mesh(shell,new T.SphereGeometry(.035,6,5),sh,0,0,0);
  var k0=0;
  C.items.a53_snail=function(){k0=now()+3000;C.sfx('chat');C.toast('🐌 החילזון מכווץ את הקרניים ונעלם לתוך הקונכייה. כעבור רגע הוא מציץ החוצה, מופתע שעדיין אתם כאן. הוא יתקדם לעלה החסה, בסוף.');tone(300,.12,'sine',.02);tone(200,.18,'sine',.02,.12);};
  hit('a53_snail',1.6,.15,-37.2,.35);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/3000),h=q>2.4?(q-2.4)/.6:(q>.6?0:1-q/.6);if(q<=0)h=1;
    var ex=q>0&&q<2.6?Math.min(1,Math.min(q,2.6-q)*3):0;ex=q>0?Math.max(0,Math.min(1,(q>2.7?(3-q)*3:q<.4?q/.4:1))):0;
    var pr=(Math.sin(t*.12)+1)/2;sn.position.x=-.22+pr*.38;
    var s=1-ex*.85;hd.scale.setScalar(Math.max(.15,s));es.forEach(function(e,i){e.rotation.z=Math.sin(t*1.5+i)*.25;e.scale.y=Math.max(.1,1-ex);});
    body.scale.x=2.4-ex*1.0;});
  feat('snail','attic_hall');
})();
}catch(e){console.warn('r53_attic',e);}
});
