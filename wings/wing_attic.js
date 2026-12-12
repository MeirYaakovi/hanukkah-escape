/* wing_attic: עליית הגג. קומה 3 (y=7.2), x[-12,12] z[-52,-36].
   כל הגיאומטריה הסטטית ממוזגת ל-Batch לפי חומר (מעט draw calls), קבוצת AT מוסתרת כשהשחקן למטה. */
addWing('wing_attic',function(C){
var T=C.THREE,scene=C.scene,FY=7.2;
function rnd(a,b){return a+Math.random()*(b-a);}
var SEED=7;function sr(){SEED=(SEED*9301+49297)%233280;return SEED/233280;}

/* ---------- Batcher: ממזג גיאומטריה לפי מפתח-חומר (צבע בקודקודים) ---------- */
var BT={},E=new T.Euler(),Q=new T.Quaternion(),V=new T.Vector3(),SC=new T.Vector3(),M4=new T.Matrix4(),NM=new T.Matrix3(),V3=new T.Vector3(),CMs=[];
function geoAdd(key,g,x,y,z,col,rx,ry,rz,sx,sy,sz){
  var b=BT[key]||(BT[key]={p:[],n:[],c:[],u:[],i:[],o:0});
  E.set(rx||0,ry||0,rz||0,'YXZ');Q.setFromEuler(E);V.set(x,y,z);SC.set(sx==null?1:sx,sy==null?1:sy,sz==null?1:sz);M4.compose(V,Q,SC);
  if(CMs.length)M4.premultiply(CMs[CMs.length-1]);
  NM.getNormalMatrix(M4);
  var P=g.attributes.position,N=g.attributes.normal,U=g.attributes.uv,I=g.index,cc=new T.Color(col==null?0x888888:col),j=1+(sr()-.5)*.16,k;
  for(k=0;k<P.count;k++){
    V3.set(P.getX(k),P.getY(k),P.getZ(k)).applyMatrix4(M4);b.p.push(V3.x,V3.y,V3.z);
    V3.set(N.getX(k),N.getY(k),N.getZ(k)).applyMatrix3(NM).normalize();b.n.push(V3.x,V3.y,V3.z);
    b.c.push(cc.r*j,cc.g*j,cc.b*j);b.u.push(U.getX(k),U.getY(k));
  }
  if(I){for(k=0;k<I.count;k++)b.i.push(I.getX(k)+b.o);}else{for(k=0;k<P.count;k++)b.i.push(b.o+k);}
  b.o+=P.count;g.dispose();
}
function push(x,y,z,ry,rx,rz){E.set(rx||0,ry||0,rz||0,'YXZ');Q.setFromEuler(E);V.set(x,y,z);SC.set(1,1,1);var m=new T.Matrix4().compose(V,Q,SC);if(CMs.length)m.premultiply(CMs[CMs.length-1]);CMs.push(m);}
function pop(){CMs.pop();}
function bx(k,w,h,d,x,y,z,c,ry,rx,rz){geoAdd(k,new T.BoxGeometry(w,h,d),x,y,z,c,rx,ry,rz);}
function cy(k,rt,rb,h,x,y,z,c,rx,rz,seg,ry){geoAdd(k,new T.CylinderGeometry(rt,rb,h,seg||10),x,y,z,c,rx,ry,rz);}
function hcy(k,r,len,x,y,z,c,ry){geoAdd(k,new T.CylinderGeometry(r,r,len,12,1,false,0,Math.PI),x,y,z,c,0,ry,Math.PI/2);}
function sp(k,rx,ry,rz,x,y,z,c,wl,rot){geoAdd(k,new T.SphereGeometry(1,wl||12,Math.max(6,((wl||12)*2/3)|0)),x,y,z,c,rot&&rot[0],rot&&rot[1],rot&&rot[2],rx,ry,rz);}
function co(k,r,h,x,y,z,c,seg,rx,rz){geoAdd(k,new T.ConeGeometry(r,h,seg||10),x,y,z,c,rx,0,rz);}
function tor(k,R,r,x,y,z,c,rx,ry,rz,arc){geoAdd(k,new T.TorusGeometry(R,r,6,16,arc||Math.PI*2),x,y,z,c,rx,ry,rz);}
function pl(k,w,h,x,y,z,c,ry,rx,rz){geoAdd(k,new T.PlaneGeometry(w,h),x,y,z,c,rx,ry,rz);}
var KEYS={wood:{r:.78},dwood:{r:.9},cloth:{r:1},sheet:{r:1},metal:{r:.4,m:.8},brass:{r:.3,m:.9},stone:{r:.95},brick:{r:.95},paper:{r:.95},fur:{r:1},glass:{r:.1,tr:.35},skin:{r:.6}};
var webTex=null,BATCHMESH=[];
var AT=new T.Group();
function flush(){
  Object.keys(BT).forEach(function(key){
    var b=BT[key];if(!b.p.length)return;
    var g=new T.BufferGeometry();
    g.setAttribute('position',new T.BufferAttribute(new Float32Array(b.p),3));g.setAttribute('normal',new T.BufferAttribute(new Float32Array(b.n),3));
    g.setAttribute('color',new T.BufferAttribute(new Float32Array(b.c),3));g.setAttribute('uv',new T.BufferAttribute(new Float32Array(b.u),2));
    g.setIndex(new T.BufferAttribute(new Uint32Array(b.i),1));
    var m,s=KEYS[key]||{};
    if(key==='glow')m=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide});
    else if(key==='web')m=new T.MeshBasicMaterial({vertexColors:true,map:webTex,transparent:true,depthWrite:false,side:T.DoubleSide,opacity:.9});
    else m=new T.MeshStandardMaterial({vertexColors:true,roughness:s.r==null?.85:s.r,metalness:s.m||0,side:T.DoubleSide,transparent:!!s.tr,opacity:s.tr||1,depthWrite:!s.tr});
    var me=new T.Mesh(g,m);me.receiveShadow=false;me.castShadow=false;AT.add(me);BATCHMESH.push(me);
  });
}

/* ---------- טקסטורות ---------- */
function tex(w,h,fn,rx,ry){var t=C.canvasTex(w,h,fn);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx||1,ry||1);return t;}
function noiseDots(c,w,h,n,a,col){for(var i=0;i<n;i++){c.fillStyle=col||('rgba(0,0,0,'+(a*Math.random())+')');c.fillRect(Math.random()*w,Math.random()*h,1+Math.random()*2.5,1+Math.random()*2.5);}}
var tPlank=tex(512,512,function(c,w,h){
  c.fillStyle='#5a3d22';c.fillRect(0,0,w,h);
  for(var p=0;p<8;p++){var x0=p*64,sh=40+Math.floor(Math.random()*30);c.fillStyle='rgb('+(sh+60)+','+(sh+34)+','+(sh+8)+')';c.fillRect(x0+1,0,62,h);
    for(var g=0;g<26;g++){c.strokeStyle='rgba(30,16,6,'+(0.08+Math.random()*.12)+')';c.lineWidth=1;c.beginPath();var gx=x0+4+Math.random()*56;c.moveTo(gx,0);c.bezierCurveTo(gx+rnd(-6,6),h*.3,gx+rnd(-6,6),h*.6,gx+rnd(-3,3),h);c.stroke();}
    if(Math.random()<.6){var ky=Math.random()*h,kx=x0+16+Math.random()*30;c.fillStyle='rgba(25,12,4,.55)';c.beginPath();c.ellipse(kx,ky,5,8,0,0,6.3);c.fill();c.strokeStyle='rgba(25,12,4,.3)';c.beginPath();c.ellipse(kx,ky,9,14,0,0,6.3);c.stroke();}
    c.fillStyle='rgba(20,10,4,.9)';c.fillRect(x0,0,2,h);var ey=Math.random()*h;c.fillStyle='rgba(10,5,2,.6)';c.fillRect(x0,ey,64,2);
    c.fillStyle='#2a1a0a';c.fillRect(x0+6,12,3,3);c.fillRect(x0+54,12,3,3);c.fillRect(x0+6,h-14,3,3);c.fillRect(x0+54,h-14,3,3);}
  for(var i=0;i<90;i++){c.fillStyle='rgba(190,175,150,'+(Math.random()*.1)+')';c.beginPath();c.ellipse(Math.random()*w,Math.random()*h,10+Math.random()*30,5+Math.random()*12,Math.random()*3,0,6.3);c.fill();}
  noiseDots(c,w,h,500,.25);},.5,.5);
var tPlaster=tex(512,512,function(c,w,h){
  c.fillStyle='#a9987a';c.fillRect(0,0,w,h);
  for(var i=0;i<220;i++){c.fillStyle='rgba('+(70+Math.random()*60|0)+','+(55+Math.random()*40|0)+','+(35+Math.random()*30|0)+','+(Math.random()*.04)+')';c.beginPath();c.ellipse(Math.random()*w,Math.random()*h,8+Math.random()*34,6+Math.random()*28,Math.random()*3,0,6.3);c.fill();}
  for(var s=0;s<7;s++){var sx=Math.random()*w;var gr=c.createLinearGradient(0,0,0,h);gr.addColorStop(0,'rgba(60,42,24,.0)');gr.addColorStop(.3,'rgba(60,42,24,.18)');gr.addColorStop(1,'rgba(60,42,24,0)');c.fillStyle=gr;c.fillRect(sx,0,10+Math.random()*26,h);}
  c.strokeStyle='rgba(40,28,16,.35)';c.lineWidth=1.2;for(var k=0;k<4;k++){c.beginPath();var cx=Math.random()*w,cyy=Math.random()*h;c.moveTo(cx,cyy);for(var q=0;q<6;q++){cx+=rnd(-14,14);cyy+=rnd(6,22);c.lineTo(cx,cyy);}c.stroke();}
  noiseDots(c,w,h,2600,.16);},.5,.5);
var tRoof=tex(512,512,function(c,w,h){
  c.fillStyle='#3a2a1c';c.fillRect(0,0,w,h);
  for(var r=0;r<8;r++){var sh=26+Math.random()*26|0;c.fillStyle='rgb('+(sh+22)+','+(sh+14)+','+(sh+4)+')';c.fillRect(0,r*64+2,w,60);
    for(var g=0;g<20;g++){c.strokeStyle='rgba(10,6,2,'+(0.1+Math.random()*.15)+')';c.beginPath();var gy=r*64+4+Math.random()*56;c.moveTo(0,gy);c.bezierCurveTo(w*.3,gy+rnd(-4,4),w*.7,gy+rnd(-4,4),w,gy+rnd(-2,2));c.stroke();}
    c.fillStyle='rgba(0,0,0,.7)';c.fillRect(0,r*64,w,3);var jx=Math.random()*w;c.fillStyle='rgba(0,0,0,.5)';c.fillRect(jx,r*64,2,64);}
  for(var i=0;i<30;i++){c.fillStyle='rgba(180,170,140,.05)';c.beginPath();c.ellipse(Math.random()*w,Math.random()*h,30,14,0,0,6.3);c.fill();}
  noiseDots(c,w,h,500,.3);},.5,.5);
var tSlate=tex(512,512,function(c,w,h){
  c.fillStyle='#252a33';c.fillRect(0,0,w,h);
  for(var r=0;r<16;r++){for(var q=0;q<10;q++){var ox=(r%2)*25.6,sh=34+Math.random()*22|0;c.fillStyle='rgb('+(sh)+','+(sh+4)+','+(sh+12)+')';c.fillRect(q*51.2+ox+1,r*32+1,49,30);c.fillStyle='rgba(0,0,0,.5)';c.fillRect(q*51.2+ox,r*32+28,51,4);}}
  noiseDots(c,w,h,400,.25);},.5,.5);
var tBrick=tex(256,256,function(c,w,h){
  c.fillStyle='#4a3a30';c.fillRect(0,0,w,h);
  for(var r=0;r<16;r++)for(var q=0;q<8;q++){var ox=(r%2)*16,sh=Math.random()*40|0;c.fillStyle='rgb('+(120+sh)+','+(58+sh*.5)+','+(40+sh*.3)+')';c.fillRect(q*32+ox+1,r*16+1,30,14);}
  for(var i=0;i<30;i++){c.fillStyle='rgba(0,0,0,'+(Math.random()*.2)+')';c.fillRect(Math.random()*w,Math.random()*h,18,10);}
  noiseDots(c,w,h,300,.3);},1,1);
var tFlag=tex(512,512,function(c,w,h){
  c.fillStyle='#58585c';c.fillRect(0,0,w,h);
  for(var r=0;r<4;r++)for(var q=0;q<4;q++){var sh=Math.random()*26|0;c.fillStyle='rgb('+(92+sh)+','+(92+sh)+','+(94+sh)+')';c.fillRect(q*128+3,r*128+3,122,122);
    for(var m=0;m<14;m++){c.fillStyle='rgba(70,110,60,'+(Math.random()*.25)+')';c.beginPath();c.ellipse(q*128+Math.random()*128,r*128+Math.random()*128,12,8,0,0,6.3);c.fill();}}
  noiseDots(c,w,h,700,.3);},.25,.25);
tPlaster.anisotropy=tPlank.anisotropy=4;
webTex=C.canvasTex(128,128,function(c,w,h){
  c.clearRect(0,0,w,h);c.strokeStyle='rgba(235,235,235,.85)';c.lineWidth=1;
  for(var a=0;a<=6;a++){var an=a/6*Math.PI/2;c.beginPath();c.moveTo(0,0);c.lineTo(Math.cos(an)*w*1.0,Math.sin(an)*h*1.0);c.stroke();}
  for(var r=1;r<=7;r++){c.beginPath();for(var a2=0;a2<=6;a2++){var an2=a2/6*Math.PI/2,rr=r*17+(a2%2?-3:2)+(r>5?Math.sin(a2*2)*4:0);var px=Math.cos(an2)*rr,py=Math.sin(an2)*rr;if(a2===0)c.moveTo(px,py);else c.quadraticCurveTo(px*.88-4,py*.88-4,px,py);}c.stroke();}
});

/* ---------- גיאומטריית צורות / חומרים ---------- */
function stdMat(t,rough){return new T.MeshStandardMaterial({map:t,roughness:rough==null?.9:rough,side:T.DoubleSide});}
var mPlaster=stdMat(tPlaster);mPlaster.color.set(0xb8b0a4);var _mp=mPlaster,mPlank=stdMat(tPlank,.85),mRoof=stdMat(tRoof,.95),mSlate=stdMat(tSlate,.8),mBrick=stdMat(tBrick),mFlag=stdMat(tFlag,.95);
function shapeMesh(shape,mat){var g=new T.ShapeGeometry(shape);var m=new T.Mesh(g,mat);AT.add(m);return m;}
function roofH(z){return z<=-44?2.1+0.275*(z+52):2.1+0.275*(-36-z);}
var ALPHA=Math.atan(2.2/8),COSA=Math.cos(ALPHA);
function wallShape(c0,c1,gaps,hFn,breaks,holes){
  var s=new T.Shape();s.moveTo(c0,0);
  (gaps||[]).forEach(function(g){s.lineTo(g[0],0);s.lineTo(g[0],g[2]);s.lineTo(g[1],g[2]);s.lineTo(g[1],0);});
  s.lineTo(c1,0);
  var pts=[c0].concat((breaks||[]).filter(function(b){return b>c0+.01&&b<c1-.01;})).concat([c1]);
  for(var i=pts.length-1;i>=0;i--)s.lineTo(pts[i],hFn(pts[i]));
  (holes||[]).forEach(function(h){var p=new T.Path();p.absarc(h[0],h[1],h[2],0,Math.PI*2,true);s.holes.push(p);});
  return s;
}
/* קיר לאורך x בקואורדינטה z קבועה */
function wallAlongX(z,x0,x1,gaps,topFn,mat){var s=wallShape(x0,x1,gaps,topFn||function(){return roofH(z);},[]);var m=shapeMesh(s,mat||mPlaster);m.position.z=z;return m;}
/* קיר לאורך z בקואורדינטה x קבועה (קואורדינטת צורה u=-z) */
function wallAlongZ(x,z0,z1,gaps,topFn,holes,mat){
  var g2=(gaps||[]).map(function(g){return [-g[1],-g[0],g[2]];});
  var s=wallShape(-z1,-z0,g2,function(u){return (topFn||roofH)(-u);},[44],holes);
  var m=shapeMesh(s,mat||mPlaster);m.rotation.y=Math.PI/2;m.position.x=x;return m;
}

/* ---------- חדרים ---------- */
var R={};
function room(id,name,emoji,b,spawn,extra){
  var d={id:id,name:name,emoji:emoji,floor:3,y:FY,b:b,spawn:spawn,cx:(b[0]+b[1])/2,cz:(b[2]+b[3])/2};
  if(extra)for(var k in extra)d[k]=extra[k];
  C.addRoom(d);R[id]=d;return d;
}
function inv(){var m=C.me;m.inv=m.inv||{};return m.inv;}
room('attic_hall','אולם הכניסה לעליית הגג','🏚️',[-2.65,2.65,-39.65,-36.35],[0,-36.75,0]);
room('attic_stairs','גרם המדרגות לעליית הגג','🪜',[-11.3,-8.2,-35.8,-34.2],[-10.9,-35,-Math.PI/2]);
room('attic_store','המחסן האבוק','🧳',[-11.65,-3.35,-45.65,-36.35],[-4.2,-38,Math.PI/2]);
room('attic_genizah','הגניזה','📜',[3.35,11.65,-41.65,-36.35],[4.2,-38,-Math.PI/2]);
room('attic_main','אולם החנוכה הישן','🕎',[-2.65,2.65,-45.65,-40.35],[0,-41,0]);
room('attic_obs','המצפה','🔭',[3.35,11.65,-45.65,-42.35],[4.2,-44,-Math.PI/2]);
room('attic_loft','לול היונים והינשופים','🕊️',[-2.65,2.65,-51.65,-46.35],[0,-47,0]);
room('attic_secret','???','🗝️',[-11.65,-3.35,-51.65,-46.35],[-7.5,-47,0],{floor:99,gate:function(){var ok=!!(C.me&&C.me.inv&&C.me.inv.at_secret);if(ok){R.attic_secret.floor=3;R.attic_secret.name='מחבוא המקבים';}return {ok:ok,why:ok?'נפתח':'חדר נסתר'};}});
room('attic_roof','גג הטירה','🌙',[6,11.65,-51.65,-46.35],[7.5,-47.2,0],{y:FY+3});
/* קישורים: פתחי דלתות בין חדרים (הקיר ברוחב 0 בין ה-b של החדרים) */
function conn(id,rect){C.addConn({room:id,rect:rect});}
conn('attic_store',[-3.4,-2.6,-38.65,-37.35]);
conn('attic_genizah',[2.6,3.4,-38.65,-37.35]);
conn('attic_main',[-0.65,0.65,-40.4,-39.6]);
conn('attic_loft',[-0.65,0.65,-46.4,-45.6]);
conn('attic_obs',[2.6,3.4,-44.65,-43.35]);
conn('attic_obs',[6.85,8.15,-42.4,-41.6]);
conn('attic_secret',[-8.15,-6.85,-46.4,-45.6]);
conn('attic_loft',[2.6,3.05,-50.65,-49.35]);
/* מדרגות: מהקומה השנייה (z=-34, y=3.6) אל הנחיתה (z=-36, y=7.2) */
C.addStairs(-8.2,-1,-35.8,-34.0,'x',FY,3.6,'attic_stairs');
C.addConn({room:'attic_stairs',rect:[-1,1.05,-35.8,-34.0],ramp:{axis:'x',a:[-1,3.6],b:[1.05,3.6]}});
conn('attic_store',[-9.1,-7.9,-36.5,-35.7]);
/* מדרגות הגג: מהלול (x=3) אל הגג (x=6, y=10.2) */
C.addStairs(3,6,-51,-49,'x',FY,FY+3,'attic_roof');

/* ---------- אור ---------- */
var LIGHTS=[],SCENEOBJ=[];
function lamp(x,y,z,col,int,dist){var L=new T.PointLight(col,int,dist||12,1.5);L.position.set(x,y,z);scene.add(L);LIGHTS.push({L:L,base:int,ph:rnd(0,6)});return L;}


/* ---------- מעטפת: קירות, רצפה, גג, קורות ---------- */
function quadMesh(p,mat){
  var g=new T.BufferGeometry(),a=new T.Vector3(p[0][0],p[0][1],p[0][2]),b=new T.Vector3(p[1][0],p[1][1],p[1][2]),d=new T.Vector3(p[3][0],p[3][1],p[3][2]);
  var l1=a.distanceTo(b),l2=a.distanceTo(d),pos=[],uv=[[0,0],[l1,0],[l1,l2],[0,l2]];
  for(var i=0;i<4;i++)pos.push(p[i][0],p[i][1],p[i][2]);
  g.setAttribute('position',new T.BufferAttribute(new Float32Array(pos),3));
  g.setAttribute('uv',new T.BufferAttribute(new Float32Array([0,0,l1,0,l1,l2,0,l2]),2));
  g.setIndex([0,1,2,0,2,3]);g.computeVertexNormals();
  var m=new T.Mesh(g,mat);AT.add(m);return m;
}
function doorFrame(axis,fixed,c0,c1,h){
  var w=c1-c0,mid=(c0+c1)/2;
  if(axis==='x'){bx('dwood',0.1,h,0.2,c0-0.02,h/2,fixed,0x3a2614);bx('dwood',0.1,h,0.2,c1+0.02,h/2,fixed,0x3a2614);bx('dwood',w+0.24,0.12,0.2,mid,h+0.02,fixed,0x3a2614);}
  else{bx('dwood',0.2,h,0.1,fixed,h/2,c0-0.02,0x3a2614);bx('dwood',0.2,h,0.1,fixed,h/2,c1+0.02,0x3a2614);bx('dwood',0.2,0.12,w+0.24,fixed,h+0.02,mid,0x3a2614);}
}
function baseboard(axis,fixed,a0,a1,gaps){
  var cur=a0,gs=(gaps||[]).slice().sort(function(p,q){return p[0]-q[0];});
  function seg(s0,e){if(e-s0<0.05)return;var mid=(s0+e)/2,len=e-s0,n=Math.max(1,Math.round(len/.9)),i,off,sd;
    for(sd=-1;sd<=1;sd+=2){off=sd*.03;
      if(axis==='x'){bx('dwood',len,.9,.04,mid,.45,fixed+off,0x3a2616);bx('wood',len,.06,.08,mid,.93,fixed+off*1.6,0x4a3220);bx('dwood',len,.14,.06,mid,.07,fixed+off*1.5,0x2a1a0e);for(i=1;i<n;i++)bx('wood',.035,.84,.05,s0+i*len/n,.45,fixed+off*1.3,0x4e3624);}
      else{bx('dwood',.04,.9,len,fixed+off,.45,mid,0x3a2616);bx('wood',.08,.06,len,fixed+off*1.6,.93,mid,0x4a3220);bx('dwood',.06,.14,len,fixed+off*1.5,.07,mid,0x2a1a0e);for(i=1;i<n;i++)bx('wood',.05,.84,.035,fixed+off*1.3,.45,s0+i*len/n,0x4e3624);}}}
  gs.forEach(function(g){seg(cur,g[0]);cur=g[1];});seg(cur,a1);
}
function roofMesh(side,x0,x1,za,zb,holes,mat,off){
  var o=side==='N'?-52:-44,s0=(za-o)/COSA,s1=(zb-o)/COSA,sh=new T.Shape();
  sh.moveTo(x0,s0);sh.lineTo(x1,s0);sh.lineTo(x1,s1);sh.lineTo(x0,s1);
  (holes||[]).forEach(function(h){var p=new T.Path();var a=(h[2]-o)/COSA,b=(h[3]-o)/COSA;p.moveTo(h[0],a);p.lineTo(h[1],a);p.lineTo(h[1],b);p.lineTo(h[0],b);sh.holes.push(p);});
  var m=new T.Mesh(new T.ShapeGeometry(sh),mat);
  if(side==='N'){m.position.set(0,2.1+(off||0),-52);m.rotation.x=Math.PI/2-ALPHA;}else{m.position.set(0,4.3+(off||0),-44);m.rotation.x=Math.PI/2+ALPHA;}
  AT.add(m);return m;
}
var SKY=[ /* שמיים: [x0,x1,z0,z1,side] */
  [-1.2,1.2,-43.6,-41.6,'S'],[-8.7,-6.3,-40.6,-38.4,'S'],[6.2,8.8,-40.6,-38.4,'S'],[-1,1,-50.6,-48.6,'N']];
function buildShell(){
  /* רצפה */
  var fs=new T.Shape();fs.moveTo(-12,36);fs.lineTo(12,36);fs.lineTo(12,52);fs.lineTo(-12,52);
  var fm=new T.Mesh(new T.ShapeGeometry(fs),mPlank);fm.rotation.x=-Math.PI/2;fm.position.y=0.0;AT.add(fm);
  /* קירות */
  var dg=2.25;
  var gS=[[-9.15,-7.85,1.95]],gXm=[[-38.65,-37.35,dg]],gXp=[[-38.65,-37.35,dg],[-44.65,-43.35,2.3],[-51,-49,2.2]];
  wallAlongX(-36,-12,12,gS);
  wallAlongX(-52,-12,3,[]);
  wallAlongZ(-12,-52,-36,[]);
  wallAlongZ(12,-46,-36,[],null,[[44,2.55,0.85]]);
  wallAlongZ(-3,-52,-36,gXm);
  wallAlongZ(3,-52,-36,gXp);
  wallAlongX(-40,-3,3,[[-0.65,0.65,2.3]]);
  wallAlongX(-46,-12,12,[[-8.15,-6.85,2.3],[-0.65,0.65,2.3]]);
  wallAlongX(-42,3,12,[[6.85,8.15,2.3]]);
  /* משקופים וזוויות קיר */
  doorFrame('x',-36,-9.15,-7.85,1.95);doorFrame('z',-3,-38.65,-37.35,dg);doorFrame('z',3,-38.65,-37.35,dg);doorFrame('z',3,-44.65,-43.35,2.3);doorFrame('x',-40,-0.65,0.65,2.3);doorFrame('x',-46,-0.65,0.65,2.3);doorFrame('x',-42,6.85,8.15,2.3);doorFrame('z',3,-51,-49,2.2);
  baseboard('z',-12,-52,-36);baseboard('z',-3,-52,-36,[[-38.65,-37.35]]);baseboard('z',3,-52,-36,[[-38.65,-37.35],[-44.65,-43.35],[-51,-49]]);baseboard('z',12,-46,-36);
  baseboard('x',-36,-12,12,[[-9.15,-7.85]]);baseboard('x',-52,-12,3);baseboard('x',-40,-3,3,[[-0.65,0.65]]);baseboard('x',-46,-12,12,[[-8.15,-6.85],[-0.65,0.65]]);baseboard('x',-42,3,12,[[6.85,8.15]]);
  /* גג: שיפוע צפוני A,B ושיפוע דרומי, פנים (קרשים) וחוץ (צפחה) */
  var hN=SKY.filter(function(s){return s[4]==='N';}).map(function(s){return [s[0],s[1],s[2],s[3]];});
  var hS=SKY.filter(function(s){return s[4]==='S';}).map(function(s){return [s[0],s[1],s[2],s[3]];});
  roofMesh('N',-12,3,-52,-44,hN,mRoof,0);roofMesh('N',3,12,-46,-44,[],mRoof,0);roofMesh('S',-12,12,-44,-36,hS,mRoof,0);
  roofMesh('N',-12,3,-52,-44,hN,mSlate,0.13);roofMesh('N',3,12,-46,-44,[],mSlate,0.13);roofMesh('S',-12,12,-44,-36,hS,mSlate,0.13);
  /* קורות: גשרים וגמלונים */
  bx('dwood',24,0.22,0.24,0,4.2,-44,0x2e2014);
  [-49,-46.6,-41.4,-39].forEach(function(z){bx('dwood',24,0.12,0.14,0,roofH(z)-0.12,z,0x35241a);});
  bx('dwood',24,0.18,0.2,0,1.96,-36.1,0x2e2014);bx('dwood',15,0.18,0.2,-4.5,1.96,-51.9,0x2e2014);
  [-9,-6,6,9,-3,3].forEach(function(x){
    var big=x>3?false:true,xf=(x===-3||x===3);
    if(!xf||true){
      /* שורת רפטרים */
      var L=8/COSA;
      if(x<=3){push(x,0,0,0);bx('dwood',0.13,0.17,L,0,3.15-0.12,-48,0x3a2818,0,-ALPHA);pop();}
      else{push(x,0,0,0);bx('dwood',0.13,0.17,2/COSA,0,3.97-0.12,-45,0x3a2818,0,-ALPHA);pop();}
      push(x,0,0,0);bx('dwood',0.13,0.17,L,0,3.15-0.12,-40,0x3a2818,0,ALPHA);
      if(x<=3){bx('dwood',0.13,0.14,6.9,0,3.38,-44,0x35241a);bx('dwood',0.12,1.0,0.12,0,3.85,-44,0x35241a);}
      else{bx('dwood',0.13,0.14,3.45,0,3.5,-42.2,0x35241a);bx('dwood',0.12,0.9,0.12,0,3.85,-44,0x35241a);}
      pop();
    }
  });
  /* פינות עם קורות תמיכה אלכסוניות */
  [-9,-6,6,9].forEach(function(x){bx('dwood',0.1,1.4,0.1,x,0.7,-36.2,0x35241a);bx('dwood',0.1,1.4,0.1,x,0.7,-51.8,0x35241a);});
  /* ארובות בניה בקיר: בסיס ארובה חדר המחסן ובגניזה */
  [[-10.4,-37.5],[10.4,-37.5]].forEach(function(p){
    brickBox(1.5,4.9,1.1,p[0],2.45,p[1]);
    bx('stone',1.7,0.14,1.3,p[0],4.8,p[1],0x5a5048);
    brickBox(1.0,0.9,0.7,p[0],5.3,p[1]);cy('metal',0.18,0.22,0.5,p[0]-0.25,5.9,p[1],0x3a2a28,0,0,8);cy('metal',0.18,0.22,0.5,p[0]+0.25,5.9,p[1],0x3a2a28,0,0,8);
    bx('stone',1.2,0.1,0.9,p[0],5.76,p[1],0x5a5048);
    /* אח */
    bx('stone',1.0,0.9,0.12,p[0],0.45,p[1]+(p[1]<-36.5?0.5:0.5),0x28201c);
  });
  buildTerrace();
}
function buildStairs(){
  var n=18,i;
  for(i=0;i<n;i++){var t=(i+.5)/n,xx=-8.2+7.2*t,yy=-3.6*t;bx('wood',7.2/n,yy+3.8-0.02,1.9,xx,(yy-0.02-3.8)/2,-34.9,i%2?0x6a4a2c:0x5a3c22);}
  var m=mPlaster,pts=[[-11.3,-3.8],[1.05,-3.8],[1.05,-1.2],[-1,-1.2],[-8.2,2.4],[-11.3,2.4]];
  var s1=new T.Shape();pts.forEach(function(p,k){if(k)s1.lineTo(p[0],p[1]);else s1.moveTo(p[0],p[1]);});var hp1=new T.Path();hp1.moveTo(-9.15,0);hp1.lineTo(-7.85,0);hp1.lineTo(-7.85,1.95);hp1.lineTo(-9.15,1.95);s1.holes.push(hp1);shapeMesh(s1,m).position.z=-35.97;
  var s2=new T.Shape();[[-11.3,-3.8],[-1.05,-3.8],[-1.05,-1.2],[-8.2,2.4],[-11.3,2.4]].forEach(function(p,k){if(k)s2.lineTo(p[0],p[1]);else s2.moveTo(p[0],p[1]);});shapeMesh(s2,m).position.z=-34;
  quadMesh([[1.05,-3.8,-36],[1.05,-3.8,-34],[1.05,-1.2,-34],[1.05,-1.2,-36]],m);
  quadMesh([[-11.3,-3.8,-36],[-11.3,-3.8,-34],[-11.3,2.4,-34],[-11.3,2.4,-36]],m);
  quadMesh([[-8.2,2.4,-36],[-1,-1.2,-36],[-1,-1.2,-34],[-8.2,2.4,-34]],mRoof);
  quadMesh([[-1,-1.2,-36],[1.05,-1.2,-36],[1.05,-1.2,-34],[-1,-1.2,-34]],mRoof);
  quadMesh([[-11.3,2.4,-36],[-8.2,2.4,-36],[-8.2,2.4,-34],[-11.3,2.4,-34]],mRoof);
  quadMesh([[-11.3,0,-36],[-8.2,0,-36],[-8.2,0,-34],[-11.3,0,-34]],mPlank);
  quadMesh([[-1,-3.62,-36],[1.05,-3.62,-36],[1.05,-3.62,-34],[-1,-3.62,-34]],mPlank);
  /* מעקה, עמודים, פנס וחבל */
  bx('dwood',8.05,.07,.07,-4.6,-.9,-35.65,0x4a3018,0,0,-Math.atan2(3.6,7.2));
  for(i=0;i<=6;i++){var tt=i/6,px=-8.2+7.2*tt,py=-3.6*tt;bx('dwood',.06,.9,.06,px,py+.42,-35.65,0x3a2614);}
  lantern(-5.4,-.1,-34.35,0);
  sign('עליית הגג ⬆\nזהירות: אבק, עכבישים, היסטוריה',1.6,.5,-10.0,1.4,-34.02,Math.PI,{fs:34});
  web(-11.25,2.3,-35.6,.8,'x');
  /* גוף הגג: מדרגות חדר הגג (x) */
  var n2=15;
  for(var j=0;j<n2;j++){var t2=(j+0.5)/n2,y2=3.0*t2;bx('wood',3/n2,y2+0.1,2,3+3*t2,(y2-0.02)/2-0.0,-50,0x5a3c22);}
}
function buildTerrace(){
  /* דק האבן + פתח למדרגות */
  var ds=new T.Shape();ds.moveTo(3,46);ds.lineTo(12,46);ds.lineTo(12,52);ds.lineTo(3,52);
  var hp=new T.Path();hp.moveTo(3,49);hp.lineTo(6,49);hp.lineTo(6,51);hp.lineTo(3,51);ds.holes.push(hp);
  var dm=new T.Mesh(new T.ShapeGeometry(ds),mFlag);dm.rotation.x=-Math.PI/2;dm.position.y=3.0;AT.add(dm);
  /* פיר מדרגות הגג: קירות לבנים וגג משופע */
  [-51,-49].forEach(function(z){var s=new T.Shape();s.moveTo(3,0);s.lineTo(6,0);s.lineTo(6,5.2);s.lineTo(3,2.2);var me=shapeMesh(s,mBrick);me.position.z=z;});
  quadMesh([[3,2.2,-51],[6,5.2,-51],[6,5.2,-49],[3,2.2,-49]],mRoof);
  quadMesh([[3,2.28,-51],[6,5.28,-51],[6,5.28,-49],[3,2.28,-49]],mSlate);
  bx('dwood',0.2,0.2,2.3,6.0,5.15,-50,0x3a2614);bx('dwood',0.14,2.2,0.14,6.0,4.1,-51,0x3a2614);bx('dwood',0.14,2.2,0.14,6.0,4.1,-49,0x3a2614);
  /* מעקות אבן + מעקה ברזל */
  var cap=0x6d6d70;
  bx('stone',9,0.5,0.4,7.5,3.25,-51.8,0x555559);bx('stone',9.1,0.08,0.5,7.5,3.52,-51.8,cap);
  bx('stone',0.4,0.5,6.0,11.8,3.25,-49,0x555559);bx('stone',0.5,0.08,6.1,11.8,3.52,-49,cap);
  for(var i=0;i<=20;i++){var x=3.1+i*0.44;cy('metal',0.014,0.014,0.78,x,3.92,-51.8,0x1c1c20,0,0,6);if(i%4===0)sp('metal',0.04,0.04,0.04,x,4.34,-51.8,0x1c1c20,6);}
  for(var j=0;j<=13;j++){var z=-51.7+j*0.44;cy('metal',0.014,0.014,0.78,11.8,3.92,z,0x1c1c20,0,0,6);if(j%4===0)sp('metal',0.04,0.04,0.04,11.8,4.34,z,0x1c1c20,6);}
  bx('metal',9,0.035,0.035,7.5,4.25,-51.8,0x1c1c20);bx('metal',0.035,0.035,6.1,11.8,4.25,-49,0x1c1c20);bx('metal',9,0.025,0.025,7.5,3.85,-51.8,0x1c1c20);bx('metal',0.025,0.025,6.1,11.8,3.85,-49,0x1c1c20);
  /* ארובות בגג + ארובת סיפון */
  [[4.6,-47.4],[10.9,-47.2]].forEach(function(p,i){
    brickBox(1.0,2.1,0.9,p[0],4.05,p[1]);bx('stone',1.2,0.12,1.1,p[0],5.1,p[1],0x5a5048);
    cy('brick',0.2,0.24,0.6,p[0]-0.22,5.46,p[1],0x9a6044,0,0,8);cy('brick',0.2,0.24,0.6,p[0]+0.22,5.46,p[1],0x9a6044,0,0,8);
    cy('stone',0.24,0.24,0.06,p[0]-0.22,5.8,p[1],0x4a4a4e,0,0,8);cy('stone',0.24,0.24,0.06,p[0]+0.22,5.8,p[1],0x4a4a4e,0,0,8);
  });
  /* ספסל אבן וחביות */
  bx('stone',2.0,0.1,0.5,9.0,3.5,-51.4,0x6d6d70);bx('stone',0.12,0.5,0.45,8.1,3.25,-51.4,0x5a5a5e);bx('stone',0.12,0.5,0.45,9.9,3.25,-51.4,0x5a5a5e);
  [[11.2,-47.0],[11.3,-47.8]].forEach(function(p){cy('wood',0.28,0.3,0.7,p[0],3.35,p[1],0x5a3a1c,0,0,12);tor('metal',0.29,0.02,p[0],3.2,p[1],0x2a2a2e,Math.PI/2,0,0);tor('metal',0.29,0.02,p[0],3.5,p[1],0x2a2a2e,Math.PI/2,0,0);});
  /* ארגז צמחים */
  bx('wood',1.6,0.35,0.4,9.2,3.17,-46.5,0x4a3018);sp('cloth',0.7,0.2,0.18,9.2,3.42,-46.5,0x244a24,8);
}

