/* wing_run4_garden: ריצה 4, גן וחצר. 8 תוספות: חנוכייה (חידה), גחליליות, עציצי זרעים (חידה), ארנבון, קיפוד, אווזים, ציפור באמבט, ושלט. */
addWing('run4_garden',function(C){
var T=C.THREE,S=C.scene,PI=Math.PI;
if(!C.feat)C.feat={};
function reg(k,room){C.feat['garden_r4_'+k]=room;(C.feats=C.feats||[]).push('run4:garden-'+k);}
function inv(){C.me.inv=C.me.inv||{};return C.me.inv;}
function reward(flag,pts,msg){var iv=inv();if(!iv[flag]){iv[flag]=1;C.me.pts=(C.me.pts||0)+pts;C.saveMe();C.refreshAll();C.toast(msg+' +'+pts+' נק׳');C.sfx('ok');return true;}return false;}
function bits(m){var n=0;while(m){n+=m&1;m>>=1;}return n;}
var root=new T.Group();root.name='run4garden';root.visible=false;S.add(root);
var MC={};function M(hex,r,extra){var k=hex+'|'+r+'|'+(extra?1:0);if(MC[k])return MC[k];var o={color:hex,roughness:r==null?.85:r,metalness:0};if(extra)for(var q in extra)o[q]=extra[q];return MC[k]=new T.MeshStandardMaterial(o);}
var gS=new T.SphereGeometry(1,10,8),gC=new T.CylinderGeometry(1,1,1,10),gB=new T.BoxGeometry(1,1,1),gK=new T.ConeGeometry(1,1,8);
function me(g,geo,mat,x,y,z,sx,sy,sz,rx,ry,rz){var o=new T.Mesh(geo,mat);o.position.set(x,y,z);o.scale.set(sx,sy==null?sx:sy,sz==null?sx:sz);if(rx||ry||rz)o.rotation.set(rx||0,ry||0,rz||0);g.add(o);return o;}
function Gp(x,y,z,ry){var g=new T.Group();g.position.set(x,y,z);if(ry)g.rotation.y=ry;root.add(g);return g;}
var glowT=C.canvasTex(64,64,function(c){var gr=c.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(255,230,150,1)');gr.addColorStop(.4,'rgba(255,170,60,.55)');gr.addColorStop(1,'rgba(255,120,30,0)');c.fillStyle=gr;c.fillRect(0,0,64,64);});
function glow(g,x,y,z,s,col){var sp=new T.Sprite(new T.SpriteMaterial({map:glowT,color:col||0xffffff,blending:T.AdditiveBlending,transparent:true,depthWrite:false,opacity:.9}));sp.scale.set(s,s,1);sp.position.set(x,y,z);g.add(sp);return sp;}
function hit(item,x,y,z,r){var h=C.mkHit(item,x,y,z,r);h.visible=false;hits.push(h);return h;}
var hits=[],on=false,anims=[];
/* גילוי נוכחות בגן: כמו בגן הראשי, לפי מצלמה, כדי לא לצייר ולא להריץ אנימציות מחוצה לו */
var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;S.add(trk);
trk.onBeforeRender=function(rd,sc,cam){var x=cam.position.x,z=cam.position.z,n=x>12.8&&z>-12&&z<37;if(n!==on){on=n;root.visible=n;hits.forEach(function(h){h.visible=n&&!h.userData.off;});}};
C.winAnim.push(function(t){if(!on)return;for(var i=0;i<anims.length;i++)anims[i](t);});
function AN(f){anims.push(f);}
function sign(g,x,y,z,w,h,lines,ry){var tx=C.canvasTex(256,Math.round(256*h/w),function(c,cw,ch){c.fillStyle='#b88a52';c.fillRect(0,0,cw,ch);c.strokeStyle='#5a3a1c';c.lineWidth=6;c.strokeRect(4,4,cw-8,ch-8);c.fillStyle='#2a1a0c';c.direction='rtl';c.textAlign='center';c.textBaseline='middle';c.font='bold 26px Arial';
  lines.forEach(function(l,i){c.fillText(l,cw/2,ch*(i+1)/(lines.length+1));});});
  var p=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map:tx,roughness:.85}));p.position.set(x,y,z);if(ry)p.rotation.y=ry;g.add(p);return p;}
var stone=M(0x8a857a,.95),stoneD=M(0x6c675d,.95),wood=M(0x6a4a2b,.9),brass=M(0xc9a23c,.35,{metalness:.6}),wax=M(0xf3ead2,.7),clay=M(0xb3532e,.85),soil=M(0x3a2a1c,1),leafM=M(0x4aa13a,.8);

/* 1. g_court: חמש לוחות אבן עם אותיות מעורבבות (חידה: מרכיבים את שם החג בסדר, +20) */
(function(){var G=Gp(16.2,0,5.3,0),LET=['כ','ח','ה','ו','נ'],ORD=[1,4,3,0,2],step=0,done=!!inv().g_ltr,mk=[],i;
  me(G,gB,stoneD,0,.12,0,2.5,.24,.5);
  for(i=0;i<5;i++){var x=-1+i*.5;
    (function(i,x){var t=C.canvasTex(64,64,function(c,w,h){c.fillStyle='#9a9487';c.fillRect(0,0,w,h);c.strokeStyle='#5c574d';c.lineWidth=4;c.strokeRect(2,2,w-4,h-4);c.fillStyle='#2b2a26';c.font='bold 44px Arial';c.textAlign='center';c.textBaseline='middle';c.fillText(LET[i],w/2,h/2+3);});
      me(G,gB,stone,x,.62,0,.42,.76,.14);var p=new T.Mesh(new T.PlaneGeometry(.34,.34),new T.MeshStandardMaterial({map:t,roughness:.9}));p.position.set(x,.72,.075);G.add(p);
      var gl=glow(G,x,.72,.1,.55,0x9dff7a);gl.visible=done;mk.push(gl);
      var h=hit('g_ltr',16.2+x,.72,5.4,.2);h.userData.k=i;})(i,x);}
  sign(G,0,1.2,.1,1.5,.3,['אבני האותיות','סדרו את שם החג']);me(G,gC,wood,-.75,.5,.1,.03,1.2,.03);me(G,gC,wood,.75,.5,.1,.03,1.2,.03);
  C.items.g_ltr=function(h){var k=h.userData.k;if(done){C.toast('🔤 האבנים כבר מאירות: חג שמח.');return;}
    if(k===ORD[step]){mk[k].visible=true;step++;C.sfx('pick');if(step<5)C.toast('🔤 אות '+step+' מתוך 5 במקומה.');else{done=true;reward('g_ltr',20,'🔤 שם החג הורכב נכון: האבנים מאירות!');}}
    else{step=0;mk.forEach(function(m){m.visible=false;});C.sfx('bad');C.toast('🪨 האותיות התפזרו. מתחילים מחדש.');}};
  AN(function(t){for(var j=0;j<5;j++)if(mk[j].visible){var q=.55+Math.sin(t*3+j)*.05;mk[j].scale.set(q,q,1);}});
  reg('letters','g_court');
})();

/* 2. g_pond: גחליליות לתפיסה (+20) */
(function(){var N=5,ff=[],i,base=[[38.2,.9,-7],[39.6,1.3,-2.4],[41.2,.8,-6.8],[42.6,1.2,-3],[40.2,1.5,-8.4]];
  var ph=new T.Group();root.add(ph);
  for(i=0;i<N;i++){var sp=glow(ph,0,0,0,.28,0xc8ff70);var h=hit('g_ff',base[i][0],base[i][1],base[i][2],.4);h.userData.k=i;ff.push({s:sp,h:h,b:base[i],p:i*1.9});}
  function got(k){return (inv().g_ffm||0)&(1<<k);}
  C.items.g_ff=function(h){var k=h.userData.k,iv=inv(),m=iv.g_ffm||0;if(m&(1<<k))return;m|=1<<k;iv.g_ffm=m;C.saveMe();C.sfx('pick');var n=bits(m);
    if(n<N)C.toast('✨ תפסתם גחלילית ('+n+'/'+N+'). היא מהבהבת בכף היד.');else reward('g_ff',20,'✨ כל חמש הגחליליות נתפסו! הן מאירות לכם את הדרך.');};
  AN(function(t){for(var j=0;j<N;j++){var o=ff[j],g=got(j);o.s.visible=!g;o.h.userData.off=!!g;if(g){o.h.visible=false;continue;}o.h.visible=true;
    var x=o.b[0]+Math.sin(t*.5+o.p)*.7,y=o.b[1]+Math.sin(t*.9+o.p*2)*.25,z=o.b[2]+Math.cos(t*.4+o.p)*.6;o.s.position.set(x,y,z);o.h.position.set(x,y,z);
    var q=.22+Math.sin(t*3+o.p)*.1;o.s.scale.set(q,q,1);o.s.material.opacity=.9;}});
  reg('fireflies','g_pond');
})();

/* 3. g_green: ערבוב צבעי פרחים לפי כרטיס (חידה, +20) */
(function(){var G=Gp(14.55,0,29.5,PI/2),COL=[0xd8302f,0xf2c230,0x2f5fd0],NAME=['אדום','צהוב','כחול'],a=0,b=0,done=!!inv().g_mix,mx=[0xd8302f,0xf2c230,0x2f5fd0];
  /* הצבע המבוקש מוצג בכרטיס כצבע בלבד; הפתרון נגזר מערבוב צבעים ידוע */
  var MIX={'0,1':0xf08a22,'0,2':0x8a35b8,'1,2':0x3aa04a};
  me(G,gB,wood,0,.75,0,1.9,.07,.55);[-.8,.8].forEach(function(x){me(G,gB,wood,x,.37,0,.08,.74,.45);});me(G,gB,wood,0,.4,0,1.7,.04,.4);
  var mA=new T.MeshStandardMaterial({color:COL[0],roughness:.6,emissive:0x220000}),mB=new T.MeshStandardMaterial({color:COL[0],roughness:.6,emissive:0x220000}),mR=new T.MeshStandardMaterial({color:0x666666,roughness:.5}),mT=new T.MeshStandardMaterial({color:0xf08a22,roughness:.6,emissive:0x2a1200});
  [[-.6,mA],[0,mB],[.6,mR]].forEach(function(q){me(G,gC,clay,q[0],.85,0,.14,.18,.14);me(G,gC,soil,q[0],.94,0,.12,.02,.12);me(G,gC,leafM,q[0],1.0,0,.012,.12,.012);me(G,gS,q[1],q[0],1.12,0,.1,.09,.1);});
  me(G,gB,M(0xeadfc0,.9),-1.38*0+.0,1.5,-.62,.8,.5,.04);me(G,gS,mT,0,1.5,-.58,.12);
  var cap=C.canvasTex(256,64,function(c,w,h){c.fillStyle='#eadfc0';c.fillRect(0,0,w,h);c.fillStyle='#2a1a0c';c.direction='rtl';c.textAlign='center';c.font='bold 26px Arial';c.fillText('הצבע המבוקש',w/2,40);});
  var cp=new T.Mesh(new T.PlaneGeometry(.78,.2),new T.MeshStandardMaterial({map:cap}));cp.position.set(0,1.28,-.58);G.add(cp);
  G.updateMatrixWorld(true);function W(x,y){var v=new T.Vector3(x,y,0);return v.applyMatrix4(G.matrixWorld);}
  var pa=W(-.6,1.12),pb=W(0,1.12),pm=W(.6,1.12),ha=hit('g_mix',pa.x,pa.y,pa.z,.17),hb=hit('g_mix',pb.x,pb.y,pb.z,.17),hm=hit('g_mix',pm.x,pm.y,pm.z,.17);ha.userData.k=0;hb.userData.k=1;hm.userData.k=2;
  function paint(){mA.color.setHex(COL[a]);mB.color.setHex(COL[b]);}
  function keyOf(){return Math.min(a,b)+','+Math.max(a,b);}
  if(done){a=0;b=1;mR.color.setHex(0xf08a22);}
  C.items.g_mix=function(h){var k=h.userData.k;
    if(k<2){if(done){C.toast('🌸 הפרח כבר בצבע המושלם.');return;}if(k===0)a=(a+1)%3;else b=(b+1)%3;paint();C.sfx('pick');C.toast('🎨 עציץ '+(k?'שני':'ראשון')+': פרח '+NAME[k?b:a]+'.');return;}
    if(done){C.toast('🌸 כבר הצלחתם. הפרח בוהק.');return;}
    if(a===b){mR.color.setHex(COL[a]);C.sfx('bad');C.toast('🌸 שני עציצים באותו צבע יוצרים אותו צבע. נסו צבעים שונים.');return;}
    var r=MIX[keyOf()];mR.color.setHex(r);
    if(r===0xf08a22){done=true;reward('g_mix',20,'🌸 ערבבתם בדיוק את הצבע שבכרטיס!');}else{C.sfx('bad');C.toast('🌸 יצא צבע אחר, לא זה שבכרטיס. החליפו אחד העציצים.');}};
  paint();
  reg('colormix','g_green');
})();

/* 4. g_veg: ארנבון קופץ בין ערוגות */
(function(){var spots=[[33.6,-8.3],[32.2,-6.6],[34,-3.2],[28.6,-8.4],[31,-2.2]],cur=0,from=0,t0=0,B=new T.Group(),i;
  var fur=M(0xb9a58b,.95),wh=M(0xf1ece0,.9);
  me(B,gS,fur,0,.17,0,.14,.13,.2);me(B,gS,fur,0,.28,.15,.09,.09,.1);me(B,gS,wh,0,.14,-.2,.05);
  me(B,gS,fur,-.04,.43,.15,.025,.12,.02,0,0,.12);me(B,gS,fur,.04,.43,.15,.025,.12,.02,0,0,-.12);
  me(B,gS,M(0x111111,.4),.045,.3,.23,.015);me(B,gS,M(0x111111,.4),-.045,.3,.23,.015);
  B.position.set(spots[0][0],0,spots[0][1]);root.add(B);
  var h=hit('g_bunny',spots[0][0],.3,spots[0][1],.4),msg=['🐇 ארנבון! הוא מקרטם גזר וממשיך כאילו כלום.','🐇 הארנבון מצמץ ואמר בעיניים: "זה לא אני אכלתי את הגזר".','🐇 אוזן אחת זזה, השנייה נשארה בהשקעה בגזר.'],mi=0;
  C.items.g_bunny=function(){C.sfx('pick');C.toast(msg[mi++%msg.length]);from=cur;cur=(cur+1+Math.floor(Math.random()*3))%spots.length;t0=-1;};
  var cx=spots[0][0],cz=spots[0][1];
  AN(function(t){if(t0<0)t0=t;var u=Math.min(1,(t-t0)/.9);var a=spots[from],b=spots[cur];if(from===cur){u=1;}
    var x=a[0]+(b[0]-a[0])*u,z=a[1]+(b[1]-a[1])*u,y=u<1?Math.sin(u*PI)*.35:Math.max(0,Math.sin(t*1.2)*.0);
    if(u<1)B.rotation.y=Math.atan2(b[0]-a[0],b[1]-a[1]);
    var nib=(u>=1)?Math.abs(Math.sin(t*5))*.04:0;B.position.set(x,y-nib*.5,z);B.children[1].position.y=.28-nib;h.position.set(x,.3,z);});
  reg('bunny','g_veg');
})();

/* 5. g_orchard: סנאי על גזע עם זנב מתנפנף */
(function(){var G=Gp(26.1,0,6.2,0),sk=M(0x9a5a2a,.9),cr=M(0xe8d6b0,.9),blk=M(0x111111,.4),acT=0,tail;
  me(G,gC,M(0x5c4630,1),0,.55,0,.18,1.1,.18);
  var Q=new T.Group();Q.position.set(.2,.75,0);G.add(Q);
  me(Q,gS,sk,0,0,0,.09,.12,.09);me(Q,gS,cr,.06,0,0,.05,.09,.06);me(Q,gS,sk,.09,.13,0,.06);me(Q,gS,sk,.08,.2,.015,.015,.04,.015);me(Q,gS,sk,.08,.2,-.015,.015,.04,.015);me(Q,gS,blk,.14,.15,.03,.012);
  tail=me(Q,gS,sk,-.14,.14,0,.07,.2,.06,0,0,.35);
  var acorn=me(G,gS,M(0x7a5522,.7),.5,.05,.3,.04,.05,.04);
  var h=hit('g_sqrl',26.3,.9,6.2,.45),msg=['🐿️ סנאי! הוא החביא אגוז, שכח איפה, ועכשיו מאשים אתכם.','🐿️ הסנאי הנהן בראשו: "בשביל החורף, ידידי, בשביל החורף".','🐿️ הזנב רפרף בזעם נעים. הוא ממש לא מכיר אתכם.'],mi=0;
  C.items.g_sqrl=function(){C.sfx('pick');C.toast(msg[mi++%msg.length]);acT=-1;};
  AN(function(t){if(acT===-1)acT=t;var u=(t-acT)/1.2,hop=u>=0&&u<1?Math.sin(u*PI)*.12:0;Q.position.y=.75+hop;tail.rotation.z=.35+Math.sin(t*2.4)*.25+(hop?.4:0);acorn.visible=!(u>=0&&u<1);});
  reg('squirrel','g_orchard');
})();

/* 6. g_stable: שלושה אווזים מסתובבים ליד הגדר */
(function(){var cx=29.6,cz=23.2,gs=[],i,wh=M(0xf4f1ea,.8),org=M(0xe08a2a,.6),blk=M(0x111111,.4);
  for(i=0;i<3;i++){var g=new T.Group();me(g,gS,wh,0,.26,0,.17,.14,.26);me(g,gS,wh,0,.25,-.25,.06,.06,.09,.3);
    me(g,gC,wh,0,.42,.2,.035,.3,.035,.35);me(g,gS,wh,0,.58,.27,.055);me(g,gK,org,0,.57,.36,.025,.09,.025,PI/2);me(g,gS,blk,.04,.6,.3,.012);me(g,gS,blk,-.04,.6,.3,.012);
    root.add(g);var h=hit('g_goose',cx,.35,cz,.4);gs.push({g:g,h:h,p:i*2.1,r:1.1+i*.45});}
  var msg=['🪿 הוןןן! האווז מסכים עם כל מה שאמרתם, בעיקר בקול רם.','🪿 האווזים בטוחים שהאורווה שלהם. הסוסים נשארו נחמדים.','🪿 האווז הביט בכם ארוכות ואז החליט שאתם אישור.'],mi=0;
  C.items.g_goose=function(){C.sfx('bad');setTimeout(function(){C.sfx('pick');},140);C.toast(msg[mi++%msg.length]);};
  AN(function(t){for(var j=0;j<3;j++){var o=gs[j],a=t*(.22-j*.03)+o.p,x=cx+Math.cos(a)*o.r*1.5,z=cz+Math.sin(a)*o.r*.8;
    o.g.position.set(x,Math.abs(Math.sin(t*5+o.p))*.015,z);o.g.rotation.y=Math.atan2(-Math.sin(a)*o.r*1.5,Math.cos(a)*o.r*.8);o.g.children[2].rotation.x=.35+Math.sin(t*3+j)*.12;o.h.position.set(x,.35,z);}});
  reg('geese','g_stable');
})();

/* 7. g_rose: קורי עכביש מנצנצים עם עכביש שיורד על חוט */
(function(){var G=Gp(23.8,0,-6.5,-PI/2),spd=new T.Group(),thr,pend=false,wT=-99,away=false;
  me(G,gC,wood,-.55,.8,0,.03,1.6,.03);me(G,gC,wood,.55,.8,0,.03,1.6,.03);
  var wt=C.canvasTex(256,256,function(c,w,h){c.strokeStyle='rgba(235,240,255,.75)';c.lineWidth=1.3;var cx=128,cy=128,i,r;for(i=0;i<12;i++){var a=i/12*6.283;c.beginPath();c.moveTo(cx,cy);c.lineTo(cx+Math.cos(a)*120,cy+Math.sin(a)*120);c.stroke();}
    for(r=18;r<=118;r+=20){c.beginPath();for(i=0;i<=12;i++){var a2=i/12*6.283,rr=r*(1+((i*7)%3-1)*.04);c.lineTo(cx+Math.cos(a2)*rr,cy+Math.sin(a2)*rr);}c.stroke();}});
  var wm=new T.Mesh(new T.PlaneGeometry(1.2,1.2),new T.MeshBasicMaterial({map:wt,transparent:true,depthWrite:false,side:T.DoubleSide,opacity:.9}));wm.position.set(0,1.1,0);G.add(wm);
  thr=me(G,gC,M(0xdddde8,.5),0,1.4,0,.004,.6,.004);
  me(spd,gS,M(0x1a1a1f,.5),0,0,0,.035);me(spd,gS,M(0x1a1a1f,.5),0,.03,.03,.02);
  [-1,1].forEach(function(s2){for(var k=0;k<3;k++){me(spd,gC,M(0x1a1a1f,.5),s2*.05,0,(k-1)*.03,.004,.06,.004,0,0,s2*1.1);}});
  spd.position.set(0,1.1,0);G.add(spd);
  var h=hit('g_spider',23.8,1.1,-6.5,.5),msg=['🕷️ עכביש קטן! הוא טווה קורי חג כל הלילה ועכשיו מתחבא.','🕷️ הקורים נוצצים מטל. מי שלא נוגע בהם מחבב אותם יותר.'],mi=0;
  C.items.g_spider=function(){if(away){C.toast('🕸️ הקורים ריקים. העכביש חוזר בקרוב.');return;}C.sfx('pick');C.toast(msg[mi++%2]);pend=true;};
  AN(function(t){if(pend){pend=false;wT=t;}var u=t-wT;away=u<4;var y;if(u<1)y=1.1+u*.6;else if(u<4)y=1.7;else{y=1.1+Math.sin(t*.8)*.12;}
    spd.position.y=y;thr.scale.y=Math.max(.01,1.4-y)*1.0;thr.position.y=1.4-(1.4-y)/2+0;thr.scale.y=Math.max(.01,1.45-y);thr.position.y=(1.45+y)/2;spd.visible=u>=4||u<1.6;});
  reg('spiderweb','g_rose');
})();

/* 8. g_court: פסל סביבון מסתובב על כן */
(function(){var G=Gp(21.2,0,10.6,0),D=new T.Group(),spin=0,vel=.8,ang=0,L=['נ','ג','ה','פ'],li=0,gold=M(0xc9a23c,.35,{metalness:.5});
  me(G,gC,stoneD,0,.3,0,.3,.6,.3);me(G,gC,stone,0,.62,0,.38,.06,.38);
  me(D,gB,gold,0,.28,0,.3,.3,.3);me(D,gK,gold,0,.08,0,.2,.16,.2,PI);me(D,gC,gold,0,.48,0,.03,.12,.03);
  [[0,.15],[0,-.15]].forEach(function(q){});D.position.set(0,.67,0);G.add(D);
  var h=hit('g_drdl',21.2,.95,10.6,.45);
  C.items.g_drdl=function(){vel=14;C.sfx('pick');li=(li+1)%4;C.toast('🌀 הסביבון מסתובב... נפל על '+L[li]+'. '+(['נס!','גדול!','היה!','פה!'][li]));};
  AN(function(t){ang+=vel*.016;vel=Math.max(.8,vel*.985);D.rotation.y=ang;D.position.y=.67+(vel>3?Math.sin(t*20)*.004:0);D.rotation.z=vel>3?Math.sin(ang*.5)*.08:0;});
  reg('dreidel','g_court');
})();
});
