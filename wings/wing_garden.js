/* wing_garden: הגן והחצר. נבנה על ידי סוכן האגף. ראו wings/README.md */
addWing('wing_garden',function(C){
var T=C.THREE,S=C.scene;
var root=new T.Group();root.name='garden';S.add(root);
var rs=987654;function rnd(){rs=(rs*48271)%2147483647;return rs/2147483647;}
function R(a,b){return a+rnd()*(b-a);}
function pick(a){return a[Math.floor(rnd()*a.length)];}
var PI=Math.PI;
/* ---------- חומרים ---------- */
var MCa={};
function M(hex,rough,metal,extra){var k=hex+'|'+rough+'|'+metal+'|'+(extra?Object.keys(extra).join(','):'');if(!extra&&MCa[k])return MCa[k];
  var o={color:hex,roughness:rough==null?.85:rough,metalness:metal||0};if(extra)for(var q in extra)o[q]=extra[q];var m=new T.MeshStandardMaterial(o);if(!extra)MCa[k]=m;return m;}
function B(hex){var k='b'+hex;if(!MCa[k])MCa[k]=new T.MeshBasicMaterial({color:hex});return MCa[k];}
function TX(w,h,fn){var t=C.canvasTex(w,h,fn);t.wrapS=t.wrapT=T.RepeatWrapping;return t;}
function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}
function rgb(r,g,b,a){return 'rgba('+(r|0)+','+(g|0)+','+(b|0)+','+(a==null?1:a)+')';}
function noise(c,w,h,n,a,lo,hi){for(var i=0;i<n;i++){var v=lo+rnd()*(hi-lo);c.fillStyle=rgb(v,v,v,a*rnd());c.fillRect(rnd()*w,rnd()*h,1+rnd()*2,1+rnd()*2);}}
var texGrass=TX(512,512,function(c,w,h){
  var g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,'#2c5522');g.addColorStop(.5,'#37682b');g.addColorStop(1,'#2a4f20');c.fillStyle=g;c.fillRect(0,0,w,h);
  for(var i=0;i<70;i++){c.fillStyle=rnd()<.5?rgb(20,50,15,.14):rgb(90,140,50,.1);c.beginPath();c.ellipse(rnd()*w,rnd()*h,20+rnd()*50,12+rnd()*30,rnd()*3,0,6.3);c.fill();}
  var gs=['#3f7d2b','#2a5a1e','#52933a','#1f4418','#60a040','#3a6b25'];
  for(i=0;i<6500;i++){c.strokeStyle=pick(gs);c.lineWidth=1+rnd()*.8;var x=rnd()*w,y=rnd()*h;c.beginPath();c.moveTo(x,y);c.lineTo(x+R(-2.5,2.5),y-R(3,10));c.stroke();}
  for(i=0;i<40;i++){c.fillStyle=rgb(70,50,30,.2);c.beginPath();c.arc(rnd()*w,rnd()*h,2+rnd()*4,0,6.3);c.fill();}
  for(i=0;i<50;i++){c.fillStyle=pick(['#e8e8d8','#f0d050','#d8a0d8']);c.beginPath();c.arc(rnd()*w,rnd()*h,1.2,0,6.3);c.fill();}
});
var texGravel=TX(256,256,function(c,w,h){c.fillStyle='#8c8575';c.fillRect(0,0,w,h);
  for(var i=0;i<2600;i++){var v=110+rnd()*90;c.fillStyle=rgb(v,v*.97,v*.88,.9);c.beginPath();c.ellipse(rnd()*w,rnd()*h,1+rnd()*2.6,1+rnd()*1.8,rnd()*3,0,6.3);c.fill();}
  for(i=0;i<500;i++){c.fillStyle=rgb(40,35,30,.35);c.fillRect(rnd()*w,rnd()*h,1,1);}});
var texFlag=TX(512,512,function(c,w,h){c.fillStyle='#3e3a33';c.fillRect(0,0,w,h);
  var y=0;for(var r=0;r<4;r++){var rh=128,x=-R(0,80);while(x<w){var sw=R(100,200);if(x+sw>w+250)sw=w+250-x;
    var tone=R(125,165),wr=R(-6,10);c.save();rr(c,x+4,y+4,sw-8,rh-8,14);c.clip();
    var gg=c.createLinearGradient(x,y,x+sw,y+rh);gg.addColorStop(0,rgb(tone+wr+14,tone+8,tone-6));gg.addColorStop(1,rgb(tone-10+wr,tone-14,tone-24));c.fillStyle=gg;c.fillRect(x,y,sw,rh);
    for(var k=0;k<160;k++){var v=tone+R(-45,45);c.fillStyle=rgb(v,v-4,v-14,.28);c.fillRect(x+rnd()*sw,y+rnd()*rh,1+rnd()*3,1+rnd()*3);}
    if(rnd()<.35){c.fillStyle=rgb(70,100,45,.25);c.beginPath();c.ellipse(x+rnd()*sw,y+rnd()*rh,10+rnd()*20,6+rnd()*10,0,0,6.3);c.fill();}
    c.restore();c.strokeStyle='rgba(0,0,0,.35)';c.lineWidth=2;rr(c,x+4,y+4,sw-8,rh-8,14);c.stroke();x+=sw;}
    y+=rh;}});
var texWall=TX(512,512,function(c,w,h){c.fillStyle='#4d483f';c.fillRect(0,0,w,h);
  for(var r=0;r<8;r++){var y=r*64,x=-R(0,70);while(x<w){var sw=R(80,150);var tone=R(115,150);
    c.save();rr(c,x+2,y+3,sw-4,58,5);c.clip();var gg=c.createLinearGradient(x,y,x,y+64);gg.addColorStop(0,rgb(tone+12,tone+6,tone-6));gg.addColorStop(1,rgb(tone-14,tone-18,tone-28));c.fillStyle=gg;c.fillRect(x,y,sw,64);
    for(var k=0;k<120;k++){var v=tone+R(-40,40);c.fillStyle=rgb(v,v-4,v-12,.3);c.fillRect(x+rnd()*sw,y+rnd()*64,1+rnd()*3,1+rnd()*2);}
    if(rnd()<.3){c.fillStyle=rgb(70,100,45,.22);c.beginPath();c.ellipse(x+rnd()*sw,y+50,15+rnd()*20,8+rnd()*8,0,0,6.3);c.fill();}
    c.restore();x+=sw;}}});
var texWood=TX(256,256,function(c,w,h){c.fillStyle='#6a4a2b';c.fillRect(0,0,w,h);
  for(var p=0;p<8;p++){var x=p*32,t=R(-14,14);c.fillStyle=rgb(106+t,74+t,43+t);c.fillRect(x,0,32,h);
    for(var k=0;k<22;k++){c.strokeStyle=rgb(50,32,16,R(.1,.35));c.lineWidth=1;c.beginPath();var gx=x+rnd()*32;c.moveTo(gx,0);c.bezierCurveTo(gx+R(-4,4),h*.3,gx+R(-4,4),h*.6,gx+R(-3,3),h);c.stroke();}
    c.fillStyle='rgba(20,10,4,.7)';c.fillRect(x,0,1.5,h);}
  for(var n=0;n<5;n++){c.fillStyle='rgba(40,24,10,.5)';c.beginPath();c.ellipse(rnd()*w,rnd()*h,3,6,0,0,6.3);c.fill();}});
var texHay=TX(256,256,function(c,w,h){c.fillStyle='#b8933e';c.fillRect(0,0,w,h);
  for(var i=0;i<3500;i++){c.strokeStyle=pick(['#d8b455','#a37e2e','#e6c76a','#8e6a22']);c.lineWidth=1;var x=rnd()*w,y=rnd()*h;c.beginPath();c.moveTo(x,y);c.lineTo(x+R(-10,10),y+R(-3,3));c.stroke();}});
var texSoil=TX(256,256,function(c,w,h){c.fillStyle='#3a2a1c';c.fillRect(0,0,w,h);
  for(var r=0;r<8;r++){var gg=c.createLinearGradient(0,r*32,0,r*32+32);gg.addColorStop(0,'rgba(95,68,42,.8)');gg.addColorStop(.5,'rgba(60,42,26,.1)');gg.addColorStop(1,'rgba(20,12,6,.8)');c.fillStyle=gg;c.fillRect(0,r*32,w,32);}
  for(var i=0;i<1800;i++){var v=30+rnd()*70;c.fillStyle=rgb(v+20,v,v-14,.7);c.fillRect(rnd()*w,rnd()*h,1+rnd()*2.5,1+rnd()*2);}});
var texShingle=TX(256,256,function(c,w,h){c.fillStyle='#2e2218';c.fillRect(0,0,w,h);
  for(var r=0;r<10;r++){var y=r*26;var x=(r%2)*16-16;while(x<w){var t=R(-14,14);c.fillStyle=rgb(92+t,66+t,44+t);rr(c,x+1,y+1,30,26,3);c.fill();c.strokeStyle='rgba(0,0,0,.4)';c.stroke();
    for(var k=0;k<6;k++){c.fillStyle=rgb(30,20,10,.25);c.fillRect(x+rnd()*30,y+rnd()*24,1,5+rnd()*8);}x+=32;}}});
var texTile=TX(256,256,function(c,w,h){c.fillStyle='#3a1a10';c.fillRect(0,0,w,h);
  for(var r=0;r<8;r++){var y=r*32,off=(r%2)*16;for(var x=-16+off;x<w;x+=32){var t=R(-20,20);var gg=c.createLinearGradient(x,y,x,y+32);gg.addColorStop(0,rgb(190+t,86+t*.4,52));gg.addColorStop(1,rgb(130+t,52,32));c.fillStyle=gg;c.beginPath();c.moveTo(x,y);c.lineTo(x+32,y);c.lineTo(x+32,y+20);c.arc(x+16,y+20,16,0,PI);c.lineTo(x,y);c.fill();}}
  noise(c,w,h,1500,.35,0,255);});
var texLeaf=TX(256,256,function(c,w,h){c.fillStyle='#c4c4c4';c.fillRect(0,0,w,h);
  for(var i=0;i<900;i++){var v=R(150,255);c.fillStyle=rgb(v,v,v,.7);c.save();c.translate(rnd()*w,rnd()*h);c.rotate(rnd()*6.3);c.beginPath();c.ellipse(0,0,R(4,9),R(2,4),0,0,6.3);c.fill();c.restore();}
  for(i=0;i<200;i++){c.fillStyle='rgba(60,60,60,.3)';c.beginPath();c.arc(rnd()*w,rnd()*h,R(1,2.5),0,6.3);c.fill();}});
var texTuft=TX(128,128,function(c,w,h){c.clearRect(0,0,w,h);
  for(var i=0;i<26;i++){var x=R(14,w-14),hh=R(50,120),bend=R(-26,26);c.strokeStyle=pick(['#3f8a2b','#2c6a1e','#5aa640','#4a9a30','#78b84c']);c.lineWidth=R(2,4.5);c.lineCap='round';
    c.beginPath();c.moveTo(x,h);c.quadraticCurveTo(x+bend*.3,h-hh*.55,x+bend,h-hh);c.stroke();}});
var texWater=TX(256,256,function(c,w,h){var g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,'#16526a');g.addColorStop(.5,'#1d7a8e');g.addColorStop(1,'#0f4258');c.fillStyle=g;c.fillRect(0,0,w,h);
  for(var i=0;i<60;i++){c.strokeStyle=rgb(190,235,250,R(.06,.22));c.lineWidth=R(1,2.2);c.beginPath();var x=rnd()*w,y=rnd()*h;c.moveTo(x,y);c.bezierCurveTo(x+20,y-6,x+40,y+6,x+60,y);c.stroke();c.moveTo(x-w,y);c.bezierCurveTo(x-w+20,y-6,x-w+40,y+6,x-w+60,y);c.stroke();}
  for(i=0;i<80;i++){c.fillStyle='rgba(255,255,255,'+R(.05,.3)+')';c.fillRect(rnd()*w,rnd()*h,2,1);}});
var texGlow=C.canvasTex(64,64,function(c,w,h){var g=c.createRadialGradient(32,32,1,32,32,31);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.25,'rgba(255,255,255,.55)');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(0,0,64,64);});
function archTex(lit,seed){return C.canvasTex(128,256,function(c,w,h){c.clearRect(0,0,w,h);
  function arch(x0,y0,x1,y1){c.beginPath();c.moveTo(x0,y1);c.lineTo(x0,y0+(x1-x0)/2);c.arc((x0+x1)/2,y0+(x1-x0)/2,(x1-x0)/2,PI,0);c.lineTo(x1,y1);c.closePath();}
  arch(2,2,w-2,h-2);c.fillStyle='#b4a98f';c.fill();c.strokeStyle='#6a6050';c.lineWidth=3;c.stroke();
  arch(14,14,w-14,h-14);
  if(lit){var g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#ffe3a0');g.addColorStop(1,'#e8962c');c.fillStyle=g;}else{var g2=c.createLinearGradient(0,0,0,h);g2.addColorStop(0,'#1a2a4a');g2.addColorStop(1,'#0c1428');c.fillStyle=g2;}
  c.fill();
  if(lit){c.fillStyle='rgba(120,30,40,.8)';c.beginPath();c.moveTo(14,70);c.quadraticCurveTo(40,120,22,h-14);c.lineTo(14,h-14);c.fill();c.beginPath();c.moveTo(w-14,70);c.quadraticCurveTo(w-40,120,w-22,h-14);c.lineTo(w-14,h-14);c.fill();
    c.fillStyle='rgba(60,30,10,.9)';c.fillRect(30+seed*8,140,34,22);}
  else{c.fillStyle='rgba(255,255,255,.7)';for(var i=0;i<6;i++)c.fillRect(24+rnd()*80,24+rnd()*100,2,2);}
  c.strokeStyle='#4a3a28';c.lineWidth=5;c.beginPath();c.moveTo(w/2,14);c.lineTo(w/2,h-14);c.moveTo(14,h*.45);c.lineTo(w-14,h*.45);c.stroke();});}
function signTex(txt,w,h,bg,fg,bd,fs0){return C.canvasTex(w,h,function(c,W,H){
  var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,bg);g.addColorStop(1,bg);c.fillStyle=g;c.fillRect(0,0,W,H);
  c.strokeStyle=bd||'#d8a64a';c.lineWidth=Math.max(3,H*.04);c.strokeRect(H*.05,H*.05,W-H*.1,H-H*.1);
  var lines=txt.split('\n'),fs=fs0||H*.5/lines.length*1.6;c.fillStyle=fg||'#ffe9b0';c.textAlign='center';c.textBaseline='middle';
  c.font='bold '+fs+'px Arial, sans-serif';var mw=0;lines.forEach(function(l){mw=Math.max(mw,c.measureText(l).width);});
  while(mw>W-H*.35&&fs>12){fs-=2;c.font='bold '+fs+'px Arial, sans-serif';mw=0;lines.forEach(function(l){mw=Math.max(mw,c.measureText(l).width);});}
  lines.forEach(function(l,i){c.fillText(l,W/2,H/2+(i-(lines.length-1)/2)*fs*1.18);});});}
/* חומרים משותפים */
function TM(tex,rough,o){var op={map:tex,roughness:rough==null?.9:rough,metalness:0};if(o)for(var q in o)op[q]=o[q];return new T.MeshStandardMaterial(op);}
var mGrass=TM(texGrass,1,{emissive:0x0c200a});
var mGravel=TM(texGravel,1),mFlag=TM(texFlag,.85),mWall=TM(texWall,.92),mWood=TM(texWood,.8),mHay=TM(texHay,1),mSoil=TM(texSoil,1),mShingle=TM(texShingle,.9),mTile=TM(texTile,.75);
var mCastle=TM(texWall,.92,{color:0xe0d6c4});
var mLeaf=TM(texLeaf,.85,{side:T.DoubleSide});
var mIron=M(0x1c1c20,.5,.7),mDark=M(0x2a1c12,.85),mWoodD=M(0x4a3020,.8),mWoodL=M(0x9a7442,.8),mStone=M(0x8a8478,.9),mStoneD=M(0x5e5a52,.95),mWhite=M(0xe9e4d6,.9),mBlack=M(0x111114,.6);
var mGlass=new T.MeshStandardMaterial({color:0xbfe6f0,roughness:.05,metalness:.1,transparent:true,opacity:.2,side:T.DoubleSide,depthWrite:false});
var mWater=new T.MeshStandardMaterial({map:texWater,color:0xffffff,roughness:.08,metalness:.35,transparent:true,opacity:.86,emissive:0x0a3a4a,emissiveIntensity:.8});
/* ---------- גיאומטריה: עזרים (הכול נמזג אחר כך לפי חומר) ---------- */
var G_SPH=new T.SphereGeometry(1,12,8);
function E(g,rx,ry,rz,m,x,y,z,rot){var o=new T.Mesh(G_SPH,m);o.scale.set(rx,ry,rz);o.position.set(x,y,z);if(rot)o.rotation.set(rot[0],rot[1],rot[2]);g.add(o);return o;}
function Cy(g,rt,rb,h,m,x,y,z,seg,rot,tile){var ge=new T.CylinderGeometry(rt,rb,h,seg||12,1);if(tile)scaleUV(ge,Math.PI*2*Math.max(rt,rb)/tile,h/tile);var o=new T.Mesh(ge,m);o.position.set(x,y,z);if(rot)o.rotation.set(rot[0],rot[1],rot[2]);g.add(o);return o;}
function Cn(g,r,h,m,x,y,z,seg,rot){var o=new T.Mesh(new T.ConeGeometry(r,h,seg||12),m);o.position.set(x,y,z);if(rot)o.rotation.set(rot[0],rot[1],rot[2]);g.add(o);return o;}
function scaleUV(ge,u,v){var a=ge.attributes.uv;for(var i=0;i<a.count;i++)a.setXY(i,a.getX(i)*u,a.getY(i)*v);}
function Bx(g,w,h,d,m,x,y,z,ry,tile){var ge=new T.BoxGeometry(w,h,d);
  if(tile){var a=ge.attributes.uv,fs=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]];for(var f=0;f<6;f++)for(var i=0;i<4;i++){var k=f*4+i;a.setXY(k,a.getX(k)*fs[f][0]/tile,a.getY(k)*fs[f][1]/tile);}}
  var o=new T.Mesh(ge,m);o.position.set(x,y,z);if(ry)o.rotation.y=ry;g.add(o);return o;}
function Pl(g,w,d,m,x,y,z,u,v,ry){var ge=new T.PlaneGeometry(w,d);ge.rotateX(-PI/2);if(u)scaleUV(ge,u,v);var o=new T.Mesh(ge,m);o.position.set(x,y,z);if(ry)o.rotation.y=ry;g.add(o);return o;}
function Vp(g,w,h,m,x,y,z,ry,u,v){var ge=new T.PlaneGeometry(w,h);if(u)scaleUV(ge,u,v);var o=new T.Mesh(ge,m);o.position.set(x,y,z);o.rotation.y=ry||0;g.add(o);return o;}
function Disc(g,r,m,x,y,z,seg,u){var ge=new T.CircleGeometry(r,seg||36);ge.rotateX(-PI/2);if(u)scaleUV(ge,u,u);var o=new T.Mesh(ge,m);o.position.set(x,y,z);g.add(o);return o;}
function Tr(g,Rr,r,m,x,y,z,arc,rot,seg){var o=new T.Mesh(new T.TorusGeometry(Rr,r,seg||8,24,arc||PI*2),m);o.position.set(x,y,z);if(rot)o.rotation.set(rot[0],rot[1],rot[2]);g.add(o);return o;}
function Lathe(g,pts,m,x,y,z,seg){var o=new T.Mesh(new T.LatheGeometry(pts.map(function(p){return new T.Vector2(p[0],p[1]);}),seg||28),m);o.position.set(x,y,z);g.add(o);return o;}
function Gp(g,x,y,z,ry){var o=new T.Group();o.position.set(x,y,z);if(ry)o.rotation.y=ry;g.add(o);return o;}
/* מיזוג גיאומטריה סטטית לפי חומר: פחות קריאות ציור */
function mergeLocal(g){
  g.updateMatrixWorld(true);var inv=new T.Matrix4().copy(g.matrixWorld).invert(),list=[];
  (function walk(o){o.children.slice().forEach(function(c){if(c.userData.keep)return;if(c.userData.sep){mergeLocal(c);return;}
    if(c.isMesh&&!c.isInstancedMesh&&c.geometry&&c.material&&!Array.isArray(c.material)&&c.geometry.attributes.position){list.push(c);}else if(c.children&&c.children.length)walk(c);});})(g);
  var bk={},v=new T.Vector3(),n=new T.Vector3();
  list.forEach(function(me){var ge=me.geometry,mm=new T.Matrix4().multiplyMatrices(inv,me.matrixWorld),nm=new T.Matrix3().getNormalMatrix(mm);
    var b=bk[me.material.uuid];if(!b)b=bk[me.material.uuid]={m:me.material,p:[],n:[],u:[],i:[],o:0};
    var P=ge.attributes.position,N=ge.attributes.normal,U=ge.attributes.uv;
    for(var i=0;i<P.count;i++){v.fromBufferAttribute(P,i).applyMatrix4(mm);b.p.push(v.x,v.y,v.z);if(N){n.fromBufferAttribute(N,i).applyMatrix3(nm).normalize();b.n.push(n.x,n.y,n.z);}else b.n.push(0,1,0);if(U)b.u.push(U.getX(i),U.getY(i));else b.u.push(0,0);}
    if(ge.index){for(i=0;i<ge.index.count;i++)b.i.push(ge.index.getX(i)+b.o);}else{for(i=0;i<P.count;i++)b.i.push(i+b.o);}
    b.o+=P.count;me.parent.remove(me);});
  Object.keys(bk).forEach(function(k){var b=bk[k],ge=new T.BufferGeometry();ge.setAttribute('position',new T.Float32BufferAttribute(b.p,3));ge.setAttribute('normal',new T.Float32BufferAttribute(b.n,3));ge.setAttribute('uv',new T.Float32BufferAttribute(b.u,2));
    ge.setIndex(b.o>65000?new T.Uint32BufferAttribute(b.i,1):new T.Uint16BufferAttribute(b.i,1));var o=new T.Mesh(ge,b.m);g.add(o);});
}
/* ---------- מאגרי מופעים (InstancedMesh) לכל חדר ---------- */
var GEO={hedge:new T.SphereGeometry(1,7,5),can:new T.SphereGeometry(1,10,7),fruit:new T.SphereGeometry(1,8,6),flower:new T.SphereGeometry(1,6,5),rock:new T.IcosahedronGeometry(1,1),
  reed:new T.ConeGeometry(.03,1,4),cat:new T.CylinderGeometry(.03,.03,.3,6),lily:(function(){var g=new T.CircleGeometry(.3,12,.35,5.6);g.rotateX(-PI/2);return g;})(),
  tuft:(function(){var a=new T.PlaneGeometry(.7,.55);a.translate(0,.275,0);var b=a.clone();b.rotateY(PI/3);var c2=a.clone();c2.rotateY(-PI/3);var ps=[],ns=[],us=[],ix=[],o=0;[a,b,c2].forEach(function(q){for(var i=0;i<q.attributes.position.count;i++){ps.push(q.attributes.position.getX(i),q.attributes.position.getY(i),q.attributes.position.getZ(i));ns.push(0,1,0);us.push(q.attributes.uv.getX(i),q.attributes.uv.getY(i));}
    for(i=0;i<q.index.count;i++)ix.push(q.index.getX(i)+o);o+=q.attributes.position.count;});var g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(ps,3));g.setAttribute('normal',new T.Float32BufferAttribute(ns,3));g.setAttribute('uv',new T.Float32BufferAttribute(us,2));g.setIndex(ix);return g;})()};
var PMAT={hedge:mLeaf,can:mLeaf,fruit:M(0xffffff,.55),flower:M(0xffffff,.6,0,{emissive:0x181818}),rock:M(0xb8b2a4,.95),reed:M(0x5a7a34,.9,0,{side:T.DoubleSide}),cat:M(0x5a3a22,.9),lily:M(0x3f8a3a,.7,0,{side:T.DoubleSide,emissive:0x0a2008}),
  tuft:new T.MeshStandardMaterial({map:texTuft,alphaTest:.4,side:T.DoubleSide,roughness:1,emissive:0x0a1a08})};
var _m4=new T.Matrix4(),_q=new T.Quaternion(),_e=new T.Euler(),_s=new T.Vector3(),_p=new T.Vector3(),_c=new T.Color();
var rooms={},allRooms=[],wo=null;
function nearestRoom(x,z){var best=null,bd=1e9;RD.forEach(function(q){var b=q.b,dx=Math.max(b[0]-x,0,x-b[1]),dz=Math.max(b[2]-z,0,z-b[3]),d=dx*dx+dz*dz;if(d<bd){bd=d;best=q;}});return rooms[best.id];}
function mkR(id){if(rooms[id])return rooms[id];var o={id:id,g:new T.Group(),pl:{}};root.add(o.g);rooms[id]=o;allRooms.push(o);return o;}
function P(r,kind,x,y,z,sx,sy,sz,ry,hex,rx,rz){if(r===wo)r=nearestRoom(x,z);var pl=r.pl[kind]||(r.pl[kind]={m:[],c:[],mx:0,pts:[]});
  _e.set(rx||0,ry||0,rz||0);_q.setFromEuler(_e);_p.set(x,y,z);_s.set(sx,sy==null?sx:sy,sz==null?sx:sz);_m4.compose(_p,_q,_s);pl.m.push(_m4.toArray());_c.setHex(hex==null?0xffffff:hex);pl.c.push(_c.r,_c.g,_c.b);pl.pts.push(x,y,z);pl.mx=Math.max(pl.mx,sx,sy||0,sz||0);}
function finalizeRoom(r){
  if(r.id!=='world')scatterTufts(r);
  Object.keys(r.pl).forEach(function(k){var pl=r.pl[k],n=pl.m.length;if(!n)return;var ge=GEO[k].clone();var im=new T.InstancedMesh(ge,PMAT[k],n);
    for(var i=0;i<n;i++){_m4.fromArray(pl.m[i]);im.setMatrixAt(i,_m4);}
    im.instanceColor=new T.InstancedBufferAttribute(new Float32Array(pl.c),3);
    var bb=new T.Box3();for(i=0;i<n;i++)bb.expandByPoint(_p.set(pl.pts[i*3],pl.pts[i*3+1],pl.pts[i*3+2]));var sp=new T.Sphere();bb.getBoundingSphere(sp);sp.radius+=pl.mx*1.2+1;ge.boundingSphere=sp;
    im.userData.keep=true;r.g.add(im);});
  mergeLocal(r.g);
}
/* ---------- מעקב מצלמה: שמיים, תאורה וערפל פעילים רק כשהשחקן בגן ---------- */
var inG=false,hits=[],lights=[],extraAnim=[];
function anim(f){C.winAnim.push(function(t){if(inG)f(t);});}
var fog0=null;
var hemi=new T.HemisphereLight(0x7a9cff,0x1c2a14,0);S.add(hemi);
function mkLight(col,int,dist,x,y,z){var L=new T.PointLight(col,0,dist,1.6);L.position.set(x,y,z);S.add(L);L.userData.I=int;lights.push(L);return L;}
var sky=new T.Group();sky.visible=false;S.add(sky);
var skyMat=new T.MeshBasicMaterial({map:C.canvasTex(512,256,function(c,w,h){var g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#03061a');g.addColorStop(.3,'#0a1638');g.addColorStop(.46,'#1d3560');g.addColorStop(.5,'#2c4a78');g.addColorStop(.52,'#0f1a2e');g.addColorStop(1,'#060a14');c.fillStyle=g;c.fillRect(0,0,w,h);
  for(var i=0;i<26;i++){var x=i/26*w,y=h*(.18+.1*Math.sin(i*.5)+.08*Math.cos(i*.9));var gg=c.createRadialGradient(x,y,2,x,y,40);gg.addColorStop(0,'rgba(150,170,230,.12)');gg.addColorStop(1,'rgba(150,170,230,0)');c.fillStyle=gg;c.fillRect(x-40,y-40,80,80);}}),side:T.BackSide,fog:false,depthWrite:false});
var skyDome=new T.Mesh(new T.SphereGeometry(40,24,16),skyMat);skyDome.renderOrder=-10;sky.add(skyDome);
var starG=new T.BufferGeometry(),sp=[],sc=[];for(var i=0;i<650;i++){var th=rnd()*PI*2,ph=Math.acos(rnd()*.95+.05)*.98;var rr0=38;sp.push(rr0*Math.sin(ph)*Math.cos(th),rr0*Math.cos(ph),rr0*Math.sin(ph)*Math.sin(th));var k=R(.55,1);var tt=rnd();sc.push(k*(tt<.2?.8:1),k*(tt<.2?.85:1),k*(tt>.8?.75:1));}
starG.setAttribute('position',new T.Float32BufferAttribute(sp,3));starG.setAttribute('color',new T.Float32BufferAttribute(sc,3));
var stars=new T.Points(starG,new T.PointsMaterial({size:2.2,sizeAttenuation:false,vertexColors:true,fog:false,transparent:true,depthWrite:false}));stars.renderOrder=-9;sky.add(stars);
var star2=new T.Points(starG,new T.PointsMaterial({size:3.4,sizeAttenuation:false,color:0xcfe0ff,fog:false,transparent:true,opacity:.3,depthWrite:false}));star2.renderOrder=-9;sky.add(star2);
var moonT=C.canvasTex(256,256,function(c,w,h){var g=c.createRadialGradient(128,128,20,128,128,126);g.addColorStop(0,'rgba(255,248,215,.55)');g.addColorStop(.3,'rgba(190,210,255,.18)');g.addColorStop(1,'rgba(150,180,255,0)');c.fillStyle=g;c.fillRect(0,0,w,h);
  var d=c.createRadialGradient(118,118,10,128,128,52);d.addColorStop(0,'#fffbe6');d.addColorStop(1,'#e9e2c0');c.fillStyle=d;c.beginPath();c.arc(128,128,50,0,6.3);c.fill();
  c.fillStyle='rgba(150,140,110,.28)';[[110,112,13],[145,135,17],[128,152,9],[150,102,9],[108,140,7]].forEach(function(q){c.beginPath();c.arc(q[0],q[1],q[2],0,6.3);c.fill();});});
var moon=new T.Sprite(new T.SpriteMaterial({map:moonT,fog:false,transparent:true,depthWrite:false}));moon.scale.set(15,15,1);moon.position.set(22,19,-24);moon.renderOrder=-8;sky.add(moon);
var cloudT=C.canvasTex(128,64,function(c,w,h){for(var i=0;i<14;i++){var x=R(20,108),y=R(20,44),r=R(10,22);var g=c.createRadialGradient(x,y,1,x,y,r);g.addColorStop(0,'rgba(60,76,110,.55)');g.addColorStop(1,'rgba(60,76,110,0)');c.fillStyle=g;c.fillRect(0,0,w,h);}});
var clouds=[];for(i=0;i<7;i++){var cl=new T.Sprite(new T.SpriteMaterial({map:cloudT,fog:false,transparent:true,depthWrite:false,opacity:R(.5,.9)}));var ca=R(0,PI*2),ce=R(.25,.6);cl.scale.set(R(14,24),R(5,8),1);cl.userData.a=ca;cl.userData.e=ce;cl.renderOrder=-8;sky.add(cl);clouds.push(cl);}
var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;S.add(trk);
var gst=0;
trk.onBeforeRender=function(rd,sc2,cam){var x=cam.position.x,z=cam.position.z,on=x>12.8&&z>-12&&z<37,vis=on||(x>4.4&&z>3&&z<12.2);var ns=on?2:vis?1:0;
  if(vis)sky.position.copy(cam.position);
  if(ns!==gst){var was=gst;gst=ns;inG=on;root.visible=vis;sky.visible=vis;hemi.intensity=on?0.95:0;lights.forEach(function(L){L.intensity=on?L.userData.I:vis?L.userData.I*.5:0;});hits.forEach(function(h){h.visible=on&&!h.userData.off;});
    if(!fog0&&S.fog)fog0={c:S.fog.color.getHex(),n:S.fog.near,f:S.fog.far};
    if(S.fog&&fog0){if(on){S.fog.color.setHex(0x101c36);S.fog.near=11;S.fog.far=36;}else{S.fog.color.setHex(fog0.c);S.fog.near=fog0.n;S.fog.far=fog0.f;}}}};
root.visible=false;
anim(function(t){stars.material.opacity=.8+Math.sin(t*1.7)*.15;star2.material.opacity=.15+Math.sin(t*2.3+1)*.15;clouds.forEach(function(c2,i){var a=c2.userData.a+t*.006*(1+i*.1),e=c2.userData.e;c2.position.set(Math.cos(a)*34*Math.cos(e),34*Math.sin(e)+4,Math.sin(a)*34*Math.cos(e));});});
/* ---------- שטחים ---------- */
var BOUND={x0:12.62,x1:44.9,z0:-9.9,z1:34.9};
var mBark=TM(texWood,.95,{color:0x6a5e50});
var GREENS=[0x3e7a2c,0x4a8a34,0x356a28,0x568f3a,0x2f6024];
wo=mkR('world');
Pl(wo.g,BOUND.x1-BOUND.x0+8,BOUND.z1-BOUND.z0+8,mGrass,(BOUND.x0+BOUND.x1)/2+3,-0.03,(BOUND.z0+BOUND.z1)/2,(BOUND.x1-BOUND.x0+8)/3.2,(BOUND.z1-BOUND.z0+8)/3.2);
function glowSpr(r,x,y,z,s,col,op){var m=new T.Sprite(new T.SpriteMaterial({map:texGlow,color:col,blending:T.AdditiveBlending,transparent:true,depthWrite:false,opacity:op==null?.85:op}));m.scale.set(s,s,1);m.position.set(x,y,z);m.userData.keep=true;r.g.add(m);return m;}
var BLK=[];/* אזורים בלי דשא/פרחים */
function block(x0,z0,x1,z1){BLK.push([x0,z0,x1,z1]);}
function blocked(x,z){for(var i=0;i<BLK.length;i++){var b=BLK[i];if(x>b[0]&&x<b[2]&&z>b[1]&&z<b[3])return true;}return false;}
var _pathN=0;function path(r,x0,z0,x1,z1,m,rep){var w=x1-x0,d=z1-z0;Pl(r.g,w,d,m||mFlag,(x0+x1)/2,0.014+(_pathN++%8)*0.0004,(z0+z1)/2,w/(rep||3),d/(rep||3));block(x0-.1,z0-.1,x1+.1,z1+.1);}
function circ(r,cx,cz,rad,m,y,rep){Disc(r.g,rad,m||mFlag,cx,y||0.014,cz,40,rad*2/(rep||3));block(cx-rad,cz-rad,cx+rad,cz+rad);}
/* גדר חיה: ערימת גושי עלווה, עם פתחים לשערים */
function hedge(r,x0,z0,x1,z1,h,gaps,cols,fl){
  var horiz=Math.abs(z1-z0)<.01,len=horiz?Math.abs(x1-x0):Math.abs(z1-z0),n=Math.round(len/.4);cols=cols||[0x1f4a1c,0x2a5a24,0x24521f,0x33692a,0x1a3f18];
  for(var i=0;i<=n;i++){var t=i/n,pos=horiz?x0+(x1-x0)*t:z0+(z1-z0)*t;
    var skip=false;(gaps||[]).forEach(function(g){if(pos>g[0]-.05&&pos<g[1]+.05)skip=true;});if(skip)continue;
    for(var row=0;row<2;row++){var off=(row?.22:-.22)+R(-.06,.06),hh=h*R(.82,1.05);
      var px=horiz?pos:x0+off,pz=horiz?z0+off:pos;P(r,'hedge',px,hh*.5,pz,R(.46,.6),hh*.5,R(.46,.6),R(0,6),pick(cols));}
    if(i%2===0)P(r,'hedge',horiz?pos:x0,h*.98,horiz?z0:pos,.4,.22,.4,R(0,6),pick(cols));
    if(fl&&rnd()<.5)P(r,'flower',(horiz?pos:x0)+R(-.3,.3),h*R(.4,.95),(horiz?z0:pos)+R(-.3,.3)+(horiz?.5:0),.055,.055,.055,0,pick(fl));
  }
  block(horiz?x0:x0-.6,horiz?z0-.6:z0,horiz?x1:x0+.6,horiz?z0+.6:z1);
}
function stoneWall(r,x0,z0,x1,z1,h,thick,gaps){
  var horiz=Math.abs(z1-z0)<.01,len=horiz?x1-x0:z1-z0;thick=thick||.55;
  var segs=[],cur=0;(gaps||[]).sort(function(a,b){return a[0]-b[0];}).forEach(function(g){segs.push([cur,g[0]-(horiz?x0:z0)]);cur=g[1]-(horiz?x0:z0);});segs.push([cur,len]);
  segs.forEach(function(s){var L=s[1]-s[0];if(L<.05)return;var mid=s[0]+L/2;
    if(horiz){Bx(r.g,L,h,thick,mWall,x0+mid,h/2,z0,0,2);Bx(r.g,L+.1,.14,thick+.2,mStone,x0+mid,h+.07,z0,0,2);}
    else{Bx(r.g,thick,h,L,mWall,x0,h/2,z0+mid,0,2);Bx(r.g,thick+.2,.14,L+.1,mStone,x0,h+.07,z0+mid,0,2);}});
  block(horiz?x0:x0-.5,horiz?z0-.5:z0,horiz?x1:x0+.5,horiz?z0+.5:z1);
}
/* שער: עמודי אבן, קשת ברזל עם קיסוס ופנסים */
function gate(r,x,z,axis,w,lamp){
  var g=Gp(r.g,x,0,z,axis==='z'?0:PI/2);var hw=w/2+.28;
  [-1,1].forEach(function(s){Cy(g,.26,.3,2.1,mStone,s*hw,1.05,0,10,0,2);Cy(g,.34,.3,.12,mStone,s*hw,2.16,0,10);E(g,.22,.2,.22,mStone,s*hw,2.35,0);Cy(g,.32,.34,.25,mStone,s*hw,.12,0,10);
    glowSpr(r,x+(axis==='z'?s*hw:0),2.7,z+(axis==='z'?0:s*hw),.9,0xffc060,.55);});
  Tr(g,hw,.045,mIron,0,2.15,0,PI,[0,0,0],6);
  for(var i=0;i<14;i++){var a=PI*(i+.5)/14;P(r,'hedge',x+(axis==='z'?Math.cos(a)*hw:0),2.15+Math.sin(a)*hw,z+(axis==='z'?0:Math.cos(a)*hw),.18,.14,.18,R(0,6),pick(GREENS));}
  [-1,1].forEach(function(s){var lf=Gp(g,s*(hw-.26),0,0,s*-1.2);Bx(lf,w/2-.05,1.4,.04,mIron,-s*(w/4-.02),.9,0);for(var k=0;k<4;k++)Bx(lf,.03,1.4,.05,mIron,-s*(w/4-.02)+(k-1.5)*.18,.9,0);});
}
/* ---------- חפצים משותפים ---------- */
function lamp(r,x,z,h){h=h||2.3;var g=Gp(r.g,x,0,z);Cy(g,.12,.16,.18,mIron,0,.09,0,8);Cy(g,.045,.06,h,mIron,0,h/2,0,8);Cy(g,.1,.045,.16,mIron,0,h,0,8);
  E(g,.15,.19,.15,B(0xffd890),0,h+.2,0);Cn(g,.2,.16,mIron,0,h+.46,0,8);E(g,.04,.04,.04,mIron,0,h+.56,0);glowSpr(r,x,h+.2,z,1.5,0xffb860,.7);}