/* ---------- שמיים, נוף, אור ירח ---------- */
function glowTex(r,g,b,size){return C.canvasTex(size||64,size||64,function(c,w,h){var gr=c.createRadialGradient(w/2,h/2,0,w/2,h/2,w/2);gr.addColorStop(0,'rgba('+r+','+g+','+b+',1)');gr.addColorStop(.35,'rgba('+r+','+g+','+b+',.45)');gr.addColorStop(1,'rgba('+r+','+g+','+b+',0)');c.fillStyle=gr;c.fillRect(0,0,w,h);});}
function beamTex(){return C.canvasTex(64,256,function(c,w,h){var gr=c.createLinearGradient(0,0,0,h);gr.addColorStop(0,'rgba(190,210,255,.85)');gr.addColorStop(.6,'rgba(170,195,255,.35)');gr.addColorStop(1,'rgba(150,180,255,0)');c.fillStyle=gr;c.fillRect(0,0,w,h);
  var m=c.createLinearGradient(0,0,w,0);m.addColorStop(0,'rgba(0,0,0,1)');m.addColorStop(.25,'rgba(0,0,0,0)');m.addColorStop(.75,'rgba(0,0,0,0)');m.addColorStop(1,'rgba(0,0,0,1)');c.globalCompositeOperation='destination-out';c.fillStyle=m;c.fillRect(0,0,w,h);});}
var DOME,GROUND,MOON,ANIMS=[],MOONU=.30,MOONV=.30,DROT=2.75;
function moonDir(){var phi=MOONU*Math.PI*2,th=MOONV*Math.PI,sx=-Math.cos(phi)*Math.sin(th),sz=Math.sin(phi)*Math.sin(th),y=Math.cos(th),a=DROT;return [sx*Math.cos(a)+sz*Math.sin(a),y,-sx*Math.sin(a)+sz*Math.cos(a)];}
function buildSky(){
  var st=C.canvasTex(2048,1024,function(c,w,h){
    var g=c.createLinearGradient(0,0,0,h*.52);g.addColorStop(0,'#02040e');g.addColorStop(.6,'#0a1535');g.addColorStop(1,'#2a3a66');c.fillStyle=g;c.fillRect(0,0,w,h*.52);
    c.fillStyle='#050810';c.fillRect(0,h*.52,w,h*.48);
    /* שביל החלב */
    for(var i=0;i<2400;i++){var u=Math.random(),a=u*w,b=h*.06+u*h*.34+(Math.random()+Math.random()-1)*h*.07;c.fillStyle='rgba(190,205,255,'+(Math.random()*.06)+')';c.beginPath();c.arc(a,b,Math.random()*5+1,0,6.3);c.fill();}
    for(var s=0;s<2600;s++){var y=Math.random()*h*.5,al=.25+Math.random()*.75,sz=Math.random()<.04?2.4:Math.random()<.2?1.4:.9;c.fillStyle='rgba(255,255,'+(235+Math.random()*20|0)+','+al+')';c.fillRect(Math.random()*w,y,sz,sz);}
    for(var k=0;k<26;k++){var sx=Math.random()*w,sy=Math.random()*h*.45;var gg=c.createRadialGradient(sx,sy,0,sx,sy,5);gg.addColorStop(0,'rgba(255,255,240,.9)');gg.addColorStop(1,'rgba(255,255,240,0)');c.fillStyle=gg;c.fillRect(sx-5,sy-5,10,10);}
    var mx=w*MOONU,my=h*MOONV,mr=58;var gh=c.createRadialGradient(mx,my,mr*.8,mx,my,mr*3.2);gh.addColorStop(0,'rgba(210,225,255,.55)');gh.addColorStop(1,'rgba(210,225,255,0)');c.fillStyle=gh;c.fillRect(mx-mr*4,my-mr*4,mr*8,mr*8);
    var mg=c.createRadialGradient(mx-18,my-18,10,mx,my,mr);mg.addColorStop(0,'#fffdf0');mg.addColorStop(1,'#d8dcc8');c.fillStyle=mg;c.beginPath();c.arc(mx,my,mr,0,6.3);c.fill();
    c.fillStyle='rgba(120,125,110,.28)';[[-20,-13,16],[13,-21,11],[19,9,19],[-21,19,10],[-3,1,9],[5,28,7]].forEach(function(q){c.beginPath();c.arc(mx+q[0],my+q[1],q[2],0,6.3);c.fill();});
    /* אופק: הרים, יער וכפר רחוק */
    var hz=h*.52;c.fillStyle='#0b1220';c.beginPath();c.moveTo(0,hz);for(var x=0;x<=w;x+=16)c.lineTo(x,hz-18-Math.sin(x*.004)*20-Math.sin(x*.013)*8-Math.random()*4);c.lineTo(w,hz+30);c.lineTo(0,hz+30);c.fill();
    c.fillStyle='#070c16';c.beginPath();c.moveTo(0,hz+30);for(var x2=0;x2<=w;x2+=8)c.lineTo(x2,hz+4-Math.random()*10-Math.sin(x2*.02)*3);c.lineTo(w,hz+40);c.lineTo(0,hz+40);c.fill();
    for(var v=0;v<90;v++){c.fillStyle='rgba(255,'+(190+Math.random()*50|0)+',110,'+(.5+Math.random()*.5)+')';c.fillRect(Math.random()*w,hz+2+Math.random()*10,2,2);}
    
  });
  DOME=new T.Mesh(new T.SphereGeometry(36,48,32),new T.MeshBasicMaterial({map:st,side:T.BackSide,fog:false,depthWrite:false}));DOME.position.set(7,2,-48);DOME.rotation.y=DROT;DOME.renderOrder=-5;AT.add(DOME);
  var gt=C.canvasTex(1024,1024,function(c,w,h){c.fillStyle='#0a1610';c.fillRect(0,0,w,h);
    for(var i=0;i<1400;i++){c.fillStyle='rgba('+(10+Math.random()*20|0)+','+(30+Math.random()*30|0)+','+(18+Math.random()*16|0)+',.5)';c.fillRect(Math.random()*w,Math.random()*h,8+Math.random()*30,6+Math.random()*18);}
    c.strokeStyle='#2a2a30';c.lineWidth=26;c.beginPath();c.arc(w/2,h/2,300,0,6.3);c.stroke();c.lineWidth=14;c.beginPath();c.moveTo(w/2,0);c.lineTo(w/2,h);c.stroke();c.beginPath();c.moveTo(0,h/2);c.lineTo(w,h/2);c.stroke();
    c.fillStyle='#10202a';c.beginPath();c.ellipse(w*.7,h*.28,90,60,0.4,0,6.3);c.fill();c.fillStyle='rgba(190,210,255,.5)';c.beginPath();c.ellipse(w*.7,h*.28,60,30,0.4,0,6.3);c.fill();
    for(var j=0;j<14;j++){c.fillStyle='#0a1a0e';var tx=Math.random()*w,ty=Math.random()*h;c.beginPath();c.arc(tx,ty,22+Math.random()*20,0,6.3);c.fill();}
    for(var l=0;l<26;l++){var a=l/26*6.28;var lx=w/2+Math.cos(a)*300,ly=h/2+Math.sin(a)*300;var g2=c.createRadialGradient(lx,ly,0,lx,ly,26);g2.addColorStop(0,'rgba(255,200,110,.9)');g2.addColorStop(1,'rgba(255,200,110,0)');c.fillStyle=g2;c.fillRect(lx-26,ly-26,52,52);}
  });
  GROUND=new T.Mesh(new T.CircleGeometry(34,40),new T.MeshBasicMaterial({map:gt,fog:false}));GROUND.rotation.x=-Math.PI/2;GROUND.position.set(7,-7.6,-48);GROUND.renderOrder=-4;AT.add(GROUND);
  /* מגדלי הטירה בנוף */
  [[-18,-62],[30,-60],[34,-30],[-24,-40],[8,-78]].forEach(function(p,i){
    var h=7+i*0.8;cy('glow',1.6,1.8,h,p[0],-7.6+h/2,p[1],0x181c28,0,0,12);co('glow',2.2,2.6,p[0],-7.6+h+1.3,p[1],0x12162a,12);
    for(var w=0;w<4;w++)bx('glow',0.2,0.32,0.05,p[0]+Math.sin(w*1.7)*1.5,-7.6+h*(0.25+w*0.17),p[1]+Math.cos(w*1.7)*1.5,0xffc060);});
  for(var t=0;t<28;t++){var tx=rnd(-20,36),tz=rnd(-84,-56);if(Math.abs(tx-7)<4&&tz>-60)continue;co('glow',1.4,3.4,tx,-7.6+1.8,tz,0x0a1a10,7);co('glow',1.1,2.6,tx,-7.6+3,tz,0x0c2014,7);}
  /* ירח עם הילה: ספרייט */

  /* ירח קרוב: עומד בין המעקה לשמיים של קומה 2 (מישור בז=-52) כדי שלא יוסתר */
  var mt=C.canvasTex(256,256,function(c,w,h){var mg=c.createRadialGradient(110,110,10,128,128,120);mg.addColorStop(0,'#fffdf0');mg.addColorStop(1,'#d2d6c0');c.fillStyle=mg;c.beginPath();c.arc(128,128,112,0,6.3);c.fill();
    c.fillStyle='rgba(120,125,110,.3)';[[-34,-24,30],[26,-40,22],[36,18,34],[-40,36,19],[-4,4,16],[10,60,13],[-62,-4,12]].forEach(function(q){c.beginPath();c.arc(128+q[0],128+q[1],q[2],0,6.3);c.fill();});});
  MOON=new T.Group();MOON.position.set(5.6,6.5,-51.55);AT.add(MOON);
  var halo=new T.Mesh(new T.PlaneGeometry(5,5),new T.MeshBasicMaterial({map:glowTex(190,210,255,128),blending:T.AdditiveBlending,transparent:true,depthWrite:false,fog:false,opacity:.6}));MOON.add(halo);
  var disc=new T.Mesh(new T.CircleGeometry(.7,40),new T.MeshBasicMaterial({map:mt,fog:false,transparent:true,depthWrite:false}));disc.position.z=.02;MOON.add(disc);
}
/* קרני ירח משמיים */
var BEAMTEX,BEAMS=[];
function buildBeams(){
  BEAMTEX=beamTex();
  SKY.forEach(function(s,i){
    var cx=(s[0]+s[1])/2,cz=(s[2]+s[3])/2,w=(s[1]-s[0])*0.85,ry=s[4]==='S'?roofH(cz)-0.05:roofH(cz)-0.05;
    var len=ry;var sx=0.5,sz=-0.2;
    [0,1].forEach(function(k){
      var m=new T.Mesh(new T.PlaneGeometry(w,len*1.02),new T.MeshBasicMaterial({map:BEAMTEX,blending:T.AdditiveBlending,transparent:true,depthWrite:false,side:T.DoubleSide,opacity:.5}));
      m.position.set(cx+sx*0.5,len/2,cz+sz*0.5);m.rotation.y=k*Math.PI/2;m.rotation.z=k?-0.07:0.07;AT.add(m);BEAMS.push(m);});
    var pa=new T.Mesh(new T.PlaneGeometry(w*1.1,(s[3]-s[2])*1.3),new T.MeshBasicMaterial({map:glowTex(170,195,255,64),blending:T.AdditiveBlending,transparent:true,depthWrite:false,opacity:.55}));
    pa.rotation.x=-Math.PI/2;pa.position.set(cx+sx,0.02,cz+sz);AT.add(pa);BEAMS.push(pa);
  });
}
/* אבק באוויר */
var DUST,DN=260;
function buildDust(){
  var g=new T.BufferGeometry(),a=new Float32Array(DN*3);
  for(var i=0;i<DN;i++){a[i*3]=rnd(-12,12);a[i*3+1]=rnd(.2,3.4);a[i*3+2]=rnd(-52,-36);}
  g.setAttribute('position',new T.BufferAttribute(a,3));
  DUST=new T.Points(g,new T.PointsMaterial({size:0.05,color:0xfff0d8,transparent:true,opacity:.55,blending:T.AdditiveBlending,depthWrite:false,map:glowTex(255,240,210,32)}));AT.add(DUST);
}


/* ---------- ספריית עזר לריהוט ---------- */
function hit(item,x,y,z,r){var h=C.mkHit(item,x,y,z,r);SCENEOBJ.push(h);return h;}
var bookHits=[];
function decoy(x,y,z,r,msgs){C.DECOYS.push({p:[0,0,0],m:msgs});var h=hit('decoy',x,y,z,r);h.userData.di=C.DECOYS.length-1;return h;}
function fitText(c,txt,maxW,fs){c.font='bold '+fs+'px Arial, sans-serif';while(c.measureText(txt).width>maxW&&fs>14){fs-=2;c.font='bold '+fs+'px Arial, sans-serif';}return fs;}
function sign(txt,w,h,x,y,z,ry,o){
  o=o||{};var t=C.canvasTex(512,Math.round(512*h/w),function(c,cw,ch){
    c.fillStyle=o.bg||'#2a1a0e';c.fillRect(0,0,cw,ch);c.strokeStyle=o.fg||'#d8a64a';c.lineWidth=6;c.strokeRect(6,6,cw-12,ch-12);
    c.strokeStyle='rgba(216,166,74,.4)';c.lineWidth=2;c.strokeRect(16,16,cw-32,ch-32);
    c.fillStyle=o.tc||'#ffe9b0';c.textAlign='center';c.textBaseline='middle';
    var lines=txt.split('\n'),fs=o.fs||56;lines.forEach(function(l){fs=Math.min(fs,fitText(c,l,cw-60,fs));});
    c.font='bold '+fs+'px Arial, sans-serif';lines.forEach(function(l,i){c.fillText(l,cw/2,ch/2+(i-(lines.length-1)/2)*fs*1.15);});
    for(var i=0;i<200;i++){c.fillStyle='rgba(0,0,0,'+Math.random()*.2+')';c.fillRect(Math.random()*cw,Math.random()*ch,2,2);}
  });
  var m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map:t,roughness:.7,emissive:0x221108,emissiveMap:t,emissiveIntensity:.5}));
  m.position.set(x,y,z);m.rotation.y=ry||0;AT.add(m);return m;
}
function canvasPlane(w,h,x,y,z,ry,rx,cw,ch,fn,emi){
  var t=C.canvasTex(cw,ch,fn);var m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map:t,roughness:.9,emissive:0x111111,emissiveMap:t,emissiveIntensity:emi==null?.35:emi,side:T.DoubleSide}));
  m.position.set(x,y,z);m.rotation.set(rx||0,ry||0,0);AT.add(m);return m;
}
var flameTexM=C.canvasTex(64,96,function(c,w,h){var g=c.createRadialGradient(32,62,2,32,58,30);g.addColorStop(0,'rgba(255,250,200,1)');g.addColorStop(.3,'rgba(255,200,80,.9)');g.addColorStop(.7,'rgba(255,110,20,.35)');g.addColorStop(1,'rgba(255,60,0,0)');c.fillStyle=g;c.beginPath();c.moveTo(32,4);c.bezierCurveTo(54,40,60,66,32,92);c.bezierCurveTo(4,66,10,40,32,4);c.fill();});
var haloTexM=glowTex(255,190,110,64),FLAMES=[];
function flame(x,y,z,s){
  var f=new T.Sprite(new T.SpriteMaterial({map:flameTexM,blending:T.AdditiveBlending,transparent:true,depthWrite:false}));f.scale.set(.1*s,.15*s,1);f.position.set(x,y,z);AT.add(f);FLAMES.push({f:f,s:s,ph:rnd(0,6)});
  var h=new T.Sprite(new T.SpriteMaterial({map:haloTexM,blending:T.AdditiveBlending,transparent:true,depthWrite:false,opacity:.5}));h.scale.set(.6*s,.6*s,1);h.position.set(x,y,z);AT.add(h);FLAMES.push({f:h,s:s*6,ph:rnd(0,6),halo:1});
}
function candle(x,y,z,h,col){cy('paper',.014,.016,h,x,y+h/2,z,col||0xf0e6c8,0,0,8);cy('dwood',.002,.002,.03,x,y+h+.012,z,0x222222,0,0,4);flame(x,y+h+.07,z,1);}
function lantern(x,y,z,chain){
  if(chain)cy('metal',.006,.006,chain,x,y+.2+chain/2,z,0x222222,0,0,4);
  cy('metal',.1,.12,.03,x,y-.16,z,0x2a2a2e,0,0,10);co('metal',.14,.12,x,y+.22,z,0x2a2a2e,10);tor('metal',.04,.008,x,y+.3,z,0x2a2a2e,0,0,0);
  [[.09,0],[-.09,0],[0,.09],[0,-.09]].forEach(function(p){cy('metal',.008,.008,.38,x+p[0],y+.02,z+p[1],0x2a2a2e,0,0,4);});
  cy('glow',.07,.08,.3,x,y+.02,z,0xffd890,0,0,8);flame(x,y+.02,z,2.2);
}
function rug(x,z,w,d,ry,c1,c2,seed){
  var t=C.canvasTex(256,Math.round(256*d/w),function(c,cw,ch){
    c.fillStyle=c1;c.fillRect(0,0,cw,ch);c.strokeStyle=c2;c.lineWidth=10;c.strokeRect(8,8,cw-16,ch-16);c.lineWidth=3;c.strokeRect(24,24,cw-48,ch-48);
    c.fillStyle=c2;for(var i=0;i<6;i++){var yy=(i+.5)*ch/6;c.save();c.translate(cw/2,yy);c.rotate(Math.PI/4);c.fillRect(-14,-14,28,28);c.restore();}
    c.globalAlpha=.3;for(var k=0;k<160;k++){c.fillStyle=Math.random()<.5?'#000':'#fff';c.fillRect(Math.random()*cw,Math.random()*ch,3,3);}
    c.globalAlpha=1;c.fillStyle='rgba(60,40,20,.3)';c.fillRect(0,0,cw,6);});
  var m=new T.Mesh(new T.PlaneGeometry(w,d),new T.MeshStandardMaterial({map:t,roughness:1,side:T.DoubleSide}));m.rotation.x=-Math.PI/2;m.rotation.z=ry||0;m.position.set(x,0.014,z);AT.add(m);return m;
}
function garland(x0,y0,z0,x1,y1,z1,n,sag){
  var cols=[0x2a58b8,0xf0f0f4,0xd9a441,0x3b82f6,0xf0f0f4];
  for(var i=0;i<=n;i++){var t=i/n,x=x0+(x1-x0)*t,z=z0+(z1-z0)*t,y=y0+(y1-y0)*t-Math.sin(t*Math.PI)*sag;
    if(i<n){var t2=(i+1)/n,x2=x0+(x1-x0)*t2,z2=z0+(z1-z0)*t2,y2=y0+(y1-y0)*t2-Math.sin(t2*Math.PI)*sag;var dx=x2-x,dz=z2-z,dy=y2-y,L=Math.sqrt(dx*dx+dy*dy+dz*dz);
      bx('cloth',.012,.012,L,(x+x2)/2,(y+y2)/2,(z+z2)/2,0x7a6a50,Math.atan2(dx,dz),-Math.asin(dy/L));}
    if(i>0&&i<n){var ang=Math.atan2(x1-x0,z1-z0);co("cloth",.09,.2,x,y-.1,z,cols[i%5],3,Math.PI,0);}}
}
function sheeted(x,z,w,h,d,ry,col){
  push(x,0,z,ry||0);
  col=col||0xc9c2b0;
  bx('sheet',w,h*.78,d,0,h*.39,0,col);
  sp('sheet',w*.62,h*.3,d*.62,0,h*.78,0,col,10);
  /* קפלים */
  for(var i=0;i<4;i++){cy('sheet',.04,.1,h*.55,(i-1.5)*w*.28,h*.27,d*.5+.02,col,0,0,6);cy('sheet',.04,.1,h*.55,(i-1.5)*w*.28,h*.27,-d*.5-.02,col,0,0,6);}
  bx('sheet',w+.12,.08,d+.12,0,.04,0,col);
  pop();
}
function trunk(x,z,ry,w,d,h,col,metal,y0){
  push(x,y0||0,z,ry||0);
  bx('wood',w,h,d,0,h/2,0,col);hcy('wood',d/2,w*1.0,0,h,0,col,0);
  [-.32,.32].forEach(function(k){bx('metal',.05,h+d*.5,d+.02,k*w,h*.45+d*.2,0,metal||0x4a4a50);});
  bx('metal',w+.02,.05,d+.02,0,h*.12,0,metal||0x4a4a50);
  bx('brass',.08,.12,.03,0,h*.88,d/2+.02,0xc9a24a);
  [[1,1],[1,-1],[-1,1],[-1,-1]].forEach(function(q){bx('brass',.07,.07,.07,q[0]*(w/2),.035,q[1]*(d/2),0xb8903a);bx('brass',.07,.07,.07,q[0]*(w/2),h-.035,q[1]*(d/2),0xb8903a);});
  pop();
}
function mannequin(x,z,ry,kind){
  push(x,0,z,ry||0);
  cy('metal',.26,.28,.04,0,.02,0,0x2a2a2e,0,0,14);cy('metal',.016,.016,1.0,0,.55,0,0x2a2a2e,0,0,6);
  var sk=0xd8c8a8,cl=[0x6a2a3a,0x2a4a6a,0x5a5a3a][kind%3];
  sp('skin',.16,.09,.1,0,.98,0,cl,10);sp('cloth',.17,.2,.1,0,1.2,0,cl,10);sp('cloth',.18,.14,.11,0,1.4,0,cl,10);
  cy('skin',.035,.045,.1,0,1.54,0,sk,0,0,8);sp('skin',.085,.115,.095,0,1.66,0,sk,10);
  [-1,1].forEach(function(s){cy('skin',.03,.026,.52,s*.22,1.18,0,sk,0,s*.16,6);sp('skin',.035,.035,.035,s*.185,1.45,0,cl,6);});
  if(kind===0){cy('cloth',.15,.42,.8,0,.62,0,0x7a3a4a,0,0,14);bx('cloth',.5,.06,.02,0,1.2,.1,0xd9a441);}
  else if(kind===1){/* מקבי: קסדה, גלימה, מגן */
    cy('brass',.1,.125,.12,0,1.76,0,0x9a7a3a,0,0,10);sp('brass',.12,.08,.12,0,1.82,0,0x9a7a3a,10);bx('cloth',.05,.2,.02,0,1.84,.1,0xb02a2a);
    bx('cloth',.5,.95,.03,0,1.0,-.12,0x7a1a1a,0,.08);cy('brass',.2,.2,.03,.3,1.15,.12,0x9a7a3a,Math.PI/2,0,14);cy('metal',.012,.012,1.5,-.34,.95,.05,0x4a3a28,0,0.05,6);co('metal',.03,.18,-.35,1.78,.05,0x9a9aa4,6);}
  else{/* מעיל וכובע ישנים */
    cy('cloth',.2,.3,.85,0,.75,0,0x3a3a3a,0,0,12);cy('cloth',.15,.15,.22,0,1.82,0,0x2a2a2a,0,0,10);cy('cloth',.24,.24,.025,0,1.73,0,0x2a2a2a,0,0,12);bx('cloth',.06,.4,.03,0,1.15,.14,0xd9a441);}
  pop();
}
function book(k,x,y,z,w,h,d,col,ry){bx('paper',w,h,d,x,y,z,col,ry);bx('cloth',w*.96,h*.12,d*1.02,x,y+h*.48,z,0xe8dcc0,ry);}
function shelfUnit(x,z,w,h,d,ry,rows,seed){
  push(x,0,z,ry||0);
  bx('dwood',.06,h,d,-w/2,h/2,0,0x3a2614);bx('dwood',.06,h,d,w/2,h/2,0,0x3a2614);bx('dwood',w,h,.03,0,h/2,-d/2+.015,0x2a1a0e);
  for(var r=0;r<=rows;r++){bx('wood',w,.04,d,0,r*(h-.04)/rows+.02,0,0x4a3018);}
  var cols=[0x6a1a1a,0x1d3a7a,0x2a4a2a,0x4a2a5a,0x7a5a2a,0x3a1f12,0x8a8068,0xa89870];
  for(r=0;r<rows;r++){var cx=-w/2+.1,rowH=(h-.04)/rows;
    while(cx<w/2-.15){var bw=.04+sr()*.05,bh=rowH*(.55+sr()*.35);if(sr()<.1){cx+=.12+sr()*.1;continue;}
      bx('paper',bw,bh,d*.7,cx+bw/2,r*rowH+.04+bh/2,0,cols[(sr()*8)|0],0,0,sr()<.07?.25:0);cx+=bw+.003;}}
  pop();
}

