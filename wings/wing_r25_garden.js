/* wing_r25_garden: ריצה 24 - הגן. 2 משחקי חדר חדשים (g_orchard ניים התפוחים, g_stable כדי המים; 50/50 מול הקיים, CASTLE.r25force=true כופה) + 5 עצמים (שובך, ספסל, לוטוס, ממטרה, תרנגול). הכל גלוי רק בגן; אנימציה רק בגן. */
addWing('r25_garden', function(C){
try{
var T=C.THREE,PI=Math.PI,inG=false,hits=[],gt=0;
var grp=new T.Group();grp.visible=false;C.scene.add(grp);
var MC={};function M(c,r){var k=c+'_'+r;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:c,roughness:r==null?.85:r}));}
function mesh(par,geo,mat,x,y,z){var m=new T.Mesh(geo,mat);m.position.set(x,y,z);par.add(m);return m;}
var GB=new T.BoxGeometry(1,1,1),GS=new T.SphereGeometry(1,8,6),GC8=new T.CylinderGeometry(1,1,1,8),GCN=new T.ConeGeometry(1,1,8);
function Bx(par,w,h,d,mat,x,y,z){var m=mesh(par,GB,mat,x,y,z);m.scale.set(w,h,d);return m;}
function El(par,rx,ry,rz,mat,x,y,z){var m=mesh(par,GS,mat,x,y,z);m.scale.set(rx,ry,rz);return m;}
function Cy(par,rt,h,mat,x,y,z){var m=mesh(par,GC8,mat,x,y,z);m.scale.set(rt,h,rt);return m;}
function Cn(par,r,h,mat,x,y,z){var m=mesh(par,GCN,mat,x,y,z);m.scale.set(r,h,r);return m;}
function G(x,y,z,ry){var g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry||0;grp.add(g);return g;}
function hit(name,x,y,z,r){var h=C.mkHit(name,x,y,z,r);h.visible=false;hits.push(h);return h;}
function anim(f){C.winAnim.push(function(t){gt=t;if(inG)f(t);});}
var AC=null;
function tone(f,d,type,v,delay){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),n=AC.createGain(),t0=AC.currentTime+(delay||0);o.type=type||'sine';o.frequency.value=f;n.gain.setValueAtTime(v||.06,t0);n.gain.exponentialRampToValueAtTime(.0005,t0+d);o.connect(n);n.connect(AC.destination);o.start(t0);o.stop(t0+d+.02);}catch(e){}}
var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
trk.onBeforeRender=function(rd,sc,cam){var on=cam.position.x>12.8&&cam.position.z>-12&&cam.position.z<37;if(on!==inG){inG=on;grp.visible=on;hits.forEach(function(h){h.visible=on;});}};
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function head(box,title,sub){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;text-align:center;margin:4px 0',title,box);el('div','font-size:14px;opacity:.85;text-align:center;margin-bottom:8px;line-height:1.4',sub,box);return el('div','text-align:center;font-size:15px;min-height:22px;margin:6px 0',null,box);}
var BT='border-radius:14px;border:2px solid rgba(255,255,255,.3);color:#fff;cursor:pointer;touch-action:manipulation;padding:0;';
function F24(key,room){C.feat=C.feat||{};C.feat['garden_r25_'+key]=room;C.feats=C.feats||[];C.feats.push('r25:garden-'+key);}
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);});}last=g;
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);});done(why);};
    if(old&&!old.isR24&&!C.r25force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  nf.roomId=id;nf.isR24=true;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=nf;F24('game_'+key,id);
}

