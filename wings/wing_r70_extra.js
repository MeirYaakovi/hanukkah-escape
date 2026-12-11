/* wing_r70_extra: תוספות על פני כל הקומות. 2 משחקי חדר (b_laundry "מנעול הכביסה", f2_music "נרות סיימון"; 50/50 מול הקיים,
   CASTLE.r70force כופה, CASTLE.r70games[id]) + 8 עצמים x70_ (לוח גלטון, זואטרופ, כדור קשור, גיירוסקופ, בורג ארכימדס, מטוטלת חול, דוכן קריאה, מצלול, טחנת רוח צעצוע) + סאונד: צעצוע מתפתל רחוק. בלי אורות חדשים. */
addWing('r70_extra',function(C){
try{
var T=C.THREE,PI=Math.PI,scene=C.scene;
C.feat=C.feat||{};C.feats=C.feats||[];C.roomGames=C.roomGames||{};
function F(k,room){C.feat['extra_r70_'+k]=room;C.feats.push('r70:extra-'+k);}
var MC={};function M(c,r,m,o){var k=c+'_'+r+'_'+(m||0)+'_'+(o||0);return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:c,roughness:r==null?.85:r,metalness:m||0,emissive:o||0}));}
var GB=new T.BoxGeometry(1,1,1),GS=new T.SphereGeometry(1,8,6),GC=new T.CylinderGeometry(1,1,1,10),GCO=new T.CylinderGeometry(1,1,1,12,1,true);
function mesh(p,g,m,x,y,z){var o=new T.Mesh(g,m);o.position.set(x,y,z);p.add(o);return o;}
function Bx(p,w,h,d,m,x,y,z){var o=mesh(p,GB,m,x,y,z);o.scale.set(w,h,d);return o;}
function El(p,a,b,c,m,x,y,z){var o=mesh(p,GS,m,x,y,z);o.scale.set(a,b,c);return o;}
function Cy(p,r,h,m,x,y,z){var o=mesh(p,GC,m,x,y,z);o.scale.set(r,h,r);return o;}
var AREA={};
function area(name,y,test){var g=new T.Group();g.position.y=y;g.visible=false;g.userData.keep=true;g.userData.r70x=1;scene.add(g);AREA[name]={g:g,y:y,test:test,on:false,hits:[],an:[]};return AREA[name];}
var Ab=area('b',-3.6,function(c){return c.position.y<-1&&c.position.z>17&&c.position.z<39;});
var Af=area('f',3.6,function(c){return c.position.y>3&&c.position.y<6.5;});
var Aa=area('a',7.2,function(c){return c.position.y>6.5&&c.position.z<-34.05;});
var Ag=area('g',0,function(c){return c.position.y>=-1&&c.position.y<3&&c.position.x>12.8&&c.position.z>-12&&c.position.z<37;});
var Ar=area('r',0,function(c){return c.position.y>=-1&&c.position.y<3&&c.position.x<=12.8;});
function G(a,x,z,ry){var g=new T.Group();g.position.set(x,0,z);g.rotation.y=ry||0;a.g.add(g);return g;}
function hit(a,name,x,y,z,r){var h;if(a.y)C.atY(a.y,function(){h=C.mkHit(name,x,y,z,r);});else h=C.mkHit(name,x,y,z,r);h.visible=false;a.hits.push(h);return h;}
function anim(a,f){a.an.push(f);}
var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;scene.add(trk);
trk.onBeforeRender=function(rd,sc,cam){for(var k in AREA){var a=AREA[k],on=a.test(cam);if(on!==a.on){a.on=on;a.g.visible=on;a.hits.forEach(function(h){h.visible=on;});}}};
var lastT=0;
C.winAnim.push(function(t){var dt=Math.min(.1,Math.max(0,t-lastT));lastT=t;for(var k in AREA){var a=AREA[k];if(a.on)for(var i=0;i<a.an.length;i++)a.an[i](t,dt);}});
function isMuted(){try{return typeof muted==='function'&&muted();}catch(e){return false;}}
function tn(f,d,ty,v,w){try{if(isMuted())return;if(typeof tone==='function')tone(f,d,ty||'sine',v||.04,w||0);}catch(e){}}
var tc={};function say(k,arr){tc[k]=(tc[k]||0)+1;C.toast(arr[(tc[k]-1)%arr.length]);}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function ri(n){return Math.floor(Math.random()*n);}
var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.28);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';
function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
function variant(id,slug,fn){var old=null,last=null,cur=null;
  var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);});}last=g;
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
    g.later=function(f,ms){var t=setTimeout(function(){if(!g.dead)f();},ms);g.tm.push(t);return t;};
    if(old&&!C.r70force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  C.r70games=C.r70games||{};C.r70games[id]=nf;nf.roomId=id;nf.isR24=true;nf.isR70=true;
  nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  function inst(){var c=C.roomGames[id];if(c!==nf){old=c||old;C.roomGames[id]=nf;}}
  inst();F('game_'+slug,id);
  setTimeout(inst,160);setTimeout(inst,1500);}