/* ---------- מצב ופתרונות ---------- */
var secretDoor=null,doorAng=0;
C.items.at_book=function(h){
  var u=h.userData,I=inv();
  if(I.at_secret){C.toast('📚 המדף כבר פתוח. המחבוא מחכה בפנים.');return;}
  if(u.good){I.at_secret=1;C.me.pts+=40;C.saveMe();C.refreshAll();C.sfx('ok');C.rebuildLocks();C.toast('📖 קליק! המדף נע על ציר נסתר, ומאחוריו חדר סודי. +40 נק׳');}
  else{C.sfx('bad');C.toast(u.msg);}
};
var DIAL=['נ','ג','ה','ש','פ'],dials=[],chestLid=null,chestOpen=0;
function drawDial(d){var c=d.ctx;c.fillStyle='#e8d8b0';c.fillRect(0,0,64,64);c.strokeStyle='#6a4a22';c.lineWidth=4;c.strokeRect(2,2,60,60);c.fillStyle='#2a1a0e';c.font='bold 44px Arial, sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(DIAL[d.i],32,36);d.tex.needsUpdate=true;}
C.items.at_dial=function(h){
  var I=inv();if(I.at_dreidel){C.toast('🔓 התיבה כבר פתוחה. הסביבונים מסתובבים בשמחה.');return;}
  var d=dials[h.userData.k];d.i=(d.i+1)%DIAL.length;drawDial(d);C.sfx('pick');
  if(dials[0].i===0&&dials[1].i===1&&dials[2].i===2&&dials[3].i===4){
    I.at_dreidel=1;C.me.pts+=60;C.saveMe();C.refreshAll();C.sfx('ok');C.toast('🎉 נ-ג-ה-פ! "נס גדול היה פה". המנעול נפתח וגלגלי השיניים מזהב נשפכים. +60 נק׳');}
};
C.items.at_treasure=function(h){
  var I=inv();if(I.at_treasure){C.toast('🪙 בתיבה נשאר רק אבק ועוד זכר לנס. כבר לקחתם את הגלגל.');return;}
  I.at_treasure=1;C.me.pts+=100;C.saveMe();C.refreshAll();C.sfx('ok');
  C.toast('🏺 תיבת המקבים! בפנים פך שמן קטן וחותם. +100 נק׳. לפי התלמוד נמצא פך אחד שהספיק ליום, והדליק שמונה.');
};
C.items.at_ladder=function(h){C.toast('🪜 סולם עץ ישן. הוא חורק, אבל מחזיק.');};

/* ---------- ריהוט: מדרגות, מחסן ---------- */
function furnishLanding(){
  rug(0,-38,1.5,3.2,0,'#5a1a22','#c9a24a');
  sign('עליית הגג 🏚️\nנא לא להעיר את האבק',1.3,.55,-2.0,2.62,-39.96,0,{fs:44});
  /* מתלה מעילים */
  push(-2.35,0,-36.55,.5);cy('dwood',.03,.04,1.7,0,.85,0,0x3a2614,0,0,8);cy('dwood',.22,.25,.05,0,.03,0,0x3a2614,0,0,10);
  for(var i=0;i<4;i++){var a=i*1.57;bx('brass',.2,.025,.025,Math.cos(a)*.1,1.62,Math.sin(a)*.1,0xb8903a,-a);}
  cy('cloth',.12,.2,.8,.18,1.1,0,0x4a3a2a,0,0,8);cy('cloth',.18,.18,.2,-.14,1.78,.0,0x2a2a2a,0,0,10);cy('cloth',.26,.26,.02,-.14,1.68,0,0x2a2a2a,0,0,12);pop();
  mannequin(2.2,-36.9,-.4,0);
  trunk(-2.1,-39.3,.3,.75,.45,.4,0x5a3a20,0x3a3a40);
  bx('wood',.45,.4,.35,-2.2,.2,-38.7,0x6a4a28);
  /* מעמד מטריות */
  cy('metal',.12,.1,.5,2.25,.25,-39.4,0x2a3a3a,0,0,10);cy('dwood',.01,.01,.9,2.22,.7,-39.4,0x2a1a0e,0,.12,5);cy('dwood',.01,.01,.85,2.3,.66,-39.45,0x2a1a0e,0,-.15,5);
  lantern(0,2.15,-38.2,.5);
  /* מזוזות קטנות לעולי הגג */
  decoy(2.2,1.0,-36.9,.5,['בובת תפירה 🧵 לובשת שמלה משנת 1952. היא ראתה דברים.','הבובה לא זזה. בטוח. כמעט בטוח.','בכיס השמלה: פתק "לא לשכוח לקנות סופגניות". הפתק בן 70.']);
  decoy(-2.35,1.1,-36.6,.5,['מתלה מעילים עם כובע של סבא 🎩. הוא אמר שזה כובע של דיפלומט. זה היה כובע של כדורגל.']);
  decoy(-2.1,.4,-39.3,.45,['תיבה קטנה: "אל תפתחו" 📦. פתחנו. יש בה כפתורים. רק כפתורים.']);
  web(-2.6,1.75,-36.1,.9,'z');web(2.6,2.4,-39.9,.8,'xz');
}
function web(x,y,z,s,k){
  /* קורי עכביש: מישור עם עיגול רשת בפינה */
  var ry=0,rz=0;
  if(k==='z'){ry=Math.PI/2;}else if(k==='xz'){ry=0;}
  geoAdd('web',new T.PlaneGeometry(s,s),x,y-s/2,z,0xffffff,0,ry,0);
}
function furnishStore(){
  /* רצפה/שטיח ישן */
  rug(-7.6,-40.4,3.4,2.4,.15,'#3a3a5a','#c9a24a');
  /* חלון תקרה מסנן אור: שולחן מכוסה */
  sheeted(-7.7,-40.0,1.6,.95,1.0,.1,0xcfc7b4);
  sheeted(-6.2,-39.6,.6,.8,.6,.5,0xc6bfae);sheeted(-9.2,-40.4,.6,.8,.6,-.3,0xc6bfae);
  /* ארון גדול מכוסה בסדין */
  sheeted(-11.1,-44.3,1.0,2.3,1.6,0,0xc9c2b0);sheeted(-10.5,-42.1,.9,1.2,1.2,.2,0xb8b09c);
  /* ערימות תיבות */
  trunk(-11.2,-40.6,Math.PI/2,1.25,.6,.55,0x5a3a20,0x3a3a40);trunk(-11.2,-40.6,Math.PI/2,.9,.5,.4,0x6a4020,0x4a4a50,.55+.3);
  trunk(-11.1,-39.0,Math.PI/2+.2,.9,.55,.5,0x3a4a5a,0x6a5a3a);
  trunk(-10.1,-45.1,0,1.0,.55,.5,0x6a3a2a,0x4a4a50);trunk(-10.1,-45.1,.1,.7,.45,.38,0x4a3a2a,0x3a3a40,.5+.3);
  /* גלוב ועגלת ילדים */
  push(-4.0,0,-45.0,0);cy('dwood',.18,.22,.04,0,.02,0,0x3a2614,0,0,10);cy('dwood',.02,.02,.9,0,.45,0,0x3a2614,0,0,6);tor('brass',.3,.015,0,1.15,0,0xb8903a,0,0,0.4);sp('paper',.26,.26,.26,0,1.15,0,0x4a7aa0,16);sp('paper',.1,.07,.1,.1,1.2,.2,0x5a8a40,8);sp('paper',.08,.1,.06,-.14,1.1,.17,0x8a9a50,8);pop();
  /* תינוקייה: עגלה */
  push(-5.2,0,-44.4,.3);bx('wood',.55,.3,.9,0,.5,0,0x8a6a4a);hcy('wood',.27,.9,0,.65,0,0x7a5a3a,Math.PI/2);[[-.3,-.3],[.3,-.3],[-.3,.3],[.3,.3]].forEach(function(p){cy('metal',.2,.2,.04,p[0],.2,p[1],0x2a2a2e,0,Math.PI/2,12);tor('metal',.2,.015,p[0],.2,p[1],0x2a2a2e,0,Math.PI/2,0);});bx('cloth',.5,.12,.8,0,.62,0,0xd8c8b0);pop();
  /* מראה עומדת */
  push(-9.3,0,-37.2,.15);bx('dwood',.9,1.6,.06,0,1.1,0,0x4a2e18);bx('dwood',.1,.5,.4,-.4,.25,0,0x4a2e18);bx('dwood',.1,.5,.4,.4,.25,0,0x4a2e18);
  canvasMirror();pop();
  /* צעצועים */
  rockingHorse(-4.6,-42.4,-.4);
  toyBox(-5.3,-37.2,.2);
  teddy(-4.1,.08,-40.5,.4);
  blocks(-5.8,-41.5);
  /* קופסאות חנוכה */
  [[-3.85,-45.15,.2],[-4.2,-45.2,0]].forEach(function(p,i){bx('paper',.55,.4,.4,p[0],.2,p[1],0x8a6a3a,p[2]);bx('paper',.5,.01,.35,p[0],.41,p[1],0xa8884a,p[2]);});
  var hb=sign('חנוכה 5712\n(שברירי: נרות!)',.5,.28,-4.15,.5,-44.93,0,{fs:30});hb.rotation.y=0;
  bx('paper',.5,.36,.4,-3.95,.58,-45.15,0x6a4a2a,.3);
  /* גלויות על קיר: פוסטר חנוכה ישן */
  canvasPlane(.9,1.2,-8.0,1.7,-45.95,0,0,256,340,function(c,w,h){var g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#1d2a5a');g.addColorStop(1,'#0a1030');c.fillStyle=g;c.fillRect(0,0,w,h);c.strokeStyle='#d9a441';c.lineWidth=6;c.strokeRect(8,8,w-16,h-16);c.fillStyle='#ffe9b0';c.textAlign='center';c.font='bold 40px Arial';c.fillText('חג אורים',w/2,62);for(var k=0;k<9;k++){c.fillStyle=k==4?'#ffd24a':'#ffb347';c.fillRect(30+k*22,170,8,40);c.fillStyle='#ff9a20';c.beginPath();c.arc(34+k*22,160,6,0,6.3);c.fill();}c.fillStyle='#8a6a3a';c.fillRect(24,215,w-48,10);c.font='24px Arial';c.fillStyle='#d8c8a0';c.fillText('תשי״ב · הוצאת "אור"',w/2,290);});
  /* תחתית: מעטפת גלי ענק מעל הארון */
  push(-11.1,2.3,-44.3,.3);co('cloth',.28,.55,0,.28,0,0x2a58b8,4,Math.PI,0);bx('cloth',.18,.18,.18,0,.62,0,0xd9a441);pop();
  garland(-11.6,2.5,-46,-3.4,2.3,-46,14,.18);
  /* מנורה תלויה + כלוב ציפור */
  lantern(-7.5,2.2,-41.2,.8);
  push(-5.6,2.1,-39.2,0);cy('metal',.008,.008,.8,0,.5,0,0x2a2a2e,0,0,4);tor('brass',.2,.01,0,.05,0,0xb8903a,Math.PI/2,0,0);tor('brass',.2,.01,0,.45,0,0xb8903a,Math.PI/2,0,0);
  for(var q=0;q<12;q++){var an=q/12*6.28;cy('brass',.004,.004,.4,Math.cos(an)*.2,.25,Math.sin(an)*.2,0xb8903a,0,0,3);}sp('brass',.2,.12,.2,0,.52,0,0xb8903a,10);pop();
  /* מכונת תפירה על שולחן */
  bx('wood',.9,.05,.5,-3.9,.74,-37.5,0x4a3018);cy('wood',.04,.04,.74,-4.3,.37,-37.35,0x4a3018,0,0,6);cy('wood',.04,.04,.74,-3.5,.37,-37.35,0x4a3018,0,0,6);cy('wood',.04,.04,.74,-4.3,.37,-37.65,0x4a3018,0,0,6);cy('wood',.04,.04,.74,-3.5,.37,-37.65,0x4a3018,0,0,6);
  bx('metal',.4,.14,.16,-3.95,.84,-37.5,0x1c1c20);tor('metal',.1,.01,-3.78,.9,-37.5,0x3a3a40,0,0,Math.PI*2);
  /* מדפי ספרים: דלת הסוד */
  bookshelfDoor();
  /* קורי עכביש */
  web(-11.95,3.1,-45.9,1.0,'z');web(-11.95,2.0,-36.1,.9,'z');web(-3.05,3.1,-45.9,.9,'z');web(-3.8,2.1,-36.1,.7,'z');
  /* חפצים לחיצים */
  decoy(-7.7,.8,-40.0,.85,['שולחן מכוסה בסדין 👻 יש לו ארבע רגליים וסוד אחד: אין שם רוח, רק אבק.','מתחת לסדין: מכונת כתיבה, שני נרות, וסוס מפוחלץ. כנראה.','כל סדין כאן עבר מסע ארוך מהסלון לעליית הגג, כמו סיפור גלות.']);
  decoy(-11.2,.7,-40.6,.7,['תיבה מרופדת ברזל 🧳 עליה מדבקה: "ירושלים → ניו יורק 1949". בפנים: מעילי חורף ופרחי נפטלין.','הנפטלין חזק מספיק להבריח גם את המתייוון.']);
  decoy(-11.1,1.2,-44.3,.9,['ארון בגדים ענק מכוסה 👗. מי שנכנס לשם לא תמיד יוצא לנרניה.','בתוך הארון: שמלות, תחפושות פורים, ותלבושת של "יהודה המקבי" לחג.']);
  decoy(-9.3,1.0,-37.2,.55,['מראה מעוותת 🪞 היא מראה אתכם בגרסה קצרה ורחבה. תתרגלו להשלים עם זה.','בבבואה שלכם יש אבק על הכתף. גם בעולם האמיתי.']);
  decoy(-4.6,.9,-42.4,.6,['סוס נדנדה 🐴 הוא רוכב בלי להתקדם סנטימטר: קורס הכנה לביורוקרטיה.']);
  decoy(-4.0,1.1,-45.0,.45,['גלובוס ישן 🌍 מציג מדינות שכבר לא קיימות. ועדיין אין עליו את חדר הבריחה שלנו.']);
  decoy(-4.0,.4,-45.15,.5,['ארגז "חנוכה 5712" 🕎 קישוטים, סביבונים, וחנוכייה שהפסיקה לעבוד בשנות השישים.','5712 הוא תשי״ב: 1951-52. מי שכתב את הארגז הקפיד על תאריך עברי. כל הכבוד.']);
  decoy(-5.2,.6,-44.4,.55,['עגלת תינוק מתקופת בן-גוריון 🍼 הגלגלים משמיעים קול "קריך". זה לא רמז, זו חלודה.']);
  decoy(-5.6,2.0,-39.2,.5,['כלוב ציפור ריק 🐦 הציפור עזבה לפני שנים לכיוון הלול. יש לה שם חברים.']);
  decoy(-4.0,.9,-37.5,.5,['מכונת תפירה "זינגר" 🧵 דוושה, גלגל, ומחט. אבא פעם תפר איתה ציצית.']);
}
function canvasMirror(){
  var t=C.canvasTex(128,256,function(c,w,h){var g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,'#5a6a7a');g.addColorStop(.5,'#8a9aaa');g.addColorStop(1,'#4a5a6a');c.fillStyle=g;c.fillRect(0,0,w,h);c.strokeStyle='rgba(255,255,255,.7)';c.lineWidth=2;c.beginPath();c.moveTo(20,10);c.lineTo(60,90);c.lineTo(40,160);c.lineTo(80,250);c.stroke();c.beginPath();c.moveTo(60,90);c.lineTo(110,70);c.stroke();for(var i=0;i<300;i++){c.fillStyle='rgba(0,0,0,'+Math.random()*.2+')';c.fillRect(Math.random()*w,Math.random()*h,2,2);}});
  var m=new T.Mesh(new T.PlaneGeometry(.72,1.38),new T.MeshStandardMaterial({map:t,roughness:.15,metalness:.6}));m.position.set(0,1.1,.04);
  /* מכיוון שהחפץ במחסנית, מחשבים מיקום עולמי */
  var mm=CMs[CMs.length-1];m.applyMatrix4(mm);AT.add(m);
}
function rockingHorse(x,z,ry){
  push(x,0,z,ry);
  var wh=0xc9b894;
  sp('wood',.4,.2,.16,0,.62,0,wh,12);sp('wood',.12,.12,.13,.42,.93,0,wh,10);sp('wood',.17,.1,.1,.55,.96,0,wh,10);
  cy('wood',.07,.1,.35,.33,.78,0,wh,0,-0.7,8);
  cy('cloth',.012,.04,.4,-.4,.7,0,0x3a2a1a,0,.8,5);
  [[.22,.12],[.22,-.12],[-.22,.12],[-.22,-.12]].forEach(function(l){cy('wood',.03,.025,.5,l[0],.3,l[1],wh,0,0,6);});
  [.14,-.14].forEach(function(zz){tor('wood',.55,.025,0,.58,zz,0x7a5a30,0,0,-Math.PI*.86,Math.PI*.72);});
  bx('cloth',.28,.04,.2,0,.78,0,0x7a1a1a);cy('metal',.01,.01,.3,.5,.83,.0,0x2a2a2e,0,0,4);
  sp('paper',.015,.015,.015,.5,.99,.06,0x1a1a1a,5);sp('paper',.015,.015,.015,.5,.99,-.06,0x1a1a1a,5);
  pop();
}
function toyBox(x,z,ry){push(x,0,z,ry);bx('wood',.9,.5,.5,0,.25,0,0x3a5a8a);bx('wood',.94,.05,.54,0,.52,0,0x2a4a7a);
  /* צעצועים מציצים החוצה */
  sp('fur',.1,.1,.1,-.1,.62,.05,0xc99a5a,8);sp('fur',.05,.05,.05,-.15,.74,.05,0xc99a5a,6);cy('wood',.02,.02,.3,.2,.7,0,0xd9a441,0,.4,6);
  for(var i=0;i<3;i++)bx('wood',.12,.12,.12,.25-i*.18,.58+i*.03,-.12,[0xb82a2a,0x2a58b8,0xd9a441][i],i);pop();
  /* חיילי עץ */
  for(var k=0;k<5;k++){cy('wood',.025,.025,.14,x+.5+k*.05,.07,z+.5,[0xb82a2a,0x2a58b8][k%2],0,0,6);sp('skin',.025,.025,.025,x+.5+k*.05,.17,z+.5,0xe0c8a0,6);}
}
function teddy(x,y,z,ry){push(x,y,z,ry);sp('fur',.14,.15,.11,0,.15,0,0x9a6a3a,10);sp('fur',.1,.1,.09,0,.38,0,0x9a6a3a,10);sp('fur',.04,.04,.03,-.08,.46,0,0x9a6a3a,6);sp('fur',.04,.04,.03,.08,.46,0,0x9a6a3a,6);sp('fur',.045,.04,.03,0,.36,.08,0xc9a070,6);[-1,1].forEach(function(s){sp('fur',.045,.09,.045,s*.16,.2,.03,0x9a6a3a,6);sp('fur',.05,.07,.06,s*.09,.04,.06,0x9a6a3a,6);});sp('paper',.012,.012,.012,-.035,.4,.08,0x111111,5);sp('paper',.012,.012,.012,.035,.4,.08,0x111111,5);pop();}
function blocks(x,z){var cc=[0xb82a2a,0x2a58b8,0xd9a441,0x2a8a4a];for(var i=0;i<6;i++){var ox=(i%3)*.17-.17,oy=(i/3|0)*.16;bx('wood',.15,.15,.15,x+ox,.075+oy,z+(i%2)*.04,cc[i%4],i*.5);}
  cy('wood',.04,.04,.01,x+.4,.01,z+.3,0xd9a441,0,0,8);
  /* רכבת עץ */
  for(var k=0;k<4;k++){bx('wood',.18,.1,.1,x-.8-k*.22,.06,z+.5,[0xb82a2a,0x2a58b8,0x2a8a4a,0xd9a441][k]);cy('metal',.025,.025,.02,x-.8-k*.22-.06,.025,z+.56,0x2a2a2e,Math.PI/2,0,8);cy('metal',.025,.025,.02,x-.8-k*.22+.06,.025,z+.56,0x2a2a2e,Math.PI/2,0,8);}}
function bookshelfDoor(){
  /* דלת המדפים: קבוצה אמיתית כדי שתיפתח על ציר */
  secretDoor=new T.Group();secretDoor.position.set(-8.15,0,-45.88);AT.add(secretDoor);
  var wood=new T.MeshStandardMaterial({color:0x4a2e18,roughness:.75,side:T.DoubleSide}),dk=new T.MeshStandardMaterial({color:0x2a1a0e,roughness:.9,side:T.DoubleSide});
  function B(w,h,d,x,y,z,m){var o=new T.Mesh(new T.BoxGeometry(w,h,d),m||wood);o.position.set(x,y,z);secretDoor.add(o);return o;}
  B(1.3,2.3,.06,.65,1.15,-.08,dk);B(.07,2.3,.3,.035,1.15,0);B(.07,2.3,.3,1.265,1.15,0);B(1.3,.08,.3,.65,2.26,0);
  for(var r=0;r<=5;r++)B(1.2,.04,.28,.65,r*.43+.04,0);
  var cols=[0x6a1a1a,0x1d3a7a,0x2a4a2a,0x4a2a5a,0x7a5a2a,0x3a1f12,0x8a8068,0xa89870];
  var tt=[['ספר דניאל','אלה מקומות גדולים: דניאל אכן מתרחש בתקופה אחרת. לא כאן.'],['מגילת אסתר','פורים, לא חנוכה. קוראים אותה בפורים, ומרעישים ברעשן.'],['ספר יהודית','סיפור על גיבורה יהודית. מקשרים אותו לחנוכה במסורות מסוימות, אך הוא לא פותח דלתות.'],['חשמונאים א׳','good'],['תפילות ימי החול','סידור מצוין, אבל לא פותח שום דבר מלבד לב.']];
  /* מדף עליון: ספרים שוכבים עם שדרות קריאות */
  tt.forEach(function(b,i){
    var y=1.2+i*.15,w=.95+((i*37)%5)*.012,col=cols[(i*3+1)%8];
    var cvs=C.canvasTex(256,40,function(c,cw,ch){c.fillStyle='#'+('000000'+col.toString(16)).slice(-6);c.fillRect(0,0,cw,ch);c.fillStyle='rgba(0,0,0,.28)';c.fillRect(0,0,cw,3);c.fillRect(0,ch-3,cw,3);c.fillStyle='#e8d29a';c.fillRect(8,4,4,ch-8);c.fillRect(cw-12,4,4,ch-8);c.textAlign='center';c.textBaseline='middle';var fs=fitText(c,b[0],cw-50,26);c.font='bold '+fs+'px Arial, sans-serif';c.fillText(b[0],cw/2,ch/2);});
    var o=B(w,.125,.26,.65+((i%2)*.04-.02),y+.06,.05,new T.MeshStandardMaterial({color:0xdcd0b0,roughness:.9}));
    var sp2=new T.Mesh(new T.PlaneGeometry(w*.98,.12),new T.MeshStandardMaterial({map:cvs,roughness:.8,side:T.DoubleSide}));sp2.position.set(0,0,.131);o.add(sp2);
  });
  B(.35,.3,.22,.35,.18,.04,new T.MeshStandardMaterial({color:0x3a1f12,roughness:.8}));B(.3,.22,.2,.95,.14,.04,new T.MeshStandardMaterial({color:0x2a3a4a,roughness:.8}));
  /* ספרים עומדים בשורה תחתונה */
  var xs=.1;for(var q=0;q<8;q++){var bw=.05+((q*53)%5)*.012;B(bw,.3+((q*17)%4)*.03,.2,.15+q*.14,.55+.32+.06,.02,new T.MeshStandardMaterial({color:cols[q%8],roughness:.8}));}
  /* ספרי העמידה בקומה 3-4 */
  for(var q2=0;q2<8;q2++){var bw2=.05+((q2*31)%5)*.012;B(bw2,.32+((q2*13)%4)*.03,.2,.15+q2*.14,1.98+.18,.02,new T.MeshStandardMaterial({color:cols[(q2+3)%8],roughness:.8}));}
  /* אזורי לחיצה על הספרים */
  tt.forEach(function(b,i){var y=1.2+i*.15+.06;var hh=hit('at_book',-8.15+.65,y,-45.6,.075);bookHits.push(hh);hh.userData.good=b[1]==='good';hh.userData.msg=b[1];hh.userData.k=i;});
  decoy(-7.5,.4,-45.7,.4,['מתחת למדפים: אבק בגובה שלושה מילימטרים. המדפים האלה לא נוקו מאז הקמת המדינה.']);
}

C.items.at_chest=function(h){
  var I=inv();
  if(!I.at_dreidel){C.sfx('bad');C.toast('🔒 מנעול סביבונים. ארבע אותיות: "נס גדול היה ___" (כפי שאומרים בארץ ישראל). הקישו על האותיות שעל הלוח.');return;}
  C.toast('🪙 בתיבה: מטבעות שוקולד ישנים, סביבון עץ אחד, ופתק: "המשחק האמיתי הוא לעשות אור". מתוק ומרגש.');
};
function brickBox(w,h,d,x,y,z){
  var t=tBrick.clone();t.needsUpdate=true;t.repeat.set(Math.max(1,Math.max(w,d)*1.3),Math.max(1,h*1.3));
  var m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshStandardMaterial({map:t,roughness:.95,color:0xcccccc}));m.position.set(x,y,z);AT.add(m);return m;
}
function dreidelHang(x,y,z,col,len){
  cy('cloth',.004,.004,len,x,y+len/2+.15,z,0x7a6a50,0,0,3);
  bx('wood',.14,.14,.14,x,y+.1,z,col,.5);co('wood',.1,.16,x,y-.07,z,col,4,Math.PI,0);cy('wood',.012,.012,.1,x,y+.22,z,0xd9a441,0,0,5);
  bx('paper',.1,.1,.002,x,y+.1,z+.071,0xf4ecd0);
}
function furnishMain(){
  rug(0,-43,1.7,5.0,0,'#6a1a1a','#d9a441');
  /* שולחן עגול + חנוכייה גדולה */
  push(0,0,-43.4,0);
  cy('wood',.6,.6,.05,0,.78,0,0x4a2e18,0,0,20);cy('wood',.09,.12,.76,0,.38,0,0x3a2410,0,0,10);cy('wood',.35,.4,.05,0,.04,0,0x3a2410,0,0,14);
  bx('cloth',1.1,.01,.5,0,.81,0,0xe8e0c8,.3);
  /* חנוכייה בת 9 */
  bx('brass',.9,.06,.14,0,.87,0,0xc9a24a);bx('brass',.5,.05,.2,0,.84,0,0xb8903a);cy('brass',.025,.04,.18,0,.97,0,0xc9a24a,0,0,8);
  for(var k=0;k<9;k++){var xx=(k-4)*.1,hh=k===4?.32:.06;if(k===4){cy('brass',.012,.012,.2,xx,.98,0,0xc9a24a,0,0,6);}
    cy('brass',.025,.015,.04,xx,.92,0,0xc9a24a,0,0,8);cy('paper',.011,.011,.08,xx,.99+(k===4?.14:0),0,k===4?0xf0e6c8:0xe9d9a8,0,0,6);flame(xx,1.09+(k===4?.14:0),0,1.1);}
  /* פך שמן, סביבונים עליו */
  cy('brass',.07,.05,.12,.4,.88,.1,0xb8903a,0,0,10);cy('brass',.025,.03,.06,.4,.97,.1,0xb8903a,0,0,8);
  bx('wood',.07,.07,.07,-.38,.86,.1,0x2a58b8,.5);co('wood',.05,.07,-.38,.8,.1,0x2a58b8,4,Math.PI,0);
  pop();
  /* נברשת גלגל עגלה */
  push(0,0,-44.6,0);
  cy('metal',.006,.006,.95,0,3.55,0,0x222222,0,0,4);tor('metal',.5,.025,0,3.05,0,0x2a2a2e,Math.PI/2,0,0);tor('metal',.18,.012,0,3.05,0,0x2a2a2e,Math.PI/2,0,0);
  bx('metal',1.0,.02,.02,0,3.05,0,0x2a2a2e);bx('metal',.02,.02,1.0,0,3.05,0,0x2a2a2e);
  for(var q=0;q<8;q++){var an=q/8*Math.PI*2,px=Math.cos(an)*.5,pz=Math.sin(an)*.5;cy('paper',.014,.016,.12,px,3.14,pz,0xf0e6c8,0,0,6);flame(px,3.26,pz,1.2);}
  pop();
  /* תיבת סביבונים + לוח האותיות על הקיר המערבי */
  push(-2.2,0,-43.3,Math.PI/2);
  bx('wood',1.0,.5,.55,0,.25,0,0x4a2a14);bx('metal',1.02,.04,.57,0,.1,0,0x4a4a50);bx('metal',1.02,.04,.57,0,.4,0,0x4a4a50);bx('brass',.2,.14,.04,0,.38,.29,0xc9a24a);
  bx('wood',.12,.5,.57,-.43,.25,0,0x3a1f10);bx('wood',.12,.5,.57,.43,.25,0,0x3a1f10);
  pop();
  chestLid=new T.Group();chestLid.position.set(-2.475,.5,-43.3);AT.add(chestLid);
  var lm=new T.Mesh(new T.CylinderGeometry(.275,.275,1.0,16,1,false,Math.PI/2,Math.PI),new T.MeshStandardMaterial({color:0x5a3418,roughness:.7,side:T.DoubleSide}));lm.rotation.x=Math.PI/2;lm.position.set(.275,0,0);chestLid.add(lm);
  var lid2=new T.Mesh(new T.BoxGeometry(.05,.04,1.02),new T.MeshStandardMaterial({color:0x4a4a50,metalness:.7,roughness:.4}));lid2.position.set(.275,.275,0);chestLid.add(lid2);
  var coins=new T.Group();coins.visible=false;AT.add(coins);
  for(var ci=0;ci<18;ci++){var cn=new T.Mesh(new T.CylinderGeometry(.04,.04,.012,10),new T.MeshStandardMaterial({color:0xd9a441,metalness:.8,roughness:.3}));cn.position.set(-2.2+rnd(-.1,.1)+.12,.52+rnd(0,.06),-43.3+rnd(-.38,.38));cn.rotation.set(rnd(0,1),rnd(0,3),rnd(0,1));coins.add(cn);}
  var cg=new T.Sprite(new T.SpriteMaterial({map:haloTexM,blending:T.AdditiveBlending,transparent:true,depthWrite:false,opacity:.8}));cg.scale.set(1.2,.8,1);cg.position.set(-2.0,.65,-43.3);coins.add(cg);
  var chestP=0;
  ANIMS.push(function(){var tg=(C.me&&C.me.inv&&C.me.inv.at_dreidel)?1:0;chestP+=(tg-chestP)*.05;chestLid.rotation.z=chestP*1.75;coins.visible=chestP>.4;});
  /* לוח המנעול */
  bx('dwood',1.55,.65,.06,-2.96,1.45,-43.3,0x2a1a0e,Math.PI/2);bx('wood',1.62,.05,.1,-2.93,1.8,-43.3,0x4a3018,Math.PI/2);bx('wood',1.62,.05,.1,-2.93,1.1,-43.3,0x4a3018,Math.PI/2);
  sign('נס גדול היה ____\n(בארץ ישראל)',1.3,.42,-2.9,2.05,-43.3,Math.PI/2,{fs:44});
  dials=[];var init=[4,3,2,1];
  for(var d=0;d<4;d++){
    var cv=document.createElement('canvas');cv.width=64;cv.height=64;var o={ctx:cv.getContext('2d'),i:init[d],tex:new T.CanvasTexture(cv)};o.tex.encoding=T.sRGBEncoding;dials.push(o);drawDial(o);
    var pm=new T.Mesh(new T.PlaneGeometry(.25,.25),new T.MeshStandardMaterial({map:o.tex,roughness:.7,emissive:0x331a08,emissiveMap:o.tex,emissiveIntensity:.5}));
    pm.position.set(-2.92,1.45,-43.75+d*.3);pm.rotation.y=Math.PI/2;AT.add(pm);
    var hh=hit('at_dial',-2.8,1.45,-43.75+d*.3,.15);hh.userData.k=d;
  }
  var ch=hit('at_chest',-2.3,.6,-43.3,.55);
  /* מגדל תיבות חנוכה + מנקודת ישיבה */
  [[2.2,-45.2],[2.35,-44.6],[2.15,-44.65]].forEach(function(p,i){bx('paper',.5,.42,.4,p[0],.21+(i===2?.42:0),p[1],[0x8a6a3a,0x7a5a2a,0x9a7a4a][i],i*.3);});
  sign('חג אורים\nשברירי!',.46,.28,2.15,.63,-44.43,0,{fs:32});
  mannequin(2.2,-41.2,-.9,1);
  candelabra(-2.15,-41.2);candelabra(2.2,-45.5);
  garland(-2.9,2.4,-41.4,2.9,2.4,-41.4,12,.2);garland(-2.9,3.0,-45.2,2.9,3.0,-45.2,12,.25);
  [[-1.4,3.25,-41.9,0x2a58b8,.5],[-.5,3.3,-44.9,0xd9a441,.8],[1.3,3.3,-43.2,0xb82a58,.6],[.6,3.3,-42.1,0x2a8a4a,.4],[-1.8,3.5,-44.0,0xf0f0f4,.7]].forEach(function(p){dreidelHang(p[0],p[1]-p[4],p[2],p[3],p[4]);});
  /* באנר */
  canvasPlane(.7,1.5,-1.9,1.9,-45.97,0,0,128,300,function(c,w,h){c.fillStyle='#1c3a8a';c.fillRect(0,0,w,h);c.fillStyle='#d9a441';c.fillRect(0,0,w,10);c.fillRect(0,h-14,w,14);c.beginPath();c.moveTo(0,h-14);c.lineTo(w/2,h-50);c.lineTo(w,h-14);c.fill();c.fillStyle='#f4ecd0';c.font='bold 38px Arial';c.textAlign='center';c.fillText('נר',w/2,80);c.fillText('ראשון',w/2,126);c.fillText('של',w/2,172);c.fillText('חנוכה',w/2,218);});
  canvasPlane(.7,1.5,1.9,1.9,-45.97,0,0,128,300,function(c,w,h){c.fillStyle='#e8e4d8';c.fillRect(0,0,w,h);c.fillStyle='#1c3a8a';c.fillRect(0,0,w,10);c.fillRect(0,h-14,w,14);c.fillStyle='#1c3a8a';c.font='bold 38px Arial';c.textAlign='center';c.fillText('חג',w/2,90);c.fillText('אורים',w/2,140);c.fillText('שמח',w/2,190);c.font='60px Arial';c.fillText('🕎',w/2,262);});
  web(-2.95,3.1,-45.9,.9,'z');web(2.95,3.0,-40.1,.8,'z');web(2.7,3.4,-45.95,.9,'x');
  decoy(0,1.1,-43.4,.65,['חנוכייה 🕎 בת תשעה קנים: שמונה לימי הנס ועוד "שמש" שמדליקים בו את האחרים.','מנורת המקדש הייתה בת שבעה קנים. לכן חנוכייה היא כלי נפרד: לא עושים "מנורה" זהה בדיוק למקדש.','בית הלל: מוסיפים נר בכל לילה. בית שמאי: מתחילים בשמונה ומורידים. ההלכה נפסקה כבית הלל.','הנר החדש מניחים בצד ימין, אבל מדליקים אותו ראשון, ואז ממשיכים שמאלה. כן, גם אנחנו מתבלבלים.']);
  decoy(0,3.1,-44.6,.6,['נברשת מגלגל עגלה 🎡 ארבעה אלפים נרות ביום חג. בערך. אנחנו סתם מגזימים.']);
  decoy(2.2,.7,-44.9,.6,['ארגזי קישוטים 📦 סביבונים, נרות שעווה וצמר גפן ליצירת שלג. חנוכה בישראל לא מושלג, אבל מי שלומד באירופה זוכר.']);
  decoy(2.2,1.0,-41.2,.5,['בובת "יהודה המקבי" ⚔️ עם קסדה ברונזה. לפי המסורת הוא ניצח צבא גדול בעזרת תושייה ומעט אנשים. הבובה רק מחזיקה חנית.','יהודה המקבי, בנו של מתתיהו הכהן ממודיעין, הוביל את המרד נגד השלטון הסלווקי. ב-164 לפנה״ס חנך מחדש את בית המקדש: כאן מגיע השם "חנוכה", כלומר חנוכת בית.']);
  decoy(-2.15,1.0,-41.2,.45,['פמוט עומד ברזל 🕯️ שנועד לשבת. במקור הוא היה אמור להדליק אור, אבל התרגל לעמוד בפינה.']);
  decoy(-1.9,1.9,-45.9,.5,['באנר: "נר ראשון של חנוכה" 🪧 נר אחד בלבד, ועדיין שמחים. כך זה נעשה.']);
  decoy(1.9,1.9,-45.9,.5,['באנר: "חג אורים שמח" 🕎 חנוכה נקרא גם חג האורים. יש שיגידו: חג הסופגניות.']);
}
function candelabra(x,z){push(x,0,z,0);cy('metal',.2,.22,.04,0,.02,0,0x2a2a2e,0,0,10);cy('metal',.025,.03,1.3,0,.7,0,0x2a2a2e,0,0,8);tor('metal',.18,.012,0,1.4,0,0x2a2a2e,Math.PI/2,0,0);for(var i=0;i<5;i++){var a=i/5*6.28,px=Math.cos(a)*.18,pz=Math.sin(a)*.18;cy('brass',.025,.02,.03,px,1.4,pz,0xb8903a,0,0,8);candle(px,1.42,pz,.18);}pop();}

function furnishGenizah(){
  rug(7.5,-39.2,2.8,2.0,.1,'#2a3a5a','#c9a24a');
  /* גומחה מזרחית: מדפי גניזה */
  shelfUnit(11.55,-40.05,2.5,2.4,.5,-Math.PI/2,5);
  /* מדפי הצד */
  shelfUnit(5.0,-41.7,2.6,2.2,.4,0,4);shelfUnit(10.2,-41.7,2.6,2.2,.4,0,4);
  /* גלילי קלף ודפים מוערמים */
  push(11.4,0,-40.0,0);for(var i=0;i<7;i++){cy('paper',.04,.04,.45,.15+(i%4)*.03,2.45,-1.0+i*.3,0xe8dcb4,Math.PI/2,0,8);cy('wood',.012,.012,.5,.15+(i%4)*.03,2.45,-1.0+i*.3,0x7a5a30,Math.PI/2,0,5);}pop();
  /* לוח גניזה מעל המדף */
  sign('הגניזה\nגנוזים כאן דפים בלויים',1.7,.5,11.93,2.72,-40.05,-Math.PI/2,{fs:44});
  /* שולחן קריאה (שטנדר) ופנס שמן */
  push(7.5,0,-39.85,0);
  bx('dwood',.9,.04,.04,0,.03,.0,0x3a2614);bx('wood',.06,1.0,.5,-.4,.5,0,0x4a3018);bx('wood',.06,1.0,.5,.4,.5,0,0x4a3018);bx('wood',.86,.04,.5,0,.6,0,0x4a3018);
  bx('wood',.9,.05,.3,0,1.01,-.0,0x5a3a1c,0,-.5);bx('wood',.9,.04,.06,0,.94,.14,0x5a3a1c);
  bx('paper',.36,.02,.28,-.19,1.075,-.01,0xe8dcb4,0,-.5);bx('paper',.36,.02,.28,.19,1.075,-.01,0xe0d4a8,0,-.5);bx('wood',.04,.03,.3,0,1.07,-.01,0x4a2a14,0,-.5);
  pop();
  /* כסא קריאה ושרפרף */
  push(7.5,0,-38.3,Math.PI);cy('wood',.2,.22,.04,0,.45,0,0x5a3a1c,0,0,12);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(q){cy('wood',.02,.025,.45,q[0]*.14,.22,q[1]*.14,0x3a2410,0,0,6);});pop();
  /* צנצנות חרס גדולות */
  [[10.0,-41.1,.3],[9.6,-41.4,.22],[4.0,-36.8,.28]].forEach(function(p){cy('stone',p[2]*.55,p[2],p[2]*2.4,p[0],p[2]*1.2,p[1],0x9a6a44,0,0,12);cy('stone',p[2]*.4,p[2]*.5,p[2]*.5,p[0],p[2]*2.6,p[1],0x8a5a38,0,0,10);tor('stone',p[2]*.5,.015,p[0],p[2]*2.85,p[1],0x8a5a38,Math.PI/2,0,0);});
  /* שקי גניזה, ערימות דפים על הרצפה */
  for(var j=0;j<14;j++){bx('paper',.28,.012,.2,6.0+sr()*3.5,.015+j*.002,-37.0-sr()*1.5,0xe8dcb4,sr()*3);}
  [[4.1,-40.3],[4.6,-40.7],[10.8,-37.6]].forEach(function(p,i){sp('cloth',.28,.24,.22,p[0],.2,p[1],0x9a8a6a,10);bx('cloth',.12,.05,.1,p[0],.42,p[1],0x7a6a4a);});
  for(var b=0;b<9;b++){book('b',8.6+(b%3)*.22,.05+Math.floor(b/3)*.1,-36.75-(b%2)*.04,.26,.08,.36,[0x6a1a1a,0x1d3a7a,0x2a4a2a][b%3],b*.15);}
  /* שולחן כתיבה */
  push(5.0,0,-36.8,0);bx('wood',1.3,.05,.6,0,.78,0,0x4a2e18);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(q){cy('wood',.03,.035,.78,q[0]*.58,.39,q[1]*.25,0x3a2410,0,0,6);});
  bx('paper',.4,.01,.3,-.2,.81,0,0xeadcb2,.1);cy('metal',.03,.035,.07,.35,.85,.05,0x2a2a2e,0,0,8);bx('paper',.015,.2,.015,.38,.95,.06,0xe8e0c8,0,0,-.6);
  pop();
  lantern(7.5,2.05,-39.5,.9);
  web(11.95,3.05,-41.9,1.0,'z');web(3.05,3.1,-36.1,.9,'z');web(6.2,3.2,-41.95,.9,'x');web(11.9,2.2,-36.1,.7,'z');
  /* לוח הסבר: הגניזה */
  canvasPlane(1.25,1.0,3.42,1.6,-40.4,Math.PI/2,0,640,512,function(c,w,h){
    c.fillStyle='#e8dcb2';c.fillRect(0,0,w,h);
    for(var i=0;i<14;i++){c.fillStyle='rgba(120,90,40,'+Math.random()*.12+')';c.beginPath();c.ellipse(Math.random()*w,Math.random()*h,60,30,Math.random()*3,0,6.3);c.fill();}
    c.strokeStyle='#5a3418';c.lineWidth=10;c.strokeRect(5,5,w-10,h-10);
    c.fillStyle='#4a1a1a';c.direction='rtl';c.textAlign='right';c.font='bold 40px Arial';c.fillText('מה זו "גניזה"?',w-34,62);
    c.fillStyle='#2a1a0e';c.font='27px Arial';
    ['כתבי קודש בלויים לא זורקים לפח.','מניחים אותם במקום מוצנע, או קוברים בכבוד.','בגניזת בית הכנסת בפוסטאט (קהיר העתיקה)','נשמרו מאות אלפי קטעים מכ-1000 שנה:','מכתבי אהבה, חשבונות, שיעורי בית,','ואפילו דף עתיק מ"בן סירא" בעברית.','הם סיפרו לנו איך חיו יהודים בימי הביניים.','נ.ב. גם עיתון שבת עם פסוק לא עף לפח 😉'].forEach(function(l,k){c.fillText(l,w-34,118+k*44);});
  },.15);
  decoy(3.5,1.6,-40.4,.7,['📜 גניזה: מנהג יהודי לא לזרוק דפים עם שם ה׳ או קטעי קודש. כשהם בלים: מניחים בחדר מיוחד או קוברים בכבוד.','📜 בגניזה הקהירית (בית הכנסת בן-עזרא בפוסטאט) נשמרו מאות אלפי קטעים ממשך כאלף שנה.','📜 בשנות ה-90 של המאה ה-19 החוקר סולומון שכטר הביא חלק גדול מהם לקיימברידג׳. הוא מצא שם מכתבי מסחר, חוזי נישואין ושיעורי בית.','📜 בין הדפים נמצאו גם קטעי "בן סירא" בעברית. הספר היה ידוע בעיקר מתרגומים. גם דבר שאבד, לפעמים מחכה במחסן.','📜 טיפ מהגניזה: לפני שזורקים עיתון, בודקים אם יש בו פסוק 😉']);
  decoy(7.5,1.1,-39.85,.65,['הספר על העמוד פתוח בעמוד כתוב ביד 📖 האותיות מסולסלות. חצי מהעמוד חלוד מדמעות של לומדים.','על הדף: "ספר החשמונאים הראשון נכתב במקור בעברית אבל שרד רק בתרגום ליווני. מי שמוצא אותו, פותח." מישהו הדגיש בעיפרון: "מדף! מדף!"','זהירות: בשטנדר שלנו חתולים ישנים בלילה.']);
  decoy(11.4,1.2,-39.0,.9,['מדף הגניזה 🗄️ כאן שוכנים דפים עם שמות קדושים. מי שנוגע בהם שוטף ידיים לפני כן (לפחות במחשבה).','מכל המדפים שיש בטירה, זה היחיד שאף אחד לא ינקה בשבת.']);
  decoy(4.0,.6,-36.8,.5,['כד חרס עתיק 🏺 הגניזה הקהירית נמצאה בעליית גג של בית כנסת. היה צריך סולם ואומץ. ואבק.']);
  decoy(5.0,.9,-36.8,.7,['שולחן הכתיבה ✒️ נוצת אווז, קסת דיו וצלחת חול (במקום נייר סופג). הטכנולוגיה של פעם: חול על דיו.']);
  decoy(10.0,.7,-41.2,.45,['עוד כד חרס 🏺 שימש לשמירת מטבעות, שמן ופעם גם פתקי תפילה.']);
  decoy(4.4,.35,-40.5,.5,['שקי גניזה 🧺 מלאים בדפים שמחכים לקבורה בכבוד. בשבילם, הפרישה היא מנוחה נכונה.']);
}