function bench(r,x,z,ry){var g=Gp(r.g,x,0,z,ry||0);for(var i=0;i<4;i++)Bx(g,1.6,.04,.1,mWoodL,0,.46,-.16+i*.11);for(i=0;i<3;i++)Bx(g,1.6,.1,.03,mWoodL,0,.7+i*.14,-.26,0).rotation.x=-.12;
  [-.7,.7].forEach(function(s){Bx(g,.05,.46,.5,mIron,s,.23,0);Bx(g,.05,.5,.05,mIron,s,.72,-.26);Cy(g,.03,.03,.5,mIron,s,.65,.02,6,[0,0,PI/2]).scale.set(1,1,1);});}
function pot(r,x,z,s,col,withPlant){s=s||1;var g=Gp(r.g,x,0,z);Cy(g,.22*s,.15*s,.32*s,M(col||0xa5522e,.8),0,.16*s,0,12);Cy(g,.24*s,.22*s,.05*s,M(col||0xa5522e,.8),0,.33*s,0,12);Cy(g,.2*s,.2*s,.02,mSoil,0,.32*s,0,12);
  if(withPlant!==false){for(var i=0;i<4;i++)P(r,'hedge',x+R(-.1,.1)*s,.5*s+R(0,.15),z+R(-.1,.1)*s,.18*s,.14*s,.18*s,R(0,6),pick(GREENS));P(r,'flower',x,.62*s,z,.07*s,.07*s,.07*s,0,pick([0xff6a88,0xffd23a,0xffffff,0xc860ff]));}}
function tree(r,x,z,kind,s){s=s||1;var tr=Gp(r.g,x,0,z,R(0,6));
  var cols=GREENS;
  if(kind==='olive'){
    cols=[0x8fa07a,0x7a8f6a,0xa4b08c,0x6f8460,0x9aa886];
    Cy(tr,.2*s,.3*s,.5*s,mBark,0,.2*s,0,9);
    [[-.12,.09],[.12,-.1],[0,.12]].forEach(function(o,i){var b=Gp(tr,o[0]*s,.4*s,o[1]*s);b.rotation.z=o[0]*2.4;b.rotation.x=o[1]*2.2;Cy(b,.1*s,.17*s,1.0*s,mBark,0,.5*s,0,8).rotation.y=i;
      var b2=Gp(b,0,1.0*s,0);b2.rotation.z=-o[0]*3;b2.rotation.x=-o[1]*3;Cy(b2,.07*s,.1*s,.9*s,mBark,0,.4*s,0,7);});
    for(var i=0;i<11;i++){var a=i*2.4,rad=R(.2,1.15)*s;P(r,'can',x+Math.cos(a)*rad,(1.9+R(-.2,.55))*s,z+Math.sin(a)*rad,R(.55,.85)*s,R(.35,.5)*s,R(.55,.85)*s,R(0,6),pick(cols));}
    for(i=0;i<26;i++){var a2=rnd()*6.3,r2=R(.3,1.3)*s;P(r,'fruit',x+Math.cos(a2)*r2,(1.7+rnd()*.7)*s,z+Math.sin(a2)*r2,.026,.032,.026,0,pick([0x4a5a2a,0x2e3a22,0x5a4a5a]));}
    for(i=0;i<8;i++){var a3=rnd()*6.3,r3=R(.4,1.6)*s;P(r,'fruit',x+Math.cos(a3)*r3,.03,z+Math.sin(a3)*r3,.026,.02,.026,0,0x3a4426);}
    return;}
  if(kind==='cypress'){Cy(tr,.1*s,.16*s,.5*s,mBark,0,.2*s,0,8);for(var j=0;j<7;j++)P(r,'can',x+R(-.1,.1),(1.0+j*.55)*s,z+R(-.1,.1),(.62-j*.06)*s,.6*s,(.62-j*.06)*s,R(0,6),pick([0x17381a,0x1f4a22,0x143016]));
    P(r,'can',x,4.4*s,z,.22*s,.5*s,.22*s,0,0x1a4020);return;}
  if(kind==='poplar'){Cy(tr,.1*s,.15*s,1.4*s,mBark,0,.7*s,0,8);for(var j2=0;j2<9;j2++)P(r,'can',x+R(-.15,.15),(1.4+j2*.7)*s,z+R(-.15,.15),(.6-j2*.03)*s,.55*s,(.6-j2*.03)*s,R(0,6),pick([0x2a5a28,0x356a2a,0x244f22]));return;}
  if(kind==='willow'){Cy(tr,.2*s,.3*s,2.0*s,mBark,0,1.0*s,0,9);Cy(tr,.11*s,.15*s,1.3*s,mBark,.3*s,2.1*s,0,8,[0,0,-.5]);
    for(var q=0;q<9;q++){var a4=q*.7;P(r,'can',x+Math.cos(a4)*.7*s,(3.1+R(-.2,.3))*s,z+Math.sin(a4)*.7*s,.85*s,.5*s,.85*s,R(0,6),pick([0x6a9a4a,0x7aa855,0x5c8a40]));}
    for(q=0;q<60;q++){var a5=rnd()*6.3,r5=R(.8,2.1)*s;P(r,'can',x+Math.cos(a5)*r5,(2.1)*s-R(0,.4),z+Math.sin(a5)*r5,.05*s,R(.8,1.5)*s,.05*s,0,pick([0x7ab05a,0x8cc068,0x6a9f4c]));}return;}
  var fc={apple:0xc7282c,pear:0xc2c44a,pom:0xa3202a,fig:0x4a2850,lemon:0xe8d020}[kind]||0xc7282c;
  var th=kind==='pom'?1.1:1.55;Cy(tr,.1*s,.17*s,th*s,mBark,0,th*s/2,0,9);
  [[.4,0,.35],[-.4,0,.3],[0,.4,.3],[0,-.4,.3]].forEach(function(o){var b=Gp(tr,0,(th-.1)*s,0);b.rotation.z=-o[0];b.rotation.x=o[1];Cy(b,.04*s,.07*s,.9*s,mBark,0,.45*s,0,6);});
  var cn=kind==='pom'?7:12,rad0=kind==='fig'?1.35:1.1;
  for(var k=0;k<cn;k++){var a6=k*2.399,r6=Math.sqrt(k/cn)*rad0*s,yy=(th+.7+Math.sin(k*1.7)*.35+(1-Math.sqrt(k/cn))*.35)*s;if(kind==='pom')yy=(th+.3+rnd()*.5)*s;
    P(r,'can',x+Math.cos(a6)*r6,yy,z+Math.sin(a6)*r6,(kind==='pom'?.55:.75)*s,(kind==='pom'?.45:.6)*s,(kind==='pom'?.55:.75)*s,R(0,6),pick(cols));}
  var nf=kind==='pom'?6:16;for(k=0;k<nf;k++){var a7=rnd()*6.3,r7=R(.3,1.1)*s;P(r,'fruit',x+Math.cos(a7)*r7,(th+.3+rnd()*.9)*s,z+Math.sin(a7)*r7,.07,.07,.07,0,fc);}
  for(k=0;k<6;k++){var a8=rnd()*6.3,r8=R(.3,1.5)*s;P(r,'fruit',x+Math.cos(a8)*r8,.06,z+Math.sin(a8)*r8,.075,.065,.075,0,fc);}
}
function bed(r,x0,z0,x1,z1,o){o=o||{};var w=x1-x0,d=z1-z0,cx=(x0+x1)/2,cz=(z0+z1)/2,ed=o.edge||mStone;
  Bx(r.g,w,.2,.2,ed,cx,.1,z0,0,2);Bx(r.g,w,.2,.2,ed,cx,.1,z1,0,2);Bx(r.g,.2,.2,d,ed,x0,.1,cz,0,2);Bx(r.g,.2,.2,d,ed,x1,.1,cz,0,2);
  Pl(r.g,w,d,mSoil,cx,.17,cz,w/1.5,d/1.5);block(x0-.2,z0-.2,x1+.2,z1+.2);
  var n=Math.round(w*d*(o.dens||3));var fl=o.fl||[0xff6a88,0xffd23a,0xffffff,0xc860ff];
  for(var i=0;i<n;i++){var px=R(x0+.2,x1-.2),pz=R(z0+.2,z1-.2);var hh=o.h||.3;P(r,'hedge',px,.2+hh*.5,pz,R(.14,.24),hh*R(.4,.6),R(.14,.24),R(0,6),pick(o.leaf||GREENS));
    if(!o.nofl&&rnd()<(o.fp==null?.6:o.fp))P(r,'flower',px+R(-.05,.05),.2+hh*R(.9,1.15),pz+R(-.05,.05),R(.045,.075),R(.045,.07),R(.045,.075),0,pick(fl));}
}
function fence(r,x0,z0,x1,z1,gaps,h){h=h||1.0;var horiz=Math.abs(z1-z0)<.01,len=horiz?x1-x0:z1-z0;var n=Math.max(1,Math.round(len/1.4)),st=len/n;
  var ok=function(p){for(var i=0;i<(gaps||[]).length;i++)if(p>gaps[i][0]&&p<gaps[i][1])return false;return true;};
  for(var i=0;i<=n;i++){var p=(horiz?x0:z0)+i*st;if(!ok(p))continue;var px=horiz?p:x0,pz=horiz?z0:p;Cy(r.g,.05,.06,h+.1,mWoodL,px,(h+.1)/2,pz,6);E(r.g,.06,.04,.06,mWoodL,px,h+.1,pz);}
  for(i=0;i<n;i++){var a=(horiz?x0:z0)+i*st,b=a+st,mid=(a+b)/2;if(!ok(mid))continue;[.35,.75].forEach(function(yy){if(horiz)Bx(r.g,st,.07,.05,mWoodL,mid,yy*h/.9,z0);else Bx(r.g,.05,.07,st,mWoodL,x0,yy*h/.9,mid);});}
  block(horiz?x0:x0-.2,horiz?z0-.2:z0,horiz?x1:x0+.2,horiz?z0+.2:z1);
}
function rocks(r,cx,cz,n,spread,sz,col){for(var i=0;i<n;i++){var a=rnd()*6.3,d=Math.sqrt(rnd())*spread;P(r,'rock',cx+Math.cos(a)*d,sz*.25,cz+Math.sin(a)*d,sz*R(.5,1.4),sz*R(.3,.6),sz*R(.5,1.4),R(0,6),col||pick([0xb8b2a4,0x9a968a,0xa8a294,0x8a8678]));}}
function sign(r,x,y,z,ry,w,h,txt,bg,fg,bd){var tx=signTex(txt,Math.round(w*400),Math.round(h*400),bg||'#2a1c12',fg||'#ffe9b0',bd||'#c8a050');var m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tx}));m.position.set(x,y,z);m.rotation.y=ry;m.userData.keep=true;r.g.add(m);return m;}
function hay(r,x,y,z,ry){var g=Gp(r.g,x,y,z,ry);Bx(g,.9,.4,.5,mHay,0,.2,0,0,.6);for(var i=0;i<2;i++)Bx(g,.03,.41,.52,mDark,-.25+i*.5,.2,0);}
function roundBale(r,x,z,ry){var g=Gp(r.g,x,.55,z,ry);Cy(g,.55,.55,.9,mHay,0,0,0,16,[0,0,PI/2],.7);}
/* החלטות/קישור: נקודות חמות */
function decoy(rm,x,y,z,rad,msgs){C.DECOYS.push({p:[x,y,z],m:msgs});var h=C.mkHit('decoy',x,y,z,rad);h.userData.di=C.DECOYS.length-1;h.visible=false;hits.push(h);return h;}
function custom(name,x,y,z,rad,extra){var h=C.mkHit(name,x,y,z,rad);h.visible=false;if(extra)for(var q in extra)h.userData[q]=extra[q];hits.push(h);return h;}
function inv(){C.me.inv=C.me.inv||{};return C.me.inv;}
function reward(flag,pts,msg){var iv=inv();if(!iv[flag]){iv[flag]=1;C.me.pts=(C.me.pts||0)+pts;C.saveMe();C.refreshAll();C.toast(msg+' +'+pts+' נק׳');C.sfx('ok');return true;}return false;}
/* ---------- חדרים במערכת ---------- */
var RD=[
 {id:'g_court',name:'חצר הכניסה והמזרקה',emoji:'⛲',b:[12.7,24,1.2,14.4],spawn:[14.6,7.6,-PI/2],cx:18.3,cz:7.8},
 {id:'g_rose',name:'גן הוורדים והעשבים',emoji:'🌹',b:[13,24,-9.4,0.2],spawn:[18.5,-0.6,0],cx:18.5,cz:-4.6},
 {id:'g_veg',name:'גינת הירק והדחליל',emoji:'🥕',b:[25,35,-9.4,0.2],spawn:[25.8,-4.9,-PI/2],cx:30,cz:-4.6},
 {id:'g_pond',name:'האגם והברווזים',emoji:'🦆',b:[36,44.3,-9.4,0.2],spawn:[36.8,-4.9,-PI/2],cx:40,cz:-4.6},
 {id:'g_orchard',name:'הפרדס, הבד ופד הרחפן',emoji:'🫒',b:[25,44.3,1.2,14.4],spawn:[25.8,7.6,-PI/2],cx:34.6,cz:7.8},
 {id:'g_green',name:'חממה, באר וסככת כלים',emoji:'🏺',b:[13.85,24,15.4,34],spawn:[18.5,15.8,PI],cx:18.5,cz:24.7},
 {id:'g_stable',name:'האורווה והחצר החקלאית',emoji:'🐴',b:[25,44.3,15.4,34],spawn:[25.8,21.7,-PI/2],cx:34.6,cz:24.7}
];
RD.forEach(function(r){r.floor=1;r.y=0;C.addRoom(r);mkR(r.id);});
function conn(room,rect){C.addConn({room:room,rect:rect});}
conn('g_court',[12.2,13.4,6.95,8.25]);
conn('g_rose',[17.5,19.5,0.0,1.4]);conn('g_veg',[23.7,25.3,-5.9,-3.9]);conn('g_pond',[34.7,36.3,-5.9,-3.9]);conn('g_orchard',[23.7,25.3,6.6,8.6]);
conn('g_orchard',[29,31,0.0,1.4]);conn('g_orchard',[39.5,41.5,0.0,1.4]);conn('g_green',[17.5,19.5,14.2,15.6]);conn('g_stable',[23.7,25.3,20.7,22.7]);conn('g_stable',[33,35,14.2,15.6]);
/* ---------- גבולות: חומת אבן, גדרות חיות ושערים ---------- */
(function(){
  var r=wo;
  stoneWall(r,12.8,-9.9,44.9,-9.9,2.3);stoneWall(r,44.9,-9.9,44.9,34.9,2.3);stoneWall(r,12.8,34.9,44.9,34.9,2.3);
  stoneWall(r,12.8,-9.9,12.8,1.2,2.4);stoneWall(r,12.8,14.4,12.8,34.9,2.4);
  var HF=[0xff6a88,0xffd23a,0xffffff];
  hedge(r,12.9,.7,44.6,.7,1.7,[[17.5,19.5],[29,31],[39.5,41.5]],0,HF);
  hedge(r,12.9,14.9,44.6,14.9,1.7,[[17.5,19.5],[33,35]]);
  hedge(r,24.5,-9.7,24.5,.7,1.7,[[-5.9,-3.9]]);hedge(r,24.5,1.2,24.5,14.4,1.7,[[6.6,8.6]]);hedge(r,24.5,15.4,24.5,34.7,1.7,[[20.7,22.7]]);hedge(r,35.5,-9.7,35.5,.7,1.7,[[-5.9,-3.9]]);
  gate(r,18.5,.7,'z',2.0);gate(r,30,.7,'z',2.0);gate(r,40.5,.7,'z',2.0);gate(r,18.5,14.9,'z',2.0);gate(r,34,14.9,'z',2.0);
  gate(r,24.5,-4.9,'x',2.0);gate(r,35.5,-4.9,'x',2.0);gate(r,24.5,7.6,'x',2.0);gate(r,24.5,21.7,'x',2.0);
  /* עצים ענקיים מעבר לחומה, קו אופק */
  for(var i=0;i<26;i++){var a=i/26;tree(r,12.5+a*33+R(-.8,.8),-11.4-R(0,1.6),pick(['cypress','poplar','poplar']),R(1.3,1.9));tree(r,46.4+R(0,1.6),-10+a*45+R(-.8,.8),pick(['cypress','poplar']),R(1.3,1.9));tree(r,12.5+a*33+R(-.8,.8),36.4+R(0,1.6),pick(['cypress','poplar']),R(1.3,1.9));}
  for(i=0;i<8;i++){P(r,'can',R(10,48),-1.5,R(-16,-13),R(6,10),R(1.5,3),R(5,8),0,pick([0x14301a,0x1a3a20]));P(r,'can',R(47,52),-1.5,R(-10,36),R(4,6),R(1.5,3),R(5,8),0,pick([0x14301a,0x1a3a20]));}
  /* גבעול תלול דשא קצר בין ערוגות, מרקם עשב תלת-ממדי */
})();
/* ===== א. חצר הכניסה והמזרקה ===== */
var gondola;
(function(){
  var r=mkR('g_court'),FX=18.6,FZ=7.6;
  /* חזית הטירה עם חלונות קשת, שער מוסך ומרזבים */
  var fz0=1.2,fz1=14.4,fh=9.4;
  Bx(r.g,.68,fh,6.95-fz0,mCastle,12.96,fh/2,(fz0+6.95)/2,0,2.4);Bx(r.g,.68,fh,fz1-8.25,mCastle,12.96,fh/2,(8.25+fz1)/2,0,2.4);Bx(r.g,.68,fh-2.45,1.3,mCastle,12.96,2.45+(fh-2.45)/2,7.6,0,2.4);
  for(var zz=fz0+.25;zz<fz1;zz+=.9)if(zz<6.7||zz>8.5)Bx(r.g,.3,.5,.55,mStone,13.2,fh+.25,zz);
  Bx(r.g,.7,.22,fz1-fz0+.2,mStone,12.97,fh+.04,(fz0+fz1)/2);Bx(r.g,.8,.2,fz1-fz0,mStone,12.97,3.5,(fz0+fz1)/2);Bx(r.g,.8,.2,fz1-fz0,mStone,12.97,6.3,(fz0+fz1)/2);
  [[2.6,1],[4.7,0],[10.6,1],[12.7,1]].forEach(function(w,i){
    var t1=archTex(w[1],i),t2=archTex(i%2===0,i+3);
    [[1.2,2.0],[4.2,2.0],[7.2,2.0]].forEach(function(lv,li){if(li===0&&(w[0]>5&&w[0]<10))return;
      var m=new T.Mesh(new T.PlaneGeometry(1.0,2.0),new T.MeshBasicMaterial({map:(li+i)%3===0?t1:t2,transparent:true,alphaTest:.1,color:(li+i)%3===0?0xffffff:0xc8c8d8}));m.position.set(13.31,lv[0]+lv[1]/2,w[0]);m.rotation.y=PI/2;m.userData.keep=true;r.g.add(m);
      Bx(r.g,.3,.12,1.2,mStone,13.38,lv[0]-.02,w[0]);});
  });
  [[1.5,5.7],[1.5,9.9],[2.4,13.7],[1.2,3.4]].forEach(function(q){for(var i=0;i<46;i++)P(r,'hedge',13.38+R(0,.1),q[0]+R(0,5.6)*Math.pow(i/46,.8),q[1]+R(-.5,.5)*(1-i/60),.12,R(.18,.34),R(.2,.36),R(0,6),pick(GREENS));});
  /* שער הגן: קשת אבן ושלט */
  Bx(r.g,.8,.35,1.7,mStone,13.0,2.55,7.6,0,1);Bx(r.g,.45,2.4,.22,mStone,13.0,1.2,6.84);Bx(r.g,.45,2.4,.22,mStone,13.0,1.2,8.36);
  sign(r,13.32,3.07,7.6,PI/2,1.9,.46,'הגן והחצר','#14223f','#ffe9b0','#d8a64a');
  [-1,1].forEach(function(s){glowSpr(r,13.6,2.2,7.6+s*1.1,.8,0xffc060,.5);});
  block(12.6,6.4,16,8.8);
  /* ריצוף, פלזה וצמחייה */
  circ(r,FX,FZ,5.6,mGravel,0.008,3);circ(r,FX,FZ,4.5,mFlag,0.014,3);
  path(r,12.7,6.7,14.6,8.5,mFlag);path(r,14.4,6.9,16.2,8.3,mFlag);path(r,17.6,.6,19.6,3.4,mFlag);path(r,17.6,11.8,19.6,15.2,mFlag);path(r,22.4,6.7,25.2,8.5,mFlag);
  /* מזרקה */
  var mFo=TM(texWall,.8,{color:0xd8d0be});
  var bw=Lathe(r.g,[[0,0],[2.1,0],[2.1,.45],[2.22,.6],[2.12,.68],[1.9,.66],[1.88,.45],[1.7,.3],[0,.3]],mFo,FX,0,FZ,40);scaleUV(bw.geometry,12,2);
  var wat=Disc(r.g,1.88,mWater,FX,.53,FZ,40,1.2);wat.userData.keep=true;
  var col=Lathe(r.g,[[0,.3],[.55,.3],[.5,.55],[.28,.8],[.2,1.3],[.3,1.55],[.7,1.62],[.95,1.78],[.92,1.9],[.78,1.84],[.3,1.75],[0,1.75]],mFo,FX,0,FZ,32);scaleUV(col.geometry,8,2);
  Lathe(r.g,[[0,1.75],[.2,1.9],[.12,2.2],[.07,2.45],[0,2.5]],mFo,FX,0,FZ,16);
  var veil=new T.Mesh(new T.CylinderGeometry(.95,1.0,.28,32,1,true),new T.MeshStandardMaterial({map:texWater,transparent:true,opacity:.5,roughness:.1,side:T.DoubleSide,emissive:0x0a3a4a,depthWrite:false}));veil.position.set(FX,1.68,FZ);veil.userData.keep=true;r.g.add(veil);
  for(var i=0;i<4;i++){var a=i*PI/2+PI/4;Cy(r.g,.05,.05,.3,mIron,FX+Math.cos(a)*2.06,.8,FZ+Math.sin(a)*2.06,8);E(r.g,.1,.08,.1,mFo,FX+Math.cos(a)*2.06,.97,FZ+Math.sin(a)*2.06);}
  var jets=[];jets.push({sx:0,sy:2.45,sz:0,ex:0,ez:0,H:1.1,spread:.55,n:46});
  for(i=0;i<6;i++){var a2=i*PI/3;jets.push({sx:Math.cos(a2)*1.85,sy:1.0,sz:Math.sin(a2)*1.85,ex:Math.cos(a2)*.9,ez:Math.sin(a2)*.9,H:.7,spread:.12,n:26});}
  var NP=0;jets.forEach(function(j){NP+=j.n;});var pp=new Float32Array(NP*3),rnd0=[];var k=0;jets.forEach(function(j){for(var q=0;q<j.n;q++){rnd0.push(R(0,6.3),Math.sqrt(rnd()));}});
  var pg=new T.BufferGeometry();pg.setAttribute('position',new T.BufferAttribute(pp,3));
  var pts=new T.Points(pg,new T.PointsMaterial({map:texGlow,size:.12,color:0xdff4ff,transparent:true,opacity:.9,blending:T.AdditiveBlending,depthWrite:false}));pts.frustumCulled=false;r.g.add(pts);
  anim(function(t){texWater.offset.x=t*.012;texWater.offset.y=t*.007;veil.material.map.offset.y=-t*.5;var idx=0;
    jets.forEach(function(j){for(var q=0;q<j.n;q++){var s=(t*.8+q/j.n)%1,ra=rnd0[idx*2],rd=rnd0[idx*2+1];var ex=FX+j.ex+Math.cos(ra)*rd*j.spread,ez=FZ+j.ez+Math.sin(ra)*rd*j.spread;
      var sx=FX+j.sx,sz=FZ+j.sz,ey=.58;pp[idx*3]=sx+(ex-sx)*s;pp[idx*3+2]=sz+(ez-sz)*s;pp[idx*3+1]=j.sy+(ey-j.sy)*s*s+j.H*4*s*(1-s)*(j.sy>2?1:1);idx++;}});pg.attributes.position.needsUpdate=true;});
  glowSpr(r,FX,.7,FZ,4.2,0x58b8ff,.3);
  mkLight(0xffd7a0,1.3,15,FX,3.4,FZ);
  /* צמחייה סביב */
  [[14.8,3.8],[22.4,3.8],[14.8,11.4],[22.4,11.4]].forEach(function(q){lamp(r,q[0],q[1]);});
  bench(r,16.2,2.4,0);bench(r,21.2,13.2,PI);bench(r,14.8,12.6,PI);
  bed(r,13.3,1.9,15.2,3.0,{fl:[0xff5a7a,0xffd23a,0xff9a3a],h:.45,dens:5});bed(r,20.8,1.9,23.2,3.0,{fl:[0xc860ff,0xffffff,0xff7aa0],h:.45,dens:5});
  bed(r,13.8,12.6,16.0,13.8,{fl:[0xffd23a,0xff8a3a],h:.4,dens:5});bed(r,20.4,12.4,23.4,13.8,{fl:[0xffffff,0xff7aa0],h:.4,dens:5});
  tree(r,23.2,10.3,'cypress',.9);tree(r,23.2,5.0,'cypress',.9);
  [[16.9,5.5],[20.4,9.7],[16.9,9.7],[20.4,5.5]].forEach(function(q,i){pot(r,q[0],q[1],1.25,0xb86a3a,false);E(r.g,.3,.3,.3,M(0x2f6a28,.9),q[0],.8,q[1]);P(r,'hedge',q[0],.85,q[1],.3,.3,.3,0,0x2f6a28);});
  /* פסל יהודה המכבי */
  var sg=Gp(r.g,22.9,0,3.3,-2.4);Bx(sg,1.1,.9,1.1,mStone,0,.45,0,0,1.5);Bx(sg,1.25,.14,1.25,mStone,0,.97,0);Bx(sg,.95,.1,.95,mStone,0,.1,0);
  var st=C.person(0x8e8a80,0x7e7a70,0x9a968a,0x8a867c,function(K,o){Cy(K,.02,.02,.9,M(0x6e6a60,.5,.5),.34,.9,.12,6,[.3,0,0]);var sh=E(K,.22,.22,.04,M(0x6e6a60,.5,.4),-.3,.82,.1);o.armR.rotation.x=-.9;});
  st.g.scale.set(1.15,1.15,1.15);st.g.position.set(0,1.02,0);st.g.userData.sep=true;sg.add(st.g);
  decoy(r,22.9,1.8,3.3,.8,['פסל של יהודה המכבי ⚔️. הוא מחזיק חרב מאבן ונראה עצבני: מישהו הזיז לו את הנר.','הידעת? מתתיהו הכהן ממודיעין פתח את המרד נגד אנטיוכוס, ובנו יהודה, "המכבי", הוביל את הלוחמים עד לטיהור בית המקדש בשנת 164 לפני הספירה.','על הבסיס חרוט "מי כמוכה באלים ה׳". ממנו, לפי אחת הדעות, בא השם "מכבי". ואיך אתם מרגישים עכשיו? מכביים.']);
  decoy(r,FX,1.2,FZ,1.5,['מזרקה! ⛲ בקרקעית מונחים 3 שקלים, כפתור, וחצי סופגנייה שהתבלבלה במקום.','המים קרים וצלולים. הברווזים מהאגם מאמינים שזו בריכת הפרימיום שלהם.','על שפת המזרקה כתוב באותיות קטנות: "אסור להטביל מכבים". הם עדיין הטביעו אחד.','משב רוח, מים נתזים: מישהו אמר את המילה "גשם" והרים את המטרייה בלי סיבה.']);
  /* גונדולת מנקי חלונות */
  gondola=Gp(r.g,14.1,3.4,11.5,0);gondola.userData.keep=true;
  var gs=M(0xc9ccd2,.4,.7),gy=M(0xf0b820,.5,.2);Bx(gondola,.9,.08,1.9,gs,0,0,0);Bx(gondola,.9,.03,1.9,gy,0,.05,0);
  [[-.43,-.93],[.43,-.93],[-.43,.93],[.43,.93]].forEach(function(c){Cy(gondola,.02,.02,1.1,gs,c[0],.55,c[1],6);});
  [.35,.75,1.1].forEach(function(y){Bx(gondola,.03,.03,1.9,gs,.43,y,0);Bx(gondola,.03,.03,1.9,gs,-.43,y,0);Bx(gondola,.9,.03,.03,gs,0,y,.93);Bx(gondola,.9,.03,.03,gs,0,y,-.93);});
  Bx(gondola,.9,.16,.03,gy,0,.12,.93);Bx(gondola,.9,.16,.03,gy,0,.12,-.93);Bx(gondola,.03,.16,1.9,gy,.43,.12,0);Bx(gondola,.03,.16,1.9,gy,-.43,.12,0);
  Cy(gondola,.02,.02,.9,gs,.43,1.55,.93,6);Cy(gondola,.02,.02,.9,gs,.43,1.55,-.93,6);
  Cy(gondola,.12,.12,.35,M(0x2a6ac0,.6),-.1,.25,-.55,10);Cy(gondola,.09,.09,.3,M(0xdddddd,.5),.1,.22,.55,10);Bx(gondola,.2,.04,.3,mWoodL,0,.12,0);
  var ropeM=M(0xc9b88a,.9);var ropes=[0,1].map(function(i){var o=new T.Mesh(new T.CylinderGeometry(.018,.018,1,6),ropeM);o.userData.keep=true;r.g.add(o);return o;});
  Bx(r.g,.5,.45,3.2,mIron,13.8,9.8,11.5);Bx(r.g,1.9,.12,.12,mIron,14.5,9.9,10.55);Bx(r.g,1.9,.12,.12,mIron,14.5,9.9,12.45);
  var cl=C.person(0xe8782a,0x2a3a5a,0xd9a67a,0x2a1a10,function(K,o){Cy(K,.1,.11,.08,M(0xffc020,.5),0,1.42,0,10);E(K,.14,.06,.14,M(0xffc020,.5),0,1.38,0);Bx(K,.5,.04,.03,M(0xaaaaaa,.4,.6),.0,1.0,.3);o.armR.rotation.x=-1.4;});
  cl.g.position.set(0,.05,.1);cl.g.rotation.y=PI/2;cl.g.userData.keep=true;gondola.add(cl.g);
  var gh=decoy(r,14.4,4.5,11.5,1.5,['מנקה חלונות 🧽 בגונדולה. הוא מנגב את אותו חלון כבר שעה: "זה בגלל הבוץ של החצר".','הוא קורא למטה: "היי! את הדלת של הגן ניקיתי לפני שהגעתם!" אף אחד לא ביקש ממנו.','חבל הסנפלינג נראה חזק. המנקה אומר שהקשר "קשר חנוכייה": תשעה פיתולים, אחד גבוה.']);
  var cleanArm=cl.armR;
  anim(function(t){var y=3.3+Math.sin(t*.35)*1.6+1.6;gondola.position.y=y;gondola.position.z=11.5+Math.sin(t*.7)*.05;
    ropes.forEach(function(o,i){var top=9.85,bot=y+1.1,L=top-bot;o.scale.y=Math.max(.1,L);o.position.set(14.53,top-L/2,i?12.43:10.57);});
    gh.position.y=y+1.1;cleanArm.rotation.x=-1.4+Math.sin(t*3)*.35;cleanArm.rotation.z=Math.sin(t*3)*.25;});
  finalizeRoom(r);
})();
/* ===== ב. גן הוורדים והעשבים ===== */
function plantClump(g,n,x0,z0,x1,z1,leafCols,flCols,h,fl){for(var i=0;i<n;i++){var x=R(x0,x1),z=R(z0,z1);var hh=h*R(.6,1.1);E(g,R(.12,.2),hh*.5,R(.12,.2),M(pick(leafCols),.85),x,.2+hh*.5,z,[R(-.3,.3),R(0,6),R(-.3,.3)]);if(flCols&&rnd()<(fl==null?.7:fl))E(g,.06,.06,.06,M(pick(flCols),.6),x+R(-.05,.05),.2+hh*1.05,z+R(-.05,.05));}}
var dryG,aliveG,herbBits={};
(function(){
  var r=mkR('g_rose'),CX=18.5,CZ=-4.9;
  circ(r,CX,CZ,2.1,mFlag,.014,3);path(r,17.7,-2.9,19.3,.7,mFlag);path(r,20.5,-5.7,24.4,-4.1,mFlag);path(r,12.7,-5.7,16.4,-4.1,mGravel,2);
  /* שעון שמש */
  var sd=Gp(r.g,CX,0,CZ);Cy(sd,.5,.55,.18,mStone,0,.09,0,16);Lathe(sd,[[0,.18],[.28,.18],[.2,.4],[.14,.7],[.17,.95],[.34,1.0],[0,1.0]],M(0xc9c3b3,.85),0,0,0,18);
  var dial=Cy(sd,.42,.42,.04,M(0x9a6a2c,.35,.8),0,1.03,0,28);dial.rotation.x=.12;var gn=Bx(sd,.02,.3,.4,M(0x9a6a2c,.35,.8),0,1.2,0);gn.rotation.x=.3;
  for(var i=0;i<5;i++)P(r,'flower',CX+Math.cos(i*1.26)*1.55,.2,CZ+Math.sin(i*1.26)*1.55,.05,.04,.05,0,0xfff0a0);
  /* ערוגות */
  bed(r,14.1,-8.8,16.9,-6.3,{fl:[0xd8203a,0xff3a50,0xb01830],h:.75,dens:5.5,fp:.8});
  bed(r,14.1,-3.7,16.9,-1.2,{fl:[0xffa0c0,0xffd0e0,0xffffff,0xff7aa8],h:.75,dens:5.5,fp:.8});
  bed(r,20.1,-8.8,23.4,-6.3,{leaf:[0x4a6a3a,0x8fa088,0x5aa04a,0x3a8a30,0x6a8a4a],fl:[0xa070e0,0xc0a0f0,0xffffff],h:.5,dens:7,fp:.35});
  /* ערוגה יבשה (חידה) ואותה ערוגה חיה */
  var bx0=20.1,bx1=23.4,bz0=-3.7,bz1=-1.2;
  bed(r,bx0,bz0,bx1,bz1,{nofl:true,dens:0.01});
  dryG=Gp(r.g,0,0,0);dryG.userData.sep=true;aliveG=Gp(r.g,0,0,0);aliveG.userData.sep=true;
  Pl(dryG,3.1,2.3,M(0x6a5030,1),21.75,.19,-2.45);plantClump(dryG,22,bx0+.2,bz0+.2,bx1-.2,bz1-.2,[0x8a7a3a,0x6a5a2a,0x9a8a4a],[0x6a4a2a],.35,.5);
  for(i=0;i<10;i++){var qx=R(bx0+.3,bx1-.3),qz=R(bz0+.3,bz1-.3);Cy(dryG,.015,.015,.45,M(0x7a5a2a,.9),qx,.4,qz,5,[R(-.6,.6),0,R(-.6,.6)]);}
  plantClump(aliveG,34,bx0+.2,bz0+.2,bx1-.2,bz1-.2,[0x3a8a34,0x4a9a3a,0x2f7a30],[0xffd23a,0xff5a8a,0xff8a3a,0xffffff],.6,.9);aliveG.visible=false;
  sign(r,21.75,.75,-1.0,0,.9,.4,'ערוגה צמאה 💧','#3a2a18','#ffe9b0','#c8a050');Cy(r.g,.03,.03,.7,mWoodL,21.75,.4,-1.02,6);
  custom('g_dry',21.75,.5,-2.45,1.7);
  /* שורות עשבים עם שלטים */
  [['רוזמרין',20.9],['מנטה',21.8],['זעתר',22.7]].forEach(function(h){sign(r,h[1],.45,-6.15,PI,.45,.18,h[0],'#e9e0c8','#3a2a18','#8a7a58');Cy(r.g,.012,.012,.35,mWoodL,h[1],.25,-6.15,5);});
  /* קשת ורדים בכניסה */
  var ar=Gp(r.g,CX,0,-.2);[-1,1].forEach(function(s){Cy(ar,.06,.07,2.4,mWoodL,s*1.25,1.2,0,8);});Tr(ar,1.25,.05,mWoodL,0,2.4,0,PI,[0,0,0],8);
  for(i=0;i<22;i++){var a=PI*(i+.5)/22;P(r,'hedge',CX+Math.cos(a)*1.25,2.4+Math.sin(a)*1.25,-.2+R(-.12,.12),.2,.17,.2,R(0,6),pick(GREENS));if(i%2===0)P(r,'flower',CX+Math.cos(a)*1.25+R(-.06,.06),2.4+Math.sin(a)*1.25,-.2+R(-.2,.2),.07,.07,.07,0,pick([0xff6a88,0xffa0b8,0xd8203a]));}
  for(i=0;i<16;i++){var sd2=i<8?-1:1;P(r,'hedge',CX+sd2*1.25,.4+(i%8)*.28,-.2+R(-.1,.1),.2,.2,.2,R(0,6),pick(GREENS));if(i%2===0)P(r,'flower',CX+sd2*1.25+R(-.1,.1),.4+(i%8)*.28,-.2+R(-.2,.2),.07,.07,.07,0,pick([0xff6a88,0xffa0b8,0xd8203a]));}
  /* סורג עם ורדים בצפון */
  [[14.4,16.6],[20.4,22.6]].forEach(function(q){for(var k=0;k<=6;k++){Bx(r.g,.04,2.2,.04,mWoodL,q[0]+k*(q[1]-q[0])/6,1.1,-9.45);}for(k=0;k<5;k++)Bx(r.g,q[1]-q[0],.04,.04,mWoodL,(q[0]+q[1])/2,.4+k*.45,-9.45);
    for(k=0;k<20;k++){P(r,'hedge',R(q[0],q[1]),R(.3,2.2),-9.3,.2,.2,.14,R(0,6),pick(GREENS));if(k%2)P(r,'flower',R(q[0],q[1]),R(.4,2.2),-9.2,.07,.07,.07,0,pick([0xff6a88,0xffa0b8,0xffffff,0xd8203a]));}});
  bench(r,15.6,-5.0,PI/2);bench(r,21.8,-7.6,PI);lamp(r,17.2,-1.7);lamp(r,19.9,-8.2);lamp(r,23.4,-4.9);
  pot(r,16.4,-0.5,1.2,0xc87a3a);pot(r,20.6,-0.5,1.2,0xc87a3a);tree(r,23.3,-9.0,'pom',.9);
  decoy(r,CX,1.0,CZ,1.0,['שעון שמש ☀️ מראה 21:07. בלילה? הוא כנראה עובד לפי שעון הירח.','על הלוח חרוט בלטינית: "אני מראה רק שעות שמש". עצוב, אבל כן.','הצל של הסמן נוטה לכיוון המטבח. מישהו עושה סופגניות.']);
  decoy(r,15.5,.8,-7.5,1.3,['ורדים אדומים 🌹. כל אחד קוצני: זה לא בטיחותי ללטף, אפילו הציפור מסתכלת בזהירות.','הוורד הוא סמל ישראלי עתיק: "כשושנה בין החוחים". פסוק, לא עצת גינון.','אחד הוורדים נראה ממש כמו סופגניית ריבה. זה היה רק ורד.']);
  decoy(r,15.5,.8,-2.4,1.3,['ורדים ורודים ולבנים. ריח נפלא. מישהו ריסס אותם בבושם של סבתא.','פרפר לילה נחת עליהם. הוא ביקש שלא יצלמו בלי פלאש.']);
  decoy(r,21.7,.7,-7.5,1.4,['עשבי תבלין 🌿: רוזמרין, מנטה וזעתר. הזעתר הוא "אזוב" מהתנ״ך? המחלוקת עוד פתוחה.','מרחו מנטה: עכשיו הידיים מריחות כמו תה של שבת בבוקר.','לביבות עם נענע? התקבל, אבל רק אחרי שתשאלו את סבתא.']);
  decoy(r,15.6,.6,-5.0,.7,['ספסל עץ. מישהו חרט עליו: "כאן ישב המתייוון ופחד מנרות". כנראה בדיחה.','הספסל קצת רטוב. לא מטל, זה מדמעות של מי שהפסיד בסביבון.']);
  finalizeRoom(r);
})();
/* ===== ג. גינת הירק והדחליל ===== */
var gardener,gardenerHit;
(function(){
  var r=mkR('g_veg');
  path(r,24.4,-5.7,35.6,-4.1,mGravel,2);path(r,29.2,-4.1,30.8,.8,mGravel,2);
  var wb=mWoodL;
  bed(r,25.8,-9.0,29.0,-6.0,{edge:wb,nofl:true,dens:.01});bed(r,31.0,-9.0,34.2,-6.0,{edge:wb,nofl:true,dens:.01});bed(r,25.8,-3.6,29.0,-.5,{edge:wb,nofl:true,dens:.01});bed(r,31.0,-3.6,34.2,-.5,{edge:wb,nofl:true,dens:.01});
  /* כרוב וגזר */
  for(var i=0;i<4;i++)for(var j=0;j<5;j++){var x=26.3+j*.62,z=-8.5+i*.45;if(i<2)P(r,'can',x,.4,z,.26,.2,.26,R(0,6),pick([0x7aa860,0x5a8a50,0x8ab870]));else{P(r,'hedge',x,.35,z,.14,.2,.14,R(0,6),0x5ab04a);P(r,'hedge',x+.1,.32,z+.05,.1,.15,.1,R(0,6),0x7ac05a);}}
  /* עגבניות על יתדות */
  for(i=0;i<5;i++){var tx=31.6+i*.55;for(var rr0=0;rr0<2;rr0++){var tz=-8.4+rr0*1.2;Cy(r.g,.015,.015,1.2,mWoodL,tx,.8,tz,5);for(var k=0;k<3;k++)P(r,'hedge',tx+R(-.1,.1),.4+k*.35,tz+R(-.08,.08),.2,.17,.2,R(0,6),0x3a8a34);for(k=0;k<3;k++)P(r,'fruit',tx+R(-.15,.15),.35+k*.3,tz+R(-.12,.12),.07,.065,.07,0,pick([0xd8281e,0xe85a2a,0xc81e1e]));}}
  for(i=0;i<6;i++){Cy(r.g,.025,.03,1.5,M(0x6a8a3a,.9),31.4+i*.5,.95,-6.5,6);P(r,'can',31.4+i*.5,1.3,-6.5,.12,.5,.12,0,0x4a8a30);P(r,'fruit',31.4+i*.5+.06,1.0,-6.5,.05,.12,.05,0,0xe0c040);}
  /* דלעות */
  for(i=0;i<9;i++){var px=R(26.2,28.6),pz=R(-3.2,-.9);P(r,'fruit',px,.3,pz,R(.22,.34),R(.17,.25),R(.22,.34),R(0,6),pick([0xe8761e,0xd8681a,0xf08a2a]));P(r,'hedge',px+R(-.4,.4),.28,pz+R(-.4,.4),.3,.08,.3,R(0,6),0x3a7a30);}
  /* חמניות */
  for(i=0;i<9;i++){var sx=31.4+(i%5)*.65,sz=i<5?-.9:-3.3;var sh=R(1.6,2.3);Cy(r.g,.03,.04,sh,M(0x4a7a30,.9),sx,sh/2,sz,6);E(r.g,.2,.2,.04,M(0x4a3018,.9),sx,sh,sz+.03);for(var q=0;q<10;q++){var qa=q*.628;E(r.g,.05,.14,.015,M(0xf4c020,.6),sx+Math.cos(qa)*.2,sh+Math.sin(qa)*.2,sz+.01,[0,0,qa+PI/2]);}P(r,'hedge',sx+.15,sh*.5,sz,.2,.1,.08,0,0x4a8a34);}
  /* דחליל */
  var sc=Gp(r.g,32.6,0,-2.1,-.4);Cy(sc,.04,.04,2.1,mWoodL,0,1.05,0,6);Bx(sc,1.5,.07,.07,mWoodL,0,1.45,0);
  E(sc,.26,.4,.18,M(0x7a3a2a,.9),0,1.15,0);E(sc,.2,.3,.14,M(0xb89a50,.95),0,.7,0);[-1,1].forEach(function(s){Cy(sc,.06,.05,.4,M(0x2a3a5a,.9),s*.1,.4,0,8);E(sc,.07,.05,.1,M(0x3a2a1a,.9),s*.1,.18,.06);E(sc,.16,.05,.14,M(0xc8a850,.95),s*.8,1.45,0);Cy(sc,.07,.06,.5,M(0x7a3a2a,.9),s*.5,1.45,0,8,[0,0,PI/2]);for(var k=0;k<5;k++)Cy(sc,.01,.01,.22,M(0xd8c060,.9),s*(.82+k*.02),1.38+k*.03,0,4,[0,0,s*(PI/2+.3)]);});
  E(sc,.2,.22,.2,M(0xd8c8a0,.95),0,1.72,0);E(sc,.025,.025,.02,mBlack,-.07,1.76,.19);E(sc,.025,.025,.02,mBlack,.07,1.76,.19);Cn(sc,.04,.1,M(0xd8761e,.7),0,1.7,.22,6,[PI/2,0,0]);for(i=0;i<7;i++)Bx(sc,.025,.012,.012,mBlack,-.09+i*.03,1.62,.2);
  Cy(sc,.5,.5,.03,M(0xc8a850,.95),0,1.9,0,16);Cy(sc,.22,.26,.2,M(0xb89440,.95),0,2.0,0,14);Cy(sc,.27,.27,.04,M(0x7a2a2a,.9),0,1.95,0,14);
  var crow=Gp(sc,.85,1.58,0);E(crow,.09,.07,.15,mBlack,0,0,0);E(crow,.06,.06,.06,mBlack,0,.07,.13);Cn(crow,.02,.06,M(0x806020,.6),0,.07,.2,5,[PI/2,0,0]);E(crow,.03,.03,.1,mBlack,0,-.01,-.17,[.3,0,0]);
  decoy(r,32.6,1.5,-2.1,1.0,['דחליל 🌾 עם כובע קש, חולצה משובצת ואף כתום. הוא מפחיד ציפורים מאז 1998 ועדיין אין לו חופש.','על הכובע יושב עורב. העורב כבר הפסיק לפחד. הם חברים. הם מדברים על פוליטיקה.','בכיס של הדחליל: רק קש. אין נס, אין שמן, אין מפתח. הוא מצטער.','הדחליל זוכה לכינוי "ראש לביבה", כי הלביבות נעשות מתפוחי אדמה ואלה בדיוק צמחו כאן.']);
  /* חבית גשם, קומפוסט, מריצה */
  var rb=Gp(r.g,25.8,0,-9.1);Cy(rb,.4,.45,.9,mWood,0,.45,0,16);for(i=0;i<3;i++)Cy(rb,.46,.46,.04,mIron,0,.15+i*.3,0,16);Disc(rb,.36,M(0x1d6a8a,.1),0,.88,0,16);Cy(rb,.03,.03,.14,M(0xb08a3a,.4,.8),.44,.35,0,8,[0,0,PI/2]);
  var cp=Gp(r.g,34.2,0,-9.1);for(i=0;i<5;i++){Bx(cp,1.2,.14,.05,mWoodL,0,.12+i*.2,.6);Bx(cp,1.2,.14,.05,mWoodL,0,.12+i*.2,-.6);Bx(cp,.05,.14,1.2,mWoodL,.6,.12+i*.2,0);Bx(cp,.05,.14,1.2,mWoodL,-.6,.12+i*.2,0);}E(cp,.58,.3,.58,M(0x3a2a1a,1),0,.62,0);for(i=0;i<9;i++)E(cp,.08,.05,.08,M(pick([0xc8a050,0x8a4a2a,0x6a8a3a]),.9),R(-.4,.4),.85,R(-.4,.4));
  var wh=Gp(r.g,34.7,0,-3.4,.5);E(wh,.45,.18,.33,M(0x1f6a38,.6,.2),0,.5,0);Bx(wh,.9,.04,.04,mWoodL,0,.45,.22,0).rotation.x=0;Cy(wh,.18,.18,.07,M(0x333,.8),.55,.2,0,12,[0,0,PI/2]);Bx(wh,.5,.04,.04,mWoodL,-.6,.65,.2,.2);Bx(wh,.5,.04,.04,mWoodL,-.6,.65,-.2,-.2);E(wh,.4,.12,.3,M(0x3a2a1a,1),0,.62,0);
  lamp(r,28.5,-4.9);lamp(r,34.4,-4.9);lamp(r,30,-.2);
  mkLight(0xffd8a0,1.2,14,30,3.2,-4.5);
  decoy(r,27.4,.5,-7.7,1.4,['כרוב 🥬: ראש שלם, ויש מי שחושב שהוא חכם יותר מכולם. הוא רק מקופל.','"גזר לא עושה אותך כחול" אמרה סבתא. זה נאמר בשנת תש״ג. אין לו שום קשר לחנוכה.']);
  decoy(r,32.6,.9,-7.4,1.4,['עגבניות אדומות 🍅 תלויות על יתדות. אחת נראית בדיוק כמו נר שמן אדום. היא עגבנייה.','תפוח אדמה, עגבנייה וקורנפלור: שלושת החברים מהעולם החדש, שהגיעו לאירופה רק במאה ה-16. הלביבה המקורית לא כללה את החברים האלה.']);
  decoy(r,27.5,.4,-2.1,1.4,['דלעות 🎃! מיליון נקודות על הגודל, אפס על שמירת הסוד. הן סתם גדלות.','"דלעת אחת, חנוכייה אחת: זה לא נכון, חנוכייה לא נחתכת." אמרה הדלעת. היא לא יודעת מה היא אומרת.','אפשר לעשות מהדלעת מרק, פשטידה או סביבון ענק. הצוות הצביע על סביבון.']);
  /* הגנן */
  gardener=C.person(0x4a6a3a,0x6a5236,0xdcae88,0x6a6a72,function(K,o){Cy(K,.2,.2,.02,M(0xd8be70,.95),0,1.37,0,16);E(K,.11,.07,.11,M(0xd8be70,.95),0,1.4,0);Cy(K,.115,.115,.025,M(0x8a2a2a,.9),0,1.395,0,16);
    var wc=Gp(K,.34,.55,.18);Cy(wc,.1,.09,.2,M(0x7a9aa8,.4,.6),0,0,0,14);Cy(wc,.012,.02,.35,M(0x7a9aa8,.4,.6),0,.15,.18,6,[PI/2.6,0,0]);Cy(wc,.04,.04,.01,M(0x7a9aa8,.4,.6),0,.3,.36,8,[PI/2.6,0,0]);Tr(wc,.1,.012,M(0x7a9aa8,.4,.6),0,.13,0,PI,[0,0,0],5);o.armR.rotation.x=-.6;});
  gardener.g.userData.keep=true;r.g.add(gardener.g);
  var wp=[[27.4,-4.9],[32.4,-4.9],[30,-4.9],[30,-1.2],[30,-4.9]],wi=0;gardener.g.position.set(27.4,0,-4.9);
  gardenerHit=decoy(r,27.4,1.1,-4.9,.7,['הגנן מרים את הכובע: "ערב טוב! שוב השקיתי את הכול ועדיין הכול יבש." 🧑‍🌾','"הפרחים אומרים שאני מקשיב להם. אבל הם סתם לוחשים: אל תשכח את המים!"','הגנן: "ידעתם שבחנוכה מדליקים נרות בחלון כדי לפרסם את הנס? גם אני מדליק פנס: כדי לראות את העגבניות."','הוא מצביע על הדחליל: "זה העוזר שלי. שותק ועובד. עדיף ממני."']);
  var gl0=0;anim(function(t){var dt=Math.min(.1,Math.max(0,t-gl0));gl0=t;var o=gardener,p=wp[(wi+1)%wp.length],pos=o.g.position,dx=p[0]-pos.x,dz=p[1]-pos.z,d=Math.sqrt(dx*dx+dz*dz);
    if(d<.08)wi=(wi+1)%wp.length;else{var st=Math.min(d,.5*dt);pos.x+=dx/d*st;pos.z+=dz/d*st;var ta=Math.atan2(dx,dz),da=ta-o.g.rotation.y;da=Math.atan2(Math.sin(da),Math.cos(da));o.g.rotation.y+=da*.1;}
    var sw=Math.sin(t*4.5)*.55;o.legL.rotation.x=sw;o.legR.rotation.x=-sw;o.armL.rotation.x=-sw*.7;gardenerHit.position.set(pos.x,1.1,pos.z);});
  finalizeRoom(r);
})();
/* ===== ד. האגם והברווזים ===== */
function duckMk(parent,drake){var g=Gp(parent,0,0,0);g.userData.keep=true;g.userData.sep=true;var body=drake?0x8a7a66:0x8a6a44,br=drake?0x5a4a40:0x6a4a2a,gr=drake?0x1f6a3a:0x8a6a44;
  E(g,.13,.1,.24,M(body,.8),0,.1,0);E(g,.12,.09,.12,M(br,.8),0,.13,.14);E(g,.06,.04,.1,M(0x3a3a46,.7),0,.15,-.26,[-.4,0,0]);E(g,.06,.09,.06,M(gr,.7),0,.26,.17,[.2,0,0]);
  if(drake)Tr(g,.055,.008,mWhite,0,.2,.17,PI*2,[PI/2,0,0],6);
  E(g,.065,.06,.075,M(gr,.6),0,.33,.2);E(g,.04,.016,.06,M(0xe8b020,.6),0,.31,.28);E(g,.012,.012,.012,mBlack,-.04,.35,.23);E(g,.012,.012,.012,mBlack,.04,.35,.23);
  E(g,.04,.02,.1,M(drake?0x6a6a8a:0x5a4a2a,.7),-.1,.15,-.02,[0,0,.3]);E(g,.04,.02,.1,M(drake?0x6a6a8a:0x5a4a2a,.7),.1,.15,-.02,[0,0,-.3]);
  var wake=new T.Mesh(new T.RingGeometry(.2,.26,20),new T.MeshBasicMaterial({color:0xcfeef8,transparent:true,opacity:.25,depthWrite:false,side:T.DoubleSide}));wake.rotation.x=-PI/2;wake.position.y=-.02;wake.userData.keep=true;g.add(wake);
  mergeLocal(g);return g;}
