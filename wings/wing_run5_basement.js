/* wing_run5_basement: ריצה 5 - מרתף. שני משחקי בונוס (סל גרביים, לוח שסתומים) + 4 אביזרים מונפשים. */
addWing('run5_basement',function(C){
var T=C.THREE,FY=-3.6,scene=C.scene,PI=Math.PI;
function F(k,room){C.feat=C.feat||{};C.feat['basement_r5_'+k]=room;(C.feats=C.feats||[]).push('run5:basement-'+k);}
var SM={};function sm(hex,r,m){var k=hex+'_'+(r==null?.8:r)+'_'+(m||0);return SM[k]||(SM[k]=new T.MeshStandardMaterial({color:hex,roughness:r==null?.8:r,metalness:m||0}));}
var gBox=new T.BoxGeometry(1,1,1),gCyl=new T.CylinderGeometry(1,1,1,10),gSph=new T.SphereGeometry(1,8,6);
function mesh(g,m,par,x,y,z){var o=new T.Mesh(g,m);o.position.set(x||0,y||0,z||0);par.add(o);return o;}
function bx(par,m,w,h,d,x,y,z){var o=mesh(gBox,m,par,x,y,z);o.scale.set(w,h,d);return o;}
function cy(par,m,r,h,x,y,z){var o=mesh(gCyl,m,par,x,y,z);o.scale.set(r,h,r);return o;}
function sp(par,m,rx,ry,rz,x,y,z){var o=mesh(gSph,m,par,x,y,z);o.scale.set(rx,ry,rz);return o;}
function grp(x,y,z,ry){var g=new T.Group();g.position.set(x,FY+y,z);g.rotation.y=ry||0;scene.add(g);return g;}
function ihit(item,x,y,z,r){var h;C.atY(FY,function(){h=C.mkHit(item,x,y,z,r);});h.material.visible=false;return h;}
var tn={};function say(k,a){tn[k]=(tn[k]||0)+1;C.toast(a[(tn[k]-1)%a.length]);}
function sfx(k){try{C.sfx&&C.sfx(k);}catch(e){}}
var wood=sm(0x6b4528,.85),dwood=sm(0x4a3018,.9),iron=sm(0x2e2e32,.5,.6),brass=sm(0xc79a3b,.35,.7);
var anims=[],fr=0;
C.winAnim.push(function(t){fr++;if(fr&1)return;for(var i=0;i<anims.length;i++)anims[i](t);});
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
var BTN='min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.3);background:rgba(255,255,255,.12);color:#fff;font-size:22px;cursor:pointer;touch-action:manipulation;padding:0;';
function glow(par,col,s,x,y,z){var sp1=new T.Sprite(new T.SpriteMaterial({color:col,transparent:true,blending:T.AdditiveBlending,depthWrite:false,opacity:.5,map:C.canvasTex(32,32,function(c,w,h){var r=c.createRadialGradient(16,16,0,16,16,16);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=r;c.fillRect(0,0,w,h);})}));sp1.scale.set(s,s,1);sp1.position.set(x,y,z);par.add(sp1);return sp1;}

/* ===== מסגרת משחקי בונוס (חלון קופץ, לא משנה משחקי חדר קיימים) ===== */
var G={},openG=null;C.b5games=G;
function bonus(key,title,ins,fn){
  var o={key:key,wonFlag:false,solveForTest:function(){if(openG&&openG.key===key&&openG.solve)openG.solve();}};
  o.open=function(){
    try{if(openG&&openG.close)openG.close();
      var ov=el('div','position:fixed;inset:0;z-index:9000;background:rgba(0,0,0,.7);display:flex;align-items:center;justify-content:center;direction:rtl',null,document.body);
      var bxd=el('div','background:#241a10;border:3px solid #b8863a;border-radius:16px;padding:14px;max-width:340px;width:90%;color:#fff;font-family:inherit;text-align:center;max-height:92vh;overflow:auto',null,ov);
      el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:2px 0',title,bxd);el('div','font-size:14px;opacity:.85;margin-bottom:8px;line-height:1.4',ins,bxd);
      var body=el('div','',null,bxd),st={key:key,won:false};
      st.close=function(){try{ov.remove();}catch(e){}if(openG===st)openG=null;};
      var cb=el('button',BTN+'margin-top:10px;font-size:16px;padding:0 18px','סגור',bxd);cb.onclick=st.close;
      st.win=function(why){if(st.won)return;st.won=true;o.wonFlag=true;sfx('ok');var inv=C.me&&C.me.inv;
        try{if(inv&&!inv['b5g_'+key]){inv['b5g_'+key]=1;C.me.pts=(C.me.pts||0)+15;C.saveMe&&C.saveMe();C.toast(why+' (+15 נקודות)');}else C.toast(why);}catch(e){C.toast(why);}
        setTimeout(st.close,900);};
      openG=st;fn(body,st);
    }catch(e){console.error('b5 game '+key,e);}};
  G[key]=o;return o;
}

/* ===== 1. b_laundry: קרש גיהוץ + משחק "חציית הנחל" (חתול, עכבר, גבינה) ===== */
try{(function(){
  var g=grp(-5.9,0,36.6,PI/2);
  var lg=sm(0x55555a,.5,.5);
  bx(g,sm(0x3a6a9a,.8),1.1,.04,.34,0,.9,0);
  [[-.4,.1],[.4,.1],[-.4,-.1],[.4,-.1]].forEach(function(p){var l=bx(g,lg,.025,.9,.025,p[0],.45,p[1]*.6);l.rotation.z=p[0]>0?.1:-.1;});
  var ir=new T.Group();ir.position.set(.25,.97,0);g.add(ir);
  bx(ir,sm(0xb0b0b8,.3,.7),.22,.04,.12,0,0,0);bx(ir,sm(0x1a1a1e,.6),.1,.06,.05,-.02,.06,0);
  var puffs=[];for(var i=0;i<3;i++){var q=sp(g,sm(0xffffff,1),.04,.04,.04,.25,1.1,0);q.material=new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.5,depthWrite:false});puffs.push(q);}
  anims.push(function(t){ir.position.x=.1+.2*(.5+.5*Math.sin(t*1.4));for(var i=0;i<3;i++){var u=(t*.6+i/3)%1;puffs[i].position.set(ir.position.x,1.02+u*.45,0);var sc=.03+u*.07;puffs[i].scale.set(sc,sc,sc);puffs[i].material.opacity=.5*(1-u);}});
  bonus('ferry','🧺 חציית הנחל','סבתא חוצה את הנחל בסירה קטנה ומעבירה פריט אחד בכל פעם (או חוצה לבד). אסור להשאיר לבד: חתול עם עכבר, או עכבר עם גבינה.',function(box,st){
    var NM=['🐱 חתול','🐭 עכבר','🧀 גבינה'],pos=[0,0,0],boat=0,moves=0;
    var info=el('div','display:flex;justify-content:space-between;gap:6px;direction:rtl',null,box);
    var L=el('div','flex:1;min-height:90px;border:2px solid #7a5a30;border-radius:10px;padding:4px;font-size:15px;line-height:1.7',null,info),R=el('div','flex:1;min-height:90px;border:2px solid #3a7a9a;border-radius:10px;padding:4px;font-size:15px;line-height:1.7',null,info);
    var msg=el('div','min-height:20px;margin:8px 0;font-size:14px;color:#ffd98a',null,box),row=el('div','display:flex;gap:6px;justify-content:center;flex-wrap:wrap',null,box);
    function bad(P,side){var a=[0,1,2].filter(function(i){return P[i]===side;});return a.indexOf(0)>=0&&a.indexOf(1)>=0||a.indexOf(1)>=0&&a.indexOf(2)>=0;}
    function draw(){L.textContent='גדה ימנית 🏠\n';R.textContent='גדה שמאלית 🏡\n';
      L.textContent='גדה ראשונה'+(boat===0?' ⛵':'');R.textContent='גדה שנייה'+(boat===1?' ⛵':'');
      for(var i=0;i<3;i++)el('div','',NM[i],pos[i]===0?L:R);}
    function go(it){if(st.won)return false;if(it>=0&&pos[it]!==boat){msg.textContent='הפריט בצד השני.';sfx('bad');return false;}
      var np=pos.slice();if(it>=0)np[it]=1-boat;var nb=1-boat;
      if(bad(np,boat)){msg.textContent='אי אפשר: אחד יאכל את השני כשסבתא לא שם.';sfx('bad');return false;}
      pos=np;boat=nb;moves++;sfx('pick');msg.textContent='חציות: '+moves;draw();
      if(pos.every(function(v){return v===1;}))st.win('כולם עברו בשלום את הנחל!');return true;}
    function btns(){[[0,'🐱 קחי חתול'],[1,'🐭 קחי עכבר'],[2,'🧀 קחי גבינה'],[-1,'⛵ לבד']].forEach(function(a){var b=el('button',BTN+'font-size:14px;padding:0 10px',a[1],row);b.onclick=function(){go(a[0]);};});}
    draw();btns();
    st.solve=function(){/* BFS על מצבים */
      var key=function(P,b){return P.join('')+b;},q=[[[0,0,0],0,[]]],seen={};seen[key([0,0,0],0)]=1;
      while(q.length){var c=q.shift(),P=c[0],b=c[1],path=c[2];if(P.every(function(v){return v===1;})){path.forEach(go);return;}
        [-1,0,1,2].forEach(function(it){if(it>=0&&P[it]!==b)return;var np=P.slice();if(it>=0)np[it]=1-b;if(bad(np,b))return;var k=key(np,1-b);if(seen[k])return;seen[k]=1;q.push([np,1-b,path.concat([it])]);});}
    };
  });
  C.items.b5_ironboard=function(){say('iron',['קרש גיהוץ עם מגהץ חם ♨️. מישהו כתב על הקרש: "לפני החג".']);G.ferry.open();};
  ihit('b5_ironboard',-5.9,.95,36.6,.6);F('ironboard','b_laundry');
})();}catch(e){console.error('b5 ironboard',e);}

