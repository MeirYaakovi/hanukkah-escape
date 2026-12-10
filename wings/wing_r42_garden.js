/* wing_r42_garden: 2 משחקי חדר (g_pond זיכרון ברווזים, g_veg השקיית ערוגות; CASTLE.r42force=true כופה) + 4 עצמים (כוורת, עז, ינשוף, חמניות). */
addWing('r42_garden', function(C){
try{
var T=C.THREE,PI=Math.PI,inG=false,hits=[],gt=0;
var grp=new T.Group();grp.visible=false;C.scene.add(grp);
function feat(id){(C.feats=C.feats||[]).push('r42:garden:'+id);}
var MC={};function M(c,r){var k=c+'_'+r;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:c,roughness:r==null?.85:r}));}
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
function F42(key,room){C.feat=C.feat||{};C.feat['garden_r42_'+key]=room;feat(key);}
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);});}last=g;
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);});done(why);};
    if(old&&!old.isR42&&!C.r42force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  nf.roomId=id;nf.isR42=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=nf;(C.r42games=C.r42games||{})[id]=nf;F42('game_'+key,id);
}


/* 1. g_pond: "ברווזים בסדר" - משחק זיכרון: חזרו על רצף הברווזים */
variant('g_pond','duckseq',function(box,g){
  var cols=['#c0392b','#2980b9','#27ae60','#d4ac0d'],names=['אדום','כחול','ירוק','צהוב'],seq=[],i,pos=0,busy=true,bt=[];
  for(i=0;i<4;i++)seq.push(Math.floor(Math.random()*4));
  var info=head(box,'🦆 ברווזים בסדר','הברווזים מקפצים בסדר מסוים. צפו, ואז חזרו על הרצף בדיוק. טעות מחזירה להתחלה.');
  var wrap=el('div','display:grid;grid-template-columns:1fr 1fr;gap:8px;max-width:280px;margin:8px auto',null,box);
  function flash(k,on){bt[k].style.filter=on?'brightness(1.9)':'none';bt[k].style.transform=on?'scale(1.06)':'none';}
  function play(){busy=true;info.textContent='צפו...';seq.forEach(function(k,j){g.tm.push(setTimeout(function(){if(g.dead)return;flash(k,true);tone(400+k*120,.2,'sine',.05);},500+j*750));g.tm.push(setTimeout(function(){flash(k,false);},500+j*750+450));});
    g.tm.push(setTimeout(function(){if(g.dead)return;busy=false;pos=0;info.textContent='עכשיו אתם!';},500+seq.length*750));}
  for(i=0;i<4;i++)(function(k){var b=el('button',BT+'height:72px;font-size:28px;background:'+cols[k]+';transition:filter .15s,transform .15s',null,wrap);b.textContent='🦆';b.setAttribute('aria-label',names[k]);bt.push(b);
    b.onclick=function(){if(g.won||busy)return;C.sfx('pick');tone(400+k*120,.15,'sine',.05);
      if(seq[pos]===k){pos++;info.textContent='נכון! '+pos+' מתוך '+seq.length;if(pos>=seq.length){busy=true;g.tm.push(setTimeout(function(){g.win('הברווזים קישקשו בשמחה, הרצף נזכר בדיוק.');},300));}}
      else{C.toast('טעות, צפו שוב');pos=0;g.tm.push(setTimeout(play,600));busy=true;}};})(i);
  play();
  g.solve=function(){seq.forEach(function(){});g.win('הברווזים קישקשו בשמחה, הרצף נזכר בדיוק.');};
});

