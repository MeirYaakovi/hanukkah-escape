/* wing_r92_garden: ריצה 92 - הגן. 2 משחקים (g_veg גדר הירק, g_stable ערימות החציר; 50/50, CASTLE.r92force) + 4 עצמים. */
addWing('r92_garden', function(C){
try{
var T=C.THREE,PI=Math.PI,inG=false,hits=[],gt=0;
var grp=new T.Group();grp.visible=false;C.scene.add(grp);grp.userData.r92=1;
var MC={};function M(c,r,m){var k=c+'_'+r+'_'+(m||0);return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:c,roughness:r==null?.85:r,metalness:m||0}));}
function mesh(par,geo,mat,x,y,z){var m=new T.Mesh(geo,mat);m.position.set(x,y,z);par.add(m);return m;}
var GB=new T.BoxGeometry(1,1,1),GS=new T.SphereGeometry(1,8,6),GC8=new T.CylinderGeometry(1,1,1,8),GCN=new T.ConeGeometry(1,1,8);
function Bx(par,w,h,d,mat,x,y,z){var m=mesh(par,GB,mat,x,y,z);m.scale.set(w,h,d);return m;}
function El(par,rx,ry,rz,mat,x,y,z){var m=mesh(par,GS,mat,x,y,z);m.scale.set(rx,ry,rz);return m;}
function Cy(par,rt,h,mat,x,y,z){var m=mesh(par,GC8,mat,x,y,z);m.scale.set(rt,h,rt);return m;}
function Cn(par,r,h,mat,x,y,z){var m=mesh(par,GCN,mat,x,y,z);m.scale.set(r,h,r);return m;}
function G(x,y,z,ry){var g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry||0;grp.add(g);return g;}
function hit(name,x,y,z,r){var h=C.mkHit(name,x,y,z,r);h.visible=false;hits.push(h);return h;}
var cp={x:0,z:0};function anim(x,z,f){C.winAnim.push(function(t){gt=t;if(inG&&Math.abs(cp.x-x)<10&&Math.abs(cp.z-z)<10)f(t);});}
var AC=null;
function tone(f,d,type,v,delay){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),n=AC.createGain(),t0=AC.currentTime+(delay||0);o.type=type||'sine';o.frequency.value=f;n.gain.setValueAtTime(v||.06,t0);n.gain.exponentialRampToValueAtTime(.0005,t0+d);o.connect(n);n.connect(AC.destination);o.start(t0);o.stop(t0+d+.02);}catch(e){}}
var trk=new T.Mesh(new T.PlaneGeometry(.001,.001),new T.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));trk.frustumCulled=false;C.scene.add(trk);
trk.onBeforeRender=function(rd,sc,cam){cp.x=cam.position.x;cp.z=cam.position.z;var on=cam.position.x>12.8&&cam.position.z>-12&&cam.position.z<37;if(on!==inG){inG=on;grp.visible=on;hits.forEach(function(h){h.visible=on;});}};
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function head(box,title,sub){box.textContent='';box.style.direction='rtl';el('div','font-size:18px;font-weight:bold;color:#ffe9b0;text-align:center;margin:4px 0',title,box);el('div','font-size:14px;opacity:.85;text-align:center;margin-bottom:8px;line-height:1.4',sub,box);return el('div','text-align:center;font-size:15px;min-height:22px;margin:6px 0',null,box);}
var BT='border-radius:14px;border:2px solid rgba(255,255,255,.3);color:#fff;cursor:pointer;touch-action:manipulation;padding:0;';
function F92(key,room){C.feat=C.feat||{};C.feat['garden_r92_'+key]=room;C.feats=C.feats||[];C.feats.push('r92:garden-'+key);}
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}last=g;
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r92force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  nf.roomId=id;nf.isR24=true;nf.isR92=true;C.r92games=C.r92games||{};C.r92games[id]=nf;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=nf;F92('game_'+key,id);
}