/* ===== משחק 2. b_laundry: "מנעול הכביסה" - מנעול של שלוש ספרות שונות, מנחשים לפי רמזים ===== */
variant('b_laundry','lockclues',function(box,g){
  var secret,clues,dial=[0,0,0],over=false;
  function fb(code,gs){var a=0,b=0;for(var i=0;i<3;i++){if(code[i]===gs[i])a++;else if(code.indexOf(gs[i])>=0)b++;}return [a,b];}
  function rnd3(){var d=[0,1,2,3,4,5,6,7,8,9],o=[];for(var i=0;i<3;i++)o.push(d.splice(ri(d.length),1)[0]);return o;}
  var all=[];for(var x=0;x<10;x++)for(var y=0;y<10;y++)for(var z=0;z<10;z++)if(x!==y&&y!==z&&x!==z)all.push([x,y,z]);
  (function gen(){for(var tries=0;tries<400;tries++){secret=rnd3();clues=[];var cand=all.slice();
    while(cand.length>1&&clues.length<6){var gs=rnd3(),f=fb(secret,gs),nc=cand.filter(function(c){var q=fb(c,gs);return q[0]===f[0]&&q[1]===f[1];});
      if(nc.length<cand.length&&(f[0]+f[1]>0||clues.length>1)){clues.push({g:gs,f:f});cand=nc;}}
    if(cand.length===1&&clues.length>=3)return;}})();
  head(box,'🔐 מנעול הכביסה','המנעול של ארון הכביסה הוא בן שלוש ספרות שונות זו מזו. כל רמז מראה ניחוש אחד: כמה ספרות בו נכונות ובמקומן הנכון (🟢) וכמה נכונות אבל במקום אחר (🟡). הסיקו את הקוד וסובבו את הגלגלים.');
  var lst=el('div','margin:6px auto;max-width:300px;direction:rtl',null,box);
  clues.forEach(function(c){var row=el('div','display:flex;justify-content:space-between;align-items:center;font-size:17px;padding:5px 10px;margin:3px 0;border-radius:10px;background:rgba(255,255,255,.08)',null,lst);
    el('div','letter-spacing:6px;font-weight:bold;direction:ltr',c.g.join(' '),row);
    el('div','font-size:15px;direction:rtl',c.f[0]+c.f[1]===0?'⚪ אף ספרה נכונה':(c.f[0]?'🟢 '+c.f[0]+'  ':'')+(c.f[1]?'🟡 '+c.f[1]:''),row);});
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:22px;margin-top:6px;direction:rtl',null,box);
  var dr=el('div','display:flex;justify-content:center;gap:12px;margin:6px 0;direction:ltr',null,box),dn=[];
  for(var i=0;i<3;i++)(function(i){var col=el('div','display:flex;flex-direction:column;align-items:center;gap:4px',null,dr);
    var up=el('button',BTN+'width:56px;height:48px','▲',col);var nb=el('div','width:56px;height:56px;line-height:56px;text-align:center;font-size:30px;font-weight:bold;background:rgba(0,0,0,.35);border:2px solid #c9a24a;border-radius:12px;color:#ffe9b0','0',col);var dw=el('button',BTN+'width:56px;height:48px','▼',col);
    dn.push(nb);up.onclick=function(){if(over)return;dial[i]=(dial[i]+1)%10;C.sfx('pick');draw();};dw.onclick=function(){if(over)return;dial[i]=(dial[i]+9)%10;C.sfx('pick');draw();};})(i);
  var ok=el('button',BTN+'display:block;margin:8px auto;padding:0 22px;height:48px;background:rgba(240,170,60,.35)','🔓 פותחים',box);
  function draw(){for(var i=0;i<3;i++)dn[i].textContent=dial[i];}
  function tryOpen(){if(over||g.dead)return;if(dial[0]===secret[0]&&dial[1]===secret[1]&&dial[2]===secret[2]){over=true;st.textContent='קליק! הארון נפתח.';g.later(function(){g.win('הארון נפתח, ובפנים רק מגבות. אבל מגבות נקיות.');},450);}else{st.textContent='המנעול לא נפתח. בדקו שוב את הרמזים.';C.sfx('wrong');}}
  ok.onclick=tryOpen;draw();
  g.solve=function(){dial=secret.slice();draw();over=true;st.textContent='קליק! הארון נפתח.';g.win('הארון נפתח.');};
});

