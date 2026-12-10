/* wing_r40_garden: ריצה 36 - הגן. 2 משחקי חדר (g_green זיכרון הפרחים, g_stable קוד המספוא; 50/50, CASTLE.r40force=true כופה) + 4 עצמים (דחליל, פנס פרדס, זחל על עלה, קשת ורדים). */
addWing('r40_garden', function(C){
try{
var T=C.THREE,PI=Math.PI,inG=false,hits=[],gt=0;
var grp=new T.Group();grp.visible=false;C.scene.add(grp);grp.userData.r40=1;
var MC={};function M(c,r,m){var k=c+'_'+r+'_'+(m||0);return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:c,roughness:r==null?.85:r,metalness:m||0}));}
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
function F36(key,room){C.feat=C.feat||{};C.feat['garden_r40_'+key]=room;C.feats=C.feats||[];C.feats.push('r40:garden-'+key);}
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}last=g;
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r40force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  nf.roomId=id;nf.isR24=true;nf.isR40=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=nf;(C.r40games=C.r40games||{})[id]=nf;F36('game_'+key,id);
}



/* משחק 1. g_green: "זיכרון הפרחים" - ארבעה פרחים נדלקים ברצף, חוזרים עליו (שלב אחר שלב עד 5) */
variant('g_green','flower-memory',function(box,g){
  head(box,'🌺 זיכרון הפרחים','ארבעה פרחים בחממה נפתחים ברצף. צפו ברצף וחזרו עליו לפי הסדר. בכל סבב הרצף מתארך, עד חמישה פרחים.');
  var E=['🌺','🌼','🌸','💐'],CL=['#a02a4a','#a08a20','#a05a8a','#2a7a4a'],seq=[],pos=0,busy=true,N=5,i;
  for(i=0;i<N;i++)seq.push(Math.floor(Math.random()*4));
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:22px;direction:rtl',null,box);
  var gr=el('div','display:grid;grid-template-columns:repeat(2,84px);gap:8px;justify-content:center;direction:ltr;margin:8px auto',null,box),bt=[];
  var lvl=1;
  function lit(k,on){bt[k].style.filter=on?'brightness(2.2)':'none';bt[k].style.transform=on?'scale(1.08)':'none';}
  function play(){busy=true;pos=0;st.textContent='צפו... שלב '+lvl+'/'+N;var k;
    for(k=0;k<lvl;k++)(function(k){g.tm.push(setTimeout(function(){lit(seq[k],true);tone(400+seq[k]*130,.25,'sine',.05);},500+k*750));g.tm.push(setTimeout(function(){lit(seq[k],false);},500+k*750+500));})(k);
    g.tm.push(setTimeout(function(){busy=false;st.textContent='תורכם: חזרו על '+lvl+' פרחים';},500+lvl*750));}
  function tap(k,sync){if(g.won||busy)return;lit(k,true);g.tm.push(setTimeout(function(){lit(k,false);},180));C.sfx('pick');
    if(k!==seq[pos]){st.textContent='טעות, מתחילים את הרצף מחדש.';busy=true;g.tm.push(setTimeout(play,900));return;}
    pos++;if(pos===lvl){if(lvl===N){var m='כל הפרחים נפתחו בסדר הנכון! החממה מתמלאת בריח.';if(sync)g.win(m);else g.tm.push(setTimeout(function(){g.win(m);},350));}else{lvl++;busy=true;st.textContent='נכון! שלב הבא...';g.tm.push(setTimeout(play,900));}}}
  for(i=0;i<4;i++)(function(k){var q=el('button',BT+'height:84px;font-size:36px;background:'+CL[k]+';transition:filter .15s,transform .15s',E[k],gr);bt.push(q);q.onclick=function(){tap(k);};})(i);
  g.tm.push(setTimeout(play,500));
  g.solve=function(){g.tm.forEach(function(x){clearTimeout(x);});g.tm=[];lvl=N;pos=0;busy=false;for(var k=0;k<N;k++){busy=false;tap(seq[k],true);}};
});