/* משחק 1. g_veg: "גדר הירק" - סליתרלינק 4x4: מסלול גדר סגור אחד שעובר על הקווים כך שכל מספר מראה כמה צלעות של התא מוקפות */
variant('g_veg','fence-loop',function(box,g){
  var N=4,S=58,P=18,sol=null,cl=[],hs=[],vs=[];
  function ins(m,r,c){return r>=0&&c>=0&&r<N&&c<N&&m[r][c];}
  function gen(){
    for(var tries=0;tries<400;tries++){
      var m=[];for(var r=0;r<N;r++){m.push([0,0,0,0]);}
      var T0=7+Math.floor(Math.random()*5),cells=[[Math.floor(Math.random()*N),Math.floor(Math.random()*N)]];m[cells[0][0]][cells[0][1]]=1;
      var guard=0;while(cells.length<T0&&guard++<200){var b=cells[Math.floor(Math.random()*cells.length)],d=[[1,0],[-1,0],[0,1],[0,-1]][Math.floor(Math.random()*4)],rr=b[0]+d[0],cc=b[1]+d[1];
        if(rr>=0&&cc>=0&&rr<N&&cc<N&&!m[rr][cc]){m[rr][cc]=1;cells.push([rr,cc]);}}
      var seen={},q=[[-1,-1]];seen['-1,-1']=1;
      while(q.length){var p=q.pop();[[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){var rr=p[0]+d[0],cc=p[1]+d[1],k=rr+','+cc;if(rr<-1||cc<-1||rr>N||cc>N||seen[k]||ins(m,rr,cc))return;seen[k]=1;q.push([rr,cc]);});}
      var hole=false;for(var r=0;r<N;r++)for(var c=0;c<N;c++)if(!m[r][c]&&!seen[r+','+c])hole=true;
      if(hole)continue;
      var h=[],v=[];for(var r=0;r<=N;r++){h.push([]);for(var c=0;c<N;c++)h[r].push(ins(m,r-1,c)!=ins(m,r,c)?1:0);}
      for(var r=0;r<N;r++){v.push([]);for(var c=0;c<=N;c++)v[r].push(ins(m,r,c-1)!=ins(m,r,c)?1:0);}
      var bad=false;for(var r=0;r<=N;r++)for(var c=0;c<=N;c++){var dg=(c>0&&h[r][c-1]?1:0)+(c<N&&h[r][c]?1:0)+(r>0&&v[r-1][c]?1:0)+(r<N&&v[r][c]?1:0);if(dg>2)bad=true;}
      if(bad)continue;
      sol={h:h,v:v};return;
    }
    sol={h:[[1,1,1,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,1,1,1]],v:[[1,0,0,0,1],[1,0,0,0,1],[1,0,0,0,1],[1,0,0,0,1]]};
  }
  gen();
  for(var r=0;r<N;r++){cl.push([]);for(var c=0;c<N;c++)cl[r].push(sol.h[r][c]+sol.h[r+1][c]+sol.v[r][c]+sol.v[r][c+1]);}
  for(var r=0;r<=N;r++){hs.push([0,0,0,0]);}for(var r=0;r<N;r++){vs.push([0,0,0,0,0]);}
  head(box,'🌿 גדר הירק','סגרו את ערוגות הירק בגדר אחת רצופה וסגורה, בלי הסתעפויות ובלי חציות. המספר בכל משבצת אומר כמה מארבע צלעותיה מגודרות. הקישו על קו בין שתי נקודות כדי להוסיף או להסיר גדר. משבצות בלי מספר: אין מגבלה.');
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:22px;direction:rtl;line-height:1.4',null,box);
  var W=N*S+2*P,bd=el('div','position:relative;width:'+W+'px;height:'+W+'px;margin:8px auto;direction:ltr;background:#2c4a2a;border-radius:12px;border:2px solid #4c7a44;box-sizing:content-box;touch-action:manipulation',null,box);
  var cn=[],hl=[],vl=[];
  for(var r=0;r<N;r++){cn.push([]);for(var c=0;c<N;c++){var e=el('div','position:absolute;left:'+(P+c*S)+'px;top:'+(P+r*S)+'px;width:'+S+'px;height:'+S+'px;display:flex;align-items:center;justify-content:center;font-size:24px;font-weight:bold;color:#f0e6c0;pointer-events:none',cl[r][c],bd);cn[r].push(e);}}
  function mk(left,top,w,h,horiz,onc){var hb=el('div','position:absolute;left:'+left+'px;top:'+top+'px;width:'+w+'px;height:'+h+'px;cursor:pointer;touch-action:manipulation',null,bd);
    var ln=el('div','position:absolute;border-radius:4px;background:rgba(255,255,255,.1);pointer-events:none;'+(horiz?'left:0;right:0;top:'+(h/2-3)+'px;height:6px':'top:0;bottom:0;left:'+(w/2-3)+'px;width:6px'),null,hb);
    hb.onclick=onc;return ln;}
  for(var r=0;r<=N;r++){hl.push([]);for(var c=0;c<N;c++)hl[r].push(mk(P+c*S+12,P+r*S-14,S-24,28,true,(function(r,c){return function(){tog(hs,r,c);};})(r,c)));}
  for(var r=0;r<N;r++){vl.push([]);for(var c=0;c<=N;c++)vl[r].push(mk(P+c*S-14,P+r*S+12,28,S-24,false,(function(r,c){return function(){tog(vs,r,c);};})(r,c)));}
  for(var r=0;r<=N;r++)for(var c=0;c<=N;c++)el('div','position:absolute;left:'+(P+c*S-5)+'px;top:'+(P+r*S-5)+'px;width:10px;height:10px;border-radius:50%;background:#cfd8b8;pointer-events:none',null,bd);
  var rs=el('button',BT+'display:block;margin:6px auto;min-height:48px;min-width:160px;font-size:16px;background:#3a5a8a',null,box);rs.textContent='🔄 נקו את הגדר';
  function cnt(r,c){return hs[r][c]+hs[r+1][c]+vs[r][c]+vs[r][c+1];}
  function deg(r,c){return (c>0&&hs[r][c-1]?1:0)+(c<N&&hs[r][c]?1:0)+(r>0&&vs[r-1][c]?1:0)+(r<N&&vs[r][c]?1:0);}
  function okAll(){
    for(var r=0;r<N;r++)for(var c=0;c<N;c++)if(cnt(r,c)!==cl[r][c])return false;
    var tot=0,start=null;for(var r=0;r<=N;r++)for(var c=0;c<=N;c++){var d=deg(r,c);if(d!==0&&d!==2)return false;if(d===2){tot++;start=start||[r,c];}}
    if(!start)return false;
    var seen={},q=[start],n=0;seen[start[0]+','+start[1]]=1;
    while(q.length){var p=q.pop(),r=p[0],c=p[1];n++;var nb=[];
      if(c>0&&hs[r][c-1])nb.push([r,c-1]);if(c<N&&hs[r][c])nb.push([r,c+1]);if(r>0&&vs[r-1][c])nb.push([r-1,c]);if(r<N&&vs[r][c])nb.push([r+1,c]);
      nb.forEach(function(x){var k=x[0]+','+x[1];if(!seen[k]){seen[k]=1;q.push(x);}});}
    return n===tot;}
  function paint(){var ne=0;
    for(var r=0;r<=N;r++)for(var c=0;c<N;c++){hl[r][c].style.background=hs[r][c]?'#d9a45a':'rgba(255,255,255,.1)';ne+=hs[r][c];}
    for(var r=0;r<N;r++)for(var c=0;c<=N;c++){vl[r][c].style.background=vs[r][c]?'#d9a45a':'rgba(255,255,255,.1)';ne+=vs[r][c];}
    var good=0;for(var r=0;r<N;r++)for(var c=0;c<N;c++){var ok=cnt(r,c)===cl[r][c];cn[r][c].style.color=ok?'#8be08b':(cnt(r,c)>cl[r][c]?'#ff8a7a':'#f0e6c0');if(ok)good++;}
    st.textContent=good+' מתוך 16 משבצות מתאימות למספר · '+ne+' קטעי גדר';}
  function tog(a,r,c){if(g.won)return;a[r][c]=a[r][c]?0:1;C.sfx('chat');paint();
    if(okAll()){g.tm.push(setTimeout(function(){g.win('הגדר נסגרה בלולאה אחת וכל מספר מתאים. העיזים נשארות בחוץ והירק בפנים.');},500));}}
  rs.onclick=function(){if(g.won)return;for(var r=0;r<=N;r++)for(var c=0;c<N;c++)hs[r][c]=0;for(var r=0;r<N;r++)for(var c=0;c<=N;c++)vs[r][c]=0;paint();};
  paint();
  g.solve=function(){for(var r=0;r<=N;r++)for(var c=0;c<N;c++)hs[r][c]=sol.h[r][c];for(var r=0;r<N;r++)for(var c=0;c<=N;c++)vs[r][c]=sol.v[r][c];paint();g.win('הגדר נסגרה.');};
});