function furnishObs(){
  /* חלון עגול בקיר המזרחי */
  push(11.96,2.55,-44,-Math.PI/2);
  tor('brass',.88,.05,0,0,0,0xb8903a,0,0,0);tor('brass',.8,.02,0,0,0,0x6a5028,0,0,0);
  bx('brass',1.6,.04,.04,0,0,.0,0x8a6a30);bx('brass',.04,1.6,.04,0,0,0,0x8a6a30);
  for(var k=0;k<8;k++){var an=k/8*6.28;bx('brass',.12,.12,.06,Math.cos(an)*.88,Math.sin(an)*.88,0,0xc9a24a,0,0,an);}
  pop();
  geoAdd('glow',new T.CircleGeometry(.82,28),11.93,2.55,-44,0x0a1230,0,-Math.PI/2,0);
  var wl=new T.Mesh(new T.CircleGeometry(.84,28),new T.MeshBasicMaterial({color:0x7a9aff,transparent:true,opacity:.08,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide}));wl.position.set(11.9,2.55,-44);wl.rotation.y=-Math.PI/2;AT.add(wl);
  /* כתם אור ירח על הרצפה מהחלון */
  var pa=new T.Mesh(new T.PlaneGeometry(2.2,1.9),new T.MeshBasicMaterial({map:glowTex(170,195,255,64),blending:T.AdditiveBlending,transparent:true,depthWrite:false,opacity:.5}));pa.rotation.x=-Math.PI/2;pa.position.set(10.2,0.03,-44.3);AT.add(pa);BEAMS.push(pa);
  var pb=new T.Mesh(new T.PlaneGeometry(2.0,1.9),new T.MeshBasicMaterial({map:beamTex(),blending:T.AdditiveBlending,transparent:true,depthWrite:false,opacity:.3,side:T.DoubleSide}));pb.position.set(11.0,1.4,-44);pb.rotation.set(0,Math.PI/2,0);pb.rotation.x=0;pb.rotation.z=1.0;AT.add(pb);BEAMS.push(pb);
  /* טלסקופ על חצובה */
  push(10.0,0,-44.2,0);
  [0,2.09,4.18].forEach(function(a){var lx=Math.cos(a)*.35,lz=Math.sin(a)*.35;cy('wood',.02,.012,1.25,lx*.5,.62,lz*.5,0x4a2e18,lz*.25,-lx*.25,6);});
  cy('brass',.07,.06,.1,0,1.18,0,0xb8903a,0,0,10);
  var ta=.45;cy('brass',.07,.09,1.5,Math.sin(ta)*.75+.0,1.2+Math.cos(ta)*.75,0,0xc9a24a,0,-ta,12);cy('metal',.095,.095,.06,Math.sin(ta)*1.5,1.2+Math.cos(ta)*1.5,0,0x2a2a2e,0,-ta,12);cy('brass',.025,.025,.2,-Math.sin(ta)*.1,1.2-Math.cos(ta)*.1+0.05,0,0x6a5028,0,-ta,6);
  cy('metal',.012,.012,.3,.1,1.08,0,0x2a2a2e,0,.7,5);sp('metal',.04,.04,.04,.2,1.0,0,0x2a2a2e,6);
  pop();
  /* שולחן מצפה עם מפות, אסטרולב וכדור ארמילרי */
  push(7.0,0,-45.0,0);bx('wood',1.8,.06,.7,0,.8,0,0x4a2e18);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(q){cy('wood',.04,.05,.8,q[0]*.82,.4,q[1]*.3,0x3a2410,0,0,6);});
  bx('paper',.7,.012,.5,-.4,.84,0,0xe8dcb4,.1);bx('paper',.5,.012,.4,-.2,.852,.05,0xd8ccA0,-.3);
  tor('brass',.14,.012,.35,.96,.05,0xc9a24a,0,0,0);tor('brass',.14,.012,.35,.96,.05,0xc9a24a,Math.PI/2,0,0);tor('brass',.14,.012,.35,.96,.05,0xc9a24a,0,Math.PI/2,.6);sp('brass',.04,.04,.04,.35,.96,.05,0x4a7aa0,8);cy('brass',.02,.04,.1,.35,.87,.05,0xb8903a,0,0,8);
  cy('brass',.1,.1,.012,.7,.855,-.15,0xc9a24a,0,0,16);tor('brass',.1,.008,.7,.865,-.15,0xc9a24a,Math.PI/2,0,0);
  cy('metal',.03,.035,.07,-.7,.865,.15,0x1a1a1e,0,0,8);cy('paper',.004,.004,.2,-.68,.99,.14,0xe8e0c8,0,0,-.5);
  candle(.1,.83,.18,.2);
  pop();
  bx('wood',.45,.04,.45,6.3,.42,-44.3,0x5a3a1c);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(q){cy('wood',.02,.025,.4,6.3+q[0]*.18,.2,-44.3+q[1]*.18,0x3a2410,0,0,6);});
  /* מפת כוכבים על הקיר */
  canvasPlane(1.3,.9,5.2,1.55,-45.96,0,0,640,440,function(c,w,h){
    var g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#0a1230');g.addColorStop(1,'#1a2a50');c.fillStyle=g;c.fillRect(0,0,w,h);c.strokeStyle='#d9a441';c.lineWidth=6;c.strokeRect(6,6,w-12,h-12);
    for(var i=0;i<160;i++){c.fillStyle='rgba(255,255,230,'+(.3+Math.random()*.7)+')';c.fillRect(20+Math.random()*(w-40),20+Math.random()*(h-40),1.5,1.5);}
    function cons(pts,nm,tx,ty){c.strokeStyle='rgba(160,190,255,.7)';c.lineWidth=1.5;c.beginPath();pts.forEach(function(p,i){if(i)c.lineTo(p[0],p[1]);else c.moveTo(p[0],p[1]);});c.stroke();pts.forEach(function(p){c.fillStyle='#fff6c8';c.beginPath();c.arc(p[0],p[1],3.2,0,6.3);c.fill();});c.fillStyle='#ffe9b0';c.font='bold 24px Arial';c.textAlign='center';c.fillText(nm,tx,ty);}
    cons([[90,90],[150,70],[200,120],[170,170],[120,170],[90,90]],'כימה',150,200);
    cons([[270,70],[330,110],[320,170],[290,230],[350,260],[300,300],[250,260],[270,170]],'כסיל',305,340);
    cons([[430,90],[480,100],[520,130],[560,120],[580,170],[540,190],[500,160]],'דוב גדול',510,230);
    c.fillStyle='#ffe9b0';c.font='bold 26px Arial';c.textAlign='center';c.fillText('מפת שמי חנוכה',w/2,410);
  },.45);
  /* אורריום מסתובב */
  push(8.8,.0,-45.1,0);bx('wood',.5,.08,.5,0,.84,0,0x4a2e18);cy('brass',.015,.015,.34,0,1.0,0,0xc9a24a,0,0,6);
  var sun=new T.Mesh(new T.SphereGeometry(.07,14,10),new T.MeshBasicMaterial({color:0xffd24a}));sun.position.set(8.8,.0+1.24,-45.1);AT.add(sun);
  var orr=new T.Group();orr.position.set(8.8,1.24,-45.1);AT.add(orr);
  [[.18,0x4a7aa0,.03],[.3,0xc9604a,.04],[.43,0x9a8a5a,.05]].forEach(function(p,i){var arm=new T.Mesh(new T.CylinderGeometry(.004,.004,p[0],4),new T.MeshStandardMaterial({color:0xc9a24a,metalness:.8,roughness:.3}));arm.rotation.z=Math.PI/2;arm.position.x=p[0]/2;var gr=new T.Group();gr.add(arm);var pm=new T.Mesh(new T.SphereGeometry(p[2],10,8),new T.MeshStandardMaterial({color:p[1],roughness:.5}));pm.position.x=p[0];gr.add(pm);gr.rotation.y=i*2.1;orr.add(gr);});
  pop();
  ANIMS.push(function(t){orr.children.forEach(function(g,i){g.rotation.y=t*(.8-i*.22)+i*2.1;});});
  /* סולם צנוע, ארגז, חפצים */
  push(5.0,0,-42.5,0);for(var s=-1;s<=1;s+=2)bx('wood',.05,2.2,.05,s*.22,1.1,0,0x5a3a1c,0,.2);for(var r=0;r<7;r++)bx('wood',.44,.04,.05,0,.3+r*.28,-.18+r*.01,0x4a2e18,0,.0);pop();
  push(4.3,0,-44.6,.5);for(var b=0;b<4;b++)cy('paper',.05,.05,.7+b*.02,(b%2)*.1,.05+Math.floor(b/2)*.1,b*.0,0xd8c8a0,0,Math.PI/2,8);pop();
  cy('stone',.2,.24,.02,9.0,.01,-43.0,0x6a5a4a,0,0,12);
  /* פנס ירח ושרפרף קטן */
  candle(6.3,.44,-44.3,.12);
  web(11.95,3.4,-45.9,1.0,'z');web(11.95,3.0,-42.1,.8,'z');web(3.1,3.5,-45.9,.9,'x');
  decoy(10.2,1.5,-44.2,.9,['🔭 טלסקופ! מבט מהיר: הירח עגול ומלא וגדול. אבל בחנוכה (כ״ה בכסלו) הירח צריך להיות כמעט חדש.','לפי הלוח העברי מולד הירח קובע ראש חודש. פעם קבעו חודשים לפי עדים שראו את הירח החדש ובית הדין "קידש את החודש".','בטירה הזאת יש ירח גדול כל לילה. הוא מצטרף לצוות, כנראה, מתוך אהבה לסופגניות.','בחנוכה הלילות חשוכים במיוחד (ירח חדש), ולכן נרות החנוכה זורחים בהם בבהירות. זה כנראה חלק מהנס.']);
  decoy(5.2,1.55,-45.9,.8,['מפת כוכבים ✨ "כימה" ו"כסיל" מוזכרים כבר בספר איוב. כסיל הוא קבוצת הכוכבים אוריון.','הדוב הגדול 🐻 נקרא גם "עיש". הפעם הוא לא הגיע לחגוג, הוא עסוק בדובי ובסופגניות.','בחנוכה ליל החורף ארוך, ולכן הכוכבים נראים מוקדם. תודה, כסלו.']);
  decoy(8.8,1.25,-45.1,.55,['אורריום ⚙️ המודל הסתובב בזמן הנס: כוכבי לכת סביב שמש מוזהבת. מי שמרים אותו מקבל חצי נקודה בפיזיקה.']);
  decoy(7.0,.95,-45.0,.8,['שולחן הצופה 🧭 אסטרולב, מפות ושרשרת מצבים. מישהו כתב על אחת המפות: "הכוכבים לא משקרים, אבל המתייוון כן".','כדור ארמילרי: טבעות על טבעות על טבעות. כמו בעיות בחדר בריחה.']);
  decoy(11.7,2.55,-44.0,.9,['חלון עגול ✨ הוא מראה שמיים שחורים עם ירח וכוכבים. זה לא חלון, זו מסגרת ציור גדולה, אבל הוא מצליח לשכנע.']);
}

function pigeonStatic(x,y,z,ry,col){push(x,y,z,ry);sp('fur',.07,.06,.1,0,.07,0,col,8);sp('fur',.055,.05,.05,0,.085,.07,0x4a7a6a,6);sp('fur',.032,.032,.035,0,.14,.1,col,6);co('wood',.01,.035,0,.13,.14,0xe0a060,4,Math.PI/2,0);bx('fur',.06,.02,.12,0,.065,-.1,col,0,.1);pop();}
function pigeonLive(x,z,ry,col){
  var g=new T.Group();g.position.set(x,0,z);g.rotation.y=ry;AT.add(g);
  var m=new T.MeshStandardMaterial({color:col,roughness:.9});
  function S(rx,ry2,rz,px,py,pz,mm,p){var o=new T.Mesh(new T.SphereGeometry(1,10,8),mm||m);o.scale.set(rx,ry2,rz);o.position.set(px,py,pz);(p||g).add(o);return o;}
  S(.085,.075,.13,0,.14,0);S(.06,.055,.06,0,.16,.09,new T.MeshStandardMaterial({color:0x3a7a6a,roughness:.5,metalness:.3}));
  var head=new T.Group();head.position.set(0,.22,.12);g.add(head);S(.04,.04,.045,0,0,0,null,head);S(.01,.01,.04,0,-.005,.05,new T.MeshStandardMaterial({color:0xe0a060}),head);S(.007,.007,.007,.025,.01,.03,new T.MeshStandardMaterial({color:0xffa030}),head);S(.007,.007,.007,-.025,.01,.03,new T.MeshStandardMaterial({color:0xffa030}),head);
  var tl=new T.Mesh(new T.BoxGeometry(.07,.01,.14),m);tl.position.set(0,.13,-.15);tl.rotation.x=.2;g.add(tl);
  [-1,1].forEach(function(s){var l=new T.Mesh(new T.CylinderGeometry(.006,.006,.08,4),new T.MeshStandardMaterial({color:0xc06060}));l.position.set(s*.03,.04,0);g.add(l);});
  SCENEOBJ.push(g);return {g:g,head:head};
}
function furnishLoft(){
  /* קיר לול צפוני */
  function cote(cols,rows,cw,ch,px,py,pz,ry,seed){
    push(px,py,pz,ry);
    var W=cols*cw,H=rows*ch;bx('dwood',W+.12,H+.12,.04,0,H/2,-.2,0x2a1a0e);
    for(var i=0;i<=cols;i++)bx('wood',.035,H,.4,-W/2+i*cw,H/2,0,0x4a3018);
    for(var j=0;j<=rows;j++)bx('wood',W,.035,.4,0,j*ch,0,0x4a3018);
    for(var a=0;a<cols;a++)for(var b=0;b<rows;b++){var cx=-W/2+(a+.5)*cw,cyy=b*ch+.06;
      bx('paper',cw*.8,.03,.3,cx,b*ch+.04,0,0xcfb870,sr());
      var r=sr();if(r<.45)pigeonStatic(cx+(sr()-.5)*.1,cyy,-.02,.0+(sr()-.5)*.3,[0x7a7a84,0x9a9aa4,0x5a5a64,0xb0a8a0][(sr()*4)|0]);}
    bx('wood',W+.2,.05,.45,0,H+.03,0,0x3a2410);
    for(var f=0;f<5;f++)bx('paper',.14,.01,.06,(sr()-.5)*W,.01,.4+sr()*.4,0xf0f0ee,sr()*3);
    pop();
  }
  cote(10,4,.5,.44,0,0,-51.75,0,1);
  cote(8,3,.5,.44,-2.7,0,-49.1,Math.PI/2,2);
  /* מוט ישיבה לינשופים */
  bx('dwood',5.6,.07,.07,0,2.0,-48.6,0x3a2410);bx('dwood',.06,.7,.06,-2.5,1.65,-48.6,0x3a2410);bx('dwood',.06,.7,.06,2.5,1.65,-48.6,0x3a2410);
  /* שורת גרוטאות נוצות + קש + שקי מזון + שוקת */
  for(var s=0;s<7;s++)bx('paper',.5,.04,.12,-1.8+sr()*3.6,.02,-50.2+sr()*3.5,0xd8c068,sr()*3);
  sp('cloth',.4,.32,.3,2.0,.28,-47.0,0x9a8a6a,10);bx('cloth',.2,.08,.15,2.0,.62,-47.0,0x7a6a4a);sp('cloth',.36,.28,.26,2.35,.25,-46.6,0xa8987a,10);
  hcy('wood',.18,1.0,-1.0,.0,-47.3,0x5a3a1c,Math.PI/2);bx('wood',1.0,.14,.34,-1.0,.07,-47.3,0x4a2e18);bx('paper',.9,.005,.2,-1.0,.15,-47.3,0x3a6a8a);
  push(1.4,0,-50.2,0);tor('wood',.3,.05,0,.1,0,0x8a6a3a,Math.PI/2,0,0);sp('fur',.28,.06,.28,0,.06,0,0xd8c068,10);sp('paper',.05,.04,.04,.05,.12,0,0xf0f0e0,6);sp('paper',.05,.04,.04,-.07,.12,.06,0xf0f0e0,6);pop();
  /* פעולה: יונים חיות */
  var p1=pigeonLive(-.8,-47.5,.5,0x7a7a84),p2=pigeonLive(.6,-47.8,-.8,0x9a9aa4),p3=pigeonLive(1.4,-48.3,2.2,0x5a5a64);
  ANIMS.push(function(t){[p1,p2,p3].forEach(function(p,i){p.head.position.z=.12+Math.sin(t*3+i)*.01;p.head.rotation.x=Math.max(0,Math.sin(t*2.2+i*1.9))*.9;p.g.position.y=0;});});
  /* ינשופים על המוט */
  var o1=C.animal('owl'),o2=C.animal('owl');
  o1.g.position.set(-1.6,FY+2.04,-48.6);o1.g.rotation.y=Math.PI;o1.g.scale.set(1.5,1.5,1.5);
  o2.g.position.set(1.3,FY+2.04,-48.6);o2.g.rotation.y=Math.PI-.4;o2.g.scale.set(1.2,1.2,1.2);SCENEOBJ.push(o1.g,o2.g);
  ANIMS.push(function(t){o1.g.children[2].rotation.y=Math.sin(t*.5)*1.1;o2.g.children[2].rotation.y=Math.sin(t*.4+2)*1.3;});
  /* שלט לגג */
  sign('⬆ אל הגג\nסולם הכוכבים',1.1,.45,2.93,2.35,-50,-Math.PI/2,{fs:36});
  /* פנס */
  lantern(0,2.1,-49.5,.4);
  web(-2.95,2.5,-46.1,.9,'z');web(2.95,2.5,-51.9,.9,'z');web(-2.8,2.0,-51.9,.8,'x');
  decoy(-1.6,2.35,-48.6,.6,['ינשוף ענק 🦉 עיניים כמו שני פנסים. הוא עוקב אחרי כל מי שמבקש "רק רמז קטן".','אנחנו מציינים שהינשוף מופיע בתורה ברשימת העופות הטמאים. אל תדאגו: לא מתכוונים לאכול אותו, רק לצלם.','"מי? מי?" שואל הינשוף. אנחנו עונים: "אנחנו, המצילים". הוא מגלגל עיניים.']);
  decoy(1.3,2.3,-48.6,.55,['ינשוף שני 🦉 הוא מאזין. הוא יודע מי המתייוון, אבל חתם על הסכם סודיות עם החתולים.','הוא נראה עייף. קשה לישון כשיש מתחתיו לוח חנוכה בן 70.']);
  decoy(-.8,.15,-47.5,.35,['יונה 🕊️ בתנ״ך יונה שלחה נוח אחרי המבול, וחזרה עם עלה זית: סמל לתקווה ולשלום.']);
  decoy(.6,.15,-47.8,.35,['יונה אפורה 🕊️ בבית המקדש הקריבו גוזלי יונה או תורים, בעיקר מי שידו אינה משגת. ככה פתרו יוקר מחייה בעת העתיקה.']);
  decoy(1.4,.15,-48.3,.35,['יונה שלישית 🐦 משתעממת. יוני דואר שימשו אלפי שנים להעברת הודעות: הוואטסאפ של העת העתיקה.']);
  decoy(0,1.0,-51.6,1.5,['לול יונים 🏠 ארבע שורות, עשר עמודות. בדירות המקורות הארוכות ביותר גרות היונים בחינם.','שיר השירים: "יונתי בחגוי הסלע". המשורר חשב על יונה, לא על דירת סטודיו.','כל יונה פה מכירה את הדרך הביתה. ברור שזו הסיבה שהלול רועש מאוד.']);
  decoy(-2.7,1.0,-49.1,1.3,['לול צדדי 🕊️ הדיירים כאן שקטים יותר. הם קוראים ספרים.']);
  decoy(2.0,.4,-47.0,.55,['שק מזון: "דגן לציפורים. לא ללעוס" 🌾 כתבו שם משום מה גם בכתב עברי עתיק. נראה כמו שורת שיר.']);
}

function clayLamp(x,y,z,ry){push(x,y,z,ry);sp('stone',.045,.018,.04,0,0,0,0xa86a40,10);co('stone',.015,.04,.05,0,0,0xa86a40,6,Math.PI/2,Math.PI/2);cy('stone',.012,.012,.01,0,.017,0,0x4a2a18,0,0,6);pop();flame(x+Math.sin(ry)*.0,y+.07,z,.7);}
function furnishSecret(){
  /* שטיח פסיפס */
  var mz=C.canvasTex(512,384,function(c,w,h){c.fillStyle='#2a2a2a';c.fillRect(0,0,w,h);for(var x=0;x<w;x+=16)for(var y=0;y<h;y+=16){var s=Math.random()*40|0;c.fillStyle='rgb('+(110+s)+','+(90+s)+','+(60+s)+')';c.fillRect(x+1,y+1,14,14);}
    c.strokeStyle='#7a1a1a';c.lineWidth=14;c.strokeRect(24,24,w-48,h-48);c.strokeStyle='#d9a441';c.lineWidth=6;c.strokeRect(46,46,w-92,h-92);
    c.fillStyle='#1d3a7a';c.beginPath();c.moveTo(w/2,110);c.lineTo(w/2+70,h/2+50);c.lineTo(w/2-70,h/2+50);c.fill();c.beginPath();c.moveTo(w/2,h-110);c.lineTo(w/2-70,h/2-50);c.lineTo(w/2+70,h/2-50);c.fill();
    c.fillStyle='rgba(0,0,0,.2)';for(var k=0;k<200;k++)c.fillRect(Math.random()*w,Math.random()*h,3,3);});
  var mp=new T.Mesh(new T.PlaneGeometry(4.0,3.0),new T.MeshStandardMaterial({map:mz,roughness:.9}));mp.rotation.x=-Math.PI/2;mp.position.set(-7.6,.016,-49.0);AT.add(mp);
  /* מדף אבן עם נרות חנוכה עתיקים: 8 מנורות חרס */
  bx('stone',3.0,.12,.5,-7.6,.9,-51.7,0x6a625a);bx('stone',.3,.9,.4,-9.0,.45,-51.7,0x5a524a);bx('stone',.3,.9,.4,-6.2,.45,-51.7,0x5a524a);
  for(var i=0;i<8;i++){clayLamp(-8.9+i*.4,.99,-51.7,(i%2?.15:-.15));}
  bx('stone',3.1,.1,.5,-7.6,1.07,-51.73,0x5a524a);
  sign('מחבוא המקבים\nשמונה פכים, אור אחד',2.2,.6,-7.6,1.7,-51.95,0,{fs:42});
  /* מגן וחרבות על הקיר */
  cy('brass',.35,.35,.04,-10.8,1.45,-51.93,0x9a7a3a,Math.PI/2,0,28);cy('brass',.12,.18,.08,-10.8,1.45,-51.88,0xb89a4a,Math.PI/2,0,16);tor('brass',.3,.02,-10.8,1.45,-51.9,0xc9a24a,0,0,0);
  bx('metal',.07,1.1,.02,-10.4,1.6,-51.96,0xc0c4cc,0,0,.5);bx('metal',.07,1.1,.02,-11.2,1.6,-51.96,0xc0c4cc,0,0,-.5);bx('brass',.3,.04,.04,-10.55,1.2,-51.94,0xb8903a,0,0,.5);
  canvasPlane(1.0,1.3,-11.95,1.5,-48.5,Math.PI/2,0,256,330,function(c,w,h){c.fillStyle='#7a1a1a';c.fillRect(0,0,w,h);c.fillStyle='#d9a441';c.fillRect(0,0,w,12);c.fillRect(0,h-12,w,12);c.textAlign='center';c.font='bold 44px Arial';c.fillStyle='#ffe9b0';c.fillText('מי כמוכה',w/2,100);c.fillText('באלים',w/2,160);c.fillText('ה׳',w/2,220);c.font='24px Arial';c.fillText('(ראשי תיבות: מכבי?)',w/2,290);},.3);
  /* שולחן ומפה */
  push(-9.3,0,-47.8,.2);bx('stone',1.4,.08,.8,0,.72,0,0x6a625a);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(q){bx('stone',.12,.72,.12,q[0]*.6,.36,q[1]*.32,0x5a524a);});
  pop();
  canvasPlane(1.1,.62,-9.3,.77,-47.8,0,-Math.PI/2,512,300,function(c,w,h){c.fillStyle='#d8c898';c.fillRect(0,0,w,h);c.strokeStyle='#6a5a30';c.lineWidth=8;c.strokeRect(6,6,w-12,h-12);c.strokeStyle='#4a6a8a';c.lineWidth=6;c.beginPath();c.moveTo(60,230);c.bezierCurveTo(150,160,200,260,300,150);c.bezierCurveTo(360,100,420,170,470,80);c.stroke();c.fillStyle='#8a2a2a';c.beginPath();c.arc(300,150,12,0,6.3);c.fill();c.fillStyle='#2a1a0e';c.font='bold 34px Arial';c.textAlign='center';c.fillText('מודיעין',300,200);c.fillText('ירושלים',w-100,60);c.font='22px Arial';c.fillText('מפה נסתרת: הדרך אל המקדש',w/2,280);},.15);
  candle(-9.7,.76,-47.8,.18);candle(-8.95,.76,-48.0,.12);
  /* אמפורות */
  [[-11.2,-50.6,.22],[-10.6,-51.2,.18],[-11.4,-47.1,.2]].forEach(function(p){cy('stone',p[2]*.45,p[2],p[2]*3,p[0],p[2]*1.5,p[1],0x9a6a44,0,0,12);cy('stone',p[2]*.3,p[2]*.45,p[2],p[0],p[2]*3.4,p[1],0x9a6a44,0,0,10);tor('stone',p[2]*.5,.02,p[0],p[2]*3.2,p[1],0x8a5a38,0,0,0);});
  /* תיבת האוצר */
  push(-4.5,0,-50.8,-Math.PI/2);bx('wood',1.0,.5,.55,0,.25,0,0x3a2410);hcy('wood',.275,1.0,0,.5,0,0x4a2e18,0);bx('brass',1.04,.05,.6,0,.45,0,0xb8903a);bx('brass',.14,.2,.04,0,.42,.29,0xc9a24a);bx('brass',.06,.5,.6,-.4,.28,0,0xb8903a);bx('brass',.06,.5,.6,.4,.28,0,0xb8903a);pop();
  var tg=new T.Sprite(new T.SpriteMaterial({map:haloTexM,blending:T.AdditiveBlending,transparent:true,depthWrite:false,opacity:.35}));tg.scale.set(1.4,1.0,1);tg.position.set(-4.8,.7,-50.8);AT.add(tg);
  hit('at_treasure',-4.6,.55,-50.8,.7);
  /* לפידים בפתח */
  [[-8.4,-46.25],[-6.6,-46.25]].forEach(function(p){cy('metal',.03,.03,.5,p[0],1.7,p[1]-.14,0x2a2a2e,Math.PI/2*0,0,6);cy('dwood',.04,.03,.5,p[0],1.9,p[1]-.2,0x3a2410,0,0,8);cy('metal',.07,.04,.1,p[0],2.18,p[1]-.2,0x2a2a2e,0,0,8);flame(p[0],2.36,p[1]-.2,2.0);});
  web(-11.95,3.0,-51.9,1.0,'z');web(-3.05,3.1,-46.1,.9,'z');
  decoy(-7.6,1.0,-51.7,1.5,['שמונה מנורות חרס 🏺 נחשפו בחפירות כאלה: מנורות שמן קטנות ופשוטות, כמו אלה ששימשו בימי החשמונאים.','לפי התלמוד (מסכת שבת, דף כ״א) נמצא פך שמן אחד שהספיק ליום אחד, והדליק שמונה ימים. מכאן שמונת ימי החג.','המנורות כאן קטנות ומאובקות, ובכל זאת מציתות אווירה. אחת כבר כמעט מתה, אבל הזמן כאן מושלם.']);
  decoy(-10.8,1.45,-51.9,.6,['מגן ברונזה וחרבות ⚔️ לפי המסורת הצבא של יהודה המקבי היה קטן ונחוש, וניצח צבא גדול ממנו. מאז קוראים לזה "הנס".','"מי כמוכה באלים ה׳": יש הסבורים שראשי התיבות (מכבי) הן מקור כינוי הגיבור, אך יש עוד השערות.']);
  decoy(-9.3,.9,-47.8,.7,['מפת הדרך ממודיעין לירושלים 🗺️ מתתיהו הכהן החל את המרד במודיעין כשסירב להקריב קורבן לאלים יווניים.','אנטיוכוס אפיפנס, מלך סלווקי, אסר שמירת מצוות ותקן עבודת אלילים במקדש. המרד נולד מהתנגדות לכך.']);
  decoy(-11.1,.6,-50.6,.6,['אמפורה 🏺 בתוכה בעבר היה שמן זית. עכשיו רק אוויר, עכביש וצל של צל.','הלוח האחורי מציין "שנת 3597". מי שחשב שזה תאריך לידה טעה: זה כנראה תאריך משלוח.']);
}
function furnishRoof(){
  /* תורן + דגל + רוח דרייד */
  cy('metal',.04,.05,2.2,10.8,4.6,-50.8,0x4a4a50,0,0,8);sp('brass',.07,.07,.07,10.8,5.74,-50.8,0xc9a24a,8);
  var fl=C.canvasTex(256,160,function(c,w,h){c.fillStyle='#1c3a8a';c.fillRect(0,0,w,h);c.fillStyle='#f0f0f4';c.fillRect(0,22,w,14);c.fillRect(0,h-36,w,14);c.strokeStyle='#f0f0f4';c.lineWidth=6;c.beginPath();c.moveTo(w/2,50);c.lineTo(w/2+36,h/2+30);c.lineTo(w/2-36,h/2+30);c.closePath();c.stroke();c.beginPath();c.moveTo(w/2,h-52);c.lineTo(w/2-36,h/2-26);c.lineTo(w/2+36,h/2-26);c.closePath();c.stroke();});
  var flag=new T.Mesh(new T.PlaneGeometry(1.1,.68,8,2),new T.MeshStandardMaterial({map:fl,roughness:.85,side:T.DoubleSide}));flag.position.set(10.3,5.3,-50.8);AT.add(flag);
  var fp=flag.geometry.attributes.position,fo=[];for(var i=0;i<fp.count;i++)fo.push(fp.getZ(i));
  ANIMS.push(function(t){for(var k=0;k<fp.count;k++){var x=fp.getX(k)+.55;fp.setZ(k,Math.sin(x*5-t*3)*.06*x);}fp.needsUpdate=true;});
  var vane=new T.Group();vane.position.set(8,4.5,-44);AT.add(vane);
  var rod=new T.Mesh(new T.CylinderGeometry(.015,.02,.9,6),new T.MeshStandardMaterial({color:0x2a2a2e,metalness:.7}));rod.position.y=.45;vane.add(rod);
  var dd=new T.Group();dd.position.y=1.05;vane.add(dd);var dm=new T.MeshStandardMaterial({color:0xc9a24a,metalness:.7,roughness:.35});
  var db=new T.Mesh(new T.BoxGeometry(.36,.36,.36),dm);dd.add(db);var dc=new T.Mesh(new T.ConeGeometry(.25,.34,4),dm);dc.position.y=-.35;dc.rotation.x=Math.PI;dc.rotation.y=Math.PI/4;dd.add(dc);var dh=new T.Mesh(new T.CylinderGeometry(.02,.02,.2,6),dm);dh.position.y=.28;dd.add(dh);
  ANIMS.push(function(t){dd.rotation.y=t*.8;dd.rotation.z=.12;});
  lantern(11.65,3.9,-51.65,0);lantern(4.1,3.95,-51.65,0);lantern(11.65,3.9,-46.4,0);
  /* פגל פנסי מרפסת ושלט */
  sign('גג הטירה 🌙',1.2,.4,5.9,4.7,-50,Math.PI/2,{fs:44});
  decoy(8,4.9,-44,.7,['רוח מצבעת בצורת סביבון 🪀 עליו נ-ג-ה-ש. בארץ ישראל מחליפים ש ב-פ, כי "נס גדול היה פה".','הסביבון מסתובב ברוח. בניגוד לכל מי שלא מצליח להחליט איזו סופגנייה לבחור.']);
  decoy(10.5,4.9,-50.8,.7,['דגל הגג 🏳️ תכלת ולבן בהשראת טלית. כך ידעו הצופים: כאן גרים אנשים מוכנים לחגוג.']);
  decoy(9.0,3.8,-51.5,.8,['ספסל אבן 🪨 אי אפשר לשבת עליו ארוך בשעת חורף, אבל מהנוף שווה להסתכל.']);
  decoy(11.2,3.5,-47.2,.5,['חביות על הגג 🛢️ בעבר החזיקו מי גשמים. בלילה הן יוצרות הד: "...פך...פך...פך..."']);
  decoy(4.6,4.2,-47.4,.7,['ארובה ישנה 🧱 ממנה עולה אדי עשן חדשים בליל חנוכה כשמכינים סופגניות. ריח שמגיע עד מסדרון הקרקע.']);
  decoy(9.0,4.4,-46.5,.6,['ארגז צמחים 🌿 גידלו כאן עשבי תיבול. כרגע גדל רק אבק, אבל זה אבק איכותי.']);
  /* ירח ענק ללחיצה: סביב כיוון הירח בשמיים */
  var mh=hit('decoy',5.6,6.5,-51.4,1.0);
  C.DECOYS.push({p:[0,0,0],m:['🌕 ירח ענק מעל הטירה. פלא: בכ״ה בכסלו הירח אמור להיות חדש וקטן. כנראה זו ירח-חנוכה מיוחד.','לפי הלוח העברי חג חנוכה נופל בסוף חודש כסלו. הירח כמעט לא נראה, ולכן נרות החנוכה בולטים במיוחד.','ברכת הלבנה: מברכים על הירח החדש מתחת לשמיים פתוחים. כאן בגג אפשר, אם תתעלמו מהאבק.']});mh.userData.di=C.DECOYS.length-1;
}