/* ===== 2. b_vault: דיוקן עם עיניים זזות + משחק "שלושה ארגזים" (היגיון) ===== */
try{(function(){
  var g=grp(-3.0,0,30.38,0);
  bx(g,sm(0x7a5a20,.5,.5),.64,.84,.05,0,1.7,0);
  var tex=C.canvasTex(96,128,function(c,w,h){c.fillStyle='#2a1c10';c.fillRect(0,0,w,h);c.fillStyle='#d8b088';c.beginPath();c.ellipse(48,60,26,34,0,0,7);c.fill();c.fillStyle='#e8e8e8';c.beginPath();c.moveTo(22,52);c.quadraticCurveTo(48,6,74,52);c.lineTo(66,40);c.quadraticCurveTo(48,22,30,40);c.fill();c.fillStyle='#5a3a2a';c.fillRect(36,82,24,5);c.fillStyle='#223';c.fillRect(14,100,68,28);});
  var pl=new T.Mesh(new T.PlaneGeometry(.54,.74),new T.MeshBasicMaterial({map:tex}));pl.position.set(0,1.7,.03);g.add(pl);
  var wm=new T.MeshBasicMaterial({color:0xffffff}),pm=new T.MeshBasicMaterial({color:0x111111}),ps=[];
  [-.09,.09].forEach(function(x){var w1=sp(g,wm,.05,.03,.01,x,1.76,.04);w1.material=wm;var pp=sp(g,pm,.016,.016,.012,x,1.76,.05);pp.material=pm;ps.push(pp);});
  anims.push(function(t){var u=Math.sin(t*.9),v=Math.abs(u)>.85?Math.sign(u):0;for(var i=0;i<2;i++)ps[i].position.x=(i?.09:-.09)+v*.025;});
  bonus('chests','👑 שלושה ארגזים','בארגזים מסתתר המפתח. על כל ארגז כתובה הצהרה, ובדיוק הצהרה אחת מהשלוש נכונה. באיזה ארגז המפתח?',function(box,st){
    var N=['א','ב','ג'],stm,key,tries=0;
    function mk(){var s=[],i;for(i=0;i<3;i++){var j=Math.floor(Math.random()*3),neg=Math.random()<.5;s.push({j:j,neg:neg});}return s;}
    function tv(s,k){return s.neg?(k!==s.j):(k===s.j);}
    function ok(S,k){return S.filter(function(x,i){return tv(x,k);}).length===1;}
    var cand;do{stm=mk();var sols=[0,1,2].filter(function(k){return ok(stm,k);});if(sols.length===1)key=sols[0];}while(key==null);
    var rowE=el('div','display:flex;flex-direction:column;gap:6px',null,box);
    var msg=el('div','min-height:20px;margin-top:8px;font-size:14px;color:#ffd98a',null,box);
    function pick(k){if(st.won)return;tries++;if(k===key){st.win('המפתח נמצא! הדיוקן מקריץ.');}else{sfx('bad');msg.textContent='הארגז ריק. נסו שוב (ניסיונות: '+tries+').';}}
    stm.forEach(function(x,i){var b=el('button',BTN+'min-height:56px;font-size:15px;padding:6px 10px;text-align:right;width:100%',null,rowE);
      b.textContent='ארגז '+N[i]+': "המפתח '+(x.neg?'לא ':'')+'נמצא בארגז '+N[x.j]+'"';b.onclick=function(){pick(i);};});
    st.solve=function(){pick(key);};
  });
  C.items.b5_portrait=function(){say('portrait',['הדיוקן בוהה בכם. העיניים זזות ימינה ושמאלה 👀. אל תסתכלו אחורה.']);G.chests.open();};
  ihit('b5_portrait',-3.0,1.7,30.5,.55);F('portrait','b_vault');
})();}catch(e){console.error('b5 portrait',e);}

