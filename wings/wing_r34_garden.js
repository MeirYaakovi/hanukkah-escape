/* wing_r34_garden: 2 משחקי חדר (g_stable עגלות החציר, g_orchard זוגות פרי; CASTLE.r34force=true כופה) + 3 עצמים (עורב, שפירית, יונק דבש, פרפר). */
addWing('r34_garden', function(C){
try{
var T=C.THREE,PI=Math.PI,inG=false,hits=[],gt=0;
var grp=new T.Group();grp.visible=false;C.scene.add(grp);
function feat(id){(C.feats=C.feats||[]).push('r34:garden:'+id);}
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
function F17(key,room){C.feat=C.feat||{};C.feat['garden_r34_'+key]=room;feat(key);}
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);});}last=g;
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);});done(why);};
    if(old&&!old.isR34&&!C.r34force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  nf.roomId=id;nf.isR34=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=nf;(C.r34games=C.r34games||{})[id]=nf;F17('game_'+key,id);
}



/* 1. g_stable: "עגלות החציר" - מגדל האנוי עם שלוש עגלות */
variant('g_stable','haywagons',function(box,g){
  var info=head(box,'🌾 עגלות החציר','העבירו את כל החבילות מהעמדה הימנית לעמדה השמאלית. מזיזים חבילה אחת בכל פעם, ואסור להניח חבילה גדולה על קטנה ממנה. לחצו על עמדה כדי לבחור ולחצו על עמדה אחרת כדי להניח.');
  var st=[[3,2,1],[],[]],sel=-1,mv=0,cols=[],i;
  var wrap=el('div','display:flex;gap:8px;justify-content:center;direction:ltr;margin:8px auto;max-width:300px',null,box);
  function done(){return st[0].length===3;}
  function paint(){cols.forEach(function(c,k){c.textContent='';c.style.background=k===sel?'#8a7a2a':'#4a3a1a';for(var j=st[k].length-1;j>=0;j--){var s=st[k][j];el('div','height:22px;width:'+(24+s*20)+'px;background:#d8b848;border-radius:6px;border:1px solid #8a6a28;margin:2px 0',null,c);}});}
  for(i=0;i<3;i++)(function(k){var c=el('button',BT+'flex:1;height:130px;display:flex;flex-direction:column;align-items:center;padding-bottom:6px;justify-content:flex-end',null,wrap);cols.push(c);
    c.onclick=function(){if(g.won)return;C.sfx('pick');if(sel<0){if(st[k].length)sel=k;}else{var s=st[sel],d=st[k];if(sel!==k&&(!d.length||d[d.length-1]>s[s.length-1])){d.push(s.pop());mv++;info.textContent='מהלכים: '+mv;}else if(sel!==k)C.toast('אי אפשר להניח חבילה גדולה על קטנה');sel=-1;}
      paint();if(done())g.tm.push(setTimeout(function(){g.win('כל החבילות הגיעו לעגלה השמאלית, והסוסים מצחקקים בשמחה.');},300));};})(i);
  /* עמדה 0 מימין: מסדרים את ה-DOM כך שהראשונה ימנית */
  wrap.style.flexDirection='row-reverse';
  paint();
  g.solve=function(){st=[[],[],[3,2,1]];paint();g.win('כל החבילות הגיעו לעגלה השמאלית, והסוסים מצחקקים בשמחה.');};
});

