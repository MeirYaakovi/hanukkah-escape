/* wing_r105_attic: ריצה 105. 2 משחקים (מזיגת השמן attic_obs, הקורה והנר attic_store) + 4 עצמים (קיפוד בסל במחסן, שעון חול בגניזה, חור עכבר באולם החנוכה, בית ציפור בלול). 50/50 מול הקיים, CASTLE.r105force כופה, CASTLE.r105games[id]. */
addWing('r105_attic', function(C){
try{
var T=C.THREE,FY=7.2,PI=Math.PI;
C.feat=C.feat||[];
function reg(k,room){C.feat['attic_r105_'+k]=room;}
var G=new T.Group();G.position.set(0,FY,0);C.scene.add(G);G.visible=false;G.userData.r105=1;G.userData.noCull=true;
var HITS=[],ANI=[];
function hit(item,x,y,z,r){var h;C.atY(FY,function(){h=C.mkHit(item,x,y,z,r);});h.visible=false;HITS.push(h);return h;}
var MC={};function M(c,r,m){var k=c+'_'+r+'_'+(m||0);return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:c,roughness:r==null?.85:r,metalness:m||0}));}
function B(c){return new T.MeshBasicMaterial({color:c});}
function mesh(g,geo,m,x,y,z,p){var o=new T.Mesh(geo,m);o.position.set(x,y,z);if(p)o.rotation.set(p[0]||0,p[1]||0,p[2]||0);g.add(o);return o;}
function grp(x,y,z,ry){var g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry||0;G.add(g);return g;}
var AC=null;
function tone(f,d,type,v,delay){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),n=AC.createGain(),t0=AC.currentTime+(delay||0);o.type=type||'sine';o.frequency.value=f;n.gain.setValueAtTime(v||.08,t0);n.gain.exponentialRampToValueAtTime(.0005,t0+d);o.connect(n);n.connect(AC.destination);o.start(t0);o.stop(t0+d+.02);}catch(e){}}
var CAM=null,spy=new T.Mesh(new T.PlaneGeometry(.01,.01),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));spy.frustumCulled=false;spy.userData.noCull=true;spy.onBeforeRender=function(r,s,cam){CAM=cam;};C.scene.add(spy);spy.position.set(0,-50,0);
C.winAnim.push(function(t){
  if(!CAM)return;var up=CAM.position.y>4.5&&CAM.position.y<15&&CAM.position.z<-34.05;
  if(G.visible!==up){G.visible=up;HITS.forEach(function(h){h.visible=up;});}
  if(up)for(var i=0;i<ANI.length;i++)ANI[i](t);
});
function now(){return performance.now();}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function head(box,title,sub){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;text-align:center;margin:4px 0',title,box);el('div','font-size:14px;opacity:.85;text-align:center;margin-bottom:8px;line-height:1.4',sub,box);return el('div','text-align:center;font-size:15px;min-height:22px;margin:6px 0',null,box);}
var BT='border-radius:12px;border:2px solid rgba(255,255,255,.25);color:#fff;cursor:pointer;touch-action:manipulation;padding:0;';
function feat(k,room){reg(k,room);C.feats=C.feats||[];C.feats.push('r105:attic-'+k);}
function game(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var f=function(box,done){if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}
    var g=last={dead:false,won:false,tm:[]};
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r105force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  f.roomId=id;f.isR24=true;f.isR105=true;f.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=f;(C.r105games=C.r105games||{})[id]=f;C.feats=C.feats||[];C.feats.push('r105:attic:'+key);reg(key,id);
}




/* משחק 1. המצפה: "מזיגת השמן" - שלושה כדים; מעבירים שמן בין הכדים עד ששני הכדים הגדולים מחזיקים כמות שווה */
game('attic_obs',"game_oil-pour",function(box,g){
  var SETS=[[8,5,3,4],[10,7,3,5]],S=SETS[Math.floor(Math.random()*SETS.length)],cap=[S[0],S[1],S[2]],goal=S[3],a,sel=-1,moves=0,els=[];
  head(box,'🛢️ מזיגת השמן','הכד הגדול מלא בשמן. אין מדידה אחרת: בוחרים כד ואז כד יעד, והשמן נשפך עד שהמקור מתרוקן או היעד מתמלא. המטרה: '+goal+' ליטר בכד הגדול ו-'+goal+' ליטר בכד הבינוני.');
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:40px;direction:rtl;line-height:1.4',null,box);
  var row=el('div','display:flex;gap:10px;justify-content:center;align-items:flex-end;direction:ltr;margin:8px 0',null,box);
  var NM=['גדול','בינוני','קטן'];
  cap.forEach(function(c,i){var b=el('button',BT+'position:relative;width:80px;height:'+(c*16+30)+'px;background:#1e1a14;overflow:hidden;display:flex;align-items:flex-end;justify-content:center',null,row);
    var f=el('div','position:absolute;left:0;right:0;bottom:0;background:#d8a62a;height:0;transition:height .25s',null,b);var t=el('div','position:relative;font-size:15px;font-weight:bold;direction:rtl;padding-bottom:4px;text-shadow:0 0 3px #000',null,b);
    b.onclick=function(){tap(i);};els.push({b:b,f:f,t:t});});
  var rs=el('button',BT+'display:block;margin:6px auto;min-width:110px;height:40px;background:#3a3a6a;font-size:15px','התחל מחדש',box);
  function paint(msg){els.forEach(function(e,i){e.f.style.height=(a[i]*16)+'px';e.t.textContent=NM[i]+' '+a[i]+'/'+cap[i];e.b.style.borderColor=i===sel?'#ffe9b0':'rgba(255,255,255,.25)';e.b.style.boxShadow=i===sel?'0 0 10px #ffe9b0':'none';});st.textContent=msg;}
  function reset(m){a=[cap[0],0,0];sel=-1;moves=0;paint(m||'הכד הגדול מלא. בחרו כד מקור.');}
  function tap(i){if(g.won)return;
    if(sel<0){if(a[i]===0){C.sfx('bad');paint('הכד ריק. בחרו כד עם שמן.');return;}sel=i;C.sfx('pick');paint('נבחר כד '+NM[i]+'. עכשיו כד יעד.');return;}
    if(sel===i){sel=-1;paint('הבחירה בוטלה.');return;}
    var n=Math.min(a[sel],cap[i]-a[i]);if(n<=0){C.sfx('bad');sel=-1;paint('אי אפשר לשפוך: היעד מלא או המקור ריק.');return;}
    a[sel]-=n;a[i]+=n;sel=-1;moves++;C.sfx('pick');
    if(a[0]===goal&&a[1]===goal){paint('');g.win('השמן חולק שווה בשווה ב-'+moves+' מזיגות. המצפה מואר.');return;}
    paint('נשפכו '+n+' ליטר. מזיגות: '+moves+'.');}
  rs.onclick=function(){if(g.won)return;reset('הכדים אופסו.');};
  g.solve=function(){g.win('השמן חולק.');};
  reset();
});

/* משחק 2. המחסן: "הקורה והנר" - ארבעה אנשים חוצים קורה צרה עם נר אחד; עד שניים בכל פעם, בקצב האיטי; הנר נשרף בזמן מוגבל */
game('attic_store',"game_beam-candle",function(box,g){
  var SETS=[[1,2,5,10],[1,3,4,9],[2,3,6,8],[1,2,4,8]],T4=SETS[Math.floor(Math.random()*SETS.length)].slice(),NAMES=['ילדה','אח','אמא','סבא'],side,lamp,time,sel,limit,els=[],moves;
  (function(){var d={},k,ch=true,mask,l,i,j,v;for(mask=0;mask<16;mask++)for(l=0;l<2;l++)d[mask+'_'+l]=1e9;d['0_0']=0;
    while(ch){ch=false;for(mask=0;mask<16;mask++)for(l=0;l<2;l++){v=d[mask+'_'+l];if(v>=1e9)continue;
      if(l===0){for(i=0;i<4;i++)if(!(mask&(1<<i)))for(j=i;j<4;j++)if(!(mask&(1<<j))){k=(mask|(1<<i)|(1<<j))+'_1';if(v+Math.max(T4[i],T4[j])<d[k]){d[k]=v+Math.max(T4[i],T4[j]);ch=true;}}}
      else{for(i=0;i<4;i++)if(mask&(1<<i)){k=(mask&~(1<<i))+'_0';if(v+T4[i]<d[k]){d[k]=v+T4[i];ch=true;}}}}}
    limit=d['15_1'];})();
  head(box,'🕯️ הקורה והנר','ארבעה אנשים חייבים לעבור את הקורה הצרה לפני שהנר ייכבה. עד שניים חוצים יחד, ואין חציה בלי הנר, אז מישהו חוזר איתו. זוג חוצה בקצב האיטי מביניהם. זמן הנר: '+limit+' דקות.');
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:40px;direction:rtl;line-height:1.4',null,box);
  var bd=el('div','display:flex;gap:6px;justify-content:center;direction:rtl;margin:8px 0',null,box);
  var L=el('div','width:122px;min-height:150px;background:#2a2418;border-radius:10px;padding:6px;display:flex;flex-direction:column;gap:6px',null,bd);
  var mid=el('div','width:34px;display:flex;align-items:center;justify-content:center;font-size:24px',null,bd);
  var Rr=el('div','width:122px;min-height:150px;background:#1f2a1f;border-radius:10px;padding:6px;display:flex;flex-direction:column;gap:6px',null,bd);
  var go_=el('button',BT+'display:block;margin:6px auto;min-width:150px;height:44px;background:#6a4a1a;font-size:16px;font-weight:bold','חצו עם הנר',box);
  var rs=el('button',BT+'display:block;margin:6px auto;min-width:110px;height:40px;background:#3a3a6a;font-size:15px','התחל מחדש',box);
  function paint(msg){L.textContent='';Rr.textContent='';mid.textContent=lamp===0?'🕯️◀':'▶🕯️';
    for(var i=0;i<4;i++){var p=side[i]===0?L:Rr,b=el('button',BT+'height:48px;font-size:15px;background:'+(sel[i]?'#8a6a1a':'#3a3a4a')+';'+(sel[i]?'box-shadow:0 0 10px #ffe9b0;border-color:#ffe9b0;':''),(['🧒','👦','👩','👴'][i])+' '+NAMES[i]+' · '+T4[i],p);
      (function(k){b.onclick=function(){pick(k);};})(i);}
    st.textContent=msg+' זמן שחלף: '+time+' מתוך '+limit+'.';}
  function reset(m){side=[0,0,0,0];lamp=0;time=0;sel=[0,0,0,0];moves=0;paint(m||'בחרו עד שני אנשים בצד עם הנר.');}
  function pick(i){if(g.won)return;if(side[i]!==lamp){C.sfx('bad');paint('הנר בצד השני.');return;}var n=sel.reduce(function(a,b){return a+b;},0);
    if(!sel[i]&&n>=2){C.sfx('bad');paint('הקורה צרה: עד שניים.');return;}sel[i]=sel[i]?0:1;C.sfx('pick');paint('נבחרו '+(n+(sel[i]?1:-1))+'.');}
  go_.onclick=function(){if(g.won)return;var ids=[0,1,2,3].filter(function(i){return sel[i];});if(!ids.length){C.sfx('bad');paint('בחרו מי חוצה.');return;}
    var t=Math.max.apply(null,ids.map(function(i){return T4[i];}));time+=t;ids.forEach(function(i){side[i]=1-lamp;});lamp=1-lamp;sel=[0,0,0,0];moves++;C.sfx('pick');
    if(side.every(function(s){return s===1;})){if(time<=limit){paint('');g.win('כולם עברו בזמן, בעוד '+(limit-time)+' דקות של נר. המחסן פתוח.');}else{paint('הנר כבה לפני שכולם עברו.');}return;}
    if(time>limit){paint('הנר כבה בחושך. התחילו מחדש.');return;}paint('חצו וחלפו '+t+' דקות.');};
  rs.onclick=function(){if(g.won)return;reset('הכול אופס.');};
  g.solve=function(){g.win('כולם עברו.');};
  reset();
});

/* 1. המחסן: קיפוד ישן בסל קש; נושם לאט; לחיצה מכדררת אותו */
(function(){
  var g=grp(-10.5,0,-44.4,.5),i;
  var bs=M(0xb08a4a,.95),sp=M(0x4a3a2a,.9),sk=M(0xc8a888,.8);
  mesh(g,new T.CylinderGeometry(.34,.28,.2,14,1,true),M(0x9a7a3a,.95),0,.1,0).material.side=T.DoubleSide;
  mesh(g,new T.CylinderGeometry(.28,.28,.02,14),bs,0,.02,0);
  var hb=new T.Group();hb.position.y=.2;g.add(hb);
  var body=mesh(hb,new T.SphereGeometry(.2,12,8),sp,0,.06,0);body.scale.set(1.15,.8,1);
  for(i=0;i<16;i++){var a=i*2.4,r=.08+(i%4)*.04;mesh(hb,new T.ConeGeometry(.025,.1,4),sp,Math.cos(a)*r,.13+(i%3)*.03,Math.sin(a)*r*.8,[(i%3)*.3,0,Math.cos(a)*.4]);}
  var hd=mesh(hb,new T.SphereGeometry(.07,8,6),sk,.22,.02,0);mesh(hb,new T.SphereGeometry(.018,6,4),M(0x111111,.5),.29,.02,0);mesh(hb,new T.SphereGeometry(.012,6,4),M(0x111111,.5),.26,.06,.04);
  var k0=0;
  C.items.a105_hedgehog=function(){k0=now()+3500;C.sfx('chat');C.toast('🦔 הקיפוד מתכדרר לכדור קוצים, ומשהו קטן ממלמל מתוכו: "עוד חמש דקות". בסל תקוע פתק: "אל תעירו, חורף".');tone(1300,.08,'triangle',.02);tone(1100,.1,'triangle',.02,.12);};
  hit('a105_hedgehog',-10.5,.35,-44.4,.45);
  ANI.push(function(t){var q=k0>now(),e=q?Math.min(1,(k0-now())/3500*3):0,b=1+Math.sin(t*1.6)*.04;hb.scale.set(1,b,1);hd.scale.setScalar(1-e*.8);hd.position.x=.22-e*.12;hb.rotation.z=q?Math.sin(t*14)*.08*e:0;});
  feat('hedgehog','attic_store');
})();

/* 2. הגניזה: שעון חול גדול על הרצפה; לחיצה הופכת אותו והחול זורם */
(function(){
  var g=grp(7.8,0,-39.0,-.4),i;
  var wd=M(0x6a3e1e,.8),gl=new T.MeshStandardMaterial({color:0xcfe8f0,roughness:.1,transparent:true,opacity:.28,depthWrite:false}),sd=new T.MeshBasicMaterial({color:0xe8c868});
  mesh(g,new T.CylinderGeometry(.22,.24,.05,12),wd,0,.025,0);
  var fl=new T.Group();fl.position.y=.5;g.add(fl);
  mesh(fl,new T.CylinderGeometry(.2,.2,.05,12),wd,0,.45,0);mesh(fl,new T.CylinderGeometry(.2,.2,.05,12),wd,0,-.45,0);
  for(i=0;i<3;i++){var a=i*2.09;mesh(fl,new T.CylinderGeometry(.012,.012,.9,5),wd,Math.cos(a)*.17,0,Math.sin(a)*.17);}
  mesh(fl,new T.CylinderGeometry(.17,.015,.4,12,1,true),gl,0,.22,0).material.side=T.DoubleSide;
  mesh(fl,new T.CylinderGeometry(.015,.17,.4,12,1,true),gl,0,-.22,0).material.side=T.DoubleSide;
  var top=mesh(fl,new T.ConeGeometry(.15,.34,10),sd,0,.22,0);top.rotation.x=PI;
  var bot=mesh(fl,new T.ConeGeometry(.15,.34,10),sd,0,-.4,0);
  var k0=0,flip=0,ph=0;
  C.items.a105_hourglass=function(){k0=now();flip^=1;ph=0;C.sfx('chat');C.toast('⏳ שעון החול הענק מתהפך, והחול מתחיל לזרום. לפי הסימון על הזכוכית, זה בערך רבע שעה של סבלנות.');tone(500,.15,'sine',.02);tone(420,.2,'sine',.02,.2);};
  hit("a105_hourglass",7.8,.6,-39.0,.5);
  var lt=0;
  ANI.push(function(t){var dt=Math.min(.1,t-lt);lt=t;ph=Math.min(1,ph+dt/7);var tgt=flip*PI,q=now()-k0<900;fl.rotation.z+=(tgt-fl.rotation.z)*.14;
    var f=1-ph;top.scale.set(.2+f*.8,Math.max(.02,f),.2+f*.8);top.position.y=.06+f*.16;bot.scale.set(.25+ph*.75,Math.max(.02,ph),.25+ph*.75);bot.position.y=-.57+ph*.17;});
  feat('hourglass','attic_genizah');
})();

/* 3. אולם החנוכה: חור עכבר בשוליים עם פיסת גבינה; לחיצה מוציאה עכבר שמכרסם */


/* 4. הלול: בית ציפור מעץ על הקיר; לחיצה גורמת לציפור להציץ ולצייץ */
(function(){
  var g=grp(-2.6,1.9,-49.2,PI/2);
  var wd=M(0xa06a3a,.85),rf=M(0x8a2a2a,.8),dk=new T.MeshBasicMaterial({color:0x080808}),bl=M(0x4a8ad0,.7),yl=M(0xe8b030,.6);
  mesh(g,new T.BoxGeometry(.3,.34,.2),wd,0,0,.1);
  [-1,1].forEach(function(s){var r=mesh(g,new T.BoxGeometry(.24,.02,.28),rf,s*.11,.2,.1);r.rotation.z=-s*.7;});
  mesh(g,new T.CircleGeometry(.05,12),dk,0,.02,.201);
  mesh(g,new T.CylinderGeometry(.008,.008,.12,4),wd,0,-.08,.23).rotation.z=PI/2;
  var bd=new T.Group();bd.position.set(0,.02,.12);g.add(bd);
  var bb=mesh(bd,new T.SphereGeometry(.045,8,6),bl,0,0,0);bb.scale.set(1,1,1.1);mesh(bd,new T.ConeGeometry(.012,.04,4),yl,0,0,.06).rotation.x=PI/2;
  [-.02,.02].forEach(function(x){mesh(bd,new T.SphereGeometry(.007,5,4),dk,x,.014,.04);});
  var k0=0;
  C.items.a105_birdhouse=function(){k0=now()+3600;C.sfx('chat');C.toast('🐦 ציפור כחולה מוציאה ראש מהחור, מצייצת שלוש פעמים וחוזרת פנימה. על הגג, בכתב קטנטן: "יש מקום לשכנים. רק בלי חתולים".');tone(1800,.07,'sine',.025);tone(2100,.07,'sine',.025,.14);tone(2400,.09,'sine',.025,.28);};
  hit('a105_birdhouse',-2.5,1.9,-49.2,.4);
  ANI.push(function(t){var q=k0>now(),e=q?(k0-now())/3600:0,out=q?Math.min(1,Math.min(e*5,(1-e)*5)):0;bd.position.z=.12+out*.1;bd.position.y=.02+(q?Math.abs(Math.sin(t*12))*.01*out:0);bd.rotation.z=q?Math.sin(t*9)*.25*out:0;});
  feat('birdhouse','attic_loft');
})();
}catch(e){console.warn('r105_attic',e);}
});
