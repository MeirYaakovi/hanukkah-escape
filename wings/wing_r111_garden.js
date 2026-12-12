/* wing_r111_garden: ריצה 111 - הגן. 2 משחקים (g_green ערימות הזרעים, g_veg הפיכת הדלעות; 50/50, CASTLE.r111force) + 4 עצמים. */
addWing('r111_garden', function(C){
try{
var T=C.THREE,PI=Math.PI,inG=false,hits=[],gt=0;
var grp=new T.Group();grp.visible=false;C.scene.add(grp);grp.userData.r111=1;C.r111grp=grp;
var MC={};function M(c,r,m){var k=c+'_'+r+'_'+(m||0);return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:c,roughness:r==null?.85:r,metalness:m||0}));}
function mesh(par,geo,mat,x,y,z){var m=new T.Mesh(geo,mat);m.position.set(x,y,z);par.add(m);return m;}
var GB=new T.BoxGeometry(1,1,1),GS=new T.SphereGeometry(1,8,6),GC8=new T.CylinderGeometry(1,1,1,8),GCN=new T.ConeGeometry(1,1,8);
function Bx(par,w,h,d,mat,x,y,z){var m=mesh(par,GB,mat,x,y,z);m.scale.set(w,h,d);return m;}
function El(par,rx,ry,rz,mat,x,y,z){var m=mesh(par,GS,mat,x,y,z);m.scale.set(rx,ry,rz);return m;}
function Cy(par,rt,h,mat,x,y,z){var m=mesh(par,GC8,mat,x,y,z);m.scale.set(rt,h,rt);return m;}
function Cn(par,r,h,mat,x,y,z){var m=mesh(par,GCN,mat,x,y,z);m.scale.set(r,h,r);return m;}
function G(x,y,z,ry){var g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry||0;grp.add(g);return g;}
function hit(name,x,y,z,r){var h=C.mkHit(name,x,y,z,r);h.visible=false;hits.push(h);return h;}
var cp={x:0,z:0};function anim(x,z,f){C.winAnim.push(function(t){gt=t;if(inG&&Math.abs(cp.x-x)<10&&Math.abs(cp.z-z)<10)f(t);});}
var AC=null;
function tone(f,d,type,v,delay){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),n=AC.createGain(),t0=AC.currentTime+(delay||0);o.type=type||'sine';o.frequency.value=f;n.gain.setValueAtTime(v||.06,t0);n.gain.exponentialRampToValueAtTime(.0005,t0+d);o.connect(n);n.connect(AC.destination);o.start(t0);o.stop(t0+d+.02);}catch(e){}}
var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
trk.onBeforeRender=function(rd,sc,cam){cp.x=cam.position.x;cp.z=cam.position.z;var on=cam.position.x>12.8&&cam.position.z>-12&&cam.position.z<37;if(on!==inG){inG=on;grp.visible=on;hits.forEach(function(h){h.visible=on;});}};
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function head(box,title,sub){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;text-align:center;margin:4px 0',title,box);el('div','font-size:14px;opacity:.85;text-align:center;margin-bottom:8px;line-height:1.4',sub,box);return el('div','text-align:center;font-size:15px;min-height:22px;margin:6px 0',null,box);}
var BT='border-radius:14px;border:2px solid rgba(255,255,255,.3);color:#fff;cursor:pointer;touch-action:manipulation;padding:0;';
function F111(key,room){C.feat=C.feat||{};C.feat['garden_r111_'+key]=room;C.feats=C.feats||[];C.feats.push('r111:garden-'+key);}
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}last=g;
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r111force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  nf.roomId=id;nf.isR24=true;nf.isR111=true;C.r111games=C.r111games||{};C.r111games[id]=nf;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=nf;F111('game_'+key,id);
}