/* 2. g_orchard: "זוגות פרי" - משחק זיכרון */
variant('g_orchard','fruitpairs',function(box,g){
  var info=head(box,'🍎 זוגות פרי','הפכו שני קלפים. אם הפירות זהים הם נשארים גלויים. מצאו את כל ארבעת הזוגות.');
  var E=['🍎','🍐','🍇','🫒'],cards=[],i,open=[],lock=false,found=0,bt=[];
  for(i=0;i<8;i++)cards.push(E[i>>1]);cards.sort(function(){return Math.random()-.5;});
  var wrap=el('div','display:grid;grid-template-columns:repeat(4,1fr);gap:6px;direction:ltr;max-width:300px;margin:8px auto;background:#2a3a1a;padding:8px;border-radius:14px',null,box);
  var okd=[];
  function paint(){bt.forEach(function(b,k){var s=okd[k]||open.indexOf(k)>=0;b.textContent=s?cards[k]:'🍃';b.style.background=okd[k]?'#6a8a3a':s?'#a08a2a':'#3a6a3a';});}
  function win(){g.win('כל הזוגות נמצאו, והפרדס מלא בפירות.');}
  for(i=0;i<8;i++)(function(k){var b=el('button',BT+'height:64px;font-size:30px',null,wrap);bt.push(b);b.onclick=function(){if(g.won||lock||okd[k]||open.indexOf(k)>=0)return;C.sfx('pick');open.push(k);paint();
    if(open.length===2){if(cards[open[0]]===cards[open[1]]){okd[open[0]]=okd[open[1]]=true;open=[];found++;paint();if(found===4)g.tm.push(setTimeout(win,300));}else{lock=true;g.tm.push(setTimeout(function(){open=[];lock=false;paint();},800));}}};})(i);
  paint();
  g.solve=function(){for(var k=0;k<8;k++)okd[k]=true;paint();win();};
});

/* 3. g_veg: עורב על עמוד הדחליל */
(function(){
  var X=33.4,Z=-7.6,g=G(X,0,Z,-.6),bk=M(0x15151a,.7),wd=M(0x6a4a2a,.9),yl=M(0xe8a820,.7);
  Cy(g,.05,1.1,wd,0,.55,0);Bx(g,.2,.04,.2,wd,0,1.12,0);
  var cr=new T.Group();cr.position.set(0,1.28,0);g.add(cr);
  El(cr,.12,.09,.07,bk,0,0,0);var hd=new T.Group();hd.position.set(.1,.07,0);cr.add(hd);
  El(hd,.055,.05,.05,bk,0,0,0);Cn(hd,.022,.08,yl,.08,-.005,0).rotation.z=-PI/2;El(hd,.012,.012,.012,M(0xffffff,.5),.03,.02,.04);El(hd,.012,.012,.012,M(0xffffff,.5),.03,.02,-.04);
  Bx(cr,.16,.025,.05,bk,-.18,-.02,0).rotation.z=.25;
  C.items.g34_crow=function(){cw=gt+1.2;C.sfx('chat');C.toast('🐦‍⬛ עורב יושב על עמוד ומסתכל על הירקות בעין חשדנית. קרא, קרא, וגם הצביע על הדלעת.');tone(420,.12,'sawtooth',.03);tone(360,.15,'sawtooth',.03,.16);};
  var cw=0;hit('g34_crow',X,1.3,Z,.5);
  anim(function(t){var a=cw>t;hd.rotation.y=a?Math.sin(t*14)*.5:Math.sin(t*.7)*.6;hd.rotation.z=a?-.3:0;cr.position.y=1.28+(a?Math.abs(Math.sin(t*10))*.03:0);});
  F17('veg-crow','g_veg');
})();

/* 4. g_pond: שפירית מרחפת מעל קני סוף */
(function(){
  var X=39.6,Z=-8.0,g=G(X,0,Z,0),rd=M(0x6a8a3a,.9),bl=M(0x2a7ab8,.5),wm=new T.MeshBasicMaterial({color:0xcfe8ff,transparent:true,opacity:.4,depthWrite:false,side:T.DoubleSide});
  for(var i=0;i<3;i++){var r=Cy(g,.02,1.0+i*.15,rd,(i-1)*.1,.5+i*.07,(i%2)*.06);r.rotation.z=(i-1)*.08;}
  var df=new T.Group();g.add(df);
  El(df,.1,.018,.018,bl,0,0,0);El(df,.02,.022,.022,M(0x1a4a78,.6),.11,0,0);
  var wA=El(df,.04,.004,.09,wm,.02,.02,.06),wB=El(df,.04,.004,.09,wm,.02,.02,-.06);
  C.items.g34_dragonfly=function(){sc=gt+2;C.sfx('chat');C.toast('🪰 שפירית כחולה מרחפת מעל הסוף ומשאירה טבעות על המים. אפילו הברווזים מתקנאים בה.');tone(1100,.06,'sine',.02);tone(1400,.06,'sine',.02,.08);};
  var sc=0;hit('g34_dragonfly',X,1.4,Z,.6);
  anim(function(t){var f=sc>t?2.2:1,a=t*.8*f;df.position.set(Math.cos(a)*.45,1.4+Math.sin(t*1.7)*.12,Math.sin(a)*.45);df.rotation.y=-a;var fl=Math.sin(t*50)*.6;wA.rotation.x=fl;wB.rotation.x=-fl;});
  F17('pond-dragonfly','g_pond');
})();

