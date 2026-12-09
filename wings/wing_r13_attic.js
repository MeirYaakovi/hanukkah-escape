/* wing_r13_attic: ריצה 13 - עליית הגג. 2 משחקי חדר (אולם החנוכה, המצפה) + 4 עצמים. */
addWing('r13_attic', function(C){
try{
var T=C.THREE,FY=7.2;
C.feat=C.feat||[];
function reg(k,room){C.feat['attic_r13_'+k]=room;}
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
    if(old&&!C.r13force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  f.roomId=id;f.isR13=true;f.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=f;C.feats=C.feats||[];C.feats.push('r13:attic:'+key);reg(key,id);
}

/* 1. אולם החנוכה הישן: "מגדל הנרות" - מגדלי האנוי עם ארבעה נרות בגדלים שונים. מעבירים את כולם לעמוד השמאלי, נר קטן תמיד מעל גדול */
game('attic_main','main-hanoi',function(box,g){
  head(box,'🕯️ מגדל הנרות','ארבעה נרות בגדלים שונים עומדים על העמוד הראשון. העבירו את כולם לעמוד האחרון. מעבירים נר אחד בכל פעם, ואסור להניח נר גדול על קטן ממנו. לחצו עמוד כדי לבחור ועמוד נוסף כדי להניח.');
  var P,sel=null,mv=0,cols=[],stat=el('div','text-align:center;font-size:14px;color:#bfe3ff;min-height:20px',null,box);
  var wrap=el('div','display:flex;gap:8px;justify-content:center;direction:ltr;margin:6px auto;max-width:340px',null,box);
  function reset(){P=[[4,3,2,1],[],[]];sel=null;mv=0;}
  reset();
  for(var k=0;k<3;k++)cols.push(el('button',BT+'flex:1;height:190px;background:#241a12;display:flex;flex-direction:column-reverse;align-items:center;justify-content:flex-start;gap:3px;padding:6px 2px',null,wrap));
  function paint(){cols.forEach(function(c,k){c.textContent='';c.style.borderColor=sel===k?'#ffd24a':'rgba(255,255,255,.25)';
    P[k].forEach(function(d){var e=el('div','height:30px;border-radius:7px;background:'+['','#e8c050','#e0883a','#c8505a','#8a60c8'][d]+';width:'+(d*20+16)+'%;font-size:18px;line-height:30px',d<2?'🕯️':'',c);});});
    stat.textContent='מהלכים: '+mv;}
  function press(k){if(g.won)return;
    if(sel===null){if(P[k].length){sel=k;C.sfx('pick');}}
    else if(sel===k){sel=null;}
    else{var d=P[sel][P[sel].length-1],t=P[k][P[k].length-1];
      if(t&&t<d){C.sfx('bad');sel=null;}
      else{P[sel].pop();P[k].push(d);sel=null;mv++;C.sfx('pick');}}
    paint();
    if(P[2].length===4)g.tm.push(setTimeout(function(){g.win('כל ארבעת הנרות עומדים בסדר על העמוד האחרון, וקרני אור זהובות ממלאות את האולם.');},300));}
  cols.forEach(function(c,k){c.onclick=function(){press(k);};});
  paint();
  g.solve=function(){reset();paint();var seq=[];function h(n,a,b,c){if(!n)return;h(n-1,a,c,b);seq.push([a,b]);h(n-1,c,b,a);}h(4,0,2,1);seq.forEach(function(s){press(s[0]);press(s[1]);});};
});

/* 2. המצפה: "לוח הכוכבים" - פאזל הזזה 3x3 עם אותיות, מעורבב ממצב פתור ולכן תמיד פתיר */
game('attic_obs','obs-slide',function(box,g){
  head(box,'🌠 לוח הכוכבים','תשעה לוחות כוכבים אבדו את מקומם. הזיזו לוח סמוך לחלל הריק עד שהאותיות מסודרות לפי הסדר, א עד ח, והחלל בפינה השמאלית התחתונה.');
  var L=['א','ב','ג','ד','ה','ו','ז','ח'],T9,hist=[],i;
  function solved(){for(var j=0;j<8;j++)if(T9[j]!==j+1)return false;return T9[8]===0;}
  function adj(a,b){var ra=Math.floor(a/3),ca=a%3,rb=Math.floor(b/3),cb=b%3;return Math.abs(ra-rb)+Math.abs(ca-cb)===1;}
  function doMove(p,rec){var b=T9.indexOf(0);if(!adj(p,b))return false;if(rec)hist.push(b);T9[b]=T9[p];T9[p]=0;return true;}
  do{T9=[1,2,3,4,5,6,7,8,0];hist=[];var prev=-1;for(i=0;i<46;i++){var b=T9.indexOf(0),opts=[];for(var q=0;q<9;q++)if(adj(q,b)&&q!==prev)opts.push(q);var p=opts[Math.floor(Math.random()*opts.length)];prev=b;doMove(p,true);}}while(solved());
  var stat=el('div','text-align:center;font-size:14px;color:#bfe3ff;min-height:20px',null,box),mv=0;
  var wrap=el('div','display:grid;grid-template-columns:repeat(3,1fr);gap:6px;direction:ltr;background:#10142a;padding:10px;border-radius:14px;max-width:270px;margin:6px auto',null,box),cells=[];
  for(i=0;i<9;i++)(function(k){var c=el('button',BT+'height:74px;font-size:32px;font-weight:bold',null,wrap);cells.push(c);c.onclick=function(){if(g.won)return;if(doMove(k,true)){mv++;C.sfx('pick');}else C.sfx('bad');paint();if(solved())g.tm.push(setTimeout(function(){g.win('הכוכבים חזרו למקומם בשורות ישרות, והמצפה כולו נוצץ.');},300));};})(i);
  function paint(){for(var k=0;k<9;k++){var v=T9[k];cells[k].textContent=v?L[v-1]:'';cells[k].style.background=v?'#2c3a78':'transparent';cells[k].style.borderColor=v?'rgba(255,255,255,.3)':'transparent';}stat.textContent='מהלכים: '+mv;}
  paint();
  g.solve=function(){while(hist.length){var p=hist.pop();doMove(p,false);}paint();if(solved())g.tm.push(setTimeout(function(){g.win('הכוכבים חזרו למקומם בשורות ישרות, והמצפה כולו נוצץ.');},50));};
});

/* 3. אולם הכניסה: עטלף ישן תלוי הפוך מהקורה; לחיצה מעירה אותו והוא מקיף את האולם ושב לישון */
(function(){
  var g=grp(1.9,3.2,-38.6,0),bm=M(0x2a2228,.9);
  var bat=new T.Group();g.add(bat);
  mesh(g,new T.CylinderGeometry(.01,.01,.3,4),M(0x5a4030),0,-.05,0);
  var bd=new T.Group();bd.position.y=-.34;bat.add(bd);
  mesh(bd,new T.SphereGeometry(.07,8,6),bm,0,0,0).scale.y=1.5;
  mesh(bd,new T.SphereGeometry(.045,7,5),bm,0,-.12,.01);
  [-.03,.03].forEach(function(x){mesh(bd,new T.ConeGeometry(.015,.05,4),bm,x,-.17,.01,[Math.PI,0,0]);mesh(bd,new T.SphereGeometry(.008,4,3),B(0xff6040),x*.7,-.12,.05);});
  var wg=new T.PlaneGeometry(.26,.16),wl=mesh(bd,wg,new T.MeshStandardMaterial({color:0x3a2e38,roughness:.9,side:T.DoubleSide}),-.15,0,0),wr=mesh(bd,wg,wl.material,.15,0,0);
  var k0=0;
  C.items.a13_bat=function(){k0=now()+4200;C.sfx('chat');C.toast('🦇 העטלף נבהל מהנגיעה, פורש כנפיים ועושה סיבוב באולם. בסוף הוא חוזר לתלות הפוך ומעמיד פני ישן.');tone(2400,.08,'square',.02);tone(2000,.08,'square',.02,.12);tone(2600,.08,'square',.02,.3);};
  hit('a13_bat',1.9,2.9,-38.6,.55);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/4200),f=q>0?Math.sin((1-q)*Math.PI):0;
    var a=(1-q)*Math.PI*2;bat.position.set(q>0?Math.sin(a)*f*1.2:0,-f*.5,q>0?(Math.cos(a)-1)*f*.6:0);bat.rotation.y=q>0?-a:0;
    bd.rotation.x=q>0?-Math.PI/2*f:0;
    var fl=q>0?Math.sin(t*28)*.7:.9;wl.rotation.z=fl*.5-.9*(q>0?0:1)*.0;wr.rotation.z=-fl*.5;
    if(q<=0){wl.rotation.z=-1.2+Math.sin(t*1.3)*.03;wr.rotation.z=1.2-Math.sin(t*1.3)*.03;wl.position.x=-.05;wr.position.x=.05;}else{wl.position.x=-.15;wr.position.x=.15;}
  });
  reg('bat','attic_hall');
})();