/* משחק 2. g_stable: "ערימות החציר" - מיזוג חבילות חציר זהות בהזזה בכל הכיוונים (בסגנון 2048) עד חבילה של 32 */
variant('g_stable','hay-merge',function(box,g){
  var B=[],GOAL=32,mv=0;for(var i=0;i<16;i++)B.push(0);
  head(box,'🌾 ערימות החציר','הזיזו את כל החבילות בלוח לכיוון אחד (חצים או החלקה על הלוח). שתי חבילות זהות שנפגשות מתמזגות לאחת כפולה. הגיעו לחבילה של '+GOAL+' ק״ג לפני שהמחסן מתמלא.');
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:22px;direction:rtl;line-height:1.4',null,box);
  var bd=el('div','display:grid;grid-template-columns:repeat(4,60px);gap:5px;justify-content:center;direction:ltr;margin:8px auto;padding:7px;background:#4a3a22;border-radius:12px;width:max-content;touch-action:none;user-select:none;-webkit-user-select:none',null,box),cells=[];
  for(var i=0;i<16;i++)cells.push(el('div','width:60px;height:60px;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:22px;font-weight:bold;color:#3a2a10',null,bd));
  var pad=el('div','display:grid;grid-template-columns:repeat(3,64px);gap:6px;justify-content:center;direction:ltr;margin:6px auto',null,box);
  var AR=[['','⬆️',''],['⬅️','⬇️','➡️']];
  function addTile(){var e=[];for(var i=0;i<16;i++)if(!B[i])e.push(i);if(!e.length)return;B[e[Math.floor(Math.random()*e.length)]]=Math.random()<.85?2:4;}
  var COL={0:'#6a5a3a',2:'#f0e2a0',4:'#e8d078',8:'#e0b850',16:'#d89a38',32:'#6ac85a'};
  function paint(){var mx=0;for(var i=0;i<16;i++){var v=B[i];if(v>mx)mx=v;cells[i].textContent=v||'';cells[i].style.background=COL[v]||'#4ac040';cells[i].style.fontSize=v>=100?'18px':'22px';}
    st.textContent='החבילה הגדולה ביותר: '+(mx||0)+' ק״ג · מהלכים: '+mv;return mx;}
  function line(d,k){var a=[];for(var j=0;j<4;j++){var r,c;if(d===0){r=k;c=j;}else if(d===1){r=k;c=3-j;}else if(d===2){r=j;c=k;}else{r=3-j;c=k;}a.push(r*4+c);}return a;}
  function move(d){if(g.won)return;var ch=false;
    for(var k=0;k<4;k++){var ix=line(d,k),vals=ix.map(function(i){return B[i];}).filter(function(x){return x;}),out=[];
      for(var j=0;j<vals.length;j++){if(j+1<vals.length&&vals[j]===vals[j+1]){out.push(vals[j]*2);j++;}else out.push(vals[j]);}
      while(out.length<4)out.push(0);
      for(var j=0;j<4;j++){if(B[ix[j]]!==out[j]){ch=true;B[ix[j]]=out[j];}}}
    if(!ch)return;mv++;addTile();C.sfx('chat');var mx=paint();
    if(mx>=GOAL){g.tm.push(setTimeout(function(){g.win('חבילה של '+GOAL+' ק״ג. המחסן מלא ומסודר, והסוסים כבר מריחים את הארוחה.');},450));return;}
    if(!canMove()){st.textContent='המחסן מלא ואין מהלכים. מתחילים סידור חדש...';g.tm.push(setTimeout(reset,1300));}}
  function canMove(){for(var i=0;i<16;i++){if(!B[i])return true;var r=Math.floor(i/4),c=i%4;if(c<3&&B[i]===B[i+1])return true;if(r<3&&B[i]===B[i+4])return true;}return false;}
  function reset(){if(g.won)return;for(var i=0;i<16;i++)B[i]=0;mv=0;addTile();addTile();paint();}
  var dirOf={'⬅️':0,'➡️':1,'⬆️':2,'⬇️':3};
  AR.forEach(function(row){row.forEach(function(a){if(!a){el('div','',null,pad);return;}var b=el('button',BT+'min-height:52px;font-size:22px;background:#3a5a8a',a,pad);b.onclick=function(){move(dirOf[a]);};});});
  var sx=0,sy=0,dn=false;
  bd.addEventListener('pointerdown',function(e){dn=true;sx=e.clientX;sy=e.clientY;e.preventDefault();});
  bd.addEventListener('pointerup',function(e){if(!dn)return;dn=false;var dx=e.clientX-sx,dy=e.clientY-sy;if(Math.max(Math.abs(dx),Math.abs(dy))<22)return;if(Math.abs(dx)>Math.abs(dy))move(dx<0?0:1);else move(dy<0?2:3);});
  bd.addEventListener('pointercancel',function(){dn=false;});
  var rs=el('button',BT+'display:block;margin:6px auto;min-height:48px;min-width:160px;font-size:16px;background:#5a4a2a',null,box);rs.textContent='🔄 סידור חדש';rs.onclick=reset;
  addTile();addTile();paint();
  g.solve=function(){B[0]=GOAL;paint();g.win('חבילה של '+GOAL+' ק״ג.');};
});