/* משחק 1. g_green: "ערימות הזרעים" - ניים. שלוש שורות זרעים; לוחצים על זרע בשורה והוא וכל מה שאחריו נלקחים. מי שלוקח את הזרע האחרון מנצח */
variant('g_green','seed-nim',function(box,g){
  var st=null,init=null,busy=false,mv=0;
  function ns(a){return a[0]^a[1]^a[2];}
  for(var k=0;k<200&&!init;k++){var a=[3+Math.floor(Math.random()*5),3+Math.floor(Math.random()*5),3+Math.floor(Math.random()*5)];if(ns(a)!==0)init=a;}
  init=init||[3,4,5];st=init.slice();
  head(box,'🌱 ערימות הזרעים','שלוש שורות של זרעים. בכל תור לוחצים על זרע בשורה אחת, והוא וכל הזרעים שמימינו בשורה נלקחים. אחר כך תור הגנן. מי שלוקח את הזרע האחרון מנצח, אז כדאי לחשוב כמה צעדים קדימה.');
  var info=el('div','text-align:center;font-size:14px;color:#ffe9b0;min-height:20px;direction:rtl',null,box);
  var rows=el('div','display:flex;flex-direction:column;gap:6px;align-items:center;direction:ltr;margin:8px 0',null,box),cells=[];
  for(var r=0;r<3;r++){var rw=el('div','display:flex;gap:4px;min-height:40px',null,rows);cells.push([]);
    for(var c=0;c<7;c++)(function(r,c){var b=el('button',BT+'width:38px;height:38px;font-size:22px;line-height:1',null,rw);b.onclick=function(){take(r,c);};cells[r].push(b);})(r,c);}
  var rs=el('button',BT+'padding:6px 14px;font-size:14px;background:#4a3a22;display:block;margin:4px auto',null,box);rs.textContent='🔄 מתחילים מחדש';
  function paint(){for(var r=0;r<3;r++)for(var c=0;c<7;c++){var e=cells[r][c],on=c<st[r];e.style.visibility=c<init[r]?'visible':'hidden';e.textContent=on?'🌱':'';e.style.background=on?'#4d6a2a':'#2a2a22';e.style.opacity=on?'1':'.4';}}
  function say(t){info.textContent=t;}
  function aiMove(){var a=st.slice(),x=ns(a),done=false;
    if(x!==0)for(var r=0;r<3&&!done;r++){var t=a[r]^x;if(t<a[r]){st[r]=t;done=true;}}
    if(!done){var m=0;for(var r=1;r<3;r++)if(a[r]>a[m])m=r;st[m]=a[m]-1;}
    C.sfx('chat');paint();
    if(st[0]+st[1]+st[2]===0){say('הגנן לקח את האחרון. מנסים שוב מאותה התחלה.');g.tm.push(setTimeout(function(){if(g.won)return;st=init.slice();mv=0;busy=false;paint();say('מתחילים מחדש. התור שלכם.');},1200));return;}
    busy=false;say('התור שלכם. נשארו '+(st[0]+st[1]+st[2])+' זרעים.');}
  function take(r,c){if(g.won||busy||c>=st[r])return;st[r]=c;mv++;C.sfx('pick');paint();
    if(st[0]+st[1]+st[2]===0){say('לקחתם את הזרע האחרון!');g.tm.push(setTimeout(function(){g.win('הזרע האחרון נלקח, והערוגה שלכם. הגנן מחייך בחצי פה וממלמל משהו על מזל מתחילים.');},500));return;}
    busy=true;say('הגנן חושב...');g.tm.push(setTimeout(function(){if(!g.won)aiMove();},650));}
  rs.onclick=function(){if(g.won)return;st=init.slice();busy=false;paint();say('מתחילים מחדש.');};
  paint();say('התור שלכם. יש '+(st[0]+st[1]+st[2])+' זרעים.');
  g.solve=function(){st=[0,0,0];paint();g.win('כל הזרעים נלקחו.');};
});

