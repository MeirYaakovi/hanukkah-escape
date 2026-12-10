/* wing_r36_ground: קומת הקרקע, ריצה 33. שני משחקי חדר חדשים (50/50 מול הקיים, CASTLE.r36force כופה):
   "נרות המגדל" (tower, כיבוי/הדלקה ברשת 3x3) ו"ערימת המגבות" (pool_r, היפוך ערימה) + מצלמה (hall), מקרר מיני (garage),
   זכוכית מגדלת (archive), דלי קרח (pool_b). בלי אורות, גאומטריות משותפות, אנימציות רק כשקרוב. */
addWing('r36_ground',function(C){
var T=C.THREE,scene=C.scene,PI=Math.PI,MC={},A=[];
function ERR(n,e){console.error('r36_ground '+n+': '+(e&&e.stack?e.stack:e));}
function M(h,r,m){var k=h+'_'+r+'_'+m;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0}));}
var UB=new T.BoxGeometry(1,1,1),US=new T.SphereGeometry(1,10,8),UC=new T.CylinderGeometry(1,1,1,12);
function bx(g,w,h,d,m,x,y,z){var o=new T.Mesh(UB,m);o.scale.set(w,h,d);o.position.set(x,y,z);g.add(o);return o;}
function sp(g,rx,ry,rz,m,x,y,z){var o=new T.Mesh(US,m);o.scale.set(rx,ry,rz);o.position.set(x,y,z);g.add(o);return o;}
function cy(g,rt,h,m,x,y,z){var o=new T.Mesh(UC,m);o.scale.set(rt,h,rt);o.position.set(x,y,z);g.add(o);return o;}
function grp(x,y,z,ry){var o=new T.Group();o.position.set(x,y,z);o.rotation.y=ry||0;scene.add(o);return o;}
var AC=null;
function tone(f0,f1,dur,type,vol){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(vol||.1,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+.05);}catch(e){}}
function hit(name,x,y,z,r,fn){C.items[name]=fn;C.mkHit(name,x,y,z,r);}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function sfx(k){try{C.sfx&&C.sfx(k);}catch(e){}}
function rnd(n){return Math.floor(Math.random()*n);}
function reg(key,room){C.feat=C.feat||{};C.feats=C.feats||[];C.feat['ground_r36_'+key]=room;C.feats.push('r36:ground-'+key);}
function near(x,z,r){try{var p=C.camera||camera;return Math.abs(p.position.x-x)<r&&Math.abs(p.position.z-z)<r;}catch(e){return true;}}
var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.3);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';