/* ---------- תוספות: סביבון מסתובב, עטלפים, כוכבים שנפלו, שבבי קלף ---------- */
var EXTRA=[];
function giveOnce(flag,pts,msg){var I=inv();if(I[flag])return false;I[flag]=1;C.me.pts=(C.me.pts||0)+pts;C.saveMe();C.refreshAll();C.sfx('ok');C.toast(msg+' +'+pts+' נק׳');return true;}
function popcnt(m){var n=0;while(m){n+=m&1;m>>=1;}return n;}
var DRL=['נ','ג','ה','ש'],DRMSG=['נ׳ – "נס": לא מקבלים ולא נותנים. פשוט נס קטן.','ג׳ – "גדול": לוקחים את כל הקופה! נס גדול ממש.','ה׳ – "היה": חצי מהקופה. גם זה נס.','ש׳ – "שם": שמים לקופה. נדיבות היא מצווה.'];
var dr={g:null,st:-1,a0:0,a1:0,k:0,now:0,res:-1};
function furnishExtra(){
  /* א. סביבון גדול על שרפרף באולם החנוכה: הסתובבו וגלו את ארבע האותיות */
  var gx=-1.3,gz=-41.7;
  push(gx,0,gz,0);cy('dwood',.22,.26,.04,0,.02,0,0x3a2614,0,0,12);cy('dwood',.04,.05,.5,0,.27,0,0x3a2614,0,0,6);cy('wood',.2,.2,.04,0,.54,0,0x5a3a20,0,0,14);pop();
  var g=new T.Group();g.position.set(gx,.62,gz);AT.add(g);dr.g=g;
  var cols=[0x2a58b8,0xb82a58,0x2a8a4a,0xd9a441];
  for(var k=0;k<4;k++){
    var tx=C.canvasTex(64,64,function(kk){return function(c,w,h){c.fillStyle='#'+('000000'+cols[kk].toString(16)).slice(-6);c.fillRect(0,0,w,h);c.strokeStyle='#f4ecd0';c.lineWidth=3;c.strokeRect(3,3,58,58);c.fillStyle='#f4ecd0';c.font='bold 44px Arial, sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(DRL[kk],32,35);};}(k));
    var pm=new T.Mesh(new T.PlaneGeometry(.2,.2),new T.MeshStandardMaterial({map:tx,roughness:.6,emissive:0x221108,emissiveMap:tx,emissiveIntensity:.35,side:T.DoubleSide}));
    pm.position.set(Math.sin(k*Math.PI/2)*.1005,.22,Math.cos(k*Math.PI/2)*.1005);pm.rotation.y=k*Math.PI/2;g.add(pm);}
  var core=new T.Mesh(new T.BoxGeometry(.2,.2,.2),new T.MeshStandardMaterial({color:0x6a4a28,roughness:.7}));core.position.y=.22;g.add(core);
  var tip=new T.Mesh(new T.ConeGeometry(.1,.16,4),new T.MeshStandardMaterial({color:0x6a4a28,roughness:.7}));tip.rotation.x=Math.PI;tip.rotation.y=Math.PI/4;tip.position.y=.04;g.add(tip);
  var hd=new T.Mesh(new T.CylinderGeometry(.015,.015,.14,6),new T.MeshStandardMaterial({color:0xd9a441,metalness:.6,roughness:.4}));hd.position.y=.39;g.add(hd);
  sign('סביבון ענק\nסובבו וגלו את כל ארבע האותיות',.9,.4,gx,1.25,gz-.4,0,{fs:30});
  hit('at_spin',gx,.85,gz,.38);
  EXTRA.push(function(t){dr.now=t;if(dr.st<0)return;var u=Math.min(1,(t-dr.st)/2.6),e=1-Math.pow(1-u,3);dr.g.rotation.y=dr.a0+(dr.a1-dr.a0)*e;dr.g.position.y=.62+Math.sin(u*Math.PI)*.04;
    dr.g.rotation.z=Math.sin(u*40)*.09*(1-u);
    if(u>=1){dr.st=-1;dr.g.rotation.z=0;var I=inv(),m=I.at_drl||0;m|=1<<dr.res;I.at_drl=m;C.saveMe();C.toast('🌀 '+DRMSG[dr.res]+' ('+popcnt(m)+'/4)');C.sfx('pick');
      if(m===15)giveOnce('at_spin_all',25,'🎉 ראיתם את כל ארבע האותיות: נ-ג-ה-ש. "נס גדול היה שם"!');}});
  /* ב. עטלפים תלויים בלול היונים */
  var bm=new T.MeshStandardMaterial({color:0x2a2228,roughness:.9}),bm2=new T.MeshStandardMaterial({color:0x1a1418,roughness:.9,side:T.DoubleSide});
  var bats=[];
  [[-1.7,2.48,-49.2,.4],[1.6,2.42,-49.7,-.5],[.3,2.3,-50.6,.1]].forEach(function(b,i){
    var bg=new T.Group();bg.position.set(b[0],b[1],b[2]);bg.rotation.y=b[3];
    var bd=new T.Mesh(new T.SphereGeometry(1,8,6),bm);bd.scale.set(.05,.09,.05);bd.position.y=-.09;bg.add(bd);
    var hh=new T.Mesh(new T.SphereGeometry(1,8,6),bm);hh.scale.set(.04,.04,.04);hh.position.y=-.2;bg.add(hh);
    [-1,1].forEach(function(s){var e=new T.Mesh(new T.ConeGeometry(.012,.04,4),bm);e.position.set(s*.025,-.235,0);bg.add(e);});
    var wings=[];[-1,1].forEach(function(s){var wp=new T.Group();wp.position.set(s*.04,-.09,0);var w=new T.Mesh(new T.PlaneGeometry(.3,.16),bm2);w.position.x=s*.15;wp.add(w);wp.scale.x=.18;wp.rotation.z=s*.15;bg.add(wp);wings.push(wp);});
    AT.add(bg);bats.push({g:bg,w:wings,ph:i*2.3});
    decoy(b[0],b[1]-.1,b[2],.3,['עטלף 🦇 תלוי הפוך. הוא ישן, ואל תעירו אותו: גם הוא שמע שיש כאן סופגניות.','עטלפים רואים בלילה בעזרת הד. גם אתם צריכים הד כשאתם מחפשים את המפתח.']);});
  EXTRA.push(function(t){bats.forEach(function(b){var c=((t+b.ph)%9)/9,fl=c<.2?Math.sin(c/.2*Math.PI):0;b.w.forEach(function(wp,j){wp.scale.x=.18+fl*.95;wp.rotation.z=(j?1:-1)*(.15+fl*.5);});b.g.rotation.z=Math.sin(t*.8+b.ph)*.04+fl*.12;});});
  /* ג. כוכבים שנפלו במצפה */
  var starT=C.canvasTex(64,64,function(c,w,h){var gr=c.createRadialGradient(32,32,1,32,32,30);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.2,'rgba(255,240,170,.9)');gr.addColorStop(1,'rgba(255,200,80,0)');c.fillStyle=gr;c.fillRect(0,0,64,64);
    c.fillStyle='#fffbe0';c.beginPath();for(var i=0;i<12;i++){var r=i%2?7:18,a=i/12*Math.PI*2;c.lineTo(32+Math.sin(a)*r,32-Math.cos(a)*r);}c.closePath();c.fill();});
  var STP=[[5.0,2.2,-43.0],[8.6,3.15,-45.3],[10.9,1.5,-43.2]],stars=[];
  STP.forEach(function(p,i){var sp2=new T.Sprite(new T.SpriteMaterial({map:starT,blending:T.AdditiveBlending,transparent:true,depthWrite:false}));sp2.scale.set(.5,.5,1);sp2.position.set(p[0],p[1],p[2]);AT.add(sp2);
    var h=hit('at_star',p[0],p[1],p[2],.3);h.userData.k=i;stars.push({s:sp2,h:h,ph:i*1.7});});
  C.items.at_star=function(h){var I=inv(),k=h.userData.k,m=I.at_stars||0;if(m&(1<<k))return;m|=1<<k;I.at_stars=m;C.saveMe();var n=popcnt(m);C.sfx('pick');
    if(n<3)C.toast('⭐ תפסתם כוכב שנפל מהשמיים ('+n+'/3). עדיין מחלחל בו אור.');else giveOnce('at_stars_all',30,'⭐ שלושת הכוכבים בידיכם. "ככוכבי השמיים לרוב": הברכה של אברהם.');};
  EXTRA.push(function(t){var m=(C.me&&C.me.inv&&C.me.inv.at_stars)||0;stars.forEach(function(o,i){var got=!!(m&(1<<i));o.s.visible=!got;o.h.userData.off=got;o.h.visible=!got;var q=.5+Math.sin(t*2.4+o.ph)*.1;o.s.scale.set(q,q,1);o.s.position.y=STP[i][1]+Math.sin(t*1.1+o.ph)*.06;});});
  /* ד. שבבי קלף בגניזה */
  var SC=[['לא בחיל',3.4,1.5,-40.3,Math.PI/2],['ולא בכוח',10.2,1.9,-41.45,0],['כי אם',11.6,1.4,-37.4,-Math.PI/2],['ברוחי',7.5,1.6,-36.42,Math.PI]];
  var scr=[];
  SC.forEach(function(q,i){
    var tx=C.canvasTex(128,64,function(c,w,h){c.fillStyle='#d8c08a';c.fillRect(0,0,w,h);c.fillStyle='rgba(90,60,20,.25)';for(var j=0;j<40;j++)c.fillRect(Math.random()*w,Math.random()*h,3,3);c.strokeStyle='#8a6a30';c.lineWidth=3;c.strokeRect(2,2,w-4,h-4);c.fillStyle='#3a2410';c.font='bold 26px Arial, sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('· · ·',w/2,h/2+16);c.fillText('✦',w/2,h/2-14);});
    var m=new T.Mesh(new T.PlaneGeometry(.26,.13),new T.MeshStandardMaterial({map:tx,roughness:.9,emissive:0x442a0a,emissiveMap:tx,emissiveIntensity:.5,side:T.DoubleSide}));
    m.position.set(q[1],q[2],q[3]);m.rotation.y=q[4];m.rotation.z=(i-1.5)*.08;AT.add(m);
    var gl=new T.Sprite(new T.SpriteMaterial({map:haloTexM,blending:T.AdditiveBlending,transparent:true,depthWrite:false,opacity:.5}));gl.scale.set(.55,.4,1);gl.position.copy(m.position);AT.add(gl);
    var h=hit('at_scrap',q[1],q[2],q[3],.28);h.userData.k=i;scr.push({m:m,gl:gl,h:h});});
  C.items.at_scrap=function(h){var I=inv(),k=h.userData.k,m=I.at_scr||0;if(m&(1<<k))return;m|=1<<k;I.at_scr=m;C.saveMe();C.sfx('pick');var n=popcnt(m);
    if(n<4)C.toast('📜 שבב קלף ('+n+'/4) עם כתב עתיק: "'+SC[k][0]+'". ממשיכים לחפש בגניזה.');else{var txt=SC.map(function(z){return z[0];}).join(' ');giveOnce('at_scr_all',30,'📜 הרכבתם את הפסוק השלם: "'+txt+'" (זכריה ד׳, ההפטרה של שבת חנוכה).');}};
  EXTRA.push(function(t){var m=(C.me&&C.me.inv&&C.me.inv.at_scr)||0;scr.forEach(function(o,i){var got=!!(m&(1<<i));o.m.visible=!got;o.gl.visible=!got;o.h.userData.off=got;o.h.visible=!got;if(!got)o.gl.material.opacity=.35+Math.sin(t*3+i)*.15;});});
}
C.items.at_spin=function(h){if(dr.st>=0){return;}C.sfx('pick');dr.res=Math.floor(Math.random()*4);dr.st=dr.now;
  var cur=dr.g.rotation.y;dr.a0=cur;var need=(-dr.res*Math.PI/2);var base=cur+Math.PI*2*(3+Math.floor(Math.random()*3));var k=Math.ceil((base-need)/(Math.PI*2));dr.a1=need+k*Math.PI*2;};
/* ---------- תוספות: מיני-משחקים ודקורציה ---------- */
function feat(id){(C.feats=C.feats||[]).push('attic:'+id);}
function furnishExtra(){
  /* 1. אולם הכניסה: שעון קיר עם מחוגים חיים */
  (function(){
    var cx=1.6,cy0=2.15,cz=-39.58;
    var face=C.canvasTex(128,128,function(c,w,h){c.fillStyle='#e8dcb4';c.beginPath();c.arc(64,64,60,0,6.3);c.fill();c.strokeStyle='#4a2a14';c.lineWidth=6;c.stroke();c.fillStyle='#2a1a0e';c.font='bold 16px Arial';c.textAlign='center';c.textBaseline='middle';for(var i=1;i<=12;i++){var a=i/12*6.283;c.fillText(i,64+Math.sin(a)*46,64-Math.cos(a)*46);}});
    var fm=new T.Mesh(new T.CircleGeometry(.3,24),new T.MeshStandardMaterial({map:face,roughness:.8}));fm.position.set(cx,cy0,cz);AT.add(fm);
    tor('wood',.31,.03,cx,cy0,cz+.01,0x4a2a14,0,0,0);
    var hm=new T.MeshBasicMaterial({color:0x1a1008});
    var hg=new T.Group(),mg=new T.Group();hg.position.set(cx,cy0,cz+.012);mg.position.set(cx,cy0,cz+.016);
    var h1=new T.Mesh(new T.BoxGeometry(.025,.15,.004),hm);h1.position.y=.07;hg.add(h1);
    var h2=new T.Mesh(new T.BoxGeometry(.016,.23,.004),hm);h2.position.y=.11;mg.add(h2);AT.add(hg);AT.add(mg);
    var last=-1;ANIMS.push(function(){var d=new Date(),m=d.getMinutes();if(m===last)return;last=m;mg.rotation.z=-m/60*6.283;hg.rotation.z=-((d.getHours()%12)+m/60)/12*6.283;});
    hit('decoy',cx,cy0,cz+.3,.4);C.DECOYS.push({p:[0,0,0],m:['🕰️ שעון קיר ישן שעדיין מראה את השעה האמיתית. כמה זמן נשאר עד הנרות? תמיד יותר ממה שנראה.']});SCENEOBJ[SCENEOBJ.length-1].userData.di=C.DECOYS.length-1;
    feat('hall-clock');
  })();
  /* 2. אולם הכניסה: פנס רצפה ושטיח כניסה */
  rug(0,-37.6,1.6,1.0,0,'#5a2a2a','#c9a24a').position.y=0.034;feat('hall-mat');
  /* 3. אולם חנוכה: חנוכיית נרות קטנה - לחצו על כל נר להדליק; כשכולם דולקים יש הפתעה */
  (function(){
    var x0=-2.2,z=-44.9,n=8,lit=[],cnt=0,done=false;
    push(0,0,0,0);bx('wood',2.0,.05,.34,x0+.62+.46,.86,z,0x4a2e18);[-1,1].forEach(function(s){bx('wood',.06,.86,.3,x0+1.08+s*.9,.43,z,0x3a2410);});pop();
    for(var i=0;i<n;i++){
      var cx=x0+.12+i*.25;cy('paper',.02,.022,.14,cx+.0,.96,z,0xf0e6c8,0,0,8);
      var f=new T.Sprite(new T.SpriteMaterial({map:flameTexM,blending:T.AdditiveBlending,transparent:true,depthWrite:false}));f.scale.set(.1,.15,1);f.position.set(cx,1.09,z);f.visible=false;AT.add(f);
      var hh=hit('at_candle',cx,.98,z,.13);hh.userData.k=i;lit.push(f);
    }
    var base=x0;
    C.items.at_candle=function(h){
      var u=h.userData,f=lit[u.k];if(done){C.toast('🕯️ כל הנרות דולקים. שמונה ימים של אור.');return;}
      f.visible=!f.visible;cnt=0;lit.forEach(function(q){if(q.visible)cnt++;});C.sfx('pick');
      if(cnt===n){done=true;C.sfx('ok');C.toast('🕎 שמונה נרות דולקים יחד! (בחנוכה מדליקים נר אחד נוסף בכל ערב)');}
      else C.toast('🕯️ '+cnt+' מתוך '+n+' נרות דולקים');
    };
    ANIMS.push(function(t){for(var i=0;i<n;i++){var f=lit[i];if(f.visible){var q=1+Math.sin(t*12+i)*.12;f.scale.set(.1*q,.15*(2-q),1);}}});
    feat('main-candles');
  })();
  /* 4. לול: קערת מספוא ליונים - האכלה */
  (function(){
    var x=-1.9,z=-50.9,n=0;
    cy('stone',.2,.14,.08,x,.04,z,0x8a5a38,0,0,12);for(var i=0;i<16;i++)sp('cloth',.012,.008,.012,x+rnd(-.12,.12),.09,z+rnd(-.12,.12),0xd8b84a,4);
    var hh=hit('at_feed',x,.2,z,.45);
    C.items.at_feed=function(h){n++;C.sfx('pick');if(n<5)C.toast('🌾 זרעים לפח... היונים מתקרבות. גוּ-גוּ ('+n+'/5)');else{C.sfx('ok');C.toast('🕊️ היונים שבעות ומרוצות. ינשוף אחד פקח עין ונרדם שוב.');n=0;}};
    feat('loft-feeder');
  })();
  /* 5. מחסן: עכבר שמציץ מחור בקיר, לחיצה מבריחה */
  (function(){
    var g=new T.Group();g.position.set(-11.6,.0,-42.5);g.rotation.y=Math.PI/2;AT.add(g);
    var hole=new T.Mesh(new T.CircleGeometry(.07,12,0,Math.PI),new T.MeshBasicMaterial({color:0x050302}));hole.position.set(-11.61,.08,-42.5);hole.rotation.y=Math.PI/2;AT.add(hole);
    var mm=new T.MeshStandardMaterial({color:0x8a8078,roughness:1});
    var b=new T.Mesh(new T.SphereGeometry(1,8,6),mm);b.scale.set(.05,.04,.08);b.position.set(0,.06,0);g.add(b);
    var hd=new T.Mesh(new T.SphereGeometry(1,8,6),mm);hd.scale.set(.03,.03,.04);hd.position.set(0,.07,.09);g.add(hd);
    [-1,1].forEach(function(s){var e=new T.Mesh(new T.CircleGeometry(.018,8),new T.MeshStandardMaterial({color:0xd8a0a0,side:T.DoubleSide}));e.position.set(s*.022,.1,.085);g.add(e);});
    var tail=new T.Mesh(new T.CylinderGeometry(.004,.004,.12,4),new T.MeshStandardMaterial({color:0xd8a0a0}));tail.rotation.x=Math.PI/2;tail.position.set(0,.04,-.12);g.add(tail);
    g.position.x=-11.58;g.position.y=.0;var sc=0,until=0;
    var hh=hit('at_mouse',-11.4,.12,-42.5,.4);
    C.items.at_mouse=function(){C.sfx('chat');until=performance.now()+2500;C.toast('🐭 צ׳יק! העכבר נבהל וחזר לחור. הוא לוקח את הגבינה בפעם הבאה.');};
    ANIMS.push(function(t){var hid=performance.now()<until;var tg=hid?0:(Math.sin(t*.4)>0?1:0);sc+=(tg-sc)*.1;g.scale.set(1,sc<.02?.001:sc,1);g.position.y=0;g.visible=sc>.02;});
    feat('store-mouse');
  })();
  /* 6. גניזה: חתול ישן על השטיח */
  (function(){
    var g=new T.Group();g.position.set(8.3,.0,-38.5);g.rotation.y=-.6;AT.add(g);
    var m=new T.MeshStandardMaterial({color:0xc08848,roughness:1});
    var b=new T.Mesh(new T.SphereGeometry(1,10,8),m);b.scale.set(.2,.11,.14);b.position.y=.1;g.add(b);
    var hd=new T.Mesh(new T.SphereGeometry(1,8,6),m);hd.scale.set(.09,.08,.08);hd.position.set(.2,.09,.04);g.add(hd);
    [-1,1].forEach(function(s){var e=new T.Mesh(new T.ConeGeometry(.025,.05,4),m);e.position.set(.21,.17,.04+s*.04);g.add(e);});
    var tl=new T.Mesh(new T.TorusGeometry(.12,.015,5,10,Math.PI*1.2),m);tl.rotation.x=Math.PI/2;tl.position.set(-.05,.03,.1);g.add(tl);
    SCENEOBJ.push(g);var purr=0;
    var hh=hit('at_cat',8.3,.15,-38.5,.4);
    C.items.at_cat=function(){purr=performance.now()+3000;C.sfx('chat');C.toast('🐈 הגניזה שומרת חתול. הוא נוחר, מגרגר וממשיך לישון על דפים בלויים. פררררר...');};
    ANIMS.push(function(t){var k=1+Math.sin(t*2)*.025+(performance.now()<purr?Math.sin(t*30)*.02:0);b.scale.set(.2,.11*k,.14);});
    feat('genizah-cat');
  })();
  /* 7. גג: כוכב נופל חולף מדי פעם */
  (function(){
    var sp1=new T.Sprite(new T.SpriteMaterial({map:haloTexM,blending:T.AdditiveBlending,transparent:true,depthWrite:false,opacity:0}));sp1.scale.set(.5,.5,1);AT.add(sp1);
    var t0=-99,nx=6;
    ANIMS.push(function(t){
      if(!R.attic_roof)return;var cam=CAM;if(!cam||cam.position.y<9.5||cam.position.z>-45)return;
      if(t>nx&&t-t0>3){t0=t;nx=t+8+Math.random()*10;}
      var u=(t-t0)/1.4;if(u<0||u>1){sp1.material.opacity=0;return;}
      sp1.material.opacity=Math.sin(u*Math.PI)*.9;sp1.position.set(13-u*9,8-u*2.5,-56);
    });
    feat('roof-shooting-star');
  })();
  /* 8. גג: ספסל וכרית ליד המעקה (ישיבה לצפייה) */
  (function(){
    push(9.0,3,-51.3,0);bx('stone',1.4,.08,.4,0,.46,0,0x7a7468);[-.6,.6].forEach(function(s){bx('stone',.12,.44,.36,s,.22,0,0x6a655a);});
    bx('cloth',.5,.08,.34,.3,.54,0,0x7a2a2a);pop();
    feat('roof-bench-cushion');
  })();
}

function furnish(){furnishExtraC();furnishExtraB();furnishExtra();furnishLanding();furnishStore();furnishMain();furnishGenizah();furnishObs();furnishLoft();furnishSecret();furnishRoof();furnishRun2();}
/* ---------- ריצה 2026-12-08: שישה שדרוגים נוספים ---------- */
function reg(id,room){C.feat=C.feat||{};C.feat['attic_'+id]=room;feat('run2-'+id);}
function furnishRun2(){
  var noteTex=C.canvasTex(32,32,function(c,w,h){c.fillStyle='#ffe9b0';c.font='bold 28px Arial';c.textAlign='center';c.textBaseline='middle';c.fillText('♪',16,17);});
  /* 1. חדר המדרגות: תמונה עקומה על הקיר, לחיצה מיישרת */
  (function(){
    var g=new T.Group();g.position.set(-10.3,1.4,-35.95);AT.add(g);
    var tx=C.canvasTex(128,160,function(c,w,h){
      var gr=c.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#b89a62');gr.addColorStop(1,'#6a4a28');c.fillStyle=gr;c.fillRect(0,0,w,h);
      c.fillStyle='#2a1a10';c.beginPath();c.ellipse(64,125,46,40,0,0,6.3);c.fill();
      c.fillStyle='#d8b890';c.beginPath();c.ellipse(64,72,22,27,0,0,6.3);c.fill();
      c.fillStyle='#d8d4c8';c.beginPath();c.ellipse(64,98,22,18,0,0,3.14);c.fill();
      c.fillStyle='#1a1008';c.fillRect(52,66,6,3);c.fillRect(70,66,6,3);c.fillStyle='#2a1a10';c.beginPath();c.ellipse(64,48,26,12,0,3.14,6.3);c.fill();
      for(var i=0;i<300;i++){c.fillStyle='rgba(40,20,5,'+Math.random()*.12+')';c.fillRect(Math.random()*w,Math.random()*h,2,2);}});
    var fr=new T.Mesh(new T.BoxGeometry(.54,.66,.03),new T.MeshStandardMaterial({color:0x3a2210,roughness:.7}));g.add(fr);
    var pc=new T.Mesh(new T.PlaneGeometry(.44,.56),new T.MeshStandardMaterial({map:tx,roughness:.9}));pc.position.z=.017;g.add(pc);
    sp('brass',.014,.014,.014,-10.3,1.4+.36,-35.96,0xc9a24a,6);
    g.rotation.z=.3;hit('at_pic',-10.3,1.4,-35.8,.4);
    C.items.at_pic=function(){var I=inv();if(I.at_pic){C.toast('🖼️ התמונה תלויה ישר. הסבא במסגרת נראה מרוצה.');return;}
      giveOnce('at_pic',10,'🖼️ יישרתם את התמונה. מאחורי המסגרת רק קורי עכביש ופתק ישן: "תלו אותי ישר".');};
    ANIMS.push(function(){var I=C.me&&C.me.inv,tg=(I&&I.at_pic)?0:.3;g.rotation.z+=(tg-g.rotation.z)*.12;});
    reg('crooked_pic','attic_stairs');
  })();
  /* 2. מחסן: תיבת נגינה על שרפרף, מקפיצים 3 פעמים והרקדנית רוקדת */
  (function(){
    var x=-6.9,z=-36.85,winds=0,playUntil=0,nextN=0;
    cy('wood',.2,.2,.04,x,.46,z,0x5a3a1c,0,0,12);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(q){cy('wood',.015,.02,.46,x+q[0]*.13,.23,z+q[1]*.13,0x4a2e18,0,0,5);});
    bx('wood',.24,.1,.17,x,.53,z,0x6a3a1c);bx('brass',.26,.012,.19,x,.585,z,0xb8903a);bx('brass',.012,.05,.012,x+.14,.55,z,0xc9a24a);
    var bl=new T.Group();bl.position.set(x,.6,z);AT.add(bl);var sm=new T.MeshStandardMaterial({color:0xe8e0d0,roughness:.8,side:T.DoubleSide});
    var sk=new T.Mesh(new T.ConeGeometry(.045,.055,10),sm);sk.position.y=.035;bl.add(sk);
    var bo=new T.Mesh(new T.CylinderGeometry(.013,.016,.05,6),sm);bo.position.y=.085;bl.add(bo);
    var hd=new T.Mesh(new T.SphereGeometry(.014,8,6),new T.MeshStandardMaterial({color:0xd8b090}));hd.position.y=.123;bl.add(hd);
    var notes=[0,1,2].map(function(i){var s=new T.Sprite(new T.SpriteMaterial({map:noteTex,transparent:true,depthWrite:false,opacity:0}));s.scale.set(.1,.1,1);AT.add(s);return s;});
    hit('at_mbox',x,.58,z,.32);
    C.items.at_mbox=function(){var now=performance.now();
      if(now<playUntil){C.toast('🎵 תיבת הנגינה מנגנת. הרקדנית מסתובבת לאט.');return;}
      winds++;C.sfx('pick');
      if(winds<3){C.toast('🎼 מקפיצים את המפתח ('+winds+'/3). הקפיץ חורק.');return;}
      winds=0;playUntil=now+7000;nextN=now;C.toast('🩰 המנגינה מתחילה, והרקדנית הקטנה מסתובבת.');
      [0,600,1200,1800,2400,3000,3600].forEach(function(d,i){setTimeout(function(){C.sfx(i%3===2?'ok':'pick');},d+400);});
      giveOnce('at_mbox',15,'🎶 תיבת הנגינה ניגנה עד הסוף. מישהו פעם רקד לצליליה בחתונה.');};
    ANIMS.push(function(t){var on=performance.now()<playUntil;if(on)bl.rotation.y=t*2.2;
      notes.forEach(function(s,i){if(!on){s.material.opacity=0;return;}var u=(t*.5+i/3)%1;s.position.set(x+Math.sin(u*9+i)*.12,.72+u*.5,z);s.material.opacity=Math.sin(u*Math.PI)*.9;});});
    reg('musicbox','attic_store');
  })();
  /* 3. גניזה: נטילת ידיים: כוס, קערה וחצובה; שופכים על כל יד */
  (function(){
    var x=6.4,z=-36.75,st=0,until=0,done=false;
    [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(q){cy('wood',.02,.025,.8,x+q[0]*.2,.4,z+q[1]*.15,0x4a2e18,0,0,5);});
    bx('wood',.5,.04,.4,x,.82,z,0x5a3a1c);
    cy('metal',.18,.12,.1,x,.89,z,0x8a8e94,0,0,14);cy('glass',.15,.15,.012,x,.936,z,0x6a9ac0,0,0,14);
    var cup=new T.Group();cup.position.set(x+.28,.87,z+.02);AT.add(cup);
    var cm=new T.MeshStandardMaterial({color:0xb8903a,metalness:.7,roughness:.35,side:T.DoubleSide});
    var cb=new T.Mesh(new T.CylinderGeometry(.045,.035,.08,10,1,true),cm);cup.add(cb);
    [-1,1].forEach(function(s){var hh=new T.Mesh(new T.TorusGeometry(.025,.007,5,8,Math.PI),cm);hh.position.set(s*.045,.0,0);hh.rotation.z=s>0?-Math.PI/2:Math.PI/2;cup.add(hh);});
    var wt=new T.Mesh(new T.CylinderGeometry(.006,.004,.5,5),new T.MeshBasicMaterial({color:0x8ac4f0,transparent:true,opacity:.7}));wt.position.set(x,.67,z);wt.visible=false;AT.add(wt);
    var N=['ימין','שמאל'];
    hit('at_wash',x+.1,.9,z,.35);
    C.items.at_wash=function(){var I=inv();if(performance.now()<until)return;
      if(I.at_wash||done){C.toast('🚰 ידיים נקיות. יש גם מגבת על הקרס.');return;}
      C.sfx('pick');until=performance.now()+1000;
      if(st<2){C.toast('💧 שופכים מים על יד '+N[st]+' ('+(st+1)+'/3). מכסים כל יד עד פרק כף היד.');st++;}
      else{done=true;giveOnce('at_wash',15,'🙌 נטלתם ידיים לפני נגיעה בדפי הגניזה. "ברוך... על נטילת ידיים".');}};
    ANIMS.push(function(t){var on=performance.now()<until;wt.visible=on;cup.rotation.z=on?-.9:0;});
    reg('washcup','attic_genizah');
  })();
  /* 4. מצפה: חיבור כוכבים לפי בהירות (מהעמום אל הבהיר) */
  (function(){
    var px=[[70,210],[150,95],[230,235],[300,100],[350,215]],rad=[9,16,6,21,12],ord=[2,0,4,1,3],p=0,cx=10.6,cy0=1.7;
    var pl2=canvasPlane(1.0,.8,cx,cy0,-45.96,0,0,400,320,function(c,w,h){
      var g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#0a1230');g.addColorStop(1,'#1a2a50');c.fillStyle=g;c.fillRect(0,0,w,h);
      c.strokeStyle='#5a3418';c.lineWidth=10;c.strokeRect(5,5,w-10,h-10);
      px.forEach(function(q,i){var gr=c.createRadialGradient(q[0],q[1],0,q[0],q[1],rad[i]*2);gr.addColorStop(0,'rgba(255,250,220,1)');gr.addColorStop(1,'rgba(255,240,180,0)');c.fillStyle=gr;c.beginPath();c.arc(q[0],q[1],rad[i]*2,0,6.3);c.fill();});
      c.fillStyle='#ffe9b0';c.font='bold 26px Arial';c.textAlign='center';c.fillText('כוכבי הצופה',w/2,48);
      c.font='20px Arial';c.fillStyle='#c8d4f0';c.fillText('חברו מהעמום אל הבהיר',w/2,300);},.5);
    var gl=[];
    px.forEach(function(q,i){var wx=cx+(q[0]-200)/400,wy=cy0+(160-q[1])/320*.8;
      var s=new T.Sprite(new T.SpriteMaterial({map:haloTexM,blending:T.AdditiveBlending,transparent:true,depthWrite:false,opacity:.9}));s.scale.set(.2,.2,1);s.position.set(wx,wy,-45.9);s.visible=false;AT.add(s);gl.push(s);
      hit('at_cons',wx,wy,-45.85,.1).userData.k=i;});
    C.items.at_cons=function(h){var I=inv();if(I.at_cons){C.toast('✨ הכוכבים כבר מחוברים לפי סדר הבהירות.');return;}
      var k=h.userData.k;if(k===ord[p]){gl[k].visible=true;p++;C.sfx('pick');
        if(p<5)C.toast('⭐ כוכב '+p+'/5 דולק. ממשיכים לפי הבהירות.');
        else giveOnce('at_cons',25,'🌟 חיברתם את כוכבי הצופה לפי סדר הבהירות. הקבוצה נראית כמו סביבון.');}
      else{if(p>0||gl[k].visible){C.sfx('bad');C.toast('הכוכבים כבו. מתחילים מהעמום ביותר.');}else C.toast('הכוכב הזה בהיר מדי להתחלה.');p=0;gl.forEach(function(s){s.visible=false;});}};
    ANIMS.push(function(){var I=C.me&&C.me.inv;if(I&&I.at_cons)gl.forEach(function(s){s.visible=true;});});
    reg('starconnect','attic_obs');
  })();
  /* 5. לול: פעמון האכלה על הקיר, שלוש צלצולים */
  (function(){
    var rings=0,amp=0,t0=0;
    bx('metal',.5,.04,.04,2.4,2.4,-47.4,0x2a2a2e);bx('metal',.04,.3,.04,2.62,2.28,-47.4,0x2a2a2e);
    var pv=new T.Group();pv.position.set(2.2,2.4,-47.4);AT.add(pv);
    var bm=new T.MeshStandardMaterial({color:0xb8903a,metalness:.8,roughness:.3,side:T.DoubleSide});
    var bell=new T.Mesh(new T.CylinderGeometry(.05,.14,.22,12,1,true),bm);bell.position.y=-.16;pv.add(bell);
    var dm=new T.Mesh(new T.SphereGeometry(.04,8,6),bm);dm.position.y=-.3;pv.add(dm);
    var rope=new T.Mesh(new T.CylinderGeometry(.008,.008,.6,5),new T.MeshStandardMaterial({color:0x8a6a3a}));rope.position.set(0,-.55,0);pv.add(rope);
    hit('at_bell',2.2,1.9,-47.4,.4);
    C.items.at_bell=function(){var I=inv();amp=.35;t0=performance.now()/1000;C.sfx('ok');
      if(I.at_bell){C.toast('🔔 דינג דונג. היונים לא טורחות להרים ראש, כבר אכלו.');return;}
      rings++;if(rings<3){C.toast('🔔 מצלצלים בפעמון ההאכלה ('+rings+'/3). בקצה הלול נשמעים כנפיים.');}
      else giveOnce('at_bell',10,'🕊️ שלוש צלצולים. כל היונים התקבצו לארוחת הערב, והינשופים פקחו עין אחת.');};
    ANIMS.push(function(t){amp*=.985;pv.rotation.x=Math.sin((t-t0)*9)*amp;});
    reg('feedbell','attic_loft');
  })();
  /* 6. גג: עורב על הספסל, לחיצה מבהילה אותו והוא חוזר */
  (function(){
    var g=new T.Group();g.position.set(8.5,3.46,-51.3);AT.add(g);
    var m=new T.MeshStandardMaterial({color:0x16161c,roughness:.7,side:T.DoubleSide});
    var bd=new T.Mesh(new T.SphereGeometry(1,8,6),m);bd.scale.set(.05,.05,.1);bd.position.y=.08;g.add(bd);
    var hd=new T.Mesh(new T.SphereGeometry(1,8,6),m);hd.scale.set(.032,.032,.035);hd.position.set(0,.12,.09);g.add(hd);
    var bk=new T.Mesh(new T.ConeGeometry(.012,.05,5),new T.MeshStandardMaterial({color:0x2a2a30}));bk.rotation.x=Math.PI/2;bk.position.set(0,.115,.14);g.add(bk);
    var tl=new T.Mesh(new T.BoxGeometry(.05,.01,.1),m);tl.position.set(0,.07,-.14);tl.rotation.x=.25;g.add(tl);
    var wg=[-1,1].map(function(s){var w=new T.Mesh(new T.PlaneGeometry(.2,.08),m);w.position.set(s*.1,.09,0);w.rotation.x=-Math.PI/2;g.add(w);return w;});
    var away=0,ret=0,fly0=0;
    hit('at_crow',8.5,3.6,-51.3,.4);
    C.items.at_crow=function(){var now=performance.now();
      if(now<ret){C.toast('🐦‍⬛ העורב כבר בדרכו. הוא יחזור.');return;}
      fly0=now;ret=now+7000;C.sfx('chat');C.toast('🐦‍⬛ קרא! העורב פרש כנפיים והמריא לעבר הירח. אולי יחזור.');};
    ANIMS.push(function(t){var now=performance.now(),u=(now-fly0)/7000;
      if(now>=ret){g.position.set(8.5,3.46,-51.3);g.rotation.y=0;wg[0].rotation.z=wg[1].rotation.z=0;return;}
      var k=u<.45?u/.45:u>.7?(1-u)/.3:1,fl=u<.12||u>.88;
      g.position.set(8.5+Math.sin(u*3.1)*2.5,3.46+Math.sin(Math.min(1,u*1.4)*Math.PI)*1.6*k,-51.3-Math.sin(u*Math.PI)*3.2);g.rotation.y=u<.5?2.6:-2.6+Math.PI;
      var f=Math.sin(t*28)*.9;wg[0].rotation.z=f;wg[1].rotation.z=-f;});
    reg('crow','attic_roof');
  })();
}
/* ---------- תוספות 9: מראה מאובקת, קופת צדקה, סביבוני נייר ותרנגול רוח ---------- */
function furnishExtraC(){
  /* 1. מחסן: מראה עתיקה מכוסה אבק, מנגבים בשלוש לחיצות */
  (function(){
    var mx=-6.0,mz=-36.4,my=1.35;
    bx('dwood',1.0,1.6,.08,mx,my,mz,0x3a2410);bx('brass',.06,1.5,.04,mx-.47,my,mz-.04,0x9a7a30);bx('brass',.06,1.5,.04,mx+.47,my,mz-.04,0x9a7a30);
    var mir=canvasPlane(.84,1.44,mx,my,mz-.046,Math.PI,0,128,224,function(c,w,h){var g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,'#8fa4aa');g.addColorStop(.5,'#c4d2d6');g.addColorStop(1,'#7c8f96');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='rgba(40,30,20,.35)';c.beginPath();c.ellipse(64,150,22,60,0,0,6.3);c.fill();c.beginPath();c.arc(64,70,16,0,6.3);c.fill();},.25);
    var dust=canvasPlane(.84,1.44,mx,my,mz-.052,Math.PI,0,128,224,function(c,w,h){c.fillStyle='rgba(120,108,90,.92)';c.fillRect(0,0,w,h);for(var i=0;i<500;i++){c.fillStyle='rgba(60,50,40,'+Math.random()*.4+')';c.fillRect(Math.random()*w,Math.random()*h,2,2);}},0);
    dust.material.transparent=true;dust.material.depthWrite=false;var wipes=0;
    var MS=['🪞 מרחתם את האבק בשרוול. נראית שכבה דקה של היסטוריה.','🪞 עוד קצת... מתחילה להיגלות מסגרת נחושת ופנים חשדניות.','🪞 המראה נקייה! אתם רואים את עצמכם מחזיקים נר. "גם המראה אוהבת חנוכה".'];
    C.items.at_mirror=function(){var I=inv();if(I.at_mir||wipes>=3){C.toast('🪞 המראה נקייה ונוצצת. תמונה יפה, אל תצחקו.');return;}wipes++;C.sfx('pick');dust.material.opacity=1-wipes/3;
      if(wipes===3){giveOnce('at_mir',10,MS[2]);}else C.toast(MS[wipes-1]);};
    ANIMS.push(function(){var I=C.me&&C.me.inv;if(I&&I.at_mir&&wipes<3){wipes=3;dust.material.opacity=0;}});
    hit('at_mirror',mx,my,mz-.5,.7);feat('store-dusty-mirror');
  })();
  /* 2. גניזה: קופת צדקה ישנה על עמדת עץ */
  (function(){
    var x=11.1,z=-40.6,n=0;
    bx('wood',.5,.8,.5,x,.4,z,0x4a2e18);cy('metal',.13,.13,.3,x,.95,z,0x7a7a82,0,0,12);bx('dwood',.1,.02,.02,x,1.11,z,0x111111);cy('brass',.14,.14,.03,x,1.12,z,0xb8903a,0,0,12);
    C.items.at_pushke=function(){n++;C.sfx('pick');if(n<4)C.toast('🪙 פרוטה נופלת לקופה: צלצול דק. "צדקה תציל ממוות" ('+n+'/4).');else{n=0;giveOnce('at_pk',10,'🪙 הקופה מלאה! מישהו תרם לפני מאה שנה והשאיר פתק: "תודה".');}};
    hit('at_pushke',x,1.0,z,.5);feat('genizah-pushke');
  })();
  /* 3. אולם החנוכה: ארבעה סביבוני נייר תלויים מהתקרה */
  (function(){
    [[-1.9,0x2a5aa8],[-1.1,0xf0e6c8],[1.1,0xc9a24a],[1.9,0x2a5aa8]].forEach(function(q,i){var x=q[0],z=-42.3;
      cy('paper',.004,.004,.8,x,2.65,z,0xcfc6a8,0,0,3);bx('paper',.17,.17,.17,x,2.15,z,q[1],Math.PI/4+i);co('paper',.12,.14,x,1.98,z,q[1],6,Math.PI,0);bx('paper',.03,.08,.03,x,2.28,z,0x6a4a28);});
    decoy(1.5,2.1,-42.3,.7,['🎏 סביבון נייר שילדי הגניזה גזרו לפני שנים. על אחד הצדדים מצוירת אות, והשאר עלו בעשן ובאבק.','הסביבונים מתנדנדים בנחת. "נס גדול היה שם", הם אומרים, ולא מוסיפים פרטים.']);
    feat('main-paper-dreidels');
  })();
  /* 4. גג: תרנגול רוח מסתובב על עמוד */
  (function(){
    var x=11.0,z=-50.0,g=new T.Group(),mt=new T.MeshStandardMaterial({color:0x3a4a4a,roughness:.5,metalness:.7});
    cy('metal',.03,.04,1.5,x,3.75,z,0x2a3434,0,0,6);
    g.position.set(x,4.55,z);AT.add(g);
    var sh=new T.Mesh(new T.BoxGeometry(.9,.04,.04),mt);g.add(sh);var hd=new T.Mesh(new T.ConeGeometry(.08,.2,4),mt);hd.rotation.z=-Math.PI/2;hd.position.x=-.55;g.add(hd);
    var tl=new T.Mesh(new T.BoxGeometry(.3,.28,.015),mt);tl.position.x=.5;g.add(tl);
    var st=new T.Mesh(new T.CircleGeometry(.1,6),new T.MeshBasicMaterial({color:0xd8a64a,side:T.DoubleSide}));st.position.set(0,.14,0);g.add(st);
    ANIMS.push(function(t){g.rotation.y=Math.sin(t*.35)*1.3+Math.sin(t*1.3)*.15;});
    var W=['🌬️ תרנגול הרוח מצביע צפונה: מחר קר ושקט בחוץ, ומחר בערב נר נוסף.','🌬️ הוא חורק קצת, אבל עדיין מכוון נכון. ברוח הזאת הנרות בחוץ לא יחזיקו.'],wn=0;
    C.items.at_vane=function(){C.sfx('chat');C.toast(W[(wn++)%W.length]);};
    hit('at_vane',x,4.5,z,.7);feat('roof-weathervane');
  })();
}

/* ---------- תוספות: קירות ריקים, אפקטים ---------- */
function furnishExtraB(){
  /* 1. גניזה: מתלה גלילי קלף + שלט על הקיר הדרומי */
  (function(){
    push(7.6,0,-36.42,Math.PI);
    bx('dwood',1.7,.95,.04,0,1.2,0,0x3a2614);bx('wood',1.8,.05,.1,0,1.7,.04,0x4a3018);bx('wood',1.8,.05,.1,0,.72,.04,0x4a3018);
    [0,1,2].forEach(function(r){var y=.95+r*.25;bx('wood',1.62,.03,.12,0,y-.07,.07,0x4a3018);
      for(var i=0;i<4;i++){var x=-.58+i*.39+(r%2)*.06;cy('paper',.045,.045,.34,x,y,.08,[0xd8c8a0,0xc8b88a,0xe0d4b0][(i+r)%3],0,Math.PI/2,10,0);bx('dwood',.02,.1,.1,x+.18,y,.08,0x6a4a28);bx('brass',.01,.08,.012,x+.18,y,.14,0xb8903a);}});
    pop();
    sign('שקט! דפים ישנים נחים',1.5,.34,7.6,1.88,-36.4,Math.PI,{fs:44});
    decoy(7.6,1.2,-36.7,.75,['מתלה גלילים 📜 כל גליל קשור בחוט ועליו תווית: "לא לפתוח בלי כפפות". אף אחד לא מצא כפפות.','בגלילים אין קוד סודי, רק רשימות קניות מלפני מאה שנה: שמן, קמח, ועוד שמן.']);
  })();
  /* 2. מחסן: קיר תמונות משפחה ישנות */
  (function(){
    var pos=[[-8.2,1.5],[-7.6,1.5],[-7.0,1.5],[-6.4,1.5],[-7.9,.86],[-7.3,.86],[-6.7,.86]];
    pos.forEach(function(p,i){
      var bg=0x2a1a0e;bx('dwood',.5,.6,.025,p[0],p[1],-36.4,bg);
      canvasPlane(.4,.5,p[0],p[1],-36.42,Math.PI,0,100,125,function(c,W,H){var g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,'#cdb88c');g.addColorStop(1,'#8a7452');c.fillStyle=g;c.fillRect(0,0,W,H);
        var sh=['#3a2a1c','#5a4630','#2a1e12'][i%3];c.fillStyle=sh;c.beginPath();c.ellipse(W/2,H*.82,W*.36,H*.3,0,Math.PI,0);c.fill();c.fillStyle='#dcc59c';c.beginPath();c.ellipse(W/2,H*.42,W*.16,H*.17,0,0,6.3);c.fill();
        c.fillStyle=sh;if(i%3===0){c.beginPath();c.ellipse(W/2,H*.33,W*.18,H*.1,0,Math.PI,0);c.fill();}else if(i%3===1){c.fillRect(W*.28,H*.23,W*.44,H*.05);c.fillRect(W*.35,H*.14,W*.3,H*.1);}else{c.beginPath();c.ellipse(W/2,H*.5,W*.18,H*.2,0,0,Math.PI);c.fill();}
        var v=c.createRadialGradient(W/2,H/2,W*.2,W/2,H/2,W*.75);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(40,20,0,.6)');c.fillStyle=v;c.fillRect(0,0,W,H);},.5);
    });
    sign('אלבום המשפחה',1.1,.26,-7.3,1.9,-36.4,Math.PI,{fs:40});
    decoy(-7.3,1.25,-36.7,.9,['קיר הצילומים 🖼️ שבעה אנשים בחום בצילום ישן. אף אחד לא מחייך, כי הצלם אמר "בלי תזוזות" והמתין שעה.','בתמונה האחרונה מישהו עם סביבון ביד. ילד. הוא הפך לסבא, והסביבון בארגז למטה.']);
  })();
  /* 3. מצפה: כוכב נופל בחלון העגול */
  (function(){
    var tx=C.canvasTex(128,16,function(c,w,h){var g=c.createLinearGradient(0,0,w,0);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.8,'rgba(210,230,255,.7)');g.addColorStop(1,'rgba(255,255,255,1)');c.fillStyle=g;c.fillRect(0,h*.35,w,h*.3);});
    var g=new T.Group();g.position.set(11.88,2.9,-44.4);g.rotation.y=-Math.PI/2;
    var m=new T.Mesh(new T.PlaneGeometry(.8,.07),new T.MeshBasicMaterial({map:tx,transparent:true,blending:T.AdditiveBlending,depthWrite:false,opacity:0}));m.rotation.z=-.55;g.add(m);g.visible=false;AT.add(g);
    ANIMS.push(function(t){var p=((t+2)%8)/1.3;if(p>=1){if(g.visible)g.visible=false;return;}g.visible=true;g.position.z=-44.65+p*1.0;g.position.y=3.0-p*.6;m.material.opacity=Math.sin(p*Math.PI);});
  })();
  /* 4. גג: עשן עולה מהארובות */
  (function(){
    var st=C.canvasTex(64,64,function(c,w,h){var g=c.createRadialGradient(32,32,2,32,32,30);g.addColorStop(0,'rgba(200,200,205,.6)');g.addColorStop(1,'rgba(200,200,205,0)');c.fillStyle=g;c.fillRect(0,0,w,h);});
    var puffs=[];[[10.4,-37.5],[-10.4,-37.5]].forEach(function(q,ci){for(var i=0;i<4;i++){var s=new T.Sprite(new T.SpriteMaterial({map:st,transparent:true,depthWrite:false,opacity:0}));s.position.set(q[0],6.3,q[1]);AT.add(s);puffs.push({s:s,x:q[0],z:q[1],o:i/4,ph:ci*2+i});}});
    ANIMS.push(function(t){puffs.forEach(function(p){var k=(t*.12+p.o)%1;p.s.position.set(p.x+Math.sin(t*.4+p.ph)*.12+k*.9,6.3+k*2.6,p.z);var sc=.5+k*1.6;p.s.scale.set(sc,sc,1);p.s.material.opacity=Math.sin(k*Math.PI)*.45;});});
  })();
}
/* ---------- הרצה ---------- */
C.atY(FY,function(){
  scene.add(AT);AT.position.set(0,FY,0);
  buildShell();buildStairs();buildSky();buildBeams();buildDust();
  furnish();
  flush();
  lamp(-3.5,1.3,-37.5,0xffb870,1.3,11);lamp(-7.5,2.4,-41,0xffa860,1.3,12);lamp(7.5,2.4,-39.5,0xffc880,1.3,12);lamp(0,3.0,-43.5,0xffb060,1.35,12);lamp(0,2.4,-49,0xffc080,1.2,12);lamp(9,5.0,-49,0xa8c0ff,1.1,13);
});
/* מצלמה: בלי גישה גלובלית, תופסים אותה דרך onBeforeRender של רשת שקופה תמיד */
var CAM=null,spy=new T.Mesh(new T.PlaneGeometry(.01,.01),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));spy.frustumCulled=false;spy.onBeforeRender=function(r,sc,cam){CAM=cam;};scene.add(spy);spy.position.set(0,-50,0);
C.winAnim.push(function(t){
  var cam=CAM;if(!cam)return;
  var up=cam.position.y>4.5&&cam.position.y<15&&cam.position.z<-34.05;
  if(AT.visible!==up){AT.visible=up;SCENEOBJ.forEach(function(o){o.visible=up;});}
  if(!up)return;
  if(MOON)MOON.visible=cam.position.y<10;
  LIGHTS.forEach(function(l,i){l.L.intensity=l.base*(1+Math.sin(t*9+l.ph)*0.04+Math.sin(t*23+l.ph*2)*0.03);});
  var a=DUST.geometry.attributes.position.array;for(var i=0;i<DN;i++){a[i*3+1]+=0.0009*(1+(i%3))+Math.sin(t*.5+i)*.0003;a[i*3]+=Math.sin(t*0.3+i)*0.0006;if(a[i*3+1]>3.5)a[i*3+1]=0.2;}
  DUST.geometry.attributes.position.needsUpdate=true;
  BEAMS.forEach(function(b,i){b.material.opacity=.45+Math.sin(t*.7+i)*.08;});
  FLAMES.forEach(function(o){var q=1+Math.sin(t*11+o.ph)*.1+Math.sin(t*19+o.ph*2)*.07;if(o.halo)o.f.scale.set(.6*o.s/6*q,.6*o.s/6*q,1);else o.f.scale.set(.1*o.s*q,.15*o.s*(2-q),1);});
  if(bookHits.length){var fnd=!!(C.me&&C.me.inv&&C.me.inv.at_secret);bookHits.forEach(function(b){b.visible=!fnd;});}
  if(secretDoor){var tgt=(C.me&&C.me.inv&&C.me.inv.at_secret)?-1.75:0;doorAng+=(tgt-doorAng)*.06;secretDoor.rotation.y=doorAng;}
  ANIMS.forEach(function(f){f(t);});
  EXTRA.forEach(function(f){f(t);});
});
/* ===== ריצה שעתית: 5 שדרוגים בעליית הגג (מתלה מעילים, בובת חייט, סוס נדנדה, פעמוני רוח, קן ביצים) ===== */
try{(function(){
  var late=AT.children.length>0;if(late)BT={};
  var hit=function(item,x,y,z,r){var h;C.atY(FY,function(){h=C.mkHit(item,x,y,z,r);});SCENEOBJ.push(h);return h;};
  var decoy=function(x,y,z,r,msgs){C.DECOYS.push({p:[0,0,0],m:msgs});var h=hit('decoy',x,y,z,r);h.userData.di=C.DECOYS.length-1;return h;};
  /* 1. אולם הכניסה: מתלה מעילים עם כובע ומטרייה */
  (function(){
    var x=2.2,z=-36.8;
    cy('dwood',.16,.2,.04,x,.02,z,0x3a2614,0,0,12);cy('dwood',.025,.025,1.7,x,.9,z,0x4a3018,0,0,8);sp('brass',.04,.04,.04,x,1.78,z,0xb8903a,8);
    for(var k=0;k<4;k++){var a=k*Math.PI/2+.4;bx('dwood',.2,.025,.025,x+Math.cos(a)*.09,1.55,z+Math.sin(a)*.09,0x4a3018,-a);}
    cy('cloth',.2,.17,.04,x-.12,1.48,z+.02,0x2a2a38,0,0,12);cy('cloth',.1,.1,.12,x-.12,1.55,z+.02,0x2a2a38,0,0,12);
    bx('cloth',.34,.8,.07,x+.05,1.15,z-.1,0x5a2a2a,.2);bx('cloth',.1,.5,.06,x+.05,.9,z-.12,0x4a2020,.2);
    cy('dwood',.012,.012,.8,x+.3,.42,z+.1,0x222222,.3,0,6);tor('dwood',.05,.012,x+.37,.85,z+.1,0x4a3018,0,0,0,Math.PI);
    decoy(x,1.2,z,.5,['🧥 מתלה מעילים ישן. על הקולב מעיל צמר בצבע בורדו, כובע מגבעת ומטרייה. בעליית גג לא יורד גשם, אבל המטרייה נשארת מסיבות של ביטחון.']);
    C.feat.push('attic_coat_rack');
  })();
  /* 2. המחסן: בובת חייט עם סרט מדידה */
  (function(){
    var x=-10.7,z=-37.4;
    cy('dwood',.14,.17,.04,x,.02,z,0x3a2614,0,0,12);cy('dwood',.02,.02,1.0,x,.54,z,0x4a3018,0,0,8);
    sp('cloth',.17,.3,.12,x,1.25,z,0xd8c8a0,12);sp('cloth',.1,.1,.1,x,1.62,z,0xc8b88a,8);cy('brass',.025,.03,.05,x,1.74,z,0xb8903a,0,0,8);
    tor('cloth',.17,.012,x,1.38,z,0x3a8a4a,Math.PI/2,0,0);bx('cloth',.015,.5,.004,x+.1,1.1,z+.12,0xe8d8a0,0,.1);
    for(var k=0;k<5;k++)sp('brass',.008,.008,.008,x-.05+k*.03,1.3+(k%2)*.04,z+.115,0xdddddd,4);
    decoy(x,1.2,z,.45,['🧵 בובת חייט עם סרט מדידה ירוק ומחטים. מישהו תפר כאן פעם בגדי חג. המידה היחידה שנשארה: "גדול מדי, נקצר מחר".']);
    C.feat.push('attic_dress_form');
  })();
  /* 3. אולם החנוכה: סוס נדנדה - לחיצה מנדנדת אותו */
  var horse=null;
  (function(){
    var x=1.9,z=-44.9;horse=new T.Group();horse.position.set(x,0,z);horse.rotation.y=-Math.PI/2;AT.add(horse);
    var mw=new T.MeshStandardMaterial({color:0x8a5a30,roughness:.8}),md=new T.MeshStandardMaterial({color:0x2a1a0e,roughness:.9}),mc=new T.MeshStandardMaterial({color:0xb83a3a,roughness:1});
    function add(g,m,px,py,pz,sx,sy,sz,rx){var o=new T.Mesh(g,m);o.position.set(px,py,pz);o.scale.set(sx,sy,sz);if(rx)o.rotation.x=rx;horse.add(o);}
    var bg=new T.BoxGeometry(1,1,1),cg=new T.CylinderGeometry(1,1,1,8);
    [-1,1].forEach(function(s){var o=new T.Mesh(new T.TorusGeometry(.5,.02,5,14,Math.PI),md);o.rotation.set(0,Math.PI/2,Math.PI);o.position.set(s*.12,.55,0);horse.add(o);});
    add(bg,mw,0,.62,0,.2,.2,.55);add(bg,mw,0,.78,.34,.14,.34,.16,-.4);add(bg,mw,0,.95,.44,.14,.14,.26);add(bg,mc,0,.7,0,.22,.04,.3);
    add(bg,md,0,1.06,.4,.03,.12,.18);add(bg,md,0,.78,-.3,.04,.24,.04,.5);
    [[-1,1],[1,1],[-1,-1],[1,-1]].forEach(function(p){add(cg,mw,p[0]*.08,.4,p[1]*.2,.02,.2,.02,p[1]*.2);});
    var eg=new T.SphereGeometry(1,6,5);add(eg,md,.075,1.0,.52,.015,.015,.015);add(eg,md,-.075,1.0,.52,.015,.015,.015);
    var tl=0,ang=0,vel=0;
    hit('at_horse',x,.7,z,.55);
    C.items.at_horse=function(){vel=.09;C.sfx('chat');C.toast('🐴 סוס הנדנדה חורק ונדנד קדימה ואחורה. הוא עדיין זוכר את הילדים.');};
    ANIMS.push(function(t){if(Math.abs(vel)<.0004&&Math.abs(ang)<.002)return;vel+=-ang*.06;vel*=.975;ang+=vel;horse.rotation.z=ang;});
    C.feat.push('attic_rocking_horse');
  })();
  /* 4. הגג: פעמוני רוח על מעמד */
  (function(){
    var x=7.0,z=-47.0,y0=3;
    cy('dwood',.03,.04,1.9,x,y0+.95,z,0x3a2614,0,0,8);bx('dwood',.8,.04,.04,x+.35,y0+1.88,z,0x3a2614);
    var g=new T.Group();g.position.set(x+.35,y0+1.86,z);AT.add(g);
    var mb=new T.MeshStandardMaterial({color:0xb8a060,metalness:.8,roughness:.3});
    var rods=[];[[-.3,.55],[-.15,.7],[0,.5],[.15,.75],[.3,.6]].forEach(function(r,i){
      var gr=new T.Group();gr.position.set(r[0],0,0);g.add(gr);
      gr.add(new T.Mesh(new T.CylinderGeometry(.004,.004,.2,4),new T.MeshBasicMaterial({color:0x888888})));gr.children[0].position.y=-.1;
      var rod=new T.Mesh(new T.CylinderGeometry(.012,.012,r[1],6),mb);rod.position.y=-.2-r[1]/2;gr.add(rod);rods.push(gr);});
    var ck=0;hit('at_chimes',x+.35,y0+1.4,z,.6);
    C.items.at_chimes=function(){ck=1;C.sfx('ok');C.toast('🎐 פעמוני הרוח מצלצלים בעדינות מעל הגג.');};
    ANIMS.push(function(t){ck*=.985;rods.forEach(function(r,i){r.rotation.z=Math.sin(t*1.3+i*1.1)*.05+Math.sin(t*9+i*2)*.15*ck;r.rotation.x=Math.cos(t*1.1+i)*.04;});});
    C.feat.push('attic_wind_chimes');
  })();
  /* 5. לול היונים: קן קש עם ביצים ושלט */
  (function(){
    var x=2.0,z=-50.9;
    for(var k=0;k<14;k++){var a=k/14*Math.PI*2;bx('paper',.34,.025,.03,x+Math.cos(a)*.26,.06+(k%3)*.012,z+Math.sin(a)*.26,[0xc8a850,0xb89840,0xd8b860][k%3],-a+Math.PI/2);}
    cy('paper',.24,.2,.05,x,.03,z,0xb89840,0,0,14);
    [[-.07,.04],[.07,.02],[0,-.08]].forEach(function(e,i){sp('paper',.045,.06,.045,x+e[0],.1,z+e[1],[0xf0e8d8,0xe8dcc0,0xf0ece0][i],8);});
    sign('ביצים! נא לא להפריע',.9,.22,x,.3,-50.45,0,{fs:40});bx('wood',.04,.19,.04,x-.38,.095,-50.47,0x5a3a1c);bx('wood',.04,.19,.04,x+.38,.095,-50.47,0x5a3a1c);
    decoy(x,.2,z,.4,['🥚 קן עם שלוש ביצים. היונה יושבת עליהן רוב היום, ועכשיו יצאה לסידורים. לא נוגעים.']);
    C.feat.push('attic_nest');
  })();
  if(late)flush();
})();}catch(e){console.warn('attic hourly block',e);}
/* ===== ריצה 2026-12-08 (ג): 7 שדרוגים בעליית הגג ===== */
try{(function(){
  var late=AT.children.length>0;if(late)BT={};
  var hit=function(item,x,y,z,r){var h;C.atY(FY,function(){h=C.mkHit(item,x,y,z,r);});SCENEOBJ.push(h);return h;};
  function reg3(id,rm){C.feat=C.feat||{};C.feat['attic_'+id]=rm;feat('run3-'+id);}
  /* 1. המחסן: משחק "סלילי החוט" - זיכרון רצף צבעים */
  (function(){
    var COLS=[['#c0392b','אדום'],['#2e86c1','כחול'],['#27ae60','ירוק'],['#f1c40f','צהוב']];
    function f(box,done){
      var g={dead:false,won:false},seq=[],pos=0,busy=true,tm=[],btns=[],i;
      function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
      box.textContent='';box.style.direction='rtl';
      el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','🧵 סלילי החייט',box);
      var info=el('div','font-size:14px;opacity:.85;margin:0 0 8px;text-align:center','החייט הדליק את הסלילים לפי סדר. צפו וחזרו עליו בדיוק.',box);
      var grid=el('div','display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;max-width:240px;margin:0 auto',null,box);
      for(i=0;i<4;i++)seq.push(Math.floor(Math.random()*4));
      function lit(k,on){btns[k].style.opacity=on?'1':'.55';btns[k].style.transform=on?'scale(1.08)':'none';}
      function show(){busy=true;pos=0;info.textContent='צפו...';seq.forEach(function(k,n){tm.push(setTimeout(function(){if(g.dead)return;lit(k,1);try{C.sfx('pick');}catch(e){}},500+n*700));tm.push(setTimeout(function(){lit(k,0);},500+n*700+450));});
        tm.push(setTimeout(function(){if(g.dead)return;busy=false;info.textContent='עכשיו אתם!';},500+seq.length*700));}
      function press(k){if(g.won)return;lit(k,1);setTimeout(function(){lit(k,0);},180);
        if(k!==seq[pos]){busy=true;info.textContent='טעות. החייט מראה שוב.';try{C.sfx('bad');}catch(e){}tm.push(setTimeout(function(){if(!g.dead)show();},900));return;}
        try{C.sfx('pick');}catch(e){}pos++;if(pos===seq.length){g.won=true;g.dead=true;tm.forEach(clearTimeout);done('הסלילים נשזרו בסדר הנכון.');}}
      COLS.forEach(function(c,k){var b=el('button','min-height:64px;border-radius:50%;border:3px solid #fff3;background:radial-gradient(circle at 35% 30%,#fff6,'+c[0]+' 55%);color:#fff;font-size:14px;font-weight:bold;opacity:.55;cursor:pointer;touch-action:manipulation',c[1],grid);b.onclick=function(){if(!busy)press(k);};btns.push(b);});
      g.solve=function(){if(g.won)return;tm.forEach(clearTimeout);g.dead=false;busy=false;pos=0;seq.forEach(function(k){if(!g.won)press(k);});};
      f.last=g;show();
    }
    f.roomId='attic_store';f.solveForTest=function(box){if(f.last&&f.last.solve)f.last.solve(box);};
    C.roomGames=C.roomGames||{};C.roomGames.attic_store=f;feat('store-spools-game');
  })();
  /* 2. אולם הכניסה: עכביש יורד על חוט, לחיצה מעלה אותו */
  (function(){
    var x=-1.3,z=-38.1,y0=3.0,gsp=new T.Group();gsp.position.set(x,y0,z);AT.add(gsp);
    var th=new T.Mesh(new T.CylinderGeometry(.002,.002,1,3),new T.MeshBasicMaterial({color:0xcfcfcf}));th.position.y=-.5;gsp.add(th);
    var bm=new T.MeshStandardMaterial({color:0x151210,roughness:.9}),bd=new T.Mesh(new T.SphereGeometry(.05,8,6),bm);bd.position.y=-1.03;gsp.add(bd);
    var hd=new T.Mesh(new T.SphereGeometry(.018,6,5),bm);hd.position.set(0,-1.03,.035);gsp.add(hd);
    var lg=new T.Mesh(new T.TorusGeometry(.05,.004,3,8,Math.PI),bm);lg.rotation.set(0,0,0);lg.position.y=-1.03;gsp.add(lg);
    var len=.3,tg=.3,h=hit('at_spider',x,y0-.9,z,.4);
    C.items.at_spider=function(){tg=.12;setTimeout(function(){tg=.3+Math.random()*.8;},3000);C.sfx('chat');C.toast('🕷️ העכביש נבהל וטיפס בחזרה לקורה. הוא לא מזיק, רק מתחיל סיפורים.');};
    ANIMS.push(function(t){len+=(tg-len)*.04;if(Math.abs(tg-len)<.003&&Math.random()<.004)tg=.3+Math.random()*.9;th.scale.y=Math.max(.05,len);th.position.y=-len/2;var y=-len-.03;bd.position.y=y;hd.position.y=y;lg.position.y=y;h.position.y=y0+y+FY;});
    reg3('spider','attic_hall');
  })();
  /* 3. אולם החנוכה: תיבת צעצועים עם בובת קפיץ שקופצת */
  (function(){
    var x=-2.2,z=-42.5;
    bx('wood',.6,.34,.4,x,.17,z,0x7a3a2a);bx('wood',.62,.04,.42,x,.36,z,0x8a4a30);bx('brass',.06,.07,.02,x,.28,z+.2,0xc9a24a);
    var sp0=new T.Group();sp0.position.set(x+.1,.37,z);AT.add(sp0);
    var jm=new T.MeshStandardMaterial({color:0xd84a3a,roughness:.8}),fm=new T.MeshStandardMaterial({color:0xe8c8a0,roughness:.8});
    var sc=new T.Mesh(new T.CylinderGeometry(.012,.012,1,6),new T.MeshStandardMaterial({color:0x999999,metalness:.7,roughness:.4}));sc.position.y=.5;sp0.add(sc);
    var hd=new T.Mesh(new T.SphereGeometry(.06,8,6),fm);hd.position.y=1;sp0.add(hd);var hat=new T.Mesh(new T.ConeGeometry(.05,.12,8),jm);hat.position.y=1.08;sp0.add(hat);
    var u=0,dir=0;hit('at_jack',x,.45,z,.4);
    C.items.at_jack=function(){dir=1;C.sfx('ok');C.toast('🤡 קפיץ! בובת קפיץ קפצה מהתיבה. כמעט נבהלתם.');setTimeout(function(){dir=-1;},1800);};
    ANIMS.push(function(){if(!dir&&u===0){sp0.visible=false;return;}sp0.visible=true;u+=dir*.12;if(u>1){u=1+Math.sin(performance.now()*.03)*0;}if(u<=0){u=0;dir=0;}var k=Math.max(.02,Math.min(1,u))*.4;sp0.scale.y=k;hd.scale.y=1/Math.max(.2,k*2.5);sp0.position.y=.37;sp0.rotation.z=dir>0?Math.sin(performance.now()*.03)*.08:0;});
    sp0.visible=false;reg3('jackbox','attic_main');
  })();
  /* 4. לול: פנס נייר תלוי עם להבה */
  (function(){
    var x=-2.45,y=1.7,z=-48.6;
    bx('dwood',.04,.04,.28,x+.06,y+.35,z,0x3a2614);cy('dwood',.004,.004,.2,x+.15,y+.25,z,0x333333,0,0,4);
    cy('paper',.08,.08,.18,x+.15,y,z,0xe8c070,0,0,10);cy('brass',.085,.085,.015,x+.15,y+.1,z,0xb8903a,0,0,10);cy('brass',.085,.085,.015,x+.15,y-.1,z,0xb8903a,0,0,10);
    var f=new T.Sprite(new T.SpriteMaterial({map:flameTexM,blending:T.AdditiveBlending,transparent:true,depthWrite:false}));f.scale.set(.07,.1,1);f.position.set(x+.15,y-.03,z);AT.add(f);FLAMES.push({f:f,ph:2.2,s:.7});
    hit('decoy',x+.15,y,z,.3);C.DECOYS.push({p:[0,0,0],m:['🏮 פנס נייר ישן תלוי על קרס. הלהבה קטנה ויציבה, כדי שהיונים לא יבהלו.']});SCENEOBJ[SCENEOBJ.length-1].userData.di=C.DECOYS.length-1;
    reg3('paperlamp','attic_loft');
  })();
  /* 5. המצפה: גלובוס עתיק על מעמד, לחיצה מסובבת */
  (function(){
    var x=10.8,z=-44.7;
    cy('dwood',.14,.17,.04,x,.02,z,0x3a2614,0,0,12);cy('dwood',.025,.025,.7,x,.38,z,0x4a3018,0,0,8);
    var gl=new T.Group();gl.position.set(x,.95,z);AT.add(gl);
    var tx=C.canvasTex(128,64,function(c,w,h){c.fillStyle='#2a5a7a';c.fillRect(0,0,w,h);c.fillStyle='#8a9a5a';for(var i=0;i<14;i++){c.beginPath();c.ellipse(Math.random()*w,8+Math.random()*(h-16),5+Math.random()*14,4+Math.random()*9,Math.random()*3,0,6.3);c.fill();}c.fillStyle='rgba(255,255,255,.5)';c.fillRect(0,0,w,5);c.fillRect(0,h-5,w,5);});
    var gm=new T.Mesh(new T.SphereGeometry(.22,16,12),new T.MeshStandardMaterial({map:tx,roughness:.7}));gm.rotation.z=.4;gl.add(gm);
    tor('brass',.25,.012,x,.95,z,0xb8903a,0,Math.PI/2,.4);
    var spd=.004;hit('at_globe',x,.95,z,.4);
    C.items.at_globe=function(){spd=.12;C.sfx('chat');C.toast('🌍 הגלובוס מסתובב. הגבולות עליו מיושנים, אבל הים נשאר באותו מקום.');};
    ANIMS.push(function(){spd+=(.004-spd)*.02;gm.rotation.y+=spd;});
    reg3('globe','attic_obs');
  })();
  /* 6. הגניזה: ספל תה עם אדים על שרפרף */
  (function(){
    var x=10.9,z=-40.9;
    cy('dwood',.17,.17,.04,x,.4,z,0x5a3a1c,0,0,12);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(q){cy('dwood',.014,.018,.4,x+q[0]*.1,.2,z+q[1]*.1,0x4a2e18,0,0,5);});
    cy('stone',.045,.035,.08,x,.46,z,0xe8e0d0,0,0,10);tor('stone',.03,.008,x+.05,.46,z,0xe8e0d0,0,0,0);cy('stone',.036,.036,.004,x,.495,z,0x6a3a1a,0,0,10);cy('stone',.08,.08,.01,x,.425,z,0xe8e0d0,0,0,12);
    var st=C.canvasTex(32,32,function(c,w,h){var gr=c.createRadialGradient(16,16,1,16,16,15);gr.addColorStop(0,'rgba(255,255,255,.6)');gr.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=gr;c.fillRect(0,0,32,32);});
    var pf=[0,1,2].map(function(i){var s=new T.Sprite(new T.SpriteMaterial({map:st,transparent:true,depthWrite:false,opacity:0}));AT.add(s);return s;});
    var cold=false;hit('at_tea',x,.47,z,.3);
    C.items.at_tea=function(){C.sfx('pick');C.toast(cold?'🍵 התה כבר קר. מי שותה תה בגניזה בכלל?':'🍵 ספל תה חם עם נענע. מישהו יצא באמצע ההפסקה והשאיר אותו כאן.');cold=!cold&&Math.random()<.3;};
    ANIMS.push(function(t){pf.forEach(function(s,i){var k=(t*.35+i/3)%1;s.position.set(x+Math.sin(t+i*2)*.02,.52+k*.28,z);var sz=.04+k*.08;s.scale.set(sz,sz,1);s.material.opacity=cold?0:Math.sin(k*Math.PI)*.5;});});
    reg3('teacup','attic_genizah');
  })();
  /* 7. הגג: עציץ גרניום ושלט */
  (function(){
    var x=10.5,z=-50.4,y=3;
    cy('stone',.13,.09,.2,x,y+.1,z,0xa8582f,0,0,12);cy('stone',.14,.14,.025,x,y+.21,z,0xb8683a,0,0,12);
    for(var k=0;k<7;k++){var a=k/7*6.28;sp('cloth',.07,.025,.05,x+Math.cos(a)*.1,y+.3+(k%2)*.05,z+Math.sin(a)*.1,0x3a7a3a,6,[0,-a,.4]);}
    for(var j=0;j<4;j++)sp('cloth',.04,.04,.04,x+Math.cos(j*1.7)*.06,y+.4+(j%2)*.04,z+Math.sin(j*1.7)*.06,0xd83a4a,6);
    hit('decoy',x,y+.3,z,.35);C.DECOYS.push({p:[0,0,0],m:['🌺 עציץ גרניום אדום שגדל בכל זאת על הגג, בין האבנים והרוח. חזק יותר ממה שנראה.']});SCENEOBJ[SCENEOBJ.length-1].userData.di=C.DECOYS.length-1;
    reg3('geranium','attic_roof');
  })();
  if(late)flush();
})();}catch(e){console.warn('attic run3 block',e);}
/* ===== ריצה שעתית 2026-12-08 (ב): נרות חנוכה, זיכרון אורות, מנעול משפחתי, טלסקופ, מובייל יונים, שבשבת ===== */
try{(function(){
  var late=AT.children.length>0;if(late)BT={};
  var hit=function(item,x,y,z,r){var h;C.atY(FY,function(){h=C.mkHit(item,x,y,z,r);});SCENEOBJ.push(h);return h;};
  /* 1. אולם הכניסה: מדף נרות. מדליקים משמאל לימין לפי השלט, טעות מכבה הכול (+15) */
  (function(){
    bx('dwood',.2,.05,.9,2.55,1.1,-39.2,0x4a3018);bx('dwood',.04,.05,.9,2.47,1.06,-39.2,0x3a2614);
    var fm=new T.MeshBasicMaterial({color:0xffc060}),fg=new T.ConeGeometry(.018,.07,5),fl=[],n=0;
    for(var i=0;i<4;i++){
      var cz=-38.85-i*.2;
      cy('paper',.024,.024,.15,2.55,1.2,cz,[0xe8e0c8,0xd8d0b0,0xf0e8d0,0xe0d8c0][i],0,0,8);
      var f=new T.Mesh(fg,fm);f.position.set(2.55,1.32,cz);f.visible=false;AT.add(f);fl.push(f);
      var h=hit('at_hcandle',2.5,1.25,cz,.11);h.userData.k=i;
    }
    sign('ליל רביעי\nמדליקים משמאל לימין',.9,.34,2.6,1.62,-39.2,-Math.PI/2,{fs:34});
    function shown(){var I=C.me&&C.me.inv;return !!(I&&I.at_hc);}
    C.items.at_hcandle=function(h){
      if(shown()){C.toast('🕯️ ארבעת הנרות דולקים, והאולם מרגיש קצת פחות נטוש.');return;}
      var k=h.userData.k;
      if(k===n){fl[k].visible=true;n++;C.sfx('pick');
        if(n===4)giveOnce('at_hc',15,'🕯️ ארבעה נרות דולקים לפי הסדר. הלהבות מרקדות בשמחה.');
      }else{n=0;fl.forEach(function(f){f.visible=false;});C.sfx('bad');C.toast('💨 הנרות כבו בבת אחת. נסו שוב, ושימו לב לכיוון.');}
    };
    ANIMS.push(function(t){if(shown()&&!fl[0].visible)fl.forEach(function(f){f.visible=true;});
      if(fl[0].visible){var q=1+Math.sin(t*12)*.12;fl.forEach(function(f,i){f.scale.set(1,q+Math.sin(t*17+i)*.1,1);});}});
    C.feat.push('attic_hall_candles');
  })();
  /* 2. אולם החנוכה: לוח "זיכרון אורות". זוכרים רצף של ארבעה צבעים (+20) */
  (function(){
    var cols=[0xd83a3a,0x3a8ad8,0x3ab84a,0xe8c030],btn=[],dim=[0x4a1818,0x18304a,0x184a20,0x4a4010];
    bx('dwood',.06,.34,1.0,2.6,1.4,-42.4,0x2a1a0e);
    for(var i=0;i<4;i++){
      var m=new T.Mesh(new T.PlaneGeometry(.2,.2),new T.MeshBasicMaterial({color:dim[i]}));
      m.position.set(2.565,1.4,-42.4+(i-1.5)*.22);m.rotation.y=-Math.PI/2;AT.add(m);btn.push(m);
      var h=hit('at_sbtn',2.5,1.4,-42.4+(i-1.5)*.22,.12);h.userData.k=i;
    }
    sp('brass',.04,.04,.04,2.55,1.12,-42.4,0xb8903a,8);hit('at_sstart',2.5,1.12,-42.4,.12);
    sign('זיכרון אורות\nלחצו על הנחושת',1.0,.3,2.6,1.78,-42.4,-Math.PI/2,{fs:32});
    var st=0,seq=[],pos=0,nx=0,fk=-1,fe=0;
    function lit(k,on){btn[k].material.color.setHex(on?cols[k]:dim[k]);}
    function flash(k,ms){if(fk>=0)lit(fk,false);fk=k;lit(k,true);fe=performance.now()+ms;C.sfx('pick');}
    C.items.at_sstart=function(){if(st!==0)return;seq=[Math.floor(Math.random()*4)];pos=0;st=1;nx=performance.now()+500;C.toast('💡 צפו ברצף...');};
    C.items.at_sbtn=function(h){
      if(st!==2)return;var k=h.userData.k;flash(k,250);
      if(k!==seq[pos]){st=0;C.sfx('bad');C.toast('❌ הרצף נשכח. לוחצים על הנחושת ומתחילים מחדש.');return;}
      pos++;
      if(pos===seq.length){
        if(seq.length>=4){st=0;if(!giveOnce('at_simon',20,'🌈 זכרתם את כל הרצף! הלוח זוהר בחגיגיות.'))C.toast('🌈 שוב הצלחתם. הלוח מרוצה.');}
        else{seq.push(Math.floor(Math.random()*4));pos=0;st=1;nx=performance.now()+900;C.toast('👏 נכון! הרצף מתארך...');}
      }
    };
    ANIMS.push(function(){
      if(st===0&&fk<0)return;var now=performance.now();
      if(fk>=0&&now>fe){lit(fk,false);fk=-1;}
      if(st===1&&fk<0&&now>=nx){
        if(pos<seq.length){flash(seq[pos],450);pos++;nx=now+750;}
        else{st=2;pos=0;C.toast('🎯 תורכם!');}
      }
    });
    C.feat.push('attic_main_simon');
  })();
  /* 3. המחסן: מנעול משפחתי עם שלוש גלגלות ספרות. הרמזים בחדר עצמו (+20) */
  (function(){
    var X=-11.5,Z=-42.3,dg=[0,0,0],goal=[7,5,1],ms=[],lamp=null;
    bx('dwood',.14,.5,.8,X,1.3,Z,0x3a2614);bx('brass',.02,.5,.04,X+.06,1.3,Z-.4,0xb8903a);bx('brass',.02,.5,.04,X+.06,1.3,Z+.4,0xb8903a);
    function dtex(){return C.canvasTex(320,64,function(c,w,h){c.fillStyle='#e8dcc0';c.fillRect(0,0,w,h);c.fillStyle='#2a1a0e';c.font='bold 44px Arial';c.textAlign='center';c.textBaseline='middle';for(var i=0;i<10;i++)c.fillText(''+i,i*32+16,34);});}
    for(var i=0;i<3;i++){
      var tx=dtex();tx.repeat.set(.1,1);tx.offset.x=0;
      var m=new T.Mesh(new T.PlaneGeometry(.17,.26),new T.MeshBasicMaterial({map:tx}));
      m.position.set(X+.075,1.3,Z-.24+i*.24);m.rotation.y=Math.PI/2;AT.add(m);ms.push(m);
      var h=hit('at_ldial',X+.15,1.3,Z-.24+i*.24,.13);h.userData.k=i;
    }
    lamp=new T.Mesh(new T.SphereGeometry(.03,6,5),new T.MeshBasicMaterial({color:0x4a1818}));lamp.position.set(X+.075,1.6,Z);AT.add(lamp);
    sign('מנעול משפחתי\nתמונות · מחטים · בובות',1.0,.3,X+.04,1.82,Z,Math.PI/2,{fs:30});
    function done(){var I=C.me&&C.me.inv;return !!(I&&I.at_lbox);}
    C.items.at_ldial=function(h){
      var k=h.userData.k;dg[k]=(dg[k]+1)%10;ms[k].material.map.offset.x=dg[k]*.1;C.sfx('pick');
      if(dg[0]===goal[0]&&dg[1]===goal[1]&&dg[2]===goal[2]){
        lamp.material.color.setHex(0x3aff6a);
        if(!giveOnce('at_lbox',20,'🔓 קליק! המנעול המשפחתי נפתח. בפנים רק עוד אבק, וחיוך של סבתא.'))C.toast('🔓 המנעול כבר פתוח.');
      }else lamp.material.color.setHex(0x4a1818);
    };
    ANIMS.push(function(){if(done()&&lamp.material.color.getHex()!==0x3aff6a)lamp.material.color.setHex(0x3aff6a);});
    C.feat.push('attic_store_lockbox');
  })();
  /* 4. המצפה: טלסקופ על חצובה. חמש תצפיות שונות מזכות בבונוס (+10) */
  (function(){
    var x=10.2,z=-43.1;
    for(var k=0;k<3;k++){var a=k*2.094+.5;cy('dwood',.015,.02,1.1,x+Math.cos(a)*.14,.52,z+Math.sin(a)*.14,0x3a2614,Math.sin(a)*.18,-Math.cos(a)*.18,6);}
    bx('brass',.08,.05,.08,x,1.08,z,0xb8903a);
    var g=new T.Group();g.position.set(x,1.16,z);AT.add(g);
    var tube=new T.Mesh(new T.CylinderGeometry(.045,.06,.7,10),new T.MeshStandardMaterial({color:0x2a4a6a,roughness:.5,metalness:.4}));tube.rotation.x=Math.PI/2;tube.position.z=-.3;g.add(tube);
    var ring=new T.Mesh(new T.TorusGeometry(.065,.012,5,10),new T.MeshStandardMaterial({color:0xb8903a,metalness:.8,roughness:.3}));ring.position.z=-.66;g.add(ring);
    var T5=[[-1.2,.5,'🔭 קבוצת הדוב הגדול מנצנצת, ומשם אפשר לחשב איפה צפון.'],[-.4,.7,'🔭 ירח דק שנראה כמו חיוך. בחנוכה הלילות חשוכים, כי הירח כמעט לא נראה.'],[.5,.35,'🔭 כוכב אדום וחם, כנראה מאדים, מחזיק פנס בחושך.'],[1.3,.6,'🔭 להקת ציפורים חוצה את הירח בדממה.'],[2.4,.45,'🔭 מישהו על גג הבית ממול מנופף אליכם. נופפו בחזרה.']];
    var cur=0,tgY=0,tgX=.3;
    hit('at_tele',x,1.2,z,.5);
    C.items.at_tele=function(){
      var I=C.me.inv=C.me.inv||{},k=Math.floor(Math.random()*5);if(k===cur)k=(k+1)%5;cur=k;tgY=T5[k][0];tgX=T5[k][1];C.sfx('chat');
      var m=(I.at_tele||0)|(1<<k);I.at_tele=m;C.saveMe();
      C.toast(T5[k][2]);if(m===31)giveOnce('at_tele5',10,'🌌 ראיתם את כל חמש התצפיות. אסטרונומים בעליית הגג!');
    };
    ANIMS.push(function(){g.rotation.y+=(tgY-g.rotation.y)*.06;g.rotation.x+=(tgX-g.rotation.x)*.06;});
    C.feat.push('attic_obs_telescope');
  })();
  /* 5. הלול: מובייל יונים מנייר מסתובב מהקורה, לחיצה מסובבת מהר ויונה מנהמת */
  (function(){
    var g=new T.Group();g.position.set(.9,2.3,-47.0);AT.add(g);
    var sm=new T.MeshStandardMaterial({color:0x8a7a5a,roughness:1}),dm=new T.MeshStandardMaterial({color:0xf0ece0,roughness:1,side:T.DoubleSide});
    var s=new T.Mesh(new T.CylinderGeometry(.005,.005,.5,4),sm);s.position.y=.25;g.add(s);
    var r=new T.Mesh(new T.TorusGeometry(.32,.01,4,18),sm);r.rotation.x=Math.PI/2;r.position.y=-.05;g.add(r);
    var bg=new T.SphereGeometry(1,8,6),wg=new T.PlaneGeometry(.16,.07),wings=[];
    for(var i=0;i<4;i++){
      var a=i*Math.PI/2,d=new T.Group();d.position.set(Math.cos(a)*.32,-.28,Math.sin(a)*.32);d.rotation.y=-a;g.add(d);
      var th=new T.Mesh(new T.CylinderGeometry(.003,.003,.22,3),sm);th.position.y=.15;d.add(th);
      var b=new T.Mesh(bg,dm);b.scale.set(.05,.032,.028);d.add(b);
      var w=new T.Mesh(wg,dm);w.position.set(0,.02,0);w.rotation.x=-Math.PI/2;d.add(w);wings.push(w);
    }
    var sp0=.3,vel=0;hit('at_mobile',.9,2.0,-47.0,.5);
    C.items.at_mobile=function(){vel=2.2;C.sfx('chat');C.toast('🕊️ מובייל היונים מסתובב מהר, ומישהו בקן עונה לו בגוּ-גוּ.');};
    ANIMS.push(function(t){vel*=.985;g.rotation.y+=(sp0+vel)*.016;var f=Math.sin(t*(2+vel*3))*(.25+Math.min(vel,1.5)*.3);wings.forEach(function(w,i){w.rotation.z=f*(i%2?1:-1);});g.position.y=2.3+Math.sin(t*.8)*.02;});
    C.feat.push('attic_loft_mobile');
  })();
  /* 6. הגג: שבשבת תרנגול מסתובבת ברוח, לחיצה מסובבת מהר */
  (function(){
    var x=9.2,z=-49.6,y0=3;
    cy('metal',.02,.03,1.7,x,y0+.85,z,0x4a4a52,0,0,8);
    bx('metal',.7,.02,.02,x,y0+1.45,z,0x4a4a52);bx('metal',.02,.02,.7,x,y0+1.45,z,0x4a4a52);sp('brass',.04,.04,.04,x,y0+1.7,z,0xb8903a,8);
    var g=new T.Group();g.position.set(x,y0+1.82,z);AT.add(g);
    var mm=new T.MeshStandardMaterial({color:0x2a2a30,roughness:.6,metalness:.6}),mr=new T.MeshStandardMaterial({color:0xb83a2a,roughness:.7});
    var sh=new T.Mesh(new T.BoxGeometry(.8,.015,.015),mm);g.add(sh);
    var hd=new T.Mesh(new T.ConeGeometry(.06,.18,4),mm);hd.rotation.z=-Math.PI/2;hd.position.x=.45;g.add(hd);
    var tl=new T.Mesh(new T.BoxGeometry(.02,.3,.26),mm);tl.position.set(-.4,0,0);g.add(tl);
    var bd=new T.Mesh(new T.SphereGeometry(1,8,6),mm);bd.scale.set(.1,.07,.05);bd.position.set(.08,.08,0);g.add(bd);
    var cb=new T.Mesh(new T.BoxGeometry(.04,.05,.012),mr);cb.position.set(.15,.17,0);g.add(cb);
    var an=0,vel=0;hit('at_vane',x,y0+1.8,z,.6);
    C.items.at_vane=function(){vel=.35;C.sfx('chat');C.toast('🐓 התרנגול על השבשבת מסתובב כמו משוגע, ואז מצביע לכיוון הרוח.');};
    ANIMS.push(function(t){vel*=.98;an+=vel+.004;g.rotation.y=an+Math.sin(t*.4)*.3;});
    C.feat.push('attic_roof_vane');
  })();
  if(late)flush();
})();}catch(e){console.warn('attic hourly block 2',e);}
/* ===== ריצה 2026-12-08 (סוכן חוץ): 4 משחקי חדר ו-4 תוספות בעליית הגג ===== */
try{(function(){
  var hit=function(item,x,y,z,r){var h;C.atY(FY,function(){h=C.mkHit(item,x,y,z,r);});SCENEOBJ.push(h);return h;};
  function ft(id){(C.feats=C.feats||[]).push('attic:'+id);}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function rnd(n){return Math.floor(Math.random()*n);}
  function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=rnd(i+1),t=a[i];a[i]=a[j];a[j]=t;}return a;}
  function snd(k){try{C.sfx(k);}catch(e){}}
  var BTN='overflow:hidden;padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:20px;cursor:pointer;touch-action:manipulation;';
  function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
  var lastG={};
  function def(id,fn){
    var f=function(box,done){var g={dead:false,won:false};if(lastG[id])lastG[id].dead=true;lastG[id]=g;
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};fn(box,g);};
    f.roomId=id;f.solveForTest=function(){var g=lastG[id];if(g&&g.solve)g.solve();};
    C.roomGames=C.roomGames||{};C.roomGames[id]=f;ft('mgo:'+id);
  }

  /* 1. אולם הכניסה: מבוך האבק - מובילים את הנר דרך מבוך 5x5 אל החנוכייה */
  def('attic_hall',function(box,g){
    head(box,'🕸️ מבוך האבק','הובילו את הנר 🕯️ דרך קורי העכביש אל החנוכייה 🕎. הקירות הכהים חוסמים.');
    var N=5,open=[],seen=[],r,c,i;
    for(i=0;i<N*N;i++){open.push([0,0,0,0]);seen.push(0);}
    var DR=[-1,0,1,0],DC=[0,1,0,-1];
    (function carve(r0,c0){seen[r0*N+c0]=1;shuf([0,1,2,3]).forEach(function(d){var rr=r0+DR[d],cc=c0+DC[d];if(rr<0||cc<0||rr>=N||cc>=N||seen[rr*N+cc])return;open[r0*N+c0][d]=1;open[rr*N+cc][(d+2)%4]=1;carve(rr,cc);});})(0,0);
    var pos=0,cells=[];
    var wrap=el('div','display:grid;grid-template-columns:repeat(5,48px);grid-auto-rows:48px;gap:0;margin:0 auto;width:240px;direction:ltr;background:#2a1c10;border:3px solid #6a4a2a',null,box);
    for(i=0;i<N*N;i++){var cl=el('div','position:relative;font-size:26px;line-height:48px;text-align:center;box-sizing:border-box;background:#c8b48a;',null,wrap);var o=open[i],D='4px solid #2a1c10';
      cl.style.borderTop=o[0]?'0':D;cl.style.borderRight=o[1]?'0':D;cl.style.borderBottom=o[2]?'0':D;cl.style.borderLeft=o[3]?'0':D;cells.push(cl);}
    function draw(){cells.forEach(function(cl,k){cl.textContent=k===pos?'🕯️':(k===N*N-1?'🕎':'');});}
    function mv(d){if(g.won)return;if(!open[pos][d]){snd('bad');return;}pos+=DR[d]*N+DC[d];snd('pick');draw();if(pos===N*N-1)setTimeout(function(){g.win('הנר עבר את מבוך הקורים והדליק את החנוכייה.');},250);}
    var pad=el('div','display:grid;grid-template-columns:repeat(3,56px);gap:6px;justify-content:center;margin:12px auto 0;direction:ltr',null,box);
    [['',-1],['↑',0],['',-1],['←',3],['↓',2],['→',1]].forEach(function(a){if(a[1]<0){el('div',null,null,pad);return;}var b=el('button',BTN+'height:52px;font-size:24px',a[0],pad);b.onclick=function(){mv(a[1]);};});
    draw();
    g.solve=function(){var prev=[],q=[0],vis={0:1},par={};while(q.length){var u=q.shift();if(u===N*N-1)break;for(var d=0;d<4;d++)if(open[u][d]){var v=u+DR[d]*N+DC[d];if(!vis[v]){vis[v]=1;par[v]=[u,d];q.push(v);}}}
      var path=[],cur=N*N-1;while(cur!==0){path.unshift(par[cur][1]);cur=par[cur][0];}path.forEach(mv);};
  });

  /* 2. אולם החנוכה: משחק הנרות - מי שלוקח את האחרון מפסיד */
  def('attic_main',function(box,g){
    head(box,'🕯️ הנר האחרון','בכל תור לוקחים 1 עד 3 נרות מהשורה. מי שנאלץ לקחת את הנר האחרון מפסיד. אתם מתחילים.');
    var START=14,n=START,row=el('div','font-size:22px;text-align:center;line-height:1.5;min-height:70px;word-break:break-all;letter-spacing:2px',null,box);
    var msg=el('div','text-align:center;min-height:42px;font-size:14px;margin:6px 0',null,box);
    var bar=el('div','display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px',null,box),btns=[],lastC=0;
    function draw(){row.textContent=n>0?new Array(n+1).join('🕯️'):'';btns.forEach(function(b,i){b.disabled=g.won||(i+1)>n;b.style.opacity=b.disabled?'.4':'1';});}
    function take(k){if(g.won||k>n)return;n-=k;snd('pick');
      if(n===0){msg.textContent='לקחתם את הנר האחרון. מפסידים! מתחילים מחדש.';snd('bad');n=START;draw();return;}
      var c=(n-1)%4;if(c===0||c>n)c=1+rnd(Math.min(3,n));
      n-=c;lastC=c;msg.textContent='החייט לקח '+c+'. נשארו '+n+'.';
      if(n===0){draw();setTimeout(function(){g.win('החייט נאלץ לקחת את הנר האחרון. ניצחתם בחשבון חכם.');},250);return;}
      draw();}
    for(var k=1;k<=3;k++)(function(k){var b=el('button',BTN+'height:56px;font-size:17px','קחו '+k,bar);b.onclick=function(){take(k);};btns.push(b);})(k);
    draw();
    g.solve=function(){take(1);var guard=0;while(!g.won&&guard++<10){var need=(n-1)%4;take(need>0?need:1);}};
  });

  /* 3. הלול: מצאו את הביצה הכבדה בשני שקילות */
  def('attic_loft',function(box,g){
    head(box,'🥚 הביצה הכבדה','אחת מתשע הביצים כבדה יותר. הקישו על ביצה כדי לבחור כף: שמאל, ימין או בחוץ. מותר רק שני שקילות, ואז בחרו.');
    var heavy=rnd(9),side=[0,0,0,0,0,0,0,0,0],left=2,eggs=[],i;
    var grid=el('div','display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;max-width:300px;margin:0 auto',null,box);
    var out=el('div','text-align:center;margin-top:10px;font-size:16px;min-height:44px;line-height:1.5',null,box);
    function lab(k){return side[k]===1?'⬅️':side[k]===2?'➡️':'';}
    function draw(){eggs.forEach(function(e,k){e.textContent='🥚'+lab(k);e.style.background=side[k]===1?'rgba(90,160,255,.35)':side[k]===2?'rgba(255,170,60,.35)':'rgba(255,255,255,.1)';});}
    function reset(){heavy=rnd(9);side=[0,0,0,0,0,0,0,0,0];left=2;draw();}
    for(i=0;i<9;i++)(function(k){var w=el('div','display:flex;flex-direction:column;gap:4px',null,grid);
      var e=el('button',BTN+'height:52px;font-size:22px',null,w);eggs.push(e);e.onclick=function(){if(g.won)return;side[k]=(side[k]+1)%3;draw();};
      var pk=el('button',BTN+'height:40px;font-size:13px;background:rgba(80,200,120,.2)','זו הכבדה',w);pk.onclick=function(){guess(k);};w.pk=pk;})(i);
    var wb=el('button',BTN+'display:block;width:100%;margin-top:10px;height:52px;font-size:17px;background:#b45309',null,box);
    function upd(){wb.textContent='⚖️ שקלו ('+left+' שקילות נשארו)';}
    function weigh(){if(g.won)return;var L=[],R=[];side.forEach(function(s,k){if(s===1)L.push(k);if(s===2)R.push(k);});
      if(left<=0){out.textContent='נגמרו השקילות. בחרו ביצה.';return;}
      if(!L.length||L.length!==R.length){out.textContent='שימו מספר שווה של ביצים בכל כף.';snd('bad');return;}
      left--;snd('pick');var h=L.indexOf(heavy)>=0?1:R.indexOf(heavy)>=0?2:0;
      out.textContent=h===1?'⬅️ הכף השמאלית נמוכה יותר: הכבדה שם.':h===2?'➡️ הכף הימנית נמוכה יותר: הכבדה שם.':'⚖️ המאזניים מאוזנים: הכבדה נשארה בחוץ.';upd();}
    wb.onclick=weigh;
    function guess(k){if(g.won)return;if(k===heavy){out.textContent='נכון!';setTimeout(function(){g.win('מצאתם את הביצה הכבדה בעזרת חלוקה לשלשות.');},250);}else{out.textContent='לא הביצה הזאת. הביצים הוחלפו, נסו שוב.';snd('bad');reset();upd();}}
    draw();upd();
    g.solve=function(){guess(heavy);};
  });

  /* 4. הגג: חצים - סובבו את הרעפים כך שהחץ מוביל מהארובה אל הדגל */
  def('attic_roof',function(box,g){
    head(box,'🏠 רעפי הגג','הקישו על רעף כדי לסובב אותו. עקבו אחרי החצים מהארובה 🏠 עד הדגל 🚩.');
    var N=4,GL=N*N-1,path=null,tries=0,DR=[-1,0,1,0],DC=[0,1,0,-1];
    function gen(){var best=null;for(var t=0;t<200&&!best;t++){var seen={0:1},p=[0];(function dfs(u){if(best)return true;if(u===GL){best=p.slice();return true;}
        var r=Math.floor(u/N),c=u%N;shuf([0,1,2,3]).some(function(d){var rr=r+DR[d],cc=c+DC[d];if(rr<0||cc<0||rr>=N||cc>=N)return false;var v=rr*N+cc;if(seen[v])return false;seen[v]=1;p.push(v);if(dfs(v))return true;p.pop();return false;});return !!best;})(0);}
      return best;}
    path=gen();
    var need={},dir=[],i;
    for(i=0;i<path.length-1;i++){var a=path[i],b=path[i+1],d=0;for(;d<4;d++)if(a+DR[d]*N+DC[d]===b&&Math.abs((b%N)-(a%N))<=1)break;need[a]=d;}
    for(i=0;i<N*N;i++)dir.push(need[i]!=null?(need[i]+1+rnd(3))%4:rnd(4));
    var cells=[],ARR=['↑','→','↓','←'];
    var wrap=el('div','display:grid;grid-template-columns:repeat(4,64px);gap:4px;justify-content:center;direction:ltr',null,box);
    function trace(){var on={0:1},u=0,steps=0;while(u!==GL&&steps++<20){var r=Math.floor(u/N),c=u%N,d=dir[u],rr=r+DR[d],cc=c+DC[d];if(rr<0||cc<0||rr>=N||cc>=N)break;u=rr*N+cc;if(on[u])break;on[u]=1;}return {on:on,ok:u===GL};}
    function draw(){var t=trace();cells.forEach(function(b,k){b.textContent=k===GL?'🚩':ARR[dir[k]]+(k===0?'🏠':'');b.style.background=t.on[k]?'#c89a2a':'#5a3a28';b.style.color=t.on[k]?'#2a1a08':'#fff';});return t;}
    for(i=0;i<N*N;i++)(function(k){var b=el('button',BTN+'height:64px;font-size:26px;border-radius:6px',null,wrap);cells.push(b);
      b.onclick=function(){if(g.won||k===GL)return;dir[k]=(dir[k]+1)%4;snd('pick');var t=draw();if(t.ok)setTimeout(function(){g.win('החצים הובילו מהארובה אל הדגל.');},250);};})(i);
    draw();
    g.solve=function(){path.slice(0,-1).forEach(function(k){var guard=0;while(dir[k]!==need[k]&&guard++<4)cells[k].click();});};
  });

  /* 5. אולם החנוכה: פנס שמן תלוי מהקורה מתנדנד */
  (function(){
    var gp=new T.Group();gp.position.set(-1.5,4.1,-44.2);AT.add(gp);
    var mi=new T.MeshStandardMaterial({color:0x2a2a2e,roughness:.5,metalness:.6});
    var rope=new T.Mesh(new T.CylinderGeometry(.008,.008,.9,4),new T.MeshStandardMaterial({color:0x6a5236,roughness:1}));rope.position.y=-.45;gp.add(rope);
    var lamp=new T.Group();lamp.position.y=-.9;gp.add(lamp);
    var gl=new T.Mesh(new T.CylinderGeometry(.11,.09,.22,8),new T.MeshBasicMaterial({color:0xffc060,transparent:true,opacity:.85}));gl.position.y=-.12;lamp.add(gl);
    var cap=new T.Mesh(new T.ConeGeometry(.14,.1,8),mi);cap.position.y=.04;lamp.add(cap);
    var bs=new T.Mesh(new T.CylinderGeometry(.1,.1,.03,8),mi);bs.position.y=-.25;lamp.add(bs);
    var fl=new T.Sprite(new T.SpriteMaterial({map:flameTexM,blending:T.AdditiveBlending,transparent:true,depthWrite:false}));fl.scale.set(.2,.3,1);fl.position.y=-.12;lamp.add(fl);
    var tk=-9,t0=0;hit('at_lantern',-1.5,2.9,-44.2,.55);
    C.items.at_lantern=function(){tk=t0;snd('chat');C.toast('🏮 פנס השמן מתנדנד. הוא נשאר דולק כבר שמונה ימים, לפחות כך מספרים.');};
    ANIMS.push(function(t){t0=t;var amp=.06+Math.max(0,1-(t-tk)/4)*.35*(t-tk<4?1:0);gp.rotation.z=Math.sin(t*1.6)*amp;gp.rotation.x=Math.sin(t*1.1)*amp*.5;var q=1+Math.sin(t*10)*.1;fl.scale.set(.2*q,.3*(2-q),1);});
    ft('main-oil-lantern');
  })();
  /* 6. אולם הכניסה: זוג עיני חתול זוהרות בחושך ליד הרצפה */
  (function(){
    var em=new T.MeshBasicMaterial({color:0xd8ff60}),x=-1.0,z=-39.52,ey=2.5;
    var e1=new T.Mesh(new T.SphereGeometry(.025,8,6),em),e2=new T.Mesh(new T.SphereGeometry(.025,8,6),em);e1.scale.set(1,1.4,.4);e2.scale.copy(e1.scale);
    e1.position.set(x,ey,z);e2.position.set(x+.11,ey,z);AT.add(e1);AT.add(e2);
    var tk=-9,t0=0;hit('at_cateyes',x+.05,ey,z+.1,.4);
    C.items.at_cateyes=function(){tk=t0;snd('chat');C.toast('🐈 מיאו! זוג עיניים נעלם בחושך מעל הקורה. מישהו כאן מגן על המחסן מפני עכברים.');};
    ANIMS.push(function(t){t0=t;var ph=t%6,bl=(ph>5.7||(t-tk<1.2))?.08:1;e1.scale.y=e2.scale.y=1.4*bl;});
    ft('hall-cat-eyes');
  })();
  /* 7. הלול: נוצות יונים נופלות לאט */
  (function(){
    var m=new T.MeshStandardMaterial({color:0xf2eee4,roughness:1,side:T.DoubleSide}),fs=[];
    for(var i=0;i<5;i++){var f=new T.Mesh(new T.PlaneGeometry(.05,.14),m);AT.add(f);fs.push({m:f,x:-1.6+i*.8,z:-49.5+((i*37)%10)/10*1.8,ph:i*1.7});}
    var tk=-9,t0=0;hit('at_feather',0,1.2,-49,1.2);
    C.items.at_feather=function(){tk=t0;snd('chat');C.toast('🪶 נוצה נוחתת לכם על הכתף. הלול מלא נוצות, וביניהן הרבה אהבה ליונים.');};
    ANIMS.push(function(t){var sp=(t-tk<2)?2.4:1;fs.forEach(function(q){var u=((t*.12*sp+q.ph*.37)%1);q.m.position.set(q.x+Math.sin(t*1.3+q.ph)*.25,2.9-u*2.8,q.z+Math.cos(t*.9+q.ph)*.2);q.m.rotation.set(Math.sin(t*2+q.ph)*.8,q.ph,Math.cos(t*1.7+q.ph)*.8);});});
    ft('loft-feathers');
  })();
  /* 8. הגג: עטלף חג מעל הגג, לחיצה מבהילה אותו */
  (function(){
    var m=new T.MeshBasicMaterial({color:0x14101c,side:T.DoubleSide}),g=new T.Group();AT.add(g);
    var bd=new T.Mesh(new T.SphereGeometry(.06,6,5),m);bd.scale.set(1,.8,1.5);g.add(bd);
    var w1=new T.Mesh(new T.PlaneGeometry(.3,.12),m),w2=new T.Mesh(new T.PlaneGeometry(.3,.12),m);w1.position.x=-.18;w2.position.x=.18;g.add(w1);g.add(w2);
    var tk=-9,t0=0,h=hit('at_bat',8.8,6,-49,.7);
    C.items.at_bat=function(){tk=t0;snd('chat');C.toast('🦇 עטלף! הוא מוצא את דרכו בחושך בלי נרות, אבל בחנוכה מעדיף את האור.');};
    ANIMS.push(function(t){t0=t;var f=t-tk<2?2.5:1,a=t*.7*f,x=8.8+Math.cos(a)*1.9,z=-49+Math.sin(a*1.2)*1.5,y=5.6+Math.sin(a*2.3)*.5;
      g.position.set(x,y,z);g.rotation.y=-a;var fw=Math.sin(t*16)*.8;w1.rotation.z=fw;w2.rotation.z=-fw;h.position.set(x,FY+y,z);});
    ft('roof-bat');
  })();
})();}catch(e){console.warn('attic outer',e);}
C.rebuildLocks();
});