var ducks=[];
(function(){
  var r=mkR('g_pond'),PX=40.8,PZ=-4.4,RX=2.9,RZ=2.5;
  path(r,35.4,-5.7,37.6,-4.1,mFlag);
  function outline(sc){var s=new T.Shape(),n=36;for(var i=0;i<=n;i++){var a=i/n*PI*2,k=(1+.07*Math.sin(a*3+1)+.05*Math.cos(a*5))*sc;var x=Math.cos(a)*RX*k,y=Math.sin(a)*RZ*k;if(i===0)s.moveTo(x,y);else s.lineTo(x,y);}return s;}
  var mud=new T.ShapeGeometry(outline(1.16));mud.rotateX(-PI/2);scaleUV(mud,.3,.3);var mm=new T.Mesh(mud,M(0x3a2e1e,1));mm.position.set(PX,.025,PZ);r.g.add(mm);
  var wg=new T.ShapeGeometry(outline(1.02));wg.rotateX(-PI/2);scaleUV(wg,.28,.28);var wm=new T.Mesh(wg,mWater);wm.position.set(PX,.07,PZ);wm.userData.keep=true;r.g.add(wm);
  block(PX-RX*1.25,PZ-RZ*1.25,PX+RX*1.25,PZ+RZ*1.25);
  var gl=new T.Mesh(new T.PlaneGeometry(.8,3.4),new T.MeshBasicMaterial({map:texGlow,color:0xfff0c0,transparent:true,opacity:.35,blending:T.AdditiveBlending,depthWrite:false}));gl.rotation.x=-PI/2;gl.rotation.z=.5;gl.position.set(PX+.4,.085,PZ-.2);gl.userData.keep=true;r.g.add(gl);
  for(var i=0;i<52;i++){var a=i/52*PI*2,k=1.14+R(-.03,.07)+.07*Math.sin(a*3+1)+.05*Math.cos(a*5);P(r,'rock',PX+Math.cos(a)*RX*k,.1,PZ+Math.sin(a)*RZ*k,R(.18,.34),R(.1,.2),R(.18,.3),R(0,6),pick([0xb8b2a4,0x9a968a,0xa8a294,0x8a8678]));}
  for(i=0;i<9;i++){var a2=pick([.2,.9,1.6,2.4,3.5,4.2,5.3]);a2+=R(-.25,.25);var kk=1.1;for(var q=0;q<7;q++){var rx=PX+Math.cos(a2+R(-.1,.1))*RX*(kk+R(-.04,.14)),rz=PZ+Math.sin(a2+R(-.1,.1))*RZ*(kk+R(-.04,.14));var hh=R(.9,1.7);P(r,'reed',rx,hh/2,rz,1,hh,1,0,pick([0x5a7a34,0x6a8a3a,0x4a6a2a]),R(-.15,.15),R(-.15,.15));if(q%3===0)P(r,'cat',rx,hh*.82,rz,1,1,1,0,0x5a3a22);}}
  for(i=0;i<20;i++){var la=rnd()*6.3,lr=Math.sqrt(rnd())*.85;P(r,'lily',PX+Math.cos(la)*RX*lr,.085,PZ+Math.sin(la)*RZ*lr,R(.6,1.1),1,R(.6,1.1),R(0,6),pick([0x3f8a3a,0x4a9a42,0x358030]));if(i%4===0)P(r,'flower',PX+Math.cos(la)*RX*lr,.12,PZ+Math.sin(la)*RZ*lr,.1,.07,.1,0,pick([0xffa0c8,0xffffff,0xff7aa8]));}
  /* מזח עץ */
  var dk=Gp(r.g,38.5,0,-4.9);for(i=0;i<10;i++)Bx(dk,.28,.06,1.4,mWoodL,-1.4+i*.32,.24,0);[-.65,.65].forEach(function(s){Bx(dk,3.1,.08,.1,mWoodD,0,.18,s);[-1.4,0,1.4].forEach(function(px){Cy(dk,.07,.08,.9,mWoodD,px,.1,s,7);});});
  Cy(dk,.06,.07,1.3,mWoodD,1.5,.65,.65,7);glowSpr(r,40.0,1.5,-4.25,.9,0xffc060,.6);E(dk,.1,.12,.1,B(0xffd890),1.5,1.4,.65);
  var bo=Gp(r.g,39.3,.08,-2.9,.25);E(bo,.5,.17,1.15,M(0x6a3a1c,.7),0,.14,0);E(bo,.4,.13,1.0,M(0x4a2a14,.9),0,.19,0);Bx(bo,.7,.04,.08,mWoodL,0,.3,.1);Bx(bo,.7,.04,.08,mWoodL,0,.3,-.25);Cy(bo,.012,.012,1.4,mWoodL,.35,.4,0,4,[.5,0,.15]);
  /* צפרדע על אבן */
  var fr=Gp(r.g,43.0,.14,-1.7);E(fr,.1,.06,.12,M(0x4a9a3a,.5),0,.06,0);E(fr,.07,.05,.07,M(0x4a9a3a,.5),0,.1,.1);E(fr,.025,.025,.025,M(0xffe060,.4),-.04,.16,.12);E(fr,.025,.025,.025,M(0xffe060,.4),.04,.16,.12);E(fr,.04,.02,.07,M(0x3a8a30,.6),-.1,.03,-.08);E(fr,.04,.02,.07,M(0x3a8a30,.6),.1,.03,-.08);
  rocks(r,43.0,-1.7,5,.4,.3);
  tree(r,36.9,-8.4,'willow',1.05);tree(r,43.3,-8.6,'willow',.95);bench(r,40.8,-1.0,PI);lamp(r,37.4,-2.0);lamp(r,43.5,-2.4);
  for(i=0;i<9;i++)P(r,'rock',37.2+i*.62+R(-.1,.1),.025,-1.4+Math.sin(i)*.4,.2,.04,.18,R(0,6),0xb0aa9c);
  /* ברווזים */
  var dd=[{r:.75,s:.35,p:0,dr:true},{r:.6,s:-.28,p:2.1,dr:false},{r:.85,s:.3,p:4.0,dr:false}];
  dd.forEach(function(q,i){var d=duckMk(r.g,q.dr);d.userData.q=q;ducks.push(d);if(i===1)for(var k=0;k<3;k++){var dl=duckMk(r.g,false);dl.scale.set(.45,.45,.45);dl.userData.q={r:q.r*.7-k*.05,s:q.s,p:q.p-.5-k*.28,small:1};ducks.push(dl);}});
  var dh=ducks.slice(0,1).concat([ducks[1],ducks[5]]).map(function(d,i){return decoy(r,40,.4,-4.4,.6,i===0?['ברווז! 🦆 קוואק. הוא מביט בכם כאילו שכחתם לשלם על הכניסה לאגם.','הברווז מרים ראש: "קוואק" פירושו בשפת הברווזים "מי הדליק את הנרות בלי להזמין אותי?"']:i===1?['ברווזה עם שלושה ברווזונים 🐥🐥🐥. כולם ביחד, בשורה, כמו חנוכייה קטנה.','הברווזונים סופרים: אחד, שניים, שלושה… אמא ברווזה אומרת: "די כבר, זה לא סביבון".']:['ברווז שלישי שוחה לבד. הוא החשוד המרכזי בתיק "מי אכל את הלחם". הוא מכחיש הכול.','הידעת? ברווזים מצמידים רגל אחת לגוף כדי לשמור על חום. ככה גם אנשים בחורף במוסך.']);});
  anim(function(t){ducks.forEach(function(d,i){var q=d.userData.q,a=t*q.s+q.p;var x=PX+.7+Math.cos(a)*RX*q.r*.62,z=PZ+Math.sin(a)*RZ*q.r;d.position.set(x,.075+Math.sin(t*2+i)*.008,z);var vx=-Math.sin(a)*RX*q.r*.62*q.s,vz=Math.cos(a)*RZ*q.r*q.s;d.rotation.y=Math.atan2(vx,vz);});
    dh[0].position.set(ducks[0].position.x,.4,ducks[0].position.z);dh[1].position.set(ducks[1].position.x,.4,ducks[1].position.z);dh[2].position.set(ducks[5].position.x,.4,ducks[5].position.z);});
  decoy(r,38.5,.8,-4.9,1.1,['מזח עץ קטן. מישהו שכח עליו כובע וחכה. הדג עדיין לא התלונן.','סירה קטנה קשורה למזח. כתוב עליה "יוליוס". אין לה שום קשר ליהודים או לרומאים.']);
  decoy(r,43.0,.4,-1.7,.5,['צפרדע 🐸 על האבן. היא מאמינה שהיא נסיך. אל תנשקו. ראינו מה קרה בפעם הקודמת.']);
  decoy(r,40.8,.6,-1.0,.6,['ספסל ליד האגם. הנוף מושלם והירח משתקף במים. רומנטי, חוץ מהיתושים.','מתחת לספסל מצאתם סביבון קטן. הוא נשר כשמישהו התרגש מדי.']);
  finalizeRoom(r);
})();
/* ===== ה. פרדס, בד שמן ופד נחיתה לרחפן ===== */
var pressState={t0:-1,done:false},pileG=[],oilG,screwG,millG,droneReq=false;
var rotors=[];
(function(){
  var r=mkR('g_orchard');
  path(r,24.4,6.8,38.6,8.4,mGravel,2);path(r,34.0,1.0,34.8,1.5,mGravel,2);
  path(r,29.2,1.0,30.8,1.4,mGravel,2);path(r,39.6,1.0,41.4,1.4,mGravel,2);
  /* עצי פרי וזיתים */
  tree(r,27.0,3.4,'apple',1.0);tree(r,29.8,3.7,'pear',1.0);tree(r,27.4,5.5,'pom',.95);tree(r,27.2,10.8,'fig',1.05);tree(r,30.0,12.3,'apple',1.0);tree(r,28.2,13.4,'pom',.9);tree(r,25.9,12.2,'pear',.9);
  tree(r,32.4,3.4,'olive',1.15);tree(r,35.4,3.5,'olive',1.1);tree(r,30.8,12.4,'olive',1.1);tree(r,36.4,13.2,'olive',1.2);tree(r,33.6,13.1,'olive',1.0);tree(r,32.4,5.8,'olive',.9);
  tree(r,38.9,13.3,'cypress',1.0);tree(r,43.7,13.3,'cypress',1.0);tree(r,43.7,2.0,'cypress',1.0);
  fence(r,37.6,1.4,37.6,14.3,[[6.5,8.7]]);
  bench(r,29.2,5.9,0);bench(r,32.8,9.2,PI);
  /* כוורות */
  [[26.4,13.9],[27.4,14.0]].forEach(function(q){var h=Gp(r.g,q[0],0,q[1],R(-.3,.3));Bx(h,.5,.4,.55,mWhite,0,.3,0);Bx(h,.5,.25,.55,mWhite,0,.65,0);Bx(h,.58,.05,.62,M(0x7a7a7a,.6),0,.8,0);Bx(h,.5,.04,.62,mWoodL,0,.12,0);for(var k=0;k<3;k++)Bx(h,.3,.01,.01,mDark,0,.35+k*.08,.28);Cy(h,.02,.02,.4,mWoodL,-.2,.2,-.2,4);Cy(h,.02,.02,.4,mWoodL,.2,.2,-.2,4);});
  /* בד שמן */
  var px=34.5,pz=10.5,pg=Gp(r.g,px,0,pz);Pl(pg,3.0,3.0,mFlag,0,.02,0,1,1);block(px-1.7,pz-1.7,px+1.7,pz+1.7);
  [[-1.45,-1.45],[1.45,-1.45],[-1.45,1.45],[1.45,1.45]].forEach(function(c){Cy(pg,.09,.1,2.5,mWoodD,c[0],1.25,c[1],8);});
  Bx(pg,3.2,.14,.16,mWoodD,0,2.5,-1.45);Bx(pg,3.2,.14,.16,mWoodD,0,2.5,1.45);Bx(pg,.16,.14,3.2,mWoodD,-1.45,2.5,0);Bx(pg,.16,.14,3.2,mWoodD,1.45,2.5,0);
  [-1,1].forEach(function(s){var rf=Bx(pg,3.5,.07,1.9,mShingle,0,2.95,s*.8,0,.9);rf.rotation.x=-s*.52;});Bx(pg,3.5,.12,.18,mWoodD,0,3.42,0);
  /* אבן ריחיים */
  var bs=Lathe(pg,[[.1,0],[1.0,0],[1.0,.3],[.92,.34],[.88,.1],[.1,.1]],mStone,-.65,.02,.0,24);
  E(pg,.8,.07,.8,M(0x2a3a20,1),-.65,.14,0);millG=Gp(pg,-.65,.3,0);millG.userData.keep=true;millG.userData.sep=true;Cy(millG,.06,.06,.5,mWoodD,0,.25,0,8);Bx(millG,1.5,.1,.12,mWoodD,0,.3,0);
  var ms=Cy(millG,.48,.48,.24,M(0x9a958a,.95),.62,.28,0,22,[0,0,PI/2]);var stoneRoll=ms;mergeLocal(millG);
  /* בוכנת סחיטה */
  Bx(pg,.14,2.0,.14,mWoodD,.9,1.0,.55);Bx(pg,.14,2.0,.14,mWoodD,1.3,1.0,.55);Bx(pg,.6,.16,.18,mWoodD,1.1,2.0,.55);
  for(var i=0;i<5;i++)Cy(pg,.38,.38,.07,M(0xc8a860,.95),1.1,.18+i*.12,.55,14);Cy(pg,.4,.4,.02,mIron,1.1,.78,.55,14);
  screwG=Gp(pg,1.1,0,.55);screwG.userData.keep=true;screwG.userData.sep=true;Cy(screwG,.09,.09,1.1,mWoodD,0,1.3,0,10);for(i=0;i<8;i++)Tr(screwG,.1,.025,mWoodD,0,.85+i*.12,0,PI*2,[PI/2,0,0],5);Bx(screwG,1.5,.06,.06,mWoodL,0,1.85,0);mergeLocal(screwG);
  Bx(pg,.9,.1,.9,mStoneD,1.1,.06,.55);
  /* צנצנת שמן */
  var jar=Lathe(pg,[[0,0],[.14,0],[.2,.15],[.22,.3],[.16,.45],[.09,.52],[.1,.6],[.13,.64],[.1,.64],[.07,.54],[.13,.44],[.19,.3],[.18,.15],[.1,.04],[0,.04]],M(0xb87a4a,.75),1.1,0,-.1,16);jar.position.set(1.0,.02,-.55);
  oilG=Gp(pg,1.0,.02,-.55);oilG.userData.keep=true;oilG.userData.sep=true;oilG.visible=false;var oil=Cy(oilG,.16,.16,.02,M(0xf0c030,.2,.2,{emissive:0x8a6010}),0,.4,0,12);Cy(oilG,.12,.12,.4,M(0xf8d040,.3,.1,{emissive:0xa07810,transparent:true,opacity:.0}),0,.2,0,10);mergeLocal(oilG);
  var oilG2=glowSpr(r,px+1.0,.9,pz-.55,1.0,0xffd060,.0);
  sign(r,px-1.45-.03,1.5,pz+.0,-PI/2,1.15,.75,'בד השמן\nזיתים ← גלגל אבן ← בוכנה ← שמן','#2a1c12','#ffe9b0','#c8a050');
  sign(r,px+.0,2.15,pz-1.47,PI,1.5,.34,'בית הבד של החנוכה 🫒','#14223f','#ffe9b0','#d8a64a');
  custom('g_press',px,1.1,pz,1.6);
  /* סלי זיתים שנפלו (חידה) */
  [[33.4,4.3],[31.0,11.5],[36.8,4.7]].forEach(function(q,k){
    var g=Gp(r.g,q[0],0,q[1],R(0,6));g.userData.keep=true;g.userData.sep=true;Cy(g,.3,.25,.22,M(0xb8923e,.95),0,.11,0,14);Tr(g,.3,.02,M(0x8a6a2a,.95),0,.22,0,PI*2,[PI/2,0,0],6);
    for(var i=0;i<14;i++)E(g,.055,.045,.055,M(pick([0x4a5a2a,0x2e3a22,0x5a4a5a,0x3a4a22]),.5),R(-.18,.18),.24+R(0,.1),R(-.18,.18));mergeLocal(g);
    var sp=glowSpr(r,q[0],.55,q[1],.7,0xfff0a0,.5);var h=custom('g_olive',q[0],.3,q[1],.55,{k:k});pileG.push({g:g,sp:sp,h:h,k:k});});
  /* פד נחיתה לרחפן */
  var HX=41.3,HZ=7.6,hg=Gp(r.g,HX,0,HZ);
  Cy(hg,3.25,3.35,.2,M(0x5a5c60,.85),0,.1,0,40);
  var padT=C.canvasTex(512,512,function(c,w,h){c.fillStyle='#6e7074';c.fillRect(0,0,w,h);for(var i=0;i<4000;i++){var v=70+rnd()*80;c.fillStyle=rgb(v,v,v+4,.5);c.fillRect(rnd()*w,rnd()*h,2,2);}
    c.strokeStyle='#f4c020';c.lineWidth=14;c.beginPath();c.arc(256,256,236,0,6.3);c.stroke();c.strokeStyle='#ffffff';c.lineWidth=8;c.beginPath();c.arc(256,256,200,0,6.3);c.stroke();
    c.fillStyle='#ffffff';c.fillRect(176,150,34,212);c.fillRect(302,150,34,212);c.fillRect(176,238,160,34);c.fillStyle='#f4c020';c.font='bold 40px Arial';c.textAlign='center';c.fillText('DRONE',256,420);});
  var pd=new T.Mesh(new T.CircleGeometry(3.2,40),new T.MeshStandardMaterial({map:padT,roughness:.85}));pd.rotation.x=-PI/2;pd.position.set(0,.205,0);hg.add(pd);
  var plights=[];for(i=0;i<16;i++){var a=i/16*PI*2;E(hg,.07,.07,.07,B(i%2?0x58b8ff:0xffffff),Math.cos(a)*3.25,.24,Math.sin(a)*3.25);plights.push(glowSpr(r,HX+Math.cos(a)*3.25,.3,HZ+Math.sin(a)*3.25,.6,i%2?0x58b8ff:0xffffff,.5));}
  block(HX-3.5,HZ-3.5,HX+3.5,HZ+3.5);
  var dr=Gp(r.g,HX,.2,HZ);dr.userData.keep=true;
  var dbody=Gp(dr,0,0,0);dbody.userData.sep=true;E(dbody,.3,.1,.3,M(0x2a2c34,.4,.5),0,.34,0);E(dbody,.2,.08,.2,M(0xe8e8ec,.35,.3),0,.42,0);E(dbody,.07,.07,.07,M(0x1a3a6a,.2,.5,{emissive:0x0a2a5a}),0,.28,.28);
  [[1,1],[-1,1],[1,-1],[-1,-1]].forEach(function(s){var ag=Gp(dbody,0,.36,0,Math.atan2(s[0],s[1]));Cy(ag,.03,.03,.82,M(0x2a2c34,.4,.5),0,0,.41,6,[PI/2,0,0]);});
  [[1,1],[-1,1],[1,-1],[-1,-1]].forEach(function(s,i){Cy(dbody,.05,.05,.1,M(0x1a1a20,.4,.6),s[0]*.58,.4,s[1]*.58,10);Cy(dbody,.01,.01,.26,mIron,s[0]*.4,.2,s[1]*.4,5);Cy(dbody,.01,.01,.26,mIron,s[0]*.4,.2,s[1]*.4,5);
    var rg=Gp(dr,s[0]*.58,.47,s[1]*.58);rg.userData.keep=true;Bx(rg,.7,.01,.06,M(0x2a2c34,.5),0,0,0);Bx(rg,.06,.01,.7,M(0x2a2c34,.5),0,0,0).rotation.y=0;var bl=new T.Mesh(new T.CircleGeometry(.36,20),new T.MeshBasicMaterial({color:0xc0d4e8,transparent:true,opacity:.12,side:T.DoubleSide,depthWrite:false}));bl.rotation.x=-PI/2;bl.position.y=.01;bl.userData.keep=true;rg.add(bl);mergeLocal(rg);rotors.push({g:rg,d:i%2?1:-1});});
  [-.2,.2].forEach(function(s){Cy(dbody,.012,.012,.3,mIron,s,.2,.2,5,[0,0,PI/2]);Cy(dbody,.012,.012,.3,mIron,s,.2,-.2,5,[0,0,PI/2]);Cy(dbody,.012,.012,.2,mIron,s,.27,.2,4);});
  var led=E(dr,.03,.03,.03,new T.MeshBasicMaterial({color:0xff2020}),0,.32,-.28);led.userData.keep=true;var pk=Bx(dbody,.32,.2,.26,M(0xc89a5a,.9),0,.12,0);Bx(dbody,.34,.03,.05,M(0xd82a2a,.8),0,.12,0);
  mergeLocal(dbody);
  dr.userData.led=led;var droneT0=-100,drLed=led;
  sign(r,39.3,.9,10.1,-PI/2,1.1,.5,'פד נחיתה\nמשלוחי סופגניות 🍩','#14223f','#ffe9b0','#d8a64a');Cy(r.g,.03,.03,.9,mWoodD,39.3,.45,10.1,6);
  /* שרוול רוח */
  var ws=Gp(r.g,43.6,0,2.8);Cy(ws,.04,.05,4.0,mIron,0,2.0,0,8);var sockG=Gp(ws,0,3.8,0);sockG.userData.keep=true;sockG.userData.sep=true;
  var sockT=TX(64,64,function(c,w,h){for(var i=0;i<6;i++){c.fillStyle=i%2?'#ffffff':'#ff7a1e';c.fillRect(i*w/6,0,w/6,h);}});var sk=new T.Mesh(new T.CylinderGeometry(.24,.08,1.4,12,1,true),new T.MeshStandardMaterial({map:sockT,side:T.DoubleSide,roughness:.9}));sk.rotation.z=-PI/2;sk.position.x=.7;sockG.add(sk);Tr(sockG,.24,.02,mIron,0,0,0,PI*2,[0,PI/2,0],6);
  var strobe=glowSpr(r,43.6,4.05,2.8,.5,0xff3030,.9);
  mkLight(0xaec4ff,1.0,30,31,10,5);
  /* תאורה ופרטים */
  lamp(r,26.4,6.0);lamp(r,38.4,6.1);lamp(r,38.4,9.2);
  decoy(r,27.0,2.3,3.4,1.5,['עץ תפוח 🍎. אחד התפוחים חבוט: הוא נפל על ראשו של מישהו שחשב על הכבידה.','בחנוכה מקובל לאכול מאכלי חלב לזכר יהודית, שהרגה את אוכלוסיית אויבים עם גבינה ויין. אז במקום תפוחים: גבינה!','על הענף תלוי פתק: "לא לקטוף, צריך להשאיר לדוב". אין פה דובים. כנראה.']);
  decoy(r,29.8,2.3,3.7,1.4,['עץ אגס 🍐. הוא יפה ורך, והוא מבקש שתכבדו אותו כמו שמכבדים כל עץ.','אגס בשל ונופל. הציפורים מסדרות את הנפילה: "זה פרס".']);
  decoy(r,27.4,1.3,5.5,1.2,['רימון 🌸! אחד משבעת המינים של ארץ ישראל: חיטה, שעורה, גפן, תאנה, רימון, זית ודבש (תמרים).','יש אומרים שברימון 613 גרגרים, כמניין המצוות. אף אחד לא הסכים לספור כאן, זה לוקח כל הלילה.']);
  decoy(r,27.2,1.8,10.8,1.5,['עץ תאנה 🌿. "ותאנה" כבר היה בתנ״ך. העלים גדולים, והפירות מתוקים אם מוצאים את הרגע.','הציפורים אוכלות את התאנים, והשאר מתעטשים: "אל תקרבו, עונת האלרגיה".']);
  decoy(r,32.4,1.8,3.4,1.5,['עץ זית 🫒. חלק מהעצים בארץ בני אלפי שנים. הגזע מפותל כי הוא ראה הכול.','שמן זית זך כתית: כך התורה מתארת את השמן למנורה. "כתית" = כתוש, בלי לסחוט חזק, כדי שיהיה צלול וטהור.','בנס חנוכה נמצא פך אחד שהספיק ליום אחד, ודלק שמונה ימים. מכאן נר שמן וסופגניות מטוגנות.']);
  decoy(r,36.4,1.8,13.2,1.5,['עוד זית. 🫒 הזיתים שלו ירוקים בהתחלה, שחורים כשהם בשלים. זה אותו עץ, אל תתווכחו.','זיתים לא נאכלים ישר מהעץ: טעמם מר מאוד. מבשלים אותם במלח או שוחקים אותם לשמן.']);
  decoy(r,27.1,.6,14.0,1.0,['כוורת 🐝: הדבורים בחופשה. בחנוכה הן מייצרות דבש ל"סופגניות מדבש". תשאירו להן הודעה.','הדבש הוא אחד משבעת המינים (דבש תמרים). וזה מה שמחזיק את החלה מתוקה.']);
  decoy(r,43.6,3.6,2.8,.9,['שרוול רוח 🧡. הוא מצביע לאן הרוח נושבת. ממש כמו חבר שמחליף דעה.','הרוח מכוונת לכיוון הדרום. המשלוח של הסופגניות מתעכב בגלל מזג האוויר.']);
  custom('g_drone',HX,.9,HZ,1.8);
  /* אנימציות */
  var strobeT=0;anim(function(t){
    for(var k=0;k<3;k++){var pl=pileG[k];var got=(inv().g_olv||0)&(1<<k);pl.g.visible=!got;pl.sp.visible=!got;pl.h.userData.off=!!got;pl.h.visible=inG&&!got;pl.sp.material.opacity=.35+Math.sin(t*3+k)*.25;}
    var ptn=pressState;millG.rotation.y=t*(ptn.t0>=0&&t-ptn.t0<4?.9:.15);var sr=ptn.t0>=0&&t-ptn.t0<4;screwG.rotation.y=sr?-(t-ptn.t0)*2.4:screwG.rotation.y;screwG.position.y=sr?Math.sin((t-ptn.t0)/4*PI)*-.05:0;
    var haveOil=!!inv().g_oil;oilG.visible=haveOil;oilG2.material.opacity=haveOil?.45+Math.sin(t*2)*.2:0;
    plights.forEach(function(s,i){s.material.opacity=.25+.45*Math.max(0,Math.sin(t*3-i*.4));});
    sockG.rotation.y=Math.sin(t*.2)*.6;sockG.rotation.z=Math.sin(t*1.6)*.06;strobe.material.opacity=Math.floor(t*1.2)%2?.9:.05;
    /* רחפן */
    if(droneReq){droneReq=false;if(t-droneT0>10)droneT0=t;}
    var tt=t-droneT0,y=0,spin=.9+Math.sin(t)*.05,dx=0,dz=0;
    if(tt>=0&&tt<10){var u=tt<2?tt/2:tt>8?(10-tt)/2:1;u=u*u*(3-2*u);y=u*2.6;spin=30;dx=Math.cos(tt*.8)*.9*u;dz=Math.sin(tt*.8)*.9*u;}
    dr.position.set(HX+dx,.2+y,HZ+dz);dr.rotation.y=tt>=0&&tt<10?tt*.5:0;rotors.forEach(function(q){q.g.rotation.y+=q.d*spin*.016*(tt>=0&&tt<10?1:.12);});drLed.material.color.setHex(Math.floor(t*2)%2?0xff2020:0x20ff40);
    var th=pileG[0];stoneRoll.rotation.x=0;
  });
  finalizeRoom(r);
})();
/* ===== ו. חממה, באר וסככת כלים ===== */
var wellBucket;
(function(){
  var r=mkR('g_green'),GX=18.5,x0=14.6,x1=22.4,z0=17.2,z1=25.2,hw=3.9,wh=2.2;
  var frm=M(0xe6e6de,.55,.2);
  path(r,17.7,14.2,19.3,25.2,mFlag);path(r,17.7,25.2,19.3,27.8,mFlag);circ(r,GX,30.2,2.7,mGravel,.012,2.5);
  block(x0-.2,z0-.2,x1+.2,z1+.2);Pl(r.g,hw*2,z1-z0,TM(texGravel,1,{color:0x8a8070}),GX,.012,21.2,hw*2/2.5,(z1-z0)/2.5);
  /* בסיס, עמודים וקשתות */
  Bx(r.g,hw*2,.5,.14,mWall,16.15,.25,z0,0,1.5);Bx(r.g,3.1,.5,.14,mWall,20.85,.25,z0,0,1.5);Bx(r.g,hw*2,.5,.14,mWall,GX,.25,z1,0,1.5);Bx(r.g,.14,.5,z1-z0,mWall,x0,.25,21.2,0,1.5);Bx(r.g,.14,.5,z1-z0,mWall,x1,.25,21.2,0,1.5);
  for(var i=0;i<6;i++){var z=z0+i*(z1-z0)/5;[x0,x1].forEach(function(x){Bx(r.g,.07,wh,.07,frm,x,wh/2,z);});var ar=Tr(r.g,hw,.035,frm,GX,wh,z,PI,[0,0,0],6);ar.scale.set(1,.5,1);
    if(i%2===0)for(var k=0;k<5;k++){var a=PI*(k+1)/6;Cy(r.g,.008,.008,.5+k*.02,mIron,GX+Math.cos(a)*hw,wh+Math.sin(a)*hw*.5-.2,z,4);}}
  [.7,1.5,wh].forEach(function(y){Bx(r.g,.05,.05,z1-z0,frm,x0,y,21.2);Bx(r.g,.05,.05,z1-z0,frm,x1,y,21.2);});Cy(r.g,.035,.035,z1-z0,frm,GX,wh+hw*.5,21.2,6,[PI/2,0,0]);
  Bx(r.g,.07,wh,.07,frm,17.7,wh/2,z0);Bx(r.g,.07,wh,.07,frm,19.3,wh/2,z0);Bx(r.g,1.7,.07,.07,frm,GX,2.0,z0);
  /* זכוכית */
  var gw=function(w,h,x,y,z,ry){var p=Vp(r.g,w,h,mGlass,x,y,z,ry);return p;};
  gw(z1-z0,1.7,x0,1.35,21.2,PI/2);gw(z1-z0,1.7,x1,1.35,21.2,PI/2);gw(hw*2,1.7,GX,1.35,z1,0);gw(3.1,1.7,16.15,1.35,z0,0);gw(3.1,1.7,20.85,1.35,z0,0);gw(1.6,.2,GX,2.1,z0,0);
  var rg=new T.CylinderGeometry(hw,hw,z1-z0,28,1,true,-PI/2,PI);rg.rotateX(-PI/2);rg.scale(1,.5,1);var rf=new T.Mesh(rg,mGlass);rf.position.set(GX,wh,21.2);r.g.add(rf);
  [z0,z1].forEach(function(z){var cg=new T.CircleGeometry(hw,28,0,PI);cg.scale(1,.5,1);var cm=new T.Mesh(cg,mGlass);cm.position.set(GX,wh,z);r.g.add(cm);});
  glowSpr(r,GX,2.6,21.2,6,0xffd8a0,.12);
  /* שולחנות, עציצים ופרחים */
  [16.1,20.9].forEach(function(tx){Bx(r.g,1.1,.06,6.6,mWoodL,tx,.85,21.2);[18.3,21.2,24.1].forEach(function(z){[-.5,.5].forEach(function(s){Bx(r.g,.05,.85,.05,mWoodD,tx+s,.42,z+0);});});
    for(var k=0;k<9;k++){var z=18.0+k*.76,col=pick([0xc0562e,0xd08a4a,0xb0462a,0xe8e0d0]);pot(r,tx+R(-.3,.3),z,.55,col,true);
      Cy(r.g,.01,.01,.35+R(0,.3),M(0x4a7a30,.9),tx+R(-.15,.15),1.05,z+R(-.1,.1),4);}
    for(k=0;k<12;k++)P(r,'flower',tx+R(-.4,.4),1.4+R(0,.1),R(18,24.5),.05,.05,.05,0,pick([0xffffff,0xff7ad0,0xc060ff,0xffa0e0,0xfff0a0]));
    for(k=0;k<10;k++)P(r,'hedge',tx+R(-.45,.45),1.05+R(0,.1),R(18,24.5),.14,.1,.14,R(0,6),pick(GREENS));});
  /* מוטות מטפסים */
  for(i=0;i<8;i++){var vz=18.4+i*.85;Cy(r.g,.015,.015,2.0,mWoodL,14.75,1.0,vz,4);for(var k=0;k<5;k++)P(r,'hedge',14.78,.5+k*.4+R(-.1,.1),vz+R(-.1,.1),.14,.2,.14,R(0,6),pick(GREENS));for(k=0;k<3;k++)P(r,'fruit',14.9,.6+k*.5,vz+R(-.1,.1),.06,.06,.06,0,0xe02a1e);}
  /* עצי לימון וגוף בננה */
  [[15.5,24.1],[21.6,24.1]].forEach(function(q){var tb=Gp(r.g,q[0],0,q[1]);Cy(tb,.4,.3,.5,M(0x8a4a2a,.85),0,.25,0,14);Cy(tb,.42,.42,.04,M(0x7a3a1a,.85),0,.5,0,14);Cy(tb,.04,.06,1.3,mBark,0,1.1,0,6);for(var k=0;k<7;k++)P(r,'can',q[0]+R(-.5,.5),1.9+R(-.2,.5),q[1]+R(-.5,.5),.5,.42,.5,R(0,6),pick([0x2f7a2a,0x3a8a30,0x2a6a28]));for(k=0;k<7;k++)P(r,'fruit',q[0]+R(-.6,.6),1.6+R(0,.8),q[1]+R(-.6,.6),.07,.09,.07,0,0xf0dc28);});
  var bn=Gp(r.g,GX,0,24.2);Cy(bn,.12,.15,1.6,M(0x8aa860,.8),0,.8,0,10);var bm=M(0x3a9a40,.7,0,{side:T.DoubleSide});for(i=0;i<8;i++){var a=i/8*PI*2;var lf=E(bn,.3,.015,1.0,bm,Math.cos(a)*.5,1.9+Math.sin(i*2)*.15,Math.sin(a)*.5,[Math.sin(a)*.5,-a,-Math.cos(a)*.5]);lf.rotation.order='YXZ';lf.rotation.set(-.45,-a+PI/2,0);}
  /* סלי תלייה */
  [[16.9,19.5],[16.9,22.8],[20.1,20.2],[20.1,23.4]].forEach(function(q){Cy(r.g,.006,.006,1.4,mIron,q[0],3.0,q[1],3);E(r.g,.22,.13,.22,M(0xb87a4a,.8),q[0],2.15,q[1]);for(var k=0;k<6;k++){var a=k*1.05;P(r,'hedge',q[0]+Math.cos(a)*.18,2.2,q[1]+Math.sin(a)*.18,.1,.2,.1,R(0,6),pick(GREENS));P(r,'flower',q[0]+Math.cos(a)*.2,2.0-R(0,.25),q[1]+Math.sin(a)*.2,.045,.045,.045,0,pick([0xff7a9a,0xffd23a,0xc060ff]));}});
  sign(r,GX,2.65,z0-.06,PI,1.3,.4,'חממה','#14301c','#e8ffd8','#8ac870');
  mkLight(0xffe0b4,1.2,13,GX,3.4,21.4);
  /* באר */
  var WX=GX,WZ=30.2,wl=Gp(r.g,WX,0,WZ);var wlm=Lathe(wl,[[.62,0],[.94,0],[.94,.92],[1.0,.97],[1.0,1.04],[.6,1.04],[.6,.9],[.62,0]],TM(texWall,.9,{color:0xd0c8b8}),0,0,0,26);scaleUV(wlm.geometry,6,2);
  Disc(wl,.6,M(0x0a2030,.05,.6),0,.4,0,20);glowSpr(r,WX,.45,WZ,1.1,0x58b8ff,.2);
  [-1,1].forEach(function(s){Cy(wl,.07,.08,2.6,mWoodD,s*.95,1.3,0,8);Bx(wl,.12,.12,.9,mWoodD,s*.95,.6,.3).rotation.x=0;});Bx(wl,.12,.12,2.2,mWoodD,0,2.5,0).rotation.y=PI/2;
  Cy(wl,.1,.1,1.9,mWood,0,2.2,0,10,[0,0,PI/2]);Cy(wl,.03,.03,.5,mIron,1.0,2.05,0,6,[0,0,0]);Cy(wl,.03,.03,.3,mIron,1.0,1.9,0,6);Cy(wl,.12,.12,.04,mIron,-.9,2.2,0,10,[0,0,PI/2]);
  [-1,1].forEach(function(s){var rf2=Bx(wl,1.8,.07,1.3,mShingle,0,2.85,s*.5,0,.9);rf2.rotation.x=-s*.55;});Bx(wl,2.3,.1,.1,mWoodD,0,3.15,0);
  wellBucket=Gp(wl,0,1.5,0);wellBucket.userData.keep=true;wellBucket.userData.sep=true;Cy(wellBucket,.2,.16,.28,mWood,0,0,0,12);Cy(wellBucket,.205,.205,.03,mIron,0,.08,0,12);Cy(wellBucket,.165,.165,.03,mIron,0,-.08,0,12);Tr(wellBucket,.18,.01,mIron,0,.14,0,PI,[0,0,0],4);mergeLocal(wellBucket);
  var rope=new T.Mesh(new T.CylinderGeometry(.015,.015,1,6),M(0xc9b88a,.9));rope.userData.keep=true;wl.add(rope);
  anim(function(t){var y=1.45+Math.sin(t*.8)*.04;wellBucket.position.y=y;rope.scale.y=2.2-y+.05;rope.position.y=(2.2+y+.15)/2;
    });
  var wb2=Gp(r.g,WX+1.7,0,WZ-.8);Cy(wb2,.2,.16,.3,mWood,0,.15,0,12);Cy(wb2,.205,.205,.03,mIron,0,.08,0,12);Cy(wb2,.165,.165,.03,mIron,0,.22,0,12);
  custom('g_well',WX,1.0,WZ,1.5);
  /* סככת כלים */
  var sx=22.1,sz=31.7,sh=Gp(r.g,sx,0,sz);block(sx-2.2,sz-2.2,sx+2.2,sz+2.2);
  Bx(sh,3.0,.12,3.4,mWood,0,.06,0,0,1);Bx(sh,.1,2.3,3.4,mWood,1.45,1.15,0,0,1.5);Bx(sh,3.0,2.3,.1,mWood,0,1.15,-1.7,0,1.5);Bx(sh,3.0,2.3,.1,mWood,0,1.15,1.7,0,1.5);Bx(sh,.1,.7,3.4,mWood,-1.45,1.95,0,0,1.5);Bx(sh,.1,2.3,.9,mWood,-1.45,1.15,1.25,0,1.5);Bx(sh,.1,2.3,.9,mWood,-1.45,1.15,-1.25,0,1.5);
  [-1,1].forEach(function(s){var rf3=Bx(sh,1.95,.08,3.9,mShingle,s*.8,2.75,0,0,1);rf3.rotation.z=-s*.38;});Bx(sh,.12,.12,3.9,mWoodD,0,3.14,0);
  var dl=Gp(sh,-1.5,0,.8);dl.rotation.y=-1.5;Bx(dl,.06,1.6,.9,M(0x6a4a2a,.85),0,.8,.45);Bx(dl,.07,.08,.9,mWoodD,0,.4,.45);Bx(dl,.07,.08,.9,mWoodD,0,1.2,.45);
  Bx(sh,.05,.6,.8,M(0x1a2430,.2,.1,{emissive:0x0a1020}),1.46,1.5,.5,0);Bx(sh,.09,.08,.9,mWhite,1.46,1.2,.5);
  for(i=0;i<3;i++)Bx(sh,.9,.04,.3,mWoodD,1.2,.7+i*.5,-1.4);
  E(sh,.2,.04,.2,mWoodL,0,.8,0);
  sign(r,sx-1.52,2.6,sz,-PI/2,1.4,.32,'סככת הכלים 🔨','#2a1c12','#ffe9b0','#c8a050');
  /* כלים נשענים */
  var tools=Gp(r.g,sx-1.55,0,sz+1.9);for(i=0;i<6;i++){var tl=Gp(tools,0,0,-i*.28);tl.rotation.z=.18;Cy(tl,.018,.018,1.7,mWoodL,0,.85,0,5);var hd=i%3;if(hd===0){E(tl,.09,.15,.012,M(0xaab2b8,.3,.8),0,.02,0);}else if(hd===1){Bx(tl,.4,.03,.03,M(0x8a9298,.3,.8),0,1.7,0);for(var k=0;k<6;k++)Bx(tl,.01,.12,.01,M(0x8a9298,.3,.8),-.18+k*.072,1.62,0);}else{for(k=0;k<3;k++)Cy(tl,.008,.008,.25,M(0x8a9298,.3,.8),-.07+k*.07,1.78,0,4);Bx(tl,.2,.02,.02,M(0x8a9298,.3,.8),0,1.68,0);}}
  var hs=Gp(r.g,sx-.2,0,sz-2.4,.2);Tr(hs,.3,.025,M(0x2a7a3a,.5),0,.4,0,PI*2,[0,0,0],6).rotation.x=0;for(i=0;i<5;i++)Tr(hs,.27+i*.012,.03,M(0x2a7a3a,.5),0,.32+i*.04,0,PI*2,[PI/2,0,0],6);Cy(hs,.015,.015,1.2,mIron,0,.2,.2,4);Cy(hs,.04,.04,.06,M(0xc8a030,.4,.7),0,.1,.6,6);
  for(i=0;i<4;i++)pot(r,sx-1.0+i*.25,sz-2.3+i*.08,.8,0xa5522e,false);Cy(r.g,.3,.28,.6,M(0x5a4030,.9),sx+2.0,.3,sz-1.0,12);E(r.g,.3,.2,.28,M(0xd8c8a0,.95),sx+1.7,.2,sz+1.9);
  var ld=Gp(r.g,sx+1.58,0,sz+.6);ld.rotation.z=-.22;[-.2,.2].forEach(function(s){Cy(ld,.025,.025,2.7,mWoodL,0,1.35,s,5);});for(i=0;i<7;i++)Cy(ld,.015,.015,.4,mWoodL,0,.3+i*.35,0,4,[PI/2,0,0]);
  lamp(r,GX+2.4,28.4);lamp(r,GX-2.4,28.4);bench(r,GX-2.6,31.6,PI/2);tree(r,14.6,28.0,'apple',.9);tree(r,23.2,28.0,'pear',.9);tree(r,14.5,32.6,'cypress',.8);
  decoy(r,15.6,1.0,20.6,1.2,['שולחן עציצים 🪴: הכי הרבה שתילים שראיתם. כולם מאותו סוג: "קקטוס שחושב שהוא פרח".','מצאתם שורה של עציצים עם תוויות: "חנוכייה", "סביבון", "לביבה". זה צחוק. זה הכול גינון.']);
  decoy(r,21.6,1.5,23.5,1.2,['עץ לימון 🍋 בתוך חממה? בחנוכה מוסיפים לימון לסלט חצילים וללביבות. מומלץ על הכול, חוץ מעל הסופגניות.','לימון בן שנתיים. הוא כבר הספיק להתחרט: "הייתי מעדיף שמש".']);
  decoy(r,GX,1.6,24.2,1.0,['בננה בחממה 🍌: עץ ענק עם עלים כמו מניפות. הוא חושב שהוא בג׳ונגל.','הגנן אומר: "בננה לא גדלה כאן. הנה, זה אילוסטרציה בלבד". מישהו הדביק לה פרי פלסטיק.']);
  decoy(r,16.9,2.2,21.0,1.2,['סל תלוי עם פרחי חורף. הצמחים משתלשלים כמו נרות הנטויים לכל כיוון.','הסל מתנדנד בלי רוח. מישהו חשב על רוחות רפאים. אל תפחדו, הנמלים נרגשות.']);
  decoy(r,sx,1.2,sz,1.4,['סככת כלים 🔨: אתם שומעים משהו בפנים? זה פשוט ציפור שחיה במעדר.','על הקיר תלויה תמונה של מגרפה עם הכיתוב "עובד השנה". מישהו חשב שהיא ראויה.','קיר הכלים מסודר לפי גודל. חוץ מהמפתח האנגלי, שנעלם. בטח המתייוון לקח אותו.','הידעת? ב"חנוכה" יש משמעות של "חינוך", ו"חינוך" מקורו בהכשרה ותחילת דרך. גם פה, זה מתחיל באיסוף כלים.']);
  decoy(r,sx-1.6,1.0,sz+1.9,.9,['מגרפה, חפרפרת, ומעדר: משפחת הכלים. כל אחד מהם בטוח שהוא החשוב ביותר.','מישהו כתב על ידית המגרפה: "אל תדרכו עליי". זה לא עוזר.']);
  finalizeRoom(r);
})();
/* ===== ז. אורווה, חצר חקלאית ובעלי חיים ===== */
var fauna=[];
function horseMk(par,coat,maneC,x,z,ry,sc,sock){
  var g=Gp(par,x,0,z,ry);g.userData.keep=true;if(sc)g.scale.set(sc,sc,sc);var m=M(coat,.62),mm=M(maneC,.9),dk=M(0x24180f,.8),lt=M(sock||coat,.7);
  E(g,.36,.4,.86,m,0,1.25,0);E(g,.34,.38,.42,m,0,1.3,.6);E(g,.37,.4,.44,m,0,1.3,-.55);E(g,.3,.2,.6,m,0,1.0,.1);
  [[.2,.58],[-.2,.58],[.2,-.64],[-.2,-.64]].forEach(function(l,i){var hind=i>1;Cy(g,.115,.075,.72,m,l[0],.9,l[1],8,[hind?.12:0,0,0]);Cy(g,.055,.045,.56,lt,l[0],.38,l[1]+(hind?-.07:0),8);E(g,.065,.05,.085,dk,l[0],.06,l[1]+(hind?-.07:.02));});
  E(g,.17,.46,.2,m,0,1.82,.92,[.64,0,0]);
  for(var i=0;i<8;i++){var u=i/7;E(g,.045,.13,.06,mm,0,1.66+.62*u,.54+.48*u,[.5,0,0]);}
  var hd=Gp(g,0,2.14,1.13);hd.userData.keep=true;hd.rotation.x=.75;
  E(hd,.14,.16,.3,m,0,-.02,.2);E(hd,.1,.1,.14,lt,0,-.05,.5);E(hd,.014,.02,.02,dk,.05,-.03,.62);E(hd,.014,.02,.02,dk,-.05,-.03,.62);
  [-1,1].forEach(function(s){E(hd,.025,.032,.02,mBlack,s*.13,.06,.12);Cn(hd,.04,.14,m,s*.08,.2,-.05,6,[-.2,0,s*.15]);});
  for(i=0;i<3;i++)E(hd,.04,.08,.05,mm,0,.17-i*.02,.02-i*.04,[.3,0,0]);
  mergeLocal(hd);
  var tl=Gp(g,0,1.5,-.95);tl.userData.keep=true;E(tl,.07,.5,.09,mm,0,-.4,-.05,[.15,0,0]);E(tl,.05,.3,.07,mm,0,-.8,-.1,[.2,0,0]);mergeLocal(tl);
  mergeLocal(g);fauna.push({g:g,head:hd,tail:tl,hb:.75,kind:'horse',ph:rnd()*6});return g;}