/* 1. g_orchard: "ניים התפוחים" - 16 תפוחים על הענף. כל תור לוקחים 1-3. מי שלוקח את התפוח האחרון מפסיד. הגנן עונה אחרי כל מהלך */
variant('g_orchard','applenim',function(box,g){
  var rem=16,info=head(box,'🍎 תפוחי הפרדס','יש 16 תפוחים על הענף. בכל תור לוקחים 1, 2 או 3 תפוחים, ואז תור הגנן. מי שנאלץ לקחת את התפוח האחרון מפסיד.');
  var row=el('div','font-size:22px;text-align:center;line-height:1.5;margin:8px 4px;min-height:70px',null,box),bar=el('div','display:flex;gap:8px;justify-content:center;direction:ltr;margin:8px 0',null,box),bts=[],busy=false;
  function paint(){row.textContent=rem>0?new Array(rem+1).join('🍎'):'🌿';info.textContent='נשארו '+rem+' תפוחים';}
  function reset(m){rem=16;busy=false;paint();if(m)info.textContent=m;}
  function gard(sync){var c=(rem-1)%4;if(c<1)c=1;if(c>rem)c=rem;rem-=c;paint();C.sfx('pick');if(rem===0)g.win('הגנן נאלץ לקחת את התפוח האחרון והשאיר לכם את הענף. הדחליל מחא כפיים בשקט.');else busy=false;}
  function pick(k,sync){if(g.won||busy)return;if(k>rem){C.sfx('bad');return;}rem-=k;C.sfx('pick');paint();
    if(rem===0){C.sfx('bad');busy=true;g.tm.push(setTimeout(function(){reset('לקחתם את התפוח האחרון. מתחילים מחדש, רמז: השאירו מספר שמתחלק ב-4 ועוד אחד.');},700));return;}
    busy=true;if(sync)gard();else g.tm.push(setTimeout(gard,600));}
  [1,2,3].forEach(function(k){var b=el('button',BT+'width:70px;height:48px;font-size:15px;background:#8a2a20','קחו '+k,bar);bts.push(b);b.onclick=function(){pick(k);};});
  paint();
  g.solve=function(){var n=0;while(!g.won&&n++<20){busy=false;var k=(rem-1)%4;if(k<1)k=1;pick(k,true);}};
});

/* 2. g_stable: "שקתות הסוסים" - שתי שקתות בנפחים שונים ובאר. מודדים בדיוק כמות מים נתונה באחת השקתות (מילוי, ריקון, מזיגה) */
variant('g_stable','troughs',function(box,g){
  var P=[[3,5,4],[5,7,6],[4,7,5]][Math.floor(Math.random()*3)],cap=[P[0],P[1]],T0=P[2],lv=[0,0];
  var info=head(box,'🪣 שקתות הסוסים','יש שקתות בנפח '+cap[0]+' ו-'+cap[1]+' ליטר ובאר שופעת. הכניסו בדיוק '+T0+' ליטר לאחת מהשקתות. אין סימוני מדידה.');
  var vw=el('div','display:flex;gap:18px;justify-content:center;margin:8px 0;direction:ltr',null,box),vs=[];
  [0,1].forEach(function(i){var c=el('div','width:90px;text-align:center',null,vw);var t=el('div','height:'+(cap[i]*20)+'px;border:3px solid #cfae7a;border-top:none;border-radius:0 0 12px 12px;position:relative;overflow:hidden;background:#2a1c10;margin:0 auto;width:70px',null,c),w=el('div','position:absolute;bottom:0;left:0;right:0;background:#3a8ad8',null,t);var l=el('div','font-size:13px;margin-top:4px',null,c);vs.push([w,l,t]);});
  var bar=el('div','display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:8px 0;direction:rtl',null,box),bts=[];
  var ACT=[['מלאו א','f0'],['מלאו ב','f1'],['רוקנו א','e0'],['רוקנו ב','e1'],['מזגו א לב','p01'],['מזגו ב לא','p10']];
  function ap(s,a){var l=s.slice(),k=a[0],i=+a[1];if(k==='f')l[i]=cap[i];else if(k==='e')l[i]=0;else{var j=+a[2],m=Math.min(l[i],cap[j]-l[j]);l[i]-=m;l[j]+=m;}return l;}
  function paint(){[0,1].forEach(function(i){vs[i][0].style.height=(lv[i]/cap[i]*100)+'%';vs[i][1].textContent=(i?'ב':'א')+' ('+cap[i]+' ל׳): '+lv[i];});}
  function act(a){if(g.won)return;lv=ap(lv,a);C.sfx('pick');paint();if(lv[0]===T0||lv[1]===T0)g.tm.push(setTimeout(function(){g.win('בדיוק '+T0+' ליטר! הסוסים שותים בהנאה ומתיזים עליכם קצת מים.');},300));}
  ACT.forEach(function(a){var b=el('button',BT+'height:44px;font-size:13px;background:#2a5a7a',a[0],bar);bts.push(b);b.onclick=function(){act(a[1]);};});
  paint();
  g.solve=function(){var q=[[lv,[]]],seen={};seen[lv.join()]=1;while(q.length){var n=q.shift();if(n[0][0]===T0||n[0][1]===T0){n[1].forEach(function(k){bts[k].click();});return;}ACT.forEach(function(a,k){var s=ap(n[0],a[1]),key=s.join();if(!seen[key]){seen[key]=1;q.push([s,n[1].concat(k)]);}});}};
});