/* ===== עצם 1. מרתף (b_vault): לוח גלטון על הקיר ===== */
(function(){
  var g=G(Ab,4.6,31.0,-PI/2),wd=M(0x5a3a1e,.85),pm=M(0xc9a24a,.4,.6),bl=[M(0xe05a4a,.5),M(0x4a9ae0,.5),M(0x7ad04a,.5)],k0=0;
  Bx(g,1.3,1.6,.06,wd,0,1.35,0);Bx(g,1.18,1.46,.02,M(0x2a3a4a,.9),0,1.35,.04);
  for(var r=0;r<6;r++)for(var i=0;i<=r;i++)El(g,.014,.014,.014,pm,(i-r/2)*.15,1.9-r*.14,.065);
  for(var k=0;k<8;k++)Bx(g,.012,.3,.03,pm,(k-3.5)*.15,.88,.055);
  var bs=[];for(var i=0;i<3;i++)bs.push(El(g,.036,.036,.036,bl[i],0,3,.07));
  function rd(c,r,i){var s=Math.sin(c*12.9898+r*78.233+i*37.7)*43758.5453;return s-Math.floor(s)>.5?1:-1;}
  anim(Ab,function(t){var sp=k0>t?.9:.4;for(var i=0;i<3;i++){var ph=t*sp+i/3,cy=Math.floor(ph),u=ph-cy;
    if(u>.88){bs[i].position.y=-9;continue;}
    var q=u/.88*6.2,row=Math.min(5,Math.floor(q)),f=Math.min(1,q-row),x0=0;for(var r=0;r<row;r++)x0+=rd(cy,r,i)*.075;
    var dx=q>=6?0:rd(cy,row,i)*.075,x=x0+dx*Math.min(1,f*1.5),y=1.98-q*.14+Math.abs(Math.sin(f*PI))*.025;
    if(q>=6){x=0;for(var r=0;r<6;r++)x+=rd(cy,r,i)*.075;y=1.98-6*.14-(q-6)*.28;}
    bs[i].position.set(x,Math.max(.76,y),.07);}});
  C.items.x70_galton=function(){k0=lastT+3;C.sfx('pick');say('galton',['🔴 הכדורים מקפצצים בין הפינים ונוחתים במגירות. רוב הכדורים בוחרים באמצע, כי גם לכדורים יש חוש עדר.','🔵 עוד סיבוב: אף כדור לא יודע לאן הוא מגיע, ובכל זאת התוצאה תמיד נראית כמו פעמון.']);tn(900,.05,'triangle',.02);tn(760,.05,'triangle',.02,.1);tn(1000,.05,'triangle',.02,.2);};
  hit(Ab,'x70_galton',4.0,1.4,31.0,.85);
  F('galton','b_vault');
})();

