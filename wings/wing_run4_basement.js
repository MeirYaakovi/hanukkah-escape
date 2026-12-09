/* wing_run4_basement: ריצה 4 - תוספות למרתף. שני משחקי חדר (b_secret, basement_hall) + 6 אביזרים. */
addWing('run4_basement',function(C){
var T=C.THREE,FY=-3.6,scene=C.scene,PI=Math.PI;
function F(k,room){C.feat=C.feat||{};C.feat['basement_'+k]=room;(C.feats=C.feats||[]).push('run4:basement-'+k);}
var SM={};function sm(hex,r,m){var k=hex+'_'+(r==null?.8:r)+'_'+(m||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:hex,roughness:r==null?.8:r,metalness:m||0}));}
var gBox=new T.BoxGeometry(1,1,1),gCyl=new T.CylinderGeometry(1,1,1,10),gSph=new T.SphereGeometry(1,8,6);
function mesh(g,m,par,x,y,z){var o=new T.Mesh(g,m);o.position.set(x||0,y||0,z||0);par.add(o);return o;}
function bx(par,m,w,h,d,x,y,z){var o=mesh(gBox,m,par,x,y,z);o.scale.set(w,h,d);return o;}
function cy(par,m,r,h,x,y,z){var o=mesh(gCyl,m,par,x,y,z);o.scale.set(r,h,r);return o;}
function sp(par,m,rx,ry,rz,x,y,z){var o=mesh(gSph,m,par,x,y,z);o.scale.set(rx,ry,rz);return o;}
function grp(x,y,z,ry){var g=new T.Group();g.position.set(x,FY+y,z);g.rotation.y=ry||0;scene.add(g);return g;}
function ihit(item,x,y,z,r){var h;C.atY(FY,function(){h=C.mkHit(item,x,y,z,r);});h.material.visible=false;return h;}
var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
function sfx(k){try{C.sfx&&C.sfx(k);}catch(e){}}
var wood=sm(0x6b4528,.85),dwood=sm(0x4a3018,.9),iron=sm(0x2e2e32,.5,.6),brass=sm(0xc79a3b,.35,.7),goldM=sm(0xe0b030,.3,.8);
/* אנימציות זולות: רצות פעם בשני פריימים */
var anims=[],fr=0;
C.winAnim.push(function(t){fr++;if(fr&1)return;for(var i=0;i<anims.length;i++)anims[i](t);});
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
var BTN='min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.3);background:rgba(255,255,255,.12);color:#fff;font-size:22px;cursor:pointer;touch-action:manipulation;padding:0;';
var last={};
function def(id,fn){
  var f=function(box,done){var g={dead:false,won:false};if(last[id])last[id].dead=true;last[id]=g;
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
    box.textContent='';box.style.direction='rtl';fn(box,g);};
  f.roomId=id;f.solveForTest=function(box){var g=last[id];if(g&&g.solve)g.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=f;
}
function head(box,title,ins){el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}

/* ===== 1. b_secret: מבוך הלפיד (משחק חדר) ===== */
def('b_secret',function(box,g){
  head(box,'🔦 מבוך הלפיד','הובילו את הלפיד דרך מבוך המערה אל הפתח שבפינה. קירות חוסמים, לכו בזהירות.');
  var N=5,W=[],i,j;/* W[k]={n,s,e,w} true=קיר */
  for(i=0;i<N*N;i++)W.push({n:1,s:1,e:1,w:1});
  var seen={0:1},st=[0],D=[[0,-1,'n','s'],[0,1,'s','n'],[1,0,'e','w'],[-1,0,'w','e']];
  while(st.length){var c=st[st.length-1],cx=c%N,cy=Math.floor(c/N),opts=[];
    D.forEach(function(d){var nx=cx+d[0],ny=cy+d[1];if(nx>=0&&nx<N&&ny>=0&&ny<N&&!seen[ny*N+nx])opts.push([nx,ny,d]);});
    if(!opts.length){st.pop();continue;}
    var o=opts[Math.floor(Math.random()*opts.length)],k=o[1]*N+o[0];W[c][o[2][2]]=0;W[k][o[2][3]]=0;seen[k]=1;st.push(k);}
  var pos=0,goal=N*N-1,steps=0;
  var grid=el('div','display:grid;grid-template-columns:repeat(5,44px);grid-auto-rows:44px;gap:0;margin:0 auto;width:220px;background:#1a1208;direction:ltr;border:3px solid #b8863a',null,box),cells=[];
  for(i=0;i<N*N;i++){var cl=el('div','box-sizing:border-box;display:flex;align-items:center;justify-content:center;font-size:24px;border:0 solid #d8b070;',null,grid);
    cl.style.borderTopWidth=W[i].n?'3px':'0';cl.style.borderBottomWidth=W[i].s?'3px':'0';cl.style.borderLeftWidth=W[i].w?'3px':'0';cl.style.borderRightWidth=W[i].e?'3px':'0';cells.push(cl);}
  var msg=el('div','min-height:20px;margin:6px 0;font-size:14px;text-align:center;color:#ffd98a',null,box);
  function draw(){cells.forEach(function(c,k){c.textContent=k===pos?'🔦':(k===goal?'🚪':'');c.style.background=k===pos?'rgba(255,200,80,.25)':'transparent';});}
  function mv(d){if(g.won)return;var o=D[d],c=W[pos];if(c[o[2]]){sfx('bad');msg.textContent='קיר! נסו כיוון אחר.';return;}
    pos=(Math.floor(pos/N)+o[1])*N+(pos%N)+o[0];steps++;sfx('pick');msg.textContent='צעדים: '+steps;draw();
    if(pos===goal)setTimeout(function(){g.win('הלפיד הגיע אל הפתח: המעבר הסודי מואר.');},250);}
  draw();
  var pad=el('div','display:grid;grid-template-columns:repeat(3,56px);gap:6px;justify-content:center;direction:ltr',null,box);
  [['',-1],['⬆',0],['',-1],['⬅',3],['⬇',1],['➡',2]].forEach(function(a){if(a[1]<0){el('div','',null,pad);return;}var b=el('button',BTN,a[0],pad);b.onclick=function(){mv(a[1]);};});
  g.solve=function(){var prev={},q=[0],dd={};prev[0]=-1;
    while(q.length){var c=q.shift();for(var d=0;d<4;d++){if(W[c][D[d][2]])continue;var n=(Math.floor(c/N)+D[d][1])*N+(c%N)+D[d][0];if(prev[n]===undefined){prev[n]=c;dd[n]=d;q.push(n);}}}
    var path=[],x=goal;while(x!==0){path.unshift(dd[x]);x=prev[x];}path.forEach(mv);};
});

/* ===== 2. basement_hall: מגדל הכדים (משחק חדר, האנוי עם 3 כדים) ===== */
def('basement_hall',function(box,g){
  head(box,'🏺 מגדל הכדים','העבירו את שלושת כדי השמן מהעמוד הימני אל השמאלי. מזיזים כד אחד בכל פעם, ואסור להניח כד גדול על קטן.');
  var pegs=[[3,2,1],[],[]],sel=-1,moves=0,btns=[];
  var row=el('div','display:flex;gap:10px;justify-content:center;direction:ltr;margin:6px 0',null,box);
  var colr=['#e8b04a','#c0793a','#8a4a2a'];
  for(var p=0;p<3;p++)(function(p){var b=el('button','width:86px;height:150px;border-radius:12px;border:3px solid rgba(255,255,255,.3);background:linear-gradient(90deg,transparent 46%,#7a5a30 46%,#7a5a30 54%,transparent 54%);display:flex;flex-direction:column-reverse;align-items:center;padding:6px 0;gap:2px;cursor:pointer;touch-action:manipulation',null,row);btns.push(b);b.onclick=function(){tap(p);};})(p);
  var msg=el('div','min-height:20px;margin:4px 0;font-size:14px;text-align:center;color:#ffd98a',null,box);
  function draw(){btns.forEach(function(b,p){b.textContent='';b.style.borderColor=sel===p?'#ffe27a':'rgba(255,255,255,.3)';
    pegs[p].forEach(function(d){el('div','height:26px;width:'+(24+d*17)+'px;border-radius:10px;background:'+colr[d-1]+';border:2px solid #3a2410;font-size:16px;line-height:22px;text-align:center','🏺',b);});});}
  function move(a,b){if(g.won)return false;var A=pegs[a],B=pegs[b];if(!A.length)return false;var d=A[A.length-1];
    if(B.length&&B[B.length-1]<d){sfx('bad');msg.textContent='אסור להניח כד גדול על קטן.';return false;}
    A.pop();B.push(d);moves++;sfx('pick');msg.textContent='מהלכים: '+moves;draw();
    if(pegs[0].length===3)setTimeout(function(){g.win('שלושת הכדים עברו לעמוד: התור נפתח במסדרון.');},250);return true;}
  /* עמוד ימני (אינדקס 0 בתצוגה ltr) הוא המקור; ביעד עושים תצוגה הפוכה: ממפים את 0 ל-ימין */
  function tap(p){if(g.won)return;if(sel<0){if(!pegs[p].length)return;sel=p;draw();return;}if(sel===p){sel=-1;draw();return;}var a=sel;sel=-1;move(a,p);draw();}
  /* המטרה: מהעמוד 2 (ימין) אל העמוד 0 (שמאל): הופכים את ההתחלה */
  pegs=[[],[],[3,2,1]];draw();
  g.solve=function(){function h(n,a,b,c){if(!n)return;h(n-1,a,c,b);move(a,b);h(n-1,c,b,a);}h(3,2,0,1);};
});

/* ===== 3. basement_hall: חתול ישן עם z-ים ===== */
(function(){
  var g=grp(-3.4,0,20.6,.4);
  bx(g,dwood,.7,.35,.5,0,.18,0);bx(g,sm(0x7a2a2a,.9),.6,.07,.42,0,.38,0);
  var cm=sm(0xd8a050,.9);
  sp(g,cm,.2,.11,.13,0,.5,0);sp(g,cm,.08,.08,.08,.19,.52,.02);
  bx(g,cm,.04,.06,.03,.22,.6,-.03);bx(g,cm,.04,.06,.03,.22,.6,.07);
  var tail=bx(g,cm,.2,.04,.04,-.27,.47,.08);
  var zs=[];for(var i=0;i<3;i++){var cv=C.canvasTex(32,32,function(c){c.fillStyle='#fff';c.font='bold 26px Arial';c.textAlign='center';c.fillText('z',16,26);});
    var s=new T.Sprite(new T.SpriteMaterial({map:cv,transparent:true,depthWrite:false,opacity:.8}));s.scale.set(.14,.14,1);g.add(s);zs.push(s);}
  anims.push(function(t){tail.rotation.y=Math.sin(t*1.5)*.35;for(var i=0;i<3;i++){var u=((t*.35+i/3)%1);zs[i].position.set(.25+u*.12,.65+u*.55,0);zs[i].material.opacity=.8*(1-u);}});
  C.items.b4cat=function(){say('cat',['חתול ישן על ארגז 🐱 z z z. מישהו כתב לו על הארגז: "משמרת לילה".','החתול פותח עין אחת, בודק שאין עכברים, וחוזר לישון.','פררר... החתול מתהפך. אפילו הנרות נרגעים.']);};
  ihit('b4cat',-3.4,.5,20.6,.6);F('sleepcat','basement_hall');
})();

/* ===== 4. b_vault: כתר זהב על כן, מנצנץ ===== */
(function(){
  var g=grp(-1.6,0,36.9,PI);
  cy(g,sm(0x5a5a62,.6),.26,.75,0,.38,0);cy(g,sm(0x3a3a42,.5),.31,.05,0,.77,0);
  bx(g,sm(0x7a1020,.9),.34,.03,.34,0,.82,0);
  cy(g,goldM,.15,.1,0,.9,0);
  for(var i=0;i<5;i++){var a=i/5*PI*2;var sp2=sp(g,goldM,.025,.07,.025,Math.cos(a)*.14,1.0,Math.sin(a)*.14);sp(g,sm(0xd02040,.2,.1),.02,.02,.02,Math.cos(a)*.14,1.07,Math.sin(a)*.14);}
  var gl=new T.Sprite(new T.SpriteMaterial({color:0xfff0a0,transparent:true,blending:T.AdditiveBlending,depthWrite:false,opacity:.6,map:C.canvasTex(32,32,function(c,w,h){var r=c.createRadialGradient(16,16,0,16,16,16);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=r;c.fillRect(0,0,w,h);})}));
  gl.scale.set(.5,.5,1);gl.position.set(0,1.05,0);g.add(gl);
  anims.push(function(t){gl.material.opacity=.35+.3*Math.sin(t*3);});
  C.items.b4crown=function(){say('crown',['כתר זהב של מלך כלשהו 👑. על הכן: "אל תנסו אותו, הוא קטן על כולם".','הכתר מנצנץ. בפנים חרוטה כתובת: "הכתר הזה שייך לשוער".','מישהו ניסה לגנוב אותו פעם. הוא חזר עם הכתר, ועם התנצלות.']);};
  ihit('b4crown',-1.6,.9,36.9,.55);F('crown','b_vault');
})();

/* ===== 5. b_boiler: ערימת עצי הסקה ושלט אזהרה ===== */
(function(){
  var g=grp(3.4,0,28.7,PI);
  var lm=sm(0x7a5028,.9),lend=sm(0xc8a070,.9);
  for(var r=0;r<3;r++)for(var i=0;i<4-r;i++){var x=-.45+i*.24+r*.12,o=cy(g,lm,.1,.9,x,.1+r*.19,0);o.rotation.x=PI/2;cy(g,lend,.085,.02,x,.1+r*.19,.46).rotation.x=PI/2;}
  bx(g,dwood,.04,.5,.04,.55,.25,0);
  var sg=bx(g,sm(0xe8c030,.6),.34,.24,.02,.55,.62,.03);sg.rotation.z=.05;
  var tex=C.canvasTex(128,96,function(c,w,h){c.fillStyle='#e8c030';c.fillRect(0,0,w,h);c.fillStyle='#222';c.font='bold 22px Arial';c.textAlign='center';c.direction='rtl';c.fillText('זהירות!',w/2,34);c.font='bold 16px Arial';c.fillText('עצים רטובים',w/2,60);c.fillText('מעשנים',w/2,82);});
  var pl=new T.Mesh(new T.PlaneGeometry(.32,.22),new T.MeshBasicMaterial({map:tex}));pl.position.set(.55,.62,.045);g.add(pl);
  C.items.b4wood=function(){say('wood',['ערימת עצי הסקה 🪵. החתול של המרתף כבר בחר את הגדול ביותר לישון עליו.','"עצים רטובים מעשנים". תודה, שלט, אף אחד לא שם לב עד עכשיו.','שבב עץ נפל. הפחם שמח שהוא כבר לא הכי מלוכלך בחדר.']);};
  ihit('b4wood',3.4,.4,28.7,.7);F('woodpile','b_boiler');
})();

/* ===== 6. b_storage: גרמופון עם תקליט מסתובב ===== */
(function(){
  var g=grp(12.6,0,26.2,-PI/2);
  bx(g,dwood,.5,.5,.45,0,.25,0);bx(g,wood,.55,.04,.5,0,.52,0);
  var disc=cy(g,sm(0x111114,.3),.2,.015,0,.56,0);
  cy(g,sm(0xcc3030,.5),.05,.02,0,.575,0);
  var horn=new T.Mesh(new T.CylinderGeometry(.22,.04,.4,10,1,true),new T.MeshStandardMaterial({color:0xc79a3b,roughness:.35,metalness:.7,side:T.DoubleSide}));
  horn.position.set(0,.8,-.1);horn.rotation.x=-.9;g.add(horn);
  bx(g,iron,.015,.015,.2,.12,.6,.1);
  var on=false,notes=[];
  for(var i=0;i<2;i++){var cv=C.canvasTex(32,32,function(c){c.fillStyle='#ffe9b0';c.font='bold 26px Arial';c.textAlign='center';c.fillText('♪',16,26);});
    var s=new T.Sprite(new T.SpriteMaterial({map:cv,transparent:true,depthWrite:false,opacity:0}));s.scale.set(.14,.14,1);g.add(s);notes.push(s);}
  anims.push(function(t){if(on){disc.rotation.y+=.35;for(var i=0;i<2;i++){var u=(t*.5+i*.5)%1;notes[i].position.set(.1+Math.sin(u*6)*.1,1+u*.5,-.25);notes[i].material.opacity=.9*(1-u);}}else{notes[0].material.opacity=0;notes[1].material.opacity=0;}});
  C.items.b4phono=function(){on=!on;sfx(on?'chat':'pick');C.toast(on?'הגרמופון מנגן "מעוז צור" בחריקות 🎶 קצת מזייף, אבל מכבד.':'התקליט נעצר. השקט במרתף חוזר.');};
  ihit('b4phono',12.6,.7,26.2,.55);F('gramophone','b_storage');
})();

/* ===== 7. b_laundry: חבל כביסה עם גרביים מתנדנדים ===== */
(function(){
  var g=grp(-11.3,0,34.8,0);g.scale.x=.62;
  bx(g,dwood,.05,2.1,.05,-1.6,1.05,0);bx(g,dwood,.05,2.1,.05,1.6,1.05,0);
  bx(g,sm(0xd8d0b8,.9),3.2,.015,.015,0,2.05,0);
  var cols=[0xd04040,0x4a78e0,0xe8c030,0x40b060,0xe080c0,0xffffff],sw=[];
  for(var i=0;i<6;i++){var h=new T.Group();h.position.set(-1.25+i*.5,2.05,0);g.add(h);
    bx(h,sm(cols[i],.9),.12,.3,.03,0,-.17,0);bx(h,sm(cols[(i+2)%6],.9),.14,.06,.035,0,-.04,0);bx(h,sm(cols[i],.9),.12,.06,.03,.05,-.34,0);
    bx(h,sm(0x9a7a50,.6),.02,.05,.04,0,-.0,0);sw.push(h);}
  anims.push(function(t){for(var i=0;i<6;i++)sw[i].rotation.z=Math.sin(t*1.3+i*1.1)*.1;});
  C.items.b4line=function(){say('line',['חבל כביסה עם גרביים ⚽. אף גרב אינה זהה לשכנתה, כמו בכל בית.','הגרב הכחולה מתנדנדת. הבעיה: איפה השנייה? בדקו במכונה.','על החבל תלוי פתק: "יבש עד החג. כנראה לא".']);};
  ihit('b4line',-11.3,1.7,34.8,.7);F('sockline','b_laundry');
})();

/* ===== 8. b_cellar: חור עכבר עם עכבר מציץ ===== */
(function(){
  var g=grp(-13.65,0,23.9,PI/2);
  var hole=cy(g,sm(0x050403,1),.11,.02,0,.16,0);hole.rotation.x=PI/2;
  bx(g,sm(0x3a2a1a,.9),.34,.03,.06,0,.03,.02);
  var m=new T.Group();m.position.set(0,.14,.03);g.add(m);
  var gr=sm(0x8a8a90,.9);
  sp(m,gr,.07,.06,.09,0,0,.0);sp(m,gr,.025,.025,.04,0,-.01,.1);sp(m,sm(0x20202a,.4),.01,.01,.01,.02,.02,.08);sp(m,sm(0x20202a,.4),.01,.01,.01,-.02,.02,.08);
  sp(m,sm(0xe8a0a0,.9),.03,.03,.01,.05,.06,-.02);sp(m,sm(0xe8a0a0,.9),.03,.03,.01,-.05,.06,-.02);
  var ch=sm(0xf0d040,.7);[[.25,.04],[.3,.07],[.22,.1]].forEach(function(c){bx(g,ch,.04,.03,.04,c[0],.02,c[1]);});
  anims.push(function(t){var u=(t%6)/6,k=u<.35?Math.sin(u/.35*PI):0;m.position.z=-.05+k*.2;});
  C.items.b4mouse=function(){say('mouse',['עכבר מציץ מהחור 🐭 ומחפש פירורי גבינה. מצאתם? גם הוא לא.','"אנחנו לא גונבים, רק משאילים". חתום: העכבר.','עכבר קטן נעלם מהר. הוא שומר על הגבינה בכוח.']);};
  ihit('b4mouse',-13.5,.3,24.1,.5);F('mousehole','b_cellar');
})();
});
