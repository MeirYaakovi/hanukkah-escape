/* wing_r30_garden: 2 משחקי חדר (g_green השקיית עציצים, g_veg שורת ירקות; CASTLE.r30force=true כופה) + 5 עצמים (חילזון, חתול על חציר, צפרדע, אמבט ציפורים, צנצנת גחליליות). */
addWing('r30_garden', function(C){
try{
var T=C.THREE,PI=Math.PI,inG=false,hits=[],gt=0;
var grp=new T.Group();grp.visible=false;C.scene.add(grp);
function feat(id){(C.feats=C.feats||[]).push('r30:garden:'+id);}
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
function F17(key,room){C.feat=C.feat||{};C.feat['garden_r30_'+key]=room;feat(key);}
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);});}last=g;
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);});done(why);};
    if(old&&!old.isR30&&!C.r30force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  nf.roomId=id;nf.isR30=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=nf;(C.r30games=C.r30games||{})[id]=nf;F17('game_'+key,id);
}


/* 1. g_green: "ערוגות המים" - לחצו על עציץ כדי להשקות אותו ואת שכניו; כל תשעת העציצים צריכים לפרוח */
variant('g_green','sprinkle',function(box,g){
  var info=head(box,'🚿 ערוגות החממה','לחיצה על עציץ משקה אותו ואת ארבעת שכניו (למעלה, למטה, ימין, שמאל) ופותחת או סוגרת את הפריחה. הפריחו את כל תשעת העציצים.');
  var on=[],bt=[],i,mv=0,sol=[];for(i=0;i<9;i++)on.push(true);
  function press(k,rec){var r=Math.floor(k/3),c=k%3;[[0,0],[-1,0],[1,0],[0,-1],[0,1]].forEach(function(d){var rr=r+d[0],cc=c+d[1];if(rr>=0&&rr<3&&cc>=0&&cc<3)on[rr*3+cc]=!on[rr*3+cc];});}
  var np=3+Math.floor(Math.random()*3),used={};while(sol.length<np){var q=Math.floor(Math.random()*9);if(!used[q]){used[q]=1;sol.push(q);press(q);}}
  function done(){return on.every(function(v){return v;});}
  if(done())press(sol.pop());
  var wrap=el('div','display:grid;grid-template-columns:repeat(3,1fr);gap:6px;direction:ltr;max-width:240px;margin:8px auto;background:#2a3a1a;padding:8px;border-radius:14px',null,box);
  function paint(){bt.forEach(function(b,k){b.textContent=on[k]?'🌸':'🥀';b.style.background=on[k]?'#3a7a3a':'#6a5a3a';});}
  for(i=0;i<9;i++)(function(k){var b=el('button',BT+'height:64px;font-size:30px',null,wrap);bt.push(b);b.onclick=function(){if(g.won)return;C.sfx('pick');press(k);mv++;paint();info.textContent='לחיצות: '+mv;if(done())g.tm.push(setTimeout(function(){g.win('כל העציצים פורחים, והחממה מלאה בריח של אביב.');},300));};})(i);
  paint();
  g.solve=function(){on=on.map(function(){return true;});paint();g.win('כל העציצים פורחים, והחממה מלאה בריח של אביב.');};
});

/* 2. g_veg: "שורת הירקות" - סדרו חמישה ירקות מהקטן לגדול על ידי החלפת זוגות */
variant('g_veg','vegrow',function(box,g){
  var info=head(box,'🥕 שורת הירקות','סדרו את הירקות בשורה מהקטן (מימין) לגדול (משמאל). לחצו על שני ירקות כדי להחליף ביניהם.');
  var E=['🥕','🥔','🍅','🥬','🎃'],ord=[0,1,2,3,4],bt=[],sel=-1,i,mv=0;
  do{ord.sort(function(){return Math.random()-.5;});}while(sorted());
  function sorted(){return ord.every(function(v,k){return v===4-k;});}
  var wrap=el('div','display:flex;flex-direction:row;gap:5px;justify-content:center;direction:ltr;margin:8px auto;background:#3a4a1a;padding:8px;border-radius:14px;align-items:flex-end',null,box);
  function paint(){bt.forEach(function(b,k){var v=ord[k];b.textContent=E[v];b.style.fontSize=(20+v*7)+'px';b.style.height=(48+v*6)+'px';b.style.background=k===sel?'#a08a2a':'#5a7a2a';});}
  for(i=0;i<5;i++)(function(k){var b=el('button',BT+'width:54px;min-width:48px',null,wrap);bt.push(b);b.onclick=function(){if(g.won)return;C.sfx('pick');if(sel<0){sel=k;}else{var t=ord[sel];ord[sel]=ord[k];ord[k]=t;if(sel!==k)mv++;sel=-1;info.textContent='החלפות: '+mv;}paint();if(sorted())g.tm.push(setTimeout(function(){g.win('הירקות עומדים בשורה מסודרת, מהצנון הקטן ועד הדלעת.');},300));};})(i);
  paint();
  g.solve=function(){ord=[4,3,2,1,0];paint();g.win('הירקות עומדים בשורה מסודרת, מהצנון הקטן ועד הדלעת.');};
});