/* מעטפת משותפת: משחק חדש שמתחלף 50/50 עם הקיים */
function variant(id,key,build,solveFn){
  var old=C.roomGames&&C.roomGames[id],cur=null,last=null;
  var f=function(box,done){
    if(old&&!C.r36force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;if(last){last.dead=true;last.timers.forEach(clearTimeout);last.ints.forEach(clearInterval);}
    var g={dead:false,won:false,timers:[],ints:[]};last=g;g.win=function(why){if(g.won&&g.dead)return;g.won=true;g.dead=true;done(why);};
    g.later=function(f2,ms){var t=setTimeout(function(){if(!g.dead&&box.isConnected)f2();},ms);g.timers.push(t);return t;};
    g.every=function(f2,ms){var t=setInterval(function(){if(g.dead||!box.isConnected){clearInterval(t);return;}f2();},ms);g.ints.push(t);return t;};
    box.textContent='';box.style.direction='rtl';
    build(box,done,g);
  };
  f.roomId=id;f.isR36=true;
  f.solveForTest=function(box){if(cur&&cur!==f&&cur.solveForTest){return cur.solveForTest(box);}if(last&&last.solve)last.solve(box);};
  C.roomGames[id]=f;reg('game_'+key,id);
}


/* ===== משחק 1: נרות המגדל (tower). רשת 3x3, לחיצה הופכת נר ואת שכניו, צריך שכולם יידלקו ===== */
try{variant('tower','candlegrid',function(box,done,g){
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','🕯️ נרות המגדל',box);
  el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4','תשעה נרות על מעקה המגדל. לחיצה על נר מחליפה אותו ואת ארבעת שכניו (למעלה, למטה, ימין ושמאל) בין דלוק לכבוי. הדליקו את כולם.',box);
  var st=el('div','text-align:center;font-size:16px;min-height:24px;margin-bottom:6px',null,box);
  var grid=el('div','display:grid;grid-template-columns:repeat(3,72px);gap:8px;justify-content:center;direction:ltr',null,box),bs=[],on=[],pr=[],mv=0,i;
  for(i=0;i<9;i++){on.push(true);pr.push(0);}
  function flip(k,rec){var r=Math.floor(k/3),c=k%3;[[0,0],[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){var rr=r+d[0],cc=c+d[1];if(rr>=0&&rr<3&&cc>=0&&cc<3)on[rr*3+cc]=!on[rr*3+cc];});if(rec)pr[k]^=1;}
  do{for(i=0;i<9;i++)if(Math.random()<.5)flip(i,true);}while(on.every(function(v){return v;}));
  function paint(){for(var k=0;k<9;k++){bs[k].textContent=on[k]?'🕯️':'▪️';bs[k].style.background=on[k]?'rgba(255,200,70,.55)':'rgba(255,255,255,.08)';}st.textContent='לחיצות: '+mv+' · דלוקים: '+on.filter(function(v){return v;}).length+' מתוך 9';}
  for(var k=0;k<9;k++)(function(k){var b=el('button',BTN+'font-size:28px;height:72px',null,grid);bs.push(b);b.setAttribute('aria-label','נר '+(k+1));
    b.onclick=function(){if(g.won||g.dead)return;flip(k,true);mv++;tone(400+k*40,400+k*40,.1,'triangle',.05);paint();
      if(on.every(function(v){return v;})){st.textContent='🎉 כל נרות המגדל דולקים';sfx('ok');g.later(function(){g.win('הדלקתם את כל הנרות במגדל.');},400);}};})(k);
  paint();
  g.solve=function(){var s=pr.slice(),n;for(n=0;n<9;n++)if(s[n]&&!g.won)bs[n].onclick();};
});}catch(e){ERR('candlegrid',e);}

/* ===== משחק 2: ערימת המגבות (pool_r). חמש מגבות, מהפכים את העליונות עד לגודל עולה מלמעלה ===== */
try{variant('pool_r','towelflip',function(box,done,g){
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','🏖️ ערימת המגבות',box);
  el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4','חמש מגבות בגדלים שונים בערימה אחת. לחיצה על מגבת הופכת את כל הערימה מהראש ועד אליה. סדרו כך שהקטנה למעלה והגדולה למטה.',box);
  var st=el('div','text-align:center;font-size:16px;min-height:24px;margin-bottom:6px',null,box);
  var col=el('div','display:flex;flex-direction:column;align-items:center;gap:4px',null,box),st5=[1,2,3,4,5],bs=[],mv=0,i,cl=['#d62f2f','#e8802a','#e8c84a','#3aa860','#2a7ad6'];
  function flipTo(n){var a=st5.slice(0,n+1).reverse();for(var j=0;j<=n;j++)st5[j]=a[j];}
  function sorted(){return st5.every(function(v,j){return v===j+1;});}
  do{for(i=0;i<7;i++)flipTo(1+rnd(4));}while(sorted());
  function paint(){for(var k=0;k<5;k++){var v=st5[k];bs[k].style.width=(70+v*34)+'px';bs[k].style.background=cl[v-1];bs[k].textContent='🧖 '+v;}st.textContent='היפוכים: '+mv;}
  for(i=0;i<5;i++)(function(k){var b=el('button',BTN+'height:44px;font-size:16px;font-weight:bold;color:#fff',null,col);bs.push(b);b.setAttribute('aria-label','מגבת '+(k+1));
    b.onclick=function(){if(g.won||g.dead)return;flipTo(k);mv++;tone(500-k*40,420-k*40,.12,'sine',.05);paint();
      if(sorted()){st.textContent='🎉 הערימה מסודרת';sfx('ok');g.later(function(){g.win('סידרתם את המגבות לפי גודל.');},400);}};})(i);
  paint();
  g.solve=function(){var n,t;for(n=4;n>=1;n--){t=st5.indexOf(n+1);if(t===n)continue;if(t>0)bs[t].onclick();bs[n].onclick();}};
});}catch(e){ERR('towelflip',e);}

/* 1. סלון: מצלמת פולארויד על חצובה, לחיצה = הבזק ותמונה קטנה יוצאת */
try{var CX=2.9,CZ=-3.2,cg=grp(CX,0,CZ,-.6),cph,cfl=0,fm=new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0});
  [[-.14,0],[.14,0],[0,.14]].forEach(function(p,i){var l=cy(cg,.012,.9,M(0x2a2a30,.5,.6),p[0]*.9,.45,p[1]*.9);l.rotation.z=-p[0]*1.2;l.rotation.x=p[1]*1.2;});
  bx(cg,.3,.2,.2,M(0xf0ece0,.5),0,.95,0);bx(cg,.3,.07,.201,M(0x222226,.6),0,1.03,0);
  cy(cg,.06,.08,M(0x111114,.3,.5),0,.95,.14).rotation.x=PI/2;
  var fb=sp(cg,.04,.04,.04,fm,.1,1.06,.1);
  cph=bx(cg,.12,.14,.01,M(0xfafafa,.8),-.1,.8,.12);
  A.push(function(t){if(cfl>0){cfl=Math.max(0,cfl-.03);fm.opacity=cfl;fb.scale.setScalar(.04+cfl*.12);cph.position.y=.8-(1-cfl)*.0;}});
  hit('h36_camera',CX,.95,CZ,.6,function(){cfl=1;sfx('pick');tone(2400,900,.12,'square',.04);setTimeout(function(){tone(600,300,.2,'sawtooth',.03);},200);C.toast(['📷 מצלמת פולארויד על חצובה. הבזק, ואחרי רגע יוצאת תמונה: כולם מצמצמים.','📷 קליק! בתמונה מופיע הסלון, ועוד כתם לבן גדול ששייך להבזק.'][rnd(2)]);});
  reg('hall_camera','hall');}catch(e){ERR('camera',e);}