/* ===== עצם 3. עליית גג (attic_secret): זואטרופ ===== */
(function(){
  var g=G(Aa,-5.2,-50.4,0),wd=M(0x6a4a2a,.85),k0=0;
  Bx(g,.7,.7,.7,wd,0,.35,0);Cy(g,.1,.22,M(0x4a4a52,.5,.5),0,.8,0);
  var dr=new T.Group();dr.position.y=.95;g.add(dr);
  Cy(dr,.3,.02,M(0x8a2a2a,.7),0,-.08,0);
  for(var i=0;i<12;i++){var a=i/12*PI*2;var s=Bx(dr,.1,.2,.012,M(0x2a2a30,.8),Math.sin(a)*.3,.02,Math.cos(a)*.3);s.rotation.y=a;}
  var fg=[0xf0d040,0x40b0e0,0xe05a4a,0x7ad04a,0xe080c0,0xffffff];
  for(var i=0;i<6;i++){var a=i/6*PI*2;El(dr,.03,.05,.012,M(fg[i],.6,0,fg[i]===0xffffff?0:0x000000),Math.sin(a)*.27,.0,Math.cos(a)*.27).rotation.y=a;}
  Bx(dr,.64,.012,.012,M(0xc9a24a,.4,.6),0,.14,0);
  C.items.x70_zoetrope=function(){k0=lastT+4;C.sfx('pick');say('zoetrope',['🎞️ התוף מסתובב מהר ומבעד לחריצים הדמויות מתחילות לזוז. תמונות שקופצות מהר מספיק נראות כמו סרט. זה בערך כל הקולנוע.','🎞️ עוד סיבוב: הדמות קופצת, מתרוממת ונוחתת. איש לא טרח לשלם לה על זה.']);tn(500,.05,'square',.012);tn(520,.05,'square',.012,.12);tn(540,.05,'square',.012,.24);};
  hit(Aa,'x70_zoetrope',-5.2,1.0,-50.4,.6);
  anim(Aa,function(t,dt){var q=Math.max(0,(k0-t)/4);dr.rotation.y+=dt*(.8+q*6);});
  F('zoetrope','attic_secret');
})();

/* ===== עצם 4. גן (g_court): כדור קשור לעמוד ===== */
(function(){
  var g=G(Ag,19.8,12.4,0),mt=M(0x9a9aa2,.4,.6),k0=-9,ang=0,H=2.3,L=1.35;
  Cy(g,.2,.08,M(0x2a2a30,.9),0,.04,0);Cy(g,.035,H,mt,0,H/2,0);Cy(g,.06,.04,M(0xc23a3a,.7),0,H,0);
  var ball=El(g,.12,.12,.12,M(0xf0e8c8,.7),.5,1,0);El(ball,1.02,.14,1.02,M(0xc23a3a,.7),0,0,0);
  var rope=Cy(g,.006,1,M(0xf4f0dc,.9),0,1,0),up=new T.Vector3(0,1,0),v=new T.Vector3();
  C.items.x70_tether=function(){k0=lastT;C.sfx('pick');say('tether',['🏐 ביבום! הכדור מסתובב סביב העמוד והחבל מתקצר ומתקצר. הוא כבר תכנן לצאת בניצחון ויצא ממנו רק קשר.','🏐 עוד חבטה. גם הפעם החבל גבר, כפי שהחבל תמיד גובר.']);tn(220,.08,'triangle',.05);tn(160,.15,'sine',.04,.06);};
  hit(Ag,'x70_tether',19.8,1.2,12.4,.8);
  anim(Ag,function(t,dt){var s=Math.max(0,Math.min(1,(t-k0)/9)),r=1.08-.85*s,w=(1-s*.55)*5.2*(t-k0<9?1:0)+(t-k0>=9?.6:0);ang+=dt*w;
    if(t-k0>=9)r=.24+Math.sin(t*.7)*.03;
    var y=H-.1-Math.sqrt(Math.max(.01,L*L-r*r));ball.position.set(Math.cos(ang)*r,y,Math.sin(ang)*r);
    v.set(ball.position.x,ball.position.y-(H-.05),ball.position.z);var len=v.length();rope.position.set(ball.position.x/2,(ball.position.y+H-.05)/2,ball.position.z/2);rope.scale.set(.006,len,.006);rope.quaternion.setFromUnitVectors(up,v.normalize());});
  F('tether','g_court');
})();