/* 3. g_court: שובך יונים על עמוד; לחיצה: היונים מתעופפות ונוחתות */
(function(){
  var X=23.0,Z=11.2,g=G(X,0,Z,-2.4),wd=M(0x9a6a40,.85),rf=M(0x8a2a20,.8),wh=M(0xe8e8e4,.7),gy=M(0x8a8f98,.7),dk=M(0x222222,.6),bk=M(0xe8a030,.6);
  Cy(g,.06,1.5,wd,0,.75,0);Bx(g,.5,.4,.4,wd,0,1.7,0);Cn(g,.4,.3,rf,0,2.05,0).rotation.y=PI/4;
  Cy(g,.07,.01,dk,0,1.7,.201).rotation.x=PI/2;Bx(g,.6,.04,.25,wd,0,1.46,.2);
  var doves=[-.18,0,.18].map(function(x,i){var d=new T.Group();d.position.set(x,1.5,.2);g.add(d);El(d,.05,.04,.03,i==1?gy:wh,0,.05,0);El(d,.025,.025,.025,i==1?gy:wh,.045,.1,0);Bx(d,.02,.01,.01,bk,.075,.1,0);var w=Bx(d,.06,.01,.04,wh,-.01,.07,.035);d.userData.w=w;return d;});
  var k0=0;
  C.items.g25_dovecote=function(){k0=gt+3;C.sfx('chat');C.toast('🕊️ היונים מתעופפות מהשובך, עושות סיבוב ונוחתות חזרה. אחת השאירה "מתנה" על הדלת.');tone(800,.06,'triangle',.03);tone(1000,.06,'triangle',.03,.1);tone(900,.08,'triangle',.03,.2);};
  hit('g25_dovecote',X,1.5,Z,.55);
  anim(function(t){var q=(k0-t)/3,fl=q>0,u=1-q;doves.forEach(function(d,i){if(fl){var a=u*PI*2+i*2.1,r=u<.85?.6:.6*(1-u)/.15;d.position.set(Math.cos(a)*r,1.5+Math.sin(u*PI)*.9,.2+Math.sin(a)*r);d.rotation.y=-a;d.userData.w.rotation.x=Math.sin(t*25+i)*.8;}else{d.position.set(-.18+i*.18,1.5,.2);d.rotation.y=0;d.userData.w.rotation.x=0;d.rotation.z=Math.sin(t*2+i*2)*.05;}});});
  F24('dovecote','g_court');
})();

