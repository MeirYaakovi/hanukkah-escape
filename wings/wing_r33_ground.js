/* wing_r33_ground (ריצה 32): קומת הקרקע. שלושה משחקי חדר חדשים (50/50 מול הקיימים, CASTLE.r33force כופה):
   "המנעול הבינארי" (tower), "סדר הגלים" (pool_r), "החריג בשורה" (exit_b)
   + קקטוס פורח (archive), מאוורר עומד (studio), טלסקופ (tower), מטרייה נפתחת (exit_r).
   בלי אורות, גאומטריות משותפות, האנימציות רצות רק כשפעילות או כשהחדר קרוב. */
addWing('r33_ground',function(C){
var T=C.THREE,scene=C.scene,PI=Math.PI,MC={},A=[];
function ERR(n,e){console.error('r33_ground '+n+': '+(e&&e.stack?e.stack:e));}
function M(h,r,m){var k=h+'_'+r+'_'+m;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0}));}
var UB=new T.BoxGeometry(1,1,1),US=new T.SphereGeometry(1,10,8),UC=new T.CylinderGeometry(1,1,1,12);
function bx(g,w,h,d,m,x,y,z){var o=new T.Mesh(UB,m);o.scale.set(w,h,d);o.position.set(x,y,z);g.add(o);return o;}
function sp(g,rx,ry,rz,m,x,y,z){var o=new T.Mesh(US,m);o.scale.set(rx,ry,rz);o.position.set(x,y,z);g.add(o);return o;}
function cy(g,rt,h,m,x,y,z){var o=new T.Mesh(UC,m);o.scale.set(rt,h,rt);o.position.set(x,y,z);g.add(o);return o;}
function grp(x,y,z,ry){var o=new T.Group();o.position.set(x,y,z);o.rotation.y=ry||0;scene.add(o);return o;}
var AC=null;
function tone(f0,f1,dur,type,vol){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(vol||.1,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+.05);}catch(e){}}
function hit(name,x,y,z,r,fn){C.items[name]=fn;C.mkHit(name,x,y,z,r);}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function sfx(k){try{C.sfx&&C.sfx(k);}catch(e){}}
function rnd(n){return Math.floor(Math.random()*n);}
function reg(key,room){C.feat=C.feat||{};C.feats=C.feats||[];C.feat['ground_r33_'+key]=room;C.feats.push('r33:ground-'+key);}
var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.3);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';