function sheepMk(par,x,z,ry,sc,dark){
  var g=Gp(par,x,0,z,ry);g.userData.keep=true;if(sc)g.scale.set(sc,sc,sc);var w1=M(0xf0ead8,1),w2=M(0xdcd4be,1),fc=M(dark||0x2a2420,.8);
  E(g,.3,.25,.42,w1,0,.58,0);for(var i=0;i<30;i++){var a=rnd()*6.3,b=Math.acos(rnd()*2-1);E(g,.15,.14,.15,i%2?w1:w2,Math.sin(b)*Math.cos(a)*.3,.58+Math.cos(b)*.24,Math.sin(b)*Math.sin(a)*.44);}
  [[.14,.28],[-.14,.28],[.14,-.28],[-.14,-.28]].forEach(function(l){Cy(g,.03,.025,.34,fc,l[0],.17,l[1],6);E(g,.04,.025,.05,mBlack,l[0],.02,l[1]+.01);});
  var hd=Gp(g,0,.62,.48);hd.userData.keep=true;hd.rotation.x=.3;E(hd,.1,.12,.17,fc,0,0,.1);E(hd,.07,.07,.08,fc,0,-.05,.26);[-1,1].forEach(function(s){E(hd,.1,.03,.05,fc,s*.14,.04,.04,[0,0,s*.4]);E(hd,.02,.025,.015,mWhite,s*.07,.05,.19);});E(hd,.11,.06,.1,w1,0,.12,.0);mergeLocal(hd);
  E(g,.1,.1,.1,w1,0,.58,-.45);mergeLocal(g);fauna.push({g:g,head:hd,tail:null,hb:.3,kind:'sheep',ph:rnd()*6});return g;}
function goatMk(par,x,z,ry,sc,col){
  var g=Gp(par,x,0,z,ry);g.userData.keep=true;if(sc)g.scale.set(sc,sc,sc);var m=M(col||0xe8e0d0,.85),dk=M(0x3a2a1c,.8);
  E(g,.2,.22,.45,m,0,.66,0);E(g,.18,.2,.2,m,0,.7,-.35);E(g,.09,.24,.11,m,0,.92,.38,[.45,0,0]);
  [[.11,.32],[-.11,.32],[.11,-.32],[-.11,-.32]].forEach(function(l){Cy(g,.032,.022,.42,m,l[0],.28,l[1],6);E(g,.03,.02,.04,dk,l[0],.02,l[1]+.01);});
  E(g,.04,.07,.04,m,0,.86,-.5,[-.5,0,0]);
  var hd=Gp(g,0,1.05,.5);hd.userData.keep=true;hd.rotation.x=.35;E(hd,.07,.09,.15,m,0,0,.1);E(hd,.06,.06,.08,m,0,-.05,.25);Cn(hd,.025,.14,m,0,-.14,.22,5,[PI-.4,0,0]);
  [-1,1].forEach(function(s){Cn(hd,.025,.28,dk,s*.045,.12,-.04,6,[-.9,0,s*.12]);E(hd,.1,.02,.045,m,s*.1,.04,.0,[0,0,s*.25]);E(hd,.018,.018,.012,M(0xe0c030,.4),s*.055,.04,.14);E(hd,.012,.02,.01,mBlack,s*.056,.04,.15);});mergeLocal(hd);
  mergeLocal(g);fauna.push({g:g,head:hd,tail:null,hb:.35,kind:'goat',ph:rnd()*6});return g;}
var cowTex=C.canvasTex(256,256,function(c,w,h){c.fillStyle='#f2efe6';c.fillRect(0,0,w,h);c.fillStyle='#1c1816';for(var i=0;i<9;i++){var x=rnd()*w,y=rnd()*h;c.beginPath();for(var a=0;a<12;a++){var rr0=R(14,40),aa=a/12*6.3;c.lineTo(x+Math.cos(aa)*rr0*1.3,y+Math.sin(aa)*rr0);}c.closePath();c.fill();}});
function cowMk(par,x,z,ry,sc){
  var g=Gp(par,x,0,z,ry);g.userData.keep=true;if(sc)g.scale.set(sc,sc,sc);var m=new T.MeshStandardMaterial({map:cowTex,roughness:.8}),pk=M(0xe0a0a0,.7),dk=M(0x1c1816,.8);
  E(g,.5,.5,1.0,m,0,1.0,0);E(g,.42,.44,.4,m,0,1.02,.7);E(g,.46,.46,.46,m,0,1.0,-.65);E(g,.12,.12,.12,pk,0,.62,-.9);for(var i=0;i<4;i++)E(g,.035,.07,.035,pk,(i%2?1:-1)*.07,.52,-.8-(i>1?.12:0));
  [[.28,.65],[-.28,.65],[.28,-.7],[-.28,-.7]].forEach(function(l){Cy(g,.11,.07,.78,m,l[0],.48,l[1],8);E(g,.08,.05,.1,dk,l[0],.05,l[1]+.02);});
  E(g,.18,.4,.2,m,0,1.2,1.0,[.85,0,0]);
  var hd=Gp(g,0,1.5,1.2);hd.userData.keep=true;hd.rotation.x=.5;E(hd,.2,.22,.33,m,0,-.02,.2);E(hd,.16,.13,.12,pk,0,-.05,.5);E(hd,.02,.03,.015,dk,.05,-.03,.6);E(hd,.02,.03,.015,dk,-.05,-.03,.6);
  [-1,1].forEach(function(s){E(hd,.025,.032,.02,mBlack,s*.16,.08,.15);E(hd,.14,.04,.07,m,s*.28,.09,.0,[0,0,s*.15]);Cn(hd,.035,.22,M(0xe8e0c0,.5),s*.19,.2,.0,6,[0,0,-s*.8]);});mergeLocal(hd);
  var tl=Gp(g,0,1.4,-1.12);tl.userData.keep=true;Cy(tl,.015,.012,.9,dk,0,-.45,-.05,5,[.1,0,0]);E(tl,.05,.12,.05,dk,0,-.95,-.1);mergeLocal(tl);
  mergeLocal(g);fauna.push({g:g,head:hd,tail:tl,hb:.5,kind:'cow',ph:rnd()*6});return g;}
