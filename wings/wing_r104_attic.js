/* wing_r104_attic: ריצה 104. משחק אחד (ויטראז' שלושה צבעים attic_hall) + 5 עצמים (שעון עמוד במחסן, לוכד חלומות בגניזה, גונג במצפה, כדור מראות באולם החנוכה, פנס רחוב בגג). 50/50 מול הקיים, CASTLE.r104force כופה, CASTLE.r104games[id]. */
addWing('r104_attic', function(C){
try{
var T=C.THREE,FY=7.2,PI=Math.PI;
C.feat=C.feat||[];
function reg(k,room){C.feat['attic_r104_'+k]=room;}
var G=new T.Group();G.position.set(0,FY,0);C.scene.add(G);G.visible=false;G.userData.r104=1;
var HITS=[],ANI=[];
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
  if(up)for(var i=0;i<ANI.length;i++)ANI[i](t);
});
function now(){return performance.now();}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function head(box,title,sub){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;text-align:center;margin:4px 0',title,box);el('div','font-size:14px;opacity:.85;text-align:center;margin-bottom:8px;line-height:1.4',sub,box);return el('div','text-align:center;font-size:15px;min-height:22px;margin:6px 0',null,box);}
var BT='border-radius:12px;border:2px solid rgba(255,255,255,.25);color:#fff;cursor:pointer;touch-action:manipulation;padding:0;';
function feat(k,room){reg(k,room);C.feats=C.feats||[];C.feats.push('r104:attic-'+k);}
function game(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var f=function(box,done){if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}
    var g=last={dead:false,won:false,tm:[]};
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r104force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  f.roomId=id;f.isR24=true;f.isR95=true;f.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=f;(C.r104games=C.r104games||{})[id]=f;C.feats=C.feats||[];C.feats.push('r104:attic:'+key);reg(key,id);
}






/* משחק. אולם הכניסה: "ויטראז' שלושה צבעים" - לצבוע כל חתיכת זכוכית כך ששכנות לא באותו צבע */
game('attic_hall','game_glass-three',function(box,g){
  var N=8,col=[],pl=[],E=[],i,j,k,cur=[];
  for(i=0;i<N;i++){pl.push(Math.floor(i%3));}
  for(i=N-1;i>0;i--){j=Math.floor(Math.random()*(i+1));k=pl[i];pl[i]=pl[j];pl[j]=k;}
  for(i=0;i<N;i++)for(j=i+1;j<N;j++){if(pl[i]!==pl[j]&&(j===i+1||(j===N-1&&i===0)||Math.random()<.4))E.push([i,j]);}
  for(i=0;i<N;i++)cur.push(-1);
  var CL=['#c0392b','#2e86c1','#d4ac0d'],CN=['אדום','כחול','צהוב'];
  head(box,'🪟 ויטראז\' שלושה צבעים','צבעו כל חתיכת זכוכית באחד משלושה צבעים, כך ששתי חתיכות המחוברות בפס עופרת לא יהיו באותו צבע. הקישו על חתיכה כדי להחליף את צבעה.');
  var st=el('div','text-align:center;font-size:16px;color:#ffe9b0;min-height:44px;direction:rtl;line-height:1.4',null,box);
  var NS='http://www.w3.org/2000/svg',svg=document.createElementNS(NS,'svg');svg.setAttribute('viewBox','0 0 240 240');svg.style.cssText='display:block;margin:6px auto;width:min(86vw,300px);height:auto;background:#1b1410;border-radius:12px;border:2px solid #6a5030;direction:ltr';box.appendChild(svg);
  var P=[],ln=[],cs=[];
  for(i=0;i<N;i++){var an=i/N*2*PI-PI/2;P.push([120+Math.cos(an)*88,120+Math.sin(an)*88]);}
  E.forEach(function(e){var l=document.createElementNS(NS,'line');l.setAttribute('x1',P[e[0]][0]);l.setAttribute('y1',P[e[0]][1]);l.setAttribute('x2',P[e[1]][0]);l.setAttribute('y2',P[e[1]][1]);l.setAttribute('stroke','#777');l.setAttribute('stroke-width','4');svg.appendChild(l);ln.push(l);});
  for(i=0;i<N;i++)(function(n){var c=document.createElementNS(NS,'circle');c.setAttribute('cx',P[n][0]);c.setAttribute('cy',P[n][1]);c.setAttribute('r',22);c.setAttribute('stroke','#ddd');c.setAttribute('stroke-width','3');c.style.cursor='pointer';c.addEventListener('click',function(){if(g.won)return;cur[n]=(cur[n]+2)%4-1;C.sfx('pick');paint();});svg.appendChild(c);cs.push(c);})(i);
  function bad(){var b=0;E.forEach(function(e,q){var x=cur[e[0]]>=0&&cur[e[0]]===cur[e[1]];ln[q].setAttribute('stroke',x?'#ff5555':'#777');if(x)b++;});return b;}
  function paint(){var b=bad(),un=0;cs.forEach(function(c,n){c.setAttribute('fill',cur[n]<0?'#2a2a2a':CL[cur[n]]);if(cur[n]<0)un++;});
    if(!un&&!b){g.win('כל החלונות צבועים ואין שתי שכנות באותו צבע. האור עובר בכולם.');return;}
    st.textContent=(b?'פסי עופרת אדומים: '+b+' זוגות באותו צבע. ':'')+(un?'חתיכות אפורות שנותרו: '+un+'. ':'')+'צבעים: '+CN.join(', ')+'.';}
  g.solve=function(){for(var n=0;n<N;n++)cur[n]=pl[n];paint();};
  paint();
});

/* 1. המחסן: שעון עמוד עם מטוטלת ותיבת קוקיה; לחיצה מצלצלת */
(function(){
  var g=grp(-11.2,1.15,-40.2,PI/2);g.scale.setScalar(.62);var wd=M(0x4a2e1a,.8),gd=M(0xc9a23a,.35,.7);
  mesh(g,new T.BoxGeometry(.5,.25,.36),wd,0,.125,0);
  mesh(g,new T.BoxGeometry(.38,1.2,.28),wd,0,.85,0);
  mesh(g,new T.BoxGeometry(.5,.5,.34),wd,0,1.7,0);
  mesh(g,new T.BoxGeometry(.58,.06,.4),wd,0,1.98,0);
  mesh(g,new T.CylinderGeometry(.19,.19,.02,16),M(0xf0e6c8,.8),0,1.7,.175).rotation.x=PI/2;
  var hm=new T.Group();hm.position.set(0,1.7,.19);g.add(hm);
  mesh(hm,new T.BoxGeometry(.012,.14,.006),B(0x111111),0,.07,0);
  var hh=new T.Group();hh.position.set(0,1.7,.19);g.add(hh);mesh(hh,new T.BoxGeometry(.016,.09,.006),B(0x111111),0,.045,0);
  mesh(g,new T.BoxGeometry(.24,.8,.01),new T.MeshBasicMaterial({color:0x120a05}),0,.85,.145);
  var pd=new T.Group();pd.position.set(0,1.2,.15);g.add(pd);
  mesh(pd,new T.CylinderGeometry(.004,.004,.55,3),gd,0,-.27,0);mesh(pd,new T.CylinderGeometry(.07,.07,.02,12),gd,0,-.55,0).rotation.x=PI/2;
  var k0=0;
  C.items.a104_grandclock=function(){k0=now()+3500;C.sfx('chat');C.toast('🕰️ שעון העמוד מצלצל בעומק, והמטוטלת מזנקת. מישהו כתב בגיר על הדלת: "תמיד מאחר בדיוק בשעה".');tone(262,.9,'sine',.04);tone(196,1.1,'sine',.04,.7);tone(262,.9,'sine',.04,1.4);};
  hit('a104_grandclock',-11.0,2.0,-40.2,.6);
  ANI.push(function(t){var q=k0>now();pd.rotation.z=Math.sin(t*(q?5:2.2))*(q?.35:.16);hm.rotation.z=-t*(q?2:.02);hh.rotation.z=-t*(q?.17:.0017);});
  feat('grandclock','attic_store');
})();

/* 2. הגניזה: לוכד חלומות על הקיר הצפוני עם נוצות מתנדנדות */
(function(){
  var g=grp(8.6,1.85,-41.55,0),th=M(0xd8c8a0,.9),ft=[M(0xe0e0e0,.9),M(0x6aa0c0,.9),M(0xc06a4a,.9)];
  mesh(g,new T.TorusGeometry(.2,.015,5,20),M(0x7a4a2a,.9),0,0,0);
  mesh(g,new T.TorusGeometry(.12,.004,3,14),th,0,0,0);mesh(g,new T.TorusGeometry(.06,.004,3,12),th,0,0,0);
  for(var i=0;i<4;i++){var l=mesh(g,new T.CylinderGeometry(.003,.003,.4,3),th,0,0,0);l.rotation.z=i*PI/4;}
  var fe=[];
  [-.12,0,.12].forEach(function(x,i){var p=new T.Group();p.position.set(x,-.2+(i===1?-.06:0),0);g.add(p);mesh(p,new T.CylinderGeometry(.003,.003,.2,3),th,0,-.1,0);var f=mesh(p,new T.SphereGeometry(.03,6,4),ft[i],0,-.26,0);f.scale.set(.5,2.4,.2);fe.push(p);});
  var k0=0;
  C.items.a104_dreamcatcher=function(){k0=now()+4000;C.sfx('chat');C.toast('🪶 לוכד החלומות מתנדנד, והנוצות מרשרשות. בקצה חוט קשור פתק קטן: "החלומות הטובים נשארים, הרעים מסתבכים ברשת".');tone(1600,.06,'triangle',.012);tone(1900,.06,'triangle',.012,.12);tone(1500,.08,'triangle',.012,.25);};
  hit('a104_dreamcatcher',8.6,1.85,-41.3,.45);
  ANI.push(function(t){var q=k0>now();fe.forEach(function(p,i){p.rotation.z=Math.sin(t*(q?4:.8)+i*1.3)*(q?.35:.06);});});
  feat('dreamcatcher','attic_genizah');
})();

/* 3. המצפה: גונג נחושת תלוי על הקיר המזרחי בשרשראות; לחיצה מכה בו והוא רוטט */
(function(){
  var g=grp(11.55,0,-44.0,-PI/2),wd=M(0x3a2414,.85),cu=M(0xb87333,.35,.75),ch=M(0x222222,.6);
  mesh(g,new T.BoxGeometry(.9,.05,.07),wd,0,1.85,.04);
  var gn=new T.Group();gn.position.set(0,1.85,.1);g.add(gn);
  mesh(gn,new T.CylinderGeometry(.004,.004,.3,3),ch,-.14,-.15,0);mesh(gn,new T.CylinderGeometry(.004,.004,.3,3),ch,.14,-.15,0);
  mesh(gn,new T.CylinderGeometry(.3,.3,.03,24),cu,0,-.6,0).rotation.x=PI/2;
  mesh(gn,new T.CylinderGeometry(.06,.06,.035,10),M(0xe0b050,.3,.8),0,-.6,.012).rotation.x=PI/2;
  var k0=0;
  C.items.a104_gong=function(){k0=now()+3800;C.sfx('chat');C.toast('🔔 בום עמוק! הגונג רוטט והרצפה מדגדגת ברגליים. על הקיר חרוט: "מי שמכה בי פעם אחת, שומע אותי כל הערב".');tone(110,2.2,'sine',.07);tone(165,1.6,'sine',.04,.02);tone(223,1.2,'triangle',.02,.02);};
  hit('a104_gong',11.3,1.25,-44.0,.55);
  ANI.push(function(t){var q=k0>now(),e=q?(k0-now())/3800:0;gn.rotation.x=Math.sin(t*22)*.05*e;gn.rotation.z=Math.sin(t*3)*.08*e+Math.sin(t*.6)*.005;});
  feat('gong','attic_obs');
})();

/* 4. אולם החנוכה: כדור מראות תלוי מהתקרה; מסתובב, לחיצה מאיצה אותו */
(function(){
  var g=grp(1.6,3.2,-43.0,0),sv=M(0xcccccc,.15,.9);
  mesh(g,new T.CylinderGeometry(.004,.004,.6,3),M(0x333333,.6),0,-.3,0);
  var bl=new T.Group();bl.position.y=-.8;g.add(bl);
  var ball=mesh(bl,new T.IcosahedronGeometry(.2,1),new T.MeshStandardMaterial({color:0xdddddd,roughness:.12,metalness:.95,flatShading:true}),0,0,0);
  var sp=[],cl=[0xff6a6a,0x6affd0,0xffe86a,0x6a9aff];
  for(var i=0;i<4;i++){var d=mesh(g,new T.PlaneGeometry(.08,.08),new T.MeshBasicMaterial({color:cl[i],transparent:true,opacity:.75,depthWrite:false,side:T.DoubleSide}),0,-.8,0);sp.push(d);}
  var k0=0,ph=0,lt=0;
  C.items.a104_mirrorball=function(){k0=now()+5000;C.sfx('chat');C.toast('🪩 כדור המראות מסתובב מהר ופזורי אור צבעוניים רצים על הקירות. בימים עברו כאן רקדו בליל חנוכה, והסביבון תמיד ניצח.');tone(660,.12,'triangle',.02);tone(880,.12,'triangle',.02,.14);tone(990,.12,'triangle',.02,.28);tone(1320,.2,'triangle',.02,.42);};
  hit('a104_mirrorball',1.6,2.4,-43.0,.45);
  ANI.push(function(t){var q=k0>now(),dt=Math.min(.1,t-lt);lt=t;ph+=dt*(q?4:.5);bl.rotation.y=ph;for(var j=0;j<4;j++){var a=ph*1.3+j*PI/2,r=.35+.1*Math.sin(t*2+j);sp[j].position.set(Math.cos(a)*r,-.8+Math.sin(a*1.7)*.15,Math.sin(a)*r);sp[j].lookAt(CAM.position);sp[j].visible=true;}});
  feat('mirrorball','attic_main');
})();

/* 5. הגג: פנס רחוב ישן עם להבה ועש שמקיף אותו */
(function(){
  var g=grp(11.35,3,-51.35,0),ir=M(0x222a2a,.5,.6);
  mesh(g,new T.CylinderGeometry(.09,.12,.12,8),ir,0,.06,0);
  mesh(g,new T.CylinderGeometry(.03,.045,2.1,8),ir,0,1.1,0);
  mesh(g,new T.CylinderGeometry(.14,.1,.04,8),ir,0,2.12,0);
  var gl=new T.Mesh(new T.CylinderGeometry(.16,.12,.3,8,1,true),new T.MeshBasicMaterial({color:0xffe9a0,transparent:true,opacity:.28,side:T.DoubleSide,depthWrite:false}));gl.position.y=2.29;g.add(gl);
  [0,PI/2,PI,PI*1.5].forEach(function(a){mesh(g,new T.BoxGeometry(.012,.32,.012),ir,Math.cos(a)*.14,2.29,Math.sin(a)*.14);});
  mesh(g,new T.ConeGeometry(.2,.12,8),ir,0,2.5,0);
  var fl=mesh(g,new T.ConeGeometry(.04,.14,6),new T.MeshBasicMaterial({color:0xffc04a}),0,2.26,0);
  var mo=mesh(g,new T.SphereGeometry(.015,5,4),new T.MeshBasicMaterial({color:0x998866}),.2,2.3,0);mo.scale.set(2,.3,1);
  var k0=0;
  C.items.a104_streetlamp=function(){k0=now()+4500;C.sfx('chat');C.toast('🏮 הפנס מתלהב והעש מסתחרר סביבו בטירוף. מישהו תלה עליו שלט: "מכבים כשמסתיים הלילה, לא קודם".');tone(1000,.08,'triangle',.015);tone(1250,.08,'triangle',.015,.15);};
  hit('a104_streetlamp',11.35,2.9,-51.35,.5);
  ANI.push(function(t){var q=k0>now(),f=q?1.5:1;fl.scale.set(f+Math.sin(t*17)*.12,f+Math.sin(t*13)*.25,f);var a=t*(q?7:2);mo.position.set(Math.cos(a)*(q?.28:.2),2.3+Math.sin(a*1.9)*.1,Math.sin(a)*(q?.28:.2));mo.rotation.y=-a;});
  feat('streetlamp','attic_roof');
})();
}catch(e){console.warn('r104_attic',e);}
});
