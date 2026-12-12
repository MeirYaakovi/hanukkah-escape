/* wing_floor2: הקומה השנייה, בית מגורים עם גלריית אבות, 8 חדרים, מרפסת ומדרגות לעליית הגג.
   הכול נבנה ב-C.atY(3.6) ומאוחד לפי חומר (batch) כדי לחסוך קריאות ציור. */
addWing('wing_floor2',function(C){
var T=C.THREE,S=C.scene,PI=Math.PI,Y0=3.6;
var cam=(typeof camera!=='undefined')?camera:null;
/* ---------- מנוע איחוד גאומטריה ---------- */
var layers={up:{},gr:{}},L=layers.up,PM=new T.Matrix4(),pmStack=[];
var _m=new T.Matrix4(),_q=new T.Quaternion(),_e=new T.Euler(),_v=new T.Vector3(),_s=new T.Vector3(),_n=new T.Matrix3(),_nv=new T.Vector3(),_p=new T.Vector3();
var gc={};
function ng(g){return g.index?g.toNonIndexed():g;}
function gBox(){return gc.b||(gc.b=ng(new T.BoxGeometry(1,1,1)));}
function gPlane(){return gc.p||(gc.p=ng(new T.PlaneGeometry(1,1)));}
function gSph(){return gc.s||(gc.s=ng(new T.SphereGeometry(1,10,7)));}
function gCyl(rt,rb,seg){var k='c'+rt+'_'+rb+'_'+seg;return gc[k]||(gc[k]=ng(new T.CylinderGeometry(rt,rb,1,seg)));}
function gTor(t){var k='t'+t;return gc[k]||(gc[k]=ng(new T.TorusGeometry(1,t,6,18)));}
function addG(m,g,px,py,pz,rx,ry,rz,sx,sy,sz){
  _e.set(rx||0,ry||0,rz||0,'YXZ');_q.setFromEuler(_e);
  _m.compose(_p.set(px,py,pz),_q,_s.set(sx,sy,sz));_m.premultiply(PM);_n.getNormalMatrix(_m);
  var vc=m.userData.vc;if(vc)m=vcm(m.userData.vr,m.userData.vm);
  var b=L[m.uuid]||(L[m.uuid]={m:m,p:[],n:[],u:[],c:vc?[]:null});
  var P=g.attributes.position.array,N=g.attributes.normal.array,U=g.attributes.uv.array,k=m.userData.uvk;
  for(var i=0,j=0;i<P.length;i+=3,j+=2){
    _v.set(P[i],P[i+1],P[i+2]).applyMatrix4(_m);_nv.set(N[i],N[i+1],N[i+2]).applyMatrix3(_n).normalize();
    b.p.push(_v.x,_v.y,_v.z);b.n.push(_nv.x,_nv.y,_nv.z);if(vc)b.c.push(vc.r,vc.g,vc.b);
    if(k){var ax=Math.abs(_nv.x),ay=Math.abs(_nv.y),az=Math.abs(_nv.z);
      if(ay>=ax&&ay>=az)b.u.push(_v.x*k,_v.z*k);else if(ax>=az)b.u.push(_v.z*k,_v.y*k);else b.u.push(_v.x*k,_v.y*k);}
    else b.u.push(U[j],U[j+1]);
  }
}
/* y = תחתית (בסיס) */
function B(m,w,h,d,x,y,z,ry,rz,rx){addG(m,gBox(),x,y+h/2,z,rx,ry,rz,w,h,d);}
function Cy(m,r,h,x,y,z,seg,rx,rz){addG(m,gCyl(1,1,seg||12),x,y+h/2,z,rx,0,rz,r,h,r);}
function Cn(m,rb,rt,h,x,y,z,seg,rx,rz){addG(m,gCyl(rt/Math.max(rb,1e-4),1,seg||12),x,y+h/2,z,rx,0,rz,rb,h,rb);}
/* ציר אופקי: גליל שוכב לאורך x או z (len באורך) */
function CyX(m,r,len,x,yc,z,seg){addG(m,gCyl(1,1,seg||10),x,yc,z,0,0,PI/2,r,len,r);}
function CyZ(m,r,len,x,yc,z,seg){addG(m,gCyl(1,1,seg||10),x,yc,z,PI/2,0,0,r,len,r);}
function Sp(m,rx,ry,rz,x,yc,z,rot){addG(m,gSph(),x,yc,z,0,rot||0,0,rx,ry,rz);}
function Pl(m,w,h,x,yc,z,ry,rx){addG(m,gPlane(),x,yc,z,rx||0,ry||0,0,w,h,1);}
function Tor(m,R,t,x,yc,z,rx,ry,rz){addG(m,gTor(t),x,yc,z,rx,ry,rz,R,R,R);}
function F(x,y,z,ry,fn,rz){pmStack.push(PM.clone());var f=new T.Matrix4();f.compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(0,ry||0,rz||0,'YXZ')),new T.Vector3(1,1,1));PM.multiply(f);try{fn();}finally{PM=pmStack.pop();}}
var allMeshes=[];
function flush(layer,list){Object.keys(layer).forEach(function(k){var b=layer[k];var g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(b.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(b.n,3));g.setAttribute('uv',new T.Float32BufferAttribute(b.u,2));if(b.c)g.setAttribute('color',new T.Float32BufferAttribute(b.c,3));g.computeBoundingSphere();var mh=new T.Mesh(g,b.m);mh.frustumCulled=true;S.add(mh);list.push(mh);});}
/* ---------- חומרים ---------- */
var MC={};
function col(hex,r,me,emi,ei){var k=hex+'_'+r+'_'+me+'_'+emi+'_'+ei;if(MC[k])return MC[k];var o={color:hex,roughness:r==null?.8:r,metalness:me||0};if(emi!=null){o.emissive=emi;o.emissiveIntensity=ei==null?.9:ei;}var m=new T.MeshStandardMaterial(o);if(emi==null){m.userData.vc=new T.Color(hex);m.userData.vr=Math.round((r==null?.8:r)*10)/10;m.userData.vm=Math.round((me||0)*10)/10;}return MC[k]=m;}
var VCM={};function vcm(r,me){var k=r+'_'+me;return VCM[k]||(VCM[k]=new T.MeshStandardMaterial({vertexColors:true,roughness:r,metalness:me}));}
function tmat(map,uvk,r,me,hex,two){var m=new T.MeshStandardMaterial({map:map,roughness:r==null?.85:r,metalness:me||0,color:hex==null?0xffffff:hex});if(two)m.side=T.DoubleSide;m.userData.uvk=uvk;return m;}
function rt(w,h,fn){var t=C.canvasTex(w,h,fn);t.wrapS=t.wrapT=T.RepeatWrapping;t.needsUpdate=true;return t;}
function rnd(a){return Math.random()*a;}
var seedv=12345;function sr(){seedv=(seedv*16807)%2147483647;return (seedv-1)/2147483646;}
/* ---------- טקסטורות ---------- */
function oakTex(base,var_){return rt(512,512,function(c,w,h){c.fillStyle=base;c.fillRect(0,0,w,h);seedv=77;var rows=8,ph=h/rows;
  for(var r=0;r<rows;r++){var off=sr()*w,pw=w/ (2+(r%2));for(var k=-1;k<4;k++){var x0=off+k*pw*1.1,sh=(sr()-.5)*var_;c.fillStyle='rgba('+(sh>0?'255,230,190':'0,0,0')+','+Math.abs(sh)+')';c.fillRect(x0,r*ph,pw*1.1,ph);
      c.strokeStyle='rgba(30,15,5,.5)';c.lineWidth=2;c.beginPath();c.moveTo(x0,r*ph);c.lineTo(x0,(r+1)*ph);c.stroke();
      for(var g=0;g<7;g++){c.strokeStyle='rgba(40,20,8,'+(0.06+sr()*0.1)+')';c.lineWidth=1;var gy=r*ph+sr()*ph;c.beginPath();c.moveTo(x0,gy);c.bezierCurveTo(x0+pw*.3,gy+(sr()-.5)*6,x0+pw*.7,gy+(sr()-.5)*6,x0+pw*1.1,gy+(sr()-.5)*4);c.stroke();}}
    c.strokeStyle='rgba(20,10,4,.75)';c.lineWidth=3;c.beginPath();c.moveTo(0,r*ph);c.lineTo(w,r*ph);c.stroke();}});}
function woodGrain(base){return rt(256,256,function(c,w,h){c.fillStyle=base;c.fillRect(0,0,w,h);seedv=31;for(var i=0;i<90;i++){c.strokeStyle='rgba('+(sr()<.5?'0,0,0':'255,220,170')+','+(0.05+sr()*0.12)+')';c.lineWidth=1+sr()*2;var y=sr()*h;c.beginPath();c.moveTo(0,y);c.bezierCurveTo(w*.3,y+(sr()-.5)*14,w*.6,y+(sr()-.5)*14,w,y+(sr()-.5)*8);c.stroke();}});}
function checkerTex(a,b,vein){return rt(256,256,function(c,w,h){seedv=5;for(var i=0;i<2;i++)for(var j=0;j<2;j++){c.fillStyle=(i+j)%2?b:a;c.fillRect(i*128,j*128,128,128);
  if(vein){for(var k=0;k<5;k++){c.strokeStyle='rgba(90,80,70,'+(0.08+sr()*0.12)+')';c.lineWidth=1+sr()*1.5;c.beginPath();var x=i*128+sr()*128,y=j*128+sr()*128;c.moveTo(x,y);c.bezierCurveTo(x+30,y+10,x+10,y+50,x+60*(sr()-.5),y+80*(sr()-.2));c.stroke();}}
  c.strokeStyle='rgba(60,50,40,.55)';c.lineWidth=2;c.strokeRect(i*128+1,j*128+1,126,126);}});}
function tileTex(base,grout,n){return rt(256,256,function(c,w,h){c.fillStyle=grout;c.fillRect(0,0,w,h);var s=w/n;seedv=9;for(var i=0;i<n;i++)for(var j=0;j<n;j++){var sh=Math.floor(sr()*14);c.fillStyle=base;c.fillRect(i*s+2,j*s+2,s-4,s-4);c.fillStyle='rgba(255,255,255,'+(sh/160)+')';c.fillRect(i*s+2,j*s+2,s-4,(s-4)/2);c.fillStyle='rgba(0,0,0,.07)';c.fillRect(i*s+2,j*s+s*0.6,s-4,s*0.4-2);}});}
function subway(base,grout){return rt(256,256,function(c,w,h){c.fillStyle=grout;c.fillRect(0,0,w,h);var bh=h/8,bw=w/2;for(var r=0;r<8;r++)for(var k=-1;k<3;k++){var x=k*bw+(r%2?bw/2:0);c.fillStyle=base;c.fillRect(x+2,r*bh+2,bw-4,bh-4);c.fillStyle='rgba(255,255,255,.18)';c.fillRect(x+2,r*bh+2,bw-4,(bh-4)*.4);}});}
function plasterTex(base){return rt(256,256,function(c,w,h){c.fillStyle=base;c.fillRect(0,0,w,h);seedv=3;for(var i=0;i<1400;i++){c.fillStyle='rgba('+(sr()<.5?'0,0,0':'255,255,255')+','+(sr()*0.05)+')';c.fillRect(sr()*w,sr()*h,2+sr()*5,2+sr()*5);}});}
/* טפט: kind = stripe | damask | dots | floral | diamond | stars | plaid */
function paper(kind,c1,c2,c3){return rt(256,256,function(c,w,h){c.fillStyle=c1;c.fillRect(0,0,w,h);
  function at(f){[[0,0],[w,0],[0,h],[w,h],[w/2,h/2],[w/2,-h/2],[w/2,h*1.5],[0,h/2],[w,h/2]].forEach(function(p){f(p[0],p[1]);});}
  if(kind==='stripe'){for(var x=0;x<w;x+=64){c.fillStyle=c2;c.fillRect(x,0,32,h);c.fillStyle=c3;c.fillRect(x+32,0,3,h);c.fillRect(x-3,0,3,h);}}
  else if(kind==='damask'){at(function(x,y){c.fillStyle=c2;c.beginPath();c.moveTo(x,y-55);c.bezierCurveTo(x+45,y-30,x+40,y+20,x,y+55);c.bezierCurveTo(x-40,y+20,x-45,y-30,x,y-55);c.fill();c.fillStyle=c1;c.beginPath();c.ellipse(x,y,12,26,0,0,6.3);c.fill();c.fillStyle=c3;c.beginPath();c.arc(x,y-62,6,0,6.3);c.fill();c.fillRect(x-1,y+40,2,20);c.beginPath();c.moveTo(x-30,y+10);c.quadraticCurveTo(x-50,y-10,x-35,y-35);c.lineWidth=3;c.strokeStyle=c3;c.stroke();c.beginPath();c.moveTo(x+30,y+10);c.quadraticCurveTo(x+50,y-10,x+35,y-35);c.stroke();});}
  else if(kind==='dots'){for(var i=0;i<4;i++)for(var j=0;j<4;j++){c.fillStyle=c2;c.beginPath();c.arc(i*64+(j%2?32:0)+16,j*64+16,9,0,6.3);c.fill();c.fillStyle=c3;c.beginPath();c.arc(i*64+(j%2?32:0)+16,j*64+16,3,0,6.3);c.fill();}}
  else if(kind==='floral'){at(function(x,y){for(var k=0;k<6;k++){c.fillStyle=c2;c.beginPath();c.ellipse(x+Math.cos(k)*14,y+Math.sin(k)*14,10,6,k,0,6.3);c.fill();}c.fillStyle=c3;c.beginPath();c.arc(x,y,6,0,6.3);c.fill();c.strokeStyle='#3c6a3a';c.lineWidth=3;c.beginPath();c.moveTo(x,y+14);c.lineTo(x+20,y+50);c.stroke();});}
  else if(kind==='diamond'){c.strokeStyle=c2;c.lineWidth=3;for(var d=-4;d<8;d++){c.beginPath();c.moveTo(d*64,0);c.lineTo(d*64+256,256);c.stroke();c.beginPath();c.moveTo(d*64+256,0);c.lineTo(d*64,256);c.stroke();}c.fillStyle=c3;for(var a=0;a<5;a++)for(var b2=0;b2<5;b2++){c.beginPath();c.arc(a*64,b2*64,4,0,6.3);c.fill();}}
  else if(kind==='stars'){seedv=21;for(var s=0;s<14;s++){var x=sr()*w,y=sr()*h;c.fillStyle=s%3?c2:c3;if(s%4===0){c.beginPath();c.arc(x,y,12,0,6.3);c.fill();c.fillStyle=c1;c.beginPath();c.arc(x+6,y-3,10,0,6.3);c.fill();}else{c.save();c.translate(x,y);c.beginPath();for(var q=0;q<10;q++){var r=q%2?5:12,an=q*PI/5;c.lineTo(Math.sin(an)*r,-Math.cos(an)*r);}c.fill();c.restore();}}}
  else if(kind==='plaid'){c.fillStyle=c2;for(var x=0;x<w;x+=64)c.fillRect(x+10,0,26,h);for(var y=0;y<h;y+=64)c.fillRect(0,y+10,w,26);c.fillStyle=c3;for(var x2=0;x2<w;x2+=64)c.fillRect(x2+20,0,4,h);for(var y2=0;y2<h;y2+=64)c.fillRect(0,y2+20,w,4);}
  seedv=11;for(var i2=0;i2<500;i2++){c.fillStyle='rgba(0,0,0,'+(sr()*0.05)+')';c.fillRect(sr()*w,sr()*h,2,2);}});}
/* שטיח פרסי: קנבס ייחודי לכל שטיח */
function rugTex(w,h,pal){return C.canvasTex(w,h,function(c,W,H){c.fillStyle=pal[0];c.fillRect(0,0,W,H);
  var bw=Math.min(W,H)*0.07;c.fillStyle=pal[1];c.fillRect(bw,bw,W-2*bw,H-2*bw);c.strokeStyle=pal[2];c.lineWidth=3;c.strokeRect(bw*.5,bw*.5,W-bw,H-bw);c.strokeRect(bw*1.4,bw*1.4,W-2.8*bw,H-2.8*bw);
  var n=Math.round(Math.max(W,H)/(bw*1.3));for(var i=0;i<n;i++){var t=(i+.5)/n;[[W*t,bw*.5],[W*t,H-bw*.5]].forEach(function(p){c.fillStyle=pal[2];c.beginPath();c.moveTo(p[0],p[1]-bw*.3);c.lineTo(p[0]+bw*.3,p[1]);c.lineTo(p[0],p[1]+bw*.3);c.lineTo(p[0]-bw*.3,p[1]);c.fill();});var t2=(i+.5)/n;[[bw*.5,H*t2],[W-bw*.5,H*t2]].forEach(function(p){c.fillStyle=pal[2];c.beginPath();c.moveTo(p[0],p[1]-bw*.3);c.lineTo(p[0]+bw*.3,p[1]);c.lineTo(p[0],p[1]+bw*.3);c.lineTo(p[0]-bw*.3,p[1]);c.fill();});}
  var cx=W/2,cy=H/2,R=Math.min(W,H)*0.3;c.fillStyle=pal[3];c.beginPath();c.moveTo(cx,cy-R*1.2);c.lineTo(cx+R,cy);c.lineTo(cx,cy+R*1.2);c.lineTo(cx-R,cy);c.fill();c.fillStyle=pal[0];c.beginPath();c.moveTo(cx,cy-R*.8);c.lineTo(cx+R*.65,cy);c.lineTo(cx,cy+R*.8);c.lineTo(cx-R*.65,cy);c.fill();c.fillStyle=pal[2];c.beginPath();c.arc(cx,cy,R*.22,0,6.3);c.fill();c.fillStyle=pal[3];for(var k=0;k<8;k++){var a=k*PI/4;c.beginPath();c.arc(cx+Math.cos(a)*R*.4,cy+Math.sin(a)*R*.4,R*.05,0,6.3);c.fill();}
  seedv=17;for(var q=0;q<900;q++){c.fillStyle='rgba('+(sr()<.5?'0,0,0':'255,255,255')+','+sr()*0.06+')';c.fillRect(sr()*W,sr()*H,2,2);}
  c.fillStyle='#e8dcc0';for(var f=0;f<W;f+=6){c.fillRect(f,0,2,4);c.fillRect(f,H-4,2,4);}});}
function bookTex(seed,rows){return rt(512,256,function(c,w,h){c.fillStyle='#1a1008';c.fillRect(0,0,w,h);seedv=seed;var pal=['#6b1d1d','#1d3d6b','#2d5a2a','#7a5a1c','#4a2a5a','#0f5a58','#8a3a1a','#2a2a2a','#a07a2a','#5a1a3a'];
  var rh=h/rows;for(var r=0;r<rows;r++){var x=4;while(x<w-10){var bw=10+Math.floor(sr()*16),bh=rh*(0.62+sr()*0.34),y=(r+1)*rh-bh-6;var cl=pal[Math.floor(sr()*pal.length)];var lean=sr()<0.06;c.fillStyle=cl;c.fillRect(x,y,bw,bh);c.fillStyle='rgba(255,255,255,.12)';c.fillRect(x,y,3,bh);c.fillStyle='rgba(0,0,0,.25)';c.fillRect(x+bw-3,y,3,bh);c.fillStyle='#e6c26a';c.fillRect(x+1,y+6,bw-2,2);c.fillRect(x+1,y+bh-10,bw-2,2);if(bw>14){c.fillStyle='rgba(240,225,180,.75)';c.fillRect(x+bw/2-2,y+bh*0.3,4,bh*0.3);}x+=bw+1+(sr()<.12?10:0);}
    c.fillStyle='#3a2410';c.fillRect(0,(r+1)*rh-6,w,6);}});}
function curtainTex(c1,c2){return rt(128,128,function(c,w,h){for(var x=0;x<w;x+=16){var g=c.createLinearGradient(x,0,x+16,0);g.addColorStop(0,c1);g.addColorStop(.5,c2);g.addColorStop(1,c1);c.fillStyle=g;c.fillRect(x,0,16,h);}});}
function quiltTex(c1,c2,c3){return rt(256,256,function(c,w,h){c.fillStyle=c1;c.fillRect(0,0,w,h);c.strokeStyle=c2;c.lineWidth=3;for(var d=-4;d<9;d++){c.beginPath();c.moveTo(d*32,0);c.lineTo(d*32+256,256);c.stroke();c.beginPath();c.moveTo(d*32+256,0);c.lineTo(d*32,256);c.stroke();}c.fillStyle=c3;for(var a=0;a<8;a++)for(var b=0;b<8;b++){c.beginPath();c.arc(a*32+16,b*32+16,3,0,6.3);c.fill();}});}
/* שלט פליז */
function plaqueTex(txt,sub,w,h){return C.canvasTex(w||320,h||96,function(c,W,H){var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#c9a24a');g.addColorStop(.5,'#e8cb7a');g.addColorStop(1,'#a8822e');c.fillStyle=g;c.fillRect(0,0,W,H);c.strokeStyle='#6b4e12';c.lineWidth=3;c.strokeRect(5,5,W-10,H-10);c.fillStyle='#3a2606';c.textAlign='center';c.textBaseline='middle';c.direction='rtl';
  var fs=sub?34:40;c.font='bold '+fs+'px Arial, sans-serif';while(c.measureText(txt).width>W-34&&fs>14){fs-=2;c.font='bold '+fs+'px Arial, sans-serif';}c.fillText(txt,W/2,sub?H*0.34:H/2);
  if(sub){fs=24;c.font=fs+'px Arial, sans-serif';while(c.measureText(sub).width>W-34&&fs>11){fs-=1;c.font=fs+'px Arial, sans-serif';}c.fillText(sub,W/2,H*0.72);}});}
/* ---------- חומרים משותפים ---------- */
function panelTex(base){return rt(256,256,function(c,w,h){c.fillStyle=base;c.fillRect(0,0,w,h);seedv=8;for(var i=0;i<60;i++){c.strokeStyle='rgba(0,0,0,'+(0.05+sr()*0.08)+')';c.lineWidth=1+sr()*2;var y=sr()*h;c.beginPath();c.moveTo(0,y);c.lineTo(w,y+(sr()-.5)*8);c.stroke();}
  c.fillStyle='rgba(0,0,0,.22)';c.fillRect(0,0,w,10);c.fillRect(0,0,10,h);c.fillRect(w-10,0,10,h);c.fillRect(0,h-14,w,14);
  c.strokeStyle='rgba(0,0,0,.55)';c.lineWidth=4;c.strokeRect(34,34,w-68,h-68);c.strokeStyle='rgba(255,230,190,.28)';c.lineWidth=2;c.strokeRect(38,38,w-76,h-76);c.fillStyle='rgba(0,0,0,.08)';c.fillRect(40,40,w-80,h-80);});}
var tOak=oakTex('#a87a48',0.16),tOakDark=oakTex('#6b4526',0.2),tGrain=woodGrain('#a8794a');
var mPlast=tmat(plasterTex('#d9ccb0'),0.6,.95,0,0xffffff,true),mCeil=tmat(plasterTex('#e9dfc8'),0.5,.95,0,0xffffff,true);
var mWalnut=tmat(tGrain,1.1,.6,0,0x6a3d1e),mOak=tmat(tGrain,1.1,.7,0,0xc89a5e),mMaho=tmat(tGrain,1.1,.55,0,0x7a2e1a),mPine=tmat(tGrain,1.1,.8,0,0xe6c38a),mEbony=tmat(tGrain,1.1,.4,0,0x2a1a12),mWhiteWood=tmat(tGrain,1.1,.7,0,0xf2ede2);
var mPanel=tmat(panelTex('#6a4020'),1,.7,0,0xffffff,true),mPanelW=tmat(panelTex('#d8d0c0'),1,.7,0,0xffffff,true),mPanelB=tmat(panelTex('#1c3350'),1,.7,0,0xffffff,true);
var mBrass=col(0xd4a63c,.32,.85),mSilver=col(0xc4c8d0,.3,.85),mCopper=col(0xb8682e,.4,.8),mBlack=col(0x16141a,.6,.1),mCream=col(0xece2cc,.8),mWhite=col(0xf2f0ea,.5),mGlassBlue=col(0x9ac4e0,.2,.1);
var mRed=col(0x8a1a26,.9),mVelvet=col(0x6a1428,.95),mNavy=col(0x1e3158,.9),mGreenL=col(0x2c5a3c,.7),mLeaf=col(0x2f6a2a,.8),mLeaf2=col(0x3e8a34,.8),mPot=col(0xa5522e,.8),mSoil=col(0x3a2a1a,1);
var mFlameGlow=col(0xffe9b0,.5,0,0xffb84a,1.4),mShade=col(0xf3d9a0,.9,0,0xffc070,.85),mLampOn=col(0xfff0c8,.5,0,0xffd890,1.2);
var mMirror=new T.MeshBasicMaterial({map:C.canvasTex(128,256,function(c,w,h){var g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,'#9fb4c8');g.addColorStop(.35,'#e8f0f6');g.addColorStop(.5,'#b4c6d6');g.addColorStop(1,'#5a6e82');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='rgba(255,255,255,.35)';c.beginPath();c.moveTo(0,h*.55);c.lineTo(w*.55,0);c.lineTo(w*.8,0);c.lineTo(0,h*.8);c.fill();})});
mMirror.userData.uvk=null;
/* חלונות: שלוש תמונות לילה */
function nightTex(v){return C.canvasTex(256,320,function(c,W,H){var gr=c.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#050b22');gr.addColorStop(.7,'#16264a');gr.addColorStop(1,'#243a5e');c.fillStyle=gr;c.fillRect(0,0,W,H);seedv=40+v;
  for(var i=0;i<70;i++){c.fillStyle='rgba(255,255,255,'+(0.35+sr()*0.65)+')';c.fillRect(sr()*W,sr()*H*0.7,1.5+(sr()<.1?1:0),1.5);}
  var mx=v===0?W*.72:v===1?W*.28:W*.5,my=H*(v===2?.3:.2);c.fillStyle='rgba(255,245,200,.15)';c.beginPath();c.arc(mx,my,44,0,6.3);c.fill();c.fillStyle='#f6efcf';c.beginPath();c.arc(mx,my,22,0,6.3);c.fill();if(v<2){c.fillStyle='#0a1430';c.beginPath();c.arc(mx+(v?-9:9),my-5,18,0,6.3);c.fill();}
  if(v===1){c.fillStyle='rgba(120,140,190,.28)';[[40,100,70],[150,130,60],[200,70,50]].forEach(function(p){c.beginPath();c.ellipse(p[0],p[1],p[2],14,0,0,6.3);c.fill();});}
  c.fillStyle='#08130e';c.beginPath();c.moveTo(0,H);c.lineTo(0,H*.74);c.bezierCurveTo(W*.25,H*.66,W*.5,H*.78,W*.75,H*.7);c.lineTo(W,H*.72);c.lineTo(W,H);c.fill();
  c.fillStyle='#0b1a12';for(var t=0;t<8;t++){var tx=t*W/7,ty=H*(.78+(t%3)*.02);c.beginPath();c.moveTo(tx,ty);c.lineTo(tx+10,ty+34);c.lineTo(tx-10,ty+34);c.fill();}
  for(var k=0;k<7;k++){c.fillStyle='rgba(255,'+(190+Math.floor(sr()*40))+',110,.9)';c.fillRect(W*(.1+sr()*.8),H*(.82+sr()*.12),5,5);}
  if(v===2){c.fillStyle='#10161e';c.fillRect(W*.62,H*.58,26,60);c.fillRect(W*.58,H*.52,10,20);c.fillRect(W*.7,H*.5,10,26);c.fillStyle='#ffcf6a';c.fillRect(W*.65,H*.64,5,7);c.fillRect(W*.7,H*.58,4,6);}});}
var mNight=[0,1,2].map(function(v){return new T.MeshBasicMaterial({map:nightTex(v)});});
var mCurtA=tmat(curtainTex('#6a1a2a','#a03a4c'),1,.95,0,0xffffff,true),mCurtB=tmat(curtainTex('#1d3b66','#3a64a0'),1,.95,0,0xffffff,true),mCurtC=tmat(curtainTex('#2c5a3c','#4c8a5c'),1,.95,0,0xffffff,true),mCurtD=tmat(curtainTex('#8a6a1c','#d8b048'),1,.95,0,0xffffff,true);
/* ---------- מבנה ---------- */
var HALL=[-3,3,-33.8,-16.2];
var DEFS=[
 {id:'f2_master',name:'חדר השינה הראשי',emoji:'🛏️',b:[-11.8,-3.4,-21.6,-16.2],door:{w:'E',at:-18.9},wp:paper('stripe','#7a2a3a','#8e3a4a','#d8b868'),fl:[tOak,0xffffff],crown:0xefe2c8,win:[{w:'W',at:-18.9}]},
 {id:'f2_bath',name:'חדר האמבטיה',emoji:'🛁',b:[-11.8,-3.4,-25.6,-22.0],door:{w:'E',at:-23.8},wp:paper('dots','#d6e6ee','#bcd6e4','#ffffff'),fl:[tileTex('#f2f2ee','#7a8088',4),0xffffff],wain:{m:null,h:1.5,tile:true},win:[{w:'W',at:-23.8}]},
 {id:'f2_work',name:'סדנת היודאיקה והתפירה',emoji:'🧵',b:[-11.8,-3.4,-29.8,-26.0],door:{w:'E',at:-27.9},wp:paper('diamond','#a88a4e','#b89a5a','#e8d090'),fl:[tOak,0xd8c0a0],crown:0xe8dcc0,win:[{w:'W',at:-27.9}]},
 {id:'f2_balc',name:'המרפסת',emoji:'🌙',b:[-11.8,-3.4,-33.8,-30.2],door:{w:'E',at:-32.0},wp:null,fl:[tOakDark,0xa8a8a0],outdoor:true},
 {id:'f2_nurs',name:'חדר הילדים',emoji:'🧸',b:[3.4,11.8,-20.8,-16.2],door:{w:'W',at:-18.5},wp:paper('stars','#27406e','#f4d46a','#ffffff'),fl:[tOak,0xfff0d8],crown:0xf4eedc,win:[{w:'E',at:-18.5}]},
 {id:'f2_lib',name:'ספריית העיון והמשרד',emoji:'📚',b:[3.4,11.8,-26.2,-21.2],door:{w:'W',at:-23.7},wp:paper('diamond','#1f3a2a','#2a4c38','#b89a4a'),fl:[tOakDark,0xe0c8a8],crown:0x6a4020,win:[{w:'E',at:-23.7}]},
 {id:'f2_music',name:'חדר המוזיקה',emoji:'🎹',b:[3.4,11.8,-30.2,-26.6],door:{w:'W',at:-28.4},wp:paper('damask','#4a1a24','#5e2630','#c9a24a'),fl:[tOak,0xd8b890],crown:0xe8dcc0,win:[{w:'E',at:-28.4}]},
 {id:'f2_games',name:'חדר המשחקים',emoji:'🎲',b:[3.4,11.8,-33.8,-30.6],door:{w:'W',at:-32.2},wp:paper('plaid','#1f3350','#2a4570','#e0b040'),ws:.5,fl:[tOakDark,0xc8d0e0],crown:0xe8dcc0,win:[{w:'E',at:-32.2}]}
];
var DEF={};DEFS.forEach(function(d){DEF[d.id]=d;d.mWp=d.wp?tmat(d.wp,1/(d.ws||1.0),.92,0,0xffffff,true):null;d.mFl=tmat(d.fl[0],.5,.55,0,d.fl[1],true);});
var mTileWall=tmat(subway('#f4f4f0','#9aa4ac'),1/1.0,.35,0,0xffffff,true);
var mHallWp=tmat(paper('damask','#1f4a52','#2a6068','#d8b060'),1/1.1,.9,0,0xffffff,true);
var mHallFl=tmat(checkerTex('#e4dac0','#7a6a52',true),1/1.2,.3,.1,0xffffff,true);
var mCorrWp=mHallWp,mStone=tmat(plasterTex('#8a8070'),.5,1,0,0xffffff,true);
function planeAt(ax,f,nrm,m,len,h,mid,yc){if(ax==='x')Pl(m,len,h,f,yc,mid,nrm>0?PI/2:-PI/2);else Pl(m,len,h,mid,yc,f,nrm>0?0:PI);}
function boxAt(ax,f,nrm,m,len,dep,y,h,mid,shift){var s=shift||0;if(ax==='x')B(m,dep,h,len,f+nrm*(dep/2+s),y,mid);else B(m,len,h,dep,mid,y,f+nrm*(dep/2+s));}
/* פני קיר: נייר קיר, לוחות עץ, פרופילים, משקופים. o: wp,y1,gaps,wain,wainH,tile,trim */
function wface(ax,f,a,b,nrm,o){
  var y1=o.y1||3.2,gaps=(o.gaps||[]).slice().sort(function(p,q){return p.c-q.c;}),cur=a,segs=[];
  gaps.forEach(function(g){segs.push([cur,g.c-g.w/2,0]);segs.push([g.c-g.w/2,g.c+g.w/2,1,g]);cur=g.c+g.w/2;});segs.push([cur,b,0]);
  var off=0.012*nrm,tr=o.trim||mWalnut;
  segs.forEach(function(s){var len=s[1]-s[0];if(len<0.02)return;var mid=(s[0]+s[1])/2;
    if(s[2]===0){
      if(o.wp)planeAt(ax,f+off,nrm,o.wp,len,y1,mid,y1/2);
      if(o.wain){var wh=o.wainH||1.0;planeAt(ax,f+off*2,nrm,o.wain,len,wh,mid,wh/2);boxAt(ax,f,nrm,tr,len,0.05,wh-0.03,0.07,mid);
        if(!o.tile)boxAt(ax,f,nrm,tr,len,0.04,0,0.14,mid);else boxAt(ax,f,nrm,mBrass,len,0.04,wh-0.06,0.04,mid);}
      else if(!o.nobase)boxAt(ax,f,nrm,tr,len,0.04,0,0.14,mid);
    }else{var g=s[3],gh=g.h||2.4;
      if(o.wp)planeAt(ax,f+off,nrm,o.wp,len,y1-gh,mid,(y1+gh)/2);
      boxAt(ax,f,nrm,tr,0.1,0.05,0,gh,s[0]-0.0);boxAt(ax,f,nrm,tr,0.1,0.05,0,gh,s[1]+0.0);
      boxAt(ax,f,nrm,tr,len+0.2,0.06,gh,0.1,mid);}
  });
}
function wcore(ax,f0,f1,a,b,gaps,y1,m){
  y1=y1||3.2;gaps=(gaps||[]).slice().sort(function(p,q){return p.c-q.c;});var cur=a,t=f1-f0,fm=(f0+f1)/2;
  function seg(s0,s1,y0,y2){if(s1-s0<0.02)return;var mid=(s0+s1)/2;if(ax==='x')B(m,t,y2-y0,s1-s0,fm,y0,mid);else B(m,s1-s0,y2-y0,t,mid,y0,fm);}
  gaps.forEach(function(g){seg(cur,g.c-g.w/2,0,y1);var gh=g.h||2.4;seg(g.c-g.w/2,g.c+g.w/2,gh,y1);cur=g.c+g.w/2;});seg(cur,b,0,y1);
}
var GW=1.3;
function doorsOf(w,list){return list.map(function(d){return {c:d.at,w:GW,h:2.4};});}
var wDoors=[-18.9,-23.8,-27.9,-32.0].map(function(z){return {c:z,w:GW,h:2.4};}),eDoors=[-18.5,-23.7,-28.4,-32.2].map(function(z){return {c:z,w:GW,h:2.4};});
var ZB=-28.6; /* גבול חלל המדרגות הגבוה */
function splitGaps(gaps,lo,hi){return gaps.filter(function(g){return g.c>lo&&g.c<hi;});}
/* קירות עבים + פנים */
(function(){
  var H1=3.2,H2=3.2;
  /* ליבות בין האולם לחדרי הצדדים */
  wcore('x',-3.4,-3.0,-28.6,-16.2,splitGaps(wDoors,-28.6,-16),H1,mPlast);wcore('x',-3.4,-3.0,-33.8,-28.6,splitGaps(wDoors,-34,-28.6),H2,mPlast);
  wcore('x',3.0,3.4,-28.6,-16.2,splitGaps(eDoors,-28.6,-16),H1,mPlast);wcore('x',3.0,3.4,-33.8,-28.6,splitGaps(eDoors,-34,-28.6),H2,mPlast);
  /* מחיצות בין חדרים באותו צד */
  [[-22.0,-21.6],[-26.0,-25.6],[-30.2,-29.8]].forEach(function(z){wcore('z',z[0],z[1],-11.8,-3.4,[],H1,mPlast);});
  [[-21.2,-20.8],[-26.6,-26.2],[-30.6,-30.2]].forEach(function(z){wcore('z',z[0],z[1],3.4,11.8,[],H1,mPlast);});
  /* קירות חוץ */
  wcore('x',-12,-11.8,-30.2,-16,[],H1,mStone);wcore('x',11.8,12,-34,-16,[],H1,mStone);
  wcore('z',-16.2,-16.0,-12,12,[{c:0,w:2.4,h:2.6}],H1,mStone);wcore('z',-34,-33.8,-3.4,12,[{c:0,w:2.0,h:2.6}],H2,mStone);
  /* האולם */
  var hw={wp:mHallWp,wain:mPanel,wainH:1.0,trim:mWalnut};
  wface('x',-3.0,-28.6,-16.2,1,{wp:mHallWp,wain:mPanel,wainH:1.0,gaps:splitGaps(wDoors,-28.6,-16),trim:mWalnut,y1:H1});
  wface('x',-3.0,-33.8,-28.6,1,{wp:mHallWp,wain:mPanel,wainH:1.0,gaps:splitGaps(wDoors,-34,-28.6),trim:mWalnut,y1:H2});
  wface('x',3.0,-28.6,-16.2,-1,{wp:mHallWp,wain:mPanel,wainH:1.0,gaps:splitGaps(eDoors,-28.6,-16),trim:mWalnut,y1:H1});
  wface('x',3.0,-33.8,-28.6,-1,{wp:mHallWp,wain:mPanel,wainH:1.0,gaps:splitGaps(eDoors,-34,-28.6),trim:mWalnut,y1:H2});
  wface('z',-16.2,-3,3,-1,{wp:mHallWp,wain:mPanel,wainH:1.0,gaps:[{c:0,w:2.4,h:2.6}],trim:mWalnut,y1:H1});
  wface('z',-33.8,-3,3,1,{wp:mHallWp,wain:mPanel,wainH:1.0,gaps:[{c:0,w:2.0,h:2.6}],trim:mWalnut,y1:H2});
  /* קורת מעבר בין תקרה נמוכה לגבוהה */
  /* מסדרון חיבור מהמגדל */
  wface('x',-1.2,-16.2,-14.4,1,{wp:mCorrWp,wain:mPanel,wainH:1.0,y1:H1});wface('x',1.2,-16.2,-14.4,-1,{wp:mCorrWp,wain:mPanel,wainH:1.0,y1:H1});
  /* פירים */
  [[-1.25,-1.2],[1.2,1.25]].forEach(function(p){B(mPlast,0.05,H1+0.6,6.0,(p[0]+p[1])/2,-0.6,-11.4);B(mPlast,0.05,H1+0.6,1.8,(p[0]+p[1])/2,-0.6,-15.3);});
  wface('x',-1.2,-14.4,-8.4,1,{wp:mCorrWp,wain:mPanel,wainH:1.0,y1:H1});wface('x',1.2,-14.4,-8.4,-1,{wp:mCorrWp,wain:mPanel,wainH:1.0,y1:H1});B(mPlast,2.5,H1+0.6,0.1,0,-0.6,-8.4);
  /* חדרי הצד */
  DEFS.forEach(function(d){
    var b=d.b,g=d.door.w==='E'?[{c:d.door.at,w:GW,h:2.4}]:null,gW=d.door.w==='W'?[{c:d.door.at,w:GW,h:2.4}]:null;
    var o={wp:d.mWp,trim:d.id==='f2_lib'?mEbony:mWalnut,y1:H1,wain:d.id==='f2_bath'?mTileWall:(d.id==='f2_nurs'?mPanelW:(d.id==='f2_lib'?mPanel:(d.id==='f2_master'||d.id==='f2_music'||d.id==='f2_games'||d.id==='f2_work'?mPanel:null))),wainH:d.id==='f2_bath'?1.5:1.0,tile:d.id==='f2_bath'};
    if(d.id==='f2_nurs')o.trim=mWhiteWood;if(d.id==='f2_games')o.wain=mPanelB;
    function oo(gp){var q={};for(var k in o)q[k]=o[k];q.gaps=gp||[];return q;}
    if(!d.outdoor){
      wface('x',b[0],b[2],b[3],1,oo(gW));wface('x',b[1],b[2],b[3],-1,oo(g));wface('z',b[2],b[0],b[1],1,oo());wface('z',b[3],b[0],b[1],-1,oo());
    }else{ /* מרפסת: רק קיר מזרחי (בית) ודרומי */
      var os={wp:mStone,trim:mWalnut,y1:H1,nobase:true};
      wface('x',b[1],b[2],b[3],-1,{wp:mStone,trim:mWalnut,y1:H1,gaps:g,nobase:false});wface('z',b[3],b[0],b[1],-1,os);
    }
  });
})();
/* ---------- רצפות, תקרות, פרופילי כתר, חלונות ---------- */
var mCrown=col(0xefe3c8,.7);
function floorCeil(b,mFl,mCe,noCeil,h){var w=b[1]-b[0],d=b[3]-b[2],cx=(b[0]+b[1])/2,cz=(b[2]+b[3])/2;
  Pl(mFl,w,d,cx,0,cz,0,-PI/2);if(!noCeil){Pl(mCe||mCeil,w,d,cx,h||3.2,cz,0,PI/2);
    var hh=h||3.2;B(mCrown,w,0.12,0.1,cx,hh-0.12,b[2]+0.05);B(mCrown,w,0.12,0.1,cx,hh-0.12,b[3]-0.05);B(mCrown,0.1,0.12,d,b[0]+0.05,hh-0.12,cz);B(mCrown,0.1,0.12,d,b[1]-0.05,hh-0.12,cz);}}