/* 2. מוסך: מקרר מיני עם מנורה פנימית, לחיצה פותחת את הדלת וקופץ בקבוק */
try{var RX=9.6,RZ=4.95,rg=grp(RX,0,RZ,0),rdoor=new T.Group(),rop=0,rtl=0,rbot;
  bx(rg,.55,.9,.5,M(0xe8e8ec,.35,.2),0,.45,0);
  rdoor.position.set(-.275,.45,.26);rg.add(rdoor);bx(rdoor,.54,.88,.03,M(0xf4f4f8,.3,.2),.275,0,0);bx(rdoor,.03,.3,.03,M(0x888890,.4,.7),.5,.1,.03);
  rbot=cy(rg,.04,.18,M(0x2a7a3a,.4),.05,.3,.0);cy(rg,.015,.06,M(0xcccccc,.3,.7),.05,.42,.0);
  bx(rg,.5,.02,.4,M(0xffffee,.6),0,.3,-.02);
  A.push(function(t){if(!near(RX,RZ,7))return;var tg=rtl>0?1:0;rop+=(tg-rop)*.12;rdoor.rotation.y=-rop*1.3;if(rtl>0){rtl=Math.max(0,rtl-.006);rbot.position.y=.3+Math.max(0,Math.sin(rtl*PI))*.06*rop;}});
  hit('h36_minifridge',RX,.5,RZ,.6,function(){rtl=1;sfx('pick');tone(180,140,.3,'sawtooth',.03);C.toast(['🧊 מקרר מיני של המוסך נפתח. בפנים בקבוק משקה וחתיכת נייר: "אל תיגעו, זה של הטכנאי".','🧊 הדלת נפתחת ונסגרת לבד. בפנים מאיר אור קטן ומתחת קופסת סופגנייה לא פתוחה.'][rnd(2)]);});
  reg('garage_minifridge','garage');}catch(e){ERR('minifridge',e);}