/* 4. g_rose: ספסל גן עם ספר פתוח ופרפר; לחיצה: הפרפר נוחת על הספר */
(function(){
  var X=22.6,Z=-3.2,g=G(X,0,Z,-PI/2),wd=M(0x8a5a30,.85),mt=M(0x333338,.5,.5),pg=M(0xf2ead2,.9),cv=M(0x2a4a8a,.7),w1=M(0xf08020,.6),w2=M(0x222222,.6);
  Bx(g,1.2,.05,.4,wd,0,.45,0);Bx(g,1.2,.4,.04,wd,0,.7,-.2).rotation.x=-.15;Bx(g,.05,.45,.4,mt,-.55,.22,0);Bx(g,.05,.45,.4,mt,.55,.22,0);
  Bx(g,.2,.02,.15,cv,.1,.5,0);Bx(g,.09,.015,.13,pg,.055,.52,0);Bx(g,.09,.015,.13,pg,.145,.52,0);
  var bf=new T.Group();g.add(bf);var wa=Bx(bf,.05,.005,.04,w1,.03,0,0),wb=Bx(bf,.05,.005,.04,w1,-.03,0,0);Bx(bf,.01,.01,.04,w2,0,0,0);
  var k0=0;
  C.items.g25_bench=function(){k0=gt+4;C.sfx('pick');C.toast('🦋 הפרפר נוחת על הספר הפתוח. כתוב שם: "פרק שלישי: איך לא להתעסק עם הדבורים".');tone(880,.1,'sine',.025);tone(1100,.12,'sine',.025,.15);};
  hit('g25_bench',X,.6,Z,.8);
  anim(function(t){var q=k0>t,fl=Math.sin(t*(q?3:14))*.9;if(q&&k0-t<3)bf.position.set(.1,.54,0),bf.rotation.y=0;else{var a=t*.7;bf.position.set(Math.cos(a)*.5,.9+Math.sin(t*1.7)*.15,Math.sin(a)*.3);bf.rotation.y=-a;}wa.rotation.z=(q&&k0-t<3?Math.sin(t*2)*.2:fl);wb.rotation.z=-wa.rotation.z;});
  F24('bench','g_rose');
})();

/* 5. g_pond: עלי לוטוס ופרח מים; לחיצה: צפרדע קופצת מעלה אל עלה */
(function(){
  var X=40.6,Z=-2.2,g=G(X,.05,Z,0),lf=M(0x2f8a3a,.7),pk=M(0xf4a0c0,.6),yl=M(0xf0d040,.6),fr=M(0x58b030,.6),dk=M(0x111111,.5);
  var pads=[[0,0,.3],[.7,.4,.24],[-.6,.5,.2]].map(function(p){var m=Cy(g,p[2],.02,lf,p[0],.02,p[1]);return m;});
  var lot=new T.Group();lot.position.set(0,.04,0);g.add(lot);for(var i=0;i<6;i++){var a=i*PI/3,pt=El(lot,.04,.07,.015,pk,Math.cos(a)*.05,.06,Math.sin(a)*.05);pt.rotation.set(0,-a,.8);}El(lot,.025,.025,.025,yl,0,.04,0);
  var f=new T.Group();f.position.set(.7,.05,.4);g.add(f);El(f,.06,.04,.07,fr,0,.04,0);El(f,.02,.02,.02,dk,.03,.09,.04);El(f,.02,.02,.02,dk,-.03,.09,.04);
  var k0=0;
  C.items.g25_lotus=function(){k0=gt+1.6;C.sfx('chat');C.toast('🐸 הצפרדע קופצת מעלה לעלה והודיעה: "קוואק". אנחנו יודעים, זה לא הקול שלה. היא מתאמנת.');tone(180,.08,'square',.03);tone(260,.1,'square',.03,.4);};
  hit('g25_lotus',X,.2,Z,.7);
  anim(function(t){var q=(k0-t)/1.6;pads.forEach(function(p,i){p.position.y=.02+Math.sin(t*1.1+i*2)*.008;});lot.rotation.y=t*.1;if(q>0){var u=1-q,j=u<.5?u*2:(u-.5)*2,seg=u<.5?0:1,x0=seg?-.6:.7,z0=seg?.5:.4,x1=seg?0:-.6,z1=seg?0:.5;if(!seg){x1=0;z1=0;}f.position.set(x0+(x1-x0)*j,.05+Math.sin(j*PI)*.3,z0+(z1-z0)*j);}else f.position.set(.7,.05+Math.sin(t*3)*.004,.4);});
  F24('lotus','g_pond');
})();

