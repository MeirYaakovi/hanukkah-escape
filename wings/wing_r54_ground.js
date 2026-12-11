/* wing_r54_ground: קומת הקרקע, ריצה 54. שני משחקי חדר חדשים (50/50 מול הקיים, CASTLE.r54force כופה):
   "שלט הניאון" (studio, נונוגרם 4x4) ו"צביעת המפה" (garage, 3 צבעים בגרף) + 4 אביזרים (studio, archive, hall, pool_b).
   בלי אורות, גאומטריות משותפות, אנימציה רק כשהשחקן קרוב. */
addWing('r54_ground',function(C){
var T=C.THREE,scene=C.scene,PI=Math.PI,MC={},A=[];
function ERR(n,e){console.error('r54_ground '+n+': '+(e&&e.stack?e.stack:e));}
function M(h,r,m){var k=h+'_'+r+'_'+m;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0}));}
var UB=new T.BoxGeometry(1,1,1),US=new T.SphereGeometry(1,10,8),UC=new T.CylinderGeometry(1,1,1,12);
function bx(g,w,h,d,m,x,y,z){var o=new T.Mesh(UB,m);o.scale.set(w,h,d);o.position.set(x,y,z);g.add(o);return o;}
function sp(g,rx,ry,rz,m,x,y,z){var o=new T.Mesh(US,m);o.scale.set(rx,ry,rz);o.position.set(x,y,z);g.add(o);return o;}
function cy(g,rt,h,m,x,y,z){var o=new T.Mesh(UC,m);o.scale.set(rt,h,rt);o.position.set(x,y,z);g.add(o);return o;}
function grp(x,y,z,ry){var o=new T.Group();o.userData.r54=1;o.position.set(x,y,z);o.rotation.y=ry||0;scene.add(o);return o;}
var AC=null;
function tone(f0,f1,dur,type,vol){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(vol||.1,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+.05);}catch(e){}}
function hit(name,x,y,z,r,fn){C.items[name]=fn;return C.mkHit(name,x,y,z,r);}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function sfx(k){try{C.sfx&&C.sfx(k);}catch(e){}}
function rnd(n){return Math.floor(Math.random()*n);}
function reg(key,room){C.feat=C.feat||{};C.feats=C.feats||[];C.feat['ground_r54_'+key]=room;C.feats.push('r54:ground-'+key);}
function near(x,z,r){try{var p=C.camera||camera;return Math.abs(p.position.x-x)<r&&Math.abs(p.position.z-z)<r;}catch(e){return true;}}
var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.3);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';

/* מציאת מקום פנוי: הרהיטים בטירה ממוזגים לרשתות גדולות, לכן סורקים משולשים ומסמנים תאים תפוסים ברשת של 20 ס"מ.
   הסריקה רצה פעם אחת בחדר, 2.5 שניות אחרי הטעינה, ומזיזה את החפץ לנקודה הפנויה הקרובה ביותר למועדפת. */