/* 3. ארכיון: זכוכית מגדלת תלויה על שרשרת, בוהק זז על העדשה, לחיצה מסובבת אותה */
try{var ZX=-10.0,ZZ=6.0,zg=grp(ZX,0,ZZ,.5),zh=new T.Group(),zsp=0,zgl;
  cy(zg,.008,.95,M(0x5a5a62,.5,.8),0,2.7,0);cy(zg,.025,.2,M(0xd4a017,.35,.8),0,2.12,0);
  zh.position.set(0,2.35,0);zg.add(zh);
  var zr=new T.Mesh(new T.TorusGeometry(.17,.02,6,16),M(0xd4a017,.35,.8));zh.add(zr);
  var zl=new T.Mesh(new T.CircleGeometry(.16,16),new T.MeshStandardMaterial({color:0xbfe6ff,transparent:true,opacity:.35,roughness:.1}));zh.add(zl);
  zgl=sp(zh,.03,.01,.002,new T.MeshBasicMaterial({color:0xffffff}),-.06,.06,.005);zgl.rotation.z=-.7;
  A.push(function(t){if(!near(ZX,ZZ,7))return;zsp=Math.max(0,zsp-.012);zh.rotation.y=Math.sin(t*.6)*.1+zsp*Math.sin(zsp*PI*4)*.9;zgl.position.x=-.06+Math.sin(t*1.2)*.05;});
  hit('h36_magnifier',ZX,2.3,ZZ,.8,function(){zsp=1;sfx('pick');tone(1200,1500,.15,'sine',.04);C.toast(['🔍 זכוכית מגדלת על מעמד. דרך העדשה כל גרגר אבק נראה כמו ספר שלם.','🔍 המגדלת הסתובבה. הארכיבאי השאיר עליה פתק: "הכל מתחיל בפרטים הקטנים".'][rnd(2)]);});
  reg('archive_magnifier','archive');}catch(e){ERR('magnifier',e);}

/* 4. בריכה כחולה: דלי קרח עם בקבוק, אדים עולים (3 כדורים) ולחיצה מטלטלת את הבקבוק */
try{var IX=10.5,IZ=-5.4,ig=grp(IX,0,IZ,0),ib,ist=0,ivp=[],im=new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.35});
  bx(ig,.3,.04,.3,M(0xaab4c0,.4,.7),0,.4,0);cy(ig,.14,.36,M(0xaab4c0,.35,.8),0,.2,0);cy(ig,.12,.02,M(0xbfe8ff,.2),0,.38,0);
  [[-.06,.03],[.05,-.04],[0,.07]].forEach(function(p){bx(ig,.07,.07,.07,M(0xdff4ff,.15),p[0],.4,p[1]).rotation.y=p[0]*8;});
  ib=new T.Group();ib.position.set(.02,.38,0);ig.add(ib);cy(ib,.04,.34,M(0x2a6a3a,.35),0,.2,0);cy(ib,.015,.12,M(0x2a6a3a,.35),0,.43,0);cy(ib,.02,.02,M(0xd4a017,.4,.6),0,.5,0);
  for(var vq=0;vq<3;vq++){var vp=sp(ig,.03,.03,.03,im,0,.5,0);vp.userData.ph=vq*2.1;ivp.push(vp);}
  A.push(function(t){if(!near(IX,IZ,7))return;ist=Math.max(0,ist-.015);ib.rotation.z=Math.sin(ist*20)*.2*ist;for(var q=0;q<3;q++){var u=((t*.5+ivp[q].userData.ph)%2)/2;ivp[q].position.set(Math.sin(u*9+q)*.03,.52+u*.25,0);ivp[q].scale.setScalar(.03*(1-u*.6));}});
  hit('h36_icebucket',IX,.4,IZ,.55,function(){ist=1;sfx('pick');for(var i=0;i<4;i++)(function(i){setTimeout(function(){tone(2200+i*300,2000,.04,'triangle',.03);},i*70);})(i);C.toast(['🍾 דלי קרח עם בקבוק מבעבע שהתנדנד. ליד הבריכה הכל קר חוץ מהמוח של מי שנתקע.','🍾 קוביות הקרח מצלצלות על הבקבוק. עוד רגע זה יהיה מים, כמו כל מה ששנשאר בשמש.'][rnd(2)]);});
  reg('pool_b_icebucket','pool_b');}catch(e){ERR('icebucket',e);}
if(A.length)C.winAnim.push(function(t){for(var i=0;i<A.length;i++)A[i](t);});
});
