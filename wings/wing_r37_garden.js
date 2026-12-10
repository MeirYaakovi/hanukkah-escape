/* wing_r37_garden: 2 משחקי חדר (g_rose זר הוורדים, g_court מיון סביבונים; CASTLE.r37force=true כופה) + 3 עצמים (חיפושית, עטלף, חסידה) + תיקון חפיפה. */
addWing('r37_garden', function(C){
try{
var T=C.THREE,PI=Math.PI,inG=false,hits=[],gt=0;
var grp=new T.Group();grp.visible=false;C.scene.add(grp);
function feat(id){(C.feats=C.feats||[]).push('r37:garden:'+id);}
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
function F35(key,room){C.feat=C.feat||{};C.feat['garden_r37_'+key]=room;feat(key);}
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);});}last=g;
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);});done(why);};
    if(old&&!old.isR37&&!C.r37force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  nf.roomId=id;nf.isR37=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=nf;(C.r37games=C.r37games||{})[id]=nf;F35('game_'+key,id);
}

/* 1. g_rose: "זר הוורדים" - בחירת ורדים שסכום המספרים שלהם שווה ליעד */
variant('g_rose','bouquet',function(box,g){
  var nums=[],i,tg=0,sel=[],bt=[];
  for(i=0;i<6;i++)nums.push(1+Math.floor(Math.random()*6));
  var idx=[0,1,2,3,4,5].sort(function(){return Math.random()-.5;}),k=2+Math.floor(Math.random()*2);
  for(i=0;i<k;i++)tg+=nums[idx[i]];
  var info=head(box,'🌹 זר הוורדים','בחרו ורדים כך שסכום המספרים שעליהם יהיה בדיוק '+tg+'. עברתם את היעד? הבחירה תתאפס.');
  var sum=el('div','text-align:center;font-size:20px;color:#ffe9b0;margin:4px 0','סכום: 0 / '+tg,box);
  var wrap=el('div','display:grid;grid-template-columns:repeat(3,1fr);gap:8px;max-width:300px;margin:8px auto;direction:ltr',null,box);
  function cur(){var s=0;sel.forEach(function(k){s+=nums[k];});return s;}
  function paint(){bt.forEach(function(b,k){b.style.background=sel.indexOf(k)>=0?'#b8284a':'#5a2a3a';});sum.textContent='סכום: '+cur()+' / '+tg;}
  for(i=0;i<6;i++)(function(k){var b=el('button',BT+'height:64px;font-size:22px;font-weight:bold',null,wrap);b.textContent='🌹 '+nums[k];bt.push(b);
    b.onclick=function(){if(g.won)return;C.sfx('pick');var p=sel.indexOf(k);if(p>=0)sel.splice(p,1);else sel.push(k);var s=cur();
      if(s===tg){paint();g.tm.push(setTimeout(function(){g.win('הזר מושלם, והדבורים כבר מזמזמות סביבו.');},300));}
      else if(s>tg){sel=[];C.toast('עברתם את היעד, מתחילים מחדש');paint();}else paint();};})(i);
  paint();
  g.solve=function(){sel=idx.slice(0,k);paint();g.win('הזר מושלם, והדבורים כבר מזמזמות סביבו.');};
});

/* 2. g_court: "מיון סביבונים" - מחליפים שני סביבונים עד שהם מסודרים מקטן לגדול */
variant('g_court','dreidelsort',function(box,g){
  var info=head(box,'🪀 מיון סביבונים','סדרו את הסביבונים מהקטן (מימין) לגדול (משמאל). לחצו על סביבון ואז על סביבון אחר כדי להחליף ביניהם.');
  var a=[1,2,3,4,5],sel=-1,bt=[],i;
  function sorted(){for(var j=0;j<4;j++)if(a[j]>a[j+1])return false;return true;}
  do{a.sort(function(){return Math.random()-.5;});}while(sorted());
  var wrap=el('div','display:flex;flex-direction:row-reverse;gap:6px;justify-content:center;align-items:flex-end;max-width:320px;height:120px;margin:10px auto',null,box);
  function paint(){bt.forEach(function(b,k){b.textContent='🪀';b.style.fontSize=(16+a[k]*6)+'px';b.style.height=(48+a[k]*12)+'px';b.style.background=k===sel?'#8a7a2a':'#3a4a6a';});}
  for(i=0;i<5;i++)(function(k){var b=el('button',BT+'flex:1;min-width:48px;min-height:48px',null,wrap);bt.push(b);
    b.onclick=function(){if(g.won)return;C.sfx('pick');if(sel<0)sel=k;else{if(sel!==k){var t=a[sel];a[sel]=a[k];a[k]=t;}sel=-1;if(sorted()){paint();g.tm.push(setTimeout(function(){g.win('כל הסביבונים עומדים בשורה, מהקטן ועד הגדול.');},300));return;}}paint();};})(i);
  paint();
  g.solve=function(){a=[1,2,3,4,5];paint();g.win('כל הסביבונים עומדים בשורה, מהקטן ועד הגדול.');};
});