/* 3. g_rose: חילזון זוחל על עלה */
(function(){
  var X=23.2,Z=-8.4,g=G(X,0,Z,.5),lf=M(0x3a8a3a,.9),sh=M(0xc88a4a,.7),bd=M(0xb0a890,.9),bk=M(0x111111,.6);
  Cy(g,.03,.5,M(0x2a6a2a,.9),0,.25,0);var lh=El(g,.22,.015,.1,lf,.12,.52,0);lh.rotation.z=.15;
  g.scale.setScalar(1.5);var sn=new T.Group();sn.position.set(.12,.58,0);g.add(sn);
  El(sn,.07,.025,.035,bd,0,0,0);El(sn,.035,.045,.03,sh,-.02,.05,0);El(sn,.01,.025,.01,bd,.07,.04,.015);El(sn,.01,.025,.01,bd,.07,.04,-.015);
  C.items.g30_snail=function(){C.sfx('chat');C.toast('🐌 חילזון על עלה של ורד. הוא בדרך לפרח הבא כבר שלושה ימים, ולא ממהר לשום מקום.');tone(300,.12,'sine',.02);};
  hit('g30_snail',X,.55,Z,.5);
  anim(function(t){sn.position.x=.12+Math.sin(t*.25)*.1;sn.rotation.y=Math.cos(t*.25)>0?0:PI;});
  F17('rose-snail','g_rose');
})();

/* 4. g_stable: חתול ישן על חבילת חציר */
(function(){
  var X=43.2,Z=17.2,g=G(X,0,Z,-.4),hy=M(0xd8b848,.95),ct=M(0x8a6a4a,.9),pk=M(0xe89aa0,.8);
  Bx(g,.9,.45,.5,hy,0,.225,0);Bx(g,.9,.03,.52,M(0x8a6a28,.9),0,.3,0);
  var cat=new T.Group();cat.position.set(0,.5,0);g.add(cat);
  El(cat,.2,.1,.13,ct,0,0,0);El(cat,.08,.07,.07,ct,.2,.02,0);El(cat,.025,.04,.02,ct,.21,.1,.04);El(cat,.025,.04,.02,ct,.21,.1,-.04);El(cat,.018,.018,.01,pk,.27,.02,.03);
  var tl=Cy(cat,.025,.3,ct,-.28,0,0);tl.rotation.z=PI/2-.4;
  C.items.g30_haycat=function(){C.sfx('chat');C.toast('🐈 חתול נרדם על חבילת חציר. הוא פותח עין אחת, מוצא אותך משעמם וממשיך לחלום על עכברים.');tone(240,.2,'sine',.025);tone(300,.2,'sine',.02,.18);};
  hit('g30_haycat',X,.6,Z,.6);
  anim(function(t){var b=Math.sin(t*1.6)*.012;cat.scale.set(1,1+b*4,1+b*3);tl.rotation.z=PI/2-.4+Math.sin(t*1.1)*.15;});
  F17('stable-haycat','g_stable');
})();