function chicken(par,x,z,ry,col){var g=Gp(par,x,0,z,ry);var m=M(col,.8);E(g,.1,.1,.14,m,0,.16,0);E(g,.05,.08,.05,m,0,.28,.1);E(g,.04,.04,.045,m,0,.35,.12);E(g,.02,.04,.025,M(0xd82a2a,.6),0,.4,.12);Cn(g,.015,.04,M(0xe8a020,.5),0,.34,.17,5,[PI/2,0,0]);E(g,.03,.07,.1,m,0,.22,-.14,[-.6,0,0]);Cy(g,.008,.008,.1,M(0xe8a020,.5),.04,.05,0,4);Cy(g,.008,.008,.1,M(0xe8a020,.5),-.04,.05,0,4);return g;}
var vane;
(function(){
  var r=mkR('g_stable'),mBarn=TM(texWood,.88,{color:0xb4503a}),mRoofB=TM(texShingle,.9,{color:0x9a9a9a});
  path(r,33.0,15.2,35.0,26.0,mGravel,2);path(r,24.4,20.7,33.2,22.7,mGravel,2);path(r,30.0,24.8,40.0,26.2,mGravel,2);
  var bx0=28,bx1=43,bz0=26.6,bz1=33.8,zc=(bz0+bz1)/2,bcx=(bx0+bx1)/2;block(bx0-.5,bz0-.5,bx1+.5,bz1+.5);
  /* מבנה האסם */
  Bx(r.g,bx1-bx0,3.6,.14,mBarn,bcx,1.8,bz1,0,1.6);Bx(r.g,.14,3.6,bz1-bz0,mBarn,bx0,1.8,zc,0,1.6);Bx(r.g,.14,3.6,bz1-bz0,mBarn,bx1,1.8,zc,0,1.6);
  for(var px=bx0;px<=bx1+.1;px+=3){Bx(r.g,.22,3.6,.22,mWhite,px,1.8,bz0);}Bx(r.g,bx1-bx0+.3,.25,.25,mWhite,bcx,3.6,bz0);Bx(r.g,bx1-bx0,.2,.2,mWhite,bcx,.1,bz1-.12);
  [bx0,bx1].forEach(function(x){var sh=new T.Shape();sh.moveTo(-(bz1-bz0)/2,0);sh.lineTo((bz1-bz0)/2,0);sh.lineTo(0,2.6);sh.closePath();var gg=new T.ShapeGeometry(sh);scaleUV(gg,.25,.25);var m2=new T.Mesh(gg,mBarn);m2.position.set(x,3.6,zc);m2.rotation.y=PI/2;r.g.add(m2);});
  [-1,1].forEach(function(s){var rf=Bx(r.g,bx1-bx0+.8,.1,5.0,mRoofB,bcx,4.95,zc+s*1.9,0,1.2);rf.rotation.x=s*.59;});Bx(r.g,bx1-bx0+.8,.14,.3,mWhite,bcx,6.25,zc);
  Bx(r.g,bx1-bx0,.1,bz1-bz0,mHay,bcx,.04,zc,0,1.2);Bx(r.g,bx1-bx0,.08,3.3,mWoodL,bcx,3.0,bz1-1.65,0,1.4);
  for(i=0;i<9;i++)hay(r,bx0+.9+i*1.6,3.04,bz1-.7-(i%2)*.7,R(-.2,.2));for(i=0;i<5;i++)hay(r,bx0+1.4+i*1.5,3.44,bz1-.9,R(-.2,.2));
  [3,0,-3].forEach(function(o){});
  /* תאים, שוקתות ואבזרי הסוסים */
  [33,38].forEach(function(x){for(var k=0;k<4;k++)Bx(r.g,.07,.2,4.8,mWoodL,x,.5+k*.28,bz1-2.6,0,1);Bx(r.g,.12,1.45,.12,mWoodD,x,.73,bz0+2.1);Bx(r.g,.12,1.45,.12,mWoodD,x,.73,bz1-.1);});
  [30.5,35.5,40.5].forEach(function(x){Bx(r.g,2.4,.35,.5,mWoodL,x,.8,bz1-.4);Bx(r.g,2.2,.2,.38,M(0x2a4a6a,.4),x,.86,bz1-.4);Bx(r.g,2.2,.06,.4,mHay,x,.95,bz1-.4);});
  for(i=0;i<3;i++){var lx=30.5+i*5;Cy(r.g,.005,.005,1.0,mIron,lx,3.1,bz0+1.4,3);var lt=Gp(r.g,lx,2.5,bz0+1.4);Cy(lt,.1,.1,.22,mIron,0,0,0,8);E(lt,.08,.12,.08,B(0xffd890),0,0,0);glowSpr(r,lx,2.55,bz0+1.4,1.6,0xffb860,.5);}
  mkLight(0xffd8a0,1.3,15,35.5,3.1,29.6);
  var sd=Gp(r.g,28.1,0,33.0,PI/2);E(sd,.28,.06,.18,M(0x6a3a1c,.75),0,1.6,0);E(sd,.25,.05,.1,M(0x6a3a1c,.75),0,1.7,-.05);Cy(sd,.015,.015,.4,mIron,.2,1.5,0,4);
  Bx(r.g,.05,.05,.5,mIron,28.06,2.3,28.5);Cy(r.g,.15,.15,.14,mIron,28.06,2.0,28.5,10,[0,0,PI/2]);for(i=0;i<3;i++)Bx(r.g,.04,.4,.04,mIron,28.07,1.7,28.2+i*.15);
  /* חצר: עגלה, ערמות חציר, לול */
  for(i=0;i<5;i++)roundBale(r,26.6+i*.6,24.4+(i%2)*.9,R(0,.2));[0,1].forEach(function(i2){roundBale(r,27.8+i2*1.2,18.2,0);});roundBale(r,27.2,18.2,PI/2);
  var cart=Gp(r.g,29.6,0,18.6,.4);Bx(cart,1.8,.1,1.0,mWoodL,0,.62,0);for(i=0;i<4;i++){Bx(cart,1.8,.3,.06,mWoodL,0,.8,-.5+(i<2?0:1)*0+(i%2?.5:-.5)*(i<2?1:0));}Bx(cart,1.8,.35,.06,mWoodL,0,.82,.5);Bx(cart,1.8,.35,.06,mWoodL,0,.82,-.5);Bx(cart,.06,.35,1.0,mWoodL,.9,.82,0);Bx(cart,.06,.35,1.0,mWoodL,-.9,.82,0);E(cart,.8,.2,.4,mHay,0,.82,0);
  [-1,1].forEach(function(s){Tr(cart,.4,.05,mWoodD,0,.4,s*.6,PI*2,[0,0,0],6);for(var k=0;k<4;k++)Bx(cart,.8,.04,.04,mWoodD,0,.4,s*.6).rotation.z=k*PI/4;Cy(cart,.06,.06,.12,mIron,0,.4,s*.6,8,[PI/2,0,0]);});Cy(cart,.03,.03,2.0,mWoodD,-1.6,.5,0,6,[0,0,PI/2-.1]);Cy(cart,.03,.03,1.4,mWoodD,0,.4,0,4,[PI/2,0,0]);
  var hs=Gp(r.g,25.9,0,16.9);Lathe(hs,[[0,0],[1.1,0],[1.0,.8],[.7,1.5],[.3,2.0],[0,2.2]],mHay,0,0,0,18);
  var cp=Gp(r.g,31.6,0,24.1,.3);Bx(cp,1.1,.8,.9,mWoodL,0,.6,0);Bx(cp,1.2,.08,1.1,mShingle,0,1.1,0,0,1).rotation.z=.15;Bx(cp,.5,.04,.3,mWoodD,.7,.2,0).rotation.z=.5;
  chicken(r.g,30.4,25.0,.6,0xb86a2a);chicken(r.g,30.8,25.7,2.1,0xf0e8d8);chicken(r.g,31.9,25.3,4.0,0x6a3a1c);chicken(r.g,29.8,24.0,1.0,0x8a8a8a);chicken(r.g,29.5,25.5,3.0,0xb86a2a);
  Bx(r.g,1.6,.4,.5,mWoodL,26.5,.4,22.0);Bx(r.g,1.5,.1,.4,M(0x2a4a6a,.4),26.5,.6,22.0);for(i=0;i<4;i++)Cy(r.g,.04,.04,.4,mWoodD,25.9+i*.4,.2,i%2?21.8:22.2,5);
  /* ביצת מחוץ: דשא ועצים */
  tree(r,26.6,32.6,'apple',.9);tree(r,26.0,26.8,'fig',.9);tree(r,44.0,33.2,'cypress',.9);tree(r,25.5,15.9,'cypress',.8);
  lamp(r,33.1,18.2);lamp(r,35.0,23.6);lamp(r,26.3,21.6);
  /* מכלאה */
  fence(r,36.6,17.2,43.9,17.2);fence(r,43.9,17.2,43.9,24.8);fence(r,36.6,24.8,43.9,24.8);fence(r,36.6,17.2,36.6,24.8,[[20.4,22.0]]);
  Bx(r.g,1.3,.4,.5,mWoodL,41.6,.4,24.2);Bx(r.g,1.2,.12,.38,M(0x1d6a8a,.1),41.6,.58,24.2);rocks(r,38.0,23.2,6,.5,.3);Cy(r.g,.12,.12,.8,mWoodD,43.0,.4,18.5,8,[PI/2,0,.4]);Cy(r.g,.12,.12,.8,mWoodD,43.1,.2,19.3,8,[PI/2,0,-.2]);
  roundBale(r,43.0,22.0,0);Bx(r.g,.04,.7,.04,mWoodD,40.6,.35,24.0);hay(r,39.6,0,18.6,.3);hay(r,40.3,0,18.7,-.2);
  /* חיות */
  horseMk(r.g,0xa04a1e,0x2a1a10,38.8,20.4,.8,1.0,0xf0e8d8);
  sheepMk(r.g,41.8,21.4,-.8,1.0);sheepMk(r.g,40.6,22.6,2.5,.95);sheepMk(r.g,42.6,19.4,3.9,.8);goatMk(r.g,38.0,23.2,.5,1.0,0xe8e0d0);
  horseMk(r.g,0x1e1612,0x0e0a08,30.5,31.0,PI,1.0);cowMk(r.g,35.5,30.8,PI,1.0);goatMk(r.g,39.6,31.6,PI,1.05,0x7a4a2a);sheepMk(r.g,41.3,31.2,PI+.4,1.0);goatMk(r.g,40.5,29.8,2.4,.9,0xd8d0c0);
  decoy(r,38.8,1.3,20.4,1.1,['סוס 🐴 ערמוני עם גרביים לבנות. הוא לועס חציר וחושב: "בסך הכול עוד לילה בלי אפונה".','"האם אתם נושאים גזר?" הסוס מביט בכם מתוך עיניים גדולות. כאן אין דבר כזה כמו "בטעות".','הסוס מנחר, והחצר מתמלאת קיטור אדים. כמו סירה קטנה של סופגניות חמות.','הידעת? המכבים לא נלחמו עם פרשים, אבל הסוסים של היוונים עשו להם קשיים: פילים וסוסים. הם ניצחו בכל זאת.']);
  decoy(r,41.8,.8,21.4,1.5,['כבשים 🐑 שלוש, ואחת נראית כמו כרית ענקית. אחת ספרה עד 8 ונרדמה. חנוכה עובד אצלה.','"מה קרה?" שואלת הכבשה. "בתכלס, אני רק צמר". היא צודקת: צמר הוא מתנה נהדרת בחורף.','הידעת? בחנוכה אוכלים מאכלי חלב לזכר יהודית, והכבשים חושבות שהן המרכז של הסיפור.']);
  decoy(r,38.0,1.0,23.2,.8,['עז 🐐 לבנה עם זקן. היא יודעת הכול, ואוכלת את הרמזים. כל מה שאתם משאירים, היא תאכל.','"מה-אהה!" אומרת העז. זה בעברית של עיזים: "יש לכם בפנים סופגנייה?"']);
  decoy(r,30.5,1.4,31.0,1.1,['סוס שחור בתא. 🐎 הוא שומר על שקט כאילו הוא יודע משהו על החנוכייה.','תג על דלת התא: "שחור – לא לפחד". הסוס מחזיק את הסוד של הגן.']);
  decoy(r,35.5,1.1,30.8,1.3,['פרה 🐄 מנומרת. היא מסתכלת עליכם: "איפה החלב שלי? נו, תנו לי אישור".','הידעת? מאכלי חלב הם מנהג חנוכה ידוע: גבינה, לביבות עם שמנת. הפרה גאה, וגם ממש מתעלמת.','הפרה לועסת בשלווה. המוח שלה כבר ב"שבת", אבל בפועל עכשיו שבוע חנוכה.']);
  decoy(r,40.4,.8,31.0,1.4,['עיזים וכבשה באותו תא: "אחדות" או רק מחסור במקום. הם נראים מרוצים.','העז הבהירה עם הקרניים מנסה לאכול את הפתק שהשארתם. תכשיט? מפה? כבר אי אפשר לדעת.']);
  decoy(r,31.0,.5,24.9,1.2,['תרנגולות 🐔 ולול קטן. הן מקרקרות קצת על סופגניות מהסיפור: "ביצים? כן, בבקשה, שמן? לא!"','תרנגולת אחת הולכת מסביב לחצר כאילו היא בעלת הבית. אל תתווכחו איתה.']);
  decoy(r,26.3,.9,17.8,1.1,['ערמת חציר וביילים עגולים 🌾. קל להסתתר כאן, ואף אחד לא ימצא אתכם. אולי רק החזירים.','"מחט בערימת שחת": ביטוי עברי. לא נסו. יש רק שחת.']);
  decoy(r,29.6,1.0,18.6,1.1,['עגלת עץ עם חציר 🛒. גלגל אחד חורק, וקצת מרגיש כמו תקליט ישן.','מישהו שכח בעגלה כובע קש וצרור מפתחות: מפתחות של הדחליל.']);
  decoy(r,35.5,3.6,29.6,1.3,['תקרת האסם גבוהה, מלאה בחציר. הציפורים בנו כאן קן, והן ממש לא מוכנות להתפנות.','הפנס מתנדנד ומטיל צללים שמרקדים כמו לשונות אש. נראה כמו חנוכייה ענקית.']);
  decoy(r,35.5,6.3,29.9,1.4,['שבשבת חצי-קרועה 🐓 מצביעה לכיוון הדרום. אף אחד לא יודע מה היא רוצה להגיד.','הרוח נושבת והשבשבת מסתובבת. כל סיבוב: "יש רוח חזקה היום!" ומשם אנחנו כבר לא מבינים מה עושים.']);
  vane=Gp(r.g,35.5,6.4,zc);vane.userData.keep=true;Cy(r.g,.03,.03,1.0,mIron,35.5,6.4,zc,6);Bx(vane,1.1,.05,.05,mIron,0,.6,0);Cn(vane,.1,.3,mIron,.62,.6,0,5,[0,0,-PI/2]);Bx(vane,.4,.3,.02,mIron,-.55,.6,0);E(vane,.1,.15,.03,mIron,-.1,.78,0);mergeLocal(vane);
  anim(function(t){vane.rotation.y=Math.sin(t*.3)*1.2+.5;fauna.forEach(function(f,i){var ph=f.ph,hb=f.hb;
    if(f.kind==='horse'){f.head.rotation.x=hb+Math.max(0,Math.sin(t*.4+ph))*.55+Math.sin(t*1.6+ph)*.03;f.tail.rotation.z=Math.sin(t*1.3+ph)*.25;f.tail.rotation.x=Math.sin(t*.8+ph)*.08;}
    else if(f.kind==='sheep'||f.kind==='goat'){f.head.rotation.x=hb+Math.max(0,Math.sin(t*.5+ph))*.8;f.g.scale.y=(f.g.userData.sy||(f.g.userData.sy=f.g.scale.y))*(1+Math.sin(t*1.5+ph)*.012);}
    else{f.head.rotation.x=hb+Math.max(0,Math.sin(t*.35+ph))*.5;f.tail.rotation.z=Math.sin(t*1.7+ph)*.3;}});});
  finalizeRoom(r);
})();
/* ===== דשא, פרחי בר, גחליליות ופרטי חידות ===== */
function scatterTufts(r){var rd=null;RD.forEach(function(q){if(q.id===r.id)rd=q;});if(!rd)return;var b=rd.b,n=Math.round((b[1]-b[0])*(b[3]-b[2])*2.4);
  for(var i=0;i<n;i++){var x=R(b[0]+.2,b[1]-.2),z=R(b[2]+.2,b[3]-.2);if(blocked(x,z))continue;var s=R(.5,1.0);P(r,'tuft',x,0,z,s,s*R(.55,1.0),s,R(0,6),pick([0xffffff,0xd8f0b0,0xb8e090,0xe8f4c8,0xa8d080]));
    if(i%7===0)P(r,'flower',x+R(-.1,.1),.14,z+R(-.1,.1),.035,.035,.035,0,pick([0xffffff,0xffe060,0xff8ab0,0xb090ff,0xff7040]));}}
var FFN=90,ffA=[],ffPh=[],ffG=new T.BufferGeometry(),ffP=new Float32Array(FFN*3),ffC=new Float32Array(FFN*3);
for(var fi=0;fi<FFN;fi++){ffA.push([R(13.5,44),R(.4,2.3),R(-9,34)]);ffPh.push([R(0,6.3),R(0,6.3),R(0,6.3),R(.6,1.6)]);}
ffG.setAttribute('position',new T.BufferAttribute(ffP,3));ffG.setAttribute('color',new T.BufferAttribute(ffC,3));
var ffM=new T.Points(ffG,new T.PointsMaterial({map:texGlow,size:.28,vertexColors:true,transparent:true,blending:T.AdditiveBlending,depthWrite:false}));ffM.frustumCulled=false;root.add(ffM);
var lastT=0;
anim(function(t){lastT=t;for(var i=0;i<FFN;i++){var a=ffA[i],p=ffPh[i];ffP[i*3]=a[0]+Math.sin(t*.4*p[3]+p[0])*1.1;ffP[i*3+1]=a[1]+Math.sin(t*.7*p[3]+p[1])*.4;ffP[i*3+2]=a[2]+Math.cos(t*.35*p[3]+p[2])*1.1;
  var bl=Math.max(0,Math.sin(t*1.1*p[3]+p[0]*3));bl=bl*bl;ffC[i*3]=.7*bl;ffC[i*3+1]=.95*bl;ffC[i*3+2]=.2*bl;}ffG.attributes.position.needsUpdate=true;ffG.attributes.color.needsUpdate=true;});
function bits(m){var n=0;for(var k=0;k<3;k++)if(m&(1<<k))n++;return n;}
var OFACT=['העץ הזה עוד בן-דוד של זיתים שגדלו בימי המכבים.','זית אחד נותן מעט מאוד שמן. כדי למלא פך צריך הרבה זיתים.','הזיתים נכתשים ואז נסחטים: שמן זית זך כתית. מוכנים לבד!'];
C.items.g_olive=function(h){var iv=inv(),k=h.userData.k,m=iv.g_olv||0;if(m&(1<<k))return;m|=1<<k;iv.g_olv=m;C.saveMe();var n=bits(m);C.toast('🫒 אספתם סל זיתים ('+n+'/3). '+OFACT[n-1]);C.sfx('pick');};
var PFACT=['בבית הבד הישן נהגו להשתמש באבן ריחיים גדולה לכתישת הזיתים ובקורה ובורג לסחיטה.','"שמן זית זך כתית למאור": כך נאמר על שמן המנורה במקדש. כתית = כתוש, לא נסחט חזק מדי.','לפי המסורת, בבית המקדש נמצא רק פך אחד של שמן טהור, ודלק שמונה ימים. לכן אנחנו אוכלים מאכלים מטוגנים בשמן.','יש ברכה מיוחדת על השמן? לא, אבל יש ברכה על ההדלקה: "להדליק נר של חנוכה".'];
var pressN=0;
C.items.g_press=function(h){var iv=inv();if(pressState.busy)return;
  if(iv.g_oil){C.toast('🫒 '+PFACT[(pressN++)%PFACT.length]);C.sfx('chat');return;}
  var n=bits(iv.g_olv||0);
  if(n<3){C.toast('בית הבד מוכן לעבודה, אבל חסרים זיתים: אספתם '+n+' מתוך 3 סלים. חפשו מתחת לעצי הזית בפרדס. 🫒');C.sfx('bad');return;}
  pressState.busy=true;pressState.t0=lastT;C.toast('האבן מתגלגלת והבורג מסתובב… הבד סוחט שמן 🫒');C.sfx('pick');
  setTimeout(function(){pressState.busy=false;pressState.t0=-1;if(reward('g_oil',50,'פך שמן זית זך כתית! 🏺 בדיוק כמו בנס חנוכה: טהור ומלא אור.'))return;},4000);};
C.items.g_well=function(h){var iv=inv();
  if(iv.g_rose){C.toast('הבאר שקטה. "ובור ריק אין בו מים" נאמר על הבור של יוסף. אצלנו יש מים, והוורדים הודו לכם. 🌹');return;}
  if(iv.g_wat){C.toast('כבר יש לכם דלי מים קרים. מישהו עדיין צמא שם בגן…');return;}
  iv.g_wat=1;C.saveMe();C.toast('🪣 משכתם דלי מים קרים ממעמקי הבאר. כבד, אבל נקי. אולי יש ערוגה שזקוקה לו?');C.sfx('pick');};
C.items.g_dry=function(h){var iv=inv();
  if(iv.g_rose){C.toast('הערוגה פורחת! הצבעים התעוררו והפרחים מסתובבים אליכם. 🌸');return;}
  if(iv.g_wat){iv.g_wat=0;reward('g_rose',40,'שפכתם את הדלי על הערוגה. הצמחים התרוממו והתמלאו צבע! 💧🌸');C.saveMe();return;}
  C.toast('הערוגה יבשה, הענפים נושרים והאדמה סדוקה. היא צמאה. מים אפשר למצוא רק איפשהו בחצר… אולי אצל מי שיש לו דלי. 💧');C.sfx('bad');};
var droneMsgs=['הרחפן מתניע את המדחפים, מרים את החבילה ועף במעגל. "משלוח סופגניות בדרך!" 🍩','בטן הרחפן מחזיקה קופסה עם שלט: "שמן חם, סופגנייה קרה". הוא לא מרוצה מההזמנה.','הרחפן עושה סיבוב ומסתכל על הגן מלמעלה. לילה נקי, ירח, ועוד קצת ענני סופגניות.'];var dmi=0;
C.items.g_drone=function(h){droneReq=true;C.toast(droneMsgs[(dmi++)%droneMsgs.length]);C.sfx('pick');};
anim(function(t){var iv=C.me&&C.me.inv||{};var ok=!!iv.g_rose;if(aliveG&&dryG){aliveG.visible=ok;dryG.visible=!ok;}});

