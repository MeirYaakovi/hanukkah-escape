/* wing_r45_attic: ריצה 45 - עליית הגג. 2 משחקי חדר (attic_main מראת הדפוס, attic_loft ערימת הגפרורים) + 4 עצמים תלויים. */
addWing('r45_attic', function(C){
try{
var T=C.THREE,FY=7.2;
C.feat=C.feat||[];
function reg(k,room){C.feat['attic_r45_'+k]=room;}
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
    if(old&&!C.r45force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  f.roomId=id;f.isR45=true;f.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=f;(C.r45games=C.r45games||{})[id]=f;C.feats=C.feats||[];C.feats.push('r45:attic:'+key);reg(key,id);
}
function feat(k,room){C.feats=C.feats||[];C.feats.push('r45:attic:'+k);reg(k,room);}
function bx(g,w,h,d,m,x,y,z){return mesh(g,new T.BoxGeometry(w,h,d),m,x,y,z);}

/* 1. הראשי: מראת הדפוס - משכפלים דפוס מוּאר בתמונת מראה אופקית */
game('attic_main','mirror',function(box,g){
  head(box,'🪞 מראת הדפוס','דפוס של משבצות מוארות יופיע לרגע. סמנו את תמונת המראה שלו (שמאל וימין מתחלפים) ולחצו "בדקו". צריך 3 דפוסים.');
  var stat=el('div','text-align:center;font-size:14px;color:#bfe3ff;min-height:20px',null,box);
  var wrap=el('div','display:grid;grid-template-columns:repeat(3,1fr);gap:8px;direction:ltr;max-width:240px;margin:8px auto',null,box);
  var bt=[],pat=[],sel=[],lvl=0,busy=true,i;
  for(i=0;i<9;i++)(function(k){var b=el('button',BT+'height:54px;font-size:20px;background:#16244a',null,wrap);bt.push(b);b.onclick=function(){if(busy||g.won)return;sel[k]=!sel[k];C.sfx('pick');paint(false);};})(i);
  var ck=el('button',BT+'display:block;margin:6px auto;min-height:46px;min-width:140px;font-size:16px;background:#2a7a4a',null,box);ck.textContent='✅ בדקו';
  function mir(k){return Math.floor(k/3)*3+(2-k%3);}
  function paint(show){bt.forEach(function(b,k){var on=show?pat[k]:sel[k];b.style.background=on?(show?'#c08a20':'#2a4a8a'):'#16244a';b.textContent=on?'◆':'';});}
  function round(){var n=3+lvl,r;pat=[];sel=[];for(r=0;r<9;r++){pat.push(false);sel.push(false);}
    var a=[0,1,2,3,4,5,6,7,8].sort(function(){return Math.random()-.5;}).slice(0,n);a.forEach(function(k){pat[k]=true;});
    if(pat.every(function(v,k){return v===pat[mir(k)];})){pat[0]=!pat[0];}
    busy=true;paint(true);stat.textContent='דפוס '+(lvl+1)+'/3. זוכרים...';tone(500,.06,'sine',.03);
    g.tm.push(setTimeout(function(){if(g.dead)return;busy=false;paint(false);stat.textContent='עכשיו סמנו את תמונת המראה.';},1500+lvl*400));}
  ck.onclick=function(){if(busy||g.won)return;
    var ok=pat.every(function(v,k){return !!sel[mir(k)]===v;});
    if(ok){lvl++;busy=true;C.sfx('ok');if(lvl>=3){g.tm.push(setTimeout(function(){g.win('המראה השתקפה נכון שלוש פעמים! הארגז נפתח.');},400));return;}stat.textContent='נכון!';g.tm.push(setTimeout(round,800));}
    else{C.sfx('bad');stat.textContent='לא מדויק. הדפוס יוצג שוב.';busy=true;g.tm.push(setTimeout(round,900));}};
  round();
  g.solve=function(){lvl=3;g.win('המראה השתקפה נכון שלוש פעמים! הארגז נפתח.');};
});

/* 2. הלופט: ערימת הגפרורים - לוקחים 1 עד 3, מי שלוקח את האחרון מנצח */
game('attic_loft','matchpile',function(box,g){
  head(box,'🔥 ערימת הגפרורים','על השולחן 15 גפרורים. כל תור לוקחים 1, 2 או 3. מי שלוקח את האחרון מנצח. אתם מתחילים. הינשוף משחק חכם!');
  var stat=el('div','text-align:center;font-size:16px;color:#ffe9b0;min-height:24px',null,box);
  var pile=el('div','text-align:center;font-size:22px;line-height:1.4;min-height:60px;direction:ltr;word-break:break-all;margin:6px 4px',null,box);
  var row=el('div','display:flex;gap:8px;justify-content:center;margin:8px 0',null,box);
  var n=15,turn=true,bs=[1,2,3].map(function(k){var b=el('button',BT+'min-height:50px;min-width:80px;font-size:18px;background:#16244a',null,row);b.textContent='קחו '+k;b.onclick=function(){take(k);};return b;});
  function show(){pile.textContent=n>0?new Array(n+1).join('🕯️'):'—';stat.textContent=turn?('נותרו '+n+'. התור שלכם.'):'הינשוף חושב...';bs.forEach(function(b,k){b.style.opacity=(turn&&k<n)?1:.4;});}
  function reset(){n=15;turn=true;show();}
  function take(k){if(!turn||g.won||k>n)return;n-=k;C.sfx('pick');tone(400+n*20,.06,'triangle',.03);
    if(n===0){g.win('לקחתם את הגפרור האחרון! הינשוף מקבל את ההפסד בנימוס.');return;}
    turn=false;show();g.tm.push(setTimeout(function(){if(g.dead)return;var m=n%4||1+Math.floor(Math.random()*Math.min(3,n));m=Math.min(m,n);n-=m;tone(260,.1,'sine',.04);
      if(n===0){C.sfx('bad');stat.textContent='הינשוף לקח את האחרון. מתחילים מחדש.';turn=false;g.tm.push(setTimeout(reset,1100));return;}
      turn=true;show();},700));}
  show();
  g.solve=function(){g.win('לקחתם את הגפרור האחרון! הינשוף מקבל את ההפסד בנימוס.');};
});

/* 3. הלופט: ירח נייר תלוי */
(function(){
  var g=grp(-1.7,0,-49.6,0);
  mesh(g,new T.CylinderGeometry(.004,.004,.8,3),B(0x998866),0,2.8,0);
  var sh=new T.Shape();sh.absarc(0,0,.2,0,Math.PI*2,false);var hole=new T.Path();hole.absarc(.08,.03,.17,0,Math.PI*2,true);sh.holes.push(hole);
  var m=mesh(g,new T.ShapeGeometry(sh,12),new T.MeshBasicMaterial({color:0xfff2b8,side:T.DoubleSide}),0,2.2,0);
  var k0=0;
  C.items.a45_papermoon=function(){k0=now()+2400;C.sfx('chat');C.toast('🌙 ירח נייר תלוי על חוט. הוא מתנדנד כאילו הוא באמת נוסע מעל הגג.');tone(700,.1,'sine',.03);tone(880,.12,'sine',.03,.12);};
  hit('a45_papermoon',-1.7,2.2,-49.6,.45);
  ANI.push(function(t){var q=k0>now()?3:1;g.rotation.y=t*.5*q;m.rotation.z=Math.sin(t*.8*q)*.15;});
  feat('papermoon','attic_loft');
})();

/* 4. הסתר: מנסרה תלויה עם קשת */
(function(){
  var g=grp(-7.5,0,-49.2,0),cols=[0xff5050,0xffd040,0x50d070,0x50a0ff],bm=[];
  mesh(g,new T.CylinderGeometry(.004,.004,.7,3),B(0x998866),0,2.85,0);
  var pr=mesh(g,new T.CylinderGeometry(.1,.1,.26,3),new T.MeshStandardMaterial({color:0xbfe8ff,roughness:.1,transparent:true,opacity:.6}),0,2.4,0);
  var bg=new T.BoxGeometry(.012,.012,.5);
  for(var i=0;i<4;i++){var b=mesh(g,bg,B(cols[i]),0,2.4,0);b.position.set(0,2.4-i*.0,.0);bm.push(b);}
  var k0=0;
  C.items.a45_prism=function(){k0=now()+2400;C.sfx('chat');C.toast('🌈 מנסרת זכוכית תלויה. כשהשמש נכנסת היא מפזרת צבעים, וכשאין שמש היא סתם מתנדנדת בגאווה.');tone(600,.08,'sine',.03);tone(800,.08,'sine',.03,.1);tone(1000,.1,'sine',.03,.2);};
  hit('a45_prism',-7.5,2.4,-49.2,.45);
  ANI.push(function(t){var q=k0>now()?4:1;pr.rotation.y=t*.7*q;for(var i=0;i<4;i++){var a=t*.7*q+i*.5;bm[i].position.set(Math.cos(a)*.3,2.4+Math.sin(i+t*.5)*.03,Math.sin(a)*.3);bm[i].rotation.y=-a+Math.PI/2;}});
  feat('prism','attic_secret');
})();

/* 5. המסדרון: פנס נייר פועם */
(function(){
  var g=grp(1.8,0,-38.0,0);
  mesh(g,new T.CylinderGeometry(.004,.004,.5,3),B(0x998866),0,2.95,0);
  var lm=new T.MeshBasicMaterial({color:0xe05030});
  var l=mesh(g,new T.SphereGeometry(.14,8,6),lm,0,2.55,0);l.scale.set(1,1.2,1);
  mesh(g,new T.CylinderGeometry(.06,.06,.02,8),M(0xd0a030,.5),0,2.73,0);
  mesh(g,new T.CylinderGeometry(.06,.06,.02,8),M(0xd0a030,.5),0,2.37,0);
  var tg=new T.CylinderGeometry(.006,.003,.15,3),tm=B(0xd0a030),ta=[];
  for(var i=0;i<5;i++)mesh(g,tg,tm,(i-2)*.025,2.27,0);
  var k0=0,c0=new T.Color(0xe05030),c1=new T.Color(0xffa060);
  C.items.a45_lantern=function(){k0=now()+2400;C.sfx('chat');C.toast('🏮 פנס נייר אדום פועם בקצב איטי. הוא נשאר מהחגיגה הגדולה, ואף אחד לא מעז לכבות אותו.');tone(330,.1,'triangle',.03);tone(440,.1,'triangle',.03,.12);};
  hit('a45_lantern',1.8,2.5,-38.0,.4);
  ANI.push(function(t){var q=k0>now()?4:1,p=.5+.5*Math.sin(t*1.4*q);lm.color.copy(c0).lerp(c1,p);g.rotation.z=Math.sin(t*.6)*.05;});
  feat('lantern','attic_hall');
})();

/* 6. הגניזה: מכתב מרחף */
(function(){
  var g=grp(9.4,0,-38.6,0);
  mesh(g,new T.CylinderGeometry(.004,.004,.6,3),B(0x998866),0,2.9,0);
  var env=new T.Group();env.position.set(0,2.35,0);g.add(env);
  mesh(env,new T.BoxGeometry(.3,.2,.01),M(0xf0e6c8,.9),0,0,0);
  var fl=mesh(env,new T.ConeGeometry(.15,.1,3),M(0xe0d4b0,.9),0,.05,.008,[Math.PI,0,0]);fl.scale.set(1,1,.1);
  mesh(env,new T.CircleGeometry(.025,8),B(0xb02020),0,-.0,.012);
  var k0=0;
  C.items.a45_letter=function(){k0=now()+2400;C.sfx('chat');C.toast('✉️ מכתב סגור בחותמת שעווה אדומה מרחף באוויר. הכתובת מחוקה, והדואר עדיין מחפש אותה.');tone(500,.08,'sine',.03);tone(630,.1,'sine',.03,.1);};
  hit('a45_letter',9.4,2.35,-38.6,.4);
  ANI.push(function(t){var q=k0>now()?4:1;env.position.y=2.35+Math.sin(t*1.2*q)*.05;env.rotation.y=Math.sin(t*.7*q)*.5;env.rotation.z=Math.sin(t*.9*q)*.1;});
  feat('letter','attic_genizah');
})();

}catch(e){console.warn('r45_attic',e);}
});
