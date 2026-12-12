/* wing_furnish: ריהוט וקישוט החדרים הקיימים (סלון, הפקה, מוסך, ארכיון, מבוא המגדל, יציאות, מרפסות בריכה).
   כל הגאומטריה הסטטית ממוזגת לפי חומר ולפי חדר כדי לצמצם draw calls. אנימציות (להבות, מטוטלת, מסכים) נפרדות. */
addWing('wing_furnish',function(C){
var T=C.THREE,scene=C.scene,DS=T.DoubleSide,PI=Math.PI;
function ERR(n,e){console.error('furnish '+n+': '+(e&&e.stack?e.stack:e));}
/* ---------- חומרים וגאומטריות משותפים ---------- */
var MC={},GC={};
function M(hex,r,m){var k='s'+hex+'_'+r+'_'+m;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:hex,roughness:r==null?.8:r,metalness:m||0}));}
function M2(hex,r,m){var k='d'+hex+'_'+r+'_'+m;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:hex,roughness:r==null?.8:r,metalness:m||0,side:DS}));}
function ME(hex,em,ei){var k='e'+hex+'_'+em+'_'+ei;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:hex,emissive:em,emissiveIntensity:ei==null?1:ei,roughness:.5}));}
function MT(map,hex,r,m,ds){var k='t'+map.uuid+'_'+hex+'_'+r+'_'+m+'_'+(ds?1:0);return MC[k]||(MC[k]=new T.MeshStandardMaterial({map:map,color:hex==null?0xffffff:hex,roughness:r==null?.8:r,metalness:m||0,side:ds?DS:T.FrontSide}));}
function MB(map,ds){var k='b'+map.uuid+(ds?1:0);return MC[k]||(MC[k]=new T.MeshBasicMaterial({map:map,side:ds?DS:T.FrontSide}));}
var UB=new T.BoxGeometry(1,1,1),US=new T.SphereGeometry(1,14,10),UP=new T.PlaneGeometry(1,1);
function cylG(rt,rb,h,s){var k='c'+rt+'_'+rb+'_'+h+'_'+s;return GC[k]||(GC[k]=new T.CylinderGeometry(rt,rb,h,s||14));}
function torG(R,r,s,t,a){var k='t'+R+'_'+r+'_'+s+'_'+t+'_'+a;return GC[k]||(GC[k]=new T.TorusGeometry(R,r,s||8,t||20,a||PI*2));}
function conG(r,h,s){var k='k'+r+'_'+h+'_'+s;return GC[k]||(GC[k]=new T.ConeGeometry(r,h,s||12));}
function put(o,g,x,y,z,rot){o.position.set(x,y,z);if(rot)o.rotation.set(rot[0]||0,rot[1]||0,rot[2]||0);g.add(o);return o;}
function bx(g,w,h,d,m,x,y,z,rot){var o=new T.Mesh(UB,m);o.scale.set(w,h,d);return put(o,g,x,y,z,rot);}
function cy(g,rt,rb,h,m,x,y,z,rot,s){return put(new T.Mesh(cylG(rt,rb,h,s),m),g,x,y,z,rot);}
function sp(g,rx,ry,rz,m,x,y,z,rot){var o=new T.Mesh(US,m);o.scale.set(rx,ry,rz);return put(o,g,x,y,z,rot);}
function tor(g,R,r,m,x,y,z,rot,arc,s,t){return put(new T.Mesh(torG(R,r,s,t,arc),m),g,x,y,z,rot);}
function con(g,r,h,m,x,y,z,rot,s){return put(new T.Mesh(conG(r,h,s),m),g,x,y,z,rot);}
function pln(g,w,h,m,x,y,z,rot){var o=new T.Mesh(UP,m);o.scale.set(w,h,1);return put(o,g,x,y,z,rot);}
function grp(g,x,y,z,ry){var o=new T.Group();o.position.set(x,y,z);o.rotation.y=ry||0;g.add(o);return o;}
function rnd(a,b){return a+Math.random()*(b-a);}
/* מיזוג כל הרשתות בעץ לפי חומר */
function flush(root){
  root.updateMatrixWorld(true);var bk={};
  root.traverse(function(o){if(o.isMesh){var k=o.material.uuid;(bk[k]=bk[k]||{m:o.material,l:[]}).l.push(o);}});
  Object.keys(bk).forEach(function(k){
    var b=bk[k],pos=[],nor=[],uv=[],idx=[],off=0,v=new T.Vector3();
    b.l.forEach(function(o){var g=o.geometry,p=g.attributes.position,n=g.attributes.normal,u=g.attributes.uv,m=o.matrixWorld,nm=new T.Matrix3().getNormalMatrix(m),i;
      for(i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(m);pos.push(v.x,v.y,v.z);v.fromBufferAttribute(n,i).applyMatrix3(nm).normalize();nor.push(v.x,v.y,v.z);uv.push(u.getX(i),u.getY(i));}
      if(g.index){for(i=0;i<g.index.count;i++)idx.push(g.index.getX(i)+off);}else{for(i=0;i<p.count;i++)idx.push(off+i);}
      off+=p.count;});
    var geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('normal',new T.Float32BufferAttribute(nor,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
    geo.setIndex(off>65535?new T.Uint32BufferAttribute(idx,1):new T.Uint16BufferAttribute(idx,1));geo.computeBoundingSphere();
    var me=new T.Mesh(geo,b.m);me.receiveShadow=true;scene.add(me);
  });
}
/* ---------- טקסטורות ---------- */
function ct(w,h,fn){return C.canvasTex(w,h,fn);}
function rep(t,x,y){t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(x,y);return t;}
var TX={};
TX.wood=ct(128,128,function(g,w,h){g.fillStyle='#d9cfc2';g.fillRect(0,0,w,h);for(var i=0;i<46;i++){g.strokeStyle='rgba('+(60+Math.random()*40|0)+','+(40+Math.random()*30|0)+',25,'+(0.12+Math.random()*0.25)+')';g.lineWidth=0.6+Math.random()*1.8;var y=Math.random()*h;g.beginPath();g.moveTo(0,y);g.bezierCurveTo(w*.3,y+rnd(-6,6),w*.6,y+rnd(-6,6),w,y+rnd(-4,4));g.stroke();}
  for(var k=0;k<3;k++){g.fillStyle='rgba(60,35,15,.25)';g.beginPath();g.ellipse(rnd(10,w-10),rnd(10,h-10),rnd(4,9),rnd(2,4),0,0,6.3);g.fill();}});
TX.fabric=ct(64,64,function(g,w,h){g.fillStyle='#e8e8e8';g.fillRect(0,0,w,h);g.fillStyle='rgba(0,0,0,.09)';for(var i=0;i<w;i+=2){g.fillRect(i,0,1,h);g.fillRect(0,i,w,1);}for(var j=0;j<200;j++){g.fillStyle='rgba(255,255,255,.18)';g.fillRect(Math.random()*w,Math.random()*h,1,1);}});
TX.velvet=ct(64,64,function(g,w,h){g.fillStyle='#ececec';g.fillRect(0,0,w,h);for(var j=0;j<500;j++){g.fillStyle='rgba(0,0,0,'+(Math.random()*.14)+')';g.fillRect(Math.random()*w,Math.random()*h,1,2);}});
TX.marble=ct(128,128,function(g,w,h){g.fillStyle='#f0eeea';g.fillRect(0,0,w,h);for(var i=0;i<9;i++){g.strokeStyle='rgba(90,95,110,'+(0.15+Math.random()*0.3)+')';g.lineWidth=0.5+Math.random()*1.5;g.beginPath();var x=Math.random()*w,y=0;g.moveTo(x,y);while(y<h){x+=rnd(-12,12);y+=rnd(8,18);g.lineTo(x,y);}g.stroke();}});
TX.stone=ct(128,128,function(g,w,h){g.fillStyle='#d8d2c8';g.fillRect(0,0,w,h);for(var r=0;r<4;r++){var off=(r%2)*16;for(var x=-32;x<w;x+=32){var s=190+Math.random()*50|0;g.fillStyle='rgb('+s+','+(s-6)+','+(s-14)+')';g.fillRect(x+off+1,r*32+1,30,30);}}g.strokeStyle='rgba(60,50,40,.55)';g.lineWidth=2;for(var rr=0;rr<=4;rr++){g.beginPath();g.moveTo(0,rr*32);g.lineTo(w,rr*32);g.stroke();}for(var q=0;q<260;q++){g.fillStyle='rgba(0,0,0,.08)';g.fillRect(Math.random()*w,Math.random()*h,2,2);}});
TX.metal=ct(64,64,function(g,w,h){g.fillStyle='#d4d4d8';g.fillRect(0,0,w,h);for(var i=0;i<60;i++){g.fillStyle='rgba(0,0,0,'+(Math.random()*.1)+')';g.fillRect(0,Math.random()*h,w,1);}});
TX.checker=ct(64,64,function(g,w,h){g.fillStyle='#e8e4da';g.fillRect(0,0,w,h);g.fillStyle='#222';g.fillRect(0,0,32,32);g.fillRect(32,32,32,32);});
TX.tile=ct(64,64,function(g,w,h){g.fillStyle='#e9eef0';g.fillRect(0,0,w,h);g.strokeStyle='rgba(0,0,0,.25)';g.lineWidth=2;g.strokeRect(0,0,w,h);});
TX.concrete=ct(128,128,function(g,w,h){g.fillStyle='#cfcfcf';g.fillRect(0,0,w,h);for(var i=0;i<900;i++){g.fillStyle='rgba('+(Math.random()<.5?'0,0,0':'255,255,255')+','+(Math.random()*.12)+')';g.fillRect(Math.random()*w,Math.random()*h,1+Math.random()*3,1+Math.random()*3);}});
function rugTex(c1,c2,c3,seed){return ct(256,256,function(g,w,h){g.fillStyle=c1;g.fillRect(0,0,w,h);g.strokeStyle=c3;g.lineWidth=8;g.strokeRect(10,10,w-20,h-20);g.strokeStyle=c2;g.lineWidth=3;g.strokeRect(24,24,w-48,h-48);
  g.save();g.translate(w/2,h/2);g.fillStyle=c2;g.beginPath();for(var i=0;i<8;i++){var a=i/8*6.283;g.lineTo(Math.cos(a)*70,Math.sin(a)*70);g.lineTo(Math.cos(a+0.39)*35,Math.sin(a+0.39)*35);}g.fill();
  g.fillStyle=c3;g.beginPath();g.arc(0,0,22,0,6.3);g.fill();g.restore();
  for(var x=40;x<w-40;x+=24){g.fillStyle=c3;g.beginPath();g.moveTo(x,36);g.lineTo(x+6,42);g.lineTo(x,48);g.lineTo(x-6,42);g.fill();g.beginPath();g.moveTo(x,h-36);g.lineTo(x+6,h-42);g.lineTo(x,h-48);g.lineTo(x-6,h-42);g.fill();}
  for(var j=0;j<1200;j++){g.fillStyle='rgba(0,0,0,'+Math.random()*.07+')';g.fillRect(Math.random()*w,Math.random()*h,2,1);}});}
function framedTex(w,h,fn){return ct(w,h,fn);}
var GLOW=(function(){var c=document.createElement('canvas');c.width=c.height=64;var g=c.getContext('2d');var gr=g.createRadialGradient(32,32,2,32,32,30);gr.addColorStop(0,'rgba(255,250,200,1)');gr.addColorStop(.35,'rgba(255,150,40,.75)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,64,64);return new T.CanvasTexture(c);})();
var SPM={};
function spriteMat(col,op){var k=col+'_'+op;return SPM[k]||(SPM[k]=new T.SpriteMaterial({map:GLOW,color:col,blending:T.AdditiveBlending,depthWrite:false,transparent:true,opacity:op==null?1:op}));}
function glowSprite(x,y,z,sx,sy,col,op){var s=new T.Sprite(spriteMat(col==null?0xffffff:col,op));s.scale.set(sx,sy,1);s.position.set(x,y,z);scene.add(s);return s;}
/* ---------- חומרים נפוצים ---------- */
var WOOD=function(hex,r){return MT(TX.wood,hex,r==null?.6:r,0);};
var FAB=function(hex){return MT(TX.fabric,hex,.95,0);};
var VEL=function(hex){return MT(TX.velvet,hex,.9,0);};
var BRASS=M(0xc9a24a,.3,.85),SILVER=M(0xcfd3da,.25,.9),IRON=M(0x2a2a2e,.5,.7),CREAM=M(0xf0e4c8,.9),WHITE=M(0xf4f2ec,.5),GLASS=new T.MeshStandardMaterial({color:0xaed4ee,transparent:true,opacity:.28,roughness:.05,metalness:.1,depthWrite:false});
function decoy(x,y,z,r,msgs){C.DECOYS.push({p:[x,y,z],m:msgs});var h=C.mkHit('decoy',x,y,z,r);h.userData.di=C.DECOYS.length-1;return h;}
function label(txt,w,h,bg,fg,bd,fs){return ct(w,h,function(g,W,H){g.fillStyle=bg;g.fillRect(0,0,W,H);if(bd){g.strokeStyle=bd;g.lineWidth=Math.max(3,H/20);g.strokeRect(g.lineWidth,g.lineWidth,W-2*g.lineWidth,H-2*g.lineWidth);}g.fillStyle=fg;var f=fs||H*0.5;g.font='bold '+f+'px Arial, sans-serif';while(g.measureText(txt).width>W-40&&f>12){f-=2;g.font='bold '+f+'px Arial, sans-serif';}g.textAlign='center';g.textBaseline='middle';g.fillText(txt,W/2,H/2+2);});}
/* ---------- רהיטים משותפים (חזית = +z מקומי) ---------- */
function armchair(g,x,z,ry,fab,wd){var a=grp(g,x,0,z,ry),f=FAB(fab),w=WOOD(wd||0x5a3a20,.55);
  [[-.3,-.28],[.3,-.28],[-.3,.28],[.3,.28]].forEach(function(p){con(a,.045,.2,w,p[0],.1,p[1],[PI,0,0]);});
  bx(a,.74,.16,.68,f,0,.26,0);sp(a,.34,.09,.31,f,0,.38,.04);bx(a,.74,.56,.14,f,0,.62,-.3,[-.12,0,0]);sp(a,.37,.1,.1,f,0,.92,-.34);
  [-1,1].forEach(function(s){bx(a,.1,.3,.62,f,s*.36,.4,0);cy(a,.075,.075,.62,f,s*.36,.56,0,[PI/2,0,0]);});
  sp(a,.16,.14,.05,FAB(0xb8892f),.12,.55,-.12,[-.5,.3,.2]);return a;}
function sofa(g,x,z,ry,len,fab,pil){var a=grp(g,x,0,z,ry),f=FAB(fab),w=WOOD(0x3a2414,.5),n=Math.max(2,Math.round(len/.6)),cw=(len-.3)/n;
  [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(p){cy(a,.03,.025,.14,w,p[0]*(len/2-.08),.07,p[1]*.34);});
  bx(a,len,.22,.82,f,0,.24,0);bx(a,len,.5,.18,f,0,.6,-.33,[-.1,0,0]);
  [-1,1].forEach(function(s){bx(a,.15,.34,.82,f,s*(len/2-.075),.45,0);cy(a,.085,.085,.82,f,s*(len/2-.075),.63,0,[PI/2,0,0]);});
  for(var i=0;i<n;i++){var cx=-len/2+.15+cw*(i+.5);sp(a,cw/2,.09,.37,f,cx,.4,.07);sp(a,cw/2-.02,.2,.09,f,cx,.66,-.2,[-.25,0,0]);}
  if(pil)pil.forEach(function(p,i){sp(a,.17,.17,.06,FAB(p),(i?1:-1)*(len/2-.38),.58,.0,[-.35,(i?-1:1)*.4,(i?-1:1)*.15]);});return a;}
function lamp(g,x,y,z,shade,sc){sc=sc||1;var a=grp(g,x,y,z,0);cy(a,.07*sc,.09*sc,.04*sc,BRASS,0,.02*sc,0);cy(a,.016*sc,.016*sc,.3*sc,BRASS,0,.19*sc,0);sp(a,.06*sc,.08*sc,.06*sc,M(0xefe8d8,.2,.1),0,.12*sc,0);
  cy(a,.09*sc,.15*sc,.2*sc,ME(shade||0xf6e2b0,0xffc060,.9),0,.42*sc,0,null,18);glowSprite(x,y+.42*sc,z,.7*sc,.7*sc,0xffb060,.45);return a;}
function candle(g,x,y,z,h,flame){cy(g,.012,.014,h||.14,CREAM,x,y+(h||.14)/2,z);if(flame!==false){FL.push(glowSprite(x,y+(h||.14)+.035,z,.07,.1,0xffffff,1));}}
var FL=[]; /* להבות נרות קטנות - מונפשות */
function candlestick(g,x,y,z,sc,col){sc=sc||1;var m=col||BRASS;cy(g,.05*sc,.06*sc,.02*sc,m,x,y+.01*sc,z);cy(g,.01*sc,.015*sc,.2*sc,m,x,y+.12*sc,z);cy(g,.03*sc,.012*sc,.04*sc,m,x,y+.22*sc,z);candle(g,x,y+.24*sc,z,.14*sc);}
function books(g,x,y,z,n,axis,gap){/* שורת ספרים לאורך x, גבהים וצבעים משתנים */var cols=[0x6a2a2a,0x2a4a6a,0x3d5a2a,0x7a5a2a,0x4a2a5a,0x1d3a7a,0x8a6a3a],cx=0;for(var i=0;i<n;i++){var w=.03+Math.random()*.03,h=.16+Math.random()*.1;bx(g,w,h,.15,M(cols[i%7]||cols[0],.8),x+cx,y+h/2,z);cx+=w+.003;}return cx;}
function mug(g,x,y,z,col){cy(g,.032,.028,.07,M(col||0xe8e0d0,.5),x,y+.035,z);tor(g,.02,.006,M(col||0xe8e0d0,.5),x+.04,y+.035,z,[0,0,0],PI,6,10);}
function plate(g,r,x,y,z,col){return cy(g,r,r*.75,.012,M(col||0xf6f4ee,.3),x,y+.006,z,null,20);}
function pillar(g,x,z,h,r){cy(g,r,r*1.12,h,MT(TX.marble,0xe2ddd4,.4,.0),x,h/2,z);cy(g,r*1.35,r*1.35,.08,MT(TX.marble,0xe2ddd4,.4,0),x,h,z);cy(g,r*1.3,r*1.3,.08,MT(TX.marble,0xe2ddd4,.4,0),x,.04,z);}
function frame(g,w,h,tex,x,y,z,ry,fm){var a=grp(g,x,y,z,ry),m=fm||BRASS;bx(a,w+.08,h+.08,.04,m,0,0,0);pln(a,w,h,MB(tex),0,0,.025,[0,0,0]);return a;}
function portraitTex(seed,bg,coat,hair,skin,fem){return ct(96,120,function(g,w,h){var gr=g.createLinearGradient(0,0,w,h);gr.addColorStop(0,bg);gr.addColorStop(1,'#2a1c10');g.fillStyle=gr;g.fillRect(0,0,w,h);g.fillStyle=coat;g.beginPath();g.ellipse(w/2,h+6,38,44,0,0,6.3);g.fill();g.fillStyle=skin;g.fillRect(w/2-6,60,12,18);
  g.fillStyle=hair;if(fem){g.beginPath();g.ellipse(w/2,48,25,31,0,0,6.3);g.fill();}g.fillStyle=skin;g.beginPath();g.ellipse(w/2,48,17,22,0,0,6.3);g.fill();g.fillStyle=hair;g.beginPath();g.ellipse(w/2,35,18,11,0,Math.PI,0);g.fill();
  g.fillStyle='#222';g.fillRect(w/2-9,46,4,2);g.fillRect(w/2+5,46,4,2);g.strokeStyle='#8a3a3a';g.lineWidth=1.5;g.beginPath();g.arc(w/2,55,5,0.2,2.9);g.stroke();g.fillStyle='rgba(255,230,160,.12)';g.fillRect(0,0,w,h);for(var i=0;i<150;i++){g.fillStyle='rgba(60,40,20,.10)';g.fillRect(Math.random()*w,Math.random()*h,2,2);}});}
/* ================= הסלון ================= */
var ANIM=[];
function hall(){
  var R=new T.Group(),stone=MT(TX.stone,0xd6cfc2,.9,0),walnut=WOOD(0x5a3418,.5),oak=WOOD(0x9a6a3a,.55),soot=M(0x0c0a08,1),gold=BRASS;
  /* --- אח עם גזוזטרה, בולי עץ ולהבות --- */
  bx(R,2.1,.06,.78,stone,0,.03,-3.6);
  [-1,1].forEach(function(s){bx(R,.34,1.22,.52,stone,s*.67,.67,-3.72);bx(R,.38,.08,.56,stone,s*.67,.1,-3.72);bx(R,.38,.08,.56,stone,s*.67,1.26,-3.72);});
  bx(R,1.0,1.1,.1,soot,0,.58,-3.94);bx(R,1.0,.02,.5,soot,0,.07,-3.72);bx(R,1.66,.24,.52,stone,0,1.18,-3.72);
  bx(R,2.0,.07,.64,walnut,0,1.325,-3.69);[-.78,.78].forEach(function(x){bx(R,.14,.12,.44,walnut,x,1.22,-3.74);});
  bx(R,.9,.025,.4,ME(0x331004,0xff4a10,1.2),0,.085,-3.76);
  cy(R,.07,.07,.78,M(0x4a2c18,.95),0,.17,-3.84,[0,0,PI/2],10);cy(R,.065,.065,.7,M(0x5a3820,.95),.04,.16,-3.62,[0,0,PI/2+.06],10);cy(R,.06,.06,.66,M(0x3e2412,.95),-.03,.29,-3.74,[.1,0,PI/2],10);
  cy(R,.012,.012,.3,IRON,-.42,.18,-3.62);cy(R,.012,.012,.3,IRON,.42,.18,-3.62);sp(R,.03,.03,.03,IRON,-.42,.34,-3.62);sp(R,.03,.03,.03,IRON,.42,.34,-3.62);
  var fires=[[0,.5,-3.78,.5,.7],[-.2,.38,-3.74,.34,.5],[.22,.4,-3.74,.36,.52],[.04,.7,-3.8,.3,.5]].map(function(p){var s=glowSprite(p[0],p[1],p[2],p[3],p[4],0xffa050,.95);s.userData.b=[p[3],p[4]];return s;});
  glowSprite(0,.25,-3.6,1.1,.4,0xff5a20,.55);
  var fl=new T.PointLight(0xff7a30,1.15,6.5,1.6);fl.position.set(0,.75,-3.25);scene.add(fl);
  ANIM.push(function(t){fires.forEach(function(s,i){var q=1+Math.sin(t*9+i*1.7)*.12+Math.sin(t*17+i*2.3)*.08;s.scale.set(s.userData.b[0]*q,s.userData.b[1]*(2-q),1);});fl.intensity=1.1+Math.sin(t*11)*.12+Math.sin(t*23)*.07;});
  /* מראה מוזהבת מעל המדף */
  bx(R,1.16,.74,.05,gold,0,1.75,-3.965);pln(R,1.02,.6,M(0xb8cadb,.08,.7),0,1.75,-3.935);pln(R,1.02,.6,ME(0x000000,0x1a2a3a,.5),0,1.75,-3.932);
  /* מדף האח: פמוטים, תמונות, שעון */
  [-.8,.8].forEach(function(x){candlestick(R,x,1.36,-3.72,1.35);});
  [[-.56,PI*.02],[-.34,-PI*.02],[.34,PI*.02],[.56,-PI*.02]].forEach(function(p,i){var f=frame(R,.13,.17,portraitTex(i+1,['#4a3a2a','#2a3a4a','#3a2a3a','#2a4a3a'][i],['#2a2a5a','#6a2a2a','#2a5a3a','#4a3a2a'][i],['#2a1a10','#8a6a3a','#1a1a1a','#aaa'][i],['#e0b48c','#d8a880','#c99a72','#e8c4a0'][i],i%2),p[0],1.45,-3.74,p[1]);f.rotation.x=-.12;});
  cy(R,.1,.1,.06,gold,0,1.38,-3.72,[PI/2,0,0],24);cy(R,.085,.085,.07,M(0xf4eedc,.4),0,1.38,-3.69,[PI/2,0,0],24);cy(R,.07,.09,.05,gold,0,1.385,-3.72,[PI/2,0,0],20);
  /* כלי אח וסל עצים */
  cy(R,.1,.1,.02,IRON,1.12,.01,-3.62);cy(R,.012,.012,.8,IRON,1.12,.42,-3.62);[.0,.1,-.1].forEach(function(d,i){cy(R,.008,.008,.55-i*.05,IRON,1.12+d*.4,.35,-3.62+d*.3,[0,0,d*1.2]);});
  tor(R,.2,.02,M(0x8a6a3a,.9),1.5,.25,-3.6,[PI/2,0,0],PI*2,8,18);cy(R,.2,.17,.32,M(0x8a6a3a,.9),1.5,.17,-3.6,null,16);[[-.07,-.04],[.06,.05],[0,.0]].forEach(function(d){cy(R,.05,.05,.3,M(0x4a2c18,.95),1.5+d[0],.38,-3.6+d[1],[0,0,.1],10);});
  /* כורסה ליד האח */
  armchair(R,-2.05,-3.2,PI/4,0x7a1f2a,0x4a2a14);
  /* מנורת עמוד ליד האח */
  cy(R,.13,.15,.03,BRASS,2.25,.015,-3.15);cy(R,.015,.015,1.45,BRASS,2.25,.75,-3.15);cy(R,.12,.2,.28,ME(0xf6e2b0,0xffc060,.8),2.25,1.55,-3.15,null,18);glowSprite(2.25,1.5,-3.15,.9,.9,0xffb060,.4);
  /* --- ספה, שולחן קפה, שטיח --- */
  var rug=new T.Mesh(UP,MT(rugTex('#6a1a22','#d8b45a','#1c2f66'),0xffffff,1,0));rug.scale.set(1.75,2.5,1);rug.rotation.x=-PI/2;rug.rotation.z=PI/2;rug.position.set(-2.7,.021,.65);R.add(rug);
  sofa(R,-3.3,.55,PI/2,1.7,0x2a4a6a,[0xd8a64a,0x7a1f2a]);
  var ct1=grp(R,-2.5,0,.6,0);bx(ct1,.5,.045,.95,walnut,0,.4,0);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(p){con(ct1,.03,.38,walnut,p[0]*.2,.19,p[1]*.4,[PI,0,0]);});bx(ct1,.42,.02,.85,walnut,0,.14,0);
  /* סט תה */
  var teap=grp(ct1,0,.425,-.2,0);sp(teap,.075,.065,.075,M(0xf4f2ec,.25),0,.07,0);con(teap,.03,.03,M(0xf4f2ec,.25),0,.145,0);sp(teap,.015,.015,.015,gold,0,.17,0);cy(teap,.012,.02,.1,M(0xf4f2ec,.25),.1,.09,0,[0,0,-.9],8);tor(teap,.04,.01,M(0xf4f2ec,.25),-.09,.07,0,[0,0,0],PI*1.2,6,12);
  [[.12,.1],[-.12,.15]].forEach(function(p){cy(ct1,.05,.04,.01,M(0xf4f2ec,.25),p[0]*.5,.43,p[1]+.1);cy(ct1,.032,.026,.055,M(0xf4f2ec,.25),p[0]*.5,.46,p[1]+.1);});
  cy(ct1,.14,.12,.015,M(0xd8a64a,.3,.5),0,.43,.28,null,20);[[-.06,.28],[.05,.3],[0,.24]].forEach(function(p){var d=new T.Group();tor(d,.03,.016,M(0xc9853a,.8),0,0,0,[PI/2,0,0],PI*2,8,12);sp(d,.025,.01,.025,WHITE,0,.01,0);d.position.set(p[0],.455,p[1]);ct1.add(d);});
  [[0,.35,.0],[.04,.355,.06]].forEach(function(p){});
  /* שולחנות צד ומנורות */
  [[-3.6,-.62],[-3.6,1.62]].forEach(function(p,i){var s=grp(R,p[0],0,p[1],0);cy(s,.2,.2,.04,walnut,0,.6,0,null,20);cy(s,.025,.04,.58,walnut,0,.3,0);cy(s,.14,.15,.03,walnut,0,.02,0);lamp(R,p[0],.62,p[1],i?0xffe9b0:0xf6d8b0,1);});
  /* וילונות לחלון המערבי */
  var cur=MT(TX.fabric,0x7a2a3a,.95,0,true);[-.46,1.6].forEach(function(z){for(var i=0;i<4;i++){cy(R,.05,.05,2.9,cur,-3.88+(i%2)*.03,1.55,z-.13+i*.085,null,8);}});
  cy(R,.025,.025,2.2,gold,-3.9,2.95,.57,[PI/2,0,0],8);[-.4,1.52].forEach(function(z){sp(R,.04,.04,.04,gold,-3.9,2.95,z-.1);});
  /* גלריית תמונות משפחתיות על הקיר המערבי */
  [[-1.78,1.9,.34,.44],[-1.3,2.05,.3,.38],[-.88,1.82,.34,.44],[-1.55,1.4,.28,.36],[-1.05,1.38,.3,.38]].forEach(function(p,i){frame(R,p[2],p[3],portraitTex(i+10,['#5a4a3a','#3a4a5a','#4a3a4a','#3a5a4a','#5a3a3a'][i],['#2a2a5a','#8a2a2a','#2a5a3a','#6a5a3a','#4a2a5a'][i],['#2a1a10','#8a6a3a','#1a1a1a','#bbb','#5a3a1a'][i],['#e0b48c','#d8a880','#c99a72','#e8c4a0','#d6a67c'][i],i%2==1),-3.94,p[1],p[0],PI/2,i%2?BRASS:M(0x3a2412,.5));});
  decoy(-3.88,1.7,-1.3,.3,['תמונות המשפחה על הקיר 📷: סבא בחנוכה 1962, בחליפה. הוא היחיד שחייך.','בתמונה אחת מישהו מחזיק סופגנייה ענקית. התמונה מצולמת מרחוק, כמו דג שתפסו.','מתחת למסגרת חרוט: "משפחה = אנשים שלא תבחרו, אבל תמיד תאכלו איתם סופגניות". 🍩']);
  /* --- ארון צד עם סידור חנוכה (בצד המערבי הצפוני) --- */
  var sb=grp(R,-3.72,0,-3.0,PI/2);bx(sb,1.2,.7,.44,oak,0,.5,0);bx(sb,1.26,.05,.48,walnut,0,.875,0);[-1,1].forEach(function(s){bx(sb,.03,.62,.02,walnut,s*.3,.5,.225);});bx(sb,.58,.62,.02,M(0x6a4424,.6),-.3,.5,.225);bx(sb,.58,.62,.02,M(0x6a4424,.6),.3,.5,.225);[-.3,.3].forEach(function(x){sp(sb,.02,.02,.02,BRASS,x*.15+(x<0?.22:-.22),.5,.24);});[[-.55,-.17],[.55,-.17],[-.55,.17],[.55,.17]].forEach(function(p){cy(sb,.035,.025,.15,walnut,p[0],.075,p[1]);});
  var top=grp(R,-3.72,.9,-3.0,0);
  bx(top,.36,.004,1.0,M(0x1d3a7a,1),0,.004,0);bx(top,.36,.005,.12,M(0xf4f2ec,1),0,.006,0);
  [-.38,-.12,.14].forEach(function(z){plate(top,.09,.0,.0,z,0xf6f4ee);});
  [-.38,.14].forEach(function(z){var d=grp(top,0,.014,z,0);tor(d,.032,.017,M(0xc9853a,.8),0,.017,0,[PI/2,0,0],PI*2,8,12);sp(d,.026,.01,.026,WHITE,0,.036,0);});
  /* קערת סביבונים וגלט */
  sp(top,.1,.07,.1,M(0xc9a24a,.3,.7),0,.07,.38);cy(top,.1,.1,.01,M(0xc9a24a,.3,.7),0,.135,.38);for(var i=0;i<4;i++){var dr=grp(top,rnd(-.04,.04),.14+i*.02,.38+rnd(-.04,.04),rnd(0,6));bx(dr,.035,.035,.035,M([0x2a58b8,0xb82a58,0xd9a441,0x2a9a5a][i],.5),0,0,0);con(dr,.022,.03,M([0x2a58b8,0xb82a58,0xd9a441,0x2a9a5a][i],.5),0,-.032,0,[PI,0,0],4);}
  for(var q=0;q<10;q++)cy(top,.014,.014,.004,BRASS,rnd(-.1,.1),.012+(q%3)*.004,-.38+rnd(-.1,.1)*.0+.02+rnd(-.05,.05),null,10);
  [-.12,.12].forEach(function(dz){candlestick(top,.0,.01,.03+dz*.0,.8);});
  /* שולחן האוכל (שולחן החנוכייה): צלחות מוכנות לארוחה בצד הקדמי */
  [[-.95,-2.17],[-.5,-2.17],[.5,-2.17],[.95,-2.17]].forEach(function(p,i){plate(R,.075,p[0],.9,p[1],i%2?0xe7eef8:0xf6f4ee);var d=grp(R,p[0],.915,p[1],0);tor(d,.028,.015,M(0xc9853a,.8),0,.015,0,[PI/2,0,0],PI*2,8,12);sp(d,.022,.009,.022,WHITE,0,.033,0);});
  for(var g1=0;g1<12;g1++)cy(R,.013,.013,.004,gold,rnd(-1.0,1.0),.907,-2.17+rnd(-.05,.03),null,10);
  [-1.15,1.15].forEach(function(x){cy(R,.022,.02,.1,M(0xaa2a3a,.3,.2),x,.96,-3.0,null,10);});
  /* --- שעון סבא --- */
  var clk=grp(R,-.85,0,3.78,Math.PI),cw=WOOD(0x4a2a14,.45);
  bx(clk,.42,.28,.3,cw,0,.14,0);bx(clk,.04,1.3,.24,cw,-.14,.93,0);bx(clk,.04,1.3,.24,cw,.14,.93,0);bx(clk,.32,.12,.24,cw,0,.34,0);bx(clk,.32,.14,.24,cw,0,1.5,0);bx(clk,.24,1.2,.02,M(0x120a05,.8),0,.93,-.09);bx(clk,.24,1.0,.012,GLASS,0,.93,.11);
  bx(clk,.44,.06,.32,cw,0,1.57,0);bx(clk,.4,.5,.28,cw,0,1.85,0);bx(clk,.46,.05,.32,cw,0,2.12,0);con(clk,.2,.12,cw,0,2.2,0,null,4).rotation.y=PI/4;sp(clk,.03,.03,.03,BRASS,0,2.3,0);
  var fc=ct(128,128,function(g,w,h){g.fillStyle='#f4eedc';g.beginPath();g.arc(64,64,60,0,6.3);g.fill();g.strokeStyle='#2a1a0a';g.lineWidth=3;g.stroke();g.fillStyle='#222';g.font='bold 15px serif';g.textAlign='center';g.textBaseline='middle';['XII','I','II','III','IIII','V','VI','VII','VIII','IX','X','XI'].forEach(function(n,i){var a=i/12*6.283-1.5708;g.fillText(n,64+Math.cos(a)*46,64+Math.sin(a)*46);});g.strokeStyle='#111';g.lineWidth=4;g.beginPath();g.moveTo(64,64);g.lineTo(64,28);g.stroke();g.lineWidth=3;g.beginPath();g.moveTo(64,64);g.lineTo(88,74);g.stroke();});
  var face=new T.Mesh(UP,MB(fc,true));face.scale.set(.34,.34,1);face.position.set(0,1.87,.145);clk.add(face);
  var pb=grp(clk,0,1.28,.0,0);var rod=cy(pb,.006,.006,.55,BRASS,0,-.275,0);var bob=cy(pb,.07,.07,.02,BRASS,0,-.5,0,[PI/2,0,0],20);
  [clk].forEach(function(c){c.updateMatrixWorld(true);});
  /* מטוטלת מנותקת: עצמאית כי מונפשת */
  clk.remove(pb);pb.position.set(-.85,1.38,3.78-.02);scene.add(pb);var pbm=[M(0xc9a24a,.3,.85)];
  ANIM.push(function(t){pb.rotation.z=Math.sin(t*3.14)*.22;});
  decoy(-.85,1.4,3.6,.34,['שעון הסבא מתקתק… ומראה 12:00 בדיוק כשחושבים עליו 🕰️','עובדה: נרות החנוכה נדלקים אחרי צאת הכוכבים ואמורים לדלוק לפחות חצי שעה. כדאי להסתכל בשעון.','"שעה זמנית" בהלכה = 1/12 מהיום. בחנוכה היא קצרה, ולכן הסופגניות נגמרות מהר.']);
  /* --- נבל בפינה הדרום־מזרחית --- */
  var hp=grp(R,3.5,0,3.55,PI/2*-1+PI);
  var hw=WOOD(0x7a4a24,.4);cy(hp,.03,.03,1.6,hw,-.2,.8,0);cy(hp,.05,.07,.08,BRASS,-.2,.04,0);bx(hp,.1,1.3,.18,hw,.24,.62,0,[0,0,.17]);tor(hp,.42,.025,hw,-.2+.42,1.55,0,[0,0,PI/2*0+PI*0],PI*.52,6,24).rotation.set(0,0,PI*.5);
  for(var s=0;s<12;s++){var u=s/11,x0=-.2+.04+u*.38,y0=1.53-.07*Math.sin(u*PI*.5)-u*.05;var l=Math.max(.2,1.4-u*1.0-.0);cy(hp,.003,.003,l*.95,M(0xf2eadc,.5),x0+.02,.1+l*.5,0,[0,0,.0]);}
  decoy(3.45,1.0,3.35,.3,['נבל קטן ליד הקיר 🎶. מישהו ניסה לנגן "מעוז צור" ויצא "עוז צור" בלי הבית האחרון.','כינור דוד: לפי המסורת דוד המלך ניגן בכינור, והלווים שרו בבית המקדש בכלי נגן.','שתי מיתרים כבר קרועים… אחד מהם בטח היה "דו" ארוך.']);
  /* --- גלובוס בפינה הדרום־מערבית --- */
  var gl=grp(R,-3.68,0,3.66,0);[[0,.0],[2.1,0],[4.2,0]].forEach(function(p){cy(gl,.015,.02,.8,walnut,Math.sin(p[0])*.22,.4,Math.cos(p[0])*.22,[Math.cos(p[0])*.25,0,-Math.sin(p[0])*.25],6);});
  var gt=ct(256,128,function(g,w,h){g.fillStyle='#2a6aa8';g.fillRect(0,0,w,h);g.fillStyle='#4a8a3a';[[30,40,30,18],[90,70,24,20],[140,38,40,16],[190,60,30,26],[230,30,18,10],[60,95,26,10]].forEach(function(c){g.beginPath();g.ellipse(c[0],c[1],c[2],c[3],0,0,6.3);g.fill();});g.fillStyle='#f0f0f0';g.fillRect(0,0,w,8);g.fillRect(0,h-8,w,8);});
  var gs=new T.Mesh(new T.SphereGeometry(.2,20,14),MT(gt,0xffffff,.55,0));gs.position.set(0,.92,0);gs.rotation.z=.4;gl.add(gs);tor(gl,.23,.012,BRASS,0,.92,0,[0,PI/2,.4],PI*2,6,28);
  /* --- פינות ירוקות נוספות, שטיח הסבת פינת האח --- */
  var hr=new T.Mesh(UP,MT(rugTex('#1c2f66','#d8b45a','#6a1a22'),0xffffff,1,0));hr.scale.set(1.5,.6,1);hr.rotation.x=-PI/2;hr.position.set(0,.023,-3.2);R.add(hr);
  flush(R);
}
/* ================= חדר ההפקה ================= */
function rod(g,x1,y1,z1,x2,y2,z2,r,m,s){var a=new T.Vector3(x1,y1,z1),b=new T.Vector3(x2,y2,z2),d=b.clone().sub(a),len=d.length();var o=new T.Mesh(cylG(r,r,len,s||8),m);o.position.copy(a).add(b).multiplyScalar(.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());g.add(o);return o;}
function tube(g,pts,r,m){var cv=new T.CatmullRomCurve3(pts.map(function(p){return new T.Vector3(p[0],p[1],p[2]);}));var o=new T.Mesh(new T.TubeGeometry(cv,24,r,6,false),m);g.add(o);return o;}
function lightStand(g,x,z,ry,h,col){var a=grp(g,x,0,z,ry);[0,2.1,4.2].forEach(function(p){rod(a,0,h*.35,0,Math.sin(p)*.32,0,Math.cos(p)*.32,.012,IRON,6);});cy(a,.014,.014,h,IRON,0,h/2,0,null,6);cy(a,.02,.02,.1,IRON,0,h*.35,0,null,8);
  bx(a,.28,.26,.2,M(0x1c1c20,.5,.4),0,h+.12,.0,[.2,0,0]);cy(a,.1,.13,.1,M(0x333338,.4,.6),0,h+.12,.2,[PI/2+.2,0,0],14);cy(a,.09,.09,.01,ME(0xfff4d8,0xfff0c8,1.4),0,h+.14,.255,[PI/2+.2,0,0],14);[-1,1].forEach(function(s){bx(a,.01,.2,.1,IRON,s*.16,h+.14,.17);});return a;}
function dchair(g,x,z,ry,txt){var a=grp(g,x,0,z,ry),wd=WOOD(0x6a4424,.55),cv=ct(128,64,function(c,w,h){c.fillStyle='#1a1a1e';c.fillRect(0,0,w,h);c.fillStyle='#f0e4c8';c.font='bold 30px Arial, sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(txt,w/2,h/2);c.strokeStyle='#d8a64a';c.lineWidth=3;c.strokeRect(4,4,w-8,h-8);});
  [-1,1].forEach(function(s){rod(a,s*.24,0,-.2,s*.24,.5,.2,.014,wd,6);rod(a,s*.24,0,.2,s*.24,.5,-.2,.014,wd,6);rod(a,s*.24,.55,.2,s*.24,.55,-.22,.016,wd,6);rod(a,s*.24,.56,-.22,s*.24,1.0,-.22,.014,wd,6);bx(a,.04,.04,.5,wd,s*.26,.75,.0);});
  bx(a,.46,.03,.4,M(0x1a1a1e,.9),0,.55,0);pln(a,.44,.2,MB(cv),0,.9,-.21,[0,0,0]);pln(a,.44,.2,M(0x1a1a1e,.9),0,.9,-.215,[0,PI,0]);return a;}
function barsTex(){return ct(128,72,function(g,w,h){var cols=['#c0c0c0','#c0c000','#00c0c0','#00c000','#c000c0','#c00000','#0000c0'];for(var i=0;i<7;i++){g.fillStyle=cols[i];g.fillRect(i*w/7,0,w/7+1,h*.68);}g.fillStyle='#0000c0';g.fillRect(0,h*.68,w,h*.12);g.fillStyle='#111';g.fillRect(0,h*.8,w,h*.2);});}
function studio(){
  var R=new T.Group(),cx=0,cz=7.6,dk=M(0x1c1c20,.5,.5);
  /* --- מסך ירוק (כרומה) על הקיר המערבי + תאורה --- */
  bx(R,.06,2.7,3.1,WOOD(0x2a2a30,.6),-3.96,1.45,6.15);bx(R,.04,2.5,2.9,ME(0x19c43a,0x0c6a1e,.6),-3.925,1.45,6.15);bx(R,.7,.02,3.1,M(0x19a830,.9),-3.6,.011,6.15);
  lightStand(R,-3.0,4.85,-.4,1.7);lightStand(R,-3.0,7.4,-PI+.4,1.9);
  /* --- שולחן ניטור + שלושה מסכים --- */
  var ds=grp(R,-.5,0,4.45,0),wd=WOOD(0x2a2a30,.5);bx(ds,2.2,.05,.6,wd,0,.75,0);[-1,1].forEach(function(s){bx(ds,.05,.75,.55,wd,s*1.05,.375,0);});bx(ds,2.1,.03,.4,wd,0,.3,.05);
  bx(ds,.5,.03,.18,M(0x111114,.5),.2,.775,.18);for(var i=0;i<20;i++)bx(ds,.03,.012,.03,M(i%5===0?0x884444:0x888890,.6),.0+(i%10)*.04-.02,.795+(i>9?.0:.0),.15+(i>9?.05:0));
  var chr=grp(R,-.5,0,5.25,PI);cy(chr,.22,.22,.08,M(0x1a1a20,.7),0,.5,0,null,16);bx(chr,.4,.4,.06,M(0x1a1a20,.7),0,.82,.2,[.15,0,0]);cy(chr,.02,.02,.4,IRON,0,.25,0);[0,1.26,2.52,3.78,5.04].forEach(function(p){rod(chr,0,.06,0,Math.sin(p)*.22,.02,Math.cos(p)*.22,.012,IRON,6);});
  var mons=[];[[-.95,.58],[-.35,.58],[.25,.58]].forEach(function(p,k){var cv=document.createElement('canvas');cv.width=128;cv.height=72;var tx=new T.CanvasTexture(cv);tx.encoding=T.sRGBEncoding;
    var m=new T.Mesh(UP,new T.MeshBasicMaterial({map:tx}));m.scale.set(.5,.28,1);m.position.set(-.5+p[0]+.0,1.1,4.15+.25);m.position.x=-.5+p[0]+.3;m.position.z=4.3;scene.add(m);mons.push({cv:cv,tx:tx,k:k});
    bx(R,.54,.32,.04,M(0x0c0c10,.4),m.position.x,1.1,4.28);cy(R,.01,.01,.15,IRON,m.position.x,.86,4.3,null,6);bx(R,.2,.015,.14,IRON,m.position.x,.785,4.32);});
  var ph=0;ANIM.push(function(t){if(t-ph<.22)return;ph=t;mons.forEach(function(o){var g=o.cv.getContext('2d'),w=128,h=72,i;
    if(o.k===0){g.drawImage(o.bars||(o.bars=barsTex().image),0,0);g.fillStyle='rgba(255,255,255,.12)';g.fillRect(0,(t*30)%h,w,6);g.fillStyle='#fff';g.font='bold 9px monospace';g.fillText('REC '+(t|0)%60+':'+('0'+((t*25|0)%25)).slice(-2),6,66);}
    else if(o.k===1){var d=g.createImageData(w,h);for(i=0;i<d.data.length;i+=4){var v=Math.random()*255|0;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255;}g.putImageData(d,0,0);}
    else{g.fillStyle='#08121c';g.fillRect(0,0,w,h);g.strokeStyle='#3ad0ff';g.lineWidth=1.5;g.beginPath();for(i=0;i<w;i+=2){var y=h/2+Math.sin(i*.15+t*5)*14*Math.sin(i*.03+t);g[i?'lineTo':'moveTo'](i,y);}g.stroke();g.fillStyle='#3ad0ff';g.font='bold 9px Arial';g.fillText('● LIVE  CAM 2',6,12);}
    o.tx.needsUpdate=true;});});
  var ml=new T.PointLight(0x6ab8ff,.55,4.5,1.6);ml.position.set(-.5,1.5,4.9);scene.add(ml);
  /* --- כיסאות במאי + שולחן קטן --- */
  dchair(R,1.1,5.65,PI+.25,'במאי');dchair(R,2.0,5.75,PI-.2,'הפקה');
  var tb=grp(R,1.55,0,5.0,0);cy(tb,.2,.2,.03,WOOD(0x6a4424,.5),0,.55,0,null,18);cy(tb,.02,.02,.55,IRON,0,.27,0,null,6);mug(tb,.05,.565,.02,0xc0392b);bx(tb,.18,.01,.12,M(0xf4f2ec,.9),-.06,.57,-.05,[0,.3,0]);
  /* --- מתלה בגדים --- */
  var rk=grp(R,3.0,0,5.1,0);[-1,1].forEach(function(s){cy(rk,.015,.015,1.75,SILVER,s*.65,.9,0,null,8);bx(rk,.06,.04,.6,SILVER,s*.65,.03,0);[-.28,.28].forEach(function(z){cy(rk,.03,.03,.03,IRON,s*.65,.025,z,[0,0,PI/2],8);});});
  cy(rk,.014,.014,1.4,SILVER,0,1.7,0,[0,0,PI/2],8);
  var gcols=[0x7a1f2a,0x1f4f8a,0xd8b44a,0x2a6a3a,0xe8e0d0,0x5a2a6a,0x8a8a92,0xaa5a2a,0x1d3a7a];
  for(var gi=0;gi<9;gi++){var gx=-.6+gi*.15;cy(rk,.003,.003,.1,SILVER,gx,1.67,0,null,4);bx(rk,.12,.7+(gi%3)*.06,.07+(gi%2)*.03,FAB(gcols[gi]),gx,1.2,0,[0,.15*((gi%3)-1),0]);}
  sp(rk,.2,.07,.2,M(0xcfa24a,.4,.7),-.25,1.85,0);sp(rk,.14,.12,.14,M(0xb8b8c0,.35,.8),.35,1.9,0);con(rk,.1,.14,M(0x7a1f2a,.8),.0,1.95,0,null,12);
  decoy(3.0,1.2,5.1,.7,['מתלה התלבושות 👗: חולצה של יהודה המכבי (מידה XXL), שמלת אסתר המלכה, וחליפת "מתייוון" עם תווית מחיר של 15 ₪.','בתווית של אחד המעילים כתוב: "אל תשאירו אותי עם הבמאי, הוא שוב ישים עליי מייק".','עובדה: ביוון העתיקה לבשו כיטון, ובחנוכה לובשים… סופגניות. כלומר קפה על הסוודר.']);
  /* --- שולחן איפור עם מראה נורות --- */
  var mk=grp(R,3.62,0,7.3,-PI/2);bx(mk,1.3,.05,.5,WOOD(0xeadfce,.4),0,.74,0);[-1,1].forEach(function(s){bx(mk,.05,.72,.46,WOOD(0xeadfce,.4),s*.62,.37,0);});bx(mk,1.2,.2,.42,WOOD(0xdacdb6,.4),0,.6,0);
  bx(mk,1.1,.78,.03,M(0xb8cadb,.08,.7),0,1.35,-.22);
  for(var bi=0;bi<22;bi++){var u=bi/22,bxp,byp;if(bi<7){bxp=-.55+bi*.183;byp=.95}else if(bi<14){bxp=-.55+(bi-7)*.183;byp=1.75}else if(bi<18){bxp=-.57;byp=1.05+(bi-14)*.2}else{bxp=.57;byp=1.05+(bi-18)*.2}
    sp(mk,.032,.032,.032,ME(0xfff4d8,0xffe9b0,1.6),bxp,byp,-.2);}
  bx(mk,1.18,.88,.02,M(0x3a3a3e,.5),0,1.35,-.235);
  glowSprite(3.5,1.4,7.3,1.6,1.1,0xffe9c0,.28);
  cy(mk,.04,.035,.09,M(0xe6e6ee,.4),-.4,.82,.05);for(var bs=0;bs<4;bs++)rod(mk,-.4,.87,.05,-.4+(bs-1.5)*.025,1.0,.05,.004,M(0x8a6a3a,.8),4);
  cy(mk,.09,.09,.02,M(0xe8c4a0,.5),.05,.76,.08);cy(mk,.06,.06,.03,M(0xaa3a4a,.4),.3,.77,.1);bx(mk,.14,.12,.002,M(0xf4eedc,.5),.45,.8,.0);
  var st=grp(R,2.85,0,7.35,0);cy(st,.2,.2,.08,M(0x7a1f2a,.7),0,.5,0,null,16);[0,2.1,4.2].forEach(function(p){rod(st,Math.sin(p)*.12,.46,Math.cos(p)*.12,Math.sin(p)*.22,0,Math.cos(p)*.22,.012,IRON,6);});
  decoy(3.8,1.3,7.3,.45,['מראת האיפור 💡: 22 נורות. 21 דולקות. מישהו מקווה שזה לא הרמז.','מי שמתאפר לפני סרט על חנוכה צריך לזכור: להניח אבקה, לא סופגנייה.','פתק על המראה: "אל תגעו – השעווה על הנרות של הצוות, לא על החנוכייה".']);
  /* --- בום מיקרופון על חצובה --- */
  var bm=grp(R,1.7,0,7.7,0);[0,2.1,4.2].forEach(function(p){rod(bm,0,.7,0,Math.sin(p)*.38,0,Math.cos(p)*.38,.015,IRON,6);});cy(bm,.02,.02,1.9,IRON,0,.95,0,null,8);cy(bm,.035,.035,.1,IRON,0,1.9,0,null,8);
  rod(bm,.0,1.95,.0,-.75,2.35,.95,.014,M(0x2a2a30,.4,.6),8);rod(bm,.0,1.95,.0,.35,1.85,-.4,.012,IRON,8);cy(bm,.06,.06,.1,M(0x222,.7),.35,1.82,-.4,null,10);
  sp(bm,.06,.06,.15,M(0x6a6a6a,1),-.75,2.35,.98,[.4,0,0]);sp(bm,.032,.032,.1,M(0x111,.4,.5),-.75,2.35,.98,[.4,0,0]);
  /* --- חבילות כבלים --- */
  var cb=M(0x151518,.8);
  tube(R,[[-.2,.02,6.8],[-.1,.02,6.2],[-.4,.02,5.5],[-.7,.02,4.9],[-.8,.5,4.5]],.016,cb);tube(R,[[.1,.02,6.8],[.5,.025,6.0],[.1,.02,5.3],[-.2,.02,4.7],[-.2,.5,4.5]],.014,cb);
  tube(R,[[-.1,.02,6.9],[.3,.02,7.1],[1.0,.025,7.4],[1.5,.02,7.6],[1.7,.02,7.7]],.014,M(0x3a3a2a,.8));tube(R,[[-2.9,.02,10.2],[-2.2,.02,9.7],[-2.0,.02,9.0],[-1.2,.02,8.4]],.015,cb);
  [[-.5,.02,6.5],[.4,.02,5.9]].forEach(function(p){tor(R,.08,.014,cb,p[0],p[1],p[2],[PI/2,0,0],PI*2,6,16);tor(R,.07,.014,cb,p[0],p[1]+.025,p[2],[PI/2,0,0],PI*2,6,16);});
  /* --- סט קליפבורד על קופסת תקליטים --- */
  var cs=grp(R,3.2,0,6.55,.3);bx(cs,.62,.5,.4,M(0x2a2a30,.5,.4),0,.25,0);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(p){bx(cs,.05,.05,.05,SILVER,p[0]*.3,.02,p[1]*.19);bx(cs,.05,.05,.05,SILVER,p[0]*.3,.48,p[1]*.19);});
  for(var cl=0;cl<5;cl++){var cbd=grp(cs,rnd(-.04,.04),.52+cl*.025,rnd(-.03,.03),rnd(-.25,.25));bx(cbd,.4,.02,.3,M(0x16161a,.5),0,0,0);bx(cbd,.4,.025,.05,M(0xe8e8e8,.5),0,.02,-.15);for(var st2=0;st2<4;st2++)bx(cbd,.04,.026,.052,M(0x16161a,.5),-.15+st2*.1,.02,-.15);}
  decoy(3.2,.8,6.55,.4,['הערימה של לוחות קלאקטה 🎬: "אקשן", "קאט", "שוב", "שוב שוב" ו"קאט! למה היית צריך לצחוק?".','על הלוח העליון נכתב בגיר: "המתייוון לא שיחק כאן, הוא רק צילם".']);
  /* --- פסי תאורה ותחמושת תאורה על התקרה --- */
  [6.9,8.9].forEach(function(z,i){rod(R,-3.4,3.0,z,3.4,3.0,z,.03,SILVER,8);rod(R,-3.4,2.88,z,3.4,2.88,z,.03,SILVER,8);for(var k=0;k<=6;k++)rod(R,-3.4+k*1.133,2.88,z,-3.4+k*1.133,3.0,z,.012,SILVER,5);
    for(var s=0;s<4;s++){var lx=-2.5+s*1.65,l=grp(R,lx,2.72,z,PI/2*(i?1:-1)+(i?.1:-.1));bx(l,.08,.04,.04,IRON,0,.18,0);cy(l,.1,.13,.22,M(0x2a2a30,.4,.7),0,0,.1,[PI/2-.5,0,0],14);cy(l,.1,.1,.01,ME(0xfff4d8,0xfff0c8,1.2),0,-.1,.2,[PI/2-.5,0,0],14);}});
  /* --- פוסטרים וקצף אקוסטי --- */
  var pos=[['המכבים: הסרט','#1b2f6b','#ffd27a'],['סופגנייה 3: הנקמה','#6a1a22','#ffe9b0'],['ליל נרות','#0e3a3a','#ffe9b0']];
  pos.forEach(function(p,i){var tx=ct(128,176,function(g,w,h){var gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,p[1]);gr.addColorStop(1,'#08080c');g.fillStyle=gr;g.fillRect(0,0,w,h);g.fillStyle=p[2];g.beginPath();g.arc(w/2,60,26,0,6.3);g.fill();g.fillStyle=p[1];g.beginPath();g.arc(w/2+8,54,23,0,6.3);g.fill();g.fillStyle=p[2];g.font='bold 20px Arial, sans-serif';g.textAlign='center';var t=p[0].split(' ');t.forEach(function(wd,j){g.fillText(wd,w/2,112+j*22);});g.strokeStyle=p[2];g.lineWidth=3;g.strokeRect(3,3,w-6,h-6);});
    var f=grp(R,.9+i*1.1,1.9,4.14,0);bx(f,.58,.78,.03,M(0x14141a,.5),0,0,0);pln(f,.52,.72,MB(tx),0,0,.02);});
  var foam=ct(64,64,function(g,w,h){g.fillStyle='#2a2a30';g.fillRect(0,0,w,h);for(var y=0;y<4;y++)for(var x=0;x<4;x++){var gr=g.createRadialGradient(x*16+8,y*16+8,1,x*16+8,y*16+8,10);gr.addColorStop(0,'#4a4a52');gr.addColorStop(1,'#16161a');g.fillStyle=gr;g.fillRect(x*16,y*16,16,16);}});
  var fm=new T.Mesh(UP,MT(rep(foam,4,3),0xffffff,.95,0));fm.scale.set(2.2,1.9,1);fm.rotation.y=-PI/2;fm.position.set(3.94,1.6,5.2);R.add(fm);
  /* --- ארגז כלי עבודה/קופסאות מסגרת ו"סטנד" בד דגל --- */
  var fc2=grp(R,-3.3,0,10.15,.2);bx(fc2,.8,.5,.55,M(0x2a2a30,.5,.4),0,.25,0);bx(fc2,.7,.4,.45,M(0x34343a,.5,.4),.05,.7,0,[0,.15,0]);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(p){bx(fc2,.06,.06,.06,SILVER,p[0]*.38,.03,p[1]*.26);bx(fc2,.06,.06,.06,SILVER,p[0]*.38,.5,p[1]*.26);});
  /* סלילי סרט על הארגז */
  [[-.15,.0],[.2,.0]].forEach(function(p){cy(R,.15,.15,.04,M(0x1a1a20,.4,.5),-3.3+p[0],.95,10.15+p[1],[PI/2,0,0],24);cy(R,.04,.04,.05,SILVER,-3.3+p[0],.95,10.15+p[1],[PI/2,0,0],10);});
  flush(R);
}
/* ================= המוסך ================= */
function tire(g,x,y,z,r,rot){var a=grp(g,x,y,z,0);if(rot)a.rotation.set(rot[0],rot[1],rot[2]);var tm=M(0x111114,.92);tor(a,r*.75,r*.3,tm,0,0,0,[PI/2,0,0],PI*2,10,22);tor(a,r*.75,r*.05,M(0x1d1d22,.9),0,r*.2,0,[PI/2,0,0],PI*2,6,22);cy(a,r*.45,r*.45,r*.3,M(0x8a8a92,.35,.8),0,0,0,null,16);return a;}
function jerry(g,x,z,ry,col){var a=grp(g,x,0,z,ry);bx(a,.34,.46,.16,M(col,.5),0,.28,0);bx(a,.12,.12,.16,M(col,.5),-.1,.55,0);tor(a,.06,.012,M(col,.5),-.08,.58,0,[0,0,0],PI,6,10);cy(a,.025,.025,.06,M(0x222,.5),.1,.55,0,null,8);bx(a,.34,.02,.17,M(0x000,.8),0,.28,0);return a;}
function oilcan(g,x,y,z,col){cy(g,.05,.05,.12,M(col,.45,.3),x,y+.06,z,null,12);cy(g,.015,.015,.07,SILVER,x+.03,y+.15,z,[0,0,-.9],6);cy(g,.02,.02,.01,SILVER,x,y+.125,z,null,8);}
function paintcan(g,x,y,z,col){cy(g,.07,.07,.13,M(0xb8b8c0,.4,.6),x,y+.065,z,null,14);cy(g,.067,.067,.012,M(col,.5),x,y+.134,z,null,14);cy(g,.072,.072,.012,M(0xb8b8c0,.3,.8),x,y+.14,z,null,14);}
function garage(){
  var R=new T.Group(),cx=8.6,cz=7.6,steel=M(0xc4c8d0,.35,.8),red=M(0xb02820,.45,.3),bench=WOOD(0x8a6a3a,.7);
  /* --- שולחן עבודה ולוח כלים --- */
  var wb=grp(R,5.5,0,4.5,0);bx(wb,2.4,.07,.7,bench,0,.9,0);[-1,1].forEach(function(s){bx(wb,.07,.9,.64,bench,s*1.1,.45,0);});bx(wb,2.2,.05,.6,bench,0,.25,0);bx(wb,.7,.5,.62,M(0x2a3a4a,.5,.3),.65,.6,0);[0,1].forEach(function(i){bx(wb,.64,.02,.01,M(0x111,.8),.65,.5+i*.2,.31);bx(wb,.1,.015,.02,SILVER,.65,.56+i*.2,.32);});
  cy(wb,.035,.035,.14,steel,-.9,.99,-.2,null,10);bx(wb,.14,.1,.12,M(0x2a3a8a,.5,.4),-.9,.99,-.15);bx(wb,.05,.2,.05,steel,-.9,1.12,-.15);
  bx(wb,.25,.05,.1,M(0x2f6a3a,.5,.3),-.2,.96,.1,[0,.5,0]);cy(wb,.04,.04,.12,M(0xdddddd,.2),.2,.99,.0,null,12);cy(wb,.045,.045,.02,M(0xb02820,.5),.2,1.06,0,null,12);
  rod(wb,.2,.93,.15,.55,.93,.12,.01,steel,6);cy(wb,.02,.02,.2,M(0x4a2a14,.8),.95,.94,.12,[0,0,PI/2],8);bx(wb,.1,.05,.04,steel,1.07,.94,.12);
  var lp=grp(wb,.2,.935,-.25,0);cy(lp,.05,.06,.03,IRON,0,0,0,null,12);rod(lp,0,0,0,.0,.3,-.1,.01,IRON,6);rod(lp,0,.3,-.1,.15,.38,-.08,.01,IRON,6);cy(lp,.07,.1,.1,M(0x2a6a3a,.5,.3),.17,.35,-.08,[0,0,.4],14);glowSprite(5.7,1.28,4.3,.5,.5,0xffd890,.5);
  var pt=ct(256,128,function(g,w,h){g.fillStyle='#c9a86a';g.fillRect(0,0,w,h);for(var y=6;y<h;y+=12)for(var x=6;x<w;x+=12){g.fillStyle='rgba(40,20,0,.5)';g.beginPath();g.arc(x,y,1.6,0,6.3);g.fill();}g.strokeStyle='#5a3a14';g.lineWidth=5;g.strokeRect(2,2,w-4,h-4);
    g.strokeStyle='#e8e0cc';g.lineWidth=3;g.setLineDash([]);g.beginPath();g.moveTo(14,100);g.lineTo(70,100);g.stroke();g.beginPath();g.arc(30,40,12,0,6.3);g.moveTo(42,40);g.lineTo(80,40);g.stroke();g.strokeRect(100,20,50,16);g.beginPath();g.moveTo(180,24);g.lineTo(215,24);g.lineTo(210,60);g.lineTo(185,60);g.closePath();g.stroke();});
  pln(R,2.4,1.1,MT(pt,0xffffff,.9,0),5.5,1.8,4.15);
  [[4.7,1.7],[5.0,1.75],[5.9,1.6],[6.3,1.7]].forEach(function(p,i){var h=grp(R,p[0],p[1],4.19,0);rod(h,0,.3,0,0,-.3,0,.012,steel,6);bx(h,.08,.05,.03,steel,0,.3,0);if(i===1){bx(h,.14,.07,.05,M(0x4a3a2a,.6),0,-.33,0);}if(i===2){tor(h,.07,.014,steel,0,-.26,0,[0,0,0],PI*1.6,6,12);}if(i===3){bx(h,.05,.26,.03,M(0xb02820,.6),0,.0,0);bx(h,.1,.04,.03,steel,0,-.15,0);}});
  [4.6,6.5].forEach(function(x,i){cy(R,.02,.02,.04,steel,x,1.2,4.2,[PI/2,0,0],6);});
  /* --- מנוע על כן, מנוף מנוע --- */
  var es=grp(R,11.4,0,9.1,.3),em=M(0x6a6e78,.45,.7);[-1,1].forEach(function(s){rod(es,s*.45,.45,-.3,s*.45,.45,.3,.02,M(0xc88820,.5,.4),6);rod(es,s*.45,.45,-.3,s*.45,.1,-.4,.02,M(0xc88820,.5,.4),6);rod(es,s*.45,.45,.3,s*.45,.1,.4,.02,M(0xc88820,.5,.4),6);[-.4,.4].forEach(function(z){cy(es,.05,.05,.04,IRON,s*.45,.05,z,[0,0,PI/2],10);});});rod(es,-.45,.45,0,.45,.45,0,.02,M(0xc88820,.5,.4),6);
  bx(es,.8,.3,.42,em,0,.64,0);[-1,1].forEach(function(s){bx(es,.8,.18,.2,M(0x5a5e68,.45,.7),0,.84,s*.17,[s*.6,0,0]);for(var f=0;f<7;f++)bx(es,.02,.2,.22,M(0x3a3e48,.5,.7),-.36+f*.12,.86,s*.18,[s*.6,0,0]);for(var pn=0;pn<4;pn++)cy(es,.013,.013,.12,M(0xe8e0c8,.4),-.3+pn*.2,.97,s*.24,[s*.6,0,0],6);});
  cy(es,.08,.08,.4,steel,0,.95,0,[0,0,PI/2],12);bx(es,.7,.06,.14,steel,0,1.0,0);tor(es,.1,.025,M(0x1a1a1e,.6),-.45,.65,0,[0,PI/2,0],PI*2,6,16);cy(es,.06,.06,.2,M(0x2a58b8,.5,.2),.15,.45,.25,null,12);cy(es,.07,.07,.05,IRON,-.43,.65,0,[0,0,PI/2],12);
  var hs=grp(R,10.0,0,9.0,-.1);[-1,1].forEach(function(s){rod(hs,-.1,.06,s*.5,1.0,.06,s*.5,.03,M(0xb02820,.5,.3),6);cy(hs,.04,.04,.04,IRON,-.1,.04,s*.5,[PI/2,0,0],8);cy(hs,.04,.04,.04,IRON,1.0,.04,s*.5,[PI/2,0,0],8);});rod(hs,-.1,.06,-.5,-.1,.06,.5,.03,M(0xb02820,.5,.3),6);
  rod(hs,-.05,.06,0,-.05,1.6,0,.04,M(0xb02820,.5,.3),8);rod(hs,.0,.6,0,.6,1.55,0,.025,steel,6);rod(hs,-.05,1.6,0,.95,1.75,0,.04,M(0xb02820,.5,.3),8);rod(hs,.95,1.75,0,1.4,1.7,0,.03,M(0xa02218,.5,.3),8);
  var chn=M(0x555860,.4,.8);for(var ch=0;ch<7;ch++)tor(hs,.025,.006,chn,1.4,1.62-ch*.05,0,[0,ch%2?PI/2:0,0],PI*2,5,10);tor(hs,.04,.01,chn,1.4,1.28,0,[0,0,0],PI*1.5,5,10);
  /* --- ערימות צמיגים --- */
  [[12.5,5.8,4],[12.0,6.35,3],[12.65,6.5,2]].forEach(function(p){for(var i=0;i<p[2];i++)tire(R,p[0]+rnd(-.02,.02),.12+i*.2,p[1]+rnd(-.02,.02),.34);});
  tire(R,4.62,.46,6.4,.34,[0,PI/2,0]);
  /* --- פחיות שמן וצבע על המדף ובמדפי הקיר הדרומי --- */
  [10.7,10.95,11.2,11.55,11.8,12.05,12.3,12.5].forEach(function(x,i){oilcan(R,x,.74,4.72,[0xd8b020,0x1d3a7a,0xb02820,0x2f6a3a][i%4]);});
  var sh=WOOD(0x6a4a2a,.7),shx=10.6,shz=10.86;
  [-1,1].forEach(function(s){bx(R,.05,2.1,.38,sh,shx+(s>0?2.5:0),1.05,shz);});for(var lv=0;lv<5;lv++){bx(R,2.55,.04,.38,sh,shx+1.25,.2+lv*.46,shz);}
  var pc=[0xb82a58,0x2a58b8,0xd9a441,0x2f7a4a,0xe8e0d0,0x7a2a8a,0xc0392b,0x1d9ad6];
  for(var lv2=0;lv2<4;lv2++)for(var k=0;k<7;k++){if((lv2*7+k)%5===4)continue;paintcan(R,shx+.2+k*.33,.22+lv2*.46,shz+((k+lv2)%2?.02:-.04),pc[(lv2*3+k)%8]);}
  bx(R,.3,.2,.2,M(0xaa8a5a,.8),shx+2.1,.3+.1,shz,[0,.1,0]);bx(R,.3,.25,.2,M(0x8a6a3a,.8),shx+1.7,1.58+.12,shz);
  /* --- ארון כלים אדום על גלגלים, מדחס אוויר, ג'ריקנים, סולם --- */
  var tb=grp(R,6.4,0,10.65,PI);bx(tb,.8,1.05,.5,red,0,.62,0);bx(tb,.84,.05,.54,steel,0,1.15,0);for(var d=0;d<5;d++){bx(tb,.74,.15,.02,M(0xd04030,.5,.3),0,.2+d*.19,.26);bx(tb,.3,.02,.03,steel,0,.25+d*.19,.28);}[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(p){cy(tb,.04,.04,.03,IRON,p[0]*.34,.05,p[1]*.2,[0,0,PI/2],8);});
  var ac=grp(R,7.35,0,10.6,0);cy(ac,.2,.2,.8,M(0x2a6a9a,.5,.3),0,.55,0,[0,0,PI/2],16);[[-.28],[.28]].forEach(function(p){rod(ac,p[0],.5,-.15,p[0],0,-.2,.02,IRON,6);rod(ac,p[0],.5,.15,p[0],0,.2,.02,IRON,6);});cy(ac,.06,.06,.1,steel,0,.78,0,null,10);cy(ac,.12,.12,.03,M(0xf4f2ec,.5),0,.88,0,[PI/2,0,0],14);
  jerry(R,5.2,10.65,.1,0xb02820);jerry(R,5.65,10.7,-.15,0x2f6a3a);
  var ld=grp(R,4.35,0,10.45,0);var lw=WOOD(0x9a7a4a,.7);[-.22,.22].forEach(function(s){rod(ld,0,2.3,s,.7,0,s,.022,lw,6);});for(var r2=0;r2<8;r2++){var u2=(r2+.8)/8.8;rod(ld,.7*(1-u2),2.3*u2,-.22,.7*(1-u2),2.3*u2,.22,.012,lw,5);}
  /* --- משאבת דלק עתיקה --- */
  var gp=grp(R,12.55,0,9.75,-PI/2),gpt=ct(128,96,function(g,w,h){g.fillStyle='#d8d4c0';g.fillRect(0,0,w,h);g.fillStyle='#b02820';g.fillRect(0,0,w,26);g.fillStyle='#fff';g.font='bold 20px Arial, sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('דלק מס׳ 1',w/2,14);g.fillStyle='#111';g.fillRect(14,36,100,28);g.fillStyle='#e8c030';g.font='bold 22px monospace';g.fillText('0008.00',w/2,51);g.fillStyle='#b02820';g.fillRect(0,76,w,20);});
  bx(gp,.5,.12,.4,M(0x8a8a92,.4,.5),0,.06,0);bx(gp,.4,1.2,.3,M(0xb02820,.45,.3),0,.72,0);pln(gp,.34,.28,MB(gpt),0,1.1,.155);bx(gp,.44,.06,.34,steel,0,1.34,0);cy(gp,.17,.17,.28,GLASS,0,1.5,0,null,16);cy(gp,.12,.12,.16,M(0xe8c030,.4,.2),0,1.46,0,null,12);sp(gp,.15,.06,.15,M(0xe8e0d0,.3,.2),0,1.67,0);
  tor(gp,.14,.02,IRON,.22,.7,.0,[0,PI/2,0],PI*1.5,6,16);rod(gp,.2,.82,.0,.26,.6,.0,.03,M(0x2a2a2e,.5,.5),6);
  decoy(12.55,1.15,9.75,.45,['משאבת דלק עתיקה ⛽. המונה מראה 8.00… בדיוק כמו ליטרים של שמן שהספיקו לשמונה ימים (זו בדיחה, הפך אחד בלבד).','ליד המשאבה שלט: "דלק: אור. תודה". מישהו שכח לשלם בשקל.','עובדה: לפי הגמרא (שבת כ"א ע"ב) נמצא רק פך אחד של שמן טהור, שהספיק ליום אחד, וקרה נס ודלק שמונה ימים.']);
  decoy(11.4,.8,9.1,.5,['מנוע V8 על כן 🔧: שמונה צילינדרים, כמו שמונה ימי חנוכה. מקרי? בטח.','על הגוש חרוט: "לא לנסות להדליק מנוע עם נרות חנוכה".','מישהו השאיר על המנוע סופגנייה. מכוניות לא אוהבות ריבה.']);
  /* --- לוחיות רישוי על הקיר המערבי ושלט ניאון --- */
  var lt=ct(512,256,function(g,w,h){g.fillStyle='#3a3a3e';g.fillRect(0,0,w,h);var cols=[['#f2e8a0','#111'],['#fff','#1d3a7a'],['#e8c030','#222'],['#2a5a2a','#fff'],['#fff','#aa2222'],['#f2e8a0','#111'],['#1d3a7a','#fff'],['#f2e8a0','#111']],txt=['12-345-67','חנוכה 8','מכבי 164','נר-1','גלידה','8-8-8','אור 25','HNK 26'];
    for(var i=0;i<8;i++){var x=(i%4)*128+8,y=Math.floor(i/4)*128+34;g.fillStyle=cols[i][0];g.fillRect(x,y,112,52);g.strokeStyle='#222';g.lineWidth=3;g.strokeRect(x+1,y+1,110,50);g.fillStyle=cols[i][1];g.font='bold 22px Arial, sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(txt[i],x+56,y+27);g.fillStyle='#777';g.fillRect(x+6,y+6,4,4);g.fillRect(x+102,y+6,4,4);}});
  var lpn=new T.Mesh(UP,MT(lt,0xffffff,.6,0));lpn.scale.set(3.0,1.5,1);lpn.rotation.y=PI/2;lpn.position.set(4.15,1.65,6.4);R.add(lpn);bx(R,.04,1.6,3.1,M(0x2a2a2e,.6),4.11,1.65,6.4);
  var nt=ct(256,96,function(g,w,h){g.clearRect(0,0,w,h);g.fillStyle='#10131a';g.fillRect(0,0,w,h);g.shadowColor='#ff3070';g.shadowBlur=14;g.strokeStyle='#ff4a8a';g.lineWidth=5;g.strokeRect(8,8,w-16,h-16);g.fillStyle='#ff9ac0';g.font='bold 33px Arial, sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('GARAGE · 24/7',w/2,h/2);});
  var ns=new T.Mesh(UP,new T.MeshBasicMaterial({map:nt}));ns.scale.set(1.2,.45,1);ns.rotation.y=PI/2;ns.position.set(4.12,2.7,6.4);scene.add(ns);ANIM.push(function(t){ns.visible=!(Math.sin(t*1.7)>.94);});
  /* --- כתמי שמן על הרצפה --- */
  var os=new T.MeshBasicMaterial({color:0x000000,transparent:true,opacity:.28,depthWrite:false});[[7.0,7.3,.5,.3],[11.4,9.5,.6,.45],[9.4,6.5,.35,.22],[6.2,5.2,.3,.2]].forEach(function(p){var m=new T.Mesh(new T.CircleGeometry(1,16),os);m.rotation.x=-PI/2;m.scale.set(p[2],p[3],1);m.position.set(p[0],.013,p[1]);R.add(m);});
  /* --- מנורת עבודה תלויה --- */
  rod(R,10.0,3.2,6.2,10.0,2.45,6.2,.006,M(0x222,.5),4);cy(R,.1,.12,.12,M(0xd8a020,.4,.4),10.0,2.4,6.2,null,14);sp(R,.05,.06,.05,ME(0xfff4d0,0xffe9a0,1.5),10.0,2.32,6.2);glowSprite(10.0,2.3,6.2,.8,.8,0xffd890,.45);
  var gl=new T.PointLight(0xffe2b0,.8,6.5,1.6);gl.position.set(5.8,2.0,5.4);scene.add(gl);
  flush(R);
}
/* ================= ארכיון החידות ================= */
function chair(g,x,z,ry,hex,seatHex){var a=grp(g,x,0,z,ry),w=WOOD(hex||0x6a4424,.6);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(p){cy(a,.018,.014,.45,w,p[0]*.19,.22,p[1]*.19,null,6);});bx(a,.44,.04,.44,seatHex?FAB(seatHex):w,0,.46,0);[-1,1].forEach(function(s){cy(a,.016,.016,.5,w,s*.19,.72,-.19,null,6);});bx(a,.4,.06,.025,w,0,.95,-.19);bx(a,.36,.05,.02,w,0,.8,-.19);bx(a,.36,.05,.02,w,0,.68,-.19);return a;}
function drawerTex(cols,rows,cw,ch,hexA,hexB){return ct(cols*cw,rows*ch,function(g,W,H){g.fillStyle='#2a1a0c';g.fillRect(0,0,W,H);var L='אבגדהוזחטיכלמנסעפצקרשת';for(var r=0;r<rows;r++)for(var c=0;c<cols;c++){var x=c*cw,y=r*ch,sh=(r+c)%2?hexA:hexB;g.fillStyle=sh;g.fillRect(x+1,y+1,cw-2,ch-2);g.fillStyle='rgba(255,255,255,.07)';g.fillRect(x+1,y+1,cw-2,3);g.fillStyle='rgba(0,0,0,.25)';g.fillRect(x+1,y+ch-4,cw-2,3);
  g.fillStyle='#efe6cc';g.fillRect(x+cw*.3,y+ch*.14,cw*.4,ch*.2);g.fillStyle='#2a1a0c';g.font='bold '+Math.floor(ch*.2)+'px Arial, sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(L.charAt((r*cols+c)%22),x+cw/2,y+ch*.245);
  g.fillStyle='#c9a24a';g.beginPath();g.arc(x+cw/2,y+ch*.62,Math.max(2,cw*.08),0,6.3);g.fill();g.fillStyle='#7a5a1a';g.beginPath();g.arc(x+cw/2+1,y+ch*.62+1,Math.max(1,cw*.04),0,6.3);g.fill();}});}
function archive(){
  var R=new T.Group(),wd=WOOD(0x6a4424,.55),dk=WOOD(0x3a2414,.5),gr=M(0x2a6a4a,.3,.2);
  /* --- ארון כרטיסיות נמוך על הקיר המזרחי ושולחן מדף --- */
  bx(R,.5,1.2,3.75,dk,-4.35,.6,6.15);bx(R,.56,.05,3.85,WOOD(0x2a1a0e,.4),-4.33,1.225,6.15);
  var f1=new T.Mesh(UP,MT(drawerTex(8,4,64,72,'#7a4e28','#6a4220'),0xffffff,.6,0));f1.scale.set(3.6,1.08,1);f1.rotation.y=-PI/2;f1.position.set(-4.095-.0,.62,6.15);f1.position.x=-4.59;R.add(f1);
  lamp(R,-4.35,1.25,4.9,0x8ae0a0,.9);
  bx(R,.34,.03,.26,M(0x6a2a2a,.8),-4.34,1.27,5.6,[0,.2,0]);bx(R,.33,.025,.25,M(0xefe6cc,.9),-4.34,1.295,5.6,[0,.2,0]);bx(R,.2,.012,.28,M(0x2a4a6a,.8),-4.38,1.26,6.4,[0,-.3,0]);
  [[-4.4,6.9],[-4.34,7.2]].forEach(function(p){cy(R,.05,.05,.3,M(0xd8c8a0,.9),p[0],1.4,p[1],[PI/2,0,.2],10);});
  decoy(-4.45,.9,5.0,.55,['ארון כרטיסיות עתיק 🗂️. במגירה "ח": חנוכה, חנוכייה, חשמונאים, חמאה. המגירה "ס" ריקה (מישהו אכל את הסופגניות).','הכרטיס "חנוכה" מקושט בטביעת אצבע דביקה. לפי הריח זו ריבת תות.','עובדה: ספר חשמונאים א׳ מתאר את המרד ואת חנוכת המזבח. הוא לא נכלל בתנ"ך וגם לא בתלמוד, אבל חכמים זכרו את הסיפור.']);
  /* --- ארון המגירות הגבוה + מתלה גלילים בדרום המזרחי --- */
  bx(R,.5,2.5,.95,dk,-4.35,1.25,10.4);var f2=new T.Mesh(UP,MT(drawerTex(10,14,26,34,'#7a4e28','#6a4220'),0xffffff,.6,0));f2.scale.set(.9,2.4,1);f2.rotation.y=-PI/2;f2.position.set(-4.59,1.25,10.4);R.add(f2);bx(R,.56,.06,1.0,gold(),-4.33,2.53,10.4);
  var sr=grp(R,-4.35,1.25,7.5,0);bx(sr,.4,.04,.6,wd,0,0,0);bx(sr,.4,.04,.6,wd,0,.5,0);[-.3,.3].forEach(function(z){bx(sr,.4,.5,.03,wd,0,.25,z);});for(var q=0;q<5;q++){bx(sr,.4,.015,.03,wd,0,.05+q*.09,0);}for(var q2=0;q2<3;q2++)for(var q3=0;q3<3;q3++){cy(sr,.035,.035,.38,M([0xe8dcb8,0xd8c898,0xcdb888][(q2+q3)%3],.9),0,.09+q3*.15,-.2+q2*.2,[0,0,PI/2],8);cy(sr,.012,.012,.42,wd,0,.09+q3*.15,-.2+q2*.2,[0,0,PI/2],5);}
  decoy(-4.4,1.4,10.4,.55,['קיר של מגירות קטנטנות 🪪. ב-168 מהן כרטיסים ריקים. ב-3 יש רמזים. באחת ישנה מקרוני.','"המגירה ש׳" נתקעה. ליד כתוב בגיר: "שדה… של סופגניות".']);
  /* --- שולחנות קריאה נוספים --- */
  function table(x,z,ry,len,hasChair){var t=grp(R,x,0,z,ry),tw=WOOD(0x8a5a2c,.55);bx(t,len,.06,.72,tw,0,.76,0);bx(t,len-.1,.1,.62,dk,0,.68,0);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(p){cy(t,.04,.03,.74,tw,p[0]*(len/2-.07),.37,p[1]*.3,null,8);});
    bx(t,.5,.012,.36,M(0x1d4a2a,.9),-len*.2,.8,.05);lamp(R,x+Math.cos(ry)*(len*.35)*0,.0,z,0x3a9a5a,.0);var l=grp(t,len*.32,.79,-.18,0);cy(l,.07,.08,.03,BRASS,0,0,0,null,12);rod(l,0,0,0,0,.28,0,.012,BRASS,6);cy(l,.14,.14,.025,gr,0,.34,.0,[0,0,.0],16).scale.set(1,1,1);bx(l,.22,.08,.1,gr,.0,.32,.03,[0,0,.0]);glowSprite(x+Math.cos(-ry)*len*.32,.79+.3,z+Math.sin(ry)*len*.32-.18,.6,.6,0xffd890,.45);
    [[.0,.0],[.12,.05]].forEach(function(p,i){bx(t,.2,.03+i*.025,.28,M([0x6a2a2a,0x2a4a6a][i],.8),-len*.3+p[0],.805+i*.0,.05+p[1]*.0,[0,i*.4,0]);});
    mug(t,len*.1,.79,.15,0xc9a24a);cy(t,.012,.012,.2,M(0xe8e0d0,.9),len*.2,.8,.12,[0,0,PI/2],6);var qi=cy(t,.015,.02,.04,M(0x111,.4),len*.34,.82,.2,null,8);
    return t;}
  table(-6.4,6.15,0,1.5);chair(R,-6.7,6.85,PI,0x6a4424,0x7a1f2a);chair(R,-6.05,6.85,PI-.2,0x6a4424,0x1f3a6a);
  table(-10.7,6.15,0,1.5);chair(R,-10.95,6.85,PI+.15,0x6a4424,0x2a5a3a);chair(R,-10.4,6.85,PI,0x6a4424,0x7a1f2a);
  table(-10.6,9.4,PI/2,1.5);chair(R,-9.9,9.2,PI/2,0x6a4424,0x1f3a6a);chair(R,-9.9,9.8,PI/2+.1,0x6a4424,0x7a1f2a);
  /* ספרים ערימה + ספרי עיון פתוחים על השולחן המרכזי */
  var cx0=-8.6,cz0=7.6;bx(R,.3,.03,.22,M(0xefe6cc,.9),cx0+.3,.545,cz0,[0,.3,0]);bx(R,.3,.025,.22,M(0x6a2a2a,.8),cx0+.3,.53,cz0+.0,[0,.2,0]);
  cy(R,.035,.04,.03,BRASS,cx0-.45,.56,cz0-.1,null,12);sp(R,.045,.05,.045,ME(0xfff0b0,0xffd870,1),cx0-.45,.61,cz0-.1);glowSprite(cx0-.45,.65,cz0-.1,.5,.5,0xffd080,.5);
  var ru=new T.Mesh(UP,MT(rugTex('#1f3a5a','#d8b45a','#7a1f2a'),0xffffff,1,0));ru.scale.set(3.6,2.5,1);ru.rotation.x=-PI/2;ru.position.set(cx0,.018,cz0);R.add(ru);
  [[cx0-1.2,cz0],[cx0+1.2,cz0]].forEach(function(p,i){var o=grp(R,p[0],0,p[1],i?.3:-.3);cy(o,.24,.26,.36,M(0x5a2a1a,.6),0,.18,0,null,16);cy(o,.2,.2,.04,M(0x6a3220,.6),0,.38,0,null,16);});
  /* --- סולמות על מסילות --- */
  rod(R,-12.7,2.98,4.3,-4.6,2.98,4.3,.018,BRASS,6);rod(R,-12.7,2.98,10.98,-4.6,2.98,10.98,.018,BRASS,6);
  function ladder(x,zWall,zBase){var lw=WOOD(0x9a7a4a,.6),s=zBase>zWall?1:-1;[-.22,.22].forEach(function(o){rod(R,x+o,2.95,zWall,x+o,0,zBase,.02,lw,6);});for(var r=0;r<10;r++){var u=(r+.6)/10.4;rod(R,x-.22,2.95*(1-u),zWall+(zBase-zWall)*u,x+.22,2.95*(1-u),zWall+(zBase-zWall)*u,.011,lw,5);}[-.22,.22].forEach(function(o){cy(R,.04,.04,.03,IRON,x+o,2.98,zWall,[0,0,PI/2],10);});}
  ladder(-12.2,4.3,4.88);ladder(-4.95,10.98,10.42);
  /* --- גלובוסים: רצפה ושולחן --- */
  var gt=ct(256,128,function(g,w,h){var gr0=g.createLinearGradient(0,0,0,h);gr0.addColorStop(0,'#c8b88a');gr0.addColorStop(1,'#b8a876');g.fillStyle=gr0;g.fillRect(0,0,w,h);g.fillStyle='#8a9a6a';[[30,40,30,18],[90,70,24,20],[140,38,40,16],[190,60,30,26],[230,30,18,10]].forEach(function(c){g.beginPath();g.ellipse(c[0],c[1],c[2],c[3],0,0,6.3);g.fill();});g.strokeStyle='rgba(90,60,30,.5)';g.lineWidth=1;for(var i=0;i<12;i++){g.beginPath();g.moveTo(i*w/12,0);g.lineTo(i*w/12,h);g.stroke();}for(var j=0;j<6;j++){g.beginPath();g.moveTo(0,j*h/6);g.lineTo(w,j*h/6);g.stroke();}});
  var gm=new T.Mesh(new T.SphereGeometry(.34,24,16),MT(gt,0xffffff,.6,0));gm.position.set(-5.3,1.1,7.3);gm.rotation.z=.41;scene.add(gm);
  tor(R,.37,.014,BRASS,-5.3,1.1,7.3,[0,PI/2,.41],PI*2,6,32);cy(R,.025,.03,.7,wd,-5.3,.4,7.3,null,8);cy(R,.22,.26,.06,wd,-5.3,.03,7.3,null,16);[0,1].forEach(function(k){});
  decoy(-5.3,1.0,7.3,.42,['גלובוס ישן 🌍. עליו חסרה מדינה… ואולי היא פשוט נמחקה בטעות במברשת. ישראל קטנה אבל חנוכה נחגג בכל מקום.','על הגלובוס, בכתב זעיר: "נס גדול היה שם" (בחו"ל) / "פה" (בישראל), כמו האות על הסביבון.','אם מסובבים אותו מספיק מהר, מתחילים להרגיש סחרחורת של סביבון.']);
  var ag=grp(R,-10.9,.79,6.15,0);[0,1,2].forEach(function(i){tor(ag,.1-i*.015,.004,BRASS,0,.11,0,[i*1.05,i*.6,0],PI*2,5,22);});sp(ag,.03,.03,.03,M(0x3a8ac8,.2,.3),0,.11,0);cy(ag,.04,.05,.04,BRASS,0,.02,0,null,10);
  /* --- פסל חזה על כן, חביות גלילים, עגלת ספרים --- */
  cy(R,.15,.17,.9,MT(TX.marble,0xe8e2d6,.4,0),-12.1,.45,10.25,null,16);cy(R,.19,.19,.05,MT(TX.marble,0xe8e2d6,.4,0),-12.1,.92,10.25,null,16);
  var bs=MT(TX.marble,0xe0dacc,.45,0);sp(R,.15,.2,.12,bs,-12.1,1.15,10.25);sp(R,.1,.12,.1,bs,-12.1,1.38,10.25);sp(R,.04,.04,.05,bs,-12.1,1.38,10.35);bx(R,.3,.12,.2,bs,-12.1,1.0,10.25);
  cy(R,.24,.24,.55,M(0x6a4a2a,.7),-5.95,.28,10.2,null,16);[0,1,2,3,4,5].forEach(function(i){var a=i*1.04;cy(R,.025,.025,.5+(i%3)*.08,M(0xe8dcb8,.9),-5.95+Math.cos(a)*.1,.78,10.2+Math.sin(a)*.1,[.1*(i%2?1:-1),0,.12*(i%3-1)],8);});
  var bc=grp(R,-7.3,0,10.0,.3);bx(bc,.9,.05,.45,wd,0,.5,0);bx(bc,.9,.18,.04,wd,0,.62,.2);bx(bc,.9,.18,.04,wd,0,.62,-.2);bx(bc,.04,.18,.4,wd,-.45,.62,0);bx(bc,.04,.18,.4,wd,.45,.62,0);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(p){cy(bc,.05,.05,.04,IRON,p[0]*.4,.05,p[1]*.18,[PI/2,0,0],8);rod(bc,p[0]*.4,.05,p[1]*.18,p[0]*.4,.5,p[1]*.18,.012,IRON,5);});for(var bk=0;bk<8;bk++){var bh=.16+Math.random()*.1;bx(bc,.04+Math.random()*.03,bh,.24,M([0x6a2a2a,0x2a4a6a,0x3d5a2a,0x7a5a2a,0x4a2a5a][bk%5],.8),-.36+bk*.1,.525+bh/2,0,[0,0,(bk%3-1)*.05]);}
  /* --- נברשת מתכת עם נרות --- */
  var chd=grp(R,-8.6,2.55,7.6,0);tor(chd,.55,.018,IRON,0,0,0,[PI/2,0,0],PI*2,6,28);tor(chd,.3,.014,IRON,0,.12,0,[PI/2,0,0],PI*2,6,24);[0,1.57,3.14,4.71].forEach(function(a){rod(chd,Math.cos(a)*.55,0,Math.sin(a)*.55,0,.65,0,.008,IRON,4);});for(var cn=0;cn<8;cn++){var a2=cn/8*6.283;candle(chd,Math.cos(a2)*.55,.02,Math.sin(a2)*.55,.12);}
  cy(chd,.012,.012,.65,IRON,0,.33,0,null,5);
  /* --- פנסי תליה מעל השולחנות --- */
  [[-6.4,6.15],[-10.7,6.15],[-10.6,9.4]].forEach(function(p){rod(R,p[0],3.2,p[1],p[0],2.3,p[1],.006,M(0x222,.5),4);cy(R,.04,.22,.2,ME(0xc8e8c0,0x6ab87a,.8),p[0],2.2,p[1],null,18);glowSprite(p[0],1.95,p[1],.7,.7,0xaaffbb,.2);});
  var cl=new T.PointLight(0xffd8a0,.7,7.5,1.6);cl.position.set(-8.6,2.5,7.6);scene.add(cl);
  flush(R);
}
function gold(){return BRASS;}
/* ================= מבוא המגדל ================= */
var STEEL=M(0xb8bec8,.33,.55);
function armor(g,x,z,ry,sword,shieldTex,plume){var a=grp(g,x,0,z,ry);cy(a,.3,.34,.22,MT(TX.stone,0x9a9488,.9,0),0,.11,0,null,8);
  var y0=.22;[-1,1].forEach(function(s){cy(a,.055,.045,.42,STEEL,s*.09,y0+.3,0,null,10);sp(a,.055,.03,.12,STEEL,s*.09,y0+.04,.04);sp(a,.06,.06,.06,STEEL,s*.09,y0+.52,.01);cy(a,.065,.055,.28,STEEL,s*.09,y0+.7,0,null,10);});
  con(a,.2,.28,STEEL,0,y0+.98,0);sp(a,.2,.27,.14,STEEL,0,y0+1.2,0);bx(a,.02,.34,.02,M(0x8a909a,.3,.6),0,y0+1.2,.14);sp(a,.2,.05,.14,STEEL,0,y0+1.0,0);
  [-1,1].forEach(function(s){sp(a,.1,.08,.1,STEEL,s*.24,y0+1.42,0);cy(a,.045,.04,.3,STEEL,s*.27,y0+1.18,0,[0,0,s*.15],8);sp(a,.04,.05,.04,STEEL,s*.29,y0+.99,.02);});
  cy(a,.06,.07,.08,STEEL,0,y0+1.46,0,null,10);sp(a,.1,.12,.1,STEEL,0,y0+1.62,0);bx(a,.14,.04,.02,M(0x08080a,.8),0,y0+1.62,.1);bx(a,.02,.1,.02,M(0x08080a,.8),0,y0+1.55,.1);cy(a,.012,.012,.02,STEEL,0,y0+1.74,0);
  if(plume!==false)sp(a,.04,.1,.16,M(plume||0xb02828,.8),0,y0+1.78,-.04,[.5,0,0]);
  if(sword){rod(a,-.29,y0+1.0,.1,-.29,y0+.0,.1,.0,STEEL,3);var sw=grp(a,-.3,y0+.98,.12,0);bx(sw,.045,.9,.012,M(0xdfe3ea,.2,.8),0,-.2,0);bx(sw,.2,.025,.03,BRASS,0,.3,0);cy(sw,.015,.015,.14,M(0x3a2a14,.8),0,.38,0,null,6);sp(sw,.025,.025,.025,BRASS,0,.47,0);}
  if(shieldTex){var sh=grp(a,.34,y0+1.1,.08,-.35);sp(sh,.22,.28,.05,M(0x2a4a8a,.45,.2),0,0,0);tor(sh,.23,.022,BRASS,0,0,.0,null,PI*2,6,28).scale.set(1,1.22,1);pln(sh,.28,.34,MB(shieldTex),0,0,.052);}
  return a;}
function shieldTex(col,sym){return ct(96,128,function(g,w,h){g.fillStyle=col;g.fillRect(0,0,w,h);g.fillStyle='rgba(255,255,255,.1)';g.fillRect(0,0,w/2,h);g.fillStyle='#ffe9b0';g.font='bold 62px Arial, sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(sym,w/2,h/2+4);g.strokeStyle='#d8b45a';g.lineWidth=5;g.strokeRect(3,3,w-6,h-6);});}
function brazier(g,x,z){var a=grp(g,x,0,z,0);[0,2.1,4.2].forEach(function(p){rod(a,Math.sin(p)*.2,.9,Math.cos(p)*.2,Math.sin(p)*.34,0,Math.cos(p)*.34,.015,IRON,6);});cy(a,.26,.12,.14,IRON,0,.95,0,null,14);cy(a,.22,.22,.02,M(0x331004,.9),0,1.0,0,null,14);cy(a,.2,.2,.01,ME(0xff6a20,0xff4a10,1.4),0,1.015,0,null,14);
  var f=[[0,1.2,0,.5,.7],[.08,1.12,.05,.3,.4],[-.08,1.14,-.04,.3,.45]].map(function(p){var s=glowSprite(x+p[0],p[1],z+p[2],p[3],p[4],0xffa050,.95);s.userData.b=[p[3],p[4]];return s;});ANIM.push(function(t){f.forEach(function(s,i){var q=1+Math.sin(t*10+i*2+x)*.12+Math.sin(t*17+i)*.08;s.scale.set(s.userData.b[0]*q,s.userData.b[1]*(2-q),1);});});glowSprite(x,1.3,z,1.4,1.4,0xff7a30,.22);}
function tower(){
  var R=new T.Group(),stoneM=MT(TX.stone,0x9a9488,.9,0),cz0=-9.65;
  /* --- שני צדדים: שריונות על כנים --- */
  armor(R,-3.15,-7.4,PI/2,true,shieldTex('#7a1f2a','✦'),0xb02828);armor(R,3.15,-7.6,-PI/2,true,shieldTex('#1f3a7a','🔵'),0x2a4a9a);
  armor(R,-3.15,-12.3,PI/2,true,shieldTex('#1f5a3a','⚔'),0xd8b44a);armor(R,3.15,-12.1,-PI/2,false,shieldTex('#5a2a6a','✦'),0xe8e0d0);
  decoy(-3.1,1.1,-7.4,.5,['שריון נוצץ 🛡️. הוא נראה ריק, אבל הוא מקשיב בשקט. הוא כבר שמע את כל החידות בעבר.','בקסדה כתוב בפנים: "אל תגעו – נשאר בה ריח של ריבה".','עובדה: בצבא הסלווקי של אנטיוכוס היו גם פילי קרב. המכבים ניצחו בלי פיל אחד. רק עם תושייה (ותבשיל).']);
  /* --- קמרון וקיר צפוני: שני מגנים עם חרבות, וצלב חרבות --- */
  [-2.5,2.5].forEach(function(x){var s=grp(R,x,2.05,-14.32,0);sp(s,.3,.38,.06,M(0x7a1f2a,.5,.2),0,0,0);tor(s,.31,.025,BRASS,0,0,.03,null,PI*2,6,28).scale.set(1,1.22,1);pln(s,.36,.46,MB(shieldTex(x<0?'#7a1f2a':'#1f3a7a','✦')),0,0,.065);rod(s,-.5,-.4,-.02,.5,.55,-.02,.018,M(0xdfe3ea,.3,.6),6);rod(s,.5,-.4,-.02,-.5,.55,-.02,.018,M(0xdfe3ea,.3,.6),6);bx(s,.04,.26,.02,BRASS,-.38,-.26,.0,[0,0,.8]);bx(s,.04,.26,.02,BRASS,.38,-.26,.0,[0,0,-.8]);});
  /* --- שטיח קיר גדול על הקיר המזרחי --- */
  var tp=ct(512,320,function(g,w,h){var gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#2a0f2a');gr.addColorStop(1,'#5a1a22');g.fillStyle=gr;g.fillRect(0,0,w,h);g.strokeStyle='#d8b45a';g.lineWidth=14;g.strokeRect(10,10,w-20,h-20);g.lineWidth=3;g.strokeRect(30,30,w-60,h-60);
    for(var i=0;i<80;i++){g.fillStyle='rgba(255,230,160,'+(.15+Math.random()*.5)+')';g.fillRect(40+Math.random()*(w-80),40+Math.random()*100,2,2);}
    g.fillStyle='#14102a';g.beginPath();g.moveTo(40,h-40);g.lineTo(40,200);g.lineTo(70,200);g.lineTo(70,175);g.lineTo(90,175);g.lineTo(90,200);g.lineTo(130,200);g.lineTo(130,150);g.lineTo(150,150);g.lineTo(150,130);g.lineTo(170,130);g.lineTo(170,150);g.lineTo(190,150);g.lineTo(190,200);g.lineTo(240,200);g.lineTo(240,h-40);g.fill();
    g.fillStyle='#d8b45a';g.fillRect(300,225,160,12);g.fillRect(376,200,8,30);[0,1,2,3,4,5,6,7,8].forEach(function(k){var x=306+k*18,hh=k===4?44:34,y0=k===4?170:200;g.fillStyle='#f4e2b0';g.fillRect(x,y0-(hh-34),6,hh);g.fillStyle='#ffb040';g.beginPath();g.ellipse(x+3,y0-(hh-34)-8,5,9,0,0,6.3);g.fill();g.fillStyle='rgba(255,200,80,.25)';g.beginPath();g.arc(x+3,y0-(hh-34)-6,16,0,6.3);g.fill();});
    g.fillStyle='#ffe9b0';g.font='bold 40px Arial, sans-serif';g.textAlign='center';g.fillText('נס גדול היה שם',w/2,w*0.1+20);g.font='24px Arial, sans-serif';g.fillText('✦',w/2,h-52);});
  var tpf=grp(R,3.58,1.95,cz0,-PI/2);bx(tpf,3.06,.07,.08,BRASS,0,1.0,0);pln(tpf,3.0,1.9,MT(tp,0xffffff,.95,0,true),0,0,.02);for(var k=0;k<16;k++)cy(tpf,.012,.012,.14,M(0xd8b45a,.8),-1.4+k*.187,-1.0-.06,.02,null,5);[-1.45,1.45].forEach(function(x){sp(tpf,.045,.045,.045,BRASS,x,1.0,0);});
  decoy(3.5,1.9,cz0,.8,['שטיח הקיר מציג חנוכייה מול טירה. אומנים טוענים שאיש לא הסכים לשלם על הצללית.','בפינה מישהו רקם ב-24 תפרים: "הנס היה גדול, החשבון היה גדול יותר".','עובדה: מתתיהו הכהן יצא למרד ממודיעין, ובנו יהודה, "המכבי", המשיך אותו. חנוכה = חנוכת המקדש ב-25 בכסלו.']);
  /* --- דגלים ורשתות על הקיר המערבי + ספסל אבן מתחת לחלון --- */
  [-8.15,-10.9].forEach(function(z,i){var b=grp(R,-3.55,2.1,z,PI/2);var bt=ct(96,224,function(g,w,h){g.fillStyle=i?'#1f4fa8':'#a8262c';g.fillRect(0,0,w,h);g.fillStyle='rgba(0,0,0,.2)';g.fillRect(0,0,6,h);g.fillRect(w-6,0,6,h);g.fillStyle='#ffe9b0';g.font='46px Arial, sans-serif';g.textAlign='center';g.fillText(i?'🦁':'🕎',w/2,96);g.font='bold 22px Arial, sans-serif';g.fillText('✦',w/2,160);g.beginPath();g.moveTo(0,h-30);g.lineTo(w/2,h);g.lineTo(w,h-30);g.fillStyle='#0a0a14';g.fill();});
    bx(b,.7,.04,.05,BRASS,0,.75,0);pln(b,.62,1.45,MT(bt,0xffffff,.9,0,true),0,0,.02);});
  bx(R,.5,.45,1.6,stoneM,-3.3,.225,cz0);bx(R,.55,.06,1.7,MT(TX.marble,0xd8d0c0,.5,0),-3.3,.48,cz0);
  [[-3.3,.62,cz0-.35],[-3.3,.62,cz0+.4]].forEach(function(p,i){sp(R,.18,.1,.12,FAB([0x7a1f2a,0x1f3a6a][i]),p[0]+.08,.55,p[2],[0,.4,0]);});
  /* --- נברשת --- */
  var ch=grp(R,0,2.55,-6.15,0);tor(ch,.55,.02,BRASS,0,0,0,[PI/2,0,0],PI*2,6,32);tor(ch,.3,.016,BRASS,0,.15,0,[PI/2,0,0],PI*2,6,24);[0,1.57,3.14,4.71].forEach(function(a){rod(ch,Math.cos(a)*.55,0,Math.sin(a)*.55,0,.5,0,.01,BRASS,4);});for(var i=0;i<8;i++){var a2=i/8*6.283;candle(ch,Math.cos(a2)*.55,.03,Math.sin(a2)*.55,.13);}
  sp(ch,.05,.08,.05,BRASS,0,-.1,0);rod(ch,0,.5,0,0,.95,0,.01,IRON,4);glowSprite(0,2.6,-6.15,2.2,2.2,0xffc070,.16);
  /* --- ברזיירים, כדים וסטנד נשק --- */
  brazier(R,-3.0,-13.7);brazier(R,3.0,-13.7);
  [[-3.1,-5.6],[3.15,-10.5]].forEach(function(p,i){cy(R,.2,.14,.55,M(0x9a4a2a,.7),p[0],.28,p[1],null,14);cy(R,.22,.2,.06,M(0x8a3a1e,.7),p[0],.57,p[1],null,14);[0,1,2].forEach(function(k){rod(R,p[0],.6,p[1],p[0]+(k-1)*.14,1.2+k%2*.2,p[1]+(k%2?.06:-.06),.01,M(0x4a3a1a,.9),4);sp(R,.04,.04,.04,M(0xaa3a2a,.7),p[0]+(k-1)*.14,1.2+k%2*.2,p[1]+(k%2?.06:-.06));});});
  var rk=grp(R,3.3,0,-11.0,-PI/2);bx(rk,1.2,.06,.3,WOOD(0x4a2a14,.6),0,.35,0);bx(rk,1.2,.06,.3,WOOD(0x4a2a14,.6),0,1.1,0);[-.55,.55].forEach(function(x){bx(rk,.06,1.2,.3,WOOD(0x4a2a14,.6),x,.6,0);});for(var h=0;h<5;h++){var hx=-.45+h*.22;rod(rk,hx,.0,.0,hx,1.7+(h%2)*.1,0,.014,M(0x6a4a2a,.7),5);con(rk,.035,.18,STEEL,hx,1.8+(h%2)*.1,0,null,6);if(h%2)bx(rk,.16,.08,.015,STEEL,hx,1.65,0);}
  /* --- שטיחים עגולים --- */
  [[-2.4,-9.65],[2.4,-9.65]].forEach(function(p,i){var m=new T.Mesh(new T.CircleGeometry(.85,32),MT(rugTex(i?'#1f3a5a':'#6a1a22','#d8b45a','#2a1a10'),0xffffff,1,0));m.rotation.x=-PI/2;m.position.set(p[0],.02,p[1]);R.add(m);});
  /* --- ארון נשק קטן + שולחן צד --- */
  flush(R);
}
/* ================= יציאות הקבוצות ================= */
function lockerTex(col,n,open){return ct(64,128,function(g,w,h){g.fillStyle=col;g.fillRect(0,0,w,h);g.fillStyle='rgba(255,255,255,.12)';g.fillRect(0,0,w,3);g.fillStyle='rgba(0,0,0,.3)';g.fillRect(0,h-3,w,3);g.fillRect(w-2,0,2,h);for(var i=0;i<7;i++){g.fillStyle='rgba(0,0,0,.45)';g.fillRect(10,10+i*5,w-20,2);}g.fillStyle='#e8e4d8';g.fillRect(w/2-12,56,24,14);g.fillStyle='#222';g.font='bold 12px Arial, sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(String(n),w/2,63.5);g.fillStyle='#c0c4cc';g.fillRect(w-14,78,5,18);g.fillStyle='rgba(255,255,255,.35)';g.fillRect(w-13,79,1,16);});}
function pennant(g,x1,y1,z1,x2,y2,z2,cols,n){var pts=[];for(var i=0;i<=20;i++){var u=i/20;pts.push([x1+(x2-x1)*u,y1+(y2-y1)*u-Math.sin(u*PI)*.25,z1+(z2-z1)*u]);}for(var i2=0;i2<20;i2++)rod(g,pts[i2][0],pts[i2][1],pts[i2][2],pts[i2+1][0],pts[i2+1][1],pts[i2+1][2],.004,M(0x333,.6),4);
  for(var k=1;k<n;k++){var u2=k/n,p=pts[Math.round(u2*20)];var tr=new T.Mesh(new T.CircleGeometry(.1,3),M2(cols[k%cols.length],.8,0));tr.rotation.set(0,x1===x2?PI/2:0,-PI/2);tr.position.set(p[0],p[1]-.09,p[2]);g.add(tr);}}
function exitRoom(id,s,mainCol,hex,teamTxt){
  var r=C.ridx(id),cx=r.cx,cz=r.cz,R=new T.Group(),X=function(du){return cx+s*du;},ry0=-s*PI/2,wd=WOOD(0x7a5230,.6);
  /* --- ארונות לוקרים לאורך הקיר החופשי --- */
  for(var i=0;i<6;i++){var z=-2.1+.5*i+.25,l=grp(R,X(3.25),0,z,ry0),op=(i===3);bx(l,.5,1.85,.48,M(mainCol,.55,.3),0,.97,0);bx(l,.52,.04,.5,M(0x1a1a20,.5),0,1.9,0);bx(l,.5,.1,.48,M(0x1a1a20,.5),0,.05,0);
    if(!op)pln(l,.48,1.78,MT(lockerTex('#'+mainCol.toString(16).padStart(6,'0'),i+1),0xffffff,.55,.2),0,.97,.245);else{bx(l,.44,1.7,.4,M(0x15151a,.9),0,.97,.03);var dr=grp(l,.22,.97,.245,-.8);bx(dr,.46,1.76,.03,M(mainCol,.55,.3),-.23,0,0);sp(l,.14,.1,.1,M(0xe8e8e8,.7),0,1.5,.05);bx(l,.4,.02,.35,M(0x777,.6),0,1.1,.03);}}
  bx(R,.52,.05,3.02,M(0x1a1a20,.5),X(3.25),1.93,-.6);
  /* גביעים קטנים על הלוקרים */
  [-1.6,-.6,.4].forEach(function(z,i){var t=grp(R,X(3.25),1.95,z,0);cy(t,.08,.1,.03,M(0x2a1c10,.6),0,.015,0,null,10);cy(t,.014,.014,.1,BRASS,0,.08,0,null,6);cy(t,.075,.03,.12,BRASS,0,.19,0,null,14);tor(t,.06,.01,BRASS,.07,.2,0,[0,0,0],PI,5,10);tor(t,.06,.01,BRASS,-.07,.2,0,[0,0,PI],PI,5,10);});
  /* --- ספסל עם תיק ונעליים --- */
  var bn=grp(R,X(2.65),0,-1.1,ry0);bx(bn,.4,.05,1.8,wd,0,.45,0);[-1,1].forEach(function(z){bx(bn,.34,.04,.06,IRON,0,.23,z*.7);rod(bn,0,.45,z*.7,0,0,z*.7,.02,IRON,6);bx(bn,.3,.03,.06,IRON,0,.01,z*.7);});
  var bag=grp(R,X(2.65),.48,-.6,ry0+.4);sp(bag,.22,.14,.14,M(mainCol,.6),0,.1,0);tor(bag,.1,.015,M(0x222,.7),0,.2,0,null,PI,5,10);bx(bag,.3,.03,.1,M(0xe8e8e8,.6),0,.1,.125);
  var tw=grp(R,X(2.65),.48,-1.45,ry0);[0,1,2].forEach(function(k){bx(tw,.34,.025,.24,FAB([0xf2f2ee,0xd8dce8,0xe8d8d0][k]),0,.015+k*.026,0,[0,k*.08,0]);});
  [[-.15,-1.4],[-.05,-1.1]].forEach(function(p){});
  var sh=grp(R,X(2.1),0,-.35,ry0+.5);[-.08,.08].forEach(function(o){sp(sh,.05,.04,.12,M(0xe8e8e8,.7),o,.05,0);sp(sh,.05,.035,.06,M(mainCol,.6),o,.07,-.05);});
  var bl=grp(R,X(2.2),.14,-1.55,0);sp(bl,.12,.12,.12,M(0xd8782a,.7),0,0,0);tor(bl,.12,.006,M(0x1a1a1a,.8),0,0,0,null,PI*2,4,16);tor(bl,.12,.006,M(0x1a1a1a,.8),0,0,0,[PI/2,0,0],PI*2,4,16);
  /* --- ויטרינת גביעים בקיר הדרומי --- */
  var tc=grp(R,X(2.2),0,3.2,PI);[-1,1].forEach(function(q){bx(tc,.07,1.95,.45,M(0x2a1a0e,.6),q*.965,.97,-.02);});bx(tc,2.0,.08,.45,M(0x2a1a0e,.6),0,1.95,-.02);bx(tc,2.0,.12,.45,M(0x2a1a0e,.6),0,.06,-.02);bx(tc,1.9,1.75,.04,M(0x3a2a1a,.9),0,.97,-.2);for(var lv=0;lv<3;lv++){bx(tc,1.9,.025,.4,M(0xcfc6b8,.4),0,.5+lv*.55,0);}
  var cups=[[-.7,0],[-.25,0],[.2,0],[.65,0]];[0,1,2].forEach(function(lv2){cups.forEach(function(p,k){var h=.14+((k+lv2)%3)*.05,tcol=[BRASS,SILVER,M(0xcd7f32,.4,.7)][(k+lv2)%3],base=.52+lv2*.55;cy(tc,.05,.06,.02,M(0x1a1008,.7),p[0]+(lv2%2)*.05,base+.01,.02,null,10);cy(tc,.008,.008,.08,tcol,p[0]+(lv2%2)*.05,base+.06,.02,null,6);cy(tc,.06,.025,h,tcol,p[0]+(lv2%2)*.05,base+.1+h/2,.02,null,12);tor(tc,.045,.008,tcol,p[0]+(lv2%2)*.05+.06,base+.14+h/2,.02,null,PI,4,8);});
    sp(tc,.04,.04,.01,BRASS,.9-.05,.62+lv2*.55,.1);});
  bx(tc,1.96,1.8,.012,GLASS,0,.97,.2);
  decoy(X(2.2),1.0,3.0,.6,['ויטרינת הגביעים 🏆: "גביע הסופגנייה הזהובה", "מדליית המכבי של השנה" ו"גביע ההשתתפות" (הקטן ביותר).','עובדה: "המכביה" נקראת על שם המכבים, והתחרות הראשונה נערכה בתל אביב ב-1932.','מישהו הניח בפנים נר שבור עם פתק "נשבר בשם הספורט".']);
  /* --- לוח תוצאות על קיר הדלת --- */
  var cv=document.createElement('canvas');cv.width=512;cv.height=256;var tx=new T.CanvasTexture(cv);tx.encoding=T.sRGBEncoding;var lastPts=-9;
  function drawSB(){var pts=0;try{pts=C.me&&C.me.pts||0;}catch(e){}if(pts===lastPts)return;lastPts=pts;var g=cv.getContext('2d');g.fillStyle='#0a0c12';g.fillRect(0,0,512,256);g.strokeStyle=hex;g.lineWidth=8;g.strokeRect(6,6,500,244);g.fillStyle='#ffe9b0';g.font='bold 40px Arial, sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(teamTxt,256,42);
    g.fillStyle='#14182a';g.fillRect(40,78,432,100);g.fillStyle=hex;g.font='bold 74px monospace';g.fillText(('0000'+pts).slice(-4),256,130);g.fillStyle='#8a93a3';g.font='bold 22px Arial, sans-serif';g.fillText('הניקוד שלי',256,194);for(var i=0;i<9;i++){g.fillStyle=i===4?'#ffd27a':'#d8a64a';g.beginPath();g.arc(70+i*46,228,7,0,6.3);g.fill();}tx.needsUpdate=true;}
  drawSB();var sbm=new T.Mesh(UP,new T.MeshBasicMaterial({map:tx}));sbm.scale.set(2.3,1.15,1);sbm.position.set(X(-3.4),1.95,-1.0);sbm.rotation.y=ry0+PI;scene.add(sbm);ANIM.push(function(t){if((t*2|0)%6===0)drawSB();});
  bx(R,.06,1.3,2.5,M(0x15151a,.5,.4),X(-3.48),1.95,-1.0);
  [-1.1,1.1].forEach(function(z){rod(R,X(-3.44),2.55,z-.0-1.0,X(-3.44),3.1,z-1.0,.01,IRON,4);});
  /* --- מתלה מעילים --- */
  var ck=grp(R,X(-3.15),0,-2.65,ry0);cy(ck,.2,.22,.04,M(0x222,.6),0,.02,0,null,14);cy(ck,.025,.025,1.85,wd,0,.95,0,null,8);for(var h=0;h<6;h++){var a=h*1.05;rod(ck,0,1.7,0,Math.cos(a)*.18,1.84,Math.sin(a)*.18,.012,wd,5);sp(ck,.02,.02,.02,BRASS,Math.cos(a)*.18,1.85,Math.sin(a)*.18);}
  [[0.9,mainCol],[3.2,0xe8e0d0],[5.1,0x2a3a5a]].forEach(function(p){var a=p[0];sp(ck,.12,.3,.07,FAB(p[1]),Math.cos(a)*.18,1.5,Math.sin(a)*.18,[0,-a,0]);});sp(ck,.12,.08,.12,FAB(mainCol),0,1.88,0);
  /* --- מתקן מים --- */
  var wc=grp(R,cx+(s<0?1.7:-1.7),0,-3.15,0);bx(wc,.34,.9,.34,M(0xe8e8ee,.5),0,.45,0);cy(wc,.14,.14,.35,M(0x6ab8e8,.2,.1),0,1.12,0,null,16);sp(wc,.14,.06,.14,M(0x6ab8e8,.2,.1),0,1.3,0);bx(wc,.06,.04,.04,M(0x3a8ad8,.4),0,.8,.18);bx(wc,.06,.04,.04,M(0xd83a3a,.4),.1,.8,.18);
  /* --- פרגודים: בנטינג כחול/אדום --- */
  pennant(R,X(3.4),2.85,-.5,X(-3.4),2.85,-.5,[mainCol,0xe8e0d0,0xd8a64a],18);
  /* --- שטיח נמוך לצד הלוקרים --- */
  var rg=new T.Mesh(UP,MT(rugTex('#'+mainCol.toString(16).padStart(6,'0'),'#d8b45a','#1a1a1a'),0xffffff,1,0));rg.scale.set(.9,2.3,1);rg.rotation.x=-PI/2;rg.position.set(X(2.0),.019,-1.05);R.add(rg);
  flush(R);
}
function exits(){exitRoom('exit_r',-1,0xa8262c,'#e5484d','🔴 יציאת האדומים');exitRoom('exit_b',1,0x1f4fa8,'#3b82f6','🔵 יציאת הכחולים');}
/* ================= מרפסות הבריכה ================= */
var SMK=(function(){var c=document.createElement('canvas');c.width=c.height=64;var g=c.getContext('2d');var gr=g.createRadialGradient(32,32,2,32,32,30);gr.addColorStop(0,'rgba(210,210,215,.5)');gr.addColorStop(1,'rgba(210,210,215,0)');g.fillStyle=gr;g.fillRect(0,0,64,64);return new T.CanvasTexture(c);})();
function palm(g,x,z,sc,lean){var a=grp(g,x,0,z,0);a.scale.set(sc,sc,sc);var tm=M(0x7a5a3a,.9),n=7,px=0,py=0;for(var i=0;i<n;i++){var nx=px+lean*.07*i,ny=py+.42;rod(a,px,py,0,nx,ny,0,.1-.008*i,tm,8);tor(a,.1-.008*i,.012,M(0x5a3e24,.9),(px+nx)/2,(py+ny)/2,0,[PI/2,0,0],PI*2,5,10);px=nx;py=ny;}
  for(var k=0;k<9;k++){var ang=k/9*6.283;var lf=grp(a,px,py,0,ang);var L=1.0+(k%3)*.15;for(var s=0;s<5;s++){var u=s/5;sp(lf,.1,.012,.34,M(k%2?0x2f7a3a:0x3e9a44,.8),0,.22-u*.55+ (u*u*0),.3+u*L*.6,[.5+u*.9,0,0]);}rod(lf,0,0,0,0,-.45,L*.7,.012,M(0x4a6a2a,.8),4);}
  sp(a,.08,.08,.08,M(0x4a3a1a,.8),px+.1,py-.08,.05);sp(a,.08,.08,.08,M(0x4a3a1a,.8),px-.1,py-.08,-.05);return a;}
function wicker(hex){return M(hex,.95);}
function terrace(id,tcols){
  var r=C.ridx(id),cx=r.cx,cz=r.cz,R=new T.Group();function P(dx,dz){return [cx+dx,cz+dz];}
  /* --- שמשיות חוף עם שולחנות צד ומגבות --- */
  var stx=ct(128,16,function(g,w,h){for(var i=0;i<8;i++){g.fillStyle=i%2?'#f6f4ee':tcols[0];g.fillRect(i*16,0,16,h);}});
  [-2.45,2.45].forEach(function(dx,i){var p=P(dx,2.2),a=grp(R,p[0],0,p[1],0);cy(a,.02,.025,2.25,M(0xe8e4dc,.5,.3),0,1.12,0,null,8);
    var cn=new T.Mesh(new T.ConeGeometry(1.15,.4,24,1,true),MT(stx,0xffffff,.8,0,true));cn.position.set(0,2.2,0);cn.rotation.z=i?.05:-.05;a.add(cn);sp(a,.04,.04,.04,BRASS,0,2.42,0);
    cy(a,.28,.25,.04,wicker(0x8a6a3a),0,.5,0,null,18);cy(a,.03,.03,.5,wicker(0x8a6a3a),0,.25,0,null,6);cy(a,.2,.2,.03,wicker(0x6a4a2a),0,.02,0,null,16);
    var ts=grp(a,.05,.52,.1,0);[0,1,2,3].forEach(function(k){bx(ts,.26,.04,.18,FAB([0xf2f2ee,tcols[1],0xf2f2ee,tcols[1]][k]),0,.02+k*.042,0,[0,k*.12,0]);});cy(a,.035,.03,.1,M(0xd0f0ff,.1),-.17,.6,-.05,null,10);cy(a,.032,.032,.03,M(tcols[1],.5),-.17,.65,-.05,null,10);
    [[-.05,-.12]].forEach(function(q){tor(a,.035,.007,M(0x222,.5),.1,.54,-.15,[PI/2,0,0],PI*2,5,12);tor(a,.035,.007,M(0x222,.5),.19,.54,-.15,[PI/2,0,0],PI*2,5,12);rod(a,.135,.54,-.15,.155,.54,-.15,.006,M(0x222,.5),4);});});
  /* מגבות מקופלות על מיטות השיזוף */
  [-1.6,1.6].forEach(function(dx,i){var p=P(dx,2.55);var t=grp(R,p[0],.42,p[1],0);[0,1,2].forEach(function(k){bx(t,.45,.03,.3,FAB([tcols[1],0xf2f2ee,tcols[0]][k]),0,.015+k*.032,0,[0,(k-1)*.08,0]);});});
  var bb=grp(R,P(-2.7,0.9)[0],.0,P(-2.7,.9)[1],0);var bcols=[0xe5484d,0xffffff,0x3b82f6,0xffd23a];for(var s=0;s<4;s++){var seg=new T.Mesh(new T.SphereGeometry(.17,12,8,s*PI/2,PI/2),M2(bcols[s],.5,0));seg.position.y=.17;bb.add(seg);}
  /* --- מגלשת קפיצה (בורד) --- */
  var db=grp(R,P(-1.4,-3.1)[0],0,P(-1.4,-3.1)[1],0);bx(db,.8,.55,.7,MT(TX.tile,0xd8e0e4,.6,0),0,.275,-.1);bx(db,.5,.04,.5,M(0xd8d8d8,.8),0,.57,-.1);[-1,1].forEach(function(s){rod(db,s*.3,.55,.28,s*.3,.0,.28,.015,SILVER,6);});rod(db,-.3,.6,.35,-.3,.1,.35,.012,SILVER,6);[0,1,2,3].forEach(function(k){rod(db,-.3,.1+k*.15,.35,.3,.1+k*.15,.35,.01,SILVER,4);});
  bx(db,.46,.05,2.0,M(tcols[0],.5),0,.62,1.05);bx(db,.44,.012,1.96,M(0xf2f2ee,.6),0,.65,1.05);bx(db,.5,.08,.1,SILVER,0,.58,.12);cy(db,.04,.04,.4,SILVER,0,.38,.05,null,8);
  decoy(P(-1.4,-2.0)[0],.8,P(-1.4,-2.0)[1],.55,['טרמפולינת קפיצה 🏊: שלט עליה "אסור לקפוץ בלי להדליק קודם נר שמש".','המצולל בבריכה נראה כמו סופגנייה גדולה. אל תנסו לאכול אותו.','עובדה: נרות החנוכה אסור להשתמש באורם לצרכים רגילים. לכן יש "שמש", נר נוסף שמשמש להדלקת האחרים, ואפשר להשתמש באורו.']);
  /* סולם כרום בצד הבריכה */
  var ld=grp(R,P(2.2,-.7)[0],0,P(2.2,-.7)[1],0);[-.2,.2].forEach(function(z){tor(ld,.12,.014,SILVER,0,.3,z,[0,0,0],PI*1.2,6,14);rod(ld,.12,.3,z,.12,.05,z,.014,SILVER,6);});
  /* --- ספת חוץ ופינת ישיבה --- */
  var so=P(3.1,-.5),sg=sofa(R,so[0],so[1],-PI/2,1.9,tcols[2]||0xd8c8a0,[tcols[1],0xf2f2ee]);
  var ac=P(-3.0,.55);armchair(R,ac[0],ac[1],PI/2,tcols[2]||0xd8c8a0,0x8a6a3a);var ct2=P(-2.45,.55);cy(R,.2,.2,.04,wicker(0x8a6a3a),ct2[0],.4,ct2[1],null,18);cy(R,.03,.03,.38,wicker(0x8a6a3a),ct2[0],.2,ct2[1],null,6);
  /* --- גריל ברביקיו --- */
  var gp=P(-2.7,-3.2),g1=grp(R,gp[0],0,gp[1],.4),kc=M(0x1a1a1e,.35,.5);[0,2.1,4.2].forEach(function(p){rod(g1,Math.sin(p)*.05,.55,Math.cos(p)*.05,Math.sin(p)*.28,0,Math.cos(p)*.28,.015,IRON,6);});
  var bw=new T.Mesh(new T.SphereGeometry(.32,18,10,0,PI*2,PI/2,PI/2),M2(0x1a1a1e,.3,.5));bw.position.y=.84;bw.scale.set(1,1,1);g1.add(bw);var lid=new T.Mesh(new T.SphereGeometry(.325,18,10,0,PI*2,0,PI/2),M2(0x2a2a30,.3,.5));lid.position.set(0,.85,-.0);lid.rotation.x=-1.1;lid.position.set(0,.86,-.14);g1.add(lid);
  cy(g1,.31,.31,.01,ME(0x331004,0xff4a10,1.2),0,.9,0,null,16);cy(g1,.3,.3,.012,M(0x666,.4,.6),0,.92,0,null,16);[-.14,0,.14].forEach(function(x){cy(g1,.016,.016,.5,M(0x666,.4,.6),x,.935,0,[0,0,PI/2],5);});
  for(var sk=0;sk<4;sk++){rod(g1,-.22+sk*.14,.96,-.25,-.22+sk*.14,.96,.25,.005,M(0xbbb,.3,.8),4);[0,1,2].forEach(function(m){sp(g1,.04,.03,.04,M([0x9a3a2a,0x3a8a3a,0xd8a030][m],.8),-.22+sk*.14,.965,-.15+m*.14);});}
  var side=grp(R,gp[0]+.8,0,gp[1]+.1,0);bx(side,.7,.04,.4,wicker(0x6a4a2a),0,.8,0);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(p){cy(side,.025,.02,.8,wicker(0x6a4a2a),p[0]*.3,.4,p[1]*.16,null,6);});plate(side,.1,-.2,.82,0,0xf6f4ee);plate(side,.1,.0,.82,.05,0xf6f4ee);rod(side,.15,.84,-.1,.35,.84,.0,.01,SILVER,4);bx(side,.05,.2,.015,M(0xddd,.4,.5),.25,.84,.1,[PI/2,0,.4]);
  decoy(gp[0],.95,gp[1],.45,['גריל 🔥: סיבים של קבב, חריכה של ריבה. בגריל לא מטגנים סופגניות, אבל בחנוכה אוכלים מטוגנים בשמן לזכר הנס.','"הפך הקטן" לא משמש כאן: כל הנסיבות כאן אש גדולה.','עובדה: לביבות (בצק תפוחי אדמה מטוגן) הן מאכל חנוכה אשכנזי, וסופגניות הן המאכל הישראלי הקלאסי. שניהם נוטפי שמן, בכוונה.']);
  var smk=[0,1,2,3].map(function(i){var sm=new T.Sprite(new T.SpriteMaterial({map:SMK,transparent:true,depthWrite:false,opacity:.5}));sm.scale.set(.3,.3,1);sm.position.set(gp[0],1.1,gp[1]);scene.add(sm);return sm;});
  ANIM.push(function(t){smk.forEach(function(sm,i){var u=((t*.22+i/4)%1);sm.position.set(gp[0]+u*.15+Math.sin(t+i)*.04,1.0+u*1.1,gp[1]-u*.1);var q=.25+u*.55;sm.scale.set(q,q,1);sm.material.opacity=(1-u)*.38;});});
  glowSprite(gp[0],.95,gp[1],.7,.5,0xff6a20,.32);
  /* --- קו אורות שני וקוטב חדש --- */
  var pm=M(0x3a2a18,.8);[-3.35,3.35].forEach(function(dx){var p=P(dx,.9);cy(R,.035,.04,2.8,pm,p[0],1.4,p[1],null,8);sp(R,.05,.05,.05,BRASS,p[0],2.8,p[1]);});
  function bulbs(x1,z1,x2,z2,n){var prev=null;for(var i=0;i<=n;i++){var u=i/n,x=x1+(x2-x1)*u,z=z1+(z2-z1)*u,y=2.7-Math.sin(u*PI)*.3;if(prev)rod(R,prev[0],prev[1],prev[2],x,y,z,.004,M(0x222,.6),4);prev=[x,y,z];if(i>0&&i<n)sp(R,.045,.045,.045,ME([0xffd27a,0xff9a6a,0xffe9b0][i%3],[0xffd27a,0xff9a6a,0xffe9b0][i%3],1.5),x,y-.05,z);}}
  var A=P(-3.35,.9),B=P(3.35,.9),A2=P(-3.3,-2.0),B2=P(3.3,-2.0);bulbs(A[0],A[1],B[0],B[1],12);bulbs(A[0],A[1],A2[0],A2[1],8);bulbs(B[0],B[1],B2[0],B2[1],8);
  glowSprite(cx,2.5,cz+.9,2.2,.6,0xffd890,.18);
  /* --- דקל, שרפרפי בר וצידנית --- */
  var pa=P(-3.25,4.4),pb=P(3.25,4.4);palm(R,pa[0],pa[1],.95,.55);palm(R,pb[0],pb[1],1.05,-.5);
  [1.3,2.15,2.95].forEach(function(dx){var p=P(dx,-3.0);cy(R,.17,.17,.04,M(0xc8b8a0,.5),p[0],.62,p[1],null,14);cy(R,.025,.02,.6,SILVER,p[0],.3,p[1],null,6);cy(R,.14,.14,.02,SILVER,p[0],.01,p[1],null,12);});
  var cb=P(.45,-3.15);bx(R,.6,.4,.4,M(0xe8e8ee,.5),cb[0],.2,cb[1]);bx(R,.62,.05,.42,M(tcols[0],.5),cb[0],.42,cb[1]);bx(R,.1,.06,.06,SILVER,cb[0]-.2,.42,cb[1]+.22);
  /* --- פנסי נייר צפים ומעגל הצלה --- */
  var wx=cx,wz=cz-1.2,lan=[];
  [[-1.3,-1.0],[-.4,-.2],[.6,-1.1],[1.4,-.35],[0,-.75]].forEach(function(p,i){var l=grp(scene,wx+p[0],.32,wz+p[1],0);var lm=new T.Mesh(US,ME([0xffd27a,0xff9a6a,0xffe9b0,0xffb870,0xffd27a][i],0xff9a40,1.1));lm.scale.set(.1,.075,.1);l.add(lm);cy(l,.06,.07,.01,M(0x5a3a1a,.8),0,-.08,0,null,10).parent;glowSprite(wx+p[0],.33,wz+p[1],.55,.55,0xffc060,.35);lan.push({g:l,p:p,i:i});});
  ANIM.push(function(t){lan.forEach(function(o){o.g.position.set(wx+o.p[0]+Math.sin(t*.25+o.i)*.08,.3+Math.sin(t*1.4+o.i*1.7)*.012,wz+o.p[1]+Math.cos(t*.2+o.i)*.06);});});
  var nc=[0xffd23a,0xe5484d,0x3b82f6,0x4ac86a,0xff8a30];nc.forEach(function(col,i){var a=grp(R,wx-1.5+i*.75,.28,wz+1.05-(i%2)*.4,i*1.2);tor(a,.4+(i%2)*.1,.04,M(col,.55),0,0,0,[PI/2,0,0],PI*1.35,8,24);});
  var lb=grp(R,wx+1.0,.28,wz-.9,0);tor(lb,.22,.07,M(0xe5484d,.5),0,0,0,[PI/2,0,0],PI*2,8,20);for(var q=0;q<4;q++){var a=q*PI/2;tor(lb,.07,.072,M(0xf6f4ee,.5),Math.cos(a)*.22,0,Math.sin(a)*.22,[PI/2,0,0],PI*2,6,10).rotation.set(0,-a+PI/2,0);}
  var dk=grp(R,wx-.5,.3,wz-1.05,.5);sp(dk,.1,.07,.13,M(0xffd23a,.5),0,0,0);sp(dk,.07,.065,.07,M(0xffd23a,.5),0,.1,.1);con(dk,.025,.05,M(0xff8a30,.5),0,.095,.18,[PI/2,0,0],6);
  flush(R);
}
function pools(){terrace('pool_r',[0xd8302c,0x1d9ad6,0xe8dcc0]);terrace('pool_b',[0x1f4fa8,0xe5484d,0xe8dcc0]);}
/* ================= חבילת שדרוג קומת הקרקע ================= */
function signAt(g,txt,w,h,x,y,z,ry,bg,fg,bd){var q=pln(g,w,h,MB(label(txt,Math.round(w*256),Math.round(h*256),bg||'#1a2a4a',fg||'#ffe9b0',bd||'#c9a24a')),x,y,z,[0,ry||0,0]);return q;}
/* 1. סלון: שרשרת דגלוני סביבונים תלויה מהתקרה */
function hallGarland(){
  var R=new T.Group(),cols=[0xe5484d,0x3b82f6,0xffd23a,0x4ac86a,0xff8a30],rm=M(0x3a2a18,.8);
  function line(x1,z1,x2,z2,n,sag){var pv=null;for(var i=0;i<=n;i++){var u=i/n,x=x1+(x2-x1)*u,z=z1+(z2-z1)*u,y=3.02-Math.sin(u*PI)*sag;
    if(pv)rod(R,pv[0],pv[1],pv[2],x,y,z,.006,rm,4);
    if(i>0&&i<n){var f=con(R,.1,.22,M(cols[i%5],.7),x,y-.12,z,[PI,0,0],3);f.rotation.y=Math.atan2(x2-x1,z2-z1)+PI/2;}
    pv=[x,y,z];}}
  line(-3.9,1.6,3.9,1.6,16,.28);line(-3.9,-1.2,3.9,-1.2,16,.28);
  flush(R);
}
/* 2. מבוא המגדל: ינשוף על עמוד, צמחים ושלט שומר */
function towerOwl(){
  var r=C.ridx('tower'),R=new T.Group(),cx=r.cx,cz=r.cz;
  var px=cx-2.9,pz=cz+3.0;
  cy(R,.2,.26,.8,MT(TX.marble,0xffffff,.5,0),px,.4,pz,null,14);cy(R,.25,.25,.05,BRASS,px,.82,pz,null,14);cy(R,.28,.3,.06,M(0x3a3a40,.7),px,.03,pz,null,14);
  flush(R);
  var ow=C.putAnimal('owl',px,pz,.5,1.0);ow.g.position.y=.84;
  var rt=0;C.winAnim.push(function(t){ow.g.rotation.y=.5+Math.sin(t*.4)*.35;});
  decoy(px,1.1,pz,.55,['🦉 הינשוף של השומר פוקח עין אחת. הוא יודע את כל התשובות, אבל מסרב להגיד.','🦉 "הוּ הוּ", אמר הינשוף. בתרגום חופשי: תספרו שוב.']);
  C.plant(cx+3.0,cz+3.3,1.3);C.plant(cx-3.0,cz-3.6,1.1);
}
/* 3. חדר ההפקה: פנס טבעת, קלאפר ושלט "מצלמים" מהבהב */
function studioProps(){
  var r=C.ridx('studio'),R=new T.Group(),cx=r.cx,cz=r.cz,X=cx-1.8,Z=cz-1.6;
  [[0,0],[2.1,0],[4.2,0]].forEach(function(a){var q=a[0];rod(R,X,1.0,Z,X+Math.sin(q)*.32,0,Z+Math.cos(q)*.32,.012,IRON,5);});
  cy(R,.025,.025,1.0,IRON,X,1.5,Z,null,6);
  tor(R,.26,.03,ME(0xfff4e0,0xfff0d0,1.6),X,2.0,Z,[0,-PI/2,0],PI*2,8,28);bx(R,.1,.16,.06,M(0x111,.6),X+.04,2.0,Z);
  /* קלאפר */
  var cb=grp(R,cx-2.4,.0,cz+2.5,.4);bx(cb,.5,.34,.04,M(0x1a1a1e,.6),0,.95,0);bx(cb,.5,.07,.045,M(0xf4f2ec,.5),0,1.16,0);
  for(var i=0;i<6;i++)bx(cb,.045,.07,.05,M(0x111,.5),-.2+i*.08,1.16,0);
  [[-.2,.08],[.2,.08]].forEach(function(p){cy(cb,.015,.015,.8,IRON,p[0],.4,-.04,null,5);});
  var ob=pln(R,.4,.22,MB(label('מצלמים!',256,128,'#7a1010','#ffffff','#ffd23a')),cx+0.0,2.65,cz-2.88,[0,0,0]);
  flush(R);
  var lamp=new T.Mesh(UB,ME(0xff3030,0xff2020,1.4));lamp.scale.set(.08,.08,.02);lamp.position.set(cx-.35,2.65,cz-2.86);scene.add(lamp);
  C.winAnim.push(function(t){lamp.visible=(Math.sin(t*3)>-.2);});
  decoy(X,1.8,Z,.6,['💡 פנס טבעת: מאיר פנים כאילו יש בהן נרות חנוכה.','"שלוש, שתיים, אחת... ושוב נשכחה הכתובית".']);
  decoy(cx-2.4,.95,cz+2.5,.5,['🎬 קלאפר: "סצנה 8, ליהוק 3, הסופגנייה מקבלת את תפקיד הראשי".']);
}
/* 4. ארכיון: גלובוס כוכבים מסתובב ועגלת ספרים */
function archiveProps(){
  var r=C.ridx('archive'),R=new T.Group(),cx=r.cx,cz=r.cz,X=cx+2.9,Z=cz+2.2;
  cy(R,.22,.26,.06,BRASS,X,.03,Z,null,14);cy(R,.04,.04,.7,BRASS,X,.4,Z,null,8);
  var gl=new T.Group();gl.position.set(X,1.0,Z);scene.add(gl);
  var gt=ct(256,128,function(g,w,h){g.fillStyle='#10244a';g.fillRect(0,0,w,h);for(var i=0;i<90;i++){g.fillStyle='rgba(255,240,180,'+(.4+Math.random()*.6)+')';g.fillRect(Math.random()*w,Math.random()*h,2,2);}g.strokeStyle='rgba(255,220,120,.5)';for(var k=1;k<8;k++){g.beginPath();g.moveTo(0,k*16);g.lineTo(w,k*16);g.stroke();g.beginPath();g.moveTo(k*32,0);g.lineTo(k*32,h);g.stroke();}});
  var gs=new T.Mesh(new T.SphereGeometry(.3,18,14),new T.MeshStandardMaterial({map:gt,roughness:.4,metalness:.2}));gl.add(gs);gl.rotation.z=.4;
  tor(R,.36,.015,BRASS,X,1.0,Z,[0,0,.4],PI*2,6,28);
  /* עגלת ספרים */
  var cx2=cx-2.8,cz2=cz+2.0;var ct2=grp(R,cx2,0,cz2,.3);bx(ct2,.8,.04,.45,WOOD(0x6a4224),0,.4,0);bx(ct2,.8,.04,.45,WOOD(0x6a4224),0,.8,0);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(p){cy(ct2,.02,.02,.8,IRON,p[0]*.38,.4,p[1]*.2,null,5);cy(ct2,.05,.05,.03,IRON,p[0]*.38,.03,p[1]*.2,[0,0,PI/2],8);});
  for(var i=0;i<7;i++){bx(ct2,.06,.26+(i%3)*.04,.2,M([0x8a2a2a,0x2a5a8a,0x3a7a3a,0xc9a24a,0x5a2a6a][i%5],.8),-.3+i*.085,.55,0);}
  for(var j=0;j<5;j++){bx(ct2,.2,.05,.3,M([0xb8892f,0x6a3a2a][j%2],.8),.2,.85+j*.05,0,[0,j*.3,0]);}
  flush(R);
  C.winAnim.push(function(t){gl.rotation.y=t*.4;});
  decoy(X,1.0,Z,.55,['🌍 גלובוס כוכבים: כל כוכב הוא נר שמישהו הדליק, אבל הוא לא מסמן אף חידה.','הגלובוס מסתובב לאט. אם תצליחו לעצור אותו, תצטרכו גם להסביר לו למה.']);
  decoy(cx2,.9,cz2,.5,['📚 עגלת ספרים: "להחזרה: ספר הסופגניות, כרך ג׳". איחור של 2,000 שנה.']);
}
/* 5. חדרי יציאה ומרפסות בריכה: שטיחי "ברוכים הבאים", שלטי בריכה, טבעות הצלה */
function exitPools(){
  [['exit_r',0xd8302c,-1],['exit_b',0x1d6fd6,1]].forEach(function(a){
    var r=C.ridx(a[0]),R=new T.Group(),cx=r.cx,cz=r.cz;
    var tx=ct(256,128,function(g,w,h){g.fillStyle='#'+('000000'+a[1].toString(16)).slice(-6);g.fillRect(0,0,w,h);g.strokeStyle='#ffe9b0';g.lineWidth=5;g.strokeRect(8,8,w-16,h-16);g.fillStyle='#ffe9b0';g.font='bold 34px Arial';g.textAlign='center';g.textBaseline='middle';g.fillText('ברוכים השבים',w/2,h/2);});
    pln(R,1.6,.8,MT(tx,0xffffff,.95,0),cx+a[2]*(-2.4),.02,cz+0,[-PI/2,0,0]);
    flush(R);
  });
  ['pool_r','pool_b'].forEach(function(id,k){
    var r=C.ridx(id),R=new T.Group(),cx=r.cx,cz=r.cz;
    var px=cx+(k?-3.4:3.4),pz=cz+2.0;
    cy(R,.04,.05,1.6,M(0x3a2a18,.8),px,.8,pz,null,8);
    signAt(R,'מי שקופץ מביא סופגניות לכולם',1.1,.45,px,1.5,pz+.06,0,'#0d4a7a','#ffffff','#ffd23a');
    var rg=grp(R,px,0,pz,0);tor(rg,.2,.06,M(0xe5484d,.5),0,.9,.08,[0,0,0],PI*2,8,18);
    flush(R);
    decoy(px,1.4,pz,.6,['🏊 השלט מזהיר: מי שקופץ מביא סופגניות לכולם. המציל כבר מכין רשימת הזמנות.']);
  });
}
[['garland',hallGarland],['towerOwl',towerOwl],['studioProps',studioProps],['archiveProps',archiveProps],['exitPools',exitPools]].forEach(function(p){try{p[1]();}catch(e){ERR(p[0],e);}});
/* ================= תוספות סבב 2: קישוטים ומשחקונים ================= */
function FEAT(id){(C.feats=C.feats||[]).push('furnish:'+id);}
function fxOnce(k,pts,msg){var m=C.me;if(!m)return;m.inv=m.inv||{};if(m.inv[k])return;m.inv[k]=1;m.pts=(m.pts||0)+pts;try{C.saveMe();C.refreshAll();}catch(e){}C.toast(msg);C.sfx('ok');}
function extras(){
  /* 1. סלון: שרשרת דגלוני חנוכה תלויה */
  (function(){var R=new T.Group(),cols=[0x1d6fd6,0xf2f2ee,0xe8c030,0xf2f2ee],a=[-3.9,2.1],b=[3.9,2.1],n=14,prev=null;
    for(var i=0;i<=n;i++){var u=i/n,x=a[0]+(b[0]-a[0])*u,y=2.95-Math.sin(u*PI)*.22;if(prev)rod(R,prev[0],prev[1],a[1],x,y,a[1],.004,M(0x5a4a3a,.8),4);prev=[x,y];
      if(i>0&&i<n){var t=new T.Mesh(UP,M2(cols[i%4],.8));t.scale.set(.22,.26,1);t.position.set(x,y-.14,a[1]);t.rotation.z=PI;R.add(t);}}
    flush(R);FEAT('hall-bunting');})();
  /* 2. סלון: קופת צדקה אינטראקטיבית */
  (function(){var R=new T.Group(),x=-2.5,z=3.55;
    cy(R,.16,.18,.7,M(0x5a3a20,.6),x,.35,z,null,12);cy(R,.19,.19,.04,BRASS,x,.72,z,null,14);cy(R,.17,.17,.04,BRASS,x,.02,z,null,14);bx(R,.1,.012,.02,M(0x111,.5),x,.745,z);
    pln(R,.2,.3,MB(label('צדקה',128,192,'#f0e4c8','#7a2a1a','#7a2a1a',54)),x,.38,z+.19);flush(R);
    var h=C.mkHit('fxPushke',x,.45,z,.45);var n=0;C.items.fxPushke=function(){n++;C.sfx('pick');
      if(n<7)C.toast('🪙 קלינק! ('+n+'/7) תרמתם מטבע לקופת הצדקה');else{n=0;fxOnce('fxPushke',5,'🪙 הקופה מלאה! דמי חנוכה לכולם (+5)');}};
    FEAT('hall-pushke');})();
  /* 3. הפקה: שעון קיר דיגיטלי "שעת צילום" שמתעדכן כל שנייה */
  (function(){var R=new T.Group(),x=3.55,y=2.6,z=5.6,cv=document.createElement('canvas');cv.width=256;cv.height=96;var g=cv.getContext('2d'),tx=new T.CanvasTexture(cv),last='';
    function draw(){var d=new Date(),str=('0'+d.getHours()).slice(-2)+':'+('0'+d.getMinutes()).slice(-2)+':'+('0'+d.getSeconds()).slice(-2);if(str===last)return;last=str;g.fillStyle='#050805';g.fillRect(0,0,256,96);g.fillStyle='#ff4040';g.font='bold 16px Arial, sans-serif';g.textAlign='center';g.fillText('שעת צילום',128,20);g.fillStyle='#ff6a4a';g.font='bold 48px monospace';g.fillText(str,128,74);tx.needsUpdate=true;}
    draw();var cm=new T.Mesh(UP,new T.MeshBasicMaterial({map:tx}));cm.scale.set(.8,.3,1);cm.position.set(x-.04,y,z);cm.rotation.y=-PI/2;scene.add(cm);
    bx(R,.05,.36,.88,M(0x1a1a1e,.6),x-.005,y,z);flush(R);var tk=0;ANIM.push(function(t){if(t-tk>1){tk=t;draw();}});
    C.mkHit('fxStudioClock',x-.4,y,z,.6);C.items.fxStudioClock=function(){C.sfx('pick');C.toast('🕒 שעת הצילום: מה שנראה כמו 25:00 הוא בעצם באג בשעון');};
    FEAT('studio-clock');})();
  /* 4. הפקה: קלפר אינטראקטיבי שסופר טייקים */
  (function(){var R=new T.Group(),x=-1.2,z=5.6,y=.9,g=grp(R,x,y,z,PI);bx(R,.7,.05,.5,WOOD(0x6a4424,.6),x,y-.03,z);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(q){cy(R,.025,.02,.88,WOOD(0x6a4424,.6),x+q[0]*.3,.44,z+q[1]*.2,null,6);});
    bx(g,.34,.22,.02,M(0x151518,.5),0,.12,0);bx(g,.34,.05,.02,M(0xf2f2ee,.5),0,.26,0,[0,0,.12]);
    pln(g,.3,.18,MB(label('טייק 1',256,150,'#151518','#f2f2ee',null,60)),0,.12,.012);flush(R);
    var tk=0;C.mkHit('fxClap',x,y+.15,z,.4);C.items.fxClap=function(){tk++;C.sfx('pick');C.toast('🎬 קלפר! טייק '+tk+': "ליל חנוכה, אותו דבר שוב"'+(tk%5==0?' (הבמאי מתעצבן)':''));};
    FEAT('studio-clapper');})();
  /* 5. מוסך: מד לחץ אוויר, משחק קצב */
  (function(){var R=new T.Group(),x=7.2,z=10.5,y=2.3,face=ct(256,256,function(g,w,h){g.fillStyle='#f4f2ec';g.beginPath();g.arc(128,128,120,0,7);g.fill();g.fillStyle='#4ac86a';g.beginPath();g.moveTo(128,128);g.arc(128,128,100,-1.1,-.2);g.fill();g.fillStyle='#f4f2ec';g.beginPath();g.arc(128,128,70,0,7);g.fill();g.strokeStyle='#222';g.lineWidth=6;g.beginPath();g.arc(128,128,120,0,7);g.stroke();g.fillStyle='#222';g.font='bold 26px Arial, sans-serif';g.textAlign='center';g.fillText('ליטר',128,200);});
    var gg=grp(scene,x,y,z-.02,0);cy(gg,.2,.2,.06,M(0x222228,.4,.6),0,0,-.02,[PI/2,0,0],24);pln(gg,.36,.36,new T.MeshBasicMaterial({map:face,transparent:true}),0,0,-.052,[0,PI,0]);gg.rotation.y=0;
    face.needsUpdate=true;var nd=grp(gg,0,0,-.06,0),needle=bx(nd,.012,.15,.004,M(0xc02020,.4),0,.07,0);var pr=0;
    ANIM.push(function(t){pr=Math.max(0,pr-.004);nd.rotation.z=-(-2.3+pr*3.2);});
    C.mkHit('fxGauge',x,y,z-.2,.45);var ok=0;C.items.fxGauge=function(){C.sfx('pick');if(pr>.3&&pr<.75){ok++;pr=.45;C.toast('✅ לחץ מושלם! ('+ok+'/3)');if(ok>=3){ok=0;fxOnce('fxGauge',5,'🛞 כל הצמיגים מנופחים בול! (+5)');}}else{pr=Math.min(1,pr+.35);C.toast(pr>.8?'💨 יותר מדי! הצמיג כמעט התפוצץ':'🛞 עוד קצת אוויר... נפחו שוב כשהמחוג בירוק');ok=0;}};
    FEAT('garage-gauge');})();
  /* 6. מוסך: גלגל חילוף על קיר + שלט */
  (function(){var R=new T.Group();tire(R,11.85,1.95,10.5,.32,[PI/2,0,0]);bx(R,.7,.06,.12,WOOD(0x6a4424,.7),11.85,1.55,10.5);
    var sg=new T.Mesh(UP,MB(label('חלפים: יום א׳–ה׳',256,80,'#1a2a4a','#f2e8a0','#f2e8a0',38)));sg.scale.set(1.0,.32,1);sg.position.set(11.6,2.7,10.54);sg.rotation.y=PI;scene.add(sg);flush(R);FEAT('garage-spare');})();
  /* 7. ארכיון: עכבר ספרים ועציץ קטן */
  (function(){var a=C.putAnimal('mouse',-11.9,10.0,2.2,1.0);var hh=C.mkHit('decoy',-11.9,.15,10.0,.4);C.DECOYS.push({p:[-11.9,.15,10.0],m:['🐭 עכבר ספרים: כרסם עמוד שלם בספר "דיני נרות". הוא מתעקש שזה היה דף חמישי.','🐭 הוא נושא פירור סופגנייה. איך הוא הגיע לארכיון?']});hh.userData.di=C.DECOYS.length-1;FEAT('archive-mouse');})();
  (function(){if(C.plant){C.plant(-4.9,5.0,1.0);}FEAT('archive-plant');})();
  /* 9. חדרי יציאה: עציצים */
  (function(){if(C.plant){C.plant(-10.2,-2.6,1.0);C.plant(10.2,-2.6,1.0);}FEAT('exit-plants');})();
}
/* ================= סבב קרקע 2 ================= */
function FT(k,r){C.feat=C.feat||{};C.feat[k]=r;}
function extras2(){
  /* 1. מוסך: כלב שומר ישן על שטיח ליד הדלת המזרחית */
  (function(){var R=new T.Group(),x=11.55,z=5.5;
    var rg=grp(R,x,0,z,.3);cy(rg,.5,.5,.015,M(0x7a2a24,.9),0,.01,0,null,20);cy(rg,.38,.38,.017,M(0xd8c8a0,.9),0,.012,0,null,20);flush(R);
    var d=C.putAnimal('dog',x,z,2.4,1.0);var hh=decoy(x,.3,z,.5,['🐕 כלב השמירה של המוסך ישן עמוק. מישהו שם לו לצד הכרית שלט: "אל תעירו, הוא עבד כל הלילה".','🐕 הוא חולם על סופגניות. הזנב זז.']);
    FT('ground_garagedog','garage');})();
  /* 2. מרפסות הבריכה: פלמינגו מתנפח צף ומתנדנד */
  ['pool_r','pool_b'].forEach(function(id,k){var r=C.ridx(id),wx=r.cx,wz=r.cz-1.2,R=new T.Group(),a=grp(scene,wx+(k?.6:-.6),.2,wz+.1,k?.5:2.5);
    tor(a,.4,.12,M(0xff7aa8,.5),0,0,0,[PI/2,0,0],PI*2,8,20);sp(a,.1,.14,.1,M(0xff7aa8,.5),.4,.3,0);rod(a,.4,.35,0,.4,.65,0,.03,M(0xff7aa8,.5),6);sp(a,.07,.06,.06,M(0xff7aa8,.5),.45,.7,0);con(a,.03,.1,M(0x222,.5),.55,.7,0,[0,0,-PI/2],6);
    ANIM.push(function(t){a.position.y=.2+Math.sin(t*1.3+k)*.015;a.rotation.z=Math.sin(t*.9+k*2)*.05;a.position.x=wx+(k?.6:-.6)+Math.sin(t*.2+k)*.1;});
    decoy(wx+(k?.6:-.6),.4,wz+.1,.6,['🦩 פלמינגו מתנפח צף בבריכה. מישהו כתב לו על הכנף: "תפוס! (חצי שעה)".']);FT('ground_flamingo',id);});
  /* 3. חדרי יציאה: חלון לילה עם וילונות בקיר הצפוני */
  [['exit_r',-5.55],['exit_b',5.55]].forEach(function(q){var R=new T.Group(),x=q[1],z=-3.02;
    if(C.nightWindow)C.nightWindow(x,1.7,z,0,1.1,1.2);
    [-.7,.7].forEach(function(dx){bx(R,.3,1.5,.04,FAB(q[0]=='exit_r'?0xa8262c:0x1f4fa8),x+dx,1.7,z+.05);});rod(R,x-.85,2.5,z+.05,x+.85,2.5,z+.05,.015,BRASS,6);
    flush(R);FT('ground_exitwindow',q[0]);});
}

/* ================= תוספות (סבב נוסף) ================= */
function extrasB(){
  var R=new T.Group(),H=function(h,y){return h;};
  /* 1. הפקה: ערימת ארגזי ציוד מסומנים בפינה הדרום-מזרחית + דקורטיבי */
  (function(){var a=grp(R,1.9,0,10.0,PI-.2),cs=M(0x2b2b30,.55,.4),tr=M(0xb9b9c0,.4,.8),lb=MB(label('ציוד שביר - לא להפיל',256,64,'#f2d230','#1a1a1e','#1a1a1e',34));
    bx(a,.9,.5,.6,cs,0,.25,0);bx(a,.8,.4,.55,cs,-.04,.7,0,[0,.12,0]);bx(a,.62,.34,.5,cs,.05,1.07,0,[0,-.2,0]);
    [-1,1].forEach(function(s){bx(a,.04,.5,.62,tr,s*.45,.25,0);bx(a,.04,.4,.57,tr,s*.4-.04,.7,0,[0,.12,0]);});
    [-.3,.3].forEach(function(x){cy(a,.05,.05,.03,M(0x111114,.7),x,-.0+.03,.36,[PI/2,0,0],10);});
    pln(a,.7,.17,lb,0,.38,.31);pln(a,.5,.12,lb,-.04,.78,.285,[0,.12,0]);
    decoy(1.9,.7,10.0,.6,['ארגז ציוד 🎬: בפנים מצאנו רק שלושה כבלים סבוכים וכריך של אתמול.','על הארגז כתוב "שביר". כנראה הכוונה לאגו של הבמאי.','הצלם אומר שהארגז הזה נפתח רק עם הצעקה "אקשן!"']);})();
  /* 2. מוסך: ארון כלים אדום על גלגלים עם מגירות ושלט */
  (function(){var a=grp(R,11.2,0,5.55,0),rd=M(0xb3261e,.45,.35),gy=M(0x8a8a92,.4,.8),lb=MB(label('ארגז כלים - להחזיר למקום',256,64,'#f6f4ee','#7a1a14','#7a1a14',30));
    bx(a,.9,.85,.5,rd,0,.55,0);bx(a,.96,.05,.56,gy,0,1.0,0);bx(a,.9,.06,.5,rd,0,.45,0);
    for(var i=0;i<4;i++){bx(a,.78,.15,.01,M(0x962018,.45,.35),0,.67+i*.0+(-i)*.0+(1.5-i)*.19-.1,.255);bx(a,.3,.025,.025,SILVER,0,.67+(1.5-i)*.19-.1+.03,.27);}
    [[-.4,-.2],[.4,-.2],[-.4,.2],[.4,.2]].forEach(function(p){cy(a,.05,.05,.04,M(0x111114,.7),p[0],.06,p[1],[0,0,PI/2],10);});
    bx(a,.04,.1,.4,M(0x111114,.7),-.47,.9,0);pln(a,.5,.12,lb,0,1.06,.0,[-PI/2,0,0]);
    cy(a,.02,.02,.12,M(0xe5c030,.5),-.25,1.08,.1,[0,0,PI/2],8);rod(a,.15,1.03,-.1,.3,1.03,.1,.012,SILVER,6);
    decoy(11.2,.8,5.6,.55,['ארגז כלים 🔧: בפנים יש 14 מפתחות ברגים ואף אחד מהם לא מתאים.','כתוב על המגירה: "מי שלקח את המברג, שיחזיר". המברג כבר עבר דירה.','בגלל קסם ההנדסה, כל כלי שמחפשים נמצא תמיד במגירה הכי תחתונה.']);})();
  /* 3. ארכיון: ערימת קלסרים ותיקים עם תוויות */
  (function(){var a=grp(R,-5.4,0,10.05,.3),cols=[0x6a2a2a,0x2a4a6a,0x3d5a2a,0x7a5a2a,0x4a2a5a],pm=M(0xd8c9a0,.9),lb=MB(label('תיקים ישנים',192,48,'#f0e4c8','#3a2414','#3a2414',28));
    bx(a,.7,.06,.5,WOOD(0x5a3a20,.6),0,.03,0);
    for(var i=0;i<5;i++){bx(a,.62,.14,.44,M(cols[i],.85),(i%2?.02:-.02),.13+i*.145,0,[0,(i-2)*.05,0]);bx(a,.58,.1,.01,pm,0,.13+i*.145,.226,[0,(i-2)*.05,0]);}
    pln(a,.4,.1,lb,0,.45,.235);
    cy(a,.03,.03,.1,M(0xe8e0d0,.5),.26,.9,.1,null,10);
    decoy(-5.4,.5,10.0,.5,['קלסרים 📁: על הראשון כתוב "פרוטוקול ישיבת ועד 1987". מעניין פחות ממה שזה נשמע.','תיק ישן: בפנים רק סרגל, מהדק מתכת וחשבונית של סופגניות.','נסו לא לפתוח: אבק של ארכיון גורם לעיטוש בן שלוש דקות.']);})();
  /* 4. מבוא המגדל: ספסל עץ עם כרית וסל תפוחים ליד הקיר המזרחי */
  (function(){var a=grp(R,3.05,0,-8.2,-PI/2),w=WOOD(0x5a3a20,.55);
    bx(a,1.3,.07,.42,w,0,.45,0);[-1,1].forEach(function(s){bx(a,.07,.45,.4,w,s*.55,.225,0);bx(a,.05,.05,.36,w,s*.55,.2,0);});bx(a,1.2,.04,.04,w,0,.2,0);
    bx(a,.5,.08,.34,VEL(0x7a1d1d),-.3,.52,0,[0,.08,0]);
    var bk=grp(a,.3,.49,0,0);cy(bk,.17,.14,.12,wicker(0x8a6a3a),0,.06,0,null,14);[[-.06,.04],[.07,.02],[0,-.06]].forEach(function(p,i){sp(bk,.055,.055,.055,M([0xc33a2a,0x8aa83a,0xd8802a][i],.6),p[0],.13,p[1]);});
    decoy(3.0,.55,-8.2,.55,['ספסל 🪑: מושב של אביר עייף. לפי הסימנים, הוא ישב כאן שעות והמתין להוראות.','סל תפוחים: הם שעווה. מישהו ניסה לנגוס, ועכשיו יש לו חיוך של שעווה.']);})();
  /* 5. יציאת האדומים: מעמד נעליים ומחצלת (בצד הרחוק מהפתח) */
  (function(){var a=grp(R,-10.2,0,-2.5,PI/2),w=WOOD(0x6a4424,.55);
    bx(a,1.0,.04,.34,w,0,.12,0);bx(a,1.0,.04,.34,w,0,.38,0);bx(a,1.0,.04,.34,w,0,.64,0);[-1,1].forEach(function(s){bx(a,.04,.7,.34,w,s*.5,.35,0);});
    [[-.3,0xc33a2a],[0,0x2a4a6a],[.3,0x222222]].forEach(function(p){bx(a,.12,.07,.26,M(p[1],.8),p[0],.175,0);sp(a,.06,.05,.1,M(p[1],.8),p[0],.2,.05);});
    [[-.25,0x3a3a40],[.2,0xe8e4dc]].forEach(function(p){bx(a,.12,.07,.26,M(p[1],.8),p[0],.435,0);});
    bx(a,.9,.014,.3,M(0x1f6a3a,.95),0,.012,.5);
    decoy(-10.2,.4,-2.5,.5,['מעמד נעליים 👟: זוג אחד אדום, אחד כחול ושלישי בלי בן זוג. סוד המסתורין של הכביסה.','הנעל הימנית מסתתרת מאחור. השמאלית יודעת איפה אבל שותקת.']);})();
  flush(R);
  /* 6. מרפסות הבריכה: לחיצה על הצידנית מפעילה צליל התזה */
  var splashCtx=null;
  C.items['splashy']=function(h){var d=C.DECOYS[h.userData.di];h.userData.n=(h.userData.n||0)+1;C.toast(d.m[(h.userData.n-1)%d.m.length]);
    try{var AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;splashCtx=splashCtx||new AC();var c=splashCtx,n=c.sampleRate*.5|0,b=c.createBuffer(1,n,c.sampleRate),dt=b.getChannelData(0);for(var i=0;i<n;i++)dt[i]=(Math.random()*2-1)*Math.pow(1-i/n,2.2)*(.6+.4*Math.sin(i*.02));var s=c.createBufferSource();s.buffer=b;var f=c.createBiquadFilter();f.type='bandpass';f.frequency.value=1400;f.Q.value=.6;var gn=c.createGain();gn.gain.value=.25;s.connect(f);f.connect(gn);gn.connect(c.destination);s.start();}catch(e){}};
  ['pool_r','pool_b'].forEach(function(id){var r=C.ridx(id);C.DECOYS.push({p:[r.cx,.5,r.cz-3.4],m:['בלופ! 💦 מישהו קפץ למים. אפשר להישבע שזה היה הדג הצהוב.','פלאש! 🌊 הבריכה מתיזה. לא ברור אם זה רוח או סתם מישהו שמנסה להרשים.','המים צלולים: בקרקעית רואים רק צל של סופגנייה ענקית. ככה זה בחנוכה.']});
    var hit=C.mkHit('decoy',r.cx,.35,r.cz-.2,1.1);hit.userData.di=C.DECOYS.length-1;hit.userData.item='splashy';});
}

/* ================= תוספות סבב 3: קומת הקרקע ================= */
var AC3=null;
function tone(f,t0,dur,vol,type){try{var AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;AC3=AC3||new AC();var c=AC3,o=c.createOscillator(),g=c.createGain(),t=c.currentTime+t0;o.type=type||'sine';o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol||.15,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+dur+.05);}catch(e){}}
function extrasC(){
  var R=new T.Group();
  /* 1. סלון: גרמופון עתיק על שידה קטנה, לחיצה מנגנת פתיחה של "מעוז צור" */
  (function(){var a=grp(R,-1.9,0,3.35,PI),w=WOOD(0x4a2c16,.55),br=BRASS;
    bx(a,.6,.5,.45,w,0,.25,0);bx(a,.52,.04,.4,w,0,.52,0);bx(a,.2,.025,.025,br,0,.3,.23);
    bx(a,.44,.12,.34,w,0,.6,0);cy(a,.15,.15,.015,M(0x111114,.4),0,.67,0,null,18);cy(a,.025,.025,.03,br,0,.69,0,null,8);
    rod(a,.14,.7,0,.2,.88,0,.012,br,6);
    con(a,.24,.4,br,.02,.98,.0,[0,0,-PI/2.2],16);
    var h=C.mkHit("gramo",-1.9,.8,3.35,.6);})();
  C.items['gramo']=function(h){var n=[392,392,440,392,523,494,392,392,440,392,587,523],t=0;n.forEach(function(f,i){tone(f,t,.28,.1,'triangle');t+=(i%6===5?.5:.3);});
    h.userData.n=(h.userData.n||0)+1;C.toast(['🎶 הגרמופון מנגן "מעוז צור" בקול חורק. בצד מישהו כבר מזמזם.','🎶 התקליט נתקע על "ישועתי". תרגיל לסבלנות.','🎶 הפעם בלי חריקות, כמעט נשמע כמו במקהלה.'][(h.userData.n-1)%3]);};
  FEAT('hall-gramophone');
  /* 2. מוסך: כלבלב ישן על מיטה עם קערת מים ועצם */
  (function(){var a=grp(R,9.9,0,9.2,-.6);cy(a,.45,.5,.1,FAB(0x7a2a2a),0,.05,0,null,18);cy(a,.34,.34,.02,FAB(0xd8c9a0),0,.11,0,null,18);
    cy(a,.1,.08,.06,SILVER,.62,.03,.2,null,12);cy(a,.085,.085,.01,M(0x6aa8d8,.2),.62,.06,.2,null,12);
    bx(a,.16,.04,.04,CREAM,-.6,.02,.3,[0,.4,0]);sp(a,.04,.04,.04,CREAM,-.68,.03,.27);sp(a,.04,.04,.04,CREAM,-.52,.03,.33);
    C.putAnimal("dog",9.9,9.2,-.9,.75);
    var hh=C.mkHit("dogz",9.9,.4,9.2,.65);})();
  C.items['dogz']=function(h){h.userData.n=(h.userData.n||0)+1;var k=(h.userData.n-1)%4;C.sfx('pick');
    if(k===0)tone(200,0,.15,.12,'square'),tone(150,.18,.2,.12,'square');
    C.toast(['🐶 הכלב פותח עין אחת, מרחרח וחוזר לישון. הוא שומר רק על המוסך, לא על הסופגניות.','🐶 "הב!" שקט. כנראה חלם על עצם בצורת סביבון.','🐶 הוא מזיז את הזנב פעם אחת. זה כבר נחשב קבלת פנים.','🐶 על הקערה כתוב "ג׳ק". הכלב מתעקש שקוראים לו "מכבי".'][k]);};
  FEAT('garage-dog');
  /* 3. מבוא המגדל: פעמון נחושת על הקיר המערבי עם חבל */
  (function(){var a=grp(R,-3.55,0,-6.3,PI/2),br=BRASS,bell=grp(grp(scene,-3.55,1.92,-6.3,PI/2),0,0,.36,0);
    bx(a,.4,.5,.05,WOOD(0x4a2c16,.55),0,1.9,.03);bx(a,.05,.05,.4,br,0,2.14,.2);bx(a,.05,.2,.05,br,0,2.04,.38);
    con(bell,.15,.24,br,0,-.12,0,null,16);cy(bell,.17,.17,.02,br,0,-.25,0,null,16);sp(bell,.035,.035,.035,br,0,-.28,0);
    rod(a,0,1.64,.36,0,1.2,.36,.01,M(0xb89868,.9),5);sp(a,.04,.04,.04,M(0xb89868,.9),0,1.18,.36);
    var swing=0;
    C.items['towerBell']=function(h){C.sfx('pick');[523,1047,1568].forEach(function(f,i){tone(f,0,2.2/(1+i),[.16,.07,.04][i]);});swing=1;C.toast('🔔 הפעמון מצלצל בכל הטירה. אפילו הינשוף הציץ בבהלה.');};
    C.winAnim.push(function(t){if(swing>.01){bell.rotation.x=Math.sin(t*9)*swing*.4;swing*=.985;}else if(swing){swing=0;bell.rotation.x=0;}});
    C.mkHit('towerBell',-3.2,1.5,-6.3,.6);})();
  FEAT('tower-bell');
  /* 4. בריכות: מדחום קיר "טמפרטורת המים" */
  [['pool_r',-3.97,-PI/2],['pool_b',3.97,PI/2]].forEach(function(q){var z=-6.1,pl=new T.Mesh(UP,MB(label('המים 28 מעלות · כמעט חם',256,80,'#0e5a7a','#fff6d8','#e8c030',34)));pl.scale.set(.9,.28,1);pl.position.set(q[1],1.75,z);pl.rotation.y=q[2];R.add(pl);
    C.mkHit('poolTemp',q[1]+(q[1]<0?-.3:.3),1.7,z,.6);});
  C.items['poolTemp']=function(h){h.userData.n=(h.userData.n||0)+1;C.sfx('pick');C.toast(['🌡️ המדחום מראה 28 מעלות. הברווז הגומי טוען שזה 40.','🌡️ מישהו הדביק פתק: "המים חמים רק בסיפורים".','🌡️ המים בדיוק לפי הטעם: לא קר מדי ולא חם מדי, כמו דייסה.'][(h.userData.n-1)%3]);};
  FEAT('pool-thermo');
  flush(R);
}
/* ---------- הרצה ---------- */
[['hall',typeof hall==='function'?hall:null],['studio',typeof studio==='function'?studio:null],['garage',typeof garage==='function'?garage:null],['archive',typeof archive==='function'?archive:null],['tower',typeof tower==='function'?tower:null],['exits',typeof exits==='function'?exits:null],['pools',typeof pools==='function'?pools:null],['extras',extras],['extrasB',extrasB],['extras2',extras2],['extrasC',extrasC]].forEach(function(p){if(p[1])try{p[1]();}catch(e){ERR(p[0],e);}});
C.winAnim.push(function(t){ANIM.forEach(function(f){f(t);});FL.forEach(function(s,i){var q=1+Math.sin(t*10+i*2)*.12+Math.sin(t*17+i)*.07;s.scale.set(.07*q,.1*(2-q),1);});});

/* ================= סבב מוסיף (ריצה 2026-12-08, קומת קרקע) ================= */
try{(function(){
  C.feat=C.feat||[];
  var R=new T.Group();
  /* 1. הפקה: מטף כיבוי על הקיר המערבי עם שלט */
  try{var a=grp(R,-.6,0,10.55,PI),rd=M(0xc22a22,.4,.2);
    bx(a,.16,.5,.02,M(0x3a3a40,.5,.6),0,1.1,.01);cy(a,.075,.075,.42,rd,0,1.1,.09,null,12);sp(a,.075,.05,.075,rd,0,1.33,.09);
    cy(a,.025,.025,.08,SILVER,0,1.4,.09,null,8);bx(a,.14,.025,.03,M(0x222228,.5),.04,1.45,.09);
    rod(a,.07,1.38,.09,.13,1.0,.16,.012,M(0x111114,.7),5);bx(a,.1,.06,.005,M(0xf2f2ee,.5),0,1.0,.166);
    pln(a,.3,.2,MB(label('מטף כיבוי',192,128,'#c22a22','#fff','#fff',42)),0,1.7,.01);
    decoy(-.6,1.2,10.4,.4,['🧯 מטף כיבוי: בדיקה אחרונה לפני שלוש חנוכות. הבמאי אמר "זה בסך הכול סופגניות".','🧯 תמיד עדיף שיהיה ליד הסט, במיוחד כשיש נרות.']);
    C.feat.push('studio_extinguisher');}catch(e){ERR('fx1',e);}
  /* 2. מוסך: לוח כלים (פגבורד) על הקיר המזרחי */
  try{var b=grp(R,12.55,.57,6.5,-PI/2),pb=M(0x8a6a44,.85),mt=M(0x9a9aa2,.35,.8),hw=WOOD(0x5a3a20,.6);
    bx(b,1.3,.9,.03,pb,0,1.5,.015);bx(b,1.34,.04,.05,hw,0,1.97,.02);bx(b,1.34,.04,.05,hw,0,1.03,.02);
    bx(b,.04,.02,.04,mt,-.5,1.7,.05);bx(b,.025,.3,.025,hw,-.5,1.52,.05);bx(b,.14,.07,.04,mt,-.5,1.7,.06);
    bx(b,.03,.4,.02,mt,-.15,1.5,.05);tor(b,.06,.02,mt,-.15,1.74,.05,null,PI*1.5,6,10);
    bx(b,.5,.06,.02,mt,.3,1.7,.05);for(var i=0;i<9;i++)bx(b,.02,.03,.015,mt,.07+i*.05,1.665,.05);
    cy(b,.03,.03,.25,M(0xd8a020,.5),.1,1.3,.06,[0,0,PI/2],8);bx(b,.1,.04,.02,M(0xc22a22,.5),.45,1.3,.05);
    [-.45,-.15,.2,.5].forEach(function(x){bx(b,.025,.025,.02,M(0x333338,.7),x,1.2,.04);});
    pln(b,.5,.1,MB(label('כל כלי במקומו',256,64,'#f2e8a0','#3a2414','#3a2414',32)),0,2.1,.02);
    b.scale.set(.62,.62,.62); /* תיקון חפיפה: הלוח (1.3 מ') כיסה חצי מפתח הגינה (z 6.95-8.25); הוקטן והוזז צפונה */
    decoy(12.35,1.5,6.5,.45,['🔨 לוח הכלים: מצוירים קווי מתאר סביב כל כלי. את הפטיש כנראה ממש לא החזירו.','🔧 כל כלי יושב בצורה המדויקת שלו. ברגים לא מחפשים כאן סיפורים.']);
    C.feat.push('garage_pegboard');}catch(e){ERR('fx2',e);}
  /* 3. ארכיון: קורי עכביש בפינה המערבית-דרומית */
  try{var wb=ct(128,128,function(g,w,h){g.strokeStyle='rgba(235,235,230,.75)';g.lineWidth=1.2;
      for(var i=0;i<=6;i++){var an=i/6*PI/2;g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(an)*w*.98,Math.sin(an)*h*.98);g.stroke();}
      for(var r=1;r<=6;r++){var rr=r*20;g.beginPath();for(var j=0;j<=6;j++){var an2=j/6*PI/2,q=rr*(j%2?.86:1);g.lineTo(Math.cos(an2)*q,Math.sin(an2)*q);}g.stroke();}});
    var web=new T.Mesh(UP,new T.MeshBasicMaterial({map:wb,transparent:true,depthWrite:false,side:DS}));web.scale.set(1.0,1.0,1);web.position.set(-12.52,2.55,10.1);web.rotation.y=PI/2;scene.add(web);
    decoy(-12.2,2.5,10.1,.45,['🕸️ קורי עכביש עתיקים. העכביש יצא לפנסיה ועבר למרתף.','🕸️ מי שמנקה כאן את הפינות יחכה עוד הרבה חנוכות.']);
    C.feat.push('archive_cobweb');}catch(e){ERR('fx3',e);}
  /* 4. מבוא המגדל: לפיד קיר בברזל עם להבה */
  try{var t=grp(R,-3.55,0,-6.5,PI/2),ir=M(0x2a2a30,.6,.6);
    bx(t,.1,.3,.02,ir,0,2.0,.01);rod(t,0,1.9,.02,0,1.8,.2,.02,ir,6);cy(t,.07,.04,.12,ir,0,1.86,.2,null,10);
    cy(t,.05,.05,.3,WOOD(0x4a2a14,.8),0,2.0,.2,[.12,0,0],8);cy(t,.075,.075,.04,ir,0,2.12,.2,null,10);
    var fl=M2(0xff8a20,.5);fl.emissive=new T.Color(0xff6a10);fl.emissiveIntensity=1.1;
    con(t,.07,.22,fl,0,2.25,.2,null,8);con(t,.04,.14,ME(0xffd860,0xffc040,1.2),0,2.24,.2,null,8);
    decoy(-3.4,2.1,-6.5,.4,['🔥 לפיד קיר: מישהו הדליק אותו עוד לפני שהטירה נבנתה. אל תשאלו מי מחליף שמן.','🔥 הלהבה לא מפסיקה לעמוד בדיוק במקום אחד. בטח מגנט.']);
    C.feat.push('tower_torch');}catch(e){ERR('fx4',e);}
  /* 5. סלון: מעמד מטריות נחושת בפינה */
  try{var u=grp(R,-2.85,0,-3.05,0),br=M(0xb08a3a,.35,.8);
    cy(u,.17,.15,.55,br,0,.275,0,null,16);tor(u,.17,.014,br,0,.55,0,[PI/2,0,0],PI*2,6,16);cy(u,.15,.15,.02,M(0x6a4a1a,.5,.5),0,.02,0,null,16);
    [[-.06,0x1f3a6a,.1],[.06,0x7a1d1d,-.08],[0,0x222226,.0]].forEach(function(q,i){
      rod(u,q[0]*.5,.4,q[2]*.8,q[0],1.0+i*.05,q[2]+.0,.012,M(0x2a2a2e,.5,.4),5);cy(u,.002,.07,.5,M(q[1],.8),q[0],.88+i*.05,q[2],null,10);
      tor(u,.03,.01,M(0x6a4424,.6),q[0],.38+i*.0,q[2]*.8,[PI/2,0,0],PI,6,10);});
    decoy(-2.85,.7,-3.05,.45,['☂️ מעמד מטריות: שלוש מטריות ואף אחת לא יבשה. בטירה הזאת תמיד יורד גשם של רמזים.','☂️ המטריה האדומה שייכת לבמאי. גם היא מסתובבת בלי רשות.']);
    C.feat.push('hall_umbrellas');}catch(e){ERR('fx5',e);}
  flush(R);
})();}catch(e){ERR('round-ground',e);}

/* ================= סבב ב (ריצה 2026-12-08 ג, קומת קרקע) ================= */
try{(function(){
  var R2=new T.Group();
  /* 1. מוסך: ערימת צמיגים ליד הפתח המזרחי */
  try{var tg=grp(R2,12.15,0,6.45,0),rb=M(0x1a1a1c,.95),hb=M(0x9a9aa2,.35,.8);
    [.08,.23,.38].forEach(function(y,i){tor(tg,.22,.08,rb,.01*i,y,0,[PI/2,0,0],PI*2,10,18);});
    cy(tg,.06,.06,.04,hb,0,.48,0,null,10);
    pln(tg,.4,.14,MB(label('צמיגי חורף',192,64,'#f2e8a0','#3a2414','#3a2414',30)),0,.7,.0,[0,-PI/2,0]);
    decoy(12.15,.4,6.45,.45,['🛞 ערימת צמיגים. מישהו כתב עליה "חורף" ושכח שאנחנו בחנוכה.','🛞 הצמיג התחתון נראה הכי עייף, הוא נושא את כל השאר.']);
    FEAT('garage-tires');}catch(e){ERR('fy1',e);}
  /* 2. ארכיון: מאוורר תקרה איטי מעל השולחנות (אנימציה זולה: סיבוב קבוצה אחת) */
  try{var fan=grp(scene,-10.3,3.0,7.9,0),fw=WOOD(0x5a3418,.6),fbr=M(0xb08a3a,.35,.8);
    cy(fan,.015,.015,.2,fbr,0,.2,0,null,6);cy(fan,.08,.1,.07,fbr,0,.02,0,null,12);
    var bl=grp(fan,0,0,0,0);[0,1,2,3].forEach(function(i){var a2=i*PI/2;bx(bl,.5,.012,.11,fw,Math.cos(a2)*.36,0,Math.sin(a2)*.36,[0,-a2,.04]);});
    cy(bl,.05,.05,.04,fbr,0,-.03,0,null,10);
    C.winAnim.push(function(t){bl.rotation.y=t*1.6;});
    decoy(-10.3,2.8,7.9,.8,['🌀 מאוורר תקרה איטי. הוא מזיז את האבק מצד לצד כדי שלא יתיישן.','🌀 המאוורר מסתובב בקצב של חקירה: לאט, ובלי לסיים.']);
    FEAT('archive-ceilingfan');}catch(e){ERR('fy2',e);}
  /* 3. מבוא המגדל: שעון חול ענק על דום, לחיץ עם צליל */
  try{var hgG=grp(R2,1.9,0,-12.6,0),hw=WOOD(0x4a2a14,.6),gl=M(0xcfe8f0,.1,.1),sa=M(0xe8c060,.9);
    cy(hgG,.2,.24,.9,M(0x6a5a4a,.9),0,.45,0,null,12);bx(hgG,.5,.04,.5,hw,0,.92,0);bx(hgG,.5,.04,.5,hw,0,1.78,0);
    [[-.2,-.2],[.2,-.2],[-.2,.2],[.2,.2]].forEach(function(p){cy(hgG,.015,.015,.84,hw,p[0],1.35,p[1],null,6);});
    con(hgG,.16,.4,gl,0,1.55,0,[PI,0,0],14);con(hgG,.16,.4,gl,0,1.15,0,null,14);
    con(hgG,.1,.18,sa,0,1.05,0,null,10);sp(hgG,.05,.03,.05,sa,0,1.33,0);
    pln(hgG,.4,.12,MB(label('הזמן רץ',160,56,'#2a1a0c','#ffe9b0','#c9a24a',30)),0,.55,.245);
    C.mkHit('fxHourglass',1.9,1.4,-12.6,.55);
    C.items.fxHourglass=function(){C.sfx('pick');C.toast('⏳ שעון החול: החול זורם, והסופגניות נגמרות מהר ממנו.');};
    FEAT('tower-hourglass');}catch(e){ERR('fy3',e);}
  /* 4. מרפסות בריכה: מיטת שיזוף עם מגבת */
  [['pool_r',-9.9,-5.0,0xc22a22,PI/2],['pool_b',9.9,-5.0,0x2a5ac2,-PI/2]].forEach(function(q){try{
    var lg=grp(R2,q[1],0,q[2],q[4]),fr=M(0xe8e8ea,.4,.3),cu=M(0xf4efe0,.9);
    [-.25,.25].forEach(function(x){[-.55,.55].forEach(function(z){cy(lg,.02,.02,.26,fr,x,.13,z,null,6);});});
    bx(lg,.6,.06,.7,cu,0,.29,.2);bx(lg,.6,.06,.6,cu,0,.55,-.46,[.6,0,0]);
    bx(lg,.6,.01,.2,M(q[3],.9),0,.325,.12);bx(lg,.6,.012,.1,M(0xf4f4f4,.9),0,.326,.12);
    sp(lg,.12,.04,.08,M(0xf4f4f4,.9),0,.36,-.1);
    decoy(q[1],.45,q[2],.55,['🏖️ מיטת שיזוף עם מגבת. מישהו הניח עליה כוס מיץ ונעלם באמצע חנוכה.','🏖️ המגבת עדיין לחה. ההכרזה אמרה "שעה", ועברו שלוש.']);
    FEAT('pool-lounger-'+q[0]);}catch(e){ERR('fy4',e);}});
  /* 5. חדרי היציאה: שטיחון כניסה בעברית */
  [['exit_r',-7.6,PI/2,'#7a1d1d'],['exit_b',7.6,-PI/2,'#1d3a7a']].forEach(function(q){try{
    var mg=grp(R2,q[1],.03,1.2,q[2]);
    pln(mg,.9,.55,MB(label('ברוכים היוצאים',256,160,q[3],'#ffe9b0','#ffe9b0',34)),0,0,0,[-PI/2,0,0]);
    decoy(q[1],.2,1.2,.5,['🧽 שטיחון: "ברוכים היוצאים". בדרך החוצה חובה לנגב רגליים.','🧽 על השטיחון עדיין חתימות של נעליים מהחגיגה.']);
    FEAT('exit-mat-'+q[0]);}catch(e){ERR('fy5',e);}});
  /* 6. הפקה: מיקרופון בום תלוי מהתקרה, לחיץ */
  try{var bm=grp(R2,0,0,0,0),bk=M(0x1a1a1e,.6,.4);
    rod(bm,3.4,2.85,6.0,.9,2.45,7.7,.022,bk,6);sp(bm,.11,.07,.07,M(0x3a3a3e,1),.9,2.45,7.7);
    bx(bm,.08,.1,.08,bk,3.4,2.85,6.0);
    C.mkHit('fxBoom',1.4,2.4,7.4,.8);
    C.items.fxBoom=function(){C.sfx('pick');C.toast('🎙️ מיקרופון בום: "שקט על הסט!" ... ורק הדוחן בחוץ ממשיך לצפצף.');};
    FEAT('studio-boommic');}catch(e){ERR('fy6',e);}
  flush(R2);
})();}catch(e){ERR('round-ground-b',e);}

/* ===== משחק חדר חדש: חדר ההפקה, מיקס תאורה ===== */
try{(function(){
  function E(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  var cur=null;
  var f=function(box,done){
    var g={dead:false,won:false,sl:[]};if(cur)cur.dead=true;cur=g;
    g.win=function(w){if(g.won)return;g.won=true;g.dead=true;done(w);};
    box.textContent='';box.style.direction='rtl';
    E('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','🎬 מיקס התאורה',box);
    E('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center','הבמאי רוצה בדיוק את הגוון מהדוגמה. כוונו שלושה מחוונים (אדום, ירוק, כחול) עד שהאור שלכם נראה אותו דבר.',box);
    var tg=[40+Math.floor(Math.random()*180),40+Math.floor(Math.random()*180),40+Math.floor(Math.random()*180)],v=[128,128,128],tol=26;
    var row=E('div','display:flex;gap:10px;justify-content:center;margin-bottom:10px',null,box);
    function sw(t){var c=E('div','text-align:center;font-size:13px',null,row);var s=E('div','width:96px;height:70px;border-radius:12px;border:2px solid #ffe9b0',null,c);E('div','margin-top:3px',t,c);return s;}
    var sT=sw('הדוגמה'),sM=sw('האור שלכם'),names=['אדום','ירוק','כחול'],cols=['#e5484d','#4ac86a','#3b82f6'];
    sT.style.background='rgb('+tg.join(',')+')';
    function paint(){sM.style.background='rgb('+v.join(',')+')';}
    function ok(){for(var i=0;i<3;i++)if(Math.abs(v[i]-tg[i])>tol)return false;return true;}
    var msg=E('div','margin-top:8px;font-size:14px;text-align:center;min-height:20px',null,box);
    function chk(){paint();if(ok()){msg.textContent='✔ בול! הבמאי צועק "חתוך, מעולה!"';g.win('כיוונתם את התאורה בדיוק לגוון שביקש הבמאי.');}else msg.textContent='עוד קצת...';}
    names.forEach(function(n,i){var r=E('label','display:flex;align-items:center;gap:8px;margin:6px 0;color:'+cols[i],null,box);E('span','width:46px;font-weight:bold',n,r);
      var inp=E('input','flex:1;accent-color:'+cols[i]+';height:34px',null,r);inp.type='range';inp.min=0;inp.max=255;inp.value=128;
      inp.addEventListener('input',function(){if(g.won)return;v[i]=+inp.value;paint();});inp.addEventListener('change',function(){if(!g.won)chk();});g.sl.push(inp);});
    g.solve=function(){for(var i=0;i<3;i++){v[i]=tg[i];g.sl[i].value=tg[i];}chk();};
    paint();
  };
  f.roomId='studio';f.solveForTest=function(){if(cur&&cur.solve)cur.solve();};
  if(!C.roomGames.studio){C.roomGames.studio=f;FEAT('studio-lightmix');}
})();}catch(e){ERR('studio-game',e);}

/* ================= סבב קרקע 3 (ריצה 2026-12-08 ג) ================= */
try{(function(){
  var R=new T.Group();
  /* 1. סלון: שעון סבא עם מטוטלת מתנדנדת וצליל */
  try{var x=3.72,z=-2.7,gc=grp(R,x,0,z,-PI/2),wd=WOOD(0x4a2a14,.5);
    bx(gc,.5,.18,.32,wd,0,.09,0);bx(gc,.4,1.2,.26,wd,0,.78,0);bx(gc,.5,.5,.3,wd,0,1.62,0);bx(gc,.56,.06,.34,wd,0,1.9,0);bx(gc,.44,.08,.3,BRASS,0,.2,0);
    bx(gc,.3,.7,.02,M(0x0c0a08,.6),0,.85,.131);
    var fc=ct(128,128,function(g,w,h){g.fillStyle='#f4ecd4';g.beginPath();g.arc(64,64,60,0,7);g.fill();g.strokeStyle='#3a2a10';g.lineWidth=4;g.stroke();g.fillStyle='#3a2a10';g.font='bold 18px Arial';g.textAlign='center';g.textBaseline='middle';[12,3,6,9].forEach(function(n,i){var a=i*PI/2-PI/2;g.fillText(n,64+Math.cos(a)*44,64+Math.sin(a)*44);});g.lineWidth=5;g.beginPath();g.moveTo(64,64);g.lineTo(64,28);g.stroke();g.beginPath();g.moveTo(64,64);g.lineTo(90,74);g.stroke();});
    pln(gc,.38,.38,MB(fc),0,1.62,.152);
    var pv=grp(scene,x-.14,1.25,z,-PI/2);rod(pv,0,0,0,0,-.55,0,.008,BRASS,5);cy(pv,.08,.08,.02,BRASS,0,-.58,0,[PI/2,0,0],14);
    var ph=0;ANIM.push(function(t){pv.rotation.z=Math.sin(t*3.14)*.22;});
    C.mkHit('fxGrandClock',x-.4,1.3,z,.55);C.items.fxGrandClock=function(){C.sfx('pick');try{var d=new Date(),n=d.getHours()%12||12;C.toast('🕰️ שעון הסבא מצלצל '+n+' פעמים. הוא תמיד מאחר בדקה, אבל בטוח שהוא צודק.');}catch(e){}};
    FT('ground_grandclock','hall');}catch(e){ERR('g3-1',e);}
  /* 2. הפקה: מיקרופון בום על מעמד (רואים את הפרווה האפורה) */
  try{var mx=2.9,mz=9.6,mg=grp(R,mx,0,mz,0),dk=M(0x1a1a1f,.5,.5);
    cy(mg,.28,.3,.04,dk,0,.02,0,null,14);cy(mg,.03,.03,1.6,dk,0,.8,0,null,8);
    rod(mg,0,1.6,0,-.9,1.85,.2,.02,dk,6);bx(mg,.12,.1,.1,BRASS,0,1.6,0);
    cy(mg,.05,.05,.3,M(0x8a8a90,1),-.95,1.85,.22,[0,0,PI/2],10);sp(mg,.06,.05,.05,M(0x8a8a90,1),-1.1,1.85,.22);
    cy(mg,.012,.012,.5,M(0x111,.8),-.2,1.75,.2,[0,0,1.2],4);
    pln(mg,.34,.1,MB(label('שקט! מצלמים',160,48,'#c22a22','#fff',null,26)),0,1.95,0,[0,PI/2,0]);
    decoy(mx-.5,1.7,mz,.6,['🎙️ מיקרופון בום: מקליט הכול. גם את מה שאמרתם על הבמאי לפני רגע.','🎙️ הפרווה על המיקרופון נקראת "ארנבון מת". אל תשאלו, זה מונח מקצועי.']);
    FT('ground_boommic','studio');}catch(e){ERR('g3-2',e);}
  /* 3. ארכיון: סולם ספריה נשען על הקיר המערבי עם פס מסילה */
  try{var lg=grp(R,-12.45,0,7.2,0),wd2=WOOD(0x7a5230,.6);
    rod(lg,0,2.45,-.15,.75,.05,-.15,.022,wd2,6);rod(lg,0,2.45,.15,.75,.05,.15,.022,wd2,6);
    for(var i=0;i<7;i++){var u=.12+i*.13;bx(lg,.04,.03,.34,wd2,.75*u,2.45-2.4*u,0);}
    rod(lg,-.05,2.55,-1.2,-.05,2.55,1.2,.02,BRASS,6);bx(lg,.06,.1,.06,BRASS,-.03,2.5,-.15);bx(lg,.06,.1,.06,BRASS,-.03,2.5,.15);
    flush(R);}catch(e){ERR('g3-3',e);}
  FT('ground_ladder','archive');
  /* 4. מוסך: שני חביות שמן עם שלט "דליק!" ופח זבל */
  try{var R2=new T.Group(),bg=grp(R2,11.0,0,10.2,PI),rd=M(0xb02a22,.5,.3),bl=M(0x1f4a8a,.5,.3),bn=M(0x222226,.4,.7);
    [[0,rd],[.62,bl]].forEach(function(q){cy(bg,.27,.27,.85,q[1],q[0],.425,0,null,16);[.2,.65].forEach(function(y){tor(bg,.27,.014,bn,q[0],y,0,[PI/2,0,0],PI*2,6,16);});cy(bg,.22,.22,.02,bn,q[0],.86,0,null,14);});
    pln(bg,.36,.18,MB(label('דליק!',128,64,'#ffd23a','#7a1010','#7a1010',34)),0,.9,.275);
    decoy(10.7,.6,9.75,.55,['🛢️ חביות שמן: אחת אדומה ואחת כחולה. מישהו כתב "שמן זית?" והמכונאי כעס מאוד.','🛢️ שמן לחנוכה? לא, זה של המכוניות. אל תטגנו בזה סופגניות.']);
    flush(R2);FT('ground_barrels','garage');}catch(e){ERR('g3-4',e);}
  flush(R);
})();}catch(e){ERR('round-ground3',e);}

/* ================= סבב קרקע 4 (ריצה 2026-12-08 ד): אקווריום, פעמון, ושני משחקי חדר ================= */
try{(function(){
  var R=new T.Group();
  /* 1. סלון: אקווריום על ארונית בפינה הצפון-מערבית (ליד האח), עם דגים שוחים ובועות עולות */
  try{var ax=-3.3,az=-3.3,ag=grp(R,ax,0,az,PI/4),wd=WOOD(0x3a2212,.5);
    bx(ag,.95,.7,.5,wd,0,.35,0);bx(ag,.99,.04,.54,BRASS,0,.72,0);
    bx(ag,.86,.46,.42,GLASS,0,.97,0);bx(ag,.86,.05,.42,M(0xd9c8a0,1),0,.77,0);
    bx(ag,.9,.04,.46,wd,0,1.22,0);bx(ag,.5,.05,.14,ME(0xfff2c0,0xffe9b0,.9),0,1.18,0);
    sp(ag,.1,.07,.08,M(0x6a6a70,.9),-.25,.82,.1);sp(ag,.07,.05,.06,M(0x5a5a62,.9),.2,.81,-.08);
    var ag2=grp(scene,ax,0,az,PI/4),fish=[];[[0xff8a30,.07],[0xffd23a,.06],[0x3b82f6,.055]].forEach(function(q,i){var f=grp(ag2,0,.95+i*.1,0,0);
      sp(f,q[1],q[1]*.55,q[1]*.5,ME(q[0],q[0],.35),0,0,0);con(f,q[1]*.6,q[1]*1.1,ME(q[0],q[0],.35),-q[1]*1.3,0,0,[0,0,PI/2],6);fish.push(f);});
    var bub=[];for(var bi=0;bi<3;bi++)bub.push(sp(ag2,.012,.012,.012,ME(0xdff6ff,0xaadfff,.6),.3,.8,.1));
    ANIM.push(function(t){fish.forEach(function(f,i){var u=t*(.5+i*.17)+i*2;f.position.x=Math.sin(u)*.32;f.position.z=Math.sin(u*.7+i)*.1;f.rotation.y=Math.cos(u)>0?0:PI;f.position.y=.93+i*.1+Math.sin(u*1.6)*.03;});
      bub.forEach(function(b,i){var u=(t*.35+i*.33)%1;b.position.y=.8+u*.35;b.position.x=.3+Math.sin(u*9+i)*.015;});});
    C.mkHit('fxAquarium',ax+.3,1.0,az+.3,.65);
    C.items.fxAquarium=function(){C.sfx('pick');tone(1200,0,.08,.08);tone(1500,.1,.06,.06);tone(900,.2,.1,.07);C.toast(['🐠 הדג הכתום מביט בכם בביטול. הוא רוצה סופגנייה, אבל לא יקבל.','🐟 שלושה דגים, אפס תלונות. בניגוד לשחקנים בצוות.','🫧 בועות! אחת מהן עלתה לאורך כל התקרה ונעלמה.'][Math.floor(Math.random()*3)]);};
    FT('ground_aquarium','hall');}catch(e){ERR('g4-1',e);}
  /* 2. מבוא המגדל: קופת צדקה לחנוכה מפליז על מעמד, קול מטבעות בלחיצה */
  try{var kx=3.2,kz=-8.9,kg=grp(R,kx,0,kz,-PI/2);
    cy(kg,.2,.24,.9,WOOD(0x4a2a14,.5),0,.45,0,null,10);bx(kg,.5,.05,.4,BRASS,0,.92,0);
    bx(kg,.36,.3,.26,BRASS,0,1.1,0);bx(kg,.4,.04,.3,M(0x8a6a2a,.4,.8),0,1.27,0);bx(kg,.14,.015,.02,M(0x111,.9),0,1.28,.09);
    pln(kg,.3,.14,MB(label('צדקה תציל',160,70,'#2a1a08','#ffe9b0','#c9a24a',30)),0,1.1,.135);
    var cn=0;
    C.mkHit('fxCoinBox',kx-.2,1.1,kz,.6);
    C.items.fxCoinBox=function(){cn++;C.sfx('pick');tone(1760,0,.12,.1,'triangle');tone(2349,.07,.2,.08,'triangle');tone(1318,.2,.16,.06,'sine');C.toast(cn<4?'🪙 קליק! מטבע נפל לקופה. "צדקה תציל ממוות", וגם מנקה את הכיס.':'🪙 הקופה כבר כבדה. מישהו כאן תורם יותר מדי סופגניות.');};
    FT('ground_coinbox','tower');}catch(e){ERR('g4-2',e);}
  flush(R);
})();}catch(e){ERR('round-ground4',e);}

/* ===== משחק חדר חדש: ארכיון, מיון הספרים לפי סדר האלף-בית ===== */
try{(function(){
  function E(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  var cur=null;
  var f=function(box,done){
    var g={dead:false,won:false};if(cur)cur.dead=true;cur=g;
    g.win=function(w){if(g.won)return;g.won=true;g.dead=true;done(w);};
    box.textContent='';box.style.direction='rtl';
    E('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','📚 מיון הספרים',box);
    E('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4','הספרנית ביקשה להחזיר את הספרים למדף בסדר האלף-בית (מימין לשמאל: א, ב, ג...). לחצו על ספר ואז על ספר אחר כדי להחליף ביניהם.',box);
    var L=['א','ב','ג','ד','ה','ו','ז'],col=['#a33a3a','#3a6aa3','#4a8a4a','#b8862a','#7a4a9a','#2a8a8a','#8a5a3a'],v=L.map(function(_,i){return i;}),sel=-1,moves=0,bs=[];
    do{for(var i=v.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=v[i];v[i]=v[j];v[j]=t;}}while(v.some(function(x,i){return x===i;})&&0||v.every(function(x,i){return x===i;}));
    var shelf=E('div','display:flex;gap:6px;justify-content:center;direction:rtl;padding:12px 8px 6px;background:#3a2412;border-bottom:8px solid #6a4423;border-radius:8px',null,box);
    var msg=E('div','margin-top:8px;font-size:14px;text-align:center;min-height:20px','מהלכים: 0',box);
    function sorted(){return v.every(function(x,i){return x===i;});}
    function draw(){bs.forEach(function(b,i){b.textContent=L[v[i]];b.style.background=col[v[i]];b.style.outline=sel===i?'3px solid #ffe9b0':'none';b.style.transform=sel===i?'translateY(-8px)':'';});}
    function clk(i){if(g.won)return;if(sel<0){sel=i;}else if(sel===i){sel=-1;}else{var t=v[sel];v[sel]=v[i];v[i]=t;sel=-1;moves++;msg.textContent='מהלכים: '+moves;C.sfx('pick');if(sorted()){draw();msg.textContent='✔ הספרים מסודרים ב-'+moves+' מהלכים!';setTimeout(function(){g.win('מיינתם את הספרים לפי האלף-בית ב-'+moves+' מהלכים.');},250);return;}}draw();}
    for(var k=0;k<L.length;k++)(function(k){var b=E('button','width:36px;height:96px;border:2px solid rgba(255,255,255,.35);border-radius:4px 4px 2px 2px;color:#fff;font-size:22px;font-weight:bold;cursor:pointer;touch-action:manipulation;padding:0;transition:transform .12s',null,shelf);bs.push(b);b.addEventListener('click',function(){clk(k);});})(k);
    g.solve=function(){for(var i=0;i<L.length;i++){if(v[i]!==i){var j=v.indexOf(i);clk(i);clk(j);}}};
    draw();
  };
  f.roomId='archive';f.solveForTest=function(){if(cur&&cur.solve)cur.solve();};
  if(!C.roomGames.archive){C.roomGames.archive=f;FEAT('archive-booksort');}
})();}catch(e){ERR('archive-game',e);}

/* ===== משחק חדר חדש: מבוא המגדל, מגדלי האנוי עם נרות (3 טבעות) ===== */
try{(function(){
  function E(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  var cur=null;
  var f=function(box,done){
    var g={dead:false,won:false};if(cur)cur.dead=true;cur=g;
    g.win=function(w){if(g.won)return;g.won=true;g.dead=true;done(w);};
    box.textContent='';box.style.direction='rtl';
    E('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','🗼 מגדל הטבעות',box);
    E('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4','העבירו את שלוש הטבעות מהעמוד הימני לעמוד השמאלי. מזיזים טבעת אחת בכל פעם, ואסור לשים טבעת גדולה על קטנה. לחצו על עמוד כדי להרים טבעת, ושוב על עמוד היעד.',box);
    var pegs=[[3,2,1],[],[]],sel=-1,moves=0,cols=['#ffd23a','#e5484d','#3b82f6'],ps=[];
    var row=E('div','display:flex;gap:8px;justify-content:center;direction:ltr',null,box);
    var msg=E('div','margin-top:8px;font-size:14px;text-align:center;min-height:20px','מהלכים: 0',box);
    /* ltr: אינדקס 0 מימין? משתמשים ב-direction:rtl על השורה כדי שהעמוד 0 יהיה בצד ימין */
    row.style.direction='rtl';
    function draw(){ps.forEach(function(p,i){p.textContent='';p.style.outline=sel===i?'3px solid #ffe9b0':'none';
      var st=pegs[i];E('div','position:absolute;left:50%;bottom:0;width:6px;height:100%;margin-left:-3px;background:#8a6a3a;border-radius:3px',null,p);
      st.forEach(function(d,k){var e=E('div','position:absolute;left:50%;height:22px;border-radius:8px;box-shadow:inset 0 -3px rgba(0,0,0,.25)',null,p);e.style.width=(26+d*24)+'px';e.style.marginLeft=(-(26+d*24)/2)+'px';e.style.bottom=(k*24+2)+'px';e.style.background=cols[d-1];});});}
    function go(i){if(g.won)return;if(sel<0){if(!pegs[i].length)return;sel=i;}else if(sel===i){sel=-1;}else{
      var a=pegs[sel],b=pegs[i];if(b.length&&b[b.length-1]<a[a.length-1]){C.sfx('bad');msg.textContent='אי אפשר לשים גדולה על קטנה.';sel=-1;draw();return;}
      b.push(a.pop());sel=-1;moves++;msg.textContent='מהלכים: '+moves;C.sfx('pick');
      if(pegs[1].length===3||pegs[2].length===3){/* גם עמוד האמצע לא נחשב: חייבים עמוד יעד */}
      if(pegs[2].length===3){draw();msg.textContent='✔ המגדל הועבר ב-'+moves+' מהלכים!';setTimeout(function(){g.win('העברתם את המגדל לעמוד היעד ב-'+moves+' מהלכים.');},250);return;}}draw();}
    for(var i=0;i<3;i++)(function(i){var p=E('button','position:relative;width:100px;height:100px;background:rgba(255,255,255,.07);border:2px solid rgba(255,255,255,.25);border-radius:10px;cursor:pointer;touch-action:manipulation;padding:0',null,row);ps.push(p);p.addEventListener('click',function(){go(i);});})(i);
    g.solve=function(){[[0,2],[0,1],[2,1],[0,2],[1,0],[1,2],[0,2]].forEach(function(m){go(m[0]);go(m[1]);});};
    draw();
  };
  f.roomId='tower';f.solveForTest=function(){if(cur&&cur.solve)cur.solve();};
  if(!C.roomGames.tower){C.roomGames.tower=f;FEAT('tower-hanoi');}
})();}catch(e){ERR('tower-game',e);}
});

/* ================= סבב 4 קרקע (ריצה 2026-12-08): 3 משחקי חדר + 4 פריטים ================= */
addWing('furnish_r4',function(C){
try{(function(){
var T=C.THREE,scene=C.scene,PI=Math.PI,MC={};
function F(id){(C.feats=C.feats||[]).push('r4:ground:'+id);}
function M(h,r,m){var k=h+'_'+r+'_'+m;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0}));}
var UB=new T.BoxGeometry(1,1,1);
function bx(g,w,h,d,m,x,y,z){var o=new T.Mesh(UB,m);o.scale.set(w,h,d);o.position.set(x,y,z);g.add(o);return o;}
function grp(x,y,z,ry){var o=new T.Group();o.position.set(x,y,z);o.rotation.y=ry||0;scene.add(o);return o;}
function once(k,pts,msg){var m=C.me;if(!m)return;m.inv=m.inv||{};if(m.inv[k])return;m.inv[k]=1;m.pts=(m.pts||0)+pts;try{C.saveMe();C.refreshAll();}catch(e){}C.toast(msg);C.sfx('ok');}
function lbl(txt,w,h,bg,fg){return C.canvasTex(w,h,function(g,W,H){g.fillStyle=bg;g.fillRect(0,0,W,H);g.strokeStyle=fg;g.lineWidth=4;g.strokeRect(5,5,W-10,H-10);g.fillStyle=fg;var fs=H*.45|0;g.font='bold '+fs+'px Arial';g.textAlign='center';g.textBaseline='middle';while(g.measureText(txt).width>W-24&&fs>10){fs-=2;g.font='bold '+fs+'px Arial';}g.fillText(txt,W/2,H/2+2);});}
function sign(g,txt,w,h,x,y,z,ry,bg,fg){var o=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:lbl(txt,256,Math.round(256*h/w),bg,fg)}));o.position.set(x,y,z);o.rotation.y=ry||0;g.add(o);return o;}

/* ---- משחקי חדר ---- */
var last={};
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
var BTN='min-height:52px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;padding:4px 8px;';
function head(box,t,s){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',t,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',s,box);}
function def(id,fn){var f=function(box,done){var g={dead:false,won:false};if(last[id])last[id].dead=true;last[id]=g;
  g.win=function(w){if(g.won)return;g.won=true;g.dead=true;done(w);};fn(box,g);};
  f.roomId=id;f.solveForTest=function(box){var g=last[id];if(g&&g.solve)g.solve(box);};C.roomGames[id]=f;F('mg_'+id);}

/* 1. חדר ההפקה: סדרו את הסצנות לפי סיפור היום */
def('studio',function(box,g){
  head(box,'🎬 לוח סצנות','הסרט על החג מבולגן. לחצו על הסצנות לפי סדר היום, מהבוקר ועד הלילה.');
  var sc=[['🌅 בוקר: לשים בצק ושמן'],['🍩 צהריים: מטגנים סופגניות'],['🕯️ ערב: מדליקים נרות'],['🎉 לילה: שרים ורוקדים']],n=0,bs=[];
  var st=el('div','text-align:center;margin:6px;font-size:15px;color:#ffe9b0','סצנה 1 מתוך 4',box);
  var gr=el('div','display:grid;gap:8px;max-width:320px;margin:0 auto',null,box);
  shuf([0,1,2,3]).forEach(function(i){var b=el('button',BTN,sc[i][0],gr);bs[i]=b;b.onclick=function(){if(g.won||b.disabled)return;
    if(i===n){b.disabled=true;b.style.background='#2e7d4f';n++;C.sfx('pick');st.textContent=n<4?'סצנה '+(n+1)+' מתוך 4':'הסרט מוכן!';if(n===4)setTimeout(function(){g.win('סדר נכון: בוקר, צהריים, ערב ולילה.');},250);}
    else{C.sfx('bad');n=0;st.textContent='לא בסדר. מתחילים מחדש.';bs.forEach(function(x){x.disabled=false;x.style.background='rgba(255,255,255,.1)';});}};});
  g.solve=function(){for(var k=0;k<4;k++)bs[k].click();};
});
/* 2. מבוא המגדל: ספרו את המדרגות בסדר עולה */
def('tower',function(box,g){
  head(box,'🏰 מדרגות המגדל','המדרגות מסומנות במספרים מבולבלים. לחצו עליהן מ-1 עד 9 בסדר עולה.');
  var n=1,bs=[];var gr=el('div','display:grid;grid-template-columns:repeat(3,1fr);gap:8px;max-width:260px;margin:0 auto',null,box);
  shuf([1,2,3,4,5,6,7,8,9]).forEach(function(v){var b=el('button',BTN+'height:64px;font-size:26px',String(v),gr);bs[v]=b;b.onclick=function(){if(g.won||b.disabled)return;
    if(v===n){b.disabled=true;b.style.background='#2e7d4f';n++;C.sfx('pick');if(n>9)setTimeout(function(){g.win('כל תשע המדרגות נספרו בסדר.');},250);}
    else{C.sfx('bad');b.style.background='#a33';setTimeout(function(){if(!b.disabled)b.style.background='rgba(255,255,255,.1)';},350);}};});
  g.solve=function(){for(var k=1;k<=9;k++)bs[k].click();};
});
/* 3. ארכיון: סדרו אותיות מבולבלות למילה */
def('archive',function(box,g){
  var W=['חנוכה','סביבון','מנורה','סופגניה','נרות'],w=W[Math.floor(Math.random()*W.length)],L=w.split(''),k=0,bs=[];
  head(box,'📜 הקלסר המבולבל','האותיות על התווית התערבבו. לחצו עליהן לפי הסדר ושחזרו מילה מהחג.');
  var out=el('div','font-size:30px;text-align:center;letter-spacing:6px;min-height:44px;margin:6px;color:#ffe9b0;direction:rtl',null,box);
  var gr=el('div','display:flex;flex-wrap:wrap;gap:8px;justify-content:center;max-width:320px;margin:0 auto',null,box);
  var order=shuf(L.map(function(c,i){return i;}));if(order.join()===L.map(function(c,i){return i;}).join())order.reverse();
  function reset(){k=0;out.textContent='';bs.forEach(function(b){b.disabled=false;b.style.opacity=1;});}
  order.forEach(function(i){var b=el('button',BTN+'width:54px;font-size:24px',L[i],gr);bs[i]=b;b.onclick=function(){if(g.won||b.disabled)return;
    if(L[i]===L[k]){b.disabled=true;b.style.opacity=.4;out.textContent+=L[i];k++;C.sfx('pick');if(k===L.length)setTimeout(function(){g.win('המילה שוחזרה: '+w+'.');},250);}
    else{C.sfx('bad');out.textContent='✖';setTimeout(reset,400);}};});
  g.solve=function(){for(var j=0;j<L.length;j++){var t=-1;for(var q=0;q<L.length;q++)if(L[q]===L[j]&&!bs[q].disabled){t=q;break;}if(t>=0)bs[t].click();}};
});

/* ---- פריטים ---- */
var A=[];
/* 4. סלון: אקווריום עם דגים */
try{var ax=-2.7,az=-1.9,ag=grp(ax,0,az,PI/2),wd=M(0x4a2a14,.6),gl=new T.MeshStandardMaterial({color:0x6fc8ff,transparent:true,opacity:.28,roughness:.1,depthWrite:false});
  bx(ag,.9,.7,.5,wd,0,.35,0);bx(ag,.78,.5,.38,gl,0,.98,0);bx(ag,.82,.04,.42,wd,0,1.25,0);bx(ag,.76,.05,.36,M(0xe8d8a0,1),0,.76,0);
  var fm=M(0xff8a1f,.5),fs=new T.SphereGeometry(1,8,6),fcn=new T.ConeGeometry(1,1,6),fish=[];
  for(var i=0;i<3;i++){var f=new T.Group();var b=new T.Mesh(fs,fm);b.scale.set(.07,.04,.03);f.add(b);var tl=new T.Mesh(fcn,fm);tl.scale.set(.04,.06,.03);tl.rotation.z=PI/2;tl.position.x=-.08;f.add(tl);ag.add(f);fish.push(f);}
  A.push(function(t){fish.forEach(function(f,i){var u=t*(.5+i*.15)+i*2;f.position.set(Math.sin(u)*.3,.95+i*.08+Math.sin(u*2)*.02,Math.sin(u*.5+i)*.1);f.rotation.y=Math.cos(u)>0?PI:0;});});
  sign(ag,'אל תדפקו על הזכוכית',.5,.14,0,.55,.255,0,'#0d4a7a','#fff6d8');
  C.items.r4Aqua=function(){C.sfx('pick');C.toast('🐠 הדגים מתעלמים ממכם בהצלחה. אחד מהם נראה כמו הדוד.');};
  C.mkHit('r4Aqua',ax,1,az,.6);F('hall_aquarium');}catch(e){console.error('r4 aqua',e);}
/* 5. מוסך: ערימת צמיגים עם שלט */
try{var tg=grp(12.15,0,5.3,0),tm=M(0x1a1a1a,.9),rim=M(0xb8b8c0,.4,.7);
  for(var j=0;j<4;j++){var tr=new T.Mesh(new T.TorusGeometry(.3,.1,8,16),tm);tr.rotation.x=PI/2;tr.position.y=.1+j*.2;tg.add(tr);}
  var hb=new T.Mesh(new T.CylinderGeometry(.14,.14,.8,10),rim);hb.position.y=.4;tg.add(hb);
  sign(tg,'צמיגים: כבדים!',.7,.2,0,1.15,0,-PI/2,'#222226','#ffd23a');
  C.items.r4Tires=function(){C.sfx('pick');C.toast('🛞 ארבעה צמיגים. מישהו ניסה לגלגל אחד לסלון והמכונאי עדיין מדבר על זה.');};
  C.mkHit('r4Tires',12.15,.5,5.3,.6);F('garage_tires');}catch(e){console.error('r4 tires',e);}
/* 6. בריכות: כדור חוף צף שקופץ בלחיצה */
try{var bt=C.canvasTex(128,64,function(g,w,h){var cs=['#e5484d','#fff','#1d9ad6','#ffd23a'];for(var i=0;i<8;i++){g.fillStyle=cs[i%4];g.fillRect(i*16,0,16,h);}});
  var bm=new T.MeshStandardMaterial({map:bt,roughness:.4});
  [['pool_r',-1],['pool_b',1]].forEach(function(q,k){var r=C.ridx(q[0]),bx0=r.cx+q[1]*1.5,bz=r.cz-.6,ball=new T.Mesh(new T.SphereGeometry(.22,12,10),bm),jump=-9,now=0;
    ball.position.set(bx0,.28,bz);scene.add(ball);
    A.push(function(t){now=t;var j=t-jump,y=.28+Math.sin(t*1.6+k)*.03;if(j>=0&&j<.8)y+=Math.sin(j/.8*PI)*1.0;ball.position.y=y;ball.rotation.y=t*.4;});
    C.items['r4Ball'+k]=function(){jump=now;C.sfx('pick');once('r4_ball',5,'🏐 הכדור קפץ גבוה! +5 נקודות על רפלקסים של מציל.');};
    C.mkHit('r4Ball'+k,bx0,.4,bz,.5);});
  F('pool_ball');}catch(e){console.error('r4 ball',e);}
/* 7. יציאות: ספר אורחים עם עט */
try{[['exit_r',-10.2,PI/2,0xa8262c],['exit_b',10.2,-PI/2,0x1f4fa8]].forEach(function(q){var g=grp(q[1],0,-1.5,q[2]);
  bx(g,.5,.9,.4,M(0x4a2a14,.6),0,.45,0);var bk=bx(g,.42,.04,.3,M(q[3],.6),0,.94,0);bk.rotation.x=-.25;
  bx(g,.34,.02,.24,M(0xf4ecd4,1),0,.97,.01).rotation.x=-.25;
  bx(g,.02,.02,.16,M(0xffd23a,.3,.8),.18,1.0,.05);
  sign(g,'ספר אורחים',.5,.14,0,1.2,0,0,'#2a1a10','#ffd23a');
  C.items.r4Guest=function(){C.sfx('pick');once('r4_guest',5,'📖 חתמתם בספר האורחים: "היה חם ומטוגן. חמש כוכבות." +5 נקודות');};
  C.mkHit('r4Guest',q[1],1,-1.5,.55);});F('exit_guestbook');}catch(e){console.error('r4 guest',e);}
if(A.length)C.winAnim.push(function(t){for(var i=0;i<A.length;i++)A[i](t);});
})();}catch(e){console.error('furnish_r4',e);}
});

/* ================= סבב 5 קרקע (ריצה 2026-12-09): פריטים חדשים ================= */
addWing('furnish_r5',function(C){
try{(function(){
var T=C.THREE,scene=C.scene,PI=Math.PI,MC={};
function F(id){(C.feats=C.feats||[]).push('r5:ground:'+id);}
function M(h,r,m){var k=h+'_'+r+'_'+m;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0}));}
var UB=new T.BoxGeometry(1,1,1),UC=new T.CylinderGeometry(1,1,1,10);
function bx(g,w,h,d,m,x,y,z){var o=new T.Mesh(UB,m);o.scale.set(w,h,d);o.position.set(x,y,z);g.add(o);return o;}
function cyl(g,r,h,m,x,y,z){var o=new T.Mesh(UC,m);o.scale.set(r,h,r);o.position.set(x,y,z);g.add(o);return o;}
function grp(x,y,z,ry){var o=new T.Group();o.position.set(x,y,z);o.rotation.y=ry||0;scene.add(o);return o;}
function lbl(txt,w,h,bg,fg){return C.canvasTex(w,h,function(g,W,H){g.fillStyle=bg;g.fillRect(0,0,W,H);g.strokeStyle=fg;g.lineWidth=4;g.strokeRect(5,5,W-10,H-10);g.fillStyle=fg;var fs=H*.45|0;g.font='bold '+fs+'px Arial';g.textAlign='center';g.textBaseline='middle';while(g.measureText(txt).width>W-24&&fs>10){fs-=2;g.font='bold '+fs+'px Arial';}g.fillText(txt,W/2,H/2);});}
function sign(g,txt,w,h,x,y,z,ry,bg,fg){var o=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:lbl(txt,256,Math.round(256*h/w),bg,fg)}));o.position.set(x,y,z);o.rotation.y=ry||0;g.add(o);return o;}
var A=[];
/* 1. סלון: שולחן קטן עם לוח שחמט */
try{var hx=2.15,hz=-1.1,hg=grp(hx,0,hz,PI/4),wd=M(0x4a2a14,.6);
  cyl(hg,.04,.62,wd,0,.31,0);cyl(hg,.22,.04,wd,0,.04,0).scale.set(.22,.04,.22);
  bx(hg,.5,.04,.5,wd,0,.64,0);
  var bt=C.canvasTex(128,128,function(g){for(var i=0;i<8;i++)for(var j=0;j<8;j++){g.fillStyle=(i+j)%2?'#3a2412':'#e8d8b0';g.fillRect(i*16,j*16,16,16);}});
  var bd=new T.Mesh(new T.PlaneGeometry(.42,.42),new T.MeshStandardMaterial({map:bt,roughness:.7}));bd.rotation.x=-PI/2;bd.position.y=.662;hg.add(bd);
  var pw=M(0xf2ead0,.5),pb=M(0x1c1410,.5);
  [[-.1,-.1,pw],[.06,-.06,pb],[-.02,.1,pw],[.12,.12,pb],[-.15,.04,pb]].forEach(function(q){cyl(hg,.022,.07,q[2],q[0],.7,q[1]);cyl(hg,.014,.03,q[2],q[0],.755,q[1]);});
  C.items.r5Chess=function(){C.sfx('pick');C.toast(['♟️ מישהו הזיז את המלך באמצע המשחק. השחור טוען שזה לא הוא.','♟️ עשרים מהלכים לשח-מט, ואף אחד לא זוכר מי מנצח.'][Math.floor(Math.random()*2)]);};
  C.mkHit('r5Chess',hx,.7,hz,.5);F('hall_chess');}catch(e){console.error('r5 chess',e);}
/* 2. הפקה: מתלה תלבושות */
try{var sx=3.1,sz=9.6,sg=grp(sx,0,sz,-PI/2);
  var mt=M(0x9a9aa4,.35,.8);bx(sg,1.0,.03,.03,mt,0,1.55,0);bx(sg,.03,1.55,.03,mt,-.5,.78,0);bx(sg,.03,1.55,.03,mt,.5,.78,0);bx(sg,.06,.03,.5,mt,-.5,.02,0);bx(sg,.06,.03,.5,mt,.5,.02,0);
  [0xa8262c,0x1f4fa8,0xd8a64a,0x2a7a4a,0x6a2a7a].forEach(function(c,i){var cl=bx(sg,.12,.9,.3,M(c,.9),-.38+i*.19,1.0,0);cl.rotation.y=.25*(i%2?1:-1);bx(sg,.02,.12,.02,mt,-.38+i*.19,1.5,0);});
  sign(sg,'תלבושות',.5,.14,0,1.75,0,0,'#1a1a22','#ffd23a');
  C.items.r5Rack=function(){C.sfx('pick');C.toast('👗 תלבושת שחקן סביבון, כתר של מכבי וגלימת אסתר. אף אחת לא נראית כמו כביסה נקייה.');};
  C.mkHit('r5Rack',sx,1,sz,.6);F('studio_rack');}catch(e){console.error('r5 rack',e);}
/* 3. מוסך: מגבה הידראולי על גלגלים */
try{var jx=8.2,jz=9.3,jg=grp(jx,0,jz,.12),red=M(0xb0262c,.5,.2),stl=M(0x5a5a62,.4,.8);
  bx(jg,.9,.1,.28,red,0,.12,0);bx(jg,.5,.12,.2,red,-.1,.22,0);cyl(jg,.05,.2,stl,.28,.26,0);
  var ar=bx(jg,.05,.05,.6,stl,.28,.4,.22);ar.rotation.x=.9;bx(jg,.12,.03,.12,stl,.28,.5,.38);
  var hd=bx(jg,.6,.03,.03,stl,-.5,.2,.08);hd.rotation.z=.4;bx(jg,.04,.05,.18,M(0x111111,.9),-.78,.31,.08);
  [[-.35,.12],[.35,.12],[-.35,-.12],[.35,-.12]].forEach(function(w){var c=cyl(jg,.05,.04,M(0x111111,.9),w[0],.05,w[1]);c.rotation.x=PI/2;});
  C.items.r5Jack=function(){C.sfx('pick');C.toast('🔧 מגבה הידראולי. עם שתי משיכות הוא מרים רכב, ועם שלוש מרים גבה של המכונאי.');};
  C.mkHit('r5Jack',jx,.3,jz,.55);F('garage_jack');}catch(e){console.error('r5 jack',e);}
/* 4. ארכיון: ארון קטלוג עם מגירות */
try{var kx=-12.15,kz=5.3,kg=grp(kx,0,kz,PI/2),kw=M(0x6a3e1c,.6),brs=M(0xd8b04a,.3,.8),dr=[];
  bx(kg,.9,1.1,.45,kw,0,.55,0);
  for(var r=0;r<3;r++)for(var c=0;c<3;c++){var dw=bx(kg,.26,.3,.02,M(0x7a4a24,.6),-.3+c*.3,.2+r*.34,.23);bx(kg,.1,.02,.02,brs,-.3+c*.3,.23+r*.34,.245);dr.push(dw);}
  sign(kg,'קטלוג תיקים',.6,.14,0,1.25,.23,0,'#2a1a10','#ffd23a');
  var kopen=-9;
  A.push(function(t){var j=t-kopen,o=j>=0&&j<1.2?Math.sin(j/1.2*PI)*.12:0;dr[4].position.z=.23+o;});
  var now5=0;A.push(function(t){now5=t;});
  C.items.r5Cat=function(){kopen=now5;C.sfx('pick');C.toast('🗄️ המגירה נפתחה: כרטיסיות מצהיבות, כולן באותיות קטנות ומילה אחת על כל כרטיס. אין כאן רמזים.');};
  C.mkHit('r5Cat',kx,.7,kz,.6);F('archive_catalog');}catch(e){console.error('r5 cat',e);}
/* 5. בריכות: כיסא מציל גבוה */
try{[['pool_r',-8.4],['pool_b',7.0]].forEach(function(q){var lx=q[1],lz=-13.7,lg=grp(lx,0,lz,0),wh=M(0xf4f0e6,.6),rd=M(0xd03a3a,.6);
  [[-.28,-.25],[.28,-.25],[-.28,.25],[.28,.25]].forEach(function(p){bx(lg,.06,1.5,.06,wh,p[0],.75,p[1]);});
  bx(lg,.7,.06,.6,wh,0,1.12,0);bx(lg,.7,.4,.05,wh,0,1.4,-.28);bx(lg,.05,.5,.5,wh,-.3,1.4,0);bx(lg,.05,.5,.5,wh,.3,1.4,0);
  for(var s=0;s<4;s++)bx(lg,.5,.04,.12,wh,0,.25+s*.28,.4-s*.06);
  bx(lg,.05,.9,.05,wh,-.4,1.55,-.35);bx(lg,.05,.9,.05,wh,.4,1.55,-.35);var cn=bx(lg,1.0,.04,.9,rd,0,2.02,-.1);bx(lg,.6,.02,.6,rd,0,2.07,-.1);
  C.items['r5Guard'+(q[1]<0?0:1)]=function(){C.sfx('pick');C.toast('🛟 כיסא המציל. המציל מבקש לציין שהוא רואה הכול, גם מי שמטביל סופגניה במים.');};
  C.mkHit('r5Guard'+(q[1]<0?0:1),lx,1.1,lz,.65);});F('pool_lifeguard');}catch(e){console.error('r5 guard',e);}
/* 6. יציאות: שעון קיר עם מחוג שניות */
try{[['exit_r',-10.62,PI/2,0xa8262c],['exit_b',10.62,-PI/2,0x1f4fa8]].forEach(function(q,k){var cg=grp(q[1],2.5,.5,q[2]);
  var cl=C.canvasTex(128,128,function(g){g.fillStyle='#f6f0e0';g.beginPath();g.arc(64,64,60,0,7);g.fill();g.strokeStyle='#2a1a10';g.lineWidth=5;g.stroke();g.fillStyle='#2a1a10';for(var i=0;i<12;i++){var a=i*PI/6;g.fillRect(64+Math.sin(a)*50-2,64-Math.cos(a)*50-2,4,4);}});
  var fc=new T.Mesh(new T.PlaneGeometry(.5,.5),new T.MeshBasicMaterial({map:cl,transparent:true}));fc.position.z=.03;cg.add(fc);cyl(cg,.27,.04,M(q[3],.5),0,0,0).rotation.x=PI/2;
  var hand=bx(cg,.01,.2,.005,M(0xb0262c,.4),0,.1,.04);var hh=new T.Group();hh.position.z=.04;cg.add(hh);hh.add(hand);hand.position.set(0,.1,0);
  bx(hh,.02,.14,.005,M(0x2a1a10,.4),0,.07,-.005);
  A.push(function(t){hh.rotation.z=-(t%60)*PI/30;});
  C.items['r5Clock'+k]=function(){C.sfx('pick');C.toast('🕰️ השעון מראה שעה אחת: "מאוחר מדי כדי להתחיל, מוקדם מדי כדי לוותר".');};
  C.mkHit('r5Clock'+k,q[1]+(k?-.3:.3),2.5,.5,.5);});F('exit_wallclock');}catch(e){console.error('r5 clock',e);}
if(A.length)C.winAnim.push(function(t){for(var i=0;i<A.length;i++)A[i](t);});
})();}catch(e){console.error('furnish_r5',e);}
});