/* ===== 3. b_boiler: שרפרף עם כוס תה מהבילה ===== */
try{(function(){
  var g=grp(2.3,0,22.9,0);
  cy(g,dwood,.17,.05,0,.45,0);[[-.1,-.1],[.1,-.1],[-.1,.1],[.1,.1]].forEach(function(p){bx(g,dwood,.03,.45,.03,p[0],.22,p[1]);});
  var cm=sm(0xe8e0d0,.5);cy(g,cm,.05,.09,0,.54,0);cy(g,sm(0x6a3a14,.3),.042,.01,0,.585,0);bx(g,cm,.03,.05,.015,.07,.55,0);
  cy(g,iron,.06,.18,-.1,.59,.02);
  var st=[];for(var i=0;i<3;i++){var q=sp(g,new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.4,depthWrite:false}),.03,.03,.03,0,.6,0);st.push(q);}
  anims.push(function(t){for(var i=0;i<3;i++){var u=(t*.5+i/3)%1;st[i].position.set(Math.sin(u*7+i)*.03,.62+u*.4,0);var sc=.025+u*.05;st[i].scale.set(sc,sc,sc);st[i].material.opacity=.4*(1-u);}});
  C.items.b5_tea=function(){say('tea',['כוס תה מהבילה על שרפרף ☕. הדוודן יצא להפסקה, או שזה תה של רוח רפאים.','תה עם נענע. לידו תרמוס פלדה: "לא שלך".','הקיטור מתפתל. מישהו עדיין יודע לעשות הפסקה במרתף.']);};
  ihit('b5_tea',2.3,.6,22.9,.5);F('teastool','b_boiler');
})();}catch(e){console.error('b5 tea',e);}

