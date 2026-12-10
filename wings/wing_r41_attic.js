/* wing_r41_attic: ריצה 41 - עליית הגג. 2 משחקי חדר (attic_store, attic_roof) + 4 עצמים. */
addWing('r41_attic', function(C){
try{
var T=C.THREE,FY=7.2;
C.feat=C.feat||[];
function reg(k,room){C.feat['attic_r41_'+k]=room;}
var G=new T.Group();G.position.set(0,FY,0);C.scene.add(G);G.visible=false;
var HITS=[],ANI=[];
function hit(item,x,y,z,r){var h;C.atY(FY,function(){h=C.mkHit(item,x,y,z,r);});h.visible=false;HITS.push(h);return h;}
var MC={};function M(c,r){var k=c+'_'+r;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:c,roughness:r==null?.85:r}));}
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
function game(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var f=function(box,done){if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}
    var g=last={dead:false,won:false,tm:[]};
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r41force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  f.roomId=id;f.isR41=true;f.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=f;(C.r41games=C.r41games||{})[id]=f;C.feats=C.feats||[];C.feats.push('r41:attic:'+key);reg(key,id);
}
function feat(k,room){C.feats=C.feats||[];C.feats.push('r41:attic:'+k);reg(k,room);}
function bx(g,w,h,d,m,x,y,z){return mesh(g,new T.BoxGeometry(w,h,d),m,x,y,z);}

/* 1. המחסן: סדרת המדפים - משלימים את המספר החסר בסדרה */
game('attic_store','series',function(box,g){
  head(box,'🔢 סדרת המדפים','על מדפי המחסן מסודרות קופסאות ממוספרות, אבל אחת נפלה. מצאו את הכלל ובחרו את המספר החסר. צריך 3 תשובות נכונות ברצף.');
  var stat=el('div','text-align:center;font-size:14px;color:#bfe3ff;min-height:20px',null,box);
  var row=el('div','direction:ltr;display:flex;justify-content:center;gap:5px;flex-wrap:wrap;margin:8px 0',null,box);
  var opts=el('div','direction:ltr;display:grid;grid-template-columns:repeat(2,1fr);gap:8px;max-width:260px;margin:8px auto',null,box);
  var ok=0,ans=0;
  function R(a,b){return a+Math.floor(Math.random()*(b-a+1));}
  function make(){var s=[],t=R(0,2),a=R(2,9),d=R(2,5),i;
    if(t===0){for(i=0;i<6;i++)s.push(a+d*i);}
    else if(t===1){d=R(2,3);a=R(1,3);for(i=0;i<6;i++)s.push(a*Math.pow(d,i));}
    else{d=R(1,3);a=R(1,4);for(i=0;i<6;i++)s.push(a+d*i*(i+1)/2);}
    return s;}
  function round(){row.textContent='';opts.textContent='';var s=make(),h=R(2,4);ans=s[h];
    s.forEach(function(v,i){var c=el('div','min-width:42px;height:46px;line-height:46px;border-radius:8px;text-align:center;font-size:18px;font-weight:bold;background:'+(i===h?'#7a3a1a':'#16244a')+';border:2px solid rgba(255,255,255,.25)',i===h?'?':String(v),row);});
    var o=[ans];while(o.length<4){var w=ans+R(-6,6);if(w>0&&o.indexOf(w)<0)o.push(w);}
    o.sort(function(){return Math.random()-.5;});
    o.forEach(function(v){var b=el('button',BT+'height:54px;font-size:20px;background:#16244a',String(v),opts);b.onclick=function(){pick(v);};});
    stat.textContent='נכון ברצף: '+ok+'/3';}
  function pick(v){if(g.won)return;
    if(v===ans){ok++;C.sfx('ok');if(ok>=3){g.win('שלוש סדרות הושלמו! המדפים מסודרים והקופסה האחרונה נפתחת.');return;}}
    else{ok=0;C.sfx('bad');}
    round();}
  round();
  g.solve=function(){ok=2;pick(ans);};
});