/* משחק 2. g_stable: "קוד המספוא" - ניחוש שלושה מזונות שונים לפי רמזים (מסטרמיינד) */
variant('g_stable','feed-code',function(box,g){
  head(box,'🐴 קוד המספוא','הסוס אוכל רק שילוב אחד של שלושה מזונות שונים, בסדר מסוים. בחרו שלושה ולחצו על "בדיקה". ✅ = מזון במקום הנכון, 🟡 = מזון נכון במקום אחר.');
  var F=['🥕','🌾','🍎','🧂'],sec=F.map(function(_,i){return i;}).sort(function(){return Math.random()-.5;}).slice(0,3),cur=[0,1,2],i;
  var hist=el('div','text-align:center;font-size:15px;direction:ltr;min-height:30px;line-height:1.7',null,box);
  var row=el('div','display:flex;gap:8px;justify-content:center;direction:ltr;margin:8px 0',null,box),bt=[];
  function paint(){bt.forEach(function(b,k){b.textContent=F[cur[k]];});}
  function chk(sync){if(g.won)return;var ex=0,pa=0,k;for(k=0;k<3;k++){if(cur[k]===sec[k])ex++;else if(sec.indexOf(cur[k])>=0)pa++;}
    el('div','',cur.map(function(c){return F[c];}).join(' ')+'  '+'✅'.repeat(ex)+'🟡'.repeat(pa)+(ex+pa===0?'⚪':''),hist);C.sfx('pick');
    if(ex===3){var m='הסוס אכל בתיאבון וצהל בהנאה. הדלת נפתחת.';if(sync)g.win(m);else g.tm.push(setTimeout(function(){g.win(m);},350));}}
  for(i=0;i<3;i++)(function(k){var q=el('button',BT+'width:64px;height:64px;font-size:30px;background:#3a2a14',null,row);bt.push(q);q.onclick=function(){if(g.won)return;cur[k]=(cur[k]+1)%4;paint();};})(i);
  var go=el('button',BT+'display:block;margin:6px auto;padding:10px 22px;font-size:16px;background:#2a6a3a','בדיקה',box);go.onclick=function(){chk();};
  paint();
  g.solve=function(){cur=sec.slice();paint();chk(true);};
});

/* 3. g_veg: דחליל שמנופף בזרועות; לחיצה: מרים כובע */
(function(){
  var X=29.6,Z=-2.4,g=G(X,0,Z,.4),wd=M(0x7a5a30,.9),hy=M(0xd8b848,.95),cl=M(0x3a5a8a,.9),hat=M(0x5a3a20,.85),fc=M(0xe8c898,.8),bk=new T.MeshBasicMaterial({color:0x111111});
  Cy(g,.03,1.6,wd,0,.8,0);var tor=Bx(g,.3,.5,.16,cl,0,1.25,0);El(g,.15,.15,.15,fc,0,1.68,.01);
  El(g,.012,.012,.012,bk,-.05,1.7,.15);El(g,.012,.012,.012,bk,.05,1.7,.15);
  var hg=new T.Group();hg.position.set(0,1.82,0);g.add(hg);Cy(hg,.2,.02,hat,0,0,0);Cy(hg,.11,.14,hat,0,.08,0);
  var al=new T.Group(),ar=new T.Group();al.position.set(-.16,1.4,0);ar.position.set(.16,1.4,0);g.add(al);g.add(ar);
  Bx(al,.5,.05,.05,wd,-.25,0,0);Bx(ar,.5,.05,.05,wd,.25,0,0);El(al,.07,.04,.04,hy,-.5,0,0);El(ar,.07,.04,.04,hy,.5,0,0);
  var k0=0;
  C.items.g40_scarecrow=function(){k0=gt+3;C.sfx('chat');C.toast('🎩 הדחליל מרים את הכובע בנימוס ומנופף. הצפורים מסביב מעמידות פנים שהן לא מפחדות.');tone(500,.08,'triangle',.04);tone(700,.1,'triangle',.04,.12);};
  hit('g40_scarecrow',X,1.2,Z,.7);
  anim(function(t){var q=Math.max(0,(k0-t)/3);al.rotation.z=Math.sin(t*.8)*.08+q*Math.sin(t*9)*.6;ar.rotation.z=-Math.sin(t*.8+1)*.08;hg.position.y=1.82+q*.12*Math.sin(Math.min(1,q*3)*PI);hg.rotation.z=q*.5*Math.sin(Math.min(1,q*3)*PI);tor.rotation.y=Math.sin(t*.5)*.05;});
  F36('scarecrow','g_veg');
})();

/* 4. g_orchard: פנס פרדס תלוי על עמוד, מתנדנד ולהבתו מרצדת; לחיצה: מתנדנד חזק */
(function(){
  var X=28.4,Z=4.4,g=G(X,0,Z,0),mt=M(0x2a2a30,.5,.5),gl=new T.MeshBasicMaterial({color:0xffc860,transparent:true,opacity:.75}),fl=new T.MeshBasicMaterial({color:0xff9a20});
  Cy(g,.04,2.1,mt,0,1.05,0);Bx(g,.5,.04,.04,mt,.25,2.1,0);
  var sw=new T.Group();sw.position.set(.5,2.1,0);g.add(sw);Cy(sw,.005,.2,mt,0,-.1,0);Cy(sw,.1,.04,mt,0,-.22,0);var lt=Cy(sw,.09,.22,gl,0,-.35,0);Cn(sw,.11,.1,mt,0,-.5,0).rotation.x=PI;var f=El(sw,.03,.06,.03,fl,0,-.35,0);Cn(sw,.1,.08,mt,0,-.2,0);
  var k0=0;
  C.items.g40_orchlamp=function(){k0=gt+3;C.sfx('chat');C.toast('🏮 הפנס מתנדנד על הקרס וצללים רוקדים בין העצים. הנר שבפנים מתעקש לא לכבות.');tone(350,.2,'sine',.04);tone(300,.25,'sine',.04,.25);};
  hit('g40_orchlamp',X+.5,1.75,Z,.5);
  anim(function(t){var q=Math.max(0,(k0-t)/3);sw.rotation.z=Math.sin(t*1.1)*.06+q*Math.sin(t*5)*.35;f.scale.y=.06*(1+.25*Math.sin(t*13)+.1*Math.sin(t*29));});
  F36('orchlamp','g_orchard');
})();

