/* wing_r16_attic: ריצה 14 - עליית הגג. 2 משחקי חדר (אולם החנוכה, המצפה) + 4 עצמים. */
addWing('r16_attic', function(C){
try{
var T=C.THREE,FY=7.2;
C.feat=C.feat||[];
function reg(k,room){C.feat['attic_r16_'+k]=room;}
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
    if(old&&!C.r16force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  f.roomId=id;f.isR14=true;f.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=f;C.feats=C.feats||[];C.feats.push('r16:attic:'+key);reg(key,id);
}


function feat(k,room){C.feats=C.feats||[];C.feats.push('r16:attic:'+k);reg(k,room);}
function bx(g,w,h,d,m,x,y,z){return mesh(g,new T.BoxGeometry(w,h,d),m,x,y,z);}

/* 1. המחסן: "מנורות הנפט" - לחיצה על מנורה הופכת אותה ואת שכנותיה. מעורבב מפתרון ולכן תמיד פתיר */
game('attic_store','store-lamps',function(box,g){
  head(box,'🪔 מנורות הנפט','תשע מנורות נפט במחסן כבויות. לחיצה על מנורה מחליפה את מצבה ואת מצב המנורות שלידה (למעלה, למטה, ימין, שמאל). הדליקו את כולן.');
  var S=[],pr=[],i,mv=0;
  function tog(k,rec){var r=Math.floor(k/3),c=k%3;[[0,0],[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){var rr=r+d[0],cc=c+d[1];if(rr>=0&&rr<3&&cc>=0&&cc<3)S[rr*3+cc]^=1;});}
  function allOn(){for(var j=0;j<9;j++)if(!S[j])return false;return true;}
  do{S=[1,1,1,1,1,1,1,1,1];pr=[];var pool=[0,1,2,3,4,5,6,7,8].sort(function(){return Math.random()-.5;});for(i=0;i<5;i++){pr.push(pool[i]);tog(pool[i]);}}while(allOn());
  var stat=el('div','text-align:center;font-size:14px;color:#bfe3ff;min-height:20px',null,box);
  var wrap=el('div','display:grid;grid-template-columns:repeat(3,1fr);gap:8px;direction:ltr;background:#1a120c;padding:10px;border-radius:14px;max-width:270px;margin:6px auto',null,box),cells=[];
  function paint(){for(var k=0;k<9;k++){cells[k].textContent=S[k]?'🪔':'⚫';cells[k].style.background=S[k]?'#6a4a1c':'#2a2420';cells[k].style.borderColor=S[k]?'#ffd24a':'rgba(255,255,255,.2)';}stat.textContent='מהלכים: '+mv;}
  function press(k){if(g.won)return;tog(k);mv++;C.sfx('pick');paint();if(allOn())g.tm.push(setTimeout(function(){g.win('כל מנורות הנפט דולקות, והמחסן כולו מוצף באור כתום חם.');},300));}
  for(i=0;i<9;i++)(function(k){var c=el('button',BT+'height:72px;font-size:30px',null,wrap);cells.push(c);c.onclick=function(){press(k);};})(i);
  paint();
  g.solve=function(){pr.forEach(function(k){press(k);});};
});

/* 2. הגג: "קבוצת הכוכבים" - סימון זיכרון: הכוכבים נדלקים ברצף, וחוזרים עליו. טעות מראה את הרצף שוב */
game('attic_roof','roof-stars',function(box,g){
  head(box,'⭐ קבוצת הכוכבים','ארבעה כוכבים נדלקים ברצף בשמי הלילה. צפו ואז לחצו עליהם באותו הסדר. הרצף מתארך בהדרגה עד חמישה כוכבים. טעות רק מראה את הרצף שוב.');
  var seq=[],N=5,stage=1,pos=0,show=false,i,cols=['#e8c050','#5aa0e8','#e0607a','#60c890'],fq=[392,494,587,698];
  for(i=0;i<N;i++)seq.push(Math.floor(Math.random()*4));
  var stat=el('div','text-align:center;font-size:14px;color:#bfe3ff;min-height:20px',null,box);
  var wrap=el('div','display:grid;grid-template-columns:1fr 1fr;gap:10px;direction:ltr;background:#0c1228;padding:12px;border-radius:14px;max-width:260px;margin:6px auto',null,box),B4=[];
  function lit(k,on){B4[k].style.background=on?cols[k]:'#1e2646';B4[k].style.boxShadow=on?'0 0 18px '+cols[k]:'none';}
  function play(){show=true;pos=0;stat.textContent='צפו ברצף...';var d=500;for(var j=0;j<stage;j++)(function(k){g.tm.push(setTimeout(function(){lit(k,1);tone(fq[k],.3,'sine',.05);},d));g.tm.push(setTimeout(function(){lit(k,0);},d+380));})(seq[j]),d+=620;
    g.tm.push(setTimeout(function(){show=false;stat.textContent='תורכם: '+stage+' כוכבים';},d));}
  function press(k){if(g.won||show)return;lit(k,1);tone(fq[k],.25,'sine',.05);g.tm.push(setTimeout(function(){lit(k,0);},180));
    if(k!==seq[pos]){C.sfx('bad');stat.textContent='לא בדיוק, צפו שוב';g.tm.push(setTimeout(play,700));return;}
    pos++;if(pos>=stage){if(stage>=N){g.tm.push(setTimeout(function(){g.win('הכוכבים חוברו לקבוצה אחת, ושמי הלילה מעל הגג נדלקים בזוהר.');},400));show=true;}else{stage++;g.tm.push(setTimeout(play,700));}}}
  ['★','✦','✧','✺'].forEach(function(s,k){var b=el('button',BT+'height:70px;font-size:30px;background:#1e2646',s,wrap);B4.push(b);b.onclick=function(){press(k);};});
  g.tm.push(setTimeout(play,500));
  g.solve=function(){g.tm.forEach(function(x){clearTimeout(x);});show=false;stage=N;pos=0;for(var j=0;j<N;j++)press(seq[j]);};
});

/* 3. אולם הכניסה: דובי ישן על שרפרף; לחיצה והוא מנופף בזרוע */
(function(){
  var g=grp(2.1,0,-45.0,-Math.PI*.6),fm=M(0xb07a44,.95),wd=M(0x5a3a1c,.8);
  [[-.15,-.15],[.15,-.15],[-.15,.15],[.15,.15]].forEach(function(p){bx(g,.04,.34,.04,wd,p[0],.17,p[1]);});
  bx(g,.4,.04,.4,wd,0,.36,0);
  mesh(g,new T.SphereGeometry(.13,8,7),fm,0,.52,0).scale.y=1.1;
  mesh(g,new T.SphereGeometry(.09,8,7),fm,0,.72,0);
  [-.07,.07].forEach(function(x){mesh(g,new T.SphereGeometry(.035,6,5),fm,x,.8,0);mesh(g,new T.SphereGeometry(.012,4,3),B(0x111111),x*.6,.74,.08);});
  mesh(g,new T.SphereGeometry(.035,6,5),M(0x3a2410,.9),0,.7,.085);
  bx(g,.18,.03,.02,M(0xc03030,.8),0,.62,.07);
  var al=new T.Group();al.position.set(.14,.6,0);g.add(al);mesh(al,new T.CylinderGeometry(.03,.03,.16,6),fm,.0,.06,0);
  mesh(g,new T.CylinderGeometry(.03,.03,.16,6),fm,-.14,.52,0);
  var k0=0;
  C.items.a16_bear=function(){k0=now()+2600;C.sfx('chat');C.toast('🧸 הדובי הישן מתעורר, מנופף בזרוע בנימוס ושוקע שוב בשינה על השרפרף.');tone(660,.15,'triangle',.04);tone(784,.2,'triangle',.04,.18);};
  hit('a16_bear',2.1,.6,-45.0,.5);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/2600);al.rotation.z=q>0?-1.3+Math.sin(t*14)*.5:-.15;});
  feat('bear','attic_main');
})();