/* משחק 2. g_veg: "הפיכת הדלעות" - מיון פנקייקים. ערימה של דלעות בגדלים שונים; לוחצים על דלעת וכל מה שמעליה (והיא) מתהפך. הקטנה למעלה והגדולה למטה */
variant('g_veg','pumpkin-flip',function(box,g){
  var N=6,st=[],mv=0;
  for(var k=0;k<60;k++){st=[];for(var i=1;i<=N;i++)st.push(i);for(var i=N-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=st[i];st[i]=st[j];st[j]=t;}
    var ok=0;for(var i=0;i<N;i++)if(st[i]===i+1)ok++;if(ok<=1&&st.some(function(v,i){return v!==i+1;}))break;}
  function sorted(){return st.every(function(v,i){return v===i+1;});}
  head(box,'🎃 הפיכת הדלעות','ערימה של דלעות בגדלים שונים. לוחצים על דלעת, ומרימים את כל הערימה שמעליה ואותה יחד, והופכים אותה. סידרו כך שהקטנה תהיה למעלה וכל אחת גדולה מזו שמעליה.');
  var info=el('div','text-align:center;font-size:14px;color:#ffe9b0;min-height:20px;direction:rtl',null,box);
  var col=el('div','display:flex;flex-direction:column;gap:4px;align-items:center;direction:ltr;margin:8px 0',null,box),cells=[];
  for(var i=0;i<N;i++)(function(i){var b=el('button',BT+'height:38px;font-size:18px;line-height:1;background:#b8641e;display:flex;align-items:center;justify-content:center;overflow:hidden',null,col);b.onclick=function(){flip(i);};cells.push(b);})(i);
  function paint(){for(var i=0;i<N;i++){var e=cells[i],v=st[i];e.style.width=(70+v*26)+'px';e.textContent='🎃'.repeat(v);e.style.background=(i>0&&st[i-1]<v)||(i===0&&false)?'#b8641e':'#a8581a';}info.textContent='הפיכות: '+mv;}
  function flip(i){if(g.won||i===0)return;var h=st.slice(0,i+1).reverse();for(var k=0;k<=i;k++)st[k]=h[k];mv++;C.sfx('chat');paint();
    if(sorted())g.tm.push(setTimeout(function(){g.win('הדלעות מסודרות מהקטנה לגדולה. החקלאי מתרגש, ומנסה להרים את הגדולה בעצמו.');},450));}
  paint();
  g.solve=function(){st=[];for(var i=1;i<=N;i++)st.push(i);paint();g.win('הערימה מסודרת.');};
});

/* 3. g_court: כדור פורח קשור, מתנדנד באוויר; בלחיצה הלהבה מתלקחת והוא עולה */
(function(){
  var X=14.4,Z=13.6,g=G(X,0,Z,0),k0=-9,rd=M(0xc83a2a,.7),yl=M(0xf0c040,.7),bl=M(0x2a6ab0,.7),ro=M(0x6a5030,.9),wk=M(0x8a6a3a,.9);
  Cy(g,.05,.3,M(0x5a5a58,.9),0,.15,0);Cy(g,.012,.5,ro,0,.45,0);
  var bal=new T.Group();bal.position.set(0,1.05,0);g.add(bal);
  El(bal,.55,.62,.55,rd,0,.95,0);El(bal,.56,.12,.56,yl,0,.95,0);El(bal,.4,.38,.4,bl,0,1.38,0);El(bal,.2,.2,.2,rd,0,.42,0);
  Bx(bal,.22,.16,.22,wk,0,0,0);
  [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(p){var r=Cy(bal,.006,.6,ro,p[0]*.07,.34,p[1]*.07);r.rotation.z=-p[0]*.17;r.rotation.x=p[1]*.17;});
  var fl=Cn(bal,.05,.16,M(0xffa020,.5),0,.22,0);fl.material=new T.MeshBasicMaterial({color:0xffb030});
  C.items.g111_balloon=function(){k0=gt;C.sfx('chat');C.toast('🎈 הלהבה מתלקחת והכדור הפורח מתרומם בכבוד. החבל מזכיר לו שהוא רק בהשאלה.');tone(120,.6,'sawtooth',.02);tone(160,.5,'sawtooth',.02,.1);};
  hit('g111_balloon',X,1.4,Z,.7);
  anim(X,Z,function(t){var u=t-k0,q=u>=0&&u<3,up=q?Math.sin(u/3*PI)*.35:0;bal.position.y=1.05+Math.sin(t*.7)*.04+up;bal.rotation.z=Math.sin(t*.5)*.04;bal.rotation.x=Math.cos(t*.43)*.03;bal.rotation.y=t*.08;
    var f=q?1.6:.5+Math.max(0,Math.sin(t*9))*.2;fl.scale.set(.05*f,.16*f,.05*f);});
  F111('balloon','g_court');
})();