/* ===== 4. b_storage: שרשרת נייר של סביבונים ונרות מתנדנדת מקורה ===== */
try{(function(){
  var g=grp(9.5,0,25.6,0);
  var cols=[0x2a5cc0,0xe0b030,0xd04060,0x40b070,0xffffff],hs=[];
  bx(g,sm(0xd8d0b8,.9),3.4,.012,.012,0,2.7,0);
  for(var i=0;i<9;i++){var h=new T.Group();h.position.set(-1.6+i*.4,2.7-.02-Math.abs(Math.sin(i/8*PI))*-.0,0);g.add(h);
    var m=sm(cols[i%5],.7);bx(h,sm(0xd8d0b8,.9),.006,.18,.006,0,-.09,0);var d=bx(h,m,.13,.13,.015,0,-.24,0);d.rotation.z=PI/4;hs.push(h);}
  anims.push(function(t){for(var i=0;i<9;i++){hs[i].rotation.z=Math.sin(t*1.7+i*.8)*.12;hs[i].rotation.y=Math.sin(t*.9+i)*.35;}});
  C.items.b5_garland=function(){say('garland',['שרשרת נייר צבעונית 🎊 של ילדי הבית. מתנדנדת גם כשאין רוח.','כל סביבון נחתך בעקמומיות, ולכן הוא מושלם.','מישהו תלה את השרשרת מוקדם. עכשיו הוא מחכה שמישהו יבחין.']);};
  ihit('b5_garland',9.5,2.4,25.6,.9);F('garland','b_storage');
})();}catch(e){console.error('b5 garland',e);}