DEFS.forEach(function(d){floorCeil(d.b,d.mFl,null,!!d.outdoor);});
/* אולם: רצפה, תקרה נמוכה וגבוהה */
floorCeil(HALL,mHallFl,mCeil,false,3.2);
/* מסדרון חיבור + פיר */
Pl(mHallFl,2.4,1.8,0,0,-15.3,0,-PI/2);Pl(mCeil,2.4,7.8,0,3.2,-12.3,0,PI/2);
/* משקופי סף פליז בדלתות */
wDoors.forEach(function(g){B(mBrass,0.5,0.025,GW,-3.2,0,g.c);});eDoors.forEach(function(g){B(mBrass,0.5,0.025,GW,3.2,0,g.c);});
B(mBrass,GW+0.4,0.025,0.4,0,0,-16.1);
/* חלון לילה עם וילונות */
function wrot(ax,nrm){return ax==='x'?(nrm>0?PI/2:-PI/2):(nrm>0?0:PI);}
function win(ax,f,nrm,at,y,w,h,v,cm){var x=ax==='x'?f:at,z=ax==='x'?at:f;
  F(x,0,z,wrot(ax,nrm),function(){
    Pl(mNight[v%3],w,h,0,y,0.02,0);
    var fr=mWhiteWood;B(fr,w+0.24,0.1,0.1,0,y+h/2,0.05);B(fr,0.1,h,0.1,-w/2-0.07,y-h/2,0.05);B(fr,0.1,h,0.1,w/2+0.07,y-h/2,0.05);B(fr,w+0.24,0.08,0.1,0,y-h/2-0.08,0.05);
    B(fr,0.04,h,0.05,0,y-h/2,0.05);B(fr,w,0.04,0.05,0,y,0.05);
    B(mWalnut,w+0.5,0.06,0.2,0,y-h/2-0.14,0.12);
    CyX(mBrass,0.02,w+1.3,0,y+h/2+0.3,0.14,8);Sp(mBrass,0.04,0.04,0.04,-(w+1.3)/2,y+h/2+0.3,0.14);Sp(mBrass,0.04,0.04,0.04,(w+1.3)/2,y+h/2+0.3,0.14);
    [-1,1].forEach(function(s){var cx=s*(w/2+0.38);B(cm,0.62,h+0.55,0.1,cx,y-h/2-0.28,0.13);B(cm,0.5,0.16,0.14,cx,y-h/2-0.28,0.2);
      Cy(mBrass,0.03,0.05,cx*0.82,y-0.1,0.2,8,PI/2,0);});
    B(cm,w+1.0,0.22,0.16,0,y+h/2+0.1,0.15);B(mBrass,w+1.0,0.02,0.17,0,y+h/2-0.01,0.15);
  });}
DEFS.forEach(function(d,i){(d.win||[]).forEach(function(w){var ax='x',f=w.w==='W'?d.b[0]:d.b[1],nrm=w.w==='W'?1:-1;
  win(ax,f,nrm,w.at,1.65,1.1,1.45,i,[mCurtA,mCurtB,mCurtD,mCurtC][i%4]);});});
win('z',-33.8,1,-2.0,1.8,0.7,1.3,0,mCurtB);win('z',-33.8,1,2.0,1.8,0.7,1.3,2,mCurtB);
/* ---------- מדרגות מהמגדל (קומת קרקע), מדרגות לעליית הגג, חדרים וחיבורים ---------- */
var mStep=tmat(plasterTex('#a09482'),1,.9,0,0xffffff,true),mRunner=col(0x7a1424,.95);
var tmpL=L;L=layers.gr;
(function(){
  var n=18,run=8.8/n,z0=-5.6;
  for(var i=0;i<n;i++){var top=(i+1)*0.2,zf=z0-i*run-run/2;B(mStep,2.0,top,run,0,0,zf);B(mRunner,0.9,0.02,run*0.98,0,top,zf);B(mBrass,0.9,0.015,0.03,0,top+0.01,zf+run/2-0.02);}
  [-1,1].forEach(function(s){
    for(var k=0;k<=6;k++){var zz=z0-0.3-k*1.4,yy=Math.min(3.6,(z0-zz)/8.8*3.6+0.2);Cy(mBrass,0.03,0.95,s*0.93,yy,zz,8);Sp(mBrass,0.05,0.05,0.05,s*0.93,yy+0.97,zz);}
    B(mWalnut,0.07,0.07,Math.sqrt(8.8*8.8+3.6*3.6),s*0.93,(1.8+0.97)-0.035,-10.0,0,0,0.3888);
    B(mWalnut,0.14,0.45,8.8,s*1.02,0,-10,0);
  });
  var mD=C.dark;
  Pl(mD,2.4,9.5,-2.4,3.2,-9.65,0,PI/2);Pl(mD,2.4,9.5,2.4,3.2,-9.65,0,PI/2);Pl(mD,2.4,3.5,0,3.2,-6.65,0,PI/2);
  B(mWalnut,2.5,0.14,0.14,0,3.14,-8.4);
})();
L=tmpL;
/* הסתרת תקרת המבוא המקורית, כדי לפתוח את פיר המדרגות */
(function(){var tc=null;S.children.forEach(function(o){if(o.isMesh&&o.geometry&&o.geometry.type==='PlaneGeometry'&&o.geometry.parameters&&Math.abs(o.geometry.parameters.width-7.2)<.01&&Math.abs(o.geometry.parameters.height-9.5)<.01&&Math.abs(o.position.y-3.2)<.01)tc=o;});if(tc)tc.visible=false;C.f2={towerCeiling:tc};})();
/* ---------- רישום חדרים וחיבורי הליכה ---------- */
C.addConn({room:'tower',rect:[-1,1,-14.4,-5.6],ramp:{axis:'z',a:[-14.4,3.6],b:[-5.6,0]}});
C.addRoom({id:'f2_hall',name:'גלריית האבות',emoji:'🖼️',floor:2,y:3.6,b:HALL,spawn:[0,-18.2,0],cx:0,cz:-25});
C.addConn({room:'f2_hall',rect:[-1,1,-16.5,-14.3]});
DEFS.forEach(function(d){var b=d.b;C.addRoom({id:d.id,name:d.name,emoji:d.emoji,floor:2,y:3.6,b:b,spawn:d.door.w==='E'?[b[1]-1.0,d.door.at,PI/2]:[b[0]+1.0,d.door.at,-PI/2],cx:(b[0]+b[1])/2,cz:(b[2]+b[3])/2});
  C.addConn({room:d.id,rect:d.door.w==='E'?[-3.5,-2.9,d.door.at-0.55,d.door.at+0.55]:[2.9,3.5,d.door.at-0.55,d.door.at+0.55]});});
C.addConn({room:'f2_hall',rect:[-1,1,-34.15,-33.7]});
/* ===================== עיצוב ואביזרים (הכול בתוך atY) ===================== */
C.atY(Y0,function(){
var LIGHTS=[],flames=[],cats=[];
function PL(x,y,z,color,inten,dist){var l=new T.PointLight(color,inten,dist||9,1.6);l.position.set(x,y,z);S.add(l);LIGHTS.push(l);return l;}
var gTex=C.canvasTex(64,64,function(c){var g=c.createRadialGradient(32,32,1,32,32,31);g.addColorStop(0,'rgba(255,245,200,1)');g.addColorStop(.3,'rgba(255,190,90,.6)');g.addColorStop(1,'rgba(255,140,40,0)');c.fillStyle=g;c.fillRect(0,0,64,64);});
var sprM=new T.SpriteMaterial({map:gTex,blending:T.AdditiveBlending,depthWrite:false,transparent:true,fog:true});
function glow(x,y,z,s,flick){var sp=new T.Sprite(sprM);sp.position.set(x,y,z);sp.scale.set(s,s,1);S.add(sp);if(flick)flames.push({sp:sp,s:s,p:Math.random()*6});return sp;}
function plantB(x,z,s,k){s=s||1;F(x,0,z,0,function(){Cn(mPot,.2*s,.15*s,.3*s,0,0,0,10);Cy(mSoil,.19*s,.02*s,0,.29*s,0,10);
  if(k==='ficus'){Cy(col(0x5a3a22,.9),.03*s,1.1*s,0,.3*s,0,6);for(var i=0;i<9;i++){var a=i*2.4;addG(i%2?mLeaf:mLeaf2,gSph(),Math.cos(a)*.28*s,(1.3+(i%4)*.18)*s,Math.sin(a)*.28*s,0,0,0,.22*s,.18*s,.22*s);}}
  else if(k==='cactus'){Cy(mLeaf,.1*s,.5*s,0,.3*s,0,8);Sp(mLeaf,.1*s,.1*s,.1*s,0,.8*s,0);Cy(mLeaf,.05*s,.25*s,.13*s,.5*s,0,8);Sp(mLeaf,.05*s,.05*s,.05*s,.13*s,.76*s,0);}
  else{for(var j=0;j<10;j++){var an=j*0.63,lean=.75;addG(j%2?mLeaf:mLeaf2,gSph(),Math.cos(an)*.12*s,(.55+(j%3)*.1)*s,Math.sin(an)*.12*s,Math.sin(an)*lean,0,-Math.cos(an)*lean,.05*s,.3*s,.1*s);}}
});}
function candle(x,y,z,h,lit){Cy(mCream,.016,h,x,y,z,8);if(lit!==false){Sp(mFlameGlow,.011,.024,.011,x,y+h+.02,z);}}
function cstick(x,y,z,h,lit){h=h||.28;Cy(mBrass,.055,.02,x,y,z,10);Cy(mBrass,.015,h*.7,x,y+.02,z,8);Sp(mBrass,.03,.03,.03,x,y+h*.4,z);Cy(mBrass,.03,.025,x,y+h*.7,z,10);candle(x,y+h*.72,z,.12,lit);}
function tlamp(x,y,z,s){s=s||1;Cy(mBrass,.07*s,.03*s,x,y,z,10);Cy(mBrass,.015*s,.28*s,x,y+.03*s,z,8);Sp(mBrass,.04*s,.04*s,.04*s,x,y+.18*s,z);Cn(mShade,.2*s,.12*s,.22*s,x,y+.3*s,z,12);}
function vase(x,y,z,s,m,fl){s=s||1;Sp(m,.09*s,.12*s,.09*s,x,y+.12*s,z);Cy(m,.04*s,.1*s,x,y+.2*s,z,10);Cn(m,.04*s,.07*s,.05*s,x,y+.3*s,z,10);
  if(fl){var cs=[0xd23a4a,0xf0c040,0xf4f0e8,0xc060d0];for(var i=0;i<6;i++){var a=i*1.1;Cy(mLeaf,.005*s,.22*s,x+Math.cos(a)*.03*s,y+.32*s,z+Math.sin(a)*.03*s,4,Math.sin(a)*.4,-Math.cos(a)*.4);Sp(col(cs[i%4],.8),.035*s,.03*s,.035*s,x+Math.cos(a)*.1*s,y+.55*s,z+Math.sin(a)*.1*s);}}}
function bookStack(x,y,z,n,ry){var cs=[0x6b1d1d,0x1d3d6b,0x2d5a2a,0x7a5a1c,0x4a2a5a,0x0f5a58];F(x,y,z,ry||0,function(){var yy=0;for(var i=0;i<n;i++){var h=.04+(i%3)*.012;B(col(cs[(i*2+n)%6],.85),.22-(i%2)*.03,h,.16,(i%3-1)*.012,yy,0,(i%3-1)*.15);B(mCream,.2,h*.6,.15,(i%3-1)*.012+.005,yy+h*.2,.004,(i%3-1)*.15);yy+=h;}});}
function hanukkiah(x,y,z,s,lit,ry){s=s||1;var ord=[4,3,5,2,6,1,7,0,8];F(x,y,z,ry||0,function(){B(mBrass,.5*s,.03*s,.14*s,0,0,0);Cy(mBrass,.025*s,.2*s,0,.03*s,0,8);Cy(mBrass,.05*s,.04*s,0,.23*s,0,10);
  B(mBrass,.46*s,.025*s,.04*s,0,.24*s,0);for(var i=0;i<9;i++){var xx=(i-4)*.052*s,sh=(i===4),yb=sh?.3*s:.265*s;Cy(mBrass,.012*s,.02*s,xx,.24*s,0,6);Cy(mBrass,.016*s,.03*s,xx,yb-.01*s,0,8);B(mCream,.018*s,.07*s,.018*s,xx,yb+.02*s,0);}
  for(var k=0;k<Math.min(9,lit+1);k++){var j=ord[k],sh2=(j===4);Sp(mFlameGlow,.011*s,.025*s,.011*s,(j-4)*.052*s,(sh2?.3:.265)*s+.11*s,0);}
  Sp(mBrass,.03*s,.03*s,.03*s,0,.34*s,0);});}
function clockTexF(){return C.canvasTex(128,128,function(c,w,h){c.fillStyle='#f4ecd8';c.beginPath();c.arc(64,64,62,0,6.3);c.fill();c.strokeStyle='#3a2a14';c.lineWidth=3;c.stroke();c.fillStyle='#2a1a0a';c.font='bold 16px serif';c.textAlign='center';c.textBaseline='middle';for(var i=1;i<=12;i++){var a=i*Math.PI/6;c.fillText(String(i),64+Math.sin(a)*48,64-Math.cos(a)*48);}c.fillStyle='#c0392b';c.beginPath();c.arc(64,64,4,0,6.3);c.fill();});}
var mClockFace=new T.MeshBasicMaterial({map:clockTexF(),transparent:true,alphaTest:.5});
var hands=[];
function wallClock(x,y,z,ry,r){F(x,y,z,ry,function(){CyZ(mWalnut,r+.04,.06,0,0,0,20);CyZ(mBrass,r+.05,.02,0,0,.03,20);Pl(mClockFace,r*2,r*2,0,0,.062,0);
  B(mBlack,.012,r*.7,.01,0,0,.07,0,.0);B(mBlack,r*.5,.012,.01,r*.25,-.006,.072,0);});}
function bshelf(x,z,ry,w,h,seed,hd){hd=hd||.32;F(x,0,z,ry,function(){
  B(mWalnut,w,.1,hd,0,0,0);B(mWalnut,.06,h,hd,-w/2+.03,0,0);B(mWalnut,.06,h,hd,w/2-.03,0,0);B(mWalnut,w,.08,hd+.06,0,h-.08,0);B(mWalnut,w+.1,.06,hd+.1,0,h,0);
  B(col(0x1a1008,1),w-.1,h-.1,.02,0,.1,-hd/2+.02);
  var rows=Math.max(3,Math.floor((h-.2)/.36)),rh=(h-.18)/rows;for(var i=1;i<rows;i++)B(mWalnut,w-.1,.03,hd-.02,0,.1+i*rh-.015,0);
  var bm=new T.MeshStandardMaterial({map:bookTex(seed,rows),roughness:.9});
  Pl(bm,w-.1,h-.18,0,.1+(h-.18)/2+.0,hd/2-.06,0);
  B(mWalnut,w+.06,.12,hd+.08,0,0,0);});}
function chairB(x,z,ry,m,cm){F(x,0,z,ry,function(){B(m,.46,.05,.44,0,.44,0);B(cm,.4,.06,.38,0,.49,0);[[-.2,-.19],[.2,-.19],[-.2,.19],[.2,.19]].forEach(function(p){Cy(m,.02,.44,p[0],0,p[1],6);});B(m,.46,.5,.04,0,.5,-.2);B(cm,.36,.4,.03,0,.55,-.17);});}
function armchair(x,z,ry,m,leg){F(x,0,z,ry,function(){B(m,.9,.3,.85,0,.15,0);Sp(m,.45,.06,.42,0,.47,.0);B(m,.9,.62,.2,0,.3,-.33);Sp(m,.45,.12,.12,0,.92,-.33);
  [-1,1].forEach(function(s){B(m,.16,.38,.82,s*.38,.2,0);Cy(m,.08,.82,s*.38,.55,0,8,PI/2,0);Sp(m,.08,.08,.08,s*.38,.57,.4);});
  [[-.35,-.33],[.35,-.33],[-.35,.33],[.35,.33]].forEach(function(p){Cy(leg||mWalnut,.03,.15,p[0],0,p[1],6);});});}
function tableR(x,z,w,d,h,m,ry){F(x,0,z,ry||0,function(){B(m,w,.05,d,0,h-.05,0);B(mBrass,w+.01,.012,d+.01,0,h-.05,0);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(s){Cy(m,.035,h-.05,s[0]*(w/2-.08),0,s[1]*(d/2-.08),8);});B(m,w-.2,.06,.04,0,h-.12,d/2-.08);B(m,w-.2,.06,.04,0,h-.12,-d/2+.08);});}
function rug(x,z,w,d,ry,pal,y){var t=rugTex(256,Math.round(256*d/w),pal),m=new T.MeshStandardMaterial({map:t,roughness:1});F(x,y||0.012,z,ry||0,function(){Pl(m,w,d,0,.003,0,0,-PI/2);B(col(0x0a0a0a,1),w,.004,d,0,-.004,0);});}
function hang(x,y,z,ry,w,h,drawFn,tw,th,fm){fm=fm||mBrass;var t=C.canvasTex(tw||256,th||Math.round((tw||256)*h/w),drawFn);var m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t,color:0xd8d4cc}));
  var g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry;m.position.z=.035;g.add(m);S.add(g);
  F(x,y,z,ry,function(){var fw=.07;B(fm,w+fw*2,fw,.07,0,h/2,0);B(fm,w+fw*2,fw,.07,0,-h/2-fw,0);B(fm,fw,h,.07,-w/2-fw/2,-h/2,0);B(fm,fw,h,.07,w/2+fw/2,-h/2,0);B(mBlack,w,h,.02,0,-h/2,.0);});
  return m;}
function plaque(x,y,z,ry,w,txt,sub){var t=plaqueTex(txt,sub,Math.round(w*400),Math.round(w*400*(sub?.3:.22)));var h=w*(sub?.3:.22);var m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map:t,roughness:.35,metalness:.5}));var g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry;m.position.z=.02;g.add(m);S.add(g);return g;}
function bird(x,y,z,ry,s,c1,c2){F(x,y,z,ry,function(){Sp(col(c1,.7),.07*s,.09*s,.07*s,0,0,0);Sp(col(c1,.7),.05*s,.05*s,.05*s,0,.1*s,.03*s);Cn(col(c2,.6),.02*s,0,.05*s,0,.1*s,.08*s,6,PI/2,0);Sp(col(c1,.7),.03*s,.1*s,.04*s,0,-.12*s,-.06*s,0);B(mBlack,.01*s,.01*s,.01*s,.02*s,.12*s,.07*s,0);});}
function decoy(x,y,z,r,msgs){C.DECOYS.push({p:[0,0,0],m:msgs});var h=C.mkHit('decoy',x,y,z,r);h.userData.di=C.DECOYS.length-1;return h;}
/* ---------- ציורי אבות ---------- */
function paintBase(c,W,H,o){var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,o.bg1);g.addColorStop(1,o.bg2);c.fillStyle=g;c.fillRect(0,0,W,H);if(o.back)o.back(c,W,H);}
function paintFinish(c,W,H){seedv=99;for(var i=0;i<420;i++){c.strokeStyle='rgba('+(sr()<.5?'0,0,0':'255,235,200')+','+(0.02+sr()*0.05)+')';c.lineWidth=1+sr()*3;var x=sr()*W,y=sr()*H;c.beginPath();c.moveTo(x,y);c.lineTo(x+(sr()-.5)*26,y+(sr()-.5)*26);c.stroke();}
  c.strokeStyle='rgba(30,20,10,.18)';c.lineWidth=1;for(var k=0;k<14;k++){var x0=sr()*W,y0=sr()*H;c.beginPath();c.moveTo(x0,y0);for(var s2=0;s2<5;s2++){x0+=(sr()-.5)*34;y0+=(sr()-.2)*22;c.lineTo(x0,y0);}c.stroke();}
  var v=c.createRadialGradient(W/2,H/2,Math.min(W,H)*.35,W/2,H/2,Math.max(W,H)*.75);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(10,5,0,.55)');c.fillStyle=v;c.fillRect(0,0,W,H);
  c.strokeStyle='rgba(20,12,4,.8)';c.lineWidth=6;c.strokeRect(0,0,W,H);}
function face(c,cx,cy,rx,ry,o){var skin=o.skin||'#d6a577',dk=o.skinD||'#a9754c';
  c.fillStyle=dk;c.fillRect(cx-rx*.28,cy+ry*.7,rx*.56,ry*.9);
  [-1,1].forEach(function(s){c.fillStyle=dk;c.beginPath();c.ellipse(cx+s*rx*.98,cy+ry*.05,rx*.14,ry*.22,0,0,6.3);c.fill();});
  var g=c.createRadialGradient(cx-rx*.35,cy-ry*.3,rx*.1,cx,cy,rx*1.25);g.addColorStop(0,'#f3d2aa');g.addColorStop(.45,skin);g.addColorStop(1,dk);c.fillStyle=g;c.beginPath();c.ellipse(cx,cy,rx,ry,0,0,6.3);c.fill();
  /* עיניים וגבות */
  [-1,1].forEach(function(s){var ex=cx+s*rx*.4,ey=cy-ry*.05;c.fillStyle='#f4efe4';c.beginPath();c.ellipse(ex,ey,rx*.2,ry*.085,0,0,6.3);c.fill();c.fillStyle=o.eye||'#4a2e1a';c.beginPath();c.arc(ex+s*-1,ey,ry*.075,0,6.3);c.fill();c.fillStyle='#0a0604';c.beginPath();c.arc(ex-1,ey,ry*.04,0,6.3);c.fill();c.fillStyle='rgba(255,255,255,.8)';c.beginPath();c.arc(ex-3,ey-2,ry*.02,0,6.3);c.fill();
    c.strokeStyle=o.brow||'#3a2a1a';c.lineWidth=ry*.06;c.beginPath();c.moveTo(ex-s*rx*.22,ey-ry*.17+s*1);c.quadraticCurveTo(ex,ey-ry*.27,ex+s*rx*.24,ey-ry*.15);c.stroke();
    c.strokeStyle='rgba(120,70,40,.35)';c.lineWidth=2;c.beginPath();c.moveTo(ex-rx*.2,ey+ry*.12);c.quadraticCurveTo(ex,ey+ry*.17,ex+rx*.2,ey+ry*.12);c.stroke();});
  c.strokeStyle='rgba(110,60,30,.55)';c.lineWidth=2.5;c.beginPath();c.moveTo(cx,cy-ry*.05);c.quadraticCurveTo(cx+rx*.12,cy+ry*.25,cx+rx*.02,cy+ry*.32);c.quadraticCurveTo(cx-rx*.1,cy+ry*.35,cx-rx*.12,cy+ry*.3);c.stroke();
  c.fillStyle='rgba(120,60,40,.18)';c.beginPath();c.ellipse(cx,cy+ry*.33,rx*.16,ry*.05,0,0,6.3);c.fill();
  if(!o.beard||o.beard<1){c.strokeStyle='#8a3a30';c.lineWidth=ry*.05;c.beginPath();c.moveTo(cx-rx*.25,cy+ry*.55);c.quadraticCurveTo(cx,cy+ry*.62,cx+rx*.25,cy+ry*.55);c.stroke();}}
function beardP(c,cx,cy,rx,ry,col,len){var g=c.createLinearGradient(0,cy,0,cy+ry*2);g.addColorStop(0,col);g.addColorStop(1,o_shade(col));c.fillStyle=g;c.beginPath();c.moveTo(cx-rx*.98,cy+ry*.05);c.bezierCurveTo(cx-rx*1.1,cy+ry*.9,cx-rx*.6,cy+ry*(1.2+len),cx,cy+ry*(1.3+len));c.bezierCurveTo(cx+rx*.6,cy+ry*(1.2+len),cx+rx*1.1,cy+ry*.9,cx+rx*.98,cy+ry*.05);c.bezierCurveTo(cx+rx*.7,cy+ry*.45,cx+rx*.4,cy+ry*.5,cx,cy+ry*.46);c.bezierCurveTo(cx-rx*.4,cy+ry*.5,cx-rx*.7,cy+ry*.45,cx-rx*.98,cy+ry*.05);c.fill();
  c.fillStyle=col;c.beginPath();c.moveTo(cx-rx*.5,cy+ry*.42);c.quadraticCurveTo(cx,cy+ry*.28,cx+rx*.5,cy+ry*.42);c.quadraticCurveTo(cx,cy+ry*.55,cx-rx*.5,cy+ry*.42);c.fill();
  c.strokeStyle='rgba(255,255,255,.12)';c.lineWidth=1.5;for(var i=-5;i<=5;i++){c.beginPath();c.moveTo(cx+i*rx*.15,cy+ry*.6);c.quadraticCurveTo(cx+i*rx*.18,cy+ry*(.9+len*.5),cx+i*rx*.1,cy+ry*(1.2+len));c.stroke();}}