/* 6. g_green: ממטרה מסתובבת עם טיפות; לחיצה: מסתובבת מהר ומתיזה */
(function(){
  var X=20.8,Z=29.0,g=G(X,0,Z,0),mt=M(0x778088,.4,.6),dp=new T.MeshBasicMaterial({color:0x8ac8ff,transparent:true,opacity:.7,depthWrite:false}),gr=M(0x4a9a3a,.9);
  El(g,.5,.012,.5,gr,0,.01,0);Cy(g,.03,.2,mt,0,.1,0);var hd=new T.Group();hd.position.y=.22;g.add(hd);Bx(hd,.2,.02,.02,mt,0,0,0);
  var ds=[];for(var i=0;i<10;i++){var d=mesh(hd,GS,dp,0,0,0);d.scale.setScalar(.012);ds.push(d);}
  var k0=0,ang=0;
  C.items.g25_sprinkler=function(){k0=gt+3;C.sfx('pick');C.toast('💦 הממטרה מסתובבת בטירוף ומרטיבה את כל מי שעומד קרוב. הגנן קורא מרחוק: "זה בכוונה!"');tone(1200,.05,'triangle',.02);tone(1400,.05,'triangle',.02,.08);tone(1600,.05,'triangle',.02,.16);};
  hit('g25_sprinkler',X,.3,Z,.5);
  var lt=0;
  anim(function(t){var dt=Math.min(.1,t-lt);lt=t;var q=k0>t,sp=q?9:2.2;ang+=dt*sp;hd.rotation.y=ang;ds.forEach(function(d,i){var f=(t*(q?1.4:.8)+i/10)%1,r=f*(q?.9:.6);d.position.set(r,Math.sin(f*PI)*(q?.4:.25),0);});});
  F24('sprinkler','g_green');
})();

/* 7. g_stable: תרנגול על ערימת שחת; לחיצה: קוקוריקו */
(function(){
  var X=42.3,Z=31.8,g=G(X,0,Z,-2.4),hy=M(0xd8b848,.95),rd=M(0xc82a20,.7),bd=M(0xa85a28,.8),gn=M(0x2a6a4a,.7),or=M(0xf0a020,.6),dk=M(0x111111,.5);
  var h=El(g,.5,.28,.45,hy,0,.2,0);for(var i=0;i<5;i++){var s=Bx(g,.02,.3,.02,hy,-.3+i*.15,.45,.1-i*.05);s.rotation.z=(i-2)*.25;}
  var r=new T.Group();r.position.set(0,.5,0);g.add(r);El(r,.11,.1,.08,bd,0,0,0);Bx(r,.07,.12,.03,gn,-.1,.04,0).rotation.z=.5;
  var hd=new T.Group();hd.position.set(.09,.1,0);r.add(hd);El(hd,.045,.05,.04,bd,0,.04,0);Bx(hd,.04,.04,.01,rd,0,.1,0);Cn(hd,.015,.04,or,.05,.04,0).rotation.z=-PI/2;El(hd,.01,.01,.01,dk,.03,.06,.03);El(hd,.01,.01,.01,dk,.03,.06,-.03);Bx(hd,.02,.03,.01,rd,.04,-.01,0);
  var k0=0;
  C.items.g25_rooster=function(){k0=gt+2.4;C.sfx('chat');C.toast('🐓 קוקוריקו! התרנגול מכריז על שחר בשלוש אחר הצהריים. כל הסוסים מתהפכים לצד השני.');tone(500,.15,'sawtooth',.04);tone(700,.12,'sawtooth',.04,.2);tone(900,.3,'sawtooth',.04,.4);};
  hit('g25_rooster',X,.7,Z,.45);
  anim(function(t){var q=(k0-t)/2.4;if(q>0){var u=1-q,c=u>.15&&u<.8;hd.rotation.z=c?.9:0;r.position.y=.5+(c?Math.sin(t*30)*.01:0);}else{hd.rotation.z=Math.max(0,Math.sin(t*3.2))>.9?-.15:0;hd.rotation.y=Math.sin(t*.7)*.3;r.position.y=.5;}});
  F24('rooster','g_stable');
})();
}catch(e){console.warn('r25_garden',e);}
});