function roomOf(id){var rs=C.ROOMS||window.ROOMS||[],i;for(i=0;i<rs.length;i++)if(rs[i].id===id)return rs[i];return null;}
var V0=new T.Vector3(),V1=new T.Vector3(),V2=new T.Vector3();
function occupancy(rm,h){var b=rm.b,CS=.2,nx=Math.ceil((b[1]-b[0])/CS)+1,nz=Math.ceil((b[3]-b[2])/CS)+1,occ=new Uint8Array(nx*nz),y0=(rm.y||0)+.15,y1=(rm.y||0)+h;
  scene.updateMatrixWorld(true);
  scene.traverse(function(o){if(!o.isMesh||o.isInstancedMesh||o.userData.r54||(o.parent&&o.parent.userData.r54)||!o.visible)return;
    if(o.material&&!Array.isArray(o.material)&&(o.material.transparent&&o.material.opacity<.9||o.material.depthWrite===false))return;
    var g=o.geometry;if(!g||!g.attributes||!g.attributes.position)return;
    if(!g.boundingBox)g.computeBoundingBox();var bb=g.boundingBox.clone().applyMatrix4(o.matrixWorld);
    if(bb.max.x<b[0]||bb.min.x>b[1]||bb.max.z<b[2]||bb.min.z>b[3]||bb.max.y<y0||bb.min.y>y1)return;
    var pos=g.attributes.position,ix=g.index,n=ix?ix.count:pos.count,m=o.matrixWorld,i;
    for(i=0;i+2<n;i+=3){
      var a=ix?ix.getX(i):i,c=ix?ix.getX(i+1):i+1,d=ix?ix.getX(i+2):i+2;
      V0.fromBufferAttribute(pos,a).applyMatrix4(m);V1.fromBufferAttribute(pos,c).applyMatrix4(m);V2.fromBufferAttribute(pos,d).applyMatrix4(m);
      var mn=Math.min(V0.y,V1.y,V2.y),mx=Math.max(V0.y,V1.y,V2.y);if(mx<y0||mn>y1)continue;
      var e1=V0.distanceTo(V1),e2=V1.distanceTo(V2),e3=V2.distanceTo(V0),em=Math.max(e1,e2,e3);if(em>4)continue;
      var k=Math.max(1,Math.ceil(em/.12)),p,q;
      for(p=0;p<=k;p++)for(q=0;q<=k-p;q++){var w0=p/k,w1=q/k,w2=1-w0-w1,py=V0.y*w0+V1.y*w1+V2.y*w2;if(py<y0||py>y1)continue;
        var px2=V0.x*w0+V1.x*w1+V2.x*w2,pz2=V0.z*w0+V1.z*w1+V2.z*w2,iu=Math.floor((px2-b[0])/CS),iv=Math.floor((pz2-b[2])/CS);
        if(iu>=0&&iv>=0&&iu<nx&&iv<nz)occ[iu*nz+iv]=1;}}});
  return {occ:occ,nx:nx,nz:nz,CS:CS};}
function place(id,px,pz,r,h,ex){try{var rm=roomOf(id),b=rm&&rm.b,best=null,bd=1e9,x,z;if(!b)return [px,pz,0];
  var O=occupancy(rm,h),rr=Math.ceil((r+.1)/O.CS);
  for(x=b[0]+.7;x<=b[1]-.7;x+=.2)for(z=b[2]+.7;z<=b[3]-.7;z+=.2){
    if(ex&&ex.some(function(e){return x>e[0]&&x<e[1]&&z>e[2]&&z<e[3];}))continue;
    var sp0=rm.spawn;if(Math.abs(x-sp0[0])<1.6&&Math.abs(z-sp0[1])<1.6)continue;
    var ci=Math.round((x-b[0])/O.CS),cj=Math.round((z-b[2])/O.CS),ok=true,u,v;
    for(u=-rr;u<=rr&&ok;u++)for(v=-rr;v<=rr;v++){if(u*u+v*v>rr*rr)continue;var a2=ci+u,b2=cj+v;if(a2<0||b2<0||a2>=O.nx||b2>=O.nz||O.occ[a2*O.nz+b2]){ok=false;break;}}
    if(!ok)continue;var d=(x-px)*(x-px)+(z-pz)*(z-pz);if(d<bd){bd=d;best=[x,z];}}
  var P=best||[px,pz];return [P[0],P[1],Math.atan2((rm.cx||0)-P[0],(rm.cz||0)-P[1]),!!best];}catch(e){ERR('place',e);return [px,pz,0,false];}}
C.r54occ=occupancy;var RL=[];
function reloc(P,room,r,h,g,hm,hy,ex){RL.push(function(){var Q=place(room,P[0],P[1],r,h,ex);if(!Q[3])return;P[0]=Q[0];P[1]=Q[1];g.position.x=Q[0];g.position.z=Q[1];g.rotation.y=Q[2];hm.position.set(Q[0],hy,Q[1]);});}