/* 4. המחסן: ג'ק בקופסה; לחיצה והראש קופץ על קפיץ */
(function(){
  var g=grp(-9.2,0,-42.2,.8),bm=M(0x3a6ab0,.7);
  bx(g,.4,.3,.4,bm,0,.15,0);bx(g,.42,.04,.42,M(0xe0c050,.5),0,.32,0);
  var sp=mesh(g,new T.CylinderGeometry(.03,.03,.3,6),M(0xc8c8c8,.3),0,.3,0);
  var hd=new T.Group();g.add(hd);mesh(hd,new T.SphereGeometry(.1,8,7),M(0xf0d0b0,.8),0,0,0);
  mesh(hd,new T.ConeGeometry(.09,.2,6),M(0xc03030,.8),0,.15,0);mesh(hd,new T.SphereGeometry(.02,4,3),M(0xc03030,.8),0,.26,0);
  [-.035,.035].forEach(function(x){mesh(hd,new T.SphereGeometry(.012,4,3),B(0x111111),x,.02,.09);});
  var k0=0;
  C.items.a16_jack=function(){k0=now()+2200;C.sfx('chat');C.toast('🤡 קופסת הצעצועים נפתחת בקפיצה! ג׳ק הליצן קופץ החוצה, מצחקק, וחוזר פנימה בבושת פנים.');tone(1200,.1,'square',.03);tone(900,.1,'square',.03,.1);tone(1400,.15,'square',.03,.2);};
  hit('a16_jack',-9.2,.4,-42.2,.5);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/2200),u=q>0?Math.sin((1-q)*Math.PI):0,w=q>0?Math.min(1,u*2.5):0;
    hd.position.y=.34+w*.42+(q>0?Math.sin(t*20)*.015*w:0);sp.scale.y=.1+w*1.4;sp.position.y=.34+w*.2;});
  feat('jack','attic_store');
})();


