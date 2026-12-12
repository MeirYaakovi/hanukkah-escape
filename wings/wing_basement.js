/* wing_basement: המרתף. 7 חדרים, מדרגות מהארכיון ומהמוסך. נבנה בסוכן האגף.
   כל הדקורציה הסטטית ממוזגת לכמה רשתות לכל חדר (צבעי קודקודים), טקסטים באטלס אחד לחדר. */
addWing('wing_basement',function(C){
var T=C.THREE,FY=-3.6,scene=C.scene;window.__bt0=performance.now();
function lcg(s){return function(){s=(s*16807)%2147483647;return (s-1)/2147483646;};}
var R=lcg(4242);
function rr(a,b){return a+(b-a)*R();}
function pk(a){return a[Math.floor(R()*a.length)];}
var PI=Math.PI;
function inY(fn){C.atY(FY,fn);}

/* ================= טקסטורות ================= */
function rgb(h){return [(h>>16)&255,(h>>8)&255,h&255];}
function jit(base,v,k){return 'rgb('+base.map(function(c){return Math.max(0,Math.min(255,Math.round(c+k*v)));}).join(',')+')';}
function grain(c,w,h,n,a,r){for(var i=0;i<n;i++){c.fillStyle=r()<.5?'rgba(0,0,0,'+a+')':'rgba(255,255,255,'+(a*.7)+')';c.fillRect(r()*w,r()*h,1+r()*2,1+r()*2);}}
function blocks(c,w,h,mode,o){
  var r=lcg(o.seed),base=rgb(o.base);
  c.fillStyle=mode==='c'?o.mortar:'#303030';c.fillRect(0,0,w,h);
  var rows=Math.round(h/o.rowH),rh=h/rows;
  for(var j=0;j<rows;j++){
    var cur=o.brick?-(j%2)*o.wmin/2:-r()*o.wmin;
    while(cur<w){
      var bw=o.wmin+r()*(o.wmax-o.wmin),k=r()-.5,col=mode==='c'?jit(base,o.vr||40,k):'rgb('+Math.round(175+k*90)+','+Math.round(175+k*90)+','+Math.round(175+k*90)+')';
      [-w,0,w].forEach(function(dx){c.fillStyle=col;c.fillRect(cur+dx+1.5,j*rh+1.5,bw-3,rh-3);if(mode==='c'){c.fillStyle='rgba(0,0,0,.22)';c.fillRect(cur+dx+1.5,j*rh+rh-5,bw-3,3.5);c.fillStyle='rgba(255,255,255,.07)';c.fillRect(cur+dx+1.5,j*rh+1.5,bw-3,2);}});
      cur+=bw;
    }
  }
  grain(c,w,h,w*3,mode==='c'?.08:.12,r);
  if(mode==='c'&&o.stain){for(var i=0;i<o.stain;i++){var gx=r()*w,gy=r()*h,gr=c.createRadialGradient(gx,gy,2,gx,gy,20+r()*40);gr.addColorStop(0,'rgba(20,24,14,.28)');gr.addColorStop(1,'rgba(20,24,14,0)');c.fillStyle=gr;c.fillRect(gx-70,gy-70,140,140);}}
}
function blockTex(S,mode,o){var t=C.canvasTex(S,S,function(c,w,h){blocks(c,w,h,mode,o);});t.wrapS=t.wrapT=T.RepeatWrapping;return t;}
function floorTex(kind){
  var S=256,t=C.canvasTex(S,S,function(c,w,h){
    var r=lcg(99+kind.length);
    if(kind==='checker'||kind==='marble'){
      var n=8,s=w/n;for(var i=0;i<n;i++)for(var j=0;j<n;j++){var dk=(i+j)%2;
        c.fillStyle=kind==='marble'?(dk?'#1b1a20':'#cfcac0'):(dk?'#6f8a86':'#cfd6cc');c.fillRect(i*s,j*s,s,s);
        c.strokeStyle='rgba(0,0,0,.35)';c.lineWidth=1.5;c.strokeRect(i*s+.5,j*s+.5,s-1,s-1);
        if(kind==='marble'&&!dk){c.strokeStyle='rgba(120,120,130,.35)';c.beginPath();c.moveTo(i*s+r()*s,j*s);c.lineTo(i*s+r()*s,j*s+s);c.stroke();}}
      grain(c,w,h,600,.05,r);
    }else if(kind==='planks'){
      var ph=32;for(var j2=0;j2<8;j2++){var cur=-r()*100;while(cur<w){var bw=90+r()*120;var k=r()-.5;c.fillStyle=jit([112,78,48],46,k);c.fillRect(cur+1,j2*ph+1,bw-2,ph-2);
        c.strokeStyle='rgba(40,22,10,.35)';c.lineWidth=1;for(var q=0;q<3;q++){c.beginPath();var yy=j2*ph+6+r()*(ph-12);c.moveTo(cur+2,yy);c.lineTo(cur+bw-2,yy+r()*3-1.5);c.stroke();}
        c.fillStyle='rgba(0,0,0,.4)';c.fillRect(cur+1,j2*ph+1,2,ph-2);cur+=bw;}}
      grain(c,w,h,1200,.1,r);
    }else if(kind==='concrete'){
      c.fillStyle='#6b6b68';c.fillRect(0,0,w,h);for(var i2=0;i2<60;i2++){var gx=r()*w,gy=r()*h,gr=c.createRadialGradient(gx,gy,2,gx,gy,10+r()*34);gr.addColorStop(0,'rgba('+(r()<.3?'110,60,30':'30,30,30')+',.2)');gr.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=gr;c.fillRect(gx-50,gy-50,100,100);}
      c.strokeStyle='rgba(0,0,0,.45)';c.lineWidth=2;c.strokeRect(1,1,w-2,h-2);c.beginPath();c.moveTo(w/2,0);c.lineTo(w/2,h);c.moveTo(0,h/2);c.lineTo(w,h/2);c.stroke();grain(c,w,h,2500,.12,r);
    }else if(kind==='earth'){
      c.fillStyle='#4a3a2a';c.fillRect(0,0,w,h);for(var i3=0;i3<90;i3++){var ex=r()*w,ey=r()*h,eg=c.createRadialGradient(ex,ey,1,ex,ey,8+r()*26);eg.addColorStop(0,r()<.5?'rgba(90,70,50,.5)':'rgba(25,18,10,.5)');eg.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=eg;c.fillRect(ex-40,ey-40,80,80);}
      for(var i4=0;i4<70;i4++){c.fillStyle='rgba('+(110+r()*50)+','+(100+r()*40)+','+(80+r()*30)+',.8)';c.beginPath();c.ellipse(r()*w,r()*h,1+r()*3,1+r()*2,r()*3,0,6.3);c.fill();}
    }else{ /* flag */
      blocks(c,w,h,'c',{base:0x6a655d,mortar:'#26231f',rowH:85,wmin:70,wmax:130,seed:31,vr:36,stain:6});
    }
  });t.wrapS=t.wrapT=T.RepeatWrapping;return t;
}
function webTex(){return C.canvasTex(128,128,function(c,w,h){
  c.strokeStyle='rgba(235,235,240,.7)';c.lineWidth=1.2;var rs=[0,.3,.6,.9,1.2,1.5];
  for(var a=0;a<=6;a++){var an=a/6*PI/2;c.beginPath();c.moveTo(0,0);c.lineTo(Math.cos(an)*w*1.1,Math.sin(an)*h*1.1);c.stroke();}
  for(var k=1;k<=7;k++){var rad=k*17;c.beginPath();for(var a2=0;a2<=6;a2++){var an2=a2/6*PI/2,rx=rad*(1-0.1*Math.sin(a2*2.1+k)),sag=(a2%2)?-4:0;var px=Math.cos(an2)*rx,py=Math.sin(an2)*rx+sag;if(a2===0)c.moveTo(px,py);else c.lineTo(px,py);}c.stroke();}
});}
function glowTex(){var cv=document.createElement('canvas');cv.width=cv.height=64;var g=cv.getContext('2d'),gr=g.createRadialGradient(32,32,1,32,32,31);gr.addColorStop(0,'rgba(255,240,200,1)');gr.addColorStop(.25,'rgba(255,170,70,.55)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,64,64);return new T.CanvasTexture(cv);}
function beamTex(){var cv=document.createElement('canvas');cv.width=32;cv.height=128;var g=cv.getContext('2d'),gr=g.createLinearGradient(0,0,0,128);gr.addColorStop(0,'rgba(200,215,255,.9)');gr.addColorStop(1,'rgba(200,215,255,0)');g.fillStyle=gr;g.fillRect(0,0,32,128);var gx=g.createLinearGradient(0,0,32,0);gx.addColorStop(0,'rgba(0,0,0,1)');gx.addColorStop(.5,'rgba(0,0,0,0)');gx.addColorStop(1,'rgba(0,0,0,1)');g.globalCompositeOperation='destination-out';g.fillStyle=gx;g.fillRect(0,0,32,128);return new T.CanvasTexture(cv);}
function dotTex(){var cv=document.createElement('canvas');cv.width=cv.height=16;var g=cv.getContext('2d'),gr=g.createRadialGradient(8,8,0,8,8,8);gr.addColorStop(0,'rgba(255,240,210,1)');gr.addColorStop(1,'rgba(255,240,210,0)');g.fillStyle=gr;g.fillRect(0,0,16,16);return new T.CanvasTexture(cv);}

var stoneT=blockTex(512,'c',{base:0x7d776e,mortar:'#2a2723',rowH:96,wmin:120,wmax:230,seed:11,vr:44,stain:9}),stoneB=blockTex(512,'b',{rowH:96,wmin:120,wmax:230,seed:11});
var brickT=blockTex(256,'c',{base:0x8a4a38,mortar:'#4a423c',rowH:16,wmin:62,wmax:64,seed:5,brick:1,vr:50,stain:3}),brickB=blockTex(256,'b',{rowH:16,wmin:62,wmax:64,seed:5,brick:1});
stoneT.repeat.set(.5,.5);stoneB.repeat.set(.5,.5);brickT.repeat.set(1,1);brickB.repeat.set(1,1);
function wallMat(t,b,tint){return new T.MeshStandardMaterial({map:t,bumpMap:b,bumpScale:2.2,color:tint,roughness:.95,side:T.DoubleSide});}
var MAT={
 stone:wallMat(stoneT,stoneB,0xb0aaa0),stoneW:wallMat(stoneT,stoneB,0xc8bfa8),brick:wallMat(brickT,brickB,0xcdb0a0),stoneD:wallMat(stoneT,stoneB,0x8a8478),
 m:new T.MeshStandardMaterial({vertexColors:T.VertexColors,roughness:.92,side:T.DoubleSide}),
 s:new T.MeshStandardMaterial({vertexColors:T.VertexColors,roughness:.5,side:T.DoubleSide}),
 x:new T.MeshStandardMaterial({vertexColors:T.VertexColors,roughness:.5,metalness:.3,side:T.DoubleSide}),
 g:new T.MeshBasicMaterial({vertexColors:T.VertexColors,side:T.DoubleSide}),
 p:new T.MeshStandardMaterial({vertexColors:T.VertexColors,roughness:.06,metalness:.35,transparent:true,opacity:.72,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}),
 w:new T.MeshBasicMaterial({map:webTex(),transparent:true,depthWrite:false,side:T.DoubleSide,vertexColors:T.VertexColors})
};
var GLOW=glowTex();

/* ================= אטלס טקסטים לחדר ================= */
function Atlas(W,H){this.W=W;this.H=H;this.cv=document.createElement('canvas');this.cv.width=W;this.cv.height=H;this.c=this.cv.getContext('2d');this.c.fillStyle='#222';this.c.fillRect(0,0,W,H);this.x=2;this.y=2;this.rh=0;}
Atlas.prototype.add=function(w,h,draw){
  if(this.x+w+2>this.W){this.x=2;this.y+=this.rh+2;this.rh=0;}
  var x=this.x,y=this.y,c=this.c;if(y+h>this.H){console.warn('atlas full');return {u0:0,u1:.01,v0:0,v1:.01};}
  c.save();c.translate(x,y);c.beginPath();c.rect(0,0,w,h);c.clip();draw(c,w,h);c.restore();
  this.x+=w+2;this.rh=Math.max(this.rh,h);
  return {u0:(x+1)/this.W,u1:(x+w-1)/this.W,v0:1-(y+h-1)/this.H,v1:1-(y+1)/this.H};
};
Atlas.prototype.label=function(w,h,txt,bg,fg,bd,fs){
  return this.add(w,h,function(c,W,H){
    c.fillStyle=bg||'#2a1d12';c.fillRect(0,0,W,H);
    if(bd!==null){c.strokeStyle=bd||'#b88a3a';c.lineWidth=Math.max(3,H/28);c.strokeRect(c.lineWidth,c.lineWidth,W-2*c.lineWidth,H-2*c.lineWidth);}
    c.fillStyle=fg||'#f0dfb0';c.textAlign='center';c.textBaseline='middle';c.direction='rtl';
    var lines=String(txt).split('\n'),f=fs||Math.floor(H/(lines.length+.8));
    function fit(){c.font='bold '+f+'px Arial, sans-serif';return Math.max.apply(null,lines.map(function(l){return c.measureText(l).width;}));}
    while(fit()>W-18&&f>10)f-=2;
    lines.forEach(function(l,i){c.fillText(l,W/2,H/2+(i-(lines.length-1)/2)*f*1.15);});
    grain(c,W,H,W,.12,R);
  });
};
Atlas.prototype.tex=function(){var t=new T.CanvasTexture(this.cv);t.encoding=T.sRGBEncoding;t.generateMipmaps=false;t.minFilter=T.LinearFilter;t.anisotropy=4;return t;};

/* ================= בנאי מיזוג גיאומטריה ================= */
var GC={};
function geo(key,make){if(!GC[key]){var g=make();GC[key]=g.index?g.toNonIndexed():g;}return GC[key];}
var PROF={
 barrel:[[0,0],[.2,0],[.215,.1],[.255,.25],[.285,.45],[.255,.65],[.215,.8],[.2,.9],[0,.9]],
 bottle:[[0,0],[.036,0],[.038,.02],[.038,.16],[.03,.2],[.014,.25],[.014,.3],[.018,.31],[0,.31]],
 amph:[[0,0],[.05,0],[.13,.08],[.2,.3],[.17,.48],[.09,.6],[.07,.68],[.1,.74],[.1,.77],[.06,.77]],
 pitcher:[[0,0],[.05,0],[.09,.05],[.1,.12],[.075,.2],[.045,.25],[.055,.28],[.065,.3],[.04,.3]],
 menbase:[[0,0],[.16,0],[.18,.02],[.15,.05],[.05,.1],[.04,.16],[0,.16]],
 glass:[[0,0],[.03,0],[.03,.006],[.005,.012],[.005,.07],[.03,.09],[.034,.15],[.03,.155]],
 pot:[[0,0],[.1,0],[.13,.05],[.13,.2],[.11,.22],[.1,.2]],
 bucket:[[0,0],[.12,0],[.16,.26],[.15,.26],[.115,.02]],
 bowl:[[0,0],[.08,0],[.17,.08],[.19,.12],[.17,.12],[.07,.03]],
 drum:[[0,0],[.3,0],[.33,.05],[.33,.55],[.3,.6],[0,.6]],
 vase:[[0,0],[.06,0],[.12,.1],[.13,.25],[.08,.38],[.06,.45],[.09,.52],[.08,.52]],
 lampbase:[[0,0],[.12,0],[.12,.03],[.03,.08],[.03,.3],[0,.3]],
 gourd:[[0,0],[.1,0],[.16,.07],[.12,.2],[.05,.27],[.03,.34],[0,.34]],
 spool:[[0,0],[.06,0],[.06,.02],[.025,.03],[.025,.2],[.06,.21],[.06,.23],[0,.23]]
};
function Builder(atlas){this.p={m:[],s:[],x:[],g:[],w:[],p:[],t:[]};this.atlas=atlas;}
var _v=new T.Vector3(),_q=new T.Quaternion(),_e=new T.Euler(0,0,0,'YXZ'),_s=new T.Vector3(),_m=new T.Matrix4();
Builder.prototype._a=function(bk,g,c,x,y,z,rx,ry,rz,sx,sy,sz,uv,nj){
  _e.set(rx||0,ry||0,rz||0,'YXZ');_q.setFromEuler(_e);_m.compose(_v.set(x,y,z),_q,_s.set(sx,sy,sz));
  var col=new T.Color(c),f=nj?1:.93+R()*.14;col.r=Math.min(1,col.r*f);col.g=Math.min(1,col.g*f);col.b=Math.min(1,col.b*f);
  this.p[bk].push({g:g,M:_m.clone(),c:col,uv:uv});
};
Builder.prototype.box=function(c,w,h,d,x,y,z,ry,bk,rx,rz){this._a(bk||'m',geo('box',function(){return new T.BoxGeometry(1,1,1);}),c,x,y,z,rx,ry,rz,w,h,d);};
Builder.prototype.cyl=function(c,rt,rb,h,x,y,z,o){o=o||{};var seg=o.seg||10,rad=Math.max(rt,rb),ratio=Math.round(rt/rad*20)/20,rbr=Math.round(rb/rad*20)/20;
  this._a(o.bk||'m',geo('cy'+seg+'_'+ratio+'_'+rbr,function(){return new T.CylinderGeometry(ratio,rbr,1,seg);}),c,x,y,z,o.rx,o.ry,o.rz,rad,h,rad);};
Builder.prototype.sph=function(c,rx,ry,rz,x,y,z,o){o=o||{};var sg=o.seg||10;this._a(o.bk||'s',geo('sp'+sg,function(){return new T.SphereGeometry(1,sg,Math.max(6,sg-3));}),c,x,y,z,o.rx,o.ry,o.rz,rx,ry,rz);};
Builder.prototype.tor=function(c,Rr,r,x,y,z,o){o=o||{};var arc=o.arc||PI*2,seg=o.seg||14,ratio=Math.round(r/Rr*100)/100;
  this._a(o.bk||'m',geo('to'+seg+'_'+ratio+'_'+arc.toFixed(2),function(){return new T.TorusGeometry(1,ratio,5,seg,arc);}),c,x,y,z,o.rx,o.ry,o.rz,Rr*(o.sx||1),Rr*(o.sy||1),Rr*(o.sz||1));};
Builder.prototype.lat=function(key,c,x,y,z,s,o){o=o||{};var seg=o.seg||9;
  this._a(o.bk||'s',geo('la_'+key+seg,function(){return new T.LatheGeometry(PROF[key].map(function(p){return new T.Vector2(p[0],p[1]);}),seg);}),c,x,y,z,o.rx,o.ry,o.rz,(o.sx||1)*s,(o.sy||1)*s,(o.sx||1)*s);};
Builder.prototype.seg=function(c,x0,y0,z0,x1,y1,z1,r,bk,sg){
  var d=new T.Vector3(x1-x0,y1-y0,z1-z0),len=d.length();d.normalize();var q=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),d);
  var g=geo('cy'+(sg||8)+'_1_1',function(){return new T.CylinderGeometry(1,1,1,sg||8);});
  _m.compose(_v.set((x0+x1)/2,(y0+y1)/2,(z0+z1)/2),q,_s.set(r,len,r));var col=new T.Color(c);var f=.94+R()*.12;col.multiplyScalar(f);
  this.p[bk||'x'].push({g:g,M:_m.clone(),c:col});};
Builder.prototype.tq=function(rc,w,h,x,y,z,ry,rx,tint){
  this._a('t',geo('pl',function(){return new T.PlaneGeometry(1,1);}),tint||0xffffff,x,y,z,rx,ry,0,w,h,1,rc,1);};
Builder.prototype.web=function(x,y,z,s,ry,rz){this._a('w',geo('pl',function(){return new T.PlaneGeometry(1,1);}),0xffffff,x,y,z,0,ry,rz,s,s,1,{u0:0,u1:1,v0:0,v1:1,web:1},1);};
Builder.prototype.build=function(root,name){
  var self=this,v=new T.Vector3(),nm=new T.Matrix3();
  Object.keys(this.p).forEach(function(k){
    var arr=self.p[k];if(!arr.length)return;var n=0;arr.forEach(function(a){n+=a.g.attributes.position.count;});
    var pos=new Float32Array(n*3),nor=new Float32Array(n*3),col=new Float32Array(n*3),uv=new Float32Array(n*2),o=0;
    arr.forEach(function(a){
      var gp=a.g.attributes.position.array,gn=a.g.attributes.normal.array,gu=a.g.attributes.uv.array,cnt=a.g.attributes.position.count;nm.getNormalMatrix(a.M);
      for(var i=0;i<cnt;i++){
        v.set(gp[i*3],gp[i*3+1],gp[i*3+2]).applyMatrix4(a.M);pos[(o+i)*3]=v.x;pos[(o+i)*3+1]=v.y;pos[(o+i)*3+2]=v.z;
        v.set(gn[i*3],gn[i*3+1],gn[i*3+2]).applyMatrix3(nm).normalize();nor[(o+i)*3]=v.x;nor[(o+i)*3+1]=v.y;nor[(o+i)*3+2]=v.z;
        col[(o+i)*3]=a.c.r;col[(o+i)*3+1]=a.c.g;col[(o+i)*3+2]=a.c.b;
        if(a.uv){uv[(o+i)*2]=a.uv.u0+gu[i*2]*(a.uv.u1-a.uv.u0);uv[(o+i)*2+1]=a.uv.v0+gu[i*2+1]*(a.uv.v1-a.uv.v0);}
      }
      o+=cnt;
    });
    var bg=new T.BufferGeometry();bg.setAttribute('position',new T.BufferAttribute(pos,3));bg.setAttribute('normal',new T.BufferAttribute(nor,3));bg.setAttribute('color',new T.BufferAttribute(col,3));bg.setAttribute('uv',new T.BufferAttribute(uv,2));
    var mat=MAT[k];if(k==='t')mat=new T.MeshStandardMaterial({map:self.atlas.tex(),vertexColors:T.VertexColors,roughness:.85,side:T.DoubleSide});
    var mesh=new T.Mesh(bg,mat);mesh.position.y=FY;mesh.name=name+'_'+k;mesh.frustumCulled=true;if(k==='w')mesh.renderOrder=2;root.add(mesh);
    mesh.updateMatrixWorld();
  });
};
var root=new T.Group();root.name='basement';scene.add(root);
var STATS={rooms:{}};

/* ================= קירות, רצפות ================= */
function wallLine(x0,z0,x1,z1,mat,holes){
  var horiz=Math.abs(z1-z0)<1e-6,L=horiz?Math.abs(x1-x0):Math.abs(z1-z0),s=new T.Shape();
  s.moveTo(0,-.3);s.lineTo(L,-.3);s.lineTo(L,3.2);s.lineTo(0,3.2);s.lineTo(0,-.3);
  (holes||[]).forEach(function(at){var d=at-(horiz?x0:z0),p=new T.Path();p.moveTo(d-.65,0);p.lineTo(d+.65,0);p.lineTo(d+.65,1.75);p.absarc(d,1.75,.65,0,PI,false);p.lineTo(d-.65,0);s.holes.push(p);});
  var g=new T.ExtrudeGeometry(s,{depth:.24,bevelEnabled:false,curveSegments:12});g.translate(0,0,-.12);
  var m=new T.Mesh(g,mat);m.position.set(x0,FY,z0);if(!horiz)m.rotation.y=-PI/2;root.add(m);return m;
}
function uvScaled(g,w,d,tile){var uv=g.attributes.uv;for(var i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*w/tile,uv.getY(i)*d/tile);}
function floorPlane(x0,x1,z0,z1,tex,tile,tint){
  var w=x1-x0,d=z1-z0,g=new T.PlaneGeometry(w,d);uvScaled(g,w,d,tile);
  var m=new T.Mesh(g,new T.MeshStandardMaterial({map:tex,color:tint||0xffffff,roughness:.9,bumpMap:tex,bumpScale:.8}));
  m.rotation.x=-PI/2;m.position.set((x0+x1)/2,FY,(z0+z1)/2);root.add(m);return m;
}
/* תקרה אחת לכל המרתף */
(function(){var g=new T.PlaneGeometry(28.4,20.4);uvScaled(g,28.4,20.4,2.4);var cm=new T.MeshStandardMaterial({map:stoneT,color:0x6a645b,roughness:1,side:T.DoubleSide});var m=new T.Mesh(g,cm);m.rotation.x=PI/2;m.position.set(0,FY+3.2,28);root.add(m);})();

/* ================= מדרגות פיזיות + מנהרות ================= */
var SX=[-8.6,8.6],SZ0=11.1,SZ1=17.7;
function stairY(z){return z>=SZ1?-3.6:-3.6*(z-SZ0)/(SZ1-SZ0)*(z<SZ0?0:1)+(z<SZ0?0:0);}
function quad(mat,pts,uvs){var g=new T.BufferGeometry(),p=[];[0,1,2,0,2,3].forEach(function(i){p.push(pts[i][0],pts[i][1],pts[i][2]);});
  var u=[];[0,1,2,0,2,3].forEach(function(i){u.push(uvs[i][0],uvs[i][1]);});g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.computeVertexNormals();var m=new T.Mesh(g,mat);scene.add(m);return m;}
var stairLanterns=[];
SX.forEach(function(sx,si){
  var x0=sx-.6,x1=sx+.6,roomId=si===0?'archive':'garage';
  C.addStairs(sx-.6,sx+.6,SZ0,SZ1,'z',0,-3.6,'basement_hall'+'');
  /* החלפת חדר המדרגות של המוסך כך שייסגר כשהמוסך נעול */
  /* המדרגות והנחיתה נשארות תחת מנעול basement_hall (NEED): מדרגות המוסך עקפו את המנעול של המרתף; הדלת העליונה במוסך נשארת תחת 'garage' */
  C.addConn({room:roomId,rect:[sx-.65,sx+.65,10.3,11.3]});
  C.addConn({room:'basement_hall',rect:[sx-.6,sx+.6,17.6,18.4],ramp:{axis:'z',a:[17.6,-3.6],b:[18.4,-3.6]}});/* נחיתה בגובה המרתף (בלי ramp הנחיתה של המוסך קיבלה גובה 0 וקפצה 3.6 מטר) */
  /* משטח מתחת למדרגות, קירות צד, תקרה משופעת */
  var zA=SZ0,zB=SZ1,yA=0,yB=-3.6,hA=2.4;
  quad(MAT.stoneD,[[sx-.7,-.15,zA],[sx+.7,-.15,zA],[sx+.7,yB-.15,zB],[sx-.7,yB-.15,zB]].map(function(p,i){return p;}),[[0,0],[1,0],[1,3],[0,3]]);
  quad(MAT.stone,[[sx-.7,yA+hA,zA],[sx+.7,yA+hA,zA],[sx+.7,yB+hA,zB],[sx-.7,yB+hA,zB]],[[0,0],[.7,0],[.7,3.5],[0,3.5]]);
  quad(MAT.stone,[[sx-.7,yB+hA,zB],[sx+.7,yB+hA,zB],[sx+.7,yB+hA,18.1],[sx-.7,yB+hA,18.1]],[[0,0],[.7,0],[.7,.3],[0,.3]]);
  quad(MAT.stoneD,[[sx-.7,yB,zB],[sx+.7,yB,zB],[sx+.7,yB,18.1],[sx-.7,yB,18.1]],[[0,0],[.7,0],[.7,.3],[0,.3]]);
  [-1,1].forEach(function(sd){var xx=sx+sd*.64;
    quad(MAT.stone,[[xx,yA-.2,zA],[xx,yA+hA,zA],[xx,yB+hA,zB],[xx,yB-.2,zB]],[[0,0],[0,1.3],[3.6,1.3],[3.6,0]]);
    quad(MAT.stone,[[xx,yB-.2,zB],[xx,yB+hA,zB],[xx,yB+hA,18.1],[xx,yB-.2,18.1]],[[0,0],[0,1.3],[.3,1.3],[.3,0]]);
  });
});


/* תיקון: לוח הקיר הדרומי של הארכיון (תמונת מגירות) מכסה את הפתח במרתף. חותכים בו פתח (alphaMap) */
(function(){
  var cv=document.createElement('canvas');cv.width=128;cv.height=4;var g=cv.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,128,4);g.fillStyle='#000';g.fillRect(Math.floor(128*.428),0,Math.ceil(128*.144)+1,4);
  var am=new T.CanvasTexture(cv);am.magFilter=am.minFilter=T.NearestFilter;
  scene.traverse(function(o){if(o.isMesh&&o.geometry&&o.geometry.type==='PlaneGeometry'&&o.geometry.parameters&&Math.abs(o.geometry.parameters.width-9)<.01&&Math.abs(o.geometry.parameters.height-2.25)<.01&&Math.abs(o.position.z-11.03)<.08&&Math.abs(o.position.x+8.6)<.3){o.material.alphaMap=am;o.material.alphaTest=.5;o.material.needsUpdate=true;}});
})();

/* ================= תאורה ואנימציה ================= */
var flick=[],halos=[],smokes=[],anims=[];
function plight(col,int,x,y,z,range){var L=new T.PointLight(col,int,range||12,1.5);L.position.set(x,y+FY,z);scene.add(L);flick.push({L:L,b:int,ph:R()*6});return L;}
function halo(x,y,z,s,col,op){var sp=new T.Sprite(new T.SpriteMaterial({map:GLOW,color:col||0xffb060,blending:T.AdditiveBlending,depthWrite:false,transparent:true,opacity:op||.8}));sp.scale.set(s,s,1);sp.position.set(x,y+FY,z);scene.add(sp);halos.push({s:sp,b:s,ph:R()*6,o:op||.8});return sp;}
function hit(x,y,z,r,msgs){C.DECOYS.push({p:[0,0,0],m:msgs});var h;inY(function(){h=C.mkHit('decoy',x,y,z,r);});h.userData.di=C.DECOYS.length-1;h.material.visible=false;return h;}
function ihit(item,x,y,z,r){var h;inY(function(){h=C.mkHit(item,x,y,z,r);});h.material.visible=false;return h;}
C.winAnim.push(function(t){
  flick.forEach(function(f){f.L.intensity=f.b*(1+.08*Math.sin(t*9+f.ph)+.05*Math.sin(t*23+f.ph*2));});
  halos.forEach(function(h){var q=1+.07*Math.sin(t*8+h.ph)+.04*Math.sin(t*19+h.ph);h.s.scale.set(h.b*q,h.b*q,1);});
  anims.forEach(function(a){a(t);});
});

/* ================= פרטים משותפים ================= */
function xf(x,z,ry){var c=Math.cos(ry),s=Math.sin(ry);return function(lx,lz){return [x+lx*c+lz*s,z-lx*s+lz*c];};}
function barrelUp(B,x,z,s,ry){s=s||1;B.lat('barrel',pk([0x6b4528,0x5d3b21,0x7a5230]),x,0,z,s,{ry:ry,seg:12});
  [.12,.3,.6,.78].forEach(function(h){var rad=(.2+.085*Math.sin(PI*(h/.9)))*s+.012;B.tor(0x2b2b30,rad,.012*s,x,h*s,z,{rx:PI/2,bk:'x',seg:14});});}
function barrelLy(B,x,y,z,s,along,col){s=s||1;col=col||pk([0x6b4528,0x5d3b21,0x7a5230]);
  if(along==='x'){B.lat('barrel',col,x-.45*s,y,z,s,{rz:-PI/2,seg:12});}else{B.lat('barrel',col,x,y,z-.45*s,s,{rx:PI/2,seg:12});}
  [.12,.3,.6,.78].forEach(function(h){var rad=(.2+.085*Math.sin(PI*(h/.9)))*s+.012,o=(h-.45)*s;
    if(along==='x')B.tor(0x2b2b30,rad,.012*s,x+o,y,z,{ry:PI/2,bk:'x',seg:14});else B.tor(0x2b2b30,rad,.012*s,x,y,z+o,{bk:'x',seg:14});});
}
function crate(B,x,y,z,w,h,d,ry,col){col=col||pk([0x8a6a40,0x7a5a35,0x94744a]);var f=xf(x,z,ry||0);
  B.box(col,w,h,d,x,y+h/2,z,ry);
  var dk=0x4a3320;[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(q){var p=f(q[0]*(w/2-.02),q[1]*(d/2-.02));B.box(dk,.05,h+.02,.05,p[0],y+h/2,p[1],ry);});
  [.18,.82].forEach(function(k){[-1,1].forEach(function(sd){var p=f(0,sd*(d/2+.005));B.box(dk,w,.05,.012,p[0],y+h*k,p[1],ry);});[-1,1].forEach(function(sd){var p=f(sd*(w/2+.005),0);B.box(dk,.012,.05,d,p[0],y+h*k,p[1],ry);});});
}
function jar(B,x,y,z,r,h,col,lid){B.cyl(col,r,r,h,x,y+h/2,z,{seg:9,bk:'s'});B.cyl(lid||0x555555,r*1.03,r*1.03,h*.12,x,y+h+h*.06,z,{seg:9});B.cyl(0xcfd8d4,r*1.02,r*1.02,h*.1,x,y+h*.5,z,{seg:9,bk:'s'});}
function bottle(B,x,y,z,col,ry,lying){if(lying)B.lat('bottle',col,x,y,z,1,{rx:PI/2,ry:ry,seg:8});else B.lat('bottle',col,x,y,z,1,{seg:8});}
function menorah(B,x,y,z,s,ry,col,lit){col=col||0xc79a3b;var f=xf(x,z,ry||0);
  B.lat('menbase',col,x,y,z,s,{bk:'x',seg:12});B.cyl(col,.018*s,.022*s,.5*s,x,y+.33*s,z,{bk:'x',seg:8});
  for(var k=1;k<=4;k++){B.tor(col,.07*k*s,.012*s,x,y+.58*s,z,{ry:ry,rz:PI,arc:PI,bk:'x',seg:12});
    [-1,1].forEach(function(sd){var p=f(sd*.07*k*s,0);B.cyl(col,.02*s,.014*s,.03*s,p[0],y+.585*s,p[1],{bk:'x',seg:7});B.cyl(0xe8dcc0,.009*s,.009*s,.11*s,p[0],y+.65*s,p[1],{seg:6});if(lit)B.sph(0xffd070,.012*s,.025*s,.012*s,p[0],y+.73*s,p[1],{bk:'g',seg:6});});}
  B.cyl(col,.02*s,.014*s,.03*s,x,y+.7*s,z,{bk:'x',seg:7});B.cyl(0xe8dcc0,.009*s,.009*s,.11*s,x,y+.77*s,z,{seg:6});if(lit)B.sph(0xffd070,.012*s,.025*s,.012*s,x,y+.84*s,z,{bk:'g',seg:6});
  B.cyl(col,.02*s,.02*s,.1*s,x,y+.55*s,z,{bk:'x',seg:6});
}
function dreidel(B,x,y,z,s,ry,col,al){col=col||0x2f5fa8;
  B.cyl(0x9a7a3a,.012*s,.012*s,.1*s,x,y+.3*s,z,{seg:6});B.box(col,.17*s,.17*s,.17*s,x,y+.19*s,z,ry);
  B.cyl(col,.001,.12*s,.12*s,x,y+.07*s,z,{seg:4,ry:(ry||0)+PI/4,rx:PI});
  B.sph(0x9a7a3a,.02*s,.02*s,.02*s,x,y+.35*s,z,{seg:6});
}
function candleStub(B,x,y,z,h,lit){B.cyl(0xe8dcc0,.014,.016,h,x,y+h/2,z,{seg:6});if(lit)B.sph(0xffcf70,.012,.025,.012,x,y+h+.02,z,{bk:'g',seg:6});}
function lantern(B,x,y,z,len,col){/* פנס תלוי מהתקרה (y=גובה הפנס) */
  B.cyl(0x2a2a2e,.006,.006,len,x,y+.13+len/2,z,{seg:4,bk:'x'});B.cone&&0;
  B.cyl(0x2a2a2e,.01,.13,.1,x,y+.18,z,{seg:6,bk:'x'});B.cyl(0x2a2a2e,.12,.11,.03,x,y,z,{seg:6,bk:'x'});
  B.cyl(0xffcf80,.095,.095,.22,x,y+.12,z,{seg:6,bk:'g'});
  [0,1,2,3].forEach(function(i){var a=i*PI/2+PI/4;B.cyl(0x2a2a2e,.008,.008,.24,x+Math.cos(a)*.1,y+.12,z+Math.sin(a)*.1,{seg:4,bk:'x'});});
  halo(x,y+.12,z,1.6,0xffa850,.7);
}
function ribs(B,xs,z0,w,yb){xs.forEach(function(x){B.tor(0x7a746a,w/2,.07,x,yb,z0,{ry:PI/2,arc:PI,sy:.55,seg:20});
  [-1,1].forEach(function(sd){B.box(0x7a746a,.2,yb,.2,x,yb/2,z0+sd*(w/2),0);});});}
function beams(B,x0,x1,zs,y){zs.forEach(function(z){B.box(0x4a3220,x1-x0,.22,.2,(x0+x1)/2,y,z,0);B.box(0x3a2616,x1-x0,.04,.24,(x0+x1)/2,y-.12,z,0);});}
function pipeRun(B,pts,r,col){for(var i=0;i<pts.length-1;i++){var a=pts[i],b=pts[i+1];B.seg(col||0x6c5f4f,a[0],a[1],a[2],b[0],b[1],b[2],r,'x',8);if(i>0)B.sph(col||0x6c5f4f,r*1.15,r*1.15,r*1.15,a[0],a[1],a[2],{bk:'x',seg:7});}
  pts.forEach(function(p,i){if(i>0&&i<pts.length-1)return;});}
function flange(B,x,y,z,r,axis,col){B.tor(col||0x44413c,r*1.25,r*.35,x,y,z,{bk:'x',seg:10,ry:axis==='x'?PI/2:0,rx:axis==='y'?PI/2:0});}
function valve(B,x,y,z,ry){B.cyl(0x3a3a3e,.03,.03,.14,x,y+.06,z,{bk:'x',seg:6});B.tor(0xa23a2a,.08,.012,x,y+.15,z,{rx:PI/2,bk:'x',seg:10});B.box(0xa23a2a,.16,.012,.012,x,y+.15,z,ry||0,'x');B.box(0xa23a2a,.012,.012,.16,x,y+.15,z,ry||0,'x');}
function ventGrate(B,x,y,z,ry,w,h){/* גרגר אוורור: פלטה כהה, סורגים, אור מאחור */
  var f=xf(x,z,ry);B.box(0x0b0d14,w,h,.04,x,y,z,ry);
  var n=Math.round(w/.07);for(var i=0;i<=n;i++){var p=f(-w/2+i*w/n,.04);B.box(0x3a3a40,.016,h,.02,p[0],y,p[1],ry,'x');}
  [-1,1].forEach(function(sd){var p=f(0,.04);B.box(0x3a3a40,w+.1,.04,.05,p[0],y+sd*(h/2+.02),p[1],ry,'x');});
  [-1,1].forEach(function(sd){var p=f(sd*(w/2+.02),.04);B.box(0x3a3a40,.04,h+.1,.05,p[0],y,p[1],ry,'x');});
  var p0=f(0,.015);B.box(0x1a2440,w*.94,h*.9,.005,p0[0],y,p0[1],ry,'g');
}
function barredWindow(B,x,y,z,ry,w,h){/* חלון קטן עם סורגים, מבט לילה */
  var f=xf(x,z,ry);B.box(0x0b1124,w,h,.05,x,y,z,ry,'g');
  var p=f(0,.03);B.box(0x1a2a52,w*.9,h*.45,.01,p[0],y-h*.2,p[1],ry,'g');
  [[-w*.2,h*.3],[w*.28,h*.25],[w*.05,h*.1]].forEach(function(s){var q=f(s[0],.035);B.sph(0xfff0c0,.012,.012,.006,q[0],y+s[1],q[1],{bk:'g',seg:5});});
  var m=f(w*.25,.036);B.sph(0xf4eed0,.045,.045,.008,m[0],y+h*.28,m[1],{bk:'g',seg:8,ry:ry});
  for(var i=0;i<=4;i++){var q2=f(-w/2+i*w/4,.05);B.box(0x2a2a30,.02,h,.03,q2[0],y,q2[1],ry,'x');}
  [-1,1].forEach(function(sd){var q3=f(0,.045);B.box(0x3a3a40,w+.12,.05,.08,q3[0],y+sd*(h/2+.03),q3[1],ry,'x');});
  var q4=f(0,.05);B.box(0x2a2a30,w,.02,.03,q4[0],y,q4[1],ry,'x');
}
function puddle(B,x,z,rx,rz,col){B.sph(col||0x1a2230,rx,.004,rz,x,.006,z,{bk:'p',seg:14});}
function webs(B,list){list.forEach(function(w){B.web(w[0],w[1],w[2],w[3],w[4],w[5]||0);});}
function webCorners(B,x0,x1,z0,z1){
  var yt=3.18,s=.7+R()*.4;
  B.web(x0+.02,yt,z0+.02,s,PI/2,PI/2);B.web(x1-.02,yt,z0+.02,s,-PI/2,PI/2*0+0);
  B.web(x0+.02,yt,z1-.02,s,PI/2,PI/2*0);B.web(x1-.02,yt,z1-.02,s,-PI/2,PI/2);
}
function dustPoints(){var n=520,pos=new Float32Array(n*3),pr=lcg(77);for(var i=0;i<n;i++){pos[i*3]=-13.5+pr()*27;pos[i*3+1]=FY+.3+pr()*2.7;pos[i*3+2]=18.4+pr()*19;}
  var g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(pos,3));var p=new T.Points(g,new T.PointsMaterial({map:dotTex(),size:.05,transparent:true,opacity:.5,depthWrite:false,color:0xffe8c0,sizeAttenuation:true}));p.frustumCulled=false;scene.add(p);
  var base=pos.slice();anims.push(function(t){var a=g.attributes.position.array;for(var i=0;i<n;i+=1){a[i*3]=base[i*3]+Math.sin(t*.2+i)*.25;a[i*3+1]=base[i*3+1]+Math.sin(t*.3+i*1.7)*.12;a[i*3+2]=base[i*3+2]+Math.cos(t*.17+i*.7)*.25;}g.attributes.position.needsUpdate=true;});}
var CAT_ANIMS=[];
function mouseRun(x0,z0,x1,z1,ph,msgs){/* עכברוש/עכבר רץ בין שתי נקודות */
  var a=C.animal('mouse');a.g.scale.set(1.5,1.5,1.5);scene.add(a.g);
  var h=hit(x0,.15,z0,.45,msgs);
  anims.push(function(t){var k=(t*.28+ph)%2,u=k<1?k:2-k;var x=x0+(x1-x0)*u,z=z0+(z1-z0)*u,dir=k<1?1:-1;
    a.g.position.set(x,FY+.002+Math.abs(Math.sin(t*14))*.01,z);a.g.rotation.y=Math.atan2((x1-x0)*dir,(z1-z0)*dir);h.position.set(x,FY+.15,z);});
}
function putCat(x,y,z,ry,sc,msgs){var a=C.animal('cat');scene.add(a.g);a.g.position.set(x,FY+y,z);a.g.rotation.y=ry;a.g.scale.set(sc,sc,sc);
  anims.push(function(t){if(a.tail)a.tail.rotation.y=Math.sin(t*1.5)*.5;});hit(x,y+.25,z,.5,msgs);return a;}

/* ================= הגדרת חדרים ================= */
var NAMES={hall:'מסדרון הקטקומבות',cellar:'יקב היין',boiler:'חדר הדוודים',storage:'מחסן חנוכה',laundry:'חדר הכביסה',vault:'הכספת העתיקה',secret:'המעבר הסודי'};
var EMO={hall:'🕯️',cellar:'🍷',boiler:'🔥',storage:'🕎',laundry:'🧺',vault:'🔐',secret:'🗝️'};
var DEF={
 hall:{id:'basement_hall',b:[-13.75,13.75,18.25,21.25],spawn:[-8.6,19.5,PI]},
 cellar:{id:'b_cellar',b:[-13.75,-5.25,21.75,29.75],spawn:[-9.7,22.9,PI]},
 boiler:{id:'b_boiler',b:[-4.75,4.75,21.75,29.75],spawn:[0,22.9,PI]},
 storage:{id:'b_storage',b:[5.25,13.75,21.75,29.75],spawn:[9.7,22.9,PI]},
 laundry:{id:'b_laundry',b:[-13.75,-5.25,30.25,37.75],spawn:[-9.7,31.4,PI]},
 vault:{id:'b_vault',b:[-4.75,4.75,30.25,37.75],spawn:[0,31.4,PI]},
 secret:{id:'b_secret',b:[5.25,13.75,30.25,37.75],spawn:[6.6,34,-PI/2]}
};
var RM={};
Object.keys(DEF).forEach(function(k){RM[k]={A:new Atlas(1024,(k==='hall'||k==='storage')?1024:512),B:null};RM[k].B=new Builder(RM[k].A);});
function secretOpen(){var m=C.me;return !!(m&&m.inv&&m.inv.bsafe);}
Object.keys(DEF).forEach(function(k){var d=DEF[k];d.cx=(d.b[0]+d.b[1])/2;d.cz=(d.b[2]+d.b[3])/2;
  var def={id:d.id,name:NAMES[k],emoji:EMO[k],floor:-1,y:FY,b:d.b,spawn:d.spawn,cx:d.cx,cz:d.cz};
  if(k==='secret')def.gate=function(){return secretOpen()?{ok:true,why:'המעבר נפתח'}:{ok:false,why:'דלת סודית. קודם פותרים את הכספת'};};
  C.addRoom(def);});

/* ================= קירות ================= */
wallLine(-14,18,14,18,MAT.stone,[-8.6,8.6]);
wallLine(-14,21.5,14,21.5,MAT.stone,[-9.7,0,9.7]);
wallLine(-14,30,14,30,MAT.stoneW,[-9.7,0]);
wallLine(-14,38,14,38,MAT.stoneD,[]);
wallLine(-14,18,-14,38,MAT.stone,[]);
wallLine(14,18,14,38,MAT.stone,[]);
wallLine(-5,21.5,-5,38,MAT.brick,[26,34]);
wallLine(5,21.5,5,38,MAT.brick,[26,34]);
floorPlane(-14,14,18,21.5,floorTex('flag'),2,0xd8d0c4);
floorPlane(-14,-5,21.5,30,floorTex('flag'),2,0xb8a890);
floorPlane(-5,5,21.5,30,floorTex('concrete'),2.4,0xd0c8c0);
floorPlane(5,14,21.5,30,floorTex('planks'),2,0xe0d0c0);
floorPlane(-14,-5,30,38,floorTex('checker'),1.6,0xc8c8c0);
floorPlane(-5,5,30,38,floorTex('marble'),1.6,0xb8b8b8);
floorPlane(5,14,30,38,floorTex('earth'),2,0xc0b0a0);

/* ================= דלתות ================= */
/* ax='x': קיר לאורך x (A צפונה, B דרומה). ax='z': קיר לאורך z (A מערבה, B מזרחה). הכיתוב בצד A הוא שם חדר B וההפך */
function door(x,z,ax,kA,kB,secretFlag){
  var bA=RM[kA].B,bB=RM[kB].B,aA=RM[kA].A,aB=RM[kB].A,idA=DEF[kA].id,idB=DEF[kB].id;
  var rY=ax==='x'?0:PI/2;
  [[bA,aA,-1,kB],[bB,aB,1,kA]].forEach(function(s){var B=s[0],A=s[1],sd=s[2],dest=s[3];
    var off=sd*.128,p=ax==='x'?[x,z+off]:[x+off,z],ry=ax==='x'?(sd<0?PI:0):(sd<0?-PI/2:PI/2);
    if(!secretFlag){var rc=A.label(300,90,EMO[dest]+' '+NAMES[dest],'#1b130c','#f3dfae','#b88a3a');B.tq(rc,1.15,.345,p[0],2.82,p[1],ry);}
    var q=ax==='x'?[x,z+sd*.126]:[x+sd*.126,z];
    B.tor(0x8d867a,.7,.055,q[0],1.75,q[1],{ry:rY,arc:PI,seg:18,bk:'m'});
    [-1,1].forEach(function(j){var pp=ax==='x'?[x+j*.7,z]:[x,z+j*.7];B.box(0x8d867a,ax==='x'?.14:.3,1.75,ax==='x'?.3:.14,pp[0],.875,pp[1],0);});
  });
  var mz=ax==='x'?[x-.72,1.68,z-.15]:[x-.15,1.68,z+.72];
  RM[kA].B.box(0xd9a441,.045,.2,.035,mz[0],mz[1],mz[2],ax==='x'?0:PI/2,'x',0,.25);
  if(!secretFlag){
    var ox=ax==='x'?[x,z-.85,x,z+.85]:[x-.85,z,x+.85,z];
    var h1=ihit('goto',ox[0],1.2,ox[1],.6);h1.userData.room=idB;var h2=ihit('goto',ox[2],1.2,ox[3],.6);h2.userData.room=idA;
  }
}
/* מעברי הליכה */
function conn(room,x,z,ax){C.addConn({room:room,rect:ax==='x'?[x-.6,x+.6,z-.45,z+.45]:[x-.45,x+.45,z-.6,z+.6]});}
conn('b_cellar',-9.7,21.5,'x');conn('b_boiler',0,21.5,'x');conn('b_storage',9.7,21.5,'x');
conn('b_boiler',-5,26,'z');conn('b_boiler',5,26,'z');/* המעבר בין המחסן לדוד ננעל לפי הדוד (NEED גבוה יותר), אחרת עוקפים אותו דרך המחסן */conn('b_laundry',-9.7,30,'x');conn('b_vault',0,30,'x');conn('b_vault',-5,34,'z');conn('b_secret',5,34,'z');
/* דלתות עם שלט: שלוש מהמסדרון עם C.doorway, השאר מותאמות */
inY(function(){
  C.doorway(-9.7,21.5,PI,{front:'🍷 יקב היין',back:'⬅ המסדרון',frontRoom:'b_cellar',backRoom:'basement_hall'});
  C.doorway(0,21.5,PI,{front:'🔥 חדר הדוודים',back:'⬅ המסדרון',frontRoom:'b_boiler',backRoom:'basement_hall'});
  C.doorway(9.7,21.5,PI,{front:'🕎 מחסן חנוכה',back:'⬅ המסדרון',frontRoom:'b_storage',backRoom:'basement_hall'});
});
door(-5,26,'z','cellar','boiler');door(5,26,'z','boiler','storage');door(-9.7,30,'x','cellar','laundry');door(0,30,'x','boiler','vault');door(-5,34,'z','laundry','vault');
door(5,34,'z','vault','secret',true);

/* ================= מסדרון הקטקומבות ================= */
(function(){
  var B=RM.hall.B,A=RM.hall.A;
  /* מפת המרתף */
  var lMap=A.add(512,320,function(c,W,H){
    c.fillStyle='#d8c79a';c.fillRect(0,0,W,H);grain(c,W,H,1500,.12,R);c.strokeStyle='#6b4a22';c.lineWidth=6;c.strokeRect(4,4,W-8,H-8);
    c.fillStyle='#4a2e12';c.font='bold 30px Arial, sans-serif';c.textAlign='center';c.direction='rtl';c.fillText('מפת המרתף',W/2,34);
    var X=function(x){return 24+(x+14)/28*(W-48);},Z=function(z){return 50+(z-18)/20*(H-70);};
    Object.keys(DEF).forEach(function(k){var d=DEF[k],b=d.b;c.fillStyle=k==='secret'?'rgba(120,100,70,.4)':'rgba(180,140,80,.55)';c.fillRect(X(b[0]),Z(b[2]),X(b[1])-X(b[0]),Z(b[3])-Z(b[2]));c.strokeStyle='#4a2e12';c.lineWidth=2;c.strokeRect(X(b[0]),Z(b[2]),X(b[1])-X(b[0]),Z(b[3])-Z(b[2]));
      c.fillStyle='#3a2410';c.font='bold '+(k==='hall'?19:17)+'px Arial, sans-serif';c.fillText(k==='secret'?'? ? ?':NAMES[k],X(d.cx),Z(d.cz)+(k==='hall'?7:6));});
    [-8.6,8.6].forEach(function(sx){c.fillStyle='#2a4a8a';c.beginPath();c.moveTo(X(sx),Z(18)-6);c.lineTo(X(sx)-8,Z(18)-20);c.lineTo(X(sx)+8,Z(18)-20);c.fill();});
    c.fillStyle='#b02020';c.beginPath();c.arc(X(-8.6),Z(19.75),6,0,6.3);c.fill();c.fillStyle='#4a2e12';c.font='14px Arial';c.fillText('אתם כאן (בכניסה)',X(-8.6)+0,Z(19.75)-9);
  });
  var lA=A.label(330,100,'⬆ מדרגות לארכיון','#18283d','#c8e4ff','#6a8fb8'),lG=A.label(330,100,'⬆ מדרגות למוסך 🔒','#2a2a2a','#e0d4b0','#8a8a8a');
  var lWarn=A.label(240,150,'זהירות\nרצפה רטובה','#d8b020','#1a1a1a','#1a1a1a'),lBoard=A.label(300,200,'ועד המרתף:\nנא להחזיר את הסולם!\nחתום: החתול','#3a2a1a','#ead7a8','#7a5a2a');
  var lTin=A.label(120,90,'נרות\nמחזור 1998','#7a1f1f','#ffe0b0','#d8a050'),lTin2=A.label(120,90,'שמן זית\nכשר','#3f5a2a','#f4f0c0','#d8d890');
  B.tq(lMap,1.5,.94,0,1.65,18.14,0);B.box(0x4a3018,1.58,1.02,.03,0,1.65,18.12,0);
  B.tq(lA,1.2,.36,-8.6,2.84,18.145,0);B.tq(lG,1.2,.36,8.6,2.84,18.145,0);
  B.tq(lWarn,.5,.31,-3.0,.2,20.2,.3);B.box(0x8a7a20,.5,.03,.3,-3.0,.015,20.2,.3);
  B.tq(lBoard,.7,.47,-2.1,1.5,18.14,0);B.box(0x4a3018,.76,.53,.03,-2.1,1.5,18.12,0);
  /* עמוד ארכים וקורות */
  ribs(B,[-10,-4.85,4.85,10],19.75,3.0,2.35);
  [[-12.3,2.5],[-7.4,2.55],[-2.4,2.5],[2.4,2.5],[7.4,2.55],[12.3,2.5]].forEach(function(l){lantern(B,l[0],l[1],19.75,.35);});
  plight(0xffb060,1.15,0,2.4,19.75,16);
  /* צינורות לאורך הקיר הדרומי */
  var pz=21.22;pipeRun(B,[[-13.8,2.75,pz],[13.8,2.75,pz]],.045,0x6a5a48);pipeRun(B,[[-13.8,2.48,pz],[-3,2.48,pz],[-3,2.48,pz-.3],[-3,2.1,pz-.3]],.032,0x4d5a58);
  for(var fx=-12;fx<=12;fx+=3.2)flange(B,fx,2.75,pz,.045,'x');
  valve(B,-3,1.95,pz-.3,0);B.sph(0x9b8a4a,.05,.05,.05,-3,2.0,pz-.3,{bk:'x'});
  puddle(B,-3,pz-.8,.5,.34);puddle(B,6.5,19.4,.42,.3);puddle(B,10.2,20.9,.35,.22);puddle(B,-7.6,19.0,.3,.2);
  B.sph(0x3a6a8a,.012,.02,.012,-3,1.7,pz-.3,{bk:'g',seg:5});
  /* ניקוז ברצפה */
  B.cyl(0x15161a,.22,.22,.01,6.5,.01,19.4,{seg:14});for(var i=-2;i<=2;i++)B.box(0x44464a,.02,.012,.38,6.5+i*.07,.018,19.4,0,'x');
  /* ארגזים, חבית עם צמח, כד אמפורה */
  crate(B,-12.9,0,18.75,.62,.5,.55,.1);crate(B,-12.2,0,18.7,.55,.45,.5,-.2);crate(B,-12.6,.5,18.75,.5,.4,.5,.4);
  barrelUp(B,-11.2,18.72,1.0,0);B.cyl(0x3a2a14,.2,.2,.03,-11.2,.9,18.72,{seg:12});B.cyl(0x2a2014,.17,.17,.02,-11.2,.915,18.72,{seg:12,nj:1});
  /* מדף אמפורות בקיר הצפוני */
  B.box(0x8d867a,1.7,.08,.38,-5.2,1.1,18.32,0);[-1,1].forEach(function(s){B.box(0x7a746a,.1,.22,.3,-5.2+s*.7,.98,18.3,0);B.box(0x6a645a,.1,.1,.2,-5.2+s*.7,.88,18.3,0);});
  [[-5.8,.5,0x9a5a38],[-5.35,.56,0x8a4a2a],[-4.9,.45,0xa86a42],[-4.5,.52,0x7a4a30]].forEach(function(a){B.lat('amph',a[2],a[0],1.14,18.35,a[1],{seg:10});});
  candleStub(B,-4.05,1.14,18.33,.1,1);B.cyl(0x8a7a30,.05,.05,.02,-4.05,1.14,18.33,{seg:8,bk:'x'});halo(-4.05,1.35,18.4,.7,0xffa040,.6);
  B.box(0x8d867a,1.3,.08,.3,5.2,1.35,18.3,0);for(var j=0;j<6;j++)jar(B,4.7+j*.18,1.39,18.35,.065,.16,pk([0x5a7a3a,0x8a5a2a,0x7a3a3a,0xa89a40]),0x444444);
  B.box(0x5a3a22,.6,.03,.16,5.2,.95,18.28,0);
  /* עגלת יד */
  var wx=2.8,wz=18.9;B.box(0x6a5a30,.55,.22,.8,wx,.5,wz,.2,'m',0.12);B.box(0x5a4a28,.5,.06,.7,wx,.4,wz,.2);B.tor(0x3a3a3e,.19,.03,wx+.1,.2,wz+.4,{ry:.2+PI/2,bk:'x',seg:14});B.cyl(0x3a3a3e,.02,.02,.15,wx+.1,.2,wz+.4,{rz:PI/2,ry:.2,bk:'x'});
  B.seg(0x6a4a2a,wx-.2,.55,wz-.4,wx-.35,.35,wz-1.0,.025,'m');B.seg(0x6a4a2a,wx+.2,.55,wz-.4,wx+.05,.35,wz-1.0,.025,'m');
  [[wx-.3,wz-.2],[wx+.3,wz-.2]].forEach(function(q){B.seg(0x4a3a20,q[0],.4,q[1],q[0],0,q[1],.02,'m');});
  /* קולב ומעילים */
  B.box(0x4a3018,1.3,.12,.06,5.4,1.75,18.16,0);for(var k=0;k<4;k++){var hx=4.9+k*.33;B.cyl(0x2a2a2e,.015,.015,.08,hx,1.7,18.2,{rx:PI/2,bk:'x',seg:5});}
  B.sph(0x3a4a5a,.17,.42,.1,5.23,1.4,18.25,{seg:9});B.sph(0x5a3a2a,.16,.4,.1,5.56,1.38,18.25,{seg:9});B.sph(0x2a3a2a,.15,.12,.15,5.89,1.62,18.25,{seg:8});
  /* סולם נשען */
  [-1,1].forEach(function(s){B.seg(0x7a5a30,6.9+s*.22,0,19.0,6.9+s*.22,2.5,18.35,.022,'m');});for(var r2=0;r2<8;r2++){var yy=.25+r2*.3,zz=19.0-(yy/2.5)*.65;B.cyl(0x6a4a28,.014,.014,.44,6.9,yy,zz,{rz:PI/2,seg:5});}
  /* דלי ומגב */
  B.lat('bucket',0x7a8088,10.4,0,18.7,1.1,{seg:10,bk:'x'});B.seg(0x8a6a3a,10.8,0,18.5,10.65,1.5,18.3,.015,'m');B.sph(0xcfc8a8,.1,.05,.1,10.8,.04,18.5,{seg:6});
  /* ארגז עם החתול */
  crate(B,12.4,0,19.1,.9,.55,.6,.1,0x7a5a35);
  /* שולחן עם שרידי חנוכייה? שק וחלודה */
  B.sph(0x8a7a5a,.3,.28,.22,9.2,.28,18.65,{seg:8});B.sph(0x7a6a4a,.28,.24,.2,9.65,.24,18.7,{seg:8});B.cyl(0x6a5a40,.05,.05,.02,9.4,.55,18.65,{seg:6});
  /* מדפי צנצנות בין הדלתות (קיר דרומי) */
  [-4.85,4.85].forEach(function(sx,si){[.85,1.4].forEach(function(sy,li){B.box(0x6a4a2a,1.7,.05,.3,sx,sy,21.2,0);
    for(var q=0;q<8;q++){if(si===0)jar(B,sx-.74+q*.21,sy+.025,21.2,.06,.14+.04*(q%3),pk([0x5a7a3a,0x8a5a2a,0xa07030,0x7a3a3a,0x9a9a50]),0x333333);else {B.box(pk([0x5a3a22,0x3a4a5a,0x6a2a2a,0x2a4a3a]),.12,.22+.05*(q%3),.2,sx-.74+q*.21,sy+.15,21.2,0);}}});});
  B.tq(lTin,.3,.22,4.85,.85+.12,21.0,PI);B.tq(lTin2,.3,.22,-4.85,1.4+.15,21.04,PI);
  /* חלון ופתח אוורור */
  barredWindow(B,-13.88,2.35,19.75,PI/2,.7,.4);barredWindow(B,13.88,2.35,19.75,-PI/2,.7,.4);ventGrate(B,3.0,2.45,18.14,0,.8,.38);
  webs(B,[[-13.85,3.15,18.3,.8,PI/2],[13.85,3.15,18.3,.8,-PI/2],[-13.85,3.15,21.2,.8,PI/2],[13.85,3.15,21.2,.8,-PI/2]]);
  [-10,-4.85,4.85,10].forEach(function(x){B.web(x+.1,3.1,18.3,.6,0,0);B.web(x-.1,3.1,21.2,.6,PI,0);});
  webCorners(B,-13.8,13.8,18.2,21.3);
  /* צמח בחבית וחיות */
  inY(function(){var pl=C.plant(-11.2,18.72,1.0);pl.position.y+=.9;});
  putCat(12.4,.55,19.1,-2.4,1.2,['החתול של המרתף 🐈 ישן על הארגז. הוא אחראי על האבטחה, ולכן ישן כל היום.','הוא מזיז את הזנב בשינה. כנראה חולם על לביבות.','על הצווארון: "שמי שמן. אני לא קשור לפך." 🛢️']);
  mouseRun(-3.2,18.5,-8,18.55,0,['עכבר! 🐭 הוא נושא פירור של סופגנייה. כנראה גנב אותו מהמטבח.','"פיפ!" הוא אומר, ונעלם מאחורי החבית.']);
  mouseRun(6,21.1,12,21.05,.8,['עכבר שני 🐭 רץ לאורך הצינור. הוא מתאמן לריצת 100 המטר של הגמר.']);
  /* לחיצים */
  hit(0,1.65,18.5,.75,['מפת המרתף 🗺️: יש כאן שבעה חדרים, אבל על המפה רק שישה מופיעים בבירור. השביעי מסומן בשלוש סימני שאלה.','מישהו שרבט על המפה: "אל תסמכו על המפה הזאת. היא משנת 1987." 🤷','הידעת? בחנוכה מדליקים נרות ביום הראשון אחרי שקיעה, ובשאר הימים בערך באותה השעה.']);
  hit(-5.2,1.35,18.6,.55,['אמפורות עתיקות 🏺: שברי כד שמן מהתקופה החשמונאית נמצאו בחפירות בארץ ישראל.','כד שמן כזה יכול להכיל כמה ליטרים. לפך השמן של הנס היה גודל קטן בהרבה.','הידעת? בתקופת בית שני השתמשו בשמן זית זך בעיקר לבית המקדש.']);
  hit(2.8,.5,18.9,.6,['עגלת יד חלודה. אולי נשאו בה פעם סופגניות לחגיגה גדולה. כנראה לא.','בתוך העגלה: כפפה אחת, מגן אחד, וכפית. סט שלם של "כמעט שימושי".']);
  hit(5.4,1.4,18.6,.65,['המעילים תלויים בשקט. בכיס אחד פתק: "לא לשכוח לכבות את הדוד". הדוד בחדר הסמוך.','כובע ישן על הקולב. שייך למי? כנראה למתייוון, אבל הוא ממש לא מודה.']);
  hit(6.9,1.2,18.7,.7,['סולם עץ. יש בו רק שמונה שלבים. מי שמדליק חנוכייה בגובה צריך אחד תשיעי, לשמש.','הסולם נשען על הקיר כבר שנים. לא ברור אם הוא תומך בקיר או להפך.']);
  hit(-4.85,1.2,21.0,.8,['צנצנות במדף: מלפפונים חמוצים ממועד לא ידוע. הפצצה הביולוגית של המרתף 🥒','מעדן של פעם: ריבת חלב בצנצנת עם תווית "אל תיגעו". נגענו. הצטערנו.']);
  hit(4.85,1.1,21.0,.8,['ספרים ישנים: "איך לבשל לביבות ב-30 שיטות", ועוד "מדריך לעכברים ללא פחד". 📚','בתוך ספר אחד פתק: "הלביבה היא טיגון, לא קריאה." כנראה מסתרית.']);
  hit(-3,1.7,20.9,.6,['טפטוף מהצינור... טיפ, טיפ. יש שלולית חדשה כל שעה 💧','מישהו תלה שלט: "הצינור לא נוזל. הוא מתפעל בשקט."']);
  hit(10.4,.8,18.7,.6,['דלי ומגב 🧹. לפי הצוות, המגב נשאר כאן מאז שהמתייוון נכנס. הוא לא מנקה, הוא רק משאיר לכלוך.']);
  hit(-12.6,.7,18.8,.7,['ארגזי עץ ישנים. על אחד חרוט: "חנוכייה, לא לגעת". בפנים: נברשת קטנה. יש שם בלבול.','על ארגז אחר: "מגש סופגניות (מחזור 2019)". ריק מכל תוכן, ומלא נוסטלגיה.']);
  hit(-11.2,1.1,18.8,.55,['צמחים בכל מקום, אפילו בחבית. הצמח צמח בלי שמש, שזה אומר משהו על הפרנסה שלכם.','בחבית היה פעם יין. עכשיו יש בה אדמה, ומי יודע, אולי תפוחי אדמה.']);
})();


/* ================= יקב היין ================= */
function wineRack(B,x,z,ry,w,h,cols,rows){
  var f=xf(x,z,ry),wd=0x4e341c;
  for(var i=0;i<=cols;i++){var p=f(-w/2+i*w/cols,.18);B.box(wd,.04,h,.36,p[0],h/2,p[1],ry);}
  for(var j=0;j<=rows;j++){var p2=f(0,.18);B.box(wd,w,.04,.36,p2[0],j*h/rows,p2[1],ry);}
  var cw=w/cols,rh=h/rows,cols2=[0x1e3a24,0x2c4a2c,0x3a2a1a,0x4a2020,0x1a2a1a];
  for(var a=0;a<cols;a++)for(var b=0;b<rows;b++){if(R()<.1)continue;var q=f(-w/2+(a+.5)*cw,.18);bottle(B,q[0],b*rh+rh*.5,q[1],pk(cols2),ry,true);}
}
(function(){
  var B=RM.cellar.B,A=RM.cellar.A;
  var lMenu=A.add(400,280,function(c,W,H){c.fillStyle='#1d241f';c.fillRect(0,0,W,H);c.strokeStyle='#7a5a2a';c.lineWidth=10;c.strokeRect(5,5,W-10,H-10);
    c.fillStyle='rgba(255,255,255,.07)';for(var i=0;i<30;i++)c.fillRect(Math.random()*W,Math.random()*H,60,2);
    c.fillStyle='#f2efe0';c.font='bold 34px Arial';c.textAlign='center';c.direction='rtl';c.fillText('מחירון היקב',W/2,52);c.font='22px Arial';
    [['כוס קידוש','18'],['מיץ ענבים','8'],['סודה','4'],['יין שנת הנס','יקר'],['השתיקה','חינם']].forEach(function(l,i){c.textAlign='right';c.fillText(l[0],W-50,104+i*40);c.textAlign='left';c.fillText(l[1],50,104+i*40);c.fillStyle='rgba(240,240,220,.4)';c.fillRect(110,98+i*40,W-210,1);c.fillStyle='#f2efe0';});});
  var wl=[['יין שנת 1948','#7a1a1a'],['ענבי הגליל','#2a4a2a'],['קידוש\nמהדרין','#1a2a5a'],['שנת\nהנס','#5a3a10']].map(function(t){return A.label(100,140,t[0],t[1],'#f2e6c0','#d8b050');});
  var lTag=A.label(180,60,'לא לשתות!','#8a1a1a','#fff','#fff'),lBar=A.label(230,90,'חבית מס\' 7\nריקה','#4a3018','#e8d8a8','#a88848'),lShelf=A.label(160,80,'קופסאות\nתבלינים','#5a3a22','#f0e0b0','#c8a050');
  /* קורות ותאורה */
  beams(B,-13.88,-5.12,[23,25.6,28.2],3.05);
  [[-9.4,2.45,25.6]].forEach(function(l){lantern(B,l[0],l[1],l[2],.5);});
  plight(0xffb86a,1.2,-9.4,2.45,25.6,13);
  /* מעמדי יין */
  wineRack(B,-13.88,23.6,PI/2,2.4,2.1,7,7);wineRack(B,-13.88,28.4,PI/2,2.4,2.1,7,7);wineRack(B,-5.12,28.55,-PI/2,2.2,2.0,6,6);
  for(var k=0;k<4;k++){var zr=22.9+k*.48;B.tq(wl[k],.17,.2,-13.86,2.45,zr,PI/2);} /* תוויות על מדף ליין */
  /* חבית ענקית על כן */
  B.box(0x3a2a18,.2,.28,1.4,-13.35,.14,26,0);B.box(0x3a2a18,.2,.28,1.4,-12.4,.14,26,0);
  barrelLy(B,-12.9,.74,26,1.45,'x',0x5d3b21);B.tq(lBar,.46,.18,-12.1,.78,26,PI/2,0);
  B.cyl(0x7a5a2a,.025,.025,.2,-12.12,.55,26.25,{rz:PI/2,seg:6,bk:'x'});B.sph(0x8a6a30,.04,.04,.04,-12.0,.55,26.25,{bk:'x',seg:6});
  /* פירמידת חביות בפינה NE */
  [[-8.0,22.35],[-8.0,23.0],[-8.0,23.65]].forEach(function(p){barrelLy(B,p[0],.32,p[1],1.0,'x');});[[-8.0,22.68],[-8.0,23.33]].forEach(function(p){barrelLy(B,p[0],.9,p[1],1.0,'x');});barrelLy(B,-8.0,1.48,23.0,1.0,'x');
  B.tq(lTag,.34,.11,-7.5,1.38,23.0,-PI/2*-1);
  /* חביות עומדות בדרום */
  [[-12.9,29.38],[-12.15,29.45],[-8.4,29.4],[-7.55,29.45],[-6.7,29.38]].forEach(function(p,i){barrelUp(B,p[0],p[1],1.0+.1*(i%2),R()*3);});
  crate(B,-6.1,0,28.6,.7,.5,.6,.3);crate(B,-6.1,.5,28.6,.55,.4,.5,.1);
  /* שולחן טעימות */
  var tx=-9.4,tz=25.6;B.box(0x6a4a2a,2.4,.07,.95,tx,.92,tz,0);B.box(0x7a5a34,2.3,.02,.85,tx,.965,tz,0);
  [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(q){B.cyl(0x4a3018,.05,.06,.9,tx+q[0]*1.05,.45,tz+q[1]*.4,{seg:6});});B.box(0x4a3018,2.0,.05,.06,tx,.3,tz,0);
  [[-.8,-.7,0],[.8,-.7,0],[-.8,.7,PI],[.8,.7,PI]].forEach(function(s){B.cyl(0x5a3a1c,.2,.2,.05,tx+s[0],.5,tz+s[1]*.9,{seg:10});[0,1,2].forEach(function(l){var a=l*2.09;B.cyl(0x4a3018,.02,.02,.5,tx+s[0]+Math.cos(a)*.13,.24,tz+s[1]*.9+Math.sin(a)*.13,{seg:5});});});
  bottle(B,tx-.8,.97,tz,0x2c4a2c);bottle(B,tx-.62,.97,tz+.15,0x4a2020);[ -.2,.0,.2].forEach(function(o,i){B.lat('glass',0xd8e4e8,tx+o,.97,tz-.25+i*.05,1,{seg:8});B.sph(0x8a1a2a,.027,.02,.027,tx+o,1.03,tz-.25+i*.05,{seg:6});});
  B.cyl(0xd8b050,.17,.17,.06,tx+.5,1.0,tz+.1,{seg:12});B.cyl(0xf0d880,.17,.16,.03,tx+.5,1.045,tz+.1,{seg:12});B.sph(0xd8a040,.1,.05,.15,tx+.85,1.0,tz-.1,{seg:8});
  for(var g=0;g<14;g++)B.sph(0x5a2a6a,.025,.025,.025,tx+.15+Math.cos(g*2.4)*.08,1.01+(g%4)*.02,tz-.15+Math.sin(g*2.4)*.07,{seg:5});
  B.cyl(0x8a7a30,.06,.07,.02,tx+.1,.985,tz-.2,{seg:8,bk:'x'});candleStub(B,tx+.1,.995,tz-.2,.14,1);halo(tx+.1,1.2,tz-.2,.9,0xffa040,.7);
  /* שום, נקניקים ועשבים תלויים */
  for(var s2=0;s2<7;s2++){var sx=-12.2+s2*1.0,sz=23+(s2%3)*2.6;if(s2===3)sx=-8.5;if(s2===4)sz=24.3;B.cyl(0x6a4a2a,.005,.005,.5,sx,2.8,sz,{seg:3});B.sph(s2%2?0x8a3a2a:0x6a3a1a,.05,.18,.05,sx,2.5,sz,{seg:7});}
  for(var g2=0;g2<4;g2++){var gx=-6.6-g2*1.2,gz=28.2;B.cyl(0x6a4a2a,.005,.005,.3,gx,2.95,gz,{seg:3});for(var q=0;q<5;q++)B.sph(0xe8e0d0,.05,.05,.05,gx+(q%2?.03:-.03),2.8-q*.08,gz,{seg:6});B.sph(0x6a8a3a,.06,.04,.04,gx,3.0,gz,{seg:5});}
  /* מדף אחסון ליד החלון */
  [.9,1.5].forEach(function(sy){B.box(0x5a3a22,1.9,.05,.32,-11.95,sy,21.78,0);for(var q2=0;q2<7;q2++)jar(B,-12.8+q2*.28,sy+.025,21.78,.06,.14+.05*(q2%2),pk([0x5a7a3a,0x8a5a2a,0xa07030,0x7a3a3a]),0x333333);});
  B.tq(lShelf,.4,.2,-11.95,1.2,21.7,0);B.cyl(0x4a3018,.03,.03,1.8,-12.9,.9,21.78,{seg:5});B.cyl(0x4a3018,.03,.03,1.8,-11.0,.9,21.78,{seg:5});
  /* לוח מחירון */
  B.box(0x4a3018,1.22,.9,.04,-5.14,1.75,23.4,0,'m',0);
  B.tq(lMenu,1.1,.77,-5.17,1.75,23.4,-PI/2);
  /* פרטי רצפה */
  puddle(B,-8.6,28.0,.7,.45,0x2a1a2a);puddle(B,-9.8,27.6,.3,.35,0x2a0a12);B.cyl(0x15161a,.18,.18,.01,-6.8,.01,25.0,{seg:12});
  B.sph(0x2a0a12,.3,.004,.2,-10.1,.008,24.2,{bk:'p',seg:12});
  barredWindow(B,-13.88,2.4,26,PI/2,.7,.4);ventGrate(B,-11.6,2.45,29.88,PI,.8,.36);
  webs(B,[[-13.85,3.15,21.7,.9,PI/2],[-5.15,3.15,21.7,.9,-PI/2],[-13.85,3.15,29.8,.9,PI/2],[-5.15,3.15,29.8,.9,-PI/2],[-13.85,2.2,22.2,.5,PI/2]]);
  webCorners(B,-13.8,-5.2,21.7,29.8);
  inY(function(){C.plant(-6.1,24.9,1.0);});
  mouseRun(-12.6,22.2,-10.5,22.2,.3,['עכבר שיכור? 🐭 הוא ליקק טיפת יין שנשפכה. הוא נראה יותר מרוצה מכולנו.','הוא אומר "פיפ" ונעלם מתחת לחבית. יש כאן מאות מקומות להסתתר.']);
  /* לחיצים */
  hit(-13.2,1.1,23.6,.8,['בקבוקי יין ישנים 🍷 מישהו חרט על אחד: "לגימה אחת לפני הנרות". כמעט מושלם.','"יין שנת הנס" כתוב על תווית מקומטת. אל תשאלו כמה שנים הוא מתיישן.','אבק על כל הבקבוקים. אין זכר לאצבעות, אז המתייוון לא עבר כאן. או שלבש כפפות.']);
  hit(-13.2,1.1,28.4,.8,['מעמד יין נוסף. אחד הבקבוקים מתנדנד: "אל תדחפו!" 🍾','בקבוק שנראה ריק: "שרידי יין. לא לשתות. לא לנשק. לא לדרוך."']);
  hit(-5.4,1.0,28.55,.7,['בקבוקים בפינה: סודה, מיץ, וגם יין ילדים. ילדים בחנוכה אוהבים: סביבונים וגלט, לא מרתף 🍇']);
  hit(-12.9,.75,26,.8,['חבית ענקית 🛢️ מקישים עליה והיא מהדהדת: "ריקה כמו סופגנייה בלי ריבה".','בצד החבית חרוט: "כשרה לפסח, לחנוכה, ולכל מי שמתחבא בה".']);
  hit(-8.0,.95,23.0,.9,['חביות מוערמות כמו פירמידה 🛢️ אחת לא יציבה. הצוות מבקש לא לנשוף עליה.','על החבית העליונה חרוט: "גם נר קטן מאיר חדר שלם". פתגם יפה, אבל לא רמז.']);
  hit(-9.4,1.1,25.6,1.1,['שולחן טעימות 🧀 עם גבינה, לחם, וענבים. הכול קשה כמו אבן. כנראה קישוט.','הידעת? בחנוכה נהוג לאכול מאכלים מטוגנים בשמן, כמו לביבות וסופגניות, כזכר לנס פך השמן.','על השולחן פתק: "ברוכים הבאים לטעימות. בלי רמזים, רק יין".']);
  hit(-5.3,1.75,23.4,.7,['מחירון: "כוס יין קידוש 18, מיץ ענבים 8, סודה 4, השתיקה בחינם". 📋','הידעת? בלילה הראשון של חנוכה מברכים שלוש ברכות על הנרות, ובשאר הלילות שתיים. אחת מהן, "שהחיינו", רק בלילה הראשון.']);
  hit(-12.0,1.2,22.0,.8,['מדף צנצנות ותבלינים 🧂: קינמון (לביבות), סוכר (סופגניות), ופלפל (למתייוון).','צנצנת עם פתק "לא פתוחה מאז 1999". כדאי שתישאר ככה.']);
  hit(-9.6,2.65,23.0,.9,['נקניקים תלויים 🌭 "כשרים למהדרין", ועדיין לא נוגעים בהם.','שום קלוע מתנדנד: מרחיק ערפדים ומתייוונים כאחד 🧄']);
  hit(-6.1,.6,24.9,.5,['שרך בסיר 🌿 בלי שמש. כנראה משקים אותו ביין. מעניין.']);
  hit(-13.7,2.4,26,.6,['חלון קטן עם סורגים. בחוץ לילה, ירח, ואולי גם שועל. הוא לא ממש מתעניין בכם 🌙']);
})();

/* ================= חדר הדוודים ================= */
function gaugeTex(){return C.canvasTex(128,128,function(c,w,h){c.fillStyle='#e8e0c8';c.beginPath();c.arc(64,64,60,0,6.3);c.fill();c.strokeStyle='#2a2a2a';c.lineWidth=4;c.stroke();
  c.fillStyle='#222';c.font='bold 14px Arial';c.textAlign='center';for(var i=0;i<=8;i++){var a=PI*.8+i*(PI*1.4/8);c.beginPath();c.moveTo(64+Math.cos(a)*50,64+Math.sin(a)*50);c.lineTo(64+Math.cos(a)*58,64+Math.sin(a)*58);c.stroke();if(i%2==0)c.fillText(String(i/2),64+Math.cos(a)*38,69+Math.sin(a)*38);}
  c.fillStyle='#a02020';c.fillRect(20,86,88,5);c.fillStyle='#222';c.font='bold 13px Arial';c.fillText('BAR',64,108);});}
(function(){
  var B=RM.boiler.B,A=RM.boiler.A;
  var lPanel=A.label(220,160,'סכנה!\nחשמל ⚡','#c8a010','#1a1a1a','#1a1a1a'),lWarn=A.label(260,90,'לא לגעת: חם מאוד','#a02020','#fff','#fff');
  var lV=['חם','קר','מים','קיטור'].map(function(t){return A.label(100,50,t,'#222','#ffd890','#888');});
  var lTool=A.label(280,150,'שולחן עבודה\nכל כלי חוזר למקומו','#3a3a3a','#e8e0c8','#aaa'),lCoal=A.label(180,80,'פחם','#111','#ddd','#555');
  /* בסיס הדוד */
  var bx=-3.0,bz=23.5;B.cyl(0x2a2a2e,.9,.95,.14,bx,.07,bz,{seg:16,bk:'x'});
  B.cyl(0x3f4a3f,.8,.8,1.7,bx,.99,bz,{seg:16,bk:'x'});B.sph(0x3a443a,.8,.4,.8,bx,1.84,bz,{seg:14,bk:'x'});
  [.3,.8,1.4].forEach(function(h){B.tor(0x2a2a2a,.81,.03,bx,h,bz,{rx:PI/2,bk:'x',seg:18});});
  B.cyl(0x2a2a2e,.16,.16,1.6,bx,3.0,bz,{seg:10,bk:'x'});B.tor(0x3a3a3e,.19,.03,bx,2.3,bz,{rx:PI/2,bk:'x',seg:10});B.tor(0x3a3a3e,.19,.03,bx,2.9,bz,{rx:PI/2,bk:'x',seg:10});
  var fz=bz+.8;/* חזית הדוד פונה דרומה */
  B.box(0x222226,.64,.56,.08,bx,.65,fz,0,'x');B.box(0x1a1a1c,.5,.42,.1,bx,.65,fz+.01,0,'x');B.tor(0x555558,.05,.012,bx+.2,.65,fz+.07,{bk:'x',seg:8});
  B.box(0x222226,.64,.26,.08,bx,.2,fz-.02,0,'x');B.box(0x3a2a20,.5,.1,.1,bx,.2,fz+.02,0,'x');
  B.cyl(0xc8a040,.1,.1,.02,bx-.4,1.25,fz-.02,{rx:PI/2,seg:12,bk:'x'});B.box(0x555558,.5,.08,.06,bx,1.5,fz-.02,0,'x');B.sph(0xd9a441,.04,.04,.04,bx+.2,1.5,fz+.02,{bk:'x',seg:6});
  /* צינורות מהדוד */
  pipeRun(B,[[bx,2.45,bz+.4],[bx,2.8,bz+.4],[3.0,2.8,bz+.4],[3.0,2.1,bz+.4]],.07,0x5a5048);pipeRun(B,[[bx+.5,1.65,bz-.3],[bx+.9,1.65,bz-.3],[bx+.9,2.45,bz-.3],[4.0,2.45,bz-.3],[4.0,2.45,23.0],[4.88,2.45,23.0]],.055,0x6a4a38);
  for(var i=0;i<6;i++)flange(B,-1.5+i*.9,2.8,bz+.4,.07,'x');valve(B,.5,2.85,bz+.4,0);valve(B,3.5,2.5,bz-.3,0);
  B.tq(lWarn,.5,.17,bx,1.0,bz+.82,0);
  /* פחם ודלי */
  B.box(0x4a3320,1.8,.04,.04,-3.95,.9,27.6,0);B.box(0x4a3a24,.05,.9,1.9,-4.4,.45,28.85,0);B.box(0x4a3a24,1.8,.9,.05,-3.5,.45,27.65,0);B.box(0x3a2a18,1.8,.7,.05,-3.5,.35,29.85,0);B.box(0x4a3a24,.05,.9,1.9,-2.6,.45,28.85,0);
  for(var c0=0;c0<22;c0++){B.sph(0x131315,.1+R()*.07,.08+R()*.05,.1+R()*.06,-3.9+R()*1.1,.08+R()*.28,28.2+R()*1.3,{seg:6,bk:'m'});}
  B.seg(0x5a3a22,-2.4,.1,27.9,-2.1,1.1,27.55,.02,'m');B.box(0x555558,.2,.02,.28,-2.4,.1,28.0,.2,'x');
  B.tq(lCoal,.4,.18,-3.5,.65,27.62,0);
  /* מיכל מים חמים */
  var tx=3.3,tz=22.6;B.cyl(0xa8a8a0,.52,.52,1.7,tx,.95,tz,{seg:14,bk:'s'});B.sph(0xb4b4ac,.52,.28,.52,tx,1.8,tz,{seg:12,bk:'s'});B.cyl(0x333338,.55,.58,.1,tx,.05,tz,{seg:14,bk:'x'});
  [.35,.8,1.25,1.7].forEach(function(h){B.tor(0x5a5a60,.53,.02,tx,h,tz,{rx:PI/2,bk:'x',seg:14});});B.cyl(0x2a2a2e,.06,.06,.9,tx,2.45,tz,{seg:8,bk:'x'});
  B.cyl(0xa02020,.04,.04,.4,tx+.45,.7,tz+.3,{rz:PI/2-.6,bk:'x',seg:6});B.sph(0xa02020,.05,.05,.05,tx+.62,.78,tz+.34,{bk:'x',seg:6});
  /* לוחית ברזים */
  B.box(0x3a3a3e,.1,1.0,1.8,4.82,1.35,23.4,0,'x');for(var v=0;v<4;v++){var vz=22.7+v*.5;B.cyl(0x333338,.03,.03,.3,4.68,1.6,vz,{rz:PI/2,bk:'x',seg:6});B.tor(0xa02020+v*0x2020,.07,.012,4.55,1.6,vz,{ry:PI/2,bk:'x',seg:10});B.box(0xa03030,.012,.012,.14,4.55,1.6,vz,0,'x');B.tq(lV[v],.17,.085,4.8,1.2,vz,-PI/2);}
  /* מד לחץ */
  var gt=gaugeTex(),gg=new T.Mesh(new T.CircleGeometry(.15,20),new T.MeshBasicMaterial({map:gt}));gg.position.set(bx+.45,FY+1.4,bz+.83);scene.add(gg);
  var needle=new T.Mesh(new T.BoxGeometry(.012,.12,.004),new T.MeshBasicMaterial({color:0x111111}));needle.geometry.translate(0,.05,0);needle.position.set(bx+.45,FY+1.4,bz+.835);scene.add(needle);
  anims.push(function(t){needle.rotation.z=-.4+Math.sin(t*.7)*.15+Math.sin(t*5)*.02;});
  /* אש */
  var fire=new T.Mesh(new T.PlaneGeometry(.36,.3),new T.MeshBasicMaterial({color:0xff7a20}));fire.position.set(bx,FY+.65,fz+.065);scene.add(fire);
  halo(bx,.65,fz+.3,2.0,0xff6a20,.85);plight(0xff7a30,1.5,bx,.9,fz+.5,10);
  anims.push(function(t){var q=.8+.2*Math.sin(t*13)+.1*Math.sin(t*29);fire.scale.set(1,q,1);fire.material.color.setRGB(1,.35+.15*q,.08);});
  /* שולחן עבודה ולוח כלים */
  var wx=3.0,wz=29.35;B.box(0x6a4a2a,2.4,.08,.8,wx,.92,wz,0);B.box(0x4a3018,2.3,.06,.7,wx,.5,wz,0);[[-1.1,-.33],[1.1,-.33],[-1.1,.33],[1.1,.33]].forEach(function(q){B.box(0x4a3018,.08,.9,.08,wx+q[0],.46,wz+q[1],0);});
  B.box(0x6a5a3a,2.4,1.1,.04,wx,1.65,29.84,0);B.tq(lTool,.8,.42,wx+.7,2.02,29.81,PI);
  for(var t2=0;t2<6;t2++){var tx2=wx-1.0+t2*.28;B.box(0x2a2a2e,.04,.3+.05*(t2%3),.02,tx2,1.5,29.8,0,'x');B.box(0x6a4a2a,.05,.12,.03,tx2,1.3,29.8,0);}
  B.cyl(0x3a3a3e,.04,.04,.28,wx-.3,1.0,29.1,{rz:PI/2,ry:.4,bk:'x',seg:6});B.box(0x2a4a5a,.4,.1,.2,wx+.4,1.0,29.2,0.2);B.cyl(0x7a2a2a,.06,.06,.1,wx-.9,1.02,29.1,{seg:8});B.box(0x555558,.14,.18,.1,wx+1.0,1.06,29.5,0,'x');
  B.box(0x2a2a2e,.2,.16,.12,wx-.7,1.04,29.55,0,'x');B.cyl(0x555558,.01,.01,.2,wx-.7,1.2,29.55,{seg:4,bk:'x'});
  B.box(0x8a2a2a,.5,.3,.3,1.5,.15,29.55,0.1);B.lat('bucket',0x5a6a70,.75,0,29.45,1.0,{bk:'x'});
  /* מגב על הקיר */
  /* רדיאטור */
  for(var rd=0;rd<10;rd++)B.cyl(0x3a3a3e,.045,.045,.7,-1.55+rd*.1,.55,29.78,{seg:8,bk:'x'});B.box(0x3a3a3e,1.05,.06,.1,-1.1,.9,29.78,0,'x');B.box(0x3a3a3e,1.05,.06,.1,-1.1,.2,29.78,0,'x');
  /* לוח חשמל */
  B.box(0x3a4a50,.7,.9,.15,-4.8,1.7,22.9,0,'x');B.box(0x1a1a1c,.58,.78,.02,-4.72,1.7,22.9,0,'x');for(var fz2=0;fz2<4;fz2++)B.box(pk([0xa02020,0xc8a010,0x2a7a2a]),.04,.1,.03,-4.69,1.95-fz2*.2,22.7+fz2*.07*0+((fz2%2)*.2),0);
  B.tq(lPanel,.44,.3,-4.865,1.25,22.9,PI/2);B.seg(0x111111,-4.75,2.1,22.9,-4.6,3.0,22.9,.015,'x',4);
  /* צינורות תקרה */
  /* הצינורות לא חוצים את שלט הדלת (x∈±.9, y 2.6-3.0) */pipeRun(B,[[-4.85,2.95,22.3],[-1.05,2.95,22.3]],.05,0x6a5a48);pipeRun(B,[[1.05,2.95,22.3],[4.85,2.95,22.3]],.05,0x6a5a48);pipeRun(B,[[-4.85,2.7,22.6],[-0.95,2.7,22.6],[-0.95,2.7,28],[4.85,2.7,28]],.04,0x4d5a58);
  for(var f3=-4;f3<=4;f3+=1.8)flange(B,f3,2.95,22.3,.05,'x');
  B.box(0x6a6e72,.5,.42,1.8,-1.4,2.95,26.8,0,'x');
  ventGrate(B,-2.4,2.45,21.62,0,.8,.36);
  webs(B,[[-4.85,3.15,21.7,.9,PI/2],[4.85,3.15,21.7,.9,-PI/2],[-4.85,3.15,29.8,.9,PI/2],[4.85,3.15,29.8,.9,-PI/2],[-4.2,3.1,21.65,.6,0]]);
  webCorners(B,-4.85,4.85,21.7,29.8);
  puddle(B,2.0,25.3,.6,.4);puddle(B,-.8,23.0,.3,.2);B.cyl(0x15161a,.2,.2,.01,0,.01,26,{seg:12});for(var di=-2;di<=2;di++)B.box(0x444448,.02,.012,.34,di*.07,.018,26,0,'x');
  /* שטיח ושמיכה לכלב */
  B.cyl(0x6a3a2a,.6,.6,.03,-1.5,.015,24.7,{seg:16});B.cyl(0xc8a060,.45,.45,.032,-1.5,.017,24.7,{seg:16});
  /* צמח על השולחן */
  inY(function(){var pl=C.plant(wx-.6,29.45,.5);pl.position.y+=.95;});
  /* עשן וקיטור */
  var puffs=[];for(var q=0;q<5;q++){var sp=new T.Sprite(new T.SpriteMaterial({map:GLOW,color:0xdddddd,transparent:true,opacity:.0,depthWrite:false}));sp.position.set(.5,FY+2.85,22.9);scene.add(sp);puffs.push(sp);}
  anims.push(function(t){puffs.forEach(function(p,i){var k=((t*.25+i*.2)%1);p.position.set(.5+Math.sin(k*6+i)*.1,FY+2.85-k*.1,23.0+k*.6);p.position.y=FY+2.8+k*.35;p.scale.set(.3+k*.7,.3+k*.7,1);p.material.opacity=.35*(1-k);});});
  /* כלב */
  var dg=C.animal('dog');dg.g.position.set(-1.5,FY+.03,24.7);dg.g.rotation.y=.8;dg.g.scale.set(1.3,1.3,1.3);
  anims.push(function(t){dg.g.scale.y=1.3*(1+.02*Math.sin(t*1.6));});
  /* מפתח: לוח כלים (לא כאן) — המפתח בחדר הכביסה */
  /* לחיצים */
  hit(bx,.65,bz+1.0,.7,['הדוד בוער 🔥 החום עולה עד לסלון, בלי לראות. ככה עושים נס: בשקט ומאחורי הקלעים.','בדוד יש פתח קטן. מישהו כתב עליו: "לא להכניס יד, גם לא של מתייוון".','הידעת? בימי המקדש השתמשו בשמן זית זך לנרות המנורה. המנורה נשארה דולקת כדי להאיר, לא כדי לחמם.']);
  hit(bx+.45,1.4,bz+.9,.35,['מד הלחץ מצביע על "אל תיגעו". 🌡️ מישהו הדביק פתק: "מקווה שזה בסדר".','לחץ נורמלי הוא 1.5 אטמוספירות. פה זה 1.5 אטמוספירות וחצי חשש.']);
  hit(tx,1.1,tz+.2,.8,['מיכל מים חמים 🚿: בדיוק מה שצריך אחרי חיפוש ארוך במרתף.','על המיכל: "מים לכביסה בלבד, לא לתה". מישהו שתה תה. עכשיו הוא חולה.']);
  hit(wx,1.2,29.3,1.1,['שולחן עבודה 🔧: פטיש, מברג, ובורג אחד בודד. הבורג מחפש את האומן שלו.','מישהו חרט על השולחן: "כאן נבנו חנוכיות". ממש לא ברור, כי אין כאן אף אחת.','הידעת? בחנוכייה כשרה הנרות צריכים להיות באותו גובה ובמרווחים שווים, כדי שלא יתבלבלו בין להבות.']);
  hit(-3.5,.5,28.6,.9,['ערימת פחם ⚫: בימי החנוכה העתיקים הדליקו בשמן זית, לא בפחם. אבל לחימום המרתף זה מספיק טוב.','מישהו כתב על הערימה בפחם: "אני לא פחם, אני אפר מהעבר". דרמטי.']);
  hit(-1.1,.55,29.6,.7,['רדיאטור ישן 🧱, חם לגמרי. אפשר להניח עליו סופגנייה ולחכות. תוצאה לא מוצלחת.','מישהו תלה עליו גרב. עכשיו הגרב פופולרי.']);
  hit(-4.7,1.6,22.9,.7,['לוח חשמל: "מי הדליק את האור? מי כיבה? מי בכלל כאן?" ⚡ (אין שום קשר לחידה, רק אווירה)','סכנת חיים. מישהו הוסיף: "וגם סכנת דרמה".']);
  hit(-1.5,.3,24.7,.7,['כלב ענק ישן ליד הדוד 🐕. הוא מאוד מרוצה: חם, חשוך, ואף אחד לא שואל אותו שאלות.','הכלב מגלגל עיניים בשינה וממלמל "סופגנייה". ככה נשמע חלום טוב.']);
  hit(.9,2.7,25,.9,['צינורות על התקרה. אחד מהם מפריש קיטור, ושניים מהם ריקים. אף אחד לא יודע איזה 🛠️','הידעת? מערכות חימום מרכזי הופיעו בבתים רק במאות האחרונות, ובחנוכה של פעם סמכו על נרות וחום משפחתי.']);
  hit(2.4,1.2,29.4,.4,['גרניום קטן על שולחן העבודה 🌱. הוא חי בלי שמש. מעורר השראה.']);
})();
/* ================= מחסן חנוכה ================= */
function paintTex(kind){return function(c,w,h){
  var g=c.createLinearGradient(0,0,0,h);
  if(kind==='menorah'){g.addColorStop(0,'#10122a');g.addColorStop(1,'#2a1a10');c.fillStyle=g;c.fillRect(0,0,w,h);
    var gl=c.createRadialGradient(w/2,h*.55,5,w/2,h*.55,h*.6);gl.addColorStop(0,'rgba(255,200,90,.75)');gl.addColorStop(1,'rgba(255,200,90,0)');c.fillStyle=gl;c.fillRect(0,0,w,h);
    c.strokeStyle='#d9a441';c.lineWidth=5;c.beginPath();c.moveTo(w/2,h*.85);c.lineTo(w/2,h*.45);for(var k=1;k<=4;k++){[-1,1].forEach(function(s){c.moveTo(w/2,h*.62);c.bezierCurveTo(w/2+s*k*w*.05,h*.85-k*5,w/2+s*k*w*.09,h*.7,w/2+s*k*w*.09,h*.46);});}c.stroke();
    c.fillStyle='#ffe090';for(var j=-4;j<=4;j++){c.beginPath();c.ellipse(w/2+j*w*.09*(j?1:0),h*(j?.42:.36),3,7,0,0,6.3);c.fill();}
  }else if(kind==='castle'){g.addColorStop(0,'#2a3a6a');g.addColorStop(1,'#6a5a4a');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#4a3a2a';c.fillRect(0,h*.75,w,h);
    c.fillStyle='#3a3238';c.fillRect(w*.3,h*.35,w*.4,h*.45);[0,1,2,3].forEach(function(i){c.fillRect(w*.3+i*w*.1,h*.28,w*.06,h*.08);});c.fillRect(w*.2,h*.25,w*.08,h*.55);c.fillRect(w*.72,h*.25,w*.08,h*.55);
    c.fillStyle='#ffd88a';c.fillRect(w*.47,h*.5,w*.06,h*.1);c.beginPath();c.arc(w*.82,h*.15,12,0,6.3);c.fill();
  }else{g.addColorStop(0,'#5a4a3a');g.addColorStop(1,'#2a2018');c.fillStyle=g;c.fillRect(0,0,w,h);
    c.fillStyle='#d8b890';c.beginPath();c.ellipse(w/2,h*.38,w*.14,h*.18,0,0,6.3);c.fill();c.fillStyle='#2a2a40';c.beginPath();c.ellipse(w/2,h*.85,w*.26,h*.3,0,0,6.3);c.fill();
    c.fillStyle='#6a4a2a';c.beginPath();c.ellipse(w/2,h*.24,w*.17,h*.1,0,PI,0);c.fill();c.fillStyle='#2a1a10';c.fillRect(w/2-w*.1,h*.5,w*.2,h*.05);
  }
  c.fillStyle='rgba(0,0,0,.12)';for(var i=0;i<40;i++)c.fillRect(Math.random()*w,Math.random()*h,2,2);};}
var dreidelSpin=null;
(function(){
  var B=RM.storage.B,A=RM.storage.A;
  var lBox=['קישוטי\nחנוכה','סביבונים\nישנים','גלט\nשוקולד','נרות\nצבעוניים','לביבות?\nלא כאן','שמן זית\nבמבצע','חנוכיות\nשבורות','מתנות\nלא פתוחות'].map(function(t,i){return A.label(150,100,t,['#7a4a22','#2a4a7a','#7a6a1a','#6a2a4a','#3a5a3a','#5a5a1a','#4a4a4a','#7a1a2a'][i],'#f6ecd0','#e0c070');});
  var lRug=A.add(256,160,function(c,w,h){c.fillStyle='#7a1f26';c.fillRect(0,0,w,h);c.strokeStyle='#d8a64a';c.lineWidth=6;c.strokeRect(10,10,w-20,h-20);c.strokeStyle='#e8d8a8';c.lineWidth=2;c.strokeRect(22,22,w-44,h-44);
    c.fillStyle='#d8a64a';for(var i=0;i<5;i++){var cx=40+i*44,cy=h/2;c.beginPath();c.moveTo(cx,cy-30);c.lineTo(cx+16,cy);c.lineTo(cx,cy+30);c.lineTo(cx-16,cy);c.fill();}grain(c,w,h,600,.2,R);});
  var pn=['menorah','castle','portrait'].map(function(k){return A.add(160,200,paintTex(k));});
  var lSign=A.label(280,90,'חנוכה: שמונה ימים, תשעה קנים','#2a1d12','#f3dfae','#b88a3a'),lDre=A.label(300,100,'סביבונים (בקצב)','#1d2a3a','#e0f0ff','#6a8fb8');
  beams(B,5.12,13.88,[23.4,26.5,28.6],3.05);lantern(B,9.7,2.45,26.0,.5);plight(0xffc880,1.15,9.5,2.45,26,13);
  /* מדפים בקיר המזרחי */
  for(var u=0;u<3;u++){var uz=22.9+u*2.35,ux=13.62;
    B.box(0x4a3320,.4,2.1,.06,ux,1.05,uz-1.0,0);B.box(0x4a3320,.4,2.1,.06,ux,1.05,uz+1.0,0);B.box(0x3a2814,.04,2.1,2.1,13.85,1.05,uz,0);
    [.05,.55,1.05,1.55,2.05].forEach(function(sy,li){B.box(0x6a4a2a,.42,.04,2.06,ux,sy,uz,0);
      for(var q=0;q<3;q++){var qz=uz-.7+q*.7+(R()-.5)*.1;
        if(li===1&&u===0&&q===0){menorah(B,ux-.05,sy+.02,qz,.9,PI/2,0xc79a3b,0);}
        else if(li===2&&q===1){menorah(B,ux-.05,sy+.02,qz,.8,PI/2,0xb8b8c0,0);}
        else if(li===3&&q===0){menorah(B,ux-.05,sy+.02,qz,.75,PI/2,0x9a6a2a,0);}
        else if(li===4){dreidel(B,ux-.05,sy+.02,qz,1.2,R()*3,pk([0x2f5fa8,0xa83a2f,0x2f8a4a,0xc8a030]));dreidel(B,ux-.05,sy+.02,qz+.3,1.0,R()*3,pk([0x2f5fa8,0xa83a2f,0x2f8a4a]));}
        else if(li===0||li===2){var bi=(u*3+q+li)%8,bz2=qz;B.box(pk([0x8a6a40,0x7a5a35,0x94744a]),.34,.3,.52,ux-.02,sy+.17,bz2,0);B.tq(lBox[bi],.3,.2,ux-.225,sy+.17,bz2,-PI/2);}
        else{ var ka=(u+q)%3;if(ka===0){jar(B,ux-.05,sy+.02,qz,.09,.22,0xb0a030,0x555555);jar(B,ux-.05,sy+.02,qz+.22,.07,.18,0x8a5a2a,0x555555);}else if(ka===1){B.lat('pitcher',0xa8742a,ux-.05,sy+.02,qz,1.1,{seg:9});B.lat('bowl',0x9a8a6a,ux-.05,sy+.02,qz+.3,1,{seg:9});}else{B.cyl(0xe8dcc0,.012,.012,.18,ux-.05,sy+.12,qz,{seg:5});B.cyl(0xe8dcc0,.012,.012,.15,ux-.05,sy+.1,qz+.1,{seg:5});B.cyl(0xcc4444,.012,.012,.17,ux-.05,sy+.11,qz-.1,{seg:5});B.cyl(0x4488cc,.012,.012,.16,ux-.05,sy+.11,qz+.2,{seg:5});}}
      }});}
  /* ארון עתיק */
  B.box(0x5a3a22,1.5,2.3,.7,6.9,1.15,22.1,0);B.box(0x4a2e18,1.6,.1,.8,6.9,2.35,22.1,0);B.box(0x4a2e18,1.6,.12,.8,6.9,.06,22.1,0);
  [-1,1].forEach(function(s){B.box(0x6a4a2a,.62,2.0,.04,6.9+s*.37,1.15,22.47,0);B.box(0x4a3018,.5,.8,.02,6.9+s*.37,.8,22.5,0);B.box(0x4a3018,.5,.8,.02,6.9+s*.37,1.7,22.5,0);B.sph(0xd9a441,.04,.04,.04,6.9+s*.08,1.1,22.52,{bk:'x',seg:6});});
  /* תיבות וקרטונים */
  crate(B,11.1,0,22.3,.8,.6,.7,.1);crate(B,12.0,0,22.35,.7,.5,.6,-.2);crate(B,11.5,.6,22.3,.65,.45,.55,.3);B.tq(lBox[3],.4,.27,11.1,.28,21.94,0);
  B.box(0x5a3a22,.9,.5,.55,13.2,.25,22.4,.5);B.cyl(0x5a3a22,.28,.28,.9,13.2,.5,22.4,{rz:PI/2,ry:.5,seg:10});B.box(0x2a2a2e,.9,.06,.58,13.2,.3,22.4,.5,'x');
  /* שטיח מגולגל + שטיח רצפה */
  B.cyl(0x8a3a3a,.18,.18,1.6,5.5,.2,28.7,{rz:PI/2,ry:.5,seg:10});B.cyl(0x6a2a2a,.17,.17,1.2,5.9,.55,28.9,{rz:PI/2,ry:.2,seg:10});
  B.tq(lRug,2.8,1.9,9.4,.01,26.0,0,-PI/2);
  /* ציורים נשענים */
  [[5.5,23.4,.3],[5.5,24.3,.1],[5.4,25.0,-.15]].forEach(function(p,i){B.box(0x5a4018,.62,.82,.04,p[0]-.1,.5,p[1],PI/2+.2*i,'m',-.25);});
  B.tq(pn[0],.5,.7,5.37,.5,23.4,PI/2+.0,-.25);B.tq(pn[1],.5,.7,5.37,.5,24.4,PI/2,-.25);
  B.box(0x6a4a18,.64,.84,.04,5.145,1.5,28.2,0);B.tq(pn[2],.5,.7,5.17,1.5,28.2,PI/2);
  B.tq(lSign,1.0,.31,9.7,2.9,21.64,0);
  /* שולחן תצוגה */
  var tx=10.5,tz=28.2;B.box(0x6a4a2a,2.2,.08,1.1,tx,.82,tz,0);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(q){B.box(0x4a3018,.09,.8,.09,tx+q[0]*1.0,.4,tz+q[1]*.48,0);});
  B.box(0x7a1f26,2.0,.01,.9,tx,.87,tz,0);menorah(B,tx-.3,.87,tz,1.5,0,0xd2a043,0);B.tq(lDre,.7,.23,tx+.55,1.0,tz+.46,0,-.3);
  dreidel(B,tx+.7,.87,tz-.1,1.2,.3,0x2f5fa8);dreidel(B,tx+.5,.87,tz+.2,1.0,1.3,0xa83a2f);dreidel(B,tx+.85,.87,tz+.25,.9,2.2,0x2f8a4a);
  for(var gl=0;gl<14;gl++)B.cyl(0xd9a441,.03,.03,.008,tx-.9+gl%7*.07,.875+Math.floor(gl/7)*.012,tz+.38+Math.floor(gl/7)*.05,{seg:8,bk:'x'});
  B.lat('pitcher',0xb88a3a,tx+.1,.87,tz-.3,1.2,{seg:9,bk:'x'});
  /* שרשראות נייר */
  for(var gi=0;gi<3;gi++){var z0=22.2+gi*2.6;var cols=[0x2f5fa8,0xe8e8f0,0xd8a64a];for(var gf=0;gf<12;gf++){var u2=gf/11,xx=5.8+u2*7.4,yy=2.85-Math.sin(u2*PI)*.35;B.box(cols[gf%3],.14,.18,.01,xx,yy-.1,z0,gf*.7,'m');}}
  /* חלון, פתח אוורור */
  barredWindow(B,13.88,2.4,26.0,-PI/2,.7,.4);ventGrate(B,12.6,2.45,29.88,PI,.8,.36);
  webs(B,[[5.15,3.15,21.7,.9,-PI/2],[13.85,3.15,21.7,.9,PI/2],[5.15,3.15,29.8,.9,-PI/2],[13.85,3.15,29.8,.9,PI/2],[7.5,3.1,21.65,.7,0]]);
  webCorners(B,5.2,13.8,21.7,29.8);puddle(B,7.0,27.4,.35,.25);
  inY(function(){C.plant(13.2,28.95,.9);});
  /* סביבון ענק (מסתובב) */
  var dg=new T.Group();dg.position.set(7.4,FY,27.6);scene.add(dg);
  var dm=new T.MeshStandardMaterial({color:0x2f5fa8,roughness:.5});
  var body=new T.Mesh(new T.BoxGeometry(.6,.6,.6),dm);body.position.y=.72;dg.add(body);var tip=new T.Mesh(new T.CylinderGeometry(.01,.42,.42,4),dm);tip.position.y=.21;tip.rotation.y=PI/4;dg.add(tip);
  var hd=new T.Mesh(new T.CylinderGeometry(.04,.04,.25,8),new T.MeshStandardMaterial({color:0x9a7a3a}));hd.position.y=1.14;dg.add(hd);var kb=new T.Mesh(new T.SphereGeometry(.06,8,6),new T.MeshStandardMaterial({color:0x9a7a3a}));kb.position.y=1.28;dg.add(kb);
  ['נ','ג','ה','ש'].forEach(function(ch,i){var tex=C.canvasTex(128,128,function(c,w,h){c.fillStyle='#f4e8c0';c.fillRect(0,0,w,h);c.fillStyle='#1a2a5a';c.font='bold 100px Arial, sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(ch,w/2,h/2+6);});
    var pl=new T.Mesh(new T.PlaneGeometry(.42,.42),new T.MeshStandardMaterial({map:tex,roughness:.7}));var a=i*PI/2;pl.position.set(Math.sin(a)*.305,.72,Math.cos(a)*.305);pl.rotation.y=a;dg.add(pl);});
  var spin=0;dreidelSpin=function(){spin=14;};
  anims.push(function(t){if(spin>.01){dg.rotation.y+=spin*.016;spin*=.985;dg.rotation.z=Math.sin(t*20)*.03*Math.min(1,spin/5);}else dg.rotation.z=0;});
  /* ינשוף על הארון */
  var ow=C.animal('owl');ow.g.position.set(6.9,FY+2.4,22.1);ow.g.rotation.y=.4;ow.g.scale.set(1.5,1.5,1.5);
  /* לחיצים */
  var gh=hit(7.4,.9,27.6,.6,['הסביבון מסתובב ומסתובב 🌀 ... ונעצר על האות נ׳. "נס". כמעט הרווחתם גלט.','על ארבע הצדדים חרוטות האותיות נ׳ ג׳ ה׳ ש׳. הן ראשי תיבות של "נס גדול היה שם".','הידעת? בארץ ישראל מקובל שהאות הרביעית היא פ׳, "נס גדול היה פה". כך הסביבון מספר את הסיפור, בסדר המילים: נ, ג, ה, ש.']);
  gh.userData.spin=1;C.items['bdreidel']=function(h){dreidelSpin&&dreidelSpin();var d=C.DECOYS[h.userData.di];h.userData.n=((h.userData.n||0)+1);C.toast(d.m[(h.userData.n-1)%d.m.length]);C.sfx('chat');};gh.userData.item='bdreidel';
  hit(13.5,1.1,23.2,1.0,['חנוכיות מכל הסוגים 🕎: פליז, נחושת, כסף, אפילו אחת מלגו. לכולן תשעה קנים: שמונה לימי החג ועוד שמש.','הידעת? הנר התשיעי, השמש, משמש להדלקת האחרים, כדי שלא נשתמש באור הנרות עצמם.','סדר ההדלקה: מניחים נרות מימין לשמאל, ומדליקים מהחדש שבשמאל אל הישן שמימין.']);
  hit(13.5,1.6,25.6,1.0,['קופסאות על המדף. "קישוטי חנוכה": בפנים שרשרת נייר, שלושה כוכבים, ואבק מצטבר.','"סביבונים ישנים (יש להחזיר לאחר שימוש)". מישהו כבר לא החזיר.','"גלט - שוקולד" 🍫. המנהג הזה נפוץ מאירופה: נותנים מטבעות שוקולד ומשחקים בסביבון.']);
  hit(13.5,.6,27.9,1.0,['מנורת שמן חרס עתיקה 🪔: כך נראו נרות חנוכה בימי בית שני: קערה קטנה עם פתיל ושמן זית.','הידעת? חנוכיות כמו שאנו מכירים התפתחו עם השנים. בימי הביניים כבר מופיעות חנוכיות בבתים, לרוב ליד הדלת.']);
  hit(6.9,1.2,22.4,.9,['ארון עתיק 🚪. בפנים: חליפה אחת, מעיל פרווה, וגרב בודדה. אין מעבר ל"נרניה", ניסינו.','על דלת הארון: "אל תכניסו אצבעות". לא שאלנו מה קרה לאצבעות הקודמות.']);
  hit(6.9,2.6,22.3,.5,['ינשוף חנוכתי 🦉: "הוּ! מי כיבה את הנר?" הוא עצמו.','הוא בולש בכם בעין אחת. הינשוף הזה כבר ראה הכול, ולא מספר.']);
  hit(5.4,.7,23.9,.8,['ציור של חנוכייה דולקת 🖼️. האור נראה אמיתי, אבל זה רק צבע.','ציור טירה בלילה. רק לא ברור למי שייכת הטירה, ולמה המרתף שלה כל כך ארוך.']);
  hit(5.3,1.5,28.2,.6,['פורטרט של אדם חמור סבר: "יהודה המכבי"? לא. זה דוד של המפיק.','הידעת? יהודה המכבי הוביל את המרד נגד השלטון הסלווקי, בערך בשנות ה-160 לפני הספירה. אחרי הניצחון טיהרו את בית המקדש וחנכו את המזבח מחדש, ומכאן "חנוכה".']);
  hit(tx-.3,1.3,tz,.8,['חנוכייה ענקית על השולחן 🕎: תשעה קנים, מבריקה וכבדה. אסור להרים, אפילו עם כפפות.','לצידה קערת גלט מוזהב. הוא עשוי שוקולד, אבל זה חבל, כי הוא לא טעים לנצח.','הידעת? בחנוכה מדליקים גם בבית הכנסת ומברכים "מעוז צור", שיר שנכתב לפני כמה מאות שנים.']);
  hit(9.4,.1,25.0,.9,['שטיח אדום עם צורות מעוינים. בשוליו חרוט: "כאן נח מלך. עכשיו הוא רק משמש לשקשוק עכברים".']);
  hit(9.7,2.8,22.2,1.3,['שרשרת נייר צבעונית 🎉 מחכה לחג, כמו כולנו.','כל החוליות כחולות-לבנות. האחרונה: ירוקה. מישהו התבלבל.']);
  hit(12.4,.5,22.4,.7,['תיבה ישנה עם ברזל. בפנים: מגבות, גרביים, ושקית גלט ריקה. 🧦','על המכסה חרוט: "לא מכאן מתחילים לברוח".']);
  hit(13.2,.5,28.9,.4,['אלוורה בסיר 🌵. היא לא צריכה הרבה, בדיוק כמו מי שמחכה בתור לסופגניות.']);
})();

/* ================= חדר הכביסה ================= */
var keyGroup=null;
(function(){
  var B=RM.laundry.B,A=RM.laundry.A;
  var lSoap=A.label(120,80,'סבון\nכביסה','#2a5a7a','#fff','#cfe8f4'),lSign=A.label(300,90,'בגדים בודדים: לא מחזירים','#2a2a2a','#e8e0c8','#888'),lSh=['מגבות','סדינים','מפות'].map(function(t){return A.label(130,60,t,'#3a4a5a','#f4f0e0','#9ab');});
  beams(B,-13.88,-5.12,[32,34.6,36.6],3.05);lantern(B,-9.5,2.4,34.3,.55);plight(0xffe0b0,1.15,-9.5,2.4,34,13);
  /* דוד נחושת בפינה */
  var cx=-12.7,cz=31.7;B.box(0x5a5a5a,1.2,.7,1.2,cx,.35,cz,0);B.box(0x1a1a1c,.4,.3,.04,cx+.25,.28,cz+.61,0);B.cyl(0xb8693a,.5,.5,.85,cx,1.1,cz,{seg:14,bk:'x'});B.sph(0xb8693a,.5,.22,.5,cx,1.55,cz,{seg:14,bk:'x'});
  B.tor(0x8a4a2a,.52,.03,cx,.75,cz,{rx:PI/2,bk:'x',seg:14});B.cyl(0x8a4a2a,.1,.1,.2,cx,1.85,cz,{seg:8,bk:'x'});B.sph(0xd8a050,.06,.06,.06,cx,1.98,cz,{bk:'x',seg:6});B.cyl(0x333338,.07,.07,.7,cx-.3,2.2,cz-.4,{seg:8,bk:'x'});
  B.seg(0x8a5a30,cx+.5,1.2,cz,cx+.9,1.0,cz+.3,.03,'x',6);
  /* כיור אבן */
  var sx=-13.5;B.box(0x8a8478,.7,.2,1.6,sx,.88,33.0,0);B.box(0x6a645a,.55,.12,1.45,sx,.78,33.0,0);B.box(0x8a8478,.08,.8,1.6,sx+.3,.4,33.0,0);B.box(0x7a746a,.5,.7,.1,sx,.4,32.3,0);B.box(0x7a746a,.5,.7,.1,sx,.4,33.7,0);
  B.cyl(0xa89868,.025,.025,.3,sx-.2,1.15,33.0,{seg:6,bk:'x'});B.cyl(0xa89868,.02,.02,.25,sx-.08,1.28,33.0,{rz:PI/2,seg:6,bk:'x'});B.sph(0x3a6a8a,.01,.025,.01,sx+.06,1.0,33.0,{bk:'g',seg:5});
  B.box(0x8a7a50,.1,.7,.45,sx+.31,1.05,32.7,.0,'m',0,.1);for(var wb=0;wb<6;wb++)B.box(0x6a5a3a,.1,.02,.4,sx+.31,.8+wb*.1,32.7,0);
  /* גיגיות */
  [[-12.7,35.6],[-13.1,36.7]].forEach(function(p,i){B.cyl(0x8a9098,.35,.28,.4,p[0],.28,p[1],{seg:12,bk:'x'});B.cyl(0xdde8ee,.3,.3,.02,p[0],.46,p[1],{seg:12,bk:'s'});B.tor(0x8a9098,.35,.02,p[0],.48,p[1],{rx:PI/2,bk:'x',seg:14});B.box(0x4a3018,.05,.05,.6,p[0],.5,p[1],0);});
  for(var bb=0;bb<9;bb++)B.sph(0xf4f4ff,.05+R()*.03,.04,.05+R()*.03,-12.9+R()*.4,.5+R()*.04,35.6+R()*.4,{seg:6,bk:'s'});
  /* שולחן קיפול */
  var tx=-10.6,tz=34.8;B.box(0x7a5a34,1.9,.07,1.0,tx,.9,tz,0);[[-.8,-.4],[.8,-.4],[-.8,.4],[.8,.4]].forEach(function(q){B.box(0x4a3018,.07,.88,.07,tx+q[0],.44,tz+q[1],0);});
  for(var f=0;f<4;f++)B.box(pk([0xe8e8f4,0xcfd8e8,0xf0e8d8,0xb8c4d8]),.7,.04,.5,tx-.4+(f%2)*.15,.95+f*.045,tz-.1,.1*f);B.box(0xa8a898,.6,.05,.3,tx+.6,.96,tz+.1,.3);B.sph(0xc8c8d8,.3,.08,.2,tx+.5,1.0,tz+.15,{seg:8});
  /* מנגל ידני + גיהוץ */
  var mx=-7.3,mz=36.8;B.box(0x4a4a4e,1.1,1.1,.5,mx,.55,mz,0,'x');B.cyl(0x7a6a50,.09,.09,1.0,mx-.4,1.55,mz,{rz:PI/2,seg:10});B.cyl(0x7a6a50,.09,.09,1.0,mx-.4,1.25,mz,{rz:PI/2,seg:10});B.cyl(0x8a2a2a,.04,.04,.32,mx+.62,1.4,mz,{rx:PI/2,bk:'x',seg:6});B.sph(0x6a4a2a,.05,.05,.05,mx+.62,1.4,mz+.19,{seg:6});
  B.box(0x6a4a2a,1.1,.1,.6,mx,1.15,mz,0);
  var ix=-6.2,iz=31.9;B.box(0xe8e0c8,1.3,.05,.45,ix,.9,iz,.3);B.cyl(0x4a3018,.03,.03,.9,ix-.3,.45,iz-.1,{seg:5});B.cyl(0x4a3018,.03,.03,.9,ix+.35,.45,iz+.15,{seg:5});B.box(0x3a3a3e,.22,.1,.12,ix,.99,iz,.3,'x');B.box(0x1a1a1c,.24,.03,.14,ix,.93,iz,.3,'x');
  /* חבל כביסה עם כביסה */
  var cz2=37.35;pipeRun(B,[[-13.8,2.4,cz2],[-5.3,2.4,cz2]],.012,0x7a6a50);pipeRun(B,[[-13.8,2.25,36.9],[-5.3,2.25,36.9]],.012,0x7a6a50);
  for(var s3=0;s3<7;s3++){var cxx=-13.2+s3*1.1;B.box(pk([0xe8e8f4,0xcfd8e8,0xe4c8c8,0xc8dcc8]),.55+R()*.3,.7+R()*.2,.03,cxx,2.0,cz2,0,'m',0,(R()-.5)*.05);B.box(0x8a7a50,.03,.06,.04,cxx-.2,2.4,cz2,0);B.box(0x8a7a50,.03,.06,.04,cxx+.2,2.4,cz2,0);}
  for(var s4=0;s4<5;s4++){B.sph(pk([0xc84a4a,0x4a6ac8,0xd8c84a,0x6ac86a]),.04,.09,.025,-12.9+s4*.95,2.1,36.9,{seg:5});B.box(0x8a7a50,.02,.05,.03,-12.9+s4*.95,2.22,36.9,0);}
  /* מדפי גרביים וסבון (קיר דרומי מערבי) */
  [.9,1.45].forEach(function(sy,li){B.box(0x5a3a22,1.8,.05,.35,-11.0,sy,37.7,0);for(var q=0;q<5;q++){B.box(pk([0xcfd8e8,0xf0e8d8,0xb8c4d8,0xd8b8b8]),.3,.1+.08*(q%2),.28,-11.7+q*.35,sy+.08,37.7,0,'m');}});
  B.tq(lSh[0],.35,.16,-11.7,.82,37.5,PI);B.tq(lSh[1],.35,.16,-11.0,.82,37.5,PI);B.tq(lSh[2],.35,.16,-10.3,.82,37.5,PI);
  for(var sp=0;sp<5;sp++){B.box(0xe8e0b8,.1,.05,.07,-10.5-sp*.12,1.52,37.65,.1*sp);}B.tq(lSoap,.2,.13,-10.1,1.6,37.55,PI);
  B.tq(lSign,.7,.21,-9.4,2.3,37.78,PI);
  /* סלסלות נצרים */
  [[-6.2,36.9,.34],[-12.6,31.4+3.0,0],[-8.4,35.9,.28]].forEach(function(b,i){if(i===1)return;B.cyl(0x9a7a42,b[2],b[2]*.9,.42,b[0],.21,b[1],{seg:12});B.tor(0x7a5a2c,b[2],.02,b[0],.42,b[1],{rx:PI/2,seg:14});for(var r=0;r<5;r++)B.sph(pk([0xe8e0d0,0xc84a4a,0x4a6ac8,0x6a9a5a]),.12,.05,.1,b[0]-.1+R()*.2,.43+r*.01,b[1]-.1+R()*.2,{seg:6});});
  /* מפתח בסלסלת הגרביים (החידה) */
  keyGroup=new T.Group();var gm=new T.MeshStandardMaterial({color:0xd8aa40,roughness:.3,metalness:.7,emissive:0x3a2808});
  var kr=new T.Mesh(new T.TorusGeometry(.05,.012,6,12),gm);kr.position.set(0,.04,0);keyGroup.add(kr);var ks=new T.Mesh(new T.CylinderGeometry(.01,.01,.22,6),gm);ks.rotation.z=PI/2;ks.position.set(.14,.04,0);keyGroup.add(ks);var kt=new T.Mesh(new T.BoxGeometry(.03,.05,.012),gm);kt.position.set(.2,.0,0);keyGroup.add(kt);var kt2=kt.clone();kt2.position.x=.15;keyGroup.add(kt2);
  keyGroup.position.set(-6.3,FY+.48,36.9);keyGroup.rotation.set(.2,.7,.5);scene.add(keyGroup);halo(-6.15,.58,36.9,.5,0xffe090,.55);
  /* צינור כביסה (שוט) בתקרה */
  B.box(0x5a3a22,.9,.2,.9,-8.3,3.1,36.6,0);B.box(0x1a1208,.7,.02,.7,-8.3,2.99,36.6,0);B.box(0x6a4a2a,.04,.7,.04,-8.7,2.75,36.2,0);B.sph(0xd0d8e8,.4,.18,.35,-8.3,.12,36.6,{seg:8});B.sph(0xc88888,.3,.13,.3,-8.1,.2,36.5,{seg:7});B.sph(0x88a8c8,.25,.1,.25,-8.5,.3,36.7,{seg:7});
  /* מוט תלייה וחבל */
  barredWindow(B,-13.88,2.35,34.4,PI/2,.7,.4);ventGrate(B,-12.5,2.45,37.88,PI,.8,.36);
  webs(B,[[-13.85,3.15,30.5,.9,PI/2],[-5.15,3.15,30.5,.9,-PI/2],[-13.85,3.15,37.8,.9,PI/2],[-5.15,3.15,37.8,.9,-PI/2]]);webCorners(B,-13.8,-5.2,30.5,37.8);
  puddle(B,-11.7,34.1,.5,.4);puddle(B,-7.6,33.2,.3,.2);B.cyl(0x15161a,.17,.17,.01,-9.0,.012,33.0,{seg:12});
  /* שיבולת אור מהפתח */
  [[-12.5,3.0,37.5]].forEach(function(b){var bm=new T.Mesh(new T.PlaneGeometry(.5,3.0),new T.MeshBasicMaterial({map:beamTex(),transparent:true,opacity:.28,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide}));bm.position.set(-12.5,FY+1.6,37.0);bm.rotation.x=-.2;scene.add(bm);var bm2=bm.clone();bm2.rotation.y=PI/2;bm2.rotation.x=0;bm2.rotation.z=.2;scene.add(bm2);});
  inY(function(){C.plant(-12.5,36.7,1.1);});
  putCat(-6.2,.32,35.0,2.4,1.0,['חתול ישן על ערימת מגבות 🐈‍⬛, נראה שמחזיק מפתח בלב. סתם, אין.','החתול מזיז אוזן אחת וממשיך לישון. כנראה מישהו שלח אותו לשמור על הגרביים.']);
  B.sph(0xe8e0d0,.35,.14,.3,-6.2,.14,35.0,{seg:8});
  /* לחיצים */
  hit(-13.2,1.0,33.0,.8,['כיור אבן ישן 🚰 מטפטף. כל טיפה נשמעת כמו "טיק" של שעון מעורר. אל תפחדו, זה רק מים.','על הכיור קרש כביסה. כך כיבסו פעם: בידיים, בסבון, ובהרבה סבלנות.']);
  hit(cx,1.1,cz,.9,['דוד נחושת ענק 🫕: פעם הרתיחו בו כביסה לבנה. עכשיו הוא ריק, נוצץ, ובעיקר מדהים.','הידעת? בבתים ישנים הכינו הרבה מהמלאכה לפני חג: ניקיון, כביסה, בישול. גם לחנוכה מנקים ומכינים נרות ושמן.']);
  hit(-12.9,.6,36.1,.9,['גיגיות כביסה עם סבון. נראה שמישהו התחיל לכבס וברח. אולי הוא חשוד? ובכן, הוא פשוט עייף.','ארבעה גרביים כחולים בגיגית. אף אחד מהם לא משלים זוג. מסתורין של כל בית 🧦']);
  hit(-9.5,2.0,37.3,1.4,['חבל כביסה עמוס: סדין, שלוש גרביים, וזוג תחתונים עם ציור של סופגנייה 🍩. אין להם קשר לתיק.','הסדין מתנפנף בלי רוח. כנראה זו רק זרימת אוויר מהאוורור… או משהו אחר 👻']);
  hit(mx,1.2,mz-.3,.8,['מעצר כביסה ישן 🎡: מגלגלים ידית והבגד יוצא שטוח כמו לביבה. ממש כמו סבתא עשתה.']);
  hit(ix,1.0,iz,.7,['קרש גיהוץ ומגהץ ברזל כבד. הוא מחכה לחשמל, או לפחות למישהו שיעמוד לידו.','הידעת? בחנוכה אין צורך בבגדים מגוהצים במיוחד, אבל נהוג ללבוש בגדי חג יפים.']);
  hit(-8.3,.4,36.5,.9,['צינור כביסה מהקומות העליונות 🧺: עוברים בו בגדים, וגם חפצים שנעלמו.','משהו נשמע דרך הצינור: "אופס!" ואז רעש. כנראה סוכר.']);
  hit(-10.6,1.1,tz,.9,['שולחן קיפול 🧼: מגבות מקופלות, סדינים, ועוד מגבת שמסתירה משהו. לא. פשוט מגבת.']);
  hit(-11.0,1.3,37.5,.9,['מדף סדינים וסבון. ריח של סבון כביסה "ים ותפוח". הצוות מבקש לא לטעום.','הידעת? בחנוכה אין איסור לכבס, אבל נהוג לא לעשות מלאכה בזמן שהנרות דולקים ליד בית הכנסת… (בערך).']);
  hit(-12.5,.6,36.7,.5,['קיסוס בסיר 🌿 מטפס לכיוון קרן האור, כמו מי שמחפש את היציאה.']);
  hit(-13.7,2.35,34.4,.6,['חלון עם סורגים וכוכבים. בחוץ לילה. בפנים: ערימת גרביים בודדות.']);
  /* פריט חידה: מפתח */
  var kh=ihit('bkey',-6.2,.55,36.9,.5);
  /* אנימציות */
  anims.push(function(t){if(keyGroup){var have=C.me&&C.me.inv&&C.me.inv.bkey;keyGroup.visible=!have;keyGroup.rotation.y=.7+Math.sin(t*1.3)*.15;keyGroup.position.y=FY+.48+Math.sin(t*2)*.01;}});
})();
C.items.bkey=function(h){
  var m=C.me;m.inv=m.inv||{};
  if(m.inv.bkey){C.toast('כבר לקחתם את המפתח הישן. הוא כבד ומעט חלוד 🗝️');return;}
  m.inv.bkey=1;C.saveMe();C.refreshAll();C.sfx('pick');
  C.toast('🗝️ בין הגרביים הבודדות מצאתם מפתח ברזל ישן! הוא נראה כמו מפתח של כספת. אולי מי שנעלם כאן הוא לא מתייוון, אלא סתם גרב.');
};

/* ================= הכספת העתיקה + החידה ================= */
var safeState={panel:false,seq:[],hits:[]},safeDoor=null,safeGlow=null,shelfG=null;
(function(){
  var B=RM.vault.B,A=RM.vault.A;
  var lKeyPl=A.label(300,100,'המפתח אבד שם,\nאיפה שנעלמות גרביים','#2a2418','#cdbb88','#8a7a48'),lCode=A.label(320,110,'הקלידו ראשי תיבות\nשל משפט הנס, לפי הסדר','#1a2a1a','#c8e8c0','#6a9a62'),lCoin=A.label(220,70,'פרוטה חשמונאית (העתק)','#1a1a1c','#e8d890','#8a7a30'),lLedg=A.label(180,60,'ספר חשבונות','#3a1a1a','#e8d8a8','#a07a40');
  var lBox=A.label(240,70,'תאי פיקדון 1-48','#2a2a30','#e0d8b8','#8a8a60');
  [-2.4,2.4].forEach(function(x){B.tor(0x8a8478,3.85,.09,x,2.4,34,{ry:PI/2,arc:PI,sy:.21,seg:20});});[32.3,35.8].forEach(function(z){B.tor(0x8a8478,4.8,.09,0,2.4,z,{arc:PI,sy:.17,seg:22});});
  [-2.4,2.4].forEach(function(x){[30.2,37.8].forEach(function(z){B.box(0x7a746a,.22,2.4,.22,x,1.2,z,0);});});
  lantern(B,0,2.45,34.0,.55);lantern(B,-3.0,2.5,32.0,.5);lantern(B,3.0,2.5,36.0,.5);plight(0xffd8a0,1.2,4.8,2.4,34.0,14);
  /* כספת: גוף */
  var sz0=37.08;B.box(0x2a3a36,.12,2.0,.8,-.82,1.0,37.48,0,'x');B.box(0x2a3a36,.12,2.0,.8,.82,1.0,37.48,0,'x');B.box(0x2a3a36,1.76,.12,.8,0,2.0,37.48,0,'x');B.box(0x2a3a36,1.76,.12,.8,0,.06,37.48,0,'x');B.box(0x101c18,1.52,1.85,.04,0,1.0,37.86,0,'x');
  B.box(0x8a7a40,1.9,.06,.9,0,2.06,37.43,0,'x');B.box(0x8a7a40,.1,.1,.9,-.95,.05,37.43,0,'x');B.box(0x8a7a40,.1,.1,.9,.95,.05,37.43,0,'x');
  [.5,1.05,1.55].forEach(function(y){B.box(0x303a38,1.5,.04,.72,0,y,37.5,0,'x');});
  menorah(B,0,1.07,37.52,.9,PI,0xd8a848,1);B.sph(0xc89850,.18,.12,.14,-.45,.64,37.5,{seg:8});B.sph(0xb88840,.15,.1,.12,-.2,.62,37.5,{seg:8});for(var cn=0;cn<18;cn++)B.cyl(0xe8c050,.04,.04,.01,.2+(cn%6)*.06,.535+Math.floor(cn/6)*.012,37.5-Math.floor(cn/6)*.04,{seg:8,bk:'x'});
  B.cyl(0xe8e0c0,.05,.05,.35,.5,1.2,37.5,{rz:PI/2,seg:8});B.cyl(0xe8e0c0,.04,.04,.3,.45,1.45,37.45,{rz:PI/2,ry:.3,seg:8});
  /* דלת הכספת (קבוצה) */
  safeDoor=new T.Group();safeDoor.position.set(-.75,FY,sz0);scene.add(safeDoor);
  var dm=new T.MeshStandardMaterial({color:0x1d3028,roughness:.45,metalness:.55});
  var pl=new T.Mesh(new T.BoxGeometry(1.5,1.9,.12),dm);pl.position.set(.75,1.0,0);safeDoor.add(pl);
  var tr=new T.MeshStandardMaterial({color:0xb8943a,roughness:.35,metalness:.7});[[.75,1.97,1.54,.06],[.75,.03,1.54,.06]].forEach(function(p){var b=new T.Mesh(new T.BoxGeometry(p[2],p[3],.14),tr);b.position.set(p[0],p[1],0);safeDoor.add(b);});
  [[0,1.0,.06,1.9],[1.5,1.0,.06,1.9]].forEach(function(p){var b=new T.Mesh(new T.BoxGeometry(p[2],p[3],.14),tr);b.position.set(p[0],p[1],0);safeDoor.add(b);});
  var dial=new T.Mesh(new T.TorusGeometry(.24,.03,8,24),tr);dial.position.set(.75,1.28,-.07);safeDoor.add(dial);var dc=new T.Mesh(new T.CylinderGeometry(.19,.19,.04,20),new T.MeshStandardMaterial({color:0x2a2a2a,roughness:.4,metalness:.6}));dc.rotation.x=PI/2;dc.position.set(.75,1.28,-.07);safeDoor.add(dc);
  for(var tk=0;tk<12;tk++){var a=tk*PI/6,tb=new T.Mesh(new T.BoxGeometry(.015,.045,.01),tr);tb.position.set(.75+Math.cos(a)*.215,1.28+Math.sin(a)*.215,-.1);tb.rotation.z=a-PI/2;safeDoor.add(tb);}
  var dh=new T.Mesh(new T.BoxGeometry(.02,.17,.015),tr);dh.position.set(.75,1.34,-.1);safeDoor.add(dh);
  [0,1].forEach(function(i){var hg=new T.Mesh(new T.CylinderGeometry(.04,.04,.2,8),tr);hg.position.set(.02,.45+i*1.1,-.02);safeDoor.add(hg);});
  var LET=['ה','ש','נ','ג'];
  LET.forEach(function(ch,i){var bx=.3+i*.3;
    var disc=new T.Mesh(new T.CylinderGeometry(.075,.075,.05,16),tr);disc.rotation.x=PI/2;disc.position.set(bx,.72,-.085);safeDoor.add(disc);
    var tex=C.canvasTex(64,64,function(c,w,h){c.fillStyle='#e8d8a0';c.fillRect(0,0,w,h);c.fillStyle='#2a1a08';c.font='bold 46px Arial, sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(ch,w/2,h/2+3);});
    var lp=new T.Mesh(new T.CircleGeometry(.06,16),new T.MeshBasicMaterial({map:tex}));lp.position.set(bx,.72,-.112);lp.rotation.y=PI;safeDoor.add(lp);});
  var kp=new T.Mesh(new T.CylinderGeometry(.05,.05,.02,12),new T.MeshStandardMaterial({color:0x111111,roughness:.5,metalness:.6}));kp.rotation.x=PI/2;kp.position.set(1.3,1.0,-.075);safeDoor.add(kp);
  var kh2=new T.Mesh(new T.BoxGeometry(.015,.04,.01),new T.MeshBasicMaterial({color:0x000000}));kh2.position.set(1.3,1.0,-.088);safeDoor.add(kh2);
  /* שלטי הסבר על דלת הכספת — משתמשים באטלס של החדר דרך B.tq במידה והדלת סגורה; כאן יחידים קטנים */
  var t1=C.canvasTex(256,90,function(c,w,h){c.fillStyle='#1a2a1a';c.fillRect(0,0,w,h);c.strokeStyle='#6a9a62';c.lineWidth=4;c.strokeRect(3,3,w-6,h-6);c.fillStyle='#c8e8c0';c.font='bold 21px Arial, sans-serif';c.textAlign='center';c.direction='rtl';c.fillText('הקלידו ראשי תיבות',w/2,36);c.fillText('של משפט הנס, לפי הסדר',w/2,68);});
  var p1=new T.Mesh(new T.PlaneGeometry(.7,.25),new T.MeshBasicMaterial({map:t1}));p1.position.set(.75,.97,-.075);p1.rotation.y=PI;safeDoor.add(p1);
  var t2=C.canvasTex(256,80,function(c,w,h){c.fillStyle='#2a2418';c.fillRect(0,0,w,h);c.strokeStyle='#8a7a48';c.lineWidth=3;c.strokeRect(3,3,w-6,h-6);c.fillStyle='#cdbb88';c.font='bold 18px Arial, sans-serif';c.textAlign='center';c.direction='rtl';c.fillText('המפתח אבד שם, איפה',w/2,32);c.fillText('שנעלמות גרביים',w/2,60);});
  var p2=new T.Mesh(new T.PlaneGeometry(.55,.17),new T.MeshBasicMaterial({map:t2}));p2.position.set(1.07,.42,-.075);p2.rotation.y=PI;safeDoor.add(p2);
  safeDoor.userData.open=0;
  safeGlow=halo(0,1.3,37.4,2.4,0xffd070,0.0);
  /* שקים ועוד: כספות קטנות, קירות תאי פיקדון */
  [[ -4.84,30.85,33.3],[-4.84,34.7,37.1]].forEach(function(r){var zs=r[1],ze=r[2],cols=4,rows=6,dz=(ze-zs)/cols;
    B.box(0x2a2a30,.1,2.0,ze-zs+.1,-4.9,1.0,(zs+ze)/2,0,'x');
    for(var a=0;a<cols;a++)for(var b2=0;b2<rows;b2++){var cz=zs+(a+.5)*dz,cy=.2+b2*.31;B.box(pk([0xa88a3a,0x9a7a30,0xb8983e]),.05,.27,dz-.04,-4.82,cy,cz,0,'x');B.tor(0x2a2a2e,.04,.01,-4.78,cy+.03,cz,{ry:PI/2,bk:'x',seg:8});B.cyl(0x111111,.012,.012,.02,-4.79,cy-.05,cz,{rz:PI/2,seg:5});}});
  B.tq(lBox,.8,.23,-4.86,2.35,32.1,PI/2);B.tq(lBox,.8,.23,-4.86,2.35,35.9,PI/2);
  /* שולחן עגול עם ספר חשבונות ומאזניים */
  var tx=1.8,tz=35.0;B.cyl(0x5a3a22,.8,.8,.07,tx,.9,tz,{seg:16});B.cyl(0x7a1f26,.72,.72,.015,tx,.945,tz,{seg:16});B.cyl(0x4a3018,.09,.14,.86,tx,.43,tz,{seg:8});B.cyl(0x4a3018,.42,.46,.06,tx,.03,tz,{seg:10});
  B.box(0x4a1a1a,.4,.05,.28,tx-.2,.975,tz+.1,.3);B.tq(lLedg,.3,.1,tx-.2,1.0,tz+.1,0,-PI/2);B.cyl(0xe8e0c0,.01,.01,.35,tx-.3,.98,tz-.3,{rz:PI/2,ry:.5,seg:5});B.box(0x1a1a1e,.06,.08,.06,tx-.05,.99,tz-.25,0);
  B.cyl(0x8a7a40,.03,.04,.5,tx+.35,1.15,tz-.1,{seg:8,bk:'x'});B.box(0x8a7a40,.5,.025,.02,tx+.35,1.4,tz-.1,0.0,'x');[-1,1].forEach(function(s){B.seg(0x6a5a30,tx+.35+s*.24,1.4,tz-.1,tx+.35+s*.24,1.1,tz-.1,.004,'x',3);B.lat('bowl',0xd8b858,tx+.35+s*.24,1.05,tz-.1,.5,{bk:'x',seg:9});});
  B.cyl(0xc8d8e0,.06,.01,.1,tx+.1,1.0,tz+.3,{seg:8,bk:'s'});B.cyl(0xc8d8e0,.01,.06,.1,tx+.1,1.1,tz+.3,{seg:8,bk:'s'});B.cyl(0x6a4a2a,.09,.09,.02,tx+.1,.955,tz+.3,{seg:8});B.cyl(0x6a4a2a,.09,.09,.02,tx+.1,1.16,tz+.3,{seg:8});
  B.cyl(0x8a7a30,.06,.07,.02,tx+.55,.96,tz+.25,{seg:8,bk:'x'});candleStub(B,tx+.55,.97,tz+.25,.14,1);halo(tx+.55,1.2,tz+.25,.8,0xffa840,.6);
  /* שריון עומד */
  var ax=-3.8,az=30.8,gm2=0x9aa0a8;B.cyl(0x3a3a3e,.22,.26,.06,ax,.03,az,{seg:10,bk:'x'});B.cyl(gm2,.07,.08,.8,ax-.1,.43,az,{seg:8,bk:'x'});B.cyl(gm2,.07,.08,.8,ax+.1,.43,az,{seg:8,bk:'x'});B.box(gm2,.18,.12,.3,ax-.1,.06,az+.04,0,'x');B.box(gm2,.18,.12,.3,ax+.1,.06,az+.04,0,'x');
  B.sph(gm2,.25,.35,.18,ax,1.1,az,{bk:'x',seg:10});B.sph(0x8a9098,.2,.1,.2,ax,.85,az,{bk:'x',seg:8});[-1,1].forEach(function(s){B.sph(gm2,.1,.1,.1,ax+s*.3,1.35,az,{bk:'x',seg:7});B.seg(gm2,ax+s*.3,1.3,az,ax+s*.35,.95,az+.12,.05,'x',7);});
  B.sph(gm2,.12,.14,.13,ax,1.62,az,{bk:'x',seg:9});B.box(0x2a2a2e,.12,.025,.03,ax,1.63,az+.12,0,'x');B.cone&&0;B.cyl(0xa02020,.01,.04,.2,ax,1.8,az,{seg:6});B.seg(0x6a4a2a,ax+.45,.0,az+.1,ax+.45,2.0,az+.1,.015,'m',5);B.cyl(0xc8c8d0,.001,.04,.2,ax+.45,2.1,az+.1,{seg:6,bk:'x'});
  B.sph(0x2f5fa8,.18,.24,.03,ax-.36,1.15,az+.12,{bk:'s',seg:10});
  /* ארון ספרים לצד הדלת הצפונית */
  B.box(0x4a3018,2.4,2.3,.4,3.3,1.15,30.32,0);for(var sh=0;sh<5;sh++){B.box(0x6a4a2a,2.3,.04,.38,3.3,.1+sh*.5,30.32,0);for(var bk=0;bk<16;bk++){var bh=.28+(bk%4)*.04,bxx=2.25+bk*.14;B.box(pk([0x6a1a1a,0x1a3a5a,0x2a4a2a,0x5a3a1a,0x3a2a4a,0x7a6a2a]),.1,bh,.28,bxx+.5,.12+sh*.5+bh/2,30.38,0,'m');}}
  /* ארון תצוגה בקיר מזרחי */
  B.box(0x3a2814,1.7,.8,.55,4.55,.4,36.2,0);B.box(0x8a9ea0,1.6,.3,.5,4.55,.95,36.2,0,'p');B.box(0x4a3018,1.7,.06,.6,4.55,1.12,36.2,0);B.box(0x6a1a22,1.55,.02,.5,4.55,.81,36.2,0);
  for(var cc=0;cc<7;cc++)B.cyl(0xd9a441,.05,.05,.012,4.35+(cc%4)*.1,.83+Math.floor(cc/4)*.013,36.0+Math.floor(cc/4)*.13,{seg:10,bk:'x'});B.lat('pitcher',0xb88a3a,4.7,.82,36.4,.9,{bk:'x',seg:9});B.tq(lCoin,.5,.15,4.3,.5,35.93,-PI/2);
  /* הדלת הנסתרת: ארון ספרים נע */
  var SB=new Builder(null);shelfG=new T.Group();shelfG.position.set(4.62,0,34);scene.add(shelfG);
  SB.box(0x2e1c0e,.04,2.3,1.5,.22,1.2,0,0);[-1,1].forEach(function(sd){SB.box(0x4a2e18,.5,2.42,.06,0,1.21,sd*.77,0);});SB.box(0x4a2e18,.5,.08,1.6,0,2.42,0,0);SB.box(0x4a2e18,.5,.1,1.6,0,.05,0,0);
  for(var s5=0;s5<5;s5++){SB.box(0x6a4a2a,.46,.05,1.5,0,.12+s5*.52,0,0);for(var bk2=0;bk2<14;bk2++){var bh2=.3+(bk2%4)*.05;SB.box(pk([0x6a1a1a,0x1a3a5a,0x2a4a2a,0x5a3a1a,0x3a2a4a,0x7a6a2a]),.3,bh2,.08,-.02,.15+s5*.52+bh2/2,-.67+bk2*.103,0);}}
  SB.box(0x8a7a40,.04,.04,1.6,-.02,2.42,0,0,'x');SB.build(shelfG,'sbook');
  var lastT=-1;anims.push(function(t){var dt=lastT<0?9:Math.min(.25,Math.max(0,t-lastT));lastT=t;var k=dt>=9?1:1-Math.exp(-dt*2.2),open=!!(C.me&&C.me.inv&&C.me.inv.bsafe);
    var ts=safeDoor.userData.open,tg=open?1.95:0;ts+=(tg-ts)*k;if(Math.abs(tg-ts)<.004)ts=tg;safeDoor.userData.open=ts;safeDoor.rotation.y=ts;safeGlow.material.opacity=.8*(ts/1.95);
    var sz=shelfG.position.z,gz=open?32.1:34;sz+=(gz-sz)*k;if(Math.abs(gz-sz)<.004)sz=gz;shelfG.position.z=sz;
    safeState.hits.forEach(function(h){h.visible=!open;});});
  /* חלון: פתח אוורור וקורי עכביש */
  ventGrate(B,-3.0,2.5,30.12,0,.8,.36);
  webs(B,[[-4.85,3.15,30.4,.9,PI/2],[4.85,3.15,30.4,.9,-PI/2],[-4.85,3.15,37.8,.9,PI/2],[4.85,3.15,37.8,.9,-PI/2],[-2.5,3.1,30.2,.7,0]]);webCorners(B,-4.8,4.8,30.4,37.8);
  inY(function(){C.plant(-4.1,37.2,1.2);});puddle(B,-1.0,32.5,.4,.3);
  /* לחיצים */
  var bh=hit(0,1.0,37.0,.85,['כספת ענקית 🔐: עשויה פלדה, עם צירי זהב וחור מנעול חלוד. משהו צוחק מאחוריה.','על דלת הכספת חרוט: "אל תתקרבו בלי המפתח". למי, ומי? לכם.','הידעת? ספר חשמונאים א׳ מספר על מרד החשמונאים. הספר לא נכלל בתנ"ך, אבל שמור בכתבי האפוקריפה.']);
  bh.userData.item='bsafe';
  var kh=ihit('bkeyhole',1.3-.75,1.0,sz0-.12,.16);safeState.hits.push(kh);
  LET.forEach(function(ch,i){var bt=ihit('bsafebtn',-.45+i*.3,.72,sz0-.16,.09);bt.userData.l=ch;bt.userData.i=i;safeState.hits.push(bt);});
  hit(-4.8,1.1,32.1,.9,['קירות תאי פיקדון 🏦: 48 תאים. תוכנם: חמישה גרביים, מפתח אחד של מקרר, וקבלה על סופגניה.','על תא 17 חרוט: "אני לא מה שאתם מחפשים". אתם חוששים אליו להאמין.']);
  hit(-4.8,1.1,35.9,.9,['עוד תאי פיקדון. אחד פתוח, ריק, ועליו כתוב "התכוננו לרמז". ובכן, אין רמז.']);
  hit(4.5,.95,36.2,.8,['ארון תצוגה 🪙: פרוטה חשמונאית (העתק). מטבעות כאלה הוטבעו בימי השלטון החשמונאי.','הידעת? מטבעות חשמונאיים נושאים לעיתים סמלים כמו קרן שפע ועטרה, ולא תמיד תמונות של בני אדם.']);
  hit(-3.8,1.2,30.8,.8,['שריון עתיק 🛡️ הוא עומד שם כבר שנים ולא זז. הוא מוכן לכל סכנה, חוץ מסופגנייה.','חשבתם שראיתם אותו מזיז את הרגל? סתם דמיון. לא יותר מדי גלט.']);
  hit(3.3,1.2,30.6,1.2,['ארון ספרי חשבונות 📚: "הכנסות מסביבונים", "הוצאות על שמן", "חובות לעכברים". הרבה חובות לעכברים.','הידעת? בספר חשמונאים ב׳ מסופר על חנוכת המזבח ועל שמחת הניצחון, בנוסף לתיאור המרד.']);
  hit(tx,1.2,tz,.9,['שולחן עם מאזניים וספר חשבונות. על הספר פתק: "מי שאכל לביבה, ירשום". הרשימה ארוכה.','שעון חול קטן: החול נעצר באמצע. כנראה גם הוא מחכה לרמז.','מאזניים עם שני קערות: אחת מלאה בגלט והשנייה בזהב. מי שבחר בגלט - ניצח.']);
  hit(4.75,1.2,34,.7,['ארון ספרים כבד 📚 ליד הקיר. נדמה שהספרים לא רגילים, ורצפה חרוצה מתחתיו חושפת חריצים בקיר…','הספרים מכוסים אבק מוזר. כל ספר נראה דומה, חוץ מאחד שנראה אחרת. לא, זה סתם ספר.'],).userData.vaultShelf=1;
  hit(-4.1,.7,37.2,.5,['דקל קטן בסיר 🌴. לא ברור איך הוא שורד בלי שמש.']);
})();
C.items.bsafe=function(h){var m=C.me;if(m.inv&&m.inv.bsafe){C.toast('הכספת פתוחה. בפנים: חנוכייה נחושת מנצנצת. 🕎');return;}
  var d=C.DECOYS[h.userData.di];h.userData.n=((h.userData.n||0)+1);C.toast(d.m[(h.userData.n-1)%d.m.length]);C.sfx('chat');};
C.items.bkeyhole=function(h){var m=C.me;m.inv=m.inv||{};
  if(m.inv.bsafe){return;}
  if(!m.inv.bkey){C.toast('חור מנעול ישן 🔑. על לוחית קטנה חרוט: "המפתח אבד שם, איפה שנעלמות גרביים".');C.sfx('bad');return;}
  if(safeState.panel){C.toast('המפתח כבר בפנים. עכשיו הכפתורים מחכים לכם.');return;}
  safeState.panel=true;safeState.seq=[];C.sfx('ok');C.toast('🔓 המפתח נכנס וסובב: קליק! ארבעה כפתורי אותיות נדלקים. הקלידו את ראשי התיבות של משפט הנס לפי הסדר.');
};
C.items.bsafebtn=function(h){var m=C.me;m.inv=m.inv||{};
  if(m.inv.bsafe)return;
  if(!safeState.panel){C.toast(m.inv.bkey?'הכפתורים תקועים. כנראה צריך קודם להכניס את המפתח לחור המנעול 🔑':'הכפתורים תקועים. הכספת נעולה, ויש חור מנעול בצד ימין.');C.sfx('bad');return;}
  var l=h.userData.l;safeState.seq.push(l);C.sfx('pick');
  var want=['נ','ג','ה','ש'],i=safeState.seq.length-1;
  if(safeState.seq[i]!==want[i]){safeState.seq=[];C.sfx('bad');C.toast('בזזזז! ❌ רצף שגוי, האותיות מתאפסות. הרמז: מה כתוב על הסביבון הגדול במחסן?');return;}
  if(safeState.seq.length<4){C.toast('לחצתם '+safeState.seq.join(' ')+' ('+safeState.seq.length+'/4)');return;}
  m.inv.bsafe=1;m.pts=(m.pts||0)+80;C.saveMe();C.refreshAll();C.rebuildLocks();C.sfx('ok');
  C.toast('🔓🕎 נס גדול היה שם! הכספת נפתחת. בפנים חנוכייה נחושת עתיקה ופתק. +80 נקודות! ומאחורי ארון הספרים נשמע חריקה… משהו נפתח.');
};

/* ================= המעבר הסודי ================= */
(function(){
  var B=RM.secret.B,A=RM.secret.A;
  var lPlq=A.label(260,80,'פך השמן: נס אחד, שמונה ימים','#1a1612','#f0dca0','#c8a050'),lWarn=A.label(240,70,'בית הבד העתיק','#2a1d12','#e8d8a0','#a88848');
  var lMap=A.add(420,290,function(c,W,H){c.fillStyle='#d8c08a';c.fillRect(0,0,W,H);grain(c,W,H,2500,.2,R);c.strokeStyle='#5a3a12';c.lineWidth=8;c.strokeRect(5,5,W-10,H-10);
    c.fillStyle='#8aa0b0';c.beginPath();c.moveTo(0,40);c.bezierCurveTo(60,80,40,160,70,290);c.lineTo(0,290);c.fill();c.fillStyle='#c0b078';c.beginPath();c.moveTo(70,40);c.bezierCurveTo(200,20,380,60,410,100);c.lineTo(410,280);c.lineTo(110,280);c.bezierCurveTo(70,200,100,120,70,40);c.fill();
    c.fillStyle='#3a2410';c.font='bold 30px Arial';c.textAlign='center';c.direction='rtl';c.fillText('ארץ ישראל בימי החשמונאים',W/2,32);
    [['מודיעין',250,110],['ירושלים',270,190],['עמאוס',170,150],['בית חורון',200,100],['בית צור',270,250]].forEach(function(p){c.fillStyle='#8a1a1a';c.beginPath();c.arc(p[1],p[2],6,0,6.3);c.fill();c.fillStyle='#2a1808';c.font='bold 20px Arial';c.fillText(p[0],p[1],p[2]-12);});
    c.strokeStyle='#8a1a1a';c.setLineDash([6,5]);c.lineWidth=3;c.beginPath();c.moveTo(250,110);c.lineTo(200,100);c.lineTo(170,150);c.lineTo(270,190);c.stroke();});
  beams(B,5.12,13.88,[31.8,34.6,37.0],3.05);
  /* בית בד */
  var px=11.6,pz=32.6;B.cyl(0x8a8478,.85,.9,.18,px,.09,pz,{seg:16});B.tor(0x7a746a,.85,.07,px,.2,pz,{rx:PI/2,seg:18});B.cyl(0x3a3228,.65,.65,.05,px,.2,pz,{seg:16});for(var ol=0;ol<26;ol++){var oa=ol*.9;B.sph(pk([0x3a4a22,0x2a3a1a,0x4a3a22]),.04,.03,.04,px+Math.cos(oa)*(.2+.4*R()),.24,pz+Math.sin(oa)*(.2+.4*R()),{seg:5});}
  B.cyl(0x5a3a22,.07,.07,1.6,px,.9,pz,{seg:8});B.cyl(0x8a8478,.5,.5,.28,px+.45,.52,pz,{rx:PI/2,ry:0,seg:16});B.cyl(0x5a3a22,.04,.04,1.8,px+.1,.52,pz,{rz:PI/2,seg:8});B.seg(0x5a3a22,px+.95,.52,pz,px+1.6,.2,pz+.9,.05,'m',7);B.cyl(0x8a8478,.3,.34,.06,px,.02,pz+.0,{seg:10});
  B.tq(lWarn,.6,.18,px,1.5,pz-.9,0);
  [[10.6,31.0],[12.8,31.2]].forEach(function(p){B.cyl(0x9a7a42,.28,.24,.35,p[0],.18,p[1],{seg:10});for(var r=0;r<9;r++)B.sph(0x3a4a22,.04,.04,.04,p[0]-.1+R()*.2,.37,p[1]-.1+R()*.2,{seg:5});});
  [[13.2,32.2],[13.4,32.9],[13.0,33.3]].forEach(function(p,i){B.lat('amph',pk([0x9a5a38,0x8a4a2a,0xa86a42]),p[0],0,p[1],.7+.1*i,{seg:9});});
  /* כן אבן עם פך */
  var qx=9.8,qz=34.0;B.cyl(0x8a8478,.42,.48,.1,qx,.05,qz,{seg:12});B.cyl(0x7a746a,.3,.36,.85,qx,.52,qz,{seg:12});B.cyl(0x8a8478,.42,.36,.08,qx,.98,qz,{seg:12});B.lat('pitcher',0xe8b848,qx,1.0,qz,1.7,{bk:'x',seg:12});B.tor(0xe8b848,.14,.025,qx+.2,1.28,qz,{ry:PI/2,arc:PI,bk:'x',seg:10});B.sph(0xffe090,.14,.16,.14,qx,1.18,qz,{bk:'g',seg:8});
  [0,1,2,3,4,5].forEach(function(i){var a=i*PI/3,rx=qx+Math.cos(a)*.75,rz=qz+Math.sin(a)*.75;B.cyl(0x8a7a30,.04,.045,.02,rx,.01,rz,{seg:8,bk:'x'});candleStub(B,rx,.02,rz,.12+.03*(i%3),1);});
  halo(qx,1.3,qz,1.5,0xffc860,.4);B.tq(lPlq,.56,.17,qx-.46,.55,qz,-PI/2);
  /* מפה על הקיר + שולחן */
  var mpz=30.5;B.box(0x4a3018,1.78,1.28,.04,9.4,1.65,mpz+.02,0);B.tq(lMap,1.7,1.17,9.4,1.65,mpz+.05,0);
  B.box(0x6a4a2a,1.8,.07,.8,9.4,.86,31.0,0);[[-.8,-.34],[.8,-.34],[-.8,.34],[.8,.34]].forEach(function(q){B.box(0x4a3018,.07,.85,.07,9.4+q[0],.42,31.0+q[1],0);});
  B.cyl(0xe8dcc0,.04,.04,.4,9.0,.95,31.0,{rz:PI/2,ry:.4,seg:8});B.cyl(0xe8dcc0,.04,.04,.35,9.2,.95,31.2,{rz:PI/2,ry:-.2,seg:8});B.cyl(0xd9a441,.07,.07,.025,9.9,.93,30.9,{seg:10,bk:'x'});B.box(0xe8d8a8,.5,.01,.35,8.8,.91,30.8,.1);candleStub(B,10.2,.9,31.1,.15,1);B.cyl(0x8a7a30,.06,.07,.02,10.2,.9,31.1,{seg:8,bk:'x'});halo(10.2,1.15,31.1,.8,0xffa840,.55);
  /* מנהרה קרסה בקיר המזרחי */
  var ex=13.76;B.box(0x030304,.04,2.2,1.8,ex-.02,1.1,35.2,0,'g');B.tor(0x8a8478,.9,.1,ex-.06,1.1,35.2,{ry:PI/2,arc:PI,seg:20,sy:1.2});[-.9,.9].forEach(function(s){B.box(0x8a8478,.2,1.1,.2,ex-.1,.55,35.2+s,0);});
  for(var rk=0;rk<30;rk++){B.sph(pk([0x5a5650,0x6a6660,0x4a4640,0x7a766e]),.1+R()*.2,.08+R()*.15,.1+R()*.2,13.4-R()*.6,.08+R()*.2*(1-Math.abs(rk-15)/15),34.4+R()*1.7,{seg:6,bk:'m',ry:R()*3});}
  B.seg(0x2a2a2e,13.3,.35,35.5,13.0,.3,35.0,.03,'x',5);B.cyl(0x555558,.05,.05,.15,13.0,.34,35.0,{seg:6,bk:'x'});
  /* פטריות ואזוב */
  [[13.0,36.8],[12.6,37.2],[13.4,36.4]].forEach(function(p){for(var m=0;m<5;m++){var mx=p[0]+(R()-.5)*.4,mz=p[1]+(R()-.5)*.4,h=.07+R()*.1;B.cyl(0xe8e4d0,.015,.02,h,mx,h/2,mz,{seg:5});B.sph(pk([0xc8c0a0,0x9a8a60,0xd8c8a0]),.05,.03,.05,mx,h+.01,mz,{seg:6});}});
  for(var mo=0;mo<9;mo++)B.sph(0x2a3a1a,.25+R()*.2,.015,.2+R()*.2,5.8+R()*8,.01,30.9+R()*6.5,{seg:7});
  /* סולם לפתח */
  var lx=12.6,lz=37.6;[-.22,.22].forEach(function(o){B.cyl(0x6a4a28,.03,.03,3.1,lx+o,1.55,lz,{seg:6});});for(var rg=0;rg<9;rg++)B.cyl(0x5a3a1c,.02,.02,.44,lx,.25+rg*.33,lz,{rz:PI/2,seg:5});
  B.box(0x3a2814,1.0,.12,1.0,lx,3.15,lz-.2,0);B.seg(0x555558,lx-.4,3.07,lz-.6,lx+.4,3.07,lz+.2,.015,'x',4);B.box(0x333338,.14,.1,.06,lx,3.06,lz-.2,0,'x');
  /* לפידים */
  [[7.2,30.58,0],[12.4,30.58,0],[8.2,37.78,PI],[10.8,37.78,PI]].forEach(function(t,i){var z=t[1],dz=t[2]===0?.13:-.13;B.cyl(0x2a2a2e,.07,.03,.12,t[0],2.0,z+dz,{bk:'x',seg:7});B.cyl(0x3a2412,.025,.03,.35,t[0],2.2,z+dz,{seg:6});B.sph(0xffb040,.07,.15,.07,t[0],2.5,z+dz,{bk:'g',seg:7});halo(t[0],2.5,z+dz,1.3,0xffa030,.75);B.box(0x2a2a2e,.2,.05,.12,t[0],1.95,z+dz*.5,0,'x');});
  /* עטלפים */
  [[7.5,2.95,33.0],[10.5,2.95,36.2],[13.0,2.95,31.6]].forEach(function(b,i){B.sph(0x2a2226,.05,.08,.05,b[0],b[1]-.08,b[2],{seg:6});B.sph(0x2a2226,.12,.03,.05,b[0],b[1]-.05,b[2],{seg:6,rz:.5});B.sph(0x2a2226,.12,.03,.05,b[0]+.1,b[1]-.05,b[2],{seg:6,rz:-.5});B.sph(0x2a2226,.04,.04,.04,b[0],b[1]-.16,b[2],{seg:5});B.cyl(0x2a2226,.012,.002,.04,b[0]-.025,b[1]-.2,b[2],{seg:3});B.cyl(0x2a2226,.012,.002,.04,b[0]+.025,b[1]-.2,b[2],{seg:3});});
  /* מדף נישה מערבי */
  [1.0,1.6].forEach(function(sy){B.box(0x5a3a22,.3,.05,1.8,5.3,sy,32.0,0);for(var q=0;q<6;q++){if(sy===1.0)B.cyl(0xe8dcc0,.04,.04,.26,5.3,sy+.15,31.2+q*.3,{rz:PI/2,ry:.2*q,seg:7});else B.box(pk([0x6a1a1a,0x1a3a5a,0x2a4a2a,0x5a3a1a]),.2,.22+.04*(q%3),.1,5.3,sy+.15,31.2+q*.3,0);}});
  B.box(0x3a3a3e,.4,.5,.4,6.4,.25,36.7,0.2,'x');B.cyl(0x3a3a3e,.01,.01,2.5,5.4,1.7,37.0,{seg:4,bk:'x'});B.seg(0x5a3a22,5.5,0,36.8,5.9,1.4,37.6,.03,'m');B.box(0x6a6a6e,.28,.07,.04,5.95,1.45,37.6,0.3,'x');
  ventGrate(B,12.5,2.5,30.52,0,.8,.36);
  webs(B,[[5.15,3.15,30.5,.9,-PI/2],[13.85,3.15,30.5,.9,PI/2],[5.15,3.15,37.8,.9,-PI/2],[13.85,3.15,37.8,.9,PI/2],[9.0,3.15,30.5,.8,0],[7,3.1,37.78,.8,PI]]);webCorners(B,5.2,13.8,30.5,37.8);
  puddle(B,7.8,35.5,.5,.35);puddle(B,12.2,34.6,.3,.5);
  var bm=new T.Mesh(new T.PlaneGeometry(.55,3.0),new T.MeshBasicMaterial({map:beamTex(),transparent:true,opacity:.3,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide}));bm.position.set(12.5,FY+1.5,31.0);bm.rotation.x=.25;scene.add(bm);
  /* לחיצים */
  hit(qx,1.2,qz,.8,['פך שמן עתיק 🏺 בוהק על כן אבן. לפי התלמוד, כשנכנסו החשמונאים להיכל מצאו פך אחד של שמן טהור שהספיק ליום אחד, והוא דלק שמונה ימים.','הידעת? "נס פך השמן" מוזכר בתלמוד הבבלי (מסכת שבת), ואילו ספרי החשמונאים מדגישים את הניצחון ואת חנוכת המזבח.','הצוות מבקש לא לשפוך, כי זה היה הפך האחרון.']);
  hit(px+.2,.6,pz,1.0,['בית בד עתיק: אבן ענקית שמוחצת זיתים 🫒. כך הפיקו שמן בימי בית שני.','הידעת? שמן זית כתית (מוכתש) נחשב הטוב ביותר לנרות המנורה במקדש.','הגלגל כבד. אל תנסו להזיז אותו, אפילו לא לצורך סופגנייה.']);
  hit(9.4,1.65,31.0,.9,['מפת ארץ ישראל בימי החשמונאים 🗺️: מודיעין, ירושלים, עמאוס, בית חורון, בית צור.','הידעת? המרד החל במודיעין, בעיר של מתתיהו הכהן. אחר כך הוביל אותו בנו יהודה המכבי.','על המפה מתוך קו מקווקו: דרך הצבא. מישהו שרבט בצד: "וכאן עוברים לסופגניות".']);
  hit(9.4,1.0,31.0,.9,['שולחן עבודה עם מגילות וצפן 📜. על אחת המגילות: "אל תסמכו על המפה, סמכו על הנר".','הידעת? "מעוז צור" הוא שיר שנאמר בחנוכה אחרי ההדלקה, והוא מספר על גאולות לאורך ההיסטוריה.']);
  hit(lx,1.5,lz-.3,.9,['סולם מוביל לפתח בתקרה. הפתח נעול מבחוץ בשרשרת ובמנעול ענק 🔒.','מישהו חרט על הסולם: "כאן יצאו בחשאי בימי המרד". לא, סתם חרט.']);
  hit(13.4,1.0,35.2,1.0,['מעבר נסתר שקרס באבנים 🪨: נשמעת רוח קרה. מישהו אומר שהמעבר מוביל מזרחה אל גן הטירה.','בין האבנים תקוע פנס שבור. אולי יום אחד המעבר ייפתח לעוד חלקים בטירה.']);
  hit(10.5,2.8,36.2,.9,['עטלפים תלויים 🦇 ישנים בראש הפוך. אל תעירו, הם גרגרנים.','אחד העטלפים נפל לאחור... והמשיך לישון. מעורר השראה.']);
  hit(12.9,.1,36.8,.8,['פטריות זוהרות קלות 🍄. לא לאכול! אפילו אם נראות כמו כפתורים.','הפטריות גדלות בחושך, כמו רעיונות טובים בחוץ.']);
  hit(13.1,.5,32.7,.9,['כדי שמן בשורה ⚱️ כולם סגורים בשעוות דבורים. על אחד חרוט "שמן לנרות, לא לסלט".','הידעת? בימי קדם שמרו שמן בכדי חרס אטומים, לפעמים בשעווה או בזפת.']);
  hit(7.2,2.4,30.8,.8,['לפיד מהבהב 🔥 בחדר חשוך: בדיוק האווירה שמחפשים כשרוצים "לגלות סוד".','הלפיד מרתיע עטלפים ומושך דרמות.']);
  hit(5.5,1.3,32.0,.9,['מדף ישן עם נרות וספרים. הנרות כמעט נגמרו. ליד: פתק "תחזירו לפני החג".','ספר ישן: "מדריך להדלקה בטוחה". עמוד אחרון: "לא בדקנו".']);
  hit(6.2,.4,36.7,.6,['תיבת פח עם דלי ומעדר. בתוכה: אדמה, פירורי לביבה וחלום על אור.']);
})();


/* ================= משחקים: ברזי הלחץ, קנקני היין, לפידי המסדרון, גרביים ================= */
function bInv(){var m=C.me;m.inv=m.inv||{};return m.inv;}
function bReward(pts,flag,msg){var iv=bInv();if(iv[flag])return false;iv[flag]=1;C.me.pts=(C.me.pts||0)+pts;C.saveMe();C.refreshAll();C.sfx('ok');C.toast(msg);return true;}
function bOvl(title,sub){
  var ov=document.createElement('div');ov.style.cssText='position:fixed;left:0;top:0;right:0;bottom:0;background:rgba(5,3,10,.86);z-index:99999;display:flex;align-items:center;justify-content:center;direction:rtl;font-family:Arial,sans-serif;touch-action:manipulation';
  var bx=document.createElement('div');bx.style.cssText='background:linear-gradient(#2a2418,#14100a);border:3px solid #b8863a;border-radius:16px;padding:14px 16px;text-align:center;color:#f4e2b0;width:300px;max-width:94vw;box-shadow:0 0 28px rgba(184,134,58,.35)';
  bx.innerHTML='<div style="font-size:19px;font-weight:700;margin-bottom:3px">'+title+'</div><div style="font-size:13px;opacity:.85;margin-bottom:10px">'+sub+'</div>';
  ov.appendChild(bx);document.body.appendChild(ov);
  return {bx:bx,close:function(){if(ov.parentNode)ov.parentNode.removeChild(ov);}};
}
function bBtn(t,fn,w){var b=document.createElement('button');b.textContent=t;b.style.cssText='margin:3px;padding:8px 10px;min-width:'+(w||96)+'px;border-radius:10px;border:2px solid #b8863a;background:#3a2c18;color:#f4e2b0;font-size:15px;font-weight:700;cursor:pointer';b.addEventListener('click',fn);return b;}
function bMsg(bx){var m=document.createElement('div');m.style.cssText='min-height:36px;font-size:14px;margin:8px 0';bx.appendChild(m);return m;}
function bClose(u){var c=bBtn('סגירה',u.close,70);c.style.background='#1a140a';u.bx.appendChild(c);}
/* --- חדר הדוודים: איזון הלחץ --- */
var boilerDone=false;
(function(){
  var iv=bInv();boilerDone=!!iv.b_boiler;
  ihit('bvalve',4.65,1.6,23.4,.95);
  /* מנורת סטטוס ירוקה/אדומה מעל לוח הברזים */
  var lamp=new T.Mesh(new T.SphereGeometry(.07,8,6),new T.MeshBasicMaterial({color:boilerDone?0x40ff60:0xff3a20}));lamp.position.set(4.7,FY+2.05,23.4);scene.add(lamp);
  C.bvLamp=lamp;
})();
C.items.bvalve=function(){
  var iv=bInv();var u=bOvl('🔥 לוח הברזים','ארבעה ברזים משנים את הלחץ בדוד. הכניסו את המחוג לאזור הירוק ואז נעלו.');
  var P=30,cv=document.createElement('canvas');cv.width=240;cv.height=130;cv.style.cssText='background:#e8e0c8;border-radius:10px;border:2px solid #222;width:240px;height:130px';u.bx.appendChild(cv);
  var g=cv.getContext('2d');
  function draw(){g.fillStyle='#e8e0c8';g.fillRect(0,0,240,130);
    function ang(v){return PI*(1+v/100);}
    [[0,40,'#c8a020'],[40,56,'#c8a020'],[56,66,'#2a9a3a'],[66,100,'#b02020']].forEach(function(z){g.strokeStyle=z[2];g.lineWidth=14;g.beginPath();g.arc(120,115,80,ang(z[0]),ang(z[1]));g.stroke();});
    g.strokeStyle='#111';g.lineWidth=4;g.beginPath();g.moveTo(120,115);g.lineTo(120+Math.cos(ang(P))*76,115+Math.sin(ang(P))*76);g.stroke();
    g.fillStyle='#111';g.beginPath();g.arc(120,115,7,0,6.3);g.fill();g.font='bold 16px Arial';g.textAlign='center';g.direction='ltr';g.fillText(Math.round(P)+' / 100',120,98);}
  draw();
  var msg=bMsg(u.bx);msg.textContent=iv.b_boiler?'הלחץ כבר מאוזן. הדוד מזמזם בשביעות רצון.':'לחץ נוכחי נמוך מדי.';
  var row=document.createElement('div');u.bx.appendChild(row);
  [['🔴 חם',14],['🔵 קר',-8],['💧 מים',-11],['♨️ קיטור',23]].forEach(function(v){row.appendChild(bBtn(v[0],function(){
    P+=v[1];C.sfx('pick');
    if(P>=100){P=30;msg.textContent='שריקה חדה! שסתום הביטחון נפתח והלחץ חזר להתחלה 💨';C.sfx('bad');}
    else if(P<0){P=0;msg.textContent='הלחץ בתחתית. מחזירים קצת חום.';}
    else msg.textContent=P>=56&&P<=66?'המחוג באזור הירוק! עכשיו נעלו.':(P<56?'לחץ נמוך מדי.':'לחץ גבוה מדי, מורידים.');draw();},84));});
  var lock=bBtn('🔒 נעלו את הברזים',function(){
    if(P>=56&&P<=66){if(bReward(30,'b_boiler','🔥 הלחץ מאוזן! הדוד מזמזם והמרתף מתחמם. +30 נק׳')){C.bvLamp.material.color.setHex(0x40ff60);}u.close();}
    else{msg.textContent='הברזים נתקעו במקום לא נכון. מתקנים ומנסים שוב.';C.sfx('bad');}},200);
  u.bx.appendChild(document.createElement('div')).appendChild(lock);bClose(u);
};
/* --- יקב: קנקני 3 ו-5 --- */
(function(){
  var B=RM.cellar.B,tx=-9.0,tz=25.45;
  [[3,.08,.2,0x6a4a3a],[5,.105,.28,0x3a4a5a]].forEach(function(j,i){var x=tx+i*.45;
    B.cyl(j[3],j[1],j[1]*1.08,j[2],x,.98+j[2]/2,tz,{seg:10});B.cyl(j[3],j[1]*.6,j[1],.06,x,.98+j[2]+.03,tz,{seg:10});B.tor(j[3],j[1]*.7,.014,x+j[1]*1.05,.98+j[2]*.55,tz,{ry:PI/2,seg:8});});
  ihit('bjugs',tx+.22,1.15,tz,.5);
})();
C.items.bjugs=function(){
  var iv=bInv(),u=bOvl('🍷 שני קנקנים','קנקן של 3 ליטר וקנקן של 5 ליטר, וחבית אינסופית. צריך בדיוק 4 ליטר לברכת הקידוש.');
  var a=0,b=0;var cap=[3,5];
  var view=document.createElement('div');view.style.cssText='display:flex;justify-content:center;gap:34px;direction:ltr;margin:6px 0 4px';u.bx.appendChild(view);
  var bars=[0,1].map(function(i){var w=document.createElement('div');w.style.cssText='width:64px;text-align:center';var out=document.createElement('div');out.style.cssText='height:'+(cap[i]*22)+'px;margin-top:'+((5-cap[i])*22)+'px;border:3px solid #cdbf98;border-top:none;border-radius:0 0 12px 12px;position:relative;background:#120d08;overflow:hidden';var f=document.createElement('div');f.style.cssText='position:absolute;bottom:0;left:0;right:0;background:#7a1a2c;transition:height .25s';out.appendChild(f);w.appendChild(out);var l=document.createElement('div');l.style.cssText='font-size:14px;margin-top:3px';w.appendChild(l);view.appendChild(w);return {f:f,l:l};});
  var msg=bMsg(u.bx);msg.textContent='מה עושים?';
  function st(){var v=[a,b];for(var i=0;i<2;i++){bars[i].f.style.height=(v[i]/cap[i]*100)+'%';bars[i].l.textContent=v[i]+' מתוך '+cap[i];}
    if(a===4||b===4){var d=bReward(30,'b_jugs','🍷 בדיוק 4 ליטר! הקידוש מוכן. +30 נק׳');if(!d)C.toast('פתרתם את זה כבר, ויין כבר לא נשאר 😄');u.close();}}
  var ops=[['מלאו קטן',function(){a=3;}],['מלאו גדול',function(){b=5;}],['רוקנו קטן',function(){a=0;}],['רוקנו גדול',function(){b=0;}],
    ['מזגו קטן לגדול',function(){var m=Math.min(a,5-b);a-=m;b+=m;}],['מזגו גדול לקטן',function(){var m=Math.min(b,3-a);b-=m;a+=m;}]];
  var row=document.createElement('div');u.bx.appendChild(row);ops.forEach(function(o){row.appendChild(bBtn(o[0],function(){o[1]();C.sfx('pick');st();},130));});
  st();bClose(u);
};
/* --- מסדרון: שמונה לפידים --- */
(function(){
  var B=RM.hall.B,xs=[-12.4,-10.6,-6.6,-4.6,4.6,6.6,10.6,12.4],done=!!bInv().b_torches,lit=[],seq=0;
  var tm=C.canvasTex(256,64,function(c,w,h){c.fillStyle='#2a2218';c.fillRect(0,0,w,h);c.strokeStyle='#b8863a';c.lineWidth=4;c.strokeRect(3,3,w-6,h-6);c.fillStyle='#f4e2b0';c.font='bold 17px Arial';c.textAlign='center';c.direction='rtl';c.fillText('נוספים מימין לשמאל,',w/2,26);c.fillText('מדליקים משמאל לימין',w/2,50);});
  var pl=new T.Mesh(new T.PlaneGeometry(.9,.22),new T.MeshBasicMaterial({map:tm}));pl.position.set(2.3,FY+1.4,18.32);scene.add(pl);
  xs.forEach(function(x,i){
    B.box(0x2a2a2e,.12,.34,.1,x,1.55,18.33,0);B.cyl(0x3a3a3e,.07,.04,.12,x,1.78,18.38,{seg:8});B.cyl(0x6a4a2a,.025,.025,.34,x,1.95,18.38,{seg:6});
    var sp=new T.Sprite(new T.SpriteMaterial({map:GLOW,color:0xffa040,blending:T.AdditiveBlending,depthWrite:false,transparent:true,opacity:.95}));sp.scale.set(.7,.7,1);sp.position.set(x,FY+2.18,18.5);sp.visible=done;scene.add(sp);lit.push(sp);
    var h=ihit('btorch',x,1.95,18.5,.38);h.userData.i=i;
  });
  C.bTorch={lit:lit,done:done,get seq(){return seq;},set seq(v){seq=v;}};
  anims.push(function(t){for(var i=0;i<8;i++){if(lit[i].visible){var q=1+.08*Math.sin(t*9+i*2);lit[i].scale.set(.7*q,.7*q,1);}}});
})();
C.items.btorch=function(h){
  var T0=C.bTorch,i=h.userData.i;
  if(T0.done){C.toast('כל הלפידים דולקים והמסדרון חמים 🔥');return;}
  if(T0.lit[i].visible)return;
  if(i===T0.seq){T0.lit[i].visible=true;T0.seq++;C.sfx('pick');
    if(T0.seq===8){T0.done=true;bReward(30,'b_torches','🔥 שמונה לפידים דולקים בסדר הנכון! האור בקטקומבות חוגג. +30 נק׳');}
    else C.toast('הלפיד ה-'+T0.seq+' נדלק 🔥');}
  else{T0.lit.forEach(function(s){s.visible=false;});T0.seq=0;C.sfx('bad');C.toast('רוח מקפיצה בקטקומבות וכל הלפידים כבו 💨 קראו שוב את השלט: מאיזה צד מתחילים?');}
};
/* --- חדר הכביסה: זוגות גרביים --- */
(function(){
  var B=RM.laundry.B,bx=-7.0,bz=31.3;
  B.cyl(0x8a6a3a,.34,.28,.34,bx,.17,bz,{seg:12});B.tor(0x6a4a24,.34,.025,bx,.34,bz,{rx:PI/2,seg:14});
  [0xc02a2a,0x2a6ac0,0x2aa04a,0xd0a020].forEach(function(c,i){B.sph(c,.1,.06,.06,bx-.18+i*.12,.38+(i%2)*.03,bz+(i-1.5)*.05,{seg:6,bk:'x'});});
  ihit('bsocks',bx,.4,bz,.5);
})();
C.items.bsocks=function(){
  var iv=bInv(),u=bOvl('🧦 סלסלת הגרביים','מצאו את כל זוגות הגרביים. מישהו כאן איבד אותם לפני חנוכה.');
  var cols=[0,50,120,200,260,310],deck=[];cols.forEach(function(c,i){deck.push(i,i);});
  var seed=(Date.now()%97)+3;deck.sort(function(){seed=(seed*16807)%2147483647;return seed%2?1:-1;});
  var grid=document.createElement('div');grid.style.cssText='display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:6px 0';u.bx.appendChild(grid);
  var open=[],matched=0,busy=false,moves=0;var msg=bMsg(u.bx);msg.textContent='לחצו על קלף כדי להפוך אותו.';
  deck.forEach(function(v){var b=document.createElement('button');b.style.cssText='height:54px;font-size:28px;border-radius:10px;border:2px solid #b8863a;background:#3a2c18;color:#f4e2b0;cursor:pointer';b.textContent='❔';b.dataset.v=v;
    b.addEventListener('click',function(){if(busy||b.dataset.on||open.indexOf(b)>=0)return;b.textContent='🧦';b.style.filter='hue-rotate('+cols[v]+'deg) saturate(2.2)';b.style.background='#e8dcc0';open.push(b);C.sfx('pick');
      if(open.length===2){moves++;busy=true;var x=open[0],y=open[1];
        if(x.dataset.v===y.dataset.v){x.dataset.on=y.dataset.on='1';matched++;open=[];busy=false;msg.textContent='זוג! '+matched+' מתוך 6';
          if(matched===6){var d=bReward(20,'b_socks','🧦 כל הזוגות נמצאו ב-'+moves+' ניסיונות! מכונת הכביסה מודה לכם. +20 נק׳');if(!d)C.toast('שוב כל הזוגות 🧦');u.close();}}
        else setTimeout(function(){[x,y].forEach(function(e){e.textContent='❔';e.style.filter='';e.style.background='#3a2c18';});open=[];busy=false;msg.textContent='לא זוג. נסו שוב.';},650);}});
    grid.appendChild(b);});
  bClose(u);
};

/* ================= מדרגות: פנסים ודלת המוסך ================= */
(function(){
  var B=RM.hall.B,leaf=null;
  [-8.6,8.6].forEach(function(sx){lantern(B,sx,3.75,12.9,.3);lantern(B,sx,2.7,16.1,.3);});
  var g=new T.Group();g.position.set(8.6,FY,17.93);scene.add(g);var wm=new T.MeshStandardMaterial({color:0x5b3a22,roughness:.7});
  var lf=new T.Mesh(new T.BoxGeometry(1.3,2.3,.1),wm);lf.position.y=1.15;g.add(lf);[.5,1.15,1.8].forEach(function(y){var bd=new T.Mesh(new T.BoxGeometry(1.3,.08,.12),new T.MeshStandardMaterial({color:0x2a2a2e,roughness:.4,metalness:.6}));bd.position.y=y;g.add(bd);});
  var kb=new T.Mesh(new T.SphereGeometry(.06,8,6),new T.MeshStandardMaterial({color:0xd9a441,metalness:.7,roughness:.3}));kb.position.set(.45,1.1,.08);g.add(kb);var kb2=kb.clone();kb2.position.z=-.08;g.add(kb2);
  var lockT=C.canvasTex(128,128,function(c,w,h){c.fillStyle='#14102a';c.fillRect(0,0,w,h);c.fillStyle='#ffe9b0';c.font='64px Arial';c.textAlign='center';c.textBaseline='middle';c.fillText('🔒',w/2,h/2+4);});
  var lk=new T.Mesh(new T.PlaneGeometry(.3,.3),new T.MeshBasicMaterial({map:lockT}));lk.position.set(0,1.45,.07);g.add(lk);
  anims.push(function(){var m=C.me;g.visible=!(m&&m.inv&&m.inv.key);});
})();

/* ================= שדרוגים: משחקונים ופרטים חיים (basement) ================= */
(function(){
  var F=function(id){(C.feats=C.feats||[]).push('basement:'+id);};
  var SM={};function sm(hex,r,m){var k=hex+'_'+(r||.8)+'_'+(m||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:hex,roughness:r==null?.8:r,metalness:m||0}));}
  function mesh(g,m,par,x,y,z){var o=new T.Mesh(g,m);o.position.set(x||0,y||0,z||0);par.add(o);return o;}
  var gBox=new T.BoxGeometry(1,1,1),gCyl=new T.CylinderGeometry(1,1,1,12),gSph=new T.SphereGeometry(1,10,8);
  function bx(par,m,w,h,d,x,y,z){var o=mesh(gBox,m,par,x,y,z);o.scale.set(w,h,d);return o;}
  function cy(par,m,r,h,x,y,z){var o=mesh(gCyl,m,par,x,y,z);o.scale.set(r,h,r);return o;}
  function sp(par,m,rx,ry,rz,x,y,z){var o=mesh(gSph,m,par,x,y,z);o.scale.set(rx,ry,rz);return o;}
  function grp(x,y,z,ry){var g=new T.Group();g.position.set(x,FY+y,z);g.rotation.y=ry||0;scene.add(g);return g;}
  var toastN={};function say(k,arr){toastN[k]=((toastN[k]||0)+1);C.toast(arr[(toastN[k]-1)%arr.length]);}
  var wood=sm(0x6b4528,.85),dwood=sm(0x4a3018,.9),iron=sm(0x2e2e32,.5,.6),brass=sm(0xc79a3b,.35,.7),red=sm(0xa23a2a,.6);

  /* 1. מסדרון: שעון קיר אמיתי עם מחוגים שזזים */
  (function(){
    var g=grp(1.7,2.45,18.16,0);
    var face=C.canvasTex(256,256,function(c,w,h){c.fillStyle='#3a2410';c.beginPath();c.arc(128,128,126,0,6.3);c.fill();c.fillStyle='#efe3c2';c.beginPath();c.arc(128,128,112,0,6.3);c.fill();
      c.fillStyle='#2a1a0a';c.font='bold 30px Arial';c.textAlign='center';c.textBaseline='middle';for(var i=1;i<=12;i++){var a=i/12*6.2832;c.fillText(String(i),128+Math.sin(a)*86,128-Math.cos(a)*86);}
      for(var j=0;j<60;j++){var b=j/60*6.2832;c.fillRect(128+Math.sin(b)*104-1,128-Math.cos(b)*104-1,j%5?2:4,j%5?2:4);}});
    var pl=mesh(new T.CircleGeometry(.3,24),new T.MeshBasicMaterial({map:face}),g,0,0,.01);
    var rim=mesh(new T.TorusGeometry(.3,.025,6,24),brass,g,0,0,.01);
    var hh=new T.Group(),mh=new T.Group();g.add(hh);g.add(mh);hh.position.z=.02;mh.position.z=.03;
    bx(hh,iron,.025,.15,.01,0,.07,0);bx(mh,iron,.015,.23,.01,0,.11,0);
    var lastM=-1;anims.push(function(){var d=new Date(),m=d.getMinutes();if(m===lastM)return;lastM=m;mh.rotation.z=-m/60*6.2832;hh.rotation.z=-((d.getHours()%12)+m/60)/12*6.2832;});
    hit(1.7,2.45,18.4,.5,['שעון קיר ישן ⏰ שמראה את הזמן האמיתי. מתחתיו כתוב: "הזמן בורח, הנרות נגמרים".','מחוג הדקות זז לאט. מי שהלך לאיבוד במרתף יכול לפחות לדעת מתי.']);
    F('hall-clock');
  })();

  /* 2. יקב: ברז חבית — ממלאים כוס מיץ ענבים */
  (function(){
    var g=grp(-6.5,0,21.85,0);/* על הקיר הצפוני, פונה דרומה */
    bx(g,dwood,.5,.06,.4,0,.78,.1);bx(g,wood,.04,.78,.04,-.2,.39,.2);bx(g,wood,.04,.78,.04,.2,.39,.2);
    cy(g,wood,.16,.25,0,1.0,-.05).rotation.x=PI/2;
    var tapG=new T.Group();tapG.position.set(0,.98,.09);g.add(tapG);cy(tapG,brass,.018,.1,0,0,.04).rotation.x=PI/2;var hd=bx(tapG,red,.1,.02,.02,0,.04,.08);
    var cup=cy(g,sm(0xd8d0c0,.4),.05,.1,0,.86,.17);
    var fill=cy(g,sm(0x6a1a5a,.2),.044,.1,0,.81,.17);fill.scale.y=.001;
    var stream=cy(g,sm(0x6a1a5a,.2),.006,.12,0,.92,.15);stream.visible=false;
    var lvl=0,pour=0;
    C.items.btap=function(){if(lvl>=1){say('tap',['הכוס מלאה. מישהו כבר שתה, אז הזמן לפנות לרצפה.']);lvl=0;C.sfx('pick');return;}pour=.9;lvl=Math.min(1,lvl+.34);C.sfx('chat');
      if(lvl>=1)C.toast('הכוס מלאה במיץ ענבים 🍇 לחיים! (לחיצה נוספת מרוקנת)');else C.toast('מוזגים... '+Math.round(lvl*100)+'%');};
    var h=ihit('btap',-6.5,1.0,22.2,.55);
    anims.push(function(t,dt){if(pour>0){pour-=.016;stream.visible=pour>0;hd.rotation.z=1.2;}else{stream.visible=false;hd.rotation.z=0;}fill.scale.y=Math.max(.001,fill.scale.y+(lvl*.085-fill.scale.y)*.1);fill.position.y=.8+fill.scale.y*.5;});
    F('cellar-tap');
  })();

  /* 3. יקב: עכביש יורד על חוט */
  (function(){
    var g=grp(-7.2,0,24.6,0);var th=cy(g,sm(0xcccccc,1),.003,1,0,2.7,0);var body=sp(g,sm(0x111111,.6),.04,.035,.045,0,2,0);
    for(var i=0;i<4;i++){[-1,1].forEach(function(s){var l=bx(g,sm(0x111111,.6),.05,.004,.004,s*.045,2,(i-1.5)*.02);l.userData.s=s;});}
    var h=hit(-7.2,2.1,24.6,.4,['עכביש קטן 🕷️ יורד על חוט משי. אל תפחדו, הוא רק בא לראות איך הולכת החידה.','העכביש ארג רשת בין שתי חביות. השכר שלו: זבובים וסודות.']);
    anims.push(function(t){var y=2.2+Math.sin(t*.35)*.7;body.position.y=y;th.position.y=(3.2+y)/2;th.scale.set(.003,3.2-y,.003);g.children.forEach(function(c,i){if(i>2)c.position.y=y;});h.position.y=FY+y;});
    F('cellar-spider');
  })();

  /* 4. דוודים: גלגל שסתום ומד לחץ — שומרים על האזור הירוק */
  (function(){
    var g=grp(4.55,1.5,28.4,-PI/2);
    var gf=C.canvasTex(256,256,function(c,w,h){c.fillStyle='#e8e0c8';c.beginPath();c.arc(128,128,124,0,6.3);c.fill();c.lineWidth=18;
      [[-1.2,-.12,'#d8a020'],[-.12,.6,'#3a8a3a'],[.6,1.2,'#b02020']].forEach(function(z){c.strokeStyle=z[2];c.beginPath();c.arc(128,128,96,z[0]-PI/2,z[1]-PI/2,false);c.stroke();});
      c.fillStyle='#222';c.font='bold 26px Arial';c.textAlign='center';c.fillText('לחץ',128,190);});
    mesh(new T.CircleGeometry(.2,24),new T.MeshBasicMaterial({map:gf}),g,0,.38,.015);mesh(new T.TorusGeometry(.2,.02,6,24),iron,g,0,.38,.015);
    var nd=new T.Group();nd.position.set(0,.38,.025);g.add(nd);bx(nd,red,.012,.17,.006,0,.08,0);sp(nd,iron,.02,.02,.02,0,0,0);
    var wheel=new T.Group();wheel.position.set(0,-.1,.06);g.add(wheel);var tr=mesh(new T.TorusGeometry(.14,.018,6,16),red,wheel,0,0,0);bx(wheel,red,.28,.02,.02,0,0,0);bx(wheel,red,.02,.28,.02,0,0,0);cy(g,iron,.025,.12,0,-.1,.0).rotation.x=PI/2;
    var P=.1,okT=0,rot=0,steam=0;
    var stm=new T.Sprite(new T.SpriteMaterial({map:GLOW,color:0xffffff,blending:T.AdditiveBlending,depthWrite:false,transparent:true,opacity:0}));stm.position.set(0,.5,.3);stm.scale.set(.6,.6,1);g.add(stm);
    C.items.bvalve2=function(){P+=.17;rot+=.8;C.sfx('chat');
      if(P>=1){P=.15;steam=1;C.sfx('bad');C.toast('פששש! 💨 הלחץ עבר את הגבול והשסתום נפתח. מתחילים מחדש.');return;}
      if(P>=.45&&P<=.75){C.toast('הלחץ באזור הירוק, מחזיקים! ('+Math.round(okT/3*100)+'%)');}else C.toast(P<.45?'הלחץ עדיין נמוך. סובבו שוב.':'הלחץ גבוה מדי, חכו שירד.');};
    ihit('bvalve2',4.2,1.45,28.4,.6);
    anims.push(function(t){P=Math.max(0,P-.0022);nd.rotation.z=-(-1.2+P*2.4);wheel.rotation.z+=(rot-wheel.rotation.z)*.15;
      if(P>=.45&&P<=.75){okT+=.016;if(okT>=3){okT=0;P=.1;C.sfx('ok');C.toast('לחץ יציב! 🔥 הדוודים מחממים את המרתף. כל הכבוד.');}}else okT=Math.max(0,okT-.02);
      if(steam>0){steam-=.02;stm.material.opacity=Math.max(0,steam)*.7;stm.scale.set(.6+(1-steam)*1.2,.6+(1-steam)*1.2,1);}else stm.material.opacity=0;});
    F('boiler-pressure');
  })();

  /* 5. מחסן חנוכה: משחק סביבון על השטיח */
  (function(){
    var g=grp(9.5,0,26.3,0);var tray=cy(g,dwood,.4,.03,0,.03,0);cy(g,sm(0x2a5a30,1),.36,.01,0,.05,0);
    var dg=new T.Group();dg.position.y=.2;g.add(dg);var tilt=new T.Group();dg.add(tilt);
    var bm=sm(0x2f5fa8,.5);bx(tilt,bm,.12,.12,.12,0,0,0);var cn=mesh(new T.ConeGeometry(.06,.1,4),bm,tilt,0,-.11,0);cn.rotation.x=PI;cy(tilt,bm,.012,.1,0,.1,0);
    var gelt=0,spin=0,res='',landed=true,tl=0,pot=5;var L=['נ','ג','ה','ש'];
    C.items.bdgame=function(){if(!landed)return;spin=26;landed=false;res=L[Math.floor(Math.random()*4)];tl=0;C.sfx('chat');};
    ihit('bdgame',9.5,.25,26.3,.6);
    var msg={'נ':'נ׳ — "נס": לא קורה כלום. עוברים לתור הבא.','ג':'ג׳ — "גדול": לוקחים את כל הקופה! 🏆','ה':'ה׳ — "היה": לוקחים חצי מהקופה.','ש':'ש׳ — "שם": מכניסים מטבע לקופה.'};
    anims.push(function(t){if(landed)return;tl+=.016;spin*=.985;dg.rotation.y+=spin*.016;var w=Math.min(1,tl/2.4);tilt.rotation.z=Math.max(0,(w-.6))*1.25*Math.sin(tl*20)*.3+Math.max(0,w-.7)*.8;
      if(spin<1.2){landed=true;tilt.rotation.z=1.35;tilt.rotation.x=0;
        if(res==='ג'){gelt+=pot;pot=0;}else if(res==='ה'){var q=Math.floor(pot/2);gelt+=q;pot-=q;}else if(res==='ש'){pot++;gelt=Math.max(0,gelt-1);}
        if(pot<=0)pot=3;C.sfx(res==='ג'?'ok':'pick');C.toast(msg[res]+'  גלט שלכם: '+gelt+' · קופה: '+pot);
        setTimeout(function(){tilt.rotation.z=0;},1500);}});
    F('storage-dreidel-game');
  })();

  /* 6. כספת: מאזניים — מאזנים מטבעות מול משקולת */
  (function(){
    var g=grp(-3.9,0,36.6,PI/2);cy(g,sm(0x777066,.9),.14,.9,0,.45,0);cy(g,sm(0x666059,.9),.2,.05,0,.03,0);
    var beam=new T.Group();beam.position.y=.95;g.add(beam);bx(beam,brass,.9,.025,.025,0,0,0);sp(g,brass,.04,.04,.04,0,.97,0);
    var cL=0,wR=2,tilt=0;
    function pan(side){var p=new T.Group();g.add(p);cy(p,brass,.14,.015,0,0,0);[-1,1].forEach(function(s){bx(p,iron,.004,.28,.004,s*.1,.14,0);});return p;}
    var pl=pan(-1),pr=pan(1);
    var coins=[],wts=[];for(var i=0;i<5;i++){coins.push(cy(pl,sm(0xe0b030,.3,.8),.04,.012,(i%2)*.03-.015,.015+Math.floor(i/2)*.014,(i%2)*.02));wts.push(cy(pr,sm(0x3a3a40,.4,.6),.05,.04,0,.03+i*.045,0));}
    function show(){coins.forEach(function(c,i){c.visible=i<cL;});wts.forEach(function(w,i){w.visible=i<wR;w.scale.set(.055-.002*i,.04,.055-.002*i);});}
    show();
    function chk(){var d=cL-wR;if(cL>0&&d===0){C.sfx('ok');C.toast('המאזניים מאוזנים ⚖️ ' + cL + ' מטבעות מול ' + wR + ' משקולות. צדק!');}else C.toast(d>0?'הצד של המטבעות כבד יותר.':d<0?'הצד של המשקולות כבד יותר.':'המאזניים ריקים.');}
    C.items.bscaleL=function(){cL=(cL+1)%6;show();C.sfx('pick');chk();};C.items.bscaleR=function(){wR=wR%5+1;show();C.sfx('pick');chk();};
    ihit('bscaleL',-3.9,.75,37.0,.3);ihit('bscaleR',-3.9,.75,36.2,.3);
    anims.push(function(){var tgt=Math.max(-.35,Math.min(.35,(cL-wR)*.1));tilt+=(tgt-tilt)*.08;beam.rotation.z=tilt;
      var dy=Math.sin(tilt)*.45;pl.position.set(-.45*Math.cos(tilt),.95+dy-.28,0);pr.position.set(.45*Math.cos(tilt),.95-dy-.28,0);});
    hit(-3.9,.5,36.6,.4,['מאזניים עתיקים ⚖️ של סוחר שמן. "ושקלו באמת" — כתוב על הבסיס.']);
    F('vault-scale');
  })();

  /* 7. כביסה: חבל כביסה עם בגדים מתנדנדים */
  (function(){
    var g=grp(-12.2,0,32.0,0);g.scale.x=.7;var cols=[0xd04040,0x4060d0,0xe0c040,0x40a060,0xf0f0f0,0xc060c0,0x40b0c0];
    var rope=bx(g,sm(0xb8a070,1),4.2,.012,.012,0,2.3,0);bx(g,iron,.05,.1,.05,-2.1,2.3,0);bx(g,iron,.05,.1,.05,2.1,2.3,0);
    var cl=[];cols.forEach(function(c,i){var p=new T.Group();p.position.set(-1.8+i*.6,2.3,0);g.add(p);var o=bx(p,sm(c,.95),i%3===1?.2:.36,i%3===1?.3:.5,.012,0,-.17,0);if(i%3===2)o.scale.set(.4,.22,.012),o.position.y=-.11;cl.push(p);});
    hit(-12.2,1.9,32.2,.9,['חבל כביסה עם גרביים, חולצות וצעיף מנצח 🧦. בגד אחד נראה כמו דגל של אומה שלא הוכרה.','גרב אחת תמיד חסרה. אולי הסוד של הכספת קשור לגרב. לא.']);
    anims.push(function(t){for(var i=0;i<cl.length;i++)cl[i].rotation.z=Math.sin(t*1.3+i*.9)*.09;});
    F('laundry-line');
  })();

  /* 8. מעבר סודי: עטלף שעף במעגלים */
  (function(){
    var g=new T.Group();scene.add(g);var bm=sm(0x1a1a1e,.8);sp(g,bm,.05,.035,.07,0,0,0);var wl=bx(g,bm,.22,.006,.07,-.12,0,0),wr=bx(g,bm,.22,.006,.07,.12,0,0);
    var h=hit(9.5,2.4,34,.5,['עטלף ער 🦇 מתעופף במעגלים. הוא מחפש חרקים או מוצא יציאה.','העטלף עף מעל הראש, צווח ופונה לשמאל. כמו כולנו בבוקר.']);
    anims.push(function(t){var a=t*1.1,x=9.5+Math.cos(a)*2.1,z=34+Math.sin(a)*1.7,y=2.4+Math.sin(t*2)*.2;g.position.set(x,FY+y,z);g.rotation.y=-a;var f=Math.sin(t*16)*.7;wl.rotation.z=f;wr.rotation.z=-f;wl.position.y=Math.sin(f)*.08;wr.position.y=Math.sin(f)*.08;h.position.set(x,FY+y,z);});
    F('secret-bat');
  })();
/* ================= תוספות ריצה 8: עכביש, טיפות ונצנוצים ================= */
(function(){
  var gDrop=new T.SphereGeometry(1,6,5),mDrop=new T.MeshBasicMaterial({color:0xa8d4f0,transparent:true,opacity:.85}),gRing=new T.RingGeometry(.8,1,16);
  /* טיפה נופלת + אדווה: x,z מיקום; yTop,yBot גובה (מקומי); per=מחזור בשניות */
  function drip(x,z,yTop,yBot,per,ph,rad){
    var d=new T.Mesh(gDrop,mDrop);d.scale.set(.011,.018,.011);d.position.set(x,yTop+FY,z);scene.add(d);
    var rm=new T.MeshBasicMaterial({color:0xcfe8f8,transparent:true,opacity:0,depthWrite:false,side:T.DoubleSide});
    var rg=new T.Mesh(gRing,rm);rg.rotation.x=-PI/2;rg.position.set(x,yBot+FY+.004,z);rg.visible=false;scene.add(rg);
    anims.push(function(t){var k=((t+ph)%per)/per;
      if(k<.55){var u=k/.55;d.visible=true;d.position.y=yTop+FY-(yTop-yBot)*u*u;rg.visible=false;}
      else{d.visible=false;var v=(k-.55)/.45;rg.visible=true;var sc=.01+v*rad;rg.scale.set(sc,sc,1);rm.opacity=.6*(1-v);}});
  }
  drip(-13.44,33.0,1.24,.99,2.6,0,.1);
  /* תיקון: אגן הכיור היה קבור בתוך הלוח. מוסיפים אגן מים כהה וחישוק על פני הלוח */
  var bm=new T.MeshStandardMaterial({color:0x1a2c38,roughness:.15,metalness:.4}),bs=new T.Mesh(new T.BoxGeometry(.5,.012,1.4),bm);bs.position.set(-13.5,FY+.986,33.0);scene.add(bs);
  var rimm=new T.MeshStandardMaterial({color:0x9a9488,roughness:.8});[[.56,.03,.05,0,-.72],[.56,.03,.05,0,.72],[.05,.03,1.5,-.27,0],[.05,.03,1.5,.27,0]].forEach(function(q){var m=new T.Mesh(new T.BoxGeometry(q[0],q[1],q[2]),rimm);m.position.set(-13.5+q[3],FY+.995,33.0+q[4]);scene.add(m);});          /* ברז הכיור בחדר הכביסה */
  drip(7.8,35.5,3.1,.012,3.3,1.1,.16);          /* טיפה מהתקרה לשלולית במעבר הסודי */
  /* עכביש יורד על חוט בתא היין */
  var sp=new T.Group(),mb=new T.MeshBasicMaterial({color:0x151215}),sx=-6.4,sz=28.6;
  var bd=new T.Mesh(gDrop,mb);bd.scale.set(.03,.026,.034);sp.add(bd);var ab=new T.Mesh(gDrop,mb);ab.scale.set(.026,.024,.04);ab.position.z=-.045;sp.add(ab);
  var lg=new T.BoxGeometry(.07,.004,.004);[-1,1].forEach(function(sd){[-.02,0,.02,.04].forEach(function(zz,i){var l=new T.Mesh(lg,mb);l.position.set(sd*.05,-.008,zz-.01);l.rotation.z=sd*(.5+i*.08);l.rotation.y=sd*(i-1.5)*.35;sp.add(l);});});
  var th=new T.Mesh(new T.CylinderGeometry(.0015,.0015,1,3),new T.MeshBasicMaterial({color:0xdadada,transparent:true,opacity:.6}));scene.add(th);scene.add(sp);
  var sh=hit(sx,2.45,sz,.5,['עכביש 🕷️ קטן יורד על חוט משי. הוא טווה קורים בפינה וכולם פוחדים ממנו, חוץ מהחתול.','אל תיבהלו, הוא ביישן. אפילו הוא יודע שהיין לא אצלו.','"עכביש וקורים", כך אומרת הסבתא על כל מרתף שלא נוקה מאז החג הקודם.']);
  anims.push(function(t){var y=2.55+Math.sin(t*.45)*.32+Math.sin(t*1.7)*.015;sp.position.set(sx+Math.sin(t*.9)*.01,y+FY,sz);sp.rotation.y=t*.6;
    var top=3.2,len=top-y-.03;th.scale.y=len;th.position.set(sx,FY+y+.03+len/2,sz);sh.position.set(sx,FY+y,sz);});
  /* נצנוצים מעל ארון התצוגה בכספת */
  var tw=[[4.32,1.26,35.9,.16],[4.34,1.36,36.4,.12],[4.3,1.2,36.7,.14]].map(function(q,i){return {s:halo(q[0],q[1],q[2],q[3],0xfff0b0,.0),b:q[3],ph:i*2.1};});
  anims.push(function(t){tw.forEach(function(w){var v=Math.max(0,Math.sin(t*1.3+w.ph));v=v*v*v;w.s.material.opacity=.85*v;var sc=w.b*(.6+.7*v);w.s.scale.set(sc,sc,1);});});
})();
/* ================= ריצה 9: שבעה שדרוגים נוספים במרתף ================= */
(function(){
  var glass=new T.MeshStandardMaterial({color:0xbfe0e8,roughness:.1,metalness:.1,transparent:true,opacity:.28,depthWrite:false});
  var white=sm(0xf0ece4,.7),cream=sm(0xe4d2a8,.8),cop=sm(0xb0683a,.4,.7);
  var copD=new T.MeshStandardMaterial({color:0xb0683a,roughness:.4,metalness:.7,side:T.DoubleSide});

  /* 1. מסדרון: פעמון נחושת על זרוע ברזל, מצלצל בלחיצה */
  (function(){
    var g=grp(-2.0,2.55,18.55,0);
    bx(g,iron,.05,.05,.5,0,0,-.2);bx(g,iron,.05,.3,.04,0,-.14,-.42);
    var pv=new T.Group();pv.position.set(0,0,0);g.add(pv);
    var bell=new T.Mesh(new T.LatheGeometry([[.03,.12],[.05,.11],[.07,.04],[.1,-.06],[.14,-.16],[.16,-.2],[.13,-.2]].map(function(p){return new T.Vector2(p[0],p[1]);}),14),copD);
    bell.position.y=-.1;pv.add(bell);cy(pv,iron,.012,.1,0,.1,0);sp(pv,iron,.025,.025,.025,0,-.3,0);
    pv.position.y=-.08;
    var sw=0,ph=0,ring=0;
    C.items.bbell=function(){sw=.55;ring=1;C.sfx('ok');say('bell',['דנג! 🔔 הפעמון מצלצל בכל המרתף. מישהו בקומה למעלה בטח הרים גבות.','דינג־דונג! 🔔 הצליל מהדהד במסדרון. מישהו כתב על הפעמון: "לצלצל רק בחג".']);};
    ihit('bbell',-2.0,2.2,18.9,.55);
    anims.push(function(t){if(sw>.002){sw*=.985;ph+=.3;pv.rotation.x=Math.sin(ph)*sw;}else{sw=0;pv.rotation.x=0;}});
    F('hall-bell');
  })();

  /* 2. יקב: עכבר רץ לאורך הקיר, בורח בלחיצה */
  (function(){
    var g=new T.Group();scene.add(g);var gm=sm(0x8a8580,.9),pk2=sm(0xd9a0a0,.9);
    g.scale.set(1.5,1.5,1.5);var bd=sp(g,gm,.03,.025,.06,0,.03,0);var hd=sp(g,gm,.02,.02,.03,0,.035,.065);sp(g,pk2,.006,.006,.006,0,.035,.095);
    sp(g,pk2,.012,.012,.004,-.016,.055,.055);sp(g,pk2,.012,.012,.004,.016,.055,.055);
    var tail=cy(g,pk2,.003,.12,0,.02,-.12);tail.rotation.x=PI/2-.15;
    var cx=-11.9,z=29.45,tt=0,panic=0,lt=-1;
    var h2=ihit('bmouse',cx,.1,z,.4);
    C.items.bmouse=function(){panic=2.2;C.sfx('pick');say('mouse',['צ׳יק צ׳יק! 🐭 העכבר נבהל ורץ לחור. הוא רק חיפש גבינה מהשולחן.','העכבר עצר, הסתכל עליך, ורץ. הוא בטוח שאתה הוא האשם בחוסר הגבינה.']);};
    anims.push(function(t){var d=lt<0?.016:Math.min(.1,t-lt);lt=t;if(panic>0)panic-=d;tt+=d*(panic>0?4:1);
      var s=Math.sin(tt*.45),x=cx+.85*Math.max(-1,Math.min(1,s*1.8)),mv=Math.abs(Math.cos(tt*.45))*(Math.abs(s*1.8)<1?1:0);
      g.position.set(x,FY+.012,z);g.rotation.y=Math.cos(tt*.45)>0?PI/2:-PI/2;tail.rotation.z=Math.sin(tt*14)*.5*mv;bd.position.y=.03+Math.sin(tt*30)*.003*mv;
      h2.position.set(x,FY+.1,z);});
    F('cellar-mouse');
  })();

  /* 3. דוודים: נורת אזהרה מסתובבת על הקיר המזרחי */
  (function(){
    var g=grp(4.7,2.0,25.0,-PI/2);
    bx(g,iron,.2,.05,.2,0,0,0);
    var dm=new T.MeshStandardMaterial({color:0xaa1010,emissive:0xff2010,emissiveIntensity:.6,roughness:.3,transparent:true,opacity:.9});
    var dome=new T.Mesh(new T.SphereGeometry(.09,10,8,0,PI*2,0,PI/2),dm);dome.position.y=.025;g.add(dome);
    var rot=new T.Group();rot.position.y=.07;g.add(rot);bx(rot,sm(0xffb0a0,.4),.12,.012,.02,0,0,0);
    var hl=halo(4.5,2.1,25.0,.8,0xff3018,.4);var on=true;
    C.items.bbeacon=function(){on=!on;C.sfx(on?'ok':'pick');C.toast(on?'נורת האזהרה מהבהבת שוב 🚨 הכול כרגיל. כמעט.':'כיבית את נורת האזהרה. מישהו בטח יתפלא למה פתאום שקט.');};
    ihit('bbeacon',4.5,2.1,25.0,.5);
    anims.push(function(t){rot.rotation.y=t*5;var v=on?.5+.5*Math.sin(t*5):0;dm.emissiveIntensity=.15+.9*v;hl.material.opacity=.55*v;});
    F('boiler-beacon');
  })();

  /* 4. מחסן: שולחן קטן עם צלחת סופגניות, לוחצים ואוכלים */
  (function(){
    var g=grp(8.3,0,28.7,0);
    cy(g,dwood,.4,.04,0,.72,0);cy(g,wood,.04,.72,0,.36,0);cy(g,dwood,.22,.03,0,.015,0);
    cy(g,cream,.22,.015,0,.75,0);
    var sf=[],jam=sm(0xa01830,.5),dough=sm(0xc88a3a,.8);
    [[-.09,-.06],[.1,-.05],[0,.1],[-.1,.09],[.1,.1]].forEach(function(p,i){var s=new T.Group();s.position.set(p[0]*1.1,.79,p[1]*1.1);g.add(s);sp(s,dough,.07,.03,.07,0,0,0);sp(s,white,.045,.012,.045,0,.022,0);sp(s,jam,.012,.008,.012,.02,.03,.01);s.visible=i<4;sf.push(s);});
    var left=4;
    C.items.bsufg=function(){if(left>0){left--;sf[left].visible=false;C.sfx('pick');say('sf',['נאם! 🍩 סופגנייה עם ריבה. נשארו '+left+'. אבקת סוכר על כל המסדרון.','הריבה נזלה על החולצה. שווה את זה. נשארו '+left+' סופגניות.']);}
      else{left=4;sf.forEach(function(s,i){s.visible=i<4;});C.sfx('ok');C.toast('מישהו הוסיף צלחת סופגניות חדשה 🍩 יש שוב ארבע.');}};
    ihit('bsufg',8.3,.85,28.7,.5);
    F('storage-sufganiyot');
  })();

  /* 5. כביסה: מכונת כביסה עם תוף מסתובב וחלון זכוכית */
  (function(){
    var g=grp(-5.62,0,31.7,-PI/2);/* פונה מערבה */
    bx(g,sm(0xdcdcd4,.5),.7,.92,.55,0,.46,0);bx(g,sm(0xbcbcb4,.5),.7,.12,.02,0,.86,.28);
    cy(g,iron,.2,.04,0,.45,.285).rotation.x=PI/2;
    var dr=new T.Group();dr.position.set(0,.45,.28);g.add(dr);
    var inner=new T.Mesh(new T.CircleGeometry(.17,16),new T.MeshBasicMaterial({color:0x5a7480}));inner.position.z=.002;dr.add(inner);
    var cl=new T.Group();dr.add(cl);[[0xd04040,.08,.03],[0x4060d0,-.07,.06],[0xe0c040,.02,-.08],[0x40a060,-.06,-.05]].forEach(function(c){bx(cl,new T.MeshBasicMaterial({color:c[0]}),.08,.07,.01,c[1],c[2],.006);});
    var gl=new T.Mesh(new T.CircleGeometry(.17,16),glass);gl.position.z=.012;dr.add(gl);
    var kn=cy(g,brass,.03,.02,.2,.86,.29);kn.rotation.x=PI/2;
    var run=false,spd=0;
    C.items.bwasher=function(){run=!run;C.sfx(run?'chat':'pick');C.toast(run?'המכונה פועלת 🧺 בום, בום, בום. הגרב האבודה כנראה בפנים.':'המכונה נעצרה. בפנים נשארו שלוש גרביים, כולן שמאליות.');};
    ihit('bwasher',-5.9,.5,31.7,.55);
    anims.push(function(t){spd+=((run?4:0)-spd)*.05;if(spd>.01){cl.rotation.z+=spd*.016;g.position.x=-5.62+Math.sin(t*40)*.002*(spd/4);}});
    F('laundry-washer');
  })();

  /* 6. כספת: מצלמת אבטחה סורקת את החדר */
  (function(){
    var g=grp(4.68,2.75,31.8,-PI/2);
    bx(g,iron,.1,.1,.04,0,0,0);bx(g,iron,.03,.03,.2,0,-.03,.1);
    var pan=new T.Group();pan.position.set(0,-.06,.2);g.add(pan);bx(pan,sm(0xcfcfcf,.4,.3),.1,.08,.2,0,-.03,.05);cy(pan,sm(0x111114,.2),.03,.02,0,-.03,.17).rotation.x=PI/2;
    var led=sp(pan,sm(0xff2020,.3),.012,.012,.012,.03,.02,.0);
    var m=new T.MeshBasicMaterial({color:0xff2020});led.material=m;
    C.items.bcam=function(){C.sfx('bad');say('cam',['המצלמה מסתובבת אליך 📹 ומבטיחה לא לספר לאף אחד. כמעט.','על המצלמה פתק: "מצלמה מזויפת". המצלמה לא מסכימה.']);};
    ihit('bcam',4.45,2.7,31.9,.55);
    anims.push(function(t){pan.rotation.y=Math.sin(t*.5)*.9;m.color.setRGB(Math.sin(t*4)>0?1:.25,.1,.1);});
    F('vault-camera');
  })();

  /* 7. מעבר סודי: צנצנת גחליליות על ארגז */
  (function(){
    var g=grp(11.7,0,31.5,0);
    bx(g,dwood,.45,.4,.45,0,.2,0);
    cy(g,glass,.09,.2,0,.5,0);cy(g,iron,.092,.02,0,.61,0);cy(g,iron,.092,.015,0,.395,0);
    var ff=[];for(var i=0;i<4;i++){var s=new T.Sprite(new T.SpriteMaterial({map:GLOW,color:0xd8ff60,blending:T.AdditiveBlending,depthWrite:false,transparent:true,opacity:.8}));s.scale.set(.09,.09,1);g.add(s);ff.push(s);}
    var bright=0;
    C.items.bjar=function(){bright=1;C.sfx('pick');say('jar',['צנצנת גחליליות ✨ הן מאירות אחרי כל טפיחה. אחת מהן נראית כמו נר חנוכה קטן.','הגחליליות רוקדות. לא עוצרים אותן, הן רק מבקשות לראות את המעבר.']);};
    ihit('bjar',11.7,.5,31.5,.45);
    anims.push(function(t){bright*=.97;for(var i=0;i<4;i++){var a=t*.7+i*1.6;ff[i].position.set(Math.sin(a)*.06,.5+Math.sin(t*1.3+i*2)*.07,Math.cos(a*1.3)*.06);ff[i].material.opacity=Math.max(.15,(.4+.4*Math.sin(t*3+i*1.9))*(.6+bright));}});
    F('secret-jar');
  })();
})();
})();

/* ================= ריצה שעתית: 7 תוספות למרתף ================= */
(function(){
  var F=function(k,room){C.feat=C.feat||{};C.feat['basement_'+k]=room;(C.feats=C.feats||[]).push('basement:'+k);};
  var SM={};function sm(hex,r,m){var k=hex+'_'+(r==null?.8:r)+'_'+(m||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:hex,roughness:r==null?.8:r,metalness:m||0}));}
  function mesh(g,m,par,x,y,z){var o=new T.Mesh(g,m);o.position.set(x||0,y||0,z||0);par.add(o);return o;}
  var gBox=new T.BoxGeometry(1,1,1),gCyl=new T.CylinderGeometry(1,1,1,12),gSph=new T.SphereGeometry(1,10,8);
  function bx(par,m,w,h,d,x,y,z){var o=mesh(gBox,m,par,x,y,z);o.scale.set(w,h,d);return o;}
  function cy(par,m,r,h,x,y,z){var o=mesh(gCyl,m,par,x,y,z);o.scale.set(r,h,r);return o;}
  function sp(par,m,rx,ry,rz,x,y,z){var o=mesh(gSph,m,par,x,y,z);o.scale.set(rx,ry,rz);return o;}
  function grp(x,y,z,ry){var g=new T.Group();g.position.set(x,FY+y,z);g.rotation.y=ry||0;scene.add(g);return g;}
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  var wood=sm(0x6b4528,.85),dwood=sm(0x4a3018,.9),iron=sm(0x2e2e32,.5,.6),brass=sm(0xc79a3b,.35,.7);
  function alive(u){return u.bx&&u.bx.parentNode&&u.bx.parentNode.parentNode;}

  /* 1. חדר הכביסה: מכונת כביסה + משחק "תוכנית כביסה" */
  (function(){
    var g=grp(-13.25,0,36.3,PI/2);var spin=0;
    bx(g,sm(0xe8e8ea,.4),.75,.95,.65,0,.48,0);bx(g,sm(0xb8bcc4,.5),.75,.12,.65,0,1.0,0);
    var door=cy(g,sm(0x9aa4b0,.3,.5),.24,.05,0,.5,.34);door.rotation.x=PI/2;
    var glass=cy(g,sm(0x2a4a6a,.1,.2),.19,.06,0,.5,.355);glass.rotation.x=PI/2;
    var drum=new T.Group();drum.position.set(0,.5,.37);g.add(drum);bx(drum,sm(0xd04040,.9),.2,.07,.02,0,0,0);bx(drum,sm(0x4060d0,.9),.07,.2,.02,0,0,0);
    [-.25,.25].forEach(function(s){bx(g,sm(0x666a70,.5,.4),.06,.05,.05,s,.03,.28);});
    cy(g,sm(0x222226,.5),.035,.03,.22,.9,.34).rotation.x=PI/2;
    bx(g,sm(0x30ff60,.3),.05,.02,.01,-.22,.92,.335);
    anims.push(function(){if(spin>0.01){spin*=.985;drum.rotation.z+=spin*.2;}});
    C.items.bwash=function(){
      var u=bOvl('🧺 מכונת הכביסה','בחרו לכל בד את הטמפרטורה המתאימה. שלוש נכונות ברצף.');
      var tasks=[['חולצות צמר עדינות','30'],['מגבות כותנה לבנות','60'],['מצעים מלוכלכים','90'],['בגדי ילדים צבעוניים','40'],['צעיף משי','30']];
      var ok=0,msg=bMsg(u.bx),cur=null,row=document.createElement('div');
      var lbl=document.createElement('div');lbl.style.cssText='font-size:18px;margin:6px 0;color:#ffd98a';u.bx.insertBefore(lbl,msg);
      function next(){cur=tasks[Math.floor(Math.random()*tasks.length)];lbl.textContent='כביסה: '+cur[0]+'  ('+ok+'/3)';}
      ['30','40','60','90'].forEach(function(t){row.appendChild(bBtn(t+'°',function(){
        if(!cur)return;
        if(t===cur[1]){ok++;spin=6;C.sfx('pick');if(ok>=3){var d=bReward(20,'b_wash','🧺 כביסה נקייה! המכונה מסתובבת בשמחה. +20 נק׳');if(!d)C.toast('הכביסה כבר נקייה 🧺');u.close();return;}msg.textContent='נכון! עוד '+(3-ok);}
        else{ok=0;C.sfx('bad');msg.textContent='הבגדים התכווצו! מתחילים מחדש.';}
        next();},64));});
      u.bx.insertBefore(row,msg);next();bClose(u);
    };
    ihit('bwash',-13.0,.55,36.3,.5);F('washer','b_laundry');
  })();

  /* 2. המעבר הסודי: קופסת נגינה — משחק זיכרון צלילים */
  (function(){
    var g=grp(11.4,0,37.25,PI);
    bx(g,dwood,.9,.06,.6,0,.8,0);[-.38,.38].forEach(function(s){bx(g,wood,.05,.8,.05,s,.4,-.24);bx(g,wood,.05,.8,.05,s,.4,.24);});
    bx(g,sm(0x7a1f2a,.5),.32,.14,.24,0,.9,0);bx(g,brass,.34,.02,.26,0,.98,0);
    var key=cy(g,brass,.02,.08,.2,.9,0);key.rotation.z=PI/2;var wing=bx(g,brass,.03,.07,.01,.26,.9,0);
    var fig=sp(g,sm(0xf0e0d0,.6),.035,.05,.035,0,1.04,0);
    var run=0;anims.push(function(t){if(run>0){run--;fig.rotation.y+=.2;wing.rotation.x=Math.sin(t*10)*.8;}});
    var cols=['#d94040','#4a78e0','#e8c030','#40b060'];
    C.items.bmusicbox=function(){
      var u=bOvl('🎵 קופסת הנגינה','הקופסה מנגנת צלילים. חזרו עליהם לפי הסדר.');
      var seq=[],pos=0,busy=true,round=0,msg=bMsg(u.bx),btns=[];
      var grid=document.createElement('div');grid.style.cssText='display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:8px 0';u.bx.insertBefore(grid,msg);
      function lit(i,on){btns[i].style.filter=on?'brightness(1.9)':'';btns[i].style.transform=on?'scale(1.06)':'';}
      function play(){busy=true;msg.textContent='מקשיבים...';var k=0;(function step(){if(!alive(u))return;if(k>=seq.length){busy=false;pos=0;msg.textContent='התור שלכם';return;}
        var i=seq[k++];lit(i,true);C.sfx('pick');run=40;setTimeout(function(){lit(i,false);setTimeout(step,260);},420);})();}
      function more(){seq.push(Math.floor(Math.random()*4));round++;setTimeout(play,500);}
      cols.forEach(function(c,i){var b=document.createElement('button');b.style.cssText='height:58px;border-radius:12px;border:3px solid #f4e2b0;font-size:24px;cursor:pointer;background:'+c;b.textContent=['♩','♪','♫','♬'][i];
        b.addEventListener('click',function(){if(busy)return;lit(i,true);setTimeout(function(){lit(i,false);},180);C.sfx('pick');run=30;
          if(i!==seq[pos]){C.sfx('bad');msg.textContent='צליל שגוי. שומעים שוב.';pos=0;busy=true;setTimeout(play,900);return;}
          pos++;if(pos>=seq.length){if(round>=4){var d=bReward(30,'b_musicbox','🎵 הקופסה ניגנה מנגינת חנוכה שלמה! +30 נק׳');if(!d)C.toast('המנגינה שוב נשמעת 🎵');u.close();}else{busy=true;msg.textContent='יפה!';more();}}});
        grid.appendChild(b);btns.push(b);});
      bClose(u);more();
    };
    ihit('bmusicbox',11.4,.95,37.25,.5);F('musicbox','b_secret');
  })();

  /* 3. יקב: מתלה יינות */
  (function(){
    var g=grp(-7.0,0,29.5,PI);
    bx(g,dwood,1.9,.06,.4,0,.05,0);bx(g,dwood,.06,1.4,.4,-.95,.7,0);bx(g,dwood,.06,1.4,.4,.95,.7,0);bx(g,dwood,1.9,.06,.4,0,1.4,0);
    var cols=[0x2a4a20,0x4a1a22,0x20381a,0x3a2a14],n=0;
    [.35,.75,1.15].forEach(function(y,r){bx(g,dwood,1.9,.04,.4,0,y-.08,0);for(var i=0;i<6;i++){var m=sm(cols[(i+r)%4],.25,.1);
      var b=cy(g,m,.045,.28,-.75+i*.3,y,0);b.rotation.x=PI/2;var nk=cy(g,m,.016,.12,-.75+i*.3,y,.18);nk.rotation.x=PI/2;
      if(i%2===0)cy(g,sm(0xe8e0c0,.7),.047,.08,-.75+i*.3,y,.03).rotation.x=PI/2;n++;}});
    C.items.bwine=function(){say('wine',['בקבוק משנת "ניצחון המכבים": ריק. מישהו תיקן את התווית.','בקבוק יין צעיר. הוא עוד ילד, תנו לו להבשיל.','"שנה טובה" כתוב על התווית. למה במרתף? לא ברור.','הבקבוק הזה כבד. הגיע הזמן לקידוש.']);C.sfx('pick');};
    ihit('bwine',-7.0,.8,29.3,.9);F('winerack','b_cellar');
  })();

  /* 4. חדר הדוודים: צינור עם אדים */
  (function(){
    var g=grp(4.35,0,28.6,-PI/2);
    var pm=sm(0x7a6a58,.45,.6);cy(g,pm,.07,1.6,0,.8,0);var arm=cy(g,pm,.06,.4,0,1.5,.2);arm.rotation.x=PI/2;
    cy(g,brass,.1,.06,0,1.1,0);cy(g,brass,.1,.06,0,.5,0);var wheel=cy(g,sm(0xa02020,.5),.09,.02,0,1.3,.12);wheel.rotation.x=PI/2;
    var puffs=[];var wm=new T.MeshBasicMaterial({color:0xe8eef2,transparent:true,opacity:.35,depthWrite:false});
    for(var i=0;i<4;i++){puffs.push(sp(g,wm,.05,.05,.05,0,1.5,.4));}
    anims.push(function(t){for(var i=0;i<4;i++){var k=((t*.6+i/4)%1),s=.04+k*.22;puffs[i].scale.set(s,s,s);puffs[i].position.set(0,1.5+k*.7,.4+k*.25);puffs[i].visible=k<.92;}});
    C.items.bsteam=function(){say('steam',['פססס! אדים חמים יוצאים מהצינור 💨. הברז הקטן הזה לא עוזר.','הצינור רועד. מישהו כאן תיקן אותו בקלטת הדבקה.','שוב אדים. החדר הזה תמיד כמו סאונה.']);C.sfx('chat');};
    ihit('bsteam',4.2,1.3,28.6,.5);F('steampipe','b_boiler');
  })();

  /* 5. מחסן חנוכה: מדף כדי שמן עם טיפה נופלת */
  (function(){
    var g=grp(11.8,0,29.45,PI);
    [-.8,.8].forEach(function(s){bx(g,wood,.06,1.5,.4,s,.75,0);});[.4,.85,1.3].forEach(function(y){bx(g,dwood,1.7,.05,.4,0,y,0);});
    var jm=[sm(0xb06a2a,.6),sm(0x8a4a20,.6),sm(0xc08040,.6)];
    [.4,.85].forEach(function(y,r){for(var i=0;i<5;i++){var m=jm[(i+r)%3];sp(g,m,.09,.12,.09,-.62+i*.31,y+.15,0);cy(g,m,.04,.06,-.62+i*.31,y+.28,0);cy(g,sm(0xd8c8a0,.8),.045,.02,-.62+i*.31,y+.32,0);}});
    var drop=sp(g,sm(0xe0c040,.1,.3),.012,.02,.012,0,.8,.1),jar=sp(g,jm[0],.09,.12,.09,0,1.45,0);cy(g,jm[0],.04,.06,0,1.58,0);
    anims.push(function(t){var k=(t*.7)%1;drop.position.set(.0,1.3-k*k*.85,.14);drop.visible=k>.1;});
    C.items.boil=function(){say('oil',['צנצנת שמן זית זך. בדיוק מה שצריך לנר שמיני.','שמן מכבים! טיפה אחת כבר טופטפה על המדף.','הצנצנת עטופה בחותם של כוהן גדול. כמעט.']);C.sfx('pick');};
    ihit('boil',11.8,.9,29.3,.9);F('oilshelf','b_storage');
  })();

  /* 6. כספת: תיבת מטבעות מנצנצת */
  (function(){
    var g=grp(3.7,0,37.0,PI);
    bx(g,wood,.9,.4,.55,0,.2,0);bx(g,brass,.92,.05,.57,0,.4,0);bx(g,brass,.06,.4,.57,-.3,.2,0);bx(g,brass,.06,.4,.57,.3,.2,0);
    var lid=new T.Group();lid.position.set(0,.42,-.27);g.add(lid);var lo=bx(lid,dwood,.9,.06,.55,0,.03,.27);lo.rotation.x=0;lid.rotation.x=-1.0;
    var cm=sm(0xe0b030,.3,.8);for(var i=0;i<14;i++){sp(g,cm,.07,.012,.07,-.3+(i%5)*.15,.42+Math.floor(i/5)*.015,-.12+Math.floor(i/5)*.14).rotation.z=((i*37)%10-5)*.03;}
    var gl=[];var gm=new T.MeshBasicMaterial({color:0xfff6c0,transparent:true,opacity:.9,depthWrite:false});
    for(var j=0;j<3;j++)gl.push(bx(g,gm,.05,.05,.005,-.25+j*.25,.6,.05));
    anims.push(function(t){for(var j=0;j<3;j++){var s=Math.max(0,Math.sin(t*2.2+j*2.1));s=s*s;gl[j].scale.set(.06*s,.06*s,.005);gl[j].rotation.z=t*2+j;gl[j].position.y=.5+s*.12;}});
    C.items.bcoins=function(){say('coins',['תיבה מלאה במטבעות זהב מצופים בשוקולד 🪙. כמעט.','המטבעות מנצנצים. תכף תיגשו לנגוס.','מטבע "דמי חנוכה" משנת 5640. שווה הרבה.']);C.sfx('pick');};
    ihit('bcoins',3.7,.5,36.9,.6);F('coinchest','b_vault');
  })();

  /* 7. מסדרון: פסל אביר שראשו נע */
  (function(){
    var g=grp(-3.4,0,18.75,0);var sv=sm(0x8a9098,.35,.7);
    bx(g,sm(0x555555,.9),.5,.1,.5,0,.05,0);[-.1,.1].forEach(function(s){bx(g,sv,.1,.6,.12,s,.4,0);});
    bx(g,sv,.36,.5,.2,0,1.0,0);[-.24,.24].forEach(function(s){bx(g,sv,.09,.45,.1,s,.98,0);});
    var head=new T.Group();head.position.y=1.38;g.add(head);sp(head,sv,.1,.12,.1,0,.02,0);bx(head,sm(0x101014,.5),.12,.02,.02,0,.02,.09);bx(head,sm(0xb02020,.8),.02,.1,.12,0,.17,-.02);cy(g,sv,.05,.06,0,1.28,0);
    bx(g,sm(0xd8d8e0,.3,.8),.03,.9,.01,.32,.8,.05);bx(g,brass,.14,.03,.03,.32,.4,.05);
    var shield=bx(g,sm(0x2a3a8a,.5),.04,.3,.26,-.3,1.0,.04);bx(g,sm(0xe0c040,.5),.045,.04,.2,-.3,1.0,.04);
    anims.push(function(t){head.rotation.y=Math.sin(t*.4)*.5;});
    C.items.bknight=function(){say('knight',['אביר מתכת עתיק 🛡️. הראש שלו זז כשאתם לא מסתכלים. כנראה.','"עומד על המשמר מאז 1990". חצי שנה בלי חופשה.','האביר מרים גבה. הוא מתחת לקסדה, אי אפשר לדעת.']);C.sfx('pick');};
    ihit('bknight',-3.4,1.1,18.75,.6);F('knight','basement_hall');
  })();
})();
/* ================= ריצה 9 (basement): חמישה פרטים חדשים ================= */
try{(function(){
  var M={};function mt(h,r,m){var k=h+'_'+r+'_'+m;return M[k]||(M[k]=new T.MeshStandardMaterial({color:h,roughness:r,metalness:m||0}));}
  var gb=new T.BoxGeometry(1,1,1),gc=new T.CylinderGeometry(1,1,1,10),gs=new T.SphereGeometry(1,8,6);
  function add(par,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);par.add(o);return o;}
  function grp(x,y,z,ry){var g=new T.Group();g.position.set(x,FY+y,z);g.rotation.y=ry||0;scene.add(g);return g;}
  function feat(id){(C.feat=C.feat||[]).push(id);}
  function label(w,h,tw,th,draw){var tx=C.canvasTex(tw,th,draw);return new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tx}));}

  /* 1. חדר הכביסה: סל כביסה עם מגבת וקרש כביסה נשען על הקיר */
  try{var g1=grp(-6.2,0,37.2,0);
    add(g1,gc,mt(0x9a7840,.9),.3,.5,.3,0,.25,0);add(g1,gc,mt(0x6b4a22,.9),.31,.04,.31,0,.5,0);
    add(g1,gs,mt(0xe8e4d8,1),.26,.09,.26,0,.52,0);add(g1,gb,mt(0x4a78a8,1),.18,.02,.1,.04,.6,.02);
    var wb=new T.Group();wb.position.set(.62,.36,.38);wb.rotation.x=-.18;g1.add(wb);
    add(wb,gb,mt(0x8a6038,.85),.3,.72,.03,0,0,0);[-.2,-.1,0,.1,.2].forEach(function(y){add(wb,gb,mt(0x9aa0a4,.4,.7),.24,.012,.012,0,y,.02);});
    hit(-6.2,.6,37.2,.5,['סל כביסה עם מגבת כחולה 🧺 וקרש כביסה ישן. כביסה ידנית זה שרירים של חנוכייה.','הקרש משמש גם כנגינה: טרררר. השכנים לא אהבו.']);
    feat('laundry_basket_washboard');}catch(e){}

  /* 2. חדר הדוודים: דלי פחם ומרית */
  try{var g2=grp(4.2,0,29.3,0);
    add(g2,gc,mt(0x2a2a2e,.5,.6),.22,.36,.22,0,.18,0);add(g2,gc,mt(0x1a1a1c,.9),.2,.02,.2,0,.37,0);
    for(var i=0;i<7;i++){add(g2,gs,mt(0x141416,.6),.05+(i%3)*.01,.04,.05,Math.cos(i*2.1)*.1,.4+(i%2)*.02,Math.sin(i*2.1)*.1);}
    add(g2,gc,mt(0x2e2e32,.5,.6),.15,.015,.15,0,.36,0);
    var sh=new T.Group();sh.position.set(.3,.5,.12);sh.rotation.z=-.32;g2.add(sh);
    add(sh,gb,mt(0x5a3a1c,.85),.025,.9,.025,0,.1,0);add(sh,gb,mt(0x303034,.5,.6),.16,.02,.2,0,-.4,.06);
    hit(4.2,.5,29.3,.5,['דלי פחם ומרית ליד הדוד 🔥. הדוד אוהב לאכול, והוא אף פעם לא אומר תודה.','הפחם שחור, האש כתומה, והאבא עדיין שואל מי השאיר את הדלת פתוחה.']);
    feat('boiler_coal_bucket');}catch(e){}

  /* 3. הכספת: שלט פליז בעברית על הקיר המזרחי */
  try{var g3=grp(4.76,0,32.1,-PI/2);
    var pl=label(.9,.34,256,96,function(c,w,h){c.fillStyle='#7a5a1c';c.fillRect(0,0,w,h);c.fillStyle='#d9b45a';c.fillRect(6,6,w-12,h-12);c.fillStyle='#4a3208';c.font='bold 30px Arial';c.textAlign='center';c.textBaseline='middle';c.direction='rtl';c.fillText('אוצרות המשפחה',w/2,34);c.font='22px Arial';c.fillText('נא לא לגעת בידיים',w/2,68);});
    pl.position.set(0,1.9,.01);g3.add(pl);[-.4,.4].forEach(function(x){add(g3,gs,mt(0x3a2a0c,.4,.6),.018,.018,.012,x,1.9+.14,.015);add(g3,gs,mt(0x3a2a0c,.4,.6),.018,.018,.012,x,1.9-.14,.015);});
    hit(4.6,1.9,32.1,.5,['שלט פליז: "אוצרות המשפחה, נא לא לגעת בידיים" 🪙. הידיים כבר נגעו, בלי לשאול.','מי כתב את השלט? כנראה מי שכבר איבד מטבע אחד.']);
    feat('vault_brass_plaque');}catch(e){}

  /* 4. המחסן: ערימת ארגזי עץ עם שלט "שביר" */
  try{var g4=grp(6.4,0,29.2,0),cw=mt(0x8a6a3a,.9),cd=mt(0x5a4224,.9);
    [[0,0,.5,0],[.52,0,.45,.1],[.1,.5,.42,-.12]].forEach(function(q){var y=q[1]+.25;add(g4,gb,cw,q[2],.48,q[2],q[0]-.3,y,0).rotation.y=q[3];
      [-1,1].forEach(function(s){var o=add(g4,gb,cd,q[2]+.02,.05,q[2]+.02,q[0]-.3,y+s*.17,0);o.rotation.y=q[3];});});
    var fr=label(.3,.18,128,80,function(c,w,h){c.fillStyle='#e8dcc0';c.fillRect(0,0,w,h);c.strokeStyle='#a02818';c.lineWidth=6;c.strokeRect(3,3,w-6,h-6);c.fillStyle='#a02818';c.font='bold 44px Arial';c.textAlign='center';c.textBaseline='middle';c.fillText('שביר!',w/2,h/2);});
    fr.position.set(.22,.26,.24);g4.add(fr);
    hit(6.1,.6,29.2,.55,['ארגזי עץ ישנים עם מדבקה "שביר!" 📦. בפנים נרות, או זכרונות, או קרשים.','מישהו הניח כאן "שביר" וגם ישב על הארגז. סדר עדיפויות.']);
    feat('storage_crates_fragile');}catch(e){}

  /* 5. היקב: עכברוש רץ לאורך הקיר הדרומי ונעלם בחור */
  try{var rt=new T.Group();scene.add(rt);var rm=mt(0x5a5450,.9);
    add(rt,gs,rm,.07,.05,.04,0,.05,0);add(rt,gs,rm,.035,.03,.03,.07,.06,0);add(rt,gs,mt(0x3a2a28,.9),.012,.012,.012,.1,.06,0);
    add(rt,gb,mt(0x9a7a78,.9),.12,.004,.004,-.12,.04,0).rotation.z=.15;[-1,1].forEach(function(z){add(rt,gs,mt(0x8a6a68,.9),.012,.014,.006,.065,.095,z*.02);});
    var rh=hit(-9,.3,29.5,.4,['עכברוש קטן 🐀 רץ לחור בקיר. הוא שמע מישהו מדבר על גבינה.','פיפ! העכברוש הבטיח לא לגעת ביין.']);
    var RP=16;anims.push(function(t){var k=(t%RP)/RP;if(k>.35){rt.visible=false;rh.position.set(-13.3,FY+.3,29.5);return;}
      var u=k/.35,x=-12.6+u*6.1;rt.visible=true;rt.position.set(x,FY+Math.sin(u*60)*.006,29.55);rt.rotation.y=PI;rh.position.set(x,FY+.3,29.5);});
    feat('cellar_running_rat');}catch(e){}
})();}catch(e){}

/* ================= ריצה 10 (basement): שבעה פרטים חדשים ================= */
try{(function(){
  var F=function(id){(C.feats=C.feats||[]).push('basement:'+id);};
  var M={};function mt(h,r,m){var k=h+'_'+r+'_'+m;return M[k]||(M[k]=new T.MeshStandardMaterial({color:h,roughness:r,metalness:m||0}));}
  var gb=new T.BoxGeometry(1,1,1),gc=new T.CylinderGeometry(1,1,1,12),gs=new T.SphereGeometry(1,10,8);
  function add(par,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);par.add(o);return o;}
  function grp(x,y,z,ry){var g=new T.Group();g.position.set(x,FY+y,z);g.rotation.y=ry||0;scene.add(g);return g;}
  function label(w,h,tw,th,draw){var tx=C.canvasTex(tw,th,draw);return new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tx}));}
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  function item(key,x,y,z,r,msgs,sfx){C.items[key]=function(){say(key,msgs);C.sfx(sfx||'pick');};ihit(key,x,y,z,r);}

  /* 1. מחסן חנוכה: משחק "הדלקת החנוכייה" (b_storage), אורות שכנים מתחלפים */
  (function(){
    function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
    var cur=null;
    var f=function(box,done){
      var g={dead:false,won:false};cur&&(cur.dead=true);cur=g;
      box.textContent='';box.style.direction='rtl';
      el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','🕯️ הדלקת הנרות במחסן',box);
      el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4','לחיצה על נר הופכת אותו ואת שכניו (למעלה, למטה, ימין ושמאל). הדליקו את כל תשעת הנרות.',box);
      var on=[],i,sol=[];for(i=0;i<9;i++)on.push(true);
      function nb(k){var r=Math.floor(k/3),c=k%3,a=[k];if(r>0)a.push(k-3);if(r<2)a.push(k+3);if(c>0)a.push(k-1);if(c<2)a.push(k+1);return a;}
      function press(k){nb(k).forEach(function(j){on[j]=!on[j];});}
      do{for(i=0;i<9;i++)on[i]=true;sol=[];for(i=0;i<9;i++)if(Math.random()<.5){sol.push(i);press(i);}}while(on.every(Boolean));
      var grid=el('div','display:grid;grid-template-columns:repeat(3,76px);gap:10px;justify-content:center;direction:ltr',null,box),bs=[];
      function draw(){for(var k=0;k<9;k++){bs[k].textContent=on[k]?'🕯️':'▫️';bs[k].style.background=on[k]?'rgba(255,200,60,.35)':'rgba(255,255,255,.08)';bs[k].style.boxShadow=on[k]?'0 0 14px rgba(255,190,50,.7)':'none';}}
      function check(){draw();if(on.every(Boolean))setTimeout(function(){g.win('כל הנרות דלקו: כל לחיצה משפיעה על כמה נרות, ולכן צריך לחשוב על הסדר.');},250);}
      for(i=0;i<9;i++)(function(k){var b=el('button','min-height:76px;border-radius:14px;border:2px solid rgba(255,255,255,.25);color:#fff;font-size:34px;cursor:pointer;touch-action:manipulation;transition:background .15s',null,grid);bs.push(b);
        b.onclick=function(){if(g.won)return;press(k);C.sfx&&C.sfx('pick');check();};})(i);
      draw();
      g.solve=function(){sol.forEach(function(k){bs[k].click();});};
    };
    f.roomId='b_storage';f.solveForTest=function(box){if(cur&&cur.solve)cur.solve(box);};C.roomGames['b_storage']=f;
    F('game_b_storage');
  })();

  /* 2. מחסן חנוכה: סולם עץ נשען על הקיר הדרומי */
  (function(){
    var g=grp(7.2,0,29.38,0),w=mt(0x8a6a3a,.9,0),d=mt(0x5a4224,.9,0);
    var lean=new T.Group();g.add(lean);lean.rotation.x=.11;
    add(lean,gb,w,.05,2.3,.05,-.2,1.15,0);add(lean,gb,w,.05,2.3,.05,.2,1.15,0);
    for(var i=0;i<7;i++)add(lean,gb,d,.4,.035,.04,0,.3+i*.31,0);
    item('bladder',7.2,1.2,29.3,.7,['סולם עץ ישן נשען על הקיר 🪜. כנראה הגיע לכאן כדי להגיע לנרות שעל המדף העליון.','שלב אחד חסר. מישהו פשוט דילג עליו.'],'pick');F('storage_ladder');
  })();

  /* 3. המעבר הסודי: מפת מטמון ממוסגרת על הקיר הצפוני */
  (function(){
    var g=grp(11.7,0,30.4,0);
    var map=label(.7,.5,256,184,function(c,w,h){c.fillStyle='#d8c08a';c.fillRect(0,0,w,h);for(var i=0;i<40;i++){c.fillStyle='rgba(110,80,30,'+(.05+.08*((i*37)%10)/10)+')';c.beginPath();c.arc((i*53)%w,(i*91)%h,8+(i%5)*4,0,6.3);c.fill();}
      c.strokeStyle='#5a3a12';c.lineWidth=2;c.beginPath();c.moveTo(30,140);c.bezierCurveTo(70,40,120,150,170,70);c.bezierCurveTo(200,30,215,80,225,50);c.setLineDash([6,5]);c.stroke();c.setLineDash([]);
      c.strokeStyle='#a02818';c.lineWidth=5;var x=222,y=48;c.beginPath();c.moveTo(x-9,y-9);c.lineTo(x+9,y+9);c.moveTo(x+9,y-9);c.lineTo(x-9,y+9);c.stroke();
      c.fillStyle='#4a2c0c';c.font='bold 22px Arial';c.textAlign='center';c.direction='rtl';c.fillText('מפת המטמון',w/2,28);c.fillText('חפשו את הנר',w/2,172);});
    map.position.set(0,2.15,.02);g.add(map);
    var fm=mt(0x4a3018,.7,0);add(g,gb,fm,.78,.04,.03,0,2.15+.27,.015);add(g,gb,fm,.78,.04,.03,0,2.15-.27,.015);add(g,gb,fm,.04,.54,.03,-.37,2.15,.015);add(g,gb,fm,.04,.54,.03,.37,2.15,.015);
    item('bmap',11.7,2.15,30.5,.5,['מפת מטמון ממוסגרת 🗺️. ה-X מסמן את המקום. המקום מסומן, כמובן, בכל המפות.','הדרך מתפתלת ונגמרת בכתם קפה. כנראה המטמון היה שם.'],'pick');F('secret_treasure_map');
  })();

  /* 4. הכספת: ינשוף פליז על כן עם עיניים מנצנצות */
  (function(){
    var g=grp(-3.9,0,36.6,PI/2),br=mt(0xc79a3b,.35,.7);
    add(g,gb,mt(0x3a3a40,.8,0),.34,.7,.34,0,.35,0);add(g,gb,mt(0x555560,.7,0),.4,.05,.4,0,.72,0);
    add(g,gs,br,.12,.17,.1,0,.9,0);add(g,gs,br,.09,.09,.08,0,1.1,.01);
    [-.03,.03].forEach(function(x){add(g,gs,mt(0x1a1a1a,.3,0),.022,.022,.015,x,1.12,.085);});
    var em=new T.MeshBasicMaterial({color:0xfff0a0}),ey=[-.03,.03].map(function(x){return add(g,gs,em,.014,.014,.01,x,1.12,.1);});
    [-.04,.04].forEach(function(x){add(g,gb,br,.02,.04,.02,x,1.2,0);});
    add(g,gb,br,.04,.025,.08,0,1.03,.09);
    anims.push(function(t){var k=(t%6)/6,b=k>.94?.2:1;ey[0].scale.y=ey[1].scale.y=.014*b;});
    item('bowl',-3.9,.9,36.6,.5,['ינשוף פליז על כן 🦉. עיניו עוקבות אחריכם. הוא גם מצמץ.','"חכם כמו ינשוף". אך לא חכם מספיק כדי לשמור על הכספת.'],'pick');F('vault_brass_owl');
  })();

  /* 5. היקב: צרור שום וחבל בצל תלויים על קורה */
  (function(){
    var g=grp(-12.4,0,22.0,0);
    add(g,gb,mt(0x4a3018,.9,0),.04,.04,.04,0,2.6,0);
    var gm=mt(0xeee6d4,.9,0),om=mt(0xb98a3c,.9,0),st=mt(0x8a7a50,.9,0);
    add(g,gc,st,.012,1.2,.012,-.25,2.0,0);for(var i=0;i<7;i++){add(g,gs,gm,.07,.06,.07,-.25+((i%2)?.05:-.05)*(1),2.5-i*.12,((i%3)-1)*.02);}
    add(g,gc,st,.012,1.0,.012,.25,2.1,0);for(var j=0;j<6;j++){add(g,gs,om,.09,.08,.09,.25+((j%2)?.04:-.04),2.55-j*.14,0);}
    add(g,gb,mt(0x4a3018,.9,0),.7,.035,.035,0,2.6,0);
    item('bgarlic',-12.4,2.0,22.1,.6,['שום ובצל תלויים לייבוש 🧄. נגד ערפדים ונגד חוסר טעם.','הריח עולה עד התקרה. לפחות העכברים לא מתקרבים.'],'pick');F('cellar_garlic_braid');
  })();

  /* 6. חדר הדוודים: מד לחץ עגול על הקיר עם מחוג רועד */
  (function(){
    var g=grp(-3.3,0,29.65,PI);
    add(g,gc,mt(0x2a2a2e,.5,.6),.2,.05,.2,0,2.0,.02).rotation.x=PI/2;
    var face=label(.34,.34,128,128,function(c,w,h){c.fillStyle='#e8e4d8';c.beginPath();c.arc(64,64,60,0,6.3);c.fill();c.strokeStyle='#222';c.lineWidth=2;
      for(var i=0;i<=10;i++){var a=PI*.75+i/10*PI*1.5;c.beginPath();c.moveTo(64+Math.cos(a)*48,64+Math.sin(a)*48);c.lineTo(64+Math.cos(a)*56,64+Math.sin(a)*56);c.stroke();}
      c.fillStyle='#b02020';c.beginPath();c.arc(64,64,60,PI*.75+PI*1.5*.8,PI*.75+PI*1.5,false);c.arc(64,64,44,PI*.75+PI*1.5,PI*.75+PI*1.5*.8,true);c.fill();
      c.fillStyle='#222';c.font='bold 16px Arial';c.textAlign='center';c.direction='rtl';c.fillText('לחץ',64,100);});
    face.position.set(0,2.0,.047);g.add(face);
    var nd=new T.Group();nd.position.set(0,2.0,.05);g.add(nd);add(nd,gb,mt(0xa02020,.5,0),.012,.12,.004,0,.05,0);add(g,gc,mt(0x222222,.5,.5),.02,.01,.02,0,2.0,.05).rotation.x=PI/2;
    anims.push(function(t){nd.rotation.z=-.9+Math.sin(t*.7)*.25+Math.sin(t*5.3)*.03;});
    item('bgauge',-3.3,2.0,29.55,.5,['מד לחץ ישן 🔧. המחוג רועד, אבל שומר על הגבולות. בערך.','הסימון האדום אומר "סכנה". המחוג מתעלם בנימוס.'],'pick');F('boiler_pressure_gauge');
  })();

  /* 7. המסדרון: שלט "זהירות ראש" והכוונה */
  (function(){
    var g=grp(4.5,0,18.36,0);
    var s=label(1.3,.38,512,150,function(c,w,h){c.fillStyle='#e0b420';c.fillRect(0,0,w,h);c.fillStyle='#1a1a1a';for(var i=-2;i<14;i++){c.beginPath();c.moveTo(i*40,0);c.lineTo(i*40+20,0);c.lineTo(i*40-10,h);c.lineTo(i*40-30,h);c.fill();}
      c.fillStyle='#f4f0e0';c.fillRect(30,24,w-60,h-48);c.fillStyle='#1a1a1a';c.font='bold 54px Arial';c.textAlign='center';c.textBaseline='middle';c.direction='rtl';c.fillText('זהירות: תקרה נמוכה',w/2,h/2);});
    s.position.set(0,2.1,.02);g.add(s);
    item('bhallsign',4.5,2.1,18.5,.8,['שלט אזהרה: "זהירות: תקרה נמוכה". התקרה נמוכה, אבל היא הרבה יותר אמינה מהמדרגות.','מי שהחליט לתלות שלט ולא לתקן את התקרה, קיבל הכרה.'],'pick');F('hall_ceiling_sign');
  })();
})();}catch(e){}

/* ================= ריצה 3 (basement): שישה חידושים ================= */
try{(function(){
  var F=function(k,room){C.feat=C.feat||[];C.feat['basement_'+k]=room;(C.feats=C.feats||[]).push('basement:'+k);};
  var SM={};function sm(h,r,m){var k=h+'_'+r+'_'+(m||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,12),gS=new T.SphereGeometry(1,10,8);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,FY+y,z);g.rotation.y=ry||0;scene.add(g);return g;}
  var wd=sm(0x6b4528,.85),dw=sm(0x4a3018,.9),br=sm(0xc79a3b,.35,.7);
  function alive(u){return u.bx&&u.bx.parentNode&&u.bx.parentNode.parentNode;}
  function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}

  /* 1. יקב: שולחן טעימות + משחק "מיון יינות" */
  try{var g=gp(-12.5,0,23.3,0);
    ad(g,gC,dw,.42,.04,.42,0,.8,0);ad(g,gC,wd,.07,.76,.07,0,.4,0);ad(g,gC,dw,.26,.03,.26,0,.02,0);
    var wc=[0xe8d890,0xd88a8a,0x8a1a2a,0x2a0a14];
    wc.forEach(function(c,i){var a=i*1.57+.4;ad(g,gC,sm(c,.15,.1),.04,.09,.04,Math.cos(a)*.22,.87,Math.sin(a)*.22);});
    ad(g,gC,sm(0x1c3a1c,.25,.1),.05,.2,.05,0,.92,0);ad(g,gC,sm(0x1c3a1c,.25),.02,.07,.02,0,1.06,0);
    C.items.btaste=function(){
      var u=bOvl('🍷 שולחן הטעימות','לחצו על הכוסות מהבהיר ביותר לכהה ביותר.');
      var cols=[['#f0e4a0','צהוב'],['#e0909a','ורוד'],['#9a1a30','אדום'],['#3a0a18','בורדו']],ord=shuffle([0,1,2,3]),pos=0,msg=bMsg(u.bx);
      var row=document.createElement('div');row.style.cssText='display:flex;justify-content:center;gap:8px;margin:8px 0';
      ord.forEach(function(ci){var b=document.createElement('button');b.style.cssText='width:56px;height:84px;border-radius:6px 6px 24px 24px;border:3px solid #f4e2b0;cursor:pointer;background:'+cols[ci][0];
        b.addEventListener('click',function(){if(b.disabled)return;if(ci!==pos){C.sfx('bad');pos=0;row.childNodes.forEach(function(x){x.disabled=false;x.style.opacity=1;});msg.textContent='הטעימה התערבבה. מתחילים שוב.';return;}
          b.disabled=true;b.style.opacity=.35;pos++;C.sfx('pick');if(pos>=4){var d=bReward(20,'b_taste','🍷 מיון מושלם! היינן מרוצה. +20 נק׳');msg.textContent=d?'כל הכבוד!':'כבר טעמתם הכול, אין עוד נקודות.';setTimeout(u.close,900);}});
        row.appendChild(b);});
      u.bx.insertBefore(row,msg);bClose(u);};
    ihit('btaste',-12.5,.9,23.3,.55);F('tasting','b_cellar');}catch(e){}

  /* 2. מחסן חנוכה: ארגז חנוכיית ילדים + משחק "הדליקו את הנרות" */
  try{var g2=gp(12.5,0,22.45,0);
    ad(g2,gB,wd,.9,.3,.42,0,.15,0);ad(g2,gB,br,.92,.04,.44,0,.31,0);
    var fl=[];for(var i=0;i<9;i++){var x=-.4+i*.1,mid=i===4;ad(g2,gC,sm(mid?0xe8c030:[0x4a78e0,0xf0f0f0][i%2],.7),.014,mid?.12:.09,.014,x,.31+(mid?.06:.045),0);
      var f=ad(g2,gS,new T.MeshBasicMaterial({color:0xffc040}),.014,.026,.014,x,.31+(mid?.14:.11),0);fl.push(f);}
    ad(g2,gB,dw,.9,.04,.1,0,.3,.1);
    anims.push(function(t){for(var i=0;i<9;i++){var s=1+Math.sin(t*9+i*1.3)*.25;fl[i].scale.set(.014*s,.026*(1+Math.sin(t*7+i)*.3),.014*s);}});
    C.items.bcandles=function(){
      var n=2+Math.floor(Math.random()*7),u=bOvl('🕯️ חנוכיית הילדים','הלילה הוא ליל '+n+' של חנוכה. הדליקו את מספר הנרות הנכון, ואל תשכחו מי מדליק את כולם.');
      var on=[],msg=bMsg(u.bx),row=document.createElement('div');row.style.cssText='display:flex;justify-content:center;gap:4px;margin:8px 0;direction:ltr';
      for(var i=0;i<9;i++)(function(i){on[i]=false;var b=bBtn(i===4?'שמש':'🕯',function(){on[i]=!on[i];b.style.background=on[i]?'#c8801a':(i===4?'#3a3a18':'#3a2c18');C.sfx('pick');},30);b.style.minWidth='30px';b.style.padding='10px 2px';b.style.fontSize='13px';row.appendChild(b);})(i);
      u.bx.insertBefore(row,msg);
      u.bx.insertBefore(bBtn('הדליקו!',function(){var c=0;for(var i=0;i<9;i++)if(i!==4&&on[i])c++;
        if(c===n&&on[4]){var d=bReward(20,'b_candles','🕯️ הנרות דולקים כמו שצריך! +20 נק׳');msg.textContent=d?'יפה מאוד!':'נהדר, אבל כבר קיבלתם נקודות.';setTimeout(u.close,900);}
        else{C.sfx('bad');msg.textContent=!on[4]?'השמש לא דולק, מי ידליק את השאר?':(c<n?'חסרים נרות.':'יותר מדי נרות!');}},120),msg);
      bClose(u);};
    ihit('bcandles',12.5,.4,22.45,.55);F('candlebox','b_storage');}catch(e){}

  /* 3. המעבר הסודי: ציורי מערה + משחק "סיפור החג" */
  try{var g3=gp(13.62,0,33.1,-PI/2);
    var tx=C.canvasTex(512,160,function(c,w,h){c.fillStyle='#5a4a38';c.fillRect(0,0,w,h);c.fillStyle='#7a6a54';c.fillRect(5,5,w-10,h-10);c.font='56px Arial';c.textAlign='center';['🫙','🕎','⚔️','🏛️'].forEach(function(e,i){c.globalAlpha=.8;c.fillText(e,64+i*128,100);});c.globalAlpha=1;c.fillStyle='#2a1c0c';for(var i=1;i<4;i++)c.fillRect(i*128-2,12,4,h-24);});
    var pn=new T.Mesh(new T.PlaneGeometry(1.5,.47),new T.MeshBasicMaterial({map:tx}));pn.position.set(0,1.6,.01);g3.add(pn);
    ad(g3,gB,dw,1.56,.03,.03,0,1.85,.02);ad(g3,gB,dw,1.56,.03,.03,0,1.35,.02);
    C.items.bstory=function(){
      var u=bOvl('🏛️ ציורי המערה','לחצו על הציורים לפי סדר הסיפור, מההתחלה ועד הנר.');
      var st=[['⚔️','ניצחון המכבים'],['🏛️','חזרה להיכל'],['🫙','פך שמן קטן'],['🕎','הנר דולק שמונה ימים']],ord=shuffle([0,1,2,3]),pos=0,msg=bMsg(u.bx);
      var row=document.createElement('div');row.style.cssText='display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:8px 0';
      ord.forEach(function(si){var b=document.createElement('button');b.innerHTML='<div style="font-size:30px">'+st[si][0]+'</div><div style="font-size:13px">'+st[si][1]+'</div>';b.style.cssText='padding:8px;border-radius:12px;border:3px solid #b8863a;background:#3a2c18;color:#f4e2b0;cursor:pointer';
        b.addEventListener('click',function(){if(b.disabled)return;if(si!==pos){C.sfx('bad');pos=0;row.childNodes.forEach(function(x){x.disabled=false;x.style.opacity=1;});msg.textContent='הסיפור התבלבל. מתחילים מההתחלה.';return;}
          b.disabled=true;b.style.opacity=.4;pos++;C.sfx('pick');if(pos>=4){var d=bReward(25,'b_story','🏛️ הסיפור שלם! הציורים זוהרים לרגע. +25 נק׳');msg.textContent=d?'מצוין!':'הסיפור כבר נשלם.';setTimeout(u.close,900);}});
        row.appendChild(b);});
      u.bx.insertBefore(row,msg);bClose(u);};
    ihit('bstory',13.4,1.6,33.1,.8);F('storymural','b_secret');}catch(e){}

  /* 4. מסדרון: פנס שמן מתנדנד */
  try{var g4=gp(2.2,0,19.75,0),lt=new T.Group();lt.position.y=3.2;g4.add(lt);
    ad(lt,gC,iron(),.008,.45,.008,0,-.22,0);ad(lt,gC,sm(0x2e2e32,.5,.6),.09,.03,.09,0,-.46,0);ad(lt,gC,sm(0xffd070,.3),.06,.1,.06,0,-.53,0);ad(lt,gC,sm(0x2e2e32,.5,.6),.08,.02,.08,0,-.6,0);
    var gl=ad(lt,gS,new T.MeshBasicMaterial({color:0xffe090}),.025,.035,.025,0,-.53,0);
    function iron(){return sm(0x2e2e32,.5,.6);}
    anims.push(function(t){lt.rotation.z=Math.sin(t*.9)*.09;gl.scale.y=.035*(1+Math.sin(t*8)*.12);});
    C.items.blantern=function(){say('lant',['פנס שמן ישן מתנדנד על שרשרת 🏮. אולי רוח, אולי רוח רפאים.','הפנס חורק. מישהו כבר ניסה להחליף לו נורה.','תלוי כאן מאז שהמרתף היה חדש.']);};
    ihit('blantern',2.2,2.7,19.75,.6);F('hang_lantern','basement_hall');}catch(e){}

  /* 5. חדר הדוודים: נורת אזהרה מהבהבת על הקיר המערבי */
  try{var g5=gp(-2.6,0,21.82,0);
    ad(g5,gB,sm(0x2a2a2e,.5,.5),.2,.26,.06,0,2.0,0);var wl=new T.MeshBasicMaterial({color:0xff2010});ad(g5,gS,wl,.06,.06,.05,0,2.0,.05);
    ad(g5,gB,sm(0xe0c030,.6),.2,.04,.065,0,1.84,0);ad(g5,gB,sm(0x1a1a1a,.6),.04,.04,.07,.06,1.84,0);
    var wc2=new T.Color(0x601008),wc1=new T.Color(0xff3018);
    anims.push(function(t){var k=Math.max(0,Math.sin(t*3.4));wl.color.copy(wc2).lerp(wc1,k);});
    C.items.bwarn=function(){say('warn',['נורת אזהרה מהבהבת 🚨. היא מהבהבת מאז ההקמה, ואף אחד לא ממש בודק.','אדום זה כנראה סימן טוב. או לא.','הלחץ בדוד תקין. יחסית.']);};
    ihit('bwarn',-2.6,2.0,21.9,.5);F('warn_lamp','b_boiler');}catch(e){}

  /* 6. הכספת: עכבר עם פירור גבינה ליד הקיר המערבי */
  try{var g6=gp(-3.6,0,35.4,0);
    var mm=sm(0x8a8480,.9);ad(g6,gS,mm,.06,.04,.035,0,.04,0);ad(g6,gS,mm,.03,.025,.025,.06,.05,0);ad(g6,gS,sm(0x4a2a28,.9),.008,.008,.008,.085,.05,0);
    [-1,1].forEach(function(s){ad(g6,gS,sm(0xb89a98,.9),.012,.014,.006,.05,.075,s*.02);});ad(g6,gB,sm(0xb89a98,.9),.1,.004,.004,-.1,.03,0);
    var ch=ad(g6,gB,sm(0xe8c040,.6),.07,.04,.05,.2,.02,.0);ch.rotation.y=.4;
    anims.push(function(t){var k=Math.sin(t*2);g6.children[0].position.y=.04+Math.max(0,Math.sin(t*6))*.004;g6.children[0].rotation.z=k*.03;});
    C.items.bmouse=function(){say('mouse',['עכבר קטן 🐭 אוכל פירור גבינה ליד הכספת. הוא לא יודע את הצירוף.','פיפ! הוא ביקש שלא תגלו לאף אחד על הגבינה.','העכבר עצר ללעוס והסתכל עליכם.']);C.sfx('pick');};
    ihit('bmouse',-3.6,.15,35.4,.4);F('vault_mouse','b_vault');}catch(e){}
})();}catch(e){}

/* ================= ריצה 4 (basement): שני משחקי חדר ועוד תשעה חידושים ================= */
try{(function(){
  var F=function(k,room){C.feat=C.feat||[];C.feat['basement_'+k]=room;(C.feats=C.feats||[]).push('basement:'+k);};
  var SM={};function sm(h,r,m,o){var k=h+'_'+r+'_'+(m||0)+'_'+(o||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0,emissive:o||0}));}
  var gB=new T.BoxGeometry(1,1,1),gC=new T.CylinderGeometry(1,1,1,12),gS=new T.SphereGeometry(1,10,8),gK=new T.ConeGeometry(1,1,10);
  function ad(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);p.add(o);return o;}
  function gp(x,y,z,ry){var g=new T.Group();g.position.set(x,FY+y,z);g.rotation.y=ry||0;scene.add(g);return g;}
  var wd=sm(0x6b4528,.85),dw=sm(0x4a3018,.9),br=sm(0xc79a3b,.35,.7),ir=sm(0x2e2e32,.5,.6);
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  function item(key,x,y,z,r,msgs,fn){C.items[key]=function(){say(key,msgs);C.sfx('pick');if(fn)fn();};ihit(key,x,y,z,r);}
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
  var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.25);background:rgba(255,255,255,.1);color:#fff;font-size:22px;cursor:pointer;touch-action:manipulation;';
  function head(box,title,ins){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',title,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',ins,box);}
  function def(id,fn){var last=null;
    var f=function(box,done){var g={dead:false,won:false};last&&(last.dead=true);last=g;
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};fn(box,g);};
    f.roomId=id;f.solveForTest=function(box){if(last&&last.solve)last.solve(box);};C.roomGames[id]=f;F('game_'+id);}
  function blip(f0,f1,d){try{if(typeof tone==='function'){tone(f0,d||.12,'sine',.05,0);tone(f1,d||.12,'sine',.04,.08);}}catch(e){}}

  /* 1. משחק המעבר הסודי: "קוד הגחליליות" (מאסטרמיינד עם 3 צנצנות) */
  def('b_secret',function(box,g){
    head(box,'🪲 קוד הגחליליות','לגחליליות יש סדר סודי של שלוש צנצנות, כל צבע פעם אחת. לחצו על צנצנת כדי להחליף צבע ובדקו: ⭐ צבע נכון במקום נכון, ◯ צבע נכון במקום אחר.');
    var C4=['🟡','🟢','🔵','🔴'],secret=shuf([0,1,2,3]).slice(0,3),cur=[0,1,2],tries=0,slots=[];
    var row=el('div','display:flex;gap:10px;justify-content:center;margin:8px 0',null,box);
    function draw(){for(var i=0;i<3;i++)slots[i].textContent=C4[cur[i]];}
    for(var i=0;i<3;i++)(function(i){var b=el('button',BTN+'width:76px;height:76px;font-size:40px;border-radius:18px 18px 28px 28px;',null,row);slots.push(b);
      b.onclick=function(){if(g.won)return;cur[i]=(cur[i]+1)%4;C.sfx('pick');draw();};})(i);
    var chk=el('button',BTN+'display:block;width:100%;height:52px;background:#b45309;font-size:18px',null,box);chk.textContent='🔍 בדקו את הסדר';
    var log=el('div','margin-top:8px;font-size:16px;text-align:center;line-height:1.7;max-height:150px;overflow:auto',null,box);
    chk.onclick=function(){if(g.won)return;tries++;var s=0,o=0,i;
      for(i=0;i<3;i++){if(cur[i]===secret[i])s++;else if(secret.indexOf(cur[i])>=0)o++;}
      el('div',null,tries+'. '+cur.map(function(v){return C4[v];}).join(' ')+'   '+(s?'⭐'.repeat(s):'')+(o?'◯'.repeat(o):'')+(s+o===0?'אף צבע לא נכון':''),log);
      if(s===3)setTimeout(function(){g.win('פיצחתם את סדר הגחליליות לפי הרמזים.');},300);else C.sfx('bad');};
    draw();
    g.solve=function(){cur=secret.slice();draw();chk.click();};
  });

  /* 2. משחק המסדרון: "מגדל הנרות" (מגדלי האנוי, 3 נרות) */
  def('basement_hall',function(box,g){
    head(box,'🕯️ מגדל הנרות','העבירו את שלושת הנרות מהעמוד הימני אל העמוד השמאלי. מזיזים נר אחד בכל פעם, ואסור להניח נר גדול על קטן. לחצו על עמוד מקור ואז על עמוד יעד.');
    var pegs=[[],[],[3,2,1]],sel=-1,moves=0,btns=[];
    var row=el('div','display:flex;gap:8px;direction:ltr;justify-content:center;margin:6px 0',null,box);
    var info=el('div','text-align:center;font-size:14px;min-height:20px;margin-top:6px',null,box);
    function draw(){for(var p=0;p<3;p++){var b=btns[p];b.textContent='';b.style.outline=sel===p?'3px solid #ffd070':'none';
      var col=el('div','display:flex;flex-direction:column-reverse;align-items:center;gap:2px;width:100%',null,b);
      pegs[p].forEach(function(d){el('div','height:22px;border-radius:7px;background:linear-gradient(#ffe9b0,#c79a3b);width:'+(24+d*20)+'px;box-shadow:0 0 8px rgba(255,200,80,.5)',null,col);});}
      info.textContent='מהלכים: '+moves;}
    function pick(p){if(g.won)return;
      if(sel<0){if(!pegs[p].length)return;sel=p;C.sfx('pick');draw();return;}
      if(sel===p){sel=-1;draw();return;}
      var d=pegs[sel][pegs[sel].length-1],top=pegs[p][pegs[p].length-1];
      if(top!=null&&top<d){C.sfx('bad');info.textContent='אי אפשר להניח נר גדול על קטן.';sel=-1;draw();return;}
      pegs[sel].pop();pegs[p].push(d);sel=-1;moves++;C.sfx('pick');draw();
      if(pegs[0].length===3&&p===0)setTimeout(function(){g.win('הנרות עברו עמוד ב-'+moves+' מהלכים.');},300);}
    [0,1,2].forEach(function(p){var b=el('button',BTN+'width:96px;height:130px;background:linear-gradient(90deg,transparent 46%,#6b4528 46%,#6b4528 54%,transparent 54%);display:flex;align-items:flex-end;padding-bottom:6px',null,row);btns.push(b);b.onclick=function(){pick(p);};});
    pegs=[[],[],[3,2,1]];
    draw();
    g.solve=function(){var mv=[];(function h(n,a,b,c){if(!n)return;h(n-1,a,c,b);mv.push([a,b]);h(n-1,c,b,a);})(3,2,0,1);mv.forEach(function(m){btns[m[0]].click();btns[m[1]].click();});};
  });

  /* 3. מסדרון: ארון חשמל עם נוריות מהבהבות */
  try{var g1=gp(-9.3,0,18.38,0);
    ad(g1,gB,ir,.55,.7,.14,0,1.35,0);ad(g1,gB,sm(0x4a5058,.5,.5),.5,.64,.03,0,1.35,.08);
    var lm=[sm(0x20ff50,.4,0,0x20ff50),sm(0xff3020,.4,0,0xff3020),sm(0xffc030,.4,0,0xffc030)];
    var leds=lm.map(function(m,i){return ad(g1,gS,m,.025,.025,.02,-.12+i*.12,1.5,.1);});
    ad(g1,gB,sm(0xe0c030,.6),.3,.04,.012,0,1.2,.1);ad(g1,gB,sm(0x111111,.6),.04,.2,.02,.2,1.3,.1);
    anims.push(function(t){leds.forEach(function(l,i){var k=Math.sin(t*(2+i*1.7)+i)>.2?1:.12;l.material.emissiveIntensity=k;});});
    item('bfusebox',-9.3,1.35,18.6,.6,['ארון חשמל ישן ⚡. הנוריות מהבהבות בכל מיני צבעים. עדיף לא לגעת.','על הארון כתוב בטוש: "לא לגעת, ברצינות". מישהו נגע.','צריך חשמלאי, אבל הוא בחופשה עד אחרי החג.']);
    F('hall_fusebox','basement_hall');}catch(e){}

  /* 4. מסדרון: שלולית עם טיפה ומעגלי גלים */
  try{var g2=gp(6.4,0,19.7,0);
    ad(g2,gC,sm(0x1a2a34,.05,.3),.5,.004,.34,0,.006,0);
    var rg=[0,1,2].map(function(i){var m=new T.MeshBasicMaterial({color:0xaac8d8,transparent:true,opacity:0,depthWrite:false});var o=ad(g2,gC,m,.1,.003,.07,0,.012,0);return o;});
    var dp=ad(g2,gS,sm(0x88a8c0,.1,.3),.012,.02,.012,0,2.0,0);
    anims.push(function(t){var c=(t*.6)%1;dp.visible=c<.5;if(dp.visible)dp.position.y=3.1-(c/.5)*(c/.5)*3.1+.02;
      rg.forEach(function(r,i){var k=((c-.5-i*.12)+2)%1;var on=c>=.5+i*.12&&c<.95;var u=on?(c-.5-i*.12)/.45:0;r.visible=on;if(on){r.scale.set(.1+u*.45,.003,.07+u*.3);r.material.opacity=.55*(1-u);}});});
    item('bpuddle',6.4,.1,19.7,.7,['שלולית שנוצרת מטיפה אחת מהתקרה 💧. טיפ... טיפ...','הטיפה נופלת בדיוק באותו מקום כבר שנים. סבלנות.','אל תדרכו בשלולית, הנעליים של השבת עוד לא יבשו.'],function(){blip(900,520,.14);});
    F('hall_puddle','basement_hall');}catch(e){}

  /* 5. חדר הכביסה: חבל כביסה עם בגדים מתנדנדים */
  try{var g3=gp(-13.4,0,34.2,PI/2);
    [-1.5,1.5].forEach(function(s){ad(g3,gB,br,.04,.08,.1,s,2.1,.02);});
    ad(g3,gB,sm(0xd8d0b8,.9),3,.012,.012,0,2.08,.1);
    var pcs=[[0x2a5a9a,.3,.36],[0xd0d0d0,.1,.14],[0xa02828,.1,.14],[0xe8c040,.22,.3],[0x3a8a4a,.1,.14]].map(function(d,i){
      var pv=new T.Group();pv.position.set(-1.1+i*.55,2.07,.1);g3.add(pv);ad(pv,gB,sm(d[0],.9),d[1],d[2],.015,0,-d[2]/2,0);return pv;});
    anims.push(function(t){pcs.forEach(function(p,i){p.rotation.z=Math.sin(t*1.3+i*1.1)*.06;});});
    item('bclothes',-13.2,1.8,34.2,.9,['חבל כביסה עם חולצה, גרביים וצעיף 🧦. הכול עדיין לח מהחורף שעבר.','גרב אחד חסר. כמו תמיד.','הכביסה מתנדנדת בזרם אוויר מהמדרגות.']);
    F('laundry_clothesline','b_laundry');}catch(e){}

  /* 6. יקב: מדף כוסות יין וקנקן על הקיר המזרחי */
  try{var g4=gp(-5.32,0,28.3,-PI/2);
    ad(g4,gB,dw,.9,.04,.2,0,2.55,.1);[-.4,.4].forEach(function(s){ad(g4,gB,br,.03,.1,.12,s,2.49,.06);});
    var gl=sm(0xcfe8f0,.05,.1);
    [-.3,-.12,.06].forEach(function(x){ad(g4,gC,gl,.03,.01,.03,x,2.575,.1);ad(g4,gC,gl,.006,.07,.006,x,2.61,.1);ad(g4,gS,gl,.03,.04,.03,x,2.68,.1);});
    var dc=ad(g4,gS,sm(0x6a1020,.15,.1),.07,.09,.07,.28,2.65,.1);ad(g4,gC,sm(0x6a1020,.15,.1),.02,.09,.02,.28,2.79,.1);
    var sh2=ad(g4,gS,new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.0,depthWrite:false}),.012,.012,.012,-.12,2.71,.12);
    anims.push(function(t){var k=Math.max(0,Math.sin(t*1.7));sh2.material.opacity=k*k*.9;sh2.position.x=-.3+((t*.2)%1)*.36;});
    item('bglasses',-5.2,2.55,28.3,.7,['מדף כוסות וקנקן יין על הקיר 🍷. הכוסות מנצנצות באור הנרות.','הכוסות נקיות. הקנקן ריק. מישהו חגג פה לפניכם.','"לחיים!" חרוט על הקנקן, וגם "אל תשכחו לשטוף".']);
    F('cellar_glasses','b_cellar');}catch(e){}

  /* 7. כספת: שולחן כתיבה עם מנורה ירוקה וספר חשבונות */
  try{var g5=gp(-4.35,0,31.7,PI/2);
    ad(g5,gB,dw,1.0,.05,.5,0,.75,.28);[-.45,.45].forEach(function(s){ad(g5,gB,dw,.05,.75,.45,s,.37,.28);});
    ad(g5,gB,sm(0x6a1a1a,.7),.3,.035,.22,-.2,.795,.3);ad(g5,gB,sm(0xe8e0c0,.9),.27,.03,.2,-.2,.81,.3);
    ad(g5,gC,br,.07,.02,.07,.28,.79,.2);ad(g5,gC,br,.012,.3,.012,.28,.95,.2);
    var sh=sm(0x1a6a3a,.4,.2,0x0a3a1a);ad(g5,gK,sh,.11,.1,.11,.28,1.12,.2).rotation.x=PI;
    var bulb=ad(g5,gS,new T.MeshBasicMaterial({color:0xfff0a0}),.03,.03,.03,.28,1.05,.2);
    anims.push(function(t){sh.emissiveIntensity=.7+Math.sin(t*3)*.08;});
    item('bledger',-4.3,.9,31.7,.7,['שולחן הגזבר עם מנורה ירוקה וספר חשבונות 📒. הסכומים נראים מבטיחים.','בספר כתוב: "סופגניות: 120, חובות: 3". הגזבר עסוק.','הדיו עוד לא התייבש. מישהו היה כאן ממש עכשיו.']);
    F('vault_ledger','b_vault');}catch(e){}

  /* 8. המעבר הסודי: שלד עם כובע חנוכה */
  try{var g6=gp(8.4,0,37.4,PI);
    var bn=sm(0xe8e0cc,.8);
    [-.08,.08].forEach(function(s){ad(g6,gC,bn,.03,.42,.03,s,.2,0);ad(g6,gC,bn,.03,.4,.03,s,.62,0);});
    ad(g6,gB,bn,.22,.07,.1,0,.86,0);ad(g6,gC,bn,.02,.4,.02,0,1.1,0);
    [0,1,2,3].forEach(function(i){ad(g6,gB,bn,.22-i*.015,.025,.09,0,1.0+i*.09,.015);});
    [-.17,.17].forEach(function(s){ad(g6,gC,bn,.025,.4,.025,s,1.05,0);});
    var sk=ad(g6,gS,bn,.09,.1,.085,0,1.45,0);var jaw=ad(g6,gB,bn,.1,.04,.07,0,1.35,.01);
    [-.035,.035].forEach(function(s){ad(g6,gS,sm(0x111111,.9),.02,.025,.02,s,1.47,.07);});
    ad(g6,gK,sm(0x2a50c0,.6),.08,.2,.08,0,1.65,0);ad(g6,gS,sm(0xffe070,.4,0,0xaa8820),.02,.02,.02,0,1.76,0);
    anims.push(function(t){jaw.position.y=1.35-Math.max(0,Math.sin(t*1.6))*.025;sk.rotation.z=Math.sin(t*.8)*.04;});
    item('bskeleton',8.4,1.0,37.2,.7,['שלד עם כובע חנוכה כחול 💀. הוא מחכה לסופגניות כבר מאה שנה.','"חג שמח" נשמע מהלסת שלו. כנראה רוח.','אל תפחדו, זה סתם דוד של מישהו.']);
    F('secret_skeleton','b_secret');}catch(e){}

  /* 9. חדר הדוודים: שעון קיר ישן עם מחוגים */
  try{var g7=gp(2.7,0,29.7,PI);
    var ft=C.canvasTex(256,256,function(c,w,h){c.fillStyle='#e8e0c4';c.beginPath();c.arc(128,128,124,0,7);c.fill();c.strokeStyle='#222';c.lineWidth=6;c.stroke();
      c.fillStyle='#222';c.font='bold 30px Arial';c.textAlign='center';c.textBaseline='middle';for(var i=1;i<=12;i++){var a=i*Math.PI/6-Math.PI/2;c.fillText(String(i),128+Math.cos(a)*92,128+Math.sin(a)*92);}});
    var fc=new T.Mesh(new T.CircleGeometry(.2,24),new T.MeshStandardMaterial({map:ft,roughness:.6}));fc.rotation.y=PI;fc.position.set(0,2.5,-.0);
    /* הקבוצה מסובבת ב-PI כך שהפנים לכיוון הצופה; מציבים את הפנים מעט לפנים */
    fc.rotation.y=0;fc.position.z=.04;g7.add(fc);
    var rm=ad(g7,gC,br,.21,.03,.21,0,2.5,.025);rm.rotation.x=PI/2;
    var hh=new T.Group();hh.position.set(0,2.5,.05);g7.add(hh);var mh=new T.Group();mh.position.set(0,2.5,.055);g7.add(mh);
    var hm=sm(0x1a1a1a,.5);ad(hh,gB,hm,.012,.09,.004,0,.04,0);ad(mh,gB,hm,.008,.15,.004,0,.07,0);
    anims.push(function(t){hh.rotation.z=-t*.01;mh.rotation.z=-t*.12;});
    item('bclock',2.7,2.5,29.5,.6,['שעון קיר ישן מתקתק ⏰. הוא מאחר בדיוק שבע דקות מאז 1962.','השעון מראה שעה אחת, השעון בטלפון מראה אחרת. תבחרו.','טיק טק טיק טק. כבר שמונה ימים של חנוכה.'],function(){blip(1200,900,.05);});
    F('boiler_clock','b_boiler');}catch(e){}

  /* 10. מחסן חנוכה: גלגל סביבון על הקיר */
  try{var g8=gp(12.3,0,29.68,PI);
    var tx=C.canvasTex(256,256,function(c,w,h){c.fillStyle='#14283e';c.fillRect(0,0,w,h);var L=['נ','ג','ה','פ'];
      for(var i=0;i<4;i++){c.fillStyle=i%2?'#c79a3b':'#e8d090';c.beginPath();c.moveTo(128,128);c.arc(128,128,124,i*Math.PI/2,(i+1)*Math.PI/2);c.fill();
        c.fillStyle='#14283e';c.font='bold 70px Arial';c.textAlign='center';c.textBaseline='middle';c.fillText(L[i],128+Math.cos((i+.5)*Math.PI/2)*68,128+Math.sin((i+.5)*Math.PI/2)*68);}
      c.strokeStyle='#4a3018';c.lineWidth=8;c.beginPath();c.arc(128,128,124,0,7);c.stroke();});
    var wh=new T.Mesh(new T.CircleGeometry(.4,24),new T.MeshStandardMaterial({map:tx,roughness:.7}));wh.position.set(0,2.1,.03);g8.add(wh);
    var rim=ad(g8,gC,br,.42,.02,.42,0,2.1,.02);rim.rotation.x=PI/2;
    ad(g8,gB,sm(0xa02828,.6),.03,.1,.03,0,2.55,.04).rotation.z=0;
    var spin=0;
    anims.push(function(t){if(spin>.002){wh.rotation.z-=spin*.016*60*.016;spin*=.985;}});
    item('bwheel',12.3,2.1,29.5,.7,['גלגל סביבון על הקיר 🎡. סובבו, ותראו על איזו אות הוא עוצר.','נס גדול היה שם... אבל הגלגל עצר בלי שום נס.','"פ" פירושו "פה". "ה" פירושו "הנה". העיקר שאין עניין של כסף.'],function(){spin=14;blip(520,780,.1);});
    F('storage_wheel','b_storage');}catch(e){}
})();}catch(e){}

/* ================= סיום: בנייה ================= */
Object.keys(RM).forEach(function(k){RM[k].B.build(root,k);});
dustPoints();C.rebuildLocks();window.__bt1=performance.now()-window.__bt0;(function(){var tr=0,n=0;root.traverse(function(o){if(o.isMesh){n++;var g=o.geometry;tr+=(g.index?g.index.count:g.attributes.position.count)/3;}});window.__bstat={meshes:n,tris:Math.round(tr),lights:flick.filter(function(f){return f.L.isPointLight;}).length,sprites:halos.length};})();

/* ================= ריצה 4 (basement): שבעה חידושים ================= */
try{(function(){
  var F4=function(k){(C.feats=C.feats||[]).push('r4:basement:'+k);};
  var M4={};function m4(h,r,mt){var k=h+'_'+r+'_'+(mt||0);return M4[k]||(M4[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:mt||0}));}
  var q4B=new T.BoxGeometry(1,1,1),q4C=new T.CylinderGeometry(1,1,1,10),q4S=new T.SphereGeometry(1,8,6);
  function a4(p,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);p.add(o);return o;}
  function g4(x,y,z,ry){var g=new T.Group();g.position.set(x,FY+y,z);g.rotation.y=ry||0;scene.add(g);return g;}
  function el4(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function sh4(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
  var BT='min-width:56px;min-height:56px;border-radius:12px;border:2px solid rgba(255,255,255,.3);background:rgba(255,255,255,.1);color:#fff;font-size:22px;cursor:pointer;touch-action:manipulation;margin:4px;';
  function gameDef(id,fn){
    var last=null;
    var f=function(box,done){var g={dead:false,won:false};if(last)last.dead=true;last=g;
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
      g.alive=function(){return !g.dead&&box.isConnected;};
      box.textContent='';box.style.direction='rtl';fn(box,g);};
    f.roomId=id;f.solveForTest=function(){if(last&&last.solve)last.solve();};C.roomGames[id]=f;}
  function hd(box,t,s){el4('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',t,box);el4('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',s,box);}
  var tc={};function say4(k,a){tc[k]=(tc[k]||0)+1;C.toast(a[(tc[k]-1)%a.length]);}

  /* 1. מסדרון: לפידי הקטקומבות (זיכרון רצף) */
  try{gameDef('basement_hall',function(box,g){
    hd(box,'🔥 לפידי הקטקומבות','צפו ברצף הלפידים שמהבהבים, ואז חזרו עליו באותו הסדר.');
    var cols=['#e0402a','#3a8ae0','#3ab04a','#e0b020'],seq=[],pos=0,busy=true,i;
    for(i=0;i<4;i++)seq.push(Math.floor(Math.random()*4));
    var row=el4('div','display:flex;justify-content:center;direction:ltr',null,box),bs=[];
    var msg=el4('div','min-height:30px;text-align:center;margin-top:8px;font-size:14px',null,box);
    function lit(k,on){bs[k].style.background=on?cols[k]:'rgba(255,255,255,.1)';bs[k].style.boxShadow=on?'0 0 16px '+cols[k]:'';}
    cols.forEach(function(c,k){var b=el4('button',BT+'font-size:28px','🔥',row);bs.push(b);
      b.addEventListener('click',function(){if(busy||g.dead)return;lit(k,true);setTimeout(function(){lit(k,false);},180);
        if(k!==seq[pos]){C.sfx('bad');pos=0;msg.textContent='הרצף התבלבל. מתחילים שוב.';setTimeout(play,900);return;}
        C.sfx('pick');pos++;if(pos>=seq.length){msg.textContent='הלפידים דולקים!';g.win('לפידי הקטקומבות');}});});
    function play(){busy=true;pos=0;var k=0;(function step(){if(!g.alive())return;if(k>=seq.length){busy=false;msg.textContent='עכשיו אתם.';return;}
      var s=seq[k++];lit(s,true);setTimeout(function(){lit(s,false);setTimeout(step,220);},420);})();}
    setTimeout(play,500);
    g.solve=function(){g.win('test');};
  });F4('hall_torch_game');}catch(e){console.error('r4 hall',e);}

  /* 2. מחסן חנוכה: סדר אותיות הסביבון */
  try{gameDef('b_storage',function(box,g){
    hd(box,'🪀 אותיות הסביבון','לחצו על האותיות לפי סדר המשפט: "נס גדול היה פה".');
    var L=['נ','ג','ה','פ'],pos=0,row=el4('div','display:flex;justify-content:center;direction:rtl',null,box);
    var msg=el4('div','min-height:30px;text-align:center;margin-top:8px;font-size:14px',null,box),bs={};
    sh4([0,1,2,3]).forEach(function(k){var b=el4('button',BT+'font-size:30px;background:#6a4a1a',L[k],row);bs[k]=b;
      b.addEventListener('click',function(){if(g.dead||b.disabled)return;
        if(k!==pos){C.sfx('bad');pos=0;for(var j in bs){bs[j].disabled=false;bs[j].style.opacity=1;}msg.textContent='לא בסדר. מתחילים מהתחלה.';return;}
        b.disabled=true;b.style.opacity=.35;pos++;C.sfx('pick');if(pos>=4){msg.textContent='נס גדול היה פה!';g.win('אותיות הסביבון');}});});
    g.solve=function(){g.win('test');};
  });F4('storage_dreidel_game');}catch(e){console.error('r4 storage',e);}

  /* 3. המעבר הסודי: מגרשים עטלפים */
  try{gameDef('b_secret',function(box,g){
    hd(box,'🦇 עטלפי המערה','לחצו על חמישה עטלפים לפני שהם בורחים.');
    var grid=el4('div','display:grid;grid-template-columns:repeat(3,64px);gap:6px;justify-content:center;direction:ltr',null,box),cells=[],hits=0,cur=-1;
    var msg=el4('div','min-height:30px;text-align:center;margin-top:8px;font-size:14px','פגיעות: 0/5',box);
    for(var i=0;i<9;i++)(function(i){var b=el4('button',BT+'width:64px;height:64px;font-size:30px;margin:0',null,grid);cells.push(b);
      b.addEventListener('click',function(){if(g.dead||i!==cur)return;cur=-1;b.textContent='';hits++;C.sfx('pick');msg.textContent='פגיעות: '+hits+'/5';if(hits>=5){msg.textContent='המערה שקטה!';g.win('עטלפי המערה');}});})(i);
    var iv=setInterval(function(){if(!g.alive()){clearInterval(iv);return;}if(cur>=0)cells[cur].textContent='';var n;do{n=Math.floor(Math.random()*9);}while(n===cur);cur=n;cells[n].textContent='🦇';},950);
    g.solve=function(){clearInterval(iv);g.win('test');};
  });F4('secret_bat_game');}catch(e){console.error('r4 secret',e);}

  /* 4. כביסה: חבל כביסה עם בגדים מתנופפים */
  try{var gl=g4(-11.4,0,35.9,0);gl.scale.x=.6;
    [-1.9,1.9].forEach(function(x){a4(gl,q4C,m4(0x5a4a3a,.8),.04,2.0,.04,x,1.0,0);});
    a4(gl,q4B,m4(0xcfc6b0,.9),3.8,.012,.012,0,1.95,.0);
    var cl=[],cc=[0xe8e0d0,0x4a78e0,0xd04a4a,0xe0c040];
    for(var i=0;i<4;i++){var c=new T.Group();c.position.set(-1.35+i*.9,1.93,0);gl.add(c);a4(c,q4B,m4(cc[i],.9),.4,.5,.012,0,-.25,0);a4(c,q4B,m4(0x8a6a3a,.8),.04,.06,.02,0,0,0);cl.push(c);}
    C.winAnim.push(function(t){for(var i=0;i<4;i++)cl[i].rotation.z=Math.sin(t*1.3+i*1.7)*.07;});
    C.items.r4cloth=function(){say4('cl',['חבל כביסה עם בגדים נוטפים 🧦. כמה זמן הם תלויים כאן? עוד מהחנוכה שעבר.','הסדין החצי כחול מתנופף כאילו יש כאן רוח. אולי יש.','מישהו שכח גרב בודד. הגרב השני כנראה בכביסה אחרת.']);C.sfx('pick');};
    var h=C.mkHit('r4cloth',-11.4,1.4,35.9,.7);h.position.y+=FY;h.material.visible=false;
    F4('laundry_clothesline');}catch(e){console.error('r4 line',e);}

  /* 5. דוודים: אדי קיטור עולים מצינור + צפצוף לחיצה */
  try{var sg=g4(4.3,0,28.9,0);
    a4(sg,q4C,m4(0x6a6a70,.4,.7),.07,.9,.07,0,.45,0);a4(sg,q4C,m4(0x3a3a40,.5,.6),.1,.05,.1,0,.9,0);
    var pf=[],pm=new T.MeshBasicMaterial({color:0xdddddd,transparent:true,opacity:.35,depthWrite:false});
    for(var j=0;j<4;j++){var p=a4(sg,q4S,pm,.08,.08,.08,0,.95,0);pf.push(p);}
    C.winAnim.push(function(t){for(var j=0;j<4;j++){var u=((t*.5+j*.25)%1);pf[j].position.set(Math.sin(t+j)*.05*u,.95+u*.9,0);var s=.06+u*.16;pf[j].scale.set(s,s,s);}});
    C.items.r4steam=function(){say4('st',['שששש! קיטור בורח מהצינור 💨. הוא כבר שנים בורח, אף אחד לא רודף.','הצינור שורק מנגינה. זו כנראה "מעוז צור".']);C.sfx('bad');};
    var h2=C.mkHit("r4steam",4.3,.9,28.9,.6);h2.position.y+=FY;h2.material.visible=false;
    sg.visible=false; /* ויזואלי: צינור כפול על אותו קיר (4.35,28.6 כבר קיים) */
    F4('boiler_steam_pipe');}catch(e){console.error('r4 steam',e);}

  /* 6. כספת: שעון חול זהב על כן */
  try{var hg=g4(-3.9,0,31.2,0);
    a4(hg,q4B,m4(0x3a2a1a,.8),.34,.9,.34,0,.45,0);
    var hy=.92;a4(hg,q4C,m4(0xc79a3b,.35,.7),.16,.03,.16,0,hy,0);a4(hg,q4C,m4(0xc79a3b,.35,.7),.16,.03,.16,0,hy+.4,0);
    var gm=new T.MeshStandardMaterial({color:0xcfe8f0,roughness:.1,transparent:true,opacity:.35});
    a4(hg,q4C,gm,.06,.18,.06,0,hy+.11,0);a4(hg,q4C,gm,.06,.18,.06,0,hy+.29,0);
    var sd=a4(hg,q4C,m4(0xe8c870,.9),.05,.1,.05,0,hy+.07,0),sd2=a4(hg,q4C,m4(0xe8c870,.9),.05,.1,.05,0,hy+.33,0);
    [-1,1].forEach(function(x){[-1,1].forEach(function(z){a4(hg,q4C,m4(0xc79a3b,.35,.7),.015,.4,.015,x*.07,hy+.2,z*.07);});});
    C.winAnim.push(function(t){var u=(t*.08)%1;sd.scale.y=.1*(1-u)+.001;sd.position.y=hy+.02+.05*(1-u);sd2.scale.y=.1*u+.001;sd2.position.y=hy+.38-.05*u;});
    C.items.r4glass=function(){say4('hg',['שעון חול זהב ⏳. החול יורד, והחנוכה נגמרת בסוף.','הזמן בכספת עובר אחרת. בעיקר לאט.']);C.sfx('pick');};
    var h3=C.mkHit('r4glass',-3.9,1.1,31.2,.6);h3.position.y+=FY;h3.material.visible=false;
    F4('vault_hourglass');}catch(e){console.error('r4 glass',e);}

  /* 7. יקב: חבית עם ברז מטפטף ושלולית */
  try{var br4=g4(-6.4,0,26.5,-PI/2);
    var bw=m4(0x7a5230,.8);a4(br4,q4C,bw,.42,.8,.42,0,.4,0);[.15,.65].forEach(function(y){a4(br4,q4C,m4(0x2a2a2e,.5,.6),.435,.04,.435,0,y,0);});
    a4(br4,q4C,m4(0xb8863a,.4,.6),.04,.12,.04,0,.3,.43).rotation.x=PI/2;
    var dr=a4(br4,q4S,new T.MeshStandardMaterial({color:0x8a1a2a,roughness:.2}),.02,.03,.02,0,.2,.46);
    var pd=a4(br4,q4C,new T.MeshStandardMaterial({color:0x5a0a18,roughness:.2}),.1,.004,.1,0,.003,.5);
    C.winAnim.push(function(t){var u=(t*.9)%1;dr.position.y=.3-u*u*.3;dr.visible=u<.95;var w=.06+.1*Math.max(0,u-.9)*10;pd.scale.x=pd.scale.z=.1+.02*Math.sin(t*3)*0+(u>.9?.02:0)+(w-.06)*0;});
    C.items.r4barrel=function(){say4('br',['חבית יין עם ברז מטפטף 🍷. טיפה אחת בכל שנייה, עד שהיא נגמרת.','הכתם על הרצפה כבר קיבל שם. קוראים לו "סמיר".']);C.sfx('pick');};
    var h4=C.mkHit('r4barrel',-6.4,.5,26.5,.6);h4.position.y+=FY;h4.material.visible=false;
    F4('cellar_dripping_barrel');}catch(e){console.error('r4 barrel',e);}
})();}catch(e){console.error('r4 basement',e);}

/* ================= ריצה 11 (basement): שלושה משחקי חדר חדשים (משתלבים עם הקיימים) ================= */
try{(function(){
  var F=function(k){(C.feats=C.feats||[]).push('r11:basement:'+k);};
  function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
  function shf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
  var BT='padding:0;min-width:52px;min-height:52px;border-radius:12px;border:2px solid rgba(255,255,255,.3);background:rgba(255,255,255,.1);color:#fff;font-size:24px;cursor:pointer;touch-action:manipulation;margin:3px;';
  function hd(box,t,s){el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center',t,box);el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4',s,box);}
  /* מעטפת: כל משחק חדש מתחלף עם המשחק הקיים של החדר (פעם זה ופעם זה), בלי לדרוס אותו */
  var pending=[];
  function mix(id,fn,feat){pending.push(function(){
    var old=C.roomGames[id],cur=null,n=0;
    var f=function(box,done){
      var useNew=!old||(n++%2===0);
      if(!useNew){cur=old;return old(box,done);}
      var g={dead:false,won:false};cur={solveForTest:function(){if(g.solve)g.solve();}};
      g.win=function(why){if(g.won)return;g.won=true;g.dead=true;done(why);};
      g.alive=function(){return !g.dead&&box.isConnected;};
      box.textContent='';box.style.direction='rtl';fn(box,g);};
    f.roomId=id;f.mixed=true;f.oldGame=old;f.solveForTest=function(box){if(cur&&cur.solveForTest)cur.solveForTest(box);};
    C.roomGames[id]=f;F(feat);});}
  function install(){pending.forEach(function(p){try{p();}catch(e){console.error('r11 mix',e);}});pending=[];}
  if(document.readyState==='complete')setTimeout(install,0);else window.addEventListener('load',function(){setTimeout(install,0);});

  /* 1. יקב: מיון בקבוקים לפי כמות היין (החלפת שני בקבוקים בכל פעם) */
  mix('b_cellar',function(box,g){
    hd(box,'🍾 מיון בקבוקים','סדרו את הבקבוקים מהכי ריק (מימין) עד הכי מלא (משמאל). לחצו על שני בקבוקים כדי להחליף ביניהם.');
    var lv=shf([1,2,3,4,5]);while(lv.every(function(v,i){return v===i+1;}))lv=shf(lv);
    var row=el('div','display:flex;justify-content:center;align-items:flex-end;gap:8px;direction:rtl;height:150px',null,box),sel=-1,bs=[];
    var msg=el('div','min-height:28px;text-align:center;margin-top:8px;font-size:14px','',box);
    function draw(){bs.forEach(function(b,i){b.style.height=(40+lv[i]*20)+'px';b.style.background='linear-gradient(to top,#7a1230 '+(lv[i]*20)+'%,rgba(255,255,255,.12) '+(lv[i]*20)+'%)';b.style.outline=sel===i?'3px solid #ffe9b0':'none';});}
    function sorted(){return lv.every(function(v,i){return v===i+1;});}
    for(var i=0;i<5;i++)(function(i){var b=el('button','width:48px;border-radius:14px 14px 8px 8px;border:2px solid rgba(255,255,255,.4);cursor:pointer;touch-action:manipulation;padding:0',null,row);bs.push(b);
      b.onclick=function(){if(g.dead)return;C.sfx('pick');if(sel<0){sel=i;}else{var t=lv[sel];lv[sel]=lv[i];lv[i]=t;sel=-1;if(sorted()){draw();msg.textContent='כל הבקבוקים בשורה!';g.win('מיון בקבוקים');return;}}draw();};})(i);
    draw();g.solve=function(){lv=[1,2,3,4,5];draw();g.win('test');};
  },'cellar_bottle_sort_game');

  /* 2. דוודים: ווסת הלחץ (שומרים את המחט באזור הירוק שלוש שניות) */
  mix('b_boiler',function(box,g){
    hd(box,'🌡️ ווסת הלחץ','לחצו שוב ושוב על "הוסיפו אש" כדי לשמור את המחט באזור הירוק במשך 4 שניות רצופות. הלחץ יורד מעצמו.');
    var wrap=el('div','position:relative;width:60px;height:170px;margin:6px auto;border:2px solid rgba(255,255,255,.4);border-radius:10px;background:rgba(0,0,0,.35);overflow:hidden',null,box);
    var zone=el('div','position:absolute;left:0;right:0;bottom:45%;height:20%;background:rgba(60,200,90,.45)',null,wrap);
    var nd=el('div','position:absolute;left:0;right:0;height:6px;background:#ff5a3c;bottom:10%',null,wrap);
    var bar=el('div','height:8px;width:0;background:#3ab04a;border-radius:4px;margin:6px auto;max-width:200px',null,box);
    var btn=el('button',BT+'display:block;width:100%;height:56px;background:#b45309;font-size:18px','🔥 הוסיפו אש',box);
    var p=20,ok=0;btn.onclick=function(){if(g.dead)return;p=Math.min(100,p+9);C.sfx('pick');};
    var iv=setInterval(function(){if(!g.alive()){clearInterval(iv);return;}p=Math.max(0,p-1.6);nd.style.bottom=Math.min(94,p)+'%';
      if(p>=45&&p<=65)ok++;else ok=0;bar.style.width=Math.min(100,ok/40*100)+'%';
      if(ok>=40){clearInterval(iv);g.win('ווסת הלחץ');}},100);
    g.solve=function(){clearInterval(iv);g.win('test');};
  },'boiler_pressure_game');

  /* 3. כביסה: זוגות בגדים (זיכרון) */
  mix('b_laundry',function(box,g){
    hd(box,'🧺 זוגות כביסה','הפכו שני כרטיסים כדי למצוא זוגות זהים. מצאו את כל ששת הזוגות.');
    var E=['🧦','👕','👖','🧣','🧤','👗'],deck=shf(E.concat(E)),open=[],found=0,lock=false;
    var grid=el('div','display:grid;grid-template-columns:repeat(4,60px);gap:6px;justify-content:center;direction:ltr',null,box);
    var msg=el('div','min-height:28px;text-align:center;margin-top:8px;font-size:14px','זוגות: 0/6',box);
    var cs=deck.map(function(v,i){var b=el('button',BT+'width:60px;height:60px;margin:0;font-size:28px;background:#4a5a6a','🧺',grid);
      b.onclick=function(){if(g.dead||lock||b.disabled||open.indexOf(i)>=0)return;b.textContent=v;b.style.background='#6a7a8a';C.sfx('pick');open.push(i);
        if(open.length===2){var a=open[0],c=open[1];if(deck[a]===deck[c]){cs[a].disabled=cs[c].disabled=true;cs[a].style.background=cs[c].style.background='#2f7a45';open=[];found++;msg.textContent='זוגות: '+found+'/6';if(found>=6){msg.textContent='כל הכביסה מקופלת!';g.win('זוגות כביסה');}}
          else{lock=true;C.sfx('bad');setTimeout(function(){[a,c].forEach(function(k){cs[k].textContent='🧺';cs[k].style.background='#4a5a6a';});open=[];lock=false;},700);}}};return b;});
    g.solve=function(){g.win('test');};
  },'laundry_pairs_game');
})();}catch(e){console.error('r11 games',e);}

/* ================= ריצה 11 (basement): ששה פרטים חדשים ================= */
try{(function(){
  var F=function(k){(C.feats=C.feats||[]).push('r11:basement:'+k);};
  var M={};function mt(h,r,m){var k=h+'_'+r+'_'+m;return M[k]||(M[k]=new T.MeshStandardMaterial({color:h,roughness:r,metalness:m||0}));}
  var gb=new T.BoxGeometry(1,1,1),gc=new T.CylinderGeometry(1,1,1,10),gs=new T.SphereGeometry(1,8,6);
  function ad(par,g,m,sx,sy,sz,x,y,z){var o=new T.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);par.add(o);return o;}
  function grp(x,y,z,ry){var g=new T.Group();g.position.set(x,FY+y,z);g.rotation.y=ry||0;scene.add(g);return g;}
  var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
  function item(key,x,y,z,r,msgs,sfx){C.items[key]=function(){say(key,msgs);C.sfx(sfx||'pick');};ihit(key,x,y,z,r);}
  function sign(w,h,tw,th,draw){return new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:C.canvasTex(tw,th,draw)}));}
  /* אנימציה רק כשהאובייקט בפריים: onBeforeRender מסמן שצויר */
  function seen(mesh){var st={on:true};mesh.onBeforeRender=function(){st.on=true;};return function(){if(!st.on)return false;st.on=false;return true;};}

  /* 1. מסדרון: מטף כיבוי אש תלוי על הקיר הצפוני עם שלט */
  try{var ex=grp(-7.6,0,18.32,0);
    ad(ex,gb,mt(0x8a8a90,.4,.5),.2,.5,.03,0,1.35,0);
    ad(ex,gc,mt(0xb8201c,.35,.3),.09,.46,.09,0,1.32,.07);
    ad(ex,gc,mt(0xb8201c,.35,.3),.055,.06,.055,0,1.58,.07);
    ad(ex,gc,mt(0x222226,.5,.4),.02,.02,.1,.05,1.62,.07);
    ad(ex,gb,mt(0x222226,.7,0),.03,.3,.015,.1,1.2,.07).rotation.z=-.5;
    var sg=sign(.3,.18,128,80,function(c,w,h){c.fillStyle='#b8201c';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font='bold 22px sans-serif';c.textAlign='center';c.direction='rtl';c.fillText('מטף כיבוי',w/2,34);c.font='bold 22px sans-serif';c.fillText('אש',w/2,64);});
    sg.position.set(0,1.82,.02);ex.add(sg);
    item('r11ext',-7.6,1.35,18.5,.5,['מטף כיבוי אש מלפני שנים 🧯. הבדיקה האחרונה סומנה בגיר על הקיר.','לפידים, נרות, דוודים. מישהו כאן חושב קדימה.'],'ok');
    F('hall_extinguisher');}catch(e){console.error('r11 ext',e);}

  /* 2. יקב: כד חרס גדול עם ענפי גפן, עלים מתנועעים */
  try{var vs=grp(-9.75,0,26.75,0);
    var sv=seen(ad(vs,gc,mt(0x8a4a2a,.9,0),.26,.62,.26,0,.31,0));ad(vs,gc,mt(0x8a4a2a,.9,0),.17,.1,.17,0,.66,0);ad(vs,gc,mt(0x6a3418,.9,0),.2,.04,.2,0,.72,0);
    var lv=[];for(var i=0;i<5;i++){var l=ad(vs,gs,mt(0x3f7a2f,.8,0),.13,.02,.09,Math.cos(i*1.26)*.12,.9+i*.09,Math.sin(i*1.26)*.12);l.rotation.z=(i%2?.4:-.4);lv.push(l);}
    ad(vs,gc,mt(0x5a3c1c,.9,0),.012,.28,.012,0,.86,0);
    for(var k=0;k<3;k++)ad(vs,gs,mt(0x4a1a5a,.4,0),.035,.035,.035,Math.cos(k*2.1)*.1,.76,Math.sin(k*2.1)*.1+.02);
    C.winAnim.push(function(t){if(!sv())return;for(var i=0;i<5;i++)lv[i].rotation.x=Math.sin(t*1.7+i)*.18;});
    item('r11vase',-9.75,.7,26.75,.5,['כד חרס עם גפן שצמחה בלי שאף אחד השקה. ביקב זה כנראה מובן מאליו 🍇','הענבים הקטנים עוד לא בשלים. נחכה לשנה הבאה.']);
    F('cellar_vine_pot');}catch(e){console.error('r11 vase',e);}

  /* 3. דוודים: ערימת בולי עץ וגרזן ליד החימום */
  try{var lg=grp(-2.05,0,27.9,0);
    for(var r=0;r<3;r++)for(var c=0;c<3-r;c++){var o=ad(lg,gc,mt(r%2?0x6a4a2a:0x7a5632,.95,0),.09,.5,.09,-.12*(2-r)+c*.24-.0,.09+r*.16,0);o.rotation.x=PI/2;ad(lg,gc,mt(0xc9a46a,.9,0),.075,.005,.075,-.12*(2-r)+c*.24,.09+r*.16,.26).rotation.x=PI/2;}
    var ax=grp(-1.45,0,27.6,.5);ad(ax,gc,mt(0x7a5632,.9,0),.018,.5,.018,0,.25,0).rotation.z=.15;ad(ax,gb,mt(0x4a4a50,.4,.7),.12,.1,.025,-.07,.5,0);
    item('r11logs',-1.9,.3,27.9,.6,['ערימת בולי עץ ליד הדוודים 🪵. הגיבוי, אם הפחם יגמר.','הגרזן נשען שם כבר שנים. אף אחד לא מעז לשאול למה.']);
    F('boiler_log_pile');}catch(e){console.error('r11 logs',e);}

  /* 4. מחסן חנוכה: מנורת שמן מהבהבת על שרפרף (בלי תאורה אמיתית: להבה זוהרת בלבד) */
  try{var ol=grp(12.2,0,23.7,0);
    var so=seen(ad(ol,gc,mt(0x5a3c1c,.9,0),.16,.4,.16,0,.2,0));ad(ol,gc,mt(0x4a3018,.9,0),.19,.03,.19,0,.41,0);
    ad(ol,gc,mt(0xc79a3b,.35,.7),.07,.07,.07,0,.48,0);ad(ol,gs,mt(0xc79a3b,.35,.7),.1,.05,.1,0,.54,0);ad(ol,gc,mt(0xc79a3b,.35,.7),.015,.05,.015,.1,.54,0).rotation.z=PI/2;
    var fl=ad(ol,gs,new T.MeshBasicMaterial({color:0xffb347}),.04,.09,.04,.14,.6,0);
    var gl=ad(ol,gs,new T.MeshBasicMaterial({color:0xffb347,transparent:true,opacity:.22,depthWrite:false}),.09,.12,.09,.14,.6,0);
    C.winAnim.push(function(t){if(!so())return;var s=1+.2*Math.sin(t*9)+.1*Math.sin(t*14.3);fl.scale.y=.09*s;fl.position.x=.14+Math.sin(t*5)*.004;gl.scale.setScalar(.09*(1+.08*Math.sin(t*7)));});
    item('r11lamp',12.2,.55,23.7,.5,['מנורת שמן קטנה על שרפרף 🪔. הלהבה רוקדת, למרות שאין רוח.','שמן זית זך. בדיוק מה שצריך כאן בחנוכה.'],'ok');
    F('storage_oil_lamp');}catch(e){console.error('r11 lamp',e);}

  /* 5. כביסה: כיור אבן עם ברז מטפטף */
  try{var sk=grp(-12.4,0,30.65,0);
    var ss=seen(ad(sk,gb,mt(0x8c8a82,.9,0),.8,.12,.5,0,.85,0));ad(sk,gb,mt(0x6e6c66,.95,0),.7,.5,.4,0,.55,0);
    ad(sk,gb,mt(0x3c4a52,.3,0),.56,.03,.34,0,.915,.0);
    ad(sk,gb,mt(0x6e6c66,.95,0),.06,.6,.06,-.3,.3,.18);ad(sk,gb,mt(0x6e6c66,.95,0),.06,.6,.06,.3,.3,.18);
    ad(sk,gb,mt(0x8c8a82,.9,0),.8,.3,.04,0,1.05,-.23);
    ad(sk,gc,mt(0xb8863a,.4,.7),.02,.18,.02,0,1.04,-.12);ad(sk,gc,mt(0xb8863a,.4,.7),.02,.12,.02,0,1.13,-.04).rotation.x=PI/2;
    var dp=ad(sk,gs,mt(0x9ad0f0,.1,0),.012,.02,.012,0,1.05,.0);
    C.winAnim.push(function(t){if(!ss())return;var u=(t*1.1)%1;dp.position.y=1.06-u*u*.14;dp.visible=u<.9;});
    item('r11sink',-12.4,.95,30.9,.55,['כיור אבן עם ברז שמטפטף 💧. שוטפים כאן כתמי שמן ורוטב סופגניות.','טיפ. טיפ. הקצב הזה כמעט מעוז צור.']);
    F('laundry_stone_sink');}catch(e){console.error('r11 sink',e);}

  /* 6. כספת: שטיח אדום עם מנורה ארוגה מתחת לשולחן */
  try{var rg=grp(-1.1,.02,32.6,0);
    var rt=C.canvasTex(256,160,function(c,w,h){c.fillStyle='#7a1620';c.fillRect(0,0,w,h);c.strokeStyle='#d9b45a';c.lineWidth=5;c.strokeRect(10,10,w-20,h-20);c.lineWidth=2;c.strokeRect(20,20,w-40,h-40);
      c.fillStyle='#d9b45a';c.fillRect(w/2-3,70,6,50);c.fillRect(w/2-28,120,56,6);for(var i=-3;i<=3;i++){var cx=w/2+i*15;c.fillRect(cx-1.5,72+Math.abs(i)*2,3,34-Math.abs(i)*2);c.beginPath();c.arc(cx,68+Math.abs(i)*2,4,0,6.3);c.fillStyle='#ffd45a';c.fill();c.fillStyle='#d9b45a';}c.fillRect(w/2-45,104,90,3);
      for(var k=0;k<60;k++){c.fillStyle='rgba(0,0,0,'+(Math.random()*.1)+')';c.fillRect(Math.random()*w,Math.random()*h,2,2);}});
    var rm=new T.Mesh(new T.PlaneGeometry(1.7,1.06),new T.MeshStandardMaterial({map:rt,roughness:1}));rm.rotation.x=-PI/2;rg.add(rm);
    item('r11rug',-1.1,.1,32.6,.8,['שטיח אדום עם מנורה ארוגה בזהב 🕎. חיכו לו כאן, מתחת לשולחן.','הקצה מקופל מעט. אולי מישהו כבר בדק מתחתיו.']);
    F('vault_menorah_rug');}catch(e){console.error('r11 rug',e);}
})();}catch(e){console.error('r11 objs',e);}
});