/* 2. הגג: ספירת כוכבים - כוכבים מהבהבים לרגע, סופרים אותם */
game('attic_roof','starcount',function(box,g){
  head(box,'🌠 ספירת כוכבים','כוכבים נדלקים בשמיים לשנייה אחת בלבד. ספרו כמה היו ובחרו את המספר הנכון. צריך 3 תשובות נכונות ברצף.');
  var stat=el('div','text-align:center;font-size:14px;color:#bfe3ff;min-height:20px',null,box);
  var sky=el('div','position:relative;direction:ltr;height:130px;max-width:300px;margin:8px auto;border-radius:12px;background:#0a1030;border:2px solid rgba(255,255,255,.25);overflow:hidden',null,box);
  var opts=el('div','direction:ltr;display:grid;grid-template-columns:repeat(4,1fr);gap:8px;max-width:300px;margin:8px auto',null,box);
  var ok=0,n=0,busy=true;
  function round(){sky.textContent='';opts.textContent='';busy=true;n=3+Math.floor(Math.random()*5);stat.textContent='נכון ברצף: '+ok+'/3 · תתכוננו...';
    g.tm.push(setTimeout(function(){if(g.dead)return;stat.textContent='סופרים!';
      for(var i=0;i<n;i++){var s=el('div','position:absolute;font-size:20px;line-height:1','⭐',sky);s.style.left=(4+(i%4)*24+Math.random()*10)+'%';s.style.top=(6+Math.floor(i/4)*44+Math.random()*18)+'%';}
      tone(900,.1,'sine',.04);
      g.tm.push(setTimeout(function(){sky.textContent='';stat.textContent='כמה כוכבים היו?';busy=false;
        for(var v=2;v<=9;v++)(function(v){var b=el('button',BT+'height:48px;font-size:20px;background:#16244a',String(v),opts);b.onclick=function(){pick(v);};})(v);},1000));},900));}
  function pick(v){if(busy||g.won)return;busy=true;
    if(v===n){ok++;C.sfx('ok');if(ok>=3){g.win('שלוש ספירות מדויקות! הכוכבים מאירים את הגג.');return;}}
    else{ok=0;C.sfx('bad');stat.textContent='היו '+n+'. מתחילים מחדש.';}
    g.tm.push(setTimeout(round,900));}
  round();
  g.solve=function(){ok=3;g.win('שלוש ספירות מדויקות! הכוכבים מאירים את הגג.');};
});

/* 3. אולם החנוכה: ארנבון צעצוע מתופף */
(function(){
  var g=grp(-2.0,0,-41.2,.5),rd=M(0xb03030,.7),fr=M(0xe8e0d8,.8),wd=M(0x6a4a2a,.8);
  mesh(g,new T.CylinderGeometry(.14,.14,.2,10),rd,0,.1,0);
  mesh(g,new T.CylinderGeometry(.145,.145,.03,10),M(0xf0e8d0,.6),0,.21,0);
  var bd=mesh(g,new T.SphereGeometry(.09,7,6),fr,0,.36,-.1);bd.scale.set(1,1.2,.9);
  mesh(g,new T.SphereGeometry(.06,7,6),fr,0,.5,-.1);
  var ea=new T.CylinderGeometry(.012,.018,.13,5);mesh(g,ea,fr,-.025,.62,-.1);mesh(g,ea,fr,.025,.62,-.1);
  var ag=new T.CylinderGeometry(.012,.012,.15,4),L=new T.Group(),Rr=new T.Group();
  L.position.set(-.09,.4,-.05);Rr.position.set(.09,.4,-.05);g.add(L);g.add(Rr);
  [L,Rr].forEach(function(a){var m=mesh(a,ag,fr,0,-.06,.05);m.rotation.x=-1.1;mesh(a,new T.CylinderGeometry(.006,.006,.12,3),wd,0,-.1,.12).rotation.x=-1.1;});
  var k0=0;
  C.items.a41_drummer=function(){k0=now()+2600;C.sfx('chat');C.toast('🥁 ארנבון צעצוע מתופף על תוף קטן. הוא מתעקש שזה קצב חנוכה מסורתי, אבל הוא ממש לא בטוח באיזה חג.');tone(180,.08,'square',.04);tone(180,.08,'square',.04,.2);tone(240,.08,'square',.04,.4);};
  hit('a41_drummer',-2.0,.4,-41.2,.45);
  ANI.push(function(t){var q=k0>now()?4:.6;L.rotation.x=Math.max(0,Math.sin(t*6*q))*.5;Rr.rotation.x=Math.max(0,Math.sin(t*6*q+Math.PI))*.5;});
  feat('drummer','attic_main');
})();

