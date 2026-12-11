addWing('r67_floor2',function(C){
  /* ריצה 67: קומה שנייה. שני משחקים (גלריית האבות, חדר השינה) וחמישה חפצים. */
  var T=C.THREE,PI=Math.PI,Y0=3.6;
  C.roomGames=C.roomGames||{};C.feat=C.feat||{};
  function ERR(k,e){try{console.error('r67_floor2 '+k,e);}catch(x){}}
  function F(k,room){C.feat['floor2_r67_'+k]=room;C.feats=C.feats||[];C.feats.push('r67:floor2:'+k);}
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,10),gS=new T.SphereGeometry(1,8,6),gK=new T.ConeGeometry(1,1,10);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.userData.r67=1;o.scale.set(sx,sy,sz);o.position.set(x,y,z);o.castShadow=o.receiveShadow=false;p.add(o);return o;}
  var grps=[];function gp(x,y,z,ry){var g=new T.Group();g.visible=false;grps.push(g);g.position.set(x,Y0+y,z);g.rotation.y=ry||0;C.scene.add(g);return g;}
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  var hits=[];
  function ihit(it,x,y,z,r){var h;C.atY(Y0,function(){h=C.mkHit(it,x,y,z,r);});h.material.visible=false;hits.push(h);return h;}
  function item(key,x,y,z,r,msgs,fn){C.items[key]=function(){say(key,msgs);C.sfx('pick');if(fn)fn();};ihit(key,x,y,z,r);}
  function snd(a,b,d,ty){try{if(typeof tone==='function'){tone(a,d||.12,ty||'sine',.05,0);if(b)tone(b,d||.12,ty||'sine',.04,.09);}}catch(e){}}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';
  function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
  function rnd(n){return Math.floor(Math.random()*n);}
  function variant(id,slug,fn){var old=C.roomGames[id],last=null,cur=null;
    var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(clearTimeout);}last=g;
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
      g.fin=function(f,ms){if(g.fast)f();else g.later(f,ms);};
      g.later=function(f,ms){var t=setTimeout(function(){if(!g.dead)f();},ms);g.tm.push(t);};
      if(old&&!C.r67force&&Math.random()<.5){cur=old;return old(box,done);}
      cur=null;fn(box,g);};
    nf.roomId=id;nf.isR14=true;nf.isR67=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
    C.roomGames[id]=nf;(C.r67games=C.r67games||{})[id]=nf;F('game_'+slug,id);}
  /* מונפש רק כשהשחקן בקומה השנייה */
  var on2=false,anims=[],lastT=0;
  var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
  trk.onBeforeRender=function(rd,sc,cam){var n2=cam.position.y>4.5&&cam.position.y<6.5&&cam.position.z<-15.5&&cam.position.z>-35;if(n2!==on2){on2=n2;for(var i=0;i<grps.length;i++)grps[i].visible=n2;}};
  C.winAnim.push(function(t){var dt=Math.min(.1,Math.max(0,t-lastT));lastT=t;if(!on2)return;for(var i=0;i<anims.length;i++)anims[i](t,dt);});


  /* ===== משחקים ===== */
  /* גלריית האבות: פרשי השחמט, החלפת מקומות בלוח 3x3 */
  try{variant('f2_hall','knightswap',function(box,g){
    head(box,'♞ פרשי השחמט','שני הפרשים הלבנים עומדים למעלה והשחורים למטה. החליפו ביניהם: הלבנים למטה והשחורים למעלה. פרש זז כמו בשחמט (שני צעדים ועוד צעד), רק למשבצת ריקה. המשבצת האמצעית אסורה.');
    var K={0:[5,7],1:[6,8],2:[3,7],3:[2,8],5:[0,6],6:[1,5],7:[0,2],8:[1,3],4:[]};
    var st=[1,0,1,0,0,0,2,0,2],goal=[2,0,2,0,0,0,1,0,1],sel=-1,mv=0,bs=[];
    var grid=el('div','display:grid;grid-template-columns:repeat(3,76px);gap:6px;justify-content:center;margin:8px 0;direction:ltr',null,box);
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff',null,box);
    var rb=el('button',BTN+'padding:0 14px;font-size:15px;margin:6px auto;display:block','↺ מההתחלה',box);
    function done(s){for(var i=0;i<9;i++)if(s[i]!==goal[i])return false;return true;}
    function paint(chk){for(var i=0;i<9;i++){var b=bs[i],v=st[i];b.textContent=i===4?'✖':v===1?'♘':v===2?'♞':'';b.style.color=v===1?'#fff':v===2?'#222':'#555';
        b.style.background=i===sel?'rgba(240,190,60,.5)':v===1?'rgba(200,215,240,.35)':v===2?'rgba(240,190,60,.35)':(i===4?'rgba(0,0,0,.35)':'rgba(255,255,255,.1)');b.style.textShadow=v===2?'0 0 3px #fff':'none';}
      info.textContent='מהלכים: '+mv;
      if(chk&&done(st)){C.sfx('ok');g.fin(function(){g.win('הפרשים החליפו מקומות. הארגז נפתח.');},500);}}
    function tap(i){if(g.dead)return;if(st[i]){sel=sel===i?-1:i;snd(300,0,.05);paint(false);return;}
      if(sel>=0&&K[sel].indexOf(i)>=0&&!st[i]){st[i]=st[sel];st[sel]=0;sel=-1;mv++;snd(380,0,.06);paint(true);}else if(i!==4||sel>=0){C.sfx('bad');}}
    for(var i0=0;i0<9;i0++)(function(i){var b=el('button',BTN+'width:76px;height:76px;font-size:46px;line-height:1',null,grid);bs.push(b);b.onclick=function(){tap(i);};})(i0);
    rb.onclick=function(){if(g.dead)return;st=[1,0,1,0,0,0,2,0,2];sel=-1;mv=0;paint(false);};
    paint(false);
    g.solve=function(){g.fast=true;var seen={},q=[[st.slice(),[]]];seen[st.join('')]=1;
      while(q.length){var c=q.shift(),s=c[0];if(done(s)){st=s;mv=c[1].length;paint(true);return;}
        for(var a=0;a<9;a++)if(s[a])for(var k=0;k<K[a].length;k++){var t=K[a][k];if(s[t])continue;var n=s.slice();n[t]=n[a];n[a]=0;var key=n.join('');if(seen[key])continue;seen[key]=1;q.push([n,c[1].concat(1)]);}}};
  });}catch(e){ERR('knightswap',e);}
  /* סדנה: ארגזי הבדים, סוקובן קטן */
  try{variant('f2_work','fabricbox',function(box,g){
    head(box,'📦 ארגזי הבדים','דחפו כל גליל בד אל עיגול על הרצפה. אפשר רק לדחוף, לא למשוך, ולא שני גלילים יחד. נתקעתם? לחצו על התחלה מחדש.');
    var LV=[['#######','#@ $ .#','# $  .#','#######'],['#######','#  .  #','# $$@ #','#  .  #','#######'],['#######','#.  # #','# $$  #','#.  @ #','#######'],['#######','# .   #','#  $# #','#@ $. #','#######']];
    var li=rnd(LV.length),L=LV[li],H=L.length,W=L[0].length,wall=[],goal=[],bx=[],p=0,mv=0,hist=[],bs=[],x,y;
    for(y=0;y<H;y++)for(x=0;x<W;x++){var c=L[y].charAt(x)||' ';wall[y*W+x]=c==='#';goal[y*W+x]=c==='.';}
    function init(){bx=[];for(var y=0;y<H;y++)for(var x=0;x<W;x++){var c=L[y].charAt(x);if(c==='$')bx.push(y*W+x);if(c==='@')p=y*W+x;}mv=0;hist=[];}
    var D=[-1,1,-W,W];
    var grid=el('div','display:grid;grid-template-columns:repeat('+W+',40px);gap:2px;justify-content:center;margin:8px 0;direction:ltr',null,box);
    var info=el('div','text-align:center;font-size:15px;min-height:22px;color:#bfe3ff',null,box);
    var pad=el('div','display:grid;grid-template-columns:repeat(3,56px);gap:6px;justify-content:center;margin:8px 0;direction:ltr',null,box);
    function step(d,pp,bb){var np=pp+D[d];if(d<2&&Math.floor(np/W)!==Math.floor(pp/W))return null;if(wall[np])return null;var bi=bb.indexOf(np),nb=bb;
      if(bi>=0){var t=np+D[d];if(d<2&&Math.floor(t/W)!==Math.floor(np/W))return null;if(wall[t]||bb.indexOf(t)>=0)return null;nb=bb.slice();nb[bi]=t;}return [np,nb];}
    function win(){return bx.every(function(b){return goal[b];});}
    function paint(chk){for(var i=0;i<W*H;i++){var b=bs[i];if(wall[i]){b.textContent='🧱';b.style.background='rgba(120,70,40,.5)';continue;}
        b.textContent=i===p?'🧵':bx.indexOf(i)>=0?'🧶':goal[i]?'⭕':'';b.style.background=bx.indexOf(i)>=0&&goal[i]?'rgba(120,220,120,.4)':'rgba(255,255,255,.1)';}
      info.textContent='מהלכים: '+mv;
      if(chk&&win()){C.sfx('ok');g.fin(function(){g.win('כל הגלילים במקומם. הארגז נפתח.');},500);}}
    function mov(d){if(g.dead)return;var r=step(d,p,bx);if(!r){C.sfx('bad');return;}hist.push([p,bx]);p=r[0];bx=r[1];mv++;snd(260+mv%5*20,0,.04);paint(true);}
    for(var i0=0;i0<W*H;i0++){var b0=el('div',BTN+'width:40px;height:40px;min-height:40px;min-width:40px;font-size:24px;display:flex;align-items:center;justify-content:center;cursor:default;border-radius:6px',null,grid);bs.push(b0);}
    [['',-1],['▲',2],['',-1],['◀',0],['▼',3],['▶',1]].forEach(function(a){if(a[1]<0){el('div',null,null,pad);return;}var b=el('button',BTN+'width:56px;height:56px',a[0],pad);b.onclick=function(){mov(a[1]);};});
    var row=el('div','display:flex;gap:10px;justify-content:center;margin-top:4px',null,box);
    var ub=el('button',BTN+'padding:0 14px;font-size:15px','↶ צעד אחורה',row),rb=el('button',BTN+'padding:0 14px;font-size:15px','↺ מההתחלה',row);
    ub.onclick=function(){if(g.dead||!hist.length)return;var h=hist.pop();p=h[0];bx=h[1];mv--;paint(false);};
    rb.onclick=function(){if(g.dead)return;init();paint(false);};
    init();paint(false);
    g.solve=function(){g.fast=true;var seen={},q=[[p,bx,null]],k0=p+'|'+bx.slice().sort().join(','),e;seen[k0]=1;
      while(q.length){var c=q.shift();if(c[1].every(function(b){return goal[b];})){p=c[0];bx=c[1];paint(true);return;}
        for(var d=0;d<4;d++){var r=step(d,c[0],c[1]);if(!r)continue;var k=r[0]+'|'+r[1].slice().sort().join(',');if(seen[k])continue;seen[k]=1;q.push([r[0],r[1]]);}}};
  });}catch(e){ERR('fabricbox',e);}

  /* ===== חפצים ===== */
  /* אמבטיה: קערת דג זהב */
  try{var o1=gp(-4.4,0,-24.9,0),fish=new T.Group(),fish2=new T.Group(),gl=sm(0xbfe8ff,.1,.1);
    gl=new T.MeshStandardMaterial({color:0xcfeeff,roughness:.1,transparent:true,opacity:.4,depthWrite:false});
    var og=sm(0xff7a1a,.5,0,0x401800);
    ad(o1,gC,sm(0x7a5a2a,.7),.17,.55,.17,0,.275,0);ad(o1,gC,sm(0x4a3220,.7),.2,.04,.2,0,.02,0);
    ad(o1,gC,sm(0x3a7aa0,.4,0,0x0a2030),.15,.01,.15,0,.72,0);
    ad(o1,gS,gl,.2,.19,.2,0,.72,0);ad(o1,gS,sm(0xcdb88a,.9),.1,.012,.1,0,.57,0);
    ad(o1,gK,sm(0x2f9a4a,.8),.015,.12,.015,.05,.64,.03);ad(o1,gK,sm(0x2f9a4a,.8),.015,.09,.015,-.06,.63,-.04);
    function mkf(f,c){f.position.set(0,.72,0);o1.add(f);ad(f,gS,c,.055,.032,.022,0,0,0);var t=ad(f,gK,c,.03,.055,.012,-.06,0,0);t.rotation.z=1.57;}
    mkf(fish,og);mkf(fish2,sm(0xffd24a,.5,0,0x403000));
    var fc=0;
    anims.push(function(t,dt){fc=Math.max(0,fc-dt);var s=fc>0?3:1,a=t*.8*s;fish.position.set(Math.cos(a)*.1,.72+Math.sin(t*1.3)*.015,Math.sin(a)*.1);fish.rotation.y=-a;
      var b=-t*.6*s+2;fish2.position.set(Math.cos(b)*.07,.7+Math.sin(t*1.1)*.02,Math.sin(b)*.07);fish2.rotation.y=-b+3.14;});
    item('f67_goldfish',-4.4,.7,-24.9,.5,['קערת דג זהב 🐠 על כן עץ. שני דגים וחצי רעיון.','הדג הכתום מקיף את הקערה. הוא כבר ראה הכול.','"בלוּ בלוּ," הוא אומר. אין לו מה להוסיף.'],function(){fc=2;snd(660,880,.08,'sine');});
    F('goldfish','f2_bath');}catch(e){ERR('goldfish',e);}
  /* גלריית האבות: ארנב ממולא על פוף */
  try{var o2=gp(2.2,0,-21.1,-1.2),bn=new T.Group(),eL=new T.Group(),eR=new T.Group(),bw=sm(0xe9e2d4,.95),bp=sm(0xf0b8c0,.9),pf=sm(0x7a2a3a,.9);
    ad(o2,gC,pf,.24,.3,.24,0,.15,0);ad(o2,gC,sm(0xc9a24a,.5,.6),.245,.02,.245,0,.3,0);
    o2.add(bn);bn.position.set(0,.3,0);
    ad(bn,gS,bw,.11,.11,.1,0,.11,0);ad(bn,gS,bw,.07,.07,.07,.08,.24,0);ad(bn,gS,bw,.04,.04,.04,-.1,.07,0);
    ad(bn,gS,sm(0x2a1a1a,.4),.01,.01,.01,.145,.26,.03);ad(bn,gS,sm(0x2a1a1a,.4),.01,.01,.01,.145,.26,-.03);ad(bn,gS,bp,.012,.012,.012,.15,.235,0);
    bn.add(eL);bn.add(eR);eL.position.set(.07,.3,.025);eR.position.set(.07,.3,-.025);
    ad(eL,gS,bw,.018,.07,.012,0,.06,0);ad(eL,gS,bp,.01,.05,.008,0,.06,.004);ad(eR,gS,bw,.018,.07,.012,0,.06,0);ad(eR,gS,bp,.01,.05,.008,0,.06,-.004);
    var bh=0;
    anims.push(function(t,dt){bh=Math.max(0,bh-dt);var tw=Math.sin(t*.7)>.93?1:0,u=bh>0?Math.abs(Math.sin(bh*7))*.12:0;bn.position.y=.3+u;
      eL.rotation.z=-.15+(tw?Math.sin(t*30)*.2:0)+(bh>0?.3:0);eR.rotation.z=-.15+(tw?-Math.sin(t*30)*.2:0)+(bh>0?.3:0);bn.scale.y=1+Math.sin(t*1.6)*.015;});
    item('f67_bunny',2.2,.5,-21.1,.45,['ארנב ממולא 🐰 על פוף קטיפה. האוזניים שלו מקשיבות לכל מה שנאמר בגלריה.','הוא קפץ קצת. אפשר להבין אותו, זה ערב חג.','"יש כאן גזר?" הוא שואל. אף אחד לא מבין לאן הוא מכוון.'],function(){bh=1.2;snd(520,620,.08,'triangle');});
    F('bunny','f2_hall');}catch(e){ERR('bunny',e);}
  /* חדר השינה: חילזון על גזע מכוסה טחב */
  try{var o3=gp(-5.4,0,-16.75,0),sn=new T.Group(),eyeL=null,eyeR=null,shell=null;
    ad(o3,gC,sm(0x5a3d22,.9),.09,.5,.09,0,.09,0).rotation.z=1.5708;
    ad(o3,gS,sm(0x4a7a30,.95),.2,.04,.07,.0,.17,.0);
    o3.add(sn);sn.position.set(-.2,.2,0);
    ad(sn,gS,sm(0xb8a070,.8),.07,.025,.03,0,0,0);
    shell=ad(sn,gS,sm(0x9a5a2a,.7),.04,.04,.03,-.015,.045,0);
    eyeL=ad(sn,gC,sm(0xb8a070,.8),.004,.04,.004,.06,.03,.01);eyeR=ad(sn,gC,sm(0xb8a070,.8),.004,.04,.004,.065,.03,-.01);
    var sh=0;
    anims.push(function(t,dt){sh=Math.max(0,sh-dt);var u=(Math.sin(t*.15)*.5+.5),k=sh>0?.15:1;sn.position.x=-.2+u*.4;sn.rotation.y=Math.cos(t*.15)>0?0:PI;sn.position.z=0;
      eyeL.scale.y=eyeR.scale.y=.04*k*(1+Math.sin(t*2)*.05);shell.rotation.z=sh>0?Math.sin(t*20)*.25:0;});
    item('f67_snail',-5.4,.35,-16.75,.5,['חילזון 🐌 על גזע ישן. הוא בדרך לשום מקום, בקצב שלו.','הוא הכניס את הקרניים. לא מתאים לו עכשיו.','"פעם הגעתי לגזע השני," הוא מספר. "היה שווה."'],function(){sh=1.5;snd(250,180,.1,'triangle');});
    F('snail','f2_master');}catch(e){ERR('snail',e);}
});