/* ---------- ריצה 4 (2026-12-08): שבע תוספות בעליית הגג ---------- */
addWing('attic_r4',function(C){
try{
var T=C.THREE,FY=7.2,F=function(k){(C.feats=C.feats||[]).push('r4:attic:'+k);};
var G=new T.Group();G.position.set(0,FY,0);C.scene.add(G);G.visible=false;
var HITS=[],ANI=[];
function inv(){var m=C.me;m.inv=m.inv||{};return m.inv;}
function once(flag,pts,msg){var I=inv();if(I[flag])return false;I[flag]=1;C.me.pts=(C.me.pts||0)+pts;C.saveMe();C.refreshAll();C.sfx('ok');C.toast(msg+' +'+pts+' נק׳');return true;}
function hit(item,x,y,z,r){var h;C.atY(FY,function(){h=C.mkHit(item,x,y,z,r);});h.visible=false;HITS.push(h);return h;}
function M(c,r){return new T.MeshStandardMaterial({color:c,roughness:r==null?.85:r});}
function mesh(g,geo,m,x,y,z,p){var o=new T.Mesh(geo,m);o.position.set(x,y,z);if(p)o.rotation.set(p[0]||0,p[1]||0,p[2]||0);g.add(o);return o;}
/* צילום מצלמה (כמו באגף הראשי) כדי להסתיר כשלא בעליית הגג */
var CAM=null,spy=new T.Mesh(new T.PlaneGeometry(.01,.01),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));spy.frustumCulled=false;spy.onBeforeRender=function(r,s,cam){CAM=cam;};C.scene.add(spy);spy.position.set(0,-50,0);
C.winAnim.push(function(t){
  if(!CAM)return;var up=CAM.position.y>4.5&&CAM.position.y<15&&CAM.position.z<-34.05;
  if(G.visible!==up){G.visible=up;HITS.forEach(function(h){h.visible=up;});}
  if(up)for(var i=0;i<ANI.length;i++)ANI[i](t);
});

/* 1. אולם הכניסה: חתול ישן על ארגז; לחיצה מעירה אותו, הוא מגרגר וחוזר לישון */
(function(){
  var g=new T.Group();g.position.set(1.85,0,-38.9);G.add(g);
  mesh(g,new T.BoxGeometry(.6,.4,.45),M(0x5a3a1c),0,.2,0);mesh(g,new T.BoxGeometry(.62,.03,.47),M(0x3a2410),0,.41,0);
  var a=C.animal('cat');G.add(a.g);a.g.position.set(1.85,.41,-38.9);a.g.rotation.y=-.5;a.g.scale.set(.9,.9,.9);
  var awake=0,tl=0;
  C.items.r4_cat=function(){C.sfx('pick');awake=performance.now()+4000;C.toast('🐈‍⬛ החתול פוקח עין אחת... מגרגר... ואז חוזר לישון על הארגז.');};
  hit('r4_cat',1.85,.7,-38.9,.5);
  ANI.push(function(t){var up=performance.now()<awake;a.g.position.y=.41+(up?Math.abs(Math.sin(t*10))*.02:0);a.g.rotation.z=up?0:.0;a.g.scale.y=.9*(up?1.08:.82+Math.sin(t*1.6)*.02);if(a.tail)a.tail.rotation.z=Math.sin(t*(up?6:1.2))*.5;});
  F('hall-cat');
})();

/* 2. גרם המדרגות: עכבר רץ לאורך הקיר; לחיצה על חור העכבר ממש מפחידה אותו (+5) */
(function(){
  var a=C.animal('mouse');G.add(a.g);a.g.scale.set(1.5,1.5,1.5);
  var z=-34.55,fast=0;
  mesh(G,new T.CircleGeometry(.07,10),new T.MeshBasicMaterial({color:0x0a0604}),-8.45,.1,-34.2+.01,[0,Math.PI,0]);
  C.items.r4_mouse=function(){C.sfx('chat');fast=performance.now()+2500;once('r4_mouse',5,'🐭 צ׳יק! העכבר נבהל ורץ לחור שלו. הוא השאיר פירור גבינה.');};
  hit('r4_mouse',-9.8,.2,z,.45);
  ANI.push(function(t){var f=performance.now()<fast,u=(t*(f?.9:.18))%2,x=u<1?-10.9+u*2.4:-8.5-(u-1)*2.4;a.g.position.set(x,0,z);a.g.rotation.y=u<1?-Math.PI/2:Math.PI/2;a.g.position.y=Math.abs(Math.sin(t*14))*.01;});
  F('stairs-mouse');
})();

/* 3. המצפה: גלובוס כוכבים מסתובב על חצובה; לחיצה מאיצה אותו */
(function(){
  var g=new T.Group();g.position.set(7.2,0,-45.0);G.add(g);
  mesh(g,new T.CylinderGeometry(.03,.03,.9,6),M(0x3a2410),0,.45,0);
  [0,2.1,4.2].forEach(function(a){mesh(g,new T.CylinderGeometry(.015,.02,.5,4),M(0x3a2410),Math.cos(a)*.18,.22,Math.sin(a)*.18,[Math.sin(a)*.4,0,-Math.cos(a)*.4]);});
  var tx=C.canvasTex(256,128,function(c,w,h){c.fillStyle='#10204a';c.fillRect(0,0,w,h);for(var i=0;i<90;i++){c.fillStyle='rgba(255,240,180,'+(.4+Math.random()*.6)+')';var s=1+Math.random()*2.5;c.fillRect(Math.random()*w,Math.random()*h,s,s);}c.strokeStyle='rgba(255,230,150,.5)';c.beginPath();for(var k=0;k<7;k++)c.lineTo(20+k*34,30+(k*53%70));c.stroke();});
  var gl=mesh(g,new T.SphereGeometry(.3,14,10),new T.MeshStandardMaterial({map:tx,roughness:.5}),0,1.2,0,[0,0,.4]);
  mesh(g,new T.TorusGeometry(.33,.012,5,20),M(0xb8903a,.3),0,1.2,0,[Math.PI/2.2,0,.4]);
  var v=0;
  C.items.r4_globe=function(){v=3;C.sfx('pick');C.toast('🌐 גלובוס הכוכבים מסתובב, והנברשת של קבוצת העגלה עוברת מול העיניים.');};
  hit('r4_globe',7.2,1.2,-45.0,.5);
  ANI.push(function(t){v*=.985;gl.rotation.y+=.004+v*.016;});
  F('obs-globe');
})();

/* 4. הגג: שני דגלונים בצבעי חנוכה מתנופפים על מוט; לחיצה מנפנפת חזק */
(function(){
  var g=new T.Group();g.position.set(10.9,3,-50.8);G.add(g);
  mesh(g,new T.CylinderGeometry(.02,.025,1.6,6),M(0x6a6a72,.4),0,.8,0);mesh(g,new T.SphereGeometry(.04,8,6),M(0xc9a24a,.3),0,1.62,0);
  var sh=new T.Shape();sh.moveTo(0,0);sh.lineTo(.6,.12);sh.lineTo(0,.34);var gg=new T.ShapeGeometry(sh);
  var f1=new T.Mesh(gg,new T.MeshStandardMaterial({color:0x2a5aa8,side:T.DoubleSide,roughness:.9})),f2=new T.Mesh(gg,new T.MeshStandardMaterial({color:0xf0ece0,side:T.DoubleSide,roughness:.9}));
  f1.position.set(.02,1.2,0);f2.position.set(.02,.85,0);g.add(f1);g.add(f2);
  var v=0;
  C.items.r4_flag=function(){v=1;C.sfx('chat');C.toast('🚩 הדגלונים מתנפנפים ברוח: כחול-לבן, כמו כל חג טוב.');};
  hit('r4_flag',10.9,4.3,-50.8,.6);
  ANI.push(function(t){v*=.985;var a=.12+v*.4;f1.rotation.y=Math.sin(t*3)*a;f2.rotation.y=Math.sin(t*3+1.2)*a;f1.rotation.x=Math.sin(t*5)*.05*(1+v*3);});
  F('roof-pennants');
})();

/* 5. המחסן: דובי קטן על ארגז; לחיצה לוחצת על הבטן וצורמת "אמא!" */
(function(){
  var g=new T.Group();g.position.set(-5.6,0,-43.2);G.add(g);
  var fu=M(0x9a6a3a,1),b=new T.Group();b.position.set(0,0,0);b.scale.set(1.3,1.3,1.3);g.add(b);
  mesh(b,new T.SphereGeometry(.16,10,8),fu,0,.16,0);mesh(b,new T.SphereGeometry(.11,10,8),fu,0,.38,0);
  mesh(b,new T.SphereGeometry(.04,6,5),fu,-.08,.47,0);mesh(b,new T.SphereGeometry(.04,6,5),fu,.08,.47,0);
  mesh(b,new T.SphereGeometry(.015,5,4),M(0x111111),-.04,.4,.1);mesh(b,new T.SphereGeometry(.015,5,4),M(0x111111),.04,.4,.1);mesh(b,new T.SphereGeometry(.03,6,5),M(0xd8b090),0,.36,.105);
  mesh(b,new T.SphereGeometry(.06,6,5),fu,-.15,.2,.04);mesh(b,new T.SphereGeometry(.06,6,5),fu,.15,.2,.04);
  var sq=0;
  C.items.r4_teddy=function(){sq=1;C.sfx('chat');C.toast('🧸 חרררק... "אמא!" הדובי משמיע קול ישן ומקוצר מאוד.');};
  hit('r4_teddy',-5.6,.4,-43.2,.45);
  ANI.push(function(t){sq*=.93;b.scale.set(1.3+sq*.2,1.3-sq*.15,1.3+sq*.2);b.rotation.z=Math.sin(t*.7)*.04+sq*Math.sin(t*30)*.1;});
  F('store-teddy');
})();

/* 6. אולם החנוכה: מיון נרות מהקצר אל הארוך */
(function(){
  var last=null;
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  var f=function(box,done){
    var g={won:false};last=g;box.textContent='';box.style.direction='rtl';
    el('div','font-size:18px;font-weight:bold;color:#ffe9b0;text-align:center;margin:4px 0',"🕯️ מיון נרות החנוכה",box);
    el('div','font-size:14px;opacity:.85;text-align:center;margin-bottom:8px;line-height:1.4',"הנרות התערבבו בארגז. לחצו עליהם לפי הסדר, מהקצר ביותר אל הארוך ביותר. טעות מתחילה מחדש.",box);
    var hs=[],a=[0,1,2,3,4,5,6,7];for(var i=7;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}
    var row=el('div','display:flex;gap:6px;justify-content:center;align-items:flex-end;direction:ltr;height:190px;background:#2a1a10;border-radius:14px;padding:10px',null,box),btns=[],nxt=0;
    a.forEach(function(h,idx){var b=el('button','width:34px;height:'+(40+h*18)+'px;border-radius:6px 6px 3px 3px;border:2px solid rgba(255,255,255,.3);background:linear-gradient(#f4e6c0,#d9c48a);color:#a03;font-size:18px;cursor:pointer;touch-action:manipulation;padding:0',"🔥",row);btns.push([b,h]);
      b.onclick=function(){if(g.won)return;if(h===nxt){b.disabled=true;b.style.opacity='.45';b.textContent='✔';nxt++;C.sfx('pick');if(nxt===8){g.won=true;setTimeout(function(){done('כל הנרות מסודרים מהקצר אל הארוך: הארגז נסגר והאולם דולק.');},250);}}
        else{nxt=0;C.sfx('bad');btns.forEach(function(p){p[0].disabled=false;p[0].style.opacity='1';p[0].textContent='🔥';});}};});
    g.solve=function(){btns.slice().sort(function(p,q){return p[1]-q[1];}).forEach(function(p){p[0].click();});};
  };
  f.roomId='attic_main';f.solveForTest=function(box){if(last&&last.solve)last.solve(box);};C.roomGames.attic_main=f;F('main-candle-sort');
})();

/* 7. לול היונים: משחק זיכרון, זוגות של עופות ופריטי לול */
(function(){
  var last=null;
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  var f=function(box,done){
    var g={won:false};last=g;box.textContent='';box.style.direction='rtl';
    el('div','font-size:18px;font-weight:bold;color:#ffe9b0;text-align:center;margin:4px 0','🕊️ זיכרון הלול',box);
    el('div','font-size:14px;opacity:.85;text-align:center;margin-bottom:8px;line-height:1.4','מצאו את כל ארבעת הזוגות. הקלפים הלא תואמים נהפכים חזרה.',box);
    var sy=['🕊️','🦉','🥚','🪶'],d=sy.concat(sy);for(var i=7;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=d[i];d[i]=d[j];d[j]=t;}
    var grid=el('div','display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;max-width:300px;margin:0 auto;background:#2a1a10;padding:10px;border-radius:14px',null,box);
    var cells=[],open=[],lock=false,found=0;
    d.forEach(function(s,k){var b=el('button','height:64px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.12);color:#fff;font-size:28px;cursor:pointer;touch-action:manipulation;padding:0','❔',grid);cells.push(b);
      b.onclick=function(){if(g.won||lock||b.disabled||open.indexOf(k)>=0)return;b.textContent=s;b.style.background='#ffb347';open.push(k);C.sfx('pick');
        if(open.length===2){var p=open[0],q=open[1];if(d[p]===d[q]){cells[p].disabled=cells[q].disabled=true;open=[];found++;C.sfx('ok');if(found===4){g.won=true;setTimeout(function(){done('כל הזוגות נמצאו: היונים והינשופים חוזרים לשבת בשקט.');},250);}}
          else{lock=true;setTimeout(function(){[p,q].forEach(function(z){cells[z].textContent='❔';cells[z].style.background='rgba(255,255,255,.12)';});open=[];lock=false;},700);}}};});
    g.solve=function(){lock=false;sy.forEach(function(s){var ix=[];d.forEach(function(v,k){if(v===s)ix.push(k);});cells[ix[0]].click();cells[ix[1]].click();});};
  };
  f.roomId='attic_loft';f.solveForTest=function(box){if(last&&last.solve)last.solve(box);};C.roomGames.attic_loft=f;F('loft-memory');
})();
}catch(e){console.warn('attic_r4',e);}
});