/* ===== עצם 5. קרקע (studio): גיירוסקופ על מעמד ===== */
(function(){
  var g=G(Ar,2.7,9.8,0),mt=M(0xc9a24a,.35,.7),k0=0;
  Bx(g,.8,.7,.6,M(0x6a4a2a,.85),0,.35,0);Cy(g,.18,.03,M(0x4a4a52,.5,.5),0,.715,0);Cy(g,.015,.28,mt,0,.86,0);
  var pr=new T.Group();
  pr.position.set(0,.98,0);g.add(pr);
  Bx(pr,.5,.015,.015,mt,.12,0,0);
  var wh=new T.Group();wh.position.set(.3,0,0);wh.rotation.z=PI/2;pr.add(wh);
  var rg=Cy(wh,.11,.03,M(0x2a6a9a,.4,.5),0,0,0),sp=new T.Group();wh.add(sp);Cy(sp,.12,.02,mt,0,0,0);
  for(var i=0;i<4;i++){var b=Bx(sp,.2,.032,.012,M(0xe0e0e8,.3,.6),0,0,0);b.rotation.y=i*PI/4;}
  El(g,.02,.02,.02,M(0xe05a4a,.6),-.12,.99,0);Cy(g,.012,.14,mt,-.12,1.07,0);
  C.items.x70_gyro=function(){k0=lastT+4;C.sfx('pick');say('gyro',['🌀 הגיירוסקופ מסתחרר ולא נופל. כל עוד הוא מסתובב מהר, הוא ממש מתנגד לכל דבר, בדיוק כמו בני נוער.','🌀 הציר מתחיל לטייל במעגל איטי. הפיזיקה אומרת שזה הגיוני, והפיזיקאים אומרים שזה מצחיק.']);tn(330,.35,'sine',.025);tn(360,.35,'sine',.02,.2);};
  hit(Ar,'x70_gyro',2.7,1.0,9.8,.7);
  anim(Ar,function(t,dt){var q=Math.max(0,(k0-t)/4);pr.rotation.y+=dt*(.5+q*.8);pr.rotation.z=.12+Math.sin(t*1.7)*.04;sp.rotation.y+=dt*(14+q*10);});
  F('gyro','studio');
})();

/* ===== עצם 6. גן (g_pond): בורג ארכימדס ===== */
(function(){
  var g=G(Ag,17.4,13.5,PI/2),wd=M(0x6a4a2a,.85),k0=0,tb=new T.MeshStandardMaterial({color:0x8ad0ff,roughness:.2,transparent:true,opacity:.28,side:T.DoubleSide,depthWrite:false});
  var ti=new T.Group();ti.position.set(0,.9,0);ti.rotation.z=.75;g.add(ti);
  var tube=mesh(ti,GCO,tb,0,0,0);tube.scale.set(.2,2.2,.2);
  var hx=[],hm=M(0x3a8aca,.4,.2);
  for(var i=0;i<16;i++)hx.push(El(ti,.035,.035,.035,hm,0,0,0));
  var cr=new T.Group();cr.position.set(0,1.1,0);ti.add(cr);Bx(cr,.04,.04,.34,wd,0,.0,0);Cy(cr,.025,.1,M(0xc23a3a,.7),0,0,.17);
  Bx(g,.08,1.0,.08,wd,-.5,.5,.25);Bx(g,.08,1.0,.08,wd,-.5,.5,-.25);Bx(g,.08,.6,.08,wd,.55,.3,.25);Bx(g,.08,.6,.08,wd,.55,.3,-.25);
  Bx(g,.5,.12,.6,wd,1.1,.06,0);Bx(g,.46,.02,.56,M(0x3a8aca,.2),1.1,.12,0);
  C.items.x70_screw=function(){k0=lastT+4;C.sfx('pick');say('screw',['🌀 הבורג מסתובב והמים מטפסים בו למעלה, נגד כל היגיון. ארכימדס צעק "אאורקה", והשכנים ביקשו שיחזור לאמבטיה.','🌀 עוד סיבוב: הבועות עולות במעלה הצינור. למים אין מושג שהם אמורים לרדת.']);tn(280,.15,'sine',.03);tn(320,.15,'sine',.03,.15);tn(360,.15,'sine',.03,.3);};
  hit(Ag,'x70_screw',17.9,1.0,13.0,.9);
  anim(Ag,function(t,dt){var q=Math.max(0,(k0-t)/4),w=2.4+q*5;cr.rotation.y+=dt*w*.5;cr.rotation.x=0;
    for(var i=0;i<16;i++){var y=(i/16-.5)*2.0,a=y*7+t*w*.6;hx[i].position.set(Math.cos(a)*.13,y,Math.sin(a)*.13);}});
  F('screw','g_court');
})();

