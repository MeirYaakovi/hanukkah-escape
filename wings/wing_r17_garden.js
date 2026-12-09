/* wing_r17_garden: ריצה 17 - הגן. 2 משחקי חדר (g_pond סידור ברווזים, g_rose סדרת פריחה; מתחלפים עם הקיימים, CASTLE.r17force=true כופה) + 4 עצמים (ברבור, קיפוד, מנורת שיחים, פטריות). */
addWing('r17_garden', function(C){
try{
var T=C.THREE,PI=Math.PI,inG=false,hits=[],gt=0;
var grp=new T.Group();grp.visible=false;C.scene.add(grp);
function feat(id){(C.feats=C.feats||[]).push('r17:garden:'+id);}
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
function F14(key,room){C.feat=C.feat||{};C.feat['garden_r17_'+key]=room;feat(key);}
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);});}last=g;
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);});done(why);};
    if(old&&!old.isR17&&!C.r17force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  nf.roomId=id;nf.isR17=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=nf;F14('game_'+key,id);
}


/* 1. g_pond: "ברווזים לפי גודל" - חמישה ברווזים מעורבבים; לוחצים על שניים כדי להחליף ביניהם. מסדרים מקטן לגדול */
variant('g_pond','ducksort',function(box,g){
  var info=head(box,'🦆 ברווזים לפי גודל','חמישה ברווזים שחו בבלגן. לחצו על שני ברווזים כדי להחליף ביניהם, וסדרו אותם משמאל לימין מהקטן לגדול.');
  var a=[1,2,3,4,5],i,j,t,sel=-1,mv=0,bt=[];
  do{for(i=4;i>0;i--){j=Math.floor(Math.random()*(i+1));t=a[i];a[i]=a[j];a[j]=t;}}while(a.every(function(v,k){return v===k+1;}));
  var row=el('div','display:flex;gap:6px;justify-content:center;align-items:flex-end;direction:ltr;margin:10px 0',null,box);
  for(i=0;i<5;i++)(function(k){var b=el('button',BT+'width:56px;height:92px;background:#1f3a52;display:flex;align-items:flex-end;justify-content:center;padding-bottom:6px',null,row);bt.push(b);b.onclick=function(){tap(k);};})(i);
  function paint(){bt.forEach(function(b,k){b.textContent='';el('span','line-height:1;font-size:'+(14+a[k]*7)+'px',  '🦆',b);b.style.borderColor=sel===k?'#ffe9b0':'rgba(255,255,255,.3)';});}
  function sorted(){return a.every(function(v,k){return v===k+1;});}
  function tap(k){if(g.won)return;
    if(sel<0){sel=k;C.sfx('pick');paint();return;}
    if(sel===k){sel=-1;paint();return;}
    t=a[sel];a[sel]=a[k];a[k]=t;sel=-1;mv++;C.sfx('pick');info.textContent='החלפות: '+mv;paint();
    if(sorted())g.tm.push(setTimeout(function(){g.win('הברווזים התיישרו בטור מסודר ופנו לשחות לכיוון המזח.');},250));}
  paint();
  g.solve=function(){sel=-1;for(var p=0;p<5;p++){var q=a.indexOf(p+1);if(q!==p){bt[p].click();bt[q].click();}}};
});

