addWing('r74_attic', function(C){
try{
/* wing_r74_attic: ריצה 74. 2 משחקים (שדה הרוחות attic_main, אבני המחסן attic_store) + 4 עצמים (פעמון תלוי, עורב על נדנדה, שרך, חלון גשם). 50/50 מול הקיים, CASTLE.r74force כופה, CASTLE.r74games[id]. */
var T=C.THREE,FY=7.2,PI=Math.PI;
C.feat=C.feat||[];
function reg(k,room){C.feat['attic_r74_'+k]=room;}
var G=new T.Group();G.position.set(0,FY,0);C.scene.add(G);G.visible=false;G.userData.r74=1;
var HITS=[],ANI=[],LT=0;
function hit(item,x,y,z,r){var h;C.atY(FY,function(){h=C.mkHit(item,x,y,z,r);});h.visible=false;HITS.push(h);return h;}
var MC={};function M(c,r,m){var k=c+'_'+r+'_'+(m||0);return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:c,roughness:r==null?.85:r,metalness:m||0}));}
function B(c){return new T.MeshBasicMaterial({color:c});}
function mesh(g,geo,m,x,y,z,p){var o=new T.Mesh(geo,m);o.position.set(x,y,z);if(p)o.rotation.set(p[0]||0,p[1]||0,p[2]||0);g.add(o);return o;}
function grp(x,y,z,ry){var g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry||0;G.add(g);return g;}
var AC=null;
function tone(f,d,type,v,delay){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),n=AC.createGain(),t0=AC.currentTime+(delay||0);o.type=type||'sine';o.frequency.value=f;n.gain.setValueAtTime(v||.08,t0);n.gain.exponentialRampToValueAtTime(.0005,t0+d);o.connect(n);n.connect(AC.destination);o.start(t0);o.stop(t0+d+.02);}catch(e){}}
var CAM=null,spy=new T.Mesh(new T.PlaneGeometry(.01,.01),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));spy.frustumCulled=false;spy.onBeforeRender=function(r,s,cam){CAM=cam;};C.scene.add(spy);spy.position.set(0,-50,0);
C.winAnim.push(function(t){
  if(!CAM)return;var up=CAM.position.y>4.5&&CAM.position.y<15&&CAM.position.z<-34.05;
  if(G.visible!==up){G.visible=up;HITS.forEach(function(h){h.visible=up;});}
  if(up&&t-LT>=.033){LT=t;for(var i=0;i<ANI.length;i++)ANI[i](t);}
});
function now(){return performance.now();}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function head(box,title,sub){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;text-align:center;margin:4px 0',title,box);el('div','font-size:14px;opacity:.85;text-align:center;margin-bottom:8px;line-height:1.4',sub,box);return el('div','text-align:center;font-size:15px;min-height:22px;margin:6px 0',null,box);}
var BT='border-radius:12px;border:2px solid rgba(255,255,255,.25);color:#fff;cursor:pointer;touch-action:manipulation;padding:0;';
function feat(k,room){reg(k,room);C.feats=C.feats||[];C.feats.push('r74:attic-'+k);}
function game(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var f=function(box,done){if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}
    var g=last={dead:false,won:false,tm:[]};
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r74force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  f.roomId=id;f.isR24=true;f.isR71=true;f.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=f;(C.r74games=C.r74games||{})[id]=f;C.feats=C.feats||[];C.feats.push('r74:attic:'+key);reg(key,id);
}





/* משחק 1. אולם החנוכה: "שדה הרוחות" - מוקשים: חושפים משבים בלי לכבות את הפתילים */
game('attic_main','game_wind-field',function(box,g){
  var N=6,M=5,cells,open,flag,mines,first,over,rev,flagMode=false,i;
  head(box,'🕯️ שדה הרוחות','בין הפתילים מסתתרים חמישה משבי רוח. הקישו על פתיל כדי לחשוף אותו: המספר אומר כמה משבים נמצאים סביבו. חשפו את כל הפתילים הבטוחים בלי לפגוש משב. הכפתור שמתחת ללוח עובר למצב דגל 🚩 לסימון חשד.');
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:22px;direction:rtl',null,box);
  var gr=el('div','display:grid;grid-template-columns:repeat(6,46px);gap:3px;justify-content:center;direction:ltr;margin:8px 0',null,box),cs=[];
  for(i=0;i<N*N;i++)(function(k){var c=el('button',BT+'width:46px;height:46px;font-size:20px;background:#3a3a6a',null,gr);c.onclick=function(){tap(k);};cs.push(c);})(i);
  var fb=el('button',BT+'display:block;margin:6px auto;min-width:200px;height:44px;background:#5a3a2a;font-size:16px','מצב: חשיפה',box);
  fb.onclick=function(){flagMode=!flagMode;fb.textContent=flagMode?'מצב: דגל 🚩':'מצב: חשיפה';};
  var colr=['','#7ec8ff','#7effa0','#ffd75a','#ff9a5a','#ff6a6a','#ff6aff','#fff','#fff'];
  function nb(k){var x=k%N,y=(k-x)/N,r=[];for(var dy=-1;dy<=1;dy++)for(var dx=-1;dx<=1;dx++){if(!dx&&!dy)continue;var a=x+dx,b=y+dy;if(a>=0&&b>=0&&a<N&&b<N)r.push(b*N+a);}return r;}
  function reset(msg){mines=null;open=[];flag=[];first=true;over=false;rev=0;for(var k=0;k<N*N;k++){open[k]=false;flag[k]=false;}st.textContent=msg||'הקישו על פתיל כלשהו. הראשון תמיד בטוח.';paint();}
  function seed(safe){mines=[];var ban=nb(safe).concat([safe]);while(mines.filter(function(v){return v;}).length<M){var q=Math.floor(Math.random()*N*N);if(ban.indexOf(q)<0)mines[q]=true;}}
  function cnt(k){return nb(k).filter(function(q){return mines[q];}).length;}
  function paint(){for(var k=0;k<N*N;k++){var c=cs[k];if(open[k]){c.style.background=mines&&mines[k]?'#8a2020':'#1c2040';var n=mines&&mines[k]?0:cnt(k);c.textContent=mines&&mines[k]?'💨':(n||'');c.style.color=colr[n]||'#fff';c.style.fontWeight='bold';}else{c.style.background='#3a3a6a';c.textContent=flag[k]?'🚩':'🕯️';}}}
  function reveal(k){if(open[k]||flag[k])return;open[k]=true;rev++;if(!mines[k]&&cnt(k)===0)nb(k).forEach(reveal);}
  function tap(k){if(g.won||over)return;
    if(flagMode&&!first){if(!open[k]){flag[k]=!flag[k];C.sfx('pick');paint();}return;}
    if(flag[k]||open[k])return;
    if(first){first=false;seed(k);}
    if(mines[k]){over=true;for(var q=0;q<N*N;q++)if(mines[q])open[q]=true;paint();C.sfx('bad');st.textContent='משב רוח כיבה את הפתיל. מתחילים מחדש.';var x=setTimeout(function(){if(!g.won)reset();},1400);g.tm.push(x);return;}
    reveal(k);C.sfx('pick');paint();
    if(rev>=N*N-M){g.win('כל הפתילים הבטוחים נדלקו, והרוחות נשארו בחוץ.');return;}
    st.textContent='נחשפו '+rev+' מתוך '+(N*N-M);}
  g.solve=function(){g.win('כל הפתילים נדלקו.');};
  reset();
});

/* משחק 2. המחסן: "שחור-לבן" - מהפכה (ריברסי) 6x6 מול עכבר שבוחר מהלך אקראי; מנצח מי שיש לו יותר אבנים */
game('attic_store','game_flip-stones',function(box,g){
  var N=6,b,turn,over,cs=[],i,D=[[-1,-1],[0,-1],[1,-1],[-1,0],[1,0],[-1,1],[0,1],[1,1]];
  head(box,'⚫ אבני המחסן','אתם האבנים הכהות. הניחו אבן במשבצת שתופסת אבנים בהירות בין שתי אבנים כהות, והן מתהפכות. העכבר משחק בהירות. בסוף מנצח מי שיש לו יותר אבנים.');
  var sc=el('div','text-align:center;font-size:16px;color:#ffe9b0;direction:rtl;margin:4px 0',null,box);
  var st=el('div','text-align:center;font-size:15px;min-height:22px;direction:rtl',null,box);
  var gr=el('div','display:grid;grid-template-columns:repeat(6,46px);gap:3px;justify-content:center;direction:ltr;margin:8px 0',null,box);
  for(i=0;i<N*N;i++)(function(k){var c=el('button',BT+'width:46px;height:46px;font-size:26px;background:#2e5a3a',null,gr);c.onclick=function(){play(k);};cs.push(c);})(i);
  function at(x,y){return x>=0&&y>=0&&x<N&&y<N?b[y*N+x]:9;}
  function flips(k,p){var x=k%N,y=(k-x)/N,r=[];if(b[k])return r;D.forEach(function(d){var t=[],a=x+d[0],c=y+d[1];while(at(a,c)===-p){t.push(c*N+a);a+=d[0];c+=d[1];}if(t.length&&at(a,c)===p)r=r.concat(t);});return r;}
  function moves(p){var m=[];for(var k=0;k<N*N;k++)if(flips(k,p).length)m.push(k);return m;}
  function count(p){return b.filter(function(v){return v===p;}).length;}
  function reset(){b=[];for(var k=0;k<N*N;k++)b[k]=0;b[14]=-1;b[15]=1;b[20]=1;b[21]=-1;turn=1;over=false;st.textContent='תורכם. הנקודות הירוקות הן מהלכים אפשריים.';paint();}
  function paint(){var ms=turn===1&&!over?moves(1):[];for(var k=0;k<N*N;k++){var c=cs[k];c.textContent=b[k]===1?'⚫':b[k]===-1?'⚪':(ms.indexOf(k)>=0?'•':'');c.style.color='#9fffb0';c.style.fontSize=b[k]?'26px':'34px';}sc.textContent='אתם ⚫ '+count(1)+' | העכבר ⚪ '+count(-1);}
  function put(k,p){flips(k,p).forEach(function(q){b[q]=p;});b[k]=p;}
  function next(){var mm=moves(1),ma=moves(-1);if(!mm.length&&!ma.length)return fin();
    if(turn===1&&!mm.length){st.textContent='אין לכם מהלך. העכבר ממשיך.';turn=-1;paint();return mouse();}
    if(turn===-1&&!ma.length){st.textContent='לעכבר אין מהלך. תורכם.';turn=1;paint();return;}
    paint();if(turn===-1)mouse();}
  function mouse(){var x=setTimeout(function(){if(g.dead)return;var m=moves(-1);if(!m.length){turn=1;next();return;}
    var cr=m.filter(function(k){return k===0||k===5||k===30||k===35;});var pick=cr.length?cr[0]:m[Math.floor(Math.random()*m.length)];put(pick,-1);turn=1;st.textContent='העכבר הניח אבן. תורכם.';next();},650);g.tm.push(x);}
  function fin(){over=true;paint();var a=count(1),c=count(-1);
    if(a>c){g.win('האבנים הכהות כבשו את הלוח, '+a+' מול '+c+'. ניצחתם את העכבר.');return;}
    st.textContent='העכבר ניצח '+c+' מול '+a+'. מתחילים מחדש.';C.sfx('bad');var x=setTimeout(function(){if(!g.won)reset();},1800);g.tm.push(x);}
  function play(k){if(g.won||over||turn!==1)return;var f=flips(k,1);if(!f.length){C.sfx('bad');return;}put(k,1);C.sfx('pick');turn=-1;st.textContent='העכבר חושב...';next();}
  g.solve=function(){g.win('האבנים הכהות ניצחו.');};
  reset();
});

/* 1. אולם החנוכה: פעמון נחושת תלוי בחבל מהקורה; לחיצה מנדנדת אותו ומצלצלת */
(function(){
  var g=grp(0,0,-44.15,0);
  var br=M(0xb08a3a,.35,.7);
  mesh(g,new T.CylinderGeometry(.006,.006,.7,4),M(0x8a7a5a,.9),0,2.5,0);
  var sw=new T.Group();sw.position.set(0,2.85,0);g.add(sw);
  mesh(sw,new T.CylinderGeometry(.006,.006,.55,4),M(0x8a7a5a,.9),0,-.27,0);
  var bl=new T.Mesh(new T.SphereGeometry(.13,12,8,0,PI*2,0,PI*.62),new T.MeshStandardMaterial({color:0xb08a3a,roughness:.35,metalness:.7,side:T.DoubleSide}));bl.position.set(0,-.7,0);sw.add(bl);
  mesh(sw,new T.TorusGeometry(.13,.012,5,14),br,0,-.73,0).rotation.x=PI/2;
  mesh(sw,new T.SphereGeometry(.03,6,5),M(0x2a2a2a,.6),0,-.82,0);
  var k0=0;
  C.items.a74_hangbell=function(){k0=now()+3000;C.sfx('chat');C.toast('🔔 פעמון נחושת תלוי בחבל. הוא מצלצל פעמיים וממשיך להתנדנד בכבוד עצמי. חרוט על השפה: "מצלצלים רק בשביל חדשות טובות".');tone(660,.9,'sine',.05);tone(1320,.5,'sine',.02);tone(660,.9,'sine',.045,.9);};
  hit('a74_hangbell',0,2.0,-44.15,.5);
  ANI.push(function(t){var q=k0>now(),e=q?(k0-now())/3000:0;
    sw.rotation.z=q?Math.sin(t*7)*.35*e:Math.sin(t*.5)*.015;});
  feat('hangbell','attic_main');
})();

/* 2. הלול: נדנדת מוט תלויה מהתקרה ועליה עורב; לחיצה גורמת לו להטות ראש, לקרקר ולבדוק מטבע נוצץ */
(function(){
  var g=grp(-1.2,0,-47.1,PI/2);
  var bl=M(0x15151c,.6,.1),wd=M(0x6a4a2a,.9),rp=M(0x8a7a5a,.9);
  mesh(g,new T.CylinderGeometry(.005,.005,.7,4),rp,0,2.3,.17);mesh(g,new T.CylinderGeometry(.005,.005,.7,4),rp,0,2.3,-.17);
  mesh(g,new T.BoxGeometry(.04,.03,.42),wd,0,1.95,0);
  var bd=new T.Group();bd.position.set(0,1.96,0);g.add(bd);
  var body=mesh(bd,new T.SphereGeometry(.09,10,8),bl,0,.1,0);body.scale.set(.8,.8,1.4);
  mesh(bd,new T.ConeGeometry(.04,.14,6),bl,0,.07,-.17).rotation.x=-PI/2.4;
  var hd=new T.Group();hd.position.set(0,.18,.1);bd.add(hd);
  mesh(hd,new T.SphereGeometry(.05,8,6),bl,0,0,0);
  var bk=mesh(hd,new T.ConeGeometry(.018,.07,5),M(0x2a2a2a,.5),0,-.005,.07);bk.rotation.x=PI/2;
  mesh(hd,new T.SphereGeometry(.01,5,4),B(0xffd75a),.03,.015,.04);mesh(hd,new T.SphereGeometry(.01,5,4),B(0xffd75a),-.03,.015,.04);
  var cn=mesh(g,new T.CylinderGeometry(.03,.03,.008,8),B(0xffd75a),0,1.99,.27);cn.rotation.x=PI/2;
  var k0=0;
  C.items.a74_raven=function(){k0=now()+2800;C.sfx('chat');C.toast('🐦‍⬛ העורב מטה את הראש, קורא קרא-קרא ובוחן את המטבע. הוא מציע החלפה: מטבע תמורת סוד. הסוד שלו: "הכול נמצא איפה שהשארתם אותו".');tone(280,.15,'sawtooth',.03);tone(250,.15,'sawtooth',.03,.3);tone(300,.2,'sawtooth',.03,.7);};
  hit('a74_raven',-1.2,2.1,-47.1,.45);
  ANI.push(function(t){var q=k0>now(),e=q?1-(k0-now())/2800:0;
    g.rotation.x=Math.sin(t*(q?3:.6))*(q?.1:.02);
    hd.rotation.z=q?Math.sin(e*PI*3)*.6:Math.sin(t*.7)*.08;hd.rotation.x=q&&e>.5?.5:0;
    cn.visible=!(q&&e>.8);bk.scale.y=q&&Math.sin(t*30)>0?1.5:1;});
  feat('raven','attic_loft');
})();

/* 3. הגניזה: עציץ שרך שעליו נפרשים בלחיצה */
(function(){
  var g=grp(10.7,0,-36.9,-PI/2);
  mesh(g,new T.CylinderGeometry(.16,.11,.26,10),M(0xb0623a,.9),0,.13,0);
  mesh(g,new T.CylinderGeometry(.15,.15,.02,10),M(0x3a2a1a,.95),0,.26,0);
  var lm=M(0x3f9a4a,.8),lg=new T.BoxGeometry(.04,.34,.012),fr=[],i;
  var tp=new T.Group();tp.position.set(0,.27,0);g.add(tp);
  for(i=0;i<8;i++){var a=i/8*PI*2,p=new T.Group();p.rotation.y=a;tp.add(p);var l=mesh(p,lg,i%2?lm:M(0x2f7a3a,.8),0,.15,.04);l.rotation.x=.9;l.userData.b=.9+(i%3)*.1;fr.push(l);}
  var k0=0;
  C.items.a74_fern=function(){k0=now()+2600;C.sfx('chat');C.toast('🌿 השרך מזדקף ופורש עלים לכל הכיוונים, כאילו ידע שמסתכלים עליו. מישהו תקע בעציץ שלט קטן: "מושקה פעם בחנוכה. לפעמים".');tone(500,.15,'sine',.025);tone(650,.15,'sine',.025,.2);tone(800,.2,'sine',.025,.4);};
  hit('a74_fern',10.7,.6,-36.9,.45);
  ANI.push(function(t){var q=k0>now(),e=q?1-(k0-now())/2600:0,s=q?Math.sin(e*PI):0;
    for(var j=0;j<fr.length;j++){var l=fr[j];l.rotation.x=l.userData.b-s*.7+Math.sin(t*.9+j)*.03;}});
  feat('fern','attic_genizah');
})();

/* 4. המחבוא: חלון קטן עם גשם שזולג על הזכוכית; לחיצה מאירה ברק קצר ורעם */
(function(){
  var g=grp(-11.55,1.7,-49.7,PI/2);
  var fm=M(0x4a3220,.9);
  mesh(g,new T.BoxGeometry(.7,.06,.06),fm,0,.4,0);mesh(g,new T.BoxGeometry(.7,.06,.06),fm,0,-.4,0);mesh(g,new T.BoxGeometry(.06,.86,.06),fm,-.32,0,0);mesh(g,new T.BoxGeometry(.06,.86,.06),fm,.32,0,0);
  mesh(g,new T.BoxGeometry(.04,.8,.04),fm,0,0,0);mesh(g,new T.BoxGeometry(.6,.04,.04),fm,0,0,0);
  var sk=new T.MeshBasicMaterial({color:0x2a3a5a});
  mesh(g,new T.PlaneGeometry(.6,.8),sk,0,0,-.01);
  var dm=new T.MeshBasicMaterial({color:0xbfe0ff,transparent:true,opacity:.8}),dg=new T.PlaneGeometry(.02,.06),dr=[];
  for(var i=0;i<8;i++)dr.push(mesh(g,dg,dm,-.25+i*.07,0,.0));
  var k0=0;
  C.items.a74_rainwin=function(){k0=now()+2200;C.sfx('chat');C.toast('🌧️ בחוץ יורד גשם בכיוון הלא נכון, ובכל זאת הכול רטוב. אחרי הברק מגיע רעם, וכולם מתחבאים מתחת לפיסת בד.');tone(80,.8,'sawtooth',.04,.7);tone(60,.9,'sawtooth',.03,.9);};
  hit('a74_rainwin',-11.3,1.7,-49.7,.45);
  ANI.push(function(t){var q=k0>now(),e=q?1-(k0-now())/2200:0;
    sk.color.setHex(q&&e<.18?0xeaf4ff:0x2a3a5a);
    for(var j=0;j<8;j++){var f=(t*(.35+(j%3)*.1)+j*.37)%1;dr[j].position.y=.36-f*.72;dr[j].position.x=-.25+j*.07;}});
  feat('rainwin','attic_secret');
})();
}catch(e){console.warn('r74_attic',e);}
});