/* ===== משחק 3 (חדש). f2_music: "נרות סיימון" - זוכרים רצף נרות שמהבהבים עם צלילים, חוזרים עליו בסיבובים שמתארכים (5 סיבובים) ===== */
variant('f2_music','candlesimon',function(box,g){
  var seq=[],R=5,rd=0,pos=0,busy=true,over=false,cs=[0xe05a4a,0x4a9ae0,0x7ad04a,0xf0d040],fr=[392,494,587,784],nm=['אדום','כחול','ירוק','צהוב'];
  for(var i=0;i<R;i++)seq.push(ri(4));
  head(box,'🕯️ נרות סיימון','ארבעה נרות מהבהבים בצבעים ובצלילים שונים. צפו ברצף וחזרו עליו בדיוק באותו סדר. בכל סיבוב הרצף מתארך. סך הכול חמישה סיבובים.');
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:42px;line-height:1.4;direction:rtl',null,box);
  var gr=el('div','display:grid;grid-template-columns:repeat(2,110px);gap:10px;justify-content:center;margin:8px 0;direction:ltr',null,box),bs=[];
  for(var i=0;i<4;i++)(function(i){var b=el('button',BTN+'width:110px;height:84px;font-size:34px',null,gr);b.textContent='🕯️';b.style.background='rgba(255,255,255,.08)';b.style.borderColor='#'+('000000'+cs[i].toString(16)).slice(-6);bs.push(b);b.onclick=function(){tap(i);};})(i);
  function lit(i,on){bs[i].style.background=on?'#'+('000000'+cs[i].toString(16)).slice(-6):'rgba(255,255,255,.08)';bs[i].style.transform=on?'scale(1.06)':'';if(on)tn(fr[i],.3,'triangle',.05);}
  function show(){busy=true;pos=0;st.textContent='סיבוב '+(rd+1)+' מתוך '+R+': צפו ברצף...';var d=500;
    for(var k=0;k<=rd;k++)(function(k){g.later(function(){lit(seq[k],true);},d);g.later(function(){lit(seq[k],false);},d+420);d+=620;})(k);
    g.later(function(){busy=false;st.textContent='עכשיו אתם. לחצו על '+(rd+1)+' נרות לפי הסדר.';},d);}
  function tap(i){if(busy||over||g.dead)return;lit(i,true);g.later(function(){lit(i,false);},180);
    if(i!==seq[pos]){st.textContent='טעות, זה היה הנר ה'+nm[seq[pos]]+'. הרצף יוצג שוב.';C.sfx('wrong');busy=true;g.later(show,1100);return;}
    pos++;if(pos>rd){rd++;if(rd>=R){over=true;busy=true;st.textContent='כל חמשת הסיבובים הושלמו!';g.later(function(){g.win('הנרות הבהבו ואתם זכרתם כל צליל. הרצף הזה כבר לא יברח לכם.');},500);return;}
      st.textContent='נכון! הרצף מתארך...';busy=true;g.later(show,900);}}
  g.later(show,400);
  g.solve=function(){over=true;busy=true;st.textContent='הושלם.';g.win('הנרות הבהבו ואתם זכרתם הכול.');};
});