/* 5. g_rose: יונק דבש מרחף ליד ורד */
(function(){
  var X=15.2,Z=-6.6,g=G(X,0,Z,0),gr=M(0x2aa86a,.6),rd=M(0xd83a4a,.6),bk=M(0x222222,.7),wm=new T.MeshBasicMaterial({color:0xdfe8ff,transparent:true,opacity:.45,depthWrite:false,side:T.DoubleSide});
  Cy(g,.03,.7,M(0x2a6a2a,.9),0,.35,0);El(g,.12,.1,.12,rd,0,.78,0);El(g,.07,.06,.07,M(0xa82838,.7),0,.84,0);
  var hb=new T.Group();hb.position.set(.4,.95,0);g.add(hb);
  El(hb,.05,.03,.03,gr,0,0,0);El(hb,.025,.025,.025,gr,.06,.01,0);Cn(hb,.005,.07,bk,.12,.01,0).rotation.z=-PI/2;El(hb,.04,.01,.01,rd,-.07,-.01,0);
  var wA=El(hb,.05,.004,.04,wm,-.005,.03,.04),wB=El(hb,.05,.004,.04,wm,-.005,.03,-.04);
  C.items.g34_hummer=function(){zz=gt+1.5;C.sfx('chat');C.toast('🐦 יונק דבש מרחף ליד הוורד ושותה צוף. כנפיים כל כך מהירות שאי אפשר לספור אותן, ולא חסר מי שניסה.');tone(1700,.04,'sine',.015);tone(1900,.04,'sine',.015,.06);};
  var zz=0;hit('g34_hummer',X+.4,.95,Z,.5);
  anim(function(t){var a=zz>t;hb.position.set(.4+(a?Math.sin(t*9)*.05:0)+Math.sin(t*1.3)*.03,.95+Math.sin(t*2.1)*.04+(a?.08:0),Math.sin(t*1.7)*.05);hb.rotation.z=.2+Math.sin(t*2)*.05;var fl=Math.sin(t*60)*.7;wA.rotation.x=fl;wB.rotation.x=-fl;});
  F17('rose-hummer','g_rose');
})();

/* 6. g_court: פרפר כתום מרחף בין הפרחים */
(function(){
  var X=21.6,Z=3.6,g=G(X,0,Z,0),or=new T.MeshBasicMaterial({color:0xf08a20,side:T.DoubleSide}),bk=M(0x222222,.7);
  var bf=new T.Group();g.add(bf);Bx(bf,.015,.015,.07,bk,0,0,0);
  var wA=new T.Group(),wB=new T.Group();bf.add(wA);bf.add(wB);
  var pl=new T.PlaneGeometry(.1,.08);var a=new T.Mesh(pl,or);a.position.x=.05;wA.add(a);var b=new T.Mesh(pl,or);b.position.x=-.05;wB.add(b);
  C.items.g34_butterfly=function(){bz=gt+2;C.sfx('chat');C.toast('🦋 פרפר כתום מרפרף בין הפרחים. כשמתקרבים הוא מעמיד פנים שלא שם לב.');tone(900,.08,'sine',.015);tone(1200,.08,'sine',.015,.1);};
  var bz=0;hit('g34_butterfly',X,1.3,Z,.6);
  anim(function(t){var k=bz>t?2:1,u=t*.5*k;bf.position.set(Math.sin(u)*.6,1.2+Math.sin(t*1.3)*.2,Math.sin(u*2)*.4);bf.rotation.y=Math.cos(u)>0?0:PI;var f=Math.sin(t*14)*.9;wA.rotation.z=f;wB.rotation.z=-f;});
  F17('court-butterfly','g_court');
})();
}catch(e){console.warn('r34_garden',e);}
});
