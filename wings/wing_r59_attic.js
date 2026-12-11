/* wing_r59_attic: ריצה 59. 2 משחקים (קוד הנוצות attic_loft, לוחות המדרגה attic_stairs) + 4 עצמים (מברק בכניסה, קליידוסקופ במצפה, חילזון בלול, קוף מתופף במרכז). 50/50 מול הקיים, CASTLE.r59force כופה, CASTLE.r59games[id]. */
addWing('r59_attic', function(C){
try{
var T=C.THREE,FY=7.2,PI=Math.PI;
C.feat=C.feat||[];
function reg(k,room){C.feat['attic_r59_'+k]=room;}
var G=new T.Group();G.position.set(0,FY,0);C.scene.add(G);G.visible=false;G.userData.r59=1;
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
function feat(k,room){reg(k,room);C.feats=C.feats||[];C.feats.push('r59:attic-'+k);}
function game(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var f=function(box,done){if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}
    var g=last={dead:false,won:false,tm:[]};
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r59force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  f.roomId=id;f.isR24=true;f.isR59=true;f.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=f;(C.r59games=C.r59games||{})[id]=f;C.feats=C.feats||[];C.feats.push('r59:attic:'+key);reg(key,id);
}



/* משחק 1. הלול: "קוד הנוצות" - מסטרמיינד: ארבע נוצות בחמישה צבעים (צבע יכול לחזור), עשרה ניסיונות */
game('attic_loft','game_feather-code',function(box,g){
  var COL=['#d9459a','#e6b422','#3aa655','#3a84d9','#9b59b6'],NM=['אדום','צהוב','ירוק','כחול','סגול'],P=4,MAX=10;
  var sec=[],cur=[0,0,0,0],hist=[],tries=0,i;
  for(i=0;i<P;i++)sec.push(Math.floor(Math.random()*5));
  head(box,'🪶 קוד הנוצות','ביונים מסתתרות ארבע נוצות בסדר סודי. לחצו על נוצה כדי להחליף צבע, ואז על "בדיקה". ● = צבע נכון במקום הנכון, ○ = צבע נכון במקום אחר. יש עשרה ניסיונות, ואם נגמרו מתחילים מחדש.');
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:22px;direction:rtl',null,box);
  var hb=el('div','direction:ltr;margin:6px auto;max-width:300px;max-height:150px;overflow:auto',null,box);
  var rw=el('div','display:flex;gap:8px;justify-content:center;direction:ltr;margin:8px 0',null,box),bs=[];
  for(i=0;i<P;i++)(function(i){var b=el('button',BT+'width:56px;height:56px;font-size:24px',null,rw);b.onclick=function(){if(g.won)return;cur[i]=(cur[i]+1)%5;C.sfx('pick');paint();};bs.push(b);})(i);
  var ck=el('button',BT+'display:block;margin:6px auto;min-width:140px;height:52px;background:#7a5a1e;font-size:17px','בדיקה',box);
  function paint(){for(var k=0;k<P;k++){bs[k].style.background=COL[cur[k]];bs[k].textContent='🪶';bs[k].setAttribute('aria-label',NM[cur[k]]);}}
  function score(a){var ex=0,co=0,cs=[0,0,0,0,0],cg=[0,0,0,0,0],k;for(k=0;k<P;k++){if(a[k]===sec[k])ex++;else{cs[sec[k]]++;cg[a[k]]++;}}for(k=0;k<5;k++)co+=Math.min(cs[k],cg[k]);return [ex,co];}
  function check(){if(g.won)return;var sc=score(cur),row=el('div','display:flex;gap:6px;align-items:center;justify-content:center;margin:3px 0',null,hb),k;
    for(k=0;k<P;k++)el('span','display:inline-block;width:22px;height:22px;border-radius:50%;background:'+COL[cur[k]],null,row);
    el('span','font-size:18px;min-width:90px;text-align:left;letter-spacing:2px',new Array(sc[0]+1).join('●')+new Array(sc[1]+1).join('○'),row);
    hb.scrollTop=9999;tries++;C.sfx('pick');
    if(sc[0]===P){g.win('הנוצות לפי הסדר הנכון. היונים התיישבו שוב על המוט, מסודרות ומרוצות.');return;}
    if(tries>=MAX){st.textContent='הניסיונות נגמרו. הנוצות התערבבו מחדש, נסו שוב.';hb.textContent='';tries=0;sec=[];for(k=0;k<P;k++)sec.push(Math.floor(Math.random()*5));}
    else st.textContent='נותרו '+(MAX-tries)+' ניסיונות.';}
  ck.onclick=check;
  g.solve=function(){cur=sec.slice();paint();check();};
  paint();
});

/* משחק 2. המדרגות: "לוחות המדרגה" - חמישה לוחות מדרגה (1-8) במסגרת 3x3 עם חור אחד; מחליקים לסדר עולה */
game('attic_stairs','game_stair-slide',function(box,g){
  var N=3,v=[1,2,3,4,5,6,7,8,0],z=8,pv=-1,i,m=0;
  function nb(p){var r=Math.floor(p/N),c=p%N,o=[];if(r>0)o.push(p-N);if(r<N-1)o.push(p+N);if(c>0)o.push(p-1);if(c<N-1)o.push(p+1);return o;}
  while(m<90||solved()){var o=nb(z).filter(function(q){return q!==pv;}),q=o[Math.floor(Math.random()*o.length)];v[z]=v[q];v[q]=0;pv=z;z=q;m++;}
  function solved(){for(var k=0;k<8;k++)if(v[k]!==k+1)return false;return true;}
  head(box,'🪜 לוחות המדרגה','לוחות המדרגה התערבבו על הפיגום. החליקו לוח אל החור הריק כדי לסדר אותם בסדר עולה מ-1 עד 8, כשהחור הריק בפינה הימנית התחתונה.');
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:22px;direction:rtl',null,box),mv=0;
  var gr=el('div','display:grid;grid-template-columns:repeat(3,64px);gap:4px;justify-content:center;direction:ltr;margin:8px 0',null,box),cs=[];
  for(i=0;i<9;i++)(function(i){var b=el('button',BT+'width:64px;height:64px;font-size:26px;font-weight:bold',null,gr);b.onclick=function(){tap(i);};cs.push(b);})(i);
  function paint(){for(var k=0;k<9;k++){cs[k].textContent=v[k]?String(v[k]):'';cs[k].style.background=v[k]?(v[k]===k+1?'#6a4a22':'#4a3418'):'transparent';cs[k].style.borderColor=v[k]?'rgba(255,233,176,.5)':'rgba(255,255,255,.08)';}}
  function tap(p){if(g.won||!v[p])return;var h=v.indexOf(0);if(nb(p).indexOf(h)<0)return;v[h]=v[p];v[p]=0;mv++;C.sfx('pick');paint();st.textContent='מהלכים: '+mv;if(solved())g.win('כל הלוחות במקומם והמדרגות חזרו להיות מדרגות. אפשר לעלות בלי להתפלל.');}
  g.solve=function(){v=[1,2,3,4,5,6,7,8,0];paint();g.win('המדרגות מסודרות.');};
  paint();
});

/* 1. הכניסה: מברק ישן עם מפתח, נורה מהבהבת בקוד מורס ולחיצה משדרת */
(function(){
  var g=grp(-1.85,0,-39.35,PI);
  mesh(g,new T.BoxGeometry(.7,.04,.45),M(0x5a3a1e,.85),0,.55,0);
  [[-.3,-.18],[.3,-.18],[-.3,.18],[.3,.18]].forEach(function(p){mesh(g,new T.BoxGeometry(.04,.55,.04),M(0x3a2410,.85),p[0],.275,p[1]);});
  mesh(g,new T.BoxGeometry(.3,.05,.2),M(0x2a1a0e,.7),-.12,.595,0);
  mesh(g,new T.CylinderGeometry(.015,.015,.06,6),M(0xb08a30,.3,.8),.0,.64,0);
  var lv=new T.Group();lv.position.set(-.12,.67,0);g.add(lv);
  mesh(lv,new T.BoxGeometry(.2,.015,.025),M(0xb08a30,.3,.8),.07,0,0);mesh(lv,new T.SphereGeometry(.03,8,6),M(0x1a1a1a,.5),.17,.02,0);
  mesh(g,new T.CylinderGeometry(.01,.01,.04,6),M(0xb08a30,.3,.8),-.12,.64,0);
  var bm=new T.MeshBasicMaterial({color:0x4a3a1a});
  mesh(g,new T.CylinderGeometry(.03,.04,.05,8),M(0x333333,.5,.5),.2,.595+.025,.05);mesh(g,new T.SphereGeometry(.045,10,8),bm,.2,.69,.05);
  var k0=0,PAT=[.36,.12,.12,.12,.36,.12,.12,.36,.12,.12,.12,.12,.12,.36,.36,.36],TOTP=0,i;
  for(i=0;i<PAT.length;i++)TOTP+=PAT[i];
  C.items.a59_telegraph=function(){k0=now()+TOTP*1000;C.sfx('chat');C.toast('📟 המברק מקיש הודעה ארוכה במורס. מישהו תרגם אותה: "עדיין מחכים לתשובה מהמשרד של 1952".');var t=0;for(var j=0;j<PAT.length;j+=2){tone(700,PAT[j],'square',.015,t);t+=PAT[j]+PAT[j+1];}};
  hit('a59_telegraph',-1.85,.7,-39.35,.5);
  ANI.push(function(t){var e=k0?TOTP-(k0-now())/1000:-1,on=false,a=0;
    if(k0&&e>TOTP+.3)k0=0;
    if(e>=0&&e<TOTP){for(i=0;i<PAT.length;i++){if(e<a+PAT[i]){on=(i%2===0);break;}a+=PAT[i];}}
    lv.rotation.z=on?-.12:0;bm.color.setHex(on?0xffe27a:(k0?0x6a5420:0x4a3a1a));});
  feat('telegraph','attic_hall');
})();

/* 2. המצפה: קליידוסקופ פליז על חצובה, הגביש בקצהו מסתובב וצבעיו משתנים */
(function(){
  var g=grp(8.0,0,-42.85,PI/2);
  var br=M(0xb08a30,.3,.8);
  [[-.2,.12],[.2,.12],[0,-.2]].forEach(function(p){var l=mesh(g,new T.CylinderGeometry(.012,.015,.95,5),M(0x3a2410,.8),p[0]*.5,.45,p[1]*.5);l.rotation.z=-p[0]*1.1;l.rotation.x=p[1]*1.1;});
  var tb=new T.Group();tb.position.set(0,.98,0);tb.rotation.x=-.25;g.add(tb);
  var t1=mesh(tb,new T.CylinderGeometry(.06,.06,.6,12),br,0,0,0);t1.rotation.x=PI/2;
  var t2=mesh(tb,new T.CylinderGeometry(.075,.075,.08,12),M(0x7a2020,.5),0,0,-.31);t2.rotation.x=PI/2;
  var t3=mesh(tb,new T.CylinderGeometry(.04,.04,.06,10),M(0x222222,.5),0,0,.32);t3.rotation.x=PI/2;
  var cm=new T.MeshBasicMaterial({color:0xff66aa,side:T.DoubleSide});
  var cr=new T.Mesh(new T.CircleGeometry(.055,6),cm);cr.position.set(0,0,-.355);cr.rotation.y=PI;tb.add(cr);
  var cr2=new T.Mesh(new T.CircleGeometry(.03,3),new T.MeshBasicMaterial({color:0xffffff,side:T.DoubleSide}));cr2.position.set(0,0,-.359);cr2.rotation.y=PI;tb.add(cr2);
  var k0=0;
  C.items.a59_kaleido=function(){k0=now()+3200;C.sfx('chat');C.toast('🔮 מבעד לקליידוסקופ: משושה ורוד, אחר כך כחול, אחר כך שוב ורוד. לפי כל הסימנים מישהו שכח שם כפתור אדום.');tone(660,.15,'sine',.02);tone(880,.2,'sine',.02,.18);};
  hit("a59_kaleido",8.0,1.0,-42.85,.4);
  ANI.push(function(t){var q=k0>now()?1:0;cr.rotation.z=t*(.4+q*3);cr2.rotation.z=-t*(.9+q*4);cm.color.setHSL((t*(.05+q*.4))%1,.8,.6);});
  feat('kaleido','attic_obs');
})();

/* 3. הלול: עציץ עם חילזון שזוחל לאט סביב השפה; לחיצה מכווצת אותו לתוך הקונכייה */
(function(){
  var g=grp(2.2,0,-48.55,0);g.scale.setScalar(.85);
  mesh(g,new T.CylinderGeometry(.27,.2,.38,14),M(0xb5603a,.8),0,.19,0);mesh(g,new T.CylinderGeometry(.29,.29,.05,14),M(0xa5592f,.8),0,.4,0);
  mesh(g,new T.CylinderGeometry(.24,.24,.02,14),M(0x3a2a1a,1),0,.41,0);
  var lf=M(0x3f8a3a,.7);
  for(var i=0;i<7;i++){var a=i/7*PI*2,l=mesh(g,new T.ConeGeometry(.07,.4,5),lf,Math.cos(a)*.1,.62,Math.sin(a)*.1);l.rotation.z=-Math.cos(a)*.35;l.rotation.x=Math.sin(a)*.35;}
  var sn=new T.Group();g.add(sn);
  var sk=M(0xb8a888,.7),sh=M(0x8a5a2a,.6);
  var bd=mesh(sn,new T.SphereGeometry(.05,8,6),sk,0,.03,0);bd.scale.set(2.2,.5,.8);
  var hd=mesh(sn,new T.SphereGeometry(.03,8,6),sk,.1,.04,0);
  var e1=mesh(sn,new T.CylinderGeometry(.004,.004,.06,4),sk,.125,.08,.012),e2=mesh(sn,new T.CylinderGeometry(.004,.004,.06,4),sk,.125,.08,-.012);
  var shl=new T.Group();sn.add(shl);var s1=mesh(shl,new T.SphereGeometry(.055,10,8),sh,-.02,.1,0);var s2=mesh(shl,new T.TorusGeometry(.03,.008,5,10),M(0x5a3a1a,.7),-.02,.1,.05);
  var k0=0;
  C.items.a59_snail=function(){k0=now()+3000;C.sfx('chat');C.toast('🐌 החילזון התכווץ לקונכייה והשאיר פתק על העציץ: "אני לא ממהר, אבל אני גם לא בורח". בעוד שעה הוא יגיע לצד השני.');tone(300,.2,'sine',.02);};
  hit('a59_snail',2.2,.5,-48.55,.35);
  ANI.push(function(t){var a=t*.12,sq=k0>now()?1:0;sn.position.set(Math.cos(a)*.26,.42,Math.sin(a)*.26);sn.rotation.y=-a-PI/2;
    var sc=sq?.5:1;hd.scale.setScalar(sq?.3:1);bd.scale.x=sq?1.2:2.2+Math.sin(t*1.5)*.15;e1.visible=e2.visible=!sq;e1.rotation.z=Math.sin(t*2)*.3;e2.rotation.z=Math.sin(t*2+1)*.3;});
  feat('snail','attic_loft');
})();

/* 4. האולם: קוף צעצוע מתופף עם מצלתיים על שרפרף, נוקש בלחיצה */
(function(){
  var g=grp(2.0,0,-43.25,-PI/2);
  mesh(g,new T.CylinderGeometry(.22,.22,.04,10),M(0x5a3a1e,.8),0,.4,0);
  [[-.14,-.14],[.14,-.14],[-.14,.14],[.14,.14]].forEach(function(p){mesh(g,new T.CylinderGeometry(.018,.018,.4,5),M(0x4a2a10,.8),p[0],.2,p[1]);});
  var br=M(0x7a4a22,.9),tn=M(0xd9b98a,.9),rd=M(0xb02a2a,.6);
  var mk=new T.Group();mk.position.set(0,.42,0);g.add(mk);
  var body=mesh(mk,new T.SphereGeometry(.09,10,8),br,0,.12,0);body.scale.set(1,1.2,.9);
  mesh(mk,new T.SphereGeometry(.08,10,8),rd,0,.1,.03).scale.set(1.05,.7,.9);
  var hd=mesh(mk,new T.SphereGeometry(.07,10,8),br,0,.3,0);mesh(mk,new T.SphereGeometry(.045,8,6),tn,0,.29,.04);
  mesh(mk,new T.SphereGeometry(.025,6,5),br,-.075,.31,0);mesh(mk,new T.SphereGeometry(.025,6,5),br,.075,.31,0);
  mesh(mk,new T.SphereGeometry(.01,6,4),M(0x111111,.3),-.025,.32,.06);mesh(mk,new T.SphereGeometry(.01,6,4),M(0x111111,.3),.025,.32,.06);
  var gd=M(0xd4aa2a,.25,.8);
  function arm(sx){var a=new T.Group();a.position.set(sx*.1,.2,.02);mk.add(a);var u=mesh(a,new T.CylinderGeometry(.016,.016,.14,5),br,0,-.06,.04);u.rotation.x=-.8;var c=mesh(a,new T.CylinderGeometry(.06,.06,.008,12),gd,sx*.02,-.1,.1);c.rotation.z=PI/2;return a;}
  var aL=arm(-1),aR=arm(1);
  mesh(mk,new T.CylinderGeometry(.018,.018,.2,5),br,.0,.03,-.08).rotation.x=.6;
  var k0=0;
  C.items.a59_monkey=function(){k0=now()+3000;C.sfx('chat');C.toast('🐒 הקוף מצטלצל בהתלהבות, מקבל חצי הצגה ונעצר בבום. על הגב כתוב "מפתח לא כלול", ואין שם שום מפתח.');for(var i=0;i<10;i++)tone(i%2?1800:1500,.05,'square',.012,i*.14);};
  hit('a59_monkey',2.0,.7,-43.25,.4);
  ANI.push(function(t){var q=k0>now(),w=q?Math.sin(t*22):0;aL.rotation.y=q?(w+1)*.35:0;aR.rotation.y=q?-(w+1)*.35:0;hd.rotation.z=q?Math.sin(t*11)*.2:Math.sin(t*1.3)*.05;mk.position.y=.42+(q?Math.abs(w)*.012:0);});
  feat('monkey','attic_main');
})();
}catch(e){console.warn('r59_attic',e);}
});