/* 5. g_green: זחל על עלה גדול, זוחל קדימה ואחורה; לחיצה: מתכרבל לכדור */
(function(){
  var X=22.4,Z=26.6,g=G(X,0,Z,.3),lf=M(0x3a8a3a,.9),gn=M(0x8ac848,.8),bk=new T.MeshBasicMaterial({color:0x111111}),st=M(0x4a7a2a,.9);
  Cy(g,.025,.7,st,0,.35,0);var l=Bx(g,.8,.03,.5,lf,0,.72,0);l.rotation.z=.05;
  var cat=new T.Group();cat.position.set(0,.78,0);g.add(cat);var sg=[];
  for(var i=0;i<5;i++){sg.push(El(cat,.07,.07,.07,gn,-.12*i+.2,0,0));}
  El(cat,.075,.075,.075,M(0xd8a030,.8),.3,.01,0);El(cat,.012,.012,.012,bk,.35,.04,.04);El(cat,.012,.012,.012,bk,.35,.04,-.04);
  var k0=0;
  C.items.g40_caterpillar=function(){k0=gt+3;C.sfx('chat');C.toast('🐛 הזחל מתכרבל לכדור קטן ומעמיד פנים שהוא גרגר. אחרי רגע הוא מציץ לראות אם הסכנה חלפה.');tone(900,.06,'sine',.03);tone(700,.08,'sine',.03,.1);};
  hit('g40_caterpillar',X,.8,Z,.5);
  anim(function(t){var q=Math.max(0,(k0-t)/3),c=q>0?Math.min(1,q*4,(1-q)*4+.0)*1:0;cat.position.x=Math.sin(t*.4)*.22;cat.rotation.y=Math.cos(t*.4)>0?0:PI;
    sg.forEach(function(s,i){var k=.2-.12*i;s.position.x=k*(1-.7*c);s.position.y=.04*Math.max(0,Math.sin(t*5-i*1.2))*(1-c)+(i%2?.03:0)*c;});});
  F36('caterpillar','g_green');
})();

/* 6. g_rose: קשת ורדים עם עלי כותרת נושרים; לחיצה: מטר עלי כותרת */
(function(){
  var X=18.6,Z=-3.0,g=G(X,0,Z,0),wd=M(0xe8e4d8,.7),lf=M(0x3a7a3a,.9),pt=new T.MeshBasicMaterial({color:0xf070a0,side:T.DoubleSide}),rs=[M(0xd83a5a,.7),M(0xf08ab0,.7),M(0xf8e8e8,.7)];
  Bx(g,.06,2.1,.06,wd,-.7,1.05,0);Bx(g,.06,2.1,.06,wd,.7,1.05,0);var tp=new T.Group();tp.position.y=2.1;g.add(tp);
  for(var a=0;a<=6;a++){var an=PI*a/6;var b=Bx(tp,.06,.06,.06,wd,Math.cos(an)*.7,Math.sin(an)*.4,0);b.rotation.z=an+PI/2;b.scale.x=.3;}
  for(var i=0;i<9;i++){El(g,.1,.1,.1,rs[i%3],(i%2?-.7:.7),.5+i*.2,.05);El(g,.08,.04,.05,lf,(i%2?-.7:.7)+.04,.45+i*.2,-.04);}
  var ps=[];for(i=0;i<8;i++){var p=Bx(g,.06,.01,.04,pt,0,1,0);ps.push(p);}
  var k0=0;
  C.items.g40_rosearch=function(){k0=gt+3;C.sfx('chat');C.toast('🌹 מטר עלי כותרת ורודים יורד מהקשת ומכסה את השביל. ריח הוורדים עולה גבוה מהצפוי.');tone(660,.1,'sine',.03);tone(880,.1,'sine',.03,.12);tone(1100,.14,'sine',.03,.24);};
  hit('g40_rosearch',X,1.4,Z,.9);
  anim(function(t){var q=Math.max(0,(k0-t)/3);ps.forEach(function(p,i){var sp=.35+i*.04,ph=(t*sp*(1+q*2)+i*.37)%1;p.position.set(Math.sin(t*1.3+i*2)*.5*(1+q),2.0-ph*2.0,Math.cos(t*1.1+i)*.15);p.rotation.set(t*2+i,t*1.4,t+i);p.visible=q>0||i<3;});});
  F36('rosearch','g_rose');
})();
}catch(e){console.warn('r40_garden',e);}
});