/* 3. g_stable: נץ על מוט עם כפפת עור; בלחיצה פורש כנפיים ומסובב ראש */
(function(){
  var X=31.0,Z=30.0,g=G(X,0,Z,.6),wood=M(0x6a4a2a,.85),k0=0;
  Cy(g,.03,1.05,wood,0,.525,0);Cy(g,.16,.05,wood,0,.025,0);Cy(g,.06,.025,M(0x8a6a3a,.8),0,1.06,0);
  var bd=new T.Group();bd.position.set(0,1.08,0);g.add(bd);
  var br=M(0x6a5038,.9),cr=M(0xe0d4b8,.95),dk=M(0x2a2018,.8),yl=M(0xe0b020,.6);
  var body=El(bd,.075,.17,.09,br,0,.17,0);body.rotation.x=-.18;
  El(bd,.06,.12,.04,cr,0,.16,.055).rotation.x=-.18;
  var tail=Bx(bd,.09,.3,.015,M(0x5a4430,.9),0,-.02,-.045);tail.rotation.x=.2;
  Bx(tail,.09,.02,.02,dk,0,-.12,.002);
  var wl=new T.Group(),wr=new T.Group();wl.position.set(-.08,.28,-.01);wr.position.set(.08,.28,-.01);bd.add(wl);bd.add(wr);
  var wm=M(0x5a4430,.92);var a=El(wl,.02,.17,.07,wm,0,-.15,0),b=El(wr,.02,.17,.07,wm,0,-.15,0);
  wl.rotation.z=-.06;wr.rotation.z=.06;
  var hd=new T.Group();hd.position.set(0,.36,.01);bd.add(hd);
  El(hd,.055,.06,.055,br,0,0,0);El(hd,.04,.025,.03,cr,0,-.02,.03);
  var bk=Cn(hd,.014,.045,M(0xb8b060,.4),0,-.01,.07);bk.rotation.x=PI/2+.5;
  [-1,1].forEach(function(s){El(hd,.012,.012,.008,dk,s*.032,.012,.04);var rg=El(hd,.016,.016,.006,yl,s*.03,.012,.038);rg.position.z=.037;});
  Bx(hd,.1,.008,.03,dk,0,.026,.035);
  var jess=Cy(g,.004,.38,M(0x8a5a2a,.7),0,.9,.0);jess.rotation.z=.9;jess.position.set(.06,.9,.03);
  Bx(g,.12,.05,.012,M(0xa06a30,.75),.14,.88,.04).rotation.z=.4;
  C.items.g92_falcon=function(){k0=gt+3;C.sfx('chat');C.toast('🦅 הנץ פורש כנפיים וסוקר את האורווה בעיניים צהובות. תנו לו לשבת: הוא שומר על התבואה מפני העכברים.');tone(2400,.12,'sawtooth',.015);tone(2000,.2,'sawtooth',.015,.14);tone(1700,.25,'sawtooth',.012,.34);};
  hit('g92_falcon',X,1.35,Z,.65);
  anim(X,Z,function(t){var q=Math.max(0,Math.min(1,(k0-t)/3)),sp=q>0?Math.min(1,(1-q)*6,q*3):0;
    var wv=sp*(1.25+Math.sin(t*14)*.1);wl.rotation.z=-.06-wv;wr.rotation.z=.06+wv;wl.scale.y=wr.scale.y=1+sp*.9;
    hd.rotation.y=q>0?Math.sin(t*3)*1.1:Math.sin(t*.35)*.7*Math.max(0,Math.sin(t*.12))+Math.sin(t*.9)*.05;
    bd.position.y=1.08+sp*.02*Math.sin(t*14);});
  F92('falcon','g_stable');
})();