/* 4. הגניזה: חלון ויטראז' צבעוני עם שיבוצי זכוכית שמהבהבים; לחיצה מעבירה גל צבע וצלילי פעמון */
(function(){
  var g=grp(7.7,1.9,-41.58,0),fr=M(0x4a2c14,.8);
  mesh(g,new T.BoxGeometry(1.1,1.5,.05),fr,0,0,-.02);
  var cs=[0xe04a4a,0xf0b030,0x3a8ae0,0x40b070,0x9a5ad0,0xf07a30],P=[],pg=new T.PlaneGeometry(.3,.3);
  for(var r=0;r<4;r++)for(var c=0;c<3;c++){var col=cs[(r*3+c*2+r)%6],m=new T.MeshBasicMaterial({color:col});var p=mesh(g,pg,m,(c-1)*.33,(1.5-r)*.33-.0,.012);P.push({m:m,base:new T.Color(col),i:r*3+c});}
  mesh(g,new T.BoxGeometry(1.2,.07,.08),fr,0,-.78,.01);
  var k0=0,clr=new T.Color();
  C.items.a13_vitrage=function(){k0=now()+2800;C.sfx('chat');C.toast('🪟 חלון הוויטראז׳ נדלק בגל של צבעים, אדום, זהב וכחול, ומטיל כתמי אור על ערימת הדפים.');[880,1109,1319,1760].forEach(function(f,i){tone(f,.5,'sine',.035,i*.12);});};
  hit("a13_vitrage",7.7,1.9,-41.4,.7);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/2800);for(var i=0;i<P.length;i++){var o=P[i],w=q>0?Math.max(0,Math.sin((1-q)*9-o.i*.7)):0;clr.copy(o.base).multiplyScalar(.42+.08*Math.sin(t*1.2+o.i)+w*.5);o.m.color.copy(clr);}});
  reg('vitrage','attic_genizah');
})();