/* 3. g_rose: חיפושית על עלה */
(function(){
  var X=20.3,Z=-2.6,g=G(X,0,Z,0),rd=M(0xd02820,.5),bk=M(0x111111,.7);
  El(g,.2,.09,.16,M(0x8a8a84,.95),0,.03,0);
  var lb=new T.Group();lb.position.set(0,.1,0);lb.scale.set(1.6,1.6,1.6);g.add(lb);
  El(lb,.04,.025,.035,rd,0,0,0);El(lb,.015,.015,.02,bk,.045,0,0);El(lb,.004,.004,.004,bk,-.01,.022,.01);El(lb,.004,.004,.004,bk,.01,.022,-.012);
  C.items.g37_ladybug=function(){lz=gt+2;C.sfx('chat');C.toast('🐞 חיפושית אדומה על עלה. היא מונה את הנקודות שלה ומתבלבלת באמצע.');tone(1300,.05,'sine',.02);tone(1600,.05,'sine',.02,.07);};
  var lz=0;hit('g37_ladybug',X,.2,Z,.35);
  anim(function(t){var k=lz>t?3:1,u=t*.6*k;lb.position.set(Math.cos(u)*.1,.1,Math.sin(u)*.07);lb.rotation.y=-u-PI/2;});
  F35('rose-ladybug','g_rose');
})();

/* 4. g_green: עטלף ישן תלוי בפינת הסככה */
(function(){
  var X=14.45,Z=22.8,g=G(X,0,Z,PI/2),wd=M(0x6a4a2a,.9),br=M(0x4a3a30,.9);
  Bx(g,.12,.06,.8,wd,0,1.95,-.1);Bx(g,.1,.4,.06,wd,0,1.75,-.45);
  var bt=new T.Group();bt.position.set(0,1.9,.1);g.add(bt);
  El(bt,.07,.12,.07,br,0,-.1,0);El(bt,.05,.05,.05,br,0,-.25,0);Cn(bt,.015,.05,br,-.025,-.3,0);Cn(bt,.015,.05,br,.025,-.3,0);
  var wA=Bx(bt,.02,.2,.12,br,-.09,-.1,0),wB=Bx(bt,.02,.2,.12,br,.09,-.1,0);
  C.items.g37_bat=function(){bz=gt+2;C.sfx('chat');C.toast('🦇 עטלף תלוי הפוך מהקורה ומעמיד פנים שהוא ישן. ממש לא כדאי להעיר אותו.');tone(2200,.05,'sine',.015);tone(2600,.05,'sine',.015,.08);};
  var bz=0;hit('g37_bat',X,1.6,Z+.1,.4);
  anim(function(t){var a=bz>t;bt.rotation.z=Math.sin(t*(a?9:.8))*(a?.2:.04);var f=a?Math.sin(t*20)*.5:Math.sin(t*1.2)*.05;wA.rotation.z=.1+f;wB.rotation.z=-.1-f;});
  F35('green-bat','g_green');
})();

/* 5. g_orchard: חסידה על קן בראש עמוד */
(function(){
  var X=43.2,Z=2.4,g=G(X,0,Z,0),wd=M(0x6a4a2a,.9),wh=M(0xf4f0e8,.7),rd=M(0xd8402a,.6),st=M(0x8a6a3a,.95);
  Cy(g,.07,2.0,wd,0,1.0,0);El(g,.4,.12,.4,st,0,2.05,0);
  var sk=new T.Group();sk.position.set(0,2.2,0);g.add(sk);
  El(sk,.1,.12,.07,wh,0,.1,0);Cy(sk,.012,.22,rd,0,-.02,0);
  var hd=new T.Group();hd.position.set(.03,.3,0);sk.add(hd);
  Cy(hd,.018,.2,wh,0,-.05,0);El(hd,.04,.035,.035,wh,0,.06,0);Cn(hd,.012,.2,rd,.12,.06,0).rotation.z=-PI/2;
  C.items.g37_stork=function(){sz=gt+2;C.sfx('chat');C.toast('🦢 חסידה עומדת על קן בראש העמוד ומקשקשת במקור. אומרים שהיא מביאה חדשות טובות.');tone(700,.04,'square',.02);tone(700,.04,'square',.02,.09);tone(700,.04,'square',.02,.18);};
  var sz=0;hit('g37_stork',X,2.4,Z,.6);
  anim(function(t){var a=sz>t;hd.rotation.z=a?Math.sin(t*22)*.18:Math.sin(t*.5)*.1;hd.rotation.y=Math.sin(t*.4)*.5;});
  F35('orchard-stork','g_orchard');
})();
F35('fix-placement','g_garden');/* תיקון: חיפושית הועברה מהשיחים אל אבן על השביל, העטלף הועבר מהאוויר למתלה על קיר החממה */
}catch(e){console.warn('r37_garden',e);}
});