/* מעטפת משותפת: משחק חדש שמתחלף 50/50 עם הקיים */
function variant(id,key,build,solveFn){
  var old=C.roomGames&&C.roomGames[id],cur=null,last=null;
  var f=function(box,done){
    if(old&&!C.r33force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;if(last){last.dead=true;last.timers.forEach(clearTimeout);last.ints.forEach(clearInterval);}
    var g={dead:false,won:false,timers:[],ints:[]};last=g;
    g.later=function(f2,ms){var t=setTimeout(function(){if(!g.dead&&box.isConnected)f2();},ms);g.timers.push(t);return t;};
    g.every=function(f2,ms){var t=setInterval(function(){if(g.dead||!box.isConnected){clearInterval(t);return;}f2();},ms);g.ints.push(t);return t;};
    box.textContent='';box.style.direction='rtl';
    build(box,done,g);
  };
  f.roomId=id;f.isR33=true;f.isR24=true;
  f.solveForTest=function(box){if(cur&&cur!==f&&cur.solveForTest){return cur.solveForTest(box);}if(last&&last.solve)last.solve(box);};
  C.roomGames[id]=f;reg('game_'+key,id);
}

/* ===== משחק 1: המנעול הבינארי (מבוא המגדל). ארבע נורות בערכים 8,4,2,1; מדליקים נורות שסכומן שווה למספר היעד. 3 סבבים ===== */
try{variant('tower','binlock',function(box,done,g){
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','🔓 המנעול הבינארי',box);
  el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4','על שער המגדל ארבע נורות שערכן 8, 4, 2, 1. הדליקו נורות כך שסכום הערכים שלהן שווה למספר המוצג, ולחצו "בדקו". שלושה מספרים נכונים פותחים את השער.',box);
  var st=el('div','text-align:center;font-size:16px;min-height:24px;margin-bottom:6px',null,box);
  var tgt=el('div','text-align:center;font-size:40px;font-weight:bold;color:#fff;margin:4px 0 10px',null,box);
  var row=el('div','display:flex;gap:10px;justify-content:center;direction:ltr',null,box);
  var vals=[8,4,2,1],sel=[0,0,0,0],bs=[],target=0,round=0,used=[];
  function paint(){for(var i=0;i<4;i++){bs[i].style.background=sel[i]?'#f4c430':'rgba(255,255,255,.1)';bs[i].style.color=sel[i]?'#222':'#fff';}}
  function next(){var n;do{n=1+rnd(15);}while(used.indexOf(n)>=0);used.push(n);target=n;tgt.textContent=String(n);sel=[0,0,0,0];paint();st.textContent='סבב '+(round+1)+' מתוך 3';}
  for(var k=0;k<4;k++)(function(i){var b=el('button',BTN+'width:64px;height:72px;font-size:22px;font-weight:bold','💡\n'+vals[i],row);b.style.whiteSpace='pre';bs.push(b);b.setAttribute('aria-label','נורה '+vals[i]);
    b.onclick=function(){if(g.won||g.dead)return;sel[i]^=1;sfx('pick');tone(300+i*90,300+i*90,.05,'triangle',.04);paint();};})(k);
  var cb=el('button',BTN+'display:block;margin:14px auto 0;padding:0 24px;font-size:17px;font-weight:bold','🔓 בדקו',box);
  cb.onclick=function(){if(g.won||g.dead)return;var s2=0;for(var i=0;i<4;i++)if(sel[i])s2+=vals[i];
    if(s2!==target){sfx('bad');tone(200,130,.2,'sawtooth',.05);st.textContent='הסכום '+s2+', נסו שוב';return;}
    sfx('pick');round++;
    if(round>=3){g.won=true;st.textContent='🎉 השער נפתח!';sfx('ok');g.later(function(){g.dead=true;done('פתחתם את המנעול הבינארי של המגדל.');},350);}else next();};
  next();
  g.solve=function(){for(var n=0;n<3&&!g.won;n++){var t=target;for(var i=0;i<4;i++)sel[i]=(t>=vals[i])?(t-=vals[i],1):0;cb.onclick();}};
});}catch(e){ERR('binlock',e);}

/* ===== משחק 2: סדר הגלים (מרפסת אדומים). לוחצים על חמש הביטויים מהקטן לגדול. 3 סבבים ===== */
try{variant('pool_r','waveorder',function(box,done,g){
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','🌊 סדר הגלים',box);
  el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4','על כל גל כתוב חישוב. לחצו על הגלים לפי סדר התוצאות, מהקטנה לגדולה. טעות מתחילה את הסבב מחדש. שלושה סבבים מרגיעים את הים.',box);
  var st=el('div','text-align:center;font-size:16px;min-height:24px;margin-bottom:6px',null,box);
  var gr=el('div','display:grid;grid-template-columns:repeat(3,92px);gap:8px;justify-content:center;direction:ltr',null,box);
  var round=0,vs=[],bs=[],nxt=0,order=[];
  function mk(){var set=[],n=0,i;nxt=0;vs=[];order=[];
    while(vs.length<5){var a=2+rnd(8),b=2+rnd(8),op=rnd(3),v,t;if(op===0){v=a+b;t=a+' + '+b;}else if(op===1){v=a*b;t=a+' × '+b;}else{v=a*3-b;t=a+'×3 − '+b;}
      if(set.indexOf(v)>=0)continue;set.push(v);vs.push({v:v,t:t});}
    for(i=0;i<5;i++)order.push(i);order.sort(function(x,y){return vs[x].v-vs[y].v;});
    for(i=0;i<5;i++){bs[i].textContent=vs[i].t;bs[i].disabled=false;bs[i].style.opacity=1;}
    st.textContent='סבב '+(round+1)+' מתוך 3, נשארו 5 גלים';}
  for(var k=0;k<5;k++)(function(i){var b=el('button',BTN+'height:60px;font-size:17px;font-weight:bold',null,gr);bs.push(b);
    b.onclick=function(){if(g.won||g.dead||b.disabled)return;
      if(order[nxt]===i){b.disabled=true;b.style.opacity=.35;nxt++;sfx('pick');tone(380+nxt*70,380+nxt*70,.08,'triangle',.05);st.textContent='סבב '+(round+1)+' מתוך 3, נשארו '+(5-nxt)+' גלים';
        if(nxt>=5){round++;if(round>=3){g.won=true;st.textContent='🎉 הים רגוע!';sfx('ok');g.later(function(){g.dead=true;done('סידרתם את הגלים במרפסת.');},350);}else if(g.fast)mk();else g.later(mk,300);}}
      else{sfx('bad');tone(200,120,.2,'sawtooth',.05);mk();st.textContent='טעות, הסבב מתחיל מחדש';}};})(k);
  mk();
  g.solve=function(){g.fast=true;for(var n=0;n<30&&!g.won;n++){var i=order[nxt];if(nxt<5&&bs[i]&&!bs[i].disabled)bs[i].onclick();else break;}};
});}catch(e){ERR('waveorder',e);}

/* ===== משחק 3: החריג בשורה (יציאת כחולים). ברשת 3x3 סמל אחד שונה, מצאו אותו. 4 סבבים ===== */
try{variant('exit_b','oddone',function(box,done,g){
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','🔎 החריג בשורה',box);
  el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4','בין המזוודות שעל המסוע מסתתרת אחת שונה. לחצו עליה. ארבעה איתורים נכונים פותחים את היציאה, ושגיאה מורידה סבב אחד.',box);
  var st=el('div','text-align:center;font-size:16px;min-height:24px;margin-bottom:6px',null,box);
  var gr=el('div','display:grid;grid-template-columns:repeat(3,76px);gap:8px;justify-content:center;direction:ltr',null,box);
  var pairs=[['🧳','💼'],['🎒','👜'],['🍎','🍅'],['🌕','🌝'],['🔵','🟣'],['🐶','🐕'],['⭐','🌟'],['🕐','🕜']];
  var round=0,odd=0,bs=[];
  function mk(){var p=pairs[rnd(pairs.length)],sw=rnd(2);odd=rnd(9);
    for(var i=0;i<9;i++)bs[i].textContent=p[(i===odd)?1-sw:sw];
    st.textContent='איתור '+(round+1)+' מתוך 4';}
  for(var k=0;k<9;k++)(function(i){var b=el('button',BTN+'height:76px;font-size:34px',null,gr);bs.push(b);b.setAttribute('aria-label','משבצת '+(i+1));
    b.onclick=function(){if(g.won||g.dead)return;
      if(i===odd){round++;sfx('pick');tone(500+round*100,700+round*100,.12,'triangle',.05);
        if(round>=4){g.won=true;st.textContent='🎉 מצאתם את כולם!';sfx('ok');g.later(function(){g.dead=true;done('איתרתם את המזוודות החריגות.');},350);}else mk();}
      else{if(round>0)round--;sfx('bad');tone(200,120,.2,'sawtooth',.05);mk();st.textContent='לא זו, חוזרים לאיתור '+(round+1);}};})(k);
  mk();
  g.solve=function(){for(var n=0;n<4&&!g.won;n++)bs[odd].onclick();};
});}catch(e){ERR('oddone',e);}

/* 1. ארכיון: קקטוס בעציץ עם פרח שמתנדנד, לחיצה = הפרח נפתח ונסגר */
try{var ck=grp(-5.2,0,5.3,0),cf=null,cw2=0,cg=M(0x3f8a4e,.8);
  cy(ck,.17,.22,M(0xb5651d,.9),0,.11,0);cy(ck,.19,.03,M(0x8a4a12,.9),0,.23,0);
  sp(ck,.14,.3,.14,cg,0,.5,0);sp(ck,.06,.14,.06,cg,.17,.55,0);sp(ck,.05,.12,.05,cg,-.16,.45,0);
  bx(ck,.2,.04,.04,cg,.08,.46,0);
  cf=new T.Group();cf.position.set(0,.82,0);ck.add(cf);
  for(var pi=0;pi<5;pi++){var pt=sp(cf,.04,.025,.07,M(0xf06292,.6),0,0,0);pt.position.set(Math.sin(pi*1.256)*.06,0,Math.cos(pi*1.256)*.06);pt.rotation.y=pi*1.256;}
  sp(cf,.025,.025,.025,M(0xffd54f,.5),0,.02,0);
  A.push(function(t){cf.rotation.z=Math.sin(t*1.1)*.12;var s=cw2>0?(cw2-=.02,1+Math.sin((1-cw2)*PI)*.7):1;cf.scale.set(s,s,s);});
  hit('r33_cactus',-5.2,.6,5.3,.5,function(){cw2=1;sfx('pick');tone(520,880,.25,'sine',.05);C.toast(['🌵 הקקטוס פתח פרח ורוד. הוא בסך הכול ביקש תשומת לב, בלי לדקור.','🌵 "לא לגעת", כתוב על העציץ. לכן נגעתם רק בפרח.'][rnd(2)]);});
  reg('archive_cactus','archive');}catch(e){ERR('cactus',e);}

/* 2. חדר ההפקה: מאוורר עומד מסתובב, לחיצה = מהירות גבוהה והנייר מתעופף */
try{var fn=grp(3.0,0,5.3,-PI/2),fh=null,fsp=.05,fbl=null;
  cy(fn,.2,.03,M(0x2f2f35,.6),0,.02,0);cy(fn,.025,1.0,M(0xb8b8c0,.3,.7),0,.52,0);
  bx(fn,.22,.22,.12,M(0x3a3a42,.6),0,1.05,0);
  fh=new T.Group();fh.position.set(.08,1.05,0);fn.add(fh);fbl=new T.Group();fh.add(fbl);
  for(var bi=0;bi<3;bi++){var bl=bx(fbl,.02,.3,.06,M(0x4aa3df,.5),0,0,0);bl.position.set(0,Math.cos(bi*2.094)*.15,Math.sin(bi*2.094)*.15);bl.rotation.x=bi*2.094;}
  cy(fbl,.03,.04,M(0xd0d0d8,.4,.6),0,0,0).rotation.z=PI/2;
  var gd=new T.Mesh(new T.TorusGeometry(.2,.01,4,14),M(0x9a9aa4,.4,.6));gd.rotation.y=PI/2;gd.position.set(.14,1.05,0);fn.add(gd);
  var fn2=0;
  A.push(function(t){fbl.rotation.x+=fsp;fh.rotation.y=Math.sin(t*.5)*.5;if(fn2>0){fn2-=.01;fsp=.05+.4*Math.min(1,fn2*2);}else fsp=.05;});
  hit('r33_fan',3.0,1.0,5.3,.5,function(){fn2=1;sfx('pick');tone(180,500,.5,'sawtooth',.03);C.toast(['🌀 המאוורר עבר להילוך שלוש. תסריט שלם עף מהשולחן, והבמאי צעק "קאט".','🌀 וווווש. השיער של כולם פתאום נראה כמו בקליפ.'][rnd(2)]);});
  reg('studio_fan','studio');}catch(e){ERR('fan',e);}

/* 3. מבוא המגדל: טלסקופ על חצובה, לחיצה = מסתובב ומצביע לשמיים */
try{var ts=grp(2.7,0,-12.6,PI),tsh=null,tsw=0;
  for(var li=0;li<3;li++){var lg=cy(ts,.015,.9,M(0x5a3a22,.8),Math.sin(li*2.094)*.14,.42,Math.cos(li*2.094)*.14);lg.rotation.z=-Math.sin(li*2.094)*.25;lg.rotation.x=Math.cos(li*2.094)*.25;}
  tsh=new T.Group();tsh.position.y=.9;ts.add(tsh);
  var tube=cy(tsh,.07,.7,M(0x1c3a6b,.4,.5),0,0,0);tube.rotation.x=PI/2-.5;tube.position.set(0,.1,.15);
  var tb2=cy(tsh,.09,.12,M(0xd6a418,.4,.6),0,0,0);tb2.rotation.x=PI/2-.5;tb2.position.set(0,.22,.38);
  A.push(function(t){if(tsw>0){tsw-=.015;tsh.rotation.y=Math.sin((1-tsw)*PI*2)*.9*tsw;}else if(tsh.rotation.y!==0)tsh.rotation.y=0;});
  hit('r33_telescope',2.7,1.0,-12.6,.5,function(){tsw=1;sfx('pick');tone(400,600,.2,'triangle',.05);C.toast(['🔭 דרך הטלסקופ רואים כוכב אחד קטן ועוד כתם. הכתם, מסתבר, היה אבק על העדשה.','🔭 הטלסקופ הופנה אל השמיים. נראה ירח, או פנס של שכן.'][rnd(2)]);});
  reg('tower_telescope','tower');}catch(e){ERR('telescope',e);}

/* 4. יציאת אדומים: מטרייה בעמדה, לחיצה = נפתחת ונסגרת */
try{var um=grp(-9.9,0,-2.2,0),uc=null,uw=0,uo=0;
  cy(um,.15,.03,M(0x3a3a42,.7),0,.02,0);cy(um,.02,1.3,M(0x8a8a94,.4,.6),0,.66,0);
  uc=new T.Group();uc.position.y=1.3;um.add(uc);
  var cone=new T.Mesh(new T.ConeGeometry(.5,.28,10),M(0xe53935,.7));cone.position.y=-.1;uc.add(cone);
  var stripe=new T.Mesh(new T.ConeGeometry(.51,.2,10,1,true,0,1.2),M(0xffffff,.7));stripe.position.y=-.14;uc.add(stripe);
  sp(uc,.03,.03,.03,M(0xd6a418,.4,.6),0,.06,0);
  A.push(function(t){if(uw>0){uw-=.012;var p=Math.sin((1-uw)*PI);uo=p;}else uo=0;var s=1-.65*uo;uc.scale.set(s,1+.2*uo,s);});
  hit('r33_umbrella',-9.9,1.0,-2.2,.5,function(){uw=1;sfx('pick');tone(250,450,.15,'square',.04);C.toast(['☂️ המטרייה נסגרה ונפתחה. בתוך הבניין. מישהו זקוק להסבר על מזל רע.','☂️ אין גשם, אבל המטרייה מוכנה. מי מוכן לכל תרחיש? המטרייה.'][rnd(2)]);});
  reg('exit_r_umbrella','exit_r');}catch(e){ERR('umbrella',e);}
if(A.length)C.winAnim.push(function(t){for(var i=0;i<A.length;i++)A[i](t);});
});