/* 4. g_stable: ערימת עלי שלכת וגרפה; בלחיצה משב רוח מסחרר עלים */
(function(){
  var X=30.0,Z=21.1,g=G(X,0,Z,.4),k0=-9,cs=[0xc86a1a,0xd8a020,0x9a4a1a,0xb8801a,0x8a5a20].map(function(c){return M(c,.9);});
  El(g,.34,.07,.3,cs[2],0,.04,0);
  for(var i=0;i<22;i++){var an=i*2.4,rr=.05+(i%7)*.06,ht=.1-rr*.18+(i%3)*.01,lf=Bx(g,.17,.012,.1,cs[i%5],Math.cos(an)*rr,Math.max(.05,ht)+.03,Math.sin(an)*rr);lf.rotation.set(Math.sin(i*1.7)*.5,an*1.3,Math.cos(i*2.3)*.5);}
  var rk=new T.Group();rk.position.set(.5,0,.1);rk.rotation.z=.32;g.add(rk);
  Cy(rk,.015,1.5,M(0x8a6a3a,.9),0,.75,0);Bx(rk,.34,.03,.04,M(0x6a6a68,.6,.5),0,.02,0);
  for(var i=0;i<6;i++)Bx(rk,.012,.12,.012,M(0x6a6a68,.6,.5),-.15+i*.06,-.03,0);
  var lv=[];for(var i=0;i<4;i++){var l=Bx(g,.1,.012,.07,cs[i],0,.2,0);lv.push(l);}
  C.items.g111_leaves=function(){k0=gt;C.sfx('chat');C.toast('🍂 משב רוח מעיף את העלים בסיבוב מלא. הגרפה נשענת בצד ומעמידה פנים שלא ראתה.');tone(300,.5,'sine',.02);tone(380,.5,'sine',.015,.1);};
  hit('g111_leaves',X,.35,Z,.7);
  anim(X,Z,function(t){var u=t-k0,q=u>=0&&u<3;lv.forEach(function(l,i){
    if(q){var a=u*3+i*1.6,rr=.2+u*.12;l.position.set(Math.cos(a)*rr,.25+u*.3*(1-u/3.3)+i*.05,Math.sin(a)*rr);l.rotation.set(t*3+i,t*2,t*4);}
    else{var p=(t*.1+i*.25)%1;l.position.set(Math.sin(p*5+i)*.35,.8*(1-p)+.1,Math.cos(p*4+i)*.3);l.rotation.set(p*6+i,p*3,p*5);}});});
  F111('leaves','g_stable');
})();

/* 5. g_court: מכונת בועות על חצובה, בועות עולות ונעלמות; בלחיצה פרץ בועות */
(function(){
  var X=21.8,Z=13.9,g=G(X,0,Z,-.5),k0=-9,mt=M(0xa8a8a4,.3,.8),dk=M(0x3a3a3a,.6,.3),rd=M(0xc83a2a,.5);
  [[0,.12],[2.1,.12],[4.2,.12]].forEach(function(p){var l=Cy(g,.012,.7,dk,Math.cos(p[0])*.15,.33,Math.sin(p[0])*.15);l.rotation.z=Math.cos(p[0]+PI/2)*.2;l.rotation.x=-Math.sin(p[0]+PI/2)*.2;});
  var bd=Cy(g,.14,.34,mt,0,.78,0);bd.rotation.z=PI/2;Cy(g,.145,.04,rd,.12,.78,0).rotation.z=PI/2;Cy(g,.1,.02,dk,-.17,.78,0).rotation.z=PI/2;
  var wd=new T.Mesh(new T.TorusGeometry(.07,.008,6,14),dk);wd.position.set(.2,.78,0);wd.rotation.y=PI/2;g.add(wd);
  var bm=new T.MeshBasicMaterial({color:0xd8f2ff,transparent:true,opacity:.6,depthWrite:false});
  var bb=[];for(var i=0;i<7;i++){var s=new T.Mesh(GS,bm);s.scale.set(.05,.05,.05);g.add(s);bb.push(s);}
  C.items.g111_bubbles=function(){k0=gt;C.sfx('chat');C.toast('🫧 המכונה מפיקה ענן בועות. אחת מהן מתפוצצת בדיוק על האף שלכם. זה לא מקרי, והמכונה יודעת.');tone(700,.07,'sine',.03);tone(900,.07,'sine',.03,.1);tone(1100,.07,'sine',.03,.2);};
  hit('g111_bubbles',X,.8,Z,.55);
  anim(X,Z,function(t){var u=t-k0,q=u>=0&&u<3,sp=q?.6:.22;bb.forEach(function(s,i){var p=(t*sp+i/7)%1,sz=.06+p*.1*(i%3+1)/2;
    s.position.set(.25+p*.7*Math.cos(i*.9),.78+p*.9+Math.sin(p*9+i)*.05,Math.sin(i*1.7)*p*.4);s.scale.set(sz,sz,sz);s.visible=p<.97&&(q||i<3);});
    wd.rotation.x=Math.sin(t*2)*.15;});
  F111('bubbles','g_court');
})();

