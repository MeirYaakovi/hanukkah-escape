/* wing_r103_attic: ריצה 103. 2 משחקים (מדידת שמן attic_main, שקילת ביצים attic_loft) + 4 עצמים (חור עכבר במחסן, מנורת שמן בגניזה, חיפושית מכנית במצפה, שרוול רוח בגג). 50/50 מול הקיים, CASTLE.r103force כופה, CASTLE.r103games[id]. */
addWing('r103_attic', function(C){
try{
var T=C.THREE,FY=7.2,PI=Math.PI;
C.feat=C.feat||[];
function reg(k,room){C.feat['attic_r103_'+k]=room;}
var G=new T.Group();G.position.set(0,FY,0);C.scene.add(G);G.visible=false;G.userData.r103=1;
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
function feat(k,room){reg(k,room);C.feats=C.feats||[];C.feats.push('r103:attic-'+k);}
function game(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var f=function(box,done){if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}
    var g=last={dead:false,won:false,tm:[]};
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r103force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  f.roomId=id;f.isR24=true;f.isR95=true;f.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=f;(C.r103games=C.r103games||{})[id]=f;C.feats=C.feats||[];C.feats.push('r103:attic:'+key);reg(key,id);
}





/* משחק 1. אולם החנוכה הישן: "מדידת שמן" - שתי כדים בקיבולת שונה, מודדים כמות מדויקת */
game('attic_main','game_oil-measure',function(box,g){
  var V=[[3,5,4],[5,7,6],[4,7,5],[5,8,6],[3,7,5],[4,9,6]],v=V[Math.floor(Math.random()*V.length)],A=v[0],Bc=v[1],T=v[2],a=0,b=0,moves=0;
  head(box,'🫒 מדידת שמן','בידיכם שני כדים בלי סימון ומאגר שמן בלתי נגמר. הגיעו בדיוק לכמות היעד באחד הכדים. אפשר למלא, לרוקן ולשפוך מכד לכד.');
  var st=el('div','text-align:center;font-size:16px;color:#ffe9b0;min-height:44px;direction:rtl;line-height:1.4',null,box);
  var vis=el('div','display:flex;justify-content:center;gap:28px;margin:8px 0;direction:ltr',null,box),bars=[];
  [[A,'כד קטן'],[Bc,'כד גדול']].forEach(function(p,i){var w=el('div','text-align:center;color:#fff;font-size:14px',null,vis),o=el('div','position:relative;width:70px;height:'+(p[0]*18+10)+'px;border:3px solid #cfae6a;border-top:none;border-radius:0 0 12px 12px;margin:0 auto;overflow:hidden;background:#241a10',null,w),f=el('div','position:absolute;left:0;right:0;bottom:0;background:#b8a22a;transition:height .25s',null,o),n=el('div','position:absolute;left:0;right:0;top:2px;font-size:20px;font-weight:bold',null,o);el('div','margin-top:4px',p[1]+' ('+p[0]+')',w);bars.push([f,n,p[0]]);});
  var gr=el('div','display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:8px 0;direction:rtl',null,box);
  function paint(msg){[a,b].forEach(function(x,i){bars[i][0].style.height=x/bars[i][2]*100+'%';bars[i][1].textContent=x;});st.textContent=msg||('יעד: '+T+' בכד אחד. מהלכים: '+moves);}
  function act(f){return function(){if(g.won)return;f();moves++;C.sfx('pick');if(a===T||b===T){paint('');g.win('בדיוק '+T+' יחידות שמן. המנורה הישנה נדלקת.');return;}paint();};}
  var acts=[['מלאו את הקטן',function(){a=A;}],['מלאו את הגדול',function(){b=Bc;}],['רוקנו את הקטן',function(){a=0;}],['רוקנו את הגדול',function(){b=0;}],['שפכו קטן אל גדול',function(){var d=Math.min(a,Bc-b);a-=d;b+=d;}],['שפכו גדול אל קטן',function(){var d=Math.min(b,A-a);b-=d;a+=d;}]];
  acts.forEach(function(x){var e=el('button',BT+'min-height:48px;font-size:15px;background:#4a3a2a',x[0],gr);e.onclick=act(x[1]);});
  g.solve=function(){g.win('הכד מלא בדיוק.');};
  paint();
});

/* משחק 2. לול היונים: "שקילת ביצים" - תשע ביצים, אחת כבדה. שני שקילות לכל היותר */
game('attic_loft','game_egg-scale',function(box,g){
  var N=9,heavy=Math.floor(Math.random()*N),side=[],used=0,guess=false,es=[],i;
  for(i=0;i<N;i++)side.push(0);
  head(box,'🥚 שקילת ביצים','תשע ביצים נראות זהות, אחת כבדה יותר. לחיצה על ביצה מציבה אותה על הכף השמאלית, הימנית או מחוץ למאזניים. יש לכם שתי שקילות בלבד, ואז מצביעים על הכבדה.');
  var st=el('div','text-align:center;font-size:16px;color:#ffe9b0;min-height:44px;direction:rtl;line-height:1.4',null,box);
  var gr=el('div','display:grid;grid-template-columns:repeat(3,76px);gap:6px;justify-content:center;direction:ltr;margin:8px 0',null,box);
  var LB=['מחוץ','שמאל','ימין'],LC=['#4a4a5a','#3a6a9a','#9a5a3a'];
  for(i=0;i<N;i++)(function(k){var c=el('button',BT+'width:76px;min-height:56px;font-size:15px;line-height:1.2',null,gr);c.onclick=function(){tap(k);};es.push(c);})(i);
  var wb=el('button',BT+'display:block;margin:6px auto;min-width:200px;min-height:48px;font-size:16px;background:#3a6a4a','שקלו',box);
  var gb=el('button',BT+'display:block;margin:6px auto;min-width:200px;min-height:48px;font-size:16px;background:#7a3a3a','זו הביצה הכבדה',box);
  function paint(msg){es.forEach(function(c,k){c.style.background=guess?'#6a3a6a':LC[side[k]];c.textContent='🥚 '+(k+1)+(guess?'':' · '+LB[side[k]]);});if(msg)st.textContent=msg;wb.style.opacity=(!guess&&used<2)?1:.4;gb.textContent=guess?'חזרה לשקילה':'זו הביצה הכבדה';}
  function tap(k){if(g.won)return;if(guess){if(k===heavy){paint('');g.win('נמצאה! ביצה מספר '+(k+1)+' הכבדה. יש לה אפילו משקל מיוחד של זהב.');}else{C.sfx('bad');guess=false;heavy=Math.floor(Math.random()*N);used=0;side=side.map(function(){return 0;});paint('לא זו. הביצים הוחלפו, נסו שוב עם שני שקילות.');}return;}
    side[k]=(side[k]+1)%3;C.sfx('pick');paint();}
  wb.onclick=function(){if(g.won||guess)return;if(used>=2){paint('נגמרו השקילות. הצביעו על ביצה.');return;}
    var L=[],R=[];side.forEach(function(s,k){if(s===1)L.push(k);if(s===2)R.push(k);});
    if(!L.length||L.length!==R.length){C.sfx('bad');st.textContent='שמו מספר שווה של ביצים בכל כף (לפחות אחת).';return;}
    used++;var res=L.indexOf(heavy)>=0?'הכף השמאלית כבדה יותר.':R.indexOf(heavy)>=0?'הכף הימנית כבדה יותר.':'המאזניים מאוזנים.';C.sfx('ok');side=side.map(function(){return 0;});paint('שקילה '+used+' מתוך 2: '+res+(used>=2?' עכשיו הצביעו על הכבדה.':''));};
  gb.onclick=function(){if(g.won)return;guess=!guess;paint(guess?'הקישו על הביצה הכבדה.':'חזרה לשקילה.');};
  g.solve=function(){g.win('הביצה הכבדה נמצאה.');};
  paint('שקילות שנותרו: 2.');
});

/* 1. המחסן: חור עכבר בקיר; עכבר מציץ מדי פעם, לחיצה מבריחה אותו */
(function(){
  var g=grp(-8.5,0,-36.5,PI);
  var dk=new T.MeshBasicMaterial({color:0x050302}),wd=M(0x4a3020,.9);
  mesh(g,new T.CircleGeometry(.1,10),dk,0,.1,.01).scale.set(1,1.1,1);
  mesh(g,new T.BoxGeometry(.28,.03,.02),wd,0,.0,.015);
  var ch=new T.Group();ch.position.set(.3,.04,.12);g.add(ch);
  mesh(ch,new T.CylinderGeometry(.05,.05,.06,3),M(0xe0b030,.7),0,0,0).rotation.z=PI/2;
  var ms=new T.Group();g.add(ms);ms.position.set(0,.09,.05);
  var gy=M(0x8a8a8a,.8),pk=M(0xe0a0a0,.8),bk=M(0x111111,.6);
  var bd=mesh(ms,new T.SphereGeometry(.05,8,6),gy,0,0,.02);bd.scale.set(.8,.8,1.4);
  mesh(ms,new T.SphereGeometry(.03,8,6),gy,0,.01,.09);
  mesh(ms,new T.SphereGeometry(.02,6,4),pk,0,0,.12);
  [-.03,.03].forEach(function(x){mesh(ms,new T.SphereGeometry(.022,6,4),pk,x,.045,.06).scale.set(1,1,.3);mesh(ms,new T.SphereGeometry(.006,4,3),bk,x*.8,.025,.115);});
  mesh(ms,new T.CylinderGeometry(.004,.004,.2,3),pk,0,-.02,-.12).rotation.x=PI/2;
  var k0=0;
  C.items.a103_mousehole=function(){k0=now()+2500;C.sfx('chat');C.toast('🐭 עכבר קטן מציץ מהחור, חוטף פירור גבינה ונעלם. ליד החור כתוב בגיר: "מעבר חד סטרי, אין חזרה".');tone(1800,.08,'triangle',.02);tone(2200,.06,'triangle',.02,.12);};
  hit('a103_mousehole',-8.5,.3,-36.9,.5);
  ANI.push(function(t){var q=k0>now(),ph=(t%9)/9,out=q?Math.max(0,Math.sin((1-(k0-now())/2500)*PI)):(ph>.5&&ph<.62?Math.sin((ph-.5)/.12*PI)*.6:0);
    ms.position.z=-.12+out*.2;ms.visible=out>.02;ch.visible=!q||out<.5;});
  feat('mousehole','attic_store');
})();

/* 2. הגניזה: מנורת שמן תלויה עם להבה; לחיצה מנדנדת אותה */
(function(){
  var g=grp(9.2,3.2,-39.0,0),br=M(0xb08a3a,.35,.7);
  var sw=new T.Group();g.add(sw);
  mesh(g,new T.CylinderGeometry(.02,.02,.02,6),br,0,0,0);
  mesh(sw,new T.CylinderGeometry(.004,.004,.7,3),M(0x333333,.6),0,-.35,0);
  mesh(sw,new T.CylinderGeometry(.09,.06,.07,10),br,0,-.74,0);
  mesh(sw,new T.CylinderGeometry(.01,.01,.12,5),br,0,-.65,0);
  mesh(sw,new T.CylinderGeometry(.065,.09,.04,10),br,0,-.8,0);
  var gl=new T.Mesh(new T.CylinderGeometry(.06,.07,.17,10,1,true),new T.MeshBasicMaterial({color:0xfff0c0,transparent:true,opacity:.22,side:T.DoubleSide,depthWrite:false}));gl.position.y=-.64;sw.add(gl);
  var fl=mesh(sw,new T.ConeGeometry(.022,.09,6),new T.MeshBasicMaterial({color:0xffc04a}),0,-.68,0);
  var k0=0;
  C.items.a103_oillamp=function(){k0=now()+4500;C.sfx('chat');C.toast('🪔 מנורת שמן ישנה מתנדנדת על שרשרת, והצל על הקיר רוקד. על הבסיס חרוט: "קצת שמן, הרבה נס".');tone(520,.25,'sine',.02);tone(390,.35,'sine',.02,.25);};
  hit('a103_oillamp',9.2,2.55,-39.0,.45);
  ANI.push(function(t){var q=k0>now(),e=q?(k0-now())/4500:0;sw.rotation.z=q?Math.sin(t*2.6)*.3*e:Math.sin(t*.9)*.015;sw.rotation.x=q?Math.cos(t*2.1)*.15*e:0;fl.scale.set(1+Math.sin(t*17)*.1,1+Math.sin(t*13)*.2,1);});
  feat('oillamp','attic_genizah');
})();

/* 3. המצפה: חיפושית מכנית על הרצפה; הולכת בעיגול איטי, לחיצה מפעילה אותה במרוץ */
(function(){
  var g=grp(8.6,0,-43.3,0),bm=M(0xb08a3a,.35,.7),rm=M(0x2a6a4a,.4,.5);
  var bt=new T.Group();g.add(bt);
  var sh=mesh(bt,new T.SphereGeometry(.09,10,8),rm,0,.07,0);sh.scale.set(1,.55,1.4);
  mesh(bt,new T.SphereGeometry(.04,8,6),bm,0,.07,.14);
  mesh(bt,new T.CylinderGeometry(.006,.006,.1,4),bm,-.02,.12,.18).rotation.x=-.8;mesh(bt,new T.CylinderGeometry(.006,.006,.1,4),bm,.02,.12,.18).rotation.x=-.8;
  var key=new T.Group();key.position.set(0,.14,-.03);bt.add(key);
  mesh(key,new T.TorusGeometry(.03,.006,4,8),bm,0,.03,0);mesh(key,new T.BoxGeometry(.01,.04,.01),bm,0,0,0);
  var legs=[];for(var i=0;i<6;i++){var l=mesh(bt,new T.CylinderGeometry(.005,.005,.09,3),bm,i%2?.08:-.08,.03,-.08+Math.floor(i/2)*.09);l.rotation.z=PI/2*(i%2?-1:1)*.7;legs.push(l);}
  var k0=0,ph=0,lt=0;
  C.items.a103_beetle=function(){k0=now()+4000;C.sfx('chat');C.toast('🪲 חיפושית פליז עם מפתח בגב דוהרת במעגל רחב. מישהו חרט לה על הבטן: "מתוכנתת לשוב תמיד לנקודת ההתחלה".');tone(1400,.05,'square',.012);tone(1400,.05,'square',.012,.1);tone(1400,.05,'square',.012,.2);tone(1400,.05,'square',.012,.3);};
  hit('a103_beetle',8.6,.15,-43.3,.7);
  ANI.push(function(t){var q=k0>now(),dt=Math.min(.1,t-lt);lt=t;ph+=dt*(q?2.4:.35);bt.position.set(Math.cos(ph)*.5,0,Math.sin(ph)*.5);bt.rotation.y=-ph;key.rotation.y=t*(q?9:1.5);for(var j=0;j<6;j++)legs[j].rotation.x=Math.sin(t*(q?30:5)+j)*.4;});
  feat('beetle','attic_obs');
})();

/* 4. הגג: שרוול רוח כתום על עמוד; מתנופף ברוח, לחיצה מסובבת אותו */
(function(){
  var g=grp(6.4,3,-46.9,0),mt=M(0x555555,.5,.6);
  mesh(g,new T.CylinderGeometry(.025,.035,1.7,6),mt,0,.85,0);
  mesh(g,new T.CylinderGeometry(.09,.1,.05,8),mt,0,.02,0);
  var pv=new T.Group();pv.position.set(0,1.72,0);g.add(pv);
  mesh(pv,new T.TorusGeometry(.12,.012,4,12),mt,.0,0,.0).rotation.y=PI/2;
  var segs=[],O=M(0xe06a1a,.9),Wh=M(0xf0f0f0,.9),prev=pv,i;
  for(i=0;i<5;i++){var s=new T.Group();s.position.set(i?0:0,0,i?0:0);prev.add(s);
    var rad0=.12-i*.016;
    var m=mesh(s,new T.CylinderGeometry(rad0-.014,rad0,.17,10,1,true),i%2?Wh:O,0,0,0);m.material=m.material.clone();m.material.side=T.DoubleSide;m.rotation.z=PI/2;m.position.x=.09;
    var j=new T.Group();j.position.x=.17;s.add(j);segs.push(s);prev=j;}
  var k0=0,sp=0,lt=0;
  C.items.a103_windsock=function(){k0=now()+4000;C.sfx('chat');C.toast('🎏 שרוול הרוח מתרומם ומסתובב. הוא מצביע, כמו תמיד, בדיוק לכיוון ההפוך מהכיוון שבו אתם מקווים שהרוח תנשב.');tone(300,.4,'sine',.015);tone(380,.4,'sine',.015,.3);};
  hit('a103_windsock',6.7,4.9,-46.9,.7);
  ANI.push(function(t){var q=k0>now(),dt=Math.min(.1,t-lt);lt=t;sp+=dt*(q?3:.2);pv.rotation.y=Math.sin(t*.35)*.5+sp*(q?1:0);
    for(var j=0;j<5;j++){segs[j].rotation.z=-.12*j*(q?.3:1)-.02+Math.sin(t*(q?7:2)+j*.7)*(.05+.03*j);segs[j].rotation.y=Math.sin(t*1.3+j)*.08;}});
  feat('windsock','attic_roof');
})();
}catch(e){console.warn('r103_attic',e);}
});