/* 4. g_orchard: גן סלעים יפני בקופסת עץ; בלחיצה המגרפה מחליקה ודוגמת החול מתחלפת בין טבעות לקווים */
(function(){
  var X=33.0,Z=12.8,g=G(X,.5,Z,0),wood=M(0x5a3e24,.85),sand=M(0xd8ccae,1),rock=M(0x6a6a68,.95),k0=0,mode=0,tgt=0;
  [[-.72,-.46],[.72,-.46],[-.72,.46],[.72,.46]].forEach(function(p){Bx(g,.06,.5,.06,wood,p[0],-.25,p[1]);});Bx(g,1.5,.05,1.0,wood,0,-.025,0);
  Bx(g,1.6,.1,.05,wood,0,.05,.525);Bx(g,1.6,.1,.05,wood,0,.05,-.525);Bx(g,.05,.1,1.1,wood,.775,.05,0);Bx(g,.05,.1,1.1,wood,-.775,.05,0);
  Bx(g,1.5,.07,1.0,sand,0,.035,0);
  var gm=function(){return new T.MeshBasicMaterial({color:0xa89c7e,transparent:true,opacity:1,depthWrite:false});};
  var mA=gm(),mB=gm();mB.opacity=0;
  var A=new T.Group(),Bg=new T.Group();g.add(A);g.add(Bg);
  [.2,.3,.4].forEach(function(r){var rg=new T.Mesh(new T.RingGeometry(r-.008,r+.008,28),mA);rg.rotation.x=-PI/2;rg.position.set(-.35,.073,-.05);A.add(rg);});
  [.17,.27].forEach(function(r){var rg=new T.Mesh(new T.RingGeometry(r-.008,r+.008,24),mA);rg.rotation.x=-PI/2;rg.position.set(.45,.073,.15);A.add(rg);});
  for(var i=0;i<9;i++){var l=new T.Mesh(GB,mB);l.scale.set(1.3,.003,.012);l.position.set(0,.073,-.4+i*.1);Bg.add(l);}
  var r1=El(g,.13,.1,.11,rock,-.35,.1,-.05),r2=El(g,.09,.07,.08,rock,.45,.09,.15),r3=El(g,.06,.05,.055,rock,-.6,.08,.3);r1.rotation.y=.7;
  var rk=new T.Group();rk.position.set(.2,.08,-.62);g.add(rk);
  var hc=M(0x8a6a3a,.8);var hd2=Bx(rk,.34,.025,.03,hc,0,0,0);for(var i=0;i<7;i++)Bx(rk,.01,.03,.01,hc,-.15+i*.05,-.025,0);
  Cy(rk,.012,.7,hc,0,.01,.35).rotation.x=PI/2-.08;
  C.items.g92_zen=function(){k0=gt+2.4;tgt=mode?0:1;mode=tgt;C.sfx('chat');C.toast('🪨 המגרפה גורפת את החול לדוגמה חדשה: '+(mode?'קווים ישרים, כמו מים זורמים.':'טבעות סביב האבנים, כמו אדוות באגם.')+' אין פה חידה. פשוט נעים לראות.');tone(300,.5,'triangle',.012);tone(280,.5,'triangle',.01,.45);};
  hit('g92_zen',X,.7,Z,.95);
  anim(X,Z,function(t){var q=Math.max(0,(k0-t)/2.4),u=1-q;
    mA.opacity+=((mode?0:1)-mA.opacity)*.08;mB.opacity+=((mode?1:0)-mB.opacity)*.08;
    rk.position.x=q>0?-.6+1.2*(.5-.5*Math.cos(u*PI*2)):.2;rk.position.z=q>0?-.62+Math.sin(u*PI*6)*.05:-.62;});
  F92('zen','g_orchard');
})();