/* 5. g_pond: צפרדע על עלה שושן שקופצת מדי פעם */
(function(){
  var X=37.4,Z=-1.2,g=G(X,0,Z,0),pd=M(0x2e7a3a,.9),fg=M(0x4aa83a,.8),bl=M(0xe8e8c0,.7),bk=M(0x111111,.6);
  g.scale.setScalar(1.5);var pad=Cy(g,.3,.02,pd,0,.1,0);
  var f=new T.Group();f.position.set(0,.13,0);g.add(f);
  El(f,.09,.06,.07,fg,0,.05,0);El(f,.05,.04,.045,fg,.08,.08,0);El(f,.015,.015,.015,bk,.11,.12,.025);El(f,.015,.015,.015,bk,.11,.12,-.025);El(f,.04,.025,.03,bl,.03,.02,0);El(f,.05,.02,.025,fg,-.07,.02,.06);El(f,.05,.02,.025,fg,-.07,.02,-.06);
  C.items.g30_frog=function(){jmp=gt+.8;C.sfx('chat');C.toast('🐸 קרררר! צפרדע על עלה שושן. היא קופצת במקום, מתרשמת מעצמה ומתיישבת בחזרה.');tone(180,.1,'square',.03);tone(240,.1,'square',.03,.12);};
  var jmp=0;hit('g30_frog',X,.3,Z,.5);
  anim(function(t){var j=jmp-t,ph=j>0?1-j/.8:((t%6)<.4?(t%6)/.4:-1);f.position.y=.13+(ph>=0?Math.sin(ph*PI)*.25:0);pad.position.y=.1+Math.sin(t*1.5)*.008;});
  F17('pond-frog','g_pond');
})();

/* 6. g_court: אמבט ציפורים עם דרור */
(function(){
  var X=22.8,Z=12.9,g=G(X,0,Z,0),st=M(0xb8b4a8,.8),wt=new T.MeshBasicMaterial({color:0x6ab0d8}),bd=M(0x8a6a3a,.9),bk=M(0xe8a820,.7);
  Cy(g,.1,.7,st,0,.35,0);Cy(g,.3,.08,st,0,.74,0);Cy(g,.27,.02,wt,0,.79,0);Cy(g,.18,.05,st,0,.02,0);
  var sp=new T.Group();sp.position.set(.2,.85,0);g.add(sp);
  El(sp,.05,.035,.03,bd,0,.03,0);El(sp,.028,.028,.025,bd,.05,.07,0);Cn(sp,.01,.03,bk,.085,.07,0).rotation.z=-PI/2;El(sp,.04,.012,.015,M(0x5a4220,.9),-.05,.03,0);
  var dr=[];for(var i=0;i<3;i++)dr.push(El(g,.012,.012,.012,wt,0,.8,0));
  C.items.g30_birdbath=function(){bt0=gt+1.2;C.sfx('chat');C.toast('🐦 דרור מתיז מים באמבט האבן וצוחק על כל מי שמתקרב. ציוץ קטן וחצוף.');tone(1500,.05,'sine',.02);tone(1800,.05,'sine',.02,.08);tone(1500,.05,'sine',.02,.16);};
  var bt0=0;hit('g30_birdbath',X,.9,Z,.6);
  anim(function(t){var a=bt0>t,k=a?Math.sin(t*28)*.25:Math.max(0,Math.sin(t*1.7))*.1;sp.rotation.x=k;sp.position.x=.2-(a?.04:0);dr.forEach(function(d,i){var u=a?((t*2+i*.3)%1):2;d.visible=a;d.position.set(.15-i*.12*u,.8+Math.sin(u*PI)*.25,(i-1)*.08*u);});});
  F17('court-birdbath','g_court');
})();

/* 7. g_orchard: צנצנת גחליליות זוהרת */
(function(){
  var X=26.0,Z=3.0,g=G(X,0,Z,0),gl=new T.MeshBasicMaterial({color:0xcfe8ff,transparent:true,opacity:.25,depthWrite:false}),wd=M(0x6a4a2a,.9),ff=new T.MeshBasicMaterial({color:0xd8ff5a});
  Cy(g,.2,.6,M(0x5a3a1a,.9),0,.3,0);Cy(g,.1,.3,gl,0,.75,0);Cy(g,.105,.03,wd,0,.92,0);
  var fl=[];for(var i=0;i<4;i++)fl.push(El(g,.012,.012,.012,ff,0,.75,0));
  C.items.g30_jar=function(){C.sfx('pick');C.toast('✨ צנצנת עם גחליליות. הן מהבהבות לפי הקצב של "מי יודע מי יזכה לאור", לפחות כך נדמה.');tone(1200,.1,'sine',.02);tone(1500,.1,'sine',.02,.12);};
  hit('g30_jar',X,.75,Z,.5);
  anim(function(t){fl.forEach(function(f,i){f.position.set(Math.sin(t*1.3+i*1.7)*.06,.72+Math.sin(t*1.9+i)*.08,Math.cos(t*1.1+i*2.2)*.06);var v=.4+.6*Math.max(0,Math.sin(t*3+i*1.6));f.scale.setScalar(.012*(.5+v));});});
  F17('orchard-jar','g_orchard');
})();
}catch(e){console.warn('r30_garden',e);}
});