/* ===== תוספות: צפרדעים קופצות, גזרי זהב, פרפרי לילה וחתול אסם ===== */
(function(){
  var up=new T.Group();root.add(up);
  function cnt(m){var n=0;while(m){n+=m&1;m>>=1;}return n;}
  function bump(flag,k){var iv=inv(),m=iv[flag]||0;if(m&(1<<k))return -1;m|=1<<k;iv[flag]=m;C.saveMe();return cnt(m);}
  function hasBit(flag,k){var iv=C.me&&C.me.inv||{};return !!((iv[flag]||0)&(1<<k));}
  /* א. שלוש צפרדעים על עלי הנופר באגם */
  var PX=40.8,PZ=-4.4,fm=M(0x4a9a3a,.5),fe=M(0xffe060,.4),fb=M(0xe8f0a0,.6);
  var frogs=[];
  var PADS=[[[-1.4,.2],[-.6,.9],[.3,1.0],[1.2,.3]],[[1.5,-.5],[.6,-1.1],[-.4,-1.2],[-1.2,-.7]],[[-.2,.1],[.5,.2],[.1,-.5],[-.7,-.2]]];
  for(var i=0;i<3;i++){
    var g=Gp(up,PX,.1,PZ);E(g,.09,.05,.11,fm,0,.05,0);E(g,.06,.045,.06,fm,0,.08,.08);E(g,.02,.02,.02,fe,-.035,.13,.09);E(g,.02,.02,.02,fe,.035,.13,.09);E(g,.05,.02,.04,fb,0,.035,.03);
    E(g,.03,.02,.07,fm,-.08,.02,-.07,[0,.4,0]);E(g,.03,.02,.07,fm,.08,.02,-.07,[0,-.4,0]);g.scale.setScalar(1.25);
    var h=custom('g_frog',PX,.25,PZ,.32,{k:i});frogs.push({g:g,h:h,pads:PADS[i],ph:i*1.9+.4,a:0,b:1});}
  C.items.g_frog=function(h){var k=h.userData.k,n=bump('g_frg',k);C.sfx('pick');
    if(n<0){C.toast('🐸 קוואק? לא, "ריבט". הצפרדע הזאת כבר ספורה.');return;}
    if(n<3)C.toast('🐸 מצאתם צפרדע ('+n+'/3). עוד כאלה קופצות בין עלי הנופר באגם.');else reward('g_frg_all',25,'🐸 שלוש הצפרדעים נספרו! לפי הסיפור, מכת צפרדע גדולה פעם. הערב רק נחמדה.');};
  anim(function(t){frogs.forEach(function(f,i){var cyc=2.6,u=((t+f.ph)%cyc)/cyc,n=Math.floor((t+f.ph)/cyc),p0=f.pads[n%4],p1=f.pads[(n+1)%4],hop=u<.22?u/.22:-1;
    var q=hop<0?0:hop,x=p0[0]+(p1[0]-p0[0])*(hop<0?(u>.22?1:0):q),z=p0[1]+(p1[1]-p0[1])*(hop<0?1:q);if(hop<0){x=p1[0];z=p1[1];}
    f.g.position.set(PX+x*1.2,.1+(hop<0?0:Math.sin(q*Math.PI)*.28),PZ+z*1);var dx=p1[0]-p0[0],dz=p1[1]-p0[1];f.g.rotation.y=Math.atan2(dx,dz);
    f.g.scale.y=1.25*(hop<0?1+Math.sin(t*3+i)*.03:1);f.h.position.set(f.g.position.x,.28,f.g.position.z);});});
  /* ב. גזרי זהב בערוגות הירק */
  var cm=M(0xffb020,.4,.2,{emissive:0x7a4a00}),cl=M(0x4aa83a,.7);
  var CP=[[26.0,-6.3],[27.4,-6.4],[28.6,-6.25],[26.4,-.8],[28.4,-.7]],crts=[];
  CP.forEach(function(q,i){var g=Gp(up,q[0],.2,q[1],i);var c1=Cn(g,.06,.26,cm,0,.08,0,8,[PI,0,0]);Cn(g,.018,.2,cl,.03,.28,0,5,[0,0,-.4]);Cn(g,.018,.22,cl,-.03,.28,0,5,[0,0,.4]);Cn(g,.018,.2,cl,0,.28,.03,5,[.4,0,0]);
    glowSpr({g:g},0,.2,0,.5,0xffd060,.55);var h=custom('g_carrot',q[0],.35,q[1],.34,{k:i});crts.push({g:g,h:h});});
  C.items.g_carrot=function(h){var k=h.userData.k,n=bump('g_crt',k);if(n<0)return;C.sfx('pick');
    if(n<5)C.toast('🥕 עקרתם גזר זהוב ('+n+'/5). הוא נוצץ כמו מטבע חנוכה!');else reward('g_crt_all',30,'🥕 חמשת גזרי הזהב בסל! הגנן יתקשר לבדוק שהם לא גנובים.');};
  anim(function(t){crts.forEach(function(c,i){var got=hasBit('g_crt',i);c.g.visible=!got;c.h.userData.off=got;if(got)c.h.visible=false;else c.g.rotation.y=i+Math.sin(t*1.5+i)*.2;});});
  /* ג. פרפרי לילה זוהרים בגן הוורדים */
  var bfs=[],BC=[0xffc0e0,0xc0e0ff,0xfff0a0,0xd8c0ff,0xa0ffd8,0xffb090],BF=['הפרפר הזה מרפרף: בלילה פרפרים מתנהלים לפי הירח.','פרפר לילה 🦋 נמשך לנרות. תתרחקו מהחנוכייה!','הגוף שלו שוקל פחות ממטבע, והוא עדיין מצליח לעקוף אתכם.'];
  for(i=0;i<6;i++){var bg=Gp(up,18.5,1.4,-4.6),wm=new T.MeshBasicMaterial({color:BC[i],side:T.DoubleSide,transparent:true,opacity:.85,depthWrite:false});
    var wl=Gp(bg,0,0,0),wr=Gp(bg,0,0,0);var pl1=new T.Mesh(new T.CircleGeometry(.11,8),wm);pl1.position.x=-.1;pl1.rotation.x=-PI/2;wl.add(pl1);var pl2=new T.Mesh(new T.CircleGeometry(.11,8),wm);pl2.position.x=.1;pl2.rotation.x=-PI/2;wr.add(pl2);
    E(bg,.012,.012,.07,mBlack,0,0,0);var hh=custom('g_bfly',18.5,1.4,-4.6,.3,{});bfs.push({g:bg,wl:wl,wr:wr,h:hh,p:i*1.05,sp:.22+i*.03});}
  var bfn=0;C.items.g_bfly=function(h){C.toast(BF[(bfn++)%BF.length]);C.sfx('chat');};
  anim(function(t){bfs.forEach(function(b,i){var a=t*b.sp+b.p,x=18.5+Math.sin(a*1.3)*4.6,z=-4.6+Math.sin(a*.9+1)*3.3,y=1.1+Math.sin(a*2.1)*.5+.3;b.g.position.set(x,y,z);b.g.rotation.y=Math.atan2(Math.cos(a*1.3)*1.3*4.6,Math.cos(a*.9+1)*.9*3.3);
    var fl=Math.sin(t*14+i*2)*.9;b.wl.rotation.z=fl;b.wr.rotation.z=-fl;b.h.position.set(x,y,z);});});
  /* ד. חתול האסם על בייל החציר */
  var cat=C.putAnimal('cat',26.7,18.7,2.2,1.0);root.add(cat.g);cat.g.position.set(26.7,1.1,18.7);
  var ch=custom('g_cat',26.7,1.5,18.7,.55,{});
  var cn=0,CM=['חתול האסם 🐈 מקשקש בזנב. הוא תפס כבר 17 עכברים וכתב על זה ספר, בלי לפרסם.','"פררר". הוא מחכה שמישהו יתן לו חלב. בחנוכה אפשר גם לבנת גבינה.','החתול עוצם עין אחת: הוא רואה מי מסתכל על העכברים. אל תפריעו לו!'];
  C.items.g_cat=function(h){C.toast(CM[(cn++)%CM.length]);C.sfx('chat');};
  anim(function(t){cat.tail.rotation.y=Math.sin(t*2.2)*.6;cat.tail.rotation.x=Math.sin(t*1.1)*.15;cat.g.scale.y=1.5*(1+Math.sin(t*1.8)*.025);});
})();
/* ===== תוספות ריצה: 8 שיפורים בגן ===== */
(function(){
function feat(id){(C.feats=C.feats||[]).push('garden:'+id);}
function say(a){return a[Math.floor(Math.random()*a.length)];}
/* 1. חצר הכניסה: חנוכיית אבן שמדליקים בלחיצה */
(function(){var r=mkR('g_court'),X=23.2,Z=10.4,g=Gp(r.g,X,0,Z,PI/2);
  Bx(g,.9,.18,.5,mStoneD,0,.09,0);Cy(g,.12,.18,.9,mStone,0,.63,0,8);Bx(g,1.5,.1,.2,mStone,0,1.13,0);
  var fl=[];for(var i=0;i<9;i++){var cx=-.68+i*.17;Cy(g,.025,.025,i===4?.2:.14,mWhite,cx,1.23+(i===4?.05:0),0,6);
    var f=glowSpr(r,X,1.42+(i===4?.07:0),Z,.3,0xffb040,.95);f.visible=false;fl.push(f);}
  /* תיקון: מיקום הלהבות בעולם לפי סיבוב PI */
  fl.forEach(function(f,i){f.position.z=Z-(-.68+i*.17);});
  block(X-.3,Z-.8,X+.3,Z+.8);
  /* שמש באמצע (אינדקס 4) דולקת מיד כשיש נר; יתר הנרות לפי מספר */
  function vis(n){fl.forEach(function(f,i){var k=i<4?i:i-1; f.visible=(i===4)?n>0:(k<n);});}
  var iv0=inv();vis(Math.min(8,iv0.g_hk||0));
  C.items.g_hanuk=function(){var iv=inv(),n=iv.g_hk||0;
    if(n>=8){C.toast('🕎 כל שמונת הנרות דולקים והשמש (השמש) שבאמצע: "נר איש וביתו". חג אורים שמח!');C.sfx('ok');return;}
    n++;iv.g_hk=n;C.saveMe();vis(n);C.sfx('pick');
    if(n===8){reward('g_hk8',20,'הדלקתם את כל שמונת הנרות בחנוכיית האבן! 🕎');}
    else C.toast('🕎 נר '+n+' דולק. '+(n===1?'מדליקים מימין לשמאל, והנר החדש תמיד משמאל.':'עוד '+(8-n)+' נרות לחצר מלאה באור.'));};
  custom('g_hanuk',X,1.2,Z,1.1);
  anim(function(t){for(var i=0;i<9;i++){var f=fl[i];if(f.visible){var q=.3+Math.sin(t*9+i*1.7)*.04;f.scale.set(q,q*1.2,1);}}});
  feat('court-hanukkiah');})();
/* 2. חצר: ציפור שוחה באמבט ציפורים */
(function(){var r=mkR('g_court'),X=13.7,Z=11.2,g=Gp(r.g,X,0,Z);
  Cy(g,.2,.28,.12,mStone,0,.06,0,10);Cy(g,.09,.12,.7,mStone,0,.45,0,8);Cy(g,.4,.18,.12,mStone,0,.86,0,14);Disc(g,.34,mWater,0,.93,0,16,1);
  E(g,.07,.06,.09,M(0x4a6aa0,.8),.05,.99,0);E(g,.04,.04,.04,M(0xe0a040,.8),.05,1.05,-.07);Cn(g,.02,.06,M(0xf0c040,.6),.05,1.05,-.11,5,[-PI/2,0,0]);
  block(X-.5,Z-.5,X+.5,Z+.5);
  C.DECOYS.push({p:[X,1,Z],m:['🐦 הדרור מצייץ ומשפריץ מים. הוא מתרחץ לפני שינה.','אמבט הציפורים מלא מי גשם. אל תפריעו לדרור!','בעונת החורף הציפורים צמאות גם כשקר. מישהו דאג להן למים.']});
  var h=C.mkHit('decoy',X,1,Z,.8);h.userData.di=C.DECOYS.length-1;h.visible=false;hits.push(h);feat('court-birdbath');})();
/* 3. גן הוורדים: קיפוד מתחת לשיח */
(function(){var r=mkR('g_rose'),X=18.3,Z=-8.6,g=Gp(r.g,X,0,Z,.5),br=M(0x6a4a30,.95),sp=M(0x3a2a1c,.95);
  E(g,.22,.14,.15,br,0,.15,0);E(g,.08,.07,.07,M(0xc8a47a,.9),.24,.1,0);E(g,.015,.015,.015,mBlack,.3,.12,.03);E(g,.015,.015,.015,mBlack,.3,.12,-.03);
  for(var i=0;i<16;i++){var a=i*.62,rr=.12+.06*((i*7)%3)/2;Cn(g,.018,.13,sp,-.04+Math.cos(a)*.14,.19+Math.sin(a*1.3)*.07,Math.sin(a)*.1,4,[Math.sin(a)*.8,0,-Math.cos(a)*.8]);}
  Cy(g,.07,.07,.02,M(0xe8e8e0,.5),.5,.01,.2,10);
  block(X-.5,Z-.4,X+.7,Z+.4);
  var n=0;C.items.g_hedge=function(){var m=['🦔 הקיפוד התגלגל לכדור קוצני. "אני מנומס, פשוט לא חברותי בשעה כזאת".','🦔 הוא לוגם חלב מהצלוחית. קיפודים אמנם לא אמורים לשתות חלב, אבל מי מספר?','🦔 קוצים, אף קטן ועיניים סקרניות. הוא שומר על הוורדים מפני חלזונות.'];C.toast(m[(n++)%3]);C.sfx('chat');};
  custom('g_hedge',X,.3,Z,.9);feat('rose-hedgehog');})();
/* 4. גינת הירק: קומפוסטר ועגלת יד */
(function(){var r=mkR('g_veg'),X=30,Z=-8.1,g=Gp(r.g,X,0,Z,.1);
  for(var i=0;i<3;i++){Bx(g,1.2,.05,.08,mWoodL,0,.2+i*.2,.55);Bx(g,1.2,.05,.08,mWoodL,0,.2+i*.2,-.55);Bx(g,.08,.05,1.1,mWoodL,.6,.2+i*.2,0);Bx(g,.08,.05,1.1,mWoodL,-.6,.2+i*.2,0);}
  Bx(g,1.1,.05,1,mSoil,0,.62,0);for(i=0;i<8;i++)E(g,.12,.07,.12,pick([mDark,mWoodD,M(0x4a5a22,.9)]),R(-.4,.4),.68,R(-.4,.4));
  var w=Gp(r.g,X+.2,0,Z+1.4,1.3);Bx(w,.7,.05,.5,mWoodD,0,.45,0);Bx(w,.7,.3,.04,mWoodD,0,.6,.25);Bx(w,.7,.3,.04,mWoodD,0,.6,-.25);Cy(w,.18,.18,.04,mIron,0,.2,0,10,[0,0,PI/2]);
  Bx(w,.9,.03,.04,mWoodL,-.8,.55,.18);Bx(w,.9,.03,.04,mWoodL,-.8,.55,-.18);
  block(X-.8,Z-.8,X+.8,Z+.8);block(X-.5,Z+.9,X+.9,Z+1.9);
  C.DECOYS.push({p:[X,.7,Z],m:['🍂 קומפוסטר. פסולת מטבח של חודש הופכת לאדמה זהובה. ריח של אדמה, לא של קלחי תירס.','בתוך הקומפוסט תולעים עסוקות. הן מייצרות אדמה טובה לגזר של השנה הבאה.']});
  var h=C.mkHit('decoy',X,.8,Z,1);h.userData.di=C.DECOYS.length-1;h.visible=false;hits.push(h);feat('veg-compost');})();
/* 5. האגם: צפרדע על עלה מים שמקרקרת */
(function(){var r=mkR('g_pond'),X=38.6,Z=-1.3,g=Gp(r.g,X,.04,Z);
  Cy(g,.3,.3,.02,M(0x3f8a3a,.7),0,0,0,14);E(g,.1,.07,.13,M(0x4a9a30,.7),0,.09,0);E(g,.05,.04,.05,M(0x4a9a30,.7),-.05,.15,-.08);E(g,.05,.04,.05,M(0x4a9a30,.7),.05,.15,-.08);
  E(g,.02,.02,.02,mBlack,-.05,.18,-.1);E(g,.02,.02,.02,mBlack,.05,.18,-.1);
  g.userData.keep=true;custom('g_frogsolo',X,.25,Z,.8);
  var n=0;C.items.g_frogsolo=function(){var m=['🐸 קרררר! הצפרדע קפצה ושוב ישבה על העלה. היא הכריזה: "חג שמח".','🐸 ריבט… ריבט… שמונה לילות והיא עדיין מתלוננת על הקור.','🐸 הצפרדע מביטה בכם בעין אחת ולא זזה. כנראה יודעת משהו.'];C.toast(m[(n++)%3]);C.sfx('chat');g.position.y=.3;setTimeout(function(){g.position.y=.04;},220);};
  feat('pond-frog');})();
/* 6. הפרדס: כוורת ודבורים מזמזמות */
(function(){var r=mkR('g_orchard'),X=26.4,Z=13.2,g=Gp(r.g,X,0,Z,-.3);
  [[-.3,.0],[.3,.0]].forEach(function(o){Bx(g,.07,.45,.07,mWoodD,o[0],.22,-.25);Bx(g,.07,.45,.07,mWoodD,o[0],.22,.25);});
  for(var i=0;i<3;i++)Bx(g,.7,.22,.55,i%2?mWoodL:M(0xe8d890,.8),0,.56+i*.22,0);Bx(g,.8,.06,.65,mWhite,0,1.25,0);Bx(g,.5,.015,.04,mBlack,0,.46,.29);
  block(X-.6,Z-.5,X+.6,Z+.5);
  var bees=new T.Points(new T.BufferGeometry(),new T.PointsMaterial({color:0xffd23a,size:.06,sizeAttenuation:true}));var bp=new Float32Array(18);bees.geometry.setAttribute('position',new T.BufferAttribute(bp,3));bees.frustumCulled=false;bees.userData.keep=true;r.g.add(bees);
  anim(function(t){for(var i=0;i<6;i++){var a=t*(1.3+i*.17)+i*1.9;bp[i*3]=X+Math.cos(a)*(.5+.12*i);bp[i*3+1]=1.0+Math.sin(a*2.1+i)*.3;bp[i*3+2]=Z+Math.sin(a*1.3)*(.5+.1*i);}bees.geometry.attributes.position.needsUpdate=true;});
  C.DECOYS.push({p:[X,.9,Z],m:['🐝 זזזז… הדבורים בכוורת עובדות גם בלילה. הדבש שלהן מתוק כמו סופגניה.','כוורת עץ עם שלוש קומות. בחנוכה מטבלים תפוח בדבש. אנחנו נשארים רחוק כדי לא לעקוץ.']});
  var h=C.mkHit('decoy',X,.9,Z,1);h.userData.di=C.DECOYS.length-1;h.visible=false;hits.push(h);feat('orchard-beehive');})();
/* 7. החממה: חידת שלושת העציצים (תואמים את החרוזים שעל השלט) */
(function(){var r=mkR('g_green'),Z=33.0,xs=[15.2,16.2,17.2],cols=[0xff4a4a,0xffd23a,0xffffff,0xc860ff],names=['אדום','צהוב','לבן','סגול'],state=[3,3,3],want=[0,1,2];
  var bench0=Gp(r.g,16.2,0,Z);Bx(bench0,2.4,.08,.6,mWoodL,0,.62,0);Bx(bench0,.08,.6,.5,mWoodD,-1.1,.3,0);Bx(bench0,.08,.6,.5,mWoodD,1.1,.3,0);
  [-.7,.7].forEach(function(dx){Bx(bench0,.07,1.58,.07,mWoodD,dx,1.41,.34);});
  sign(r,16.2,1.9,Z+.3,PI,1.6,.6,'שלושה עציצים מחכים:\nהדום קודם, מזהב מתקדם,\nושלג בסוף.','#3a2a14','#ffe9b0');
  block(14.9,Z-.4,17.5,Z+.4);
  var fm=[];xs.forEach(function(x,i){var g=Gp(r.g,x,.66,Z);Cy(g,.14,.1,.2,M(0xa5522e,.8),0,.1,0,10);E(g,.1,.07,.1,M(0x3e7a2c,.9),0,.25,0);var f=new T.Mesh(G_SPH,new T.MeshStandardMaterial({color:cols[3],roughness:.6,emissive:0x181818}));f.scale.set(.1,.07,.1);f.position.set(0,.33,0);g.add(f);f.userData.keep=true;fm.push(f);
    custom('g_gpot',x,1.0,Z,.5,{k:i});});
  C.items.g_gpot=function(h){var iv=inv(),k=h.userData.k;if(iv.g_pots){C.toast('העציצים פורחים בסדר הנכון. הגננית מרוצה! 🌺');return;}
    state[k]=(state[k]+1)%4;fm[k].material.color.setHex(cols[state[k]]);C.sfx('pick');C.toast('עציץ '+(k+1)+': פרח '+names[state[k]]+'.');
    if(state[0]===0&&state[1]===1&&state[2]===2){reward('g_pots',30,'הצבעים בסדר הנכון! הגננית מחייכת מאחורי הזכוכית. 🌺');}};
  feat('green-pots-puzzle');})();
/* 8. האורווה: חתול ישן על חבילת חציר */
(function(){var r=mkR('g_stable'),X=26.9,Z=29.8,g=Gp(r.g,X,0,Z-.1,.6);
  Bx(g,1.2,.45,.6,mHay,-.1,.22,0,0,.6);var ct=M(0xc08a4a,.9);E(g,.2,.1,.13,ct,-.1,.5,0);E(g,.09,.08,.08,ct,.1,.52,0);E(g,.04,.05,.02,ct,.13,.6,.04);E(g,.04,.05,.02,ct,.13,.6,-.04);
  var tl=Cy(g,.02,.03,.3,ct,-.35,.48,.1,6,[0,0,PI/2]);
  block(X-.8,Z-.6,X+.7,Z+.6);
  g.userData.keep=true;
  var n=0;C.items.g_cat=function(){var m=['😺 מרר… החתול פתח עין אחת, נאנח וחזר לישון. הוא שומר על האורווה, ברצינות.','😺 פררררר… אל תעירו אותו! הוא עבד קשה על העכברים.','😺 נשמעים גרגורים עמוקים. החתול מתהפך על הצד ולא מתעניין בכלל.'];C.toast(m[(n++)%3]);C.sfx('chat');};
  custom('g_cat',X-.1,.7,Z,.8);
  anim(function(t){g.scale.y=1+Math.sin(t*1.6)*.015;});
  feat('stable-sleeping-cat');})();
/* ===== ריצה: 6 תוספות גן (פנסי זיכרון, חלזונות, עורב, דיג, ינשוף, הטלת פרסה) ===== */
(function(){
C.feat=C.feat||{};
var gt=0;anim(function(t){gt=t;});
function cntBits(m){var n=0;while(m){n+=m&1;m>>=1;}return n;}
function hasB(f,k){var iv=C.me&&C.me.inv||{};return !!((iv[f]||0)&(1<<k));}
/* 1. חצר הכניסה: משחק זיכרון פנסי החצר (4 צבעים, 4 סבבים) */
(function(){var r=mkR('g_court'),X=15.4,Z=9.7,g=Gp(r.g,X,0,Z,PI/2);
  Bx(g,2.3,.3,.6,mStoneD,0,.15,0);Bx(g,2.5,.08,.75,mStone,0,.34,0);
  var cols=[0xff4a4a,0x4ab0ff,0x6aff6a,0xffd23a],lan=[];
  for(var i=0;i<4;i++){var lx=-.75+i*.5,lg=Gp(g,lx,.38,0);Cy(lg,.12,.14,.05,mIron,0,.025,0,8);Cy(lg,.02,.02,.4,mIron,0,.25,0,5);
    var bm=new T.MeshBasicMaterial({color:cols[i]});bm.color.multiplyScalar(.28);var bb=new T.Mesh(new T.BoxGeometry(.2,.26,.2),bm);bb.position.set(0,.55,0);bb.userData.keep=true;lg.add(bb);
    Cn(lg,.17,.12,mIron,0,.74,0,4);lan.push({m:bm,c:cols[i]});}
  sign(r,X+.45,1.42,Z,PI/2,1.35,.26,'פנסי הזיכרון: חזרו על הסדר','#14223f','#ffe9b0','#d8a64a');Cy(r.g,.03,.03,1.2,mWoodD,X+.4,.8,Z+.6,5);Cy(r.g,.03,.03,1.2,mWoodD,X+.4,.8,Z-.6,5);
  block(X-.5,Z-1.3,X+.9,Z+1.3);
  var seq=[],pos=0,state=0,round=0,tms=[];/* 0 מנוחה, 1 הצגה, 2 קלט */
  function lit(k,on){var q=lan[k];q.m.color.setHex(q.c);if(!on)q.m.color.multiplyScalar(.28);}
  function flash(k,ms){lit(k,true);C.sfx('chat');tms.push(setTimeout(function(){lit(k,false);},ms));}
  function show(){state=1;pos=0;var n=round+1;C.toast('🏮 צפו בסדר… ('+n+' מתוך 4)');
    for(var i=0;i<n;i++)(function(i){tms.push(setTimeout(function(){flash(seq[i],420);},700+i*650));})(i);
    tms.push(setTimeout(function(){state=2;pos=0;},700+n*650));}
  C.items.g_lant=function(h){var iv=inv(),k=h.userData.k;
    if(iv.g_lantern){flash(k,260);return;}
    if(state===0){seq=[];for(var i=0;i<4;i++)seq.push(Math.floor(Math.random()*4));round=0;show();return;}
    if(state===1)return;
    flash(k,260);
    if(k!==seq[pos]){state=0;C.sfx('bad');C.toast('🏮 טעות. הפנסים כבו. לחצו על פנס כדי להתחיל מחדש.');return;}
    pos++;if(pos>round){round++;if(round>=4){state=0;reward('g_lantern',30,'🏮 זיכרון מושלם! כל ארבעת הפנסים נדלקו בסדר הנכון.');}else{state=1;tms.push(setTimeout(show,600));}}};
  for(i=0;i<4;i++)custom('g_lant',X,.9,Z+.75-i*.5,.26,{k:i});
  C.feat['garden_lanterns']='g_court';feat('court-lanterns');})();
/* 2. גן הוורדים: ארבעה חלזונות מזוהרים על אבנים */
(function(){var r=mkR('g_rose'),SP=[[17.4,-8.9],[19.3,-8.8],[19.9,-2.8],[21.8,-3.0]],sn=[],sm=M(0xd8c8a0,.6),sh=M(0xc86a3a,.5,0,{emissive:0x3a1a08});
  SP.forEach(function(q,i){var g=Gp(r.g,q[0],0,q[1],i*1.7);Cy(g,.3,.34,.1,mStone,0,.05,0,9);var sg=Gp(g,0,.1,0);sg.userData.keep=true;
    E(sg,.16,.04,.05,sm,0,.04,0);E(sg,.07,.07,.05,sh,-.03,.1,0);E(sg,.012,.05,.012,sm,.13,.09,.02);E(sg,.012,.05,.012,sm,.13,.09,-.02);
    glowSpr({g:sg},0,.14,0,.45,0xffc890,.5);var h=custom('g_snail',q[0],.3,q[1],.36,{k:i});sn.push({g:sg,h:h,r:g,x:q[0],z:q[1],a:i*1.7});});
  var MS=['חילזון 🐌 מתקדם בגאון: חצי מטר בשעה. "אני לא ממהר, אני מתכנן."','הבית של החלזון הוא גם מחסנו וגם מיטתו. כל אחד שלנו היה רוצה כזה בחנוכה.'];
  C.items.g_snail=function(h){var k=h.userData.k,iv=inv(),m=iv.g_snl||0;if(m&(1<<k))return;m|=1<<k;iv.g_snl=m;C.saveMe();var n=cntBits(m);C.sfx('pick');
    if(n<4)C.toast('🐌 אספתם חילזון ('+n+'/4). '+MS[n%2]);else reward('g_snl_all',25,'🐌 ארבעת החלזונות נאספו! הוורדים נושמים לרווחה.');};
  anim(function(t){sn.forEach(function(s,i){var got=hasB('g_snl',i);s.g.visible=!got;s.h.userData.off=got;if(got){s.h.visible=false;return;}s.g.position.x=Math.sin(t*.3+s.a)*.12;s.g.rotation.y=Math.cos(t*.3+s.a)>0?0:PI;s.g.children[1].rotation.z=Math.sin(t*2+i)*.05;});});
  C.feat['garden_snails']='g_rose';feat('rose-snails');})();
/* 3. גינת הירק: עורב על עמוד גדר */
(function(){var r=mkR('g_veg'),X=33.2,Z=-3.6,g=Gp(r.g,X,0,Z,-.4);
  Cy(g,.07,.09,1.5,mWoodD,0,.75,0,7);Bx(g,.22,.05,.22,mWoodD,0,1.52,0);
  var bg=Gp(g,0,1.55,0);bg.userData.keep=true;var bm=M(0x15151c,.45,.2);var hd=Gp(bg,.1,.2,0);
  E(bg,.1,.08,.17,bm,0,.1,0,[.3,0,0]);E(bg,.04,.05,.13,bm,0,.08,-.2,[.2,0,0]);E(hd,.05,.05,.05,bm,0,0,0);Cn(hd,.025,.1,M(0x30303a,.5),.07,-.01,0,5,[0,0,-PI/2]);E(hd,.012,.012,.012,B(0xffe060),.03,.02,.035);E(hd,.012,.012,.012,B(0xffe060),.03,.02,-.035);
  block(X-.3,Z-.3,X+.3,Z+.3);
  var MS=['🐦‍⬛ "קאאא!" העורב מביט בדחליל בזלזול: "אתה לא מפחיד אף אחד."','🐦‍⬛ העורב חושב שהגזר הזהוב שייך לו. הוא כבר רשם אותו בפנקס.','🐦‍⬛ "קרא-קרא". בעברית של העורבים: "חג שמח, תנו אגוזים".'],n=0,ct=-9;
  C.items.g_crow=function(){C.toast(MS[(n++)%3]);C.sfx('bad');ct=gt;};
  custom('g_crow',X,1.7,Z,.55);
  anim(function(t){var fl=t-ct<.5;hd.rotation.y=fl?Math.sin((t-ct)*30)*.3:Math.sin(t*.7)*.9;bg.position.y=1.55+(fl?Math.abs(Math.sin((t-ct)*14))*.04:0);});
  C.feat['garden_crow']='g_veg';feat('veg-crow');})();
/* 4. האגם: דיג מהמזח - לוחצים על הצף ברגע שהוא טובל */
(function(){var r=mkR('g_pond'),RX=39.0,RZ=-5.3,BX=39.7,BZ=-6.2,g=Gp(r.g,0,0,0);
  Cy(g,.012,.02,1.7,mWoodL,RX,.95,RZ,5,[-.9,0,.15]);Bx(g,.06,.05,.1,mIron,RX,.28,RZ+.05);
  var tx=RX+.1,ty=1.67,tz=RZ-.7;var dx=BX-tx,dy=.13-ty,dz=BZ-tz,len=Math.sqrt(dx*dx+dy*dy+dz*dz);
  var ln=new T.Mesh(new T.CylinderGeometry(.004,.004,len,3),B(0xeeeeee));ln.position.set(tx+dx/2,ty+dy/2,tz+dz/2);ln.lookAt(BX,.13,BZ);ln.rotateX(PI/2);g.add(ln);
  var bo=Gp(r.g,BX,.1,BZ);bo.userData.keep=true;Cy(bo,.0,.04,.06,B(0xffffff),0,.03,0,8);Cy(bo,.04,.0,.06,B(0xe03030),0,-.01,0,8);
  var rip=new T.Mesh(new T.RingGeometry(.1,.13,16),new T.MeshBasicMaterial({color:0xcfe8ff,transparent:true,opacity:.0,depthWrite:false,side:T.DoubleSide}));rip.rotation.x=-PI/2;rip.position.set(BX,.095,BZ);rip.userData.keep=true;r.g.add(rip);
  var CY=7;function bite(t){var u=t%CY;return u>4.6&&u<5.9;}
  var CATCH=['🐟 דג כסוף קפץ מהמים! שחררתם אותו אחרי תמונה.','🐟 קרפיון שמן! לפני חג, כל הדגים מסתתרים.','🐠 דג זהוב: אולי הוא אחד מהקוסמים של הברווזים.'],NOT=['🎣 עוד שקט. הצף לא זז. חכו שהוא יטבול.','🎣 מוקדם מדי! הדג רק בדק את הפיתיון.','🎣 הצף יושב רגוע. סבלנות, דייג.'],nn=0,fails=0;
  C.items.g_fish=function(){var iv=inv(),n=iv.g_fsh||0;if(bite(gt)&&n<3){n++;iv.g_fsh=n;C.saveMe();C.sfx('pick');
      if(n<3)C.toast(CATCH[n-1]+' ('+n+'/3)');else reward('g_fsh_all',30,'🎣 שלושה דגים עלו! הדייג המקצועי של האגם. 🐟');}
    else if(n>=3){C.toast('🎣 כבר דייגתם מספיק. הדגים סוף סוף יכולים לישון.');}
    else{C.sfx('bad');C.toast(NOT[(fails++)%3]);}};
  custom('g_fish',BX,.3,BZ,.5);
  anim(function(t){var b=bite(t);var dip=b?-.05-Math.abs(Math.sin(t*9))*.04:Math.sin(t*1.4)*.008;bo.position.y=.1+dip;rip.material.opacity=b?.5:0;var s=1+((t*2)%1)*1.5;rip.scale.set(s,s,s);});
  C.feat['garden_fishing']='g_pond';feat('pond-fishing');})();
/* 5. הפרדס: ינשוף על גדם עץ */
(function(){var r=mkR('g_orchard'),X=27.8,Z=3.0,g=Gp(r.g,X,0,Z,-.6);
  Cy(g,.3,.38,.9,mWoodD,0,.45,0,9);Cy(g,.3,.3,.04,M(0xb89868,.8),0,.91,0,9);Cy(g,.04,.05,.5,mWoodD,.28,.75,0,5,[0,0,.9]);
  var ow=Gp(g,0,.93,0);ow.userData.keep=true;var ob=M(0x7a5a38,.9),ol=M(0xd8c8a0,.9);
  E(ow,.13,.2,.11,ob,0,.2,0);E(ow,.09,.12,.02,ol,0,.18,.09);var hd=Gp(ow,0,.4,0);E(hd,.12,.1,.1,ob,0,0,0);E(hd,.03,.05,.02,ob,-.08,.1,0,[0,0,.4]);E(hd,.03,.05,.02,ob,.08,.1,0,[0,0,-.4]);
  var ey=[-.05,.05].map(function(x){return E(hd,.04,.04,.02,B(0xffc830),x,.02,.085);});E(hd,.01,.02,.01,mBlack,0,-.02,.1);ey.forEach(function(e){e.userData.keep=true;});
  block(X-.5,Z-.5,X+.5,Z+.5);
  var MS=['🦉 "הוּ-הוּ". הינשוף מסובב את הראש כמעט עד הסוף ומביט בכם בעין צהובה.','🦉 הוא ער כל הלילה, כמו חברי הצוות בלילה האחרון של חנוכה.','🦉 "מי? מי?" שואל הינשוף. "מי הדליק את הנר השביעי?"'],n=0,ht=-9;
  C.items.g_owl=function(){C.toast(MS[(n++)%3]);C.sfx('chat');setTimeout(function(){C.sfx('chat');},280);ht=gt;};
  custom('g_owl',X,1.3,Z,.6);
  anim(function(t){var q=t-ht<1.2,ph=(t*.35)%6.3;hd.rotation.y=q?Math.sin((t-ht)*5)*1.6:Math.sin(ph)*.9;var bl=(t%4.3)<.12;ey.forEach(function(e){e.scale.y=bl?.004:.04;});ow.scale.y=1+Math.sin(t*1.5)*.02;});
  C.feat['garden_owl']='g_orchard';feat('orchard-owl');})();
/* 6. האורווה: משחק הטלת פרסה - לוחצים כשהטבעת מתאימה לכלונס */
(function(){var r=mkR('g_stable'),X=31.8,Z=16.5,g=Gp(r.g,X,0,Z);
  Bx(g,2.6,.12,.9,mWoodL,0,.06,0);Cy(g,.04,.05,1.0,B(0xe8e8f0),0,.62,0,6);Cy(g,.07,.07,.04,mIron,0,.12,0,8);
  Bx(g,.08,2.2,.08,mWoodD,-1.1,1.1,-.5);Bx(g,.08,2.2,.08,mWoodD,1.1,1.1,-.5);Bx(g,2.4,.08,.08,mWoodD,0,2.2,-.5);
  var rg=Gp(g,0,1.55,.1);rg.userData.keep=true;var hm=new T.Mesh(new T.TorusGeometry(.17,.035,6,14,5.2),B(0xe6e0c8));hm.rotation.z=PI/2+.9;rg.add(hm);Cy(g,.004,.004,.65,mIron,0,1.88,-.2,3);
  sign(r,X,2.38,Z-.45,0,2.3,.3,'הטילו פרסה על הכלונס (3 פעמים)','#3a2a14','#ffe9b0');
  block(X-1.4,Z-.7,X+1.4,Z+.6);
  var W=.85,hit=custom('g_shoe',X,1.4,Z+.1,.6),HIT=['🧲 בול! הפרסה נצמדה לכלונס.','🧲 קלעתם! הסוסים מוחאים כפיים בפרסות.','🧲 שלישית! הפרסה הנוצצת בדיוק במקום.'],MISS=['הטבעת עברה ליד. נסו שוב ברגע שהיא מול הכלונס.','כמעט! חכו שהפרסה תתיישר מול הכלונס.','הפרסה פספסה. הסוס צוחק מאחור.'],mi=0;
  C.items.g_shoe=function(){var iv=inv(),n=iv.g_shoe||0,off=Math.sin(gt*1.9)*W;
    if(n>=3){C.toast('🧲 שלוש פרסות על הכלונס. אלוף האורווה!');C.sfx('chat');return;}
    if(Math.abs(off)<.22){n++;iv.g_shoe=n;C.saveMe();C.sfx('pick');if(n<3)C.toast(HIT[n-1]+' ('+n+'/3)');else reward('g_shoe_all',30,'🧲 שלוש פרסות הוטלו בהצלחה! 🐴 האורווה בהלם.');}
    else{C.sfx('bad');C.toast('🧲 '+MISS[(mi++)%3]);}};
  anim(function(t){var o=Math.sin(t*1.9)*W;rg.position.x=o;rg.rotation.z=o*.25;hit.position.x=X+o;});
  C.feat['garden_horseshoe']='g_stable';feat('stable-horseshoe');})();
})();
['g_court','g_rose','g_veg','g_pond','g_orchard','g_green','g_stable'].forEach(function(id){mergeLocal(rooms[id].g);});
/* ===== תוספות ריצה 8: שפירית, שלטי ערוגות, פרפרים וחתול האסם ===== */
(function(){
  var gp=new T.Group();root.add(gp);
  /* שלטי ערוגות בגינת הירק: אטלס אחד, מעבר אחד */
  var names=['כרוב וגזר','עגבניות','דלעות','חמניות'];
  var lt=C.canvasTex(1024,128,function(c,w,h){c.fillStyle='#d9c08a';c.fillRect(0,0,w,h);c.textAlign='center';c.textBaseline='middle';c.fillStyle='#3a2410';c.font='bold 52px Arial';
    names.forEach(function(n,i){c.fillText(n,i*256+128,66);c.strokeStyle='rgba(60,36,16,.5)';c.lineWidth=4;c.strokeRect(i*256+4,6,248,116);});});
  var lm=new T.MeshBasicMaterial({map:lt,side:T.DoubleSide});
  [[27.4,-5.86,0],[32.6,-5.86,1],[27.4,-3.74,2],[32.6,-3.74,3]].forEach(function(q){
    var ge=new T.PlaneGeometry(.62,.14),u=ge.attributes.uv;for(var i=0;i<u.count;i++)u.setX(i,q[2]*.25+u.getX(i)*.25);
    var m=new T.Mesh(ge,lm);m.position.set(q[0],.36,q[1]);m.rotation.y=q[1]<-5?0:PI;m.rotation.x=-.18;gp.add(m);
    Bx(gp,.04,.36,.03,mWoodL,q[0]-.22,.18,q[1]);Bx(gp,.04,.36,.03,mWoodL,q[0]+.22,.18,q[1]);});
  mergeLocal(gp);
  /* שפירית: שתיים מעל האגם */
  function dragon(col,ph,rx,rz,y0){
    var g=Gp(root,0,0,0),mb=M(col,.5);E(g,.012,.012,.07,mb,0,0,0);E(g,.016,.016,.016,M(0x1a3a2a,.5),0,0,.075);
    var wm=new T.MeshBasicMaterial({color:0xcfe8f4,transparent:true,opacity:.55,side:T.DoubleSide,depthWrite:false}),wg=new T.PlaneGeometry(.1,.025),ws=[];
    [-1,1].forEach(function(sd){[.02,-.01].forEach(function(zz){var pv=new T.Group();pv.position.set(0,.01,zz);g.add(pv);var w=new T.Mesh(wg,wm);w.position.x=sd*.05;w.rotation.x=-PI/2;pv.add(w);ws.push([pv,sd]);});});
    anim(function(t){var a=t*.7+ph,x=40.8+Math.cos(a)*rx,z=-4.4+Math.sin(a*1.3)*rz,y=y0+Math.sin(t*2.1+ph)*.12;g.position.set(x,y,z);g.rotation.y=Math.atan2(-Math.sin(a)*rx*.7,Math.cos(a*1.3)*rz*1.3*1.3)+PI;
      var f=Math.sin(t*60)*.55;for(var i=0;i<ws.length;i++)ws[i][0].rotation.z=ws[i][1]*f;});
    return g;}
  var d1=dragon(0x2a7ad8,0,1.9,1.5,.62),d2=dragon(0xd83a2a,2.6,1.2,1.0,.85);
  var dh=decoy(null,40.8,.7,-4.4,.5,['שפירית 🪰 כחולה מרחפת מעל המים. היא טסה מהר יותר ממי שמחפש את הסופגנייה האחרונה.','השפירית עפה לאחור, לצדדים ולמעלה. אף חנוכייה לא יודעת לעשות את זה.','"כנפיים שקופות כמו חלון, ועדיין היא מתנגשת בו." זה כנראה בדיחה על שפיריות.']);
  anim(function(t){dh.position.set(d1.position.x,d1.position.y,d1.position.z);});
  /* פרפרים בחממה */
  function bfly(col,ph){var g=Gp(root,0,0,0),mb=new T.MeshBasicMaterial({color:col,side:T.DoubleSide}),wg=new T.PlaneGeometry(.1,.07),ws=[];
    E(g,.006,.006,.03,mBlack,0,0,0);[-1,1].forEach(function(sd){var pv=new T.Group();g.add(pv);var w=new T.Mesh(wg,mb);w.position.x=sd*.05;w.rotation.x=-PI/2;pv.add(w);ws.push([pv,sd]);});
    anim(function(t){var a=t*.45+ph;g.position.set(17.0+Math.cos(a)*.9+Math.sin(a*2.3)*.2,1.25+Math.sin(t*.9+ph)*.3,19.6+Math.sin(a*1.3)*1.0);g.rotation.y=a*1.2;
      var f=Math.sin(t*14+ph)*.9;for(var i=0;i<2;i++)ws[i][0].rotation.z=ws[i][1]*f;});return g;}
  bfly(0xff9a2a,0);bfly(0xf4e050,2.2);
  decoy(null,17.0,1.3,19.6,1.4,['פרפר 🦋 כתום בתוך החממה. הוא התבלבל וחושב שעכשיו אביב.','פרפרים לא אוהבים לעמוד במקום. אל תנסו לתפוס, הם מהירים יותר מהלביבות.']);
  /* חתול האסם ישן על חבילת חציר */
  var cat=C.animal('cat');cat.g.position.set(27.8,1.1,18.2);cat.g.rotation.y=-.6;cat.g.scale.set(.9,.66,.9);root.add(cat.g);
  var zz=new T.Sprite(new T.SpriteMaterial({map:C.canvasTex(64,64,function(c,w,h){c.fillStyle='#fff';c.font='bold 36px Arial';c.textAlign='center';c.textBaseline='middle';c.fillText('Z',32,34);}),transparent:true,depthWrite:false,opacity:0}));zz.scale.set(.2,.2,1);root.add(zz);
  anim(function(t){if(cat.tail)cat.tail.rotation.y=Math.sin(t*.9)*.25;cat.g.scale.y=.66*(1+Math.sin(t*1.6)*.03);var k=(t*.35)%1;zz.position.set(27.7-k*.1,1.55+k*.55,18.0);zz.material.opacity=.7*Math.sin(k*PI);zz.scale.setScalar(.12+k*.18);});
  decoy(null,27.8,1.3,18.2,.7,['חתול האסם 🐈 ישן על החציר. אם יש עכברים, הם יודעים שזו שעת הפסקה.','הוא פותח עין אחת: "אל תעירו אותי לפני הדלקת הנר השמיני".']);
})();
/* ===== תוספות ריצה 9: דוכן סופגניות, עורב, פנסי מים וינשוף ===== */
(function(){
  var gp=Gp(root,0,0,0);
  /* 1. חצר הכניסה: דוכן סופגניות חמות */
  (function(){var rc=mkR('g_court'),X=13.5,Z=5.0,g=Gp(gp,X,0,Z,PI/2),cn=M(0xc8883a,.8),cw=M(0xf4efe4,.9),cb=M(0x2a5aa8,.9);
    Bx(g,1.6,.06,.8,mWoodL,0,.8,0);Bx(g,1.5,.7,.7,mWoodD,0,.4,-.02);
    [[-.78,-.38],[.78,-.38],[-.78,.38],[.78,.38]].forEach(function(q){Bx(g,.06,1.9,.06,mWoodD,q[0],.95,q[1]);});
    for(var i=0;i<6;i++)Bx(g,.28,.05,1.0,i%2?cw:cb,-.7+i*.28,1.92,0);
    Cy(g,.32,.32,.025,M(0xd8d0c0,.5,.2),0,.84,.05,16);
    for(i=0;i<7;i++){var a=i*.9,rr=i<6?.18:0;E(g,.075,.05,.075,cn,Math.cos(a)*rr,.89,.05+Math.sin(a)*rr);E(g,.05,.02,.05,cw,Math.cos(a)*rr,.93,.05+Math.sin(a)*rr);}
    sign(rc,X+.5,1.74,Z,PI/2,1.1,.3,'סופגניות חמות','#7a2a1a','#ffe9b0');
    block(X-.5,Z-.9,X+.5,Z+.9);
    var JK=['🍩 חמה וטעימה! "סופגנייה של חנוכה היא כמו נס: קטנה מבחוץ, גדולה בפנים".','🍩 ריבת תות, כמובן. מי שמעדיף ריבת חלב יסתדר גם עם קרם.','🍩 יש סוכר אבקה על האף שלכם. אל תתכחשו.','🍩 הסופגנייה מטוגנת בשמן, כמו הנס. שמן, שמן, ועוד שמן.','🍩 הסופגנייה החמישית: מכאן זה כבר לא נשנוש אלא אסטרטגיה.'];
    C.items.g_sufg=function(){var iv=inv(),n=(iv.g_sf||0)+1;if(n>5){C.toast('🍩 הדוכן ריק מסופגניות. המוכר מבטיח אפייה חדשה מחר.');C.sfx('chat');return;}
      iv.g_sf=n;C.saveMe();C.sfx('pick');if(n===5)reward('g_sufg',15,JK[4]);else C.toast(JK[n-1]+' ('+n+'/5)');};
    custom('g_sufg',X+.2,1.0,Z,.9);feat('court-sufganiyot-stall');})();
  /* 2. גינת הירק: עורב על עמוד, בורח כשלוחצים וחוזר */
  (function(){var X=33.8,Z=-1.0,cr=Gp(root,X,1.1,Z,-.8),away=0,wl,wr;
    Cy(gp,.06,.07,1.1,mWoodD,X,.55,Z,6);
    E(cr,.08,.075,.15,mBlack,0,.07,0);E(cr,.055,.055,.06,mBlack,0,.14,.12);Cn(cr,.018,.07,M(0xe0a030,.6),0,.135,.2,4,[PI/2,0,0]);Cn(cr,.04,.12,mBlack,0,.07,-.17,4,[-PI/2,0,0]);
    wl=E(cr,.09,.012,.14,mBlack,-.07,.09,0);wr=E(cr,.09,.012,.14,mBlack,.07,.09,0);
    block(X-.15,Z-.15,X+.15,Z+.15);
    var CM=['🐦 קרא! העורב נפנף והתרחק, אבל אל תדאגו: הוא יחזור כשיחשוב שאף אחד לא מסתכל.','🐦 קרא-קרא! הדחליל לא הרשים אותו, אבל אתם כן.'],cn=0;
    C.items.g_crow=function(){if(performance.now()<away)return;away=performance.now()+5000;C.sfx('chat');C.toast(CM[(cn++)%CM.length]);};
    custom('g_crow',X,1.3,Z,.6);
    anim(function(t){var now=performance.now();
      if(now<away){var u=1-(away-now)/5000;if(u<.3){cr.visible=true;cr.position.set(X+u*9,1.1+u*14,Z-u*7);var f=Math.sin(t*30)*.8;wl.rotation.z=f;wr.rotation.z=-f;}else cr.visible=false;}
      else{if(!cr.visible){cr.visible=true;cr.position.set(X,1.1,Z);wl.rotation.z=wr.rotation.z=0;}cr.rotation.x=Math.sin(t*1.3)>.8?.25:0;cr.rotation.y=-.8+Math.sin(t*.4)*.5;}});
    feat('veg-crow');})();
  /* 3. האגם: ארבעה פנסי נייר צפים שמרחפים על המים */
  (function(){var rp=mkR('g_pond'),PX=40.8,PZ=-4.4,L=[],mP=new T.MeshStandardMaterial({color:0xffd890,emissive:0xff9a30,emissiveIntensity:.9,roughness:.8}),mH=M(0x5a3a1c,.8),hm=0;
    for(var i=0;i<4;i++){var q=Gp(root,PX,.075,PZ);Bx(q,.2,.03,.2,mH,0,0,0);Bx(q,.14,.12,.14,mP,0,.075,0);Cn(q,.11,.07,mH,0,.17,0,4,[0,PI/4,0]);
      var gl=glowSpr(rp,PX,.3,PZ,.55,0xffb040,.55);var h=custom('g_pondlant',PX,.2,PZ,.5,{k:i});L.push({g:q,gl:gl,h:h,i:i});}
    var LM=['🏮 פנס נייר צף על המים. בתוכו נר קטן שמרצד בלי להיכבות.','🏮 מישהו שיגר את הפנס הזה כמשאלה לחג האורים.','🏮 הפנס מתנדנד לאט בין הנופרים. הצפרדעים מקנאות.','🏮 הפנס הרביעי: המים כולם זוהרים בצבע זהוב.'];
    C.items.g_pondlant=function(h){var iv=inv(),k=h.userData.k,m=iv.g_ln||0;C.sfx('pick');if(m&(1<<k)){C.toast(LM[k]);return;}m|=1<<k;iv.g_ln=m;C.saveMe();
      if(m===15)reward('g_lnt',20,LM[3]);else C.toast(LM[k]);};
    anim(function(t){L.forEach(function(o){var a=t*(.07+o.i*.012)+o.i*1.57,x=PX+Math.cos(a)*(1.0+o.i*.25),z=PZ+Math.sin(a)*(.8+o.i*.2),y=.075+Math.sin(t*1.5+o.i)*.012;
      o.g.position.set(x,y,z);o.g.rotation.z=Math.sin(t*1.2+o.i)*.05;o.gl.position.set(x,y+.2,z);o.gl.material.opacity=.45+Math.sin(t*5+o.i*2)*.1;o.h.position.set(x,y+.15,z);});});
    feat('pond-lanterns');})();
  /* 4. הפרדס: ינשוף על עמוד שמסובב את הראש */
  (function(){var X=43.7,Z=4.8,ow=C.animal('owl');
    Cy(gp,.07,.08,1.2,mWoodD,X,.6,Z,6);Bx(gp,.3,.04,.12,mWoodL,X,1.2,Z);
    ow.g.position.set(X,1.22,Z);ow.g.rotation.y=PI/2+.3;ow.g.scale.setScalar(1.1);root.add(ow.g);
    block(X-.2,Z-.2,X+.2,Z+.2);
    var HM=['🦉 הוּ-הוּ! הינשוף סובב את הראש כמעט עד הסוף ומביט בכם בחשדנות.','🦉 הוא ער כל הלילה כדי לשמור על הפרדס. תנו לו לנוח קצת בצהריים.','🦉 "מי? מי? מי הדליק את הנר?" שואל הינשוף. אתם!'],hn=0;
    C.items.g_owl=function(){C.sfx('chat');C.toast(HM[(hn++)%HM.length]);};
    custom('g_owl',X,1.5,Z,.7);
    anim(function(t){var k=Math.sin(t*.45);if(ow.g.children[2])ow.g.children[2].rotation.y=Math.abs(k)>.7?k*1.8:k*.3;ow.g.scale.y=1.1*(1+Math.sin(t*1.7)*.02);});
    feat('orchard-owl');})();
  mergeLocal(gp);
  /* תיקון: מסך המים סביב קערת המזרקה העליונה היה רחב מהשפה ונראה כקיר זכוכית תכלכל */
  (function(){var r=rooms['g_court'];r.g.traverse(function(o){if(o.isMesh&&o.geometry&&o.geometry.type==='CylinderGeometry'&&o.material&&o.material.transparent&&o.material.opacity===.5){o.scale.set(.9,1,.9);o.material.opacity=.3;}});feat('fix-fountain-veil');})();
})();

})();