/* 2. g_rose: "סדרת הפריחה" - שלוש סדרות מספרים על עציצים; בוחרים את המספר הבא. סוגים: חשבונית, הכפלה, ריבועים */
variant('g_rose','bloomseq',function(box,g){
  var info=head(box,'🌹 סדרת הפריחה','על הוורדים נפרחו מספרי כותרות בסדר קבוע. איזה מספר יפרח הבא? שלוש סדרות ברצף.');
  var rd=0,ok=-1,opts=[],holder=el('div','',null,box),seq=el('div','font-size:26px;color:#ffd0d8;direction:ltr;text-align:center;margin:10px 0;letter-spacing:2px',null,holder),row=el('div','display:flex;gap:8px;justify-content:center;direction:ltr;flex-wrap:wrap',null,holder),bt=[];
  function ri(n,m){return n+Math.floor(Math.random()*(m-n+1));}
  function make(){var ty=rd%3,v=[],d,s0,i;
    if(ty===0){s0=ri(2,9);d=ri(2,6);for(i=0;i<6;i++)v.push(s0+d*i);}
    else if(ty===1){s0=ri(1,3);d=ri(2,3);v=[s0];for(i=1;i<6;i++)v.push(v[i-1]*d);}
    else{s0=ri(1,3);for(i=0;i<6;i++)v.push((s0+i)*(s0+i));}
    var ans=v.pop(),set=[ans],w;
    while(set.length<4){w=ans+ri(-9,9);if(w>0&&set.indexOf(w)<0)set.push(w);}
    set.sort(function(){return Math.random()-.5;});opts=set;ok=set.indexOf(ans);seq.textContent=v.join(' , ')+' , ❓';
    row.textContent='';bt=[];set.forEach(function(n,k){var b=el('button',BT+'width:74px;height:52px;font-size:22px;background:#4a2030',String(n),row);bt.push(b);b.onclick=function(){pick(k);};});
    info.textContent='סדרה '+(rd+1)+' מתוך 3';}
  function pick(k){if(g.won)return;
    if(k!==ok){C.sfx('bad');info.textContent='לא נכון. הסדרה מתחילה מחדש.';rd=0;make();return;}
    C.sfx('pick');rd++;if(rd>=3){g.tm.push(setTimeout(function(){g.win('שלוש הסדרות הושלמו וכל הוורדים פרחו בבת אחת.');},250));return;}
    make();}
  make();
  g.solve=function(){for(var n=0;n<3;n++)bt[ok].click();};
});


/* 5. g_court: שיח מגזום בצורת חנוכייה עם תשע להבות זוהרות (חומר פולט, בלי אורות) */
(function(){
  var X=22.6,Z=12.6,g=G(X,0,Z,-PI/2),gr=M(0x2a6a2a,.95),pt=M(0xb86a3a,.9),fl=new T.MeshStandardMaterial({color:0xffd060,emissive:0xff9a20,emissiveIntensity:1});
  Cy(g,.2,.2,pt,0,.1,0);Bx(g,1.4,.14,.16,gr,0,.45,0);Bx(g,.2,.35,.16,gr,0,.3,0);
  var fs=[];for(var i=0;i<9;i++){var x=(i-4)*.16;Bx(g,.08,.2,.1,gr,x,.62,0);fs.push(El(g,.03,.055,.03,fl,x,.82+(i===4?.12:0),0));if(i===4)Bx(g,.08,.12,.1,gr,x,.78,0);}
  var k0=-9;
  C.items.g17_hedgemenorah=function(){k0=gt+3;C.sfx('chat');C.toast('🕎 גנן הטירה גזם שיח לצורת חנוכייה. הלהבות עשויות עלים וגם אתם מאמינים בהן.');tone(523,.2,'triangle',.03);tone(659,.2,'triangle',.03,.2);tone(784,.3,'triangle',.03,.4);};
  hit('g17_hedgemenorah',X,.6,Z,.8);
  anim(function(t){var q=k0>t;for(var i=0;i<9;i++){var s=1+Math.sin(t*(q?14:5)+i*1.7)*(q?.3:.12);fs[i].scale.y=.055*s;}});
  F14('court-hedgemenorah','g_court');
})();

/* 6. g_rose: טבעת פטריות קטנות שמפעפעות בלחיצה */
(function(){
  var X=13.9,Z=-6.2,g=G(X,0,Z,0),st=M(0xf0e8d8,.9),cp=M(0xc83828,.7),dt=M(0xfaf6ee,.8),ms=[];
  for(var i=0;i<6;i++){var a=i*PI/3+.3,r=.28+(i%2)*.06,s=.7+(i%3)*.25,m=new T.Group();m.position.set(Math.cos(a)*r,0,Math.sin(a)*r);g.add(m);
    Cy(m,.025*s,.08*s,st,0,.04*s,0);var c=El(m,.06*s,.035*s,.06*s,cp,0,.09*s,0);El(m,.012*s,.008*s,.012*s,dt,.02*s,.12*s,.01);ms.push(m);}
  var k0=-9;
  C.items.g17_mushrooms=function(){k0=gt+2;C.sfx('chat');C.toast('🍄 טבעת פטריות מקפצת למעלה ולמטה בגל. אל תאכלו מהן.');tone(440,.08,'sine',.04);tone(554,.08,'sine',.04,.1);tone(659,.12,'sine',.04,.2);};
  hit('g17_mushrooms',X,.1,Z,.5);
  anim(function(t){var q=k0>t;for(var i=0;i<6;i++)ms[i].position.y=q?Math.max(0,Math.sin(t*12-i*1))*.1:0;});
  F14('rose-mushrooms','g_rose');
})();
}catch(e){console.warn('r17_garden',e);}
});