/* ===== עצם 7. סדנה (f2_work): מטוטלת חול מציירת בחול ===== */
(function(){
  var g=G(Af,-6.4,-27.9,0),wd=M(0x6a4a2a,.85),k0=0,amp=.3,P0=1.75,L=1.3,up=new T.Vector3(0,1,0),v=new T.Vector3(),sand=M(0xe8d8a0,.95),tl=0;
  Bx(g,1.0,.06,.7,wd,0,.03,0);Bx(g,.9,.02,.6,M(0x2a2a30,.9),0,.07,0);
  Bx(g,.06,1.8,.06,wd,-.55,.9,0);Bx(g,.06,1.8,.06,wd,.55,.9,0);Bx(g,1.2,.06,.08,wd,0,1.78,0);
  var bob=new T.Group();g.add(bob);Cy(bob,.06,.1,M(0xc9a24a,.4,.6),0,0,0);Cy(bob,.015,.03,M(0xe0e0e8,.4),0,-.065,0);
  var rope=Cy(g,.006,1,M(0xf4f0dc,.9),0,1,0);
  var N=36,dots=[];for(var i=0;i<N;i++){var d=Cy(g,.012,.004,sand,0,-9,0);dots.push(d);}
  C.items.x70_sandpend=function(){k0=lastT;amp=.34;C.sfx('pick');say('sandpend',['⏳ המטוטלת מתנדנדת והחול נשפך ממנה בשביל דק על הלוח. כל תנודה מציירת קו אחר, והתוצאה נראית כמו חתימה של אדם עם הרבה מאוד זמן פנוי.','⏳ עוד דחיפה: הקווים נחתכים ויוצרים פרח קטן. פיזיקאים קוראים לזה דמות ליסז׳ו, ושאר האנשים קוראים לזה יפה.']);tn(420,.4,'sine',.02);tn(630,.4,'sine',.015,.2);};
  hit(Af,'x70_sandpend',-6.4,1.1,-27.9,.8);
  anim(Af,function(t,dt){amp=Math.max(.12,amp-dt*.012);var x=amp*Math.sin(t*1.5),z=amp*.8*Math.sin(t*2.25+.6),y=P0-Math.sqrt(L*L-x*x-z*z);bob.position.set(x,y,z);
    v.set(x,y-P0,z);var len=v.length();rope.position.set(x/2,(y+P0)/2,z/2);rope.scale.set(.006,len,.006);rope.quaternion.setFromUnitVectors(up,v.normalize());
    tl+=dt;if(tl>.12){tl=0;var d=dots[Math.floor(t*8.3)%N];d.position.set(x*.9,.085,z*.9);}});
  F('sandpend','f2_work');
})();