/* מעטפת משותפת: משחק חדש שמתחלף 50/50 עם הקיים */
function variant(id,key,build){
  var old=C.roomGames&&C.roomGames[id],cur=null,last=null;
  var f=function(box,done){
    if(old&&!C.r54force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;if(last){last.dead=true;last.timers.forEach(clearTimeout);last.ints.forEach(clearInterval);}
    var g={dead:false,won:false,timers:[],ints:[]};last=g;g.win=function(why){if(g.won&&g.dead)return;g.won=true;g.dead=true;done(why);};
    g.later=function(f2,ms){var t=setTimeout(function(){if(!g.dead&&box.isConnected)f2();},ms);g.timers.push(t);return t;};
    g.every=function(f2,ms){var t=setInterval(function(){if(g.dead||!box.isConnected){clearInterval(t);return;}f2();},ms);g.ints.push(t);return t;};
    box.textContent='';box.style.direction='rtl';
    build(box,done,g);
  };
  f.roomId=id;f.isR54=true;
  f.solveForTest=function(box){if(cur&&cur!==f&&cur.solveForTest){return cur.solveForTest(box);}if(last&&last.solve)last.solve(box);};
  C.roomGames[id]=f;C.r54games=C.r54games||{};C.r54games[id]=f;reg('game_'+key,id);
}

/* ===== משחק 2: צביעת המפה (garage). 6 אזורים, 3 צבעים, שכנים לא באותו צבע ===== */
try{variant('garage','mapcolor',function(box,done,g){
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','🗺️ צביעת המפה',box);
  el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4','צבעו כל אזור באחד משלושה צבעים (לחיצה מחליפה). שני אזורים שמחוברים בקו לא יכולים להיות באותו צבע.',box);
  var st=el('div','text-align:center;font-size:16px;min-height:24px;margin-bottom:4px',null,box);
  var NN=6,sol=[],i,j,E=[],cur=[],COL=['#e0463a','#2c6fbf','#f2c230'],SYM=['●','▲','■'];
  var base=[0,1,2,0,1,2];for(i=base.length-1;i>0;i--){j=rnd(i+1);var tmp=base[i];base[i]=base[j];base[j]=tmp;}sol=base;
  var deg=[0,0,0,0,0,0];
  for(i=0;i<NN;i++)for(j=i+1;j<NN;j++)if(sol[i]!==sol[j]&&Math.random()<.72){E.push([i,j]);deg[i]++;deg[j]++;}
  for(i=0;i<NN;i++)for(j=0;j<NN&&deg[i]<2;j++)if(j!==i&&sol[i]!==sol[j]&&!E.some(function(e){return (e[0]===i&&e[1]===j)||(e[0]===j&&e[1]===i);})){E.push([Math.min(i,j),Math.max(i,j)]);deg[i]++;deg[j]++;}
  for(i=0;i<NN;i++)cur.push(0);
  var W=290,H=230,wrap=el('div','position:relative;width:'+W+'px;height:'+H+'px;margin:0 auto;direction:ltr',null,box);
  var P=[];for(i=0;i<NN;i++){var an=-PI/2+i*PI/3;P.push([W/2+Math.cos(an)*104,H/2+Math.sin(an)*84]);}
  var ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('width',W);svg.setAttribute('height',H);svg.style.cssText='position:absolute;left:0;top:0';wrap.appendChild(svg);
  var lines=E.map(function(e){var l=document.createElementNS(ns,'line');l.setAttribute('x1',P[e[0]][0]);l.setAttribute('y1',P[e[0]][1]);l.setAttribute('x2',P[e[1]][0]);l.setAttribute('y2',P[e[1]][1]);l.setAttribute('stroke-width','3');svg.appendChild(l);return l;});
  var nodes=[];
  function chk(){var ok=cur.every(function(v){return v>0;}),bad=false;
    E.forEach(function(e,q){var c=cur[e[0]]>0&&cur[e[0]]===cur[e[1]];lines[q].setAttribute('stroke',c?'#ff5a4a':'rgba(255,255,255,.55)');if(c){bad=true;}});
    if(bad)ok=false;st.textContent=bad?'שני שכנים באותו צבע':'';
    if(ok&&!g.won){st.textContent='🎉 המפה צבועה כהלכה';sfx('ok');g.later(function(){g.win('צבעתם את מפת המוסך בלי שכנים זהים.');},400);}}
  for(i=0;i<NN;i++)(function(k){var b=el('button',BTN+'position:absolute;width:52px;height:52px;border-radius:26px;font-size:22px;font-weight:bold;left:'+(P[k][0]-26)+'px;top:'+(P[k][1]-26)+'px',null,wrap);nodes.push(b);b.setAttribute('aria-label','אזור '+(k+1));
    b.onclick=function(){if(g.won||g.dead)return;cur[k]=cur[k]%3+1;b.style.background=COL[cur[k]-1];b.textContent=SYM[cur[k]-1];b.style.color='#111';tone(260+cur[k]*90,280+cur[k]*90,.07,'triangle',.04);chk();};})(i);
  chk();
  g.solve=function(){for(var k=0;k<NN&&!g.won;k++){while(cur[k]!==sol[k]+1)nodes[k].onclick();}};
});}catch(e){ERR('mapcolor',e);}

/* ===== 1. חדר ההפקה: מכונת קפה על עגלה, אדים עולים ===== */
try{var CP=[0.8,9.0],cg=grp(CP[0],0,CP[1],0),cst=0,cpuff=[],ci;
  var wood=M(0x6a4528,.7),dark=M(0x26262c,.5,.3),stl=M(0xb8bcc4,.3,.8);
  bx(cg,.62,.04,.44,wood,0,.8,0);[[-.27,-.18],[.27,-.18],[-.27,.18],[.27,.18]].forEach(function(p){bx(cg,.04,.78,.04,wood,p[0],.39,p[1]);});bx(cg,.56,.03,.38,wood,0,.2,0);
  bx(cg,.34,.4,.28,dark,0,1.02,-.04);bx(cg,.36,.05,.3,M(0xb02a22,.5),0,1.25,-.04);bx(cg,.3,.03,.22,stl,0,.84,.04);
  cy(cg,.03,.1,stl,0,.97,.1);bx(cg,.08,.02,.08,M(0xe0463a,.3),.1,1.1,.11);
  var cup=cy(cg,.045,.07,M(0xf4f0e6,.5),0,.89,.1);
  for(ci=0;ci<3;ci++){var pf=sp(cg,.05,.05,.05,new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.5,depthWrite:false}),0,1.0,.1);pf.visible=false;pf.userData.o=ci/3;cpuff.push(pf);}
  A.push(function(t){if(!near(CP[0],CP[1],7))return;if(cst>0){cst=Math.max(0,cst-.016);for(var q=0;q<3;q++){var p=cpuff[q],u=((3.2-cst)*.6+p.userData.o)%1;p.visible=cst>0;p.position.set(Math.sin(u*6+q)*.03,1.0+u*.45,.1);var s=.04+u*.08;p.scale.set(s,s,s);p.material.opacity=.5*(1-u);}}
    else if(cpuff[0].visible){for(var q2=0;q2<3;q2++)cpuff[q2].visible=false;}});
  var chm=hit('h54_coffee',CP[0],1.0,CP[1],.5,function(){cst=3.2;sfx('pick');tone(140,70,.5,'sawtooth',.025);setTimeout(function(){tone(900,600,.18,'sine',.05);},500);C.toast(['☕ מכונת קפה של הצוות. יוצא אדים, והקפה כבר נגמר מזמן.','☕ "צריך קפה כדי לצלם". מישהו השאיר פתק: הפולים נגמרו.','☕ הכוס מלאה אדים, אבל היא ריקה. תעלול של הבמאי.'][rnd(3)]);});
  reloc(CP,'studio',.45,1.3,cg,chm,1.0);reg('studio_coffee','studio');}catch(e){ERR('coffee',e);}