/* 2. g_veg: "השקיית ערוגות" - לחיצה על ערוגה הופכת אותה ואת שכנותיה; הכל צריך להיות מושקה */
variant('g_veg','beds',function(box,g){
  var n=5,st=[0,0,0,0,0],pr=[],i,bt=[],moves=0;
  function tog(k){[k-1,k,k+1].forEach(function(j){if(j>=0&&j<n)st[j]^=1;});}
  while(st.every(function(v){return v;})||st.every(function(v){return !v;})){st=[0,0,0,0,0];pr=[];for(i=0;i<n;i++)if(Math.random()<.5){pr.push(i);tog(i);}}
  var info=head(box,'💧 השקיית ערוגות','לחיצה על ערוגה משקה אותה ואת שתי השכנות (ומייבשת מושקות). השקו את כל חמש הערוגות.');
  var wrap=el('div','display:flex;flex-direction:row-reverse;gap:6px;justify-content:center;max-width:320px;margin:10px auto',null,box);
  function paint(){bt.forEach(function(b,k){b.textContent=st[k]?'🥬':'🟫';b.style.background=st[k]?'#2f7a3a':'#5a4026';});}
  function ok(){return st.every(function(v){return v;});}
  for(i=0;i<n;i++)(function(k){var b=el('button',BT+'flex:1;min-width:48px;height:72px;font-size:26px',null,wrap);bt.push(b);
    b.onclick=function(){if(g.won)return;C.sfx('pick');tog(k);moves++;paint();if(ok())g.tm.push(setTimeout(function(){g.win('כל הערוגות רוויות, והירקות מתרוממים.');},300));};})(i);
  paint();
  g.solve=function(){st=[1,1,1,1,1];paint();g.win('כל הערוגות רוויות, והירקות מתרוממים.');};
});

/* 3. g_orchard: כוורת עם דבורים מזמזמות */
(function(){
  var X=33.5,Z=10.5,g=G(X,0,Z,0),wd=M(0x6a4a2a,.9),hy=M(0xd9a830,.7),dk=M(0x2a1a0a,.9);
  Bx(g,.1,.5,.1,wd,-.3,.25,-.2);Bx(g,.1,.5,.1,wd,.3,.25,-.2);Bx(g,.1,.5,.1,wd,-.3,.25,.2);Bx(g,.1,.5,.1,wd,.3,.25,.2);Bx(g,.8,.06,.6,wd,0,.52,0);
  for(var i=0;i<4;i++)Cy(g,.26-i*.02,.12,hy,0,.62+i*.12,0);
  Cy(g,.2,.05,hy,0,1.12,0);Bx(g,.1,.04,.02,dk,0,.64,.26);
  var bees=[];for(i=0;i<3;i++){var b=El(g,.025,.02,.02,dk,0,1,0);bees.push(b);}
  C.items.g42_hive=function(){hz=gt+2;C.sfx('chat');C.toast('🐝 כוורת עמוסה דבש. הדבורים מזמזמות בקול: "אל תגעו, אנחנו עובדות!"');tone(220,.3,'sawtooth',.012);tone(240,.3,'sawtooth',.012,.15);};
  var hz=0;hit('g42_hive',X,.9,Z,.55);
  anim(function(t){var f=hz>t?3:1;for(var k=0;k<3;k++){var u=t*1.6*f+k*2.1;bees[k].position.set(Math.cos(u)*(.5+k*.08),.8+Math.sin(u*2)*.12+k*.1,Math.sin(u)*(.4+k*.07));}});
  F42('orchard-hive','g_orchard');
})();

/* 4. g_stable: עז לבנה קשורה לכלונס */
(function(){
  var X=30,Z=19,g=G(X,0,Z,.5),wh=M(0xece6d8,.9),gr=M(0x7a7468,.9),wd=M(0x6a4a2a,.9),dk=M(0x222222,.8);
  Cy(g,.05,.9,wd,.7,.45,0);
  El(g,.34,.2,.17,wh,0,.55,0);
  [[-.2,-.1],[-.2,.1],[.2,-.1],[.2,.1]].forEach(function(q){Cy(g,.025,.4,gr,q[0],.2,q[1]);});
  var hd=new T.Group();hd.position.set(.32,.75,0);g.add(hd);
  El(hd,.1,.09,.07,wh,.04,0,0);El(hd,.04,.04,.04,gr,.14,-.03,0);Cn(hd,.02,.1,gr,.0,.12,.04).rotation.z=-.4;Cn(hd,.02,.1,gr,.0,.12,-.04).rotation.z=-.4;Cn(hd,.02,.08,wh,.04,-.1,0);
  El(hd,.015,.015,.015,dk,.1,.03,.06);
  C.items.g42_goat=function(){gz=gt+2;C.sfx('chat');C.toast('🐐 עז לבנה נעצבת. "מ-ע-ע-ע!" היא רוצה עוד חציר.');tone(380,.35,'sawtooth',.02);tone(320,.3,'sawtooth',.02,.2);};
  var gz=0;hit('g42_goat',X+.1,.6,Z,.55);
  anim(function(t){var a=gz>t;hd.rotation.z=a?Math.sin(t*12)*.25-.2:Math.sin(t*.9)*.12-.15;});
  F42('stable-goat','g_stable');
})();