/* ===== עצם 8. ספרייה (f2_lib): דוכן קריאה עם ספר גדול שדפיו מתהפכים ===== */
(function(){
  var g=G(Af,10.7,-22.2,-PI/2),wd=M(0x5a3a1e,.8),k0=-9,pg=[],pm=M(0xf2ead0,.9);
  Cy(g,.2,.05,wd,0,.025,0);Cy(g,.04,.9,wd,0,.5,0);
  var top=new T.Group();top.position.set(0,1.0,0);top.rotation.x=-.5;g.add(top);
  Bx(top,.6,.03,.42,wd,0,0,0);Bx(top,.6,.03,.04,wd,0,.03,.2);
  var bk=new T.Group();bk.position.set(0,.03,0);top.add(bk);
  Bx(bk,.52,.025,.34,M(0x7a1a22,.7),0,0,0);
  for(var i=0;i<3;i++){var p=new T.Group();p.position.set(0,.02+i*.002,0);bk.add(p);Bx(p,.24,.006,.3,pm,.12,0,0);pg.push(p);}
  Bx(bk,.24,.008,.3,pm,-.12,.014,0);Bx(bk,.24,.008,.3,pm,.12,.014,0);
  C.items.x70_lectern=function(){k0=lastT;C.sfx('pick');say('lectern',['📖 הדפים מתהפכים אחד אחרי השני ברשרוש. הספר ענק ועבה, ועל הכריכה חרוטה אזהרה: "לא לקרוא לפני שינה".','📖 הספר נפתח בעמוד אקראי. כתוב בו שהעמוד הבא מעניין יותר, ואין סיבה לא להאמין לו.']);tn(900,.06,'sawtooth',.008);tn(1100,.06,'sawtooth',.008,.35);tn(1000,.06,'sawtooth',.008,.7);};
  hit(Af,'x70_lectern',10.7,1.3,-22.2,.7);
  anim(Af,function(t){var a=t-k0;for(var i=0;i<3;i++){var u=a<2.4?Math.max(0,Math.min(1,(a-i*.6)/.6)):1;var e=u*u*(3-2*u);pg[i].rotation.z=e*(PI-.04-i*.02);pg[i].position.y=.02+i*.002+Math.sin(u*PI)*.05;}
    if(a>3.5)k0=t+100;if(a<0&&k0>t)for(var j=0;j<3;j++){pg[j].rotation.z=0;}});
  F('lectern','f2_lib');
})();

/* ===== עצם 9. חדר המוזיקה (f2_music): מצלול צינורות תלוי מהתקרה ===== */
(function(){
  var g=G(Af,10.9,-27.3,0),wd=M(0x5a3a1e,.8),mt=M(0xc9a24a,.3,.8),k0=-9,tb=[];
  Cy(g,.012,.35,M(0xf4f0dc,.9),0,3.0,0);Cy(g,.14,.03,wd,0,2.8,0);
  var ln=[.5,.42,.36,.3,.25],fq=[392,440,523,587,659];
  for(var i=0;i<5;i++){var p=new T.Group(),a=i/5*PI*2;p.position.set(Math.sin(a)*.11,2.8,Math.cos(a)*.11);g.add(p);Cy(p,.004,.08,M(0xf4f0dc,.9),0,-.04,0);Cy(p,.022,ln[i],mt,0,-.08-ln[i]/2,0);tb.push(p);}
  C.items.x70_chimes=function(){k0=lastT;C.sfx('pick');say('chimes',['🎐 הצינורות מתנגשים זה בזה ומשמיעים צלצול רך. זה הכלי היחיד בחדר שאפשר לנגן בו בלי ללמוד תווים.','🎐 עוד צלצול. מישהו חייב לכתוב לזה סימפוניה בת חמש תנועות, וכולן באותו צליל.']);for(var i=0;i<5;i++)tn(fq[i]*2,.9,'sine',.02,i*.12);};
  hit(Af,'x70_chimes',10.9,2.3,-27.3,.9);
  anim(Af,function(t){var q=Math.max(0,1-(t-k0)/3);for(var i=0;i<5;i++){var w=Math.sin(t*(2.2+i*.3)+i)*(.03+q*.35);tb[i].rotation.z=w;tb[i].rotation.x=Math.cos(t*(1.9+i*.2))*(.02+q*.2);}});
  F('chimes','f2_music');
})();

/* ===== סאונד: צעצוע מתפתל רחוק (קומה שנייה: חדר הילדים, חדר המשחקים, אולם) ===== */
C.r70extra=C.r70extra||{};
C.r70extra.windup=function(){var n=14,d=0;for(var i=0;i<n;i++){tn(1200+(i%2)*160,.03,'square',.006,d);d+=.04+i*.012;}tn(500,.12,'triangle',.008,d+.05);return true;};
setInterval(function(){try{if(document.hidden||isMuted()||!C.me||!C.me.name)return;var r=String((window.curRoom&&window.curRoom.id)||'');
  if(/^f2_(nurs|games|hall)/.test(r)&&Math.random()<.18)C.r70extra.windup();}catch(e){}},23000);
F('snd_windup','snd');
}catch(e){console.error('r70_extra',e);}
});