/* ---------- ריצה 5 (2026-12-09): שני משחקי חדר חדשים ושלוש תוספות בעליית הגג ---------- */
addWing('attic_r5',function(C){
try{
var T=C.THREE,FY=7.2,F=function(k){(C.feats=C.feats||[]).push('r5:attic:'+k);};
var G=new T.Group();G.position.set(0,FY,0);C.scene.add(G);G.visible=false;
var HITS=[],ANI=[];
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function snd(k){try{C.sfx(k);}catch(e){}}
function rnd(n){return Math.floor(Math.random()*n);}
function hit(item,x,y,z,r,ex){var h;C.atY(FY,function(){h=C.mkHit(item,x,y,z,r);});if(ex)for(var q in ex)h.userData[q]=ex[q];h.visible=false;HITS.push(h);return h;}
function M(c,r,m){return new T.MeshStandardMaterial({color:c,roughness:r==null?.85:r,metalness:m||0});}
function mesh(g,geo,m,x,y,z,p){var o=new T.Mesh(geo,m);o.position.set(x,y,z);if(p)o.rotation.set(p[0]||0,p[1]||0,p[2]||0);g.add(o);return o;}
var CAM=null,spy=new T.Mesh(new T.PlaneGeometry(.01,.01),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));spy.frustumCulled=false;spy.onBeforeRender=function(r,s,cam){CAM=cam;};C.scene.add(spy);spy.position.set(0,-50,0);
C.winAnim.push(function(t){
  if(!CAM)return;var up=CAM.position.y>4.5&&CAM.position.y<15&&CAM.position.z<-34.05;
  if(G.visible!==up){G.visible=up;HITS.forEach(function(h){h.visible=up;});}
  if(up)for(var i=0;i<ANI.length;i++)ANI[i](t);
});
var BTN='overflow:hidden;padding:0;min-height:52px;min-width:52px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:22px;cursor:pointer;touch-action:manipulation;';
function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);return el('div','font-size:14px;opacity:.85;margin:0 0 8px;text-align:center;line-height:1.4',ins,box);}
var lastG={};
function def(id,fn){
  var f=function(box,done){var g={dead:false,won:false};lastG[id]=g;g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};fn(box,g);};
  f.roomId=id;f.solveForTest=function(){var g=lastG[id];if(g&&g.solve)g.solve();};
  C.roomGames=C.roomGames||{};C.roomGames[id]=f;F('game:'+id);
}