/* 4. המחסן: גלובוס עתיק על סטנד */
(function(){
  var g=grp(-6.2,0,-44.9,0),br=M(0x8a6a2a,.4,.6);
  mesh(g,new T.CylinderGeometry(.14,.18,.04,8),br,0,.02,0);
  mesh(g,new T.CylinderGeometry(.015,.015,.5,5),br,0,.28,0);
  var gl=new T.Group();gl.position.set(0,.65,0);gl.rotation.z=.4;g.add(gl);
  mesh(gl,new T.SphereGeometry(.17,12,9),M(0x3a6a9a,.7),0,0,0);
  var ln=M(0xc8b070,.7),la=new T.SphereGeometry(.05,6,5);
  mesh(gl,la,ln,.1,.07,.1).scale.set(1.4,1,.9);mesh(gl,la,ln,-.08,-.04,.13).scale.set(1,1.3,.8);mesh(gl,la,ln,-.1,.08,-.1);
  mesh(gl,new T.TorusGeometry(.19,.01,4,16),br,0,0,0,[0,Math.PI/2,0]);
  var k0=0,lt=0,sp=0;
  C.items.a41_globe=function(){k0=now()+2800;C.sfx('chat');C.toast('🌍 גלובוס עתיק מסתובב בחריקה. על המפה עדיין כתוב "כאן יש דרקונים", וליד זה מישהו הוסיף בעט: "וגם סופגניות".');tone(330,.15,'triangle',.03);tone(392,.15,'triangle',.03,.15);};
  hit('a41_globe',-6.2,.65,-44.9,.4);
  ANI.push(function(t){var dt=Math.min(.1,Math.abs(t-lt));lt=t;var q=Math.max(0,(k0-now())/2800);sp+=dt*(.25+q*7);gl.rotation.y=sp;});
  feat('globe','attic_store');
})();

/* 5. הגניזה: שרשרת אורות מהבהבת */
(function(){
  var g=grp(7.4,0,-40.9,0),cols=[0xff5a4a,0xffd040,0x5ad0ff,0x8aff6a,0xff8ad0],bulbs=[];
  var gm=new T.SphereGeometry(.06,6,5),ms=cols.map(function(c){return new T.MeshBasicMaterial({color:c});});
  for(var i=0;i<9;i++){var x=-1.6+i*.4;bulbs.push(mesh(g,gm,ms[i%5],x,2.5-Math.sin(i/8*Math.PI)*.15,0));}
  mesh(g,new T.CylinderGeometry(.004,.004,3.4,3),B(0x222222),0,2.5,0,[0,0,Math.PI/2]);
  var k0=0;
  C.items.a41_lights=function(){k0=now()+2600;C.sfx('chat');C.toast('💡 שרשרת אורות צבעונית. היא מהבהבת בקצב משלה ומתעלמת מכל מי שמנסה לסנכרן אותה.');tone(880,.06,'sine',.03);tone(1100,.06,'sine',.03,.08);tone(1320,.08,'sine',.03,.16);};
  hit('a41_lights',7.4,2.4,-40.9,.6);
  ANI.push(function(t){var q=k0>now()?5:1;for(var i=0;i<bulbs.length;i++){var s=1+.45*Math.max(0,Math.sin(t*2*q-i*.7));bulbs[i].scale.setScalar(s);}});
  feat('lights','attic_genizah');
})();

/* 6. הגג: דחליל קטן עם יד מנופפת */
(function(){
  var g=grp(6.5,3,-51.3,.8),wd=M(0x6a4a2a,.9),cl=M(0x9a4a3a,.9),st=M(0xd8b860,.9);
  mesh(g,new T.CylinderGeometry(.025,.03,1.2,5),wd,0,.6,0);
  mesh(g,new T.BoxGeometry(.7,.04,.04),wd,0,.95,0);
  mesh(g,new T.CylinderGeometry(.1,.17,.45,7),cl,0,.8,0);
  mesh(g,new T.SphereGeometry(.09,7,6),M(0xe0c890,.8),0,1.2,0);
  mesh(g,new T.CylinderGeometry(.14,.14,.02,8),M(0x4a3a22,.8),0,1.28,0);
  mesh(g,new T.CylinderGeometry(.07,.09,.1,8),M(0x4a3a22,.8),0,1.34,0);
  var sg=new T.CylinderGeometry(.006,.006,.12,3);
  var ar=new T.Group();ar.position.set(.33,.95,0);g.add(ar);
  for(var i=0;i<4;i++)mesh(ar,sg,st,.04*(i-1.5),-.04,0,[0,0,.3*(i-1.5)]);
  mesh(g,sg,st,-.33,.9,0,[0,0,.3]);mesh(g,sg,st,-.35,.88,0,[0,0,-.3]);
  var k0=0;
  C.items.a41_scarecrow=function(){k0=now()+2600;C.sfx('chat');C.toast('🧑‍🌾 דחליל קטן על הגג מנופף לשלום. אין כאן ציפורים להבריח חוץ מעטלף אחד, והם הסכימו לא להפריע זה לזה.');tone(260,.1,'triangle',.03);tone(330,.12,'triangle',.03,.12);};
  hit('a41_scarecrow',6.5,4.0,-51.3,.5);
  ANI.push(function(t){var q=k0>now()?4:1;ar.rotation.z=.2+Math.sin(t*3*q)*.5*(q>1?1:.4);g.rotation.z=Math.sin(t*.7)*.02;});
  feat('scarecrow','attic_roof');
})();

}catch(e){console.warn('r41_attic',e);}
});