function o_shade(h){return 'rgba(0,0,0,.0)'==h?h:'#2a2018';}
function bust(c,W,H,o){var cx=W*.5,cy=H*(o.cy||.4),rx=W*.17,ry=H*.15;
  var gr=c.createLinearGradient(0,H*.55,0,H);gr.addColorStop(0,o.robe);gr.addColorStop(1,o.robe2||'#1a1210');c.fillStyle=gr;c.beginPath();c.moveTo(W*.04,H);c.quadraticCurveTo(W*.08,H*.66,W*.34,H*.6);c.lineTo(W*.66,H*.6);c.quadraticCurveTo(W*.92,H*.66,W*.96,H);c.fill();
  c.strokeStyle=o.trim||'#d8b25a';c.lineWidth=5;c.beginPath();c.moveTo(W*.36,H*.6);c.quadraticCurveTo(W*.5,H*.72,W*.64,H*.6);c.stroke();
  if(o.cloak){c.fillStyle=o.cloak;c.beginPath();c.moveTo(W*.04,H);c.quadraticCurveTo(W*.02,H*.7,W*.2,H*.64);c.lineTo(W*.3,H*.9);c.lineTo(W*.22,H);c.fill();c.fillStyle=mixc(o.trim);c.beginPath();c.arc(W*.24,H*.76,8,0,6.3);c.fill();}
  if(o.hair&&o.head!=='veil'){c.fillStyle=o.hair;c.beginPath();c.ellipse(cx,cy-ry*.25,rx*1.12,ry*1.05,0,PI,0);c.fill();c.fillRect(cx-rx*1.12,cy-ry*.25,rx*.22,ry*1.0);c.fillRect(cx+rx*.9,cy-ry*.25,rx*.22,ry*1.0);}
  face(c,cx,cy,rx,ry,o);
  if(o.hair&&o.head!=='veil'){c.fillStyle=o.hair;c.beginPath();c.ellipse(cx,cy-ry*.72,rx*1.0,ry*.42,0,PI*1.05,PI*1.95);c.fill();}
  if(o.beard)beardP(c,cx,cy,rx,ry,o.hair||'#ccc',o.beard-1);
  var h=o.head;
  if(h==='helmet'){c.fillStyle='#b88a3a';c.beginPath();c.ellipse(cx,cy-ry*.35,rx*1.2,ry*1.0,0,PI,0);c.fill();c.fillStyle='#8a6422';c.fillRect(cx-rx*1.2,cy-ry*.38,rx*2.4,ry*.12);c.fillStyle='#d8b25a';c.fillRect(cx-rx*.07,cy-ry*1.4,rx*.14,ry*1.05);c.fillStyle='#a02a2a';c.beginPath();c.moveTo(cx,cy-ry*1.35);c.quadraticCurveTo(cx+rx*1.0,cy-ry*2.1,cx+rx*1.35,cy-ry*1.0);c.quadraticCurveTo(cx+rx*.7,cy-ry*1.4,cx,cy-ry*1.25);c.fill();c.fillStyle='#8a6422';c.fillRect(cx-rx*1.2,cy-ry*.3,rx*.22,ry*.85);c.fillRect(cx+rx*.98,cy-ry*.3,rx*.22,ry*.85);c.fillStyle='rgba(255,240,180,.35)';c.beginPath();c.ellipse(cx-rx*.4,cy-ry*.9,rx*.35,ry*.12,-.4,0,6.3);c.fill();}
  else if(h==='priest'){c.fillStyle='#efe9da';c.beginPath();c.ellipse(cx,cy-ry*.95,rx*1.15,ry*.55,0,0,6.3);c.fill();c.fillRect(cx-rx*1.05,cy-ry*.98,rx*2.1,ry*.38);c.fillStyle='#d8b25a';c.fillRect(cx-rx*1.05,cy-ry*.62,rx*2.1,ry*.08);c.fillStyle='#c9bfa8';c.beginPath();c.ellipse(cx-rx*.5,cy-ry*1.0,rx*.3,ry*.2,0,0,6.3);c.fill();}
  else if(h==='laurel'){c.fillStyle='#4a7a34';for(var i=0;i<14;i++){var a=PI*1.02+i*PI*.98/13;[1,0].forEach(function(){});c.save();c.translate(cx+Math.cos(a)*rx*1.1,cy-ry*.1+Math.sin(a)*ry*1.0);c.rotate(a+PI/2);c.beginPath();c.ellipse(0,0,5,11,0,0,6.3);c.fill();c.restore();}c.strokeStyle='#d8b25a';c.lineWidth=3;c.beginPath();c.ellipse(cx,cy-ry*.1,rx*1.1,ry*1.0,0,PI*1.02,PI*2);c.stroke();}
  else if(h==='veil'){c.fillStyle=o.veil||'#4a2a6a';c.beginPath();c.moveTo(cx-rx*1.5,H*.68);c.bezierCurveTo(cx-rx*1.5,cy-ry*1.3,cx-rx*.5,cy-ry*1.5,cx,cy-ry*1.4);c.bezierCurveTo(cx+rx*.5,cy-ry*1.5,cx+rx*1.5,cy-ry*1.3,cx+rx*1.5,H*.68);c.lineTo(cx+rx*1.1,H*.68);c.bezierCurveTo(cx+rx*1.3,cy+ry*.3,cx+rx*1.1,cy-ry*.9,cx,cy-ry*1.0);c.bezierCurveTo(cx-rx*1.1,cy-ry*.9,cx-rx*1.3,cy+ry*.3,cx-rx*1.1,H*.68);c.fill();c.strokeStyle='#d8b25a';c.lineWidth=3;c.beginPath();c.moveTo(cx-rx*1.0,cy-ry*.55);c.quadraticCurveTo(cx,cy-ry*1.05,cx+rx*1.0,cy-ry*.55);c.stroke();}
  else if(h==='turban'){c.fillStyle=o.veil||'#2f6a6a';for(var t=0;t<4;t++){c.beginPath();c.ellipse(cx,cy-ry*(.7+t*.12),rx*(1.25-t*.05),ry*.3,(t%2?.12:-.12),0,6.3);c.fill();c.strokeStyle='rgba(0,0,0,.25)';c.lineWidth=2;c.stroke();}c.fillStyle='#d8b25a';c.beginPath();c.arc(cx,cy-ry*.95,8,0,6.3);c.fill();c.fillStyle='#c0392b';c.beginPath();c.arc(cx,cy-ry*.95,4,0,6.3);c.fill();}
  else if(h==='cap'){c.fillStyle=o.veil||'#6a2a2a';c.beginPath();c.ellipse(cx,cy-ry*.8,rx*1.08,ry*.5,0,PI,0);c.fill();c.fillStyle='#d8b25a';c.fillRect(cx-rx*1.08,cy-ry*.82,rx*2.16,ry*.1);}
}
function mixc(h){return h||'#d8b25a';}
function eleph(c,x,y,s){c.fillStyle='#4a4a56';c.beginPath();c.ellipse(x,y,22*s,14*s,0,0,6.3);c.fill();c.beginPath();c.ellipse(x+22*s,y-8*s,10*s,10*s,0,0,6.3);c.fill();c.beginPath();c.ellipse(x+14*s,y-6*s,9*s,13*s,0.3,0,6.3);c.fill();c.lineWidth=5*s;c.strokeStyle='#4a4a56';c.beginPath();c.moveTo(x+30*s,y-4*s);c.quadraticCurveTo(x+38*s,y+10*s,x+28*s,y+20*s);c.stroke();c.fillStyle='#e8e0cc';c.beginPath();c.moveTo(x+28*s,y);c.quadraticCurveTo(x+38*s,y+4*s,x+36*s,y+10*s);c.lineTo(x+30*s,y+4*s);c.fill();[-14,-6,8,16].forEach(function(dx){c.fillStyle='#3e3e48';c.fillRect(x+dx*s-3*s,y+8*s,6*s,16*s);});c.fillStyle='#7a2a2a';c.fillRect(x-12*s,y-16*s,24*s,6*s);}
var PORTRAITS={
 hannah:function(c,W,H){paintBase(c,W,H,{bg1:'#3a2a3e',bg2:'#1a1020',back:function(c,W,H){c.fillStyle='#5a3e2a';c.fillRect(0,H*.62,W,H*.4);c.fillStyle='#e7c27a';c.beginPath();c.ellipse(W*.5,H*.32,W*.2,H*.42,0,PI,0);c.fill();c.fillStyle='#2a1a30';c.beginPath();c.ellipse(W*.5,H*.32,W*.16,H*.36,0,PI,0);c.fill();c.fillRect(W*.34,H*.32,W*.32,H*.4);c.fillStyle='rgba(255,210,120,.12)';c.beginPath();c.ellipse(W*.5,H*.4,W*.3,H*.3,0,0,6.3);c.fill();}});
  /* האם */
  var o={cy:.31,robe:'#6a3a5e',robe2:'#2a1a2a',veil:'#3e2260',head:'veil',skin:'#e2b88c',skinD:'#b07e56'};
  c.save();c.translate(W*.25,0);c.scale(.5,.62);bust(c,W,H*1.18,o);c.restore();
  var cols=['#c0392b','#2a6a9a','#3a7a3a','#c78a22','#7a3a8a','#2a8a8a','#b04a6a'],sk=['#e2b88c','#d6a577','#e8c29a','#d0a070','#dfb386','#d9a87c','#e5bd92'];
  for(var i=0;i<7;i++){var x=W*(.08+i*.14),y=H*.72;c.fillStyle=cols[i];c.beginPath();c.moveTo(x-26,H);c.quadraticCurveTo(x-28,y+14,x,y+10);c.quadraticCurveTo(x+28,y+14,x+26,H);c.fill();c.fillStyle='#e8d890';c.fillRect(x-26,y+34,52,5);
    c.fillStyle=sk[i];c.beginPath();c.arc(x,y-4,17,0,6.3);c.fill();c.fillStyle=(i%3?'#2a1a10':'#5a3a1a');c.beginPath();c.arc(x,y-9,17,PI,0);c.fill();c.fillStyle='#fff';c.fillRect(x-8,y-6,5,3);c.fillRect(x+4,y-6,5,3);c.fillStyle='#2a1a10';c.fillRect(x-6,y-6,3,3);c.fillRect(x+6,y-6,3,3);c.strokeStyle='#8a3a30';c.lineWidth=2;c.beginPath();c.arc(x,y+2,5,.2,PI-.2);c.stroke();c.fillStyle='#e8e4d8';c.beginPath();c.ellipse(x,y-24,12,5,0,0,6.3);c.fill();}
  paintFinish(c,W,H);},
 judah:function(c,W,H){paintBase(c,W,H,{bg1:'#e0a060',bg2:'#5a3a3a',back:function(c,W,H){c.fillStyle='#3a2a2a';c.beginPath();c.moveTo(0,H*.6);c.quadraticCurveTo(W*.4,H*.5,W,H*.58);c.lineTo(W,H);c.lineTo(0,H);c.fill();eleph(c,W*.66,H*.54,.9);eleph(c,W*.8,H*.5,.7);eleph(c,W*.5,H*.57,.8);c.strokeStyle='#4a3020';c.lineWidth=4;c.beginPath();c.moveTo(W*.1,H*.75);c.lineTo(W*.1,H*.12);c.stroke();c.fillStyle='#2a4a9a';c.fillRect(W*.1,H*.13,W*.26,H*.15);c.fillStyle='#fff';c.font='bold 22px Arial, sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('מי כמוכה',W*.23,H*.205);}});
  bust(c,W,H,{robe:'#7a2020',robe2:'#2a0e0e',head:'helmet',skin:'#d3a070',skinD:'#a06c44',hair:'#2a1c12',beard:2,trim:'#d8b25a',cloak:'#1c3a7a'});
  c.fillStyle='#c8ccd4';c.beginPath();c.moveTo(W*.86,H*.2);c.lineTo(W*.9,H*.2);c.lineTo(W*.9,H*.72);c.lineTo(W*.88,H*.76);c.lineTo(W*.86,H*.72);c.fill();c.fillStyle='#8a6422';c.fillRect(W*.82,H*.72,W*.12,8);c.fillRect(W*.86,H*.78,W*.04,H*.1);
  paintFinish(c,W,H);},
 judith:function(c,W,H){paintBase(c,W,H,{bg1:'#2a3a52',bg2:'#10161e',back:function(c,W,H){c.fillStyle='#3a2a1a';c.fillRect(0,H*.78,W,H*.25);c.fillStyle='#6a4a2a';c.fillRect(W*.04,H*.74,W*.52,10);c.fillStyle='#d8d8d0';c.beginPath();c.ellipse(W*.3,H*.72,W*.2,8,0,0,6.3);c.fill();for(var i=0;i<4;i++){var x=W*(.16+i*.075);c.fillStyle='#f0cc58';c.beginPath();c.moveTo(x,H*.7);c.lineTo(x+22,H*.7);c.lineTo(x+11,H*.6);c.fill();c.fillStyle='#d0a030';c.beginPath();c.arc(x+8,H*.67,2.5,0,6.3);c.fill();c.beginPath();c.arc(x+15,H*.69,2,0,6.3);c.fill();}
   c.fillStyle='#8a2a2a';c.beginPath();c.ellipse(W*.86,H*.66,16,24,0,0,6.3);c.fill();c.fillRect(W*.86-6,H*.66-38,12,18);}});
  bust(c,W,H,{robe:'#2a6a6a',robe2:'#0e2a2a',head:'turban',veil:'#8a2a5a',skin:'#e3b98c',skinD:'#b07e56',hair:'#1a1008',trim:'#e0c060'});
  c.fillStyle='#c8ccd4';c.save();c.translate(W*.9,H*.4);c.rotate(.08);c.fillRect(-3,-H*.26,6,H*.5);c.fillStyle='#8a6422';c.fillRect(-12,H*.24,24,6);c.restore();
  paintFinish(c,W,H);},
 matti:function(c,W,H){paintBase(c,W,H,{bg1:'#3a2a1a',bg2:'#120a06',back:function(c,W,H){var g=c.createRadialGradient(W*.8,H*.5,4,W*.8,H*.5,W*.5);g.addColorStop(0,'rgba(255,200,90,.85)');g.addColorStop(1,'rgba(255,120,30,0)');c.fillStyle=g;c.fillRect(0,0,W,H);c.fillStyle='#6a6458';c.fillRect(W*.7,H*.6,W*.25,H*.4);c.fillStyle='#ffb040';c.beginPath();c.moveTo(W*.75,H*.6);c.quadraticCurveTo(W*.8,H*.3,W*.83,H*.6);c.fill();c.fillStyle='#ffe080';c.beginPath();c.moveTo(W*.78,H*.6);c.quadraticCurveTo(W*.82,H*.42,W*.84,H*.6);c.fill();}});
  bust(c,W,H,{robe:'#e8e2d0',robe2:'#8a8270',head:'priest',skin:'#d9aa7c',skinD:'#a8764c',hair:'#e8e8e4',beard:3,trim:'#2a5aa0',brow:'#9a9a9a'});
  c.fillStyle='#e8d8a0';c.fillRect(W*.12,H*.74,W*.34,H*.1);c.fillStyle='#8a6a2a';c.fillRect(W*.1,H*.72,8,H*.14);c.fillRect(W*.44,H*.72,8,H*.14);paintFinish(c,W,H);},
 shimon:function(c,W,H){paintBase(c,W,H,{bg1:'#2c3a4a',bg2:'#10161c'});bust(c,W,H,{robe:'#5a2a6a',robe2:'#1e0e24',head:'laurel',skin:'#d3a375',skinD:'#a07048',hair:'#a8a8a8',beard:2,trim:'#d8b25a',brow:'#8a8a8a'});paintFinish(c,W,H);},
 yochanan:function(c,W,H){paintBase(c,W,H,{bg1:'#3e3a2a',bg2:'#161208'});bust(c,W,H,{robe:'#2a5a3a',robe2:'#0e2416',head:'laurel',skin:'#dcae80',skinD:'#a97a50',hair:'#4a3020',beard:1,trim:'#d8b25a'});paintFinish(c,W,H);},
 yonatan:function(c,W,H){paintBase(c,W,H,{bg1:'#4a2a2a',bg2:'#1c0e0e',back:function(c,W,H){c.fillStyle='rgba(220,150,80,.25)';c.beginPath();c.arc(W*.2,H*.2,H*.12,0,6.3);c.fill();}});bust(c,W,H,{robe:'#3a4a7a',robe2:'#121a2e',head:'cap',veil:'#6a2a2a',skin:'#cf9e6e',skinD:'#9c6a42',hair:'#2a1a10',beard:2,trim:'#d8b25a',cloak:'#7a2a2a'});paintFinish(c,W,H);},
 temple:function(c,W,H){var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#10183a');g.addColorStop(1,'#3a2a1a');c.fillStyle=g;c.fillRect(0,0,W,H);
  for(var i=0;i<5;i++){c.fillStyle='#c9b48a';c.fillRect(W*(.06+i*.22),H*.2,W*.05,H*.7);c.fillStyle='#e0cc9c';c.fillRect(W*(.05+i*.22),H*.17,W*.07,H*.05);c.fillRect(W*(.05+i*.22),H*.88,W*.07,H*.05);}
  c.fillStyle='rgba(255,210,110,.25)';c.beginPath();c.ellipse(W*.5,H*.5,W*.3,H*.4,0,0,6.3);c.fill();
  c.strokeStyle='#e0b040';c.lineWidth=7;c.beginPath();c.moveTo(W*.5,H*.82);c.lineTo(W*.5,H*.4);c.stroke();for(var k=1;k<=3;k++){c.beginPath();c.moveTo(W*.5,H*.8);c.bezierCurveTo(W*.5-k*W*.06,H*.8,W*.5-k*W*.07,H*.55,W*.5-k*W*.07,H*.42);c.stroke();c.beginPath();c.moveTo(W*.5,H*.8);c.bezierCurveTo(W*.5+k*W*.06,H*.8,W*.5+k*W*.07,H*.55,W*.5+k*W*.07,H*.42);c.stroke();}
  for(var f=-3;f<=3;f++){var fx=W*.5+f*W*.07,fy=H*.4;var gg=c.createRadialGradient(fx,fy-8,1,fx,fy-8,26);gg.addColorStop(0,'rgba(255,250,200,1)');gg.addColorStop(.4,'rgba(255,170,50,.8)');gg.addColorStop(1,'rgba(255,120,20,0)');c.fillStyle=gg;c.fillRect(fx-28,fy-40,56,56);}
  c.fillStyle='#e0b040';c.fillRect(W*.4,H*.82,W*.2,10);
  [[.2,'#2a6a9a'],[.78,'#9a3a2a']].forEach(function(p){c.fillStyle=p[1];c.beginPath();c.moveTo(W*p[0]-16,H);c.quadraticCurveTo(W*p[0],H*.7,W*p[0]+16,H);c.fill();c.fillStyle='#d9a87c';c.beginPath();c.arc(W*p[0],H*.74,12,0,6.3);c.fill();c.fillStyle='#2a1a10';c.beginPath();c.arc(W*p[0],H*.71,12,PI,0);c.fill();});
  c.fillStyle='#a8602a';c.beginPath();c.ellipse(W*.12,H*.86,12,18,0,0,6.3);c.fill();c.fillRect(W*.12-4,H*.86-26,8,10);
  paintFinish(c,W,H);}
};
/* ---------- האולם: גלריית האבות ---------- */
var mRunner2=new T.MeshStandardMaterial({map:C.canvasTex(128,1024,function(c,W,H){c.fillStyle='#6a1424';c.fillRect(0,0,W,H);c.fillStyle='#d8b25a';c.fillRect(5,0,5,H);c.fillRect(W-10,0,5,H);c.fillRect(16,0,2,H);c.fillRect(W-18,0,2,H);
  for(var i=0;i<9;i++){var y=i*H/9+H/18;c.fillStyle='#d8b25a';c.beginPath();c.moveTo(W/2,y-40);c.lineTo(W/2+30,y);c.lineTo(W/2,y+40);c.lineTo(W/2-30,y);c.fill();c.fillStyle='#6a1424';c.beginPath();c.moveTo(W/2,y-30);c.lineTo(W/2+22,y);c.lineTo(W/2,y+30);c.lineTo(W/2-22,y);c.fill();c.fillStyle='#2a4a7a';c.beginPath();c.arc(W/2,y,9,0,6.3);c.fill();c.fillStyle='#d8b25a';c.beginPath();c.arc(W/2,y,3.5,0,6.3);c.fill();}
  seedv=2;for(var q=0;q<1500;q++){c.fillStyle='rgba(0,0,0,'+sr()*.07+')';c.fillRect(sr()*W,sr()*H,2,3);}}),roughness:1});
F(0,0.012,-24.9,0,function(){Pl(mRunner2,1.9,17.2,0,0,0,0,-PI/2);});B(col(0x3a0a12,1),1.96,.004,17.28,0,0,-24.9);
/* פינות, ריהוט ותאורה באולם */
function picLight(x,y,z,ry,w){F(x,y,z,ry,function(){B(mBrass,w*.5,.035,.05,0,0,.08);B(mBrass,.02,.14,.02,0,-.12,.05);B(mFlameGlow,w*.42,.015,.05,0,-.01,.1);});}
function console_(x,z,ry,w,items){F(x,0,z,ry,function(){B(mWalnut,w,.06,.36,0,.76,0);B(mBrass,w+.01,.012,.37,0,.76,0);[-1,1].forEach(function(s){B(mWalnut,.05,.76,.3,s*(w/2-.05),0,0);Cy(mWalnut,.045,.05,s*(w/2-.05),.0,0,8);});B(mWalnut,w-.1,.05,.05,0,.66,-.13);B(mWalnut,w-.14,.04,.3,0,.2,0);if(items)items();});}
var PAINT=[
 {k:'hannah',x:-3.0,z:-21.35,ry:PI/2,w:1.7,h:1.15,tw:480,th:325,n:'חנה ושבעת בניה',s:'אם הגבורה · ימי המכבים'},
 {k:'judah',x:-3.0,z:-25.85,ry:PI/2,w:1.05,h:1.35,tw:256,th:330,n:'יהודה המכבי',s:'מנהיג המרד · נפל בשנת 160 לפנה״ס'},
 {k:'judith',x:-3.0,z:-29.95,ry:PI/2,w:1.05,h:1.35,tw:256,th:330,n:'יהודית',s:'הגיבורה שהאכילה גבינה ויין'},
 {k:'matti',x:3.0,z:-20.2,ry:-PI/2,w:1.05,h:1.35,tw:256,th:330,n:'מתתיהו הכהן',s:'ראשון המורדים · מודיעין'},
 {k:'shimon',x:3.0,z:-22.0,ry:-PI/2,w:1.05,h:1.35,tw:256,th:330,n:'שמעון החשמונאי',s:'הנשיא והכהן הגדול'},
 {k:'yochanan',x:3.0,z:-25.2,ry:-PI/2,w:1.05,h:1.35,tw:256,th:330,n:'יוחנן הורקנוס',s:'בנו של שמעון'},
 {k:'yonatan',x:3.0,z:-26.9,ry:-PI/2,w:1.05,h:1.35,tw:256,th:330,n:'יונתן החשמונאי',s:'אחי יהודה · נפל בשנת 143 לפנה״ס'},
 {k:'temple',x:3.0,z:-30.3,ry:-PI/2,w:1.7,h:1.15,tw:480,th:325,n:'חנוכת המקדש',s:'כ״ה בכסלו · פך השמן'}
];
PAINT.forEach(function(p){var yc=1.98;hang(p.x,yc,p.z,p.ry,p.w,p.h,PORTRAITS[p.k],p.tw,p.th);
  var nx=Math.sin(p.ry)*0.0;plaque(p.x+Math.sin(p.ry)*0.045,1.12,p.z+Math.cos(p.ry)*0.045,p.ry,Math.min(1.0,p.w-.1),p.n,p.s);
  picLight(p.x,yc+p.h/2+.1,p.z,p.ry,p.w);
  var cm=console_;cm(p.x+Math.sin(p.ry)*.2,p.z,p.ry,Math.min(1.3,p.w),function(){
    if(p.k==='hannah'){hanukkiah(-.5,.79,0,.9,5);vase(.52,.79,0,.6,col(0x2a5a9a,.4,.3),true);}
    else if(p.k==='judah'||p.k==='yonatan'){cstick(-.42,.79,0,.28);cstick(.42,.79,0,.28);}
    else if(p.k==='temple'){hanukkiah(-.45,.79,0,.9,8);vase(.5,.79,0,.6,col(0xb8602a,.5),false);}
    else if(p.k==='judith'){vase(-.42,.79,0,.6,col(0xb8602a,.5),false);bookStack(.42,.79,0,3);}
    else{vase(-.42,.79,0,.6,col(0xd8d0b8,.4,.1),true);cstick(.42,.79,0,.24);}});});
var FACTS={hannah:['חנה ושבעת בניה: סיפור על אם שעודדה את ילדיה לא להשתחוות לצלם. הוא מופיע בספר מקבים ובמקורות חז״ל 🕯️','בציור: האם ממוסגרת בצעיף סגול, ושורה של בנים מביטים בך. ספרו אותם בעיניים, יש שם מספר חשוב.','קל לספור את הבנים; קשה יותר לספור כמה סופגניות אכלתם עד עכשיו 🍩'],
 judah:['יהודה המכבי, בן מתתיהו, הוביל את המרד נגד השלטון היווני וחנך מחדש את בית המקדש 🛡️','לפי אחת ההשערות, "מכבי" הוא ראשי תיבות של "מי כמוכה באלים ה׳". זו לא הוכחה, אלא סיפור יפה.','ברקע הציור: צבא יווני עם פילי מלחמה. לספור אותם? אולי כדאי 🐘'],
 judith:['יהודית: גיבורה מספר יהודית. לפי המסורת, מנהג אכילת גבינה בחנוכה קשור לסיפורה 🧀','בציור יש צלחת עם נתחי גבינה וקנקן יין. מי ספר אותם?','החרב שלה כבדה. הסיפור שלה כבד עוד יותר.'],
 matti:['מתתיהו הכהן ממודיעין פתח את המרד כשסירב להקריב קרבן לאלילים ביוון 🔥','הוא הורה לבניו: "מי לה׳ אלי". כך נולד המרד שהוביל לחג.'],
 shimon:['שמעון החשמונאי, האחרון מבני מתתיהו, הנהיג את העם בתקופת העצמאות היהודית ✨'],
 yochanan:['יוחנן הורקנוס, בנו של שמעון, המשיך את השושלת החשמונאית והרחיב את גבולות הארץ.'],
 yonatan:['יונתן החשמונאי, אחיו של יהודה, המשיך להנהיג את המאבק אחרי נפילתו.'],
 temple:['כ״ה בכסלו: חנוכת בית המקדש. לפי התלמוד, נמצא פך אחד של שמן טהור והוא דלק שמונה ימים 🕎','מנורת המקדש הייתה בת שבעה קנים. חנוכייה בת תשעה: שמונה לימי הנס, ועוד שמש.']};
PAINT.forEach(function(p){decoy(p.x+Math.sin(p.ry)*.2,1.98,p.z+Math.cos(p.ry)*.2,.55,FACTS[p.k]);});
/* שלטי דלתות בצד האולם */
var DOORN={'f2_master':'🛏️ חדר השינה','f2_bath':'🛁 אמבטיה','f2_work':'🧵 סדנת תפירה','f2_balc':'🌙 מרפסת','f2_nurs':'🧸 חדר ילדים','f2_lib':'📚 ספרייה','f2_music':'🎹 חדר מוזיקה','f2_games':'🎲 חדר משחקים'};
DEFS.forEach(function(d){var west=d.door.w==='E';plaque(west?-2.97:2.97,2.78,d.door.at,west?PI/2:-PI/2,.95,DOORN[d.id]);
  /* מזוזה אחת בצד ימין של הפתח, בצד האולם */
  F(west?-2.96:2.96,1.6,d.door.at+(west?-.78:.78),west?PI/2:-PI/2,function(){B(mBrass,.035,.15,.03,0,0,.0,0,.25);});});
plaque(0,2.9,-16.23,PI,1.3,'⬇ מדרגות למגדל');plaque(0,2.9,-33.77,0,1.3,'⬆ עליית הגג');
[[1.28,-16.23,PI],[1.15,-33.77,0]].forEach(function(p){F(p[0],1.6,p[1],p[2],function(){B(mBrass,.035,.15,.03,0,0,0,0,.25);});});
/* קשת בכניסה לעליית הגג */
[-1,1].forEach(function(s){Cy(mWhiteWood,.13,2.6,s*1.12,0,-33.6,12);Cy(mBrass,.16,.08,s*1.12,0,-33.6,12);Cy(mBrass,.16,.08,s*1.12,2.52,-33.6,12);});B(mWhiteWood,2.6,.2,.3,0,2.6,-33.65);
/* שטיחים: שטיח קטן בכניסה ושטיח בקצה הצפוני */
rug(0,-17.3,1.7,1.0,0,['#2a1a3e','#4a2a5a','#d8b25a','#7a4a8a'],0.024);
/* כורסאות וספסלים */
function bench(x,z,ry){F(x,0,z,ry,function(){B(mWalnut,1.3,.07,.42,0,.42,0);B(col(0x6a1428,.9),1.2,.1,.36,0,.49,0);Sp(col(0x6a1428,.9),.6,.07,.18,0,.6,0);[-1,1].forEach(function(s){Cy(mWalnut,.035,.42,s*.55,0,.17,8);Cy(mWalnut,.035,.42,s*.55,0,-.17,8);});});}
/* שריון אביר בפינה */
function armor(x,z,ry){F(x,0,z,ry,function(){var m=mSilver;B(col(0x4a3a2a,.8),.4,.08,.4,0,0,0);[-1,1].forEach(function(s){Cy(m,.06,.45,s*.09,.08,0,8);Sp(m,.07,.04,.1,s*.09,.08,.03);});Cn(m,.17,.12,.45,0,.5,0,10);Sp(m,.16,.1,.1,0,.88,0);[-1,1].forEach(function(s){Sp(m,.09,.09,.09,s*.22,.92,0);Cy(m,.045,.4,s*.27,.5,0,8,0,s*.2);});
  Sp(m,.11,.13,.11,0,1.08,0);B(col(0x222428,.5),.12,.02,.02,0,1.1,.1);B(mCopper,.012,.14,.012,0,1.18,0);Cy(mWalnut,.015,1.6,.34,.08,.03,6);Cn(m,.04,0,.2,.34,1.68,.03,6);});}
armor(-2.65,-17.1,PI/2);
plantB(-2.1,-33.35,1.0,'ficus');plantB(2.1,-33.35,1.1,'ficus');
/* שעון סבא */
(function(){var pend;F(2.58,0,-17.0,-PI/2,function(){B(mWalnut,.5,2.2,.3,0,0,0);B(mWalnut,.58,.08,.36,0,2.2,0);B(mWalnut,.56,.12,.34,0,0,0);B(mBlack,.38,.5,.02,0,1.3,.16);Pl(mClockFace,.36,.36,0,1.94,.16,0);B(mBrass,.4,.02,.02,0,1.7,.17);CyZ(mBrass,.015,.02,0,.55,.0,6);});
  pend=new T.Mesh(new T.CylinderGeometry(.05,.05,.02,12),mBrass);var pg=new T.Group();pg.position.set(2.58-.14,1.45,-17.0);var rod=new T.Mesh(new T.BoxGeometry(.012,.5,.012),mBrass);rod.position.y=-.25;pg.add(rod);pend.rotation.x=PI/2;pend.rotation.z=PI/2;pend.position.y=-.5;pend.rotation.set(0,0,PI/2);pg.add(pend);S.add(pg);
  C.winAnim.push(function(t){pg.rotation.x=Math.sin(t*3.14)*0.12;});})();
/* מנורות תקרה (נברשות) */
function chandelier(x,y,z){F(x,y,z,0,function(){Tor(mBrass,.42,.02,0,0,0,PI/2,0,0);Tor(mBrass,.22,.015,0,.15,0,PI/2,0,0);Cy(mBrass,.01,3.2-y,0,0,0,6);Sp(mBrass,.07,.07,.07,0,0,0);
  for(var i=0;i<8;i++){var a=i*PI/4,cx=Math.cos(a)*.42,cz=Math.sin(a)*.42;Cy(mBrass,.022,.05,cx,0,cz,8);candle(cx,.05,cz,.1);}});}
chandelier(0,2.55,-20.4);chandelier(0,2.55,-26.8);chandelier(0,2.55,-31.8);
glow(0,2.6,-20.4,1.3,true);glow(0,2.6,-26.8,1.3,true);glow(0,2.6,-31.8,1.3,true);
PL(0,2.5,-19.5,0xffd9a0,1.0,10);PL(0,2.5,-29.5,0xffd9a0,1.0,10);
/* כלב ישן */
(function(){F(-1.5,0,-17.5,.6,function(){var f=col(0xc08a4a,.9),d=col(0x7a4a24,.9);Sp(f,.32,.13,.2,0,.13,0);Sp(f,.14,.12,.12,.3,.12,.04);Sp(d,.05,.1,.06,.28,.15,.14);Sp(d,.05,.1,.06,.32,.15,-.06);Sp(col(0xd6a868,.9),.07,.05,.06,.42,.09,.04);Sp(f,.14,.05,.05,-.34,.09,.12);Sp(f,.08,.05,.04,.2,.04,.2);Sp(f,.08,.05,.04,.2,.04,-.1);});
  C.DECOYS.push({p:[0,0,0],m:['הכלב ישן בכבוד. הוא נבח על הדוור ב-1998, ומאז הוא חוסך אנרגיה 🐕💤','הוא פותח עין, מביט בכם, ומחליט שהקיר החם יותר מעניין.','לפי השלט על הקולר: "מפקד שמירת הגלריה". כרגע במנוחה.']});var h=C.mkHit('decoy',-1.6,.2,-17.5,.5);h.userData.di=C.DECOYS.length-1;})();
/* ---------- כלים נוספים: חתול, ציורי נוף ---------- */
var zTex=C.canvasTex(64,64,function(c){c.fillStyle='rgba(255,255,255,0)';c.fillRect(0,0,64,64);c.fillStyle='#dfe8ff';c.font='bold 34px Arial, sans-serif';c.fillText('Z',10,30);c.font='bold 22px Arial, sans-serif';c.fillText('z',34,52);});
function makeCat(x,y,z,ry,s,fur,fur2){s=s||1;var g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry||0;g.scale.set(s,s,s);
  var gs=new T.SphereGeometry(1,12,9),m1=new T.MeshStandardMaterial({color:fur,roughness:.95}),m2=new T.MeshStandardMaterial({color:fur2||0xe8e0d0,roughness:.95});
  function e(m,rx,ry2,rz,px,py,pz){var o=new T.Mesh(gs,m);o.scale.set(rx,ry2,rz);o.position.set(px,py,pz);g.add(o);return o;}
  var body=e(m1,.2,.11,.14,0,.11,0);e(m1,.13,.09,.11,.19,.1,.05);e(m2,.05,.04,.04,.28,.08,.07);
  var ears=[[.15,.2,.0],[.22,.2,.1]];ears.forEach(function(p){var o=new T.Mesh(new T.ConeGeometry(.03,.07,5),m1);o.position.set(p[0]+.02,p[1]+.02,p[2]+.0);o.position.z=p[2]===0?.0:.1;o.rotation.z=-.15;g.add(o);});
  e(m1,.19,.05,.05,-.18,.07,-.12).rotation.y=.9;e(m2,.07,.04,.05,.22,.05,.12);e(m2,.07,.04,.05,.04,.04,.16);
  [[.2,.12,.075],[.2,.12,.115]].forEach(function(p){var o=new T.Mesh(new T.SphereGeometry(1,6,5),new T.MeshBasicMaterial({color:0x2a2a2a}));o.scale.set(.012,.004,.01);o.position.set(p[0]+.0,p[1]+.0,p[2]);g.add(o);});
  var zs=new T.Sprite(new T.SpriteMaterial({map:zTex,transparent:true,depthWrite:false,opacity:.8}));zs.scale.set(.22,.22,1);zs.position.set(x,y+.45,z);S.add(zs);
  S.add(g);cats.push({body:body,sy:body.scale.y,z:zs,zy:y+.4});return g;}
function LAND(k){return function(c,W,H){var g=c.createLinearGradient(0,0,0,H);var sk=[['#f6c27a','#6a4a7a'],['#8ab8e0','#e8f0f6'],['#2a3a6a','#c8805a'],['#e8d8a8','#a8c0a0']][k%4];g.addColorStop(0,sk[0]);g.addColorStop(1,sk[1]);c.fillStyle=g;c.fillRect(0,0,W,H);
  c.fillStyle='rgba(255,250,220,.9)';c.beginPath();c.arc(W*(.2+k*.17),H*.28,H*.07,0,6.3);c.fill();
  var cl=[['#3a4a3a','#2a3a2a'],['#5a7a5a','#3a5a3a'],['#2a2a3a','#1a1a2a'],['#6a8a5a','#4a6a3a']][k%4];
  c.fillStyle=cl[0];c.beginPath();c.moveTo(0,H*.7);c.bezierCurveTo(W*.3,H*.45,W*.5,H*.7,W*.7,H*.55);c.lineTo(W,H*.6);c.lineTo(W,H);c.lineTo(0,H);c.fill();
  c.fillStyle=cl[1];c.beginPath();c.moveTo(0,H*.85);c.bezierCurveTo(W*.4,H*.65,W*.6,H*.9,W,H*.78);c.lineTo(W,H);c.lineTo(0,H);c.fill();
  for(var i=0;i<5;i++){var x=W*(.1+i*.2),y=H*(.72+(i%2)*.1);c.fillStyle='#1a2a1a';c.beginPath();c.moveTo(x,y-H*.12);c.lineTo(x+12,y+4);c.lineTo(x-12,y+4);c.fill();}
  paintFinish(c,W,H);};}
/* ===================== חדר השינה הראשי ===================== */
(function(){
  var qm=tmat(quiltTex('#7a1a2c','#d8b868','#d8b868'),1/.9,.9,0,0xffffff);
  rug(-8.0,-18.9,5.6,3.9,0,['#3a0e18','#5a1a2a','#d8b25a','#8a3a4a']);
  F(-8.0,0,-20.35,0,function(){
    [[-.88,-1.2],[.88,-1.2],[-.88,1.2],[.88,1.2]].forEach(function(p,i){var h=i<2?2.3:2.3;Cy(mMaho,.05,h,p[0],0,p[1],10);Sp(mBrass,.07,.07,.07,p[0],h+.04,p[1]);Cy(mMaho,.075,.12,p[0],.0,p[1],10);Cy(mMaho,.065,.1,p[0],.5,p[1],10);});
    B(mMaho,1.86,1.15,.1,0,.25,-1.2);Sp(mMaho,.93,.18,.05,0,1.4,-1.2);B(mVelvet,1.4,.75,.04,0,.5,-1.14);B(mBrass,1.46,.03,.045,0,1.25,-1.13);B(mBrass,1.46,.03,.045,0,.48,-1.13);
    B(mMaho,1.86,.55,.08,0,.2,1.2);B(mVelvet,1.5,.3,.04,0,.3,1.16);
    [-1,1].forEach(function(s){B(mMaho,.08,.22,2.4,s*.88,.26,0);});
    B(mWhite,1.7,.3,2.3,0,.3,0);B(qm,1.72,.1,1.55,0,.6,.38);B(mCream,1.72,.12,.5,0,.6,-.8);
    B(mNavy,1.74,.12,.4,0,.62,.95);Sp(mWhite,.34,.1,.2,-.42,.76,-.88,.1);Sp(mWhite,.34,.1,.2,.42,.76,-.88,-.1);Sp(col(0xd8b868,.8),.2,.1,.2,0,.74,-.55);
    [[-.88,-1.2,.88,-1.2],[-.88,1.2,.88,1.2]].forEach(function(p){B(mMaho,1.76,.05,.05,0,2.28,p[1]);});[-.88,.88].forEach(function(x){B(mMaho,.05,.05,2.4,x,2.28,0);});
    B(mCurtA,1.76,.01,2.36,0,2.33,0);
    [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(p){B(mCurtA,.04,1.5,.55,p[0]*.92,.8+.0,p[1]*.9);Cy(mBrass,.035,.04,p[0]*.88,1.55,p[1]*1.0,8,PI/2,0);});
    Cy(mBrass,.02,.03,0,0,0,4);
  });
  makeCat(-7.55,Y0*0+.74,-19.8,2.4,1.2,0x2b2b32,0xe8e0d0);
  decoy(-7.6,.8,-19.8,.5,['החתול ישן על המיטה, בדיוק על הצד שלכם 😾 הוא לא מתכוון לזוז.','"מייאו" בשפת החתולים: "אל תעירו אותי לפני הדלקת הנר השלישי".','הוא מגרגר. לפי הרטט, זה כנראה 14 הרץ של מנוחה עמוקה.']);
  /* שידות לילה */
  [-9.5,-6.5].forEach(function(x,i){F(x,0,-21.3,0,function(){B(mMaho,.5,.55,.4,0,.1,0);B(mMaho,.54,.04,.44,0,.65,0);B(mBrass,.1,.02,.02,0,.45,.2);B(mBrass,.1,.02,.02,0,.25,.2);[-1,1].forEach(function(s){Cy(mMaho,.025,.1,s*.2,0,.15,6);Cy(mMaho,.025,.1,s*.2,0,-.15,6);});});tlamp(x,.69,-21.3,1);glow(x,1.05,-21.2,.55,false);});
  bookStack(-9.5,.69,-21.1,3,.4);
  /* ארון */
  F(-3.7,0,-20.6,-PI/2,function(){B(mMaho,1.6,.12,.62,0,0,0);B(mMaho,1.6,2.2,.55,0,.12,0);B(mMaho,1.7,.1,.64,0,2.3,0);B(mMaho,1.5,.1,.6,0,2.4,0);
    [-1,1].forEach(function(s){B(mMaho,.74,2.0,.04,s*.4,.2,.29);B(mWhiteWood,.5,1.1,.02,s*.4,.9,.31);B(mBrass,.5,.015,.03,s*.4,.9,.32);Sp(mBrass,.03,.03,.03,s*.1,1.2,.33);});
    Pl(mMirror,.5,1.3,.4,1.15,.325,0);B(mBrass,.56,.03,.03,.4,1.82,.32);B(mBrass,.56,.03,.03,.4,.48,.32);[-1,1].forEach(function(s){Cy(mMaho,.05,.12,s*.7,-.0,.25,8);Cy(mMaho,.05,.12,s*.7,-.0,-.25,8);});});
  decoy(-3.9,1.2,-20.6,.6,['בארון: 37 חליפות כהות, 2 חולצות פסים, וצעיף אחד שנראה כאילו אכל הרבה סופגניות 🧥','משהו זז בין הקולבים... זה רק קרטון ריק ממשלוח של סביבונים.','בתחתית הארון: נעלי בית עם אוזניים של ארנב 🐰 אף אחד לא אומר למי הן.']);
  /* שולחן איפור */
  F(-9.4,0,-16.65,PI,function(){B(mWhiteWood,1.1,.05,.5,0,.75,0);B(mWhiteWood,.3,.7,.46,-.38,.05,0);B(mWhiteWood,.3,.7,.46,.38,.05,0);B(mBrass,.05,.02,.02,-.38,.5,.24);B(mBrass,.05,.02,.02,.38,.5,.24);B(mBrass,.05,.02,.02,-.38,.3,.24);B(mBrass,.05,.02,.02,.38,.3,.24);
    Cy(col(0xe8b0c0,.3,.1),.03,.1,-.35,.8,.05,8);Cy(col(0x9ad0e0,.3,.1),.025,.12,-.25,.8,.1,8);Cy(mBrass,.03,.04,-.25,.92,.1,8);Cy(col(0xd0a0e0,.3),.04,.07,-.1,.8,-.02,8);B(mCream,.2,.06,.14,.28,.8,.0);B(mBrass,.2,.01,.14,.28,.87,0);
    Sp(mBrass,.4,.52,.03,0,1.55,-.2);Sp(mMirror,.34,.46,.03,0,1.55,-.18);cstick(.42,.8,-.1,.22);cstick(-.46,.8,-.1,.22);});
  F(-9.4,0,-17.3,0,function(){Cy(mWalnut,.2,.4,0,0,0,12);Cy(col(0x6a1428,.9),.22,.08,0,.4,0,12);});
  decoy(-9.4,1.5,-16.55,.5,['במראה: אתם נראים נהדר. המראה אומרת "כן, נהדר, אבל תתכוננו לפני ארוחת החג" 🪞','על השולחן בקבוקי בושם עם שמות כמו "ריח של לביבות" ו"סופגנייה ערב חג". מי המציא את זה?','"מראה, מראה שעל הקיר, מי הכי יפה בטירה?" המראה: "הכלב בקומה למטה. סליחה".']);
  armchair(-10.7,-20.5,.9,col(0x3a5a7a,.9));tableR(-11.1,-21.0,.5,.5,.55,mWalnut,0);bookStack(-11.1,.55,-21.0,2,.3);cstick(-11.0,.55,-20.85,.2);
  chairB(-5.0,-17.0,PI,mWalnut,col(0x7a1a2c,.9));
  plantB(-4.1,-16.75,1.0,'ficus');plantB(-11.3,-16.8,.9,'fern');
  hang(-8.0,2.0,-21.55,0,1.3,.8,LAND(0),320,200);hang(-5.8,2.0,-16.25,PI,.7,.9,LAND(2),200,256);hang(-10.9,2.1,-16.25,PI,.5,.7,LAND(1),160,224);
  wallClock(-3.5,2.4,-17.4,-PI/2,.18);
  F(-8.0,0,-18.4,0,function(){B(mWalnut,1.5,.05,.4,0,.42,0);B(col(0x7a1a2c,.9),1.4,.1,.34,0,.47,0);[-1,1].forEach(function(s){Cy(mWalnut,.04,.42,s*.68,0,.15,8);Cy(mWalnut,.04,.42,s*.68,0,-.15,8);});});
  PL(-7.6,2.5,-19.2,0xffc884,1.0,9);
  hanukkiah(-11.58,.98,-18.9,.75,2,PI/2);
})();
/* ===================== חדר האמבטיה ===================== */
(function(){
  var water=col(0x78b6d8,.05,.2,0x103a5a,.2);
  F(-9.0,0,-24.75,0,function(){Sp(mWhite,.98,.3,.43,0,.42,0);Sp(water,.84,.02,.34,0,.6,0);B(mWhite,1.6,.02,.5,0,.28,0);
    [[-.7,-.28],[.7,-.28],[-.7,.28],[.7,.28]].forEach(function(p){Sp(mBrass,.05,.1,.05,p[0],.1,p[1]);Sp(mBrass,.075,.03,.075,p[0],.02,p[1]);});
    for(var i=0;i<16;i++){var a=i*.9;Sp(mWhite,.06+.03*(i%3),.05,.06+.03*(i%3),Math.cos(a)*.55*(.4+i%5/6),.64+.02*(i%2),Math.sin(a)*.2*(.5+i%4/4));}
    Cy(mBrass,.02,.4,.8,.5,-.3,8);Cy(mBrass,.015,.12,.8,.88,-.22,8,PI/2,0);Sp(mBrass,.03,.03,.03,.8,.88,-.14);Sp(mBrass,.035,.035,.035,.74,.92,-.3);Sp(mBrass,.035,.035,.035,.86,.92,-.3);
    Sp(col(0xffd23a,.5),.07,.06,.08,-.3,.72,.05);Sp(col(0xffd23a,.5),.045,.045,.045,-.3,.8,.1);Cn(col(0xff8a20,.5),.02,0,.04,-.3,.8,.15,6,PI/2,0);
    cstick(-.75,.7,-.32,.15);cstick(-.55,.7,-.36,.12);});
  decoy(-9.3,.8,-24.6,.5,['ברווזון גומי צהוב צף בקצף 🦆 "קווא". זה לא רמז, זו תחושת בטן.','הוא נושא כתר קטן של "מלך הרחצה". אף אחד לא זוכר מי הכתיר אותו.','ריח לבנדר מהמים. הקצף אומר: "לא עכשיו, אני בחופשה".']);
  F(-6.2,0,-22.35,PI,function(){Cn(mWhite,.1,.07,.72,0,0,0,10);Sp(mWhite,.27,.07,.2,0,.8,.0);B(mWhite,.52,.06,.38,0,.76,0);Sp(mBrass,.025,.05,.025,0,.9,-.14);Cy(mBrass,.01,.16,0,.85,-.14,6);Sp(mBrass,.04,.02,.03,.1,.9,-.12);Sp(mBrass,.04,.02,.03,-.1,.9,-.12);
    Sp(mBrass,.4,.5,.03,0,1.65,-.28);Sp(mMirror,.35,.45,.03,0,1.65,-.26);});
  F(-4.6,0,-25.2,0,function(){B(mWhite,.42,.4,.2,0,.4,-.2);B(mWhite,.46,.04,.24,0,.8,-.2);Sp(mWhite,.2,.17,.27,0,.3,.04);Sp(mWhite,.22,.04,.28,0,.5,.04);Cy(mWhite,.1,.3,0,0,.0,8);B(mBrass,.05,.02,.04,0,.84,-.2);});
  rug(-8.0,-23.4,2.2,1.0,0,['#2a5a7a','#3a7a9a','#e8e4d0','#d8b25a']);
  F(-11.7,0,-22.7,PI/2,function(){B(mWalnut,.04,.05,1.0,.0,1.2,0);[-.4,0,.4].forEach(function(z){Cy(mBrass,.02,.04,0,1.18,z,8,PI/2,0);});B(col(0xd8e8f0,.9),.03,.55,.8,.0,.62,0,0);B(col(0x7a1a2c,.9),.04,.5,.7,.03,.65,.0);});
  F(-7.2,0,-24.9,0,function(){Cy(col(0xb88a4a,.9),.22,.5,0,0,0,12);Cy(col(0x8a6a38,.9),.23,.04,0,.5,0,12);});
  F(-4.1,0,-22.4,0,function(){B(mWalnut,.5,1.4,.1,0,0,0);[0,1,2].forEach(function(i){B(mWalnut,.5,.03,.3,0,.2+i*.4,.12);});B(mCream,.4,.12,.24,0,.23,.12);B(col(0x6a9ac0,.9),.4,.12,.24,0,.63,.12);B(col(0xd8a8a0,.9),.4,.12,.24,0,1.03,.12);});
  plantB(-11.2,-22.5,.9,'fern');
  hang(-5.4,2.0,-25.55,0,.6,.8,LAND(3),160,210);
  PL(-7.6,2.5,-25.8,0xffe2b8,.9,9);
})();
/* ===================== סדנת יודאיקה ותפירה ===================== */
(function(){
  var cutM=mPine;
  F(-8.0,0,-27.9,0,function(){B(cutM,2.2,.07,.9,0,.82,0);B(mWalnut,2.2,.04,.9,0,.78,0);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(s){B(mWalnut,.08,.8,.08,s[0]*1.02,0,s[1]*.4);});B(mWalnut,2.0,.05,.6,0,.25,0);
    B(col(0x1d3b8a,.9),1.0,.03,.55,-.3,.89,0,.1);B(mWhite,.9,.025,.5,-.2,.92,.0,.1);for(var i=0;i<5;i++)B(col(0x1d3b8a,.9),.9,.01,.04,-.2,.945,-.2+i*.1,.1);B(mBrass,.6,.015,.04,.3,.9,.2);
    Cy(col(0x8a2a3a,.9),.09,.5,.7,.9,.0,12,0,PI/2);Cy(col(0x2a6a4a,.9),.07,.5,.7,.9,.17,12,0,PI/2);
    hanukkiah(.7,.87,-.2,.55,4);B(mBlack,.17,.012,.02,.35,.9,.18);Cy(col(0xd03a3a,.5),.02,.002,.0,.9,.28,6);
    Cy(col(0xe8d8a0,.6),.12,.01,.1,.88,.18,14);Tor(col(0xd8b25a,.5,.5),.12,.01,-.7,.92,.25,PI/2,0,0);});
  decoy(-8.2,1.0,-27.9,.7,['שולחן חיתוך: בד כחול-לבן, סרגל, וגזירה אחת של "טעות". תמיד יש טעות אחת בכל תפירה ✂️','תפרנית תקרא: "מדדתי פעמיים וחתכתי פעם אחת... והבד עדיין קצר מדי!"','על הבד מצויר: "סמכו על מי שמודד, לא על מי שמנחש".']);
  /* מכונת תפירה */
  F(-6.5,0,-29.4,0,function(){B(mWalnut,1.1,.05,.5,0,.7,0);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(s){B(mWalnut,.05,.7,.05,s[0]*.5,0,s[1]*.2);});B(mBlack,.1,.35,.5,.0,.2,0);Cy(mBrass,.14,.03,0,.28,.0,14,PI/2,0);
    var m=col(0x23232b,.35,.4);B(m,.42,.04,.22,0,.75,0);B(m,.1,.3,.1,.14,.79,0);B(m,.38,.08,.1,.0,1.07,0);Sp(m,.07,.07,.1,-.17,1.1,0);Cy(mSilver,.012,.1,-.17,.95,0,6);Cy(mBrass,.07,.03,.2,1.0,0,12,PI/2,0);Cy(col(0xd03a3a,.6),.028,.05,-.08,1.15,0,8);Cy(col(0x3a8ad0,.6),.028,.05,-.0,1.15,0,8);B(mCream,.12,.005,.1,-.0,.79,.12);});
  chairB(-6.5,-28.7,PI,mPine,col(0x2a6a4a,.9));
  decoy(-6.5,1.0,-29.4,.5,['מכונת התפירה "זינגר" משנת 1932. היא עדיין תופרת, ועדיין מתלוננת 🧵','הדוושה שורקת, החוט מתעקש לצאת מהמחט. תפירה זה סבלנות!','בדיוק עכשיו היא תופרת כיסוי לחלה לשבת. הוא כמעט מוכן.']);
  /* נול */
  F(-10.8,0,-28.9,PI/2,function(){
    [[-.55,-.55],[.55,-.55],[-.55,.55],[.55,.55]].forEach(function(s){B(mOak,.08,1.6,.08,s[0],0,s[1]);});
    B(mOak,1.3,.08,.08,0,1.52,-.55);B(mOak,1.3,.08,.08,0,1.52,.55);B(mOak,.08,.08,1.2,-.55,1.52,0);B(mOak,.08,.08,1.2,.55,1.52,0);
    CyX(mWalnut,.045,1.2,0,1.4,-.45,10);CyX(mWalnut,.045,1.2,0,1.0,.5,10);CyX(mWalnut,.045,1.2,0,.95,-.5,10);
    var tc=[0xf2f0e8,0x1d3b8a,0xf2f0e8,0xf2f0e8,0x1d3b8a,0xd8b25a,0x1d3b8a,0xf2f0e8];
    for(var i=0;i<30;i++){var x=-.54+i*.036;B(col(tc[i%tc.length],.9),.006,.45,.006,x,1.0,-.46,0,0,0);B(col(tc[i%tc.length],.9),.006,.5,.006,x,.95,.1,0,0,.5);}
    B(col(0xf2f0e8,.95),1.08,.01,.5,0,.93,.52,0,0,0);for(var j=0;j<4;j++)B(col(0x1d3b8a,.95),1.08,.012,.05,0,.935,.52-.08*j+.0);
    B(mOak,1.2,.04,.2,0,.5,.7);B(mOak,.5,.05,.3,0,.4,.9);Cy(mOak,.03,.4,-.2,0,.9,8);Cy(mOak,.03,.4,.2,0,.9,8);B(mBrass,1.0,.015,.015,0,1.15,.0);});
  decoy(-10.7,1.0,-28.9,.8,['נול עומד: אורגים בד לציצית. הידעת? בכל פינה של בגד קושרים ציצית: 8 חוטים ו-5 קשרים 🧵','החוטים הכחולים-לבנים נועדו להזכיר תכלת. הגמרא אומרת: "תכלת דומה לים, והים דומה לרקיע".','הנול חורק מעט. זה נשמע כמו "אמן" בשקט.']);
  /* מתלה בדים */
  F(-5.6,0,-26.2,PI,function(){B(mWalnut,1.6,.06,.4,0,0,0);B(mWalnut,1.6,.06,.4,0,1.6,0);[-1,0,1].forEach(function(s){B(mWalnut,.06,1.6,.4,s*.8,0,0);});B(mWalnut,1.6,.04,.36,0,.8,0);
    var cl=[0xd03a3a,0x1d3b8a,0xe8d8a0,0x2a6a4a,0x7a3a8a,0xd8a030,0xe8e8e8,0x2a8a9a];cl.forEach(function(c,i){var r=i<4?0:1;var x=-.6+(i%4)*.4;CyX(col(c,.95),.09,.35,x+.4*0,.12+r*.8+.05+.07,0,10);Cy(col(c,.95),.09,.35,x+.1,.12+r*.8+.01,.0,10,0,PI/2);});});
  /* בובת תצוגה */
  F(-4.4,0,-29.1,0,function(){Cy(mWalnut,.025,1.0,0,0,0,6);B(mWalnut,.4,.03,.04,0,.02,0);B(mWalnut,.04,.03,.4,0,.02,0);Cn(col(0xd8c8a8,.9),.17,.14,.5,0,.95,0,12);Sp(col(0xd8c8a8,.9),.15,.12,.1,0,1.5,0);Cy(col(0xd8c8a8,.9),.04,.1,0,1.55,0,8);Sp(col(0xd8c8a8,.9),.05,.06,.05,0,1.75,0);
    Cn(col(0x1d3b8a,.9),.16,.28,.9,0,.4,0,14);B(mWhite,.34,.2,.02,0,1.2,.15);Tor(mBrass,.12,.01,0,1.5,0,PI/2,0,0);});
  /* תליית חוטים וסמפלר */
  var pegTex=C.canvasTex(320,200,function(c,W,H){c.fillStyle='#8a6a42';c.fillRect(0,0,W,H);seedv=4;for(var y=0;y<4;y++)for(var x=0;x<8;x++){var cx=22+x*38,cy=24+y*46;c.fillStyle='#4a3622';c.fillRect(cx-3,cy-24,6,48);var col2=['#c0392b','#1d3b8a','#e8d8a0','#2a6a4a','#7a3a8a','#d8a030','#f2f0e8','#2a8a9a'][(x+y*3)%8];c.fillStyle=col2;c.fillRect(cx-14,cy-14,28,28);c.fillStyle='rgba(255,255,255,.18)';c.fillRect(cx-14,cy-14,28,6);c.fillStyle='rgba(0,0,0,.3)';c.fillRect(cx-14,cy+8,28,6);c.fillStyle='#e8dcc0';c.fillRect(cx-14,cy-16,28,3);c.fillRect(cx-14,cy+13,28,3);}});
  var pm=new T.Mesh(new T.PlaneGeometry(1.6,1.0),new T.MeshStandardMaterial({map:pegTex,roughness:.9}));pm.position.set(-9.5,1.55,-29.77);S.add(pm);
  B(mWalnut,1.7,.06,.06,-9.5,2.08,-29.76);B(mWalnut,1.7,.06,.06,-9.5,1.02,-29.76);B(mWalnut,.06,1.1,.06,-10.33,1.0,-29.76);B(mWalnut,.06,1.1,.06,-8.67,1.0,-29.76);
  /* רקמה: "נס גדול היה שם" (החידה בחדר המשחקים) */
  var sam=hang(-4.9,1.55,-29.75,0,.8,.55,function(c,W,H){c.fillStyle='#efe6cc';c.fillRect(0,0,W,H);c.strokeStyle='#8a2a2a';c.lineWidth=5;c.setLineDash([8,6]);c.strokeRect(14,14,W-28,H-28);c.setLineDash([]);
    c.fillStyle='#1d3b8a';var fz=58;c.font='bold '+fz+'px Arial, sans-serif';while(c.measureText('נס גדול היה שם').width>W-110&&fz>20){fz-=2;c.font='bold '+fz+'px Arial, sans-serif';}c.textAlign='center';c.textBaseline='middle';c.direction='rtl';c.fillText('נס גדול היה שם',W/2,H*.48);
    c.fillStyle='rgba(239,230,204,.55)';for(var y=0;y<H;y+=6)c.fillRect(0,y,W,1);for(var x=0;x<W;x+=6)c.fillRect(x,0,1,H);
    [[40,50],[W-40,50],[40,H-45],[W-40,H-45]].forEach(function(p){c.save();c.translate(p[0],p[1]);c.fillStyle='#d8a030';c.fillRect(-14,-14,28,28);c.fillStyle='#8a2a2a';c.beginPath();c.moveTo(-14,14);c.lineTo(14,14);c.lineTo(0,34);c.fill();c.restore();});
    c.fillStyle='#2a6a4a';c.font='18px Arial, sans-serif';c.fillText('רקמה בחוט משי',W/2,H-22);},400,275,mWalnut);
  decoy(-4.9,1.55,-29.55,.4,['רקמה ממוסגרת: "נס גדול היה שם". אלה ארבע מילים, ובכל אחת מהן אות שמסתובבת על סביבון 🪡','בלי סביבון, אין סיפור. הרקמה מחכה למי שיסדר אותם בחדר המשחקים.']);
  /* סלסלת כיפות ופריטי יודאיקה */
  F(-7.4,0,-26.5,0,function(){Cy(col(0xb88a4a,.9),.2,.2,0,0,0,12);var cs=[0x1d3b8a,0xd03a3a,0xe8e8e8,0x2a6a4a,0xd8a030];for(var i=0;i<6;i++)Sp(col(cs[i%5],.9),.1,.03,.1,Math.cos(i*1.1)*.08,.22+i*.005,Math.sin(i*1.1)*.08);});
  plantB(-11.3,-26.6,.9,'fern');plantB(-4.1,-26.5,.8,'ficus');
  wallClock(-3.5,2.4,-26.8,-PI/2,.16);
})();
/* ===================== המרפסת ===================== */
(function(){
  var skyTex=C.canvasTex(1024,512,function(c,W,H){var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#02040f');g.addColorStop(.55,'#101e44');g.addColorStop(.8,'#2a3a66');g.addColorStop(1,'#46507a');c.fillStyle=g;c.fillRect(0,0,W,H);seedv=222;
    for(var i=0;i<420;i++){var a=.3+sr()*.7;c.fillStyle='rgba(255,255,255,'+a+')';var sz=sr()<.08?2.5:1.4;c.fillRect(sr()*W,sr()*H*.72,sz,sz);}
    var mg=c.createRadialGradient(W*.7,H*.22,4,W*.7,H*.22,110);mg.addColorStop(0,'rgba(255,248,210,.9)');mg.addColorStop(.25,'rgba(255,240,190,.25)');mg.addColorStop(1,'rgba(255,240,190,0)');c.fillStyle=mg;c.fillRect(0,0,W,H);c.fillStyle='#fbf3cf';c.beginPath();c.arc(W*.7,H*.22,34,0,6.3);c.fill();c.fillStyle='rgba(190,180,140,.5)';c.beginPath();c.arc(W*.7-10,H*.22-6,8,0,6.3);c.fill();c.beginPath();c.arc(W*.7+12,H*.22+10,6,0,6.3);c.fill();
    c.fillStyle='rgba(150,165,205,.18)';[[200,120,170],[520,70,130],[880,150,150]].forEach(function(p){c.beginPath();c.ellipse(p[0],p[1],p[2],18,0,0,6.3);c.fill();});
    c.fillStyle='#0a1220';c.beginPath();c.moveTo(0,H);c.lineTo(0,H*.8);c.bezierCurveTo(W*.15,H*.7,W*.3,H*.82,W*.45,H*.74);c.bezierCurveTo(W*.65,H*.68,W*.8,H*.8,W,H*.72);c.lineTo(W,H);c.fill();
    c.fillStyle='#070d16';for(var t=0;t<40;t++){var tx=sr()*W,ty=H*(.8+sr()*.05);c.beginPath();c.moveTo(tx,ty-26);c.lineTo(tx+10,ty+10);c.lineTo(tx-10,ty+10);c.fill();}
    for(var k=0;k<26;k++){c.fillStyle='rgba(255,'+(180+Math.floor(sr()*50))+',100,.95)';c.fillRect(sr()*W,H*(.84+sr()*.1),3,3);}
    c.fillStyle='#0c1420';c.fillRect(W*.1,H*.64,18,70);c.fillRect(W*.1-8,H*.6,34,12);c.fillStyle='#ffcf6a';c.fillRect(W*.1+5,H*.7,5,8);});
  var skyM=new T.MeshBasicMaterial({map:skyTex,fog:false,toneMapped:false,color:0xcfd4e8});
  var sp=new T.Mesh(new T.PlaneGeometry(70,30),skyM);sp.position.set(-30,12,-30);sp.rotation.y=PI/2;S.add(sp);
  var sp3=new T.Mesh(new T.PlaneGeometry(70,30),skyM);sp3.position.set(-30,12,-52);sp3.rotation.y=PI/4;S.add(sp3);
  var top=new T.Mesh(new T.PlaneGeometry(80,80),new T.MeshBasicMaterial({color:0x050a1c,fog:false}));top.position.set(-20,26,-40);top.rotation.x=PI/2;S.add(top);
  /* הרקע של המרפסת (מישורי שמיים) חייב להיעלם בעליית הגג ובגג, אחרת הוא חותך את כיפת השמיים של הגג בקצה ישר */
  (function(){var CM=cam,spy=new T.Mesh(new T.PlaneGeometry(.01,.01),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));spy.frustumCulled=false;spy.position.set(0,-50,0);spy.onBeforeRender=function(r,sc,c2){CM=c2;};S.add(spy);
    C.winAnim.push(function(){if(!CM)return;var v=CM.position.y<8.2;if(v!==sp.visible){sp.visible=sp3.visible=top.visible=v;}});})();
  /* קרקע ועצים למטה */
  var gt=C.canvasTex(512,512,function(c,W,H){c.fillStyle='#0f2418';c.fillRect(0,0,W,H);seedv=5;for(var i=0;i<2500;i++){c.fillStyle='rgba('+(20+Math.floor(sr()*30))+','+(50+Math.floor(sr()*50))+',30,.6)';c.fillRect(sr()*W,sr()*H,3,4);}c.strokeStyle='#4a4030';c.lineWidth=24;c.beginPath();c.moveTo(W*.5,H);c.bezierCurveTo(W*.45,H*.7,W*.6,H*.5,W*.3,0);c.stroke();c.strokeStyle='rgba(255,230,160,.2)';c.lineWidth=2;c.stroke();});
  gt.wrapS=gt.wrapT=T.RepeatWrapping;gt.repeat.set(4,4);var gm=new T.MeshStandardMaterial({map:gt,roughness:1});
  var gp=new T.Mesh(new T.PlaneGeometry(60,60),gm);gp.rotation.x=-PI/2;gp.position.set(-42,-3.55,-48);S.add(gp);
  var tm1=col(0x0a2014,1),tm2=col(0x4a3220,1);seedv=88;
  for(var i=0;i<26;i++){var tx=-14-sr()*22,tz=-20-sr()*26;if(tx>-12&&tz>-34)continue;var h=2+sr()*2.4;Cy(tm2,.18,h*.6,tx,-3.55,tz,6);Cn(tm1,1.0+sr()*.5,0,h,tx,-3.55+h*.35,tz,7);Cn(tm1,.8,0,h*.8,tx,-3.55+h*.75,tz,7);}
  [[-16,-24],[-20,-28],[-14,-38],[-26,-34],[-30,-24]].forEach(function(p,i){Cy(col(0x303038,.7),.07,3.4,p[0],-3.55,p[1],6);Sp(mFlameGlow,.16,.16,.16,p[0],-.1,p[1]);glow(p[0],-.1,p[1],1.8,false);});
  /* מעקה */
  var rm=mWhiteWood;
  function rail(x0,z0,x1,z1){var len=Math.hypot(x1-x0,z1-z0),n=Math.round(len/.13),ang=Math.atan2(x1-x0,z1-z0);
    for(var i=0;i<=n;i++){var t=i/n,x=x0+(x1-x0)*t,z=z0+(z1-z0)*t;B(rm,.03,.85,.03,x,.12,z);}
    B(rm,.1,.07,len,(x0+x1)/2,.97,(z0+z1)/2,ang);B(rm,.06,.06,len,(x0+x1)/2,.1,(z0+z1)/2,ang);
    for(var j=0;j<=Math.round(len/1.4);j++){var u=j/Math.round(len/1.4),px=x0+(x1-x0)*u,pz=z0+(z1-z0)*u;B(rm,.1,1.0,.1,px,.0,pz);Sp(mBrass,.06,.06,.06,px,1.07,pz);}}
  rail(-11.75,-30.3,-11.75,-33.75);rail(-11.75,-33.75,-3.5,-33.75);
  /* ריהוט מרפסת */
  function wicker(x,z,ry){F(x,0,z,ry,function(){var m=col(0xb98a52,.95);B(m,.55,.06,.5,0,.42,0);B(col(0x3a5a7a,.95),.5,.1,.45,0,.48,0);Sp(m,.28,.3,.05,0,.75,-.24);B(m,.04,.4,.04,-.25,.0,-.2);B(m,.04,.4,.04,.25,.0,-.2);B(m,.04,.4,.04,-.25,.0,.2);B(m,.04,.4,.04,.25,.0,.2);Sp(col(0xe8d8a0,.95),.2,.08,.12,0,.6,-.15);});}
  wicker(-8.2,-31.3,-.5);wicker(-6.9,-31.2,.5);
  F(-7.55,0,-32.1,0,function(){Cy(mBlack,.38,.04,0,.7,0,16);Cy(mBlack,.04,.7,0,0,0,8);Cy(mBlack,.22,.03,0,0,0,10);Cy(col(0x2a2a30,.5,.3),.06,.14,0,.74,0,10);Cy(col(0xffe0a0,.3,0,0xffc060,.9),.05,.12,0,.76,0,10);Cn(col(0x8ad0e0,.2,.2,0x6aa0b0,.3),.06,.04,.05,0,.88,0,10);glow(0,.88,0,.5,true);});
  /* חנוכייה בתיבת זכוכית על המעקה */
  hanukkiah(-5.2,1.04,-33.6,.9,6);
  F(-5.2,1.04,-33.6,0,function(){B(col(0x8ac0d8,.1,.1),.62,.005,.22,0,.0,0);B(col(0x8ac0d8,.1,.1),.005,.5,.22,-.31,0,0);B(col(0x8ac0d8,.1,.1),.005,.5,.22,.31,0,0);B(col(0x8ac0d8,.15,.1),.62,.005,.22,0,.5,0);});
  /* טלסקופ */
  F(-10.6,0,-32.6,.6,function(){[0,2.1,4.2].forEach(function(a){Cy(mBrass,.015,1.1,Math.cos(a)*.22,0,Math.sin(a)*.22,6,Math.sin(a)*.2,-Math.cos(a)*.2);});CyZ(mBrass,.05,.9,0,1.15,.2,12);CyZ(col(0x1d3b8a,.4,.5),.065,.5,0,1.18,.55,12);Sp(mBlack,.06,.06,.03,0,1.18,.82);});
  plantB(-11.3,-30.8,1.3,'ficus');plantB(-4.1,-30.9,1.1,'fern');plantB(-11.3,-33.3,1.1,'fern');plantB(-4.0,-33.3,1.2,'ficus');plantB(-6.0,-30.7,.7,'cactus');plantB(-9.5,-33.5,.8,'fern');
  /* אורות מיתר */
  for(var i=0;i<14;i++){var u=i/13,x=-11.6+u*8.0,y=2.6-Math.sin(u*PI)*.35;Sp(mFlameGlow,.04,.05,.04,x,y,-31.0-Math.sin(u*PI*2)*.0);}
  CyX(mBlack,.006,8.2,-7.6,2.75,-31.0,4);
  glow(-9,2.4,-31,1.2,false);glow(-6,2.4,-31,1.2,false);
  var ow=C.animal('owl');ow.g.position.set(-11.45,Y0+1.05,-31.9);ow.g.rotation.y=PI/2;ow.g.scale.set(1.4,1.4,1.4);
  decoy(-11.45,1.45,-31.9,.5,['ינשוף אמיתי על המעקה 🦉 "הוו". אין לכם מושג אם זה רמז או סתם הוא.','"מי הדליק את הנרות?" הוא שואל. "הוו" זו כל התשובה שתקבלו.']);
  decoy(-5.2,1.3,-33.55,.5,['חנוכייה בתיבת זכוכית על המרפסת. מצווה להדליק במקום שרואים מבחוץ, כדי לפרסם את הנס 🕎','הנרות מוגנים מהרוח. כך נראה "פרסומי ניסא": האור גלוי לכולם.']);
  PL(-7.5,2.8,-32.0,0x8ca4ff,.9,10);
})();
/* ===================== חדר הילדים ===================== */
function dreidelB(x,y,z,s,hex,ry){var m=col(hex,.5,.1);F(x,y,z,ry||0,function(){Cn(m,.1*s,0,.12*s,0,0,0,4,PI,0);B(m,.14*s,.14*s,.14*s,0,.1*s,0,.78);Cy(m,.02*s,.08*s,0,.24*s,0,6);Sp(mBrass,.02*s,.02*s,.02*s,0,.33*s,0);});}
(function(){
  rug(5.2,-18.5,1.3,1.0,0,['#2a4a7a','#e8d8a0','#c0392b','#2a8a4a']);
  var mat2=new T.MeshStandardMaterial({map:C.canvasTex(256,256,function(c,W,H){var g=c.createRadialGradient(128,128,10,128,128,128);g.addColorStop(0,'#f4d46a');g.addColorStop(.5,'#e8b04a');g.addColorStop(.52,'#2a6aa0');g.addColorStop(1,'#1d4a80');c.fillStyle=g;c.fillRect(0,0,W,H);c.strokeStyle='#fff';c.lineWidth=4;c.setLineDash([14,10]);c.beginPath();c.arc(128,128,100,0,6.3);c.stroke();c.setLineDash([]);c.fillStyle='#c0392b';c.font='bold 54px Arial, sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('א ב ג',128,128);c.fillStyle='#2a8a4a';c.beginPath();c.arc(128,36,14,0,6.3);c.fill();c.fillStyle='#fff';for(var i=0;i<12;i++){c.beginPath();c.arc(128+Math.cos(i*.52)*118,128+Math.sin(i*.52)*118,4,0,6.3);c.fill();}}),roughness:1});
  var pm=new T.Mesh(new T.CircleGeometry(1.25,40),mat2);pm.rotation.x=-PI/2;pm.position.set(7.2,.014,-18.4);S.add(pm);
  /* מיטת קומותיים */
  F(9.4,0,-20.2,PI/2,function(){var fm=mPine;
    [[-.5,-1.02],[.5,-1.02],[-.5,1.02],[.5,1.02]].forEach(function(p){B(fm,.07,1.8,.07,p[0],0,p[1]);Sp(mBrass,.045,.045,.045,p[0],1.83,p[1]);});
    [.18,1.0].forEach(function(y,i){B(fm,1.02,.06,2.1,0,y,0);B(i?col(0x2a6a9a,.95):col(0xc0392b,.95),.94,.16,2.0,0,y+.06,.0);B(mWhite,.9,.1,.5,0,y+.18,-.7);B(i?col(0xe8d8a0,.95):col(0xe8d8a0,.95),.94,.05,1.2,0,y+.22,.35);
      B(fm,.04,.3,2.1,.5,y+.06,0);B(fm,.04,.3,2.1,-.5,y+.06,0);});
    B(fm,.04,.5,2.1,.5,1.06,0);B(fm,.04,.5,2.1,-.5,1.06,0);
    for(var i=0;i<4;i++){B(fm,.03,.06,.5,-.52,.3+i*.2,.9,0,0,0);B(fm,.06,.04,.6,-.54,.2+i*.27,.8);}
    B(fm,.04,1.2,.04,-.52,.2,.65);B(fm,.04,1.2,.04,-.52,.2,1.0);Sp(col(0x8a5a3a,.95),.12,.1,.1,0,1.3,-.5);Sp(col(0x8a5a3a,.95),.07,.07,.07,.08,1.4,-.5);Sp(col(0x8a5a3a,.95),.07,.07,.07,-.08,1.4,-.5);});
  /* שידה/ארגז צעצועים */
  F(6.5,0,-20.35,0,function(){B(mPine,.95,.45,.5,0,0,0);B(col(0xc0392b,.8),.97,.06,.52,0,.45,-.0);B(col(0xd8a030,.8),.97,.04,.52,0,.2,0);Pl(new T.MeshStandardMaterial({map:C.canvasTex(256,64,function(c,W,H){c.fillStyle='#f0e0b0';c.fillRect(0,0,W,H);c.font='bold 44px Arial, sans-serif';c.textAlign='center';c.textBaseline='middle';['#c0392b','#1d6aa0','#2a8a4a','#d8a030','#7a3a8a'].forEach(function(cc,i){c.fillStyle=cc;c.fillText('אבגדה'[i],40+i*44,34);});}),roughness:.8}),.5,.2,0,.26,.26,0);
    B(mPine,.95,.05,.5,.0,.51,-.3,0,0,-1.1);Sp(col(0xe83a3a,.6),.1,.1,.1,-.2,.55,.05);Sp(col(0x3a8ae8,.6),.09,.09,.09,.05,.55,.0);Sp(col(0x8a5a3a,.95),.15,.14,.12,.25,.6,0);Sp(col(0x8a5a3a,.95),.09,.09,.09,.25,.76,0);});
  /* עריסה */
  F(4.7,0,-20.2,PI/2,function(){B(mWhiteWood,.7,.06,1.3,0,.28,0);B(col(0xf4eee0,.95),.62,.1,1.2,0,.34,0);Sp(col(0xf0b0c0,.95),.26,.07,.2,0,.46,-.45);B(col(0xa0c8e8,.95),.6,.06,.8,0,.43,.2);
    for(var i=0;i<9;i++){var z=-.58+i*.145;B(mWhiteWood,.025,.5,.025,-.34,.34,z);B(mWhiteWood,.025,.5,.025,.34,.34,z);}B(mWhiteWood,.04,.04,1.3,-.34,.85,0);B(mWhiteWood,.04,.04,1.3,.34,.85,0);
    B(mWhiteWood,.7,.5,.04,0,.34,-.65);B(mWhiteWood,.7,.5,.04,0,.34,.65);[-1,1].forEach(function(s){Cy(mWhiteWood,.04,.8,s*.34,0,-.65,8);Cy(mWhiteWood,.04,.8,s*.34,0,.65,8);Sp(mBrass,.05,.05,.05,s*.34,.85,-.65);Sp(mBrass,.05,.05,.05,s*.34,.85,.65);});});
  /* מובייל מסתובב */
  var mob=new T.Group();mob.position.set(4.7,2.35,-20.2);var rm=new T.MeshStandardMaterial({color:0xd4a63c,metalness:.7,roughness:.35});
  var rod=new T.Mesh(new T.CylinderGeometry(.01,.01,.04,6),rm);rod.scale.y=3;rod.position.y=.4;mob.add(rod);var arm=new T.Mesh(new T.BoxGeometry(.7,.012,.012),rm);arm.position.y=.0;mob.add(arm);var arm2=arm.clone();arm2.rotation.y=PI/2;mob.add(arm2);
  [[.35,0,0xe8b040],[-.35,0,0xc0392b],[0,.35,0x2a6aa0],[0,-.35,0x2a8a4a]].forEach(function(p,i){var m=new T.Mesh(i%2?new T.OctahedronGeometry(.07):new T.ConeGeometry(.06,.14,4),new T.MeshStandardMaterial({color:p[2],roughness:.5,emissive:p[2],emissiveIntensity:.15}));m.position.set(p[0],-.2,p[1]);mob.add(m);var st=new T.Mesh(new T.BoxGeometry(.004,.2,.004),rm);st.position.set(p[0],-.08,p[1]);mob.add(st);});
  S.add(mob);C.winAnim.push(function(t){mob.rotation.y=t*.6;});
  /* שולחן ילדים וכיסאות */
  F(7.2,0,-16.9,PI,function(){B(mPine,.7,.04,.5,0,.45,0);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(s){Cy(mPine,.025,.45,s[0]*.3,0,s[1]*.2,6);});Cy(col(0xf4f0e8,.5),.05,.04,-.15,.5,0,10);Cy(col(0xf4f0e8,.5),.05,.04,.15,.5,0,10);Cy(col(0xe8b040,.5),.07,.05,0,.49,-.1,10);dreidelB(0,.49,.1,.45,0x2a6aa0);});
  F(6.5,0,-17.5,PI,function(){B(mPine,.3,.03,.3,0,.26,0);B(mPine,.3,.3,.03,0,.26,-.14);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(s){Cy(mPine,.015,.26,s[0]*.12,0,s[1]*.12,6);});});
  F(7.9,0,-17.5,PI,function(){B(mPine,.3,.03,.3,0,.26,0);B(mPine,.3,.3,.03,0,.26,-.14);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(s){Cy(mPine,.015,.26,s[0]*.12,0,s[1]*.12,6);});});
  /* סוס נדנדה */
  F(10.9,0,-17.2,-1.2,function(){var m=col(0xb8864e,.7);B(mWalnut,1.0,.04,.1,0,0,-.18);B(mWalnut,1.0,.04,.1,0,0,.18);Sp(m,.45,.2,.16,0,.6,0);Sp(m,.14,.2,.1,.45,.9,0);Sp(m,.1,.1,.08,.58,.9,0);Sp(col(0x2a1a10,.8),.04,.14,.03,.4,1.05,0);[[-.3,-.1],[-.3,.1],[.3,-.1],[.3,.1]].forEach(function(p){Cy(m,.03,.5,p[0],.1,p[1],6,0,p[0]*.3);});Sp(col(0xc0392b,.8),.2,.04,.16,0,.8,0);Cy(mBrass,.01,.1,.45,.95,0,6,PI/2,0);Sp(col(0x2a1a10,.8),.04,.2,.03,-.45,.6,0);});
  decoy(10.9,.7,-17.2,.55,['סוס נדנדה בשם "מרחב": רץ קדימה ואחורה בלי להתקדם בכלל 🐴','הוא נעדר אוכף, אבל יש לו כבוד.','על הרגל כתוב: "נבנה במיוחד לפרש בן 6, מקסימום 8 קילו".']);
  /* מגדל קוביות אותיות */
  [['א',0xc0392b],['ב',0x2a6aa0],['ג',0x2a8a4a],['ד',0xd8a030]].forEach(function(l,i){var m=new T.MeshStandardMaterial({map:C.canvasTex(64,64,function(c,W,H){c.fillStyle='#'+('000000'+l[1].toString(16)).slice(-6);c.fillRect(0,0,W,H);c.fillStyle='#fff';c.font='bold 42px Arial, sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(l[0],32,36);c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=3;c.strokeRect(3,3,58,58);}),roughness:.6});
    B(m,.2,.2,.2,[5.9,6.15,6.0,6.05][i],[0,0,.2,.4][i],[-17.2,-17.15,-17.2,-17.18][i],[.2,-.1,.1,.3][i]);});
  /* מדף סביבונים על הקיר */
  F(6.3,1.6,-20.74,0,function(){B(mPine,1.6,.04,.16,0,0,0);[0,1,2,3,4].forEach(function(i){dreidelB(-.6+i*.3,.04,0,.6,[0xc0392b,0x2a6aa0,0x2a8a4a,0xd8a030,0x7a3a8a][i],i*.5);});});
  decoy(6.3,1.75,-20.6,.6,['חמישה סביבונים על המדף. על אחד כתוב נ׳, על אחר ג׳, ה׳, ש׳: "נס גדול היה שם". בישראל כתוב "פ" במקום "ש", "נס גדול היה פה" 🎲','הידעת? ההגדרה של סביבון: ארבע אותיות, ארבע צלעות, ואלף ויכוחים על מי מנצח.','סביבון הוא משחק ילדים, אבל הוא סיפור שלם: בימי היוונים לימדו תורה בסתר ושיחקו בסביבון כדי להתחפש 🕎']);
  /* דובי ישן */
  F(8.4,0,-16.9,PI,function(){var m=col(0xb88a58,.95);Sp(m,.15,.17,.13,0,.15,0);Sp(m,.11,.11,.11,0,.36,0);Sp(m,.04,.04,.03,-.08,.45,0);Sp(m,.04,.04,.03,.08,.45,0);Sp(col(0xe8d8b0,.9),.05,.04,.03,0,.34,.1);Sp(m,.05,.1,.05,-.17,.17,.0);Sp(m,.05,.1,.05,.17,.17,.0);Sp(col(0xc0392b,.8),.1,.03,.04,0,.24,.05);});
  bshelf(8.2,-16.38,PI,1.5,1.3,41,.3);
  /* פוסטר אותיות */
  hang(3.48,1.7,-20.0,PI/2,.8,1.05,function(c,W,H){c.fillStyle='#fdf2d0';c.fillRect(0,0,W,H);c.fillStyle='#c0392b';c.font='bold 30px Arial, sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('האלף-בית של הילדים',W/2,28,W-24);var L=['א','ב','ג','ד','ה','ו','ז','ח','ט','י','כ','ל'],cl=['#c0392b','#1d6aa0','#2a8a4a','#d8a030','#7a3a8a','#c0392b'];for(var i=0;i<12;i++){var x=40+(i%3)*75,y=84+Math.floor(i/3)*70;c.fillStyle=cl[i%6];c.beginPath();c.arc(x,y,28,0,6.3);c.fill();c.fillStyle='#fff';c.font='bold 36px Arial, sans-serif';c.fillText(L[i],x,y+3);}
    c.fillStyle='#4a3a2a';c.font='18px Arial, sans-serif';c.fillText('אותיות וסביבונים',W/2,H-22);},260,340,mPine);
  hang(9.9,2.0,-16.25,PI,.9,.6,LAND(3),240,160,mPine);
  plantB(11.2,-20.3,.9,'fern');plantB(4.1,-16.8,.8,'fern');
  hanukkiah(11.58,.98,-18.5,.7,3,-PI/2);
  wallClock(3.48,2.45,-17.0,PI/2,.15);
  PL(7.5,2.5,-18.5,0xffd6a8,.95,9);
  /* רכבת */
  var trains=[];[0,1,2,3].forEach(function(i){var g=new T.Group();var cm=[0xc0392b,0x2a6aa0,0x2a8a4a,0xd8a030][i];var b=new T.Mesh(new T.BoxGeometry(i?.16:.2,.1,.1),new T.MeshStandardMaterial({color:cm,roughness:.5}));b.position.y=.1;g.add(b);if(!i){var ch=new T.Mesh(new T.CylinderGeometry(.04,.04,.14,8),new T.MeshStandardMaterial({color:0x222222}));ch.position.set(.06,.2,0);g.add(ch);}
    [-.06,.06].forEach(function(x){[-.05,.05].forEach(function(z){var w=new T.Mesh(new T.CylinderGeometry(.025,.025,.02,8),new T.MeshStandardMaterial({color:0x222222}));w.rotation.x=PI/2;w.position.set(x,.03,z);g.add(w);});});S.add(g);trains.push(g);});
  C.winAnim.push(function(t){trains.forEach(function(g,i){var a=t*.7-i*.32;g.position.x=7.2+Math.cos(a)*.85;g.position.z=-18.4+Math.sin(a)*.85;g.position.y=Y0+.02;g.rotation.y=-a;});});
  decoy(7.2,.2,-18.4,.6,['רכבת צעצוע נוסעת במעגל. התחנה הבאה: סופגניות 🚂','הקטר שורק: "פוף-פוף!", ואין אף נוסע. כנראה כולם נתקעו בחדר המשחקים.','על הקרון האחרון: "מסלול: חדר ילדים ← חדר ילדים. שירות מהיר."']);
})();
/* ===================== הספרייה והמשרד ===================== */
var libIn={};
(function(){
  rug(8.0,-23.7,5.2,3.6,0,['#1a3a2a','#2a5a3a','#d8b25a','#6a2a2a']);
  var seeds=[3,8,13,21,34];
  [4.35,5.9,7.45,9.0,10.55].forEach(function(x,i){bshelf(x,-26.04,0,1.5,2.6,seeds[i],.32);});
  [4.35,5.9,7.45,9.0].forEach(function(x,i){bshelf(x,-21.36,PI,1.5,2.6,seeds[(i+2)%5],.32);});
  bshelf(11.64,-21.83,-PI/2,1.0,2.3,55,.3);bshelf(11.64,-25.57,-PI/2,1.1,2.3,66,.3);
  /* סולם ספרייה */
  F(7.45,0,-25.6,0,function(){B(mWalnut,.05,2.6,.04,-.35,0,.45,0,0,-.22);B(mWalnut,.05,2.6,.04,.35,0,.45,0,0,-.22);for(var i=0;i<8;i++)B(mWalnut,.7,.04,.1,0,.3+i*.28,.35-i*.075);CyX(mBrass,.015,.9,0,2.45,-.12,6);});
  /* ארון יודאיקה */
  F(10.55,0,-21.45,PI,function(){B(mEbony,1.4,.12,.45,0,0,0);B(mEbony,.06,2.0,.4,-.66,.12,0);B(mEbony,.06,2.0,.4,.66,.12,0);B(mEbony,1.4,.1,.45,0,2.1,0);B(col(0x1a1a1e,.9),1.3,1.95,.02,0,.14,-.2);
    [.14,.6,1.05,1.5].forEach(function(y){B(col(0x9ac4e0,.1,.1),1.28,.02,.38,0,y+.3,0);});
    hanukkiah(-.35,.74,0,.7,8);hanukkiah(.35,.74,0,.7,8);Cy(mSilver,.06,.18,-.35,.17,0,10);Cn(mSilver,.04,.07,.1,-.35,.35,0,10);Cn(mBrass,.05,.03,.12,.1,.17,0,10);Sp(mBrass,.07,.08,.07,.5,.22,0);Cy(mBrass,.015,.06,.5,.3,0,6);
    Cy(mSilver,.05,.05,-.1,1.07,0,10);Sp(mSilver,.07,.08,.07,.2,1.14,0);B(mCopper,.2,.06,.14,.4,1.07,0);Cy(col(0xe8e4d8,.5),.05,.1,.0,1.52,0,8);B(col(0x6a1428,.9),.3,.14,.12,-.4,1.52,0);B(col(0x2a5a9a,.9),.25,.2,.12,.4,1.52,0);});
  decoy(10.55,1.1,-21.7,.7,['ארון יודאיקה: חנוכיות, גביע קידוש, ובושם "בשמים" לאחר הבדלה. כל חפץ מתעקש שהוא הכי מיוחד ✨','החנוכייה של סבתא-רבתא: "אל תגעו, זה זהב!" (זה פליז, אבל לא נגלה לה).','בגביע הקידוש אין יין היום. רק הד של "בורא פרי הגפן".']);
  /* שולחן עבודה ענק */
  F(9.0,0,-23.7,-PI/2,function(){
    B(col(0x1f4a30,.7),2.6,.03,1.2,0,.8,0);B(mWalnut,2.7,.06,1.3,0,.74,0);B(mBrass,2.62,.015,1.22,0,.82,0);
    [-1,1].forEach(function(s){var px=s*.95;B(mWalnut,.6,.74,1.1,px,0,0);for(var d=0;d<3;d++){B(mMaho,.52,.2,.03,px,.08+d*.22,.56);B(mBrass,.14,.025,.03,px,.17+d*.22,.585);Sp(mBrass,.025,.025,.02,px-.2,.18+d*.22,.585);}});
    B(mWalnut,1.3,.5,.04,0,.2,-.5);B(mWalnut,1.4,.12,1.2,0,.62,0);
    /* מנורת בנקאים */
    F(-.95,.82,-.2,0,function(){Cy(mBrass,.1,.03,0,0,0,10);Cy(mBrass,.015,.3,0,.03,0,6);B(mGreenL,.34,.16,.16,0,.3,0);B(mBrass,.34,.02,.17,0,.45,0);B(mLampOn,.28,.015,.1,0,.285,0);});
    /* דיו וסוכך */
    F(.2,.82,-.25,0,function(){Cy(col(0x111118,.2,.4),.06,.08,0,0,0,10);Cy(mBrass,.062,.015,0,.08,0,10);Cy(col(0xf4f0e8,.8),.006,.35,.04,.05,0,5,0,.35);B(col(0xf4f0e8,.8),.02,.12,.003,.1,.3,0,0,.35);});
    /* ספר פתוח וניירות */
    B(mCream,.35,.025,.25,.5,.82,.1,.2);B(mCream,.35,.025,.25,.5,.845,.1,.2);B(col(0x5a1a1a,.9),.38,.03,.28,.5,.8,.1,.2);bookStack(.1,.82,.28,3,.3);
    B(col(0xf0e8d0,.9),.3,.004,.2,-.35,.83,.2,.3);B(col(0xf0e8d0,.9),.3,.004,.2,-.3,.835,.2,-.1);
    Cy(col(0x8a6a3a,.9),.04,.2,-.6,.82,.35,8,0,PI/2);Sp(mSilver,.08,.003,.08,-.62,.93,.3);
    B(mWalnut,.07,.018,.07,0,.83,0);CyX(mBrass,.03,.04,.8,.9,-.3,8);
    Cy(col(0xc8d8e8,.1,.1),.06,.14,.65,.82,-.3,10);Cy(col(0xe8c070,.5),.05,.1,.65,.84,-.3,10);
  });
  glow(9.2,1.22,-24.65,.5,false);
  /* כיסא משרד */
  armchair(9.9,-23.7,-PI/2,col(0x4a2a1a,.7),mEbony);
  armchair(7.5,-24.8,PI/2,col(0x3a2a4a,.9));armchair(7.5,-22.6,PI/2,col(0x3a2a4a,.9));
  /* גלובוס */
  var gt=C.canvasTex(256,128,function(c,W,H){c.fillStyle='#2a6aa0';c.fillRect(0,0,W,H);c.fillStyle='#4a8a3a';[[30,40,40,22],[90,30,26,20],[120,60,26,30],[170,44,50,24],[210,80,24,16],[70,90,24,14],[150,95,20,10]].forEach(function(p){c.beginPath();c.ellipse(p[0],p[1],p[2],p[3],0,0,6.3);c.fill();});c.fillStyle='#d8c070';c.beginPath();c.ellipse(160,58,10,6,0,0,6.3);c.fill();c.fillStyle='#f4f4f4';c.fillRect(0,0,W,6);c.fillRect(0,H-6,W,6);c.strokeStyle='rgba(255,255,255,.25)';c.lineWidth=1;for(var i=0;i<12;i++){c.beginPath();c.moveTo(i*W/12,0);c.lineTo(i*W/12,H);c.stroke();}for(var j=1;j<6;j++){c.beginPath();c.moveTo(0,j*H/6);c.lineTo(W,j*H/6);c.stroke();}});
  var globe=new T.Mesh(new T.SphereGeometry(.3,24,16),new T.MeshStandardMaterial({map:gt,roughness:.5}));globe.position.set(5.3,1.18,-25.1);globe.rotation.z=.4;S.add(globe);C.winAnim.push(function(t){globe.rotation.y=t*.25;});
  F(5.3,0,-25.1,0,function(){Cy(mWalnut,.22,.06,0,0,0,14);Cy(mWalnut,.05,.7,0,.06,0,8);Sp(mWalnut,.12,.04,.12,0,.78,0);Tor(mBrass,.34,.012,0,1.18,0,0,PI/2,0);B(mBrass,.02,.02,.03,0,.87,0);});
  decoy(5.3,1.2,-25.1,.5,['גלובוס: ישראל היא נקודה קטנה, אבל כל נקודה כזו מדליקה כמה נרות 🌍','האגודל שלכם על קו המשווה. הגלובוס סוב, הסביבון גם. סוד: הכול מסתובב.','על הגלובוס מסומן חץ קטן: "כאן בן יהודה מלמד לדבר עברית". זה היה מזמן, והמסע עדיין נמשך.']);
  /* נישת קריאה */
  armchair(4.9,-22.3,.6,col(0x7a2a2a,.9));tableR(4.3,-21.7,.45,.45,.55,mWalnut,0);bookStack(4.3,.55,-21.7,3,.2);cstick(4.38,.55,-21.65,.2);
  F(4.1,0,-24.9,0,function(){Cy(mBrass,.1,.03,0,0,0,10);Cy(mBrass,.015,1.5,0,.03,0,6);Cn(mShade,.2,.12,.22,0,1.45,0,12);});glow(4.1,1.55,-24.9,.7,false);
  /* מפה ושעון ותעודות */
  hang(3.46,1.9,-22.15,PI/2,1.1,.8,function(c,W,H){c.fillStyle='#e8d8a8';c.fillRect(0,0,W,H);c.fillStyle='#9ac0d8';c.fillRect(W*.05,H*.1,W*.28,H*.8);c.fillStyle='#c8b070';c.beginPath();c.moveTo(W*.33,H*.12);c.lineTo(W*.52,H*.15);c.lineTo(W*.58,H*.4);c.lineTo(W*.48,H*.7);c.lineTo(W*.4,H*.9);c.lineTo(W*.34,H*.7);c.lineTo(W*.36,H*.4);c.fill();c.fillStyle='#8a6a3a';c.font='bold 18px Arial, sans-serif';c.textAlign='center';c.fillText('מפת הארץ',W*.72,H*.2);c.strokeStyle='#8a3a2a';c.setLineDash([6,4]);c.lineWidth=2;c.beginPath();c.moveTo(W*.45,H*.7);c.lineTo(W*.42,H*.52);c.lineTo(W*.46,H*.38);c.stroke();c.setLineDash([]);c.fillStyle='#8a3a2a';['מודיעין','ירושלים','אילת'].forEach(function(t,i){c.font='13px Arial, sans-serif';c.fillText(t,W*.72,H*(.4+i*.2));});paintFinish(c,W,H);},330,240,mWalnut);
  wallClock(3.48,2.88,-23.7,PI/2,.18);
  hang(3.46,1.8,-25.3,PI/2,.7,.9,LAND(2),200,256,mWalnut);
  plantB(11.2,-21.6,.9,'ficus');
  PL(7.5,2.5,-23.7,0xffc47a,1.0,10);
  /* פתק עם רמז על השולחן */
  var note=new T.Mesh(new T.PlaneGeometry(.26,.18),new T.MeshBasicMaterial({map:C.canvasTex(260,180,function(c,W,H){c.fillStyle='#f6edc8';c.fillRect(0,0,W,H);c.fillStyle='#2a1a0a';c.font='bold 22px Arial, sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('הקוד של המגירה',W/2,32);c.font='17px Arial, sans-serif';c.fillText('נמצא בגלריית האבות',W/2,66);c.fillText('בקיר המערבי, צפונה',W/2,92);c.fillText('בני האם · פילי הצבא',W/2,124);c.fillText('נתחי הגבינה',W/2,150);})}));note.rotation.x=-PI/2;note.rotation.z=.3;note.position.set(8.55,.845,-24.35);S.add(note);
  var nh=C.mkHit('f2note',8.55,.9,-24.35,.28);
  /* המגירה הנעולה */
  F(9.0,0,-23.7,-PI/2,function(){B(col(0x2a2a30,.3,.6),.2,.1,.02,.95,.45,.58);[-1,0,1].forEach(function(k){Cy(mBrass,.022,.02,.95+k*.06,.42,.6,10,PI/2,0);});Sp(mRed,.012,.012,.012,.95,.5,.6);});
  var dh=C.mkHit('f2drawer',8.35,.5,-22.75,.32);
})();
/* ===================== חדר המוזיקה ===================== */
(function(){
  rug(7.6,-28.4,4.6,2.8,0,['#4a1018','#6a1a28','#d8b25a','#2a3a6a']);
  /* פסנתר כנף */
  F(8.2,0,-28.7,0,function(){
    var eb=mEbony;B(eb,1.5,.3,1.0,0,.55,.45);addG(eb,gCyl(1,1,28),0,.55+.15,-.4,0,0,0,.75,.3,.9);
    B(eb,1.42,.04,.9,0,.86,.45);addG(eb,gCyl(1,1,28),0,.88,-.4,0,0,0,.71,.04,.86);
    F(.72,.9,-.15,0,function(){B(eb,1.4,.03,1.7,-.7,0,-.0);},-.62);
    Cy(eb,.01,.55,-.3,.9,-.9,5,0,.0);
    [[-.62,.8],[.62,.8],[0,-1.0]].forEach(function(p){Cy(eb,.05,.55,p[0],0,p[1],8);Sp(mBrass,.06,.04,.06,p[0],.02,p[1]);});
    B(mWhite,1.2,.04,.16,0,.84,1.0);for(var i=0;i<13;i++)B(mBlack,.034,.03,.1,-.54+i*.09+(i%7===2||i%7===6?.5:0)*0+.0,.88,.96);
    B(eb,1.4,.08,.08,0,.78,1.1);B(eb,.7,.3,.03,0,.9,.76,0,0,-.25);Pl(new T.MeshBasicMaterial({map:C.canvasTex(200,120,function(c,W,H){c.fillStyle='#f4ecd0';c.fillRect(0,0,W,H);c.strokeStyle='#222';c.lineWidth=1.2;for(var s=0;s<2;s++)for(var l=0;l<5;l++){c.beginPath();c.moveTo(10,24+s*52+l*6);c.lineTo(190,24+s*52+l*6);c.stroke();}c.fillStyle='#222';for(var n=0;n<18;n++){c.beginPath();c.ellipse(20+n*9.5,28+(n*7%4)*3+(n>9?52:0),3,2.2,0,0,6.3);c.fill();c.fillRect(22+n*9.5,12+(n*7%4)*3+(n>9?52:0)+10,1.2,18);}c.font='11px Arial';c.fillStyle='#600';c.fillText('מעוז צור ישועתי',W/2,14);})}),.46,.27,0,1.05,.785,0,-.25);
    [-1,1].forEach(function(s){Cy(mBrass,.03,.015,s*.12,.04,.5,6);});
    F(0,0,1.55,0,function(){Cy(eb,.27,.4,0,0,0,14);Cy(col(0x7a1a2c,.9),.28,.08,0,.4,0,14);Sp(col(0x7a1a2c,.9),.26,.05,.26,0,.48,0);});
    cstick(-.5,.9,-.3,.3);cstick(-.3,.9,-.5,.24);B(mCream,.5,.005,.35,.2,.9,-.1,.4);
  });
  /* כינור וגיטרה על הקיר */
  F(5.4,1.45,-30.14,0,function(){var m=col(0x9a4a1a,.35,.1);Sp(m,.1,.15,.03,0,0,0);Sp(m,.08,.1,.03,0,.17,0);B(mBlack,.03,.32,.02,0,.2,0);Sp(m,.02,.04,.02,0,.55,0);B(mBlack,.01,.5,.005,0,.08,.025);B(mBrass,.01,.08,.005,0,-.15,.03);CyZ(mBlack,.003,.5,.0,.1,.03,3);});
  F(9.4,1.2,-30.14,0,function(){var m=col(0xc08a3a,.4,.1);Sp(m,.17,.2,.04,0,0,0);Sp(m,.13,.13,.04,0,.24,0);B(mBlack,.045,.55,.025,0,.28,0);B(mBlack,.1,.08,.025,0,.85,0);CyZ(mBlack,.06,.02,0,.0,.04,14);B(mBlack,.1,.015,.03,0,-.1,.03);});
  /* צ'לו בפינה */
  F(4.5,0,-29.5,.5,function(){var m=col(0x8a4a1a,.35,.1);Sp(m,.2,.28,.1,0,.6,0);Sp(m,.16,.2,.1,0,.9,0);B(mBlack,.04,.8,.03,0,.85,0);Sp(mBlack,.04,.06,.03,0,1.75,0);Cy(mBrass,.01,.4,0,0,0,5);B(col(0xf0e8d0,.9),.005,.9,.002,0,.8,.06);B(mBlack,.01,.7,.01,.2,.7,-.1,0,.0,.0);});
  decoy(4.5,1.0,-29.5,.5,['צ׳לו: הצליל שלו מזכיר דוב שמשחק בפסנתר 🐻','החבל שלו נקרא "קשת". הוא מנסה פעם אחת ליום לירות חץ... אל תדאגו, זה רק עשב.']);
  /* כן תווים */
  F(6.0,0,-27.4,-.5,function(){[0,2.1,4.2].forEach(function(a){Cy(mBlack,.012,1.2,Math.cos(a)*.18,0,Math.sin(a)*.18,5,Math.sin(a)*.14,-Math.cos(a)*.14);});B(mBlack,.5,.3,.02,0,1.05,0,0,0,-.15);B(col(0xf4ecd0,.9),.44,.26,.003,0,1.07,.015,0,0,-.15);});
  /* תוכי בכלוב */
  F(4.7,0,-27.5,0,function(){Cy(mBlack,.2,.04,0,0,0,10);Cy(mBlack,.02,.8,0,.04,0,6);[0,1,2,3,4,5,6,7,8,9,10,11].forEach(function(i){var a=i*PI/6;Cy(mBrass,.006,.5,Math.cos(a)*.22,.9,Math.sin(a)*.22,4);});Cy(mBrass,.22,.02,0,.88,0,12);Cy(mBrass,.22,.02,0,1.4,0,12);Sp(mBrass,.2,.12,.2,0,1.42,0);Cy(mBrass,.01,.2,0,1.5,0,4);Tor(mBrass,.05,.008,0,1.72,0,PI/2,0,0);B(mWalnut,.35,.02,.02,0,1.06,0);
    bird(0,1.14,0,0,2.2,0x3aa04a,0xe8b030);Sp(col(0xd03a3a,.7),.06,.04,.05,0,1.37,.0);});
  decoy(4.7,1.4,-27.5,.5,['תוכי: "שבת שלום!" הוא קורא, גם כשעכשיו יום שלישי 🦜','הוא מחקה את סבא כשהוא אומר "עוד סופגנייה אחת ודי". הוא אמר את זה 11 פעמים הבוקר.','"סביבון... סביבון..." התוכי חוזר על המילה. לא יודע איזו שורה בא אחריה.']);
  /* גרמופון */
  F(10.8,0,-30.0,-.3,function(){B(mWalnut,.6,.7,.5,0,0,0);B(mMaho,.62,.04,.52,0,.7,0);Cy(mBlack,.19,.015,-.1,.74,0,18);Cy(mBrass,.01,.05,-.1,.74,0,4);Cn(mBrass,.04,.3,.45,.15,.8,0,16,0,.0);addG(mBrass,gCyl(.55,.09,20),.15,1.05,0,0,0,-.7,.3,.5,.3);B(mBrass,.3,.01,.01,.0,.78,.1,0,0.0);B(mBrass,.04,.04,.04,.22,.75,.2);});
  decoy(10.8,1.0,-30.0,.55,['גרמופון עתיק: מנגן את "אני ואתה נשנה את העולם" בגרסה של סבא-רבא 🎵','כשמסובבים את הידית הוא משמיע חרחור... ובסוף: "חג שמח" בקול גרוני.']);
  hang(3.47,1.9,-26.9,PI/2,.7,.9,LAND(1),200,256,mMaho);
  hang(7.0,2.1,-26.65,PI,.9,.6,LAND(0),240,160,mMaho);
  plantB(11.2,-26.9,1.0,'ficus');plantB(4.0,-30.0,.8,'fern');
  wallClock(3.48,2.86,-28.4,PI/2,.14);
  PL(7.6,2.5,-30.4,0xffd08a,1.0,10);
})();
/* ===================== חדר המשחקים ===================== */
var dreidelSeq=[],dreidelObjs=[];
(function(){
  rug(7.6,-32.2,5.6,2.6,0,['#12203a','#1e3358','#e0b040','#c0392b']);
  /* טניס שולחן */
  F(7.2,0,-32.2,0,function(){var g=col(0x1d6a4a,.55);B(g,2.74,.04,1.52,0,.72,0);B(col(0xf4f4f4,.6),2.7,.005,.02,0,.765,0);B(col(0xf4f4f4,.6),.02,.005,1.5,0,.765,0);[-1,1].forEach(function(s){B(col(0xf4f4f4,.6),.02,.005,1.5,s*1.36,.765,0);});B(col(0xf4f4f4,.6),2.7,.005,.02,0,.765,.75);B(col(0xf4f4f4,.6),2.7,.005,.02,0,.765,-.75);
    B(col(0x2a2a2a,.8),.01,.15,1.6,0,.76,0);B(col(0xf0f0f0,.8),.012,.03,1.6,0,.88,0);B(mSilver,.02,.18,.03,0,.76,.8);B(mSilver,.02,.18,.03,0,.76,-.8);
    [[-1.2,-.6],[1.2,-.6],[-1.2,.6],[1.2,.6]].forEach(function(p){B(mBlack,.06,.72,.06,p[0],0,p[1]);});B(mBlack,2.5,.04,.04,0,.4,.5);B(mBlack,2.5,.04,.04,0,.4,-.5);
    Cy(col(0xc0392b,.7),.09,.01,-.9,.77,.3,14);Cy(col(0x2a6aa0,.7),.09,.01,.9,.77,-.3,14);B(col(0xb88a58,.8),.02,.1,.04,-.9,.77,.3);Sp(mWhite,.02,.02,.02,.2,.78,.2);});
  decoy(7.2,.9,-32.2,.9,['שולחן טניס: הכדור הלבן נעלם מתחת לשידה. שוב 🏓','הכדור היחיד שנשאר נושא סימן של שיניים. אולי של הכלב מלמטה.','השיא של הבית בטניס: 7 החזרים. השיא בלהיעלב אחרי הפסד: אינסוף.']);
  /* שולחן שחמט */
  F(10.6,0,-31.2,.0,function(){B(mWalnut,.8,.04,.8,0,.7,0);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(s){Cy(mWalnut,.03,.7,s[0]*.36,0,s[1]*.36,8);});
    Pl(new T.MeshBasicMaterial({map:C.canvasTex(256,256,function(c,W,H){for(var i=0;i<8;i++)for(var j=0;j<8;j++){c.fillStyle=(i+j)%2?'#3a2a1a':'#e8d8b0';c.fillRect(i*32,j*32,32,32);}c.strokeStyle='#8a6a2a';c.lineWidth=6;c.strokeRect(3,3,250,250);}),color:0xdddddd}),.7,.7,0,.745,0,0,-PI/2);
    for(var i=0;i<8;i++){var x=-.3+i*.085;Cy(mWhite,.025,.05,x,.745,.22,8);Sp(mWhite,.024,.024,.024,x,.82,.22);Cy(mBlack,.025,.05,x,.745,-.22,8);Sp(mBlack,.024,.024,.024,x,.82,-.22);}
    [[.0,.3,mWhite],[.0,-.3,mBlack]].forEach(function(p){Cy(p[2],.03,.1,p[0],.745,p[1]*.88,8);Sp(p[2],.03,.03,.03,p[0],.87,p[1]*.88);Cy(p[2],.015,.03,p[0],.97,p[1]*.88,6);});Cy(mWhite,.03,.08,.12,.745,.3,8);Cy(mBlack,.03,.08,-.12,.745,-.3,8);});
  F(10.6,0,-31.7,0,function(){});
  chairB(10.6,-30.3,PI,mWalnut,col(0x3a2a4a,.9));chairB(10.6,-32.1,0,mWalnut,col(0x3a2a4a,.9));
  decoy(10.6,.9,-31.2,.6,['שחמט באמצע משחק: המלך הלבן בסכנה. המלכה השחורה נראית מרוצה מדי ♟️','"מט!" אמר הנכד. "לא!" אמר הסבא, "זה רק פט". הם מתווכחים כבר חצי שעה.']);
  /* מטרת חצים */
  var dbm=new T.Mesh(new T.CircleGeometry(.28,28),new T.MeshBasicMaterial({map:C.canvasTex(256,256,function(c,W,H){c.fillStyle='#111';c.beginPath();c.arc(128,128,126,0,6.3);c.fill();for(var r=0;r<5;r++){c.fillStyle=r%2?'#e8e0c0':'#111';c.beginPath();c.arc(128,128,120-r*22,0,6.3);c.fill();}c.fillStyle='#c0392b';c.beginPath();c.arc(128,128,14,0,6.3);c.fill();c.fillStyle='#2a8a4a';c.beginPath();c.arc(128,128,7,0,6.3);c.fill();c.strokeStyle='#999';c.lineWidth=2;for(var k=0;k<20;k++){c.beginPath();c.moveTo(128,128);c.lineTo(128+Math.cos(k*.314)*126,128+Math.sin(k*.314)*126);c.stroke();}})}));dbm.position.set(5.2,2.0,-33.72);S.add(dbm);
  F(5.2,2.0,-33.7,0,function(){B(mWalnut,.66,.66,.03,0,-.33,-.01);Tor(mBrass,.31,.01,0,0,.0,0,0,0);[[.1,.05],[-.1,.1],[.04,-.12]].forEach(function(p){B(mBrass,.005,.005,.14,p[0],p[1],.07);B(col(0xd03a3a,.6),.02,.02,.04,p[0],p[1],.14);});});
  decoy(5.2,2.0,-33.6,.4,['מטרת חצים: שלושה חצים בפנים, אחד בתקרה, ואחד בכלב (מזל שהיה דמיוני) 🎯','על הלוח: "בול" תמיד נחשב. "כמעט בול" נחשב רק אם אין עדים.']);
  /* מדף משחקי קופסה */
  F(9.4,0,-33.5,0,function(){B(mWalnut,1.8,.06,.3,0,0,0);B(mWalnut,1.8,.06,.3,0,1.2,0);[-1,1].forEach(function(s){B(mWalnut,.06,1.2,.3,s*.9,0,0);});[.4,.8].forEach(function(y){B(mWalnut,1.8,.05,.3,0,y,0);});
    var cs=[0xc0392b,0x2a6aa0,0x2a8a4a,0xd8a030,0x7a3a8a,0x2a8a9a,0xe85a2a];for(var r=0;r<3;r++){var x=-.8;for(var i=0;i<7;i++){var w=.1+(i%3)*.05;B(col(cs[(i+r*2)%7],.7),w,.28+(i%2)*.04,.22,x+w/2,.05+r*.4+.01,0,0,.0,0);B(mCream,w-.02,.04,.23,x+w/2,.2+r*.4,0);x+=w+.02;}}});
  decoy(9.4,.8,-33.4,.7,['מדף משחקי קופסה: "שש בש", "מונופול" (חסרות 3 קוביות), ופאזל של 5,000 חלקים. מצאנו 4,997 🧩','משחק הלוח "דרך המכבים": המנצח הוא מי שמגיע ראשון לפך השמן 🛢️','יש גם משחק על אנשי החנוכה! הפעם החיילים היווניים נוחלים מפלה ענקית.']);
  /* שקי ישיבה */
  [[4.5,-33.0,0xc0392b],[5.4,-31.6,0x2a6aa0],[4.4,-31.4,0xd8a030]].forEach(function(p){F(p[0],0,p[1],p[0]*7,function(){Sp(col(p[2],.9),.35,.22,.33,0,.22,0);Sp(col(p[2],.9),.2,.12,.2,0,.4,0);});});
  /* שולחן קלפים + גלדים */
  F(5.6,0,-33.0,0,function(){B(mWalnut,.9,.05,.9,0,.68,0);Cy(mWalnut,.06,.68,0,0,0,8);B(mWalnut,.5,.03,.5,0,0,0);B(col(0x1d6a4a,.9),.8,.01,.8,0,.73,0);[[-.2,.1],[0,-.2],[.2,.1]].forEach(function(p,i){B(mWhite,.1,.003,.15,p[0],.745+i*.002,p[1],i*.8);});for(var i=0;i<6;i++)Cy(col([0xc0392b,0x2a6aa0,0xd8a030][i%3],.4),.03,.015+.0,-.3+(i%3)*.04,.74+Math.floor(i/3)*.016,.3,10);dreidelB(.3,.73,-.25,.7,0xc0392b,.4);});
  /* חידת הסביבונים */
  var letters=['נ','ג','ה','ש'],order=[2,0,3,1],hexes=[0x2a6aa0,0xc0392b,0x2a8a4a,0xd8a030];
  F(8.2,0,-30.95,PI,function(){B(mWalnut,2.0,.05,.4,0,.82,0);[-.85,.85].forEach(function(x){B(mWalnut,.08,.82,.36,x,0,0);});B(mWalnut,1.9,.04,.3,0,.2,0);B(mCream,.5,.12,.3,-.6,.24,0);B(col(0x6a1428,.9),.5,.1,.3,-.6,.36,0);});
  order.forEach(function(li,pos){var lt=letters[li];var lm=new T.MeshStandardMaterial({map:C.canvasTex(128,128,function(c,W,H){c.fillStyle='#'+('000000'+hexes[li].toString(16)).slice(-6);c.fillRect(0,0,W,H);c.fillStyle='rgba(255,255,255,.25)';c.fillRect(0,0,W,10);c.fillStyle='#fff';c.font='bold 92px Arial, sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(lt,W/2,H/2+6);c.strokeStyle='#e8d8a0';c.lineWidth=7;c.strokeRect(5,5,W-10,H-10);}),roughness:.45,metalness:.15});
    var x=7.4+pos*.55,y=.87,z=-30.95,g=new T.Group();g.position.set(x,Y0+y,z);
    var bd=new T.Mesh(new T.BoxGeometry(.3,.3,.3),lm);bd.position.y=.3;g.add(bd);var tp=new T.Mesh(new T.ConeGeometry(.21,.3,4),new T.MeshStandardMaterial({color:hexes[li],roughness:.45}));tp.rotation.x=PI;tp.rotation.y=PI/4;tp.position.y=.0;g.add(tp);
    var hd=new T.Mesh(new T.CylinderGeometry(.025,.025,.2,8),mBrass);hd.position.y=.55;g.add(hd);var kn=new T.Mesh(new T.SphereGeometry(.04,8,6),mBrass);kn.position.y=.67;g.add(kn);S.add(g);g.position.y=Y0+y+.15;
    var h=C.mkHit('f2dreidel',x,y+.45,z,.26);h.userData.li=li;h.userData.pos=pos;dreidelObjs[li]={g:g,baseY:Y0+y+.15,x:x,z:z};});
  /* שלט לחידה */
  plaque(8.2,2.35,-30.64,PI,1.25,'ארבעה סביבונים','סדרו אותם כך שיספרו את הסיפור');
  decoy(8.2,2.35,-30.7,.5,['"ארבעה סביבונים מחכים לסדר. מישהו תלה בבית משפט של ארבע מילים, האות הראשונה של כל מילה עומדת על סביבון." (בחדר התפירה, מישהו רקם אותו) 🪡']);
  C.winAnim.push(function(t){dreidelObjs.forEach(function(d){if(!d)return;if(d.spin>0){d.spin-=0.016;d.g.rotation.y+=.5;}else if(d.lift>0){d.g.position.y=d.baseY+.1;d.lift-=0.016;}else{d.g.position.y=d.baseY;d.g.rotation.y*=.9;}});});
  wallClock(3.48,2.84,-32.2,PI/2,.13);
  hang(3.46,1.85,-33.2,PI/2,.5,.6,LAND(2),160,190,mWalnut);
  plantB(11.2,-33.4,1.0,'ficus');plantB(4.0,-30.9,.7,'cactus');
  F(11.25,.98,-32.2,0,function(){});hanukkiah(11.58,.98,-32.2,.7,1,-PI/2);
})();
/* ===================== תוספות נוספות (ריצת בנייה: 9 פריטים) ===================== */
(function(){
  function FE(id){(C.feats=C.feats||[]).push('floor2:'+id);}
  function mesh(g,m,x,y,z){var o=new T.Mesh(g,m);o.position.set(x,y,z);S.add(o);return o;}
  var gB=new T.BoxGeometry(1,1,1);
  /* --- חדר המוזיקה: קסילופון + משחק זיכרון צלילים --- */
  var XC=[0xd8423a,0xe8a02c,0x3aa04a,0x3a7ad8],xm=[];
  F(8.9,0,-27.15,0,function(){B(mWalnut,.9,.05,.34,0,.62,0);[-1,1].forEach(function(s){B(mWalnut,.05,.62,.3,s*.4,0,0);});B(mBrass,.82,.015,.04,0,.68,.1);B(mBrass,.82,.015,.04,0,.68,-.1);});
  XC.forEach(function(c,i){var m=new T.MeshStandardMaterial({color:c,roughness:.4,emissive:c,emissiveIntensity:0});xm.push(m);
    var o=mesh(gB,m,8.9+(i-1.5)*.2,.72,-27.15);o.scale.set(.17,.03,.3-i*.03);
    var h=C.mkHit('f2xylo',8.9+(i-1.5)*.2,.75,-27.15,.11);h.userData.li=i;});
  var sim={seq:[],pos:0,show:-1,t:0,state:0,flash:0};
  C.mkHit('f2xylostart',9.62,.75,-27.15,.12);F(9.62,0,-27.15,0,function(){Cy(mWalnut,.15,.03,0,0,0,10);Cy(mWalnut,.025,.6,0,.03,0,6);Cy(mBrass,.08,.02,0,.63,0,12);Cn(mBrass,.07,.02,.1,0,.65,0,12);});
  FE('xylophone');
  C.winAnim.push(function(t){if(sim.state===1){sim.t-=.016;if(sim.t<=0){sim.show++;if(sim.show>=sim.seq.length){sim.state=2;sim.pos=0;sim.show=-1;xm.forEach(function(m){m.emissiveIntensity=0;});C.toast('🎶 עכשיו אתם! נגנו אותם בסדר');}else{sim.t=.55;}}
    xm.forEach(function(m,i){m.emissiveIntensity=(sim.state===1&&sim.seq[sim.show]===i&&sim.t>.15)?1.2:0;});}
    else if(sim.flash>0){sim.flash-=.016;if(sim.flash<=0)xm.forEach(function(m){m.emissiveIntensity=0;});}});
  C.items.f2xylostart=function(){if(sim.state===1)return;sim.seq=[];for(var i=0;i<4;i++)sim.seq.push(Math.floor(Math.random()*4));sim.state=1;sim.show=-1;sim.t=.8;C.sfx('pick');C.toast('🎵 שימו לב לצבעים המאירים');};
  C.items.f2xylo=function(h){var i=h.userData.li;xm.forEach(function(m){m.emissiveIntensity=0;});xm[i].emissiveIntensity=1.2;sim.flash=.3;C.sfx('pick');
    if(sim.state!==2){if(sim.state===0)C.toast('🎵 '+['דו','מי','סול','סי'][i]+' (לחצו על הפעמון להתחלת משחק)');return;}
    if(sim.seq[sim.pos]!==i){sim.state=0;C.sfx('bad');C.toast('❌ לא הצליל הנכון. לחצו על הפעמון להתחלה מחדש');return;}
    sim.pos++;if(sim.pos>=sim.seq.length){sim.state=0;if(!reward(25,'f2_xylo','🎉 נגנתם את המנגינה בלי טעות! +25 נק׳'))C.toast('🎉 יפה מאוד, שוב מנגינה מושלמת!');}else C.toast('✔ '+sim.pos+'/'+sim.seq.length);};
  /* --- חדר המוזיקה: מטרונום מתנדנד --- */
  var mpend;F(10.3,0,-27.1,0,function(){B(mWalnut,.34,.04,.34,0,.7,0);Cn(mWalnut,.09,.035,.3,0,.74,0,4);});
  (function(){var g=new T.Group();g.position.set(10.3,1.04,-27.1);var mt=new T.MeshStandardMaterial({color:0xd4a63c,metalness:.8,roughness:.3});var rod=new T.Mesh(new T.BoxGeometry(.008,.22,.008),mt);rod.position.y=.1;var wt=new T.Mesh(new T.BoxGeometry(.04,.025,.02),new T.MeshStandardMaterial({color:0xb8682e}));wt.position.y=.17;g.add(rod,wt);S.add(g);mpend=g;})();
  C.winAnim.push(function(t){mpend.rotation.z=Math.sin(t*4.2)*.45;});
  decoy(10.3,.95,-27.1,.18,['מטרונום: טיק-טק, טיק-טק. הוא אף פעם לא מאחר, רק התלמידים 🎼','המטרונום קובע: מהר יותר! אבל סבא מנגן לפי הלב ❤️']);
  FE('metronome');
  /* --- חדר הילדים: מובייל כוכבים מסתובב --- */
  (function(){var g=new T.Group();g.position.set(7.2,2.45,-18.4);var sm=new T.MeshStandardMaterial({color:0xf4d46a,emissive:0xf4d46a,emissiveIntensity:.35,roughness:.5});
    var ringM=new T.MeshStandardMaterial({color:0xd4a63c,metalness:.7,roughness:.4});
    var ring=new T.Mesh(new T.TorusGeometry(.4,.012,5,20),ringM);ring.rotation.x=PI/2;g.add(ring);
    var rod=new T.Mesh(new T.CylinderGeometry(.008,.008,.75,5),ringM);rod.position.y=.37;g.add(rod);
    var sg=new T.OctahedronGeometry(.07,0);
    for(var i=0;i<5;i++){var a=i*PI*2/5;var st=new T.Mesh(sg,sm);st.scale.set(1,1.4,.5);st.position.set(Math.cos(a)*.4,-.28-(i%2)*.1,Math.sin(a)*.4);g.add(st);
      var th=new T.Mesh(new T.CylinderGeometry(.003,.003,.28+(i%2)*.1,3),ringM);th.position.set(Math.cos(a)*.4,-.14-(i%2)*.05,Math.sin(a)*.4);g.add(th);}
    S.add(g);C.winAnim.push(function(t){g.rotation.y=t*.6;});})();
  decoy(7.2,2.2,-18.4,.5,['מובייל כוכבים: מסתובב לאט כדי שהתינוק ירדם ⭐','אחד הכוכבים תמיד נראה כאילו הוא קורץ... כנראה סתם אור 🌟']);
  FE('mobile');
  /* --- הספרייה: ינשוף על מוט --- */
  F(4.2,0,-25.4,0,function(){Cy(mWalnut,.14,.03,0,0,0,10);Cy(mWalnut,.03,1.2,0,.03,0,6);B(mWalnut,.34,.03,.05,0,1.23,0);});
  (function(){var a=C.putAnimal('owl',4.2,-25.4,.5,.9);a.g.position.y=1.26+Y0;})();
  decoy(4.2,1.5,-25.4,.3,['ינשוף: "הו-הו, שקט בספרייה!" 🦉','הוא קורא רק ספרי חוכמה, ובעיקר מחלק עצות שאף אחד לא ביקש.']);
  FE('owl');
  /* --- האמבטיה: ברווזון גומי בצף --- */
  (function(){var g=new T.Group();g.position.set(-9.25,.64,-24.75);var y=new T.MeshStandardMaterial({color:0xffd23a,roughness:.5}),o=new T.MeshStandardMaterial({color:0xf08a1a,roughness:.5}),k=new T.MeshBasicMaterial({color:0x111111});
    var bd=new T.Mesh(new T.SphereGeometry(.07,10,7),y);bd.scale.set(1.2,.9,1);g.add(bd);var hd=new T.Mesh(new T.SphereGeometry(.045,10,7),y);hd.position.set(.05,.08,0);g.add(hd);
    var bk=new T.Mesh(new T.BoxGeometry(.04,.015,.04),o);bk.position.set(.1,.07,0);g.add(bk);[-1,1].forEach(function(s){var e=new T.Mesh(new T.SphereGeometry(.008,5,4),k);e.position.set(.07,.1,s*.03);g.add(e);});
    var tl=new T.Mesh(new T.ConeGeometry(.03,.06,5),y);tl.rotation.z=1.9;tl.position.set(-.09,.05,0);g.add(tl);S.add(g);
    C.winAnim.push(function(t){g.position.y=.64+Y0+Math.sin(t*1.7)*.008;g.rotation.y=Math.sin(t*.5)*.6;});})();
  decoy(-9.25,.75,-24.75,.15,['ברווזון גומי: "ציף-ציף!" 🦆 הוא שומר על האמבטיה ממפלצות הקצף','הברווזון מתעקש שהוא צוללת ✨']);
  FE('duck');
  /* --- סדנת התפירה: בובת תצוגה --- */
  F(-5.0,0,-28.6,-PI/2,function(){var m=col(0xe2d3b0,.9),nv=col(0x1d3b66,.9);Cy(mBlack,.16,.03,0,0,0,10);Cy(mBlack,.015,.95,0,.03,0,6);Sp(nv,.17,.3,.12,0,1.28,0);Cn(nv,.2,.14,.3,0,.8,0,10);Cy(m,.04,.1,0,1.55,0,8);Sp(m,.05,.06,.05,0,1.7,0);});
  decoy(-5.0,1.2,-28.6,.4,['בובת תצוגה: לובשת חליפה לחג ועומדת בשקט. לפחות היא לא מתלוננת על המידה 👔','על הצוואר תלוי סרט מדידה. סבתא אומרת: "מודדים פעמיים, חותכים פעם אחת"']);
  FE('mannequin');
  /* --- המרפסת: גחליליות --- */
  (function(){var fl=[];for(var i=0;i<7;i++){var sp=new T.Sprite(sprM);sp.scale.set(.09,.09,1);var b={sp:sp,x:-11.0+Math.random()*7,y:1.0+Math.random()*1.3,z:-33.4+Math.random()*2.8,p:Math.random()*6};sp.position.set(b.x,b.y,b.z);S.add(sp);fl.push(b);}
    C.winAnim.push(function(t){for(var i=0;i<fl.length;i++){var b=fl[i];b.sp.position.set(b.x+Math.sin(t*.5+b.p)*.5,b.y+Y0+Math.sin(t*.8+b.p*2)*.25,b.z+Math.cos(t*.4+b.p)*.4);var v=.5+.5*Math.sin(t*2.2+b.p*3);b.sp.scale.setScalar(.04+.08*v);}});})();
  FE('fireflies');
  /* --- חדר השינה: כלבלב ישן --- */
  (function(){F(-6.2,0,-20.6,.5,function(){Cy(col(0x8a3a4a,.95),.42,.1,0,0,0,14);});var a=C.putAnimal('dog',-6.2,-20.6,.6,.55);a.g.position.y=.1+Y0;})();
  decoy(-6.2,.4,-20.6,.4,['כלבלב ישן: חולם על עצם ענקית. "הב... הב..." 🐶','שששש... הוא ישן. אולי רק סופגנייה תעיר אותו.']);
  FE('sleepingdog');
  /* --- חדר המשחקים: מטרת חצים --- */
  F(6.6,1.55,-33.72,0,function(){CyZ(mBlack,.32,.04,0,0,0,24);[[.27,0xe8dcc0],[.2,0xc0392b],[.15,0xe8dcc0],[.09,0x2a8a4a],[.04,0xc0392b]].forEach(function(p,i){CyZ(col(p[1],.7),p[0],.045,0,0,.003*(i+1),24);});});
  var dsc=0,dn=0;
  C.mkHit('f2darts',6.6,1.55,-33.6,.38);
  C.items.f2darts=function(){var r=Math.random(),s=r<.08?50:r<.3?25:r<.6?15:r<.85?5:0;dsc+=s;dn++;C.sfx(s?'pick':'bad');
    if(dn<3){C.toast('🎯 חץ '+dn+': '+(s?s+' נקודות':'פספוס')+' (סה״כ '+dsc+')');return;}
    var tot=dsc;dsc=0;dn=0;if(tot>=60){if(!reward(20,'f2_darts','🏆 '+tot+' נקודות בשלושה חצים! קלעי מעולה. +20 נק׳'))C.toast('🏆 '+tot+' נקודות, כל הכבוד!');}else C.toast('🎯 סה״כ '+tot+' נקודות. צריך 60 לפחות, נסו שוב!');};
  FE('darts');
  /* ===== ריצה: 7 תוספות לקומה השנייה ===== */
  function FT(k,r){C.feat=C.feat||{};C.feat[k]=r;}
  var mSat=col(0x6a1428,.9),mWdS=col(0x5a3a1c,.7);
  /* 1. חדר השינה: תיבת תכשיטים + משחק זוגות */
  F(-9.49,.8,-16.65,PI,function(){B(mWdS,.22,.05,.14,0,0,0);B(mSat,.2,.012,.12,0,.05,0);B(mBrass,.21,.008,.13,0,.05,0);B(mBrass,.03,.02,.008,0,.03,.072);Sp(col(0xc9a24a,.3,.8),.02,.012,.015,0,.07,0);Sp(col(0xd23a4a,.2),.01,.01,.01,0,.085,0);});
  C.mkHit('f2jewel',-9.49,.88,-16.65,.2);FT('f2_jewel','f2_master');
  C.items.f2jewel=function(){
    var u=gOvl('💍 תיבת התכשיטים','מצאו שלושה זוגות עגילים תואמים. הפכו שני קלפים בכל תור.');
    var ic=['💎','🔔','⭐'],deck=[];ic.concat(ic).forEach(function(x){deck.push(x);});
    for(var i=deck.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=deck[i];deck[i]=deck[j];deck[j]=t;}
    var msg=gMsg(u.bx);msg.textContent=inv().f2_jewel?'כבר פתרתם. אפשר שוב.':'0 זוגות';
    var g=document.createElement('div');g.style.cssText='display:grid;grid-template-columns:repeat(3,70px);gap:8px;justify-content:center;direction:ltr';u.bx.appendChild(g);
    var open=[],found=0,lock=false,bt=[];
    deck.forEach(function(x,i){var b=gBtn('?',function(){if(lock||b._d||open.indexOf(i)>=0)return;b.textContent=x;C.sfx('pick');open.push(i);
      if(open.length===2){lock=true;var a=open[0],c=open[1];if(deck[a]===deck[c]){bt[a]._d=bt[c]._d=1;found++;open=[];lock=false;msg.textContent=found+' זוגות';
        if(found===3){if(reward(25,'f2_jewel','💍 כל הזוגות נמצאו! בתחתית התיבה תכשיט קטן נוצץ. +25 נק׳'))u.close();else msg.textContent='שוב הצלחתם!';}}
        else setTimeout(function(){bt[a].textContent='?';bt[c].textContent='?';open=[];lock=false;C.sfx('bad');},650);}},'width:70px;height:70px;font-size:30px;margin:0');bt.push(b);g.appendChild(b);});
    u.addClose();};
  /* 2. האמבטיה: מד חום המים */
  F(-5.5,1.05,-25.55,0,function(){CyZ(mBrass,.11,.04,0,0,.02,16);CyZ(mCream,.095,.01,0,0,.046,16);B(col(0x3a6ab0,.5),.03,.015,-.06,-.02,.054,0);B(col(0x3aa04a,.5),.04,.015,0,.05,.054,0);B(col(0xd8503a,.5),.03,.015,.06,-.02,.054,0);B(mBlack,.008,.07,.006,.015,.0,.058,0,-.6);});
  C.mkHit('f2temp',-5.5,1.05,-25.4,.22);FT('f2_temp','f2_bath');
  C.items.f2temp=function(){
    var u=gOvl('🌡️ מד חום למים','עצרו את המחוג באזור הירוק (מים פושרים) שלוש פעמים ברצף.');
    var cv=document.createElement('canvas');cv.width=260;cv.height=44;cv.style.cssText='width:260px;height:44px;border-radius:10px;border:2px solid #d8a64a';u.bx.appendChild(cv);
    var g=cv.getContext('2d'),x=0,dir=1,hits=0,iv=null,msg=gMsg(u.bx);msg.textContent=inv().f2_temp?'כבר פתרתם. אפשר שוב.':'0 מתוך 3';
    function draw(){g.fillStyle='#3a6ab0';g.fillRect(0,0,260,44);g.fillStyle='#d8503a';g.fillRect(180,0,80,44);g.fillStyle='#3aa04a';g.fillRect(100,0,56,44);g.fillStyle='#fff';g.fillRect(x-2,0,4,44);}
    function stop(){if(iv)clearInterval(iv);iv=null;}
    function go(){stop();iv=setInterval(function(){x+=dir*(5+hits*2);if(x>258){x=258;dir=-1;}if(x<2){x=2;dir=1;}draw();},30);}go();draw();
    var oc=u.close;u.close=function(){stop();oc();};
    u.bx.appendChild(gBtn('🛁 עצרו',function(){if(x>=100&&x<=156){hits++;C.sfx('pick');msg.textContent=hits+' מתוך 3';if(hits>=3){stop();if(reward(20,'f2_temp','🛁 המים פושרים בדיוק! האמבטיה מוכנה. +20 נק׳'))u.close();else{msg.textContent='מושלם, שוב!';hits=0;go();}}}else{hits=0;C.sfx('bad');msg.textContent='לא באזור הירוק. מתחילים מחדש.';}}));
    var cl=gBtn('סגירה',function(){stop();u.close();});u.bx.appendChild(cl);};
  /* 3. סדנת התפירה: קופסת כפתורים, ספירה */
  F(-8.0,0,-26.4,0,function(){Cy(mWdS,.18,.04,0,.34,0,12);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(q){Cy(mWdS,.015,.34,q[0]*.11,0,q[1]*.11,6);});B(col(0x7a5a2a,.8),.26,.06,.18,0,.38,0);B(col(0x5a3a1a,.8),.28,.015,.2,0,.44,0);[[0xd23a4a,-.06],[0x2a6aa0,0],[0xd8b030,.06]].forEach(function(p){Cy(col(p[0],.4),.02,.008,p[1],.455,0,10);});});
  C.mkHit('f2buttons',-8.0,.5,-26.4,.26);FT('f2_buttons','f2_work');
  C.items.f2buttons=function(){
    var u=gOvl('🔘 קופסת הכפתורים','כפתורים נשפכו על השולחן לשנייה אחת. כמה כפתורים אדומים היו?');
    var cv=document.createElement('canvas');cv.width=260;cv.height=140;cv.style.cssText='width:260px;height:140px;border-radius:10px;background:#5a3a1a;border:2px solid #d8a64a';u.bx.appendChild(cv);
    var g=cv.getContext('2d'),msg=gMsg(u.bx),red=0,row=document.createElement('div');row.style.cssText='direction:ltr';
    function round(){red=2+Math.floor(Math.random()*4);var all=[];for(var i=0;i<red;i++)all.push('#d23a4a');for(i=0;i<5+Math.floor(Math.random()*3);i++)all.push(['#2a6aa0','#d8b030','#3aa04a'][i%3]);
      all.sort(function(){return Math.random()-.5;});g.fillStyle='#5a3a1a';g.fillRect(0,0,260,140);all.forEach(function(c,i){var x=26+(i%6)*40+Math.random()*8,y=28+Math.floor(i/6)*44+Math.random()*8;g.fillStyle=c;g.beginPath();g.arc(x,y,13,0,6.3);g.fill();g.fillStyle='rgba(0,0,0,.5)';g.fillRect(x-5,y-1,3,3);g.fillRect(x+2,y-1,3,3);});
      msg.textContent='זכרו...';row.style.display='none';setTimeout(function(){g.fillStyle='#5a3a1a';g.fillRect(0,0,260,140);g.fillStyle='#ffe9b0';g.font='bold 22px Arial';g.textAlign='center';g.fillText('כמה היו אדומים?',130,76);row.style.display='block';msg.textContent='בחרו מספר';},1600);}
    for(var n=1;n<=6;n++)(function(n){row.appendChild(gBtn(String(n),function(){if(n===red){if(reward(20,'f2_buttons','🔘 ספרתם נכון! התפרנית מחייכת. +20 נק׳'))u.close();else{msg.textContent='נכון! עוד סיבוב.';round();}}else{C.sfx('bad');msg.textContent='לא בדיוק. הכפתורים נאספים שוב.';round();}},'width:40px'));})(n);
    u.bx.appendChild(row);round();u.addClose();};
  /* 4. חדר הילדים: סוס נדנדה */
  var horse=new T.Group();horse.position.set(8.95,.05,-17.9);S.add(horse);
  (function(){var wd=new T.MeshStandardMaterial({color:0xb98a52,roughness:.7}),dk=new T.MeshStandardMaterial({color:0x5a3a1c,roughness:.8}),wh=new T.MeshStandardMaterial({color:0xefe6d0,roughness:.9});
    function m(g,mt,x,y,z,rz,rx){var o=new T.Mesh(g,mt);o.position.set(x,y,z);if(rz)o.rotation.z=rz;if(rx)o.rotation.x=rx;horse.add(o);return o;}
    var gb=new T.BoxGeometry(1,1,1);
    [-.14,.14].forEach(function(z){var r=m(new T.TorusGeometry(.45,.025,5,14,PI*.8),dk,0,.38,z);r.rotation.z=PI*1.1;});
    var bd=m(new T.SphereGeometry(1,8,6),wd,0,.62,0);bd.scale.set(.3,.15,.12);
    var nk=m(gb,wd,.24,.78,0);nk.scale.set(.09,.28,.1);nk.rotation.z=-.4;
    var hd=m(new T.SphereGeometry(1,8,6),wd,.36,.95,0);hd.scale.set(.14,.09,.07);hd.rotation.z=-.3;
    var mn=m(gb,dk,.2,.84,0);mn.scale.set(.05,.26,.04);mn.rotation.z=-.4;
    [-.1,.1].forEach(function(z){var l=m(gb,wd,.16,.4,z);l.scale.set(.05,.28,.05);l.rotation.z=.3;var l2=m(gb,wd,-.16,.4,z);l2.scale.set(.05,.28,.05);l2.rotation.z=-.3;});
    var tl=m(gb,dk,-.32,.62,0);tl.scale.set(.04,.22,.04);tl.rotation.z=.5;var sd=m(gb,new T.MeshStandardMaterial({color:0xb02a3a,roughness:.8}),0,.74,0);sd.scale.set(.2,.04,.18);
    var ey=m(new T.SphereGeometry(.012,5,4),new T.MeshStandardMaterial({color:0x111111}),.42,.98,.06);m(new T.SphereGeometry(.012,5,4),new T.MeshStandardMaterial({color:0x111111}),.42,.98,-.06);})();
  var hRock=0;C.winAnim.push(function(t){horse.rotation.z=hRock>0?Math.sin(t*6)*.12*Math.min(1,hRock):Math.sin(t*.7)*.006;if(hRock>0)hRock-=.012;});
  C.mkHit('f2horse',8.95,.6,-17.9,.45);FT('f2_horse','f2_nurs');
  C.items.f2horse=function(){hRock=3;C.sfx('pick');C.toast(['🐴 סוס הנדנדה מתנדנד: "היי-הו, סוסי!"','🐴 כמה דורות של ילדים רכבו עליו עד שהצבע נשחק.','🐴 הוא נראה עייף, אבל מוכן לדהור בחלומות.'][Math.floor(Math.random()*3)]);};
  /* 5. הספרייה: שעון חול ומשחק אומדן זמן */
  F(6.6,0,-21.75,0,function(){Cy(mWdS,.16,.04,0,0,0,10);Cy(mWdS,.04,.7,0,.04,0,8);Cy(mWdS,.14,.03,0,.74,0,10);
    var gm=col(0xbfe0ea,.15,.1);Cn(gm,.1,.012,.14,0,.77,0,10);Cn(gm,.012,.1,.14,0,.91,0,10);Cn(col(0xe8c46a,.9),.075,.02,.07,0,.77,0,10);Cy(col(0xe8c46a,.9),.01,.04,0,.84,0,6);Cy(mWdS,.12,.025,0,1.05,0,10);
    [0,1,2].forEach(function(k){var a=k*PI*2/3;Cy(mWdS,.012,.3,Math.cos(a)*.1,.76,Math.sin(a)*.1,5);});});
  C.mkHit('f2glass',6.6,.95,-21.75,.3);FT('f2_glass','f2_lib');
  C.items.f2glass=function(){
    var u=gOvl('⏳ שעון החול','לחצו "הפכו", ספרו בראש שש שניות ולחצו "עצרו" בדיוק כשהחול נגמר (טעות עד שנייה אחת).');
    var msg=gMsg(u.bx),t0=0,run=false;msg.textContent=inv().f2_glass?'כבר הצלחתם. אפשר שוב.':'מוכנים?';
    var go=gBtn('⏳ הפכו',function(){t0=Date.now();run=true;msg.textContent='החול נופל... ספרו בשקט.';C.sfx('pick');});
    var st=gBtn('✋ עצרו',function(){if(!run)return;run=false;var d=(Date.now()-t0)/1000;
      if(Math.abs(d-6)<=1){if(reward(20,'f2_glass','⏳ בדיוק בזמן! הרגשת את הזמן. +20 נק׳'))u.close();else msg.textContent='מדויק! ('+d.toFixed(1)+' שניות)';}
      else{C.sfx('bad');msg.textContent=(d<6?'מוקדם מדי':'מאוחר מדי')+' ('+d.toFixed(1)+' שניות). נסו שוב.';}});
    u.bx.appendChild(go);u.bx.appendChild(st);u.addClose();};
  /* 6. חדר המוזיקה: כינור על הקיר */
  F(3.46,1.7,-29.55,PI/2,function(){Sp(mWdS,.1,.16,.03,0,-.12,0);Sp(mWdS,.07,.1,.03,0,.08,0);B(mWdS,.025,.28,.02,0,.12,0);B(mBlack,.02,.18,.02,0,.1,.025);Cy(mBrass,.01,.02,0,.34,0,6);[-1,1].forEach(function(s){B(mBlack,.01,.2,.01,s*.01,-.14,.03);});CyZ(mBrass,.005,.5,0,-.02,.026,6);});
  C.mkHit('f2violin',3.6,1.7,-29.55,.3);FT('f2_violin','f2_music');
  C.items.f2violin=function(){C.sfx('pick');var n=[392,440,494,587,494,440,392];n.forEach(function(f,i){setTimeout(function(){tone(f,.35);},i*260);});C.toast('🎻 הכינור מנגן פזמון חנוכה קצר');};
  /* 7. חדר המשחקים: קוביות */
  F(5.2,0,-33.2,0,function(){B(col(0x1f6a3a,.95),.7,.04,.7,0,.74,0);B(mWdS,.74,.06,.74,0,.7,0);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(s){B(mWdS,.06,.7,.06,s[0]*.32,0,s[1]*.32);});[[-.12,.1,.3],[.14,-.1,-.4]].forEach(function(p){B(col(0xf2eee0,.4),.07,.07,.07,p[0],.78,p[1],p[2]);});});
  C.mkHit('f2dice',5.2,.85,-33.2,.45);FT('f2_dice','f2_games');
  C.items.f2dice=function(){
    var u=gOvl('🎲 קוביות','הטילו שתי קוביות. יש לכם חמש הטלות כדי להגיע לסכום 7 בדיוק.');
    var tbl=document.createElement('div');tbl.style.cssText='font-size:54px;margin:8px;direction:ltr;min-height:66px';tbl.textContent='🎲 🎲';u.bx.appendChild(tbl);
    var msg=gMsg(u.bx),left=5,F6=['⚀','⚁','⚂','⚃','⚄','⚅'];msg.textContent=inv().f2_dice?'כבר זכיתם. אפשר שוב.':'5 הטלות';
    var b=gBtn('🎲 הטילו',function(){if(left<=0)return;left--;var a=1+Math.floor(Math.random()*6),c=1+Math.floor(Math.random()*6);tbl.textContent=F6[a-1]+' '+F6[c-1];C.sfx('pick');
      if(a+c===7){if(reward(20,'f2_dice','🎲 שבע! הקוביות מתגלגלות לטובתכם. +20 נק׳'))u.close();else{msg.textContent='שבע!';left=5;}}
      else if(left===0){msg.textContent='סכום '+(a+c)+'. נגמרו ההטלות. נסו שוב מחדש.';C.sfx('bad');left=5;}else msg.textContent='סכום '+(a+c)+'. נותרו '+left+' הטלות';});
    u.bx.appendChild(b);u.addClose();};
/* ===================== תוספות (ריצת בנייה: קירות ריקים) ===================== */
(function(){
  function fitFont(c,txt,maxW,fs,fam){do{c.font='bold '+fs+'px '+(fam||'Arial, sans-serif');fs-=2;}while(c.measureText(txt).width>maxW&&fs>12);}
  /* 1. אמבטיה: מראה סגלגלה ומתלה מגבות על הקיר הדרומי */
  (function(){
    var mMir=col(0xa8c4d0,.25,.1,0x2a4452,.7),mTw1=col(0xe8eef2,.95),mTw2=col(0x4a86b0,.95),mTw3=col(0xf3e2c4,.95);
    F(-9.8,0,-22.05,PI,function(){
      Sp(mBrass,.33,.43,.014,0,1.72,.02);Sp(mMir,.29,.39,.016,0,1.72,.03);
      CyX(mBrass,.014,1.1,0,1.0,.09,10);[-.52,.52].forEach(function(x){B(mBrass,.03,.03,.09,x,.985,.045);Sp(mBrass,.025,.025,.025,x,1.0,.095);});
      [[-.3,mTw2,.46],[.05,mTw1,.4],[.36,mTw3,.44]].forEach(function(t){B(t[1],.3,t[2],.014,t[0],1.0-t[2]+.03,.115);B(t[1],.3,.14,.04,t[0],.99,.095);B(col(0x20404f,.9),.3,.025,.016,t[0],1.0-t[2]+.03,.118);});
    });
    decoy(-9.8,1.2,-22.3,.55,['מגבות מקופלות בקפידה: כחולה, לבנה וקרם 🛁 ובכל זאת אחת מהן עדיין רטובה מהשבוע שעבר.','במראה: אתם. נראים כמו מי שחיפש רמז באמבטיה.']);
  })();
  /* 2. סדנה: לוח כלים עם ווים על הקיר הצפוני */
  (function(){
    var m=hang(-7.0,1.62,-29.76,0,1.5,.85,function(c,W,H){
      c.fillStyle='#b99a6c';c.fillRect(0,0,W,H);for(var y=14;y<H;y+=24)for(var x=14;x<W;x+=24){c.fillStyle='rgba(60,40,20,.55)';c.beginPath();c.arc(x,y,2.4,0,6.3);c.fill();}
      c.strokeStyle='#2a2018';c.lineWidth=5;c.lineCap='round';
      /* מספריים */ c.beginPath();c.moveTo(60,40);c.lineTo(100,140);c.moveTo(100,40);c.lineTo(60,140);c.stroke();c.fillStyle='#7a1a1a';c.beginPath();c.arc(58,36,13,0,6.3);c.arc(102,36,13,0,6.3);c.fill();
      /* סרט מדידה */ c.fillStyle='#e8d878';c.fillRect(150,30,70,28);c.fillStyle='#222';for(var i=0;i<14;i++)c.fillRect(154+i*5,30,1.5,i%5?8:16);c.lineWidth=3;c.beginPath();c.moveTo(220,44);c.quadraticCurveTo(250,100,200,150);c.stroke();
      /* סליל חוט */ var cl=['#c0392b','#2a6ab8','#e0b030','#2a8a4a','#7a3a9a'];for(var k=0;k<5;k++){c.fillStyle='#4a3018';c.fillRect(270+k*34,34,26,44);c.fillStyle=cl[k];c.fillRect(272+k*34,40,22,32);}
      /* כפפת תפירה ומחטים */ c.strokeStyle='#d8d8de';c.lineWidth=3;for(var j=0;j<4;j++){c.beginPath();c.moveTo(150+j*14,100);c.lineTo(150+j*14,170);c.stroke();}c.fillStyle='#d8a64a';c.beginPath();c.ellipse(330,120,20,28,0,0,6.3);c.fill();c.fillStyle='#8a6a2a';c.fillRect(312,92,36,8);
      c.fillStyle='rgba(30,20,10,.75)';c.font='bold 22px Arial';c.textAlign='center';fitFont(c,'כל כלי במקומו',300,24);c.fillText('כל כלי במקומו',W/2,H-14);
    },380,215,mWalnut);
    F(-7.0,0,-29.72,0,function(){B(mWalnut,1.2,.035,.14,0,.95,.07);[-.5,.5].forEach(function(x){B(mWalnut,.03,.14,.12,x,.84,.06);});
      var cl=[0xc0392b,0x2a6ab8,0xe0b030,0x2a8a4a,0x7a3a9a,0xf0f0f0,0x2a2a2a];cl.forEach(function(c,i){Cy(mWalnut,.03,.07,-.45+i*.15,.985,.07,8);Cy(col(c,.8),.026,.05,-.45+i*.15,.995,.07,8);});});
    decoy(-7.0,1.2,-29.9,.7,['לוח כלים של החייט: מספריים, סרט מדידה, חוטים ומחטים 🧵 כל כלי עם צלליתו, כמו חדר בריחה לחיטים.','"מדוד פעמיים וחתוך פעם אחת." מי שהמציא את זה לא ראה את המספריים הכחולות-לבנות.']);
  })();
  /* 3. השינה: מדף תמונות משפחה על הקיר הדרומי */
  (function(){
    var seeds=[['#3a2a1c','#d8c8a8'],['#5a4630','#e8d8b8'],['#2a1e12','#c8b898']];
    [-8.75,-8.2,-7.65].forEach(function(x,i){hang(x,1.72,-16.28,PI,.3,.4,function(c,W,H){
      var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#d7c39a');g.addColorStop(1,'#a8926a');c.fillStyle=g;c.fillRect(0,0,W,H);
      c.fillStyle=seeds[i][0];c.beginPath();c.ellipse(W/2,H*.74,W*.34,H*.3,0,Math.PI,0);c.fill();c.fillStyle='#e0c8a0';c.beginPath();c.ellipse(W/2,H*.4,W*.15,H*.17,0,0,6.3);c.fill();
      c.fillStyle=seeds[i][0];if(i===0){c.beginPath();c.ellipse(W/2,H*.3,W*.17,H*.1,0,Math.PI,0);c.fill();}else if(i===1){c.fillRect(W*.3,H*.2,W*.4,H*.06);c.fillRect(W*.36,H*.12,W*.28,H*.1);}else{c.beginPath();c.ellipse(W/2,H*.5,W*.17,H*.2,0,0,Math.PI);c.fill();}
      var v=c.createRadialGradient(W/2,H/2,W*.2,W/2,H/2,W*.8);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(40,20,0,.55)');c.fillStyle=v;c.fillRect(0,0,W,H);},120,160,mBrass);});
    F(-8.2,0,-16.25,PI,function(){B(mWalnut,1.3,.04,.2,0,1.3,.1);[-.5,.5].forEach(function(x){B(mWalnut,.04,.16,.14,x,1.14,.08);});});
    cstick(-8.85,1.34,-16.4,.28,true);vase(-7.6,1.34,-16.4,.9,col(0x3a6a8a,.4),true);
    decoy(-8.2,1.6,-16.45,.55,['תמונות המשפחה: סבא עם כובע, סבתא עם מבט, ודוד עם שפם 🖼️ כולם נראים כאילו הם יודעים משהו.','המסגרות עומדות ישר. הילדים של המשפחה פחות.']);
  })();
  /* 4. משחקים: לוח ניקוד ממוסגר על הקיר הצפוני */
  (function(){
    hang(8.9,2.1,-33.76,0,1.5,.95,function(c,W,H){
      c.fillStyle='#17352a';c.fillRect(0,0,W,H);c.strokeStyle='rgba(240,240,230,.5)';c.lineWidth=3;c.strokeRect(10,10,W-20,H-20);
      c.textAlign='center';c.fillStyle='#f4ecd0';fitFont(c,'לוח השיאים 🏆',W-80,40);c.fillText('לוח השיאים 🏆',W/2,52);
      var rows=[['סבתא','340'],['דוד משה','275'],['אבא','120'],['החתול','999*']];rows.forEach(function(r,i){var y=92+i*36;c.strokeStyle='rgba(240,240,230,.25)';c.lineWidth=1;c.beginPath();c.moveTo(34,y+12);c.lineTo(W-34,y+12);c.stroke();
        c.fillStyle='#e8e0c0';c.font='bold 26px Arial';c.textAlign='right';c.fillText(r[0],W-40,y);c.textAlign='left';c.fillText(r[1],40,y);});
      c.textAlign='center';c.fillStyle='rgba(240,230,190,.7)';c.font='15px Arial';c.fillText('* הכדור נעלם מתחת לשידה',W/2,H-12);
    },380,240,mWalnut);
    decoy(8.9,2.1,-33.6,.7,['לוח השיאים: סבתא מובילה בפער, והחתול רשום עם 999 בלי שאף אחד ראה אותו משחק 🏆','"הכוכבית" אומרת הכול: ככה זה כשהשיא נקבע בלילה כשכולם ישנים.']);
  })();
})();
})();
/* ===================== חידות, פריטים אינטראקטיביים ===================== */
function inv(){var m=C.me;m.inv=m.inv||{};return m.inv;}
function reward(pts,flag,msg){var iv=inv();if(iv[flag])return false;iv[flag]=1;C.me.pts=(C.me.pts||0)+pts;C.saveMe();C.refreshAll();C.sfx('ok');C.toast(msg);return true;}
C.items.f2note=function(){C.toast('📝 פתק על השולחן: "קוד המגירה הוא של שלוש ספרות. מצאו אותו בגלריית האבות: בקיר המערבי, מהכניסה צפונה: בני האם בציור חנה · פילי הצבא בציור יהודה · נתחי הגבינה בציור יהודית". הערה: ספרו בעיניים 👀');C.sfx('pick');};
function lockUI(){
  var ov=document.createElement('div');ov.style.cssText='position:fixed;left:0;top:0;right:0;bottom:0;background:rgba(5,3,15,.84);z-index:99999;display:flex;align-items:center;justify-content:center;direction:rtl;font-family:Arial,sans-serif;touch-action:manipulation';
  var bx=document.createElement('div');bx.style.cssText='background:linear-gradient(#241a42,#140e2a);border:3px solid #d8a64a;border-radius:18px;padding:18px 22px;text-align:center;color:#ffe9b0;width:280px;max-width:92vw;box-shadow:0 0 30px rgba(216,166,74,.35)';
  bx.innerHTML='<div style="font-size:20px;font-weight:700;margin-bottom:4px">🔐 מגירת המשרד</div><div style="font-size:13px;opacity:.85;margin-bottom:12px">מנעול צירופים עם שלוש ספרות. הרמז לקוד נמצא בבית.</div>';
  var row=document.createElement('div');row.style.cssText='display:flex;justify-content:center;gap:14px;direction:ltr;margin-bottom:10px';var dg=[0,0,0],els=[];
  function mkBtn(t,fn){var b=document.createElement('button');b.textContent=t;b.style.cssText='display:block;width:56px;height:38px;margin:4px 0;border-radius:10px;border:2px solid #d8a64a;background:#2a2050;color:#ffe9b0;font-size:20px;font-weight:700;cursor:pointer';b.addEventListener('click',fn);return b;}
  for(var i=0;i<3;i++)(function(i){var col2=document.createElement('div');var d=document.createElement('div');d.textContent='0';d.style.cssText='width:56px;height:62px;line-height:62px;font-size:38px;font-weight:700;background:#0b0818;border:2px solid #8a6a2a;border-radius:10px;color:#ffe9b0;margin:0';els[i]=d;col2.appendChild(mkBtn('▲',function(){dg[i]=(dg[i]+1)%10;d.textContent=dg[i];C.sfx('pick');}));col2.appendChild(d);col2.appendChild(mkBtn('▼',function(){dg[i]=(dg[i]+9)%10;d.textContent=dg[i];C.sfx('pick');}));row.appendChild(col2);})(i);
  bx.appendChild(row);var msg=document.createElement('div');msg.style.cssText='min-height:34px;font-size:14px;margin:6px 0 10px';bx.appendChild(msg);
  var go=mkBtn('🔓 פתחו',function(){var code=dg.join('');if(code==='734'){document.body.removeChild(ov);reward(60,'f2_drawer','🗝️ המגירה נפתחת! בפנים מגילת קלף עתיקה: "פך שמן אחד הספיק לשמונה ימים, והנס הפך לחג". ובצד שלה: סופגנייה מאובקת 🍩. +60 נק׳');}else{msg.textContent='המנעול נשאר סגור 😕 בדקו שוב את הציורים בגלריה.';C.sfx('bad');}});go.style.width='auto';go.style.padding='0 18px';go.style.fontSize='17px';
  var cl=mkBtn('סגירה',function(){document.body.removeChild(ov);});cl.style.width='auto';cl.style.padding='0 18px';cl.style.fontSize='16px';cl.style.background='#1a1230';
  var br=document.createElement('div');br.style.cssText='display:flex;gap:10px;justify-content:center';br.appendChild(go);br.appendChild(cl);bx.appendChild(br);ov.appendChild(bx);document.body.appendChild(ov);}
C.items.f2drawer=function(){if(inv().f2_drawer){C.toast('המגירה כבר פתוחה, ובה רק קמח סופגניות 🍩');return;}lockUI();};
var dBad=0;
C.items.f2dreidel=function(h){
  var iv=inv();if(iv.f2_dreidel){C.toast('הסביבונים כבר מסודרים: נ-ג-ה-ש 🕎 "נס גדול היה שם"');return;}
  var li=h.userData.li;if(dreidelSeq.indexOf(li)>=0)return;dreidelSeq.push(li);dreidelObjs[li].lift=45;C.sfx('pick');var n=dreidelSeq.length;
  if(dreidelSeq[n-1]!==n-1){dBad++;dreidelSeq.length=0;dreidelObjs.forEach(function(d){if(d)d.lift=0;});C.sfx('bad');C.toast('הסביבונים מתגלגלים חזרה 🌀 הסדר לא מספר סיפור.'+(dBad>=2?' רמז: המשפט הנכון רקום על מסגרת בחדר שבו אורגים ותופרים 🧵':''));return;}
  if(n===4){dreidelSeq.length=0;dreidelObjs.forEach(function(d){if(d)d.spin=120;});reward(40,'f2_dreidel','🎉 נס גדול היה שם! הסביבונים מסתובבים בשמחה. +40 נק׳. הידעת? בארץ ישראל מחליפים את ה-ש' + '׳ ב-פ׳: "נס גדול היה פה" 🇮🇱');}
  else C.toast('✔ '+['נ','ג','ה','ש'][n-1]+' במקום. ממשיכים...');};
/* ---------- משחקים: פסנתר, קוביות אותיות, טלסקופ כוכבים, מראה מעורפלת ---------- */
function gOvl(title,sub){
  var ov=document.createElement('div');ov.style.cssText='position:fixed;left:0;top:0;right:0;bottom:0;background:rgba(5,3,15,.86);z-index:99999;display:flex;align-items:center;justify-content:center;direction:rtl;font-family:Arial,sans-serif;touch-action:manipulation';
  var bx=document.createElement('div');bx.style.cssText='background:linear-gradient(#241a42,#140e2a);border:3px solid #d8a64a;border-radius:16px;padding:14px 16px;text-align:center;color:#ffe9b0;width:300px;max-width:94vw;box-shadow:0 0 30px rgba(216,166,74,.35)';
  bx.innerHTML='<div style="font-size:19px;font-weight:700;margin-bottom:3px">'+title+'</div><div style="font-size:13px;opacity:.85;margin-bottom:10px">'+sub+'</div>';
  ov.appendChild(bx);document.body.appendChild(ov);
  var cl=document.createElement('button');cl.textContent='סגירה';cl.style.cssText='margin:6px 3px 0;padding:7px 16px;border-radius:10px;border:2px solid #d8a64a;background:#1a1230;color:#ffe9b0;font-size:15px;font-weight:700;cursor:pointer';
  function close(){if(ov.parentNode)ov.parentNode.removeChild(ov);}cl.addEventListener('click',close);
  return {bx:bx,close:close,addClose:function(){bx.appendChild(cl);}};
}
function gBtn(t,fn,css){var b=document.createElement('button');b.textContent=t;b.style.cssText='margin:3px;padding:8px 10px;border-radius:10px;border:2px solid #d8a64a;background:#2a2050;color:#ffe9b0;font-size:15px;font-weight:700;cursor:pointer;'+(css||'');b.addEventListener('click',fn);return b;}
function gMsg(bx){var m=document.createElement('div');m.style.cssText='min-height:34px;font-size:14px;margin:8px 0';bx.appendChild(m);return m;}
var actx=null;
function tone(f,d){try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();var o=actx.createOscillator(),g=actx.createGain();o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(.0001,actx.currentTime);g.gain.exponentialRampToValueAtTime(.25,actx.currentTime+.02);g.gain.exponentialRampToValueAtTime(.0001,actx.currentTime+(d||.4));o.connect(g);g.connect(actx.destination);o.start();o.stop(actx.currentTime+(d||.4)+.05);}catch(e){}}
/* פסנתר: מנגנים, מקשיבים וחוזרים */
C.mkHit('f2piano',8.2,1.0,-28.2,.9);
C.items.f2piano=function(){
  var u=gOvl('🎹 הפסנתר','לחצו "נגנו לי", האזינו למנגינה והחזירו אותה במקשים.');
  var FR=[262,294,330,349,392,440,494],NM=['דו','רה','מי','פה','סול','לה','סי'],TUNE=[2,4,5,4,2,1,0,2],got=[],busy=false,keys=[];
  var row=document.createElement('div');row.style.cssText='display:flex;justify-content:center;direction:ltr;margin:6px 0';row.dir='ltr';u.bx.appendChild(row);
  function flash(i,ms){keys[i].style.background='#ffd870';setTimeout(function(){keys[i].style.background='#f6f0e0';},ms||260);}
  var msg=gMsg(u.bx);msg.textContent=inv().f2_piano?'כבר ניגנתם נהדר. אפשר לנגן חופשי.':'מוכנים?';
  FR.forEach(function(f,i){var k=document.createElement('button');k.textContent=NM[i];k.style.cssText='width:36px;height:96px;margin:0 1px;border:2px solid #222;border-radius:0 0 8px 8px;background:#f6f0e0;color:#222;font-size:12px;font-weight:700;padding:0;cursor:pointer;display:flex;align-items:flex-end;justify-content:center;padding-bottom:6px';keys.push(k);row.appendChild(k);
    k.addEventListener('click',function(){if(busy)return;tone(f);flash(i,180);if(!got.length&&!u.bx._play)return;
      if(i!==TUNE[got.length]){got=[];C.sfx('bad');msg.textContent='צליל לא נכון. לחצו "נגנו לי" ונסו שוב.';u.bx._play=false;return;}
      got.push(i);if(got.length===TUNE.length){u.bx._play=false;got=[];if(reward(40,'f2_piano','🎹 ניגנתם את הפזמון בלי טעות! מישהו מחא כפיים מהקיר. +40 נק׳'))u.close();else msg.textContent='יפה מאוד, שוב בלי טעות!';}else msg.textContent=got.length+' מתוך '+TUNE.length;});});
  u.bx.appendChild(gBtn('▶ נגנו לי',function(){if(busy)return;busy=true;got=[];msg.textContent='מקשיבים...';TUNE.forEach(function(n,j){setTimeout(function(){tone(FR[n],.45);flash(n,340);if(j===TUNE.length-1)setTimeout(function(){busy=false;u.bx._play=true;msg.textContent='עכשיו אתם';},450);},j*550);});}));
  u.addClose();
};
/* ארגז הצעצועים: הרכבת מילה מקוביות */
C.mkHit('f2blocks',6.5,.7,-20.35,.6);
C.items.f2blocks=function(){
  var u=gOvl('🧸 קוביות האותיות','בארגז קוביות עם אותיות. הרכיבו את שם החג שבו מדליקים נרות (חמש אותיות).');
  var letters=['ה','ס','נ','ל','כ','ב','ו','ח'],slots=[],pick=[],used={};
  var sr0=document.createElement('div');sr0.style.cssText='display:flex;gap:6px;justify-content:center;margin:8px 0;direction:rtl';u.bx.appendChild(sr0);
  for(var i=0;i<5;i++){var d=document.createElement('div');d.style.cssText='width:44px;height:48px;line-height:48px;font-size:28px;font-weight:700;border:2px dashed #d8a64a;border-radius:8px;background:#0b0818';sr0.appendChild(d);slots.push(d);}
  var msg=gMsg(u.bx);msg.textContent=inv().f2_blocks?'המילה כבר הורכבה בעבר, אבל אפשר שוב.':'לחצו על קוביות לפי הסדר.';
  var tr=document.createElement('div');tr.style.cssText='display:flex;flex-wrap:wrap;gap:6px;justify-content:center;direction:rtl';u.bx.appendChild(tr);
  var tiles=[];
  function refresh(){slots.forEach(function(d,i){d.textContent=pick[i]?pick[i].l:'';});tiles.forEach(function(t){t.b.style.opacity=pick.indexOf(t)>=0?.3:1;});}
  letters.forEach(function(l,i){var t={l:l},b=gBtn(l,function(){if(pick.indexOf(t)>=0||pick.length>=5)return;pick.push(t);C.sfx('pick');refresh();
      if(pick.length===5){var w=pick.map(function(q){return q.l;}).join('');if(w==='חנוכה'){if(reward(25,'f2_blocks','🧸 הקוביות מסתדרות למילה! המגדל בחדר מתנדנד בשמחה. +25 נק׳'))u.close();else msg.textContent='נכון, שוב!';}else{msg.textContent='זו לא המילה. הקוביות חוזרות לארגז.';C.sfx('bad');pick=[];refresh();}}},'width:46px;font-size:22px');
    t.b=b;tiles.push(t);tr.appendChild(b);});
  u.bx.appendChild(gBtn('↩ נקו',function(){pick=[];refresh();},'margin-top:10px'));u.addClose();
};
/* הטלסקופ: איתור תשעה כוכבים בצורת חנוכייה */
C.mkHit('f2scope',-10.6,1.2,-32.4,.7);
C.items.f2scope=function(){
  var u=gOvl('🔭 הטלסקופ','בין אלפי הכוכבים תשעה זוהרים יותר וביחד הם נראים כמו חפץ של חג. לחצו עליהם משמאל לימין.');
  var cv=document.createElement('canvas');cv.width=270;cv.height=190;cv.style.cssText='border-radius:50%/60%;border:3px solid #b8863a;background:#050b22;width:270px;height:190px;touch-action:none';u.bx.appendChild(cv);
  var g=cv.getContext('2d'),sd=7,rn=function(){sd=(sd*16807)%2147483647;return (sd-1)/2147483646;},bg=[],tg=[];
  for(var i=0;i<90;i++)bg.push([rn()*270,rn()*190,.6+rn()*.9]);
  for(var j=0;j<9;j++)tg.push([36+j*25.5,j===4?70:108+(j%2)*3]);
  var n=0;
  function draw(){g.fillStyle='#050b22';g.fillRect(0,0,270,190);bg.forEach(function(b){g.fillStyle='rgba(255,255,255,'+(.4+b[2]*.3)+')';g.fillRect(b[0],b[1],b[2],b[2]);});
    tg.forEach(function(t,i){g.fillStyle=i<n?'#ffd870':'rgba(255,255,255,.95)';g.beginPath();g.arc(t[0],t[1],i<n?3.6:2.4,0,6.3);g.fill();if(i<n){g.strokeStyle='rgba(255,216,112,.6)';g.lineWidth=1.5;g.beginPath();g.moveTo(t[0],t[1]);g.lineTo(t[0],t[1]+(i===4?50:20));g.stroke();}});
    if(n>1){g.strokeStyle='rgba(255,216,112,.5)';g.lineWidth=1.5;g.beginPath();g.moveTo(tg[0][0],tg[0][1]+(0===4?50:20));for(var q=1;q<n;q++)g.lineTo(tg[q][0],tg[q][1]+(q===4?50:20));g.stroke();}}
  draw();var msg=gMsg(u.bx);msg.textContent=inv().f2_stars?'המערכת כבר זוהתה פעם. אפשר להסתכל שוב.':'0 מתוך 9';
  cv.addEventListener('click',function(e){var r=cv.getBoundingClientRect(),x=(e.clientX-r.left)*270/r.width,y=(e.clientY-r.top)*190/r.height;
    var t=tg[n];if(!t)return;if(Math.hypot(x-t[0],y-t[1])<15){n++;C.sfx('pick');msg.textContent=n+' מתוך 9';draw();
      if(n===9){if(reward(30,'f2_stars','🔭 תשעה כוכבים מתחברים לחנוכייה בשמיים! +30 נק׳'))u.close();else msg.textContent='שוב החנוכייה בשמיים 🕎';}}
    else if(tg.some(function(q,i){return i>n&&Math.hypot(x-q[0],y-q[1])<15;})){C.sfx('bad');msg.textContent='לא בסדר הזה. התחילו מהצד השמאלי.';}});
  u.addClose();
};
/* המראה: מנגבים את האדים */
(function(){
  var tm=new T.MeshBasicMaterial({map:C.canvasTex(256,256,function(c,W,H){c.fillStyle='rgba(0,0,0,0)';c.clearRect(0,0,W,H);c.fillStyle='#fff';c.font='bold 58px Arial, sans-serif';c.textAlign='center';c.direction='rtl';c.shadowColor='#bfe4ff';c.shadowBlur=14;c.fillText('חג',W/2,100);c.fillText('שמח',W/2,170);}),transparent:true,depthWrite:false});
  var pl=new T.Mesh(new T.PlaneGeometry(.58,.58),tm);pl.position.set(-6.2,Y0+1.65,-22.07);pl.visible=!!(C.me&&C.me.inv&&C.me.inv.f2_mirror);S.add(pl);C.f2=C.f2||{};C.f2.mirrorText=pl;
  C.mkHit('f2mirror',-6.2,1.65,-22.1,.55);
})();
C.items.f2mirror=function(){
  var u=gOvl('🪞 המראה','המראה מכוסה אדים. החליקו עם האצבע כדי לנגב.');
  var W=260,H=190,wrap=document.createElement('div');wrap.style.cssText='position:relative;width:'+W+'px;height:'+H+'px;margin:0 auto;border:4px solid #d8a64a;border-radius:90px/60px;overflow:hidden;background:#9fb4c8';u.bx.appendChild(wrap);
  var bk=document.createElement('canvas'),fg=document.createElement('canvas');[bk,fg].forEach(function(c){c.width=W;c.height=H;c.style.cssText='position:absolute;left:0;top:0;width:'+W+'px;height:'+H+'px;touch-action:none';wrap.appendChild(c);});
  var b=bk.getContext('2d');b.fillStyle='#cfe0ee';b.fillRect(0,0,W,H);b.fillStyle='#2a3a5a';b.font='bold 44px Arial';b.textAlign='center';b.direction='rtl';b.fillText('חג חנוכה',W/2,84);b.fillText('שמח! ✨',W/2,142);
  var g=fg.getContext('2d');g.fillStyle='rgba(235,240,245,.97)';g.fillRect(0,0,W,H);
  var msg=gMsg(u.bx);msg.textContent=inv().f2_mirror?'הכיתוב כבר נשאר על המראה. אפשר לנגב שוב.':'מנגבים...';var down=false,last=null,done=false;
  function wipe(e){var r=fg.getBoundingClientRect(),x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*H/r.height;g.globalCompositeOperation='destination-out';g.lineCap='round';g.lineWidth=26;g.beginPath();g.moveTo(last?last[0]:x,last?last[1]:y);g.lineTo(x,y);g.stroke();last=[x,y];}
  function check(){if(done)return;var d=g.getImageData(0,0,W,H).data,n=0,c=0;for(var y=10;y<H;y+=10)for(var x=10;x<W;x+=10){c++;if(d[(y*W+x)*4+3]<40)n++;}
    msg.textContent='נוקה '+Math.round(n/c*100)+'%';if(n/c>.62){done=true;C.f2.mirrorText.visible=true;if(reward(20,'f2_mirror','🪞 מתחת לאדים מישהו כתב "חג שמח" באצבע. +20 נק׳'))u.close();else{g.clearRect(0,0,W,H);}}}
  fg.addEventListener('pointerdown',function(e){down=true;last=null;wipe(e);});fg.addEventListener('pointermove',function(e){if(down)wipe(e);});
  ['pointerup','pointerleave','pointercancel'].forEach(function(ev){fg.addEventListener(ev,function(){down=false;last=null;check();});});
  u.addClose();
};
/* ===================== ריצת בנייה: 7 שיפורים בקומה השנייה ===================== */
(function(){
  function FX(id){(C.feats=C.feats||[]).push('floor2:'+id);}
  var gUnitB=new T.BoxGeometry(1,1,1),gUnitS=new T.SphereGeometry(1,10,7),gUnitC=new T.CylinderGeometry(1,1,1,8);
  function mm(g,m,x,y,z,sx,sy,sz,par){var o=new T.Mesh(g,m);o.position.set(x,y,z);o.scale.set(sx,sy,sz);(par||S).add(o);return o;}
  /* 1. חדר השינה: סל כביסה מנצרים עם גרב שמציץ */
  (function(){
    var wk=col(0xb98a52,.95),wk2=col(0x9a6e3a,.95);
    F(-11.25,0,-20.4,.4,function(){
      Cn(wk,.27,.3,.55,0,0,0,14);
      [.12,.26,.4].forEach(function(y){Tor(wk2,.285,.018,0,y+.02,0,PI/2,0,0);});
      Cy(wk2,.3,.04,0,.55,0,14);Sp(col(0xe8e4dc,.95),.26,.07,.26,0,.6,0);
      Sp(col(0xc0392b,.9),.06,.13,.05,.1,.62,.08,.4);B(col(0xf0f0f0,.9),.1,.03,.07,.1,.66,.12,.4);
    });
    C.mkHit('f2basket',-11.25,.5,-20.4,.38);var bn=0,bm=['🧺 סל הכביסה מלא עד גדותיו. מתחת לגרב האדום נמצאה גרב שנייה, אבל לא של אותו זוג.','מישהו הסתיר כאן כרית סופגניות בשביל אחר כך 🍩 (לא נוגעים!)','בסל שרוך אדום, מגבת, וגרב אחת של סבא. השנייה בטח בצבא 🧦'];
    C.items.f2basket=function(){C.sfx('pick');C.toast(bm[bn++%bm.length]);};
    FX('laundrybasket');
  })();
  /* 2. האמבטיה: קצף ובועות צפות, משקל ושטיחון */
  (function(){
    var foam=col(0xfdfdfb,.95);
    [[-9.65,-24.5,.1],[-9.35,-24.95,.12],[-9.0,-24.55,.09],[-8.75,-25.0,.11],[-9.9,-25.0,.08],[-8.55,-24.6,.07],[-9.2,-25.15,.08]].forEach(function(f){Sp(foam,f[2],f[2]*.7,f[2],f[0],.62+f[2]*.5,f[1]);});
    F(-9.25,0,-23.45,0,function(){B(col(0x3a86a8,1),.85,.018,.52,0,0,0);B(col(0xe8f2f6,1),.7,.019,.4,0,0,0);});
    F(-7.4,0,-23.4,.5,function(){B(col(0xe8e8e4,.4),.46,.05,.34,0,0,0);B(col(0x30343a,.5),.3,.01,.24,0,.05,0);Cy(col(0x222222,.5),.065,.02,.1,.05,.05,14);
      Cy(mWhite,.058,.012,.1,.07,.05,14);B(mBrass,.01,.012,.05,.1,.07,.06);});
    var bm=new T.SpriteMaterial({map:C.canvasTex(32,32,function(c){var g=c.createRadialGradient(13,12,1,16,16,14);g.addColorStop(0,'rgba(255,255,255,.95)');g.addColorStop(.5,'rgba(190,225,245,.35)');g.addColorStop(1,'rgba(150,200,235,.55)');c.fillStyle=g;c.beginPath();c.arc(16,16,14,0,6.3);c.fill();}),transparent:true,depthWrite:false});
    var bb=[];for(var i=0;i<6;i++){var sp=new T.Sprite(bm);S.add(sp);bb.push({sp:sp,x:-9.9+Math.random()*1.3,z:-25.1+Math.random()*.7,p:Math.random()*6,s:.05+Math.random()*.05});}
    C.winAnim.push(function(t){for(var i=0;i<bb.length;i++){var b=bb[i],k=((t*.18+b.p)%1);b.sp.position.set(b.x+Math.sin(t+b.p)*.05,Y0+.66+k*.5,b.z);b.sp.scale.setScalar(b.s*(k<.9?1:(1-k)*10));}});
    C.mkHit('f2scale',-7.4,.15,-23.4,.32);var wn=0,wm=['⚖️ המשקל מראה "ארבע כוסות מים ועוד סופגנייה אחת". אנחנו מאמינים לו.','המחט קפצה לרגע ל-120 וחזרה. כנראה בגלל החתול 🐈','המשקל זוכר הכול, אבל משתמש רק במספרים שלא מעליבים. תודה 🙏'];
    C.items.f2scale=function(){C.sfx('pick');C.toast(wm[wn++%wm.length]);};
    FX('bathbubbles');FX('bathscale');
  })();
  /* 3. סדנת התפירה: שרשרת דגלוני חנוכה לאורך החדר */
  (function(){
    var fc=[0x2a6ab8,0xe0e8f0,0xd8a030,0x2a6ab8,0xe0e8f0,0xd8a030],ms=col(0xd8d0c0,.9),x0=-11.6,x1=-3.6,z=-27.05,n=22;
    for(var i=0;i<n;i++){var u=i/(n-1),x=x0+(x1-x0)*u,y=2.95-Math.sin(u*PI)*.28;
      CyX(ms,.006,(x1-x0)/(n-1)+.02,x,y,z,4);
      if(i>0&&i<n-1)Cn(col(fc[i%6],.7),.07,0,.16,x,y-.16,z,3,PI);}
    var gh=C.mkHit('f2garland',-7.6,2.75,-27.05,.9);var gm=['🎏 שרשרת דגלוני חנוכה: כחול, לבן וזהב. הסבתא תלתה אותה לפני 30 שנה ומאז היא "זמנית".','אחד הדגלונים מצויר עליו סביבון קטן. כנראה חנונית של חג 🕎'];var gn=0;
    C.items.f2garland=function(){C.sfx('pick');C.toast(gm[gn++%gm.length]);};
    FX('workgarland');
  })();
  /* 4. המרפסת: פעמוני רוח מתנדנדים, לוחצים וצלצלו */
  (function(){
    var g=new T.Group(),mt=new T.MeshStandardMaterial({color:0xc9ccd2,roughness:.25,metalness:.85}),mw=new T.MeshStandardMaterial({color:0x8a5a2e,roughness:.8});
    g.position.set(-9.4,Y0+2.55,-33.15);S.add(g);
    mm(gUnitC,mw,0,0,0,.2,.03,.2,g);
    [[-.11,.5],[-.04,.7],[.05,.55],[.11,.4],[0,.62]].forEach(function(p,i){var a=i*1.26;mm(gUnitC,mt,Math.cos(a)*.1,-.03-p[1]/2,Math.sin(a)*.1,.014,p[1],.014,g);mm(gUnitC,col(0x333333,.6),Math.cos(a)*.1,-.04,Math.sin(a)*.1,.002,.04,.002,g);});
    mm(gUnitC,mw,0,-.45,0,.012,.28,.012,g);mm(gUnitB,mw,0,-.8,0,.1,.12,.01,g);
    mm(gUnitC,col(0x333333,.6),0,.2,0,.004,.4,.004,g);
    var amp=.06,hl=C.mkHit('f2chime',-9.4,2.0,-33.1,.4);
    C.winAnim.push(function(t){g.rotation.z=Math.sin(t*1.7)*amp;g.rotation.x=Math.sin(t*1.3+1)*amp*.6;if(amp>.06)amp*=.992;});
    C.items.f2chime=function(){amp=.35;C.sfx('pick');C.toast('🎐 פעמוני הרוח מצלצלים בלחן עדין. בחוץ הלילה שקט.');};
    FX('windchime');
  })();
  /* 5. חדר המוזיקה: תקליט זהב ממוסגר על קיר הצפון */
  (function(){
    var vd=col(0x111114,.35,.2),gl=col(0xd8b03a,.3,.8);
    F(6.8,0,-30.15,0,function(){
      B(mWalnut,.7,.7,.03,0,1.1,0);B(col(0x14281c,.95),.64,.64,.012,0,1.13,.02);
      CyZ(vd,.27,.012,0,1.45,.05,28);[.22,.17,.12].forEach(function(r){Tor(col(0x2a2a30,.4),r,.004,0,1.45,.058,0,0,0);});
      CyZ(gl,.085,.014,0,1.45,.06,20);CyZ(vd,.012,.016,0,1.45,.066,8);
      B(gl,.34,.07,.01,0,1.17,.045);B(col(0x14281c,.9),.3,.035,.004,0,1.185,.052);
    });
    C.mkHit('f2record',6.8,1.4,-30.0,.45);var vn=0,vm=['💿 תקליט זהב ממוסגר: "על מכירת אלף עותקים של שירי חנוכה". ארבע מאות מהם נקנו בידי סבתא.','התקליט מסתובב בראש שלכם: "סביבון סוב סוב סוב" 🎶 עכשיו זה אצלכם גם.','על השילוט הקטן כתוב "רק נגינה חיה, בלי להאזין לשכנים".'];
    C.items.f2record=function(){C.sfx(vn%2?'ok':'pick');C.toast(vm[vn++%vm.length]);};
    FX('goldrecord');
  })();
  /* 6. גלריית האבות: פסל חזה על כן בקצה הצפוני */
  (function(){
    F(1.65,0,-33.35,0,function(){
      B(mStone,.5,.1,.5,0,0,0);Cy(mStone,.17,.8,0,.1,0,12);B(mStone,.42,.06,.42,0,.9,0);
      Cn(col(0xd8d2c4,.55),.2,.14,.3,0,.96,0,12);Sp(col(0xd8d2c4,.55),.12,.15,.12,0,1.38,0);Sp(col(0xd8d2c4,.55),.05,.04,.04,0,1.36,.11);
      Cn(col(0x1a1a1e,.8),.1,.04,.08,0,1.48,0,10);
    });
    C.mkHit('f2bust',1.65,1.1,-33.35,.45);var bn=0,bm=['🗿 פסל חזה של אחד האבות. עיניו עוקבות אחריכם (כנראה סתם אשליה) 👀','על הכן חרוט: "נח בשלום, מביט בכם בשקט". מעט מחריד.','הפסל חבש כיפה שחורה. הכיפה זזה קצת כשלא הסתכלתם?','אבא של סבא של סבא ישפוט את התנועות שלכם. קבלו זאת בגאווה.'];
    C.items.f2bust=function(){C.sfx(bn%2?'bad':'pick');C.toast(bm[bn++%bm.length]);};
    FX('hallbust');
  })();
  /* 7. חדר הילדים: קיר ציורי ילדים (גיר שעווה) */
  (function(){
    var dr=[function(c,W,H){c.fillStyle='#f6f0dc';c.fillRect(0,0,W,H);c.fillStyle='#8a5a2a';c.fillRect(30,H-50,W-60,16);c.strokeStyle='#e0a020';c.lineWidth=6;[0,1,2,3,4,5,6,7,8].forEach(function(i){var x=34+i*(W-68)/8,h=i===4?70:50;c.beginPath();c.moveTo(x,H-52);c.lineTo(x,H-52-h);c.stroke();c.fillStyle='#e8501c';c.beginPath();c.arc(x,H-58-h,6,0,6.3);c.fill();});},
      function(c,W,H){c.fillStyle='#d8e8f4';c.fillRect(0,0,W,H);c.fillStyle='#3a7a2a';c.fillRect(0,H-36,W,36);c.fillStyle='#c0392b';c.fillRect(W/2-30,H-92,60,56);c.fillStyle='#8a2a1a';c.beginPath();c.moveTo(W/2-38,H-92);c.lineTo(W/2,H-130);c.lineTo(W/2+38,H-92);c.fill();c.fillStyle='#ffd23a';c.beginPath();c.arc(W-34,34,18,0,6.3);c.fill();},
      function(c,W,H){c.fillStyle='#fff6d8';c.fillRect(0,0,W,H);c.fillStyle='#d8423a';c.beginPath();c.moveTo(W/2,H-24);c.lineTo(W/2-34,H*.45);c.lineTo(W/2+34,H*.45);c.fill();c.fillStyle='#2a6ab8';c.fillRect(W/2-8,H*.18,16,H*.27);c.fillStyle='#2a8a4a';c.fillRect(W/2-34,H*.45-10,68,10);c.fillStyle='#222';c.font='bold 18px Arial';c.textAlign='center';c.fillText('סביבון',W/2,H-6);}];
    [5.4,6.05,6.7].forEach(function(x,i){hang(x,1.5,-16.28,PI,.5,.4,dr[i],200,160,col(0xe0b04a,.5,.2));});
    C.mkHit('f2kidart',6.05,1.5,-16.45,.55);var kn=0,km=['🖍️ ציורי ילדים: חנוכייה עם תשעה נרות, בית עם שמש מחייכת, וסביבון. מישהו חתם "יוסי, גיל 5, אמן".','אפשר לראות שהיה שם שימוש נדיב בצבע אדום. הוא היה הצבע האהוב על כולם.'];
    C.items.f2kidart=function(){C.sfx('pick');C.toast(km[kn++%km.length]);};
    FX('kidsdrawings');
  })();
})();
/* ---------- סיום: איחוד והצגה ---------- */
flush(layers.up,allMeshes);
C.f2=C.f2||{};C.f2.lights=LIGHTS;C.f2.meshes=allMeshes;
C.winAnim.push(function(t){flames.forEach(function(f){var q=1+Math.sin(t*9+f.p)*.08+Math.sin(t*15+f.p*2)*.05;f.sp.scale.set(f.s*q,f.s*q,1);});cats.forEach(function(c){c.body.scale.y=c.sy*(1+Math.sin(t*1.6)*.05);c.z.material.opacity=.5+Math.sin(t*1.6)*.4;c.z.position.y=c.zy+Y0+((t*.25)%1)*.18;});});
});
flush(layers.gr,allMeshes);
if(cam){C.winAnim.push(function(t){var v=cam.position.z<-3.5||cam.position.y>2.2;if(v!==allMeshes._v){allMeshes._v=v;allMeshes.forEach(function(m){m.visible=v;});}});}

/* ===== ריצת בנייה: 5 שדרוגים בקומה השנייה (מנורת תלויה, טבלת גובה, ברומטר, תמונת תווים, דגלונים) ===== */
try{(function(){
  C.feat=C.feat||[];
  L=layers.up={};
  function fillTex(w,h,fn){return new T.MeshBasicMaterial({map:C.canvasTex(w,h,fn),color:0xe6e2da});}
  function seg(m,x1,y1,x2,y2,z,th){var dx=x2-x1,dy=y2-y1,len=Math.sqrt(dx*dx+dy*dy);B(m,len,th,th,(x1+x2)/2,(y1+y2)/2-th/2,z,0,Math.atan2(dy,dx));}
  C.atY(Y0,function(){
    /* 1. חדר השינה: מנורת תלויה עם אהיל בד ושושנת תקרה */
    try{var px=-7.6,pz=-18.9;
      Cy(mCream,.16,.03,px,3.17,pz,16);Cy(mBrass,.07,.03,px,3.14,pz,10);Cy(mBrass,.008,.62,px,2.52,pz,6);
      Cy(mBrass,.035,.04,px,2.48,pz,8);Cn(mShade,.26,.14,.22,px,2.26,pz,16);Cy(mBrass,.2,.012,px,2.25,pz,16);
      Sp(mLampOn,.05,.06,.05,px,2.34,pz);Tor(mBrass,.14,.006,px,2.47,pz,PI/2,0,0);
      C.feat.push('master_pendant');}catch(e){}
    /* 2. חדר הילדים: טבלת גובה על הקיר, עם סימונים בעברית */
    try{var hm=fillTex(128,512,function(c,W,H){c.fillStyle='#f0dcae';c.fillRect(0,0,W,H);c.fillStyle='#8a1a26';c.fillRect(0,0,W,52);
        c.fillStyle='#fff';c.font='bold 26px Arial, sans-serif';c.textAlign='center';c.direction='rtl';c.fillText('כמה גדלנו?',W/2,35,W-14);
        for(var i=0;i<=12;i++){var y=H-30-i*(H-96)/12;c.fillStyle='#3a2410';c.fillRect(i%2?W-36:W-52,y,i%2?36:52,3);if(i%2===0){c.font='bold 17px Arial';c.textAlign='left';c.fillText(String(60+i*10),6,y+6);}}
        [[5,'#2a6aa8','בן 3'],[8,'#2a8a4a','בן 5'],[10,'#d2693a','בן 7']].forEach(function(m){var y=H-30-m[0]*(H-96)/12;c.fillStyle=m[1];c.fillRect(34,y-2,52,6);c.font='bold 15px Arial';c.textAlign='center';c.fillText(m[2],60,y-8);});});
      F(11.2,0,-20.78,0,function(){B(mPine,.3,1.6,.02,0,.05,0);B(mWalnut,.34,.04,.04,0,1.65,0);B(mWalnut,.34,.04,.04,0,.03,0);Pl(hm,.26,1.5,0,.8,.012,0);});
      C.feat.push('nurs_height_chart');}catch(e){}
    /* 3. הספרייה: ברומטר בנג'ו מעץ אגוז ופליז */
    try{var bm=fillTex(256,256,function(c,W,H){c.fillStyle='#f4ecd6';c.beginPath();c.arc(128,128,124,0,6.3);c.fill();c.strokeStyle='#3a2a14';c.lineWidth=5;c.stroke();
        c.fillStyle='#2a1a0a';c.font='bold 26px Arial';c.textAlign='center';c.direction='rtl';[['בהיר',128,56],['יפה',190,100],['שינוי',128,206],['גשם',66,100],['סערה',66,160]].forEach(function(t){c.fillText(t[0],t[1],t[2]);});
        c.lineWidth=2;for(var a=0;a<24;a++){var an=a/24*6.283;c.beginPath();c.moveTo(128+Math.cos(an)*106,128+Math.sin(an)*106);c.lineTo(128+Math.cos(an)*116,128+Math.sin(an)*116);c.stroke();}
        c.strokeStyle='#9a1a1a';c.lineWidth=5;c.beginPath();c.moveTo(128,128);c.lineTo(168,84);c.stroke();c.fillStyle='#d4a63c';c.beginPath();c.arc(128,128,9,0,6.3);c.fill();});
      F(3.43,1.75,-24.55,PI/2,function(){B(mWalnut,.13,.52,.03,0,-.28,0);Sp(mWalnut,.07,.07,.02,0,-.28,.0);B(mWalnut,.2,.06,.03,0,.4,0);Cy(mWalnut,.18,.03,0,.3,.0,20,PI/2);
        CyZ(mBrass,.165,.04,0,.4,.03,24);Pl(bm,.28,.28,0,.4,.052,0);Sp(mBrass,.035,.035,.02,0,-.06,.02);Sp(mBrass,.03,.03,.015,0,-.46,.02);});
      C.feat.push('lib_barometer');}catch(e){}
    /* 4. חדר המוזיקה: תווים ממוסגרים על הקיר (שיר חנוכה מוכר, בלי רמזים לחידות) */
    try{var sm=fillTex(256,192,function(c,W,H){c.fillStyle='#efe2bc';c.fillRect(0,0,W,H);seedv=9;for(var i=0;i<260;i++){c.fillStyle='rgba(120,90,40,'+sr()*.07+')';c.fillRect(sr()*W,sr()*H,3,3);}
        c.fillStyle='#2a1a0a';c.font='bold 24px Arial';c.textAlign='center';c.direction='rtl';c.fillText('מעוז צור',W/2,30);
        for(var r=0;r<3;r++){var y0=60+r*44;c.strokeStyle='#4a3a20';c.lineWidth=1.3;for(var l=0;l<5;l++){c.beginPath();c.moveTo(14,y0+l*6);c.lineTo(W-14,y0+l*6);c.stroke();}
          c.fillStyle='#2a1a0a';for(var n=0;n<7;n++){var nx=34+n*29,ny=y0+((n*3+r*2)%5)*3;c.beginPath();c.ellipse(nx,ny+3,4.4,3.2,-.3,0,6.3);c.fill();c.fillRect(nx+3.5,ny-12,1.4,15);}}});
      F(7.6,1.55,-30.17,0,function(){var w=.5,h=.38,fw=.04;B(mWalnut,w+fw*2,fw,.05,0,h/2,0);B(mWalnut,w+fw*2,fw,.05,0,-h/2-fw,0);B(mWalnut,fw,h,.05,-w/2-fw/2,-h/2,0);B(mWalnut,fw,h,.05,w/2+fw/2,-h/2,0);B(mBrass,w+.02,.01,.052,0,h/2-.01,0);Pl(sm,w,h,0,0,.012,0);});
      C.feat.push('music_score_frame');}catch(e){}
    /* 5. חדר המשחקים: שרשרת דגלונים צבעוניים תלויה בתקרה */
    try{var fc=[0xd23a4a,0xf0c040,0x2a7ab8,0x3e8a34,0xe8e0d0].map(function(h){return col(h,.85);});
      [[-31.4,2.78],[-33.0,2.84]].forEach(function(row){var z=row[0],yb=row[1],x0=4.1,x1=11.1,pts=[];
        for(var i=0;i<=14;i++){var t=i/14;pts.push([x0+(x1-x0)*t,yb-.22*Math.sin(t*PI)]);}
        for(var j=0;j<14;j++){seg(mBlack,pts[j][0],pts[j][1],pts[j+1][0],pts[j+1][1],z,.008);
          var mx=(pts[j][0]+pts[j+1][0])/2,my=(pts[j][1]+pts[j+1][1])/2;addG(fc[(j+(z<-32?2:0))%5],gCyl(0,1,3),mx,my-.1,z,PI,0,0,.1,.2,.012);}
        Cy(mBrass,.012,.05,x0-.05,yb-.02,z,6);Cy(mBrass,.012,.05,x1+.05,yb-.02,z,6);});
      C.feat.push('games_bunting');}catch(e){}
    var before=allMeshes.length;flush(layers.up,allMeshes);
    for(var q=before;q<allMeshes.length;q++)allMeshes[q].visible=allMeshes._v!==false;
  });
})();}catch(e){}


/* ===== ריצת בנייה: 7 שדרוגים נוספים בקומה השנייה (משחק סלילים, חלוק, נעלי בית, בובת תפירה, אקווריום, פנס, עציץ) ===== */
try{(function(){
  C.feats=C.feats||[];C.feat=C.feat||[];
  function FZ(id){C.feats.push('floor2:'+id);}
  /* א. משחק חדר מותאם לסדנת התפירה: משחק הסלילים */
  (function(){
    function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
    var cur=null;
    var rg=function(box,done){
      var g={dead:false,won:false};if(cur)cur.dead=true;cur=g;
      box.textContent='';box.style.direction='rtl';
      el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','🧵 משחק הסלילים',box);
      el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4','הקישו על סליל כדי לקחת אותו ואת כל הסלילים שמימינו באותה שורה. אחר כך התופרת לוקחת בתורה. מי שלוקח את הסליל האחרון מנצח.',box);
      var st=el('div','text-align:center;font-size:14px;min-height:20px;margin-bottom:6px;color:#bfe3ff',null,box);
      var area=el('div','display:flex;flex-direction:column;gap:8px;align-items:center;direction:ltr',null,box);
      var piles,btns=[];
      function xr(a){return a[0]^a[1]^a[2];}
      function fresh(){do{piles=[2+Math.floor(Math.random()*5),2+Math.floor(Math.random()*5),2+Math.floor(Math.random()*5)];}while(xr(piles)===0);}
      function best(a){var x=xr(a),i,t;if(x){for(i=0;i<3;i++){t=a[i]^x;if(t<a[i])return [i,t];}}
        var m=0;for(i=1;i<3;i++)if(a[i]>a[m])m=i;return [m,a[m]-1];}
      function draw(){area.textContent='';btns=[];
        for(var i=0;i<3;i++){(function(i){var row=el('div','display:flex;gap:6px;min-height:50px;align-items:center',null,area);btns[i]=[];
          for(var k=0;k<piles[i];k++){(function(k){var b=el('button','min-width:44px;min-height:44px;font-size:24px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;cursor:pointer;touch-action:manipulation;padding:0','🧵',row);btns[i][k]=b;b.onclick=function(){take(i,k);};})(k);}
          if(!piles[i])el('div','opacity:.4;font-size:13px','ריק',row);})(i);}}
      function left(){return piles[0]+piles[1]+piles[2];}
      function lose(){st.textContent='התופרת לקחה את הסליל האחרון. מערבבים סלילים מחדש...';try{C.sfx('bad');}catch(e){}fresh();setTimeout(function(){if(!g.dead){st.textContent='';draw();}},900);}
      function take(i,k){if(g.won||g.dead)return;if(k>=piles[i])return;piles[i]=k;try{C.sfx('pick');}catch(e){}
        if(left()===0){g.won=true;g.dead=true;draw();setTimeout(function(){done('לקחתם את הסליל האחרון: מי שמתכנן את המהלכים קדימה מנצח.');},250);return;}
        var m=best(piles);piles[m[0]]=m[1];st.textContent='התופרת לקחה מהשורה '+(m[0]+1);
        if(left()===0){draw();lose();return;}
        draw();}
      g.solve=function(){var guard=40;while(!g.won&&!g.dead&&guard-->0){var m=best(piles);take(m[0],m[1]);}};
      fresh();draw();
    };
    rg.roomId='f2_work';rg.solveForTest=function(box){if(cur&&cur.solve)cur.solve(box);};
    C.roomGames=C.roomGames||{};C.roomGames.f2_work=rg;
    C.feat.push('game_f2_work');FZ('spool_game');
  })();
  C.atY(Y0,function(){
    L=layers.up={};
    var anim=[];
    /* ב. חדר השינה הראשי: קולב קיר עם חלוק רחצה */
    try{var rb=col(0xe9e1d2,.95),rbk=col(0x8a2a36,.8);
      F(-3.52,0,-17.4,-PI/2,function(){
        B(mWalnut,.62,.1,.03,0,1.6,0);B(mWalnut,.66,.025,.05,0,1.7,0);
        [-.2,0,.2].forEach(function(x){CyZ(mBrass,.014,.07,x,1.6,.06,6);Sp(mBrass,.022,.022,.022,x,1.6,.1);});
        B(rb,.34,.8,.07,0,.78,.07);B(rb,.3,.1,.08,0,1.6,.08);
        [-1,1].forEach(function(s){B(rb,.09,.55,.07,s*.2,.9,.075,0,s*.08);});
        B(rbk,.37,.04,.085,0,1.1,.075);B(col(0xcfc6b4,.95),.1,.3,.075,0,1.2,.078);
      });
      C.mkHit('f2robe',-3.7,1.1,-17.4,.55);var rn=0,rm=['🧖 חלוק רחצה לבן ורך, תלוי על הקולב. בכיס יש עוד כפפת סגירה וסוכריית מנטה ישנה.','על התווית רקום "תמיד חם". כתוב גם "בלי סבון בכיסים", ובכל זאת.','החלוק עדיין חם. מישהו היה כאן ממש לפני רגע... או שזה סתם הרדיאטור 🤔'];
      C.items.f2robe=function(){C.sfx('pick');C.toast(rm[rn++%rm.length]);};
      FZ('masterrobe');}catch(e){}
    /* ג. חדר השינה הראשי: נעלי בית ליד המיטה */
    try{var sl=col(0xb05a6a,.95),sl2=col(0xe8d8c8,.95);
      [[-7.1,-20.2,.2],[-6.8,-20.1,.08]].forEach(function(p){F(p[0],0,p[1],p[2],function(){B(sl2,.12,.02,.28,0,.012,0);Sp(sl,.06,.035,.11,0,.04,.05);Sp(sl,.058,.03,.09,0,.035,-.07);});});
      FZ('masterslippers');}catch(e){}
    /* ד. סדנת התפירה: בובת תפירה עם סרט מדידה */
    try{var lin=col(0xd8cdb0,.95),tp=col(0xe8c23a,.7);
      F(-4.0,0,-29.3,.6,function(){
        Cy(mWalnut,.17,.03,0,0,0,12);[0,PI/2].forEach(function(r){B(mWalnut,.46,.03,.05,0,.03,0,r);});
        Cy(mBrass,.015,.62,0,.06,0,6);Cn(lin,.17,.14,.22,0,.66,0,14);Cn(lin,.2,.17,.3,0,.84,0,14);Sp(lin,.2,.09,.13,0,1.12,0);
        Cy(lin,.05,.07,0,1.2,0,8);Sp(lin,.04,.03,.04,0,1.28,0);Cy(mBrass,.008,.07,0,1.28,0,4);
        Tor(tp,.19,.012,0,1.06,0,PI/2,0,0);B(tp,.025,.4,.006,.19,.8,.02,0,.1);
        [[.1,1.05],[-.08,.95],[.05,.8]].forEach(function(p){Sp(col(0xcc2a2a,.5),.012,.012,.012,p[0],p[1],.17);});
      });
      C.mkHit('f2mannequin',-4.0,.9,-29.3,.45);var mn=0,mq=['🪆 בובת תפירה בגזרת חליפה. עליה מסומן בגיר ובסיכות: "לקצר שלושה סנטימטרים, וגם להוסיף כיס".','הסרט הצהוב תלוי עליה. נראה שמישהו כבר מדד אותה ואמר "בדיוק" 📏','הבובה לא זזה, לא מתלוננת, וגם לא מסבירה למה החליפה עדיין רטובה.'];
      C.items.f2mannequin=function(){C.sfx('pick');C.toast(mq[mn++%mq.length]);};
      FZ('workmannequin');}catch(e){}
    /* ה. חדר הילדים: אקווריום עם דגים שוחים */
    try{F(10.4,0,-16.6,PI,function(){B(mPine,.9,.5,.36,0,0,0);B(mWalnut,.94,.03,.4,0,.5,0);B(col(0xe0c890,.95),.7,.03,.28,0,.53,0);
        B(col(0x2a6a3a,.9),.04,.2,.03,-.2,.56,-.06);B(col(0x2a8a4a,.9),.04,.14,.03,-.14,.56,-.08);B(col(0xc0553a,.8),.1,.07,.08,.2,.56,.03);
        B(mBlack,.74,.02,.32,0,.97,0);});
      var gl=new T.MeshBasicMaterial({color:0x9adbea,transparent:true,opacity:.2,depthWrite:false}),tank=new T.Mesh(gB1(),gl);tank.position.set(10.4,.74,-16.6);tank.scale.set(.72,.42,.3);S.add(tank);
      var fm=[0xf08a2a,0xe8d83a,0x4aa8e8].map(function(c){return new T.MeshBasicMaterial({color:c});}),fg=new T.SphereGeometry(1,8,6),fish=[];
      for(var i=0;i<3;i++){var f=new T.Group(),bd=new T.Mesh(fg,fm[i]);bd.scale.set(.045,.025,.018);var tl=new T.Mesh(gB1(),fm[i]);tl.scale.set(.002,.03,.03);tl.position.x=-.05;f.add(bd);f.add(tl);S.add(f);fish.push({g:f,p:i*2.1,a:.2+i*.04,y:.66+i*.08,z:-16.6+(i-1)*.06});}
      var boost=0;anim.push(function(t){boost*=.97;for(var i=0;i<3;i++){var q=fish[i],ph=t*(.5+boost*.8)+q.p;q.g.position.set(10.4+Math.sin(ph)*(.26),q.y+Y0,q.z);q.g.rotation.y=Math.cos(ph)>0?0:PI;q.g.children[1].rotation.z=Math.sin(t*9)*.5;}});
      C.mkHit('f2aquarium',10.4,.75,-16.7,.5);var an=0,am=['🐠 אקווריום קטן: דג כתום, דג צהוב ודג כחול. השם של כולם "דגי", כי יוסי בן חמש.','הדגים מגיעים לזכוכית כשאתם מתקרבים. אולי הם חושבים שאתם אוכל 🐟','האקווריום מבעבע בשקט. זה אחד הצלילים הכי מרגיעים בבית.'];
      C.items.f2aquarium=function(){boost=3;C.sfx(an%2?'ok':'pick');C.toast(am[an++%am.length]);};
      FZ('nurseryaquarium');}catch(e){}
    /* ו. המרפסת: פנס נר על הרצפה, מהבהב */
    try{var iron=col(0x2a2a2e,.5,.6);
      F(-5.6,0,-33.2,0,function(){B(iron,.2,.03,.2,0,0,0);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(p){B(iron,.015,.3,.015,p[0]*.085,.03,p[1]*.085);});
        B(iron,.2,.02,.2,0,.33,0);Cn(iron,.12,.02,.1,0,.35,0,8);Tor(iron,.03,.006,0,.47,0,PI/2,0,0);Cy(col(0xf0e8d8,.8),.035,.12,0,.03,0,8);});
      var lg=new T.Mesh(gB1(),new T.MeshBasicMaterial({color:0xffd890,transparent:true,opacity:.25,depthWrite:false}));lg.scale.set(.17,.3,.17);lg.position.set(-5.6,.18,-33.2);S.add(lg);
      var fl=new T.Mesh(new T.SphereGeometry(1,8,6),new T.MeshBasicMaterial({color:0xffc24a}));fl.scale.set(.018,.035,.018);fl.position.set(-5.6,.2,-33.2);S.add(fl);
      var on=true;anim.push(function(t){if(on){var q=1+Math.sin(t*11)*.12+Math.sin(t*17)*.08;fl.scale.set(.018*q,.035*(2-q),.018*q);}});
      C.mkHit('f2lantern',-5.6,.25,-33.2,.4);
      C.items.f2lantern=function(){on=!on;fl.visible=on;lg.material.opacity=on?.25:.08;C.sfx(on?'ok':'pick');C.toast(on?'🏮 הנר בפנס דולק, והאור מרצד על המעקה.':'🌑 כיבית את הנר. הכוכבים נראים אפילו טוב יותר.');};
      FZ('balconylantern');}catch(e){}
    /* ז. המרפסת: ארגז עציצים עם פרחים */
    try{var gr=col(0x2f7a38,.9),gr2=col(0x4a9a48,.9),rd=col(0xd23a4a,.7),pk=col(0xe86a9a,.7);
      F(-8.0,0,-30.5,0,function(){B(mWalnut,1.1,.26,.3,0,.06,0);B(col(0x3a2412,1),1.06,.02,.26,0,.31,0);B(mWalnut,.06,.06,.3,-.45,0,0);B(mWalnut,.06,.06,.3,.45,0,0);
        for(var i=0;i<7;i++){var x=-.45+i*.15;Sp(i%2?gr:gr2,.08,.07,.07,x,.38,(i%2)*.04-.02);Sp(i%3?rd:pk,.035,.035,.035,x+.02,.48+(i%2)*.04,(i%2)*.04-.02);}});
      C.mkHit('f2planter',-8.0,.5,-30.5,.6);var pn=0,pm=['🌺 ארגז עציצים עם גרניום אדום וורוד. נראה שמישהו מתחזק אותם בשקט, גם בחורף.','על העלים טל קטן. הרוח מביאה ריח של אדמה ופרחים.'];
      C.items.f2planter=function(){C.sfx('pick');C.toast(pm[pn++%pm.length]);};
      FZ('balconyplanter');}catch(e){}
    function gB1(){return gB1.g||(gB1.g=new T.BoxGeometry(1,1,1));}
    var before=allMeshes.length;flush(layers.up,allMeshes);
    for(var q=before;q<allMeshes.length;q++)allMeshes[q].visible=allMeshes._v!==false;
    C.winAnim.push(function(t){for(var i=0;i<anim.length;i++)anim[i](t);});
  });
})();}catch(e){try{console.error('floor2 extra',e);}catch(_){}}

/* ===== ריצת בנייה: 6 שדרוגים נוספים בקומה השנייה (גביעים, סלילים, שעון מעורר, טלסקופ, מטרונום, מד רוח) ===== */
try{(function(){
  C.feat=C.feat||{};
  function FT2(k,r){C.feat[k]=r;(C.feats=C.feats||[]).push('floor2:'+k.replace('f2_',''));}
  L=layers.up={};
  var mW=col(0x6a4524,.7),mR=col(0xb02a3a,.6),mBl=col(0x2a62a8,.6),mGn=col(0x3a8a44,.6),mYl=col(0xe0b030,.5);
  function inv2(){var m=C.me;m.inv=m.inv||{};return m.inv;}
  function rew(pts,flag,msg){var iv=inv2();if(iv[flag])return false;iv[flag]=1;C.me.pts=(C.me.pts||0)+pts;C.saveMe();C.refreshAll();C.sfx('ok');C.toast(msg);return true;}
  function gOvl2(title,sub){
    var ov=document.createElement('div');ov.style.cssText='position:fixed;left:0;top:0;right:0;bottom:0;background:rgba(5,3,15,.86);z-index:99999;display:flex;align-items:center;justify-content:center;direction:rtl;font-family:Arial,sans-serif;touch-action:manipulation';
    var bx=document.createElement('div');bx.style.cssText='background:linear-gradient(#241a42,#140e2a);border:3px solid #d8a64a;border-radius:16px;padding:14px 16px;text-align:center;color:#ffe9b0;width:300px;max-width:94vw;box-shadow:0 0 30px rgba(216,166,74,.35)';
    bx.innerHTML='<div style="font-size:19px;font-weight:700;margin-bottom:3px">'+title+'</div><div style="font-size:13px;opacity:.85;margin-bottom:10px">'+sub+'</div>';
    ov.appendChild(bx);document.body.appendChild(ov);
    var cl=document.createElement('button');cl.textContent='סגירה';cl.style.cssText='margin:6px 3px 0;padding:7px 16px;border-radius:10px;border:2px solid #d8a64a;background:#1a1230;color:#ffe9b0;font-size:15px;font-weight:700;cursor:pointer';
    function close(){if(ov.parentNode)ov.parentNode.removeChild(ov);}cl.addEventListener('click',close);
    return {bx:bx,close:close,addClose:function(){bx.appendChild(cl);}};
  }
  function gBtn2(t,fn,css){var b=document.createElement('button');b.textContent=t;b.style.cssText='margin:3px;padding:8px 10px;border-radius:10px;border:2px solid #d8a64a;background:#2a2050;color:#ffe9b0;font-size:15px;font-weight:700;cursor:pointer;'+(css||'');b.addEventListener('click',fn);return b;}
  function gMsg2(bx){var m=document.createElement('div');m.style.cssText='min-height:34px;font-size:14px;margin:8px 0';bx.appendChild(m);return m;}
  
  var globeG=null,metro=null;
  C.atY(Y0,function(){
    /* 1. חדר הילדים: שלושה גביעי קרמיקה על שרפרף, משחק "איפה הכדור" */
    F(7.7,0,-20.3,0,function(){Cy(mW,.34,.05,0,.44,0,14);[[-.26,.26],[.26,-.26]].forEach(function(q){Cy(mW,.03,.44,q[0],0,q[1]*.6,6);});Cy(mW,.03,.44,0,0,-.2,6);
      [-.19,0,.19].forEach(function(x,i){Cn(i===1?mR:i===0?mBl:mGn,.075,.05,.12,x,.49,0,12);});Sp(mYl,.03,.03,.03,.3,.52,.1);});
    C.mkHit('f2cups',7.7,.62,-20.3,.34);FT2('f2_cups','f2_nurs');
    C.items.f2cups=function(){
      var u=gOvl2('🥤 איפה הכדור?','כדור קטן מתחת לגביע אחד. עקבו אחרי הגביעים ובחרו איפה הוא נמצא. שלושה סיבובים ברצף.');
      var msg=gMsg2(u.bx),pos=[0,1,2],ball=1,hits=0,busy=true,cups=[],row=document.createElement('div');
      row.style.cssText='position:relative;width:240px;height:90px;margin:8px auto;direction:ltr';u.bx.appendChild(row);
      var cl=['#2a62a8','#b02a3a','#3a8a44'];
      for(var i=0;i<3;i++)(function(i){var d=document.createElement('div');d.textContent='🥤';d.style.cssText='position:absolute;top:20px;width:60px;height:60px;font-size:44px;text-align:center;line-height:60px;border-radius:12px;background:'+cl[i]+';cursor:pointer;transition:left .25s;left:'+(i*90)+'px';
        d.addEventListener('click',function(){if(busy)return;busy=true;var slot=Math.round(parseInt(d.style.left)/90);
          if(i===ball){d.textContent='⚪';hits++;C.sfx('pick');if(hits>=3){if(rew(20,'f2_cups','🥤 שלושה סיבובים נכונים! עין חדה. +20 נק׳'))u.close();else msg.textContent='שוב הצלחתם!';}else{msg.textContent=hits+' מתוך 3, מערבבים...';setTimeout(go,900);}}
          else{C.sfx('bad');d.textContent='❌';hits=0;msg.textContent='לא כאן. מתחילים מחדש.';setTimeout(go,1100);}});
        row.appendChild(d);cups.push(d);})(i);
      var tm=[];function go(){cups.forEach(function(c){c.textContent='🥤';});ball=Math.floor(Math.random()*3);cups[ball].textContent='⚪';busy=true;msg.textContent='הכדור כאן...';
        tm.push(setTimeout(function(){cups[ball].textContent='🥤';var n=0,sw=6+hits*3;(function step(){if(n++>=sw){busy=false;msg.textContent='איפה הכדור?';return;}
          var a=Math.floor(Math.random()*3),b=(a+1+Math.floor(Math.random()*2))%3,la=cups[a].style.left;cups[a].style.left=cups[b].style.left;cups[b].style.left=la;tm.push(setTimeout(step,hits?330:420));})();},1000));}
      var oc=u.close;u.close=function(){tm.forEach(clearTimeout);tm=[];oc();};
      msg.textContent=inv2().f2_cups?'כבר פתרתם. אפשר שוב.':'';u.bx.appendChild(gBtn2('סגירה',function(){u.close();}));go();};
    /* 2. סדנת התפירה: לוח סלילי חוט, חזרו על הרצף */
    F(-8.0,1.1,-26.06,PI,function(){B(mW,.8,.5,.03,0,-.25,0);B(mBrass,.82,.02,.04,0,.25,0);
      [[-.28,mR],[-.09,mBl],[.1,mYl],[.29,mGn]].forEach(function(q){Cy(q[1],.06,.1,q[0],-.1,.05,10,PI/2);Cy(mBrass,.012,.14,q[0],-.1,.05,6,PI/2);});
      [[-.28],[-.09],[.1],[.29]].forEach(function(q){Cy(mBrass,.01,.06,q[0],-.1,.02,6,PI/2);});});
    C.mkHit('f2spools',-8.0,1.05,-26.3,.45);FT2('f2_spools','f2_work');
    C.items.f2spools=function(){
      var u=gOvl2('🧵 רצף הסלילים','צופים בסדר ההבהוב של ארבעת הסלילים ומשחזרים אותו. ארבעה סבבים, כל פעם צעד נוסף.');
      var msg=gMsg2(u.bx),seq=[],pi=0,busy=true,tm=[],box=document.createElement('div'),bt=[];
      box.style.cssText='display:grid;grid-template-columns:repeat(2,80px);gap:10px;justify-content:center;direction:ltr';u.bx.appendChild(box);
      var cl=['#b02a3a','#2a62a8','#e0b030','#3a8a44'];
      cl.forEach(function(c,i){var b=gBtn2('🧵',function(){if(busy)return;flash(i);if(i!==seq[pi]){C.sfx('bad');msg.textContent='טעות. מתחילים מחדש.';seq=[];pi=0;busy=true;tm.push(setTimeout(next,900));return;}
        pi++;if(pi===seq.length){if(seq.length>=4){if(rew(20,'f2_spools','🧵 החוטים בסדר מושלם! התפרנית מרוצה. +20 נק׳'))u.close();else{msg.textContent='שוב הצלחתם!';seq=[];tm.push(setTimeout(next,900));}}else{msg.textContent='יפה!';busy=true;tm.push(setTimeout(next,800));}}},'width:80px;height:80px;font-size:34px;margin:0;background:'+c+';opacity:.55');bt.push(b);box.appendChild(b);});
      function flash(i){bt[i].style.opacity=1;C.sfx('pick');tm.push(setTimeout(function(){bt[i].style.opacity=.55;},300));}
      function next(){seq.push(Math.floor(Math.random()*4));pi=0;busy=true;msg.textContent='צפו...';seq.forEach(function(v,k){tm.push(setTimeout(function(){flash(v);},600+k*650));});tm.push(setTimeout(function(){busy=false;msg.textContent='עכשיו אתם';},600+seq.length*650));}
      var oc=u.close;u.close=function(){tm.forEach(clearTimeout);oc();};msg.textContent=inv2().f2_spools?'כבר פתרתם. אפשר שוב.':'';
      u.bx.appendChild(gBtn2('סגירה',function(){u.close();}));next();};
    /* 3. חדר השינה: שעון מעורר על שידת לילה, חידת שעה */
    F(-11.73,1.5,-16.9,PI/2,function(){Cy(mBrass,.15,.05,0,-.025,.0,18,PI/2);Cy(mCream,.125,.012,0,-.006,.035,18,PI/2);Cy(mBrass,.035,.04,-.1,.12,.02,8);Cy(mBrass,.035,.04,.1,.12,.02,8);Cy(mBrass,.012,.05,-.1,.08,.02,6);Cy(mBrass,.012,.05,.1,.08,.02,6);
      B(mBlack,.008,.09,.006,0,0,.044);B(mBlack,.06,.008,.006,.02,0,.044,0,-.5);Sp(mBrass,.012,.012,.012,0,0,.048);});
    C.mkHit('f2alarm',-11.6,1.52,-16.9,.3);FT2('f2_alarm','f2_master');
    C.items.f2alarm=function(){
      var base=[[5,40,25,'5:40'],[7,15,50,'7:15'],[3,50,35,'3:50']],q=base[Math.floor(Math.random()*3)];
      var tgt=(q[0]*60+q[1]+q[2]),th=Math.floor(tgt/60)%12||12,tmn=tgt%60;
      var u=gOvl2('⏰ השעון המעורר','הדלקת הנרות מתחילה '+q[2]+' דקות אחרי '+q[3]+'. כוונו את המעורר לשעה הזאת בדיוק.');
      var msg=gMsg2(u.bx),h=12,m=0,disp=document.createElement('div');disp.style.cssText='font-size:42px;font-weight:900;letter-spacing:3px;direction:ltr;margin:6px;color:#ffd77a';u.bx.appendChild(disp);
      function show(){disp.textContent=h+':'+(m<10?'0':'')+m;}show();
      var r=document.createElement('div');r.style.direction='ltr';u.bx.appendChild(r);
      [['שעה -',function(){h=h===1?12:h-1;}],['שעה +',function(){h=h===12?1:h+1;}],['דקה -5',function(){m=(m+55)%60;}],['דקה +5',function(){m=(m+5)%60;}]].forEach(function(b){r.appendChild(gBtn2(b[0],function(){b[1]();C.sfx('pick');show();}));});
      u.bx.appendChild(gBtn2('⏰ כוונו',function(){if(h===th&&m===tmn){if(rew(20,'f2_alarm','⏰ המעורר מכוון! הנרות יידלקו בזמן. +20 נק׳'))u.close();else msg.textContent='נכון! שוב.';}else{C.sfx('bad');msg.textContent='לא בדיוק. חשבו שוב.';}}));
      msg.textContent=inv2().f2_alarm?'כבר פתרתם. אפשר שוב.':'';u.addClose();};
    /* 4. המרפסת: טלסקופ על חצובה, מצאו כוכבים נוצצים */
    F(-6.2,0,-32.4,0,function(){[[-.3,.3],[.3,.3],[0,-.35]].forEach(function(q){Cy(mBrass,.015,1.1,q[0]*.5,0,q[1]*.5,6,q[1]*-.2,q[0]*.3);});
      Cy(mBrass,.05,.12,0,1.08,0,10);CyX(mBrass,.07,.9,0,1.3,0,14);addG(mBrass,gCyl(1,1,14),0,1.3,-.55,PI/2,0,0,.06,.1,.06);B(mBlack,.14,.14,.02,0,1.23,.6);});
    C.mkHit('f2scope2',-6.2,1.3,-32.4,.5);FT2('f2_scope','f2_balc');
    C.items.f2scope2=function(){
      var u=gOvl2('🔭 הטלסקופ','כוכבים מנצנצים בשמיים. לחצו רק על הכוכבים שנוצצים (מהבהבים) לפני שיכבו. חמישה כוכבים.');
      var cv=document.createElement('canvas');cv.width=260;cv.height=200;cv.style.cssText='width:260px;height:200px;border-radius:50%;border:3px solid #d8a64a;background:#050a24;touch-action:none';u.bx.appendChild(cv);
      var g=cv.getContext('2d'),msg=gMsg2(u.bx),got=0,st=[],iv=null,t0=0;
      for(var i=0;i<26;i++)st.push({x:20+Math.random()*220,y:20+Math.random()*160,r:1+Math.random()*1.4,on:0});
      function draw(){g.fillStyle='#050a24';g.fillRect(0,0,260,200);st.forEach(function(s){g.fillStyle=s.on>0?'#fff6b0':'#8a96c0';g.beginPath();g.arc(s.x,s.y,s.on>0?5.5:s.r,0,6.3);g.fill();});}
      function go(){clearInterval(iv);iv=setInterval(function(){t0++;st.forEach(function(s){if(s.on>0)s.on--;});if(t0%14===0){var s=st[Math.floor(Math.random()*st.length)];s.on=18;}draw();},60);}go();draw();
      cv.addEventListener('pointerdown',function(e){var b=cv.getBoundingClientRect(),x=(e.clientX-b.left)*260/b.width,y=(e.clientY-b.top)*200/b.height,hit=false;
        st.forEach(function(s){if(s.on>0&&Math.abs(s.x-x)<16&&Math.abs(s.y-y)<16){s.on=0;hit=true;}});
        if(hit){got++;C.sfx('pick');msg.textContent=got+' מתוך 5';if(got>=5){clearInterval(iv);if(rew(20,'f2_scope','🔭 מצאתם את כל הכוכבים הנוצצים! +20 נק׳'))u.close();else{msg.textContent='שוב הצלחתם!';got=0;go();}}}
        else{got=Math.max(0,got-1);C.sfx('bad');msg.textContent='החמצה. '+got+' מתוך 5';}});
      var oc=u.close;u.close=function(){clearInterval(iv);oc();};msg.textContent=inv2().f2_scope?'כבר פתרתם. אפשר שוב.':'0 מתוך 5';
      u.bx.appendChild(gBtn2('סגירה',function(){u.close();}));};
    /* 5. חדר המוזיקה: תיבת נגינה עם סביבון מסתובב, לחיצה פותחת את המכסה ומנגנת */
    F(11.3,0,-29.6,0,function(){B(mW,.45,.9,.45,0,0,0);});
    (function(){var g=new T.Group();g.position.set(11.3,.9,-29.6);S.add(g);
      var bx=new T.Mesh(new T.BoxGeometry(.28,.12,.2),new T.MeshStandardMaterial({color:0x7a4a22,roughness:.6}));bx.position.y=.06;g.add(bx);
      var lid=new T.Group();lid.position.set(0,.12,-.1);var lm=new T.Mesh(new T.BoxGeometry(.28,.02,.2),new T.MeshStandardMaterial({color:0x8a5a2a,roughness:.5}));lm.position.z=.1;lid.add(lm);g.add(lid);
      var sp=new T.Mesh(new T.ConeGeometry(.04,.07,4),new T.MeshStandardMaterial({color:0xd4a63c,metalness:.5,roughness:.4}));sp.rotation.x=PI;sp.position.set(0,.16,.0);g.add(sp);
      metro={lid:lid,sp:sp,on:0,notes:0};})();
    C.mkHit('f2mbox',11.3,1.0,-29.6,.35);FT2('f2_mbox','f2_music');
    C.items.f2mbox=function(){if(!metro||metro.on>0)return;metro.on=6;metro.notes=0;C.toast('🎵 תיבת הנגינה נפתחה: סביבון סובב סובב סובב...');};
    /* 6. המרפסת: מד רוח מסתובב על עמוד, לחיצה מזרזת אותו */
    F(-7.9,0,-33.35,0,function(){Cy(mBrass,.03,1.5,0,0,0,8);Cy(mBrass,.07,.03,0,0,0,10);Sp(mBrass,.045,.045,.045,0,1.52,0);});
    (function(){var g=new T.Group();g.position.set(-7.9,1.55,-33.35);S.add(g);var mt=new T.MeshStandardMaterial({color:0xd4a63c,metalness:.6,roughness:.4}),rm=new T.MeshStandardMaterial({color:0xc83a3a,roughness:.6});
      for(var i=0;i<3;i++){var a=i*PI*2/3,arm=new T.Mesh(new T.BoxGeometry(.3,.012,.012),mt);arm.position.set(Math.cos(a)*.15,0,Math.sin(a)*.15);arm.rotation.y=-a;g.add(arm);
        var cp=new T.Mesh(new T.SphereGeometry(.05,8,5,0,PI),rm);cp.position.set(Math.cos(a)*.3,0,Math.sin(a)*.3);cp.rotation.y=-a+PI/2;cp.rotation.x=PI/2;g.add(cp);}
      globeG=g;})();
    C.mkHit('f2anemo',-7.9,1.6,-33.35,.4);FT2('f2_anemo','f2_balc');
    C.items.f2anemo=function(){var c=['💨 מד הרוח מסתובב. הרוח הלילה מגיעה מכיוון ירושלים.','💨 ברוח כזאת הנרות צריכים להיות מאחורי זכוכית!','💨 הרוח נושבת, והאור של החנוכייה נשאר.'];globeSpin=3;C.toast(c[Math.floor(Math.random()*c.length)]);C.sfx('pick');};
    var before=allMeshes.length;flush(layers.up,allMeshes);
    for(var q=before;q<allMeshes.length;q++)allMeshes[q].visible=allMeshes._v!==false;
  });
  var globeSpin=0;
  C.winAnim.push(function(t){if(globeG){globeSpin=Math.max(0,globeSpin-.016);globeG.rotation.y=t*.8+globeSpin*globeSpin*6;}
    if(metro){var o=metro.on>0;if(o){metro.on-=.016;if(metro.on<=0)metro.on=0;}var k=o?Math.min(1,(6-metro.on)*3,metro.on*3):0;metro.lid.rotation.x=-1.3*k;metro.sp.rotation.y=o?t*9:metro.sp.rotation.y;
      if(o){var nn=Math.floor((6-metro.on)*3);if(nn!==metro.notes){metro.notes=nn;C.sfx('pick');}}}});
})();}catch(e){console.error('floor2 run2',e);}

});

/* ===== ריצה 4: 7 שדרוגים בקומה השנייה (3 משחקי חדר: שמיכת טלאים, מגדל קוביות, ניים כפתורים + 4 אביזרים) ===== */
addWing('floor2_r4',function(C){
try{(function(){
  var T=C.THREE,S=C.scene,PI=Math.PI,Y0=3.6;
  function FEAT(k){(C.feats=C.feats||[]).push('r4:floor2:'+k);}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function rnd(n){return Math.floor(Math.random()*n);}
  var BTN='min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;padding:0;';
  function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
  var last={};
  function def(id,fn){
    var f=function(box,done){var g={dead:false,won:false};last[id]&&(last[id].dead=true);last[id]=g;
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};fn(box,g);};
    f.roomId=id;f.solveForTest=function(box){var g=last[id];if(g&&g.solve)g.solve(box);};C.roomGames[id]=f;}
  function sfx(k){try{C.sfx&&C.sfx(k);}catch(e){}}

  /* 1. חדר השינה הראשי: שמיכת טלאים, צביעת הלוח בצבע אחד (הצפה מהפינה) */
  def('f2_master',function(box,g){
    head(box,'🧵 שמיכת הטלאים','הטלאי בפינה הימנית-עליונה מתרחב לשכניו בצבע שתבחרו. אחדו את כל השמיכה לצבע אחד לפני שנגמרות התפירות.');
    var N=5,COL=['#c0392b','#2e86c1','#f1c40f','#27ae60'],grid,cur,limit=0,moves=0,sol=[],cells=[],msg;
    function mk(){var a=[];for(var i=0;i<N*N;i++)a.push(rnd(4));return a;}
    function flood(a,c){var o=a[0];if(o===c)return a;var b=a.slice(),st=[0],seen={0:1};while(st.length){var k=st.pop();b[k]=c;var r=Math.floor(k/N),q=k%N;[[r-1,q],[r+1,q],[r,q-1],[r,q+1]].forEach(function(p){if(p[0]<0||p[0]>=N||p[1]<0||p[1]>=N)return;var j=p[0]*N+p[1];if(!seen[j]&&a[j]===o){seen[j]=1;st.push(j);}});}return b;}
    function region(a){var o=a[0],st=[0],seen={0:1},n=0;while(st.length){var k=st.pop();n++;var r=Math.floor(k/N),q=k%N;[[r-1,q],[r+1,q],[r,q-1],[r,q+1]].forEach(function(p){if(p[0]<0||p[0]>=N||p[1]<0||p[1]>=N)return;var j=p[0]*N+p[1];if(!seen[j]&&a[j]===o){seen[j]=1;st.push(j);}});}return n;}
    function one(a){return a.every(function(v){return v===a[0];});}
    function greedy(a){var s=[],n=0;while(!one(a)&&n<60){var best=-1,bc=0;for(var c=0;c<4;c++){if(c===a[0])continue;var r=region(flood(a,c));if(r>best){best=r;bc=c;}}s.push(bc);a=flood(a,bc);n++;}return s;}
    do{grid=mk();}while(one(grid));
    var start=grid.slice();sol=greedy(start);limit=sol.length+3;
    var info=el('div','text-align:center;font-weight:bold;margin:4px 0',null,box);
    var gd=el('div','display:grid;grid-template-columns:repeat(5,1fr);gap:3px;max-width:240px;margin:0 auto 10px;direction:ltr;background:#3a2410;padding:6px;border-radius:10px',null,box);
    for(var i=0;i<N*N;i++)cells.push(el('div','aspect-ratio:1;border-radius:4px',null,gd));
    var row=el('div','display:flex;gap:8px;justify-content:center;direction:ltr',null,box),pb=[];
    msg=el('div','text-align:center;margin-top:8px;min-height:20px;font-size:14px',null,box);
    function draw(){for(var i=0;i<N*N;i++)cells[i].style.background=COL[grid[i]];info.textContent='תפירות: '+moves+' מתוך '+limit;}
    function play(c){if(g.won)return;if(c===grid[0])return;grid=flood(grid,c);moves++;sfx('pick');draw();
      if(one(grid)){msg.textContent='כל הטלאים באותו צבע!';setTimeout(function(){g.win('אחדתם את שמיכת הטלאים בכמה תפירות בלבד.');},250);}
      else if(moves>=limit){msg.textContent='נגמרו התפירות. מתחילים מחדש.';sfx('bad');setTimeout(reset,700);}}
    function reset(){if(g.won)return;grid=start.slice();moves=0;draw();}
    COL.forEach(function(c,k){var b=el('button',BTN+'background:'+c,null,row);b.onclick=function(){play(k);};pb.push(b);});
    el('button',BTN+'width:100%;margin-top:8px;min-height:40px;font-size:14px','🔄 מתחילים מחדש',box).onclick=reset;
    draw();
    g.solve=function(){reset();sol.forEach(function(c){play(c);});};
  });
  FEAT('quilt_game');

  /* 2. חדר הילדים: מגדל קוביות (מגדל האנוי עם 4 קוביות) */
  def('f2_nurs',function(box,g){
    head(box,'🧸 מגדל הקוביות','העבירו את מגדל הקוביות מהעמוד השמאלי אל הימני. מזיזים קובייה אחת בכל פעם, ואסור להניח גדולה על קטנה.');
    var P=[[4,3,2,1],[],[]],sel=-1,moves=0,cols=['#e74c3c','#f39c12','#3498db','#27ae60'],pegs=[],info,msg;
    info=el('div','text-align:center;font-weight:bold;margin:2px 0',null,box);
    var row=el('div','display:flex;gap:6px;justify-content:center;direction:ltr',null,box);
    msg=el('div','text-align:center;margin-top:8px;min-height:20px;font-size:14px',null,box);
    function draw(){info.textContent='מהלכים: '+moves;pegs.forEach(function(pg,i){pg.textContent='';pg.style.outline=sel===i?'3px solid #ffe9b0':'none';
      P[i].forEach(function(d){var b=el('div','height:26px;width:'+(24+d*16)+'px;border-radius:6px;margin-top:3px;background:'+cols[d-1]+';box-shadow:inset 0 -4px 0 rgba(0,0,0,.25)',null,pg);});
      });}
    function mv(a,b){if(g.won||a===b||!P[a].length)return false;var d=P[a][P[a].length-1],t=P[b][P[b].length-1];if(t&&t<d){sfx('bad');msg.textContent='אי אפשר להניח קובייה גדולה על קטנה.';return false;}
      P[a].pop();P[b].push(d);moves++;sfx('pick');msg.textContent='';draw();
      return true;}
    function check(){if(P[2].length===4&&!g.won){msg.textContent='המגדל עבר!';setTimeout(function(){g.win('העברתם את מגדל הקוביות.');},250);}}
    for(var i=0;i<3;i++)(function(i){var pg=el('div','width:96px;height:190px;border-radius:10px;background:rgba(255,255,255,.07);border-bottom:8px solid #8a5a2a;display:flex;flex-direction:column-reverse;align-items:center;justify-content:flex-start;cursor:pointer;touch-action:manipulation;padding-bottom:0',null,row);pegs.push(pg);
      pg.onclick=function(){if(g.won)return;if(sel<0){if(P[i].length){sel=i;draw();}}else{var s=sel;sel=-1;mv(s,i);draw();check();}};})(i);
    draw();
    g.solve=function(){P=[[4,3,2,1],[],[]];moves=0;sel=-1;function h(n,a,b,c){if(!n)return;h(n-1,a,c,b);mv(a,c);h(n-1,b,a,c);}h(4,0,1,2);draw();check();};
  });
  FEAT('blocks_hanoi_game');

  /* 3. סדנת התפירה: משחק הכפתורים (ניים): מי שלוקח את הכפתור האחרון מנצח */
  def('f2_work',function(box,g){
    head(box,'🔘 משחק הכפתורים','יש 14 כפתורים. כל תור לוקחים 1, 2 או 3 כפתורים. מי שלוקח את הכפתור האחרון מנצח. אתם פותחים.');
    var n=14,info=el('div','text-align:center;font-size:26px;letter-spacing:2px;min-height:70px;word-break:break-all',null,box),msg=el('div','text-align:center;min-height:36px;font-size:14px;margin:6px 0',null,box);
    var row=el('div','display:flex;gap:8px;justify-content:center;direction:ltr',null,box),btn=[];
    function draw(){info.textContent=n>0?new Array(n+1).join('🔘'):'';}
    function me(k){if(g.won||k>n)return;n-=k;sfx('pick');draw();if(n===0){msg.textContent='לקחתם את הכפתור האחרון!';setTimeout(function(){g.win('ניצחתם את התופרת במשחק הכפתורים.');},250);return;}
      var t=n%4||1+rnd(3);if(t>n)t=n;n-=t;draw();
      if(n===0){msg.textContent='התופרת לקחה את האחרון. מתחילים מחדש.';sfx('bad');setTimeout(function(){if(!g.won){n=14;draw();msg.textContent='';}},800);}
      else msg.textContent='התופרת לקחה '+t+'. נשארו '+n+'.';}
    [1,2,3].forEach(function(k){var b=el('button',BTN+'width:80px',k+'',row);b.onclick=function(){me(k);};btn.push(b);});
    draw();
    g.solve=function(){n=14;draw();var k=0;while(n>0&&!g.won&&k++<20){var t=n%4||1;btn[t-1].click();}};
  });
  FEAT('buttons_nim_game');
  var AUD=null;
  function tone(f,t0,len,vol){try{AUD=AUD||new (window.AudioContext||window.webkitAudioContext)();var o=AUD.createOscillator(),gn=AUD.createGain(),t=AUD.currentTime+(t0||0);o.type='triangle';o.frequency.value=f;gn.gain.setValueAtTime(vol||.12,t);gn.gain.exponentialRampToValueAtTime(.001,t+(len||.5));o.connect(gn);gn.connect(AUD.destination);o.start(t);o.stop(t+(len||.5)+.05);}catch(e){}}
  var M={};function mt(c,r,m){var k=c+'_'+r+'_'+(m||0);return M[k]||(M[k]=new T.MeshStandardMaterial({color:c,roughness:r==null?.7:r,metalness:m||0}));}
  var G={};function gb(w,h,d){var k=w+'_'+h+'_'+d;return G[k]||(G[k]=new T.BoxGeometry(w,h,d));}
  function gc(rt,rb,h,sg){var k='c'+rt+'_'+rb+'_'+h+'_'+sg;return G[k]||(G[k]=new T.CylinderGeometry(rt,rb,h,sg||10));}
  function gs(r){var k='s'+r;return G[k]||(G[k]=new T.SphereGeometry(r,10,8));}
  function put(par,geo,mat,x,y,z,rx,ry,rz){var m=new T.Mesh(geo,mat);m.position.set(x,y,z);if(rx||ry||rz)m.rotation.set(rx||0,ry||0,rz||0);par.add(m);return m;}
  var spin={man:0,wheel:0,wheelV:0,duck:0,harp:0};var parts={};

  C.atY(Y0,function(){
    /* 4. סדנת התפירה: בובת תופרים (מניקן) עם סרט מידה ונעצים */
    (function(){var g=new T.Group();g.position.set(-8.2,0,-29.4);S.add(g);
      put(g,gc(.2,.22,.04,12),mt(0x2a1a10,.6),0,.02,0);put(g,gc(.025,.025,.9,6),mt(0x2a1a10,.6),0,.47,0);
      var body=new T.Group();body.position.y=.92;g.add(body);
      put(body,gc(.15,.11,.5,12),mt(0xe6d6b0,.9),0,.25,0);put(body,gs(.15),mt(0xe6d6b0,.9),0,.5,0).scale.set(1,.5,.8);
      put(body,gc(.05,.06,.1,8),mt(0x2a1a10,.6),0,.62,0);put(body,gs(.045),mt(0x2a1a10,.6),0,.7,0);
      put(body,gc(.155,.155,.02,12),mt(0xc83a3a,.6),0,.28,0);
      for(var i=0;i<4;i++)put(body,gs(.012),mt(0xd4a63c,.4,.5),Math.cos(i*1.6)*.15,.4,Math.sin(i*1.6)*.12);
      parts.man=body;})();
    C.mkHit('f2man',-8.2,1.5,-29.4,.45);
    C.items.f2man=function(){spin.man=2.5;var c=['🧵 הבובה בגודל M: מתאימה לכל שמלה של הסבתא.','🧵 הנעצים במקום, הסרט עדיין סביב המותניים.','🧵 הבובה מסתובבת: בדיוק מידה למעיל של חנוכה.'];C.toast(c[rnd(c.length)]);sfx('pick');tone(520,0,.15,.08);};
    FEAT('mannequin');

    /* 5. חדר המוזיקה: נבל קטן עם מיתרים, לחיצה פורטת ארפג'ו */
    (function(){var g=new T.Group();g.position.set(10.55,0,-29.8);S.add(g);
      var wd=mt(0x7a4a22,.5),gl=mt(0xd4a63c,.4,.6);
      put(g,gb(.5,.05,.3),wd,0,.025,0);put(g,gb(.06,1.15,.08),wd,-.2,.6,0);put(g,gb(.5,.06,.08),gl,0,1.2,0,0,0,-.35);
      put(g,gb(.08,.9,.14),wd,.2,.5,0,0,0,.3);
      var sm=mt(0xf2eadc,.4);var st=[];
      for(var i=0;i<6;i++){var x=-.15+i*.06,len=1.0-i*.13;st.push(put(g,gb(.006,len,.006),sm,x,.15+len/2+.02+i*.045,0));}
      parts.harp=st;})();
    C.mkHit('f2harp',10.55,.7,-29.8,.5);
    C.items.f2harp=function(){spin.harp=1.2;[262,330,392,523,659,784].forEach(function(f,i){tone(f,i*.12,.7,.1);});C.toast('🎼 הנבל מנגן סולם קצר, ברוח של מזמורי חנוכה.');};
    FEAT('harp');

    /* 6. חדר המשחקים: גלגל מזל על הקיר */
    (function(){var tx=C.canvasTex(256,256,function(c,w,h){var cl=['#c0392b','#2e86c1','#f1c40f','#27ae60','#8e44ad','#e67e22'],n=6,tx=['🕎','🍩','🪙','🎲','🕯️','⭐'];
      c.translate(128,128);for(var i=0;i<n;i++){c.beginPath();c.moveTo(0,0);c.arc(0,0,120,i*2*PI/n,(i+1)*2*PI/n);c.closePath();c.fillStyle=cl[i];c.fill();c.strokeStyle='#fff';c.lineWidth=3;c.stroke();
        c.save();c.rotate((i+.5)*2*PI/n);c.font='34px sans-serif';c.textAlign='center';c.fillStyle='#fff';c.fillText(tx[i],78,12);c.restore();}
      c.beginPath();c.arc(0,0,14,0,7);c.fillStyle='#d4a63c';c.fill();});
      var g=new T.Group();g.position.set(6.0,2.35,-33.68);g.scale.set(.62,.62,.62);S.add(g);
      put(g,gc(.5,.5,.04,20),mt(0x3a2410,.6),0,0,-.02,PI/2,0,0);
      var disc=new T.Mesh(new T.CircleGeometry(.44,20),new T.MeshBasicMaterial({map:tx}));disc.position.z=.0;g.add(disc);
      put(g,gb(.04,.12,.02),mt(0xd4a63c,.4,.6),0,.5,.02);
      parts.wheel=disc;})();
    C.mkHit('f2wheel',6.0,2.35,-33.5,.4);
    C.items.f2wheel=function(){if(spin.wheelV>1)return;spin.wheelV=14;sfx('pick');
      var pr=['🕎 יצאה חנוכייה: חג שמח!','🍩 סופגנייה! בתיאבון.','🪙 גלית של מטבעות: דמי חנוכה בדרך.','🎲 יצא סביבון: נס גדול היה פה!','🕯️ נר אחד נוסף הלילה.','⭐ כוכב מזל: היום יום טוב.'];
      setTimeout(function(){C.toast(pr[rnd(6)]);sfx('ok');},1600);};
    FEAT('prize_wheel');

    /* 7. חדר האמבטיה: מדף סבונים עם ברווזון גומי שמצפצף */
    (function(){var g=new T.Group();g.position.set(-7.6,1.3,-22.06);g.rotation.y=PI;S.add(g);
      put(g,gb(.8,.04,.16),mt(0x6a4524,.6),0,0,.08);put(g,gb(.04,.1,.06),mt(0x6a4524,.6),-.3,-.06,.03);put(g,gb(.04,.1,.06),mt(0x6a4524,.6),.3,-.06,.03);
      put(g,gc(.04,.04,.14,8),mt(0x3ba0d4,.3),-.28,.09,.08);put(g,gc(.04,.04,.12,8),mt(0xe86aa0,.3),-.18,.08,.08);put(g,gb(.1,.06,.07),mt(0xf2f2ea,.5),-.04,.05,.08);
      var d=new T.Group();d.position.set(.24,.04,.08);g.add(d);var yl=mt(0xf5d020,.4);
      put(d,gs(.06),yl,0,.06,0).scale.set(1.2,.9,1);put(d,gs(.04),yl,.05,.14,0);put(d,gb(.035,.012,.025),mt(0xe87820,.5),.095,.135,0);
      parts.duck=d;})();
    C.mkHit('f2duck',-7.35,1.4,-22.2,.35);
    C.items.f2duck=function(){spin.duck=1;tone(1400,0,.08,.1);tone(1100,.1,.1,.1);C.toast('🦆 קוואק קוואק! ברווזון הגומי עוזר לקבוע: אפשר לשחק שוב.');};
    FEAT('duck_shelf');
  });
  C.winAnim.push(function(t){
    if(spin.man>0){spin.man=Math.max(0,spin.man-.016);parts.man.rotation.y=spin.man*spin.man*3;}
    if(spin.harp>0){spin.harp=Math.max(0,spin.harp-.016);parts.harp.forEach(function(s,i){s.position.z=Math.sin(t*40+i)*.006*spin.harp;});}
    if(spin.wheelV>0.01){spin.wheelV*=.985;parts.wheel.rotation.z-=spin.wheelV*.016;}
    if(spin.duck>0){spin.duck=Math.max(0,spin.duck-.03);parts.duck.position.y=.04+Math.abs(Math.sin(spin.duck*9))*.05;}
  });
  C._r4f2={tone:tone,FEAT:FEAT,el:el};
})();}catch(e){console.error('floor2_r4 games',e);}
});