/* 5. g_stable: שלולית גשם עם אדוות שנוצרות מטיפות; בלחיצה ניתז ומתפשט גל גדול */
(function(){
  var X=33.8,Z=23.8,g=G(X,0,Z,.4),k0=0;
  var wat=new T.MeshStandardMaterial({color:0x5a6e7c,roughness:.1,metalness:.25});
  var pd=new T.Mesh(new T.CylinderGeometry(1,1,1,22),wat);pd.position.set(0,.02,0);pd.scale.set(.5,.006,.5);g.add(pd);pd.scale.x=.47;pd.scale.z=.3;
  var rm=M(0x4a3a26,.98);[[.62,.1,.1],[-.6,.2,.08],[.1,.45,.07],[-.2,-.42,.09],[.4,-.3,.07]].forEach(function(p){El(g,p[2]+.02,.012,p[2],rm,p[0]*1.0,.012,p[1]*.8);});
  [[.66,-.18,.05],[-.66,-.08,.04],[.0,.5,.05]].forEach(function(p){El(g,p[2],.03,p[2]*.9,M(0x7a7870,.95),p[0],.02,p[1]);});
  var lf=El(g,.06,.004,.03,M(0xc09030,.8),.2,.03,.05);lf.rotation.y=.5;
  var rg=[];for(var i=0;i<4;i++){var m=new T.MeshBasicMaterial({color:0xc8d8e4,transparent:true,opacity:0,depthWrite:false});var r=new T.Mesh(new T.RingGeometry(.93,1,24),m);r.rotation.x=-PI/2;r.position.set(0,.027,0);g.add(r);rg.push({m:m,r:r,ox:0,oz:0});}
  var lastd=-1;
  C.items.g92_puddle=function(){k0=gt+2;C.sfx('chat');C.toast('💧 הנחתם יד ליד השלולית והמים רועדים. מי הגשם של אתמול עדיין כאן, והציפורים אוהבות אותה יותר מהבריכה.');tone(500,.08,'sine',.03);tone(380,.12,'sine',.03,.07);tone(300,.2,'sine',.02,.16);};
  hit('g92_puddle',X,.1,Z,.7);
  anim(X,Z,function(t){
    var big=Math.max(0,(k0-t)/2);
    for(var i=0;i<4;i++){var ph=(t*.7+i*.25+(i*.37))%1,o=rg[i],id=Math.floor(t*.7+i*.25+i*.37);
      if(o.id!==id){o.id=id;o.ox=(Math.sin(id*12.9+i*3.1))*.16;o.oz=(Math.sin(id*7.7+i*5.3))*.09;}
      var s=.04+ph*.38*(1+big*.8);o.r.position.x=o.ox;o.r.position.z=o.oz;o.r.scale.set(s*.9,s*.9,1);o.m.opacity=(1-ph)*(.55+big*.3)*(ph<.04?ph/.04:1);}
    lf.position.x=.2+Math.sin(t*.3)*.04+big*Math.sin(t*20)*.01;lf.rotation.y=.5+Math.sin(t*.2)*.3;
    if(Math.floor(t*.7)!==lastd&&cp.x>X-5&&cp.x<X+5&&cp.z>Z-5&&cp.z<Z+5){lastd=Math.floor(t*.7);tone(900+Math.random()*300,.03,'sine',.006);}});
  F92('puddle','g_stable');
})();