/* ===== 2. הארכיון: שעון קוקיה על כן, הציפור יוצאת ומצפצפת ===== */
try{var KP=[-5.8,9.2],kg=grp(KP[0],0,KP[1],0),kbird=new T.Group(),kpend=new T.Group(),kt=0,kfire=0;
  var kw=M(0x5a3a1e,.7),kw2=M(0x7a5230,.7);
  bx(kg,.5,.8,.34,kw,0,.4,0);bx(kg,.36,.3,.24,kw2,0,.95,0);
  var rf1=bx(kg,.3,.03,.3,M(0x3a2414,.8),-.13,1.2,0);rf1.rotation.z=.75;var rf2=bx(kg,.3,.03,.3,M(0x3a2414,.8),.13,1.2,0);rf2.rotation.z=-.75;
  bx(kg,.1,.12,.02,M(0x111111,.9),0,.99,.125);bx(kg,.12,.02,.025,M(0xe8dcc0,.6),0,.92,.13);
  kbird.position.set(0,.99,.1);kg.add(kbird);sp(kbird,.035,.035,.045,M(0xe0b030,.5),0,0,0);sp(kbird,.02,.02,.025,M(0xe0463a,.5),0,.02,.05).scale.z=1.4;kbird.visible=true;kbird.position.z=.0;
  kpend.position.set(0,.78,.18);kg.add(kpend);bx(kpend,.01,.3,.01,M(0xc9a227,.4,.6),0,-.15,0);cy(kpend,.05,.015,M(0xd9b030,.4,.6),0,-.31,0).rotation.x=PI/2;
  [-.1,.1].forEach(function(x,q){bx(kg,.006,.25+q*.08,.006,M(0x888890,.4,.6),x,.62,.19);sp(kg,.035,.05,.035,M(0x6a4a20,.6),x,.47-q*.08,.19);});
  A.push(function(t){if(!near(KP[0],KP[1],7))return;kpend.rotation.z=Math.sin(t*2.2)*.25;
    if(kt>0){kt=Math.max(0,kt-.016);var u=(1-kt/3.3)*3,fr=u%1;kbird.position.z=fr<.6?Math.sin(fr/.6*PI)*.14:0;kbird.rotation.x=fr<.6?-.2:0;
      var n=Math.floor(u);if(n!==kfire&&n<3&&fr<.2){kfire=n;tone(784,622,.12,'square',.04);setTimeout(function(){tone(622,494,.18,'square',.04);},140);}}
    else kbird.position.z=0;});
  var khm=hit('h54_cuckoo',KP[0],1.0,KP[1],.5,function(){if(kt>0)return;kt=3.3;kfire=0;sfx('pick');tone(784,622,.12,'square',.04);setTimeout(function(){tone(622,494,.18,'square',.04);},140);C.toast(['🕰️ קוקיה! הציפור יצאה שלוש פעמים. ועדיין לא ברור מה השעה.','🕰️ "קוקו". היא אומרת את זה בכל שעה, ובכל זאת מאחרת בחצי שעה.'][rnd(2)]);});
  reloc(KP,'archive',.4,1.5,kg,khm,1.0,[[-10,-7.2,8.0,11]]);reg('archive_cuckoo','archive');}catch(e){ERR('cuckoo',e);}

