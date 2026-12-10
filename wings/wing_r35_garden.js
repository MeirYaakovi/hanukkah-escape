/* wing_r35_garden: ריצה 33 - הגן. 2 משחקי חדר (g_rose ריבוע הוורדים, g_orchard זוגות הפרי; 50/50, CASTLE.r35force=true כופה) + 4 עצמים (חץ רוח, פנסי מים, ברז ודלי, עכבר בקש). */
addWing('r35_garden', function(C){
try{
var T=C.THREE,PI=Math.PI,inG=false,hits=[],gt=0;
var grp=new T.Group();grp.visible=false;C.scene.add(grp);grp.userData.r35=1;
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
function F33(key,room){C.feat=C.feat||{};C.feat['garden_r35_'+key]=room;C.feats=C.feats||[];C.feats.push('r35:garden-'+key);}
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}last=g;
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r35force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  nf.roomId=id;nf.isR24=true;nf.isR33=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=nf;F33('game_'+key,id);
}


/* משחק 1. g_rose: "ריבוע הוורדים" - לוח 4x4, בכל שורה ועמודה כל צבע ורד פעם אחת. לוחצים כדי להחליף צבע */
variant('g_rose','rose-square',function(box,g){
  head(box,'🌹 ריבוע הוורדים','בערוגה 4x4 צריכים לצמוח ארבעה צבעי ורדים, כך שבכל שורה ובכל עמודה כל צבע מופיע פעם אחת בלבד. הוורדים עם המסגרת כבר נטועים ואי אפשר לשנות אותם. לחצו על משבצת ריקה כדי להחליף צבע.');
  var E=['🌹','🌷','🌻','🪻'],perm=[0,1,2,3].sort(function(){return Math.random()-.5;}),S=[],i,j;
  for(i=0;i<4;i++){S.push([]);for(j=0;j<4;j++)S[i].push(perm[(i*(i<2?2:2)+j+(i>=2?1:0)+Math.floor(i/2)*0)%4]);}
  /* בנייה בטוחה: ריבוע לטיני מוזז */
  S=[];for(i=0;i<4;i++){S.push([]);for(j=0;j<4;j++)S[i].push(perm[(i+j)%4]);}
  var fx=[],B=[];for(i=0;i<4;i++){fx.push([]);B.push([]);for(j=0;j<4;j++){var f=Math.random()<.4;fx[i].push(f);B[i].push(f?S[i][j]:-1);}}
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:22px;direction:rtl',null,box);
  var gr=el('div','display:grid;grid-template-columns:repeat(4,62px);gap:6px;justify-content:center;direction:ltr;margin:8px auto',null,box),bt=[];
  function ok(){var c=0;for(i=0;i<4;i++){var r={},cl={};for(j=0;j<4;j++){if(B[i][j]<0)return false;r[B[i][j]]=1;cl[B[j][i]]=1;}if(Object.keys(r).length<4||Object.keys(cl).length<4)return false;}return true;}
  function bad(a,b){var v=B[a][b];if(v<0)return false;for(var k=0;k<4;k++){if(k!==b&&B[a][k]===v)return true;if(k!==a&&B[k][b]===v)return true;}return false;}
  function paint(){var n=0;for(i=0;i<4;i++)for(j=0;j<4;j++){var b=bt[i*4+j],v=B[i][j];b.textContent=v<0?'':E[v];b.style.border=fx[i][j]?'3px solid #ffe9b0':bad(i,j)?'2px solid #e05050':'2px solid rgba(255,255,255,.3)';if(v>=0)n++;}st.textContent='נטועות: '+n+'/16';}
  function tap(a,b,sync){if(g.won||fx[a][b])return;B[a][b]=B[a][b]>=3?-1:B[a][b]+1;C.sfx('pick');paint();
    if(ok()){var m='הערוגה מושלמת, כל ורד במקומו. ריח מתוק עולה באוויר.';if(sync)g.win(m);else g.tm.push(setTimeout(function(){g.win(m);},350));}}
  for(i=0;i<4;i++)for(j=0;j<4;j++)(function(a,b){var q=el('button',BT+'height:58px;font-size:26px;background:#2a3a22',null,gr);bt.push(q);q.onclick=function(){tap(a,b);};})(i,j);
  paint();
  g.solve=function(){for(i=0;i<4;i++)for(j=0;j<4;j++)B[i][j]=S[i][j];paint();if(ok())g.win('הערוגה מושלמת, כל ורד במקומו. ריח מתוק עולה באוויר.');};
});

/* משחק 2. g_orchard: "זוגות הפרי" - זיכרון, שמונה קלפים, ארבעה זוגות */
variant('g_orchard','fruit-pairs',function(box,g){
  head(box,'🍎 זוגות הפרי','שמונה סלים הפוכים, בכל אחד פרי. הפכו שני סלים בכל תור. אם הפירות זהים הם נשארים גלויים, אחרת הם נסגרים. מצאו את כל ארבעת הזוגות.');
  var F=['🍎','🍐','🍇','🫒'],D=F.concat(F).sort(function(){return Math.random()-.5;}),op=[],mt=[],busy=false,tr=0;
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:22px;direction:rtl',null,box);
  var gr=el('div','display:grid;grid-template-columns:repeat(4,62px);gap:6px;justify-content:center;direction:ltr;margin:8px auto',null,box),bt=[];
  function paint(){bt.forEach(function(b,i){var s=mt[i]||op.indexOf(i)>=0;b.textContent=s?D[i]:'🧺';b.style.background=mt[i]?'#2a6a3a':s?'#6a5a20':'#3a2a14';});st.textContent='ניסיונות: '+tr+' | זוגות: '+(mt.filter(Boolean).length/2)+'/4';}
  function tap(i,sync){if(g.won||busy||mt[i]||op.indexOf(i)>=0)return;op.push(i);C.sfx('pick');
    if(op.length===2){tr++;var a=op[0],b=op[1];
      if(D[a]===D[b]){mt[a]=mt[b]=true;op=[];paint();if(mt.filter(Boolean).length===8){var m='כל הזוגות נמצאו! הסלים מלאים ושקיעה זהובה בפרדס.';if(sync)g.win(m);else g.tm.push(setTimeout(function(){g.win(m);},350));}return;}
      busy=true;paint();g.tm.push(setTimeout(function(){op=[];busy=false;paint();},sync?0:800));return;}
    paint();}
  for(var i=0;i<8;i++)(function(i){var q=el('button',BT+'height:62px;font-size:28px;background:#3a2a14',null,gr);bt.push(q);q.onclick=function(){tap(i);};})(i);
  paint();
  g.solve=function(){busy=false;op=[];mt=[];F.forEach(function(f){var a=D.indexOf(f),b=D.lastIndexOf(f);tap(a,true);tap(b,true);});};
});

/* 3. g_court: חץ רוח עם סביבון; לחיצה: מסתובב מהר */
(function(){
  var X=15.0,Z=3.2,g=G(X,0,Z,0),mt=M(0x6a6a70,.5,.5),gd=M(0xd8a820,.4,.6),rd=M(0xc83a2a,.7);
  Cy(g,.04,2.2,mt,0,1.1,0);var v=new T.Group();v.position.y=2.25;g.add(v);
  Bx(v,.7,.03,.03,mt,0,0,0);Cn(v,.07,.2,gd,.4,0,0).rotation.z=-PI/2;Bx(v,.2,.22,.02,rd,-.3,.05,0);
  var dr=new T.Group();dr.position.y=2.55;g.add(dr);Cn(dr,.1,.18,gd,0,-.08,0).rotation.x=PI;Cy(dr,.1,.12,gd,0,.07,0);Cy(dr,.015,.12,mt,0,.18,0);
  var k0=0;
  C.items.g35_vane=function(){k0=gt+3;C.sfx('chat');C.toast('🧭 חץ הרוח מסתובב והסביבון שעליו משתולל. הוא מצביע בעקשנות לכיוון המטבח, אי אפשר לדעת למה.');tone(600,.08,'triangle',.04);tone(800,.1,'triangle',.04,.1);tone(1000,.1,'triangle',.04,.2);};
  hit('g35_vane',X,1.8,Z,.6);
  anim(function(t){var q=Math.max(0,(k0-t)/3);v.rotation.y=t*.4+Math.sin(t*.7)*.5+(1-q)*0*0+q*t*6;dr.rotation.y=t*(1.5+q*12);});
  F33('vane','g_court');
})();

/* 4. g_pond: פנסי נרות צפים; לחיצה: מתקבצים ומתפזרים */
(function(){
  var X=39.2,Z=-7.8,g=G(X,0,Z,0),pw=M(0xf4ecd8,.8),fl=new T.MeshBasicMaterial({color:0xffc040}),cs=[];
  for(var i=0;i<4;i++){var c=new T.Group();g.add(c);Cy(c,.1,.06,M(0x8a5a30,.8),0,0,0);Cy(c,.03,.12,pw,0,.09,0);var f=El(c,.025,.045,.025,fl,0,.18,0);cs.push([c,f]);}
  var k0=0;
  C.items.g35_candles=function(){k0=gt+3;C.sfx('chat');C.toast('🕯️ נרות צפים מתקרבים זה לזה ומתפזרים שוב על המים. הברווזים מבקשים משאלה, והיא כנראה קשורה בלחם.');tone(700,.15,'sine',.03);tone(900,.15,'sine',.03,.2);};
  hit('g35_candles',X,.25,Z,.6);
  anim(function(t){var q=Math.max(0,(k0-t)/3),u=Math.sin(q*PI);cs.forEach(function(e,i){var a=t*.3+i*1.57,R=.45*(1-.7*u);e[0].position.set(Math.cos(a)*R,.04+Math.sin(t*1.6+i)*.015,Math.sin(a)*R);e[1].scale.y=.045*(1+.3*Math.sin(t*12+i*2));});});
  F33('candles','g_pond');
})();

/* 5. g_stable: ברז עם דלי שמתמלא וגולש; לחיצה: פותחים מים */
(function(){
  var X=31.4,Z=32.9,g=G(X,0,Z,.2),st=M(0x8a8780,.7,.3),wd=M(0x7a5a30,.85),wt=new T.MeshStandardMaterial({color:0x4a9ae0,transparent:true,opacity:.8,roughness:.2});
  Cy(g,.05,.9,st,0,.45,0);Bx(g,.05,.05,.3,st,0,.9,.14);var dp=Bx(g,.025,.5,.025,wt,0,.62,.27);dp.visible=false;
  var bk=Cy(g,.2,.3,wd,0,.15,.27);var lv=Cy(g,.17,.28,wt,0,.04,.27);lv.scale.y=.01;
  var k0=0,lvl=0;
  C.items.g35_tap=function(){k0=gt+3;C.sfx('chat');C.toast('🚰 הברז נפתח והדלי מתמלא עד שפתו. הסוסים מביטים מרחוק ומתנהגים כאילו אין להם בכלל צמא.');tone(300,.4,'sine',.03);tone(360,.4,'sine',.03,.3);};
  hit('g35_tap',X,.7,Z+.1,.5);
  anim(function(t){var on=k0>t;dp.visible=on;if(on)dp.scale.x=1+Math.sin(t*30)*.3;lvl+=on?.01:-.003;lvl=Math.max(0,Math.min(1,lvl));lv.scale.y=.01+lvl*.26;lv.position.y=.02+lvl*.13;});
  F33('tap','g_stable');
})();

/* 6. g_veg: עכבר קטן מציץ מערימת קש; לחיצה: בורח וחוזר */
(function(){
  var X=33.6,Z=-1.6,g=G(X,0,Z,-.5),hy=M(0xd8b848,.95),mc=M(0x9a9a9a,.8),pk=M(0xe89aa0,.8),bk=new T.MeshBasicMaterial({color:0x111111});
  El(g,.4,.28,.34,hy,0,.2,0);El(g,.3,.2,.3,hy,.08,.38,.02);
  var m=new T.Group();m.position.set(.2,.18,.3);g.add(m);El(m,.09,.07,.12,mc,0,0,0);El(m,.045,.045,.05,mc,0,.02,.1);El(m,.035,.035,.01,pk,-.05,.08,.02);El(m,.035,.035,.01,pk,.05,.08,.02);El(m,.012,.012,.012,bk,-.025,.04,.14);El(m,.012,.012,.012,bk,.025,.04,.14);var tl=Bx(m,.01,.01,.2,pk,0,0,-.18);
  var k0=0;
  C.items.g35_mouse=function(){k0=gt+3;C.sfx('chat');C.toast('🐭 העכבר מתכווץ בבהלה, נעלם בתוך הקש ומציץ שוב. הוא גנב גרגר חיטה ועדיין לא החליט אם להתחרט.');tone(1400,.05,'square',.02);tone(1700,.05,'square',.02,.08);};
  hit('g35_mouse',X+.1,.3,Z+.15,.45);
  anim(function(t){var q=Math.max(0,(k0-t)/3),h=q>.2?0:Math.max(0,Math.sin(t*.9)*.5+.55);m.position.y=.18-(1-Math.min(1,h*1.4))*.16-(q>0?.18*Math.sin(q*PI):0);m.position.z=.3-(q>0?.2*Math.sin(q*PI):0);tl.rotation.y=Math.sin(t*5)*.4;});
  F33('mouse','g_veg');
})();
}catch(e){console.warn('r35_garden',e);}
});
