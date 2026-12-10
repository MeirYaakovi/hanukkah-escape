/* wing_r38_ground: קומת הקרקע. שני משחקי חדר חדשים (מתחלפים 50/50 עם הקיימים, CASTLE.r38force כופה, CASTLE.r38games[id] לבדיקות):
   "קוד הצבעים" (exit_r), "זרקורי הבמה" (studio) + ינשוף (archive), מכונית צעצוע (garage), כדור חוף (pool_r), דגל (tower). */
addWing('r38_ground',function(C){
var T=C.THREE,scene=C.scene,PI=Math.PI,MC={},A=[];
function ERR(n,e){console.error('r38_ground '+n+': '+(e&&e.stack?e.stack:e));}
function M(h,r,m){var k=h+'_'+r+'_'+m;return MC[k]||(MC[k]=new T.MeshStandardMaterial({color:h,roughness:r==null?.8:r,metalness:m||0}));}
var UB=new T.BoxGeometry(1,1,1),US=new T.SphereGeometry(1,10,8),UC=new T.CylinderGeometry(1,1,1,12);
function bx(g,w,h,d,m,x,y,z){var o=new T.Mesh(UB,m);o.scale.set(w,h,d);o.position.set(x,y,z);g.add(o);return o;}
function sp(g,rx,ry,rz,m,x,y,z){var o=new T.Mesh(US,m);o.scale.set(rx,ry,rz);o.position.set(x,y,z);g.add(o);return o;}
function cy(g,rt,h,m,x,y,z){var o=new T.Mesh(UC,m);o.scale.set(rt,h,rt);o.position.set(x,y,z);g.add(o);return o;}
function grp(x,y,z,ry){var o=new T.Group();o.position.set(x,y,z);o.rotation.y=ry||0;o.userData.r38=1;scene.add(o);return o;}

/* מציאת מקום פנוי: מודדים פעם אחת תיבות של חפצים קיימים ובוחרים את הנקודה הפנויה הקרובה ביותר למועדפת */
var BOXES=null;
function collect(){BOXES=[];try{scene.updateMatrixWorld(true);scene.traverse(function(o){if(!o.isMesh||o.userData.r38)return;var b=new T.Box3().setFromObject(o),sx=b.max.x-b.min.x,sz=b.max.z-b.min.z;
  if(sx>7||sz>7||b.max.y<.12||b.min.y>3.2||(b.max.y-b.min.y)<.06&&b.max.y<.4)return;BOXES.push(b);});}catch(e){ERR('collect',e);}}
function roomOf(id){var rs=C.ROOMS||window.ROOMS||[],i;for(i=0;i<rs.length;i++)if(rs[i].id===id)return rs[i];return null;}
function place(id,px,pz,r,h){try{if(!BOXES)collect();var rm=roomOf(id),b=rm&&rm.b,best=null,bd=1e9,x,z;if(!b)return [px,pz];
  for(x=b[0]+.7;x<=b[1]-.7;x+=.25)for(z=b[2]+.7;z<=b[3]-.7;z+=.25){
    var sp=rm.spawn;if(Math.abs(x-sp[0])<1.8&&Math.abs(z-sp[1])<1.8)continue;
    var ok=true,i;for(i=0;i<BOXES.length;i++){var q=BOXES[i];if(x+r>q.min.x-.15&&x-r<q.max.x+.15&&z+r>q.min.z-.15&&z-r<q.max.z+.15&&q.max.y>.15&&q.min.y<h){ok=false;break;}}
    if(!ok)continue;var d=(x-px)*(x-px)+(z-pz)*(z-pz);if(d<bd){bd=d;best=[x,z];}}
  return best||[px,pz];}catch(e){ERR('place',e);return [px,pz];}}
var PO=[-11.8,6.9],PC=place('garage',11.4,6.8,.45,.8),PB=place('pool_r',-8.3,-7.7,.35,.9),PF=place('tower',-2.9,-12.9,.3,2.3);
var AC=null;
function tone(f0,f1,dur,type,vol){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=type||'sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(vol||.1,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+.05);}catch(e){}}
function hit(name,x,y,z,r,fn){C.items[name]=fn;C.mkHit(name,x,y,z,r);}
function el(tag,css,txt,par){var e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;if(par)par.appendChild(e);return e;}
function sfx(k){try{C.sfx&&C.sfx(k);}catch(e){}}
function rnd(n){return Math.floor(Math.random()*n);}
function reg(key,room){C.feat=C.feat||{};C.feats=C.feats||[];C.feat['ground_r38_'+key]=room;C.feats.push('r38:ground-'+key);}
function near(x,z,r){try{var p=C.camera||camera;return Math.abs(p.position.x-x)<r&&Math.abs(p.position.z-z)<r;}catch(e){return true;}}
var BTN='padding:0;min-height:48px;min-width:48px;border-radius:12px;border:2px solid rgba(255,255,255,.3);background:rgba(255,255,255,.1);color:#fff;font-size:18px;cursor:pointer;touch-action:manipulation;';

/* מעטפת משותפת: משחק חדש שמתחלף 50/50 עם הקיים */
function variant(id,key,build,solveFn){
  var old=C.roomGames&&C.roomGames[id],cur=null,last=null;
  var f=function(box,done){
    if(old&&!C.r38force&&Math.random()<.5){cur=old;return old(box,done);}
    cur=null;if(last){last.dead=true;last.timers.forEach(clearTimeout);last.ints.forEach(clearInterval);}
    var g={dead:false,won:false,timers:[],ints:[]};last=g;
    g.later=function(f2,ms){var t=setTimeout(function(){if(!g.dead&&box.isConnected)f2();},ms);g.timers.push(t);return t;};
    g.every=function(f2,ms){var t=setInterval(function(){if(g.dead||!box.isConnected){clearInterval(t);return;}f2();},ms);g.ints.push(t);return t;};
    box.textContent='';box.style.direction='rtl';
    build(box,done,g);
  };
  f.roomId=id;f.isR33=true;f.isR36=true;
  f.solveForTest=function(box){if(cur&&cur!==f&&cur.solveForTest){return cur.solveForTest(box);}if(last&&last.solve)last.solve(box);};
  C.roomGames[id]=f;C.r38games=C.r38games||{};C.r38games[id]=f;reg('game_'+key,id);
}


/* ===== משחק 1: קוד הצבעים (יציאת אדומים). שלושה צבעים שונים מתוך ארבעה, רמזים על התאמה ===== */
try{variant('exit_r','colorcode',function(box,done,g){
  var COL=['🔴','🟡','🟢','🔵'],code=[0,1,2,3].sort(function(){return Math.random()-.5;}).slice(0,3),cur=[0,1,2],tries=0;
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','🎨 קוד הצבעים',box);
  el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4','הנעילה מסתירה שלושה צבעים שונים מתוך ארבעה. לחצו על העיגולים כדי להחליף צבע ואז על "בדיקה". תקבלו כמה צבעים במקום הנכון וכמה נכונים אך במקום שגוי.',box);
  var st=el('div','text-align:center;font-size:16px;min-height:44px;margin-bottom:6px;line-height:1.4',null,box);
  var row=el('div','display:flex;gap:8px;justify-content:center;direction:ltr',null,box),bs=[];
  function draw(){bs.forEach(function(b,i){b.textContent=COL[cur[i]];});}
  [0,1,2].forEach(function(i){var b=el('button',BTN+'width:64px;height:64px;font-size:30px',null,row);bs.push(b);b.setAttribute('aria-label','צבע '+(i+1));b.onclick=function(){if(g.won||g.dead)return;cur[i]=(cur[i]+1)%4;tone(400+cur[i]*100,400+cur[i]*100,.06,'triangle',.04);draw();};});
  var ok=el('button',BTN+'display:block;margin:10px auto 0;padding:0 22px','בדיקה',box);
  function check(){if(g.won||g.dead)return;tries++;var ex=0,co=0;
    cur.forEach(function(c,i){if(c===code[i])ex++;else if(code.indexOf(c)>=0)co++;});
    if(ex===3){g.won=true;st.textContent='🎉 הקוד נפרץ אחרי '+tries+' ניסיונות';sfx('ok');g.later(function(){g.dead=true;done('פרצתם את קוד הצבעים.');},500);return;}
    if(cur[0]===cur[1]||cur[1]===cur[2]||cur[0]===cur[2]){st.textContent='הצבעים בקוד שונים זה מזה';sfx('bad');return;}
    st.textContent='ניסיון '+tries+': '+ex+' במקום הנכון, '+co+' בצבע נכון אך במקום אחר';sfx('pick');}
  ok.onclick=check;draw();
  g.solve=function(){cur=code.slice();draw();check();};
});}catch(e){ERR('colorcode',e);}

/* ===== משחק 2: זרקורי הבמה (חדר ההפקה). רשת 3x3, לחיצה הופכת את הזרקור ואת ארבעת שכניו, צריך לכבות הכול ===== */
try{variant('studio','spotlights',function(box,done,g){
  el('div','font-size:18px;font-weight:bold;color:#ffe9b0;margin:4px 0 2px;text-align:center','💡 זרקורי הבמה',box);
  el('div','font-size:14px;opacity:.85;margin-bottom:8px;text-align:center;line-height:1.4','כבו את כל תשעת הזרקורים. לחיצה על זרקור מחליפה את מצבו ואת מצב הזרקורים שמעליו, מתחתיו ולצדיו.',box);
  var st=el('div','text-align:center;font-size:16px;min-height:24px;margin-bottom:6px',null,box);
  var grid=el('div','display:grid;grid-template-columns:repeat(3,64px);gap:6px;justify-content:center;direction:ltr',null,box),L=[0,0,0,0,0,0,0,0,0],bs=[],pre=[],moves=0,i;
  function flip(k){var r=Math.floor(k/3),c=k%3;[[r,c],[r-1,c],[r+1,c],[r,c-1],[r,c+1]].forEach(function(p){if(p[0]>=0&&p[0]<3&&p[1]>=0&&p[1]<3)L[p[0]*3+p[1]]^=1;});}
  function draw(){bs.forEach(function(b,k){b.textContent=L[k]?'💡':'⚫';b.style.background=L[k]?'rgba(255,210,90,.35)':'rgba(0,0,0,.45)';});st.textContent='מהלכים: '+moves;}
  do{L=[0,0,0,0,0,0,0,0,0];pre=[];var ix=[0,1,2,3,4,5,6,7,8].sort(function(){return Math.random()-.5;}).slice(0,3+rnd(3));ix.forEach(function(k){flip(k);pre.push(k);});}while(L.every(function(v){return !v;}));
  function press(k){if(g.won||g.dead)return;flip(k);moves++;tone(500+k*40,500+k*40,.07,'triangle',.05);draw();
    if(L.every(function(v){return !v;})){g.won=true;st.textContent='🎉 הבמה חשוכה, הכול כבוי';sfx('ok');g.later(function(){g.dead=true;done('כיבתם את כל זרקורי הבמה.');},500);}}
  for(i=0;i<9;i++)(function(k){var b=el('button',BTN+'width:64px;height:64px;font-size:28px',null,grid);bs.push(b);b.setAttribute('aria-label','זרקור '+(k+1));b.onclick=function(){press(k);};})(i);
  draw();
  g.solve=function(){pre.forEach(function(k){press(k);});};
});}catch(e){ERR('spotlights',e);}

/* 1. ארכיון: ינשוף על עמוד, מסובב ראש ומצמץ */
try{var ow=grp(PO[0],0,PO[1],PI/2*1+PI/4*0),owh,owt=0,ob=M(0x8a6a44,.9);
  cy(ow,.05,1.0,M(0x4a3a2a,.8),0,.5,0);cy(ow,.2,.05,M(0x4a3a2a,.8),0,.03,0);cy(ow,.17,.05,M(0x4a3a2a,.8),0,1.02,0);
  sp(ow,.13,.18,.1,ob,0,1.22,0);
  owh=new T.Group();owh.position.set(0,1.42,0);ow.add(owh);sp(owh,.1,.09,.09,ob,0,0,0);
  var ey=M(0xffd24a,.4),ek=M(0x111111,.5),e1=sp(owh,.03,.03,.01,ey,-.04,.01,.085),e2=sp(owh,.03,.03,.01,ey,.04,.01,.085);sp(owh,.012,.012,.01,ek,-.04,.01,.095);sp(owh,.012,.012,.01,ek,.04,.01,.095);
  bx(owh,.02,.03,.02,M(0xf09a1c,.5),0,-.03,.09);bx(owh,.025,.05,.02,ob,-.07,.08,0);bx(owh,.025,.05,.02,ob,.07,.08,0);
  A.push(function(t){if(!near(PO[0],PO[1],9))return;owt=Math.max(0,owt-.01);owh.rotation.y=Math.sin(t*.6)*.5+Math.sin(t*12)*owt*.4;var bl=(t%4)<.15?.1:1;e1.scale.y=e2.scale.y=.03*bl;});
  hit('h38_owl',PO[0],1.3,PO[1],.7,function(){owt=1;sfx('pick');tone(330,300,.2,'sine',.05);setTimeout(function(){tone(300,260,.25,'sine',.05);},260);C.toast(['🦉 ינשוף על עמוד בארכיון. "הוו הוו". הוא קרא את כל הספרים, אבל מסרב לספר מה כתוב.','🦉 הינשוף סובב את הראש כמעט עד הסוף. עדיף שלא תשאלו אותו על החידות.'][rnd(2)]);});
  reg('archive_owl','archive');}catch(e){ERR('owl',e);}

/* 2. מוסך: מכונית צעצוע על במה, מסתובבת. בלחיצה מסתובבת מהר ומצפצפת */
try{var cr=grp(PC[0],0,PC[1],0),crc,crt=0;
  cy(cr,.4,.5,M(0x3a3a42,.6,.3),0,.25,0);cy(cr,.36,.03,M(0xc8c8d0,.3,.7),0,.52,0);
  crc=new T.Group();crc.position.set(0,.6,0);cr.add(crc);
  var cb=M(0xd02a2a,.35,.3);bx(crc,.22,.06,.1,cb,.0,.04,0);bx(crc,.11,.05,.09,cb,-.01,.09,0);bx(crc,.09,.035,.085,M(0x9ad0f0,.2,.1),-.01,.1,0);
  var wk=M(0x181818,.9);[[-.07,-.05],[.07,-.05],[-.07,.05],[.07,.05]].forEach(function(p){var w=cy(crc,.025,.02,wk,p[0],.02,p[1]);w.rotation.x=PI/2;});
  A.push(function(t){if(!near(PC[0],PC[1],9))return;crt=Math.max(0,crt-.008);var a=t*(.8+crt*4);crc.position.set(Math.cos(a)*.25,.6,Math.sin(a)*.25);crc.rotation.y=-a;});
  hit('h38_toycar',PC[0],.7,PC[1],.6,function(){crt=1;sfx('pick');tone(500,500,.1,'square',.04);setTimeout(function(){tone(400,400,.15,'square',.04);},150);C.toast(['🚗 מכונית צעצוע אדומה על במה מסתובבת. אין בה בנזין, אבל היא נוסעת מצוין במעגלים.','🚗 ביפ ביפ! המכונית האיצה. היא לא הולכת לשום מקום, אבל נראה שהיא נהנית.'][rnd(2)]);});
  reg('garage_toycar','garage');}catch(e){ERR('toycar',e);}

/* 3. מרפסת אדומים: כדור חוף מקפץ על הרצפה */
try{var bb=grp(PB[0],0,PB[1],0),bbs,bbt=0,bbm=[0xe03a3a,0xf5f5f5,0x2a7ad6,0xffd02e];
  bbs=new T.Group();bbs.position.set(0,.3,0);bb.add(bbs);
  for(var q=0;q<4;q++){var sg=new T.Mesh(new T.SphereGeometry(.28,10,8,q*PI/2,PI/2),M(bbm[q],.5));bbs.add(sg);}
  var sh=new T.Mesh(UC,new T.MeshBasicMaterial({color:0x000000,transparent:true,opacity:.25}));sh.scale.set(.25,.005,.25);sh.position.y=.01;bb.add(sh);
  A.push(function(t){if(!near(PB[0],PB[1],9))return;bbt=Math.max(0,bbt-.012);var h=Math.abs(Math.sin(t*(1.6+bbt*2)))*(.08+bbt*.5);bbs.position.y=.28+h;bbs.rotation.y=t*.4;bbs.rotation.z=Math.sin(t*1.3)*.1;sh.scale.x=sh.scale.z=.25-h*.15;});
  hit('h38_beachball',PB[0],.5,PB[1],.6,function(){bbt=1;sfx('pick');tone(300,600,.15,'sine',.06);C.toast(['🏖️ כדור חוף צבעוני קופץ. מישהו שכח אותו אחרי המסיבה.','🏖️ בום! הכדור קפץ גבוה. אפשר היה לשחק איתו, אבל יש חידות לפתור.'][rnd(2)]);});
  reg('pool_r_beachball','pool_r');}catch(e){ERR('beachball',e);}

/* 4. מבוא המגדל: דגל חנוכה כחול-לבן מתנופף על מוט */
try{var fg=grp(PF[0],0,PF[1],PI),fgf,fgt=0;
  cy(fg,.03,2.2,M(0xb8b8c0,.4,.7),0,1.1,0);sp(fg,.06,.06,.06,M(0xe0b02e,.4,.6),0,2.25,0);cy(fg,.2,.04,M(0x4a4a52,.6),0,.02,0);
  fgf=new T.Group();fgf.position.set(.02,1.95,0);fg.add(fgf);var fw=M(0xf5f5f5,.8),fb=M(0x1f5fbf,.8),fl=[];
  for(var s=0;s<4;s++){var seg=new T.Group();seg.position.set(s*.12,0,0);fgf.add(seg);bx(seg,.12,.4,.01,s%2?fw:fb,.06,0,0);fl.push(seg);}
  var star=bx(fgf,.1,.1,.012,M(0xffd24a,.5),.22,0,.006);star.rotation.z=PI/4;
  A.push(function(t){if(!near(PF[0],PF[1],9))return;fgt=Math.max(0,fgt-.01);for(var i=0;i<4;i++)fl[i].rotation.y=Math.sin(t*(3+fgt*4)-i*.9)*(.1+i*.07+fgt*.12);});
  hit('h38_flag',PF[0],1.9,PF[1],.7,function(){fgt=1;sfx('pick');tone(500,700,.2,'triangle',.04);C.toast(['🏳️ דגל חנוכה כחול-לבן על מוט במבוא. הוא מתנופף גם כשאין רוח.','🏳️ הדגל התנפנף בעוצמה. מישהו מנופף לכם לשלום מהצד השני של הטירה.'][rnd(2)]);});
  reg('tower_flag','tower');}catch(e){ERR('flag',e);}
if(A.length)C.r38grp={owl:ow};C.r38pos={owl:PO,car:PC,ball:PB,flag:PF};C.winAnim.push(function(t){for(var i=0;i<A.length;i++)A[i](t);});
});