/* 6. לול היונים: קן עם שלוש ביצים; לחיצה בוקעת אפרוח חדש */
(function(){
  var g=grp(-1.9,0,-50.9,0),nm=M(0x8a6a38,1);
  var nest=mesh(g,new T.TorusGeometry(.2,.06,6,12),nm,0,.07,0,[Math.PI/2,0,0]);
  mesh(g,new T.CylinderGeometry(.19,.19,.04,10),M(0x6a4a24,1),0,.05,0);
  var em=M(0xf0e8d0,.6),eg=new T.SphereGeometry(.06,7,6),E=[];
  [[-.08,0],[.08,.02],[0,-.09]].forEach(function(p){var e=mesh(g,eg,em,p[0],.14,p[1]);e.scale.y=1.25;E.push(e);});
  var ch=new T.Group();ch.position.set(0,.12,0);ch.visible=false;g.add(ch);
  mesh(ch,new T.SphereGeometry(.05,7,6),M(0xf0d040,.9),0,.03,0);mesh(ch,new T.SphereGeometry(.035,6,5),M(0xf0d040,.9),0,.1,.02);
  mesh(ch,new T.ConeGeometry(.012,.04,4),M(0xe07020,.8),0,.1,.06,[Math.PI/2,0,0]);
  var k0=0;
  C.items.a16_nest=function(){k0=now()+3000;C.sfx('chat');C.toast('🐣 אחת הביצים נסדקת בקליק קטן, ואפרוח צהוב מציץ החוצה ומצייץ מבולבל על העולם החדש.');tone(1800,.07,'square',.02);tone(2200,.07,'square',.02,.12);tone(2000,.1,'square',.02,.26);};
  hit('a16_nest',-1.9,.25,-50.9,.5);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/3000),vis=q>0&&q<.85;ch.visible=vis;E[1].scale.y=vis?.5:1.25;if(vis)ch.position.y=.12+Math.abs(Math.sin(t*9))*.04;});
  feat('nest','attic_loft');
})();