/* ===== ריצה 2026-12-08 (סוכן גן): 5 שיפורים נוספים בגן ===== */
try{(function(){
  function F(id){(C.feat=C.feat||[]).push(id);}
  var gp=new T.Group();root.add(gp);
  var texG=C.canvasTex(64,64,function(c,w,h){var gr=c.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(255,220,140,1)');gr.addColorStop(1,'rgba(255,140,40,0)');c.fillStyle=gr;c.fillRect(0,0,64,64);});
  function spr(x,y,z,sz,op){var m=new T.Sprite(new T.SpriteMaterial({map:texG,blending:T.AdditiveBlending,transparent:true,depthWrite:false,opacity:op}));m.scale.set(sz,sz,1);m.position.set(x,y,z);root.add(m);return m;}
  /* 1. g_court: שלט כיוונים מעץ ליד הכניסה */
  (function(){var X=22.7,Z=2.5,g=Gp(gp,X,0,Z,-.7);
    Cy(g,.07,.08,2.1,mWoodD,0,1.05,0,8);Bx(g,1.5,.8,.06,mWoodL,0,1.65,.05);Bx(g,1.58,.88,.04,mWoodD,0,1.65,.02);
    var tx=C.canvasTex(512,270,function(c,w,h){c.fillStyle='#b88a52';c.fillRect(0,0,w,h);c.fillStyle='#2a1a0c';c.direction='rtl';c.textAlign='center';c.textBaseline='middle';c.font='bold 36px Arial';
      c.fillText('צפונה: גן הוורדים',w/2,50);c.fillText('מזרחה: הפרדס והאגם',w/2,135);c.fillText('דרומה: החממה והאורווה',w/2,220);
      c.strokeStyle='#5a3a1c';c.lineWidth=4;c.beginPath();c.moveTo(30,92);c.lineTo(w-30,92);c.moveTo(30,178);c.lineTo(w-30,178);c.stroke();});
    var pl=new T.Mesh(new T.PlaneGeometry(1.44,.76),new T.MeshStandardMaterial({map:tx,roughness:.85}));pl.position.set(0,1.65,.1);g.add(pl);
    Cy(g,.14,.18,.1,mStoneD,0,.05,0,8);mergeLocal(g);block(X-.3,Z-.3,X+.3,Z+.3);
    decoy(null,X,1.4,Z,.9,['🪧 שלט הכיוונים. אין עליו "אתם כאן", כי כולם יודעים שהם כאן.','השלט מציין שלושה כיוונים. הרביעי הוא חזרה למוסך.']);F('court-signpost');})();
  /* 2. g_rose: שעון שמש מאבן */
  (function(){var X=23.6,Z=-7.0,g=Gp(gp,X,0,Z);var br=M(0xb08a40,.4,.6);
    Cy(g,.3,.36,.12,mStoneD,0,.06,0,12);Cy(g,.16,.2,.62,mStone,0,.43,0,10);Cy(g,.36,.2,.1,mStone,0,.79,0,16);Disc(g,.33,br,0,.85,0,24);
    for(var i=0;i<12;i++){var a=i/12*PI*2;Bx(g,.03,.012,.07,mBlack,Math.sin(a)*.27,.858,Math.cos(a)*.27,a);}
    var gn=Cn(g,.1,.3,br,0,1.0,0,3,[0,0,0]);gn.scale.z=.2;gn.rotation.set(-.5,0,0);gn.position.set(0,.98,-.03);
    block(X-.45,Z-.45,X+.45,Z+.45);mergeLocal(g);
    decoy(null,X,.9,Z,.8,['🕰️ שעון שמש. הוא מראה את השעה רק כשיש שמש, ובחנוכה בערב זה לא עוזר.','על השעון חרוטה המילה "אור". זה כל מה שהוא יודע לעשות.','הצל של הסמן נוטה צפונה. שעת צהריים של חורף.']);F('rose-sundial');})();
  /* 3. g_veg: חבית מי גשם ומזלף */
  (function(){var X=34.4,Z=-5.3,g=Gp(gp,X,0,Z,.4),wd=M(0x7a5230,.85);
    Cy(g,.34,.3,.8,wd,0,.4,0,14);[.15,.62].forEach(function(y){Cy(g,.355,.355,.04,mIron,0,y,0,14);});Disc(g,.3,mWater,0,.7,0,16,1);
    var wc=Gp(g,-.7,0,.1,-.5);Cy(wc,.12,.14,.22,M(0x6a9aa8,.4,.6),0,.11,0,10);Cy(wc,.015,.03,.3,M(0x6a9aa8,.4,.6),.18,.25,0,6,[0,0,-.9]);
    var hd=new T.Mesh(new T.TorusGeometry(.09,.012,5,10,PI),M(0x6a9aa8,.4,.6));hd.position.set(-.1,.24,0);hd.rotation.set(0,0,.2);wc.add(hd);
    block(X-.5,Z-.5,X+.5,Z+.5);mergeLocal(g);
    decoy(null,X,.6,Z,.9,['🛢️ חבית מי גשם. ירקות אוהבים אותה יותר מהברז.','במים צף עלה אחד ועכביש קטן. הם שותפים לדירה.','המזלף ליד החבית מחכה לתור שלו. הוא בטוח שהוא מצחיק.']);F('veg-rainbarrel');})();
  /* 4. g_pond: סירות נייר עם נרות צפות */
  (function(){var PX=40.8,PZ=-4.4,boats=[];
    for(var i=0;i<3;i++){var b=Gp(root,PX,.12,PZ),pm=M(0xf4efe0,.9);Bx(b,.26,.04,.12,pm,0,0,0);Bx(b,.1,.05,.12,pm,.16,.03,0,0);Bx(b,.1,.05,.12,pm,-.16,.03,0);Cy(b,.015,.015,.1,mWhite,0,.08,0,6);
      var cm=new T.Mesh(new T.SphereGeometry(.018,6,5),new T.MeshBasicMaterial({color:0xffb040}));cm.position.y=.15;b.add(cm);mergeLocal(b);b.userData.keep=true;
      var f=spr(PX,.3,PZ,.28,.85);boats.push({b:b,f:f,ph:i*2.1,rx:.5+i*.28,rz:.35+i*.2});}
    anim(function(t){for(var i=0;i<3;i++){var o=boats[i],a=t*.12+o.ph,x=PX+.6+Math.cos(a)*o.rx,z=PZ+Math.sin(a*1.3)*o.rz,y=.12+Math.sin(t*1.7+o.ph)*.012;
      o.b.position.set(x,y,z);o.b.rotation.set(Math.sin(t*1.3+o.ph)*.05,-a,Math.cos(t*1.1+o.ph)*.05);o.f.position.set(x,y+.2,z);var q=.26+Math.sin(t*11+i*2)*.03;o.f.scale.set(q,q*1.2,1);}});
    decoy(null,PX+.6,.3,PZ,1.6,['⛵ סירות נייר קטנות עם נרות צפות באגם. כל סירה מביאה איתה משאלה.','הנרות על המים מהבהבים. הברווזים מסתכלים בהם מרחוק, בכבוד.']);F('pond-candle-boats');})();
  /* 5. g_stable: עמוד פנס קיר-אורווה מהבהב */
  (function(){var X=43.5,Z=16.3,g=Gp(gp,X,0,Z);
    Cy(g,.06,.08,2.3,mWoodD,0,1.15,0,8);Bx(g,.5,.06,.06,mWoodD,-.22,2.2,0);Bx(g,.05,.3,.05,mWoodD,-.4,2.05,0);
    Cy(g,.006,.006,.25,mIron,-.42,2.05,0,4);Bx(g,.2,.03,.2,mIron,-.42,1.9,0);Bx(g,.2,.03,.2,mIron,-.42,2.1,0);
    [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(q){Bx(g,.015,.2,.015,mIron,-.42+q[0]*.09,2.0,q[1]*.09);});
    var gl=new T.Mesh(new T.BoxGeometry(.16,.18,.16),new T.MeshBasicMaterial({color:0xffc060}));gl.position.set(-.42,2.0,0);g.add(gl);
    block(X-.3,Z-.3,X+.3,Z+.3);mergeLocal(g);var fl=spr(X-.42,2.0,Z,.9,.7);
    anim(function(t){var q=.8+Math.sin(t*9)*.05+Math.sin(t*5.3)*.05;fl.scale.set(q,q,1);fl.material.opacity=.6+Math.sin(t*7.7)*.1;});
    decoy(null,X-.4,2,Z,.9,['🏮 פנס האורווה מהבהב כל הלילה. הסוסים אומרים שהוא "נר תשיעי" ולא מסכימים לשנות את דעתם.','הפנס תלוי גבוה כדי שהחמור לא יכבה אותו בטעות.']);F('stable-lantern-post');})();
})();}catch(e){console.error('garden run-3',e);}

/* ===== ריצה 2026-12-08 ב' (סוכן גן): משחק ורדים + 6 תוספות ===== */
try{(function(){
  function feat2(id){(C.feats=C.feats||[]).push('garden:'+id);}
  function inv2(){C.me.inv=C.me.inv||{};return C.me.inv;}
  var gp2=new T.Group();root.add(gp2);
  function dec2(x,y,z,rad,msgs){C.DECOYS.push({p:[x,y,z],m:msgs});var h=C.mkHit('decoy',x,y,z,rad);h.userData.di=C.DECOYS.length-1;h.visible=false;hits.push(h);return h;}
  function cus2(name,x,y,z,rad){var h=C.mkHit(name,x,y,z,rad);h.visible=false;hits.push(h);return h;}
  var mYel=M(0xf2c21a,.7,0,{emissive:0x2a2000}),mBrn=M(0x3a2410,.9),mGrn=M(0x3f7a2e,.85,0,{side:T.DoubleSide}),mBrass=M(0xb89040,.35,.7),mRed=M(0xb02a24,.6);

  /* 1. g_rose: משחק "פריחת הוורדים" (רשת ניצנים 3x3; לחיצה פותחת ניצן ואת שכניו) */
  (function(){
    function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
    var last=null;
    var f=function(box,done){
      if(last)last.dead=true;var g=last={dead:false,won:false};
      box.textContent='';box.style.direction='rtl';
      el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','🌹 פריחת הוורדים',box);
      el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4','נוגעים בניצן והוא משנה גם את שכניו הקרובים (למעלה, למטה, ימין ושמאל). פתחו את כל הוורדים.',box);
      var N=3,st=[],i,j;for(i=0;i<9;i++)st.push(0);
      function tog(k){var r=(k/N)|0,c=k%N;st[k]^=1;if(r>0)st[k-N]^=1;if(r<N-1)st[k+N]^=1;if(c>0)st[k-1]^=1;if(c<N-1)st[k+1]^=1;}
      var n=3+Math.floor(Math.random()*4);for(i=0;i<n;i++)tog(Math.floor(Math.random()*9));
      var all0=true;for(i=0;i<9;i++)if(st[i])all0=false;if(!all0){}else{tog(4);tog(0);}
      /* st: 1 = סגור */
      var grid=el('div','display:grid;grid-template-columns:repeat(3,76px);gap:8px;justify-content:center;direction:ltr;margin:6px auto',null,box),cells=[],moves=0,cnt=el('div','text-align:center;font-size:14px;margin-top:6px',null,box);
      function draw(){for(var k=0;k<9;k++){cells[k].textContent=st[k]?'🌱':'🌹';cells[k].style.background=st[k]?'rgba(60,90,40,.55)':'rgba(190,40,60,.55)';}cnt.textContent='מהלכים: '+moves;}
      function check(){for(var k=0;k<9;k++)if(st[k])return false;return true;}
      for(i=0;i<9;i++)(function(k){var b=el('button','min-height:76px;min-width:76px;border-radius:14px;border:2px solid rgba(255,255,255,.3);font-size:34px;cursor:pointer;touch-action:manipulation;color:#fff',null,grid);cells.push(b);
        b.onclick=function(){if(g.won||g.dead)return;tog(k);moves++;C.sfx&&C.sfx('pick');draw();if(check()){g.won=true;setTimeout(function(){done('כל הוורדים פתחו עלי כותרת. הגן פורח.');},350);}};})(i);
      draw();
      g.solve=function(){if(g.won)return;g.won=true;done('כל הוורדים פתחו עלי כותרת. הגן פורח.');};
    };
    f.roomId='g_rose';f.solveForTest=function(box){if(last&&last.solve)last.solve(box);};
    C.roomGames['g_rose']=f;feat2('rose-bloom-game');
  })();

  /* 2. g_court: תיבת דואר מברזל עם דגל */
  (function(){var X=13.7,Z=3.2,g=Gp(gp2,X,0,Z,.3),flag;
    Cy(g,.045,.05,1.25,mWoodD,0,.62,0,7);Bx(g,.34,.2,.22,mRed,0,1.35,0);Cy(g,.11,.11,.34,mRed,0,1.45,0,10,[0,0,PI/2]);
    Bx(g,.02,.16,.12,mBlack,.18,1.38,0);flag=Bx(g,.02,.14,.07,mYel,.2,1.5,0);flag.userData.keep=true;
    var tx=C.canvasTex(128,64,function(c,w,h){c.fillStyle='#e8e0cc';c.fillRect(0,0,w,h);c.fillStyle='#2a1a0c';c.direction='rtl';c.textAlign='center';c.font='bold 26px Arial';c.fillText('דואר גן',64,40);});
    var pl=new T.Mesh(new T.PlaneGeometry(.26,.13),new T.MeshStandardMaterial({map:tx,roughness:.8}));pl.position.set(0,1.28,.116);g.add(pl);
    mergeLocal(g);block(X-.2,Z-.2,X+.2,Z+.2);var n=0,ct=-9;
    var MS=['📮 בתיבה מכתב ישן: "לכל מי שמצא את הגן: הנרות נדלקים משמאל לימין".','📮 התיבה ריקה חוץ מעכביש אחד. הוא מבקש שלא יפריעו לו.','📮 מכתב מהגנן: "נא לא לדרוך על הוורדים. תודה, הוורדים".'];
    C.items.g_mailbox=function(){C.toast(MS[(n++)%3]);C.sfx('pick');ct=gt2;};
    cus2('g_mailbox',X,1.35,Z,.6);
    anim(function(t){flag.rotation.z=(t-ct<.8)?Math.sin((t-ct)*8)*.5:0;});
    feat2('court-mailbox');})();
  var gt2=0;anim(function(t){gt2=t;});

  /* 3. g_veg: שורת חמניות מתנדנדות */
  (function(){var X0=26.6,Z=-8.7,heads=[],g=Gp(gp2,0,0,0);
    for(var i=0;i<5;i++){var x=X0+i*.7,hh=1.3+(i%3)*.18,sg=Gp(gp2,x,0,Z,.2*i);
      Cy(sg,.02,.03,hh,mGrn,0,hh/2,0,5);E(sg,.16,.01,.07,mGrn,.14,hh*.45,0,[0,0,.5]);E(sg,.16,.01,.07,mGrn,-.14,hh*.6,0,[0,0,-.5]);mergeLocal(sg);
      var hg=Gp(sg,0,hh,0);hg.userData.keep=true;hg.rotation.x=-.5;Cy(hg,.15,.15,.04,mBrn,0,0,0,12,[PI/2,0,0]);
      for(var k=0;k<10;k++){var a=k/10*PI*2;E(hg,.06,.012,.025,mYel,Math.cos(a)*.19,Math.sin(a)*.19,.01,[0,0,a]);}
      heads.push(hg);}
    block(X0-.2,Z-.3,X0+3,Z+.3);
    var n=0;C.items.g_sunfl=function(){var m=['🌻 החמניות מסתובבות אחרי הירח. הן לא יודעות שזה לא השמש, ואף אחד לא מספר להן.','🌻 חמנייה אחת מתעקשת להסתכל לכיוון הנרות. היא בטוחה שהם שמש קטנה.','🌻 גרעינים! העורב כבר מסתכל מרחוק.'];C.toast(m[(n++)%3]);C.sfx('pick');};
    cus2('g_sunfl',X0+1.4,1.4,Z,1.6);
    anim(function(t){for(var i=0;i<heads.length;i++){heads[i].rotation.z=Math.sin(t*.6+i*.9)*.12;heads[i].rotation.y=Math.sin(t*.4+i)*.15;}});
    feat2('veg-sunflowers');})();

  /* 4. g_pond: אנפה לבנה בשולי האגם */
  (function(){var X=43.2,Z=-7.6,g=Gp(gp2,X,0,Z,-.8),mw=M(0xe9eaee,.8),mo=M(0xe0a030,.6),neck;
    E(g,.14,.12,.28,mw,0,.75,0);Cy(g,.012,.012,.7,mo,.04,.35,0,5);Cy(g,.012,.012,.7,mo,-.04,.35,0,5);
    neck=Gp(g,0,.82,-.2);neck.userData.keep=true;Cy(neck,.025,.03,.5,mw,0,.25,-.05,6,[-.25,0,0]);E(neck,.04,.04,.06,mw,0,.52,-.12);Cn(neck,.014,.18,mo,0,.52,-.26,5,[-PI/2,0,0]);E(neck,.007,.007,.007,mBlack,.03,.55,-.14);
    Cn(g,.03,.3,mw,0,.7,.3,5,[PI/2+.3,0,0]);
    mergeLocal(g);block(X-.3,Z-.3,X+.3,Z+.3);var n=0,ct=-9;
    var MS=['🪽 האנפה עומדת על רגל אחת ומחכה לדג. היא סבלנית יותר מכולנו.','🪽 האנפה פורשת כנף ומתעלמת מכם בנימוס.'];
    C.items.g_heron=function(){C.toast(MS[(n++)%2]);C.sfx('pick');ct=gt2;};
    cus2('g_heron',X,.8,Z,.7);
    anim(function(t){var d=t-ct;neck.rotation.x=d<1.2?Math.sin(d*5)*.4:Math.sin(t*.5)*.08;g.position.y=d<.5?Math.abs(Math.sin(d*12))*.05:0;});
    feat2('pond-heron');})();

  /* 5. g_orchard: סולם קטיף ועגלת תפוחים */
  (function(){var X=28.0,Z=3.3,g=Gp(gp2,X,0,Z,.5),mf=M(0xc83a2a,.55);
    [-.2,.2].forEach(function(o){Bx(g,.05,2.0,.04,mWoodL,o,1.0,-.35,0);});
    for(var i=0;i<6;i++)Bx(g,.4,.04,.05,mWoodL,0,.3+i*.32,-.35);
    Cy(g,.02,.02,1.6,mWoodD,-.45,.8,-.9,5);Cy(g,.02,.02,1.6,mWoodD,.15,.8,-.9,5);
    Bx(g,.6,.25,.5,mWoodD,.6,.45,.4);Cy(g,.1,.1,.05,mIron,.35,.14,.65,10,[0,0,PI/2]);Cy(g,.1,.1,.05,mIron,.85,.14,.65,10,[0,0,PI/2]);
    for(i=0;i<9;i++)E(g,.065,.06,.065,mf,.42+(i%3)*.17,.62,.22+((i/3)|0)*.16);
    mergeLocal(g);block(X-.5,Z-1.0,X+1.2,Z+.6);var n=0;
    C.items.g_aplcart=function(){var m=['🍎 עגלת תפוחים. אחד נשמט לעשב והאורווה כבר התעניינה בו.','🍎 הסולם עומד נגד העץ מאז הקציר. אף אחד לא ממהר להחזיר אותו.'];C.toast(m[(n++)%2]);C.sfx('pick');};
    cus2('g_aplcart',X+.5,.7,Z,.9);feat2('orchard-apple-cart');})();

  /* 6. g_green: פעמוני רוח עם צליל עדין */
  (function(){var X=21.4,Z=16.1,g=Gp(gp2,X,0,Z),rods=[];
    Cy(g,.05,.06,2.2,mWoodD,0,1.1,0,7);Bx(g,.7,.04,.04,mWoodD,-.3,2.15,0);
    var ch=Gp(g,-.5,2.1,0);ch.userData.keep=true;Cy(ch,.1,.1,.02,mBrass,0,0,0,10);
    for(var i=0;i<5;i++){var a=i/5*PI*2,r=Cy(ch,.012,.012,.3+.07*(i%3),mBrass,Math.cos(a)*.07,-.2-.035*(i%3),Math.sin(a)*.07,6);rods.push(r);r.userData.keep=true;}
    Cy(ch,.02,.02,.18,mBrass,0,-.12,0,6);
    mergeLocal(g);block(X-.25,Z-.25,X+.25,Z+.25);var ct=-9,n=0;
    function ding(){try{C.sfx('ok');}catch(e){}}
    C.items.g_chimes=function(){C.toast(['🎐 פעמוני הרוח מצלצלים בעדינות. נשמע כמו חג.','🎐 הרוח בחממה? כנראה מישהו נשף. הם מצלצלים שוב.'][(n++)%2]);ding();ct=gt2;};
    cus2('g_chimes',X-.5,1.8,Z,.8);
    anim(function(t){var d=t-ct,k=d<3?Math.exp(-d)*.35:0;ch.rotation.z=Math.sin(t*1.1)*.04+Math.sin(d*9)*k;ch.rotation.x=Math.cos(t*.8)*.03;});
    feat2('green-wind-chimes');})();

  /* 7. g_stable: שוקת מים לסוסים */
  (function(){var X=39.0,Z=22.0,g=Gp(gp2,X,0,Z,0);
    Bx(g,1.6,.5,.5,mWoodD,0,.35,0);Bx(g,1.5,.04,.4,mWater,0,.58,0);
    [-.7,.7].forEach(function(o){Bx(g,.08,.2,.5,mWoodL,o,.1,0);});
    Cy(g,.03,.03,.5,mIron,-.5,.9,.1,6,[0,0,PI/2]);
    mergeLocal(g);block(X-.85,Z-.3,X+.85,Z+.3);var n=0;
    C.items.g_trough=function(){C.toast(['💧 שוקת מים לסוסים. הקרח מתחיל להיווצר בקצוות. החורף כבר כאן.','💧 מישהו שכח קערה ישנה ליד השוקת. הסוסים לא מתלוננים.'][(n++)%2]);C.sfx('pick');};
    cus2('g_trough',X,.7,Z,.9);feat2('stable-trough');})();
})();}catch(e){console.error('garden run-4',e);}

/* ===== ריצה 2026-12-08 (סוכן גן, ריצה 4): 6 שיפורים נוספים ===== */
try{(function(){
  var gt=0;anim(function(t){gt=t;});
  function FT(k,room,id){C.feat=C.feat||{};C.feat[k]=room;(C.feats=C.feats||[]).push('garden:'+id);}
  function bits(m){var n=0;while(m){n+=m&1;m>>=1;}return n;}
  /* 1. האגם (פינת הגינה): הכו בחפרפרת (3 תלוליות, מכים 5 פעמים) */
  (function(){var r=mkR('g_pond'),MP=[[36.9,-8.0],[37.8,-8.0],[37.35,-7.2]],mm=M(0x4a3626,.95),mn=M(0xe89aa0,.6),ms=M(0x7a5434,.98);
    var g=Gp(r.g,0,0,0),mo=[];
    MP.forEach(function(q,i){Cy(g,.22,.42,.2,ms,q[0],.1,q[1],10);Disc(g,.15,M(0x1c130b,1),q[0],.202,q[1],10);
      var m=Gp(r.g,q[0],-.3,q[1]);m.userData.keep=true;E(m,.16,.13,.16,mm,0,.1,0);E(m,.04,.03,.04,mn,0,.12,.15);E(m,.018,.018,.012,B(0xffffff),-.06,.18,.12);E(m,.018,.018,.012,B(0xffffff),.06,.18,.12);
      var h=custom('g_mole',q[0],.3,q[1],.34,{k:i});mo.push({m:m,h:h});});
    sign(r,37.35,.85,-6.4,0,1.1,.22,'חפרפרות! הכו אותן (5)','#3a2a14','#ffe9b0');Cy(r.g,.03,.03,1.0,mWoodD,36.85,.45,-6.4,5);Cy(r.g,.03,.03,1.0,mWoodD,37.85,.45,-6.4,5);
    mergeLocal(g);
    var W=-1,SL=1.2;function up(t){var s=Math.floor(t/SL),u=t/SL-s;return {s:s,k:(s*7+3)%3,u:u,on:u<.75};}
    C.items.g_mole=function(h){var iv=inv(),n=iv.g_mol||0,k=h.userData.k;if(n>=5){C.toast('🐹 החפרפרות הלכו לישון. אתם אלופי החפירה.');return;}
      var q=up(gt);if(q.on&&q.k===k&&W!==q.s){W=q.s;n++;iv.g_mol=n;C.saveMe();C.sfx('pick');
        if(n<5)C.toast('🐹 בונק! החפרפרת ברחה ('+n+'/5)');else reward('g_mol_all',30,'🐹 חמש חפרפרות הוכו בעדינות! הירקות בטוחים. 🥕');}
      else{C.sfx('bad');C.toast('🐹 החפרפרת לא שם. חכו שהראש יציץ מהתלולית.');}};
    anim(function(t){var q=up(t),n=(C.me&&C.me.inv&&C.me.inv.g_mol)||0;mo.forEach(function(o,i){var on=q.on&&q.k===i&&W!==q.s&&n<5;var y=on?-.02+Math.sin(Math.min(q.u/.2,1)*PI/2)*.12:-.3;o.m.position.y+=(y-o.m.position.y)*.4;});});
    FT('garden_mole','g_pond','pond-mole');})();
  /* 2. חממה: פאזל נרות (Lights Out): לחיצה מחליפה נר ושכניו */
  (function(){var r=mkR('g_green'),X=16.6,Z=26.9,g=Gp(r.g,X,0,Z);
    Bx(g,2.2,.9,.04,mWoodL,0,1.45,.1);Bx(g,2.0,.74,.05,M(0x161d30,.8),0,1.45,.0);Bx(g,.08,1.2,.08,mWoodD,-1.0,.6,.1);Bx(g,.08,1.2,.08,mWoodD,1.0,.6,.1);
    sign(r,X,2.0,Z-.06,PI,1.9,.26,'הדליקו את כל הנרות (שכנים מתהפכים)','#14223f','#ffe9b0','#d8a64a');
    var st=[1,1,1,1,1],lm=[],on=B(0xffe070),off=B(0x3a2a24);
    function press(k){for(var d=-1;d<=1;d++){var j=k+d;if(j>=0&&j<5)st[j]^=1;}}
    function scramble(){st=[1,1,1,1,1];for(var i=0;i<4;i++)press(Math.floor(Math.random()*5));if(st.every(function(v){return v;}))press(2);}
    for(var i=0;i<5;i++){var x=-.8+i*.4;var b=new T.Mesh(new T.CylinderGeometry(.04,.04,.18,6),B(0xf0e8d0));b.position.set(x,1.3,-.07);g.add(b);b.userData.keep=true;
      var fl=new T.Mesh(new T.SphereGeometry(.06,6,5),on);fl.position.set(x,1.5,-.07);fl.userData.keep=true;g.add(fl);lm.push(fl);
      custom('g_cand',X+x,1.5,Z-.15,.2,{k:i});}
    scramble();
    C.items.g_cand=function(h){var k=h.userData.k;press(k);C.sfx('chat');
      if(st.every(function(v){return v;})){if(!reward('g_cand_all',30,'🕯️ כל הנרות בחממה דולקים! הגננית מוחאת כפיים בכפפות.'))C.toast('🕯️ כל הנרות דולקים. ערבבנו מחדש.');scramble();}};
    anim(function(t){for(var i=0;i<5;i++){lm[i].material=st[i]?on:off;lm[i].scale.y=st[i]?1+Math.sin(t*9+i)*.12:.6;}});
    block(X-1.2,Z-.4,X+1.2,Z+.4);mergeLocal(g);
    FT('garden_candles','g_green','green-candles');})();
  /* 3. חצר הכניסה: זריקת מטבעות לבריכת המזרקה */
  (function(){var r=mkR('g_court'),X=21.0,Z=10.3,g=Gp(r.g,X,0,Z),FX=18.6,FZ=7.6;
    Cy(g,.22,.28,.6,mStoneD,0,.3,0,10);Cy(g,.3,.2,.1,mStone,0,.65,0,12);var gold=M(0xe8c050,.3,.8);
    for(var i=0;i<5;i++)Cy(g,.05,.05,.015,gold,-.1+i*.05,.72+(i%2)*.01,.04*(i%3-1),8);
    sign(r,X,1.1,Z+.36,0,1.3,.24,'משאלה? זרקו מטבע (3)','#14223f','#ffe9b0','#d8a64a');sign(r,X,1.1,Z+.33,PI,1.3,.24,'משאלה? זרקו מטבע (3)','#14223f','#ffe9b0','#d8a64a');Cy(r.g,.03,.03,.9,mWoodD,X,.55,Z+.35,5);
    block(X-.4,Z-.4,X+.4,Z+.4);mergeLocal(g);
    var coin=new T.Mesh(new T.CylinderGeometry(.06,.06,.015,8),gold);coin.userData.keep=true;coin.visible=false;r.g.add(coin);
    var rip=new T.Mesh(new T.RingGeometry(.1,.14,16),new T.MeshBasicMaterial({color:0xcfe8ff,transparent:true,opacity:0,depthWrite:false,side:T.DoubleSide}));rip.rotation.x=-PI/2;rip.position.set(FX+1.15,.55,FZ+.85);rip.userData.keep=true;r.g.add(rip);
    var t0=-9;
    C.items.g_coin=function(){var iv=inv(),n=iv.g_cn||0;if(gt-t0<2.2)return;
      if(n>=3){C.toast('🪙 המזרקה כבר שמעה שלוש משאלות. היא צריכה לנוח.');C.sfx('chat');return;}
      t0=gt;n++;iv.g_cn=n;C.saveMe();C.sfx('pick');
      setTimeout(function(){C.sfx('chat');if(n<3)C.toast('🪙 פלופ! משאלה '+n+' מתוך 3. המזרקה מקשיבה.');else reward('g_cn_all',20,'🪙 שלוש משאלות במזרקה! אחת מהן בטח מתגשמת. ✨');},900);};
    custom('g_coin',X,.85,Z,.45);
    anim(function(t){var u=(t-t0)/1;if(u>=0&&u<1){coin.visible=true;coin.position.set(X+(FX+1.15-X)*u,.85+Math.sin(u*PI)*1.0-u*.3,Z+(FZ+.85-Z)*u);coin.rotation.x=t*18;}else coin.visible=false;
      var w=(t-t0-1)/1;if(w>=0&&w<1){rip.material.opacity=.6*(1-w);var s=1+w*3;rip.scale.set(s,s,s);}else rip.material.opacity=0;});
    FT('garden_coins','g_court','court-coins');})();
  /* 4. האגם: שפירית מרחפות, ללכוד כל אחת בלחיצה */
  (function(){var r=mkR('g_pond'),ds=[],cols=[0x3ac8d8,0x6ad84a,0xd85ab8];
    for(var i=0;i<3;i++){var g=Gp(r.g,0,0,0);g.userData.keep=true;var bm=new T.MeshBasicMaterial({color:cols[i]}),wm=new T.MeshBasicMaterial({color:0xdff4ff,transparent:true,opacity:.55,side:T.DoubleSide,depthWrite:false});
      var b=new T.Mesh(new T.CylinderGeometry(.008,.008,.22,4),bm);b.rotation.x=PI/2;g.add(b);var ws=[];
      [-1,1].forEach(function(sd){[.03,-.03].forEach(function(zz){var w=new T.Mesh(new T.PlaneGeometry(.12,.025),wm);w.position.set(sd*.07,.01,zz);w.rotation.x=-PI/2;g.add(w);ws.push(w);});});
      var h=custom('g_dfly',40,1,-4,.4,{k:i});ds.push({g:g,h:h,ws:ws,ph:i*2.1});}
    var DM=['🪰 שפירית! היא חמקה בין האצבעות. הנוצצים שלה מהירים משלכם.','🪰 תפסתם שפירית כחולה-ירוקה, ושחררתם אותה בנימוס.','🪰 שפירית ורודה. אולי היא רק מתחזה לפרפר.'];
    C.items.g_dfly=function(h){var k=h.userData.k,iv=inv(),m=iv.g_dfl||0;if(m&(1<<k)){C.toast('🪰 כבר תפסתם את השפירית הזאת. היא עדיין מתרגזת.');return;}
      m|=1<<k;iv.g_dfl=m;C.saveMe();C.sfx('pick');var n=bits(m);if(n<3)C.toast(DM[k]+' ('+n+'/3)');else reward('g_dfl_all',15,'🪰 שלוש שפיריות! הצלולית השתתפה בטקס הסיום.');};
    anim(function(t){var m=(C.me&&C.me.inv&&C.me.inv.g_dfl)||0;ds.forEach(function(d,i){var a=t*.35+d.ph,x=40.0+Math.cos(a)*2.6+Math.sin(a*2.1)*.5,z=-4.6+Math.sin(a*1.2)*2.6,y=.8+Math.sin(t*1.3+d.ph)*.18;
      d.g.position.set(x,y,z);d.g.rotation.y=-a-PI/2;d.h.position.set(x,y,z);var got=!!(m&(1<<i));d.g.visible=!got;d.h.userData.off=got;if(got)d.h.visible=false;
      var f=Math.sin(t*40+i)*.35;for(var q=0;q<4;q++)d.ws[q].rotation.z=f*(q%2?-1:1);});});
    FT('garden_dragonflies','g_pond','pond-dragonflies');})();
  /* 5. הפרדס: כוורת עם דבורים מזמזמות */
  (function(){var r=mkR('g_orchard'),X=42.6,Z=12.6,g=Gp(r.g,X,0,Z,-.5),yl=M(0xe0b040,.7),yl2=M(0xc89830,.7);
    [-.3,.3].forEach(function(x){[-.2,.2].forEach(function(z){Cy(g,.03,.03,.5,mWoodD,x,.25,z,5);});});Bx(g,.8,.05,.6,mWoodL,0,.5,0);
    for(var i=0;i<3;i++)Bx(g,.56,.2,.46,i%2?yl:yl2,0,.65+i*.21,0);Bx(g,.66,.05,.54,mWoodD,0,1.3,0,0);Bx(g,.12,.02,.04,mBlack,0,.62,.24);
    block(X-.5,Z-.5,X+.5,Z+.5);mergeLocal(g);
    var bees=[],bm=new T.MeshBasicMaterial({color:0xf0c820});
    for(i=0;i<6;i++){var b=new T.Mesh(new T.SphereGeometry(.03,5,4),bm);b.userData.keep=true;r.g.add(b);bees.push(b);}
    var MS=['🐝 זמזום עדין. הדבורים עובדות במשמרות, בלי חופשה בחנוכה.','🐝 הדבורים רוקדות. מי שמבין, יודע איפה הפרחים.'],n=0,tk=-9;
    C.items.g_hive=function(){tk=gt;C.sfx('chat');n++;if(n<3)C.toast(MS[n%2]);else if(!reward('g_hny',15,'🍯 הדבורים השאירו לכם צנצנת דבש לסופגניות!'))C.toast('🐝 עוד דבש? תודה, זה מספיק.');};
    custom('g_hive',X,.85,Z,.7);
    anim(function(t){var f=t-tk<1.5?2.4:1;bees.forEach(function(b,i){var a=t*(1.6+i*.2)*f+i*1.1,rr=.35+.25*Math.sin(t*.9+i);b.position.set(X+Math.cos(a)*rr,.9+Math.sin(a*1.7)*.25,Z+Math.sin(a)*rr);});});
    FT('garden_hive','g_orchard','orchard-hive');})();
  /* 6. האורווה: מחוון רוח בצורת תרנגול */
  (function(){var r=mkR('g_stable'),X=32.4,Z=23.3,g=Gp(r.g,X,0,Z);
    Cy(g,.05,.08,2.8,mIron,0,1.4,0,6);Cy(g,.12,.16,.3,mStoneD,0,.15,0,8);
    var v=Gp(g,0,2.8,0);v.userData.keep=true;var rm=M(0x2a2a30,.5,.6);
    Bx(v,.7,.02,.02,rm,0,0,0);Cn(v,.06,.14,rm,.4,0,0,4,[0,0,-PI/2]);Bx(v,.1,.2,.02,rm,-.34,.1,0);Bx(v,.2,.12,.02,rm,0,.08,0);Bx(v,.05,.1,.02,rm,.12,.17,0);Bx(v,.04,.08,.02,rm,.05,.15,0);
    Bx(g,.4,.02,.02,rm,0,2.6,0);Bx(g,.02,.02,.4,rm,0,2.6,0);
    block(X-.3,Z-.3,X+.3,Z+.3);mergeLocal(g);
    var tk=-9,MS=['🐓 קוקוריקו! המחוון מצביע על רוח מזרחית, כלומר בדיוק לכיוון האורווה.','🐓 התרנגול על המוט מסתובב, אבל תמיד מגיע למסקנה שהוא פונה לכיוון הבוקר.'],n=0;
    C.items.g_vane=function(){C.sfx('chat');setTimeout(function(){C.sfx('chat');},220);tk=gt;C.toast(MS[(n++)%2]);};
    custom('g_vane',X,2.8,Z,.6);
    anim(function(t){var f=t-tk<2?Math.sin((t-tk)*3)*3:0;v.rotation.y=Math.sin(t*.5)*1.2+t*.1+f;});
    FT('garden_vane','g_stable','stable-vane');})();
})();}catch(e){console.error('garden run-4',e);}

/* ===== ריצה 2026-12-08 (סוכן חוץ): 3 תוספות בגן ===== */
try{(function(){
  function ft(id){(C.feats=C.feats||[]).push('garden:'+id);}
  function cu(name,x,y,z,r){var h=C.mkHit(name,x,y,z,r);h.visible=false;hits.push(h);return h;}
  var tkOut={},gt=0;anim(function(t){gt=t;});
  /* 1. חצר הכניסה: גחליליות מעל הדשא, לחיצה מפזרת אותן */
  (function(){
    var r=mkR('g_court'),fl=[],tk=-9;
    var tex=C.canvasTex(32,32,function(c,w,h){var g=c.createRadialGradient(16,16,1,16,16,15);g.addColorStop(0,'rgba(255,255,170,1)');g.addColorStop(1,'rgba(255,255,170,0)');c.fillStyle=g;c.fillRect(0,0,w,h);});
    for(var i=0;i<7;i++){var s=new T.Sprite(new T.SpriteMaterial({map:tex,blending:T.AdditiveBlending,transparent:true,depthWrite:false,opacity:.85}));s.scale.set(.16,.16,1);s.userData.keep=true;r.g.add(s);fl.push(s);}
    var h=cu('g_firefly',14.2,1.2,3.2,.9);
    C.items.g_firefly=function(){tk=gt;C.sfx('chat');C.toast('✨ גחליליות! הן מהבהבות בקצב של נרות החנוכה, אחת אחת.');};
    anim(function(t){var f=t-tk<1.5?3:1;fl.forEach(function(s,i){var a=t*.5*f+i*.9;var x=14.4+Math.cos(a+i)*.9+Math.sin(a*.7)*.4,z=3.0+Math.sin(a*1.3+i)*1.0,y=.7+Math.sin(t*1.1+i*2)*.35+.3;s.position.set(x,y,z);s.material.opacity=.35+.6*Math.max(0,Math.sin(t*3+i*1.7));});h.position.set(14.4,1.0,3.0);});
    ft('court-fireflies');
  })();
  /* 2. גינת הירק: דרור מקפץ על שביל החצץ ומנקר פירורים */
  (function(){
    var r=mkR('g_veg'),g=Gp(r.g,26.6,0,-4.0),tk=-9,mb=M(0x8a6a44,.9),mc=M(0x6a4a2a,.9),mw=M(0xd8c8a8,.9),my=M(0xe0a020,.5);
    g.userData.keep=true;
    var body=Gp(g,0,.08,0);
    var b=new T.Mesh(new T.SphereGeometry(.07,8,6),mb);b.scale.set(1.3,1,.9);body.add(b);
    var hd=new T.Mesh(new T.SphereGeometry(.045,8,6),mc);hd.position.set(.08,.05,0);body.add(hd);
    var bk=new T.Mesh(new T.ConeGeometry(.012,.04,4),my);bk.rotation.z=-PI/2;bk.position.set(.13,.05,0);body.add(bk);
    var tl=new T.Mesh(new T.BoxGeometry(.1,.01,.04),mc);tl.position.set(-.13,.02,0);tl.rotation.z=.3;body.add(tl);
    Bx(g,.008,.05,.008,my,.01,.03,.02);Bx(g,.008,.05,.008,my,.01,.03,-.02);
    var hh=cu('g_sparrow',26.6,.2,-4.0,.55);
    C.items.g_sparrow=function(){tk=gt;C.sfx('chat');C.toast('🐦 דרור! "ציוץ-ציוץ" (תרגום: הפירורים כאן של הסופגניות, לא של הנרות).');};
    anim(function(t){var f=t-tk<1.2;var ph=t*(f?9:2.2),x=27.4+Math.sin(t*.35)*1.7;var hop=Math.max(0,Math.sin(ph))*(f?.35:.06);
      g.position.set(x,hop,-4.0+Math.sin(t*.5)*.12);g.rotation.y=Math.cos(t*.35)>0?0:PI;body.rotation.z=(Math.floor(t*2.2)%3===0&&!f)?-.5:0;hh.position.set(x,.2+hop,-4.0);});
    ft('veg-sparrow');
  })();
  /* 3. האורווה: להקת סנוניות עוברת מעל החצר, לחיצה קוראת להן */
  (function(){
    var r=mkR('g_stable'),sw=[],tk=-9,mm=M(0x1a2438,.7,0,{side:T.DoubleSide}),mr=M(0xc86a3a,.7);
    for(var i=0;i<3;i++){var g=Gp(r.g,0,0,0);g.userData.keep=true;
      var bd=new T.Mesh(new T.SphereGeometry(.05,6,5),mm);bd.scale.set(1.8,.8,.8);g.add(bd);
      var th=new T.Mesh(new T.SphereGeometry(.02,5,4),mr);th.position.set(.07,0,0);g.add(th);
      var w1=new T.Mesh(new T.PlaneGeometry(.14,.05),mm),w2=new T.Mesh(new T.PlaneGeometry(.14,.05),mm);w1.position.set(0,.01,.07);w2.position.set(0,.01,-.07);w1.rotation.x=-PI/2;w2.rotation.x=-PI/2;g.add(w1);g.add(w2);
      var tl=new T.Mesh(new T.BoxGeometry(.1,.005,.04),mm);tl.position.set(-.1,0,0);g.add(tl);
      sw.push({g:g,w1:w1,w2:w2,ph:i*2.1});}
    var hh=cu('g_swallows',38,3.2,22,1.4);
    C.items.g_swallows=function(){tk=gt;C.sfx('chat');setTimeout(function(){C.sfx('chat');},180);C.toast('🪶 סנוניות! הן חוזרות כל שנה לאותה קורה באורווה, כמו מסורת של חג.');};
    anim(function(t){var f=t-tk<2.5?2.2:1;sw.forEach(function(q,i){var a=t*.45*f+q.ph;var x=36+Math.cos(a)*5.5,z=22+Math.sin(a*1.3)*4,y=3.2+Math.sin(a*2)*.6;q.g.position.set(x,y,z);q.g.rotation.y=-a-PI/2;q.g.rotation.z=Math.cos(a*2)*.25;var fw=Math.sin(t*14+i)*.7;q.w1.rotation.z=fw;q.w2.rotation.z=-fw;if(i===0)hh.position.set(x,y,z);});});
    ft('stable-swallows');
  })();
})();}catch(e){console.error('garden outer',e);}
finalizeRoom(wo);
root.traverse(function(o){if(o.isMesh){o.castShadow=false;o.receiveShadow=false;}});
});