/* 5. המחסן: גרמופון עם תקליט מסתובב; לחיצה מנגנת מנגינת חנוכה קצרה ופתקי תווים עולים */
(function(){
  var g=grp(-4.4,0,-43.9,Math.PI*.9),dk=M(0x4a2c14,.8),br=M(0xb8903a,.35);
  mesh(g,new T.BoxGeometry(.7,.06,.5),dk,0,.72,0);[[-.3,-.2],[.3,-.2],[-.3,.2],[.3,.2]].forEach(function(p){mesh(g,new T.BoxGeometry(.05,.7,.05),dk,p[0],.35,p[1]);});
  mesh(g,new T.BoxGeometry(.4,.14,.36),M(0x6a3a1c,.7),0,.82,0);
  var rec=mesh(g,new T.CylinderGeometry(.16,.16,.012,16),M(0x151515,.4),0,.9,0);mesh(rec,new T.CylinderGeometry(.04,.04,.014,8),M(0xc03030),0,0,0);
  var horn=mesh(g,new T.CylinderGeometry(.26,.04,.4,12,1,true),new T.MeshStandardMaterial({color:0xc8a040,roughness:.3,metalness:.5,side:T.DoubleSide}),.0,1.15,-.1,[-.5,0,0]);
  mesh(g,new T.CylinderGeometry(.02,.02,.25,5),br,0,.98,-.04);
  var arm=mesh(g,new T.BoxGeometry(.2,.012,.012),br,.1,.92,.06);arm.rotation.y=.4;
  var nm=[],ng=new T.SphereGeometry(.03,5,4);for(var i=0;i<3;i++)nm.push(mesh(g,ng,new T.MeshBasicMaterial({color:0xffe27a}),0,-5,0));
  var k0=0,sp=0;
  var MEL=[[392,.25],[523,.25],[523,.25],[587,.25],[659,.5],[587,.25],[523,.25],[587,.5],[523,.5]];
  C.items.a13_gramophone=function(){k0=now()+3600;C.sfx('chat');C.toast('📻 הגרמופון מקרקש ומתחיל לנגן שיר חנוכה ישן, מעט צרוד ומעט עקום, ועדיין מרגש.');var d=0;MEL.forEach(function(n){tone(n[0],n[1]*.9,'triangle',.05,d);d+=n[1]*.8;});};
  hit('a13_gramophone',-4.4,1.0,-43.9,.65);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/3600);sp+=q>0?.2:.01;rec.rotation.y=sp;
    for(var i=0;i<3;i++){var m=nm[i];if(q>0){var u=((t*.6+i/3)%1);m.position.set(Math.sin(u*6+i)*.12,1.2+u*.8,-.1);m.visible=true;m.material.opacity=1;}else{m.position.y=-5;}}});
  reg('gramophone','attic_store');
})();