/* 1. גרם המדרגות: "קרשים חורקים" - בכל מדרגה שלושה קרשים ואחד חורק; מסמנים את החורקים וטופסים בשקט */
def('attic_stairs',function(box,g){
  var info=head(box,'🪜 קרשים חורקים','בכל מדרגה קרש אחד חורק. עלו מלמטה למעלה, קרש אחד בכל מדרגה. חריקה מחזירה אתכם למטה, אבל החורקים כבר מסומנים.');
  var ROWS=5,COLS=3,creak=[],known=[],pos=0,btns=[],i,c;
  for(i=0;i<ROWS;i++){creak.push(rnd(COLS));known.push(-1);}
  var wrap=el('div','display:flex;flex-direction:column;gap:6px;max-width:260px;margin:0 auto;direction:ltr;background:#2a1a10;padding:10px;border-radius:12px',null,box);
  for(i=ROWS-1;i>=0;i--){var row=el('div','display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px',null,wrap);btns[i]=[];
    for(c=0;c<COLS;c++)(function(r,k){var b=el('button',BTN+'min-height:44px;background:linear-gradient(#8a6038,#6a4824);font-size:18px','',row);btns[r][k]=b;b.onclick=function(){step(r,k);};})(i,c);}
  function paint(){for(var r=0;r<ROWS;r++)for(var k=0;k<COLS;k++){var b=btns[r][k];b.textContent=known[r]===k?'✖':(r<pos&&b.dataset.ok==='1'?'👣':'');b.style.opacity=r<pos&&b.dataset.ok!=='1'?'.6':'1';}}
  function reset(){pos=0;btns.forEach(function(row){row.forEach(function(b){b.dataset.ok='0';});});paint();}
  function step(r,k){if(g.won||r!==pos)return;
    if(k===creak[r]){known[r]=k;snd('bad');info.textContent='קרררק! הקרש הזה חורק. התחילו מהמדרגה התחתונה.';reset();return;}
    btns[r][k].dataset.ok='1';snd('pick');pos++;paint();
    if(pos===ROWS)setTimeout(function(){g.win('עליתם על קצות האצבעות ובלי חריקה אחת. הדלת שבראש המדרגות נפתחת.');},250);}
  reset();
  g.solve=function(){reset();for(var r=0;r<ROWS;r++)step(r,(creak[r]+1)%COLS);};
});

/* 2. המחבוא: "נרות המחבוא" - 3x3 נרות, לחיצה הופכת את הנר ושכניו, מכבים את כולם */
def('attic_secret',function(box,g){
  var info=head(box,'🕯️ נרות המחבוא','לחיצה על נר מחליפה אותו ואת ארבעת שכניו (מדליק וכבה). כבו את כל הנרות.');
  var st=[],pr=[],btns=[],i,k;
  for(i=0;i<9;i++){st.push(0);pr.push(0);}
  function tog(n){var r=Math.floor(n/3),c=n%3;[[0,0],[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){var rr=r+d[0],cc=c+d[1];if(rr>=0&&rr<3&&cc>=0&&cc<3)st[rr*3+cc]^=1;});}
  do{for(i=0;i<9;i++){st[i]=0;pr[i]=0;}for(i=0;i<9;i++)if(Math.random()<.5){pr[i]=1;tog(i);}}while(st.every(function(v){return !v;}));
  var wrap=el('div','display:grid;grid-template-columns:repeat(3,72px);gap:8px;justify-content:center;direction:ltr;background:#1c1208;padding:12px;border-radius:14px;margin:0 auto;width:max-content',null,box);
  function paint(){for(var n=0;n<9;n++){btns[n].textContent=st[n]?'🔥':'🕯️';btns[n].style.background=st[n]?'radial-gradient(circle,#ffb347,#6a3a10)':'rgba(255,255,255,.08)';}}
  for(i=0;i<9;i++)(function(n){var b=el('button',BTN+'height:72px;font-size:30px','',wrap);btns.push(b);b.onclick=function(){if(g.won)return;tog(n);pr[n]^=1;snd('pick');paint();
    if(st.every(function(v){return !v;}))setTimeout(function(){g.win('כל הנרות כבו והחושך שקט. מאחורי הקיר נשמע נקישה קטנה.');},250);};})(i);
  paint();
  g.solve=function(){for(var n=0;n<9;n++)if(pr[n]&&!g.won)btns[n].click();};
});

/* 3. הגניזה: נר נשמה בכוס זכוכית על הדוכן, להבה מרצדת */
(function(){
  var X=10.9,Z=-40.9,g=new T.Group();g.position.set(X,0,Z);G.add(g);
  mesh(g,new T.BoxGeometry(.5,.72,.5),M(0x4a2e18),0,.36,0);mesh(g,new T.BoxGeometry(.56,.04,.56),M(0x6a4424),0,.74,0);
  var gl=mesh(g,new T.CylinderGeometry(.06,.045,.14,10),new T.MeshStandardMaterial({color:0xcfe6ff,roughness:.1,transparent:true,opacity:.35}),0,.83,0);
  mesh(g,new T.CylinderGeometry(.04,.04,.07,8),M(0xf2e8c8),0,.805,0);
  var fl=new T.Mesh(new T.SphereGeometry(.022,8,6),new T.MeshBasicMaterial({color:0xffc060}));fl.scale.set(1,1.8,1);fl.position.set(0,.88,0);g.add(fl);
  var hal=new T.Sprite(new T.SpriteMaterial({map:C.canvasTex(64,64,function(c,w,h){var gr=c.createRadialGradient(32,32,2,32,32,30);gr.addColorStop(0,'rgba(255,200,100,.9)');gr.addColorStop(1,'rgba(255,160,60,0)');c.fillStyle=gr;c.fillRect(0,0,w,h);}),transparent:true,depthWrite:false,blending:T.AdditiveBlending}));
  hal.scale.set(.3,.3,1);hal.position.set(0,.88,0);g.add(hal);
  var plq=mesh(g,new T.PlaneGeometry(.34,.14),new T.MeshBasicMaterial({map:C.canvasTex(256,104,function(c,w,h){c.fillStyle='#e8d9b0';c.fillRect(0,0,w,h);c.strokeStyle='#6a4a20';c.lineWidth=4;c.strokeRect(4,4,w-8,h-8);c.fillStyle='#2a1a0a';c.font='bold 40px Arial';c.textAlign='center';c.textBaseline='middle';c.direction='rtl';c.fillText('נר נשמה',w/2,h/2);})}),0,.5,.255);
  var v=0,n=0,MS=['🕯️ נר נשמה קטן דולק בכוס. בגניזה לא מדליקים בשביל אף אחד, רק בשביל הזיכרון.','🕯️ הלהבה רעדה ונרגעה. ריח שעווה ישנה באוויר.','🕯️ מישהו הדליק אותו לפני שנים, והוא עוד לא כבה. מדהים.'];
  C.items.r5_soul=function(){v=1;snd('chat');C.toast(MS[(n++)%3]);};
  hit('r5_soul',X,.85,Z,.4);
  ANI.push(function(t){v*=.98;var q=1+Math.sin(t*13)*.1+Math.sin(t*23)*.07+v*Math.sin(t*40)*.25;fl.scale.set(q*(1+v*.3),1.8*(2-q)+v*.4,q);hal.material.opacity=.7+Math.sin(t*9)*.15;});
  F('genizah-soulcandle');
})();

/* 4. המחסן: מכונת תפירה ישנה על שולחן, הגלגל מסתובב והמחט עולה ויורדת */
(function(){
  var X=-9.0,Z=-44.9,g=new T.Group();g.position.set(X,0,Z);G.add(g);
  var iron=M(0x1c1c20,.45,.5),gold=M(0xc9a24a,.3,.6);
  mesh(g,new T.BoxGeometry(.9,.05,.5),M(0x6a4424),0,.74,0);
  [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(q){mesh(g,new T.BoxGeometry(.05,.72,.05),M(0x4a2e18),q[0]*.4,.36,q[1]*.2);});
  mesh(g,new T.BoxGeometry(.5,.06,.2),iron,0,.8,0);mesh(g,new T.BoxGeometry(.1,.3,.14),iron,-.18,.97,0);mesh(g,new T.BoxGeometry(.4,.08,.12),iron,0,1.12,0);
  mesh(g,new T.BoxGeometry(.06,.14,.1),iron,.2,1.03,0);mesh(g,new T.BoxGeometry(.5,.01,.22),gold,0,.835,0);
  var nd=mesh(g,new T.CylinderGeometry(.004,.004,.1,4),M(0xcfcfd4,.2,.8),.2,.95,.0);
  var wh=new T.Group();wh.position.set(-.27,1.0,.08);g.add(wh);mesh(wh,new T.TorusGeometry(.1,.012,6,18),gold,0,0,0);
  for(var i=0;i<3;i++)mesh(wh,new T.BoxGeometry(.2,.01,.01),gold,0,0,0,[0,0,i*Math.PI/3]);
  mesh(g,new T.CylinderGeometry(.03,.03,.1,8),iron,.3,1.1,.0,[Math.PI/2,0,0]);
  var spool=mesh(g,new T.CylinderGeometry(.03,.03,.06,8),M(0xaa2a2a),-.05,1.19,0);
  var v=0,n=0,MS=['🧵 גלגל המכונה סובב, והמחט עולה ויורדת. סוף סוף תפר ישר במחסן.','🧵 טק-טק-טק. החייט היה גאה בה.','🧵 המכונה מזמזמת שיר ישן על מעילים שנתפרו לפני דור.'];
  C.items.r5_sewing=function(){v=Math.min(v+.8,1.6);snd('chat');C.toast(MS[(n++)%3]);};
  hit('r5_sewing',X,1.0,Z,.5);
  ANI.push(function(t){v*=.985;if(v<.01)return;wh.rotation.z+=v*.5;nd.position.y=.95+Math.abs(Math.sin(wh.rotation.z*1))*.06;});
  F('store-sewingmachine');
})();

/* 5. אולם החנוכה: סביבון עץ ענק על דוכן, מסתובב בלחיצה עם אותיות נ-ג-ה-פ */
(function(){
  var X=-1.9,Z=-42.2,g=new T.Group();g.position.set(X,0,Z);G.add(g);
  mesh(g,new T.CylinderGeometry(.2,.26,.7,10),M(0x5a3a1c),0,.35,0);mesh(g,new T.CylinderGeometry(.28,.28,.05,10),M(0x7a5230),0,.72,0);
  var d=new T.Group();d.position.set(0,.76,0);g.add(d);
  var wd=M(0xc89a52,.7);
  mesh(d,new T.BoxGeometry(.3,.3,.3),wd,0,.3,0);mesh(d,new T.ConeGeometry(.21,.22,4),wd,0,.06,0,[Math.PI,Math.PI/4,0]);mesh(d,new T.CylinderGeometry(.02,.02,.16,6),wd,0,.53,0);
  var L=['נ','ג','ה','פ'];
  L.forEach(function(ch,i){var p=new T.Mesh(new T.PlaneGeometry(.22,.22),new T.MeshBasicMaterial({map:C.canvasTex(64,64,function(c,w,h){c.fillStyle='#c89a52';c.fillRect(0,0,w,h);c.fillStyle='#3a1c08';c.font='bold 50px Arial';c.textAlign='center';c.textBaseline='middle';c.fillText(ch,w/2,h/2+3);})}));
    var a=i*Math.PI/2;p.position.set(Math.sin(a)*.152,.3,Math.cos(a)*.152);p.rotation.y=a;d.add(p);});
  var v=0,n=0,MS=['🌀 סביבון ענק מסתובב! נס גדול היה שם... ושוב נעצר על "נ".','🌀 נ-ג-ה-פ. הפעם יצא "ג". גדול, כמו שהוא.','🌀 הסביבון הסתובב כמעט דקה. הרוח והסבלנות של סבא.'];
  C.items.r5_dreidel=function(){v=Math.min(v+.5,.9);snd('pick');C.toast(MS[(n++)%3]);};
  hit('r5_dreidel',X,1.15,Z,.45);
  ANI.push(function(t){if(v<.004)return;v*=.992;d.rotation.y+=v*.5;d.rotation.z=Math.sin(t*9)*.05*v;});
  F('main-giantdreidel');
})();
}catch(e){console.warn('attic_r5',e);}
});