/* ===== 3. הסלון: גיטרה על מעמד, המיתרים רועדים ===== */
try{var GP=[-2.8,-1.0],gg=grp(GP[0],0,GP[1],0),gstr=[],gt=0,gnote=0;
  var gw=M(0xb8742a,.45),gd=M(0x2a1a0e,.7);
  bx(gg,.05,.5,.03,M(0x222222,.7),-.15,.25,-.1).rotation.z=.3;bx(gg,.05,.5,.03,M(0x222222,.7),.15,.25,-.1).rotation.z=-.3;bx(gg,.3,.03,.03,M(0x222222,.7),0,.3,-.1);
  sp(gg,.17,.2,.05,gw,0,.5,0);sp(gg,.13,.15,.05,gw,0,.74,0);sp(gg,.045,.045,.055,gd,0,.58,.01);
  bx(gg,.05,.6,.025,gd,0,1.08,0);bx(gg,.08,.12,.03,gd,0,1.43,0);
  for(var s=0;s<3;s++){var st1=bx(gg,.006,.95,.006,M(0xe8e4d8,.3,.7),-.012+s*.012,.95,.02);gstr.push(st1);}
  A.push(function(t){if(!near(GP[0],GP[1],7))return;if(gt>0){gt=Math.max(0,gt-.016);var d=gt/1.6;for(var q=0;q<3;q++)gstr[q].position.x=-.012+q*.012+Math.sin(t*70+q*2)*.006*d;
      var n=Math.floor((1.6-gt)/.4);if(n!==gnote&&n<4){gnote=n;tone([196,247,294,392][n],[196,247,294,392][n]*.98,.5,'triangle',.05);}}
    else{for(var q2=0;q2<3;q2++)gstr[q2].position.x=-.012+q2*.012;}});
  var ghm=hit('h54_guitar',GP[0],.85,GP[1],.5,function(){gt=1.6;gnote=-1;sfx('pick');C.toast(['🎸 גיטרה אקוסטית על מעמד. פריטה אחת וכל הסלון מזמזם.','🎸 הכוונון קרוב למושלם. כלומר רחוק, אבל באופטימיות.','🎸 "מעוז צור" בשלוש מיתרים. ממש כמעט.'][rnd(3)]);});
  reloc(GP,'hall',.4,1.5,gg,ghm,.85);reg('hall_guitar','hall');}catch(e){ERR('guitar',e);}