/* 6. g_orchard: שמיכת פיקניק עם סל, סופגניות וקומקום מהביל; בלחיצה סופגנייה נעלמת וחוזרת */
(function(){
  var X=34.5,Z=6.4,g=G(X,0,Z,.3),k0=-9;
  var bt=C.canvasTex(128,128,function(c,w,h){c.fillStyle='#f4efe4';c.fillRect(0,0,w,h);c.fillStyle='#c83a3a';for(var i=0;i<4;i++){c.globalAlpha=.55;c.fillRect(i*32,0,16,h);c.fillRect(0,i*32,w,16);}});
  var bm=new T.MeshStandardMaterial({map:bt,roughness:.95});
  var bl=Bx(g,1.5,.04,1.2,bm,0,.05,0);
  var bs=Cy(g,.2,.2,M(0x9a7040,.9),-.45,.17,-.3);Bx(g,.34,.03,.05,M(0x7a5430,.9),-.45,.31,-.3);
  Cy(g,.3,.03,M(0x8a6a3a,.9),.22,.27,0);Cy(g,.05,.26,M(0x6a4a28,.9),.22,.13,0);
  var pl=Cy(g,.2,.03,M(0xf0f0ec,.4),.1,.31,0);
  var sf=[0,1,2].map(function(i){var s=new T.Group();s.position.set(.1+Math.cos(i*2.1)*.09,.37,Math.sin(i*2.1)*.09);g.add(s);El(s,.075,.055,.075,M(0xc8883a,.8),0,0,0);El(s,.055,.016,.055,wh0(),0,.048,0);return s;});
  function wh0(){return M(0xf8f4ec,.9);}
  var tp=new T.Group();tp.position.set(.38,.3,0);g.add(tp);El(tp,.09,.08,.09,M(0x3a7a9a,.5),0,.09,0);Cy(tp,.025,.06,M(0x3a7a9a,.5),0,.18,0);Bx(tp,.1,.02,.02,M(0x3a7a9a,.5),.1,.1,0).rotation.z=.4;
  var sm=[0,1,2].map(function(i){var m=new T.Mesh(GS,new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0,depthWrite:false}));m.scale.set(.04,.04,.04);tp.add(m);return m;});
  C.items.g111_picnic=function(){k0=gt;C.sfx('chat');C.toast('🍩 סופגנייה אחת נעלמה ברגע של חוסר תשומת לב. בסל מתגלה פתק: "לא אני". כתב היד מוכר.');tone(420,.08,'triangle',.04);tone(520,.1,'triangle',.04,.12);};
  hit('g111_picnic',X,.3,Z,.8);
  anim(X,Z,function(t){var u=t-k0,q=u>=0&&u<9;sf[1].visible=!(q&&u>.4);
    sm.forEach(function(m,i){var p=(t*.35+i/3)%1;m.position.set(Math.sin(p*6+i)*.03,.24+p*.5,0);var s=.035+p*.08;m.scale.set(s,s,s);m.material.opacity=(1-p)*.35;});});
  F111('picnic','g_orchard');
})();
}catch(e){console.warn('r111_garden',e);}
});