/* ===== ריצה 2026-12-08 (סוכן גן, ריצה 5): 7 שיפורים: 3 חידות בעולם + 4 קישוטים אינטראקטיביים ===== */
addWing('garden_r4',function(C){
try{
var T=C.THREE,PI=Math.PI,S=C.scene;
var root=new T.Group();root.name='garden_r4';S.add(root);
var MC={};
function M(hex,k){var key=hex+'|'+(k||'');if(!MC[key]){MC[key]=k==='b'?new T.MeshBasicMaterial({color:hex}):k==='bd'?new T.MeshBasicMaterial({color:hex,side:T.DoubleSide}):new T.MeshStandardMaterial({color:hex,roughness:.85,metalness:k==='m'?.6:0,side:k==='d'?T.DoubleSide:T.FrontSide});}return MC[key];}
var GS=new T.SphereGeometry(1,8,6),GB=new T.BoxGeometry(1,1,1),GC=new T.ConeGeometry(1,1,8),GY=new T.CylinderGeometry(1,1,1,8),GP=new T.PlaneGeometry(1,1);
function mk(g,geo,mat,x,y,z,sx,sy,sz,rx,ry,rz){var o=new T.Mesh(geo,mat);o.position.set(x,y,z);o.scale.set(sx,sy==null?sx:sy,sz==null?sx:sz);if(rx||ry||rz)o.rotation.set(rx||0,ry||0,rz||0);g.add(o);return o;}
function grp(x,y,z,ry){var o=new T.Group();o.position.set(x,y,z);if(ry)o.rotation.y=ry;root.add(o);return o;}
function inv(){C.me.inv=C.me.inv||{};return C.me.inv;}
function reward(flag,pts,msg){var iv=inv();if(!iv[flag]){iv[flag]=1;C.me.pts=(C.me.pts||0)+pts;C.saveMe();C.refreshAll();C.toast(msg+' +'+pts+' נק׳');C.sfx('ok');return true;}return false;}
function FT(id){(C.feats=C.feats||[]).push('r4:garden:'+id);}
var ac=null;
function beep(f,d,type){try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();var o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.type=type||'sine';o.frequency.value=f;g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(.16,t+.02);g.gain.exponentialRampToValueAtTime(.001,t+(d||.5));o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+(d||.5)+.05);}catch(e){}}
function hit(name,x,y,z,r,ex){var h=C.mkHit(name,x,y,z,r);if(ex)for(var q in ex)h.userData[q]=ex[q];return h;}
/* מעקב: פועלים רק כשהשחקן בגן */
var on=false,gt=0,roots=[];
var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;S.add(trk);
trk.onBeforeRender=function(rd,sc,cam){var x=cam.position.x,z=cam.position.z,n=x>12.4&&z>-12.5&&z<37.5;if(n!==on){on=n;root.visible=n;}};
root.visible=false;
function anim(f){C.winAnim.push(function(t){gt=t;if(on)f(t);});}
var T0={};/* ווים לבדיקות */
C.r4garden=T0;

/* 1. החממה: חידת שלושה-ארבעה פנסי נייר (כיבוי והדלקה: כל פנס הופך גם את שכניו) */
(function(){var X=16.0,Z=19.5,g=grp(0,0,0),wd=M(0x6a4a2a),paperOn=M(0xffd060,'b'),paperOff=M(0x4a3a30);
  mk(g,GY,wd,X-.4,1.2,Z,.05,2.4,.05);mk(g,GY,wd,X+1.75,1.2,Z,.05,2.4,.05);mk(g,GB,wd,X+.675,2.4,Z,2.2,.07,.07);
  var st=[1,1,1,1],L=[],hist=[],i;
  function press(k){[k-1,k,k+1].forEach(function(j){if(j>=0&&j<4)st[j]^=1;});}
  function paint(){for(var j=0;j<4;j++)L[j].paper.material=st[j]?paperOn:paperOff;}
  for(i=0;i<4;i++)(function(i){var lx=X+i*.45,lg=new T.Group();lg.position.set(lx,2.38,Z);g.add(lg);
    mk(lg,GY,M(0x222222),0,-.17,0,.006,.34,.006);var p=mk(lg,GY,paperOff,0,-.46,0,.13,.28,.13);mk(lg,GY,M(0x9a2a2a),0,-.31,0,.15,.03,.15);mk(lg,GY,M(0x9a2a2a),0,-.62,0,.12,.03,.12);
    L.push({g:lg,paper:p});hit('r4g_lan',lx,1.9,Z,.2,{k:i});})(i);
  var ps=[2,1,3];ps.forEach(function(k){press(k);hist.push(k);});if(st.every(function(v){return v;})){press(0);hist.push(0);}
  paint();var wob=0;
  function done(){return !!inv().r4g_lan;}
  if(done())st=[1,1,1,1],paint();
  C.items.r4g_lan=function(h){var k=h.userData.k;if(done()){C.toast('🏮 ארבעת הפנסים דולקים ומאירים את החממה.');wob=gt;return;}
    press(k);hist.push(k);wob=gt;C.sfx('pick');paint();
    if(st.every(function(v){return v;})){reward('r4g_lan',20,'🏮 כל ארבעת פנסי הנייר דולקים! החממה זורחת.');}
    else C.toast('🏮 הפנס הפך גם את שכניו. נסו להדליק את כולם ('+st.filter(function(v){return v;}).length+'/4)');};
  T0.lanternsSolve=function(){hist.slice().reverse().forEach(function(k){C.items.r4g_lan({userData:{k:k}});});};
  anim(function(t){var a=t-wob<1.2?Math.sin((t-wob)*9)*.12*(1-(t-wob)/1.2):0;for(var j=0;j<4;j++)L[j].g.rotation.z=a*(j%2?-1:1)+Math.sin(t*.8+j)*.02;});
  FT('lanterns');})();

/* 2. גן הוורדים: חידת פיסול שיחים - מתאימים את שלוש הצורות לדוגמה שעל השלט */
(function(){var X=17.6,Z=-7.6,g=grp(0,0,0),mp=M(0xb86a3a),mg=M(0x2f7a2a),mg2=M(0x3a8a30),wd=M(0x6a4a2a),ps=[];
  var target=[1,2,0],cur=[0,0,0],names=['כדור','חרוט','קובייה'],i;
  mk(g,GY,wd,X+.9,.8,Z-.7,.05,1.6,.05);var plq=mk(g,GB,M(0x7a5a34),X+.9,1.65,Z-.7,1.5,.5,.06);
  var tg=[[GS,.14,.14,.14],[GC,.14,.2,.14],[GB,.22,.22,.22]];
  for(i=0;i<3;i++){var q=tg[target[i]];mk(g,q[0],mg2,X+.45+i*.45,1.65,Z-.66,q[1],q[2],q[3]);}
  function setShape(i){var b=ps[i];for(var k=0;k<3;k++)b.s[k].visible=(k===cur[i]);}
  for(i=0;i<3;i++)(function(i){var bx=X+.45+i*.45-.95+.95,bg=new T.Group();bg.position.set(X+.45+i*.45,0,Z);g.add(bg);
    mk(bg,GY,mp,0,.16,0,.2,.32,.2);mk(bg,GY,M(0x3a2a1a),0,.31,0,.17,.02,.17);
    var s0=mk(bg,GS,mg,0,.62,0,.27,.27,.27),s1=mk(bg,GC,mg,0,.7,0,.27,.52,.27),s2=mk(bg,GB,mg,0,.62,0,.4,.4,.4);
    ps.push({g:bg,s:[s0,s1,s2],t:-9});hit('r4g_top',X+.45+i*.45,.65,Z,.3,{k:i});setShape(i);})(i);
  cur=[2,0,1];for(i=0;i<3;i++)setShape(i);
  function ok(){return cur[0]===target[0]&&cur[1]===target[1]&&cur[2]===target[2];}
  C.items.r4g_top=function(h){var k=h.userData.k;if(inv().r4g_top){C.toast('✂️ השיחים כבר מגוזמים להפליא. הגנן מרוצה.');return;}
    cur[k]=(cur[k]+1)%3;ps[k].t=gt;setShape(k);C.sfx('pick');
    if(ok())reward('r4g_top',20,'✂️ הפסלים הירוקים תואמים את השלט! הגנן מריע.');else C.toast('✂️ השיח נגזם ל'+names[cur[k]]+'. התאימו את שלושתם לשלט.');};
  T0.topiarySolve=function(){for(var k=0;k<3;k++)while(cur[k]!==target[k])C.items.r4g_top({userData:{k:k}});};
  anim(function(t){for(var j=0;j<3;j++){var d=t-ps[j].t,s=d<.4?1+Math.sin(d*PI/.4)*.12:1;ps[j].g.scale.set(s,s,s);}});
  FT('topiary');})();

/* 3. האורווה: חידת פעמוני האורווה (משחק זיכרון בצלילים) */
(function(){var X=29.6,Z=32.4,g=grp(0,0,0),wd=M(0x6a4a2a),br=M(0xc89a3a,'m'),fr=[392,523,659],cols=[0xe0b040,0xd09030,0xf0c850],B=[],i,seq=[],rd=0,pos=0,state=0,tms=[];
  mk(g,GY,wd,X-.4,1.2,Z,.06,2.4,.06);mk(g,GY,wd,X+2.2,1.2,Z,.06,2.4,.06);mk(g,GB,wd,X+.9,2.35,Z,2.75,.07,.07);
  for(i=0;i<3;i++)(function(i){var bg=new T.Group();bg.position.set(X+.2+i*.55,2.3,Z);g.add(bg);mk(bg,GY,M(0x222222),0,-.12,0,.005,.24,.005);
    mk(bg,GC,M(cols[i],'m'),0,-.36,0,.17,.24,.17);mk(bg,GS,M(0x3a2a10),0,-.5,0,.04,.04,.04);B.push({g:bg,a:0,t:-9});hit('r4g_bell',X+.2+i*.55,1.85,Z,.22,{k:i});})(i);
  var pl=new T.Group();pl.position.set(X+1.75,2.0,Z);g.add(pl);mk(pl,GY,M(0x222222),0,.12,0,.005,.24,.005);
  var plq=mk(pl,GB,M(0x7a5a34),0,-.05,0,.34,.2,.05);plq.material=M(0xa8d8a8);mk(g,GB,M(0x2a6a2a),X+1.75,1.95,Z-.04,.28,.14,.01);
  hit('r4g_bellgo',X+1.75,1.95,Z,.26);
  function ring(k){B[k].a=.5;B[k].t=gt;beep(fr[k],.7,'triangle');}
  function play(){state=2;seq.forEach(function(k,j){tms.push(setTimeout(function(){ring(k);if(j===seq.length-1)state=1,pos=0;},500+j*650));});}
  function start(){rd=0;seq=[];for(var j=0;j<3;j++)seq.push(Math.floor(Math.random()*3));pos=0;play();}
  C.items.r4g_bellgo=function(){if(inv().r4g_bell){C.toast('🔔 הפעמונים כבר שמחים. שמעתם פעם תזמורת אורווה?');return;}if(state===2)return;
    if(!seq.length){C.toast('🔔 הקשיבו לצלילים וחזרו עליהם בלחיצה על הפעמונים.');start();}else{pos=0;C.toast('🔔 שומעים שוב...');play();}};
  C.items.r4g_bell=function(h){var k=h.userData.k;ring(k);if(inv().r4g_bell||state!==1)return;
    if(seq[pos]!==k){C.sfx('bad');C.toast('🔔 צליל שגוי. לחצו על הלוח הירוק כדי לשמוע שוב.');state=0;pos=0;return;}
    pos++;if(pos>=seq.length){if(rd===0){rd=1;seq.push(Math.floor(Math.random()*3));state=2;C.toast('🔔 יפה! עכשיו סדר ארוך יותר...');tms.push(setTimeout(play,900));}
      else{state=0;reward('r4g_bell',25,'🔔 זיכרון מוזיקלי מצוין! הפעמונים מצלצלים לכבוד החג.');}}};
  T0.bellsSolve=function(){if(!seq.length)start();while(!inv().r4g_bell){state=1;pos=0;var s=seq.slice();for(var j=0;j<s.length&&!inv().r4g_bell;j++)C.items.r4g_bell({userData:{k:s[j]}});}};
  anim(function(t){for(var j=0;j<3;j++){var b=B[j];if(b.a>.005){b.a*=.965;b.g.rotation.z=Math.sin((t-b.t)*14)*b.a;}else if(b.a){b.a=0;b.g.rotation.z=0;}}});
  FT('bells');})();

/* 4. גינת הירק: ארנב אוכל גזר */
(function(){var X=26.3,Z=-3.7,g=grp(X,0,Z,.6),fur=M(0xb8a898),fw=M(0xf0e8e0),pk=M(0xe8a0a8),or=M(0xe07020),gr=M(0x3a8a2a);
  var body=new T.Group();g.add(body);mk(body,GS,fur,0,.17,0,.17,.14,.22);var hd=new T.Group();hd.position.set(0,.26,.2);body.add(hd);
  mk(hd,GS,fur,0,0,0,.1,.09,.11);mk(hd,GS,B(0x111111),-.05,.02,.08,.015,.015,.01);mk(hd,GS,B(0x111111),.05,.02,.08,.015,.015,.01);mk(hd,GS,pk,0,-.02,.1,.02,.015,.015);
  var e1=mk(hd,GS,fur,-.04,.17,-.01,.03,.12,.015),e2=mk(hd,GS,fur,.04,.17,-.01,.03,.12,.015);mk(hd,GS,pk,-.04,.17,.005,.015,.09,.005);mk(hd,GS,pk,.04,.17,.005,.015,.09,.005);
  mk(body,GS,fw,0,.17,-.2,.07,.07,.07);mk(body,GS,fur,-.1,.04,.1,.05,.04,.1);mk(body,GS,fur,.1,.04,.1,.05,.04,.1);
  mk(body,GC,or,0,.09,.4,.04,.22,.04,PI/2,0,0).rotation.x=PI/2+.3;mk(body,GS,gr,0,.1,.51,.04,.02,.04);
  hit('r4g_bun',X,.3,Z,.4);var tk=-9,n=0,MS=['🐰 הארנב מכרסם גזר בריכוז. הוא לא מתכוון לחלוק.','🐰 הארנב קפץ והחזיר לעצמו את הגזר. מי אמר שארנבים לא חכמים?','🐰 מישהו כאן אוהב גזר יותר מסופגניות. כמעט.'];
  C.items.r4g_bun=function(){tk=gt;C.sfx('chat');C.toast(MS[(n++)%3]);};
  anim(function(t){var d=t-tk,hop=d<.7?Math.abs(Math.sin(d*PI/.7))*.3:0;body.position.y=hop;hd.rotation.x=Math.sin(t*7)*.12*(d<.7?0:1);var tw=Math.sin(t*1.7)>.93?.4:0;e1.rotation.z=tw;e2.rotation.z=-tw;});
  function B(h){return M(h,'b');}FT('rabbit');})();

/* 5. האגם: צב על סלע */
(function(){var X=43.2,Z=-1.2,g=grp(X,0,Z,-2.2),rk=M(0x8a857a),sh=M(0x4a6a32),sk=M(0x7a9a4a),sh2=M(0x3a5a28);
  mk(g,GS,rk,0,.05,0,.55,.2,.45);var tt=new T.Group();tt.position.set(0,.2,0);g.add(tt);mk(tt,GS,sh,0,.06,0,.22,.12,.27);mk(tt,GS,sh2,0,.16,0,.1,.03,.12);
  [[-.17,.1],[.17,.1],[-.17,-.12],[.17,-.12]].forEach(function(q){mk(tt,GS,sk,q[0],.01,q[1],.06,.03,.06);});mk(tt,GS,sk,0,.02,-.3,.025,.02,.06);
  var hd=new T.Group();hd.position.set(0,.05,.25);tt.add(hd);mk(hd,GS,sk,0,0,0,.06,.05,.08);mk(hd,GS,M(0x000000,'b'),-.03,.015,.05,.012,.012,.01);mk(hd,GS,M(0x000000,'b'),.03,.015,.05,.012,.012,.01);
  hit('r4g_turtle',X,.35,Z,.4);var tk=-9,n=0,MS=['🐢 הצב הכניס את הראש. "אני בבית, לא להפריע."','🐢 צב אחד, סלע אחד, אפס לחץ. כולם יכולים ללמוד ממנו.','🐢 הצב מתחמק מהשאלה על סופגניות. הוא על דיאטה של עשבים.'];
  C.items.r4g_turtle=function(){tk=gt;C.sfx('chat');C.toast(MS[(n++)%3]);};
  anim(function(t){var d=t-tk,hide=d<2.4?(d<.4?d/.4:d>2?(2.4-d)/.4:1):0;hd.position.z=.25-.2*hide;hd.scale.setScalar(1-.4*hide);if(!hide)hd.rotation.y=Math.sin(t*.6)*.4;tt.rotation.y=Math.sin(t*.2)*.15;});
  FT('turtle');})();

/* 6. הפרדס: פרפרים מעל ערוגת הפטריות */
(function(){var X=30.4,Z=11.6,g=grp(X,0,Z),cols=[0xf08030,0xe8e040,0x60a8f0,0xf070b0],bf=[],i;
  for(i=0;i<4;i++){var b=new T.Group();g.add(b);var wm=M(cols[i],'bd'),w1=new T.Mesh(GP,wm),w2=new T.Mesh(GP,wm);[w1,w2].forEach(function(w){w.scale.set(.15,.11,1);w.rotation.x=-PI/2;});w1.position.x=-.075;w2.position.x=.075;
    var p1=new T.Group(),p2=new T.Group();p1.add(w1);p2.add(w2);b.add(p1,p2);bf.push({g:b,p1:p1,p2:p2,ph:i*1.7});}
  hit('r4g_bfly',X,.8,Z,.9);var tk=-9,n=0,MS=['🦋 פרפר נחת לרגע על האצבע ועף. מי יודע לאן?','🦋 ארבעה פרפרים רוקדים. מישהו תכנן להם כוריאוגרפיה.','🦋 הפרפרים אוהבים את החצר בחנוכה: אין להם אור, אבל יש להם פרחים.'];
  C.items.r4g_bfly=function(){tk=gt;C.sfx('chat');C.toast(MS[(n++)%3]);};
  anim(function(t){var f=t-tk<2?2:1;for(var j=0;j<4;j++){var d=bf[j],a=t*(.5+j*.07)*f+d.ph,r=.5+.5*Math.sin(t*.4+d.ph);d.g.position.set(Math.cos(a)*r*1.1,.75+Math.sin(t*1.3+d.ph)*.2+(j%2)*.25,Math.sin(a*1.3)*r*1.1);d.g.rotation.y=-a;
    var fl=Math.sin(t*(16+j))*.9;d.p1.rotation.z=fl;d.p2.rotation.z=-fl;}});
  FT('butterflies');})();

/* 7. חצר הכניסה: סביבוני רוח צבעוניים */
(function(){var X=20.9,Z=3.0,g=grp(X,0,Z,-.3),pw=[],i,cols=[0xe03030,0x30a0e0,0xf0c030,0x40c060];
  mk(g,GB,M(0x7a5a34),0,.12,0,1.3,.24,.4);mk(g,GB,M(0x3a2a1a),0,.245,0,1.2,.02,.3);
  for(i=0;i<4;i++){var x=-.48+i*.32,st=mk(g,GY,M(0xd0c8b0),x,.72,0,.012,1.0,.012),pg=new T.Group();pg.position.set(x,1.2,.03);g.add(pg);
    var vm=M(cols[i],'d'),va=new T.Mesh(GP,vm),vb=new T.Mesh(GP,vm);va.scale.set(.2,.2,1);vb.scale.set(.2,.2,1);vb.rotation.z=PI/2;
    // שני לוחות מוצלבים נותנים מראה של סביבון
    va.rotation.y=.3;vb.rotation.y=.3;pg.add(va,vb);mk(pg,GS,M(0xffffff),0,0,.01,.02,.02,.02);pw.push({g:pg,s:0});}
  hit('r4g_pin',X,.8,Z,.8);var tk=-9,n=0,boost=0,MS=['🎡 הסביבונים מסתובבים. הרוח מקשיבה ללחיצה.','🎡 סביבון אחד, שניים, ארבעה... כולם סובבו אבל אף אחד לא נפל על "גימל".','🎡 שריקת רוח! הסביבונים עושים חזרות לקראת החג.'];
  C.items.r4g_pin=function(){boost=1;C.sfx('chat');beep(520+(n%3)*110,.35,'triangle');C.toast(MS[(n++)%3]);};
  anim(function(t){boost*=.985;for(var j=0;j<4;j++){var p=pw[j];p.g.rotation.z+=(.03+j*.006)+boost*.35;}});
  FT('pinwheels');})();
}catch(e){console.error('garden r4',e);}
});

/* ===== ריצה 2026-12-09 (סוכן גן): משחק כוסות בחצר, נדנדה בפרדס, דבורה בגן הוורדים, קערת דגי זהב בחממה ===== */
addWing('garden_r5',function(C){
try{
var T=C.THREE,PI=Math.PI,S=C.scene;
var root=new T.Group();root.name='garden_r5';S.add(root);
var MC={};
function M(hex,k){var key=hex+'|'+(k||'');if(!MC[key]){MC[key]=k==='b'?new T.MeshBasicMaterial({color:hex}):k==='bd'?new T.MeshBasicMaterial({color:hex,side:T.DoubleSide}):new T.MeshStandardMaterial({color:hex,roughness:.85,metalness:k==='m'?.6:0,side:k==='d'?T.DoubleSide:T.FrontSide});}return MC[key];}
var GS=new T.SphereGeometry(1,8,6),GB=new T.BoxGeometry(1,1,1),GY=new T.CylinderGeometry(1,1,1,10),GCo=new T.ConeGeometry(1,1,10),CUPG=new T.CylinderGeometry(.8,1,1,10);
function mk(g,geo,mat,x,y,z,sx,sy,sz,rx,ry,rz){var o=new T.Mesh(geo,mat);o.position.set(x,y,z);o.scale.set(sx,sy==null?sx:sy,sz==null?sx:sz);if(rx||ry||rz)o.rotation.set(rx||0,ry||0,rz||0);g.add(o);return o;}
function grp(x,y,z,ry){var o=new T.Group();o.position.set(x,y,z);if(ry)o.rotation.y=ry;root.add(o);return o;}
function inv(){C.me.inv=C.me.inv||{};return C.me.inv;}
function reward(flag,pts,msg){var iv=inv();if(!iv[flag]){iv[flag]=1;C.me.pts=(C.me.pts||0)+pts;C.saveMe();C.refreshAll();C.toast(msg+' +'+pts+' נק׳');C.sfx('ok');return true;}return false;}
function FT(id){(C.feats=C.feats||[]).push('r5:garden:'+id);}
var ac=null;
function beep(f,d,type,vol){try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();var o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.type=type||'sine';o.frequency.value=f;g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(vol||.14,t+.02);g.gain.exponentialRampToValueAtTime(.001,t+(d||.5));o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+(d||.5)+.05);}catch(e){}}
function hit(name,x,y,z,r,ex){var h=C.mkHit(name,x,y,z,r);if(ex)for(var q in ex)h.userData[q]=ex[q];return h;}
var on=false,gt=0;
var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;S.add(trk);
trk.onBeforeRender=function(rd,sc,cam){var x=cam.position.x,z=cam.position.z,n=x>12.4&&z>-12.5&&z<37.5;if(n!==on){on=n;root.visible=n;}};
root.visible=false;
function anim(f){C.winAnim.push(function(t){gt=t;if(on)f(t);});}

/* 1. חצר הכניסה: שולחן אבן ומשחק "איפה הכדור" - שלוש כוסות מתחלפות, שלוש הצלחות ברצף נותנות נקודות */
(function(){
  var X=22.3,Z=10.0,g=grp(X,0,Z,-.4),st=M(0x9a968a),cupM=M(0xb5532e),ballM=M(0xe8c040,'b');
  mk(g,GY,M(0x8a867a),0,.35,0,.12,.7,.12);mk(g,GY,st,0,.72,0,.55,.05,.55);mk(g,GY,M(0x7a766a),0,.02,0,.28,.04,.28);
  var SX=[-.3,0,.3],cups=[],cupAt=[0,1,2],i;
  for(i=0;i<3;i++){var cg=new T.Group();cg.position.set(SX[i],.745,0);g.add(cg);mk(cg,CUPG,cupM,0,.1,0,.085,.2,.085);mk(cg,GY,M(0x8a3a1e),0,.2,0,.07,.02,.07);cups.push(cg);}
  var ball=mk(g,GS,ballM,0,.78,0,.035);
  var round=0,state='idle',ballCup=0,t0=0,swaps=[],sw=0,swT=0,dur=.5,cleared=0,lift=[0,0,0];
  function say(s){C.toast(s);}
  function start(){round=Math.min(cleared,2);ballCup=cupAt[Math.floor(Math.random()*3)];cupAt=[0,1,2];state='reveal';t0=gt;
    swaps=[];var n=4+round*2+2;for(var k=0;k<n;k++){var a=Math.floor(Math.random()*3),b=(a+1+Math.floor(Math.random()*2))%3;swaps.push([a,b]);}dur=.5-round*.08;sw=0;swT=0;say('👀 עקבו אחרי הכדור הזהוב. סיבוב '+(round+1)+' מתוך 3.');beep(520,.2,'triangle');}
  C.items.r5g_cup=function(h){var k=h.userData.k;
    if(state==='idle'){start();return;}
    if(state!=='pick')return;
    var c=cupAt[k];state='result';t0=gt;lift[c]=1;lift[ballCup]=1;
    if(c===ballCup){cleared++;C.sfx('ok');beep(660,.3,'triangle');if(cleared>=3){if(!reward('g_cups',25,'🥤 שלוש פעמים ברצף! עיניים חדות כמו של נץ.'))say('🥤 שוב ניצחתם! הכדור לא ברח.');cleared=0;}else say('✅ נכון! עוד '+(3-cleared)+' סיבובים.');}
    else{cleared=0;C.sfx('bad');say('❌ לא שם. הכדור מתחת לכוס השנייה. מתחילים מחדש.');}};
  for(i=0;i<3;i++)hit('r5g_cup',X+Math.cos(-.4)*SX[i],1.0,Z-Math.sin(-.4)*SX[i],.22,{k:i});
  anim(function(t){
    var i2,tt=t-t0;
    if(state==='reveal'){var lf=tt<.9?Math.min(1,tt/.25):Math.max(0,1-(tt-.9)/.25);lift[ballCup]=lf;if(tt>1.2){lift[ballCup]=0;state='shuffle';swT=t;sw=0;}}
    else if(state==='shuffle'){var s=swaps[sw],u=(t-swT)/dur;
      if(u>=1){var tmp=cupAt[s[0]];cupAt[s[0]]=cupAt[s[1]];cupAt[s[1]]=tmp;sw++;swT=t;u=0;if(sw>=swaps.length){state='pick';say('🤔 איפה הכדור? לחצו על הכוס.');}}
      if(state==='shuffle'){s=swaps[sw];var ca=cupAt[s[0]],cb=cupAt[s[1]];
        for(i2=0;i2<3;i2++){var sl=cupAt.indexOf(i2);cups[i2].position.x=SX[sl];cups[i2].position.z=0;}
        var e=u*u*(3-2*u);cups[ca].position.x=SX[s[0]]+(SX[s[1]]-SX[s[0]])*e;cups[ca].position.z=Math.sin(e*PI)*.14;
        cups[cb].position.x=SX[s[1]]+(SX[s[0]]-SX[s[1]])*e;cups[cb].position.z=-Math.sin(e*PI)*.14;}}
    else if(state==='pick'||state==='idle'){for(i2=0;i2<3;i2++){var sl2=cupAt.indexOf(i2);cups[i2].position.x=SX[sl2];cups[i2].position.z=0;}}
    else if(state==='result'){if(tt>1.8){for(i2=0;i2<3;i2++)lift[i2]=0;state='idle';}}
    for(i2=0;i2<3;i2++){cups[i2].position.y=.745+lift[i2]*.16;}
    ball.position.x=cups[ballCup].position.x;ball.position.z=cups[ballCup].position.z;ball.visible=lift[ballCup]>.1;
  });
  FT('cups');
})();

/* 2. הפרדס: נדנדת חבל עם לוח עץ, לחיצה מגבירה את התנופה */
(function(){
  var X=38.6,Z=4.6,g=grp(X,0,Z,0),wd=M(0x6a4a2a),rope=M(0xb89a68);
  mk(g,GY,wd,-.7,1.2,0,.06,2.4,.06,0,0,.18);mk(g,GY,wd,.7,1.2,0,.06,2.4,.06,0,0,-.18);mk(g,GY,wd,0,2.38,0,.07,1.4,.07,0,0,PI/2);
  var sw=new T.Group();sw.position.set(0,2.36,0);g.add(sw);
  mk(sw,GY,rope,-.22,-.95,0,.01,1.9,.01);mk(sw,GY,rope,.22,-.95,0,.01,1.9,.01);mk(sw,GB,M(0x8a6234),0,-1.9,0,.5,.045,.2);
  var amp=.25,n=0,MS=['🪢 נדנדה חורקת בפרדס. הרוח מניעה אותה בעצמה.','🪢 עוד דחיפה! הנדנדה עפה גבוה.','🪢 כבר שנים אף אחד לא התנדנד כאן. הילדים בחוץ מקנאים.'];
  C.items.r5g_swing=function(){amp=Math.min(amp+.45,1.0);C.sfx('chat');beep(280,.4,'sawtooth',.06);C.toast(MS[(n++)%3]);};
  hit('r5g_swing',X,.75,Z,.55);
  anim(function(t){amp=Math.max(.12,amp*.997);sw.rotation.x=Math.sin(t*2.1)*amp;});
  FT('swing');
})();

/* 3. גן הוורדים: דבורה מזמזמת בשמונה מעל הערוגה */
(function(){
  var X=15.6,Z=-2.4,g=grp(X,0,Z),bee=new T.Group();g.add(bee);
  mk(bee,GS,M(0xf0c020),0,0,0,.035,.03,.05);mk(bee,GS,M(0x1a1a1a),0,0,-.025,.036,.031,.012);mk(bee,GS,M(0x1a1a1a),0,0,.015,.036,.031,.01);
  var wm=M(0xdfeaff,'bd'),w1=mk(bee,new T.PlaneGeometry(1,1),wm,-.04,.03,0,.05,.025,1,-PI/2,0,0),w2=mk(bee,new T.PlaneGeometry(1,1),wm,.04,.03,0,.05,.025,1,-PI/2,0,0);
  var boost=0,n=0,MS=['🐝 דבורה מנחתת מעל הוורדים. היא עסוקה, בלי לחץ.','🐝 זזזזז. הדבורה עושה מעגל מהיר ונוחתת על ורד.','🐝 דבורה אחת, אלפי עלי כותרת. סדר עדיפויות ברור.'];
  C.items.r5g_bee=function(){boost=1;C.sfx('chat');beep(220,.5,'sawtooth',.05);C.toast(MS[(n++)%3]);};
  var hb=hit('r5g_bee',X,1.0,Z,.65);
  anim(function(t){boost*=.985;var f=1+boost*1.6,a=t*.8*f,r=.8;var px=Math.sin(a)*r,pz=Math.sin(a*2)*r*.5,py=.85+Math.sin(t*1.3)*.1;bee.position.set(px,py,pz);bee.rotation.y=Math.atan2(Math.cos(a)*r,Math.cos(a*2)*r)+PI;
    var fl=Math.sin(t*70)*.7;w1.rotation.z=fl;w2.rotation.z=-fl;hb.position.set(X+px,py,Z+pz);});
  FT('bee');
})();

/* 4. החממה: קערת זכוכית עם דגי זהב על שולחן עץ */
(function(){
  var X=15.4,Z=28.2,g=grp(X,0,Z);
  mk(g,GB,M(0x6a4a2a),0,.62,0,.6,.05,.6);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(q){mk(g,GB,M(0x4a3220),q[0]*.26,.3,q[1]*.26,.05,.6,.05);});
  var gl=new T.MeshStandardMaterial({color:0xcfe8ff,roughness:.08,transparent:true,opacity:.28,depthWrite:false});
  mk(g,GS,gl,0,.82,0,.19,.17,.19);var wat=mk(g,GY,new T.MeshBasicMaterial({color:0x6aa8d0,transparent:true,opacity:.35,depthWrite:false}),0,.84,0,.165,.13,.165);
  mk(g,GS,M(0xb0a08a),0,.67,0,.15,.03,.15);mk(g,GS,M(0x3e7a2c),.06,.72,.03,.015,.06,.015);
  var fish=[],oc=[0xf08020,0xf0b020],i;
  for(i=0;i<2;i++){var f=new T.Group();g.add(f);mk(f,GS,M(oc[i]),0,0,0,.035,.02,.012).scale.set(.035,.02,.012);mk(f,GCo,M(oc[i],'d'),-.045,0,0,.02,.04,.01,0,0,PI/2);fish.push(f);}
  var boost=0,n=0,MS=['🐟 דג זהב אחד מצמץ אליכם. אתם בטוחים שהוא יודע משהו.','🐟 הדגים התרוצצו בקערה. שלוש שניות זיכרון, לפי השמועה, ובכל זאת כל כך מרוצים.','🐟 בועה קטנה עלתה. הדגים לא התרשמו.'];
  C.items.r5g_gold=function(){boost=1;C.sfx('chat');beep(740,.12,'sine',.08);C.toast(MS[(n++)%3]);};
  hit('r5g_gold',X,.82,Z,.35);
  anim(function(t){boost*=.98;for(var j=0;j<2;j++){var a=t*(.9+j*.3+boost*1.5)*(j?-1:1)+j*2,r=.1-j*.03;fish[j].position.set(Math.cos(a)*r,.82+Math.sin(t*1.4+j)*.025,Math.sin(a)*r);fish[j].rotation.y=-a+(j?PI/2:-PI/2)*(j?-1:1);}});
  FT('goldfish');
})();
}catch(e){console.error('garden r5',e);}
});