/* 5. g_green: ינשוף על עמוד */
(function(){
  var X=19.5,Z=25,g=G(X,0,Z,PI),wd=M(0x6a4a2a,.9),br=M(0x8a6a48,.85),wh=M(0xeadfc8,.8),ye=M(0xf2c030,.5),dk=M(0x111111,.6);
  Cy(g,.08,1.4,wd,0,.7,0);
  var ow=new T.Group();ow.position.set(0,1.55,0);g.add(ow);
  El(ow,.13,.18,.11,br,0,0,0);El(ow,.08,.1,.02,wh,0,-.02,.1);
  var hd=new T.Group();hd.position.set(0,.2,0);ow.add(hd);
  El(hd,.11,.09,.09,br,0,0,0);
  El(hd,.035,.035,.02,ye,-.05,.01,.08);El(hd,.035,.035,.02,ye,.05,.01,.08);El(hd,.014,.014,.02,dk,-.05,.01,.095);El(hd,.014,.014,.02,dk,.05,.01,.095);
  Cn(hd,.015,.04,ye,0,-.02,.1).rotation.x=PI/2;Cn(hd,.02,.05,br,-.07,.1,0);Cn(hd,.02,.05,br,.07,.1,0);
  C.items.g42_owl=function(){oz=gt+2;C.sfx('chat');C.toast('🦉 ינשוף חכם מסובב את הראש ושואל: "מי? מי הסתיר את המפתח?"');tone(300,.4,'sine',.03);tone(260,.5,'sine',.03,.5);};
  var oz=0;hit('g42_owl',X,1.6,Z,.4);
  anim(function(t){var a=oz>t;hd.rotation.y=a?Math.sin(t*5)*1.6:Math.sin(t*.35)*.9;});
  F42('green-owl','g_green');
})();

/* 6. g_orchard: חמניות מתנודדות */
(function(){
  var X=38,Z=8,g=G(X,0,Z,0),gn=M(0x3a7a2e,.9),yl=M(0xf2b820,.6),bn=M(0x4a2a12,.9),fl=[];
  [[0,0,1.3],[.4,.3,1.1],[-.4,.2,1.2]].forEach(function(q){var s=new T.Group();s.position.set(q[0],0,q[1]);g.add(s);
    Cy(s,.025,q[2],gn,0,q[2]/2,0);var h=new T.Group();h.position.set(0,q[2],0);s.add(h);
    var p=Cy(h,.16,.02,yl,0,0,.0);p.rotation.x=PI/2;p.position.z=.03;var c=Cy(h,.09,.03,bn,0,0,.04);c.rotation.x=PI/2;fl.push(s);});
  C.items.g42_sunflowers=function(){sf=gt+2;C.sfx('chat');C.toast('🌻 חמניות פונות אחרי השמש, ועכשיו גם אחריכם. הן מתלהבות מכם.');tone(880,.1,'sine',.02);tone(1100,.12,'sine',.02,.1);};
  var sf=0;hit('g42_sunflowers',X,.8,Z,.7);
  anim(function(t){var a=sf>t;for(var k=0;k<3;k++){fl[k].rotation.z=Math.sin(t*(a?6:.8)+k)*(a?.15:.05);fl[k].rotation.y=Math.sin(t*.3+k*2)*.5;}});
  F42('orchard-sunflowers','g_orchard');
})();
}catch(e){console.warn('r42_garden',e);}
});