/* ===== 4. מרפסת הכחולים: ממטרה מסתובבת עם טיפות ===== */
try{var SP=[10.2,-9.4],sg=grp(SP[0],0,SP[1],0),sarm=new T.Group(),sdr=[],st0=0,sang=0;
  var sbm=M(0x2a7a3a,.5),sbl=M(0x2c6fbf,.4,.2);
  cy(sg,.015,.28,sbl,0,.14,0);cy(sg,.05,.04,sbm,0,.3,0);cy(sg,.12,.01,M(0x3a3a3a,.8),0,.005,0);
  sarm.position.y=.33;sg.add(sarm);bx(sarm,.5,.025,.03,sbm,0,0,0);cy(sarm,.02,.05,sbl,.25,.01,0);cy(sarm,.02,.05,sbl,-.25,.01,0);
  var dm=new T.MeshBasicMaterial({color:0x8fd4ff,transparent:true,opacity:.8,depthWrite:false}),pud=cy(sg,.45,.004,new T.MeshBasicMaterial({color:0x5ab0e8,transparent:true,opacity:.3,depthWrite:false}),0,.004,0);pud.visible=false;
  for(var d=0;d<16;d++){var dr=sp(sg,.02,.02,.02,dm,0,.4,0);dr.visible=false;dr.userData.a=d%2;dr.userData.p=Math.floor(d/2)/8;sdr.push(dr);}
  A.push(function(t){if(!near(SP[0],SP[1],7))return;
    if(st0>0){st0=Math.max(0,st0-.016);sang+=.045;sarm.rotation.y=sang;pud.visible=true;pud.scale.set(.2+Math.min(1,(5-st0))*.45,1,.2+Math.min(1,(5-st0))*.45);
      for(var q=0;q<16;q++){var o=sdr[q],tau=((t*.9+o.userData.p)%1)*.8,ang=-sang+(o.userData.a?PI:0),r=1.4*tau;o.visible=st0>.4;o.position.set(Math.cos(ang)*r,.35+1.5*tau-4.9*tau*tau,Math.sin(ang)*r);}}
    else if(pud.visible){pud.visible=false;for(var q2=0;q2<16;q2++)sdr[q2].visible=false;}});
  var shm=hit('h54_sprinkler',SP[0],.4,SP[1],.5,function(){st0=5;sfx('pick');tone(1400,1000,.05,'square',.02);setTimeout(function(){tone(1400,1000,.05,'square',.02);},120);setTimeout(function(){tone(1400,1000,.05,'square',.02);},240);C.toast(['💦 ממטרה! היא מסתובבת ומרטיבה הכול חוץ מהצמחים.','💦 צ׳יק-צ׳יק-צ׳יק. הרצפה עכשיו רטובה, זהירות על הנעליים.'][rnd(2)]);});
  reloc(SP,'pool_b',.4,.5,sg,shm,.4);reg('poolb_sprinkler','pool_b');}catch(e){ERR('sprinkler',e);}

setTimeout(function(){RL.forEach(function(f){try{f();}catch(e){ERR('reloc',e);}});},2500);
if(A.length)C.winAnim.push(function(t){for(var i=0;i<A.length;i++)A[i](t);});
});