/* 6. המחבוא הסודי: נחיל גחליליות זוהרות; לחיצה אוספת אותן לנקודה אחת ומפזרת שוב */
(function(){
  var g=grp(-7.5,1.3,-49.0,0),N=8,F=[],fg=new T.SphereGeometry(.03,6,5),hl=new T.SphereGeometry(.07,6,5);
  var hm=new T.MeshBasicMaterial({color:0xfff2a0,transparent:true,opacity:.2,depthWrite:false});
  for(var i=0;i<N;i++){var m=new T.Group();g.add(m);mesh(m,fg,B(0xfff7b0),0,0,0);mesh(m,hl,hm,0,0,0);F.push({o:m,a:i*.8,r:.4+(i%4)*.18,h:(i%3)*.25,s:.5+(i%5)*.12});}
  var k0=0;
  C.items.a13_fireflies=function(){k0=now()+3000;C.sfx('chat');C.toast('✨ הגחליליות מתקבצות ללהקה קטנה ומרצדת מול העיניים, ואז מתפזרות שוב בחושך כאילו כלום.');tone(1568,.2,'sine',.03);tone(1976,.3,'sine',.03,.15);tone(2349,.4,'sine',.025,.3);};
  hit('a13_fireflies',-7.5,1.3,-49.0,1.0);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/3000),c=q>0?Math.sin((1-q)*Math.PI):0;
    for(var i=0;i<N;i++){var f=F[i],a=f.a+t*f.s;f.o.position.set(Math.cos(a)*f.r*(1-c*.9),f.h+Math.sin(t*1.3+i)*.12,Math.sin(a*1.3)*f.r*(1-c*.9));var s=.7+.5*Math.sin(t*3+i*2);f.o.scale.setScalar(s+c*.6);}});
  reg('fireflies','attic_secret');
})();
}catch(e){console.warn('r13_attic',e);}
});