/* 6. g_stable: צרצר על אבן שטוחה; מצרצר בשקט כשקרובים, ובלחיצה מצרצר בקול ואז קופץ */
(function(){
  var X=32.5,Z=21.5,g=G(X,0,Z,.3),k0=0,nextc=0;
  var st=M(0x8a8a84,.95);Cy(g,.17,.05,st,0,.025,0);Cy(g,.1,.03,M(0x7a7a72,.95),.12,.02,.1);
  var gc=M(0x4a7a2a,.9);for(var i=0;i<9;i++){var b=Cn(g,.008,.12+(i%3)*.04,gc,-.22+Math.cos(i*2.1)*.07,.06,-.08+Math.sin(i*1.7)*.07);b.rotation.z=(i%2?1:-1)*.3;}
  var cr=new T.Group();cr.position.set(0,.06,0);g.add(cr);
  var bm=M(0x3a2c18,.6),lm=M(0x4a3a20,.7);
  El(cr,.014,.011,.032,bm,0,.01,0);El(cr,.012,.011,.012,bm,0,.012,.034);
  var fw=El(cr,.012,.003,.026,M(0x5a4426,.5),0,.021,-.004);
  [-1,1].forEach(function(s){var an=Cy(cr,.0008,.1,lm,s*.008,.03,.055);an.rotation.x=.9;an.rotation.z=s*.3;
    var l1=Cy(cr,.0012,.03,lm,s*.012,.007,.02);l1.rotation.z=s*.5;var l2=Cy(cr,.0012,.03,lm,s*.012,.007,-.01);l2.rotation.z=s*.5;
    var h1=Cy(cr,.002,.045,lm,s*.014,.016,-.025);h1.rotation.x=-.8;h1.rotation.z=s*.35;});
  var chirp=function(n){for(var i=0;i<n;i++)tone(4300,.035,'square',.006,i*.07);};
  C.items.g92_cricket=function(){k0=gt+3;C.sfx('chat');C.toast('🦗 צרצר: קרר-קרר-קרר. הוא משפשף כנף בכנף, ובסוף קופץ וחוזר. רק הזכרים מצרצרים, כדי להרשים.');chirp(8);setTimeout(function(){chirp(6);},900);};
  hit('g92_cricket',X,.1,Z,.4);
  anim(X,Z,function(t){var q=Math.max(0,(k0-t)/3),u=1-q,near=Math.hypot(cp.x-X,cp.z-Z)<4.5;
    fw.rotation.z=(q>0||(near&&Math.sin(t*3)>.7))?Math.sin(t*90)*.1:0;
    cr.position.y=.06+(q>0&&u>.85?Math.sin((u-.85)/.15*PI)*.08:0);cr.position.x=q>0&&u>.85?(u-.85)*.5:0;cr.rotation.y=Math.sin(t*.2)*.3;
    if(near&&t>nextc){nextc=t+6+Math.random()*4;chirp(4);}});
  F92('cricket','g_stable');
})();
}catch(e){console.warn('r92_garden',e);}
});