/* ===== 5. b_cellar: נברשת נרות על חבית, להבות מרצדות ===== */
try{(function(){
  var g=grp(-7.4,0,22.4,0);
  var hm=sm(0x7a4a22,.85);
  cy(g,hm,.3,.6,0,.3,0);cy(g,iron,.305,.03,0,.15,0);cy(g,iron,.305,.03,0,.45,0);
  bx(g,brass,.5,.03,.05,0,.63,0);
  var fl=[],fm=new T.MeshBasicMaterial({color:0xffc040});
  for(var i=0;i<3;i++){var x=-.2+i*.2;cy(g,sm(0xf0e8d0,.8),.025,.18,x,.73,0);var f=sp(g,fm,.02,.045,.02,x,.87,0);fl.push(f);}
  var gl=glow(g,0xffb040,.7,0,.95,0);
  anims.push(function(t){for(var i=0;i<3;i++){fl[i].scale.set(.02+Math.sin(t*9+i*2)*.004,.045+Math.sin(t*7+i)*.01,.02);}gl.material.opacity=.4+.1*Math.sin(t*6);});
  C.items.b5_candelabra=function(){say('cand',['נברשת נרות על חבית 🕯️. אור קטן ביקב, ויין שמחכה בצל.','הלהבות מתנדנדות. הרוח מהמסדרון מגיעה לכאן.','על החבית כתוב בגיר: "לא לשתות לפני הקידוש".']);};
  ihit('b5_candelabra',-7.4,.8,22.4,.6);F('candelabra','b_cellar');
})();}catch(e){console.error('b5 candelabra',e);}

/* ===== 6. basement_hall: פעמון רוח מנחושת ===== */
try{(function(){
  var g=grp(8.6,0,19.7,0);
  cy(g,brass,.12,.02,0,3.18,0);bx(g,dwood,.01,.7,.01,0,2.82,0);
  var tubes=new T.Group();tubes.position.set(0,2.5,0);g.add(tubes);
  var ts=[];for(var i=0;i<5;i++){var a=i/5*PI*2,len=.3+(i%3)*.07;var tb=cy(tubes,brass,.015,len,Math.cos(a)*.08,-.1-len/2,Math.sin(a)*.08);ts.push(tb);}
  cy(tubes,dwood,.025,.12,0,-.3,0);
  var cl=0;
  anims.push(function(t){tubes.rotation.z=Math.sin(t*1.1)*.12+Math.sin(t*2.9)*.04;tubes.rotation.x=Math.sin(t*.8+1)*.1;});
  C.items.b5_chime=function(){cl++;try{if(typeof C.sfx==='function')C.sfx('ok');}catch(e){}say('chime',['פעמון רוח מנחושת 🎐. דינג... דינג... הרוח במרתף? כנראה הדוחן.','הצינורות מתנגנים בצליל מוזר. אולי זו מנגינה של "מעוז צור".','"מי מנענע אותי?" שואל הפעמון. אין תשובה.']);};
  ihit('b5_chime',8.6,2.3,19.7,.6);F('windchime','basement_hall');
})();}catch(e){console.error('b5 chime',e);}
});
