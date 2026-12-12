/* wing_r91_garden: ריצה 91 - הגן. 2 משחקים (g_pond חוטי הציפים, g_rose קפיצות הארנבים; 50/50, CASTLE.r91force) + 3 עצמים. */
addWing('r91_garden', function(C){
try{
var T=C.THREE,PI=Math.PI,inG=false,hits=[],gt=0;
var grp=new T.Group();grp.visible=false;C.scene.add(grp);grp.userData.r91=1;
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
function F91(key,room){C.feat=C.feat||{};C.feat['garden_r91_'+key]=room;C.feats=C.feats||[];C.feats.push('r91:garden-'+key);}
function variant(id,key,fn){
  var old=C.roomGames&&C.roomGames[id],last=null,cur=null;
  var nf=function(box,done){var g={dead:false,won:false,tm:[]};if(last){last.dead=true;last.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});}last=g;
    g.win=function(why){if(g.won)return;g.won=true;g.dead=true;g.tm.forEach(function(x){clearTimeout(x);clearInterval(x);});done(why);};
    if(old&&!C.r91force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;fn(box,g);};
  nf.roomId=id;nf.isR24=true;nf.isR91=true;C.r91games=C.r91games||{};C.r91games[id]=nf;nf.solveForTest=function(box){if(cur&&cur.solveForTest)return cur.solveForTest(box);if(last&&last.solve)last.solve(box);};
  C.roomGames=C.roomGames||{};C.roomGames[id]=nf;F91('game_'+key,id);
}






/* משחק 1. g_pond: "חוטי הציפים" - חיבור זוגות ציפים באותו צבע בחוטי דיג שלא נחתכים, רשת 5x5 */
variant('g_pond','buoy-lines',function(box,g){
  var N=5,NC=4,COL=['#e24a4a','#f0c030','#3ab0e8','#5ac85a'],NM=['אדום','צהוב','כחול','ירוק'];
  var ends=[],sol=[],paths=[],act=-1,epOf={};
  function adj(a,b){var d=Math.abs(a-b);return (d===N)||(d===1&&Math.floor(a/N)===Math.floor(b/N));}
  function gen(){
    var p=[];for(var r=0;r<N;r++)for(var c=0;c<N;c++)p.push(r*N+(r%2?N-1-c:c));
    function bb(path){var end=path[path.length-1],r=Math.floor(end/N),c=end%N,nb=[];
      [[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){var rr=r+d[0],cc=c+d[1];if(rr>=0&&cc>=0&&rr<N&&cc<N){var q=rr*N+cc,j=path.indexOf(q);if(j<path.length-2)nb.push(j);}});
      if(!nb.length)return path;var j=nb[Math.floor(Math.random()*nb.length)];return path.slice(0,j+1).concat(path.slice(j+1).reverse());}
    for(var i=0;i<300;i++){if(Math.random()<.5)p=bb(p);else p=bb(p.slice().reverse());}
    var cuts;do{var a=[];while(a.length<NC-1){var x=3+Math.floor(Math.random()*20);if(a.indexOf(x)<0)a.push(x);}a.sort(function(u,v){return u-v;});cuts=[0].concat(a,[25]);var ok=true;for(var k=0;k<NC;k++){var L=cuts[k+1]-cuts[k];if(L<4||L>9)ok=false;}}while(!ok);
    sol=[];ends=[];epOf={};for(var k=0;k<NC;k++){var s=p.slice(cuts[k],cuts[k+1]);sol.push(s);ends.push([s[0],s[s.length-1]]);epOf[s[0]]=k;epOf[s[s.length-1]]=k;paths.push([]);}
  }
  gen();
  head(box,'🎣 חוטי הציפים','חברו כל שני ציפים באותו צבע בחוט אחד. החוטים לא נחתכים ולא עוברים זה על זה. גררו או הקישו: קודם על ציף ואז על משבצת סמוכה. לא חייבים למלא את כל הרשת.');
  var st=el('div','text-align:center;font-size:15px;color:#ffe9b0;min-height:22px;direction:rtl;line-height:1.4',null,box);
  var gr=el('div','display:grid;grid-template-columns:repeat(5,52px);gap:3px;justify-content:center;direction:ltr;margin:8px auto;touch-action:none;user-select:none;-webkit-user-select:none',null,box),cells=[];
  for(var i=0;i<25;i++){var c=el('div','width:52px;height:52px;border-radius:10px;background:#1f3a52;border:2px solid #2f5470;display:flex;align-items:center;justify-content:center;box-sizing:border-box',null,gr);c.dataset.i=i;cells.push(c);}
  var rs=el('button',BT+'display:block;margin:6px auto;min-height:48px;min-width:160px;font-size:16px;background:#3a5a8a',null,box);rs.textContent='🔄 התחילו מחדש';
  function done(k){var p=paths[k];return p.length>1&&epOf[p[p.length-1]]===k&&p[p.length-1]!==p[0];}
  function paint(){var own={};paths.forEach(function(p,k){p.forEach(function(c){own[c]=k;});});var nd=0;
    for(var i=0;i<25;i++){var k=own[i],e=epOf[i];cells[i].textContent='';
      cells[i].style.background=k!=null?COL[k]+'66':'#1f3a52';cells[i].style.borderColor=k!=null?COL[k]:'#2f5470';
      if(e!=null){el('div','width:34px;height:34px;border-radius:50%;background:'+COL[e]+';border:3px solid #fff;box-shadow:0 0 6px #000a;pointer-events:none',null,cells[i]);}
      else if(k!=null){el('div','width:14px;height:14px;border-radius:50%;background:'+COL[k]+';pointer-events:none',null,cells[i]);}}
    for(var k=0;k<NC;k++)if(done(k))nd++;
    st.textContent=nd+' מתוך '+NC+' חוטים מחוברים'+(act>=0?' · בחוט '+NM[act]:'');return nd;}
  function touch(c){if(g.won)return;var k=epOf[c];
    if(k!=null){var p=paths[k];
      if(act===k&&p.length&&p[p.length-1]!==c&&adj(p[p.length-1],c)&&c!==p[0]){p.push(c);act=-1;C.sfx('chat');}
      else{paths[k]=[c];act=k;}
    }else if(act>=0){var p=paths[act],h=p[p.length-1],ix=p.indexOf(c);
      if(ix>=0){paths[act]=p.slice(0,ix+1);}
      else if(h!=null&&adj(h,c)&&!done(act)){for(var j=0;j<NC;j++){if(j!==act){var q=paths[j].indexOf(c);if(q>=0)paths[j]=paths[j].slice(0,q);}}p.push(c);}}
    var n=paint();if(n===NC&&!g.won){C.sfx('chat');g.tm.push(setTimeout(function(){g.win('כל הציפים מחוברים והחוטים שלמים. הברווזים שוחים סביב ולא נתקעים באף חוט.');},500));}}
  var down=false,lastc=-1;
  function cellAt(e){var e2=document.elementFromPoint(e.clientX,e.clientY);if(e2&&!(e2.dataset&&e2.dataset.i!=null))e2=e2.parentNode;return e2&&e2.dataset&&e2.dataset.i!=null&&gr.contains(e2)?+e2.dataset.i:-1;}
  gr.addEventListener('pointerdown',function(e){var c=cellAt(e);if(c<0)return;down=true;lastc=c;touch(c);e.preventDefault();});
  gr.addEventListener('pointermove',function(e){if(!down)return;var c=cellAt(e);if(c<0||c===lastc)return;lastc=c;touch(c);});
  var up=function(){down=false;lastc=-1;};gr.addEventListener('pointerup',up);gr.addEventListener('pointercancel',up);gr.addEventListener('pointerleave',up);
  rs.onclick=function(){if(g.won)return;paths=paths.map(function(){return [];});act=-1;paint();};
  paint();
  g.solve=function(){paths=sol.map(function(s){return s.slice();});act=-1;paint();g.win('כל הציפים מחוברים.');};
});

/* 3. g_veg: חרפושית זוחלת על עלה גדול של ראבק; בלחיצה פורשת כנפיים ומזנקת */
(function(){
  var X=28.1,Z=-3.0,g=G(X,0,Z,0),st=M(0x6a8a2a,.9),lf=M(0x3f7a2a,.85),k0=0;
  Cy(g,.018,.7,st,0,.35,0);var lef=El(g,.3,.012,.25,lf,0,.72,0);lef.rotation.z=.06;
  Cy(g,.018,.5,st,.4,.25,.3).rotation.z=.3;El(g,.22,.01,.19,lf,.5,.5,.3).rotation.z=.25;
  var lb=new T.Group();lb.position.set(0,.745,0);g.add(lb);
  var bd=M(0xc42020,.4),bk=M(0x151515,.6);
  El(lb,.04,.022,.05,bd,0,0,0);El(lb,.022,.015,.02,bk,0,0,-.05);Bx(lb,.002,.024,.1,bk,0,.002,0);
  [[-.015,-.01],[.015,.015],[-.018,.02],[.012,-.025]].forEach(function(p){El(lb,.008,.005,.008,bk,p[0],.02,p[1]);});
  var wm=M(0xe8e8f0,.4),wl=El(lb,.034,.004,.045,wm,.04,.022,0),wr=El(lb,.034,.004,.045,wm,-.04,.022,0);wl.visible=false;wr.visible=false;
  C.items.g91_ladybug=function(){k0=gt+3;C.sfx('chat');C.toast('🐞 החרפושית פורשת כנפיים ומזנקת מהעלה, ואז חוזרת בדיוק לאותו מקום. מישהו סיפר לה שהעלה הזה שייך לה.');tone(900,.06,'sine',.02);tone(1200,.06,'sine',.02,.1);};
  hit('g91_ladybug',X,.75,Z,.55);
  anim(X,Z,function(t){var q=Math.max(0,(k0-t)/3),a=t*.5;
    if(q<=0){lb.position.set(Math.cos(a)*.17,.745,Math.sin(a)*.14);lb.rotation.y=-a+PI;wl.visible=false;wr.visible=false;}
    else{var u=1-q,h=Math.sin(Math.min(1,u*1.6)*PI)*.35;lb.position.set(Math.cos(a)*.17+u*.1*Math.sin(u*PI),.745+h,Math.sin(a)*.14);var fl=h>.01;wl.visible=fl;wr.visible=fl;wl.rotation.z=-.6;wr.rotation.z=.6;wl.rotation.x=Math.sin(t*50)*.5;wr.rotation.x=-wl.rotation.x;}});
  F91('ladybug','g_veg');
})();

/* 4. g_orchard: שרוול רוח מפוספס על עמוד, מתנפנף; בלחיצה מתמלא ברוח חזקה */
(function(){
  var X=43.4,Z=9.5,g=G(X,0,Z,0),pl=M(0xb8b8bc,.5,.4),k0=0;
  Cy(g,.03,2.6,pl,0,1.3,0);Cy(g,.07,.06,M(0x5a5a5e,.6),0,.03,0);
  var top=new T.Group();top.position.set(0,2.55,0);g.add(top);
  Cy(top,.2,.012,pl,0,0,0);var sock=new T.Group();top.add(sock);
  var segs=[],cl=[0xe8601a,0xf8f8f0];
  for(var i=0;i<5;i++){var r=.17-i*.022,s=Cy(sock,r,.3,M(cl[i%2],.85),.2+i*.3,0,0);s.rotation.z=PI/2;segs.push(s);}
  C.items.g91_windsock=function(){k0=gt+4;C.sfx('chat');C.toast('🎏 שרוול הרוח מתמלא ומזדקף: רוח מערבית, עשרים קשר. בפרדס רק מנופפים מחצלות, ואף אחד לא עף.');tone(220,.5,'sawtooth',.01);tone(260,.5,'sawtooth',.01,.4);};
  hit('g91_windsock',X,2.4,Z,.9);
  anim(X,Z,function(t){var q=Math.max(0,Math.min(1,(k0-t)/2));var drop=(.9-.8*q)+Math.sin(t*1.7)*.06*(1-q);top.rotation.y=Math.sin(t*.4)*.5+(q>0?Math.sin(t*9)*.03:0);
    sock.rotation.z=-drop;
    for(var i=0;i<5;i++){segs[i].position.y=Math.sin(t*(2+q*10)+i)*.02*(.4+q)*i*.3;}});
  F91('windsock','g_orchard');
})();

/* 5. g_stable: טלה עם צמר, לועס; בלחיצה קופץ שלוש קפיצות */
(function(){
  var X=32.4,Z=27.0,g=G(X,0,Z,-.8),wool=M(0xf0ead8,.98),dk=M(0x3a2e28,.8),k0=0;
  var al=new T.Group();g.add(al);
  El(al,.3,.2,.2,wool,0,.42,0);[[.18,.05],[-.18,-.04],[.05,.15],[-.06,-.14],[0,0]].forEach(function(p,i){El(al,.14,.12,.13,wool,p[0],.5+(i%2)*.05,p[1]);});
  [[.18,.1],[.18,-.1],[-.18,.1],[-.18,-.1]].forEach(function(p){Cy(al,.018,.28,dk,p[0],.14,p[1]);});
  var hd=new T.Group();hd.position.set(.33,.5,0);al.add(hd);
  El(hd,.09,.08,.075,dk,.03,0,0);El(hd,.06,.05,.05,dk,.1,-.03,0);
  El(hd,.04,.015,.025,dk,-.02,.04,.09).rotation.z=-.4;El(hd,.04,.015,.025,dk,-.02,.04,-.09).rotation.z=-.4;
  Bx(g,.9,.04,.6,M(0xb8a060,.98),0,.02,0);
  C.items.g91_lamb=function(){k0=gt+3;C.sfx('chat');C.toast('🐑 טלה: "מההה". הוא קופץ שלוש פעמים, מסתכל סביב, ואז חוזר ללעוס קש כאילו כלום.');tone(420,.25,'sawtooth',.02);tone(380,.3,'sawtooth',.02,.28);};
  hit('g91_lamb',X,.5,Z,.7);
  anim(X,Z,function(t){var q=Math.max(0,(k0-t)/3),u=1-q;
    al.position.y=q>0?Math.abs(Math.sin(u*PI*3))*.22:0;al.rotation.z=q>0?Math.sin(u*PI*3)*.05:0;
    hd.rotation.z=q>0?-.2:-.3+Math.sin(t*1.1)*.12;hd.position.y=.5+(q>0?.08:Math.sin(t*5)*.008);});
  F91('lamb','g_stable');
})();
}catch(e){console.warn('r91_garden',e);}
});