/* 7. המחבוא הסודי: גביש זוהר על בסיס אבן, מחליף צבעים; לחיצה מפעימה אותו */
(function(){
  var g=grp(-5.0,0,-50.9,0);
  mesh(g,new T.CylinderGeometry(.22,.28,.5,8),M(0x5a5650,.9),0,.25,0);
  var mt=new T.MeshBasicMaterial({color:0x66e0ff,transparent:true,opacity:.85}),cr=mesh(g,new T.OctahedronGeometry(.2),mt,0,.82,0);cr.scale.y=1.6;
  var k0=0,cc=new T.Color();
  C.items.a16_crystal=function(){k0=now()+2400;C.sfx('chat');C.toast('🔮 הגביש פועם באור כחול וסגול, ובתוכו מבצבצות לרגע צורות של נרות שאין להם שם.');[523,659,784,1047].forEach(function(f,i){tone(f,.6,'sine',.03,i*.1);});};
  hit('a16_crystal',-5.0,.8,-50.9,.55);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/2400);cr.rotation.y=t*.6+(q>0?(1-q)*8:0);var h=(.55+.2*Math.sin(t*.7)+(q>0?q*.15:0))%1;cc.setHSL(h,.8,.6+(q>0?.2*Math.sin((1-q)*20):0));mt.color.copy(cc);var s=1+(q>0?.18*Math.sin((1-q)*30)*q:0);cr.scale.set(s,1.6*s,s);});
  feat('crystal','attic_secret');
})();

/* 8. גג: שבשבת בצורת תרנגול על עמוד; מסתובבת לאט ובלחיצה מסתובבת מהר */
(function(){
  var g=grp(11.1,3,-48.4,0),ir=M(0x2a2a2e,.5);
  mesh(g,new T.CylinderGeometry(.03,.04,1.4,6),ir,0,.7,0);
  var vn=new T.Group();vn.position.y=1.4;g.add(vn);
  bx(vn,.8,.03,.03,ir,0,0,0);mesh(vn,new T.ConeGeometry(.08,.2,4),ir,.45,0,0,[0,0,-Math.PI/2]);
  mesh(vn,new T.ConeGeometry(.12,.28,3),ir,-.45,0,0,[0,0,Math.PI/2]);
  mesh(vn,new T.SphereGeometry(.1,6,5),M(0xc8a040,.4),0,.12,0).scale.set(1.3,.9,.6);
  mesh(vn,new T.SphereGeometry(.05,5,4),M(0xc8a040,.4),.1,.24,0);
  var ang=0,vel=.3,k0=0;
  C.items.a16_vane=function(){k0=now()+3000;C.sfx('chat');C.toast('🐓 שבשבת התרנגול על הגג מסתובבת בטירוף ברוח הלילה, ואז נרגעת ומצביעה מזרחה, לכיוון הבוקר.');tone(220,.5,'sawtooth',.015);tone(330,.5,'sawtooth',.015,.2);};
  hit("a16_vane",11.1,4.4,-48.4,.6);
  ANI.push(function(t){var q=now()<k0;vel+=((q?9:.3)-vel)*.05;ang+=vel*.016;vn.rotation.y=ang;});
  feat('vane','attic_roof');
})();

/* 9. חדר המדרגות: פעמון רוח תלוי; לחיצה מצלצלת */
(function(){
  var g=grp(-8.6,0,-34.6,0),mt=M(0xc8c8d0,.3);
  mesh(g,new T.CylinderGeometry(.1,.1,.02,8),M(0x5a3a1c,.8),0,2.7,0);
  var T6=[];
  for(var i=0;i<5;i++){var a=i/5*Math.PI*2,L=.45+(i%3)*.12;var p=new T.Group();p.position.set(Math.cos(a)*.07,2.7,Math.sin(a)*.07);g.add(p);mesh(p,new T.CylinderGeometry(.012,.012,L,5),mt,0,-L/2-.1,0);T6.push(p);}
  var k0=0;
  C.items.a16_chimes=function(){k0=now()+3200;C.sfx('chat');C.toast('🎐 פעמון הרוח בחדר המדרגות מצלצל בעדינות, וצלילים כסופים מתגלגלים במורד הגרם.');[1047,1319,1568,1760,2093].forEach(function(f,i){tone(f,.9,'sine',.025,i*.22);});};
  hit('a16_chimes',-8.6,2.0,-34.6,.5);
  ANI.push(function(t){var q=Math.max(0,(k0-now())/3200);for(var i=0;i<5;i++){T6[i].rotation.z=Math.sin(t*(1.4+i*.3)+i)*(.04+q*.35);T6[i].rotation.x=Math.cos(t*(1.1+i*.2))*(.04+q*.3);}});
  feat('chimes','attic_stairs');
})();
}catch(e){console.warn('r16_attic',e);}
});
